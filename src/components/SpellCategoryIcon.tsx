import React from 'react';
import {
  FlaskConical,
  Heart,
  Shield,
  Skull,
  Sparkles,
  Wand2,
  Zap,
  RefreshCw,
} from 'lucide-react';
import type { SpellCategory } from '../types/ttrpg';

export const SpellCategoryIcon: React.FC<{ category: SpellCategory; size?: number }> = ({
  category,
  size = 16,
}) => {
  switch (category) {
    case 'charm':
      return <Sparkles size={size} aria-hidden="true" />;
    case 'curse':
      return <Zap size={size} aria-hidden="true" />;
    case 'defence':
      return <Shield size={size} aria-hidden="true" />;
    case 'healing':
      return <Heart size={size} aria-hidden="true" />;
    case 'hex':
      return <Wand2 size={size} aria-hidden="true" />;
    case 'potion':
      return <FlaskConical size={size} aria-hidden="true" />;
    case 'transfiguration':
      return <RefreshCw size={size} aria-hidden="true" />;
    case 'unforgivable':
      return <Skull size={size} aria-hidden="true" />;
  }
};
