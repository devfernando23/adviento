import { memo, useEffect, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { ChristmasTree } from "./ChristmasTree";
import { GiftBox } from "./GiftBox";
import { GIFT_PLACEMENTS } from "./giftLayout";
import { SnowIsland } from "./SnowIsland";
import { SnowParticles } from "./SnowParticles";
import { WinterCabin } from "./WinterCabin";

export interface AdventSceneProps {
  openedDays: ReadonlySet<number>;
  openingDay: number | null;
  lockedShake: { day: number; token: number } | null;
  previewMode: boolean;
  isDayUnlocked: (day: number) => boolean;
  reducedMotion: boolean;
  onSelectDay: (day: number) => void;
  onHoverDay: (day: number | null) => void;
  focusDay: number | null;
}

/**
 * Ajusta automáticamente la distancia de cámara según orientación/pantalla
 * para que toda la escena 3D se vea perfecta en celular vertical y desktop.
 */
function ResponsiveCameraRig({
  controlsRef,
  focusDay,
}: {
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
  focusDay: number | null;
}) {
  const { camera, size } = useThree();
  const layoutModeRef = useRef<"portrait" | "compact" | "wide" | null>(null);

  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    const nextMode: "portrait" | "compact" | "wide" =
      aspect < 0.85 ? "portrait" : aspect < 1.15 ? "compact" : "wide";

    if (layoutModeRef.current !== nextMode) {
      layoutModeRef.current = nextMode;
      if (nextMode === "portrait") {
        camera.position.set(0, 11.4, 19.2);
      } else if (nextMode === "compact") {
        camera.position.set(0, 8.8, 15.0);
      } else {
        camera.position.set(0.4, 7.2, 13.4);
      }
      camera.lookAt(0, 0.75, 0);
      controlsRef.current?.update();
    }
  }, [camera, size.width, size.height, controlsRef]);

  // Si el usuario elige un día desde el índice rápido, giramos suavemente hacia esa cajita
  useEffect(() => {
    if (!focusDay || !controlsRef.current) return;
    const placement = GIFT_PLACEMENTS.find((p) => p.day === focusDay);
    if (!placement) return;

    const [x, , z] = placement.position;
    const dist = Math.hypot(camera.position.x, camera.position.z);
    const angle = Math.atan2(x, z);
    const targetDist = Math.max(9.5, Math.min(dist, 14.5));

    camera.position.set(
      Math.sin(angle) * targetDist,
      Math.max(5.8, Math.min(camera.position.y, 8.5)),
      Math.cos(angle) * targetDist
    );
    controlsRef.current.target.set(0, 0.75, 0);
    controlsRef.current.update();
  }, [focusDay, camera, controlsRef]);

  return null;
}

export const AdventScene = memo(function AdventScene({
  openedDays,
  openingDay,
  lockedShake,
  previewMode,
  isDayUnlocked,
  reducedMotion,
  onSelectDay,
  onHoverDay,
  focusDay,
}: AdventSceneProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  return (
    <div className="canvas-shell" aria-label="Escena 3D interactiva del Calendario de Adviento">
      <Canvas
        shadows="percentage"
        dpr={[1, 2]}
        camera={{ position: [0.4, 7.2, 13.4], fov: 42, near: 0.1, far: 100 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#070d18"]} />
        <fog attach="fog" args={["#08101e", 17, 36]} />

        {/* Iluminación invernal cálida + reflejo lunar frío */}
        <ambientLight intensity={0.34} color="#c5d6f0" />
        <hemisphereLight args={["#95b3df", "#2d1d14", 0.65]} />

        {/* Luz principal suave de luna invernal con sombras */}
        <directionalLight
          position={[8, 13, 9]}
          intensity={1.35}
          color="#ffe6c4"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-camera-near={1}
          shadow-camera-far={34}
          shadow-camera-left={-9}
          shadow-camera-right={9}
          shadow-camera-top={9}
          shadow-camera-bottom={-9}
          shadow-bias={-0.0004}
        />

        {/* Contraluz fría azulada para perfilar los pinos y la nieve */}
        <directionalLight
          position={[-8, 6, -9]}
          intensity={0.62}
          color="#7ba4db"
        />

        {/* Escenario central */}
        <SnowIsland />
        <WinterCabin reducedMotion={reducedMotion} />
        <ChristmasTree reducedMotion={reducedMotion} />
        <SnowParticles reducedMotion={reducedMotion} />

        {/* 24 cajitas numeradas alrededor */}
        <group>
          {GIFT_PLACEMENTS.map((placement) => {
            const unlocked = previewMode || isDayUnlocked(placement.day);
            const opened = openedDays.has(placement.day);
            const opening = openingDay === placement.day;
            const shakeToken =
              lockedShake && lockedShake.day === placement.day
                ? lockedShake.token
                : 0;

            return (
              <GiftBox
                key={placement.day}
                placement={placement}
                isUnlocked={unlocked}
                isOpened={opened}
                isOpening={opening}
                shakeToken={shakeToken}
                reducedMotion={reducedMotion}
                onSelect={onSelectDay}
                onHoverChange={onHoverDay}
              />
            );
          })}
        </group>

        {/* Controles suaves para mouse y gestos táctiles */}
        <OrbitControls
          ref={controlsRef}
          makeDefault
          enableDamping
          dampingFactor={0.07}
          enablePan={false}
          target={[0, 0.75, 0]}
          minDistance={7.2}
          maxDistance={22}
          minPolarAngle={0.34}
          maxPolarAngle={Math.PI / 2 - 0.14}
          rotateSpeed={0.68}
          zoomSpeed={0.85}
          autoRotate={!reducedMotion && openingDay === null}
          autoRotateSpeed={0.28}
        />

        <ResponsiveCameraRig controlsRef={controlsRef} focusDay={focusDay} />
      </Canvas>
    </div>
  );
});
