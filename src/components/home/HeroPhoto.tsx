"use client";

import { motion } from "framer-motion";
import { ProfilePhoto } from "@/components/ui/ProfilePhoto";

export function HeroPhoto() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <ProfilePhoto size="lg" />
    </motion.div>
  );
}
