/**
 * Products side by side: a table with one column per product and one row per feature, in
 * groups such as "Display" or "Battery". The feature names stay pinned at the start while the
 * products scroll sideways, so a narrow page still compares many of them.
 *
 * @author [Sergio Xalambrí](https://sergiodxa.com)
 * @copyright Sergio Xalambrí 2026
 */

import type { Handle, Props as TagProps } from "@remix-run/component";

import { attrs } from "@remix-run/component";
import { mergeMix, raw } from "@sdxc/u/general";

/** What pins a cell to the start edge over the cells scrolling under it. */
const PINNED = {
	position: "sticky",
	insetInlineStart: "0",
	zIndex: "1",
	backgroundColor: "var(--ui-compare-table-bg, var(--ui-bg))",
};

/** Prop types for {@link CompareTable} and its parts. */
export namespace CompareTable {
	/** Every native `<table>` attribute. */
	export interface Props extends TagProps<"table"> {}

	/** Every native `<div>` attribute; name the region with `aria-label`. */
	export type ScrollProps = TagProps<"div"> & {
		"aria-label": string;
	};

	/** Every native `<thead>` attribute. */
	export interface HeadProps extends TagProps<"thead"> {}

	/** Every native `<tbody>` attribute. */
	export interface BodyProps extends TagProps<"tbody"> {}

	/** Every native `<tr>` attribute. */
	export interface RowProps extends TagProps<"tr"> {}

	/** Every native `<th>` attribute. */
	export interface HeaderCellProps extends TagProps<"th"> {}

	/** Every native `<td>` attribute. */
	export interface CellProps extends TagProps<"td"> {}

	/** Every native `<th>` attribute, plus how many columns the table has. */
	export interface GroupProps extends TagProps<"th"> {
		/** The table's column count, the feature column included. */
		columns: number;
	}
}

/**
 * Renders the table: a `.Head` naming each product, then a `.Body` of `.Row`s, each a
 * `.Feature` and one `.Value` per product. Columns share the width the feature column leaves.
 *
 * @example
 * <CompareTable.Scroll aria-label="Compare phones">
 * 	<CompareTable>
 * 		<CompareTable.Head>
 * 			<CompareTable.Corner />
 * 			<CompareTable.Product>Pixel</CompareTable.Product>
 * 			<CompareTable.Product>Fairphone</CompareTable.Product>
 * 		</CompareTable.Head>
 * 		<CompareTable.Body>
 * 			<CompareTable.Row>
 * 				<CompareTable.Group columns={3}>Display</CompareTable.Group>
 * 			</CompareTable.Row>
 * 			<CompareTable.Row>
 * 				<CompareTable.Feature>Size</CompareTable.Feature>
 * 				<CompareTable.Value>6.3″</CompareTable.Value>
 * 				<CompareTable.Value>6.5″</CompareTable.Value>
 * 			</CompareTable.Row>
 * 		</CompareTable.Body>
 * 	</CompareTable>
 * </CompareTable.Scroll>
 */
export function CompareTable(handle: Handle<CompareTable.Props>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<table
				data-slot="compare-table"
				{...rest}
				mix={mergeMix(
					[
						raw({
							inlineSize: "100%",
							borderCollapse: "separate",
							borderSpacing: "0",
							tableLayout: "fixed",
							fontSize: "0.875rem",
							lineHeight: "1.4",
							color: "var(--ui-neutral-fg)",
							"& :where(th, td)": {
								inlineSize: "var(--ui-compare-table-column, 11rem)",
								paddingInline: "0.875rem",
								paddingBlock: "0.75rem",
								verticalAlign: "top",
								textAlign: "start",
								borderBlockEnd: "1px solid var(--ui-neutral-border)",
							},
						}),
					],
					mix,
				)}
			/>
		);
	};
}

/**
 * The region the table scrolls sideways in. It takes keyboard focus so arrow keys scroll it,
 * unless the caller passes its own `tabIndex`, and `aria-label` names it for assistive tech.
 */
