import { systemData, logExercise, completeMission, updateStreak, saveSystemData, addStatExp, addSkillExp, autoIncrementAttribute, updateMilestone, addPerfectFormRep, detectCombo, updateWeeklyVolume, checkWeeklyReset, updateEndurancePowerMetrics, getExerciseTier } from '../state.js';
import { showNotification } from '../utils/notifications.js';
import { updateStatsDisplay, updateAttributesDisplay, updateWeeklyReview } from './stats.js';
import { generateDailyMissions } from './missions.js';
import { checkAchievements } from './logs.js';
import { buildSkillTree } from './skills.js';
import { exercises } from '../exercises.js';
import { routines } from '../exercises/routines.js';

let currentExercises = [];
let currentIndex = 0;
let timerInterval = null;
let seconds = 0;
let isRunning = false;
let activeMission = null;
let sessionExercises = []; // Track exercises in this session for combo detection
let currentFormQuality = 1.0; // 1.0 = standard, up to 1.5 = perfect

const exerciseNumber = document.getElementById('exerciseNumber');
const exerciseCategory = document.getElementById('exerciseCategory');
const exerciseName = document.getElementById('exerciseName');
const exerciseInfo = document.getElementById('exerciseInfo');
const timerDisplay = document.getElementById('timer');
const timerBtn = document.getElementById('timerBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const completeBtn = document.getElementById('completeBtn');

// Form quality control
let formQualityUI = null;

// Manual input tracking
let manualInputUI = null;
let manualReps = null;
let manualSets = null;

function sanitizeNumericInput(value) {
  const num = parseInt(value, 10);
  return (!isNaN(num) && num > 0 && num <= 999) ? num : null;
}

export function loadTrainingMission(missionKey, exercises) {
  activeMission = missionKey;
  currentExercises = exercises;
  currentIndex = 0;
  sessionExercises = []; // Reset session tracking
  updateTrainingDisplay();
  checkWeeklyReset(); // Check if we need to reset weekly volume
}

function updateTrainingDisplay() {
  if (currentExercises.length === 0) {
    exerciseNumber.textContent = '-';
    exerciseCategory.textContent = '-';
    exerciseName.textContent = 'Select a mission to begin';
    exerciseInfo.textContent = '-';
    prevBtn.disabled = true;
    nextBtn.disabled = true;
    if (formQualityUI) formQualityUI.style.display = 'none';
    return;
  }
  
  const exercise = currentExercises[currentIndex];
  const tier = getExerciseTier(exercise);
  const baseExp = Math.floor(10 * (tier.intensity / 6));
  
  exerciseNumber.textContent = `${currentIndex + 1}/${currentExercises.length}`;
  exerciseCategory.textContent = `${exercise.category} [${tier.tier}]`;
  exerciseName.textContent = exercise.name;
  
  const tierInfo = `INT:${tier.intensity} END:${tier.endurance} POW:${tier.power}`;
  const expInfo = `+${baseExp} EXP (×${currentFormQuality} form)`;
  const attrTags = exercise.attributes ? exercise.attributes.map(attr => attr.toUpperCase().slice(0, 3)).join(' ') : '';
  const attrInfo = attrTags ? ` • ${attrTags}` : '';
  
  if (exercise.duration) {
    exerciseInfo.textContent = `${exercise.sets} sets × ${exercise.duration}s • ${tierInfo} • ${expInfo}${attrInfo}`;
  } else {
    exerciseInfo.textContent = `${exercise.sets} sets × ${exercise.reps} reps • ${tierInfo} • ${expInfo}${attrInfo}`;
  }
  
  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === currentExercises.length - 1;
  
  resetTimer();
  renderFormQualityControl();
  renderManualInputControl();
}

function formatTime(secs) {
  const mins = Math.floor(secs / 60);
  const remainingSecs = secs % 60;
  return `${String(mins).padStart(2, '0')}:${String(remainingSecs).padStart(2, '0')}`;
}

function resetTimer() {
  clearInterval(timerInterval);
  seconds = 0;
  isRunning = false;
  timerDisplay.textContent = '00:00';
  timerBtn.textContent = 'START';
}

function toggleTimer() {
  if (isRunning) {
    clearInterval(timerInterval);
    isRunning = false;
    timerBtn.textContent = 'RESUME';
  } else {
    isRunning = true;
    timerBtn.textContent = 'PAUSE';
    timerInterval = setInterval(() => {
      seconds++;
      timerDisplay.textContent = formatTime(seconds);
      

    }, 1000);
  }
}

async function handleMissionComplete() {
  if (completeMission(activeMission)) {
    updateStatsDisplay();
    updateAttributesDisplay();
    updateWeeklyReview();
    buildSkillTree();
    generateDailyMissions();
    
    // Update new analytics displays
    import('./stats.js').then(({ updateRecoveryDisplay, updateRatiosDisplay, updateWeakPointsDisplay }) => {
      updateRecoveryDisplay();
      updateRatiosDisplay();
      updateWeakPointsDisplay();
    });
    
    // Check for daily synergy
    const { checkDailySynergy } = await import('../state.js');
    const synergy = checkDailySynergy('training');
    if (synergy.detected) {
      showNotification('🌟 DAILY SYNERGY: All systems complete! +300 Total XP');
    }
    
    // Show mission complete modal
    const { showMissionCompleteModal } = await import('./modals/mission-complete.js');
    const missionName = routines[activeMission]?.name || 'Training Session';
    await showMissionCompleteModal(missionName, currentExercises.length, seconds);
    
    checkAchievements();
    return true;
  }
  return false;
}

function renderFormQualityControl() {
  if (!formQualityUI) {
    formQualityUI = document.createElement('div');
    formQualityUI.className = 'form-quality-control';
    formQualityUI.innerHTML = `
      <div class="form-quality-label">FORM QUALITY</div>
      <div class="form-quality-buttons">
        <button class="form-btn" data-quality="0.8">POOR (0.8x)</button>
        <button class="form-btn active" data-quality="1.0">STANDARD (1.0x)</button>
        <button class="form-btn" data-quality="1.2">GOOD (1.2x)</button>
        <button class="form-btn" data-quality="1.5">PERFECT (1.5x)</button>
      </div>
      <div class="form-quality-value">Current: 1.0x • +0% EXP Bonus</div>
    `;
    document.querySelector('.training-card').insertBefore(formQualityUI, timerDisplay);
    
    formQualityUI.querySelectorAll('.form-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        currentFormQuality = parseFloat(btn.dataset.quality);
        formQualityUI.querySelectorAll('.form-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        updateFormQualityDisplay();
      });
    });
  }
  
  formQualityUI.style.display = currentExercises.length > 0 ? 'block' : 'none';
}

