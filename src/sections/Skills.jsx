import { skillGroups, tools } from '../data/skills';
import Logo from '../components/Logo';

export default function Skills() {
  return (
    <section id="skills" className="sec">
      <div className="sec-head">
        <h2>Skills</h2>
        <p className="intro">The tools I use across the stack and where I’ve applied them.</p>
      </div>
      <div className="skill-groups">
        {skillGroups.map((group, index) => (
          <div className="skill-group" key={group.name}>
            <div className="skill-head">
              <span className="label"><span aria-hidden="true">0{index + 1} / </span>{group.tag}</span>
              <h3>{group.name}</h3>
              <p>{group.sub}</p>
            </div>
            <ul>
              {group.items.map(s => (
                <li key={s.name}><Logo name={s.icon} /><div><b>{s.name}</b><small>{s.where}</small></div></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="tools">
        <span className="label">I also build with</span>
        {tools.map(t => <span key={t.name}>{t.icon && <Logo name={t.icon} />}{t.name}</span>)}
      </p>
    </section>
  );
}
