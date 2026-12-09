"use strict";(Array.isArray(globalThis.webpackChunkdocumentation)?globalThis.webpackChunkdocumentation:globalThis.webpackChunkdocumentation=[]).push([[9746],{309(e,s,n){n.r(s),n.d(s,{ADMISSION_CONFIG_FILE:()=>m,assets:()=>l,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>i,toc:()=>h});const i=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeAPI/admissionConfig","title":"admissionConfig","description":"kube-apiserver \u0437\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u0442 \u043a\u043e\u043d\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u044e Pod Security \u043f\u0440\u0438 \u0437\u0430\u043f\u0443\u0441\u043a\u0435. \u041f\u043e \u0443\u043c\u043e\u043b\u0447\u0430\u043d\u0438\u044e \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 \u043f\u0440\u043e\u0444\u0438\u043b\u044c restricted, \u0430 kube-system \u0438\u0441\u043a\u043b\u044e\u0447\u0451\u043d \u0438\u0437 \u043f\u0440\u043e\u0432\u0435\u0440\u043e\u043a. \u041f\u0440\u043e\u0444\u0438\u043b\u044c \u0434\u043b\u044f \u043a\u043e\u043d\u043a\u0440\u0435\u0442\u043d\u043e\u0433\u043e \u043f\u0440\u043e\u0441\u0442\u0440\u0430\u043d\u0441\u0442\u0432\u0430 \u0438\u043c\u0451\u043d \u043c\u043e\u0436\u043d\u043e \u0437\u0430\u0434\u0430\u0442\u044c \u043c\u0435\u0442\u043a\u0430\u043c\u0438 Pod Security.","source":"@site/docs/tech-docs/kubernetes/components/kubeAPI/admissionConfig.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeAPI","slug":"/tech-docs/kubernetes/components/kubeAPI/admissionConfig","permalink":"/tech-docs/kubernetes/components/kubeAPI/admissionConfig","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var o=n(74848),t=n(28453),r=n(84146),a=n(57390),c=n(44349);const d={},u=void 0,l={},m=r.A`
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
`,h=[];function k(e){const s={blockquote:"blockquote",code:"code",p:"p",...(0,t.R)(),...e.components};return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)(s.blockquote,{children:["\n",(0,o.jsxs)(s.p,{children:["kube-apiserver \u0437\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u0442 \u043a\u043e\u043d\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u044e Pod Security \u043f\u0440\u0438 \u0437\u0430\u043f\u0443\u0441\u043a\u0435. \u041f\u043e \u0443\u043c\u043e\u043b\u0447\u0430\u043d\u0438\u044e \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 \u043f\u0440\u043e\u0444\u0438\u043b\u044c ",(0,o.jsx)(s.code,{children:"restricted"}),", \u0430 ",(0,o.jsx)(s.code,{children:"kube-system"})," \u0438\u0441\u043a\u043b\u044e\u0447\u0451\u043d \u0438\u0437 \u043f\u0440\u043e\u0432\u0435\u0440\u043e\u043a. \u041f\u0440\u043e\u0444\u0438\u043b\u044c \u0434\u043b\u044f \u043a\u043e\u043d\u043a\u0440\u0435\u0442\u043d\u043e\u0433\u043e \u043f\u0440\u043e\u0441\u0442\u0440\u0430\u043d\u0441\u0442\u0432\u0430 \u0438\u043c\u0451\u043d \u043c\u043e\u0436\u043d\u043e \u0437\u0430\u0434\u0430\u0442\u044c \u043c\u0435\u0442\u043a\u0430\u043c\u0438 Pod Security."]}),"\n"]}),"\n",(0,o.jsx)("h3",{children:"\u0421\u043e\u0437\u0434\u0430\u043d\u0438\u0435 \u0440\u0430\u0431\u043e\u0447\u0435\u0439 \u0434\u0438\u0440\u0435\u043a\u0442\u043e\u0440\u0438\u0438"}),"\n",(0,o.jsx)(a.A,{language:"bash",children:r.A`
  mkdir -p ${c.M.kubernetesBaseFolderPath.value}/admission
`}),"\n",(0,o.jsx)("h3",{children:"\u041f\u0440\u0430\u0432\u0430 \u043d\u0430 \u0440\u0430\u0431\u043e\u0447\u0443\u044e \u0434\u0438\u0440\u0435\u043a\u0442\u043e\u0440\u0438\u044e"}),"\n",(0,o.jsx)(a.A,{language:"bash",children:r.A`
  chmod 0755 ${c.M.kubernetesBaseFolderPath.value}/admission
`}),"\n",(0,o.jsx)("h3",{children:"\u0421\u043e\u0437\u0434\u0430\u043d\u0438\u0435 \u043a\u043e\u043d\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u0438 Pod Security"}),"\n",(0,o.jsx)(a.A,{language:"bash",children:m}),"\n",(0,o.jsx)("h3",{children:"\u041f\u0440\u0430\u0432\u0430 \u043d\u0430 \u0444\u0430\u0439\u043b \u043a\u043e\u043d\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u0438"}),"\n",(0,o.jsx)(a.A,{language:"bash",children:r.A`
  chown 0:0 ${c.M.kubernetesBaseFolderPath.value}/admission/admission-config.yaml
  chmod 0644 ${c.M.kubernetesBaseFolderPath.value}/admission/admission-config.yaml
`})]})}function b(e={}){const{wrapper:s}={...(0,t.R)(),...e.components};return s?(0,o.jsx)(s,{...e,children:(0,o.jsx)(k,{...e})}):k(e)}}}]);