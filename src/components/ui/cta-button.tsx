// 화면 하단에 들어가는 가로로 긴 확인 버튼 컴포넌트
import { Pressable, Text } from "react-native";

type CtaButtonProps = {
  label: string;
  onPress: () => void;
};

export default function CtaButton({ label, onPress }: CtaButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      className="h-[60px] w-full items-center justify-center rounded-[3px] bg-[#232324] px-7"
    >
      <Text className="text-[16px] font-semibold leading-[20.8px] tracking-[-0.16px] text-[#FCFCFC]">
        {label}
      </Text>
    </Pressable>
  );
}
