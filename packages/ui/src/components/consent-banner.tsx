/**
 * A cookie and tracking consent prompt as a plain form: a title and a description, a
 * disclosure of categories a visitor can switch on one by one, and the buttons that post the
 * answer. It sits inline, or pinned to the bottom edge of the page, and reads as a named
 * landmark so it can be found from anywhere.
 *
 * @author [Sergio Xalambrí](https://sergiodxa.com)
 * @copyright Sergio Xalambrí 2026
 */

import type { Handle, Props as TagProps } from "@remix-run/component";

import { mergeMix, raw } from "@sdxc/u/general";

import { resolveHeadingLevel, TAG_BY_LEVEL } from "./heading-scope.js";

/** The name of the container the banner's rows answer to. */
const CONTAINER = "ui-consent-banner";

/** The width below which the action buttons stack and fill the banner. */
const STACK_BELOW = "30rem";

/** Where the banner sits unless the caller says otherwise. */
const DEFAULT_PLACEMENT: ConsentBanner.Placement = "inline";

/** Prop types for {@link ConsentBanner} and its parts. */
export namespace ConsentBanner {
	/** In the page's flow, or pinned to the bottom edge of the viewport. */
	export type Placement = "inline" | "bottom";

	/** Every native `<form>` attribute, plus where it sits; name it with `aria-labelledby` or `aria-label`. */
	export interface Props extends TagProps<"form"> {
		/** @default "inline" */
		placement?: Placement;
	}

	/** Every native heading attribute. */
	export interface TitleProps extends TagProps<"h2"> {}

	/** Every native `<p>` attribute. */
	export interface DescriptionProps extends TagProps<"p"> {}

	/** Every native `<details>` attribute. */
	export interface PreferencesProps extends TagProps<"details"> {}

	/** Every native `<summary>` attribute. */
	export interface SummaryProps extends TagProps<"summary"> {}

	/** Props accepted by {@link ConsentBanner.Category}; the children are its name and description. */
	export interface CategoryProps extends Omit<TagProps<"label">, "name"> {
		/** The field the category posts as when switched on, such as "analytics". */
		name: string;
		/** Switches the category on at first. */
		checked?: boolean;
		/** Draws the category on and unchangeable, for what the site cannot run without. */
		locked?: boolean;
	}

	/** Every native `<span>` attribute. */
	export interface TextProps extends TagProps<"span"> {}

	/** Every native `<div>` attribute. */
	export interface ActionsProps extends TagProps<"div"> {}
}

/**
 * Renders the banner: a raised panel stacking its parts in the order written. The buttons in
 * `.Actions` post the form, so the answer reaches the server with or without script, and a
 * named `<form>` is a landmark assistive tech can jump to.
 *
 * @example
 * <ConsentBanner method="post" action="/consent" placement="bottom" aria-labelledby="consent-title">
 * 	<ConsentBanner.Title id="consent-title">{t("consent.title")}</ConsentBanner.Title>
 * 	<ConsentBanner.Description>{t("consent.description")}</ConsentBanner.Description>
 * 	<ConsentBanner.Preferences>
 * 		<ConsentBanner.Summary>{t("consent.customize")}</ConsentBanner.Summary>
 * 		<ConsentBanner.Category name="necessary" locked>
 * 			<ConsentBanner.CategoryName>{t("consent.necessary")}</ConsentBanner.CategoryName>
 * 		</ConsentBanner.Category>
 * 		<ConsentBanner.Category name="analytics">
 * 			<ConsentBanner.CategoryName>{t("consent.analytics")}</ConsentBanner.CategoryName>
 * 			<ConsentBanner.CategoryDescription>{t("consent.analyticsHelp")}</ConsentBanner.CategoryDescription>
 * 		</ConsentBanner.Category>
 * 	</ConsentBanner.Preferences>
 * 	<ConsentBanner.Actions>
 * 		<Button type="submit" name="answer" value="reject">{t("consent.reject")}</Button>
 * 		<Button type="submit" name="answer" value="accept">{t("consent.accept")}</Button>
 * 	</ConsentBanner.Actions>
 * </ConsentBanner>
 */
export function ConsentBanner(handle: Handle<ConsentBanner.Props>) {
	return () => {
		let { mix, placement, ...rest } = handle.props;
		return (
			<form
				data-slot="consent-banner"
				{...rest}
				data-placement={placement ?? DEFAULT_PLACEMENT}
				mix={mergeMix(
					[
						raw({
							container: `${CONTAINER} / inline-size`,
							display: "grid",
							gap: "0.75rem",
							minInlineSize: "0",
							maxInlineSize: "var(--ui-consent-banner-max-inline-size, 40rem)",
							padding: "var(--ui-consent-banner-padding, 1.25rem)",
							borderRadius: "var(--ui-radius-lg, 0.75rem)",
							border: "1px solid var(--ui-neutral-border)",
							color: "var(--ui-neutral-fg)",
							backgroundColor: "var(--ui-bg-raised, var(--ui-bg))",
							boxShadow: "var(--ui-shadow-surface, none)",
							'&[data-placement="bottom"]': {
								position: "fixed",
								zIndex: "var(--ui-consent-banner-z-index, 50)",
								insetBlockEnd: "var(--ui-consent-banner-offset, 1rem)",
								insetInline: "var(--ui-consent-banner-offset, 1rem)",
								marginInline: "auto",
								maxBlockSize: "calc(100dvb - 2 * var(--ui-consent-banner-offset, 1rem))",
								overflowBlock: "auto",
							},
						}),
					],
					mix,
				)}
			/>
		);
	};
}

