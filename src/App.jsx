import React, { useEffect, useRef } from 'react';
import { Global } from '@emotion/react';
import {
  AnimatorGeneralProvider,
  Animator,
  BleepsProvider,
  GridLines,
  Dots,
  MovingLines,
  useBleeps,
  BleepsOnAnimator,
  Animated,
  FrameCorners,
  Text
} from '@arwes/react';
import { FrameCorners as FrameSVGCorners, useFrameAssembler } from '@arwes/react-frames';
import { createAppTheme, createAppStylesBaseline } from './theme';
import { createEffectIlluminatorSVG } from '@arwes/effects';
import Portrait from './Joel_Mai_Bild_Quadrat.jpg';

const theme = createAppTheme();
const stylesBaseline = createAppStylesBaseline(theme);

const animatorsSettings = {
  duration: {
    enter: 0.25,
    exit: 0.25,
    stagger: 0.06
  }
};

const bleepsSettings = {
  master: {
    volume: 0.9
  },
  bleeps: {
    intro: {
      sources: [
        { src: 'https://arwes.dev/assets/sounds/intro.mp3', type: 'audio/mpeg' }
      ]
    },
    click: {
      sources: [
        { src: 'https://arwes.dev/assets/sounds/click.mp3', type: 'audio/mpeg' }
      ]
    }
  }
};

const Background = () => (
  <div
    style={{
      position: 'fixed',
      inset: 0,
      backgroundColor: theme.colors.primary.bg(1),
      overflow: 'hidden',
      pointerEvents: 'none',
      zIndex: 0
    }}
  >
    <GridLines lineColor={theme.colors.primary.deco(0)} />
    <Dots color={theme.colors.primary.deco(1)} />
    <div style={{ position: 'absolute', inset: 0, transform: 'scaleY(-1)' }}>
      <MovingLines lineColor={theme.colors.primary.deco(2)} />
    </div>
  </div>
);

const Card = ({ title, children, onClick, id }) => {
  const bleeps = useBleeps();
  const svgRef = useRef(null);
  useFrameAssembler(svgRef);

  return (
    <Animator merge combine manager="stagger">
      <BleepsOnAnimator transitions={{ entering: 'intro' }} continuous />

      <Animated
        className="card"
        id={id}
        style={{
          position: 'relative',
          display: 'block',
          width: 'min(100%, 900px)',
          margin: theme.space([4, 'auto']),
          padding: theme.space(8),
          textAlign: 'left',
          cursor: onClick ? 'pointer' : 'default',
          color: 'inherit',
          border: `1px solid ${theme.colors.primary.deco(1)}`,
          background: 'linear-gradient(180deg, rgba(14,14,16,0.72), rgba(14,14,16,0.56))',
          backdropFilter: 'blur(8px) saturate(115%)',
          WebkitBackdropFilter: 'blur(8px) saturate(115%)'
        }}
        animated={['fade', ['y', '2rem', 0]]}
        onClick={() => {
          if (onClick) {
            bleeps.click?.play();
            onClick();
          }
        }}
      >
        <Animator>
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            <FrameSVGCorners elementRef={svgRef} strokeWidth={2} />
          </div>
        </Animator>

        {title && (
          <Animator>
            <Text as="h2">{title}</Text>
          </Animator>
        )}

        <Animator>
          <Text as="div">{children}</Text>
        </Animator>
      </Animated>
    </Animator>
  );
};

const CTAButton = ({ href, children }) => {
  const bleeps = useBleeps();
  return (
    <Animated
      animated={['fade', ['scale', 0.98, 1]]}
      onClick={() => bleeps.click?.play()}
    >
      <a className="neo-btn" href={href} style={{ color: 'inherit' }}>{children}</a>
    </Animated>
  );
};

