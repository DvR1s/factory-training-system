"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function NavigationButtons() {

  const router = useRouter();

  return (
    <div className="flex gap-3">

      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="border border-blue-700 text-blue-700 px-4 py-2 rounded-xl hover:bg-blue-700 hover:text-white transition"
      >
        ← Back
      </button>

      {/* Home Button */}
      <Link
        href="/"
        className="border border-blue-700 text-blue-700 px-4 py-2 rounded-xl hover:bg-blue-700 hover:text-white transition"
      >
        Home
      </Link>

    </div>
  );
}