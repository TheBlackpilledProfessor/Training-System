// Skincare Tracking & Management

import { systemData, saveSystemData } from './core.js';
import { addStatExp, autoIncrementAttribute } from './stats.js';

export const skincareRoutines = {
  morning: [
    { name: 'Cleanser (Gentle)', step: 'cleanse' },
    { name: 'Vitamin C Serum', step: 'treat' },
    { name: 'Moisturizer', step: 'moisturize' },
    { name: 'Sunscreen SPF 50', step: 'protect' },
    { name: 'Eye Cream', step: 'treat' }
  ],
  evening: [
    { name: 'Oil Cleanser', step: 'cleanse' },
    { name: 'Water Cleanser', step: 'cleanse' },
    { name: 'Exfoliant (2-3x/week)', step: 'treat' },
    { name: 'Treatment (Retinol/Actives)', step: 'treat' },
    { name: 'Moisturizer', step: 'moisturize' },
    { name: 'Eye Cream', step: 'treat' }
  ],
  weekly: [
    { name: 'Face Mask', type: 'faceMask' },
    { name: 'Lip Scrub', type: 'lipScrub' },
    { name: 'Beard Care', type: 'beardCare' }
  ],
  body: [
    { name: 'Shower', type: 'shower' },
    { name: 'Body Lotion', type: 'bodyLotion' },
    { name: 'Exfoliate (1-2x/week)', type: 'exfoliate' },
    { name: 'Deodorant', type: 'deodorant' }
  ]
};

export const skinTypes = ['dry', 'oily', 'combination', 'normal'];
export const skinConcerns = ['acne', 'aging', 'hyperpigmentation', 'sensitivity'];

export function logSkincareRoutine(routineType, quality = 1.0) {
  const today = new Date().toDateString();
  
  if (systemData.lastSkincareDate !== today) {
    // Reset daily tracking
    systemData.skincareProgress = { morning: false, evening: false };
    systemData.lastSkincareDate = today;
  }
  
  // Mark routine as complete
  systemData.skincareProgress[routineType] = true;
  
  if (routineType === 'morning') {
    systemData.skincareRoutine.morning = { time: new Date().toISOString(), quality };
  } else if (routineType === 'evening') {
    systemData.skincareRoutine.evening = { time: new Date().toISOString(), quality };
  }
  
  // Calculate EXP based on routine type and quality
  const baseExp = routineType === 'morning' ? 20 : 25; // Evening gets more (more steps)
  const totalExp = Math.floor(baseExp * quality);
  
  // Award EXP
  addStatExp('aesthetics', totalExp);
  addStatExp('mind', Math.floor(totalExp * 0.2)); // Discipline bonus
  
  // Increment skincare attributes
  const routine = skincareRoutines[routineType];
  const stepCounts = { cleanse: 0, moisturize: 0, protect: 0, treat: 0 };
  
  routine.forEach(step => {
    if (stepCounts[step.step] !== undefined) {
      stepCounts[step.step]++;
    }
  });
  
  autoIncrementAttribute('cleanse', stepCounts.cleanse);
  autoIncrementAttribute('moisturize', stepCounts.moisturize);
  autoIncrementAttribute('protect', stepCounts.protect);
  autoIncrementAttribute('treat', stepCounts.treat);
  autoIncrementAttribute('skincareConsistency', 1);
  
  // Add to history
  const entry = {
    date: new Date().toLocaleString(),
    routine: routineType,
    quality: quality,
    exp: totalExp
  };
  systemData.skincareHistory.unshift(entry);
  if (systemData.skincareHistory.length > 100) {
    systemData.skincareHistory = systemData.skincareHistory.slice(0, 100);
  }
  
  // Update streak
  updateSkincareStreak();
  
  // Check combos
  checkSkincareCombos();
  
  // Check daily synergy
  const { checkDailySynergy } = require('./tracking.js');
  checkDailySynergy('skincare');
  
  saveSystemData();
  return totalExp;
}

export function logWeeklyRoutine(routineType) {
  systemData.weeklySkincareRoutine[routineType] += 1;
  
  // Award EXP
  const exp = 15;
  addStatExp('aesthetics', exp);
  autoIncrementAttribute('skincareConsistency', 1);
  
  saveSystemData();
  return exp;
}

export function logBodyRoutine(routineType) {
  systemData.bodyRoutine[routineType] += 1;
  
  // Award EXP
  const exp = 10;
  addStatExp('aesthetics', exp);
  autoIncrementAttribute('cleanse', routineType === 'shower' ? 1 : 0);
  autoIncrementAttribute('moisturize', routineType === 'bodyLotion' ? 1 : 0);
  autoIncrementAttribute('skincareConsistency', 1);
  
  saveSystemData();
  return exp;
}

