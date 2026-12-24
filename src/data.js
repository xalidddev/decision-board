const makeOption = (name, count) => ({ id: crypto.randomUUID(), name, count })

export function makeDecision(title, options = []) {
  return { id: crypto.randomUUID(), title, options, lastChoiceId: null }
}

export function getStartData() {
  const study = makeDecision('Where should I study?', [
    makeOption('Library', 3),
    makeOption('Home', 2),
    makeOption('Cafe', 1),
  ])
  study.lastChoiceId = study.options[0].id
  return [study, makeDecision('Which laptop should I buy?'), makeDecision('What should I learn today?')]
}
