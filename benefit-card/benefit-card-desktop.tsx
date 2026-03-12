import React from 'react';

import { BenefitCardBase } from './benefit-card-base';
import { type BenefitCardProps } from './typings';

export const BenefitCardDesktop = React.forwardRef<HTMLDivElement, BenefitCardProps>(
    (props, ref) => (
        <BenefitCardBase
            {...props}
            paddings={props.compactView ? 24 : 32}
            titleView='primary'
            backgroundColor='base-bg-alt'
            mobile={false}
            ref={ref}
        />
    ),
);
