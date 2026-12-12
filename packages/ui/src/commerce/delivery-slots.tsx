/**
 * When an order should arrive, as one choice: a fieldset of days, each a group of time
 * windows drawn as radio tiles with the window and what it costs. A full window stays in
 * place, struck through and unpickable, so the grid keeps its shape from day to day.
 *
 * @author [Sergio Xalambrí](https://sergiodxa.com)
 * @copyright Sergio Xalambrí 2026
 */

import type { Handle, Props as TagProps } from "@remix-run/component";

import { visuallyHidden } from "@sdxc/u/a11y";
import { mergeMix, raw } from "@sdxc/u/general";

/** What a slot reads when no picker surrounds it. */
const DEFAULT_CONTEXT: DeliverySlots.Context = { name: "slot", required: false };

/** Prop types for {@link DeliverySlots} and its parts. */
export namespace DeliverySlots {
	/** Props accepted by {@link DeliverySlots}; the host is a `<fieldset>`. */
	export interface Props extends Omit<TagProps<"fieldset">, "name"> {
		/** The field the pick posts as. */
		name: string;
		/** Has the browser ask for a pick before the form posts. */
		required?: boolean;
	}

	/** What the picker shares with its slots. */
	export interface Context {
		name: string;
		required: boolean;
	}

	/** Every native `<legend>` attribute. */
	export interface LegendProps extends TagProps<"legend"> {}

	/** Every native `<fieldset>` attribute. */
	export interface DayProps extends TagProps<"fieldset"> {}

	/** Every native `<div>` attribute. */
	export interface DivProps extends TagProps<"div"> {}

	/** Every native `<span>` attribute. */
	export interface TextProps extends TagProps<"span"> {}

	/** Props accepted by {@link DeliverySlots.Slot}; the children are its time and cost. */
	export interface SlotProps extends TagProps<"label"> {
		/** The value the form posts, such as "2026-03-04T10:00/12:00". */
		value: string;
		/** Picks the window at first. */
		checked?: boolean;
		/** Marks the window as full: it stays drawn and cannot be picked. */
		disabled?: boolean;
	}
}

/**
 * Renders the picker: a `.Legend`, then one `.Day` per date, each with its `.Date` and a
 * `.Windows` grid of `.Slot` tiles.
 *
 * @example
 * <DeliverySlots name="delivery" required>
 * 	<DeliverySlots.Legend>Choose a delivery window</DeliverySlots.Legend>
 * 	<DeliverySlots.Day>
 * 		<DeliverySlots.Date>Wednesday 4 March</DeliverySlots.Date>
 * 		<DeliverySlots.Windows>
 * 			<DeliverySlots.Slot value="2026-03-04T08" checked>
 * 				<DeliverySlots.Time>08:00–10:00</DeliverySlots.Time>
 * 				<DeliverySlots.Cost>Free</DeliverySlots.Cost>
 * 			</DeliverySlots.Slot>
 * 		</DeliverySlots.Windows>
 * 	</DeliverySlots.Day>
 * </DeliverySlots>
 */
