"use strict";(Array.isArray(globalThis.webpackChunkdocumentation)?globalThis.webpackChunkdocumentation:globalThis.webpackChunkdocumentation=[]).push([[883,3161,3479],{99931(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>l,default:()=>p,frontMatter:()=>o,metadata:()=>r,toc:()=>d});const r=JSON.parse('{"id":"tech-docs/kubernetes/certificates/all-certificates","title":"5.2.2. All certificates","description":"5.2.2.1. Certificate generation","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/allCertificates.mdx","sourceDirName":"tech-docs/kubernetes/certificates","slug":"/tech-docs/kubernetes/certificates/all-certificates","permalink":"/en/tech-docs/kubernetes/certificates/all-certificates","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{"id":"all-certificates"},"sidebar":"techDocs","previous":{"title":"5.2.1.5. \u041f\u0440\u043e\u0432\u0435\u0440\u043a\u0430","permalink":"/en/tech-docs/kubernetes/components/all-components-ready"},"next":{"title":"5.2.2.1. \u0426\u0410","permalink":"/en/tech-docs/kubernetes/certificates/center-authority/all-ca"}}');var c=n(74848),i=n(28453),s=n(55215),a=n(49887);const o={id:"all-certificates"},l="5.2.2. All certificates",u={},d=[{value:"5.2.2.1. Certificate generation",id:"5221-certificate-generation",level:2},...s.toc,{value:"5.2.2.2. Kubeconfig generation",id:"5222-kubeconfig-generation",level:2},...a.toc];function k(e){const t={h1:"h1",h2:"h2",header:"header",...(0,i.R)(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(t.header,{children:(0,c.jsx)(t.h1,{id:"522-all-certificates",children:"5.2.2. All certificates"})}),"\n",(0,c.jsx)(t.h2,{id:"5221-certificate-generation",children:"5.2.2.1. Certificate generation"}),"\n",(0,c.jsx)(s.default,{}),"\n",(0,c.jsx)(t.h2,{id:"5222-kubeconfig-generation",children:"5.2.2.2. Kubeconfig generation"}),"\n",(0,c.jsx)(a.default,{})]})}function p(e={}){const{wrapper:t}={...(0,i.R)(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(k,{...e})}):k(e)}},55215(e,t,n){n.r(t),n.d(t,{assets:()=>b,contentTitle:()=>h,default:()=>x,frontMatter:()=>f,metadata:()=>r,toc:()=>g});const r=JSON.parse('{"id":"tech-docs/kubernetes/certificates/allCertificatesComponent","title":"allCertificatesComponent","description":"This section describes the generation of all certificates.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/allCertificatesComponent.mdx","sourceDirName":"tech-docs/kubernetes/certificates","slug":"/tech-docs/kubernetes/certificates/allCertificatesComponent","permalink":"/en/tech-docs/kubernetes/certificates/allCertificatesComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var c=n(74848),i=n(28453),s=n(53474),a=n(44349),o=n(57390),l=n(84146);function u(e){const t={admonition:"admonition",...(0,i.R)(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("h4",{children:"Certificate generation"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  kubeadm init phase certs all \\
    --config=${a.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,c.jsx)("h4",{children:"Certificate and key permissions"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  chmod 0755 /etc/kubernetes /etc/kubernetes/pki /etc/kubernetes/pki/etcd
  chown 65012:65012 /etc/kubernetes/pki/ca.key
  chmod 0600 /etc/kubernetes/pki/ca.key
  chown 0:0 \\
    /etc/kubernetes/pki/apiserver.crt \\
    /etc/kubernetes/pki/apiserver-etcd-client.crt \\
    /etc/kubernetes/pki/apiserver-kubelet-client.crt \\
    /etc/kubernetes/pki/front-proxy-client.crt \\
    /etc/kubernetes/pki/etcd/server.crt \\
    /etc/kubernetes/pki/etcd/peer.crt \\
    /etc/kubernetes/pki/etcd/healthcheck-client.crt \\
    /etc/kubernetes/pki/ca.crt \\
    /etc/kubernetes/pki/front-proxy-ca.crt \\
    /etc/kubernetes/pki/etcd/ca.crt \\
    /etc/kubernetes/pki/sa.pub
  chmod 0644 \\
    /etc/kubernetes/pki/apiserver.crt \\
    /etc/kubernetes/pki/apiserver-etcd-client.crt \\
    /etc/kubernetes/pki/apiserver-kubelet-client.crt \\
    /etc/kubernetes/pki/front-proxy-client.crt \\
    /etc/kubernetes/pki/etcd/server.crt \\
    /etc/kubernetes/pki/etcd/peer.crt \\
    /etc/kubernetes/pki/etcd/healthcheck-client.crt \\
    /etc/kubernetes/pki/ca.crt \\
    /etc/kubernetes/pki/front-proxy-ca.crt \\
    /etc/kubernetes/pki/etcd/ca.crt \\
    /etc/kubernetes/pki/sa.pub
  chown 65011:65011 \\
    /etc/kubernetes/pki/apiserver.key \\
    /etc/kubernetes/pki/apiserver-etcd-client.key \\
    /etc/kubernetes/pki/apiserver-kubelet-client.key \\
    /etc/kubernetes/pki/front-proxy-client.key
  chmod 0600 \\
    /etc/kubernetes/pki/apiserver.key \\
    /etc/kubernetes/pki/apiserver-etcd-client.key \\
    /etc/kubernetes/pki/apiserver-kubelet-client.key \\
    /etc/kubernetes/pki/front-proxy-client.key
  chown 65010:65010 /etc/kubernetes/pki/etcd/server.key /etc/kubernetes/pki/etcd/peer.key
  chmod 0600 /etc/kubernetes/pki/etcd/server.key /etc/kubernetes/pki/etcd/peer.key
  chown 0:65020 /etc/kubernetes/pki/sa.key
  chmod 0640 /etc/kubernetes/pki/sa.key
`}),"\n",(0,c.jsx)(t.admonition,{type:"note",children:(0,c.jsx)(o.A,{language:"bash",children:l.A`
  [certs] Using certificateDir folder "/etc/kubernetes/pki"
  [certs] Generating "ca" certificate and key
  [certs] Generating "apiserver" certificate and key
  [certs] apiserver serving cert is signed for DNS names [api.my-first-cluster.example.com kubernetes kubernetes.default kubernetes.default.svc kubernetes.default.svc.my-first-cluster.example.com pylcozuscb] and IPs [29.64.0.1 31.129.111.153 127.0.0.1]
  [certs] Generating "apiserver-kubelet-client" certificate and key
  [certs] Generating "front-proxy-ca" certificate and key
  [certs] Generating "front-proxy-client" certificate and key
  [certs] Generating "etcd/ca" certificate and key
  [certs] Generating "etcd/server" certificate and key
  [certs] etcd/server serving cert is signed for DNS names [localhost master-1.my-first-cluster.example.com pylcozuscb] and IPs [31.129.111.153 127.0.0.1 ::1]
  [certs] Generating "etcd/peer" certificate and key
  [certs] etcd/peer serving cert is signed for DNS names [localhost master-1.my-first-cluster.example.com pylcozuscb] and IPs [31.129.111.153 127.0.0.1 ::1]
  [certs] Generating "etcd/healthcheck-client" certificate and key
  [certs] Generating "apiserver-etcd-client" certificate and key
  [certs] Generating "sa" key and public key
`})})]})}function d(e={}){const{wrapper:t}={...(0,i.R)(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(u,{...e})}):u(e)}var k=n(9792),p=n(59804);const f={},h=void 0,b={},g=[{value:"Kubeadm certificates",id:"kubeadm-certificate-files",level:4},...s.RM];function m(e){const t={a:"a",admonition:"admonition",blockquote:"blockquote",h4:"h4",li:"li",p:"p",ul:"ul",...(0,i.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)(t.blockquote,{children:["\n",(0,c.jsx)(t.p,{children:"This section describes the generation of all certificates."}),"\n"]}),"\n",(0,c.jsx)(t.admonition,{type:"caution",children:(0,c.jsx)(t.p,{children:"Run this kubeadm phase to generate certificates together. It is also required before running the full kubeadm command in this guide."})}),"\n",(0,c.jsx)(t.h4,{id:"kubeadm-certificate-files",children:"Kubeadm certificates"}),"\n",(0,c.jsxs)(p.A,{groupId:"phase",children:[(0,c.jsx)(k.A,{value:"init",label:"Init",children:(0,c.jsxs)(n,{children:[(0,c.jsx)("summary",{children:(0,c.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,c.jsx)("p",{style:{marginBottom:0},children:"Generation of all certificates"}),(0,c.jsx)("p",{className:"obligatory-note-green",children:"\u25cf For kubeadm"})]})}),(0,c.jsx)(d,{}),(0,c.jsxs)(t.p,{children:["After running the phase, ",(0,c.jsx)(t.a,{href:"/blog/kubernetes-the-hard-way#metrics-proxy-certificates",children:"issue the server TLS certificates for metrics"})," on the tab for the same phase."]})]})}),(0,c.jsx)(k.A,{value:"join",label:"Join",children:(0,c.jsxs)(n,{children:[(0,c.jsx)("summary",{children:(0,c.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,c.jsx)("p",{style:{marginBottom:0},children:"Generation of all certificates"}),(0,c.jsx)("p",{className:"obligatory-note-green",children:"\u25cf For kubeadm"})]})}),(0,c.jsxs)(t.admonition,{title:"Note",type:"warning",children:[(0,c.jsx)(t.p,{children:"This section depends on the following sections:"}),(0,c.jsxs)(t.ul,{children:["\n",(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:"/tech-docs/kubernetes/certificates/center-authority/all-ca",children:"CA Download"}),"."]}),"\n"]})]}),(0,c.jsx)(s.Ay,{}),(0,c.jsxs)(t.p,{children:["After running the phase, ",(0,c.jsx)(t.a,{href:"/blog/kubernetes-the-hard-way#metrics-proxy-certificates",children:"issue the server TLS certificates for metrics"})," on the tab for the same phase."]})]})})]})]})}function x(e={}){const{wrapper:t}={...(0,i.R)(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(m,{...e})}):m(e)}},49887(e,t,n){n.r(t),n.d(t,{assets:()=>b,contentTitle:()=>h,default:()=>x,frontMatter:()=>f,metadata:()=>r,toc:()=>g});const r=JSON.parse('{"id":"tech-docs/kubernetes/certificates/allKubeconfigsComponent","title":"allKubeconfigsComponent","description":"This section describes the generation of all kubeconfig files.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/allKubeconfigsComponent.mdx","sourceDirName":"tech-docs/kubernetes/certificates","slug":"/tech-docs/kubernetes/certificates/allKubeconfigsComponent","permalink":"/en/tech-docs/kubernetes/certificates/allKubeconfigsComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var c=n(74848),i=n(28453),s=n(8174),a=n(44349),o=n(57390),l=n(84146);function u(e){const t={admonition:"admonition",...(0,i.R)(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("h4",{children:"Kubeconfig generation"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  kubeadm init phase kubeconfig all \\
    --config=${a.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,c.jsx)("h4",{children:"Component kubeconfig permissions"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  chown 65012:65012 /etc/kubernetes/controller-manager.conf
  chown 65013:65013 /etc/kubernetes/scheduler.conf
  chmod 0600 /etc/kubernetes/controller-manager.conf /etc/kubernetes/scheduler.conf
`}),"\n",(0,c.jsx)(t.admonition,{type:"note",children:(0,c.jsx)(o.A,{language:"bash",children:l.A`
  [kubeconfig] Using kubeconfig folder "/etc/kubernetes"
  [kubeconfig] Writing "admin.conf" kubeconfig file
  [kubeconfig] Writing "super-admin.conf" kubeconfig file
  [kubeconfig] Writing "kubelet.conf" kubeconfig file
  [kubeconfig] Writing "controller-manager.conf" kubeconfig file
  [kubeconfig] Writing "scheduler.conf" kubeconfig file
`})})]})}function d(e={}){const{wrapper:t}={...(0,i.R)(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(u,{...e})}):u(e)}var k=n(9792),p=n(59804);const f={},h=void 0,b={},g=[{value:"Kubeadm kubeconfig files",id:"kubeadm-kubeconfig-files",level:4},...s.RM];function m(e){const t={a:"a",admonition:"admonition",blockquote:"blockquote",h4:"h4",p:"p",...(0,i.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)(t.blockquote,{children:["\n",(0,c.jsxs)(t.p,{children:["This section describes the generation of all ",(0,c.jsx)("code",{children:"kubeconfig"})," files."]}),"\n"]}),"\n",(0,c.jsx)(t.admonition,{type:"caution",children:(0,c.jsx)(t.p,{children:"Run this kubeadm phase to generate kubeconfigs together. It is also required before running the full kubeadm command in this guide."})}),"\n",(0,c.jsx)(t.h4,{id:"kubeadm-kubeconfig-files",children:"Kubeadm kubeconfig files"}),"\n",(0,c.jsxs)(p.A,{groupId:"phase",children:[(0,c.jsx)(k.A,{value:"init",label:"Init",children:(0,c.jsxs)(n,{children:[(0,c.jsx)("summary",{children:(0,c.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,c.jsx)("p",{style:{marginBottom:0},children:"Generation of all kubeconfig files"}),(0,c.jsx)("p",{className:"obligatory-note-green",children:"\u25cf For kubeadm"})]})}),(0,c.jsx)(d,{}),(0,c.jsxs)(t.p,{children:["After running the phase, ",(0,c.jsx)(t.a,{href:"/blog/kubernetes-the-hard-way#rbac-proxy-kubeconfig",children:"issue the client certificate and create the kubeconfig for kube-rbac-proxy"})," on the tab for the same phase."]})]})}),(0,c.jsx)(k.A,{value:"join",label:"Join",children:(0,c.jsxs)(n,{children:[(0,c.jsx)("summary",{children:(0,c.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,c.jsx)("p",{style:{marginBottom:0},children:"Generation of all kubeconfig files"}),(0,c.jsx)("p",{className:"obligatory-note-green",children:"\u25cf For kubeadm"})]})}),(0,c.jsx)(s.Ay,{}),(0,c.jsxs)(t.p,{children:["After running the phase, ",(0,c.jsx)(t.a,{href:"/blog/kubernetes-the-hard-way#rbac-proxy-kubeconfig",children:"issue the client certificate and create the kubeconfig for kube-rbac-proxy"})," on the tab for the same phase."]})]})})]})]})}function x(e={}){const{wrapper:t}={...(0,i.R)(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(m,{...e})}):m(e)}},53474(e,t,n){n.d(t,{Ay:()=>l});var r=n(74848),c=n(28453),i=n(44349),s=n(57390),a=n(84146);function o(e){const t={admonition:"admonition",p:"p",...(0,c.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(t.admonition,{title:"Warning",type:"danger",children:(0,r.jsx)(t.p,{children:"Please note: during the Join phase, you cannot choose which certificates to generate \u2014 kubeadm creates them all at once, in full."})}),"\n",(0,r.jsx)("h4",{children:"Certificate generation"}),"\n",(0,r.jsx)(s.A,{language:"bash",children:a.A`
  kubeadm join phase control-plane-prepare certs \\
    --config=${i.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,r.jsx)("h4",{children:"Certificate and key permissions"}),"\n",(0,r.jsx)(s.A,{language:"bash",children:a.A`
  chown 0:0 \\
    /etc/kubernetes/pki/apiserver.crt \\
    /etc/kubernetes/pki/apiserver-etcd-client.crt \\
    /etc/kubernetes/pki/apiserver-kubelet-client.crt \\
    /etc/kubernetes/pki/front-proxy-client.crt \\
    /etc/kubernetes/pki/etcd/server.crt \\
    /etc/kubernetes/pki/etcd/peer.crt \\
    /etc/kubernetes/pki/etcd/healthcheck-client.crt
  chmod 0644 \\
    /etc/kubernetes/pki/apiserver.crt \\
    /etc/kubernetes/pki/apiserver-etcd-client.crt \\
    /etc/kubernetes/pki/apiserver-kubelet-client.crt \\
    /etc/kubernetes/pki/front-proxy-client.crt \\
    /etc/kubernetes/pki/etcd/server.crt \\
    /etc/kubernetes/pki/etcd/peer.crt \\
    /etc/kubernetes/pki/etcd/healthcheck-client.crt
  chown 65011:65011 \\
    /etc/kubernetes/pki/apiserver.key \\
    /etc/kubernetes/pki/apiserver-etcd-client.key \\
    /etc/kubernetes/pki/apiserver-kubelet-client.key \\
    /etc/kubernetes/pki/front-proxy-client.key
  chmod 0600 \\
    /etc/kubernetes/pki/apiserver.key \\
    /etc/kubernetes/pki/apiserver-etcd-client.key \\
    /etc/kubernetes/pki/apiserver-kubelet-client.key \\
    /etc/kubernetes/pki/front-proxy-client.key
  chown 65010:65010 /etc/kubernetes/pki/etcd/server.key /etc/kubernetes/pki/etcd/peer.key
  chmod 0600 /etc/kubernetes/pki/etcd/server.key /etc/kubernetes/pki/etcd/peer.key
`}),"\n",(0,r.jsx)(t.admonition,{type:"note",children:(0,r.jsx)(s.A,{language:"bash",children:a.A`
  [preflight] Reading configuration from the cluster...
  [preflight] FYI: You can look at this config file with 'kubectl -n kube-system get cm kubeadm-config -o yaml'
  [certs] Using certificateDir folder "/etc/kubernetes/pki"
  [certs] Generating "etcd/server" certificate and key
  [certs] etcd/server serving cert is signed for DNS names [localhost master-1.my-first-cluster.example.com master-3.my-first-cluster.example.com] and IPs [217.114.0.145 127.0.0.1 ::1 31.129.111.153]
  [certs] Generating "etcd/peer" certificate and key
  [certs] etcd/peer serving cert is signed for DNS names [localhost master-1.my-first-cluster.example.com master-3.my-first-cluster.example.com] and IPs [217.114.0.145 127.0.0.1 ::1 31.129.111.153]
  [certs] Generating "etcd/healthcheck-client" certificate and key
  [certs] Generating "apiserver-etcd-client" certificate and key
  [certs] Generating "apiserver" certificate and key
  [certs] apiserver serving cert is signed for DNS names [api.my-first-cluster.example.com kubernetes kubernetes.default kubernetes.default.svc kubernetes.default.svc.my-first-cluster.example.com master-3.my-first-cluster.example.com] and IPs [29.64.0.1 217.114.0.145 31.129.111.153 127.0.0.1]
  [certs] Generating "apiserver-kubelet-client" certificate and key
  [certs] Generating "front-proxy-client" certificate and key
  [certs] Valid certificates and keys now exist in "/etc/kubernetes/pki"
  [certs] Using the existing "sa" key
`})})]})}function l(e={}){const{wrapper:t}={...(0,c.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(o,{...e})}):o(e)}n.d(t,["RM",0,[]])},8174(e,t,n){n.d(t,{Ay:()=>l});var r=n(74848),c=n(28453),i=n(44349),s=n(57390),a=n(84146);function o(e){const t={admonition:"admonition",p:"p",...(0,c.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(t.admonition,{title:"Warning",type:"danger",children:(0,r.jsx)(t.p,{children:"Please note: during the Join phase, you cannot choose which kubeconfigs to generate \u2014 kubeadm creates them all at once, in full."})}),"\n",(0,r.jsx)("h4",{children:"Kubeconfig generation"}),"\n",(0,r.jsx)(s.A,{language:"bash",children:a.A`
  kubeadm join phase control-plane-prepare kubeconfig \\
    --config=${i.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,r.jsx)("h4",{children:"Component kubeconfig permissions"}),"\n",(0,r.jsx)(s.A,{language:"bash",children:a.A`
  chown 65012:65012 /etc/kubernetes/controller-manager.conf
  chown 65013:65013 /etc/kubernetes/scheduler.conf
  chmod 0600 /etc/kubernetes/controller-manager.conf /etc/kubernetes/scheduler.conf
`}),"\n",(0,r.jsx)(t.admonition,{type:"note",children:(0,r.jsx)(s.A,{language:"bash",children:a.A`
  [preflight] Reading configuration from the cluster...
  [preflight] FYI: You can look at this config file with 'kubectl -n kube-system get cm kubeadm-config -o yaml'
  [kubeconfig] Generating kubeconfig files
  [kubeconfig] Using kubeconfig folder "/etc/kubernetes"
  [kubeconfig] Writing "admin.conf" kubeconfig file
  [kubeconfig] Writing "controller-manager.conf" kubeconfig file
  [kubeconfig] Writing "scheduler.conf" kubeconfig file
`})})]})}function l(e={}){const{wrapper:t}={...(0,c.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(o,{...e})}):o(e)}n.d(t,["RM",0,[]])}}]);