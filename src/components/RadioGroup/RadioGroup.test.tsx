import { describe, expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { RadioGroup } from './RadioGroup';

const OPTION_DESCRIPTION = 'desc of the second option';
const DEFAULT_PROPS = {
    label: 'some label',
    name: 'some-name',
    onValueChange: vi.fn(),
    options: [
        { label: 'first option', value: 'first' },
        {
            description: OPTION_DESCRIPTION,
            label: 'second option',
            value: 'second'
        }
    ],
    value: 'first'
};

describe('Radio Group', () => {
    describe('Props', () => {
        describe('Disabled', () => {
            test('Passed to the options', async () => {
                const { getByRole, rerender } = await render(
                    <RadioGroup {...DEFAULT_PROPS} />
                );
                const options = getByRole('radio');
                await expect
                    .poll(() => options)
                    .toHaveLength(DEFAULT_PROPS.options.length);
                await Promise.all(
                    options.all().map((o) => {
                        return expect.element(o).not.toBeDisabled();
                    })
                );

                await rerender(
                    <RadioGroup
                        {...DEFAULT_PROPS}
                        disabled
                    />
                );
                await Promise.all(
                    options.all().map((o) => {
                        return expect.element(o).toBeDisabled();
                    })
                );
            });
        });

        describe('Info', () => {
            test('Displays button when set', async () => {
                const { getByRole, rerender } = await render(
                    <RadioGroup {...DEFAULT_PROPS} />
                );

                const button = getByRole('button', { name: 'More info' });
                await expect.element(button).not.toBeInTheDocument();

                await rerender(
                    <RadioGroup
                        {...DEFAULT_PROPS}
                        info={{
                            description: 'some description',
                            title: 'some title'
                        }}
                    />
                );

                await expect.element(button).toBeInTheDocument();
            });

            test('Info is toggled on button click', async () => {
                const { getByRole, getByText } = await render(
                    <RadioGroup
                        {...DEFAULT_PROPS}
                        info={{
                            description: 'some description',
                            title: 'some title'
                        }}
                    />
                );

                const button = getByRole('button', { name: 'More info' });
                const infoTitle = getByText('some title');
                const infoDescription = getByText('some description');
                await expect.element(infoTitle).not.toBeVisible();
                await expect.element(infoDescription).not.toBeVisible();

                // Toggle on
                await button.click();
                await expect.element(infoTitle).toBeVisible();
                await expect.element(infoDescription).toBeVisible();

                // Toggle off
                await button.click();
                await expect.element(infoTitle).not.toBeVisible();
                await expect.element(infoDescription).not.toBeVisible();
            });
        });

        describe('Label', () => {
            test('Displayed in the document', async () => {
                const { getByRole } = await render(
                    <RadioGroup {...DEFAULT_PROPS} />
                );
                const fieldset = getByRole('group', {
                    name: DEFAULT_PROPS.label
                });
                await expect.element(fieldset).toBeInTheDocument();
            });
        });

        describe('Name', () => {
            test('Set on options', async () => {
                const { getByRole } = await render(
                    <RadioGroup {...DEFAULT_PROPS} />
                );
                const options = getByRole('radio');
                await expect
                    .poll(() => options)
                    .toHaveLength(DEFAULT_PROPS.options.length);

                await Promise.all(
                    options.all().map((o) => {
                        return expect
                            .element(o)
                            .toHaveAttribute('name', DEFAULT_PROPS.name);
                    })
                );
            });
        });

        describe('Options', () => {
            test('Displayed as radio input', async () => {
                const { getByRole } = await render(
                    <RadioGroup {...DEFAULT_PROPS} />
                );
                await Promise.all(
                    DEFAULT_PROPS.options.map(async (o) => {
                        const option = getByRole('radio', { name: o.label });
                        await expect.element(option).toBeInTheDocument();
                        await expect
                            .element(option)
                            .toHaveAttribute('value', o.value);
                    })
                );
            });
        });

        describe('Value', () => {
            test('Used to select an option', async () => {
                const { getByRole } = await render(
                    <RadioGroup
                        {...DEFAULT_PROPS}
                        value={DEFAULT_PROPS.options[1].value}
                    />
                );
                const options = getByRole('radio');
                await expect.element(options.nth(0)).not.toBeChecked();
                await expect.element(options.nth(1)).toBeChecked();
            });

            test('Shows description of the selected option', async () => {
                const { getByText, rerender } = await render(
                    <RadioGroup {...DEFAULT_PROPS} />
                );
                const description = getByText(OPTION_DESCRIPTION);
                await expect.element(description).not.toBeInTheDocument();

                // Show description when value is present
                await rerender(
                    <RadioGroup
                        {...DEFAULT_PROPS}
                        value={DEFAULT_PROPS.options[1].value}
                    />
                );
                await expect.element(description).toBeInTheDocument();

                // Option selected has no description
                await rerender(
                    <RadioGroup
                        {...DEFAULT_PROPS}
                        value={DEFAULT_PROPS.options[0].value}
                    />
                );
                await expect.element(description).not.toBeInTheDocument();
            });
        });
    });

    describe('Events', () => {
        describe('Value change', () => {
            test('Option click triggers handler', async () => {
                const handler = vi.fn();
                const { getByText } = await render(
                    <RadioGroup
                        {...DEFAULT_PROPS}
                        onValueChange={handler}
                    />
                );
                const label = getByText(DEFAULT_PROPS.options[1].label);
                await label.click();

                expect(handler).toHaveBeenCalledOnce();
                expect(handler).toHaveBeenCalledWith(
                    DEFAULT_PROPS.options[1].value
                );
            });

            test('Option click does not trigger handler when disabled', async () => {
                const handler = vi.fn();
                const { getByText } = await render(
                    <RadioGroup
                        {...DEFAULT_PROPS}
                        disabled
                        onValueChange={handler}
                    />
                );
                const label = getByText(DEFAULT_PROPS.options[0].label);
                await label.click({ force: true });

                expect(handler).not.toHaveBeenCalled();
            });
        });
    });
});
