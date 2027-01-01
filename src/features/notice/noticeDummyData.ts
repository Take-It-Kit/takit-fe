import exImage from "@/assets/images/notice-ex-image.png";
import { NoticeDetail, NoticeListItem } from "@/types/notice";

// 리스트와 상세 화면이 함께 쓰는 더미 데이터
export const noticeDummyData: (NoticeListItem & NoticeDetail)[] = [
  {
    id: 1,
    thumbnailImage: exImage,
    title: "커피 머신 사용 공지",
    content: `안녕하세요. 커피 머신 수리가 완료되어 아래와 같이 안내드립니다.
1. 스팀 사용 제한
- 스팀은 제가 따로 사용해도 된다고 말씀드린 직원만 사용해 주세요.
- 그 외 직원은 음료를 만들 때도 스팀을 사용하지 마시고, 스팀이 필요한 주문은 사용 가능한 직원에게 맡겨주세요.
- 스팀 연습은 전 직원 금지입니다.
2. 가운데 버튼 사용 금지
- 머신 가운데 버튼은 전 직원 사용 금지입니다.
- 버튼 위치는 첨부 사진을 확인해 주세요.`,
    author: "점장",
    time: "2026-12-30T18:45:00+09:00",
    category: "청소",
    images: [exImage, exImage, exImage, exImage],
    imageCount: 4,
    required: false,
  },
  {
    id: 2,
    thumbnailImage: exImage,
    title: "커피 머신 사용 공지",
    content: `안녕하세요. 커피 머신 수리가 완료되어 아래와 같이 안내드립니다.
1. 스팀 사용 제한
- 스팀은 제가 따로 사용해도 된다고 말씀드린 직원만 사용해 주세요.
- 그 외 직원은 음료를 만들 때도 스팀을 사용하지 마시고, 스팀이 필요한 주문은 사용 가능한 직원에게 맡겨주세요.
- 스팀 연습은 전 직원 금지입니다.
2. 가운데 버튼 사용 금지
- 머신 가운데 버튼은 전 직원 사용 금지입니다.
- 버튼 위치는 첨부 사진을 확인해 주세요.`,
    author: "점장",
    time: "2026-12-30T18:00:00+09:00",
    category: "행사",
    images: [exImage, exImage, exImage, exImage],
    imageCount: 4,
    required: true,
  },
  {
    id: 3,
    thumbnailImage: exImage,
    title: "커피 머신 사용 공지",
    content: `안녕하세요. 커피 머신 수리가 완료되어 아래와 같이 안내드립니다.
1. 스팀 사용 제한
- 스팀은 제가 따로 사용해도 된다고 말씀드린 직원만 사용해 주세요.
- 그 외 직원은 음료를 만들 때도 스팀을 사용하지 마시고, 스팀이 필요한 주문은 사용 가능한 직원에게 맡겨주세요.
- 스팀 연습은 전 직원 금지입니다.
2. 가운데 버튼 사용 금지
- 머신 가운데 버튼은 전 직원 사용 금지입니다.
- 버튼 위치는 첨부 사진을 확인해 주세요.`,
    author: "점장",
    time: "2026-12-29T18:30:00+09:00",
    category: "레시피",
    images: [exImage, exImage, exImage, exImage],
    imageCount: 4,
    required: true,
  },
  {
    id: 4,
    thumbnailImage: exImage,
    title: "커피 머신 사용 공지",
    content: `안녕하세요. 커피 머신 수리가 완료되어 아래와 같이 안내드립니다.
1. 스팀 사용 제한
- 스팀은 제가 따로 사용해도 된다고 말씀드린 직원만 사용해 주세요.
- 그 외 직원은 음료를 만들 때도 스팀을 사용하지 마시고, 스팀이 필요한 주문은 사용 가능한 직원에게 맡겨주세요.
- 스팀 연습은 전 직원 금지입니다.
2. 가운데 버튼 사용 금지
- 머신 가운데 버튼은 전 직원 사용 금지입니다.
- 버튼 위치는 첨부 사진을 확인해 주세요.`,
    author: "점장",
    time: "2026-12-30T17:30:00+09:00",
    category: "청소",
    images: [exImage, exImage],
    imageCount: 2,
    required: false,
  },
  {
    id: 5,
    thumbnailImage: undefined,
    title: "커피 머신 사용 공지",
    content: `안녕하세요. 커피 머신 수리가 완료되어 아래와 같이 안내드립니다.
1. 스팀 사용 제한
- 스팀은 제가 따로 사용해도 된다고 말씀드린 직원만 사용해 주세요.
- 그 외 직원은 음료를 만들 때도 스팀을 사용하지 마시고, 스팀이 필요한 주문은 사용 가능한 직원에게 맡겨주세요.
- 스팀 연습은 전 직원 금지입니다.
2. 가운데 버튼 사용 금지
- 머신 가운데 버튼은 전 직원 사용 금지입니다.
- 버튼 위치는 첨부 사진을 확인해 주세요.`,
    author: "점장",
    time: "2026-11-30T18:30:00+09:00",
    category: "행사",
    images: [],
    imageCount: 0,
    required: true,
  },
];
