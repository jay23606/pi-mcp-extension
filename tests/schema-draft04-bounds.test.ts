import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { Compile } from "typebox/compile";
import { convertJsonSchemaToTypebox } from "../src/schema-convert.js";

type SchemaJson = Record<string, unknown>;

describe("Draft-04 boolean exclusive bounds", () => {
  it("translates boolean exclusiveMinimum with a paired minimum into a numeric exclusive bound", () => {
    const converted = convertJsonSchemaToTypebox({
      type: "number",
      minimum: 0,
      exclusiveMinimum: true,
    }) as SchemaJson;
    assert.equal(converted["exclusiveMinimum"], 0);
    assert.equal(Object.hasOwn(converted, "minimum"), false);
  });

  it("rejects the boundary value during local validation and accepts values above it", () => {
    const converted = convertJsonSchemaToTypebox({
      type: "number",
      minimum: 0,
      exclusiveMinimum: true,
    });
    const validator = Compile(converted);
    assert.equal(validator.Check(0), false);
    assert.equal(validator.Check(0.5), true);
  });

  it("translates boolean exclusiveMaximum with a paired maximum into a numeric exclusive bound", () => {
    const converted = convertJsonSchemaToTypebox({
      type: "number",
      maximum: 10,
      exclusiveMaximum: true,
    }) as SchemaJson;
    assert.equal(converted["exclusiveMaximum"], 10);
    assert.equal(Object.hasOwn(converted, "maximum"), false);
    assert.equal(Compile(converted).Check(10), false);
  });
});
