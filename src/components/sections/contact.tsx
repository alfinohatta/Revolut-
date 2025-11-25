export default function Contact() {
  return (
    <section id="contact" className="bg-muted py-16 sm:py-24">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            We're Here to Help, 24/7
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Have a question or need assistance? Our award-winning customer support team is available around the clock directly within the Revolut app. For business, press, or other specific inquiries, please reach out to the appropriate email below. We're always ready to connect.
          </p>
          <div className="mt-8 flex justify-center gap-8">
            <a href="mailto:support@revolut.com" className="text-xl font-semibold text-primary hover:underline">
              support@revolut.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
