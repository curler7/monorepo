/**
 * The saved addresses of an account as one choice: a fieldset of cards, each a radio with the
 * recipient, the address lines and a tag such as "Default", and room beside the radio for
 * links to edit or remove it. The pick posts with the surrounding form.
 *
 * @author [Sergio Xalambrí](https://sergiodxa.com)
 * @copyright Sergio Xalambrí 2026
 */

import type { Handle, Props as TagProps } from "@remix-run/component";

import { mergeMix, raw } from "@sdxc/u/general";

/** The name of the container the card grid answers to. */
const CONTAINER = "ui-address-picker";

/** The width from which the cards sit in two columns. */
const TWO_COLUMNS_FROM = "36rem";

/** What a choice reads when no picker surrounds it. */
const DEFAULT_CONTEXT: AddressPicker.Context = { name: "address" };

/** Prop types for {@link AddressPicker} and its parts. */
export namespace AddressPicker {
	/** Props accepted by {@link AddressPicker}; the host is a `<fieldset>`. */
	export interface Props extends Omit<TagProps<"fieldset">, "name"> {
		/** The field the pick posts as. */
		name: string;
	}

	/** What the picker shares with its choices. */
	export interface Context {
		name: string;
	}

	/** Every native `<legend>` attribute. */
	export interface LegendProps extends TagProps<"legend"> {}

	/** Every native `<div>` attribute. */
	export interface DivProps extends TagProps<"div"> {}

	/** Every native `<span>` attribute. */
	export interface TextProps extends TagProps<"span"> {}

	/** Props accepted by {@link AddressPicker.Choice}; the children are the address. */
	export interface ChoiceProps extends TagProps<"label"> {
		/** The value the form posts, such as the address's id. */
		value: string;
		/** Picks the address at first. */
		checked?: boolean;
		/** Keeps the address from being picked, such as one outside the delivery area. */
		disabled?: boolean;
	}
}

/**
 * Renders the picker: a `.Legend`, then `.Options` holding one `.Option` card per address.
 * It is a named container, so the cards go to two columns by the picker's own width.
 *
 * @example
 * <AddressPicker name="shipping">
 * 	<AddressPicker.Legend>Deliver to</AddressPicker.Legend>
 * 	<AddressPicker.Options>
 * 		<AddressPicker.Option>
 * 			<AddressPicker.Choice value="adr_1" checked>
 * 				<AddressPicker.Name>Ada Lovelace</AddressPicker.Name>
 * 				<AddressPicker.Line>12 St James's Square</AddressPicker.Line>
 * 				<AddressPicker.Line>London SW1Y 4JH</AddressPicker.Line>
 * 				<AddressPicker.Tag>Default</AddressPicker.Tag>
 * 			</AddressPicker.Choice>
 * 			<AddressPicker.Actions><a href="/addresses/adr_1">Edit</a></AddressPicker.Actions>
 * 		</AddressPicker.Option>
 * 	</AddressPicker.Options>
 * </AddressPicker>
 */
