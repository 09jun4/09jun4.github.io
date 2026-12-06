// Tyre compounds shared by the cars added in Phase 5 (each car adds its size, inertia and load).
// Plausible class values; the Magic Formula shape comes from TireModel.
const base = { loadSens: 0.15, shapeX: 1.5, shapeY: 1.45, curvature: 0.2, relaxX: 0.12, rollRes: 0.012, pressureSens: 0.55 };
export const TIRE = {
  /** touring / eco tyre: little grip, progressive breakaway */
  street: { ...base, mu: 1.0, loadSens: 0.14, peakSlip: 0.11, peakAngle: 8.5, curvature: 0.15, relaxY: 0.5, rollRes: 0.013, optPressure: 230, camberSens: 20, optCamber: -1.2 },
  /** ultra-high-performance road tyre */
  sport: { ...base, mu: 1.12, peakSlip: 0.1, peakAngle: 8, relaxY: 0.48, optPressure: 220, camberSens: 24, optCamber: -1.6 },
  /** track-biased semi-slick (cup tyre) */
  semi: { ...base, mu: 1.24, loadSens: 0.16, peakSlip: 0.1, peakAngle: 7.5, relaxY: 0.45, optPressure: 200, pressureSens: 0.6, camberSens: 30, optCamber: -2.4 },
  /** drag radial: soft, tall sidewall, huge longitudinal grip, vague sideways */
  radial: { ...base, mu: 1.7, latMu: 0.72, peakSlip: 0.14, peakAngle: 9.5, shapeY: 1.35, relaxY: 0.55, optPressure: 140, pressureSens: 0.35, camberSens: 20, optCamber: 0 },
  /** drag slick: wrinkle-wall bias ply, run at very low pressure */
  slick: { ...base, mu: 2.2, latMu: 0.55, loadSens: 0.12, peakSlip: 0.16, peakAngle: 10, shapeY: 1.3, relaxY: 0.6, optPressure: 60, pressureSens: 0.3, camberSens: 15, optCamber: 0 },
};
