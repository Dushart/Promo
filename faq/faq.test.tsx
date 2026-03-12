import React from 'react';
import { fireEvent, render } from '@testing-library/react';

import { FAQ, type FAQProps } from '.';

const items = [
    {
        id: 'qa1',
        question: 'Lorem ipsum dolor sit amet?',
        answer: 'Consectetur adipiscing elit!',
    },
    {
        id: 'qa2',
        question: 'Sed do eiusmod tempor?',
        answer: 'Incididunt ut labore et dolore magna aliqua.',
    },
];

const renderComponent = (props: Partial<FAQProps> = {}) => render(<FAQ {...props} items={items} />);

describe('FAQ', () => {
    it('should render FAQ element', () => {
        const wrapper = renderComponent();

        expect(wrapper).toMatchSnapshot();
    });

    it('should pass custom className', () => {
        const customClass = 'className';
        const wrapper = renderComponent({ className: customClass });

        const elementWithClass = wrapper.container.querySelector(`.${customClass}`);

        expect(elementWithClass).toBeInTheDocument();
    });

    it('should pass data-test-id', () => {
        const dataTestId = 'dataTestId';
        const wrapper = renderComponent({ dataTestId });

        const elementWithTestId = wrapper.getByTestId(dataTestId);

        expect(elementWithTestId).toBeInTheDocument();

        items.forEach((item) => {
            const faqItem = wrapper.getByTestId(`${dataTestId}-${item.id}`);

            expect(faqItem).toBeInTheDocument();
        });
    });

    it('should not be open by default', () => {
        const wrapper = renderComponent();

        const accordions = wrapper.getAllByRole('button');

        accordions.forEach((accordion) => {
            expect(accordion).toHaveAttribute('aria-expanded', 'false');
        });
    });

    it('should be open by default with preExpanded', () => {
        const wrapper = renderComponent({ preExpanded: 'qa1' });

        const accordion = wrapper.getAllByRole('button')[0];

        expect(accordion).toHaveAttribute('aria-expanded', 'true');
    });

    it('should be open by default with multiplte preExpanded', () => {
        const wrapper = renderComponent({ preExpanded: ['qa1', 'qa2'] });

        const accordions = wrapper.getAllByRole('button');

        accordions.forEach((accordion) => {
            expect(accordion).toHaveAttribute('aria-expanded', 'true');
        });
    });

    it('should work correctly with isAccordion', () => {
        const wrapper = renderComponent({ isAccordion: true });

        const accordions = wrapper.getAllByRole('button');

        accordions.forEach((accordion) => {
            fireEvent.click(accordion);
        });

        const accordionsAfterClicks = wrapper.getAllByRole('button');

        expect(accordionsAfterClicks[0]).toHaveAttribute('aria-expanded', 'false');
        expect(accordionsAfterClicks[1]).toHaveAttribute('aria-expanded', 'true');
    });

    it('should show borders by default', () => {
        const wrapper = renderComponent();

        const faqItems = wrapper.container.querySelectorAll('.faq-item_border');

        expect(faqItems).toHaveLength(2);
    });

    it('should hide borders with hideBorders', () => {
        const wrapper = renderComponent({ hideBorders: true });

        const faqItems = wrapper.container.querySelectorAll('.faq-item_border');

        expect(faqItems).toHaveLength(0);
    });

    it('should work correctly with hideBorderForItems', () => {
        const wrapper = renderComponent({ hideBorderForItems: [items[0].id] });

        const faqItems = wrapper.container.querySelectorAll('.faq-item_border');

        expect(faqItems).toHaveLength(1);
    });

    it('should correctly close if open', () => {
        const wrapper = renderComponent({ preExpanded: items[0].id });

        const accordion = wrapper.getAllByRole('button')[0];

        expect(accordion).toHaveAttribute('aria-expanded', 'true');

        fireEvent.click(accordion);

        const accordionAfterClose = wrapper.getAllByRole('button')[0];

        expect(accordionAfterClose).toHaveAttribute('aria-expanded', 'false');
    });

    it('should call onItemClick if passed', () => {
        const onItemClick = jest.fn();
        const wrapper = renderComponent({ onItemClick });

        const accordions = wrapper.getAllByRole('button');

        accordions.forEach((accordion) => {
            fireEvent.click(accordion);
        });

        onItemClick.mock.calls.forEach((call, index) => {
            expect(call[0]).toBe(items[index].id);
        });
    });
});
