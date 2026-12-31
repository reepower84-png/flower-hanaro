/** 상품 데이터. 모든 지점 공통입니다.
 *  동양란과 서양란은 '동·서양란' 한 카테고리로 묶어 총 6개 카테고리입니다. */

export type Item = { name: string; price: number; folder: string };
export type Category = { key: string; name: string; desc: string; items: Item[] };

export const CATEGORIES: Category[] = [
  {
    key: "축하화환",
    name: "축하화환",
    desc: "개업·결혼·취임 등 축하 자리에",
    items: [
      { name: "축하3단화환", price: 59000, folder: "축하화환" },
      { name: "축하3단고급화환", price: 79000, folder: "축하화환" },
      { name: "축하3단특대화환", price: 99000, folder: "축하화환" },
      { name: "축하3단특특대화환", price: 119000, folder: "축하화환" },
      { name: "축하4단화환", price: 139000, folder: "축하화환" },
      { name: "축하쌀화환10kg", price: 159000, folder: "축하화환" },
    ],
  },
  {
    key: "근조화환",
    name: "근조화환",
    desc: "정중한 마음을 담은 조화",
    items: [
      { name: "근조3단화환", price: 59000, folder: "근조화환" },
      { name: "근조3단고급화환", price: 79000, folder: "근조화환" },
      { name: "근조3단특대화환", price: 99000, folder: "근조화환" },
      { name: "근조3단특특대화환", price: 119000, folder: "근조화환" },
      { name: "근조4단화환", price: 139000, folder: "근조화환" },
      { name: "근조쌀화환10kg", price: 159000, folder: "근조화환" },
    ],
  },
  {
    key: "꽃다발",
    name: "꽃다발",
    desc: "기념일·고백·생일 선물",
    items: [
      { name: "가든스윗피", price: 59000, folder: "꽃다발" },
      { name: "베이비파우더", price: 65000, folder: "꽃다발" },
      { name: "비비드블로섬", price: 65000, folder: "꽃다발" },
      { name: "온리유", price: 50000, folder: "꽃다발" },
      { name: "키스더레인", price: 56000, folder: "꽃다발" },
      { name: "프레그런스", price: 55000, folder: "꽃다발" },
    ],
  },
  {
    key: "꽃바구니",
    name: "꽃바구니",
    desc: "병문안·감사 인사",
    items: [
      { name: "감사와 존경 카네이션 바구니", price: 60000, folder: "꽃바구니" },
      { name: "돌체볼르 러브", price: 76000, folder: "꽃바구니" },
      { name: "비너스", price: 75000, folder: "꽃바구니" },
      { name: "파스텔 스노우", price: 66000, folder: "꽃바구니" },
      { name: "폴린러브", price: 75000, folder: "꽃바구니" },
      { name: "햇살 한가득", price: 65000, folder: "꽃바구니" },
    ],
  },
  {
    key: "관엽화분",
    name: "관엽화분",
    desc: "개업·이전·승진 축하",
    items: [
      { name: "고무나무", price: 65000, folder: "관엽화분" },
      { name: "극락조", price: 99000, folder: "관엽화분" },
      { name: "녹보수", price: 120000, folder: "관엽화분" },
      { name: "떡갈나무", price: 99000, folder: "관엽화분" },
      { name: "산세베리아", price: 80000, folder: "관엽화분" },
      { name: "안스리움", price: 63000, folder: "관엽화분" },
    ],
  },
  {
    key: "동서양란",
    name: "동·서양란",
    desc: "격식 있는 비즈니스·축하 선물",
    items: [
      { name: "금기", price: 99000, folder: "동양란" },
      { name: "대국 청자", price: 130000, folder: "동양란" },
      { name: "산천보세", price: 50000, folder: "동양란" },
      { name: "산천조", price: 80000, folder: "동양란" },
      { name: "철골소심", price: 50000, folder: "동양란" },
      { name: "황룡금", price: 110000, folder: "동양란" },
      { name: "만천홍", price: 60000, folder: "서양란" },
      { name: "무늬 호접란", price: 60000, folder: "서양란" },
      { name: "살구향", price: 100000, folder: "서양란" },
      { name: "심비디움", price: 130000, folder: "서양란" },
      { name: "연핑크 호접란", price: 60000, folder: "서양란" },
      { name: "핑크 호접란", price: 120000, folder: "서양란" },
    ],
  },
];

export const FEATURES = [
  { t: "당일 배송", d: "오전 주문 시 당일, 오후 주문도 빠르게 배송" },
  { t: "전국 가능", d: "도서·산간 일부 제외, 전국 어디든 OK" },
  { t: "전문 디자인", d: "현지 플로리스트가 직접 제작·배송" },
];

export const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;

/** 받는 자리 → 어울리는 카테고리(key)와 리본 문구 */
export type Occasion = { key: string; label: string; cats: string[]; ribbons: string[]; mourning?: boolean };

export const OCCASIONS: Occasion[] = [
  { key: "open", label: "개업·이전", cats: ["축하화환", "관엽화분", "동서양란"], ribbons: ["祝 開業", "祝 移轉", "개업을 축하합니다", "번창을 기원합니다"] },
  { key: "wedding", label: "결혼식", cats: ["축하화환"], ribbons: ["祝 結婚", "祝 華婚", "결혼을 축하합니다", "두 분의 앞날을 축복합니다"] },
  { key: "funeral", label: "장례식", cats: ["근조화환"], ribbons: ["謹弔", "삼가 故人의 冥福을 빕니다", "깊은 애도를 표합니다"], mourning: true },
  { key: "promotion", label: "승진·취임", cats: ["동서양란", "관엽화분", "축하화환"], ribbons: ["祝 昇進", "祝 就任", "祝 榮轉", "승진을 축하합니다"] },
  { key: "birthday", label: "생일·기념일", cats: ["꽃다발", "꽃바구니"], ribbons: ["생일을 축하합니다", "사랑합니다", "늘 고맙습니다"] },
  { key: "thanks", label: "병문안·감사", cats: ["꽃바구니", "꽃다발"], ribbons: ["빠른 쾌유를 빕니다", "감사합니다", "존경합니다"] },
];

export const BUDGETS = [
  { key: "any", label: "상관없어요", min: 0, max: Infinity },
  { key: "low", label: "6만원 이하", min: 0, max: 60000 },
  { key: "mid", label: "6만~10만원", min: 60001, max: 100000 },
  { key: "high", label: "10만원 이상", min: 100000, max: Infinity },
] as const;
