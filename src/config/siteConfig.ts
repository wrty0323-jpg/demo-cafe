/**
 * 매장별 편집은 이 파일에서 합니다. 사진 경로는 public 폴더를 기준으로 씁니다.
 * REPLACE_ME와 샘플 전화번호는 데모 안내를 엽니다. 실값을 넣으면 즉시 직접 연결됩니다.
 */
export interface MenuSection {
  eyebrow: string;
  title: string;
  all: string;
  filterLabel: string;
  currencySuffix: string;
  emptyMessage: string;
  items: readonly {
    id: string;
    category: string;
    label: string;
    name: string;
    description: string;
    price: number | string; // 예: 6000 또는 "상담 후 안내"
    image: string;
    alt: string;
  }[];
}

const brand = { name: "여백 커피", latinName: "YEOBAEK COFFEE", icon: "bean" } as const;
const contact = {
  phone: "02-0000-0000",
  kakaoOpenChatUrl: "https://open.kakao.com/o/REPLACE_ME",
  instagramUrl: "https://www.instagram.com/REPLACE_ME/",
  address: "서울 성동구 연무장길 24, 1층",
  transit: "성수역 4번 출구에서 걸어서 6분",
  hours: "매일 10:00–20:00",
  lastOrder: "마지막 주문 19:30",
};

const locale = "ko-KR";
const coffee = "커피";
const bakery = "구움과자";
const menuTitle = "시그니처 메뉴";
const faqTitle = "자주 묻는 질문";
const visitTitle = "오시는 길";
const bookingLabel = "예약 문의";

