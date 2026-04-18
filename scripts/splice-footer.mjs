import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const file = path.join(__dirname, "..", "app", "page.tsx");

const FOOTER_CAMPAIGN_LINE = [
  "2026 ",
  "\uC11C\uC6B8 \uB300\uB3C4\uC2DC \uCEA0\uD398\uC778 \u00B7 \uC11C\uC6B8\uD654\uACE1\uB0A8\uBD80\uD68C\uC911",
].join("");

const nearbyRestaurants = `const nearbyRestaurants = [
  {
    name: "\u25CB\u25CB \uD55C\uC2DD\uB2F9",
    description: "\uD574\uC7A5\uC5D0\uB3C4 \uC88B\uACE0, \uB4E0\uB4E0\uD558\uAC8C \uD55C \uB07B \uD558\uAE30 \uC88B\uC740 \uC9D1\uBC25 \uAC19\uC740 \uB9DB\uC774\uC5D0\uC694.",
    walk: "\uD68C\uAD00\uC5D0\uC11C \uB3C4\uBCF4 \uC57D 5\uBD84",
  },
  {
    name: "\u25B3\u25B3 \uAE40\uBC25\u00B7\uBD84\uC2DD",
    description: "\uAC00\uBEDD\uAC8C \uBA39\uAE30 \uC88B\uC740 \uAE40\uBC25\uACFC \uBD84\uC2DD, \uD3EC\uC7A5\uB3C4 \uAC00\uB2A5\uD574\uC694.",
    walk: "\uD68C\uAD00\uC5D0\uC11C \uB3C4\uBCF4 \uC57D 4\uBD84",
  },
  {
    name: "\u25C7\u25C7 \uD55C\uC0C1\uCC28\uB9BC",
    description: "\uBC18\uCC2C \uAD6C\uC131\uC774 \uC815\uAC08\uD574\uC11C \uB098\uB220 \uBA39\uAE30 \uBD80\uB2F4\uC774 \uC801\uC5B4\uC694.",
    walk: "\uD68C\uAD00\uC5D0\uC11C \uB3C4\uBCF4 \uC57D 7\uBD84",
  },
  {
    name: "\u25A1\u25A1 \uCE74\uD398",
    description: "\uC7A0\uC2DC \uC549\uC544 \uCEE4\uD53C \uD55C\uC794\uD558\uAE30 \uC88B\uC740 \uC870\uC6A9\uD55C \uBD84\uC704\uAE30\uC5D0\uC694.",
    walk: "\uD68C\uAD00\uC5D0\uC11C \uB3C4\uBCF4 \uC57D 6\uBD84",
  },
] as const;
`;

const newConst = `const FOOTER_CAMPAIGN_LINE = "${FOOTER_CAMPAIGN_LINE}";
const CONTACT_NAME_PLACEHOLDER = "??";
const CONTACT_PHONE_DISPLAY = "010-1234-1234";
const CONTACT_PHONE_TEL = "01012341234";
const CONTACT_EMAIL_DISPLAY = "???@gmail.com";
const CONTACT_EMAIL_MAILTO = "placeholder@gmail.com";

${nearbyRestaurants}
`;

let s = fs.readFileSync(file, "utf8");

const i0 = s.indexOf("const FOOTER_CAMPAIGN_LINE");
const i1 = s.indexOf("const navItems = [");
if (i0 < 0 || i1 < 0) throw new Error("const markers");
s = s.slice(0, i0) + newConst + "\n\n" + s.slice(i1);

const etcStart = s.indexOf('    case "etc":');
if (etcStart < 0) throw new Error('case "etc" not found');
const etcEndMarker = s.indexOf("      );", etcStart);
if (etcEndMarker < 0) throw new Error("etc return close not found");
const etcOld = s.slice(etcStart, etcEndMarker + "      );".length);

