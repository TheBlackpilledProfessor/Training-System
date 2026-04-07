// Exercise Tracking & Analytics

import { systemData, saveSystemData } from './core.js';
import { addStatExp, autoIncrementAttribute, updateRecoveryScore } from './stats.js';

export function logExercise(exercise, timeSpent = 0, manualSets = null, manualReps = null) {
  const actualSets = manualSets || exercise.sets;
  const actualReps = manualReps || exercise.reps;
  
  const entry = {
    date: new Date().toLocaleString(),
    exercise: exercise.name,
    details: exercise.duration ? `${actualSets} sets × ${exercise.duration}s` : `${actualSets} sets × ${actualReps} reps`,
    timeSpent: timeSpent,
    manualInput: manualSets || manualReps ? true : false
  };
  systemData.history.unshift(entry);
  if (systemData.history.length > 100) {
    systemData.history = systemData.history.slice(0, 100);
  }
  
  // Track individual exercise completions
  if (!systemData.exerciseCompletions[exercise.name]) {
    systemData.exerciseCompletions[exercise.name] = 0;
  }
  systemData.exerciseCompletions[exercise.name]++;
  
  saveSystemData();
}

export function updateStreak() {
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Normalize to start of day
  
  const lastWorkout = systemData.lastWorkoutDate ? new Date(systemData.lastWorkoutDate) : null;
  if (lastWorkout) {
    lastWorkout.setHours(0, 0, 0, 0); // Normalize to start of day
  }
  
  if (!lastWorkout) {
    // First workout ever
    systemData.currentStreak = 1;
  } else {
    const daysDiff = Math.floor((today - lastWorkout) / (1000 * 60 * 60 * 24));
    
    if (daysDiff === 0) {
      // Already worked out today, don't increment streak
      // Streak stays the same
    } else if (daysDiff === 1) {
      // Consecutive day, increment streak
      systemData.currentStreak++;
    } else {
      // Gap in training, reset streak to 1
      systemData.currentStreak = 1;
    }
  }
  
  systemData.lastWorkoutDate = new Date().toISOString();
  saveSystemData();
}

export function completeMission(missionKey) {
  if (!systemData.completedExercises.includes(missionKey)) {
    systemData.completedExercises.push(missionKey);
    systemData.totalWorkouts++;
    
    updateStreak();
    
    // Track workout intensity
    const intensity = 0.6 + Math.random() * 0.4;
    systemData.workoutIntensity.push({ date: new Date().toISOString(), intensity });
    if (systemData.workoutIntensity.length > 10) {
      systemData.workoutIntensity = systemData.workoutIntensity.slice(-10);
    }
    
    systemData.performanceScores.push(0.7 + Math.random() * 0.3);
    if (systemData.performanceScores.length > 20) {
      systemData.performanceScores = systemData.performanceScores.slice(-20);
    }
    
    updateRecoveryScore();
    
    // Auto-update stats
    addStatExp('body', 50);
    addStatExp('stamina', 30);
    addStatExp('mind', 20);
    addStatExp('focus', 20);
    
    // Note: Attributes are already incremented per-exercise in completeCurrentExercise()
    // based on each exercise's explicit attributes field. No additional increments needed here.
    
    // Mark training as complete for daily synergy
    checkDailySynergy('training');
    
    saveSystemData();
    return true;
  }
  return false;
}

export function updateMilestone(exerciseName, reps, duration) {
  if (!systemData.exerciseMilestones[exerciseName]) {
    systemData.exerciseMilestones[exerciseName] = {
      maxReps: 0,
      maxDuration: 0,
      perfectFormCount: 0
    };
  }
  
  const milestone = systemData.exerciseMilestones[exerciseName];
  let newRecord = false;
  
  if (reps && reps > milestone.maxReps) {
    milestone.maxReps = reps;
    newRecord = true;
  }
  if (duration && duration > milestone.maxDuration) {
    milestone.maxDuration = duration;
    newRecord = true;
  }
  
  saveSystemData();
  return newRecord;
}

