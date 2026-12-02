import "server-only";

import { createAdminClient } from "@/lib/supabase/admin";
import { requireStaff } from "@/lib/auth/require-staff";

export async function getDashboardData() {
  await requireStaff(["admin"]);

  const supabase = createAdminClient();

  const { data: event, error: eventError } = await supabase
    .from("events")
    .select("id, title, event_date, registration_open")
    .eq("slug", "audiotrack-live-demo-2026")
    .single();

  if (eventError || !event) {
    throw new Error("Unable to load event");
  }

  const eventId = event.id;

  const [
    total,
    confirmed,
    checkedIn,
    cancelled,
    recent,
  ] = await Promise.all([

    supabase
      .from("registrations")
      .select("id", { count: "exact", head: true })
      .eq("event_id", eventId),

    supabase
      .from("registrations")
      .select("id", { count: "exact", head: true })
      .eq("event_id", eventId)
      .eq("status", "confirmed"),

    supabase
      .from("registrations")
      .select("id", { count: "exact", head: true })
      .eq("event_id", eventId)
      .eq("status", "confirmed")
      .eq("checked_in", true),

    supabase
      .from("registrations")
      .select("id", { count: "exact", head: true })
      .eq("event_id", eventId)
      .eq("status", "cancelled"),

    supabase
      .from("registrations")
      .select(`
        id,
        registration_number,
        full_name,
        business_type,
        city,
        district,
        registration_source,
        status,
        checked_in,
        created_at
      `)
      .eq("event_id", eventId)
      .order("created_at", { ascending: false })
      .limit(8),

  ]);

  if (
    total.error ||
    confirmed.error ||
    checkedIn.error ||
    cancelled.error ||
    recent.error
  ) {
    throw new Error("Unable to load dashboard statistics");
  }

  const totalRegistrations = total.count ?? 0;
  const confirmedRegistrations = confirmed.count ?? 0;
  const checkedInCount = checkedIn.count ?? 0;

  const pendingCheckIn = Math.max(
    0,
    confirmedRegistrations - checkedInCount
  );

  const attendanceRate =
    confirmedRegistrations > 0
      ? Math.round(
          (checkedInCount / confirmedRegistrations) * 100
        )
      : 0;

  return {
    event,
    totalRegistrations,
    confirmedRegistrations,
    checkedInCount,
    pendingCheckIn,
    cancelledCount: cancelled.count ?? 0,
    attendanceRate,
    recentRegistrations: recent.data ?? [],
  };
}

export type DashboardData = Awaited<
  ReturnType<typeof getDashboardData>
>;