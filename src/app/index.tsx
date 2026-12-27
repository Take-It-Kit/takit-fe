// 앱 첫 주소(/)용 공지 탭 이동 화면
// TODO: 로그인 기능 추가 시 로그인 여부에 따라 /login 또는 /notice 분기
import { Redirect } from "expo-router";

export default function Index() {
  return <Redirect href="/notice" />;
}
