// 필터 줄에 들어가는 칩 버튼 컴포넌트 (선택 상태 + 왼쪽 아이콘 지원)
import type { FC } from "react";

import { Pressable, Text } from "react-native";

import type { SvgProps } from "react-native-svg";

const HIT_SLOP = { top: 4, bottom: 4 };

type FilterChipProps = {
  label: string;
  onPress: () => void;
  selected?: boolean;
  icon?: FC<SvgProps>;
};

export default function FilterChip({
  label,
  onPress,
  selected = false,
  icon: Icon,
}: FilterChipProps) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={HIT_SLOP}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      className={`h-9 min-w-[60px] flex-row items-center justify-center gap-0.5 rounded-[40px] border bg-[#EDEDED] ${
        Icon ? "pl-[9px] pr-[13px]" : "px-[15px]"
      } ${selected ? "border-[#929495]" : "border-[#EDEDED]"}`}
    >
      {Icon && <Icon />}
      <Text
        className={`text-[13px] leading-[17px] tracking-[-0.13px] text-[#535455] ${
          selected ? "font-semibold" : "font-medium"
        }`}
      >
        {label}
      </Text>
    </Pressable>
  );
}
