import { systemData, saveSystemData } from '../state.js';
import { meals, logMeal, logWater, getNutritionProgress, getWeeklyNutritionProgress } from '../state/nutrition.js';
import { showNotification } from '../utils/notifications.js';
import { updateStatsDisplay, updateAttributesDisplay } from './stats.js';

let currentNutritionQuality = 1.0;

export function initializeNutritionPanel() {
  renderNutritionInterface();
  attachNutritionHandlers();
}

function renderNutritionInterface() {
  const panel = document.getElementById('nutritionPanel');
  const progress = getNutritionProgress();
  const weeklyProgress = getWeeklyNutritionProgress();
  
  panel.innerHTML = `
    <div class="panel-header">
      NUTRITION TRACKING
      <button class="help-icon" data-help="nutrition">ℹ️</button>
    </div>
    
    <div style="background: #0a0a0a; border: 1px solid #333; padding: 1rem; margin-bottom: 1.5rem;">
      <div style="font-size: 0.85rem; font-weight: 700; margin-bottom: 0.75rem;">DAILY TARGETS</div>
      
      <div style="margin-bottom: 0.75rem;">
        <div style="display: flex; justify-content: space-between; font-size: 0.75rem; margin-bottom: 0.25rem;">
          <span>PROTEIN</span>
          <span>${progress.protein.current}g / ${progress.protein.target}g</span>
        </div>
        <div class="stat-bar"><div class="stat-fill" style="width: ${Math.min(100, progress.protein.percentage)}%"></div></div>
      </div>
      
      <div style="margin-bottom: 0.75rem;">
        <div style="display: flex; justify-content: space-between; font-size: 0.75rem; margin-bottom: 0.25rem;">
          <span>WATER</span>
          <span>${progress.water.current} / ${progress.water.target} glasses</span>
        </div>
        <div class="stat-bar"><div class="stat-fill" style="width: ${Math.min(100, progress.water.percentage)}%"></div></div>
      </div>
      
      <div style="margin-bottom: 0.75rem;">
        <div style="display: flex; justify-content: space-between; font-size: 0.75rem; margin-bottom: 0.25rem;">
          <span>VEGGIES</span>
          <span>${progress.veggies.current} / ${progress.veggies.target} servings</span>
        </div>
        <div class="stat-bar"><div class="stat-fill" style="width: ${Math.min(100, progress.veggies.percentage)}%"></div></div>
      </div>
      
      <div style="margin-bottom: 0.75rem;">
        <div style="display: flex; justify-content: space-between; font-size: 0.75rem; margin-bottom: 0.25rem;">
          <span>CALORIES</span>
          <span>${progress.calories.current} / ${progress.calories.target} kcal</span>
        </div>
        <div class="stat-bar"><div class="stat-fill" style="width: ${Math.min(100, progress.calories.percentage)}%"></div></div>
      </div>
      
      <div>
        <div style="display: flex; justify-content: space-between; font-size: 0.75rem; margin-bottom: 0.25rem;">
          <span>MEALS</span>
          <span>${progress.meals.current} / ${progress.meals.target}</span>
        </div>
        <div class="stat-bar"><div class="stat-fill" style="width: ${Math.min(100, progress.meals.percentage)}%"></div></div>
      </div>
    </div>
    
    <div class="panel-header">ACTIVE MEAL TRACKING</div>
    
    <div class="form-quality-control" style="margin-bottom: 1rem;">
      <div class="form-quality-label">MEAL QUALITY</div>
      <div class="form-quality-buttons">
        <button class="form-btn" data-quality="0.5">POOR (0.5x)</button>
        <button class="form-btn active" data-quality="1.0">OK (1.0x)</button>
        <button class="form-btn" data-quality="1.2">GOOD (1.2x)</button>
        <button class="form-btn" data-quality="1.5">PERFECT (1.5x)</button>
      </div>
      <div class="form-quality-value">Current: 1.0x • +0% EXP Bonus</div>
    </div>
    
    <div style="background: #0a0a0a; border: 1px solid #333; padding: 1rem; margin-bottom: 1rem;">
      <div style="font-size: 0.85rem; font-weight: 700; margin-bottom: 0.75rem;">LOG MEALS</div>
      
      <div style="margin-bottom: 0.75rem;">
        <label style="font-size: 0.75rem; opacity: 0.7; display: block; margin-bottom: 0.25rem;">Breakfast:</label>
        <select id="breakfastSelect" class="meal-select">
          <option value="">Select meal...</option>
          ${meals.breakfast.map((m, i) => `<option value="breakfast-${i}">${m.name} (${m.protein}g protein, ${m.veggies} veg, ${m.calories} cal)</option>`).join('')}
        </select>
      </div>
      
      <div style="margin-bottom: 0.75rem;">
        <label style="font-size: 0.75rem; opacity: 0.7; display: block; margin-bottom: 0.25rem;">Lunch:</label>
        <select id="lunchSelect" class="meal-select">
          <option value="">Select meal...</option>
          ${meals.lunch.map((m, i) => `<option value="lunch-${i}">${m.name} (${m.protein}g protein, ${m.veggies} veg, ${m.calories} cal)</option>`).join('')}
        </select>
      </div>
      
      <div style="margin-bottom: 0.75rem;">
        <label style="font-size: 0.75rem; opacity: 0.7; display: block; margin-bottom: 0.25rem;">Dinner:</label>
        <select id="dinnerSelect" class="meal-select">
          <option value="">Select meal...</option>
          ${meals.dinner.map((m, i) => `<option value="dinner-${i}">${m.name} (${m.protein}g protein, ${m.veggies} veg, ${m.calories} cal)</option>`).join('')}
        </select>
      </div>
      
      <div style="margin-bottom: 0.75rem;">
        <label style="font-size: 0.75rem; opacity: 0.7; display: block; margin-bottom: 0.25rem;">Snacks:</label>
        <select id="snackSelect" class="meal-select">
          <option value="">Add snack...</option>
          ${meals.snacks.map((m, i) => `<option value="snack-${i}">${m.name} (${m.protein}g protein, ${m.calories} cal)</option>`).join('')}
        </select>
      </div>
    </div>
    
    <div style="background: #0a0a0a; border: 1px solid #333; padding: 1rem; margin-bottom: 1rem;">
      <div style="font-size: 0.85rem; font-weight: 700; margin-bottom: 0.75rem;">HYDRATION</div>
      <div style="display: flex; gap: 0.25rem; margin-bottom: 0.5rem;">
        ${Array(8).fill(0).map((_, i) => `<div class="water-glass ${i < systemData.waterIntake ? 'filled' : ''}" data-index="${i}"></div>`).join('')}
      </div>
      <div style="display: flex; gap: 0.5rem; margin-bottom: 0.5rem;">
        <button class="train-btn primary" id="logWaterBtn" style="flex: 1;">LOG WATER (+1)</button>
        <button class="train-btn" id="manualWaterBtn" style="flex: 1;">MANUAL ENTRY</button>
      </div>
    </div>
    
    <div class="panel-header">MANUAL MEAL ENTRY</div>
    <div style="background: #0a0a0a; border: 1px solid #333; padding: 1rem; margin-bottom: 1rem;">
      <div style="margin-bottom: 0.75rem;">
        <label style="font-size: 0.75rem; opacity: 0.7; display: block; margin-bottom: 0.25rem;">Meal Type:</label>
        <select id="manualMealType" class="meal-select">
          <option value="breakfast">Breakfast</option>
          <option value="lunch">Lunch</option>
          <option value="dinner">Dinner</option>
          <option value="snack">Snack</option>
        </select>
      </div>
      <div style="margin-bottom: 0.75rem;">
        <label style="font-size: 0.75rem; opacity: 0.7; display: block; margin-bottom: 0.25rem;">Meal Name:</label>
        <input type="text" id="manualMealName" class="meal-select" placeholder="e.g., Chicken Salad" style="padding: 0.75rem;">
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 0.5rem; margin-bottom: 0.75rem;">
        <div>
          <label style="font-size: 0.75rem; opacity: 0.7; display: block; margin-bottom: 0.25rem;">Protein (g):</label>
          <input type="number" id="manualProtein" class="meal-select" min="0" max="200" placeholder="0" style="padding: 0.75rem;">
        </div>
        <div>
          <label style="font-size: 0.75rem; opacity: 0.7; display: block; margin-bottom: 0.25rem;">Veggies:</label>
          <input type="number" id="manualVeggies" class="meal-select" min="0" max="10" placeholder="0" style="padding: 0.75rem;">
        </div>
        <div>
          <label style="font-size: 0.75rem; opacity: 0.7; display: block; margin-bottom: 0.25rem;">Calories:</label>
          <input type="number" id="manualCalories" class="meal-select" min="0" max="2000" placeholder="0" style="padding: 0.75rem;">
        </div>
      </div>
      <button class="train-btn primary" id="logManualMealBtn" style="width: 100%;">LOG CUSTOM MEAL</button>
    </div>
    
    <div class="panel-header">TODAY'S MEALS</div>
    <div id="todaysMeals" style="background: #0a0a0a; border: 1px solid #333; padding: 1rem; margin-bottom: 1.5rem;">
      ${renderTodaysMeals()}
    </div>
    
    <div class="panel-header">WEEKLY NUTRITION VOLUME</div>
    <div style="background: #0a0a0a; border: 1px solid #333; padding: 1rem; margin-bottom: 1rem;">
      ${Object.entries(weeklyProgress).map(([category, data]) => `
        <div style="margin-bottom: 0.75rem;">
          <div style="display: flex; justify-content: space-between; font-size: 0.75rem; margin-bottom: 0.25rem;">
            <span>${category.toUpperCase()}</span>
            <span>${data.actual} / ${data.target} (${data.percentage}%)</span>
          </div>
          <div class="stat-bar"><div class="stat-fill" style="width: ${Math.min(100, data.percentage)}%"></div></div>
        </div>
      `).join('')}
    </div>
    
    <div class="panel-header">NUTRITION HISTORY</div>
    <div id="nutritionHistory" style="max-height: 400px; overflow-y: auto;">
      ${renderNutritionHistory()}
    </div>
  `;
}

