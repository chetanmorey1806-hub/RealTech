import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import EnquiryForm from '../components/EnquiryForm';
import { CTA } from '../components/Cards';
import { company } from '../data/site';
import Icon from '../components/Icon';

export default function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Talk to us"
        subtitle="Call, message on WhatsApp, or walk into the Hinjawadi office. Whichever you pick, you end up talking to someone who actually builds or teaches here."
        crumbs={[{ label: 'Contact' }]}
        actions={<>
          <a className="btn" href={`tel:${company.phone.replace(/\s/g, '')}`}><Icon name="phone" size={15} /> Call {company.phone}</a>
          <a className="btn ghost" href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noreferrer noopener"><Icon name="message-circle" size={15} /> WhatsApp</a>
        </>}
      />

      <section className="section">
        <div className="container">
          <div className="grid g4" style={{ marginBottom: 48 }}>
            {[
              { icon: 'map-pin', t: 'Pune Office', d: <>{company.address.line1}<br />{company.address.line2}</> },
              { icon: 'phone', t: 'Phone', d: <><a href={`tel:${company.phone.replace(/\s/g, '')}`}>{company.phone}</a><br /><a href={`tel:${company.phone2.replace(/\s/g, '')}`}>{company.phone2}</a></> },
              { icon: 'mail', t: 'Email', d: <><a href={`mailto:${company.email}`}>{company.email}</a><br /><a href={`mailto:${company.hrEmail}`}>{company.hrEmail}</a></> },
              { icon: 'clock', t: 'Business Hours', d: company.hours.map(([d, h]) => <span key={d} style={{ display: 'block' }}>{d}: {h}</span>) },
            ].map((c, i) => (
              <Reveal key={c.t} delay={i * 60} className="card">
                <div className="card-icon" aria-hidden><Icon name={c.icon} size={24} /></div>
                <h3>{c.t}</h3>
                <p className="muted small">{c.d}</p>
              </Reveal>
            ))}
          </div>

          <div className="contact-grid">
            <Reveal>
              <span className="eyebrow">Enquiry Form</span>
              <h2>Send us a message</h2>
              <p className="lead">
                Whether it is a course question, a project brief or a hiring enquiry — one form, one working
                day for a reply.
              </p>
              <div style={{ marginTop: 22 }}><EnquiryForm variant="general" /></div>
            </Reveal>

            <Reveal delay={100}>
              <div className="map-frame">
                <iframe
                  title="Real-Tech office location on Google Maps"
                  src={company.mapEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <div className="card" style={{ marginTop: 20 }}>
                <h3>Getting here</h3>
                <ul className="tick-list">
                  <li>10 minutes from Wakad bridge via the Hinjawadi road</li>
                  <li>Short walk from the Hinjawadi Phase 1 PMPML bus stop</li>
                  <li>Visitor parking available in the basement</li>
                  <li>Nearest landmark: Sai Icon IT Park, opposite the Phase 1 chowk</li>
                </ul>
                <div className="social" style={{ marginTop: 16 }}>
                  {company.social.map((s) => (
                    <a key={s.label} href={s.url} target="_blank" rel="noreferrer noopener" aria-label={s.label} title={s.label}><Icon name={s.icon} size={17} /></a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container narrow-container">
          <div className="section-head center">
            <span className="eyebrow">Quick answers</span>
            <h2>Common questions</h2>
          </div>
          {[
            ['Can I attend a class before paying?', 'Yes. Every course offers a free demo class in a live batch — not a sales presentation. Book one from the Book a Demo page.'],
            ['Do you offer EMI on course fees?', 'Yes, 2–3 interest-free instalments on most courses. There is a 10% discount on full upfront payment and 15% for groups of three or more.'],
            ['Are classes online or offline?', 'Both, in parallel. Every session is recorded regardless, and you can switch modes mid-batch if your schedule changes.'],
            ['Do you guarantee placement?', 'No, and be careful of anyone who does. We guarantee the support — resume, portfolio, mock interviews and unlimited interview calls until you are placed. Current placement rate is 92%.'],
            ['How much does a website or software project cost?', 'Indicative pricing is listed on each service page. The real number comes after a free 45-minute consultation and a written scope.'],
            ['Do you work with clients outside Pune?', 'Yes — we have delivered projects across India and in the Gulf. Client meetings run online with a live staging link throughout.'],
          ].map(([q, a]) => (
            <details key={q} className="faq">
              <summary>{q}</summary>
              <p className="muted">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <CTA
        title="Prefer to just come by?"
        text="Walk in during business hours. If you call ahead we will make sure a trainer is free to show you a live class."
        primary={{ to: '/book-demo', label: 'Book a demo class' }}
        secondary={{ to: '/training', label: 'Browse courses' }}
      />
    </>
  );
}
