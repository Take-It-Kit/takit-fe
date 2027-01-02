import recipeExImage from "@/assets/images/recipe-ex-image.png";
import type { Recipe, Task } from "@/types/manual";

export const taskDummyData: Task[] = [
  {
    id: 1,
    title: "마감 업무",
    path: "업무 가이드",
    time: "2026-12-31T23:59:00+09:00",
    category: "정리방법",
    unread: true,
    steps: [
      { id: 1, content: "머신 청소 및 포터필터 세척" },
      { id: 2, content: "남은 재료 냉장 보관" },
      { id: 3, content: "바닥 청소 후 쓰레기 배출" },
    ],
  },
  {
    id: 2,
    title: "오픈 업무",
    path: "업무 가이드",
    time: "2026-12-31T23:55:00+09:00",
    category: "정리방법",
    steps: [
      { id: 1, content: "쓰레기 봉투 치우기" },
      { id: 2, content: "제빙기 필터 세척 후 건조" },
      { id: 3, content: "재고 채우기" },
    ],
  },
  {
    id: 3,
    title: "포터필터 청소하는 법",
    path: "마감 업무 > 머신 관리",
    time: "2026-12-18T10:00:00+09:00",
    category: "청소",
    unread: true,
    steps: [
      { id: 1, content: "포터필터를 분리해 남은 원두 찌꺼기 털어내기" },
      { id: 2, content: "세정제를 푼 뜨거운 물에 20분 담가두기" },
      { id: 3, content: "솔로 문질러 닦은 뒤 흐르는 물에 헹구고 건조" },
    ],
  },
  {
    id: 4,
    title: "오픈 재고 채우기 및 재고 조사",
    path: "오픈 업무",
    time: "2026-12-01T09:00:00+09:00",
    category: "정리방법",
    steps: [
      { id: 1, content: "컵·빨대·홀더 수량 확인 후 채우기" },
      { id: 2, content: "우유·시럽 유통기한 확인" },
      { id: 3, content: "부족한 재고는 재고 탭에 기록" },
    ],
  },
  {
    id: 5,
    title: "화장실 청소",
    path: "미들 업무 > 수시 체크",
    time: "2026-01-01T12:00:00+09:00",
    category: "청소",
    steps: [
      { id: 1, content: "휴지·핸드타월 채우기" },
      { id: 2, content: "세면대와 거울 닦기" },
    ],
  },
  {
    id: 6,
    title: "연말 행사 준비",
    path: "미들 업무 > 행사",
    time: "2026-12-20T15:00:00+09:00",
    category: "행사",
    unread: true,
    steps: [
      { id: 1, content: "행사 안내 배너 설치" },
      { id: 2, content: "행사 메뉴 POS 등록 확인" },
    ],
  },
];

export const recipeDummyData: Recipe[] = [
  {
    id: 1,
    title: "밀크티 베이스",
    time: "2026-12-31T23:59:00+09:00",
    category: "베이스",
    thumbnailImage: recipeExImage,
    steps: [
      {
        id: 1,
        content: "냄비에 물 200ml를 끓인 뒤 홍차 잎 15g을 넣고 3분간 우려주세요.",
        images: [recipeExImage, recipeExImage],
      },
      { id: 2, content: "우유 500ml와 설탕 60g을 넣고 약불에서 5분간 저어주세요." },
      {
        id: 3,
        content:
          "체에 걸러 식힌 뒤 소분 용기에 담아 냉장 보관해주세요. @[시그니처 라떼](6)를 만들 때 40g씩 사용해요.",
        images: [recipeExImage, recipeExImage, recipeExImage],
      },
    ],
  },
  {
    id: 2,
    title: "막걸리 칵테일",
    time: "2026-12-31T23:55:00+09:00",
    category: "칵테일",
    steps: [
      { id: 1, content: "잔에 얼음을 가득 채워주세요." },
      { id: 2, content: "막걸리 150ml와 @[레몬 청](4) 30g을 넣고 가볍게 저어주세요." },
    ],
  },
  {
    id: 3,
    title: "얼그레이 복숭아 에이드",
    time: "2026-12-18T10:00:00+09:00",
    category: "에이드",
    steps: [
      { id: 1, content: "얼그레이 티백을 뜨거운 물 50ml에 3분간 우려주세요." },
      { id: 2, content: "잔에 복숭아 청 40g과 얼음을 넣어주세요." },
      { id: 3, content: "탄산수 150ml를 붓고 우린 얼그레이를 천천히 올려주세요." },
    ],
  },
  {
    id: 4,
    title: "레몬 청",
    time: "2026-12-01T09:00:00+09:00",
    category: "청",
    steps: [
      { id: 1, content: "레몬을 베이킹소다로 문질러 씻고 얇게 썰어주세요." },
      { id: 2, content: "레몬과 설탕을 1:1 비율로 켜켜이 담아주세요." },
    ],
  },
  {
    id: 5,
    title: "시그니처 크림",
    time: "2026-01-01T12:00:00+09:00",
    category: "크림",
    steps: [
      { id: 1, content: "생크림 200ml에 연유 30g을 넣어주세요." },
      { id: 2, content: "휘퍼로 80% 정도 단단해질 때까지 휘핑해주세요." },
    ],
  },
  {
    id: 6,
    title: "시그니처 라떼",
    time: "2026-12-25T11:00:00+09:00",
    category: "커피",
    thumbnailImage: recipeExImage,
    steps: [
      {
        id: 1,
        content:
          "플랫잔에 얼음 4개, 우유 250ml 부어 잔 세팅한 후, 에스프레소 추출 후 얼음 위에 부어주세요.",
        images: [recipeExImage],
      },
      {
        id: 2,
        content: "@[시그니처 크림](5) 10g을 둥글게 올린 후, 시나몬 파우더를 톡톡 뿌려주세요.",
      },
    ],
  },
];
