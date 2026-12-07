import dedent from 'ts-dedent'
import { stringify } from 'yaml'
import { COMPONENTS_VERSION } from '@site/src/constants/kubernetes/componentsVersion'
import { CUSTOM_VALUE } from '@site/src/constants/kubernetes/customValue'
import { PORTS } from '@site/src/constants/kubernetes/ports'

export const INFRA_POD_SUBNET = '10.244.0.0/16'
export const INFRA_OIDC_ISSUER = 'https://127.0.0.1:5554'
export const INFRA_RBAC_PROXY_IMAGE = 'quay.io/brancz/kube-rbac-proxy:v0.21.0'
export const INFRA_PATCH_DIRECTORY = `${CUSTOM_VALUE.kubernetesBaseFolderPath.value}/patches`

const kubernetes = CUSTOM_VALUE.kubernetesBaseFolderPath.value
const pki = `${kubernetes}/pki`
const etcdPki = `${pki}/etcd`
const serviceSubnet = CUSTOM_VALUE.kubernetesServiceCIDR.value
const apiPort = PORTS.kubeAPIServer.portNumber
const etcdPort = PORTS.etcdServer.portNumber
const peerPort = PORTS.etcdPeer.portNumber
const etcdMetricsPort = PORTS.etcdMetricServer.portNumber
const controllerPort = PORTS.kubeControllerManager.portNumber
const schedulerPort = PORTS.kubeScheduler.portNumber
const controllerConfig = `${kubernetes}/controller-manager.conf`
const schedulerConfig = `${kubernetes}/scheduler.conf`
const oidcCA = `${pki}/ca-oidc.crt`
const auditDir = '/var/log/kubernetes/audit/'
const admissionDir = `${kubernetes}/admission`
const etcdDataDir = '/var/lib/etcd'

type Component = 'kube-apiserver' | 'kube-controller-manager' | 'kube-scheduler' | 'etcd'
type Args = Record<string, string>

export interface InfraClusterOptions {
  oidcIssuer?: string
  podSubnet?: string
}

interface StaticPodOptions extends InfraClusterOptions {
  address?: string
  nodeName?: string
  clusterName?: string
  initialEtcdCluster?: string
  joinEtcd?: boolean
}

type Volume = {
  name: string
  hostPath: string
  mountPath: string
  pathType: 'File' | 'FileOrCreate' | 'Directory' | 'DirectoryOrCreate'
  readOnly?: true
}

function volume(name: string, hostPath: string, pathType: Volume['pathType'], readOnly?: true): Volume {
  return { name, hostPath, mountPath: hostPath, pathType, readOnly }
}

export const INFRA_EXTRA_VOLUMES = {
  'kube-apiserver': [
    volume('k8s-audit-policy', CUSTOM_VALUE.kubernetesAPIAuditPolicyPath.value, 'File', true),
    volume('k8s-audit', auditDir, 'DirectoryOrCreate'),
    volume('k8s-ca-oidc-crt', oidcCA, 'File', true),
    volume('k8s-admission', admissionDir, 'Directory', true),
  ],
  'kube-controller-manager': [
    volume('k8s-controller-manager-crt', `${pki}/controller-manager-server.crt`, 'File', true),
    volume('k8s-controller-manager-key', `${pki}/controller-manager-server.key`, 'File', true),
  ],
  'kube-scheduler': [
    volume('k8s-scheduler-crt', `${pki}/scheduler-server.crt`, 'File', true),
    volume('k8s-scheduler-key', `${pki}/scheduler-server.key`, 'File', true),
  ],
}

export const INFRA_ETCD = {
  imageRepository: CUSTOM_VALUE.baseDockerRegistry.value,
  imageTag: COMPONENTS_VERSION.etcd.value,
  dataDir: etcdDataDir,
  serverCertSANs: ['127.0.0.1'],
  peerCertSANs: ['127.0.0.1'],
}

