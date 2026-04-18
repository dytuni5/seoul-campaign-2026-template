"use client";

import { useEffect, useState } from "react";

const CAMPAIGN_TITLE = "2026 서울 대도시 캠페인";
const WELCOME_HEADLINE = "서울화곡남부회중에 오신 것을 환영합니다!";
const KINGDOM_HALL_NAVER_MAP = "https://naver.me/58q0rir4";

const FOOTER_CAMPAIGN_LINE = "2026 서울 대도시 캠페인 · 서울화곡남부회중";
const CONTACT_NAME_PLACEHOLDER = "??";
const CONTACT_PHONE_DISPLAY = "010-1234-1234";
const CONTACT_PHONE_TEL = "01012341234";
const CONTACT_EMAIL_DISPLAY = "???@gmail.com";
const CONTACT_EMAIL_MAILTO = "placeholder@gmail.com";

const SITE_ACCESS_STORAGE_KEY = "hwagok-site-access-v2";
const SITE_ACCESS_PASSWORD = "1914";

const nearbyRestaurants = [
  {
    name: "○○ 한식당",
    description: "해장에도 좋고, 든든하게 한 끼 하기 좋은 집밥 같은 맛이에요.",
    walk: "회관에서 도보 약 5분",
  },
  {
    name: "△△ 김밥·분식",
    description: "가뱭게 먹기 좋은 김밥과 분식, 포장도 가능해요.",
    walk: "회관에서 도보 약 4분",
  },
  {
    name: "◇◇ 한상차림",
    description: "반찬 구성이 정갈해서 나눠 먹기 부담이 적어요.",
    walk: "회관에서 도보 약 7분",
  },
  {
    name: "□□ 카페",
    description: "잠시 앉아 커피 한잔하기 좋은 조용한 분위기예요.",
    walk: "회관에서 도보 약 6분",
  },
] as const;

const navItems = [
  { id: "intro", label: "소개" },
  { id: "meeting", label: "집회" },
  { id: "parking", label: "주차" },
  { id: "service", label: "봉사" },
  { id: "etc", label: "기타" },
] as const;

type NavId = (typeof navItems)[number]["id"];

function SectionImagePlaceholder({ label }: { label: string }) {
  return (
    <div
      role="img"
      aria-label={`${label} 사진 자리`}
      className="aspect-[4/3] w-full max-w-2xl rounded-2xl bg-stone-300/80 ring-1 ring-stone-400/30"
    />
  );
}