export function addPerfectFormRep(exerciseName) {
  if (!systemData.exerciseMilestones[exerciseName]) {
    systemData.exerciseMilestones[exerciseName] = {
      maxReps: 0,
      maxDuration: 0,
      perfectFormCount: 0
    };
  }
  systemData.exerciseMilestones[exerciseName].perfectFormCount++;
  saveSystemData();
}

export function detectCombo(exerciseSequence) {
  const combos = {
    'Lower Body Dominance': ['Glute Bridges (Kegel Bridge)', 'Single-Leg Glute Bridges', 'Frog Pumps'],
    'Squat Mastery': ['Bodyweight Squats', 'Pause Squats', 'Pistol Squats'],
    'Core Control': ['Plank', 'Dead Bugs', 'Bird Dogs'],
    'Hip Mobility Flow': ['Hip Circles', '90/90 Hip Stretch', 'Frog Stretch'],
    'Quiet Cardio Flow': ['Mountain Climbers', 'Bear Crawls', 'Crab Walks']
  };
  
  for (const [comboName, comboExercises] of Object.entries(combos)) {
    const hasAll = comboExercises.every(ex => exerciseSequence.includes(ex));
    if (hasAll) {
      const recentCombo = systemData.comboHistory.find(c => 
        c.name === comboName && 
        (Date.now() - new Date(c.date).getTime()) < 3600000
      );
      
      if (!recentCombo) {
        systemData.comboHistory.push({
          name: comboName,
          date: new Date().toISOString()
        });
        if (systemData.comboHistory.length > 50) {
          systemData.comboHistory = systemData.comboHistory.slice(-50);
        }
        saveSystemData();
        return { detected: true, name: comboName, bonus: 25 };
      }
    }
  }
  return { detected: false };
}

export function updateWeeklyVolume(exerciseCategory, sets = 1) {
  const cat = exerciseCategory.toLowerCase();
  
  if (cat.includes('glute')) systemData.weeklyVolume.glutes += sets;
  if (cat.includes('squat') || cat.includes('lunge')) systemData.weeklyVolume.quads += sets;
  if (cat.includes('deadlift') || cat.includes('hamstring')) systemData.weeklyVolume.hamstrings += sets;
  if (cat.includes('core') || cat.includes('pelvic')) systemData.weeklyVolume.core += sets;
  if (cat.includes('cardio') || cat.includes('plyometric')) systemData.weeklyVolume.cardio += sets;
  if (cat.includes('upper') || cat.includes('push')) systemData.weeklyVolume.upper += sets;
  
  saveSystemData();
}

export function getVolumeProgress() {
  const progress = {};
  for (const group in systemData.weeklyVolume) {
    const actual = systemData.weeklyVolume[group];
    const target = systemData.weeklyVolumeTarget[group];
    progress[group] = {
      actual,
      target,
      percentage: Math.floor((actual / target) * 100)
    };
  }
  return progress;
}

export function updateEndurancePowerMetrics(exerciseType, duration, intensity) {
  if (duration > 30 || exerciseType.toLowerCase().includes('cardio')) {
    systemData.enduranceMetric += 1;
  }
  
  if (exerciseType.toLowerCase().includes('jump') || 
      exerciseType.toLowerCase().includes('explosive') || 
      exerciseType.toLowerCase().includes('plyometric')) {
    systemData.powerMetric += 2;
  }
  
  saveSystemData();
}

export function getEndurancePowerRatio() {
  const total = systemData.enduranceMetric + systemData.powerMetric;
  if (total === 0) return { endurance: 50, power: 50 };
  
  return {
    endurance: Math.floor((systemData.enduranceMetric / total) * 100),
    power: Math.floor((systemData.powerMetric / total) * 100)
  };
}

