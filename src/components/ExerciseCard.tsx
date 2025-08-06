"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface Exercise {
  name: string;
  sets: number;
  reps: string;
  description: string;
}

interface ExerciseCardProps {
  exercise: Exercise;
  index: number;
}

export default function ExerciseCard({ exercise, index }: ExerciseCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="relative bg-white rounded-xl shadow-lg p-6 border border-gray-200 hover:shadow-xl transition-shadow duration-300"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.1,
        type: "spring",
        stiffness: 100,
        damping: 15,
      }}
      whileHover={{ scale: 1.02 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-800">{exercise.name}</h3>
        <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
          {exercise.sets} sets
        </div>
      </div>
      
      <div className="mb-3">
        <span className="text-gray-600 font-medium">Reps: </span>
        <span className="text-gray-800 font-semibold">{exercise.reps}</span>
      </div>
      
      <p className="text-gray-600 text-sm leading-relaxed">{exercise.description}</p>
      
      {/* Animated tooltip/popover on hover */}
      <motion.div
        className="absolute -top-2 -right-2 bg-green-500 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shadow-lg"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ 
          scale: isHovered ? 1 : 0, 
          rotate: isHovered ? 0 : -180 
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        ✓
      </motion.div>
      
      {/* Hover overlay effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}