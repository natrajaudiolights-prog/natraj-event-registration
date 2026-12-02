import "server-only";

import { createAdminClient } from "@/lib/supabase/admin";
import { requireStaff } from "@/lib/auth/require-staff";

export type RegistrationFilters = {
  search?: string;
  businessType?: string;
  district?: string;
  status?: string;
  page?: number;
};

export async function getRegistrations(
  filters: RegistrationFilters = {}
) {
  await requireStaff(["admin"]);

  const supabase = createAdminClient();

  const page = Math.max(
    1,
    Math.min(100000, Math.floor(filters.page || 1))
  );

  const pageSize = 20;

  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  const { data: event, error: eventError } =
    await supabase
      .from("events")
      .select("id")
      .eq("slug", "audiotrack-live-demo-2026")
      .single();

  if (eventError || !event) {
    throw new Error("Event not found");
  }

  let query = supabase
    .from("registrations")
    .select(
      `
        id,
        registration_number,
        full_name,
        mobile,
        business_name,
        business_type,
        city,
        taluka,
        district,
        equipment_interest,
        registration_source,
        marketing_consent,
        status,
        checked_in,
        checked_in_at,
        created_at
      `,
      { count: "exact" }
    )
    .eq("event_id", event.id);

  const search = (filters.search || "")
    .replace(/[^\p{L}\p{M}\p{N}\s-]/gu, "")
    .trim()
    .slice(0, 100);

  if (search) {
    query = query.or(
      `full_name.ilike.%${search}%,mobile.ilike.%${search}%,registration_number.ilike.%${search}%,business_name.ilike.%${search}%`
    );
  }

  if (filters.businessType) {
    query = query.eq(
      "business_type",
      filters.businessType
    );
  }

  if (filters.district) {
    query = query.ilike(
      "district",
      filters.district
        .replace(/[%_\\]/g, "")
        .trim()
        .slice(0, 100)
    );
  }

  if (filters.status === "checked-in") {
    query = query
      .eq("status", "confirmed")
      .eq("checked_in", true);
  }

  if (filters.status === "pending") {
    query = query
      .eq("status", "confirmed")
      .eq("checked_in", false);
  }

  if (filters.status === "confirmed") {
    query = query.eq("status", "confirmed");
  }

  if (filters.status === "cancelled") {
    query = query.eq("status", "cancelled");
  }

  const { data, count, error } = await query
    .order("created_at", { ascending: false })
    .order("id", { ascending: false })
    .range(from, to);

  if (error) {
    console.error(
      "Registration query error:",
      error.code
    );

    throw new Error("Unable to load registrations");
  }

  return {
    registrations: data ?? [],
    total: count ?? 0,
    page,
    pageSize,
    totalPages: Math.max(
      1,
      Math.ceil((count ?? 0) / pageSize)
    ),
  };
}

export type RegistrationData = Awaited<
  ReturnType<typeof getRegistrations>
>;

export type RegistrationRow =
  RegistrationData["registrations"][number];