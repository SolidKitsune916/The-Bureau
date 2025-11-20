import { Card } from "@/components/ui/card"

export function OpeningSection() {
  return (
    <section className="border-b border-border/40 py-24 bg-gradient-to-b from-muted/5 to-background">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl">
          <Card className="border-border/40 bg-card/50 p-8 backdrop-blur transition-all duration-300 hover:shadow-lg">
            <div className="mb-6 flex items-center gap-4">
              <div className="flex-shrink-0">
                <img 
                  src="/images/opening-visual.svg" 
                  alt="Visual roadmap" 
                  className="h-12 w-12 opacity-60"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">What We Want to Provide Clarity On</h2>
            </div>
            <ul className="space-y-3 text-lg leading-relaxed text-muted-foreground">
              <li>How we see you fitting into all of this</li>
              <li>The values we feel represent everything we've been working on</li>
              <li>What we're building</li>
              <li>Where we are now</li>
              <li>Where we're going together</li>
            </ul>
          </Card>
        </div>
      </div>
    </section>
  )
}

