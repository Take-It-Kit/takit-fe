import { Text, View } from "react-native";

type ManualDetailHeaderProps = {
  title: string;
  subtitle: string;
  time?: string;
};

export default function ManualDetailHeader({ title, subtitle, time }: ManualDetailHeaderProps) {
  return (
    <View className="gap-2 border-b border-[#DFDFDF] px-5 pb-6 pt-3">
      <Text className="text-[20px] font-semibold leading-[26px] tracking-[-0.2px] text-[#232324]">
        {title}
      </Text>
      <View className="flex-row items-center gap-2">
        <Text className="text-[13px] font-medium leading-[16.9px] tracking-[-0.26px] text-[#6B6C6D]">
          {subtitle}
        </Text>
        {time && (
          <Text className="text-[13px] font-medium leading-[16.9px] tracking-[-0.26px] text-[#6B6C6D]">
            {time}
          </Text>
        )}
      </View>
    </View>
  );
}
