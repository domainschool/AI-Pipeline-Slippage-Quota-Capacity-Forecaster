import { useState } from 'react';
import {
  AlertOctagon,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Database,
  Gauge,
  Radar,
  Users,
} from 'lucide-react';
import type { NavSection } from '../types/crm';

interface LeftNavRailProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  zombieCount: number;
}

interface NavItemConfig {
  id: NavSection;
  label: string;
  icon: typeof Gauge;
  badge?: number;
}

export function LeftNavRail({
  activeSection,
  onSelectSection,
  zombieCount,
}: LeftNavRailProps) {
  const [expanded, setExpanded] = useState(false);

  const navItems: NavItemConfig[] = [
    { id: 'flight-deck', label: 'Flight Deck', icon: Gauge },
    {
      id: 'watchlist',
      label: 'Slippage Watchlist',
      icon: AlertOctagon,
      badge: zombieCount > 0 ? zombieCount : undefined,
    },
    { id: 'quota-ramp', label: 'Quota & Ramp', icon: Users },
    { id: 'data-sync', label: 'Data & CSV Sync', icon: Database },
    { id: 'about', label: 'About & Playbook', icon: BookOpen },
  ];

  return (
    <aside
      className={`sticky top-0 z-30 flex h-screen shrink-0 flex-col justify-between bg-white/[0.03] ring-1 ring-inset ring-white/[0.07] backdrop-blur-xl transition-all duration-200 ${
        expanded ? 'w-[240px]' : 'w-[72px]'
      }`}
    >
      <div>
        {/* Brand Emblem */}
        <div className="flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#6366F1]/15 text-[#6366F1] ring-1 ring-inset ring-[#6366F1]/30">
              <Radar className="h-5 w-5" strokeWidth={1.5} />
            </div>
            {expanded && (
              <div className="min-w-0">
                <p className="truncate text-[13px] font-semibold tracking-[-0.02em] text-white">
                  Revenue Flight Deck
                </p>
                <p className="truncate text-[11px] font-medium uppercase tracking-[0.06em] text-[#A1A1AA]">
                  RevOps Engine
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="mt-4 space-y-1.5 px-3" aria-label="Primary Navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                title={!expanded ? item.label : undefined}
                className={`group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] font-medium transition-all ${
                  isActive
                    ? 'bg-white/[0.08] text-white ring-1 ring-inset ring-white/[0.10] shadow-[0_0_40px_-8px_rgba(99,102,241,0.45)]'
                    : 'text-[#A1A1AA] shadow-none hover:bg-white/[0.05] hover:text-[#F4F4F5]'
                }`}
              >
                <Icon
                  className={`h-[18px] w-[18px] shrink-0 ${
                    isActive ? 'text-[#6366F1]' : 'text-[#A1A1AA] group-hover:text-[#F4F4F5]'
                  }`}
                  strokeWidth={1.5}
                />
                {expanded && <span className="truncate">{item.label}</span>}
                {item.badge !== undefined && (
                  <span
                    className={`font-telemetry ml-auto inline-flex items-center justify-center rounded-full bg-[#F43F5E]/15 px-1.5 py-0.5 text-[10px] font-semibold text-[#F43F5E] ring-1 ring-inset ring-[#F43F5E]/30 ${
                      !expanded ? 'absolute right-1.5 top-1.5 h-4 min-w-[16px] px-1' : ''
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Expand / Collapse Control */}
      <div className="p-3">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-white/[0.04] px-3 py-2 text-[12px] font-medium text-[#A1A1AA] ring-1 ring-inset ring-white/[0.07] transition hover:bg-white/[0.07] hover:text-[#F4F4F5]"
          aria-label={expanded ? 'Collapse navigation rail' : 'Expand navigation rail'}
        >
          {expanded ? (
            <>
              <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
              <span>Collapse</span>
            </>
          ) : (
            <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
          )}
        </button>
      </div>
    </aside>
  );
}

