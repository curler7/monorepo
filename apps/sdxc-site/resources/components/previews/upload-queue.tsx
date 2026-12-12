/**
 * Live preview for UploadQueue: a representative composition with caller-supplied content.
 *
 * @author [Sergio Xalambrí](https://sergiodxa.com)
 * @copyright Sergio Xalambrí 2026
 */

import { UploadQueue } from "@sdxc/ui/app/upload-queue";
import { Button } from "@sdxc/ui/button";

/** A composition the reader can copy. */
const CODE = `<UploadQueue aria-label="File transfers">
    <UploadQueue.Item>
        <UploadQueue.Header>
            <UploadQueue.Name id="brochure-name">brochure.pdf</UploadQueue.Name>
            <UploadQueue.Meta>2 MB</UploadQueue.Meta>
        </UploadQueue.Header>
        <UploadQueue.Status>Uploading</UploadQueue.Status>
        <UploadQueue.Progress aria-labelledby="brochure-name" value={512} max={2048} />
        <UploadQueue.Actions><Button type="button" variant="outline" size="sm">Cancel</Button></UploadQueue.Actions>
    </UploadQueue.Item>
    <UploadQueue.Item>
        <UploadQueue.Header><UploadQueue.Name id="image-name">image.png</UploadQueue.Name></UploadQueue.Header>
        <UploadQueue.Status>Preparing</UploadQueue.Status>
        <UploadQueue.Progress aria-labelledby="image-name" />
    </UploadQueue.Item>
    <UploadQueue.Item>
        <UploadQueue.Status>Failed</UploadQueue.Status>
        <UploadQueue.Header><UploadQueue.Name>archive.zip</UploadQueue.Name></UploadQueue.Header>
        <UploadQueue.Actions><Button type="button" variant="outline" size="sm">Retry</Button></UploadQueue.Actions>
    </UploadQueue.Item>
</UploadQueue>`;

/** The source and live markup for the component page. */
export default {
	code: CODE,
	render: () => (
		<UploadQueue aria-label="File transfers">
			<UploadQueue.Item>
				<UploadQueue.Header>
					<UploadQueue.Name id="brochure-name">brochure.pdf</UploadQueue.Name>
					<UploadQueue.Meta>2 MB</UploadQueue.Meta>
				</UploadQueue.Header>
				<UploadQueue.Status>Uploading</UploadQueue.Status>
				<UploadQueue.Progress aria-labelledby="brochure-name" value={512} max={2048} />
				<UploadQueue.Actions>
					<Button type="button" variant="outline" disabled size="sm">
						Cancel
					</Button>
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
					<Button type="button" variant="outline" disabled size="sm">
						Retry
					</Button>
				</UploadQueue.Actions>
			</UploadQueue.Item>
		</UploadQueue>
	),
};
