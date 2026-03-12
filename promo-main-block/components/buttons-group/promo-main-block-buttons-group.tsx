import React from 'react';
import { createCn } from 'bem-react-classname';

import { Button } from '@alfalab/core-components/button';

import { type ButtonsGroupProps } from '../../typings';

import './promo-main-block-buttons-group.css';

const cn = createCn('promo-main-block-buttons-group');

export const PromoMainBlockButtonsGroup = ({
    primaryButtonProps,
    secondaryButtonProps,
    layout = 'horizontal',
    isModalView = false,
    staticColor,
    hideTopMargin,
    compact,
    dataTestId,
}: ButtonsGroupProps) => (
    <div
        className={cn({ layout, 'modal-view': isModalView, 'hide-margin': hideTopMargin })}
        data-test-id={`${dataTestId}-buttons-group`}
    >
        {primaryButtonProps && (
            <Button
                view='primary'
                block={layout === 'vertical'}
                onClick={primaryButtonProps.onClick}
                className={cn('primary', {
                    margin: !!secondaryButtonProps && layout,
                    'static-colors': staticColor,
                })}
                breakpoint={768}
                size={compact ? 48 : 56}
            >
                {primaryButtonProps.label}
            </Button>
        )}
        {secondaryButtonProps && (
            <Button
                block={layout === 'vertical'}
                view='secondary'
                onClick={secondaryButtonProps.onClick}
                breakpoint={768}
                size={compact ? 48 : 56}
            >
                {secondaryButtonProps.label}
            </Button>
        )}
    </div>
);
