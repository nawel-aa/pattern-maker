import cn from '@/utils/cn';
import { ComponentProps, ComponentType, ReactNode } from 'react';

interface IconProps {
    size: number;
}

interface ButtonProps extends ComponentProps<'button'> {
    children: ReactNode;
    PrefixIcon?: ComponentType<IconProps>;
    SuffixIcon?: ComponentType<IconProps>;
    variant?: 'primary' | 'outline';
}

function Button({
    children,
    className,
    PrefixIcon,
    SuffixIcon,
    variant = 'primary',
    ...rest
}: ButtonProps) {
    const isOutline = variant === 'outline';

    return (
        <button
            className={cn(
                'flex items-center gap-2 rounded-full py-3 px-4 cursor-pointer font-bold text-sm transition-all',
                'hover:-translate-y-0.5 motion-reduce:hover:translate-none active:translate-0',
                'disabled:bg-background-surface-soft disabled:shadow-none disabled:border disabled:border-border disabled:text-foreground-muted disabled:translate-0 disabled:cursor-auto',
                {
                    'bg-action mb-0.5 shadow-action-primary motion-reduce:hover:shadow-action-primary hover:shadow-action-primary-focused active:shadow-action-primary':
                        !isOutline,
                    'border border-border bg-background-surface hover:shadow-action-outline-focused motion-reduce:hover:shadow-none active:shadow-none':
                        isOutline
                },
                className
            )}
            type="button"
            {...rest}
        >
            {PrefixIcon && <PrefixIcon size={16} />}
            {children}
            {SuffixIcon && <SuffixIcon size={16} />}
        </button>
    );
}

export { Button };
