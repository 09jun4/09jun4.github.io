// Vehicle data model. Everything here is plain data (SI units unless noted):
// the physics reads it, the renderer never needs it except for dimensions.
// A spec is the car as built; a Setup is what the player adjusts (Phase 3 UI).

export type Category = 'gt' | 'drag' | 'street';
export type DriveLayout = 'RWD' | 'FWD' | 'AWD';

export interface DiffSpec {
  type: 'open' | 'lsd' | 'spool';
  preload: number; // Nm locking torque with no input torque
  accelLock: number; // extra locking torque per Nm of input torque (on power), 0..1
  decelLock: number; // same, off power (engine braking)
}

export interface TurboSpec {
  maxBoost: number; // bar (gauge) at the wastegate
  minRpm: number; // below this the exhaust can't spin the turbo
  fullRpm: number; // rpm from which full boost is reachable
  spoolTime: number; // s, time constant of boost build-up (bigger turbo = slower)
  boostGain: number; // torque multiplier per bar of boost
}

export interface SuperchargerSpec {
  kind: 'roots' | 'centrifugal';
  maxBoost: number; // bar at max rpm (centrifugal) or from ~2500 rpm (roots)
  boostGain: number;
  dragPerBar: number; // Nm of crank drag per bar of boost (it is belt driven)
  pulley: number; // blower speed / crank speed (sound)
}

export interface EngineSpec {
  label: string; // shown in the garage, e.g. '4.5L V8 NA'
  cylinders: number;
  firing: 'crossplane' | 'flatplane' | 'inline' | 'boxer' | 'v6' | 'rotary';
  torqueCurve: [number, number][]; // [rpm, Nm] at full throttle without boost
  idleRpm: number;
  redline: number;
  limiter: number; // ignition cut
  inertia: number; // kg·m² crank + flywheel
  friction: number; // Nm closed-throttle drag at idle
  engineBrake: number; // Nm closed-throttle drag at the limiter
  throttleLag: number; // s, throttle body / torque build time constant
  turbo?: TurboSpec;
  supercharger?: SuperchargerSpec;
}

export interface GearboxSpec {
  ratios: number[]; // 1st .. top
  reverse: number;
  final: number;
  shiftTime: number; // s, torque interruption per shift
  efficiency: number; // 0..1 driveline efficiency under power
  shaftInertia: number; // kg·m² gearbox output + propshaft
}

export interface TireSpec {
  radius: number; // m
  width: number; // m (visual + contact patch scale)
  inertia: number; // kg·m² wheel + tire + brake disc
  mu: number; // peak friction at nominal load and optimal pressure
  latMu?: number; // lateral peak as a fraction of mu (default 1; drag radials ≈ 0.6)
  loadSens: number; // fractional mu loss per +100% load
  nominalLoad: number; // N
  peakSlip: number; // slip ratio at peak Fx
  peakAngle: number; // deg slip angle at peak Fy
  shapeX: number; // Magic Formula C (longitudinal): higher = more fall-off after the peak
  shapeY: number; // Magic Formula C (lateral)
  curvature: number; // Magic Formula E (both directions)
  relaxX: number; // m relaxation length (longitudinal)
  relaxY: number; // m relaxation length (lateral)
  rollRes: number; // rolling resistance coefficient
  optPressure: number; // kPa
  pressureSens: number; // mu loss per (Δp/p_opt)²
  camberSens: number; // lateral mu loss per rad² away from the optimal camber
  optCamber: number; // deg (negative = top in) relative to the road, loaded
}

export interface AxleSpec {
  tire: TireSpec;
  spring: number; // N/m wheel rate
  bump: number; // N·s/m slow bump damping
  rebound: number; // N·s/m slow rebound damping
  damperKnee: number; // m/s, above this damping drops to 40% (digressive valving)
  travel: number; // m total wheel travel
  bumpStop: number; // m of travel at the top covered by the bump stop
  arb: number; // N/m anti-roll bar wheel rate
  camber: number; // deg static
  toe: number; // deg, + = toe-in
  rollCenter: number; // m above ground, where tire forces act on the body
  camberComp: number; // 0..1 how much of body roll the linkage cancels
  brakeTorque: number; // Nm max per wheel
}

