import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("frontend operator bar is bound to explicit operator roles", async () => {
  const [config, auth, edgeAuth, bar] = await Promise.all([
    read("lib/auth-config.ts"),
    read("lib/auth.ts"),
    read("lib/auth-edge.ts"),
    read("components/FrontendAdminBar.tsx"),
  ]);

  for (const role of ["admin", "staff", "business_admin", "tenant_admin"]) {
    assert.match(config, new RegExp(`"${role}"`));
  }
  assert.match(auth, /OPERATOR_ROLES\.includes\(payload\.role\)/);
  assert.match(edgeAuth, /OPERATOR_ROLES\.includes\(payload\.role\)/);
  assert.match(bar, /OPERATOR_ROLES\.includes\(session\.role\)/);
  assert.doesNotMatch(bar, /<span className="text-white\/50">admin<\/span>/);
});
