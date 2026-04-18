"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { SiteSectionView } from "./site-blocks";
import type { SiteData } from "./site-data";

const SITE_ACCESS_STORAGE_KEY = "hwagok-site-access-v2";
const SITE_ACCESS_PASSWORD = "1914";

async function loadSiteData(): Promise<SiteData> {
  const res = await fetch("/data.json", { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`데이터를 불러오지 못했습니다 (${res.status})`);
  }
  return (await res.json()) as SiteData;
}

export default function Home() {
  const [active, setActive] = useState<string>("intro");
  const [unlocked, setUnlocked] = useState(false);
  const [gatePassword, setGatePassword] = useState("");
  const [gateError, setGateError] = useState(false);

  const [siteData, setSiteData] = useState<SiteData | null>(null);
  const [dataError, setDataError] = useState<string | null>(null);
  const [dataLoading, setDataLoading] = useState(false);

  const refreshData = useCallback(async () => {
    setDataLoading(true);
    setDataError(null);
    try {
      const data = await loadSiteData();
      setSiteData(data);
      const ids = new Set(data.sections.map((s) => s.id));
      setActive((prev) => (ids.has(prev) ? prev : data.sections[0]?.id ?? "intro"));
    } catch (e) {
      setSiteData(null);
      setDataError(e instanceof Error ? e.message : "알 수 없는 오류");
    } finally {
      setDataLoading(false);
    }
  }, []);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SITE_ACCESS_STORAGE_KEY) === "1") {
        setUnlocked(true);
      }
    } catch {
      /* private mode 등에서 무시 */
    }
  }, []);

  useEffect(() => {
    if (!unlocked) return;
    void refreshData();
  }, [unlocked, refreshData]);

  const navItems = useMemo(
    () => siteData?.sections.map((s) => ({ id: s.id, label: s.navLabel })) ?? [],
    [siteData],
  );

  const activeSection = useMemo(
    () => siteData?.sections.find((s) => s.id === active),
    [siteData, active],
  );

  const go = (id: string) => {
    setActive(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleGateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (gatePassword === SITE_ACCESS_PASSWORD) {
      try {
        sessionStorage.setItem(SITE_ACCESS_STORAGE_KEY, "1");
      } catch {
        /* 저장 실패 시에도 이 탭에서는 이용할 수 있습니다 */
      }
      setUnlocked(true);
      setGateError(false);
      setGatePassword("");
    } else {
      setGateError(true);
      setGatePassword("");
    }
  };

  if (!unlocked) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-amber-50/95 via-stone-50 to-stone-100 px-5 py-16 text-stone-800">
        <div className="w-full max-w-sm rounded-3xl border border-amber-200/80 bg-white/90 p-8 shadow-lg ring-1 ring-amber-100/60 backdrop-blur-sm">
          <p className="text-center text-xs font-medium uppercase tracking-widest text-amber-800/60">
            배정 봉사자 전용
          </p>
          <h1 className="mt-3 text-center text-xl font-semibold tracking-tight text-stone-900 sm:text-2xl">
            안내 페이지
          </h1>
          <p className="mt-2 text-center text-sm leading-relaxed text-stone-600">
            배정된 봉사자만 이용할 수 있습니다. 암호를 입력해 주세요.
          </p>
          <form
            className="mt-8 space-y-4"
            onSubmit={handleGateSubmit}
            aria-label="암호 입력"
          >
            <div>
              <label htmlFor="site-gate-password" className="sr-only">
                암호
              </label>
              <input
                id="site-gate-password"
                type="password"
                name="password"
                autoComplete="current-password"
                value={gatePassword}
                onChange={(e) => {
                  setGatePassword(e.target.value);
                  if (gateError) setGateError(false);
                }}
                className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-base text-stone-900 shadow-inner outline-none ring-amber-200/50 transition placeholder:text-stone-400 focus:border-amber-400 focus:ring-2"
                placeholder="암호 입력"
                aria-invalid={gateError}
                aria-describedby={gateError ? "gate-error" : undefined}
              />
            </div>
            {gateError ? (
              <p
                id="gate-error"
                className="text-center text-sm font-medium text-rose-700"
                role="alert"
              >
                암호가 올바르지 않습니다. 담당자에게 확인해 주세요.
              </p>
            ) : null}
            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:from-amber-500 hover:to-amber-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              확인
            </button>
          </form>
        </div>
      </div>
    );
  }

  const site = siteData?.site;

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/90 via-stone-50 to-stone-100 text-stone-800">
      <header className="border-b border-amber-200/60 bg-amber-50/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-3xl flex-col gap-6 px-5 py-12 sm:px-8">
          <div className="flex items-start justify-between gap-4">
            <p className="text-sm font-medium tracking-wide text-amber-900/70">
              안내 페이지
            </p>
            <p className="max-w-[11rem] shrink-0 rounded-lg border border-amber-300/70 bg-white/70 px-3 py-2 text-right text-xs font-semibold leading-snug tracking-tight text-amber-950 shadow-sm sm:max-w-none sm:text-sm">
              {site?.campaignTitle ?? "…"}
            </p>
          </div>
          <div className="space-y-3">
            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-stone-900 sm:text-4xl">
              {site?.campaignTitle ?? "안내를 불러오는 중입니다"}
            </h1>
            <p className="text-xl font-medium leading-snug text-stone-800 sm:text-2xl">
              {site?.welcomeHeadline ?? ""}
            </p>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-stone-600">
            {site?.headerDescription ?? ""}
          </p>
        </div>
      </header>

      <nav
        aria-label="페이지 전환"
        className="sticky top-0 z-10 border-b border-stone-200/80 bg-stone-50/95 shadow-sm backdrop-blur-md"
      >
        <div className="mx-auto max-w-3xl px-4 py-3 sm:px-8">
          <ul className="flex flex-wrap items-center justify-center gap-2 sm:justify-start sm:gap-3">
            {dataLoading && navItems.length === 0 ? (
              <li className="text-sm text-stone-500">목차 불러오는 중…</li>
            ) : (
              navItems.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => go(item.id)}
                      aria-current={isActive ? "page" : undefined}
                      className={
                        isActive
                          ? "inline-flex rounded-full border border-amber-400 bg-amber-100 px-3.5 py-1.5 text-sm font-semibold text-amber-950 shadow-sm ring-1 ring-amber-300/60"
                          : "inline-flex rounded-full border border-stone-200 bg-white/90 px-3.5 py-1.5 text-sm font-medium text-stone-700 shadow-sm transition hover:border-amber-300 hover:bg-amber-50/90 hover:text-amber-950"
                      }
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      </nav>

      <main className="mx-auto max-w-3xl px-5 py-14 pb-40 sm:px-8">
        {dataError ? (
          <div
            className="rounded-2xl border border-rose-200 bg-rose-50/80 p-6 text-center shadow-sm"
            role="alert"
          >
            <p className="font-medium text-rose-900">{dataError}</p>
            <button
              type="button"
              onClick={() => void refreshData()}
              className="mt-4 rounded-xl bg-rose-700 px-4 py-2 text-sm font-semibold text-white shadow transition hover:bg-rose-800"
            >
              다시 시도
            </button>
          </div>
        ) : dataLoading && !siteData ? (
          <p className="text-center text-stone-600">콘텐츠를 불러오는 중입니다…</p>
        ) : activeSection ? (
          <SiteSectionView section={activeSection} key={activeSection.id} />
        ) : (
          <p className="text-center text-stone-600">
            표시할 섹션이 없습니다. <code className="text-sm">public/data.json</code>의{" "}
            <span className="font-mono text-sm">sections</span> 항목을 확인해 주세요.
          </p>
        )}

        <div
          className="mt-12 rounded-2xl border-2 border-rose-400/90 bg-gradient-to-br from-rose-50 via-white to-amber-50/40 p-5 shadow-md ring-1 ring-rose-200/60 sm:mt-14 sm:p-7"
          role="note"
          aria-label="링크 공유 관련 안내"
        >
          <p className="flex items-start gap-3 text-sm font-semibold leading-relaxed text-rose-950 sm:text-base">
            <span
              className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-600 text-sm font-bold text-white shadow"
              aria-hidden
            >
              !
            </span>
            <span>{site?.shareNotice ?? ""}</span>
          </p>
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 z-20 border-t border-amber-200/70 bg-gradient-to-r from-[#faf6ef] via-stone-50 to-amber-50/90 shadow-[0_-4px_24px_rgba(120,80,40,0.08)] backdrop-blur-md">
        <div className="mx-auto max-w-3xl px-5 py-4 sm:px-8">
          <div className="flex flex-col items-center gap-2 text-center sm:gap-2.5">
            <p className="text-sm font-semibold tracking-wide text-amber-950/95">
              {site?.footerCampaignLine ?? ""}
            </p>
            <p className="text-xs leading-relaxed text-stone-700 sm:text-sm">
              연락 담당자:{" "}
              <span className="font-medium text-stone-900">
                {site?.contact.namePlaceholder ?? ""} 형제
              </span>{" "}
              (
              <a
                href={`tel:${site?.contact.phoneTel ?? ""}`}
                className="font-medium text-amber-900 underline-offset-2 hover:underline"
              >
                {site?.contact.phoneDisplay ?? ""}
              </a>
              ) /{" "}
              <a
                href={`mailto:${site?.contact.emailMailto ?? ""}`}
                className="font-medium text-amber-900 underline-offset-2 hover:underline"
              >
                {site?.contact.emailDisplay ?? ""}
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
