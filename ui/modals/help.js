import { custom } from '../../utils/modal.js';

export async function showHelpModal(topic) {
  const helpTopics = {
    stats: {
      title: 'STATS SYSTEM',
      content: `
        <div style="font-size: 0.9rem; line-height: 1.6;">
          <div style="margin-bottom: 1rem;">
            <strong>Four core stats</strong> level up automatically as you train. All stats gain EXP when you complete exercises.
          </div>
          
          <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem; margin-bottom: 0.75rem;">
            <strong>BODY</strong> - Physical strength and conditioning • Gains from all strength/power exercises<br>
            <strong>MIND</strong> - Mental discipline and focus • Gains from all training sessions<br>
            <strong>STAMINA</strong> - Endurance and work capacity • Gains from cardio and timed exercises<br>
            <strong>FOCUS</strong> - Concentration and execution quality • Gains from all workouts
          </div>
          
          <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem; margin-bottom: 0.75rem;">
            <strong>How It Works:</strong><br>
            • Each level requires progressively more EXP (base 100, +50% per level)<br>
            • Stats level independently based on exercises performed<br>
            • No manual allocation needed - purely progression-based<br>
            • Higher levels unlock better performance ratios and analytics
          </div>
          
          <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem;">
            <strong>Stat Ranks:</strong><br>
            F (Lv 1-4) → E (Lv 5-9) → D (Lv 10-19) → C (Lv 20-29) → B (Lv 30-39) → A (Lv 40-49) → S (Lv 50+)
          </div>
        </div>
      `
    },
    attributes: {
      title: 'ATTRIBUTES SYSTEM',
      content: `
        <div style="font-size: 0.9rem; line-height: 1.6;">
          <div style="margin-bottom: 1rem;">
            <strong>10 specialized attributes</strong> that auto-increment based on the specific exercises you perform. Each of the 77+ exercises targets different attributes.
          </div>
          
          <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem; margin-bottom: 0.75rem;">
            <strong>STR (Strength)</strong> - Squats, bridges, hip thrusts, loaded movements<br>
            <strong>END (Endurance)</strong> - Cardio, high-rep sets, timed holds<br>
            <strong>AGI (Agility)</strong> - Balance work, dynamic movements, plyometrics<br>
            <strong>FLX (Flexibility)</strong> - Stretches, mobility flows, deep positions<br>
            <strong>COR (Core Stability)</strong> - Planks, core exercises, stabilization<br>
            <strong>PEL (Pelvic Floor)</strong> - Bridges, kegels, pelvic-specific work<br>
            <strong>SPD (Speed)</strong> - Jump squats, burpees, explosive movements<br>
            <strong>COO (Coordination)</strong> - Balance drills, complex movement patterns<br>
            <strong>REC (Recovery Rate)</strong> - Rest activities, mobility work, breathing<br>
            <strong>ADP (Adaptation)</strong> - Increases with all training for progressive overload
          </div>
          
          <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem; margin-bottom: 0.75rem;">
            <strong>Exercise Tier System:</strong><br>
            Each exercise has a tier (Explosive/Strength/Endurance/Isometric/Mobility/Standard) with Intensity/Endurance/Power ratings. Higher intensity = more attribute gains per set.
          </div>
          
          <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem;">
            <strong>Attribute Ranks:</strong><br>
            Beginner (0-4) → Novice (5-9) → Intermediate (10-19) → Advanced (20-29) → Expert (30-49) → Master (50+)
          </div>
        </div>
      `
    },
    skills: {
      title: 'SKILL SYSTEM',
      content: `
        <div style="font-size: 0.9rem; line-height: 1.6;">
          <div style="margin-bottom: 1rem;">
            Each of <strong>59 night-friendly bodyweight exercises</strong> is a separate skill with individual progression tracking. Every exercise levels independently.
          </div>
          
          <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem; margin-bottom: 0.75rem;">
            <strong>Skill Leveling:</strong><br>
            • Gain 1 skill level every 100 EXP (unlimited progression)<br>
            • Base EXP = 10 × (Exercise Intensity ÷ 6)<br>
            • Form Quality multiplies EXP: Poor (0.8x), Standard (1.0x), Good (1.2x), Perfect (1.5x)<br>
            • Perfect form gives +50% bonus and tracks separately
          </div>
          
          <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem; margin-bottom: 0.75rem;">
            <strong>Skill Tree Features:</strong><br>
            • Organized into 13 categories (Glute Training, Squats, Lunges, Core, etc.)<br>
            • Search and filter by difficulty (Beginner/Intermediate/Advanced/Expert)<br>
            • Click any skill to instantly load and train that exercise<br>
            • View EXP, level, rank, and attributes boosted per exercise<br>
            • Track personal records: max reps, max duration, perfect form count
          </div>
          
          <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem;">
            <strong>Skill Ranks (by Total EXP):</strong><br>
            Beginner (0-499) → Novice (500-999) → Intermediate (1000-1999) → Advanced (2000-2999) → Expert (3000-3999) → Master (4000-4999) → Legend (5000+)
          </div>
        </div>
      `
    },
    nutrition: {
      title: 'NUTRITION SYSTEM',
      content: `
        <div style="font-size: 0.9rem; line-height: 1.6;">
          <div style="margin-bottom: 1rem;">
            Track your daily nutrition to level up <strong>NUTRITION</strong> stat and 6 nutrition-specific attributes.
          </div>
          
          <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem; margin-bottom: 0.75rem;">
            <strong>Nutrition Attributes:</strong><br>
            • <strong>HYD (Hydration):</strong> Water intake consistency (target: 8 glasses/day)<br>
            • <strong>PRO (Protein):</strong> Protein tracking (target: 160g/day)<br>
            • <strong>GRN (Greens):</strong> Vegetable servings (target: 4+/day)<br>
            • <strong>CAL (Calories):</strong> Calorie tracking (target: 2400 kcal/day)<br>
            • <strong>CTL (Control):</strong> Meal quality and discipline<br>
            • <strong>CNS (Meal Consistency):</strong> Regular meal timing
          </div>
          
          <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem; margin-bottom: 0.75rem;">
            <strong>How It Works:</strong><br>
            • Select meals from pre-built options (breakfast, lunch, dinner, snacks)<br>
            • Each meal shows protein, veggies, and calories automatically<br>
            • Choose meal quality: Poor (0.5x), OK (1.0x), Good (1.2x), Perfect (1.5x)<br>
            • Log water throughout the day (up to 8 glasses)<br>
            • Track daily targets: 3 meals, 160g protein, 8 glasses water, 4 veggie servings, 2400 calories<br>
            • Weekly volume tracking for balanced nutrition
          </div>
          
          <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem; margin-bottom: 0.75rem;">
            <strong>Manual Entry:</strong><br>
            • Create custom meals with your own protein, veggies, and calorie values<br>
            • Perfect for tracking home-cooked meals or unique foods<br>
            • Manual water entry for bulk logging
          </div>
          
          <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem; margin-bottom: 0.75rem;">
            <strong>Nutrition Combos:</strong><br>
            • <strong>Clean Day:</strong> 3 Perfect meals + 8 glasses water (+50 XP)<br>
            • <strong>Protein Goal:</strong> Hit daily protein target (+30 XP)
          </div>
          
          <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem;">
            <strong>Pro Tips:</strong><br>
            • Use Perfect quality for meals you prepare yourself<br>
            • Log meals immediately after eating for accuracy<br>
            • Keep a water bottle visible as a reminder<br>
            • Meal prep on Sundays for weekly consistency<br>
            • Track calories to maintain energy balance for your goals
          </div>
        </div>
      `
    },
    skincare: {
      title: 'SKINCARE SYSTEM',
      content: `
        <div style="font-size: 0.9rem; line-height: 1.6;">
          <div style="margin-bottom: 1rem;">
            Track your skincare routine to level up <strong>AESTHETICS</strong> stat and 6 skincare-specific attributes.
          </div>
          
          <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem; margin-bottom: 0.75rem;">
            <strong>Skincare Attributes:</strong><br>
            • <strong>CLN (Cleanse):</strong> Face washing consistency<br>
            • <strong>MST (Moisturize):</strong> Hydration and barrier support<br>
            • <strong>PRT (Protect):</strong> Sunscreen usage (SPF 50 daily)<br>
            • <strong>TRT (Treat):</strong> Serums, actives, treatments<br>
            • <strong>SLP-A (Sleep Quality):</strong> Rest impact on skin<br>
            • <strong>CNS-S (Consistency):</strong> Routine adherence
          </div>
          
          <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem; margin-bottom: 0.75rem;">
            <strong>Daily Routines:</strong><br>
            <strong>Morning (5 steps):</strong> Cleanser → Vitamin C → Moisturizer → SPF 50 → Eye Cream<br>
            <strong>Evening (6 steps):</strong> Oil Cleanser → Water Cleanser → Exfoliant → Treatment → Moisturizer → Eye Cream
          </div>
          
          <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem; margin-bottom: 0.75rem;">
            <strong>Weekly & Body Routines:</strong><br>
            • Face Mask (1x/week)<br>
            • Lip Scrub (1x/week)<br>
            • Shower (daily)<br>
            • Body Lotion (daily)<br>
            • Exfoliate Body (2x/week)
          </div>
          
          <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem; margin-bottom: 0.75rem;">
            <strong>Skincare Combos:</strong><br>
            • <strong>Perfect Day:</strong> Perfect AM + Perfect PM routines (+30 XP)<br>
            • <strong>7-Day Streak:</strong> Complete both routines for 7 days (+50 XP)<br>
            • <strong>Sunscreen King:</strong> 30 days of SPF usage (+100 XP)
          </div>
          
          <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem;">
            <strong>Pro Tips:</strong><br>
            • Morning routine takes ~3 minutes, evening ~5 minutes<br>
            • SPF is non-negotiable (prevents aging)<br>
            • Consistency > expensive products<br>
            • Set reminders for AM/PM routines
          </div>
        </div>
      `
    },
    recovery: {
      title: 'RECOVERY & ANALYTICS',
      content: `
        <div style="font-size: 0.9rem; line-height: 1.6;">
          <div style="margin-bottom: 1rem;">
            <strong>Recovery Score (0-100)</strong> tracks your training readiness and auto-adjusts based on workout patterns.
          </div>
          
          <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem; margin-bottom: 0.75rem;">
            <strong>Calculation Factors:</strong><br>
            • Days since last workout (more rest = higher score)<br>
            • Recent workout intensity (last 10 sessions tracked)<br>
            • Recovery attribute value (higher REC = faster recovery)<br>
            • Auto-updates after each workout completion
          </div>
          
          <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem; margin-bottom: 0.75rem;">
            <strong>Additional Analytics:</strong><br>
            • <strong>E/P Ratio:</strong> Endurance vs Power training balance<br>
            • <strong>Performance Ratios:</strong> STR/END ratio, Power Index, Mobility Index, Core Stability<br>
            • <strong>Weak Point Analysis:</strong> Top 3 underdeveloped attributes (below 70% of your average)<br>
            • <strong>Weekly Volume:</strong> Sets per muscle group with auto-adjusting targets
          </div>
          
          <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem;">
            <strong>Recovery Status:</strong><br>
            <span style="color: #ff4444;">0-40: Rest Needed</span> • Take a recovery day<br>
            <span style="color: #ffaa44;">40-60: Fatigued</span> • Light training recommended<br>
            <span style="color: #88ff88;">60-80: Good</span> • Ready for training<br>
            <span style="color: #44ff44;">80-100: Excellent</span> • Peak performance state
          </div>
        </div>
      `
    },
    missions: {
      title: 'MISSIONS & TRAINING',
      content: `
        <div style="font-size: 0.9rem; line-height: 1.6;">
          <div style="margin-bottom: 1rem;">
            <strong>59 night-friendly bodyweight exercises</strong> available as individual training missions, organized into 13 categories.
          </div>
          
          <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem; margin-bottom: 0.75rem;">
            <strong>Mission Interface:</strong><br>
            • <strong>Active Training:</strong> Top section - execute workouts with timer, form quality selector, and exercise controls<br>
            • <strong>Search & Filters:</strong> Find exercises by name, category, or difficulty<br>
            • <strong>Exercise Library:</strong> All 59 exercises grouped by 13 categories<br>
            • <strong>Manual Training:</strong> Bottom dropdown to load any single exercise
          </div>
          
          <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem; margin-bottom: 0.75rem;">
            <strong>Training Controls:</strong><br>
            • Select Form Quality before each exercise (affects EXP multiplier)<br>
            • START/PAUSE timer to track exercise duration<br>
            • NEXT completes current exercise and logs it (awards EXP)<br>
            • COMPLETE SESSION finishes workout and updates all stats
          </div>
          
          <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem; margin-bottom: 0.75rem;">
            <strong>Daily/Weekly Systems:</strong><br>
            • Missions reset at midnight daily<br>
            • 7-day weekly cycle tracks volume and adjusts targets<br>
            • Completion markers clear daily but progress is permanent<br>
            • Missions can be repeated for additional training
          </div>
          
          <div style="background: #0a0a0a; border: 1px solid #444; padding: 1rem;">
            <strong>Progression Tips:</strong><br>
            • Use Perfect form quality for max EXP gains (+50% bonus)<br>
            • Complete exercise combos for bonus XP (Lower Body Dominance, Squat Mastery, etc.)<br>
            • Track your streak and weekly workout count<br>
            • All missions award stats, skills, and attribute gains
          </div>
        </div>
      `
    }
  };
  
  const help = helpTopics[topic] || helpTopics.stats;
  
  await custom(
    help.title,
    help.content,
    [{ text: 'GOT IT', value: true, primary: true }]
  );
}