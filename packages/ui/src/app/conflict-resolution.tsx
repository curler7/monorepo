/** A form-owned choice between competing values, with caller-provided radio names. */
import type { Handle, Props as TagProps } from "@remix-run/component";

import { mergeMix, raw } from "@sdxc/u/general";

export namespace ConflictResolution {
	/** Native <div> attributes. */
	export interface Props extends TagProps<"div"> {}
	/** Native <fieldset> attributes. */
	export interface ItemProps extends TagProps<"fieldset"> {}
	/** Native <legend> attributes. */
	export interface LegendProps extends TagProps<"legend"> {}
	/** Native <div> attributes. */
	export interface ChoicesProps extends TagProps<"div"> {}
	/** Native <label> attributes. */
	export interface ChoiceProps extends TagProps<"label"> {}
	/** Native <input> attributes. */
	export interface RadioProps extends TagProps<"input"> {}
	/** Native <span> attributes. */
	export interface ValueProps extends TagProps<"span"> {}
	/** Native <div> attributes. */
	export interface ActionsProps extends TagProps<"div"> {}
}

/** Root composition part. */
export function ConflictResolution(handle: Handle<ConflictResolution.Props>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="conflict-resolution"
				mix={mergeMix([raw({"display": "grid", "gap": "var(--ui-conflict-resolution-gap, 1rem)"})], mix)}
			/>
		);
	};
}

/** Item composition part. */
ConflictResolution.Item = function ConflictResolutionItem(handle: Handle<ConflictResolution.ItemProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<fieldset
				{...rest}
				data-slot="conflict-resolution-item"
				mix={mergeMix([raw({"display": "grid", "gap": "0.75rem", "minInlineSize": "0", "border": "1px solid var(--ui-neutral-border)", "padding": "0.75rem"})], mix)}
			/>
		);
	};
};

/** Legend composition part. */
ConflictResolution.Legend = function ConflictResolutionLegend(handle: Handle<ConflictResolution.LegendProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<legend
				{...rest}
				data-slot="conflict-resolution-legend"
				mix={mergeMix([raw({"fontWeight": "600"})], mix)}
			/>
		);
	};
};

/** Choices composition part. */
ConflictResolution.Choices = function ConflictResolutionChoices(handle: Handle<ConflictResolution.ChoicesProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="conflict-resolution-choices"
				mix={mergeMix([raw({"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 12rem), 1fr))", "gap": "0.5rem"})], mix)}
			/>
		);
	};
};

/** Choice composition part. */
ConflictResolution.Choice = function ConflictResolutionChoice(handle: Handle<ConflictResolution.ChoiceProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<label
				{...rest}
				data-slot="conflict-resolution-choice"
				mix={mergeMix([raw({"display": "grid", "gap": "0.5rem", "padding": "0.75rem", "border": "1px solid var(--ui-neutral-border)", "borderRadius": "var(--ui-radius-md, 0.5rem)", "&:has(> input:checked)": {"borderColor": "currentColor"}, "&:has(> input:focus-visible)": {"outline": "2px solid currentColor", "outlineOffset": "2px"}})], mix)}
			/>
		);
	};
};

/** Radio composition part. */
ConflictResolution.Radio = function ConflictResolutionRadio(handle: Handle<ConflictResolution.RadioProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<input
				{...rest} type="radio"
				data-slot="conflict-resolution-radio"
				mix={mix}
			/>
		);
	};
};

/** Value composition part. */
ConflictResolution.Value = function ConflictResolutionValue(handle: Handle<ConflictResolution.ValueProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<span
				{...rest}
				data-slot="conflict-resolution-value"
				mix={mergeMix([raw({"overflowWrap": "anywhere"})], mix)}
			/>
		);
	};
};

/** Actions composition part. */
ConflictResolution.Actions = function ConflictResolutionActions(handle: Handle<ConflictResolution.ActionsProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="conflict-resolution-actions"
				mix={mergeMix([raw({"display": "flex", "flexWrap": "wrap", "gap": "0.5rem"})], mix)}
			/>
		);
	};
};