export const siteConfig = {
  locale,
  lang: "ko",
  brand,
  meta: {
    title: `${brand.name} | 성수동 스페셜티 카페`,
    description: "성수동 골목에서 직접 볶은 스페셜티 커피와 갓 구운 피낭시에를 만납니다. 메뉴와 영업시간을 확인하고 방문을 예약하세요.",
  },
  // 이 값들이 CSS 변수와 브라우저 테마 색상에 그대로 반영됩니다.
  theme: {
    "--canvas": "#fbf9f4",
    "--paper": "#fffdf8",
    "--wash": "#f2eee5",
    "--ink": "#292b25",
    "--muted": "#626459",
    "--line": "#dcd8cc",
    "--primary": "#354737",
    "--primary-hover": "#253728",
    "--accent": "#985237",
    "--accent-light": "#e5ad88",
    "--light": "#fffaf0",
    "--shade": "#13150f",
    "--kakao": "#fee500",
    "--on-kakao": "#271f12",
  },
  navigation: {
    label: "주요 메뉴",
    skip: "본문 바로가기",
    toggle: "메뉴 열기",
    close: "메뉴 닫기",
    home: `${brand.name} 처음으로`,
    booking: bookingLabel,
    links: [
      { href: "#about", label: "카페 소개" },
      { href: "#menu", label: "메뉴" },
      { href: "#reviews", label: "방문 후기" },
      { href: "#faq", label: "FAQ" },
      { href: "#visit", label: visitTitle },
    ],
  },
  hero: {
    eyebrow: "SEONGSU SPECIALTY COFFEE",
    title: ["커피 한 잔,", "머무는 여백."],
    description: "성수의 작은 골목에서 직접 볶고, 천천히 내립니다.\n당신의 하루에 향긋한 여백이 생기도록.",
    image: "/images/hand-brew.webp",
    mobileImage: "/images/hand-brew-mobile.webp",
    imageAlt: "황동 주전자로 도자기 드리퍼에 물을 붓는 바리스타의 손",
    primary: { href: "#menu", label: "메뉴 둘러보기" },
    secondary: { href: "#visit", label: visitTitle },
    location: "서울 · 성수동",
  },
  features: {
    title: "카페 소개",
    items: [
      { icon: "bean", title: "직접 볶는 원두", description: "작은 배치로 살리는 산지의 개성" },
      { icon: "croissant", title: "매일 굽는 구움과자", description: "아침마다 오븐에서 꺼내는 한 접시" },
      { icon: "armchair", title: "볕이 머무는 자리", description: "혼자 와도 편안한 골목 안 작은 바" },
    ],
  },
  menu: {
    eyebrow: "ON THE MENU",
    title: menuTitle,
    all: "전체",
    filterLabel: "메뉴 종류",
    currencySuffix: "원",
    emptyMessage: "새 메뉴를 준비하고 있습니다.",
    items: [
      { id: "flat-white", category: coffee, label: "HOUSE SIGNATURE", name: "여백 플랫화이트",
        description: "고소한 하우스 블렌드에 고운 우유 거품을 얇게 올렸습니다.",
        price: 6000, image: "/images/flat-white.webp", alt: "갈색 도자기 잔에 담은 로제타 라테 아트 플랫화이트" },
      { id: "filter", category: coffee, label: "HAND BREW", name: "계절의 필터 커피",
        description: "그날의 싱글 오리진을 한 잔씩 내려 맑은 단맛을 담습니다.",
        price: 7500, image: "/images/filter-coffee.webp", alt: "햇살을 받은 유리잔과 서버에 담긴 필터 커피" },
      { id: "financier", category: bakery, label: "FROM THE OVEN", name: "브라운 버터 피낭시에",
        description: "태운 버터와 아몬드의 풍미에 가장자리의 바삭함을 더했습니다.",
        price: 3500, image: "/images/financier.webp", alt: "리넨 위 접시에 놓인 노릇한 버터 피낭시에 두 개" },
    ],
  } satisfies MenuSection,
  reviews: {
    eyebrow: "GUEST NOTES",
    title: "머물다 간 이야기",
    items: [
      { author: "서윤", occasion: "주말 오후 방문", text: "산미가 부드러운 걸 좋아한다고 했더니 딱 맞는 커피를 내려주셨어요. 잔이 식을수록 단맛이 또렷해졌어요." },
      { author: "민재", occasion: "평일 아침 방문", text: "창가에 앉아 따뜻한 피낭시에를 반으로 갈랐을 때 나는 버터 향이 기억나요. 다음엔 책 한 권 들고 갈게요." },
      { author: "하늘", occasion: "혼자 들른 오후", text: "바 자리에 앉으면 물 붓는 소리까지 들려요. 바쁜 성수에서 잠시 속도를 늦출 수 있는 곳이에요." },
    ],
  },
  faq: {
    eyebrow: "BEFORE YOU VISIT", title: faqTitle,
    items: [
      { question: "예약 없이 방문해도 되나요?", answer: "네. 편하게 들러 주세요. 네 분 이상 함께 방문하시거나 공간 대관을 원하시면 카카오톡으로 날짜와 인원을 알려 주세요." },
      { question: "디카페인이나 오트 밀크를 선택할 수 있나요?", answer: "에스프레소 음료는 디카페인 원두로, 우유가 들어가는 음료는 오트 밀크로 바꿀 수 있어요. 주문하실 때 말씀해 주세요." },
      { question: "원두와 구움과자도 포장할 수 있나요?", answer: "매장에서 내리는 원두는 홀빈 또는 원하시는 굵기로 갈아 드려요. 당일 구운 구움과자도 포장해 드립니다." },
      { question: "주차 공간이 있나요?", answer: "전용 주차 공간이 없어 대중교통 이용을 권해 드려요. 성수역에서 골목을 따라 천천히 걸어오시면 됩니다." },
    ],
  },
  contact: {
    ...contact,
    eyebrow: "VISIT US", title: visitTitle,
    image: "/images/studio.webp", imageAlt: `큰 창으로 햇볕이 드는 ${brand.name}의 원목 바와 창가 좌석`,
    addressLabel: "주소", hoursLabel: "영업시간", phoneLabel: "전화",
    mapLabel: "카카오맵에서 보기",
    mapUrl: `https://map.kakao.com/?q=${encodeURIComponent(contact.address)}`,
    booking: bookingLabel, mobileBooking: "카카오톡 상담 / 예약하기", instagramLabel: "인스타그램",
    channels: {
      kakao: contact.kakaoOpenChatUrl.includes("REPLACE_ME") ? null : contact.kakaoOpenChatUrl,
      instagram: contact.instagramUrl.includes("REPLACE_ME") ? null : contact.instagramUrl,
      phone: contact.phone === "02-0000-0000" ? null : `tel:${contact.phone.replace(/[^\d+]/g, "")}`,
    },
    demo: { title: "샘플 매장의 연락처입니다", message: "실제 매장 연락처를 등록하면 이 버튼으로 바로 연결됩니다.", close: "확인" },
  },
  footer: {
    copyright: `© ${brand.latinName}`,
    demoNote: "가상의 매장 정보와 방문 후기를 담은 샘플 페이지입니다.",
    top: "맨 위로",
  },
  notFound: { title: "페이지를 찾을 수 없어요", home: "첫 화면으로" },
} as const;

export type ContactChannel = keyof typeof siteConfig.contact.channels;
