import { Flower2, ExternalLink } from 'lucide-react';

const GOV_URL = 'https://www.taipofire.gov.hk/eng/press.html';

const Remembrance = () => (
  <div className="min-h-screen bg-background text-foreground flex flex-col">
    <main className="flex-1 flex items-center justify-center px-6 py-16">
      <div className="max-w-2xl w-full text-center space-y-10">
        <Flower2 className="w-12 h-12 mx-auto text-muted-foreground" strokeWidth={1.25} aria-hidden="true" />

        <section className="space-y-4">
          <h1 className="text-3xl sm:text-4xl font-serif tracking-wide">In Loving Memory</h1>
          <p className="text-xl font-serif text-muted-foreground">永遠懷念</p>
          <p className="text-base leading-relaxed text-muted-foreground">
            We remember the lives lost in the Tai Po Wang Fuk Court fire of 26 November 2025 —
            residents, neighbours, a firefighter who gave his life, and the domestic workers
            who called Hong Kong home. Our hearts are with their families and all who grieve.
          </p>
          <p className="text-base leading-relaxed text-muted-foreground">
            我們沉痛悼念2025年11月26日大埔宏福苑火災中不幸罹難的每一位，並向所有家屬及受影響人士致以深切慰問。
          </p>
        </section>

        <div className="h-px w-24 mx-auto bg-border" />

        <section className="rounded-lg border border-border bg-card p-6 space-y-3" role="status">
          <h2 className="text-lg font-semibold">This site has been shut down</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            In accordance with a government request, Tai Po Fire Relief is no longer providing
            information or services. For the latest official updates, please visit the HKSAR
            Government website.
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            應政府要求，本網站已停止運作。如需最新官方資訊，請瀏覽特區政府網站。
          </p>
          <a
            href={GOV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
          >
            taipofire.gov.hk <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </section>
      </div>
    </main>
    <footer className="py-6 text-center text-xs text-muted-foreground">Rest in peace · 安息</footer>
  </div>
);

export default Remembrance;
