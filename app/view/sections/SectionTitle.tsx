"use client";

import { HorizontalTitle } from "@/app/view/sections/HorizontalTitle";

export function SectionTitle({ titleText, pullUp = false }: { titleText: string; pullUp?: boolean }) {
  return <HorizontalTitle text={titleText} pullUp={pullUp} />;
}