export function infraExtraArgs(
  clusterName: string,
  { oidcIssuer = INFRA_OIDC_ISSUER, podSubnet = INFRA_POD_SUBNET }: InfraClusterOptions = {},
): Record<Component, Args> {
  return {
    'kube-apiserver': {
      'admission-control-config-file': `${admissionDir}/admission-config.yaml`,
      'anonymous-auth': 'true',
      'api-audiences': 'konnectivity-server',
      'audit-log-batch-buffer-size': '10000',
      'audit-log-batch-max-size': '50',
      'audit-log-batch-max-wait': '5s',
      'audit-log-maxage': '1',
      'audit-log-maxbackup': '10',
      'audit-log-maxsize': '1000',
      'audit-log-mode': 'batch',
      'audit-log-path': CUSTOM_VALUE.kubernetesAPIAuditLogPath.value,
      'audit-policy-file': CUSTOM_VALUE.kubernetesAPIAuditPolicyPath.value,
      'authorization-mode': 'Node,RBAC',
      'client-ca-file': `${pki}/ca.crt`,
      'enable-admission-plugins': [
        'NamespaceLifecycle', 'LimitRanger', 'ServiceAccount', 'DefaultStorageClass',
        'DefaultTolerationSeconds', 'MutatingAdmissionWebhook', 'ValidatingAdmissionWebhook',
        'ResourceQuota', 'NodeRestriction', 'PodSecurity', 'StorageObjectInUseProtection',
        'PersistentVolumeClaimResize', 'RuntimeClass',
      ].join(','),
      'enable-aggregator-routing': 'true',
      'enable-bootstrap-token-auth': 'true',
      'etcd-cafile': `${etcdPki}/ca.crt`,
      'etcd-certfile': `${pki}/apiserver-etcd-client.crt`,
      'etcd-keyfile': `${pki}/apiserver-etcd-client.key`,
      'etcd-servers': `https://127.0.0.1:${etcdPort}`,
      'kubelet-client-certificate': `${pki}/apiserver-kubelet-client.crt`,
      'kubelet-client-key': `${pki}/apiserver-kubelet-client.key`,
      'logging-format': 'json',
      'oidc-ca-file': oidcCA,
      'oidc-client-id': 'kubernetes',
      'oidc-issuer-url': oidcIssuer,
      'oidc-username-claim': 'email',
      profiling: 'false',
      'proxy-client-cert-file': `${pki}/front-proxy-client.crt`,
      'proxy-client-key-file': `${pki}/front-proxy-client.key`,
      'requestheader-allowed-names': 'front-proxy-client',
      'requestheader-client-ca-file': `${pki}/front-proxy-ca.crt`,
      'requestheader-extra-headers-prefix': 'X-Remote-Extra-',
      'requestheader-group-headers': 'X-Remote-Group',
      'requestheader-username-headers': 'X-Remote-User',
      'service-account-issuer': `https://kubernetes.default.svc.${CUSTOM_VALUE.kubernetesClusterDomain.value}`,
      'service-account-key-file': `${pki}/sa.pub`,
      'service-account-signing-key-file': `${pki}/sa.key`,
      'service-cluster-ip-range': serviceSubnet,
      'tls-cert-file': `${pki}/apiserver.crt`,
      'tls-private-key-file': `${pki}/apiserver.key`,
      v: '2',
      'watch-cache': 'false',
    },
    'kube-controller-manager': {
      'authentication-kubeconfig': controllerConfig,
      'authorization-always-allow-paths': '/healthz,/readyz,/livez,/metrics',
      'authorization-kubeconfig': controllerConfig,
      'bind-address': '127.0.0.1',
      'client-ca-file': `${pki}/ca.crt`,
      'cloud-provider': 'external',
      'cluster-cidr': podSubnet,
      'cluster-name': clusterName,
      'cluster-signing-cert-file': `${pki}/ca.crt`,
      'cluster-signing-duration': '720h0m0s',
      'cluster-signing-key-file': `${pki}/ca.key`,
      'concurrent-replicaset-syncs': '20',
      controllers: '*,bootstrapsigner,tokencleaner',
      kubeconfig: controllerConfig,
      'logging-format': 'json',
      'node-monitor-grace-period': '40s',
      'node-monitor-period': '5s',
      'node-startup-grace-period': '1m0s',
      'node-sync-period': '0s',
      profiling: 'false',
      'requestheader-client-ca-file': `${pki}/front-proxy-ca.crt`,
      'root-ca-file': `${pki}/ca.crt`,
      'service-account-private-key-file': `${pki}/sa.key`,
      'service-cluster-ip-range': serviceSubnet,
      'terminated-pod-gc-threshold': '50',
      'tls-cert-file': `${pki}/controller-manager-server.crt`,
      'tls-private-key-file': `${pki}/controller-manager-server.key`,
      'use-service-account-credentials': 'true',
      v: '2',
    },
    'kube-scheduler': {
      'bind-address': '127.0.0.1',
      'leader-elect': 'true',
      'logging-format': 'json',
      'tls-cert-file': `${pki}/scheduler-server.crt`,
      'tls-private-key-file': `${pki}/scheduler-server.key`,
    },
    etcd: {
      'auto-compaction-retention': '8',
      'cert-file': `${etcdPki}/server.crt`,
      'client-cert-auth': 'true',
      'data-dir': etcdDataDir,
      'election-timeout': '1500',
      'heartbeat-interval': '250',
      'key-file': `${etcdPki}/server.key`,
      'listen-metrics-urls': `http://0.0.0.0:${etcdMetricsPort}`,
      logger: 'zap',
      'max-snapshots': '10',
      'max-wals': '10',
      metrics: 'extensive',
      'peer-cert-file': `${etcdPki}/peer.crt`,
      'peer-client-cert-auth': 'true',
      'peer-key-file': `${etcdPki}/peer.key`,
      'peer-trusted-ca-file': `${etcdPki}/ca.crt`,
      'quota-backend-bytes': '10737418240',
      'snapshot-count': '10000',
      'trusted-ca-file': `${etcdPki}/ca.crt`,
    },
  }
}

