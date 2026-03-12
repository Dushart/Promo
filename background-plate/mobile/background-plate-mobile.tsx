import React, { forwardRef } from 'react';

import { BackgroundPlateBase } from '../components';
import { type BackgroundPlateProps } from '../types';

export const BackgroundPlateMobile = forwardRef<HTMLDivElement, BackgroundPlateProps>(
    (props, ref) => <BackgroundPlateBase {...props} ref={ref} isDesktop={false} />,
);
