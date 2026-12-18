import { esc, join, ext } from '../lib/dom.js';
import { links } from '../content.js';
import { icons } from '../components/icons.js';
import { words } from './shared.js';

const FIELD = 'field';

export function renderContact(t) {
  const c = t.contact;
  const f = c.form;
  const channels = [
    { label: c.channels.email, value: t.ui.emailCta, attr: 'data-email', icon: icons.mail(22), accent: 'violet' },
    { label: c.channels.whatsapp, value: t.ui.whatsappCta, attr: 'data-whatsapp', external: true, icon: icons.chat(22), accent: 'lime' },
    { label: c.channels.linkedin, value: links.linkedinDisplay, href: links.linkedin, external: true, icon: icons.linkedin(22), accent: 'blue' },
    { label: c.channels.github, value: links.githubDisplay, href: links.github, external: true, icon: icons.github(22), accent: 'orange' },
  ];
  const CARD = 'channel glass';

  return `
  <section id="contacto" class="section contact cv-auto" style="--cis:1200px" aria-labelledby="contacto-title">
    <div class="contact-glow" aria-hidden="true"></div>
    <div class="container-page">
      <div class="section-head" data-reveal>
        <span class="section-ghost" aria-hidden="true" data-parallax="0.12">07</span>
        <p class="kicker"><span class="nums">07</span><span class="kicker-line" aria-hidden="true"></span>${esc(c.kicker)}</p>
        <h2 id="contacto-title" tabindex="-1" class="sr-only">${esc(c.title)}</h2>
        <p class="contact-headline" aria-hidden="false">
          <span class="block">${words(c.headline[0])}</span>
          <span class="block text-gradient">${words(c.headline[1], c.headline[0].split(' ').length)}</span>
        </p>
        <p class="mt-6 max-w-md text-lg text-muted">${esc(c.intro)}</p>
        <div class="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <p class="max-w-md text-ink">${esc(c.recruiters)}</p>
          <a class="btn btn-ghost shrink-0" href="${links.cv}" download data-magnetic>${icons.download()}<span>${esc(c.cv)}</span></a>
        </div>
      </div>
      <div class="mt-14 grid gap-6 lg:grid-cols-12">
        <ul class="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          ${join(
            channels,
            (ch, i) => `
            <li data-reveal style="--d:${i}">
              ${ch.href ? `<a href="${esc(ch.href)}" ${ext} class="${CARD} accent-${ch.accent}" data-spot>` : `<button type="button" ${ch.attr} class="${CARD} accent-${ch.accent}" data-spot>`}
                <span class="channel-icon">${ch.icon}</span>
                <span class="label-mono mt-6">${esc(ch.label)}</span>
                <span class="mt-1 [overflow-wrap:anywhere] font-display text-xl font-bold">${esc(ch.value)}</span>
                <span class="channel-arrow">${icons.arrowUpRight(20)}</span>
                ${ch.external ? `<span class="sr-only">${esc(t.ui.external)}</span>` : ''}
              ${ch.href ? '</a>' : '</button>'}
            </li>`,
          )}
        </ul>
        <form class="contact-form glass lg:col-span-5" data-wa-form novalidate data-reveal style="--d:2">
          <h3 class="font-display text-2xl font-bold">${esc(f.title)}</h3>
          <p class="mt-2 text-[0.9375rem] text-muted" id="wa-note">${esc(f.note)}</p>
          <div class="mt-6 flex flex-col gap-5">
            <label class="block text-[0.9375rem] font-semibold">${esc(f.name)}
              <input class="${FIELD}" name="name" type="text" autocomplete="name" required maxlength="80" />
            </label>
            <label class="block text-[0.9375rem] font-semibold">${esc(f.contact)}
              <input class="${FIELD}" name="contact" type="text" autocomplete="email" required maxlength="120" />
            </label>
            <label class="block text-[0.9375rem] font-semibold">${esc(f.message)}
              <textarea class="${FIELD} min-h-32 resize-y" name="message" rows="4" required maxlength="1000"></textarea>
            </label>
          </div>
          <button type="submit" class="btn btn-primary btn-lg mt-7 w-full" aria-describedby="wa-note"><span>${esc(f.submit)}</span>${icons.arrowUpRight()}</button>
        </form>
      </div>
    </div>
  </section>`;
}
