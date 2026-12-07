# WUPP × FOLIE — خطة تنفيذ المرحلة الأولى

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** تحويل تطبيق SAMT Barber Club إلى موقع WUPP × FOLIE لورشة تغليف سيارات في ڤوپرتال: موقع عام كامل ولوحة إدارة قابلة للنقر، تعمل كلها بلا قاعدة بيانات وبلا متغيّرات بيئة.

**Architecture:** الموقع العام **يُنقل كما هو** لأن مكوّناته مفصولة أصلًا عن القاعدة وتقرأ نصّها من `lib/content.ts` عبر `useContent()`؛ يتغيّر النص والألوان والصور فقط. مسار الحجز يُنقل وتُستبدل خطوة السعر فيه ببيانات السيارة. لوحة الإدارة **تُبنى من جديد** على أنواع السيارات والطلبات، وتعيد استعمال أنماط `styles/admin.css` و `styles/app-shell.css` وبدائيات `components/app/*` — لأن شاشات الحلاقة تستورد من خمس عشرة وحدة بيانات مشدودة إلى Supabase ومُشكَّلة على الولاء وعدم الحضور، ففكّها أغلى من بنائها نظيفة. الحالة كلها في مخزن واحد في المتصفح عمره عمر الجلسة، يتشاركه الموقع العام واللوحة.

**Tech Stack:** Next.js 15.5.25، React 19.3.0، TypeScript، Tailwind 4، GSAP، Vitest، Playwright، pnpm 10.34.5.

**Spec:** `docs/superpowers/specs/2026-12-07-wupp-folie-frontend-design.md`

المصدر المنقول عنه: `/home/user/yasin-barber` — يُقرأ ولا يُعدَّل.

## Global Constraints

- الوجهة `apps/web/` داخل ريبو WUPP-x-FOLIE، على الفرع `claude/brave-einstein-8iurnb` وحده.
- Node ‎>=20.9، pnpm ‎10.34.5، Next ‎15.5.25، React ‎19.3.0.
- **صفر متغيّرات بيئة.** `pnpm build` ينجح بلا أي متغيّر مضبوط.
- لا يبقى في الشجرة أي استيراد لـ `@supabase/*` ولا `stripe` ولا `resend`.
- الألمانية افتراضية، `DEFAULT_LOCALE = 'de'`، والإنجليزية تبديل.
- العنوان حرفيًا: `Vor d. Beule 9`، `42277 Wuppertal`. الهاتف والبريد والواتساب وساعات الدوام **غير معروفة**، تبقى سلاسل فارغة ولا تُخترع.
- الألوان: `--ink: #0a0a0a`، `--paper: #f2f3f1`، `--lime: #8FD400` للأسطح الغامقة وحدها، `--lime-ink` للأسطح الفاتحة.
- الخطوط: Archivo و Archivo Black و JetBrains Mono. لا Caveat.
- لا تظهر في أي ملف مشحون كلمة `SAMT` ولا `barber` ولا `Haarschnitt` ولا `Bart` ولا `Parfum`، ولا أي محرف CJK.

## Review Focus

1. **زائر يفتح `/admin` بلا كلمة المرور** — تظهر البوابة ولا يصل أي اسم زبون أو لوحة سيارة إلى الـ HTML المُرسَل. (المهمة 10)
2. **متصفّح نظيف بلا `localStorage` سابق** — كل شاشة في اللوحة تعرض حالتها الفارغة بدل أن تنهار. (المهمة 8)
3. **`localStorage` غير متاح أو ممتلئ**، كما في وضع Safari الخاص — مسار الحجز يُكمِل والموقع يُعرض. (المهمة 8)
4. **يوم مغلق أو خارج ساعات الدوام** — `SlotPicker` لا يعرض أي خانة ولا يمكن اختيار موعد فيه. (المهمة 9)
5. **`prefers-reduced-motion` مفعّل** — عنوان الـ Hero وكشوف GSAP تستقرّ على حالتها النهائية بدل أن تبقى مخفية. (المهمة 6)

---

## File Structure

| الملف                           | مسؤوليته                                        |
| ------------------------------- | ----------------------------------------------- |
| `apps/web/styles/tokens.css`    | الألوان والمسافات والحركة                       |
| `apps/web/lib/fonts.ts`         | عائلات الخطوط ومتغيّراتها                        |
| `apps/web/lib/demo/shop.ts`     | حقائق المحل: العنوان والتواصل والساعات          |
| `apps/web/lib/demo/services.ts` | الخدمات والباقات                                |
| `apps/web/lib/demo/seed.ts`     | الزبائن والسيارات والمواعيد والطلبات الابتدائية |
| `apps/web/lib/demo/store.ts`    | المخزن القابل للتعديل في المتصفح                |
| `apps/web/lib/demo/types.ts`    | `Vehicle` و `Customer` و `Job` و `Inquiry`      |
| `apps/web/lib/settings.ts`      | يقرأ من `demo/shop.ts` بنفس تواقيع الأصل        |
| `apps/web/lib/content.ts`       | نصّ الموقع العام بالألمانية والإنجليزية          |
| `apps/web/components/site/*`    | أقسام الموقع العام                              |
| `apps/web/components/booking/*` | مسار الحجز                                      |
| `apps/web/components/admin/*`   | شاشات اللوحة، مبنيّة من جديد                     |
| `apps/web/public/media/*`       | الصور والفيديو                                  |

---

### Task 1: هيكل التطبيق في ريبو الفوليه

**Files:**

- Create: `apps/web/package.json`, `apps/web/next.config.ts`, `apps/web/tsconfig.json`, `apps/web/vitest.config.ts`, `apps/web/playwright.config.ts`, `apps/web/eslint.config.mjs`, `apps/web/app/layout.tsx`, `apps/web/app/(site)/page.tsx`, `apps/web/app/globals.css`, `package.json`, `pnpm-workspace.yaml`
- Move: `index.html`, `styles*.css`, `components/`, `wupp/`, `assets/` → `legacy-landing/`
- Delete: `vercel.json`
- Test: `apps/web/lib/guard.test.ts`

**Interfaces:**

- Produces: مساحة عمل pnpm فيها الحزمة `web`، وأوامر `pnpm build` و `pnpm test` و `pnpm lint` و `pnpm typecheck` من الجذر.

- [ ] **Step 1: نقل الصفحة الساكنة وحذف إعداد Vercel**

```bash
cd /home/user/WUPP-x-FOLIE
mkdir -p legacy-landing
git mv index.html styles.css styles-wupp.css styles-ticker-pill.css components wupp assets legacy-landing/
git rm vercel.json
```

- [ ] **Step 2: نسخ ملفات الإعداد من المصدر**

