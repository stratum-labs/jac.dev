export type Session = {
  userId: string;
  name: string;
};

/**
 * The signed-in user, or null. There is no auth backend yet, so every visitor
 * is signed out. This is the one seam to replace when auth lands; callers
 * already render under <Suspense> so a cookie read here stays streaming-safe.
 */
export async function getSession(): Promise<Session | null> {
  return null;
}
