/** A list of application-owned sessions with caller-supplied revocation actions. */
import type { Handle, Props as TagProps } from "@remix-run/component";

import { mergeMix, raw } from "@sdxc/u/general";

export namespace SessionList {
	/** Native <ul> attributes. */
	export interface Props extends TagProps<"ul"> {}
	/** Native <li> attributes. */
	export interface ItemProps extends TagProps<"li"> {}
	/** Native <span> attributes. */
	export interface IconProps extends TagProps<"span"> {}
	/** Native <div> attributes. */
	export interface DetailsProps extends TagProps<"div"> {}
	/** Native <span> attributes. */
	export interface NameProps extends TagProps<"span"> {}
	/** Native <div> attributes. */
	export interface MetaProps extends TagProps<"div"> {}
	/** Native <span> attributes. */
	export interface StatusProps extends TagProps<"span"> {}
	/** Native <time> attributes. */
	export interface LastActiveProps extends TagProps<"time"> {}
	/** Native <div> attributes. */
	export interface ActionsProps extends TagProps<"div"> {}
}

/** Root composition part. */
export function SessionList(handle: Handle<SessionList.Props>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<ul
				{...rest}
				data-slot="session-list"
				mix={mergeMix([raw({"display": "grid", "gap": "var(--ui-session-list-gap, 0.75rem)", "padding": "0", "margin": "0", "listStyle": "none"})], mix)}
			/>
		);
	};
}

/** Item composition part. */
SessionList.Item = function SessionListItem(handle: Handle<SessionList.ItemProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<li
				{...rest}
				data-slot="session-list-item"
				mix={mergeMix([raw({"display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "0.75rem", "padding": "0.75rem", "border": "1px solid var(--ui-neutral-border)", "borderRadius": "var(--ui-radius-md, 0.5rem)"})], mix)}
			/>
		);
	};
};

/** Icon composition part. */
SessionList.Icon = function SessionListIcon(handle: Handle<SessionList.IconProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<span
				{...rest}
				data-slot="session-list-icon"
				mix={mix}
			/>
		);
	};
};

/** Details composition part. */
SessionList.Details = function SessionListDetails(handle: Handle<SessionList.DetailsProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="session-list-details"
				mix={mergeMix([raw({"display": "grid", "gap": "0.25rem", "flex": "1 1 12rem", "minInlineSize": "0"})], mix)}
			/>
		);
	};
};

/** Name composition part. */
SessionList.Name = function SessionListName(handle: Handle<SessionList.NameProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<span
				{...rest}
				data-slot="session-list-name"
				mix={mergeMix([raw({"fontWeight": "600", "overflowWrap": "anywhere"})], mix)}
			/>
		);
	};
};

/** Meta composition part. */
SessionList.Meta = function SessionListMeta(handle: Handle<SessionList.MetaProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="session-list-meta"
				mix={mergeMix([raw({"overflowWrap": "anywhere"})], mix)}
			/>
		);
	};
};

/** Status composition part. */
SessionList.Status = function SessionListStatus(handle: Handle<SessionList.StatusProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<span
				{...rest}
				data-slot="session-list-status"
				mix={mix}
			/>
		);
	};
};

/** LastActive composition part. */
SessionList.LastActive = function SessionListLastActive(handle: Handle<SessionList.LastActiveProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<time
				{...rest}
				data-slot="session-list-last-active"
				mix={mix}
			/>
		);
	};
};

/** Actions composition part. */
SessionList.Actions = function SessionListActions(handle: Handle<SessionList.ActionsProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="session-list-actions"
				mix={mergeMix([raw({"display": "flex", "flexWrap": "wrap", "gap": "0.5rem"})], mix)}
			/>
		);
	};
};
