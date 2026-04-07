// Challenge System UI

import { systemData, recordChallenge, completeTrial, recordMobilityTest, addStatExp } from '../../state.js';
import { showNotification } from '../../utils/notifications.js';
import { confirm, prompt } from '../../utils/modal.js';

export const challenges = {
  timedChallenges: [
    { id: 'max_glute_bridges_2min', name: 'Max Glute Bridges in 2 Minutes', exercise: 'Glute Bridges (Kegel Bridge)', duration: 120, type: 'timed_max_reps' },
    { id: 'max_pushups_90s', name: 'Max Push-Ups in 90 Seconds', exercise: 'Push-Ups', duration: 90, type: 'timed_max_reps' },
    { id: 'max_squats_2min', name: 'Max Squats in 2 Minutes', exercise: 'Bodyweight Squats', duration: 120, type: 'timed_max_reps' },
    { id: 'max_mountain_climbers_60s', name: 'Max Mountain Climbers in 60 Seconds', exercise: 'Mountain Climbers', duration: 60, type: 'timed_max_reps' },
    { id: 'max_lunges_2min', name: 'Max Lunges in 2 Minutes', exercise: 'Lunges', duration: 120, type: 'timed_max_reps' },
  ],
  
  bossTrials: [
    { 
      id: 'lower_body_gauntlet', 
      name: 'Lower Body Gauntlet', 
      exercises: ['Pause Squats', 'Single-Leg Glute Bridges', 'Walking Lunges', 'Cossack Squats'],
      description: 'Complete max reps of each exercise back-to-back',
      type: 'boss_trial',
      unlockRequirement: { attribute: 'strength', value: 20 }
    },
    { 
      id: 'endurance_marathon', 
      name: 'Endurance Marathon', 
      exercises: ['Mountain Climbers', 'Bear Crawls', 'Crab Walks', 'Plank', 'Side Plank'],
      description: '1 minute each exercise, no rest',
      type: 'boss_trial',
      unlockRequirement: { attribute: 'endurance', value: 20 }
    },
    { 
      id: 'core_destroyer', 
      name: 'Core Destroyer', 
      exercises: ['Plank', 'Side Plank', 'Hollow Hold', 'V-Ups', 'Dead Bugs'],
      description: 'Max duration holds + max reps',
      type: 'boss_trial',
      unlockRequirement: { attribute: 'core', value: 15 }
    },
    { 
      id: 'control_mastery_test', 
      name: 'Control Mastery Test', 
      exercises: ['Archer Push-Ups', 'Pike Push-Ups', 'Single-Leg Balance Hold', 'Single-Arm Plank'],
      description: 'Test max control and max reps',
      type: 'boss_trial',
      unlockRequirement: { attribute: 'coordination', value: 15 }
    },
  ],
  
  mobilityTests: []
};

function checkUnlock(requirement) {
  const attrValue = systemData.attributes[requirement.attribute];
  return attrValue >= requirement.value;
}

export function renderChallenges() {
  const timedSection = challenges.timedChallenges.map(ch => {
    const record = systemData.challengeRecords?.[ch.id] || 0;
    return `
      <div class="challenge-item" data-challenge-id="${ch.id}">
        <div class="challenge-name">${ch.name}</div>
        <div class="challenge-record">Record: ${record} reps</div>
        <button class="challenge-start-btn" data-challenge-id="${ch.id}">START</button>
      </div>
    `;
  }).join('');
  
  const bossSection = challenges.bossTrials.map(trial => {
    const unlocked = checkUnlock(trial.unlockRequirement);
    const completed = systemData.completedTrials?.includes(trial.id);
    return `
      <div class="trial-item ${unlocked ? '' : 'locked'} ${completed ? 'completed' : ''}">
        <div class="trial-name">${unlocked ? '' : '🔒 '}${trial.name}</div>
        <div class="trial-desc">${trial.description}</div>
        ${unlocked ? `<button class="trial-start-btn" data-trial-id="${trial.id}">START TRIAL</button>` : 
                     `<div class="trial-unlock">Unlock: ${trial.unlockRequirement.attribute.toUpperCase()} ${trial.unlockRequirement.value}</div>`}
      </div>
    `;
  }).join('');
  
  const mobilitySection = '';
  
  return `
    <div class="challenges-section">
      <div class="challenge-category-header">⏱️ TIMED CHALLENGES</div>
      <div class="timed-challenges">${timedSection}</div>
      
      <div class="challenge-category-header">💪 BOSS TRIALS</div>
      <div class="boss-trials">${bossSection}</div>
    </div>
  `;
}

export function attachChallengeHandlers() {
  document.querySelectorAll('.challenge-start-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const challengeId = btn.dataset.challengeId;
      const challenge = challenges.timedChallenges.find(c => c.id === challengeId);
      startTimedChallenge(challenge);
    });
  });
  
  document.querySelectorAll('.trial-start-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const trialId = btn.dataset.trialId;
      const trial = challenges.bossTrials.find(t => t.id === trialId);
      startBossTrial(trial);
    });
  });
  
  document.querySelectorAll('.test-start-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const testId = btn.dataset.testId;
      const test = challenges.mobilityTests.find(t => t.id === testId);
      startMobilityTest(test);
    });
  });
}

async function startTimedChallenge(challenge) {
  const reps = await prompt(
    `Perform as many reps as possible in ${challenge.duration} seconds.\n\nAfter completing, enter your total reps:`,
    challenge.name
  );
  if (reps && !isNaN(reps)) {
    const isRecord = recordChallenge(challenge.id, parseInt(reps));
    if (isRecord) {
      showNotification(`🏆 NEW RECORD: ${reps} reps!`);
      addStatExp('body', 30);
      addStatExp('stamina', 30);
    } else {
      showNotification(`Challenge Complete: ${reps} reps`);
      addStatExp('body', 15);
      addStatExp('stamina', 15);
    }
    // Trigger re-render
    import('../logs.js').then(({ populateChallenges }) => populateChallenges());
  }
}

async function startBossTrial(trial) {
  const exerciseList = trial.exercises.map(ex => `• ${ex}`).join('\n');
  const confirmed = await confirm(
    `${trial.description}\n\nExercises:\n${exerciseList}\n\nReady to begin?`,
    trial.name
  );
  if (confirmed) {
    const result = await prompt('After completing all exercises, rate your performance (1-10):', 'PERFORMANCE RATING');
    if (result && !isNaN(result)) {
      const isFirst = completeTrial(trial.id);
      if (isFirst) {
        showNotification(`🔥 TRIAL COMPLETED: ${trial.name} (+150 XP)`);
      } else {
        showNotification(`Trial Completed: ${trial.name}`);
      }
      // Trigger re-render
      import('../logs.js').then(({ populateChallenges }) => populateChallenges());
    }
  }
}

async function startMobilityTest(test) {
  const score = await prompt(
    `Complete the test and enter your score/duration:\n(${test.targetDuration ? 'seconds held' : 'points scored'})`,
    test.name
  );
  if (score && !isNaN(score)) {
    const isRecord = recordMobilityTest(test.id, parseInt(score));
    if (isRecord) {
      showNotification(`🏆 NEW MOBILITY RECORD: ${score}!`);
      addStatExp('body', 20);
    } else {
      showNotification(`Mobility Test Complete: ${score}`);
      addStatExp('body', 10);
    }
    // Trigger re-render
    import('../logs.js').then(({ populateChallenges }) => populateChallenges());
  }
}