function renderTodaysMeals() {
  const meals = systemData.dailyMeals;
  let html = '';
  
  if (meals.breakfast) {
    html += `<div style="padding: 0.5rem; border-bottom: 1px solid #222; font-size: 0.75rem;">
      <strong>Breakfast:</strong> ${meals.breakfast.name}
    </div>`;
  }
  
  if (meals.lunch) {
    html += `<div style="padding: 0.5rem; border-bottom: 1px solid #222; font-size: 0.75rem;">
      <strong>Lunch:</strong> ${meals.lunch.name}
    </div>`;
  }
  
  if (meals.dinner) {
    html += `<div style="padding: 0.5rem; border-bottom: 1px solid #222; font-size: 0.75rem;">
      <strong>Dinner:</strong> ${meals.dinner.name}
    </div>`;
  }
  
  if (meals.snacks.length > 0) {
    html += `<div style="padding: 0.5rem; font-size: 0.75rem;">
      <strong>Snacks:</strong> ${meals.snacks.map(s => s.name).join(', ')}
    </div>`;
  }
  
  if (!html) {
    html = '<div style="text-align: center; opacity: 0.5; padding: 1rem; font-size: 0.75rem;">No meals logged yet today</div>';
  }
  
  return html;
}

function renderNutritionHistory() {
  if (systemData.nutritionHistory.length === 0) {
    return '<div style="text-align: center; opacity: 0.5; padding: 1rem; font-size: 0.75rem;">No nutrition history yet</div>';
  }
  
  return systemData.nutritionHistory.slice(0, 20).map((entry, index) => `
    <div class="history-item">
      <div class="history-date">${entry.date}</div>
      <div class="history-title">${entry.meal} (${entry.type})</div>
      <div class="history-details">Quality: ${entry.quality}x • Protein: ${entry.protein}g • Veggies: ${entry.veggies} • Calories: ${entry.calories || 0} kcal</div>
      <button class="history-delete-btn" data-nutrition-index="${index}">DELETE</button>
    </div>
  `).join('');
}

