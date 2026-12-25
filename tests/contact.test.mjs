import { test } from "node:test";
import assert from "node:assert/strict";
import {
  validateContactInput,
  sanitizeHeaderName,
  sanitizeSubject,
  deliverContactMessage,
} from "../lib/contact.ts";

const valid = {
  name: "Test Visitor",
  email: "visitor@example.com",
  subject: "Project inquiry",
  message: "Hello, I would like to discuss a project with you.",
};

test("accepts a valid submission", () => {
  const result = validateContactInput(valid);
  assert.equal(result.ok, true);
  assert.equal(result.value.email, valid.email);
});

test("rejects invalid email, short message and missing name", () => {
  assert.equal(validateContactInput({ ...valid, email: "nope" }).ok, false);
  assert.equal(validateContactInput({ ...valid, message: "hi" }).ok, false);
  assert.equal(validateContactInput({ ...valid, name: "" }).ok, false);
  assert.equal(validateContactInput(null).ok, false);
  assert.equal(validateContactInput("string").ok, false);
});

test("rejects overlong fields", () => {
  assert.equal(validateContactInput({ ...valid, name: "x".repeat(101) }).ok, false);
  assert.equal(validateContactInput({ ...valid, subject: "x".repeat(151) }).ok, false);
  assert.equal(validateContactInput({ ...valid, message: "x".repeat(5001) }).ok, false);
});

test("honeypot submission is rejected", () => {
  const result = validateContactInput({ ...valid, website: "https://spam.example" });
  assert.equal(result.ok, false);
});

test("header name sanitization strips CR/LF and quotes", () => {
  assert.equal(sanitizeHeaderName('Evil"\r\nBcc: a@b.c'), "Evil Bcc: a@b.c");
  assert.equal(sanitizeSubject("Hi\r\nInjected: 1"), "Hi Injected: 1");
});

test("delivery succeeds when only the save succeeds", async () => {
  const result = await deliverContactMessage(valid, {
    save: async () => {},
    sendEmail: async () => {
      throw new Error("smtp down");
    },
  });
  assert.deepEqual(result, { success: true, saved: true, emailed: false });
});

test("delivery succeeds when only the email succeeds", async () => {
  const result = await deliverContactMessage(valid, {
    save: async () => {
      throw new Error("db down");
    },
    sendEmail: async () => {},
  });
  assert.deepEqual(result, { success: true, saved: false, emailed: true });
});

test("delivery fails when both save and email fail", async () => {
  const result = await deliverContactMessage(valid, {
    save: async () => {
      throw new Error("db down");
    },
    sendEmail: async () => {
      throw new Error("smtp down");
    },
  });
  assert.deepEqual(result, { success: false, saved: false, emailed: false });
});