export function updateSkincareStreak() {
  const today = new Date().toDateString();
  
  if (systemData.lastSkincareDate !== today) {
    systemData.skincareStreak = 0;
    return;
  }
  
  // Check if both routines completed
  if (systemData.skincareProgress.morning && systemData.skincareProgress.evening) {
    systemData.skincareStreak += 1;
  }
}

export function checkSkincareCombos() {
  const today = new Date().toISOString().split('T')[0];
  
  // Perfect Day: AM Perfect + PM Perfect
  const morningRoutine = systemData.skincareRoutine.morning;
  const eveningRoutine = systemData.skincareRoutine.evening;
  
  if (morningRoutine?.quality >= 1.4 && eveningRoutine?.quality >= 1.4) {
    const recentCombo = systemData.skincareCombos.find(c => 
      c.name === 'Perfect Day' && c.date.includes(today)
    );
    
    if (!recentCombo) {
      systemData.skincareCombos.push({
        name: 'Perfect Day',
        date: new Date().toISOString()
      });
      addStatExp('aesthetics', 30);
      saveSystemData();
      return { detected: true, name: 'Perfect Day', bonus: 30 };
    }
  }
  
  // 7-Day Streak
  if (systemData.skincareStreak === 7) {
    const recentCombo = systemData.skincareCombos.find(c => 
      c.name === '7-Day Streak'
    );
    
    if (!recentCombo) {
      systemData.skincareCombos.push({
        name: '7-Day Streak',
        date: new Date().toISOString()
      });
      addStatExp('aesthetics', 50);
      saveSystemData();
      return { detected: true, name: '7-Day Streak (Glow Up)', bonus: 50 };
    }
  }
  
  // Sunscreen King: 30 days SPF usage
  const sunscreenDays = systemData.skincareHistory.filter(entry => 
    entry.routine === 'morning' && entry.quality >= 1.0
  ).length;
  
  if (sunscreenDays >= 30) {
    const recentCombo = systemData.skincareCombos.find(c => 
      c.name === 'Sunscreen King'
    );
    
    if (!recentCombo) {
      systemData.skincareCombos.push({
        name: 'Sunscreen King',
        date: new Date().toISOString()
      });
      addStatExp('aesthetics', 100);
      saveSystemData();
      return { detected: true, name: 'Sunscreen King', bonus: 100 };
    }
  }
  
  return { detected: false };
}

export function setSkinType(skinType) {
  if (skinTypes.includes(skinType)) {
    systemData.skinType = skinType;
    saveSystemData();
  }
}

export function setSkinConcerns(concerns) {
  systemData.skinConcerns = concerns.filter(c => skinConcerns.includes(c));
  saveSystemData();
}

export function getSkincareProgress() {
  return {
    morning: systemData.skincareProgress.morning,
    evening: systemData.skincareProgress.evening,
    streak: systemData.skincareStreak
  };
}

export function getWeeklySkincareProgress() {
  const progress = {};
  for (const routine in systemData.weeklySkincareRoutine) {
    const actual = systemData.weeklySkincareRoutine[routine];
    const target = systemData.weeklySkincareTargets[routine];
    progress[routine] = {
      actual,
      target,
      percentage: Math.floor((actual / target) * 100)
    };
  }
  return progress;
}

export function getBodyRoutineProgress() {
  const progress = {};
  for (const routine in systemData.bodyRoutine) {
    const actual = systemData.bodyRoutine[routine];
    const target = systemData.bodyRoutineTargets[routine];
    progress[routine] = {
      actual,
      target,
      percentage: Math.floor((actual / target) * 100)
    };
  }
  return progress;
}

export function resetDailySkincare() {
  systemData.skincareProgress = { morning: false, evening: false };
  systemData.skincareRoutine = { morning: null, evening: null };
  saveSystemData();
}

export function deleteSkincareEntry(index) {
  if (index >= 0 && index < systemData.skincareHistory.length) {
    systemData.skincareHistory.splice(index, 1);
    saveSystemData();
    return true;
  }
  return false;
}

export function resetWeeklySkincare() {
  systemData.weeklySkincareRoutine = { faceMask: 0, lipScrub: 0, beardCare: 0 };
  systemData.bodyRoutine = { shower: 0, bodyLotion: 0, exfoliate: 0, deodorant: 0 };
  saveSystemData();
}