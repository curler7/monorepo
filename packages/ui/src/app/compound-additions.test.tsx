/**
 * Server rendering contracts for compound form, transfer, review and permission surfaces.
 *
 * @author [Sergio Xalambrí](https://sergiodxa.com)
 * @copyright Sergio Xalambrí 2026
 */

import { renderToString } from "@remix-run/component/server";
import { expect, test } from "vitest";

import { FormErrorSummary } from "../components/form-error-summary.js";

import { FieldChanges } from "./field-changes.js";
import { PermissionMatrix } from "./permission-matrix.js";
import { TransferList } from "./transfer-list.js";
import { UploadQueue } from "./upload-queue.js";

test("FormErrorSummary renders its native contract on the server", async () => {
	let html = String(
		await renderToString(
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
			</form>,
		),
	);
	expect(html).toContain('aria-labelledby="errors-heading"');
	expect(html).toContain('href="#email"');
	expect(html).toContain('tabindex="-1"');
});

test("UploadQueue renders its native contract on the server", async () => {
	let html = String(
		await renderToString(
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
			</UploadQueue>,
		),
	);
	expect(html).toContain("<progress");
	expect(html).toContain('value="512"');
	expect(html).toContain('aria-labelledby="image-name"');
});

test("FieldChanges renders its native contract on the server", async () => {
	let html = String(
		await renderToString(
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
			</FieldChanges>,
		),
	);
	expect(html).toContain('data-slot="field-changes-before"');
	expect(html.indexOf("Oak chair")).toBeLessThan(html.indexOf("Solid oak chair"));
	expect(html).toContain('aria-labelledby="price-field"');
});

test("PermissionMatrix renders its native contract on the server", async () => {
	let html = String(
		await renderToString(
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
			</form>,
		),
	);
	expect(html).toContain('scope="row"');
	expect(html).toContain('scope="col"');
	expect(html).toContain('aria-labelledby="matrix-edit matrix-editor"');
	expect(html).not.toContain("aria-checked=");
});

test("TransferList renders its native contract on the server", async () => {
	let html = String(
		await renderToString(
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
			</form>,
		),
	);
	expect(html).toMatch(/<select[^>]*multiple/);
	expect(html).toContain('name="available"');
	expect(html).toContain('value="add"');
	expect(html).toContain('type="submit"');
});
