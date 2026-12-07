import dedent from 'ts-dedent'
import { CUSTOM_VALUE } from '@site/src/constants/kubernetes/customValue'

// Settings shared with the hosted client control plane that apply to local static Pods.
export const CLIENT_CONTROL_PLANE_API_ARGS = {
  'allow-privileged': 'true',
  'audit-log-batch-buffer-size': '10000',
  'audit-log-batch-max-size': '50',
  'audit-log-batch-max-wait': '5s',
  'audit-log-format': 'json',
  'audit-log-maxage': '1',
  'audit-log-maxbackup': '10',
  'audit-log-maxsize': '1000',
  'audit-log-mode': 'batch',
  'audit-log-path': CUSTOM_VALUE.kubernetesAPIAuditLogPath.value,
  'audit-policy-file': CUSTOM_VALUE.kubernetesAPIAuditPolicyPath.value,
  'enable-aggregator-routing': 'true',
  'kubelet-certificate-authority': `${CUSTOM_VALUE.kubernetesBaseFolderPath.value}/pki/ca.crt`,
  'logging-format': 'json',
  profiling: 'false',
  'service-account-issuer': `https://kubernetes.default.svc.${CUSTOM_VALUE.kubernetesClusterDomain.value}`,
  'shutdown-delay-duration': '10s',
  'shutdown-send-retry-after': 'true',
  'watch-cache': 'true',
}

export const CLIENT_CONTROL_PLANE_CONTROLLER_ARGS = {
  'allocate-node-cidrs': 'false',
  'cluster-signing-duration': '8760h0m0s',
  'concurrent-replicaset-syncs': '20',
  'logging-format': 'json',
  profiling: 'false',
  'terminated-pod-gc-threshold': '500',
}

export const CLIENT_CONTROL_PLANE_SCHEDULER_ARGS = {
  'logging-format': 'json',
  profiling: 'false',
}

export function formatKubeadmArgs(args: Record<string, string>): string {
  return Object.entries(args).map(([name, value]) => dedent`
    - name: ${name}
      value: ${JSON.stringify(value)}
  `).join('\n')
}

export const CLIENT_CONTROL_PLANE_PATCHES = dedent`
  install -d -m 0755 /etc/kubernetes/patches

  cat <<'EOF' > /etc/kubernetes/patches/kube-apiserver+strategic.yaml
  spec:
    containers:
      - name: kube-apiserver
        resources:
          requests:
            cpu: 100m
            memory: 128Mi
        readinessProbe:
          periodSeconds: 2
        startupProbe:
          initialDelaySeconds: 2
          periodSeconds: 2
          timeoutSeconds: 5
          failureThreshold: 125
  EOF

  cat <<'EOF' > /etc/kubernetes/patches/kube-controller-manager+strategic.yaml
  spec:
    containers:
      - name: kube-controller-manager
        resources:
          requests:
            cpu: 40m
            memory: 128Mi
        startupProbe:
          initialDelaySeconds: 2
          periodSeconds: 2
          timeoutSeconds: 5
          failureThreshold: 125
  EOF

  cat <<'EOF' > /etc/kubernetes/patches/kube-scheduler+strategic.yaml
  spec:
    containers:
      - name: kube-scheduler
        resources:
          requests:
            cpu: 20m
            memory: 100Mi
        startupProbe:
          initialDelaySeconds: 2
          periodSeconds: 2
          timeoutSeconds: 5
          failureThreshold: 125
  EOF
`
