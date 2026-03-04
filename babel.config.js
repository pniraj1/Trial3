// src/utils/settings.js
// Centralised settings — read/write AsyncStorage
// All screens import from here so there's one source of truth

import AsyncStorage from '@react-native-async-storage/async-storage';
import { PRESETS } from './compress';

// ── Keys ─────────────────────────────────────────────────────────────────────
const K = {
  PRESET:    'ss_default_preset',    // e.g. 'balanced'
  LOCATION:  'ss_location_on',       // 'true' | 'false'
  WATERMARK: 'ss_watermark_on',      // 'true' | 'false'
};

// ── Defaults ──────────────────────────────────────────────────────────────────
export const DEFAULT_SETTINGS = {
  defaultPresetId: 'balanced',
  locationOn:      true,
  watermarkOn:     false,
};

// ── Load all settings ─────────────────────────────────────────────────────────
export async function loadSettings() {
  try {
    const results = await AsyncStorage.multiGet([K.PRESET, K.LOCATION, K.WATERMARK]);
    const map = Object.fromEntries(results.map(([k, v]) => [k, v]));

    return {
      defaultPresetId: map[K.PRESET]    ?? DEFAULT_SETTINGS.defaultPresetId,
      locationOn:      map[K.LOCATION]  !== null ? map[K.LOCATION]  === 'true' : DEFAULT_SETTINGS.locationOn,
      watermarkOn:     map[K.WATERMARK] !== null ? map[K.WATERMARK] === 'true' : DEFAULT_SETTINGS.watermarkOn,
    };
  } catch (e) {
    console.warn('loadSettings error:', e);
    return { ...DEFAULT_SETTINGS };
  }
}

// ── Save individual settings ──────────────────────────────────────────────────
export async function saveDefaultPreset(presetId) {
  await AsyncStorage.setItem(K.PRESET, presetId);
}

export async function saveLocationOn(value) {
  await AsyncStorage.setItem(K.LOCATION, String(value));
}

export async function saveWatermarkOn(value) {
  await AsyncStorage.setItem(K.WATERMARK, String(value));
}

// ── Helper: get preset object from saved id ────────────────────────────────────
export function getPresetById(id) {
  return PRESETS.find(p => p.id === id) ?? PRESETS.find(p => p.default);
}
