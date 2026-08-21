import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { company } from '../data/site';
import { KEYS, addToList, getItem, setItem } from '../lib/storage';
import './widgets.css';
import Icon, { WhatsAppIcon } from './Icon';

const quickReplies = [
  { q: 'Course fees & duration', a: 'Fees start at ₹7,000 for Advanced Excel and go up to ₹55,000 for the AI programme. Every course page lists its exact fee, duration and EMI option. Which one are you looking at?' },
  { q: 'Do you provide placement?', a: 'Yes. Resume building, LinkedIn and GitHub setup, mock interviews and unlimited interview calls until you are placed. Our current placement rate is 92%.' },
  { q: 'Online or offline?', a: 'Both. Every batch runs live online and offline at our Hinjawadi office, and all sessions are recorded for you either way.' },
  { q: 'Book a free demo class', a: 'Happy to arrange one. Head to the Book a Demo page or send us your name, number and course on WhatsApp and we will confirm a slot.' },
  { q: 'I need a website / software', a: 'Tell us what you are trying to build and we will suggest the smallest thing that solves it. Our Services page lists indicative pricing for each type.' },
  { q: 'Talk to a human', a: `Of course — call ${company.phone} between 9:30 AM and 7:30 PM, or tap the WhatsApp button and we will reply right away.` },
];

export default function FloatingWidgets() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState(() => getItem(KEYS.chat, [
    { from: 'bot', text: 'Hi 👋 Welcome to Real-Tech. Ask about a course, a project, or placements — or pick a question below.' },
  ]));
  const [text, setText] = useState('');
  const [showTop, setShowTop] = useState(false);
  const endRef = useRef(null);
  const logged = useRef(false);

  useEffect(() => { setItem(KEYS.chat, msgs.slice(-30)); endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs]);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const push = (from, t) => setMsgs((m) => [...m, { from, text: t }]);

  const answer = (userText) => {
    const t = userText.toLowerCase();
    const matched = quickReplies.find((r) => r.q.toLowerCase() === t);
    if (matched) return matched.a;
    if (/fee|price|cost|charge/.test(t)) return quickReplies[0].a;
    if (/placement|job|hire|salary/.test(t)) return quickReplies[1].a;
    if (/online|offline|batch|timing|weekend/.test(t)) return quickReplies[2].a;
    if (/demo|trial|free class/.test(t)) return quickReplies[3].a;
    if (/website|app|software|erp|project|develop/.test(t)) return quickReplies[4].a;
    if (/intern/.test(t)) return 'We run seven internship tracks from 45 days to 6 months, online and offline. The Internships page has the full list and an application form.';
    if (/certificate|verify/.test(t)) return 'Every certificate carries a number you can check on our Verify Certificate page. Try RT-2026-0001 to see how it works.';
    return `Thanks for asking. A counsellor can answer that properly — call ${company.phone} or leave your number on the Contact page and we will call you back within a working day.`;
  };

  const send = (value) => {
    const v = (value ?? text).trim();
    if (!v) return;
    push('user', v);
    setText('');
    // Only the opening question becomes a lead — later messages would just be noise.
    if (!logged.current) {
      logged.current = true;
      addToList(KEYS.leads, { name: 'Live chat visitor', email: '-', phone: '-', interest: v, type: 'chat', message: v });
    }
    setTimeout(() => push('bot', answer(v)), 550);
  };

  const waLink = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent('Hi Real-Tech, I would like to know more about your courses/services.')}`;

  return (
    <>
      <div className="floats">
        {showTop && (
          <button className="float-btn top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" title="Back to top"><Icon name="arrow-up" size={20} /></button>
        )}
        <Link to="/book-demo" className="float-btn demo" title="Book a free demo class" aria-label="Book a free demo class"><Icon name="graduation-cap" size={22} /></Link>
        <button className={`float-btn chat ${open ? 'is-open' : ''}`} onClick={() => setOpen((o) => !o)} aria-label={open ? 'Close chat' : 'Open live chat'} title="Live chat">
          <Icon name={open ? "x" : "message-circle"} size={22} />
        </button>
        <a className="float-btn wa" href={waLink} target="_blank" rel="noreferrer noopener" aria-label="Chat on WhatsApp" title="Chat on WhatsApp">
          <WhatsAppIcon size={26} />
        </a>
      </div>

      {open && (
        <div className="chat-panel" role="dialog" aria-label="Live chat">
          <div className="chat-head">
            <div className="chat-avatar" aria-hidden>RT</div>
            <div>
              <strong>Real-Tech Support</strong>
              <span className="chat-status">● Typically replies in a few minutes</span>
            </div>
            <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Close chat"><Icon name="x" size={17} /></button>
          </div>

          <div className="chat-body">
            {msgs.map((m, i) => (
              <div key={i} className={`bubble ${m.from}`}>{m.text}</div>
            ))}
            <div ref={endRef} />
            <div className="chat-quick">
              {quickReplies.map((r) => (
                <button key={r.q} className="chip" onClick={() => send(r.q)}>{r.q}</button>
              ))}
            </div>
          </div>

          <form className="chat-foot" onSubmit={(e) => { e.preventDefault(); send(); }}>
            <input className="input" value={text} onChange={(e) => setText(e.target.value)} placeholder="Type your question…" aria-label="Your message" />
            <button className="btn sm" type="submit">Send</button>
          </form>
        </div>
      )}
    </>
  );
}
