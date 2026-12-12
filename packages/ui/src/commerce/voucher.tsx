/**
 * A discount a shopper holds, drawn as a coupon: what it is worth on a stub at the start, a
 * perforation, then its name, its terms, when it runs out and the code to enter, with room
 * for a control such as a copy button. A used or expired voucher fades and strikes its code.
 *
 * @author [Sergio Xalambrí](https://sergiodxa.com)
 * @copyright Sergio Xalambrí 2026
 */

import type { Handle, Props as TagProps } from "@remix-run/component";

import { mergeMix, raw } from "@sdxc/u/general";

/** The name of the container the coupon's two halves answer to. */
const CONTAINER = "ui-voucher";

/** The width below which the stub sits over the body instead of beside it. */
const STACK_BELOW = "22rem";

/** Prop types for {@link Voucher} and its parts. */
export namespace Voucher {
	/** Whether the voucher can still be redeemed. */
	export type State = "active" | "used" | "expired";

	/** Every native `<div>` attribute, plus the voucher's state. */
	export interface Props extends TagProps<"div"> {
		/** @default "active" */
		state?: State;
	}

	/** Every native `<div>` attribute. */
	export interface DivProps extends TagProps<"div"> {}

	/** Every native `<p>` attribute. */
	export interface TextProps extends TagProps<"p"> {}

	/** Every native `<time>` attribute; `dateTime` is the machine-readable date. */
	export type ExpiryProps = TagProps<"time"> & {
		dateTime: string;
	};

	/** Every native `<code>` attribute. */
	export interface CodeProps extends TagProps<"code"> {}
}

/**
 * Renders the coupon: the `.Value` stub, then the `.Body`. It is a named container wrapping
 * the frame that lays the two out, so they stack by the coupon's own width. The state is
 * written to `data-state`.
 *
 * @example
 * <Voucher>
 * 	<Voucher.Value>20% off</Voucher.Value>
 * 	<Voucher.Body>
 * 		<Voucher.Title>Spring sale</Voucher.Title>
 * 		<Voucher.Terms>On orders over €50</Voucher.Terms>
 * 		<Voucher.Expiry dateTime="2026-04-30">Valid until 30 April</Voucher.Expiry>
 * 		<Voucher.Redeem>
 * 			<Voucher.Code>SPRING20</Voucher.Code>
 * 			<CopyButton value="SPRING20" aria-label="Copy code" />
 * 		</Voucher.Redeem>
 * 	</Voucher.Body>
 * </Voucher>
 */
export function Voucher(handle: Handle<Voucher.Props>) {
	return () => {
		let { children, mix, state = "active", ...rest } = handle.props;
		return (
			<div
				data-slot="voucher"
				{...rest}
				data-state={state}
				mix={mergeMix(
					[
						raw({
							container: `${CONTAINER} / inline-size`,
							minInlineSize: "0",
							'&:not([data-state="active"])': {
								opacity: "0.6",
								'& [data-slot="voucher-code"]': { textDecoration: "line-through" },
							},
						}),
					],
					mix,
				)}
			>
				<div
					data-slot="voucher-frame"
					mix={[
						raw({
							display: "grid",
							gridTemplateColumns: "var(--ui-voucher-stub, 7.5rem) minmax(0, 1fr)",
							borderRadius: "var(--ui-radius-lg, 0.75rem)",
							border: "1px solid var(--ui-neutral-border)",
							backgroundColor: "var(--ui-bg)",
							overflow: "clip",
							[`@container ${CONTAINER} (width < ${STACK_BELOW})`]: {
								gridTemplateColumns: "minmax(0, 1fr)",
							},
						}),
					]}
				>
					{children}
				</div>
			</div>
		);
	};
}

/** What the voucher is worth, such as "20% off" or "€10", large on a tinted stub. */
Voucher.Value = function VoucherValue(handle: Handle<Voucher.DivProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				data-slot="voucher-value"
				{...rest}
				mix={mergeMix(
					[
						raw({
							display: "grid",
							placeItems: "center",
							padding: "1rem",
							textAlign: "center",
							fontSize: "1.375rem",
							fontWeight: "750",
							lineHeight: "1.1",
							fontVariantNumeric: "tabular-nums",
							textWrap: "balance",
							color: "var(--ui-brand-fg)",
							backgroundColor: "var(--ui-brand-bg-tint)",
							borderInlineEnd: "2px dashed var(--ui-neutral-border-strong)",
							[`@container ${CONTAINER} (width < ${STACK_BELOW})`]: {
								borderInlineEnd: "0",
								borderBlockEnd: "2px dashed var(--ui-neutral-border-strong)",
							},
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/** The coupon's main half, stacking the title, terms, expiry and the `.Redeem` row. */
Voucher.Body = function VoucherBody(handle: Handle<Voucher.DivProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				data-slot="voucher-body"
				{...rest}
				mix={mergeMix(
					[
						raw({
							display: "grid",
							alignContent: "center",
							gap: "0.25rem",
							minInlineSize: "0",
							padding: "1rem",
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/** The voucher's name, such as "Spring sale". */
Voucher.Title = function VoucherTitle(handle: Handle<Voucher.TextProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<p
				data-slot="voucher-title"
				{...rest}
				mix={mergeMix(
					[
						raw({
							margin: "0",
							fontSize: "0.9375rem",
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

/** What the voucher asks for, such as "On orders over €50". */
Voucher.Terms = function VoucherTerms(handle: Handle<Voucher.TextProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<p
				data-slot="voucher-terms"
				{...rest}
				mix={mergeMix(
					[raw({ margin: "0", fontSize: "0.8125rem", color: "var(--ui-neutral-fg-muted)" })],
					mix,
				)}
			/>
		);
	};
};

/** When the voucher runs out, or that it was used, as a `<time>` the caller words. */
Voucher.Expiry = function VoucherExpiry(handle: Handle<Voucher.ExpiryProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<time
				data-slot="voucher-expiry"
				{...rest}
				mix={mergeMix([raw({ fontSize: "0.8125rem", color: "var(--ui-neutral-fg-muted)" })], mix)}
			/>
		);
	};
};

/** The row holding the `.Code` and a control beside it, such as a copy button or "Apply". */
Voucher.Redeem = function VoucherRedeem(handle: Handle<Voucher.DivProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				data-slot="voucher-redeem"
				{...rest}
				mix={mergeMix(
					[
						raw({
							display: "flex",
							flexWrap: "wrap",
							alignItems: "center",
							gap: "0.5rem",
							marginBlockStart: "0.5rem",
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/** The code to enter at checkout, in monospace capitals inside a dashed box. */
Voucher.Code = function VoucherCode(handle: Handle<Voucher.CodeProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<code
				data-slot="voucher-code"
				{...rest}
				mix={mergeMix(
					[
						raw({
							paddingInline: "0.625rem",
							paddingBlock: "0.25rem",
							borderRadius: "var(--ui-radius-sm, 0.375rem)",
							border: "1px dashed var(--ui-neutral-border-strong)",
							fontFamily: "var(--ui-font-mono, ui-monospace, monospace)",
							fontSize: "0.875rem",
							fontWeight: "600",
							letterSpacing: "0.06em",
							overflowWrap: "anywhere",
							color: "var(--ui-neutral-fg-emphasis)",
							backgroundColor: "var(--ui-neutral-bg-tint)",
						}),
					],
					mix,
				)}
			/>
		);
	};
};
