// 공지 탭 화면
import { Text, View } from "react-native";

import ChecklistIcon from "@/assets/icons/common/checklist.svg";
import MoreIcon from "@/assets/icons/common/more.svg";
import MainHeader from "@/components/layout/main-header";
import IconButton from "@/components/ui/icon-button";

import NoticeCard from "./notice-card";

export default function NoticeScreen() {
  return (
    <View className="flex-1 bg-[#FAFAFA]">
      <MainHeader
        title="공지"
        right={
          <>
            <IconButton icon={ChecklistIcon} label="체크리스트" onPress={() => {}} />
            <IconButton icon={MoreIcon} label="더보기" onPress={() => {}} />
          </>
        }
      />
      <View className="flex-1 items-center justify-center">
        <Text>공지</Text>
        <NoticeCard />
      </View>
    </View>
  );
}
