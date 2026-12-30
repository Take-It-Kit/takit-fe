// 공지 탭 화면
import { useState } from "react";

import { FlatList, Text, View } from "react-native";

import ChecklistIcon from "@/assets/icons/common/checklist.svg";
import DashedSeparator from "@/assets/icons/common/dashed-separator.svg";
import MoreIcon from "@/assets/icons/common/more.svg";
import MainHeader from "@/components/layout/main-header";
import FilterBar from "@/components/ui/filter-bar";
import IconButton from "@/components/ui/icon-button";
import SearchBar from "@/components/ui/search-bar";
import type { SortOption } from "@/components/ui/sort-dropdown";
import { noticeDummyData } from "@/features/notice/noticeDummyData";
import { NOTICE_CATEGORIES, type NoticeCategory } from "@/types/notice";

import NoticeCard from "./notice-card";

type NoticeSort = "latest" | "oldest";

const SORT_OPTIONS: SortOption<NoticeSort>[] = [
  { value: "latest", label: "최근 수정" },
  { value: "oldest", label: "오래된 순" },
];

export default function NoticeScreen() {
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState<NoticeCategory | null>(null);
  const [sort, setSort] = useState<NoticeSort>("latest");

  const query = keyword.trim().toLowerCase();
  const isSearching = query.length > 0;

  // 검색 중에는 필터 줄을 숨기고 카테고리와 상관없이 전체 공지에서 검색
  const visibleNotices = noticeDummyData
    .filter((notice) =>
      isSearching
        ? notice.title.toLowerCase().includes(query) || notice.content.toLowerCase().includes(query)
        : category === null || notice.category === category
    )
    .sort((a, b) => {
      const timeDiff = Date.parse(b.time) - Date.parse(a.time);
      return sort === "latest" ? timeDiff : -timeDiff;
    });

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
        <View className="gap-3">
          <SearchBar
            value={keyword}
            onChangeText={setKeyword}
            placeholder="공지 제목이나 내용으로 검색"
          />
          {!isSearching && (
            <FilterBar
              totalCount={visibleNotices.length}
              categories={NOTICE_CATEGORIES}
              selectedCategory={category}
              onSelectCategory={setCategory}
              sort={{ options: SORT_OPTIONS, value: sort, onChange: setSort }}
            />
          )}
        </View>
      </MainHeader>
      <View className="flex-1 border-t border-[#EDEDED]">
        <FlatList
          data={visibleNotices}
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
