import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, userEvent } from "@/test/test-utils";
import Saved from "../Saved";

const sample = {
  title: "Mango Sunrise",
  ingredients: ["1 mango", "200ml coconut water", "1 lime"],
  instructions: ["Blend", "Serve"],
  prepTime: "5 minutes",
  servings: 2,
  date: "2026-11-29T10:00:00.000Z",
};

describe("Saved drinks page", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it("shows the empty state when nothing is saved", () => {
    render(<Saved />);

    expect(screen.getByText(/nothing saved yet/i)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /make a drink/i })
    ).toHaveAttribute("href", "/recipes");
  });

  it("lists saved drinks from local storage", () => {
    localStorage.setItem("tropical_saved_recipes", JSON.stringify([sample]));

    render(<Saved />);

    expect(screen.getByText("Mango Sunrise")).toBeInTheDocument();
    expect(screen.getByText(/1 mango/)).toBeInTheDocument();
    expect(screen.getByText(/2 servings/i)).toBeInTheDocument();
  });

  it("removes a saved drink and persists the change", async () => {
    localStorage.setItem("tropical_saved_recipes", JSON.stringify([sample]));
    const user = userEvent.setup();

    render(<Saved />);
    await user.click(screen.getByRole("button", { name: /remove mango sunrise/i }));

    expect(screen.queryByText("Mango Sunrise")).not.toBeInTheDocument();
    expect(
      JSON.parse(localStorage.getItem("tropical_saved_recipes") || "[]")
    ).toHaveLength(0);
  });

  it("survives corrupted stored data without crashing", () => {
    localStorage.setItem("tropical_saved_recipes", "{not json");

    render(<Saved />);

    expect(screen.getByText(/nothing saved yet/i)).toBeInTheDocument();
  });
});