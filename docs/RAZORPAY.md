# Razorpay integration
Flow: browser sends only `planId` → server reads price from `subscription_plans` →
creates order (`/api/checkout/create-order`) → Razorpay Checkout (UPI/GPay/PhonePe/cards/netbanking/wallets as enabled) →
`/api/checkout/verify` checks HMAC signature, re-fetches payment, verifies amount/currency/order ownership →
`activate_membership` RPC (transactional, idempotent on payment id, early-renewal extends, lifetime unique) →
badge + notification + invoice. Webhook (`/api/webhooks/razorpay`) verifies raw-body signature,
stores events uniquely (duplicate/out-of-order safe), handles refunds.
No card/CVV/UPI PIN is ever stored. No auto-recurring billing. Test Mode until live keys+webhook verified.
