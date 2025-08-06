"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import ExerciseCard from "./ExerciseCard";
import AnimatedButton from "./AnimatedButton";

const exercises = [
  {
    name: "Push-ups",
    sets: 3,
    reps: "15 reps",
    description: "Works chest, shoulders, and arms. Keep your body straight and lower yourself until your chest nearly touches the floor.",
  },
  {
    name: "Squats",
    sets: 3,
    reps: "20 reps",
    description: "Targets legs and core. Keep your feet shoulder-width apart and lower your body as if sitting back into a chair.",
  },
  {
    name: "Lunges",
    sets: 3,
    reps: "10 reps per leg",
    description: "Strengthens legs and glutes. Step forward with one leg and lower your hips until both knees are bent at 90 degrees.",
  },
  {
    name: "Plank",
    sets: 3,
    reps: "30 seconds",
    description: "Builds core stability. Hold your body in a straight line from head to heels, engaging your core muscles.",
  },
  {
    name: "Burpees",
    sets: 3,
    reps: "5 reps",
    description: "Boosts full-body endurance and agility. Combine a squat, plank, push-up, and jump into one fluid movement.",
  },
];

export default function MainWorkout() {
  const [currentExercise, setCurrentExercise] = useState(0);
  const [isWorkoutStarted, setIsWorkoutStarted] = useState(false);
  const [completedExercises, setCompletedExercises] = useState<number[]>([]);

  const handleStartWorkout = () => {
    setIsWorkoutStarted(true);
  };

  const handleCompleteExercise = (index: number) => {
    if (!completedExercises.includes(index)) {
      setCompletedExercises([...completedExercises, index]);
    }
  };

  const handleResetWorkout = () => {
    setIsWorkoutStarted(false);
    setCurrentExercise(0);
    setCompletedExercises([]);
  };

  const progressPercentage = (completedExercises.length / exercises.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            🏋️ Home Workout App
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Complete this full-body workout routine that targets all major muscle groups. 
            Perfect for home workouts with no equipment needed!
          </p>
        </motion.div>

        {/* Progress Bar */}
        {isWorkoutStarted && (
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="bg-white rounded-lg p-4 shadow-md">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Progress: {completedExercises.length}/{exercises.length} exercises
                </span>
                <span className="text-sm font-medium text-gray-700">
                  {Math.round(progressPercentage)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <motion.div
                  className="bg-gradient-to-r from-green-400 to-blue-500 h-3 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercentage}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          </motion.div>
        )}

        {/* Start/Reset Button */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {!isWorkoutStarted ? (
            <AnimatedButton onClick={handleStartWorkout} variant="primary">
              🚀 Start Workout
            </AnimatedButton>
          ) : (
            <div className="space-x-4">
              <AnimatedButton onClick={handleResetWorkout} variant="secondary">
                🔄 Reset Workout
              </AnimatedButton>
              {completedExercises.length === exercises.length && (
                <motion.div
                  className="inline-block"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <span className="text-2xl">🎉 Workout Complete! 🎉</span>
                </motion.div>
              )}
            </div>
          )}
        </motion.div>

        {/* Exercise Cards */}
        {isWorkoutStarted && (
          <motion.div
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            {exercises.map((exercise, index) => (
              <div key={index} className="relative">
                <ExerciseCard exercise={exercise} index={index} />
                <motion.button
                  className={`mt-3 w-full py-2 px-4 rounded-lg font-medium transition-all duration-200 ${
                    completedExercises.includes(index)
                      ? "bg-green-500 text-white cursor-default"
                      : "bg-blue-500 text-white hover:bg-blue-600"
                  }`}
                  onClick={() => handleCompleteExercise(index)}
                  disabled={completedExercises.includes(index)}
                  whileHover={!completedExercises.includes(index) ? { scale: 1.02 } : {}}
                  whileTap={!completedExercises.includes(index) ? { scale: 0.98 } : {}}
                >
                  {completedExercises.includes(index) ? "✅ Completed" : "Mark Complete"}
                </motion.button>
              </div>
            ))}
          </motion.div>
        )}

        {/* Motivational Footer */}
        {isWorkoutStarted && (
          <motion.div
            className="text-center mt-12 p-6 bg-white rounded-lg shadow-md"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              💪 Stay Strong, Stay Consistent!
            </h3>
            <p className="text-gray-600">
              Remember to stay hydrated, listen to your body, and maintain proper form. 
              You've got this! 🌟
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}