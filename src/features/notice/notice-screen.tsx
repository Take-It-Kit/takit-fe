// 공지 탭 화면
import { useState } from "react";

import { FlatList, Text, View } from "react-native";

import ChecklistIcon from "@/assets/icons/common/checklist.svg";
import DashedSeparator from "@/assets/icons/common/dashed-separator.svg";
import MoreIcon from "@/assets/icons/common/more.svg";
import MainHeader from "@/components/layout/main-header";
import IconButton from "@/components/ui/icon-button";
import SearchBar from "@/components/ui/search-bar";
import { noticeDummyData } from "@/features/notice/noticeDummyData";

import NoticeCard from "./notice-card";

export default function NoticeScreen() {
  const [keyword, setKeyword] = useState("");

  const query = keyword.trim().toLowerCase();
  const filteredNotices = noticeDummyData.filter(
    ({ title, content }) =>
      title.toLowerCase().includes(query) || content.toLowerCase().includes(query)
  );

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
      >
        <SearchBar
          value={keyword}
          onChangeText={setKeyword}
          placeholder="공지 제목이나 내용으로 검색"
        />
      </MainHeader>
      <View className="flex-1 border-t border-[#EDEDED]">
        <FlatList
          data={filteredNotices}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => <NoticeCard {...item} />}
          ItemSeparatorComponent={() => (
            <View className="h-[21px] justify-center px-2">
              <View className="items-center overflow-hidden">
                <DashedSeparator />
              </View>
            </View>
          )}
          ListEmptyComponent={
            <Text className="text-center text-[14px] font-medium text-[#929495]">
              검색 결과가 없어요
            </Text>
          }
          contentContainerClassName="py-5"
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
        />
      </View>
    </View>
  );
}
