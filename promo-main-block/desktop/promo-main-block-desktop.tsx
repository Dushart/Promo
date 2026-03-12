import React from 'react';
import { createCn } from 'bem-react-classname';

import {
    colorLightBaseBgAltSecondary,
    colorLightBaseBgSecondary,
    colorLightModalBgPrimary,
    colorLightModalBgSecondary,
} from '@alfalab/core-components/vars';
import { colorStaticPromoClassic } from '@alfalab/core-components/vars/colors-promo.module';

import {
    BackgroundPlate,
    type BackgroundPlateProps,
    BackgroundPlateView,
} from '../../background-plate';
import { PromoMainBlockButtonsGroup } from '../components/buttons-group';
import { PromoMainBlockText } from '../components/text';
import { type PromoMainBlockProps } from '../typings';

import './promo-main-block-desktop.css';

export const PromoMainBlockDesktop = ({
    className,
    customAddon,
    withBackground = true,
    backgroundColor,
    appearance = 'light',
    blurEffect = true,
    view = 'page',
    buttonsGroupLayout,
    primaryButtonProps,
    secondaryButtonProps,
    imageProps,
    title,
    subtitle,
    compact,
    dataTestId,
}: PromoMainBlockProps) => {
    const cn = createCn('promo-main-block-destkop', className);

    const getFinalColorValue = (): string => {
        if (backgroundColor) {
            return backgroundColor;
        }

        if (appearance === 'dark') {
            return colorStaticPromoClassic;
        }

        if (view === 'modal') {
            return withBackground ? colorLightModalBgSecondary : colorLightModalBgPrimary;
        }

        return withBackground ? colorLightBaseBgAltSecondary : colorLightBaseBgSecondary;
    };

    const Wrapper = withBackground ? BackgroundPlate : 'div';

    const isViewModal = view === 'modal';

    const blur = `linear-gradient( 360deg, ${getFinalColorValue()} 20%,rgba(255, 255, 255, 0) 100%)`;

    const mainContent = (
        <div
            className={cn('content', {
                view,
                'without-background': !withBackground,
                compact: isViewModal && compact,
            })}
        >
            <div
                className={cn('content-wrapper', {
                    view,
                    'without-background': !withBackground,
                    compact,
                })}
            >
                <div>
                    <PromoMainBlockText
                        staticColor={appearance === 'dark'}
                        title={title}
                        compact={compact}
                        subtitle={subtitle}
                    />
                    {customAddon && <div className={cn('custom-addon')}>{customAddon}</div>}
                </div>
                <PromoMainBlockButtonsGroup
                    isModalView={isViewModal}
                    layout={buttonsGroupLayout}
                    secondaryButtonProps={secondaryButtonProps}
                    primaryButtonProps={primaryButtonProps}
                    staticColor={appearance === 'dark'}
                    hideTopMargin={!withBackground}
                    compact={compact}
                    dataTestId={dataTestId}
                />
            </div>
            <div
                className={cn('image-wrapper', {
                    'without-background': !withBackground,
                    view,
                    compact,
                })}
            >
                <div
                    className={cn('image-container', {
                        'without-background': !withBackground,
                        view,
                        compact,
                    })}
                >
                    {/* eslint-disable-next-line jsx-a11y/alt-text */}
                    <img {...imageProps} />
                </div>
            </div>
            {blurEffect && isViewModal && (
                <div
                    className={cn('blur', {
                        view,
                        compact,
                    })}
                    style={{
                        background: blur,
                    }}
                    data-test-id={`${dataTestId}-blur`}
                />
            )}
        </div>
    );

    const getViewPropertyValue = (): BackgroundPlateView => {
        if (backgroundColor || appearance === 'dark') {
            return BackgroundPlateView.Colored;
        }

        if (isViewModal) {
            return BackgroundPlateView.Secondary;
        }

        return BackgroundPlateView.Primary;
    };

    const getBackgroundColorValue = () => {
        if (appearance === 'dark') {
            return colorStaticPromoClassic;
        }

        return withBackground && backgroundColor;
    };

    const getWrapperProps = (): Omit<BackgroundPlateProps, 'children'> => {
        if (withBackground) {
            return {
                promo: true,
                withoutBorder: true,
                coloredViewValue: getBackgroundColorValue(),
                view: getViewPropertyValue(),
                dataTestId,
            };
        }

        return undefined;
    };

    return (
        <Wrapper
            {...getWrapperProps()}
            className={cn('wrapper', {
                view,
                'without-background': !withBackground,
                compact,
            })}
            data-test-id={dataTestId}
        >
            {mainContent}
            {blurEffect && !isViewModal && (
                <div
                    className={cn('blur', {
                        'without-background': !withBackground,
                        compact,
                    })}
                    style={{
                        background: blur,
                    }}
                    data-test-id={`${dataTestId}-blur`}
                />
            )}
        </Wrapper>
    );
};
