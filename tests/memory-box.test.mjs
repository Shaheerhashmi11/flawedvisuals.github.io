import assert from "node:assert";
import { validateLetter, originOk } from "../functions/_lib.js";

assert.equal(validateLetter({ message: "I remember Malaz", name: "", place: "Malaz", type: "memory" }).ok, true);
assert.equal(validateLetter({ message: "hi" }).ok, false);
assert.equal(validateLetter({ message: "x".repeat(1001) }).ok, false);
assert.equal(validateLetter({ message: "hello", website: "spam" }).error, "spam");
assert.equal(validateLetter({ message: "see https://a.example https://b.example https://c.example" }).ok, false);
assert.equal(validateLetter({ message: "see https://a.example" }).value.flagged, 1);
assert.equal(validateLetter({ message: "anonymous letter", type: "bogus" }).value.type, "memory");
assert.equal(validateLetter({ message: "anonymous letter" }).value.name, null);
assert.equal(originOk(new Request("https://flawedvisuals.com/api/letters", { headers: { Origin: "https://evil.example" } })), false);
assert.equal(originOk(new Request("https://flawedvisuals.com/api/letters", { headers: { Origin: "https://flawedvisuals.com" } })), true);
console.log("memory-box tests passed");
