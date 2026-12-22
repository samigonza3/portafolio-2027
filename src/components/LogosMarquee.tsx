import { companies } from '../data/trayectoria';

// Barra de logos de marcas con scroll infinito.
export default function LogosMarquee() {
  return (
    <div className="marquee">
      <div className="marquee-track marquee-track--slow">
        {[0, 1].map((rep) => (
          <div key={rep} className="flex items-center gap-4 shrink-0 pr-4">
            {companies.map((company, index) => (
              <div
                key={`${rep}-${index}`}
                className={`flex items-center justify-center p-6 border border-star-light/15 rounded-card h-24 w-40 shrink-0 ${
                  company.bg ? '' : 'bg-frost/95'
                }`}
                style={company.bg ? { backgroundColor: company.bg } : undefined}
                title={company.name}
              >
                <img
                  src={company.logo}
                  alt={company.name}
                  className={`${company.bg ? 'max-h-16' : 'max-h-12'} max-w-full object-contain`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
