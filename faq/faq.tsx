import React from 'react';
import { createCn } from 'bem-react-classname';

import { useCorpIsDesktop } from '../utils/use-corp-is-desktop';

import { FAQItem } from './faq-item';
import { type FAQProps } from './types';

import './faq.css';

export const FAQ: React.FC<FAQProps> = ({
    className,
    preExpanded,
    isAccordion,
    items,
    hideBorders,
    hideBorderForItems,
    additionalAnswerTextProps = {},
    additionalQuestionTextProps = {},
    onItemClick,
    dataTestId,
    promo = false,
    promoBackground,
}) => {
    const isDesktop = useCorpIsDesktop();
    const cn = createCn('faq', className);
    const [expandedItemsIds, setExpandedItemsIds] = React.useState(
        new Set(Array.isArray(preExpanded) ? preExpanded : [preExpanded]),
    );

    const handleItemClick = (id: string) => {
        onItemClick?.(id);

        setExpandedItemsIds((prevExpandedItems) => {
            const newState = new Set(prevExpandedItems);

            if (prevExpandedItems.has(id)) {
                newState.delete(id);

                return newState;
            }

            if (isAccordion) {
                newState.clear();

                return newState.add(id);
            }

            return newState.add(id);
        });
    };

    return (
        <div
            className={cn({
                'promo-desktop': promo && isDesktop,
                'promo-mobile': promo && !isDesktop,
            })}
            data-test-id={dataTestId}
        >
            {items.map(({ id, question, answer }) => (
                <FAQItem
                    key={id}
                    id={id}
                    question={question}
                    dataTestId={dataTestId}
                    answer={answer}
                    additionalAnswerTextProps={additionalAnswerTextProps}
                    additionalQuestionTextProps={additionalQuestionTextProps}
                    isExpanded={expandedItemsIds.has(id)}
                    onClick={handleItemClick}
                    border={!(hideBorders || hideBorderForItems?.includes(id) || promo)}
                    promo={promo}
                    isDesktop={isDesktop}
                    promoBackground={promoBackground}
                />
            ))}
        </div>
    );
};
