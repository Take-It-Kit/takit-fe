import { useRef, useState } from "react";

import { ScrollView, type ScrollViewInstance, View } from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import MoreIcon from "@/assets/icons/common/more.svg";
import BackHeader from "@/components/layout/back-header";
import IconButton from "@/components/ui/icon-button";
import ScrollTopButton from "@/components/ui/scroll-top-button";
import type { Recipe } from "@/types/manual";
import { formatTimeAgo } from "@/utils/formatTimeAgo";

import ManualDetailHeader from "./manual-detail-header";
import ManualStepList from "./manual-step-list";

const DESIGN_BOTTOM_INSET = 34;
const BUTTON_BOTTOM_GAP = 80;
const BOTTOM_FADE_HEIGHT = 80;
const CONTENT_BOTTOM_PADDING = 140;
const SCROLL_TOP_THRESHOLD = 40;

const BOTTOM_FADE = "linear-gradient(to bottom, rgba(250, 250, 250, 0), rgba(250, 250, 250, 0.9))";

type RecipeDetailScreenProps = Recipe;

export default function RecipeDetailScreen({
  title,
  category,
  time,
  steps,
}: RecipeDetailScreenProps) {
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ScrollViewInstance>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const extraBottom = Math.max(0, insets.bottom - DESIGN_BOTTOM_INSET);

  return (
    <View className="flex-1 bg-[#FAFAFA]">
      <BackHeader
        fallbackHref="/manual"
        right={<IconButton icon={MoreIcon} label="더보기" onPress={() => {}} />}
      />
      <ScrollView
        ref={scrollRef}
        className="flex-1"
        contentContainerStyle={{ paddingBottom: CONTENT_BOTTOM_PADDING + extraBottom }}
        onScroll={(event) =>
          setIsScrolled(event.nativeEvent.contentOffset.y > SCROLL_TOP_THRESHOLD)
        }
        scrollEventThrottle={16}
      >
        <ManualDetailHeader
          title={title}
          subtitle={category}
          time={`${formatTimeAgo(time)} 수정`}
        />
        <ManualStepList steps={steps} />
      </ScrollView>
      <View
        className="pointer-events-none absolute inset-x-0 bottom-0"
        style={{ height: BOTTOM_FADE_HEIGHT + extraBottom, backgroundImage: BOTTOM_FADE }}
      />
      {isScrolled && (
        <View className="absolute right-7" style={{ bottom: BUTTON_BOTTOM_GAP + extraBottom }}>
          <ScrollTopButton onPress={() => scrollRef.current?.scrollTo({ y: 0, animated: true })} />
        </View>
      )}
    </View>
  );
}
