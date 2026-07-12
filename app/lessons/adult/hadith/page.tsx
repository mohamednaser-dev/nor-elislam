import { Suspense } from "react";
import HadithContant from "./HadithAdult";

export default function Page() {
  return (
    <Suspense fallback={<div>جاري التحميل...</div>}>
      <HadithContant />
    </Suspense>
  );
}
