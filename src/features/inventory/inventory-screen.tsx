// 재고 탭 화면
import { Text, View } from "react-native";

import MoreIcon from "@/assets/icons/common/more.svg";
import MainHeader from "@/components/layout/main-header";
import IconButton from "@/components/ui/icon-button";

export default function InventoryScreen() {
  return (
    <View className="flex-1 bg-[#FAFAFA]">
      <MainHeader
        title="위치"
        link={{ label: "재고", onPress: () => {} }}
        right={<IconButton icon={MoreIcon} label="더보기" onPress={() => {}} />}
      />
      <View className="flex-1 items-center justify-center">
        <Text>재고</Text>
      </View>
    </View>
  );
}
