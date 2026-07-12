import { Suspense } from "react";
import QuranContant from "./QuranKids";

export default function Page() {
  return (
    <Suspense fallback={<div>جاري التحميل...</div>}>
      <QuranContant />
    </Suspense>
  );
}
