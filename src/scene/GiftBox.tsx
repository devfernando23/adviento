import { memo, useEffect, useMemo, useRef, useState } from "react";
import { ThreeEvent, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { GiftPlacement } from "./giftLayout";
import { BadgeState, getNumberBadgeTexture } from "./numberTexture";

export interface GiftBoxProps {
  placement: GiftPlacement;
  isUnlocked: boolean;
  isOpened: boolean;
  isOpening: boolean;
  shakeToken: number;
  reducedMotion: boolean;
  onSelect: (day: number) => void;
  onHoverChange: (day: number | null) => void;
}

export const GiftBox = memo(function GiftBox({
  placement,
  isUnlocked,
  isOpened,
  isOpening,
  shakeToken,
  reducedMotion,
  onSelect,
  onHoverChange,
}: GiftBoxProps) {
  const { day, position, rotationY, size, wrapColor, ribbonColor, isGrandFinale } =
    placement;
  const [width, height, depth] = size;

  const rootRef = useRef<THREE.Group | null>(null);
  const lidPivotRef = useRef<THREE.Group | null>(null);
  const glowRingRef = useRef<THREE.Mesh | null>(null);
  const innerOrbRef = useRef<THREE.Mesh | null>(null);
  const shakeStartRef = useRef<number>(-10);

  const [hovered, setHovered] = useState(false);

  // Al dispararse un intento en un día bloqueado, iniciamos un suave temblor
  useEffect(() => {
    if (shakeToken > 0) {
      shakeStartRef.current = performance.now() / 1000;
    }
  }, [shakeToken]);

  useEffect(() => {
    return () => {
      if (hovered) {
        document.body.style.cursor = "auto";
      }
    };
  }, [hovered]);

  const badgeState: BadgeState = hovered
    ? "hovered"
    : isOpened
      ? "opened"
      : isUnlocked
        ? "available"
        : "locked";

  const badgeTexture = useMemo(
    () => getNumberBadgeTexture(day, badgeState),
    [day, badgeState]
  );

  const lidHeight = 0.14;
  const baseHeight = height - lidHeight * 0.45;
  const badgeRadius = Math.min(width, baseHeight) * 0.34;
  const topBadgeRadius = Math.min(width, depth) * 0.25;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const damp = reducedMotion ? 1 : 1 - Math.exp(-9 * dt);
    const lidDamp = reducedMotion ? 1 : 1 - Math.exp(-6.5 * dt);

    if (rootRef.current) {
      const targetY = hovered
        ? 0.19
        : isOpening
          ? 0.12
          : isOpened && !reducedMotion
            ? 0.03 + Math.sin(t * 1.9 + day) * 0.02
            : 0;
      const targetScale = hovered ? 1.09 : isOpening ? 1.05 : 1;

      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        targetY,
        damp
      );
      const nextScale = THREE.MathUtils.lerp(
        rootRef.current.scale.x,
        targetScale,
        damp
      );
      rootRef.current.scale.setScalar(nextScale);

      // Sacudida suave si el usuario tocó una cajita bloqueada
      const sinceShake = performance.now() / 1000 - shakeStartRef.current;
      if (!reducedMotion && sinceShake >= 0 && sinceShake < 0.48) {
        const decay = 1 - sinceShake / 0.48;
        rootRef.current.rotation.z =
          Math.sin(sinceShake * 38) * 0.13 * decay;
      } else {
        rootRef.current.rotation.z = THREE.MathUtils.lerp(
          rootRef.current.rotation.z,
          0,
          damp
        );
      }
    }

    // Animación suave de apertura de la tapa con bisagra trasera
    if (lidPivotRef.current) {
      const targetLidAngle = isOpening
        ? -1.78
        : isOpened
          ? -0.52
          : hovered && isUnlocked
            ? -0.14
            : 0;
      lidPivotRef.current.rotation.x = THREE.MathUtils.lerp(
        lidPivotRef.current.rotation.x,
        targetLidAngle,
        lidDamp
      );
    }

    // Halo dorado pulsante en días ya abiertos
    if (glowRingRef.current) {
      const pulse = reducedMotion ? 1 : 0.94 + Math.sin(t * 2.4 + day) * 0.08;
      glowRingRef.current.scale.set(pulse, pulse, 1);
    }

    if (innerOrbRef.current && (isOpened || isOpening)) {
      const bob = reducedMotion ? 0 : Math.sin(t * 2.8 + day) * 0.04;
      innerOrbRef.current.position.y =
        baseHeight * (isOpening ? 0.98 : 0.72) + bob;
    }
  });

  const handlePointerOver = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    setHovered(true);
    document.body.style.cursor = "pointer";
    onHoverChange(day);
  };

  const handlePointerOut = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    setHovered(false);
    document.body.style.cursor = "auto";
    onHoverChange(null);
  };

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    // Ignorar si el usuario arrastró para rotar la cámara (mouse o dedo)
    if (event.delta > 6) return;
    onSelect(day);
  };

  const boxMaterialColor = isOpened
    ? "#a6752d"
    : !isUnlocked
      ? wrapColor
      : wrapColor;

  const ribbonEmissive = isOpened
    ? "#ffbe4f"
    : hovered
      ? "#f0c979"
      : isGrandFinale
        ? "#c98b2c"
        : "#000000";

  const ribbonEmissiveIntensity = isOpened
    ? 0.9
    : hovered
      ? 0.55
      : isGrandFinale
        ? 0.35
        : 0;

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Halo dorado distintivo en la nieve para días ya abiertos */}
      {(isOpened || isOpening) ? (
        <mesh
          ref={glowRingRef}
          position={[0, 0.018, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[Math.max(width, depth) * 0.52, Math.max(width, depth) * 0.78, 32]} />
          <meshBasicMaterial
            color="#ffd479"
            transparent
            opacity={isOpening ? 0.75 : 0.42}
            depthWrite={false}
          />
        </mesh>
      ) : null}

      <group
        ref={rootRef}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        {/* Base de la caja */}
        <mesh
          position={[0, baseHeight / 2, 0]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[width, baseHeight, depth]} />
          <meshStandardMaterial
            color={boxMaterialColor}
            roughness={isOpened ? 0.34 : isUnlocked ? 0.52 : 0.72}
            metalness={isOpened ? 0.38 : 0.12}
            emissive={
              isOpened
                ? "#7c4c12"
                : hovered
                  ? "#3b2812"
                  : "#000000"
            }
            emissiveIntensity={isOpened ? 0.65 : hovered ? 0.45 : 0}
          />
        </mesh>

        {/* Listones verticales en cruz */}
        <mesh position={[0, baseHeight / 2, 0]} castShadow>
          <boxGeometry args={[width + 0.022, baseHeight + 0.004, 0.11]} />
          <meshStandardMaterial
            color={isOpened ? "#f7d484" : ribbonColor}
            metalness={0.62}
            roughness={0.28}
            emissive={ribbonEmissive}
            emissiveIntensity={ribbonEmissiveIntensity}
          />
        </mesh>
        <mesh position={[0, baseHeight / 2, 0]} castShadow>
          <boxGeometry args={[0.11, baseHeight + 0.004, depth + 0.022]} />
          <meshStandardMaterial
            color={isOpened ? "#f7d484" : ribbonColor}
            metalness={0.62}
            roughness={0.28}
            emissive={ribbonEmissive}
            emissiveIntensity={ribbonEmissiveIntensity}
          />
        </mesh>

        {/* Brillo interior dorado visible al abrir la cajita */}
        {(isOpened || isOpening) ? (
          <mesh ref={innerOrbRef} position={[0, baseHeight * 0.72, 0]}>
            <sphereGeometry args={[Math.min(width, depth) * 0.24, 16, 16]} />
            <meshStandardMaterial
              color="#fff2c2"
              emissive="#ffca57"
              emissiveIntensity={isOpening ? 3.2 : 2.1}
              transparent
              opacity={0.92}
            />
          </mesh>
        ) : null}

        {/* Medallón numérico frontal (mirando hacia el exterior del círculo) */}
        <mesh position={[0, baseHeight * 0.52, depth / 2 + 0.016]}>
          <circleGeometry args={[badgeRadius, 28]} />
          <meshStandardMaterial
            map={badgeTexture}
            transparent
            roughness={0.38}
            metalness={isOpened ? 0.22 : 0.12}
            emissive={hovered || isOpened ? "#ffcf6e" : "#000000"}
            emissiveIntensity={hovered ? 0.16 : isOpened ? 0.08 : 0}
          />
        </mesh>

        {/* Tapa articulada con bisagra en el borde trasero (-depth / 2) */}
        <group
          ref={lidPivotRef}
          position={[0, baseHeight, -depth / 2]}
        >
          <group position={[0, lidHeight / 2, depth / 2]}>
            {/* Cuerpo de la tapa */}
            <mesh castShadow receiveShadow>
              <boxGeometry args={[width + 0.06, lidHeight, depth + 0.06]} />
              <meshStandardMaterial
                color={boxMaterialColor}
                roughness={isOpened ? 0.3 : 0.48}
                metalness={isOpened ? 0.4 : 0.14}
                emissive={isOpened ? "#875415" : hovered ? "#3b2812" : "#000000"}
                emissiveIntensity={isOpened ? 0.65 : hovered ? 0.45 : 0}
              />
            </mesh>

            {/* Listones cruzados de la tapa */}
            <mesh>
              <boxGeometry args={[width + 0.08, lidHeight + 0.016, 0.115]} />
              <meshStandardMaterial
                color={isOpened ? "#f7d484" : ribbonColor}
                metalness={0.65}
                roughness={0.26}
                emissive={ribbonEmissive}
                emissiveIntensity={ribbonEmissiveIntensity}
              />
            </mesh>
            <mesh>
              <boxGeometry args={[0.115, lidHeight + 0.016, depth + 0.08]} />
              <meshStandardMaterial
                color={isOpened ? "#f7d484" : ribbonColor}
                metalness={0.65}
                roughness={0.26}
                emissive={ribbonEmissive}
                emissiveIntensity={ribbonEmissiveIntensity}
              />
            </mesh>

            {/* Lazos / moño superior */}
            <mesh
              position={[-0.1, lidHeight * 0.72, -0.05]}
              rotation={[0.25, 0.35, 0.55]}
            >
              <torusGeometry args={[0.095, 0.026, 8, 16]} />
              <meshStandardMaterial
                color={isOpened ? "#fae09c" : ribbonColor}
                metalness={0.65}
                roughness={0.25}
                emissive={ribbonEmissive}
                emissiveIntensity={ribbonEmissiveIntensity}
              />
            </mesh>
            <mesh
              position={[0.1, lidHeight * 0.72, -0.05]}
              rotation={[0.25, -0.35, -0.55]}
            >
              <torusGeometry args={[0.095, 0.026, 8, 16]} />
              <meshStandardMaterial
                color={isOpened ? "#fae09c" : ribbonColor}
                metalness={0.65}
                roughness={0.25}
                emissive={ribbonEmissive}
                emissiveIntensity={ribbonEmissiveIntensity}
              />
            </mesh>

            {/* Sello numérico superior para lectura cómoda desde ángulos altos */}
            <mesh
              position={[0, lidHeight / 2 + 0.012, depth * 0.16]}
              rotation={[-Math.PI / 2, 0, 0]}
            >
              <circleGeometry args={[topBadgeRadius, 24]} />
              <meshStandardMaterial
                map={badgeTexture}
                transparent
                roughness={0.38}
                metalness={isOpened ? 0.22 : 0.12}
                emissive={hovered || isOpened ? "#ffcf6e" : "#000000"}
                emissiveIntensity={hovered ? 0.16 : isOpened ? 0.08 : 0}
              />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
});
