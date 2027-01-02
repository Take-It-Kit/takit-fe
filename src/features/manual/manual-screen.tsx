// 매뉴얼 탭 화면
import { useState } from "react";

import { FlatList, Text, View } from "react-native";

import { useRouter } from "expo-router";

import DashedSeparator from "@/assets/icons/common/dashed-separator.svg";
import MoreIcon from "@/assets/icons/common/more.svg";
import MainHeader from "@/components/layout/main-header";
import FilterBar from "@/components/ui/filter-bar";
import FloatingAddButton from "@/components/ui/floating-add-button";
import IconButton from "@/components/ui/icon-button";
import SearchBar from "@/components/ui/search-bar";
import type { SortOption } from "@/components/ui/sort-dropdown";
import { recipeDummyData, taskDummyData } from "@/features/manual/manual-dummy-data";
import { RECIPE_CATEGORIES, TASK_CATEGORIES } from "@/types/manual";
import { formatTimeAgo } from "@/utils/formatTimeAgo";

import ManualCard from "./manual-card";

type ManualMode = "task" | "recipe";

type ManualSort = "latest" | "oldest";

type ManualListItem = {
  id: number;
  title: string;
  subtitle: string;
  time: string;
  category: string;
  unread?: boolean;
  thumbnailImage?: number;
};

const SORT_OPTIONS: SortOption<ManualSort>[] = [
  { value: "latest", label: "최근 수정" },
  { value: "oldest", label: "오래된 순" },
];

const MODE_CONFIG = {
  task: {
    title: "업무",
    placeholder: "업무 이름이나 내용으로 검색",
    categories: TASK_CATEGORIES,
    otherMode: "recipe",
  },
  recipe: {
    title: "레시피",
    placeholder: "레시피 이름이나 키워드로 검색",
    categories: RECIPE_CATEGORIES,
    otherMode: "task",
  },
} as const;

const taskItems: ManualListItem[] = taskDummyData.map((task) => ({
  id: task.id,
  title: task.title,
  subtitle: task.path,
  time: task.time,
  category: task.category,
  unread: task.unread,
}));

const recipeItems: ManualListItem[] = recipeDummyData.map((recipe) => ({
  id: recipe.id,
  title: recipe.title,
  subtitle: recipe.category,
  time: recipe.time,
  category: recipe.category,
  thumbnailImage: recipe.thumbnailImage,
}));

export default function ManualScreen() {
  const router = useRouter();
  const [mode, setMode] = useState<ManualMode>("task");
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [sort, setSort] = useState<ManualSort>("latest");

  const config = MODE_CONFIG[mode];
  const otherConfig = MODE_CONFIG[config.otherMode];

  const query = keyword.trim().toLowerCase();
  const isSearching = query.length > 0;

  const visibleItems = (mode === "task" ? taskItems : recipeItems)
    .filter((item) =>
      isSearching
        ? item.title.toLowerCase().includes(query) || item.subtitle.toLowerCase().includes(query)
        : category === null || item.category === category
    )
    .sort((a, b) => {
      const timeDiff = Date.parse(b.time) - Date.parse(a.time);
      return sort === "latest" ? timeDiff : -timeDiff;
    });

  const switchMode = () => {
    setMode(config.otherMode);
    setKeyword("");
    setCategory(null);
    setSort("latest");
  };

  const openDetail = (id: number) => {
    router.push({
      pathname: mode === "task" ? "/manual/task/[id]" : "/manual/recipe/[id]",
      params: { id },
    });
  };

  const formatTime = (time: string) =>
    mode === "recipe" ? `${formatTimeAgo(time)} 수정` : formatTimeAgo(time);

  return (
    <View className="flex-1 bg-[#FAFAFA]">
      <MainHeader
        title={config.title}
        link={{ label: otherConfig.title, onPress: switchMode }}
        right={<IconButton icon={MoreIcon} label="더보기" onPress={() => {}} />}
      >
        <View className="gap-3">
          <SearchBar value={keyword} onChangeText={setKeyword} placeholder={config.placeholder} />
          {!isSearching && (
            <FilterBar
              totalCount={visibleItems.length}
              categories={config.categories}
              selectedCategory={category}
              onSelectCategory={setCategory}
              sort={{ options: SORT_OPTIONS, value: sort, onChange: setSort }}
            />
          )}
        </View>
      </MainHeader>
      <View className="flex-1 border-t border-[#EDEDED]">
        <FlatList
          data={visibleItems}
          keyExtractor={(item) => `${mode}-${item.id}`}
          renderItem={({ item }) => (
            <ManualCard
              title={item.title}
              subtitle={item.subtitle}
              time={formatTime(item.time)}
              unread={item.unread}
              thumbnailImage={item.thumbnailImage}
              onPress={() => openDetail(item.id)}
            />
          )}
          ItemSeparatorComponent={() => (
            <View className="h-[21px] justify-center px-2">
              <View className="items-center overflow-hidden">
                <DashedSeparator />
              </View>
            </View>
          )}
          ListEmptyComponent={
            <Text className="px-5 text-[14px] font-medium leading-[22.4px] tracking-[-0.28px] text-[#7E7F80]">
              {"검색 결과가 없어요.\n다른 검색어로 찾아보세요."}
            </Text>
          }
          contentContainerClassName="py-5"
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
        />
      </View>
      <FloatingAddButton
        menu={[
          { label: "업무 작성", onPress: () => {} },
          { label: "레시피 작성", onPress: () => {} },
        ]}
      />
    </View>
  );
}
