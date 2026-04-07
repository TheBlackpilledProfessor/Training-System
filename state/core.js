// Core State Management & Data Persistence

export let systemData = {
  stats: { 
    body: { level: 1, exp: 0, expToNext: 100 },
    mind: { level: 1, exp: 0, expToNext: 100 },
    stamina: { level: 1, exp: 0, expToNext: 100 },
    focus: { level: 1, exp: 0, expToNext: 100 },
    nutrition: { level: 1, exp: 0, expToNext: 100 },
    aesthetics: { level: 1, exp: 0, expToNext: 100 }
  },
  attributes: { 
    strength: 0, 
    endurance: 0, 
    agility: 0, 
    flexibility: 0, 
    core: 0, 
    pelvic: 0, 
    speed: 0, 
    coordination: 0, 
    recovery: 0, 
    adaptation: 0,
    hydration: 0,
    protein: 0,
    greens: 0,
    control: 0,
    mealConsistency: 0,
    calories: 0,
    cleanse: 0,
    moisturize: 0,
    protect: 0,
    treat: 0,
    sleepQuality: 0,
    skincareConsistency: 0,
    sleep: 0
  },
  skillExp: {},
  completedExercises: [],
  exerciseCompletions: {},
  totalWorkouts: 0,
  currentStreak: 0,
  achievements: [],
  history: [],
  difficultyMultiplier: 1.0,
  performanceScores: [],
  lastWorkoutDate: null,
  workoutIntensity: [],
  recoveryScore: 100,
  
  // Advanced Progression Tracking
  exerciseMilestones: {},
  formQuality: {},
  comboHistory: [],
  weeklyVolume: {
    glutes: 0,
    quads: 0,
    hamstrings: 0,
    core: 0,
    cardio: 0,
    upper: 0
  },
  weeklyVolumeTarget: {
    glutes: 30,
    quads: 30,
    hamstrings: 20,
    core: 25,
    cardio: 20,
    upper: 15
  },
  fatigueTracking: {},
  enduranceMetric: 0,
  powerMetric: 0,
  weekStartDate: new Date().toISOString(),
  
  // Nutrition Tracking
  dailyMeals: {
    breakfast: null,
    lunch: null,
    dinner: null,
    snacks: []
  },
  waterIntake: 0,
  lastMealDate: null,
  nutritionQuality: 1.0,
  nutritionHistory: [],
  nutritionTargets: {
    protein: 160,
    water: 8,
    veggies: 4,
    meals: 3,
    calories: 2400
  },
  nutritionHistory: [],
  nutritionProgress: {
    protein: 0,
    water: 0,
    veggies: 0,
    meals: 0,
    calories: 0
  },
  weeklyNutrition: {
    proteinSources: 0,
    vegetables: 0,
    healthyFats: 0,
    carbs: 0,
    waterGlasses: 0,
    calories: 0
  },
  weeklyNutritionTargets: {
    proteinSources: 21,
    vegetables: 28,
    healthyFats: 14,
    carbs: 21,
    waterGlasses: 56,
    calories: 16800
  },
  nutritionCombos: [],
  
  // Sleep Tracking
  sleepLog: [],
  lastSleepDate: null,
  sleepStreak: 0,
  sleepTargets: {
    duration: 8, // hours
    quality: 4, // out of 5
    consistency: 30 // minutes variance
  },
  
  // Aesthetics Tracking
  skincareRoutine: {
    morning: null,
    evening: null
  },
  lastSkincareDate: null,
  skincareStreak: 0,
  skinType: 'normal',
  skinConcerns: [],
  skincareHistory: [],
  skincareCombos: [],
  nutritionCombos: [],
  skincareProgress: {
    morning: false,
    evening: false
  },
  weeklySkincareRoutine: {
    faceMask: 0,
    lipScrub: 0,
    beardCare: 0
  },
  bodyRoutine: {
    shower: 0,
    bodyLotion: 0,
    exfoliate: 0,
    deodorant: 0
  },
  weeklySkincareTargets: {
    faceMask: 1,
    lipScrub: 1,
    beardCare: 3
  },
  bodyRoutineTargets: {
    shower: 7,
    bodyLotion: 7,
    exfoliate: 2,
    deodorant: 7
  },
  
  // Challenges & Trials
  challengeRecords: {},
  completedTrials: [],
  mobilityTestRecords: {},
  unlockedProgressions: [],
  progressionMilestones: {},
  
  // Daily Mission Tracking
  lastMissionDate: null,
  dailyMissionsAvailable: true,
  
  // Daily Synergy Tracking (Interconnected System)
  dailySynergy: {
    training: false,
    nutrition: false,
    skincare: false,
    lastChecked: null
  },
  synergyHistory: []
};

// Performance: Debounced save to reduce localStorage writes
let saveTimeout = null;
let lastSaveTime = null;

