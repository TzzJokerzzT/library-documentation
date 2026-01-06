import {
  ButtonClickAnimation,
  ButtonColor,
  ButtonHoverAnimation,
  ButtonSize,
  ButtonVariant,
} from '@lzzjokerzzl/react-ui-components';

export const variants: ButtonVariant[] = [
  'solid',
  'outline',
  'ghost',
  'link',
  'gradient',
];

export const colors: ButtonColor[] = [
  'default',
  'primary',
  'secondary',
  'success',
  'warning',
  'danger',
];

export const sizes: ButtonSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];

export const effects: ButtonHoverAnimation[] = [
  'scale',
  'lift',
  'bounce',
  'pulse',
  'shake',
  'rotate',
  'glow',
  'none',
];

export const clickEffects: ButtonClickAnimation[] = [
  'scale',
  'bounce',
  'ripple',
  'press',
  'punch',
  'wiggle',
  'none',
];
