// Stat Controls & Event Handlers

import { systemData } from '../../state.js';
import { showNotification } from '../../utils/notifications.js';
import { updateStatsDisplay, updateAttributesDisplay } from './core.js';
import { updateRecoveryDisplay, updateRatiosDisplay, updateWeakPointsDisplay } from './analytics.js';

export function updateWeeklyReview() {
  const review = document.querySelector('.weekly-review');
  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });
  
  review.innerHTML = `
    <div style="font-size: 0.85rem; margin-bottom: 0.5rem; opacity: 0.7;">Week Summary</div>
    <div style="font-size: 0.9rem; margin-bottom: 0.25rem;">Total Workouts: <strong>${systemData.totalWorkouts}</strong></div>
    <div style="font-size: 0.9rem; margin-bottom: 0.25rem;">Current Streak: <strong>${systemData.currentStreak} days</strong></div>
    <div style="font-size: 0.75rem; margin-bottom: 0.25rem; opacity: 0.6;">As of: ${dateStr}</div>
    <div style="font-size: 0.9rem;">Status: <strong>${systemData.currentStreak >= 7 ? 'Excellent' : 'Keep Going'}</strong></div>
  `;
}

export function initializeAttributeControls() {
  // Help icon handlers
  document.querySelectorAll('.help-icon').forEach(btn => {
    btn.addEventListener('click', async () => {
      const topic = btn.dataset.help;
      const { showHelpModal } = await import('../modals/help.js');
      showHelpModal(topic);
    });
  });
  
  // Reset all data
  document.getElementById('resetAllBtn').addEventListener('click', async () => {
    const { confirm } = await import('../../utils/modal.js');
    const confirmed = await confirm(
      'Are you sure you want to RESET ALL DATA? This will permanently delete all progress, stats, skills, history, and achievements. This action CANNOT be undone.\n\nConsider exporting a backup first.',
      '⚠️ RESET ALL DATA'
    );
    
    if (confirmed) {
      const doubleConfirm = await confirm(
        'FINAL WARNING: All data will be permanently lost. Are you absolutely sure?',
        '⚠️ FINAL CONFIRMATION'
      );
      
      if (doubleConfirm) {
        const { resetAllData } = await import('../../state/core.js');
        resetAllData();
        showNotification('✓ ALL DATA RESET - System restarting...');
        
        setTimeout(() => {
          location.reload();
        }, 1500);
      }
    }
  });
  
  // Backup controls
  document.getElementById('exportBtn').addEventListener('click', () => {
    import('../../state.js').then(({ exportBackup, getLastSaveTime }) => {
      exportBackup();
      const lastSave = getLastSaveTime();
      const saveTime = lastSave ? new Date(lastSave).toLocaleTimeString() : 'Unknown';
      showNotification(`✓ BACKUP EXPORTED (Last save: ${saveTime})`);
    });
  });

  document.getElementById('importBtn').addEventListener('click', () => {
    document.getElementById('importFile').click();
  });

  document.getElementById('importFile').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = async (event) => {
        try {
          const { getBackupPreview, importBackup } = await import('../../state.js');
          const { custom } = await import('../../utils/modal.js');
          
          // Get preview
          const previewResult = getBackupPreview(event.target.result);
          
          if (!previewResult.valid) {
            showNotification(`❌ ${previewResult.error}`);
            return;
          }
          
          const { preview } = previewResult;
          
          // Show preview and confirm
          const confirmed = await custom(
            'RESTORE BACKUP',
            `
              <div style="font-size: 0.85rem; line-height: 1.6;">
                <div style="margin-bottom: 1rem; padding: 0.75rem; background: #0a0a0a; border: 1px solid #444;">
                  <strong>Backup Information:</strong><br>
                  Exported: ${preview.exportDate}<br>
                  Version: ${preview.version}
                </div>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; margin-bottom: 1rem;">
                  <div style="text-align: center; padding: 0.5rem; background: #0a0a0a; border: 1px solid #333;">
                    <div style="font-size: 0.7rem; opacity: 0.6; margin-bottom: 0.25rem;">BACKUP DATA</div>
                  </div>
                  <div style="text-align: center; padding: 0.5rem; background: #0a0a0a; border: 1px solid #333;">
                    <div style="font-size: 0.7rem; opacity: 0.6; margin-bottom: 0.25rem;">CURRENT DATA</div>
                  </div>
                  
                  <div style="padding: 0.5rem; background: #0a0a0a; border: 1px solid #333;">
                    Avg Level: <strong>${preview.backup.avgLevel}</strong>
                  </div>
                  <div style="padding: 0.5rem; background: #0a0a0a; border: 1px solid #333;">
                    Avg Level: <strong>${preview.current.avgLevel}</strong>
                  </div>
                  
                  <div style="padding: 0.5rem; background: #0a0a0a; border: 1px solid #333;">
                    Max Attr: <strong>${preview.backup.maxAttribute}</strong>
                  </div>
                  <div style="padding: 0.5rem; background: #0a0a0a; border: 1px solid #333;">
                    Max Attr: <strong>${preview.current.maxAttribute}</strong>
                  </div>
                  
                  <div style="padding: 0.5rem; background: #0a0a0a; border: 1px solid #333;">
                    Workouts: <strong>${preview.backup.totalWorkouts}</strong>
                  </div>
                  <div style="padding: 0.5rem; background: #0a0a0a; border: 1px solid #333;">
                    Workouts: <strong>${preview.current.totalWorkouts}</strong>
                  </div>
                  
                  <div style="padding: 0.5rem; background: #0a0a0a; border: 1px solid #333;">
                    History: <strong>${preview.backup.historyEntries}</strong>
                  </div>
                  <div style="padding: 0.5rem; background: #0a0a0a; border: 1px solid #333;">
                    History: <strong>${preview.current.historyEntries}</strong>
                  </div>
                  
                  <div style="padding: 0.5rem; background: #0a0a0a; border: 1px solid #333;">
                    Skills: <strong>${preview.backup.skillsTracked}</strong>
                  </div>
                  <div style="padding: 0.5rem; background: #0a0a0a; border: 1px solid #333;">
                    Skills: <strong>${preview.current.skillsTracked}</strong>
                  </div>
                </div>
                
                <div style="padding: 0.75rem; background: #0a0a0a; border: 1px solid #ff4444; color: #ff4444; font-size: 0.75rem; text-align: center;">
                  ⚠️ WARNING: This will replace ALL current data
                </div>
              </div>
            `,
            [
              { text: 'CANCEL', value: false },
              { text: 'RESTORE', value: true, primary: true }
            ]
          );
          
          if (confirmed) {
            const result = importBackup(event.target.result);
            showNotification('✓ BACKUP RESTORED');
            updateStatsDisplay();
            updateAttributesDisplay();
            updateWeeklyReview();
            updateRecoveryDisplay();
            updateRatiosDisplay();
            updateWeakPointsDisplay();
            
            // Reload the page to ensure everything is fresh
            setTimeout(() => {
              location.reload();
            }, 1000);
          }
        } catch (error) {
          showNotification(`❌ ${error.message}`);
        }
      };
      reader.readAsText(file);
    }
    
    // Reset file input
    e.target.value = '';
  });
  
  // Initialize analytics displays
  updateRecoveryDisplay();
  updateRatiosDisplay();
  updateWeakPointsDisplay();
}