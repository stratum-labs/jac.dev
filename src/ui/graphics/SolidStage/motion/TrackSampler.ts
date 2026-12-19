import { type BakedTrack, sampleTrack } from "@/ui/graphics/SolidStage/motion/sampleTrack";

/**
 * A baked track, sampled at most once for each moment: a frame asks where a
 * piece is for its pose and again for its contact shadow, both at the same
 * time, and the second asking reads the first's sample.
 */
export class TrackSampler {
  private sampledAt: number | undefined;
  private sample: ReturnType<typeof sampleTrack> | undefined;

  /**
   * @param track The recorded motion.
   * @param shift Seconds added to every time asked for before the track is read: where in the track the stage's time 0 falls.
   */
  constructor(
    private readonly track: BakedTrack,
    private readonly shift: number,
  ) {}

  /** Where the track has the solid `time` seconds into the stage, as `sampleTrack` reads it. */
  at(time: number) {
    if (time !== this.sampledAt || !this.sample) {
      this.sample = sampleTrack(this.track, time + this.shift);
      this.sampledAt = time;
    }
    return this.sample;
  }
}
