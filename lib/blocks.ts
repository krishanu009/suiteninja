export type MarkdownBlock = { type: "markdown"; text: string };
export type HeadingBlock = { type: "heading"; level: 2 | 3; text: string };
export type TableBlock = { type: "table"; headers: string[]; rows: string[][] };
export type CodeBlock = { type: "code"; language: string; code: string };
export type YesNoBlock = {
  type: "yesno";
  question: string;
  answer: "yes" | "no";
  explanation: string;
};
export type ImageBlock = { type: "image"; src: string; alt: string; href: string };
export type CardBlock = { type: "card"; src: string; alt: string; href: string; title: string; text: string };
export type PageBlock = { type: "page"; title: string };
export type ExerciseQuestion = {
  prompt: string;
  choices: string[];
  answer: number;
  explanation: string;
};
export type ExerciseBlock = {
  type: "exercise";
  title: string;
  questions: ExerciseQuestion[];
};
export type Block = MarkdownBlock | HeadingBlock | TableBlock | CodeBlock | YesNoBlock | ImageBlock | CardBlock | ExerciseBlock | PageBlock;

export function parseBlocks(markdown: string): Block[] {
  const lines = markdown.replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n");
  const blocks: Block[] = [];
  let index = 0;

  while (index < lines.length) {
    if (lines[index].trim() === "") {
      index += 1;
      continue;
    }

    if (lines[index].startsWith("```")) {
      const language = lines[index].slice(3).trim();
      const body: string[] = [];
      index += 1;
      while (index < lines.length && !lines[index].startsWith("```")) {
        body.push(lines[index]);
        index += 1;
      }
      if (index < lines.length) index += 1;
      const code = body.join("\n");
      if (language === "yesno") {
        const exercise = readYesNo(code);
        blocks.push(exercise ?? { type: "code", language, code });
      } else if (language === "exercise") {
        const exercise = readExercise(code);
        blocks.push(exercise ?? { type: "code", language, code });
      } else if (language === "page") {
        blocks.push({ type: "page", title: code.trim().split("\n")[0]?.trim() ?? "" });
      } else if (language === "imagecard") {
        const card = readImageCard(code);
        blocks.push(card ?? { type: "code", language, code });
      } else {
        blocks.push({ type: "code", language, code });
      }
      continue;
    }

    const heading = /^(#{2,3})\s+(.+?)\s*$/.exec(lines[index]);
    if (heading) {
      blocks.push({
        type: "heading",
        level: heading[1].length as 2 | 3,
        text: heading[2],
      });
      index += 1;
      continue;
    }

    const image = standaloneImage(lines, index);
    if (image) {
      blocks.push(image);
      index += 1;
      continue;
    }

    if (isTableStart(lines, index)) {
      const tableLines = [lines[index]];
      index += 1;
      while (index < lines.length && lines[index].trim().startsWith("|")) {
        tableLines.push(lines[index]);
        index += 1;
      }
      blocks.push(parseTable(tableLines));
      continue;
    }

    const chunk: string[] = [];
    while (index < lines.length && !isStructuralLine(lines, index)) {
      chunk.push(lines[index]);
      index += 1;
    }
    const text = chunk.join("\n").trim();
    if (text) blocks.push({ type: "markdown", text });
  }

  return blocks;
}

export function splitPages(blocks: Block[], firstTitle: string) {
  const pages: { title: string; blocks: Block[] }[] = [{ title: firstTitle.trim() || "Untitled", blocks: [] }];
  for (const block of blocks) {
    if (block.type === "page") {
      pages.push({ title: block.title.trim() || "Untitled page", blocks: [] });
      continue;
    }
    pages[pages.length - 1].blocks.push(block);
  }
  return pages;
}

export function serializeBlocks(blocks: Block[]) {
  return blocks.map(serializeBlock).filter((part) => part.trim() !== "").join("\n\n");
}

export function readYesNo(source: string): YesNoBlock | null {
  const trimmed = source.trim();
  if (!trimmed.startsWith("{")) return null;
  try {
    const data = JSON.parse(trimmed) as {
      question?: unknown;
      answer?: unknown;
      explanation?: unknown;
    };
    return {
      type: "yesno",
      question: String(data.question ?? ""),
      answer: data.answer === "no" ? "no" : "yes",
      explanation: String(data.explanation ?? ""),
    };
  } catch {
    return null;
  }
}

function serializeBlock(block: Block) {
  if (block.type === "markdown") return block.text.trim();
  if (block.type === "heading") return `${"#".repeat(block.level)} ${block.text.trim()}`;
  if (block.type === "table") return serializeTable(block);
  if (block.type === "code") return `\`\`\`${block.language}\n${block.code.replace(/\n$/, "")}\n\`\`\``;
  if (block.type === "image") return serializeImage(block);
  if (block.type === "card") {
    return `\`\`\`imagecard\n${JSON.stringify(
      { src: block.src, alt: block.alt, href: block.href, title: block.title, text: block.text },
      null,
      2,
    )}\n\`\`\``;
  }
  if (block.type === "page") return `\`\`\`page\n${block.title.trim()}\n\`\`\``;
  if (block.type === "exercise") {
    return `\`\`\`exercise\n${JSON.stringify(
      {
        title: block.title,
        questions: block.questions.map((question) => ({
          prompt: question.prompt,
          choices: question.choices,
          answer: question.answer,
          explanation: question.explanation,
        })),
      },
      null,
      2,
    )}\n\`\`\``;
  }
  return `\`\`\`yesno\n${JSON.stringify(
    {
      question: block.question,
      answer: block.answer,
      explanation: block.explanation,
    },
    null,
    2,
  )}\n\`\`\``;
}

function serializeTable(block: TableBlock) {
  const width = Math.max(block.headers.length, 1);
  const headers = pad(block.headers, width);
  const line = (cells: string[]) => `| ${pad(cells, width).join(" | ")} |`;
  const rule = `| ${headers.map(() => "---").join(" | ")} |`;
  return [line(headers), rule, ...block.rows.map((row) => line(row))].join("\n");
}

function pad(cells: string[], width: number) {
  const next = cells.slice(0, width);
  while (next.length < width) next.push("");
  return next;
}

export function emptyQuestion(): ExerciseQuestion {
  return { prompt: "", choices: ["", "", "", ""], answer: 0, explanation: "" };
}

export function emptyExercise(): ExerciseBlock {
  return { type: "exercise", title: "", questions: [emptyQuestion(), emptyQuestion(), emptyQuestion()] };
}

export function readExercise(source: string): ExerciseBlock | null {
  const trimmed = source.trim();
  if (!trimmed.startsWith("{")) return null;
  try {
    const data = JSON.parse(trimmed) as { title?: unknown; questions?: unknown };
    const questions = Array.isArray(data.questions) ? data.questions.flatMap((item) => {
      const question = readQuestion(item);
      return question ? [question] : [];
    }) : [];
    return { type: "exercise", title: String(data.title ?? ""), questions };
  } catch {
    return null;
  }
}

function readQuestion(value: unknown): ExerciseQuestion | null {
  if (!value || typeof value !== "object") return null;
  const data = value as { prompt?: unknown; choices?: unknown; answer?: unknown; explanation?: unknown };
  const choices = Array.isArray(data.choices) ? data.choices.map((choice) => String(choice ?? "")) : [];
  while (choices.length < 2) choices.push("");
  const answer = Number(data.answer);
  const index = Number.isInteger(answer) && answer >= 0 && answer < choices.length ? answer : 0;
  return {
    prompt: String(data.prompt ?? ""),
    choices,
    answer: index,
    explanation: String(data.explanation ?? ""),
  };
}

export function readImageCard(source: string): CardBlock | null {
  const trimmed = source.trim();
  if (!trimmed.startsWith("{")) return null;
  try {
    const data = JSON.parse(trimmed) as {
      src?: unknown;
      alt?: unknown;
      href?: unknown;
      title?: unknown;
      text?: unknown;
    };
    return {
      type: "card",
      src: String(data.src ?? ""),
      alt: String(data.alt ?? ""),
      href: String(data.href ?? ""),
      title: String(data.title ?? ""),
      text: String(data.text ?? ""),
    };
  } catch {
    return null;
  }
}

function serializeImage(block: ImageBlock) {
  const alt = block.alt.replace(/[[\]]/g, "");
  const image = `![${alt}](${block.src.trim()})`;
  const href = block.href.trim();
  return href ? `[${image}](${href})` : image;
}

function standaloneImage(lines: string[], index: number): ImageBlock | null {
  const image = parseImageLine(lines[index].trim());
  if (!image) return null;
  const next = index + 1;
  if (next < lines.length && lines[next].trim() !== "" && !isStructuralLine(lines, next)) return null;
  return image;
}

function parseImageLine(line: string): ImageBlock | null {
  const linked = /^\[!\[([^\]]*)\]\(([^)]+)\)\]\(([^)]+)\)$/.exec(line);
  if (linked) return { type: "image", alt: linked[1], src: linked[2], href: linked[3] };
  const plain = /^!\[([^\]]*)\]\(([^)]+)\)$/.exec(line);
  if (plain) return { type: "image", alt: plain[1], src: plain[2], href: "" };
  return null;
}

function isTableStart(lines: string[], index: number) {
  return lines[index].trim().startsWith("|") && index + 1 < lines.length && isTableRule(lines[index + 1]);
}

function isTableRule(line: string) {
  return /^\s*\|?(?:\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?\s*$/.test(line);
}

function isStructuralLine(lines: string[], index: number) {
  const line = lines[index];
  if (line.trim() === "") return true;
  if (line.startsWith("```")) return true;
  if (/^(#{2,3})\s+/.test(line)) return true;
  return isTableStart(lines, index);
}

function parseTable(lines: string[]): TableBlock {
  const headers = splitCells(lines[0]);
  const rows = lines.slice(2).map((line) => pad(splitCells(line), headers.length));
  return { type: "table", headers, rows };
}

function splitCells(line: string) {
  let text = line.trim();
  if (text.startsWith("|")) text = text.slice(1);
  if (text.endsWith("|")) text = text.slice(0, -1);
  return text.split("|").map((cell) => cell.trim());
}