function hostVolume({ hostPath, name, pathType }: Volume) {
  return { hostPath: { path: hostPath, type: pathType }, name }
}

function volumeMount({ mountPath, name, readOnly }: Volume) {
  return { mountPath, name, readOnly }
}

function containerSecurity(runAsUser: number, canBind = false) {
  return {
    runAsNonRoot: true,
    runAsUser,
    runAsGroup: runAsUser,
    allowPrivilegeEscalation: false,
    readOnlyRootFilesystem: true,
    capabilities: { drop: ['ALL'], ...(canBind && { add: ['NET_BIND_SERVICE'] }) },
  }
}

const components = {
  'kube-apiserver': { uid: 65011, port: apiPort, requests: { cpu: '250m' } },
  'kube-controller-manager': { uid: 65012, port: controllerPort, requests: { cpu: '200m' } },
  'kube-scheduler': { uid: 65013, port: schedulerPort, requests: { cpu: '100m' } },
  etcd: { uid: 65010, port: etcdMetricsPort, requests: { cpu: '100m', memory: '100Mi' } },
}

const proxyVolumes = [
  volume('rbac-proxy-server-crt', `${pki}/rbac-proxy-server.crt`, 'File', true),
  volume('rbac-proxy-server-key', `${pki}/rbac-proxy-server.key`, 'File', true),
  volume('rbac-proxy-client-crt', `${pki}/rbac-proxy-client.crt`, 'File', true),
  volume('rbac-proxy-client-key', `${pki}/rbac-proxy-client.key`, 'File', true),
  volume('rbac-proxy-kubeconfig', `${kubernetes}/rbac-proxy.conf`, 'File', true),
]

const kubeCA = volume('kube-ca', `${pki}/ca.crt`, 'File', true)
const etcdCerts = volume('etcd-certs', etcdPki, 'DirectoryOrCreate', true)
const etcdData = volume('etcd-data', etcdDataDir, 'DirectoryOrCreate')
const systemCAs = [
  volume('ca-certs', '/etc/ssl/certs', 'DirectoryOrCreate', true),
  volume('etc-ca-certificates', '/etc/ca-certificates', 'DirectoryOrCreate', true),
  volume('usr-local-share-ca-certificates', '/usr/local/share/ca-certificates', 'DirectoryOrCreate', true),
  volume('usr-share-ca-certificates', '/usr/share/ca-certificates', 'DirectoryOrCreate', true),
]

const podPatch = {
  'kube-apiserver': { dnsPolicy: 'ClusterFirstWithHostNet', supplementalGroups: [65020] },
  'kube-controller-manager': { supplementalGroups: [65020] },
  'kube-scheduler': {},
  etcd: {},
}

function podSecurity(component: Component) {
  return {
    appArmorProfile: { type: 'RuntimeDefault' },
    ...('supplementalGroups' in podPatch[component] && { supplementalGroups: [65020] }),
  }
}

