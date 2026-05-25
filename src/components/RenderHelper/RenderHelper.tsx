import Image from "next/image";
// import { Decklist } from "../../organisms/Decklist";
// import TweetEmbed from "../TweetEmbed/TweetEmbed";
import type { Key } from "react";
import getYoutubeId from "@/lib/getYoutubeId";
import { ArticleBody, type ArticleBodyProps } from "../ArticleBody";
import { YoutubeRenderer } from "../YoutubeRenderer";

export const RenderAsset = (assetMap: any): any => {
  const RenderAssetFunction = (node: {
    data: { target: { sys: { id: number } } };
  }) => {
    const asset = assetMap.get(node.data.target.sys.id);
    if (!asset) {
      return null;
    }
    switch (asset.contentType) {
      case "image/png":
      case "image/jpeg":
        return (
          <Image
            src={asset.url}
            width={asset.width}
            height={asset.height}
            alt={asset.title}
            quality={75}
          />
        );
      default:
        return null;
    }
  };
  return RenderAssetFunction;
};

export const RenderEntry = (entryMap: any): any => {
  const RenderEntryFunction = (node: {
    data: { target: { sys: { id: number } } };
  }) => {
    const entry = entryMap.get(node.data.target.sys.id);
    if (!entry) {
      return null;
    }
    switch (entry.__typename) {
      case "Video": {
        const videoId = getYoutubeId(entry.url);
        if (!videoId) return null;
        return <YoutubeRenderer videoId={videoId} title={entry.title} />;
      }
      // case "Decklist":
      // return <Decklist list={entry.list} title={entry.title} />;
      // case "TwitterEmbed":
      //   return <TweetEmbed tweetId={entry.tweetId} />;
      default:
        return null;
    }
  };
  return RenderEntryFunction;
};

export const RenderBlock = () => {
  const RenderBlockFunction = (node: any, _children: any) => {
    const asset = node;
    if (!asset) {
      return null;
    }
    switch (asset.nodeType) {
      case "paragraph": {
        const block = asset.content.map(
          (child: ArticleBodyProps, index: Key | null | undefined) => {
            return <ArticleBody {...child} key={index} />;
          },
        );
        return <p>{block}</p>;
      }
      case "embedded-asset-block":
        return <RenderAsset assetMap={asset} />;
      default:
        return null;
    }
  };
  return RenderBlockFunction;
};
