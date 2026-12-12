/** ProductConfigurator: caller-owned composition with native HTML semantics. */
import type { Handle, Props as TagProps } from "@remix-run/component";

import { mergeMix, raw } from "@sdxc/u/general";

export namespace ProductConfigurator {
	/** Native `<div>` attributes and mix overrides. */
	export interface Props extends TagProps<"div"> {}
	/** Native `<header>` attributes and mix overrides. */
	export interface HeaderProps extends TagProps<"header"> {}
	/** Native `<h2>` attributes and mix overrides. */
	export interface TitleProps extends TagProps<"h2"> {}
	/** Native `<div>` attributes and mix overrides. */
	export interface GroupsProps extends TagProps<"div"> {}
	/** Native `<fieldset>` attributes and mix overrides. */
	export interface GroupProps extends TagProps<"fieldset"> {}
	/** Native `<legend>` attributes and mix overrides. */
	export interface LegendProps extends TagProps<"legend"> {}
	/** Native `<div>` attributes and mix overrides. */
	export interface OptionsProps extends TagProps<"div"> {}
	/** Native `<div>` attributes and mix overrides. */
	export interface SummaryProps extends TagProps<"div"> {}
	/** Native `<div>` attributes and mix overrides. */
	export interface ActionsProps extends TagProps<"div"> {}
}

/** ProductConfigurator composition part. */
export function ProductConfigurator(handle: Handle<ProductConfigurator.Props>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="product-configurator"
				mix={mergeMix([raw({ display: "grid", gap: "var(--ui-product-configurator-gap, 1rem)", minInlineSize: "0" })], mix)}
			/>
		);
	};
}

/** Header composition part. */
ProductConfigurator.Header = function ProductConfiguratorHeader(handle: Handle<ProductConfigurator.HeaderProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<header
				{...rest}
				data-slot="product-configurator-header"
				mix={mergeMix([raw({ display: "grid", gap: "0.5rem" })], mix)}
			/>
		);
	};
};

/** Title composition part. */
ProductConfigurator.Title = function ProductConfiguratorTitle(handle: Handle<ProductConfigurator.TitleProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<h2
				{...rest}
				data-slot="product-configurator-title"
				mix={mergeMix([raw({ margin: "0", fontSize: "1.25rem" })], mix)}
			/>
		);
	};
};

/** Groups composition part. */
ProductConfigurator.Groups = function ProductConfiguratorGroups(handle: Handle<ProductConfigurator.GroupsProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="product-configurator-groups"
				mix={mergeMix([raw({ display: "grid", gap: "inherit" })], mix)}
			/>
		);
	};
};

/** Group composition part. */
ProductConfigurator.Group = function ProductConfiguratorGroup(handle: Handle<ProductConfigurator.GroupProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<fieldset
				{...rest}
				data-slot="product-configurator-group"
				mix={mergeMix([raw({ minInlineSize: "0", margin: "0", padding: "0", border: "0" })], mix)}
			/>
		);
	};
};

/** Legend composition part. */
ProductConfigurator.Legend = function ProductConfiguratorLegend(handle: Handle<ProductConfigurator.LegendProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<legend
				{...rest}
				data-slot="product-configurator-legend"
				mix={mergeMix([raw({ fontWeight: "600", padding: "0", marginBlockEnd: "0.5rem" })], mix)}
			/>
		);
	};
};

/** Options composition part. */
ProductConfigurator.Options = function ProductConfiguratorOptions(handle: Handle<ProductConfigurator.OptionsProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="product-configurator-options"
				mix={mergeMix([raw({ display: "grid", gap: "0.5rem" })], mix)}
			/>
		);
	};
};

/** Summary composition part. */
ProductConfigurator.Summary = function ProductConfiguratorSummary(handle: Handle<ProductConfigurator.SummaryProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="product-configurator-summary"
				mix={mergeMix([raw({ display: "grid", gap: "0.5rem", borderBlockStart: "1px solid var(--ui-neutral-border)", paddingBlockStart: "0.75rem" })], mix)}
			/>
		);
	};
};

/** Actions composition part. */
ProductConfigurator.Actions = function ProductConfiguratorActions(handle: Handle<ProductConfigurator.ActionsProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="product-configurator-actions"
				mix={mergeMix([raw({ display: "flex", flexWrap: "wrap", gap: "0.5rem" })], mix)}
			/>
		);
	};
};
