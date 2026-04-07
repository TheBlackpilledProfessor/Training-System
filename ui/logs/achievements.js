// Achievement Rendering

import { systemData } from '../../state.js';

export function renderAchievements() {
  // Get total skill EXP across all exercises
  const totalSkillExp = Object.values(systemData.skillExp).reduce((sum, exp) => sum + exp, 0);
  
  // Count master-level skills (5000+ EXP)
  const masterSkills = Object.values(systemData.skillExp).filter(exp => exp >= 5000).length;
  
  // Count expert-level skills (3000+ EXP)
  const expertSkills = Object.values(systemData.skillExp).filter(exp => exp >= 3000).length;
  
  // Get max attribute
  const maxAttribute = Math.max(...Object.values(systemData.attributes));
  
  // Get average stat level
  const avgStatLevel = Object.values(systemData.stats).reduce((sum, stat) => sum + stat.level, 0) / 4;
  
  const achievementsList = [
    // Beginner Achievements
    { title: 'First Steps', desc: 'Complete your first workout', unlocked: systemData.totalWorkouts > 0, category: 'BEGINNER' },
    { title: 'Getting Started', desc: 'Complete 5 workouts', unlocked: systemData.totalWorkouts >= 5, category: 'BEGINNER' },
    { title: 'First Skill', desc: 'Reach level 5 in any exercise skill', unlocked: totalSkillExp >= 500, category: 'BEGINNER' },
    
    // Consistency Achievements
    { title: 'Consistent', desc: 'Maintain a 3-day streak', unlocked: systemData.currentStreak >= 3, category: 'CONSISTENCY' },
    { title: 'Week Warrior', desc: 'Maintain a 7-day streak', unlocked: systemData.currentStreak >= 7, category: 'CONSISTENCY' },
    { title: 'Two Weeks Strong', desc: 'Maintain a 14-day streak', unlocked: systemData.currentStreak >= 14, category: 'CONSISTENCY' },
    { title: 'Month Champion', desc: 'Maintain a 30-day streak', unlocked: systemData.currentStreak >= 30, category: 'CONSISTENCY' },
    { title: 'Unstoppable', desc: 'Maintain a 60-day streak', unlocked: systemData.currentStreak >= 60, category: 'CONSISTENCY' },
    { title: 'Living Legend', desc: 'Maintain a 100-day streak', unlocked: systemData.currentStreak >= 100, category: 'CONSISTENCY' },
    
    // Volume Achievements
    { title: 'Getting Fit', desc: 'Complete 10 workouts', unlocked: systemData.totalWorkouts >= 10, category: 'VOLUME' },
    { title: 'Training Hard', desc: 'Complete 25 workouts', unlocked: systemData.totalWorkouts >= 25, category: 'VOLUME' },
    { title: 'Half Century', desc: 'Complete 50 workouts', unlocked: systemData.totalWorkouts >= 50, category: 'VOLUME' },
    { title: 'Century Club', desc: 'Complete 100 workouts', unlocked: systemData.totalWorkouts >= 100, category: 'VOLUME' },
    { title: 'Elite Trainer', desc: 'Complete 250 workouts', unlocked: systemData.totalWorkouts >= 250, category: 'VOLUME' },
    { title: 'Training Legend', desc: 'Complete 500 workouts', unlocked: systemData.totalWorkouts >= 500, category: 'VOLUME' },
    
    // Skill Mastery Achievements
    { title: 'Novice', desc: 'Reach Novice rank (500 EXP) in any skill', unlocked: totalSkillExp >= 500, category: 'MASTERY' },
    { title: 'Intermediate', desc: 'Reach Intermediate rank (1000 EXP) in any skill', unlocked: totalSkillExp >= 1000, category: 'MASTERY' },
    { title: 'Advanced', desc: 'Reach Advanced rank (2000 EXP) in any skill', unlocked: totalSkillExp >= 2000, category: 'MASTERY' },
    { title: 'Expert', desc: 'Reach Expert rank (3000 EXP) in any skill', unlocked: expertSkills > 0, category: 'MASTERY' },
    { title: 'Master', desc: 'Reach Master rank (4000 EXP) in any skill', unlocked: totalSkillExp >= 4000, category: 'MASTERY' },
    { title: 'Legend', desc: 'Reach Legend rank (5000 EXP) in any skill', unlocked: masterSkills > 0, category: 'MASTERY' },
    { title: 'Multi-Master', desc: 'Reach Master rank in 3 different skills', unlocked: masterSkills >= 3, category: 'MASTERY' },
    
    // Attribute Achievements
    { title: 'Attribute Initiate', desc: 'Reach 10 in any attribute', unlocked: maxAttribute >= 10, category: 'ATTRIBUTES' },
    { title: 'Attribute Adept', desc: 'Reach 20 in any attribute', unlocked: maxAttribute >= 20, category: 'ATTRIBUTES' },
    { title: 'Attribute Expert', desc: 'Reach 30 in any attribute', unlocked: maxAttribute >= 30, category: 'ATTRIBUTES' },
    { title: 'Attribute Master', desc: 'Reach 50 in any attribute', unlocked: maxAttribute >= 50, category: 'ATTRIBUTES' },
    
    // Stat Level Achievements
    { title: 'Leveling Up', desc: 'Reach level 10 in any stat', unlocked: avgStatLevel >= 10, category: 'STATS' },
    { title: 'Power Rising', desc: 'Reach level 20 in any stat', unlocked: avgStatLevel >= 20, category: 'STATS' },
    { title: 'Elite Status', desc: 'Reach level 30 in any stat', unlocked: avgStatLevel >= 30, category: 'STATS' },
    { title: 'Legendary Power', desc: 'Reach level 50 in any stat', unlocked: avgStatLevel >= 50, category: 'STATS' },
    
    // Challenge Achievements
    { title: 'First Challenge', desc: 'Complete your first timed challenge', unlocked: Object.keys(systemData.challengeRecords || {}).length > 0, category: 'CHALLENGES' },
    { title: 'Challenge Master', desc: 'Complete all 5 timed challenges', unlocked: Object.keys(systemData.challengeRecords || {}).length >= 5, category: 'CHALLENGES' },
    { title: 'Trial by Fire', desc: 'Complete your first boss trial', unlocked: (systemData.completedTrials || []).length > 0, category: 'CHALLENGES' },
    { title: 'Trial Champion', desc: 'Complete all boss trials', unlocked: (systemData.completedTrials || []).length >= 4, category: 'CHALLENGES' },
    
    // Special Achievements
    { title: 'Combo Master', desc: 'Trigger 10 exercise combos', unlocked: (systemData.comboHistory || []).length >= 10, category: 'SPECIAL' },
    { title: 'Perfect Form', desc: 'Complete 50 exercises with perfect form', unlocked: Object.values(systemData.exerciseMilestones || {}).reduce((sum, m) => sum + (m.perfectFormCount || 0), 0) >= 50, category: 'SPECIAL' },
    { title: 'Data Conscious', desc: 'Export your first backup', unlocked: systemData.totalWorkouts > 5, category: 'SPECIAL' },
    
    // Nutrition Achievements
    { title: 'First Bite', desc: 'Log your first meal', unlocked: (systemData.nutritionHistory || []).length > 0, category: 'NUTRITION' },
    { title: 'Hydration Station', desc: 'Hit water target for 7 days', unlocked: (systemData.nutritionHistory || []).filter(e => e.date && new Date(e.date) > new Date(Date.now() - 7*24*60*60*1000)).length >= 7, category: 'NUTRITION' },
    { title: 'Protein Monster', desc: 'Hit 160g+ protein for 7 days', unlocked: systemData.attributes.protein >= 15, category: 'NUTRITION' },
    { title: 'Clean Plate', desc: 'Complete 7-day perfect nutrition streak', unlocked: (systemData.nutritionCombos || []).filter(c => c.name === 'Clean Day').length >= 7, category: 'NUTRITION' },
    { title: 'Meal Prep Master', desc: 'Log 100 meals', unlocked: (systemData.nutritionHistory || []).length >= 100, category: 'NUTRITION' },
    
    // Skincare Achievements
    { title: 'Glow Initiate', desc: 'Complete first skincare routine', unlocked: (systemData.skincareHistory || []).length > 0, category: 'SKINCARE' },
    { title: 'SPF Warrior', desc: 'Use sunscreen for 30 days', unlocked: (systemData.skincareHistory || []).filter(e => e.routine === 'morning').length >= 30, category: 'SKINCARE' },
    { title: 'Glow Up', desc: 'Maintain 30-day skincare streak', unlocked: systemData.skincareStreak >= 30, category: 'SKINCARE' },
    { title: 'Self-Care King', desc: 'Perfect skincare for 7 days', unlocked: (systemData.skincareCombos || []).filter(c => c.name === 'Perfect Day').length >= 7, category: 'SKINCARE' },
    { title: 'Ageless', desc: 'Complete 100 skincare routines', unlocked: (systemData.skincareHistory || []).length >= 100, category: 'SKINCARE' },
    
    // Integration Achievements
    { title: 'Triple Crown', desc: 'Perfect training + nutrition + skincare for 7 days', unlocked: systemData.currentStreak >= 7 && systemData.attributes.mealConsistency >= 10 && systemData.attributes.skincareConsistency >= 10, category: 'INTEGRATION' },
    { title: 'Discipline', desc: 'Level 20 in all 6 stats', unlocked: Object.values(systemData.stats).every(s => s.level >= 20), category: 'INTEGRATION' },
    { title: 'Transformation', desc: 'Level 30 in all 6 stats', unlocked: Object.values(systemData.stats).every(s => s.level >= 30), category: 'INTEGRATION' }
  ];
  
  // Group by category
  const categories = ['BEGINNER', 'CONSISTENCY', 'VOLUME', 'MASTERY', 'ATTRIBUTES', 'STATS', 'CHALLENGES', 'SPECIAL', 'NUTRITION', 'SKINCARE', 'INTEGRATION'];
  
  let html = '<div class="achievements-summary" style="background: #0a0a0a; border: 1px solid #333; padding: 1rem; margin-bottom: 1rem; text-align: center;">';
  const unlockedCount = achievementsList.filter(a => a.unlocked).length;
  html += `<div style="font-size: 1.5rem; font-weight: 700; margin-bottom: 0.5rem;">${unlockedCount}/${achievementsList.length}</div>`;
  html += `<div style="font-size: 0.75rem; opacity: 0.6;">ACHIEVEMENTS UNLOCKED</div>`;
  html += '</div>';
  
  categories.forEach(cat => {
    const categoryAchievements = achievementsList.filter(a => a.category === cat);
    if (categoryAchievements.length > 0) {
      html += `<div class="achievement-category-header" style="font-size: 0.85rem; font-weight: 700; letter-spacing: 1px; margin: 1.5rem 0 0.75rem 0; padding-bottom: 0.5rem; border-bottom: 1px solid #444;">${cat}</div>`;
      categoryAchievements.forEach(ach => {
        html += `
          <div class="achievement-item ${ach.unlocked ? 'unlocked' : ''}">
            <div class="achievement-title">${ach.unlocked ? '✓' : '🔒'} ${ach.title}</div>
            <div class="achievement-desc">${ach.desc}</div>
          </div>
        `;
      });
    }
  });
  
  return html;
}

