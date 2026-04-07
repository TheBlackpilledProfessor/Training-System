// About: Core Systems & Progression

export function renderSystems() {
  return `
    <div class="about-block">
      <div class="about-header">STAT & ATTRIBUTE SYSTEMS</div>
      <div class="about-text">
        <strong>Four Primary Stats:</strong> Body, Mind, Stamina, Focus • Level-based progression (100 EXP base, +50% per level) • Ranked F→E→D→C→B→A→S
        <br><br>
        <strong>Physical Attributes (10):</strong>
        <br>• <strong>Strength (STR):</strong> From strength exercises, heavy lifts, progressions
        <br>• <strong>Endurance (END):</strong> From cardio, timed exercises, sustained effort
        <br>• <strong>Agility (AGI):</strong> From balance, dynamic movements, coordination work
        <br>• <strong>Flexibility (FLX):</strong> From mobility and stretching exercises
        <br>• <strong>Core Stability (COR):</strong> From all core and plank variations
        <br>• <strong>Pelvic Floor (PEL):</strong> From kegels, bridges, pelvic exercises
        <br>• <strong>Speed (SPD):</strong> From explosive movements, sprints, plyometrics
        <br>• <strong>Coordination (COO):</strong> From balance and complex movements
        <br>• <strong>Recovery Rate (REC):</strong> From rest day activities and recovery work
        <br>• <strong>Adaptation (ADP):</strong> Increases with all training for progressive overload
        <br><br>
        <strong>Nutrition Attributes (6):</strong>
        <br>• <strong>Hydration (HYD):</strong> From water intake tracking
        <br>• <strong>Protein (PRO):</strong> From high-protein meal logging
        <br>• <strong>Greens (GRN):</strong> From vegetable servings
        <br>• <strong>Calories (CAL):</strong> From calorie tracking consistency
        <br>• <strong>Control (CTL):</strong> From meal quality and discipline
        <br>• <strong>Meal Consistency (CNS):</strong> From regular meal timing
        <br><br>
        <strong>Skincare Attributes (6):</strong>
        <br>• <strong>Cleanse (CLN):</strong> From face washing consistency
        <br>• <strong>Moisturize (MST):</strong> From hydration and barrier support
        <br>• <strong>Protect (PRT):</strong> From sunscreen usage (SPF 50 daily)
        <br>• <strong>Treat (TRT):</strong> From serums, actives, treatments
        <br>• <strong>Sleep Quality (SLP-A):</strong> From rest impact on skin
        <br>• <strong>Skincare Consistency (CNS-S):</strong> From routine adherence
        <br><br>
        <strong>Attribute Ranks:</strong> Beginner (0-4) → Novice (5-9) → Intermediate (10-19) → Advanced (20-29) → Expert (30-49) → Master (50+)
      </div>
    </div>

    <div class="about-block">
      <div class="about-header">SKILL PROGRESSION SYSTEM</div>
      <div class="about-text">
        <strong>Individual Exercise Skills:</strong> Each of 60+ exercises has its own progression track with unlimited leveling
        <br>
        <strong>Skill Levels:</strong> Gain 1 level every 100 EXP (levels 1 to ∞)
        <br>
        <strong>Skill Ranks:</strong> Beginner (0-499) → Novice (500-999) → Intermediate (1000-1999) → Advanced (2000-2999) → Expert (3000-3999) → Master (4000-4999) → Legend (5000+)
        <br>
        <strong>Base EXP Calculation:</strong> Each exercise has a tier (Explosive/Strength/Endurance/Isometric/Mobility/Standard) with Intensity/Endurance/Power ratings (1-10). Base EXP = 10 × (Intensity ÷ 6). Higher intensity exercises give more EXP.
        <br>
        <strong>Form Quality Multiplier:</strong> Poor (0.8x) → Standard (1.0x) → Good (1.2x) → Perfect (1.5x). Select before each exercise. Perfect form gives +50% bonus EXP and tracks separately.
        <br>
        <strong>Total EXP Formula:</strong> Final EXP = Base EXP × Form Quality. Example: Explosive exercise (Intensity 9) with Perfect form = 15 base × 1.5 = 22.5 EXP per set.
        <br>
        <strong>Perfect Form Tracking:</strong> Track perfect form reps for each exercise (counts toward achievements)
        <br>
        <strong>Milestone Records:</strong> Max reps achieved, max duration held, perfect form count per exercise
        <br>
        <strong>Skill Tree:</strong> Click any skill in the tree to instantly load that exercise for training
      </div>
    </div>
  `;
}