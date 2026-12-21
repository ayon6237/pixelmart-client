import Link from "next/link";
import { ShieldAlert } from "lucide-react";

export default function UnauthorizedPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0b1120] px-4 text-center">
      <ShieldAlert className="h-14 w-14 text-rose-400" />
      <h1 className="mt-4 text-3xl font-bold text-white">Access Denied</h1>
      <p className="mt-2 max-w-md text-sm text-slate-400">
        You do not have permission to view this page with your current role.
      </p>
      <Link href="/" className="pm-btn-primary mt-6 px-6 py-2.5 text-sm">
        Go to Home
      </Link>
    </div>
  );
}