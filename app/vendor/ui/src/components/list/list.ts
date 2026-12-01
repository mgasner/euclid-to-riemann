import { ListCard, ListCardRow } from "./list-card";
import { ListColumnResize } from "./list-column-resize";
import { ListItems, ListHeader, ListTable } from "./list-items";
import {
  ListRoot,
  ListToolbar,
  ListToolbarTitle,
  ListFooter,
  ListStatus,
  ListViewport,
} from "./list-layout";
import { ListPrimaryAction } from "./list-primary-action";
import { ListRow } from "./list-row";
import {
  ListContent,
  ListCell,
  ListControl,
  ListTrailing,
  ListMetadata,
  ListRowActions,
  ListMedia,
} from "./list-row-slots";
import { ListSearch } from "./list-search";
import { ListGroup, ListSection, ListSectionHeader } from "./list-section";
import { ListText, ListTitle } from "./list-text";

export const List = {
  Card: ListCard,
  CardRow: ListCardRow,
  Cell: ListCell,
  ColumnResize: ListColumnResize,
  Content: ListContent,
  Control: ListControl,
  Footer: ListFooter,
  Group: ListGroup,
  Header: ListHeader,
  Items: ListItems,
  Media: ListMedia,
  Metadata: ListMetadata,
  PrimaryAction: ListPrimaryAction,
  Root: ListRoot,
  Row: ListRow,
  RowActions: ListRowActions,
  Search: ListSearch,
  Section: ListSection,
  SectionHeader: ListSectionHeader,
  Status: ListStatus,
  Table: ListTable,
  Text: ListText,
  Title: ListTitle,
  Toolbar: ListToolbar,
  ToolbarTitle: ListToolbarTitle,
  Trailing: ListTrailing,
  Viewport: ListViewport,
};
