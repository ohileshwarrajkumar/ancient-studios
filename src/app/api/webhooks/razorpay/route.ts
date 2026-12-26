import {NextResponse} from 'next/server';
import {verifyWebhookSignature} from '@/lib/razorpay';
import {supabaseAdmin} from '@/lib/supabase/server';
export const dynamic='force-dynamic';
// Raw-body signature check + idempotent event store (duplicate/out-of-order safe).
export async function POST(req:Request){
 const raw=await req.text();
 if(!verifyWebhookSignature(raw,req.headers.get('x-razorpay-signature')))
   return NextResponse.json({error:'bad_signature'},{status:400});
 const admin=supabaseAdmin();if(!admin)return NextResponse.json({error:'setup_required'},{status:503});
 const event=JSON.parse(raw);
 const eventId=req.headers.get('x-razorpay-event-id')||`${event.event}_${event.payload?.payment?.entity?.id||''}`;
 const {error:dup}=await admin.from('webhook_events').insert({provider:'razorpay',
   event_id:eventId,event_type:event.event,payload:event});
 if(dup)return NextResponse.json({ok:true,duplicate:true}); // already processed
 const pay=event.payload?.payment?.entity;
 if(event.event==='payment.captured'&&pay){
   const {data:order}=await admin.from('payment_orders').select('*')
     .eq('razorpay_order_id',pay.order_id).maybeSingle();
   if(order&&pay.amount===order.amount_paise&&pay.currency==='INR'){
     await admin.rpc('activate_membership',{p_user_id:order.user_id,p_plan_id:order.plan_id,
       p_order_id:pay.order_id,p_payment_id:pay.id,p_amount_paise:pay.amount});}}
 if(event.event==='refund.created'||event.event==='refund.processed'){
   const refund=event.payload?.refund?.entity;
   if(refund)await admin.from('refunds').upsert({razorpay_refund_id:refund.id,
     razorpay_payment_id:refund.payment_id,amount_paise:refund.amount,status:refund.status},
     {onConflict:'razorpay_refund_id'});}
 return NextResponse.json({ok:true});}
