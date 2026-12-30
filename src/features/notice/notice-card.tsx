import { Pressable, Text, View } from "react-native";

export default function NoticeCard() {
  return (
    <Pressable className="h-11 w-full border px-5">
      <View>
        <Text className="font-bold">공지제목</Text>
        <Text className="text-[#9FA0A1]">공지 내용</Text>
      </View>
    </Pressable>
  );
}
