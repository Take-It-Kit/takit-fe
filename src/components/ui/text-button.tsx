// 글자(+ 아이콘)로 된 누를 수 있는 버튼 컴포넌트
import type { FC } from "react";

import { Pressable, Text } from "react-native";

import type { SvgProps } from "react-native-svg";

const HIT_SLOP = 10;

const SIZE_CLASS = {
  md: "text-[15px] leading-[19.5px] tracking-[-0.15px]",
  sm: "text-[14px] leading-[20px] tracking-[-0.14px]",
};

type TextButtonProps = {
  label: string;
  onPress: () => void;
  icon?: FC<SvgProps>;
  size?: keyof typeof SIZE_CLASS;
};

export default function TextButton({ label, onPress, icon: Icon, size = "md" }: TextButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={HIT_SLOP}
      accessibilityRole="button"
      className="flex-row items-center gap-[5px]"
    >
      {Icon && <Icon />}
      <Text className={`font-semibold text-[#232324] ${SIZE_CLASS[size]}`}>{label}</Text>
    </Pressable>
  );
}
