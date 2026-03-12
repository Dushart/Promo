import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';

import { colorStaticPromoClassic } from '@alfalab/core-components/vars/colors-promo.module';

import { setWindowView } from '../../__tests__/utils';

import { PromoMainBlock } from './promo-main-block';
import { type PromoMainBlockProps } from './typings';

const DATA_TEST_ID = 'promo-main-block';

const DEFAULT_PROPS: PromoMainBlockProps = {
    imageProps: { src: '/test-image.jpg', alt: 'Test Image' },
    title: 'Promo Title',
    subtitle: 'Promo Subtitle',
    primaryButtonProps: { onClick: jest.fn(), label: 'Primary' },
    secondaryButtonProps: { onClick: jest.fn(), label: 'Secondary' },
    buttonsGroupLayout: 'horizontal',
    appearance: 'light',
    withBackground: true,
    view: 'page',
    compact: false,
    dataTestId: DATA_TEST_ID,
};

const renderComponent = (props: PromoMainBlockProps = {}) =>
    render(<PromoMainBlock {...DEFAULT_PROPS} {...props} />);

describe('PromoMainBlock', () => {
    afterEach(() => {
        setWindowView('mobile');
    });

    it('should render by default', () => {
        const { container } = renderComponent();

        expect(container).toMatchSnapshot();
        expect(screen.getByTestId(DATA_TEST_ID)).toBeInTheDocument();
        expect(screen.getByRole('img')).toHaveAttribute('src', '/test-image.jpg');
        expect(screen.getByText('Promo Title')).toBeInTheDocument();
        expect(screen.getByText('Promo Subtitle')).toBeInTheDocument();
    });

    it('should display buttons with correct props', () => {
        const onClickPrimary = jest.fn();
        const onClickSecondary = jest.fn();

        const { container } = renderComponent({
            primaryButtonProps: {
                onClick: onClickPrimary,
                label: 'Primary',
            },
            secondaryButtonProps: {
                onClick: onClickSecondary,
                label: 'Secondary',
            },
        });

        expect(container).toMatchSnapshot();

        const primaryButton = screen.getByRole('button', { name: 'Primary' });
        const secondaryButton = screen.getByRole('button', { name: 'Secondary' });

        fireEvent.click(primaryButton);
        expect(onClickPrimary).toHaveBeenCalledTimes(1);

        fireEvent.click(secondaryButton);
        expect(onClickSecondary).toHaveBeenCalledTimes(1);
    });

    it('should apply appearance="dark"', () => {
        setWindowView('desktop');
        const { container } = renderComponent({ appearance: 'dark' });

        expect(container).toMatchSnapshot();
        expect(screen.getByText('Promo Title')).toHaveStyle({ color: colorStaticPromoClassic });
    });

    it('should apply appearance="dark" in mobile', () => {
        setWindowView('mobile');
        const { container } = renderComponent({ appearance: 'dark' });

        expect(container).toMatchSnapshot();
        expect(screen.getByText('Promo Title')).toHaveStyle({ color: colorStaticPromoClassic });
    });

    it('should hide background when withBackground={false}', () => {
        setWindowView('desktop');
        const { container } = renderComponent({ withBackground: false });

        expect(container).toMatchSnapshot();
        expect(screen.queryByTestId('withBackground-plate')).not.toBeInTheDocument();
        expect(screen.getByTestId(DATA_TEST_ID)).toHaveClass(
            'promo-main-block-destkop__wrapper_without-background',
        );
    });

    it('should hide background when withBackground={false} in mobile', () => {
        setWindowView('mobile');
        const { container } = renderComponent({ withBackground: false });

        expect(container).toMatchSnapshot();
        expect(screen.queryByTestId('background-plate')).not.toBeInTheDocument();
    });

    it('should render customAddon content', () => {
        const { container } = renderComponent({
            customAddon: <div data-test-id='custom-addon'>Custom Content</div>,
        });

        expect(container).toMatchSnapshot();
        expect(screen.getByTestId('custom-addon')).toBeInTheDocument();
    });

    it('should use vertical buttons layout', () => {
        const { container } = renderComponent({
            buttonsGroupLayout: 'vertical',
            primaryButtonProps: {
                onClick: jest.fn(),
                label: 'Button',
            },
        });

        expect(container).toMatchSnapshot();
        expect(screen.getByTestId('promo-main-block-buttons-group')).toHaveClass(
            'promo-main-block-buttons-group_layout_vertical',
        );
    });

    it('should render compact version', () => {
        setWindowView('desktop');
        const { container } = renderComponent({ compact: true });

        expect(container).toMatchSnapshot();
        expect(screen.getByText('Promo Title')).toHaveClass('promo-main-block-text_compact');
    });

    it('should render modal view with blur effect', () => {
        setWindowView('desktop');
        const { container } = renderComponent({ view: 'modal', blurEffect: true });

        expect(container).toMatchSnapshot();
        expect(screen.getByTestId(DATA_TEST_ID)).toHaveClass(
            'promo-main-block-destkop__wrapper_view_modal',
        );
        expect(screen.getByTestId(`${DATA_TEST_ID}-blur`)).toHaveStyle({
            background: expect.any(String),
        });
    });

    it('should pass imageProps correctly', () => {
        const testImageProps = { src: '/new-image.jpg', alt: 'New Alt', width: 300 };
        const { container } = renderComponent({ imageProps: testImageProps });

        expect(container).toMatchSnapshot();
        expect(screen.getByRole('img')).toHaveAttribute('src', testImageProps.src);
        expect(screen.getByRole('img')).toHaveAttribute('width', '300');
    });
});
