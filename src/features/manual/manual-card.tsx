import { Image, Pressable, Text, View } from "react-native";

import ViewDetailIcon from "@/assets/icons/common/view-detail.svg";

const THUMBNAIL_SIZE = 38;
const THUMBNAIL_SHADOW = "1px 1px 1.7px 0px rgba(0, 0, 0, 0.34)";

type ManualCardProps = {
  title: string;
  subtitle: string;
  time: string;
  onPress: () => void;
  unread?: boolean;
  thumbnailImage?: number;
};

export default function ManualCard({
  title,
  subtitle,
  time,
  onPress,
  unread = false,
  thumbnailImage,
}: ManualCardProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      className="flex-row items-center gap-3 px-5"
    >
      {thumbnailImage !== undefined && (
        <View
          className="size-10 rounded-[6px] border border-[#FAFAFA]"
          style={{ boxShadow: THUMBNAIL_SHADOW }}
        >
          <Image
            source={thumbnailImage}
            resizeMode="cover"
            style={{ width: THUMBNAIL_SIZE, height: THUMBNAIL_SIZE, borderRadius: 5 }}
          />
        </View>
      )}
      <View className="flex-1 gap-1">
        <View className="flex-row items-center justify-between gap-2">
          <View className="flex-1 flex-row items-center gap-1.5">
            {unread && <View className="size-1.5 rounded-full bg-[#FFBE69]" />}
            <Text
              numberOfLines={1}
              className="shrink text-[15px] font-semibold leading-[19.5px] tracking-[-0.15px] text-[#2F3030]"
            >
              {title}
            </Text>
          </View>
          <ViewDetailIcon />
        </View>
        <View className="flex-row items-center justify-between gap-2">
          <Text
            numberOfLines={1}
            className="shrink text-[12px] font-medium leading-[15.6px] tracking-[-0.12px] text-[#929495]"
          >
            {subtitle}
          </Text>
          <Text className="text-[12px] font-normal leading-[15.6px] tracking-[-0.12px] text-[#929495]">
            {time}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
