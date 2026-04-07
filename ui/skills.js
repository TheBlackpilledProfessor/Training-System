import { systemData, getSkillLevel, getSkillProgress, getSkillRankFromExp, getNextRankThreshold } from '../state.js';
import { exercises as allExercises } from '../exercises.js';
import { skillCategories } from '../exercises/skill-categories.js';

// Performance: Cache for rendered skill elements
let skillRenderCache = new Map();
let lastRenderTime = 0;
const RENDER_THROTTLE = 500; // ms

// Search and filter state
let currentSkillSearchQuery = '';
let currentSkillDifficultyFilter = '';

// Input sanitization helper
function sanitizeInput(input) {
  const div = document.createElement('div');
  div.textContent = input;
  return div.innerHTML;
}

let skillSearchInitialized = false;

function initializeSkillSearchAndFilters() {
  if (skillSearchInitialized) return;
  skillSearchInitialized = true;
  
  const searchInput = document.getElementById('skillSearch');
  const difficultyFilter = document.getElementById('skillDifficultyFilter');
  const clearBtn = document.getElementById('clearSkillFiltersBtn');
  
  // Add event listeners
  searchInput.addEventListener('input', (e) => {
    currentSkillSearchQuery = sanitizeInput(e.target.value.toLowerCase());
    renderSkillTree();
  });
  
  difficultyFilter.addEventListener('change', (e) => {
    currentSkillDifficultyFilter = sanitizeInput(e.target.value);
    renderSkillTree();
  });
  
  clearBtn.addEventListener('click', () => {
    currentSkillSearchQuery = '';
    currentSkillDifficultyFilter = '';
    searchInput.value = '';
    difficultyFilter.value = '';
    renderSkillTree();
  });
}

function filterSkill(skill, exercise) {
  // Search filter
  if (currentSkillSearchQuery) {
    const nameMatch = skill.name.toLowerCase().includes(currentSkillSearchQuery);
    if (!nameMatch) return false;
  }
  
  // Difficulty filter
  if (currentSkillDifficultyFilter) {
    if (!exercise || exercise.difficulty !== currentSkillDifficultyFilter) {
      return false;
    }
  }
  
  return true;
}

