import React from 'react';
import { createCn } from 'bem-react-classname';

import { Link } from '@alfalab/core-components/link';
import { Typography } from '@alfalab/core-components/typography';
import { ChevronRightSIcon } from '@alfalab/icons-glyph/ChevronRightSIcon';

import { BackgroundPlate, BackgroundPlateView } from '../../background-plate';
import { type BenefitCardProps } from '../typings';

import { getGraphicType } from './utils/get-graphic-type';
import { renderGraphic } from './utils/render-graphic';

import './benefit-card-base.css';

type BenefitCardBaseProps = {
    mobile: boolean;
    backgroundColor: 'base-bg-alt' | 'base-bg';
    paddings: 32 | 24 | 20 | 16;
} & BenefitCardProps;

export const BenefitCardBase = React.forwardRef<HTMLDivElement, BenefitCardBaseProps>(
    (
        {
            graphicContent,
            graphicPosition,
            orientation = 'horizontal',
            className,
            title,
            subtitle,
            dataTestId = 'benefit-card',
            mobile = false,
            backgroundColor,
            paddings,
            compactView,
            withBackgroundPlate = true,
            backgroundPlateProps = {},
            textAling = 'start',
            titleView = 'primary',
            bottomSlot,
            spaced,
            customHeight,
            rightTitleAddon,
            rightSubtitleAddon,
        },
        ref,
    ) => {
        const cn = createCn('benefit-card', className);

        const graphicType = getGraphicType(graphicContent?.type, mobile);

        const graphicSlot = graphicContent && (
            <div
                className={cn('graphic-wrapper', {
                    'graphic-position': graphicPosition,
                    'align-end': graphicPosition === 'right' && orientation === 'vertical',
                    'graphic-type': graphicType,
                    image: graphicType === 'small-image' || graphicType === 'image',
                    mobile,
                    flex: orientation === 'vertical',
                })}
            >
                {renderGraphic(graphicContent, mobile)}
            </div>
        );

        const contentSlot = (
            <div
                className={cn('content', {
                    aling: orientation === 'horizontal' && textAling,
                    flex: orientation === 'vertical',
                })}
            >
                {(title || subtitle) && (
                    <div
                        className={cn('text', {
                            mobile,
                        })}
                    >
                        {title && (
                            <div className={cn('text-block')}>
                                <Typography.TitleResponsive
                                    tag='div'
                                    view={titleView === 'primary' ? 'small' : 'xsmall'}
                                    color='primary'
                                    font='system'
                                >
                                    {title}
                                </Typography.TitleResponsive>

                                {rightTitleAddon && (
                                    <div className={cn('addon-container')}>{rightTitleAddon}</div>
                                )}
                            </div>
                        )}

                        {subtitle && (
                            <div className={cn('text-block')}>
                                <Typography.Text
                                    view={
                                        titleView === 'secondary' && mobile
                                            ? 'primary-small'
                                            : 'primary-medium'
                                    }
                                    color='secondary'
                                >
                                    {subtitle}
                                </Typography.Text>

                                {rightSubtitleAddon && (
                                    <div className={cn('addon-container')}>
                                        {rightSubtitleAddon}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                )}
                {bottomSlot && (
                    <div className={cn('bottom-addon')}>
                        {bottomSlot.type === 'custom-slot' && bottomSlot.slot}
                        {bottomSlot.type === 'link' && (
                            <Link
                                underline={false}
                                rightAddons={<ChevronRightSIcon />}
                                {...bottomSlot?.props}
                            />
                        )}
                    </div>
                )}
            </div>
        );

        const content =
            orientation === 'vertical' ? (
                <React.Fragment>
                    {contentSlot}
                    {graphicSlot}
                </React.Fragment>
            ) : (
                <React.Fragment>
                    {graphicSlot}
                    {contentSlot}
                </React.Fragment>
            );

        const getWrapperClassName = () => {
            const getClassName = () =>
                cn({
                    orientation,
                    'space-between': graphicPosition === 'right' && orientation === 'horizontal',
                    'compact-view': compactView,
                    mobile,
                    spaced,
                });

            if (withBackgroundPlate) {
                return getClassName();
            }

            return getClassName();
        };

        return (
            <div style={{ height: customHeight }} ref={ref}>
                {withBackgroundPlate ? (
                    <BackgroundPlate
                        backgroundColor={backgroundColor}
                        view={BackgroundPlateView.Primary}
                        dataTestId={dataTestId}
                        paddings={paddings}
                        className={getWrapperClassName()}
                        promo={false}
                        withoutBorder={true}
                        {...backgroundPlateProps}
                    >
                        {content}
                    </BackgroundPlate>
                ) : (
                    <div className={getWrapperClassName()} data-test-id={dataTestId}>
                        {content}
                    </div>
                )}
            </div>
        );
    },
);
