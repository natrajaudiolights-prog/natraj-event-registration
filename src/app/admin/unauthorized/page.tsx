import Link from "next/link";

export default function UnauthorizedPage() {
  return (
    <main className="min-h-screen grid place-items-center bg-[#040810] text-white p-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-red-400">
          Access Denied
        </h1>

        <p className="mt-4">
          तुम्हाला या पृष्ठाचा वापर करण्याची परवानगी नाही.
        </p>

        <Link
          href="/admin/login"
          className="inline-block mt-6 text-cyan-400"
        >
          Back to Login
        </Link>
      </div>
    </main>
  );
}