/** ActiveFilters: caller-owned composition with native HTML semantics. */
import type { Handle, Props as TagProps } from "@remix-run/component";

import { mergeMix, raw } from "@sdxc/u/general";

export namespace ActiveFilters {
	/** Native `<div>` attributes and mix overrides. */
	export interface Props extends TagProps<"div"> {}
	/** Native `<ul>` attributes and mix overrides. */
	export interface ListProps extends TagProps<"ul"> {}
	/** Native `<li>` attributes and mix overrides. */
	export interface ItemProps extends TagProps<"li"> {}
	/** Native `<span>` attributes and mix overrides. */
	export interface LabelProps extends TagProps<"span"> {}
	/** Native `<a>` attributes and mix overrides. */
	export interface LinkProps extends TagProps<"a"> {}
	/** Native `<button>` attributes and mix overrides. */
	export interface RemoveProps extends TagProps<"button"> {}
	/** Native `<a>` attributes and mix overrides. */
	export interface ClearProps extends TagProps<"a"> {}
}

/** ActiveFilters composition part. */
export function ActiveFilters(handle: Handle<ActiveFilters.Props>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="active-filters"
				mix={mergeMix([raw({ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "var(--ui-active-filters-gap, 0.5rem)" })], mix)}
			/>
		);
	};
}

/** List composition part. */
ActiveFilters.List = function ActiveFiltersList(handle: Handle<ActiveFilters.ListProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<ul
				{...rest}
				data-slot="active-filters-list"
				mix={mergeMix([raw({ display: "flex", flexWrap: "wrap", gap: "inherit", listStyle: "none", padding: "0", margin: "0" })], mix)}
			/>
		);
	};
};

/** Item composition part. */
ActiveFilters.Item = function ActiveFiltersItem(handle: Handle<ActiveFilters.ItemProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<li
				{...rest}
				data-slot="active-filters-item"
				mix={mergeMix([raw({ display: "inline-flex", alignItems: "center", gap: "0.375rem", border: "1px solid var(--ui-neutral-border)", borderRadius: "var(--ui-radius-md, 0.5rem)", padding: "0.25rem 0.5rem" })], mix)}
			/>
		);
	};
};

/** Label composition part. */
ActiveFilters.Label = function ActiveFiltersLabel(handle: Handle<ActiveFilters.LabelProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<span
				{...rest}
				data-slot="active-filters-label"
				mix={mergeMix([raw({ overflowWrap: "anywhere" })], mix)}
			/>
		);
	};
};

/** Link composition part. */
ActiveFilters.Link = function ActiveFiltersLink(handle: Handle<ActiveFilters.LinkProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<a
				{...rest}
				data-slot="active-filters-link"
				mix={mergeMix([raw({ color: "inherit", textDecoration: "underline" })], mix)}
			/>
		);
	};
};

/** Remove composition part. */
ActiveFilters.Remove = function ActiveFiltersRemove(handle: Handle<ActiveFilters.RemoveProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<button
				type="submit"
				{...rest}
				data-slot="active-filters-remove"
				mix={mergeMix([raw({ cursor: "pointer" })], mix)}
			/>
		);
	};
};

/** Clear composition part. */
ActiveFilters.Clear = function ActiveFiltersClear(handle: Handle<ActiveFilters.ClearProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<a
				{...rest}
				data-slot="active-filters-clear"
				mix={mergeMix([raw({ color: "inherit", textDecoration: "underline" })], mix)}
			/>
		);
	};
};
