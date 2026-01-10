import type { Route, RouteGroup } from '@lzzjokerzzl/react-ui-components';
import { createElement } from 'react';
import i18n from '../locale/i18n';
import { ComponentIcon } from '../assets/icons/ComponentIcon';
import ButtonPage from '../pages/ButtonPage';
import CardPage from '@/pages/CardPage';
import ToastPage from '@/pages/ToastPage';
import TablePage from '@/pages/TablePage';

export const allRoutes: Route[] = [
  // Core Components
  {
    path: '/button',
    element: ButtonPage,
    label: i18n.t('routes.button'),
    icon: createElement(ComponentIcon),
    category: 'core',
    exact: true,
  },
  {
    path: '/card',
    element: CardPage,
    label: 'Card',
    icon: createElement(ComponentIcon),
    category: 'core',
    exact: true,
  },
  {
    path: '/toast',
    element: ToastPage,
    label: 'Toast',
    icon: createElement(ComponentIcon),
    category: 'core',
    exact: true,
  },
  {
    path: '/table',
    element: TablePage,
    label: 'Table',
    icon: createElement(ComponentIcon),
    category: 'core',
    exact: true,
  },
  // Animation Components
];

export const routeGroups: RouteGroup[] = [
  {
    label: i18n.t('routes.coreComponents'),
    routes: allRoutes.filter((route) => route.category === 'core'),
  },
  {
    label: i18n.t('routes.animationComponents'),
    routes: allRoutes.filter((route) => route.category === 'animation'),
  },
];
