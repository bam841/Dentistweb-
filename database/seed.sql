-- Insert default admin account
-- Email: admin@gmail.com
-- Password: user 123
INSERT INTO public.admins (admin_name, admin_email, password_hash)
VALUES (
  'Admin',
  'admin@gmail.com',
  '0515c9e08aadf1f030b22423fc9f31b3:99b0d15f472042be24cfa69bbbfadce9957f1c9f8f55b25be4aff8fe4213aa5ac0ad7baedd6b4ffb3938d30e2725b52b6b97e8ee4ce2dadd8fb9fb5d9d130d33'
) ON CONFLICT (admin_email) DO NOTHING;
