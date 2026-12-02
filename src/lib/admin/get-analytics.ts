import "server-only";

import { createAdminClient } from "@/lib/supabase/admin";

import { requireStaff } from "@/lib/auth/require-staff";

import type { EventAnalytics } from "@/types/analytics";

export async function getAnalytics(): Promise<EventAnalytics> {

  await requireStaff(["admin"]);

  const supabase = createAdminClient();

  const { data, error } = await supabase.rpc(
    "get_event_analytics"
  );

  if (error) {

    console.error(
      "Analytics database error:",
      error.code
    );

    throw new Error(
      "Unable to load event analytics."
    );
  }

  if (!data || !data.success) {
    throw new Error(
      "Event analytics unavailable."
    );
  }

  return data as EventAnalytics;
}