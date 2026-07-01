import { TRUST } from "../data";
import { IconByName } from "./Icons";

export default function Trust() {
  return (
    <section className="trust">
      <div className="wrap">
        <div className="trust__inner">
          {TRUST.map((t) => {
            const Icon = IconByName[t.icon];
            return (
              <div className="trust__item" key={t.title}>
                <Icon />
                <div>
                  <strong>{t.title}</strong>
                  <span>{t.sub}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
