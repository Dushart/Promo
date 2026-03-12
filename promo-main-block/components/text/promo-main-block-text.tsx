import React from 'react';
import { createCn } from 'bem-react-classname';

import { Typography } from '@alfalab/core-components/typography';

import { type TextProps } from '../../typings';

import './promo-main-block-text.css';

const cn = createCn('promo-main-block-text');

export const PromoMainBlockText = ({
    title,
    subtitle,
    mobile = false,
    staticColor = false,
    compact,
}: TextProps) => (
    <div>
        <Typography.TitleResponsive
            tag='div'
            view={compact ? 'medium' : 'large'}
            font='system'
            color={staticColor ? 'primary-inverted' : 'primary'}
            className={cn({ padding: mobile ? 'mobile' : 'desktop', compact })}
            breakpoint={768}
        >
            {title}
        </Typography.TitleResponsive>
        <Typography.Text view='primary-medium' color={staticColor ? 'primary-inverted' : 'primary'}>
            {subtitle}
        </Typography.Text>
    </div>
);
