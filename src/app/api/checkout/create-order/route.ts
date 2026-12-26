import {NextResponse} from 'next/server';
import {razorpay} from '@/lib/razorpay';
import {supabaseServer,supabaseAdmin} from '@/lib/supabase/server';
export const dynamic='force-dynamic';
// Creates a Razorpay order. Price ALWAYS from DB plan row; client sends only planId.
export async function POST(req:Request){
 const rzp=razorpay();const admin=supabaseAdmin();
 if(!rzp||!admin)return NextResponse.json({error:'setup_required',
   message:'Payment setup required: add Supabase + Razorpay TEST keys (SETUP.md). No payment was taken.'},{status:503});
 const sb=await supabaseServer();const {data:{user}}=await sb!.auth.getUser();
 if(!user)return NextResponse.json({error:'unauthorized',message:'Please sign in first.'},{status:401});
 const {planId}=await req.json().catch(()=>({}));
 const {data:plan}=await admin.from('subscription_plans').select('*').eq('id',planId).eq('is_active',true).maybeSingle();
 if(!plan||plan.price_paise<=0)return NextResponse.json({error:'bad_plan',message:'Invalid plan.'},{status:400});
 if(planId==='lifetime'){const {data:existing}=await admin.from('subscriptions').select('id')
   .eq('user_id',user.id).eq('plan_id','lifetime').eq('status','active').maybeSingle();
   if(existing)return NextResponse.json({error:'already_lifetime',message:'You already have Lifetime Diamond.'},{status:409});}
 const order=await rzp.orders.create({amount:plan.price_paise,currency:'INR',
   receipt:`as_${user.id.slice(0,8)}_${Date.now()}`,notes:{user_id:user.id,plan_id:planId}});
 await admin.from('payment_orders').insert({user_id:user.id,plan_id:planId,
   razorpay_order_id:order.id,amount_paise:plan.price_paise,currency:'INR',status:'created'});
 return NextResponse.json({orderId:order.id,amount:plan.price_paise,
   keyId:process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID||process.env.RAZORPAY_KEY_ID,email:user.email});}
