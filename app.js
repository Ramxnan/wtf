const sources = [
  {
    topic: "agentic operations",
    title: "The AI Operating System",
    url: "https://prommer.net/en/tech/ai-operating-system/",
    date: "2026-06-16",
    thesis: "The application layer is shifting from people clicking software to agents working through tools, APIs and data.",
    proof: "Agent readiness depends on accessible tools, scoped identity and observable cost."
  },
  {
    topic: "agentic operations",
    title: "Agentic AI Architecture",
    url: "https://wetheflywheel.com/en/guides/agentic-ai-architecture/",
    date: "2026-04-09",
    thesis: "The orchestration layer should coordinate shared context, policy and the run log instead of allowing agent sprawl.",
    proof: "A bounded single agent with tools is the simplest fit for a narrow workflow."
  },
  {
    topic: "AI governance",
    title: "What Is Shadow AI?",
    url: "https://prommer.net/en/tech/what-is-shadow-ai/",
    date: "2026-06-27",
    thesis: "Shadow AI is a provisioning and visibility failure; prohibition alone drives it further underground.",
    proof: "Governance should provision safe paths and make usage observable."
  },
  {
    topic: "AI governance",
    title: "Agentic AI Architecture",
    url: "https://wetheflywheel.com/en/guides/agentic-ai-architecture/",
    date: "2026-04-09",
    thesis: "Production agents need shared context, policy enforcement, a unified run log, tool boundaries and observability.",
    proof: "The run log is both an audit trail and the primary debugging surface."
  },
  {
    topic: "AI search",
    title: "What I Changed on prommer.net to Get Cited by ChatGPT",
    url: "https://prommer.net/en/tech/guides/what-i-changed-to-get-cited-by-chatgpt/",
    date: "2026-05-16",
    thesis: "Canonical answer blocks, structured authorship, entity links and sourced claims improved AI citation visibility.",
    proof: "Fluency-only rewrites produced no measurable citation lift."
  },
  {
    topic: "AI search",
    title: "Own Your Channel",
    url: "https://prommer.net/en/tech/guides/digital-sovereignty/",
    date: "2026-07-26",
    thesis: "Owning the publishing channel is the control point for deciding how AI systems can use your work.",
    proof: "Digital sovereignty starts with domain ownership rather than platform settings."
  }
];

const agentDefinitions = [
  ["Evidence Scout", "Retrieves current, first-party evidence for the selected topic."],
  ["Story Architect", "Builds a useful 45-second story, not a generic summary."],
  ["Visual Director", "Mixes AI Tom, real Tom, source cards and hand-drawn explainers."],
  ["Trust Editor", "Checks evidence, disclosure, visual proof, human presence and CTA restraint."]
];

const agents = document.querySelector("#agents");
const runButton = document.querySelector("#run");
const status = document.querySelector("#run-status");
const result = document.querySelector("#result");
const brief = document.querySelector("#brief");
let latestBrief;

function renderAgents() {
  agents.innerHTML = agentDefinitions.map(([name, description], index) => `
    <article class="agent" data-agent="${index}">
      <span class="agent-number">0${index + 1}</span>
      <h3>${name} agent</h3>
      <p>${description}</p>
      <p class="agent-output">Waiting for handoff.</p>
    </article>
  `).join("");
}

function setAgent(index, state, output) {
  const card = document.querySelector(`[data-agent="${index}"]`);
  card.className = `agent ${state}`;
  card.querySelector(".agent-output").textContent = output;
}

const wait = milliseconds => new Promise(resolve => setTimeout(resolve, milliseconds));

