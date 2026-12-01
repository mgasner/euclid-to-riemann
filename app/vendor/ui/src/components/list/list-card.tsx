import { IconPlusOutline18 } from "nucleo-ui-outline-18";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { useId } from "react";

import { Button } from "../button/button";
import { Card } from "../card/card";
import { ListHeader, ListItems } from "./list-items";
import { ListRoot, ListStatus } from "./list-layout";
import { ListPrimaryAction } from "./list-primary-action";
import { ListRow } from "./list-row";
import { ListCell } from "./list-row-slots";
import { ListText } from "./list-text";

type ListCardLabel =
  | { title: string; "aria-label"?: string }
  | { title?: never; "aria-label": string };

type ListCardProps = Omit<ComponentProps<"div">, "title" | "aria-label"> &
  ListCardLabel & {
    description?: ReactNode;
    addAction?: { label: string; description?: string; onClick: () => void; disabled?: boolean };
    empty?: boolean;
    emptyMessage?: string;
    headerAction?: ReactNode;
    toolbar?: ReactNode;
    columns?: string;
    columnHeader?: ReactNode;
    minWidth?: CSSProperties["minWidth"];
    density?: "card" | "compact";
  };

export function ListCard({
  title,
  description,
  addAction,
  headerAction,
  toolbar,
  columns,
  columnHeader,
  minWidth,
  density = "card",
  children,
  empty = false,
  emptyMessage = "No items.",
  ...props
}: ListCardProps) {
  const titleId = useId();
  const hasHeader = [title, description, addAction, headerAction].some(
    (part) => part !== undefined,
  );
  const labelProps =
    title === undefined ? { "aria-label": props["aria-label"] } : { "aria-labelledby": titleId };
  return (
    <Card {...props}>
      <ListRoot {...labelProps}>
        {hasHeader ? (
          <div
            data-header-only={
              (empty && addAction !== undefined && toolbar === undefined) || undefined
            }
            className="flex min-w-0 items-center justify-between gap-3 border-b border-neutral-subtle p-4 data-header-only:border-b-0"
          >
            <div className="min-w-0 flex-1">
              {title === undefined ? null : (
                <h2 id={titleId} className="text-base text-neutral-strong">
                  {title}
                </h2>
              )}
              {description === undefined ? null : (
                <div className="text-base text-neutral-subtle">{description}</div>
              )}
            </div>
            {addAction === undefined ? null : (
              <Button
                leading={<IconPlusOutline18 aria-hidden />}
                size="sm"
                variant="outline"
                disabled={addAction.disabled}
                onClick={addAction.onClick}
              >
                {addAction.label}
              </Button>
            )}
            {headerAction}
          </div>
        ) : null}
        {toolbar === undefined ? null : <div className="px-4 py-2">{toolbar}</div>}
        {empty && addAction === undefined ? <ListStatus>{emptyMessage}</ListStatus> : null}
        {empty ? null : (
          <div className="overflow-x-auto">
            <ListItems
              {...labelProps}
              columns={columns}
              density={density}
              separator="none"
              style={{ minWidth }}
            >
              {columnHeader === undefined ? null : <ListHeader>{columnHeader}</ListHeader>}
              <div
                className="flex flex-col gap-(--list-row-gap)"
                role={columns === undefined ? "presentation" : "rowgroup"}
              >
                {children}
              </div>
            </ListItems>
          </div>
        )}
        {addAction === undefined || empty ? null : (
          <div className="border-t border-neutral-subtle">
            <ListItems density={density} separator="none" className="w-full" role="presentation">
              <ListCardRow
                role="presentation"
                title={addAction.label}
                description={addAction.description}
                media={
                  <div className="flex size-8 items-center justify-center rounded-lg bg-tint text-neutral-subtle">
                    <IconPlusOutline18 />
                  </div>
                }
                action={
                  <ListPrimaryAction
                    aria-label={addAction.label}
                    disabled={addAction.disabled}
                    onClick={addAction.onClick}
                  />
                }
              />
            </ListItems>
          </div>
        )}
      </ListRoot>
    </Card>
  );
}

type ListCardRowProps = Omit<ComponentProps<"div">, "title"> & {
  compact?: boolean;
  selected?: boolean;
  title: ReactNode;
  description?: ReactNode;
  media?: ReactNode;
  titleAdornment?: ReactNode;
  trailing?: ReactNode;
  action?: ReactNode;
};

export function ListCardRow({
  compact = false,
  title,
  description,
  media,
  titleAdornment,
  trailing,
  action,
  ...props
}: ListCardRowProps) {
  return (
    <ListRow
      data-compact={compact || undefined}
      className="data-compact:group-data-[density=card]/list-items:min-h-11"
      {...props}
    >
      <ListCell grow action={action}>
        {media === undefined ? null : (
          <div className="flex size-8 shrink-0 items-center justify-center [&>svg]:size-4">
            {media}
          </div>
        )}
        <ListText
          compact
          title={
            titleAdornment === undefined ? (
              title
            ) : (
              <div className="flex min-w-0 items-center gap-2">
                <span className="truncate">{title}</span>
                <span className="shrink-0">{titleAdornment}</span>
              </div>
            )
          }
          description={description}
        />
      </ListCell>
      {trailing === undefined || trailing === null ? null : (
        <ListCell align="right">{trailing}</ListCell>
      )}
    </ListRow>
  );
}
