'use client';
import cn from '@/utils/cn';
import type { ChangeEvent } from 'react';

interface RadioGroupOption {
    label: string;
    value: string;
}

interface RadioGroupProps {
    value: string;
    name: string;
    onValueChange: (value: string) => void;
    options: RadioGroupOption[];
}

function RadioGroup({ value, name, onValueChange, options }: RadioGroupProps) {
    function handleChange(event: ChangeEvent<HTMLInputElement>) {
        onValueChange(event.target.value);
    }

    return (
        <fieldset>
            <legend className="sr-only">Select an option</legend>
            <div className="flex gap-3">
                {options.map((option) => (
                    <label
                        key={option.value}
                        className={cn(
                            'rounded-lg border border-border bg-background-surface px-4 py-1 cursor-pointer',
                            'hover:bg-primary-soft',
                            'has-checked:bg-primary-soft has-checked:border-transparent has-checked:ring-2 has-checked:ring-primary',
                            'has-focus-visible:outline-2 has-focus-visible:outline-primary'
                        )}
                    >
                        <input
                            className="sr-only"
                            checked={option.value === value}
                            name={name}
                            type="radio"
                            value={option.value}
                            onChange={handleChange}
                        />
                        {option.label}
                    </label>
                ))}
            </div>
        </fieldset>
    );
}

export { RadioGroup, type RadioGroupOption };
