// History Log Rendering

import { systemData, deleteHistoryEntry, clearAllHistory, getOverallAverageTime, getAverageExerciseTime } from '../../state.js';
import { showNotification } from '../../utils/notifications.js';
import { confirm } from '../../utils/modal.js';

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export function renderHistory() {
  if (systemData.history.length === 0) {
    return '<div style="padding: 2rem; text-align: center; opacity: 0.5;">No training history yet. Complete your first workout to start tracking!</div>';
  }
  
  const avgTime = getOverallAverageTime();
  const totalEntries = systemData.history.length;
  const uniqueExercises = new Set(systemData.history.map(e => e.exercise)).size;
  const totalTimeSpent = systemData.history.reduce((sum, e) => sum + (e.timeSpent || 0), 0);
  
  let html = `
    <div style="background: #0a0a0a; border: 1px solid #333; padding: 1rem; margin-bottom: 1rem;">
      <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-bottom: 1rem;">
        <div style="text-align: center;">
          <div style="font-size: 0.7rem; opacity: 0.6; margin-bottom: 0.25rem;">TOTAL ENTRIES</div>
          <div style="font-size: 1.2rem; font-weight: 700;">${totalEntries}</div>
        </div>
        <div style="text-align: center;">
          <div style="font-size: 0.7rem; opacity: 0.6; margin-bottom: 0.25rem;">UNIQUE EXERCISES</div>
          <div style="font-size: 1.2rem; font-weight: 700;">${uniqueExercises}</div>
        </div>
      </div>
      <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem;">
        <div style="text-align: center;">
          <div style="font-size: 0.7rem; opacity: 0.6; margin-bottom: 0.25rem;">AVG TIME/EXERCISE</div>
          <div style="font-size: 1.2rem; font-weight: 700;">${avgTime ? formatTime(avgTime) : 'N/A'}</div>
        </div>
        <div style="text-align: center;">
          <div style="font-size: 0.7rem; opacity: 0.6; margin-bottom: 0.25rem;">TOTAL TIME TRAINED</div>
          <div style="font-size: 1.2rem; font-weight: 700;">${formatTime(totalTimeSpent)}</div>
        </div>
      </div>
    </div>
    <button class="data-btn" id="clearAllHistoryBtn" style="margin-bottom: 1rem; width: 100%;">CLEAR ALL HISTORY</button>
    <div style="font-size: 0.75rem; opacity: 0.5; margin-bottom: 0.75rem; text-align: center;">Showing last ${totalEntries} entries (max 100)</div>
  `;
  
  // Group entries by date
  const entriesByDate = {};
  systemData.history.forEach((entry, index) => {
    const dateOnly = entry.date.split(',')[0];
    if (!entriesByDate[dateOnly]) {
      entriesByDate[dateOnly] = [];
    }
    entriesByDate[dateOnly].push({ ...entry, index });
  });
  
  // Render grouped by date
  Object.entries(entriesByDate).forEach(([date, entries]) => {
    html += `<div style="font-size: 0.8rem; font-weight: 700; margin: 1.5rem 0 0.5rem 0; padding-bottom: 0.25rem; border-bottom: 1px solid #444;">${date} (${entries.length} exercises)</div>`;
    
    entries.forEach(entry => {
      const timeInfo = entry.timeSpent ? `${formatTime(entry.timeSpent)}` : '';
      const avgExTime = getAverageExerciseTime(entry.exercise);
      const timeComparison = avgExTime && entry.timeSpent ? 
        (entry.timeSpent < avgExTime ? '⚡ Faster' : entry.timeSpent > avgExTime ? '🐌 Slower' : '✓ Average') : '';
      const manualBadge = entry.manualInput ? '<span style="background: #fff; color: #000; padding: 0.15rem 0.4rem; font-size: 0.6rem; margin-left: 0.25rem; font-weight: 700;">MANUAL</span>' : '';
      
      html += `
        <div class="history-item">
          <div class="history-date">${entry.date.split(',')[1]?.trim() || entry.date}</div>
          <div class="history-title">${entry.exercise}${manualBadge}</div>
          <div class="history-details">${entry.details}</div>
          ${timeInfo ? `<div style="font-size: 0.7rem; opacity: 0.8; margin-top: 0.25rem; color: #fff;">⏱️ Time: ${timeInfo}${timeComparison ? ` • ${timeComparison}` : ''}</div>` : ''}
          <button class="history-delete-btn" data-index="${entry.index}">DELETE</button>
        </div>
      `;
    });
  });
  
  return html;
}

export function attachHistoryHandlers() {
  const clearBtn = document.getElementById('clearAllHistoryBtn');
  if (clearBtn) {
    clearBtn.addEventListener('click', async () => {
      const confirmed = await confirm('Are you sure you want to delete all history? This cannot be undone.', 'CLEAR ALL HISTORY');
      if (confirmed) {
        clearAllHistory();
        // Trigger re-render
        import('../logs.js').then(({ populateHistory }) => populateHistory());
        showNotification('All history cleared');
      }
    });
  }
  
  document.querySelectorAll('.history-delete-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const index = parseInt(btn.dataset.index);
      if (deleteHistoryEntry(index)) {
        // Trigger re-render
        import('../logs.js').then(({ populateHistory }) => populateHistory());
        showNotification('Entry deleted');
      }
    });
  });
}