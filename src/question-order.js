/** Reorders distractors while keeping answer positions evenly distributed. */
export function balanceQuestionPositions(lessons, seed = 1729) {
  const questions = lessons.flatMap((lesson) => lesson.questions ?? []);
  const targets = Array.from({ length: questions.length }, (_, index) => index % 3);
  let state = seed >>> 0;
  const random = () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0x100000000;
  };
  for (let index = targets.length - 1; index > 0; index -= 1) {
    const other = Math.floor(random() * (index + 1));
    [targets[index], targets[other]] = [targets[other], targets[index]];
  }

  let cursor = 0;
  return lessons.map((lesson) => ({
    ...lesson,
    questions: lesson.questions.map((question) => {
      const answer = question.options[question.answer];
      const distractors = question.options.filter((_, index) => index !== question.answer);
      const answerIndex = targets[cursor++];
      const options = [...distractors];
      options.splice(answerIndex, 0, answer);
      return { ...question, options, answer: answerIndex };
    })
  }));
}
