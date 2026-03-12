import React from 'react';

import { BenefitCardBase } from './benefit-card-base';
import { type BenefitCardProps } from './typings';

export const BenefitCardMobile = React.forwardRef<HTMLDivElement, BenefitCardProps>(
    (props, ref) => (
        <BenefitCardBase
            {...props}
            paddings={props.compactView ? 16 : 20}
            backgroundColor='base-bg'
            titleView='secondary'
            mobile={true}
            ref={ref}
        />
    ),
);
