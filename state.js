// Barrel export for state management modules
export { systemData, loadSystemData, saveSystemData, getLastSaveTime } from './state/core.js';
export { addStatExp, autoIncrementAttribute, getPerformanceRatios, getWeakPoints, updateRecoveryScore } from './state/stats.js';
export { addSkillExp, getSkillLevel, getSkillRankFromExp, getNextRankThreshold, getSkillProgress, checkProgressionUnlock, isProgressionUnlocked } from './state/skills.js';
export { logExercise, completeMission, updateStreak, updateMilestone, addPerfectFormRep, detectCombo, updateWeeklyVolume, getVolumeProgress, updateEndurancePowerMetrics, getEndurancePowerRatio, getExerciseTier, deleteHistoryEntry, clearAllHistory, getAverageExerciseTime, getOverallAverageTime, checkDailySynergy, getDailySynergyStatus, getSynergyStreak } from './state/tracking.js';
export { checkDailyMissionReset, getDailyMissionTimeRemaining, checkWeeklyReset, getWeeklyProgressInfo } from './state/missions.js';
export { recordChallenge, completeTrial, recordMobilityTest } from './state/challenges.js';
export { exportBackup, importBackup, validateBackup, getBackupPreview } from './state/backup.js';
export { meals, logMeal, logWater, setWaterIntake, deleteNutritionEntry, checkNutritionCombos, getNutritionProgress, getWeeklyNutritionProgress, resetDailyNutrition } from './state/nutrition.js';
export { skincareRoutines, skinTypes, skinConcerns, logSkincareRoutine, logWeeklyRoutine, logBodyRoutine, getSkincareProgress, getWeeklySkincareProgress, getBodyRoutineProgress, setSkinType, setSkinConcerns, deleteSkincareEntry, checkSkincareCombos } from './state/skincare.js';