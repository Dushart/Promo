import React from 'react';
import { fireEvent, render } from '@testing-library/react';

import { BackgroundPlate, type BackgroundPlateProps, BackgroundPlateView } from '.';

const DATA_ID = 'background-plate';

const getComponent = (props?: Partial<BackgroundPlateProps>) =>
    render(
        <BackgroundPlate {...props} dataTestId={DATA_ID}>
            <div />
        </BackgroundPlate>,
    );

describe('background plate component', () => {
    test('should render with className', () => {
        const component = getComponent({ className: 'bla' });

        expect(component.getByTestId(DATA_ID).classList.contains('bla')).toBeTruthy();
        expect(component).toMatchSnapshot();
    });

    test('should use default view', () => {
        const component = getComponent();

        const element = component.getByTestId(DATA_ID);
        const hasPrimaryClass = Array.from(element.classList).some((className) =>
            className.startsWith('backgroundPlatePrimary'),
        );

        expect(hasPrimaryClass).toBeTruthy();
        expect(component).toMatchSnapshot();
    });

    test('should support secondary view', () => {
        const component = getComponent({ view: BackgroundPlateView.Secondary });

        const element = component.getByTestId(DATA_ID);
        const hasSecondaryClass = Array.from(element.classList).some((className) =>
            className.startsWith('backgroundPlateSecondary'),
        );

        expect(hasSecondaryClass).toBeTruthy();
        expect(component).toMatchSnapshot();
    });

    test('should support dropzone view', () => {
        const component = getComponent({ view: BackgroundPlateView.Dropzone });

        const element = component.getByTestId(DATA_ID);
        const hasDropZoneClass = Array.from(element.classList).some((className) =>
            className.startsWith('backgroundPlateDropZone'),
        );

        expect(hasDropZoneClass).toBeTruthy();
        expect(component).toMatchSnapshot();
    });

    test('should support colored view', () => {
        const component = getComponent({ view: BackgroundPlateView.Colored });

        const element = component.getByTestId(DATA_ID);
        const hasColoredClass = Array.from(element.classList).some((className) =>
            className.startsWith('backgroundPlateColored'),
        );

        expect(hasColoredClass).toBeTruthy();
        expect(component).toMatchSnapshot();
    });

    test('should add className for hover behavior', () => {
        const component = getComponent({ hasHover: true });

        const element = component.getByTestId(DATA_ID);
        const hasClickableClass = Array.from(element.classList).some((className) =>
            className.startsWith('backgroundPlateClickable'),
        );

        expect(hasClickableClass).toBeTruthy();
    });

    test('should add onClick handler', () => {
        const cb = jest.fn();
        const component = getComponent({ onClick: cb });

        fireEvent.click(component.getByTestId(DATA_ID));

        expect(cb).toBeCalledTimes(1);
    });
});
