import type { SiteBlock, SiteSection, SectionTheme } from "./site-data";
import type { SiteUi } from "./site-ui";
import { photoSlotAria } from "./site-ui";

const SECTION_SHELL: Record<
  SectionTheme,
  string
> = {
  intro:
    "space-y-8 rounded-3xl border border-amber-200/50 bg-gradient-to-b from-[#fdfbf7] via-[#faf6ef] to-[#f5efe6] p-6 shadow-sm ring-1 ring-white/70 sm:p-10",
  meeting:
    "space-y-8 rounded-3xl border border-sky-200/70 bg-gradient-to-b from-slate-50 via-white to-sky-50/50 p-6 shadow-sm ring-1 ring-sky-100/80 sm:p-10",
  parking:
    "space-y-8 rounded-3xl border border-amber-400/50 bg-gradient-to-b from-amber-50 via-orange-50/30 to-amber-50/70 p-6 shadow-md ring-1 ring-orange-200/40 sm:p-10",
  service:
    "space-y-10 rounded-3xl border border-emerald-300/50 bg-gradient-to-b from-emerald-50/90 via-white to-sky-50/50 p-6 shadow-md ring-1 ring-emerald-100/80 sm:p-10",
  etc: "space-y-10 rounded-3xl border border-stone-200/90 bg-gradient-to-b from-[#fdfaf5] via-white to-amber-50/40 p-6 shadow-sm ring-1 ring-amber-100/60 sm:p-10",
};

function SectionImagePlaceholder({ label, ui }: { label: string; ui: SiteUi }) {
  return (
    <div
      role="img"
      aria-label={photoSlotAria(ui, label)}
      className="aspect-[4/3] w-full max-w-2xl rounded-2xl bg-stone-300/80 ring-1 ring-stone-400/30"
    />
  );
}

function MediaOrPlaceholder({
  src,
  alt,
  className,
  ratioClass = "aspect-[4/3]",
}: {
  src?: string;
  alt: string;
  className?: string;
  ratioClass?: string;
}) {
  if (src && src.trim()) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        className={`w-full rounded-2xl object-cover shadow-sm ring-1 ring-black/5 ${ratioClass} ${className ?? ""}`}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={alt}
      className={`flex w-full flex-col items-center justify-center rounded-2xl bg-stone-300/80 ring-1 ring-stone-400/30 ${ratioClass} ${className ?? ""}`}
    />
  );
}

