"use client";

import { motion } from "framer-motion";
import { Gift } from "lucide-react";

interface SpinningWheelProps {
  isSpinning: boolean;
  onSpin: () => void;
  disabled?: boolean;
}

export default function SpinningWheel({ isSpinning, onSpin, disabled }: SpinningWheelProps) {
  return (
    <div className="relative">
      {/* Spinning Wheel */}
      <motion.button
        onClick={onSpin}
        disabled={disabled || isSpinning}
        className={`relative w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 py-4 px-6 rounded-xl font-bold transition-all flex items-center justify-center space-x-3 overflow-hidden ${
          disabled || isSpinning ? 'opacity-50 cursor-not-allowed' : 'transform hover:scale-105'
        }`}
        whileTap={!disabled && !isSpinning ? { scale: 0.95 } : {}}
      >
        {/* Background Animation */}
        {isSpinning && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600"
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{
              backgroundSize: '200% 200%',
            }}
          />
        )}

        {/* Spinning Icon */}
        <motion.div
          animate={isSpinning ? {
            rotate: 360,
            scale: [1, 1.2, 1],
          } : {}}
          transition={isSpinning ? {
            rotate: {
              duration: 1,
              repeat: Infinity,
              ease: "linear"
            },
            scale: {
              duration: 0.5,
              repeat: Infinity,
              ease: "easeInOut"
            }
          } : {}}
          className="relative z-10"
        >
          <Gift className="w-6 h-6" />
        </motion.div>

        {/* Text */}
        <span className="relative z-10">
          {isSpinning ? "🎡 SPINNING..." : "🎡 Daily Wheel (Free!)"}
        </span>

        {/* Particles when spinning */}
        {isSpinning && (
          <>
            <motion.div
              className="absolute w-2 h-2 bg-yellow-400 rounded-full"
              animate={{
                x: [0, 50, 100],
                y: [0, -30, 0],
                opacity: [1, 0.5, 0],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
              }}
            />
            <motion.div
              className="absolute w-2 h-2 bg-pink-400 rounded-full"
              animate={{
                x: [0, -50, -100],
                y: [0, -30, 0],
                opacity: [1, 0.5, 0],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: 0.3,
              }}
            />
          </>
        )}
      </motion.button>

      {/* Glow effect when spinning */}
      {isSpinning && (
        <motion.div
          className="absolute inset-0 rounded-xl blur-xl opacity-50 bg-gradient-to-r from-purple-500 to-pink-500"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      )}
    </div>
  );
}

