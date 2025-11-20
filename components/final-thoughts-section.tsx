export function FinalThoughtsSection() {
  return (
    <section id="final-thoughts" className="py-24 bg-gradient-to-b from-muted/5 to-background">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-12 text-4xl font-bold tracking-tight md:text-5xl text-balance">
            Final Thoughts
          </h2>

          <div className="mb-12 space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p className="text-xl font-medium text-foreground">
              This is one of the hardest things we've ever done. We've always heard 'If you want to go fast, go alone. If you want to go far, go together.'
            </p>

            <p>
              What we're building isn't just another business. We are reimagining the fundamentals of how business works when it honors human needs and connections. NineOneSix creates the invisible infrastructure. Meridian 44 returns ownership to experts. Trade Stone Group engineers financial resilience. Lucepta demonstrates how addressing complex challenges creates opportunities to serve humanity.
            </p>

            <p>
              This is one of the hardest things we've ever done, and that's exactly why we're doing it. While we observe AI companies extracting billions from expert knowledge and private equity strip-mining professional practices, we're building the alternative: decentralized ownership that resists corruption, expert-owned platforms that generate equity not extraction, and infrastructure that puts people first.
            </p>

            <p>
              We recognize this vision is massive. There will be moments when the easy path calls. In those moments, we return to our foundations: <strong className="text-foreground">People First</strong> and <strong className="text-foreground">Courage</strong>. These guide every decision, every pivot, every breakthrough.
            </p>

            <p className="text-xl font-medium text-foreground">
              We're grateful you're choosing the hard road with us, thank you - and thank you for allowing us to partner with YOU.
            </p>

            <p className="text-xl font-medium text-foreground">
              Welcome to the revolution. Let's build.
            </p>
          </div>

          {/* Final Thoughts Closing Image */}
          <div className="mt-16 relative overflow-hidden rounded-xl shadow-2xl">
            <img 
              src="/images/final-thoughts/closing-image.jpg" 
              alt="Building together - The Bureau team" 
              className="w-full h-auto object-cover"
              style={{ maxHeight: '500px' }}
              onError={(e) => {
                e.currentTarget.src = "/placeholder.jpg";
              }}
            />
          </div>

          <div className="mt-12 pt-8 border-t border-border/40">
            <p className="text-muted-foreground">
            </p>
            <p className="mt-2 text-muted-foreground font-medium">
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
