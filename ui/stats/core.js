// Core Stat & Attribute Display Updates

import { systemData } from '../../state.js';

// Performance: Throttle UI updates
let updateThrottle = null;

function getRank(level) {
  if (level >= 50) return 'S';
  if (level >= 40) return 'A';
  if (level >= 30) return 'B';
  if (level >= 20) return 'C';
  if (level >= 10) return 'D';
  if (level >= 5) return 'E';
  return 'F';
}

function getAttrRank(value) {
  if (value >= 50) return 'MASTER';
  if (value >= 30) return 'EXPERT';
  if (value >= 20) return 'ADVANCED';
  if (value >= 10) return 'INTERMEDIATE';
  if (value >= 5) return 'NOVICE';
  return 'BEGINNER';
}

export function updateStatsDisplay() {
  // Performance: Throttle frequent updates
  if (updateThrottle) return;
  updateThrottle = setTimeout(() => { updateThrottle = null; }, 100);
  
  const stats = systemData.stats || {};
  const body = stats.body || { level: 1, exp: 0, expToNext: 100 };
  const mind = stats.mind || { level: 1, exp: 0, expToNext: 100 };
  const stamina = stats.stamina || { level: 1, exp: 0, expToNext: 100 };
  const focus = stats.focus || { level: 1, exp: 0, expToNext: 100 };
  const nutrition = stats.nutrition || { level: 1, exp: 0, expToNext: 100 };
  const aesthetics = stats.aesthetics || { level: 1, exp: 0, expToNext: 100 };
  
  const bodyProgress = (body.exp / body.expToNext) * 100;
  document.getElementById('bodyStat').style.width = `${bodyProgress}%`;
  document.getElementById('bodyValue').textContent = `LV ${body.level} [${getRank(body.level)}] ${body.exp}/${body.expToNext} EXP`;
  
  const mindProgress = (mind.exp / mind.expToNext) * 100;
  document.getElementById('mindStat').style.width = `${mindProgress}%`;
  document.getElementById('mindValue').textContent = `LV ${mind.level} [${getRank(mind.level)}] ${mind.exp}/${mind.expToNext} EXP`;
  
  const staminaProgress = (stamina.exp / stamina.expToNext) * 100;
  document.getElementById('staminaStat').style.width = `${staminaProgress}%`;
  document.getElementById('staminaValue').textContent = `LV ${stamina.level} [${getRank(stamina.level)}] ${stamina.exp}/${stamina.expToNext} EXP`;
  
  const focusProgress = (focus.exp / focus.expToNext) * 100;
  document.getElementById('focusStat').style.width = `${focusProgress}%`;
  document.getElementById('focusValue').textContent = `LV ${focus.level} [${getRank(focus.level)}] ${focus.exp}/${focus.expToNext} EXP`;
  
  const nutritionProgress = (nutrition.exp / nutrition.expToNext) * 100;
  document.getElementById('nutritionStat').style.width = `${nutritionProgress}%`;
  document.getElementById('nutritionValue').textContent = `LV ${nutrition.level} [${getRank(nutrition.level)}] ${nutrition.exp}/${nutrition.expToNext} EXP`;
  
  const aestheticsProgress = (aesthetics.exp / aesthetics.expToNext) * 100;
  document.getElementById('aestheticsStat').style.width = `${aestheticsProgress}%`;
  document.getElementById('aestheticsValue').textContent = `LV ${aesthetics.level} [${getRank(aesthetics.level)}] ${aesthetics.exp}/${aesthetics.expToNext} EXP`;
  
  // Update synergy display
  updateSynergyDisplay();
}

function updateSynergyDisplay() {
  const synergyEl = document.getElementById('dailySynergyDisplay');
  if (!synergyEl) return;
  
  import('../../state.js').then(({ getDailySynergyStatus, getSynergyStreak }) => {
    const status = getDailySynergyStatus();
    const streak = getSynergyStreak();
    
    synergyEl.innerHTML = `
      <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5rem; margin-bottom: 0.75rem;">
        <div style="text-align: center; padding: 0.5rem; background: ${status.training ? '#1a4d1a' : '#0a0a0a'}; border: 1px solid ${status.training ? '#2d8c2d' : '#333'};">
          <div style="font-size: 0.7rem; opacity: 0.6; margin-bottom: 0.25rem;">TRAINING</div>
          <div style="font-size: 1.2rem;">${status.training ? '✓' : '○'}</div>
        </div>
        <div style="text-align: center; padding: 0.5rem; background: ${status.nutrition ? '#1a4d1a' : '#0a0a0a'}; border: 1px solid ${status.nutrition ? '#2d8c2d' : '#333'};">
          <div style="font-size: 0.7rem; opacity: 0.6; margin-bottom: 0.25rem;">NUTRITION</div>
          <div style="font-size: 1.2rem;">${status.nutrition ? '✓' : '○'}</div>
        </div>
        <div style="text-align: center; padding: 0.5rem; background: ${status.skincare ? '#1a4d1a' : '#0a0a0a'}; border: 1px solid ${status.skincare ? '#2d8c2d' : '#333'};">
          <div style="font-size: 0.7rem; opacity: 0.6; margin-bottom: 0.25rem;">SKINCARE</div>
          <div style="font-size: 1.2rem;">${status.skincare ? '✓' : '○'}</div>
        </div>
      </div>
      ${status.training && status.nutrition && status.skincare ? `
        <div style="text-align: center; padding: 0.75rem; background: #1a4d1a; border: 1px solid #2d8c2d; font-weight: 700; margin-bottom: 0.5rem;">
          🌟 DAILY SYNERGY ACHIEVED (+300 XP)
        </div>
      ` : ''}
      <div style="text-align: center; font-size: 0.75rem; opacity: 0.6;">
        Synergy Streak: ${streak} days
      </div>
    `;
  });
}

