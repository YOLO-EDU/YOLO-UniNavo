export type Bilingual = readonly [string, string];
export interface CanadianSchool {
  id: string;
  name: string;
  city: string;
  province: string;
  focus: Bilingual;
  admission: Bilingual;
  example: Bilingual;
  intake: "ouac" | "direct" | "bc" | "alberta" | "member";
  sources: readonly [string, string];
}

export const ouac = "https://www.ouac.on.ca/guide/undergrad-dates/";
export const ouinfo = "https://ouinfo.ca/programs-by-university/";

export const canadianSchools: readonly CanadianSchool[] = [
  {
    id: "toronto",
    name: "University of Toronto",
    city: "Toronto / Mississauga",
    province: "ON",
    intake: "ouac",
    focus: [
      "Engineering, Computer Science and Rotman Commerce",
      "공학, 컴퓨터과학, 로트먼 커머스",
    ],
    admission: [
      "Ontario applicants generally present the OSSD and six Grade 12 U/M courses, including English and the prerequisites for the selected campus and admission category.",
      "온타리오 지원자는 일반적으로 OSSD와 12학년 U/M 6과목을 준비합니다. 영어와 캠퍼스·지원 분야별 필수 과목을 포함해야 합니다.",
    ],
    example: [
      "Rotman Commerce requires ENG4U, MCV4U and a supplemental application. Check the admission category for your campus before choosing courses.",
      "로트먼 커머스는 ENG4U, MCV4U 및 추가 지원서를 요구합니다. 과목을 선택하기 전에 지원 캠퍼스의 입학 분야를 확인하세요.",
    ],
    sources: [
      "https://future.utoronto.ca/requirements-canadian-high-schools",
      "https://rotmancommerce.utoronto.ca/future-students/ontario-applicants/",
    ],
  },
  {
    id: "mcgill",
    name: "McGill University",
    city: "Montréal",
    province: "QC",
    intake: "direct",
    focus: ["Life sciences, engineering and music", "생명과학, 공학, 음악"],
    admission: [
      "McGill evaluates a Top 6 of eligible Ontario 4U/4M courses, including program prerequisites. Ontario applicants studying in Canada normally self-report grades in the applicant portal.",
      "지원 전공의 필수 과목을 포함해 인정되는 온타리오 4U/4M 과목 6개의 성적을 평가합니다. 캐나다 내 온타리오 교육과정 지원자는 일반적으로 포털에서 성적을 직접 보고합니다.",
    ],
    example: [
      "Use the Ontario admissions page for last year's cutoffs by faculty and its separate dates for grade self-reporting, scholarships and music.",
      "온타리오 지원 안내에서 학부별 전년도 커트라인과 성적 직접 보고, 장학금, 음악 전공의 별도 마감일을 확인하세요.",
    ],
    sources: [
      "https://www.mcgill.ca/undergraduate-admissions/apply/requirements/ontario",
      "https://www.mcgill.ca/undergraduate-admissions/programs",
    ],
  },
  {
    id: "ubc",
    name: "University of British Columbia",
    city: "Vancouver / Kelowna",
    province: "BC",
    intake: "bc",
    focus: [
      "Applied Science, Sauder Commerce and Forestry",
      "응용과학·공학, 사우더 경영, 산림학",
    ],
    admission: [
      "Choose your province, degree and campus in UBC’s requirements selector. UBC reviews relevant Grade 11 and 12 academic courses and typically requires a Personal Profile from high school applicants.",
      "UBC 입학 요건에서 주, 학위, 캠퍼스를 선택하세요. 관련 11·12학년 학업 과목을 살펴보고 고교 지원자 대부분에게 Personal Profile을 요구합니다.",
    ],
    example: [
      "Build a Personal Profile around specific experiences and what you learned. Some programs use separate supplemental requirements.",
      "구체적인 경험과 배운 점을 중심으로 Personal Profile을 작성하세요. 전공에 따라 별도 추가 요건이 있습니다.",
    ],
    sources: [
      "https://you.ubc.ca/applying-ubc/requirements/canadian-high-schools/",
      "https://you.ubc.ca/applying-ubc/how-to-apply/personal-profile/",
    ],
  },
  {
    id: "mcmaster",
    name: "McMaster University",
    city: "Hamilton",
    province: "ON",
    intake: "ouac",
    focus: [
      "Honours Health Sciences, Life Sciences and Engineering",
      "보건과학, 생명과학, 공학",
    ],
    admission: [
      "Check the prerequisites and grade guidance for the specific entry program. Health Sciences and Life Sciences have distinct applications and requirements.",
      "지원할 과정별 필수 과목과 성적 안내를 확인하세요. Health Sciences와 Life Sciences는 지원 과정과 요건이 다릅니다.",
    ],
    example: [
      "Honours Health Sciences requires a supplementary application. Use its published academic threshold as an eligibility floor.",
      "Honours Health Sciences는 추가 지원서를 요구합니다. 공개된 성적 기준은 지원 자격을 판단하는 최소 기준입니다.",
    ],
    sources: [
      "https://future.mcmaster.ca/apply/requirements/",
      "https://hhsp.healthsci.mcmaster.ca/",
    ],
  },
  {
    id: "alberta",
    name: "University of Alberta",
    city: "Edmonton",
    province: "AB",
    intake: "alberta",
    focus: ["Engineering and Computing Science", "공학과 컴퓨터과학"],
    admission: [
      "Admission is competitive and uses a set of required senior high school subjects. Look up Ontario equivalents for your chosen degree.",
      "전공별로 지정된 고교 상급 과목 성적을 바탕으로 경쟁 선발합니다. 목표 학위에 해당하는 온타리오 과목을 확인하세요.",
    ],
    example: [
      "Engineering evaluates five areas: English, mathematics, calculus, chemistry and physics. Use the official equivalency table when matching course codes.",
      "공학은 영어, 수학, 미적분, 화학, 물리 5개 영역을 평가합니다. 과목 코드는 공식 동등 과목표에서 확인하세요.",
    ],
    sources: [
      "https://www.ualberta.ca/en/undergraduate-programs/bachelor-of-science-with-major-computing-science.html",
      "https://www.ualberta.ca/en/engineering/programs/undergraduate/admissions/index.html",
    ],
  },
  {
    id: "udem",
    name: "Université de Montréal",
    city: "Montréal",
    province: "QC",
    intake: "direct",
    focus: [
      "French-language study, health sciences and Québec civil law",
      "프랑스어 수업, 보건과학, 퀘벡 민법",
    ],
    admission: [
      "Applicants from outside Québec should use UdeM’s dedicated pathway page. Depending on prior studies and program, preparatory study or a completed year of university may be needed.",
      "퀘벡 외 지역 지원자 전용 안내를 확인하세요. 이전 학업과 지원 전공에 따라 예비과정 또는 대학 1년 이수가 필요할 수 있습니다.",
    ],
    example: [
      "Check program-specific prerequisites and the proof of French proficiency required for your admission category.",
      "전공별 필수 과목과 지원자 유형에 필요한 프랑스어 능력 증빙을 확인하세요.",
    ],
    sources: [
      "https://admission.umontreal.ca/admission/vous-etes/etudiant-au-canada-hors-quebec/",
      "https://admission.umontreal.ca/admission/preparation-de-la-demande/verifier-les-conditions-dadmissibilite/",
    ],
  },
  {
    id: "waterloo",
    name: "University of Waterloo",
    city: "Waterloo",
    province: "ON",
    intake: "ouac",
    focus: [
      "Co-op, engineering, computer science and mathematics",
      "코업, 공학, 컴퓨터과학, 수학",
    ],
    admission: [
      "Admission averages and required Grade 12 courses vary by program. Check how the program uses supplementary forms and, for engineering, interviews.",
      "전공별로 입학 평균과 12학년 필수 과목이 다릅니다. 추가 서류와 공학 인터뷰 요건을 확인하세요.",
    ],
    example: [
      "Engineering generally requires ENG4U, MHF4U, MCV4U, SCH4U and SPH4U. Waterloo publishes separate application and document deadlines.",
      "공학은 일반적으로 ENG4U, MHF4U, MCV4U, SCH4U, SPH4U를 요구합니다. 원서와 서류 마감이 따로 공개됩니다.",
    ],
    sources: [
      "https://uwaterloo.ca/engineering/future-students/applying/admission-requirements",
      "https://uwaterloo.ca/future-students/admissions/deadlines",
    ],
  },
  {
    id: "calgary",
    name: "University of Calgary",
    city: "Calgary",
    province: "AB",
    intake: "alberta",
    focus: ["Schulich Engineering and Kinesiology", "슐릭 공학과 운동학"],
    admission: [
      "Select the program and province in the requirements finder to see subject equivalents. Admission is competitive and uses program-specific required courses.",
      "입학 요건 검색에서 전공과 주를 선택해 동등 과목을 확인하세요. 전공별 필수 과목으로 경쟁 선발합니다.",
    ],
    example: [
      "Kinesiology offers BA and BSc routes. Compare their courses with the Schulich Engineering science and mathematics requirements if you are considering both areas.",
      "운동학에는 BA와 BSc 과정이 있습니다. 공학도 고려한다면 슐릭 공학의 과학·수학 필수 과목과 비교하세요.",
    ],
    sources: [
      "https://www.ucalgary.ca/future-students/undergraduate/admissions/requirements",
      "https://kinesiology.ucalgary.ca/future-students/undergraduates",
    ],
  },
  {
    id: "ottawa",
    name: "University of Ottawa",
    city: "Ottawa",
    province: "ON",
    intake: "ouac",
    focus: [
      "Bilingual study, public affairs and co-op",
      "영·불 이중언어 학업, 공공정책, 코업",
    ],
    admission: [
      "Check your program’s Ontario prerequisites, language of instruction and application deadline. Deadlines vary by program, language and applicant category.",
      "목표 전공의 온타리오 필수 과목, 수업 언어, 지원 마감일을 확인하세요. 마감일은 전공, 언어, 지원자 유형에 따라 다릅니다.",
    ],
    example: [
      "If you want French Immersion or co-op, confirm that the option is available for your degree and check its separate eligibility rules.",
      "프랑스어 몰입 과정이나 코업을 원한다면 해당 학위에서 선택 가능한지와 별도 자격 요건을 확인하세요.",
    ],
    sources: [
      "https://www.uottawa.ca/study/undergraduate-studies/application-deadlines",
      "https://www.uottawa.ca/study/immersion/french/become-french-immersion-student",
    ],
  },
  {
    id: "western",
    name: "Western University",
    city: "London",
    province: "ON",
    intake: "ouac",
    focus: [
      "Ivey HBA, Medical Sciences and Engineering",
      "아이비 HBA, 의생명과학, 공학",
    ],
    admission: [
      "Apply to a first-year Western program and verify its prerequisites and admission average. Ivey Advanced Entry Opportunity has a separate application.",
      "웨스턴의 1학년 과정에 지원하고 해당 과정의 필수 과목과 입학 성적 기준을 확인하세요. Ivey AEO는 별도로 지원합니다.",
    ],
    example: [
      "Ivey AEO is conditional status for later HBA entry. Ivey looks for strong Grade 12 results, leadership and a university-bound mathematics course.",
      "Ivey AEO는 추후 HBA 진학을 위한 조건부 자격입니다. Ivey는 우수한 12학년 성적, 리더십, 대학 준비 수학 과목을 봅니다.",
    ],
    sources: [
      "https://www.ouac.on.ca/guide/undergrad-western/",
      "https://www.ivey.uwo.ca/hba/admissions/secondary-school-students/",
    ],
  },
  {
    id: "queens",
    name: "Queen’s University",
    city: "Kingston",
    province: "ON",
    intake: "ouac",
    focus: [
      "Smith Commerce, Engineering and Health Sciences",
      "스미스 커머스, 공학, 보건과학",
    ],
    admission: [
      "Check the requirements for the specific degree, then use the applicant checklist for supporting items and their deadlines.",
      "지원 학위의 요건을 확인하고 지원자 체크리스트에서 추가 서류와 마감일을 확인하세요.",
    ],
    example: [
      "Smith Commerce requires a separate supplementary application. Check the current format, prerequisites and deadline on its admission page.",
      "스미스 커머스는 별도 추가 지원서를 요구합니다. 현재 제출 방식, 필수 과목, 마감을 입학 안내에서 확인하세요.",
    ],
    sources: [
      "https://www.queensu.ca/admission/applying/dates-deadlines",
      "https://smith.queensu.ca/bcom/program-details/admission.php",
    ],
  },
  {
    id: "guelph",
    name: "University of Guelph",
    city: "Guelph",
    province: "ON",
    intake: "ouac",
    focus: [
      "Animal Biology, agriculture and food science",
      "동물생물학, 농업, 식품과학",
    ],
    admission: [
      "Guelph publishes Ontario prerequisites separately for each degree or major. Check the co-op option and its availability when selecting a program.",
      "궬프는 학위·전공별로 온타리오 필수 과목을 공개합니다. 과정 선택 시 코업 유무도 확인하세요.",
    ],
    example: [
      "Animal Biology asks for two of Grade 12 U biology, chemistry and physics, and recommends all three. Read the program page for the full course list.",
      "동물생물학은 12학년 U 생물·화학·물리 중 2과목을 요구하고 3과목 모두를 권장합니다. 전체 필수 과목은 전공 페이지에서 확인하세요.",
    ],
    sources: [
      "https://www.uoguelph.ca/programs/undergraduate/requirements/high-school/ontario/animal-biology",
      "https://www.uoguelph.ca/admission/undergraduate/apply/conditions",
    ],
  },
  {
    id: "york",
    name: "York University",
    city: "Toronto",
    province: "ON",
    intake: "ouac",
    focus: [
      "Schulich Business, Lassonde Engineering and film",
      "슐릭 경영, 라손드 공학, 영화",
    ],
    admission: [
      "Ontario admission requirements depend on the program. Check the OSSD, Grade 12 U/M prerequisites and any program-specific non-academic requirements.",
      "온타리오 입학 요건은 전공마다 다릅니다. OSSD, 12학년 U/M 필수 과목과 전공별 비교과 요건을 확인하세요.",
    ],
    example: [
      "Schulich BBA requires a supplementary application through Schulich. For film and other creative programs, check the program’s current selection process.",
      "슐릭 BBA는 슐릭을 통한 추가 지원서를 요구합니다. 영화 등 창작 전공은 해당 과정의 최신 선발 방식을 확인하세요.",
    ],
    sources: [
      "https://futurestudents.yorku.ca/your-application/how-apply/high-school-student-ontario",
      "https://schulich.yorku.ca/admissions/how-to-apply-undergrad/",
    ],
  },
  {
    id: "uq",
    name: "Université du Québec",
    city: "Québec network",
    province: "QC",
    intake: "member",
    focus: [
      "A Québec university network with programs in arts, engineering and more",
      "예술·공학 등 다양한 학과를 운영하는 퀘벡 대학 네트워크",
    ],
    admission: [
      "Choose the member institution and program first, then apply to that institution. Eligibility, prerequisites and language rules are set locally.",
      "먼저 소속 대학과 전공을 고른 뒤 해당 대학에 지원하세요. 지원 자격, 필수 과목, 언어 기준은 대학별로 정합니다.",
    ],
    example: [
      "UQAM and ÉTS are examples of members. Check the member’s Ontario credential policy before assuming high-school direct entry.",
      "소속 대학에는 UQAM과 ÉTS 등이 있습니다. 고교 졸업 직후 지원할 수 있는지는 소속 대학의 온타리오 학력 인정 기준을 확인하세요.",
    ],
    sources: [
      "https://reseau.uquebec.ca/fr/etudes/admission",
      "https://reseau.uquebec.ca/fr/a-propos/presentation-generale/50-ans-de-luniversite-du-quebec/chroniques-sur-le-50e-anniversaire-de-luq/2018-le-reseau-de-luniversite-du-quebec-celebre-ses-50-ans",
    ],
  },
  {
    id: "carleton",
    name: "Carleton University",
    city: "Ottawa",
    province: "ON",
    intake: "ouac",
    focus: [
      "Journalism, public affairs and engineering",
      "저널리즘, 공공정책, 공학",
    ],
    admission: [
      "Carleton publishes prerequisites and minimums by program. An eligibility minimum can be below a competitive cutoff.",
      "칼턴은 전공별 필수 과목과 최소 기준을 공개합니다. 지원 자격 최저 성적보다 실제 선발선이 높을 수 있습니다.",
    ],
    example: [
      "Journalism and Humanities is a distinct degree option. Programs such as Architecture can have portfolio requirements, so review the program calendar.",
      "Journalism and Humanities는 별도 학위 과정입니다. 건축 등은 포트폴리오가 필요할 수 있으니 학사 안내를 확인하세요.",
    ],
    sources: [
      "https://calendar.carleton.ca/undergrad/regulations/admissions/programs/",
      "https://admissions.carleton.ca/programs/journalism-humanities/",
    ],
  },
  {
    id: "tmu",
    name: "Toronto Metropolitan University",
    city: "Toronto",
    province: "ON",
    intake: "ouac",
    focus: [
      "TMU Media Production, Ted Rogers business and engineering",
      "TMU 미디어 제작, 테드 로저스 경영, 공학",
    ],
    admission: [
      "TMU lists OSSD and six Grade 12 U/M courses with a 70% overall minimum for Ontario applicants. Programs can require higher grades and specific subjects.",
      "TMU의 온타리오 공통 기준은 OSSD와 12학년 U/M 6과목, 평균 최소 70%입니다. 전공별로 더 높은 성적과 특정 과목이 필요할 수 있습니다.",
    ],
    example: [
      "Media Production is listed as Grades-Only. TMU also offers Grades-Plus programs where portfolios, auditions or other materials may be required.",
      "Media Production은 성적 중심(Grades-Only)으로 분류됩니다. TMU의 Grades-Plus 과정은 포트폴리오, 오디션 등이 추가될 수 있습니다.",
    ],
    sources: [
      "https://www.torontomu.ca/admissions/undergraduate/requirements/ontario/",
      "https://www.torontomu.ca/programs/undergraduate/media-production/",
    ],
  },
  {
    id: "laurier",
    name: "Wilfrid Laurier University",
    city: "Waterloo / Brantford",
    province: "ON",
    intake: "ouac",
    focus: [
      "Lazaridis BBA, business co-op and business double degrees",
      "라자리디스 BBA, 경영 코업, 경영 복수 학위",
    ],
    admission: [
      "Use Laurier’s requirements by curriculum and program. Check whether your choice is the regular BBA or a double degree, since prerequisites differ.",
      "교육과정 및 전공별 입학 요건을 확인하세요. 일반 BBA와 복수 학위의 필수 과목은 다를 수 있습니다.",
    ],
    example: [
      "For business co-op, review the separate entry process and deadlines alongside degree admission.",
      "경영 코업에 관심이 있다면 학위 지원과 함께 별도 코업 선발 절차와 마감을 확인하세요.",
    ],
    sources: [
      "https://wlu.ca/future-students/undergraduate/admissions/requirements/index.html",
      "https://www.wlu.ca/programs/business-and-economics/undergraduate/business-administration-bba/index.html",
    ],
  },
];

