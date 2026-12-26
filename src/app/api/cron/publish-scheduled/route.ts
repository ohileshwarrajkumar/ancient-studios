import {NextResponse} from 'next/server';
import {supabaseAdmin} from '@/lib/supabase/server';
export const dynamic='force-dynamic';
// Call every 5 min from Vercel Cron / Supabase pg_cron with Authorization: Bearer CRON_SECRET
export async function GET(req:Request){
 if(process.env.CRON_SECRET&&req.headers.get('authorization')!==`Bearer ${process.env.CRON_SECRET}`)
   return NextResponse.json({error:'unauthorized'},{status:401});
 const admin=supabaseAdmin();
 if(!admin)return NextResponse.json({error:'setup_required'},{status:503});
 const now=new Date().toISOString();
 const {data:due}=await admin.from('content').update({status:'released',released_at:now})
   .eq('status','scheduled').lte('release_date',now).select('slug,title');
 // Expiry: remove premium privileges + reminders (7/3/1 day handled by notify_expiry_reminders RPC)
 await admin.from('subscriptions').update({status:'expired'})
   .eq('status','active').not('expires_at','is',null).lt('expires_at',now);
 await admin.rpc('notify_expiry_reminders');
 return NextResponse.json({ok:true,published:due||[]});}
