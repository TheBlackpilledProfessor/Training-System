// Stats Module - Barrel Export
// Refactored into focused submodules for better maintainability

// removed: function getRank() {}
// removed: function getAttrRank() {}
// removed: function updateStatsDisplay() {}
// removed: function updateAttributesDisplay() {}
// removed: function initializeAttributeControls() {}
// removed: function updateWeeklyReview() {}
// removed: async function updateRecoveryDisplay() {}
// removed: async function updateRatiosDisplay() {}
// removed: async function updateWeakPointsDisplay() {}

export { updateStatsDisplay, updateAttributesDisplay } from './stats/core.js';
export { updateRecoveryDisplay, updateRatiosDisplay, updateWeakPointsDisplay } from './stats/analytics.js';
export { initializeAttributeControls, updateWeeklyReview } from './stats/controls.js';