import {
  CustomPhysicsFn,
  PhysicsResult,
  SafetyStatus,
  StageId,
} from '../types/steam';

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  kind: 'steam' | 'heat' | 'exhaust' | 'water' | 'vent';
}

export interface PartHitbox {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
}

export function computePhysics(
  heat: number,
  water: number,
  stage: StageId,
  customFn: CustomPhysicsFn | null
): { stats: PhysicsResult; safety: SafetyStatus } {
  const safeHeat = Math.max(0, Math.min(100, heat));
  const safeWater = Math.max(0, Math.min(100, water));

  let safety: SafetyStatus = 'normal';
  if (safeWater < 18 && safeHeat > 30) {
    safety = 'low-water';
  } else if (safeHeat > 85) {
    safety = 'venting';
  } else if (safeHeat < 12) {
    safety = 'stalled';
  }

  if (customFn) {
    try {
      const res = customFn(safeHeat, stage, safeWater);
      const pressure = Math.max(0, Number(res.pressure) || 0);
      const efficiency = Math.max(0, Number(res.efficiency) || 0);
      const rpm = Math.max(0, Math.round(Number(res.rpm) || 0));
      const temperature =
        res.temperature !== undefined
          ? Math.max(20, Number(res.temperature) || 100)
          : Math.round(100 + pressure * 1.15);
      const tractiveForce = Number(((pressure * stage) / 18).toFixed(1));
      return {
        stats: {
          pressure: Number(pressure.toFixed(1)),
          temperature: Math.round(temperature),
          efficiency: Number(efficiency.toFixed(1)),
          rpm: safety === 'low-water' ? Math.max(0, Math.round(rpm * 0.35)) : rpm,
          tractiveForce,
        },
        safety,
      };
    } catch {
      // Fall back to standard physics if custom formula errors at runtime
    }
  }

  const waterFactor = safeWater < 18 ? 0.35 : 0.8 + (safeWater / 100) * 0.25;
  const rawPressure = safeHeat * (0.4 + stage * 0.45) * waterFactor;
  const pressure = Number(rawPressure.toFixed(1));
  const efficiency = Number((stage * 2.1 + safeHeat * 0.02).toFixed(1));
  const rawRpm = Math.round((pressure * efficiency) / 3.2);
  const rpm = safeHeat < 12 ? 0 : rawRpm;
  const temperature = Math.round(
    (safeWater < 18 ? 175 : 98) + pressure * 1.15 + safeHeat * 0.45
  );
  const tractiveForce = Number(((pressure * stage) / 18).toFixed(1));

  return {
    stats: {
      pressure,
      temperature,
      efficiency,
      rpm,
      tractiveForce,
    },
    safety,
  };
}

export function compileCustomPhysics(code: string): {
  fn: CustomPhysicsFn | null;
  error: string | null;
} {
  try {
    const factory = new Function(
      `${code}\nif (typeof calculatePhysics !== 'function') { throw new Error('Define function calculatePhysics(heat, stage)'); }\nreturn calculatePhysics;`
    );
    const fn = factory() as CustomPhysicsFn;
    const sample = fn(50, 2, 70);
    if (
      !sample ||
      Number.isNaN(Number(sample.pressure)) ||
      Number.isNaN(Number(sample.efficiency)) ||
      Number.isNaN(Number(sample.rpm))
    ) {
      return {
        fn: null,
        error: 'calculatePhysics must return { pressure, efficiency, rpm } numbers.',
      };
    }
    return { fn, error: null };
  } catch (err) {
    return {
      fn: null,
      error: err instanceof Error ? err.message : 'Invalid JavaScript syntax',
    };
  }
}

export function getPartHitboxes(stage: StageId, exploded: boolean): PartHitbox[] {
  const offset = exploded ? 36 : 0;
  const boxes: PartHitbox[] = [
    {
      id: 'boiler',
      x: 56 - offset,
      y: 112,
      w: 158,
      h: 210,
      label: 'Boiler & Firebox',
    },
    {
      id: 'cylinder',
      x: 286,
      y: stage === 4 ? 148 : 112,
      w: 144,
      h: 88,
      label: 'Cylinder & Piston',
    },
    {
      id: 'wheel',
      x: 500 + offset,
      y: 122,
      w: 165,
      h: 165,
      label: stage === 4 ? 'Drive Wheel' : 'Flywheel',
    },
  ];

  if (stage === 2) {
    boxes.push({
      id: 'condenser',
      x: 274,
      y: 268 + offset * 0.7,
      w: 132,
      h: 72,
      label: 'Separate Condenser',
    });
  }

  if (stage === 3 || stage === 4) {
    boxes.push({
      id: 'blastpipe',
      x: 185 - offset * 0.4,
      y: 36,
      w: 62,
      h: 82,
      label: 'Blastpipe & Chimney',
    });
  }

  return boxes;
}

