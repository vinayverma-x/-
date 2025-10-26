'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import info from '@/data/info.json';

export default function WhatsAppButton() {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="fixed bottom-8 right-8 z-50"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <Link
        href={info.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="flex justify-center items-center gap-2 bg-neon-green text-black p-3 rounded-full shadow-[0_0_20px_rgba(0,255,157,0.5)] transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,255,157,0.8)] hover:scale-110"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label="Chat on WhatsApp"
      >
        <motion.div
          animate={{ rotate: hovered ? 360 : 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          <MessageCircle className="w-7 h-7" />
        </motion.div>
        <AnimatePresence>
          {hovered && (
            <motion.span
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 'auto', opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="font-bold text-sm whitespace-nowrap overflow-hidden"
            >
              💬 Chat on WhatsApp
            </motion.span>
          )}
        </AnimatePresence>
      </Link>
    </motion.div>
  );
}
