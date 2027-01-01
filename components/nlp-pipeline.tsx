import { MessageSquareText } from "lucide-react";
import { Reveal } from "@/components/reveal";

/**
 * Dedicated NLP treatment: a simple visual pipeline with plain-language
 * explainers. Shown on the filtered view /projects?category=nlp.
 */
export const nlpPipelineSteps = [
  {
    name: "Raw text",
    explainer: "The original text, such as reviews, messages or posts.",
  },
  {
    name: "Cleaning and normalisation",
    explainer: "Lowercase text, remove links, numbers, punctuation and extra spaces.",
  },
  {
    name: "Tokenisation",
    explainer: "Split the text into words or small units called tokens.",
  },
  {
    name: "Stopword removal",
    explainer: "Drop very common words like 'the' and 'is' that add little meaning.",
  },
  {
    name: "Stemming / Lemmatisation",
    explainer: "Reduce words to their root form, for example 'running' to 'run'.",
  },
  {
    name: "Feature extraction",
    explainer: "Turn text into numbers with Bag of Words or TF-IDF.",
  },
  {
    name: "Model",
    explainer: "Train a classifier such as Naive Bayes on the numeric features.",
  },
  {
    name: "Evaluation",
    explainer: "Check accuracy, precision, recall, F1 and the confusion matrix.",
  },
  {
    name: "Insight",
    explainer: "Turn the results into a clear finding and a practical recommendation.",
  },
] as const;

export function NlpPipeline() {
  return (
    <section
      aria-labelledby="nlp-hub-title"
      className="mb-8 overflow-hidden rounded-3xl border border-border bg-surface"
    >
      <div className="border-b border-border bg-[linear-gradient(135deg,var(--surface)_0%,var(--bg)_100%)] px-6 py-8 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-blue-800 dark:bg-blue-500/15 dark:text-blue-200">
            <MessageSquareText className="size-6" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-accent-text uppercase">
              Natural Language Processing
            </p>
            <h2
              id="nlp-hub-title"
              className="mt-1.5 text-2xl font-bold tracking-tight text-text sm:text-3xl"
            >
              From raw text to useful insight
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              NLP is a core area of this portfolio, not a subsection of machine
              learning. These projects show the full text pipeline: cleaning and
              normalisation, tokenisation, stopword removal, stemming and
              lemmatisation, Bag of Words and TF-IDF features, then a model and
              an honest evaluation. Each project explains limitations such as
              sarcasm, language and dataset bias.
            </p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 sm:px-8">
        <h3 className="text-sm font-semibold text-text">The NLP pipeline</h3>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {nlpPipelineSteps.map((step, index) => (
            <li key={step.name}>
              <Reveal delay={index * 30} className="h-full">
                <div className="flex h-full gap-3 rounded-xl border border-border bg-bg p-3.5">
                  <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-800 dark:bg-blue-500/15 dark:text-blue-200">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-text">{step.name}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted">
                      {step.explainer}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
