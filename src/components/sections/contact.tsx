export default function Contact() {
  return (
    <section id="contact" className="bg-muted py-16 sm:py-24">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Connect With Our Team
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            For all account-related inquiries, our dedicated support specialists are available 24/7 via the secure in-app chat. For partnership, media, or corporate inquiries, please direct your correspondence to the relevant department below.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8">
            <a href="mailto:press@revolut.com" className="text-xl font-semibold text-primary hover:underline">
              press@revolut.com
            </a>
            <a href="mailto:partnerships@revolut.com" className="text-xl font-semibold text-primary hover:underline">
              partnerships@revolut.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
