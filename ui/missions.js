import { routines, getRoutineExercises } from '../exercises/routines.js';
import { exercises } from '../exercises.js';
import { systemData, checkDailyMissionReset, getDailyMissionTimeRemaining, getWeeklyProgressInfo } from '../state.js';
import { showNotification } from '../utils/notifications.js';
import { loadTrainingMission } from './training.js';

let resetTimerInterval = null;
let currentSearchQuery = '';
let currentCategoryFilter = '';
let currentDifficultyFilter = '';
let scrollToTopInitialized = false;

// Input sanitization helper
function sanitizeInput(input) {
  const div = document.createElement('div');
  div.textContent = input;
  return div.innerHTML;
}

export function generateDailyMissions() {
  // Check for daily reset
  const wasReset = checkDailyMissionReset();
  if (wasReset) {
    showNotification('Daily missions reset!');
  }
  
  const missionDate = document.getElementById('missionDate');
  const timeRemaining = getDailyMissionTimeRemaining();
  const weeklyInfo = getWeeklyProgressInfo();
  
  missionDate.innerHTML = `
    <div style="margin-bottom: 0.5rem;">
      <strong>Daily Missions</strong> • Resets in: ${timeRemaining}
    </div>
    <div style="font-size: 0.7rem; opacity: 0.6;">
      Week ${weeklyInfo.daysSince + 1}/7 • ${weeklyInfo.daysRemaining} days remaining • ${weeklyInfo.workoutsThisWeek} workouts completed
    </div>
  `;
  
  // Initialize search and filters
  initializeSearchAndFilters();
  
  // Initialize scroll to top button
  initializeScrollToTop();
  
  renderMissions();
  
  // Update timer every minute
  if (resetTimerInterval) clearInterval(resetTimerInterval);
  resetTimerInterval = setInterval(() => {
    generateDailyMissions();
  }, 60000);
}

function initializeSearchAndFilters() {
  const searchInput = document.getElementById('missionSearch');
  const categoryFilter = document.getElementById('categoryFilter');
  const difficultyFilter = document.getElementById('difficultyFilter');
  const clearBtn = document.getElementById('clearFiltersBtn');
  
  // Populate category filter
  const categories = new Set();
  Object.values(routines).forEach(routine => {
    if (routine.category) categories.add(routine.category);
  });
  
  categoryFilter.innerHTML = '<option value="">All Categories</option>';
  [...categories].sort().forEach(cat => {
    const option = document.createElement('option');
    option.value = cat;
    option.textContent = cat;
    categoryFilter.appendChild(option);
  });
  
  // Remove old listeners by cloning
  const newSearchInput = searchInput.cloneNode(true);
  searchInput.parentNode.replaceChild(newSearchInput, searchInput);
  
  const newCategoryFilter = categoryFilter.cloneNode(true);
  categoryFilter.parentNode.replaceChild(newCategoryFilter, categoryFilter);
  
  const newDifficultyFilter = difficultyFilter.cloneNode(true);
  difficultyFilter.parentNode.replaceChild(newDifficultyFilter, difficultyFilter);
  
  const newClearBtn = clearBtn.cloneNode(true);
  clearBtn.parentNode.replaceChild(newClearBtn, clearBtn);
  
  // Add event listeners
  document.getElementById('missionSearch').addEventListener('input', (e) => {
    currentSearchQuery = sanitizeInput(e.target.value.toLowerCase());
    renderMissions();
  });
  
  document.getElementById('categoryFilter').addEventListener('change', (e) => {
    currentCategoryFilter = sanitizeInput(e.target.value);
    renderMissions();
  });
  
  document.getElementById('difficultyFilter').addEventListener('change', (e) => {
    currentDifficultyFilter = sanitizeInput(e.target.value);
    renderMissions();
  });
  
  document.getElementById('clearFiltersBtn').addEventListener('click', () => {
    currentSearchQuery = '';
    currentCategoryFilter = '';
    currentDifficultyFilter = '';
    document.getElementById('missionSearch').value = '';
    document.getElementById('categoryFilter').value = '';
    document.getElementById('difficultyFilter').value = '';
    renderMissions();
  });
}

function filterMission(key, routine) {
  // Search filter
  if (currentSearchQuery) {
    const nameMatch = routine.name.toLowerCase().includes(currentSearchQuery);
    const categoryMatch = routine.category?.toLowerCase().includes(currentSearchQuery);
    const difficultyMatch = routine.difficulty?.toLowerCase().includes(currentSearchQuery);
    if (!nameMatch && !categoryMatch && !difficultyMatch) return false;
  }
  
  // Category filter
  if (currentCategoryFilter && routine.category !== currentCategoryFilter) {
    return false;
  }
  
  // Difficulty filter
  if (currentDifficultyFilter && routine.difficulty !== currentDifficultyFilter) {
    return false;
  }
  
  return true;
}

