"use client";

import { useRouter } from "next/navigation";

const useGoToStage = () => {
  const router = useRouter();

  const goToStage = (type: "kids" | "middle" | "advanced") => {
    router.push(`/stage/${type}`);
  };

  return { goToStage };
};

export default useGoToStage;
