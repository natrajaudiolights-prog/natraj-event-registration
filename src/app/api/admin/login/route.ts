import { NextResponse } from "next/server";
import { z } from "zod";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

const loginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(256),
});

export async function POST(request: Request) {
  try {
    const origin = request.headers.get("origin");

    if (origin !== new URL(request.url).origin) {
      return NextResponse.json(
        { success: false, message: "Invalid request." },
        { status: 403 }
      );
    }

    const body = await request.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "योग्य Email आणि Password लिहा.",
        },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    const { data, error } =
      await supabase.auth.signInWithPassword({
        email: parsed.data.email,
        password: parsed.data.password,
      });

    if (error || !data.user) {
      return NextResponse.json(
        {
          success: false,
          message: "Login अयशस्वी. माहिती तपासा.",
        },
        { status: 401 }
      );
    }

    const admin = createAdminClient();

    const { data: staff, error: roleError } = await admin
      .from("staff_roles")
      .select("role")
      .eq("user_id", data.user.id)
      .maybeSingle();

    if (
      roleError ||
      !staff ||
      !["admin", "scanner"].includes(staff.role)
    ) {
      await supabase.auth.signOut();

      return NextResponse.json(
        {
          success: false,
          message: "या खात्याला प्रवेशाची परवानगी नाही.",
        },
        { status: 403 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        redirectTo:
          staff.role === "admin"
            ? "/admin/dashboard"
            : "/admin/scanner",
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
        message: "Login करताना अडचण आली.",
      },
      { status: 500 }
    );
  }
}