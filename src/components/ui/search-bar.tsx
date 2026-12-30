// 검색어 입력 바 컴포넌트 (검색 아이콘 + 입력창 + 입력 지우기 버튼)
import { useState } from "react";

import { TextInput, View } from "react-native";

import ClearInputIcon from "@/assets/icons/common/clear-input.svg";
import SearchActiveIcon from "@/assets/icons/common/search-active.svg";
import SearchIcon from "@/assets/icons/common/search.svg";
import IconButton from "@/components/ui/icon-button";

type SearchBarProps = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  onSubmit?: () => void;
};

export default function SearchBar({ value, onChangeText, placeholder, onSubmit }: SearchBarProps) {
  const [isFocused, setIsFocused] = useState(false);
  const hasValue = value.length > 0;
  const isActive = isFocused || hasValue;
  const Icon = isActive ? SearchActiveIcon : SearchIcon;

  return (
    <View
      className={`h-12 w-full flex-row items-center gap-3 rounded-[3px] border bg-[#EDEDED] pl-[15px] pr-[11px] ${
        isActive ? "border-[#535455]" : "border-[#EDEDED]"
      }`}
    >
      <Icon />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onSubmitEditing={onSubmit}
        placeholder={placeholder}
        placeholderTextColor="#929495"
        accessibilityLabel={placeholder}
        returnKeyType="search"
        autoCorrect={false}
        className="h-full flex-1 p-0 text-[14px] font-medium tracking-[-0.14px] text-[#535455] focus:outline-none"
      />
      {hasValue && (
        <IconButton icon={ClearInputIcon} label="입력 지우기" onPress={() => onChangeText("")} />
      )}
    </View>
  );
}
