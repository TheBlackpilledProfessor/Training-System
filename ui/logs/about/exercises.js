// About: Exercise Library & Missions

export function renderExercises() {
  return `
    <div class="about-block">
      <div class="about-header">COMPLETE EXERCISE LIBRARY (59 NIGHT-FRIENDLY BODYWEIGHT MOVEMENTS)</div>
      <div class="about-text">
        <strong>Glute Training (3):</strong> Glute Bridges (Kegel Bridge), Single-Leg Glute Bridges, Frog Pumps
        <br>
        <strong>Squat Variations (4):</strong> Bodyweight, Cossack, Pause, Wall Sits
        <br>
        <strong>Lunges (6):</strong> Forward/Reverse/Walking/Curtsy/Lateral/Clock
        <br>
        <strong>Posterior Chain (1):</strong> Reverse Hyperextension
        <br>
        <strong>Hip Accessory (7):</strong> Clamshells, Fire Hydrants, Hip Abduction, Glute Kickbacks, Calf Raises
        <br>
        <strong>Mobility & Flexibility (14):</strong> Hip Circles, 90/90 Stretch, Frog Stretch, Deep Squat Hold
        <br>
        <strong>Cardio & Conditioning (3):</strong> Mountain Climbers, Bear Crawls, Crab Walks
        <br>
        <strong>Balance & Core Control (12):</strong> Single-Leg Balance (eyes open/closed), Bird Dogs, Dead Bugs, Plank variations (Standard, Pike, Single-Arm, Shoulder Taps), Side Plank with Leg Raise, Hollow Holds, Diamond Leg Raise
        <br>
        <strong>Core Isolation (4):</strong> L-Sit, Bicycle Crunches, Russian Twists, V-Ups
        <br>
        <strong>Anti-Rotation Core (2):</strong> Plank with Arm Reach, Plank with Hip Dips
        <br>
        <strong>Upper Body (4):</strong> Push-Ups (Standard, Diamond, Archer, Pike)
        <br>
        <strong>Stabilizer Training (2):</strong> Serratus Wall Slides, Ankle Circles
      </div>
    </div>

    <div class="about-block">
      <div class="about-header">TRAINING INTERFACE & EXERCISE LIBRARY</div>
      <div class="about-text">
        <strong>Mission Interface:</strong> Active Training section at top (exercise execution area with form quality selector, timer, controls) • Exercise Library below with search bar, category/difficulty filters, and all 76+ exercises organized into 13 categories
        <br><br>
        <strong>Training Approach:</strong> Select individual exercises to train specific skills, build custom workouts, or target weak points identified by the analytics system. All exercises gain skill EXP, stat EXP, and attribute points. Click any exercise in the library or skill tree to instantly load it into the Active Training area. Use search and filters to find exercises by name, category, or difficulty level.
        <br><br>
        <strong>Exercise Categories (13 total, 59 exercises):</strong>
        <br>• Glute Training (3) - Bridges, Frog Pumps
        <br>• Squat Variations (4) - Bodyweight, Cossack, Pause, Wall Sits
        <br>• Lunges & Lower Body (6) - Forward, Reverse, Walking, Curtsy
        <br>• Hip Accessory & Isolation (7) - Clamshells, Fire Hydrants, Kickbacks
        <br>• Mobility & Flexibility (14) - Hip mobility, hamstring stretches
        <br>• Cardio & Conditioning (3) - Mountain Climbers, Bear Crawls, Crab Walks
        <br>• Balance & Core Control (12) - Planks, Bird Dogs, Dead Bugs
        <br>• Core Isolation (4) - L-Sit, Bicycle Crunches, V-Ups
        <br>• Upper Body (4) - Push-Up variations (Standard, Diamond, Archer, Pike)
        <br>• Plus: Posterior Chain, Anti-Rotation Core, Stabilizers
      </div>
    </div>
  `;
}