export function updateAttributesDisplay() {
  document.getElementById('strengthValue').textContent = `${systemData.attributes.strength} [${getAttrRank(systemData.attributes.strength)}]`;
  document.getElementById('enduranceValue').textContent = `${systemData.attributes.endurance} [${getAttrRank(systemData.attributes.endurance)}]`;
  document.getElementById('agilityValue').textContent = `${systemData.attributes.agility} [${getAttrRank(systemData.attributes.agility)}]`;
  document.getElementById('flexibilityValue').textContent = `${systemData.attributes.flexibility} [${getAttrRank(systemData.attributes.flexibility)}]`;
  document.getElementById('coreValue').textContent = `${systemData.attributes.core} [${getAttrRank(systemData.attributes.core)}]`;
  document.getElementById('pelvicValue').textContent = `${systemData.attributes.pelvic} [${getAttrRank(systemData.attributes.pelvic)}]`;
  document.getElementById('speedValue').textContent = `${systemData.attributes.speed} [${getAttrRank(systemData.attributes.speed)}]`;
  document.getElementById('coordinationValue').textContent = `${systemData.attributes.coordination} [${getAttrRank(systemData.attributes.coordination)}]`;
  document.getElementById('recoveryValue').textContent = `${systemData.attributes.recovery} [${getAttrRank(systemData.attributes.recovery)}]`;
  document.getElementById('adaptationValue').textContent = `${systemData.attributes.adaptation} [${getAttrRank(systemData.attributes.adaptation)}]`;
  document.getElementById('hydrationValue').textContent = `${systemData.attributes.hydration} [${getAttrRank(systemData.attributes.hydration)}]`;
  document.getElementById('proteinValue').textContent = `${systemData.attributes.protein} [${getAttrRank(systemData.attributes.protein)}]`;
  document.getElementById('greensValue').textContent = `${systemData.attributes.greens} [${getAttrRank(systemData.attributes.greens)}]`;
  document.getElementById('caloriesValue').textContent = `${systemData.attributes.calories || 0} [${getAttrRank(systemData.attributes.calories || 0)}]`;
  document.getElementById('controlValue').textContent = `${systemData.attributes.control} [${getAttrRank(systemData.attributes.control)}]`;
  document.getElementById('mealConsistencyValue').textContent = `${systemData.attributes.mealConsistency} [${getAttrRank(systemData.attributes.mealConsistency)}]`;
  
  // Skincare attributes
  if (document.getElementById('cleanseValue')) {
    document.getElementById('cleanseValue').textContent = `${systemData.attributes.cleanse} [${getAttrRank(systemData.attributes.cleanse)}]`;
  }
  if (document.getElementById('moisturizeValue')) {
    document.getElementById('moisturizeValue').textContent = `${systemData.attributes.moisturize} [${getAttrRank(systemData.attributes.moisturize)}]`;
  }
  if (document.getElementById('protectValue')) {
    document.getElementById('protectValue').textContent = `${systemData.attributes.protect} [${getAttrRank(systemData.attributes.protect)}]`;
  }
  if (document.getElementById('treatValue')) {
    document.getElementById('treatValue').textContent = `${systemData.attributes.treat} [${getAttrRank(systemData.attributes.treat)}]`;
  }
  if (document.getElementById('sleepQualityValue')) {
    document.getElementById('sleepQualityValue').textContent = `${systemData.attributes.sleepQuality} [${getAttrRank(systemData.attributes.sleepQuality)}]`;
  }
  if (document.getElementById('skincareConsistencyValue')) {
    document.getElementById('skincareConsistencyValue').textContent = `${systemData.attributes.skincareConsistency} [${getAttrRank(systemData.attributes.skincareConsistency)}]`;
  }
}