function renderBlock(block: SiteBlock, disambiguator: string, ui: SiteUi) {
  switch (block.type) {
    case "sectionHeader":
      return (
        <div key={disambiguator} className="flex flex-col gap-1">
          {block.eyebrow ? (
            <p className="text-xs font-medium tracking-widest text-amber-800/55">
              {block.eyebrow}
            </p>
          ) : null}
          <h2
            id={block.titleId}
            className="text-2xl font-semibold tracking-tight text-stone-800"
          >
            {block.title}
          </h2>
        </div>
      );
    case "welcomeHero":
      return (
        <div
          key={disambiguator}
          className="relative flex min-h-[200px] w-full items-center justify-center overflow-hidden rounded-2xl sm:min-h-[260px] md:min-h-[300px]"
          role="img"
          aria-label={ui.welcomeHeroAria}
        >
          {block.imageSrc && block.imageSrc.trim() ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={block.imageSrc}
              alt={ui.welcomeHeroImgAlt}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <>
              <div
                className="absolute inset-0 bg-gradient-to-br from-amber-100/95 via-[#f0e8dc] to-rose-100/80"
                aria-hidden
              />
              <div
                className="absolute inset-0 opacity-[0.12]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 20% 30%, white 0%, transparent 45%), radial-gradient(circle at 80% 70%, #fde68a 0%, transparent 40%)",
                }}
                aria-hidden
              />
            </>
          )}
          <p className="relative z-10 max-w-lg px-6 text-center text-lg font-semibold leading-snug text-balance text-amber-950 drop-shadow-sm sm:text-xl md:text-2xl">
            {block.headline}
          </p>
        </div>
      );
    case "statsGrid":
      return (
        <div key={disambiguator} className="grid gap-4 sm:grid-cols-3">
          {block.items.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-amber-200/60 bg-white/75 px-5 py-5 shadow-sm backdrop-blur-sm transition hover:border-amber-300/80 hover:shadow-md"
            >
              <p className="text-xs font-medium uppercase tracking-wide text-amber-800/50">
                {card.hint}
              </p>
              <p className="mt-2 text-sm font-semibold text-stone-700">
                {card.title}
              </p>
              <p className="mt-3 text-2xl font-bold tabular-nums text-amber-950 sm:text-3xl">
                {card.value}
              </p>
            </div>
          ))}
        </div>
      );
    case "quote":
      return (
        <blockquote
          key={disambiguator}
          className="relative mx-auto max-w-2xl rounded-2xl border border-rose-200/40 bg-white/50 px-6 py-8 text-center shadow-sm sm:px-10 sm:py-10"
        >
          <span
            className="absolute left-4 top-4 font-serif text-4xl leading-none text-rose-300/80 sm:left-6 sm:text-5xl"
            aria-hidden
          >
            “
          </span>
          <p className="font-serif text-lg font-normal leading-relaxed text-stone-800 sm:text-xl md:text-[1.35rem] md:leading-8">
            {block.text}
          </p>
          <span
            className="absolute bottom-4 right-4 font-serif text-4xl leading-none text-rose-300/80 sm:right-6 sm:text-5xl"
            aria-hidden
          >
            ”
          </span>
        </blockquote>
      );
    case "imagePlaceholder": {
      const lines = block.lines ?? [];
      const hasCaption = Boolean(block.caption);
      if (block.variant === "groupPhoto" || lines.length > 0 || hasCaption) {
        return (
          <div key={disambiguator} className="space-y-4">
            <div
              className={
                block.variant === "groupPhoto"
                  ? "flex min-h-[220px] w-full items-center justify-center rounded-2xl border border-dashed border-amber-300/50 bg-gradient-to-b from-stone-200/40 to-stone-300/30 sm:min-h-[280px] md:min-h-[320px]"
                  : "flex aspect-[16/10] max-h-80 w-full flex-col items-center justify-center gap-1 rounded-2xl border-2 border-sky-300/70 bg-gradient-to-br from-sky-100/60 to-emerald-50/50"
              }
              role="img"
              aria-label={block.alt}
            >
              {block.src && block.src.trim() ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={block.src}
                  alt={block.alt}
                  className="h-full w-full rounded-2xl object-cover"
                />
              ) : block.variant === "groupPhoto" ? (
                <span className="text-sm font-medium text-stone-500/90">
                  {ui.groupPhotoPlaceholder}
                </span>
              ) : (
                lines.map((line, i) => (
                  <span
                    key={i}
                    className={
                      i === 0
                        ? "text-sm font-semibold text-sky-900"
                        : "text-xs text-sky-700/75"
                    }
                  >
                    {line}
                  </span>
                ))
              )}
            </div>
            {block.caption ? (
              <p className="text-center text-sm font-medium leading-relaxed text-stone-600 sm:text-base">
                {block.caption}
              </p>
            ) : null}
          </div>
        );
      }
      if (block.variant === "kingdomHall") {
        return (
          <div
            key={disambiguator}
            className="flex min-h-[220px] w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-gradient-to-b from-slate-100/90 to-sky-50/40 sm:min-h-[280px] md:min-h-[320px]"
            role="img"
            aria-label={block.alt}
          >
            {block.src && block.src.trim() ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={block.src}
                alt={block.alt}
                className="h-full max-h-[320px] w-full rounded-2xl object-cover"
              />
            ) : (
              lines.map((line, i) => (
                <span
                  key={i}
                  className={
                    i === 0
                      ? "text-sm font-semibold text-slate-600"
                      : "text-xs text-slate-500"
                  }
                >
                  {line}
                </span>
              ))
            )}
          </div>
        );
      }
      if (
        block.variant === "serviceTable" ||
        block.variant === "regionMap" ||
        block.variant === "standMap"
      ) {
        const tall =
          block.variant === "serviceTable"
            ? "min-h-[14rem] sm:min-h-[17rem]"
            : "min-h-[min(52vw,18rem)] sm:min-h-[20rem] md:min-h-[24rem]";
        const border =
          block.variant === "serviceTable"
            ? "border-emerald-400/60 bg-gradient-to-br from-emerald-100/50 via-white to-sky-50/60"
            : block.variant === "regionMap"
              ? "border-emerald-400/50 bg-gradient-to-b from-emerald-50 to-white"
              : "border-sky-400/50 bg-gradient-to-b from-sky-50 to-white";
        const lineClass = (i: number) => {
          if (block.variant === "standMap") {
            return i === 0
              ? "text-base font-bold text-sky-900"
              : "text-sm text-sky-800/70";
          }
          return i === 0
            ? "text-base font-bold text-emerald-800"
            : "text-sm text-emerald-700/80";
        };
        return (
          <div
            key={disambiguator}
            role="img"
            aria-label={block.alt}
            className={`flex w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed py-12 shadow-inner sm:py-14 ${tall} ${border}`}
          >
            {block.src && block.src.trim() ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={block.src}
                alt={block.alt}
                className="max-h-[24rem] w-full rounded-xl object-contain px-2"
              />
            ) : (
              lines.map((line, i) => (
                <span key={i} className={lineClass(i)}>
                  {line}
                </span>
              ))
            )}
          </div>
        );
      }
      return (
        <div key={disambiguator} className="space-y-4">
          <SectionImagePlaceholder label={block.alt} ui={ui} />
        </div>
      );
    }
    case "heading": {
      const isParkingHero = block.style === "parkingHero";
      if (block.level === 3) {
        const accent =
          block.accent === "sky"
            ? "text-sky-900"
            : "text-emerald-900";
        return (
          <h3
            key={disambiguator}
            className={`text-lg font-bold sm:text-xl ${accent}`}
          >
            {block.text}
          </h3>
        );
      }
      return (
        <h2
          key={disambiguator}
          id={block.titleId}
          className={
            isParkingHero
              ? "border-b-[5px] border-amber-500 pb-4 text-3xl font-extrabold leading-none tracking-tight text-amber-950 sm:text-4xl md:text-[2.5rem] md:leading-tight"
              : "text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.65rem]"
          }
        >
          {block.text}
        </h2>
      );
    }
    case "paragraph":
      return (
        <p
          key={disambiguator}
          className={
            block.variant === "stone"
              ? "leading-relaxed text-stone-600"
              : "text-sm text-slate-600"
          }
        >
          {block.text}
        </p>
      );
    case "highlight":
      return (
        <p
          key={disambiguator}
          className="rounded-2xl border border-sky-200 bg-sky-50/80 px-5 py-4 text-center shadow-sm"
        >
          <span className="text-3xl font-black tracking-tight text-emerald-700 sm:text-4xl">
            {block.text}
          </span>
        </p>
      );
    case "addressCta":
      return (
        <div
          key={disambiguator}
          className="flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6"
        >
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-700/90">
              {block.venueLabel}
            </p>
            <p className="text-base font-medium leading-relaxed text-slate-800">
              {block.address}
            </p>
          </div>
          <a
            href={block.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-sky-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            {block.mapButtonText}
            <span aria-hidden className="text-base leading-none">
              ↗
            </span>
          </a>
        </div>
      );
    case "meetingTimeCards":
      return (
        <div key={disambiguator} className="grid gap-4 md:grid-cols-2">
          {block.cards.map((c) => {
            const sky = c.variant === "sky";
            return (
              <div
                key={c.eyebrow}
                className={
                  sky
                    ? "relative overflow-hidden rounded-2xl border-2 border-sky-300/80 bg-gradient-to-br from-sky-50 to-white p-6 shadow-md ring-1 ring-sky-200/50"
                    : "relative overflow-hidden rounded-2xl border-2 border-indigo-300/70 bg-gradient-to-br from-indigo-50/90 to-white p-6 shadow-md ring-1 ring-indigo-200/50"
                }
              >
                <p
                  className={
                    sky
                      ? "text-xs font-bold uppercase tracking-wider text-sky-700"
                      : "text-xs font-bold uppercase tracking-wider text-indigo-700"
                  }
                >
                  {c.eyebrow}
                </p>
                <p className="mt-3 text-xl font-bold text-slate-900 sm:text-2xl">
                  {c.timeLabel}{" "}
                  <time dateTime={c.timeDatetime}>{c.timeDisplay}</time>
                </p>
                <p className="mt-2 text-sm text-slate-600">{c.description}</p>
              </div>
            );
          })}
        </div>
      );
    case "wifiBox":
      return (
        <div
          key={disambiguator}
          className="rounded-2xl border border-slate-200 bg-slate-50/90 p-6 shadow-inner sm:p-8"
        >
          <h3 className="text-sm font-bold text-slate-900">{block.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            <span className="font-medium text-slate-800">{block.venueName}</span>{" "}
            — {block.address}
          </p>
          <dl className="mt-5 grid gap-4 border-t border-slate-200/90 pt-5 sm:grid-cols-2">
            <div className="rounded-xl bg-white/80 px-4 py-3 ring-1 ring-slate-200/60">
              <dt className="text-xs font-semibold text-slate-500">{ui.wifiSsidLabel}</dt>
              <dd className="mt-1 font-mono text-sm font-medium text-slate-900">
                {block.ssid}
              </dd>
            </div>
            <div className="rounded-xl bg-white/80 px-4 py-3 ring-1 ring-slate-200/60">
              <dt className="text-xs font-semibold text-slate-500">{ui.wifiPasswordLabel}</dt>
              <dd className="mt-1 font-mono text-sm font-medium text-slate-900">
                {block.password}
              </dd>
            </div>
          </dl>
          {block.footnote ? (
            <p className="mt-3 text-xs text-slate-500">{block.footnote}</p>
          ) : null}
        </div>
      );
    case "scriptureFigure":
      return (
        <figure
          key={disambiguator}
          className="rounded-2xl border border-sky-100 bg-white/95 p-6 shadow-sm sm:p-8"
        >
          <blockquote className="text-center">
            <p className="font-serif text-base font-semibold text-sky-900 sm:text-lg">
              {block.reference}
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-left text-sm font-medium leading-relaxed text-slate-700 sm:text-center sm:text-base">
              {block.quote}
            </p>
            <figcaption className="mx-auto mt-5 max-w-xl text-sm font-medium leading-relaxed text-slate-700 sm:text-base">
              {block.caption}
            </figcaption>
          </blockquote>
        </figure>
      );
    case "parkingGallery":
      return (
        <div key={disambiguator} className="space-y-3">
          <p className="flex items-center gap-2 text-sm font-bold text-orange-900">
            <span
              className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-amber-400 text-xs font-extrabold text-amber-950"
              aria-hidden
            >
              {block.badge}
            </span>
            {block.title}
          </p>

          <div className="hidden gap-4 sm:grid sm:grid-cols-3">
            {block.items.map((item) => (
              <div key={item.label}>
                {item.src && item.src.trim() ? (
                  <MediaOrPlaceholder
                    src={item.src}
                    alt={item.label}
                    ratioClass="aspect-[4/3]"
                    className="border-2 border-amber-300/70 shadow-sm ring-1 ring-white/80"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={photoSlotAria(ui, item.label)}
                    className="flex aspect-[4/3] flex-col items-center justify-center gap-1 rounded-2xl border-2 border-amber-300/70 bg-gradient-to-br from-amber-100/60 to-orange-100/40 p-3 text-center shadow-sm ring-1 ring-white/80"
                  >
                    <span className="text-xs font-semibold text-amber-900/80">
                      {item.label}
                    </span>
                    <span className="text-[0.65rem] text-amber-800/60">
                      {ui.parkingPhotoHint}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div
            className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 sm:hidden [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="region"
            aria-roledescription="carousel"
            aria-label={ui.parkingSliderAria}
          >
            {block.items.map((item, i) => (
              <div
                key={item.label}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} / ${block.items.length} · ${item.label}`}
                className="w-[min(88vw,18rem)] shrink-0 snap-center"
              >
                {item.src && item.src.trim() ? (
                  <MediaOrPlaceholder
                    src={item.src}
                    alt={item.label}
                    ratioClass="aspect-[4/3]"
                    className="border-2 border-amber-400/80 shadow-md"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={photoSlotAria(ui, item.label)}
                    className="flex aspect-[4/3] flex-col items-center justify-center gap-1 rounded-2xl border-2 border-amber-400/80 bg-gradient-to-br from-amber-100 to-orange-50 p-3 text-center shadow-md"
                  >
                    <span className="text-xs font-semibold text-amber-950">
                      {item.label}
                    </span>
                    <span className="text-[0.65rem] text-amber-900/65">
                      {ui.parkingSwipeHint}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      );
    case "noticeList":
      return (
        <div
          key={disambiguator}
          className="rounded-2xl border border-orange-300/60 border-l-[6px] border-l-amber-500 bg-gradient-to-r from-amber-50 to-orange-50/50 p-5 shadow-inner sm:p-7"
        >
          <h3 className="text-base font-extrabold text-amber-950 sm:text-lg">
            {block.title}
          </h3>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm font-medium leading-relaxed text-amber-950/95 marker:font-bold marker:text-amber-600 sm:text-base">
            {block.items.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ol>
        </div>
      );
    case "mapPlaceholder":
      return (
        <div key={disambiguator} className="space-y-3">
          <p className="flex items-center gap-2 text-sm font-bold text-orange-900">
            <span
              className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-orange-400 text-xs font-extrabold text-orange-950"
              aria-hidden
            >
              {block.badge}
            </span>
            {block.title}
          </p>
          <div
            role="img"
            aria-label={ui.mapPlaceholderAria}
            className="flex min-h-[min(55vw,20rem)] w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-amber-400/70 bg-gradient-to-b from-amber-100/40 via-white to-orange-50/50 py-16 shadow-inner sm:min-h-[22rem] md:min-h-[26rem]"
          >
            {block.imageSrc && block.imageSrc.trim() ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={block.imageSrc}
                alt={block.mainLabel}
                className="max-h-[min(70vh,28rem)] w-full rounded-xl object-contain px-3"
              />
            ) : (
              <>
                <span className="text-base font-bold text-amber-900">
                  {block.mainLabel}
                </span>
                <span className="max-w-xs px-4 text-center text-sm text-amber-800/75">
                  {block.description}
                </span>
              </>
            )}
          </div>
        </div>
      );
    case "subsection": {
      const h2Class =
        block.titleId === "service-maryeon-title"
          ? "inline-block border-b-[3px] border-emerald-500 pb-2 text-2xl font-extrabold tracking-tight text-emerald-900 sm:text-[1.65rem]"
          : block.titleId === "service-notes-title"
            ? "text-xl font-extrabold text-emerald-900 sm:text-2xl"
            : "text-xl font-extrabold text-sky-900 sm:text-2xl";
      return (
        <section
          key={disambiguator}
          className="space-y-4"
          aria-labelledby={block.titleId}
        >
          <h2 id={block.titleId} className={h2Class}>
            {block.title}
          </h2>
          {block.children.map((child, i) =>
            renderBlock(child, `${disambiguator}-c-${i}`, ui),
          )}
        </section>
      );
    }
    case "numberedList":
      return (
        <ol key={disambiguator} className="list-none space-y-3">
          {block.items.map((text, i) => (
            <li
              key={i}
              className="flex gap-3 rounded-xl border border-emerald-200/70 bg-white/90 p-4 shadow-sm"
            >
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-sky-500 text-sm font-bold text-white shadow"
                aria-hidden
              >
                {i + 1}
              </span>
              <span className="pt-1 text-sm font-medium leading-relaxed text-slate-800 sm:text-base">
                {text}
              </span>
            </li>
          ))}
        </ol>
      );
    case "restaurants":
      return (
        <section key={disambiguator} className="space-y-5" aria-labelledby={block.titleId}>
          <div className="space-y-1">
            <h2
              id={block.titleId}
              className="text-xl font-bold text-amber-950 sm:text-2xl"
            >
              {block.title}
            </h2>
            <p className="text-sm leading-relaxed text-stone-600">
              {block.description}
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {block.items.map((r) => (
              <li key={r.name}>
                <article className="flex h-full flex-col rounded-2xl border border-amber-200/70 bg-white/85 p-5 shadow-sm ring-1 ring-white/80 transition hover:border-amber-300 hover:shadow-md">
                  <h3 className="text-lg font-bold text-stone-900">{r.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600">
                    {r.description}
                  </p>
                  <p className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-amber-200/80 bg-amber-50/90 px-3 py-1.5 text-xs font-semibold text-amber-900">
                    <span
                      className="text-[0.65rem] font-semibold uppercase tracking-wide text-amber-800/75"
                      aria-hidden
                    >
                      {ui.restaurantWalkBadge}
                    </span>
                    {r.walk}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </section>
      );
    default:
      return null;
  }
}

export function SiteSectionView({
  section,
  ui,
}: {
  section: SiteSection;
  ui: SiteUi;
}) {
  const shell = SECTION_SHELL[section.theme] ?? SECTION_SHELL.intro;
  const blanketAria =
    section.id === "service"
      ? ui.serviceSectionAria
      : section.id === "etc"
        ? ui.etcSectionAria
        : undefined;
  const labelledBy =
    blanketAria != null
      ? undefined
      : (section.blocks.find(
          (b): b is Extract<SiteBlock, { type: "sectionHeader" }> =>
            b.type === "sectionHeader" && Boolean(b.titleId),
        )?.titleId ??
        section.blocks.find(
          (b): b is Extract<SiteBlock, { type: "heading" }> =>
            b.type === "heading" && Boolean(b.titleId) && b.level === 2,
        )?.titleId);

  return (
    <section
      aria-label={blanketAria}
      aria-labelledby={labelledBy}
      className={shell}
    >
      {section.blocks.map((b, i) => renderBlock(b, `${section.id}-${i}`, ui))}
    </section>
  );
}