export async function checkAchievements() {
  const { showNotification } = await import('../../utils/notifications.js');
  const { showAchievementModal } = await import('../modals/achievement.js');
  
  if (systemData.totalWorkouts === 1 && !systemData.achievements.includes('first_steps')) {
    systemData.achievements.push('first_steps');
    showNotification('🏆 ACHIEVEMENT: First Steps');
    await showAchievementModal({
      title: 'First Steps',
      desc: 'Complete your first workout',
      category: 'BEGINNER',
      reward: '+10 Body XP'
    });
  }
  if (systemData.currentStreak === 7 && !systemData.achievements.includes('week_warrior')) {
    systemData.achievements.push('week_warrior');
    showNotification('🏆 ACHIEVEMENT: Week Warrior');
    await showAchievementModal({
      title: 'Week Warrior',
      desc: 'Maintain a 7-day streak',
      category: 'CONSISTENCY',
      reward: '+25 All Stats XP'
    });
  }
  if (systemData.currentStreak === 30 && !systemData.achievements.includes('month_champion')) {
    systemData.achievements.push('month_champion');
    showNotification('🏆 ACHIEVEMENT: Month Champion');
    await showAchievementModal({
      title: 'Month Champion',
      desc: 'Maintain a 30-day streak',
      category: 'CONSISTENCY',
      reward: '+50 All Stats XP'
    });
  }
  if (systemData.totalWorkouts === 100 && !systemData.achievements.includes('century_club')) {
    systemData.achievements.push('century_club');
    showNotification('🏆 ACHIEVEMENT: Century Club');
    await showAchievementModal({
      title: 'Century Club',
      desc: 'Complete 100 workouts',
      category: 'VOLUME',
      reward: '+100 Body XP'
    });
  }
}