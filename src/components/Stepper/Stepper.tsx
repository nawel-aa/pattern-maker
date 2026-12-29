import cn from '@/utils/cn';
import { Check } from 'lucide-react';

interface StepperStep<T extends string> {
    label: string;
    value: T;
}

interface StepperProps<T extends string> {
    label: string;
    onValueChange: (value: NoInfer<T>) => void;
    steps: readonly StepperStep<T>[];
    value?: NoInfer<T>;
}

function Stepper<T extends string>({
    label,
    onValueChange,
    steps,
    value
}: StepperProps<T>) {
    const selectedStepIndex = Math.max(
        steps.findIndex((s) => s.value === value),
        0
    );

    return (
        <nav aria-label={label}>
            <ol className="flex text-center">
                {steps.map((step, i) => {
                    return (
                        <li
                            key={step.value}
                            className={cn(
                                'relative min-w-0 grow shrink basis-0',
                                {
                                    'after:absolute after:top-3 after:-right-50/100 after:left-50/100 after:h-1 after:mx-8 after:rounded-full':
                                        i < steps.length - 1,
                                    'after:bg-primary': i < selectedStepIndex,
                                    'after:bg-border': i >= selectedStepIndex
                                }
                            )}
                        >
                            <button
                                className="flex flex-col items-center w-full cursor-pointer group"
                                aria-current={
                                    i === selectedStepIndex ? 'step' : undefined
                                }
                                type="button"
                                onClick={() => onValueChange(step.value)}
                            >
                                <span
                                    className={cn(
                                        'rounded-full flex items-center justify-center w-8 h-8 mb-2 font-bold',
                                        'group-hover:outline-5 group-hover:outline-primary-soft',
                                        {
                                            'bg-primary text-foreground-alt':
                                                i <= selectedStepIndex,
                                            'outline-5 outline-primary-soft':
                                                i === selectedStepIndex,
                                            'border-2 border-border-strong text-foreground-muted bg-background-surface':
                                                i > selectedStepIndex
                                        }
                                    )}
                                >
                                    {i < selectedStepIndex ? (
                                        <span>
                                            <span className="sr-only">
                                                Step {i + 1} done
                                            </span>
                                            <Check size={18} />
                                        </span>
                                    ) : (
                                        <span>{i + 1}</span>
                                    )}
                                </span>

                                <span
                                    className={cn(
                                        'text-sm font-bold truncate w-full',
                                        {
                                            'text-foreground-muted':
                                                i > selectedStepIndex
                                        }
                                    )}
                                    title={step.label}
                                >
                                    {step.label}
                                </span>
                            </button>
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}

export { Stepper };
