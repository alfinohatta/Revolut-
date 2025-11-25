export default function Contact() {
  return (
    <section id="contact" className="bg-muted py-16 sm:py-24">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Get in Touch
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            For the fastest support, please use our 24/7 in-app chat. For other inquiries, you can reach out to us, and we'll get back to you as soon as possible.
          </p>
          <div className="mt-8">
            <a href="mailto:support@revolut.com" className="text-xl font-semibold text-primary hover:underline">
              support@revolut.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
