import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  getMotionProject,
  motionCapabilities,
  motionInquiryHref,
  publishedMotionProjects,
} from '../src/content/motion.js';
import { aboutTimi, featuredDeckStudio, homeHero, offers, selectedWork } from '../src/content/home.js';
import { siteSocialLinks } from '../src/content/site.js';
import {
  buildInquiryPayload,
  getInquiryContext,
  getMotionEnquiryPrefill,
  getStudioOfferContext,
  validateForm,
} from '../src/lib/inquiry.js';

const form = {
  name: ' Test ',
  email: 'test@example.com',
  description: 'A role',
  organization: '',
  timeline: '',
  budget: '',
  enquiryType: 'Remote-job opportunity',
  around: '',
  bringing: '',
  destinations: [],
};

test('published motion projects resolve cleanly with SketchCart M01 flagship and Drag to Cart M02', () => {
  assert.equal(publishedMotionProjects.length, 2);
  assert.equal(getMotionProject('draft'), undefined);

  const sketchcart = getMotionProject('sketchcart');
  assert.equal(sketchcart.index, 'M01');
  assert.equal(sketchcart.featured, true);
  assert.equal(sketchcart.classification, 'Flagship Interactive Product Study');
  assert.equal(sketchcart.demo.mode, 'rive');
  assert.equal(sketchcart.demo.riveAsset, '/rive/sketchcart.riv');
  assert.equal(sketchcart.components.length, 7);
  assert.deepEqual(
    sketchcart.components.map((item) => item.artboard),
    [
      'ProductSticker',
      'ColorSwatch',
      'PaperQuantityStepper',
      'PaperButton',
      'SecondaryPaperButton',
      'PaperIconButton',
      'OrderCelebration',
    ],
  );
  assert.equal(sketchcart.viewModelContract.length, 7);

  const drag = getMotionProject('drag-to-cart');
  assert.equal(drag.index, 'M02');
  assert.equal(drag.classification, 'Interaction Experiment');
  assert.equal(drag.demo.mode, 'external');
  assert.ok(Array.isArray(drag.tags) && drag.tags.includes('Rive'));
  assert.ok(Array.isArray(drag.viewModelContract) && drag.viewModelContract.length > 0);
  assert.ok(Array.isArray(motionCapabilities) && motionCapabilities.length >= 4);
});

test('self-hosted production sketchcart.riv and hero-mascot.riv assets exist with valid RIVE headers', () => {
  for (const filename of ['sketchcart.riv', 'hero-mascot.riv']) {
    const rivPath = path.resolve(process.cwd(), 'public/rive', filename);
    const buffer = fs.readFileSync(rivPath);
    assert.ok(buffer.length > 10000, `Expected non-empty production ${filename} binary`);
    assert.equal(buffer.subarray(0, 4).toString('ascii'), 'RIVE');
  }

  const fallbackPath = path.resolve(process.cwd(), 'src/assets/motion/hero-mascot-fallback.svg');
  assert.ok(fs.existsSync(fallbackPath), 'Expected transparent HeroMascot static fallback SVG');
});

test('query context defaults bare /start-a-project to motion while allowlisting studio and project routes', () => {
  assert.deepEqual(getInquiryContext(''), {
    isMotion: true,
    project: null,
  });
  assert.deepEqual(getInquiryContext('?service=studio'), {
    isMotion: false,
    project: null,
  });
  assert.deepEqual(getInquiryContext('?type=story-world'), {
    isMotion: false,
    project: null,
  });
  assert.deepEqual(getInquiryContext('?service=other&project=drag-to-cart'), {
    isMotion: false,
    project: null,
  });
  assert.deepEqual(getInquiryContext('?service=motion&project=unknown'), {
    isMotion: true,
    project: null,
  });
  assert.deepEqual(getInquiryContext(motionInquiryHref('sketchcart').split('?')[1]), {
    isMotion: true,
    project: 'sketchcart',
  });
  assert.deepEqual(getInquiryContext(motionInquiryHref('drag-to-cart').split('?')[1]), {
    isMotion: true,
    project: 'drag-to-cart',
  });
  assert.equal(getMotionEnquiryPrefill('?service=motion&enquiry=remote'), 'Remote-job opportunity');
  assert.equal(getMotionEnquiryPrefill('?enquiry=unknown'), '');
});

test('studio offer query prefill allowlists known offer types', () => {
  assert.equal(getStudioOfferContext('?type=world-sprint')?.label, 'World Sprint');
  assert.equal(getStudioOfferContext('?type=story-world')?.label, 'Story World');
  assert.equal(getStudioOfferContext('?type=unknown'), null);
});

