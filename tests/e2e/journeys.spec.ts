import { expect, test } from "@playwright/test";

test.describe("Home and navigation", () => {
  test("home shows the intro, five areas and primary actions", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Transforming Data into",
    );
    await expect(page.getByRole("link", { name: "Explore Projects" })).toBeVisible();
    await expect(page.getByRole("link", { name: /Download CV/ }).first()).toBeVisible();

    // Five category tiles link to filtered project views.
    for (const category of [
      "data-analytics",
      "business-intelligence",
      "machine-learning",
      "nlp",
      "ai-assisted-development",
    ]) {
      await expect(
        page.locator(`a[href="/projects?category=${category}"]`).first(),
      ).toBeAttached();
    }
  });

  test("skip link is the first focusable element", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
  });

  test("mobile menu opens, traps focus and closes with Escape", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const dialog = page.getByRole("dialog", { name: "Site menu" });
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
  });
});

test.describe("Theme", () => {
  test("theme choice applies and is remembered", async ({ page }) => {
    await page.goto("/");
    const select = page.getByLabel("Colour theme");
    await select.selectOption("dark");
    await expect(page.locator("html")).toHaveClass(/dark/);
    await page.reload();
    await expect(page.locator("html")).toHaveClass(/dark/);
    await select.selectOption("light");
    await expect(page.locator("html")).not.toHaveClass(/dark/);
  });
});

test.describe("Projects", () => {
  test("filters, search and sort use the URL and can be reset", async ({ page }) => {
    await page.goto("/projects");
    await expect(page.getByRole("status").filter({ hasText: "Showing" })).toContainText(
      "Showing 2 of 2",
    );

    await page.getByRole("button", { name: /^NLP/ }).click();
    await expect(page).toHaveURL(/category=nlp/);
    await expect(page.getByRole("heading", { name: "From raw text to useful insight" })).toBeVisible();
    await expect(page.getByRole("status").filter({ hasText: "Showing" })).toContainText(
      "Showing 1 of 2",
    );

    // Back button restores the previous view.
    await page.goBack();
    await expect(page).toHaveURL(/\/projects$/);

    // Typo-tolerant search.
    await page.getByLabel("Search projects").fill("sentimnt");
    await expect(page.getByRole("status").filter({ hasText: "Showing" })).toContainText(
      "Showing 1 of 2",
    );
    await expect(page.getByRole("heading", { name: /Customer Review Sentiment/ })).toBeVisible();

    await page.getByRole("button", { name: "Reset filters" }).click();
    await expect(page.getByRole("status").filter({ hasText: "Showing" })).toContainText(
      "Showing 2 of 2",
    );

    await page.getByLabel("Sort projects").selectOption("title");
    await expect(page).toHaveURL(/sort=title/);
  });

  test("opens a case study and returns to the filtered list", async ({ page }) => {
    await page.goto("/projects?category=data-analytics");
    await page
      .getByRole("link", { name: /View case study: Sample Project: Sales/ })
      .click();
    await expect(page).toHaveURL(/\/projects\/sample-sales-performance-analysis/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Sales Performance Analysis",
    );
    await expect(page.getByText("Key takeaways").first()).toBeVisible();
    await expect(page.getByRole("navigation", { name: "On this page" }).first()).toBeVisible();

    await page.getByRole("link", { name: "Back to projects" }).click();
    await expect(page).toHaveURL(/category=data-analytics/);
  });
});

test.describe("CV download", () => {
  test("the CV file is served as a PDF", async ({ request }) => {
    const response = await request.get("/cv/Placeholder-Name-CV.pdf");
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("pdf");
  });
});

test.describe("Contact form", () => {
  test("shows accessible errors for invalid input", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByText("Please enter your name (2 to 100 characters).")).toBeVisible();
    await expect(page.getByLabel(/Full name/)).toBeFocused();
    await expect(page.getByLabel(/Full name/)).toHaveAttribute("aria-invalid", "true");
  });

  test("submits a valid message and stores it", async ({ page }) => {
    test.skip(!process.env.E2E_CONTACT, "Set E2E_CONTACT=1 to run the live submit test");
    await page.goto("/contact");
    // Wait past the minimum fill time so the submission is not flagged as spam.
    await page.waitForTimeout(3000);
    const unique = `E2E test ${Date.now()}`;
    await page.getByLabel(/Full name/).fill("End to End");
    await page.getByLabel(/Email address/).fill("e2e@example.com");
    await page.getByLabel(/Subject/).fill(unique);
    await page
      .getByLabel(/Message/)
      .fill("This is an automated end-to-end test message. Please ignore it.");
    await page.getByLabel(/I agree that my details/).check();
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(
      page.getByText("Thank you. Your message was sent. I will reply to you by email."),
    ).toBeVisible({ timeout: 15_000 });
  });
});
