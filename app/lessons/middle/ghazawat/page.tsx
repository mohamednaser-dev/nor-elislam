import { Suspense } from "react";
import GhazawatContant from "./GhazawatMiddle";

export default function Page() {
  return (
    <Suspense fallback={<div>جاري التحميل...</div>}>
      <GhazawatContant />
    </Suspense>
  );
}
