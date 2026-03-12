import React from 'react';

import { useCorpIsDesktop } from '../utils/use-corp-is-desktop';

import { BackgroundPlateDesktop } from './desktop';
import { BackgroundPlateMobile } from './mobile';
import { type BackgroundPlateProps } from './types';

export const BackgroundPlate = React.forwardRef<HTMLDivElement, BackgroundPlateProps>(
    ({ children, ...rest }, ref) => {
        const isDesktop = useCorpIsDesktop();

        const Component = isDesktop ? BackgroundPlateDesktop : BackgroundPlateMobile;

        return (
            <Component {...rest} ref={ref}>
                {children}
            </Component>
        );
    },
);
