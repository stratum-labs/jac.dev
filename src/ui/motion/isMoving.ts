/** Whether Base UI is moving a part in or out, so it's drawn at its hidden end. */
export function isMoving(status: string | undefined): boolean {
  return status === "starting" || status === "ending";
}
