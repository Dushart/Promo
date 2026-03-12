import type React from 'react';

import { type SuperEllipseProps as SuperEllipseCommonProps } from '@alfalab/core-components/icon-view/super-ellipse';
import { type LinkProps } from '@alfalab/core-components/link';

import { type BackgroundPlateProps } from '../background-plate';

type SuperEllipseProps = Omit<SuperEllipseCommonProps, 'size' | 'mainSize'>;

type BottomSlot =
    | {
          type?: 'link';
          props?: LinkProps;
      }
    | {
          type?: 'custom-slot';
          slot?: React.ReactNode;
      };

type GraphicContent =
    | {
          /**
           * Пресет с картинкой или иконкой
           */
          type: 'image' | 'icon';

          addon: React.ReactNode;
      }
    | {
          /**
           * Пресет с компонентом  SuperEllipse
           */
          type: 'icon-view';
          props?: SuperEllipseProps;
      };

export type BenefitCardProps = {
    /**
     * Дополнительный класс для компонента
     */
    className?: string;

    /**
     * Позволяет отображать компонент с подложкой или без
     */
    withBackgroundPlate?: boolean;

    /**
     * Дополнительные пропсы для компонента BackgroundPlate
     */
    backgroundPlateProps?: Omit<BackgroundPlateProps, 'children'>;

    /**
     * Заголовок для компонента
     */
    title?: string;

    /**
     * Позволяет менять размер заголовка
     */
    titleView?: 'primary' | 'secondary';

    /**
     * Позволяет задать выравнивание текстового контента, работает только в горизонтальном виде
     */
    textAling?: 'start' | 'center';

    /**
     * Подзаголовок для компонента
     */
    subtitle?: string;

    /**
     * Горизонтальное или вертикальное расположение элементов
     */
    orientation?: 'vertical' | 'horizontal';

    /**
     * Набор для графического контента
     */
    graphicContent?: GraphicContent;

    /**
     * Пресеты с ссылкой или кастомным контентом
     */
    bottomSlot?: BottomSlot;

    /**
     * Позиционирование графики
     */
    graphicPosition?: 'left' | 'right';

    /**
     * Компактное отображение компонента
     */
    compactView?: boolean;

    /**
     * Позволяет отдалить элементы друг от друга
     */
    spaced?: boolean;

    /**
     * Позволяет задать свое значение высоты компоненту
     */
    customHeight?: number;

    /**
     * Правый слот у заголовка
     */
    rightTitleAddon?: React.ReactNode;

    /**
     * Правый слот у подзаголовка
     */
    rightSubtitleAddon?: React.ReactNode;

    /**
     * Идентификатор для систем автоматизированного тестирования
     */
    dataTestId?: string;
};
