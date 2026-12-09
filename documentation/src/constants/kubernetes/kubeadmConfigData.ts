import { stringify } from 'yaml'
import { COMPONENTS_VERSION } from '@site/src/constants/kubernetes/componentsVersion'
import {
  INFRA_ETCD,
  INFRA_EXTRA_VOLUMES,
  INFRA_POD_SUBNET,
  InfraClusterOptions,
  infraExtraArgs,
  kubeadmArgs,
} from '@site/src/constants/kubernetes/infraControlPlaneArgs'
import { CUSTOM_VALUE } from '@site/src/constants/kubernetes/customValue'
import { PORTS } from '@site/src/constants/kubernetes/ports'
import { TCustomValueItems } from '../../customTypes/customValue'

type KubeadmClusterOptions = InfraClusterOptions & { baseDomain?: string }

export function formatKubeadmClusterConfig(
  clusterName: string,
  endpointHost: string,
  options: KubeadmClusterOptions = {},
): string {
  const args = infraExtraArgs(clusterName, options)
  const baseDomain = options.baseDomain ?? CUSTOM_VALUE.kubernetesBaseDomain.value

  return stringify({
    apiVersion: 'kubeadm.k8s.io/v1beta4',
    kind: 'ClusterConfiguration',
    clusterName,
    certificatesDir: `${CUSTOM_VALUE.kubernetesBaseFolderPath.value}/pki`,
    controlPlaneEndpoint: `${endpointHost}:${PORTS.kubeAPIServer.portNumber}`,
    imageRepository: CUSTOM_VALUE.baseDockerRegistry.value,
    networking: {
      serviceSubnet: CUSTOM_VALUE.kubernetesServiceCIDR.value,
      podSubnet: options.podSubnet ?? INFRA_POD_SUBNET,
      dnsDomain: CUSTOM_VALUE.kubernetesClusterDomain.value,
    },
    kubernetesVersion: COMPONENTS_VERSION.kubernetes.value,
    dns: { disabled: true },
    proxy: { disabled: true },
    etcd: { local: { ...INFRA_ETCD, extraArgs: kubeadmArgs(args.etcd) } },
    apiServer: {
      certSANs: [
        '127.0.0.1',
        endpointHost,
        `api-int.${clusterName}.${baseDomain}`,
        `api.${clusterName}.internal`,
        `api-int.${clusterName}.internal`,
      ],
      extraArgs: kubeadmArgs(args['kube-apiserver']),
      extraVolumes: INFRA_EXTRA_VOLUMES['kube-apiserver'],
    },
    controllerManager: {
      extraArgs: kubeadmArgs(args['kube-controller-manager']),
      extraVolumes: INFRA_EXTRA_VOLUMES['kube-controller-manager'],
    },
    scheduler: {
      extraArgs: kubeadmArgs(args['kube-scheduler']),
      extraVolumes: INFRA_EXTRA_VOLUMES['kube-scheduler'],
    },
  }, { lineWidth: 0 }).trimEnd()
}

export const KUBEADM_CONFIG_DATA: TCustomValueItems = {
  data: {
    value: formatKubeadmClusterConfig('${CLUSTER_NAME}', '${INTERNAL_API}', { baseDomain: '${BASE_DOMAIN}' }),
  },
}