const etcNew = `    case "etc":
      return (
        <section
          aria-label="\uAE30\uD0C0 \uC548\uB0B4"
          className="space-y-10 rounded-3xl border border-stone-200/90 bg-gradient-to-b from-[#fdfaf5] via-white to-amber-50/40 p-6 shadow-sm ring-1 ring-amber-100/60 sm:p-10"
        >
          <div className="space-y-4">
            <h2
              id="etc-intro-title"
              className="text-2xl font-semibold tracking-tight text-stone-900"
            >
              \uAE30\uD0C0
            </h2>
            <SectionImagePlaceholder label="\uAE30\uD0C0" />
            <p className="leading-relaxed text-stone-600">
              \uAE30\uD0C0 \uC720\uC758 \uC0AC\uD56D, \uC8FC\uBCC0 \uD3B8\uC758\uC2DC\uC124 \uB4F1 \uBD84\uB958\uD558\uAE30 \uC5B4\uB835\uC740 \uC548\uB0B4\uB294 \uC5EC\uAE30\uC5D0 \uBAA8\uC544
              \uB450\uBA74 \uC815\uB9AC\uD558\uAE30 \uC26D\uC2B5\uB2C8\uB2E4.
            </p>
          </div>

          <section className="space-y-5" aria-labelledby="nearby-food-title">
            <div className="space-y-1">
              <h2
                id="nearby-food-title"
                className="text-xl font-bold text-amber-950 sm:text-2xl"
              >
                \uADFC\uCC98 \uC2DD\uB2F9 \uC815\uBCF4
              </h2>
              <p className="text-sm leading-relaxed text-stone-600">
                \uC9D1\uD68C\uB098 \uBD09\uC0AC \uC911 \uC2DD\uC0AC\uAC00 \uD544\uC694\uD560 \uB54C \uCC38\uACE0\uD574 \uBCF4\uC138\uC694. \uC2E4\uC81C \uC601\uC5C5 \uC2DC\uAC04\uC740
                \uB9E4\uC7A5 \uC548\uB0B4\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.
              </p>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2">
              {nearbyRestaurants.map((r) => (
                <li key={r.name}>
                  <article className="flex h-full flex-col rounded-2xl border border-amber-200/70 bg-white/85 p-5 shadow-sm ring-1 ring-white/80 transition hover:border-amber-300 hover:shadow-md">
                    <h3 className="text-lg font-bold text-stone-900">
                      {r.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600">
                      {r.description}
                    </p>
                    <p className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-amber-200/80 bg-amber-50/90 px-3 py-1.5 text-xs font-semibold text-amber-900">
                      <span
                        className="text-[0.65rem] font-semibold uppercase tracking-wide text-amber-800/75"
                        aria-hidden
                      >
                        \uB3C4\uBCF4
                      </span>
                      {r.walk}
                    </p>
                  </article>
                </li>
              ))}
            </ul>
          </section>
        </section>
      );`;

s = s.replace(etcOld, etcNew);

const mfStart = s.indexOf(
 '      <main className="mx-auto max-w-3xl px-5 py-14 pb-32 sm:px-8">',
);
if (mfStart < 0) throw new Error("main open not found");
const mfEnd = s.indexOf("      </footer>", mfStart);
if (mfEnd < 0) throw new Error("footer close not found");
const mfOld = s.slice(mfStart, mfEnd + "      </footer>".length);

const privacy =
 "\uBCF8 \uC6F9\uD398\uC774\uC9C0 \uB9C1\uD06C\uB97C \uD654\uACE1\uB0A8\uBD80\uD68C\uC911 \uC131\uC6D0\uC774\uB098 \uBD09\uC0AC\uC790 \uC678\uC5D0\uB294 \uC804\uB2EC\uD558\uC9C0 \uB9D0\uC544\uC8FC\uC138\uC694.";

