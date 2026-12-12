/**
 * A category page's products as a grid that fits as many columns as its own width allows,
 * with no breakpoints to tune. A tile may span two columns for a promotion or a featured
 * product, and the grid closes the gaps that leaves.
 *
 * @author [Sergio Xalambrí](https://sergiodxa.com)
 * @copyright Sergio Xalambrí 2026
 */

import type { Handle, Props as TagProps } from "@remix-run/component";

import { mergeMix, raw } from "@sdxc/u/general";

/** The name of the container a wide tile answers to. */
const CONTAINER = "ui-product-grid";

/** The width from which two default columns fit, so a tile may span both. */
const TWO_COLUMNS_FROM = "23rem";

/** Prop types for {@link ProductGrid} and its parts. */
export namespace ProductGrid {
	/** Every native `<ul>` attribute. */
	export interface Props extends TagProps<"ul"> {}

	/** Every native `<li>` attribute, plus how many columns the tile takes. */
	export interface ItemProps extends TagProps<"li"> {
		/** @default 1 */
		span?: 1 | 2;
	}

	/** Every native `<li>` attribute. */
	export interface BreakProps extends TagProps<"li"> {}
}

/**
 * Renders the grid as a list inside a named container. Columns are at least
 * `--ui-product-grid-min` wide (11rem) and share what is left, with `--ui-product-grid-gap`
 * between them.
 *
 * @example
 * <ProductGrid>
 * 	<ProductGrid.Item><ProductCard>…</ProductCard></ProductGrid.Item>
 * 	<ProductGrid.Item span={2}><Banner>…</Banner></ProductGrid.Item>
 * </ProductGrid>
 */
export function ProductGrid(handle: Handle<ProductGrid.Props>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				data-slot="product-grid-container"
				mix={[raw({ container: `${CONTAINER} / inline-size`, minInlineSize: "0" })]}
			>
				<ul
					data-slot="product-grid"
					{...rest}
					mix={mergeMix(
						[
							raw({
								display: "grid",
								gridTemplateColumns:
									"repeat(auto-fill, minmax(min(var(--ui-product-grid-min, 11rem), 100%), 1fr))",
								gridAutoFlow: "dense",
								columnGap: "var(--ui-product-grid-gap, 1rem)",
								rowGap: "var(--ui-product-grid-row-gap, 2rem)",
								margin: "0",
								padding: "0",
								listStyle: "none",
							}),
						],
						mix,
					)}
				/>
			</div>
		);
	};
}

/**
 * One tile, holding a product card or any other block. `span={2}` makes it two columns wide
 * once the grid is at least 23rem wide, the room two default columns need.
 */
ProductGrid.Item = function ProductGridItem(handle: Handle<ProductGrid.ItemProps>) {
	return () => {
		let { mix, span = 1, ...rest } = handle.props;
		return (
			<li
				data-slot="product-grid-item"
				{...rest}
				data-span={String(span)}
				mix={mergeMix(
					[
						raw({
							minInlineSize: "0",
							[`@container ${CONTAINER} (width >= ${TWO_COLUMNS_FROM})`]: {
								'&[data-span="2"]': { gridColumn: "span 2" },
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
 * A full-width row between tiles, such as a heading for the products after it or a
 * "Load more" link at the end.
 */
ProductGrid.Break = function ProductGridBreak(handle: Handle<ProductGrid.BreakProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<li
				data-slot="product-grid-break"
				{...rest}
				mix={mergeMix([raw({ gridColumn: "1 / -1", minInlineSize: "0" })], mix)}
			/>
		);
	};
};
