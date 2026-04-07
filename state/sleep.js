// Sleep Tracking & Management

import { systemData, saveSystemData } from './core.js';
import { addStatExp, autoIncrementAttribute } from './stats.js';

export function logSleep(duration, quality, bedtime) {
  const today = new Date().toDateString();
  
  // Calculate consistency score
  let consistencyScore = 1.0;
  if (systemData.sleepLog.length > 0) {
    const lastEntry = systemData.sleepLog[0];
    if (lastEntry.bedtime) {
      const lastBedtime = new Date(lastEntry.bedtime);
      const currentBedtime = new Date(bedtime);
      const variance = Math.abs(currentBedtime.getHours() - lastBedtime.getHours());
      
      // Within 30 min = perfect, beyond 2 hours = poor
      if (variance <= 0.5) consistencyScore = 1.5;
      else if (variance <= 1) consistencyScore = 1.2;
      else if (variance <= 2) consistencyScore = 1.0;
      else consistencyScore = 0.8;
    }
  }
  
  // Calculate sleep score (0-100)
  const durationScore = Math.min(100, (duration / systemData.sleepTargets.duration) * 100);
  const qualityScore = (quality / 5) * 100;
  const sleepScore = Math.floor((durationScore + qualityScore) / 2);
  
  // Add to log
  const entry = {
    date: new Date().toISOString(),
    duration: duration,
    quality: quality,
    bedtime: bedtime,
    sleepScore: sleepScore,
    consistencyScore: consistencyScore
  };
  
  systemData.sleepLog.unshift(entry);
  if (systemData.sleepLog.length > 100) {
    systemData.sleepLog = systemData.sleepLog.slice(0, 100);
  }
  
  // Update streak
  if (systemData.lastSleepDate !== today) {
    if (systemData.lastSleepDate) {
      const lastDate = new Date(systemData.lastSleepDate);
      const todayDate = new Date(today);
      const daysDiff = Math.floor((todayDate - lastDate) / (1000 * 60 * 60 * 24));
      
      if (daysDiff === 1) {
        systemData.sleepStreak++;
      } else {
        systemData.sleepStreak = 1;
      }
    } else {
      systemData.sleepStreak = 1;
    }
    systemData.lastSleepDate = today;
  }
  
  // Calculate EXP based on sleep quality and consistency
  const baseExp = Math.floor(sleepScore / 5);
  const totalExp = Math.floor(baseExp * consistencyScore);
  
  // Award EXP
  addStatExp('body', Math.floor(totalExp * 0.3)); // Recovery impacts body
  addStatExp('mind', Math.floor(totalExp * 0.4)); // Sleep impacts mental clarity
  addStatExp('focus', Math.floor(totalExp * 0.3));
  
  // Increment sleep attribute
  autoIncrementAttribute('sleep', quality >= 4 ? 2 : 1);
  
  // Also increment skincare sleep quality for backwards compatibility
  autoIncrementAttribute('sleepQuality', quality >= 4 ? 2 : 1);
  
  saveSystemData();
  return { exp: totalExp, score: sleepScore };
}

export function getSleepProgress() {
  if (systemData.sleepLog.length === 0) {
    return {
      avgDuration: 0,
      avgQuality: 0,
      avgScore: 0,
      streak: 0,
      last7Days: []
    };
  }
  
  const last7 = systemData.sleepLog.slice(0, 7);
  const avgDuration = last7.reduce((sum, entry) => sum + entry.duration, 0) / last7.length;
  const avgQuality = last7.reduce((sum, entry) => sum + entry.quality, 0) / last7.length;
  const avgScore = last7.reduce((sum, entry) => sum + entry.sleepScore, 0) / last7.length;
  
  return {
    avgDuration: avgDuration.toFixed(1),
    avgQuality: avgQuality.toFixed(1),
    avgScore: Math.floor(avgScore),
    streak: systemData.sleepStreak,
    last7Days: last7
  };
}

export function deleteSleepEntry(index) {
  if (index >= 0 && index < systemData.sleepLog.length) {
    systemData.sleepLog.splice(index, 1);
    saveSystemData();
    return true;
  }
  return false;
}