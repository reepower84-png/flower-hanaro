"use client";

import { useEffect, useRef, useState } from "react";
import { SITE } from "@/site.config";
import { BUDGETS, CATEGORIES, FEATURES, OCCASIONS, won, type Item } from "@/data";

/* 하나로 꽃배달 — 로고의 진녹색·핑크.
   첫 화면의 문장 빈칸(받는 자리 + 예산)을 고르면 아래 상품이 바로 걸러집니다.
   리본 문구 미리보기는 화면에서만 쓰이고 어디로도 전송·저장되지 않습니다.
   상품을 누르면 '금액 상이' 안내를 먼저 띄우고, 확인 시 전화로 연결합니다. */

const TEL = `tel:${SITE.phoneHref}`;
const ALL = "all";
const src = (it: Item) => `/${it.folder}/${it.name}.jpg`;

const NAV = [
  { id: "flowers", label: "꽃 고르기" },
  { id: "ribbon", label: "리본 문구" },
  { id: "order", label: "주문 안내" },
];

const CHECKLIST = [
  { t: "받는 분", d: "성함과 연락처" },
  { t: "받는 곳", d: "주소, 예식장 홀이나 빈소 호실까지" },
  { t: "도착 시간", d: "예식·발인·행사 시작 시각" },
  { t: "리본 문구", d: "축하·애도 문구와 보내는 분 이름" },
];

function find(occKey: string, budgetKey: string) {
  const occ = OCCASIONS.find((o) => o.key === occKey);
  const b = BUDGETS.find((x) => x.key === budgetKey) ?? BUDGETS[0];
  const cats = occ
    ? occ.cats.flatMap((k) => CATEGORIES.filter((c) => c.key === k))
    : CATEGORIES;
  return cats
    .map((c) => ({
      ...c,
      items: c.items
        .filter((i) => i.price >= b.min && i.price <= b.max)
        .sort((x, y) => x.price - y.price),
    }))
    .filter((c) => c.items.length > 0);
}

const count = (groups: { items: Item[] }[]) => groups.reduce((n, g) => n + g.items.length, 0);

function PhoneIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={`shrink-0 ${className}`} aria-hidden="true">
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C11.3 21 3 12.7 3 3c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1.1l-2.2 2.1z" />
    </svg>
  );
}