export const canadianTasks = [
  [
    "courses",
    ["Choose Grade 12 prerequisites", "12학년 필수 과목 선택"],
    ["Grade 11 · Course selection", "11학년 · 수강 신청"],
  ],
  [
    "shortlist",
    [
      "Save programs and check campus, tuition and co-op",
      "희망 전공과 캠퍼스·학비·코업 확인",
    ],
    ["Grade 11 · Spring and summer", "11학년 · 봄·여름"],
  ],
  [
    "dates",
    [
      "Record official application and document deadlines",
      "공식 원서·서류 마감일 기록",
    ],
    ["Grade 12 · Early fall", "12학년 · 초가을"],
  ],
  [
    "apply",
    [
      "Submit applications and activate applicant portals",
      "원서 제출 및 대학 포털 활성화",
    ],
    ["Grade 12 · Fall and winter", "12학년 · 가을·겨울"],
  ],
  [
    "supplements",
    [
      "Submit forms, profiles, interviews or portfolios",
      "추가 지원서·프로필·인터뷰·포트폴리오 제출",
    ],
    ["Grade 12 · Winter", "12학년 · 겨울"],
  ],
  [
    "transcript",
    [
      "Check transcript delivery and self-reported grades",
      "성적표 전달 및 성적 직접 보고 확인",
    ],
    ["Grade 12 · Winter and spring", "12학년 · 겨울·봄"],
  ],
  [
    "offers",
    [
      "Compare offers, aid, housing and conditions",
      "합격 조건·장학금·기숙사 비교",
    ],
    ["Grade 12 · Spring", "12학년 · 봄"],
  ],
  [
    "accept",
    [
      "Accept an offer and meet final conditions",
      "오퍼 수락 및 최종 조건 충족",
    ],
    ["Grade 12 · Spring and summer", "12학년 · 봄·여름"],
  ],
] as const;
