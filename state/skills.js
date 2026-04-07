// Skill Progression System

import { systemData, saveSystemData } from './core.js';

export function addSkillExp(exerciseName, expGain, formQuality = 1.0) {
  if (!systemData.skillExp[exerciseName]) {
    systemData.skillExp[exerciseName] = 0;
  }
  
  // Base EXP + Form Quality Bonus
  const formBonus = Math.floor(expGain * (formQuality - 1.0));
  const totalExp = expGain + formBonus;
  
  systemData.skillExp[exerciseName] += totalExp;
  
  // Track form quality
  if (!systemData.formQuality[exerciseName]) {
    systemData.formQuality[exerciseName] = formQuality;
  } else {
    // Running average
    systemData.formQuality[exerciseName] = (systemData.formQuality[exerciseName] * 0.7) + (formQuality * 0.3);
  }
  
  saveSystemData();
  return formBonus;
}

export function getSkillLevel(exerciseName) {
  const exp = systemData.skillExp[exerciseName] || 0;
  return Math.floor(exp / 100) + 1;
}

export function getSkillRankFromExp(exp) {
  if (exp >= 5000) return 'LEGEND';
  if (exp >= 4000) return 'MASTER';
  if (exp >= 3000) return 'EXPERT';
  if (exp >= 2000) return 'ADVANCED';
  if (exp >= 1000) return 'INTERMEDIATE';
  if (exp >= 500) return 'NOVICE';
  return 'BEGINNER';
}

export function getNextRankThreshold(exp) {
  if (exp >= 5000) return null;
  if (exp >= 4000) return 5000;
  if (exp >= 3000) return 4000;
  if (exp >= 2000) return 3000;
  if (exp >= 1000) return 2000;
  if (exp >= 500) return 1000;
  return 500;
}

export function getSkillProgress(exerciseName) {
  const exp = systemData.skillExp[exerciseName] || 0;
  const currentLevelExp = exp % 100;
  const nextThreshold = getNextRankThreshold(exp);
  
  return { 
    current: currentLevelExp, 
    max: 100,
    rankExp: exp,
    nextRank: nextThreshold,
    rankProgress: nextThreshold ? Math.floor((exp / nextThreshold) * 100) : 100
  };
}

export function checkProgressionUnlock(exerciseName, requiredLevel) {
  const skillLevel = getSkillLevel(exerciseName);
  if (skillLevel >= requiredLevel && !systemData.unlockedProgressions.includes(exerciseName)) {
    systemData.unlockedProgressions.push(exerciseName);
    saveSystemData();
    return true;
  }
  return false;
}

export function isProgressionUnlocked(exerciseName) {
  return systemData.unlockedProgressions.includes(exerciseName);
}