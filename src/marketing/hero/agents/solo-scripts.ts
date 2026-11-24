import { heroAgents } from "@/marketing/hero/agents/hero-agents";
import type { RunEvent } from "@/sdk/events/run-event";

/**
 * One beat of an agent's job on its tag. A step is one streamed event,
 * running or done: its label, and what it was on (`detail`); what someone
 * says, said, is quoted and signed so it reads as a message.
 */
export type RelayBeat = { note: string; detail?: string; status: "running" | "done" | "said" };

const said = ({ label, detail }: RunEvent) => ({ note: label, detail });
const titled = (name: string) => name.charAt(0).toUpperCase() + name.slice(1);
const quote = (who: string, words: string) => `${titled(who)}: “${words}”`;

/**
 * Each agent's job, in the order of its jack, all on its own tag: the
 * message from the user who asked it, then its steps one at a time (and,
 * when it asks the user something, its question and their answer), ending on
 * the outcome.
 */
export const soloScripts: ReadonlyArray<ReadonlyArray<RelayBeat>> = heroAgents.map((agent) => {
  const beats: RelayBeat[] = [
    { note: quote(agent.alone.from, agent.alone.ask), status: "said" },
    { note: "Thinking", status: "running" },
  ];
  for (const step of agent.steps) {
    if (step.running.kind === "client_tool") {
      // It asks the user in its own words, as they ask it, and hears back.
      beats.push({ note: quote(`${agent.name} agent`, step.running.detail ?? step.running.label), status: "said" });
      beats.push({ note: quote(agent.alone.from, step.answer ?? step.done.label), status: "said" });
      continue;
    }
    beats.push({ ...said(step.running), status: "running" });
  }
  beats.push({ note: agent.alone.outcome, status: "done" });
  return beats;
});
