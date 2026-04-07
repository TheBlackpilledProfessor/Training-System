// Challenge & Trial System

import { systemData, saveSystemData } from './core.js';
import { addStatExp } from './stats.js';

export function recordChallenge(challengeId, reps) {
  if (!systemData.challengeRecords[challengeId] || reps > systemData.challengeRecords[challengeId]) {
    systemData.challengeRecords[challengeId] = reps;
    saveSystemData();
    return true;
  }
  saveSystemData();
  return false;
}

export function completeTrial(trialId) {
  if (!systemData.completedTrials.includes(trialId)) {
    systemData.completedTrials.push(trialId);
    addStatExp('body', 100);
    addStatExp('stamina', 100);
    addStatExp('mind', 50);
    saveSystemData();
    return true;
  }
  return false;
}

export function recordMobilityTest(testId, score) {
  if (!systemData.mobilityTestRecords[testId] || score > systemData.mobilityTestRecords[testId]) {
    systemData.mobilityTestRecords[testId] = score;
    saveSystemData();
    return true;
  }
  saveSystemData();
  return false;
}