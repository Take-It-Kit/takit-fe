import { useState } from "react";

import { Pressable, StyleSheet, Text, View } from "react-native";

import DashedSeparatorDark from "@/assets/icons/common/dashed-separator-dark.svg";
import PlusIcon from "@/assets/icons/common/plus.svg";

const FLOATING_SHADOW = "2px 2px 4px 0px rgba(0, 0, 0, 0.3)";

type FloatingAddMenuItem = {
  label: string;
  onPress: () => void;
};

type FloatingAddButtonProps = {
  menu?: FloatingAddMenuItem[];
  onPress?: () => void;
};

export default function FloatingAddButton({ menu, onPress }: FloatingAddButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handlePress = () => {
    if (menu && menu.length > 0) {
      setIsOpen(true);
      return;
    }
    onPress?.();
  };

  const handleSelect = (item: FloatingAddMenuItem) => {
    setIsOpen(false);
    item.onPress();
  };

  return (
    <>
      {isOpen && (
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={() => setIsOpen(false)}
          accessibilityRole="button"
          accessibilityLabel="메뉴 닫기"
        />
      )}
      <View
        className="absolute bottom-5 right-7 overflow-hidden rounded-[2px] bg-[#232324]"
        style={{ boxShadow: FLOATING_SHADOW }}
      >
        {isOpen && menu ? (
          <View className="w-[124px]">
            {menu.map((item, index) => (
              <Pressable
                key={item.label}
                onPress={() => handleSelect(item)}
                accessibilityRole="menuitem"
                className="h-12 justify-center px-5"
              >
                {index > 0 && (
                  <View className="absolute -top-[10.5px] left-0 right-0 items-center">
                    <DashedSeparatorDark />
                  </View>
                )}
                <Text className="text-[14px] font-semibold leading-[18.2px] tracking-[-0.14px] text-[#FAFAFA]">
                  {item.label}
                </Text>
              </Pressable>
            ))}
          </View>
        ) : (
          <Pressable
            onPress={handlePress}
            accessibilityRole="button"
            accessibilityLabel="추가"
            accessibilityState={{ expanded: isOpen }}
            className="h-12 w-[52px] items-center justify-center"
          >
            <PlusIcon />
          </Pressable>
        )}
      </View>
    </>
  );
}
