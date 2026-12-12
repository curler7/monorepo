/**
 * How far a cart is from a reward such as free shipping or a gift: a message, a bar filled to
 * the cart's value against the goal, and a line of small print. Once the goal is reached the
 * message and the bar turn to the success colour and a tick leads the message.
 *
 * @author [Sergio Xalambrí](https://sergiodxa.com)
 * @copyright Sergio Xalambrí 2026
 */

import type { Handle, Props as TagProps } from "@remix-run/component";

import { CheckIcon } from "@sdxc/icons";
import { mergeMix, raw } from "@sdxc/u/general";

import { ProgressBar } from "../components/progress-bar.js";

/** What a part reads when no goal surrounds it. */
const DEFAULT_CONTEXT: SpendGoal.Context = { reached: false };

/** The fill of a bar whose goal is reached, in each engine's progress pseudo-element. */
const REACHED_FILL = {
	"&::-webkit-progress-value": { backgroundColor: "var(--ui-success-bg-solid)" },
	"&::-moz-progress-bar": { backgroundColor: "var(--ui-success-bg-solid)" },
};

/** Prop types for {@link SpendGoal} and its parts. */
export namespace SpendGoal {
	/** Every native `<div>` attribute, plus whether the cart has reached the goal. */
	export interface Props extends TagProps<"div"> {
		reached?: boolean;
	}

	/** What the goal shares with its parts. */
	export interface Context {
		reached: boolean;
	}

	/** Every native `<p>` attribute. */
	export interface TextProps extends TagProps<"p"> {}

	/** Props accepted by {@link SpendGoal.Bar}; name it with `aria-label` or `aria-labelledby`. */
	export interface BarProps extends Omit<ProgressBar.IndicatorProps, "value" | "max"> {
		/** The cart's value, in the same unit as `goal`. */
		value: number;
		/** The value at which the reward applies. */
		goal: number;
	}
}

/**
 * Renders the goal: its parts stacked in the order written. `reached` is written to
 * `data-reached` and shared with the parts.
 *
 * @example
 * <SpendGoal>
 * 	<SpendGoal.Message>Add €12.00 more for free shipping</SpendGoal.Message>
 * 	<SpendGoal.Bar value={3800} goal={5000} aria-label="Progress to free shipping" />
 * 	<SpendGoal.Hint>Applies to standard delivery</SpendGoal.Hint>
 * </SpendGoal>
 */
export function SpendGoal(handle: Handle<SpendGoal.Props, SpendGoal.Context>) {
	return () => {
		let { mix, reached = false, ...rest } = handle.props;
		handle.context.set({ reached });
		return (
			<div
				data-slot="spend-goal"
				{...rest}
				data-reached={reached ? "" : undefined}
				mix={mergeMix([raw({ display: "grid", gap: "0.5rem", minInlineSize: "0" })], mix)}
			/>
		);
	};
}

/** What is left to spend, or that the reward applies; a tick leads it once the goal is reached. */
SpendGoal.Message = function SpendGoalMessage(handle: Handle<SpendGoal.TextProps>) {
	return () => {
		let { children, mix, ...rest } = handle.props;
		let goal = (handle.context.get(SpendGoal) as SpendGoal.Context | undefined) ?? DEFAULT_CONTEXT;
		return (
			<p
				data-slot="spend-goal-message"
				{...rest}
				mix={mergeMix(
					[
						raw({
							display: "flex",
							alignItems: "center",
							gap: "0.375rem",
							margin: "0",
							fontSize: "0.875rem",
							fontWeight: "600",
							lineHeight: "1.4",
							fontVariantNumeric: "tabular-nums",
							color: "var(--ui-neutral-fg-emphasis)",
							"[data-reached] > &": { color: "var(--ui-success-fg)" },
							"& > svg": { flex: "none", inlineSize: "1rem", blockSize: "1rem" },
						}),
					],
					mix,
				)}
			>
				{goal.reached ? <CheckIcon aria-hidden="true" /> : null}
				<span>{children}</span>
			</p>
		);
	};
};

/**
 * The bar, a native `<progress>` filled to `value` of `goal` and never past it.
 *
 * @example <SpendGoal.Bar value={5200} goal={5000} aria-label="Progress to free shipping" />
 */
SpendGoal.Bar = function SpendGoalBar(handle: Handle<SpendGoal.BarProps>) {
	return () => {
		let { goal, mix, value, ...rest } = handle.props;
		let context =
			(handle.context.get(SpendGoal) as SpendGoal.Context | undefined) ?? DEFAULT_CONTEXT;
		return (
			<ProgressBar.Indicator
				data-slot="spend-goal-bar"
				{...rest}
				value={Math.min(Math.max(value, 0), goal)}
				max={goal}
				mix={[context.reached ? raw(REACHED_FILL) : undefined, mix]}
			/>
		);
	};
};

/** Small print under the bar, such as which deliveries the reward covers. */
SpendGoal.Hint = function SpendGoalHint(handle: Handle<SpendGoal.TextProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<p
				data-slot="spend-goal-hint"
				{...rest}
				mix={mergeMix(
					[raw({ margin: "0", fontSize: "0.8125rem", color: "var(--ui-neutral-fg-muted)" })],
					mix,
				)}
			/>
		);
	};
};
