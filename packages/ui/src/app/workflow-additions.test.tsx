import { renderToString } from "@remix-run/component/server";
import { expect, test } from "vitest";
import { ImportMapping } from "./import-mapping.js";
import { ConflictResolution } from "./conflict-resolution.js";
import { SessionList } from "./session-list.js";

test("mapping preserves native form controls", async () => {
 let html = String(await renderToString(<form><ImportMapping><ImportMapping.Row><ImportMapping.Legend>SKU</ImportMapping.Legend><ImportMapping.Label htmlFor="target">Target</ImportMapping.Label><ImportMapping.Target id="target" name="sku"><ImportMapping.Option value="code">Code</ImportMapping.Option></ImportMapping.Target></ImportMapping.Row></ImportMapping></form>));
 expect(html).toContain("<fieldset");
 expect(html).toContain('name="sku"');
 expect(html).toContain('value="code"');
});
test("conflict choices preserve native radio grouping", async () => {
 let html = String(await renderToString(<ConflictResolution><ConflictResolution.Item><ConflictResolution.Legend>Title</ConflictResolution.Legend><ConflictResolution.Choices><ConflictResolution.Choice><ConflictResolution.Radio name="title" value="local" defaultChecked /><ConflictResolution.Value>Local</ConflictResolution.Value></ConflictResolution.Choice><ConflictResolution.Choice><ConflictResolution.Radio name="title" value="remote" /><ConflictResolution.Value>Remote</ConflictResolution.Value></ConflictResolution.Choice></ConflictResolution.Choices></ConflictResolution.Item></ConflictResolution>));
 expect(html.match(/type="radio"/g)).toHaveLength(2);
 expect(html.match(/name="title"/g)).toHaveLength(2);
});
test("sessions preserve time and caller-owned submitters", async () => {
 let html = String(await renderToString(<SessionList><SessionList.Item><SessionList.Details><SessionList.Name>Firefox</SessionList.Name><SessionList.LastActive dateTime="2026-12-01">Yesterday</SessionList.LastActive></SessionList.Details><SessionList.Actions><form method="post"><button name="session" value="abc">Revoke</button></form></SessionList.Actions></SessionList.Item></SessionList>));
 expect(html).toContain("<li");
 expect(html).toContain("<time");
 expect(html).toContain('value="abc"');
});
