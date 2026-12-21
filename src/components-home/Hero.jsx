import HeroIllustration from './illustrations/HeroIllustration'
import { IllustrationDefs } from './illustrations/parts'

function Hero() {
  return (
    <section className="h-hero" id="top">
      <div className="h-hero__inner">
        <h1 className="h-hero__title">
          <span>Hello! I&apos;m Kanchan,</span>
          <span>a Product designer.</span>
        </h1>
        <p className="h-hero__lead">
          I specialize in designing <strong>AI-powered products</strong>, <strong>SaaS platforms</strong>, and{' '}
          <strong>enterprise experiences</strong> that transform complex workflows into intuitive, scalable solutions.
        </p>

        <div className="h-hero__deco h-hero__badge h-hero__badge--left" aria-hidden="true">
          <span className="h-hero__pill h-hero__pill--blue">User Experience Design</span>
          <img className="h-hero__badge-sparkle" src="/home/hero-badge-left-sparkle.svg" alt="" width="33" height="40" />
          <img className="h-hero__badge-lines-left" src="/home/hero-badge-left-lines.svg" alt="" width="17" height="22" />
        </div>
        <div className="h-hero__deco h-hero__badge h-hero__badge--right" aria-hidden="true">
          <span className="h-hero__pill h-hero__pill--pink">User Interface Design</span>
          <img className="h-hero__badge-hand" src="/home/hero-badge-right-hand.svg" alt="" width="21" height="26" />
          <img className="h-hero__badge-lines-right" src="/home/hero-badge-right-lines.svg" alt="" width="26" height="24" />
        </div>
        <img className="h-hero__deco h-hero__pen" src="/home/hero-pen.svg" alt="" width="76" height="76" aria-hidden="true" />
        <img className="h-hero__deco h-hero__coffee" src="/home/hero-coffee.svg" alt="" width="46" height="74" aria-hidden="true" />
      </div>

      <div className="h-hero__art">
        <IllustrationDefs />
        <HeroIllustration />
      </div>
    </section>
  )
}

export default Hero
