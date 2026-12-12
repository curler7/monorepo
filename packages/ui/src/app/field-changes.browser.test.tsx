/**
 * Browser contracts for FieldChanges: native semantics, caller order and form or layout behavior.
 *
 * @author [Sergio Xalambrí](https://sergiodxa.com)
 * @copyright Sergio Xalambrí 2026
 */

import type { RenderResult } from "@remix-run/component/test";
import type {} from "@vitest/browser-playwright";

import { render } from "@remix-run/component/test";
import { afterEach, beforeEach, expect, test } from "vitest";

import { FieldChanges } from "./field-changes.js";

import "../theme.css";

let mounted: RenderResult | undefined;
let host: HTMLDivElement;

beforeEach(() => {
	mounted = render(
		<div style={{ inlineSize: "560px" }}>
			<FieldChanges>
				<FieldChanges.Item aria-labelledby="title-field">
					<FieldChanges.Field id="title-field" level={2}>
						Product title
					</FieldChanges.Field>
					<FieldChanges.Values>
						<FieldChanges.Before>
							<FieldChanges.Label>Previous</FieldChanges.Label>
							<FieldChanges.Value>Oak chair</FieldChanges.Value>
						</FieldChanges.Before>
						<FieldChanges.After>
							<FieldChanges.Label>Proposed</FieldChanges.Label>
							<FieldChanges.Value>Solid oak chair</FieldChanges.Value>
						</FieldChanges.After>
					</FieldChanges.Values>
				</FieldChanges.Item>
				<FieldChanges.Item aria-labelledby="price-field">
					<FieldChanges.Field id="price-field" level={2}>
						Price
					</FieldChanges.Field>
					<FieldChanges.Values>
						<FieldChanges.After>
							<FieldChanges.Label>Proposed</FieldChanges.Label>
							<FieldChanges.Value>€120</FieldChanges.Value>
						</FieldChanges.After>
						<FieldChanges.Before>
							<FieldChanges.Label>Previous</FieldChanges.Label>
							<FieldChanges.Value>€110</FieldChanges.Value>
						</FieldChanges.Before>
					</FieldChanges.Values>
					<button type="button">Review change</button>
				</FieldChanges.Item>
			</FieldChanges>
		</div>,
	);
	host = mounted.container.querySelector("div")!;
});

afterEach(() => {
	mounted?.cleanup();
	mounted = undefined;
});

test("keeps before and after in the written order and accepts actions", () => {
	let groups = host.querySelectorAll('[data-slot="field-changes-values"]');
	expect(groups[0]?.firstElementChild?.getAttribute("data-slot")).toBe("field-changes-before");
	expect(groups[1]?.firstElementChild?.getAttribute("data-slot")).toBe("field-changes-after");
	expect(host.querySelector("button")?.textContent).toBe("Review change");
	expect(host.querySelector("h2")?.textContent).toBe("Product title");
});
test("lays values alongside each other then stacks them without reordering", () => {
	let group = host.querySelector<HTMLElement>('[data-slot="field-changes-values"]')!;
	let [before, after] = [...group.children];
	host.style.inlineSize = "560px";
	expect(before!.getBoundingClientRect().top).toBeCloseTo(after!.getBoundingClientRect().top, 0);
	host.style.inlineSize = "200px";
	expect(before!.getBoundingClientRect().bottom).toBeLessThanOrEqual(
		after!.getBoundingClientRect().top,
	);
	expect(group.scrollWidth).toBeLessThanOrEqual(group.clientWidth + 1);
});
