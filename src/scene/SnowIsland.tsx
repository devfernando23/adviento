import { memo, useMemo } from "react";
import { ContactShadows } from "@react-three/drei";

interface MiniPineProps {
  position: [number, number, number];
  scale?: number;
}

function MiniPine({ position, scale = 1 }: MiniPineProps) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.25, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.12, 0.5, 8]} />
        <meshStandardMaterial color="#4a3022" roughness={0.92} />
      </mesh>
      <mesh position={[0, 0.78, 0]} castShadow>
        <coneGeometry args={[0.52, 0.92, 9]} />
        <meshStandardMaterial color="#1d4438" roughness={0.86} />
      </mesh>
      <mesh position={[0, 1.24, 0]} castShadow>
        <coneGeometry args={[0.38, 0.74, 9]} />
        <meshStandardMaterial color="#235344" roughness={0.85} />
      </mesh>
      <mesh position={[0, 1.62, 0]} castShadow>
        <coneGeometry args={[0.22, 0.5, 9]} />
        <meshStandardMaterial color="#dfe9f5" roughness={0.75} />
      </mesh>
    </group>
  );
}

interface LanternPostProps {
  position: [number, number, number];
}

function LanternPost({ position }: LanternPostProps) {
  return (
    <group position={position}>
      {/* Poste metálico oscuro */}
      <mesh position={[0, 0.65, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.045, 1.3, 8]} />
        <meshStandardMaterial color="#202632" metalness={0.65} roughness={0.4} />
      </mesh>
      {/* Farol cálido */}
      <mesh position={[0, 1.36, 0]}>
        <octahedronGeometry args={[0.14, 0]} />
        <meshStandardMaterial
          color="#ffe3a6"
          emissive="#ffb854"
          emissiveIntensity={2.1}
          roughness={0.2}
        />
      </mesh>
      {/* Sombrerito del farol */}
      <mesh position={[0, 1.52, 0]}>
        <coneGeometry args={[0.17, 0.12, 6]} />
        <meshStandardMaterial color="#1d222e" metalness={0.7} roughness={0.35} />
      </mesh>
    </group>
  );
}

export const SnowIsland = memo(function SnowIsland() {
  const perimeterPines = useMemo<MiniPineProps[]>(
    () => [
      { position: [-5.75, 0, -2.5], scale: 0.95 },
      { position: [-4.6, 0, -4.45], scale: 1.1 },
      { position: [-2.2, 0, -5.8], scale: 0.85 },
      { position: [2.55, 0, -5.7], scale: 1.05 },
      { position: [4.8, 0, -4.1], scale: 0.92 },
      { position: [5.85, 0, -1.95], scale: 0.82 },
    ],
    []
  );

  const lanterns = useMemo<[number, number, number][]>(
    () => [
      [-2.15, 0, 1.85],
      [2.5, 0, 1.95],
      [0.35, 0, -3.7],
    ],
    []
  );

  const steppingStones = useMemo<[number, number, number][]>(
    () => [
      [-0.8, 0.02, 1.15],
      [-0.55, 0.02, 1.65],
      [-0.25, 0.02, 2.15],
      [-0.05, 0.02, 2.65],
      [0.02, 0.02, 3.15],
    ],
    []
  );

  return (
    <group>
      {/* Claro nevado principal */}
      <mesh position={[0, -0.22, 0]} receiveShadow>
        <cylinderGeometry args={[6.65, 6.85, 0.44, 64]} />
        <meshStandardMaterial color="#e8eff8" roughness={0.86} metalness={0.02} />
      </mesh>

      {/* Borde suave de nieve redondeado */}
      <mesh position={[0, -0.04, 0]} rotation={[Math.PI / 2, 0, 0]} receiveShadow>
        <torusGeometry args={[6.58, 0.16, 14, 64]} />
        <meshStandardMaterial color="#eef4fb" roughness={0.82} />
      </mesh>

      {/* Pequeños montículos de nieve detrás de la cabaña */}
      <mesh position={[-2.6, -0.22, -2.3]} scale={[2.4, 0.48, 1.9]} receiveShadow>
        <sphereGeometry args={[1.1, 24, 16]} />
        <meshStandardMaterial color="#e5edf7" roughness={0.88} />
      </mesh>
      <mesh position={[2.6, -0.28, -2.4]} scale={[2.2, 0.42, 1.8]} receiveShadow>
        <sphereGeometry args={[1.1, 24, 16]} />
        <meshStandardMaterial color="#e4ecf6" roughness={0.88} />
      </mesh>

      {/* Base de madera de nogal estilo caja musical */}
      <mesh position={[0, -0.68, 0]}>
        <cylinderGeometry args={[6.9, 6.35, 0.56, 64]} />
        <meshStandardMaterial color="#2a1d17" roughness={0.55} metalness={0.18} />
      </mesh>

      {/* Filigrana de latón dorado alrededor de la peana */}
      <mesh position={[0, -0.46, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[6.88, 0.055, 12, 64]} />
        <meshStandardMaterial color="#d8ae62" metalness={0.82} roughness={0.28} />
      </mesh>
      <mesh position={[0, -0.92, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[6.42, 0.045, 12, 64]} />
        <meshStandardMaterial color="#b98e46" metalness={0.78} roughness={0.32} />
      </mesh>

      {/* Piedras del sendero desde el porche */}
      {steppingStones.map((pos, idx) => (
        <mesh key={idx} position={pos} rotation={[0, idx * 0.6, 0]} receiveShadow>
          <cylinderGeometry args={[0.21, 0.24, 0.05, 8]} />
          <meshStandardMaterial color="#677080" roughness={0.92} />
        </mesh>
      ))}

      {/* Pinos perimetrales en el fondo */}
      {perimeterPines.map((pine, idx) => (
        <MiniPine key={idx} position={pine.position} scale={pine.scale} />
      ))}

      {/* Faroles cálidos del claro */}
      {lanterns.map((pos, idx) => (
        <LanternPost key={idx} position={pos} />
      ))}

      {/* Sombras de contacto suaves precalculadas */}
      <ContactShadows
        position={[0, 0.012, 0]}
        opacity={0.44}
        scale={14.5}
        blur={2.1}
        far={5}
        frames={1}
        color="#0b1526"
      />
    </group>
  );
});
