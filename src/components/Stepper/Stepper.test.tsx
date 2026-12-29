import { describe, expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { Stepper } from './Stepper';

const STEPS = [
    { label: 'first step', value: 'first-step' },
    { label: 'second step', value: 'second-step' },
    { label: 'third step', value: 'third-step' }
];

const DEFAULT_PROPS = {
    label: 'some label',
    onValueChange: vi.fn(),
    steps: STEPS
};

describe('Stepper', () => {
    describe('Props', () => {
        describe('Label', () => {
            test('Used for accessibility', async () => {
                const { getByRole } = await render(
                    <Stepper {...DEFAULT_PROPS} />
                );
                const nav = getByRole('navigation');
                await expect
                    .element(nav)
                    .toHaveAccessibleName(DEFAULT_PROPS.label);
            });
        });

        describe('Steps', () => {
            test('Displayed as button', async () => {
                const { getByRole } = await render(
                    <Stepper {...DEFAULT_PROPS} />
                );
                await Promise.all(
                    STEPS.map(async (s, i) => {
                        const step = getByRole('button', {
                            name: `${i + 1} ${s.label}`
                        });
                        await expect.element(step).toBeInTheDocument();
                    })
                );
            });
        });

        describe('Value', () => {
            test('Selects the current step', async () => {
                const { getByRole } = await render(
                    <Stepper
                        {...DEFAULT_PROPS}
                        value={STEPS[1].value}
                    />
                );
                const steps = getByRole('button');
                await expect
                    .element(steps.nth(0))
                    .not.toHaveAttribute('aria-current');
                await expect
                    .element(steps.nth(0))
                    .toHaveAccessibleName(`Step 1 done ${STEPS[0].label}`);
                await expect
                    .element(steps.nth(1))
                    .toHaveAttribute('aria-current', 'step');
                await expect
                    .element(steps.nth(2))
                    .not.toHaveAttribute('aria-current');
            });

            test('Defaults to the first step', async () => {
                const { getByRole } = await render(
                    <Stepper {...DEFAULT_PROPS} />
                );
                const steps = getByRole('button');
                await expect
                    .element(steps.nth(0))
                    .toHaveAttribute('aria-current', 'step');
                await expect
                    .element(steps.nth(1))
                    .not.toHaveAttribute('aria-current');
                await expect
                    .element(steps.nth(2))
                    .not.toHaveAttribute('aria-current');
            });
        });
    });

    describe('Events', () => {
        describe('Value change', () => {
            test('Step click triggers handler', async () => {
                const handler = vi.fn();
                const { getByRole } = await render(
                    <Stepper
                        {...DEFAULT_PROPS}
                        onValueChange={handler}
                    />
                );
                const step = getByRole('button', {
                    name: `2 ${STEPS[1].label}`
                });
                await step.click();
                expect(handler).toHaveBeenCalledOnce();
                expect(handler).toHaveBeenCalledWith(STEPS[1].value);
            });
        });
    });
});
