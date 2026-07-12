import { Suspense } from "react";
import GhazawatContant from "./GhazawatAdult";

export default function Page() {
  return (
    <Suspense fallback={<div>جاري التحميل...</div>}>
      <GhazawatContant />
    </Suspense>
  );
}