function renderMissions() {
  const routineKeys = Object.keys(routines);
  
  // Get only individual exercise missions
  let individualMissions = routineKeys.filter(key => routines[key].isIndividual);
  
  // Apply filters
  individualMissions = individualMissions.filter(key => filterMission(key, routines[key]));
  
  const missionsList = document.getElementById('missionsList');
  missionsList.innerHTML = '';
  
  // Show count
  const totalFiltered = individualMissions.length;
  const totalMissions = routineKeys.filter(key => routines[key].isIndividual).length;
  if (currentSearchQuery || currentCategoryFilter || currentDifficultyFilter) {
    const countEl = document.createElement('div');
    countEl.style.cssText = 'font-size: 0.75rem; opacity: 0.6; margin-bottom: 0.75rem; text-align: center;';
    countEl.textContent = `Showing ${totalFiltered} of ${totalMissions} exercises`;
    missionsList.appendChild(countEl);
  }
  
  // Add individual exercise missions header
  if (individualMissions.length > 0) {
    const individualHeader = document.createElement('div');
    individualHeader.style.cssText = 'font-size: 0.85rem; font-weight: 700; letter-spacing: 1px; margin: 0 0 0.75rem 0; padding-bottom: 0.5rem; border-bottom: 1px solid #444;';
    individualHeader.textContent = `🎯 EXERCISES (${individualMissions.length})`;
    missionsList.appendChild(individualHeader);
    
    // Group individual missions by category
    const byCategory = {};
    individualMissions.forEach(key => {
      const routine = routines[key];
      const category = routine.category || 'Other';
      if (!byCategory[category]) byCategory[category] = [];
      byCategory[category].push({ key, routine });
    });
    
    // Render by category
    Object.entries(byCategory).forEach(([category, missions]) => {
      const categoryHeader = document.createElement('div');
      categoryHeader.style.cssText = 'font-size: 0.75rem; font-weight: 700; opacity: 0.7; margin: 1rem 0 0.5rem 0; letter-spacing: 1px;';
      categoryHeader.textContent = `${category} (${missions.length})`;
      missionsList.appendChild(categoryHeader);
      
      missions.forEach(({ key, routine }) => {
        const completed = systemData.completedExercises.includes(key);
        
        const missionEl = document.createElement('div');
        missionEl.className = `mission-item ${completed ? 'completed' : ''}`;
        missionEl.innerHTML = `
          <div class="mission-header">
            <div class="mission-title">${routine.name}</div>
            <div class="mission-checkbox"></div>
          </div>
          <div class="mission-desc">${routine.duration} • ${routine.difficulty}</div>
          <div class="mission-reward">Reward: +5 XP, +2 Stat Points</div>
        `;
        
        if (!completed) {
          missionEl.addEventListener('click', () => {
            loadMission(key);
          });
        }
        
        missionsList.appendChild(missionEl);
      });
    });
  }
  
  // No results message
  if (totalFiltered === 0) {
    const noResults = document.createElement('div');
    noResults.style.cssText = 'text-align: center; padding: 2rem; opacity: 0.5; font-size: 0.85rem;';
    noResults.textContent = 'No exercises match your search criteria';
    missionsList.appendChild(noResults);
  }
}

function initializeScrollToTop() {
  if (scrollToTopInitialized) return;
  scrollToTopInitialized = true;
  
  const scrollBtn = document.getElementById('scrollToTopBtn');
  const mainContent = document.querySelector('.main-content');
  
  if (!scrollBtn || !mainContent) return;
  
  // Show/hide button based on scroll position
  mainContent.addEventListener('scroll', () => {
    if (mainContent.scrollTop > 300) {
      scrollBtn.style.display = 'flex';
    } else {
      scrollBtn.style.display = 'none';
    }
  });
  
  // Scroll to top on click
  scrollBtn.addEventListener('click', () => {
    mainContent.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

function loadMission(routineKey) {
  const missionExercises = getRoutineExercises(routineKey, exercises);
  // Handle renamed exercises
  const updatedExercises = missionExercises.map(ex => {
    if (!ex && routineKey.includes('glute')) {
      return exercises.find(e => e.name === "Glute Bridges (Kegel Bridge)");
    }
    return ex;
  }).filter(ex => ex !== undefined);
  loadTrainingMission(routineKey, updatedExercises);
  showNotification(`Mission Started: ${routines[routineKey].name}`);
}