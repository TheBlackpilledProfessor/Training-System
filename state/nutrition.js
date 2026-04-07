// Nutrition Tracking & Management

import { systemData, saveSystemData } from './core.js';
import { addStatExp, autoIncrementAttribute } from './stats.js';

export const meals = {
  breakfast: [
    { name: "Protein Oats", protein: 30, veggies: 0, calories: 450, category: "breakfast" },
    { name: "Greek Yogurt Bowl", protein: 25, veggies: 1, calories: 350, category: "breakfast" },
    { name: "Eggs + Avocado", protein: 20, veggies: 1, calories: 400, category: "breakfast" },
    { name: "Smoothie (Pre-made)", protein: 25, veggies: 2, calories: 380, category: "breakfast" },
    { name: "Overnight Oats", protein: 20, veggies: 0, calories: 420, category: "breakfast" }
  ],
  lunch: [
    { name: "Chicken + Rice Bowl", protein: 40, veggies: 2, calories: 550, category: "lunch" },
    { name: "Tuna Salad", protein: 35, veggies: 3, calories: 450, category: "lunch" },
    { name: "Lentil Soup", protein: 18, veggies: 2, calories: 380, category: "lunch" },
    { name: "Turkey Wrap", protein: 30, veggies: 2, calories: 480, category: "lunch" },
    { name: "Leftovers (Previous Dinner)", protein: 30, veggies: 2, calories: 500, category: "lunch" }
  ],
  dinner: [
    { name: "Grilled Fish + Veg", protein: 40, veggies: 3, calories: 520, category: "dinner" },
    { name: "Lean Beef + Sweet Potato", protein: 45, veggies: 2, calories: 600, category: "dinner" },
    { name: "Tofu Stir-fry", protein: 25, veggies: 4, calories: 480, category: "dinner" },
    { name: "Egg White Omelette", protein: 30, veggies: 2, calories: 350, category: "dinner" },
    { name: "Salad + Protein", protein: 35, veggies: 4, calories: 420, category: "dinner" }
  ],
  snacks: [
    { name: "Protein Shake", protein: 25, veggies: 0, calories: 250, category: "snack" },
    { name: "Apple + Peanut Butter", protein: 8, veggies: 1, calories: 200, category: "snack" },
    { name: "Cottage Cheese", protein: 15, veggies: 0, calories: 150, category: "snack" },
    { name: "Hard-boiled Eggs", protein: 12, veggies: 0, calories: 140, category: "snack" }
  ]
};

export function logMeal(mealType, meal, quality = 1.0) {
  const today = new Date().toDateString();
  
  if (systemData.lastMealDate !== today) {
    // Reset daily tracking
    systemData.dailyMeals = { breakfast: null, lunch: null, dinner: null, snacks: [] };
    systemData.waterIntake = 0;
    systemData.nutritionProgress = { protein: 0, water: 0, veggies: 0, meals: 0 };
    systemData.lastMealDate = today;
  }
  
  // Log meal
  if (mealType === 'snack') {
    systemData.dailyMeals.snacks.push(meal);
  } else {
    systemData.dailyMeals[mealType] = meal;
  }
  
  // Update progress
  systemData.nutritionProgress.protein += meal.protein;
  systemData.nutritionProgress.veggies += meal.veggies;
  systemData.nutritionProgress.calories += meal.calories || 0;
  systemData.nutritionProgress.meals += 1;
  
  // Update weekly nutrition
  systemData.weeklyNutrition.proteinSources += 1;
  systemData.weeklyNutrition.vegetables += meal.veggies;
  systemData.weeklyNutrition.calories += meal.calories || 0;
  if (meal.protein >= 20) systemData.weeklyNutrition.proteinSources += 1;
  
  // Add to history
  const entry = {
    date: new Date().toLocaleString(),
    meal: meal.name,
    type: mealType,
    quality: quality,
    protein: meal.protein,
    veggies: meal.veggies,
    calories: meal.calories || 0
  };
  systemData.nutritionHistory.unshift(entry);
  if (systemData.nutritionHistory.length > 100) {
    systemData.nutritionHistory = systemData.nutritionHistory.slice(0, 100);
  }
  
  // Calculate EXP
  const baseExp = 15;
  const totalExp = Math.floor(baseExp * quality);
  
  // Award EXP
  addStatExp('nutrition', totalExp);
  addStatExp('body', Math.floor(totalExp * 0.3));
  
  // Increment attributes
  autoIncrementAttribute('protein', meal.protein >= 20 ? 2 : 1);
  autoIncrementAttribute('greens', meal.veggies);
  autoIncrementAttribute('control', quality >= 1.2 ? 2 : 1);
  autoIncrementAttribute('mealConsistency', 1);
  autoIncrementAttribute('calories', meal.calories ? 1 : 0);
  
  // Check combos
  checkNutritionCombos();
  
  // Check daily synergy
  const { checkDailySynergy } = require('./tracking.js');
  checkDailySynergy('nutrition');
  
  saveSystemData();
  return totalExp;
}

