import { renderToString } from "@remix-run/component/server";
import { expect, test } from "vitest";

import { ActiveFilters } from "./active-filters.js";
import { ProductConfigurator } from "./product-configurator.js";

test("configuration preserves native form controls and caller content", async () => {
 let html = String(await renderToString(<form method="post"><ProductConfigurator><ProductConfigurator.Group><ProductConfigurator.Legend>Material</ProductConfigurator.Legend><ProductConfigurator.Options><label><input type="radio" name="material" value="oak" />Oak</label></ProductConfigurator.Options></ProductConfigurator.Group><ProductConfigurator.Actions><button type="submit">Add</button></ProductConfigurator.Actions></ProductConfigurator></form>));
 expect(html).toContain("<fieldset");
 expect(html).toContain("<legend");
 expect(html).toContain('name="material"');
 expect(html).toContain('type="submit"');
});

test("filters preserve links and native submitters", async () => {
 let html = String(await renderToString(<form method="get"><ActiveFilters><ActiveFilters.List><ActiveFilters.Item><ActiveFilters.Label>Oak</ActiveFilters.Label><ActiveFilters.Link href="?size=m">Remove oak</ActiveFilters.Link></ActiveFilters.Item><ActiveFilters.Item><ActiveFilters.Remove name="remove" value="size">Remove size</ActiveFilters.Remove></ActiveFilters.Item></ActiveFilters.List><ActiveFilters.Clear href="?">Clear all</ActiveFilters.Clear></ActiveFilters></form>));
 expect(html).toContain('href="?size=m"');
 expect(html).toContain('name="remove"');
 expect(html).toContain('type="submit"');
});
