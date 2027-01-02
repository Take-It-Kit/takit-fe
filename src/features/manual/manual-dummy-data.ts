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
  },
  {
    id: 2,
    title: "오픈 업무",
    path: "업무 가이드",
    time: "2026-12-31T23:55:00+09:00",
    category: "정리방법",
  },
  {
    id: 3,
    title: "포터필터 청소하는 법",
    path: "마감 업무 > 머신 관리",
    time: "2026-12-18T10:00:00+09:00",
    category: "청소",
    unread: true,
  },
  {
    id: 4,
    title: "오픈 재고 채우기 및 재고 조사",
    path: "오픈 업무",
    time: "2026-12-01T09:00:00+09:00",
    category: "정리방법",
  },
  {
    id: 5,
    title: "화장실 청소",
    path: "미들 업무 > 수시 체크",
    time: "2026-01-01T12:00:00+09:00",
    category: "청소",
  },
  {
    id: 6,
    title: "연말 행사 준비",
    path: "미들 업무 > 행사",
    time: "2026-12-20T15:00:00+09:00",
    category: "행사",
    unread: true,
  },
];

export const recipeDummyData: Recipe[] = [
  {
    id: 1,
    title: "밀크티 베이스",
    time: "2026-12-31T23:59:00+09:00",
    category: "베이스",
    thumbnailImage: recipeExImage,
  },
  {
    id: 2,
    title: "막걸리 칵테일",
    time: "2026-12-31T23:55:00+09:00",
    category: "칵테일",
  },
  {
    id: 3,
    title: "얼그레이 복숭아 에이드",
    time: "2026-12-18T10:00:00+09:00",
    category: "에이드",
  },
  {
    id: 4,
    title: "레몬 청",
    time: "2026-12-01T09:00:00+09:00",
    category: "청",
  },
  {
    id: 5,
    title: "시그니처 크림",
    time: "2026-01-01T12:00:00+09:00",
    category: "크림",
  },
  {
    id: 6,
    title: "시그니처 라떼",
    time: "2026-12-25T11:00:00+09:00",
    category: "커피",
    thumbnailImage: recipeExImage,
  },
];
