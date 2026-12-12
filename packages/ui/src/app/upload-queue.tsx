/**
 * A list of file transfers with independent status, byte progress and actions.
 * Each item is supplied by the caller, so uploads and downloads share the layout.
 *
 * @author [Sergio Xalambrí](https://sergiodxa.com)
 * @copyright Sergio Xalambrí 2026
 */

import type { Handle, Props as TagProps } from "@remix-run/component";

import { mergeMix, raw } from "@sdxc/u/general";

import { ProgressBar } from "../components/progress-bar.js";

/** Props for {@link UploadQueue} and its parts. */
export namespace UploadQueue {
	/** Native `<ul>` attributes and the mix passthrough. */
	export interface Props extends TagProps<"ul"> {}
	/** Native `<li>` attributes and the mix passthrough. */
	export interface ItemProps extends TagProps<"li"> {}
	/** Native `<div>` attributes and the mix passthrough. */
	export interface HeaderProps extends TagProps<"div"> {}
	/** Native `<span>` attributes and the mix passthrough. */
	export interface NameProps extends TagProps<"span"> {}
	/** Native `<div>` attributes and the mix passthrough. */
	export interface MetaProps extends TagProps<"div"> {}
	/** Native `<span>` attributes and the mix passthrough. */
	export interface StatusProps extends TagProps<"span"> {}
	/** Native progress, named by the file or a caller-supplied label. */
	export interface ProgressProps extends ProgressBar.IndicatorProps {}
	/** Native `<div>` attributes and the mix passthrough. */
	export interface ActionsProps extends TagProps<"div"> {}
}

/**
 * A list of transfers in caller-supplied order.
 * @example
 * <UploadQueue aria-label="Uploads">
 *     <UploadQueue.Item>
 *         <UploadQueue.Header><UploadQueue.Name id="file">brochure.pdf</UploadQueue.Name></UploadQueue.Header>
 *         <UploadQueue.Status>Uploading</UploadQueue.Status>
 *         <UploadQueue.Progress aria-labelledby="file" value={512} max={1024} />
 *         <UploadQueue.Actions><button type="button">Cancel</button></UploadQueue.Actions>
 *     </UploadQueue.Item>
 * </UploadQueue>
 */
export function UploadQueue(handle: Handle<UploadQueue.Props>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<ul
				{...rest}
				data-slot="upload-queue"
				mix={mergeMix(
					[
						raw({
							display: "grid",
							gap: "var(--ui-upload-queue-gap, 0.625rem)",
							margin: "0",
							padding: "0",
							"& > li::marker": { content: '""' },
							minInlineSize: "0",
						}),
					],
					mix,
				)}
			/>
		);
	};
}

/**
 * A single transfer with flexible content, progress and controls.
 */
UploadQueue.Item = function UploadQueueItem(handle: Handle<UploadQueue.ItemProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<li
				{...rest}
				data-slot="upload-queue-item"
				mix={mergeMix(
					[
						raw({
							display: "grid",
							gap: "0.5rem",
							minInlineSize: "0",
							padding: "var(--ui-upload-queue-item-padding, 0.75rem)",
							border: "1px solid var(--ui-neutral-border)",
							borderRadius: "var(--ui-radius-md, 0.5rem)",
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/**
 * File identity and metadata wrap as the available space narrows.
 */
UploadQueue.Header = function UploadQueueHeader(handle: Handle<UploadQueue.HeaderProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="upload-queue-header"
				mix={mergeMix(
					[
						raw({
							display: "flex",
							flexWrap: "wrap",
							alignItems: "baseline",
							justifyContent: "space-between",
							gap: "0.375rem",
							minInlineSize: "0",
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/**
 * Long and unbroken names wrap instead of widening the queue.
 */
UploadQueue.Name = function UploadQueueName(handle: Handle<UploadQueue.NameProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<span
				{...rest}
				data-slot="upload-queue-name"
				mix={mergeMix(
					[
						raw({
							fontWeight: "600",
							overflowWrap: "anywhere",
							color: "var(--ui-neutral-fg-emphasis)",
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/**
 * Optional media type, byte count or destination.
 */
UploadQueue.Meta = function UploadQueueMeta(handle: Handle<UploadQueue.MetaProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="upload-queue-meta"
				mix={mergeMix(
					[
						raw({
							display: "flex",
							flexWrap: "wrap",
							gap: "0.375rem",
							fontSize: "0.875rem",
							color: "var(--ui-neutral-fg-muted)",
							overflowWrap: "anywhere",
						}),
					],
					mix,
				)}
			/>
		);
	};
};

/**
 * Visible status copy from the transfer owner; opt into live announcements on meaningful changes.
 */
UploadQueue.Status = function UploadQueueStatus(handle: Handle<UploadQueue.StatusProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<span
				{...rest}
				data-slot="upload-queue-status"
				mix={mergeMix([raw({ fontSize: "0.875rem", overflowWrap: "anywhere" })], mix)}
			/>
		);
	};
};

/**
 * The transfer's native byte progress; omit value while its completion is unknown.
 */
UploadQueue.Progress = function UploadQueueProgress(handle: Handle<UploadQueue.ProgressProps>) {
	return () => {
		return <ProgressBar.Indicator {...handle.props} data-slot="upload-queue-progress" />;
	};
};

/**
 * Controls remain reachable in the order in which the caller writes them.
 */
UploadQueue.Actions = function UploadQueueActions(handle: Handle<UploadQueue.ActionsProps>) {
	return () => {
		let { mix, ...rest } = handle.props;
		return (
			<div
				{...rest}
				data-slot="upload-queue-actions"
				mix={mergeMix(
					[raw({ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.5rem" })],
					mix,
				)}
			/>
		);
	};
};
