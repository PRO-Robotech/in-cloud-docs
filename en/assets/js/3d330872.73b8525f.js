"use strict";(Array.isArray(globalThis.webpackChunkdocumentation)?globalThis.webpackChunkdocumentation:globalThis.webpackChunkdocumentation=[]).push([[3479],{55215(e,t,r){r.r(t),r.d(t,{assets:()=>f,contentTitle:()=>b,default:()=>g,frontMatter:()=>h,metadata:()=>c,toc:()=>m});const c=JSON.parse('{"id":"tech-docs/kubernetes/certificates/allCertificatesComponent","title":"allCertificatesComponent","description":"This section describes the generation of all certificates.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/allCertificatesComponent.mdx","sourceDirName":"tech-docs/kubernetes/certificates","slug":"/tech-docs/kubernetes/certificates/allCertificatesComponent","permalink":"/en/tech-docs/kubernetes/certificates/allCertificatesComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var n=r(74848),i=r(28453),s=r(53474),a=r(44349),o=r(57390),l=r(84146);function k(e){const t={admonition:"admonition",...(0,i.R)(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("h4",{children:"Certificate generation"}),"\n",(0,n.jsx)(o.A,{language:"bash",children:l.A`
  kubeadm init phase certs all \\
    --config=${a.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,n.jsx)("h4",{children:"Certificate and key permissions"}),"\n",(0,n.jsx)(o.A,{language:"bash",children:l.A`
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
`}),"\n",(0,n.jsx)(t.admonition,{type:"note",children:(0,n.jsx)(o.A,{language:"bash",children:l.A`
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
`})})]})}function p(e={}){const{wrapper:t}={...(0,i.R)(),...e.components};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(k,{...e})}):k(e)}var d=r(9792),u=r(59804);const h={},b=void 0,f={},m=[{value:"Kubeadm certificates",id:"kubeadm-certificate-files",level:4},...s.RM];function y(e){const t={a:"a",admonition:"admonition",blockquote:"blockquote",h4:"h4",li:"li",p:"p",ul:"ul",...(0,i.R)(),...e.components},{Details:r}=t;return r||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.blockquote,{children:["\n",(0,n.jsx)(t.p,{children:"This section describes the generation of all certificates."}),"\n"]}),"\n",(0,n.jsx)(t.admonition,{type:"caution",children:(0,n.jsx)(t.p,{children:"Run this kubeadm phase to generate certificates together. It is also required before running the full kubeadm command in this guide."})}),"\n",(0,n.jsx)(t.h4,{id:"kubeadm-certificate-files",children:"Kubeadm certificates"}),"\n",(0,n.jsxs)(u.A,{groupId:"phase",children:[(0,n.jsx)(d.A,{value:"init",label:"Init",children:(0,n.jsxs)(r,{children:[(0,n.jsx)("summary",{children:(0,n.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,n.jsx)("p",{style:{marginBottom:0},children:"Generation of all certificates"}),(0,n.jsx)("p",{className:"obligatory-note-green",children:"\u25cf For kubeadm"})]})}),(0,n.jsx)(p,{}),(0,n.jsxs)(t.p,{children:["After running the phase, ",(0,n.jsx)(t.a,{href:"/blog/kubernetes-the-hard-way#metrics-proxy-certificates",children:"issue the server TLS certificates for metrics"})," on the tab for the same phase."]})]})}),(0,n.jsx)(d.A,{value:"join",label:"Join",children:(0,n.jsxs)(r,{children:[(0,n.jsx)("summary",{children:(0,n.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,n.jsx)("p",{style:{marginBottom:0},children:"Generation of all certificates"}),(0,n.jsx)("p",{className:"obligatory-note-green",children:"\u25cf For kubeadm"})]})}),(0,n.jsxs)(t.admonition,{title:"Note",type:"warning",children:[(0,n.jsx)(t.p,{children:"This section depends on the following sections:"}),(0,n.jsxs)(t.ul,{children:["\n",(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.a,{href:"/tech-docs/kubernetes/certificates/center-authority/all-ca",children:"CA Download"}),"."]}),"\n"]})]}),(0,n.jsx)(s.Ay,{}),(0,n.jsxs)(t.p,{children:["After running the phase, ",(0,n.jsx)(t.a,{href:"/blog/kubernetes-the-hard-way#metrics-proxy-certificates",children:"issue the server TLS certificates for metrics"})," on the tab for the same phase."]})]})})]})]})}function g(e={}){const{wrapper:t}={...(0,i.R)(),...e.components};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(y,{...e})}):y(e)}},53474(e,t,r){r.d(t,{Ay:()=>l});var c=r(74848),n=r(28453),i=r(44349),s=r(57390),a=r(84146);function o(e){const t={admonition:"admonition",p:"p",...(0,n.R)(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(t.admonition,{title:"Warning",type:"danger",children:(0,c.jsx)(t.p,{children:"Please note: during the Join phase, you cannot choose which certificates to generate \u2014 kubeadm creates them all at once, in full."})}),"\n",(0,c.jsx)("h4",{children:"Certificate generation"}),"\n",(0,c.jsx)(s.A,{language:"bash",children:a.A`
  kubeadm join phase control-plane-prepare certs \\
    --config=${i.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,c.jsx)("h4",{children:"Certificate and key permissions"}),"\n",(0,c.jsx)(s.A,{language:"bash",children:a.A`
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
`}),"\n",(0,c.jsx)(t.admonition,{type:"note",children:(0,c.jsx)(s.A,{language:"bash",children:a.A`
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
`})})]})}function l(e={}){const{wrapper:t}={...(0,n.R)(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}r.d(t,["RM",0,[]])}}]);