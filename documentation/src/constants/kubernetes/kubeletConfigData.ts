/* eslint-disable no-template-curly-in-string */
import dedent from 'ts-dedent'
import { CERTIFICATES } from '@site/src/constants/kubernetes/certs'
import { CUSTOM_VALUE } from '@site/src/constants/kubernetes/customValue'
import { PORTS } from '@site/src/constants/kubernetes/ports'
import { TCustomValueItems } from '../../customTypes/customValue'

const CONTROL_PLANE_KUBELET_HARDENING = dedent`
  failCgroupV1: true
  enableDebugFlagsHandler: false
  enableProfilingHandler: false
  enableSystemLogHandler: false
  protectKernelDefaults: true
  seccompDefault: true
`

export const KUBELET_KERNEL_DEFAULTS = dedent`
  vm.overcommit_memory = 1
  vm.panic_on_oom = 0
  kernel.panic = 10
  kernel.panic_on_oops = 1
  kernel.keys.root_maxkeys = 1000000
  kernel.keys.root_maxbytes = 25000000
`

export const CONTROL_PLANE_KUBELET_ARGS = {
  'cloud-provider': 'external',
  config: `${CUSTOM_VALUE.kuberneteKubeletFolderPath.value}/config-custom.yaml`,
  'node-labels': `node-group.wrapper.com/name=${CUSTOM_VALUE.clusterName.value}-control-plane`,
}

export const WORKER_KUBELET_ARGS = {
  config: `${CUSTOM_VALUE.kuberneteKubeletFolderPath.value}/config-custom.yaml`,
}

export const KUBELET_PAUSE_ARG = `--pod-infra-container-image=${CUSTOM_VALUE.baseDockerRegistry.value}/${CUSTOM_VALUE.pausedImage.value}`

export function formatKubeletFlags(controlPlane: boolean): string {
  const args = controlPlane ? CONTROL_PLANE_KUBELET_ARGS : WORKER_KUBELET_ARGS
  return [KUBELET_PAUSE_ARG, ...Object.entries(args).map(([name, value]) => `--${name}=${value}`)].join(' ')
}

export function formatKubeletConfig(controlPlane: boolean): string {
  return dedent`
    apiVersion: kubelet.config.k8s.io/v1beta1
    authentication:
      anonymous:
          enabled: false
      webhook:
          cacheTTL: 0s
          enabled: true
      x509:
        clientCAFile: "${CERTIFICATES.kubernetesCA.crtPath}"
    authorization:
      mode: Webhook
      webhook:
        cacheAuthorizedTTL: 0s
        cacheUnauthorizedTTL: 0s
    cgroupDriver: systemd
    ${controlPlane ? CONTROL_PLANE_KUBELET_HARDENING : ''}
    kubeReserved:
      cpu: 250m
      memory: 512Mi
      ephemeral-storage: "2Gi"
    systemReserved:
      cpu: 250m
      memory: 256Mi
      ephemeral-storage: "2Gi"
    evictionHard:
      memory.available: "128Mi"
    evictionPressureTransitionPeriod: 1m
    clusterDNS:
      - ${CUSTOM_VALUE.kubernetesDNSAddress.value}
    clusterDomain: ${CUSTOM_VALUE.kubernetesClusterDomain.value}
    containerLogMaxSize: "50Mi"
    containerRuntimeEndpoint: "unix://${CUSTOM_VALUE.criEndpoint.value}"
    cpuManagerReconcilePeriod: 0s
    fileCheckFrequency: 0s
    healthzBindAddress: 127.0.0.1
    healthzPort: ${PORTS.kubeletHealthz.portNumber}
    httpCheckFrequency: 0s
    imageGCHighThresholdPercent: 55
    imageGCLowThresholdPercent: 50
    imageMaximumGCAge: 0s
    imageMinimumGCAge: 0s
    kind: KubeletConfiguration
    logging:
      flushFrequency: 0
      options:
        json:
          infoBufferSize: "0"
        text:
          infoBufferSize: "0"
      verbosity: 0
    kubeAPIQPS: 50
    kubeAPIBurst: 100
    maxPods: 250
    memorySwap: {}
    nodeStatusReportFrequency: 5s
    nodeStatusUpdateFrequency: 5s
    podPidsLimit: 4096
    registerNode: true
    resolvConf: /run/systemd/resolve/resolv.conf
    rotateCertificates: true
    runtimeRequestTimeout: 0s
    serializeImagePulls: false
    serverTLSBootstrap: true
    shutdownGracePeriod: 15s
    shutdownGracePeriodCriticalPods: 5s
    staticPodPath: ${CUSTOM_VALUE.kubernetesBaseFolderPath.value}/manifests
    streamingConnectionIdleTimeout: 0s
    syncFrequency: 0s
    tlsMinVersion: "VersionTLS12"
    volumeStatsAggPeriod: 0s
    featureGates:
      RotateKubeletServerCertificate: true
    tlsCipherSuites:
      - "TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256"
      - "TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256"
      - "TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384"
      - "TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384"
      - "TLS_ECDHE_ECDSA_WITH_CHACHA20_POLY1305_SHA256"
      - "TLS_ECDHE_RSA_WITH_CHACHA20_POLY1305_SHA256"
  `
}

export const KUBELET_CONFIG_DATA: TCustomValueItems = {
  data: {
    value: formatKubeletConfig(false),
  },
}
