const assert = require("node:assert/strict");
const test = require("node:test");
const { validateContact } = require("../lib/contact-handler");

test("valid contact data is trimmed and normalized", () => {
  assert.deepEqual(
    validateContact({
      name: "  Dhana   G ",
      email: " Dhana@example.com ",
      message: "  Hello there.\nThanks!  ",
      website: "",
    }),
    {
      value: {
        name: "Dhana G",
        email: "dhana@example.com",
        message: "Hello there.\nThanks!",
      },
    },
  );
});

test("invalid emails and oversized messages are rejected", () => {
  assert.ok(validateContact({ name: "Dhana", email: "invalid", message: "Hello" }).error);
  assert.ok(validateContact({ name: "Dhana", email: "d@example.com", message: "x".repeat(5001) }).error);
});

test("honeypot submissions are rejected", () => {
  assert.ok(validateContact({
    name: "Dhana",
    email: "d@example.com",
    message: "Hello",
    website: "spam",
  }).error);
});
