// 매뉴얼 탭 화면
import { Text, View } from "react-native";

import MoreIcon from "@/assets/icons/common/more.svg";
import MainHeader from "@/components/layout/main-header";
import IconButton from "@/components/ui/icon-button";

export default function ManualScreen() {
  return (
    <View className="flex-1 bg-[#FAFAFA]">
      <MainHeader
        title="업무"
        link={{ label: "레시피", onPress: () => {} }}
        right={<IconButton icon={MoreIcon} label="더보기" onPress={() => {}} />}
      />
      <View className="flex-1 items-center justify-center">
        <Text>메뉴얼</Text>
      </View>
    </View>
  );
}
