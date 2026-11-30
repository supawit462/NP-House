// heading whose lines rise one by one out of a mask (motion.css)
export default function Lines({ as: Tag = 'h2', lines }) {
  return <Tag className="lines-h">{lines.map((l, i) => <span className="ln" key={i} style={{ '--i': i }}><span>{l}</span></span>)}</Tag>;
}
