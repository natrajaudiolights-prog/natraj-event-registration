import "server-only";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { connection } from "next/server";

export type StaffRole = "admin" | "scanner";

export async function getStaff() {
  await connection();

  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return null;
  }

  const admin = createAdminClient();

  const { data: staff, error: roleError } = await admin
    .from("staff_roles")
    .select("role")
    .eq("user_id", user.id)
    .maybeSingle();

  if (roleError || !staff) {
    return null;
  }

  if (
    staff.role !== "admin" &&
    staff.role !== "scanner"
  ) {
    return null;
  }

  return {
    id: user.id,
    email: user.email,
    role: staff.role as StaffRole,
  };
}

export async function requireStaff(
  allowedRoles: StaffRole[] = ["admin", "scanner"]
) {
  const staff = await getStaff();

  if (!staff) {
    redirect("/admin/login");
  }

  if (!allowedRoles.includes(staff.role)) {
    redirect("/admin/unauthorized");
  }

  return staff;
}