CompareTable.Scroll = function CompareTableScroll(handle: Handle<CompareTable.ScrollProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				role="region"
				data-slot="compare-table-scroll"
				{...rest}
				mix={mergeMix(
					[
						attrs({ tabIndex: 0 }),
						raw({
							overflowInline: "auto",
							overscrollBehaviorInline: "contain",
							"&:focus-visible": {
								outline: "2px solid var(--ui-brand-ring)",
								outlineOffset: "2px",
							},
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/** The header row: a `.Corner` over the feature column, then one `.Product` per column. */
CompareTable.Head = function CompareTableHead(handle: Handle<CompareTable.HeadProps>) {
	return () => {
		let { children, mix, ...rest } = handle.props;
		return (
			<thead data-slot="compare-table-head" {...rest} mix={mergeMix([], mix)}>
				<tr>{children}</tr>
			</thead>
		);
	};
};

/** The cell over the feature column; empty, or a caption such as "3 products". */
CompareTable.Corner = function CompareTableCorner(handle: Handle<CompareTable.CellProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<td
				data-slot="compare-table-corner"
				{...rest}
				mix={mergeMix(
					[raw({ ...PINNED, verticalAlign: "bottom", color: "var(--ui-neutral-fg-muted)" })],
					mix,
				)}
			/>
		);
	};
};

/** One product as a column header: its picture, name, price and a link, stacked. */
CompareTable.Product = function CompareTableProduct(handle: Handle<CompareTable.HeaderCellProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<th
				scope="col"
				data-slot="compare-table-product"
				{...rest}
				mix={mergeMix(
					[
						raw({
							fontWeight: "600",
							color: "var(--ui-neutral-fg-emphasis)",
							"& > * + *": { marginBlockStart: "0.375rem" },
							"& > img, & > picture": {
								display: "block",
								inlineSize: "100%",
								aspectRatio: "var(--ui-compare-table-media-ratio, 1 / 1)",
								objectFit: "cover",
								borderRadius: "var(--ui-radius-sm, 0.375rem)",
							},
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/** The rows under the header. */
CompareTable.Body = function CompareTableBody(handle: Handle<CompareTable.BodyProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return <tbody data-slot="compare-table-body" {...rest} mix={mergeMix([], mix)} />;
	};
};

/** One feature across every product, or the row holding a `.Group`. */
CompareTable.Row = function CompareTableRow(handle: Handle<CompareTable.RowProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return <tr data-slot="compare-table-row" {...rest} mix={mergeMix([], mix)} />;
	};
};

/**
 * A heading over the rows that follow it, such as "Battery", spanning the table's `columns`.
 *
 * @example <CompareTable.Row><CompareTable.Group columns={4}>Battery</CompareTable.Group></CompareTable.Row>
 */
CompareTable.Group = function CompareTableGroup(handle: Handle<CompareTable.GroupProps>) {
	return () => {
		let { columns, children, mix, ...rest } = handle.props;
		return (
			<th
				scope="colgroup"
				colSpan={columns}
				data-slot="compare-table-group"
				{...rest}
				mix={mergeMix(
					[
						raw({
							paddingBlock: "0.5rem",
							fontSize: "0.75rem",
							fontWeight: "700",
							letterSpacing: "0.04em",
							textTransform: "uppercase",
							color: "var(--ui-neutral-fg-muted)",
							backgroundColor: "var(--ui-neutral-bg-tint)",
						}),
					],
					mix,
				)}
			>
				<span mix={[raw({ position: "sticky", insetInlineStart: "0.875rem" })]}>{children}</span>
			</th>
		);
	};
};

/** The feature's name as the row's header, pinned at the start edge. */
CompareTable.Feature = function CompareTableFeature(handle: Handle<CompareTable.HeaderCellProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<th
				scope="row"
				data-slot="compare-table-feature"
				{...rest}
				mix={mergeMix(
					[raw({ ...PINNED, fontWeight: "500", color: "var(--ui-neutral-fg-muted)" })],
					mix,
				)}
			/>
		);
	};
};

/** What one product offers for the row's feature: text, a figure, or an icon with a label. */
CompareTable.Value = function CompareTableValue(handle: Handle<CompareTable.CellProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<td
				data-slot="compare-table-value"
				{...rest}
				mix={mergeMix([raw({ fontVariantNumeric: "tabular-nums", overflowWrap: "anywhere" })], mix)}
			/>
		);
	};
};
