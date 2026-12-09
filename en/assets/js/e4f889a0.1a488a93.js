"use strict";(Array.isArray(globalThis.webpackChunkdocumentation)?globalThis.webpackChunkdocumentation:globalThis.webpackChunkdocumentation=[]).push([[316],{81009(n,e,t){t.r(e),t.d(e,{assets:()=>h,contentTitle:()=>m,default:()=>x,frontMatter:()=>p,metadata:()=>o,toc:()=>f});const o=JSON.parse('{"id":"tech-docs/kubernetes/components/containerd/payload/configFiles","title":"configFiles","description":"Creating working directories","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/containerd/payload/configFiles.mdx","sourceDirName":"tech-docs/kubernetes/components/containerd/payload","slug":"/tech-docs/kubernetes/components/containerd/payload/configFiles","permalink":"/en/tech-docs/kubernetes/components/containerd/payload/configFiles","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var i=t(74848),r=t(28453),c=t(84146),s=t(57390),a=t(44349);const d=c.A`
  version = 4
  imports = ["/etc/containerd/conf.d/*.toml"]
`,l=c.A`
  version = 4

  [plugins.'io.containerd.cri.v1.images'.pinned_images]
    sandbox = "${a.M.baseDockerRegistry.value}/${a.M.pausedImage.value}"

  [plugins.'io.containerd.cri.v1.images'.registry]
    config_path = "/etc/containerd/certs.d/"

  [plugins.'io.containerd.cri.v1.runtime'.containerd.runtimes.runc]
    runtime_type = "io.containerd.runc.v2"

  [plugins.'io.containerd.cri.v1.runtime'.containerd.runtimes.runc.options]
    SystemdCgroup = true
`;var u=t(9792),g=t(59804);const p={},m=void 0,h={},f=[];function k(n){return(0,i.jsxs)(g.A,{groupId:"install-type",children:[(0,i.jsxs)(u.A,{value:"Bash",children:[(0,i.jsx)("h4",{children:"Creating working directories"}),(0,i.jsx)(s.A,{language:"bash",children:c.A`
      mkdir -p /etc/containerd/
      mkdir -p /etc/containerd/conf.d
      mkdir -p /etc/containerd/certs.d
    `}),(0,i.jsx)("h4",{children:"Base configuration file"}),(0,i.jsx)(s.A,{language:"bash",children:c.A`
      cat <<"EOF" > /etc/containerd/config.toml
      ${d}
      EOF
    `}),(0,i.jsx)("h4",{children:"Custom configuration file template"}),(0,i.jsx)(s.A,{language:"bash",children:c.A`
      cat <<"EOF" > /etc/containerd/conf.d/in-cloud.toml
      ${l}
      EOF
    `})]}),(0,i.jsxs)(u.A,{value:"Cloud-init",children:[(0,i.jsx)("h4",{children:"Base configuration file"}),(0,i.jsx)(s.A,{language:"yaml",children:c.A`
      - path: /etc/containerd/config.toml
        owner: root:root
        permissions: '0644'
        content: |
          ${d}
    `}),(0,i.jsx)("h4",{children:"Custom configuration file template"}),(0,i.jsx)(s.A,{language:"yaml",children:c.A`
      - path: /etc/containerd/conf.d/in-cloud.toml
        owner: root:root
        permissions: '0644'
        content: |
          ${l}
    `})]})]})}function x(n={}){const{wrapper:e}={...(0,r.R)(),...n.components};return e?(0,i.jsx)(e,{...n,children:(0,i.jsx)(k,{...n})}):k()}}}]);