انسخ من `/home/user/yasin-barber` إلى الوجهة: ملف الجذر `package.json` و `pnpm-workspace.yaml` و `.npmrc` و `.prettierrc` و `.editorconfig` و `.gitattributes`، ثم `apps/web/` منها: `next.config.ts` و `tsconfig.json` و `vitest.config.ts` و `playwright.config.ts` و `eslint.config.mjs` و `postcss.config.mjs`.

في `package.json` الجذر: غيّر `name` إلى `wupp-folie`، واحذف `media` من `scripts` و `ffmpeg-static` من `devDependencies`.

في `apps/web/package.json`: احذف من `dependencies` كلًّا من `@supabase/ssr` و `@supabase/supabase-js` و `stripe` و `@stripe/stripe-js` و `@stripe/react-stripe-js` و `resend` و `@react-email/components` و `qrcode`، ومن `devDependencies` حزمة `@types/qrcode`.

- [ ] **Step 3: اكتب اختبار الحارس الفاشل**

```ts
// apps/web/lib/guard.test.ts
import { execSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';

const grep = (pattern: string) => {
  try {
    return execSync(
      `grep -rlE "${pattern}" app components lib --include="*.ts" --include="*.tsx"`,
      {
        cwd: new URL('..', import.meta.url).pathname,
        encoding: 'utf8',
      },
    )
      .trim()
      .split('\n')
      .filter(Boolean);
  } catch {
    return [];
  }
};

describe('the tree carries nothing from the barber', () => {
  it('imports no backend SDK', () => {
    expect(grep("from '(@supabase/|stripe|resend|@stripe/)")).toEqual([]);
  });
  it('uses no barber vocabulary', () => {
    expect(grep('SAMT|[Bb]arber|Haarschnitt|Nassrasur|Parfum')).toEqual([]);
  });
  it('carries no CJK characters', () => {
    expect(grep('[\\x{3000}-\\x{9fff}]')).toEqual([]);
  });
});
```

- [ ] **Step 4: شغّل الاختبار وتأكّد أنه يفشل**

Run: `pnpm --filter web test lib/guard.test.ts`
Expected: FAIL — لا يوجد `app/` ولا `lib/` بعد.

- [ ] **Step 5: أنشئ الحد الأدنى: `app/layout.tsx` و `app/(site)/page.tsx` و `app/globals.css`**

`layout.tsx` يُصدّر `metadata` بعنوان `WUPP × FOLIE` ويضع `lang="de"` على `<html>`. الصفحة تُرجع عنوانًا واحدًا. `globals.css` يستورد `tailwindcss` فقط في هذه المهمة.

- [ ] **Step 6: ثبّت وابنِ وشغّل الاختبار**

Run: `pnpm install && pnpm build && pnpm --filter web test lib/guard.test.ts`
Expected: البناء ينجح بلا متغيّر بيئة، والاختبارات الثلاثة PASS.

- [ ] **Step 7: Commit**

```bash
git add -A && git commit -m "feat(web): scaffold the Next.js app and retire the static landing"
```

---

### Task 2: الألوان والخطوط

**Files:**

- Create: `apps/web/styles/tokens.css`, `apps/web/lib/fonts.ts`, `apps/web/lib/contrast.ts`
- Test: `apps/web/lib/contrast.test.ts`

**Interfaces:**

- Produces: `contrastRatio(hexA: string, hexB: string): number`؛ ومتغيّرات CSS الموثّقة في Global Constraints؛ و `fontClassName: string` من `lib/fonts.ts`.

- [ ] **Step 1: اكتب اختبار التباين الفاشل**

```ts
// apps/web/lib/contrast.test.ts
import { describe, expect, it } from 'vitest';
import { contrastRatio } from '@/lib/contrast';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../styles/tokens.css', import.meta.url), 'utf8');
const token = (name: string) => css.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})`))![1];

describe('known ratios', () => {
  it('scores white on black as 21', () => {
    expect(contrastRatio('#ffffff', '#000000')).toBeCloseTo(21, 1);
  });
});

describe('the brand reads on both surfaces', () => {
  it('puts lime only where it is legible: on ink', () => {
    expect(contrastRatio(token('lime'), token('ink'))).toBeGreaterThanOrEqual(4.5);
  });
  it('gives light surfaces a darkened lime', () => {
    expect(contrastRatio(token('lime-ink'), token('paper'))).toBeGreaterThanOrEqual(4.5);
  });
  it('keeps no red token behind', () => {
    expect(css).not.toMatch(/--red\s*:/);
  });
});
```

- [ ] **Step 2: شغّله وتأكّد أنه يفشل**

Run: `pnpm --filter web test lib/contrast.test.ts`
Expected: FAIL — `@/lib/contrast` غير موجود.

- [ ] **Step 3: نفّذ `contrastRatio(hexA: string, hexB: string): number` في `apps/web/lib/contrast.ts`**

نسبة WCAG 2.1: حوّل كل قناة إلى sRGB خطّي، احسب الإضاءة النسبية، ثم `(L1 + 0.05) / (L2 + 0.05)` بالأفتح أولًا.

- [ ] **Step 4: اكتب `styles/tokens.css`**

انقل ملف المصدر `styles/tokens.css` كما هو، ثم: احذف `--red` وضع مكانه `--lime: #8FD400` و `--lime-ink` بقيمة أغمق تحقّق 4.5:1 على `--paper`، واضبط `--ink-2: #121212` و `--paper: #f2f3f1`، وأضف `--chrome` كتدرّج العناوين المعدنية منقولًا من `legacy-landing/styles-wupp.css`.

- [ ] **Step 5: اكتب `lib/fonts.ts`**

صدّر `archivo` و `archivoBlack` و `jetbrainsMono` من `next/font/google`، و `fontClassName` يجمع متغيّراتها الثلاثة. لا Caveat.

- [ ] **Step 6: شغّل الاختبارات**

Run: `pnpm --filter web test lib/contrast.test.ts`
Expected: الخمسة PASS.

- [ ] **Step 7: Commit**

```bash
git add -A && git commit -m "feat(brand): lime on ink, a darkened lime on paper, and Archivo with JetBrains Mono"
```

---

### Task 3: اللوغو والصور

**Files:**

- Create: `apps/web/public/media/wupp-logo.png`, `apps/web/public/icon.svg`, `apps/web/public/og.jpg`, `apps/web/scripts/assets.mjs`
- Test: `apps/web/lib/assets.test.ts`

**Interfaces:**

- Produces: `/media/wupp-logo.png` شفافًا، ومسارات الصور التي يشير إليها `lib/content.ts` في المهمة 5.

- [ ] **Step 1: اكتب اختبار سلامة الملفات الفاشل**