export interface AeroSpec {
  cdA: number; // m² drag coefficient × frontal area (wing at 0°)
  clAFront: number; // m² downforce coeff × area at the front axle (negative = lift)
  clARear: number; // m² at the rear axle (wing at 0°)
  wingAngle: number; // deg default
  wingRange: [number, number];
  wingClPerDeg: number; // m² of rear downforce per degree
  wingCdPerDeg: number; // m² of drag per degree
  refRideHeight: number; // m design ride height (body floor)
  rideSens: number; // downforce gain per m below the reference (ground effect)
}

export interface SteeringSpec {
  ratio: number; // steering wheel : road wheel
  wheelLock: number; // deg steering wheel lock (one side)
  maxAngle: number; // deg mechanical road wheel limit
  ackermann: number; // 0 = parallel, 1 = full Ackermann
  caster: number; // deg
}

export interface DriveSpec {
  layout: DriveLayout;
  front?: DiffSpec;
  rear?: DiffSpec;
  centerSplit?: number; // AWD: fraction of torque to the front axle
  center?: DiffSpec; // AWD centre coupling
}

export interface BodySpec {
  length: number;
  width: number;
  height: number;
  color: number;
  style: 'gt-mid' | 'gt-front' | 'coupe' | 'sedan' | 'hatch' | 'dragster';
}

export interface VehicleSpec {
  id: string;
  name: string;
  maker: string;
  category: Category;
  blurb: string;
  mass: number; // kg with driver and fuel
  frontWeight: number; // static fraction on the front axle
  wheelbase: number;
  trackFront: number;
  trackRear: number;
  cgHeight: number; // m above ground at design ride height
  gyration: [number, number, number]; // m radii of gyration: roll, yaw, pitch
  body: BodySpec;
  engine: EngineSpec;
  gearbox: GearboxSpec;
  clutchTorque: number; // Nm capacity
  drive: DriveSpec;
  front: AxleSpec;
  rear: AxleSpec;
  aero: AeroSpec;
  steering: SteeringSpec;
  brakeBias: number; // front fraction of brake torque
  handbrakeTorque: number; // Nm per rear wheel
}

/** Everything the tuning screen can change. Values are absolute (not offsets). */
export interface Setup {
  pressure: [number, number]; // kPa front, rear
  camber: [number, number]; // deg
  toe: [number, number]; // deg
  caster: number; // deg
  spring: [number, number]; // N/m
  bump: [number, number]; // N·s/m
  rebound: [number, number];
  rideHeight: [number, number]; // m offset from design (+ = higher)
  arb: [number, number]; // N/m
  brakeBias: number; // front fraction
  steeringRatio: number;
  diffPreload: number; // driven (rear for RWD/AWD, front for FWD) diff
  diffAccel: number;
  diffDecel: number;
  ratios: number[];
  final: number;
  wing: number; // deg
}

export function defaultSetup(s: VehicleSpec): Setup {
  const d = s.drive.layout === 'FWD' ? s.drive.front! : s.drive.rear!;
  return {
    pressure: [s.front.tire.optPressure, s.rear.tire.optPressure],
    camber: [s.front.camber, s.rear.camber],
    toe: [s.front.toe, s.rear.toe],
    caster: s.steering.caster,
    spring: [s.front.spring, s.rear.spring],
    bump: [s.front.bump, s.rear.bump],
    rebound: [s.front.rebound, s.rear.rebound],
    rideHeight: [0, 0],
    arb: [s.front.arb, s.rear.arb],
    brakeBias: s.brakeBias,
    steeringRatio: s.steering.ratio,
    diffPreload: d.preload,
    diffAccel: d.accelLock,
    diffDecel: d.decelLock,
    ratios: s.gearbox.ratios.slice(),
    final: s.gearbox.final,
    wing: s.aero.wingAngle,
  };
}
