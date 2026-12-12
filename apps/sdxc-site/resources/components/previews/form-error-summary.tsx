/**
 * Live preview for FormErrorSummary: a representative composition with caller-supplied content.
 *
 * @author [Sergio Xalambrí](https://sergiodxa.com)
 * @copyright Sergio Xalambrí 2026
 */

import { FormErrorSummary } from "@sdxc/ui/form-error-summary";

/** A composition the reader can copy. */
const CODE = `<form method="post">
    <FormErrorSummary aria-labelledby="errors-heading">
        <FormErrorSummary.Title id="errors-heading" level={2}>Check the form</FormErrorSummary.Title>
        <FormErrorSummary.List>
            <FormErrorSummary.Item><FormErrorSummary.Link href="#email">Enter your email address.</FormErrorSummary.Link></FormErrorSummary.Item>
            <FormErrorSummary.Item>Review the highlighted fields.</FormErrorSummary.Item>
        </FormErrorSummary.List>
    </FormErrorSummary>
    <label htmlFor="email">Email address</label>
    <input id="email" name="email" type="email" aria-invalid="true" />
</form>`;

/** The source and live markup for the component page. */
export default {
	code: CODE,
	render: () => (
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
	),
};
