"use client";

import {
  SignIn
} from "@clerk/nextjs";

export default function StaffLoginPage() {

  return (

    <div className="min-h-screen bg-gradient-to-br from-zinc-100 via-white to-zinc-200 flex items-center justify-center p-5">

      {/* LOGIN CARD */}
      <div className="bg-white shadow-[0_20px_80px_rgba(0,0,0,0.12)] rounded-[35px] overflow-hidden w-full max-w-md border border-zinc-200">

        {/* HEADER */}
        <div className="bg-gradient-to-r from-black to-zinc-800 text-white text-center px-6 py-10">

          <h1 className="text-5xl font-black tracking-tight">
            Staff Login
          </h1>

          <p className="text-zinc-400 mt-3 text-lg">
            Printeda Staff Panel Access
          </p>

        </div>

        {/* LOGIN */}
        <div className="p-6 flex justify-center">

          <SignIn
            routing="hash"
            forceRedirectUrl="/staff"
          />

        </div>

      </div>

    </div>
  );
}