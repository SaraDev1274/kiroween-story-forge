#!/usr/bin/env node
/* Dependency-free smoke check for app.js (spec task 6.1).
   Loads app.js against a minimal DOM stub, then forges every
   setting x protagonist x item x mood x language x variant combination.
   Usage: node scripts/smoke-check.js */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

function stubEl() {
  const el = {
    value: '', textContent: '', hidden: false, disabled: false, selectedIndex: 0,
    options: [], children: [], style: { setProperty() {} }, firstChild: null, offsetHeight: 0,
    setAttribute() {}, addEventListener() {}, focus() {}, select() {},
    appendChild(c) { this.children.push(c); this.options.push(c); this.firstChild = this.children[0]; return c; },
    removeChild(c) {
      this.children = this.children.filter((x) => x !== c);
      this.options = this.children.slice();
      this.firstChild = this.children[0] || null;
      return c;
    },
  };
  return el;
}

const requestedIds = [];
const document = {
  readyState: 'complete',
  documentElement: { lang: 'en' },
  body: stubEl(),
  getElementById(id) { requestedIds.push(id); return stubEl(); },
  createElement() { return stubEl(); },
  addEventListener() {},
  execCommand() { return true; },
};
const window = {};
const sandbox = { window, document, navigator: {}, setTimeout, console };
vm.createContext(sandbox);

const root = path.join(__dirname, '..');
vm.runInContext(fs.readFileSync(path.join(root, 'app.js'), 'utf8'), sandbox, { filename: 'app.js' });

const SF = window.StoryForge;
let failures = 0;
function check(cond, msg) { if (!cond) { failures++; if (failures <= 20) console.error('FAIL: ' + msg); } }

check(SF && SF.forgeStory && SF.makeSeed && SF.storyToPlainText && SF.INGREDIENTS, 'window.StoryForge API is exposed');

// Every id that app.js looks up must exist in index.html.
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
for (const id of new Set(requestedIds)) check(html.includes('id="' + id + '"'), 'index.html has #' + id);

const I = SF.INGREDIENTS;
check(I.setting.length >= 6 && I.protagonist.length >= 6 && I.item.length >= 6 && I.mood.length >= 4, 'ingredient counts');

let forged = 0;
const variantsSeen = {};
for (const lang of ['en', 'ja']) {
  for (const s of I.setting) for (const p of I.protagonist) for (const it of I.item) for (const m of I.mood) {
    for (let v = 0; v < 4; v++) {
      const seed = { title: v, opening: v, encounter: v, discovery: v, twist: v, ending: v };
      const sel = { setting: s.id, protagonist: p.id, item: it.id, mood: m.id };
      const tag = [lang, s.id, p.id, it.id, m.id, v].join('/');
      let story;
      try { story = SF.forgeStory(sel, seed, lang); } catch (e) { check(false, tag + ' threw ' + e.message); continue; }
      forged++;
      const text = SF.storyToPlainText(story);
      check(story.title && story.title.trim().length > 0, tag + ' title non-empty');
      check(story.paragraphs.length >= 4 && story.paragraphs.length <= 5, tag + ' has 4-5 paragraphs');
      check(story.paragraphs.every((x) => x.trim().length > 40), tag + ' paragraphs have substance');
      check(!/[{}]|undefined|\[object/.test(text), tag + ' has no leftover placeholder');
      const low = text.toLowerCase();
      check(low.includes(s.phrase[lang].toLowerCase()), tag + ' mentions setting');
      check(low.includes(p.phrase[lang].toLowerCase()), tag + ' mentions protagonist');
      check(low.includes(it.phrase[lang].toLowerCase()), tag + ' mentions item');
      check(text === story.title + '\n\n' + story.paragraphs.join('\n\n'), tag + ' plain text format');
      if (lang === 'ja') check(/[぀-ヿ]/.test(text), tag + ' is Japanese');
      const key = lang + '/' + m.id;
      (variantsSeen[key] = variantsSeen[key] || new Set()).add(story.paragraphs[3] .slice(0, 12) + '|' + story.paragraphs[4].slice(0, 12));
    }
  }
}
for (const k of Object.keys(variantsSeen)) check(variantsSeen[k].size >= 2, k + ' has at least 2 twist/ending variants');

// Same selection + seed must be reproducible (language switch re-renders the same story).
const sel0 = { setting: I.setting[0].id, protagonist: I.protagonist[0].id, item: I.item[0].id, mood: I.mood[0].id };
const seed0 = SF.makeSeed(() => 0.42);
check(JSON.stringify(SF.forgeStory(sel0, seed0, 'en')) === JSON.stringify(SF.forgeStory(sel0, seed0, 'en')), 'forgeStory is deterministic for a seed');

console.log('stories forged: ' + forged);
console.log('dom ids checked: ' + new Set(requestedIds).size);
console.log(failures === 0 ? 'SMOKE CHECK PASSED' : 'SMOKE CHECK FAILED (' + failures + ' failures)');
process.exit(failures === 0 ? 0 : 1);
