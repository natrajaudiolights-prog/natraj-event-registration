import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const origin = request.headers.get("origin");

  if (origin !== new URL(request.url).origin) {
    return NextResponse.json(
      { success: false },
      { status: 403 }
    );
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.signOut({
    scope: "local",
  });

  return NextResponse.json(
    { success: !error },
    {
      status: error ? 500 : 200,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}