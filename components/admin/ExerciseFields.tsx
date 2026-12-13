"use client";

import { useId } from "react";
import { emptyQuestion, type ExerciseBlock, type ExerciseQuestion } from "@/lib/blocks";

export function ExerciseFields({
  block,
  onChange,
}: {
  block: ExerciseBlock;
  onChange: (block: ExerciseBlock) => void;
}) {
  const baseId = useId();

  function updateQuestion(index: number, question: ExerciseQuestion) {
    onChange({
      ...block,
      questions: block.questions.map((item, itemIndex) => (itemIndex === index ? question : item)),
    });
  }

  function setChoice(question: ExerciseQuestion, choiceIndex: number, value: string) {
    return {
      ...question,
      choices: question.choices.map((choice, index) => (index === choiceIndex ? value : choice)),
    };
  }

  return (
    <div className="exercise-edit">
      <label>
        Exercise title, optional
        <input
          value={block.title}
          placeholder="Check the equation"
          onChange={(event) => onChange({ ...block, title: event.target.value })}
        />
      </label>
      {block.questions.map((question, index) => (
        <fieldset key={index} className="exercise-question-edit">
          <legend>Question {index + 1}</legend>
          <label>
            Question
            <textarea
              rows={2}
              value={question.prompt}
              onChange={(event) => updateQuestion(index, { ...question, prompt: event.target.value })}
            />
          </label>
          <div className="exercise-choices-edit">
            {question.choices.map((choice, choiceIndex) => (
              <div key={choiceIndex} className="exercise-choice-edit">
                <input
                  type="radio"
                  name={`${baseId}-answer-${index}`}
                  checked={question.answer === choiceIndex}
                  aria-label={`Correct answer for question ${index + 1}, option ${choiceIndex + 1}`}
                  onChange={() => updateQuestion(index, { ...question, answer: choiceIndex })}
                />
                <input
                  value={choice}
                  aria-label={`Question ${index + 1} option ${choiceIndex + 1}`}
                  placeholder={`Option ${choiceIndex + 1}`}
                  onChange={(event) => updateQuestion(index, setChoice(question, choiceIndex, event.target.value))}
                />
                <button
                  type="button"
                  disabled={question.choices.length <= 2}
                  onClick={() => {
                    const choices = question.choices.filter((_, current) => current !== choiceIndex);
                    const answer = question.answer === choiceIndex ? 0 : question.answer > choiceIndex ? question.answer - 1 : question.answer;
                    updateQuestion(index, { ...question, choices, answer });
                  }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          <p className="exercise-hint">The filled circle is the correct answer. Readers will not see which one it is until they review.</p>
          <label>
            Explanation, shown after review
            <textarea
              rows={2}
              value={question.explanation}
              onChange={(event) => updateQuestion(index, { ...question, explanation: event.target.value })}
            />
          </label>
          <div className="admin-block-actions">
            <button
              type="button"
              onClick={() => updateQuestion(index, { ...question, choices: [...question.choices, ""] })}
            >
              Add option
            </button>
            <button
              type="button"
              disabled={block.questions.length <= 1}
              onClick={() => onChange({ ...block, questions: block.questions.filter((_, current) => current !== index) })}
            >
              Remove question
            </button>
          </div>
        </fieldset>
      ))}
      <div className="admin-block-actions">
        <button type="button" onClick={() => onChange({ ...block, questions: [...block.questions, emptyQuestion()] })}>
          Add question
        </button>
      </div>
    </div>
  );
}
