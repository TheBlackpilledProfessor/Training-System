// About: Technical Details

export function renderTechnical() {
  return `
    <div class="about-block">
      <div class="about-header">TUTORIAL SYSTEM</div>
      <div class="about-text">
        <strong>26 Comprehensive Guides covering:</strong>
        <br>• Getting Started & Mission Structure
        <br>• Stats, Attributes & Skill Systems
        <br>• Form Quality & Exercise Tiers
        <br>• Training Interface Controls
        <br>• Milestone Tracking & Combos
        <br>• Weekly Volume & Endurance/Power Balance
        <br>• Recovery Score & Performance Ratios
        <br>• Weak Point Analysis
        <br>• Daily/Weekly Mission Reset
        <br>• Manual Exercise Training
        <br>• Challenge System
        <br>• Achievement System
        <br>• Training History
        <br>• Data Management & Backup
        <br>• Performance Optimizations
        <br>• Skill Tree Navigation
        <br>• System Architecture
        <br>• Maximizing Gains (Pro Tips)
        <br><br>
        Each tutorial provides detailed explanations with examples, tips, and best practices for mastering the training system.
      </div>
    </div>

    <div class="about-block">
      <div class="about-header">TECHNICAL ARCHITECTURE</div>
      <div class="about-text">
        <strong>Modular Design:</strong> Separate modules for state (core, stats, skills, tracking, missions, challenges, backup), UI (panels, stats, skills, missions, training, logs), and utilities (voice, notifications)
        <br>
        <strong>State Management:</strong> Centralized state with barrel exports • Isolated concerns for maintainability
        <br>
        <strong>Performance:</strong> Debounced saves, throttled renders, event delegation, minimal reflows
        <br>
        <strong>Storage:</strong> localStorage with dual-save system, checksum verification, auto-backup recovery
        <br>
        <strong>Security:</strong> Data validation, checksum integrity, structure verification, sanitized inputs
      </div>
    </div>

    <div class="about-footer">
      System Version 2.0 • 59 Night-Friendly Bodyweight Exercises • 13 Categories • Real-Time Analytics • Auto-Progressive Overload • Individual Exercise Training • Manual Input System • Nutrition & Skincare Tracking
    </div>
  `;
}