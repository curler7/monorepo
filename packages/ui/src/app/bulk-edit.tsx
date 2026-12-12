/** Explicit opt-in fields for bulk updates; unchecked values must be ignored by the server. */
import type { Handle, Props as TagProps } from "@remix-run/component";

import { mergeMix, raw } from "@sdxc/u/general";

export namespace BulkEdit {
	/** Native div attributes. */
	export interface Props extends TagProps<"div"> {}
	/** Native fieldset attributes. */
	export interface FieldProps extends TagProps<"fieldset"> {}
	/** Native legend attributes. */
	export interface LegendProps extends TagProps<"legend"> {}
	/** Native label attributes. */
	export interface ApplyProps extends TagProps<"label"> {}
	/** Native input attributes. */
	export interface CheckProps extends Omit<TagProps<"input">, "type"> {}
	/** Native div attributes. */
	export interface ValueProps extends TagProps<"div"> {}
	/** Native div attributes. */
	export interface ActionsProps extends TagProps<"div"> {}
}

/** BulkEdit composition part. */
export function BulkEdit(handle: Handle<BulkEdit.Props>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="bulk-edit"
				mix={mergeMix(
					[raw({
						display: "grid",
						gap: "var(--ui-bulk-edit-gap, 1rem)",
					})],
					mix,
				)}
			/>
		);
	};
}

/** Field composition part. */
BulkEdit.Field = function BulkEditField(handle: Handle<BulkEdit.FieldProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<fieldset
				{...rest}
				data-slot="bulk-edit-field"
				mix={mergeMix(
					[raw({
						display: "grid",
						gap: "0.5rem",
						minInlineSize: "0",
						border: "1px solid var(--ui-neutral-border)",
						padding: "0.75rem",
					})],
					mix,
				)}
			/>
		);
	};
};

/** Legend composition part. */
BulkEdit.Legend = function BulkEditLegend(handle: Handle<BulkEdit.LegendProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<legend
				{...rest}
				data-slot="bulk-edit-legend"
				mix={mergeMix(
					[raw({
						fontWeight: "600",
					})],
					mix,
				)}
			/>
		);
	};
};

/** Apply composition part. */
BulkEdit.Apply = function BulkEditApply(handle: Handle<BulkEdit.ApplyProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<label
				{...rest}
				data-slot="bulk-edit-apply"
				mix={mergeMix(
					[raw({
						display: "flex",
						alignItems: "center",
						gap: "0.5rem",
					})],
					mix,
				)}
			/>
		);
	};
};

/** Check composition part. */
BulkEdit.Check = function BulkEditCheck(handle: Handle<BulkEdit.CheckProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<input
				{...rest}
				data-slot="bulk-edit-check"
				type="checkbox"
				mix={mix}
			/>
		);
	};
};

/** Value composition part. */
BulkEdit.Value = function BulkEditValue(handle: Handle<BulkEdit.ValueProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="bulk-edit-value"
				mix={mergeMix(
					[raw({
						minInlineSize: "0",
					})],
					mix,
				)}
			/>
		);
	};
};

/** Actions composition part. */
BulkEdit.Actions = function BulkEditActions(handle: Handle<BulkEdit.ActionsProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="bulk-edit-actions"
				mix={mergeMix(
					[raw({
						display: "flex",
						flexWrap: "wrap",
						gap: "0.5rem",
					})],
					mix,
				)}
			/>
		);
	};
};
