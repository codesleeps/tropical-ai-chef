import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Check,
  ChefHat,
  QrCode,
  BarChart3,
  CalendarClock,
  Palette,
  ArrowRight,
} from "lucide-react";

/**
 * B2B landing page for white-label licensing.
 * Deliberately free of consumer marketing furniture: no testimonials, no cart, no
 * "delivery" promises, no invented customer numbers. A venue manager should see a
 * product for their business, not a dropshipping page.
 *
 * TODO(Fly): confirm the enquiry mailbox. Everything routes through CONTACT_EMAIL.
 */
const CONTACT_EMAIL = "hello@ailifejuices.online";

const enquiryLink = (venue?: string) => {
  const subject = encodeURIComponent("White-label enquiry - recipe engine");
  const body = encodeURIComponent(
    `Venue name:\nSites:\nWhat we sell (juices/smoothies/coffee):\nBest number to reach me:\n\n${
      venue ? `(Enquiry from: ${venue})` : ""
    }`
  );
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
};

const included = [
  {
    icon: Palette,
    title: "Your own branded generator",
    body: "Your logo, your colours, your menu. Staff and customers use it under your name, not ours.",
  },
  {
    icon: ChefHat,
    title: "Pantry Mode",
    body: "Staff tap what is actually in the fridge. It shows what can be made right now, scored by how complete the match is.",
  },
  {
    icon: BarChart3,
    title: "Menu engineering readout",
    body: "A monthly one-pager: which drinks to add, keep or drop, based on ingredient cost and what sells.",
  },
  {
    icon: QrCode,
    title: "QR-code menu",
    body: "One code on the counter opens your drinks menu and lets a customer build a drink.",
  },
  {
    icon: CalendarClock,
    title: "Monthly recipe drop",
    body: "New recipes each month, matched to the season and what your supplier actually has.",
  },
];

const tiers = [
  {
    name: "Starter",
    price: "£99",
    blurb: "One site, one person using it.",
    features: [
      "1 venue",
      "Your branded skin",
      "Unlimited recipe generation",
      "QR-code menu",
      "Monthly recipe drop",
    ],
    highlight: false,
  },
  {
    name: "Growth",
    price: "£199",
    blurb: "For venues where the menu is the margin.",
    features: [
      "Everything in Starter",
      "Monthly menu engineering report",
      "45-minute staff training",
      "Monthly recipe pack",
    ],
    highlight: true,
  },
  {
    name: "Group",
    price: "£299",
    blurb: "Multi-site operators.",
    features: [
      "Everything in Growth",
      "Up to 5 locations",
      "Shared recipe library",
      "Per-site reports",
    ],
    highlight: false,
  },
];

const faqs = [
  {
    q: "£99 a month is real money.",
    a: "It is roughly three hours of a supervisor's time, and it buys the menu thinking nobody has time to do. If it does not return more than three hours a month within 60 days, don't renew. The trial costs you nothing.",
  },
  {
    q: "We already have a menu.",
    a: "Yours doesn't tell you which drinks earn and which lose money on fruit cost. That readout is what you're buying.",
  },
  {
    q: "What happens to our data?",
    a: "Recipes and sales stay in your account. We don't sell or share them. We'll sign your DPA.",
  },
  {
    q: "We're too small for this.",
    a: "Starter is built for one site and one person using it. It suits owners who still write the menu themselves.",
  },
  {
    q: "Can it handle vegan and allergens?",
    a: "Dietary filters and the 14 allergens are part of the recipe build, so it won't suggest dairy to a dairy-free menu. The allergen output guides staff; it does not replace your labelling checks.",
  },
  {
    q: "Who else uses it?",
    a: "You would be one of the first three, which is why the price is locked for a year and the trial is free.",
  },
];

const ForVenues = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="px-4 pb-10 pt-14 sm:px-6 sm:pt-20">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="secondary" className="mb-4">
            For juice bars, gyms, cafés and delis
          </Badge>
          <h1 className="mb-4 text-3xl font-bold leading-tight sm:text-5xl">
            Your drinks menu, run by software that knows your costs
          </h1>
          <p className="mx-auto mb-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
            We license the recipe engine behind Tropical AI Chef under your brand.
            Your staff get a tool that answers "what can we make with what we've
            got", and you get a monthly readout of which drinks are actually
            making money.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="gradient-tropical font-semibold text-foreground">
              <a href={enquiryLink()}>
                Book a 15-minute call
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#pricing">See pricing</a>
            </Button>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            All prices ex-VAT. No setup fee. 30 days' notice.
          </p>
        </div>
      </section>

      {/* What you get */}
      <section className="bg-muted/30 px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-8 text-center text-2xl font-bold sm:text-3xl">
            What your venue gets
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {included.map((item) => (
              <Card key={item.title} className="h-full">
                <CardHeader className="pb-2">
                  <item.icon className="mb-2 h-6 w-6 text-primary" aria-hidden="true" />
                  <CardTitle className="text-base">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{item.body}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Founding offer */}
      <section className="px-4 py-10 sm:px-6">
        <div className="mx-auto max-w-3xl rounded-xl border-2 border-primary/40 bg-primary/5 p-5 text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Founding venues
          </p>
          <p className="mt-2 text-lg font-semibold text-foreground">
            First three venues: free for 60 days, then £99/month locked for 12
            months.
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            In exchange we ask for a named case study and permission to use your
            logo. Two places remain.
          </p>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-2 text-center text-2xl font-bold sm:text-3xl">
            Pricing, per venue
          </h2>
          <p className="mb-8 text-center text-sm text-muted-foreground">
            Ex-VAT. Cancel with 30 days' notice. No setup fee, no commission on
            your drinks.
          </p>
          <div className="grid gap-4 lg:grid-cols-3">
            {tiers.map((tier) => (
              <Card
                key={tier.name}
                className={
                  tier.highlight
                    ? "border-2 border-primary shadow-tropical"
                    : "border-border"
                }
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{tier.name}</CardTitle>
                    {tier.highlight && <Badge>Most venues</Badge>}
                  </div>
                  <p className="text-3xl font-bold">
                    {tier.price}
                    <span className="text-sm font-normal text-muted-foreground">
                      /month
                    </span>
                  </p>
                  <p className="text-sm text-muted-foreground">{tier.blurb}</p>
                </CardHeader>
                <CardContent className="space-y-3">
                  <ul className="space-y-1.5">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    asChild
                    variant={tier.highlight ? "default" : "outline"}
                    className={
                      tier.highlight
                        ? "w-full gradient-tropical font-semibold text-foreground"
                        : "w-full"
                    }
                  >
                    <a href={enquiryLink(tier.name)}>Ask about {tier.name}</a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-muted/30 px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-center text-2xl font-bold sm:text-3xl">
            The six questions you'll want to ask
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="rounded-xl border bg-card p-4">
                <h3 className="text-sm font-semibold text-foreground">{faq.q}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-14 text-center sm:px-6">
        <div className="mx-auto max-w-2xl">
          <h2 className="mb-3 text-2xl font-bold sm:text-3xl">
            Send us your menu and we'll run it through live
          </h2>
          <p className="mb-6 text-sm text-muted-foreground">
            Fifteen minutes, your own drinks, no slides. If it isn't useful you'll
            know inside the call.
          </p>
          <Button asChild size="lg" className="gradient-tropical font-semibold text-foreground">
            <a href={enquiryLink()}>
              Book a 15-minute call
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ForVenues;