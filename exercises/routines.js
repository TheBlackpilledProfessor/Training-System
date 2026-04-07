import { exercises } from '../exercises.js';

// Generate individual exercise missions
const individualExerciseMissions = {};
exercises.forEach((exercise, index) => {
  const missionKey = `exercise_${index}_${exercise.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}`;
  individualExerciseMissions[missionKey] = {
    name: exercise.name,
    duration: exercise.duration ? `${exercise.duration}s per set` : `${exercise.reps} reps per set`,
    exercises: [exercise.name],
    category: exercise.category,
    difficulty: exercise.difficulty || "Intermediate",
    isIndividual: true
  };
});

export const routines = {
  quickDaily: {
    name: "Quick Daily",
    duration: "10-15 min",
    difficulty: "Beginner",
    exercises: [
      "Hip Circles",
      "Glute Bridges (Kegel Bridge)",
      "Bodyweight Squats",
      "Deep Squat Hold"
    ]
  },
  comprehensiveLowerBody: {
    name: "Complete Lower Body",
    duration: "30-35 min",
    difficulty: "Advanced",
    exercises: [
      "Leg Swings",
      "Hip Circles",
      "Glute Bridges (Kegel Bridge)",
      "Single-Leg Glute Bridges",
      "Frog Pumps",
      "Bodyweight Squats",
      "Pause Squats",
      "Cossack Squats",
      "Wall Sits",
      "Lunges",
      "Reverse Lunges",
      "Walking Lunges",
      "Curtsy Lunges"
    ]
  },
  fullMobility: {
    name: "Complete Mobility",
    duration: "25-30 min",
    difficulty: "Intermediate",
    exercises: [
      "90/90 Hip Stretch",
      "Hip Circles",
      "Hip Flexor Lunges",
      "Frog Stretch",
      "Deep Squat Hold",
      "Hip CARs",
      "Lying Hamstring Stretch",
      "Standing Toe Touches",
      "Butterfly Stretch",
      "Side Lunges",
      "Leg Swings",
      "Walking Knee Hugs",
      "High Kicks",
      "Crab Stretch"
    ]
  },
  completeCore: {
    name: "Complete Core & Balance",
    duration: "25-30 min",
    difficulty: "Intermediate",
    exercises: [
      "Single-Leg Balance Hold",
      "Bird Dogs",
      "Dead Bugs",
      "Plank",
      "Side Plank",
      "Hollow Hold",
      "Push-Ups",
      "Diamond Leg Raise",
      "Butterfly Beat"
    ]
  },
  gluteFocus: {
    name: "Glute Focus",
    duration: "20-25 min",
    difficulty: "Beginner",
    exercises: [
      "Leg Swings",
      "Hip Circles",
      "Glute Bridges (Kegel Bridge)",
      "Single-Leg Glute Bridges",
      "Frog Pumps",
      "Frog Stretch"
    ]
  },
  corePelvic: {
    name: "Core Stability",
    duration: "15-20 min",
    difficulty: "Beginner",
    exercises: [
      "Bird Dogs",
      "Dead Bugs",
      "Plank",
      "Side Plank"
    ]
  },
  mobilityFlow: {
    name: "Mobility Flow",
    duration: "20-25 min",
    difficulty: "Beginner",
    exercises: [
      "Hip Circles",
      "90/90 Hip Stretch",
      "Hip Flexor Lunges",
      "Frog Stretch",
      "Deep Squat Hold",
      "Hip CARs",
      "Butterfly Stretch"
    ]
  },
  cardioConditioning: {
    name: "Cardio Conditioning",
    duration: "20-30 min",
    difficulty: "Intermediate",
    exercises: [
      "Mountain Climbers",
      "Bear Crawls",
      "Crab Walks",
      "Mountain Climbers",
      "Bear Crawls",
      "Crab Walks"
    ]
  },
  lowerBodyStrength: {
    name: "Lower Body Strength",
    duration: "20-25 min",
    difficulty: "Advanced",
    exercises: [
      "Walking Knee Hugs",
      "Leg Swings",
      "Pause Squats",
      "Walking Lunges",
      "Lying Hamstring Stretch"
    ]
  },
  recoveryDay: {
    name: "Recovery Day",
    duration: "15-20 min",
    difficulty: "Beginner",
    exercises: [
      "Frog Stretch",
      "Butterfly Stretch",
      "90/90 Hip Stretch",
      "Deep Squat Hold"
    ]
  },
  balanceControl: {
    name: "Balance & Control",
    duration: "20-25 min",
    difficulty: "Intermediate",
    exercises: [
      "Single-Leg Balance Hold",
      "Bird Dogs",
      "Dead Bugs",
      "Push-Ups",
      "Reverse Lunges",
      "Plank",
      "Side Plank"
    ]
  },
  posteriorChainFocus: {
    name: "Posterior Chain Destroyer",
    duration: "20-25 min",
    difficulty: "Advanced",
    exercises: [
      "Leg Swings",
      "Reverse Hyperextension",
      "Lying Hamstring Stretch"
    ]
  },
  antiRotationCore: {
    name: "Anti-Rotation Core",
    duration: "15-20 min",
    difficulty: "Intermediate",
    exercises: [
      "Plank with Arm Reach",
      "Plank with Hip Dips",
      "Dead Bugs",
      "Bird Dogs",
      "Plank",
      "Side Plank"
    ]
  },
  strengthCardioHybrid: {
    name: "Strength-Cardio Hybrid",
    duration: "25-30 min",
    difficulty: "Expert",
    exercises: [
      "Mountain Climbers",
      "Bear Crawls",
      "Crab Walks",
      "Push-Ups",
      "Plank",
      "Bird Dogs"
    ]
  },
  
  // Add all individual exercise missions
  ...individualExerciseMissions
};

export function getRoutineExercises(routineKey, allExercises) {
  const routine = routines[routineKey];
  if (!routine) return [];
  
  return routine.exercises.map(name => {
    return allExercises.find(ex => ex.name === name);
  }).filter(ex => ex !== undefined);
}