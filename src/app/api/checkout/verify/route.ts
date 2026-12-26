import {NextResponse} from 'next/server';
import {razorpay,verifyCheckoutSignature} from '@/lib/razorpay';
import {supabaseServer,supabaseAdmin} from '@/lib/supabase/server';
export const dynamic='force-dynamic';
// Verifies signature, then re-fetches payment from Razorpay and checks
// amount/currency/order ownership before the DB transaction activates membership.
export async function POST(req:Request){
 const rzp=razorpay();const admin=supabaseAdmin();
 if(!rzp||!admin)return NextResponse.json({error:'setup_required',message:'Payment setup required.'},{status:503});
 const sb=await supabaseServer();const {data:{user}}=await sb!.auth.getUser();
 if(!user)return NextResponse.json({error:'unauthorized'},{status:401});
 const {razorpay_order_id,razorpay_payment_id,razorpay_signature}=await req.json().catch(()=>({}));
 if(!verifyCheckoutSignature(razorpay_order_id,razorpay_payment_id,razorpay_signature))
   return NextResponse.json({error:'bad_signature',message:'Signature verification failed.'},{status:400});
 const {data:order}=await admin.from('payment_orders').select('*')
   .eq('razorpay_order_id',razorpay_order_id).maybeSingle();
 if(!order||order.user_id!==user.id)return NextResponse.json({error:'order_mismatch'},{status:400});
 const payment:any=await rzp.payments.fetch(razorpay_payment_id);
 if(payment.order_id!==razorpay_order_id||payment.amount!==order.amount_paise||
    payment.currency!=='INR'||!['captured','authorized'].includes(payment.status))
   return NextResponse.json({error:'payment_mismatch',message:'Payment not confirmed by Razorpay.'},{status:400});
 const {data,error}=await admin.rpc('activate_membership',{p_user_id:user.id,p_plan_id:order.plan_id,
   p_order_id:razorpay_order_id,p_payment_id:razorpay_payment_id,p_amount_paise:order.amount_paise});
 if(error)return NextResponse.json({error:'activation_failed',message:error.message},{status:500});
 return NextResponse.json({ok:true,subscription:data,
   message:'Membership activated. Badge & validity updated.'});}
