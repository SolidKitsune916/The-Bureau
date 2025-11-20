import { Card } from "@/components/ui/card"
import { Heart, Shield, TrendingUp, Lightbulb, Mountain, Smile, Users } from "lucide-react"

const values = [
  {
    icon: Heart,
    title: "Relationships",
    subtitle: "People Over Profit, Always",
    description:
      "Business isn't a transaction, it's personal. We build genuine partnerships that last, valuing long-term connection over short-term gains. We treat people right because it matters to us - not because it's \"good business.\" Trust, respect, and fairness aren't optional. They're how we operate.",
  },
  {
    icon: Shield,
    title: "Stewardship",
    subtitle: "Build with Integrity, Execute with Honor",
    description:
      "We share information openly and follow through on commitments. When we make mistakes, we own them and extract the lessons. We protect both our team and our partners because their success is our success. Trust grows from consistent actions, not promises.",
  },
  {
    icon: TrendingUp,
    title: "Improvement",
    subtitle: "Consistent Growth Over Time",
    description:
      "Nothing in nature stays still, it either grows or dies. We need continuous evolution to feel alive and purposeful. When we stop learning, we stagnate. When we embrace change and push ourselves daily, we thrive. We choose growth because it energizes us, challenges us, and ensures we're building something that lasts.",
  },
  {
    icon: Lightbulb,
    title: "Wisdom",
    subtitle: "Honor Experience, Welcome Change",
    description:
      "We balance experienced perspectives with fresh thinking, data with discernment, and action with reflection. This blend of stability and innovation creates space for meaningful insights. We stay humble enough to learn, thoughtful enough to question, and confident enough to act.",
  },
  {
    icon: Mountain,
    title: "Courage",
    subtitle: "Take the Hard Road, Do What Others Won't",
    description:
      "We take on the hard problems others shy away from. Meaningful challenges energize us, they fulfill our need to contribute and grow. When the path gets difficult, our values keep us moving forward. Conviction drives us, not fear.",
  },
  {
    icon: Smile,
    title: "Revelry",
    subtitle: "Life Should Be Fun",
    description:
      "Work should energize us, not drain us. When we have fun, we're more creative, more connected, and more effective. Positivity fuels momentum. If success doesn't feel good, we're doing it wrong. We choose joy because it brings out our best work.",
  },
  {
    icon: Users,
    title: "Collaboration",
    subtitle: "The Smartest People in the Room Aren't Always in the Room",
    description:
      "We don't believe in lone wolves. We move fast because we leverage collective intelligence, not individual ego. Diverse perspectives make us better. Different insights, backgrounds, and expertise create stronger solutions. The best execution happens together.",
  },
]

export function ValuesSection() {
  return (
    <section id="values" className="border-b border-border/40 py-24 bg-gradient-to-b from-background to-muted/10">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">Our Values: The Foundation</h2>
          <p className="mb-8 text-lg text-muted-foreground text-balance">
            From the start of walking down the road of building something, we wanted to make sure whatever we were a part of stood on values and ACTUALLY lived and worked those values. No one is perfect, and we know we'll mess up at times, but we always want to filter the decisions being made through this set of values and ensure they set the tone for everything we do.
          </p>
        </div>

        <div className="mx-auto mb-16 max-w-3xl">
          <Card className="border-border/40 bg-card/50 p-8 backdrop-blur overflow-hidden">
            <div className="mb-6 -mx-8 -mt-8">
              <img 
                src="/images/values/foundations-image.jpg" 
                alt="People First and Courage - our foundational values" 
                className="w-full h-64 object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
            <h3 className="mb-4 text-2xl font-bold">Two Foundations, Seven Expressions</h3>
            <p className="text-xl leading-relaxed text-muted-foreground">
              Every value we hold flows from two foundational commitments: <strong className="text-foreground">People First</strong> and <strong className="text-foreground">Courage</strong>. People First means we put relationships, trust, and human dignity at the center of every decision. Courage means we take on the hard challenges, choose growth over comfort, and do what's right even when it's difficult. Together, these foundations shape how we show up every day.
            </p>
          </Card>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Left side: 7 Values (left-justified) */}
          <div className="lg:col-span-3 space-y-5">
            {values.map((value, index) => (
              <Card
                key={index}
                className="group border-border/40 bg-card/50 backdrop-blur transition-all duration-300 hover:border-accent/50 hover:bg-card/80 hover:shadow-lg focus-within:ring-2 focus-within:ring-accent focus-within:ring-offset-2 overflow-hidden"
              >
                <div className="flex gap-4 p-5">
                  <div className="flex-shrink-0">
                    <value.icon className="h-8 w-8 text-accent" />
                  </div>
                  <div className="flex-1">
                    <div className="mb-3">
                      <h3 className="mb-1 text-xl font-bold">{value.title}</h3>
                      <p className="text-sm font-medium text-accent">{value.subtitle}</p>
                    </div>
                    <p className="text-base leading-relaxed text-muted-foreground">{value.description}</p>
                  </div>
                </div>
                <div className="h-32 overflow-hidden -mx-5 -mb-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <img 
                    src={`/images/values/${value.title.toLowerCase().replace(/\s+/g, '-')}.jpg`}
                    alt={value.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
              </Card>
            ))}
          </div>

          {/* Right side: Vision and Mission (sticky) */}
          <div className="lg:col-span-2">
            <div className="lg:sticky lg:top-24 space-y-6">
              <Card className="border-border/40 bg-card/50 p-6 backdrop-blur transition-all duration-300 hover:shadow-lg">
                <h3 className="mb-3 text-2xl font-bold">Vision</h3>
                <p className="text-base leading-relaxed text-muted-foreground">
                  We envision a world where business infrastructure is as invisible and reliable as electricity - where every founder can build their dreams without sacrificing the relationships and moments that matter most. NineOneSix Systems will transform business ownership from a prison of endless tasks into a vehicle for passion, creativity, and human connection.
                </p>
              </Card>
              
              <Card className="border-border/40 bg-card/50 p-6 backdrop-blur transition-all duration-300 hover:shadow-lg">
                <h3 className="mb-3 text-2xl font-bold">Mission</h3>
                <p className="text-base leading-relaxed text-muted-foreground">
                  At NineOneSix Systems, our mission is to build a decentralized core utility layer, intentionally diluted across dozens of aligned owners to prevent concentrated power, safeguard against corruption, and foster resilience and innovation through broad, equitable equity distribution. From this foundation, we will spin off multiple sub-companies, some directly affiliated, others independent, each aligned with our vision, featuring concentrated ownership for dedicated operators and stakeholders, with non-universal overlap to promote expertise, accountability, and majority stakes, as we collectively reshape the future of business.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
