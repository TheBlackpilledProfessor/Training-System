// About Section - Main Coordinator
// removed: massive renderAbout() function with all documentation sections inline

import { renderOverview } from './about/overview.js';
import { renderExercises } from './about/exercises.js';
import { renderSystems } from './about/systems.js';
import { renderAnalytics } from './about/analytics.js';
import { renderDataManagement } from './about/data.js';
import { renderTechnical } from './about/technical.js';
import { renderAscension } from './about/ascension.js';
import { renderWeeklyProtocol } from './about/weekly-protocol.js';
import { renderDailyChecklist } from './about/daily-checklist.js';
import { renderLevel100 } from './about/level-100.js';

export function renderAbout() {
  return `
    <div class="about-section">
      ${renderOverview()}
      ${renderDailyChecklist()}
      ${renderWeeklyProtocol()}
      ${renderLevel100()}
      ${renderAscension()}
      ${renderExercises()}
      ${renderSystems()}
      ${renderAnalytics()}
      ${renderDataManagement()}
      ${renderTechnical()}
    </div>
  `;
}