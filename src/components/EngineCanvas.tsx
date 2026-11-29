import React, { useEffect, useRef } from 'react';
import { SafetyStatus, StageId } from '../types/steam';
import {
  getPartHitboxes,
  Particle,
  renderEngineCanvas,
} from '../utils/physicsEngine';

interface EngineCanvasProps {
  stage: StageId;
  heat: number;
  water: number;
  rpm: number;
  isPlaying: boolean;
  exploded: boolean;
  energyFlow: boolean;
  safety: SafetyStatus;
  selectedPartId: string | null;
  onSelectPart?: (partId: string) => void;
  canvasRefExternal?: React.RefObject<HTMLCanvasElement | null>;
  width?: number;
  height?: number;
  className?: string;
}

export const EngineCanvas: React.FC<EngineCanvasProps> = ({
  stage,
  heat,
  water,
  rpm,
  isPlaying,
  exploded,
  energyFlow,
  safety,
  selectedPartId,
  onSelectPart,
  canvasRefExternal,
  width = 760,
  height = 380,
  className = '',
}) => {
  const internalRef = useRef<HTMLCanvasElement | null>(null);
  const canvasRef = canvasRefExternal ?? internalRef;

  const animStateRef = useRef({
    angle: 0,
    particles: [] as Particle[],
    lastFrame: performance.now(),
  });

  // Keep latest reactive props in a ref so animation loop runs smoothly at 60fps without rebinding
  const latestPropsRef = useRef({
    stage,
    heat,
    water,
    rpm,
    isPlaying,
    exploded,
    energyFlow,
    safety,
    selectedPartId,
  });

  useEffect(() => {
    latestPropsRef.current = {
      stage,
      heat,
      water,
      rpm,
      isPlaying,
      exploded,
      energyFlow,
      safety,
      selectedPartId,
    };
  }, [stage, heat, water, rpm, isPlaying, exploded, energyFlow, safety, selectedPartId]);

  useEffect(() => {
    let rafId = 0;

    const tick = (now: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const props = latestPropsRef.current;
          const st = animStateRef.current;
          const dt = Math.min(0.05, (now - st.lastFrame) / 1000);
          st.lastFrame = now;

          if (props.isPlaying) {
            st.angle += props.rpm * 0.095 * dt;
            const offset = props.exploded ? 36 : 0;

            // Spawn steam / heat / exhaust particles
            if (props.heat > 15 && Math.random() < 0.45) {
              st.particles.push({
                x: 80 - offset + Math.random() * 110,
                y: 256,
                vx: (Math.random() - 0.5) * 14,
                vy: -24 - Math.random() * 25,
                life: 0,
                maxLife: 1.1,
                kind: props.energyFlow ? 'heat' : 'steam',
              });
            }

            if (props.stage >= 3 && props.heat > 20 && Math.random() < 0.38) {
              st.particles.push({
                x: 186 - offset,
                y: 40,
                vx: -14 - Math.random() * 20,
                vy: -36 - Math.random() * 20,
                life: 0,
                maxLife: 1.4,
                kind: 'exhaust',
              });
            }

            if (props.safety === 'venting' && Math.random() < 0.65) {
              st.particles.push({
                x: 120 - offset,
                y: 96,
                vx: (Math.random() - 0.5) * 30,
                vy: -55 - Math.random() * 25,
                life: 0,
                maxLife: 0.9,
                kind: 'vent',
              });
            }

            st.particles = st.particles
              .map((p) => ({
                ...p,
                x: p.x + p.vx * dt,
                y: p.y + p.vy * dt,
                life: p.life + dt,
              }))
              .filter((p) => p.life < p.maxLife);
          }

          renderEngineCanvas(ctx, width, height, {
            stage: props.stage,
            heat: props.heat,
            water: props.water,
            rpm: props.rpm,
            angle: st.angle,
            exploded: props.exploded,
            energyFlow: props.energyFlow,
            safety: props.safety,
            selectedPartId: props.selectedPartId,
            particles: st.particles,
          });
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [canvasRef, width, height]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!onSelectPart || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const scaleX = width / rect.width;
    const scaleY = height / rect.height;
    const cx = (e.clientX - rect.left) * scaleX;
    const cy = (e.clientY - rect.top) * scaleY;

    const boxes = getPartHitboxes(stage, exploded);
    const hit = boxes.find(
      (b) => cx >= b.x && cx <= b.x + b.w && cy >= b.y && cy <= b.y + b.h
    );
    if (hit) {
      onSelectPart(hit.id);
    }
  };

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      onClick={handleCanvasClick}
      className={`w-full h-auto block rounded-lg blueprint-grid border border-[#243654] ${
        onSelectPart ? 'cursor-pointer' : ''
      } ${className}`}
      aria-label="Live interactive steam engine mechanical simulator canvas"
    />
  );
};
