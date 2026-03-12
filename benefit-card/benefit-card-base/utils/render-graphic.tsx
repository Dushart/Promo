import React from 'react';

import { SuperEllipse } from '@alfalab/core-components/icon-view/super-ellipse';
import {
    colorLightBaseBgAltSecondary,
    colorLightNeutralTranslucent100,
} from '@alfalab/core-components/vars';

import { type BenefitCardProps } from '../../typings';

export const renderGraphic = (
    graphicContent: BenefitCardProps['graphicContent'],
    isMobile: boolean,
) => {
    switch (graphicContent.type) {
        case 'image':
            return graphicContent.addon;
        case 'icon-view':
            return (
                <SuperEllipse
                    {...graphicContent.props}
                    size={isMobile ? 48 : 64}
                    mainSize={isMobile ? 24 : 32}
                    backgroundColor={
                        isMobile ? colorLightBaseBgAltSecondary : colorLightNeutralTranslucent100
                    }
                />
            );
        case 'icon':
            return graphicContent.addon;
        default:
            return null;
    }
};
