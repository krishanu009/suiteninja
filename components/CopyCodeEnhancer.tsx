"use client";

import { useEffect } from "react";

export function CopyCodeEnhancer() {
  useEffect(() => {
    const blocks = Array.from(document.querySelectorAll<HTMLElement>(".post-body pre"));

    for (const block of blocks) {
      if (block.dataset.copyReady === "true") continue;
      block.dataset.copyReady = "true";

      const frame = block.parentElement?.tagName === "FIGURE" ? block.parentElement : null;
      const host = frame ?? block;
      if (getComputedStyle(host).position === "static") {
        host.style.position = "relative";
      }

      const button = document.createElement("button");
      button.type = "button";
      button.className = "copy-code";
      button.textContent = "Copy";
      button.addEventListener("click", async () => {
        const text = block.querySelector("code")?.innerText ?? block.innerText;
        await navigator.clipboard.writeText(text.replace(/\nCopy$/, "").trimEnd());
        button.textContent = "Copied";
        window.setTimeout(() => {
          button.textContent = "Copy";
        }, 700);
      });
      host.appendChild(button);
    }
  }, []);

  return null;
}