const Hero = () => (
  <section style={{
    position: 'relative',
    width: 'min(1100px, 100%)',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: theme.space(6)
  }}>
    <style>{`
      @media (max-width: 900px) {
        .hero-layout { grid-template-columns: 1fr !important; }
        .hero-portrait { justify-self: start !important; max-width: 260px !important; }
      }
    `}</style>
    <Animator merge combine manager="stagger">
      <BleepsOnAnimator transitions={{ entering: 'intro' }} continuous />
      <Animated
        className="hero-layout"
        style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: theme.space(6), alignItems: 'center' }}
        animated={['fade', ['y', '2rem', 0]]}
      >
        <div style={{ position: 'relative', padding: theme.space(6) }}>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              clipPath: 'polygon(8% 0%, 92% 0%, 100% 8%, 100% 92%, 92% 100%, 8% 100%, 0% 92%, 0% 8%)',
              background: 'linear-gradient(180deg, rgba(14,14,16,0.72), rgba(14,14,16,0.56))',
              backdropFilter: 'blur(8px) saturate(115%)',
              WebkitBackdropFilter: 'blur(8px) saturate(115%)',
              pointerEvents: 'none',
              zIndex: 0
            }}
          />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <IlluminatorOverlay />
            <Animator>
              <Text as="h1">Joel Maximilian Mai</Text>
            </Animator>
            <Animator>
              <Text as="p">Senior Full Stack Entwickler</Text>
            </Animator>
            <div style={{ marginTop: theme.space(4) }}>
              <CTAButton href="#kontakt">Kontakt aufnehmen</CTAButton>
            </div>
          </div>
        </div>

        <div className="hero-portrait" style={{ position: 'relative', maxWidth: 360, justifySelf: 'end' }}>
          <div style={{ position: 'relative', borderRadius: 12, overflow: 'hidden' }}>
            <img
              src={Portrait}
              alt="Portrait von Joel Maximilian Mai"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
          <div style={{ position: 'absolute', inset: -8, pointerEvents: 'none' }}>
            <FrameCorners strokeWidth={2} />
          </div>
        </div>
      </Animated>
    </Animator>
  </section>
);

const IlluminatorOverlay = () => {
  const svgRef = useRef(null);
  useEffect(() => {
    if (!svgRef.current) return;
    const control = createEffectIlluminatorSVG({
      svg: svgRef.current,
      container: svgRef.current,
      color: 'hsl(28 90% 50% / 0.18)',
      size: 300
    });
    return () => control?.cancel();
  }, []);
  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
      <svg
        ref={svgRef}
        style={{ display: 'block', width: '100%', height: '100%' }}
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      />
    </div>
  );
};

