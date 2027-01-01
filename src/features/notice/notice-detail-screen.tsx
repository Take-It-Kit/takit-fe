// 공지 상세 화면
import { useRef, useState } from "react";

import { Image, ScrollView, type ScrollViewInstance, Text, View } from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import BackHeader from "@/components/layout/back-header";
import CtaButton from "@/components/ui/cta-button";
import ScrollTopButton from "@/components/ui/scroll-top-button";
import { NoticeDetail } from "@/types/notice";
import { formatTimeAgo } from "@/utils/formatTimeAgo";

const DESIGN_BOTTOM_INSET = 34;
const CONTENT_BOTTOM_PADDING = 140;
const BUTTON_BOTTOM_GAP = 32;
const IMAGE_SIZE = 112;
// 맨 위로 버튼이 나타나는 스크롤 위치
const SCROLL_TOP_THRESHOLD = 40;
// 화면 폭에 다 들어가는 사진 수 (이보다 많으면 오른쪽 끝을 흐리게 표시)
const MAX_VISIBLE_IMAGES = 3;

const IMAGE_FADE = "linear-gradient(to right, rgba(237, 237, 237, 0), rgba(242, 242, 242, 0.8))";
const BOTTOM_FADE = "linear-gradient(to bottom, rgba(250, 250, 250, 0), rgba(250, 250, 250, 0.9))";

type NoticeDetailProps = NoticeDetail;

function formatClock(date: Date) {
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

export default function NoticeDetailScreen({
  title,
  content,
  author,
  time,
  images,
  required,
}: NoticeDetailProps) {
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ScrollViewInstance>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  // TODO: API 연동 시 서버에 저장된 확인 시각으로 교체
  const [confirmedAt, setConfirmedAt] = useState<Date | null>(null);

  // 확인 버튼은 필독 공지에서 아직 확인하지 않았을 때만 표시
  const showConfirmButton = required && !confirmedAt;
  const extraBottom = Math.max(0, insets.bottom - DESIGN_BOTTOM_INSET);

  return (
    <View className="flex-1 bg-[#FAFAFA]">
      <BackHeader fallbackHref="/notice" />
      <ScrollView
        ref={scrollRef}
        className="flex-1"
        contentContainerClassName="grow pt-4"
        contentContainerStyle={{ paddingBottom: CONTENT_BOTTOM_PADDING + extraBottom }}
        onScroll={(event) =>
          setIsScrolled(event.nativeEvent.contentOffset.y > SCROLL_TOP_THRESHOLD)
        }
        scrollEventThrottle={16}
      >
        <View className="gap-3 px-5">
          <Text className="text-[20px] font-semibold leading-[26px] tracking-[-0.4px] text-[#232324]">
            {title}
          </Text>
          <View className="flex-row items-center justify-between">
            <View className="flex-row gap-[9px]">
              <Text className="text-[13px] font-medium leading-[17px] tracking-[-0.26px] text-[#6B6C6D]">
                {author}
              </Text>
              <Text className="text-[13px] font-medium leading-[17px] tracking-[-0.26px] text-[#6B6C6D]">
                {formatTimeAgo(time)}
              </Text>
            </View>
            {confirmedAt && (
              <View className="flex-row gap-[9px]">
                <Text className="text-[14px] font-medium leading-[17px] tracking-[-0.28px] text-[#6B6C6D]">
                  확인
                </Text>
                <Text className="text-[14px] font-medium leading-[17px] tracking-[-0.28px] text-[#6B6C6D]">
                  {formatClock(confirmedAt)}
                </Text>
              </View>
            )}
          </View>
        </View>
        {images.length > 0 && (
          <View className="mt-4">
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerClassName="gap-2 px-5"
            >
              {images.map((image, index) => (
                <Image
                  key={index}
                  source={image}
                  resizeMode="cover"
                  className="rounded-[1px]"
                  style={{ width: IMAGE_SIZE, height: IMAGE_SIZE }}
                />
              ))}
            </ScrollView>
            {images.length > MAX_VISIBLE_IMAGES && (
              <View
                className="pointer-events-none absolute inset-y-0 right-0 w-10"
                style={{ backgroundImage: IMAGE_FADE }}
              />
            )}
          </View>
        )}
        <Text className="mt-7 px-5 text-[14px] font-normal leading-[19px] tracking-[-0.28px] text-[#3F4040]">
          {content}
        </Text>
      </ScrollView>
      {showConfirmButton && (
        <View
          className="pointer-events-none absolute inset-x-0 bottom-0"
          style={{
            height: CONTENT_BOTTOM_PADDING + extraBottom,
            backgroundImage: BOTTOM_FADE,
          }}
        />
      )}
      <View
        className="pointer-events-box-none absolute inset-x-0 gap-[26px] px-[18px]"
        style={{ bottom: BUTTON_BOTTOM_GAP + extraBottom }}
      >
        {isScrolled && (
          <View className="mr-2.5 self-end">
            <ScrollTopButton
              onPress={() => scrollRef.current?.scrollTo({ y: 0, animated: true })}
            />
          </View>
        )}
        {showConfirmButton && (
          <CtaButton label="확인했어요" onPress={() => setConfirmedAt(new Date())} />
        )}
      </View>
    </View>
  );
}
