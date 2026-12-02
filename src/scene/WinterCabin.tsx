import { memo, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface WinterCabinProps {
  reducedMotion: boolean;
}

interface PuffSeed {
  offset: number;
  speed: number;
  driftX: number;
  driftZ: number;
}

export const WinterCabin = memo(function WinterCabin({
  reducedMotion,
}: WinterCabinProps) {
  const smokeRefs = useRef<(THREE.Mesh | null)[]>([]);
  const hearthLightRef = useRef<THREE.PointLight | null>(null);

  const puffSeeds = useMemo<PuffSeed[]>(
    () => [
      { offset: 0.0, speed: 0.24, driftX: 0.14, driftZ: -0.06 },
      { offset: 0.2, speed: 0.22, driftX: 0.18, driftZ: -0.09 },
      { offset: 0.4, speed: 0.25, driftX: 0.12, driftZ: -0.04 },
      { offset: 0.6, speed: 0.21, driftX: 0.16, driftZ: -0.08 },
      { offset: 0.8, speed: 0.23, driftX: 0.15, driftZ: -0.05 },
    ],
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    // Resplandor cálido y respirante de la chimenea
    if (hearthLightRef.current) {
      hearthLightRef.current.intensity = reducedMotion
        ? 4.6
        : 4.5 + Math.sin(t * 2.4) * 0.35 + Math.sin(t * 5.1) * 0.15;
    }

    // Humo suave saliendo de la chimenea
    if (!reducedMotion) {
      for (let i = 0; i < puffSeeds.length; i++) {
        const mesh = smokeRefs.current[i];
        if (!mesh) continue;
        const seed = puffSeeds[i];
        const phase = (t * seed.speed + seed.offset) % 1;
        mesh.position.set(
          0.74 + phase * seed.driftX * 3.2 + Math.sin(t * 1.3 + i) * 0.06,
          2.68 + phase * 1.45,
          -0.42 + phase * seed.driftZ * 3.0
        );
        const s = 0.12 + phase * 0.28;
        mesh.scale.setScalar(s);
        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.opacity = Math.sin(phase * Math.PI) * 0.34;
      }
    }
  });

  return (
    <group position={[-1.08, 0, -0.52]} rotation={[0, 0.28, 0]}>
      {/* Cimiento de piedra */}
      <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.34, 0.28, 1.94]} />
        <meshStandardMaterial color="#4a505e" roughness={0.94} />
      </mesh>

      {/* Cuerpo principal de madera cálida */}
      <mesh position={[0, 0.96, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 1.38, 1.8]} />
        <meshStandardMaterial color="#6b422d" roughness={0.82} />
      </mesh>

      {/* Vigas horizontales decorativas para dar textura de cabaña */}
      {[0.46, 0.82, 1.18, 1.5].map((y, idx) => (
        <mesh key={idx} position={[0, y, 0]} castShadow>
          <boxGeometry args={[2.28, 0.09, 1.88]} />
          <meshStandardMaterial color="#583422" roughness={0.86} />
        </mesh>
      ))}

      {/* Frontones triangulares (frente y atrás) */}
      <mesh position={[0, 2.02, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <cylinderGeometry args={[0.02, 1.42, 0.96, 4]} />
        <meshStandardMaterial color="#5c3624" roughness={0.84} />
      </mesh>

      {/* Tejado alpino a dos aguas */}
      <group position={[0, 1.98, 0]}>
        {/* Agua izquierda */}
        <mesh position={[-0.66, 0.14, 0]} rotation={[0, 0, 0.68]} castShadow receiveShadow>
          <boxGeometry args={[1.68, 0.12, 2.28]} />
          <meshStandardMaterial color="#3c221b" roughness={0.78} />
        </mesh>
        {/* Capa de nieve izquierda */}
        <mesh position={[-0.69, 0.23, 0]} rotation={[0, 0, 0.68]} receiveShadow>
          <boxGeometry args={[1.74, 0.12, 2.34]} />
          <meshStandardMaterial color="#eef5fc" roughness={0.78} />
        </mesh>

        {/* Agua derecha */}
        <mesh position={[0.66, 0.14, 0]} rotation={[0, 0, -0.68]} castShadow receiveShadow>
          <boxGeometry args={[1.68, 0.12, 2.28]} />
          <meshStandardMaterial color="#3c221b" roughness={0.78} />
        </mesh>
        {/* Capa de nieve derecha */}
        <mesh position={[0.69, 0.23, 0]} rotation={[0, 0, -0.68]} receiveShadow>
          <boxGeometry args={[1.74, 0.12, 2.34]} />
          <meshStandardMaterial color="#eef5fc" roughness={0.78} />
        </mesh>

        {/* Cumbrera nevada */}
        <mesh position={[0, 0.66, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.11, 0.11, 2.34, 12]} />
          <meshStandardMaterial color="#f2f7fd" roughness={0.74} />
        </mesh>
      </group>

      {/* Chimenea de piedra */}
      <mesh position={[0.74, 2.22, -0.42]} castShadow>
        <boxGeometry args={[0.38, 0.96, 0.38]} />
        <meshStandardMaterial color="#585d6b" roughness={0.95} />
      </mesh>
      <mesh position={[0.74, 2.7, -0.42]}>
        <boxGeometry args={[0.45, 0.08, 0.45]} />
        <meshStandardMaterial color="#e8f0f9" roughness={0.8} />
      </mesh>

      {/* Humo tibio animado */}
      {puffSeeds.map((_, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            smokeRefs.current[idx] = el;
          }}
          position={[0.74, 2.8 + idx * 0.24, -0.42]}
        >
          <sphereGeometry args={[0.5, 10, 10]} />
          <meshStandardMaterial
            color="#d8e3f2"
            transparent
            opacity={0.22}
            depthWrite={false}
            roughness={1}
          />
        </mesh>
      ))}

      {/* Puerta principal con corona navideña */}
      <group position={[-0.36, 0.72, 0.92]}>
        <mesh>
          <boxGeometry args={[0.52, 0.92, 0.06]} />
          <meshStandardMaterial color="#422216" roughness={0.72} />
        </mesh>
        {/* Marco de madera */}
        <mesh position={[0, 0, -0.01]}>
          <boxGeometry args={[0.6, 0.98, 0.04]} />
          <meshStandardMaterial color="#2f180f" roughness={0.8} />
        </mesh>
        {/* Corona de pino en la puerta */}
        <mesh position={[0, 0.14, 0.05]}>
          <torusGeometry args={[0.13, 0.038, 10, 20]} />
          <meshStandardMaterial color="#1f5a44" roughness={0.8} />
        </mesh>
        {/* Moño rojo */}
        <mesh position={[0, 0.01, 0.075]}>
          <sphereGeometry args={[0.036, 10, 10]} />
          <meshStandardMaterial color="#a82834" roughness={0.45} />
        </mesh>
        {/* Picaporte de latón */}
        <mesh position={[0.17, -0.04, 0.05]}>
          <sphereGeometry args={[0.03, 10, 10]} />
          <meshStandardMaterial color="#e4b96c" metalness={0.85} roughness={0.25} />
        </mesh>
      </group>

      {/* Tejadillo del porche frontal */}
      <group position={[-0.36, 1.32, 1.24]}>
        <mesh rotation={[0.32, 0, 0]} castShadow>
          <boxGeometry args={[0.92, 0.08, 0.66]} />
          <meshStandardMaterial color="#eef4fb" roughness={0.78} />
        </mesh>
        {/* Dos columnas de madera */}
        <mesh position={[-0.38, -0.58, 0.24]} castShadow>
          <cylinderGeometry args={[0.04, 0.045, 1.15, 8]} />
          <meshStandardMaterial color="#47281a" roughness={0.82} />
        </mesh>
        <mesh position={[0.38, -0.58, 0.24]} castShadow>
          <cylinderGeometry args={[0.04, 0.045, 1.15, 8]} />
          <meshStandardMaterial color="#47281a" roughness={0.82} />
        </mesh>
        {/* Farol colgante del porche */}
        <mesh position={[0, -0.14, 0.18]}>
          <sphereGeometry args={[0.075, 12, 12]} />
          <meshStandardMaterial
            color="#fff0c2"
            emissive="#ffbb5c"
            emissiveIntensity={2.6}
          />
        </mesh>
      </group>

      {/* Ventana iluminada frontal derecha */}
      <CabinWindow position={[0.52, 0.96, 0.92]} />
      {/* Ventana circular del ático */}
      <group position={[0, 1.88, 0.92]}>
        <mesh>
          <circleGeometry args={[0.2, 20]} />
          <meshStandardMaterial
            color="#ffe5a3"
            emissive="#ffae42"
            emissiveIntensity={2.2}
          />
        </mesh>
        <mesh position={[0, 0, 0.01]}>
          <torusGeometry args={[0.21, 0.03, 10, 24]} />
          <meshStandardMaterial color="#3c2216" roughness={0.8} />
        </mesh>
      </group>

      {/* Ventanas laterales cálidas */}
      <CabinWindow position={[1.12, 0.96, 0.0]} rotationY={Math.PI / 2} />
      <CabinWindow position={[-1.12, 0.96, 0.0]} rotationY={-Math.PI / 2} />

      {/* Luz cálida de hogar que baña la nieve alrededor de la cabaña */}
      <pointLight
        ref={hearthLightRef}
        position={[0.1, 1.15, 1.65]}
        color="#ffae57"
        intensity={4.6}
        distance={8.5}
        decay={1.8}
      />
    </group>
  );
});

