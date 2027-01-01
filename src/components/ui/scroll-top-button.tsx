// 스크롤을 맨 위로 올리는 동그란 버튼 컴포넌트
import { Pressable } from "react-native";

import ArrowUpIcon from "@/assets/icons/common/arrow-up.svg";

const FLOATING_SHADOW = "2px 2px 4px 0px rgba(0, 0, 0, 0.3)";

type ScrollTopButtonProps = {
  onPress: () => void;
};

export default function ScrollTopButton({ onPress }: ScrollTopButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="맨 위로"
      className="size-12 items-center justify-center rounded-full bg-[#232324]"
      style={{ boxShadow: FLOATING_SHADOW }}
    >
      <ArrowUpIcon />
    </Pressable>
  );
}