function proxy(component: Exclude<Component, 'kube-apiserver'>) {
  const port = { 'kube-controller-manager': 11044, 'kube-scheduler': 11045, etcd: 11047 }[component]
  const upstreamPort = components[component].port
  const etcd = component === 'etcd'
  return {
    name: 'rbac-proxy',
    image: INFRA_RBAC_PROXY_IMAGE,
    securityContext: containerSecurity(65532),
    args: [
      `--secure-listen-address=0.0.0.0:${port}`,
      `--upstream=${etcd ? `http://127.0.0.1:${upstreamPort}/` : `https://127.0.0.1:${upstreamPort}`}`,
      ...(etcd ? ['--allow-paths=/metrics'] : []),
      `--tls-cert-file=${pki}/rbac-proxy-server.crt`,
      `--tls-private-key-file=${pki}/rbac-proxy-server.key`,
      ...(etcd ? [] : [
        `--upstream-ca-file=${pki}/ca.crt`,
        `--upstream-client-cert-file=${pki}/rbac-proxy-client.crt`,
        `--upstream-client-key-file=${pki}/rbac-proxy-client.key`,
      ]),
      `--kubeconfig=${kubernetes}/rbac-proxy.conf`,
      ...(etcd ? [] : ['--auth-header-fields-enabled']),
      '--v=2',
    ],
    ports: [{ name: 'https-metrics', containerPort: port, protocol: 'TCP' }],
    volumeMounts: [...proxyVolumes, kubeCA].map(volumeMount),
  }
}

const yaml = (document: object) => stringify(document, { lineWidth: 0 }).trimEnd()

export function kubeadmArgs(args: Args) {
  return Object.entries(args).map(([name, value]) => ({ name, value }))
}

export function formatKubeadmArgs(args: Args): string {
  return yaml(kubeadmArgs(args))
}

function strategicPatch(component: Component): string {
  const main = { name: component, securityContext: containerSecurity(components[component].uid, component === 'kube-apiserver') }
  const header = { apiVersion: 'v1', kind: 'Pod' }
  const securityContext = podSecurity(component)
  if (component === 'kube-apiserver') {
    return yaml({ ...header, spec: { dnsPolicy: podPatch[component].dnsPolicy, securityContext, containers: [main] } })
  }

  return yaml({
    ...header,
    spec: {
      securityContext,
      containers: [
        {
          ...main,
          ...(component === 'etcd' && { volumeMounts: [volumeMount(etcdCerts)] }),
          ...(component === 'kube-controller-manager' && {
            volumeMounts: [{ mountPath: '/usr/libexec/kubernetes/kubelet-plugins/volume/exec', '$patch': 'delete' }],
          }),
        },
        proxy(component),
      ],
      volumes: [
        ...(component === 'kube-controller-manager' ? [{ name: 'flexvolume-dir', '$patch': 'delete' }] : []),
        ...[kubeCA, ...proxyVolumes].map(hostVolume),
      ],
    },
  })
}

export const INFRA_CONTROL_PLANE_PATCHES = [
  `install -d -m 0755 ${INFRA_PATCH_DIRECTORY}`,
  ...(['kube-apiserver', 'kube-controller-manager', 'kube-scheduler', 'etcd'] as const).map(component => dedent`
    cat <<'EOF' > ${INFRA_PATCH_DIRECTORY}/${component}0+strategic.yaml
    ${strategicPatch(component)}
    EOF
  `),
].join('\n\n')

function probe(host: string, path: string, scheme: 'HTTP' | 'HTTPS', failureThreshold: number) {
  return {
    httpGet: { host, path, port: 'probe-port', scheme },
    failureThreshold,
    timeoutSeconds: 15,
    ...(failureThreshold === 3 ? { periodSeconds: 1 } : { initialDelaySeconds: 10, periodSeconds: 10 }),
  }
}

function kubeadmDefaults(component: Component, opts: Required<Pick<StaticPodOptions, 'address' | 'nodeName'>> & StaticPodOptions): Args {
  const { address, nodeName, initialEtcdCluster = `${nodeName}=https://${address}:${peerPort}`, joinEtcd } = opts
  switch (component) {
    case 'kube-apiserver':
      return {
        'advertise-address': address,
        'allow-privileged': 'true',
        'kubelet-preferred-address-types': 'InternalIP,ExternalIP,Hostname',
        'secure-port': apiPort,
      }
    case 'kube-controller-manager':
      return { 'allocate-node-cidrs': 'true', 'leader-elect': 'true' }
    case 'kube-scheduler':
      return {
        'authentication-kubeconfig': schedulerConfig,
        'authorization-kubeconfig': schedulerConfig,
        kubeconfig: schedulerConfig,
      }
    case 'etcd':
      return {
        'advertise-client-urls': `https://${address}:${etcdPort}`,
        'feature-gates': 'InitialCorruptCheck=true',
        'initial-advertise-peer-urls': `https://${address}:${peerPort}`,
        'initial-cluster': initialEtcdCluster,
        ...(joinEtcd && { 'initial-cluster-state': 'existing' }),
        'listen-client-urls': `https://127.0.0.1:${etcdPort},https://${address}:${etcdPort}`,
        'listen-peer-urls': `https://${address}:${peerPort}`,
        name: nodeName,
        'watch-progress-notify-interval': '5s',
      }
  }
}

