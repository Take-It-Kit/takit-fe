// 탭 메인 화면 상단 헤더 컴포넌트 (타이틀 + 보조 링크 + 오른쪽 버튼)
import type { ReactNode } from "react";

import { Pressable, Text, View } from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import ChevronRightIcon from "@/assets/icons/common/chevron-right.svg";

const TITLE_TOP_GAP = 11;

type MainHeaderLink = {
  label: string;
  onPress: () => void;
};

type MainHeaderProps = {
  title: string;
  link?: MainHeaderLink;
  right?: ReactNode;
  children?: ReactNode;
};

export default function MainHeader({ title, link, right, children }: MainHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="gap-4 border-b border-[#EDEDED] bg-[#FAFAFA] pb-3 pl-5 pr-[21px]"
      style={{ paddingTop: insets.top + TITLE_TOP_GAP }}
    >
      <View className="flex-row items-center justify-between pl-1">
        <View className="flex-row items-center gap-2">
          <Text className="text-[22px] font-bold leading-[28.6px] tracking-[-0.44px] text-[#232324]">
            {title}
          </Text>
          {link && (
            <Pressable
              onPress={link.onPress}
              hitSlop={10}
              accessibilityRole="link"
              className="flex-row items-center"
            >
              <Text className="text-[18px] font-semibold leading-[23.4px] tracking-[-0.36px] text-[#A0A1A1]">
                {link.label}
              </Text>
              <ChevronRightIcon />
            </Pressable>
          )}
        </View>
        {right && <View className="flex-row items-center gap-3">{right}</View>}
      </View>
      {children}
    </View>
  );
}
