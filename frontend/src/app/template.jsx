'use client';
// Next vuelve a montar el template en cada navegación: entrada suave de cada página.
import { motion } from 'motion/react';

export default function Template({ children }) {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}
