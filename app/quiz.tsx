"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { brand, quiz, rateGroups, whatsappLink } from "./data";
import { Sparkle } from "./doodles";
import { PriceSticker } from "./playful";

export function PackageQuiz() {
  const [group, setGroup] = useState<string | null>(null);
  const [pick, setPick] = useState<number | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const interacted = useRef(false);

  const step = group === null ? 1 : pick === null ? 2 : 3;

  // Move focus to the new question or result after each answer, so keyboard
  // and screen reader users land on what changed. Skipped on first render.
  useEffect(() => {
    if (interacted.current) heading.current?.focus();
  }, [step]);

  function answer(fn: () => void) {
    interacted.current = true;
    fn();
  }

  const rateGroup = rateGroups.find((g) => g.id === group);
  const result = rateGroup && pick !== null ? rateGroup.packages[pick] : null;

  return (
    <section className="quiz" aria-labelledby="quiz-title">
      <div className="quiz-intro">
        <Sparkle className="quiz-sparkle" />
        <h3 id="quiz-title">Not sure which package?</h3>
        <p>Answer two quick questions and I&rsquo;ll point you to the right one.</p>
      </div>

      <div className="quiz-body">
        {step === 1 && (
          <div className="quiz-step" key="q1">
            <p className="quiz-count">Question 1 of 2</p>
            <h4 ref={heading} tabIndex={-1}>
              {quiz.first.question}
            </h4>
            <div className="quiz-options">
              {quiz.first.options.map((opt) => (
                <button
                  key={opt.group}
                  type="button"
                  className="quiz-option"
                  onClick={() => answer(() => setGroup(opt.group))}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && group && (
          <div className="quiz-step" key="q2">
            <p className="quiz-count">Question 2 of 2</p>
            <h4 ref={heading} tabIndex={-1}>
              {quiz.second[group].question}
            </h4>
            <div className="quiz-options">
              {quiz.second[group].options.map((label, i) => (
                <button
                  key={label}
                  type="button"
                  className="quiz-option"
                  onClick={() => answer(() => setPick(i))}
                >
                  {label}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="quiz-text-btn"
              onClick={() => answer(() => setGroup(null))}
            >
              Back
            </button>
          </div>
        )}

        {step === 3 && result && rateGroup && (
          <div className="quiz-step quiz-result" key="result">
            <div className={`quiz-price quiz-price-${pick}`}>
              <PriceSticker price={result.price} tier={result.tier} />
            </div>
            <div>
              <p className="quiz-count">Your match</p>
              <h4 ref={heading} tabIndex={-1}>
                {result.name}
              </h4>
              <ul className="includes">
                {result.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="quiz-actions">
                <Link
                  href={whatsappLink(
                    `Hi ${brand.owner}! I'd like to book the ${result.name} package (${rateGroup.title}, ${result.price}).`,
                  )}
                  className="btn btn-plum"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-burst=""
                >
                  Book {result.name}
                </Link>
                <button
                  type="button"
                  className="quiz-text-btn"
                  onClick={() =>
                    answer(() => {
                      setPick(null);
                      setGroup(null);
                    })
                  }
                >
                  Start again
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
