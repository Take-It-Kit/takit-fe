// 정렬 칩 + 칩 아래에 열리는 정렬 메뉴 컴포넌트
import { type ComponentRef, useRef, useState } from "react";

import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

import ChevronDownIcon from "@/assets/icons/common/chevron-down.svg";
import DashedSeparator from "@/assets/icons/common/dashed-separator.svg";

import FilterChip from "./filter-chip";

const MENU_GAP = 6;

export type SortOption<T extends string> = {
  value: T;
  label: string;
};

export type SortDropdownProps<T extends string> = {
  options: SortOption<T>[];
  value: T;
  onChange: (value: T) => void;
};

export default function SortDropdown<T extends string>({
  options,
  value,
  onChange,
}: SortDropdownProps<T>) {
  const chipRef = useRef<ComponentRef<typeof View>>(null);
  const [menuPosition, setMenuPosition] = useState<{ top: number; left: number } | null>(null);

  const selectedLabel = options.find((option) => option.value === value)?.label ?? "";

  const openMenu = () => {
    chipRef.current?.measureInWindow((x, y, _width, height) => {
      setMenuPosition({ top: y + height + MENU_GAP, left: x });
    });
  };
  const closeMenu = () => setMenuPosition(null);

  const handleSelect = (nextValue: T) => {
    onChange(nextValue);
    closeMenu();
  };

  return (
    <>
      <View ref={chipRef} collapsable={false}>
        <FilterChip label={selectedLabel} icon={ChevronDownIcon} selected onPress={openMenu} />
      </View>
      <Modal
        visible={menuPosition !== null}
        transparent
        animationType="fade"
        statusBarTranslucent
        navigationBarTranslucent
        onRequestClose={closeMenu}
      >
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={closeMenu}
          accessibilityRole="button"
          accessibilityLabel="정렬 메뉴 닫기"
        />
        {menuPosition && (
          <View
            className="absolute min-w-[111px] rounded-[2px] bg-[#FCFCFC] py-1"
            style={[menuPosition, { boxShadow: "0px 0px 11.7px 0px #00000021" }]}
          >
            {options.map((option, index) => {
              const isSelected = option.value === value;

              return (
                <Pressable
                  key={option.value}
                  onPress={() => handleSelect(option.value)}
                  accessibilityRole="menuitem"
                  accessibilityState={{ selected: isSelected }}
                  className="h-[42px] justify-center px-4"
                >
                  {index > 0 && (
                    <View className="absolute left-0 right-0 top-0 items-center overflow-hidden">
                      <DashedSeparator />
                    </View>
                  )}
                  <Text
                    className={`text-[14px] font-semibold leading-[18px] tracking-[-0.14px] ${
                      isSelected ? "text-[#3F4040]" : "text-[#929495]"
                    }`}
                  >
                    {option.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        )}
      </Modal>
    </>
  );
}
