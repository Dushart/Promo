export type PromoMainBlockProps = {
    /**
     * Дополнительный css класс
     */
    className?: string;

    /**
     * Кастомный слот под текстовым блоком
     */
    customAddon?: React.ReactNode;

    /**
     * Использование BackgroundPlate
     * @default true
     */
    withBackground?: boolean;

    /**
     * Темный или светлый вид компонента
     * @default light
     */
    appearance?: 'dark' | 'light';

    /**
     * Добавляет blur снизу картинки только для десктопного вида
     * @default true
     */
    blurEffect?: boolean;

    /**
     * Вид отображения
     */
    view?: 'page' | 'modal';

    /**
     * Кастомный цвет заднего фона
     */
    backgroundColor?: string;

    /**
     * Расположение кнопок по вертикали или горизонтали
     */
    buttonsGroupLayout?: ButtonsGroupProps['layout'];

    /**
     * Пропсы для картинки
     */
    imageProps?: React.ComponentPropsWithoutRef<'img'>;

    /**
     * Компактный вид отображения
     */
    compact?: boolean;

    /**
     * Идентификатор для автоматизированного тестирования
     */
    dataTestId?: string;
} & Pick<ButtonsGroupProps, 'primaryButtonProps' | 'secondaryButtonProps'> &
    Pick<TextProps, 'title' | 'subtitle'>;

type ButtonProps = {
    onClick: () => void;
    label: string;
};

export type ButtonsGroupProps = {
    /**
     * Пропсы для primary кнопки
     */
    primaryButtonProps?: ButtonProps;

    /**
     * Пропсы для secondary кнопки
     */
    secondaryButtonProps?: ButtonProps;

    /**
     * Расположение кнопок по вертикали или горизонтали
     */
    layout?: 'vertical' | 'horizontal';

    /**
     * Модальный вид отображения
     */
    isModalView?: boolean;

    /**
     * Использование статичного цвета для appearance='dark'
     */
    staticColor?: boolean;

    /**
     * Дополнительный отступ сверху
     */
    hideTopMargin?: boolean;

    /**
     * Компактный вид отображения
     */
    compact?: boolean;

    /**
     * Идентификатор для автоматизированного тестирования
     */
    dataTestId?: string;
};

export type TextProps = {
    /**
     * Текст для заголовка
     */
    title?: string;

    /**
     * Текст для подзаголовка
     */
    subtitle?: string;

    /**
     * Мобильная или десктопная версия
     */
    mobile?: boolean;

    /**
     * Использование статичного цвета для appearance='dark'
     */
    staticColor?: boolean;

    /**
     * Компактный вид отображения
     */
    compact?: boolean;

    /**
     * Идентификатор для автоматизированного тестирования
     */
    dataTestId?: string;
};
