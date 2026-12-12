/**
 * How a checkout is paid, as one choice: a fieldset of methods, each a radio row with its
 * name, a hint and the marks it accepts, and a panel under the picked one for its fields or a
 * note about what happens next. The panel opens from the radio's own state.
 *
 * @author [Sergio Xalambrí](https://sergiodxa.com)
 * @copyright Sergio Xalambrí 2026
 */

import type { Handle, Props as TagProps } from "@remix-run/component";

import { mergeMix, raw } from "@sdxc/u/general";

/** The selector matching a method's host. */
const METHOD = '[data-slot="payment-methods-method"]';

/** The selector for a method whose own radio is picked, whatever its panel holds. */
const PICKED = "&:has(> label > input:checked)";

/** What a choice reads when no group surrounds it. */
const DEFAULT_CONTEXT: PaymentMethods.Context = { name: "payment", required: false };

/** Prop types for {@link PaymentMethods} and its parts. */
export namespace PaymentMethods {
	/** Props accepted by {@link PaymentMethods}; the host is a `<fieldset>`. */
	export interface Props extends Omit<TagProps<"fieldset">, "name"> {
		/** The field the pick posts as. */
		name: string;
		/** Has the browser ask for a pick before the form posts. */
		required?: boolean;
	}

	/** What the group shares with its choices. */
	export interface Context {
		name: string;
		required: boolean;
	}

	/** Every native `<legend>` attribute. */
	export interface LegendProps extends TagProps<"legend"> {}

	/** Every native `<div>` attribute. */
	export interface DivProps extends TagProps<"div"> {}

	/** Every native `<span>` attribute. */
	export interface TextProps extends TagProps<"span"> {}

	/** Props accepted by {@link PaymentMethods.Choice}; the children are its label, hint and marks. */
	export interface ChoiceProps extends TagProps<"label"> {
		/** The value the form posts, such as "card" or "invoice". */
		value: string;
		/** Picks the method at first. */
		checked?: boolean;
		/** Keeps the method from being picked, such as one the order's country rules out. */
		disabled?: boolean;
	}
}

/**
 * Renders the group: a `.Legend`, then one `.Method` per way to pay, joined into one
 * bordered list. Fields inside a closed `.Panel` still post with the form, so the server
 * reads only those of the picked method.
 *
 * @example
 * <PaymentMethods name="payment" required>
 * 	<PaymentMethods.Legend>Payment</PaymentMethods.Legend>
 * 	<PaymentMethods.Method>
 * 		<PaymentMethods.Choice value="card" checked>
 * 			<PaymentMethods.Label>Card</PaymentMethods.Label>
 * 			<PaymentMethods.Marks><VisaIcon aria-label="Visa" /></PaymentMethods.Marks>
 * 		</PaymentMethods.Choice>
 * 		<PaymentMethods.Panel><TextField name="card-number">…</TextField></PaymentMethods.Panel>
 * 	</PaymentMethods.Method>
 * </PaymentMethods>
 */
export function PaymentMethods(handle: Handle<PaymentMethods.Props, PaymentMethods.Context>) {
	return () => {
		let { mix, name, required = false, ...rest } = handle.props;
		handle.context.set({ name, required });
		return (
			<fieldset
				data-slot="payment-methods"
				{...rest}
				mix={mergeMix(
					[
						raw({
							minInlineSize: "0",
							margin: "0",
							padding: "0",
							border: "0",
						}),
					],
					mix,
				)}
			/>
		);
	};
}

