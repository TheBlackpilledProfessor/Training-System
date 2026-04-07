import { custom } from '../../utils/modal.js';

export async function showAchievementModal(achievement) {
  await custom(
    '🏆 ACHIEVEMENT UNLOCKED',
    `
      <div style="text-align: center; font-size: 0.9rem; line-height: 1.6;">
        <div style="font-size: 3rem; margin-bottom: 1rem;">🏆</div>
        <div style="font-size: 1.3rem; font-weight: 700; margin-bottom: 0.5rem;">${achievement.title}</div>
        <div style="font-size: 0.85rem; opacity: 0.7; margin-bottom: 1.5rem;">${achievement.desc}</div>
        
        <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem; margin-bottom: 1rem;">
          <div style="font-size: 0.75rem; opacity: 0.6; margin-bottom: 0.25rem;">CATEGORY</div>
          <div style="font-weight: 700;">${achievement.category}</div>
        </div>
        
        ${achievement.reward ? `
          <div style="background: #0a0a0a; border: 1px solid #fff; padding: 1rem;">
            <div style="font-size: 0.75rem; opacity: 0.6; margin-bottom: 0.25rem;">REWARD</div>
            <div style="font-weight: 700;">${achievement.reward}</div>
          </div>
        ` : ''}
      </div>
    `,
    [{ text: 'CONTINUE', value: true, primary: true }]
  );
}