'use client'; // Added use client for framer-motion

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TextIcon as Telegram, Mail, HardDrive } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion'; // Import motion
import info from '@/data/info.json';

export default function ContactInfo() {
  return (
    <motion.section
      className="py-20 px-4 bg-black text-white"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="container mx-auto text-center">
        <motion.h2
          className="text-3xl md:text-5xl font-bold mb-12 text-neon-glow-red"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          Reach Out Privately
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <Card className="bg-black/60 border border-neon-green/50 backdrop-blur-xl shadow-[0_0_30px_rgba(0,255,157,0.2)] hover:shadow-[0_0_50px_rgba(0,255,157,0.4)] hover:scale-105 transition-all duration-500 flex flex-col items-center text-center p-6 h-full">
              <CardHeader className="flex items-center justify-center pb-4 gap-4">
                <motion.div
                  className="w-16 h-16 rounded-full bg-neon-green/10 flex items-center justify-center"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Telegram className="w-8 h-8 text-neon-green" />
                </motion.div>
                <CardTitle className="text-xl font-bold text-neon-glow-green text-nowrap">
                  Telegram
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col justify-center flex-grow">
                <p className="text-gray-300 text-sm mb-4">
                  Instant encrypted messaging for quick responses.
                </p>
                <Link
                  href="https://t.me/your_username_here"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-neon-red transition-colors"
                >
                  @your_username_here
                </Link>
              </CardContent>
            </Card>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.4 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <Card className="bg-black/60 border border-neon-green/50 backdrop-blur-xl shadow-[0_0_30px_rgba(0,255,157,0.2)] hover:shadow-[0_0_50px_rgba(0,255,157,0.4)] hover:scale-105 transition-all duration-500 flex flex-col items-center text-center p-6 h-full">
              <CardHeader className="flex items-center justify-center pb-4 gap-4">
                <motion.div
                  className="w-16 h-16 rounded-full bg-neon-green/10 flex items-center justify-center"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Mail className="w-8 h-8 text-neon-green" />
                </motion.div>
                <CardTitle className="text-xl font-bold text-neon-glow-green text-nowrap">
                  ProtonMail
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col justify-center flex-grow">
                <p className="text-gray-300 text-sm mb-4">
                  Secure email for detailed inquiries and attachments.
                </p>
                <Link
                  href={`mailto:${info.email}`}
                  className="text-gray-300 hover:text-neon-red transition-colors"
                >
                  {info.email}
                </Link>
              </CardContent>
            </Card>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.5 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <Card className="bg-black/60 border border-neon-green/50 backdrop-blur-xl shadow-[0_0_30px_rgba(0,255,157,0.2)] hover:shadow-[0_0_50px_rgba(0,255,157,0.4)] hover:scale-105 transition-all duration-500 flex flex-col items-center text-center p-6 h-full">
              <CardHeader className="flex items-center justify-center pb-4 gap-4">
                <motion.div
                  className="w-16 h-16 rounded-full bg-neon-green/10 flex items-center justify-center"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <HardDrive className="w-8 h-8 text-neon-green" />
                </motion.div>
                <CardTitle className="text-xl font-bold text-neon-glow-green text-nowrap">
                  Secure ZIP Delivery
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col justify-center flex-grow">
                <p className="text-gray-300 text-sm mb-4">
                  Encrypted file transfer for sensitive data.
                </p>
                <span className="text-gray-300">Available upon request</span>
              </CardContent>
            </Card>
          </motion.div>
        </div>
        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <Card className="bg-black/60 border border-neon-red/50 backdrop-blur-xl shadow-[0_0_30px_rgba(255,0,122,0.2)] p-6">
            <CardContent className="text-gray-400 text-sm italic leading-relaxed">
              For cybersecurity labs, red teamers, and research only.
              Unauthorized use is prohibited under IT Act & Global Cybercrime
              Laws.
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.section>
  );
}
