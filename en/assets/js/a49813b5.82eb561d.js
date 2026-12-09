"use strict";(Array.isArray(globalThis.webpackChunkdocumentation)?globalThis.webpackChunkdocumentation:globalThis.webpackChunkdocumentation=[]).push([[5124],{80303(e,t,n){n.r(t),n.d(t,{assets:()=>l,contentTitle:()=>u,default:()=>p,frontMatter:()=>d,metadata:()=>c,toc:()=>h});const c=JSON.parse('{"id":"tech-docs/kubernetes/certificates/center-authority/downloadCAKubeadmComponent","title":"downloadCAKubeadmComponent","description":"This section depends on the following sections:","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/center-authority/downloadCAKubeadmComponent.mdx","sourceDirName":"tech-docs/kubernetes/certificates/center-authority","slug":"/tech-docs/kubernetes/certificates/center-authority/downloadCAKubeadmComponent","permalink":"/en/tech-docs/kubernetes/certificates/center-authority/downloadCAKubeadmComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var o=n(74848),s=n(28453),i=n(44349),r=n(57390),a=n(84146);const d={},u=void 0,l={},h=[];function k(e){const t={a:"a",admonition:"admonition",li:"li",p:"p",ul:"ul",...(0,s.R)(),...e.components};return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)(t.admonition,{title:"Note",type:"warning",children:[(0,o.jsx)(t.p,{children:"This section depends on the following sections:"}),(0,o.jsxs)(t.ul,{children:["\n",(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.a,{href:"/en/tech-docs/kubernetes/components/kubeadm/lifecycleSettings",children:"Kubeadm Configs"}),"."]}),"\n"]})]}),"\n",(0,o.jsx)("h4",{children:"Download the CA certificates and keys"}),"\n",(0,o.jsx)(r.A,{language:"bash",children:a.A`
  kubeadm join phase control-plane-prepare download-certs \\
    --config=${i.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,o.jsx)("h4",{children:"PKI directory permissions"}),"\n",(0,o.jsx)(r.A,{language:"bash",children:a.A`
  chmod 0755 /etc/kubernetes /etc/kubernetes/pki /etc/kubernetes/pki/etcd
`}),"\n",(0,o.jsx)("h4",{children:"Permissions for the downloaded certificates and keys"}),"\n",(0,o.jsx)(r.A,{language:"bash",children:a.A`
  chown 65012:65012 /etc/kubernetes/pki/ca.key
  chmod 0600 /etc/kubernetes/pki/ca.key
  chown 0:65020 /etc/kubernetes/pki/sa.key
  chmod 0640 /etc/kubernetes/pki/sa.key
  chown 0:0 /etc/kubernetes/pki/ca.crt /etc/kubernetes/pki/etcd/ca.crt /etc/kubernetes/pki/front-proxy-ca.crt /etc/kubernetes/pki/sa.pub
  chmod 0644 /etc/kubernetes/pki/ca.crt /etc/kubernetes/pki/etcd/ca.crt /etc/kubernetes/pki/front-proxy-ca.crt /etc/kubernetes/pki/sa.pub
`}),"\n",(0,o.jsx)(t.admonition,{title:"Command output",type:"note",children:(0,o.jsx)(r.A,{language:"bash",children:a.A`
  [preflight] Reading configuration from the cluster...
  [preflight] FYI: You can look at this config file with 'kubectl -n kube-system get cm kubeadm-config -o yaml'
  [download-certs] Downloading the certificates in Secret "kubeadm-certs" in the "kube-system" Namespace
  [download-certs] Saving the certificates to the folder: "/etc/kubernetes/pki"
`})})]})}function p(e={}){const{wrapper:t}={...(0,s.R)(),...e.components};return t?(0,o.jsx)(t,{...e,children:(0,o.jsx)(k,{...e})}):k(e)}}}]);