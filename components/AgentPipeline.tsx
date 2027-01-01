/**
 * The Confident Agent loop as a diagram: the model drafts code, the in-loop
 * verifier checks it in six layers, and the decision policy releases it or not.
 * Pulses run along the lines (CSS only; they rest under reduced motion).
 */
const layers = ['Imports', 'Identifiers', 'Access point', 'Input contract', 'Output contract', 'Security context'];
const outcomes = [
  { label: 'Deliver', tone: 'ok' },
  { label: 'Flag', tone: 'warn' },
  { label: 'Correct once', tone: 'warn' },
  { label: 'Withhold', tone: 'stop' },
];

export default function AgentPipeline() {
  return (
    <div className="pipe" role="img" aria-label="Confident Agent pipeline: the model drafts Python, a verifier checks it against OpenAPI specs in six layers, and a decision policy delivers, flags, corrects once or withholds the code.">
      <div className="pipe__node pipe__node--model">
        <span className="pipe__kicker">Model</span>
        <strong>Qwen3.5-9B</strong>
        <span className="pipe__sub">drafts Python that calls a REST API</span>
      </div>
      <div className="pipe__wire" aria-hidden="true"><i /></div>
      <div className="pipe__node pipe__node--verify">
        <span className="pipe__kicker">Verifier tool, called in the loop</span>
        <strong>Six-layer check against frozen OpenAPI specs</strong>
        <ol className="pipe__layers">
          {layers.map((l, i) => (
            <li key={l} style={{ ['--i' as string]: i }}>
              <span className="pipe__dot" />
              {l}
            </li>
          ))}
        </ol>
      </div>
      <div className="pipe__wire" aria-hidden="true"><i /></div>
      <div className="pipe__node pipe__node--policy">
        <span className="pipe__kicker">Decision policy</span>
        <strong>Evidence-weighted confidence</strong>
        <ul className="pipe__out">
          {outcomes.map((o) => (
            <li key={o.label} className={`tone-${o.tone}`}>{o.label}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
