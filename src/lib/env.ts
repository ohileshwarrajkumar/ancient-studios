export const supabaseConfigured=()=>!!(process.env.NEXT_PUBLIC_SUPABASE_URL&&process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
export const razorpayConfigured=()=>!!(process.env.RAZORPAY_KEY_ID&&process.env.RAZORPAY_KEY_SECRET);
export const SETUP_MSG='Setup required: connect Supabase (see SETUP.md). Preview mode shows the UI only — no real account or payment.';
