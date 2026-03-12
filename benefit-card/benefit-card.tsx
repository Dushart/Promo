import React from 'react';

import { useCorpIsDesktop } from '../utils/use-corp-is-desktop';

import { BenefitCardDesktop } from './benefit-card-desktop';
import { BenefitCardMobile } from './benefit-card-mobile';
import { type BenefitCardProps } from './typings';

export const BenefitCard = React.forwardRef<HTMLDivElement, BenefitCardProps>((props, ref) => {
    const Component = useCorpIsDesktop() ? BenefitCardDesktop : BenefitCardMobile;

    return <Component {...props} ref={ref} />;
});

BenefitCard.displayName = 'BenefitCard';