export function saveSystemData() {
  if (saveTimeout) clearTimeout(saveTimeout);
  saveTimeout = setTimeout(() => {
    const dataStr = JSON.stringify(systemData);
    const checksum = generateChecksum(dataStr);
    
    localStorage.setItem('trainingSystemData', dataStr);
    localStorage.setItem('trainingSystemChecksum', checksum);
    
    // Auto-backup to secondary storage
    localStorage.setItem('trainingSystemBackup', JSON.stringify({
      data: systemData,
      timestamp: new Date().toISOString(),
      checksum: checksum
    }));
    
    lastSaveTime = new Date().toISOString();
    localStorage.setItem('trainingSystemLastSave', lastSaveTime);
    
    // Update save indicator if present
    const saveIndicator = document.getElementById('saveIndicator');
    if (saveIndicator) {
      saveIndicator.textContent = '✓ Saved';
      saveIndicator.style.opacity = '1';
      setTimeout(() => {
        saveIndicator.style.opacity = '0.5';
      }, 2000);
    }
  }, 300);
}

export function getLastSaveTime() {
  return localStorage.getItem('trainingSystemLastSave') || null;
}

// Security: Generate simple checksum for data integrity
function generateChecksum(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return hash.toString(36);
}

// Security: Verify data integrity
function verifyDataIntegrity(dataStr, checksum) {
  return generateChecksum(dataStr) === checksum;
}

// Security: Validate system data structure
function validateSystemData(data) {
  if (!data || typeof data !== 'object') return false;
  if (data.stats && typeof data.stats !== 'object') return false;
  if (data.attributes && typeof data.attributes !== 'object') return false;
  return true;
}

// Security: Sanitize skill EXP data
function sanitizeSkillExp(skillExp) {
  const sanitized = {};
  for (const key in skillExp) {
    const value = skillExp[key];
    if (typeof value === 'number' && value >= 0 && value < 1000000) {
      sanitized[key] = value;
    }
  }
  return sanitized;
}

export function loadSystemData() {
  const saved = localStorage.getItem('trainingSystemData');
  const checksum = localStorage.getItem('trainingSystemChecksum');
  
  if (saved) {
    try {
      // Security: Verify data integrity
      if (checksum && !verifyDataIntegrity(saved, checksum)) {
        console.warn('Data integrity check failed, attempting backup restore');
        if (!restoreFromAutoBackup()) {
          console.error('Backup restore failed, using fresh data');
          return;
        }
        return;
      }
      
      const parsed = JSON.parse(saved);
      
      // Security: Validate data structure
      if (!validateSystemData(parsed)) {
        console.error('Invalid data structure detected');
        return;
      }
      
      // Deep merge stats to preserve structure
      if (parsed.stats) {
        systemData.stats = {
          body: { ...systemData.stats.body, ...parsed.stats.body },
          mind: { ...systemData.stats.mind, ...parsed.stats.mind },
          stamina: { ...systemData.stats.stamina, ...parsed.stats.stamina },
          focus: { ...systemData.stats.focus, ...parsed.stats.focus },
          nutrition: { ...systemData.stats.nutrition, ...parsed.stats.nutrition },
          aesthetics: { ...systemData.stats.aesthetics, ...parsed.stats.aesthetics }
        };
      }
      
      // Merge other properties
      if (parsed.attributes) systemData.attributes = { ...systemData.attributes, ...parsed.attributes };
      if (parsed.skillExp) systemData.skillExp = sanitizeSkillExp(parsed.skillExp);
      if (parsed.completedExercises) systemData.completedExercises = parsed.completedExercises;
      if (parsed.exerciseCompletions) systemData.exerciseCompletions = parsed.exerciseCompletions;
      if (parsed.totalWorkouts !== undefined) systemData.totalWorkouts = Math.max(0, parsed.totalWorkouts);
      if (parsed.currentStreak !== undefined) systemData.currentStreak = Math.max(0, parsed.currentStreak);
      if (parsed.achievements) systemData.achievements = parsed.achievements;
      if (parsed.history) systemData.history = parsed.history;
      if (parsed.difficultyMultiplier !== undefined) systemData.difficultyMultiplier = parsed.difficultyMultiplier;
      if (parsed.performanceScores) systemData.performanceScores = parsed.performanceScores;
      if (parsed.lastMissionDate) systemData.lastMissionDate = parsed.lastMissionDate;
      if (parsed.dailyMissionsAvailable !== undefined) systemData.dailyMissionsAvailable = parsed.dailyMissionsAvailable;
      if (parsed.challengeRecords) systemData.challengeRecords = parsed.challengeRecords;
      if (parsed.completedTrials) systemData.completedTrials = parsed.completedTrials;
      if (parsed.mobilityTestRecords) systemData.mobilityTestRecords = parsed.mobilityTestRecords;
      if (parsed.exerciseMilestones) systemData.exerciseMilestones = parsed.exerciseMilestones;
      if (parsed.formQuality) systemData.formQuality = parsed.formQuality;
      if (parsed.comboHistory) systemData.comboHistory = parsed.comboHistory;
      if (parsed.weeklyVolume) systemData.weeklyVolume = parsed.weeklyVolume;
      if (parsed.weeklyVolumeTarget) systemData.weeklyVolumeTarget = parsed.weeklyVolumeTarget;
      if (parsed.fatigueTracking) systemData.fatigueTracking = parsed.fatigueTracking;
      if (parsed.enduranceMetric !== undefined) systemData.enduranceMetric = parsed.enduranceMetric;
      if (parsed.powerMetric !== undefined) systemData.powerMetric = parsed.powerMetric;
      if (parsed.weekStartDate) systemData.weekStartDate = parsed.weekStartDate;
    } catch (e) {
      console.error('Failed to load saved data:', e);
    }
  }
}