export function DeliverySlots(handle: Handle<DeliverySlots.Props, DeliverySlots.Context>) {
	return () => {
		let { mix, name, required = false, ...rest } = handle.props;
		handle.context.set({ name, required });
		return (
			<fieldset
				data-slot="delivery-slots"
				{...rest}
				mix={mergeMix(
					[
						raw({
							display: "grid",
							gap: "1.25rem",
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

/** The question the picker answers, such as "Choose a delivery window". */
DeliverySlots.Legend = function DeliverySlotsLegend(handle: Handle<DeliverySlots.LegendProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<legend
				data-slot="delivery-slots-legend"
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

/** One date as a nested group, so assistive tech reads the date before each of its windows. */
DeliverySlots.Day = function DeliverySlotsDay(handle: Handle<DeliverySlots.DayProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<fieldset
				data-slot="delivery-slots-day"
				{...rest}
				mix={mergeMix([raw({ minInlineSize: "0", margin: "0", padding: "0", border: "0" })], mix)}
			/>
		);
	};
};

/** The day's name as the group's legend, such as "Wednesday 4 March". */
DeliverySlots.Date = function DeliverySlotsDate(handle: Handle<DeliverySlots.LegendProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<legend
				data-slot="delivery-slots-date"
				{...rest}
				mix={mergeMix(
					[
						raw({
							padding: "0",
							marginBlockEnd: "0.5rem",
							fontSize: "0.8125rem",
							fontWeight: "600",
							color: "var(--ui-neutral-fg-muted)",
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/** The day's windows as a grid that fits as many tiles per row as the width allows. */
DeliverySlots.Windows = function DeliverySlotsWindows(handle: Handle<DeliverySlots.DivProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				data-slot="delivery-slots-windows"
				{...rest}
				mix={mergeMix(
					[
						raw({
							display: "grid",
							gap: "0.5rem",
							gridTemplateColumns:
								"repeat(auto-fill, minmax(var(--ui-delivery-slots-tile, 8.5rem), 1fr))",
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/**
 * One window as a tile around a radio. The picked tile takes a doubled brand border and a
 * tint, a focused one a ring, and a full one fades with its time struck through.
 *
 * @example <DeliverySlots.Slot value="2026-03-04T18" disabled><DeliverySlots.Time>18:00–20:00</DeliverySlots.Time></DeliverySlots.Slot>
 */
DeliverySlots.Slot = function DeliverySlotsSlot(handle: Handle<DeliverySlots.SlotProps>) {
	return () => {
		let { checked, children, disabled, mix, value, ...rest } = handle.props;
		let picker =
			(handle.context.get(DeliverySlots) as DeliverySlots.Context | undefined) ?? DEFAULT_CONTEXT;
		return (
			<label
				data-slot="delivery-slots-slot"
				{...rest}
				mix={mergeMix(
					[
						raw({
							display: "grid",
							alignContent: "center",
							justifyItems: "start",
							gap: "0.125rem",
							minBlockSize: "var(--ui-target-size, 2.75rem)",
							paddingInline: "0.75rem",
							paddingBlock: "0.5rem",
							borderRadius: "var(--ui-radius-md, 0.5rem)",
							border: "1px solid var(--ui-neutral-border)",
							backgroundColor: "var(--ui-bg)",
							cursor: "pointer",
							"&:hover:not(:has(input:disabled))": {
								borderColor: "var(--ui-neutral-border-strong)",
							},
							"&:has(input:checked)": {
								borderColor: "var(--ui-brand-border-strong)",
								boxShadow: "inset 0 0 0 1px var(--ui-brand-border-strong)",
								backgroundColor: "var(--ui-brand-bg-tint)",
							},
							"&:has(input:focus-visible)": {
								outline: "2px solid var(--ui-brand-ring)",
								outlineOffset: "2px",
							},
							"&:has(input:disabled)": {
								cursor: "not-allowed",
								opacity: "0.55",
								backgroundColor: "var(--ui-neutral-bg-tint)",
								'& [data-slot="delivery-slots-time"]': { textDecoration: "line-through" },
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
					required={picker.required ? true : undefined}
					mix={[visuallyHidden()]}
				/>
				{children}
			</label>
		);
	};
};

/** The window's hours, such as "08:00–10:00". */
DeliverySlots.Time = function DeliverySlotsTime(handle: Handle<DeliverySlots.TextProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<span
				data-slot="delivery-slots-time"
				{...rest}
				mix={mergeMix(
					[
						raw({
							fontSize: "0.875rem",
							fontWeight: "600",
							fontVariantNumeric: "tabular-nums",
							color: "var(--ui-neutral-fg-emphasis)",
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/** What the window costs or why it cannot be picked, such as "Free", "+€4.90" or "Full". */
DeliverySlots.Cost = function DeliverySlotsCost(handle: Handle<DeliverySlots.TextProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<span
				data-slot="delivery-slots-cost"
				{...rest}
				mix={mergeMix(
					[
						raw({
							fontSize: "0.8125rem",
							fontVariantNumeric: "tabular-nums",
							color: "var(--ui-neutral-fg-muted)",
						}),
					],
					mix,
				)}
			/>
		);
	};
};
