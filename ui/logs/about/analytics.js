// About: Analytics & Tracking

export function renderAnalytics() {
  return `
    <div class="about-block">
      <div class="about-header">ADVANCED ANALYTICS</div>
      <div class="about-text">
        <strong>Recovery Score (0-100):</strong> Tracks training readiness based on days since last workout, recent workout intensity (last 10 sessions), and Recovery attribute. Score < 40 = Rest Needed • 40-60 = Fatigued • 60-80 = Good • 80-100 = Excellent. Updates automatically after each workout.
        <br>
        <strong>Performance Ratios:</strong> Strength/Endurance Ratio (STR÷END) • Power Index (avg of STR+SPD+AGI) • Mobility Index (avg of FLX+AGI+COO) • Core Stability (avg of COR+PEL) • Athletic Balance (avg of STR+END+AGI+SPD) • Recovery Efficiency (avg of REC+ADP) • Overall Power (avg of Body+Stamina levels) • Training Frequency (workouts per day × 10, max 100) • Skill Development (average EXP across all skills) • Consistency Score (current streak ÷ 30 days × 100, max 100)
        <br>
        <strong>Weak Point Analysis:</strong> Automatically calculates your average attribute value and identifies the 3 most underdeveloped attributes (those below 70% of your average). Displays their current value and gap to average. Updates in real-time as you train.
        <br>
        <strong>Exercise Tier System:</strong> All 175+ exercises classified into 6 tiers: <strong>EXPLOSIVE</strong> (jumps, plyometrics - high power), <strong>STRENGTH</strong> (weighted, pause, deficit variations - heavy resistance), <strong>ENDURANCE</strong> (cardio, timed work), <strong>ISOMETRIC</strong> (holds, planks), <strong>MOBILITY</strong> (stretches, flexibility), <strong>STANDARD</strong> (balanced training). Each tier has Intensity (1-10), Endurance (1-10), and Power (1-10) ratings that affect EXP gains and attribute increments.
        <br>
        <strong>Weekly Volume Tracking:</strong> Track sets completed per muscle group: Glutes, Quads, Hamstrings, Core, Cardio, Upper Body. Each has a weekly target (Glutes: 30, Quads: 30, Hamstrings: 20, Core: 25, Cardio: 20, Upper: 15). View progress percentage in Status panel.
        <br>
        <strong>Auto-Progressive Overload:</strong> Weekly volume targets auto-adjust every 7 days: +5% if you exceed target by 10% or more • -5% if you fall short by 20% or more • Ensures continuous progression and recovery balance.
        <br>
        <strong>Endurance/Power Metrics:</strong> Separate counters for endurance-focused training (cardio, 30s+ duration exercises) vs. power-focused training (jumps, explosive movements, plyometrics). View E/P ratio in Status panel to ensure balanced development or intentional specialization.
        <br>
        <strong>Combo Detection:</strong> Complete specific exercise sequences in same session for bonus XP: <strong>Lower Body Dominance</strong> (Glute Bridges + Hip Thrusts + Frog Pumps) • <strong>Squat Mastery</strong> (Bodyweight Squats + Pause Squats + Pistol Squats) • <strong>Core Control</strong> (Plank + Dead Bugs + Bird Dogs) • <strong>Hip Mobility Flow</strong> (Hip Circles + 90/90 Hip Stretch + Frog Stretch) • <strong>Quiet Cardio Flow</strong> (Mountain Climbers + Bear Crawls + Crab Walks). Each combo awards +25 Body EXP and can only trigger once per hour.
      </div>
    </div>

    <div class="about-block">
      <div class="about-header">CHALLENGE SYSTEM</div>
      <div class="about-text">
        <strong>Timed Challenges (5):</strong> Max reps in time limits • Track personal records
        <br>
        <strong>Boss Trials (4):</strong> Multi-exercise gauntlets • Unlock based on attribute thresholds • Lower Body Gauntlet (STR 20), Endurance Marathon (END 20), Core Destroyer (COR 15), Explosive Power Test (SPD 15)
        <br>
        <strong>Mobility Tests (3):</strong> Deep Squat Hold (120s), Hip Mobility Assessment, Active Hamstring Flexibility
      </div>
    </div>

    <div class="about-block">
      <div class="about-header">DAILY & WEEKLY TRACKING</div>
      <div class="about-text">
        <strong>Daily Mission Reset:</strong> Missions reset at midnight • Real-time countdown timer
        <br>
        <strong>Weekly Progress:</strong> 7-day cycle starting from first workout • Auto-adjusts volume targets based on performance
        <br>
        <strong>Streak Tracking:</strong> Current consecutive training days • Best streak achievement
        <br>
        <strong>Workout Intensity Tracking:</strong> Records intensity of last 10 workouts for recovery calculations
        <br>
        <strong>Auto-Progressive Overload:</strong> Weekly volume targets increase 5% if you exceed them by 10%, decrease 5% if you fall short by 20%
      </div>
    </div>
  `;
}