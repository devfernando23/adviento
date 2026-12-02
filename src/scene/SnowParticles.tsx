import { memo, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { getSoftSnowTexture } from "./numberTexture";

interface SnowParticlesProps {
  reducedMotion: boolean;
}

const SNOW_COUNT = 520;
const STAR_COUNT = 220;

export const SnowParticles = memo(function SnowParticles({
  reducedMotion,
}: SnowParticlesProps) {
  const snowPointsRef = useRef<THREE.Points | null>(null);
  const snowTexture = useMemo(() => getSoftSnowTexture(), []);

  const { snowPositions, snowSpeeds, snowPhases, starPositions } = useMemo(() => {
    const sPos = new Float32Array(SNOW_COUNT * 3);
    const sSpeed = new Float32Array(SNOW_COUNT);
    const sPhase = new Float32Array(SNOW_COUNT);

    for (let i = 0; i < SNOW_COUNT; i++) {
      const i3 = i * 3;
      const radius = Math.sqrt(Math.random()) * 11.5;
      const angle = Math.random() * Math.PI * 2;
      sPos[i3] = Math.cos(angle) * radius;
      sPos[i3 + 1] = Math.random() * 11.5 - 0.5;
      sPos[i3 + 2] = Math.sin(angle) * radius;
      sSpeed[i] = 0.45 + Math.random() * 0.72;
      sPhase[i] = Math.random() * Math.PI * 2;
    }

    const stPos = new Float32Array(STAR_COUNT * 3);
    for (let i = 0; i < STAR_COUNT; i++) {
      const i3 = i * 3;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.46;
      const dist = 24 + Math.random() * 16;
      stPos[i3] = dist * Math.sin(phi) * Math.cos(theta);
      stPos[i3 + 1] = dist * Math.cos(phi) + 2;
      stPos[i3 + 2] = dist * Math.sin(phi) * Math.sin(theta);
    }

    return {
      snowPositions: sPos,
      snowSpeeds: sSpeed,
      snowPhases: sPhase,
      starPositions: stPos,
    };
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion || !snowPointsRef.current) return;
    const clampedDelta = Math.min(delta, 0.05);
    const elapsed = state.clock.elapsedTime;
    const posAttr = snowPointsRef.current.geometry.attributes
      .position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    for (let i = 0; i < SNOW_COUNT; i++) {
      const i3 = i * 3;
      arr[i3 + 1] -= snowSpeeds[i] * clampedDelta;
      arr[i3] += Math.sin(elapsed * 0.75 + snowPhases[i]) * 0.14 * clampedDelta;
      arr[i3 + 2] += Math.cos(elapsed * 0.6 + snowPhases[i]) * 0.11 * clampedDelta;

      if (arr[i3 + 1] < -0.6) {
        arr[i3 + 1] = 11.0;
      }
    }

    posAttr.needsUpdate = true;
  });

  return (
    <group>
      {/* Copos suaves de nieve cayendo */}
      <points ref={snowPointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[snowPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          map={snowTexture}
          size={0.18}
          transparent
          opacity={0.82}
          depthWrite={false}
          color="#f4f8ff"
          sizeAttenuation
        />
      </points>

      {/* Cielo estrellado invernal */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[starPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          map={snowTexture}
          size={0.26}
          transparent
          opacity={0.72}
          depthWrite={false}
          color="#ffecc9"
          sizeAttenuation
        />
      </points>
    </group>
  );
});
