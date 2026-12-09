import dedent from 'ts-dedent'
import { CUSTOM_VALUE } from './customValue'

export const CONTAINERD_CONFIG = dedent`
  version = 4
  imports = ["/etc/containerd/conf.d/*.toml"]
`

export const CONTAINERD_CRI_CONFIG = dedent`
  version = 4

  [plugins.'io.containerd.cri.v1.images'.pinned_images]
    sandbox = "${CUSTOM_VALUE.baseDockerRegistry.value}/${CUSTOM_VALUE.pausedImage.value}"

  [plugins.'io.containerd.cri.v1.images'.registry]
    config_path = "/etc/containerd/certs.d/"

  [plugins.'io.containerd.cri.v1.runtime'.containerd.runtimes.runc]
    runtime_type = "io.containerd.runc.v2"

  [plugins.'io.containerd.cri.v1.runtime'.containerd.runtimes.runc.options]
    SystemdCgroup = true
`
