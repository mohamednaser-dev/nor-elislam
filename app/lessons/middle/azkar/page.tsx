import { Suspense } from "react";
import AzkarContent from "./AzkarMiddle";

export default function Page() {
  return (
    <Suspense fallback={<div>جاري التحميل...</div>}>
      <AzkarContent />
    </Suspense>
  );
}
