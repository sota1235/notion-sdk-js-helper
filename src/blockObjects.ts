import type {
  BlockObjectRequest,
  ChildBlockObject,
  Icon,
  Language,
  NotionBlock,
  TextColor,
} from "./customTypes.js";
import { DEFAULT_COLOR, type RichText, richText } from "./richTextObject.js";

type Text = string | RichText;
type TextForBlock = Text | Text[];

function iconFor(icon: Icon): Exclude<Icon, string> {
  return typeof icon === "string" ? { emoji: icon } : icon;
}

function forRichText(text: TextForBlock): RichText[] {
  if (Array.isArray(text)) {
    return text.map((t) => {
      if (typeof t === "string") {
        return richText(t);
      }

      return t;
    });
  }

  if (typeof text === "string") {
    return [richText(text)];
  }

  return [text];
}

// https://developers.notion.com/reference/block#paragraph-blocks
export const paragraph = (
  text: TextForBlock,
  options: {
    blockColor?: TextColor;
    icon?: Icon;
    children?: ChildBlockObject[];
  } = {},
): NotionBlock<"paragraph"> => ({
  type: "paragraph",
  paragraph: {
    rich_text: forRichText(text),
    color: options.blockColor ?? DEFAULT_COLOR,
    ...(options.icon === undefined ? {} : { icon: iconFor(options.icon) }),
    children: options.children ?? undefined,
  },
});

// https://developers.notion.com/reference/block#heading-one-blocks
export const heading1 = (
  text: TextForBlock,
  options: {
    blockColor?: TextColor;
    isToggleable?: boolean;
    children?: ChildBlockObject[];
  } = {},
): NotionBlock<"heading_1"> => ({
  type: "heading_1",
  heading_1: {
    rich_text: forRichText(text),
    color: options.blockColor ?? DEFAULT_COLOR,
    is_toggleable: options.isToggleable ?? false,
    children: options.children ?? undefined,
  },
});

// https://developers.notion.com/reference/block#heading-two-blocks
export const heading2 = (
  text: TextForBlock,
  options: {
    blockColor?: TextColor;
    isToggleable?: boolean;
    children?: ChildBlockObject[];
  } = {},
): NotionBlock<"heading_2"> => ({
  type: "heading_2",
  heading_2: {
    rich_text: forRichText(text),
    color: options.blockColor ?? DEFAULT_COLOR,
    is_toggleable: options.isToggleable ?? false,
    children: options.children,
  },
});

// https://developers.notion.com/reference/block#heading-three-blocks
export const heading3 = (
  text: TextForBlock,
  options: {
    blockColor?: TextColor;
    isToggleable?: boolean;
    children?: ChildBlockObject[];
  } = {},
): NotionBlock<"heading_3"> => ({
  type: "heading_3",
  heading_3: {
    rich_text: forRichText(text),
    color: options.blockColor ?? DEFAULT_COLOR,
    is_toggleable: options.isToggleable ?? false,
    children: options.children ?? undefined,
  },
});

// https://developers.notion.com/reference/block#heading-four-blocks
export const heading4 = (
  text: TextForBlock,
  options: {
    blockColor?: TextColor;
    isToggleable?: boolean;
    children?: ChildBlockObject[];
  } = {},
): NotionBlock<"heading_4"> => ({
  type: "heading_4",
  heading_4: {
    rich_text: forRichText(text),
    color: options.blockColor ?? DEFAULT_COLOR,
    is_toggleable: options.isToggleable ?? false,
    children: options.children ?? undefined,
  },
});

// https://developers.notion.com/reference/block#callout-blocks
export const callout = (
  text: TextForBlock,
  icon: Icon,
  options: {
    blockColor?: TextColor;
    children?: ChildBlockObject[];
  } = {},
): NotionBlock<"callout"> => ({
  type: "callout",
  callout: {
    rich_text: forRichText(text),
    icon: iconFor(icon),
    color: options.blockColor ?? DEFAULT_COLOR,
    children: options.children ?? undefined,
  },
});

// https://developers.notion.com/reference/block#quote-blocks
export const quote = (
  text: TextForBlock,
  options: {
    blockColor?: TextColor;
    children?: ChildBlockObject[];
  } = {},
): NotionBlock<"quote"> => ({
  type: "quote",
  quote: {
    rich_text: forRichText(text),
    color: options.blockColor ?? DEFAULT_COLOR,
    children: options.children ?? undefined,
  },
});

