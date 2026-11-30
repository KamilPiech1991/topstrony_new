// Rezerwacja konsultacji: wolne terminy (/api/slots) i zapis (/api/book).
// Zmienne w Cloudflare Pages → topstrony → Settings → Variables and secrets:
//   GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REFRESH_TOKEN (sekrety) – dostęp do Kalendarza Google Kamila
//   GOOGLE_CALENDAR_ID (opcjonalnie, domyślnie "primary", czyli kalendarz konta, które dało zgodę)
//   RESEND_API_KEY – maile z potwierdzeniem; BOOKING_FROM (domyślnie "top.strony <konsultacje@topstrony.pl>"), BOOKING_TO (domyślnie kamil.piech.91@gmail.com)
// Bez Google: wszystkie godziny w dni robocze są wolne, a rezerwacja idzie mailem i do formularza Netlify.
const TZ = 'Europe/Warsaw';
const HOURS = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19];
const LEN_MIN = 60;
const NOTICE_H = 3; // najwcześniej 3 godziny od teraz
const HORIZON_D = 56; // 8 tygodni do przodu
const HOLIDAYS = ['2026-12-24', '2026-12-25', '2026-12-26', '2026-12-31', '2027-01-01', '2027-01-06', '2027-03-28', '2027-03-29', '2027-05-01', '2027-05-03', '2027-05-16', '2027-05-27', '2027-08-15', '2027-11-01', '2027-11-11', '2027-12-24', '2027-12-25', '2027-12-26'];
const TOPICS = ['Strona www', 'Sklep internetowy', 'SEO i Mapy Google', 'Google Ads', 'Meta Ads', 'Social media', 'Logo i branding', 'Jeszcze nie wiem'];
const NETLIFY_FORMS = 'https://topstrony-2026.netlify.app/';

const clip = (s, n) => String(s ?? '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// przesunięcie strefy Europe/Warsaw (w minutach) dla danej chwili
function tzOffset(date) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: TZ, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).formatToParts(date).map((x) => [x.type, x.value]));
  const asUtc = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
  return Math.round((asUtc - date.getTime()) / 60000);
}
// "2026-12-04", 10 → Date (UTC) odpowiadająca 10:00 czasu polskiego
function warsawToDate(ymd, hour) {
  const [y, m, d] = ymd.split('-').map(Number);
  const guess = new Date(Date.UTC(y, m - 1, d, hour, 0, 0));
  return new Date(guess.getTime() - tzOffset(guess) * 60000);
}
function warsawYmd(date) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);
}
function addDays(ymd, n) {
  const [y, m, d] = ymd.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}
const dow = (ymd) => new Date(ymd + 'T12:00:00Z').getUTCDay();
const workday = (ymd) => dow(ymd) !== 0 && dow(ymd) !== 6 && !HOLIDAYS.includes(ymd);

const googleOn = (env) => !!(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET && env.GOOGLE_REFRESH_TOKEN);
async function googleToken(env) {
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: env.GOOGLE_CLIENT_ID, client_secret: env.GOOGLE_CLIENT_SECRET, refresh_token: env.GOOGLE_REFRESH_TOKEN, grant_type: 'refresh_token' }),
  });
  if (!r.ok) throw new Error('google-token ' + r.status);
  return (await r.json()).access_token;
}
const calId = (env) => env.GOOGLE_CALENDAR_ID || 'primary';
async function busyRanges(env, token, from, to) {
  const r = await fetch('https://www.googleapis.com/calendar/v3/freeBusy', {
    method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ timeMin: from.toISOString(), timeMax: to.toISOString(), timeZone: TZ, items: [{ id: calId(env) }] }),
  });
  if (!r.ok) throw new Error('google-freebusy ' + r.status);
  const d = await r.json();
  const cal = Object.values(d.calendars || {})[0] || {};
  return (cal.busy || []).map((b) => [new Date(b.start).getTime(), new Date(b.end).getTime()]);
}
const overlaps = (s, e, busy) => busy.some(([bs, be]) => s < be && e > bs);

export async function slots(env) {
  const now = Date.now();
  const today = warsawYmd(new Date(now));
  const end = addDays(today, HORIZON_D);
  let busy = [];
  let live = false;
  if (googleOn(env)) {
    try { busy = await busyRanges(env, await googleToken(env), new Date(now), warsawToDate(end, 23)); live = true; } catch (e) { /* bez Google pokazujemy grafik */ }
  }
  const days = {};
  for (let i = 0; i <= HORIZON_D; i++) {
    const ymd = addDays(today, i);
    if (!workday(ymd)) continue;
    const free = [];
    for (const h of HOURS) {
      const s = warsawToDate(ymd, h).getTime();
      const e = s + LEN_MIN * 60000;
      if (s < now + NOTICE_H * 3600000) continue;
      if (!overlaps(s, e, busy)) free.push(String(h).padStart(2, '0') + ':00');
    }
    days[ymd] = free;
  }
  return { tz: TZ, today, until: end, live, days };
}

