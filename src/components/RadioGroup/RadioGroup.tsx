'use client';
import cn from '@/utils/cn';
import { Check, Info } from 'lucide-react';
import type { ChangeEvent } from 'react';
import { useId, useState } from 'react';

interface RadioGroupInfo {
    description: string;
    title: string;
}

interface RadioGroupOption {
    description?: string;
    label: string;
    value: string;
}

interface RadioGroupProps {
    disabled?: boolean;
    info?: RadioGroupInfo;
    label: string;
    name: string;
    onValueChange: (value: string) => void;
    options: RadioGroupOption[];
    value: string;
}

function RadioGroup({
    disabled,
    info,
    label,
    name,
    onValueChange,
    options,
    value
}: RadioGroupProps) {
    const [showInfo, setShowInfo] = useState(false);
    const infoId = useId();
    const selectedOption = options.find((o) => o.value === value);
    const selectedOptionDescriptionId = useId();

    function handleChange(event: ChangeEvent<HTMLInputElement>) {
        onValueChange(event.target.value);
    }

    function handleInfoClick() {
        setShowInfo((prev) => !prev);
    }

    return (
        <fieldset
            aria-describedby={showInfo ? infoId : undefined}
            disabled={disabled}
        >
            {/* Label */}
            <legend className="font-bold text-lg float-left">{label}</legend>

            {info && (
                <button
                    className={cn(
                        'text-primary p-2 cursor-pointer hover:bg-primary-soft rounded-full -mt-px',
                        {
                            'bg-primary-soft': showInfo
                        }
                    )}
                    aria-controls={infoId}
                    aria-expanded={showInfo}
                    type="button"
                    onClick={handleInfoClick}
                >
                    <span className="sr-only">More info</span>
                    <Info size={16} />
                </button>
            )}

            {/* Options */}
            <div className="flex gap-3 mt-1 clear-both">
                {options.map((option) => {
                    const isSelected = option.value === value;
                    return (
                        <label
                            key={option.value}
                            className={cn(
                                'flex items-center gap-2',
                                'rounded-lg border border-border bg-background-surface px-3 py-1 cursor-pointer',
                                'hover:bg-primary-soft',
                                'has-checked:bg-primary-soft has-checked:border-transparent has-checked:ring-2 has-checked:ring-primary',
                                'has-focus-visible:outline-2 has-focus-visible:outline-action-strong outline-offset-4'
                            )}
                        >
                            <input
                                className="sr-only"
                                aria-describedby={
                                    isSelected && option.description
                                        ? selectedOptionDescriptionId
                                        : undefined
                                }
                                checked={isSelected}
                                name={name}
                                type="radio"
                                value={option.value}
                                onChange={handleChange}
                            />
                            {isSelected && (
                                <Check
                                    className="text-primary"
                                    size={16}
                                    strokeWidth={3}
                                />
                            )}
                            {option.label}
                        </label>
                    );
                })}
            </div>

            {/* Description */}
            {selectedOption?.description && (
                <p
                    id={selectedOptionDescriptionId}
                    className="mt-2 text-xs"
                >
                    {selectedOption.description}
                </p>
            )}

            {/* More info */}
            {info && (
                <div
                    id={infoId}
                    className="mt-4 pt-4 px-4 pb-2 bg-background-surface-soft rounded-lg"
                    hidden={!showInfo}
                >
                    <div className="mb-3">
                        <p className="font-bold mb-1">{info.title}</p>
                        <p>{info.description}</p>
                    </div>
                </div>
            )}
        </fieldset>
    );
}

export { RadioGroup, type RadioGroupInfo, type RadioGroupOption };