function renderManualInputControl() {
  if (!manualInputUI) {
    manualInputUI = document.createElement('div');
    manualInputUI.className = 'manual-input-control';
    manualInputUI.innerHTML = `
      <div class="manual-input-label">MANUAL INPUT (OPTIONAL)</div>
      <div class="manual-input-fields">
        <div class="manual-input-group">
          <label for="manualSetsInput">Sets:</label>
          <input type="number" id="manualSetsInput" class="manual-input-field" min="1" max="999" placeholder="Auto">
        </div>
        <div class="manual-input-group">
          <label for="manualRepsInput">Reps:</label>
          <input type="number" id="manualRepsInput" class="manual-input-field" min="1" max="999" placeholder="Auto">
        </div>
      </div>
      <div class="manual-input-hint">Leave blank to use default values</div>
    `;
    document.querySelector('.training-card').insertBefore(manualInputUI, timerDisplay);
    
    const setsInput = manualInputUI.querySelector('#manualSetsInput');
    const repsInput = manualInputUI.querySelector('#manualRepsInput');
    
    setsInput.addEventListener('input', (e) => {
      manualSets = sanitizeNumericInput(e.target.value);
      if (e.target.value && !manualSets) {
        e.target.value = '';
      }
    });
    
    repsInput.addEventListener('input', (e) => {
      manualReps = sanitizeNumericInput(e.target.value);
      if (e.target.value && !manualReps) {
        e.target.value = '';
      }
    });
  }
  
  manualInputUI.style.display = currentExercises.length > 0 ? 'block' : 'none';
  
  // Reset inputs for new exercise
  if (currentExercises.length > 0) {
    document.getElementById('manualSetsInput').value = '';
    document.getElementById('manualRepsInput').value = '';
    manualSets = null;
    manualReps = null;
  }
}

function updateFormQualityDisplay() {
  const bonusPercent = Math.floor((currentFormQuality - 1.0) * 100);
  formQualityUI.querySelector('.form-quality-value').textContent = 
    `Current: ${currentFormQuality}x • ${bonusPercent >= 0 ? '+' : ''}${bonusPercent}% EXP Bonus`;
  
  // Update exercise info to reflect new form quality multiplier
  if (currentExercises.length > 0) {
    const exercise = currentExercises[currentIndex];
    const tier = getExerciseTier(exercise);
    const baseExp = Math.floor(10 * (tier.intensity / 6));
    const tierInfo = `INT:${tier.intensity} END:${tier.endurance} POW:${tier.power}`;
    const expInfo = `+${baseExp} EXP (×${currentFormQuality} form)`;
    const attrTags = exercise.attributes ? exercise.attributes.map(attr => attr.toUpperCase().slice(0, 3)).join(' ') : '';
    const attrInfo = attrTags ? ` • ${attrTags}` : '';
    
    if (exercise.duration) {
      exerciseInfo.textContent = `${exercise.sets} sets × ${exercise.duration}s • ${tierInfo} • ${expInfo}${attrInfo}`;
    } else {
      exerciseInfo.textContent = `${exercise.sets} sets × ${exercise.reps} reps • ${tierInfo} • ${expInfo}${attrInfo}`;
    }
  }
}

