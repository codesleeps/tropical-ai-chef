import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, userEvent, waitFor } from "@/test/test-utils";
import { PantryMode } from "@/components/PantryMode";
import { chefAiRecipe, isChefAiConfigured } from "@/utils/chefAi";

vi.mock("@/utils/chefAi", () => ({
  CHEF_AI_URL: "http://test.local/functions/v1/chef-ai",
  isChefAiConfigured: vi.fn(() => false),
  chefAiRecipe: vi.fn(),
  chefAiChat: vi.fn(),
}));

// Exercise the CTA as a signed-in, Chef-AI-capable user.
vi.mock("@/components/auth/AuthContext", () => ({
  useAuth: () => ({
    user: { id: "test-user" },
    session: { access_token: "test" },
    loading: false,
    signUp: vi.fn(),
    signIn: vi.fn(),
    signInWithProvider: vi.fn(),
    signOut: vi.fn(),
  }),
}));

const chip = (name: string) =>
  screen.getByRole("button", { name: new RegExp(`${name}$`, "i") });

describe("PantryMode", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
    vi.mocked(isChefAiConfigured).mockReturnValue(false);
    vi.mocked(chefAiRecipe).mockReset();
  });

  it("renders the pantry chips", () => {
    render(<PantryMode onRecipeGenerated={vi.fn()} />);
    expect(chip("Mango")).toBeInTheDocument();
    expect(chip("Coconut Water")).toBeInTheDocument();
  });

  it("accumulates multiple rapid chips instead of overwriting (regression)", async () => {
    const user = userEvent.setup();
    render(<PantryMode onRecipeGenerated={vi.fn()} />);

    await user.click(chip("Mango"));
    await user.click(chip("Pineapple"));
    await user.click(chip("Coconut"));

    expect(chip("Mango")).toHaveAttribute("aria-pressed", "true");
    expect(chip("Pineapple")).toHaveAttribute("aria-pressed", "true");
    expect(chip("Coconut")).toHaveAttribute("aria-pressed", "true");
  });

  it("reports how many recipes are makeable right now", async () => {
    const user = userEvent.setup();
    render(<PantryMode onRecipeGenerated={vi.fn()} />);

    await user.click(chip("Mango"));
    await user.click(chip("Pineapple"));
    await user.click(chip("Coconut"));

    await waitFor(() => {
      expect(
        screen.getByText(/you can make 1 recipe right now/i)
      ).toBeInTheDocument();
    });
  });

  it("generates a recipe from the pantry when Make it is clicked", async () => {
    const onRecipeGenerated = vi.fn();
    const user = userEvent.setup();
    render(<PantryMode onRecipeGenerated={onRecipeGenerated} />);

    await user.click(chip("Mango"));
    await user.click(chip("Pineapple"));
    await user.click(chip("Coconut"));

    await waitFor(() =>
      expect(screen.getByText(/ready now/i)).toBeInTheDocument()
    );
    await user.click(screen.getAllByRole("button", { name: /make it/i })[0]);

    expect(onRecipeGenerated).toHaveBeenCalledTimes(1);
    const md = onRecipeGenerated.mock.calls[0][0] as string;
    expect(md).toContain("Tropical Paradise Smoothie");
    expect(md).toContain("## Ingredients:");
  });

  it("persists the pantry to localStorage and restores it", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<PantryMode onRecipeGenerated={vi.fn()} />);
    await user.click(chip("Papaya"));
    expect(JSON.parse(localStorage.getItem("tropical_pantry") || "[]")).toContain(
      "Papaya"
    );
    unmount();

    render(<PantryMode onRecipeGenerated={vi.fn()} />);
    expect(chip("Papaya")).toHaveAttribute("aria-pressed", "true");
  });

  it("clears the pantry", async () => {
    const user = userEvent.setup();
    render(<PantryMode onRecipeGenerated={vi.fn()} />);
    await user.click(chip("Mango"));
    await user.click(screen.getByRole("button", { name: /clear/i }));
    expect(chip("Mango")).toHaveAttribute("aria-pressed", "false");
  });

  it("shows the primary CTA for a seeded pantry and generates a local fallback", async () => {
    localStorage.setItem(
      "tropical_pantry",
      JSON.stringify(["Mango", "Pineapple", "Coconut"])
    );
    const onRecipeGenerated = vi.fn();
    const user = userEvent.setup();
    render(<PantryMode onRecipeGenerated={onRecipeGenerated} />);

    const cta = screen.getByRole("button", {
      name: /generate recipe from my ingredients/i,
    });
    expect(cta).toBeInTheDocument();

    await user.click(cta);

    await waitFor(() => expect(onRecipeGenerated).toHaveBeenCalledTimes(1));
    const md = onRecipeGenerated.mock.calls[0][0] as string;
    expect(md).toContain("Your Pantry Blend");
    expect(md).toContain("Mango");
    expect(md).toContain("Pineapple");
    expect(md).toContain("Coconut");
  });

  it("uses Chef AI from the CTA when configured and signed in", async () => {
    vi.mocked(isChefAiConfigured).mockReturnValue(true);
    vi.mocked(chefAiRecipe).mockResolvedValue("# AI Pantry Blend\n\nFresh.");
    localStorage.setItem(
      "tropical_pantry",
      JSON.stringify(["Mango", "Pineapple", "Coconut"])
    );
    const onRecipeGenerated = vi.fn();
    const user = userEvent.setup();
    render(<PantryMode onRecipeGenerated={onRecipeGenerated} />);

    await user.click(
      screen.getByRole("button", {
        name: /generate recipe from my ingredients/i,
      })
    );

    await waitFor(() =>
      expect(onRecipeGenerated).toHaveBeenCalledWith(
        expect.stringContaining("# AI Pantry Blend")
      )
    );
    expect(vi.mocked(chefAiRecipe)).toHaveBeenCalledWith(
      expect.objectContaining({ style: "Smoothie" })
    );
  });
});