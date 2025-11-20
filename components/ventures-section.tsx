import { Card } from "@/components/ui/card"

export function VenturesSection() {
  return (
    <section id="ventures" className="border-b border-border/40 py-24 bg-gradient-to-b from-background to-muted/10">
      <div className="container mx-auto px-4 space-y-24">
        {/* Lucepta Section */}
        <div id="lucepta">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <h2 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
              Lucepta: How We Got Here and why we are committed to Healthcare Technology
            </h2>
          </div>

          <div className="mx-auto max-w-4xl space-y-8">
            {/* Lucepta Hero Image - Integrated with content */}
            <div className="relative overflow-hidden rounded-xl shadow-lg">
              <img 
                src="/images/ventures/lucepta/lucepta-hero.jpg" 
                alt="Healthcare technology and pharmacy services" 
                className="w-full h-auto object-cover"
                style={{ maxHeight: '400px' }}
                onError={(e) => {
                  e.currentTarget.src = "/placeholder.jpg";
                }}
              />
            </div>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Our dedication to healthcare technology embodies our core values: "People First and Do Hard Things." We deliberately chose pharmacy and healthcare because it offers the greatest opportunity to genuinely help people (both business owners and patients) while tackling one of the most challenging industries to reform.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Healthcare technology brought us together as an organization. It sparked the creation of our initial entity, drove the formation of NineOneSix, shaped our leadership team, and defined our strategic direction, from SEC registration and revenue strategy to expanding Trade Stone Group's portfolio.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              More importantly, this focus fulfills our vision of enabling business owners to build their dreams without sacrificing what matters most. Independent pharmacy owners exemplify this need - healthcare professionals who entered business to serve their communities but face crushing challenges from inadequate technology, fragmented vendors, and systemic industry dysfunction.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              We chose healthcare technology not despite its complexity, but because of it. Reforming this industry represents the ultimate expression of our values: putting people first by serving those who serve others, and doing the hard things by taking on one of the most entrenched and difficult sectors to transform.
            </p>

            <Card className="border-border/40 bg-card/50 p-8 backdrop-blur transition-all duration-300 hover:shadow-lg overflow-hidden">
              <h3 className="mb-6 text-2xl font-bold">We've been working for the past year on several fronts that combine:</h3>
              <div className="mb-6 overflow-hidden rounded-lg">
                <img 
                  src="/images/ventures/lucepta/services-diagram.jpg" 
                  alt="Lucepta services integration" 
                  className="w-full h-56 object-cover transition-transform duration-300 hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <ul className="space-y-2 text-xl leading-relaxed text-muted-foreground list-disc list-inside">
                <li>Reverse Distribution</li>
                <li>Pharmacy Supply</li>
                <li>Pharmacy Rx Renewals</li>
                <li>Pharmacy Short Fills</li>
                <li>Medical DME Supply</li>
                <li>Clinical Services (RPM, CCM, RTM, CMR, CMM)</li>
                <li>SaaS EMR Platform w/ Lab Integration</li>
              </ul>
            </Card>

            <Card className="border-border/40 bg-card/50 p-8 backdrop-blur border-accent/50 transition-all duration-300 hover:shadow-lg">
              <p className="text-xl leading-relaxed text-muted-foreground mb-4">
                <strong className="text-foreground">Our plan:</strong> Consolidate all of these services into one solution - Lucepta.
              </p>
              <p className="text-xl leading-relaxed text-muted-foreground">
                Combined, we believe this to be a business model capable of reaching $100-500MM in valuation within the next 5 years.
              </p>
            </Card>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border/40"></div>

        {/* Meridian 44 Section */}
        <div id="meridian-44">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <h2 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
              Meridian 44: The Paradigm Shift We're Building
            </h2>
          </div>

          <div className="mx-auto max-w-4xl space-y-8">
            {/* Meridian 44 Hero Image - Integrated with content */}
            <div className="relative overflow-hidden rounded-xl shadow-lg">
              <img 
                src="/images/ventures/meridian-44/meridian-44-hero.jpg" 
                alt="Expert-owned AI and knowledge platforms" 
                className="w-full h-auto object-cover"
                style={{ maxHeight: '400px' }}
                onError={(e) => {
                  e.currentTarget.src = "/placeholder.jpg";
                }}
              />
            </div>
            <div>
              <h3 className="mb-4 text-2xl font-bold">The Problem We're Attacking</h3>
              <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
                We see two massive value extractions destroying professional expertise:
              </p>

              <div className="grid gap-6 md:grid-cols-2">
                <Card className="border-border/40 bg-card/50 p-6 backdrop-blur transition-all duration-300 hover:shadow-lg overflow-hidden">
                  <div className="mb-4 -mx-6 -mt-6">
                    <img 
                      src="/images/ventures/meridian-44/ai-training-heist.jpg" 
                      alt="AI training data extraction" 
                      className="w-full h-40 object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </div>
                  <h4 className="mb-3 text-xl font-bold">The AI Training Heist</h4>
                  <p className="text-base leading-relaxed text-muted-foreground">
                    OpenAI, Anthropic, and Google built $100B+ scraping expert content without compensation. The result? Mediocre AI creating medical errors, legal sanctions, and what Apple Research calls an "illusion of thinking." We're watching decades of professional knowledge get stolen, commoditized, and degraded.
                  </p>
                </Card>

                <Card className="border-border/40 bg-card/50 p-6 backdrop-blur transition-all duration-300 hover:shadow-lg overflow-hidden">
                  <div className="mb-4 -mx-6 -mt-6">
                    <img 
                      src="/images/ventures/meridian-44/pe-strip-mining.jpg" 
                      alt="Private equity consolidation impact" 
                      className="w-full h-40 object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </div>
                  <h4 className="mb-3 text-xl font-bold">The PE Strip-Mining Operation</h4>
                  <p className="text-base leading-relaxed text-muted-foreground">
                    4,000+ physician practices acquired, 40% of dental consolidated, accounting and law firms disappearing daily. These professionals thought they were getting liquidity instead they became employees watching their life's work generate someone else's returns.
                  </p>
                </Card>
              </div>
            </div>

            <div>
              <h3 className="mb-6 text-2xl font-bold">What We're Creating: The Expert-Owned Alternative</h3>
              <div className="mb-6 overflow-hidden rounded-lg shadow-lg">
                <img 
                  src="/images/ventures/meridian-44/expert-owned-architecture.jpg" 
                  alt="Meridian 44 expert-owned architecture diagram" 
                  className="w-full h-auto object-cover"
                  style={{ maxHeight: '500px' }}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <p className="mb-4 text-lg leading-relaxed text-muted-foreground">
                Meridian 44 is our answer - a complete inversion of the extraction model.
              </p>
              <p className="mb-4 text-lg leading-relaxed text-muted-foreground">
                We're building infrastructure where:
              </p>
              <ul className="mb-6 space-y-2 text-lg leading-relaxed text-muted-foreground list-disc list-inside">
                <li>Expert contributions become equity stakes through SAFE agreements</li>
                <li>Knowledge generates ongoing royalties instead of one-time sales</li>
                <li>Professionals keep their businesses while building proprietary tech assets</li>
                <li>Custom solutions enhance expertise rather than replacing it with generic software</li>
              </ul>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Our architecture: 44 specialized verticals, 4,000-6,000 verified experts, each documenting and contributing expertise to train AI that they actually own.
              </p>
            </div>

            <div>
              <h3 className="mb-6 text-2xl font-bold">The Financial Engineering We've Developed</h3>

              <div className="grid gap-6 md:grid-cols-2">
                <Card className="border-border/40 bg-card/50 p-6 backdrop-blur transition-all duration-300 hover:shadow-lg">
                  <h4 className="mb-4 text-xl font-bold">For our expert partners, we enable:</h4>
                  <ul className="space-y-2 text-base leading-relaxed text-muted-foreground list-disc list-inside">
                    <li>35-45% taxable income reduction through strategic expense allocation</li>
                    <li>Ordinary income → capital gains conversion (17-27% rate differential)</li>
                    <li>$5M+ platform value creation from $500K-$1M investment</li>
                    <li>$1.5M+ licensing revenue generation over 10 years</li>
                  </ul>
                </Card>

                <Card className="border-border/40 bg-card/50 p-6 backdrop-blur transition-all duration-300 hover:shadow-lg">
                  <h4 className="mb-4 text-xl font-bold">For us, we're building:</h4>
                  <ul className="space-y-2 text-base leading-relaxed text-muted-foreground list-disc list-inside">
                    <li>Defensible moats through verified expert training data</li>
                    <li>Network effects through peer review and quality assurance</li>
                    <li>Recurring revenue through platform royalties and licensing</li>
                    <li>Exit optionality through distributed ownership that prevents hostile takeover</li>
                  </ul>
                </Card>
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-2xl font-bold">Why This Aligns With Everything We're Doing</h3>
              <p className="mb-4 text-lg leading-relaxed text-muted-foreground">
                Meridian 44 embodies our core thesis:
              </p>
              <ul className="space-y-2 text-lg leading-relaxed text-muted-foreground list-disc list-inside">
                <li>Decentralized ownership prevents the concentrated power we're fighting against</li>
                <li>Utility layer thinking makes expert knowledge as accessible as electricity</li>
                <li>Stewardship values ensure experts benefit from their contributions forever</li>
                <li>Collaborative model proves the smartest people really aren't always in our room</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border/40"></div>

        {/* Trade Stone Group Section */}
        <div id="trade-stone-group">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <h2 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
              Trade Stone Group: The Financial Engine and Investor Network
            </h2>
          </div>

          <div className="mx-auto max-w-4xl space-y-8">
            {/* Trade Stone Group Hero Image - Integrated with content */}
            <div className="relative overflow-hidden rounded-xl shadow-lg">
              <img 
                src="/images/ventures/trade-stone-group/trade-stone-group-hero.jpg" 
                alt="Financial engine and investment network" 
                className="w-full h-auto object-cover"
                style={{ maxHeight: '400px' }}
                onError={(e) => {
                  e.currentTarget.src = "/placeholder.jpg";
                }}
              />
            </div>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Trade Stone Group (TSG) serves as the financial engine powering our broader mission, providing both capital deployment capabilities and an investor network. While still evolving in scope, TSG represents strategic opportunities across multiple sectors: housing, community and missions-driven initiatives, financial literacy, and economic resilience strategies designed to navigate continuous and heightened market uncertainty.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              At its core, TSG embodies our commitment to responsible stewardship and wealth creation. Our vision extends beyond traditional returns. We seek to generate meaningful impact while building sustainable financial stability for our stakeholders in an increasingly volatile economic landscape.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Our strategic development has encompassed multiple frameworks including diverse investment vehicles, private and public fund structures, and financial technology initiatives. While the final operational structure remains flexible to optimize for opportunity and compliance, our commitment to excellence in execution remains constant.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              TSG transforms innovative strategies into tangible value through disciplined capital stewardship and high-impact investments. This positions us to deliver both financial returns and societal benefit while building the resilient financial infrastructure necessary to create lasting value in an unpredictable world.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