interface CabinWindowProps {
  position: [number, number, number];
  rotationY?: number;
}

function CabinWindow({ position, rotationY = 0 }: CabinWindowProps) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Cristal cálido iluminado desde el interior */}
      <mesh>
        <planeGeometry args={[0.54, 0.54]} />
        <meshStandardMaterial
          color="#ffe39d"
          emissive="#ffad42"
          emissiveIntensity={2.35}
          roughness={0.2}
        />
      </mesh>
      {/* Cruz interior de madera */}
      <mesh position={[0, 0, 0.018]}>
        <boxGeometry args={[0.56, 0.045, 0.03]} />
        <meshStandardMaterial color="#3a2115" roughness={0.82} />
      </mesh>
      <mesh position={[0, 0, 0.018]}>
        <boxGeometry args={[0.045, 0.56, 0.03]} />
        <meshStandardMaterial color="#3a2115" roughness={0.82} />
      </mesh>
      {/* Marco exterior */}
      <mesh position={[0, -0.3, 0.045]}>
        <boxGeometry args={[0.68, 0.075, 0.11]} />
        <meshStandardMaterial color="#eef4fc" roughness={0.78} />
      </mesh>
      <mesh position={[0, 0.3, 0.02]}>
        <boxGeometry args={[0.64, 0.06, 0.06]} />
        <meshStandardMaterial color="#3a2115" roughness={0.82} />
      </mesh>
    </group>
  );
}
