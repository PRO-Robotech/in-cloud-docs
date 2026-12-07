import dedent from 'ts-dedent'
import { KUBE_API_ARGS } from '@site/src/constants/kubernetes/kubeAPIArgs'
import { COMPONENTS_VERSION } from '@site/src/constants/kubernetes/componentsVersion'
import {
  CLIENT_CONTROL_PLANE_API_ARGS,
  CLIENT_CONTROL_PLANE_CONTROLLER_ARGS,
  CLIENT_CONTROL_PLANE_SCHEDULER_ARGS,
  formatKubeadmArgs,
} from '@site/src/constants/kubernetes/clientControlPlaneArgs'
import { CUSTOM_VALUE } from '@site/src/constants/kubernetes/customValue'
import { TCustomValueItems } from '../../customTypes/customValue'

export const formatKubeadmClusterConfig = (clusterName: string, endpointHost: string) => dedent`
  apiVersion: kubeadm.k8s.io/v1beta4
  kind: ClusterConfiguration
  clusterName: "${clusterName}"
  certificatesDir: ${CUSTOM_VALUE.kubernetesBaseFolderPath.value}/pki
  controlPlaneEndpoint: "${endpointHost}:${KUBE_API_ARGS.securePort.value}"
  imageRepository: "${CUSTOM_VALUE.baseDockerRegistry.value}"
  networking:
    serviceSubnet: ${CUSTOM_VALUE.kubernetesServiceCIDR.value}
    dnsDomain: ${CUSTOM_VALUE.kubernetesClusterDomain.value}
  kubernetesVersion: ${COMPONENTS_VERSION.kubernetes.value}
  dns:
    disabled: true
  proxy:
    disabled: true
  etcd:
    local:
      imageTag: "${COMPONENTS_VERSION.etcd.value}"
      dataDir: "/var/lib/etcd"
  apiServer:
    extraArgs:
      ${formatKubeadmArgs(CLIENT_CONTROL_PLANE_API_ARGS)}
    extraVolumes:
      - name: k8s-audit
        hostPath: /var/log/kubernetes/audit/
        mountPath: /var/log/kubernetes/audit/
        pathType: DirectoryOrCreate
      - name: k8s-audit-policy
        hostPath: ${CUSTOM_VALUE.kubernetesAPIAuditPolicyPath.value}
        mountPath: ${CUSTOM_VALUE.kubernetesAPIAuditPolicyPath.value}
        readOnly: true
        pathType: File
    certSANs:
      - "127.0.0.1"
      - "${endpointHost}"
  controllerManager:
    extraArgs:
      ${formatKubeadmArgs({
        ...CLIENT_CONTROL_PLANE_CONTROLLER_ARGS,
        'cluster-name': clusterName,
      })}
  scheduler:
    extraArgs:
      ${formatKubeadmArgs(CLIENT_CONTROL_PLANE_SCHEDULER_ARGS)}
`

export const KUBEADM_CONFIG_DATA: TCustomValueItems = {
  data: {
    value: formatKubeadmClusterConfig('${CLUSTER_NAME}', '${INTERNAL_API}'),
  },
}
