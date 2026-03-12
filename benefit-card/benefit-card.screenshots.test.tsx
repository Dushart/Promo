import React from 'react';

import DiamondsMIcon from '@alfalab/icons-glyph/DiamondsMIcon';

import BenefitCardDemoImage from '../../cypress/assets/images/benefit-card-demo.png';
import { CustomSlot } from '../../cypress/components/custom-slot';
import { generateSnapshotTestCases } from '../../cypress/utils';

import { BenefitCard } from './benefit-card';
import { type BenefitCardProps } from './typings';

import './docs/demo.css';

const dataTestId = 'benefit-card-wrapper';

const Component = (props: BenefitCardProps = {}, withBackgroundColor = false) => (
    <div
        data-test-id={dataTestId}
        style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100vh',
            width: '100vw',
            padding: '20px',
            backgroundColor: withBackgroundColor ? '#F3F4F5' : 'white',
        }}
    >
        <div style={{ width: 400, height: 400 }}>
            <BenefitCard {...props} />
        </div>
    </div>
);

describe('BenefitCard', () => {
    generateSnapshotTestCases<BenefitCardProps>({
        description: 'Should render different graphics',
        Component,
        dataTestId,
        propMatrix: {
            title: 'Title',
            subtitle: 'Subtitle',
            graphicContent: [
                { type: 'icon', addon: <DiamondsMIcon /> },
                { type: 'icon-view', props: {} },
                {
                    type: 'image',
                    addon: (
                        <img
                            alt='demo'
                            src={BenefitCardDemoImage}
                            style={{ width: '100%', height: '100%' }}
                        />
                    ),
                },
            ],
        },
    });

    generateSnapshotTestCases<BenefitCardProps>({
        description: 'Should render different slots',
        Component,
        dataTestId,
        propMatrix: {
            title: 'Title',
            subtitle: 'Subtitle',
            bottomSlot: [
                { type: 'custom-slot', slot: <CustomSlot /> },
                { type: 'link', props: { children: 'Link' } },
            ],
        },
    });

    generateSnapshotTestCases<BenefitCardProps>({
        description: 'Should render different positions',
        Component,
        dataTestId,
        propMatrix: {
            title: 'Title',
            subtitle: 'Subtitle',
            graphicContent: [
                {
                    type: 'image',
                    addon: (
                        <img
                            alt='demo'
                            src={BenefitCardDemoImage}
                            style={{ width: '100%', height: '100%' }}
                        />
                    ),
                },
            ],
            graphicPosition: ['left', 'right'],
            orientation: ['horizontal', 'vertical'],
        },
    });

    generateSnapshotTestCases<BenefitCardProps>({
        description: 'Should render compact',
        Component,
        dataTestId,
        propMatrix: {
            title: 'Title',
            subtitle: 'Subtitle',
            graphicContent: [{ type: 'icon-view', props: {} }],
            compactView: [true, false],
        },
    });

    generateSnapshotTestCases<BenefitCardProps>({
        description: 'Should render backgroundPlate',
        Component,
        dataTestId,
        propMatrix: {
            title: 'Title',
            subtitle: 'Subtitle',
            graphicContent: [{ type: 'icon-view', props: {} }],
            withBackgroundPlate: [true, false],
        },
    });

    generateSnapshotTestCases<BenefitCardProps>({
        description: 'Should render right addon',
        Component,
        dataTestId,
        propMatrix: {
            title: 'Title',
            subtitle: 'Subtitle',
            rightTitleAddon: <div className='title-addon' />,
            rightSubtitleAddon: <div className='title-addon' />,
        },
    });
});
