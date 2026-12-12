/**
 * Browser contracts for PermissionMatrix: native semantics, caller order and form or layout behavior.
 *
 * @author [Sergio Xalambrí](https://sergiodxa.com)
 * @copyright Sergio Xalambrí 2026
 */

import type { RenderResult } from "@remix-run/component/test";
import type {} from "@vitest/browser-playwright";

import { render } from "@remix-run/component/test";
import { afterEach, beforeEach, expect, test } from "vitest";

import { PermissionMatrix } from "./permission-matrix.js";

import "../theme.css";

let mounted: RenderResult | undefined;
let host: HTMLDivElement;

beforeEach(() => {
	mounted = render(
		<div style={{ inlineSize: "560px" }}>
			<form method="post">
				<PermissionMatrix.Scroll>
					<PermissionMatrix aria-label="Role permissions">
						<PermissionMatrix.Header>
							<PermissionMatrix.Row>
								<PermissionMatrix.Corner>Permission</PermissionMatrix.Corner>
								<PermissionMatrix.Column id="matrix-editor">Editor</PermissionMatrix.Column>
								<PermissionMatrix.Column id="matrix-reader">Reader</PermissionMatrix.Column>
							</PermissionMatrix.Row>
						</PermissionMatrix.Header>
						<PermissionMatrix.Body>
							<PermissionMatrix.Row>
								<PermissionMatrix.RowHeader id="matrix-read">Read</PermissionMatrix.RowHeader>
								<PermissionMatrix.Cell>
									<PermissionMatrix.Check
										name="granted"
										value="editor:read"
										rowHeaderId="matrix-read"
										columnHeaderId="matrix-editor"
										defaultChecked
									/>
								</PermissionMatrix.Cell>
								<PermissionMatrix.Cell>
									<PermissionMatrix.Check
										name="granted"
										value="reader:read"
										rowHeaderId="matrix-read"
										columnHeaderId="matrix-reader"
										defaultChecked
										disabled
									/>
								</PermissionMatrix.Cell>
							</PermissionMatrix.Row>
							<PermissionMatrix.Row>
								<PermissionMatrix.RowHeader id="matrix-edit">Edit</PermissionMatrix.RowHeader>
								<PermissionMatrix.Cell>
									<PermissionMatrix.Check
										name="granted"
										value="editor:edit"
										rowHeaderId="matrix-edit"
										columnHeaderId="matrix-editor"
									/>
								</PermissionMatrix.Cell>
								<PermissionMatrix.Cell>Not available</PermissionMatrix.Cell>
							</PermissionMatrix.Row>
						</PermissionMatrix.Body>
					</PermissionMatrix>
				</PermissionMatrix.Scroll>
			</form>
		</div>,
	);
	host = mounted.container.querySelector("div")!;
});

afterEach(() => {
	mounted?.cleanup();
	mounted = undefined;
});

test("uses real column and row headers and names each checkbox from both axes", () => {
	expect(host.querySelector("#matrix-editor")?.getAttribute("scope")).toBe("col");
	expect(host.querySelector("#matrix-read")?.getAttribute("scope")).toBe("row");
	let input = host.querySelector<HTMLInputElement>('input[value="editor:edit"]')!;
	expect(input.getAttribute("aria-labelledby")).toBe("matrix-edit matrix-editor");
	expect(input.hasAttribute("aria-checked")).toBe(false);
});
test("submits checked editable capabilities using native form behavior", () => {
	let form = host.querySelector("form")!;
	let read = form.querySelector<HTMLInputElement>('input[value="editor:read"]')!;
	let edit = form.querySelector<HTMLInputElement>('input[value="editor:edit"]')!;
	expect(read.checked).toBe(true);
	expect(new FormData(form).getAll("granted")).toEqual(["editor:read"]);
	edit.click();
	expect(edit.checked).toBe(true);
	expect(new FormData(form).getAll("granted")).toEqual(["editor:read", "editor:edit"]);
	read.click();
	expect(new FormData(form).getAll("granted")).toEqual(["editor:edit"]);
});

test("centers checkboxes beneath their role headings", () => {
	for (let role of ["editor", "reader"]) {
		let heading = host.querySelector<HTMLElement>(`#matrix-${role}`)!;
		let input = host.querySelector<HTMLInputElement>(`input[value="${role}:read"]`)!;
		let box = input.closest("label")!.querySelector<HTMLElement>('[data-slot="box"]')!;
		let head = heading.getBoundingClientRect();
		let check = box.getBoundingClientRect();
		expect(check.x + check.width / 2).toBeCloseTo(head.x + head.width / 2, 0);
	}
});