function attachNutritionHandlers() {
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
      currentNutritionQuality = parseFloat(btn.dataset.quality);
      document.querySelectorAll('.form-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      updateQualityDisplay();
    });
  });
  
  // Meal selects
  ['breakfast', 'lunch', 'dinner', 'snack'].forEach(type => {
    const select = document.getElementById(`${type}Select`);
    select.addEventListener('change', (e) => {
      if (e.target.value) {
        const [mealType, index] = e.target.value.split('-');
        const meal = meals[mealType][parseInt(index)];
        handleMealLog(mealType, meal);
        e.target.value = '';
      }
    });
  });
  
  // Water logging
  document.getElementById('logWaterBtn').addEventListener('click', () => {
    if (systemData.waterIntake < 8) {
      logWater();
      showNotification('💧 Water logged (+2 NUTRITION XP)');
      updateStatsDisplay();
      updateAttributesDisplay();
      renderNutritionInterface();
      attachNutritionHandlers();
    } else {
      showNotification('Daily water target reached!');
    }
  });
  
  // Manual water entry
  document.getElementById('manualWaterBtn').addEventListener('click', async () => {
    const { prompt } = await import('../utils/modal.js');
    const glasses = await prompt('Enter number of water glasses (1-8):', 'MANUAL WATER ENTRY', systemData.waterIntake.toString());
    if (glasses !== null && !isNaN(glasses)) {
      const amount = Math.max(0, Math.min(8, parseInt(glasses)));
      const { setWaterIntake } = await import('../state/nutrition.js');
      setWaterIntake(amount);
      showNotification(`💧 Water set to ${amount} glasses`);
      updateStatsDisplay();
      updateAttributesDisplay();
      renderNutritionInterface();
      attachNutritionHandlers();
    }
  });
  
  // Manual meal entry
  document.getElementById('logManualMealBtn').addEventListener('click', () => {
    const mealType = document.getElementById('manualMealType').value;
    const mealName = document.getElementById('manualMealName').value.trim();
    const protein = parseInt(document.getElementById('manualProtein').value) || 0;
    const veggies = parseInt(document.getElementById('manualVeggies').value) || 0;
    const calories = parseInt(document.getElementById('manualCalories').value) || 0;
    
    if (!mealName) {
      showNotification('Please enter a meal name');
      return;
    }
    
    const customMeal = {
      name: mealName,
      protein: protein,
      veggies: veggies,
      calories: calories,
      category: mealType
    };
    
    handleMealLog(mealType, customMeal);
    
    // Clear inputs
    document.getElementById('manualMealName').value = '';
    document.getElementById('manualProtein').value = '';
    document.getElementById('manualVeggies').value = '';
    document.getElementById('manualCalories').value = '';
  });
  
  // Delete nutrition history entries
  document.querySelectorAll('[data-nutrition-index]').forEach(btn => {
    btn.addEventListener('click', () => {
      const index = parseInt(btn.dataset.nutritionIndex);
      const { deleteNutritionEntry } = require('../state/nutrition.js');
      deleteNutritionEntry(index);
      showNotification('Nutrition entry deleted');
      renderNutritionInterface();
      attachNutritionHandlers();
    });
  });
}

