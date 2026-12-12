/**
 * What each unit costs as the quantity grows: a small table of tiers, each a quantity range,
 * the unit price and what it saves. The tier the buyer's quantity falls in is marked with a
 * bar at its start and stronger type.
 *
 * @author [Sergio Xalambrí](https://sergiodxa.com)
 * @copyright Sergio Xalambrí 2026
 */

import type { Handle, Props as TagProps } from "@remix-run/component";

import { mergeMix, raw } from "@sdxc/u/general";

/** Prop types for {@link VolumePricing} and its parts. */
export namespace VolumePricing {
	/** Every native `<table>` attribute. */
	export interface Props extends TagProps<"table"> {}

	/** Every native `<caption>` attribute. */
	export interface CaptionProps extends TagProps<"caption"> {}

	/** Every native `<thead>` attribute. */
	export interface HeadProps extends TagProps<"thead"> {}

	/** Every native `<tbody>` attribute. */
	export interface TiersProps extends TagProps<"tbody"> {}

	/** Every native `<tr>` attribute, plus whether the buyer's quantity falls in the tier. */
	export interface TierProps extends TagProps<"tr"> {
		/** Marks the tier the quantity in the cart or the stepper falls in. */
		current?: boolean;
	}

	/** Every native `<th>` attribute. */
	export interface HeaderCellProps extends TagProps<"th"> {}

	/** Every native `<td>` attribute. */
	export interface CellProps extends TagProps<"td"> {}
}

/**
 * Renders the table: a `.Caption`, a `.Head` of `.Column`s, then `.Tiers` holding one `.Tier`
 * per quantity range with its `.Quantity`, `.Price` and `.Saving`.
 *
 * @example
 * <VolumePricing>
 * 	<VolumePricing.Caption>Buy more, pay less</VolumePricing.Caption>
 * 	<VolumePricing.Head>
 * 		<VolumePricing.Column>Quantity</VolumePricing.Column>
 * 		<VolumePricing.Column>Price each</VolumePricing.Column>
 * 		<VolumePricing.Column>You save</VolumePricing.Column>
 * 	</VolumePricing.Head>
 * 	<VolumePricing.Tiers>
 * 		<VolumePricing.Tier current>
 * 			<VolumePricing.Quantity>10–49</VolumePricing.Quantity>
 * 			<VolumePricing.Price>$4.20</VolumePricing.Price>
 * 			<VolumePricing.Saving>16%</VolumePricing.Saving>
 * 		</VolumePricing.Tier>
 * 	</VolumePricing.Tiers>
 * </VolumePricing>
 */
export function VolumePricing(handle: Handle<VolumePricing.Props>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<table
				data-slot="volume-pricing"
				{...rest}
				mix={mergeMix(
					[
						raw({
							inlineSize: "100%",
							borderCollapse: "collapse",
							fontSize: "0.875rem",
							lineHeight: "1.4",
							fontVariantNumeric: "tabular-nums",
							color: "var(--ui-neutral-fg)",
							"& :where(th, td)": {
								paddingInline: "0.75rem",
								paddingBlock: "0.5rem",
								textAlign: "start",
								borderBlockEnd: "1px solid var(--ui-neutral-border)",
							},
							"& :where(th, td):not(:first-child)": { textAlign: "end" },
						}),
					],
					mix,
				)}
			/>
		);
	};
}

/** The table's name above it, such as "Buy more, pay less". */
VolumePricing.Caption = function VolumePricingCaption(handle: Handle<VolumePricing.CaptionProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<caption
				data-slot="volume-pricing-caption"
				{...rest}
				mix={mergeMix(
					[
						raw({
							captionSide: "top",
							paddingBlockEnd: "0.5rem",
							textAlign: "start",
							fontSize: "0.9375rem",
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

/** The header row, holding one `.Column` per column. */
VolumePricing.Head = function VolumePricingHead(handle: Handle<VolumePricing.HeadProps>) {
	return () => {
		let { children, mix, ...rest } = handle.props;
		return (
			<thead data-slot="volume-pricing-head" {...rest} mix={mergeMix([], mix)}>
				<tr>{children}</tr>
			</thead>
		);
	};
};

/** A column's name, such as "Quantity" or "Price each". */
VolumePricing.Column = function VolumePricingColumn(handle: Handle<VolumePricing.HeaderCellProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<th
				scope="col"
				data-slot="volume-pricing-column"
				{...rest}
				mix={mergeMix(
					[raw({ fontSize: "0.75rem", fontWeight: "600", color: "var(--ui-neutral-fg-muted)" })],
					mix,
				)}
			/>
		);
	};
};

/** The tiers, cheapest quantity first. */
VolumePricing.Tiers = function VolumePricingTiers(handle: Handle<VolumePricing.TiersProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return <tbody data-slot="volume-pricing-tiers" {...rest} mix={mergeMix([], mix)} />;
	};
};

/**
 * One quantity range as a row. The `current` tier is written to `data-current` and
 * `aria-current`, and drawn tinted with a brand bar at its start edge and bolder type.
 *
 * @example <VolumePricing.Tier current>…</VolumePricing.Tier>
 */
VolumePricing.Tier = function VolumePricingTier(handle: Handle<VolumePricing.TierProps>) {
	return () => {
		let { current = false, mix, ...rest } = handle.props;
		return (
			<tr
				data-slot="volume-pricing-tier"
				{...rest}
				data-current={current ? "" : undefined}
				aria-current={current ? "true" : undefined}
				mix={mergeMix(
					[
						raw({
							"& > :first-child": { borderInlineStart: "3px solid transparent" },
							"&[data-current]": {
								fontWeight: "600",
								color: "var(--ui-neutral-fg-emphasis)",
								backgroundColor: "var(--ui-brand-bg-tint)",
								"& > :first-child": { borderInlineStartColor: "var(--ui-brand-border-strong)" },
							},
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/** The tier's quantity range as the row's header, such as "10–49" or "50+". */
VolumePricing.Quantity = function VolumePricingQuantity(
	handle: Handle<VolumePricing.HeaderCellProps>,
) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<th
				scope="row"
				data-slot="volume-pricing-quantity"
				{...rest}
				mix={mergeMix([raw({ fontWeight: "inherit" })], mix)}
			/>
		);
	};
};

/** What one unit costs in the tier, such as a `Price`. */
VolumePricing.Price = function VolumePricingPrice(handle: Handle<VolumePricing.CellProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return <td data-slot="volume-pricing-price" {...rest} mix={mergeMix([], mix)} />;
	};
};

/** What the tier saves against the first one, such as "16%"; leave the first tier's empty. */
VolumePricing.Saving = function VolumePricingSaving(handle: Handle<VolumePricing.CellProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<td
				data-slot="volume-pricing-saving"
				{...rest}
				mix={mergeMix([raw({ color: "var(--ui-success-fg)" })], mix)}
			/>
		);
	};
};