```ts
// apps/web/lib/assets.test.ts
import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';

const dir = new URL('../public/media/', import.meta.url);
const files = () => readdirSync(dir).filter((f) => f.endsWith('.png'));

describe('every shipped png is whole', () => {
  it('ships at least one', () => expect(files().length).toBeGreaterThan(0));
  it('ends each one with IEND', () => {
    for (const f of files()) {
      const d = readFileSync(new URL(f, dir));
      expect(d.subarray(-8, -4).toString('latin1'), f).toBe('IEND');
    }
  });
  it('never lands exactly on the 192 KiB cut', () => {
    for (const f of files()) {
      expect(readFileSync(new URL(f, dir)).length, f).not.toBe(196608);
    }
  });
  it('keeps the logo transparent', () => {
    const d = readFileSync(new URL('wupp-logo.png', dir));
    expect(d.readUInt8(25)).toBe(6); // IHDR colour type 6 = RGBA
  });
});
```

- [ ] **Step 2: شغّله وتأكّد أنه يفشل**

Run: `pnpm --filter web test lib/assets.test.ts`
Expected: FAIL — المجلد غير موجود.

- [ ] **Step 3: اكتب `scripts/assets.mjs` لتوليد الصور من ملفات الريبو المقطوعة**

يقرأ من `legacy-landing/assets/`. لكل PNG: اجمع حمولات `IDAT` كلها بما فيها المقطوعة، فُكّها بـ `zlib` متسامحًا مع القطع، واحسب عدد السطور السليمة، ثم أعد بناء PNG صحيح بهذا الارتفاع.

للّوغو خاصّة: أكمل القوس السفلي بعكس الشريط العلوي رأسيًا مع تدرّج دمج بعرض 40 بكسل، ثم ارفع الخلفية السوداء بمفتاح إضاءة — شفاف تحت 10، معتم فوق 52، وتدرّج بينهما — مع قسمة اللون على ألفا حتى تبقى الهالة بلونها.

لصور السيارات: اقصص كل واحدة إلى الجزء السليم ثم إلى نسبة 16:9 من أعلاها.

- [ ] **Step 4: شغّل السكربت وافحص النتيجة بعينك**

Run: `node apps/web/scripts/assets.mjs`
Expected: خمسة ملفات في `public/media/`. افتح اللوغو وتأكّد أن الحلقة مغلقة والخلفية شفافة.

- [ ] **Step 5: ولّد الألواح المجرّدة لبقية الفتحات**

في موقع المصدر أربع عشرة فتحة صورة، والمستردّ منها ثلاث. البقيّة ألواح SVG بلوحة العلامة، تُكتب يدويًا في `apps/web/components/site/panels/` لا تُولّد: نسيج فولية، أثر ممسحة، حياكة كربون، تدرّج كروم. **لا تُنقل أي صورة من `yasin-barber/public/media/` فيها ماكينة أو مشط أو موس أو شعر.** فيديو الخلفية `hero-background-waves.mp4` يُنقل كما هو مع مرشّح `hue-rotate` نحو الأخضر.

كل لوح مكوّن يقبل `className` ويملأ أبعاد حاويته.

- [ ] **Step 6: شغّل الاختبارات**

Run: `pnpm --filter web test lib/assets.test.ts`
Expected: الأربعة PASS.

- [ ] **Step 7: Commit**

```bash
git add -A && git commit -m "feat(media): recover the truncated logo, crop the car photos, draw the rest as panels"
```

---

### Task 4: حقائق المحل والخدمات

**Files:**

- Create: `apps/web/lib/demo/shop.ts`, `apps/web/lib/demo/services.ts`
- Create: `apps/web/lib/settings.ts` (منقول ومعدَّل من المصدر)
- Test: `apps/web/lib/settings.test.ts`

**Interfaces:**

- Consumes: لا شيء.
- Produces: `getSettings(): Promise<Settings>`، `getServices(locale?: Locale): Promise<Service[]>`، `formatHours(hours, closed?)`، `formatEuro(cents)` — بنفس تواقيع المصدر. و `SHOP: ShopInfo` و `SERVICES: Service[]` من `lib/demo/`.

- [ ] **Step 1: اكتب الاختبار الفاشل**

```ts
// apps/web/lib/settings.test.ts
import { describe, expect, it } from 'vitest';
import { getSettings, getServices, formatHours } from '@/lib/settings';

describe('the shop', () => {
  it('states the real address', async () => {
    const { shop } = await getSettings();
    expect(shop.street).toBe('Vor d. Beule 9');
    expect(shop.zip).toBe('42277');
    expect(shop.city).toBe('Wuppertal');
  });
  it('invents no contact detail that is not known', async () => {
    const { shop } = await getSettings();
    expect([shop.phone, shop.whatsapp, shop.email]).toEqual(['', '', '']);
  });
  it('needs no environment and never throws', async () => {
    await expect(getSettings()).resolves.toBeDefined();
  });
});

describe('the services', () => {
  it('offers the four wrapping services and the three packages', async () => {
    const s = await getServices('de');
    expect(s.filter((x) => !x.isPackage).map((x) => x.slug)).toEqual([
      'vollfolierung',
      'farbwechsel',
      'lackschutzfolie',
      'scheibentoenung',
    ]);
    expect(s.filter((x) => x.isPackage).map((x) => x.slug)).toEqual([
      'teilfolierung',
      'vollpaket',
      'rundum-schutz',
    ]);
  });
  it('prices nothing, because every job is quoted after an inspection', async () => {
    expect((await getServices()).every((x) => x.priceCents === 0)).toBe(true);
  });
  it('makes the inspection a short appointment', async () => {
    expect((await getServices()).every((x) => x.durationMin === 30)).toBe(true);
  });
});

describe('formatHours', () => {
  it('labels a day with no ranges as closed', () => {
    const hours = {
      mon: [],
      tue: [['09:00', '18:00']],
      wed: [],
      thu: [],
      fri: [],
      sat: [],
      sun: [],
    } as never;
    expect(formatHours(hours, 'geschlossen')[0][1]).toBe('geschlossen');
  });
});
```

- [ ] **Step 2: شغّله وتأكّد أنه يفشل**

Run: `pnpm --filter web test lib/settings.test.ts`

- [ ] **Step 3: اكتب `lib/demo/shop.ts`**

صدّر `SHOP: ShopInfo` بالعنوان أعلاه و `name: 'WUPP × FOLIE'` و `legalName` فارغًا و `phone` و `whatsapp` و `email` و `instagram` سلاسل فارغة، و `HOURS: HoursMap` بأيام مغلقة حتى تُعرف الساعات. ضع فوق الملف تعليقًا بأن هذه هي النقطة الوحيدة التي تُملأ فيها بيانات التواصل.

- [ ] **Step 4: اكتب `lib/demo/services.ts`**