async function handleMealLog(mealType, meal) {
  const exp = logMeal(mealType, meal, currentNutritionQuality);
  
  const bonus = Math.floor((currentNutritionQuality - 1.0) * 100);
  let message = `+${exp} NUTRITION XP`;
  if (bonus !== 0) message += ` (${bonus >= 0 ? '+' : ''}${bonus}% quality)`;
  message += `: ${meal.name}`;
  
  showNotification(message);
  
  // Check for combos
  const combo = await import('../state/nutrition.js').then(m => m.checkNutritionCombos());
  if (combo.detected) {
    showNotification(`🔥 NUTRITION COMBO: ${combo.name} (+${combo.bonus} XP)`);
  }
  
  // Check for daily synergy
  const { checkDailySynergy } = await import('../state.js');
  const synergy = checkDailySynergy('nutrition');
  if (synergy.detected) {
    showNotification('🌟 DAILY SYNERGY: All systems complete! +300 Total XP');
  }
  
  updateStatsDisplay();
  updateAttributesDisplay();
  renderNutritionInterface();
  attachNutritionHandlers();
}

function updateQualityDisplay() {
  const bonusPercent = Math.floor((currentNutritionQuality - 1.0) * 100);
  document.querySelector('.form-quality-value').textContent = 
    `Current: ${currentNutritionQuality}x • ${bonusPercent >= 0 ? '+' : ''}${bonusPercent}% EXP Bonus`;
}