export function AddressPicker(handle: Handle<AddressPicker.Props, AddressPicker.Context>) {
	return () => {
		let { mix, name, ...rest } = handle.props;
		handle.context.set({ name });
		return (
			<fieldset
				data-slot="address-picker"
				{...rest}
				mix={mergeMix(
					[
						raw({
							container: `${CONTAINER} / inline-size`,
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

/** The question the picker answers, such as "Deliver to". */
AddressPicker.Legend = function AddressPickerLegend(handle: Handle<AddressPicker.LegendProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<legend
				data-slot="address-picker-legend"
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

/** The grid of cards: one column, two once the picker is wide enough. */
AddressPicker.Options = function AddressPickerOptions(handle: Handle<AddressPicker.DivProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				data-slot="address-picker-options"
				{...rest}
				mix={mergeMix(
					[
						raw({
							display: "grid",
							gap: "0.75rem",
							gridTemplateColumns: "minmax(0, 1fr)",
							[`@container ${CONTAINER} (width >= ${TWO_COLUMNS_FROM})`]: {
								gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
							},
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/**
 * One address as a card holding its `.Choice` and any `.Actions`. The card takes a stronger
 * border and a tint while its radio is picked, and a ring while the radio has keyboard focus.
 */
AddressPicker.Option = function AddressPickerOption(handle: Handle<AddressPicker.DivProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				data-slot="address-picker-option"
				{...rest}
				mix={mergeMix(
					[
						raw({
							display: "grid",
							alignContent: "space-between",
							gap: "0.75rem",
							padding: "1rem",
							borderRadius: "var(--ui-radius-md, 0.5rem)",
							border: "1px solid var(--ui-neutral-border)",
							backgroundColor: "var(--ui-bg)",
							"&:has(> label > input:checked)": {
								borderColor: "var(--ui-brand-border-strong)",
								boxShadow: "inset 0 0 0 1px var(--ui-brand-border-strong)",
								backgroundColor: "var(--ui-brand-bg-tint)",
							},
							"&:has(> label > input:focus-visible)": {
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
 * The radio and the address it stands for; a click anywhere on the address picks it.
 *
 * @example <AddressPicker.Choice value="adr_2"><AddressPicker.Name>Office</AddressPicker.Name></AddressPicker.Choice>
 */
AddressPicker.Choice = function AddressPickerChoice(handle: Handle<AddressPicker.ChoiceProps>) {
	return () => {
		let { checked, children, disabled, mix, value, ...rest } = handle.props;
		let picker =
			(handle.context.get(AddressPicker) as AddressPicker.Context | undefined) ?? DEFAULT_CONTEXT;
		return (
			<label
				data-slot="address-picker-choice"
				{...rest}
				mix={mergeMix(
					[
						raw({
							display: "grid",
							gridTemplateColumns: "1.125rem minmax(0, 1fr)",
							alignItems: "start",
							gap: "0.75rem",
							cursor: "pointer",
							"&:has(input:disabled)": { cursor: "not-allowed" },
							"& > input": {
								inlineSize: "1.125rem",
								blockSize: "1.125rem",
								margin: "0",
								marginBlockStart: "0.125rem",
								accentColor: "var(--ui-color-brand-600)",
								outline: "none",
							},
						}),
					],
					mix,
				)}
			>
				<input
					type="radio"
					name={picker.name}
					value={value}
					checked={checked ? true : undefined}
					disabled={disabled ? true : undefined}
				/>
				<span
					data-slot="address-picker-address"
					mix={[
						raw({ display: "grid", justifyItems: "start", gap: "0.125rem", minInlineSize: "0" }),
					]}
				>
					{children}
				</span>
			</label>
		);
	};
};

/** The recipient or the address's nickname, such as "Ada Lovelace" or "Office". */
AddressPicker.Name = function AddressPickerName(handle: Handle<AddressPicker.TextProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<span
				data-slot="address-picker-name"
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

/** One line of the address, such as the street or the city and postcode. */
AddressPicker.Line = function AddressPickerLine(handle: Handle<AddressPicker.TextProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<span
				data-slot="address-picker-line"
				{...rest}
				mix={mergeMix(
					[
						raw({
							fontSize: "0.875rem",
							lineHeight: "1.45",
							overflowWrap: "anywhere",
							color: "var(--ui-neutral-fg-muted)",
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/** A small pill under the lines, such as "Default" or "Billing". */
AddressPicker.Tag = function AddressPickerTag(handle: Handle<AddressPicker.TextProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<span
				data-slot="address-picker-tag"
				{...rest}
				mix={mergeMix(
					[
						raw({
							marginBlockStart: "0.375rem",
							paddingInline: "0.5rem",
							paddingBlock: "0.0625rem",
							borderRadius: "999px",
							border: "1px solid var(--ui-neutral-border)",
							fontSize: "0.75rem",
							fontWeight: "600",
							color: "var(--ui-neutral-fg)",
							backgroundColor: "var(--ui-bg)",
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/** Links or buttons for the address, such as "Edit" and "Remove", under its choice. */
AddressPicker.Actions = function AddressPickerActions(handle: Handle<AddressPicker.DivProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				data-slot="address-picker-actions"
				{...rest}
				mix={mergeMix(
					[
						raw({
							display: "flex",
							flexWrap: "wrap",
							gap: "0.75rem",
							paddingInlineStart: "1.875rem",
							fontSize: "0.875rem",
						}),
					],
					mix,
				)}
			/>
		);
	};
};
