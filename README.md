# Human Signal Studio

A zero-build workflow that turns Thomas Prommer's published evidence into short-form content where hand-drawn explainers make ideas memorable, an AI clone provides scale and real Thomas retains the judgment, opinion and trust-bearing moments.

## Agent chain

1. **Evidence Scout** retrieves approved first-party sources for the chosen topic.
2. **Story Architect** turns the evidence into a hook, tension and useful takeaway.
3. **Visual Director** assigns connective narration to AI Tom, proof to a visible source card, explanation to a hand-drawn diagram and judgment to real Tom.
4. **Trust Editor** blocks the package when citations, freshness, source visibility, diagrams, AI disclosure, real-human presence or CTA restraint fail.
5. A human reviews the bundle and may download it; the prototype never publishes automatically.

Every handoff is visible in the interface. The app uses an intentionally small curated source corpus so the complete workflow runs without API keys, hidden services, or fabricated live-AI behavior.

## Run

Open `index.html` directly or serve this directory with any static server. For Vercel, select this directory as the project root with no build command.

## Deliberate tradeoff

The assessment timebox favored a working, inspectable vertical slice over adding an LLM call or synthetic-video API. In production, the Story Architect could use a model and the approved storyboard could hand off to HeyGen/ElevenLabs plus an editor. Evidence objects, persona rules, disclosure, validation and the human gate would remain deterministic.
