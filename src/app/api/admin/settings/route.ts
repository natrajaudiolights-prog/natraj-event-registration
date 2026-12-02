import { NextResponse } from "next/server";

import { getStaff } from "@/lib/auth/require-staff";
import { createAdminClient } from "@/lib/supabase/admin";
import { eventSettingsSchema } from "@/lib/settings-validation";

const EVENT_SLUG = "audiotrack-live-demo-2026";

const EVENT_FIELDS = `
  id,
  title,
  organizer,
  event_date,
  start_time,
  end_time,
  venue,
  contact_number,
  registration_open,
  gate_entry_open,
  capacity
`;

function json(
  data: Record<string, unknown>,
  status = 200
) {
  return NextResponse.json(data, {
    status,
    headers: {
      "Cache-Control": "private, no-store",
    },
  });
}

export async function GET() {
  try {
    const staff = await getStaff();

    if (!staff) {
      return json({
        success: false,
        message: "Unauthorized",
      }, 401);
    }

    if (staff.role !== "admin") {
      return json({
        success: false,
        message: "Access denied",
      }, 403);
    }

    const supabase = createAdminClient();

    const { data, error } = await supabase
      .from("events")
      .select(EVENT_FIELDS)
      .eq("slug", EVENT_SLUG)
      .eq("is_active", true)
      .single();

    if (error || !data) {
      return json({
        success: false,
        message: "Unable to load event settings.",
      }, 500);
    }

    return json({
      success: true,
      settings: data,
    });

  } catch {
    return json({
      success: false,
      message: "Something went wrong.",
    }, 500);
  }
}

export async function PATCH(request: Request) {
  try {
    const origin = request.headers.get("origin");

    if (origin !== new URL(request.url).origin) {
      return json({
        success: false,
        message: "Invalid request origin.",
      }, 403);
    }

    const staff = await getStaff();

    if (!staff) {
      return json({
        success: false,
        message: "Unauthorized",
      }, 401);
    }

    if (staff.role !== "admin") {
      return json({
        success: false,
        message: "Access denied",
      }, 403);
    }

    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return json({
        success: false,
        message: "Invalid request.",
      }, 400);
    }

    const parsed = eventSettingsSchema.safeParse(body);

    if (!parsed.success) {
      return json({
        success: false,
        message: "Invalid settings.",
      }, 400);
    }

    const supabase = createAdminClient();

    const { data, error } = await supabase
      .from("events")
      .update(parsed.data)
      .eq("slug", EVENT_SLUG)
      .eq("is_active", true)
      .select(EVENT_FIELDS)
      .single();

    if (error || !data) {
      return json({
        success: false,
        message: "Unable to save settings.",
      }, 500);
    }

    return json({
      success: true,
      message: "Event settings updated successfully.",
      settings: data,
    });

  } catch {
    return json({
      success: false,
      message: "Something went wrong.",
    }, 500);
  }
}