سبعة عناصر بالـ slugs أعلاه، `priceCents: 0` و `durationMin: 30` و `bufferMin: 0`، و `category` من `'wrap' | 'protection' | 'glass' | 'package'`، والأسماء والأوصاف الألمانية منقولة من `legacy-landing/wupp/Features.jsx` و `Pricing.jsx`.

- [ ] **Step 5: انقل `lib/settings.ts` من المصدر وبدّل مصدره**

احتفظ بـ `ShopInfo` و `Settings` و `Service` و `HoursMap` وكل الدوال المُصدَّرة بتواقيعها. احذف من `Settings` الحقول `referral` و `payments` و `cardPolicy`. استبدل جسمي `getSettings` و `getServices` بقراءة من `lib/demo/`، واحذف استيراد `@/lib/supabase/public`. احذف `category: 'haircut' | ...` وضع مكانه الفئات الجديدة.

- [ ] **Step 6: شغّل الاختبارات**

Run: `pnpm --filter web test lib/settings.test.ts`
Expected: السبعة PASS.

- [ ] **Step 7: Commit**

```bash
git add -A && git commit -m "feat(shop): the real Wuppertal address, seven wrapping services, and no invented contact"
```

---

### Task 5: نصّ الموقع العام

**Files:**

- Create: `apps/web/lib/content.ts`, `apps/web/lib/i18n/` (منقول من المصدر)
- Test: `apps/web/lib/content.test.ts`

**Interfaces:**

- Consumes: مسارات الصور من المهمة 3.
- Produces: `contentFor(locale: Locale): Content`، `getContent(): Promise<Content>`، `useContent(): Content`، و `site` بحقول `name` و `wordmark` و `wordmarkSub` و `city`.

- [ ] **Step 1: اكتب الاختبار الفاشل**

```ts
// apps/web/lib/content.test.ts
import { describe, expect, it } from 'vitest';
import { contentFor, site } from '@/lib/content';

const keys = (o: unknown, p = ''): string[] =>
  o && typeof o === 'object' && !Array.isArray(o)
    ? Object.entries(o).flatMap(([k, v]) => [`${p}${k}`, ...keys(v, `${p}${k}.`)])
    : [];

describe('both languages', () => {
  it('carry exactly the same keys', () => {
    expect(keys(contentFor('en'))).toEqual(keys(contentFor('de')));
  });
  it('leave no string empty', () => {
    const empty = JSON.stringify(contentFor('de')).match(/""/g) ?? [];
    expect(empty).toEqual([]);
  });
});

describe('the brand', () => {
  it('is the wrapping studio, not the barber', () => {
    expect(site.wordmark).toBe('WUPP × FOLIE');
    expect(site.wordmarkSub).toBe('IHR FOLIERER IM TAL');
    expect(site.city).toBe('Wuppertal');
  });
  it('navigates to the wrapping pages and to no perfume shop', () => {
    expect(contentFor('de').nav.map((n) => n.href)).toEqual([
      '/leistungen',
      '/galerie',
      '/ueber',
      '/termin',
    ]);
  });
  it('names the four services in German', () => {
    expect(contentFor('de').services.blocks.map((b) => b.title)).toEqual([
      'Vollfolierung',
      'Farbwechsel',
      'Lackschutzfolie',
      'Scheibentönung',
    ]);
  });
  it('quotes every package rather than pricing it', () => {
    expect(contentFor('de').packages.cards.every((c) => c.price === null)).toBe(true);
  });
  it('walks the customer through three steps', () => {
    expect(contentFor('de').process.steps.map((s) => s.n)).toEqual(['01', '02', '03']);
  });
});
```

- [ ] **Step 2: شغّله وتأكّد أنه يفشل**

- [ ] **Step 3: انقل `lib/i18n/` من المصدر**

انقل المجلد كله، وغيّر `LOCALE_COOKIE` من `yb_lang` إلى `wf_lang`، واحذف من `dict/de.ts` و `dict/en.ts` مفاتيح الميزات المحذوفة.

- [ ] **Step 4: اكتب `lib/content.ts`**

ابنِ على واجهة `Content` من المصدر مع هذه التعديلات: احذف قسم `parfums` كله وحقل `marker.kanji` من كل قسم، وغيّر `packages.cards[].price` إلى `number | null`، وأضف قسمين جديدين:

```ts
process: {
  eyebrow: string;
  headline: string;
  steps: {
    n: string;
    title: string;
    body: string;
  }
  [];
}
faq: {
  eyebrow: string;
  headline: string;
  items: {
    q: string;
    a: string;
  }
  [];
}
```

النصّ الألماني كله يُنقل حرفيًا من `legacy-landing/wupp/` — الملفات `Features.jsx` و `Pricing.jsx` و `Process.jsx` و `FAQ.jsx` و `Hero.jsx` و `WhyWerk.jsx`. الإنجليزية تُترجم عنها. المؤشّر التقني يحلّ محلّ الكانجي: `01 / VOLL` و `02 / FARBE` و `03 / SCHUTZ` و `04 / GLAS`.

- [ ] **Step 5: شغّل الاختبارات**

