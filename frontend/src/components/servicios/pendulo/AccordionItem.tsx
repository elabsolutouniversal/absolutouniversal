"use client";

import React from 'react';
import { ChevronDown, Clock, Home, HeartPulse, Globe } from 'lucide-react';
import { IconBadge, SathyaCard } from '@/components/sathya';

interface Props {
  id: string;
  title: string;
  content: React.ReactNode;
  iconType?: 'healing' | 'distance' | 'time' | 'space';
  isOpen: boolean;
  onClick: () => void;
}

const iconMap = {
  healing: HeartPulse,
  distance: Globe,
  time: Clock,
  space: Home,
};

export default function AccordionItem({ id, title, content, iconType = 'healing', isOpen, onClick }: Props) {
  const Icon = iconMap[iconType] || iconMap.healing;

  return (
    <SathyaCard lotus="sm" lotusPadding={false} className="overflow-hidden">
      <button
        type="button"
        id={`hdr-${id}`}
        aria-controls={`panel-${id}`}
        aria-expanded={isOpen}
        onClick={onClick}
        className="flex w-full items-center justify-between gap-4 p-4 text-left transition-colors hover:bg-gold/5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold sm:p-5"
      >
        <span className="flex items-center gap-4">
          <IconBadge size="sm">
            <Icon />
          </IconBadge>
          <span className="text-lg font-semibold leading-snug text-ink">{title}</span>
        </span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-gold-deep transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      <div
        id={`panel-${id}`}
        role="region"
        aria-labelledby={`hdr-${id}`}
        hidden={!isOpen}
        className="border-t border-gold/30 px-4 pb-5 pt-4 text-[1.05rem] leading-relaxed sm:px-5"
      >
        {content}
      </div>
    </SathyaCard>
  );
}
