import { Card } from "@/components/ui/card"
import { Code, Building, Cog, Network, Rocket } from "lucide-react"

const companies = [
  {
    icon: Code,
    name: "Forge",
    description:
      "Delivers cutting-edge software development and technology infrastructure, building the digital backbone that scales effortlessly like electricity.",
  },
  {
    icon: Building,
    name: "Hearth",
    description:
      "Handles business architecture, formation, and revenue strategy.",
  },
  {
    icon: Cog,
    name: "Anvil",
    description:
      "Provides comprehensive business operations and HR services done for you, automating the essentials to free up time for what truly matters.",
  },
  {
    icon: Network,
    name: "Crucible",
    description:
      "Establishes peer networks and a rigorous quality assurance framework, fostering collaboration, excellence, and a self-reinforcing referral network.",
  },
  {
    icon: Rocket,
    name: "Foundry",
    description:
      "A sandbox, incubator, and accelerator providing ready-to-deploy business frameworks and infrastructure for aspiring entrepreneurs. We have the ideas—now we're seeking passionate individuals to bring them to life.",
  },
]

export function UtilityLayerSection() {
  return (
    <section id="utility" className="border-b border-border/40 py-24 bg-gradient-to-b from-muted/5 to-background">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">NineOneSix Systems: The Utility Layer</h2>
          <p className="text-lg text-muted-foreground text-balance">
            We want NineOneSix to be like the power company, or Verizon, no one thinks about the power company, they just know they all have to use it.
          </p>
        </div>

        <div className="mx-auto mb-12 max-w-3xl">
          <h3 className="mb-4 text-2xl font-bold text-center">What Makes Up the Utility Layer</h3>
          <p className="mb-8 text-center text-lg text-muted-foreground">
            At NineOneSix Systems, the foundational elements of our decentralized utility layer are embodied in our core sub-companies, each designed to provide seamless, reliable business infrastructure that empowers founders to focus on innovation and human connection.
          </p>
        </div>

        {/* Utility Layer Visual Diagram */}
        <div className="mx-auto mb-16 max-w-5xl">
          <div className="relative overflow-hidden rounded-xl shadow-lg">
            <img 
              src="/images/utility-layer/utility-layer-diagram.jpg" 
              alt="NineOneSix Systems utility layer architecture" 
              className="w-full h-auto object-cover"
              style={{ maxHeight: '500px' }}
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
        </div>

        <div className="space-y-6">
          {/* First row: Forge, Hearth, Anvil */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {companies.slice(0, 3).map((company, index) => (
              <Card
                key={index}
                className="border-border/40 bg-card/50 backdrop-blur transition-all duration-300 hover:border-accent/50 hover:shadow-lg overflow-hidden"
              >
                <div className="-mx-6 -mt-6 mb-4">
                  <img 
                    src={`/images/utility-layer/${company.name.toLowerCase()}.jpg`}
                    alt={company.name}
                    className="w-full h-40 object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
                <div className="px-6 pb-6">
                  <company.icon className="mb-4 h-10 w-10 text-accent" />
                  <h4 className="mb-2 text-2xl font-bold">{company.name}</h4>
                  <p className="text-base leading-relaxed text-muted-foreground">{company.description}</p>
                </div>
              </Card>
            ))}
          </div>

          {/* Second row: Crucible, Foundry (centered) */}
          <div className="flex justify-center">
            <div className="grid gap-6 md:grid-cols-2 max-w-2xl">
              {companies.slice(3, 5).map((company, index) => (
                <Card
                  key={index + 3}
                  className="border-border/40 bg-card/50 backdrop-blur transition-all hover:border-accent/50 overflow-hidden"
                >
                  <div className="-mx-6 -mt-6 mb-4">
                    <img 
                      src={`/images/utility-layer/${company.name.toLowerCase()}.jpg`}
                      alt={company.name}
                      className="w-full h-40 object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </div>
                  <div className="px-6 pb-6">
                    <company.icon className="mb-4 h-10 w-10 text-accent" />
                    <h4 className="mb-2 text-2xl font-bold">{company.name}</h4>
                    <p className="text-base leading-relaxed text-muted-foreground">{company.description}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
