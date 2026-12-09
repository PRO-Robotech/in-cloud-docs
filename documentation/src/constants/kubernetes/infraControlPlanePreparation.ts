import dedent from 'ts-dedent'
import { CERTIFICATES } from './certs'
import { CUSTOM_VALUE } from './customValue'
import { PORTS } from './ports'

export const METRICS_PROXY_RBAC = dedent`
  apiVersion: rbac.authorization.k8s.io/v1
  kind: ClusterRoleBinding
  metadata:
    name: kube-rbac-proxy-auth-delegator
  roleRef:
    apiGroup: rbac.authorization.k8s.io
    kind: ClusterRole
    name: system:auth-delegator
  subjects:
    - apiGroup: rbac.authorization.k8s.io
      kind: User
      name: system:kube-rbac-proxy
  ---
  apiVersion: rbac.authorization.k8s.io/v1
  kind: ClusterRole
  metadata:
    name: kube-rbac-proxy-metrics
  rules:
    - nonResourceURLs: [/metrics]
      verbs: [get]
  ---
  apiVersion: rbac.authorization.k8s.io/v1
  kind: ClusterRoleBinding
  metadata:
    name: kube-rbac-proxy-metrics
  roleRef:
    apiGroup: rbac.authorization.k8s.io
    kind: ClusterRole
    name: kube-rbac-proxy-metrics
  subjects:
    - apiGroup: rbac.authorization.k8s.io
      kind: User
      name: system:kube-rbac-proxy
`

const proxyKubeconfig = `${CUSTOM_VALUE.kubernetesBaseFolderPath.value}/rbac-proxy.conf`
const proxyClient = CERTIFICATES.kubernetesRbacProxyClient

export const RBAC_PROXY_KUBECONFIG_COMMANDS = dedent`
  RBAC_PROXY_CONFIG_TMP=$(mktemp "${proxyKubeconfig}.XXXXXX") &&
  kubectl config set-cluster kubernetes \\
    --certificate-authority="${CERTIFICATES.kubernetesCA.crtPath}" \\
    --embed-certs=true \\
    --server=https://127.0.0.1:${PORTS.kubeAPIServer.portNumber} \\
    --kubeconfig="$RBAC_PROXY_CONFIG_TMP" &&

  kubectl config set-credentials ${proxyClient.cname} \\
    --client-certificate="${proxyClient.crtPath}" \\
    --client-key="${proxyClient.keyPath}" \\
    --embed-certs=true \\
    --kubeconfig="$RBAC_PROXY_CONFIG_TMP" &&

  kubectl config set-context default \\
    --cluster=kubernetes \\
    --user=${proxyClient.cname} \\
    --kubeconfig="$RBAC_PROXY_CONFIG_TMP" &&

  kubectl config use-context default \\
    --kubeconfig="$RBAC_PROXY_CONFIG_TMP"
`

export const RBAC_PROXY_KUBECONFIG_PERMISSIONS = dedent`
  kubectl config current-context --kubeconfig="$RBAC_PROXY_CONFIG_TMP" >/dev/null &&
  chown 0:65532 "$RBAC_PROXY_CONFIG_TMP" &&
  chmod 0640 "$RBAC_PROXY_CONFIG_TMP" &&
  mv -f "$RBAC_PROXY_CONFIG_TMP" "${proxyKubeconfig}"
`
