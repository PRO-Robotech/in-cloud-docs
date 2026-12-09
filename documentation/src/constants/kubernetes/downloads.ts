/* eslint-disable no-template-curly-in-string */
import dedent from 'ts-dedent'
import { TDownloadItems } from '@site/src/customTypes/downloads'

export const DOWNLOAD_ARCHITECTURE = dedent`
  MACHINE_ARCH="$(uname -m)"
  case "$MACHINE_ARCH" in
    x86_64|amd64) DOWNLOAD_ARCH=amd64 ;;
    aarch64|arm64) DOWNLOAD_ARCH=arm64 ;;
    *)
      echo "Unsupported CPU architecture: $MACHINE_ARCH" >&2
      exit 1
      ;;
  esac
`

export const DOWNLOAD_VERSION: TDownloadItems = {
  kubelet: {
    path: '/usr/local/bin/kubelet',
    templateUrlBin: '${COMPONENT_VERSION}/bin/linux/${DOWNLOAD_ARCH}/kubelet',
    templateUrlBinCheckSum: '${COMPONENT_VERSION}/bin/linux/${DOWNLOAD_ARCH}/kubelet.sha256',
    baseUrl: 'https://dl.k8s.io',
  },
  kubectl: {
    path: '/usr/local/bin/kubectl',
    templateUrlBin: '${COMPONENT_VERSION}/bin/linux/${DOWNLOAD_ARCH}/kubectl',
    templateUrlBinCheckSum: '${COMPONENT_VERSION}/bin/linux/${DOWNLOAD_ARCH}/kubectl.sha256',
    baseUrl: 'https://dl.k8s.io',
  },
  kubeadm: {
    path: '/usr/local/bin/kubeadm',
    templateUrlBin: '${COMPONENT_VERSION}/bin/linux/${DOWNLOAD_ARCH}/kubeadm',
    templateUrlBinCheckSum: '${COMPONENT_VERSION}/bin/linux/${DOWNLOAD_ARCH}/kubeadm.sha256',
    baseUrl: 'https://dl.k8s.io',
  },
  runc: {
    path: '/usr/local/bin/runc',
    templateUrlBin: '${COMPONENT_VERSION}/runc.${DOWNLOAD_ARCH}',
    templateUrlBinCheckSum: '${COMPONENT_VERSION}/runc.sha256sum',
    baseUrl: 'https://github.com/opencontainers/runc/releases/download',
  },
  containerd: {
    path: '/usr/local/bin/',
    templateUrlBin: 'v${COMPONENT_VERSION}/containerd-${COMPONENT_VERSION}-linux-${DOWNLOAD_ARCH}.tar.gz',
    templateUrlBinCheckSum: 'v${COMPONENT_VERSION}/containerd-${COMPONENT_VERSION}-linux-${DOWNLOAD_ARCH}.tar.gz.sha256sum',
    baseUrl: 'https://github.com/containerd/containerd/releases/download',
  },
  crictl: {
    path: '/usr/local/bin/crictl',
    templateUrlBin: '${COMPONENT_VERSION}/crictl-${COMPONENT_VERSION}-linux-${DOWNLOAD_ARCH}.tar.gz',
    templateUrlBinCheckSum: '${COMPONENT_VERSION}/crictl-${COMPONENT_VERSION}-linux-${DOWNLOAD_ARCH}.tar.gz.sha256',
    baseUrl: 'https://github.com/kubernetes-sigs/cri-tools/releases/download',
  },
  etcdctl: {
    path: '/usr/local/bin/',
    templateUrlBin: '${COMPONENT_VERSION}/etcd-${COMPONENT_VERSION}-linux-${DOWNLOAD_ARCH}.tar.gz',
    templateUrlBinCheckSum: '${COMPONENT_VERSION}/SHA256SUMS',
    baseUrl: 'https://github.com/etcd-io/etcd/releases/download',
  },
}
