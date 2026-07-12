import { Suspense } from "react";
import GuidanceContant from "./Guidance";

export default function Page() {
  return (
    <Suspense fallback={<div>جاري التحميل...</div>}>
      <GuidanceContant />
    </Suspense>
  );
}
