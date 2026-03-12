import React from 'react';
import cn from 'classnames';

import { Typography } from '@alfalab/core-components/typography';
import { ContainerMIcon } from '@alfalab/icons-glyph/ContainerMIcon';

import { BackgroundPlateView } from '../../types';

import styles from './overlay.module.css';

export type OverlayProps = {
    visible?: boolean;
    text?: string;
    view: BackgroundPlateView;
    isInner?: boolean;
    error?: boolean;
};

export const Overlay: React.FC<OverlayProps> = ({ visible, text, isInner, view, error }) => {
    const rootClasses = cn(styles.overlay, {
        [styles.overlayVisible]: visible,
        [styles.overlayInner]: isInner,
        [styles.overlayPrimary]: view === BackgroundPlateView.Dropzone,
        [styles.overlayError]: error,
    });

    return (
        <div className={rootClasses}>
            <ContainerMIcon />
            <Typography.Text view='primary-medium'>{text}</Typography.Text>
        </div>
    );
};
