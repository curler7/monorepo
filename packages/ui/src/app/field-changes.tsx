/**
 * A structured review of field-level changes, with labelled before and after
 * values that wrap into a single column without changing their reading order.
 *
 * @author [Sergio Xalambrí](https://sergiodxa.com)
 * @copyright Sergio Xalambrí 2026
 */

import type { Handle, Props as TagProps } from "@remix-run/component";

import { mergeMix, raw } from "@sdxc/u/general";

import { Heading } from "../components/heading.js";

/** Props for {@link FieldChanges} and its parts. */
export namespace FieldChanges {
	/** Native `<div>` attributes and the mix passthrough. */
	export interface Props extends TagProps<"div"> {}
	/** Native `<section>` attributes and the mix passthrough. */
	export interface ItemProps extends TagProps<"section"> {}
	/** Heading attributes and semantic level. */
	export interface FieldProps extends Heading.Props {}
	/** Native `<div>` attributes and the mix passthrough. */
	export interface ValuesProps extends TagProps<"div"> {}
	/** Native `<div>` attributes and the mix passthrough. */
	export interface BeforeProps extends TagProps<"div"> {}
	/** Native `<div>` attributes and the mix passthrough. */
	export interface AfterProps extends TagProps<"div"> {}
	/** Native `<span>` attributes and the mix passthrough. */
	export interface LabelProps extends TagProps<"span"> {}
	/** Native `<div>` attributes and the mix passthrough. */
	export interface ValueProps extends TagProps<"div"> {}
}

/**
 * A stack of independently labelled field changes.
 * @example
 * <FieldChanges>
 *     <FieldChanges.Item aria-labelledby="changed-title">
 *         <FieldChanges.Field id="changed-title">Title</FieldChanges.Field>
 *         <FieldChanges.Values>
 *             <FieldChanges.Before><FieldChanges.Label>Before</FieldChanges.Label><FieldChanges.Value>Draft</FieldChanges.Value></FieldChanges.Before>
 *             <FieldChanges.After><FieldChanges.Label>After</FieldChanges.Label><FieldChanges.Value>Published</FieldChanges.Value></FieldChanges.After>
 *         </FieldChanges.Values>
 *     </FieldChanges.Item>
 * </FieldChanges>
 */
export function FieldChanges(handle: Handle<FieldChanges.Props>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="field-changes"
				mix={mergeMix(
					[raw({ display: "grid", gap: "var(--ui-field-changes-gap, 1rem)", minInlineSize: "0" })],
					mix,
				)}
			/>
		);
	};
}

/**
 * A change to one field; aria-labelledby can name it by its heading.
 */
FieldChanges.Item = function FieldChangesItem(handle: Handle<FieldChanges.ItemProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<section
				{...rest}
				data-slot="field-changes-item"
				mix={mergeMix(
					[
						raw({
							display: "grid",
							gap: "0.5rem",
							minInlineSize: "0",
							paddingBlockEnd: "0.75rem",
							borderBlockEnd: "1px solid var(--ui-neutral-border)",
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/**
 * The field name follows the semantic heading depth.
 */
FieldChanges.Field = function FieldChangesField(handle: Handle<FieldChanges.FieldProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<Heading
				{...rest}
				data-slot="field-changes-field"
				mix={[raw({ margin: "0", fontSize: "0.9375rem" }), mix]}
			/>
		);
	};
};

/**
 * Values align in equal-width columns when space allows and otherwise flow in DOM order.
 */
FieldChanges.Values = function FieldChangesValues(handle: Handle<FieldChanges.ValuesProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="field-changes-values"
				mix={mergeMix(
					[
						raw({
							display: "grid",
							gridTemplateColumns:
								"repeat(auto-fit, minmax(min(100%, var(--ui-field-changes-min, 12rem)), 1fr))",
							gap: "0.5rem",
							minInlineSize: "0",
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/**
 * The earlier value; include a visible label so tone is only supplementary.
 */
FieldChanges.Before = function FieldChangesBefore(handle: Handle<FieldChanges.BeforeProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="field-changes-before"
				mix={mergeMix(
					[
						raw({
							display: "grid",
							alignContent: "start",
							gap: "0.375rem",
							minInlineSize: "0",
							padding: "var(--ui-field-changes-padding, 0.75rem)",
							border: "1px solid var(--ui-danger-border)",
							borderRadius: "var(--ui-radius-md, 0.5rem)",
							backgroundColor: "var(--ui-danger-bg-tint)",
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/**
 * The proposed or later value, with its own visible label and arbitrary content.
 */
FieldChanges.After = function FieldChangesAfter(handle: Handle<FieldChanges.AfterProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="field-changes-after"
				mix={mergeMix(
					[
						raw({
							display: "grid",
							alignContent: "start",
							gap: "0.375rem",
							minInlineSize: "0",
							padding: "var(--ui-field-changes-padding, 0.75rem)",
							border: "1px solid var(--ui-success-border)",
							borderRadius: "var(--ui-radius-md, 0.5rem)",
							backgroundColor: "var(--ui-success-bg-tint)",
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/**
 * A visible caller-supplied label distinguishes before and after independent of color.
 */
FieldChanges.Label = function FieldChangesLabel(handle: Handle<FieldChanges.LabelProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<span
				{...rest}
				data-slot="field-changes-label"
				mix={mergeMix(
					[
						raw({
							fontSize: "0.8125rem",
							fontWeight: "600",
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
 * A value can hold text, numbers, media or another component.
 */
FieldChanges.Value = function FieldChangesValue(handle: Handle<FieldChanges.ValueProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="field-changes-value"
				mix={mergeMix(
					[
						raw({
							overflowWrap: "anywhere",
							color: "var(--ui-neutral-fg-emphasis)",
							minInlineSize: "0",
						}),
					],
					mix,
				)}
			/>
		);
	};
};
