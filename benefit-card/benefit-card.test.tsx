import React from 'react';
import { render, screen } from '@testing-library/react';

import { type LinkProps } from '@alfalab/core-components/link';

import { setWindowView } from '../../__tests__/utils';

import { BenefitCard } from './benefit-card';
import { type BenefitCardProps } from './typings';

jest.mock('@alfalab/core-components/icon-view/super-ellipse', () => ({
    SuperEllipse: jest.fn(() => <div data-test-id='super-ellipse' />),
}));

describe('BenefitCard', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('Graphic content rendering', () => {
        it('should render SuperEllipse for "icon-view" graphicContent', () => {
            const graphicContent: BenefitCardProps['graphicContent'] = {
                type: 'icon-view',
                props: {},
            };

            const { container } = render(
                <BenefitCard graphicContent={graphicContent} withBackgroundPlate={false} />,
            );

            expect(screen.getByTestId('super-ellipse')).toBeInTheDocument();
            expect(container).toMatchSnapshot();
        });

        it('should render custom addon for "image/icon" graphicContent', () => {
            const graphicContent: BenefitCardProps['graphicContent'] = {
                type: 'image',
                addon: <div data-test-id='custom-addon' />,
            };

            const { container } = render(
                <BenefitCard graphicContent={graphicContent} withBackgroundPlate={false} />,
            );

            expect(screen.getByTestId('custom-addon')).toBeInTheDocument();
            expect(container).toMatchSnapshot();
        });
    });

    describe('BottomSlot behavior', () => {
        it('should render Link for "link" type', () => {
            const props: LinkProps = { children: 'Link' };
            const bottomSlot: BenefitCardProps['bottomSlot'] = { type: 'link', props };

            const { container } = render(<BenefitCard bottomSlot={bottomSlot} />);
            const link = screen.getByText('Link');

            expect(link).toBeInTheDocument();
            expect(container).toMatchSnapshot();
        });

        it('should render custom slot for "custom-slot" type', () => {
            const customSlot = <div data-test-id='custom-slot' />;
            const bottomSlot: BenefitCardProps['bottomSlot'] = {
                type: 'custom-slot',
                slot: customSlot,
            };

            const { container } = render(<BenefitCard bottomSlot={bottomSlot} />);

            expect(screen.getByTestId('custom-slot')).toBeInTheDocument();
            expect(container).toMatchSnapshot();
        });
    });

    describe('Compact view', () => {
        it('should apply compact paddings on desktop', () => {
            setWindowView('desktop');
            const { container } = render(<BenefitCard compactView={true} />);

            expect(container).toMatchSnapshot();
        });

        it('should apply compact paddings on mobile', () => {
            setWindowView('mobile');
            const { container } = render(<BenefitCard compactView={true} />);

            expect(container).toMatchSnapshot();
        });
    });

    describe('Orientation and positioning', () => {
        it('should apply horizontal layout styles', () => {
            render(
                <BenefitCard
                    orientation='horizontal'
                    graphicPosition='right'
                    withBackgroundPlate={false}
                />,
            );
            const wrapper = screen.getByTestId('benefit-card');

            expect(wrapper).toMatchSnapshot();
        });

        it('should apply vertical layout styles', () => {
            render(
                <BenefitCard
                    orientation='vertical'
                    graphicPosition='right'
                    withBackgroundPlate={false}
                />,
            );
            const wrapper = screen.getByTestId('benefit-card');

            expect(wrapper).toMatchSnapshot();
        });
    });

    describe('BackgroundPlate', () => {
        it('should render BackgroundPlate when enabled', () => {
            const { container } = render(<BenefitCard withBackgroundPlate={true} />);

            expect(container).toMatchSnapshot();
        });

        it('should render plain div when disabled', () => {
            const { container } = render(<BenefitCard withBackgroundPlate={false} />);

            expect(container).toMatchSnapshot();
        });
    });

    describe('Additional props', () => {
        it('should display title and subtitle', () => {
            render(<BenefitCard title='Test Title' subtitle='Test Subtitle' />);
            expect(screen.getByText('Test Title')).toBeInTheDocument();
            expect(screen.getByText('Test Subtitle')).toBeInTheDocument();
            expect(screen.getByTestId('benefit-card')).toMatchSnapshot();
        });

        it('should apply dataTestId', () => {
            const { container } = render(<BenefitCard dataTestId='test-card' />);

            expect(screen.getByTestId('test-card')).toBeInTheDocument();
            expect(container).toMatchSnapshot();
        });

        it('should pass className', () => {
            const { container } = render(<BenefitCard className='test-class' />);

            expect(container.querySelector('.test-class')).toBeInTheDocument();
            expect(container).toMatchSnapshot();
        });
    });
});