Run: `pnpm --filter web test lib/content.test.ts lib/guard.test.ts`
Expected: كلها PASS، بما فيها حارس المفردات من المهمة 1.

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "feat(content): the studio's German copy in both languages, with the kanji markers gone"
```

---

### Task 6: أقسام الموقع العام ومساراته

**Files:**

- Create: `apps/web/components/site/*`, `apps/web/components/ui/*`, `apps/web/components/motion/*`, `apps/web/lib/motion/*`, `apps/web/styles/{shell,hero,sections,pages,reveal}.css`
- Create: `apps/web/app/(site)/{layout.tsx,page.tsx,leistungen/page.tsx,galerie/page.tsx,ueber/page.tsx}`, `apps/web/app/{not-found.tsx,robots.ts,sitemap.ts}`
- Test: `apps/web/e2e/screens.spec.ts`

**Interfaces:**

- Consumes: `useContent()` و `getSettings()` من المهمتين 4 و 5.
- Produces: المسارات العامة، ومكوّن `<Marker text label>` بلا كانجي.

- [ ] **Step 1: اكتب اختبار الشاشات الفاشل**

```ts
// apps/web/e2e/screens.spec.ts
import { expect, test } from '@playwright/test';

const routes = ['/', '/leistungen', '/galerie', '/ueber'];

for (const path of routes) {
  test(`${path} renders without a console error`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1, h2').first()).toBeVisible();
    expect(errors).toEqual([]);
  });
}

test('the retired pages are gone', async ({ page }) => {
  for (const path of ['/parfums', '/impressum', '/datenschutz', '/agb']) {
    expect((await page.goto(path))?.status()).toBe(404);
  }
});

test('reduced motion still settles the hero on its final state', async ({ browser }) => {
  const page = await (await browser.newContext({ reducedMotion: 'reduce' })).newPage();
  await page.goto('/');
  await expect(page.getByText('WUPP × FOLIE').first()).toBeVisible();
  await expect(page.locator('.hero-sub')).toBeVisible();
});
```

- [ ] **Step 2: شغّله وتأكّد أنه يفشل**

Run: `pnpm --filter web e2e e2e/screens.spec.ts --trace off`

- [ ] **Step 3: انقل المكوّنات والأنماط من المصدر**

انقل `components/ui/` و `components/motion/` و `lib/motion/` كما هي. انقل من `components/site/`: `Hero` و `About` و `Services` و `Packages` و `Gallery` و `MoreWork` و `Highlights` و `Nav` و `Footer` و `PageHeader` و `JsonLd` و `StickyPill` و `CookieBanner`. **لا تنقل** `Parfums` ولا `OfferBanner` ولا `VoucherBanner` ولا `LegalBits` ولا `LegalPage`.

انقل الأنماط الخمسة أعلاه، واستبدل في كلها `var(--red)` حسب سطحها: `var(--lime)` على الأسطح الغامقة و `var(--lime-ink)` على الورقية.

- [ ] **Step 4: احذف الكانجي من `components/ui/Marker.tsx`**

البديل: `label` بخط mono يُعرض بعد `text`. حدّث كل نداء بحيث يمرّر `label` بدل `kanji`.

- [ ] **Step 5: اكتب المسارات**

`app/(site)/layout.tsx` منقول مع حذف روابط القانوني من الفوتر. `page.tsx` يُركّب بالترتيب: `Hero`، `About`، `Services`، `Process`، `Packages`، `Gallery`، `MoreWork`، `FAQ`، `Highlights`. احذف `app/(booking)` و `app/(client)` و `app/(kiosk)` و `app/(auth)` و `app/auth` و `app/api/stripe` إن نُقلت.

في `Hero`: يبقى `site.wordmark` بحركة `ScrambleText`. اللوغو صورةً يظهر في `Nav` والفوتر على الخلفية الغامقة فقط.

- [ ] **Step 6: شغّل الاختبارات**

Run: `pnpm --filter web e2e e2e/screens.spec.ts --trace off`
Expected: الستة PASS.

- [ ] **Step 7: Commit**

```bash
git add -A && git commit -m "feat(site): the public pages, recoloured, with the perfume and legal routes dropped"
```

---

### Task 7: قسما Ablauf و FAQ

**Files:**

- Create: `apps/web/components/site/Process.tsx`, `apps/web/components/site/FAQ.tsx`
- Modify: `apps/web/styles/sections.css`
- Test: `apps/web/e2e/sections.spec.ts`

**Interfaces:**

- Consumes: `useContent().process` و `.faq` من المهمة 5.
- Produces: `<Process />` و `<FAQ />`.

- [ ] **Step 1: اكتب الاختبار الفاشل**

```ts
// apps/web/e2e/sections.spec.ts
import { expect, test } from '@playwright/test';

test('the three steps are on the home page in order', async ({ page }) => {
  await page.goto('/#ablauf');
  await expect(page.locator('[data-step]')).toHaveCount(3);
  await expect(page.locator('[data-step]').first()).toContainText('Beratung');
});

test('an answer opens and closes', async ({ page }) => {
  await page.goto('/#faq');
  const first = page.locator('[data-faq] button').first();
  const answer = page.locator('[data-faq] [role="region"]').first();
  await expect(answer).toBeHidden();
  await first.click();
  await expect(answer).toBeVisible();
  await first.click();
  await expect(answer).toBeHidden();
});
```

- [ ] **Step 2: شغّله وتأكّد أنه يفشل**

- [ ] **Step 3: نفّذ `Process` و `FAQ`**

`Process`: ثلاث بطاقات مرقّمة، كل واحدة `data-step`، الرقم بخط mono. **لا تنقل** رسومات `legacy-landing/wupp/Process.jsx`: فيها رادار ماكينات ومخطّط إنتاج من قالب صناعي لا علاقة له بالفوليه. ضع مكانها رسم SVG بسيط لكل خطوة بلوحة العلامة.

`FAQ`: قائمة `<details>`-شكلًا مبنية بـ `button` و `role="region"`، واحدة مفتوحة في كل مرة، يعمل بلوحة المفاتيح.

- [ ] **Step 4: ركّبهما في الصفحة الرئيسية وشغّل الاختبارات**

Run: `pnpm --filter web e2e e2e/sections.spec.ts --trace off`

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat(site): the three-step Ablauf and the FAQ, without the industrial template's leftovers"
```

---

### Task 8: المخزن التجريبي

**Files:**

- Create: `apps/web/lib/demo/types.ts`, `apps/web/lib/demo/seed.ts`, `apps/web/lib/demo/store.ts`
- Test: `apps/web/lib/demo/store.test.ts`

**Interfaces:**

- Produces:
  - `Vehicle { id, customerId, make, model, year, plate, film, colour }`
  - `Customer { id, name, phone, email, since }`
  - `Job { id, vehicleId, kind, status: 'geplant'|'in_arbeit'|'fertig', from: string, to: string }` بتواريخ `YYYY-MM-DD`
  - `Inquiry { id, name, email, phone, vehicle: Pick<Vehicle,'make'|'model'|'year'|'plate'>, wish, slot: string|null, status: 'neu'|'besichtigt'|'angebot'|'beauftragt', createdAt }`
  - `loadStore(): DemoStore`، `saveStore(s: DemoStore): void`، `resetStore(): DemoStore`، `useStore(): [DemoStore, (fn: (s: DemoStore) => DemoStore) => void]`

- [ ] **Step 1: اكتب الاختبار الفاشل**

```ts
// apps/web/lib/demo/store.test.ts
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { loadStore, saveStore, resetStore } from '@/lib/demo/store';

describe('a browser that has never seen the site', () => {
  beforeEach(() => globalThis.localStorage?.clear());
  it('starts from the seed, not from nothing', () => {
    const s = loadStore();
    expect(s.customers.length).toBeGreaterThan(0);
    expect(s.jobs.length).toBeGreaterThan(0);
  });
  it('gives every job a vehicle that exists', () => {
    const s = loadStore();
    const ids = new Set(s.vehicles.map((v) => v.id));
    expect(s.jobs.every((j) => ids.has(j.vehicleId))).toBe(true);
  });
  it('spans each job over at least three days', () => {
    for (const j of loadStore().jobs) {
      const days = (Date.parse(j.to) - Date.parse(j.from)) / 86400000;
      expect(days).toBeGreaterThanOrEqual(2);
    }
  });
});

describe('a browser that refuses storage', () => {
  it('still loads and still saves without throwing', () => {
    const boom = () => {
      throw new Error('QuotaExceededError');
    };
    vi.stubGlobal('localStorage', { getItem: boom, setItem: boom, removeItem: boom, clear: boom });
    expect(() => loadStore()).not.toThrow();
    expect(() => saveStore(resetStore())).not.toThrow();
    expect(loadStore().customers.length).toBeGreaterThan(0);
    vi.unstubAllGlobals();
  });
});

describe('what is written stays', () => {
  it('reads back a change made through saveStore', () => {
    const s = loadStore();
    saveStore({ ...s, inquiries: [...s.inquiries, { ...s.inquiries[0], id: 'x1' }] });
    expect(loadStore().inquiries.some((i) => i.id === 'x1')).toBe(true);
  });
});
```

- [ ] **Step 2: شغّله وتأكّد أنه يفشل**

- [ ] **Step 3: اكتب `types.ts` و `seed.ts`**

البذرة: ستة زبائن بأسماء ألمانية معقولة، وسبع سيارات بلوحات ڤوپرتال تبدأ بـ `W-`، وخمسة أشغال تمتدّ ثلاثة إلى سبعة أيام حول تاريخ اليوم، وستة طلبات موزّعة على الحالات الأربع. التواريخ تُحسب نسبةً إلى اليوم حتى لا تتقادم البذرة.

- [ ] **Step 4: اكتب `store.ts`**

مفتاح `wf_demo_v1`. كل وصول إلى `localStorage` داخل `try/catch` يسقط إلى نسخة في الذاكرة. `loadStore` يزرع البذرة حين لا يوجد شيء محفوظ تحت المفتاح؛ أمّا إذا وُجد محفوظ فيُحترم كما هو حتى لو كانت مجموعاته فارغة، لأن الشاشات لها حالات فارغة تُختبَر في المهمة 11. `useStore` خطّاف عميل يُعيد الحالة ودالة تحديث تحفظ وتُعلم المشتركين.

- [ ] **Step 5: شغّل الاختبارات**

Run: `pnpm --filter web test lib/demo/store.test.ts`
Expected: الستة PASS، منها حالتا Review Focus 2 و 3.

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "feat(demo): a seeded, storage-safe store shared by the site and the board"
```

---

### Task 9: مسار الحجز

**Files:**

- Create: `apps/web/components/booking/{BookingFlow,SlotPicker,VehicleStep,Success}.tsx`, `apps/web/lib/booking/{availability,tz}.ts`, `apps/web/app/(booking)/termin/page.tsx`
- Test: `apps/web/lib/booking/availability.test.ts`, `apps/web/e2e/booking.spec.ts`

**Interfaces:**

- Consumes: `getSettings()` و `getServices()` من المهمة 4؛ `useStore()` من المهمة 8.
- Produces: `getDaySlots(ymd: string, settings: Settings, services: Service[]): string[]`، و `<BookingFlow />` تُنهي بإضافة `Inquiry` إلى المخزن.

- [ ] **Step 1: اكتب اختبار الخانات الفاشل**

```ts
// apps/web/lib/booking/availability.test.ts
import { describe, expect, it } from 'vitest';
import { getDaySlots } from '@/lib/booking/availability';

const settings = (ranges: [string, string][]) =>
  ({
    hours: { mon: ranges, tue: [], wed: [], thu: [], fri: [], sat: [], sun: [] },
    slotStep: 30,
    specialHours: {},
  }) as never;

describe('getDaySlots', () => {
  it('offers half-hour slots across an open day', () => {
    expect(getDaySlots('2026-12-07', settings([['09:00', '11:00']]), [])).toEqual([
      '09:00',
      '09:30',
      '10:00',
      '10:30',
    ]);
  });
  it('offers nothing on a closed day', () => {
    expect(getDaySlots('2026-12-08', settings([['09:00', '17:00']]), [])).toEqual([]);
  });
  it('offers nothing when the day has no ranges at all', () => {
    expect(getDaySlots('2026-12-07', settings([]), [])).toEqual([]);
  });
  it('never offers a slot whose inspection would run past closing', () => {
    expect(getDaySlots('2026-12-07', settings([['09:00', '09:20']]), [])).toEqual([]);
  });
});
```

- [ ] **Step 2: شغّله وتأكّد أنه يفشل**

- [ ] **Step 3: انقل `lib/booking/tz.ts` ونفّذ `getDaySlots`**

انقل `tz.ts` كما هو. اكتب `availability.ts` من جديد بالتوقيع أعلاه — نسخة مبسّطة من دالة المصدر بلا قراءة قاعدة ولا مواعيد محجوزة ولا إغلاقات، لأن المعاينة مجانية وغير محدودة في العرض التجريبي.

- [ ] **Step 4: اكتب اختبار المسار الفاشل**

```ts
// apps/web/e2e/booking.spec.ts
import { expect, test } from '@playwright/test';

test('a visitor books an inspection and it lands on the board', async ({ page }) => {
  await page.goto('/termin');
  await page.getByRole('button', { name: /Vollfolierung/ }).click();
  await page.locator('[data-slot]').first().click();
  await page.getByLabel('Marke').fill('Audi');
  await page.getByLabel('Modell').fill('RS5');
  await page.getByLabel('Kennzeichen').fill('W-XF 123');
  await page.getByLabel('Name').fill('Testfahrer');
  await page.getByLabel('E-Mail').fill('test@example.de');
  await page.getByRole('button', { name: /Anfrage senden/ }).click();
  await expect(page.getByText(/Anfrage/)).toBeVisible();

  await page.goto('/admin?code=demo');
  await page.getByRole('link', { name: 'Anfragen' }).click();
  await expect(page.getByText('W-XF 123')).toBeVisible();
});

test('the summary quotes no euro figure', async ({ page }) => {
  await page.goto('/termin');
  await page.getByRole('button', { name: /Vollfolierung/ }).click();
  await expect(page.locator('body')).not.toContainText('€');
  await expect(page.getByText('Preis auf Anfrage')).toBeVisible();
});
```

- [ ] **Step 5: نفّذ مكوّنات المسار**

ثلاث خطوات: اختيار الخدمة، ثم الخانة عبر `SlotPicker` (كل خانة `data-slot`)، ثم `VehicleStep` بحقول `Marke` و `Modell` و `Baujahr` و `Kennzeichen` و `Wunschfarbe` وملاحظة حرّة، مع الاسم والبريد والهاتف. الشريط اللاصق يعرض الخدمة والموعد و `Preis auf Anfrage` — **لا يعرض أي مبلغ**.

عند الإرسال: أضف `Inquiry` بحالة `'neu'` إلى المخزن، واعرض `Success` برقم مرجعي، وافتح مسودّة بريد عبر `mailto:` مُعبّأة بالتفاصيل. وما دام `SHOP.whatsapp` فارغًا فلا يُعرض زرّ واتساب.

- [ ] **Step 6: شغّل الاختبارات**

Run: `pnpm --filter web test lib/booking && pnpm --filter web e2e e2e/booking.spec.ts --trace off`
Expected: الستة PASS، منها حالة Review Focus 4.

- [ ] **Step 7: Commit**

```bash
git add -A && git commit -m "feat(booking): an inspection request that collects the vehicle instead of a price"
```

---

### Task 10: هيكل اللوحة وبوابتها

**Files:**

- Create: `apps/web/app/(admin)/admin/layout.tsx`, `apps/web/components/admin/{AdminNav,Gate}.tsx`, `apps/web/components/app/*` (منقول), `apps/web/styles/{admin,app-shell}.css`
- Test: `apps/web/e2e/admin-gate.spec.ts`

**Interfaces:**

- Consumes: `useStore()` من المهمة 8.
- Produces: `<Gate />` تحرس كل ما تحتها؛ وتخطيط اللوحة بروابطها الست.

- [ ] **Step 1: اكتب اختبار البوابة الفاشل**

```ts
// apps/web/e2e/admin-gate.spec.ts
import { expect, test } from '@playwright/test';

test('a stranger sees the gate and no workshop data', async ({ page }) => {
  const res = await page.goto('/admin');
  expect(res?.status()).toBe(200);
  await expect(page.getByLabel(/Zugangscode/)).toBeVisible();
  const html = await page.content();
  for (const leak of ['W-', 'Vollfolierung', 'Anfragen']) expect(html).not.toContain(leak);
});

test('the demo link opens straight through', async ({ page }) => {
  await page.goto('/admin?code=demo');
  await expect(page.getByLabel(/Zugangscode/)).toBeHidden();
  await expect(page.getByRole('link', { name: 'Heute' })).toBeVisible();
});

test('the board asks search engines to stay out', async ({ page }) => {
  await page.goto('/admin?code=demo');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
});
```

- [ ] **Step 2: شغّله وتأكّد أنه يفشل**

- [ ] **Step 3: انقل `components/app/` والأنماط**

انقل `components/app/` كما هي — `AppShell` و `Sheet` و `Toast` و `Form` و `ui` و `icons` و `PageBar` و `useMedia`، واحذف `ThemeSwitch` إن ربطت بإعدادات الخادم. انقل `styles/admin.css` و `styles/app-shell.css` مع استبدال `var(--red)` كما في المهمة 6.

- [ ] **Step 4: نفّذ `Gate` والتخطيط**

`Gate` مكوّن عميل: يقرأ `code` من الرابط أو من `sessionStorage`، وما لم يطابق `demo` لا يُصيّر أطفاله إطلاقًا — لا مخفيّين بـ CSS، بل غير موجودين في الشجرة. التخطيط يُصدّر `metadata.robots = { index: false, follow: false }` وروابطه: Heute و Kalender و Anfragen و Fahrzeuge و Umsatz و Einstellungen، والعلامة في أعلى الشريط هي اللوغو على خلفية غامقة.

- [ ] **Step 5: شغّل الاختبارات**

Run: `pnpm --filter web e2e e2e/admin-gate.spec.ts --trace off`
Expected: الثلاثة PASS، منها حالة Review Focus 1.

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "feat(admin): the board's shell behind a code gate that renders nothing without it"
```

---

### Task 11: شاشات Heute و Kalender و Anfragen

**Files:**

- Create: `apps/web/components/admin/{HeuteScreen,KalenderScreen,AnfragenScreen}.tsx`
- Create: `apps/web/app/(admin)/admin/{page.tsx,kalender/page.tsx,anfragen/page.tsx}`
- Test: `apps/web/e2e/admin-screens.spec.ts`

**Interfaces:**

- Consumes: `useStore()` و الأنواع من المهمة 8.
- Produces: الشاشات الثلاث.

- [ ] **Step 1: اكتب الاختبار الفاشل**

```ts
// apps/web/e2e/admin-screens.spec.ts
import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/admin?code=demo');
});

test("Heute lists today's inspections and the cars in the shop", async ({ page }) => {
  await expect(page.locator('[data-inspection]').first()).toBeVisible();
  await expect(page.locator('[data-in-shop]').first()).toBeVisible();
});

test('marking a job finished sticks across a reload', async ({ page }) => {
  const card = page.locator('[data-in-shop]').first();
  const plate = await card.getAttribute('data-in-shop');
  await card.getByRole('button', { name: /fertig/i }).click();
  await page.reload();
  await expect(page.locator(`[data-in-shop="${plate}"]`)).toContainText('fertig');
});

test('Kalender draws each job as one bar spanning its days', async ({ page }) => {
  await page.getByRole('link', { name: 'Kalender' }).click();
  const bar = page.locator('[data-job-bar]').first();
  await expect(bar).toBeVisible();
  expect(Number(await bar.getAttribute('data-days'))).toBeGreaterThanOrEqual(3);
});

test('an inquiry moves to the next status and stays there', async ({ page }) => {
  await page.getByRole('link', { name: 'Anfragen' }).click();
  const row = page.locator('[data-inquiry]').first();
  await row.getByRole('button', { name: /besichtigt/i }).click();
  await page.reload();
  await page.getByRole('link', { name: 'Anfragen' }).click();
  await expect(page.locator('[data-inquiry]').first()).toContainText('besichtigt');
});

test('every board screen survives an empty store', async ({ page }) => {
  await page.evaluate(() =>
    localStorage.setItem(
      'wf_demo_v1',
      JSON.stringify({
        customers: [],
        vehicles: [],
        jobs: [],
        inquiries: [],
        empty: true,
      }),
    ),
  );
  for (const name of ['Heute', 'Kalender', 'Anfragen', 'Fahrzeuge', 'Umsatz']) {
    await page.getByRole('link', { name }).click();
    await expect(page.locator('[data-empty]')).toBeVisible();
  }
});
```

- [ ] **Step 2: شغّله وتأكّد أنه يفشل**

- [ ] **Step 3: نفّذ `HeuteScreen`**

عمودان: معاينات اليوم من `inquiries` ذوات `slot` اليوم، كل واحدة `data-inspection`؛ والسيارات في الورشة من `jobs` بحالة `'in_arbeit'`، كل واحدة `data-in-shop="<plate>"` وفيها زرّ ينقل الحالة إلى `'fertig'` عبر `useStore`.

- [ ] **Step 4: نفّذ `KalenderScreen`**

شبكة أسبوعين، عمود لكل يوم. كل `Job` شريط واحد `data-job-bar` و `data-days` بعدد أيامه، يمتدّ عبر الأعمدة بـ `grid-column: span`. **لا تنقل** `WeekCalendar` ولا `DayView` من المصدر: كلاهما شبكة دقائق داخل يوم واحد ولا يرسمان شريطًا عابرًا للأيام.

- [ ] **Step 5: نفّذ `AnfragenScreen`**

جدول، كل صفّ `data-inquiry`، أعمدته: التاريخ والاسم والسيارة واللوحة والرغبة والحالة. أزرار تنقل الحالة في اتجاه واحد: `neu` ثم `besichtigt` ثم `angebot` ثم `beauftragt`.

- [ ] **Step 6: أضف حالة فارغة لكل شاشة**

عنصر `data-empty` بنصّ ألماني يشرح أن لا شيء بعد، يُعرض حين تكون المجموعة فارغة.

- [ ] **Step 7: شغّل الاختبارات**

Run: `pnpm --filter web e2e e2e/admin-screens.spec.ts --trace off`
Expected: الخمسة PASS.

- [ ] **Step 8: Commit**

```bash
git add -A && git commit -m "feat(admin): today, a calendar of multi-day bars, and the inquiry pipeline"
```

---

### Task 12: شاشات Fahrzeuge و Einstellungen و Umsatz

**Files:**

- Create: `apps/web/components/admin/{FahrzeugeScreen,FahrzeugDetail,EinstellungenScreen,UmsatzScreen}.tsx`
- Create: `apps/web/app/(admin)/admin/{fahrzeuge/page.tsx,fahrzeuge/[id]/page.tsx,umsatz/page.tsx,einstellungen/page.tsx}`
- Test: `apps/web/e2e/admin-fahrzeuge.spec.ts`

**Interfaces:**

- Consumes: `useStore()` من المهمة 8؛ `getSettings()` من المهمة 4.
- Produces: الشاشات الأربع.

- [ ] **Step 1: اكتب الاختبار الفاشل**

```ts
// apps/web/e2e/admin-fahrzeuge.spec.ts
import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/admin?code=demo');
});

test('a vehicle profile shows the car, not a loyalty card', async ({ page }) => {
  await page.getByRole('link', { name: 'Fahrzeuge' }).click();
  await page.locator('[data-vehicle]').first().click();
  for (const label of ['Marke', 'Modell', 'Kennzeichen', 'Folie', 'Farbe']) {
    await expect(page.getByText(label, { exact: false })).toBeVisible();
  }
  for (const gone of ['Treue', 'Guthaben', 'No-Show', 'Fade']) {
    await expect(page.locator('body')).not.toContainText(gone);
  }
});

test('an edit in Einstellungen sticks across a reload', async ({ page }) => {
  await page.getByRole('link', { name: 'Einstellungen' }).click();
  await page.getByLabel('Telefon').fill('0202 1234567');
  await page.getByRole('button', { name: /Speichern/ }).click();
  await page.reload();
  await page.getByRole('link', { name: 'Einstellungen' }).click();
  await expect(page.getByLabel('Telefon')).toHaveValue('0202 1234567');
});

test('Umsatz shows figures and claims no payment provider', async ({ page }) => {
  await page.getByRole('link', { name: 'Umsatz' }).click();
  await expect(page.locator('[data-kpi]').first()).toBeVisible();
  await expect(page.locator('body')).not.toContainText('Stripe');
});
```

- [ ] **Step 2: شغّله وتأكّد أنه يفشل**

- [ ] **Step 3: نفّذ `FahrzeugeScreen` و `FahrzeugDetail`**

قائمة بطاقات `data-vehicle` فيها اللوحة والماركة والموديل. التفصيل: بيانات السيارة ومالكها وتاريخ أشغالها وخانتا صورة قبل وبعد تعرضان نائبًا ما دامت لا صور.

- [ ] **Step 4: نفّذ `EinstellungenScreen`**

نموذج على حقول `SHOP` وساعات الدوام، يكتب في المخزن. هذه الشاشة هي ما يملأ به صاحب المحل هاتفه وساعاته أثناء العرض نفسه.

- [ ] **Step 5: نفّذ `UmsatzScreen`**

ثلاث بطاقات `data-kpi` محسوبة من `jobs`: عدد الأشغال المنجزة هذا الشهر، وعدد السيارات في الورشة، ومعدّل أيام الشغل. بلا مبالغ، لأن لا أسعار في المخزن.

- [ ] **Step 6: شغّل الاختبارات**

Run: `pnpm --filter web e2e e2e/admin-fahrzeuge.spec.ts --trace off`

- [ ] **Step 7: Commit**

```bash
git add -A && git commit -m "feat(admin): vehicle profiles, editable shop settings, and a workload summary"
```

---

### Task 13: التنظيف و CI وتعليمات النشر

**Files:**

- Modify: `.github/workflows/ci.yml`, `README.md`
- Delete: ما تبقّى من ملفات المصدر غير المستعملة
- Test: الحزمة كلها

**Interfaces:**

- Consumes: كل ما سبق.

- [ ] **Step 1: احذف ما لم يُنقل**

تأكّد أن الشجرة لا تحوي `supabase/` ولا `app/(kiosk)` ولا `app/(client)` ولا `app/(auth)` ولا `lib/{auth,payments,vouchers,waitlist,retention,offers,notifications,voice,attribution,email}` ولا `components/{kiosk,auth}` ولا `styles/{parfums,client,kiosk}.css`.

- [ ] **Step 2: شغّل البوّابة كاملة**

Run: `pnpm format:check && pnpm lint && pnpm typecheck && pnpm test && pnpm build`
Expected: الخمسة تنجح، والبناء بلا أي متغيّر بيئة.

- [ ] **Step 3: شغّل مجموعة Playwright كاملة**

Run: `pnpm --filter web e2e --trace off`
Expected: كل المواصفات تمرّ. لا تُعطَّل ولا تُستثنى أي واحدة لتخضيرها.

- [ ] **Step 4: حدّث `ci.yml` و `README.md`**

في `ci.yml` احذف كل خطوة تشير إلى أسرار أو إلى Supabase. في `README.md` اكتب خطوات ربط Vercel بالضبط: مجلد الجذر `apps/web`، إطار العمل Next.js، أمر البناء `pnpm build`، ولا متغيّرات بيئة؛ واذكر أن `legacy-landing/` مرجع لا يُخدَم، وأن بيانات التواصل تُملأ في `apps/web/lib/demo/shop.ts`.

- [ ] **Step 5: Commit وادفع**

```bash
git add -A && git commit -m "chore: green the pipeline and document the Vercel hookup"
git push -u origin claude/brave-einstein-8iurnb
```
