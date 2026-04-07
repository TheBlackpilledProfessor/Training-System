// removed: 175+ individual exercise objects
import { corePelvicExercises } from './exercises/core-pelvic.js';
import { lowerBodyExercises } from './exercises/lower-body.js';
import { mobilityFlexibilityExercises } from './exercises/mobility-flexibility.js';
import { cardioConditioningExercises } from './exercises/cardio-conditioning.js';
import { balanceControlExercises } from './exercises/balance-control.js';
import { neuromuscularTrainingExercises } from './exercises/neuromuscular-training.js';

export const exercises = [
  ...corePelvicExercises,
  ...lowerBodyExercises,
  ...mobilityFlexibilityExercises,
  ...cardioConditioningExercises,
  ...balanceControlExercises,
  ...neuromuscularTrainingExercises
];