test('motion opportunities do not require studio questions or budget', () => {
  assert.deepEqual(validateForm(form, true), {});
  assert.ok(validateForm(form).around);
  assert.ok(validateForm({ ...form, enquiryType: 'unrecognised' }, true).enquiryType);
  assert.ok(validateForm({ ...form, email: 'invalid' }, true).email);
});

test('motion payload retains project context for SketchCart and Drag to Cart without studio questions', () => {
  const sketchPayload = buildInquiryPayload(form, 'bot', {
    isMotion: true,
    project: 'sketchcart',
  });
  assert.equal(sketchPayload.Service, 'Motion');
  assert.match(sketchPayload['Related project'], /SketchCart/);
  assert.equal(sketchPayload['What are we building around?'], undefined);

  const dragPayload = buildInquiryPayload(form, 'bot', {
    isMotion: true,
    project: 'drag-to-cart',
  });
  assert.equal(dragPayload.Service, 'Motion');
  assert.equal(dragPayload['Enquiry type'], 'Remote-job opportunity');
  assert.match(dragPayload['Related project'], /Drag to Cart/);
  assert.equal(dragPayload._replyto, form.email);
  assert.equal(dragPayload._gotcha, 'bot');
  assert.equal(dragPayload['Your name'], 'Test');
});

test('studio payload and required questions are preserved', () => {
  const studio = {
    ...form,
    around: 'Brand',
    bringing: 'An idea',
    destinations: ['Film / Motion'],
  };
  assert.deepEqual(validateForm(studio), {});
  const payload = buildInquiryPayload(studio, '');
  assert.equal(payload['Where could it go?'], 'Film / Motion');
  assert.equal(payload.Service, undefined);
});

test('footer social links include YouTube, X, LinkedIn, and Instagram with accessible labels', () => {
  const byLabel = Object.fromEntries(siteSocialLinks.map((item) => [item.label, item]));
  assert.equal(byLabel.YouTube?.href, 'https://www.youtube.com/@Createwithtimi');
  assert.equal(byLabel.X?.href, 'https://x.com/createwithtimi');
  assert.equal(
    byLabel.LinkedIn?.href,
    'https://www.linkedin.com/in/daramola-oluwatimilehin-b3992927b/',
  );
  assert.equal(byLabel.Instagram?.href, 'https://www.instagram.com/createwithtimi_studio/');
  for (const item of siteSocialLinks) {
    assert.ok(typeof item.ariaLabel === 'string' && item.ariaLabel.includes('new tab'));
  }
});

test('CWT Deck Studio is featured as Creative Commerce with verified assets and Selected Work consistency', () => {
  assert.equal(featuredDeckStudio.title, 'CWT Deck Studio');
  assert.equal(featuredDeckStudio.primaryCta.label, 'Explore Deck Studio');
  assert.equal(featuredDeckStudio.primaryCta.href, 'https://cwt-deck-studio.vercel.app/');
  assert.equal(featuredDeckStudio.pillars.length, 3);
  assert.match(featuredDeckStudio.body, /WhatsApp/i);

  const deckStudio = selectedWork.items.find((item) => item.title === 'CWT Deck Studio');
  assert.ok(deckStudio, 'Expected CWT Deck Studio in selectedWork.items');
  assert.equal(deckStudio.category, 'commerce');
  assert.equal(deckStudio.type, 'Creative Commerce / Product Design / Entrepreneurship');
  assert.equal(deckStudio.href, 'https://cwt-deck-studio.vercel.app/');
  assert.equal(deckStudio.external, true);

  for (const filename of [
    'cwt-deck-studio-preview.jpg',
    'cwt-deck-studio-builder.jpg',
    'cwt-deck-pulse.jpg',
    'cwt-deck-signature.jpg',
    'cwt-deck-peeps.jpg',
  ]) {
    const assetPath = path.resolve(process.cwd(), 'src/assets/optimized', filename);
    assert.ok(fs.existsSync(assetPath), `Expected optimized asset ${filename}`);
  }
});

test('homepage hero availability, About Timi, and hiring offers prioritize remote Rive/Motion clarity', () => {
  assert.match(homeHero.availability.status, /remote Rive & Motion roles/i);
  assert.equal(homeHero.availability.email, 'createwithtimi@gmail.com');
  assert.equal(aboutTimi.facts.length, 3);
  assert.match(offers[0].title, /Remote Rive & Motion/i);
  assert.equal(offers[0].href, '/start-a-project?service=motion&enquiry=remote');
});
