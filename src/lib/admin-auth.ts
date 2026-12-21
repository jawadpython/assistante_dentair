import "server-only";

import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function isAdminSession() {
  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    return !error && user?.app_metadata?.role === "admin";
  } catch {
    return false;
  }
}
