import { Image, ScrollView, Text, View } from "react-native";

const IMAGE_SIZE = 112;
const RECIPE_TAG_PATTERN = /@\[([^\]]+)\]\((\d+)\)/;

type ManualStepCardProps = {
  order: number;
  content: string;
  images?: number[];
};

export default function ManualStepCard({ order, content, images = [] }: ManualStepCardProps) {
  const hasImages = images.length > 0;
  const parts = content.split(RECIPE_TAG_PATTERN);

  return (
    <View className={`flex-row gap-3 px-5 py-6 ${hasImages ? "items-start" : "items-center"}`}>
      <View className="size-9 items-center justify-center rounded-[2px] bg-[#232324]">
        <Text className="text-[14px] font-bold leading-[18.2px] tracking-[-0.28px] text-[#FAFAFA]">
          {String(order).padStart(2, "0")}
        </Text>
      </View>
      <View className="flex-1 gap-3">
        {hasImages && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerClassName="gap-2"
          >
            {images.map((image, index) => (
              <Image
                key={index}
                source={image}
                resizeMode="cover"
                style={{ width: IMAGE_SIZE, height: IMAGE_SIZE, borderRadius: 1 }}
              />
            ))}
          </ScrollView>
        )}
        <Text className="text-[14px] font-medium leading-[21px] tracking-[-0.28px] text-[#232324]">
          {parts.map((part, index) => {
            if (index % 3 === 2) return null;
            if (index % 3 === 1) {
              return (
                <Text key={index} className="font-bold text-[#FF6D3D]">
                  {part}
                </Text>
              );
            }
            return part;
          })}
        </Text>
      </View>
    </View>
  );
}
