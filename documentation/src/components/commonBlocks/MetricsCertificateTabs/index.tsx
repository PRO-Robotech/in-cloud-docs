import React, { type ReactNode } from 'react'
import CodeBlock from '@theme/CodeBlock'
import TabItem from '@theme/TabItem'
import { CertificateStatusCheck } from '@site/src/components/commonBlocks/CertificateStatusCheck'
import { CUSTOM_VALUE } from '@site/src/constants/kubernetes/customValue'
import { METRICS_CERTIFICATE_SCRIPTS } from '@site/src/constants/kubernetes/infraControlPlanePreparation'

type Locale = 'ru' | 'en'

const certificates: {
  name: keyof typeof METRICS_CERTIFICATE_SCRIPTS
  label: string
  purpose: Record<Locale, ReactNode>
}[] = [
  {
    name: 'controller-manager-server',
    label: 'Controller server',
    purpose: {
      ru: 'Серверный сертификат kube-controller-manager для HTTPS-эндпоинтов, включая метрики.',
      en: 'The kube-controller-manager server certificate for HTTPS endpoints, including metrics.',
    },
  },
  {
    name: 'scheduler-server',
    label: 'Scheduler server',
    purpose: {
      ru: 'Серверный сертификат kube-scheduler для HTTPS-эндпоинтов, включая метрики.',
      en: 'The kube-scheduler server certificate for HTTPS endpoints, including metrics.',
    },
  },
  {
    name: 'rbac-proxy-server',
    label: 'kube-rbac-proxy server',
    purpose: {
      ru: 'Серверный сертификат kube-rbac-proxy на порту метрик.',
      en: 'The kube-rbac-proxy server certificate for its metrics port.',
    },
  },
  {
    name: 'rbac-proxy-client',
    label: 'kube-rbac-proxy client',
    purpose: {
      ru: (
        <>
          Клиентский сертификат с CN <code>system:kube-rbac-proxy</code> для аутентификации перед kube-apiserver и
          HTTPS-эндпоинтами kube-controller-manager и kube-scheduler. Прокси проверяет сертификаты этих компонентов по{' '}
          <code>/etc/kubernetes/pki/ca.crt</code>.
        </>
      ),
      en: (
        <>
          The client certificate has the common name <code>system:kube-rbac-proxy</code> and authenticates the proxy to
          kube-apiserver and the HTTPS endpoints of kube-controller-manager and kube-scheduler. The proxy verifies their
          certificates against <code>/etc/kubernetes/pki/ca.crt</code>.
        </>
      ),
    },
  },
]

const instructions = {
  ru: {
    purpose: 'Назначение',
    heading: 'Генерация сертификата',
    prerequisites: (
      <>
        Для Hard Way и kubeadm выполните команды с правами root на каждом управляющем узле после получения{' '}
        <code>ca.crt</code> и <code>ca.key</code> в <code>/etc/kubernetes/pki</code>. CA Kubernetes подписывает
        сертификат.
      </>
    ),
  },
  en: {
    purpose: 'Purpose',
    heading: 'Generate the certificate',
    prerequisites: (
      <>
        For Hard Way and kubeadm, run the commands as root on each control-plane node after obtaining{' '}
        <code>ca.crt</code> and <code>ca.key</code> in <code>/etc/kubernetes/pki</code>. The Kubernetes CA signs the
        certificate.
      </>
    ),
  },
}

export function metricsCertificateTabs(locale: Locale): React.ReactElement[] {
  const { purpose, heading, prerequisites } = instructions[locale]

  return certificates.map(certificate => (
    <TabItem key={certificate.name} value={certificate.name} label={certificate.label}>
      <details open className="custom-gray-block">
        <summary>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
            <p style={{ marginBottom: 0 }}>{certificate.label}</p>
          </div>
        </summary>
        <blockquote>
          <p>
            <strong>{purpose}</strong>
            <br />
            {certificate.purpose[locale]}
          </p>
        </blockquote>
        <h4>{heading}</h4>
        <p>{prerequisites}</p>
        <CodeBlock language="bash">{METRICS_CERTIFICATE_SCRIPTS[certificate.name]}</CodeBlock>
        <CertificateStatusCheck
          method="openssl"
          certPath={`${CUSTOM_VALUE.kubernetesBaseFolderPath.value}/pki/${certificate.name}.crt`}
          certDisplayName={certificate.name}
          caDisplayName="kubernetes"
        />
      </details>
    </TabItem>
  ))
}
