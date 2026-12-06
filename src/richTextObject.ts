import type { TextRichTextItemResponse } from "@notionhq/client";
import type {
  Annotation,
  AnnotationForRequest,
  MentionForRequest,
  RichTextForRequest,
  TextColor,
} from "./customTypes.js";

export const DEFAULT_COLOR: TextColor = "default";

// Omitted annotations fall back to the Notion API defaults.
function annotationsFor(annotation: AnnotationForRequest | undefined) {
  return annotation === undefined ? {} : { annotations: annotation };
}

// https://developers.notion.com/reference/rich-text
export type RichText = ReturnType<typeof richText>;

export const richText = (
  text: string,
  annotation?: AnnotationForRequest,
  link?: string | undefined,
): RichTextForRequest => ({
  type: "text",
  text: {
    content: text,
    link: link === undefined ? null : linkObject(link),
  },
  ...annotationsFor(annotation),
});

// https://developers.notion.com/reference/rich-text#mention
export const mention = (
  target: MentionForRequest,
  annotation?: AnnotationForRequest,
): RichTextForRequest => ({
  type: "mention",
  mention: target,
  ...annotationsFor(annotation),
});

// https://developers.notion.com/reference/rich-text#equation
export const equation = (
  expression: string,
  annotation?: AnnotationForRequest,
): RichTextForRequest => ({
  type: "equation",
  equation: {
    expression,
  },
  ...annotationsFor(annotation),
});

// https://developers.notion.com/reference/rich-text#link-objects
export type LinkObject = Exclude<
  TextRichTextItemResponse["text"]["link"],
  null
>;
export const linkObject = (link: string): LinkObject => ({
  url: link,
});

// https://developers.notion.com/reference/rich-text#annotations
export const defaultAnnotation: Annotation = {
  bold: false,
  italic: false,
  strikethrough: false,
  underline: false,
  code: false,
  color: "default",
};

export const annotation = (options: {
  bold?: boolean;
  italic?: boolean;
  strikethrough?: boolean;
  underline?: boolean;
  code?: boolean;
  color?: TextColor;
}): Annotation => ({
  bold: options.bold ?? false,
  italic: options.italic ?? false,
  strikethrough: options.strikethrough ?? false,
  underline: options.underline ?? false,
  code: options.code ?? false,
  color: options.color ?? "default",
});
