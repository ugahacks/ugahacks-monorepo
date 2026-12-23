import assert from "node:assert/strict";
import test from "node:test";
import { ESLint } from "eslint";
import ts from "typescript";
import config from "@ugahacks/eslint-config";

for (const [preset, resolution] of [
  ["next", ts.ModuleResolutionKind.Bundler],
  ["node", ts.ModuleResolutionKind.NodeNext],
]) {
  test(`TypeScript resolves the shared ${preset} preset`, () => {
    const result = ts.parseJsonConfigFileContent(
      { extends: `@ugahacks/typescript-config/${preset}.json`, files: ["example.ts"] },
      ts.sys,
      ts.sys.getCurrentDirectory(),
    );
    assert.deepEqual(result.errors, []);
    assert.equal(result.options.strict, true);
    assert.equal(result.options.moduleResolution, resolution);
  });
}

test("shared ESLint configuration parses TSX and reports unused bindings", async () => {
  const eslint = new ESLint({ overrideConfigFile: true, overrideConfig: config });
  const [result] = await eslint.lintText("const unused: string = 'MyByte';", {
    filePath: "example.tsx",
  });
  assert.deepEqual(
    result.messages.map((message) => message.ruleId),
    ["@typescript-eslint/no-unused-vars"],
  );
});
