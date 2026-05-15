'use server';

import { createClient } from '@/lib/supabase/proxy';
import { cookies } from 'next/headers';

export async function validateAdminCredentials(email: string, pass: string) {
  const adminEmail = process.env.USERNAME;
  const adminPass = process.env.PASSWORD;

  if (email === adminEmail && pass === adminPass) {
    return { success: true };
  }

  return { success: false };
}
