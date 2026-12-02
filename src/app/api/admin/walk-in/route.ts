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
      "register_attendee",
      {
        p_data: parsed.data,
      }
    );

    if (error || !data) {
      console.error("Walk-in registration error:", error?.code);

      throw new Error("Registration failed");
    }

    if (!data.success) {
      const messages: Record<string, string> = {
        DUPLICATE_MOBILE:
          "This mobile number is already registered.",
        REGISTRATION_CLOSED:
          "Event registration is closed.",
        EVENT_FULL:
          "Event capacity has been reached.",
        EVENT_NOT_FOUND:
          "Event not found.",
      };

      return NextResponse.json(
        {
          success: false,
          code: data.code,
          message:
            messages[data.code] || "Registration failed.",
        },
        { status: 409, headers }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Walk-in registration successful.",
        registrationNumber: data.registration_number,
        passUrl: `/pass/${data.qr_token}`,
      },
      { status: 201, headers }
    );

  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to complete registration.",
      },
      { status: 500, headers }
    );
  }
}