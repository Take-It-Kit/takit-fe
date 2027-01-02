import { Text, View } from "react-native";

import { useLocalSearchParams } from "expo-router";

import BackHeader from "@/components/layout/back-header";
import { taskDummyData } from "@/features/manual/manual-dummy-data";
import TaskDetailScreen from "@/features/manual/task-detail-screen";

export default function TaskDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const task = taskDummyData.find((item) => String(item.id) === id);

  if (!task) {
    return (
      <View className="flex-1 bg-[#FAFAFA]">
        <BackHeader fallbackHref="/manual" />
        <Text className="text-center text-[14px] font-medium text-[#929495]">
          업무를 찾을 수 없어요
        </Text>
      </View>
    );
  }

  return <TaskDetailScreen {...task} />;
}
