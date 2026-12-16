function Quote() {
  return (
    <section className="h-quote" aria-label="Design philosophy">
      <div className="h-quote__band">
        <p className="h-quote__text">
          I believe great products aren&apos;t defined by beautiful interfaces—they&apos;re defined by how effortlessly
          they help people accomplish meaningful goals
        </p>
        <img className="h-quote__deco" src="/home/quote-decoration.svg" alt="" aria-hidden="true" />
      </div>
      <div className="h-quote__art">
        <img
          src="/home/quote-illustration.png"
          alt="3D illustration of a designer sketching on a tablet beside a flowing pastel river"
          loading="lazy"
        />
      </div>
    </section>
  )
}

export default Quote
