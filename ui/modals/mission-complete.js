import { custom } from '../../utils/modal.js';
import { systemData } from '../../state.js';

export async function showMissionCompleteModal(missionName, exerciseCount, timeSpent) {
  const avgLevel = Math.floor(
    Object.values(systemData.stats).reduce((sum, stat) => sum + stat.level, 0) / 4
  );
  
  await custom(
    '✓ MISSION COMPLETE',
    `
      <div style="font-size: 0.9rem; line-height: 1.6;">
        <div style="text-align: center; margin-bottom: 1.5rem;">
          <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">✓</div>
          <div style="font-size: 1.2rem; font-weight: 700; margin-bottom: 0.25rem;">${missionName}</div>
          <div style="font-size: 0.75rem; opacity: 0.6;">${exerciseCount} exercises • ${Math.floor(timeSpent / 60)}m ${timeSpent % 60}s</div>
        </div>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin-bottom: 1rem;">
          <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem; text-align: center;">
            <div style="font-size: 0.7rem; opacity: 0.6; margin-bottom: 0.25rem;">TOTAL WORKOUTS</div>
            <div style="font-size: 1.3rem; font-weight: 700;">${systemData.totalWorkouts}</div>
          </div>
          <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem; text-align: center;">
            <div style="font-size: 0.7rem; opacity: 0.6; margin-bottom: 0.25rem;">CURRENT STREAK</div>
            <div style="font-size: 1.3rem; font-weight: 700;">${systemData.currentStreak} days</div>
          </div>
        </div>
        
        <div style="background: #0a0a0a; border: 1px solid #fff; padding: 1rem; margin-bottom: 1rem;">
          <div style="font-weight: 700; margin-bottom: 0.75rem; text-align: center;">STATS & ATTRIBUTES AUTO-UPDATED</div>
          <div style="font-size: 0.85rem; opacity: 0.85;">
            ✓ All 4 stats gained EXP<br>
            ✓ Relevant attributes increased<br>
            ✓ Exercise skills leveled up<br>
            ✓ Weekly volume tracked<br>
            ✓ Recovery score adjusted
          </div>
        </div>
        
        <div style="text-align: center; padding: 1rem; background: #0a0a0a; border: 1px solid #444;">
          <div style="font-size: 0.75rem; opacity: 0.6; margin-bottom: 0.25rem;">AVERAGE LEVEL</div>
          <div style="font-size: 1.5rem; font-weight: 700;">${avgLevel}</div>
        </div>
      </div>
    `,
    [{ text: 'CONTINUE TRAINING', value: true, primary: true }]
  );
}