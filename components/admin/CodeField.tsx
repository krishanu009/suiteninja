"use client";

import { css } from "@codemirror/lang-css";
import { html } from "@codemirror/lang-html";
import { javascript } from "@codemirror/lang-javascript";
import { json } from "@codemirror/lang-json";
import { python } from "@codemirror/lang-python";
import { sql } from "@codemirror/lang-sql";
import { EditorState } from "@codemirror/state";
import { oneDark } from "@codemirror/theme-one-dark";
import { EditorView } from "@codemirror/view";
import { basicSetup } from "codemirror";
import { useEffect, useRef, useState } from "react";

export function CodeField({
  value,
  language,
  onChange,
}: {
  value: string;
  language: string;
  onChange: (value: string) => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const onChangeRef = useRef(onChange);
  const valueRef = useRef(value);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  onChangeRef.current = onChange;
  valueRef.current = value;

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setTheme(root.dataset.theme === "dark" ? "dark" : "light");
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const parent = host.current;
    if (!parent) return;
    const view = new EditorView({
      parent,
      state: EditorState.create({
        doc: valueRef.current,
        extensions: [
          basicSetup,
          EditorView.lineWrapping,
          theme === "dark" ? oneDark : [],
          languageExtension(language),
          EditorView.theme({
            "&": { fontSize: "14px" },
            ".cm-scroller": { fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" },
          }),
          EditorView.updateListener.of((update) => {
            if (update.docChanged) onChangeRef.current(update.state.doc.toString());
          }),
        ],
      }),
    });
    return () => view.destroy();
  }, [language, theme]);

  return <div ref={host} className="admin-code" />;
}

function languageExtension(language: string) {
  const key = language.trim().toLowerCase();
  if (key === "js" || key === "javascript" || key === "jsx") return javascript({ jsx: true });
  if (key === "ts" || key === "typescript" || key === "tsx") return javascript({ jsx: true, typescript: true });
  if (key === "css") return css();
  if (key === "html" || key === "xml") return html();
  if (key === "json") return json();
  if (key === "py" || key === "python") return python();
  if (key === "sql") return sql();
  return [];
}
