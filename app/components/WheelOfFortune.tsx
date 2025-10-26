"use client";

import { motion, useAnimation } from "framer-motion";
import { useState, useEffect } from "react";
import { Gift, Sparkles } from "lucide-react";

interface WheelOfFortuneProps {
  isSpinning: boolean;
  onSpin: () => void;
  disabled?: boolean;
}

const rewards = [
  { label: "5 Points", color: "#FFD700", emoji: "💰" },
  { label: "Nothing", color: "#666666", emoji: "😢" },
  { label: "10 Points", color: "#4ECDC4", emoji: "🎁" },
  { label: "Trust +1", color: "#95E1D3", emoji: "⭐" },
  { label: "Nothing", color: "#555555", emoji: "💔" },
  { label: "0.01 SUI", color: "#AA96DA", emoji: "💎" },
  { label: "Trust +2", color: "#FCBAD3", emoji: "🏆" },
  { label: "20 Points", color: "#FFFFD2", emoji: "🎉" },
];

export default function WheelOfFortune({ isSpinning, onSpin, disabled }: WheelOfFortuneProps) {
  const controls = useAnimation();
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    if (isSpinning) {
      const spins = 5; // Number of full rotations
      const randomDegree = Math.floor(Math.random() * 360);
      const totalRotation = rotation + (360 * spins) + randomDegree;
      
      controls.start({
        rotate: totalRotation,
        transition: {
          duration: 3,
          ease: [0.25, 0.1, 0.25, 1],
        }
      }).then(() => {
        setRotation(totalRotation % 360);
      });
    }
  }, [isSpinning, controls, rotation]);

  return (
    <div className="relative flex flex-col items-center">
      {/* Wheel Container */}
      <div className="relative w-64 h-64 mb-6">
        {/* Pointer/Arrow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-20">
          <div className="w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[30px] border-t-yellow-400 drop-shadow-lg"></div>
        </div>

        {/* Outer Glow */}
        {isSpinning && (
          <motion.div
            className="absolute inset-0 rounded-full blur-2xl opacity-50"
            style={{
              background: "radial-gradient(circle, rgba(255,215,0,0.5) 0%, transparent 70%)"
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
          />
        )}

        {/* Wheel */}
        <motion.div
          className="relative w-full h-full rounded-full shadow-2xl overflow-hidden border-8 border-yellow-400"
          animate={controls}
          style={{
            background: "conic-gradient(from 0deg, " + 
              rewards.map((r, i) => `${r.color} ${(i * 45)}deg ${((i + 1) * 45)}deg`).join(", ") + ")"
          }}
        >
          {/* Center Circle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-full shadow-lg border-4 border-white flex items-center justify-center">
            <Gift className="w-8 h-8 text-white" />
          </div>

          {/* Reward Segments */}
          {rewards.map((reward, index) => {
            const angle = (index * 45) + 22.5;
            const radian = (angle * Math.PI) / 180;
            const x = 50 + 35 * Math.cos(radian);
            const y = 50 + 35 * Math.sin(radian);
            
            return (
              <div
                key={index}
                className="absolute text-sm font-bold text-white drop-shadow-md text-center"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  transform: `translate(-50%, -50%) rotate(${angle + 90}deg)`,
                }}
              >
                <div className="text-2xl mb-1">{reward.emoji}</div>
                <div className="text-xs whitespace-nowrap">{reward.label}</div>
              </div>
            );
          })}
        </motion.div>

        {/* Decorative Stars */}
        {isSpinning && (
          <>
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute"
                style={{
                  left: `${50 + 60 * Math.cos((i * 60) * Math.PI / 180)}%`,
                  top: `${50 + 60 * Math.sin((i * 60) * Math.PI / 180)}%`,
                }}
                animate={{
                  scale: [0, 1, 0],
                  rotate: [0, 180, 360],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              >
                <Sparkles className="w-6 h-6 text-yellow-400" />
              </motion.div>
            ))}
          </>
        )}
      </div>

      {/* Spin Button */}
      <motion.button
        onClick={onSpin}
        disabled={disabled || isSpinning}
        className={`relative px-8 py-4 rounded-xl font-bold text-lg transition-all ${
          disabled || isSpinning
            ? "bg-gray-600 cursor-not-allowed opacity-50"
            : "bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 hover:from-yellow-500 hover:via-yellow-600 hover:to-yellow-700 shadow-lg hover:shadow-xl"
        }`}
        whileHover={!disabled && !isSpinning ? { scale: 1.05 } : {}}
        whileTap={!disabled && !isSpinning ? { scale: 0.95 } : {}}
      >
        {isSpinning ? (
          <span className="flex items-center space-x-2">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            >
              <Gift className="w-5 h-5" />
            </motion.div>
            <span>SPINNING...</span>
          </span>
        ) : (
          <span className="flex items-center space-x-2">
            <Gift className="w-5 h-5" />
            <span>🎡 SPIN THE WHEEL</span>
          </span>
        )}
      </motion.button>

      {/* Info Text */}
      <p className="mt-4 text-sm text-gray-400 text-center">
        Free daily spin! Win points, SUI, or trust score! 🎁
      </p>
    </div>
  );
}

