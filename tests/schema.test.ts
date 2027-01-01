import { describe, expect, it } from "vitest";
import { projectFrontmatterSchema } from "@/lib/schema";
import { contactFormSchema } from "@/lib/contact-schema";

const validProject = {
  slug: "example-project",
  title: "Example Project",
  category: "data-analytics",
  summary: "A short summary of the project that is long enough to pass.",
  thumbnail: { src: "/projects/example/thumbnail.jpg", alt: "Example thumbnail" },
  technologies: ["Python", "SQL"],
  status: "completed",
  completedOn: "2025-01-15",
  featured: false,
  isPlaceholder: true,
};

describe("projectFrontmatterSchema", () => {
  it("accepts a valid project", () => {
    expect(projectFrontmatterSchema.safeParse(validProject).success).toBe(true);
  });

  it("rejects completed projects without completedOn", () => {
    const result = projectFrontmatterSchema.safeParse({
      ...validProject,
      completedOn: undefined,
    });
    expect(result.success).toBe(false);
  });

  it("rejects unknown fields", () => {
    const result = projectFrontmatterSchema.safeParse({
      ...validProject,
      unknownField: true,
    });
    expect(result.success).toBe(false);
  });

  it("rejects non-https links", () => {
    const result = projectFrontmatterSchema.safeParse({
      ...validProject,
      links: { github: "http://github.com/example/repo" },
    });
    expect(result.success).toBe(false);
  });

  it("rejects summaries longer than 200 characters", () => {
    const result = projectFrontmatterSchema.safeParse({
      ...validProject,
      summary: "x".repeat(201),
    });
    expect(result.success).toBe(false);
  });

  it("rejects placeholder thumbnail alt text", () => {
    const result = projectFrontmatterSchema.safeParse({
      ...validProject,
      thumbnail: { src: "/x.jpg", alt: "[PLACEHOLDER: alt]" },
    });
    expect(result.success).toBe(false);
  });
});

describe("contactFormSchema", () => {
  const valid = {
    name: "Jane Doe",
    email: "jane@example.com",
    subject: "Project question",
    message: "Hello, I would like to talk about a data project.",
    consent: "on",
  };

  it("accepts a valid message and trims values", () => {
    const result = contactFormSchema.safeParse({
      ...valid,
      name: "  Jane Doe  ",
    });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.name).toBe("Jane Doe");
  });

  it("rejects a message that is too short", () => {
    expect(
      contactFormSchema.safeParse({ ...valid, message: "short" }).success,
    ).toBe(false);
  });

  it("requires consent", () => {
    expect(
      contactFormSchema.safeParse({ ...valid, consent: "" }).success,
    ).toBe(false);
  });

  it("rejects an invalid email address", () => {
    expect(
      contactFormSchema.safeParse({ ...valid, email: "not-an-email" }).success,
    ).toBe(false);
  });

  it("strips control characters", () => {
    const result = contactFormSchema.safeParse({
      ...valid,
      subject: "Hello\u0000 world",
    });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.subject).toBe("Hello world");
  });
});
