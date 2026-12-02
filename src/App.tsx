import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Grid2x2, Lock, Sparkles } from "lucide-react";
import { DaysDrawer } from "./components/DaysDrawer";
import { LockedDayModal } from "./components/LockedDayModal";
import { SparkleConfetti } from "./components/SparkleConfetti";
import { SurpriseModal } from "./components/SurpriseModal";
import { TopBar } from "./components/TopBar";
import { ADVENT_DAY_MAP } from "./data/adventData";
import { useAdventState } from "./hooks/useAdventState";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { AdventScene } from "./scene/AdventScene";
import { ambientMusic } from "./utils/ambientMusic";
import {
  formatFriendlyCountdown,
  getCountdownToDay,
} from "./utils/adventDate";

export function App() {
  const {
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
  } = useAdventState();

  const reducedMotion = useReducedMotion();

  const [hoveredDay, setHoveredDay] = useState<number | null>(null);
  const [openingDay, setOpeningDay] = useState<number | null>(null);
  const [activeDay, setActiveDay] = useState<number | null>(null);
  const [lockedDay, setLockedDay] = useState<number | null>(null);
  const [lockedShake, setLockedShake] = useState<{
    day: number;
    token: number;
  } | null>(null);
  const [confettiState, setConfettiState] = useState<{
    key: number;
    color: string;
  }>({ key: 0, color: "#e4b96c" });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [focusDay, setFocusDay] = useState<number | null>(null);

  const openTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
      }
    };
  }, []);

  const handleSelectDay = useCallback(
    (day: number) => {
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
        openTimerRef.current = null;
      }

      setFocusDay(day);

      if (!checkUnlocked(day)) {
        ambientMusic.playLockedTap();
        setLockedShake((prev) => ({
          day,
          token: (prev?.token ?? 0) + 1,
        }));
        setLockedDay(day);
        return;
      }

      const dayData = ADVENT_DAY_MAP.get(day);
      ambientMusic.playOpenChime();
      setOpeningDay(day);

      // Dejamos disfrutar la apertura animada de la tapa 3D antes de desplegar la tarjeta
      const delayMs = reducedMotion ? 80 : 480;
      openTimerRef.current = window.setTimeout(() => {
        markDayOpened(day);
        setActiveDay(day);
        setConfettiState((prev) => ({
          key: prev.key + 1,
          color: dayData?.accentColor ?? "#e4b96c",
        }));
      }, delayMs);
    },
    [checkUnlocked, markDayOpened, reducedMotion]
  );

  const handleCloseSurprise = useCallback(() => {
    setActiveDay(null);
    setOpeningDay(null);
  }, []);

  const handleCloseLocked = useCallback(() => {
    setLockedDay(null);
  }, []);

  const activeDayData = activeDay ? (ADVENT_DAY_MAP.get(activeDay) ?? null) : null;

  const hoverSummary = useMemo(() => {
    if (hoveredDay === null) return null;
    const unlocked = checkUnlocked(hoveredDay);
    const opened = openedDays.has(hoveredDay);
    if (opened) {
      return {
        label: `Día ${hoveredDay} · Sorpresa abierta`,
        tone: "opened" as const,
      };
    }
    if (unlocked) {
      return {
        label: `Día ${hoveredDay} · Toca para abrir`,
        tone: "available" as const,
      };
    }
    return {
      label: `Día ${hoveredDay} · ${formatFriendlyCountdown(getCountdownToDay(hoveredDay))}`,
      tone: "locked" as const,
    };
  }, [hoveredDay, checkUnlocked, openedDays]);

  return (
    <main className="app-viewport">
      {/* Escena 3D interactiva a pantalla completa */}
      <AdventScene
        openedDays={openedDays}
        openingDay={openingDay}
        lockedShake={lockedShake}
        previewMode={previewMode}
        isDayUnlocked={checkUnlocked}
        reducedMotion={reducedMotion}
        onSelectDay={handleSelectDay}
        onHoverDay={setHoveredDay}
        focusDay={focusDay}
      />

      {/* Barra superior discreta */}
      <TopBar
        openedCount={openedCount}
        previewMode={previewMode}
        showPreviewToggle={showPreviewToggle}
        isMusicPlaying={isMusicPlaying}
        onTogglePreviewMode={togglePreviewMode}
        onToggleMusic={toggleMusic}
      />

      {/* Franja inferior sutil: estado hover + acceso directo a los 24 días */}
      <footer className="hud-bottom">
        <div
          className={`status-pill ${hoverSummary ? `tone-${hoverSummary.tone}` : ""}`}
          aria-live="polite"
        >
          {hoverSummary ? (
            <>
              {hoverSummary.tone === "locked" ? (
                <Lock size={14} aria-hidden="true" />
              ) : (
                <Sparkles size={14} aria-hidden="true" />
              )}
              <span>{hoverSummary.label}</span>
            </>
          ) : (
            <span>Arrastra para explorar · Toca una cajita numerada</span>
          )}
        </div>

        <button
          type="button"
          className="index-btn"
          onClick={() => setDrawerOpen(true)}
          aria-label="Abrir lista rápida de los 24 días"
        >
          <Grid2x2 size={16} aria-hidden="true" />
          <span>Días 1–24</span>
        </button>
      </footer>

      {/* Confeti y destellos dorados al abrir una sorpresa */}
      <SparkleConfetti
        triggerKey={confettiState.key}
        accentColor={confettiState.color}
        disabled={reducedMotion}
      />

      {/* Modal editorial glassmorphism para días desbloqueados */}
      <SurpriseModal
        dayData={activeDayData}
        isRedeemed={activeDay !== null && redeemedDays.has(activeDay)}
        onToggleRedeem={toggleCouponRedeemed}
        onClose={handleCloseSurprise}
      />

      {/* Modal cariñoso con cuenta regresiva para días futuros */}
      <LockedDayModal day={lockedDay} onClose={handleCloseLocked} />

      {/* Índice accesible 1–24 (ideal para teclado y celular) */}
      <DaysDrawer
        open={drawerOpen}
        openedDays={openedDays}
        isDayUnlocked={checkUnlocked}
        onSelectDay={handleSelectDay}
        onClose={() => setDrawerOpen(false)}
      />
    </main>
  );
}

export default App;
