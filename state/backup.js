// Data Import/Export

import { systemData, saveSystemData } from './core.js';

export function exportBackup() {
  // Generate descriptive filename with key stats
  const avgLevel = Math.floor(
    Object.values(systemData.stats).reduce((sum, stat) => sum + stat.level, 0) / 4
  );
  const maxAttr = Math.max(...Object.values(systemData.attributes));
  const date = new Date().toISOString().split('T')[0];
  const time = new Date().toTimeString().split(' ')[0].replace(/:/g, '-');
  
  const backup = {
    data: systemData,
    timestamp: new Date().toISOString(),
    version: '2.0',
    meta: {
      avgLevel,
      maxAttribute: maxAttr,
      totalWorkouts: systemData.totalWorkouts,
      currentStreak: systemData.currentStreak,
      exportDate: new Date().toLocaleString()
    }
  };
  
  const dataStr = JSON.stringify(backup, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `training-lv${avgLevel}-${systemData.totalWorkouts}w-${date}-${time}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

export function validateBackup(fileData) {
  try {
    const backup = JSON.parse(fileData);
    
    // Check required structure
    if (!backup.data || typeof backup.data !== 'object') {
      return { valid: false, error: 'Invalid backup structure: missing data object' };
    }
    
    // Check required fields
    const required = ['stats', 'attributes', 'history', 'skillExp'];
    for (const field of required) {
      if (!backup.data[field]) {
        return { valid: false, error: `Invalid backup: missing ${field}` };
      }
    }
    
    // Version check
    const backupVersion = backup.version || '1.0';
    if (backupVersion !== '2.0' && backupVersion !== '1.0') {
      return { valid: false, error: `Unsupported backup version: ${backupVersion}` };
    }
    
    return { 
      valid: true, 
      backup,
      meta: backup.meta || {
        avgLevel: 'N/A',
        maxAttribute: 'N/A',
        totalWorkouts: 'N/A',
        currentStreak: 'N/A',
        exportDate: 'Unknown'
      }
    };
  } catch (e) {
    return { valid: false, error: `Parse error: ${e.message}` };
  }
}

export function importBackup(fileData) {
  const validation = validateBackup(fileData);
  
  if (!validation.valid) {
    throw new Error(validation.error);
  }
  
  try {
    Object.assign(systemData, validation.backup.data);
    saveSystemData();
    return { success: true, meta: validation.meta };
  } catch (e) {
    throw new Error(`Import failed: ${e.message}`);
  }
}

export function getBackupPreview(fileData) {
  const validation = validateBackup(fileData);
  
  if (!validation.valid) {
    return { valid: false, error: validation.error };
  }
  
  const { backup, meta } = validation;
  const data = backup.data;
  
  // Calculate current stats for comparison
  const currentAvgLevel = Math.floor(
    Object.values(systemData.stats).reduce((sum, stat) => sum + stat.level, 0) / 4
  );
  const currentMaxAttr = Math.max(...Object.values(systemData.attributes));
  
  return {
    valid: true,
    preview: {
      exportDate: meta.exportDate,
      version: backup.version || '1.0',
      backup: {
        avgLevel: meta.avgLevel,
        maxAttribute: meta.maxAttribute,
        totalWorkouts: meta.totalWorkouts,
        currentStreak: meta.currentStreak,
        historyEntries: data.history?.length || 0,
        achievementsUnlocked: data.achievements?.length || 0,
        skillsTracked: Object.keys(data.skillExp || {}).length
      },
      current: {
        avgLevel: currentAvgLevel,
        maxAttribute: currentMaxAttr,
        totalWorkouts: systemData.totalWorkouts,
        currentStreak: systemData.currentStreak,
        historyEntries: systemData.history.length,
        achievementsUnlocked: systemData.achievements.length,
        skillsTracked: Object.keys(systemData.skillExp).length
      }
    }
  };
}