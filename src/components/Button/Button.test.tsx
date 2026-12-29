import { describe, expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { Button } from './Button';

describe('Button', () => {
    describe('Props', () => {
        describe('Children', () => {
            test('Passed as the button label', async () => {
                const { getByRole } = await render(
                    <Button>
                        <span>First part of the label</span>
                        <span> and the rest of the label</span>
                    </Button>
                );
                const button = getByRole('button', {
                    name: 'First part of the label and the rest of the label'
                });
                await expect.element(button).not.toBeInTheDocument();
            });
        });

        describe('Class name', () => {
            test('Passed to the button', async () => {
                const { getByRole } = await render(
                    <Button className="some-class">Some label</Button>
                );
                const button = getByRole('button');
                await expect.element(button).toHaveClass('some-class');
            });
        });

        describe('Disabled', () => {
            test('Passed to the button', async () => {
                const { getByRole, rerender } = await render(
                    <Button>Some label</Button>
                );

                const button = getByRole('button');
                await expect.element(button).not.toBeDisabled();

                await rerender(<Button disabled>Some label</Button>);
                await expect.element(button).toBeDisabled();
            });
        });

        describe('Prefix icon', () => {
            test('Displayed before the label', async () => {
                const Icon = () => {
                    return <span data-testid="prefix-icon"></span>;
                };
                const { getByRole } = await render(
                    <Button PrefixIcon={Icon}>
                        <span data-testid="label">Label</span>
                    </Button>
                );

                const button = getByRole('button');
                const label = button.getByTestId('label');
                const prefixIcon = button.getByTestId('prefix-icon');

                await expect.element(prefixIcon).toBeInTheDocument();

                const position = prefixIcon
                    .element()
                    .compareDocumentPosition(label.element());
                expect(position).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
            });
        });

        describe('Suffix icon', () => {
            test('Displayed after the label', async () => {
                const Icon = () => {
                    return <span data-testid="suffix-icon"></span>;
                };
                const { getByRole } = await render(
                    <Button SuffixIcon={Icon}>
                        <span data-testid="label">Label</span>
                    </Button>
                );

                const button = getByRole('button');
                const label = button.getByTestId('label');
                const suffixIcon = button.getByTestId('suffix-icon');

                await expect.element(suffixIcon).toBeInTheDocument();

                const position = suffixIcon
                    .element()
                    .compareDocumentPosition(label.element());
                expect(position).toBe(Node.DOCUMENT_POSITION_PRECEDING);
            });
        });

        describe('Type', () => {
            test('Defaults to button', async () => {
                const { getByRole } = await render(<Button>Some label</Button>);
                const button = getByRole('button');
                await expect.element(button).toHaveAttribute('type', 'button');
            });

            test('Can be overwritten', async () => {
                const { getByRole } = await render(
                    <Button type="submit">Some label</Button>
                );
                const button = getByRole('button');
                await expect.element(button).toHaveAttribute('type', 'submit');
            });
        });

        describe('Variant', () => {
            test('Displays a border when outline', async () => {
                const { rerender, getByRole } = await render(
                    <Button>Some label</Button>
                );
                const button = getByRole('button');
                await expect
                    .element(button)
                    .not.toHaveStyle('border-width: 1px');

                await rerender(<Button variant="outline">Some label</Button>);
                await expect.element(button).toHaveStyle('border-width: 1px');
            });
        });
    });

    describe('Events', () => {
        describe('Click', () => {
            test('Triggers the handler', async () => {
                const handler = vi.fn();
                const { getByRole } = await render(
                    <Button onClick={handler}>Some label</Button>
                );
                const button = getByRole('button');
                await button.click();
                expect(handler).toHaveBeenCalledOnce();
            });

            test('Does not trigger the handler when disabled', async () => {
                const handler = vi.fn();
                const { getByRole } = await render(
                    <Button
                        disabled
                        onClick={handler}
                    >
                        Some label
                    </Button>
                );
                const button = getByRole('button');
                await button.click({ force: true });
                expect(handler).not.toHaveBeenCalled();
            });
        });
    });
});
