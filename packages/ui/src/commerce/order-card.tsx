/**
 * One past order in an account's history, as pieces a caller arranges: its number and date,
 * a status pill, small pictures of what was bought, the total and links such as "View order"
 * or "Buy again". Cards sit in a list, one per order.
 *
 * @author [Sergio Xalambrí](https://sergiodxa.com)
 * @copyright Sergio Xalambrí 2026
 */

import type { Handle, Props as TagProps } from "@remix-run/component";

import { mergeMix, raw } from "@sdxc/u/general";

/** The name of the container the card's rows answer to. */
const CONTAINER = "ui-order-card";

/** The width below which the footer's total and actions stack. */
const STACK_BELOW = "26rem";

/** The side of a purchased item's thumbnail. */
const THUMB = "var(--ui-order-card-thumb, 3.5rem)";

/** Prop types for {@link OrderCard} and its parts. */
export namespace OrderCard {
	/** The colour role a status pill is drawn in. */
	export type Tone = "neutral" | "brand" | "success" | "warning" | "danger";

	/** Every native `<article>` attribute. */
	export interface Props extends TagProps<"article"> {}

	/** Every native `<div>` attribute. */
	export interface DivProps extends TagProps<"div"> {}

	/** Every native heading attribute, plus its level. */
	export interface NumberProps extends TagProps<"h3"> {
		/** @default 3 */
		level?: 2 | 3 | 4;
	}

	/** Every native `<time>` attribute; `dateTime` is the machine-readable date. */
	export type DateProps = TagProps<"time"> & {
		dateTime: string;
	};

	/** Every native `<span>` attribute, plus the pill's colour role. */
	export interface StatusProps extends TagProps<"span"> {
		/** @default "neutral" */
		tone?: Tone;
	}

	/** Every native `<ul>` attribute; name the list with `aria-label`. */
	export interface ItemsProps extends TagProps<"ul"> {}

	/** Every native `<li>` attribute. */
	export interface ItemProps extends TagProps<"li"> {}

	/** Every native `<p>` attribute. */
	export interface TotalProps extends TagProps<"p"> {}
}

/**
 * Renders the card: a bordered article stacking its parts in the order written. It is a named
 * container, so its `.Footer` stacks by the card's own width.
 *
 * @example
 * <OrderCard>
 * 	<OrderCard.Header>
 * 		<OrderCard.Number>Order #10482</OrderCard.Number>
 * 		<OrderCard.Status tone="success">Delivered</OrderCard.Status>
 * 		<OrderCard.Date dateTime="2026-03-04">4 March 2026</OrderCard.Date>
 * 	</OrderCard.Header>
 * 	<OrderCard.Items aria-label="Items">
 * 		<OrderCard.Item><img src="/lamp.jpg" alt="Desk lamp" /></OrderCard.Item>
 * 		<OrderCard.More>+2</OrderCard.More>
 * 	</OrderCard.Items>
 * 	<OrderCard.Footer>
 * 		<OrderCard.Total>Total <strong>$128.00</strong></OrderCard.Total>
 * 		<OrderCard.Actions><a href="/orders/10482">View order</a></OrderCard.Actions>
 * 	</OrderCard.Footer>
 * </OrderCard>
 */
export function OrderCard(handle: Handle<OrderCard.Props>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<article
				data-slot="order-card"
				{...rest}
				mix={mergeMix(
					[
						raw({
							container: `${CONTAINER} / inline-size`,
							display: "grid",
							gap: "1rem",
							minInlineSize: "0",
							padding: "var(--ui-order-card-padding, 1.25rem)",
							borderRadius: "var(--ui-radius-lg, 0.75rem)",
							border: "1px solid var(--ui-neutral-border)",
							backgroundColor: "var(--ui-bg)",
						}),
					],
					mix,
				)}
			/>
		);
	};
}

/**
 * The card's top: the `.Number` at the start and a `.Status` at the end of the first row,
 * with the `.Date` on its own row beneath.
 */
