// Skincare UI Component

import { systemData, saveSystemData } from '../state.js';
import { 
  skincareRoutines, 
  skinTypes, 
  skinConcerns,
  logSkincareRoutine, 
  logWeeklyRoutine, 
  logBodyRoutine,
  getSkincareProgress,
  getWeeklySkincareProgress,
  getBodyRoutineProgress,
  setSkinType,
  setSkinConcerns
} from '../state/skincare.js';
import { showNotification } from '../utils/notifications.js';
import { updateStatsDisplay, updateAttributesDisplay } from './stats.js';

let currentSkincareQuality = 1.0;

export function initializeSkincarePanel() {
  renderSkincareInterface();
  attachSkincareHandlers();
}

function renderSkincareInterface() {
  const panel = document.getElementById('skincarePanel');
  const progress = getSkincareProgress();
  const weeklyProgress = getWeeklySkincareProgress();
  const bodyProgress = getBodyRoutineProgress();
  
  panel.innerHTML = `
    <div class="panel-header">
      AESTHETICS TRACKING
      <button class="help-icon" data-help="skincare">ℹ️</button>
    </div>
    
    <div style="background: #0a0a0a; border: 1px solid #333; padding: 1rem; margin-bottom: 1.5rem;">
      <div style="font-size: 0.85rem; font-weight: 700; margin-bottom: 0.75rem;">DAILY ROUTINES</div>
      
      <div style="margin-bottom: 0.75rem;">
        <div style="display: flex; justify-content: space-between; font-size: 0.75rem; margin-bottom: 0.25rem;">
          <span>MORNING ROUTINE</span>
          <span>${progress.morning ? '✓ COMPLETE' : '○ PENDING'}</span>
        </div>
        <div class="stat-bar"><div class="stat-fill" style="width: ${progress.morning ? 100 : 0}%"></div></div>
      </div>
      
      <div style="margin-bottom: 0.75rem;">
        <div style="display: flex; justify-content: space-between; font-size: 0.75rem; margin-bottom: 0.25rem;">
          <span>EVENING ROUTINE</span>
          <span>${progress.evening ? '✓ COMPLETE' : '○ PENDING'}</span>
        </div>
        <div class="stat-bar"><div class="stat-fill" style="width: ${progress.evening ? 100 : 0}%"></div></div>
      </div>
      
      <div style="text-align: center; padding: 0.75rem; background: #000; border: 1px solid #444; margin-top: 1rem;">
        <div style="font-size: 0.7rem; opacity: 0.6; margin-bottom: 0.25rem;">CURRENT STREAK</div>
        <div style="font-size: 1.3rem; font-weight: 700;">${progress.streak} days</div>
      </div>
    </div>
    
    <div class="panel-header">SKINCARE TRACKER</div>
    
    <div class="form-quality-control" style="margin-bottom: 1rem;">
      <div class="form-quality-label">ROUTINE QUALITY</div>
      <div class="form-quality-buttons">
        <button class="form-btn" data-quality="0.5">POOR (0.5x)</button>
        <button class="form-btn active" data-quality="1.0">OK (1.0x)</button>
        <button class="form-btn" data-quality="1.2">GOOD (1.2x)</button>
        <button class="form-btn" data-quality="1.5">PERFECT (1.5x)</button>
      </div>
      <div class="form-quality-value">Current: 1.0x • Standard routine</div>
    </div>
    
    <div style="background: #0a0a0a; border: 1px solid #333; padding: 1rem; margin-bottom: 1rem;">
      <div style="font-size: 0.85rem; font-weight: 700; margin-bottom: 0.75rem;">LOG ROUTINES</div>
      
      <div style="margin-bottom: 0.75rem;">
        <div style="font-size: 0.75rem; opacity: 0.7; margin-bottom: 0.5rem;">Morning Routine (5 steps):</div>
        <div style="font-size: 0.7rem; opacity: 0.6; margin-bottom: 0.5rem; line-height: 1.4;">
          ${skincareRoutines.morning.map(s => `• ${s.name}`).join('<br>')}
        </div>
        <button class="train-btn primary" id="logMorningBtn" style="width: 100%;">LOG MORNING ROUTINE</button>
      </div>
      
      <div>
        <div style="font-size: 0.75rem; opacity: 0.7; margin-bottom: 0.5rem;">Evening Routine (6 steps):</div>
        <div style="font-size: 0.7rem; opacity: 0.6; margin-bottom: 0.5rem; line-height: 1.4;">
          ${skincareRoutines.evening.map(s => `• ${s.name}`).join('<br>')}
        </div>
        <button class="train-btn primary" id="logEveningBtn" style="width: 100%;">LOG EVENING ROUTINE</button>
      </div>
    </div>
    
    <div class="panel-header">WEEKLY SKINCARE</div>
    <div style="background: #0a0a0a; border: 1px solid #333; padding: 1rem; margin-bottom: 1rem;">
      ${Object.entries(weeklyProgress).map(([routine, data]) => `
        <div style="margin-bottom: 0.75rem;">
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; margin-bottom: 0.25rem;">
            <div style="flex: 1;">
              <div style="font-size: 0.75rem; font-weight: 700;">${routine.toUpperCase().replace(/([A-Z])/g, ' $1').trim()}</div>
              <div style="font-size: 0.65rem; opacity: 0.6;">${data.actual}/${data.target}</div>
            </div>
            <button class="train-btn" data-weekly="${routine}" style="padding: 0.4rem 0.6rem; font-size: 0.65rem; min-width: 50px;">LOG</button>
          </div>
          <div class="stat-bar"><div class="stat-fill" style="width: ${Math.min(100, data.percentage)}%"></div></div>
        </div>
      `).join('')}
    </div>
    
    <div class="panel-header">BODY ROUTINE</div>
    <div style="background: #0a0a0a; border: 1px solid #333; padding: 1rem; margin-bottom: 1rem;">
      ${Object.entries(bodyProgress).map(([routine, data]) => `
        <div style="margin-bottom: 0.75rem;">
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; margin-bottom: 0.25rem;">
            <div style="flex: 1;">
              <div style="font-size: 0.75rem; font-weight: 700;">${routine.toUpperCase().replace(/([A-Z])/g, ' $1').trim()}</div>
              <div style="font-size: 0.65rem; opacity: 0.6;">${data.actual}/${data.target}</div>
            </div>
            <button class="train-btn" data-body="${routine}" style="padding: 0.4rem 0.6rem; font-size: 0.65rem; min-width: 50px;">LOG</button>
          </div>
          <div class="stat-bar"><div class="stat-fill" style="width: ${Math.min(100, data.percentage)}%"></div></div>
        </div>
      `).join('')}
    </div>
    
    <div class="panel-header">SKIN TYPE & CONCERNS</div>
    <div style="background: #0a0a0a; border: 1px solid #333; padding: 1rem; margin-bottom: 1rem;">
      <div style="margin-bottom: 0.75rem;">
        <label style="font-size: 0.75rem; opacity: 0.7; display: block; margin-bottom: 0.5rem;">Skin Type:</label>
        <select id="skinTypeSelect" class="meal-select">
          ${skinTypes.map(type => `
            <option value="${type}" ${systemData.skinType === type ? 'selected' : ''}>
              ${type.charAt(0).toUpperCase() + type.slice(1)}
            </option>
          `).join('')}
        </select>
      </div>
      
      <div>
        <label style="font-size: 0.75rem; opacity: 0.7; display: block; margin-bottom: 0.5rem;">Concerns (select all that apply):</label>
        ${skinConcerns.map(concern => `
          <label style="display: block; padding: 0.5rem; background: #000; border: 1px solid #222; margin-bottom: 0.25rem; cursor: pointer;">
            <input type="checkbox" value="${concern}" class="concern-checkbox" ${systemData.skinConcerns.includes(concern) ? 'checked' : ''} style="margin-right: 0.5rem;">
            <span style="font-size: 0.75rem;">${concern.charAt(0).toUpperCase() + concern.slice(1)}</span>
          </label>
        `).join('')}
      </div>
    </div>
    
    <div class="panel-header">SKINCARE HISTORY</div>
    <div id="skincareHistory" style="max-height: 400px; overflow-y: auto;">
      ${renderSkincareHistory()}
    </div>
  `;
}

