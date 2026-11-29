import { Cpu, BrainCircuit, Database, Bot, ShieldCheck, Radio, Zap, HardHat, Cog, Sprout, BookOpen } from 'lucide-react';

const MAP = {
  cse: Cpu,
  'cse-aiml': BrainCircuit,
  'cse-data-science': Database,
  'ai-robotics': Bot,
  'cyber-security': ShieldCheck,
  ece: Radio,
  eee: Zap,
  'civil-engineering': HardHat,
  'mechanical-engineering': Cog,
  'agricultural-engineering': Sprout,
  'humanities-sciences': BookOpen,
};

export default function DeptIcon({ slug, className = 'h-6 w-6' }) {
  const Icon = MAP[slug] || Cpu;
  return <Icon className={className} aria-hidden="true" strokeWidth={1.5} />;
}
