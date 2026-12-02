import { NextResponse } from "next/server";

import { createAdminClient } from "@/lib/supabase/admin";
import { registrationSchema } from "@/lib/validation";
import { normalizeCampaignSource } from "@/lib/campaigns";
import { verifyTurnstile } from "@/lib/security/verify-turnstile";

function jsonResponse(
  data: Record<string, unknown>,
  status: number
) {
  return NextResponse.json(data, {
    status,
    headers: {
      "Cache-Control": "private, no-store",
    },
  });
}

export async function POST(request: Request) {
  try {
    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return jsonResponse(
        {
          success: false,
          message: "Invalid request.",
        },
        400
      );
    }

    if (
      !body ||
      typeof body !== "object" ||
      Array.isArray(body)
    ) {
      return jsonResponse(
        {
          success: false,
          message: "Invalid registration data.",
        },
        400
      );
    }

    const input = body as Record<string, unknown>;

    // REGISTRATION VALIDATION

    const parsed = registrationSchema.safeParse(input);

    if (!parsed.success) {
      return jsonResponse(
        {
          success: false,
          message: "कृपया योग्य माहिती भरा.",
          errors: parsed.error.flatten().fieldErrors,
        },
        400
      );
    }

    // CLOUDFLARE SECURITY VERIFICATION

    const securityVerified = await verifyTurnstile(
      input.turnstile_token
    );

    if (!securityVerified) {
      return jsonResponse(
        {
          success: false,
          code: "SECURITY_VERIFICATION_FAILED",
          message:
            "Security Verification अयशस्वी झाले. कृपया पुन्हा प्रयत्न करा.",
        },
        403
      );
    }

    // SUPABASE DATABASE

    const supabase = createAdminClient();

    const { data, error } = await supabase.rpc(
      "register_attendee",
      {
        p_data: {
          ...parsed.data,

          registration_source: normalizeCampaignSource(
            parsed.data.registration_source
          ),
        },
      }
    );

    if (error) {
      console.error(
        "Registration database error:",
        error.code
      );

      return jsonResponse(
        {
          success: false,
          message: "नोंदणी करताना अडचण आली.",
        },
        500
      );
    }

    // REGISTRATION ERROR HANDLING

    if (!data?.success) {
      const messages: Record<string, string> = {
        EVENT_NOT_FOUND:
          "कार्यक्रम उपलब्ध नाही.",

        REGISTRATION_CLOSED:
          "कार्यक्रमाची नोंदणी बंद झाली आहे.",

        DUPLICATE_MOBILE:
          "या मोबाइल नंबरवर आधीच नोंदणी झाली आहे. कृपया आयोजकांशी संपर्क साधा.",

        EVENT_FULL:
          "कार्यक्रमाची नोंदणी क्षमता पूर्ण झाली आहे.",
      };

      return jsonResponse(
        {
          success: false,
          code: data?.code || "REGISTRATION_FAILED",
          message:
            messages[data?.code] ||
            "नोंदणी करता आली नाही. कृपया पुन्हा प्रयत्न करा.",
        },
        409
      );
    }

    // SUCCESSFUL REGISTRATION

    return jsonResponse(
      {
        success: true,
        message: "आपली नोंदणी यशस्वी झाली!",
        registrationNumber: data.registration_number,
        passUrl: `/pass/${data.qr_token}`,
      },
      201
    );

  } catch {
    console.error("Unexpected registration error.");

    return jsonResponse(
      {
        success: false,
        message:
          "नोंदणी करताना समस्या आली. कृपया पुन्हा प्रयत्न करा.",
      },
      500
    );
  }
}