function renderSkincareHistory() {
  if (systemData.skincareHistory.length === 0) {
    return '<div style="text-align: center; opacity: 0.5; padding: 1rem; font-size: 0.75rem;">No skincare history yet</div>';
  }
  
  return systemData.skincareHistory.slice(0, 20).map((entry, index) => `
    <div class="history-item">
      <div class="history-date">${entry.date}</div>
      <div class="history-title">${entry.routine.toUpperCase()} ROUTINE</div>
      <div class="history-details">Quality: ${entry.quality}x • EXP: +${entry.exp}</div>
      <button class="history-delete-btn" data-skincare-index="${index}">DELETE</button>
    </div>
  `).join('');
}

function attachSkincareHandlers() {
  // Help icon handlers
  document.querySelectorAll('.help-icon').forEach(btn => {
    btn.addEventListener('click', async () => {
      const topic = btn.dataset.help;
      const { showHelpModal } = await import('../utils/modal.js');
      const helpModule = await import('./modals/help.js');
      helpModule.showHelpModal(topic);
    });
  });
  
  // Quality buttons
  document.querySelectorAll('.form-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentSkincareQuality = parseFloat(btn.dataset.quality);
      document.querySelectorAll('.form-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      updateQualityDisplay();
    });
  });
  
  // Morning routine
  document.getElementById('logMorningBtn').addEventListener('click', () => {
    handleRoutineLog('morning');
  });
  
  // Evening routine
  document.getElementById('logEveningBtn').addEventListener('click', () => {
    handleRoutineLog('evening');
  });
  
  // Weekly routines
  document.querySelectorAll('[data-weekly]').forEach(btn => {
    btn.addEventListener('click', () => {
      const routine = btn.dataset.weekly;
      handleWeeklyRoutineLog(routine);
    });
  });
  
  // Body routines
  document.querySelectorAll('[data-body]').forEach(btn => {
    btn.addEventListener('click', () => {
      const routine = btn.dataset.body;
      handleBodyRoutineLog(routine);
    });
  });
  
  // Skin type
  document.getElementById('skinTypeSelect').addEventListener('change', (e) => {
    setSkinType(e.target.value);
    showNotification(`Skin type updated: ${e.target.value}`);
  });
  
  // Skin concerns
  document.querySelectorAll('.concern-checkbox').forEach(checkbox => {
    checkbox.addEventListener('change', () => {
      const selectedConcerns = Array.from(document.querySelectorAll('.concern-checkbox:checked'))
        .map(cb => cb.value);
      setSkinConcerns(selectedConcerns);
      showNotification(`Skin concerns updated`);
    });
  });
  
  // Delete skincare history entries
  document.querySelectorAll('[data-skincare-index]').forEach(btn => {
    btn.addEventListener('click', () => {
      const index = parseInt(btn.dataset.skincareIndex);
      const { deleteSkincareEntry } = require('../state/skincare.js');
      deleteSkincareEntry(index);
      showNotification('Skincare entry deleted');
      initializeSkincarePanel();
    });
  });
}

