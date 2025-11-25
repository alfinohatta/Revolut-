const partners = [
  { name: 'Partner A', logo: <svg className="w-full h-8 text-muted-foreground" fill="currentColor" viewBox="0 0 100 30"><text x="50" y="20" textAnchor="middle" fontSize="12">PARTNER A</text></svg> },
  { name: 'Partner B', logo: <svg className="w-full h-8 text-muted-foreground" fill="currentColor" viewBox="0 0 100 30"><text x="50" y="20" textAnchor="middle" fontSize="12">PARTNER B</text></svg> },
  { name: 'Partner C', logo: <svg className="w-full h-8 text-muted-foreground" fill="currentColor" viewBox="0 0 100 30"><text x="50" y="20" textAnchor="middle" fontSize="12">PARTNER C</text></svg> },
  { name: 'Partner D', logo: <svg className="w-full h-8 text-muted-foreground" fill="currentColor" viewBox="0 0 100 30"><text x="50" y="20" textAnchor="middle" fontSize="12">PARTNER D</text></svg> },
  { name: 'Partner E', logo: <svg className="w-full h-8 text-muted-foreground" fill="currentColor" viewBox="0 0 100 30"><text x="50" y="20" textAnchor="middle" fontSize="12">PARTNER E</text></svg> },
  { name: 'Partner F', logo: <svg className="w-full h-8 text-muted-foreground" fill="currentColor" viewBox="0 0 100 30"><text x="50" y="20" textAnchor="middle" fontSize="12">PARTNER F</text></svg> },
];

export default function Partners() {
  return (
    <section id="partners" className="bg-muted py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Trusted by Leading Companies
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We partner with the best to bring you a world-class financial experience.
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
