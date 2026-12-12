/**
 * Live preview for TransferList: a representative composition with caller-supplied content.
 *
 * @author [Sergio Xalambrí](https://sergiodxa.com)
 * @copyright Sergio Xalambrí 2026
 */

import { TransferList } from "@sdxc/ui/app/transfer-list";

/** A composition the reader can copy. */
const CODE = `<form method="post">
    <TransferList>
        <TransferList.Pane>
            <TransferList.Legend id="available-languages">Available</TransferList.Legend>
            <TransferList.List name="available" aria-labelledby="available-languages">
                <TransferList.Option value="de" selected>German</TransferList.Option>
                <TransferList.Option value="es" selected>Spanish</TransferList.Option>
                <TransferList.Option value="fr" disabled>French</TransferList.Option>
            </TransferList.List>
        </TransferList.Pane>
        <TransferList.Actions>
            <TransferList.Move name="intent" value="add">Assign</TransferList.Move>
            <TransferList.Move name="intent" value="remove" variant="outline">Remove</TransferList.Move>
        </TransferList.Actions>
        <TransferList.Pane>
            <TransferList.Legend id="assigned-languages">Assigned</TransferList.Legend>
            <TransferList.List name="assigned" aria-labelledby="assigned-languages">
                <TransferList.Option value="en">English</TransferList.Option>
            </TransferList.List>
        </TransferList.Pane>
    </TransferList>
</form>`;

/** The source and live markup for the component page. */
export default {
	code: CODE,
	render: () => (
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
					<TransferList.Move type="button" disabled name="intent" value="add">
						Assign
					</TransferList.Move>
					<TransferList.Move type="button" disabled name="intent" value="remove" variant="outline">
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
	),
};
