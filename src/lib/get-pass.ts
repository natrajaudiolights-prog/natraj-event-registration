import "server-only";

import { createAdminClient } from "@/lib/supabase/admin";

export async function getPass(token: string) {
  const validToken =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

  if (!validToken.test(token)) {
    return null;
  }

  const supabase = createAdminClient();

  const { data, error } = await supabase
    .from("registrations")
    .select(`
      registration_number,
      full_name,
      business_type,
      qr_token,
      status,
      checked_in
    `)
    .eq("qr_token", token)
    .maybeSingle();

  if (error) {
    console.error("Pass lookup failed:", error.code);
    throw new Error("Unable to load entry pass");
  }

  return data;
}