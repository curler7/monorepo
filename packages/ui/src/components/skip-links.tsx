/**
 * The links a keyboard user meets first on a page: jumps past the header to the main content,
 * the search or the footer. They stay out of sight until one takes focus, then show as a
 * pill over the page's top-start corner.
 *
 * @author [Sergio Xalambrí](https://sergiodxa.com)
 * @copyright Sergio Xalambrí 2026
 */

import type { Handle, Props as TagProps } from "@remix-run/component";

import { mergeMix, raw } from "@sdxc/u/general";

/** Prop types for {@link SkipLinks} and its parts. */
export namespace SkipLinks {
	/** Every native `<nav>` attribute; `aria-label` names the landmark. */
	export type Props = TagProps<"nav"> & {
		"aria-label": string;
	};

	/** Every native `<a>` attribute; `href` is the fragment of the element to jump to. */
	export type LinkProps = TagProps<"a"> & {
		href: `#${string}`;
	};
}

/**
 * Renders the landmark holding the links, placed first in `<body>`. It takes no room in the
 * page: its links are laid over the top-start corner as they take focus.
 *
 * @example
 * <SkipLinks aria-label={t("skip.label")}>
 * 	<SkipLinks.Link href="#main">{t("skip.main")}</SkipLinks.Link>
 * 	<SkipLinks.Link href="#search">{t("skip.search")}</SkipLinks.Link>
 * </SkipLinks>
 */
export function SkipLinks(handle: Handle<SkipLinks.Props>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<nav
				data-slot="skip-links"
				{...rest}
				mix={mergeMix(
					[
						raw({
							position: "fixed",
							zIndex: "var(--ui-skip-links-z-index, 100)",
							insetBlockStart: "var(--ui-skip-links-offset, 0.5rem)",
							insetInlineStart: "var(--ui-skip-links-offset, 0.5rem)",
						}),
					],
					mix,
				)}
			/>
		);
	};
}

/**
 * One jump. It is clipped to nothing until it has focus, then drawn as a solid pill with a
 * ring. Give its target `tabindex="-1"` where the target is not focusable by itself, so focus
 * moves with the jump.
 *
 * @example <SkipLinks.Link href="#main">{t("skip.main")}</SkipLinks.Link>
 */
SkipLinks.Link = function SkipLinksLink(handle: Handle<SkipLinks.LinkProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<a
				data-slot="skip-links-link"
				{...rest}
				mix={mergeMix(
					[
						raw({
							position: "absolute",
							insetBlockStart: "0",
							insetInlineStart: "0",
							inlineSize: "1px",
							blockSize: "1px",
							overflow: "hidden",
							clipPath: "inset(50%)",
							whiteSpace: "nowrap",
							"&:focus, &:focus-visible": {
								inlineSize: "auto",
								blockSize: "auto",
								overflow: "visible",
								clipPath: "none",
								paddingInline: "1rem",
								paddingBlock: "0.625rem",
								borderRadius: "var(--ui-radius-md, 0.5rem)",
								fontSize: "0.9375rem",
								fontWeight: "600",
								textDecoration: "none",
								color: "var(--ui-brand-fg-on-solid)",
								backgroundColor: "var(--ui-brand-bg-solid)",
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
