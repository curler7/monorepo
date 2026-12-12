/**
 * "Often bought together" as a form of parts: a row of products, each a checkbox with its
 * picture, name and price, then the bundle's total beside the button that adds the ticked
 * ones to the cart. The picks post as one field, so the offer works as a plain form.
 *
 * @author [Sergio Xalambrí](https://sergiodxa.com)
 * @copyright Sergio Xalambrí 2026
 */

import type { Handle, Props as TagProps } from "@remix-run/component";

import { mergeMix, raw } from "@sdxc/u/general";

/** The name of the container the product row answers to. */
const CONTAINER = "ui-bundle-offer";

/** The width from which the products sit in a row instead of a stack. */
const ROW_FROM = "34rem";

/** What an item reads when no offer surrounds it. */
const DEFAULT_CONTEXT: BundleOffer.Context = { name: "item" };

/** Prop types for {@link BundleOffer} and its parts. */
export namespace BundleOffer {
	/** Props accepted by {@link BundleOffer}; the host is a `<form>`. */
	export interface Props extends Omit<TagProps<"form">, "name"> {
		/** The field every ticked product posts as. */
		name: string;
	}

	/** What the offer shares with its items. */
	export interface Context {
		name: string;
	}

	/** Every native heading attribute, plus its level. */
	export interface TitleProps extends TagProps<"h2"> {
		/** @default 2 */
		level?: 2 | 3 | 4;
	}

	/** Every native `<ul>` attribute. */
	export interface ItemsProps extends TagProps<"ul"> {}

	/** Props accepted by {@link BundleOffer.Item}; the children are its picture, name and price. */
	export interface ItemProps extends TagProps<"li"> {
		/** The value the form posts, such as the product's id. */
		value: string;
		/** The product's price in the currency's minor units, written to `data-price`. */
		price: number;
		/** Ticks the product at first. */
		checked?: boolean;
		/** Keeps the product out of the bundle, such as one that sold out. */
		disabled?: boolean;
	}

	/** Every native `<span>` attribute. */
	export interface TextProps extends TagProps<"span"> {}

	/** Every native `<div>` attribute. */
	export interface DivProps extends TagProps<"div"> {}

	/** Every native `<p>` attribute. */
	export interface TotalProps extends TagProps<"p"> {}

	/** Every native `<output>` attribute. */
	export interface AmountProps extends TagProps<"output"> {}
}

/**
 * Renders the offer: a `.Title`, the `.Items`, then a `.Summary` with the `.Total` and the
 * submit button. Each checkbox carries `data-price` and the `.Amount` carries
 * `data-bundle-total`, so a page's own island can re-add the total as boxes change.
 *
 * @example
 * <BundleOffer name="product" method="post" action="/cart">
 * 	<BundleOffer.Title>Often bought together</BundleOffer.Title>
 * 	<BundleOffer.Items>
 * 		<BundleOffer.Item value="lamp" price={4900} checked>
 * 			<BundleOffer.Media><img src="/lamp.jpg" alt="" /></BundleOffer.Media>
 * 			<BundleOffer.Name>Desk lamp</BundleOffer.Name>
 * 			<BundleOffer.Price>$49.00</BundleOffer.Price>
 * 		</BundleOffer.Item>
 * 	</BundleOffer.Items>
 * 	<BundleOffer.Summary>
 * 		<BundleOffer.Total>Total <BundleOffer.Amount>$49.00</BundleOffer.Amount></BundleOffer.Total>
 * 		<Button type="submit">Add to cart</Button>
 * 	</BundleOffer.Summary>
 * </BundleOffer>
 */
export function BundleOffer(handle: Handle<BundleOffer.Props, BundleOffer.Context>) {
	return () => {
		let { mix, name, ...rest } = handle.props;
		handle.context.set({ name });
		return (
			<form
				data-slot="bundle-offer"
				{...rest}
				mix={mergeMix(
					[
						raw({
							container: `${CONTAINER} / inline-size`,
							display: "grid",
							gap: "1rem",
							minInlineSize: "0",
						}),
					],
					mix,
				)}
			/>
		);
	};
}

