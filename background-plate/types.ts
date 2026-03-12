import type React from 'react';

import { type DropzoneProps } from '@alfalab/core-components/dropzone';
import { type SkeletonProps } from '@alfalab/core-components/skeleton';

export enum BackgroundPlateView {
    Primary = 'primary',
    Secondary = 'secondary',
    Colored = 'colored',
    Dropzone = 'drop-zone',
    Border = 'border',
}

export enum BackgroundPlateLevel {
    Outer = 'outer',
    Inner = 'inner',
}

export type BackgroundPlatePaddings = 16 | 20 | 24 | 32 | undefined;

export type BackgroundPlateProps = {
    /**
     * Содержимое
     */
    children: React.ReactNode;

    /**
     * Идентификатор для систем автоматизированного тестирования
     */
    dataTestId?: string;

    /**
     * Дополнительный класс для основной подложки
     */
    className?: string;

    /**
     * Вид подложки
     */
    view?: BackgroundPlateView;

    /**
     * Уровень отображения компонента
     */
    level?: 'outer' | 'inner';

    /**
     * Отступы
     */
    paddings?: BackgroundPlatePaddings;

    /**
     * Цвет фона у страницы
     */
    backgroundColor?: 'base-bg-alt' | 'base-bg';

    /**
     * Реагирует ли компонент при наведении
     */
    hasHover?: boolean;

    /**
     * Показать скелетон
     */
    showSkeleton?: boolean;

    /**
     * Пропы для скелетона
     */
    skeletonProps?: SkeletonProps;

    /**
     * Цвет фона у `view=colored`
     */
    coloredViewValue?: string;

    /**
     * Убрать border у компонента
     */
    withoutBorder?: boolean;

    /**
     * Добавить border у компонента
     */
    withBorder?: boolean;

    /**
     * Пропсы для коровского Dropzone (в случае, если используем view Dropzone или DropzoneSecondary)
     */
    dropzoneProps?: DropzoneProps;

    /**
     * Режим Promo
     */
    promo?: boolean;
} & React.HTMLAttributes<HTMLDivElement>;
