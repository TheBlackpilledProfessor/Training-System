// About: Data Management & History

export function renderDataManagement() {
  return `
    <div class="about-block">
      <div class="about-header">DATA MANAGEMENT & SECURITY</div>
      <div class="about-text">
        <strong>Auto-Save:</strong> Debounced saves (300ms delay) reduce localStorage writes while ensuring data persistence
        <br>
        <strong>Auto-Backup:</strong> Secondary backup created with each save, includes timestamp and checksum for integrity
        <br>
        <strong>Data Integrity:</strong> Checksum verification on load, automatic fallback to backup if corruption detected
        <br><br>
        <strong>Enhanced Backup System:</strong>
        <br>• <strong>Smart Export:</strong> Filenames include avg level, workout count, date, and time (e.g., training-lv15-42w-2024-01-15-14-30-00.json)
        <br>• <strong>Import Preview:</strong> Before restoring, view comprehensive backup stats: avg level, max attribute, total workouts, current streak, history entries, achievements unlocked, skills tracked
        <br>• <strong>Comparison View:</strong> Side-by-side grid comparing backup data vs. current data before import (shows Avg Level, Max Attr, Workouts, History, Skills for both)
        <br>• <strong>Validation:</strong> Comprehensive backup file validation with detailed error messages (structure validation, required fields check, data type verification)
        <br>• <strong>Version Check:</strong> Supports v1.0 and v2.0 backups, ensures compatibility with current system version
        <br>• <strong>Metadata Tracking:</strong> Backups include export date, version, and key stats (avgLevel, maxAttribute, totalWorkouts, currentStreak) for easy identification
        <br>• <strong>Warning System:</strong> Red warning box alerts before overwriting current data with backup
        <br>• <strong>Auto-Reload:</strong> System automatically reloads page after restore to ensure all UI updates correctly
        <br><br>
        <strong>Data Sanitization:</strong> Input validation, structure verification, range checks on all numeric values
        <br>
        <strong>Performance Optimization:</strong> Throttled UI updates (100-500ms), render caching, minimal DOM manipulation for smooth UX
        <br>
        <strong>Storage Capacity:</strong> Efficiently manages data for 500+ workouts without performance degradation
      </div>
    </div>

    <div class="about-block">
      <div class="about-header">HISTORY & ACHIEVEMENT SYSTEMS</div>
      <div class="about-text">
        <strong>Exercise History:</strong> Comprehensive log of all completed exercises with timestamp, exercise name, sets/reps, time spent • Stores last 100 entries • Grouped by date for easy scanning • Shows time comparisons (faster/slower than average) • Individual exercise averages
        <br>
        <strong>History Analytics:</strong> Total entries tracked • Unique exercises performed • Average time per exercise • Total time trained • Individual exercise averages
        <br>
        <strong>History Management:</strong> Instant deletion - click DELETE on any entry for immediate removal (no confirmation required) • CLEAR ALL HISTORY button wipes all entries (requires confirmation) • Export to backup before clearing recommended
        <br><br>
        <strong>Achievement System (35+ Achievements):</strong>
        <br>• <strong>Beginner:</strong> First Steps, Getting Started, First Skill
        <br>• <strong>Consistency:</strong> 3-day, 7-day, 14-day, 30-day, 60-day, 100-day streaks
        <br>• <strong>Volume:</strong> 10, 25, 50, 100, 250, 500 total workouts
        <br>• <strong>Mastery:</strong> Novice, Intermediate, Advanced, Expert, Master, Legend ranks + Multi-Master
        <br>• <strong>Attributes:</strong> Reach 10, 20, 30, 50 in any attribute
        <br>• <strong>Stats:</strong> Reach level 10, 20, 30, 50 in any stat
        <br>• <strong>Challenges:</strong> Complete timed challenges and boss trials
        <br>• <strong>Special:</strong> Combo Master, Perfect Form, Data Conscious
        <br><br>
        <strong>Achievement Tracking:</strong> Visual progress counter (X/35 unlocked) • Organized by category • Locked achievements show requirements • Unlocked achievements highlighted • Automatic unlock notifications during training
      </div>
    </div>
  `;
}