/** The group's name, such as "Payment". */
PaymentMethods.Legend = function PaymentMethodsLegend(handle: Handle<PaymentMethods.LegendProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<legend
				data-slot="payment-methods-legend"
				{...rest}
				mix={mergeMix(
					[
						raw({
							padding: "0",
							marginBlockEnd: "0.75rem",
							fontSize: "1rem",
							fontWeight: "650",
							color: "var(--ui-neutral-fg-emphasis)",
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/**
 * One way to pay: its `.Choice` row and an optional `.Panel`. The picked method takes a
 * brand border and a tinted row, and rises over its neighbours' borders.
 */
PaymentMethods.Method = function PaymentMethodsMethod(handle: Handle<PaymentMethods.DivProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				data-slot="payment-methods-method"
				{...rest}
				mix={mergeMix(
					[
						raw({
							position: "relative",
							borderRadius: "var(--ui-radius-md, 0.5rem)",
							border: "1px solid var(--ui-neutral-border)",
							backgroundColor: "var(--ui-bg)",
							[`${METHOD} + &`]: {
								marginBlockStart: "-1px",
								borderStartStartRadius: "0",
								borderStartEndRadius: "0",
							},
							[`&:has(+ ${METHOD})`]: { borderEndStartRadius: "0", borderEndEndRadius: "0" },
							[PICKED]: {
								zIndex: "1",
								borderColor: "var(--ui-brand-border-strong)",
								"& > label": { backgroundColor: "var(--ui-brand-bg-tint)" },
							},
							"&:has(> label > input:focus-visible)": {
								zIndex: "1",
								outline: "2px solid var(--ui-brand-ring)",
								outlineOffset: "2px",
							},
							"&:has(> label > input:disabled)": { opacity: "0.55" },
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/**
 * The method's radio row: the radio, then its `.Label` and `.Hint` stacked, with `.Marks` at
 * the end. A click anywhere on the row picks the method.
 *
 * @example <PaymentMethods.Choice value="invoice"><PaymentMethods.Label>Invoice</PaymentMethods.Label></PaymentMethods.Choice>
 */
PaymentMethods.Choice = function PaymentMethodsChoice(handle: Handle<PaymentMethods.ChoiceProps>) {
	return () => {
		let { checked, children, disabled, mix, value, ...rest } = handle.props;
		let group =
			(handle.context.get(PaymentMethods) as PaymentMethods.Context | undefined) ?? DEFAULT_CONTEXT;
		return (
			<label
				data-slot="payment-methods-choice"
				{...rest}
				mix={mergeMix(
					[
						raw({
							display: "grid",
							gridTemplateColumns: "1.125rem minmax(0, 1fr) auto",
							alignItems: "center",
							columnGap: "0.75rem",
							minBlockSize: "var(--ui-target-size, 2.75rem)",
							paddingInline: "1rem",
							paddingBlock: "0.75rem",
							borderRadius: "inherit",
							cursor: "pointer",
							"&:has(input:disabled)": { cursor: "not-allowed" },
							"& > input": {
								gridRow: "1 / span 2",
								inlineSize: "1.125rem",
								blockSize: "1.125rem",
								margin: "0",
								accentColor: "var(--ui-color-brand-600)",
								outline: "none",
							},
							'& > [data-slot="payment-methods-label"], & > [data-slot="payment-methods-hint"]': {
								gridColumn: "2",
							},
							'& > [data-slot="payment-methods-marks"]': { gridColumn: "3", gridRow: "1 / span 2" },
						}),
					],
					mix,
				)}
			>
				<input
					type="radio"
					name={group.name}
					value={value}
					checked={checked ? true : undefined}
					disabled={disabled ? true : undefined}
					required={group.required ? true : undefined}
				/>
				{children}
			</label>
		);
	};
};

/** The method's name, such as "Card" or "Bank transfer". */
PaymentMethods.Label = function PaymentMethodsLabel(handle: Handle<PaymentMethods.TextProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<span
				data-slot="payment-methods-label"
				{...rest}
				mix={mergeMix(
					[
						raw({
							fontSize: "0.9375rem",
							fontWeight: "600",
							color: "var(--ui-neutral-fg-emphasis)",
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/** A quieter line under the name, such as "Pay within 30 days" or a fee. */
PaymentMethods.Hint = function PaymentMethodsHint(handle: Handle<PaymentMethods.TextProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<span
				data-slot="payment-methods-hint"
				{...rest}
				mix={mergeMix([raw({ fontSize: "0.8125rem", color: "var(--ui-neutral-fg-muted)" })], mix)}
			/>
		);
	};
};

/** The marks the method accepts, such as card scheme logos, in a row at the choice's end. */
PaymentMethods.Marks = function PaymentMethodsMarks(handle: Handle<PaymentMethods.TextProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<span
				data-slot="payment-methods-marks"
				{...rest}
				mix={mergeMix(
					[
						raw({
							display: "inline-flex",
							alignItems: "center",
							gap: "0.375rem",
							"& > svg, & > img": { blockSize: "1.5rem", inlineSize: "auto" },
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/**
 * What the picked method needs: its fields, or a note such as "You will be redirected". It
 * is drawn only while its method's radio is picked. A field in a closed panel still takes
 * part in the form, so leave `required` off these fields and check them on the server.
 */
PaymentMethods.Panel = function PaymentMethodsPanel(handle: Handle<PaymentMethods.DivProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				data-slot="payment-methods-panel"
				{...rest}
				mix={mergeMix(
					[
						raw({
							display: "none",
							[`${METHOD}:has(> label > input:checked) > &`]: { display: "grid" },
							gap: "0.75rem",
							padding: "1rem",
							borderBlockStart: "1px solid var(--ui-neutral-border)",
							fontSize: "0.875rem",
							color: "var(--ui-neutral-fg)",
						}),
					],
					mix,
				)}
			/>
		);
	};
};