const App = () => {
  return (
    <>
      <Global styles={stylesBaseline} />
      <AnimatorGeneralProvider {...animatorsSettings}>
        <BleepsProvider {...bleepsSettings}>
          <Animator combine manager="stagger" active>
            <Background />

            <main
              style={{
                position: 'relative',
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: theme.space(8),
                gap: theme.space(6),
                zIndex: 1
              }}
            >
              <Hero />

              <section style={{ width: 'min(1100px, 100%)', margin: '0 auto' }}>
                <Card id="ueber-mich" title="Über mich">
                    <IlluminatorOverlay />
                  Ich erfasse komplexe Zusammenhänge schnell und zerlege sie in klare, lösbare Schritte. Dabei behalte ich stets den Überblick über das große Ganze und sorge dafür, dass Projekte zielgerichtet und effizient umgesetzt werden. Neben meiner technischen Expertise lege ich Wert darauf, Kollegen zu unterstützen und Kunden verständlich durch den Entwicklungsprozess zu begleiten. Mein Anspruch ist es, Anwendungen nicht nur funktional, sondern auch durchdacht, nachhaltig und barrierefrei zu gestalten.
                </Card>

                <Card id="skills" title="Skills">
                    <IlluminatorOverlay />
                  <div className="chip-wrap">
                    {['Git','PHP','JavaScript','TypeScript','SCSS','LESS','CSS','Fluid','Twig','Handlebars','HTML','Bash','Python','Kotlin','Java','SQL','NoSQL'].map(s => (
                      <span key={s} className="neo-chip">{s}</span>
                    ))}
                  </div>
                </Card>

                <Card id="erfahrung" title="Erfahrung">
                    <IlluminatorOverlay />
                  <div style={{ display: 'grid', gap: theme.space(4) }}>
                    <div>
                      <strong>Senior Full Stack Entwickler</strong>
                      <div>Shetani oHG, seit Mai 2025</div>
                      <ul>
                        <li>Leitung und Umsetzung komplexer TYPO3-Webseiten und React/Laravel-Applikationen</li>
                        <li>Betreuung und Weiterentwicklung von Junior Entwicklern</li>
                        <li>Technische und designorientierte Beratung von Kunden</li>
                        <li>Entwicklung performanter, skalierbarer Lösungen mit Fokus auf moderne Webstandards</li>
                        <li>
                          <div>Technologien:</div>
                          <div className="chip-wrap">
                            {'React, Next.js, Laravel, TYPO3, MySQL, Postgres, MongoDB, Figma'.split(',').map(t => (
                              <span key={t.trim()} className="neo-chip">{t.trim()}</span>
                            ))}
                          </div>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <strong>Junior Full Stack Entwickler</strong>
                      <div>IW Medien GmbH, 2023 - Mai 2025</div>
                      <ul>
                        <li>Entwicklung und Wartung von Web-Projekten für Unternehmens- und Kunden Plattformen</li>
                        <li>Umsetzung individueller PHP-Bibliotheken und TYPO3-Extensions mit Symfony und Extbase</li>
                        <li>Implementierung von API-Schnittstellen und asynchronen Webanwendungen</li>
                        <li>
                          <div>Technologien:</div>
                          <div className="chip-wrap">
                            {'TypoScript, Symfony, Wordpress, Extbase, DevOps, TYPO3, Scrum, Kanban, Jira'.split(',').map(t => (
                              <span key={t.trim()} className="neo-chip">{t.trim()}</span>
                            ))}
                          </div>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <strong>Werkstudent</strong>
                      <div>IW Medien GmbH, 2020 - 2023</div>
                      <ul>
                        <li>Verantwortung für kleinere Webprojekte und Newsletter-Kampagnen</li>
                        <li>Umsetzung von Webseiten und Features mit TYPO3, Fluid und SCSS</li>
                        <li>Erste praktische Erfahrungen mit modernen Frameworks wie Vue.js</li>
                        <li>
                          <div>Technologien:</div>
                          <div className="chip-wrap">
                            {'TYPO3, Vue.js, MJML'.split(',').map(t => (
                              <span key={t.trim()} className="neo-chip">{t.trim()}</span>
                            ))}
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                </Card>

                <Card id="ausbildung" title="Ausbildung">
                    <IlluminatorOverlay />
                  <ul>
                    <li>Medieninformatik B.Sc. — Technische Hochschule Köln (2023), Note: 2,3</li>
                    <li>Hochschulreife — Europagymnasium Kerpen (2016), Note: 2,3</li>
                  </ul>
                </Card>

                <Card id="kontakt" title="Kontakt">
                  <IlluminatorOverlay />
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: theme.space(4) }}>
                    <div>
                      <div>E-Mail: <a href="mailto:joel@maispace.de" style={{ color: 'inherit' }}>joel@maispace.de</a></div>
                      <div>Telefon: <a href="tel:+491737033077" style={{ color: 'inherit' }}>+49 173 7033077</a></div>
                      <div>Web: <a href="https://www.maispace.de" target="_blank" rel="noreferrer" style={{ color: 'inherit' }}>www.maispace.de</a></div>
                      <div>LinkedIn: <a href="https://www.linkedin.com/in/joel-maximilian-mai" target="_blank" rel="noreferrer" style={{ color: 'inherit' }}>joel-maximilian-mai</a></div>
                    </div>
                    <address style={{ fontStyle: 'normal' }}>
                      Quettinghofstr. 125
                      <br />
                      50769 Köln
                    </address>
                  </div>
                </Card>
              </section>
            </main>
          </Animator>
        </BleepsProvider>
      </AnimatorGeneralProvider>
    </>
  );
};

export default App;