function mainVolumes(component: Component): Volume[] {
  switch (component) {
    case 'etcd':
      return [etcdCerts, etcdData]
    case 'kube-scheduler':
      return [...INFRA_EXTRA_VOLUMES[component], volume('kubeconfig', schedulerConfig, 'FileOrCreate', true)]
    case 'kube-apiserver':
    case 'kube-controller-manager':
      return [
        ...systemCAs,
        volume('k8s-certs', pki, 'DirectoryOrCreate', true),
        ...INFRA_EXTRA_VOLUMES[component],
        ...(component === 'kube-controller-manager' ? [volume('kubeconfig', controllerConfig, 'FileOrCreate', true)] : []),
      ].sort((a, b) => a.name.localeCompare(b.name, 'en'))
  }
}

export function formatStaticPod(component: Component, options: StaticPodOptions = {}): string {
  const address = options.address ?? '${MACHINE_LOCAL_ADDRESS}'
  const nodeName = options.nodeName ?? '${FULL_HOST_NAME}'
  const clusterName = options.clusterName ?? CUSTOM_VALUE.clusterName.value
  const etcd = component === 'etcd'
  const api = component === 'kube-apiserver'
  const controller = component === 'kube-controller-manager'
  const settings = components[component]
  const extraArgs = infraExtraArgs(clusterName, options)[component]
  const defaults = kubeadmDefaults(component, { ...options, address, nodeName })
  const command = [component, ...Object.entries({ ...defaults, ...extraArgs }).map(([name, value]) => `--${name}=${value}`)]
  const host = api ? address : etcd ? '0.0.0.0' : '127.0.0.1'
  const scheme = etcd ? 'HTTP' : 'HTTPS'
  const livePath = controller ? '/healthz' : '/livez'
  const volumes = mainVolumes(component)
  const mounts = (etcd ? [etcdData, etcdCerts] : volumes).map(volumeMount)
  const annotations = api ? {
    'kubeadm.kubernetes.io/kube-apiserver.advertise-address.endpoint': `${address}:${apiPort}`,
  } : etcd ? {
    'kubeadm.kubernetes.io/etcd.advertise-client-urls': `https://${address}:${etcdPort}`,
  } : undefined

  return yaml({
    apiVersion: 'v1',
    kind: 'Pod',
    metadata: {
      annotations,
      labels: { component, tier: 'control-plane' },
      name: component,
      namespace: 'kube-system',
    },
    spec: {
      containers: [
        {
          command,
          image: `${CUSTOM_VALUE.baseDockerRegistry.value}/${component}:${etcd ? INFRA_ETCD.imageTag : COMPONENTS_VERSION.kubernetes.value}`,
          imagePullPolicy: 'IfNotPresent',
          name: component,
          ports: [{ name: 'probe-port', containerPort: Number(settings.port), protocol: 'TCP' }],
          livenessProbe: probe(host, livePath, scheme, 8),
          readinessProbe: controller ? undefined : probe(host, '/readyz', scheme, 3),
          startupProbe: probe(host, etcd ? '/readyz' : livePath, scheme, 24),
          resources: { requests: settings.requests },
          securityContext: containerSecurity(settings.uid, api),
          volumeMounts: mounts,
        },
        ...(api ? [] : [{ ...proxy(component), resources: {} }]),
      ],
      dnsPolicy: api ? podPatch['kube-apiserver'].dnsPolicy : undefined,
      hostNetwork: true,
      priority: 2000001000,
      priorityClassName: 'system-node-critical',
      securityContext: { ...podSecurity(component), seccompProfile: { type: 'RuntimeDefault' } },
      volumes: (api ? volumes : [kubeCA, ...proxyVolumes, ...volumes]).map(hostVolume),
    },
    status: {},
  })
}
