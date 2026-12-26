import {NextResponse} from 'next/server';
import {supabaseConfigured,razorpayConfigured} from '@/lib/env';
export function GET(){return NextResponse.json({ok:true,studio:'ANCIENT STUDIOS',
 supabase:supabaseConfigured()?'configured':'setup_required',
 razorpay:razorpayConfigured()?'configured':'setup_required'});}
