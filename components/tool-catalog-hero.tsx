'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function ToolCatalogHero() {
  return (
    <section className="relative flex items-center justify-center overflow-hidden bg-black px-4 py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,0,122,0.35),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(0,255,157,0.2),_transparent_62%)]" />
      <div className="absolute inset-0 bg-[url('/toolcatalog.jpg?height=720&width=1280')] bg-cover bg-center opacity-10 animate-pulse" />
      <div className="scanline-overlay" />

      <motion.div
        className="relative z-10 mx-auto max-w-3xl space-y-6 text-center text-white"
        initial={{ opacity: 0, y: 48 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <div className="flex justify-center">
          <Badge className="border border-white/20 bg-white/10 text-xs uppercase tracking-[0.35em] text-white/70 backdrop-blur">
            Arsenal Online
          </Badge>
        </div>

        <h1 className="text-balance text-4xl font-semibold tracking-tight text-neon-glow-red animate-flicker sm:text-6xl lg:text-7xl">
          Tool Catalog – Full Arsenal
        </h1>

        <p className="mx-auto max-w-xl text-lg text-white/70 sm:text-xl">
          Deploy advanced recon, intrusion, and countermeasure modules built for
          precision operations in hostile networks.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-white/60">
          <span className="rounded-full border border-white/15 px-4 py-2 backdrop-blur">
            Modular Payload Systems
          </span>
          <span className="rounded-full border border-white/15 px-4 py-2 backdrop-blur">
            Real-time Threat Analytics
          </span>
          <span className="rounded-full border border-white/15 px-4 py-2 backdrop-blur">
            Zero-Signature Deployments
          </span>
        </div>

        <div className="flex flex-wrap justify-center gap-3 pt-4">
          <Link href="#explore">
            <Button className="border border-neon-red/80 bg-neon-red px-8 py-6 text-sm font-semibold uppercase tracking-wide text-white shadow-[0_0_20px_rgba(255,0,122,0.45)] transition hover:scale-[1.02]">
              Browse Modules
            </Button>
          </Link>
          <Link href="/contact">
            <Button
              variant="outline"
              className="border border-neon-green/60 bg-transparent px-8 py-6 text-sm font-semibold uppercase tracking-wide text-neon-green transition hover:bg-neon-green/10 hover:shadow-[0_0_20px_rgba(0,255,157,0.35)] hover:scale-[1.02]"
            >
              Request Briefing
            </Button>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