OrderCard.Header = function OrderCardHeader(handle: Handle<OrderCard.DivProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				data-slot="order-card-header"
				{...rest}
				mix={mergeMix(
					[
						raw({
							display: "flex",
							flexWrap: "wrap",
							alignItems: "center",
							justifyContent: "space-between",
							columnGap: "0.75rem",
							rowGap: "0.25rem",
							'& > [data-slot="order-card-date"]': { flexBasis: "100%" },
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/** The order's number as a heading at `level`, such as "Order #10482". */
OrderCard.Number = function OrderCardNumber(handle: Handle<OrderCard.NumberProps>) {
	return () => {
		let { level = 3, mix, ...rest } = handle.props;
		let Heading = `h${level}` as "h3";
		return (
			<Heading
				data-slot="order-card-number"
				{...rest}
				mix={mergeMix(
					[
						raw({
							margin: "0",
							fontSize: "1rem",
							fontWeight: "650",
							lineHeight: "1.3",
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

/** When the order was placed, as a `<time>` the caller words for the reader's locale. */
OrderCard.Date = function OrderCardDate(handle: Handle<OrderCard.DateProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<time
				data-slot="order-card-date"
				{...rest}
				mix={mergeMix([raw({ fontSize: "0.8125rem", color: "var(--ui-neutral-fg-muted)" })], mix)}
			/>
		);
	};
};

/**
 * Where the order stands, as a pill in a colour role. The words carry the state; the tone
 * only reinforces it.
 *
 * @example <OrderCard.Status tone="warning">Delayed</OrderCard.Status>
 */
OrderCard.Status = function OrderCardStatus(handle: Handle<OrderCard.StatusProps>) {
	return () => {
		let { mix, tone = "neutral", ...rest } = handle.props;
		return (
			<span
				data-slot="order-card-status"
				{...rest}
				data-tone={tone}
				mix={mergeMix(
					[
						raw({
							flex: "none",
							paddingInline: "0.625rem",
							paddingBlock: "0.125rem",
							borderRadius: "999px",
							border: "1px solid var(--ui-neutral-border)",
							fontSize: "0.75rem",
							fontWeight: "600",
							color: "var(--ui-neutral-fg)",
							backgroundColor: "var(--ui-neutral-bg-tint)",
							'&[data-tone="brand"]': {
								borderColor: "var(--ui-brand-border)",
								color: "var(--ui-brand-fg)",
								backgroundColor: "var(--ui-brand-bg-tint)",
							},
							'&[data-tone="success"]': {
								borderColor: "var(--ui-success-border)",
								color: "var(--ui-success-fg)",
								backgroundColor: "var(--ui-success-bg-tint)",
							},
							'&[data-tone="warning"]': {
								borderColor: "var(--ui-warning-border)",
								color: "var(--ui-warning-fg)",
								backgroundColor: "var(--ui-warning-bg-tint)",
							},
							'&[data-tone="danger"]': {
								borderColor: "var(--ui-danger-border)",
								color: "var(--ui-danger-fg)",
								backgroundColor: "var(--ui-danger-bg-tint)",
							},
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/** What was bought, as a wrapping row of square thumbnails, named by its `aria-label`. */
OrderCard.Items = function OrderCardItems(handle: Handle<OrderCard.ItemsProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<ul
				data-slot="order-card-items"
				{...rest}
				mix={mergeMix(
					[
						raw({
							display: "flex",
							flexWrap: "wrap",
							gap: "0.5rem",
							margin: "0",
							padding: "0",
							listStyle: "none",
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/** One purchased item's picture in a square frame; its `alt` names the item. */
OrderCard.Item = function OrderCardItem(handle: Handle<OrderCard.ItemProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<li
				data-slot="order-card-item"
				{...rest}
				mix={mergeMix(
					[
						raw({
							flex: "none",
							inlineSize: THUMB,
							blockSize: THUMB,
							overflow: "clip",
							borderRadius: "var(--ui-radius-sm, 0.375rem)",
							backgroundColor: "var(--ui-neutral-bg-tint)",
							"& > img, & > picture, & > svg": {
								display: "block",
								inlineSize: "100%",
								blockSize: "100%",
								objectFit: "cover",
							},
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/** The count of items left out of the row, such as "+2", in a frame the size of a thumbnail. */
OrderCard.More = function OrderCardMore(handle: Handle<OrderCard.ItemProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<li
				data-slot="order-card-more"
				{...rest}
				mix={mergeMix(
					[
						raw({
							flex: "none",
							display: "grid",
							placeItems: "center",
							inlineSize: THUMB,
							blockSize: THUMB,
							borderRadius: "var(--ui-radius-sm, 0.375rem)",
							border: "1px dashed var(--ui-neutral-border-strong)",
							fontSize: "0.8125rem",
							fontWeight: "600",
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

/** The card's bottom row: the `.Total` at the start and the `.Actions` at the end, stacked on a narrow card. */
OrderCard.Footer = function OrderCardFooter(handle: Handle<OrderCard.DivProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				data-slot="order-card-footer"
				{...rest}
				mix={mergeMix(
					[
						raw({
							display: "flex",
							alignItems: "center",
							justifyContent: "space-between",
							gap: "0.75rem",
							paddingBlockStart: "1rem",
							borderBlockStart: "1px solid var(--ui-neutral-border)",
							[`@container ${CONTAINER} (width < ${STACK_BELOW})`]: {
								flexDirection: "column",
								alignItems: "stretch",
							},
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/** What the order came to, such as "Total" followed by the amount in `<strong>`. */
OrderCard.Total = function OrderCardTotal(handle: Handle<OrderCard.TotalProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<p
				data-slot="order-card-total"
				{...rest}
				mix={mergeMix(
					[
						raw({
							margin: "0",
							fontSize: "0.9375rem",
							fontVariantNumeric: "tabular-nums",
							color: "var(--ui-neutral-fg)",
							"& > strong": { fontWeight: "700", color: "var(--ui-neutral-fg-emphasis)" },
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/** Links or buttons for the order, such as "View order", "Track" and "Buy again". */
OrderCard.Actions = function OrderCardActions(handle: Handle<OrderCard.DivProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				data-slot="order-card-actions"
				{...rest}
				mix={mergeMix(
					[
						raw({
							display: "flex",
							flexWrap: "wrap",
							alignItems: "center",
							gap: "0.75rem",
							fontSize: "0.875rem",
						}),
					],
					mix,
				)}
			/>
		);
	};
};
