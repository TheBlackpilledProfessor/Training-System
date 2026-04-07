import { custom } from '../../utils/modal.js';

export async function showWelcomeModal() {
  await custom(
    'WELCOME TO TRAINING SYSTEM v2.0',
    `
      <div style="font-size: 0.9rem; line-height: 1.6;">
        <div style="text-align: center; margin-bottom: 1.5rem;">
          <div style="font-size: 2rem; margin-bottom: 0.5rem;">💪</div>
          <div style="font-size: 1.1rem; font-weight: 700; margin-bottom: 0.5rem;">Your Physical Development Engine</div>
          <div style="font-size: 0.75rem; opacity: 0.6;">59 Joint-Safe Night-Friendly Exercises • 13 Categories • Real-Time Analytics</div>
        </div>
        
        <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem; margin-bottom: 1rem;">
          <div style="font-weight: 700; margin-bottom: 0.5rem;">🎯 Quick Start Guide</div>
          <div style="font-size: 0.85rem; opacity: 0.85;">
            <strong>1. Navigate to MISSIONS</strong> - Browse 59 exercises in 13 categories<br>
            <strong>2. Click an exercise</strong> - Loads into the Active Training area<br>
            <strong>3. Select Form Quality</strong> - Affects EXP multiplier (0.8x to 1.5x)<br>
            <strong>4. Press START</strong> - Begin training with the timer<br>
            <strong>5. Complete Exercise</strong> - Auto-updates stats, skills, and attributes
          </div>
        </div>
        
        <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem; margin-bottom: 1rem;">
          <div style="font-weight: 700; margin-bottom: 0.5rem;">📊 Progression Systems</div>
          <div style="font-size: 0.85rem; opacity: 0.85;">
            <strong>Stats</strong> - Body, Mind, Stamina, Focus level up with EXP<br>
            <strong>Attributes</strong> - 10 auto-incrementing physical traits<br>
            <strong>Skills</strong> - Each exercise has individual progression tracking<br>
            <strong>Achievements</strong> - 35+ unlockable milestones
          </div>
        </div>
        
        <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem;">
          <div style="font-weight: 700; margin-bottom: 0.5rem;">💡 Pro Tips</div>
          <div style="font-size: 0.85rem; opacity: 0.85;">
            • Use <strong>Perfect form quality</strong> for +50% bonus EXP<br>
            • Check <strong>LOGS → Tutorial</strong> for comprehensive guides<br>
            • Monitor <strong>Recovery Score</strong> to avoid overtraining<br>
            • Export backups weekly from the <strong>STATUS</strong> panel
          </div>
        </div>
        
        <div style="text-align: center; margin-top: 1.5rem; padding-top: 1rem; border-top: 1px solid #333; font-size: 0.75rem; opacity: 0.5;">
          Click anywhere in the interface to explore. Access help modals anytime via ℹ️ icons.
        </div>
      </div>
    `,
    [{ text: 'START TRAINING', value: true, primary: true }]
  );
}