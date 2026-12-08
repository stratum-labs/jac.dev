import { floorSceneLayout } from "@/site/floorScene/floorSceneLayout";

const { gravity: GRAVITY } = floorSceneLayout;
const BALL = floorSceneLayout.ball.radius;
/** Held out of frame for a beat, then dropped from this high above the floor. */
const HOLD = 0.9;
const DROP = 3.2;
/** Share of its speed the ball keeps through each bounce: lively rubber. */
const KEEP = 0.7;
/** Bounces slower than this rise too little to see: the ball is down. */
const SETTLED = 0.6;
/**
 * Each landing holds the ball on the floor this long while it squashes and
 * springs back. A real one is over in milliseconds; this lasts a few frames.
 */
const CONTACT = 0.06;
/** How far the hardest landing flattens it, as a share of its height. */
const SQUASH = 0.1;
/** A leaking ball, once still, slumps as the air goes: fast at first, slowing as the pressure drops. */
const LEAK_AFTER = 0.6;
const LEAK_TIME = 0.9;

/** One stretch of the ball's bounce: falling from the drop, on the floor, or in the air between landings. */
type Phase = { kind: "fall" | "contact" | "flight"; start: number; end: number; speed: number };

/**
 * The ball's drop, worked through landing by landing: held out of frame,
 * dropped, bouncing lower each time while it carries sideways speed, then
 * rolling on and slowly to a stop; and, with a slow leak, going flat.
 */
export class BallFlight {
  /** How fast it rolls along the floor through its bounces, and how fast that dies once it is down. */
  static readonly rollSpeed = 0.3;
  /** How fast that roll slows once it is down, in units a second squared. */
  static readonly rollDrag = 0.15;

  /** Seconds from the release until it first lands. */
  readonly fall: number;
  /** How far it travels along the floor in all. */
  readonly travelled: number;
  /** Seconds from the start until it is still. */
  readonly stillFrom: number;
  /** How far it has turned about x by the time it stops, so it goes flat in the floor's frame whichever way up it lies. */
  readonly restTurn: number;
  private readonly phases: ReadonlyArray<Phase>;
  private readonly bouncing: number;
  private readonly rollStop = BallFlight.rollSpeed / BallFlight.rollDrag;

  constructor() {
    // A contact's speed is how fast the ball met the floor; a flight's, how fast it left it.
    const fall = Math.sqrt((2 * DROP) / GRAVITY);
    const phases: Phase[] = [{ kind: "fall", start: 0, end: fall, speed: 0 }];
    let at = fall;
    let landing = GRAVITY * fall;
    for (;;) {
      phases.push({ kind: "contact", start: at, end: (at += CONTACT), speed: landing });
      const speed = landing * KEEP;
      if (speed < SETTLED) break;
      phases.push({ kind: "flight", start: at, end: (at += (2 * speed) / GRAVITY), speed });
      landing = speed;
    }
    this.phases = phases;
    this.fall = fall;
    this.bouncing = phases[phases.length - 1].end;
    this.travelled = BallFlight.rollSpeed * this.bouncing + 0.5 * BallFlight.rollSpeed * this.rollStop;
    this.stillFrom = HOLD + this.bouncing + this.rollStop;
    this.restTurn = -(this.travelled - BallFlight.rollSpeed * fall) / BALL;
  }

  /** How high its underside is off the floor `time` seconds in, and how squashed it is: only while on the floor, harder the harder it landed. */
  bounce(time: number): { height: number; squash: number } {
    const sinceDrop = time - HOLD;
    if (sinceDrop < 0) return { height: DROP, squash: 0 };
    const phase = this.phases.find(({ end }) => sinceDrop < end);
    if (!phase) return { height: 0, squash: 0 };
    const into = sinceDrop - phase.start;
    if (phase.kind === "fall") return { height: DROP - 0.5 * GRAVITY * into * into, squash: 0 };
    if (phase.kind === "flight") return { height: phase.speed * into - 0.5 * GRAVITY * into * into, squash: 0 };
    return { height: 0, squash: SQUASH * (phase.speed / this.phases[1].speed) * Math.sin((Math.PI * into) / CONTACT) };
  }

  /** How far it has moved along the floor `time` seconds in: steadily while it bounces, then slowing to a stop. */
  travel(time: number): number {
    const { rollSpeed, rollDrag } = BallFlight;
    const sinceDrop = time - HOLD;
    if (sinceDrop <= 0) return 0;
    if (sinceDrop < this.bouncing) return rollSpeed * sinceDrop;
    const rolled = Math.min(sinceDrop - this.bouncing, this.rollStop);
    return rollSpeed * this.bouncing + rollSpeed * rolled - 0.5 * rollDrag * rolled * rolled;
  }

  /** How far a leaking ball has gone flat `time` seconds in, from 0 (round) to 1 (as flat as it goes). */
  leaked(time: number): number {
    const sinceLeak = time - this.stillFrom - LEAK_AFTER;
    return sinceLeak <= 0 ? 0 : 1 - Math.exp(-sinceLeak / LEAK_TIME);
  }
}
