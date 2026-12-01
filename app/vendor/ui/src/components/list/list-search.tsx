import { IconMagnifierOutline18 } from "nucleo-ui-outline-18";

import { Input } from "../input/input";
import type { InputProps } from "../input/input";

export function ListSearch(props: InputProps & { leading?: never }) {
  return (
    <Input
      aria-label="Search"
      placeholder="Search"
      {...props}
      leading={<IconMagnifierOutline18 aria-hidden strokeWidth={1.7} />}
    />
  );
}
