// 공지 탭 화면
import { FlatList, Text, View } from "react-native";

import ChecklistIcon from "@/assets/icons/common/checklist.svg";
import DashedSeparator from "@/assets/icons/common/dashed-separator.svg";
import MoreIcon from "@/assets/icons/common/more.svg";
import MainHeader from "@/components/layout/main-header";
import IconButton from "@/components/ui/icon-button";
import { noticeDummyData } from "@/features/notice/noticeDummyData";

import NoticeCard from "./notice-card";

export default function NoticeScreen() {
  return (
    <View className="flex-1 bg-[#FAFAFA]">
      <MainHeader
        title="공지"
        right={
          <>
            <IconButton icon={ChecklistIcon} label="체크리스트" onPress={() => {}} />
            <IconButton icon={MoreIcon} label="더보기" onPress={() => {}} />
          </>
        }
      />
      <View className="flex-1">
        <FlatList
          data={noticeDummyData}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => <NoticeCard {...item} />}
          ItemSeparatorComponent={() => (
            <View className="h-[21px] justify-center px-2">
              <View className="items-center overflow-hidden">
                <DashedSeparator />
              </View>
            </View>
          )}
        />
      </View>
    </View>
  );
}
