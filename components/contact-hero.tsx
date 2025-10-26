'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import info from '@/data/info.json';
import Link from 'next/link';

export default function ContactHero() {
  return (
    <section className="relative  flex items-center justify-center text-center px-4 py-20 bg-black overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,0,122,0.3),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(0,255,157,0.2),_transparent_60%)]" />
      <div className="absolute inset-0 bg-[url('/contact.jpg?height=720&width=1280')] bg-cover bg-center opacity-10 animate-pulse" />
      <div className="scanline-overlay" />

      <motion.div
        className="relative z-10 max-w-3xl mx-auto space-y-6 text-white"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <div className="flex justify-center">
          <Badge className="border border-white/20 bg-white/10 text-xs uppercase tracking-[0.35em] text-white/70 backdrop-blur">
            Secure Channel
          </Badge>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-neon-glow-red animate-flicker">
          Get in Touch – Secure Communications
        </h1>

        <p className="mx-auto max-w-2xl text-lg text-white/70 sm:text-xl">
          Reach out through encrypted channels for inquiries, support, or
          collaboration. All communications are protected with end-to-end
          encryption.
        </p>

        <div className="flex flex-wrap justify-center gap-3 text-sm text-white/60">
          <span className="rounded-full border border-white/15 px-4 py-2 backdrop-blur">
            Encrypted Messaging
          </span>
          <span className="rounded-full border border-white/15 px-4 py-2 backdrop-blur">
            24/7 Support
          </span>
          <span className="rounded-full border border-white/15 px-4 py-2 backdrop-blur">
            Anonymous Contact
          </span>
        </div>

        <div className="flex flex-col justify-center gap-4 pt-4 sm:flex-row">
          <Link
            href={`mailto:${info.email}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="w-full border border-neon-red/80 bg-neon-red px-10 py-6 text-base font-semibold uppercase tracking-wider text-white shadow-[0_0_25px_rgba(255,0,122,0.45)] transition hover:scale-[1.02]">
              Send Email
            </Button>
          </Link>
          <Link href={info.whatsapp} target="_blank" rel="noopener noreferrer">
            <Button
              variant="outline"
              className="w-full border border-neon-green/60 bg-transparent px-10 py-6 text-base font-semibold uppercase tracking-wider text-neon-green transition hover:bg-neon-green/10 hover:shadow-[0_0_25px_rgba(0,255,157,0.35)] hover:scale-[1.02]"
            >
              WhatsApp Chat
            </Button>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
