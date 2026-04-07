// Stat & Attribute Management

import { systemData, saveSystemData } from './core.js';

export function addStatExp(stat, expGain) {
  const statData = systemData.stats[stat];
  statData.exp += expGain;
  
  while (statData.exp >= statData.expToNext) {
    statData.exp -= statData.expToNext;
    statData.level++;
    statData.expToNext = Math.floor(statData.expToNext * 1.5);
  }
  
  saveSystemData();
}

export function autoIncrementAttribute(attr, amount = 1) {
  systemData.attributes[attr] += amount;
  saveSystemData();
}

export function getPerformanceRatios() {
  const attrs = systemData.attributes;
  const stats = systemData.stats;
  
  // Calculate training frequency score
  const daysSinceStart = systemData.weekStartDate 
    ? (Date.now() - new Date(systemData.weekStartDate).getTime()) / (1000 * 60 * 60 * 24)
    : 1;
  const trainingFrequency = Math.min(100, Math.floor((systemData.totalWorkouts / Math.max(1, daysSinceStart)) * 10));
  
  // Calculate skill development (average skill EXP across all skills)
  const totalSkillExp = Object.values(systemData.skillExp).reduce((sum, exp) => sum + exp, 0);
  const avgSkillExp = Object.keys(systemData.skillExp).length > 0 
    ? Math.floor(totalSkillExp / Object.keys(systemData.skillExp).length)
    : 0;
  
  return {
    strengthToEndurance: attrs.endurance > 0 ? (attrs.strength / attrs.endurance).toFixed(2) : '0.00',
    powerIndex: Math.floor((attrs.strength + attrs.speed + attrs.agility) / 3),
    mobilityIndex: Math.floor((attrs.flexibility + attrs.agility + attrs.coordination) / 3),
    coreStability: Math.floor((attrs.core + attrs.pelvic) / 2),
    athleticBalance: Math.floor((attrs.strength + attrs.endurance + attrs.agility + attrs.speed) / 4),
    recoveryEfficiency: Math.floor((attrs.recovery + attrs.adaptation) / 2),
    overallPower: Math.floor((stats.body.level + stats.stamina.level) / 2),
    trainingFrequency: trainingFrequency,
    skillDevelopment: avgSkillExp,
    consistencyScore: Math.min(100, Math.floor((systemData.currentStreak / 30) * 100))
  };
}

export function getWeakPoints() {
  const attrs = systemData.attributes;
  
  // Group attributes by category
  const physicalAttrs = ['strength', 'endurance', 'agility', 'flexibility', 'core', 'pelvic', 'speed', 'coordination', 'recovery', 'adaptation'];
  const nutritionAttrs = ['hydration', 'protein', 'greens', 'control', 'mealConsistency'];
  const skincareAttrs = ['cleanse', 'moisturize', 'protect', 'treat', 'sleepQuality', 'skincareConsistency'];
  
  // Calculate averages for each category
  const physicalAvg = physicalAttrs.reduce((sum, attr) => sum + (attrs[attr] || 0), 0) / physicalAttrs.length;
  const nutritionAvg = nutritionAttrs.reduce((sum, attr) => sum + (attrs[attr] || 0), 0) / nutritionAttrs.length;
  const skincareAvg = skincareAttrs.reduce((sum, attr) => sum + (attrs[attr] || 0), 0) / skincareAttrs.length;
  
  // Find weak points in each category (below 70% of category average)
  const physicalWeak = physicalAttrs
    .map(attr => ({ name: attr, value: attrs[attr] || 0, avg: physicalAvg, category: 'Physical' }))
    .filter(a => a.value < physicalAvg * 0.7)
    .sort((a, b) => a.value - b.value)
    .slice(0, 3);
  
  const nutritionWeak = nutritionAttrs
    .map(attr => ({ name: attr, value: attrs[attr] || 0, avg: nutritionAvg, category: 'Nutrition' }))
    .filter(a => a.value < nutritionAvg * 0.7)
    .sort((a, b) => a.value - b.value)
    .slice(0, 2);
  
  const skincareWeak = skincareAttrs
    .map(attr => ({ name: attr, value: attrs[attr] || 0, avg: skincareAvg, category: 'Skincare' }))
    .filter(a => a.value < skincareAvg * 0.7)
    .sort((a, b) => a.value - b.value)
    .slice(0, 2);
  
  // Combine all weak points
  const allWeak = [...physicalWeak, ...nutritionWeak, ...skincareWeak];
  
  return allWeak.map(({ name, value, avg, category }) => ({
    attribute: name.toUpperCase(),
    value: value,
    gap: Math.floor(avg - value),
    category: category
  }));
}

export function updateRecoveryScore() {
  let score = 100;
  
  // Check rest days
  if (systemData.lastWorkoutDate) {
    const daysSinceWorkout = (Date.now() - new Date(systemData.lastWorkoutDate).getTime()) / (1000 * 60 * 60 * 24);
    if (daysSinceWorkout < 1) {
      score -= 20;
    } else if (daysSinceWorkout > 3) {
      score += 10;
    }
  }
  
  // Check recent workout intensity
  if (systemData.workoutIntensity.length > 0) {
    const recentIntensity = systemData.workoutIntensity.slice(-3);
    const avgIntensity = recentIntensity.reduce((sum, w) => sum + w.intensity, 0) / recentIntensity.length;
    if (avgIntensity > 0.85) {
      score -= 15;
    }
  }
  
  // Sleep quality bonus (last 3 nights)
  if (systemData.sleepLog && systemData.sleepLog.length > 0) {
    const recentSleep = systemData.sleepLog.slice(0, 3);
    const avgSleepScore = recentSleep.reduce((sum, s) => sum + s.sleepScore, 0) / recentSleep.length;
    
    if (avgSleepScore >= 80) {
      score += 15; // Great sleep boosts recovery
    } else if (avgSleepScore < 50) {
      score -= 20; // Poor sleep hurts recovery
    }
  }
  
  // Recovery attribute bonus
  score += Math.floor(systemData.attributes.recovery / 2);
  
  // Sleep attribute bonus
  score += Math.floor((systemData.attributes.sleep || 0) / 3);
  
  systemData.recoveryScore = Math.max(0, Math.min(100, score));
  saveSystemData();
}