/**
 * An overview of form validation issues, with a named region and links to the
 * individual controls. Callers render it with their own field ids and messages.
 *
 * @author [Sergio Xalambrí](https://sergiodxa.com)
 * @copyright Sergio Xalambrí 2026
 */

import type { Handle, Props as TagProps } from "@remix-run/component";

import { mergeMix, raw } from "@sdxc/u/general";

import { Heading } from "./heading.js";

/** Props for {@link FormErrorSummary} and its parts. */
export namespace FormErrorSummary {
	/** A named region; its title's id supplies the accessible name. */
	export interface Props extends TagProps<"section"> {
		/** Id of the heading naming the summary. */
		"aria-labelledby": string;
	}
	/** Native heading attributes and an optional semantic heading level. */
	export interface TitleProps extends Heading.Props {}
	/** Native `<ul>` attributes and the mix passthrough. */
	export interface ListProps extends TagProps<"ul"> {}
	/** Native `<li>` attributes and the mix passthrough. */
	export interface ItemProps extends TagProps<"li"> {}
	/** The link's fragment targets the invalid control's id. */
	export type LinkProps = TagProps<"a"> & {
		/** Fragment URL to the control, such as "#email". */
		href: string;
	};
}

/**
 * Render the summary after a failed submission; its region accepts an explicit focus target.
 * @example
 * <FormErrorSummary aria-labelledby="issues">
 *     <FormErrorSummary.Title id="issues">Check these fields</FormErrorSummary.Title>
 *     <FormErrorSummary.List>
 *         <FormErrorSummary.Item><FormErrorSummary.Link href="#email">Enter an email address</FormErrorSummary.Link></FormErrorSummary.Item>
 *     </FormErrorSummary.List>
 * </FormErrorSummary>
 */
export function FormErrorSummary(handle: Handle<FormErrorSummary.Props>) {
	return () => {
		let { mix, tabIndex, ...rest } = handle.props;
		return (
			<section
				{...rest}
				tabIndex={tabIndex ?? -1}
				data-slot="form-error-summary"
				mix={mergeMix(
					[
						raw({
							display: "grid",
							gap: "var(--ui-form-error-summary-gap, 0.75rem)",
							padding: "var(--ui-form-error-summary-padding, 1rem)",
							border: "1px solid var(--ui-danger-border)",
							borderRadius: "var(--ui-radius-md, 0.5rem)",
							color: "var(--ui-danger-fg-emphasis)",
							backgroundColor: "var(--ui-danger-bg-tint)",
							"&:focus-visible": {
								outline: "2px solid var(--ui-danger-ring)",
								outlineOffset: "2px",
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
 * The title names the region; its heading level follows the surrounding outline.
 */
FormErrorSummary.Title = function FormErrorSummaryTitle(
	handle: Handle<FormErrorSummary.TitleProps>,
) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<Heading
				{...rest}
				data-slot="form-error-summary-title"
				mix={[raw({ margin: "0", color: "inherit" }), mix]}
			/>
		);
	};
};

/**
 * A list keeps the number of issues available to assistive technology.
 */
FormErrorSummary.List = function FormErrorSummaryList(handle: Handle<FormErrorSummary.ListProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<ul
				{...rest}
				data-slot="form-error-summary-list"
				mix={mergeMix(
					[
						raw({
							display: "grid",
							gap: "0.375rem",
							margin: "0",
							paddingInlineStart: "1.25rem",
							listStyle: "disc",
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/**
 * One issue, optionally containing a link to its control.
 */
FormErrorSummary.Item = function FormErrorSummaryItem(handle: Handle<FormErrorSummary.ItemProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<li
				{...rest}
				data-slot="form-error-summary-item"
				mix={mergeMix([raw({ overflowWrap: "anywhere" })], mix)}
			/>
		);
	};
};

/**
 * A native fragment link moves the reader to a field with a matching id.
 */
FormErrorSummary.Link = function FormErrorSummaryLink(handle: Handle<FormErrorSummary.LinkProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<a
				{...rest}
				data-slot="form-error-summary-link"
				mix={mergeMix(
					[
						raw({
							color: "inherit",
							textDecoration: "underline",
							textUnderlineOffset: "0.18em",
							"&:focus-visible": {
								outline: "2px solid var(--ui-danger-ring)",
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
