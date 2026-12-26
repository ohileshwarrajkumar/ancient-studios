import {NextResponse} from 'next/server';
import {CONTENT} from '@/lib/data';
import {supabaseServer} from '@/lib/supabase/server';
export const dynamic='force-dynamic';
export async function GET(){
 const sb=await supabaseServer();
 if(sb){const {data,error}=await sb.from('content').select('*')
   .eq('status','released').order('released_at',{ascending:false});
   if(!error&&data?.length)return NextResponse.json({source:'supabase',items:data});}
 return NextResponse.json({source:'preview-seed',items:CONTENT.filter(c=>c.status==='released')});
}
