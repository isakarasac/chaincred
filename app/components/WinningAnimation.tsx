"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface WinningAnimationProps {
  show: boolean;
  reward: string;
  onClose: () => void;
}

export default function WinningAnimation({ show, reward, onClose }: WinningAnimationProps) {
  const [confetti, setConfetti] = useState<Array<{ id: number; x: number; color: string }>>([]);

  useEffect(() => {
    if (show) {
      // Generate confetti
      const pieces = Array.from({ length: 30 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        color: ['#FFD700', '#FF69B4', '#00BFFF', '#32CD32', '#FF4500'][Math.floor(Math.random() * 5)]
      }));
      setConfetti(pieces);

      // Auto close after 3 seconds
      const timer = setTimeout(onClose, 3000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  if (!show) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
    >
      {/* Confetti */}
      {confetti.map((piece) => (
        <motion.div
          key={piece.id}
          className="absolute w-3 h-3 rounded-full"
          style={{
            backgroundColor: piece.color,
            left: `${piece.x}%`,
            top: '20%',
          }}
          animate={{
            y: [0, window.innerHeight],
            x: [0, (Math.random() - 0.5) * 200],
            rotate: [0, 360 * (Math.random() > 0.5 ? 1 : -1)],
            opacity: [1, 0],
          }}
          transition={{
            duration: 2 + Math.random(),
            ease: "easeOut"
          }}
        />
      ))}

      {/* Winning Message */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        className="glass-strong rounded-3xl p-12 text-center pointer-events-auto relative z-10"
      >
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 0.5,
            repeat: 2,
          }}
        >
          <div className="text-8xl mb-6">🎉</div>
        </motion.div>

        <h2 className="text-4xl font-bold mb-4 gradient-text">
          YOU WON!
        </h2>

        <div className="text-6xl mb-6 font-bold text-yellow-400">
          {reward}
        </div>

        <motion.button
          onClick={onClose}
          className="btn-primary"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Awesome! 🎊
        </motion.button>
      </motion.div>

      {/* Background glow */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 blur-3xl"
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
      />
    </motion.div>
  );
}

