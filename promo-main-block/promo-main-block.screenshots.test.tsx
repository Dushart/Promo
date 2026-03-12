import React from 'react';

import { CustomSlot } from '../../cypress/components/custom-slot';
import { getScreenshotsPaths } from '../../cypress/utils';

import Image from './images/mock-image.png';
import { PromoMainBlock } from './promo-main-block';
import { type PromoMainBlockProps } from './typings';

const dataTestId = 'promo-main-block';
const createTestImageProps = () => ({
    src: Image,
});

const mockImageProps = createTestImageProps();

const customAddon = (
    <CustomSlot
        cssProps={{
            width: 'calc(100% - 20px)',
            height: 200,
        }}
    />
);

type ComponentProps = PromoMainBlockProps & {
    withBackgroundColor?: boolean;
};

const Component = ({ withBackgroundColor = true, ...props }: ComponentProps) => (
    <div
        style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100vh',
            padding: 20,
            backgroundColor: withBackgroundColor ? '#F2F3F5' : '',
            width: '100%',
        }}
    >
        <PromoMainBlock
            dataTestId={dataTestId}
            title='Title'
            subtitle='Subtitle'
            imageProps={mockImageProps}
            blurEffect={true}
            view='page'
            {...props}
        />
    </div>
);

describe('PromoMainBlock', () => {
    const paths = getScreenshotsPaths();

    beforeEach(() => cy.viewport(1280, 720));

    describe('Basic Render', () => {
        it('should render default promo card', () => {
            cy.mount(<Component />);
            cy.matchImageSnapshot(paths);
        });

        it('should render without blur', () => {
            cy.mount(<Component blurEffect={false} />);
            cy.matchImageSnapshot(paths);
        });

        it('should render compact', () => {
            cy.mount(<Component compact={true} />);
            cy.matchImageSnapshot(paths);
        });

        it('should render with customAddon', () => {
            cy.mount(<Component customAddon={customAddon} />);
            cy.matchImageSnapshot(paths);
        });

        it('should render without background', () => {
            cy.mount(<Component withBackground={false} />);
            cy.matchImageSnapshot(paths);
        });

        it('should render in light appearance', () => {
            cy.mount(<Component appearance='light' />);
            cy.matchImageSnapshot(paths);
        });

        it('should render in dark appearance', () => {
            cy.mount(<Component appearance='dark' />);
            cy.matchImageSnapshot(paths);
        });

        it('should render with custom background color', () => {
            cy.mount(<Component backgroundColor='red' />);
            cy.matchImageSnapshot(paths);
        });

        it('should render with buttons', () => {
            cy.mount(
                <Component
                    primaryButtonProps={{ label: 'Primary', onClick: () => {} }}
                    secondaryButtonProps={{ label: 'Secondary', onClick: () => {} }}
                />,
            );
            cy.matchImageSnapshot(paths);
        });

        it('should render in vertical layout in buttons', () => {
            cy.mount(
                <Component
                    buttonsGroupLayout='vertical'
                    primaryButtonProps={{ label: 'Primary', onClick: () => {} }}
                    secondaryButtonProps={{ label: 'Secondary', onClick: () => {} }}
                />,
            );
            cy.matchImageSnapshot(paths);
        });

        it('should render in mobile', () => {
            cy.viewport(720, 720);
            cy.mount(<Component withBackground={false} />);
            cy.matchImageSnapshot(paths);
        });

        it('should render in mobile with background', () => {
            cy.viewport(720, 720);
            cy.mount(<Component withBackground={true} withBackgroundColor={false} />);
            cy.matchImageSnapshot(paths);
        });

        it('should render in mobile with custom addon', () => {
            cy.viewport(720, 720);
            cy.mount(<Component withBackground={false} customAddon={customAddon} />);
            cy.matchImageSnapshot(paths);
        });

        it('should render with buttons in mobile', () => {
            cy.viewport(720, 720);
            cy.mount(
                <Component
                    primaryButtonProps={{ label: 'Primary', onClick: () => {} }}
                    secondaryButtonProps={{ label: 'Secondary', onClick: () => {} }}
                />,
            );
            cy.matchImageSnapshot(paths);
        });

        it('should render in mobile in vertical layout in buttons', () => {
            cy.viewport(720, 720);
            cy.mount(
                <Component
                    buttonsGroupLayout='vertical'
                    primaryButtonProps={{ label: 'Primary', onClick: () => {} }}
                    secondaryButtonProps={{ label: 'Secondary', onClick: () => {} }}
                />,
            );
            cy.matchImageSnapshot(paths);
        });
    });
});
