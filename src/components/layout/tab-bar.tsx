// 공지·매뉴얼·재고·관리 하단 탭바 컴포넌트
import { Pressable, Text, View } from "react-native";

import type { BottomTabBarProps } from "expo-router/tabs";

const BAR_HEIGHT = 100;

const DESIGN_BOTTOM_INSET = 34;
// 탭바 위쪽 옅은 그림자
const TOP_SHADOW = "0px -2px 8px rgba(0, 0, 0, 0.06)";

export default function TabBar({
  state,
  descriptors,
  emitter,
  navigateToTab,
  insets,
}: BottomTabBarProps) {
  const extraBottom = Math.max(0, insets.bottom - DESIGN_BOTTOM_INSET);

  return (
    <View
      className="flex-row justify-center border-t border-[#EDEDED] bg-[#F2F2F2]"
      style={{
        height: BAR_HEIGHT + extraBottom,
        paddingBottom: extraBottom,
        boxShadow: TOP_SHADOW,
      }}
    >
      {state.routes.map((route, index) => {
        const focused = index === state.index;
        const { options } = descriptors[route.key];
        const label = options.title ?? route.name;

        const onPress = () => {
          const event = emitter.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });
          if (!focused && !event.defaultPrevented) {
            navigateToTab(route.key);
          }
        };

        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            accessibilityRole="tab"
            accessibilityState={{ selected: focused }}
            className="h-full justify-center px-[30px]"
          >
            <Text
              className={`text-[12px] leading-[15.6px] tracking-[-0.12px] text-[#1B1C1C] ${
                focused ? "font-bold" : "font-normal"
              }`}
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
