/* eslint-disable import/no-default-export */
import React from 'react'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import Layout from '@theme/Layout'
import { Header, type LandingContent } from '@site/src/components/Landing/molecules'
import styles from '@site/src/components/Landing/molecules/Header/styles.module.css'

const home: Record<'ru' | 'en', LandingContent> = {
  ru: {
    kicker: 'Инженерная документация In Cloud',
    titleAccent: 'изнутри',
    description:
      'Соберите кластер вручную или через kubeadm. Разберитесь, как работают управляющий контур, сеть подов и DNS.',
    start: 'Открыть руководство',
    browse: 'Маршрут развёртывания',
    pauseAnimation: 'Пауза анимации',
    guidesHeading: 'Путь к работающему кластеру',
    guides: {
      controlPlane: {
        title: 'Управляющий контур',
        description: 'Подготовьте узлы, выпустите сертификаты и запустите Kubernetes API и etcd.',
      },
      network: {
        title: 'Сеть подов и DNS',
        description: 'Установите Cilium и CoreDNS и проверьте DNS-запросы из пода.',
      },
      workers: {
        title: 'Рабочие узлы',
        description: 'Настройте kubelet, присоедините узлы к кластеру и проверьте их готовность.',
      },
    },
    referenceHeading: 'Инженерный справочник',
    referenceDescription: 'Как устроен кластер и что проверять, когда возникают сбои.',
    reference: {
      components: {
        title: 'Компоненты Kubernetes',
        description: 'Назначение компонентов, их связи и размещение.',
      },
      certificates: {
        title: 'Сертификаты приложений',
        description: 'Кто подписывает сертификаты и как выпустить их для компонентов кластера.',
      },
      etcd: {
        title: 'Диагностика etcd',
        description: 'Проверка участников, состояния кластера и метрик.',
      },
    },
    github: 'Исходники на GitHub',
  },
  en: {
    kicker: 'In Cloud engineering documentation',
    titleAccent: 'from the inside',
    description:
      'Build a cluster by hand or with kubeadm. See how the control plane, Pod networking, and DNS fit together.',
    start: 'Open the guide',
    browse: 'Deployment steps',
    pauseAnimation: 'Pause animation',
    guidesHeading: 'From zero to a running cluster',
    guides: {
      controlPlane: {
        title: 'Control plane',
        description: 'Prepare the nodes, issue certificates, and start the Kubernetes API and etcd.',
      },
      network: {
        title: 'Pod networking and DNS',
        description: 'Install Cilium and CoreDNS and verify DNS lookups from a Pod.',
      },
      workers: {
        title: 'Worker nodes',
        description: 'Configure kubelet, join nodes to the cluster, and verify that they are ready.',
      },
    },
    referenceHeading: 'Engineering reference',
    referenceDescription: 'How the cluster fits together and what to check when something fails.',
    reference: {
      components: {
        title: 'Kubernetes components',
        description: 'What each component does, how it connects, and where it runs.',
      },
      certificates: {
        title: 'Component certificates',
        description: 'Who signs the certificates and how to issue them for cluster components.',
      },
      etcd: {
        title: 'etcd diagnostics',
        description: 'Check cluster members, health, and metrics.',
      },
    },
    github: 'Source on GitHub',
  },
}

const LandingPage = (): React.JSX.Element => {
  const { i18n } = useDocusaurusContext()
  const content = home[i18n.currentLocale === 'en' ? 'en' : 'ru']

  return (
    <Layout
      title={`Kubernetes ${content.titleAccent}`}
      description={content.description}
      wrapperClassName={styles.wrapper}
      noFooter
    >
      <Header content={content} />
    </Layout>
  )
}

export default LandingPage
