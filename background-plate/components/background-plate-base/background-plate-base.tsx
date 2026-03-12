import React, { forwardRef } from 'react';
import cn from 'classnames';

import { Dropzone } from '@alfalab/core-components/dropzone';
import { type BorderRadiusSize, Skeleton } from '@alfalab/core-components/skeleton';

import { BackgroundPlateLevel, type BackgroundPlateProps, BackgroundPlateView } from '../../types';
import { Overlay } from '../overlay';

import { checkIsDropzone, getPaddingsClassName } from './utils';

import styles from './background-plate-base.module.css';

export const BackgroundPlateBase = forwardRef<
    HTMLDivElement,
    BackgroundPlateProps & { isDesktop?: boolean }
>(
    (
        {
            dropzoneProps,
            children,
            dataTestId,
            className,
            level = BackgroundPlateLevel.Outer,
            backgroundColor = 'base-bg-alt',
            paddings,
            hasHover,
            withoutBorder,
            view = BackgroundPlateView.Primary,
            coloredViewValue = '',
            withBorder,
            promo = false,
            isDesktop = true,
            showSkeleton = false,
            skeletonProps,
            ...rest
        },
        ref,
    ) => {
        const isDropzone = checkIsDropzone(view);

        const getClassNames = () => {
            const paddingClasses = getPaddingsClassName(paddings);

            const baseClasses = cn(
                styles.backgroundPlate,
                {
                    [styles.backgroundPlateWithoutBorder]: withoutBorder,
                    [styles.backgroundPlateWithBorder]: withBorder,
                    [styles.backgroundPlateClickable]:
                        hasHover && view !== BackgroundPlateView.Border,
                    [styles.backgroundPlateWithoutError]: !dropzoneProps?.error,
                    [styles.backgroundPlatePromo]: promo,
                },
                paddingClasses,
            );

            const viewClasses = cn({
                [styles.backgroundPlatePrimary]: view === BackgroundPlateView.Primary,
                [styles.backgroundPlateSecondary]: view === BackgroundPlateView.Secondary,
                [styles.backgroundPlateColored]: view === 'colored',
                [styles.backgroundPlateDropZone]: view === 'drop-zone',
                [styles.backgroundPlateBorder]: view === BackgroundPlateView.Border,
            });

            const platform = isDesktop ? 'Desktop' : 'Mobile';
            const levelKey = level === BackgroundPlateLevel.Outer ? 'Outer' : 'Inner';
            const promoKey = promo ? 'Promo' : '';

            const borderRadiusClass = styles[`backgroundPlate${platform}${promoKey}${levelKey}`];

            const platformClass = isDesktop
                ? styles.backgroundPlateDesktop
                : styles.backgroundPlateMobile;

            const getBackgroundColorClass = () => {
                if (level === BackgroundPlateLevel.Outer) {
                    if (backgroundColor === 'base-bg') return styles.backgroundPlateGray;
                    if (backgroundColor === 'base-bg-alt') return styles.backgroundPlateWhite;
                } else {
                    if (backgroundColor === 'base-bg') return styles.backgroundPlateWhite;
                    if (backgroundColor === 'base-bg-alt') return styles.backgroundPlateGray;
                }

                return undefined;
            };

            const backgroundColorClass = getBackgroundColorClass();

            const levelClasses = cn({
                [styles.backgroundPlateOuter]: level === BackgroundPlateLevel.Outer,
                [styles.backgroundPlateInner]: level === BackgroundPlateLevel.Inner,
            });

            return cn(
                baseClasses,
                viewClasses,
                backgroundColorClass,
                levelClasses,
                borderRadiusClass,
                platformClass,
            );
        };

        const classNames = cn(getClassNames(), className);

        const getColoredStyle = () => {
            if (view === 'colored' && coloredViewValue) {
                return { backgroundColor: coloredViewValue };
            }

            return undefined;
        };

        const getBorderRadiusSkeleton = (): BorderRadiusSize => {
            switch (level) {
                case BackgroundPlateLevel.Outer:
                    return isDesktop ? 16 : 24;
                case BackgroundPlateLevel.Inner:
                default:
                    return isDesktop ? 12 : 16;
            }
        };

        if (isDropzone) {
            return (
                <Skeleton
                    visible={showSkeleton}
                    borderRadius={getBorderRadiusSkeleton()}
                    {...skeletonProps}
                >
                    <Dropzone
                        className={classNames}
                        dataTestId={dataTestId}
                        block={true}
                        /* eslint-disable-next-line */
                        Overlay={(props) => (
                            <Overlay
                                {...props}
                                error={dropzoneProps?.error}
                                view={view}
                                isInner={level === 'inner'}
                            />
                        )}
                        {...dropzoneProps}
                    >
                        {children}
                    </Dropzone>
                </Skeleton>
            );
        }

        const content = (
            <div
                className={classNames}
                data-test-id={dataTestId}
                ref={ref}
                style={getColoredStyle()}
                {...rest}
            >
                {children}
            </div>
        );

        // Написать в core-components и спросить почему при showSkeleton=false компонент Skeleton все равно возвращает div, это ломает верстку
        return showSkeleton ? (
            <Skeleton
                visible={showSkeleton}
                borderRadius={getBorderRadiusSkeleton()}
                {...skeletonProps}
            >
                {content}
            </Skeleton>
        ) : (
            content
        );
    },
);
