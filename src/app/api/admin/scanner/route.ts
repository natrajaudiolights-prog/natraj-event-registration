import { NextRequest, NextResponse } from "next/server";
import { getStaff } from "@/lib/auth/require-staff";
import { createAdminClient } from "@/lib/supabase/admin";

const headers = {
  "Cache-Control": "private, no-store, max-age=0",
};

export async function POST(request: NextRequest) {
  try {

    // Prevent cross-origin check-in requests
    const origin = request.headers.get("origin");

    if (origin !== new URL(request.url).origin) {
      return NextResponse.json(
        {
          success: false,
          code: "INVALID_ORIGIN",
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
          code: "UNAUTHORIZED",
          message: "Authentication required",
        },
        { status: 401, headers }
      );
    }

    if (!["admin", "scanner"].includes(staff.role)) {
      return NextResponse.json(
        {
          success: false,
          code: "ACCESS_DENIED",
          message: "Access denied",
        },
        { status: 403, headers }
      );
    }

    const body = await request.json().catch(() => null);

    const qrValue =
      typeof body?.qrValue === "string"
        ? body.qrValue.trim()
        : "";

    // Accept only our event QR format
    const match = qrValue.match(
      /^NAL:([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i
    );

    if (!match) {
      return NextResponse.json(
        {
          success: false,
          code: "INVALID_PASS",
          message: "Invalid event QR pass",
        },
        { status: 400, headers }
      );
    }

    const token = match[1];

    const supabase = createAdminClient();

    const { data, error } = await supabase.rpc(
      "check_in_attendee",
      {
        p_token: token,
        p_staff_id: staff.id,
      }
    );

    if (error || !data) {
      console.error(
        "Scanner database error:",
        error?.code
      );

      throw new Error("Check-in failed");
    }
    if (
  data?.code === "GATE_CLOSED" ||
  data?.code === "OUTSIDE_EVENT_HOURS"
) {
  return NextResponse.json(
    {
      success: false,
      code: data.code,
      message:
        data.code === "GATE_CLOSED"
          ? "Gate entry is currently closed."
          : "Check-in is allowed only during event hours.",
    },
    {
      status: 409,
      headers: {
        "Cache-Control": "private, no-store",
      },
    }
  );
}

    const messages: Record<string, string> = {
      APPROVED: "Entry approved successfully",
      ALREADY_CHECKED_IN: "Attendee already checked in",
      CANCELLED: "This registration is cancelled",
      INVALID_PASS: "Invalid event pass",
      EVENT_NOT_FOUND: "Event not found",
      ACCESS_DENIED: "Access denied",
    };

    const status =
      data.code === "APPROVED" ? 200 :
      data.code === "ALREADY_CHECKED_IN" ? 409 :
      data.code === "CANCELLED" ? 409 :
      data.code === "ACCESS_DENIED" ? 403 :
      404;

    return NextResponse.json(
      {
        ...data,
        message:
          messages[data.code] || "Unable to verify pass",
      },
      { status, headers }
    );

  } catch {
    return NextResponse.json(
      {
        success: false,
        code: "SERVER_ERROR",
        message: "Unable to verify QR pass",
      },
      { status: 500, headers }
    );
  }
}
