// 하위 화면 상단 뒤로가기 헤더 컴포넌트 (뒤로가기 + 타이틀 + 오른쪽 버튼)
import type { ReactNode } from "react";

import { Text, View } from "react-native";

import { type Href, useRouter } from "expo-router";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import BackIcon from "@/assets/icons/common/back.svg";
import IconButton from "@/components/ui/icon-button";

const TITLE_TOP_GAP = 11;

type BackHeaderProps = {
  // 돌아갈 이전 화면이 없을 때(새로고침, 링크로 바로 진입) 이동할 주소
  fallbackHref: Href;
  title?: string;
  right?: ReactNode;
  onBack?: () => void;
};

export default function BackHeader({ fallbackHref, title, right, onBack }: BackHeaderProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace(fallbackHref);
    }
  };

  return (
    <View
      className="min-h-[28px] flex-row items-center justify-between pb-3 pl-5 pr-6"
      style={{ paddingTop: insets.top + TITLE_TOP_GAP }}
    >
      <View className="flex-1 flex-row items-center gap-2.5">
        <IconButton icon={BackIcon} label="뒤로가기" onPress={onBack ?? handleBack} />
        {title && (
          <Text
            numberOfLines={1}
            className="flex-1 text-[20px] font-bold leading-[26px] tracking-[-0.2px] text-[#232324]"
          >
            {title}
          </Text>
        )}
      </View>
      {right && <View className="flex-row items-center gap-3">{right}</View>}
    </View>
  );
}