/** The offer's heading at `level`, such as "Often bought together". */
BundleOffer.Title = function BundleOfferTitle(handle: Handle<BundleOffer.TitleProps>) {
	return () => {
		let { level = 2, mix, ...rest } = handle.props;
		let Heading = `h${level}` as "h2";
		return (
			<Heading
				data-slot="bundle-offer-title"
				{...rest}
				mix={mergeMix(
					[
						raw({
							margin: "0",
							fontSize: "1.125rem",
							fontWeight: "650",
							lineHeight: "1.3",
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
 * The products: a stack on a narrow offer, a row of equal columns from 34rem, with a plus
 * sign drawn between neighbours.
 */
BundleOffer.Items = function BundleOfferItems(handle: Handle<BundleOffer.ItemsProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<ul
				data-slot="bundle-offer-items"
				{...rest}
				mix={mergeMix(
					[
						raw({
							display: "grid",
							gap: "var(--ui-bundle-offer-gap, 1.75rem)",
							margin: "0",
							padding: "0",
							listStyle: "none",
							"& > li + li::before": {
								content: '"+"',
								position: "absolute",
								insetBlockStart: "calc(var(--ui-bundle-offer-gap, 1.75rem) / -2)",
								insetInlineStart: "50%",
								translate: "-50% -50%",
								fontSize: "1.125rem",
								lineHeight: "1",
								color: "var(--ui-neutral-fg-muted)",
							},
							[`@container ${CONTAINER} (width >= ${ROW_FROM})`]: {
								gridAutoFlow: "column",
								gridAutoColumns: "minmax(0, 1fr)",
								"& > li + li::before": {
									insetBlockStart: "var(--ui-bundle-offer-plus-offset, 30%)",
									insetInlineStart: "calc(var(--ui-bundle-offer-gap, 1.75rem) / -2)",
								},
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
 * One product: a checkbox over the corner of its `.Media`, then its `.Name` and `.Price`,
 * beside a small picture in the stack and under a full one in the row. A click anywhere on
 * the product ticks it, and an unticked product fades back.
 *
 * @example <BundleOffer.Item value="bulb" price={900}><BundleOffer.Name>Bulb</BundleOffer.Name></BundleOffer.Item>
 */
BundleOffer.Item = function BundleOfferItem(handle: Handle<BundleOffer.ItemProps>) {
	return () => {
		let { checked, children, disabled, mix, price, value, ...rest } = handle.props;
		let offer =
			(handle.context.get(BundleOffer) as BundleOffer.Context | undefined) ?? DEFAULT_CONTEXT;
		return (
			<li
				data-slot="bundle-offer-item"
				{...rest}
				mix={mergeMix([raw({ position: "relative", minInlineSize: "0" })], mix)}
			>
				<label
					mix={[
						raw({
							position: "relative",
							display: "grid",
							gridTemplateColumns: "var(--ui-bundle-offer-thumb, 4.5rem) minmax(0, 1fr)",
							gridTemplateRows: "1fr auto auto 1fr",
							columnGap: "0.75rem",
							cursor: "pointer",
							'& > [data-slot="bundle-offer-media"]': { gridColumn: "1", gridRow: "1 / -1" },
							'& > [data-slot="bundle-offer-name"]': { gridColumn: "2", gridRow: "2" },
							'& > [data-slot="bundle-offer-price"]': { gridColumn: "2", gridRow: "3" },
							[`@container ${CONTAINER} (width >= ${ROW_FROM})`]: {
								gridTemplateColumns: "minmax(0, 1fr)",
								gridTemplateRows: "none",
								alignContent: "start",
								rowGap: "0.25rem",
								"& > [data-slot]": { gridColumn: "auto", gridRow: "auto" },
								'& > [data-slot="bundle-offer-media"]': { marginBlockEnd: "0.25rem" },
							},
							"&:has(input:not(:checked)) > :not(input)": { opacity: "0.55" },
							"&:has(input:disabled)": { cursor: "not-allowed" },
							"& > input": {
								position: "absolute",
								zIndex: "1",
								insetBlockStart: "0.5rem",
								insetInlineStart: "0.5rem",
								inlineSize: "1.125rem",
								blockSize: "1.125rem",
								margin: "0",
								accentColor: "var(--ui-color-brand-600)",
							},
						}),
					]}
				>
					<input
						type="checkbox"
						name={offer.name}
						value={value}
						data-price={String(price)}
						checked={checked ? true : undefined}
						disabled={disabled ? true : undefined}
					/>
					{children}
				</label>
			</li>
		);
	};
};

/** The product's picture in a square frame, as wide as `--ui-bundle-offer-thumb` in the stack. */
BundleOffer.Media = function BundleOfferMedia(handle: Handle<BundleOffer.TextProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<span
				data-slot="bundle-offer-media"
				{...rest}
				mix={mergeMix(
					[
						raw({
							display: "block",
							aspectRatio: "var(--ui-bundle-offer-media-ratio, 1 / 1)",
							overflow: "clip",
							borderRadius: "var(--ui-radius-md, 0.5rem)",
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

/** The product's name. */
BundleOffer.Name = function BundleOfferName(handle: Handle<BundleOffer.TextProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<span
				data-slot="bundle-offer-name"
				{...rest}
				mix={mergeMix(
					[
						raw({
							fontSize: "0.875rem",
							fontWeight: "600",
							lineHeight: "1.35",
							color: "var(--ui-neutral-fg-emphasis)",
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/** The product's price as the reader sees it, such as a `Price`. */
BundleOffer.Price = function BundleOfferPrice(handle: Handle<BundleOffer.TextProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<span
				data-slot="bundle-offer-price"
				{...rest}
				mix={mergeMix(
					[
						raw({
							fontSize: "0.875rem",
							fontVariantNumeric: "tabular-nums",
							color: "var(--ui-neutral-fg)",
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/** The row under the products: the `.Total` at the start, the submit button at the end. */
BundleOffer.Summary = function BundleOfferSummary(handle: Handle<BundleOffer.DivProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				data-slot="bundle-offer-summary"
				{...rest}
				mix={mergeMix(
					[
						raw({
							display: "flex",
							flexWrap: "wrap",
							alignItems: "center",
							justifyContent: "space-between",
							gap: "0.75rem",
							paddingBlockStart: "1rem",
							borderBlockStart: "1px solid var(--ui-neutral-border)",
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/** The line naming the bundle's price, such as "Total" followed by an `.Amount`. */
BundleOffer.Total = function BundleOfferTotal(handle: Handle<BundleOffer.TotalProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<p
				data-slot="bundle-offer-total"
				{...rest}
				mix={mergeMix(
					[
						raw({
							margin: "0",
							fontSize: "0.9375rem",
							fontVariantNumeric: "tabular-nums",
							color: "var(--ui-neutral-fg)",
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/**
 * The price of the products ticked, as an `<output>` marked `data-bundle-total` so a page's
 * own island can rewrite it as boxes change.
 */
BundleOffer.Amount = function BundleOfferAmount(handle: Handle<BundleOffer.AmountProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<output
				data-slot="bundle-offer-amount"
				{...rest}
				data-bundle-total=""
				mix={mergeMix([raw({ fontWeight: "700", color: "var(--ui-neutral-fg-emphasis)" })], mix)}
			/>
		);
	};
};
