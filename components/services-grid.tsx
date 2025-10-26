'use client'; // Added use client for framer-motion

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { services } from '@/data/services';
import { motion } from 'framer-motion'; // Import motion
import {
  SmartphoneIcon,
  Laptop,
  Apple,
  Zap,
  Bot,
  EyeOff,
  Server,
  Users,
} from 'lucide-react'; // Import all possible icons

const iconMap = {
  SmartphoneIcon,
  Laptop,
  Apple,
  Zap,
  Bot,
  EyeOff,
  Server,
  Users,
} as const;

type ServiceIconName = keyof typeof iconMap;

// Add these variants at the top of the component or in a shared utility file if many components use them
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.9 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function ServicesGrid() {
  return (
    <motion.section
      className="relative py-20 px-4 bg-black text-white overflow-hidden"
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,255,157,0.1),_transparent_70%)]" />
      <div className="absolute inset-0 bg-[url('/placeholder.svg?height=1080&width=1920')] bg-cover bg-center opacity-5 mix-blend-screen" />
      <div className="scanline-overlay" />

      <div className="relative z-10 lg:container mx-auto">
        <motion.h2
          className="text-3xl md:text-5xl font-bold text-center mb-12 text-neon-glow-green"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Core Capabilities
        </motion.h2>

        <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-h-[80vh] overflow-y-auto ">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon as ServiceIconName];
            if (!IconComponent) return null;

            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="h-full"
              >
                <Card className="group relative bg-black/70 border border-neon-green/30 backdrop-blur-xl shadow-[0_0_20px_rgba(0,255,157,0.15)] hover:shadow-[0_0_40px_rgba(0,255,157,0.3)] hover:border-neon-green/60 transition-all duration-500 flex flex-col h-full overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-neon-green/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <CardHeader className="relative z-10 pb-4">
                    <div className="flex items-center justify-between mb-4">
                      <motion.div
                        className="w-14 h-14 rounded-lg bg-neon-green/10 flex items-center justify-center border border-neon-green/20"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ duration: 0.3 }}
                      >
                        <IconComponent className="w-7 h-7 text-neon-green" />
                      </motion.div>
                      <Badge className="bg-neon-green/20 text-neon-green border-neon-green/30 text-xs">
                        Active
                      </Badge>
                    </div>
                    <CardTitle className="text-xl font-bold text-white group-hover:text-neon-glow-green transition-colors duration-300">
                      {service.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="relative z-10 text-white/70 flex-grow flex flex-col justify-between">
                    <p className="mb-4 leading-relaxed">
                      {service.description}
                    </p>
                    <div className="mt-auto">
                      <div className="w-full h-1 bg-gradient-to-r from-neon-green/20 to-neon-green/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </motion.section>
  );
}
