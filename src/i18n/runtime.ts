const SOURCE = "ru";
const LANGUAGES: string[] = ["ru","en","es","pt","de","fr","el","ar","uk","ja","ko","zh"];
const START = "es";
const RTL = ["ar","he","fa","ur"];
const KEY = "site-lang";
const ATTRS = ["placeholder", "title", "alt", "aria-label"];
const SKIP = "script,style,noscript,textarea,code,pre,[contenteditable],[translate=no],[data-no-translate]";

type Table = { exact: Map<string, string>; patterns: Array<[RegExp, string]> };
type Shown = { source: string; text: string };

const files = import.meta.glob<{ default: Record<string, string> }>("../locales/*.json", { eager: true });
const norm = (s: string) => s.replace(/\s+/g, " ").trim();
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function tableFor(lang: string): Table {
  const strings = files[`../locales/${lang}.json`]?.default ?? {};
  const exact = new Map<string, string>();
  const patterns: Array<[RegExp, string]> = [];
  for (const [from, to] of Object.entries(strings)) {
    if (from.includes("{}")) patterns.push([new RegExp(`^${from.split("{}").map(escape).join("(.+?)")}$`), to]);
    else exact.set(from, to);
  }
  return { exact, patterns };
}

function initial(): string {
  const asked = new URLSearchParams(window.location.search).get("lang");
  let saved: string | null = null;
  try {
    saved = window.parent === window ? window.localStorage.getItem(KEY) : null;
  } catch {
    saved = null;
  }
  const pick = asked ?? saved ?? START;
  return LANGUAGES.includes(pick) ? pick : SOURCE;
}

let lang = initial();
let table = tableFor(lang);
let split = false;
const joined = new WeakSet<Element>();
const shown = new WeakMap<Node, Shown>();
const attrShown = new WeakMap<Element, Map<string, Shown>>();

function lookup(source: string): string | null {
  if (lang === SOURCE) return null;
  const key = norm(source);
  if (!key) return null;
  const hit = table.exact.get(key);
  if (hit !== undefined) return hit;
  for (const [re, to] of table.patterns) {
    const m = key.match(re);
    if (m) {
      let i = 1;
      return to.replace(/\{\}/g, () => m[i++] ?? "");
    }
  }
  return null;
}

function pad(source: string, text: string): string {
  return `${source.match(/^\s*/)?.[0] ?? ""}${text}${source.match(/\s*$/)?.[0] ?? ""}`;
}

function translateNode(node: Text): void {
  const current = node.nodeValue ?? "";
  const seen = shown.get(node);
  const source = seen && seen.text === current ? seen.source : current;
  const hit = lookup(source);
  const text = hit === null ? source : pad(source, hit);
  shown.set(node, { source, text });
  if (text !== current) node.nodeValue = text;
  if (hit === null && lang !== SOURCE && norm(source)) joinUp(node);
}

function joinUp(node: Text): void {
  let el = node.parentElement;
  for (let i = 0; el && i < 4; i++, el = el.parentElement) {
    if (joined.has(el)) return;
    const full = norm(el.textContent ?? "");
    if (full.length > 800) return;
    const hit = table.exact.get(full);
    if (hit === undefined) continue;
    if (hit === full) return;
    const texts: Text[] = [];
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let t = w.nextNode(); t; t = w.nextNode()) if ((t.nodeValue ?? "").trim()) texts.push(t as Text);
    if (texts.length < 2) return;
    joined.add(el);
    split = true;
    texts.forEach((t, k) => {
      const value = k === 0 ? hit : "";
      shown.set(t, { source: t.nodeValue ?? "", text: value });
      t.nodeValue = value;
    });
    return;
  }
}

function translateAttrs(el: Element): void {
  for (const name of ATTRS) {
    const current = el.getAttribute(name);
    if (current === null) continue;
    let seen = attrShown.get(el);
    if (!seen) {
      seen = new Map();
      attrShown.set(el, seen);
    }
    const prev = seen.get(name);
    const source = prev && prev.text === current ? prev.source : current;
    const text = lookup(source) ?? source;
    seen.set(name, { source, text });
    if (text !== current) el.setAttribute(name, text);
  }
}

function walk(root: Node): void {
  if (root.nodeType === Node.TEXT_NODE) {
    if (!root.parentElement?.closest(SKIP)) translateNode(root as Text);
    return;
  }
  if (!(root instanceof Element) || root.closest(SKIP)) return;
  translateAttrs(root);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n instanceof Element && n.matches(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  });
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (n.nodeType === Node.TEXT_NODE) translateNode(n as Text);
    else translateAttrs(n as Element);
  }
}

let titleSource = document.title;
let titleShown = document.title;
function translateTitle(): void {
  if (document.title !== titleShown) titleSource = document.title;
  titleShown = lookup(titleSource) ?? titleSource;
  if (document.title !== titleShown) document.title = titleShown;
}

function apply(): void {
  document.documentElement.lang = lang;
  document.documentElement.setAttribute("data-text-dir", RTL.includes(lang) ? "rtl" : "ltr");
  walk(document.body);
  translateTitle();
}

export const siteLanguages = { source: SOURCE, languages: LANGUAGES };

export function currentLanguage(): string {
  return lang;
}

export function phrase(key: string): string | undefined {
  return files[`../locales/${lang}.json`]?.default?.[key];
}

export function translated<T>(text: T): T {
  split = true;
  return typeof text === "string" ? ((lookup(text) ?? text) as T) : text;
}

export function setLanguage(next: string): void {
  if (!LANGUAGES.includes(next) || next === lang) return;
  try {
    window.localStorage.setItem(KEY, next);
  } catch (error) {
    void error;
  }
  if (split) {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", next);
    window.location.replace(url.toString());
    return;
  }
  lang = next;
  table = tableFor(lang);
  apply();
  window.dispatchEvent(new CustomEvent("site-language", { detail: lang }));
}

function start(): void {
  const style = document.createElement("style");
  style.textContent = "html[data-text-dir=\"rtl\"] :is(p,h1,h2,h3,h4,h5,h6,li,blockquote,label,dt,dd,td,th,figcaption,input,textarea){direction:rtl;unicode-bidi:plaintext}";
  document.head.appendChild(style);
  apply();
  new MutationObserver((records) => {
    for (const r of records) {
      if (r.type === "characterData") {
        const node = r.target as Text;
        if (!node.parentElement?.closest(SKIP)) translateNode(node);
      } else if (r.type === "attributes") {
        if (r.target instanceof Element && !r.target.closest(SKIP)) translateAttrs(r.target);
      } else r.addedNodes.forEach(walk);
    }
  }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  new MutationObserver(translateTitle).observe(document.head, { subtree: true, childList: true, characterData: true });
  new MutationObserver(() => {
    if (document.documentElement.lang !== lang) document.documentElement.lang = lang;
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
else start();
