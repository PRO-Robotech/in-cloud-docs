import dedent from 'ts-dedent'
import { CUSTOM_VALUE } from './customValue'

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

export const RBAC_PROXY_KUBECONFIG = dedent`
  apiVersion: v1
  kind: Config
  preferences: {}
  clusters:
    - name: my-cluster
      cluster:
        server: https://127.0.0.1:6443
        certificate-authority: /etc/kubernetes/pki/ca.crt
  users:
    - name: my-user
      user:
        client-certificate: /etc/kubernetes/pki/rbac-proxy-client.crt
        client-key: /etc/kubernetes/pki/rbac-proxy-client.key
  contexts:
    - name: my-context
      context:
        cluster: my-cluster
        user: my-user
  current-context: my-context
`
