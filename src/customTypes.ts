import type {
  AnnotationResponse,
  ApiColor,
  CodeBlockObjectResponse,
  PageIconRequest,
  RichTextItemRequest,
  BlockObjectRequest as SdkBlockObjectRequest,
} from "@notionhq/client";

export type Annotation = AnnotationResponse;
export type AnnotationForRequest = Partial<Annotation>;

export type BlockObjectRequest = SdkBlockObjectRequest;

// Internal: BlockObjectWithSingleLevelOfChildrenRequest from the Notion SDK.
// The SDK does not export it, so it is extracted from paragraph's children.
// This represents blocks that can appear as children of other blocks.
// Using this as the base for NotionBlock ensures that function return types
// are assignable to ChildBlockObject, enabling composition like:
//   paragraph("text", { children: [paragraph("inner")] })
type BlockObjectWithChildren = Exclude<
  Extract<BlockObjectRequest, { paragraph: any }>["paragraph"]["children"],
  undefined
>[0];

// Prefer the child-level variant for type compatibility.
// Fallback to BlockObjectRequest for top-level-only blocks (e.g. column, column_list).
export type NotionBlock<T extends string> = [
  Extract<BlockObjectWithChildren, { [key in T]: any }>,
] extends [never]
  ? Extract<BlockObjectRequest, { [key in T]: any }>
  : Extract<BlockObjectWithChildren, { [key in T]: any }>;

// Enums
export type Emoji = Extract<PageIconRequest, { emoji: any }>["emoji"];

export type Icon = Emoji | PageIconRequest;

export type RichTextForRequest = RichTextItemRequest;

export type MentionForRequest = Extract<
  RichTextItemRequest,
  { mention: any }
>["mention"];

export type Language = CodeBlockObjectResponse["code"]["language"];

export type TextColor = ApiColor;

// Extract the children block type from NotionBlock.
// Exclude `tab` because its type in BlockObjectRequestWithoutChildren (EmptyObject)
// is structurally incompatible with BlockObjectWithSingleLevelOfChildrenRequest
// (TabRequestWithTabItemChildren), which would break assignability between the
// two SDK-internal block type hierarchies.
export type ChildBlockObject = Exclude<
  Exclude<NotionBlock<"paragraph">["paragraph"]["children"], undefined>[0],
  { tab: any }
>;
