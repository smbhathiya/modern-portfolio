import SkillLattice from "../components/SkillLattice";
import { services, skillGroups } from "../data";
import SectionHeading from "./SectionHeading";

const stacks = services.map((s) => s.stack);

export default function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeading title="Skills" subtitle="The tools and systems I work with every day." />
      <SkillLattice groups={skillGroups} stacks={stacks} />
    </section>
  );
}
