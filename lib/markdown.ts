import { toString } from "hast-util-to-string";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeRaw from "rehype-raw";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { visit } from "unist-util-visit";
import type { Element, ElementContent, Root } from "hast";
import { readExercise, readImageCard, readYesNo, type ExerciseQuestion } from "@/lib/blocks";
import { headingPlainText, slugify } from "@/lib/posts";

function rehypeDocument() {
  return (tree: Root) => {
    const counts = new Map<string, number>();
    let exerciseIndex = 0;

    visit(tree, "element", (node: Element, index, parent) => {
      if (!parent || typeof index !== "number") return;

      if (node.tagName === "pre") {
        const custom = customFromPre(node, () => exerciseIndex++);
        if (custom) parent.children[index] = custom;
        return;
      }

      if ((node.tagName === "h2" || node.tagName === "h3") && !node.properties.id) {
        const text = headingPlainText(toString(node));
        const base = slugify(text);
        const count = counts.get(base) ?? 0;
        counts.set(base, count + 1);
        node.properties.id = count === 0 ? base : `${base}-${count}`;
      }

      if (node.tagName !== "table") return;
      if (parent.type === "element" && parent.tagName === "div") return;

      parent.children[index] = {
        type: "element",
        tagName: "div",
        properties: { className: ["table-wrap"] },
        children: [node],
      };
    });
  };
}

function customFromPre(node: Element, nextExercise: () => number): Element | null {
  const code = codeElement(node);
  if (!code) return null;
  const classes = classList(code);
  if (classes.includes("language-yesno")) return yesNoElement(toString(code));
  if (classes.includes("language-exercise")) return exerciseElement(toString(code), nextExercise());
  if (classes.includes("language-page")) return pageElement(toString(code));
  if (classes.includes("language-imagecard")) return imageCardElement(toString(code));
  return null;
}

function codeElement(node: Element) {
  return node.children.find((child): child is Element => child.type === "element" && child.tagName === "code");
}

function classList(node: Element) {
  const className = node.properties?.className;
  return Array.isArray(className) ? className.map(String) : [String(className ?? "")];
}

function yesNoElement(source: string): Element | null {
  const exercise = readYesNo(source);
  if (!exercise) return null;

  const answer = exercise.answer === "yes" ? "Yes" : "No";
  return {
    type: "element",
    tagName: "section",
    properties: { className: ["yesno"] },
    children: [
      element("p", ["yesno-q"], [{ type: "text", value: exercise.question }]),
      element("p", ["yesno-choices"], [{ type: "text", value: "Yes or no" }]),
      {
        type: "element",
        tagName: "details",
        properties: {},
        children: [
          element("summary", [], [{ type: "text", value: "Show answer" }]),
          element("p", [], [{ type: "text", value: explanationText(answer, exercise.explanation) }]),
        ],
      },
    ],
  };
}

function exerciseElement(source: string, index: number): Element | null {
  const exercise = readExercise(source);
  if (!exercise) return null;
  const questions = exercise.questions.filter((question) => question.prompt.trim());
  if (questions.length === 0) {
    return element("section", ["exercise"], [
      element("p", ["exercise-kicker"], [text("Exercise")]),
      element("p", ["exercise-empty"], [text("This exercise has no questions yet.")]),
    ]);
  }

  return {
    type: "element",
    tagName: "section",
    properties: { className: ["exercise"], "data-exercise": "" },
    children: [
      element("p", ["exercise-kicker"], [text("Exercise")]),
      ...(exercise.title.trim() ? [element("p", ["exercise-title"], [text(exercise.title.trim())])] : []),
      element("p", ["exercise-status"], [text(`0 of ${questions.length} answered`)]),
      {
        type: "element",
        tagName: "ol",
        properties: { className: ["exercise-questions"] },
        children: questions.map((question, questionIndex) => questionElement(question, index, questionIndex)),
      },
      button("exercise-review", "Review", { disabled: true }),
      button("exercise-again", "Try again", { hidden: true }),
    ],
  };
}

function questionElement(question: ExerciseQuestion, exerciseIndex: number, questionIndex: number): Element {
  const name = `exercise-${exerciseIndex}-q-${questionIndex}`;
  const children: ElementContent[] = [
    element("p", ["exercise-prompt"], [text(question.prompt.trim())]),
    {
      type: "element",
      tagName: "div",
      properties: { className: ["exercise-choices"], role: "radiogroup", ariaLabel: question.prompt.trim() },
      children: question.choices.map((choice, choiceIndex) =>
        element("label", ["exercise-choice"], [
          {
            type: "element",
            tagName: "input",
            properties: { type: "radio", name, value: String(choiceIndex) },
            children: [],
          },
          element("span", [], [text(choice.trim() || `Option ${choiceIndex + 1}`)]),
        ]),
      ),
    },
    element("p", ["exercise-result"], [text("")], { hidden: true }),
  ];
  if (question.explanation.trim()) {
    children.push(element("p", ["exercise-explain"], [text(question.explanation.trim())], { hidden: true }));
  }
  return {
    type: "element",
    tagName: "li",
    properties: { className: ["exercise-question"], "data-answer": String(question.answer) },
    children,
  };
}

function button(className: string, label: string, properties: { disabled?: boolean; hidden?: boolean }): Element {
  return {
    type: "element",
    tagName: "button",
    properties: { type: "button", className: [className], ...properties },
    children: [text(label)],
  };
}

function text(value: string): ElementContent {
  return { type: "text", value };
}

function pageElement(source: string): Element {
  const title = source.trim().split("\n")[0]?.trim() || "Next page";
  const id = slugify(title) || "page";
  return element("h2", ["lesson-page-title"], [text(title)], { id });
}