function ics({ uid, start, end, title, desc, loc }) {
  const f = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const t = (s) => String(s).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/[,;]/g, (c) => '\\' + c);
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//top.strony//konsultacje//PL', 'METHOD:PUBLISH', 'BEGIN:VEVENT', `UID:${uid}@topstrony.pl`, `DTSTAMP:${f(new Date())}`, `DTSTART:${f(start)}`, `DTEND:${f(end)}`, `SUMMARY:${t(title)}`, `DESCRIPTION:${t(desc)}`, `LOCATION:${t(loc)}`, 'BEGIN:VALARM', 'TRIGGER:-PT1H', 'ACTION:DISPLAY', 'DESCRIPTION:Konsultacja top.strony', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
}
function gcalLink({ start, end, title, desc, loc }) {
  const f = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  return 'https://calendar.google.com/calendar/render?' + new URLSearchParams({ action: 'TEMPLATE', text: title, dates: `${f(start)}/${f(end)}`, details: desc, location: loc, ctz: TZ }).toString();
}
const dayLabel = (start) => new Intl.DateTimeFormat('pl-PL', { timeZone: TZ, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(start);
const hourLabel = (d) => new Intl.DateTimeFormat('pl-PL', { timeZone: TZ, hour: '2-digit', minute: '2-digit' }).format(d);

async function resend(env, msg) {
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST', headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: env.BOOKING_FROM || 'top.strony <konsultacje@topstrony.pl>', ...msg }),
  });
  return r.ok;
}
const b64 = (s) => { const b = new TextEncoder().encode(s); let r = ''; for (const x of b) r += String.fromCharCode(x); return btoa(r); };

