import { memo, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ChristmasTreeProps {
  reducedMotion: boolean;
}

interface LightBulbData {
  position: [number, number, number];
  phase: number;
  color: string;
}

interface OrnamentData {
  position: [number, number, number];
  color: string;
}

export const ChristmasTree = memo(function ChristmasTree({
  reducedMotion,
}: ChristmasTreeProps) {
  const starRef = useRef<THREE.Group | null>(null);
  const bulbRefs = useRef<(THREE.MeshStandardMaterial | null)[]>([]);

  const { bulbs, ornaments } = useMemo(() => {
    const bulbList: LightBulbData[] = [];
    const ornamentList: OrnamentData[] = [];

    const bulbColors = ["#ffe19a", "#ffd074", "#fff0c9", "#ffb966"];
    const ornamentColors = ["#9d2534", "#e4b96c", "#e8dfd2", "#b5424e"];

    // Espiral de luces cálidas subiendo por el pino
    const totalBulbs = 34;
    for (let i = 0; i < totalBulbs; i++) {
      const t = i / (totalBulbs - 1);
      const y = 0.72 + t * 2.55;
      const radius = (1 - t * 0.84) * 1.16;
      const angle = t * Math.PI * 7.2;
      bulbList.push({
        position: [Math.cos(angle) * radius, y, Math.sin(angle) * radius],
        phase: i * 0.65,
        color: bulbColors[i % bulbColors.length],
      });
    }

    // Esferas navideñas clásicas
    const totalOrnaments = 18;
    for (let i = 0; i < totalOrnaments; i++) {
      const t = (i + 0.5) / totalOrnaments;
      const y = 0.78 + t * 2.25;
      const radius = (1 - t * 0.8) * 1.14;
      const angle = i * 2.39996; // ángulo áureo para distribución orgánica
      ornamentList.push({
        position: [Math.cos(angle) * radius, y, Math.sin(angle) * radius],
        color: ornamentColors[i % ornamentColors.length],
      });
    }

    return { bulbs: bulbList, ornaments: ornamentList };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const clampedDelta = Math.min(delta, 0.05);

    if (starRef.current && !reducedMotion) {
      starRef.current.rotation.y += clampedDelta * 0.55;
    }

    if (!reducedMotion) {
      for (let i = 0; i < bulbRefs.current.length; i++) {
        const mat = bulbRefs.current[i];
        if (!mat) continue;
        const pulse = 1.65 + Math.sin(t * 2.6 + bulbs[i].phase) * 0.85;
        mat.emissiveIntensity = pulse;
      }
    }
  });

  const tiers = [
    { y: 0.96, r: 1.24, h: 1.02, color: "#173c30" },
    { y: 1.58, r: 1.02, h: 0.94, color: "#1c4839" },
    { y: 2.16, r: 0.8, h: 0.84, color: "#215342" },
    { y: 2.68, r: 0.58, h: 0.72, color: "#265e4b" },
    { y: 3.12, r: 0.36, h: 0.56, color: "#2c6954" },
  ];

  return (
    <group position={[1.52, 0, -0.32]}>
      {/* Tronco */}
      <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.17, 0.24, 0.68, 12]} />
        <meshStandardMaterial color="#4a2e1e" roughness={0.92} />
      </mesh>

      {/* Capas de ramas del pino con nieve sutil en los bordes */}
      {tiers.map((tier, idx) => (
        <group key={idx} position={[0, tier.y, 0]}>
          <mesh castShadow receiveShadow>
            <coneGeometry args={[tier.r, tier.h, 14]} />
            <meshStandardMaterial color={tier.color} roughness={0.82} />
          </mesh>
          {/* Halo sutil de nieve en cada copa */}
          <mesh position={[0, tier.h * 0.14, 0]}>
            <coneGeometry args={[tier.r * 0.72, tier.h * 0.44, 14]} />
            <meshStandardMaterial color="#dce8f5" roughness={0.85} />
          </mesh>
        </group>
      ))}

      {/* Luces cálidas titilantes */}
      {bulbs.map((bulb, idx) => (
        <mesh key={idx} position={bulb.position}>
          <sphereGeometry args={[0.044, 8, 8]} />
          <meshStandardMaterial
            ref={(el) => {
              bulbRefs.current[idx] = el;
            }}
            color={bulb.color}
            emissive={bulb.color}
            emissiveIntensity={2.0}
            roughness={0.2}
          />
        </mesh>
      ))}

      {/* Esferas navideñas */}
      {ornaments.map((orn, idx) => (
        <mesh key={idx} position={orn.position} castShadow>
          <sphereGeometry args={[0.072, 12, 12]} />
          <meshStandardMaterial
            color={orn.color}
            metalness={0.68}
            roughness={0.24}
          />
        </mesh>
      ))}

      {/* Estrella dorada en la cima */}
      <group ref={starRef} position={[0, 3.55, 0]}>
        <mesh>
          <octahedronGeometry args={[0.24, 0]} />
          <meshStandardMaterial
            color="#fff1bc"
            emissive="#ffca62"
            emissiveIntensity={2.6}
            metalness={0.55}
            roughness={0.18}
          />
        </mesh>
        <mesh rotation={[0, Math.PI / 4, Math.PI / 4]} scale={0.78}>
          <octahedronGeometry args={[0.24, 0]} />
          <meshStandardMaterial
            color="#ffe599"
            emissive="#ffbe4a"
            emissiveIntensity={2.2}
            metalness={0.55}
            roughness={0.2}
          />
        </mesh>
      </group>

      {/* Luz cálida suave desde la estrella */}
      <pointLight
        position={[0, 3.55, 0]}
        color="#ffd482"
        intensity={2.4}
        distance={6.5}
        decay={2}
      />
    </group>
  );
});
