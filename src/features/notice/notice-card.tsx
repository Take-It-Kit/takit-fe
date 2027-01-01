import { Image, Pressable, Text, View } from "react-native";

import { useRouter } from "expo-router";

import ViewDetail from "@/assets/icons/common/view-detail.svg";
import IconButton from "@/components/ui/icon-button";
import { NoticeListItem } from "@/types/notice";
import { formatTimeAgo } from "@/utils/formatTimeAgo";

type NoticeCardProps = NoticeListItem;

export default function NoticeCard({
  id,
  title,
  content,
  time,
  thumbnailImage,
  imageCount,
  required,
}: NoticeCardProps) {
  const router = useRouter();

  const openDetail = () => {
    router.push({ pathname: "/notice/[id]", params: { id } });
  };

  return (
    <Pressable onPress={openDetail} className="flex h-12 w-full flex-row items-center px-5">
      {imageCount > 0 && thumbnailImage && (
        <View className="relative mr-3 h-11 w-11 bg-slate-500">
          <Image source={thumbnailImage} />
          <View className="absolute bottom-0 right-0 h-[18px] w-5 items-center justify-center bg-[#242424]">
            <Text className="text-[11px] font-[400] text-white">+{imageCount}</Text>
          </View>
        </View>
      )}
      <View className="flex-1">
        <View className="flex-row items-center gap-3">
          <View className="flex-1 flex-row items-center gap-2">
            <View className="size-1.5 rounded-full bg-[#FFBE69]" />
            <Text numberOfLines={1} className="shrink text-[15px] font-semibold">
              {title}
            </Text>
            {required && (
              <View className="h-[18px] w-[27px] items-center justify-center rounded-[1px] bg-[#FFD7A3]">
                <Text className="text-xs font-medium">필독</Text>
              </View>
            )}
          </View>
          <IconButton icon={ViewDetail} label="상세보기" onPress={openDetail} />
        </View>
        <View className="flex-row items-center gap-8">
          <Text numberOfLines={1} className="flex-1 text-xs font-medium text-[#9FA0A1]">
            {content}
          </Text>
          <Text className="shrink-0 font-normal text-[#929494]">{formatTimeAgo(time)}</Text>
        </View>
      </View>
    </Pressable>
  );
}
