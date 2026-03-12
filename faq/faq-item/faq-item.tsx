import React from 'react';
import { createCn } from 'bem-react-classname';

import { Accordion } from '@alfalab/core-components/accordion';
import { Typography } from '@alfalab/core-components/typography';

import { BackgroundPlate } from '../../background-plate';
import { type FAQItemProps } from '../types';

import './faq-item.css';

const DEFAULT_MODIFICATOR = { 'limit-width': true };

const cn = createCn('faq-item');

export const FAQItem: React.FC<FAQItemProps> = ({
    question,
    answer,
    id,
    isExpanded = false,
    border = true,
    additionalAnswerTextProps = {},
    additionalQuestionTextProps = {},
    onClick,
    dataTestId,
    isDesktop = true,
    promo = false,
    promoBackground,
}) => {
    const handleExpand = () => {
        onClick(id);
    };

    const headerClassName = promo
        ? cn('header', {
              'promo-desktop': isDesktop,
              'promo-mobile': !isDesktop,
          })
        : undefined;

    const header =
        typeof question === 'string' ? (
            <Typography.Text
                view='primary-large'
                weight='medium'
                {...additionalQuestionTextProps}
                className={headerClassName}
            >
                {question}
            </Typography.Text>
        ) : (
            question
        );

    const children =
        typeof answer === 'string' ? (
            <Typography.Text view='primary-medium' {...additionalAnswerTextProps}>
                {answer}
            </Typography.Text>
        ) : (
            answer
        );

    return promo ? (
        <BackgroundPlate
            promo={true}
            hasHover={false}
            withoutBorder={true}
            backgroundColor={promoBackground || (isDesktop ? 'base-bg-alt' : 'base-bg')}
        >
            <div style={{ padding: isDesktop ? '32px' : '20px' }}>
                <Accordion
                    header={header}
                    onExpandedChange={handleExpand}
                    controlPosition='end'
                    expanded={isExpanded}
                    className={cn({ promo })}
                    dataTestId={`${dataTestId}-${id}`}
                    containerClassName={cn('container')}
                    bodyContentClassName={cn(DEFAULT_MODIFICATOR)}
                    headerClassName={cn(DEFAULT_MODIFICATOR)}
                >
                    {children}
                </Accordion>
            </div>
        </BackgroundPlate>
    ) : (
        <Accordion
            header={header}
            onExpandedChange={handleExpand}
            controlPosition='end'
            expanded={isExpanded}
            className={cn({ border })}
            dataTestId={`${dataTestId}-${id}`}
            containerClassName={cn('container')}
            bodyContentClassName={cn(DEFAULT_MODIFICATOR)}
            headerClassName={cn(DEFAULT_MODIFICATOR)}
        >
            {children}
        </Accordion>
    );
};
