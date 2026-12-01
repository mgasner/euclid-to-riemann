import { TabsContent } from "./tabs-content";
import { TabsLabel } from "./tabs-label";
import { TabsList } from "./tabs-list";
import { TabsRoot } from "./tabs-root";
import { TabsTrigger } from "./tabs-trigger";

export const Tabs = {
  Content: TabsContent,
  Label: TabsLabel,
  List: TabsList,
  Root: TabsRoot,
  Trigger: TabsTrigger,
};

export type { TabsContentProps } from "./tabs-content";
export type { TabsLabelProps } from "./tabs-label";
export type {
  TabsListLabelMode,
  TabsListLayout,
  TabsListProps,
  TabsListSize,
  TabsListVariant,
} from "./tabs-list";
export type { TabsRootProps } from "./tabs-root";
export type { TabsTriggerProps } from "./tabs-trigger";
