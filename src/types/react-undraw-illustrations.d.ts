// 그림은 하나씩 직접 불러온다.
// 'react-undraw-illustrations'를 통째로 불러오면 안 쓰는 그림까지 369종이 모두 묶여 나가므로
// 패키지 이름만 쓰는 형식 선언은 일부러 두지 않는다(그렇게 쓰면 형식 검사에서 걸린다).
declare module 'react-undraw-illustrations/lib/components/*' {
  import { ComponentType } from 'react';

  interface UndrawProps {
    primaryColor?: string;
    height?: string;
    class?: string;
  }

  const UndrawIllustration: ComponentType<UndrawProps>;
  export default UndrawIllustration;
}
