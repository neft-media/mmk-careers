import type { ReactNode } from "react";

export function PersonHeading({
  name,
  role,
}: {
  name: ReactNode;
  role: ReactNode;
}) {
  return (
    <hgroup data-reveal className="text-center flex flex-col gap-2">
      <h3 className="font-gpn-condensed text-2xl uppercase leading-none">
        {name}
      </h3>
      <p className="max-w-lg mx-auto leading-none">{role}</p>
    </hgroup>
  );
}
