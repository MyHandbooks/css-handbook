import { Routes } from '@angular/router';
import { MainLayout } from './layouts/main-layout/main-layout';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        redirectTo: 'introduction',
        pathMatch: 'full',
      },
      // Блок 1: Основы и каскад
      {
        path: 'introduction',
        loadComponent: () =>
          import('./pages/block-1/introduction/introduction').then((m) => m.Introduction),
      },
      {
        path: 'selectors',
        loadComponent: () =>
          import('./pages/block-1/selectors/selectors').then((m) => m.Selectors),
      },
      {
        path: 'css-resets',
        loadComponent: () =>
          import('./pages/block-1/css-resets/css-resets').then((m) => m.CssResets),
      },
      {
        path: 'units',
        loadComponent: () => import('./pages/block-2/units/units').then((m) => m.Units),
      },

      // Блок 2: Блочная модель и поток
      {
        path: 'display',
        loadComponent: () => import('./pages/block-1/display/display').then((m) => m.Display),
      },
      {
        path: 'box-model',
        loadComponent: () => import('./pages/block-1/box-model/box-model').then((m) => m.BoxModel),
      },
      {
        path: 'overflow',
        loadComponent: () => import('./pages/block-2/overflow/overflow').then((m) => m.Overflow),
      },

      // Блок 3: Типографика, цвет и декор
      {
        path: 'fonts',
        loadComponent: () => import('./pages/block-1/fonts/fonts').then((m) => m.Fonts),
      },
      {
        path: 'colors',
        loadComponent: () => import('./pages/block-1/colors/colors').then((m) => m.Colors),
      },
      {
        path: 'background',
        loadComponent: () =>
          import('./pages/block-1/background/background').then((m) => m.Background),
      },
      {
        path: 'borders-shadows',
        loadComponent: () =>
          import('./pages/block-1/borders-shadows/borders-shadows').then((m) => m.BordersShadows),
      },

      // Блок 4: Раскладки и позиционирование
      {
        path: 'position',
        loadComponent: () => import('./pages/block-2/position/position').then((m) => m.Position),
      },
      {
        path: 'flexbox',
        loadComponent: () => import('./pages/block-2/flexbox/flexbox').then((m) => m.Flexbox),
      },
      {
        path: 'grid',
        loadComponent: () => import('./pages/block-2/grid/grid').then((m) => m.Grid),
      },
      {
        path: 'logical-legacy',
        loadComponent: () =>
          import('./pages/block-4/logical-legacy/logical-legacy').then((m) => m.LogicalLegacy),
      },

      // Блок 5: Состояния и интерактив
      {
        path: 'pseudo-classes',
        loadComponent: () =>
          import('./pages/block-2/pseudo-classes/pseudo-classes').then((m) => m.PseudoClasses),
      },
      {
        path: 'pseudo-elements',
        loadComponent: () =>
          import('./pages/block-2/pseudo-elements/pseudo-elements').then((m) => m.PseudoElements),
      },
      {
        path: 'interactivity',
        loadComponent: () =>
          import('./pages/block-5/interactivity/interactivity').then((m) => m.Interactivity),
      },

      // Блок 6: Динамика, адаптив и архитектура
      {
        path: 'transitions-transforms',
        loadComponent: () =>
          import('./pages/block-6/transitions-transforms/transitions-transforms').then(
            (m) => m.TransitionsTransforms,
          ),
      },
      {
        path: 'animations',
        loadComponent: () =>
          import('./pages/block-6/animations/animations').then((m) => m.Animations),
      },
      {
        path: 'responsive',
        loadComponent: () =>
          import('./pages/block-6/responsive/responsive').then((m) => m.Responsive),
      },
      {
        path: 'css-variables',
        loadComponent: () =>
          import('./pages/block-6/css-variables/css-variables').then((m) => m.CssVariables),
      },
      {
        path: 'math-functions',
        loadComponent: () =>
          import('./pages/block-6/math-functions/math-functions').then((m) => m.MathFunctions),
      },
    ],
  },
];
