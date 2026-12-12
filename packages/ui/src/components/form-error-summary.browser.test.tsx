/**
 * Browser contracts for FormErrorSummary: native semantics, caller order and form or layout behavior.
 *
 * @author [Sergio Xalambrí](https://sergiodxa.com)
 * @copyright Sergio Xalambrí 2026
 */

import type { RenderResult } from "@remix-run/component/test";
import type {} from "@vitest/browser-playwright";

import { render } from "@remix-run/component/test";
import { afterEach, beforeEach, expect, test } from "vitest";

import { FormErrorSummary } from "./form-error-summary.js";

import "../theme.css";

let mounted: RenderResult | undefined;
let host: HTMLDivElement;

beforeEach(() => {
	mounted = render(
		<div style={{ inlineSize: "560px" }}>
			<form method="post">
				<FormErrorSummary aria-labelledby="errors-heading">
					<FormErrorSummary.Title id="errors-heading" level={2}>
						Check the form
					</FormErrorSummary.Title>
					<FormErrorSummary.List>
						<FormErrorSummary.Item>
							<FormErrorSummary.Link href="#email">Enter your email address.</FormErrorSummary.Link>
						</FormErrorSummary.Item>
						<FormErrorSummary.Item>Review the highlighted fields.</FormErrorSummary.Item>
					</FormErrorSummary.List>
				</FormErrorSummary>
				<label htmlFor="email">Email address</label>
				<input id="email" name="email" type="email" aria-invalid="true" />
			</form>
		</div>,
	);
	host = mounted.container.querySelector("div")!;
});

afterEach(() => {
	mounted?.cleanup();
	mounted = undefined;
});

test("names the error region and links to the invalid native control", () => {
	let summary = host.querySelector("section")!;
	let email = host.querySelector("input")!;
	expect(summary.tabIndex).toBe(-1);
	expect(summary.getAttribute("aria-labelledby")).toBe("errors-heading");
	expect(summary.querySelector("h2")?.id).toBe("errors-heading");
	expect(summary.querySelector("a")?.getAttribute("href")).toBe("#" + email.id);
	expect(summary.querySelectorAll("li")).toHaveLength(2);
	summary.focus();
	expect(document.activeElement).toBe(summary);
});
test("preserves the caller's issue order, including unlinked errors", () => {
	expect([...host.querySelectorAll("li")].map((item) => item.textContent)).toEqual([
		"Enter your email address.",
		"Review the highlighted fields.",
	]);
});
