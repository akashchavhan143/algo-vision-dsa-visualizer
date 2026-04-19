import { useEffect, useMemo, useState } from "react";

export default function useAnimation(steps = []) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  useEffect(() => {
    setCurrentStepIndex(0);
    setIsPlaying(false);
  }, [steps]);

  useEffect(() => {
    if (!isPlaying || currentStepIndex >= steps.length - 1) {
      return undefined;
    }

    const timeout = window.setTimeout(() => {
      setCurrentStepIndex((index) => {
        if (index >= steps.length - 1) {
          setIsPlaying(false);
          return index;
        }
        return index + 1;
      });
    }, 1400 / speed);

    return () => window.clearTimeout(timeout);
  }, [currentStepIndex, isPlaying, speed, steps.length]);

  const currentStep = useMemo(() => steps[currentStepIndex] ?? steps[0] ?? null, [currentStepIndex, steps]);

  const goToPrevious = () => {
    setIsPlaying(false);
    setCurrentStepIndex((index) => Math.max(index - 1, 0));
  };

  const goToNext = () => {
    setIsPlaying(false);
    setCurrentStepIndex((index) => Math.min(index + 1, Math.max(steps.length - 1, 0)));
  };

  const reset = () => {
    setIsPlaying(false);
    setCurrentStepIndex(0);
  };

  return {
    currentStep,
    currentStepIndex,
    isPlaying,
    speed,
    totalSteps: steps.length,
    setSpeed,
    play: () => setIsPlaying(true),
    pause: () => setIsPlaying(false),
    goToPrevious,
    goToNext,
    reset,
    setCurrentStepIndex
  };
}
