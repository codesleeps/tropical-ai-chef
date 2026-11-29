import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import SEO from "@/components/SEO";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bookmark, Clock, Users, Trash2, ArrowRight } from "lucide-react";
import { toast } from "sonner";

const STORAGE_KEY = "tropical_saved_recipes";

interface SavedDrink {
  title: string;
  ingredients: string[];
  instructions: string[];
  tips?: string[];
  benefits?: string[];
  prepTime: string;
  servings: number;
  date: string;
}

const readSaved = (): SavedDrink[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const Saved = () => {
  const [drinks, setDrinks] = useState<SavedDrink[]>([]);

  useEffect(() => {
    setDrinks(readSaved());
  }, []);

  const handleRemove = useCallback((title: string) => {
    const next = readSaved().filter((d) => d.title !== title);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setDrinks(next);
    toast.success(`Removed "${title}"`);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Saved Drinks | Tropical AI Chef"
        description="The drinks you have saved from the Tropical AI Chef generator."
        noIndex
      />
      <Navigation />

      <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold sm:text-4xl">Saved drinks</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Stored on this device only. Clearing your browser data removes them.
          </p>
        </div>

        {drinks.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center gap-4 py-14 text-center">
              <Bookmark className="h-8 w-8 text-muted-foreground" aria-hidden="true" />
              <div>
                <p className="font-medium">Nothing saved yet</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Generate a drink and tap Save Recipe to keep it here.
                </p>
              </div>
              <Button asChild className="gradient-tropical font-semibold text-foreground">
                <Link to="/recipes">
                  Make a drink
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {drinks.map((drink) => (
              <Card key={drink.title}>
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-3">
                    <CardTitle className="text-lg">{drink.title}</CardTitle>
                    <Button
                      variant="ghost"
                      size="sm"
                      aria-label={`Remove ${drink.title}`}
                      onClick={() => handleRemove(drink.title)}
                      className="shrink-0 text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <Badge variant="secondary" className="gap-1">
                      <Clock className="h-3 w-3" />
                      {String(drink.prepTime).replace(/\*+/g, "").trim()}
                    </Badge>
                    <Badge variant="secondary" className="gap-1">
                      <Users className="h-3 w-3" />
                      {typeof drink.servings === "number"
                        ? `${drink.servings} serving${drink.servings === 1 ? "" : "s"}`
                        : String(drink.servings).replace(/\*+/g, "")}
                    </Badge>
                    <Badge variant="outline">
                      {new Date(drink.date).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="grid gap-1 text-sm text-muted-foreground sm:grid-cols-2">
                    {drink.ingredients.slice(0, 8).map((ingredient) => (
                      <li key={ingredient} className="truncate">
                        • {ingredient}
                      </li>
                    ))}
                  </ul>
                  {drink.ingredients.length > 8 && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      +{drink.ingredients.length - 8} more ingredients
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Saved;