export async function book(env, body, request) {
  if (body.website) return { status: 200, data: { ok: true } }; // pułapka na boty
  const date = clip(body.date, 10), time = clip(body.time, 5);
  const name = clip(body.name, 80), email = clip(body.email, 120).toLowerCase(), phone = clip(body.phone, 30);
  const company = clip(body.company, 120), msg = clip(body.message, 800);
  const form = body.form === 'tel' ? 'tel' : 'meet';
  const topics = (Array.isArray(body.topics) ? body.topics : []).filter((t) => TOPICS.includes(t)).slice(0, 8);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:00$/.test(time)) return { status: 400, data: { error: 'termin' } };
  if (name.length < 2) return { status: 400, data: { error: 'name' } };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { status: 400, data: { error: 'email' } };
  if (phone.replace(/\D/g, '').length < 9) return { status: 400, data: { error: 'phone' } };
  if (!topics.length) return { status: 400, data: { error: 'topics' } };
  if (!body.consent) return { status: 400, data: { error: 'consent' } };
  const hour = +time.slice(0, 2);
  if (!HOURS.includes(hour) || !workday(date)) return { status: 409, data: { error: 'taken' } };
  const start = warsawToDate(date, hour), end = new Date(start.getTime() + LEN_MIN * 60000);
  if (start.getTime() < Date.now() + NOTICE_H * 3600000 || start.getTime() > Date.now() + (HORIZON_D + 1) * 86400000) return { status: 409, data: { error: 'taken' } };

  const uid = crypto.randomUUID();
  const title = `Konsultacja top.strony: ${name}`;
  const formTxt = form === 'meet' ? 'Google Meet (wideo)' : `telefon: zadzwonimy na ${phone}`;
  const desc = `Bezpłatna konsultacja z Kamilem Piechem (top.strony).\nTemat: ${topics.join(', ')}\nForma: ${formTxt}\n\nKlient: ${name}${company ? ' (' + company + ')' : ''}\nE-mail: ${email}\nTelefon: ${phone}${msg ? '\n\nO projekcie: ' + msg : ''}\n\nZmiana terminu: 501 784 882 lub odpowiedz na maila.`;
  let meet = '', calendar = false;

  if (googleOn(env)) {
    try {
      const token = await googleToken(env);
      const busy = await busyRanges(env, token, start, end);
      if (overlaps(start.getTime(), end.getTime(), busy)) return { status: 409, data: { error: 'taken' } };
      const ev = {
        summary: title, description: desc,
        start: { dateTime: start.toISOString(), timeZone: TZ }, end: { dateTime: end.toISOString(), timeZone: TZ },
        attendees: [{ email, displayName: name }],
        reminders: { useDefault: false, overrides: [{ method: 'popup', minutes: 30 }, { method: 'email', minutes: 60 }] },
        ...(form === 'meet' ? { conferenceData: { createRequest: { requestId: uid, conferenceSolutionKey: { type: 'hangoutsMeet' } } } } : {}),
      };
      const r = await fetch(`https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(calId(env))}/events?conferenceDataVersion=1&sendUpdates=all`, {
        method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, body: JSON.stringify(ev),
      });
      if (r.ok) { const d = await r.json(); calendar = true; meet = d.hangoutLink || ''; }
    } catch (e) { /* zapis mailem poniżej */ }
  }

  const loc = meet || (form === 'meet' ? 'Google Meet (link w zaproszeniu)' : `Telefon ${phone}`);
  const evData = { uid, start, end, title: 'Konsultacja z top.strony (Kamil Piech)', desc: desc.replace(/\n\nKlient:[\s\S]*$/, '') + (meet ? `\n\nLink do rozmowy: ${meet}` : ''), loc };
  const gcal = gcalLink(evData);
  const icsText = ics(evData);
  const when = `${dayLabel(start)}, ${hourLabel(start)}–${hourLabel(end)}`;

  let notified = false;
  if (env.RESEND_API_KEY) {
    const box = `<div style="padding:16px;border-radius:12px;background:#F1F6EC;border:1px solid #CFE3BC;line-height:1.7"><b>${esc(when)}</b> (czas polski)<br>${meet ? `Google Meet: <a href="${esc(meet)}">${esc(meet)}</a><br>` : ''}Forma: ${esc(formTxt)}<br>Temat: ${esc(topics.join(', '))}</div>`;
    const btn = (href, t) => `<a href="${esc(href)}" style="display:inline-block;margin:6px 6px 0 0;padding:12px 20px;border-radius:999px;background:#2F6B10;color:#fff;text-decoration:none;font-weight:600">${t}</a>`;
    const client = resend(env, {
      to: [email], reply_to: env.BOOKING_TO || 'kamil.piech.91@gmail.com',
      subject: `Potwierdzenie konsultacji: ${when}`,
      html: `<div style="font-family:Arial,sans-serif;font-size:15px;color:#1A211B;max-width:560px"><p style="font-size:22px;font-weight:700;margin:0 0 16px">top<span style="color:#60AD26">strony</span></p><p>Dzień dobry ${esc(name.split(' ')[0])},<br>potwierdzamy bezpłatną konsultację z Kamilem Piechem.</p>${box}<p>${btn(gcal, 'Dodaj do Kalendarza Google')}</p><p style="color:#5B665A;font-size:13px">W załączniku jest plik .ics do kalendarza Apple i Outlook. Jeśli chcesz zmienić termin, odpowiedz na tego maila albo zadzwoń: 501 784 882.</p><p style="color:#5B665A;font-size:13px">Przed rozmową przygotuj adres strony (jeśli ją masz) i krótko opisz, co chcesz osiągnąć.</p></div>`,
      attachments: [{ filename: 'konsultacja-topstrony.ics', content: b64(icsText) }],
    });
    const owner = resend(env, {
      to: [env.BOOKING_TO || 'kamil.piech.91@gmail.com'], reply_to: email,
      subject: `Nowa konsultacja: ${name}, ${when}`,
      html: `<div style="font-family:Arial,sans-serif;font-size:15px;color:#1A211B;max-width:560px"><p style="padding:6px 12px;border-radius:999px;background:#E3F2D6;color:#2F6B10;display:inline-block;font-size:13px;font-weight:600">${calendar ? 'Dodano do Twojego Kalendarza Google' : 'Dodaj do kalendarza przyciskiem poniżej'}</p>${box}<p style="line-height:1.7">Klient: <b>${esc(name)}</b>${company ? ' · ' + esc(company) : ''}<br>E-mail: ${esc(email)}<br>Telefon: <a href="tel:${esc(phone.replace(/\s/g, ''))}">${esc(phone)}</a>${msg ? '<br>O projekcie: ' + esc(msg) : ''}</p>${calendar ? '' : btn(gcalLink({ ...evData, title, desc }), 'Dodaj do Kalendarza Google')}</div>`,
      attachments: calendar ? undefined : [{ filename: 'konsultacja.ics', content: b64(ics({ ...evData, title, desc })) }],
    });
    const res = await Promise.allSettled([client, owner]);
    notified = res[1].status === 'fulfilled' && res[1].value;
  }
  if (env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID) {
    try { await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text: `Nowa konsultacja: ${when}\n${desc}` }) }); notified = true; } catch (e) { /* */ }
  }
  if (!notified && !calendar) {
    // ostatnia droga: formularz Netlify (ten sam co /kontakt/)
    const r = await fetch(NETLIFY_FORMS, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, redirect: 'manual',
      body: new URLSearchParams({ 'form-name': 'wycena', name, email, phone, need: 'Konsultacja', msg: `REZERWACJA KONSULTACJI: ${when}\n\n${desc}`, rodo: 'on' }).toString() });
    notified = r.status < 400;
  }
  if (!calendar && !notified) return { status: 502, data: { error: 'send' } };
  return { status: 200, data: { ok: true, when, meet, gcal, ics: icsText, calendar, emailed: !!env.RESEND_API_KEY } };
}
