import { type BackgroundPlatePaddings, BackgroundPlateView } from '../../types';

import styles from './background-plate-base.module.css';

export const checkIsDropzone = (view: BackgroundPlateView) => view === BackgroundPlateView.Dropzone;

export const getPaddingsClassName = (paddingValue: BackgroundPlatePaddings) => {
    if (!paddingValue) {
        return undefined;
    }

    const paddingClassMap: Record<string, string> = {
        '16': styles.backgroundPlatePadding16,
        '20': styles.backgroundPlatePadding20,
        '24': styles.backgroundPlatePadding24,
        '32': styles.backgroundPlatePadding32,
    };

    const paddingKey = String(paddingValue);
    const paddingClass = paddingClassMap[paddingKey];

    return paddingClass ? { [paddingClass]: true } : undefined;
};
