# Admin guide
- /admin — real analytics (users, subscribers by tier, revenue, failed payments, quiz attempts, upcoming)
- /admin/release — 7-step wizard: type → info → upload (private storage) → access → quiz → publish/schedule/draft → preview
- Prices/benefits: edit `subscription_plans` (or admin UI extension); coupons in `coupons`
- Users: suspend via `profiles.is_suspended`; roles in `user_roles`; audit in `admin_audit_logs`
- Scheduled releases auto-publish via cron; notifications sent on publish
