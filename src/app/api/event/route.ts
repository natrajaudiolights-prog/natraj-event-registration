import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function GET() {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      }
    );

    const { data, error } = await supabase
      .from("events")
      .select(`
        slug,
        title,
        organizer,
        event_date,
        start_time,
        end_time,
        venue,
        contact_number,
        registration_open
      `)
      .eq("slug", "audiotrack-live-demo-2026")
      .eq("is_active", true)
      .single();

    if (error || !data) {
      return NextResponse.json(
        {
          success: false,
          message: "Event unavailable.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        event: data,
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Server error.",
      },
      { status: 500 }
    );
  }
}