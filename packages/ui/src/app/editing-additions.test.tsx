import { renderToString } from "@remix-run/component/server";
import { expect, test } from "vitest";

import { BulkEdit } from "./bulk-edit.js";
import { LocalizedFields } from "./localized-fields.js";

test("bulk editing submits an explicit opt-in alongside caller-owned values", async () => {
 let html = String(await renderToString(
  <form method="post">
   <BulkEdit>
    <BulkEdit.Field>
     <BulkEdit.Legend>Title</BulkEdit.Legend>
     <BulkEdit.Apply><BulkEdit.Check name="apply" value="title" />Apply title</BulkEdit.Apply>
     <BulkEdit.Value><input aria-label="New title" name="title" /></BulkEdit.Value>
    </BulkEdit.Field>
   </BulkEdit>
  </form>,
 ));
 expect(html).toContain("<fieldset");
 expect(html).toContain('type="checkbox"');
 expect(html).toContain('name="apply"');
 expect(html).toContain('name="title"');
});

test("localized fields preserve language, direction and native control names", async () => {
 let html = String(await renderToString(
  <LocalizedFields>
   <LocalizedFields.Group lang="ar" dir="rtl">
    <LocalizedFields.Legend>Arabic</LocalizedFields.Legend>
    <LocalizedFields.Fields><input aria-label="Title" name="title.ar" /></LocalizedFields.Fields>
   </LocalizedFields.Group>
  </LocalizedFields>,
 ));
 expect(html).toContain('lang="ar"');
 expect(html).toContain('dir="rtl"');
 expect(html).toContain('name="title.ar"');
});
