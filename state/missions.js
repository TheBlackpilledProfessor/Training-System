// Daily & Weekly Mission Tracking

import { systemData, saveSystemData } from './core.js';

export function checkDailyMissionReset() {
  const today = new Date().toDateString();
  
  if (systemData.lastMissionDate !== today) {
    systemData.completedExercises = [];
    systemData.dailyMissionsAvailable = true;
    systemData.lastMissionDate = today;
    saveSystemData();
    return true;
  }
  return false;
}

export function getDailyMissionTimeRemaining() {
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);
  
  const diff = tomorrow - now;
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  
  return `${hours}h ${minutes}m`;
}

export function checkWeeklyReset() {
  const weekStart = new Date(systemData.weekStartDate);
  const daysSince = (Date.now() - weekStart.getTime()) / (1000 * 60 * 60 * 24);
  
  if (daysSince >= 7) {
    // Auto-adjust targets
    for (const group in systemData.weeklyVolume) {
      const actual = systemData.weeklyVolume[group];
      const target = systemData.weeklyVolumeTarget[group];
      
      if (actual >= target * 1.1) {
        systemData.weeklyVolumeTarget[group] = Math.floor(target * 1.05);
      } else if (actual < target * 0.8) {
        systemData.weeklyVolumeTarget[group] = Math.max(10, Math.floor(target * 0.95));
      }
      
      systemData.weeklyVolume[group] = 0;
    }
    
    systemData.weekStartDate = new Date().toISOString();
    saveSystemData();
    return true;
  }
  return false;
}

export function getWeeklyProgressInfo() {
  const weekStart = new Date(systemData.weekStartDate);
  const now = new Date();
  const daysSince = Math.floor((now - weekStart) / (1000 * 60 * 60 * 24));
  const daysRemaining = Math.max(0, 7 - daysSince);
  
  return {
    daysSince,
    daysRemaining,
    startDate: weekStart.toLocaleDateString(),
    workoutsThisWeek: systemData.totalWorkouts
  };
}