export default function Home() {
  const [occasion, setOccasion] = useState(ALL);
  const [budget, setBudget] = useState<string>("any");
  const [picked, setPicked] = useState<Item | null>(null);
  const [ribbonOcc, setRibbonOcc] = useState(OCCASIONS[0].key);
  const [phrase, setPhrase] = useState(OCCASIONS[0].ribbons[0]);
  const [sender, setSender] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);

  const groups = find(occasion, budget);
  const total = count(groups);
  const rOcc = OCCASIONS.find((o) => o.key === ribbonOcc) ?? OCCASIONS[0];

  useEffect(() => {
    if (!picked) return;
    dialogRef.current?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [picked]);

  // 모바일: 고른 자리 버튼이 보이도록 가로로만 스크롤
  useEffect(() => {
    const box = chipsRef.current;
    const el = box?.querySelector<HTMLElement>("[aria-pressed=true]");
    if (!box || !el) return;
    const b = box.getBoundingClientRect();
    const e = el.getBoundingClientRect();
    box.scrollBy({ left: e.left - b.left - (b.width - e.width) / 2, behavior: "smooth" });
  }, [occasion]);

  const chooseRibbon = (key: string) => {
    const o = OCCASIONS.find((x) => x.key === key);
    if (!o) return;
    setRibbonOcc(key);
    setPhrase(o.ribbons[0]);
  };

  const chooseOccasion = (key: string) => {
    setOccasion(key);
    // 고른 예산에 맞는 상품이 없는 자리면 예산을 풀어 빈 화면을 막는다
    if (count(find(key, budget)) === 0) setBudget("any");
    chooseRibbon(key);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b border-line">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
          <a href="#top" className="shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={SITE.logo} alt={SITE.name} className="h-12 sm:h-16 w-auto" />
          </a>
          <nav aria-label="주요 메뉴" className="hidden md:flex items-center gap-1">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="px-4 py-3 font-semibold text-green hover:text-pink transition-colors">
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href={TEL}
            className="h-11 px-4 sm:px-5 rounded-full bg-pink hover:bg-pink-deep transition-colors text-white font-extrabold flex items-center gap-1.5 tabular-nums whitespace-nowrap"
          >
            <PhoneIcon className="w-4 h-4" />
            {SITE.phone}
          </a>
        </div>
      </header>

      <main id="top">
        {/* 문장으로 찾기 */}
        <section className="bg-green px-4 sm:px-6 pt-7 pb-8 sm:pt-16 sm:pb-20">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_1.25fr] gap-6 lg:gap-14 items-center">
            <div className="text-white">
              <h1 className="text-[30px] sm:text-5xl font-extrabold leading-[1.25]">
                전국 어디든,
                <br />
                하나로 보내세요
              </h1>
              <p className="mt-3 sm:mt-5 text-[15px] sm:text-lg leading-relaxed text-white/85">
                화환부터 꽃다발, 화분까지 당일배송.
                <br className="hidden sm:block" /> 자리와 예산만 고르면 어울리는 꽃을 보여드려요.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-5 sm:p-10">
              <p className="text-[22px] sm:text-[34px] font-semibold leading-[1.75] sm:leading-[1.8] text-green">
                <select
                  className="blank"
                  aria-label="받는 자리"
                  value={occasion}
                  onChange={(e) => chooseOccasion(e.target.value)}
                >
                  <option value={ALL}>모든 자리</option>
                  {OCCASIONS.map((o) => (
                    <option key={o.key} value={o.key}>
                      {o.label}
                    </option>
                  ))}
                </select>
                에 보낼 꽃,
                <br />
                예산은{" "}
                <select
                  className="blank"
                  aria-label="예산"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                >
                  {BUDGETS.map((b) => {
                    const n = count(find(occasion, b.key));
                    return (
                      <option key={b.key} value={b.key} disabled={n === 0}>
                        {b.label}
                      </option>
                    );
                  })}
                </select>
              </p>
              <a
                href="#flowers"
                className="mt-5 sm:mt-7 h-14 rounded-full bg-pink hover:bg-pink-deep transition-colors text-white text-lg font-extrabold flex items-center justify-center"
              >
                어울리는 꽃 {total}종 보기
              </a>
            </div>
          </div>
        </section>

        {/* 상품 */}
        <section id="flowers" className="pb-16 sm:pb-24">
          <div className="sticky top-16 sm:top-20 z-30 bg-white border-b border-line">
            <div ref={chipsRef} className="max-w-[1200px] mx-auto px-4 sm:px-6 py-2.5 flex gap-2 overflow-x-auto no-scrollbar" role="group" aria-label="받는 자리로 거르기">
              {[{ key: ALL, label: "전체" }, ...OCCASIONS].map((o) => (
                <button
                  key={o.key}
                  aria-pressed={occasion === o.key}
                  onClick={() => chooseOccasion(o.key)}
                  className={`shrink-0 h-11 px-4 rounded-full font-semibold transition-colors ${
                    occasion === o.key ? "bg-green text-white" : "bg-mist text-green hover:bg-line"
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>

          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <p className="sr-only" aria-live="polite">
              상품 {total}종
            </p>
            {groups.map((g) => (
              <div key={g.key} className="pt-9 sm:pt-14 lg:grid lg:grid-cols-[200px_1fr] lg:gap-8">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 lg:block lg:sticky lg:top-44 lg:self-start">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-green">{g.name}</h2>
                  <p className="text-[15px] text-muted lg:mt-2">{g.desc}</p>
                </div>
                <ul className="mt-4 sm:mt-6 lg:mt-0 grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
                  {g.items.map((it) => (
                    <li key={it.folder + it.name}>
                      <button
                        onClick={() => setPicked(it)}
                        className="group w-full h-full flex flex-col text-left rounded-2xl overflow-hidden border border-line hover:border-pink transition-colors"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={src(it)} alt="" loading="lazy" className="w-full aspect-square object-cover bg-mist" />
                        <span className="flex-1 w-full p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-3">
                          <span className="font-semibold leading-snug">{it.name}</span>
                          <span className="font-extrabold text-pink tabular-nums whitespace-nowrap">{won(it.price)}~</span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="mt-8 text-sm text-muted">
              상품 사진은 예시이며 제품별 금액은 다를 수 있습니다. 정확한 금액은 전화 상담에서 안내해 드립니다.
            </p>
          </div>
        </section>

        {/* 리본 문구 미리보기 */}
        <section id="ribbon" className="bg-petal px-4 sm:px-6 py-14 sm:py-24">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.25fr_1fr] gap-10 lg:gap-16 items-center">
            <div className="min-w-0">
              <h2 className="text-[26px] sm:text-4xl font-extrabold text-green leading-snug">리본에 뭐라고 쓸까요?</h2>
              <p className="mt-2 sm:mt-3 text-[15px] sm:text-lg text-muted leading-relaxed">
                문구를 고르고 이름을 넣어 보세요. 주문하실 때 그대로 불러주시면 됩니다.
              </p>

              <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="리본을 쓸 자리">
                {OCCASIONS.map((o) => (
                  <button
                    key={o.key}
                    aria-pressed={ribbonOcc === o.key}
                    onClick={() => chooseRibbon(o.key)}
                    className={`h-11 px-4 rounded-full font-semibold transition-colors ${
                      ribbonOcc === o.key ? "bg-green text-white" : "bg-white text-green hover:bg-petal-line"
                    }`}
                  >
                    {o.label}
                  </button>
                ))}
              </div>

              <fieldset className="mt-6">
                <legend className="font-extrabold text-green">문구</legend>
                <div className="mt-2 grid sm:grid-cols-2 gap-2">
                  {rOcc.ribbons.map((r) => (
                    <label
                      key={r}
                      className="min-h-12 px-4 py-2 rounded-xl bg-white border-2 border-transparent has-checked:border-pink has-focus-visible:outline-3 has-focus-visible:outline-leaf flex items-center gap-3 cursor-pointer font-semibold"
                    >
                      <input
                        type="radio"
                        name="phrase"
                        checked={phrase === r}
                        onChange={() => setPhrase(r)}
                        className="w-4 h-4 accent-pink"
                      />
                      {r}
                    </label>
                  ))}
                </div>
              </fieldset>

              <label htmlFor="sender" className="mt-6 block font-extrabold text-green">
                보내는 분
              </label>
              <input
                id="sender"
                value={sender}
                onChange={(e) => setSender(e.target.value)}
                maxLength={14}
                autoComplete="off"
                placeholder="예: 대표이사 홍길동"
                className="mt-2 w-full h-12 px-4 rounded-xl bg-white border border-petal-line text-base placeholder:text-muted"
              />
              <p className="mt-2 text-sm text-muted">미리보기용이며 저장되거나 전송되지 않습니다.</p>
            </div>

            <div className="flex justify-center gap-5 sm:gap-8" aria-label={`리본 미리보기: ${phrase}, 보내는 분 ${sender || "미입력"}`} role="img">
              {[sender.trim() || "보내는 분 이름", phrase].map((text, i) => (
                <div
                  key={i}
                  className={`ribbon h-[400px] sm:h-[460px] w-[72px] sm:w-[84px] flex items-center justify-start pt-7 pb-9 ${
                    rOcc.mourning ? "bg-[#1f211e] text-white" : "bg-pink text-white"
                  } ${i === 0 && !sender.trim() ? "opacity-60" : ""}`}
                  style={{ fontSize: text.length > 11 ? 21 : text.length > 6 ? 27 : 38 }}
                >
                  {text}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 주문 안내 */}
        <section id="order" className="px-4 sm:px-6 py-14 sm:py-24">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <h2 className="text-[26px] sm:text-4xl font-extrabold text-green leading-snug">
                전화 전에 네 가지만
                <br />
                챙겨 주세요
              </h2>
              <dl className="mt-6 sm:mt-8 border-t-2 border-green">
                {CHECKLIST.map((c) => (
                  <div key={c.t} className="grid grid-cols-[92px_1fr] gap-3 py-4 border-b border-line">
                    <dt className="font-extrabold text-green">{c.t}</dt>
                    <dd>{c.d}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-[15px] text-muted">아직 정하지 못한 것이 있어도 괜찮습니다. 통화하면서 함께 정하면 됩니다.</p>
            </div>

            <div className="bg-green text-white rounded-3xl p-6 sm:p-10 flex flex-col">
              <h3 className="text-xl sm:text-2xl font-extrabold">전화 한 통으로 주문이 끝나요</h3>
              <ul className="mt-5 sm:mt-6 space-y-4 flex-1">
                {FEATURES.map((f) => (
                  <li key={f.t}>
                    <p className="font-extrabold">{f.t}</p>
                    <p className="mt-0.5 text-white/85">{f.d}</p>
                  </li>
                ))}
              </ul>
              <a
                href={TEL}
                className="mt-8 h-16 rounded-full bg-white text-pink hover:bg-petal transition-colors text-2xl sm:text-3xl font-extrabold flex items-center justify-center gap-2.5 tabular-nums"
              >
                <PhoneIcon className="w-6 h-6" />
                {SITE.phone}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line px-4 sm:px-6 pt-10 pb-28 md:pb-10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-right">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={SITE.logoFull} alt={SITE.name} loading="lazy" className="w-56 h-auto" />
          <div className="text-[15px] text-muted">
            <p>
              대표번호{" "}
              <a href={TEL} className="inline-block py-2 font-extrabold text-green tabular-nums">
                {SITE.phone}
              </a>
            </p>
            <p>© {SITE.name}</p>
          </div>
        </div>
      </footer>

      {/* 모바일 하단 전화 */}
      <div className="md:hidden fixed inset-x-0 bottom-0 z-40 bg-white border-t border-line px-4 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))]">
        <a href={TEL} className="h-13 rounded-full bg-pink text-white text-lg font-extrabold flex items-center justify-center gap-2 tabular-nums">
          <PhoneIcon />
          전화 주문 {SITE.phone}
        </a>
      </div>

      {/* 상품 클릭 → 금액 안내 → 전화 연결 */}
      {picked && (
        <dialog
          ref={dialogRef}
          onClose={() => setPicked(null)}
          onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
          aria-labelledby="picked-name"
          className="rise m-auto w-[calc(100%-32px)] max-w-sm rounded-3xl overflow-hidden bg-white text-ink backdrop:bg-green-deep/70"
        >
          <div className="max-h-[88dvh] overflow-y-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src(picked)} alt="" className="w-full aspect-[4/3] object-contain bg-mist" />
            <div className="p-5 sm:p-6">
              <h2 id="picked-name" className="text-xl font-extrabold text-green">
                {picked.name}
              </h2>
              <p className="mt-0.5 text-lg font-extrabold text-pink tabular-nums">{won(picked.price)}~</p>
              <p className="mt-3 leading-relaxed">{SITE.priceNotice}</p>
              <a
                href={TEL}
                className="mt-5 h-14 rounded-full bg-pink hover:bg-pink-deep transition-colors text-white text-lg font-extrabold flex items-center justify-center gap-2 tabular-nums"
              >
                <PhoneIcon />
                {SITE.phone} 전화 연결
              </a>
              <button
                onClick={() => dialogRef.current?.close()}
                className="mt-2 w-full h-12 rounded-full font-semibold text-muted hover:bg-mist transition-colors"
              >
                다른 꽃 더 보기
              </button>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
