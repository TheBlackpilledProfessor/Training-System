// Analytics Display Updates (Recovery, Ratios, Weak Points)

import { systemData } from '../../state.js';

export async function updateRecoveryDisplay() {
  const display = document.getElementById('recoveryDisplay');
  const score = systemData.recoveryScore || 100;
  
  let status = 'EXCELLENT';
  if (score < 40) status = 'POOR - REST NEEDED';
  else if (score < 60) status = 'FATIGUED';
  else if (score < 80) status = 'GOOD';
  
  // Add endurance/power ratio
  const { getEndurancePowerRatio, getVolumeProgress } = await import('../../state.js');
  const epRatio = getEndurancePowerRatio();
  const volumeProgress = getVolumeProgress();
  
  display.innerHTML = `
    <div class="recovery-score">${score}/100</div>
    <div class="recovery-status">${status}</div>
    <div class="ep-ratio">
      <div class="ep-label">Endurance: ${epRatio.endurance}%</div>
      <div class="ep-bar">
        <div class="ep-fill-e" style="width: ${epRatio.endurance}%"></div>
      </div>
      <div class="ep-label">Power: ${epRatio.power}%</div>
      <div class="ep-bar">
        <div class="ep-fill-p" style="width: ${epRatio.power}%"></div>
      </div>
    </div>
    <div style="font-size: 0.65rem; margin-top: 0.75rem; opacity: 0.6; text-align: center;">
      Weekly Volume Progress:<br>
      ${Object.entries(volumeProgress).map(([group, data]) => 
        `${group.toUpperCase()}: ${data.actual}/${data.target} (${data.percentage}%)`
      ).join(' • ')}
    </div>
  `;
}

export async function updateRatiosDisplay() {
  const display = document.getElementById('ratiosDisplay');
  const { getPerformanceRatios } = await import('../../state.js');
  const r = getPerformanceRatios();
    display.innerHTML = `
      <div class="ratio-row">
        <div class="ratio-label">Strength/Endurance Ratio</div>
        <div class="ratio-value">${r.strengthToEndurance}</div>
      </div>
      <div class="ratio-row">
        <div class="ratio-label">Power Index</div>
        <div class="ratio-value">${r.powerIndex}</div>
      </div>
      <div class="ratio-row">
        <div class="ratio-label">Mobility Index</div>
        <div class="ratio-value">${r.mobilityIndex}</div>
      </div>
      <div class="ratio-row">
        <div class="ratio-label">Core Stability</div>
        <div class="ratio-value">${r.coreStability}</div>
      </div>
      <div class="ratio-row">
        <div class="ratio-label">Athletic Balance</div>
        <div class="ratio-value">${r.athleticBalance}</div>
      </div>
      <div class="ratio-row">
        <div class="ratio-label">Recovery Efficiency</div>
        <div class="ratio-value">${r.recoveryEfficiency}</div>
      </div>
      <div class="ratio-row">
        <div class="ratio-label">Overall Power</div>
        <div class="ratio-value">${r.overallPower}</div>
      </div>
      <div class="ratio-row">
        <div class="ratio-label">Training Frequency</div>
        <div class="ratio-value">${r.trainingFrequency}/100</div>
      </div>
      <div class="ratio-row">
        <div class="ratio-label">Skill Development (Avg EXP)</div>
        <div class="ratio-value">${r.skillDevelopment}</div>
      </div>
      <div class="ratio-row">
        <div class="ratio-label">Consistency Score</div>
        <div class="ratio-value">${r.consistencyScore}/100</div>
      </div>
    `;
}

export async function updateWeakPointsDisplay() {
  const display = document.getElementById('weakPointsDisplay');
  const { getWeakPoints } = await import('../../state.js');
  const weakPoints = getWeakPoints();
    
    if (weakPoints.length === 0) {
      display.innerHTML = '<div style="text-align: center; opacity: 0.5; padding: 1rem;">All attributes well balanced across all 3 pillars!</div>';
      return;
    }
    
    // Group by category
    const byCategory = weakPoints.reduce((acc, wp) => {
      if (!acc[wp.category]) acc[wp.category] = [];
      acc[wp.category].push(wp);
      return acc;
    }, {});
    
    let html = '';
    for (const [category, points] of Object.entries(byCategory)) {
      html += `
        <div style="font-size: 0.7rem; font-weight: 700; opacity: 0.7; margin-top: ${html ? '1rem' : '0'}; margin-bottom: 0.5rem; letter-spacing: 1px;">
          ${category.toUpperCase()} WEAK POINTS
        </div>
      `;
      html += points.map(wp => `
        <div class="weak-point-row">
          <div class="weak-point-label">${wp.attribute}</div>
          <div class="weak-point-value">${wp.value} (-${wp.gap} from ${category.toLowerCase()} avg)</div>
        </div>
      `).join('');
    }
    
    html += `
      <div style="font-size: 0.7rem; margin-top: 0.75rem; opacity: 0.6; text-align: center;">
        Focus on these areas for balanced development across all 3 pillars
      </div>
    `;
    
    display.innerHTML = html;
}