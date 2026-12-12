/**
 * Live preview for PermissionMatrix: a representative composition with caller-supplied content.
 *
 * @author [Sergio Xalambrí](https://sergiodxa.com)
 * @copyright Sergio Xalambrí 2026
 */

import { PermissionMatrix } from "@sdxc/ui/app/permission-matrix";

/** A composition the reader can copy. */
const CODE = `<form method="post">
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
                    <PermissionMatrix.Cell><PermissionMatrix.Check name="granted" value="editor:read" rowHeaderId="matrix-read" columnHeaderId="matrix-editor" defaultChecked /></PermissionMatrix.Cell>
                    <PermissionMatrix.Cell><PermissionMatrix.Check name="granted" value="reader:read" rowHeaderId="matrix-read" columnHeaderId="matrix-reader" defaultChecked disabled /></PermissionMatrix.Cell>
                </PermissionMatrix.Row>
                <PermissionMatrix.Row>
                    <PermissionMatrix.RowHeader id="matrix-edit">Edit</PermissionMatrix.RowHeader>
                    <PermissionMatrix.Cell><PermissionMatrix.Check name="granted" value="editor:edit" rowHeaderId="matrix-edit" columnHeaderId="matrix-editor" /></PermissionMatrix.Cell>
                    <PermissionMatrix.Cell>Not available</PermissionMatrix.Cell>
                </PermissionMatrix.Row>
            </PermissionMatrix.Body>
        </PermissionMatrix>
    </PermissionMatrix.Scroll>
</form>`;

/** The source and live markup for the component page. */
export default {
	code: CODE,
	render: () => (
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
	),
};
