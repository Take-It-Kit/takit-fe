// 필터 칩들을 담는 필터 줄 컴포넌트 (총 개수 + 정렬 칩 + 카테고리 칩)
import { ScrollView, Text, View } from "react-native";

import FilterChip from "./filter-chip";
import SortDropdown, { type SortDropdownProps } from "./sort-dropdown";

type FilterBarProps<C extends string, S extends string> = {
  totalCount: number;
  categories: readonly C[];
  selectedCategory: C | null;
  onSelectCategory: (category: C | null) => void;
  sort?: SortDropdownProps<S>;
};

export default function FilterBar<C extends string, S extends string = string>({
  totalCount,
  categories,
  selectedCategory,
  onSelectCategory,
  sort,
}: FilterBarProps<C, S>) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      className="grow-0"
      contentContainerClassName="items-center gap-3"
    >
      <Text className="text-[12px] font-medium leading-[16px] tracking-[-0.12px] text-[#929495]">
        총 {totalCount}개
      </Text>
      <View className="flex-row items-center gap-1.5">
        {sort && <SortDropdown {...sort} />}
        {categories.map((category) => {
          const isSelected = category === selectedCategory;

          return (
            <FilterChip
              key={category}
              label={category}
              selected={isSelected}
              onPress={() => onSelectCategory(isSelected ? null : category)}
            />
          );
        })}
      </View>
    </ScrollView>
  );
}