function ActivePanel({ id }: { id: NavId }) {
  switch (id) {
    case "intro":
      return (
        <section
          aria-labelledby="panel-title"
          className="space-y-8 rounded-3xl border border-amber-200/50 bg-gradient-to-b from-[#fdfbf7] via-[#faf6ef] to-[#f5efe6] p-6 shadow-sm ring-1 ring-white/70 sm:p-10"
        >
          <div className="flex flex-col gap-1">
            <p className="text-xs font-medium tracking-widest text-amber-800/55">
              Intro
            </p>
            <h2
              id="panel-title"
              className="text-2xl font-semibold tracking-tight text-stone-800"
            >
              소개
            </h2>
          </div>

          <div
            className="relative flex min-h-[200px] w-full items-center justify-center overflow-hidden rounded-2xl sm:min-h-[260px] md:min-h-[300px]"
            role="img"
            aria-label="환영 이미지 영역"
          >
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
            <p className="relative z-10 max-w-lg px-6 text-center text-lg font-semibold leading-snug text-balance text-amber-950 drop-shadow-sm sm:text-xl md:text-2xl">
              {WELCOME_HEADLINE}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                title: "회중 규모",
                value: "??명",
                hint: "성원 수",
              },
              {
                title: "배정 게스트",
                value: "??명",
                hint: "게스트 인원",
              },
              {
                title: "일일 평균 참여",
                value: "?명",
                hint: "참석 추정",
              },
            ].map((card) => (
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

          <blockquote className="relative mx-auto max-w-2xl rounded-2xl border border-rose-200/40 bg-white/50 px-6 py-8 text-center shadow-sm sm:px-10 sm:py-10">
            <span
              className="absolute left-4 top-4 font-serif text-4xl leading-none text-rose-300/80 sm:left-6 sm:text-5xl"
              aria-hidden
            >
              “
            </span>
            <p className="font-serif text-lg font-normal leading-relaxed text-stone-800 sm:text-xl md:text-[1.35rem] md:leading-8">
              우리 회중은 가족처럼 친근하게 지내는 따뜻하고 사랑 많은 회중입니다
            </p>
            <span
              className="absolute bottom-4 right-4 font-serif text-4xl leading-none text-rose-300/80 sm:right-6 sm:text-5xl"
              aria-hidden
            >
              ”
            </span>
          </blockquote>

          <div className="space-y-4">
            <div
              className="flex min-h-[220px] w-full items-center justify-center rounded-2xl border border-dashed border-amber-300/50 bg-gradient-to-b from-stone-200/40 to-stone-300/30 sm:min-h-[280px] md:min-h-[320px]"
              role="img"
              aria-label="회중 성원 사진 자리"
            >
              <span className="text-sm font-medium text-stone-500/90">
                회중 성원 사진
              </span>
            </div>
            <p className="text-center text-sm font-medium leading-relaxed text-stone-600 sm:text-base">
              여러분을 맞이하는 일을 기쁘게 기대하고 있습니다
            </p>
          </div>
        </section>
      );
    case "meeting":
      return (
        <section
          aria-labelledby="panel-title"
          className="space-y-8 rounded-3xl border border-sky-200/70 bg-gradient-to-b from-slate-50 via-white to-sky-50/50 p-6 shadow-sm ring-1 ring-sky-100/80 sm:p-10"
        >
          <h2
            id="panel-title"
            className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.65rem]"
          >
            집회 시간 및 장소 안내
          </h2>

          <div className="flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wide text-sky-700/90">
                왕국회관
              </p>
              <p className="text-base font-medium leading-relaxed text-slate-800">
                서울 강서구 강서로 242 힐스테이트상가 5층
              </p>
            </div>
            <a
              href={KINGDOM_HALL_NAVER_MAP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-sky-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              지도 보기
              <span aria-hidden className="text-base leading-none">
                ↗
              </span>
            </a>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="relative overflow-hidden rounded-2xl border-2 border-sky-300/80 bg-gradient-to-br from-sky-50 to-white p-6 shadow-md ring-1 ring-sky-200/50">
              <p className="text-xs font-bold uppercase tracking-wider text-sky-700">
                주중 집회
              </p>
              <p className="mt-3 text-xl font-bold text-slate-900 sm:text-2xl">
                금요일 저녁{" "}
                <time dateTime="19:30">7:30</time>
              </p>
              <p className="mt-2 text-sm text-slate-600">
                주중 프로그램이 있습니다.
              </p>
            </div>
            <div className="relative overflow-hidden rounded-2xl border-2 border-indigo-300/70 bg-gradient-to-br from-indigo-50/90 to-white p-6 shadow-md ring-1 ring-indigo-200/50">
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                주말 집회
              </p>
              <p className="mt-3 text-xl font-bold text-slate-900 sm:text-2xl">
                일요일 오후{" "}
                <time dateTime="16:00">4:00</time>
              </p>
              <p className="mt-2 text-sm text-slate-600">
                주말 공개 연설과 모임입니다.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/90 p-6 shadow-inner sm:p-8">
            <h3 className="text-sm font-bold text-slate-900">
              주소 · Wi-Fi
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              <span className="font-medium text-slate-800">왕국회관</span>{" "}
              — 서울 강서구 강서로 242 힐스테이트상가 5층
            </p>
            <dl className="mt-5 grid gap-4 border-t border-slate-200/90 pt-5 sm:grid-cols-2">
              <div className="rounded-xl bg-white/80 px-4 py-3 ring-1 ring-slate-200/60">
                <dt className="text-xs font-semibold text-slate-500">Wi-Fi 이름</dt>
                <dd className="mt-1 font-mono text-sm font-medium text-slate-900">
                  Kingdomhall_5G
                </dd>
              </div>
              <div className="rounded-xl bg-white/80 px-4 py-3 ring-1 ring-slate-200/60">
                <dt className="text-xs font-semibold text-slate-500">비밀번호</dt>
                <dd className="mt-1 font-mono text-sm font-medium text-slate-900">
                  a19141914a
                </dd>
              </div>
            </dl>
            <p className="mt-3 text-xs text-slate-500">
              Wi-Fi 정보가 바뀌면 회중 안내에 맞게 이쪽도 함께 수정해 주세요.
            </p>
          </div>

          <figure className="rounded-2xl border border-sky-100 bg-white/95 p-6 shadow-sm sm:p-8">
            <blockquote className="text-center">
              <p className="font-serif text-base font-semibold text-sky-900 sm:text-lg">
                「히브리서 10:24, 25」
              </p>
              <p className="mx-auto mt-4 max-w-2xl text-left text-sm font-medium leading-relaxed text-slate-700 sm:text-center sm:text-base">
                “서로 생각해 주어 사랑과 훌륭한 일을 고무 하며, 일부 사람들의 습관처럼 함께 모이는 일을 그만두지 말고, 오히려 서로 격려하며 그날이 다가오는 것을 볼수록 더더욱 그렇게 합시다.”
              </p>
              <figcaption className="mx-auto mt-5 max-w-xl text-sm font-medium leading-relaxed text-slate-700 sm:text-base">
                가능하면 집회에 참석하여 즐거운 교제를 나누시기 바랍니다.
              </figcaption>
            </blockquote>
          </figure>

          <div
            className="flex min-h-[220px] w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-gradient-to-b from-slate-100/90 to-sky-50/40 sm:min-h-[280px] md:min-h-[320px]"
            role="img"
            aria-label="왕국회관 전경 사진 자리"
          >
            <span className="text-sm font-semibold text-slate-600">
              왕국회관 전경
            </span>
            <span className="text-xs text-slate-500">
              사진을 넣을 수 있는 영역입니다
            </span>
          </div>
        </section>
      );
    case "parking":
      return (
        <section
          aria-labelledby="parking-panel-title"
          className="space-y-8 rounded-3xl border border-amber-400/50 bg-gradient-to-b from-amber-50 via-orange-50/30 to-amber-50/70 p-6 shadow-md ring-1 ring-orange-200/40 sm:p-10"
        >
          <h2
            id="parking-panel-title"
            className="border-b-[5px] border-amber-500 pb-4 text-3xl font-extrabold leading-none tracking-tight text-amber-950 sm:text-4xl md:text-[2.5rem] md:leading-tight"
          >
            주차 정보
          </h2>

          <div className="space-y-3">
            <p className="flex items-center gap-2 text-sm font-bold text-orange-900">
              <span
                className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-amber-400 text-xs font-extrabold text-amber-950"
                aria-hidden
              >
                !
              </span>
              주차장 입구 · 내부 모습
            </p>

            <div className="hidden gap-4 sm:grid sm:grid-cols-3">
              {[
                "주차장 입구",
                "내부 모습 1",
                "내부 모습 2",
              ].map((label) => (
                <div
                  key={label}
                  role="img"
                  aria-label={`${label} 사진 자리`}
                  className="flex aspect-[4/3] flex-col items-center justify-center gap-1 rounded-2xl border-2 border-amber-300/70 bg-gradient-to-br from-amber-100/60 to-orange-100/40 p-3 text-center shadow-sm ring-1 ring-white/80"
                >
                  <span className="text-xs font-semibold text-amber-900/80">
                    {label}
                  </span>
                  <span className="text-[0.65rem] text-amber-800/60">
                    사진 삽입
                  </span>
                </div>
              ))}
            </div>

            <div
              className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 sm:hidden [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              role="region"
              aria-roledescription="carousel"
              aria-label="주차장 사진 슬라이더"
            >
              {[
                "주차장 입구",
                "내부 모습 1",
                "내부 모습 2",
              ].map((label, i) => (
                <div
                  key={label}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} / 3 · ${label}`}
                  className="w-[min(88vw,18rem)] shrink-0 snap-center"
                >
                  <div
                    role="img"
                    aria-label={`${label} 사진 자리`}
                    className="flex aspect-[4/3] flex-col items-center justify-center gap-1 rounded-2xl border-2 border-amber-400/80 bg-gradient-to-br from-amber-100 to-orange-50 p-3 text-center shadow-md"
                  >
                    <span className="text-xs font-semibold text-amber-950">
                      {label}
                    </span>
                    <span className="text-[0.65rem] text-amber-900/65">
                      좌우로 넘겨 보세요
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-orange-300/60 border-l-[6px] border-l-amber-500 bg-gradient-to-r from-amber-50 to-orange-50/50 p-5 shadow-inner sm:p-7">
            <h3 className="text-base font-extrabold text-amber-950 sm:text-lg">
              주차장 이용 시 주의사항
            </h3>
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm font-medium leading-relaxed text-amber-950/95 marker:font-bold marker:text-amber-600 sm:text-base">
              <li>
                보행자 통로와 소방시설, 장애인 전용 구역에는 주차하지 마세요.
              </li>
              <li>
                좁은 통로이므로 출·입차 시 서행하고 주변을 확인해 주세요.
              </li>
              <li>
                특별 안내가 있을 경우 담당자 지시에 따라 주세요.
              </li>
            </ol>
          </div>

          <div className="space-y-3">
            <p className="flex items-center gap-2 text-sm font-bold text-orange-900">
              <span
                className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-orange-400 text-xs font-extrabold text-orange-950"
                aria-hidden
              >
                ■
              </span>
              주차장 약도 · 지도
            </p>
            <div
              role="img"
              aria-label="주차장 약도 또는 지도 이미지 자리"
              className="flex min-h-[min(55vw,20rem)] w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-amber-400/70 bg-gradient-to-b from-amber-100/40 via-white to-orange-50/50 py-16 shadow-inner sm:min-h-[22rem] md:min-h-[26rem]"
            >
              <span className="text-base font-bold text-amber-900">
                약도 · 지도 이미지
              </span>
              <span className="max-w-xs px-4 text-center text-sm text-amber-800/75">
                주차장 위치를 한눈에 볼 수 있도록 도면 또는 지도 이미지를 넣어 주세요.
              </span>
            </div>
          </div>
        </section>
      );
    case "service":
      return (
        <section
          aria-label="봉사 안내"
          className="space-y-10 rounded-3xl border border-emerald-300/50 bg-gradient-to-b from-emerald-50/90 via-white to-sky-50/50 p-6 shadow-md ring-1 ring-emerald-100/80 sm:p-10"
        >
          <section className="space-y-4" aria-labelledby="service-maryeon-title">
            <h2
              id="service-maryeon-title"
              className="inline-block border-b-[3px] border-emerald-500 pb-2 text-2xl font-extrabold tracking-tight text-emerald-900 sm:text-[1.65rem]"
            >
              봉사 마련
            </h2>
            <div
              role="img"
              aria-label="마련표 이미지 자리"
              className="flex min-h-[14rem] w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-emerald-400/60 bg-gradient-to-br from-emerald-100/50 via-white to-sky-50/60 py-12 shadow-inner sm:min-h-[17rem]"
            >
              <span className="text-base font-bold text-emerald-800">
                마련표 이미지
              </span>
              <span className="text-sm text-emerald-700/80">
                여기에 마련표 사진을 넣어 주세요
              </span>
            </div>
          </section>

          <section className="space-y-4" aria-labelledby="service-place-title">
            <h2
              id="service-place-title"
              className="text-xl font-extrabold text-sky-900 sm:text-2xl"
            >
              봉사 모임 장소
            </h2>
            <p className="text-sm text-slate-600">
              모임 장소 이름을 아래에 작성해 주세요.
            </p>
            <p className="rounded-2xl border border-sky-200 bg-sky-50/80 px-5 py-4 text-center shadow-sm">
              <span className="text-3xl font-black tracking-tight text-emerald-700 sm:text-4xl">
                ???
              </span>
            </p>
            <div
              role="img"
              aria-label="모임 장소 관련 사진 자리"
              className="flex aspect-[16/10] max-h-80 w-full flex-col items-center justify-center gap-1 rounded-2xl border-2 border-sky-300/70 bg-gradient-to-br from-sky-100/60 to-emerald-50/50"
            >
              <span className="text-sm font-semibold text-sky-900">
                장소 관련 사진
              </span>
              <span className="text-xs text-sky-700/75">사진 삽입</span>
            </div>
          </section>

          <section className="space-y-4" aria-labelledby="service-notes-title">
            <h2
              id="service-notes-title"
              className="text-xl font-extrabold text-emerald-900 sm:text-2xl"
            >
              봉사 시 유의사항
            </h2>
            <ol className="list-none space-y-3">
              {[
                "안내자의 지시와 지정 구역을 준수하고, 안내에 따라 모여 주세요.",
                "미끄럽거나 물이 고인 곳에서는 발을 조심하고, 전시대를 옮길 때는 무리하지 마세요.",
                "차량을 이용할 때는 주차 규칙과 안전 수칙을 지켜 주세요.",
                "인도자와 동료 봉사자를 배려하고 협력해 주세요.",
                "전시대는 사용 후 지정된 장소에 정리해 주세요.",
                "일정이 변경되거나 담당 지시가 있을 때는 즉시 따라 주세요.",
              ].map((text, i) => (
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
          </section>

          <section className="space-y-8" aria-labelledby="service-map-title">
            <h2
              id="service-map-title"
              className="text-xl font-extrabold text-sky-900 sm:text-2xl"
            >
              구역 및 전시대
            </h2>

            <div className="space-y-3">
              <h3 className="text-lg font-bold text-emerald-900 sm:text-xl">
                구역
              </h3>
              <div
                role="img"
                aria-label="남부회중 구역 지도 사진 자리"
                className="flex min-h-[min(52vw,18rem)] w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-emerald-400/50 bg-gradient-to-b from-emerald-50 to-white py-14 text-center shadow-sm sm:min-h-[20rem] md:min-h-[24rem]"
              >
                <span className="text-base font-bold text-emerald-900">
                  남부회중 구역 지도
                </span>
                <span className="text-sm text-emerald-800/70">
                  이미지 삽입 (큰 사진용)
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-bold text-sky-900 sm:text-xl">
                전시대
              </h3>
              <div
                role="img"
                aria-label="전시대 위치 사진 자리"
                className="flex min-h-[min(52vw,18rem)] w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-sky-400/50 bg-gradient-to-b from-sky-50 to-white py-14 text-center shadow-sm sm:min-h-[20rem] md:min-h-[24rem]"
              >
                <span className="text-base font-bold text-sky-900">
                  전시대 위치
                </span>
                <span className="text-sm text-sky-800/70">
                  이미지 삽입 (큰 사진용)
                </span>
              </div>
            </div>
          </section>
        </section>
      );
    case "etc":
      return (
        <section
          aria-label="기타 안내"
          className="space-y-10 rounded-3xl border border-stone-200/90 bg-gradient-to-b from-[#fdfaf5] via-white to-amber-50/40 p-6 shadow-sm ring-1 ring-amber-100/60 sm:p-10"
        >
          <div className="space-y-4">
            <h2
              id="etc-intro-title"
              className="text-2xl font-semibold tracking-tight text-stone-900"
            >
              기타
            </h2>
            <SectionImagePlaceholder label="기타" />
            <p className="leading-relaxed text-stone-600">
              기타 유의 사항, 주변 편의시설 등 분류하기 어려운 안내는 여기에 모아
              두면 정리하기 쉽습니다.
            </p>
          </div>

          <section className="space-y-5" aria-labelledby="nearby-food-title">
            <div className="space-y-1">
              <h2
                id="nearby-food-title"
                className="text-xl font-bold text-amber-950 sm:text-2xl"
              >
                근처 식당 정보
              </h2>
              <p className="text-sm leading-relaxed text-stone-600">
                집회나 봉사 중 식사가 필요할 때 참고해 보세요. 실제 영업 시간은
                매장 안내를 확인해 주세요.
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
                        도보
                      </span>
                      {r.walk}
                    </p>
                  </article>
                </li>
              ))}
            </ul>
          </section>
        </section>
      );
  }
}

export default function Home() {
  const [active, setActive] = useState<NavId>("intro");
  const [unlocked, setUnlocked] = useState(false);
  const [gatePassword, setGatePassword] = useState("");
  const [gateError, setGateError] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SITE_ACCESS_STORAGE_KEY) === "1") {
        setUnlocked(true);
      }
    } catch {
      /* private mode 등에서 무시 */
    }
  }, []);

  const go = (id: NavId) => {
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
              <label
                htmlFor="site-gate-password"
                className="sr-only"
              >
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

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/90 via-stone-50 to-stone-100 text-stone-800">
      <header className="border-b border-amber-200/60 bg-amber-50/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-3xl flex-col gap-6 px-5 py-12 sm:px-8">
          <div className="flex items-start justify-between gap-4">
            <p className="text-sm font-medium tracking-wide text-amber-900/70">
              안내 페이지
            </p>
            <p className="max-w-[11rem] shrink-0 rounded-lg border border-amber-300/70 bg-white/70 px-3 py-2 text-right text-xs font-semibold leading-snug tracking-tight text-amber-950 shadow-sm sm:max-w-none sm:text-sm">
              {CAMPAIGN_TITLE}
            </p>
          </div>
          <div className="space-y-3">
            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-stone-900 sm:text-4xl">
              {CAMPAIGN_TITLE}
            </h1>
            <p className="text-xl font-medium leading-snug text-stone-800 sm:text-2xl">
              {WELCOME_HEADLINE}
            </p>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-stone-600">
            필요한 정보를 한눈에 확인하실 수 있도록 준비했습니다. 궁금한 점은
            페이지 하단 연락처로 편하게 문의해 주세요.
          </p>
        </div>
      </header>

      <nav
        aria-label="페이지 전환"
        className="sticky top-0 z-10 border-b border-stone-200/80 bg-stone-50/95 shadow-sm backdrop-blur-md"
      >
        <div className="mx-auto max-w-3xl px-4 py-3 sm:px-8">
          <ul className="flex flex-wrap items-center justify-center gap-2 sm:justify-start sm:gap-3">
            {navItems.map((item) => {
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
            })}
          </ul>
        </div>
      </nav>

      <main className="mx-auto max-w-3xl px-5 py-14 pb-40 sm:px-8">
        <ActivePanel id={active} key={active} />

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
            <span>
              본 웹페이지 링크를 화곡남부회중 성원이나 봉사자 외에는 전달하지 말아주세요.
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
              연락 담당자:{" "}
              <span className="font-medium text-stone-900">
                {CONTACT_NAME_PLACEHOLDER} 형제
              </span>{" "}
              (
              <a
                href={`tel:${CONTACT_PHONE_TEL}`}
                className="font-medium text-amber-900 underline-offset-2 hover:underline"
              >
                {CONTACT_PHONE_DISPLAY}
              </a>
              ) /{" "}
              <a
                href={`mailto:${CONTACT_EMAIL_MAILTO}`}
                className="font-medium text-amber-900 underline-offset-2 hover:underline"
              >
                {CONTACT_EMAIL_DISPLAY}
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}