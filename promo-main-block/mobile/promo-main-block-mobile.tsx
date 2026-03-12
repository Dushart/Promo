import React from 'react';
import { createCn } from 'bem-react-classname';

import { colorStaticPromoClassic } from '@alfalab/core-components/vars/colors-promo.module';

import {
    BackgroundPlate,
    type BackgroundPlateProps,
    BackgroundPlateView,
} from '../../background-plate';
import { PromoMainBlockButtonsGroup } from '../components/buttons-group';
import { PromoMainBlockText } from '../components/text';
import { type PromoMainBlockProps } from '../typings';

import './promo-main-block-mobile.css';

type Props = Omit<PromoMainBlockProps, 'view'>;

export const PromoMainBlockMobile = ({
    className,
    imageProps,
    title,
    subtitle,
    primaryButtonProps,
    secondaryButtonProps,
    buttonsGroupLayout = 'vertical',
    customAddon,
    withBackground = true,
    backgroundColor,
    appearance = 'light',
    dataTestId,
}: Props) => {
    const cn = createCn('promo-main-block-mobile', className);
    const Wrapper = withBackground ? BackgroundPlate : 'div';

    const getBackgroundColorValue = () => {
        if (appearance === 'dark') {
            return colorStaticPromoClassic;
        }

        return withBackground && backgroundColor;
    };

    const getViewPropertyValue = (): BackgroundPlateView => {
        if (backgroundColor || appearance === 'dark') {
            return BackgroundPlateView.Colored;
        }

        return BackgroundPlateView.Secondary;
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
        <Wrapper className={cn()} {...getWrapperProps()} data-test-id={dataTestId}>
            <div className={cn('image-wrapper')}>
                <div className={cn('image-container')}>
                    {/* eslint-disable-next-line jsx-a11y/alt-text */}
                    <img {...imageProps} />
                </div>
            </div>
            <div className={cn('content-wrapper')}>
                <PromoMainBlockText title={title} subtitle={subtitle} mobile={true} />
                <div className={cn('custom-addon')}>{customAddon}</div>
                <PromoMainBlockButtonsGroup
                    primaryButtonProps={primaryButtonProps}
                    secondaryButtonProps={secondaryButtonProps}
                    layout={buttonsGroupLayout}
                    dataTestId={dataTestId}
                />
            </div>
        </Wrapper>
    );
};
