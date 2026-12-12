/** Locale-labelled groups of caller-owned fields; set lang and dir on each group. */
import type { Handle, Props as TagProps } from "@remix-run/component";

import { mergeMix, raw } from "@sdxc/u/general";

export namespace LocalizedFields {
	/** Native div attributes. */
	export interface Props extends TagProps<"div"> {}
	/** Native fieldset attributes. */
	export interface GroupProps extends TagProps<"fieldset"> {}
	/** Native legend attributes. */
	export interface LegendProps extends TagProps<"legend"> {}
	/** Native div attributes. */
	export interface LocaleProps extends TagProps<"div"> {}
	/** Native span attributes. */
	export interface LanguageProps extends TagProps<"span"> {}
	/** Native span attributes. */
	export interface StatusProps extends TagProps<"span"> {}
	/** Native div attributes. */
	export interface FieldsProps extends TagProps<"div"> {}
	/** Native div attributes. */
	export interface ActionsProps extends TagProps<"div"> {}
}

/** LocalizedFields composition part. */
export function LocalizedFields(handle: Handle<LocalizedFields.Props>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="localized-fields"
				mix={mergeMix(
					[raw({
						display: "grid",
						gap: "var(--ui-localized-fields-gap, 1rem)",
					})],
					mix,
				)}
			/>
		);
	};
}

/** Group composition part. */
LocalizedFields.Group = function LocalizedFieldsGroup(handle: Handle<LocalizedFields.GroupProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<fieldset
				{...rest}
				data-slot="localized-fields-group"
				mix={mergeMix(
					[raw({
						display: "grid",
						gap: "0.75rem",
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
LocalizedFields.Legend = function LocalizedFieldsLegend(handle: Handle<LocalizedFields.LegendProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<legend
				{...rest}
				data-slot="localized-fields-legend"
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

/** Locale composition part. */
LocalizedFields.Locale = function LocalizedFieldsLocale(handle: Handle<LocalizedFields.LocaleProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="localized-fields-locale"
				mix={mergeMix(
					[raw({
						display: "flex",
						alignItems: "baseline",
						flexWrap: "wrap",
						gap: "0.5rem",
					})],
					mix,
				)}
			/>
		);
	};
};

/** Language composition part. */
LocalizedFields.Language = function LocalizedFieldsLanguage(handle: Handle<LocalizedFields.LanguageProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<span
				{...rest}
				data-slot="localized-fields-language"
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

/** Status composition part. */
LocalizedFields.Status = function LocalizedFieldsStatus(handle: Handle<LocalizedFields.StatusProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<span
				{...rest}
				data-slot="localized-fields-status"
				mix={mix}
			/>
		);
	};
};

/** Fields composition part. */
LocalizedFields.Fields = function LocalizedFieldsFields(handle: Handle<LocalizedFields.FieldsProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="localized-fields-fields"
				mix={mergeMix(
					[raw({
						display: "grid",
						gap: "0.5rem",
						minInlineSize: "0",
					})],
					mix,
				)}
			/>
		);
	};
};

/** Actions composition part. */
LocalizedFields.Actions = function LocalizedFieldsActions(handle: Handle<LocalizedFields.ActionsProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="localized-fields-actions"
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