export function renderEngineCanvas(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: {
    stage: StageId;
    heat: number;
    water: number;
    rpm: number;
    angle: number;
    exploded: boolean;
    energyFlow: boolean;
    safety: SafetyStatus;
    selectedPartId: string | null;
    particles: Particle[];
  }
) {
  const {
    stage,
    heat,
    water,
    rpm,
    angle,
    exploded,
    energyFlow,
    safety,
    selectedPartId,
    particles,
  } = params;

  ctx.clearRect(0, 0, width, height);

  // Subtle blueprint drafting border & coordinate ticks
  ctx.save();
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
  ctx.lineWidth = 1;
  ctx.strokeRect(12, 12, width - 24, height - 24);
  for (let gx = 40; gx < width - 20; gx += 40) {
    ctx.beginPath();
    ctx.moveTo(gx, 12);
    ctx.lineTo(gx, 18);
    ctx.stroke();
  }
  ctx.restore();

  const offset = exploded ? 36 : 0;
  const boilerX = 64 - offset;
  const boilerY = 122;
  const boilerW = 144;
  const boilerH = 142;

  // Rail track for Stages 3 & 4
  if (stage >= 3) {
    ctx.save();
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(30, 316);
    ctx.lineTo(width - 30, 316);
    ctx.stroke();
    for (let tx = 44; tx < width - 36; tx += 36) {
      ctx.fillStyle = '#1E293B';
      ctx.fillRect(tx, 316, 18, 8);
    }
    ctx.restore();
  }

  // Firebox glow beneath boiler
  const fireboxAlpha = Math.min(0.9, 0.15 + heat / 115);
  ctx.save();
  ctx.fillStyle =
    safety === 'low-water'
      ? `rgba(239, 68, 68, ${Math.max(0.45, fireboxAlpha)})`
      : `rgba(249, 115, 22, ${fireboxAlpha})`;
  ctx.fillRect(boilerX, boilerY + boilerH, boilerW, 46);
  ctx.strokeStyle = '#F97316';
  ctx.lineWidth = 2;
  ctx.strokeRect(boilerX, boilerY + boilerH, boilerW, 46);

  // Coal bed embers
  for (let c = 0; c < 6; c++) {
    ctx.fillStyle = heat > 20 ? '#FB923C' : '#475569';
    ctx.beginPath();
    ctx.arc(boilerX + 18 + c * 21, boilerY + boilerH + 34, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#FDBA74';
  ctx.font = '600 11px "IBM Plex Mono", monospace';
  ctx.fillText(`FIREBOX (${heat}%)`, boilerX + 24, boilerY + boilerH + 18);
  ctx.restore();

  // Boiler water level fill
  const waterHeight = Math.max(8, (boilerH - 16) * (water / 100));
  ctx.save();
  ctx.fillStyle =
    safety === 'low-water'
      ? 'rgba(239, 68, 68, 0.25)'
      : 'rgba(14, 165, 233, 0.25)';
  ctx.fillRect(
    boilerX + 4,
    boilerY + boilerH - waterHeight - 4,
    boilerW - 8,
    waterHeight
  );

  // Multi-tube fire tubes for Stage 4 (Rocket 25-tube copper boiler)
  if (stage === 4) {
    ctx.strokeStyle = 'rgba(249, 115, 22, 0.65)';
    ctx.lineWidth = 2;
    for (let t = 0; t < 5; t++) {
      const ty = boilerY + 34 + t * 20;
      ctx.beginPath();
      ctx.moveTo(boilerX + 10, ty);
      ctx.lineTo(boilerX + boilerW - 10, ty);
      ctx.stroke();
    }
  }

  // Boiler shell outline
  ctx.strokeStyle =
    selectedPartId === 'boiler'
      ? '#F97316'
      : safety === 'low-water'
      ? '#EF4444'
      : '#38BDF8';
  ctx.lineWidth = selectedPartId === 'boiler' ? 3.5 : 2.5;
  ctx.strokeRect(boilerX, boilerY, boilerW, boilerH);

  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 12px "IBM Plex Mono", monospace';
  ctx.fillText(stage === 4 ? '25-TUBE BOILER' : 'BOILER', boilerX + 16, boilerY + 24);
  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 11px "IBM Plex Mono", monospace';
  ctx.fillText(`H2O: ${water}%`, boilerX + 16, boilerY + boilerH - 12);
  ctx.restore();

  // Chimney / Blastpipe for Stages 3 & 4
  if (stage >= 3) {
    const chimX = boilerX + boilerW - 36;
    ctx.save();
    ctx.strokeStyle = selectedPartId === 'blastpipe' ? '#F97316' : '#64748B';
    ctx.lineWidth = selectedPartId === 'blastpipe' ? 3 : 2;
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(chimX, 42, 28, 80);
    ctx.strokeRect(chimX, 42, 28, 80);
    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 10px "IBM Plex Mono", monospace';
    ctx.fillText(stage === 4 ? 'BLASTPIPE' : 'CHIMNEY', chimX - 12, 34);
    ctx.restore();
  }

  // Safety Valve on top of boiler
  const valveX = boilerX + 46;
  const valveY = boilerY - 22;
  ctx.save();
  ctx.strokeStyle = safety === 'venting' ? '#F97316' : '#38BDF8';
  ctx.lineWidth = 2;
  ctx.fillStyle = safety === 'venting' ? '#F97316' : '#1E293B';
  ctx.fillRect(valveX, valveY, 20, 22);
  ctx.strokeRect(valveX, valveY, 20, 22);
  if (safety === 'venting') {
    ctx.fillStyle = '#FDBA74';
    ctx.font = '600 10px "IBM Plex Mono", monospace';
    ctx.fillText('VENTING!', valveX - 10, valveY - 8);
  }
  ctx.restore();

  // Main Steam Supply Pipe from Boiler to Cylinder
  const cylX = 292;
  const cylY = stage === 4 ? 156 : 122;
  const cylW = 132;
  const cylH = 72;

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(boilerX + boilerW, boilerY + 34);
  ctx.lineTo(cylX, cylY + 34);
  ctx.strokeStyle = heat > 15 ? '#F97316' : '#475569';
  ctx.lineWidth = 5;
  ctx.stroke();

  if (energyFlow && heat > 15) {
    const flowOffset = (Date.now() / 22) % 24;
    ctx.setLineDash([8, 16]);
    ctx.lineDashOffset = -flowOffset;
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(boilerX + boilerW, boilerY + 34);
    ctx.lineTo(cylX, cylY + 34);
    ctx.stroke();
  }
  ctx.restore();

  // Stage 2 Separate Condenser Chamber
  if (stage === 2) {
    const condX = 286;
    const condY = 266 + offset * 0.7;
    const condW = 122;
    const condH = 66;
    ctx.save();
    // Pipe from cylinder bottom to condenser
    ctx.beginPath();
    ctx.moveTo(cylX + 64, cylY + cylH);
    ctx.lineTo(cylX + 64, condY);
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = 'rgba(14, 165, 233, 0.16)';
    ctx.fillRect(condX, condY, condW, condH);
    ctx.strokeStyle = selectedPartId === 'condenser' ? '#F97316' : '#38BDF8';
    ctx.lineWidth = selectedPartId === 'condenser' ? 3 : 2;
    ctx.strokeRect(condX, condY, condW, condH);

    ctx.fillStyle = '#38BDF8';
    ctx.font = '600 11px "IBM Plex Mono", monospace';
    ctx.fillText('SEPARATE', condX + 26, condY + 26);
    ctx.fillText('CONDENSER', condX + 22, condY + 42);
    ctx.restore();
  }

  // Stage 1 Newcomen Cold Spray indicator inside cylinder
  if (stage === 1) {
    ctx.save();
    ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
    ctx.fillRect(cylX + 2, cylY + 2, 24, cylH - 4);
    ctx.fillStyle = '#7DD3FC';
    ctx.font = '500 10px "IBM Plex Mono", monospace';
    ctx.fillText('IN-CYLINDER COOLING', cylX - 6, cylY + cylH + 18);
    ctx.restore();
  }

  // Cylinder & Reciprocating Piston
  const strokeTravel = Math.sin(angle) * 34;
  const pistonX = cylX + 54 + strokeTravel;

  ctx.save();
  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.fillRect(cylX, cylY, cylW, cylH);
  // Steam chamber glow behind piston
  const steamSpan = Math.max(8, pistonX - cylX - 4);
  ctx.fillStyle = `rgba(249, 115, 22, ${0.12 + (heat / 100) * 0.25})`;
  ctx.fillRect(cylX + 2, cylY + 4, steamSpan, cylH - 8);

  ctx.strokeStyle = selectedPartId === 'cylinder' ? '#F97316' : '#94A3B8';
  ctx.lineWidth = selectedPartId === 'cylinder' ? 3 : 2.5;
  ctx.strokeRect(cylX, cylY, cylW, cylH);

  // Moving piston head
  ctx.fillStyle = '#38BDF8';
  ctx.fillRect(pistonX, cylY + 5, 18, cylH - 10);
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 11px "IBM Plex Mono", monospace';
  ctx.fillText('CYLINDER & PISTON', cylX + 4, cylY - 10);
  ctx.restore();

  // Stage 1 & 2 Walking Beam overhead
  if (stage <= 2) {
    const beamPivotX = 432;
    const beamPivotY = 74;
    const beamTilt = Math.sin(angle) * 0.14;
    ctx.save();
    ctx.translate(beamPivotX, beamPivotY);
    ctx.rotate(beamTilt);
    ctx.strokeStyle = '#64748B';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(-110, 0);
    ctx.lineTo(110, 0);
    ctx.stroke();
    ctx.fillStyle = '#38BDF8';
    ctx.beginPath();
    ctx.arc(0, 0, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Flywheel / Locomotive Drive Wheel & Connecting Rod
  const wheelX = 576 + offset;
  const wheelY = stage >= 3 ? 236 : 206;
  const wheelRadius = stage === 4 ? 76 : 64;
  const crankRadius = 32;
  const crankX = wheelX + Math.cos(angle) * crankRadius;
  const crankY = wheelY + Math.sin(angle) * crankRadius;

  ctx.save();
  // Connecting rod from piston to crankpin
  ctx.beginPath();
  ctx.moveTo(pistonX + 18, cylY + cylH / 2);
  ctx.lineTo(crankX, crankY);
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 5;
  ctx.stroke();

  // Wheel outer rim
  ctx.beginPath();
  ctx.arc(wheelX, wheelY, wheelRadius, 0, Math.PI * 2);
  ctx.strokeStyle =
    selectedPartId === 'wheel'
      ? '#F97316'
      : stage === 4
      ? '#F97316'
      : '#38BDF8';
  ctx.lineWidth = selectedPartId === 'wheel' ? 7 : 5;
  ctx.stroke();

  // Inner hub
  ctx.beginPath();
  ctx.arc(wheelX, wheelY, 12, 0, Math.PI * 2);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.strokeStyle = '#94A3B8';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Spokes
  const spokeCount = stage === 4 ? 8 : 6;
  for (let i = 0; i < spokeCount; i++) {
    const a = angle + (i * Math.PI * 2) / spokeCount;
    ctx.beginPath();
    ctx.moveTo(wheelX, wheelY);
    ctx.lineTo(
      wheelX + Math.cos(a) * (wheelRadius - 3),
      wheelY + Math.sin(a) * (wheelRadius - 3)
    );
    ctx.strokeStyle = stage === 4 ? 'rgba(249,115,22,0.55)' : 'rgba(56,189,248,0.55)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Crankpin dot
  ctx.beginPath();
  ctx.arc(crankX, crankY, 6, 0, Math.PI * 2);
  ctx.fillStyle = '#F97316';
  ctx.fill();

  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 11px "IBM Plex Mono", monospace';
  ctx.fillText(
    stage === 4 ? 'DRIVE WHEEL' : 'FLYWHEEL',
    wheelX - 38,
    wheelY + wheelRadius + 22
  );
  ctx.restore();

  // Particles (Steam / Chimney Exhaust / Safety Venting / Energy Flow)
  ctx.save();
  for (const p of particles) {
    const alpha = Math.max(0, 1 - p.life / p.maxLife);
    if (p.kind === 'exhaust') {
      ctx.fillStyle = `rgba(226, 232, 240, ${alpha * 0.65})`;
    } else if (p.kind === 'vent') {
      ctx.fillStyle = `rgba(249, 115, 22, ${alpha * 0.8})`;
    } else if (p.kind === 'heat') {
      ctx.fillStyle = `rgba(251, 146, 60, ${alpha * 0.75})`;
    } else {
      ctx.fillStyle = `rgba(56, 189, 248, ${alpha * 0.7})`;
    }
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.kind === 'exhaust' ? 5 + p.life * 0.12 : 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Exploded View indicator
  if (exploded) {
    const hitboxes = getPartHitboxes(stage, exploded);
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.lineWidth = 1;
    for (const box of hitboxes) {
      ctx.strokeRect(box.x, box.y, box.w, box.h);
    }
    ctx.restore();
  }

  // Subtle RPM watermark in corner of canvas (purposeful telemetry readout)
  ctx.save();
  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 11px "IBM Plex Mono", monospace';
  ctx.fillText(`STAGE 0${stage} · ${rpm} RPM`, 22, height - 22);
  ctx.restore();
}
