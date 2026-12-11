import { getAbout, getClinic, getContact, getHome, getSettings } from '@/lib/content';
import { pageMetadata, siteUrl } from '@/lib/metadata';
import { jsonLd, whatsappUrl } from '@/lib/utils';
import { deliverableEmail } from '@/lib/contact';
import { EditorialImage } from '@/components/editorial-image';
import { PortableTextRenderer } from '@/components/portable-text';
import { ContactForm } from '@/components/contact-form';
import { Arrow } from '@/components/icons';
import { RevealHeading } from '@/components/reveal-heading';
import { HeroSlideshow, type HeroPhoto } from '@/components/hero-slideshow';
import { imageUrl } from '@/sanity/images';
import type { EditorialPhoto } from '@/lib/types';

/*
 * One-page home: hero → Sobre → Clínica → Contato.
 * Textos e Fragmentos estão ocultos por enquanto (ver next.config.ts).
 */
const heroTitle = 'Um espaço\npara escutar\no que insiste.';

const rafaelPortrait: EditorialPhoto = {
  localPath: '/images/rafael-rodrigues.webp',
  alt: 'Retrato em preto e branco de Rafael Rodrigues.',
};
const illustrativeInterior: EditorialPhoto = {
  localPath: '/images/clinica-escuta.webp',
  alt: 'Interior ilustrativo de um consultório, com poltrona, livros e luz natural.',
  hotspot: { x: 0.5, y: 0.55, width: 1, height: 1 },
};

export async function generateMetadata() {
  const [home, settings] = await Promise.all([getHome(), getSettings()]);
  return pageMetadata(
    home.homepageSEO?.title || settings.seoTitle || 'Rafael Rodrigues — Psicanálise',
    home.homepageSEO?.description ||
      settings.seoDescription ||
      'Um espaço para escutar o que insiste. Atendimento psicanalítico com Rafael Rodrigues.',
    '/',
    home.homepageSEO?.image || settings.ogImage || home.heroImage,
  );
}

