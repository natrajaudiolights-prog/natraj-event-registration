import { NextRequest, NextResponse } from "next/server";
import { getStaff } from "@/lib/auth/require-staff";
import { getRegistrations } from "@/lib/admin/get-registrations";

const headers = {
  "Cache-Control": "private, no-store, max-age=0",
};

export async function GET(request: NextRequest) {
  try {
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

    if (staff.role !== "admin") {
      return NextResponse.json(
        {
          success: false,
          message: "Access denied",
        },
        { status: 403, headers }
      );
    }

    const params = request.nextUrl.searchParams;

    const pageValue = Number(
      params.get("page") || "1"
    );

    const result = await getRegistrations({
      search: params.get("search") || "",
      businessType: params.get("businessType") || "",
      district: params.get("district") || "",
      status: params.get("status") || "",
      page: Number.isFinite(pageValue)
        ? Math.max(1, Math.floor(pageValue))
        : 1,
    });

    return NextResponse.json(
      {
        success: true,
        ...result,
      },
      { headers }
    );

  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to load registrations",
      },
      { status: 500, headers }
    );
  }
}