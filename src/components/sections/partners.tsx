const partners = [
  { name: 'Visa', logo: <div className="text-2xl font-bold text-muted-foreground">VISA</div> },
  { name: 'Mastercard', logo: <div className="text-2xl font-bold text-muted-foreground">Mastercard</div> },
  { name: 'Google Pay', logo: <div className="text-2xl font-bold text-muted-foreground">Google Pay</div> },
  { name: 'Apple Pay', logo: <div className="text-2xl font-bold text-muted-foreground">Apple Pay</div> },
  { name: 'Stripe', logo: <div className="text-2xl font-bold text-muted-foreground">Stripe</div> },
  { name: 'Modulr', logo: <div className="text-2xl font-bold text-muted-foreground">Modulr</div> },
];

export default function Partners() {
  return (
    <section id="partners" className="bg-muted py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Our Distributed Rendering Network
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We partner with a distributed network of core technology and financial engines. This allows us to offload complex rendering tasks, ensuring every transaction is processed with maximum fidelity and security through a robust API pipeline.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6 items-center">
          {partners.map((partner) => (
            <div key={partner.name} className="flex justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all">
              {partner.logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
