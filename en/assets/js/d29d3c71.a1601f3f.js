"use strict";(Array.isArray(globalThis.webpackChunkdocumentation)?globalThis.webpackChunkdocumentation:globalThis.webpackChunkdocumentation=[]).push([[9968],{16085(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>l,default:()=>T,frontMatter:()=>d,metadata:()=>c,toc:()=>h});const c=JSON.parse('{"id":"tech-docs/kubernetes/certificates/examination/examinationOpensslComponent","title":"examinationOpensslComponent","description":"Prepare the certificate report script before checking the certificates and kubeconfigs.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/examination/examinationOpensslComponent.mdx","sourceDirName":"tech-docs/kubernetes/certificates/examination","slug":"/tech-docs/kubernetes/certificates/examination/examinationOpensslComponent","permalink":"/en/tech-docs/kubernetes/certificates/examination/examinationOpensslComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var a=n(74848),o=n(28453),r=n(57390),i=n(84146),s=n(44349);const d={},l=void 0,u={},h=[];function p(e){const t={a:"a",admonition:"admonition",blockquote:"blockquote",p:"p",...(0,o.R)(),...e.components};return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)(t.blockquote,{children:["\n",(0,a.jsxs)(t.p,{children:[(0,a.jsx)(t.a,{href:"/tech-docs/kubernetes/certificates/center-authority/all-ca#certificate-report",children:"Prepare the certificate report script"})," before checking the certificates and kubeconfigs."]}),"\n"]}),"\n",(0,a.jsx)("h4",{children:"Running the script for all certificates/kubeconfigs"}),"\n",(0,a.jsx)(r.A,{language:"bash",children:i.A`
    ${s.M.kubernetesBaseFolderPath.value}/openssl/cert-report.sh
  `}),"\n",(0,a.jsx)(t.admonition,{title:"Note",type:"warning",children:(0,a.jsx)(r.A,{language:"bash",children:i.A`
  CERTIFICATE                EXPIRES                  RESIDUAL TIME   CERTIFICATE AUTHORITY   EXTERNALLY MANAGED
  admin.conf                 Oct 22, 2025 22:06 UTC   364d            ca                      no
  apiserver                  Oct 22, 2025 22:06 UTC   364d            ca                      no
  apiserver-etcd-client      Oct 22, 2025 22:06 UTC   364d            etcd-ca                 no
  apiserver-kubelet-client   Oct 22, 2025 22:06 UTC   364d            ca                      no
  controller-manager.conf    Oct 22, 2025 22:06 UTC   364d            ca                      no
  etcd-healthcheck-client    Oct 22, 2025 22:06 UTC   364d            etcd-ca                 no
  etcd-peer                  Oct 22, 2025 22:06 UTC   364d            etcd-ca                 no
  etcd-server                Oct 22, 2025 22:06 UTC   364d            etcd-ca                 no
  front-proxy-client         Oct 22, 2025 22:06 UTC   364d            front-proxy-ca          no
  scheduler.conf             Oct 22, 2025 22:06 UTC   364d            ca                      no
  super-admin.conf           Oct 22, 2025 22:06 UTC   364d            ca                      no

  CERTIFICATE AUTHORITY   EXPIRES                  RESIDUAL TIME   EXTERNALLY MANAGED
  ca                      Oct 20, 2034 22:04 UTC   9y              no
  etcd-ca                 Oct 20, 2034 22:04 UTC   9y              no
  front-proxy-ca          Oct 20, 2034 22:04 UTC   9y              no
`})}),"\n",(0,a.jsx)("h4",{children:"Running the script for a single certificate/kubeconfig"}),"\n",(0,a.jsx)(r.A,{language:"bash",children:i.A`
    ${s.M.kubernetesBaseFolderPath.value}/openssl/cert-report.sh ${s.M.kubernetesBaseFolderPath.value}/pki/ca.crt
  `}),"\n",(0,a.jsx)(t.admonition,{title:"Note",type:"warning",children:(0,a.jsx)(r.A,{language:"bash",children:i.A`
  CERTIFICATE                EXPIRES                  RESIDUAL TIME   CERTIFICATE AUTHORITY   EXTERNALLY MANAGED


  CERTIFICATE AUTHORITY   EXPIRES                  RESIDUAL TIME   EXTERNALLY MANAGED
  ca                      Oct 20, 2034 22:04 UTC   9y              no
`})})]})}function T(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,a.jsx)(t,{...e,children:(0,a.jsx)(p,{...e})}):p(e)}}}]);