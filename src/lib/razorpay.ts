import Razorpay from 'razorpay';
import crypto from 'crypto';
export function razorpay(){
  if(!process.env.RAZORPAY_KEY_ID||!process.env.RAZORPAY_KEY_SECRET) return null;
  return new Razorpay({key_id:process.env.RAZORPAY_KEY_ID,key_secret:process.env.RAZORPAY_KEY_SECRET});
}
export function verifyCheckoutSignature(orderId:string,paymentId:string,signature:string){
  const secret=process.env.RAZORPAY_KEY_SECRET; if(!secret) return false;
  const expected=crypto.createHmac('sha256',secret).update(`${orderId}|${paymentId}`).digest('hex');
  return timingSafeEqual(expected,signature);
}
export function verifyWebhookSignature(rawBody:string,signature:string|null){
  const secret=process.env.RAZORPAY_WEBHOOK_SECRET; if(!secret||!signature) return false;
  const expected=crypto.createHmac('sha256',secret).update(rawBody).digest('hex');
  return timingSafeEqual(expected,signature);
}
function timingSafeEqual(a:string,b:string){
  const ba=Buffer.from(a),bb=Buffer.from(b);
  return ba.length===bb.length&&crypto.timingSafeEqual(ba,bb);
}
