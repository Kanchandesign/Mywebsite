import { contactEmail } from './homeData'
import { Button, CircleText } from './ui'

function Footer() {
  return (
    <footer className="h-footer" id="contact">
      <div className="h-footer__inner">
        <a className="h-badge h-badge--yellow h-footer__badge" href={`mailto:${contactEmail}`} aria-label="I’m looking for my next full-time product design role. Email me">
          <CircleText text="– LOOKING FOR MY NEXT – PRODUCT DESIGN ROLE " size={100} fontSize={7.6} fontWeight={700} />
          <img className="h-badge__icon" src="/home/footer-envelope.svg" alt="" width="28" height="19" />
        </a>

        <div className="h-footer__main">
          <img src="/home/footer-bubble.svg" alt="" width="79" height="61" aria-hidden="true" />
          <h2 className="h-footer__title">Let&apos;s talk about your project.</h2>
          <p className="h-footer__lead">
            Got a project in mind? Let&apos;s create something great.
            <br />
            We can transform that idea into real product.
          </p>
          <div className="h-footer__cta">
            <Button href={`mailto:${contactEmail}`}>Get in Touch</Button>
            <img className="h-footer__arrow" src="/home/footer-arrow.svg" alt="" width="43" height="36" aria-hidden="true" />
            <p className="h-footer__note" aria-hidden="true">
              and make it
              <br />
              real together
            </p>
          </div>
        </div>

        <div className="h-footer__bottom">
          <p>© {new Date().getFullYear()} Kanchan Singh. All rights reserved.</p>
          <nav className="h-footer__nav" aria-label="Footer">
            <a href="#work">Portfolio</a>
            <a href="#about-me">About Me</a>
          </nav>
        </div>
      </div>
    </footer>
  )
}

export default Footer
