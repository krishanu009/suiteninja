"use client";

import { useEffect, useRef } from "react";

export function ExerciseHost({ html, className }: { html: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const stops = [...root.querySelectorAll<HTMLElement>("[data-exercise]")].map(bindExercise);
    return () => {
      for (const stop of stops) stop();
    };
  }, [html]);

  return <div ref={ref} className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

function bindExercise(section: HTMLElement) {
  const questions = [...section.querySelectorAll<HTMLElement>("[data-answer]")];
  const review = section.querySelector<HTMLButtonElement>(".exercise-review");
  const again = section.querySelector<HTMLButtonElement>(".exercise-again");
  const status = section.querySelector<HTMLElement>(".exercise-status");
  if (!review || questions.length === 0) return () => {};

  const refresh = () => {
    if (section.dataset.reviewed === "true") return;
    const answered = questions.filter((question) => question.querySelector("input:checked")).length;
    review.disabled = answered !== questions.length;
    if (!status) return;
    status.textContent =
      answered === questions.length
        ? "Every question has an answer. Review when you are ready."
        : `${answered} of ${questions.length} answered`;
  };

  const submit = () => {
    if (review.disabled || section.dataset.reviewed === "true") return;
    let correct = 0;
    for (const question of questions) {
      const answer = Number(question.dataset.answer);
      const inputs = [...question.querySelectorAll<HTMLInputElement>('input[type="radio"]')];
      const picked = inputs.findIndex((input) => input.checked);
      const right = picked === answer;
      if (right) correct += 1;
      inputs.forEach((input, index) => {
        input.disabled = true;
        const label = input.closest("label");
        if (!label) return;
        if (index === answer) label.classList.add("is-correct");
        else if (index === picked) label.classList.add("is-wrong");
      });
      const result = question.querySelector<HTMLElement>(".exercise-result");
      if (result) {
        result.hidden = false;
        result.textContent = right ? "Correct" : "Not the answer";
        result.classList.toggle("is-correct", right);
        result.classList.toggle("is-wrong", !right);
      }
      const explain = question.querySelector<HTMLElement>(".exercise-explain");
      if (explain) explain.hidden = false;
    }
    section.dataset.reviewed = "true";
    review.hidden = true;
    if (again) again.hidden = false;
    if (status) status.textContent = `${correct} of ${questions.length} correct`;
  };

  const reset = () => {
    section.dataset.reviewed = "false";
    for (const question of questions) {
      question.querySelectorAll("label").forEach((label) => label.classList.remove("is-correct", "is-wrong"));
      question.querySelectorAll<HTMLInputElement>('input[type="radio"]').forEach((input) => {
        input.disabled = false;
        input.checked = false;
      });
      const result = question.querySelector<HTMLElement>(".exercise-result");
      if (result) result.hidden = true;
      const explain = question.querySelector<HTMLElement>(".exercise-explain");
      if (explain) explain.hidden = true;
    }
    review.hidden = false;
    if (again) again.hidden = true;
    refresh();
  };

  section.addEventListener("change", refresh);
  review.addEventListener("click", submit);
  again?.addEventListener("click", reset);
  refresh();

  return () => {
    section.removeEventListener("change", refresh);
    review.removeEventListener("click", submit);
    again?.removeEventListener("click", reset);
  };
}
