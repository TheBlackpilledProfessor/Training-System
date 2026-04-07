import { getCurrentExercise } from '../ui/training.js';

let lastExercise = '';

export function speak(text) {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
  }
}

export function initializeVoiceCoach() {
  setInterval(() => {
    const currentExercise = getCurrentExercise();
    if (currentExercise) {
      const currentExerciseName = currentExercise.name;
      if (currentExerciseName !== lastExercise) {
        speak(currentExerciseName);
        lastExercise = currentExerciseName;
      }
    }
  }, 3000);
}