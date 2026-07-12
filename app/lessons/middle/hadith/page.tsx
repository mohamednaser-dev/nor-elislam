import { Suspense } from "react";
import HadithContent from "./HadithMiddle";

export default function Page() {
  return (
    <Suspense fallback={<div>جاري التحميل...</div>}>
      <HadithContent />
    </Suspense>
  );
}
