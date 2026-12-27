import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SKILLS_DATA } from '../data/skills';
import { TOOLS_DATA } from '../data/tools';
import { EXPERIENCE_DATA } from '../data/experience';
import { addMaskedReveal } from '../utils/maskedReveal';
import ProjectIllustration from './ProjectIllustration';
import './SkillsExperience.css';

gsap.registerPlugin(ScrollTrigger);

function ToolItem({ item }) {
  const [logoFailed, setLogoFailed] = useState(false);
  const fallbackMark =
    item.mark ||
    item.name
      .split(/\s+/)
      .map((part) => part[0])
      .join('')
      .slice(0, 2);

  return (
    <li className="toolkit-item">
      {!logoFailed && item.logoSrc ? (
        <span className="toolkit-item__icon-wrap" aria-hidden="true">
          <img
            src={item.logoSrc}
            alt=""
            width={38}
            height={38}
            className="toolkit-item__logo"
            loading="lazy"
            decoding="async"
            onError={() => setLogoFailed(true)}
          />
        </span>
      ) : (
        <span className="toolkit-item__mark" aria-hidden="true">
          {fallbackMark}
        </span>
      )}
      <span className="toolkit-item__name">{item.name}</span>
    </li>
  );
}

export default function SkillsExperience({ reducedMotion }) {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.cap-header',
          start: 'top 84%',
          once: true,
        },
      });

      headerTl.fromTo(
        '.cap-eyebrow-reveal',
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        0
      );
      addMaskedReveal(headerTl, '.cap-title-reveal', 0.06, { duration: 0.85 });

      gsap.fromTo(
        '.skill-row-reveal',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.skills-list',
            start: 'top 82%',
            once: true,
          },
        }
      );

      const toolkitTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.toolkit-block',
          start: 'top 82%',
          once: true,
        },
      });

      toolkitTl.fromTo(
        '.toolkit-eyebrow-reveal',
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        0
      );

      addMaskedReveal(toolkitTl, '.toolkit-title-reveal', 0.05, {
        duration: 0.78,
      });

      toolkitTl
        .fromTo(
          '.toolkit-category-reveal',
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.16
        )
        .fromTo(
          '.toolkit-item',
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.025,
            ease: 'power2.out',
            clearProps: 'transform',
          },
          0.2
        );

      const expTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.experience-block',
          start: 'top 84%',
          once: true,
        },
      });

      expTl.fromTo(
        '.exp-eyebrow-reveal',
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        0
      );

      addMaskedReveal(expTl, '.exp-title-reveal', 0.05, { duration: 0.78 });

      expTl.fromTo(
        '.exp-reveal',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.62,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        0.16
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const toggleRow = (index) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      className="capabilities"
      aria-labelledby="capabilities-heading"
    >
      <div className="capabilities__container">
        <header className="cap-header">
          <p className="cap-header__eyebrow cap-eyebrow-reveal">
            {SKILLS_DATA.eyebrow}
          </p>
          <div className="cap-header__mask text-mask">
            <h2
              id="capabilities-heading"
              className="cap-header__title cap-title-reveal"
            >
              {SKILLS_DATA.heading}
            </h2>
          </div>
          {SKILLS_DATA.description && (
            <p className="cap-header__description cap-eyebrow-reveal">
              {SKILLS_DATA.description}
            </p>
          )}
        </header>

        {/* Interactive Typography Skill Rows */}
        <div className="skills-list" role="list">
          {SKILLS_DATA.items.map((skill, index) => {
            const isActive = activeIndex === index;
            return (
              <div key={skill.number} className="skill-row-reveal" role="listitem">
                <button
                  type="button"
                  className={`skill-row ${isActive ? 'skill-row--active' : ''}`}
                  aria-expanded={isActive}
                  onClick={() => toggleRow(index)}
                >
                  <div className="skill-row__main">
                    <span className="skill-row__number">{skill.number}</span>
                    <span className="skill-row__title">{skill.title}</span>
                    <span className="skill-row__arrow" aria-hidden="true">
                      →
                    </span>
                  </div>

                  <div className="skill-row__details">
                    <div className="skill-row__details-inner">
                      <p className="skill-row__description">
                        {skill.description}
                      </p>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Creative Toolkit Section */}
        <div className="toolkit-block" aria-labelledby="toolkit-heading">
          <div className="toolkit-top">
            <div className="toolkit-top__main">
              <p className="toolkit-eyebrow toolkit-eyebrow-reveal">
                {TOOLS_DATA.eyebrow}
              </p>
              <div className="toolkit-title-mask text-mask">
                <h3
                  id="toolkit-heading"
                  className="toolkit-heading toolkit-title-reveal"
                >
                  {TOOLS_DATA.heading}
                </h3>
              </div>
              <p className="toolkit-description toolkit-eyebrow-reveal">
                {TOOLS_DATA.description}
              </p>

              <div className="toolkit-primary">
                {TOOLS_DATA.primaryCategories.map((category) => (
                  <div
                    key={category.title}
                    className="toolkit-category toolkit-category-reveal"
                  >
                    <h4 className="toolkit-category__title">
                      {category.title}
                    </h4>
                    <ul className="toolkit-items toolkit-items--primary">
                      {category.items.map((item) => (
                        <ToolItem key={item.name} item={item} />
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="toolkit-top__illustration">
              <ProjectIllustration
                src={TOOLS_DATA.illustration.src}
                alt={TOOLS_DATA.illustration.alt}
                size="md"
                align="right"
                theme="light"
                reducedMotion={reducedMotion}
              />
            </div>
          </div>

          <div className="toolkit-secondary">
            {TOOLS_DATA.secondaryCategories.map((category) => (
              <div
                key={category.title}
                className="toolkit-category toolkit-category-reveal"
              >
                <h4 className="toolkit-category__title">{category.title}</h4>
                <ul className="toolkit-items">
                  {category.items.map((item) => (
                    <ToolItem key={item.name} item={item} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Editorial Experience Timeline */}
        <div className="experience-block" aria-labelledby="experience-heading">
          <div className="experience-header">
            <p className="toolkit-eyebrow exp-eyebrow-reveal">
              {EXPERIENCE_DATA.eyebrow}
            </p>
            <div className="toolkit-title-mask text-mask">
              <h3
                id="experience-heading"
                className="toolkit-heading exp-title-reveal"
              >
                {EXPERIENCE_DATA.heading}
              </h3>
            </div>
            <p className="toolkit-description exp-eyebrow-reveal">
              {EXPERIENCE_DATA.description}
            </p>
          </div>

          <div className="experience-layout">
            <ol className="exp-timeline">
              {EXPERIENCE_DATA.items.map((item, idx) => (
                <li key={idx} className="exp-item exp-reveal">
                  <div className="exp-item__meta">
                    <span className="exp-item__duration">{item.duration}</span>
                    {item.status && (
                      <span className="exp-item__status">
                        <span
                          className="exp-item__status-dot"
                          aria-hidden="true"
                        />
                        {item.status}
                      </span>
                    )}
                  </div>

                  <h4 className="exp-item__role">{item.role}</h4>
                  <p className="exp-item__company">{item.company}</p>
                  <p className="exp-item__description">{item.description}</p>

                  {item.responsibilities?.length > 0 && (
                    <ul className="exp-item__responsibilities">
                      {item.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx}>{resp}</li>
                      ))}
                    </ul>
                  )}

                  {item.tags?.length > 0 && (
                    <ul className="exp-item__tags" aria-label="Role skills">
                      {item.tags.map((tag) => (
                        <li key={tag} className="exp-item__tag">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>

            <div className="experience-illustration">
              <ProjectIllustration
                src={EXPERIENCE_DATA.illustration.src}
                alt={EXPERIENCE_DATA.illustration.alt}
                size="xl"
                align="right"
                theme="light"
                reducedMotion={reducedMotion}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
