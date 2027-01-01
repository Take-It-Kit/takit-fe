// 공지 상세 주소(/notice/[id])용 파일
import { Text, View } from "react-native";

import { useLocalSearchParams } from "expo-router";

import BackHeader from "@/components/layout/back-header";
import NoticeDetailScreen from "@/features/notice/notice-detail-screen";
import { noticeDummyData } from "@/features/notice/noticeDummyData";

export default function NoticeDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  // TODO: API 연동 시 공지 단건 조회로 교체
  const notice = noticeDummyData.find((item) => String(item.id) === id);

  if (!notice) {
    return (
      <View className="flex-1 bg-white">
        <BackHeader fallbackHref="/notice" />
        <Text className="text-center text-[14px] font-medium text-[#929495]">
          공지를 찾을 수 없어요
        </Text>
      </View>
    );
  }

  return <NoticeDetailScreen {...notice} />;
}