// https://developers.notion.com/reference/block#bulleted-list-item-blocks
export const bulletedListItem = (
  text: TextForBlock,
  options: {
    blockColor?: TextColor;
    children?: ChildBlockObject[];
  } = {},
): NotionBlock<"bulleted_list_item"> => ({
  type: "bulleted_list_item",
  bulleted_list_item: {
    rich_text: forRichText(text),
    color: options.blockColor ?? DEFAULT_COLOR,
    children: options.children ?? undefined,
  },
});

// https://developers.notion.com/reference/block#numbered-list-item-blocks
export const numberedListItem = (
  text: TextForBlock,
  options: {
    blockColor?: TextColor;
    children?: ChildBlockObject[];
  } = {},
): NotionBlock<"numbered_list_item"> => ({
  type: "numbered_list_item",
  numbered_list_item: {
    rich_text: forRichText(text),
    color: options.blockColor ?? DEFAULT_COLOR,
    children: options.children ?? undefined,
  },
});

// https://developers.notion.com/reference/block#to-do-blocks
export const todo = (
  text: TextForBlock,
  options: {
    checked?: boolean;
    blockColor?: TextColor;
    children?: ChildBlockObject[];
  } = {},
): NotionBlock<"to_do"> => ({
  type: "to_do",
  to_do: {
    rich_text: forRichText(text),
    checked: !!options.checked,
    color: options.blockColor ?? DEFAULT_COLOR,
    children: options.children ?? undefined,
  },
});

// https://developers.notion.com/reference/block#toggle-blocks
export const toggle = (
  text: TextForBlock,
  options: {
    blockColor?: TextColor;
    children?: ChildBlockObject[];
  } = {},
): NotionBlock<"toggle"> => ({
  type: "toggle",
  toggle: {
    rich_text: forRichText(text),
    color: options.blockColor ?? DEFAULT_COLOR,
    children: options.children ?? undefined,
  },
});

// https://developers.notion.com/reference/block#code-blocks
export const code = (
  text: TextForBlock,
  language: Language,
  options: { captions?: RichText[] } = {},
): NotionBlock<"code"> => ({
  type: "code",
  code: {
    rich_text: forRichText(text),
    language,
    ...(options.captions === undefined ? {} : { caption: options.captions }),
  },
});

// ID of a file uploaded with the File Upload API
// https://developers.notion.com/reference/file-upload
type FileUploadSource = { fileUploadId: string };

function mediaSource(source: string | FileUploadSource) {
  if (typeof source === "string") {
    return { external: { url: source } };
  }

  return {
    type: "file_upload",
    file_upload: { id: source.fileUploadId },
  } as const;
}

// https://developers.notion.com/reference/block#embed-blocks
export const embed = (
  source: string | FileUploadSource,
  options: {
    captions?: RichText[];
  } = {},
): NotionBlock<"embed"> => ({
  type: "embed",
  embed:
    typeof source === "string"
      ? {
          url: source,
          caption: options.captions,
        }
      : {
          type: "file_upload",
          file_upload: {
            id: source.fileUploadId,
          },
          caption: options.captions,
        },
});

// https://developers.notion.com/reference/block#image-blocks
export const image = (
  source: string | FileUploadSource,
  options: {
    captions?: RichText[];
  } = {},
): NotionBlock<"image"> => ({
  type: "image",
  image: {
    ...mediaSource(source),
    caption: options.captions,
  },
});

// https://developers.notion.com/reference/block#video-blocks
export const video = (
  source: string | FileUploadSource,
  options: {
    captions?: RichText[];
  } = {},
): NotionBlock<"video"> => ({
  type: "video",
  video: {
    ...mediaSource(source),
    caption: options.captions,
  },
});

// https://developers.notion.com/reference/block#file-blocks
export const file = (
  source: string | FileUploadSource,
  options: { captions?: RichText[]; name?: string } = {},
): NotionBlock<"file"> => ({
  type: "file",
  file: {
    ...mediaSource(source),
    caption: options.captions,
    ...(options.name === undefined ? {} : { name: options.name }),
  },
});

// https://developers.notion.com/reference/block#pdf-blocks
export const pdf = (
  source: string | FileUploadSource,
  options: { captions?: RichText[] } = {},
): NotionBlock<"pdf"> => ({
  type: "pdf",
  pdf: {
    ...mediaSource(source),
    caption: options.captions,
  },
});

// https://developers.notion.com/reference/block#audio-blocks
export const audio = (
  source: string | FileUploadSource,
  options: { captions?: RichText[] } = {},
): NotionBlock<"audio"> => ({
  type: "audio",
  audio: {
    ...mediaSource(source),
    caption: options.captions,
  },
});

