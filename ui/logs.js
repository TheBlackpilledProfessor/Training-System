// Log Tab Coordinator
// removed: populateAchievements() function
// removed: populateHistory() function
// removed: populateTutorial() function
// removed: populateAbout() function
// removed: populateChallenges() function
// removed: startTimedChallenge() function
// removed: startBossTrial() function
// removed: startMobilityTest() function
// removed: checkUnlock() function

import { renderAchievements, checkAchievements as checkAch } from './logs/achievements.js';
import { renderHistory, attachHistoryHandlers } from './logs/history.js';
import { renderTutorial } from './logs/tutorial.js';
import { renderAbout } from './logs/about.js';
import { renderChallenges, attachChallengeHandlers } from './logs/challenges.js';

export function initializeLogTabs() {
  const logTabs = document.querySelectorAll('.log-tab');
  logTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      logTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      const tabType = tab.dataset.tab;
      if (tabType === 'achievements') populateAchievements();
      else if (tabType === 'history') populateHistory();
      else if (tabType === 'tutorial') populateTutorial();
      else if (tabType === 'about') populateAbout();
      else if (tabType === 'challenges') populateChallenges();
    });
  });
}

export function populateAchievements() {
  const logContent = document.getElementById('logContent');
  logContent.innerHTML = renderAchievements();
}

export function populateHistory() {
  const logContent = document.getElementById('logContent');
  logContent.innerHTML = renderHistory();
  attachHistoryHandlers();
}

function populateTutorial() {
  const logContent = document.getElementById('logContent');
  logContent.innerHTML = renderTutorial();
}

function populateAbout() {
  const logContent = document.getElementById('logContent');
  logContent.innerHTML = renderAbout();
}

export function populateChallenges() {
  const logContent = document.getElementById('logContent');
  logContent.innerHTML = renderChallenges();
  attachChallengeHandlers();
}

export function checkAchievements() {
  checkAch();
}