'use client';

import { Button } from '@/components/ui/button';
import info from '@/data/info.json';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function HomeHero() {
  return (
    <section className="relative isolate h-screen overflow-hidden bg-black">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,0,122,0.35),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(0,255,157,0.25),_transparent_60%)]" />
      <div className="absolute inset-0 bg-[url('/bg2.jpg?height=1080&width=1920')] bg-cover bg-center opacity-10 animate-pulse" />
      <div className="scanline-overlay" />

      <motion.div
        className="relative z-10 flex h-full items-center justify-center px-4 py-20"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <div className="flex flex-col items-center gap-6 text-center">
          <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl ">
            <span className="text-neon-glow-red animate-flicker">
              ShadowSuite
            </span>
            <br />
            <span className="text-neon-glow-green">
              Precision. Control. Stealth.
            </span>
          </h1>

          <p className="max-w-2xl text-balance text-lg text-white/70 sm:text-xl">
            Command a suite of elite cyber operations tools engineered for
            covert engagements. Real-time orchestration, precision telemetry,
            and uncompromising anonymity in every deployment.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-white/60">
            <span className="rounded-full border border-white/10 px-4 py-2 backdrop-blur">
              Zero-Signature Payloads
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2 backdrop-blur">
              Adaptive Recon Modules
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2 backdrop-blur">
              Autonomous Evasion Layer
            </span>
          </div>

          <div className="flex flex-col gap-4 pt-4 sm:flex-row">
            <Link href="/tool-catalog">
              <Button className="w-full border border-neon-red/80 bg-neon-red px-10 py-6 text-base font-semibold uppercase tracking-wider text-white shadow-[0_0_25px_rgba(255,0,122,0.45)] transition hover:scale-[1.02]">
                Explore Tool Catalog
              </Button>
            </Link>
            <Link
              href={info.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="outline"
                className="w-full border border-neon-green/60 bg-transparent px-10 py-6 text-base font-semibold uppercase tracking-wider text-neon-green transition hover:bg-neon-green/10 hover:shadow-[0_0_25px_rgba(0,255,157,0.35)] hover:scale-[1.02]"
              >
                Chat on WhatsApp
              </Button>
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
