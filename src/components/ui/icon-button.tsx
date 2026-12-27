// 아이콘  버튼 컴포넌트
import type { FC } from "react";

import { Pressable } from "react-native";

import type { SvgProps } from "react-native-svg";

const HIT_SLOP = 10;

type IconButtonProps = {
  icon: FC<SvgProps>;
  label: string;
  onPress: () => void;
};

export default function IconButton({ icon: Icon, label, onPress }: IconButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={HIT_SLOP}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <Icon />
    </Pressable>
  );
}
