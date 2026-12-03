import { getLanguage } from "./i18n.ts";

export function admissionsOverview(canada: boolean) {
  const w = (en: string, ko: string) => getLanguage() === "ko" ? ko : en;
  const title = canada ? w("Canadian university admissions", "캐나다 대학 입시 개요") : w("U.S. college admissions", "미국 대학 입시 개요");
  const introduction = canada
    ? w("For an Ontario high school applicant, the starting point is the program. Two programs at the same university can require different courses, calculate different averages and ask for different supporting materials.", "온타리오 고등학생이라면 희망 전공부터 정하세요. 같은 대학 안에서도 전공에 따라 필수 과목, 평균 산출 방식, 추가 제출 서류가 달라집니다.")
    : w("Start with the colleges you want to apply to. Each sets its own requirements for coursework, testing and written materials. Your transcript shows what you studied; your activities and essays can explain what matters to you beyond class.", "먼저 관심 대학의 모집 요건을 비교하세요. 성적표는 어떤 과목을 이수했고 어떻게 성장했는지 보여줍니다. 활동 기록과 에세이는 수업 밖에서 무엇을 선택했고 왜 그 경험이 중요했는지 설명할 기회입니다.");
  const routes = canada ? [
    ["Ontario", "온타리오", "OUAC", "OUAC"],
    ["British Columbia · Alberta", "브리티시컬럼비아 · 앨버타", "EducationPlannerBC · ApplyAlberta", "EducationPlannerBC · ApplyAlberta"],
    ["Québec", "퀘벡", "Apply through the university or network member", "대학 또는 대학 네트워크 소속 학교에 직접 지원"],
  ] : [
    ["Participating colleges", "Common App 참여 대학", "Common App + college-specific questions", "공통 원서와 대학별 추가 질문"],
    ["Other application routes", "그 외 지원 경로", "University or state-system application", "대학 자체 원서 또는 주립대 시스템 원서"],
    ["After submission", "원서 제출 후", "College applicant portal", "대학별 지원자 포털에서 서류 도착 확인"],
  ];
  const topics = canada ? [
    [w("Required courses", "전공별 필수 과목"), w("Check the exact campus and program. Engineering may require calculus, chemistry and physics; an arts program can have a different set of prerequisites.", "캠퍼스와 전공을 지정해 요건을 확인하세요. 예를 들어 공학은 미적분·화학·물리를 요구할 수 있고, 인문학은 다른 과목 조합을 인정할 수 있습니다.")],
    [w("Admission average", "입학 평균 산출"), w("Many programs use six Grade 12 U/M courses for Ontario applicants, including prerequisites. Check which courses must count before estimating your average.", "온타리오 고교생의 경우 여러 전공이 12학년 U/M 과목 6개의 성적을 봅니다. 필수 과목을 포함해야 하므로 단순히 점수가 가장 높은 여섯 과목만 고르면 실제 심사 평균과 달라질 수 있습니다.")],
    [w("Supplementary applications", "추가 지원서"), w("Some programs request a profile, interview or portfolio. Find its instructions and deadline separately from the main application.", "일부 전공은 활동 프로필, 인터뷰 또는 포트폴리오를 요구합니다. 원서 마감일과 별도로 전공별 제출 방법과 기한을 기록하세요.")],
  ] : [
    [w("Academic record", "성적과 수강 이력"), w("Review required high school subjects and how each college accepts an Ontario transcript. Ask your counsellor which school documents they will send.", "대학별 고교 필수 과목과 온타리오 성적표 제출 방식을 확인하세요. 학교 카운슬러와 성적표·학교 보고서 중 누가 무엇을 보낼지도 정해 두세요.")],
    [w("Activities and writing", "활동과 에세이"), w("Use specific examples from work, family responsibilities or school activities. Check each college for additional essays and teacher recommendations.", "학교 활동뿐 아니라 아르바이트나 가족을 돌본 경험도 담을 수 있습니다. 맡은 역할과 구체적인 사례를 정리하고 대학별 추가 에세이와 추천서 요건을 확인하세요.")],
    [w("Testing policy", "시험 점수 제출"), w("Check the SAT or ACT policy for your entry year at each college. English proficiency is a separate requirement and may depend on your schooling.", "지원 연도에 SAT·ACT 점수가 필수인지 선택인지 각 대학에서 확인하세요. 영어 능력 증빙은 별도 요건이며, 재학 기간이나 수업 언어에 따라 달라질 수 있습니다.")],
  ];
  const stages = [
    [w("Grade 11", "11학년"), canada ? w("Map prerequisites to next year’s timetable.", "희망 전공의 필수 과목을 12학년 시간표에 반영하세요.") : w("Compare colleges, courses and testing policies.", "관심 대학의 권장 과목과 시험 정책을 비교하세요.")],
    [w("Before applying", "원서 준비"), canada ? w("List program codes, portals and separate supplement deadlines.", "전공 코드와 지원 경로, 추가 서류 기한을 정리하세요.") : w("Choose a deadline plan and request recommendations early.", "지원 전형과 마감일을 정하고 추천서를 미리 요청하세요.")],
    [w("After applying", "제출 이후"), canada ? w("Monitor portals and read the grade conditions on each offer.", "포털을 확인하고 오퍼에 명시된 최종 성적 조건을 읽으세요.") : w("Track missing documents and compare offers and total costs.", "누락 서류를 확인하고 합격 후에는 대학별 실제 부담 비용을 비교하세요.")],
  ];
  return `<article class="admissions-overview" data-original-language lang="${getLanguage()}">
    <div class="ov-lead"><header class="ov-intro"><p class="ov-label">${w("UNDERGRADUATE ADMISSIONS", "학부 신입학 안내")}</p><h1>${title}</h1><p>${introduction}</p><a class="ov-action" href="#universities">${w("Explore universities", "대학별 입시 정보 보기")} →</a></header>
    <aside class="ov-routes"><h2>${w("Where to apply", "어디에서 지원하나요?")}</h2><dl>${routes.map(([en,ko,detail,translation]) => `<div><dt>${w(en,ko)}</dt><dd>${w(detail,translation)}</dd></div>`).join("")}</dl></aside></div>
    <section class="ov-section"><h2>${w("What goes into your application", "대학이 살펴보는 항목")}</h2><div class="ov-columns">${topics.map(([label,body]) => `<section><h3>${label}</h3><p>${body}</p></section>`).join("")}</div></section>
    <section class="ov-section"><div class="ov-section-head"><h2>${w("Application timeline", "입시 준비 순서")}</h2><a href="#timeline">${w("Open planner", "내 준비 일정 열기")} →</a></div><ol class="ov-stages">${stages.map(([label,body]) => `<li><strong>${label}</strong><p>${body}</p></li>`).join("")}</ol></section>
    <p class="ov-source">${w("Official guide", "공식 지원 안내")} · <a href="${canada ? "https://www.ouac.on.ca/guide/undergrad-guide/" : "https://www.commonapp.org/apply/first-year-students/"}" target="_blank" rel="noopener noreferrer">${canada ? "OUAC" : "Common App"} ↗</a></p></article>`;
}
