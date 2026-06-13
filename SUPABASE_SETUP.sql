-- =============================================
-- SUVISHESH YASHOM LLP — Supabase Setup SQL
-- Run this in your Supabase SQL Editor
-- =============================================

-- 1. Create leads table
CREATE TABLE IF NOT EXISTS leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  company TEXT,
  email TEXT NOT NULL,
  phone TEXT,
  message TEXT,
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'closed')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Enable Row Level Security
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- 3. Allow anyone to INSERT (contact form submissions)
CREATE POLICY "Allow public insert" ON leads
  FOR INSERT TO anon
  WITH CHECK (true);

-- 4. Only authenticated admin can SELECT, UPDATE, DELETE
CREATE POLICY "Allow admin read" ON leads
  FOR SELECT TO authenticated
  USING (true);

CREATE POLICY "Allow admin update" ON leads
  FOR UPDATE TO authenticated
  USING (true);

CREATE POLICY "Allow admin delete" ON leads
  FOR DELETE TO authenticated
  USING (true);

-- =============================================
-- After running this SQL:
-- Go to Supabase > Authentication > Users
-- Click "Add User" and create your admin account
-- Use that email/password to login at /admin/login
-- =============================================
