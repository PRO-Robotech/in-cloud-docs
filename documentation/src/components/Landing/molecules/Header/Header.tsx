import React, { useState } from 'react'
import Link from '@docusaurus/Link'
import useBaseUrl from '@docusaurus/useBaseUrl'
import { HeroPawScene } from './HeroPawScene'
import styles from './styles.module.css'

const guideKeys = ['controlPlane', 'network', 'workers'] as const
type GuideKey = (typeof guideKeys)[number]

const guideLinks = {
  controlPlane: { to: '/blog/kubernetes-the-hard-way', stack: 'Kubernetes API / etcd' },
  network: { to: '/blog/kubernetes-the-hard-way#pod-network-and-dns', stack: 'Cilium / CoreDNS' },
  workers: { to: '/blog/kubernetes-the-hard-way-workers', stack: 'kubelet / CRI' },
} satisfies Record<GuideKey, { to: string; stack: string }>

const referenceLinks = [
  { key: 'components', to: '/tech-docs/kubernetes/components/components' },
  { key: 'certificates', to: '/tech-docs/kubernetes/certificates/components/all-certificates' },
  { key: 'etcd', to: '/tech-docs/etcd/troubleshooting/check-box' },
] as const

type Entry = { title: string; description: string }

export type LandingContent = {
  kicker: string
  titleAccent: string
  description: string
  start: string
  browse: string
  pauseAnimation: string
  guidesHeading: string
  guides: Record<GuideKey, Entry>
  referenceHeading: string
  referenceDescription: string
  reference: Record<(typeof referenceLinks)[number]['key'], Entry>
  github: string
}

export const Header = ({ content }: { content: LandingContent }): React.JSX.Element => {
  const [paused, setPaused] = useState(false)
  const pawStill = useBaseUrl('/img/landing-paw-wave.webp')

  return (
    <div className={styles.page}>
      <main>
        <section className={styles.hero} aria-labelledby="landing-title">
          <div className={`${styles.container} ${styles.heroInner}`}>
            <div className={styles.heroCopy}>
              <p className={styles.kicker}>{content.kicker}</p>
              <h1 className={styles.title} id="landing-title">
                Kubernetes <span className={styles.titleAccent}>{content.titleAccent}</span>
              </h1>
              <p className={styles.description}>{content.description}</p>
              <div className={styles.actions}>
                <Link to={guideLinks.controlPlane.to} className={styles.primaryAction}>
                  {content.start}
                  <span className={styles.arrow} aria-hidden="true">
                    →
                  </span>
                </Link>
                <a href="#guides" className={styles.secondaryAction}>
                  {content.browse}
                  <span className={styles.arrow} aria-hidden="true">
                    ↓
                  </span>
                </a>
              </div>
            </div>

            <div className={styles.heroVisual}>
              <HeroPawScene className={styles.pawCanvas} paused={paused} />
              <button
                type="button"
                className={styles.pawMotion}
                data-paw-motion
                aria-label={content.pauseAnimation}
                aria-pressed={paused}
                onClick={() => setPaused(current => !current)}
              />
              <noscript>
                <img src={pawStill} className={styles.pawFallback} width={720} height={600} alt="" />
              </noscript>
            </div>
          </div>
        </section>

        <section className={styles.guides} id="guides" aria-labelledby="guides-title">
          <div className={styles.container}>
            <header className={styles.sectionHeading}>
              <h2 className={styles.sectionTitle} id="guides-title">
                {content.guidesHeading}
              </h2>
            </header>
            <ol className={styles.guideGrid}>
              {guideKeys.map(key => (
                <li key={key} className={styles.guideItem}>
                  <Link to={guideLinks[key].to} className={styles.guideLink}>
                    <span className={styles.guideMeta}>{guideLinks[key].stack}</span>
                    <h3 className={styles.guideTitle}>{content.guides[key].title}</h3>
                    <p className={styles.guideDescription}>{content.guides[key].description}</p>
                    <span className={styles.guideArrow} aria-hidden="true">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={styles.reference} id="reference" aria-labelledby="reference-title">
          <div className={`${styles.container} ${styles.referenceInner}`}>
            <div className={styles.referenceCopy}>
              <h2 className={styles.sectionTitle} id="reference-title">
                {content.referenceHeading}
              </h2>
              <p className={styles.sectionDescription}>{content.referenceDescription}</p>
            </div>
            <ul className={styles.referenceList}>
              {referenceLinks.map(({ key, to }) => (
                <li key={key} className={styles.referenceItem}>
                  <Link to={to} className={styles.referenceLink}>
                    <h3 className={styles.referenceTitle}>{content.reference[key].title}</h3>
                    <p className={styles.referenceDescription}>{content.reference[key].description}</p>
                    <span className={styles.referenceArrow} aria-hidden="true">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={`${styles.container} ${styles.footerInner}`}>
          <span className={styles.footerBrand}>In Cloud</span>
          <Link href="https://github.com/PRO-Robotech/in-cloud-docs" className={styles.footerLink}>
            {content.github}
            <span className={styles.arrow} aria-hidden="true">
              ↗
            </span>
          </Link>
        </div>
      </footer>
    </div>
  )
}
