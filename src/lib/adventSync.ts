import {
  doc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  type Unsubscribe,
} from "firebase/firestore";
import { db } from "./firebase";

export interface AdventCloudState {
  openedDays: number[];
  redeemedDays: number[];
}

const ADVENT_STATE_REF = doc(db, "advent", "state");

function sanitizeDays(value: unknown): number[] {
  if (!Array.isArray(value)) return [];
  const valid = value.filter(
    (n): n is number =>
      typeof n === "number" && Number.isInteger(n) && n >= 1 && n <= 24
  );
  return Array.from(new Set(valid)).sort((a, b) => a - b);
}

/**
 * Escucha en tiempo real el documento `advent/state` en Firestore.
 * Si el documento aún no existe en la base de datos, devuelve `null`.
 */
export function subscribeAdventCloudState(
  onUpdate: (state: AdventCloudState | null) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  return onSnapshot(
    ADVENT_STATE_REF,
    (snapshot) => {
      if (!snapshot.exists()) {
        onUpdate(null);
        return;
      }
      const data = snapshot.data();
      onUpdate({
        openedDays: sanitizeDays(data.openedDays),
        redeemedDays: sanitizeDays(data.redeemedDays),
      });
    },
    (error) => {
      onError?.(error);
    }
  );
}

/**
 * Guarda el estado exacto en `advent/state` cumpliendo el esquema de firestore.rules.
 */
export async function saveAdventCloudState(
  openedDays: Iterable<number>,
  redeemedDays: Iterable<number>
): Promise<void> {
  const cleanOpened = sanitizeDays(Array.from(openedDays));
  const cleanRedeemed = sanitizeDays(Array.from(redeemedDays));

  await setDoc(ADVENT_STATE_REF, {
    openedDays: cleanOpened,
    redeemedDays: cleanRedeemed,
    updatedAt: serverTimestamp(),
  });
}
