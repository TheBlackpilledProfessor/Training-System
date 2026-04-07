import { loadSystemData, systemData } from './state.js';
import { initializePanelNavigation } from './ui/panels.js';
import { updateStatsDisplay, updateAttributesDisplay, initializeAttributeControls, updateWeeklyReview } from './ui/stats.js';
import { generateDailyMissions } from './ui/missions.js';
import { initializeTrainingControls } from './ui/training.js';
import { buildSkillTree } from './ui/skills.js';
import { populateAchievements, initializeLogTabs } from './ui/logs.js';
import { initializeVoiceCoach } from './utils/voice.js';
import { initializeNutritionPanel } from './ui/nutrition.js';
import { initializeSleepPanel } from './ui/sleep.js';
import { initializeSkincarePanel } from './ui/skincare.js';

// removed: let systemData = {...}
// removed: let currentExercises, currentIndex, timerInterval, seconds, isRunning, activeMission
// removed: function loadSystemData() {...}
// removed: function saveSystemData() {...}
// removed: function updateStatsDisplay() {...}
// removed: function updateAttributesDisplay() {...}
// removed: function generateDailyMissions() {...}
// removed: function loadMission() {...}
// removed: function updateTrainingDisplay() {...}
// removed: function formatTime() {...}
// removed: function resetTimer() {...}
// removed: function toggleTimer() {...}
// removed: function completeMission() {...}
// removed: function buildSkillTree() {...}
// removed: function populateAchievements() {...}
// removed: function populateHistory() {...}
// removed: function populateTutorial() {...}
// removed: function logExercise() {...}
// removed: function updateWeeklyReview() {...}
// removed: function checkAchievements() {...}
// removed: function showNotification() {...}
// removed: function speak() {...}
// removed: function checkVoiceCoach() {...}
// removed: Panel navigation code
// removed: Attribute controls code
// removed: Training controls code
// removed: Log tabs code

// System Initialization
const systemInit = document.getElementById('systemInit');
const mainSystem = document.getElementById('mainSystem');

setTimeout(() => {
  systemInit.classList.remove('active');
  mainSystem.classList.add('active');
  initializeSystem();
}, 2500);

async function initializeSystem() {
  loadSystemData();
  initializePanelNavigation();
  initializeAttributeControls();
  initializeTrainingControls();
  initializeLogTabs();
  updateStatsDisplay();
  updateAttributesDisplay();
  generateDailyMissions();
  buildSkillTree();
  populateAchievements();
  updateWeeklyReview();
  initializeVoiceCoach();
  initializeNutritionPanel();
  initializeSleepPanel();
  initializeSkincarePanel();
  
  // Show welcome modal on first load
  const { showWelcomeModal } = await import('./ui/modals/welcome.js');
  if (systemData.totalWorkouts === 0) {
    setTimeout(() => showWelcomeModal(), 1000);
  }
}