export function logWater() {
  const today = new Date().toDateString();
  
  if (systemData.lastMealDate !== today) {
    systemData.waterIntake = 0;
    systemData.lastMealDate = today;
  }
  
  systemData.waterIntake += 1;
  systemData.nutritionProgress.water += 1;
  systemData.weeklyNutrition.waterGlasses += 1;
  
  autoIncrementAttribute('hydration', 1);
  
  // Small EXP for water
  if (systemData.waterIntake <= 8) {
    addStatExp('nutrition', 2);
  }
  
  saveSystemData();
}

export function checkNutritionCombos() {
  const today = new Date().toISOString().split('T')[0];
  
  // Clean Day: 3 Perfect meals + 8 waters
  const perfectMeals = systemData.nutritionHistory.filter(entry => 
    entry.date.includes(today) && entry.quality >= 1.4
  ).length;
  
  if (perfectMeals >= 3 && systemData.waterIntake >= 8) {
    const recentCombo = systemData.nutritionCombos.find(c => 
      c.name === 'Clean Day' && c.date.includes(today)
    );
    
    if (!recentCombo) {
      systemData.nutritionCombos.push({
        name: 'Clean Day',
        date: new Date().toISOString()
      });
      addStatExp('nutrition', 50);
      addStatExp('body', 25);
      saveSystemData();
      return { detected: true, name: 'Clean Day', bonus: 50 };
    }
  }
  
  // Protein Goal: Hit protein target
  if (systemData.nutritionProgress.protein >= systemData.nutritionTargets.protein) {
    const recentCombo = systemData.nutritionCombos.find(c => 
      c.name === 'Protein Goal' && c.date.includes(today)
    );
    
    if (!recentCombo) {
      systemData.nutritionCombos.push({
        name: 'Protein Goal',
        date: new Date().toISOString()
      });
      addStatExp('nutrition', 30);
      autoIncrementAttribute('protein', 3);
      saveSystemData();
      return { detected: true, name: 'Protein Goal', bonus: 30 };
    }
  }
  
  return { detected: false };
}

export function getNutritionProgress() {
  return {
    protein: {
      current: systemData.nutritionProgress.protein,
      target: systemData.nutritionTargets.protein,
      percentage: Math.floor((systemData.nutritionProgress.protein / systemData.nutritionTargets.protein) * 100)
    },
    water: {
      current: systemData.nutritionProgress.water,
      target: systemData.nutritionTargets.water,
      percentage: Math.floor((systemData.nutritionProgress.water / systemData.nutritionTargets.water) * 100)
    },
    veggies: {
      current: systemData.nutritionProgress.veggies,
      target: systemData.nutritionTargets.veggies,
      percentage: Math.floor((systemData.nutritionProgress.veggies / systemData.nutritionTargets.veggies) * 100)
    },
    calories: {
      current: systemData.nutritionProgress.calories || 0,
      target: systemData.nutritionTargets.calories || 2400,
      percentage: Math.floor(((systemData.nutritionProgress.calories || 0) / (systemData.nutritionTargets.calories || 2400)) * 100)
    },
    meals: {
      current: systemData.nutritionProgress.meals,
      target: systemData.nutritionTargets.meals,
      percentage: Math.floor((systemData.nutritionProgress.meals / systemData.nutritionTargets.meals) * 100)
    }
  };
}

export function getWeeklyNutritionProgress() {
  const progress = {};
  for (const category in systemData.weeklyNutrition) {
    const actual = systemData.weeklyNutrition[category];
    const target = systemData.weeklyNutritionTargets[category];
    progress[category] = {
      actual,
      target,
      percentage: Math.floor((actual / target) * 100)
    };
  }
  return progress;
}

export function setWaterIntake(amount) {
  const today = new Date().toDateString();
  
  if (systemData.lastMealDate !== today) {
    systemData.waterIntake = 0;
    systemData.lastMealDate = today;
  }
  
  systemData.waterIntake = Math.max(0, Math.min(8, amount));
  systemData.nutritionProgress.water = systemData.waterIntake;
  
  saveSystemData();
}

export function deleteNutritionEntry(index) {
  if (index >= 0 && index < systemData.nutritionHistory.length) {
    systemData.nutritionHistory.splice(index, 1);
    saveSystemData();
    return true;
  }
  return false;
}

export function resetDailyNutrition() {
  systemData.dailyMeals = { breakfast: null, lunch: null, dinner: null, snacks: [] };
  systemData.waterIntake = 0;
  systemData.nutritionProgress = { protein: 0, water: 0, veggies: 0, meals: 0, calories: 0 };
  saveSystemData();
}