async function renderSkillTree() {
  // Performance: Throttle renders to avoid excessive DOM updates
  const now = Date.now();
  if (now - lastRenderTime < RENDER_THROTTLE) {
    return;
  }
  lastRenderTime = now;
  
  const skillTree = document.getElementById('skillTree');
  
  // removed: const gluteSkills = [...]
  // removed: const squatSkills = [...]
  // removed: const lungeSkills = [...]
  // removed: const posteriorChainSkills = [...]
  // removed: const hipAccessorySkills = [...]
  // removed: const mobilitySkills = [...]
  // removed: const dynamicFlowSkills = [...]
  // removed: const cardioSkills = [...]
  // removed: const hybridSkills = [...]
  // removed: const balanceCoreSkills = [...]
  // removed: const coreIsolationSkills = [...]
  // removed: const antiRotationSkills = [...]
  // removed: const upperBodySkills = [...]
  // removed: const neuromuscularSkills = [...]
  // removed: const stabilizerSkills = [...]
  // removed: const pelvicFloorSkills = [...]
  // removed: const lifestyleSkills = [...]
  // removed: const categories = [{ title: ..., skills: ... }, ...]
  
  skillTree.innerHTML = '';
  
  // Count total and filtered skills
  let totalSkills = 0;
  let filteredSkills = 0;
  
  skillCategories.forEach(category => {
    totalSkills += category.skills.length;
  });
  
  // Filter categories and skills
  const filteredCategories = skillCategories.map(category => {
    const filteredSkills = category.skills.filter(skill => {
      const exercise = allExercises.find(ex => ex.name === skill.exercise);
      return filterSkill(skill, exercise);
    });
    
    return {
      ...category,
      skills: filteredSkills
    };
  }).filter(category => category.skills.length > 0);
  
  filteredCategories.forEach(category => {
    filteredSkills += category.skills.length;
  });
  
  // Show count if filtering
  if (currentSkillSearchQuery || currentSkillDifficultyFilter) {
    const countEl = document.createElement('div');
    countEl.style.cssText = 'font-size: 0.75rem; opacity: 0.6; margin-bottom: 0.75rem; text-align: center;';
    countEl.textContent = `Showing ${filteredSkills} of ${totalSkills} skills`;
    skillTree.appendChild(countEl);
  }
  
  for (const category of filteredCategories) {
    const catEl = document.createElement('div');
    catEl.className = 'skill-category';
    catEl.innerHTML = `
      <div class="skill-category-title">${category.title} (${category.skills.length})</div>
      <div class="skill-items"></div>
    `;
    
    const itemsEl = catEl.querySelector('.skill-items');
    for (const skill of category.skills) {
      const level = getSkillLevel(skill.exercise);
      const progress = getSkillProgress(skill.exercise);
      const rank = getSkillRankFromExp(progress.rankExp);
      const nextThreshold = getNextRankThreshold(progress.rankExp);
      
      const skillEl = document.createElement('div');
      skillEl.className = 'skill-item';
      
      let rankInfo = `${progress.rankExp} EXP [${rank}]`;
      if (nextThreshold) {
        rankInfo += `<br><span style="font-size: 0.6rem; opacity: 0.5;">${nextThreshold - progress.rankExp} to next rank</span>`;
      }
      
      const exercise = allExercises.find(ex => ex.name === skill.exercise);
      const difficulty = exercise?.difficulty || 'N/A';
      
      // Calculate EXP for this exercise
      let baseExp = 10;
      if (exercise) {
        const { getExerciseTier } = await import('../state.js');
        const tier = getExerciseTier(exercise);
        baseExp = Math.floor(10 * (tier.intensity / 6));
      }
      
      const attrTags = exercise?.attributes ? exercise.attributes.map(attr => attr.toUpperCase().slice(0, 3)).join(' ') : '';
      
      skillEl.innerHTML = `
        <div class="skill-info">
          <div class="skill-name">${skill.name} <span style="font-size: 0.65rem; opacity: 0.5;">[${difficulty}]</span></div>
          <div style="font-size: 0.65rem; opacity: 0.6; margin-bottom: 0.25rem;">+${baseExp} EXP • ${attrTags}</div>
          <div class="skill-exp-bar">
            <div class="skill-exp-fill" style="width: ${progress.current}%"></div>
          </div>
        </div>
        <div class="skill-level">LV ${level}<br><span style="font-size: 0.65rem; opacity: 0.6;">${rankInfo}</span></div>
      `;
      
      // Add click handler to train this exercise
      skillEl.style.cursor = 'pointer';
      skillEl.addEventListener('click', () => {
        let exercise = allExercises.find(ex => ex.name === skill.exercise);
        // Handle renamed exercises
        if (!exercise && skill.exercise === "Glute Bridges") {
          exercise = allExercises.find(ex => ex.name === "Glute Bridges (Kegel Bridge)");
        }
        if (exercise) {
          import('./training.js').then(({ loadTrainingMission }) => {
            loadTrainingMission(null, [exercise]);
          });
          import('../utils/notifications.js').then(({ showNotification }) => {
            showNotification(`Loaded: ${exercise.name}`);
          });
        }
      });
      
      itemsEl.appendChild(skillEl);
    }
    
    skillTree.appendChild(catEl);
  }
  
  // No results message
  if (filteredSkills === 0) {
    const noResults = document.createElement('div');
    noResults.style.cssText = 'text-align: center; padding: 2rem; opacity: 0.5; font-size: 0.85rem;';
    noResults.textContent = 'No skills match your search criteria';
    skillTree.appendChild(noResults);
  }
}

export function buildSkillTree() {
  // Initialize search and filters only once
  initializeSkillSearchAndFilters();
  
  // Render the tree
  renderSkillTree();
}