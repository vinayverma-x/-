'use client'; // Added use client for framer-motion

import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion'; // Import motion

export default function HomeAbout() {
  return (
    <motion.section
      className="relative py-20 px-4 bg-black text-white overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,255,157,0.1),_transparent_70%)]" />
      <div className="absolute inset-0 bg-[url('/placeholder.svg?height=1080&width=1920')] bg-cover bg-center opacity-5 mix-blend-screen" />
      <div className="scanline-overlay" />

      <div className="relative z-10 container mx-auto text-center max-w-4xl">
        <motion.div
          className="flex justify-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <Badge className="border border-white/20 bg-white/10 text-xs uppercase tracking-[0.35em] text-white/70 backdrop-blur">
            Elite Cyber Tools
          </Badge>
        </motion.div>

        <motion.h2
          className="text-3xl md:text-5xl font-bold mb-8 text-neon-glow-red"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          About ShadowSuite
        </motion.h2>

        <motion.p
          className="text-lg md:text-xl text-gray-300 leading-relaxed mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          ShadowSuite is a premier provider of advanced Remote Access Tools
          (RATs), meticulously engineered for cybersecurity professionals, red
          teamers, and ethical hackers. Our arsenal is designed to empower you
          with unparalleled control and stealth in complex cyber simulations and
          research environments. We focus on delivering cutting-edge solutions
          that are both powerful and undetectable.
        </motion.p>

        <motion.p
          className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.4 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          Our tools are developed with a deep understanding of modern security
          protocols and evasion techniques, ensuring maximum effectiveness in
          real-world scenarios. Whether you're conducting penetration tests,
          vulnerability assessments, or advanced cyber defense research,
          ShadowSuite provides the elite-level capabilities you need to stay
          ahead.
        </motion.p>

        <motion.div
          className="flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.5 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="rounded-full border border-white/15 px-4 py-2 backdrop-blur text-sm text-white/60">
            Undetectable RATs
          </span>
          <span className="rounded-full border border-white/15 px-4 py-2 backdrop-blur text-sm text-white/60">
            Ethical Hacking Tools
          </span>
          <span className="rounded-full border border-white/15 px-4 py-2 backdrop-blur text-sm text-white/60">
            Red Team Arsenal
          </span>
        </motion.div>
      </div>
    </motion.section>
  );
}
