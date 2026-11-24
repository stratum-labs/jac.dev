import { TickerTag } from "@/ui/annotate/TickerTag";

/**
 * One beat of an agent's job on its tag. A step is one streamed event,
 * running or done: its label, and what it was on (`detail`); what someone
 * says, said, is quoted and signed so it reads as a message.
 */
export type JobBeat = { note: string; detail?: string; status: "running" | "done" | "said" };

type AgentJobTagProps = {
  name: string;
  /** What it is on, if anything: shown in place of its name. */
  note?: JobBeat;
};

/**
 * An agent's name tag that carries its job: while it works, its name gives
 * way to what it is on, one streamed step (or message) at a time, lit and
 * shimmering while at work, ticked once done; when the job is over, the name
 * comes back.
 */
export function AgentJobTag({ name, note }: AgentJobTagProps) {
  if (!note) return <TickerTag label={name} />;
  const label = note.status === "done" ? `✓ ${note.note}` : note.note;
  return <TickerTag label={label} detail={note.detail} working={note.status === "running"} caps={false} />;
}
