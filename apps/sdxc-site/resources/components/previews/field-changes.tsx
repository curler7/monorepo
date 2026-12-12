/**
 * Live preview for FieldChanges: a representative composition with caller-supplied content.
 *
 * @author [Sergio Xalambrí](https://sergiodxa.com)
 * @copyright Sergio Xalambrí 2026
 */

import { FieldChanges } from "@sdxc/ui/app/field-changes";
import { Button } from "@sdxc/ui/button";

/** A composition the reader can copy. */
const CODE = `<FieldChanges>
    <FieldChanges.Item aria-labelledby="title-field">
        <FieldChanges.Field id="title-field" level={2}>Product title</FieldChanges.Field>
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
        <FieldChanges.Field id="price-field" level={2}>Price</FieldChanges.Field>
        <FieldChanges.Values>
            <FieldChanges.After><FieldChanges.Label>Proposed</FieldChanges.Label><FieldChanges.Value>€120</FieldChanges.Value></FieldChanges.After>
            <FieldChanges.Before><FieldChanges.Label>Previous</FieldChanges.Label><FieldChanges.Value>€110</FieldChanges.Value></FieldChanges.Before>
        </FieldChanges.Values>
        <Button type="button" variant="outline" size="sm">Review change</Button>
    </FieldChanges.Item>
</FieldChanges>`;

/** The source and live markup for the component page. */
export default {
	code: CODE,
	render: () => (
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
				<Button type="button" variant="outline" disabled size="sm">
					Review change
				</Button>
			</FieldChanges.Item>
		</FieldChanges>
	),
};
