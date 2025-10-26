'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function ServicesHero() {
  return (
    <section className="relative flex  items-center justify-center overflow-hidden bg-black px-4 py-20 text-center">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,0,122,0.3),_transparent_58%),radial-gradient(circle_at_bottom,_rgba(0,255,157,0.18),_transparent_62%)]" />
      <div className="absolute inset-0 bg-[url('/services.jpg?height=720&width=1280')] bg-cover bg-center opacity-10 animate-pulse" />
      <div className="scanline-overlay" />

      <motion.div
        className="relative z-10 mx-auto flex max-w-3xl flex-col items-center space-y-6 text-white"
        initial={{ opacity: 0, y: 48 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <Badge className="border border-white/20 bg-white/10 text-xs uppercase tracking-[0.35em] text-white/70 backdrop-blur">
          Strategic Operations Division
        </Badge>

        <h1 className="text-balance text-4xl font-bold tracking-tight text-neon-glow-red animate-flicker md:text-6xl lg:text-7xl">
          Our Services
        </h1>

        <p className="max-w-xl text-lg text-white/70 sm:text-xl">
          Execute covert engagements with bespoke reconnaissance, intrusion, and
          countermeasure programs engineered for precision control.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <Link href="#capabilities">
            <Button className="border border-neon-red/80 bg-neon-red px-8 py-6 text-sm font-semibold uppercase tracking-wide text-white shadow-[0_0_20px_rgba(255,0,122,0.45)] transition hover:scale-[1.02]">
              Explore Capabilities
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