export function restoreFromAutoBackup() {
  const backup = localStorage.getItem('trainingSystemBackup');
  if (backup) {
    try {
      const parsed = JSON.parse(backup);
      Object.assign(systemData, parsed.data);
      saveSystemData();
      return true;
    } catch (e) {
      console.error('Auto-backup restore failed:', e);
    }
  }
  return false;
}

export function resetAllData() {
  // Clear all localStorage
  localStorage.removeItem('trainingSystemData');
  localStorage.removeItem('trainingSystemChecksum');
  localStorage.removeItem('trainingSystemBackup');
  localStorage.removeItem('trainingSystemLastSave');
  
  // Reset systemData to initial state
  systemData.stats = {
    body: { level: 1, exp: 0, expToNext: 100 },
    mind: { level: 1, exp: 0, expToNext: 100 },
    stamina: { level: 1, exp: 0, expToNext: 100 },
    focus: { level: 1, exp: 0, expToNext: 100 },
    nutrition: { level: 1, exp: 0, expToNext: 100 },
    aesthetics: { level: 1, exp: 0, expToNext: 100 }
  };
  systemData.attributes = {
    strength: 0, endurance: 0, agility: 0, flexibility: 0, core: 0, pelvic: 0,
    speed: 0, coordination: 0, recovery: 0, adaptation: 0,
    hydration: 0, protein: 0, greens: 0, control: 0, mealConsistency: 0, calories: 0,
    cleanse: 0, moisturize: 0, protect: 0, treat: 0, sleepQuality: 0, skincareConsistency: 0, sleep: 0
  };
  systemData.skillExp = {};
  systemData.completedExercises = [];
  systemData.exerciseCompletions = {};
  systemData.totalWorkouts = 0;
  systemData.currentStreak = 0;
  systemData.achievements = [];
  systemData.history = [];
  systemData.nutritionHistory = [];
  systemData.skincareHistory = [];
  systemData.sleepLog = [];
  systemData.comboHistory = [];
  systemData.synergyHistory = [];
  systemData.exerciseMilestones = {};
  systemData.formQuality = {};
  systemData.weeklyVolume = { glutes: 0, quads: 0, hamstrings: 0, core: 0, cardio: 0, upper: 0 };
  systemData.weeklyVolumeTarget = { glutes: 30, quads: 30, hamstrings: 20, core: 25, cardio: 20, upper: 15 };
  systemData.weeklyNutrition = { proteinSources: 0, vegetables: 0, healthyFats: 0, carbs: 0, waterGlasses: 0, calories: 0 };
  systemData.weeklySkincareRoutine = { faceMask: 0, lipScrub: 0, beardCare: 0 };
  systemData.bodyRoutine = { shower: 0, bodyLotion: 0, exfoliate: 0, deodorant: 0 };
  systemData.dailyMeals = { breakfast: null, lunch: null, dinner: null, snacks: [] };
  systemData.waterIntake = 0;
  systemData.skincareProgress = { morning: false, evening: false };
  systemData.skincareRoutine = { morning: null, evening: null };
  systemData.nutritionProgress = { protein: 0, water: 0, veggies: 0, meals: 0, calories: 0 };
  systemData.dailySynergy = { training: false, nutrition: false, skincare: false, lastChecked: null };
  systemData.enduranceMetric = 0;
  systemData.powerMetric = 0;
  systemData.recoveryScore = 100;
  systemData.performanceScores = [];
  systemData.workoutIntensity = [];
  systemData.lastWorkoutDate = null;
  systemData.lastMealDate = null;
  systemData.lastSkincareDate = null;
  systemData.lastSleepDate = null;
  systemData.lastMissionDate = null;
  systemData.weekStartDate = new Date().toISOString();
  systemData.challengeRecords = {};
  systemData.completedTrials = [];
  systemData.mobilityTestRecords = {};
  systemData.nutritionCombos = [];
  systemData.skincareCombos = [];
  systemData.skincareStreak = 0;
  systemData.sleepStreak = 0;
  systemData.skinType = 'normal';
  systemData.skinConcerns = [];
  
  // Save the reset state
  saveSystemData();
}