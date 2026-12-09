"use strict";(Array.isArray(globalThis.webpackChunkdocumentation)?globalThis.webpackChunkdocumentation:globalThis.webpackChunkdocumentation=[]).push([[816],{75029(e,t,r){r.r(t),r.d(t,{assets:()=>m,contentTitle:()=>h,default:()=>x,frontMatter:()=>b,metadata:()=>c,toc:()=>f});const c=JSON.parse('{"id":"tech-docs/kubernetes/certificates/allCertificatesComponent","title":"allCertificatesComponent","description":"\u042d\u0442\u043e\u0442 \u0440\u0430\u0437\u0434\u0435\u043b \u043e\u043f\u0438\u0441\u044b\u0432\u0430\u0435\u0442 \u0433\u0435\u043d\u0435\u0440\u0430\u0446\u0438\u044e \u0432\u0441\u0435\u0445 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442\u043e\u0432.","source":"@site/docs/tech-docs/kubernetes/certificates/allCertificatesComponent.mdx","sourceDirName":"tech-docs/kubernetes/certificates","slug":"/tech-docs/kubernetes/certificates/allCertificatesComponent","permalink":"/tech-docs/kubernetes/certificates/allCertificatesComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var n=r(74848),i=r(28453),s=r(94),a=r(44349),k=r(57390),l=r(84146);function o(e){const t={admonition:"admonition",...(0,i.R)(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("h4",{children:"\u0413\u0435\u043d\u0435\u0440\u0430\u0446\u0438\u044f \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442\u043e\u0432"}),"\n",(0,n.jsx)(k.A,{language:"bash",children:l.A`
  kubeadm init phase certs all \\
    --config=${a.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,n.jsx)("h4",{children:"\u041f\u0440\u0430\u0432\u0430 \u0434\u043e\u0441\u0442\u0443\u043f\u0430 \u043a \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442\u0430\u043c \u0438 \u043a\u043b\u044e\u0447\u0430\u043c"}),"\n",(0,n.jsx)(k.A,{language:"bash",children:l.A`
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
`}),"\n",(0,n.jsx)(t.admonition,{type:"note",children:(0,n.jsx)(k.A,{language:"bash",children:l.A`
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
`})})]})}function p(e={}){const{wrapper:t}={...(0,i.R)(),...e.components};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(o,{...e})}):o(e)}var d=r(9792),u=r(59804);const b={},h=void 0,m={},f=[{value:"\u0421\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442\u044b kubeadm",id:"kubeadm-certificate-files",level:4},...s.RM];function y(e){const t={a:"a",admonition:"admonition",blockquote:"blockquote",h4:"h4",li:"li",p:"p",ul:"ul",...(0,i.R)(),...e.components},{Details:r}=t;return r||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.blockquote,{children:["\n",(0,n.jsx)(t.p,{children:"\u042d\u0442\u043e\u0442 \u0440\u0430\u0437\u0434\u0435\u043b \u043e\u043f\u0438\u0441\u044b\u0432\u0430\u0435\u0442 \u0433\u0435\u043d\u0435\u0440\u0430\u0446\u0438\u044e \u0432\u0441\u0435\u0445 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442\u043e\u0432."}),"\n"]}),"\n",(0,n.jsx)(t.admonition,{type:"caution",children:(0,n.jsx)(t.p,{children:"\u0412\u044b\u043f\u043e\u043b\u043d\u0438\u0442\u0435 \u044d\u0442\u0443 \u0444\u0430\u0437\u0443 kubeadm, \u0435\u0441\u043b\u0438 \u0432\u044b\u0431\u0440\u0430\u043b\u0438 \u043f\u0430\u043a\u0435\u0442\u043d\u0443\u044e \u0433\u0435\u043d\u0435\u0440\u0430\u0446\u0438\u044e \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442\u043e\u0432. \u041e\u043d\u0430 \u0442\u0430\u043a\u0436\u0435 \u043d\u0443\u0436\u043d\u0430 \u043f\u0435\u0440\u0435\u0434 \u043f\u043e\u043b\u043d\u044b\u043c \u0437\u0430\u043f\u0443\u0441\u043a\u043e\u043c kubeadm \u043f\u043e \u044d\u0442\u043e\u0439 \u0438\u043d\u0441\u0442\u0440\u0443\u043a\u0446\u0438\u0438."})}),"\n",(0,n.jsx)(t.h4,{id:"kubeadm-certificate-files",children:"\u0421\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442\u044b kubeadm"}),"\n",(0,n.jsxs)(u.A,{groupId:"phase",children:[(0,n.jsx)(d.A,{value:"init",label:"Init",children:(0,n.jsxs)(r,{children:[(0,n.jsx)("summary",{children:(0,n.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,n.jsx)("p",{style:{marginBottom:0},children:"\u0413\u0435\u043d\u0435\u0440\u0430\u0446\u0438\u044f \u0432\u0441\u0435\u0445 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442\u043e\u0432"}),(0,n.jsx)("p",{className:"obligatory-note-green",children:"\u25cf \u0414\u043b\u044f kubeadm"})]})}),(0,n.jsx)(p,{}),(0,n.jsxs)(t.p,{children:["\u041f\u043e\u0441\u043b\u0435 \u0432\u044b\u043f\u043e\u043b\u043d\u0435\u043d\u0438\u044f \u0444\u0430\u0437\u044b ",(0,n.jsx)(t.a,{href:"/blog/kubernetes-the-hard-way#metrics-proxy-certificates",children:"\u0432\u044b\u043f\u0443\u0441\u0442\u0438\u0442\u0435 \u0441\u0435\u0440\u0432\u0435\u0440\u043d\u044b\u0435 TLS-\u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442\u044b \u0434\u043b\u044f \u043c\u0435\u0442\u0440\u0438\u043a"})," \u0432\u043e \u0432\u043a\u043b\u0430\u0434\u043a\u0435 \u0442\u043e\u0439 \u0436\u0435 \u0444\u0430\u0437\u044b."]})]})}),(0,n.jsx)(d.A,{value:"join",label:"Join",children:(0,n.jsxs)(r,{children:[(0,n.jsx)("summary",{children:(0,n.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,n.jsx)("p",{style:{marginBottom:0},children:"\u0413\u0435\u043d\u0435\u0440\u0430\u0446\u0438\u044f \u0432\u0441\u0435\u0445 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442\u043e\u0432"}),(0,n.jsx)("p",{className:"obligatory-note-green",children:"\u25cf \u0414\u043b\u044f kubeadm"})]})}),(0,n.jsxs)(t.admonition,{title:"\u041e\u0431\u0440\u0430\u0442\u0438\u0442\u0435 \u0432\u043d\u0438\u043c\u0430\u043d\u0438\u0435",type:"warning",children:[(0,n.jsx)(t.p,{children:"\u0414\u0430\u043d\u043d\u044b\u0439 \u0440\u0430\u0437\u0434\u0435\u043b \u0437\u0430\u0432\u0438\u0441\u0438\u0442 \u043e\u0442 \u0441\u043b\u0435\u0434\u0443\u044e\u0449\u0438\u0445 \u0440\u0430\u0437\u0434\u0435\u043b\u043e\u0432:"}),(0,n.jsxs)(t.ul,{children:["\n",(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.a,{href:"/tech-docs/kubernetes/certificates/center-authority/all-ca",children:"CA Download"}),"."]}),"\n"]})]}),(0,n.jsx)(s.Ay,{}),(0,n.jsxs)(t.p,{children:["\u041f\u043e\u0441\u043b\u0435 \u0432\u044b\u043f\u043e\u043b\u043d\u0435\u043d\u0438\u044f \u0444\u0430\u0437\u044b ",(0,n.jsx)(t.a,{href:"/blog/kubernetes-the-hard-way#metrics-proxy-certificates",children:"\u0432\u044b\u043f\u0443\u0441\u0442\u0438\u0442\u0435 \u0441\u0435\u0440\u0432\u0435\u0440\u043d\u044b\u0435 TLS-\u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442\u044b \u0434\u043b\u044f \u043c\u0435\u0442\u0440\u0438\u043a"})," \u0432\u043e \u0432\u043a\u043b\u0430\u0434\u043a\u0435 \u0442\u043e\u0439 \u0436\u0435 \u0444\u0430\u0437\u044b."]})]})})]})]})}function x(e={}){const{wrapper:t}={...(0,i.R)(),...e.components};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(y,{...e})}):y(e)}},94(e,t,r){r.d(t,{Ay:()=>l});var c=r(74848),n=r(28453),i=r(44349),s=r(57390),a=r(84146);function k(e){const t={admonition:"admonition",p:"p",...(0,n.R)(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(t.admonition,{title:"\u0412\u043d\u0438\u043c\u0430\u043d\u0438\u0435",type:"danger",children:(0,c.jsx)(t.p,{children:"\u0418\u043c\u0435\u0439\u0442\u0435 \u0432 \u0432\u0438\u0434\u0443: \u043d\u0430 \u044d\u0442\u0430\u043f\u0435 Join \u043d\u0435\u043b\u044c\u0437\u044f \u0432\u044b\u0431\u0440\u0430\u0442\u044c, \u043a\u0430\u043a\u0438\u0435 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442\u044b \u0433\u0435\u043d\u0435\u0440\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u2014 kubeadm \u0441\u043e\u0437\u0434\u0430\u0435\u0442 \u0438\u0445 \u0432\u0441\u0435 \u0441\u0440\u0430\u0437\u0443, \u0432 \u043f\u043e\u043b\u043d\u043e\u043c \u043e\u0431\u044a\u0435\u043c\u0435."})}),"\n",(0,c.jsx)("h4",{children:"\u0413\u0435\u043d\u0435\u0440\u0430\u0446\u0438\u044f \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442\u043e\u0432"}),"\n",(0,c.jsx)(s.A,{language:"bash",children:a.A`
  kubeadm join phase control-plane-prepare certs \\
    --config=${i.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,c.jsx)("h4",{children:"\u041f\u0440\u0430\u0432\u0430 \u0434\u043e\u0441\u0442\u0443\u043f\u0430 \u043a \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442\u0430\u043c \u0438 \u043a\u043b\u044e\u0447\u0430\u043c"}),"\n",(0,c.jsx)(s.A,{language:"bash",children:a.A`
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
`})})]})}function l(e={}){const{wrapper:t}={...(0,n.R)(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(k,{...e})}):k(e)}r.d(t,["RM",0,[]])}}]);