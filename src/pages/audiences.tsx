import React from 'react';
import {
  CallButton, CarGrid, CheckList, Container, CtaBand, FaqList, H2, LinkCards, PageHeader, Prose, RateNote, Section,
  TrustPanel, WhatsAppButton,
} from '../components/ui';
import { AUDIENCE_PAGES, AudiencePage, HUBS, Hub } from '../content/audiences';
import type { NativePage } from '../content/native';
import { CARS, carName, carPath, getCar } from '../data/cars';
import { CATEGORIES, categoryPath } from '../content/categories';
import { BUSINESS, aed, whatsappLink } from '../site/business';
import type { Crumb } from '../site/schema';

/** Link text for a related path, taken from whichever page owns it. */
function labelFor(path: string): string {
  const own = [...AUDIENCE_PAGES, ...HUBS].find((p) => p.path === path);
  if (own) return own.h1;
  const category = CATEGORIES.find((c) => categoryPath(c.slug) === path);
  if (category) return category.h1;
  return 'This page in your language';
}

export const AudiencePageView: React.FC<{ page: AudiencePage; crumbs: Crumb[] }> = ({ page, crumbs }) => (
  <>
    <PageHeader crumbs={crumbs} h1={page.h1} lead={page.lead}>
      <div className="flex flex-col sm:flex-row gap-3 mt-6">
        <WhatsAppButton message={`Hello Najd Rent a Car, I am interested in: ${page.h1}.`} />
        <CallButton />
      </div>
    </PageHeader>
    <Container>
      <Section>
        <H2>Cars often chosen</H2>
        <CarGrid cars={page.cars.map(getCar)} />
        <RateNote />
      </Section>
      {page.sections.map((s) => (
        <Section key={s.heading}>
          <H2>{s.heading}</H2>
          <Prose paragraphs={s.paragraphs} />
        </Section>
      ))}
      <Section>
        <H2>{page.checklist.heading}</H2>
        <CheckList items={page.checklist.items} />
      </Section>
      <Section>
        <H2>Questions</H2>
        <FaqList faqs={page.faqs} />
      </Section>
      <Section>
        <H2>Related pages</H2>
        <LinkCards links={page.related.map((href) => ({ href, label: labelFor(href) }))} />
      </Section>
      <Section>
        <CtaBand heading="Tell us your dates" message={`Hello Najd Rent a Car, I would like a quote: ${page.h1}.`} />
      </Section>
      <Section>
        <TrustPanel />
      </Section>
    </Container>
  </>
);

export const HubView: React.FC<{ hub: Hub; crumbs: Crumb[] }> = ({ hub, crumbs }) => (
  <>
    <PageHeader crumbs={crumbs} h1={hub.h1} lead={hub.lead} />
    <Container>
      <Section>
        <Prose paragraphs={hub.paragraphs} />
      </Section>
      {hub.groups.map((group) => (
        <Section key={group.heading}>
          <H2>{group.heading}</H2>
          <LinkCards links={group.links} />
        </Section>
      ))}
      <Section>
        <TrustPanel />
      </Section>
    </Container>
  </>
);

const NATIVE_CARS = ['nissan-sunny', 'mitsubishi-asx', 'mitsubishi-xpander', 'audi-a6', 'range-rover-vogue', 'cadillac-escalade', 'chevrolet-suburban'];

export const NativePageView: React.FC<{ page: NativePage }> = ({ page }) => {
  const t = page.labels;
  const cars = NATIVE_CARS.map((slug) => CARS.find((c) => c.slug === slug)!);
  const align = page.lang === 'ar' ? 'text-right' : 'text-left';
  return (
    <div lang={page.lang} dir={page.lang === 'ar' ? 'rtl' : 'ltr'}>
      <Container className="py-8 sm:py-12">
        <p className="mb-4 text-sm">
          <a href={page.enPath} hrefLang="en" className="underline underline-offset-4">{t.english}</a>
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">{page.h1}</h1>
        <p className="text-base sm:text-lg text-slate-600 mt-4 leading-relaxed">{page.lead}</p>
        <div className="flex flex-col sm:flex-row gap-3 mt-6">
          <a href={whatsappLink(page.message)} className="px-5 py-3 bg-[#C5221F] text-white font-bold text-sm rounded-xl text-center">{t.whatsapp}</a>
          <a href={`tel:${BUSINESS.phoneE164}`} className="px-5 py-3 border border-slate-300 font-bold text-sm rounded-xl text-center">{t.call}</a>
        </div>
      </Container>
      <Container>
        {page.sections.map((s) => (
          <Section key={s.heading}>
            <H2>{s.heading}</H2>
            <p className="leading-relaxed text-slate-700 max-w-3xl">{s.text}</p>
          </Section>
        ))}
        <Section>
          <H2>{t.cars}</H2>
          <div className="overflow-x-auto bg-white border border-slate-200 rounded-2xl">
            <table className="w-full text-sm">
              <thead>
                <tr className={`${align} border-b border-slate-200`}>
                  <th scope="col" className="px-4 py-3">{t.car}</th>
                  <th scope="col" className="px-4 py-3">{t.day}</th>
                  <th scope="col" className="px-4 py-3">{t.month}</th>
                </tr>
              </thead>
              <tbody>
                {cars.map((car) => (
                  <tr key={car.slug} className="border-b border-slate-100 last:border-0">
                    <th scope="row" className={`px-4 py-3 ${align}`}><a href={carPath(car)} dir="ltr">{carName(car)}</a></th>
                    <td className="px-4 py-3"><bdi>{car.rates?.day ? aed(car.rates.day) : t.ask}</bdi></td>
                    <td className="px-4 py-3"><bdi>{car.rates ? aed(car.rates.month) : t.ask}</bdi></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
        <Section>
          <H2>{t.faq}</H2>
          {page.faqs.map((f) => (
            <div key={f.q} className="mb-4">
              <h3 className="font-bold">{f.q}</h3>
              <p className="text-slate-700">{f.a}</p>
            </div>
          ))}
        </Section>
        <Section>
          <p>{t.company}</p>
          <p className="mt-2 flex gap-5">
            <a href="/licence/" className="underline underline-offset-4">{t.licence}</a>
            <a href="/reviews/" className="underline underline-offset-4">{t.reviews}</a>
          </p>
        </Section>
      </Container>
    </div>
  );
};
