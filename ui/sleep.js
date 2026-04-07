// Sleep Tracking UI Component

import { systemData } from '../state.js';
import { logSleep, getSleepProgress, deleteSleepEntry } from '../state/sleep.js';
import { showNotification } from '../utils/notifications.js';
import { updateStatsDisplay, updateAttributesDisplay } from './stats.js';

export function initializeSleepPanel() {
  renderSleepInterface();
  attachSleepHandlers();
}

function renderSleepInterface() {
  const panel = document.getElementById('sleepPanel');
  const progress = getSleepProgress();
  
  panel.innerHTML = `
    <div class="panel-header">
      SLEEP TRACKING
      <button class="help-icon" data-help="sleep">ℹ️</button>
    </div>
    
    <div style="background: #0a0a0a; border: 1px solid #333; padding: 1rem; margin-bottom: 1.5rem;">
      <div style="font-size: 0.85rem; font-weight: 700; margin-bottom: 0.75rem;">7-DAY AVERAGES</div>
      
      <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1rem;">
        <div style="text-align: center;">
          <div style="font-size: 0.7rem; opacity: 0.6; margin-bottom: 0.25rem;">AVG DURATION</div>
          <div style="font-size: 1.3rem; font-weight: 700;">${progress.avgDuration}h</div>
        </div>
        <div style="text-align: center;">
          <div style="font-size: 0.7rem; opacity: 0.6; margin-bottom: 0.25rem;">AVG QUALITY</div>
          <div style="font-size: 1.3rem; font-weight: 700;">${progress.avgQuality}/5</div>
        </div>
        <div style="text-align: center;">
          <div style="font-size: 0.7rem; opacity: 0.6; margin-bottom: 0.25rem;">AVG SCORE</div>
          <div style="font-size: 1.3rem; font-weight: 700;">${progress.avgScore}/100</div>
        </div>
      </div>
      
      <div style="text-align: center; padding: 0.75rem; background: #000; border: 1px solid #444;">
        <div style="font-size: 0.7rem; opacity: 0.6; margin-bottom: 0.25rem;">CURRENT STREAK</div>
        <div style="font-size: 1.3rem; font-weight: 700;">${progress.streak} days</div>
      </div>
    </div>
    
    <div class="panel-header">LOG SLEEP</div>
    <div style="background: #0a0a0a; border: 1px solid #333; padding: 1rem; margin-bottom: 1rem;">
      <div style="margin-bottom: 0.75rem;">
        <label style="font-size: 0.75rem; opacity: 0.7; display: block; margin-bottom: 0.5rem;">Sleep Duration (hours):</label>
        <input type="number" id="sleepDuration" class="meal-select" min="0" max="24" step="0.5" placeholder="8.0" style="padding: 0.75rem;">
      </div>
      
      <div style="margin-bottom: 0.75rem;">
        <label style="font-size: 0.75rem; opacity: 0.7; display: block; margin-bottom: 0.5rem;">Sleep Quality:</label>
        <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 0.25rem;">
          <button class="form-btn" data-quality="1">1</button>
          <button class="form-btn" data-quality="2">2</button>
          <button class="form-btn" data-quality="3">3</button>
          <button class="form-btn active" data-quality="4">4</button>
          <button class="form-btn" data-quality="5">5</button>
        </div>
        <div style="font-size: 0.65rem; opacity: 0.6; margin-top: 0.5rem; text-align: center;">1 = Poor • 3 = Average • 5 = Excellent</div>
      </div>
      
      <div style="margin-bottom: 0.75rem;">
        <label style="font-size: 0.75rem; opacity: 0.7; display: block; margin-bottom: 0.5rem;">Bedtime (last night):</label>
        <input type="time" id="sleepBedtime" class="meal-select" style="padding: 0.75rem;">
      </div>
      
      <button class="train-btn primary" id="logSleepBtn" style="width: 100%;">LOG SLEEP</button>
    </div>
    
    <div class="panel-header">SLEEP HISTORY</div>
    <div id="sleepHistory" style="max-height: 400px; overflow-y: auto;">
      ${renderSleepHistory()}
    </div>
  `;
}

function renderSleepHistory() {
  if (systemData.sleepLog.length === 0) {
    return '<div style="text-align: center; opacity: 0.5; padding: 1rem; font-size: 0.75rem;">No sleep data yet</div>';
  }
  
  return systemData.sleepLog.slice(0, 20).map((entry, index) => {
    const date = new Date(entry.date).toLocaleDateString();
    const time = entry.bedtime ? new Date(entry.bedtime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'N/A';
    const qualityStars = '★'.repeat(entry.quality) + '☆'.repeat(5 - entry.quality);
    
    return `
      <div class="history-item">
        <div class="history-date">${date}</div>
        <div class="history-title">${entry.duration}h sleep • ${qualityStars}</div>
        <div class="history-details">Bedtime: ${time} • Score: ${entry.sleepScore}/100 • Consistency: ${entry.consistencyScore}x</div>
        <button class="history-delete-btn" data-sleep-index="${index}">DELETE</button>
      </div>
    `;
  }).join('');
}

let currentSleepQuality = 4;

function attachSleepHandlers() {
  // Help icon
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
      currentSleepQuality = parseInt(btn.dataset.quality);
      document.querySelectorAll('.form-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
  
  // Log sleep button
  document.getElementById('logSleepBtn').addEventListener('click', () => {
    const duration = parseFloat(document.getElementById('sleepDuration').value);
    const bedtime = document.getElementById('sleepBedtime').value;
    
    if (!duration || duration <= 0) {
      showNotification('Please enter sleep duration');
      return;
    }
    
    if (!bedtime) {
      showNotification('Please enter bedtime');
      return;
    }
    
    // Create full datetime for bedtime (yesterday's date + time)
    const now = new Date();
    const bedtimeDate = new Date(now);
    bedtimeDate.setDate(bedtimeDate.getDate() - 1); // Yesterday
    const [hours, minutes] = bedtime.split(':');
    bedtimeDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);
    
    const result = logSleep(duration, currentSleepQuality, bedtimeDate.toISOString());
    
    showNotification(`💤 Sleep logged: ${duration}h (${currentSleepQuality}/5) • +${result.exp} XP`);
    
    updateStatsDisplay();
    updateAttributesDisplay();
    
    // Update recovery display
    import('./stats.js').then(({ updateRecoveryDisplay }) => {
      updateRecoveryDisplay();
    });
    
    // Clear inputs
    document.getElementById('sleepDuration').value = '';
    document.getElementById('sleepBedtime').value = '';
    
    initializeSleepPanel();
  });
  
  // Delete sleep entries
  document.querySelectorAll('[data-sleep-index]').forEach(btn => {
    btn.addEventListener('click', () => {
      const index = parseInt(btn.dataset.sleepIndex);
      deleteSleepEntry(index);
      showNotification('Sleep entry deleted');
      initializeSleepPanel();
      
      // Update recovery display
      import('./stats.js').then(({ updateRecoveryDisplay }) => {
        updateRecoveryDisplay();
      });
    });
  });
}