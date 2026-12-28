import { BrandIcon, Icon } from "../components/Icon";
import { profile, socials } from "../data";

export default function Hero() {
  const [first, ...rest] = profile.name.split(" ");
  return (
    <section id="home" className="relative flex min-h-svh items-end">
      <div className="mx-auto w-full max-w-[76rem] px-5 pb-28 pt-28 sm:px-8 sm:pb-20">
        <div data-mesh-quiet className="w-full max-w-[44rem]">
          <h1
            data-ripple
            className="condense w-fit pb-[0.12em] font-heading text-[clamp(2.6rem,12.4vw,6.25rem)] font-medium leading-[0.98] tracking-[-0.045em] text-white"
          >
            {first}
            <br />
            {rest.join(" ")}
          </h1>
          <p className="mt-6 text-xl font-semibold text-hud sm:text-2xl">{profile.role} in Sri Lanka</p>
          <p className="mt-3 max-w-[34rem] text-lg leading-relaxed text-foreground/85 sm:text-xl">
            {profile.tagline}
          </p>
          <div className="mt-8 flex flex-wrap gap-2 sm:gap-3">
            <a href="#projects" className="btn liquid btn-tint">
              View projects
              <Icon name="arrowDown" />
            </a>
            <a href="#contact" className="btn liquid">
              <Icon name="mail" />
              Get in touch
            </a>
          </div>
          <ul className="mt-6 flex flex-wrap gap-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.url}
                  {...(s.url.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                  className="btn liquid w-[3.25rem] px-0"
                >
                  {s.label === "Email" ? <Icon name="mail" /> : <BrandIcon name={s.label} />}
                  <span className="sr-only">{s.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
