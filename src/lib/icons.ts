import {
  Sun,
  Zap,
  Lightbulb,
  PlugZap,
  PanelsTopLeft,
  Cpu,
  Factory,
  Settings2,
  ShieldCheck,
  Gauge,
  Layers,
  Workflow,
  BadgeCheck,
  Wrench,
  Truck,
  Headset,
  Shield,
  type LucideIcon,
} from "lucide-react";

/**
 * Explicit icon map so data files can reference icons by string key without
 * pulling the whole lucide catalogue into a page bundle.
 */
export const iconMap: Record<string, LucideIcon> = {
  sun: Sun,
  activity: Zap,
  lightbulb: Lightbulb,
  plug: PlugZap,
  panel: PanelsTopLeft,
  cpu: Cpu,
  factory: Factory,
  settings: Settings2,
  "shield-check": ShieldCheck,
  gauge: Gauge,
  layers: Layers,
  workflow: Workflow,
  "badge-check": BadgeCheck,
  wrench: Wrench,
  truck: Truck,
  headset: Headset,
  shield: Shield,
};

export function getIcon(name: string): LucideIcon {
  return iconMap[name] ?? Zap;
}
