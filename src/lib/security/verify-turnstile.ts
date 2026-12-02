import "server-only";

type TurnstileResponse = {
  success: boolean;
  hostname?: string;
  action?: string;
  "error-codes"?: string[];
};

export async function verifyTurnstile(
  token: unknown
): Promise<boolean> {

  const secret = process.env.TURNSTILE_SECRET_KEY;

  const expectedHostname =
    process.env.TURNSTILE_EXPECTED_HOSTNAME;

  if (
    !secret ||
    typeof token !== "string" ||
    token.length === 0 ||
    token.length > 2048
  ) {
    return false;
  }

  const isTestKey =
    secret === "1x0000000000000000000000000000000AA";

  if (
    process.env.NODE_ENV === "production" &&
    (isTestKey || !expectedHostname)
  ) {
    return false;
  }

  try {

    const body = new URLSearchParams();

    body.set("secret", secret);
    body.set("response", token);

    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body,
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      }
    );

    if (!response.ok) {
      return false;
    }

    const result =
      (await response.json()) as TurnstileResponse;

    if (!result.success) {
      return false;
    }

    if (!isTestKey) {

      if (result.action !== "registration") {
        return false;
      }

      if (
        !expectedHostname ||
        result.hostname !== expectedHostname
      ) {
        return false;
      }

    }

    return true;

  } catch {

    return false;

  }
}