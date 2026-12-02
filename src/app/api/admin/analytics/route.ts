import { NextResponse } from "next/server";

import { getStaff } from "@/lib/auth/require-staff";

import { getAnalytics } from "@/lib/admin/get-analytics";

const headers = {
  "Cache-Control": "private, no-store, max-age=0",
};

export async function GET() {

  try {

    const staff = await getStaff();

    if (!staff) {

      return NextResponse.json(
        {
          success: false,
          message: "Authentication required",
        },
        {
          status: 401,
          headers,
        }
      );

    }

    if (staff.role !== "admin") {

      return NextResponse.json(
        {
          success: false,
          message: "Access denied",
        },
        {
          status: 403,
          headers,
        }
      );

    }

    const analytics = await getAnalytics();

    return NextResponse.json(
      analytics,
      {
        status: 200,
        headers,
      }
    );

  } catch {

    return NextResponse.json(
      {
        success: false,
        message: "Unable to load analytics.",
      },
      {
        status: 500,
        headers,
      }
    );

  }
}