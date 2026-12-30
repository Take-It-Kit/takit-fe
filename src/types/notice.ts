import { ImageSource } from "react-native";

export type Notice = {
  id: number;
  title: string;
  content: string;
  time: string;
  thumbnailImage?: ImageSource | number;
  imageCount: number;
  required?: boolean;
};
