'use client';

import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';

export default function ShadowOpsHero() {
  return (
    <section className="relative flex  items-center justify-center overflow-hidden bg-black px-4 py-20 text-center">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,0,122,0.3),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(0,255,157,0.2),_transparent_65%)]" />
      <div className="absolute inset-0 bg-[url('/advancedtools.jpg?height=720&width=1280')] bg-cover bg-center opacity-10 animate-pulse" />
      <div className="scanline-overlay" />

      <motion.div
        className="relative z-10 mx-auto max-w-3xl space-y-6 text-white"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <div className="flex justify-center">
          <Badge className="border border-white/20 bg-white/10 text-xs uppercase tracking-[0.35em] text-white/70 backdrop-blur">
            Classified Access Channel
          </Badge>
        </div>

        <h1 className="text-4xl font-bold tracking-tight text-neon-glow-red animate-flicker md:text-6xl lg:text-7xl">
          ShadowOps — Advanced Access Tools
        </h1>

        <p className="mx-auto max-w-2xl text-base text-white/70 sm:text-lg">
          Breach high-security perimeters with adaptive ingress frameworks,
          autonomous evasion protocols, and precision payload delivery.
        </p>

        <div className="flex flex-wrap justify-center gap-3 text-sm text-white/60">
          <span className="rounded-full border border-white/15 px-4 py-2 backdrop-blur">
            Adaptive Entry Algorithms
          </span>
          <span className="rounded-full border border-white/15 px-4 py-2 backdrop-blur">
            Quantum Obfuscation Layer
          </span>
          <span className="rounded-full border border-white/15 px-4 py-2 backdrop-blur">
            Zero-Latency Penetration
          </span>
        </div>
      </motion.div>
    </section>
  );
}
