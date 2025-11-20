export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border/40 pt-32 pb-24 bg-gradient-to-b from-background via-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight text-balance md:text-7xl">
            Values, Vision, and Ventures
          </h1>
          <div className="mb-12 space-y-4">
            <p className="text-3xl font-bold text-foreground md:text-4xl">
              Welcome to The Bureau.
            </p>
            <p className="text-xl text-muted-foreground text-balance md:text-2xl">
              This is what we're working on. Every company, every crazy idea, every late-night breakthrough - if we're building it and it's changing how business works, it lives here.<br></br>If you're reading this, we want you to be a part of what we're building.
            </p>
          </div>
        </div>
        
        {/* Hero Image */}
        <div className="mt-16 mx-auto max-w-6xl px-4">
          <div className="relative overflow-hidden rounded-xl shadow-2xl">
            <img 
              src="/images/hero/hero-image.jpg" 
              alt="The Bureau team and workspace" 
              className="w-full h-auto object-cover"
              style={{ maxHeight: '600px' }}
              onError={(e) => {
                e.currentTarget.src = "/placeholder.jpg";
              }}
            />
          </div>
        </div>
      </div>

      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
    </section>
  )
}
