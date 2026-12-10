import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact-schema";

const valid = { name: "Asha", email: "asha@example.com", subject: "Hello", message: "I would like to talk about a project." };

describe("contact form rules", () => {
  it("accepts a complete message and trims it", () => {
    expect(contactSchema.parse({ ...valid, name: "  Asha " }).name).toBe("Asha");
  });
  it("rejects an invalid email", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });
  it("rejects empty name, subject or message", () => {
    expect(contactSchema.safeParse({ ...valid, name: " " }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, subject: "" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, message: "" }).success).toBe(false);
  });
  it("rejects a message over 2000 characters", () => {
    expect(contactSchema.safeParse({ ...valid, message: "a".repeat(2001) }).success).toBe(false);
  });
});
