"use strict";(Array.isArray(globalThis.webpackChunkdocumentation)?globalThis.webpackChunkdocumentation:globalThis.webpackChunkdocumentation=[]).push([[676],{76392(t,e,c){c.r(e),c.d(e,{assets:()=>l,contentTitle:()=>r,default:()=>h,frontMatter:()=>i,metadata:()=>n,toc:()=>u});const n=JSON.parse('{"id":"tech-docs/etcd/components/etcdbrctl/checks/statusStaticPodInstall","title":"statusStaticPodInstall","description":"{dedent`","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/components/etcdbrctl/checks/statusStaticPodInstall.mdx","sourceDirName":"tech-docs/etcd/components/etcdbrctl/checks","slug":"/tech-docs/etcd/components/etcdbrctl/checks/statusStaticPodInstall","permalink":"/en/tech-docs/etcd/components/etcdbrctl/checks/statusStaticPodInstall","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=c(74848),a=c(28453),o=c(84146),d=c(57390);const i={},r=void 0,l={},u=[];function m(t){const e={admonition:"admonition",...(0,a.R)(),...t.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(d.A,{language:"bash",children:o.A`
  crictl pods --name etcd-backup -o yaml | head -20
`}),"\n",(0,s.jsx)(e.admonition,{title:"Command output",type:"note",children:(0,s.jsx)(d.A,{language:"bash",children:o.A`
  items:
  - id: ...
    metadata:
      name: etcd-backup-...
      namespace: kube-system
    state: SANDBOX_READY
`})})]})}function h(t={}){const{wrapper:e}={...(0,a.R)(),...t.components};return e?(0,s.jsx)(e,{...t,children:(0,s.jsx)(m,{...t})}):m(t)}}}]);