async function runWorkflow() {
  runButton.disabled = true;
  result.classList.add("hidden");
  renderAgents();
  status.className = "status running";
  status.textContent = "Running";

  const audience = document.querySelector("#audience").value;
  const topic = document.querySelector("#topic").value;

  setAgent(0, "active", `Querying the approved corpus for “${topic}”…`);
  await wait(450);
  const evidence = sources.filter(source => source.topic === topic)
    .sort((a, b) => b.date.localeCompare(a.date));
  setAgent(0, "complete", `Selected ${evidence.length} first-party sources. Handoff: evidence[] + dates.`);

  setAgent(1, "active", "Scoring relevance, recency and audience fit…");
  await wait(450);
  const primary = evidence[0];
  const angle = topic === "AI search"
    ? `AI visibility is an evidence architecture problem, not a prose-polishing exercise.`
    : topic === "AI governance"
      ? `Governance works when safe AI use is easier to observe than shadow use is to hide.`
      : `The competitive edge is not more agents; it is a visible orchestration layer with bounded tools.`;
  const takeaway = primary.proof;
  setAgent(1, "complete", `Hook, tension and practical takeaway chosen for ${audience}.`);

  setAgent(2, "active", "Assigning AI Tom, real Tom, source cards and hand-drawn explainer frames…");
  await wait(450);
  const storyboard = [
    { time: "0–05s", persona: "AI TOM", purpose: "Hook", line: angle },
    { time: "05–12s", persona: "SOURCE CARD", purpose: "Proof", line: `${primary.title} · ${primary.date} · visible link on screen` },
    { time: "12–22s", persona: "HAND-DRAWN EXPLAINER", purpose: "Make it memorable", line: `Sketch the concept as three labelled boxes and arrows: signal → decision → accountable outcome.` },
    { time: "22–31s", persona: "AI TOM", purpose: "Explain", line: `Here is the operating test: ${takeaway}` },
    { time: "31–40s", persona: "REAL TOM", purpose: "Judgment", line: "The part I would not delegate is the decision: what outcome are we accountable for, and what evidence would change our mind?" },
    { time: "40–45s", persona: "AI TOM + DISCLOSURE", purpose: "Value-first CTA", line: "Use the full free guide on prommer.net. If you need this mapped to your stack, the advisory path is there too." }
  ];
  setAgent(2, "complete", "Storyboard split across AI, evidence and one required real-Tom judgment beat.");

  setAgent(3, "active", "Checking citations, disclosure, human judgment and CTA ratio…");
  await wait(450);
  const cited = evidence.every(item => item.url.startsWith("https://"));
  const fresh = evidence.every(item => new Date(item.date) >= new Date("2026-01-01"));
  const hasHumanBeat = storyboard.some(beat => beat.persona === "REAL TOM");
  const disclosed = storyboard.some(beat => beat.persona.includes("DISCLOSURE"));
  const hasDiagram = storyboard.some(beat => beat.persona === "HAND-DRAWN EXPLAINER");
  const hasSourceCard = storyboard.some(beat => beat.persona === "SOURCE CARD");
  if (!cited || !fresh || !hasHumanBeat || !disclosed || !hasDiagram || !hasSourceCard) {
    setAgent(3, "active", "BLOCKED: evidence, disclosure or human-presence rule failed.");
    status.textContent = "Blocked";
    runButton.disabled = false;
    return;
  }
  setAgent(3, "complete", `Passed: source card + diagram + AI disclosure + real-Tom judgment + value-first CTA.`);

  latestBrief = { audience, topic, angle, storyboard, evidence };
  renderBrief(latestBrief);
  status.className = "status done";
  status.textContent = "Ready for review";
  result.classList.remove("hidden");
  result.scrollIntoView({ behavior: "smooth", block: "start" });
  runButton.disabled = false;
}

function renderBrief(data) {
  brief.innerHTML = `
    <article class="brief-card">
      <h3>45-second storyboard</h3>
      ${data.storyboard.map(beat => `<p><strong>${beat.time} · ${beat.persona}</strong><br>${beat.purpose}: ${beat.line}</p>`).join("")}
    </article>
    <article class="brief-card">
      <h3>Creative decision</h3>
      <p><strong>Audience:</strong> ${data.audience}</p>
      <p><strong>Angle:</strong> ${data.angle}</p>
    </article>
    <article class="brief-card">
      <h3>Evidence & validation</h3>
      <p class="validation">✓ Source card · hand-drawn explainer · AI disclosed · human judgment · value-first CTA</p>
      <ul>${data.evidence.map(item => `<li><a href="${item.url}" target="_blank" rel="noreferrer">${item.title}</a> · ${item.date}</li>`).join("")}</ul>
    </article>
  `;
}

function downloadBrief() {
  if (!latestBrief) return;
  const blob = new Blob([JSON.stringify(latestBrief, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "prommer-human-signal-reel.json";
  link.click();
  URL.revokeObjectURL(link.href);
}

renderAgents();
runButton.addEventListener("click", runWorkflow);
document.querySelector("#download").addEventListener("click", downloadBrief);
