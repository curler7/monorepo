/**
 * Browser contracts for UploadQueue: native semantics, caller order and form or layout behavior.
 *
 * @author [Sergio Xalambrí](https://sergiodxa.com)
 * @copyright Sergio Xalambrí 2026
 */

import type { RenderResult } from "@remix-run/component/test";
import type {} from "@vitest/browser-playwright";

import { render } from "@remix-run/component/test";
import { afterEach, beforeEach, expect, test } from "vitest";

import { UploadQueue } from "./upload-queue.js";

import "../theme.css";

let mounted: RenderResult | undefined;
let host: HTMLDivElement;

beforeEach(() => {
	mounted = render(
		<div style={{ inlineSize: "560px" }}>
			<UploadQueue aria-label="File transfers">
				<UploadQueue.Item>
					<UploadQueue.Header>
						<UploadQueue.Name id="brochure-name">brochure.pdf</UploadQueue.Name>
						<UploadQueue.Meta>2 MB</UploadQueue.Meta>
					</UploadQueue.Header>
					<UploadQueue.Status>Uploading</UploadQueue.Status>
					<UploadQueue.Progress aria-labelledby="brochure-name" value={512} max={2048} />
					<UploadQueue.Actions>
						<button type="button">Cancel</button>
					</UploadQueue.Actions>
				</UploadQueue.Item>
				<UploadQueue.Item>
					<UploadQueue.Header>
						<UploadQueue.Name id="image-name">image.png</UploadQueue.Name>
					</UploadQueue.Header>
					<UploadQueue.Status>Preparing</UploadQueue.Status>
					<UploadQueue.Progress aria-labelledby="image-name" />
				</UploadQueue.Item>
				<UploadQueue.Item>
					<UploadQueue.Status>Failed</UploadQueue.Status>
					<UploadQueue.Header>
						<UploadQueue.Name>archive.zip</UploadQueue.Name>
					</UploadQueue.Header>
					<UploadQueue.Actions>
						<button type="button">Retry</button>
					</UploadQueue.Actions>
				</UploadQueue.Item>
			</UploadQueue>
		</div>,
	);
	host = mounted.container.querySelector("div")!;
});

afterEach(() => {
	mounted?.cleanup();
	mounted = undefined;
});

test("renders both determinate and indeterminate native progress", () => {
	let [known, unknown] = [...host.querySelectorAll("progress")];
	expect(known!.value).toBe(512);
	expect(known!.max).toBe(2048);
	expect(known!.position).toBe(0.25);
	expect(known!.getAttribute("aria-labelledby")).toBe("brochure-name");
	expect(unknown!.matches(":indeterminate")).toBe(true);
});
test("permits alternate part order and a failed transfer without progress", () => {
	let failed = host.querySelectorAll("li")[2]!;
	expect(failed.firstElementChild?.getAttribute("data-slot")).toBe("upload-queue-status");
	expect(failed.querySelector("progress")).toBeNull();
	expect(failed.querySelector("button")?.textContent).toBe("Retry");
});
test("wraps transfer identity within a narrow container", () => {
	let list = host.querySelector("ul")!;
	let name = list.querySelector<HTMLElement>('[data-slot="upload-queue-name"]')!;
	name.textContent = "a".repeat(100) + ".pdf";
	host.style.inlineSize = "180px";
	expect(list.scrollWidth).toBeLessThanOrEqual(list.clientWidth + 1);
});
