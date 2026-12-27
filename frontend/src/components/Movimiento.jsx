'use client';
import { MotionConfig } from 'motion/react';

// Las animaciones de Motion respetan "reducir movimiento" del sistema
export default function Movimiento({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
