import { ImageSource } from "react-native";

export const NOTICE_CATEGORIES = ["청소", "행사", "레시피"] as const;

export type NoticeCategory = (typeof NOTICE_CATEGORIES)[number];

export type Notice = {
  id: number;
  title: string;
  content: string;
  time: string;
  category: NoticeCategory;
  thumbnailImage?: ImageSource | number;
  imageCount: number;
  required?: boolean;
};
