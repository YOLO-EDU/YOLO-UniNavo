import photoCredits from "./data/canada-photos.json";
import {
  canadianSchools,
  canadianTasks,
  ouac,
  ouinfo,
  type Bilingual,
  type CanadianSchool,
} from "./canada-data.ts";
import { getLanguage } from "./i18n.ts";
import { readLocal, writeLocal } from "./storage.ts";

const w = (en: string, ko: string) => (getLanguage() === "ko" ? ko : en);
const t = ([en, ko]: Bilingual) => w(en, ko);
const esc = (text: string) =>
  text.replace(
    /[&<>"']/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        character
      ]!,
  );
const link = (url: string, label: string) =>
  `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;

const readStrings = (key: string): string[] => {
  const value = readLocal(key);
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
};
const checked = new Set(readStrings("ca-checked"));
const saved = new Set(readStrings("ca-saved"));
interface Mark {
  code: string;
  score: number;
}
const marks = new Map<string, number>();
const previousMarks = readLocal("ca-marks");
if (Array.isArray(previousMarks)) {
  for (const item of previousMarks as (Partial<Mark> | null)[]) {
    if (
      typeof item?.code === "string" &&
      /^[A-Z]{3}4[UM]$/.test(item.code) &&
      typeof item.score === "number" &&
      item.score >= 0 &&
      item.score <= 100
    ) {
      marks.set(item.code, item.score);
    }
  }
}
interface Note {
  id: string;
  date: string;
  text: string;
}
const previousNotes = readLocal("ca-notes");
let notes: Note[] = Array.isArray(previousNotes)
  ? previousNotes.filter(
      (item): item is Note =>
        typeof item?.id === "string" &&
        typeof item?.date === "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(item.date) &&
        typeof item?.text === "string",
    )
  : [];
let reportPeriod = "week";
let search = "";
let province = "";
let browseMode = "all";
let storageFailed = false;
let schoolId = "";

function persist(key: string, value: unknown) {
  storageFailed = !writeLocal(key, value) || storageFailed;
}

const title = (heading: string, description: string) =>
  `<div class="page-intro" data-original-language><h1>${heading}</h1><p>${description}</p></div>`;
const routes: Record<CanadianSchool["intake"], Bilingual> = {
  ouac: ["OUAC", "OUAC"],
  direct: ["University application", "대학 직접 지원"],
  bc: ["EducationPlannerBC", "EducationPlannerBC"],
  alberta: ["ApplyAlberta", "ApplyAlberta"],
  member: ["Apply to member institution", "소속 대학에 직접 지원"],
};

const schoolsSaved = () =>
  canadianSchools.filter((school) => saved.has(school.id));
function topSix() {
  const scores = [...marks.values()].sort((a, b) => b - a).slice(0, 6);
  return scores.length === 6
    ? `${(scores.reduce((sum, value) => sum + value, 0) / 6).toFixed(1)}%`
    : "—";
}

function taskList(onlyOpen = false) {
  return (
    canadianTasks
      .filter(([id]) => !onlyOpen || !checked.has(id))
      .map(
        ([id, name, timing]) =>
          `<article class="task-row ${checked.has(id) ? "is-complete" : ""}"><label><input type="checkbox" data-ca-task="${id}" ${checked.has(id) ? "checked" : ""}><span><strong>${t(name)}</strong><br><small class="muted">${t(timing)}</small></span></label></article>`,
      )
      .join("") ||
    `<p>${w("All planning steps are complete.", "모든 계획을 완료했어요.")}</p>`
  );
}

function stats() {
  const entries = [
    [
      `${checked.size} / ${canadianTasks.length}`,
      w("Planning steps completed", "완료한 입시 준비"),
      "#timeline",
    ],
    [topSix(), w("Top 6 planning average", "Top 6 참고 평균"), "#grades"],
    [
      String(schoolsSaved().length),
      w("Saved universities", "저장한 대학"),
      "#universities",
    ],
  ];
  return `<div class="source-summary ca-stats">${entries
    .map(
      ([value, label, href]) =>
        `<div><strong>${value}</strong><a href="${href}">${label}</a></div>`,
    )
    .join("")}</div>`;
}

function schoolSources(school: CanadianSchool) {
  return `${link(school.sources[0], w("Official admission information", "공식 입학 안내"))} · ${link(school.sources[1], w("Program or application reference", "전공·지원 참고 자료"))}`;
}
function campusPhoto(school: CanadianSchool, lazy = false) {
  return `<img src="${import.meta.env.BASE_URL}canada-campus/${school.id}.jpg" alt="" ${lazy ? 'loading="lazy"' : ""} decoding="async">`;
}

function schoolCard(school: CanadianSchool) {
  return `<article class="browse-card"><div class="browse-photo">${campusPhoto(school, true)}</div>
    <div class="browse-body"><div><button class="link-button browse-name" type="button" data-ca-school="${school.id}" aria-haspopup="dialog">${school.name}</button>
    <span class="small muted">${school.city} · ${school.province}</span></div><span class="small">${t(school.focus)}</span></div></article>`;
}

function schoolDialog(school: CanadianSchool) {
  const photo = photoCredits[school.id as keyof typeof photoCredits];
  const isSaved = saved.has(school.id);
  return `<dialog id="ca-school-dialog" class="drawer" aria-labelledby="ca-school-title">
    <div class="drawer-hero">${campusPhoto(school)}<button type="button" class="close-dialog" aria-label="${w("Close", "닫기")}" autofocus>×</button>
    <div class="drawer-title"><span>${school.city} · ${school.province}</span><h2 id="ca-school-title">${school.name}</h2></div></div>
    <div class="drawer-actions"><button type="button" class="button" data-ca-save="${school.id}" aria-pressed="${isSaved}">${isSaved ? w("✓ Saved", "✓ 저장됨") : w("+ Save to compare", "+ 저장·비교에 추가")}</button></div>
    <div class="dialog-body drawer-body ca-detail"><section><h3>${w("Areas of study", "대표 전공")}</h3><p>${t(school.focus)}</p></section>
    <section><h3>${w("How to apply", "지원 경로")}</h3><p>${t(routes[school.intake])}</p></section>
    <section><h3>${w("Ontario admission", "온타리오 고교 지원 요건")}</h3><p>${t(school.admission)}</p></section>
    <section><h3>${w("Program example", "전공별 준비 예시")}</h3><p>${t(school.example)}</p></section>
    <div class="ca-references"><p>${schoolSources(school)}</p><small>${school.id === "uq" ? "UQAM · " : ""}${w("Photo", "사진")} · ${link(photo.source, photo.file)} · ${esc(photo.author)} · ${photo.licenseUrl ? link(photo.licenseUrl, photo.license) : esc(photo.license)}</small></div></div></dialog>`;
}

function browse() {
  const matched = canadianSchools.filter(
    (school) =>
      (!province || school.province === province) &&
      (browseMode === "all" || saved.has(school.id)) &&
      schoolText(school).includes(normalizeSearch(search.trim())),
  );
  const school = canadianSchools.find(({ id }) => id === schoolId);
  return (
    title(
      w("Canadian universities", "캐나다 대학"),
      w(
        "Explore the 17 universities and compare their programs, prerequisites and application routes.",
        "17개 대학의 대표 전공, 필수 과목, 지원 경로를 살펴보고 비교하세요.",
      ),
    ) +
    `<div class="ca-actions">
      <button class="button" data-ca-browse="all" aria-pressed="${browseMode === "all"}">${w("All 17", "전체 17곳")}</button>
      <button class="button" data-ca-browse="saved" aria-pressed="${browseMode === "saved"}">${w("Saved", "저장한 대학")} (${schoolsSaved().length})</button>
      <button class="button" data-ca-browse="compare" aria-pressed="${browseMode === "compare"}">${w("Compare saved", "저장한 대학 비교")}</button></div>` +
    (browseMode === "compare"
      ? compareSchools()
      : `
    <div class="filter-bar ca-filters"><label>${w("Search", "검색")} <input id="ca-school-search" type="search" value="${esc(search)}"></label>
      <label>${w("Province", "주")} <select id="ca-province"><option value="">${w("All", "전체")}</option>
        ${["ON", "QC", "BC", "AB"].map((p) => `<option value="${p}" ${province === p ? "selected" : ""}>${p}</option>`).join("")}</select></label>
      <span role="status">${matched.length} ${w("results", "곳")}</span></div>
    <div class="ca-school-grid">${matched.map(schoolCard).join("") || w("No universities match.", "조건에 맞는 대학이 없어요.")}</div>`) +
    (school ? schoolDialog(school) : "")
  );
}

function normalizeSearch(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replaceAll("’", "'")
    .toLowerCase();
}

function schoolText(school: CanadianSchool) {
  return normalizeSearch(
    [
      school.name,
      school.city,
      school.province,
      ...school.focus,
      ...school.example,
    ].join(" "),
  );
}

function compareSchools() {
  const schools = schoolsSaved();
  if (!schools.length)
    return `<p class="panel">${w("Save universities to compare them here.", "관심 대학을 저장하면 이곳에서 비교할 수 있어요.")}</p>`;
  return `<div class="table-wrap"><table><thead><tr>${[
    w("University", "대학"),
    w("Areas to explore", "대표 전공"),
    w("Apply through", "지원 경로"),
    w("Admission", "입학 요건"),
  ]
    .map((label) => `<th scope="col">${label}</th>`)
    .join("")}</tr></thead>
    <tbody>${schools.map((school) => `<tr><th scope="row">${school.name}</th><td>${t(school.focus)}</td><td>${t(routes[school.intake])}</td><td>${t(school.admission)}<br>${schoolSources(school)}</td></tr>`).join("")}</tbody></table></div>`;
}

function gradePage() {
  return (
    title(
      w("Ontario Grade 12 marks", "온타리오 12학년 성적"),
      w(
        "Track your 4U and 4M courses. The Top 6 planning average uses your six highest entered marks. Recalculate for each program with its required courses included.",
        "4U·4M 과목을 기록하세요. Top 6 참고 평균은 입력한 성적 중 가장 높은 6개를 사용합니다. 실제 지원 시에는 전공별 필수 과목을 포함해 다시 계산하세요.",
      ),
    ) +
    `<section class="panel ca-section"><h2>${w("Top 6 planning average", "Top 6 참고 평균")} · ${topSix()}</h2>
    <form id="ca-grade-form" class="ca-actions">
      <label>${w("Course code", "과목 코드")} <input name="code" required pattern="[A-Za-z]{3}4[UuMm]" maxlength="5" placeholder="ENG4U"></label>
      <label>${w("Mark (%)", "성적 (%)")} <input name="score" required type="number" min="0" max="100" step="0.1"></label>
      <button class="button">${w("Save mark", "성적 저장")}</button></form>
      ${
        marks.size
          ? `<div class="table-wrap"><table><thead><tr><th>${w("Course", "과목")}</th><th>${w("Mark", "성적")}</th><th></th></tr></thead><tbody>
      ${[...marks].map(([code, score]) => `<tr><th scope="row">${code}</th><td>${score}%</td><td><button class="button" data-ca-remove-mark="${code}">${w("Remove", "삭제")}</button></td></tr>`).join("")}</tbody></table></div>`
          : ""
      }</section>`
  );
}

const localDate = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

function reportPage() {
  const today = new Date();
  const start = new Date(today);
  if (reportPeriod === "month") start.setDate(1);
  else start.setDate(today.getDate() - ((today.getDay() + 6) % 7));
  const matching = notes.filter(
    (note) => note.date >= localDate(start) && note.date <= localDate(today),
  );
  return (
    title(
      w("Progress report", "입시 준비 리포트"),
      w(
        "Review your current progress and keep notes on decisions, feedback and applications.",
        "현재 준비 상황을 확인하고 결정 사항, 피드백, 지원 현황을 메모하세요.",
      ),
    ) +
    stats() +
    `<section class="panel ca-section"><div class="ca-actions">
    <button class="button" data-ca-period="week" aria-pressed="${reportPeriod === "week"}">${w("This week", "이번 주")}</button>
    <button class="button" data-ca-period="month" aria-pressed="${reportPeriod === "month"}">${w("This month", "이번 달")}</button></div>
    <form id="ca-note-form"><label>${w("New note", "새 메모")} <textarea name="note" maxlength="2000" rows="3" required></textarea></label>
      <button class="button">${w("Save note", "메모 저장")}</button></form>
    ${matching.map((note) => `<article class="task-row"><small>${note.date}</small><p class="ca-note">${esc(note.text)}</p><button class="button" data-ca-remove-note="${esc(note.id)}">${w("Remove", "삭제")}</button></article>`).join("") || `<p>${w("No notes for this period.", "이 기간에 작성한 메모가 없어요.")}</p>`}</section>`
  );
}

function resourcesPage() {
  return (
    title(
      w("Application guide", "원서 지원 가이드"),
      w(
        "Start with the application route for each university and track separate program and document deadlines.",
        "대학별 지원 경로를 확인하고 전공과 서류의 별도 마감일을 기록하세요.",
      ),
    ) +
    `<div class="ca-school-grid">
    <section class="panel ca-section"><h2>Ontario · OUAC</h2><p>${w("For Fall 2027, the OUAC Group A application deadline is January 15, 2027. May 28 is the latest expected response date and June 1 is the earliest schools may require a response. Check individual program and offer dates separately.", "2027년 가을 입학 기준 OUAC Group A 원서 마감은 2027년 1월 15일입니다. 대학 통보 기한은 5월 28일이며, 오퍼 응답을 요구할 수 있는 가장 이른 날짜는 6월 1일입니다. 전공별 마감과 실제 오퍼 응답 기한은 따로 확인하세요.")}</p>
    <p>${link(ouac, w("OUAC key dates", "OUAC 공식 일정"))} · ${link(ouinfo, "OUInfo")}</p></section>
    <section class="panel ca-section"><h2>${w("Outside Ontario", "온타리오 외 지역")}</h2>
    <p>${w("Use each university’s published dates. Check grade self-reporting, language proficiency, supplementary forms and scholarship deadlines separately.", "각 대학의 공식 일정을 확인하세요. 성적 직접 보고, 언어 능력 증빙, 추가 지원서, 장학금 마감일을 따로 확인하세요.")}</p>
    <p>${link("https://www.educationplannerbc.ca/", "EducationPlannerBC")} · ${link("https://applyalberta.ca/", "ApplyAlberta")}</p></section></div>
    <section class="panel ca-section"><h2>${w("University sources", "대학별 공식 출처")}</h2>
    <p>${w("Reviewed December 2026. Confirm dates for your own intake as new cycles open.", "2026년 12월 확인. 본인의 입학 연도 일정이 공개되면 다시 확인하세요.")}</p>
    ${canadianSchools.map((school) => `<article class="task-row"><strong>${school.name}</strong><p>${schoolSources(school)}</p></article>`).join("")}</section>`
  );
}

export function renderCanada(route: string) {
  const body =
    route === "universities"
      ? browse()
      : route === "grades"
        ? gradePage()
        : route === "report"
          ? reportPage()
          : ["sources", "sat", "ap", "resources"].includes(route)
            ? resourcesPage()
            : route === "timeline"
              ? title(
                  w("Admissions timeline", "입시 준비 일정"),
                  w(
                    "Track your next steps from Grade 11 course selection through accepting an offer.",
                    "11학년 수강 신청부터 오퍼 수락까지 준비 단계를 체크하세요.",
                  ),
                ) + `<section class="panel ca-section">${taskList()}</section>`
              : `<section class="report-head"><span class="eyebrow">${w("Ontario high school pathway", "온타리오 고교생 지원 안내")}</span><h1 class="home-title">${w("Plan your Canadian university applications", "캐나다 대학 입시 플래너")}</h1></section>` +
                stats() +
                `<section class="panel ca-section"><h2>${w("Next steps", "다음 할 일")}</h2>${taskList(true)}<p><a href="#timeline">${w("Open full timeline", "전체 준비 일정 보기")} →</a></p></section>
      <section class="panel ca-section"><h2>${w("Explore 17 universities", "17개 대학 살펴보기")}</h2><p>${w("Find programs, compare admission routes and build your shortlist.", "전공과 지원 경로를 비교하고 관심 대학을 저장하세요.")}</p><a href="#universities">${w("Browse universities", "대학 둘러보기")} →</a></section>`;
  return `<div class="canada-page" data-original-language>${storageFailed ? `<p class="notice" role="status">${w("Browser storage is unavailable. Changes will last for this session.", "브라우저 저장소를 사용할 수 없어 변경 사항이 이번 세션에만 유지됩니다.")}</p>` : ""}${body}</div>`;
}

export function bindCanada(
  root: HTMLElement,
  render: (restoreFocus?: boolean) => void,
) {
  const content = root.querySelector(".canada-page");
  if (!content) return;
  const dialog = content.querySelector<HTMLDialogElement>("#ca-school-dialog");
  dialog?.addEventListener("close", () => {
    if (!dialog.isConnected) return;
    const previous = schoolId;
    schoolId = "";
    render();
    (root.querySelector<HTMLButtonElement>(`[data-ca-school="${previous}"]`) ??
      root.querySelector<HTMLButtonElement>(`[data-ca-browse="${browseMode}"]`))?.focus({ preventScroll: true });
  });
  dialog?.querySelector(".close-dialog")?.addEventListener("click", () => dialog.close());
  dialog?.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
  });
  dialog?.showModal();
  content.addEventListener("click", (event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>(
      "button",
    );
    if (!button) return;
    const { caBrowse, caSchool, caSave, caRemoveMark, caRemoveNote, caPeriod } =
      button.dataset;
    if (caBrowse) browseMode = caBrowse;
    else if (caSchool) schoolId = caSchool;
    else if (caSave) {
      if (!saved.delete(caSave)) saved.add(caSave);
      persist("ca-saved", [...saved]);
      render();
      root.querySelector<HTMLButtonElement>("[data-ca-save]")?.focus({ preventScroll: true });
      return;
    } else if (caRemoveMark) {
      marks.delete(caRemoveMark);
      persist(
        "ca-marks",
        [...marks].map(([code, score]) => ({ code, score })),
      );
    } else if (caRemoveNote) {
      notes = notes.filter((note) => note.id !== caRemoveNote);
      persist("ca-notes", notes);
    } else if (caPeriod) reportPeriod = caPeriod;
    else return;
    render();
  });
  content.addEventListener("input", (event) => {
    const input = event.target as HTMLInputElement;
    if (input.id !== "ca-school-search") return;
    search = input.value;
    render(true);
  });
  content.addEventListener("change", (event) => {
    const input = event.target as HTMLInputElement;
    if (input.id === "ca-province") province = input.value;
    else if (input.dataset.caTask) {
      if (input.checked) checked.add(input.dataset.caTask);
      else checked.delete(input.dataset.caTask);
      persist("ca-checked", [...checked]);
    } else return;
    render();
  });
  content.addEventListener("submit", (event) => {
    const form = event.target as HTMLFormElement;
    if (!["ca-grade-form", "ca-note-form"].includes(form.id)) return;
    event.preventDefault();
    const data = new FormData(form);
    if (form.id === "ca-grade-form") {
      const code = String(data.get("code")).toUpperCase();
      const score = Number(data.get("score"));
      if (
        !/^[A-Z]{3}4[UM]$/.test(code) ||
        !Number.isFinite(score) ||
        score < 0 ||
        score > 100
      )
        return;
      marks.set(code, score);
      persist(
        "ca-marks",
        [...marks].map(([key, value]) => ({ code: key, score: value })),
      );
    } else {
      const value = String(data.get("note")).trim();
      if (!value) return;
      notes.unshift({
        id: crypto.randomUUID(),
        date: localDate(new Date()),
        text: value,
      });
      persist("ca-notes", notes);
    }
    render();
  });
}
