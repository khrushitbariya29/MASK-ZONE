/**
 * Global Configuration for Face Mask Detection System
 */

export const CONFIG = {
  // Model URL: Points to local /model/ folder containing model.json, metadata.json, weights.bin
  MODEL_URL: '/model/',
  // Set true only after placing exported Teachable Machine files inside public/model/
  USE_CUSTOM_TM_MODEL: false,

  // Teacher / supervisor email visibility (Item 9 in Section 2: default must be false)
  SHOW_TEACHER_EMAIL: false,
  TEACHER_EMAIL: 'solankipriyank14@gmail.com', // Stored in config, hidden from default UI

  // Detection threshold settings
  DEFAULT_THRESHOLD: 0.75,
  MIN_THRESHOLD: 0.50,
  MAX_THRESHOLD: 0.95,
  THRESHOLD_STEP: 0.05,

  // Stability & smoothing parameters
  SMOOTHING_WINDOW_SIZE: 5,        // Rolling average of last 5 frames
  STATE_FLIP_CONSECUTIVE_FRAMES: 3, // Require 3 consecutive frames to switch state

  // Performance throttling
  INFERENCE_FPS: 15, // Run inference at ~15 FPS to conserve CPU/battery

  // Sound toggle default (never autoplay audio)
  DEFAULT_SOUND_ENABLED: false,

  // Sparkline history window in seconds
  STATS_HISTORY_SECONDS: 60,
};