function completeCurrentExercise() {
  if (currentExercises.length === 0) return;
  
  const exercise = currentExercises[currentIndex];
  const tier = getExerciseTier(exercise);
  
  // Use manual inputs if provided, otherwise use defaults
  const actualSets = manualSets || exercise.sets;
  const actualReps = manualReps || exercise.reps;
  
  // Log exercise with time spent and manual inputs
  logExercise(exercise, seconds, actualSets, actualReps);
  sessionExercises.push(exercise.name);
  
  // Base EXP scaled by tier intensity
  const baseExp = Math.floor(10 * (tier.intensity / 6));
  
  // Give EXP to stats
  addStatExp('body', Math.floor(5 * (tier.intensity / 6)));
  addStatExp('stamina', Math.floor(3 * (tier.endurance / 6)));
  
  // Give EXP to the specific skill with form quality bonus
  const formBonus = addSkillExp(exercise.name, baseExp, currentFormQuality);
  
  // Track milestone (reps or duration) - use manual reps if provided
  const isNewRecord = updateMilestone(exercise.name, actualReps, exercise.duration);
  
  // Perfect form tracking
  if (currentFormQuality >= 1.4) {
    addPerfectFormRep(exercise.name);
  }
  
  // Update weekly volume
  updateWeeklyVolume(exercise.category, exercise.sets);
  
  // Update endurance/power metrics
  updateEndurancePowerMetrics(exercise.category, exercise.duration || 0, tier.intensity);
  
  // Auto-increment attributes based on exercise's explicit attributes field
  if (exercise.attributes && Array.isArray(exercise.attributes)) {
    exercise.attributes.forEach(attr => {
      const incrementAmount = Math.ceil(tier.intensity / 6);
      autoIncrementAttribute(attr, incrementAmount);
    });
  }
  
  // Check for combo bonuses
  const combo = detectCombo(sessionExercises);
  if (combo.detected) {
    addStatExp('body', combo.bonus);
    showNotification(`🔥 COMBO: ${combo.name} (+${combo.bonus} XP)`);
  }
  
  buildSkillTree();
  updateStatsDisplay();
  updateAttributesDisplay();
  
  let notif = `+${baseExp} EXP`;
  if (formBonus > 0) notif += ` +${formBonus} FORM BONUS`;
  if (isNewRecord) notif += ' 🏆 NEW RECORD!';
  notif += `: ${exercise.name}`;
  showNotification(notif);
  
  // Reset form quality for next exercise
  currentFormQuality = 1.0;
  if (formQualityUI) updateFormQualityDisplay();
  
  // Reset timer for next exercise
  resetTimer();
}

export function initializeTrainingControls() {
  // Populate exercise dropdown
  const selector = document.getElementById('exerciseSelector');
  exercises.forEach(ex => {
    const option = document.createElement('option');
    option.value = ex.name;
    option.textContent = ex.name;
    selector.appendChild(option);
  });
  
  // Load single exercise
  document.getElementById('loadExerciseBtn').addEventListener('click', () => {
    const selectedName = selector.value;
    if (selectedName) {
      const exercise = exercises.find(ex => ex.name === selectedName);
      if (exercise) {
        activeMission = null;
        currentExercises = [exercise];
        currentIndex = 0;
        sessionExercises = [];
        updateTrainingDisplay();
        showNotification(`Loaded: ${exercise.name}`);
      }
    }
  });
  
  prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateTrainingDisplay();
    }
  });

  nextBtn.addEventListener('click', () => {
    if (currentIndex < currentExercises.length - 1) {
      // Log the completed exercise before moving to next
      completeCurrentExercise();
      
      currentIndex++;
      updateTrainingDisplay();
      
      if (currentIndex === currentExercises.length - 1 && activeMission) {
        handleMissionComplete();
      }
    }
  });

  timerBtn.addEventListener('click', toggleTimer);
  
  completeBtn.addEventListener('click', () => {
    if (activeMission && currentExercises.length > 0) {
      // Complete current exercise before finishing mission
      completeCurrentExercise();
      
      handleMissionComplete();
      currentExercises = [];
      currentIndex = 0;
      activeMission = null;
      sessionExercises = [];
      updateTrainingDisplay();
    } else if (currentExercises.length > 0) {
      // Complete current exercise for manual training
      completeCurrentExercise();
      
      // Update streak for manual training sessions
      systemData.totalWorkouts++;
      updateStreak();
      
      buildSkillTree();
      updateStatsDisplay();
      updateAttributesDisplay();
      updateWeeklyReview();
      
      currentExercises = [];
      currentIndex = 0;
      sessionExercises = [];
      updateTrainingDisplay();
      showNotification('Exercise session completed - Progress saved!');
    }
  });
}

export function getCurrentExercise() {
  return currentExercises.length > 0 ? currentExercises[currentIndex] : null;
}