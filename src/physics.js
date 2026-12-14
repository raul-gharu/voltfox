// All speeds are in pixels per frame at a fixed 60 FPS
export const PHYSICS = {
  ACCEL: 0.06,          // Ground acceleration when holding left/right
  DECEL: 0.5,           // Braking power when pushing against current direction
  FRICTION: 0.055,      // Natural slowdown when no direction is held
  TOP_SPEED: 6.5,       // Max speed reachable by running on flat ground
  MAX_SPEED: 14.0,      // Absolute speed cap (e.g. down steep slopes)
  SLOPE_FACTOR: 0.14    // Gravity pull along slopes
};

export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}
