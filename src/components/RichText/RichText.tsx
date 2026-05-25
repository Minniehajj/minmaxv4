import { BLOCKS, type NodeData } from "@contentful/rich-text-types";
import { ArticleBodyFromJSON } from "../ArticleBody";
import { RenderAsset, RenderBlock, RenderEntry } from "../RenderHelper";

export const RichText = (post: NodeData) => {
  // create an asset map
  const assetMap = new Map();
  const entryMap = new Map();
  const blockMap = new Map();
  // loop through the block linked entries and add them to the map
  post?.links?.entries?.block.forEach((entry: any) => {
    entryMap.set(entry?.sys?.id, entry);
  });
  // loop through the linked assets and add them to a map
  post?.links?.assets.block.forEach((asset: any) => {
    assetMap.set(asset?.sys?.id, asset);
  });

  if (post?.json?.content) {
    post.json.content.forEach((block: any) => {
      blockMap.set(block?.data?.target?.sys?.id, block);
    });
  } else {
    post.forEach((block: any) => {
      blockMap.set(block?.data?.target?.sys?.id, block);
    });
  }

  return {
    renderNode: {
      [BLOCKS.EMBEDDED_ASSET]: RenderAsset(assetMap),
      [BLOCKS.EMBEDDED_ENTRY]: RenderEntry(entryMap),
      [BLOCKS.PARAGRAPH]: RenderBlock(),
      linkReference: RenderBlock(),
      [BLOCKS.HEADING_1]: (_node: any, children: any) => (
        <h1>
          <ArticleBodyFromJSON>{children}</ArticleBodyFromJSON>
        </h1>
      ),
      [BLOCKS.HEADING_2]: (_node: any, children: any) => (
        <h2>
          <ArticleBodyFromJSON>{children}</ArticleBodyFromJSON>
        </h2>
      ),
      [BLOCKS.HEADING_3]: (_node: any, children: any) => (
        <h3>
          <ArticleBodyFromJSON>{children}</ArticleBodyFromJSON>
        </h3>
      ),
      [BLOCKS.HEADING_4]: (_node: any, children: any) => <h4>{children}</h4>,
      [BLOCKS.HEADING_5]: (_node: any, children: any) => <h5>{children}</h5>,
      [BLOCKS.HEADING_6]: (_node: any, children: any) => <h6>{children}</h6>,
      [BLOCKS.LIST_ITEM]: (_node: any, children: any) => <li>{children}</li>,
      [BLOCKS.QUOTE]: (_node: any, children: any) => (
        <blockquote>{children}</blockquote>
      ),
      [BLOCKS.UL_LIST]: (_node: any, children: any) => <ul>{children}</ul>,
      [BLOCKS.OL_LIST]: (_node: any, children: any) => <ol>{children}</ol>,
      [BLOCKS.HR]: () => <hr />,
    },
  };
};
