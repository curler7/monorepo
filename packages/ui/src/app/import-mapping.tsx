/** A form-owned mapping of source columns to target fields. */
import type { Handle, Props as TagProps } from "@remix-run/component";

import { mergeMix, raw } from "@sdxc/u/general";

export namespace ImportMapping {
	/** Native <div> attributes. */
	export interface Props extends TagProps<"div"> {}
	/** Native <fieldset> attributes. */
	export interface RowProps extends TagProps<"fieldset"> {}
	/** Native <legend> attributes. */
	export interface LegendProps extends TagProps<"legend"> {}
	/** Native <div> attributes. */
	export interface SampleProps extends TagProps<"div"> {}
	/** Native <label> attributes. */
	export interface LabelProps extends TagProps<"label"> {}
	/** Native <select> attributes. */
	export interface TargetProps extends TagProps<"select"> {}
	/** Native <option> attributes. */
	export interface OptionProps extends TagProps<"option"> {}
	/** Native <div> attributes. */
	export interface ActionsProps extends TagProps<"div"> {}
}

/** Root composition part. */
export function ImportMapping(handle: Handle<ImportMapping.Props>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="import-mapping"
				mix={mergeMix([raw({"display": "grid", "gap": "var(--ui-import-mapping-gap, 1rem)"})], mix)}
			/>
		);
	};
}

/** Row composition part. */
ImportMapping.Row = function ImportMappingRow(handle: Handle<ImportMapping.RowProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<fieldset
				{...rest}
				data-slot="import-mapping-row"
				mix={mergeMix([raw({"display": "grid", "gap": "0.5rem", "minInlineSize": "0", "border": "1px solid var(--ui-neutral-border)", "padding": "0.75rem"})], mix)}
			/>
		);
	};
};

/** Legend composition part. */
ImportMapping.Legend = function ImportMappingLegend(handle: Handle<ImportMapping.LegendProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<legend
				{...rest}
				data-slot="import-mapping-legend"
				mix={mergeMix([raw({"fontWeight": "600"})], mix)}
			/>
		);
	};
};

/** Sample composition part. */
ImportMapping.Sample = function ImportMappingSample(handle: Handle<ImportMapping.SampleProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="import-mapping-sample"
				mix={mergeMix([raw({"overflowWrap": "anywhere"})], mix)}
			/>
		);
	};
};

/** Label composition part. */
ImportMapping.Label = function ImportMappingLabel(handle: Handle<ImportMapping.LabelProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<label
				{...rest}
				data-slot="import-mapping-label"
				mix={mergeMix([raw({"fontWeight": "500"})], mix)}
			/>
		);
	};
};

/** Target composition part. */
ImportMapping.Target = function ImportMappingTarget(handle: Handle<ImportMapping.TargetProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<select
				{...rest}
				data-slot="import-mapping-target"
				mix={mergeMix([raw({"maxInlineSize": "100%"})], mix)}
			/>
		);
	};
};

/** Option composition part. */
ImportMapping.Option = function ImportMappingOption(handle: Handle<ImportMapping.OptionProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<option
				{...rest}
				data-slot="import-mapping-option"
				mix={mix}
			/>
		);
	};
};

/** Actions composition part. */
ImportMapping.Actions = function ImportMappingActions(handle: Handle<ImportMapping.ActionsProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="import-mapping-actions"
				mix={mergeMix([raw({"display": "flex", "flexWrap": "wrap", "gap": "0.5rem"})], mix)}
			/>
		);
	};
};
