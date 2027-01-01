import { ImageSource } from "react-native";

export const NOTICE_CATEGORIES = ["청소", "행사", "레시피"] as const;

export type NoticeCategory = (typeof NOTICE_CATEGORIES)[number];

type NoticeBase = {
  id: number;
  title: string;
  content: string;
  time: string;
};

// 공지 리스트 카드용 타입
export type NoticeListItem = NoticeBase & {
  category: NoticeCategory;
  thumbnailImage?: ImageSource | number;
  imageCount: number;
  required?: boolean;
};

// 공지 상세 화면용 타입
export type NoticeDetail = NoticeBase & {
  author: string;
  images: (ImageSource | number)[];
};
