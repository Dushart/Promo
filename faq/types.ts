import type React from 'react';

import { type TextProps } from '@alfalab/core-components/typography';

export type FAQProps = {
    /**
     * Массив с вопросами и ответами
     */
    items: FAQItemType[];

    /**
     * Позволяет отключить бордеры у всех аккордионов
     */
    hideBorders?: boolean;

    /**
     * Позволяет отключить бордеры у каждого отдельного аккордиона (указывается id из items)
     */
    hideBorderForItems?: Array<FAQItemType['id']>;

    /**
     * Дополнительный класс
     */
    className?: string;

    /**
     * Флаг, отвечает за схлопывание остальных вопросов при открытии нового
     */
    isAccordion?: boolean;

    /**
     * Изначально открытый пункт или пункты (указывается id из items)
     */
    preExpanded?: FAQItemType['id'] | Array<FAQItemType['id']>;

    /**
     * Дополнительные пропсы для компонента Typography.Text для вопроса
     */
    additionalQuestionTextProps?: TextProps;

    /**
     * Дополнительные пропсы для компонента Typography.Text для ответа
     */
    additionalAnswerTextProps?: TextProps;

    /**
     * Дополнительный обработчик клика на вопрос
     */
    onItemClick?: (id: FAQItemType['id']) => void;

    /**
     * Идентификатор для систем автоматизированного тестирования
     */
    dataTestId?: string;

    /**
     * Режим Promo
     */
    promo?: boolean;

    /**
     * Цвет FAQ плашек в Promo режиме
     */
    promoBackground?: 'base-bg' | 'base-bg-alt';
};

export type FAQItemType = {
    /**
     * Идентификатор
     */
    id: string;

    /**
     * Вопрос
     */
    question: React.ReactNode;

    /**
     * Ответ
     */
    answer: React.ReactNode;
};

export type FAQItemProps = FAQItemType & {
    /**
     * Обработчик клика по вопросу
     */
    onClick: (id: string) => void;

    /**
     * Флаг, переключает видимость компонента
     */
    isExpanded?: boolean;

    /**
     * Флаг, позволяет управлять видимостью бордера
     */
    border?: boolean;

    /**
     * Дополнительные пропсы для компонента Typography.Text для вопроса
     */
    additionalQuestionTextProps?: TextProps;

    /**
     * Дополнительные пропсы для компонента Typography.Text для ответа
     */
    additionalAnswerTextProps?: TextProps;

    /**
     * Идентификатор для систем автоматизированного тестирования
     */
    dataTestId?: string;

    /**
     * Режим Promo
     */
    promo?: boolean;

    /**
     * Признак desktop устройства. Влияет на стилизацию компонента.
     */
    isDesktop?: boolean;

    /**
     * Цвет FAQ плашек в Promo режиме
     */
    promoBackground?: 'base-bg' | 'base-bg-alt';
};
