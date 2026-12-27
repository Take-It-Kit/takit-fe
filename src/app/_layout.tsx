// 탭바가 필요없는 (로그인,회원가입)용 레이아웃
import { Stack } from "expo-router";

import "../../global.css";

export default function RootLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
