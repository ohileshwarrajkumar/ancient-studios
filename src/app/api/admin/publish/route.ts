import {NextResponse} from 'next/server';
import {requireAdmin,supabaseAdmin} from '@/lib/supabase/server';
export const dynamic='force-dynamic';
export async function POST(req:Request){
 const {user,error}=await requireAdmin();
 if(error==='setup_required')return NextResponse.json({error,
   message:'Setup required: connect Supabase and sign in as admin to publish. Nothing was saved.'},{status:503});
 if(!user)return NextResponse.json({error:'forbidden',message:'Admin only.'},{status:403});
 const body=await req.json().catch(()=>({}));
 if(!body.title||!body.type)return NextResponse.json({error:'validation',message:'Title and type required.'},{status:400});
 const slug=String(body.title).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 const status=body.release==='now'?'released':body.release==='schedule'?'scheduled':'draft';
 const admin=supabaseAdmin()!;
 const {data,error:dbErr}=await admin.from('content').upsert({slug,title:body.title,type:body.type,
   description:body.description||'',genre:body.genre||'',language:body.language||'Tamil',
   access:body.access==='premium'?'premium':'free',status,
   released_at:status==='released'?new Date().toISOString():null,
   release_date:body.releaseDate||null},{onConflict:'slug'}).select().single();
 if(dbErr)return NextResponse.json({error:'db',message:dbErr.message},{status:500});
 await admin.from('admin_audit_logs').insert({admin_id:user.id,action:'publish_content',
   target:slug,details:{status,type:body.type}});
 if(status==='released')await admin.rpc('notify_all_users',{p_title:'New Release 🎬',
   p_body:`${body.title} is now live on Ancient Studios!`});
 return NextResponse.json({ok:true,message:status==='released'
   ?'Published — dashboards update live via Realtime.':status==='scheduled'
   ?'Scheduled — auto-publishes on release date.':'Saved as draft.',content:data});}
