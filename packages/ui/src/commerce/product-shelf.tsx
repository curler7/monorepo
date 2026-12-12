/**
 * A titled row of products that scrolls sideways, such as "Recently viewed" or "You may also
 * like": native scroll snap moves it by touch, trackpad and keyboard, and the heading names
 * the row for assistive tech.
 *
 * @author [Sergio Xalambrí](https://sergiodxa.com)
 * @copyright Sergio Xalambrí 2026
 */

import type { Handle, Props as TagProps } from "@remix-run/component";

import { attrs } from "@remix-run/component";
import { mergeMix, raw } from "@sdxc/u/general";
import { motionReduce } from "@sdxc/u/responsive";

/** What a part reads when no shelf surrounds it. */
const DEFAULT_CONTEXT: ProductShelf.Context = { titleId: undefined };

/** Prop types for {@link ProductShelf} and its parts. */
export namespace ProductShelf {
	/** Every native `<section>` attribute; `id` is required, since the title's id derives from it. */
	export type Props = TagProps<"section"> & {
		id: string;
	};

	/** What the shelf shares with its title and track. */
	export interface Context {
		titleId: string | undefined;
	}

	/** Every native `<div>` attribute. */
	export interface DivProps extends TagProps<"div"> {}

	/** Every native heading attribute, plus its level. */
	export interface TitleProps extends Omit<TagProps<"h2">, "id"> {
		/** @default 2 */
		level?: 2 | 3 | 4;
	}

	/** Every native `<ul>` attribute. */
	export interface TrackProps extends TagProps<"ul"> {}

	/** Every native `<li>` attribute. */
	export interface ItemProps extends TagProps<"li"> {}
}

/**
 * Renders the shelf: a `.Header` with its `.Title` and an `.Action`, then the `.Track` of
 * `.Item`s. The section and the track are both named by the title.
 *
 * @example
 * <ProductShelf id="recent">
 * 	<ProductShelf.Header>
 * 		<ProductShelf.Title>Recently viewed</ProductShelf.Title>
 * 		<ProductShelf.Action><a href="/history">View all</a></ProductShelf.Action>
 * 	</ProductShelf.Header>
 * 	<ProductShelf.Track>
 * 		<ProductShelf.Item><ProductCard>…</ProductCard></ProductShelf.Item>
 * 	</ProductShelf.Track>
 * </ProductShelf>
 */
export function ProductShelf(handle: Handle<ProductShelf.Props, ProductShelf.Context>) {
	return () => {
		let { id, mix, ...rest } = handle.props;
		let titleId = `${id}-title`;
		handle.context.set({ titleId });
		return (
			<section
				aria-labelledby={titleId}
				data-slot="product-shelf"
				{...rest}
				id={id}
				mix={mergeMix([raw({ display: "grid", gap: "1rem", minInlineSize: "0" })], mix)}
			/>
		);
	};
}

/** The row over the track: the `.Title` at the start and an `.Action` at the end. */
ProductShelf.Header = function ProductShelfHeader(handle: Handle<ProductShelf.DivProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				data-slot="product-shelf-header"
				{...rest}
				mix={mergeMix(
					[
						raw({
							display: "flex",
							flexWrap: "wrap",
							alignItems: "baseline",
							justifyContent: "space-between",
							columnGap: "1rem",
							rowGap: "0.25rem",
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/** The shelf's heading at `level`, which names the section and its track. */
ProductShelf.Title = function ProductShelfTitle(handle: Handle<ProductShelf.TitleProps>) {
	return () => {
		let { level = 2, mix, ...rest } = handle.props;
		let shelf =
			(handle.context.get(ProductShelf) as ProductShelf.Context | undefined) ?? DEFAULT_CONTEXT;
		let Heading = `h${level}` as "h2";
		return (
			<Heading
				data-slot="product-shelf-title"
				{...rest}
				id={shelf.titleId}
				mix={mergeMix(
					[
						raw({
							margin: "0",
							fontSize: "1.25rem",
							fontWeight: "650",
							lineHeight: "1.25",
							color: "var(--ui-neutral-fg-emphasis)",
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/** A link beside the title, such as "View all". */
ProductShelf.Action = function ProductShelfAction(handle: Handle<ProductShelf.DivProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				data-slot="product-shelf-action"
				{...rest}
				mix={mergeMix([raw({ flex: "none", fontSize: "0.875rem" })], mix)}
			/>
		);
	};
};

/**
 * The row that scrolls sideways: a focusable region named by the title, holding the list of
 * `.Item`s. Each item snaps to the start edge, and smooth scrolling stands down for a reader
 * who asks for less motion.
 */
ProductShelf.Track = function ProductShelfTrack(handle: Handle<ProductShelf.TrackProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		let shelf =
			(handle.context.get(ProductShelf) as ProductShelf.Context | undefined) ?? DEFAULT_CONTEXT;
		return (
			<div
				role="region"
				aria-labelledby={shelf.titleId}
				data-slot="product-shelf-scroller"
				mix={[
					attrs({ tabIndex: 0 }),
					raw({
						overflowInline: "auto",
						overscrollBehaviorInline: "contain",
						scrollSnapType: "inline mandatory",
						scrollBehavior: "smooth",
						scrollbarWidth: "thin",
						paddingBlockEnd: "0.5rem",
						"&:focus-visible": {
							outline: "2px solid var(--ui-brand-ring)",
							outlineOffset: "2px",
						},
					}),
					motionReduce(raw({ scrollBehavior: "auto" })),
				]}
			>
				<ul
					data-slot="product-shelf-track"
					{...rest}
					mix={mergeMix(
						[
							raw({
								display: "flex",
								gap: "var(--ui-product-shelf-gap, 1rem)",
								inlineSize: "max-content",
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
};

/** One product's place in the row, `--ui-product-shelf-item` wide (12rem). */
ProductShelf.Item = function ProductShelfItem(handle: Handle<ProductShelf.ItemProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<li
				data-slot="product-shelf-item"
				{...rest}
				mix={mergeMix(
					[
						raw({
							flex: "none",
							inlineSize: "var(--ui-product-shelf-item, 12rem)",
							minInlineSize: "0",
							scrollSnapAlign: "start",
						}),
					],
					mix,
				)}
			/>
		);
	};
};