async function handleRoutineLog(routineType) {
  const exp = logSkincareRoutine(routineType, currentSkincareQuality);
  
  const bonus = Math.floor((currentSkincareQuality - 1.0) * 100);
  let message = `+${exp} AESTHETICS XP`;
  if (bonus !== 0) message += ` (${bonus >= 0 ? '+' : ''}${bonus}% quality)`;
  message += `: ${routineType.toUpperCase()} routine`;
  
  showNotification(message);
  
  // Check for combos
  const combo = await import('../state/skincare.js').then(m => m.checkSkincareCombos());
  if (combo.detected) {
    showNotification(`🔥 SKINCARE COMBO: ${combo.name} (+${combo.bonus} XP)`);
  }
  
  // Check for daily synergy
  const { checkDailySynergy } = await import('../state.js');
  const synergy = checkDailySynergy('skincare');
  if (synergy.detected) {
    showNotification('🌟 DAILY SYNERGY: All systems complete! +300 Total XP');
  }
  
  updateStatsDisplay();
  updateAttributesDisplay();
  initializeSkincarePanel();
}

function handleWeeklyRoutineLog(routine) {
  const exp = logWeeklyRoutine(routine);
  showNotification(`+${exp} AESTHETICS XP: ${routine.replace(/([A-Z])/g, ' $1').trim()}`);
  updateStatsDisplay();
  updateAttributesDisplay();
  initializeSkincarePanel();
}

function handleBodyRoutineLog(routine) {
  const exp = logBodyRoutine(routine);
  showNotification(`+${exp} AESTHETICS XP: ${routine.replace(/([A-Z])/g, ' $1').trim()}`);
  updateStatsDisplay();
  updateAttributesDisplay();
  initializeSkincarePanel();
}

function updateQualityDisplay() {
  const bonusPercent = Math.floor((currentSkincareQuality - 1.0) * 100);
  const qualityText = currentSkincareQuality === 0.5 ? 'Skipped/Poor' :
                      currentSkincareQuality === 1.0 ? 'Standard routine' :
                      currentSkincareQuality === 1.2 ? 'Full cleanse + moisturizer' :
                      'Full routine + treatments';
  document.querySelector('.form-quality-value').textContent = 
    `Current: ${currentSkincareQuality}x • ${qualityText}`;
}