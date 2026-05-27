"use client";

import { useState } from "react";
import { Hero } from "@/components/Hero";
import { ProductDemo } from "@/components/ProductDemo";
import { LogoStrip } from "@/components/LogoStrip";
import { FooterNav } from "@/components/FooterNav";
import { ReserveModal } from "@/components/ReserveModal";

export default function Page() {
  const [open, setOpen] = useState(false);
  return (
    <main>
      <Hero onReserve={() => setOpen(true)} />
      <ProductDemo />
      <LogoStrip />
      <FooterNav />
      <ReserveModal open={open} onClose={() => setOpen(false)} />
    </main>
  );
}
