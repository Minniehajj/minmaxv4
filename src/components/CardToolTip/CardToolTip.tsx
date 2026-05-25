"use client";
import * as Tooltip from "@radix-ui/react-tooltip";
import clsx from "clsx";
import Image, { type ImageProps } from "next/image";
import { type FC, useCallback, useState } from "react";
import { type Card, Cards } from "scryfall-api";
import type { CardToolTipProps } from ".";

const CardImage = ({ src, alt, onLoad }: ImageProps) => {
  return <Image src={src} alt={alt} width={248} height={346} onLoad={onLoad} />;
};

export const CardToolTip: FC<CardToolTipProps> = ({
  amount,
  name,
  ...props
}) => {
  const [tooltipOpen, setTooltipOpen] = useState<boolean>(false);
  const [data, setData] = useState<Card | undefined>(undefined);
  const isLoading = tooltipOpen && !data;

  const fetchData = useCallback(async () => {
    const card = await Cards.byName(name, true);
    setData(card);
    return card;
  }, [name]);

  return (
    <Tooltip.Provider delayDuration={0}>
      <Tooltip.Root
        open={tooltipOpen}
        onOpenChange={(open) => {
          setTooltipOpen(open);
          if (open) void fetchData();
        }}
      >
        <Tooltip.Trigger asChild>
          <button
            type="button"
            className={clsx(
              `${props.className} text-theme-blue-dark dark:text-theme-blue`,
              isLoading ? "hover:cursor-wait" : "hover:cursor-auto",
            )}
          >
            {amount && <span>{amount} </span>}
            <span>{name}</span>
          </button>
        </Tooltip.Trigger>

        <Tooltip.Content className="rounded-sm">
          {data?.image_uris && (
            <CardImage src={data.image_uris.png} alt={data.name} />
          )}
          {data?.card_faces && (
            <CardImage
              src={data.card_faces[0]?.image_uris?.png || ""}
              alt={data.name}
            />
          )}
          <Tooltip.Arrow />
        </Tooltip.Content>
      </Tooltip.Root>
    </Tooltip.Provider>
  );
};
