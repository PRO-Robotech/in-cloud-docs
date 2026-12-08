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

const CONTROL_PLANE_SETUP = dedent`
  set -euo pipefail
  umask 077

  kube_dir=/etc/kubernetes
  pki=$kube_dir/pki
  if [[ ! -s $pki/ca.crt || ! -s $pki/ca.key ]]; then
    echo 'Create or download the Kubernetes CA in step 12 before continuing.' >&2
    exit 1
  fi

  exec 9>/run/lock/kthw-infra-preparation.lock
  flock 9
  tmp=$(mktemp -d)
  trap 'rm -rf -- "$tmp"' EXIT
`

function metricsCertificate(
  name: string,
  subject: string,
  serverName: string,
  includeClusterFqdn = false,
) {
  const clusterName = 'cluster_name=${CLUSTER_NAME:-' + CUSTOM_VALUE.clusterName.value + '}'
  const dnsName = `$cluster_name-${serverName}`
  const verify = `-purpose sslserver -verify_hostname "${dnsName}" -verify_ip 127.0.0.1`
  const extensions = dedent`
    keyUsage = critical, keyEncipherment, dataEncipherment
    extendedKeyUsage = serverAuth
    subjectAltName = DNS:${dnsName},DNS:${dnsName}.kube-system,DNS:${dnsName}.kube-system.svc,IP:127.0.0.1${includeClusterFqdn ? `,DNS:${dnsName}.kube-system.svc.cluster.local` : ''}
  `

  return dedent`
    (
      ${CONTROL_PLANE_SETUP}
      ${clusterName}
      cert="$pki/${name}"
      subject='${subject}'

      if [[ -s $cert.crt && -s $cert.key ]] &&
        openssl verify ${verify} -CAfile "$pki/ca.crt" "$cert.crt" >/dev/null 2>&1 &&
        [[ $(openssl x509 -in "$cert.crt" -noout -subject -nameopt RFC2253) == "subject=CN=$subject" ]] &&
        [[ $(openssl x509 -in "$cert.crt" -noout -pubkey) == "$(openssl pkey -in "$cert.key" -pubout)" ]]; then
        exit 0
      fi

      cat > "$tmp/extensions.cnf" <<EOF
    ${extensions}
    EOF
      openssl genrsa -out "$tmp/leaf.key" 2048
      openssl req -new -key "$tmp/leaf.key" -subj "/CN=$subject" -out "$tmp/leaf.csr"
      openssl x509 -req -in "$tmp/leaf.csr" -CA "$pki/ca.crt" -CAkey "$pki/ca.key" \\
        -set_serial "0x$(openssl rand -hex 16)" -days 365 -sha256 \\
        -extfile "$tmp/extensions.cnf" -out "$tmp/leaf.crt"
      install -m 0600 "$tmp/leaf.key" "$cert.key"
      install -m 0644 "$tmp/leaf.crt" "$cert.crt"
    )
  `
}

export const METRICS_CERTIFICATE_SCRIPTS = {
  'controller-manager-server': metricsCertificate('controller-manager-server', 'system:kube-controller-manager-server', 'controller-manager'),
  'scheduler-server': metricsCertificate('scheduler-server', 'system:kube-scheduler-server', 'scheduler', true),
}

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

export const STATIC_POD_FILE_PERMISSIONS = dedent`
  #Type Path                                              Mode User  Group Age
  z    /etc/kubernetes                                   0755 -     -     -
  z    /etc/kubernetes/pki                               0755 -     -     -
  z    /etc/kubernetes/pki/etcd                          0755 -     -     -
  z    /etc/kubernetes/admission                         0755 -     -     -
  z    /etc/kubernetes/pki/*.crt                         0644 0     0     -
  z    /etc/kubernetes/pki/etcd/*.crt                    0644 0     0     -
  z    /etc/kubernetes/pki/sa.pub                        0644 0     0     -
  z    /etc/kubernetes/rbac-proxy.conf                   0644 0     0     -

  d    /var/lib/etcd                                     0700 65010 65010 -
  Z    /var/lib/etcd                                     -    65010 65010 -
  z    /etc/kubernetes/pki/etcd/server.key               0600 65010 65010 -
  z    /etc/kubernetes/pki/etcd/peer.key                 0600 65010 65010 -

  d    /var/log/kubernetes/audit                         0750 65011 65011 -
  Z    /var/log/kubernetes/audit                         -    65011 65011 -
  z    /etc/kubernetes/pki/apiserver.key                 0600 65011 65011 -
  z    /etc/kubernetes/pki/apiserver-etcd-client.key     0600 65011 65011 -
  z    /etc/kubernetes/pki/apiserver-kubelet-client.key  0600 65011 65011 -
  z    /etc/kubernetes/pki/front-proxy-client.key        0600 65011 65011 -
  z    /etc/kubernetes/pki/sa.key                        0640 0     65020 -

  z    /etc/kubernetes/pki/ca.key                        0600 65012 65012 -
  z    /etc/kubernetes/pki/controller-manager-server.key 0600 65012 65012 -
  z    /etc/kubernetes/controller-manager.conf           0600 65012 65012 -
  z    /etc/kubernetes/pki/scheduler-server.key          0600 65013 65013 -
  z    /etc/kubernetes/scheduler.conf                    0600 65013 65013 -
  z    /etc/kubernetes/pki/rbac-proxy-server.key         0640 0     65532 -
  z    /etc/kubernetes/pki/rbac-proxy-client.key         0640 0     65532 -
`
