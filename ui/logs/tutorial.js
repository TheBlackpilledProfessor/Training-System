// Tutorial Content

export function renderTutorial() {
  const tutorials = [
    { 
      title: '🎯 Getting Started', 
      content: 'Navigate to the MISSIONS tab to view your training interface. The <strong>Active Training</strong> section appears at the top beneath the search bar - this is your workout execution area. Below that is the <strong>Mission Library</strong> with 14 curated routines organized by category, plus 59 individual bodyweight exercises as standalone missions. Click any mission to load it into Active Training. Use the search bar to find exercises by name, and filters to sort by category/difficulty. Missions reset daily at midnight. Use the Manual Exercise dropdown at the bottom to train any single exercise directly.'
    },
    { 
      title: '📊 The Four Stats System', 
      content: '<strong>BODY, MIND, STAMINA, FOCUS</strong> are your core stats. They level up by gaining EXP from completing exercises. Each level requires progressively more EXP (base 100, +50% per level). Stats earn ranks: F (1-4), E (5-9), D (10-19), C (20-29), B (30-39), A (40-49), S (50+). All stats automatically gain EXP when you complete training.'
    },
    { 
      title: '💪 Auto-Incrementing Attributes', 
      content: '<strong>22 specialized attributes</strong> track your complete development across 3 pillars: <strong>Physical (10)</strong>: STR (Strength), END (Endurance), AGI (Agility), FLX (Flexibility), COR (Core Stability), PEL (Pelvic Floor), SPD (Speed), COO (Coordination), REC (Recovery Rate), ADP (Adaptation). <strong>Nutrition (6)</strong>: HYD (Hydration), PRO (Protein), GRN (Greens), CAL (Calories), CTL (Control), CNS (Meal Consistency). <strong>Skincare (6)</strong>: CLN (Cleanse), MST (Moisturize), PRT (Protect), TRT (Treat), SLP-A (Sleep Quality), CNS-S (Skincare Consistency). These automatically increase based on your training, nutrition logging, and skincare routines. Ranks: Beginner (0-4), Novice (5-9), Intermediate (10-19), Advanced (20-29), Expert (30-49), Master (50+). All exercises are joint-safe and optimized for long-term health.'
    },
    { 
      title: '🎓 Skill Progression System', 
      content: 'Each of the 60+ joint-safe bodyweight exercises is a separate skill with its own progression. Skills gain EXP when you perform them and level up every 100 EXP. Skills also have <strong>rank tiers</strong> based on total EXP: Beginner (0-499), Novice (500-999), Intermediate (1000-1999), Advanced (2000-2999), Expert (3000-3999), Master (4000-4999), Legend (5000+). Track your mastery journey for every movement across 13 training categories.'
    },
    { 
      title: '✨ Form Quality Multiplier', 
      content: 'Before each exercise, select your form quality from the control panel in Active Training: <strong>Poor (0.8x)</strong> gives 20% less EXP, <strong>Standard (1.0x)</strong> is normal, <strong>Good (1.2x)</strong> gives +20% bonus, <strong>Perfect (1.5x)</strong> gives +50% bonus EXP. Perfect form also increments a separate perfect form counter for each exercise and counts toward achievements. The current multiplier and bonus percentage are displayed below the form quality buttons and in the exercise info line. Use this to honestly assess your execution quality and maximize gains.'
    },
    { 
      title: '🎮 Training Interface Controls', 
      content: '<strong>START/PAUSE</strong> controls the timer for tracking how long you spend on each exercise. <strong>NEXT</strong> completes the current exercise (awards all EXP, logs to history with time spent) and moves to the next exercise in the mission. <strong>PREV</strong> goes back to the previous exercise without logging. <strong>COMPLETE SESSION</strong> completes the current exercise and finishes the entire workout. Important: Click NEXT or COMPLETE SESSION to log exercises to your history!'
    },
    { 
      title: '🔥 Exercise Tier System', 
      content: 'Exercises are classified into tiers based on their training focus: <strong>EXPLOSIVE</strong> (high power), <strong>STRENGTH</strong> (heavy resistance), <strong>ENDURANCE</strong> (cardio-focused), <strong>ISOMETRIC</strong> (static holds), <strong>MOBILITY</strong> (flexibility work), <strong>STANDARD</strong> (balanced). Each tier has Intensity, Endurance, and Power ratings that affect attribute gains.'
    },
    { 
      title: '🏆 Milestone Tracking', 
      content: 'The system tracks your <strong>personal records</strong> for each exercise: max reps achieved, longest duration held, and number of perfect form completions. New records trigger notifications and bonus EXP. View your milestones in the Skills tab to see your progress history.'
    },
    { 
      title: '⚡ Combo System', 
      content: 'Complete specific exercise combinations in the same session to unlock <strong>combo bonuses</strong>: Lower Body Dominance, Squat Mastery, Explosive Power, Core Control, Hip Mobility Flow. Combos award bonus stat EXP and can only trigger once per hour. Build strategic workout sequences to maximize gains.'
    },
    { 
      title: '📈 Weekly Volume Tracking', 
      content: 'Track sets completed per muscle group each week: Glutes, Quads, Hamstrings, Core, Cardio, Upper Body. Each group has a weekly target. The system auto-adjusts targets weekly based on performance: +5% if you exceed by 10%, -5% if you fall short by 20%. This creates progressive overload.'
    },
    { 
      title: '⚖️ Endurance vs Power Metrics', 
      content: 'Your training is analyzed for <strong>Endurance/Power balance</strong>. Cardio and long-duration exercises increase Endurance metric. Explosive and plyometric exercises increase Power metric. View your ratio in the Status panel to ensure balanced development or intentionally specialize.'
    },
    { 
      title: '🛡️ Recovery Score System', 
      content: 'Recovery Score (0-100) indicates training readiness. Factors: days since last workout (rest increases score), recent workout intensity (high intensity reduces score), Recovery attribute (higher = faster recovery). Below 40 = Rest Needed, 40-60 = Fatigued, 60-80 = Good, 80+ = Excellent.'
    },
    { 
      title: '📊 Performance Ratios', 
      content: 'Advanced metrics in the Status panel: <strong>Strength/Endurance Ratio</strong>, <strong>Power Index</strong> (STR+SPD+AGI avg), <strong>Mobility Index</strong> (FLX+AGI+COO avg), <strong>Core Stability</strong> (COR+PEL avg), <strong>Athletic Balance</strong> (STR+END+AGI+SPD avg), <strong>Recovery Efficiency</strong> (REC+ADP avg). Use these to identify training priorities.'
    },
    { 
      title: '🎯 Weak Point Analysis', 
      content: 'The system automatically calculates your average attribute level and identifies the <strong>3 most underdeveloped attributes</strong> (below 70% of your average). Focus training on these areas for balanced development. Weak points update dynamically as you train.'
    },
    { 
      title: '⏰ Daily Progress Tracking', 
      content: 'The MISSIONS tab displays a countdown timer showing time until daily reset at midnight. The week tracker shows current day (1-7) and workouts completed this week. All exercises can be repeated for additional training and skill progression.'
    },
    { 
      title: '📅 Weekly Progress Cycle', 
      content: 'Your training operates on a 7-day weekly cycle. Weekly volume resets every 7 days from your first workout date. Volume targets auto-adjust based on previous week performance. View days remaining and total workouts in the mission date header. Weekly stats help track consistency.'
    },
    { 
      title: '💾 Manual Exercise Training', 
      content: 'Use the dropdown menu at the bottom of the MISSIONS tab to select any of the 59 joint-safe bodyweight exercises for solo practice. Click LOAD to start training that exercise immediately. All exercises gain skill EXP, stat EXP, and attribute points. Perfect for targeting specific skills, addressing weak points from analytics, or creating fully custom workout sessions outside of the curated routines.'
    },
    { 
      title: '🏅 Challenge System', 
      content: 'Access via LOGS tab → Challenges. <strong>Timed Challenges</strong>: Max reps in set time (tracks records). <strong>Boss Trials</strong>: Multi-exercise gauntlets that unlock at attribute thresholds. <strong>Mobility Tests</strong>: Measure flexibility and mobility capacity. All challenges award bonus EXP.'
    },
    { 
      title: '🎖️ Achievement System', 
      content: 'Unlock 35+ achievements across categories: Beginner, Consistency, Volume, Mastery, Attributes, Stats, Challenges, Special. Achievements track milestones like workout count, streak length, skill ranks, attribute levels, and special feats. View progress in LOGS → Achievements.'
    },
    { 
      title: '📜 Training History', 
      content: 'Complete exercise log with date, exercise name, sets/reps, and time spent. History stores the last 100 entries. View average time per exercise in the history header. <strong>Click DELETE on any entry for instant removal (no confirmation)</strong>. Use CLEAR ALL HISTORY button to wipe all entries (requires confirmation). Access via LOGS → History tab.'
    },
    { 
      title: '💾 Data Management & Backup', 
      content: '<strong>Auto-Save</strong>: Progress saves automatically (debounced 300ms). <strong>Auto-Backup</strong>: Secondary backup with timestamp/checksum. <strong>Export</strong>: Download JSON backup. <strong>Import</strong>: Restore from backup file. <strong>Integrity Check</strong>: Checksum verification on load. Regular exports recommended for safety.'
    },
    { 
      title: '🔧 Performance Optimizations', 
      content: 'The system uses <strong>debounced saves</strong> (300ms delay), <strong>throttled renders</strong> (100-500ms), <strong>render caching</strong>, and <strong>minimal DOM updates</strong> for smooth performance. All data operations are optimized. System handles extensive training history efficiently without lag.'
    },
    { 
      title: '🌳 Skill Tree Navigation', 
      content: 'The Skills tab displays all 59 joint-safe night-friendly bodyweight exercises grouped by 13 categories. Each skill shows current level, EXP progress to next level, total EXP, current rank, and EXP to next rank. Click any skill to instantly load it into the Active Training area. Use the search bar to find exercises by name, and filters to sort by difficulty level. Categories include: Glute Training, Squat Variations, Lunges & Lower Body, Posterior Chain, Hip Accessory & Isolation, Mobility & Flexibility, Cardio & Conditioning, Balance & Core Control, Core Isolation, Anti-Rotation Core, Upper Body, and Stabilizer Training.'
    },
    { 
      title: '📱 Exercise Organization', 
      content: 'All 59 exercises are organized into 13 categories for easy navigation: Glute Training (3), Squat Variations (4), Lunges & Lower Body (6), Posterior Chain (1), Hip Accessory (7), Mobility & Flexibility (14), Cardio & Conditioning (3), Balance & Core Control (12), Core Isolation (4), Anti-Rotation Core (2), Upper Body (4), Stabilizer Training (2). All exercises are joint-safe night-friendly bodyweight movements with no high-stress positions, no equipment, and no loud impact - optimized for long-term health and perfect for apartment training at any hour.'
    },
    { 
      title: '⚙️ System Architecture', 
      content: 'Modular codebase with separated concerns: <strong>State Management</strong> (core, stats, skills, tracking, missions, challenges, backup), <strong>UI Components</strong> (panels, stats, skills, missions, training, logs), <strong>Utilities</strong> (notifications, modals). Clean imports/exports. Maintainable and extensible.'
    },
    { 
      title: '📈 Progressive Overload Principles', 
      content: '<strong>Exercise Progression Methods</strong>: The system includes 59 joint-safe bodyweight exercises with built-in progression paths. <strong>Tempo Control</strong>: Slow down reps (3-5 second eccentric) or add pauses at peak contraction for increased time under tension. <strong>Range of Motion</strong>: Progress from partial ROM to full ROM while maintaining joint safety. <strong>Unilateral Work</strong>: Single-leg/arm variations (e.g., Single-Leg Glute Bridges, Single-Leg Calf Raises) challenge stability and correct imbalances. <strong>Isometric Holds</strong>: Add pauses (Pause Squats) or pure holds (Wall Sits, Plank) to build strength at weak points. <strong>Example Progressions</strong>: Squat → Pause Squat → Cossack Squat → Wall Sit (longer durations) • Glute Bridge → Single-Leg Bridge → Frog Pumps • Push-Up → Diamond → Archer → Pike. All exercises are joint-safe and night-friendly with no high-stress positions or loud impact.'
    },
    { 
      title: '🎯 Maximizing Gains', 
      content: '<strong>Pro Tips</strong>: (1) Use Perfect form quality for max EXP. (2) Complete exercise combos for bonus XP. (3) Train consistently for streak achievements. (4) Target weak points for balanced development across all 3 pillars (Physical, Nutrition, Skincare). (5) Monitor recovery score to avoid overtraining. (6) Export backups weekly. (7) Track weekly volume to hit progressive overload targets. (8) Progress exercises systematically: master tempo control and pauses before advanced variations. (9) Prioritize unilateral work to fix imbalances. (10) Combine isometric holds with dynamic reps. (11) Log nutrition with Perfect quality for meals you prep yourself. (12) Track calories to maintain energy balance for your goals. (13) All 59 exercises are joint-safe and night-friendly—optimized for long-term health with no high-stress positions or loud movements.'
    }
  ];
  
  let html = '<div style="background: #0a0a0a; border: 1px solid #333; padding: 1rem; margin-bottom: 1rem; text-align: center; font-size: 0.85rem; opacity: 0.7;">Comprehensive guide to all system features and mechanics</div>';
  
  tutorials.forEach(tut => {
    html += `
      <div class="tutorial-item">
        <div class="tutorial-title">${tut.title}</div>
        <div class="tutorial-content">${tut.content}</div>
      </div>
    `;
  });
  
  return html;
}