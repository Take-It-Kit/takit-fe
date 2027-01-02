import { Text, View } from "react-native";

import { useLocalSearchParams } from "expo-router";

import BackHeader from "@/components/layout/back-header";
import { recipeDummyData } from "@/features/manual/manual-dummy-data";
import RecipeDetailScreen from "@/features/manual/recipe-detail-screen";

export default function RecipeDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const recipe = recipeDummyData.find((item) => String(item.id) === id);

  if (!recipe) {
    return (
      <View className="flex-1 bg-[#FAFAFA]">
        <BackHeader fallbackHref="/manual" />
        <Text className="text-center text-[14px] font-medium text-[#929495]">
          레시피를 찾을 수 없어요
        </Text>
      </View>
    );
  }

  return <RecipeDetailScreen {...recipe} />;
}