export default async function HomePage() {
  const [home, about, clinic, contact, settings] = await Promise.all([
    getHome(),
    getAbout(),
    getClinic(),
    getContact(),
    getSettings(),
  ]);

  // Mantém o slideshow de hoje: sem galeria própria, usa as fotos dos textos em destaque.
  const gallery = home.heroGallery?.length
    ? home.heroGallery
    : (home.featuredArticles || []).slice(0, 2).map((article) => article.heroImage);
  const heroPhotos: HeroPhoto[] = Array.from(
    new Map(
      [home.heroImage, ...gallery]
        .filter((photo) => Boolean(imageUrl(photo)))
        .map((photo) => [
          photo?.asset?._ref || photo?.localPath,
          {
            src: imageUrl(photo, 2000)!,
            position: photo?.hotspot
              ? `${photo.hotspot.x * 100}% ${photo.hotspot.y * 100}%`
              : '60% center',
          },
        ]),
    ).values(),
  ).slice(0, 5);

  const portrait = about.portrait || rafaelPortrait;

  const email = contact.email || settings.email;
  const recipient = contact.formRecipient || email;
  const validRecipient = deliverableEmail(recipient) ? recipient : undefined;
  const whatsapp = whatsappUrl(contact.whatsapp || settings.whatsapp);

  return (
    <div className="onepage">
      <section className="hero ink-surface">
        <HeroSlideshow photos={heroPhotos} />
        <div className="hero-photo-treatment" aria-hidden="true" />
        <div className="hero-brush" aria-hidden="true" />
        <div className="hero-readability" aria-hidden="true" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">Rafael Rodrigues · Psicanálise</p>
            <RevealHeading text={heroTitle} />
            <p className="hero-subtitle">
              {home.heroSubtitle || 'Escuta, pensamento\ne vida urbana.'}
            </p>
            <div className="hero-actions">
              <a className="editorial-action" href="#contato" data-magnetic>
                Agendar conversa
                <Arrow />
              </a>
              <a
                className="editorial-action editorial-action-secondary"
                href="#sobre"
                data-magnetic
              >
                Conhecer
                <Arrow />
              </a>
            </div>
          </div>
          <div className="hero-footnote">
            <span>Um espaço de escrita e escuta</span>
          </div>
        </div>
      </section>

      <section id="sobre" className="onepage-section about-block" aria-labelledby="sobre-title">
        <div className="container about-block-layout">
          <EditorialImage
            image={portrait}
            className="about-block-portrait"
            ratio={0.82}
            reveal="vertical"
            sizes="(max-width: 800px) 90vw, 40vw"
          />
          <div className="about-block-copy">
            <span className="eyebrow section-eyebrow" data-reveal>
              Sobre
            </span>
            <h2 id="sobre-title" data-reveal>
              {about.title || 'Rafael Rodrigues'}
            </h2>
            {about.intro && (
              <p className="about-block-intro" data-reveal>
                {about.intro}
              </p>
            )}
            <div className="about-block-body" data-reveal>
              <PortableTextRenderer value={about.biography} />
              {!about.biography?.length && (
                <p className="empty-state">Este percurso será apresentado em breve.</p>
              )}
            </div>
            {Boolean(about.trainingItems?.length) && (
              <div className="about-block-training">
                <h3>Formação e percurso</h3>
                {about.trainingItems?.map((item) => (
                  <div key={item._key}>
                    <h4>{item.title}</h4>
                    <p>{item.detail}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section
        id="clinica"
        className="onepage-section clinic-block"
        aria-labelledby="clinica-title"
      >
        <div className="container clinic-block-inner">
          <h2 id="clinica-title" className="eyebrow section-eyebrow" data-reveal>
            {clinic.title || 'Clínica'}
          </h2>
          <div className="clinic-visual">
            <div className="clinic-photo-wrap">
              <EditorialImage
                image={clinic.heroImage || illustrativeInterior}
                className="clinic-hero-photo"
                ratio={1.5}
                sizes="(max-width: 700px) 92vw, 1000px"
                reveal="vertical"
                depth
              />
            </div>
            <blockquote className="clinic-glass" data-reveal data-reveal-delay="0.3">
              <span className="clinic-quote-mark" aria-hidden="true">
                “
              </span>
              <p>
                {clinic.heroQuote || 'Nem tudo o que sentimos se explica. Mas pode ser escutado.'}
              </p>
              <footer>
                {clinic.heroQuoteCaption || 'A clínica como possibilidade de outra narrativa.'}
              </footer>
            </blockquote>
          </div>
          <div className="clinic-block-details">
            {Boolean(clinic.modalities?.length) && (
              <ul className="clinic-modalities" data-reveal>
                {clinic.modalities?.map((item) => (
                  <li key={item}>
                    <span className="clinic-modality-name">{item}</span>
                    {clinic.city && item.toLowerCase() === 'presencial' && (
                      <span className="meta">{clinic.city}</span>
                    )}
                  </li>
                ))}
              </ul>
            )}
            {Boolean(clinic.body?.length) && (
              <div className="clinic-block-body" data-reveal>
                <PortableTextRenderer value={clinic.body} />
              </div>
            )}
          </div>
        </div>
      </section>

      <section
        id="contato"
        className="onepage-section contact-block"
        aria-labelledby="contato-title"
      >
        <div className="container">
          <div className="contact-block-heading">
            <span className="eyebrow section-eyebrow" data-reveal>
              Uma primeira palavra
            </span>
            <h2 id="contato-title" data-reveal>
              {contact.title || 'Contato'}
            </h2>
            <p data-reveal>{contact.intro || 'Uma conversa pode começar\ncom algumas palavras.'}</p>
          </div>
          <div className="contact-layout">
            <aside className="contact-details">
              {clinic.contactText && <p className="contact-note">{clinic.contactText}</p>}
              {deliverableEmail(email) && (
                <a className="text-link" href={`mailto:${email}`}>
                  {email}
                  <Arrow diagonal />
                </a>
              )}
              {whatsapp && (
                <a className="text-link" href={whatsapp} target="_blank" rel="noreferrer">
                  WhatsApp
                  <Arrow diagonal />
                </a>
              )}
              {settings.enderecoOpcional && <p>{settings.enderecoOpcional}</p>}
            </aside>
            {contact.formEnabled !== false && (
              <ContactForm
                recipient={validRecipient}
                directDelivery={Boolean(
                  process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL && validRecipient,
                )}
              />
            )}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: 'Rafael Rodrigues',
            url: siteUrl,
          }),
        }}
      />
    </div>
  );
}
