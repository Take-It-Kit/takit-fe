import { Image, ImageSource, Pressable, Text, View } from "react-native";

import ViewDetail from "@/assets/icons/common/view-detail.svg";
import exImage from "@/assets/images/notice-ex-image.png";
import IconButton from "@/components/ui/icon-button";
import { Notice } from "@/types/notice";
import { formatTimeAgo } from "@/utils/formatTimeAgo";

type NoticeCardProps = Omit<Notice, "id">;

export default function NoticeCard({
  title,
  content,
  time,
  thumbnailImage,
  imageCount,
  required,
}: NoticeCardProps) {
  return (
    <Pressable className="flex h-12 w-full flex-row items-center px-5">
      {imageCount > 0 && thumbnailImage && (
        <View className="relative mr-3 h-11 w-11 bg-slate-500">
          <Image source={thumbnailImage} />
          <View className="absolute bottom-0 right-0 h-[18px] w-5 items-center justify-center bg-[#242424]">
            <Text className="text-[11px] font-[400] text-white">+{imageCount}</Text>
          </View>
        </View>
      )}
      <View className="flex-1">
        <View className="flex-row items-center">
          <View className="flex-row items-center gap-2">
            <View className="size-1.5 rounded-full bg-[#FFBE69]" />
            <Text className="text-[15px] font-semibold">{title}</Text>
            <View className="h-[18px] w-[27px] items-center justify-center rounded-[1px] bg-[#FFD7A3]">
              {required && <Text className="text-xs font-medium">필독</Text>}
            </View>
          </View>
          <View className="ml-auto">
            <IconButton icon={ViewDetail} label="상세보기" onPress={() => {}} />
          </View>
        </View>
        <View className="flex-row items-center gap-8">
          <Text className="truncate text-xs font-medium text-[#9FA0A1]">{content}</Text>
          <Text className="ml-auto shrink-0 font-normal text-[#929494]">{formatTimeAgo(time)}</Text>
        </View>
      </View>
    </Pressable>
  );
}
