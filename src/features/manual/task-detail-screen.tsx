import { ScrollView, View } from "react-native";

import MoreIcon from "@/assets/icons/common/more.svg";
import BackHeader from "@/components/layout/back-header";
import IconButton from "@/components/ui/icon-button";
import type { Task } from "@/types/manual";

import ManualDetailHeader from "./manual-detail-header";
import ManualStepList from "./manual-step-list";

type TaskDetailScreenProps = Task;

export default function TaskDetailScreen({ title, path, steps }: TaskDetailScreenProps) {
  return (
    <View className="flex-1 bg-[#FAFAFA]">
      <BackHeader
        fallbackHref="/manual"
        right={<IconButton icon={MoreIcon} label="더보기" onPress={() => {}} />}
      />
      <ScrollView className="flex-1" contentContainerClassName="pb-10">
        <ManualDetailHeader title={title} subtitle={path} />
        <ManualStepList steps={steps} />
      </ScrollView>
    </View>
  );
}
