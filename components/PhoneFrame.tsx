import type { ReactNode } from "react";

export default function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black p-6 text-white">
      <div className="relative h-[760px] w-[370px] overflow-hidden rounded-[44px] border border-neutral-800 bg-[radial-gradient(ellipse_at_top,#0f3d33_0%,#050808_60%)] shadow-[0_0_80px_rgba(43,255,207,0.08)]">
        {children}
      </div>
    </div>
  );
}