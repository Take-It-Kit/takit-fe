// SVG 파일을 컴포넌트로 import하기 위한 타입 선언
declare module "*.svg" {
  import type { FC } from "react";
  import type { SvgProps } from "react-native-svg";

  const content: FC<SvgProps>;
  export default content;
}
