'use client';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';

interface ToolPageHeroProps {
  name: string;
  tagline: string;
}

export default function ToolPageHero({ name, tagline }: ToolPageHeroProps) {
  return (
    <section className="relative flex h-[60vh] items-center justify-center overflow-hidden bg-black px-6 py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,0,122,0.3),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(0,255,157,0.2),_transparent_60%)]" />
      <div className="absolute inset-0 bg-[url('/toolcatalog.jpg?height=720&width=1280')] bg-cover bg-center opacity-10 animate-pulse" />
      <div className="scanline-overlay" />

      <motion.div
        className="relative z-10 w-full max-w-3xl"
        initial={{ opacity: 0, y: 48 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
      >
        <div className="space-y-6 px-8 py-10 text-center text-white">
          <div className="flex justify-center">
            <Badge className="border border-white/20 bg-white/10 text-xs uppercase tracking-[0.35em] text-white/70 backdrop-blur">
              Signal Locked
            </Badge>
          </div>

          <h1 className="text-balance text-4xl font-semibold tracking-tight text-neon-glow-red animate-flicker sm:text-5xl lg:text-6xl">
            {name}
          </h1>

          <p className="mx-auto max-w-2xl text-lg text-neon-glow-green md:text-xl">
            {tagline}
          </p>
        </div>
      </motion.div>
    </section>
  );
}
