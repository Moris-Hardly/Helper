/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useTheme, ThemeType } from '@/context/ThemeContext';
import { Button } from '@/components/ui/button';
import { Palette, Layers, Grid, Droplets, Leaf, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';

const themes: { id: ThemeType; label: string; icon: any }[] = [
  { id: 'bento-grid', label: 'Bento Grid', icon: Grid },
  { id: 'vibrant-palette', label: 'Vibrant Palette', icon: Palette },
  { id: 'geometric-balance', label: 'Geometric Balance', icon: Layers },
  { id: 'frosted-glass', label: 'Frosted Glass', icon: Droplets },
  { id: 'natural-tones', label: 'Natural Tones', icon: Leaf },
];

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex flex-col gap-2 p-4 bg-card/50 backdrop-blur rounded-2xl border border-border shadow-xl">
      <h4 className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground mb-2 px-2">Стиль додатку</h4>
      <div className="grid gap-1">
        {themes.map((t) => {
          const Icon = t.icon;
          const isActive = theme === t.id;
          
          return (
            <button
              key={t.id}
              onClick={() => setTheme(t.id)}
              className={cn(
                "flex items-center justify-between w-full px-3 py-2 rounded-xl text-xs font-medium transition-all group",
                isActive 
                  ? "bg-primary text-primary-foreground shadow-lg scale-[1.02]" 
                  : "hover:bg-accent text-muted-foreground hover:text-foreground"
              )}
            >
              <div className="flex items-center gap-3">
                <Icon size={14} className={cn(isActive ? "text-white" : "text-muted-foreground group-hover:text-primary")} />
                <span>{t.label}</span>
              </div>
              {isActive && (
                <motion.div layoutId="active-indicator">
                  <Check size={12} />
                </motion.div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
