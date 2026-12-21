import { render, screen, within } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import App from "./App";
import { GITHUB_URL, LINKEDIN_URL } from "./links";

test("renders the introduction inside the main landmark", () => {
  render(<App />);
  const main = screen.getByRole("main");
  expect(
    within(main).getByRole("heading", { name: /matias calvar/i })
  ).toBeInTheDocument();
});

test("every link has an accessible name", () => {
  render(<App />);
  screen.getAllByRole("link").forEach((link) => {
    expect(link).toHaveAccessibleName();
  });
});

test("contact icon links are labelled independently of their visible text", () => {
  render(<App />);
  // The visible text is hidden by CSS on narrow screens, so the label must be explicit.
  expect(screen.getByLabelText("LinkedIn")).toHaveAttribute(
    "href",
    LINKEDIN_URL
  );
  expect(screen.getByLabelText("GitHub")).toHaveAttribute(
    "href",
    GITHUB_URL
  );
});
