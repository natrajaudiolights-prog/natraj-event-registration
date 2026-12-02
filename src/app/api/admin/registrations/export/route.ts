import { NextResponse } from "next/server";
import { getStaff } from "@/lib/auth/require-staff";
import { createAdminClient } from "@/lib/supabase/admin";

const headers = {
  "Cache-Control": "private, no-store, max-age=0",
};

function csvEscape(value: unknown): string {
  let text = String(value ?? "");

  // Prevent Excel formula injection
  if (/^[\s]*[=+\-@]/.test(text) || /^[\t\r\n]/.test(text)) {
    text = "'" + text;
  }

  return `"${text.replace(/"/g, '""')}"`;
}

function formatDate(value: string | null) {
  if (!value) return "";

  return new Date(value).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
  });
}

export async function GET() {
  try {
    const staff = await getStaff();

    if (!staff) {
      return NextResponse.json(
        { success: false, message: "Authentication required" },
        { status: 401, headers }
      );
    }

    if (staff.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Access denied" },
        { status: 403, headers }
      );
    }

    const supabase = createAdminClient();

    const { data: event, error: eventError } = await supabase
      .from("events")
      .select("id")
      .eq("slug", "audiotrack-live-demo-2026")
      .single();

    if (eventError || !event) {
      throw new Error("Event not found");
    }

    const columns = [
      "Registration ID",
      "Full Name",
      "Mobile Number",
      "Business Name",
      "Business Type",
      "City / Village",
      "Taluka",
      "District",
      "Equipment Interest",
      "Registration Source",
      "Marketing Consent",
      "Registration Status",
      "Checked In",
      "Check-in Time",
      "Registered At",
    ];

    const csvRows: string[] = [
      columns.map(csvEscape).join(","),
    ];

    const batchSize = 500;
    let lastId: string | null = null;

    while (true) {
      let query = supabase
        .from("registrations")
        .select(`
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
        `)
        .eq("event_id", event.id)
        .order("id", { ascending: true })
        .limit(batchSize);

      if (lastId) {
        query = query.gt("id", lastId);
      }

      const { data, error } = await query;

      if (error || !data) {
        throw new Error("Unable to export registrations");
      }

      for (const item of data) {
        const row = [
          item.registration_number,
          item.full_name,
          item.mobile,
          item.business_name,
          item.business_type,
          item.city,
          item.taluka,
          item.district,
          item.equipment_interest,
          item.registration_source,
          item.marketing_consent ? "Yes" : "No",
          item.status,
          item.checked_in ? "Yes" : "No",
          formatDate(item.checked_in_at),
          formatDate(item.created_at),
        ];

        csvRows.push(row.map(csvEscape).join(","));
      }

      if (data.length < batchSize) break;

      lastId = data[data.length - 1].id;
    }

    const csv = "\uFEFF" + csvRows.join("\r\n");

    return new NextResponse(csv, {
      status: 200,
      headers: {
        ...headers,
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition":
          'attachment; filename="Natraj-Event-Registrations-2026.csv"',
        "X-Content-Type-Options": "nosniff",
      },
    });

  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to export registrations",
      },
      { status: 500, headers }
    );
  }
}