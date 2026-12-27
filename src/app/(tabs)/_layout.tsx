// 탭바가 필요한 화면용 레이아웃
import { Tabs } from "expo-router";

import TabBar from "@/components/layout/tab-bar";

export default function TabsLayout() {
  return (
    <Tabs tabBar={(props) => <TabBar {...props} />} screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="notice" options={{ title: "공지" }} />
      <Tabs.Screen name="manual" options={{ title: "매뉴얼" }} />
      <Tabs.Screen name="inventory" options={{ title: "재고" }} />
      <Tabs.Screen name="manage" options={{ title: "관리" }} />
    </Tabs>
  );
}