const mfNew = `      <main className="mx-auto max-w-3xl px-5 py-14 pb-40 sm:px-8">
        <ActivePanel id={active} key={active} />

        <div
          className="mt-12 rounded-2xl border-2 border-rose-400/90 bg-gradient-to-br from-rose-50 via-white to-amber-50/40 p-5 shadow-md ring-1 ring-rose-200/60 sm:mt-14 sm:p-7"
          role="note"
          aria-label="\uB9C1\uD06C \uACF5\uC720 \uAD00\uB828 \uC548\uB0B4"
        >
          <p className="flex items-start gap-3 text-sm font-semibold leading-relaxed text-rose-950 sm:text-base">
            <span
              className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-600 text-sm font-bold text-white shadow"
              aria-hidden
            >
              !
            </span>
            <span>
              ${privacy}
            </span>
          </p>
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 z-20 border-t border-amber-200/70 bg-gradient-to-r from-[#faf6ef] via-stone-50 to-amber-50/90 shadow-[0_-4px_24px_rgba(120,80,40,0.08)] backdrop-blur-md">
        <div className="mx-auto max-w-3xl px-5 py-4 sm:px-8">
          <div className="flex flex-col items-center gap-2 text-center sm:gap-2.5">
            <p className="text-sm font-semibold tracking-wide text-amber-950/95">
              {FOOTER_CAMPAIGN_LINE}
            </p>
            <p className="text-xs leading-relaxed text-stone-700 sm:text-sm">
              \uC5F0\uB77D \uB2F4\uB2F9\uC790:{" "}
              <span className="font-medium text-stone-900">
                {CONTACT_NAME_PLACEHOLDER} \uD615\uC81C
              </span>{" "}
              (
              <a
                href={\`tel:\${CONTACT_PHONE_TEL}\`}
                className="font-medium text-amber-900 underline-offset-2 hover:underline"
              >
                {CONTACT_PHONE_DISPLAY}
              </a>
              ) /{" "}
              <a
                href={\`mailto:\${CONTACT_EMAIL_MAILTO}\`}
                className="font-medium text-amber-900 underline-offset-2 hover:underline"
              >
                {CONTACT_EMAIL_DISPLAY}
              </a>
            </p>
          </div>
        </div>
      </footer>`;

if (!s.includes(mfOld)) throw new Error("main/footer not found");
s = s.replace(mfOld, mfNew);

const panelOld = `function ActivePanel({ id }: { id: NavId }) {
  const panelClass =
    "space-y-6 rounded-2xl border border-stone-200/80 bg-white/70 p-8 shadow-sm";

  switch (id) {`;

const panelNew = `function ActivePanel({ id }: { id: NavId }) {
  switch (id) {`;

if (!s.includes(panelOld)) throw new Error("panelClass block missing");
s = s.replace(panelOld, panelNew);

const headerOld = `            \uD544\uC694\uD55C \uC815\uBCF4\uB97C \uD55C\uB208\uC5D0 \uD655\uC778\uD558\uC2E4 \uC218 \uC788\uB3C4\uB85D \uC900\uBE44\uD588\uC2B5\uB2C8\uB2E4. \uAD81\uAE08\uD55C \uC810\uC740
            \uB2F4\uB2F9\uC790 \uC5F0\uB77D\uCC98\uB85C \uD3B8\uD558\uAC8C \uBB38\uC758\uD574 \uC8FC\uC138\uC694.`;

const headerNew = `            \uD544\uC694\uD55C \uC815\uBCF4\uB97C \uD55C\uB208\uC5D0 \uD655\uC778\uD558\uC2E4 \uC218 \uC788\uB3C4\uB85D \uC900\uBE44\uD588\uC2B5\uB2C8\uB2E4. \uAD81\uAE08\uD55C \uC810\uC740
            \uD398\uC774\uC9C0 \uD558\uB2E8 \uC5F0\uB77D\uCC98\uB85C \uD3B8\uD558\uAC8C \uBB38\uC758\uD574 \uC8FC\uC138\uC694.`;

if (!s.includes(headerOld)) throw new Error("header snippet missing");
s = s.replace(headerOld, headerNew);

fs.writeFileSync(file, s, "utf8");
console.log("ok", file);
