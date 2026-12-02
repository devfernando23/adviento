import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ADVENT_CONFIG, DEFAULT_OPENED_DAYS } from "../data/adventData";
import {
  saveAdventCloudState,
  subscribeAdventCloudState,
} from "../lib/adventSync";
import { ambientMusic } from "../utils/ambientMusic";
import { isDayUnlocked } from "../utils/adventDate";
import {
  loadOpenedDays,
  loadPreviewMode,
  loadRedeemedDays,
  resolvePublicUrl,
  saveOpenedDays,
  savePreviewMode,
  saveRedeemedDays,
} from "../utils/storage";

const DEFAULT_OPENED_SET = new Set<number>(DEFAULT_OPENED_DAYS);

function canUsePreviewControls(): boolean {
  if (typeof window === "undefined") return false;
  const host = window.location.hostname;
  if (host === "localhost" || host === "127.0.0.1") {
    return true;
  }
  const params = new URLSearchParams(window.location.search);
  const key = ADVENT_CONFIG.previewQueryParam;
  return params.has(key) && params.get(key) !== "0" && params.get(key) !== "false";
}

export function useAdventState() {
  const showPreviewToggle = useMemo(() => canUsePreviewControls(), []);

  const [openedDays, setOpenedDays] = useState<Set<number>>(
    () => new Set([...DEFAULT_OPENED_DAYS, ...loadOpenedDays()])
  );
  const [redeemedDays, setRedeemedDays] = useState<Set<number>>(
    () => new Set(loadRedeemedDays())
  );
  const [previewMode, setPreviewMode] = useState<boolean>(() =>
    showPreviewToggle ? loadPreviewMode() : false
  );
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(false);

  const openedDaysRef = useRef(openedDays);
  const redeemedDaysRef = useRef(redeemedDays);
  const previewModeRef = useRef(previewMode);

  openedDaysRef.current = openedDays;
  redeemedDaysRef.current = redeemedDays;
  previewModeRef.current = previewMode;

  // Sincronización en tiempo real con Firestore (`advent/state`)
  useEffect(() => {
    const unsubscribe = subscribeAdventCloudState(
      (cloudState) => {
        if (!cloudState) return;
        const mergedOpened = new Set<number>([
          ...DEFAULT_OPENED_DAYS,
          ...cloudState.openedDays,
        ]);
        const nextRedeemed = new Set<number>(cloudState.redeemedDays);

        setOpenedDays(mergedOpened);
        setRedeemedDays(nextRedeemed);
        saveOpenedDays(mergedOpened);
        saveRedeemedDays(nextRedeemed);
      },
      (error) => {
        console.warn("Firestore sync fallback to localStorage:", error.message);
      }
    );

    return () => unsubscribe();
  }, []);

  const togglePreviewMode = useCallback(() => {
    if (!showPreviewToggle) return;
    setPreviewMode((prev) => {
      const next = !prev;
      savePreviewMode(next);
      return next;
    });
  }, [showPreviewToggle]);

  const markDayOpened = useCallback((day: number) => {
    if (openedDaysRef.current.has(day)) return;
    const nextOpened = new Set(openedDaysRef.current);
    nextOpened.add(day);
    setOpenedDays(nextOpened);

    // En Modo Vista Previa no sobrescribimos el progreso real en la nube
    if (!previewModeRef.current) {
      saveOpenedDays(nextOpened);
      void saveAdventCloudState(nextOpened, redeemedDaysRef.current).catch(
        (err) => console.warn("No se pudo guardar en Firestore:", err)
      );
    }
  }, []);

  const toggleCouponRedeemed = useCallback((day: number) => {
    const nextRedeemed = new Set(redeemedDaysRef.current);
    if (nextRedeemed.has(day)) {
      nextRedeemed.delete(day);
    } else {
      nextRedeemed.add(day);
    }
    setRedeemedDays(nextRedeemed);

    if (!previewModeRef.current) {
      saveRedeemedDays(nextRedeemed);
      void saveAdventCloudState(openedDaysRef.current, nextRedeemed).catch(
        (err) => console.warn("No se pudo guardar cupón en Firestore:", err)
      );
    }
  }, []);

  const toggleMusic = useCallback(() => {
    setIsMusicPlaying((prev) => {
      if (prev) {
        ambientMusic.stop();
        return false;
      }
      ambientMusic.start(resolvePublicUrl(ADVENT_CONFIG.customMusicUrl));
      return true;
    });
  }, []);

  const checkUnlocked = useCallback(
    (day: number) =>
      DEFAULT_OPENED_SET.has(day) || isDayUnlocked(day, previewMode),
    [previewMode]
  );

  useEffect(() => {
    return () => {
      ambientMusic.stop();
    };
  }, []);

  const openedCount = openedDays.size;

  return useMemo(
    () => ({
      openedDays,
      openedCount,
      redeemedDays,
      previewMode,
      showPreviewToggle,
      isMusicPlaying,
      togglePreviewMode,
      markDayOpened,
      toggleCouponRedeemed,
      toggleMusic,
      checkUnlocked,
    }),
    [
      openedDays,
      openedCount,
      redeemedDays,
      previewMode,
      showPreviewToggle,
      isMusicPlaying,
      togglePreviewMode,
      markDayOpened,
      toggleCouponRedeemed,
      toggleMusic,
      checkUnlocked,
    ]
  );
}