function imageCardElement(source: string): Element | null {
  const card = readImageCard(source);
  if (!card) return null;
  const children: ElementContent[] = [];
  if (card.src.trim()) {
    children.push({
      type: "element",
      tagName: "img",
      properties: { src: card.src.trim(), alt: card.alt },
      children: [],
    });
  }
  children.push(
    element("span", ["image-card-copy"], [
      ...(card.title.trim()
        ? [element("span", ["image-card-title"], [{ type: "text", value: card.title }])]
        : []),
      ...(card.text.trim()
        ? [element("span", ["image-card-text"], [{ type: "text", value: card.text }])]
        : []),
    ]),
  );
  const href = card.href.trim();
  const className = ["image-card", card.src.trim() ? "has-image" : ""].filter(Boolean);
  if (href && !/^\s*javascript:/i.test(href)) {
    return {
      type: "element",
      tagName: "a",
      properties: { className, href },
      children,
    };
  }
  return { type: "element", tagName: "article", properties: { className }, children };
}

const removedTags = new Set(["script", "iframe", "object", "embed", "style", "link", "meta", "base", "form"]);

function rehypeSanitize() {
  return (tree: Root) => {
    visit(tree, "element", (node, index, parent) => {
      if (!parent || typeof index !== "number") return;
      if (removedTags.has(node.tagName)) {
        parent.children.splice(index, 1);
        return index;
      }
      const properties = node.properties ?? {};
      for (const key of Object.keys(properties)) {
        if (/^on/i.test(key)) delete properties[key];
      }
      if (typeof properties.href === "string" && /^\s*javascript:/i.test(properties.href)) delete properties.href;
      if (typeof properties.src === "string" && /^\s*javascript:/i.test(properties.src)) delete properties.src;
      if (properties.style != null) {
        const raw = Array.isArray(properties.style) ? properties.style.join(";") : String(properties.style);
        const cleaned = cleanStyle(raw);
        if (cleaned && node.tagName === "span") properties.style = cleaned;
        else delete properties.style;
      }
    });
  };
}

function cleanStyle(style: string) {
  const parts: string[] = [];
  for (const chunk of style.split(";")) {
    const splitAt = chunk.indexOf(":");
    if (splitAt < 0) continue;
    const prop = chunk.slice(0, splitAt).trim().toLowerCase();
    const value = chunk.slice(splitAt + 1).trim();
    if (!value || /url\s*\(|expression|javascript:|@import/i.test(value)) continue;
    if (prop === "color" && /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(value)) parts.push(`color: ${value}`);
    if (prop === "font-size" && /^\d+(?:\.\d+)?(?:px|rem|em)$/.test(value)) parts.push(`font-size: ${value}`);
    if (prop === "font-family" && /^[a-z0-9 ,"'-]+$/i.test(value)) parts.push(`font-family: ${value}`);
    if (prop === "font-weight" && /^(?:normal|bold|[1-9]00)$/.test(value)) parts.push(`font-weight: ${value}`);
    if (prop === "font-style" && /^(?:normal|italic)$/.test(value)) parts.push(`font-style: ${value}`);
    if (prop === "text-decoration" && /^(?:none|underline)$/.test(value)) parts.push(`text-decoration: ${value}`);
  }
  return parts.join("; ");
}

function explanationText(answer: string, explanation: string) {
  const note = explanation.trim();
  return note ? `${answer}. ${note}` : `${answer}.`;
}

function element(
  tagName: string,
  className: string[],
  children: ElementContent[],
  properties: Record<string, string | number | boolean> = {},
): Element {
  return {
    type: "element",
    tagName,
    properties: { ...(className.length > 0 ? { className } : {}), ...properties },
    children,
  };
}

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeRaw)
  .use(rehypeSanitize)
  .use(rehypeDocument)
  .use(rehypePrettyCode, {
    theme: {
      light: "min-light",
      dark: "night-owl",
    },
    keepBackground: true,
  })
  .use(rehypeStringify);

function prepareMarkdown(markdown: string) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const out: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();

    if (trimmed.startsWith("|")) {
      out.push(trimmed);
      continue;
    }

    const latex = latexLineToFormula(trimmed);
    if (latex) {
      out.push("", `<p class="post-formula">${latex}</p>`, "");
      continue;
    }

    if (isNumericEquation(trimmed)) {
      out.push("", `<p class="post-formula post-formula--numeric">${formatEquation(trimmed)}</p>`, "");
      continue;
    }

    out.push(line);
  }

  return out.join("\n");
}

function latexLineToFormula(line: string) {
  if (!/\\text\{|\\boxed\{/.test(line)) return null;
  const plain = line
    .replace(/\\boxed\{([^}]*)\}/g, "$1")
    .replace(/\\text\{([^}]*)\}/g, "$1")
    .replace(/\s*-\s*/g, " − ")
    .replace(/\s+/g, " ")
    .trim();
  return plain || null;
}

function isNumericEquation(line: string) {
  if (!line || line.includes("|") || line.startsWith("#")) return false;
  if (/^[A-Za-z]/.test(line)) return false;
  return /^[\d,]+(\s*[-+−]\s*[\d,]+)*\s*=\s*[\d,]+(\s*\+\s*[\d,]+)*$/.test(line);
}

function formatEquation(line: string) {
  return line.replace(/\s*-\s*/g, " − ").replace(/\s+/g, " ").trim();
}

export async function renderMarkdown(markdown: string) {
  const file = await processor.process(prepareMarkdown(markdown));
  return String(file);
}
