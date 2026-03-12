import { type BenefitCardProps } from '../../typings';

export const getGraphicType = (
    graphicType: BenefitCardProps['graphicContent']['type'],
    mobile: boolean,
) => {
    if (!graphicType) {
        return null;
    }

    switch (graphicType) {
        case 'icon-view':
            return null;
        case 'image':
            if (!mobile) {
                return graphicType;
            }

            return `small-${graphicType}`;
        default:
            return graphicType;
    }
};
