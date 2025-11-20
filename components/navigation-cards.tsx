import { Card } from "@/components/ui/card"
import { ArrowRight, Heart, Building, Stethoscope, Brain, TrendingUp, MessageSquare } from "lucide-react"

const navigationItems = [
  {
    id: "values",
    title: "Values",
    description: "Our foundational commitments and seven core expressions",
    icon: Heart,
  },
  {
    id: "utility",
    title: "NineOneSix Systems",
    description: "The utility layer - business infrastructure as invisible as electricity",
    icon: Building,
  },
  {
    id: "lucepta",
    title: "Lucepta",
    description: "Healthcare technology transforming independent pharmacy operations",
    icon: Stethoscope,
  },
  {
    id: "meridian-44",
    title: "Meridian 44",
    description: "The paradigm shift - expert-owned AI and knowledge platforms",
    icon: Brain,
  },
  {
    id: "trade-stone-group",
    title: "Trade Stone Group",
    description: "The financial engine and investor network",
    icon: TrendingUp,
  },
  {
    id: "final-thoughts",
    title: "Final Thoughts",
    description: "Our vision, our commitment, and our invitation to build together",
    icon: MessageSquare,
  },
]

export function NavigationCards() {
  return (
    <section className="border-b border-border/40 py-24 bg-gradient-to-b from-background to-muted/10">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">What We're Building</h2>
          <p className="text-lg text-muted-foreground">
            Where we are at, where we are going, and how we got here.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {navigationItems.map((item) => {
            const Icon = item.icon
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="group block transition-transform duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-lg"
              >
                <Card className="h-full border-border/40 bg-card/50 p-6 backdrop-blur transition-all duration-300 hover:border-accent/50 hover:bg-card/80 hover:shadow-lg">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <Icon className="h-8 w-8 text-accent" />
                    </div>
                    <div className="flex-1">
                      <h3 className="mb-2 text-xl font-bold group-hover:text-accent transition-colors duration-300">
                        {item.title}
                      </h3>
                      <p className="mb-4 text-base leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                      <div className="flex items-center text-base font-medium text-accent">
                        Learn more
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </div>
                    </div>
                  </div>
                </Card>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

