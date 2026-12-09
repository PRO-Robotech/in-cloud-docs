"use strict";(Array.isArray(globalThis.webpackChunkdocumentation)?globalThis.webpackChunkdocumentation:globalThis.webpackChunkdocumentation=[]).push([[1648],{83349(e,s,n){n.r(s),n.d(s,{assets:()=>h,contentTitle:()=>l,default:()=>k,frontMatter:()=>u,metadata:()=>i,toc:()=>m});const i=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeAPI/admissionConfig","title":"admissionConfig","description":"The kube-apiserver loads this Pod Security configuration at startup. The default profile is restricted, and kube-system is exempt. A namespace can override the default with Pod Security labels.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeAPI/admissionConfig.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeAPI","slug":"/tech-docs/kubernetes/components/kubeAPI/admissionConfig","permalink":"/en/tech-docs/kubernetes/components/kubeAPI/admissionConfig","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var t=n(74848),o=n(28453),a=n(84146),r=n(57390),c=n(44349);const d=a.A`
  cat <<'EOF' > ${c.M.kubernetesBaseFolderPath.value}/admission/admission-config.yaml
  apiVersion: apiserver.config.k8s.io/v1
  kind: AdmissionConfiguration
  plugins:
    - name: PodSecurity
      configuration:
        apiVersion: pod-security.admission.config.k8s.io/v1
        kind: PodSecurityConfiguration
        defaults:
          enforce: restricted
          enforce-version: latest
          audit: restricted
          audit-version: latest
          warn: restricted
          warn-version: latest
        exemptions:
          usernames: []
          runtimeClasses: []
          namespaces: [kube-system]
  EOF
`;const u={},l=void 0,h={},m=[];function p(e){const s={blockquote:"blockquote",code:"code",p:"p",...(0,o.R)(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.blockquote,{children:["\n",(0,t.jsxs)(s.p,{children:["The kube-apiserver loads this Pod Security configuration at startup. The default profile is ",(0,t.jsx)(s.code,{children:"restricted"}),", and ",(0,t.jsx)(s.code,{children:"kube-system"})," is exempt. A namespace can override the default with Pod Security labels."]}),"\n"]}),"\n",(0,t.jsx)("h3",{children:"Create the working directory"}),"\n",(0,t.jsx)(r.A,{language:"bash",children:a.A`
  mkdir -p ${c.M.kubernetesBaseFolderPath.value}/admission
`}),"\n",(0,t.jsx)("h3",{children:"Working directory permissions"}),"\n",(0,t.jsx)(r.A,{language:"bash",children:a.A`
  chmod 0755 ${c.M.kubernetesBaseFolderPath.value}/admission
`}),"\n",(0,t.jsx)("h3",{children:"Create the Pod Security configuration"}),"\n",(0,t.jsx)(r.A,{language:"bash",children:d}),"\n",(0,t.jsx)("h3",{children:"Configuration file permissions"}),"\n",(0,t.jsx)(r.A,{language:"bash",children:a.A`
  chown 0:0 ${c.M.kubernetesBaseFolderPath.value}/admission/admission-config.yaml
  chmod 0644 ${c.M.kubernetesBaseFolderPath.value}/admission/admission-config.yaml
`})]})}function k(e={}){const{wrapper:s}={...(0,o.R)(),...e.components};return s?(0,t.jsx)(s,{...e,children:(0,t.jsx)(p,{...e})}):p(e)}}}]);