/** The banner's heading, at the level its place in the page's outline calls for. */
ConsentBanner.Title = function ConsentBannerTitle(handle: Handle<ConsentBanner.TitleProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		let level = resolveHeadingLevel(handle);
		let Tag = TAG_BY_LEVEL[level];
		return (
			<Tag
				data-slot="consent-banner-title"
				{...rest}
				data-heading-level={level}
				mix={mergeMix(
					[
						raw({
							margin: "0",
							fontSize: "1rem",
							fontWeight: "650",
							lineHeight: "1.3",
							color: "var(--ui-neutral-fg-emphasis)",
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/** What is collected and why, with a link to the full policy. */
ConsentBanner.Description = function ConsentBannerDescription(
	handle: Handle<ConsentBanner.DescriptionProps>,
) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<p
				data-slot="consent-banner-description"
				{...rest}
				mix={mergeMix(
					[
						raw({
							margin: "0",
							fontSize: "0.875rem",
							lineHeight: "1.5",
							color: "var(--ui-neutral-fg-muted)",
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/** The categories behind a native disclosure: its `.Summary`, then one `.Category` each. */
ConsentBanner.Preferences = function ConsentBannerPreferences(
	handle: Handle<ConsentBanner.PreferencesProps>,
) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<details
				data-slot="consent-banner-preferences"
				{...rest}
				mix={mergeMix(
					[
						raw({
							"&[open] > summary": { marginBlockEnd: "0.5rem" },
							"& > label + label": { borderBlockStart: "1px solid var(--ui-neutral-border)" },
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/** The line that opens the categories, such as "Choose what to allow". */
ConsentBanner.Summary = function ConsentBannerSummary(handle: Handle<ConsentBanner.SummaryProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<summary
				data-slot="consent-banner-summary"
				{...rest}
				mix={mergeMix(
					[
						raw({
							inlineSize: "fit-content",
							fontSize: "0.875rem",
							fontWeight: "600",
							cursor: "pointer",
							color: "var(--ui-neutral-fg-emphasis)",
							borderRadius: "var(--ui-radius-sm, 0.375rem)",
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
 * One category as a row: its name and description at the start and a checkbox at the end. A
 * `locked` category is ticked and disabled, so it posts nothing and cannot be switched off.
 *
 * @example
 * <ConsentBanner.Category name="marketing">
 * 	<ConsentBanner.CategoryName>{t("consent.marketing")}</ConsentBanner.CategoryName>
 * </ConsentBanner.Category>
 */
ConsentBanner.Category = function ConsentBannerCategory(
	handle: Handle<ConsentBanner.CategoryProps>,
) {
	return () => {
		let { checked, children, locked = false, mix, name, ...rest } = handle.props;
		return (
			<label
				data-slot="consent-banner-category"
				{...rest}
				mix={mergeMix(
					[
						raw({
							display: "grid",
							gridTemplateColumns: "minmax(0, 1fr) auto",
							alignItems: "center",
							columnGap: "1rem",
							paddingBlock: "0.625rem",
							cursor: "pointer",
							"&:has(input:disabled)": { cursor: "not-allowed" },
							"& > input": {
								gridColumn: "2",
								gridRow: "1",
								inlineSize: "1.125rem",
								blockSize: "1.125rem",
								margin: "0",
								accentColor: "var(--ui-color-brand-600)",
							},
						}),
					],
					mix,
				)}
			>
				<span
					data-slot="consent-banner-category-text"
					mix={[raw({ display: "grid", gap: "0.125rem", gridColumn: "1", gridRow: "1" })]}
				>
					{children}
				</span>
				<input
					type="checkbox"
					name={name}
					value="on"
					checked={checked || locked ? true : undefined}
					disabled={locked ? true : undefined}
				/>
			</label>
		);
	};
};

/** The category's name, such as "Analytics". */
ConsentBanner.CategoryName = function ConsentBannerCategoryName(
	handle: Handle<ConsentBanner.TextProps>,
) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<span
				data-slot="consent-banner-category-name"
				{...rest}
				mix={mergeMix(
					[
						raw({
							fontSize: "0.875rem",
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

/** What the category is used for, in a quieter line under its name. */
ConsentBanner.CategoryDescription = function ConsentBannerCategoryDescription(
	handle: Handle<ConsentBanner.TextProps>,
) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<span
				data-slot="consent-banner-category-description"
				{...rest}
				mix={mergeMix(
					[raw({ fontSize: "0.8125rem", lineHeight: "1.45", color: "var(--ui-neutral-fg-muted)" })],
					mix,
				)}
			/>
		);
	};
};

/** The buttons that post the answer, in a row at the end; stacked full-width on a narrow banner. */
ConsentBanner.Actions = function ConsentBannerActions(handle: Handle<ConsentBanner.ActionsProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				data-slot="consent-banner-actions"
				{...rest}
				mix={mergeMix(
					[
						raw({
							display: "flex",
							flexWrap: "wrap",
							justifyContent: "flex-end",
							gap: "0.5rem",
							[`@container ${CONTAINER} (width < ${STACK_BELOW})`]: {
								flexDirection: "column",
								alignItems: "stretch",
							},
						}),
					],
					mix,
				)}
			/>
		);
	};
};
