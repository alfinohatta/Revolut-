export default function Contact() {
  return (
    <section id="contact" className="bg-muted py-16 sm:py-24">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Get in Touch
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            The fastest way to get help with your account is through our 24/7 in-app chat with a dedicated support agent. For other inquiries, please use the appropriate email address below.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8">
            <a href="mailto:media@revolut.com" className="text-xl font-semibold text-primary hover:underline">
              media@revolut.com
            </a>
            <a href="mailto:bd@revolut.com" className="text-xl font-semibold text-primary hover:underline">
              bd@revolut.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
