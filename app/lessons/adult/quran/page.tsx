import { Suspense } from "react";
import QuranContant from "./QuranAdult";

export default function Page() {
  return (
    <Suspense fallback={<div>جاري التحميل...</div>}>
      <QuranContant />
    </Suspense>
  );
}
