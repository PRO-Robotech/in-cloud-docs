/* eslint-disable import/no-default-export */
import React from 'react'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import Layout from '@theme/Layout'
import { Header, type LandingContent } from '@site/src/components/Landing/molecules'

const home: Record<'ru' | 'en', LandingContent> = {
  ru: {
    titleAccent: 'изнутри',
    description:
      'Инженерная документация In-Cloud. Разверните кластер и разберитесь, как работают управляющий контур, сеть подов и DNS.',
    start: 'Начать с Hard Way',
    documentation: 'Техническая документация',
    topicsHeading: 'Быстрый доступ',
    topics: {
      components: {
        title: 'Компоненты Kubernetes',
        description: 'Что делает каждый компонент и где он запускается.',
      },
      network: {
        title: 'Сеть подов и DNS',
        description: 'Установка Cilium и CoreDNS, проверка связности и разрешения имён.',
      },
      workers: {
        title: 'Подключение воркеров',
        description: 'Настройка узлов, выдача сертификатов и проверка регистрации.',
      },
    },
  },
  en: {
    titleAccent: 'from the inside',
    description:
      'Engineering documentation for In-Cloud. Set up a cluster and learn how the control plane, Pod networking, and DNS work.',
    start: 'Start with the Hard Way',
    documentation: 'Technical documentation',
    topicsHeading: 'Quick links',
    topics: {
      components: {
        title: 'Kubernetes components',
        description: 'What each component does and where it runs.',
      },
      network: {
        title: 'Pod networking and DNS',
        description: 'Install Cilium and CoreDNS and verify connectivity and name resolution.',
      },
      workers: {
        title: 'Joining worker nodes',
        description: 'Set up nodes, issue certificates, and verify registration.',
      },
    },
  },
}

export default function LandingPage() {
  const { i18n } = useDocusaurusContext()
  const content = home[i18n.currentLocale === 'en' ? 'en' : 'ru']

  return (
    <Layout title={`Kubernetes ${content.titleAccent}`} description={content.description}>
      <Header content={content} />
    </Layout>
  )
}
