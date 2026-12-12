/**
 * Browser contracts for TransferList: native semantics, caller order and form or layout behavior.
 *
 * @author [Sergio Xalambrí](https://sergiodxa.com)
 * @copyright Sergio Xalambrí 2026
 */

import type { RenderResult } from "@remix-run/component/test";
import type {} from "@vitest/browser-playwright";

import { render } from "@remix-run/component/test";
import { afterEach, beforeEach, expect, test } from "vitest";

import { TransferList } from "./transfer-list.js";

import "../theme.css";

let mounted: RenderResult | undefined;
let host: HTMLDivElement;

beforeEach(() => {
	mounted = render(
		<div style={{ inlineSize: "560px" }}>
			<form method="post">
				<TransferList>
					<TransferList.Pane>
						<TransferList.Legend id="available-languages">Available</TransferList.Legend>
						<TransferList.List name="available" aria-labelledby="available-languages">
							<TransferList.Option value="de" selected>
								German
							</TransferList.Option>
							<TransferList.Option value="es" selected>
								Spanish
							</TransferList.Option>
							<TransferList.Option value="fr" disabled>
								French
							</TransferList.Option>
						</TransferList.List>
					</TransferList.Pane>
					<TransferList.Actions>
						<TransferList.Move name="intent" value="add">
							Assign
						</TransferList.Move>
						<TransferList.Move name="intent" value="remove" variant="outline">
							Remove
						</TransferList.Move>
					</TransferList.Actions>
					<TransferList.Pane>
						<TransferList.Legend id="assigned-languages">Assigned</TransferList.Legend>
						<TransferList.List name="assigned" aria-labelledby="assigned-languages">
							<TransferList.Option value="en">English</TransferList.Option>
						</TransferList.List>
					</TransferList.Pane>
				</TransferList>
			</form>
		</div>,
	);
	host = mounted.container.querySelector("div")!;
});

afterEach(() => {
	mounted?.cleanup();
	mounted = undefined;
});

test("submits multiple selected values and only the clicked move intent", () => {
	let form = host.querySelector("form")!;
	let [available, assigned] = [...form.querySelectorAll("select")];
	let add = form.querySelector<HTMLButtonElement>('button[value="add"]')!;
	expect(available!.multiple).toBe(true);
	expect(assigned!.multiple).toBe(true);
	expect(available!.getAttribute("aria-labelledby")).toBe("available-languages");
	let data = new FormData(form, add);
	expect(data.getAll("available")).toEqual(["de", "es"]);
	expect(data.getAll("assigned")).toEqual([]);
	expect(data.getAll("intent")).toEqual(["add"]);
	expect(available!.querySelector<HTMLOptionElement>('option[value="fr"]')?.disabled).toBe(true);
});
test("fits a narrow host without changing the direction controls' DOM order", () => {
	let root = host.querySelector<HTMLElement>('[data-slot="transfer-list"]')!;
	let [available, actions, assigned] = [...root.children];
	host.style.inlineSize = "350px";
	expect(available!.getBoundingClientRect().bottom).toBeLessThanOrEqual(
		actions!.getBoundingClientRect().top,
	);
	expect(actions!.getBoundingClientRect().bottom).toBeLessThanOrEqual(
		assigned!.getBoundingClientRect().top,
	);
	expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth + 1);
});
