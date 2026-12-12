import { c as createAstro, a as createComponent, r as renderComponent, b as renderTemplate, m as maybeRenderHead, d as addAttribute } from './astro/server.Dx2-getx.js';
import { l as localizePath } from './paths.DNySdH00.js';
import { g as getUiText, $ as $$Layout } from './Layout.BT9R41Bk.js';
import { c as config } from './site.config.B4hnOD72.js';
/* empty css                        */

const avatar = new Proxy({"src":"/assets/alekschen-avatar.DbHAJpOp.webp","width":448,"height":448,"format":"webp"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/home/runner/work/AleksChen.github.io/AleksChen.github.io/src/assets/alekschen-avatar.webp";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/home/runner/work/AleksChen.github.io/AleksChen.github.io/src/assets/alekschen-avatar.webp");
							return target[name];
						}
					});

const $$Astro = createAstro("https://alekschen.github.io");
const $$AboutPage = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$AboutPage;
  const { locale } = Astro2.props;
  const ui = getUiText(locale);
  const { github, linkedin, x, email } = config.head.links;
  const profiles = [
    { label: "GitHub", href: github, icon: "i-ri:github-fill" },
    { label: "LinkedIn", href: linkedin, icon: "i-ri:linkedin-box-fill" },
    { label: "X", href: x, icon: "i-ri:twitter-x-fill" }
  ];
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "locale": locale, "title": ui.about.title, "description": ui.about.description, "seo": {
    alternateLocales: {
      zh: localizePath("/about", "zh"),
      en: localizePath("/about", "en")
    }
  }, "data-astro-cid-63cywwwr": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="retro-shell flex flex-col gap-8" data-astro-cid-63cywwwr> <section class="profile retro-panel p-5 md:p-8" aria-labelledby="profile-title" data-astro-cid-63cywwwr> <img class="profile-avatar"${addAttribute(avatar.src, "src")}${addAttribute(avatar.width, "width")}${addAttribute(avatar.height, "height")}${addAttribute(ui.about.avatarAlt, "alt")} data-astro-cid-63cywwwr> <div class="profile-heading" data-astro-cid-63cywwwr> <h1 class="page-title" id="profile-title" data-astro-cid-63cywwwr>${ui.about.title}</h1> <div class="mt-3 flex flex-wrap gap-2" data-astro-cid-63cywwwr> ${ui.home.identity.map((label) => renderTemplate`<span class="retro-chip" data-astro-cid-63cywwwr>${label}</span>`)} </div> </div> <p class="profile-description page-description" data-astro-cid-63cywwwr>${ui.about.description}</p> <nav class="profile-links flex flex-wrap gap-3"${addAttribute(ui.about.contactTitle, "aria-label")} data-astro-cid-63cywwwr> ${profiles.map(({ label, href, icon }) => renderTemplate`<a class="retro-link-button"${addAttribute(href, "href")} target="_blank" rel="noopener noreferrer" data-astro-cid-63cywwwr> <span${addAttribute(icon, "class")} aria-hidden="true" data-astro-cid-63cywwwr></span> <span${addAttribute([label === "X" && "sr-only"], "class:list")} data-astro-cid-63cywwwr>${label}</span> </a>`)} <a class="retro-link-button"${addAttribute(`mailto:${email}`, "href")} data-astro-cid-63cywwwr> <span class="i-ri:mail-line" aria-hidden="true" data-astro-cid-63cywwwr></span> <span class="profile-email" data-astro-cid-63cywwwr>${email}</span> </a> </nav> </section> <section class="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]" data-astro-cid-63cywwwr> <article class="retro-panel-soft p-5 md:p-6" data-astro-cid-63cywwwr> <h2 class="mb-3 text-2xl font-black text-text" data-astro-cid-63cywwwr> ${ui.about.introTitle} </h2> <p class="leading-8 text-text-muted" data-astro-cid-63cywwwr>${ui.about.intro}</p> </article> <article class="retro-panel-soft p-5 md:p-6" data-astro-cid-63cywwwr> <h2 class="mb-4 text-2xl font-black text-text" data-astro-cid-63cywwwr> ${ui.about.buildTitle} </h2> <ul class="grid gap-3" data-astro-cid-63cywwwr> ${ui.about.buildItems.map((item) => renderTemplate`<li class="flex gap-3 text-sm font-bold leading-7 text-text-muted" data-astro-cid-63cywwwr> <span class="mt-2 h-2 w-2 shrink-0 border-2 border-text bg-accent" data-astro-cid-63cywwwr></span> <span data-astro-cid-63cywwwr>${item}</span> </li>`)} </ul> </article> </section> <section id="skills" class="retro-panel p-5 md:p-6" data-astro-cid-63cywwwr> <div class="mb-4 flex items-end justify-between gap-4 border-b-2 border-text pb-3" data-astro-cid-63cywwwr> <h2 class="text-2xl font-black text-text" data-astro-cid-63cywwwr>${ui.about.skillsTitle}</h2> <div class="i-ri:stack-line h-6 w-6 text-primary" data-astro-cid-63cywwwr></div> </div> <div class="grid gap-3 md:grid-cols-2" data-astro-cid-63cywwwr> ${ui.about.skills.map((skill) => renderTemplate`<div class="rounded border-2 border-border bg-bg-secondary p-4 text-sm font-bold leading-7 text-text-muted" data-astro-cid-63cywwwr> ${skill} </div>`)} </div> </section> <section id="projects" class="retro-panel p-5 md:p-6" data-astro-cid-63cywwwr> <div class="mb-4 flex items-end justify-between gap-4 border-b-2 border-text pb-3" data-astro-cid-63cywwwr> <h2 class="text-2xl font-black text-text" data-astro-cid-63cywwwr> ${ui.about.projectsTitle} </h2> <div class="i-ri:rocket-line h-6 w-6 text-primary" data-astro-cid-63cywwwr></div> </div> <p class="leading-8 text-text-muted" data-astro-cid-63cywwwr>${ui.about.projects}</p> </section> </div> ` })} `;
}, "/home/runner/work/AleksChen.github.io/AleksChen.github.io/src/components/AboutPage.astro", void 0);

export { $$AboutPage as $ };
