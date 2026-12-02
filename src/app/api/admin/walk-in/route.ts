import { NextRequest, NextResponse } from "next/server";
import { getStaff } from "@/lib/auth/require-staff";
import { createAdminClient } from "@/lib/supabase/admin";
import { registrationSchema } from "@/lib/validation";

const headers = {
  "Cache-Control": "private, no-store, max-age=0",
};

export async function POST(request: NextRequest) {
  try {
    const origin = request.headers.get("origin");

    if (origin !== new URL(request.url).origin) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid request origin",
        },
        { status: 403, headers }
      );
    }

    const staff = await getStaff();

    if (!staff) {
      return NextResponse.json(
        {
          success: false,
          message: "Authentication required",
        },
        { status: 401, headers }
      );
    }

    if (!["admin", "scanner"].includes(staff.role)) {
      return NextResponse.json(
        {
          success: false,
          message: "Access denied",
        },
        { status: 403, headers }
      );
    }

    const body = await request.json().catch(() => null);

    const parsed = registrationSchema.safeParse({
      ...body,
      registration_source: "walk-in",
    });

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter valid registration details.",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400, headers }
      );
    }

    const supabase = createAdminClient();

    const { data, error } = await supabase.rpc(
      "register_walk_in_attendee",
      {
        p_data: parsed.data,
        p_staff_id: staff.id,
      }
    );

    if (error || !data) {
      console.error("Walk-in check-in error:", error?.code);

      throw new Error("Registration and check-in failed");
    }

    if (!data.success) {
      const messages: Record<string, string> = {
        DUPLICATE_MOBILE:
          "This mobile number is already registered. Please use the existing QR pass.",

        REGISTRATION_CLOSED:
          "Event registration is closed.",

        EVENT_FULL:
          "Event capacity has been reached.",

        EVENT_NOT_FOUND:
          "Event not found.",

        GATE_CLOSED:
          "Gate entry is currently closed.",

        OUTSIDE_EVENT_HOURS:
          "Check-in is allowed only during event hours.",

        ACCESS_DENIED:
          "You are not authorized to check in attendees.",
      };

      return NextResponse.json(
        {
          success: false,
          code: data.code,
          message:
            messages[data.code] ||
            "Registration and check-in failed.",
        },
        {
          status: data.code === "ACCESS_DENIED" ? 403 : 409,
          headers,
        }
      );
    }

    if (data.checked_in !== true) {
      throw new Error("Check-in confirmation unavailable");
    }

    return NextResponse.json(
      {
        success: true,
        message: "Registration and check-in successful.",
        registrationNumber: data.registration_number,
        passUrl: `/pass/${data.qr_token}`,
        checkedIn: true,
        checkedInAt: data.checked_in_at,
      },
      { status: 201, headers }
    );

  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to confirm registration and check-in.",
      },
      { status: 500, headers }
    );
  }
}