export function getExerciseTier(exercise) {
  const name = exercise.name.toLowerCase();
  
  if (name.includes('jump') || name.includes('explosive') || name.includes('burpee') || 
      name.includes('plyometric') || name.includes('sprint')) {
    return { tier: 'EXPLOSIVE', intensity: 9, endurance: 6, power: 10 };
  }
  
  if (name.includes('weighted') || name.includes('deficit') || name.includes('pause')) {
    return { tier: 'STRENGTH', intensity: 8, endurance: 4, power: 9 };
  }
  
  if (exercise.category?.toLowerCase().includes('cardio') || name.includes('rope') || 
      name.includes('high knees') || name.includes('mountain climber')) {
    return { tier: 'ENDURANCE', intensity: 7, endurance: 10, power: 5 };
  }
  
  if (exercise.duration && (name.includes('hold') || name.includes('plank') || name.includes('wall sit'))) {
    return { tier: 'ISOMETRIC', intensity: 6, endurance: 8, power: 4 };
  }
  
  if (exercise.category?.toLowerCase().includes('mobility') || 
      exercise.category?.toLowerCase().includes('flexibility')) {
    return { tier: 'MOBILITY', intensity: 3, endurance: 6, power: 2 };
  }
  
  return { tier: 'STANDARD', intensity: 6, endurance: 6, power: 6 };
}

export function deleteHistoryEntry(index) {
  if (index >= 0 && index < systemData.history.length) {
    systemData.history.splice(index, 1);
    saveSystemData();
    return true;
  }
  return false;
}

export function clearAllHistory() {
  systemData.history = [];
  saveSystemData();
}

export function getAverageExerciseTime(exerciseName) {
  const exerciseEntries = systemData.history.filter(entry => 
    entry.exercise === exerciseName && entry.timeSpent > 0
  );
  
  if (exerciseEntries.length === 0) return null;
  
  const totalTime = exerciseEntries.reduce((sum, entry) => sum + entry.timeSpent, 0);
  return Math.floor(totalTime / exerciseEntries.length);
}

export function getOverallAverageTime() {
  const entriesWithTime = systemData.history.filter(entry => entry.timeSpent > 0);
  
  if (entriesWithTime.length === 0) return null;
  
  const totalTime = entriesWithTime.reduce((sum, entry) => sum + entry.timeSpent, 0);
  return Math.floor(totalTime / entriesWithTime.length);
}

export function checkDailySynergy(system) {
  const today = new Date().toDateString();
  
  // Reset if new day
  if (systemData.dailySynergy.lastChecked !== today) {
    systemData.dailySynergy = {
      training: false,
      nutrition: false,
      skincare: false,
      lastChecked: today
    };
  }
  
  // Mark system as complete
  systemData.dailySynergy[system] = true;
  
  // Check if all three systems completed
  if (systemData.dailySynergy.training && 
      systemData.dailySynergy.nutrition && 
      systemData.dailySynergy.skincare) {
    
    // Check if we already logged this synergy today
    const alreadyLogged = systemData.synergyHistory.some(entry => 
      entry.date === today
    );
    
    if (!alreadyLogged) {
      // Award synergy bonus
      addStatExp('body', 50);
      addStatExp('mind', 50);
      addStatExp('stamina', 50);
      addStatExp('focus', 50);
      addStatExp('nutrition', 50);
      addStatExp('aesthetics', 50);
      
      systemData.synergyHistory.push({
        date: today,
        timestamp: new Date().toISOString()
      });
      
      if (systemData.synergyHistory.length > 30) {
        systemData.synergyHistory = systemData.synergyHistory.slice(-30);
      }
      
      saveSystemData();
      return { detected: true, bonus: 300 };
    }
  }
  
  saveSystemData();
  return { detected: false };
}

export function getDailySynergyStatus() {
  const today = new Date().toDateString();
  
  // Reset if new day
  if (systemData.dailySynergy.lastChecked !== today) {
    systemData.dailySynergy = {
      training: false,
      nutrition: false,
      skincare: false,
      lastChecked: today
    };
  }
  
  return systemData.dailySynergy;
}

export function getSynergyStreak() {
  if (systemData.synergyHistory.length === 0) return 0;
  
  let streak = 0;
  const today = new Date();
  
  for (let i = 0; i < systemData.synergyHistory.length; i++) {
    const entryDate = new Date(systemData.synergyHistory[i].timestamp);
    const daysDiff = Math.floor((today - entryDate) / (1000 * 60 * 60 * 24));
    
    if (daysDiff === i) {
      streak++;
    } else {
      break;
    }
  }
  
  return streak;
}