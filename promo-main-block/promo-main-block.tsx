import React from 'react';

import { useCorpIsDesktop } from '../utils/use-corp-is-desktop';

import { PromoMainBlockDesktop } from './desktop';
import { PromoMainBlockMobile } from './mobile';
import { type PromoMainBlockProps } from './typings';

export const PromoMainBlock = (props: PromoMainBlockProps) => {
    const isDesktop = useCorpIsDesktop();

    return isDesktop ? <PromoMainBlockDesktop {...props} /> : <PromoMainBlockMobile {...props} />;
};