// https://developers.notion.com/reference/block#bookmark-blocks
export const bookmark = (
  url: string,
  options: {
    captions?: RichText[];
  } = {},
): NotionBlock<"bookmark"> => ({
  type: "bookmark",
  bookmark: {
    url,
    caption: options.captions,
  },
});

// https://developers.notion.com/reference/block#equation-blocks
export const equation = (expression: string): NotionBlock<"equation"> => ({
  type: "equation",
  equation: {
    expression,
  },
});

// https://developers.notion.com/reference/block#divider-blocks
export const divider = (): NotionBlock<"divider"> => ({
  type: "divider",
  divider: {},
});

// https://developers.notion.com/reference/block#table-of-contents-blocks
export const tableOfContents = (
  blockColor?: TextColor,
): NotionBlock<"table_of_contents"> => ({
  type: "table_of_contents",
  table_of_contents: {
    color: blockColor ?? DEFAULT_COLOR,
  },
});

// https://developers.notion.com/reference/block#breadcrumb-blocks
export const breadcrumb = (): NotionBlock<"breadcrumb"> => ({
  type: "breadcrumb",
  breadcrumb: {},
});

// https://developers.notion.com/reference/block#column-list-and-column-blocks
export const columnList = (
  children: NotionBlock<"column">[],
): NotionBlock<"column_list"> => ({
  type: "column_list",
  column_list: {
    children,
  },
});

// https://developers.notion.com/reference/block#column-list-and-column-blocks
export const column = (
  children: ChildBlockObject[],
  options: { widthRatio?: number } = {},
): NotionBlock<"column"> => ({
  type: "column",
  column: {
    children,
    ...(options.widthRatio === undefined
      ? {}
      : { width_ratio: options.widthRatio }),
  },
});

// Tab blocks are only typed for the top level by the SDK, so tab() returns
// the top-level type and cannot be used as a child of other blocks.
type TabBlock = Extract<BlockObjectRequest, { tab: any }>;
type TabItemChild = Exclude<
  TabBlock["tab"]["children"][number]["paragraph"]["children"],
  undefined
>[number];

// Each item is a tab: title is the tab label, children are the tab contents.
export type TabItem = {
  title: TextForBlock;
  icon?: Icon;
  children?: TabItemChild[];
};

export const tab = (items: TabItem[]): TabBlock => ({
  type: "tab",
  tab: {
    children: items.map((item) => ({
      type: "paragraph",
      paragraph: {
        rich_text: forRichText(item.title),
        ...(item.icon === undefined ? {} : { icon: iconFor(item.icon) }),
        children: item.children,
      },
    })),
  },
});

// https://developers.notion.com/reference/block#template-blocks
export const template = (
  text: TextForBlock,
  children: ChildBlockObject[],
): NotionBlock<"template"> => ({
  type: "template",
  template: {
    rich_text: forRichText(text),
    children,
  },
});

// https://developers.notion.com/reference/block#link-to-page-blocks
// A string is treated as a page ID.
type LinkTarget = string | { databaseId: string } | { commentId: string };

function linkTarget(target: LinkTarget) {
  if (typeof target === "string") {
    return { page_id: target };
  }

  if ("databaseId" in target) {
    return { type: "database_id", database_id: target.databaseId } as const;
  }

  return { type: "comment_id", comment_id: target.commentId } as const;
}

export const linkToPage = (
  target: LinkTarget,
): NotionBlock<"link_to_page"> => ({
  type: "link_to_page",
  link_to_page: linkTarget(target),
});

// https://developers.notion.com/reference/block#synced-block-blocks
export const syncedBlock = (
  blockId: string | undefined,
  children?: ChildBlockObject[],
): NotionBlock<"synced_block"> => {
  const syncedFrom =
    blockId !== undefined
      ? {
          block_id: blockId,
        }
      : null;
  return {
    type: "synced_block",
    synced_block: {
      synced_from: syncedFrom,
      children: children ?? undefined,
    },
  };
};

// https://developers.notion.com/reference/block#table-blocks
export const table = (
  width: number,
  children: NotionBlock<"table_row">[],
  options: {
    has_column_header?: boolean;
    has_row_header?: boolean;
  } = {},
): NotionBlock<"table"> => ({
  type: "table",
  table: {
    table_width: width,
    children,
    has_column_header: !!options.has_column_header,
    has_row_header: !!options.has_row_header,
  },
});

// https://developers.notion.com/reference/block#table-row-blocks
export const tableRow = (texts: TextForBlock[]): NotionBlock<"table_row"> => ({
  type: "table_row",
  table_row: {
    cells: texts.map((text) => forRichText(text)),
  },
});
