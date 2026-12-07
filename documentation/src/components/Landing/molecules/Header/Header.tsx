import React from 'react'
import Link from '@docusaurus/Link'
import useBaseUrl from '@docusaurus/useBaseUrl'
import styles from './styles.module.css'

const topics = [
  { key: 'components', to: '/tech-docs/kubernetes/components/components' },
  { key: 'network', to: '/blog/kubernetes-the-hard-way#pod-network-and-dns' },
  { key: 'workers', to: '/blog/kubernetes-the-hard-way-workers' },
] as const

export type LandingContent = {
  titleAccent: string
  description: string
  start: string
  documentation: string
  topicsHeading: string
  topics: Record<(typeof topics)[number]['key'], { title: string; description: string }>
}

export function Header({ content }: { content: LandingContent }) {
  const clusterImage = useBaseUrl('/img/platform-cluster.jpg')

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <section className={styles.hero} aria-labelledby="landing-title">
          <div className={styles.heroCopy}>
            <h1 className={styles.title} id="landing-title">
              Kubernetes <span className={styles.titleAccent}>{content.titleAccent}</span>
            </h1>
            <p className={styles.description}>{content.description}</p>
            <div className={styles.actions}>
              <Link to="/blog/kubernetes-the-hard-way" className={styles.primaryAction}>
                {content.start}
                <span className={styles.arrow} aria-hidden="true">
                  →
                </span>
              </Link>
              <Link to="/tech-docs/kubernetes/about" className={styles.secondaryAction}>
                {content.documentation}
                <span className={styles.arrow} aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
          </div>
          <figure className={styles.artwork}>
            <img className={styles.heroImage} src={clusterImage} width={1200} height={900} alt="" />
          </figure>
        </section>

        <nav className={styles.topics} aria-labelledby="landing-topics">
          <h2 className={styles.topicsHeading} id="landing-topics">
            {content.topicsHeading}
          </h2>
          <div className={styles.topicGrid}>
            {topics.map(({ key, to }) => (
              <Link key={key} to={to} className={styles.topic}>
                <span className={styles.topicTitle}>{content.topics[key].title}</span>
                <span className={styles.topicDescription}>{content.topics[key].description}</span>
                <span className={styles.topicArrow} aria-hidden="true">
                  →
                </span>
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </main>
  )
}
