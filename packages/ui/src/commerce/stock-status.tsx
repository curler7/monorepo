/**
 * Whether a product can be bought right now, as parts: a dot, the words for the level and a
 * quieter detail such as how many are left or when it ships. The level colours the dot and
 * the label, and an unavailable product draws its dot hollow, so the level reads without colour.
 *
 * @author [Sergio Xalambrí](https://sergiodxa.com)
 * @copyright Sergio Xalambrí 2026
 */

import type { Handle, Props as TagProps } from "@remix-run/component";

import { mergeMix, raw } from "@sdxc/u/general";

/** The custom property the parts read the level's colour from. */
const COLOR = "--ui-stock-status-color";

/** Prop types for {@link StockStatus} and its parts. */
export namespace StockStatus {
	/** How available the product is. */
	export type Level = "in" | "low" | "out" | "preorder";

	/** Every native `<p>` attribute, plus the level. */
	export interface Props extends TagProps<"p"> {
		level: Level;
	}

	/** Every native `<span>` attribute. */
	export interface TextProps extends TagProps<"span"> {}
}

/**
 * Renders the line: its parts in the order written, wrapping when the space runs out. The
 * level is written to `data-level`, which sets `--ui-stock-status-color` for the parts.
 *
 * @example
 * <StockStatus level="low">
 * 	<StockStatus.Dot />
 * 	<StockStatus.Label>Low stock</StockStatus.Label>
 * 	<StockStatus.Detail>3 left</StockStatus.Detail>
 * </StockStatus>
 */
export function StockStatus(handle: Handle<StockStatus.Props>) {
	return () => {
		let { level, mix, ...rest } = handle.props;
		return (
			<p
				data-slot="stock-status"
				{...rest}
				data-level={level}
				mix={mergeMix(
					[
						raw({
							display: "inline-flex",
							flexWrap: "wrap",
							alignItems: "center",
							columnGap: "0.5rem",
							rowGap: "0.125rem",
							margin: "0",
							fontSize: "0.875rem",
							lineHeight: "1.4",
							[COLOR]: "var(--ui-neutral-fg-muted)",
							'&[data-level="in"]': { [COLOR]: "var(--ui-success-fg)" },
							'&[data-level="low"]': { [COLOR]: "var(--ui-warning-fg)" },
							'&[data-level="preorder"]': { [COLOR]: "var(--ui-brand-fg)" },
						}),
					],
					mix,
				)}
			/>
		);
	};
}

/** The dot before the words: filled while the product can be ordered, a hollow ring when not. */
StockStatus.Dot = function StockStatusDot(handle: Handle<StockStatus.TextProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<span
				aria-hidden="true"
				data-slot="stock-status-dot"
				{...rest}
				mix={mergeMix(
					[
						raw({
							flex: "none",
							inlineSize: "0.5rem",
							blockSize: "0.5rem",
							borderRadius: "999px",
							border: `1.5px solid var(${COLOR})`,
							backgroundColor: `var(${COLOR})`,
							'[data-level="out"] > &': { backgroundColor: "transparent" },
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/** The level in words, such as "In stock" or "Sold out". */
StockStatus.Label = function StockStatusLabel(handle: Handle<StockStatus.TextProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<span
				data-slot="stock-status-label"
				{...rest}
				mix={mergeMix([raw({ fontWeight: "600", color: `var(${COLOR})` })], mix)}
			/>
		);
	};
};

/** A quieter note after the label, such as "3 left" or "Ships 4 March". */
StockStatus.Detail = function StockStatusDetail(handle: Handle<StockStatus.TextProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<span
				data-slot="stock-status-detail"
				{...rest}
				mix={mergeMix(
					[raw({ fontVariantNumeric: "tabular-nums", color: "var(--ui-neutral-fg-muted)" })],
					mix,
				)}
			/>
		);
	};
};
