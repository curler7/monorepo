/**
 * A pair of native multiple-selection lists for moving items between sets.
 * Caller-owned forms submit selected values and the chosen move action.
 *
 * @author [Sergio Xalambrí](https://sergiodxa.com)
 * @copyright Sergio Xalambrí 2026
 */

import type { Handle, Props as TagProps } from "@remix-run/component";

import { mergeMix, raw } from "@sdxc/u/general";

import { Button } from "../components/button.js";
import { warnIfNoAccessibleLabel } from "../utils/warn-if-no-accessible-name.js";

/** Props for {@link TransferList} and its parts. */
export namespace TransferList {
	/** Native `<div>` attributes and the mix passthrough. */
	export interface Props extends TagProps<"div"> {}
	/** Native `<fieldset>` attributes and the mix passthrough. */
	export interface PaneProps extends TagProps<"fieldset"> {}
	/** Native `<legend>` attributes and the mix passthrough. */
	export interface LegendProps extends TagProps<"legend"> {}
	/** A named multiple-selection field with an explicit accessible name. */
	export interface ListProps extends Omit<
		TagProps<"select">,
		"multiple" | "value" | "defaultValue" | "role"
	> {
		/** Distinct form field name for this side of the transfer. */
		name: string;
	}
	/** Native `<option>` attributes and the mix passthrough. */
	export interface OptionProps extends TagProps<"option"> {}
	/** Native `<div>` attributes and the mix passthrough. */
	export interface ActionsProps extends TagProps<"div"> {}
	/** A form submitter carrying the destination or action. */
	export interface MoveProps extends Button.Props {
		/** Form field name for the move action. */
		name: string;
		/** Application-specific action value. */
		value: string;
	}
}

/**
 * Flexible panes and actions follow the written order, wrapping on narrow containers.
 * @example
 * <form method="post">
 *     <TransferList>
 *         <TransferList.Pane><TransferList.Legend id="available">Available</TransferList.Legend><TransferList.List name="available" aria-labelledby="available"><TransferList.Option value="de">German</TransferList.Option></TransferList.List></TransferList.Pane>
 *         <TransferList.Actions><TransferList.Move name="intent" value="add">Add</TransferList.Move></TransferList.Actions>
 *         <TransferList.Pane><TransferList.Legend id="assigned">Assigned</TransferList.Legend><TransferList.List name="assigned" aria-labelledby="assigned" /></TransferList.Pane>
 *     </TransferList>
 * </form>
 */
export function TransferList(handle: Handle<TransferList.Props>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="transfer-list"
				mix={mergeMix(
					[
						raw({
							display: "flex",
							container: "ui-transfer-list / inline-size",
							flexWrap: "wrap",
							alignItems: "center",
							gap: "var(--ui-transfer-list-gap, 0.75rem)",
							minInlineSize: "0",
						}),
					],
					mix,
				)}
			/>
		);
	};
}

/**
 * A fieldset groups a list and its caller-supplied legend.
 */
TransferList.Pane = function TransferListPane(handle: Handle<TransferList.PaneProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<fieldset
				{...rest}
				data-slot="transfer-list-pane"
				mix={mergeMix(
					[
						raw({
							flex: "1 1 var(--ui-transfer-list-pane-min, 12rem)",
							"@container ui-transfer-list (max-width: 32rem)": { flexBasis: "100%" },
							minInlineSize: "0",
							border: "0",
							margin: "0",
							padding: "0",
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/**
 * The visible name of one side of the transfer.
 */
TransferList.Legend = function TransferListLegend(handle: Handle<TransferList.LegendProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<legend
				{...rest}
				data-slot="transfer-list-legend"
				mix={mergeMix(
					[
						raw({
							fontSize: "0.875rem",
							fontWeight: "600",
							marginBlockEnd: "0.375rem",
							padding: "0",
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/**
 * A native multiple select submits its own selected values; name it with aria-label or aria-labelledby.
 */
TransferList.List = function TransferListList(handle: Handle<TransferList.ListProps>) {
	return () => {
		let { size, mix, ...rest } = handle.props;
		warnIfNoAccessibleLabel(
			handle.props,
			"TransferList.List: name the list through aria-label or aria-labelledby.",
		);
		return (
			<select
				{...rest}
				multiple
				size={size ?? 6}
				data-slot="transfer-list-list"
				mix={mergeMix(
					[
						raw({
							display: "block",
							inlineSize: "100%",
							minBlockSize: "var(--ui-transfer-list-height, 10rem)",
							boxSizing: "border-box",
							padding: "0.375rem",
							border: "1px solid var(--ui-neutral-border)",
							borderRadius: "var(--ui-radius-md, 0.5rem)",
							backgroundColor: "var(--ui-neutral-bg-tint)",
							color: "var(--ui-neutral-fg-emphasis)",
							font: "inherit",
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

/**
 * One item, with the native selected and disabled states.
 */
TransferList.Option = function TransferListOption(handle: Handle<TransferList.OptionProps>) {
	return () => {
		return <option {...handle.props} />;
	};
};

/**
 * Move controls stay in tab order and wrap with the panes.
 */
TransferList.Actions = function TransferListActions(handle: Handle<TransferList.ActionsProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="transfer-list-actions"
				mix={mergeMix(
					[
						raw({
							display: "flex",
							flexDirection: "column",
							gap: "0.5rem",
							flex: "0 1 auto",
							"@container ui-transfer-list (max-width: 32rem)": {
								flexBasis: "100%",
								flexDirection: "row",
								flexWrap: "wrap",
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
 * A submit button carries the chosen move intent in its name and value.
 */
TransferList.Move = function TransferListMove(handle: Handle<TransferList.MoveProps>) {
	return () => {
		let { type, ...rest } = handle.props;
		return <Button {...rest} type={type ?? "submit"} />;
	};
};
