// 관리 탭 화면
import { Text, View } from "react-native";

import SettingsIcon from "@/assets/icons/common/settings.svg";
import MainHeader from "@/components/layout/main-header";
import IconButton from "@/components/ui/icon-button";

export default function ManageScreen() {
  return (
    <View className="flex-1 bg-[#FAFAFA]">
      <MainHeader
        title="관리"
        right={<IconButton icon={SettingsIcon} label="설정" onPress={() => {}} />}
      />
      <View className="flex-1 items-center justify-center">
        <Text>관리</Text>
      </View>
    </View>
  );
}
