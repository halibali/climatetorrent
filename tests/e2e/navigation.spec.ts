import { expect, test } from "@playwright/test";

test("renders landing page and primary calls to action", async ({ page }) => {
  await page.goto("/");
  const main = page.getByRole("main");

  await expect(page.getByRole("heading", { name: "Climate Torrent" })).toBeVisible();
  await expect(main.getByRole("link", { name: "Submit idea" })).toBeVisible();
  await expect(main.getByRole("link", { name: "Browse ideas" })).toBeVisible();
  await expect(main.getByRole("link", { name: "Pick a task" })).toBeVisible();
});

test("opens an idea and shows local agent task cards", async ({ page }) => {
  await page.goto("/ideas");
  await page
    .getByRole("link", { name: "Open" })
    .first()
    .click();

  await expect(page.getByText("Unverified by default", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Share idea" })).toBeVisible();
  await expect(page.getByLabel("Idea deep link")).toHaveValue(
    /\/ideas\/alkaline-basalt-fines-in-concrete$/
  );
  await page.getByRole("link", { name: /Tasks/ }).click();
  await expect(page.getByRole("heading", { name: "Local agent task cards" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Copy prompt" }).first()).toBeVisible();
});

test("shows the idea video brief and creator video skill", async ({ page }) => {
  await page.goto("/ideas/alkaline-basalt-fines-in-concrete");

  await expect(page.getByRole("heading", { name: "Start with the story" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Copy video brief" })).toBeVisible();

  await page.goto("/ideas/new");
  await expect(page.getByText("Creator video skill")).toBeVisible();
  await expect(page.getByText("The first step is done")).toBeVisible();
  await expect(page.getByRole("link", { name: "Sign up to save the idea" })).toBeVisible();
  await expect(page.getByText("Final step")).toBeVisible();
  await expect(page.getByText("/ideas/your-idea-slug")).toBeVisible();
  await expect(page.getByRole("button", { name: "Copy video skill" })).toBeVisible();
  await expect(page.getByLabel("YouTube explainer link")).toBeVisible();
});

test("filters ideas with browse search", async ({ page }) => {
  await page.goto("/ideas");

  await page.getByLabel("Search ideas").fill("methane");

  await expect(
    page.getByRole("heading", {
      name: "Biofilter retrofit cards for small landfill methane leaks"
    })
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "Alkaline basalt fines as concrete-adjacent CO2 mineralization"
    })
  ).toBeHidden();
});

test("renders sign-in and sign-up paths", async ({ page }) => {
  await page.goto("/auth/sign-in");
  await expect(page.getByRole("heading", { name: /Sign in and bring/ })).toBeVisible();
  await expect(page.getByRole("button", { name: "Sign in" })).toBeVisible();
  await expect(page.getByText("Google OAuth is ready")).toBeVisible();

  await page.goto("/auth/sign-up");
  await expect(page.getByRole("heading", { name: /Create an account/ })).toBeVisible();
  await expect(page.getByRole("button", { name: "Create account" })).toBeVisible();
  await expect(page.getByText("Google sign-up is enabled automatically")).toBeVisible();
});

test("renders leaderboard", async ({ page }) => {
  await page.goto("/leaderboard");
  await expect(page.getByRole("heading", { name: "Leaderboard" })).toBeVisible();
  await expect(page.getByText("Demo Admin")).toBeVisible();
});
