"use strict";(Array.isArray(globalThis.webpackChunkdocumentation)?globalThis.webpackChunkdocumentation:globalThis.webpackChunkdocumentation=[]).push([[166,186,288,291,294,301,313,316,333,337,344,354,389,435,461,473,499,529,611,642,644,712,747,843,887,1026,1068,1157,1175,1244,1427,1438,1457,1475,1497,1546,1594,1643,1648,1654,1663,1740,1758,1817,1915,1954,2032,2038,2056,2102,2198,2215,2229,2269,2401,2480,2534,2554,2577,2630,2632,2646,2650,2651,2719,2801,2816,2837,2880,2953,3018,3028,3114,3156,3161,3187,3232,3242,3415,3448,3479,3486,3577,3698,3737,3798,3857,3862,3897,3995,4033,4061,4217,4477,4487,4502,4522,4614,4657,4665,4693,4797,4830,4927,4958,4963,5057,5124,5176,5187,5203,5227,5248,5357,5364,5396,5397,5458,5465,5522,5559,5570,5650,5782,5803,5831,5978,5989,6019,6078,6223,6270,6333,6335,6361,6397,6401,6461,6512,6603,6607,6712,6769,6899,7341,7342,7344,7381,7396,7412,7415,7482,7495,7662,7713,7796,7873,7893,7897,7918,7952,7979,8072,8206,8303,8333,8370,8515,8532,8625,8662,8744,8769,8794,8851,8925,9026,9028,9033,9059,9076,9107,9259,9298,9328,9657,9663,9714,9722,9751,9843,9882,9968],{45280(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/etcd/certificates/center-authority/etcdCA/kubeadm","title":"kubeadm","description":"Certificate generation","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/certificates/center-authority/etcdCA/kubeadm.mdx","sourceDirName":"tech-docs/etcd/certificates/center-authority/etcdCA","slug":"/tech-docs/etcd/certificates/center-authority/etcdCA/kubeadm","permalink":"/en/tech-docs/etcd/certificates/center-authority/etcdCA/kubeadm","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){const t={admonition:"admonition",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Certificate generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  kubeadm init phase certs etcd-ca \\
    --config=${c.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,r.jsx)("h4",{children:"Key and Certificate Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chmod 0755 ${c.M.kubernetesBaseFolderPath.value}/pki/etcd
  chown 0:0 ${i.$.etcdCA.keyPath}
  chmod 0600 ${i.$.etcdCA.keyPath}
  chown 0:0 ${i.$.etcdCA.crtPath}
  chmod 0644 ${i.$.etcdCA.crtPath}
`}),"\n",(0,r.jsxs)(t.admonition,{type:"note",children:[(0,r.jsx)(t.p,{children:"After running the command, we get the following output."}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
  #### Create ETCD CA
  [certs] Generating "etcd/ca" certificate and key
`})]})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},58576(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/etcd/certificates/center-authority/etcdCA/main","title":"main","description":"Purpose etcd-server (client connections, port 2379), etcd-peer (inter-node replication, port 2380), and etcd-healthcheck-client (health checks). Also used by kube-apiserver to verify the connection to etcd via the apiserver-etcd-client certificate.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/certificates/center-authority/etcdCA/main.mdx","sourceDirName":"tech-docs/etcd/certificates/center-authority/etcdCA","slug":"/tech-docs/etcd/certificates/center-authority/etcdCA/main","permalink":"/en/tech-docs/etcd/certificates/center-authority/etcdCA/main","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(9792),c=n(59804),a=n(12365),l=n(45280);const d={},u=void 0,h={},p=[...a.toc,...l.toc];function m(e){const t={admonition:"admonition",blockquote:"blockquote",code:"code",p:"p",strong:"strong",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Purpose:"})," CA for all etcd cluster certificates. Signs server, client, and peer certificates for etcd: ",(0,r.jsx)(t.code,{children:"etcd-server"})," (client connections, port 2379), ",(0,r.jsx)(t.code,{children:"etcd-peer"})," (inter-node replication, port 2380), and ",(0,r.jsx)(t.code,{children:"etcd-healthcheck-client"})," (health checks). Also used by kube-apiserver to verify the connection to etcd via the ",(0,r.jsx)(t.code,{children:"apiserver-etcd-client"})," certificate."]}),"\n"]}),"\n",(0,r.jsx)(t.admonition,{title:"Note",type:"warning",children:(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Note:"})," this section only describes the process of creating ",(0,r.jsx)(t.code,{children:"ETCD CA"})," root certificates."]})}),"\n",(0,r.jsxs)(c.A,{groupId:"install-type",children:[(0,r.jsx)(i.A,{value:"HardWay",children:(0,r.jsx)(a.default,{})}),(0,r.jsx)(i.A,{value:"Kubeadm",children:(0,r.jsx)(l.default,{})})]})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},12365(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/etcd/certificates/center-authority/etcdCA/openssl","title":"openssl","description":"Working directory","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/certificates/center-authority/etcdCA/openssl.mdx","sourceDirName":"tech-docs/etcd/certificates/center-authority/etcdCA","slug":"/tech-docs/etcd/certificates/center-authority/etcdCA/openssl","permalink":"/en/tech-docs/etcd/certificates/center-authority/etcdCA/openssl","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){const t={a:"a",admonition:"admonition",li:"li",p:"p",ul:"ul",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Working directory"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
      mkdir -p ${c.M.kubernetesBaseFolderPath.value}/openssl
      mkdir -p ${c.M.kubernetesBaseFolderPath.value}/pki/etcd
  `}),"\n",(0,r.jsx)("h4",{children:"etcd Certificate Directory Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chmod 0755 ${c.M.kubernetesBaseFolderPath.value}/pki/etcd
`}),"\n",(0,r.jsx)("h4",{children:"Configuration"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
    cat <<EOF > ${i.$.etcdCA.crtConf}
    [req]
    distinguished_name = req_distinguished_name
    x509_extensions    = v3_ca
    prompt             = no

    [req_distinguished_name]
    CN = "${i.$.etcdCA.cname}"

    [v3_ca]
    keyUsage = critical, keyCertSign, keyEncipherment, digitalSignature
    basicConstraints = critical,CA:TRUE
    subjectAltName = DNS:${i.$.etcdCA.cname}
    EOF
  `}),"\n",(0,r.jsx)("h4",{children:"Private key generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
    openssl genrsa \\
      -out ${i.$.etcdCA.keyPath} ${i.$.etcdCA.keySize}
  `}),"\n",(0,r.jsx)("h4",{children:"Private Key Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 0:0 ${i.$.etcdCA.keyPath}
  chmod 0600 ${i.$.etcdCA.keyPath}
`}),"\n",(0,r.jsx)("h4",{children:"Public key generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
    openssl req \\
      -x509 \\
      -new \\
      -nodes \\
      -key ${i.$.etcdCA.keyPath} \\
      -sha256 \\
      -days 3650 \\
      -out ${i.$.etcdCA.crtPath} \\
      -config ${i.$.etcdCA.crtConf}
  `}),"\n",(0,r.jsx)("h4",{children:"Certificate Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 0:0 ${i.$.etcdCA.crtPath}
  chmod 0644 ${i.$.etcdCA.crtPath}
`}),"\n",(0,r.jsxs)(n,{className:"custom-blue-block",children:[(0,r.jsx)("summary",{children:"Certificate readiness check"}),(0,r.jsxs)(t.admonition,{title:"Note",type:"warning",children:[(0,r.jsx)(t.p,{children:"This section depends on the following sections:"}),(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:"/en/tech-docs/kubernetes/certificates/examination/examinationOpensslComponent",children:"SSL Certificate Check"}),"."]}),"\n"]})]}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
    ${c.M.kubernetesBaseFolderPath.value}/openssl/cert-report.sh ${i.$.etcdCA.crtPath}
  `}),(0,r.jsx)(t.admonition,{title:"Command output",type:"note",children:(0,r.jsx)(a.A,{language:"bash",children:l.A`
  CERTIFICATE AUTHORITY   EXPIRES                  RESIDUAL TIME   EXTERNALLY MANAGED
  etcd-ca                 Oct 20, 2034 22:04 UTC   9y              no
`})})]})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},21063(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/etcd/certificates/components/etcdClient/kubeadm","title":"kubeadm","description":"Certificate generation","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/certificates/components/etcdClient/kubeadm.mdx","sourceDirName":"tech-docs/etcd/certificates/components/etcdClient","slug":"/tech-docs/etcd/certificates/components/etcdClient/kubeadm","permalink":"/en/tech-docs/etcd/certificates/components/etcdClient/kubeadm","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){const t={admonition:"admonition",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Certificate generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  kubeadm init phase certs etcd-healthcheck-client \\
    --config=${c.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,r.jsx)("h4",{children:"Key and Certificate Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 0:0 ${i.$.etcdClient.keyPath}
  chmod 0600 ${i.$.etcdClient.keyPath}
  chown 0:0 ${i.$.etcdClient.crtPath}
  chmod 0644 ${i.$.etcdClient.crtPath}
`}),"\n",(0,r.jsxs)(t.admonition,{type:"note",children:[(0,r.jsx)(t.p,{children:"After running the command, we get the following output."}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
  #### Certificate generation
  [certs] Generating "etcd/healthcheck-client" certificate and key
`})]})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},25069(e,t,n){n.r(t),n.d(t,{assets:()=>m,contentTitle:()=>p,default:()=>k,frontMatter:()=>h,metadata:()=>s,toc:()=>b});const s=JSON.parse('{"id":"tech-docs/etcd/certificates/components/etcdClient/main","title":"main","description":"Purpose: Client certificate for etcd healthcheck probes (liveness probe). Used for connecting to the etcd client API when checking cluster availability. Signed by etcd-ca.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/certificates/components/etcdClient/main.mdx","sourceDirName":"tech-docs/etcd/certificates/components/etcdClient","slug":"/tech-docs/etcd/certificates/components/etcdClient/main","permalink":"/en/tech-docs/etcd/certificates/components/etcdClient/main","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(9792),c=n(59804),a=n(33945),l=n(21063),d=n(21186),u=n(65742);const h={},p=void 0,m={},b=[...a.toc,...l.toc];function f(e){const t={blockquote:"blockquote",p:"p",strong:"strong",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Purpose:"})," Client certificate for etcd healthcheck probes (liveness probe). Used for connecting to the etcd client API when checking cluster availability. Signed by ",(0,r.jsx)(t.strong,{children:"etcd-ca"}),"."]}),"\n"]}),"\n",(0,r.jsxs)(c.A,{groupId:"install-type",children:[(0,r.jsxs)(i.A,{value:"HardWay",children:[(0,r.jsx)(a.default,{}),(0,r.jsx)(d.A,{method:"openssl",certPath:u.$.etcdClient.crtPath,certDisplayName:"etcd-healthcheck-client",caDisplayName:"etcd-ca"})]}),(0,r.jsxs)(i.A,{value:"Kubeadm",children:[(0,r.jsx)(l.default,{}),(0,r.jsx)(d.A,{method:"kubeadm",certDisplayName:"etcd-healthcheck-client",caDisplayName:"etcd-ca"})]})]})]})}function k(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(f,{...e})}):f(e)}},33945(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/etcd/certificates/components/etcdClient/openssl","title":"openssl","description":"Working directory","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/certificates/components/etcdClient/openssl.mdx","sourceDirName":"tech-docs/etcd/certificates/components/etcdClient","slug":"/tech-docs/etcd/certificates/components/etcdClient/openssl","permalink":"/en/tech-docs/etcd/certificates/components/etcdClient/openssl","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Working directory"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  mkdir -p ${c.M.kubernetesBaseFolderPath.value}/pki/etcd
  mkdir -p ${c.M.kubernetesBaseFolderPath.value}/openssl/csr
`}),"\n",(0,r.jsx)("h4",{children:"Configuration"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  cat <<EOF > ${i.$.etcdClient.crtConf}
  [ req ]
  default_bits        = ${i.$.etcdClient.keySize}
  prompt              = no
  default_md          = sha256
  distinguished_name  = dn

  [ dn ]
  CN = ${i.$.etcdClient.cname}

  [ v3_ext ]
  authorityKeyIdentifier=keyid,issuer:always
  basicConstraints=critical,CA:FALSE
  keyUsage=critical,digitalSignature,keyEncipherment
  extendedKeyUsage=clientAuth
  EOF
`}),"\n",(0,r.jsx)("h4",{children:"Private key generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl genrsa \\
    -out ${i.$.etcdClient.keyPath} ${i.$.etcdClient.keySize}
`}),"\n",(0,r.jsx)("h4",{children:"Private Key Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 0:0 ${i.$.etcdClient.keyPath}
  chmod 0600 ${i.$.etcdClient.keyPath}
`}),"\n",(0,r.jsx)("h4",{children:"CSR generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl req \\
    -new \\
    -key ${i.$.etcdClient.keyPath} \\
    -out ${i.$.etcdClient.csrPath} \\
    -config ${i.$.etcdClient.crtConf}
  `}),"\n",(0,r.jsx)("h4",{children:"CSR signing"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl x509 \\
    -req \\
    -days 365 \\
    -sha256 \\
    -CA ${i.$.etcdCA.crtPath} \\
    -CAkey ${i.$.etcdCA.keyPath} \\
    -CAcreateserial \\
    -in ${i.$.etcdClient.csrPath} \\
    -out ${i.$.etcdClient.crtPath} \\
    -extensions v3_ext \\
    -extfile ${i.$.etcdClient.crtConf}
  `}),"\n",(0,r.jsx)("h4",{children:"Certificate Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 0:0 ${i.$.etcdClient.crtPath}
  chmod 0644 ${i.$.etcdClient.crtPath}
`})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m()}},77794(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/etcd/certificates/components/etcdPeer/kubeadm","title":"kubeadm","description":"Certificate generation","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/certificates/components/etcdPeer/kubeadm.mdx","sourceDirName":"tech-docs/etcd/certificates/components/etcdPeer","slug":"/tech-docs/etcd/certificates/components/etcdPeer/kubeadm","permalink":"/en/tech-docs/etcd/certificates/components/etcdPeer/kubeadm","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){const t={admonition:"admonition",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Certificate generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  kubeadm init phase certs etcd-peer \\
    --config=${c.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,r.jsx)("h4",{children:"Key and Certificate Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 65010:65010 ${i.$.etcdPeer.keyPath}
  chmod 0600 ${i.$.etcdPeer.keyPath}
  chown 0:0 ${i.$.etcdPeer.crtPath}
  chmod 0644 ${i.$.etcdPeer.crtPath}
`}),"\n",(0,r.jsxs)(t.admonition,{type:"note",children:[(0,r.jsx)(t.p,{children:"After running the command, we get the following output."}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
  #### Certificate generation
  [certs] Generating "etcd/peer" certificate and key
  [certs] etcd/peer serving cert is signed for DNS names [localhost master-1.my-first-cluster.example.com] and IPs [192.168.10.27 127.0.0.1 ::1]
`})]})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},51511(e,t,n){n.r(t),n.d(t,{assets:()=>m,contentTitle:()=>p,default:()=>k,frontMatter:()=>h,metadata:()=>s,toc:()=>b});const s=JSON.parse('{"id":"tech-docs/etcd/certificates/components/etcdPeer/main","title":"main","description":"Purpose: Certificate for mutual authentication (mutual TLS) between etcd cluster nodes on port 2380. Each cluster member uses the peer certificate for both the server and client side of the connection. Signed by etcd-ca.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/certificates/components/etcdPeer/main.mdx","sourceDirName":"tech-docs/etcd/certificates/components/etcdPeer","slug":"/tech-docs/etcd/certificates/components/etcdPeer/main","permalink":"/en/tech-docs/etcd/certificates/components/etcdPeer/main","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(9792),c=n(59804),a=n(13840),l=n(77794),d=n(21186),u=n(65742);const h={},p=void 0,m={},b=[...a.toc,...l.toc];function f(e){const t={blockquote:"blockquote",p:"p",strong:"strong",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Purpose:"})," Certificate for mutual authentication (mutual TLS) between etcd cluster nodes on port 2380. Each cluster member uses the peer certificate for both the server and client side of the connection. Signed by ",(0,r.jsx)(t.strong,{children:"etcd-ca"}),"."]}),"\n"]}),"\n",(0,r.jsxs)(c.A,{groupId:"install-type",children:[(0,r.jsxs)(i.A,{value:"HardWay",children:[(0,r.jsx)(a.default,{}),(0,r.jsx)(d.A,{method:"openssl",certPath:u.$.etcdPeer.crtPath,certDisplayName:"etcd-peer",caDisplayName:"etcd-ca"})]}),(0,r.jsxs)(i.A,{value:"Kubeadm",children:[(0,r.jsx)(l.default,{}),(0,r.jsx)(d.A,{method:"kubeadm",certDisplayName:"etcd-peer",caDisplayName:"etcd-ca"})]})]})]})}function k(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(f,{...e})}):f(e)}},13840(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/etcd/certificates/components/etcdPeer/openssl","title":"openssl","description":"Environment variables","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/certificates/components/etcdPeer/openssl.mdx","sourceDirName":"tech-docs/etcd/certificates/components/etcdPeer","slug":"/tech-docs/etcd/certificates/components/etcdPeer/openssl","permalink":"/en/tech-docs/etcd/certificates/components/etcdPeer/openssl","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Environment variables"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
      export CLUSTER_NAME=${c.M.clusterName.value}
      export BASE_DOMAIN=${c.M.kubernetesBaseDomain.value}
      export FULL_HOST_NAME=${c.M.virtualMachineFullName.value}
      export MACHINE_LOCAL_ADDRESS=${c.M.virtualMachineLocalAddress.value}
  `}),"\n",(0,r.jsx)("h4",{children:"Working directory"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
      mkdir -p ${c.M.kubernetesBaseFolderPath.value}/pki
      mkdir -p ${c.M.kubernetesBaseFolderPath.value}/openssl/csr
  `}),"\n",(0,r.jsx)("h4",{children:"Configuration"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  cat <<EOF > ${i.$.etcdPeer.crtConf}
  [ req ]
  default_bits        = ${i.$.etcdPeer.keySize}
  prompt              = no
  default_md          = sha256
  distinguished_name  = dn
  req_extensions      = req_ext

  [ req_ext ]
  subjectAltName = @alt_names

  [ alt_names ]
  DNS.1 = localhost
  DNS.2 = $\{FULL_HOST_NAME}
  IP.1  = 127.0.0.1
  IP.2  = 0:0:0:0:0:0:0:1
  IP.3  = \${MACHINE_LOCAL_ADDRESS}

  [ dn ]
  CN = $\{FULL_HOST_NAME}

  [ v3_ext ]
  authorityKeyIdentifier=keyid,issuer:always
  basicConstraints=critical,CA:FALSE
  keyUsage=critical,digitalSignature,keyEncipherment
  extendedKeyUsage=serverAuth,clientAuth
  subjectAltName=@alt_names
  EOF
  `}),"\n",(0,r.jsx)("h4",{children:"Private key generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl genrsa \\
    -out ${i.$.etcdPeer.keyPath} ${i.$.etcdPeer.keySize}
  `}),"\n",(0,r.jsx)("h4",{children:"Private Key Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 65010:65010 ${i.$.etcdPeer.keyPath}
  chmod 0600 ${i.$.etcdPeer.keyPath}
`}),"\n",(0,r.jsx)("h4",{children:"CSR generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl req \\
    -new \\
    -key ${i.$.etcdPeer.keyPath} \\
    -out ${i.$.etcdPeer.csrPath} \\
    -config ${i.$.etcdPeer.crtConf}
  `}),"\n",(0,r.jsx)("h4",{children:"CSR signing"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl x509 \\
    -req \\
    -days 365 \\
    -sha256 \\
    -CA ${i.$.etcdCA.crtPath} \\
    -CAkey ${i.$.etcdCA.keyPath} \\
    -CAcreateserial \\
    -in ${i.$.etcdPeer.csrPath} \\
    -out ${i.$.etcdPeer.crtPath} \\
    -extensions v3_ext \\
    -extfile ${i.$.etcdPeer.crtConf}
  `}),"\n",(0,r.jsx)("h4",{children:"Certificate Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 0:0 ${i.$.etcdPeer.crtPath}
  chmod 0644 ${i.$.etcdPeer.crtPath}
`})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m()}},29673(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/etcd/certificates/components/etcdServer/kubeadm","title":"kubeadm","description":"Certificate generation","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/certificates/components/etcdServer/kubeadm.mdx","sourceDirName":"tech-docs/etcd/certificates/components/etcdServer","slug":"/tech-docs/etcd/certificates/components/etcdServer/kubeadm","permalink":"/en/tech-docs/etcd/certificates/components/etcdServer/kubeadm","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){const t={admonition:"admonition",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Certificate generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  kubeadm init phase certs etcd-server \\
    --config=${c.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,r.jsx)("h4",{children:"Key and Certificate Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 65010:65010 ${i.$.etcdServer.keyPath}
  chmod 0600 ${i.$.etcdServer.keyPath}
  chown 0:0 ${i.$.etcdServer.crtPath}
  chmod 0644 ${i.$.etcdServer.crtPath}
`}),"\n",(0,r.jsxs)(t.admonition,{type:"note",children:[(0,r.jsx)(t.p,{children:"After running the command, we get the following output."}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
  #### Certificate generation
  [certs] Generating "etcd/server" certificate and key
  [certs] etcd/server serving cert is signed for DNS names [localhost master-1.my-first-cluster.example.com] and IPs [192.168.10.27 127.0.0.1 ::1]
`})]})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},28250(e,t,n){n.r(t),n.d(t,{assets:()=>m,contentTitle:()=>p,default:()=>k,frontMatter:()=>h,metadata:()=>s,toc:()=>b});const s=JSON.parse('{"id":"tech-docs/etcd/certificates/components/etcdServer/main","title":"main","description":"Purpose: Server certificate for etcd serving client connections on port 2379. Presented during TLS connection from kube-apiserver and other etcd clients. Signed by etcd-ca.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/certificates/components/etcdServer/main.mdx","sourceDirName":"tech-docs/etcd/certificates/components/etcdServer","slug":"/tech-docs/etcd/certificates/components/etcdServer/main","permalink":"/en/tech-docs/etcd/certificates/components/etcdServer/main","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(9792),c=n(59804),a=n(85447),l=n(29673),d=n(21186),u=n(65742);const h={},p=void 0,m={},b=[...a.toc,...l.toc];function f(e){const t={blockquote:"blockquote",p:"p",strong:"strong",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Purpose:"})," Server certificate for etcd serving client connections on port 2379. Presented during TLS connection from kube-apiserver and other etcd clients. Signed by ",(0,r.jsx)(t.strong,{children:"etcd-ca"}),"."]}),"\n"]}),"\n",(0,r.jsxs)(c.A,{groupId:"install-type",children:[(0,r.jsxs)(i.A,{value:"HardWay",children:[(0,r.jsx)(a.default,{}),(0,r.jsx)(d.A,{method:"openssl",certPath:u.$.etcdServer.crtPath,certDisplayName:"etcd-server",caDisplayName:"etcd-ca"})]}),(0,r.jsxs)(i.A,{value:"Kubeadm",children:[(0,r.jsx)(l.default,{}),(0,r.jsx)(d.A,{method:"kubeadm",certDisplayName:"etcd-server",caDisplayName:"etcd-ca"})]})]})]})}function k(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(f,{...e})}):f(e)}},85447(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/etcd/certificates/components/etcdServer/openssl","title":"openssl","description":"Environment variables","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/certificates/components/etcdServer/openssl.mdx","sourceDirName":"tech-docs/etcd/certificates/components/etcdServer","slug":"/tech-docs/etcd/certificates/components/etcdServer/openssl","permalink":"/en/tech-docs/etcd/certificates/components/etcdServer/openssl","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Environment variables"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  export CLUSTER_NAME=${c.M.clusterName.value}
  export BASE_DOMAIN=${c.M.kubernetesBaseDomain.value}
  export FULL_HOST_NAME=${c.M.virtualMachineFullName.value}
  export MACHINE_LOCAL_ADDRESS=${c.M.virtualMachineLocalAddress.value}
`}),"\n",(0,r.jsx)("h4",{children:"Working directory"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  mkdir -p ${c.M.kubernetesBaseFolderPath.value}/pki
  mkdir -p ${c.M.kubernetesBaseFolderPath.value}/openssl/csr
`}),"\n",(0,r.jsx)("h4",{children:"Configuration"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  cat <<EOF > ${i.$.etcdServer.crtConf}
  [ req ]
  default_bits        = ${i.$.etcdServer.keySize}
  prompt              = no
  default_md          = sha256
  distinguished_name  = dn
  req_extensions      = req_ext

  [ req_ext ]
  subjectAltName = @alt_names

  [ alt_names ]
  DNS.1 = localhost
  DNS.2 = $\{FULL_HOST_NAME}
  IP.1  = 127.0.0.1
  IP.2  = 0:0:0:0:0:0:0:1
  IP.3  = $\{MACHINE_LOCAL_ADDRESS}

  [ dn ]
  CN = $\{FULL_HOST_NAME}

  [ v3_ext ]
  authorityKeyIdentifier=keyid,issuer:always
  basicConstraints=critical,CA:FALSE
  keyUsage=critical,digitalSignature,keyEncipherment
  extendedKeyUsage=serverAuth,clientAuth
  subjectAltName=@alt_names
  EOF
  `}),"\n",(0,r.jsx)("h4",{children:"Private key generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl genrsa \\
    -out ${i.$.etcdServer.keyPath} ${i.$.etcdServer.keySize}
  `}),"\n",(0,r.jsx)("h4",{children:"Private Key Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 65010:65010 ${i.$.etcdServer.keyPath}
  chmod 0600 ${i.$.etcdServer.keyPath}
`}),"\n",(0,r.jsx)("h4",{children:"CSR generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl req \\
    -new \\
    -key ${i.$.etcdServer.keyPath} \\
    -out ${i.$.etcdServer.csrPath} \\
    -config ${i.$.etcdServer.crtConf}
  `}),"\n",(0,r.jsx)("h4",{children:"CSR signing"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl x509 \\
    -req \\
    -days 365 \\
    -sha256 \\
    -CA ${i.$.etcdCA.crtPath} \\
    -CAkey ${i.$.etcdCA.keyPath} \\
    -CAcreateserial \\
    -in ${i.$.etcdServer.csrPath} \\
    -out ${i.$.etcdServer.crtPath} \\
    -extensions v3_ext \\
    -extfile ${i.$.etcdServer.crtConf}
  `}),"\n",(0,r.jsx)("h4",{children:"Certificate Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 0:0 ${i.$.etcdServer.crtPath}
  chmod 0644 ${i.$.etcdServer.crtPath}
`})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m()}},50612(e,t,n){n.d(t,{Ay:()=>a});var s=n(74848),r=n(28453),o=n(99699),i=n(57390);function c(e){const t={p:"p",...(0,r.R)(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("h4",{children:"etcd static Pod patch"}),"\n",(0,s.jsx)(t.p,{children:"Run the command as root on the control-plane node before running kubeadm."}),"\n",(0,s.jsx)(i.A,{language:"bash",children:(0,o.O7)("etcd")})]})}function a(e={}){const{wrapper:t}={...(0,r.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(c,{...e})}):c(e)}n.d(t,["RM",0,[]])},97725(e,t,n){n.r(t),n.d(t,{assets:()=>d,contentTitle:()=>l,default:()=>p,frontMatter:()=>a,metadata:()=>s,toc:()=>u});const s=JSON.parse('{"id":"tech-docs/etcd/components/etcd/checkBIN","title":"checkBIN","description":"Installation verification","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/components/etcd/checkBIN.mdx","sourceDirName":"tech-docs/etcd/components/etcd","slug":"/tech-docs/etcd/components/etcd/checkBIN","permalink":"/en/tech-docs/etcd/components/etcd/checkBIN","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(94949),c=n(68741);const a={},l=void 0,d={},u=[];function h(e){const{Details:t}={...(0,o.R)(),...e.components};return t||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Installation verification"}),"\n",(0,r.jsxs)(t,{className:"custom-blue-block",children:[(0,r.jsx)("summary",{children:"Installation verification"}),(0,r.jsx)(i.N,{binaryName:"etcd",version:c.M.etcdctl.value.replace(/^v/,""),installSteps:["Installing etcd..."],successMessage:"etcd successfully updated to",grepCommand:"'etcd'",lsOutput:"-rwxr-xr-x  1 root root  23760896 Mar 29 16:21 etcd\n-rwxr-xr-x  1 root root  17960960 Mar 29 16:21 etcdctl\n-rwxr-xr-x  1 root root  16031744 Mar 29 16:21 etcdutl"}),(0,r.jsx)(i.y,{command:"etcd --version | grep '^etcd Version:'",output:`etcd Version: ${c.M.etcdctl.value.replace(/^v/,"")}`})]})]})}function p(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(h,{...e})}):h(e)}},2001(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>d,default:()=>m,frontMatter:()=>l,metadata:()=>s,toc:()=>h});const s=JSON.parse('{"id":"tech-docs/etcd/components/etcd/dataDirectory","title":"dataDirectory","description":"etcd data directory","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/components/etcd/dataDirectory.mdx","sourceDirName":"tech-docs/etcd/components/etcd","slug":"/tech-docs/etcd/components/etcd/dataDirectory","permalink":"/en/tech-docs/etcd/components/etcd/dataDirectory","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(57390),c=n(84146),a=n(95538);const l={},d=void 0,u={},h=[];function p(e){const t={p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(n,{id:"etcd-data-directory",style:{scrollMarginTop:"calc(var(--ifm-navbar-height) + 0.5rem)"},children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"etcd data directory"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(t.p,{children:"Complete these steps on each control-plane node before starting the etcd static Pod."}),(0,r.jsx)("h4",{children:"Create the directory"}),(0,r.jsx)(i.A,{language:"bash",children:c.A`
    mkdir -p ${a.D.dataDir.value}
  `}),(0,r.jsx)("h4",{children:"Directory permissions"}),(0,r.jsx)(i.A,{language:"bash",children:c.A`
    chown -R 65010:65010 ${a.D.dataDir.value}
    chmod 0700 ${a.D.dataDir.value}
  `})]})}function m(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(p,{...e})}):p(e)}},52762(e,t,n){n.r(t),n.d(t,{assets:()=>b,contentTitle:()=>m,default:()=>g,frontMatter:()=>p,metadata:()=>s,toc:()=>f});const s=JSON.parse('{"id":"tech-docs/etcd/components/etcd/downloadBIN","title":"downloadBIN","description":"Creating working directories","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/components/etcd/downloadBIN.mdx","sourceDirName":"tech-docs/etcd/components/etcd","slug":"/tech-docs/etcd/components/etcd/downloadBIN","permalink":"/en/tech-docs/etcd/components/etcd/downloadBIN","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390),a=n(9792),l=n(59804),d=n(58700),u=n(68741);const h={value:i.A`
      #!/bin/bash
      set -Eeuo pipefail

      ${d.P}

      COMPONENT_VERSION="$\{COMPONENT_VERSION:-${u.M.etcdctl.value}}"
      REPOSITORY="$\{REPOSITORY:-${d.m.etcdctl.baseUrl}}"
      PATH_BIN="$\{REPOSITORY}/${d.m.etcdctl.templateUrlBin}"
      PATH_SHA256="$\{REPOSITORY}/${d.m.etcdctl.templateUrlBinCheckSum}"
      BIN_FILE="$\{PATH_BIN##*/}"
      CHECKSUM_FILE="$\{PATH_SHA256##*/}"
      INSTALL_PATH="${d.m.etcdctl.path}"


      LOG_TAG="etcd-installer"
      TMP_DIR="$(mktemp -d)"

      logger -t "$LOG_TAG" "[INFO] Checking current etcd version..."

      CURRENT_VERSION=$($INSTALL_PATH/etcd --version 2>/dev/null | grep 'etcd Version:' | awk '{print $3}' | sed 's/v//') || CURRENT_VERSION="none"
      COMPONENT_VERSION_CLEAN=$(echo "$COMPONENT_VERSION" | sed 's/^v//')

      logger -t "$LOG_TAG" "[INFO] Current: $CURRENT_VERSION, Target: $COMPONENT_VERSION_CLEAN"

      if [[ "$CURRENT_VERSION" != "$COMPONENT_VERSION_CLEAN" ]]; then
        logger -t "$LOG_TAG" "[INFO] Download URL: $PATH_BIN"
        logger -t "$LOG_TAG" "[INFO] Updating etcd to version $COMPONENT_VERSION_CLEAN..."

        cd "$TMP_DIR"
        logger -t "$LOG_TAG" "[INFO] Working directory: $PWD"

        logger -t "$LOG_TAG" "[INFO] Downloading etcd..."
        curl -fsSL -o "$BIN_FILE" "$PATH_BIN" || { logger -t "$LOG_TAG" "[ERROR] Failed to download etcd"; exit 1; }

        logger -t "$LOG_TAG" "[INFO] Downloading checksum file..."
        curl -fsSL -o "$CHECKSUM_FILE" "$PATH_SHA256" || { logger -t "$LOG_TAG" "[ERROR] Failed to download checksum file"; exit 1; }

        logger -t "$LOG_TAG" "[INFO] Verifying checksum..."
        awk -v file="$BIN_FILE" '$2 == file || $2 == "*" file { print; found = 1 } END { exit !found }' "$CHECKSUM_FILE" |
          sha256sum -c - || { logger -t "$LOG_TAG" "[ERROR] Checksum verification failed!"; exit 1; }

        logger -t "$LOG_TAG" "[INFO] Extracting files..."
        tar -C "$TMP_DIR" -xvf "$BIN_FILE"
        EXTRACTED_DIR="$TMP_DIR/$\{BIN_FILE%.tar.gz}"

        logger -t "$LOG_TAG" "[INFO] Installing binaries..."
        install -m 755 "$EXTRACTED_DIR/etcd" "$INSTALL_PATH"
        install -m 755 "$EXTRACTED_DIR/etcdctl" "$INSTALL_PATH"
        install -m 755 "$EXTRACTED_DIR/etcdutl" "$INSTALL_PATH"

        logger -t "$LOG_TAG" "[INFO] etcd successfully updated to $COMPONENT_VERSION_CLEAN."
        rm -rf "$TMP_DIR"

      else
        logger -t "$LOG_TAG" "[INFO] etcd is already up to date. Skipping installation."
      fi
    `},p={},m=void 0,b={},f=[];function k(e){return(0,r.jsxs)(l.A,{groupId:"install-type",children:[(0,r.jsxs)(a.A,{value:"Bash",children:[(0,r.jsx)("h4",{children:"Creating working directories"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
      mkdir -p /etc/default/etcd
    `}),(0,r.jsx)("h4",{children:"Environment variables"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
      cat <<EOF > /etc/default/etcd/download.env
      COMPONENT_VERSION="${u.M.etcdctl.value}"
      REPOSITORY="${d.m.etcdctl.baseUrl}"
      EOF
    `}),(0,r.jsx)("h4",{children:"Download instructions"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
      cat <<"EOF" > /etc/default/etcd/download-script.sh
      ${h.value}
      EOF
    `}),(0,r.jsx)("h4",{children:"Setting permissions"}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
      chmod +x /etc/default/etcd/download-script.sh
    `}),(0,r.jsx)("h4",{children:"Download service"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
      cat <<EOF > /usr/lib/systemd/system/etcd-install.service
      [Unit]
      Description=Install and update in-cloud component etcd
      After=network.target
      Wants=network-online.target

      [Service]
      Type=oneshot
      EnvironmentFile=-/etc/default/etcd/download.env
      ExecStart=/bin/bash -c "/etc/default/etcd/download-script.sh"
      RemainAfterExit=yes

      [Install]
      WantedBy=multi-user.target
      EOF
    `}),(0,r.jsx)("h4",{children:"Download"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
      systemctl enable etcd-install.service
      systemctl start etcd-install.service
    `})]}),(0,r.jsxs)(a.A,{value:"Cloud-init",children:[(0,r.jsx)("h4",{children:"Environment variables"}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
      #write_files:
      - path: /etc/default/etcd/download.env
        owner: root:root
        permissions: '0644'
        content: |
          COMPONENT_VERSION="${u.M.etcdctl.value}"
          REPOSITORY="${d.m.etcdctl.baseUrl}"
    `}),(0,r.jsx)("h4",{children:"Download instructions"}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
      - path: /etc/default/etcd/download-script.sh
        owner: root:root
        permissions: '0755'
        content: |
          ${h.value}
    `}),(0,r.jsx)("h4",{children:"Download service"}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
      - path: /usr/lib/systemd/system/etcd-install.service
        owner: root:root
        permissions: '0644'
        content: |
          [Unit]
          Description=Install and update in-cloud component etcd
          After=network.target
          Wants=network-online.target

          [Service]
          Type=oneshot
          EnvironmentFile=-/etc/default/etcd/download.env
          ExecStart=/bin/bash -c "/etc/default/etcd/download-script.sh"
          RemainAfterExit=yes

          [Install]
          WantedBy=multi-user.target
    `}),(0,r.jsx)("h4",{children:"Download"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
      - systemctl enable etcd-install.service
      - systemctl start etcd-install.service
    `})]})]})}function g(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(k,{...e})}):k()}},29213(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/etcd/components/etcd/kubeadmInit","title":"kubeadmInit","description":"Manifest generation","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/components/etcd/kubeadmInit.mdx","sourceDirName":"tech-docs/etcd/components/etcd","slug":"/tech-docs/etcd/components/etcd/kubeadmInit","permalink":"/en/tech-docs/etcd/components/etcd/kubeadmInit","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(44349),c=n(50612),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[...c.RM];function m(e){const t={admonition:"admonition",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(c.Ay,{}),"\n",(0,r.jsx)("h4",{children:"Manifest generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  kubeadm init phase etcd local \\
    --config=${i.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,r.jsx)(t.admonition,{type:"note",children:(0,r.jsx)(a.A,{language:"text",title:"Expected output",children:`[etcd] Creating static Pod manifest for local etcd in "${i.M.kubernetesBaseFolderPath.value}/manifests"`})})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},86170(e,t,n){n.r(t),n.d(t,{assets:()=>l,contentTitle:()=>a,default:()=>h,frontMatter:()=>c,metadata:()=>s,toc:()=>d});const s=JSON.parse('{"id":"tech-docs/etcd/components/etcd/kubeadmJoin","title":"kubeadmJoin","description":"Join the local etcd member","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/components/etcd/kubeadmJoin.mdx","sourceDirName":"tech-docs/etcd/components/etcd","slug":"/tech-docs/etcd/components/etcd/kubeadmJoin","permalink":"/en/tech-docs/etcd/components/etcd/kubeadmJoin","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(50612);const c={},a=void 0,l={},d=[...i.RM];function u(e){const t={a:"a",code:"code",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(i.Ay,{}),"\n",(0,r.jsx)("h4",{children:"Join the local etcd member"}),"\n",(0,r.jsxs)(t.p,{children:["A complete control-plane join starts kubelet, adds the local etcd member, and then waits for kubelet TLS bootstrap through the new node\u2019s API server. The default local mode runs ",(0,r.jsx)(t.code,{children:"etcd-join"})," and ",(0,r.jsx)(t.code,{children:"kubelet-wait-bootstrap"})," internally. Run ",(0,r.jsx)(t.a,{href:"/tech-docs/kubernetes/k8s-join",children:"the complete control-plane join"})," after preparing the node and its kubeadm configuration."]})]})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(u,{...e})}):u(e)}},6284(e,t,n){n.r(t),n.d(t,{assets:()=>l,contentTitle:()=>a,default:()=>h,frontMatter:()=>c,metadata:()=>s,toc:()=>d});const s=JSON.parse('{"id":"tech-docs/etcd/components/etcd/lifecycleDownloadComponent","title":"lifecycleDownloadComponent","description":"Component installation steps","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/components/etcd/lifecycleDownloadComponent.mdx","sourceDirName":"tech-docs/etcd/components/etcd","slug":"/tech-docs/etcd/components/etcd/lifecycleDownloadComponent","permalink":"/en/tech-docs/etcd/components/etcd/lifecycleDownloadComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(52762);const c={},a=void 0,l={},d=[...i.toc];function u(e){const t={li:"li",ul:"ul",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h3",{children:"Component installation steps"}),"\n",(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsx)(t.li,{children:"Creating working directories."}),"\n",(0,r.jsx)(t.li,{children:"Environment variables."}),"\n",(0,r.jsx)(t.li,{children:"Download instructions."}),"\n",(0,r.jsx)(t.li,{children:"Setting permissions."}),"\n",(0,r.jsx)(t.li,{children:"Download service."}),"\n",(0,r.jsx)(t.li,{children:"Starting the download service."}),"\n"]}),"\n",(0,r.jsx)(i.default,{})]})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(u,{...e})}):u(e)}},2045(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/etcd/components/etcd/setupInitComponent","title":"setupInitComponent","description":"","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/components/etcd/setupInitComponent.mdx","sourceDirName":"tech-docs/etcd/components/etcd","slug":"/tech-docs/etcd/components/etcd/setupInitComponent","permalink":"/en/tech-docs/etcd/components/etcd/setupInitComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(9792),c=n(59804),a=n(69989),l=n(29213);const d={},u=void 0,h={},p=[...a.toc,...l.toc];function m(e){return(0,r.jsxs)(c.A,{groupId:"install-type",children:[(0,r.jsx)(i.A,{value:"HardWay",children:(0,r.jsx)(a.default,{})}),(0,r.jsx)(i.A,{value:"Kubeadm",children:(0,r.jsx)(l.default,{})})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m()}},88652(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/etcd/components/etcd/setupJoinComponent","title":"setupJoinComponent","description":"","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/components/etcd/setupJoinComponent.mdx","sourceDirName":"tech-docs/etcd/components/etcd","slug":"/tech-docs/etcd/components/etcd/setupJoinComponent","permalink":"/en/tech-docs/etcd/components/etcd/setupJoinComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(9792),c=n(59804),a=n(23144),l=n(86170);const d={},u=void 0,h={},p=[...a.toc,...l.toc];function m(e){return(0,r.jsxs)(c.A,{groupId:"install-type",children:[(0,r.jsx)(i.A,{value:"HardWay",children:(0,r.jsx)(a.default,{})}),(0,r.jsx)(i.A,{value:"Kubeadm",children:(0,r.jsx)(l.default,{})})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m()}},69989(e,t,n){n.r(t),n.d(t,{assets:()=>p,contentTitle:()=>h,default:()=>f,frontMatter:()=>u,metadata:()=>s,toc:()=>m});const s=JSON.parse('{"id":"tech-docs/etcd/components/etcd/staticPodInitComponent","title":"staticPodInitComponent","description":"Environment variables","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/components/etcd/staticPodInitComponent.mdx","sourceDirName":"tech-docs/etcd/components/etcd","slug":"/tech-docs/etcd/components/etcd/staticPodInitComponent","permalink":"/en/tech-docs/etcd/components/etcd/staticPodInitComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(99699),c=n(44349),a=n(84146),l=n(57390),d=n(98982);const u={},h=void 0,p={},m=[...d.toc];function b(e){const{Details:t}={...(0,o.R)(),...e.components};return t||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Environment variables"}),"\n",(0,r.jsx)(d.default,{}),"\n",(0,r.jsx)(l.A,{language:"bash",children:a.A`
  export CLUSTER_NAME=${c.M.clusterName.value}
  export BASE_DOMAIN=${c.M.kubernetesBaseDomain.value}
  export MACHINE_LOCAL_ADDRESS=${c.M.virtualMachineLocalAddress.value}
  export FULL_HOST_NAME="${c.M.virtualMachineFullName.value}"
`}),"\n",(0,r.jsx)("h4",{children:"Working directory"}),"\n",(0,r.jsx)(l.A,{language:"bash",children:a.A`
      mkdir -p ${c.M.kubernetesBaseFolderPath.value}/manifests
  `}),"\n",(0,r.jsxs)(t,{className:"custom-blue-block",children:[(0,r.jsx)("summary",{children:"Static Pod ETCD"}),(0,r.jsx)("h4",{children:"Manifest generation"}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
  cat <<EOF > ${c.M.kubernetesBaseFolderPath.value}/manifests/etcd.yaml
  ${(0,i.Hy)("etcd")}
  EOF
`})]})]})}function f(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(b,{...e})}):b(e)}},23144(e,t,n){n.r(t),n.d(t,{assets:()=>k,contentTitle:()=>f,default:()=>j,frontMatter:()=>b,metadata:()=>s,toc:()=>g});const s=JSON.parse('{"id":"tech-docs/etcd/components/etcd/staticPodJoinComponent","title":"staticPodJoinComponent","description":"Environment variables","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/components/etcd/staticPodJoinComponent.mdx","sourceDirName":"tech-docs/etcd/components/etcd","slug":"/tech-docs/etcd/components/etcd/staticPodJoinComponent","permalink":"/en/tech-docs/etcd/components/etcd/staticPodJoinComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(99699),c=n(44349),a=n(285),l=n(57390),d=n(84146),u=n(9792),h=n(59804);function p(e){return(0,r.jsxs)(h.A,{children:[(0,r.jsx)(u.A,{value:"master-2",children:(0,r.jsx)(l.A,{language:"bash",children:d.A`
        export HOST_NAME=master-2
      `})}),(0,r.jsx)(u.A,{value:"master-3",children:(0,r.jsx)(l.A,{language:"bash",children:d.A`
        export HOST_NAME=master-3
      `})})]})}function m(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(p,{...e})}):p()}const b={},f=void 0,k={},g=[];function x(e){const t={code:"code",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Environment variables"}),"\n",(0,r.jsx)(m,{}),"\n",(0,r.jsx)(l.A,{language:"bash",children:d.A`
  export CLUSTER_NAME=${c.M.clusterName.value}
  export BASE_DOMAIN=${c.M.kubernetesBaseDomain.value}
  export MACHINE_LOCAL_ADDRESS=${c.M.virtualMachineLocalAddress.value}
  export FULL_HOST_NAME="${c.M.virtualMachineFullName.value}"
  API_ENDPOINT="https://api.${c.M.kubernetesClusterExternalDomain.value}:${a.h.kubeAPIServer.portNumber}"
  ETCD_PEER_URL="https://$\{MACHINE_LOCAL_ADDRESS}:${a.h.etcdPeer.portNumber}"
`}),"\n",(0,r.jsx)("h4",{children:"Register the new member"}),"\n",(0,r.jsxs)(t.p,{children:["Run these commands on the new control-plane node after preparing the etcd certificates and ",(0,r.jsx)(t.code,{children:"admin.conf"}),". The API request uses the shared cluster endpoint. The new member joins as a learner and catches up before it becomes a voting member."]}),"\n",(0,r.jsx)(l.A,{language:"bash",children:d.A`
  cluster_etcdctl() {
    etcdctl \\
      --cacert=${c.M.kubernetesBaseFolderPath.value}/pki/etcd/ca.crt \\
      --cert=${c.M.kubernetesBaseFolderPath.value}/pki/etcd/healthcheck-client.crt \\
      --key=${c.M.kubernetesBaseFolderPath.value}/pki/etcd/healthcheck-client.key \\
      --endpoints="$ETCD_ENDPOINTS" "$@"
  }

  etcd_member() {
    python3 -c '
  import json
  import sys

  for member in json.load(sys.stdin)["members"]:
      if sys.argv[1] in member.get("peerURLs", []):
          print(format(member["ID"], "x"), str(member.get("isLearner", False)).lower())
          break
  ' "$ETCD_PEER_URL"
  }

  prepare_etcd_join() {
    local pods members member
    pods=$(kubectl --server="$API_ENDPOINT" \\
      --kubeconfig=${c.M.kubernetesBaseFolderPath.value}/admin.conf \\
      -n kube-system get pods -l component=etcd -o json) || return
    ETCD_ENDPOINTS=$(jq -er '
      [.items[]
        | select(any(.status.conditions[]?; .type == "Ready" and .status == "True"))
        | .metadata.annotations["kubeadm.kubernetes.io/etcd.advertise-client-urls"]
        | select(. != null)]
      | unique | join(",") | select(length > 0)
    ' <<< "$pods") || return
    members=$(cluster_etcdctl member list -w json) || return
    member=$(etcd_member <<< "$members") || return
    if [[ -z "$member" ]]; then
      cluster_etcdctl member add "$FULL_HOST_NAME" --peer-urls="$ETCD_PEER_URL" --learner || return
      members=$(cluster_etcdctl member list -w json) || return
    fi
    ETCD_INITIAL_CLUSTER=$(jq -er --arg name "$FULL_HOST_NAME" --arg peer "$ETCD_PEER_URL" '
      [.members[] | .name as $current | .peerURLs[]
        | (if . == $peer then $name else $current end) + "=" + .]
      | join(",") | select(length > 0)
    ' <<< "$members")
  }
  prepare_etcd_join
`}),"\n",(0,r.jsxs)(n,{className:"custom-blue-block",children:[(0,r.jsx)("summary",{children:"Static Pod ETCD"}),(0,r.jsx)("h4",{children:"Generate the manifest"}),(0,r.jsx)(l.A,{language:"bash",children:d.A`
  mkdir -p ${c.M.kubernetesBaseFolderPath.value}/manifests
  test -n "$ETCD_INITIAL_CLUSTER" && cat <<EOF > ${c.M.kubernetesBaseFolderPath.value}/manifests/etcd.yaml
  ${(0,i.Hy)("etcd",{joinEtcd:!0,initialEtcdCluster:"${ETCD_INITIAL_CLUSTER}"})}
  EOF
`})]}),"\n",(0,r.jsx)("h4",{children:"Promote the learner to a voting member"}),"\n",(0,r.jsx)(t.p,{children:"Start kubelet on the new node. The command waits for etcd to catch up and then checks the member list."}),"\n",(0,r.jsx)(l.A,{language:"bash",children:d.A`
  promote_etcd_member() {
    local members member member_id learner
    local deadline=$((SECONDS + 120))
    while (( SECONDS < deadline )); do
      members=$(cluster_etcdctl member list -w json) || return
      member=$(etcd_member <<< "$members") || return
      [[ -n "$member" ]] || return 1
      read -r member_id learner <<< "$member"
      if [[ "$learner" == false ]] || cluster_etcdctl member promote "$member_id"; then
        cluster_etcdctl member list -w table
        return
      fi
      sleep 2
    done
    return 1
  }
  promote_etcd_member
`})]})}function j(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(x,{...e})}):x(e)}},87355(e,t,n){n.r(t),n.d(t,{assets:()=>b,contentTitle:()=>m,default:()=>g,frontMatter:()=>p,metadata:()=>s,toc:()=>f});const s=JSON.parse('{"id":"tech-docs/kubernetes/additional-setup/marking/all-marking","title":"5.2.4.1. Node marking","description":"This section covers marking and restricting control plane nodes.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/additional-setup/marking/allMarkingComponent.mdx","sourceDirName":"tech-docs/kubernetes/additional-setup/marking","slug":"/tech-docs/kubernetes/additional-setup/marking/all-marking","permalink":"/en/tech-docs/kubernetes/additional-setup/marking/all-marking","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{"id":"all-marking","title":"5.2.4.1. Node marking"},"sidebar":"techDocs","previous":{"title":"5.2.3.3. Kubelet Start","permalink":"/en/tech-docs/kubernetes/components/kubelet/all-kubelet-start"},"next":{"title":"5.2.4.2. \u0420\u043e\u043b\u0435\u0432\u0430\u044f \u043c\u043e\u0434\u0435\u043b\u044c","permalink":"/en/tech-docs/kubernetes/additional-setup/upload-rbac/all-rbac"}}');var r=n(74848),o=n(28453),i=n(47901),c=n(51524),a=n(44349),l=n(57390),d=n(84146),u=n(9792),h=n(59804);const p={id:"all-marking",title:"5.2.4.1. Node marking"},m=void 0,b={},f=[...i.toc,...c.toc];function k(e){const t={blockquote:"blockquote",code:"code",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"This section covers marking and restricting control plane nodes.\nIt describes how to assign the control-plane role to a node and apply a taint that prevents scheduling workload pods on master nodes.\nThese actions are necessary to ensure isolation of control plane components and to comply with the cluster architecture model."}),"\n"]}),"\n",(0,r.jsxs)(h.A,{groupId:"phase",children:[(0,r.jsx)(u.A,{value:"init",label:"Init",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Node marking and restriction"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(i.default,{})]})}),(0,r.jsx)(u.A,{value:"join",label:"Join",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Node marking and restriction"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(c.default,{})]})})]}),"\n",(0,r.jsxs)(n,{id:"initialize-the-node-and-authorize-metrics-access",style:{scrollMarginTop:"calc(var(--ifm-navbar-height) + 0.5rem)"},children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Remove the cloud provider initialization taint"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required for the lab without a CCM"})]})}),(0,r.jsxs)(t.p,{children:["In the lab without a cloud-controller-manager, the kubelet sets ",(0,r.jsx)(t.code,{children:"provider-id"})," from ",(0,r.jsx)(t.code,{children:"machine-id"}),". After labeling the new control-plane nodes, run this command on the first control-plane node before installing Cilium. Repeat it after adding more control-plane nodes."]}),(0,r.jsx)(l.A,{language:"bash",children:d.A`
    export KUBECONFIG=${a.M.kubernetesBaseFolderPath.value}/super-admin.conf
    kubectl get nodes -l node-role.kubernetes.io/control-plane --no-headers -o custom-columns=NAME:.metadata.name | while read -r node; do
      if [[ -n $(kubectl get node "$node" -o jsonpath='{.spec.taints[?(@.key=="node.cloudprovider.kubernetes.io/uninitialized")].key}') ]]; then
        kubectl taint node "$node" node.cloudprovider.kubernetes.io/uninitialized:NoSchedule-
      fi
    done
  `})]})]})}function g(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(k,{...e})}):k(e)}},47901(e,t,n){n.r(t),n.d(t,{assets:()=>m,contentTitle:()=>p,default:()=>k,frontMatter:()=>h,metadata:()=>s,toc:()=>b});const s=JSON.parse('{"id":"tech-docs/kubernetes/additional-setup/marking/markingInitComponent","title":"markingInitComponent","description":"This section describes the cluster configuration that allows you to set the container scheduling policy in advance and ensure isolation of the control plane from unplanned workloads.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/additional-setup/marking/markingInitComponent.mdx","sourceDirName":"tech-docs/kubernetes/additional-setup/marking","slug":"/tech-docs/kubernetes/additional-setup/marking/markingInitComponent","permalink":"/en/tech-docs/kubernetes/additional-setup/marking/markingInitComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(9792),c=n(59804),a=n(57390),l=n(84146),d=n(44349),u=n(98982);const h={},p=void 0,m={},b=[...u.toc];function f(e){const t={admonition:"admonition",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(t.admonition,{title:"Note",type:"warning",children:(0,r.jsx)(t.p,{children:"This section describes the cluster configuration that allows you to set the container scheduling policy in advance and ensure isolation of the control plane from unplanned workloads."})}),"\n",(0,r.jsx)(u.default,{}),"\n",(0,r.jsx)("h4",{children:"Environment variables"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  export CLUSTER_NAME=${d.M.clusterName.value}
  export BASE_DOMAIN=${d.M.kubernetesBaseDomain.value}
  export FULL_HOST_NAME=${d.M.virtualMachineFullName.value}
`}),"\n",(0,r.jsxs)(c.A,{groupId:"install-type",children:[(0,r.jsxs)(i.A,{value:"HardWay",children:[(0,r.jsx)("h4",{children:"Node labeling"}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
      kubectl label node $\{FULL_HOST_NAME} node-role.kubernetes.io/control-plane="" \\
        --kubeconfig=${d.M.kubernetesBaseFolderPath.value}/super-admin.conf
    `}),(0,r.jsx)(t.admonition,{type:"note",children:(0,r.jsx)(a.A,{language:"bash",children:l.A`
  node/master-1.my-first-cluster.example.com labeled
`})}),(0,r.jsx)("h4",{children:"Node tainting"}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
      kubectl taint node $\{FULL_HOST_NAME} node-role.kubernetes.io/control-plane="":NoSchedule \\
        --overwrite \\
        --kubeconfig=${d.M.kubernetesBaseFolderPath.value}/super-admin.conf
    `}),(0,r.jsx)(t.admonition,{type:"note",children:(0,r.jsx)(a.A,{language:"bash",children:l.A`
  node/master-1.my-first-cluster.example.com modified
`})})]}),(0,r.jsxs)(i.A,{value:"Kubeadm",children:[(0,r.jsx)(a.A,{language:"bash",children:l.A`
      kubeadm init phase mark-control-plane \\
        --config=${d.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
    `}),(0,r.jsx)(t.admonition,{type:"note",children:(0,r.jsx)(a.A,{language:"bash",children:l.A`
  [mark-control-plane] Marking the node master-1.my-first-cluster.example.com as control-plane by adding the labels: [node-role.kubernetes.io/control-plane node.kubernetes.io/exclude-from-external-load-balancers]
  [mark-control-plane] Marking the node master-1.my-first-cluster.example.com as control-plane by adding the taints [node-role.kubernetes.io/control-plane:NoSchedule]
`})})]})]})]})}function k(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(f,{...e})}):f(e)}},51524(e,t,n){n.r(t),n.d(t,{assets:()=>m,contentTitle:()=>p,default:()=>k,frontMatter:()=>h,metadata:()=>s,toc:()=>b});const s=JSON.parse('{"id":"tech-docs/kubernetes/additional-setup/marking/markingJoinComponent","title":"markingJoinComponent","description":"This section describes the cluster configuration that allows you to set the container scheduling policy in advance and protect the control plane from unplanned workloads.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/additional-setup/marking/markingJoinComponent.mdx","sourceDirName":"tech-docs/kubernetes/additional-setup/marking","slug":"/tech-docs/kubernetes/additional-setup/marking/markingJoinComponent","permalink":"/en/tech-docs/kubernetes/additional-setup/marking/markingJoinComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(9792),c=n(59804),a=n(57390),l=n(84146),d=n(44349),u=n(28415);const h={},p=void 0,m={},b=[...u.toc];function f(e){const t={admonition:"admonition",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(t.admonition,{title:"Note",type:"warning",children:(0,r.jsx)(t.p,{children:"This section describes the cluster configuration that allows you to set the container scheduling policy in advance and protect the control plane from unplanned workloads."})}),"\n",(0,r.jsx)(u.default,{}),"\n",(0,r.jsx)("h4",{children:"Environment variables"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  export CLUSTER_NAME=${d.M.clusterName.value}
  export BASE_DOMAIN=${d.M.kubernetesBaseDomain.value}
  export FULL_HOST_NAME=${d.M.virtualMachineFullName.value}
`}),"\n",(0,r.jsxs)(c.A,{groupId:"install-type",children:[(0,r.jsxs)(i.A,{value:"HardWay",children:[(0,r.jsx)("h4",{children:"Node labeling"}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
      kubectl label node $\{FULL_HOST_NAME} node-role.kubernetes.io/control-plane="" \\
        --kubeconfig=${d.M.kubernetesBaseFolderPath.value}/super-admin.conf
    `}),(0,r.jsx)(t.admonition,{type:"note",children:(0,r.jsx)(a.A,{language:"bash",children:l.A`
  node/master-<n>.my-first-cluster.example.com labeled
`})}),(0,r.jsx)("h4",{children:"Node tainting"}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
      kubectl taint node $\{FULL_HOST_NAME} node-role.kubernetes.io/control-plane="":NoSchedule \\
        --overwrite \\
        --kubeconfig=${d.M.kubernetesBaseFolderPath.value}/super-admin.conf
    `}),(0,r.jsx)(t.admonition,{type:"note",children:(0,r.jsx)(a.A,{language:"bash",children:l.A`
    node/master-<n>.my-first-cluster.example.com modified
  `})})]}),(0,r.jsxs)(i.A,{value:"Kubeadm",children:[(0,r.jsx)(a.A,{language:"bash",children:l.A`
      kubeadm join phase control-plane-join mark-control-plane \\
        --config=${d.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
    `}),(0,r.jsx)(t.admonition,{type:"note",children:(0,r.jsx)(a.A,{language:"bash",children:l.A`
    [mark-control-plane] Marking the node master-<n>.my-first-cluster.example.com as control-plane by adding the labels: [node-role.kubernetes.io/control-plane node.kubernetes.io/exclude-from-external-load-balancers]
    [mark-control-plane] Marking the node master-<n>.my-first-cluster.example.com as control-plane by adding the taints [node-role.kubernetes.io/control-plane:NoSchedule]
  `})})]})]})]})}function k(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(f,{...e})}):f(e)}},56646(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>d,default:()=>m,frontMatter:()=>l,metadata:()=>s,toc:()=>h});const s=JSON.parse('{"id":"tech-docs/kubernetes/additional-setup/upload-ca/all-ca","title":"5.2.4.4. CA upload","description":"This section covers uploading root certificates to the Kubernetes cluster.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/additional-setup/upload-ca/allUploadCAComponent.mdx","sourceDirName":"tech-docs/kubernetes/additional-setup/upload-ca","slug":"/tech-docs/kubernetes/additional-setup/upload-ca/all-ca","permalink":"/en/tech-docs/kubernetes/additional-setup/upload-ca/all-ca","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{"id":"all-ca","title":"5.2.4.4. CA upload"},"sidebar":"techDocs","previous":{"title":"5.2.4.3. \u0417\u0430\u0433\u0440\u0443\u0437\u043a\u0430 CFG","permalink":"/en/tech-docs/kubernetes/additional-setup/upload-configs/all-configs"},"next":{"title":"5.3.1.1. \u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0430 \u041e\u0421","permalink":"/en/tech-docs/kubernetes/setup-environments/os-setup-dp"}}');var r=n(74848),o=n(28453),i=n(28629),c=n(9792),a=n(59804);const l={id:"all-ca",title:"5.2.4.4. CA upload"},d=void 0,u={},h=[...i.toc];function p(e){const t={blockquote:"blockquote",code:"code",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["This section covers uploading root certificates to the Kubernetes cluster.\nThe kubeadm-certs secret is created manually and contains the keys and certificates required when adding new control plane nodes (",(0,r.jsx)(t.code,{children:"kubeadm join"}),").\nThis approach allows sensitive data to be securely transferred between control plane nodes."]}),"\n"]}),"\n",(0,r.jsx)(a.A,{groupId:"phase",children:(0,r.jsx)(c.A,{value:"init",label:"Init",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Uploading root certificates to Kubernetes"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(i.default,{})]})})})]})}function m(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(p,{...e})}):p(e)}},28629(e,t,n){n.r(t),n.d(t,{assets:()=>p,contentTitle:()=>h,default:()=>f,frontMatter:()=>u,metadata:()=>s,toc:()=>m});const s=JSON.parse('{"id":"tech-docs/kubernetes/additional-setup/upload-ca/uploadCAComponent","title":"uploadCAComponent","description":"This section provides instructions for uploading root certificates to the Kubernetes control plane. The certificates are uploaded in encrypted form as a Secret resource, which allows them to be securely transferred and decrypted on another node for managing the control plane node lifecycle.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/additional-setup/upload-ca/uploadCAComponent.mdx","sourceDirName":"tech-docs/kubernetes/additional-setup/upload-ca","slug":"/tech-docs/kubernetes/additional-setup/upload-ca/uploadCAComponent","permalink":"/en/tech-docs/kubernetes/additional-setup/upload-ca/uploadCAComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(9792),c=n(59804),a=n(57390),l=n(84146),d=n(44349);const u={},h=void 0,p={},m=[];function b(e){const t={admonition:"admonition",blockquote:"blockquote",code:"code",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(t.admonition,{title:"Note",type:"warning",children:(0,r.jsxs)(t.p,{children:["This section provides instructions for uploading root certificates to the Kubernetes control plane. The certificates are uploaded in encrypted form as a ",(0,r.jsx)(t.code,{children:"Secret"})," resource, which allows them to be securely transferred and decrypted on another node for managing the control plane node lifecycle."]})}),"\n",(0,r.jsxs)(c.A,{groupId:"install-type",children:[(0,r.jsxs)(i.A,{value:"HardWay",children:[(0,r.jsx)("h4",{children:"Environment variables for configuration file template"}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
      export AUTH_EXTRA_GROUPS="system:bootstrappers:kubeadm:default-node-token"
    `}),(0,r.jsx)("h4",{children:"Role model preparation"}),(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"This block prepares the role model for granting access to the kubeadm-certs secret. This is necessary so that control plane nodes can securely obtain root certificates through the Kubernetes API when joining the cluster. The role is bound to the ${AUTH_EXTRA_GROUPS} group, which kubeadm typically falls under during join."}),"\n"]}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
      kubectl \\
        --kubeconfig=${d.M.kubernetesBaseFolderPath.value}/super-admin.conf apply -f - <<EOF
      ---
      apiVersion: rbac.authorization.k8s.io/v1
      kind: Role
      metadata:
        name: kubeadm:kubeadm-certs
        namespace: kube-system
      rules:
      - apiGroups:
        - ""
        resourceNames:
        - kubeadm-certs
        resources:
        - secrets
        verbs:
        - get
      ---
      apiVersion: rbac.authorization.k8s.io/v1
      kind: RoleBinding
      metadata:
        name: kubeadm:kubeadm-certs
        namespace: kube-system
      roleRef:
        apiGroup: rbac.authorization.k8s.io
        kind: Role
        name: kubeadm:kubeadm-certs
      subjects:
      - apiGroup: rbac.authorization.k8s.io
        kind: Group
        name: $\{AUTH_EXTRA_GROUPS}
      EOF
    `}),(0,r.jsx)("h4",{children:"Working directory"}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
      mkdir -p ${d.M.kubernetesBaseFolderPath.value}/openssl
    `}),(0,r.jsx)("h4",{children:"Environment variables"}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
      export CERTIFICATE_UPLOAD_KEY=0c00c2fd5c67c37656c00d78a9d7e1f2eb794ef8e4fc3e2a4b532eb14323cd59
    `}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
      cat <<EOF > ${d.M.kubernetesBaseFolderPath.value}/openssl/encrypt.py
      #!/usr/bin/env python3
      import sys, base64, os
      from cryptography.hazmat.primitives.ciphers.aead import AESGCM

      key = bytes.fromhex(sys.argv[1])
      path = sys.argv[2]

      with open(path, "rb") as f:
          data = f.read()

      nonce = os.urandom(12)
      aesgcm = AESGCM(key)
      ct = aesgcm.encrypt(nonce, data, None)

      # kubeadm expects: nonce + ciphertext (including auth tag)
      payload = nonce + ct
      print(base64.b64encode(payload).decode())
      EOF
    `}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
      cat <<'EOF' > ${d.M.kubernetesBaseFolderPath.value}/openssl/upload-certs.sh
      #!/bin/bash
      set -euo pipefail

      CERT_PATH="${d.M.kubernetesBaseFolderPath.value}/pki"
      PY_SCRIPT="$(dirname "$0")/encrypt.py"

      declare -A files=(
        ["ca.crt"]="$CERT_PATH/ca.crt"
        ["ca.key"]="$CERT_PATH/ca.key"
        ["etcd-ca.crt"]="$CERT_PATH/etcd/ca.crt"
        ["etcd-ca.key"]="$CERT_PATH/etcd/ca.key"
        ["front-proxy-ca.crt"]="$CERT_PATH/front-proxy-ca.crt"
        ["front-proxy-ca.key"]="$CERT_PATH/front-proxy-ca.key"
        ["sa.key"]="$CERT_PATH/sa.key"
        ["sa.pub"]="$CERT_PATH/sa.pub"
      )

      KEY="$\{CERTIFICATE_UPLOAD_KEY:-}"
      if [[ -z "$KEY" ]]; then
        echo "[ERROR] CERTIFICATE_UPLOAD_KEY is not set"
        exit 1
      fi

      echo "[INFO] Using certificate key: $KEY"

      TMP_DIR=$(mktemp -d)
      SECRET_FILE="$TMP_DIR/secret.yaml"

      cat <<EOF_SECRET > "$SECRET_FILE"
      apiVersion: v1
      kind: Secret
      metadata:
        name: kubeadm-certs
        namespace: kube-system
      type: Opaque
      data:
      EOF_SECRET

      for name in "$\{!files[@]}"; do
        path="$\{files[$name]}"
        if [[ ! -f "$path" ]]; then
          echo "[WARN] Skipping missing file: $path"
          continue
        fi
        echo "[INFO] Encrypting $name..."
        b64=$(python3 "$PY_SCRIPT" "$KEY" "$path")
        echo "  $name: $b64" >> "$SECRET_FILE"
      done

      echo "[INFO] Applying secret to cluster..."
      kubectl apply -f "$SECRET_FILE"

      echo "[INFO] Secret successfully uploaded."
      EOF
    `}),(0,r.jsx)("h4",{children:"Setting permissions"}),(0,r.jsx)(a.A,{language:"yaml",children:l.A`
      chmod +x ${d.M.kubernetesBaseFolderPath.value}/openssl/upload-certs.sh
    `}),(0,r.jsx)("h4",{children:"Running the script"}),(0,r.jsx)(a.A,{language:"yaml",children:l.A`
      ${d.M.kubernetesBaseFolderPath.value}/openssl/upload-certs.sh
    `}),(0,r.jsx)(t.admonition,{title:"Command output",type:"note",children:(0,r.jsx)(a.A,{language:"yaml",children:l.A`
  [INFO] Using certificate key: 0c00c2fd5c67c37656c00d78a9d7e1f2eb794ef8e4fc3e2a4b532eb14323cd59
  [INFO] Encrypting front-proxy-ca.key...
  [INFO] Encrypting sa.key...
  [INFO] Encrypting front-proxy-ca.crt...
  [INFO] Encrypting etcd-ca.crt...
  [INFO] Encrypting sa.pub...
  [INFO] Encrypting ca.key...
  [INFO] Encrypting ca.crt...
  [INFO] Encrypting etcd-ca.key...
  [INFO] Applying secret to cluster...
  secret/kubeadm-certs configured
  [INFO] Secret successfully uploaded.
`})})]}),(0,r.jsxs)(i.A,{value:"Kubeadm",children:[(0,r.jsx)("h4",{children:"Uploading certificates"}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
      kubeadm init phase  upload-certs \\
        --config=${d.M.kubeadmBaseConfigPath.value}/kubeadm.yaml \\
        --kubeconfig=${d.M.kubernetesBaseFolderPath.value}/super-admin.conf \\
        --upload-certs
    `}),(0,r.jsx)(t.admonition,{type:"note",children:(0,r.jsx)(a.A,{language:"bash",children:l.A`
  [upload-certs] Storing the certificates in Secret "kubeadm-certs" in the "kube-system" Namespace
  [upload-certs] Using certificate key:
  0c00c2fd5c67c37656c00d78a9d7e1f2eb794ef8e4fc3e2a4b532eb14323cd59
`})})]})]})]})}function f(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(b,{...e})}):b(e)}},46835(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>d,default:()=>m,frontMatter:()=>l,metadata:()=>s,toc:()=>h});const s=JSON.parse('{"id":"tech-docs/kubernetes/additional-setup/upload-configs/all-configs","title":"5.2.4.3. Configuration upload","description":"This section covers uploading the current kubeadm and kubelet configuration to the cluster as a ConfigMap. This configuration is required for the correct execution of the kubeadm join command, as it is used during initialization of new control plane nodes.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/additional-setup/upload-configs/allUploadConfigsComponent.mdx","sourceDirName":"tech-docs/kubernetes/additional-setup/upload-configs","slug":"/tech-docs/kubernetes/additional-setup/upload-configs/all-configs","permalink":"/en/tech-docs/kubernetes/additional-setup/upload-configs/all-configs","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{"id":"all-configs","title":"5.2.4.3. Configuration upload"},"sidebar":"techDocs","previous":{"title":"5.2.4.2. \u0420\u043e\u043b\u0435\u0432\u0430\u044f \u043c\u043e\u0434\u0435\u043b\u044c","permalink":"/en/tech-docs/kubernetes/additional-setup/upload-rbac/all-rbac"},"next":{"title":"5.2.4.4. \u0417\u0430\u0433\u0440\u0443\u0437\u043a\u0430 \u0426\u0410","permalink":"/en/tech-docs/kubernetes/additional-setup/upload-ca/all-ca"}}');var r=n(74848),o=n(28453),i=n(34675),c=n(9792),a=n(59804);const l={id:"all-configs",title:"5.2.4.3. Configuration upload"},d=void 0,u={},h=[...i.toc];function p(e){const t={blockquote:"blockquote",code:"code",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["This section covers uploading the current ",(0,r.jsx)(t.code,{children:"kubeadm"})," and ",(0,r.jsx)(t.code,{children:"kubelet"})," configuration to the cluster as a ",(0,r.jsx)(t.code,{children:"ConfigMap"}),". This configuration is required for the correct execution of the ",(0,r.jsx)(t.code,{children:"kubeadm join"})," command, as it is used during initialization of new control plane nodes.\nUploading the configuration centralizes cluster parameter management and ensures consistency across all nodes, including both ",(0,r.jsx)(t.code,{children:"master"})," and ",(0,r.jsx)(t.code,{children:"worker"})," nodes."]}),"\n"]}),"\n",(0,r.jsxs)(a.A,{groupId:"phase",children:[(0,r.jsx)(c.A,{value:"init",label:"Init",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Uploading configuration to the cluster"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(i.default,{})]})}),(0,r.jsx)(c.A,{value:"join",label:"Join",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Uploading configuration to the cluster"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsxs)(t.p,{children:["When adding a new control plane node (",(0,r.jsx)(t.code,{children:"join"}),"), configuration upload is performed automatically\nas part of the ",(0,r.jsx)(t.code,{children:"kubeadm join"})," phase. The ",(0,r.jsx)(t.code,{children:"kubeadm"})," and ",(0,r.jsx)(t.code,{children:"kubelet"})," configuration is read from the existing ",(0,r.jsx)(t.code,{children:"ConfigMap"}),"\nin the ",(0,r.jsx)(t.code,{children:"kube-system"})," namespace, which was uploaded during the initialization of the first node."]}),(0,r.jsxs)(t.p,{children:["A separate manual ",(0,r.jsx)(t.code,{children:"upload-config"})," call is not required during join \u2014 ",(0,r.jsx)(t.code,{children:"kubeadm join"})," independently\nretrieves the necessary parameters from the cluster."]})]})})]})]})}function m(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(p,{...e})}):p(e)}},34675(e,t,n){n.r(t),n.d(t,{assets:()=>b,contentTitle:()=>m,default:()=>g,frontMatter:()=>p,metadata:()=>s,toc:()=>f});const s=JSON.parse('{"id":"tech-docs/kubernetes/additional-setup/upload-configs/uploadConfigsInitComponent","title":"uploadConfigsInitComponent","description":"This section describes the instructions for uploading the current Kubeadm and Kubelet configuration to the Kubernetes control plane as a ConfigMap resource. This approach simplifies managing configuration changes for Kubernetes nodes, covering both worker and master nodes.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/additional-setup/upload-configs/uploadConfigsInitComponent.mdx","sourceDirName":"tech-docs/kubernetes/additional-setup/upload-configs","slug":"/tech-docs/kubernetes/additional-setup/upload-configs/uploadConfigsInitComponent","permalink":"/en/tech-docs/kubernetes/additional-setup/upload-configs/uploadConfigsInitComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(9792),c=n(59804),a=n(57390),l=n(84146),d=n(12480),u=n(26225),h=n(44349);const p={},m=void 0,b={},f=[];function k(e){const t={admonition:"admonition",blockquote:"blockquote",code:"code",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(t.admonition,{title:"Note",type:"warning",children:(0,r.jsxs)(t.p,{children:["This section describes the instructions for uploading the current ",(0,r.jsx)(t.code,{children:"Kubeadm"})," and ",(0,r.jsx)(t.code,{children:"Kubelet"})," configuration to the Kubernetes control plane as a ",(0,r.jsx)(t.code,{children:"ConfigMap"})," resource. This approach simplifies managing configuration changes for Kubernetes nodes, covering both ",(0,r.jsx)(t.code,{children:"worker"})," and ",(0,r.jsx)(t.code,{children:"master"})," nodes."]})}),"\n",(0,r.jsxs)(t.p,{children:["The ConfigMap stores the same ",(0,r.jsx)(t.code,{children:"v1beta4"})," ",(0,r.jsx)(t.code,{children:"ClusterConfiguration"})," as the initialization template. The ",(0,r.jsx)(t.code,{children:"kubelet-config"})," ConfigMap supplies kubeadm with cluster-wide defaults. The running kubelet reads the local ",(0,r.jsx)(t.code,{children:"config-custom.yaml"})," file. Apply DNS changes to that file on each node and restart the service."]}),"\n",(0,r.jsxs)(c.A,{groupId:"install-type",children:[(0,r.jsxs)(i.A,{value:"HardWay",children:[(0,r.jsx)("h4",{children:"Environment variables for configuration file template"}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
      export CLUSTER_NAME='${h.M.clusterName.value}'
      export BASE_DOMAIN='${h.M.kubernetesBaseDomain.value}'
      export INTERNAL_API=api.${h.M.kubernetesClusterExternalDomain.value}
      export AUTH_EXTRA_GROUPS="system:bootstrappers:kubeadm:default-node-token"
    `}),(0,r.jsxs)(n,{className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:"kubeadm-config"}),(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["This block is required to allow nodes to read the ",(0,r.jsx)(t.code,{children:"kubeadm-config"})," ConfigMap in the ",(0,r.jsx)(t.code,{children:"kube-system"})," namespace:"]}),"\n"]}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
        kubectl \\
          --kubeconfig=${h.M.kubernetesBaseFolderPath.value}/super-admin.conf \\
          apply -f - <<EOF
        ---
        apiVersion: rbac.authorization.k8s.io/v1
        kind: Role
        metadata:
          name: kubeadm:nodes-kubeadm-config
          namespace: kube-system
        rules:
        - apiGroups:
          - ""
          resourceNames:
          - kubeadm-config
          resources:
          - configmaps
          verbs:
          - get
        ---
        apiVersion: rbac.authorization.k8s.io/v1
        kind: RoleBinding
        metadata:
          name: kubeadm:nodes-kubeadm-config
          namespace: kube-system
        roleRef:
          apiGroup: rbac.authorization.k8s.io
          kind: Role
          name: kubeadm:nodes-kubeadm-config
        subjects:
        - apiGroup: rbac.authorization.k8s.io
          kind: Group
          name: $\{AUTH_EXTRA_GROUPS}
        - apiGroup: rbac.authorization.k8s.io
          kind: Group
          name: system:nodes
        EOF
      `}),(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["This block is required so that when executing ",(0,r.jsx)(t.code,{children:"kubeadm join"}),", the node receives the current ",(0,r.jsx)(t.code,{children:"ClusterConfiguration"})," from the control cluster and correctly joins the control-plane."]}),"\n"]}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
        kubectl \\
          --kubeconfig=${h.M.kubernetesBaseFolderPath.value}/super-admin.conf \\
          apply -f - <<EOF
        ---
        apiVersion: v1
        kind: ConfigMap
        metadata:
          name: kubeadm-config
          namespace: kube-system
        data:
          ClusterConfiguration: |
            ${d.I.data.value}
        EOF
      `})]}),(0,r.jsxs)(n,{className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:"kubelet-config"}),(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["This block is required to allow nodes to read the ",(0,r.jsx)(t.code,{children:"kubelet-config"})," ConfigMap in the ",(0,r.jsx)(t.code,{children:"kube-system"})," namespace:"]}),"\n"]}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
        kubectl \\
          --kubeconfig=${h.M.kubernetesBaseFolderPath.value}/super-admin.conf \\
          apply -f - <<EOF
        ---
        apiVersion: rbac.authorization.k8s.io/v1
        kind: Role
        metadata:
          name: kubeadm:kubelet-config
          namespace: kube-system
        rules:
        - apiGroups:
          - ""
          resourceNames:
          - kubelet-config
          resources:
          - configmaps
          verbs:
          - get
        ---
        apiVersion: rbac.authorization.k8s.io/v1
        kind: RoleBinding
        metadata:
          name: kubeadm:kubelet-config
          namespace: kube-system
        roleRef:
          apiGroup: rbac.authorization.k8s.io
          kind: Role
          name: kubeadm:kubelet-config
        subjects:
        - apiGroup: rbac.authorization.k8s.io
          kind: Group
          name: system:nodes
        - apiGroup: rbac.authorization.k8s.io
          kind: Group
          name: $\{AUTH_EXTRA_GROUPS}
        EOF
      `}),(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["This block is required so that when executing ",(0,r.jsx)(t.code,{children:"kubeadm join"}),", the node receives the current ",(0,r.jsx)(t.code,{children:"kubelet-config"})," from the control cluster and correctly joins the control-plane."]}),"\n"]}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
        kubectl \\
          --kubeconfig=${h.M.kubernetesBaseFolderPath.value}/super-admin.conf \\
          apply -f - <<EOF
        ---
        apiVersion: v1
        kind: ConfigMap
        metadata:
          name: kubelet-config
          namespace: kube-system
        data:
          kubelet: |
            ${u.hy.data.value}
        EOF
      `})]})]}),(0,r.jsxs)(i.A,{value:"Kubeadm",children:[(0,r.jsx)("h4",{children:"Configuration update"}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
      kubeadm init phase upload-config all \\
        --config=${h.M.kubeadmBaseConfigPath.value}/kubeadm.yaml \\
        --kubeconfig=${h.M.kubernetesBaseFolderPath.value}/super-admin.conf
    `}),(0,r.jsx)(t.admonition,{type:"note",children:(0,r.jsx)(a.A,{language:"bash",children:l.A`
  [upload-config] Storing the configuration used in ConfigMap "kubeadm-config" in the "kube-system" Namespace
  [kubelet] Creating a ConfigMap "kubelet-config" in namespace kube-system with the configuration for the kubelets in the cluster
`})})]})]})]})}function g(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(k,{...e})}):k(e)}},58179(e,t,n){n.r(t),n.d(t,{assets:()=>b,contentTitle:()=>m,default:()=>g,frontMatter:()=>p,metadata:()=>s,toc:()=>f});const s=JSON.parse('{"id":"tech-docs/kubernetes/additional-setup/upload-rbac/all-rbac","title":"5.2.4.2. Role model","description":"Configure the permissions for joining new nodes and for kube-rbac-proxy after the Kubernetes API starts.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/additional-setup/upload-rbac/allUploadRbacComponent.mdx","sourceDirName":"tech-docs/kubernetes/additional-setup/upload-rbac","slug":"/tech-docs/kubernetes/additional-setup/upload-rbac/all-rbac","permalink":"/en/tech-docs/kubernetes/additional-setup/upload-rbac/all-rbac","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{"id":"all-rbac","title":"5.2.4.2. Role model"},"sidebar":"techDocs","previous":{"title":"5.2.4.1. \u041c\u0430\u0440\u043a\u0438\u0440\u043e\u0432\u043a\u0430","permalink":"/en/tech-docs/kubernetes/additional-setup/marking/all-marking"},"next":{"title":"5.2.4.3. \u0417\u0430\u0433\u0440\u0443\u0437\u043a\u0430 CFG","permalink":"/en/tech-docs/kubernetes/additional-setup/upload-configs/all-configs"}}');var r=n(74848),o=n(28453),i=n(81887),c=n(44349),a=n(10993),l=n(57390),d=n(9792),u=n(59804),h=n(84146);const p={id:"all-rbac",title:"5.2.4.2. Role model"},m=void 0,b={},f=[...i.toc];function k(e){const t={a:"a",blockquote:"blockquote",code:"code",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"Configure the permissions for joining new nodes and for kube-rbac-proxy after the Kubernetes API starts."}),"\n"]}),"\n",(0,r.jsx)(u.A,{groupId:"phase",children:(0,r.jsxs)(d.A,{value:"init",label:"Init",children:[(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Kubeadm role model setup"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(i.default,{})]}),(0,r.jsxs)(n,{id:"metrics-proxy-rbac",style:{scrollMarginTop:"calc(var(--ifm-navbar-height) + 0.5rem)"},children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"kube-rbac-proxy roles"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsxs)(t.p,{children:["After the API starts, apply these rules once per cluster from the first control-plane node. They apply to ",(0,r.jsx)(t.code,{children:"system:kube-rbac-proxy"}),", the common name of the ",(0,r.jsx)(t.a,{href:"/blog/kubernetes-the-hard-way#rbac-proxy-kubeconfig",children:"client certificate"})," embedded in ",(0,r.jsx)(t.code,{children:"/etc/kubernetes/rbac-proxy.conf"}),"."]}),(0,r.jsx)(l.A,{language:"bash",children:h.A`
        kubectl --kubeconfig=${c.M.kubernetesBaseFolderPath.value}/super-admin.conf apply -f - <<'EOF'
        ${a.k4}
        EOF
      `})]})]})})]})}function g(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(k,{...e})}):k(e)}},81887(e,t,n){n.r(t),n.d(t,{assets:()=>m,contentTitle:()=>p,default:()=>k,frontMatter:()=>h,metadata:()=>s,toc:()=>b});const s=JSON.parse('{"id":"tech-docs/kubernetes/additional-setup/upload-rbac/rbacComponent","title":"rbacComponent","description":"Role bindings","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/additional-setup/upload-rbac/rbacComponent.mdx","sourceDirName":"tech-docs/kubernetes/additional-setup/upload-rbac","slug":"/tech-docs/kubernetes/additional-setup/upload-rbac/rbacComponent","permalink":"/en/tech-docs/kubernetes/additional-setup/upload-rbac/rbacComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(9792),c=n(59804),a=n(57390),l=n(84146),d=n(44349),u=n(56223);const h={},p=void 0,m={},b=[];function f(e){const t={admonition:"admonition",blockquote:"blockquote",code:"code",li:"li",p:"p",ul:"ul",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(c.A,{groupId:"install-type",children:[(0,r.jsxs)(i.A,{value:"HardWay",children:[(0,r.jsxs)(n,{className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:"Role bindings"}),(0,r.jsx)("h4",{children:"Environment variables"}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
      export AUTH_EXTRA_GROUPS="system:bootstrappers:kubeadm:default-node-token"
    `}),(0,r.jsx)("h4",{children:"Roles and bindings"}),(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"This block is required so that kubeadm can check whether a node with this name is registered in the cluster or not."}),"\n"]}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
      kubectl \\
        --kubeconfig=${d.M.kubernetesBaseFolderPath.value}/super-admin.conf apply -f - <<EOF
      ---
      apiVersion: rbac.authorization.k8s.io/v1
      kind: ClusterRole
      metadata:
        name: kubeadm:get-nodes
      rules:
      - apiGroups:
        - ""
        resources:
        - nodes
        verbs:
        - get
      ---
      apiVersion: rbac.authorization.k8s.io/v1
      kind: ClusterRoleBinding
      metadata:
        name: kubeadm:get-nodes
      roleRef:
        apiGroup: rbac.authorization.k8s.io
        kind: ClusterRole
        name: kubeadm:get-nodes
      subjects:
      - apiGroup: rbac.authorization.k8s.io
        kind: Group
        name: $\{AUTH_EXTRA_GROUPS}
      EOF
    `}),(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"This block is required so that anonymous clients (e.g., kubeadm during the discovery phase) can retrieve the ConfigMap with cluster information (cluster-info) from the kube-public namespace. This allows loading the initial API server connection parameters and verifying the bootstrap token signature before establishing full authentication."}),"\n"]}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
      kubectl \\
        --kubeconfig=${d.M.kubernetesBaseFolderPath.value}/super-admin.conf apply -f - <<EOF
      ---
      apiVersion: rbac.authorization.k8s.io/v1
      kind: Role
      metadata:
        name: kubeadm:bootstrap-signer-clusterinfo
        namespace: kube-public
      rules:
      - apiGroups:
        - ""
        resourceNames:
        - cluster-info
        resources:
        - configmaps
        verbs:
        - get
      ---
      apiVersion: rbac.authorization.k8s.io/v1
      kind: RoleBinding
      metadata:
        name: kubeadm:bootstrap-signer-clusterinfo
        namespace: kube-public
      roleRef:
        apiGroup: rbac.authorization.k8s.io
        kind: Role
        name: kubeadm:bootstrap-signer-clusterinfo
      subjects:
      - apiGroup: rbac.authorization.k8s.io
        kind: User
        name: system:anonymous
      EOF
    `}),(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["This block is required to assign cluster-admin rights to all users in the kubeadm",":cluster-admins"," group. This allows granting full cluster access with centralized rights management \u2014 unlike the system",":masters"," group, from which access cannot be revoked through RBAC mechanisms. This approach simplifies administrative role setup and integration with external authorization systems."]}),"\n"]}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
      kubectl \\
        --kubeconfig=${d.M.kubernetesBaseFolderPath.value}/super-admin.conf apply -f - <<EOF
      ---
      apiVersion: rbac.authorization.k8s.io/v1
      kind: ClusterRoleBinding
      metadata:
        name: kubeadm:cluster-admins
      roleRef:
        apiGroup: rbac.authorization.k8s.io
        kind: ClusterRole
        name: cluster-admin
      subjects:
      - apiGroup: rbac.authorization.k8s.io
        kind: Group
        name: kubeadm:cluster-admins
      EOF
    `}),(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["This block is required so that members of the ${AUTH_EXTRA_GROUPS} group (e.g., system",":bootstrappers",") can use the bootstrap token to initialize the kubelet connection to the cluster. Binding to the system",":node-bootstrapper"," role allows such subjects to request TLS certificates for nodes through CSR (CertificateSigningRequest), which is a necessary step in the kubeadm join process."]}),"\n"]}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
      kubectl \\
        --kubeconfig=${d.M.kubernetesBaseFolderPath.value}/super-admin.conf apply -f - <<EOF
      ---
      apiVersion: rbac.authorization.k8s.io/v1
      kind: ClusterRoleBinding
      metadata:
        name: kubeadm:kubelet-bootstrap
      roleRef:
        apiGroup: rbac.authorization.k8s.io
        kind: ClusterRole
        name: system:node-bootstrapper
      subjects:
      - apiGroup: rbac.authorization.k8s.io
        kind: Group
        name: $\{AUTH_EXTRA_GROUPS}
      EOF
    `}),(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["This block is required for automatic approval of client certificate requests from nodes joining the cluster via bootstrap token. It assigns the system",":certificates",".k8s.io:certificatesigningrequests",":nodeclient"," role to the ${AUTH_EXTRA_GROUPS} group (e.g., system",":bootstrappers","), which allows kube-controller-manager to automatically sign CSRs from kubelet during kubeadm join."]}),"\n"]}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
      kubectl \\
        --kubeconfig=${d.M.kubernetesBaseFolderPath.value}/super-admin.conf apply -f - <<EOF
      ---
      apiVersion: rbac.authorization.k8s.io/v1
      kind: ClusterRoleBinding
      metadata:
        name: kubeadm:node-autoapprove-bootstrap
      roleRef:
        apiGroup: rbac.authorization.k8s.io
        kind: ClusterRole
        name: system:certificates.k8s.io:certificatesigningrequests:nodeclient
      subjects:
      - apiGroup: rbac.authorization.k8s.io
        kind: Group
        name: $\{AUTH_EXTRA_GROUPS}
      EOF
    `}),(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["This block is required for automatic approval of kubelet client certificate renewal requests. It grants the system",":nodes"," group rights that allow re-requesting and automatically receiving new certificates through CertificateSigningRequest. This is necessary for the correct operation of the node certificate rotation mechanism without manual intervention."]}),"\n"]}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
      kubectl \\
        --kubeconfig=${d.M.kubernetesBaseFolderPath.value}/super-admin.conf apply -f - <<EOF
      ---
      apiVersion: rbac.authorization.k8s.io/v1
      kind: ClusterRoleBinding
      metadata:
        name: kubeadm:node-autoapprove-certificate-rotation
      roleRef:
        apiGroup: rbac.authorization.k8s.io
        kind: ClusterRole
        name: system:certificates.k8s.io:certificatesigningrequests:selfnodeclient
      subjects:
      - apiGroup: rbac.authorization.k8s.io
        kind: Group
        name: system:nodes
      EOF
    `}),(0,r.jsx)(t.admonition,{type:"note",children:(0,r.jsx)(a.A,{language:"bash",children:l.A`
      clusterrole.rbac.authorization.k8s.io/kubeadm:get-nodes created
      role.rbac.authorization.k8s.io/kubeadm:bootstrap-signer-clusterinfo created
      rolebinding.rbac.authorization.k8s.io/kubeadm:bootstrap-signer-clusterinfo created
      clusterrolebinding.rbac.authorization.k8s.io/kubeadm:cluster-admins created
      clusterrolebinding.rbac.authorization.k8s.io/kubeadm:get-nodes created
      clusterrolebinding.rbac.authorization.k8s.io/kubeadm:kubelet-bootstrap created
      clusterrolebinding.rbac.authorization.k8s.io/kubeadm:node-autoapprove-bootstrap created
      clusterrolebinding.rbac.authorization.k8s.io/kubeadm:node-autoapprove-certificate-rotation created
  `})})]}),(0,r.jsxs)(n,{className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:"Bootstrap tokens"}),(0,r.jsx)("h4",{children:"Environment variables"}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
          export AUTH_EXTRA_GROUPS="system:bootstrappers:kubeadm:default-node-token"
          export DESCRIPTION="kubeadm bootstrap token"
          export EXPIRATION=$(date -d '24 hours' "+%Y-%m-%dT%H:%M:%SZ")
          export TOKEN_ID="fjt9ex"
          export TOKEN_SECRET="lwzqgdlvoxtqk4yw"
          export USAGE_BOOTSTRAP_AUTHENTIFICATION="true"
          export USAGE_BOOTSTRAP_SIGNING="true"
      `}),(0,r.jsx)("h4",{children:"Creating access token"}),(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"This token is a bootstrap token, and it is needed to allow a new node to securely join the Kubernetes cluster via kubeadm join while it does not yet have its own certificates and a trusted kubeconfig."}),"\n"]}),(0,r.jsx)(t.admonition,{title:"Warning",type:"danger",children:(0,r.jsx)(t.p,{children:"In production environments, it is recommended to create a separate bootstrap token for each node.\nHowever, for demonstration purposes (and within this documentation), we have simplified the process and use a single shared token for all control plane nodes."})}),(0,r.jsx)(a.A,{children:l.A`
      kubectl \\
        --kubeconfig=${d.M.kubernetesBaseFolderPath.value}/super-admin.conf \\
        apply -f - <<EOF
      ---
      apiVersion: v1
      kind: Secret
      metadata:
        name: bootstrap-token-$\{TOKEN_ID}
        namespace: kube-system
      data:
        auth-extra-groups: $(echo -n "$AUTH_EXTRA_GROUPS" | base64)
        description: $(echo -n "$DESCRIPTION" | base64)
        expiration: $(echo -n "$EXPIRATION" | base64)
        token-id: $(echo -n "$TOKEN_ID" | base64)
        token-secret: $(echo -n "$TOKEN_SECRET" | base64)
        usage-bootstrap-authentication: $(echo -n "$USAGE_BOOTSTRAP_AUTHENTIFICATION" | base64)
        usage-bootstrap-signing: $(echo -n "$USAGE_BOOTSTRAP_SIGNING" | base64)
      type: bootstrap.kubernetes.io/token
      EOF
    `}),(0,r.jsx)(t.admonition,{type:"note",children:(0,r.jsx)(a.A,{language:"bash",children:l.A`
      secret/bootstrap-token-fjt9ex configured
  `})})]}),(0,r.jsxs)(n,{className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:"Cluster-Info"}),(0,r.jsx)("h4",{children:"Environment variables"}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
        export KUBE_CA_CRT_BASE64=$(base64 -w 0 /etc/kubernetes/pki/ca.crt)
        export CLUSTER_API_URL=https://api.${d.M.clusterName.value}.${d.M.kubernetesBaseDomain.value}
    `}),(0,r.jsx)("h4",{children:"Updating Cluster-info"}),(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"cluster-info is a public source of basic cluster information required for secure bootstrap joining of new nodes via kubeadm."}),"\n"]}),(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsx)(t.li,{children:"\ud83d\udd10 Contains a public kubeconfig with CA and API address."}),"\n",(0,r.jsx)(t.li,{children:"\ud83d\udce5 Used by kubeadm join for discovery."}),"\n",(0,r.jsx)(t.li,{children:"\ud83c\udf10 Accessible anonymously through kube-public."}),"\n",(0,r.jsx)(t.li,{children:"\u2705 Allows the node to verify API server authenticity before authentication."}),"\n"]}),(0,r.jsx)(a.A,{children:l.A`
      kubectl \\
        --kubeconfig=${d.M.kubernetesBaseFolderPath.value}/super-admin.conf \\
        apply -f - <<EOF
      ---
      apiVersion: v1
      data:
        kubeconfig: |
          apiVersion: v1
          clusters:
          - cluster:
              certificate-authority-data: $\{KUBE_CA_CRT_BASE64}
              server: $\{CLUSTER_API_URL}:${u.L.securePort.value}
            name: ""
          contexts: null
          current-context: ""
          kind: Config
          preferences: {}
          users: null
      kind: ConfigMap
      metadata:
        name: cluster-info
        namespace: kube-public

      EOF
    `}),(0,r.jsx)(t.admonition,{type:"note",children:(0,r.jsx)(a.A,{language:"bash",children:l.A`
      configmap/cluster-info created
  `})})]})]}),(0,r.jsxs)(i.A,{value:"Kubeadm",children:[(0,r.jsx)("h4",{children:"Role model generation"}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
      kubeadm init phase bootstrap-token \\
        --config=${d.M.kubeadmBaseConfigPath.value}/kubeadm.yaml \\
        --kubeconfig=${d.M.kubernetesBaseFolderPath.value}/super-admin.conf
    `}),(0,r.jsx)(t.admonition,{type:"note",children:(0,r.jsx)(a.A,{language:"bash",children:l.A`
  [bootstrap-token] Using token: ${d.M.bootstrapToken.value}
  [bootstrap-token] Configuring bootstrap tokens, cluster-info ConfigMap, RBAC Roles
  [bootstrap-token] Configured RBAC rules to allow Node Bootstrap tokens to get nodes
  [bootstrap-token] Configured RBAC rules to allow Node Bootstrap tokens to post CSRs in order for nodes to get long term certificate credentials
  [bootstrap-token] Configured RBAC rules to allow the csrapprover controller automatically approve CSRs from a Node Bootstrap Token
  [bootstrap-token] Configured RBAC rules to allow certificate rotation for all node client certificates in the cluster
  [bootstrap-token] Creating the "cluster-info" ConfigMap in the "kube-public" namespace
`})}),(0,r.jsx)("h4",{children:"Enable client certificate rotation"}),(0,r.jsxs)(t.p,{children:["Run this command on the first control-plane node after ",(0,r.jsx)(t.code,{children:"bootstrap-token"})," when initializing the cluster phase by phase. Full ",(0,r.jsx)(t.code,{children:"kubeadm init"})," enables rotation itself."]}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
      timeout 5m bash -c 'until test -s /var/lib/kubelet/pki/kubelet-client-current.pem; do sleep 2; done' &&
        kubeadm init phase kubelet-finalize enable-client-cert-rotation \\
          --config=${d.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
    `})]})]})}function k(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(f,{...e})}):f(e)}},14537(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/aboutAllComponent","title":"aboutAllComponent","description":"This section covers the rules for using certificates in a Kubernetes cluster: which components use certificates, who signs them, and how authentication is performed.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/aboutAllComponent.mdx","sourceDirName":"tech-docs/kubernetes/certificates","slug":"/tech-docs/kubernetes/certificates/aboutAllComponent","permalink":"/en/tech-docs/kubernetes/certificates/aboutAllComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(50400),c=n(9792),a=n(59804),l=n(22365);const d={},u=void 0,h={},p=[];function m(e){const t={blockquote:"blockquote",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"This section covers the rules for using certificates in a Kubernetes cluster: which components use certificates, who signs them, and how authentication is performed."}),"\n"]}),"\n",(0,r.jsxs)(a.A,{groupId:"group",children:[(0,r.jsxs)(c.A,{value:"masters",children:[(0,r.jsxs)("figure",{style:{textAlign:"center",display:"contents"},children:[(0,r.jsx)(i.Y,{src:`${(0,l.I)()}img/certificates/certificates-masters.svg`,alt:"Control-plane certificates and their CAs, including both kube-rbac-proxy certificates issued by the Kubernetes CA",style:{width:"100%",maxWidth:"none"}}),(0,r.jsx)("figcaption",{style:{marginTop:"0.5rem",fontSize:"0.9rem",color:"#666",textAlign:"center"},children:(0,r.jsx)(t.p,{children:"Basic certificate structure"})})]}),(0,r.jsxs)("figure",{style:{textAlign:"center",display:"contents"},children:[(0,r.jsx)(i.Y,{src:`${(0,l.I)()}img/certificates/certificates-masters-transport.svg`,alt:"TLS paths between the API server, etcd, kubelet and metrics proxies",style:{width:"100%",maxWidth:"none"}}),(0,r.jsx)("figcaption",{style:{marginTop:"0.5rem",fontSize:"0.9rem",color:"#666",textAlign:"center"},children:(0,r.jsx)(t.p,{children:"Network communication using certificates"})})]})]}),(0,r.jsxs)(c.A,{value:"workers",children:[(0,r.jsxs)("figure",{style:{textAlign:"center",display:"contents"},children:[(0,r.jsx)(i.Y,{src:`${(0,l.I)()}img/certificates/certificates-workers.svg`,alt:"Worker kubelet bootstrap, client certificates, and serving certificates",style:{width:"100%",maxWidth:"none"}}),(0,r.jsx)("figcaption",{style:{marginTop:"0.5rem",fontSize:"0.9rem",color:"#666",textAlign:"center"},children:(0,r.jsx)(t.p,{children:"Basic certificate structure"})})]}),(0,r.jsxs)("figure",{style:{textAlign:"center",display:"contents"},children:[(0,r.jsx)(i.Y,{src:`${(0,l.I)()}img/certificates/certificates-workers-transport.svg`,alt:"Worker registration, requests to the API server, and connections to the kubelet HTTPS port",style:{width:"100%",maxWidth:"none"}}),(0,r.jsx)("figcaption",{style:{marginTop:"0.5rem",fontSize:"0.9rem",color:"#666",textAlign:"center"},children:(0,r.jsx)(t.p,{children:"Network communication using certificates"})})]})]})]})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},55215(e,t,n){n.r(t),n.d(t,{assets:()=>f,contentTitle:()=>b,default:()=>x,frontMatter:()=>m,metadata:()=>s,toc:()=>k});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/allCertificatesComponent","title":"allCertificatesComponent","description":"This section describes the generation of all certificates.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/allCertificatesComponent.mdx","sourceDirName":"tech-docs/kubernetes/certificates","slug":"/tech-docs/kubernetes/certificates/allCertificatesComponent","permalink":"/en/tech-docs/kubernetes/certificates/allCertificatesComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(53474),c=n(44349),a=n(57390),l=n(84146);function d(e){const t={admonition:"admonition",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Certificate generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  kubeadm init phase certs all \\
    --config=${c.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,r.jsx)("h4",{children:"Certificate and key permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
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
`}),"\n",(0,r.jsx)(t.admonition,{type:"note",children:(0,r.jsx)(a.A,{language:"bash",children:l.A`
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
`})})]})}function u(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(d,{...e})}):d(e)}var h=n(9792),p=n(59804);const m={},b=void 0,f={},k=[{value:"Kubeadm certificates",id:"kubeadm-certificate-files",level:4},...i.RM];function g(e){const t={a:"a",admonition:"admonition",blockquote:"blockquote",h4:"h4",li:"li",p:"p",ul:"ul",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"This section describes the generation of all certificates."}),"\n"]}),"\n",(0,r.jsx)(t.admonition,{type:"caution",children:(0,r.jsx)(t.p,{children:"Run this kubeadm phase to generate certificates together. It is also required before running the full kubeadm command in this guide."})}),"\n",(0,r.jsx)(t.h4,{id:"kubeadm-certificate-files",children:"Kubeadm certificates"}),"\n",(0,r.jsxs)(p.A,{groupId:"phase",children:[(0,r.jsx)(h.A,{value:"init",label:"Init",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Generation of all certificates"}),(0,r.jsx)("p",{className:"obligatory-note-green",children:"\u25cf For kubeadm"})]})}),(0,r.jsx)(u,{}),(0,r.jsxs)(t.p,{children:["After running the phase, ",(0,r.jsx)(t.a,{href:"/blog/kubernetes-the-hard-way#metrics-proxy-certificates",children:"issue the server TLS certificates for metrics"})," on the tab for the same phase."]})]})}),(0,r.jsx)(h.A,{value:"join",label:"Join",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Generation of all certificates"}),(0,r.jsx)("p",{className:"obligatory-note-green",children:"\u25cf For kubeadm"})]})}),(0,r.jsxs)(t.admonition,{title:"Note",type:"warning",children:[(0,r.jsx)(t.p,{children:"This section depends on the following sections:"}),(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:"/tech-docs/kubernetes/certificates/center-authority/all-ca",children:"CA Download"}),"."]}),"\n"]})]}),(0,r.jsx)(i.Ay,{}),(0,r.jsxs)(t.p,{children:["After running the phase, ",(0,r.jsx)(t.a,{href:"/blog/kubernetes-the-hard-way#metrics-proxy-certificates",children:"issue the server TLS certificates for metrics"})," on the tab for the same phase."]})]})})]})]})}function x(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(g,{...e})}):g(e)}},49887(e,t,n){n.r(t),n.d(t,{assets:()=>f,contentTitle:()=>b,default:()=>x,frontMatter:()=>m,metadata:()=>s,toc:()=>k});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/allKubeconfigsComponent","title":"allKubeconfigsComponent","description":"This section describes the generation of all kubeconfig files.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/allKubeconfigsComponent.mdx","sourceDirName":"tech-docs/kubernetes/certificates","slug":"/tech-docs/kubernetes/certificates/allKubeconfigsComponent","permalink":"/en/tech-docs/kubernetes/certificates/allKubeconfigsComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(8174),c=n(44349),a=n(57390),l=n(84146);function d(e){const t={admonition:"admonition",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Kubeconfig generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  kubeadm init phase kubeconfig all \\
    --config=${c.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,r.jsx)("h4",{children:"Component kubeconfig permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 65012:65012 /etc/kubernetes/controller-manager.conf
  chown 65013:65013 /etc/kubernetes/scheduler.conf
  chmod 0600 /etc/kubernetes/controller-manager.conf /etc/kubernetes/scheduler.conf
`}),"\n",(0,r.jsx)(t.admonition,{type:"note",children:(0,r.jsx)(a.A,{language:"bash",children:l.A`
  [kubeconfig] Using kubeconfig folder "/etc/kubernetes"
  [kubeconfig] Writing "admin.conf" kubeconfig file
  [kubeconfig] Writing "super-admin.conf" kubeconfig file
  [kubeconfig] Writing "kubelet.conf" kubeconfig file
  [kubeconfig] Writing "controller-manager.conf" kubeconfig file
  [kubeconfig] Writing "scheduler.conf" kubeconfig file
`})})]})}function u(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(d,{...e})}):d(e)}var h=n(9792),p=n(59804);const m={},b=void 0,f={},k=[{value:"Kubeadm kubeconfig files",id:"kubeadm-kubeconfig-files",level:4},...i.RM];function g(e){const t={a:"a",admonition:"admonition",blockquote:"blockquote",h4:"h4",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["This section describes the generation of all ",(0,r.jsx)("code",{children:"kubeconfig"})," files."]}),"\n"]}),"\n",(0,r.jsx)(t.admonition,{type:"caution",children:(0,r.jsx)(t.p,{children:"Run this kubeadm phase to generate kubeconfigs together. It is also required before running the full kubeadm command in this guide."})}),"\n",(0,r.jsx)(t.h4,{id:"kubeadm-kubeconfig-files",children:"Kubeadm kubeconfig files"}),"\n",(0,r.jsxs)(p.A,{groupId:"phase",children:[(0,r.jsx)(h.A,{value:"init",label:"Init",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Generation of all kubeconfig files"}),(0,r.jsx)("p",{className:"obligatory-note-green",children:"\u25cf For kubeadm"})]})}),(0,r.jsx)(u,{}),(0,r.jsxs)(t.p,{children:["After running the phase, ",(0,r.jsx)(t.a,{href:"/blog/kubernetes-the-hard-way#rbac-proxy-kubeconfig",children:"issue the client certificate and create the kubeconfig for kube-rbac-proxy"})," on the tab for the same phase."]})]})}),(0,r.jsx)(h.A,{value:"join",label:"Join",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Generation of all kubeconfig files"}),(0,r.jsx)("p",{className:"obligatory-note-green",children:"\u25cf For kubeadm"})]})}),(0,r.jsx)(i.Ay,{}),(0,r.jsxs)(t.p,{children:["After running the phase, ",(0,r.jsx)(t.a,{href:"/blog/kubernetes-the-hard-way#rbac-proxy-kubeconfig",children:"issue the client certificate and create the kubeconfig for kube-rbac-proxy"})," on the tab for the same phase."]})]})})]})]})}function x(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(g,{...e})}):g(e)}},32189(e,t,n){n.r(t),n.d(t,{assets:()=>m,contentTitle:()=>p,default:()=>k,frontMatter:()=>h,metadata:()=>s,toc:()=>b});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/authentication-dp","title":"5.3.2. Authentication","description":"This section describes authentication options for kubelet on worker nodes when connecting to a Kubernetes cluster.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/authenticationDP.mdx","sourceDirName":"tech-docs/kubernetes/certificates","slug":"/tech-docs/kubernetes/certificates/authentication-dp","permalink":"/en/tech-docs/kubernetes/certificates/authentication-dp","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{"id":"authentication-dp","title":"5.3.2. Authentication"},"sidebar":"techDocs","previous":{"title":"5.3.1.3. \u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0430 \u041f\u041e","permalink":"/en/tech-docs/kubernetes/components/all-setup-dp"},"next":{"title":"5.3.3. Kubelet Start","permalink":"/en/tech-docs/kubernetes/components/kubelet/all-kubelet-start-dp"}}');var r=n(74848),o=n(28453),i=n(9792),c=n(59804),a=n(84146),l=n(57390),d=n(44349),u=n(65742);const h={id:"authentication-dp",title:"5.3.2. Authentication"},p=void 0,m={},b=[];function f(e){const t={a:"a",admonition:"admonition",blockquote:"blockquote",code:"code",li:"li",p:"p",strong:"strong",ul:"ul",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"This section describes authentication options for kubelet on worker nodes when connecting to a Kubernetes cluster.\nThe strategy depends on security requirements and the installation method."}),"\n"]}),"\n",(0,r.jsxs)(c.A,{groupId:"auth-strategy",children:[(0,r.jsxs)(i.A,{value:"bootstrap-token",label:"Bootstrap Token (Hard Way)",children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["Manual creation of ",(0,r.jsx)(t.code,{children:"bootstrap-kubelet.conf"})," using a bootstrap token.\nAfter starting, kubelet will automatically perform TLS Bootstrap: obtain a client certificate and create ",(0,r.jsx)(t.code,{children:"kubelet.conf"}),"."]}),"\n"]}),(0,r.jsx)(t.admonition,{title:"Warning",type:"danger",children:(0,r.jsxs)(t.p,{children:["This example uses a ",(0,r.jsx)(t.strong,{children:"static bootstrap token"})," for all worker nodes.\nIn production environments, it is recommended to ",(0,r.jsx)(t.strong,{children:"generate a unique token for each node"})," with a limited TTL."]})}),(0,r.jsx)("h3",{children:"Creating a bootstrap token"}),(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["A bootstrap token is a Secret in the ",(0,r.jsx)(t.code,{children:"kube-system"})," namespace that allows a new node to join the cluster.\nTwo methods for creating the token are shown below."]}),"\n"]}),(0,r.jsxs)(c.A,{groupId:"token-creation",children:[(0,r.jsxs)(i.A,{value:"manual",label:"Manual",children:[(0,r.jsx)(t.admonition,{title:"\ud83d\udda5\ufe0f Master node",type:"warning",children:(0,r.jsxs)(t.p,{children:["The commands below must be executed on a ",(0,r.jsx)(t.strong,{children:"master node"})," or on a host with a kubeconfig that has permissions to create Secrets in the ",(0,r.jsx)(t.code,{children:"kube-system"})," namespace."]})}),(0,r.jsx)("h4",{children:"Environment variables"}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
          export AUTH_EXTRA_GROUPS="system:bootstrappers:kubeadm:default-node-token"
          export DESCRIPTION="kubeadm bootstrap token"
          export EXPIRATION=$(date -d '24 hours' "+%Y-%m-%dT%H:%M:%SZ")
          export TOKEN_ID="fjt9ex"
          export TOKEN_SECRET="lwzqgdlvoxtqk4yw"
          export USAGE_BOOTSTRAP_AUTHENTIFICATION="true"
          export USAGE_BOOTSTRAP_SIGNING="true"
        `}),(0,r.jsx)("h4",{children:"Create Secret"}),(0,r.jsx)(l.A,{children:a.A`
          kubectl \\
            --kubeconfig=${d.M.kubernetesBaseFolderPath.value}/super-admin.conf \\
            apply -f - <<EOF
          ---
          apiVersion: v1
          kind: Secret
          metadata:
            name: bootstrap-token-$\{TOKEN_ID}
            namespace: kube-system
          data:
            auth-extra-groups: $(echo -n "$AUTH_EXTRA_GROUPS" | base64)
            description: $(echo -n "$DESCRIPTION" | base64)
            expiration: $(echo -n "$EXPIRATION" | base64)
            token-id: $(echo -n "$TOKEN_ID" | base64)
            token-secret: $(echo -n "$TOKEN_SECRET" | base64)
            usage-bootstrap-authentication: $(echo -n "$USAGE_BOOTSTRAP_AUTHENTIFICATION" | base64)
            usage-bootstrap-signing: $(echo -n "$USAGE_BOOTSTRAP_SIGNING" | base64)
          type: bootstrap.kubernetes.io/token
          EOF
        `})]}),(0,r.jsxs)(i.A,{value:"kubeadm-token",label:"kubeadm token create",children:[(0,r.jsx)(t.admonition,{title:"\ud83d\udda5\ufe0f Master node",type:"warning",children:(0,r.jsxs)(t.p,{children:["This command must be executed on a ",(0,r.jsx)(t.strong,{children:"master node"})," or on a host with a kubeconfig that has permissions to manage bootstrap tokens."]})}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
          kubeadm token create \\
            --kubeconfig=${d.M.kubernetesBaseFolderPath.value}/super-admin.conf \\
            --print-join-command \\
            --ttl 24h
        `}),(0,r.jsx)(t.admonition,{title:"Command output",type:"note",children:(0,r.jsx)(l.A,{language:"bash",children:a.A`
  kubeadm join api.${d.M.clusterName.value}.${d.M.kubernetesBaseDomain.value}:6443 \\
    --token <generated-token> \\
    --discovery-token-ca-cert-hash sha256:<hash>
`})}),(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["The obtained token can be used when creating ",(0,r.jsx)(t.code,{children:"bootstrap-kubelet.conf"})," or passed to the ",(0,r.jsx)(t.code,{children:"kubeadm join"})," configuration."]}),"\n"]})]})]}),(0,r.jsx)("h3",{children:"Creating bootstrap-kubelet.conf"}),(0,r.jsx)(t.admonition,{title:"\ud83d\udda5\ufe0f Worker node",type:"info",children:(0,r.jsxs)(t.p,{children:["All commands in this section are executed on the ",(0,r.jsx)(t.strong,{children:"worker node"}),".\nThe ",(0,r.jsx)(t.code,{children:"ca.crt"})," file is not yet present on the worker node. CA data is fetched from the public ",(0,r.jsx)(t.code,{children:"cluster-info"})," ConfigMap\nin the ",(0,r.jsx)(t.code,{children:"kube-public"})," namespace, accessible anonymously via kube-apiserver."]})}),(0,r.jsx)("h4",{children:"Environment variables"}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
      export BOOTSTRAP_TOKEN=${d.M.bootstrapToken.value}
      export API_SERVER="https://api.${d.M.clusterName.value}.${d.M.kubernetesBaseDomain.value}:6443"
    `}),(0,r.jsx)("h4",{children:"Working directory"}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
      mkdir -p ${d.M.kubernetesBaseFolderPath.value}
    `}),(0,r.jsx)("h4",{children:"Fetch CA from cluster-info"}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
      export CA_DATA=$(curl -sk "$\{API_SERVER}/api/v1/namespaces/kube-public/configmaps/cluster-info" | \\
        jq -r '.data.kubeconfig' | \\
        grep 'certificate-authority-data' | \\
        awk '{print $2}')
    `}),(0,r.jsx)("h4",{children:"Save CA certificate"}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
      mkdir -p ${d.M.kubernetesBaseFolderPath.value}/pki
      echo "$\{CA_DATA}" | base64 -d > ${d.M.kubernetesBaseFolderPath.value}/pki/ca.crt
    `}),(0,r.jsx)("h4",{children:"Generate kubeconfig"}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
      cat <<EOF > ${d.M.kubernetesBaseFolderPath.value}/bootstrap-kubelet.conf
      apiVersion: v1
      clusters:
      - cluster:
          certificate-authority-data: $\{CA_DATA}
          server: $\{API_SERVER}
        name: ${d.M.clusterName.value}
      contexts:
      - context:
          cluster: ${d.M.clusterName.value}
          user: tls-bootstrap-token-user
        name: tls-bootstrap-token-user@kubernetes
      current-context: tls-bootstrap-token-user@kubernetes
      kind: Config
      preferences: {}
      users:
      - name: tls-bootstrap-token-user
        user:
          token: $\{BOOTSTRAP_TOKEN}
      EOF
    `}),(0,r.jsx)("h3",{children:"Kubernetes CSR (TLS Bootstrap simulation)"}),(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["This approach simulates kubelet's TLS Bootstrap behavior:\nprivate keys are generated on the worker node, CSRs are submitted through the Kubernetes API\nusing ",(0,r.jsx)(t.code,{children:"bootstrap-kubelet.conf"}),", and approval is performed by an administrator on the master node.\nThe CA private key is ",(0,r.jsx)(t.strong,{children:"not required"})," on the worker node."]}),"\n"]}),(0,r.jsxs)(t.p,{children:["Both requests use ECDSA P-256 keys. The ",(0,r.jsx)(t.code,{children:"kube-controller-manager"})," flag\n",(0,r.jsx)(t.code,{children:"--cluster-signing-duration"})," sets the certificate lifetime to 30 days in this configuration."]}),(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Kubelet Client Certificate (CSR)"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Purpose:"})," Kubelet client certificate for connecting to kube-apiserver."]}),"\n"]}),(0,r.jsx)("h4",{children:"1. Generate key and CSR"}),(0,r.jsx)(t.admonition,{title:"\ud83d\udda5\ufe0f Worker node",type:"info",children:(0,r.jsxs)(t.p,{children:["All commands in this step are executed on the ",(0,r.jsx)(t.strong,{children:"worker node"}),"."]})}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
        export HOST_NAME=worker-1
        export CLUSTER_NAME="${d.M.clusterName.value}"
        export BASE_DOMAIN="${d.M.kubernetesBaseDomain.value}"
        export FULL_HOST_NAME="${d.M.virtualMachineFullName.value}"
      `}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
        mkdir -p ${d.M.kuberneteKubeletFolderPath.value}/pki
        mkdir -p ${d.M.kubernetesBaseFolderPath.value}/openssl/csr
      `}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
        cat <<EOF > ${u.$.kubeletClient.crtConf}
        [ req ]
        prompt              = no
        default_md          = sha256
        distinguished_name  = dn

        [ dn ]
        CN = system:node:$\{FULL_HOST_NAME}
        O  = system:nodes
        EOF
      `}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
        openssl genpkey -algorithm EC -pkeyopt ec_paramgen_curve:prime256v1 \\
          -out ${u.$.kubeletClient.keyPath}
      `}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
        openssl req -new \\
          -key ${u.$.kubeletClient.keyPath} \\
          -out ${u.$.kubeletClient.csrPath} \\
          -config ${u.$.kubeletClient.crtConf}
      `}),(0,r.jsx)("h4",{children:"2. Submit CSR to Kubernetes API"}),(0,r.jsx)(t.admonition,{title:"\ud83d\udda5\ufe0f Worker node",type:"info",children:(0,r.jsxs)(t.p,{children:["Worker node authenticates with the bootstrap token via ",(0,r.jsx)(t.code,{children:"bootstrap-kubelet.conf"}),"."]})}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
        export HOST_NAME=worker-1
        export CSR_NAME="$\{HOST_NAME}-kubelet-client"
        export CSR_CONTENT=$(cat ${u.$.kubeletClient.csrPath} | base64 | tr -d '\\n')
      `}),(0,r.jsx)(l.A,{children:a.A`
        kubectl \\
          --kubeconfig=${d.M.kubernetesBaseFolderPath.value}/bootstrap-kubelet.conf \\
          apply -f - <<EOF
        apiVersion: certificates.k8s.io/v1
        kind: CertificateSigningRequest
        metadata:
          name: $\{CSR_NAME}
        spec:
          request: $\{CSR_CONTENT}
          signerName: kubernetes.io/kube-apiserver-client-kubelet
          usages:
          - digital signature
          - client auth
        EOF
      `}),(0,r.jsx)("h4",{children:"3. Approve CSR"}),(0,r.jsx)(t.admonition,{title:"\ud83d\udda5\ufe0f Master node",type:"warning",children:(0,r.jsxs)(t.p,{children:["CSR approval is performed on the ",(0,r.jsx)(t.strong,{children:"master node"}),". Specify the name of the worker node for which the CSR is being approved."]})}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
        export HOST_NAME=worker-1
        export CSR_NAME="$\{HOST_NAME}-kubelet-client"
      `}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
        kubectl \\
          --kubeconfig=${d.M.kubernetesBaseFolderPath.value}/super-admin.conf \\
          certificate approve $\{CSR_NAME}
      `}),(0,r.jsx)("h4",{children:"4. Retrieve signed certificate"}),(0,r.jsx)(t.admonition,{title:"\ud83d\udda5\ufe0f Worker node",type:"info",children:(0,r.jsxs)(t.p,{children:["Certificate is retrieved on the ",(0,r.jsx)(t.strong,{children:"worker node"})," using ",(0,r.jsx)(t.code,{children:"bootstrap-kubelet.conf"}),"."]})}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
        export HOST_NAME=worker-1
        export CSR_NAME="$\{HOST_NAME}-kubelet-client"
      `}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
        kubectl \\
          --kubeconfig=${d.M.kubernetesBaseFolderPath.value}/bootstrap-kubelet.conf \\
          get csr $\{CSR_NAME} \\
          -o jsonpath='{.status.certificate}' | base64 -d > ${u.$.kubeletClient.crtPath}
      `}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
        cat ${u.$.kubeletClient.crtPath} ${u.$.kubeletClient.keyPath} > ${u.$.kubeletNowClient.crtPath}
        ln -sf ${u.$.kubeletNowClient.crtPath} ${u.$.kubeletCurrentClient.crtPath}
      `})]}),(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Kubelet Server Certificate (CSR)"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Purpose:"})," Kubelet server certificate for TLS on port 10250.\nThe SAN extension contains the node's fully qualified name and internal IP address."]}),"\n"]}),(0,r.jsx)("h4",{children:"1. Generate key and CSR"}),(0,r.jsx)(t.admonition,{title:"\ud83d\udda5\ufe0f Worker node",type:"info",children:(0,r.jsxs)(t.p,{children:["All commands in this step are executed on the ",(0,r.jsx)(t.strong,{children:"worker node"}),"."]})}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
        export HOST_NAME=worker-1
        export CLUSTER_NAME="${d.M.clusterName.value}"
        export BASE_DOMAIN="${d.M.kubernetesBaseDomain.value}"
        export FULL_HOST_NAME="${d.M.virtualMachineFullName.value}"
        export MACHINE_LOCAL_ADDRESS="${d.M.virtualMachineLocalAddress.value}"
      `}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
        mkdir -p ${d.M.kuberneteKubeletFolderPath.value}/pki
        mkdir -p ${d.M.kubernetesBaseFolderPath.value}/openssl/csr
      `}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
        cat <<EOF > ${u.$.kubeletServer.crtConf}
        [ req ]
        prompt              = no
        default_md          = sha256
        distinguished_name  = dn
        req_extensions      = req_ext

        [ req_ext ]
        subjectAltName = @alt_names

        [ alt_names ]
        DNS.1 = $\{FULL_HOST_NAME}
        IP.1  = $\{MACHINE_LOCAL_ADDRESS}

        [ dn ]
        CN = system:node:$\{FULL_HOST_NAME}
        O  = system:nodes
        EOF
      `}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
        openssl genpkey -algorithm EC -pkeyopt ec_paramgen_curve:prime256v1 \\
          -out ${u.$.kubeletServer.keyPath}
      `}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
        openssl req -new \\
          -key ${u.$.kubeletServer.keyPath} \\
          -out ${u.$.kubeletServer.csrPath} \\
          -config ${u.$.kubeletServer.crtConf}
      `}),(0,r.jsx)("h4",{children:"2. Submit CSR to Kubernetes API"}),(0,r.jsx)(t.admonition,{title:"\ud83d\udda5\ufe0f Worker node",type:"info",children:(0,r.jsxs)(t.p,{children:["Worker node authenticates with the bootstrap token via ",(0,r.jsx)(t.code,{children:"bootstrap-kubelet.conf"}),"."]})}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
        export HOST_NAME=worker-1
        export CSR_NAME="$\{HOST_NAME}-kubelet-server"
        export CSR_CONTENT=$(cat ${u.$.kubeletServer.csrPath} | base64 | tr -d '\\n')
      `}),(0,r.jsx)(l.A,{children:a.A`
        kubectl \\
          --kubeconfig=${d.M.kubernetesBaseFolderPath.value}/bootstrap-kubelet.conf \\
          apply -f - <<EOF
        apiVersion: certificates.k8s.io/v1
        kind: CertificateSigningRequest
        metadata:
          name: $\{CSR_NAME}
        spec:
          request: $\{CSR_CONTENT}
          signerName: kubernetes.io/kubelet-serving
          usages:
          - digital signature
          - server auth
        EOF
      `}),(0,r.jsx)("h4",{children:"3. Approve CSR"}),(0,r.jsx)(t.admonition,{title:"\ud83d\udda5\ufe0f Master node",type:"warning",children:(0,r.jsxs)(t.p,{children:["CSR approval is performed on the ",(0,r.jsx)(t.strong,{children:"master node"}),". Specify the name of the worker node for which the CSR is being approved."]})}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
        export HOST_NAME=worker-1
        export CSR_NAME="$\{HOST_NAME}-kubelet-server"
      `}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
        kubectl \\
          --kubeconfig=${d.M.kubernetesBaseFolderPath.value}/super-admin.conf \\
          certificate approve $\{CSR_NAME}
      `}),(0,r.jsx)("h4",{children:"4. Retrieve signed certificate"}),(0,r.jsx)(t.admonition,{title:"\ud83d\udda5\ufe0f Worker node",type:"info",children:(0,r.jsxs)(t.p,{children:["Certificate is retrieved on the ",(0,r.jsx)(t.strong,{children:"worker node"})," using ",(0,r.jsx)(t.code,{children:"bootstrap-kubelet.conf"}),"."]})}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
        export HOST_NAME=worker-1
        export CSR_NAME="$\{HOST_NAME}-kubelet-server"
      `}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
        kubectl \\
          --kubeconfig=${d.M.kubernetesBaseFolderPath.value}/bootstrap-kubelet.conf \\
          get csr $\{CSR_NAME} \\
          -o jsonpath='{.status.certificate}' | base64 -d > ${u.$.kubeletServer.crtPath}
      `}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
        cat ${u.$.kubeletServer.crtPath} ${u.$.kubeletServer.keyPath} > ${u.$.kubeletNowServer.crtPath}
        ln -sf ${u.$.kubeletNowServer.crtPath} ${u.$.kubeletCurrentServer.crtPath}
      `})]})]}),(0,r.jsxs)(i.A,{value:"kubeadm",label:"Kubeadm",children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["When using kubeadm, worker node authentication happens automatically during ",(0,r.jsx)(t.code,{children:"kubeadm join"}),".\nKubeadm uses the bootstrap token from the configuration to obtain cluster-info, start kubelet, and perform TLS Bootstrap."]}),"\n"]}),(0,r.jsx)("h3",{children:"Generating a token"}),(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"If the token was not created in advance or has expired, generate a new one."}),"\n"]}),(0,r.jsx)(t.admonition,{title:"\ud83d\udda5\ufe0f Master node",type:"warning",children:(0,r.jsxs)(t.p,{children:["This command must be executed on a ",(0,r.jsx)(t.strong,{children:"master node"})," or on a host with a kubeconfig that has permissions to manage bootstrap tokens."]})}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
      kubeadm token create \\
        --kubeconfig=${d.M.kubernetesBaseFolderPath.value}/super-admin.conf \\
        --print-join-command \\
        --ttl 24h
    `}),(0,r.jsx)(t.admonition,{title:"Command output",type:"note",children:(0,r.jsx)(l.A,{language:"bash",children:a.A`
  kubeadm join api.${d.M.clusterName.value}.${d.M.kubernetesBaseDomain.value}:6443 \\
    --token <generated-token> \\
    --discovery-token-ca-cert-hash sha256:<hash>
`})}),(0,r.jsx)("h3",{children:"Kubeadm configuration"}),(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"Use the obtained token in the kubeadm configuration file or pass it via command-line arguments."}),"\n"]}),(0,r.jsxs)(t.admonition,{title:"Note",type:"warning",children:[(0,r.jsx)(t.p,{children:"This section depends on the following documents:"}),(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:"/tech-docs/kubernetes/components/all-setup-dp",children:"Software Config (DP)"})," \u2014 kubeadm configuration for the worker node."]}),"\n"]})]}),(0,r.jsx)("h4",{children:"Using a static config"}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
      kubeadm join \\
        --config=${d.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
    `}),(0,r.jsx)("h4",{children:"Using a token from command line"}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
      kubeadm join \\
        api.${d.M.clusterName.value}.${d.M.kubernetesBaseDomain.value}:6443 \\
        --token <generated-token> \\
        --discovery-token-ca-cert-hash sha256:<hash>
    `})]})]})]})}function k(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(f,{...e})}):f(e)}},89243(e,t,n){n.r(t),n.d(t,{assets:()=>j,contentTitle:()=>x,default:()=>A,frontMatter:()=>g,metadata:()=>s,toc:()=>y});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/center-authority/all-ca","title":"5.2.2.1. Root certificates","description":"Certificate Authority (CA) is a trusted source that issues root certificates used to sign all other certificates within the Kubernetes cluster.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/center-authority/allCAComponent.mdx","sourceDirName":"tech-docs/kubernetes/certificates/center-authority","slug":"/tech-docs/kubernetes/certificates/center-authority/all-ca","permalink":"/en/tech-docs/kubernetes/certificates/center-authority/all-ca","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{"id":"all-ca","title":"5.2.2.1. Root certificates"},"sidebar":"techDocs","previous":{"title":"5.2.2. All certificates","permalink":"/en/tech-docs/kubernetes/certificates/all-certificates"},"next":{"title":"5.2.2.2. \u0421\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442\u044b","permalink":"/en/tech-docs/kubernetes/certificates/components/all-certificates"}}');var r=n(74848),o=n(28453),i=n(28774),c=n(9792),a=n(59804),l=n(94675),d=n(21488),u=n(58576),h=n(12703),p=n(57390),m=n(84146),b=n(44349);function f(e){return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Working directory"}),"\n",(0,r.jsx)(p.A,{language:"bash",children:m.A`
      mkdir -p ${b.M.kubernetesBaseFolderPath.value}/openssl
  `}),"\n",(0,r.jsx)("h4",{children:"Script creation instructions"}),"\n",(0,r.jsx)(p.A,{language:"bash",children:m.A`
  cat <<'EOF' > ${b.M.kubernetesBaseFolderPath.value}/openssl/cert-report.sh
  #!/usr/bin/env bash
  set -euo pipefail

  TMPDIR=\$(mktemp -d)
  trap 'rm -rf "\$TMPDIR"' EXIT

  declare -A CN_TO_CA_NAME
  declare -A PROCESSED_FINGERPRINTS
  CERT_ROWS=()
  CA_ROWS=()

  CERT_HEADER=\$(printf "%-28s %-25s %-15s %-24s %-20s" \\
    "CERTIFICATE" "EXPIRES" "RESIDUAL TIME" "CERTIFICATE AUTHORITY" "EXTERNALLY MANAGED")
  CA_HEADER=\$(printf "%-24s %-25s %-15s %-20s" \\
    "CERTIFICATE AUTHORITY" "EXPIRES" "RESIDUAL TIME" "EXTERNALLY MANAGED")

  CERT_PATH="\${1:-}"

  if [ -n "\$CERT_PATH" ]; then
    FILES=("\$CERT_PATH")
  else
    mapfile -t FILES < <(
      find /etc/kubernetes/ \\
        -type d -name openssl -prune -o \\
        -type f \\( -name "*.crt" -o -name "*.pem" -o -name "*.conf" \\) -print 2>/dev/null
    )
  fi

  extract_cert() {
    local file="\$1"
    local out="\$2"
    if grep -q "client-certificate-data:" "\$file"; then
      awk '/client-certificate-data:/ {print \$2}' "\$file" | base64 -d > "\$out"
    else
      cp "\$file" "\$out"
    fi
  }

  cert_lifetime() {
    local end="\$1"
    local end_ts now_ts days years
    end_ts=\$(date -d "\$end" +%s)
    now_ts=\$(date +%s)
    (( end_ts < now_ts )) && echo "expired" && return
    days=\$(( (end_ts - now_ts) / 86400 ))
    years=\$(( days / 365 ))
    (( years > 0 )) && echo "\${years}y" || echo "\${days}d"
  }

  cert_name() {
    local path="\$1"
    local base
    base=\$(basename "\$path" | sed 's/\\.\\(crt\\|pem\\|conf\\)\$//')
    case "\$path" in
      */etcd/*)         echo "etcd-\$base" ;;
      */front-proxy/*)  echo "front-proxy-\$base" ;;
      *)                echo "\$base" ;;
    esac
  }

  for file in "\${FILES[@]}"; do
    crt="\$TMPDIR/ca.crt"
    extract_cert "\$file" "\$crt" || continue
    openssl x509 -in "\$crt" -noout -text 2>/dev/null | grep -A1 "Key Usage" | grep -q "Certificate Sign" || continue
    cn=\$(openssl x509 -in "\$crt" -noout -subject 2>/dev/null | sed -n 's/.*CN *= *\\([^,\\/]*\\).*/\\1/p')
    [[ -n "\$cn" ]] && CN_TO_CA_NAME["\$cn"]="\$(cert_name "\$file")"
  done

  for file in "\${FILES[@]}"; do
    crt="\$TMPDIR/cert.crt"
    extract_cert "\$file" "\$crt" || continue
    openssl x509 -in "\$crt" -noout >/dev/null 2>&1 || continue

    fp=\$(openssl x509 -in "\$crt" -noout -fingerprint -sha256 | cut -d= -f2)
    [[ -n "\${PROCESSED_FINGERPRINTS[\$fp]+x}" ]] && continue
    PROCESSED_FINGERPRINTS[\$fp]=1

    name=\$(cert_name "\$file")
    end_raw=\$(openssl x509 -in "\$crt" -noout -enddate | cut -d= -f2)
    expires=\$(date -d "\$end_raw" "+%b %d, %Y %H:%M UTC")
    residual=\$(cert_lifetime "\$end_raw")

    if openssl x509 -in "\$crt" -noout -text | grep -A1 "Key Usage" | grep -q "Certificate Sign"; then
      CA_ROWS+=("\$(printf "%-24s %-25s %-15s %-20s" "\$name" "\$expires" "\$residual" "no")")
    else
      issuer_cn=\$(openssl x509 -in "\$crt" -noout -issuer | sed -n 's/.*CN *= *\\([^,\\/]*\\).*/\\1/p')
      ca_name="\${CN_TO_CA_NAME[\$issuer_cn]:-\$issuer_cn}"
      CERT_ROWS+=("\$(printf "%-28s %-25s %-15s %-24s %-20s" "\$name" "\$expires" "\$residual" "\$ca_name" "no")")
    fi
  done

  echo
  echo "\$CERT_HEADER"
  printf "%s\\n" "\${CERT_ROWS[@]}" | sort
  echo
  echo "\$CA_HEADER"
  printf "%s\\n" "\${CA_ROWS[@]}" | sort
  EOF
`}),"\n",(0,r.jsx)("h4",{children:"Setting permissions"}),"\n",(0,r.jsx)(p.A,{language:"bash",children:m.A`
    chmod +x ${b.M.kubernetesBaseFolderPath.value}/openssl/cert-report.sh
  `})]})}function k(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(f,{...e})}):f()}const g={id:"all-ca",title:"5.2.2.1. Root certificates"},x=void 0,j={},y=[...l.toc,...d.toc,...u.toc,...h.toc];function v(e){const t={blockquote:"blockquote",p:"p",strong:"strong",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Certificate Authority (CA)"})," is a trusted source that issues root certificates used to sign all other certificates within the Kubernetes cluster."]}),"\n"]}),"\n",(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["CA certificates play a key role in establishing trust between components, ensuring ",(0,r.jsx)(t.strong,{children:"authentication"}),", ",(0,r.jsx)(t.strong,{children:"encryption"}),", and ",(0,r.jsx)(t.strong,{children:"integrity"})," of communications."]}),"\n"]}),"\n",(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"This section describes the process of obtaining root certificates that are used to sign the remaining certificates in the Kubernetes cluster."}),"\n"]}),"\n",(0,r.jsx)(i.A,{id:"control-plane-ca-files",style:{display:"block",scrollMarginTop:"calc(var(--ifm-navbar-height) + 0.5rem)"}}),"\n",(0,r.jsxs)(n,{id:"certificate-report",children:[(0,r.jsx)("summary",{children:"Prepare the certificate report script"}),(0,r.jsx)(t.p,{children:"In Hard Way mode, prepare the script as root on each control-plane node before creating or downloading the CA certificates."}),(0,r.jsx)(k,{})]}),"\n",(0,r.jsxs)(a.A,{groupId:"phase",children:[(0,r.jsx)(c.A,{value:"init",label:"Init",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Creating root certificates"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsxs)(a.A,{groupId:"CA",children:[(0,r.jsx)(c.A,{value:"Kubernetes CA",label:"Kubernetes CA",children:(0,r.jsxs)(n,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:"Kubernetes CA"}),(0,r.jsx)(l.default,{})]})}),(0,r.jsx)(c.A,{value:"FrontProxy CA",label:"FrontProxy CA",children:(0,r.jsxs)(n,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:"FrontProxy CA"}),(0,r.jsx)(d.default,{})]})}),(0,r.jsx)(c.A,{value:"ETCD CA",label:"ETCD CA",children:(0,r.jsxs)(n,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:"ETCD CA"}),(0,r.jsx)(u.default,{})]})})]})]})}),(0,r.jsx)(c.A,{value:"join",label:"Join",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Downloading existing CAs"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(h.default,{})]})})]})]})}function A(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(v,{...e})}):v(e)}},12703(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/center-authority/downloadCA","title":"downloadCA","description":"","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/center-authority/downloadCA.mdx","sourceDirName":"tech-docs/kubernetes/certificates/center-authority","slug":"/tech-docs/kubernetes/certificates/center-authority/downloadCA","permalink":"/en/tech-docs/kubernetes/certificates/center-authority/downloadCA","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(18640),c=n(80303),a=n(9792),l=n(59804);const d={},u=void 0,h={},p=[...i.toc,...c.toc];function m(e){return(0,r.jsxs)(l.A,{groupId:"install-type",children:[(0,r.jsx)(a.A,{value:"HardWay",children:(0,r.jsx)(i.default,{})}),(0,r.jsx)(a.A,{value:"Kubeadm",children:(0,r.jsx)(c.default,{})})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m()}},80303(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>d,default:()=>m,frontMatter:()=>l,metadata:()=>s,toc:()=>h});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/center-authority/downloadCAKubeadmComponent","title":"downloadCAKubeadmComponent","description":"This section depends on the following sections:","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/center-authority/downloadCAKubeadmComponent.mdx","sourceDirName":"tech-docs/kubernetes/certificates/center-authority","slug":"/tech-docs/kubernetes/certificates/center-authority/downloadCAKubeadmComponent","permalink":"/en/tech-docs/kubernetes/certificates/center-authority/downloadCAKubeadmComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(44349),c=n(57390),a=n(84146);const l={},d=void 0,u={},h=[];function p(e){const t={a:"a",admonition:"admonition",li:"li",p:"p",ul:"ul",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.admonition,{title:"Note",type:"warning",children:[(0,r.jsx)(t.p,{children:"This section depends on the following sections:"}),(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:"/en/tech-docs/kubernetes/components/kubeadm/lifecycleSettings",children:"Kubeadm Configs"}),"."]}),"\n"]})]}),"\n",(0,r.jsx)("h4",{children:"Download the CA certificates and keys"}),"\n",(0,r.jsx)(c.A,{language:"bash",children:a.A`
  kubeadm join phase control-plane-prepare download-certs \\
    --config=${i.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,r.jsx)("h4",{children:"PKI directory permissions"}),"\n",(0,r.jsx)(c.A,{language:"bash",children:a.A`
  chmod 0755 /etc/kubernetes /etc/kubernetes/pki /etc/kubernetes/pki/etcd
`}),"\n",(0,r.jsx)("h4",{children:"Permissions for the downloaded certificates and keys"}),"\n",(0,r.jsx)(c.A,{language:"bash",children:a.A`
  chown 65012:65012 /etc/kubernetes/pki/ca.key
  chmod 0600 /etc/kubernetes/pki/ca.key
  chown 0:65020 /etc/kubernetes/pki/sa.key
  chmod 0640 /etc/kubernetes/pki/sa.key
  chown 0:0 /etc/kubernetes/pki/ca.crt /etc/kubernetes/pki/etcd/ca.crt /etc/kubernetes/pki/front-proxy-ca.crt /etc/kubernetes/pki/sa.pub
  chmod 0644 /etc/kubernetes/pki/ca.crt /etc/kubernetes/pki/etcd/ca.crt /etc/kubernetes/pki/front-proxy-ca.crt /etc/kubernetes/pki/sa.pub
`}),"\n",(0,r.jsx)(t.admonition,{title:"Command output",type:"note",children:(0,r.jsx)(c.A,{language:"bash",children:a.A`
  [preflight] Reading configuration from the cluster...
  [preflight] FYI: You can look at this config file with 'kubectl -n kube-system get cm kubeadm-config -o yaml'
  [download-certs] Downloading the certificates in Secret "kubeadm-certs" in the "kube-system" Namespace
  [download-certs] Saving the certificates to the folder: "/etc/kubernetes/pki"
`})})]})}function m(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(p,{...e})}):p(e)}},18640(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>d,default:()=>m,frontMatter:()=>l,metadata:()=>s,toc:()=>h});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/center-authority/downloadCAOpensslComponent","title":"downloadCAOpensslComponent","description":"This section provides instructions for downloading root certificates from the Kubernetes control plane. The certificates are downloaded in encrypted form from the Secret resource, which allows them to be securely transferred and decrypted on the node for managing the control plane node lifecycle.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/center-authority/downloadCAOpensslComponent.mdx","sourceDirName":"tech-docs/kubernetes/certificates/center-authority","slug":"/tech-docs/kubernetes/certificates/center-authority/downloadCAOpensslComponent","permalink":"/en/tech-docs/kubernetes/certificates/center-authority/downloadCAOpensslComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(57390),c=n(84146),a=n(44349);const l={},d=void 0,u={},h=[];function p(e){const t={admonition:"admonition",code:"code",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(t.admonition,{title:"Note",type:"warning",children:(0,r.jsxs)(t.p,{children:["This section provides instructions for downloading root certificates from the Kubernetes control plane. The certificates are downloaded in encrypted form from the ",(0,r.jsx)(t.code,{children:"Secret"})," resource, which allows them to be securely transferred and decrypted on the node for managing the control plane node lifecycle."]})}),"\n",(0,r.jsx)("h4",{children:"Working directory"}),"\n",(0,r.jsx)(i.A,{language:"bash",children:c.A`
  mkdir -p ${a.M.kubernetesBaseFolderPath.value}/openssl
  mkdir -p ${a.M.kubernetesBaseFolderPath.value}/pki
  mkdir -p ${a.M.kubernetesBaseFolderPath.value}/pki/etcd
`}),"\n",(0,r.jsx)("h4",{children:"PKI directory permissions"}),"\n",(0,r.jsx)(i.A,{language:"bash",children:c.A`
  chmod 0755 /etc/kubernetes /etc/kubernetes/pki /etc/kubernetes/pki/etcd
`}),"\n",(0,r.jsx)("h4",{children:"Environment variables"}),"\n",(0,r.jsx)(t.admonition,{title:"Warning",type:"danger",children:(0,r.jsx)(t.p,{children:"In production environments, it is recommended to create a separate bootstrap token for each node.\nHowever, for demonstration purposes (and within this documentation), we have simplified the process and use a single shared token for all control plane nodes."})}),"\n",(0,r.jsx)(i.A,{language:"bash",children:c.A`
  export CERTIFICATE_UPLOAD_KEY=0c00c2fd5c67c37656c00d78a9d7e1f2eb794ef8e4fc3e2a4b532eb14323cd59
  export KUBE_API_BOOTSTRAP_TOKEN=${a.M.bootstrapToken.value}
  export KUBE_API_SERVER=https://api.my-first-cluster.example.com:6443
`}),"\n",(0,r.jsx)(i.A,{language:"bash",children:c.A`
  cat <<EOF > ${a.M.kubernetesBaseFolderPath.value}/openssl/decrypt.py
  #!/usr/bin/env python3
  import sys, base64
  from cryptography.hazmat.primitives.ciphers.aead import AESGCM

  key = bytes.fromhex(sys.argv[1])
  payload = base64.b64decode(sys.argv[2])

  nonce, ct = payload[:12], payload[12:]
  aesgcm = AESGCM(key)
  plain = aesgcm.decrypt(nonce, ct, None)
  sys.stdout.buffer.write(plain)
  EOF

`}),"\n",(0,r.jsx)(i.A,{language:"bash",children:c.A`
  cat <<'EOF' > ${a.M.kubernetesBaseFolderPath.value}/openssl/download-certs.sh
  #!/bin/bash
  set -euo pipefail

  CERT_PATH="${a.M.kubernetesBaseFolderPath.value}/pki"
  KEY="\${CERTIFICATE_UPLOAD_KEY:-}"
  PY_SCRIPT="\$(dirname "\$0")/decrypt.py"
  KUBE_API_SERVER="\${KUBE_API_SERVER:-https://127.0.0.1:6443}"
  TOKEN="\${KUBE_API_BOOTSTRAP_TOKEN:?KUBE_API_BOOTSTRAP_TOKEN is required}"

  declare -A files=(
    ["ca.crt"]="\$CERT_PATH/ca.crt"
    ["ca.key"]="\$CERT_PATH/ca.key"
    ["etcd-ca.crt"]="\$CERT_PATH/etcd/ca.crt"
    ["etcd-ca.key"]="\$CERT_PATH/etcd/ca.key"
    ["front-proxy-ca.crt"]="\$CERT_PATH/front-proxy-ca.crt"
    ["front-proxy-ca.key"]="\$CERT_PATH/front-proxy-ca.key"
    ["sa.key"]="\$CERT_PATH/sa.key"
    ["sa.pub"]="\$CERT_PATH/sa.pub"
  )

  mkdir -p "\$CERT_PATH"
  echo "[INFO] Using certificate key: \$KEY"
  echo "[WARN] TLS verification is DISABLED (insecure mode)"
  echo "[INFO] Fetching Secret kubeadm-certs from API..."

  RESPONSE=\$(curl -sSL -k \\
    -H "Authorization: Bearer \$TOKEN" \\
    "\$KUBE_API_SERVER/api/v1/namespaces/kube-system/secrets/kubeadm-certs")

  echo "\$RESPONSE" | jq -r '.data | to_entries[] | @base64' | while read -r item; do
    name=\$(echo "\$item" | base64 -d | jq -r '.key')
    b64=\$(echo "\$item" | base64 -d | jq -r '.value' | tr -d '\\n')

    out_path="\${files[\$name]:-}"
    if [[ -z "\$out_path" ]]; then
      echo "[WARN] Unknown certificate: \$name — skipping"
      continue
    fi

    mkdir -p "\$(dirname "\$out_path")"
    echo "[INFO] Decrypting \$name → \$out_path"
    python3 "\$PY_SCRIPT" "\$KEY" "\$b64" > "\$out_path"
  done

  echo "[INFO] Certificates unpacked."
  EOF

`}),"\n",(0,r.jsx)("h4",{children:"Setting permissions"}),"\n",(0,r.jsx)(i.A,{language:"yaml",children:c.A`
  chmod +x ${a.M.kubernetesBaseFolderPath.value}/openssl/download-certs.sh
`}),"\n",(0,r.jsx)("h4",{children:"Running the script"}),"\n",(0,r.jsx)(i.A,{language:"yaml",children:c.A`
  ${a.M.kubernetesBaseFolderPath.value}/openssl/download-certs.sh
`}),"\n",(0,r.jsx)("h4",{children:"Permissions for the downloaded certificates and keys"}),"\n",(0,r.jsx)(i.A,{language:"bash",children:c.A`
  chown 65012:65012 /etc/kubernetes/pki/ca.key
  chmod 0600 /etc/kubernetes/pki/ca.key
  chown 0:65020 /etc/kubernetes/pki/sa.key
  chmod 0640 /etc/kubernetes/pki/sa.key
  chown 0:0 /etc/kubernetes/pki/ca.crt /etc/kubernetes/pki/etcd/ca.crt /etc/kubernetes/pki/front-proxy-ca.crt /etc/kubernetes/pki/sa.pub
  chmod 0644 /etc/kubernetes/pki/ca.crt /etc/kubernetes/pki/etcd/ca.crt /etc/kubernetes/pki/front-proxy-ca.crt /etc/kubernetes/pki/sa.pub
`}),"\n",(0,r.jsx)(t.admonition,{title:"Command output",type:"note",children:(0,r.jsx)(i.A,{language:"yaml",children:c.A`
  [INFO] Using certificate key: 0c00c2fd5c67c37656c00d78a9d7e1f2eb794ef8e4fc3e2a4b532eb14323cd59
  [WARN] TLS verification is DISABLED (insecure mode)
  [INFO] Fetching Secret kubeadm-certs from API...
  [INFO] Decrypting ca.crt → /etc/kubernetes/pki/ca.crt
  [INFO] Decrypting ca.key → /etc/kubernetes/pki/ca.key
  [INFO] Decrypting etcd-ca.crt → /etc/kubernetes/pki/etcd/ca.crt
  [INFO] Decrypting etcd-ca.key → /etc/kubernetes/pki/etcd/ca.key
  [INFO] Decrypting front-proxy-ca.crt → /etc/kubernetes/pki/front-proxy-ca.crt
  [INFO] Decrypting front-proxy-ca.key → /etc/kubernetes/pki/front-proxy-ca.key
  [INFO] Decrypting sa.key → /etc/kubernetes/pki/sa.key
  [INFO] Decrypting sa.pub → /etc/kubernetes/pki/sa.pub
  [INFO] Certificates unpacked.
`})})]})}function m(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(p,{...e})}):p(e)}},86498(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/center-authority/frontProxyCA/kubeadm","title":"kubeadm","description":"Certificate generation","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/center-authority/frontProxyCA/kubeadm.mdx","sourceDirName":"tech-docs/kubernetes/certificates/center-authority/frontProxyCA","slug":"/tech-docs/kubernetes/certificates/center-authority/frontProxyCA/kubeadm","permalink":"/en/tech-docs/kubernetes/certificates/center-authority/frontProxyCA/kubeadm","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){const t={admonition:"admonition",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Certificate generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  kubeadm init phase certs front-proxy-ca \\
    --config=${c.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,r.jsx)("h4",{children:"Key and Certificate Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 0:0 ${i.$.frontProxyCA.keyPath}
  chmod 0600 ${i.$.frontProxyCA.keyPath}
  chown 0:0 ${i.$.frontProxyCA.crtPath}
  chmod 0644 ${i.$.frontProxyCA.crtPath}
`}),"\n",(0,r.jsxs)(t.admonition,{type:"note",children:[(0,r.jsx)(t.p,{children:"After executing the commands, we get the following output."}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
  #### Create Front Proxy CA
  [certs] Generating "front-proxy-ca" certificate and key
`})]})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},21488(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/center-authority/frontProxyCA/main","title":"main","description":"Purpose: CA for the API aggregation mechanism (extension API servers). Signs the front-proxy-client certificate, which kube-apiserver uses when proxying requests to extended API servers (e.g., metrics-server, custom API servers).","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/center-authority/frontProxyCA/main.mdx","sourceDirName":"tech-docs/kubernetes/certificates/center-authority/frontProxyCA","slug":"/tech-docs/kubernetes/certificates/center-authority/frontProxyCA/main","permalink":"/en/tech-docs/kubernetes/certificates/center-authority/frontProxyCA/main","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(9792),c=n(59804),a=n(77707),l=n(86498);const d={},u=void 0,h={},p=[...a.toc,...l.toc];function m(e){const t={admonition:"admonition",blockquote:"blockquote",code:"code",p:"p",strong:"strong",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Purpose:"})," CA for the API aggregation mechanism (extension API servers). Signs the ",(0,r.jsx)(t.code,{children:"front-proxy-client"})," certificate, which kube-apiserver uses when proxying requests to extended API servers (e.g., metrics-server, custom API servers)."]}),"\n"]}),"\n",(0,r.jsx)(t.admonition,{title:"Note",type:"warning",children:(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Note:"})," this block describes only the process of creating ",(0,r.jsx)(t.code,{children:"Front Proxy CA"})," root certificates."]})}),"\n",(0,r.jsxs)(c.A,{groupId:"install-type",children:[(0,r.jsx)(i.A,{value:"HardWay",children:(0,r.jsx)(a.default,{})}),(0,r.jsx)(i.A,{value:"Kubeadm",children:(0,r.jsx)(l.default,{})})]})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},77707(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/center-authority/frontProxyCA/openssl","title":"openssl","description":"Working directory","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/center-authority/frontProxyCA/openssl.mdx","sourceDirName":"tech-docs/kubernetes/certificates/center-authority/frontProxyCA","slug":"/tech-docs/kubernetes/certificates/center-authority/frontProxyCA/openssl","permalink":"/en/tech-docs/kubernetes/certificates/center-authority/frontProxyCA/openssl","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){const t={a:"a",admonition:"admonition",li:"li",p:"p",ul:"ul",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Working directory"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
      mkdir -p ${c.M.kubernetesBaseFolderPath.value}/openssl
      mkdir -p ${c.M.kubernetesBaseFolderPath.value}/pki
  `}),"\n",(0,r.jsx)("h4",{children:"Configuration"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
    cat <<EOF > ${i.$.frontProxyCA.crtConf}
    [req]
    distinguished_name = req_distinguished_name
    x509_extensions    = v3_ca
    prompt             = no

    [req_distinguished_name]
    CN = ${i.$.frontProxyCA.cname}

    [v3_ca]
    keyUsage = critical, keyCertSign, keyEncipherment, digitalSignature
    basicConstraints = critical,CA:TRUE
    subjectAltName = DNS:${i.$.frontProxyCA.cname}
    EOF
  `}),"\n",(0,r.jsx)("h4",{children:"Private key generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl genrsa \\
    -out ${i.$.frontProxyCA.keyPath} ${i.$.frontProxyCA.keySize}
  `}),"\n",(0,r.jsx)("h4",{children:"Private Key Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 0:0 ${i.$.frontProxyCA.keyPath}
  chmod 0600 ${i.$.frontProxyCA.keyPath}
`}),"\n",(0,r.jsx)("h4",{children:"Public key generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl req \\
    -x509 \\
    -new \\
    -nodes \\
    -key ${i.$.frontProxyCA.keyPath} \\
    -sha256 \\
    -days 3650 \\
    -out ${i.$.frontProxyCA.crtPath} \\
    -config ${i.$.frontProxyCA.crtConf}
  `}),"\n",(0,r.jsx)("h4",{children:"Certificate Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 0:0 ${i.$.frontProxyCA.crtPath}
  chmod 0644 ${i.$.frontProxyCA.crtPath}
`}),"\n",(0,r.jsxs)(n,{className:"custom-blue-block",children:[(0,r.jsx)("summary",{children:"Certificate readiness verification"}),(0,r.jsxs)(t.admonition,{title:"Note",type:"warning",children:[(0,r.jsx)(t.p,{children:"This section depends on the following sections:"}),(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:"/en/tech-docs/kubernetes/certificates/examination/examinationOpensslComponent",children:"SSL Certificate Check"}),"."]}),"\n"]})]}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
    ${c.M.kubernetesBaseFolderPath.value}/openssl/cert-report.sh ${i.$.frontProxyCA.crtPath}
  `}),(0,r.jsx)(t.admonition,{title:"Command output",type:"note",children:(0,r.jsx)(a.A,{language:"bash",children:l.A`
  CERTIFICATE AUTHORITY   EXPIRES                  RESIDUAL TIME   EXTERNALLY MANAGED
  front-proxy-ca          Oct 20, 2034 22:04 UTC   9y              no
`})})]})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},27144(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/center-authority/kubernetesCA/kubeadm","title":"kubeadm","description":"Certificate generation","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/center-authority/kubernetesCA/kubeadm.mdx","sourceDirName":"tech-docs/kubernetes/certificates/center-authority/kubernetesCA","slug":"/tech-docs/kubernetes/certificates/center-authority/kubernetesCA/kubeadm","permalink":"/en/tech-docs/kubernetes/certificates/center-authority/kubernetesCA/kubeadm","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){const t={admonition:"admonition",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Certificate generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  kubeadm init phase certs ca \\
    --config=${c.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
  `}),"\n",(0,r.jsx)("h4",{children:"Key and Certificate Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chmod 0755 ${c.M.kubernetesBaseFolderPath.value}/pki
  chown 65012:65012 ${i.$.kubernetesCA.keyPath}
  chmod 0600 ${i.$.kubernetesCA.keyPath}
  chown 0:0 ${i.$.kubernetesCA.crtPath}
  chmod 0644 ${i.$.kubernetesCA.crtPath}
`}),"\n",(0,r.jsxs)(t.admonition,{type:"note",children:[(0,r.jsx)(t.p,{children:"After executing the commands, we get the following output."}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
  #### Create Kubernetes CA
  [certs] Generating "ca" certificate and key
  `})]})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},94675(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/center-authority/kubernetesCA/main","title":"main","description":"Purpose: Kubernetes root Certificate Authority (CA). Signs the server and client certificates for kube-apiserver, kubelet, kube-controller-manager, and kube-scheduler. All cluster components trust this CA for TLS connection verification.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/center-authority/kubernetesCA/main.mdx","sourceDirName":"tech-docs/kubernetes/certificates/center-authority/kubernetesCA","slug":"/tech-docs/kubernetes/certificates/center-authority/kubernetesCA/main","permalink":"/en/tech-docs/kubernetes/certificates/center-authority/kubernetesCA/main","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(9792),c=n(59804),a=n(98841),l=n(27144);const d={},u=void 0,h={},p=[...a.toc,...l.toc];function m(e){const t={admonition:"admonition",blockquote:"blockquote",code:"code",p:"p",strong:"strong",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Purpose:"})," Kubernetes root Certificate Authority (CA). Signs the server and client certificates for kube-apiserver, kubelet, kube-controller-manager, and kube-scheduler. All cluster components trust this CA for TLS connection verification."]}),"\n"]}),"\n",(0,r.jsx)(t.admonition,{title:"Note",type:"warning",children:(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Note:"})," this block describes only the process of creating ",(0,r.jsx)(t.code,{children:"Kubernetes CA"})," root certificates."]})}),"\n",(0,r.jsxs)(c.A,{groupId:"install-type",children:[(0,r.jsx)(i.A,{value:"HardWay",children:(0,r.jsx)(a.default,{})}),(0,r.jsx)(i.A,{value:"Kubeadm",children:(0,r.jsx)(l.default,{})})]})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},98841(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/center-authority/kubernetesCA/openssl","title":"openssl","description":"Working directory","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/center-authority/kubernetesCA/openssl.mdx","sourceDirName":"tech-docs/kubernetes/certificates/center-authority/kubernetesCA","slug":"/tech-docs/kubernetes/certificates/center-authority/kubernetesCA/openssl","permalink":"/en/tech-docs/kubernetes/certificates/center-authority/kubernetesCA/openssl","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){const t={a:"a",admonition:"admonition",li:"li",p:"p",ul:"ul",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Working directory"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  mkdir -p ${c.M.kubernetesBaseFolderPath.value}/openssl
  mkdir -p ${c.M.kubernetesBaseFolderPath.value}/pki
`}),"\n",(0,r.jsx)("h4",{children:"PKI directory permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chmod 0755 /etc/kubernetes /etc/kubernetes/pki
`}),"\n",(0,r.jsx)("h4",{children:"Configuration"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  cat <<EOF > ${i.$.kubernetesCA.crtConf}
  [req]
  distinguished_name = req_distinguished_name
  x509_extensions    = v3_ca
  prompt             = no

  [req_distinguished_name]
  CN = ${i.$.kubernetesCA.cname}

  [v3_ca]
  keyUsage = critical, keyCertSign, keyEncipherment, digitalSignature
  basicConstraints = critical,CA:TRUE
  subjectAltName = DNS:${i.$.kubernetesCA.cname}
  EOF
`}),"\n",(0,r.jsx)("h4",{children:"Private key generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl genrsa \\
    -out ${i.$.kubernetesCA.keyPath} ${i.$.kubernetesCA.keySize}
`}),"\n",(0,r.jsx)("h4",{children:"Private Key Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 65012:65012 ${i.$.kubernetesCA.keyPath}
  chmod 0600 ${i.$.kubernetesCA.keyPath}
`}),"\n",(0,r.jsx)("h4",{children:"Public key generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl req \\
    -x509 \\
    -new \\
    -nodes \\
    -key ${i.$.kubernetesCA.keyPath} \\
    -sha256 \\
    -days 3650 \\
    -out ${i.$.kubernetesCA.crtPath} \\
    -config ${i.$.kubernetesCA.crtConf}
`}),"\n",(0,r.jsx)("h4",{children:"Certificate Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 0:0 ${i.$.kubernetesCA.crtPath}
  chmod 0644 ${i.$.kubernetesCA.crtPath}
`}),"\n",(0,r.jsxs)(n,{className:"custom-blue-block",children:[(0,r.jsx)("summary",{children:"Certificate readiness verification"}),(0,r.jsxs)(t.admonition,{title:"Note",type:"warning",children:[(0,r.jsx)(t.p,{children:"This section depends on the following sections:"}),(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:"/en/tech-docs/kubernetes/certificates/examination/examinationOpensslComponent",children:"SSL Certificate Check"}),"."]}),"\n"]})]}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
    ${c.M.kubernetesBaseFolderPath.value}/openssl/cert-report.sh ${i.$.kubernetesCA.crtPath}
  `}),(0,r.jsx)(t.admonition,{title:"Command output",type:"note",children:(0,r.jsx)(a.A,{language:"bash",children:l.A`
  CERTIFICATE AUTHORITY   EXPIRES                  RESIDUAL TIME   EXTERNALLY MANAGED
  ca                      Oct 20, 2034 22:04 UTC   9y              no
`})})]})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},53474(e,t,n){n.d(t,{Ay:()=>l});var s=n(74848),r=n(28453),o=n(44349),i=n(57390),c=n(84146);function a(e){const t={admonition:"admonition",p:"p",...(0,r.R)(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(t.admonition,{title:"Warning",type:"danger",children:(0,s.jsx)(t.p,{children:"Please note: during the Join phase, you cannot choose which certificates to generate \u2014 kubeadm creates them all at once, in full."})}),"\n",(0,s.jsx)("h4",{children:"Certificate generation"}),"\n",(0,s.jsx)(i.A,{language:"bash",children:c.A`
  kubeadm join phase control-plane-prepare certs \\
    --config=${o.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,s.jsx)("h4",{children:"Certificate and key permissions"}),"\n",(0,s.jsx)(i.A,{language:"bash",children:c.A`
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
`}),"\n",(0,s.jsx)(t.admonition,{type:"note",children:(0,s.jsx)(i.A,{language:"bash",children:c.A`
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
`})})]})}function l(e={}){const{wrapper:t}={...(0,r.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(a,{...e})}):a(e)}n.d(t,["RM",0,[]])},8174(e,t,n){n.d(t,{Ay:()=>l});var s=n(74848),r=n(28453),o=n(44349),i=n(57390),c=n(84146);function a(e){const t={admonition:"admonition",p:"p",...(0,r.R)(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(t.admonition,{title:"Warning",type:"danger",children:(0,s.jsx)(t.p,{children:"Please note: during the Join phase, you cannot choose which kubeconfigs to generate \u2014 kubeadm creates them all at once, in full."})}),"\n",(0,s.jsx)("h4",{children:"Kubeconfig generation"}),"\n",(0,s.jsx)(i.A,{language:"bash",children:c.A`
  kubeadm join phase control-plane-prepare kubeconfig \\
    --config=${o.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,s.jsx)("h4",{children:"Component kubeconfig permissions"}),"\n",(0,s.jsx)(i.A,{language:"bash",children:c.A`
  chown 65012:65012 /etc/kubernetes/controller-manager.conf
  chown 65013:65013 /etc/kubernetes/scheduler.conf
  chmod 0600 /etc/kubernetes/controller-manager.conf /etc/kubernetes/scheduler.conf
`}),"\n",(0,s.jsx)(t.admonition,{type:"note",children:(0,s.jsx)(i.A,{language:"bash",children:c.A`
  [preflight] Reading configuration from the cluster...
  [preflight] FYI: You can look at this config file with 'kubectl -n kube-system get cm kubeadm-config -o yaml'
  [kubeconfig] Generating kubeconfig files
  [kubeconfig] Using kubeconfig folder "/etc/kubernetes"
  [kubeconfig] Writing "admin.conf" kubeconfig file
  [kubeconfig] Writing "controller-manager.conf" kubeconfig file
  [kubeconfig] Writing "scheduler.conf" kubeconfig file
`})})]})}function l(e={}){const{wrapper:t}={...(0,r.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(a,{...e})}):a(e)}n.d(t,["RM",0,[]])},96728(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>d,default:()=>m,frontMatter:()=>l,metadata:()=>s,toc:()=>h});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/admin/adminClient/kubeadm","title":"kubeadm","description":"Certificate generation","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/admin/adminClient/kubeadm.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/admin/adminClient","slug":"/tech-docs/kubernetes/certificates/components/admin/adminClient/kubeadm","permalink":"/en/tech-docs/kubernetes/certificates/components/admin/adminClient/kubeadm","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(44349),c=n(57390),a=n(84146);const l={},d=void 0,u={},h=[];function p(e){const t={admonition:"admonition",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Certificate generation"}),"\n",(0,r.jsx)(c.A,{language:"bash",children:a.A`
  kubeadm init phase kubeconfig admin \\
    --config=${i.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
  `}),"\n",(0,r.jsxs)(t.admonition,{type:"note",children:[(0,r.jsx)(t.p,{children:"After executing the commands, we get the following output."}),(0,r.jsx)(c.A,{language:"bash",children:a.A`
  #### Certificate generation
  [kubeconfig] Writing "admin.conf" kubeconfig file
  `})]})]})}function m(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(p,{...e})}):p(e)}},42081(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/admin/adminClient/kubeconfig","title":"kubeconfig","description":"Kubeconfig setup for admin","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/admin/adminClient/kubeconfig.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/admin/adminClient","slug":"/tech-docs/kubernetes/certificates/components/admin/adminClient/kubeconfig","permalink":"/en/tech-docs/kubernetes/certificates/components/admin/adminClient/kubeconfig","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[{value:"Kubeconfig setup for <code>admin</code>",id:"kubeconfig-setup-for-admin",level:4}];function m(e){const t={code:"code",h4:"h4",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.h4,{id:"kubeconfig-setup-for-admin",children:["Kubeconfig setup for ",(0,r.jsx)(t.code,{children:"admin"})]}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  kubectl config set-cluster kubernetes \\
    --certificate-authority=${i.$.kubernetesCA.crtPath} \\
    --embed-certs=true \\
    --server=https://127.0.0.1:6443 \\
    --kubeconfig=${c.M.kubernetesBaseFolderPath.value}/admin.conf

  kubectl config set-credentials system:node:$\{HOST_NAME} \\
    --client-certificate=${i.$.kubernetesAdminClient.crtPath} \\
    --client-key=${i.$.kubernetesAdminClient.keyPath} \\
    --embed-certs=true \\
    --kubeconfig=${c.M.kubernetesBaseFolderPath.value}/admin.conf

  kubectl config set-context default \\
    --cluster=kubernetes \\
    --user=system:node:$\{HOST_NAME} \\
    --kubeconfig=${c.M.kubernetesBaseFolderPath.value}/admin.conf

  kubectl config use-context default \\
    --kubeconfig=${c.M.kubernetesBaseFolderPath.value}/admin.conf
`})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},51692(e,t,n){n.r(t),n.d(t,{assets:()=>b,contentTitle:()=>m,default:()=>g,frontMatter:()=>p,metadata:()=>s,toc:()=>f});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/admin/adminClient/main","title":"main","description":"","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/admin/adminClient/main.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/admin/adminClient","slug":"/tech-docs/kubernetes/certificates/components/admin/adminClient/main","permalink":"/en/tech-docs/kubernetes/certificates/components/admin/adminClient/main","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(9792),c=n(59804),a=n(9754),l=n(96728),d=n(42081),u=n(21186),h=n(65742);const p={},m=void 0,b={},f=[...a.toc,...d.toc,...l.toc];function k(e){return(0,r.jsxs)(c.A,{groupId:"install-type",children:[(0,r.jsxs)(i.A,{value:"HardWay",children:[(0,r.jsx)(a.default,{}),(0,r.jsx)(d.default,{}),(0,r.jsx)(u.A,{method:"openssl",certPath:h.$.kubernetesAdminClient.crtPath,certDisplayName:"admin.conf",caDisplayName:"kubernetes"})]}),(0,r.jsxs)(i.A,{value:"Kubeadm",children:[(0,r.jsx)(l.default,{}),(0,r.jsx)(u.A,{method:"kubeadm",certDisplayName:"admin.conf",caDisplayName:"kubernetes"})]})]})}function g(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(k,{...e})}):k()}},9754(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/admin/adminClient/openssl","title":"openssl","description":"Working directory","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/admin/adminClient/openssl.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/admin/adminClient","slug":"/tech-docs/kubernetes/certificates/components/admin/adminClient/openssl","permalink":"/en/tech-docs/kubernetes/certificates/components/admin/adminClient/openssl","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Working directory"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  mkdir -p ${c.M.kubernetesBaseFolderPath.value}/pki
  mkdir -p ${c.M.kubernetesBaseFolderPath.value}/openssl/csr
  mkdir -p ${c.M.kubernetesBaseFolderPath.value}/kubeconfig
`}),"\n",(0,r.jsx)("h4",{children:"Configuration"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  cat <<EOF > ${i.$.kubernetesAdminClient.crtConf}
  [ req ]
  default_bits        = ${i.$.kubernetesAdminClient.keySize}
  prompt              = no
  default_md          = sha256
  distinguished_name  = dn

  [ dn ]
  CN = ${i.$.kubernetesAdminClient.cname}
  O  = kubeadm:cluster-admins

  [ v3_ext ]
  authorityKeyIdentifier=keyid,issuer:always
  basicConstraints=critical,CA:FALSE
  keyUsage=critical,digitalSignature,keyEncipherment
  extendedKeyUsage=clientAuth
  EOF
`}),"\n",(0,r.jsx)("h4",{children:"Private keys"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl genrsa \\
    -out ${i.$.kubernetesAdminClient.keyPath} ${i.$.kubernetesAdminClient.keySize}
`}),"\n",(0,r.jsx)("h4",{children:"CSR generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl req \\
    -new \\
    -key    ${i.$.kubernetesAdminClient.keyPath} \\
    -out    ${i.$.kubernetesAdminClient.csrPath} \\
    -config ${i.$.kubernetesAdminClient.crtConf}
`}),"\n",(0,r.jsx)("h4",{children:"CSR signing"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl x509 \\
    -req \\
    -days 365 \\
    -sha256 \\
    -CA ${i.$.kubernetesCA.crtPath} \\
    -CAkey ${i.$.kubernetesCA.keyPath} \\
    -CAcreateserial \\
    -in ${i.$.kubernetesAdminClient.csrPath} \\
    -out ${i.$.kubernetesAdminClient.crtPath} \\
    -extensions v3_ext \\
    -extfile ${i.$.kubernetesAdminClient.crtConf}
`})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m()}},65414(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>d,default:()=>m,frontMatter:()=>l,metadata:()=>s,toc:()=>h});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/admin/superAdminClient/kubeadm","title":"kubeadm","description":"Certificate generation","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/admin/superAdminClient/kubeadm.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/admin/superAdminClient","slug":"/tech-docs/kubernetes/certificates/components/admin/superAdminClient/kubeadm","permalink":"/en/tech-docs/kubernetes/certificates/components/admin/superAdminClient/kubeadm","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(44349),c=n(57390),a=n(84146);const l={},d=void 0,u={},h=[];function p(e){const t={admonition:"admonition",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Certificate generation"}),"\n",(0,r.jsx)(c.A,{language:"bash",children:a.A`
  kubeadm init phase kubeconfig super-admin \\
    --config=${i.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,r.jsxs)(t.admonition,{type:"note",children:[(0,r.jsx)(t.p,{children:"After executing the commands, we get the following output."}),(0,r.jsx)(c.A,{language:"bash",children:a.A`
  #### Certificate generation
  [kubeconfig] Writing "super-admin.conf" kubeconfig file
`})]})]})}function m(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(p,{...e})}):p(e)}},29163(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/admin/superAdminClient/kubeconfig","title":"kubeconfig","description":"Kubeconfig setup for super-admin","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/admin/superAdminClient/kubeconfig.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/admin/superAdminClient","slug":"/tech-docs/kubernetes/certificates/components/admin/superAdminClient/kubeconfig","permalink":"/en/tech-docs/kubernetes/certificates/components/admin/superAdminClient/kubeconfig","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[{value:"Kubeconfig setup for <code>super-admin</code>",id:"kubeconfig-setup-for-super-admin",level:4}];function m(e){const t={code:"code",h4:"h4",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.h4,{id:"kubeconfig-setup-for-super-admin",children:["Kubeconfig setup for ",(0,r.jsx)(t.code,{children:"super-admin"})]}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  kubectl config set-cluster kubernetes \\
    --certificate-authority=${i.$.kubernetesCA.crtPath} \\
    --embed-certs=true \\
    --server=https://127.0.0.1:6443 \\
    --kubeconfig=${c.M.kubernetesBaseFolderPath.value}/super-admin.conf

  kubectl config set-credentials system:node:$\{HOST_NAME} \\
    --client-certificate=${i.$.kubernetesSuperAdminClient.crtPath} \\
    --client-key=${i.$.kubernetesSuperAdminClient.keyPath} \\
    --embed-certs=true \\
    --kubeconfig=${c.M.kubernetesBaseFolderPath.value}/super-admin.conf

  kubectl config set-context default \\
    --cluster=kubernetes \\
    --user=system:node:$\{HOST_NAME} \\
    --kubeconfig=${c.M.kubernetesBaseFolderPath.value}/super-admin.conf

  kubectl config use-context default \\
    --kubeconfig=${c.M.kubernetesBaseFolderPath.value}/super-admin.conf
`})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},16260(e,t,n){n.r(t),n.d(t,{assets:()=>b,contentTitle:()=>m,default:()=>g,frontMatter:()=>p,metadata:()=>s,toc:()=>f});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/admin/superAdminClient/main","title":"main","description":"","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/admin/superAdminClient/main.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/admin/superAdminClient","slug":"/tech-docs/kubernetes/certificates/components/admin/superAdminClient/main","permalink":"/en/tech-docs/kubernetes/certificates/components/admin/superAdminClient/main","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(9792),c=n(59804),a=n(22541),l=n(65414),d=n(29163),u=n(21186),h=n(65742);const p={},m=void 0,b={},f=[...a.toc,...d.toc,...l.toc];function k(e){return(0,r.jsxs)(c.A,{groupId:"install-type",children:[(0,r.jsxs)(i.A,{value:"HardWay",children:[(0,r.jsx)(a.default,{}),(0,r.jsx)(d.default,{}),(0,r.jsx)(u.A,{method:"openssl",certPath:h.$.kubernetesSuperAdminClient.crtPath,certDisplayName:"super-admin.conf",caDisplayName:"kubernetes"})]}),(0,r.jsxs)(i.A,{value:"Kubeadm",children:[(0,r.jsx)(l.default,{}),(0,r.jsx)(u.A,{method:"kubeadm",certDisplayName:"super-admin.conf",caDisplayName:"kubernetes"})]})]})}function g(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(k,{...e})}):k()}},22541(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/admin/superAdminClient/openssl","title":"openssl","description":"Working directory","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/admin/superAdminClient/openssl.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/admin/superAdminClient","slug":"/tech-docs/kubernetes/certificates/components/admin/superAdminClient/openssl","permalink":"/en/tech-docs/kubernetes/certificates/components/admin/superAdminClient/openssl","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Working directory"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
    mkdir -p ${c.M.kubernetesBaseFolderPath.value}/pki
    mkdir -p ${c.M.kubernetesBaseFolderPath.value}/openssl/csr
    mkdir -p ${c.M.kubernetesBaseFolderPath.value}/kubeconfig
  `}),"\n",(0,r.jsx)("h4",{children:"Configuration"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  cat <<EOF > ${i.$.kubernetesSuperAdminClient.crtConf}
  [ req ]
  default_bits        = ${i.$.kubernetesSuperAdminClient.keySize}
  prompt              = no
  default_md          = sha256
  distinguished_name  = dn

  [ dn ]
  CN = ${i.$.kubernetesSuperAdminClient.cname}
  O  = system:masters

  [ v3_ext ]
  authorityKeyIdentifier=keyid,issuer:always
  basicConstraints=critical,CA:FALSE
  keyUsage=critical,digitalSignature,keyEncipherment
  extendedKeyUsage=clientAuth
  EOF
`}),"\n",(0,r.jsx)("h4",{children:"Private key generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl genrsa \\
    -out ${i.$.kubernetesSuperAdminClient.keyPath} ${i.$.kubernetesSuperAdminClient.keySize}
`}),"\n",(0,r.jsx)("h4",{children:"CSR generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl req \\
    -new \\
    -key    ${i.$.kubernetesSuperAdminClient.keyPath} \\
    -out    ${i.$.kubernetesSuperAdminClient.csrPath} \\
    -config ${i.$.kubernetesSuperAdminClient.crtConf}
`}),"\n",(0,r.jsx)("h4",{children:"CSR signing"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl x509 \\
    -req \\
    -days 365 \\
    -sha256 \\
    -CA ${i.$.kubernetesCA.crtPath} \\
    -CAkey ${i.$.kubernetesCA.keyPath} \\
    -CAcreateserial \\
    -in ${i.$.kubernetesSuperAdminClient.csrPath} \\
    -out ${i.$.kubernetesSuperAdminClient.crtPath} \\
    -extensions v3_ext \\
    -extfile ${i.$.kubernetesSuperAdminClient.crtConf}
`})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m()}},26176(e,t,n){n.r(t),n.d(t,{assets:()=>v,contentTitle:()=>y,default:()=>P,frontMatter:()=>j,metadata:()=>s,toc:()=>A});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/allCertificatesAppsInitComponent","title":"allCertificatesAppsInitComponent","description":"Kubelet server","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/allCertificatesAppsInitComponent.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components","slug":"/tech-docs/kubernetes/certificates/components/allCertificatesAppsInitComponent","permalink":"/en/tech-docs/kubernetes/certificates/components/allCertificatesAppsInitComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(34641),c=n(98829),a=n(41355),l=n(93750),d=n(21824),u=n(25069),h=n(28250),p=n(51511),m=n(40134),b=n(81990),f=n(32689),k=n(69608),g=n(9792),x=n(59804);const j={},y=void 0,v={},A=[...i.toc,...c.toc,...a.toc,...d.toc,...l.toc,...u.toc,...h.toc,...p.toc,...m.toc];function C(e){const{Details:t}={...(0,o.R)(),...e.components};return t||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(x.A,{groupId:"Certs-APPS",className:"application-certificate-tabs",children:[(0,r.jsx)(g.A,{value:"Kubelet Server",children:(0,r.jsxs)(t,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:"Kubelet server"})})}),(0,r.jsx)(i.default,{})]})}),(0,r.jsx)(g.A,{value:"API -> Etcd",children:(0,r.jsxs)(t,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:"K8S-API client > Etcd server"})})}),(0,r.jsx)(c.default,{})]})}),(0,r.jsx)(g.A,{value:"API -> Kubelet",children:(0,r.jsxs)(t,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:"K8S-API client > Kubelet server"})})}),(0,r.jsx)(a.default,{})]})}),(0,r.jsx)(g.A,{value:"API Server",children:(0,r.jsxs)(t,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:"K8S-API server"})})}),(0,r.jsx)(d.default,{})]})}),(0,r.jsx)(g.A,{value:"Proxy -> API",children:(0,r.jsxs)(t,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:"FrontProxy client > K8S-API"})})}),(0,r.jsx)(l.default,{})]})}),(0,r.jsx)(g.A,{value:"Etcd Client",children:(0,r.jsxs)(t,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:"Etcd client > Etcd"})})}),(0,r.jsx)(u.default,{})]})}),(0,r.jsx)(g.A,{value:"Etcd Server",children:(0,r.jsxs)(t,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:"Etcd server"})})}),(0,r.jsx)(h.default,{})]})}),(0,r.jsx)(g.A,{value:"Etcd Peer",children:(0,r.jsxs)(t,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:"Etcd peer > Etcd"})})}),(0,r.jsx)(p.default,{})]})}),(0,k.V)((0,r.jsx)(b.default,{}),(0,r.jsx)(f.default,{})),(0,r.jsx)(g.A,{value:"rbac-proxy-server",label:"kube-rbac-proxy server",children:(0,r.jsxs)(t,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:"kube-rbac-proxy server"})})}),(0,r.jsx)(m.default,{})]})})]})}function P(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(C,{...e})}):C(e)}},74585(e,t,n){n.r(t),n.d(t,{assets:()=>P,contentTitle:()=>C,default:()=>S,frontMatter:()=>A,metadata:()=>s,toc:()=>$});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/allCertificatesAppsJoinComponent","title":"allCertificatesAppsJoinComponent","description":"Kubelet server","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/allCertificatesAppsJoinComponent.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components","slug":"/tech-docs/kubernetes/certificates/components/allCertificatesAppsJoinComponent","permalink":"/en/tech-docs/kubernetes/certificates/components/allCertificatesAppsJoinComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(80281),c=n(7991),a=n(47022),l=n(55509),d=n(33755),u=n(33945),h=n(85447),p=n(13840),m=n(53474),b=n(21186),f=n(65742),k=n(40134),g=n(81990),x=n(32689),j=n(69608),y=n(9792),v=n(59804);const A={},C=void 0,P={},$=[...i.toc,...m.RM,...c.toc,...m.RM,...a.toc,...m.RM,...d.toc,...m.RM,...l.toc,...m.RM,...u.toc,...m.RM,...h.toc,...m.RM,...p.toc,...m.RM,...k.toc];function N(e){const{Details:t}={...(0,o.R)(),...e.components};return t||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(v.A,{groupId:"Certs-APPS",className:"application-certificate-tabs",children:[(0,r.jsx)(y.A,{value:"Kubelet Server",children:(0,r.jsxs)(t,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:"Kubelet server"})})}),(0,r.jsxs)(v.A,{groupId:"install-type",children:[(0,r.jsxs)(y.A,{value:"HardWay",children:[(0,r.jsx)(i.default,{}),(0,r.jsx)(b.A,{method:"openssl",certPath:f.$.kubeletServer.crtPath,certDisplayName:"kubelet-server-current",caDisplayName:"kubernetes"})]}),(0,r.jsxs)(y.A,{value:"Kubeadm",children:[(0,r.jsx)(m.Ay,{}),(0,r.jsx)(b.A,{method:"kubeadm",certDisplayName:"kubelet-server-current",caDisplayName:"kubernetes"})]})]})]})}),(0,r.jsx)(y.A,{value:"API -> Etcd",children:(0,r.jsxs)(t,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:"K8S-API client > Etcd server"})})}),(0,r.jsxs)(v.A,{groupId:"install-type",children:[(0,r.jsxs)(y.A,{value:"HardWay",children:[(0,r.jsx)(c.default,{}),(0,r.jsx)(b.A,{method:"openssl",certPath:f.$.kubernetesEtcdClient.crtPath,certDisplayName:"apiserver-etcd-client",caDisplayName:"etcd-ca"})]}),(0,r.jsxs)(y.A,{value:"Kubeadm",children:[(0,r.jsx)(m.Ay,{}),(0,r.jsx)(b.A,{method:"kubeadm",certDisplayName:"apiserver-etcd-client",caDisplayName:"etcd-ca"})]})]})]})}),(0,r.jsx)(y.A,{value:"API -> Kubelet",children:(0,r.jsxs)(t,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:"K8S-API client > Kubelet server"})})}),(0,r.jsxs)(v.A,{groupId:"install-type",children:[(0,r.jsxs)(y.A,{value:"HardWay",children:[(0,r.jsx)(a.default,{}),(0,r.jsx)(b.A,{method:"openssl",certPath:f.$.kubernetesKubeletClient.crtPath,certDisplayName:"apiserver-kubelet-client",caDisplayName:"ca"})]}),(0,r.jsxs)(y.A,{value:"Kubeadm",children:[(0,r.jsx)(m.Ay,{}),(0,r.jsx)(b.A,{method:"kubeadm",certDisplayName:"apiserver-kubelet-client",caDisplayName:"ca"})]})]})]})}),(0,r.jsx)(y.A,{value:"API Server",children:(0,r.jsxs)(t,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:"K8S-API server"})})}),(0,r.jsxs)(v.A,{groupId:"install-type",children:[(0,r.jsxs)(y.A,{value:"HardWay",children:[(0,r.jsx)(d.default,{}),(0,r.jsx)(b.A,{method:"openssl",certPath:f.$.kubernetesServer.crtPath,certDisplayName:"apiserver",caDisplayName:"ca"})]}),(0,r.jsxs)(y.A,{value:"Kubeadm",children:[(0,r.jsx)(m.Ay,{}),(0,r.jsx)(b.A,{method:"kubeadm",certDisplayName:"apiserver",caDisplayName:"ca"})]})]})]})}),(0,r.jsx)(y.A,{value:"Proxy -> API",children:(0,r.jsxs)(t,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:"FrontProxy client > K8S-API"})})}),(0,r.jsxs)(v.A,{groupId:"install-type",children:[(0,r.jsxs)(y.A,{value:"HardWay",children:[(0,r.jsx)(l.default,{}),(0,r.jsx)(b.A,{method:"openssl",certPath:f.$.kubernetesFrontProxyClient.crtPath,certDisplayName:"front-proxy-client",caDisplayName:"front-proxy-ca"})]}),(0,r.jsxs)(y.A,{value:"Kubeadm",children:[(0,r.jsx)(m.Ay,{}),(0,r.jsx)(b.A,{method:"kubeadm",certDisplayName:"front-proxy-client",caDisplayName:"front-proxy-ca"})]})]})]})}),(0,r.jsx)(y.A,{value:"Etcd Client",children:(0,r.jsxs)(t,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:"Etcd client > Etcd"})})}),(0,r.jsxs)(v.A,{groupId:"install-type",children:[(0,r.jsxs)(y.A,{value:"HardWay",children:[(0,r.jsx)(u.default,{}),(0,r.jsx)(b.A,{method:"openssl",certPath:f.$.etcdClient.crtPath,certDisplayName:"etcd-healthcheck-client",caDisplayName:"etcd-ca"})]}),(0,r.jsxs)(y.A,{value:"Kubeadm",children:[(0,r.jsx)(m.Ay,{}),(0,r.jsx)(b.A,{method:"kubeadm",certDisplayName:"etcd-healthcheck-client",caDisplayName:"etcd-ca"})]})]})]})}),(0,r.jsx)(y.A,{value:"Etcd Server",children:(0,r.jsxs)(t,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:"Etcd server"})})}),(0,r.jsxs)(v.A,{groupId:"install-type",children:[(0,r.jsxs)(y.A,{value:"HardWay",children:[(0,r.jsx)(h.default,{}),(0,r.jsx)(b.A,{method:"openssl",certPath:f.$.etcdServer.crtPath,certDisplayName:"etcd-server",caDisplayName:"etcd-ca"})]}),(0,r.jsxs)(y.A,{value:"Kubeadm",children:[(0,r.jsx)(m.Ay,{}),(0,r.jsx)(b.A,{method:"kubeadm",certDisplayName:"etcd-server",caDisplayName:"etcd-ca"})]})]})]})}),(0,r.jsx)(y.A,{value:"Etcd Peer",children:(0,r.jsxs)(t,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:"Etcd peer > Etcd"})})}),(0,r.jsxs)(v.A,{groupId:"install-type",children:[(0,r.jsxs)(y.A,{value:"HardWay",children:[(0,r.jsx)(p.default,{}),(0,r.jsx)(b.A,{method:"openssl",certPath:f.$.etcdPeer.crtPath,certDisplayName:"etcd-peer",caDisplayName:"etcd-ca"})]}),(0,r.jsxs)(y.A,{value:"Kubeadm",children:[(0,r.jsx)(m.Ay,{}),(0,r.jsx)(b.A,{method:"kubeadm",certDisplayName:"etcd-peer",caDisplayName:"etcd-ca"})]})]})]})}),(0,j.V)((0,r.jsx)(g.default,{}),(0,r.jsx)(x.default,{})),(0,r.jsx)(y.A,{value:"rbac-proxy-server",label:"kube-rbac-proxy server",children:(0,r.jsxs)(t,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:"kube-rbac-proxy server"})})}),(0,r.jsx)(k.default,{})]})})]})}function S(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(N,{...e})}):N(e)}},93187(e,t,n){n.r(t),n.d(t,{assets:()=>p,contentTitle:()=>h,default:()=>f,frontMatter:()=>u,metadata:()=>s,toc:()=>m});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/all-certificates","title":"5.2.2.2. Certificates","description":"Certificates are digital documents that verify the authenticity of components within a Kubernetes cluster. They provide secure communication, authentication, and encryption during interactions between nodes, control components, and users.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/allCertificatesComponent.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components","slug":"/tech-docs/kubernetes/certificates/components/all-certificates","permalink":"/en/tech-docs/kubernetes/certificates/components/all-certificates","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{"id":"all-certificates","title":"5.2.2.2. Certificates"},"sidebar":"techDocs","previous":{"title":"5.2.2.1. \u0426\u0410","permalink":"/en/tech-docs/kubernetes/certificates/center-authority/all-ca"},"next":{"title":"5.2.2.3. Kubeconfigs","permalink":"/en/tech-docs/kubernetes/certificates/components/all-kubeconfigs"}}');var r=n(74848),o=n(28453),i=n(26176),c=n(74585),a=n(28774),l=n(9792),d=n(59804);const u={id:"all-certificates",title:"5.2.2.2. Certificates"},h=void 0,p={},m=[...i.toc,...c.toc];function b(e){const t={blockquote:"blockquote",p:"p",strong:"strong",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["Certificates are digital documents that verify the authenticity of components within a Kubernetes cluster. They provide ",(0,r.jsx)(t.strong,{children:"secure communication, authentication, and encryption"})," during interactions between nodes, control components, and users."]}),"\n"]}),"\n",(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["All certificates are created based on ",(0,r.jsx)(t.strong,{children:"Public Key Infrastructure (PKI)"})," and contain information about the owner, validity period, and the Certificate Authority (CA) that issued the certificate."]}),"\n"]}),"\n",(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"This section generates the certificates required for various Kubernetes components (API server, kubelet, controller-manager, etc.)."}),"\n"]}),"\n",(0,r.jsxs)("div",{children:[(0,r.jsx)(a.A,{id:"metrics-proxy-certificates",style:{display:"block",scrollMarginTop:"calc(var(--ifm-navbar-height) + 0.5rem)"}}),(0,r.jsxs)(d.A,{groupId:"phase",children:[(0,r.jsx)(l.A,{value:"init",label:"Init",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Creating application certificates"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(i.default,{})]})}),(0,r.jsx)(l.A,{value:"join",label:"Join",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Creating application certificates"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(c.default,{})]})})]})]})]})}function f(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(b,{...e})}):b(e)}},13708(e,t,n){n.r(t),n.d(t,{assets:()=>k,contentTitle:()=>f,default:()=>j,frontMatter:()=>b,metadata:()=>s,toc:()=>g});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/allKubeconfigsAppsInitComponent","title":"allKubeconfigsAppsInitComponent","description":"Super Admin","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/allKubeconfigsAppsInitComponent.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components","slug":"/tech-docs/kubernetes/certificates/components/allKubeconfigsAppsInitComponent","permalink":"/en/tech-docs/kubernetes/certificates/components/allKubeconfigsAppsInitComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(75246),c=n(70414),a=n(51692),l=n(16260),d=n(51359),u=n(62199),h=n(27653),p=n(9792),m=n(59804);const b={},f=void 0,k={},g=[...l.toc,...a.toc,...d.toc,...i.toc,...c.toc,...u.toc];function x(e){const t={code:"code",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(m.A,{groupId:"Certs-APPS",className:"application-certificate-tabs",children:[(0,r.jsx)(p.A,{value:"Super Admin",children:(0,r.jsxs)(n,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:"Super Admin"})})}),(0,r.jsx)(l.default,{})]})}),(0,r.jsx)(p.A,{value:"Admin",children:(0,r.jsxs)(n,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:"Admin"})})}),(0,r.jsx)(a.default,{})]})}),(0,r.jsx)(p.A,{value:"Controller",children:(0,r.jsxs)(n,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:"Kube Controller Manager"})})}),(0,r.jsx)(d.default,{})]})}),(0,r.jsx)(p.A,{value:"Scheduler",children:(0,r.jsxs)(n,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:"Kube Scheduler"})})}),(0,r.jsx)(i.default,{})]})}),(0,r.jsx)(p.A,{value:"Kubelet",children:(0,r.jsxs)(n,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:"Kubelet client"})})}),(0,r.jsx)(h.A,{type:"warning",children:(0,r.jsxs)(t.p,{children:["Note! Can be signed via ",(0,r.jsx)(t.code,{children:"kubectl certificate approve"})]})}),(0,r.jsx)(c.default,{})]})}),(0,r.jsx)(p.A,{value:"rbac-proxy",label:"kube-rbac-proxy",children:(0,r.jsxs)(n,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:"kube-rbac-proxy"})})}),(0,r.jsx)(u.default,{})]})})]})}function j(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(x,{...e})}):x(e)}},33798(e,t,n){n.r(t),n.d(t,{assets:()=>P,contentTitle:()=>C,default:()=>S,frontMatter:()=>A,metadata:()=>s,toc:()=>$});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/allKubeconfigsAppsJoinComponent","title":"allKubeconfigsAppsJoinComponent","description":"Super Admin","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/allKubeconfigsAppsJoinComponent.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components","slug":"/tech-docs/kubernetes/certificates/components/allKubeconfigsAppsJoinComponent","permalink":"/en/tech-docs/kubernetes/certificates/components/allKubeconfigsAppsJoinComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(22541),c=n(29163),a=n(9754),l=n(42081),d=n(70204),u=n(89462),h=n(34170),p=n(71918),m=n(6242),b=n(35132),f=n(8174),k=n(21186),g=n(65742),x=n(62199),j=n(27653),y=n(9792),v=n(59804);const A={},C=void 0,P={},$=[...i.toc,...c.toc,...f.RM,...a.toc,...l.toc,...f.RM,...d.toc,...u.toc,...f.RM,...h.toc,...p.toc,...f.RM,...m.toc,...b.toc,...f.RM,...x.toc];function N(e){const t={code:"code",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(v.A,{groupId:"Certs-APPS",className:"application-certificate-tabs",children:[(0,r.jsx)(y.A,{value:"Super Admin",children:(0,r.jsxs)(n,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:"Super Admin"})})}),(0,r.jsxs)(v.A,{groupId:"install-type",children:[(0,r.jsxs)(y.A,{value:"HardWay",children:[(0,r.jsx)(i.default,{}),(0,r.jsx)(c.default,{}),(0,r.jsx)(k.A,{method:"openssl",certPath:g.$.kubernetesSuperAdminClient.crtPath,certDisplayName:"super-admin.conf",caDisplayName:"kubernetes"})]}),(0,r.jsxs)(y.A,{value:"Kubeadm",children:[(0,r.jsx)(f.Ay,{}),(0,r.jsx)(k.A,{method:"kubeadm",certDisplayName:"super-admin.conf",caDisplayName:"kubernetes"})]})]})]})}),(0,r.jsx)(y.A,{value:"Admin",children:(0,r.jsxs)(n,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:"Admin"})})}),(0,r.jsxs)(v.A,{groupId:"install-type",children:[(0,r.jsxs)(y.A,{value:"HardWay",children:[(0,r.jsx)(a.default,{}),(0,r.jsx)(l.default,{}),(0,r.jsx)(k.A,{method:"openssl",certPath:g.$.kubernetesAdminClient.crtPath,certDisplayName:"admin.conf",caDisplayName:"kubernetes"})]}),(0,r.jsxs)(y.A,{value:"Kubeadm",children:[(0,r.jsx)(f.Ay,{}),(0,r.jsx)(k.A,{method:"kubeadm",certDisplayName:"admin.conf",caDisplayName:"kubernetes"})]})]})]})}),(0,r.jsx)(y.A,{value:"Controller",children:(0,r.jsxs)(n,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:"Kube Controller Manager"})})}),(0,r.jsxs)(v.A,{groupId:"install-type",children:[(0,r.jsxs)(y.A,{value:"HardWay",children:[(0,r.jsx)(d.default,{}),(0,r.jsx)(u.default,{}),(0,r.jsx)(k.A,{method:"openssl",certPath:g.$.kubernetesControllerManagerClient.crtPath,certDisplayName:"controller-manager.conf",caDisplayName:"kubernetes"})]}),(0,r.jsxs)(y.A,{value:"Kubeadm",children:[(0,r.jsx)(f.Ay,{}),(0,r.jsx)(k.A,{method:"kubeadm",certDisplayName:"controller-manager.conf",caDisplayName:"kubernetes"})]})]})]})}),(0,r.jsx)(y.A,{value:"Scheduler",children:(0,r.jsxs)(n,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:"Kube Scheduler"})})}),(0,r.jsxs)(v.A,{groupId:"install-type",children:[(0,r.jsxs)(y.A,{value:"HardWay",children:[(0,r.jsx)(h.default,{}),(0,r.jsx)(p.default,{}),(0,r.jsx)(k.A,{method:"openssl",certPath:g.$.kubernetesSchedulerClient.crtPath,certDisplayName:"scheduler.conf",caDisplayName:"kubernetes"})]}),(0,r.jsxs)(y.A,{value:"Kubeadm",children:[(0,r.jsx)(f.Ay,{}),(0,r.jsx)(k.A,{method:"kubeadm",certDisplayName:"scheduler.conf",caDisplayName:"kubernetes"})]})]})]})}),(0,r.jsx)(y.A,{value:"Kubelet",children:(0,r.jsxs)(n,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:"Kubelet client"})})}),(0,r.jsx)(j.A,{type:"warning",children:(0,r.jsxs)(t.p,{children:["Note! Can be signed via ",(0,r.jsx)(t.code,{children:"kubectl certificate approve"})]})}),(0,r.jsxs)(v.A,{groupId:"install-type",children:[(0,r.jsxs)(y.A,{value:"HardWay",children:[(0,r.jsx)(m.default,{}),(0,r.jsx)(b.default,{}),(0,r.jsx)(k.A,{method:"openssl",certPath:g.$.kubeletCurrentClient.crtPath,certDisplayName:"kubelet-client-current",caDisplayName:"kubernetes"})]}),(0,r.jsxs)(y.A,{value:"Kubeadm",children:[(0,r.jsx)(f.Ay,{}),(0,r.jsx)(k.A,{method:"kubeadm",certDisplayName:"kubelet-client-current",caDisplayName:"kubernetes"})]})]})]})}),(0,r.jsx)(y.A,{value:"rbac-proxy",label:"kube-rbac-proxy",children:(0,r.jsxs)(n,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:"kube-rbac-proxy"})})}),(0,r.jsx)(x.default,{})]})})]})}function S(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(N,{...e})}):N(e)}},92741(e,t,n){n.r(t),n.d(t,{assets:()=>p,contentTitle:()=>h,default:()=>f,frontMatter:()=>u,metadata:()=>s,toc:()=>m});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/all-kubeconfigs","title":"5.2.2.3. Kubeconfigs","description":"Kubeconfig is a configuration file that provides access to a Kubernetes cluster. It contains information about API servers, user credentials (such as tokens or certificates), and contexts that define which cluster and user are being used. Kubeconfig provides authentication and authorization when interacting with the cluster through kubectl or other clients, allowing secure management of cluster resources and settings.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/allKubeconfigsComponent.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components","slug":"/tech-docs/kubernetes/certificates/components/all-kubeconfigs","permalink":"/en/tech-docs/kubernetes/certificates/components/all-kubeconfigs","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{"id":"all-kubeconfigs","title":"5.2.2.3. Kubeconfigs"},"sidebar":"techDocs","previous":{"title":"5.2.2.2. \u0421\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442\u044b","permalink":"/en/tech-docs/kubernetes/certificates/components/all-certificates"},"next":{"title":"5.2.2.4. \u0421\u0435\u0440\u0432\u0438\u0441 \u0410\u043a\u043a\u0430\u0443\u043d\u0442","permalink":"/en/tech-docs/kubernetes/certificates/service-account/all-service-account"}}');var r=n(74848),o=n(28453),i=n(13708),c=n(33798),a=n(28774),l=n(9792),d=n(59804);const u={id:"all-kubeconfigs",title:"5.2.2.3. Kubeconfigs"},h=void 0,p={},m=[...i.toc,...c.toc];function b(e){const t={blockquote:"blockquote",code:"code",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"Kubeconfig is a configuration file that provides access to a Kubernetes cluster. It contains information about API servers, user credentials (such as tokens or certificates), and contexts that define which cluster and user are being used. Kubeconfig provides authentication and authorization when interacting with the cluster through kubectl or other clients, allowing secure management of cluster resources and settings."}),"\n"]}),"\n",(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["We create ",(0,r.jsx)(t.code,{children:"kubeconfig"})," files for components and users. This ensures secure and controlled connection to the API server."]}),"\n"]}),"\n",(0,r.jsx)(a.A,{id:"rbac-proxy-kubeconfig",style:{display:"block",scrollMarginTop:"calc(var(--ifm-navbar-height) + 0.5rem)"}}),"\n",(0,r.jsxs)(d.A,{groupId:"phase",children:[(0,r.jsx)(l.A,{value:"init",label:"Init",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Creating kubeconfig configurations and certificates"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(i.default,{})]})}),(0,r.jsx)(l.A,{value:"join",label:"Join",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Creating kubeconfig configurations and certificates"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(c.default,{})]})})]})]})}function f(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(b,{...e})}):b(e)}},48256(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubeAPI/etcdClient/kubeadm","title":"kubeadm","description":"Certificate generation","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubeAPI/etcdClient/kubeadm.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubeAPI/etcdClient","slug":"/tech-docs/kubernetes/certificates/components/kubeAPI/etcdClient/kubeadm","permalink":"/en/tech-docs/kubernetes/certificates/components/kubeAPI/etcdClient/kubeadm","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){const t={admonition:"admonition",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Certificate generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  kubeadm init phase certs apiserver-etcd-client \\
    --config=${c.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,r.jsx)("h4",{children:"Key and Certificate Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 65011:65011 ${i.$.kubernetesEtcdClient.keyPath}
  chmod 0600 ${i.$.kubernetesEtcdClient.keyPath}
  chown 0:0 ${i.$.kubernetesEtcdClient.crtPath}
  chmod 0644 ${i.$.kubernetesEtcdClient.crtPath}
`}),"\n",(0,r.jsxs)(t.admonition,{type:"note",children:[(0,r.jsx)(t.p,{children:"After executing the commands, we get the following output."}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
  #### Certificate generation
  [certs] Generating "apiserver-etcd-client" certificate and key
`})]})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},98829(e,t,n){n.r(t),n.d(t,{assets:()=>m,contentTitle:()=>p,default:()=>k,frontMatter:()=>h,metadata:()=>s,toc:()=>b});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubeAPI/etcdClient/main","title":"main","description":"Purpose: API Server client certificate for connecting to etcd. Used by kube-apiserver when accessing the cluster data store. Signed by etcd-ca.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubeAPI/etcdClient/main.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubeAPI/etcdClient","slug":"/tech-docs/kubernetes/certificates/components/kubeAPI/etcdClient/main","permalink":"/en/tech-docs/kubernetes/certificates/components/kubeAPI/etcdClient/main","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(9792),c=n(59804),a=n(7991),l=n(48256),d=n(21186),u=n(65742);const h={},p=void 0,m={},b=[...a.toc,...l.toc];function f(e){const t={blockquote:"blockquote",p:"p",strong:"strong",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Purpose:"})," API Server client certificate for connecting to etcd. Used by kube-apiserver when accessing the cluster data store. Signed by ",(0,r.jsx)(t.strong,{children:"etcd-ca"}),"."]}),"\n"]}),"\n",(0,r.jsxs)(c.A,{groupId:"install-type",children:[(0,r.jsxs)(i.A,{value:"HardWay",children:[(0,r.jsx)(a.default,{}),(0,r.jsx)(d.A,{method:"openssl",certPath:u.$.kubernetesEtcdClient.crtPath,certDisplayName:"apiserver-etcd-client",caDisplayName:"etcd-ca"})]}),(0,r.jsxs)(i.A,{value:"Kubeadm",children:[(0,r.jsx)(l.default,{}),(0,r.jsx)(d.A,{method:"kubeadm",certDisplayName:"apiserver-etcd-client",caDisplayName:"etcd-ca"})]})]})]})}function k(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(f,{...e})}):f(e)}},7991(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubeAPI/etcdClient/openssl","title":"openssl","description":"Working directory","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubeAPI/etcdClient/openssl.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubeAPI/etcdClient","slug":"/tech-docs/kubernetes/certificates/components/kubeAPI/etcdClient/openssl","permalink":"/en/tech-docs/kubernetes/certificates/components/kubeAPI/etcdClient/openssl","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Working directory"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
      mkdir -p ${c.M.kubernetesBaseFolderPath.value}/pki
      mkdir -p ${c.M.kubernetesBaseFolderPath.value}/openssl/csr
  `}),"\n",(0,r.jsx)("h4",{children:"Configuration"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
    cat <<EOF > ${i.$.kubernetesEtcdClient.crtConf}
    [ req ]
    default_bits        = ${i.$.kubernetesEtcdClient.keySize}
    prompt              = no
    default_md          = sha256
    distinguished_name  = dn

    [ dn ]
    CN = ${i.$.kubernetesEtcdClient.cname}

    [ v3_ext ]
    authorityKeyIdentifier=keyid,issuer:always
    basicConstraints=critical,CA:FALSE
    keyUsage=critical,digitalSignature,keyEncipherment
    extendedKeyUsage=clientAuth
    EOF
  `}),"\n",(0,r.jsx)("h4",{children:"Private key generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl genrsa \\
    -out ${i.$.kubernetesEtcdClient.keyPath} ${i.$.kubernetesEtcdClient.keySize}
`}),"\n",(0,r.jsx)("h4",{children:"Private Key Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 65011:65011 ${i.$.kubernetesEtcdClient.keyPath}
  chmod 0600 ${i.$.kubernetesEtcdClient.keyPath}
`}),"\n",(0,r.jsx)("h4",{children:"CSR generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl req \\
    -new \\
    -key    ${i.$.kubernetesEtcdClient.keyPath} \\
    -out    ${i.$.kubernetesEtcdClient.csrPath} \\
    -config ${i.$.kubernetesEtcdClient.crtConf}
`}),"\n",(0,r.jsx)("h4",{children:"CSR signing"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl x509 \\
    -req \\
    -days 365 \\
    -sha256 \\
    -CA ${i.$.etcdCA.crtPath} \\
    -CAkey ${i.$.etcdCA.keyPath} \\
    -CAcreateserial \\
    -in ${i.$.kubernetesEtcdClient.csrPath} \\
    -out ${i.$.kubernetesEtcdClient.crtPath} \\
    -extensions v3_ext \\
    -extfile ${i.$.kubernetesEtcdClient.crtConf}
`}),"\n",(0,r.jsx)("h4",{children:"Certificate Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 0:0 ${i.$.kubernetesEtcdClient.crtPath}
  chmod 0644 ${i.$.kubernetesEtcdClient.crtPath}
`})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m()}},12351(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubeAPI/frontProxyClient/kubeadm","title":"kubeadm","description":"Certificate generation","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubeAPI/frontProxyClient/kubeadm.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubeAPI/frontProxyClient","slug":"/tech-docs/kubernetes/certificates/components/kubeAPI/frontProxyClient/kubeadm","permalink":"/en/tech-docs/kubernetes/certificates/components/kubeAPI/frontProxyClient/kubeadm","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){const t={admonition:"admonition",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Certificate generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
    kubeadm init phase certs front-proxy-client \\
      --config=${c.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
  `}),"\n",(0,r.jsx)("h4",{children:"Key and Certificate Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 65011:65011 ${i.$.kubernetesFrontProxyClient.keyPath}
  chmod 0600 ${i.$.kubernetesFrontProxyClient.keyPath}
  chown 0:0 ${i.$.kubernetesFrontProxyClient.crtPath}
  chmod 0644 ${i.$.kubernetesFrontProxyClient.crtPath}
`}),"\n",(0,r.jsxs)(t.admonition,{type:"note",children:[(0,r.jsx)(t.p,{children:"After executing the commands, we get the following output."}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
  #### Certificate generation
  [certs] Generating "front-proxy-client" certificate and key
`})]})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},93750(e,t,n){n.r(t),n.d(t,{assets:()=>m,contentTitle:()=>p,default:()=>k,frontMatter:()=>h,metadata:()=>s,toc:()=>b});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubeAPI/frontProxyClient/main","title":"main","description":"Purpose: Client certificate for the API aggregation mechanism (extension API servers). Used by kube-apiserver when proxying requests to extended API servers (e.g., metrics-server). Signed by front-proxy-ca.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubeAPI/frontProxyClient/main.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubeAPI/frontProxyClient","slug":"/tech-docs/kubernetes/certificates/components/kubeAPI/frontProxyClient/main","permalink":"/en/tech-docs/kubernetes/certificates/components/kubeAPI/frontProxyClient/main","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(9792),c=n(59804),a=n(55509),l=n(12351),d=n(21186),u=n(65742);const h={},p=void 0,m={},b=[...a.toc,...l.toc];function f(e){const t={blockquote:"blockquote",p:"p",strong:"strong",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Purpose:"})," Client certificate for the API aggregation mechanism (extension API servers). Used by kube-apiserver when proxying requests to extended API servers (e.g., metrics-server). Signed by ",(0,r.jsx)(t.strong,{children:"front-proxy-ca"}),"."]}),"\n"]}),"\n",(0,r.jsxs)(c.A,{groupId:"install-type",children:[(0,r.jsxs)(i.A,{value:"HardWay",children:[(0,r.jsx)(a.default,{}),(0,r.jsx)(d.A,{method:"openssl",certPath:u.$.kubernetesFrontProxyClient.crtPath,certDisplayName:"front-proxy-client",caDisplayName:"front-proxy-ca"})]}),(0,r.jsxs)(i.A,{value:"Kubeadm",children:[(0,r.jsx)(l.default,{}),(0,r.jsx)(d.A,{method:"kubeadm",certDisplayName:"front-proxy-client",caDisplayName:"front-proxy-ca"})]})]})]})}function k(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(f,{...e})}):f(e)}},55509(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubeAPI/frontProxyClient/openssl","title":"openssl","description":"Working directory","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubeAPI/frontProxyClient/openssl.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubeAPI/frontProxyClient","slug":"/tech-docs/kubernetes/certificates/components/kubeAPI/frontProxyClient/openssl","permalink":"/en/tech-docs/kubernetes/certificates/components/kubeAPI/frontProxyClient/openssl","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Working directory"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
      mkdir -p ${c.M.kubernetesBaseFolderPath.value}/pki
      mkdir -p ${c.M.kubernetesBaseFolderPath.value}/openssl/csr
  `}),"\n",(0,r.jsx)("h4",{children:"Configuration"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  cat <<EOF > ${i.$.kubernetesFrontProxyClient.crtConf}
  [ req ]
  default_bits        = ${i.$.kubernetesFrontProxyClient.keySize}
  prompt              = no
  default_md          = sha256
  distinguished_name  = dn

  [ dn ]
  CN = ${i.$.kubernetesFrontProxyClient.cname}

  [ v3_ext ]
  authorityKeyIdentifier=keyid,issuer:always
  basicConstraints=critical,CA:FALSE
  keyUsage=critical,digitalSignature,keyEncipherment
  extendedKeyUsage=clientAuth
  EOF
`}),"\n",(0,r.jsx)("h4",{children:"Private key generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
    openssl genrsa \\
      -out ${i.$.kubernetesFrontProxyClient.keyPath} ${i.$.kubernetesFrontProxyClient.keySize}
  `}),"\n",(0,r.jsx)("h4",{children:"Private Key Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 65011:65011 ${i.$.kubernetesFrontProxyClient.keyPath}
  chmod 0600 ${i.$.kubernetesFrontProxyClient.keyPath}
`}),"\n",(0,r.jsx)("h4",{children:"CSR generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
    openssl req \\
      -new \\
      -key    ${i.$.kubernetesFrontProxyClient.keyPath} \\
      -out    ${i.$.kubernetesFrontProxyClient.csrPath} \\
      -config ${i.$.kubernetesFrontProxyClient.crtConf}
  `}),"\n",(0,r.jsx)("h4",{children:"CSR signing"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl x509 \\
    -req \\
    -days 365 \\
    -sha256 \\
    -CA ${i.$.frontProxyCA.crtPath} \\
    -CAkey ${i.$.frontProxyCA.keyPath} \\
    -CAcreateserial \\
    -in ${i.$.kubernetesFrontProxyClient.csrPath} \\
    -out ${i.$.kubernetesFrontProxyClient.crtPath} \\
    -extensions v3_ext \\
    -extfile ${i.$.kubernetesFrontProxyClient.crtConf}
`}),"\n",(0,r.jsx)("h4",{children:"Certificate Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 0:0 ${i.$.kubernetesFrontProxyClient.crtPath}
  chmod 0644 ${i.$.kubernetesFrontProxyClient.crtPath}
`})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m()}},64625(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubeAPI/kubeAPIServer/kubeadm","title":"kubeadm","description":"Certificate generation","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubeAPI/kubeAPIServer/kubeadm.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubeAPI/kubeAPIServer","slug":"/tech-docs/kubernetes/certificates/components/kubeAPI/kubeAPIServer/kubeadm","permalink":"/en/tech-docs/kubernetes/certificates/components/kubeAPI/kubeAPIServer/kubeadm","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){const t={admonition:"admonition",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Certificate generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  kubeadm init phase certs apiserver \\
    --config=${c.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,r.jsx)("h4",{children:"Key and Certificate Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 65011:65011 ${i.$.kubernetesServer.keyPath}
  chmod 0600 ${i.$.kubernetesServer.keyPath}
  chown 0:0 ${i.$.kubernetesServer.crtPath}
  chmod 0644 ${i.$.kubernetesServer.crtPath}
`}),"\n",(0,r.jsxs)(t.admonition,{type:"note",children:[(0,r.jsx)(t.p,{children:"After executing the commands, we get the following output."}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
  #### Certificate generation
  [certs] Generating "apiserver" certificate and key
  [certs] apiserver serving cert is signed for DNS names [api.my-first-cluster.example.com kubernetes kubernetes.default kubernetes.default.svc kubernetes.default.svc.cluster.local master-1.my-first-cluster.example.com] and IPs [29.64.0.1 10.0.0.16]
`})]})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},21824(e,t,n){n.r(t),n.d(t,{assets:()=>m,contentTitle:()=>p,default:()=>k,frontMatter:()=>h,metadata:()=>s,toc:()=>b});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubeAPI/kubeAPIServer/main","title":"main","description":"Purpose node IP addresses, load balancer VIP, DNS names, and the kubernetes.default service ClusterIP address. Signed by kubernetes-ca.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubeAPI/kubeAPIServer/main.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubeAPI/kubeAPIServer","slug":"/tech-docs/kubernetes/certificates/components/kubeAPI/kubeAPIServer/main","permalink":"/en/tech-docs/kubernetes/certificates/components/kubeAPI/kubeAPIServer/main","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(9792),c=n(59804),a=n(33755),l=n(64625),d=n(21186),u=n(65742);const h={},p=void 0,m={},b=[...a.toc,...l.toc];function f(e){const t={blockquote:"blockquote",code:"code",p:"p",strong:"strong",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Purpose:"})," API Server server certificate, presented to clients during TLS connection. Contains SAN (Subject Alternative Names) for all API access addresses: node IP addresses, load balancer VIP, DNS names, and the ",(0,r.jsx)(t.code,{children:"kubernetes.default"})," service ClusterIP address. Signed by ",(0,r.jsx)(t.strong,{children:"kubernetes-ca"}),"."]}),"\n"]}),"\n",(0,r.jsxs)(c.A,{groupId:"install-type",children:[(0,r.jsxs)(i.A,{value:"HardWay",children:[(0,r.jsx)(a.default,{}),(0,r.jsx)(d.A,{method:"openssl",certPath:u.$.kubernetesServer.crtPath,certDisplayName:"apiserver",caDisplayName:"ca"})]}),(0,r.jsxs)(i.A,{value:"Kubeadm",children:[(0,r.jsx)(l.default,{}),(0,r.jsx)(d.A,{method:"kubeadm",certDisplayName:"apiserver",caDisplayName:"ca"})]})]})]})}function k(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(f,{...e})}):f(e)}},33755(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubeAPI/kubeAPIServer/openssl","title":"openssl","description":"Environment variables","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubeAPI/kubeAPIServer/openssl.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubeAPI/kubeAPIServer","slug":"/tech-docs/kubernetes/certificates/components/kubeAPI/kubeAPIServer/openssl","permalink":"/en/tech-docs/kubernetes/certificates/components/kubeAPI/kubeAPIServer/openssl","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Environment variables"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  export CLUSTER_NAME=${c.M.clusterName.value}
  export BASE_DOMAIN=${c.M.kubernetesBaseDomain.value}
  export CLUSTER_DOMAIN=${c.M.kubernetesClusterDomain.value}
  export FULL_HOST_NAME=${c.M.virtualMachineFullName.value}
  export CLUSTER_API_ENDPOINT=api.${c.M.clusterName.value}.${c.M.kubernetesBaseDomain.value}
`}),"\n",(0,r.jsx)("h4",{children:"Working directory"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  mkdir -p ${c.M.kubernetesBaseFolderPath.value}/pki
  mkdir -p ${c.M.kubernetesBaseFolderPath.value}/openssl/csr
`}),"\n",(0,r.jsx)("h4",{children:"Configuration"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  cat <<EOF > ${i.$.kubernetesServer.crtConf}
  [ req ]
  default_bits        = ${i.$.kubernetesServer.keySize}
  prompt              = no
  default_md          = sha256
  distinguished_name  = dn
  req_extensions      = req_ext

  [ req_ext ]
  subjectAltName = @alt_names

  [ alt_names ]
  DNS.1 = kubernetes
  DNS.2 = kubernetes.default
  DNS.3 = kubernetes.default.svc
  DNS.4 = kubernetes.default.svc.$\{CLUSTER_DOMAIN}
  DNS.5 = $\{FULL_HOST_NAME}
  DNS.6 = $\{CLUSTER_API_ENDPOINT}
  DNS.7 = api-int.${c.M.clusterName.value}.${c.M.kubernetesBaseDomain.value}
  DNS.8 = api.${c.M.clusterName.value}.internal
  DNS.9 = api-int.${c.M.clusterName.value}.internal
  IP.1  = ${c.M.virtualMachineLocalAddress.value}
  IP.2  = 127.0.0.1
  IP.3  = ${c.M.kubernetesDefaultInternalAddress.value}

  [ dn ]
  CN = ${i.$.kubernetesServer.cname}

  [ v3_ext ]
  authorityKeyIdentifier=keyid,issuer:always
  basicConstraints=critical,CA:FALSE
  keyUsage=critical,digitalSignature,keyEncipherment
  extendedKeyUsage=serverAuth
  subjectAltName=@alt_names
  EOF
`}),"\n",(0,r.jsx)("h4",{children:"Private key generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl genrsa \\
    -out ${i.$.kubernetesServer.keyPath} ${i.$.kubernetesServer.keySize}
`}),"\n",(0,r.jsx)("h4",{children:"Private Key Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 65011:65011 ${i.$.kubernetesServer.keyPath}
  chmod 0600 ${i.$.kubernetesServer.keyPath}
`}),"\n",(0,r.jsx)("h4",{children:"CSR generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl req \\
    -new \\
    -key    ${i.$.kubernetesServer.keyPath} \\
    -out    ${i.$.kubernetesServer.csrPath} \\
    -config ${i.$.kubernetesServer.crtConf}
`}),"\n",(0,r.jsx)("h4",{children:"CSR signing"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl x509 \\
    -req \\
    -days 365 \\
    -sha256 \\
    -CA ${i.$.kubernetesCA.crtPath} \\
    -CAkey ${i.$.kubernetesCA.keyPath} \\
    -CAcreateserial \\
    -in ${i.$.kubernetesServer.csrPath} \\
    -out ${i.$.kubernetesServer.crtPath} \\
    -extensions v3_ext \\
    -extfile ${i.$.kubernetesServer.crtConf}
`}),"\n",(0,r.jsx)("h4",{children:"Certificate Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 0:0 ${i.$.kubernetesServer.crtPath}
  chmod 0644 ${i.$.kubernetesServer.crtPath}
`})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m()}},5319(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubeAPI/kubeletClient/kubeadm","title":"kubeadm","description":"Certificate generation","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubeAPI/kubeletClient/kubeadm.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubeAPI/kubeletClient","slug":"/tech-docs/kubernetes/certificates/components/kubeAPI/kubeletClient/kubeadm","permalink":"/en/tech-docs/kubernetes/certificates/components/kubeAPI/kubeletClient/kubeadm","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){const t={admonition:"admonition",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Certificate generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  kubeadm init phase certs apiserver-kubelet-client \\
    --config=${c.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,r.jsx)("h4",{children:"Key and Certificate Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 65011:65011 ${i.$.kubernetesKubeletClient.keyPath}
  chmod 0600 ${i.$.kubernetesKubeletClient.keyPath}
  chown 0:0 ${i.$.kubernetesKubeletClient.crtPath}
  chmod 0644 ${i.$.kubernetesKubeletClient.crtPath}
`}),"\n",(0,r.jsxs)(t.admonition,{type:"note",children:[(0,r.jsx)(t.p,{children:"After executing the commands, we get the following output."}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
  #### Certificate generation
  [certs] Generating "apiserver-kubelet-client" certificate and key
`})]})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},41355(e,t,n){n.r(t),n.d(t,{assets:()=>m,contentTitle:()=>p,default:()=>k,frontMatter:()=>h,metadata:()=>s,toc:()=>b});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubeAPI/kubeletClient/main","title":"main","description":"Purpose: API Server client certificate for connecting to kubelet. Used by kube-apiserver when accessing the kubelet API (fetching logs, exec, port-forward). Signed by kubernetes-ca.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubeAPI/kubeletClient/main.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubeAPI/kubeletClient","slug":"/tech-docs/kubernetes/certificates/components/kubeAPI/kubeletClient/main","permalink":"/en/tech-docs/kubernetes/certificates/components/kubeAPI/kubeletClient/main","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(9792),c=n(59804),a=n(47022),l=n(5319),d=n(21186),u=n(65742);const h={},p=void 0,m={},b=[...a.toc,...l.toc];function f(e){const t={blockquote:"blockquote",p:"p",strong:"strong",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Purpose:"})," API Server client certificate for connecting to kubelet. Used by kube-apiserver when accessing the kubelet API (fetching logs, exec, port-forward). Signed by ",(0,r.jsx)(t.strong,{children:"kubernetes-ca"}),"."]}),"\n"]}),"\n",(0,r.jsxs)(c.A,{groupId:"install-type",children:[(0,r.jsxs)(i.A,{value:"HardWay",children:[(0,r.jsx)(a.default,{}),(0,r.jsx)(d.A,{method:"openssl",certPath:u.$.kubernetesKubeletClient.crtPath,certDisplayName:"apiserver-kubelet-client",caDisplayName:"ca"})]}),(0,r.jsxs)(i.A,{value:"Kubeadm",children:[(0,r.jsx)(l.default,{}),(0,r.jsx)(d.A,{method:"kubeadm",certDisplayName:"apiserver-kubelet-client",caDisplayName:"ca"})]})]})]})}function k(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(f,{...e})}):f(e)}},47022(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubeAPI/kubeletClient/openssl","title":"openssl","description":"Working directory","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubeAPI/kubeletClient/openssl.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubeAPI/kubeletClient","slug":"/tech-docs/kubernetes/certificates/components/kubeAPI/kubeletClient/openssl","permalink":"/en/tech-docs/kubernetes/certificates/components/kubeAPI/kubeletClient/openssl","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Working directory"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  mkdir -p ${c.M.kubernetesBaseFolderPath.value}/pki
  mkdir -p ${c.M.kubernetesBaseFolderPath.value}/openssl/csr
`}),"\n",(0,r.jsx)("h4",{children:"Configuration"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  cat <<EOF > ${i.$.kubernetesKubeletClient.crtConf}
  [ req ]
  default_bits        = ${i.$.kubernetesKubeletClient.keySize}
  prompt              = no
  default_md          = sha256
  distinguished_name  = dn

  [ dn ]
  CN = ${i.$.kubernetesKubeletClient.cname}
  O  = kubeadm:cluster-admins

  [ v3_ext ]
  authorityKeyIdentifier=keyid,issuer:always
  basicConstraints=critical,CA:FALSE
  keyUsage=critical,digitalSignature,keyEncipherment
  extendedKeyUsage=clientAuth
  EOF
`}),"\n",(0,r.jsx)("h4",{children:"Private key generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
    openssl genrsa \\
      -out ${i.$.kubernetesKubeletClient.keyPath} ${i.$.kubernetesKubeletClient.keySize}
  `}),"\n",(0,r.jsx)("h4",{children:"Private Key Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 65011:65011 ${i.$.kubernetesKubeletClient.keyPath}
  chmod 0600 ${i.$.kubernetesKubeletClient.keyPath}
`}),"\n",(0,r.jsx)("h4",{children:"CSR generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl req \\
    -new \\
    -key    ${i.$.kubernetesKubeletClient.keyPath} \\
    -out    ${i.$.kubernetesKubeletClient.csrPath} \\
    -config ${i.$.kubernetesKubeletClient.crtConf}
`}),"\n",(0,r.jsx)("h4",{children:"CSR signing"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl x509 \\
    -req \\
    -days 365 \\
    -sha256 \\
    -CA ${i.$.kubernetesCA.crtPath} \\
    -CAkey ${i.$.kubernetesCA.keyPath} \\
    -CAcreateserial \\
    -in ${i.$.kubernetesKubeletClient.csrPath} \\
    -out ${i.$.kubernetesKubeletClient.crtPath} \\
    -extensions v3_ext \\
    -extfile ${i.$.kubernetesKubeletClient.crtConf}
`}),"\n",(0,r.jsx)("h4",{children:"Certificate Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 0:0 ${i.$.kubernetesKubeletClient.crtPath}
  chmod 0644 ${i.$.kubernetesKubeletClient.crtPath}
`})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m()}},19526(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>d,default:()=>m,frontMatter:()=>l,metadata:()=>s,toc:()=>h});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubeControllerManager/kubeAPIClient/kubeadm","title":"kubeadm","description":"Certificate generation","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubeControllerManager/kubeAPIClient/kubeadm.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubeControllerManager/kubeAPIClient","slug":"/tech-docs/kubernetes/certificates/components/kubeControllerManager/kubeAPIClient/kubeadm","permalink":"/en/tech-docs/kubernetes/certificates/components/kubeControllerManager/kubeAPIClient/kubeadm","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(44349),c=n(57390),a=n(84146);const l={},d=void 0,u={},h=[];function p(e){const t={admonition:"admonition",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Certificate generation"}),"\n",(0,r.jsx)(c.A,{language:"bash",children:a.A`
  kubeadm init phase kubeconfig controller-manager \\
    --config=${i.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,r.jsx)("h4",{children:"Kubeconfig permissions"}),"\n",(0,r.jsx)(c.A,{language:"bash",children:a.A`
  chown 65012:65012 ${i.M.kubernetesBaseFolderPath.value}/controller-manager.conf
  chmod 0600 ${i.M.kubernetesBaseFolderPath.value}/controller-manager.conf
`}),"\n",(0,r.jsxs)(t.admonition,{type:"note",children:[(0,r.jsx)(t.p,{children:"After executing the commands, we get the following output."}),(0,r.jsx)(c.A,{language:"bash",children:a.A`
  #### Certificate generation
  [kubeconfig] Writing "controller-manager.conf" kubeconfig file
`})]})]})}function m(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(p,{...e})}):p(e)}},89462(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubeControllerManager/kubeAPIClient/kubeconfig","title":"kubeconfig","description":"{dedent`","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubeControllerManager/kubeAPIClient/kubeconfig.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubeControllerManager/kubeAPIClient","slug":"/tech-docs/kubernetes/certificates/components/kubeControllerManager/kubeAPIClient/kubeconfig","permalink":"/en/tech-docs/kubernetes/certificates/components/kubeControllerManager/kubeAPIClient/kubeconfig","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[{value:"Kubeconfig setup for <code>controller-manager-client</code>",id:"kubeconfig-setup-for-controller-manager-client",level:4}];function m(e){const t={code:"code",h4:"h4",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(a.A,{language:"bash",children:l.A`
  export CLUSTER_NAME="${c.M.clusterName.value}"
  export BASE_DOMAIN="${c.M.kubernetesBaseDomain.value}"
  export CLUSTER_DOMAIN="${c.M.kubernetesClusterDomain.value}"
  export FULL_HOST_NAME="${c.M.virtualMachineFullName.value}"
`}),"\n",(0,r.jsxs)(t.h4,{id:"kubeconfig-setup-for-controller-manager-client",children:["Kubeconfig setup for ",(0,r.jsx)(t.code,{children:"controller-manager-client"})]}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  kubectl config set-cluster kubernetes \\
    --certificate-authority="${i.$.kubernetesCA.crtPath}" \\
    --embed-certs=true \\
    --server=https://127.0.0.1:6443 \\
    --kubeconfig=${c.M.kubernetesBaseFolderPath.value}/controller-manager.conf

  kubectl config set-credentials system:node:$\{FULL_HOST_NAME} \\
    --client-certificate=${i.$.kubernetesControllerManagerClient.crtPath} \\
    --client-key=${i.$.kubernetesControllerManagerClient.keyPath} \\
    --embed-certs=true \\
    --kubeconfig=${c.M.kubernetesBaseFolderPath.value}/controller-manager.conf

  kubectl config set-context default \\
    --cluster=kubernetes \\
    --user=system:node:$\{FULL_HOST_NAME} \\
    --kubeconfig=${c.M.kubernetesBaseFolderPath.value}/controller-manager.conf

  kubectl config use-context default \\
    --kubeconfig=${c.M.kubernetesBaseFolderPath.value}/controller-manager.conf
`}),"\n",(0,r.jsx)("h4",{children:"Kubeconfig permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 65012:65012 ${c.M.kubernetesBaseFolderPath.value}/controller-manager.conf
  chmod 0600 ${c.M.kubernetesBaseFolderPath.value}/controller-manager.conf
`})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},51359(e,t,n){n.r(t),n.d(t,{assets:()=>b,contentTitle:()=>m,default:()=>g,frontMatter:()=>p,metadata:()=>s,toc:()=>f});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubeControllerManager/kubeAPIClient/main","title":"main","description":"Purpose: kube-controller-manager client certificate for authentication to the API Server. Embedded in the controller-manager.conf kubeconfig and used for every controller-manager request to kube-apiserver. Signed by kubernetes-ca.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubeControllerManager/kubeAPIClient/main.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubeControllerManager/kubeAPIClient","slug":"/tech-docs/kubernetes/certificates/components/kubeControllerManager/kubeAPIClient/main","permalink":"/en/tech-docs/kubernetes/certificates/components/kubeControllerManager/kubeAPIClient/main","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(9792),c=n(59804),a=n(70204),l=n(19526),d=n(89462),u=n(21186),h=n(65742);const p={},m=void 0,b={},f=[...a.toc,...d.toc,...l.toc];function k(e){const t={blockquote:"blockquote",code:"code",p:"p",strong:"strong",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Purpose:"})," kube-controller-manager client certificate for authentication to the API Server. Embedded in the ",(0,r.jsx)(t.code,{children:"controller-manager.conf"})," kubeconfig and used for every controller-manager request to kube-apiserver. Signed by ",(0,r.jsx)(t.strong,{children:"kubernetes-ca"}),"."]}),"\n"]}),"\n",(0,r.jsxs)(c.A,{groupId:"install-type",children:[(0,r.jsxs)(i.A,{value:"HardWay",children:[(0,r.jsx)(a.default,{}),(0,r.jsx)(d.default,{}),(0,r.jsx)(u.A,{method:"openssl",certPath:h.$.kubernetesControllerManagerClient.crtPath,certDisplayName:"controller-manager.conf",caDisplayName:"kubernetes"})]}),(0,r.jsxs)(i.A,{value:"Kubeadm",children:[(0,r.jsx)(l.default,{}),(0,r.jsx)(u.A,{method:"kubeadm",certDisplayName:"controller-manager.conf",caDisplayName:"kubernetes"})]})]})]})}function g(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(k,{...e})}):k(e)}},70204(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubeControllerManager/kubeAPIClient/openssl","title":"openssl","description":"Working directory","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubeControllerManager/kubeAPIClient/openssl.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubeControllerManager/kubeAPIClient","slug":"/tech-docs/kubernetes/certificates/components/kubeControllerManager/kubeAPIClient/openssl","permalink":"/en/tech-docs/kubernetes/certificates/components/kubeControllerManager/kubeAPIClient/openssl","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Working directory"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
      mkdir -p ${c.M.kubernetesBaseFolderPath.value}/pki
      mkdir -p ${c.M.kubernetesBaseFolderPath.value}/openssl/csr
  `}),"\n",(0,r.jsx)("h4",{children:"Configuration"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  cat <<EOF > ${i.$.kubernetesControllerManagerClient.crtConf}
  [ req ]
  default_bits        = ${i.$.kubernetesControllerManagerClient.keySize}
  prompt              = no
  default_md          = sha256
  distinguished_name  = dn

  [ dn ]
  CN = ${i.$.kubernetesControllerManagerClient.cname}

  [ v3_ext ]
  authorityKeyIdentifier=keyid,issuer:always
  basicConstraints=critical,CA:FALSE
  keyUsage=critical,digitalSignature,keyEncipherment
  extendedKeyUsage=clientAuth
  EOF
`}),"\n",(0,r.jsx)("h4",{children:"Private key generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl genrsa \\
    -out ${i.$.kubernetesControllerManagerClient.keyPath} ${i.$.kubernetesControllerManagerClient.keySize}
`}),"\n",(0,r.jsx)("h4",{children:"CSR generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl req \\
    -new \\
    -key ${i.$.kubernetesControllerManagerClient.keyPath} \\
    -out ${i.$.kubernetesControllerManagerClient.csrPath} \\
    -config ${i.$.kubernetesControllerManagerClient.crtConf}
`}),"\n",(0,r.jsx)("h4",{children:"CSR signing"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl x509 \\
    -req \\
    -days 365 \\
    -sha256 \\
    -outform PEM \\
    -CA ${i.$.kubernetesCA.crtPath} \\
    -CAkey ${i.$.kubernetesCA.keyPath} \\
    -CAcreateserial \\
    -in ${i.$.kubernetesControllerManagerClient.csrPath} \\
    -out ${i.$.kubernetesControllerManagerClient.crtPath} \\
    -extensions v3_ext \\
    -extfile ${i.$.kubernetesControllerManagerClient.crtConf}
`})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m()}},81990(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>d,default:()=>m,frontMatter:()=>l,metadata:()=>s,toc:()=>h});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubeControllerManager/kubeControllerManagerServer/main","title":"main","description":"Purpose. The server certificate provides TLS for kube-controller-manager HTTPS endpoints, including metrics.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubeControllerManager/kubeControllerManagerServer/main.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubeControllerManager/kubeControllerManagerServer","slug":"/tech-docs/kubernetes/certificates/components/kubeControllerManager/kubeControllerManagerServer/main","permalink":"/en/tech-docs/kubernetes/certificates/components/kubeControllerManager/kubeControllerManagerServer/main","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(62242),c=n(21186),a=n(65742);const l={},d=void 0,u={},h=[...i.toc];function p(e){const t={blockquote:"blockquote",p:"p",strong:"strong",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Purpose."})," The server certificate provides TLS for kube-controller-manager HTTPS endpoints, including metrics."]}),"\n"]}),"\n",(0,r.jsx)(t.p,{children:"In Hard Way and kubeadm, run these commands as root on every control-plane node after creating or downloading the Kubernetes CA."}),"\n",(0,r.jsx)(i.default,{}),"\n",(0,r.jsx)(c.A,{method:"openssl",certPath:a.$.kubernetesControllerManagerServer.crtPath,certDisplayName:"controller-manager-server",caDisplayName:"kubernetes"})]})}function m(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(p,{...e})}):p(e)}},62242(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubeControllerManager/kubeControllerManagerServer/openssl","title":"openssl","description":"Environment variables","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubeControllerManager/kubeControllerManagerServer/openssl.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubeControllerManager/kubeControllerManagerServer","slug":"/tech-docs/kubernetes/certificates/components/kubeControllerManager/kubeControllerManagerServer/openssl","permalink":"/en/tech-docs/kubernetes/certificates/components/kubeControllerManager/kubeControllerManagerServer/openssl","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Environment variables"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  export CLUSTER_NAME="\${CLUSTER_NAME:-${c.M.clusterName.value}}"
`}),"\n",(0,r.jsx)("h4",{children:"Working directory"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  mkdir -p ${c.M.kubernetesBaseFolderPath.value}/pki
  mkdir -p ${c.M.kubernetesBaseFolderPath.value}/openssl/csr
`}),"\n",(0,r.jsx)("h4",{children:"Configuration"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  cat <<EOF > ${i.$.kubernetesControllerManagerServer.crtConf}
  [ req ]
  default_bits        = ${i.$.kubernetesControllerManagerServer.keySize}
  prompt              = no
  default_md          = sha256
  distinguished_name  = dn
  req_extensions      = req_ext

  [ req_ext ]
  subjectAltName = @alt_names

  [ alt_names ]
  DNS.1 = \${CLUSTER_NAME}-controller-manager
  DNS.2 = \${CLUSTER_NAME}-controller-manager.kube-system
  DNS.3 = \${CLUSTER_NAME}-controller-manager.kube-system.svc
  IP.1  = 127.0.0.1

  [ dn ]
  CN = "${i.$.kubernetesControllerManagerServer.cname}"

  [ v3_ext ]
  keyUsage=critical,keyEncipherment,dataEncipherment
  extendedKeyUsage=serverAuth
  subjectAltName=@alt_names
  EOF
`}),"\n",(0,r.jsx)("h4",{children:"Private key generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl genrsa \\
    -out ${i.$.kubernetesControllerManagerServer.keyPath} ${i.$.kubernetesControllerManagerServer.keySize}
`}),"\n",(0,r.jsx)("h4",{children:"Private key permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 65012:65012 ${i.$.kubernetesControllerManagerServer.keyPath}
  chmod 0600 ${i.$.kubernetesControllerManagerServer.keyPath}
`}),"\n",(0,r.jsx)("h4",{children:"CSR generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl req \\
    -new \\
    -key ${i.$.kubernetesControllerManagerServer.keyPath} \\
    -out ${i.$.kubernetesControllerManagerServer.csrPath} \\
    -config ${i.$.kubernetesControllerManagerServer.crtConf}
`}),"\n",(0,r.jsx)("h4",{children:"CSR signing"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl x509 \\
    -req \\
    -days 365 \\
    -sha256 \\
    -outform PEM \\
    -CA ${i.$.kubernetesCA.crtPath} \\
    -CAkey ${i.$.kubernetesCA.keyPath} \\
    -CAcreateserial \\
    -in ${i.$.kubernetesControllerManagerServer.csrPath} \\
    -out ${i.$.kubernetesControllerManagerServer.crtPath} \\
    -extensions v3_ext \\
    -extfile ${i.$.kubernetesControllerManagerServer.crtConf}
`}),"\n",(0,r.jsx)("h4",{children:"Certificate permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 0:0 ${i.$.kubernetesControllerManagerServer.crtPath}
  chmod 0644 ${i.$.kubernetesControllerManagerServer.crtPath}
`})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m()}},9116(e,t,n){n.r(t),n.d(t,{assets:()=>d,contentTitle:()=>l,default:()=>p,frontMatter:()=>a,metadata:()=>s,toc:()=>u});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubeRbacProxy/kubeconfig","title":"kubeconfig","description":"Create the kube-rbac-proxy kubeconfig","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubeRbacProxy/kubeconfig.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubeRbacProxy","slug":"/tech-docs/kubernetes/certificates/components/kubeRbacProxy/kubeconfig","permalink":"/en/tech-docs/kubernetes/certificates/components/kubeRbacProxy/kubeconfig","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(57390),c=n(10993);const a={},l=void 0,d={},u=[];function h(e){const t={p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Create the kube-rbac-proxy kubeconfig"}),"\n",(0,r.jsx)(i.A,{language:"bash",children:c.t$}),"\n",(0,r.jsx)("h4",{children:"Kubeconfig permissions"}),"\n",(0,r.jsx)(i.A,{language:"bash",children:c.Po}),"\n",(0,r.jsx)(t.p,{children:"When replacing the kubeconfig on a running node, restart the static Pods that run kube-rbac-proxy so they read the new file."})]})}function p(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(h,{...e})}):h(e)}},62199(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubeRbacProxy/rbacProxyClient/main","title":"main","description":"Purpose. The Kubernetes CA signs the kube-rbac-proxy client certificate. Embed the certificate and key in /etc/kubernetes/rbac-proxy.conf so the proxy can authenticate to kube-apiserver as system:kube-rbac-proxy. Keep the original certificate and key files on disk. The proxy also uses them to authenticate to the HTTPS endpoints of kube-controller-manager and kube-scheduler.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubeRbacProxy/rbacProxyClient/main.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubeRbacProxy/rbacProxyClient","slug":"/tech-docs/kubernetes/certificates/components/kubeRbacProxy/rbacProxyClient/main","permalink":"/en/tech-docs/kubernetes/certificates/components/kubeRbacProxy/rbacProxyClient/main","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(69094),c=n(9116),a=n(21186),l=n(65742);const d={},u=void 0,h={},p=[...i.toc,...c.toc];function m(e){const t={blockquote:"blockquote",code:"code",p:"p",strong:"strong",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Purpose."})," The Kubernetes CA signs the kube-rbac-proxy client certificate. Embed the certificate and key in ",(0,r.jsx)(t.code,{children:"/etc/kubernetes/rbac-proxy.conf"})," so the proxy can authenticate to kube-apiserver as ",(0,r.jsx)(t.code,{children:"system:kube-rbac-proxy"}),". Keep the original certificate and key files on disk. The proxy also uses them to authenticate to the HTTPS endpoints of kube-controller-manager and kube-scheduler."]}),"\n"]}),"\n",(0,r.jsxs)(t.p,{children:["In both Hard Way and kubeadm, run the commands as root on each control-plane node after obtaining the Kubernetes ",(0,r.jsx)(t.code,{children:"ca.crt"})," and ",(0,r.jsx)(t.code,{children:"ca.key"}),"."]}),"\n",(0,r.jsx)(i.default,{}),"\n",(0,r.jsx)(c.default,{}),"\n",(0,r.jsx)(a.A,{method:"openssl",certPath:l.$.kubernetesRbacProxyClient.crtPath,certDisplayName:"rbac-proxy-client",caDisplayName:"kubernetes"})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},69094(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubeRbacProxy/rbacProxyClient/openssl","title":"openssl","description":"Working directory","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubeRbacProxy/rbacProxyClient/openssl.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubeRbacProxy/rbacProxyClient","slug":"/tech-docs/kubernetes/certificates/components/kubeRbacProxy/rbacProxyClient/openssl","permalink":"/en/tech-docs/kubernetes/certificates/components/kubeRbacProxy/rbacProxyClient/openssl","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Working directory"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
      mkdir -p ${c.M.kubernetesBaseFolderPath.value}/pki
      mkdir -p ${c.M.kubernetesBaseFolderPath.value}/openssl/csr
  `}),"\n",(0,r.jsx)("h4",{children:"Configuration"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  cat <<EOF > ${i.$.kubernetesRbacProxyClient.crtConf}
  [ req ]
  default_bits        = ${i.$.kubernetesRbacProxyClient.keySize}
  prompt              = no
  default_md          = sha256
  distinguished_name  = dn

  [ dn ]
  CN = ${i.$.kubernetesRbacProxyClient.cname}

  [ v3_ext ]
  keyUsage=critical,digitalSignature,keyEncipherment
  extendedKeyUsage=clientAuth
  EOF
`}),"\n",(0,r.jsx)("h4",{children:"Private key generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
    openssl genrsa \\
      -out ${i.$.kubernetesRbacProxyClient.keyPath} ${i.$.kubernetesRbacProxyClient.keySize}
  `}),"\n",(0,r.jsx)("h4",{children:"Private Key Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 0:65532 ${i.$.kubernetesRbacProxyClient.keyPath}
  chmod 0640 ${i.$.kubernetesRbacProxyClient.keyPath}
`}),"\n",(0,r.jsx)("h4",{children:"CSR generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
    openssl req \\
      -new \\
      -key    ${i.$.kubernetesRbacProxyClient.keyPath} \\
      -out    ${i.$.kubernetesRbacProxyClient.csrPath} \\
      -config ${i.$.kubernetesRbacProxyClient.crtConf}
  `}),"\n",(0,r.jsx)("h4",{children:"CSR signing"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl x509 \\
    -req \\
    -days 365 \\
    -sha256 \\
    -CA ${i.$.kubernetesCA.crtPath} \\
    -CAkey ${i.$.kubernetesCA.keyPath} \\
    -CAcreateserial \\
    -in ${i.$.kubernetesRbacProxyClient.csrPath} \\
    -out ${i.$.kubernetesRbacProxyClient.crtPath} \\
    -extensions v3_ext \\
    -extfile ${i.$.kubernetesRbacProxyClient.crtConf}
`}),"\n",(0,r.jsx)("h4",{children:"Certificate Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 0:0 ${i.$.kubernetesRbacProxyClient.crtPath}
  chmod 0644 ${i.$.kubernetesRbacProxyClient.crtPath}
`})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m()}},40134(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>d,default:()=>m,frontMatter:()=>l,metadata:()=>s,toc:()=>h});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubeRbacProxy/rbacProxyServer/main","title":"main","description":"Purpose. This server certificate provides TLS on the kube-rbac-proxy metrics port. The Kubernetes CA signs it.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubeRbacProxy/rbacProxyServer/main.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubeRbacProxy/rbacProxyServer","slug":"/tech-docs/kubernetes/certificates/components/kubeRbacProxy/rbacProxyServer/main","permalink":"/en/tech-docs/kubernetes/certificates/components/kubeRbacProxy/rbacProxyServer/main","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(21169),c=n(21186),a=n(65742);const l={},d=void 0,u={},h=[...i.toc];function p(e){const t={blockquote:"blockquote",code:"code",p:"p",strong:"strong",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Purpose."})," This server certificate provides TLS on the kube-rbac-proxy metrics port. The Kubernetes CA signs it."]}),"\n"]}),"\n",(0,r.jsxs)(t.p,{children:["For both Hard Way and kubeadm, run the commands as root on each control-plane node after obtaining the Kubernetes ",(0,r.jsx)(t.code,{children:"ca.crt"})," and ",(0,r.jsx)(t.code,{children:"ca.key"}),"."]}),"\n",(0,r.jsx)(i.default,{}),"\n",(0,r.jsx)(c.A,{method:"openssl",certPath:a.$.kubernetesRbacProxyServer.crtPath,certDisplayName:"rbac-proxy-server",caDisplayName:"kubernetes"})]})}function m(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(p,{...e})}):p(e)}},21169(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubeRbacProxy/rbacProxyServer/openssl","title":"openssl","description":"Environment variables","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubeRbacProxy/rbacProxyServer/openssl.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubeRbacProxy/rbacProxyServer","slug":"/tech-docs/kubernetes/certificates/components/kubeRbacProxy/rbacProxyServer/openssl","permalink":"/en/tech-docs/kubernetes/certificates/components/kubeRbacProxy/rbacProxyServer/openssl","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Environment variables"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  export CLUSTER_NAME="\${CLUSTER_NAME:-${c.M.clusterName.value}}"
`}),"\n",(0,r.jsx)("h4",{children:"Working directory"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  mkdir -p ${c.M.kubernetesBaseFolderPath.value}/pki
  mkdir -p ${c.M.kubernetesBaseFolderPath.value}/openssl/csr
`}),"\n",(0,r.jsx)("h4",{children:"Configuration"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  cat <<EOF > ${i.$.kubernetesRbacProxyServer.crtConf}
  [ req ]
  default_bits        = ${i.$.kubernetesRbacProxyServer.keySize}
  prompt              = no
  default_md          = sha256
  distinguished_name  = dn
  req_extensions      = req_ext

  [ req_ext ]
  subjectAltName = @alt_names

  [ alt_names ]
  DNS.1 = \${CLUSTER_NAME}-rbac-proxy
  DNS.2 = \${CLUSTER_NAME}-rbac-proxy.kube-system
  DNS.3 = \${CLUSTER_NAME}-rbac-proxy.kube-system.svc
  IP.1  = 127.0.0.1

  [ dn ]
  CN = "${i.$.kubernetesRbacProxyServer.cname}"

  [ v3_ext ]
  keyUsage=critical,keyEncipherment,dataEncipherment
  extendedKeyUsage=serverAuth
  subjectAltName=@alt_names
  EOF
`}),"\n",(0,r.jsx)("h4",{children:"Private key generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl genrsa \\
    -out ${i.$.kubernetesRbacProxyServer.keyPath} ${i.$.kubernetesRbacProxyServer.keySize}
`}),"\n",(0,r.jsx)("h4",{children:"Private Key Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 0:65532 ${i.$.kubernetesRbacProxyServer.keyPath}
  chmod 0640 ${i.$.kubernetesRbacProxyServer.keyPath}
`}),"\n",(0,r.jsx)("h4",{children:"CSR generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl req \\
    -new \\
    -key ${i.$.kubernetesRbacProxyServer.keyPath} \\
    -out ${i.$.kubernetesRbacProxyServer.csrPath} \\
    -config ${i.$.kubernetesRbacProxyServer.crtConf}
`}),"\n",(0,r.jsx)("h4",{children:"CSR signing"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl x509 \\
    -req \\
    -days 365 \\
    -sha256 \\
    -outform PEM \\
    -CA ${i.$.kubernetesCA.crtPath} \\
    -CAkey ${i.$.kubernetesCA.keyPath} \\
    -CAcreateserial \\
    -in ${i.$.kubernetesRbacProxyServer.csrPath} \\
    -out ${i.$.kubernetesRbacProxyServer.crtPath} \\
    -extensions v3_ext \\
    -extfile ${i.$.kubernetesRbacProxyServer.crtConf}
`}),"\n",(0,r.jsx)("h4",{children:"Certificate Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 0:0 ${i.$.kubernetesRbacProxyServer.crtPath}
  chmod 0644 ${i.$.kubernetesRbacProxyServer.crtPath}
`})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m()}},58483(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>d,default:()=>m,frontMatter:()=>l,metadata:()=>s,toc:()=>h});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubeScheduler/kubeAPIClient/kubeadm","title":"kubeadm","description":"Certificate generation","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubeScheduler/kubeAPIClient/kubeadm.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubeScheduler/kubeAPIClient","slug":"/tech-docs/kubernetes/certificates/components/kubeScheduler/kubeAPIClient/kubeadm","permalink":"/en/tech-docs/kubernetes/certificates/components/kubeScheduler/kubeAPIClient/kubeadm","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390),a=n(44349);const l={},d=void 0,u={},h=[];function p(e){const t={admonition:"admonition",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Certificate generation"}),"\n",(0,r.jsx)(c.A,{language:"bash",children:i.A`
  kubeadm init phase kubeconfig scheduler \\
    --config=${a.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,r.jsx)("h4",{children:"Kubeconfig permissions"}),"\n",(0,r.jsx)(c.A,{language:"bash",children:i.A`
  chown 65013:65013 ${a.M.kubernetesBaseFolderPath.value}/scheduler.conf
  chmod 0600 ${a.M.kubernetesBaseFolderPath.value}/scheduler.conf
`}),"\n",(0,r.jsxs)(t.admonition,{type:"note",children:[(0,r.jsx)(t.p,{children:"After executing the commands, we get the following output."}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
  #### Kube Scheduler certificate generation
  [kubeconfig] Writing "scheduler.conf" kubeconfig file
`})]})]})}function m(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(p,{...e})}):p(e)}},71918(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubeScheduler/kubeAPIClient/kubeconfig","title":"kubeconfig","description":"{dedent`","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubeScheduler/kubeAPIClient/kubeconfig.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubeScheduler/kubeAPIClient","slug":"/tech-docs/kubernetes/certificates/components/kubeScheduler/kubeAPIClient/kubeconfig","permalink":"/en/tech-docs/kubernetes/certificates/components/kubeScheduler/kubeAPIClient/kubeconfig","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){const t={p:"p",strong:"strong",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(a.A,{language:"bash",children:l.A`
      export CLUSTER_NAME="${c.M.clusterName.value}"
      export BASE_DOMAIN="${c.M.kubernetesBaseDomain.value}"
      export CLUSTER_DOMAIN="${c.M.kubernetesClusterDomain.value}"
      export FULL_HOST_NAME="${c.M.virtualMachineFullName.value}"
  `}),"\n",(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:"Kubeconfig creation instructions"})}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  kubectl config set-cluster kubernetes \\
    --certificate-authority="${i.$.kubernetesCA.crtPath}" \\
    --embed-certs=true \\
    --server=https://127.0.0.1:6443 \\
    --kubeconfig=${c.M.kubernetesBaseFolderPath.value}/scheduler.conf

  kubectl config set-credentials system:node:$\{FULL_HOST_NAME} \\
    --client-certificate=${i.$.kubernetesSchedulerClient.crtPath} \\
    --client-key=${i.$.kubernetesSchedulerClient.keyPath} \\
    --embed-certs=true \\
    --kubeconfig=${c.M.kubernetesBaseFolderPath.value}/scheduler.conf

  kubectl config set-context default \\
    --cluster=kubernetes \\
    --user=system:node:$\{FULL_HOST_NAME} \\
    --kubeconfig=${c.M.kubernetesBaseFolderPath.value}/scheduler.conf

  kubectl config use-context default \\
    --kubeconfig=${c.M.kubernetesBaseFolderPath.value}/scheduler.conf
`}),"\n",(0,r.jsx)("h4",{children:"Kubeconfig permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 65013:65013 ${c.M.kubernetesBaseFolderPath.value}/scheduler.conf
  chmod 0600 ${c.M.kubernetesBaseFolderPath.value}/scheduler.conf
`})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},63238(e,t,n){n.r(t),n.d(t,{assets:()=>b,contentTitle:()=>m,default:()=>g,frontMatter:()=>p,metadata:()=>s,toc:()=>f});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubeScheduler/kubeAPIClient/main","title":"main","description":"","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubeScheduler/kubeAPIClient/main.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubeScheduler/kubeAPIClient","slug":"/tech-docs/kubernetes/certificates/components/kubeScheduler/kubeAPIClient/main","permalink":"/en/tech-docs/kubernetes/certificates/components/kubeScheduler/kubeAPIClient/main","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(9792),c=n(59804),a=n(34170),l=n(58483),d=n(71918),u=n(21186),h=n(65742);const p={},m=void 0,b={},f=[...a.toc,...d.toc,...l.toc];function k(e){return(0,r.jsxs)(c.A,{groupId:"install-type",children:[(0,r.jsxs)(i.A,{value:"HardWay",children:[(0,r.jsx)(a.default,{}),(0,r.jsx)(d.default,{}),(0,r.jsx)(u.A,{method:"openssl",certPath:h.$.kubernetesSchedulerClient.crtPath,certDisplayName:"scheduler.conf",caDisplayName:"kubernetes"})]}),(0,r.jsxs)(i.A,{value:"Kubeadm",children:[(0,r.jsx)(l.default,{}),(0,r.jsx)(u.A,{method:"kubeadm",certDisplayName:"scheduler.conf",caDisplayName:"kubernetes"})]})]})}function g(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(k,{...e})}):k()}},34170(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubeScheduler/kubeAPIClient/openssl","title":"openssl","description":"Working directory","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubeScheduler/kubeAPIClient/openssl.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubeScheduler/kubeAPIClient","slug":"/tech-docs/kubernetes/certificates/components/kubeScheduler/kubeAPIClient/openssl","permalink":"/en/tech-docs/kubernetes/certificates/components/kubeScheduler/kubeAPIClient/openssl","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Working directory"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  mkdir -p ${c.M.kubernetesBaseFolderPath.value}/pki
  mkdir -p ${c.M.kubernetesBaseFolderPath.value}/openssl/csr
`}),"\n",(0,r.jsx)("h4",{children:"Configuration"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  cat <<EOF > ${i.$.kubernetesSchedulerClient.crtConf}
  [ req ]
  default_bits        = ${i.$.kubernetesSchedulerClient.keySize}
  prompt              = no
  default_md          = sha256
  distinguished_name  = dn

  [ dn ]
  CN = ${i.$.kubernetesSchedulerClient.cname}

  [ v3_ext ]
  authorityKeyIdentifier=keyid,issuer:always
  basicConstraints=critical,CA:FALSE
  keyUsage=critical,digitalSignature,keyEncipherment
  extendedKeyUsage=clientAuth
  EOF
`}),"\n",(0,r.jsx)("h4",{children:"Private key generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl genrsa \\
    -out ${i.$.kubernetesSchedulerClient.keyPath} ${i.$.kubernetesSchedulerClient.keySize}
`}),"\n",(0,r.jsx)("h4",{children:"CSR generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl req \\
    -new \\
    -key ${i.$.kubernetesSchedulerClient.keyPath} \\
    -out ${i.$.kubernetesSchedulerClient.csrPath} \\
    -config ${i.$.kubernetesSchedulerClient.crtConf}
`}),"\n",(0,r.jsx)("h4",{children:"CSR signing"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl x509 \\
    -req \\
    -days 365 \\
    -sha256 \\
    -outform PEM \\
    -CA ${i.$.kubernetesCA.crtPath} \\
    -CAkey ${i.$.kubernetesCA.keyPath} \\
    -CAcreateserial \\
    -in ${i.$.kubernetesSchedulerClient.csrPath} \\
    -out ${i.$.kubernetesSchedulerClient.crtPath} \\
    -extensions v3_ext \\
    -extfile ${i.$.kubernetesSchedulerClient.crtConf}
`})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m()}},32689(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>d,default:()=>m,frontMatter:()=>l,metadata:()=>s,toc:()=>h});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubeScheduler/kubeSchedulerServer/main","title":"main","description":"Purpose. The server certificate provides TLS for kube-scheduler HTTPS endpoints, including metrics.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubeScheduler/kubeSchedulerServer/main.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubeScheduler/kubeSchedulerServer","slug":"/tech-docs/kubernetes/certificates/components/kubeScheduler/kubeSchedulerServer/main","permalink":"/en/tech-docs/kubernetes/certificates/components/kubeScheduler/kubeSchedulerServer/main","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(73569),c=n(21186),a=n(65742);const l={},d=void 0,u={},h=[...i.toc];function p(e){const t={blockquote:"blockquote",p:"p",strong:"strong",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Purpose."})," The server certificate provides TLS for kube-scheduler HTTPS endpoints, including metrics."]}),"\n"]}),"\n",(0,r.jsx)(t.p,{children:"In Hard Way and kubeadm, run these commands as root on every control-plane node after creating or downloading the Kubernetes CA."}),"\n",(0,r.jsx)(i.default,{}),"\n",(0,r.jsx)(c.A,{method:"openssl",certPath:a.$.kubernetesSchedulerServer.crtPath,certDisplayName:"scheduler-server",caDisplayName:"kubernetes"})]})}function m(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(p,{...e})}):p(e)}},73569(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubeScheduler/kubeSchedulerServer/openssl","title":"openssl","description":"Environment variables","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubeScheduler/kubeSchedulerServer/openssl.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubeScheduler/kubeSchedulerServer","slug":"/tech-docs/kubernetes/certificates/components/kubeScheduler/kubeSchedulerServer/openssl","permalink":"/en/tech-docs/kubernetes/certificates/components/kubeScheduler/kubeSchedulerServer/openssl","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Environment variables"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  export CLUSTER_NAME="\${CLUSTER_NAME:-${c.M.clusterName.value}}"
`}),"\n",(0,r.jsx)("h4",{children:"Working directory"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  mkdir -p ${c.M.kubernetesBaseFolderPath.value}/pki
  mkdir -p ${c.M.kubernetesBaseFolderPath.value}/openssl/csr
`}),"\n",(0,r.jsx)("h4",{children:"Configuration"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  cat <<EOF > ${i.$.kubernetesSchedulerServer.crtConf}
  [ req ]
  default_bits        = ${i.$.kubernetesSchedulerServer.keySize}
  prompt              = no
  default_md          = sha256
  distinguished_name  = dn
  req_extensions      = req_ext

  [ req_ext ]
  subjectAltName = @alt_names

  [ alt_names ]
  DNS.1 = \${CLUSTER_NAME}-scheduler
  DNS.2 = \${CLUSTER_NAME}-scheduler.kube-system
  DNS.3 = \${CLUSTER_NAME}-scheduler.kube-system.svc
  DNS.4 = \${CLUSTER_NAME}-scheduler.kube-system.svc.cluster.local
  IP.1  = 127.0.0.1

  [ dn ]
  CN = "${i.$.kubernetesSchedulerServer.cname}"

  [ v3_ext ]
  keyUsage=critical,keyEncipherment,dataEncipherment
  extendedKeyUsage=serverAuth
  subjectAltName=@alt_names
  EOF
`}),"\n",(0,r.jsx)("h4",{children:"Private key generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl genrsa \\
    -out ${i.$.kubernetesSchedulerServer.keyPath} ${i.$.kubernetesSchedulerServer.keySize}
`}),"\n",(0,r.jsx)("h4",{children:"Private key permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 65013:65013 ${i.$.kubernetesSchedulerServer.keyPath}
  chmod 0600 ${i.$.kubernetesSchedulerServer.keyPath}
`}),"\n",(0,r.jsx)("h4",{children:"CSR generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl req \\
    -new \\
    -key ${i.$.kubernetesSchedulerServer.keyPath} \\
    -out ${i.$.kubernetesSchedulerServer.csrPath} \\
    -config ${i.$.kubernetesSchedulerServer.crtConf}
`}),"\n",(0,r.jsx)("h4",{children:"CSR signing"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl x509 \\
    -req \\
    -days 365 \\
    -sha256 \\
    -outform PEM \\
    -CA ${i.$.kubernetesCA.crtPath} \\
    -CAkey ${i.$.kubernetesCA.keyPath} \\
    -CAcreateserial \\
    -in ${i.$.kubernetesSchedulerServer.csrPath} \\
    -out ${i.$.kubernetesSchedulerServer.crtPath} \\
    -extensions v3_ext \\
    -extfile ${i.$.kubernetesSchedulerServer.crtConf}
`}),"\n",(0,r.jsx)("h4",{children:"Certificate permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 0:0 ${i.$.kubernetesSchedulerServer.crtPath}
  chmod 0644 ${i.$.kubernetesSchedulerServer.crtPath}
`})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m()}},75246(e,t,n){n.r(t),n.d(t,{assets:()=>l,contentTitle:()=>a,default:()=>h,frontMatter:()=>c,metadata:()=>s,toc:()=>d});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubeScheduler/main","title":"main","description":"","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubeScheduler/main.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubeScheduler","slug":"/tech-docs/kubernetes/certificates/components/kubeScheduler/main","permalink":"/en/tech-docs/kubernetes/certificates/components/kubeScheduler/main","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(63238);const c={},a=void 0,l={},d=[...i.toc];function u(e){return(0,r.jsx)(i.default,{})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(u,{...e})}):u()}},29484(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>d,default:()=>m,frontMatter:()=>l,metadata:()=>s,toc:()=>h});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubelet/kubeAPIClient/kubeadm","title":"kubeadm","description":"Certificate generation","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubelet/kubeAPIClient/kubeadm.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubelet/kubeAPIClient","slug":"/tech-docs/kubernetes/certificates/components/kubelet/kubeAPIClient/kubeadm","permalink":"/en/tech-docs/kubernetes/certificates/components/kubelet/kubeAPIClient/kubeadm","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390),a=n(44349);const l={},d=void 0,u={},h=[];function p(e){const t={a:"a",admonition:"admonition",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Certificate generation"}),"\n",(0,r.jsx)(c.A,{language:"bash",children:i.A`
  kubeadm init phase kubeconfig kubelet \\
    --config=${a.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,r.jsxs)(t.admonition,{type:"note",children:[(0,r.jsx)(t.p,{children:"After executing the commands, we get the following output."}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
  #### Certificate generation
  [kubeconfig] Writing "kubelet.conf" kubeconfig file
`})]}),"\n",(0,r.jsxs)(t.p,{children:["At this step, kubeadm generates the initial kubelet client kubeconfig. Finish enabling rotation after the initial control plane starts and the kubelet acquires its rotatable client certificate. ",(0,r.jsx)(t.a,{href:"/tech-docs/kubernetes/components/kubelet/all-kubelet-start",children:"Starting kubelet and enabling client certificate rotation"})]})]})}function m(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(p,{...e})}):p(e)}},35132(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubelet/kubeAPIClient/kubeconfig","title":"kubeconfig","description":"{dedent`","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubelet/kubeAPIClient/kubeconfig.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubelet/kubeAPIClient","slug":"/tech-docs/kubernetes/certificates/components/kubelet/kubeAPIClient/kubeconfig","permalink":"/en/tech-docs/kubernetes/certificates/components/kubelet/kubeAPIClient/kubeconfig","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){const t={p:"p",strong:"strong",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(a.A,{language:"bash",children:l.A`
  export CLUSTER_NAME="${c.M.clusterName.value}"
  export BASE_DOMAIN="${c.M.kubernetesBaseDomain.value}"
  export CLUSTER_DOMAIN="${c.M.kubernetesClusterDomain.value}"
  export FULL_HOST_NAME="${c.M.virtualMachineFullName.value}"
`}),"\n",(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:"Kubeconfig creation instructions"})}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  kubectl config set-cluster kubernetes \\
    --certificate-authority="${i.$.kubernetesCA.crtPath}" \\
    --embed-certs=true \\
    --server=https://127.0.0.1:6443 \\
    --kubeconfig=${c.M.kubernetesBaseFolderPath.value}/kubelet.conf

  kubectl config set-credentials system:node:$\{FULL_HOST_NAME} \\
    --client-certificate=${i.$.kubeletClient.crtPath} \\
    --client-key=${i.$.kubeletClient.keyPath} \\
    --embed-certs=true \\
    --kubeconfig=${c.M.kubernetesBaseFolderPath.value}/kubelet.conf

  kubectl config set-context default \\
    --cluster=kubernetes \\
    --user=system:node:$\{FULL_HOST_NAME} \\
    --kubeconfig=${c.M.kubernetesBaseFolderPath.value}/kubelet.conf

  kubectl config use-context default \\
    --kubeconfig=${c.M.kubernetesBaseFolderPath.value}/kubelet.conf
`})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},70414(e,t,n){n.r(t),n.d(t,{assets:()=>b,contentTitle:()=>m,default:()=>g,frontMatter:()=>p,metadata:()=>s,toc:()=>f});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubelet/kubeAPIClient/main","title":"main","description":"","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubelet/kubeAPIClient/main.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubelet/kubeAPIClient","slug":"/tech-docs/kubernetes/certificates/components/kubelet/kubeAPIClient/main","permalink":"/en/tech-docs/kubernetes/certificates/components/kubelet/kubeAPIClient/main","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(9792),c=n(59804),a=n(6242),l=n(29484),d=n(35132),u=n(21186),h=n(65742);const p={},m=void 0,b={},f=[...a.toc,...d.toc,...l.toc];function k(e){return(0,r.jsxs)(c.A,{groupId:"install-type",children:[(0,r.jsxs)(i.A,{value:"HardWay",children:[(0,r.jsx)(a.default,{}),(0,r.jsx)(d.default,{}),(0,r.jsx)(u.A,{method:"openssl",certPath:h.$.kubeletCurrentClient.crtPath,certDisplayName:"kubelet-client-current",caDisplayName:"kubernetes"})]}),(0,r.jsxs)(i.A,{value:"Kubeadm",children:[(0,r.jsx)(l.default,{}),(0,r.jsx)(u.A,{method:"kubeadm",certDisplayName:"kubelet-client-current",caDisplayName:"kubernetes"})]})]})}function g(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(k,{...e})}):k()}},6242(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubelet/kubeAPIClient/openssl","title":"openssl","description":"Environment variables","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubelet/kubeAPIClient/openssl.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubelet/kubeAPIClient","slug":"/tech-docs/kubernetes/certificates/components/kubelet/kubeAPIClient/openssl","permalink":"/en/tech-docs/kubernetes/certificates/components/kubelet/kubeAPIClient/openssl","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Environment variables"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  export CLUSTER_NAME=${c.M.clusterName.value}
  export BASE_DOMAIN=${c.M.kubernetesBaseDomain.value}
  export CLUSTER_DOMAIN=${c.M.kubernetesClusterDomain.value}
  export FULL_HOST_NAME=${c.M.virtualMachineFullName.value}
`}),"\n",(0,r.jsx)("h4",{children:"Working directory"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  mkdir -p ${c.M.kubernetesBaseFolderPath.value}/pki
  mkdir -p ${c.M.kubernetesBaseFolderPath.value}/openssl/csr
  mkdir -p ${c.M.kuberneteKubeletFolderPath.value}/pki
`}),"\n",(0,r.jsx)("h4",{children:"Configuration"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  cat <<EOF > ${i.$.kubeletClient.crtConf}
  [ req ]
  default_bits        = ${i.$.kubeletClient.keySize}
  prompt              = no
  default_md          = sha256
  distinguished_name  = dn

  [ dn ]
  CN = system:node:$\{FULL_HOST_NAME}
  O  = system:nodes

  [ v3_ext ]
  authorityKeyIdentifier=keyid,issuer:always
  basicConstraints=critical,CA:FALSE
  keyUsage=critical,digitalSignature,keyEncipherment
  extendedKeyUsage=clientAuth
  EOF
`}),"\n",(0,r.jsx)("h4",{children:"Private key generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl genrsa \\
    -out ${i.$.kubeletClient.keyPath} ${i.$.kubeletClient.keySize}
`}),"\n",(0,r.jsx)("h4",{children:"CSR generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl req \\
    -new \\
    -key ${i.$.kubeletClient.keyPath} \\
    -out ${i.$.kubeletClient.csrPath} \\
    -config ${i.$.kubeletClient.crtConf}
`}),"\n",(0,r.jsx)("h4",{children:"CSR signing"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl x509 \\
    -req \\
    -days 365 \\
    -sha256 \\
    -outform PEM \\
    -CA ${i.$.kubernetesCA.crtPath} \\
    -CAkey ${i.$.kubernetesCA.keyPath} \\
    -CAcreateserial \\
    -in ${i.$.kubeletClient.csrPath} \\
    -out ${i.$.kubeletClient.crtPath} \\
    -extensions v3_ext \\
    -extfile ${i.$.kubeletClient.crtConf}
`}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  KUBELET_CERT_FILE="${i.$.kubeletNowClient.crtPath}"
  cat ${i.$.kubeletClient.crtPath} ${i.$.kubeletClient.keyPath} >> "$KUBELET_CERT_FILE"
  ln -s "$KUBELET_CERT_FILE" ${i.$.kubeletCurrentClient.crtPath}
`})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m()}},87450(e,t,n){n.d(t,{Ay:()=>l});var s=n(74848),r=n(28453),o=n(57390),i=n(84146),c=n(44349);function a(e){const t={a:"a",code:"code",p:"p",...(0,r.R)(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(t.p,{children:["After the node registers, find its ",(0,s.jsx)(t.code,{children:"Pending"})," request with signer ",(0,s.jsx)(t.code,{children:"kubernetes.io/kubelet-serving"}),". Set the request and node names, then check that the requestor is ",(0,s.jsx)(t.code,{children:"system:node:<node-name>"})," and that the requested DNS names and IP addresses in the SAN match that node. If Cloud Controller Manager assigns node addresses, wait for the ",(0,s.jsx)(t.code,{children:"Node"})," object to show them."]}),"\n",(0,s.jsx)(o.A,{language:"bash",children:i.A`
  CSR_KUBECONFIG=${c.M.kubernetesBaseFolderPath.value}/super-admin.conf
  kubectl --kubeconfig="$CSR_KUBECONFIG" get csr

  CSR_NAME='csr-xxxxx'
  NODE_NAME='worker-1'
  kubectl --kubeconfig="$CSR_KUBECONFIG" get csr "$CSR_NAME" -o wide
  kubectl --kubeconfig="$CSR_KUBECONFIG" get csr "$CSR_NAME" -o jsonpath='{.spec.request}' |
    base64 -d | openssl req -noout -text
  kubectl --kubeconfig="$CSR_KUBECONFIG" get node "$NODE_NAME" -o jsonpath='{.status.addresses}'
`}),"\n",(0,s.jsxs)(t.p,{children:["Approve the verified request and wait for Kubernetes to issue the certificate. The kubelet submits a new request at rotation time. With kubeadm\u2019s built-in approval rules, serving requests need manual approval. ",(0,s.jsx)(t.a,{href:"https://v1-34.docs.kubernetes.io/docs/tasks/administer-cluster/kubeadm/kubeadm-certs/#enabling-signed-kubelet-serving-certificates",children:"Kubelet serving certificates"})]}),"\n",(0,s.jsx)(o.A,{language:"bash",children:i.A`
  kubectl --kubeconfig="$CSR_KUBECONFIG" certificate approve "$CSR_NAME"
  kubectl --kubeconfig="$CSR_KUBECONFIG" get csr "$CSR_NAME"
`})]})}function l(e={}){const{wrapper:t}={...(0,r.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(a,{...e})}):a(e)}n.d(t,["RM",0,[]])},1359(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>d,default:()=>m,frontMatter:()=>l,metadata:()=>s,toc:()=>h});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubelet/kubeletServer/kubeadm","title":"kubeadm","description":"In this lab, the kubelet requests a signed serving certificate through the Kubernetes API. The active config-custom.yaml sets serverTLSBootstrap. Kubernetes enables RotateKubeletServerCertificate by default. Kubelet configuration","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubelet/kubeletServer/kubeadm.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubelet/kubeletServer","slug":"/tech-docs/kubernetes/certificates/components/kubelet/kubeletServer/kubeadm","permalink":"/en/tech-docs/kubernetes/certificates/components/kubelet/kubeletServer/kubeadm","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(57390),c=n(84146),a=n(87450);const l={},d=void 0,u={},h=[...a.RM];function p(e){const t={a:"a",code:"code",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.p,{children:["In this lab, the kubelet requests a signed serving certificate through the Kubernetes API. The active ",(0,r.jsx)(t.code,{children:"config-custom.yaml"})," sets ",(0,r.jsx)(t.code,{children:"serverTLSBootstrap"}),". Kubernetes enables ",(0,r.jsx)(t.code,{children:"RotateKubeletServerCertificate"})," by default. ",(0,r.jsx)(t.a,{href:"/tech-docs/kubernetes/components/kubelet/lifecycleSettings",children:"Kubelet configuration"})]}),"\n",(0,r.jsx)(i.A,{language:"yaml",children:c.A`
  serverTLSBootstrap: true
`}),"\n",(0,r.jsx)(a.Ay,{})]})}function m(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(p,{...e})}):p(e)}},34641(e,t,n){n.r(t),n.d(t,{assets:()=>m,contentTitle:()=>p,default:()=>k,frontMatter:()=>h,metadata:()=>s,toc:()=>b});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubelet/kubeletServer/main","title":"main","description":"Purpose: kubelet server certificate for TLS on port 10250. Presented when kube-apiserver and other clients connect to the kubelet API. Signed by kubernetes-ca.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubelet/kubeletServer/main.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubelet/kubeletServer","slug":"/tech-docs/kubernetes/certificates/components/kubelet/kubeletServer/main","permalink":"/en/tech-docs/kubernetes/certificates/components/kubelet/kubeletServer/main","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(9792),c=n(59804),a=n(80281),l=n(1359),d=n(21186),u=n(65742);const h={},p=void 0,m={},b=[...a.toc,...l.toc];function f(e){const t={blockquote:"blockquote",p:"p",strong:"strong",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Purpose:"})," kubelet server certificate for TLS on port 10250. Presented when kube-apiserver and other clients connect to the kubelet API. Signed by ",(0,r.jsx)(t.strong,{children:"kubernetes-ca"}),"."]}),"\n"]}),"\n",(0,r.jsxs)(c.A,{groupId:"install-type",children:[(0,r.jsxs)(i.A,{value:"HardWay",children:[(0,r.jsx)(a.default,{}),(0,r.jsx)(d.A,{method:"openssl",certPath:u.$.kubeletServer.crtPath,certDisplayName:"kubelet-server-current",caDisplayName:"kubernetes"})]}),(0,r.jsxs)(i.A,{value:"Kubeadm",children:[(0,r.jsx)(l.default,{}),(0,r.jsx)(d.A,{method:"kubeadm",certDisplayName:"kubelet-server-current",caDisplayName:"kubernetes"})]})]})]})}function k(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(f,{...e})}):f(e)}},80281(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/components/kubelet/kubeletServer/openssl","title":"openssl","description":"Environment variables","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/components/kubelet/kubeletServer/openssl.mdx","sourceDirName":"tech-docs/kubernetes/certificates/components/kubelet/kubeletServer","slug":"/tech-docs/kubernetes/certificates/components/kubelet/kubeletServer/openssl","permalink":"/en/tech-docs/kubernetes/certificates/components/kubelet/kubeletServer/openssl","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Environment variables"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
      export CLUSTER_NAME=${c.M.clusterName.value}
      export BASE_DOMAIN=${c.M.kubernetesBaseDomain.value}
      export CLUSTER_DOMAIN=${c.M.kubernetesClusterDomain.value}
      export FULL_HOST_NAME=${c.M.virtualMachineFullName.value}
      export MACHINE_LOCAL_ADDRESS=${c.M.virtualMachineLocalAddress.value}
  `}),"\n",(0,r.jsx)("h4",{children:"Working directory"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
      mkdir -p ${c.M.kubernetesBaseFolderPath.value}/pki
      mkdir -p ${c.M.kubernetesBaseFolderPath.value}/openssl/csr
      mkdir -p ${c.M.kuberneteKubeletFolderPath.value}/pki
  `}),"\n",(0,r.jsx)("h4",{children:"Configuration"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  cat <<EOF > ${i.$.kubeletServer.crtConf}
  [ req ]
  prompt              = no
  default_md          = sha256
  distinguished_name  = dn
  req_extensions      = req_ext

  [ req_ext ]
  subjectAltName = @alt_names

  [ alt_names ]
  DNS.1 = $\{FULL_HOST_NAME}
  IP.1  = $\{MACHINE_LOCAL_ADDRESS}

  [ dn ]
  CN = system:node:$\{FULL_HOST_NAME}
  O  = system:nodes

  [ v3_ext ]
  authorityKeyIdentifier=keyid,issuer:always
  basicConstraints=critical,CA:FALSE
  keyUsage=critical,digitalSignature
  extendedKeyUsage=serverAuth
  subjectAltName=@alt_names
  EOF
`}),"\n",(0,r.jsx)("h4",{children:"Private key generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl genpkey -algorithm EC -pkeyopt ec_paramgen_curve:prime256v1 \\
    -out ${i.$.kubeletServer.keyPath}
`}),"\n",(0,r.jsx)("h4",{children:"CSR generation"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl req \\
  -new \\
  -key ${i.$.kubeletServer.keyPath} \\
  -out ${i.$.kubeletServer.csrPath} \\
  -config ${i.$.kubeletServer.crtConf}
`}),"\n",(0,r.jsx)("h4",{children:"CSR signing"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  openssl x509 \\
    -req \\
    -days 365 \\
    -sha256 \\
    -outform PEM \\
    -CA ${i.$.kubernetesCA.crtPath} \\
    -CAkey ${i.$.kubernetesCA.keyPath} \\
    -CAcreateserial \\
    -in ${i.$.kubeletServer.csrPath} \\
    -out ${i.$.kubeletServer.crtPath} \\
    -extensions v3_ext \\
    -extfile ${i.$.kubeletServer.crtConf}
`}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  KUBELET_CERT_FILE="${i.$.kubeletNowServer.crtPath}"
  cat ${i.$.kubeletServer.crtPath} ${i.$.kubeletServer.keyPath} >> "$KUBELET_CERT_FILE"
  ln -s "$KUBELET_CERT_FILE" ${i.$.kubeletCurrentServer.crtPath}
`})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m()}},17861(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/examination/all-examination","title":"5.2.2.5. Verification","description":"This section covers the verification of the correctness of created certificates and keys, as well as the correspondence between them. This is important for eliminating errors before launching Kubernetes components.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/examination/allExaminationComponent.mdx","sourceDirName":"tech-docs/kubernetes/certificates/examination","slug":"/tech-docs/kubernetes/certificates/examination/all-examination","permalink":"/en/tech-docs/kubernetes/certificates/examination/all-examination","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{"id":"all-examination","title":"5.2.2.5. Verification"},"sidebar":"techDocs","previous":{"title":"5.2.2.4. \u0421\u0435\u0440\u0432\u0438\u0441 \u0410\u043a\u043a\u0430\u0443\u043d\u0442","permalink":"/en/tech-docs/kubernetes/certificates/service-account/all-service-account"},"next":{"title":"5.2.3.1. \u0418\u043d\u0438\u0446\u0438\u0430\u043b\u0438\u0437\u0430\u0446\u0438\u044f","permalink":"/en/tech-docs/kubernetes/k8s-init"}}');var r=n(74848),o=n(28453),i=n(85517),c=n(16085),a=n(9792),l=n(59804);const d={id:"all-examination",title:"5.2.2.5. Verification"},u=void 0,h={},p=[...c.toc,...i.toc];function m(e){const t={blockquote:"blockquote",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"This section covers the verification of the correctness of created certificates and keys, as well as the correspondence between them. This is important for eliminating errors before launching Kubernetes components."}),"\n"]}),"\n",(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Certificate block verification"}),(0,r.jsx)("p",{className:"obligatory-note-green",children:"\u25cf Optional"})]})}),(0,r.jsxs)(l.A,{groupId:"install-type",children:[(0,r.jsx)(a.A,{value:"HardWay",children:(0,r.jsx)(c.default,{})}),(0,r.jsx)(a.A,{value:"Kubeadm",children:(0,r.jsx)(i.default,{})})]})]})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},85517(e,t,n){n.r(t),n.d(t,{assets:()=>d,contentTitle:()=>l,default:()=>p,frontMatter:()=>a,metadata:()=>s,toc:()=>u});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/examination/examinationKubeadmComponent","title":"examinationKubeadmComponent","description":"After configuring the certificates, it is recommended to verify their correctness using Kubeadm","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/examination/examinationKubeadmComponent.mdx","sourceDirName":"tech-docs/kubernetes/certificates/examination","slug":"/tech-docs/kubernetes/certificates/examination/examinationKubeadmComponent","permalink":"/en/tech-docs/kubernetes/certificates/examination/examinationKubeadmComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(57390),c=n(84146);const a={},l=void 0,d={},u=[];function h(e){const t={admonition:"admonition",blockquote:"blockquote",code:"code",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["After configuring the certificates, it is recommended to verify their correctness using ",(0,r.jsx)(t.code,{children:"Kubeadm"})]}),"\n"]}),"\n",(0,r.jsx)(i.A,{language:"bash",children:c.A`
  kubeadm certs check-expiration
`}),"\n",(0,r.jsx)(t.admonition,{title:"Note",type:"warning",children:(0,r.jsx)(i.A,{language:"bash",children:c.A`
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
`})})]})}function p(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(h,{...e})}):h(e)}},16085(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>d,default:()=>m,frontMatter:()=>l,metadata:()=>s,toc:()=>h});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/examination/examinationOpensslComponent","title":"examinationOpensslComponent","description":"Prepare the certificate report script before checking the certificates and kubeconfigs.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/examination/examinationOpensslComponent.mdx","sourceDirName":"tech-docs/kubernetes/certificates/examination","slug":"/tech-docs/kubernetes/certificates/examination/examinationOpensslComponent","permalink":"/en/tech-docs/kubernetes/certificates/examination/examinationOpensslComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(57390),c=n(84146),a=n(44349);const l={},d=void 0,u={},h=[];function p(e){const t={a:"a",admonition:"admonition",blockquote:"blockquote",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.a,{href:"/tech-docs/kubernetes/certificates/center-authority/all-ca#certificate-report",children:"Prepare the certificate report script"})," before checking the certificates and kubeconfigs."]}),"\n"]}),"\n",(0,r.jsx)("h4",{children:"Running the script for all certificates/kubeconfigs"}),"\n",(0,r.jsx)(i.A,{language:"bash",children:c.A`
    ${a.M.kubernetesBaseFolderPath.value}/openssl/cert-report.sh
  `}),"\n",(0,r.jsx)(t.admonition,{title:"Note",type:"warning",children:(0,r.jsx)(i.A,{language:"bash",children:c.A`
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
`})}),"\n",(0,r.jsx)("h4",{children:"Running the script for a single certificate/kubeconfig"}),"\n",(0,r.jsx)(i.A,{language:"bash",children:c.A`
    ${a.M.kubernetesBaseFolderPath.value}/openssl/cert-report.sh ${a.M.kubernetesBaseFolderPath.value}/pki/ca.crt
  `}),"\n",(0,r.jsx)(t.admonition,{title:"Note",type:"warning",children:(0,r.jsx)(i.A,{language:"bash",children:c.A`
  CERTIFICATE                EXPIRES                  RESIDUAL TIME   CERTIFICATE AUTHORITY   EXTERNALLY MANAGED


  CERTIFICATE AUTHORITY   EXPIRES                  RESIDUAL TIME   EXTERNALLY MANAGED
  ca                      Oct 20, 2034 22:04 UTC   9y              no
`})})]})}function m(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(p,{...e})}):p(e)}},59373(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>d,default:()=>m,frontMatter:()=>l,metadata:()=>s,toc:()=>h});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/service-account/all-service-account","title":"5.2.2.4. Service Account","description":"In Kubernetes, ServiceAccount is a mechanism that allows applications within the cluster to authenticate when accessing the API server.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/service-account/allServiceAccountComponent.mdx","sourceDirName":"tech-docs/kubernetes/certificates/service-account","slug":"/tech-docs/kubernetes/certificates/service-account/all-service-account","permalink":"/en/tech-docs/kubernetes/certificates/service-account/all-service-account","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{"id":"all-service-account","title":"5.2.2.4. Service Account"},"sidebar":"techDocs","previous":{"title":"5.2.2.3. Kubeconfigs","permalink":"/en/tech-docs/kubernetes/certificates/components/all-kubeconfigs"},"next":{"title":"5.2.2.5. \u041f\u0440\u043e\u0432\u0435\u0440\u043a\u0430","permalink":"/en/tech-docs/kubernetes/certificates/examination/all-examination"}}');var r=n(74848),o=n(28453),i=n(61866),c=n(9792),a=n(59804);const l={id:"all-service-account",title:"5.2.2.4. Service Account"},d=void 0,u={},h=[...i.toc];function p(e){const t={a:"a",admonition:"admonition",blockquote:"blockquote",code:"code",li:"li",p:"p",strong:"strong",ul:"ul",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["In Kubernetes, ",(0,r.jsx)(t.code,{children:"ServiceAccount"})," is a mechanism that allows applications within the cluster to authenticate when accessing the API server.\nThe private key specified in ",(0,r.jsx)(t.code,{children:"kube-apiserver"})," and ",(0,r.jsx)(t.code,{children:"kube-controller-manager"})," is used for ",(0,r.jsx)(t.strong,{children:"signing tokens"})," of these accounts. This ensures ",(0,r.jsx)(t.strong,{children:"secure and verifiable"})," interaction between services and provides the ability for ",(0,r.jsx)(t.strong,{children:"granular access control"}),"."]}),"\n"]}),"\n",(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["This section creates or connects the key used by Kubernetes to sign ",(0,r.jsx)(t.code,{children:"ServiceAccount"})," tokens."]}),"\n"]}),"\n",(0,r.jsxs)(a.A,{groupId:"phase",children:[(0,r.jsx)(c.A,{value:"init",label:"Init",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Creating ServiceAccount signing key"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(i.default,{})]})}),(0,r.jsx)(c.A,{value:"join",label:"Join",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Connecting ServiceAccount signing key"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsxs)(t.admonition,{title:"Note",type:"warning",children:[(0,r.jsxs)(t.p,{children:["The ",(0,r.jsx)(t.code,{children:"join"})," phase ",(0,r.jsx)(t.strong,{children:"does not generate a key"}),", but uses the key obtained through the CA download phase."]}),(0,r.jsx)(t.p,{children:"Make sure you have completed the step:"}),(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsx)(t.li,{children:(0,r.jsx)(t.a,{href:"/tech-docs/kubernetes/certificates/center-authority/all-ca",children:"CA Download"})}),"\n"]})]})]})})]})]})}function m(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(p,{...e})}):p(e)}},61866(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/service-account/serviceAccountComponent","title":"serviceAccountComponent","description":"","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/service-account/serviceAccountComponent.mdx","sourceDirName":"tech-docs/kubernetes/certificates/service-account","slug":"/tech-docs/kubernetes/certificates/service-account/serviceAccountComponent","permalink":"/en/tech-docs/kubernetes/certificates/service-account/serviceAccountComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(9792),c=n(59804),a=n(12868),l=n(99767);const d={},u=void 0,h={},p=[...a.toc,...l.toc];function m(e){return(0,r.jsxs)(c.A,{groupId:"install-type",children:[(0,r.jsx)(i.A,{value:"HardWay",children:(0,r.jsx)(a.default,{})}),(0,r.jsx)(i.A,{value:"Kubeadm",children:(0,r.jsx)(l.default,{})})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m()}},12868(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>d,default:()=>m,frontMatter:()=>l,metadata:()=>s,toc:()=>h});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/service-account/serviceAccountHardWayComponent","title":"serviceAccountHardWayComponent","description":"{dedent`","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/service-account/serviceAccountHardWayComponent.mdx","sourceDirName":"tech-docs/kubernetes/certificates/service-account","slug":"/tech-docs/kubernetes/certificates/service-account/serviceAccountHardWayComponent","permalink":"/en/tech-docs/kubernetes/certificates/service-account/serviceAccountHardWayComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(57390),c=n(84146),a=n(65742);const l={},d=void 0,u={},h=[];function p(e){return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(i.A,{language:"bash",children:c.A`
  openssl genpkey \\
    -algorithm RSA \\
    -out ${a.$.kubernetesSA.keyPath} \\
    -pkeyopt rsa_keygen_bits:2048
`}),"\n",(0,r.jsx)("h4",{children:"Private Key Permissions"}),"\n",(0,r.jsx)(i.A,{language:"bash",children:c.A`
  chown 0:65020 ${a.$.kubernetesSA.keyPath}
  chmod 0640 ${a.$.kubernetesSA.keyPath}
`}),"\n",(0,r.jsx)(i.A,{language:"bash",children:c.A`
  openssl rsa \\
    -pubout \\
    -in ${a.$.kubernetesSA.keyPath} \\
    -out ${a.$.kubernetesSA.crtPath}
`}),"\n",(0,r.jsx)("h4",{children:"Public Key Permissions"}),"\n",(0,r.jsx)(i.A,{language:"bash",children:c.A`
  chown 0:0 ${a.$.kubernetesSA.crtPath}
  chmod 0644 ${a.$.kubernetesSA.crtPath}
`})]})}function m(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(p,{...e})}):p()}},99767(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/certificates/service-account/serviceAccountKubeadmComponent","title":"serviceAccountKubeadmComponent","description":"{dedent`","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/certificates/service-account/serviceAccountKubeadmComponent.mdx","sourceDirName":"tech-docs/kubernetes/certificates/service-account","slug":"/tech-docs/kubernetes/certificates/service-account/serviceAccountKubeadmComponent","permalink":"/en/tech-docs/kubernetes/certificates/service-account/serviceAccountKubeadmComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(65742),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){const t={admonition:"admonition",blockquote:"blockquote",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(a.A,{language:"bash",children:l.A`
  kubeadm init phase certs sa \\
    --config=${c.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,r.jsx)("h4",{children:"ServiceAccount Key Permissions"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  chown 0:65020 ${i.$.kubernetesSA.keyPath}
  chmod 0640 ${i.$.kubernetesSA.keyPath}
  chown 0:0 ${i.$.kubernetesSA.crtPath}
  chmod 0644 ${i.$.kubernetesSA.crtPath}
`}),"\n",(0,r.jsxs)(t.admonition,{title:"Command output",type:"note",children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"After executing the commands, we get the following output."}),"\n"]}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
  #### Kube API certificate generation
  [certs] Generating "sa" key and public key
`})]})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},54084(e,t,n){n.d(t,{Ay:()=>l});var s=n(74848),r=n(28453),o=n(44349),i=n(57390),c=n(84146);function a(e){const t={admonition:"admonition",p:"p",...(0,r.R)(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(t.admonition,{title:"Warning",type:"danger",children:(0,s.jsx)(t.p,{children:"Please note: during the Join phase, you cannot choose which manifests to generate \u2014 kubeadm creates all of them at once, in full."})}),"\n",(0,s.jsx)("h4",{children:"Manifest generation"}),"\n",(0,s.jsx)(i.A,{language:"bash",children:c.A`
  kubeadm join phase control-plane-prepare control-plane \\
    --config=${o.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,s.jsx)(t.admonition,{type:"note",children:(0,s.jsx)(i.A,{language:"bash",children:c.A`
  [preflight] Reading configuration from the cluster...
  [preflight] FYI: You can look at this config file with 'kubectl -n kube-system get cm kubeadm-config -o yaml'
  [control-plane] Using manifest folder "/etc/kubernetes/manifests"
  [control-plane] Creating static Pod manifest for "kube-apiserver"
  [control-plane] Creating static Pod manifest for "kube-controller-manager"
  [control-plane] Creating static Pod manifest for "kube-scheduler"
`})})]})}function l(e={}){const{wrapper:t}={...(0,r.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(a,{...e})}):a(e)}n.d(t,["RM",0,[]])},39402(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/all-components-ready","title":"5.2.1.5. Verification","description":"This section describes the process of verifying the readiness of Kubernetes components before cluster initialization or joining new nodes.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/allComponentsReadyComponent.mdx","sourceDirName":"tech-docs/kubernetes/components","slug":"/tech-docs/kubernetes/components/all-components-ready","permalink":"/en/tech-docs/kubernetes/components/all-components-ready","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{"id":"all-components-ready","title":"5.2.1.5. Verification"},"sidebar":"techDocs","previous":{"title":"5.2.1.4. \u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0430 SP","permalink":"/en/tech-docs/kubernetes/components/all-static-pods-cp"},"next":{"title":"5.2.2. All certificates","permalink":"/en/tech-docs/kubernetes/certificates/all-certificates"}}');var r=n(74848),o=n(28453),i=n(59804),c=n(9792),a=n(74794),l=n(96806);const d={id:"all-components-ready",title:"5.2.1.5. Verification"},u=void 0,h={},p=[...a.toc,...l.toc];function m(e){const t={blockquote:"blockquote",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"This section describes the process of verifying the readiness of Kubernetes components before cluster initialization or joining new nodes."}),"\n"]}),"\n",(0,r.jsxs)(i.A,{groupId:"phase",children:[(0,r.jsx)(c.A,{value:"init",label:"Init",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Component readiness verification"}),(0,r.jsx)("p",{className:"obligatory-note-green",children:"\u25cf Optional"})]})}),(0,r.jsx)(a.default,{})]})}),(0,r.jsx)(c.A,{value:"join",label:"Join",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Component readiness verification"}),(0,r.jsx)("p",{className:"obligatory-note-green",children:"\u25cf Optional"})]})}),(0,r.jsx)(l.default,{})]})})]})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},39097(e,t,n){n.r(t),n.d(t,{assets:()=>C,contentTitle:()=>A,default:()=>N,frontMatter:()=>v,metadata:()=>s,toc:()=>P});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/all-install-cp","title":"5.2.1.2. Software Installation","description":"This section describes the installation process for the core components required for a Kubernetes cluster.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/allInstallComponentCP.mdx","sourceDirName":"tech-docs/kubernetes/components","slug":"/tech-docs/kubernetes/components/all-install-cp","permalink":"/en/tech-docs/kubernetes/components/all-install-cp","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{"id":"all-install-cp","title":"5.2.1.2. Software Installation"},"sidebar":"techDocs","previous":{"title":"5.2.1.1. \u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0430 \u041e\u0421","permalink":"/en/tech-docs/kubernetes/setup-environments/os-setup-cp"},"next":{"title":"5.2.1.3. \u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0430 \u041f\u041e","permalink":"/en/tech-docs/kubernetes/components/all-setup-cp"}}');var r=n(74848),o=n(28453),i=n(88193),c=n(86855),a=n(17698),l=n(46140),d=n(19417),u=n(96569),h=n(81127),p=n(8897),m=n(58041),b=n(94488),f=n(2320),k=n(82121),g=n(6284),x=n(97725),j=n(9792),y=n(59804);const v={id:"all-install-cp",title:"5.2.1.2. Software Installation"},A=void 0,C={},P=[...a.toc,...l.toc,...i.toc,...c.toc,...d.toc,...u.toc,...g.toc,...x.toc,...h.toc,...p.toc,...m.toc,...b.toc,...f.toc,...k.toc];function $(e){const t={blockquote:"blockquote",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"This section describes the installation process for the core components required for a Kubernetes cluster.\nThe installation is performed manually and prepares the environment for subsequent initialization and control plane configuration stages."}),"\n"]}),"\n",(0,r.jsxs)(y.A,{groupId:"component",children:[(0,r.jsx)(j.A,{value:"runc",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Installation of runc"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(a.default,{}),(0,r.jsx)(l.default,{})]})}),(0,r.jsx)(j.A,{value:"containerd",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Installation of containerd"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(i.default,{}),(0,r.jsx)(c.default,{})]})}),(0,r.jsx)(j.A,{value:"kubelet",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Installation of kubelet"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(d.default,{}),(0,r.jsx)(u.default,{})]})}),(0,r.jsx)(j.A,{value:"etcd",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Installation of etcd"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(g.default,{}),(0,r.jsx)(x.default,{})]})}),(0,r.jsx)(j.A,{value:"kubectl",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Installation of kubectl"}),(0,r.jsx)("p",{className:"obligatory-note-green",children:"\u25cf Optional"})]})}),(0,r.jsx)(h.default,{}),(0,r.jsx)(p.default,{})]})}),(0,r.jsx)(j.A,{value:"crictl",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Installation of crictl"}),(0,r.jsx)("p",{className:"obligatory-note-green",children:"\u25cf Optional"})]})}),(0,r.jsx)(m.default,{}),(0,r.jsx)(b.default,{})]})}),(0,r.jsx)(j.A,{value:"kubeadm",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Installation of kubeadm"}),(0,r.jsx)("p",{className:"obligatory-note-green",children:"\u25cf Optional"})]})}),(0,r.jsx)(f.default,{}),(0,r.jsx)(k.default,{})]})})]})]})}function N(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)($,{...e})}):$(e)}},75418(e,t,n){n.r(t),n.d(t,{assets:()=>v,contentTitle:()=>y,default:()=>P,frontMatter:()=>j,metadata:()=>s,toc:()=>A});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/all-install-dp","title":"5.3.1.2. Software Installation","description":"This section describes the installation process for the components required on Kubernetes worker nodes.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/allInstallComponentDP.mdx","sourceDirName":"tech-docs/kubernetes/components","slug":"/tech-docs/kubernetes/components/all-install-dp","permalink":"/en/tech-docs/kubernetes/components/all-install-dp","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{"id":"all-install-dp","title":"5.3.1.2. Software Installation"},"sidebar":"techDocs","previous":{"title":"5.3.1.1. \u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0430 \u041e\u0421","permalink":"/en/tech-docs/kubernetes/setup-environments/os-setup-dp"},"next":{"title":"5.3.1.3. \u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0430 \u041f\u041e","permalink":"/en/tech-docs/kubernetes/components/all-setup-dp"}}');var r=n(74848),o=n(28453),i=n(88193),c=n(86855),a=n(17698),l=n(46140),d=n(19417),u=n(96569),h=n(81127),p=n(8897),m=n(58041),b=n(94488),f=n(2320),k=n(82121),g=n(9792),x=n(59804);const j={id:"all-install-dp",title:"5.3.1.2. Software Installation"},y=void 0,v={},A=[...a.toc,...l.toc,...i.toc,...c.toc,...d.toc,...u.toc,...h.toc,...p.toc,...m.toc,...b.toc,...f.toc,...k.toc];function C(e){const t={blockquote:"blockquote",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"This section describes the installation process for the components required on Kubernetes worker nodes.\nThe installation is performed manually and prepares the environment for subsequent node joining to the cluster."}),"\n"]}),"\n",(0,r.jsxs)(x.A,{groupId:"component",children:[(0,r.jsx)(g.A,{value:"runc",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Installation of runc"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(a.default,{}),(0,r.jsx)(l.default,{})]})}),(0,r.jsx)(g.A,{value:"containerd",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Installation of containerd"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(i.default,{}),(0,r.jsx)(c.default,{})]})}),(0,r.jsx)(g.A,{value:"kubelet",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Installation of kubelet"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(d.default,{}),(0,r.jsx)(u.default,{})]})}),(0,r.jsx)(g.A,{value:"kubectl",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Installation of kubectl"}),(0,r.jsx)("p",{className:"obligatory-note-green",children:"\u25cf Optional"})]})}),(0,r.jsx)(h.default,{}),(0,r.jsx)(p.default,{})]})}),(0,r.jsx)(g.A,{value:"crictl",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Installation of crictl"}),(0,r.jsx)("p",{className:"obligatory-note-green",children:"\u25cf Optional"})]})}),(0,r.jsx)(m.default,{}),(0,r.jsx)(b.default,{})]})}),(0,r.jsx)(g.A,{value:"kubeadm",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Installation of kubeadm"}),(0,r.jsx)("p",{className:"obligatory-note-green",children:"\u25cf Optional"})]})}),(0,r.jsx)(f.default,{}),(0,r.jsx)(k.default,{})]})})]})]})}function P(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(C,{...e})}):C(e)}},80915(e,t,n){n.r(t),n.d(t,{assets:()=>y,contentTitle:()=>j,default:()=>C,frontMatter:()=>x,metadata:()=>s,toc:()=>v});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/all-setup-cp","title":"5.2.1.3. Software Configuration","description":"This section describes the setup and configuration of Kubernetes components that ensure proper cluster operation.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/allSetupComponentCP.mdx","sourceDirName":"tech-docs/kubernetes/components","slug":"/tech-docs/kubernetes/components/all-setup-cp","permalink":"/en/tech-docs/kubernetes/components/all-setup-cp","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{"id":"all-setup-cp","title":"5.2.1.3. Software Configuration"},"sidebar":"techDocs","previous":{"title":"5.2.1.2. \u0423\u0441\u0442\u0430\u043d\u043e\u0432\u043a\u0430 \u041f\u041e","permalink":"/en/tech-docs/kubernetes/components/all-install-cp"},"next":{"title":"5.2.1.4. \u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0430 SP","permalink":"/en/tech-docs/kubernetes/components/all-static-pods-cp"}}');var r=n(74848),o=n(28453),i=n(11952),c=n(46890),a=n(66440),l=n(82796),d=n(74773),u=n(40111),h=n(37033),p=n(85092),m=n(60939),b=n(83349),f=n(28774),k=n(9792),g=n(59804);const x={id:"all-setup-cp",title:"5.2.1.3. Software Configuration"},j=void 0,y={},v=[...c.toc,...i.toc,...l.toc,...a.toc,...u.toc,...d.toc,...p.toc,...h.toc,...m.toc,...b.toc];function A(e){const t={blockquote:"blockquote",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"This section describes the setup and configuration of Kubernetes components that ensure proper cluster operation."}),"\n"]}),"\n",(0,r.jsx)(f.A,{id:"api-server-policies",style:{display:"block",scrollMarginTop:"calc(var(--ifm-navbar-height) + 0.5rem)"}}),"\n",(0,r.jsx)("p",{children:(0,r.jsxs)(t.p,{children:["Follow the instructions in the ",(0,r.jsx)("strong",{children:"Kubernetes Audit"})," and ",(0,r.jsx)("strong",{children:"Pod Security"})," tabs on each control-plane node."]})}),"\n",(0,r.jsxs)(g.A,{groupId:"component",children:[(0,r.jsx)(k.A,{value:"containerd",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Configuration of containerd"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(c.default,{}),(0,r.jsx)(i.default,{})]})}),(0,r.jsx)(k.A,{value:"kubelet",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Configuration of kubelet"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(l.default,{}),(0,r.jsx)(a.default,{})]})}),(0,r.jsx)(k.A,{value:"crictl",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Configuration of crictl"}),(0,r.jsx)("p",{className:"obligatory-note-green",children:"\u25cf Optional"})]})}),(0,r.jsx)("h4",{children:"Component configuration"}),(0,r.jsx)(u.default,{}),(0,r.jsx)(d.default,{})]})}),(0,r.jsx)(k.A,{value:"kubeadm",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Configuration of kubeadm"}),(0,r.jsx)("p",{className:"obligatory-note-green",children:"\u25cf Optional"})]})}),(0,r.jsx)(p.default,{}),(0,r.jsx)(h.default,{})]})}),(0,r.jsx)(k.A,{value:"Kubernetes Audit",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Configuration of Kubernetes Audit"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(m.default,{})]})}),(0,r.jsx)(k.A,{value:"Pod Security",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Configuration of Pod Security"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(b.default,{})]})})]})]})}function C(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(A,{...e})}):A(e)}},26026(e,t,n){n.r(t),n.d(t,{assets:()=>g,contentTitle:()=>k,default:()=>y,frontMatter:()=>f,metadata:()=>s,toc:()=>x});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/all-setup-dp","title":"5.3.1.3. Software Configuration","description":"This section describes the setup and configuration of components required for Kubernetes worker nodes.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/allSetupComponentDP.mdx","sourceDirName":"tech-docs/kubernetes/components","slug":"/tech-docs/kubernetes/components/all-setup-dp","permalink":"/en/tech-docs/kubernetes/components/all-setup-dp","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{"id":"all-setup-dp","title":"5.3.1.3. Software Configuration"},"sidebar":"techDocs","previous":{"title":"5.3.1.2. \u0423\u0441\u0442\u0430\u043d\u043e\u0432\u043a\u0430 \u041f\u041e","permalink":"/en/tech-docs/kubernetes/components/all-install-dp"},"next":{"title":"5.3.2. \u0410\u0443\u0442\u0435\u043d\u0442\u0438\u0444\u0438\u043a\u0430\u0446\u0438\u044f","permalink":"/en/tech-docs/kubernetes/certificates/authentication-dp"}}');var r=n(74848),o=n(28453),i=n(11952),c=n(46890),a=n(66440),l=n(82796),d=n(74773),u=n(40111),h=n(37033),p=n(26338),m=n(9792),b=n(59804);const f={id:"all-setup-dp",title:"5.3.1.3. Software Configuration"},k=void 0,g={},x=[...c.toc,...i.toc,...l.toc,...a.toc,...u.toc,...d.toc,...p.toc,...h.toc];function j(e){const t={blockquote:"blockquote",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"This section describes the setup and configuration of components required for Kubernetes worker nodes."}),"\n"]}),"\n",(0,r.jsxs)(b.A,{groupId:"component",children:[(0,r.jsx)(m.A,{value:"containerd",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Configuration of containerd"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(c.default,{}),(0,r.jsx)(i.default,{})]})}),(0,r.jsx)(m.A,{value:"kubelet",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Configuration of kubelet"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(l.default,{controlPlane:!1}),(0,r.jsx)(a.default,{})]})}),(0,r.jsx)(m.A,{value:"crictl",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Configuration of crictl"}),(0,r.jsx)("p",{className:"obligatory-note-green",children:"\u25cf Optional"})]})}),(0,r.jsx)("h4",{children:"Component configuration"}),(0,r.jsx)(u.default,{}),(0,r.jsx)(d.default,{})]})}),(0,r.jsx)(m.A,{value:"kubeadm",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Configuration of kubeadm"}),(0,r.jsx)("p",{className:"obligatory-note-green",children:"\u25cf Optional"})]})}),(0,r.jsx)(p.default,{}),(0,r.jsx)(h.default,{})]})})]})]})}function y(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(j,{...e})}):j(e)}},69770(e,t,n){n.r(t),n.d(t,{assets:()=>k,contentTitle:()=>f,default:()=>j,frontMatter:()=>b,metadata:()=>s,toc:()=>g});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/allStaticPodsCPComponent","title":"allStaticPodsCPComponent","description":"Use kubeadm to generate the control-plane manifests in one command. If you already created the manifests one at a time, skip this step.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/allStaticPodsCPComponent.mdx","sourceDirName":"tech-docs/kubernetes/components","slug":"/tech-docs/kubernetes/components/allStaticPodsCPComponent","permalink":"/en/tech-docs/kubernetes/components/allStaticPodsCPComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(44349),c=n(57390),a=n(84146);function l(e){return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Generate control-plane manifests"}),"\n",(0,r.jsx)(c.A,{language:"bash",children:a.A`
  kubeadm init phase control-plane all \\
    --config=${i.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`})]})}function d(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(l,{...e})}):l()}var u=n(54084),h=n(44617),p=n(9792),m=n(59804);const b={},f=void 0,k={},g=[...h.toc,...u.RM];function x(e){const t={blockquote:"blockquote",code:"code",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["Use ",(0,r.jsx)(t.code,{children:"kubeadm"})," to generate the control-plane manifests in one command. If you already created the manifests one at a time, skip this step."]}),"\n"]}),"\n",(0,r.jsx)(h.default,{includeEtcd:!1}),"\n",(0,r.jsxs)(m.A,{groupId:"phase",children:[(0,r.jsx)(p.A,{value:"init",label:"Init",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Static Pods setup"}),(0,r.jsx)("p",{className:"obligatory-note-green",children:"\u25cf Alternative"})]})}),(0,r.jsx)(d,{})]})}),(0,r.jsx)(p.A,{value:"join",label:"Join",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Static Pods setup"}),(0,r.jsx)("p",{className:"obligatory-note-green",children:"\u25cf Alternative"})]})}),(0,r.jsx)(u.Ay,{})]})})]})]})}function j(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(x,{...e})}):x(e)}},37089(e,t,n){n.r(t),n.d(t,{assets:()=>g,contentTitle:()=>k,default:()=>y,frontMatter:()=>f,metadata:()=>s,toc:()=>x});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/allStaticPodsCPInitComponent","title":"allStaticPodsCPInitComponent","description":"<StaticPodComponentTabs","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/allStaticPodsCPInitComponent.mdx","sourceDirName":"tech-docs/kubernetes/components","slug":"/tech-docs/kubernetes/components/allStaticPodsCPInitComponent","permalink":"/en/tech-docs/kubernetes/components/allStaticPodsCPInitComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(15944),c=n(27450),a=n(33271),l=n(44617),d=n(7228),u=n(42201),h=n(56879),p=n(46568),m=n(9792),b=n(59804);const f={},k=void 0,g={},x=[...l.toc];function j(e){const t={p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(b.A,{groupId:"install-type",queryString:"static-pod-mode",children:[(0,r.jsx)(m.A,{value:"HardWay",label:"Hard Way",children:(0,r.jsx)(p.Z,{locale:"en",apiServer:(0,r.jsx)(i.default,{}),controllerManager:(0,r.jsx)(c.default,{}),scheduler:(0,r.jsx)(a.default,{})})}),(0,r.jsxs)(m.A,{value:"Kubeadm",label:"kubeadm",children:[(0,r.jsx)(t.p,{children:"Install the patches first. Then run the manifest phase for the component you are setting up."}),(0,r.jsx)(l.default,{includeEtcd:!1}),(0,r.jsx)(p.Z,{locale:"en",apiServer:(0,r.jsx)(d.default,{}),controllerManager:(0,r.jsx)(u.default,{}),scheduler:(0,r.jsx)(h.default,{})})]})]})}function y(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(j,{...e})}):j(e)}},77485(e,t,n){n.r(t),n.d(t,{assets:()=>f,contentTitle:()=>b,default:()=>x,frontMatter:()=>m,metadata:()=>s,toc:()=>k});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/allStaticPodsCPJoinComponent","title":"allStaticPodsCPJoinComponent","description":"<StaticPodComponentTabs","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/allStaticPodsCPJoinComponent.mdx","sourceDirName":"tech-docs/kubernetes/components","slug":"/tech-docs/kubernetes/components/allStaticPodsCPJoinComponent","permalink":"/en/tech-docs/kubernetes/components/allStaticPodsCPJoinComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(15944),c=n(27450),a=n(33271),l=n(44617),d=n(54084),u=n(46568),h=n(9792),p=n(59804);const m={},b=void 0,f={},k=[...l.toc,...d.RM];function g(e){const t={code:"code",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(p.A,{groupId:"install-type",queryString:"static-pod-mode",children:[(0,r.jsx)(h.A,{value:"HardWay",label:"Hard Way",children:(0,r.jsx)(u.Z,{locale:"en",apiServer:(0,r.jsx)(i.default,{}),controllerManager:(0,r.jsx)(c.default,{}),scheduler:(0,r.jsx)(a.default,{})})}),(0,r.jsxs)(h.A,{value:"Kubeadm",label:"kubeadm",children:[(0,r.jsx)(l.default,{includeEtcd:!1}),(0,r.jsxs)(t.p,{children:["After installing the patches, run the phase below if you are generating the manifests in stages. The full ",(0,r.jsx)(t.code,{children:"kubeadm join"})," command creates the manifests itself."]}),(0,r.jsx)(d.Ay,{})]})]})}function x(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(g,{...e})}):g(e)}},39365(e,t,n){n.r(t),n.d(t,{assets:()=>p,contentTitle:()=>h,default:()=>f,frontMatter:()=>u,metadata:()=>s,toc:()=>m});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/allStaticPodsCPPhasesComponent","title":"allStaticPodsCPPhasesComponent","description":"Static Pods setup","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/allStaticPodsCPPhasesComponent.mdx","sourceDirName":"tech-docs/kubernetes/components","slug":"/tech-docs/kubernetes/components/allStaticPodsCPPhasesComponent","permalink":"/en/tech-docs/kubernetes/components/allStaticPodsCPPhasesComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(37089),c=n(77485),a=n(28774),l=n(9792),d=n(59804);const u={},h=void 0,p={},m=[...i.toc,...c.toc];function b(e){const{Details:t}={...(0,o.R)(),...e.components};return t||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(a.A,{id:"infra-bootstrap-files",style:{display:"block",scrollMarginTop:"calc(var(--ifm-navbar-height) + 0.5rem)"}}),"\n",(0,r.jsx)(a.A,{id:"infra-static-pod-profile",style:{display:"block",scrollMarginTop:"calc(var(--ifm-navbar-height) + 0.5rem)"}}),"\n",(0,r.jsx)(a.A,{id:"kubeadm-static-pod-profile",style:{display:"block",scrollMarginTop:"calc(var(--ifm-navbar-height) + 0.5rem)"}}),"\n",(0,r.jsxs)(d.A,{groupId:"phase",children:[(0,r.jsx)(l.A,{value:"init",label:"Init",children:(0,r.jsxs)(t,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Static Pods setup"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(i.default,{})]})}),(0,r.jsx)(l.A,{value:"join",label:"Join",children:(0,r.jsxs)(t,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Static Pods setup"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(c.default,{})]})})]})]})}function f(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(b,{...e})}):b(e)}},53860(e,t,n){n.r(t),n.d(t,{assets:()=>p,contentTitle:()=>h,default:()=>f,frontMatter:()=>u,metadata:()=>s,toc:()=>m});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/allStaticPodsETCDComponent","title":"allStaticPodsETCDComponent","description":"Prepare the data directory and create the etcd static Pod. The kubelet checks etcd health on 127.0.0.1:2381. See checking etcd metrics for remote scraping.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/allStaticPodsETCDComponent.mdx","sourceDirName":"tech-docs/kubernetes/components","slug":"/tech-docs/kubernetes/components/allStaticPodsETCDComponent","permalink":"/en/tech-docs/kubernetes/components/allStaticPodsETCDComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(2001),c=n(2045),a=n(88652),l=n(9792),d=n(59804);const u={},h=void 0,p={},m=[...i.toc,...c.toc,...a.toc];function b(e){const t={a:"a",blockquote:"blockquote",code:"code",p:"p",strong:"strong",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["Prepare the data directory and create the etcd static Pod. The kubelet checks etcd health on ",(0,r.jsx)(t.code,{children:"127.0.0.1:2381"}),". See ",(0,r.jsx)(t.a,{href:"/tech-docs/etcd/troubleshooting/check-box#etcd-metrics",children:"checking etcd metrics"})," for remote scraping."]}),"\n"]}),"\n",(0,r.jsxs)(t.p,{children:["Select ",(0,r.jsx)(t.strong,{children:"Init"})," for the first node or ",(0,r.jsx)(t.strong,{children:"Join"})," for an additional node. Full ",(0,r.jsx)(t.code,{children:"kubeadm init"})," and ",(0,r.jsx)(t.code,{children:"kubeadm join"})," generate the etcd manifest during startup."]}),"\n",(0,r.jsx)(i.default,{}),"\n",(0,r.jsxs)(d.A,{groupId:"phase",children:[(0,r.jsx)(l.A,{value:"init",label:"Init",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Static Pods setup"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(c.default,{})]})}),(0,r.jsx)(l.A,{value:"join",label:"Join",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Static Pods setup"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(a.default,{})]})})]})]})}function f(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(b,{...e})}):b(e)}},74794(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>d,default:()=>m,frontMatter:()=>l,metadata:()=>s,toc:()=>h});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/componentsReadyInitComponent","title":"componentsReadyInitComponent","description":"{dedent`","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/componentsReadyInitComponent.mdx","sourceDirName":"tech-docs/kubernetes/components","slug":"/tech-docs/kubernetes/components/componentsReadyInitComponent","permalink":"/en/tech-docs/kubernetes/components/componentsReadyInitComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(57390),c=n(84146),a=n(44349);const l={},d=void 0,u={},h=[];function p(e){const t={admonition:"admonition",blockquote:"blockquote",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(i.A,{language:"bash",children:c.A`
  kubeadm init phase preflight --dry-run \\
    --config=${a.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,r.jsxs)(t.admonition,{title:"Command output",type:"note",children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"If everything is installed correctly, the command will complete without errors, and you will see the following output:"}),"\n"]}),(0,r.jsx)(i.A,{language:"bash",children:c.A`
    [preflight] Running pre-flight checks
    [preflight] Would pull the required images (like 'kubeadm config images pull')
  `})]}),"\n",(0,r.jsxs)(t.admonition,{title:"Command output",type:"note",children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"If the process was performed in semi-automatic mode, the acceptable output may look like this:"}),"\n"]}),(0,r.jsx)(i.A,{language:"bash",children:c.A`
    [WARNING FileAvailable--etc-kubernetes-manifests-kube-apiserver.yaml]: /etc/kubernetes/manifests/kube-apiserver.yaml already exists
    [WARNING FileAvailable--etc-kubernetes-manifests-kube-controller-manager.yaml]: /etc/kubernetes/manifests/kube-controller-manager.yaml already exists
    [WARNING FileAvailable--etc-kubernetes-manifests-kube-scheduler.yaml]: /etc/kubernetes/manifests/kube-scheduler.yaml already exists
    [WARNING FileAvailable--etc-kubernetes-manifests-etcd.yaml]: /etc/kubernetes/manifests/etcd.yaml already exists
    [preflight] Running pre-flight checks
    [preflight] Reading configuration from the cluster...
    [preflight] FYI: You can look at this config file with 'kubectl -n kube-system get cm kubeadm-config -o yaml'
    [preflight] Running pre-flight checks before initializing the new control plane instance
    [preflight] Would pull the required images (like 'kubeadm config images pull')
  `})]})]})}function m(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(p,{...e})}):p(e)}},96806(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>d,default:()=>m,frontMatter:()=>l,metadata:()=>s,toc:()=>h});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/componentsReadyJoinComponent","title":"componentsReadyJoinComponent","description":"This phase checks the node and its connection to the existing cluster API. When preparing a control-plane node, kubeadm can pull the component images.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/componentsReadyJoinComponent.mdx","sourceDirName":"tech-docs/kubernetes/components","slug":"/tech-docs/kubernetes/components/componentsReadyJoinComponent","permalink":"/en/tech-docs/kubernetes/components/componentsReadyJoinComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(57390),c=n(84146),a=n(44349);const l={},d=void 0,u={},h=[];function p(e){const t={admonition:"admonition",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(t.p,{children:"This phase checks the node and its connection to the existing cluster API. When preparing a control-plane node, kubeadm can pull the component images."}),"\n",(0,r.jsx)(i.A,{language:"bash",children:c.A`
  kubeadm join phase preflight \\
    --config=${a.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,r.jsx)(t.admonition,{title:"Expected output",type:"note",children:(0,r.jsx)(i.A,{language:"text",children:c.A`
  [preflight] Running pre-flight checks
  [preflight] Reading configuration from the "kubeadm-config" ConfigMap in namespace "kube-system"...
  [preflight] Running pre-flight checks before initializing the new control plane instance
  [preflight] Pulling images required for setting up a Kubernetes cluster
`})})]})}function m(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(p,{...e})}):p(e)}},86855(e,t,n){n.r(t),n.d(t,{assets:()=>l,contentTitle:()=>a,default:()=>h,frontMatter:()=>c,metadata:()=>s,toc:()=>d});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/containerd/checkBIN","title":"checkBIN","description":"Installation verification","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/containerd/checkBIN.mdx","sourceDirName":"tech-docs/kubernetes/components/containerd","slug":"/tech-docs/kubernetes/components/containerd/checkBIN","permalink":"/en/tech-docs/kubernetes/components/containerd/checkBIN","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(36668);const c={},a=void 0,l={},d=[...i.toc];function u(e){const{Details:t}={...(0,o.R)(),...e.components};return t||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h3",{children:"Installation verification"}),"\n",(0,r.jsxs)(t,{className:"custom-blue-block",children:[(0,r.jsx)("summary",{children:"Installation verification"}),(0,r.jsx)(i.default,{})]})]})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(u,{...e})}):u(e)}},11952(e,t,n){n.r(t),n.d(t,{assets:()=>d,contentTitle:()=>l,default:()=>p,frontMatter:()=>a,metadata:()=>s,toc:()=>u});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/containerd/checkComponent","title":"checkComponent","description":"Configuration verification","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/containerd/checkComponent.mdx","sourceDirName":"tech-docs/kubernetes/components/containerd","slug":"/tech-docs/kubernetes/components/containerd/checkComponent","permalink":"/en/tech-docs/kubernetes/components/containerd/checkComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(56772),c=n(6301);const a={},l=void 0,d={},u=[...c.toc,...i.toc];function h(e){const{Details:t}={...(0,o.R)(),...e.components};return t||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h3",{children:"Configuration verification"}),"\n",(0,r.jsxs)(t,{className:"custom-blue-block",children:[(0,r.jsx)("summary",{children:"Configuration verification"}),(0,r.jsx)(c.default,{}),(0,r.jsx)(i.default,{})]})]})}function p(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(h,{...e})}):h(e)}},6301(e,t,n){n.r(t),n.d(t,{assets:()=>d,contentTitle:()=>l,default:()=>p,frontMatter:()=>a,metadata:()=>s,toc:()=>u});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/containerd/checks/statusConfigFiles","title":"statusConfigFiles","description":"{dedent`","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/containerd/checks/statusConfigFiles.mdx","sourceDirName":"tech-docs/kubernetes/components/containerd/checks","slug":"/tech-docs/kubernetes/components/containerd/checks/statusConfigFiles","permalink":"/en/tech-docs/kubernetes/components/containerd/checks/statusConfigFiles","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390);const a={},l=void 0,d={},u=[];function h(e){const t={admonition:"admonition",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(c.A,{language:"bash",children:i.A`
  tree /etc/containerd/
`}),"\n",(0,r.jsx)(t.admonition,{title:"Command output",type:"note",children:(0,r.jsx)(c.A,{language:"bash",children:i.A`
  /etc/containerd/
  ├── certs.d
  ├── conf.d
  │   └── cloud.toml
  └── config.toml
`})})]})}function p(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(h,{...e})}):h(e)}},56772(e,t,n){n.r(t),n.d(t,{assets:()=>d,contentTitle:()=>l,default:()=>p,frontMatter:()=>a,metadata:()=>s,toc:()=>u});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/containerd/checks/statusSystemdUnit","title":"statusSystemdUnit","description":"{dedent`","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/containerd/checks/statusSystemdUnit.mdx","sourceDirName":"tech-docs/kubernetes/components/containerd/checks","slug":"/tech-docs/kubernetes/components/containerd/checks/statusSystemdUnit","permalink":"/en/tech-docs/kubernetes/components/containerd/checks/statusSystemdUnit","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390);const a={},l=void 0,d={},u=[];function h(e){const t={admonition:"admonition",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(c.A,{language:"bash",children:i.A`
  systemctl status containerd
`}),"\n",(0,r.jsx)(t.admonition,{title:"Command output",type:"note",children:(0,r.jsx)(c.A,{language:"bash",children:i.A`
  ● containerd.service - containerd container runtime
        Loaded: loaded (/usr/lib/systemd/system/containerd.service; enabled; preset: enabled)
        Active: active (running) since Tue 2024-12-31 17:26:21 UTC; 2min 30s ago
          Docs: https://containerd.io
      Main PID: 839 (containerd)
        Tasks: 7 (limit: 2274)
        Memory: 62.0M (peak: 62.5M)
          CPU: 375ms
        CGroup: /system.slice/containerd.service
                └─839 /usr/local/bin/containerd

  ***** level=info msg="Start subscribing containerd event"
  ***** level=info msg="Start recovering state"
  ***** level=info msg="Start event monitor"
  ***** level=info msg="Start snapshots syncer"
  ***** level=info msg="Start cni network conf syncer for default"
  ***** level=info msg="Start streaming server"
  ***** level=info msg=serving... address=/run/containerd/containerd.sock.ttrpc
  ***** level=info msg=serving... address=/run/containerd/containerd.sock
  ***** level=info msg="containerd successfully booted in 0.065807s"
  ***** Started containerd.service - containerd container runtime.

`})})]})}function p(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(h,{...e})}):h(e)}},88193(e,t,n){n.r(t),n.d(t,{assets:()=>l,contentTitle:()=>a,default:()=>h,frontMatter:()=>c,metadata:()=>s,toc:()=>d});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/containerd/lifecycleDownloadComponent","title":"lifecycleDownloadComponent","description":"Component installation steps","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/containerd/lifecycleDownloadComponent.mdx","sourceDirName":"tech-docs/kubernetes/components/containerd","slug":"/tech-docs/kubernetes/components/containerd/lifecycleDownloadComponent","permalink":"/en/tech-docs/kubernetes/components/containerd/lifecycleDownloadComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(87672);const c={},a=void 0,l={},d=[...i.toc];function u(e){const t={li:"li",ul:"ul",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h3",{children:"Component installation steps"}),"\n",(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsx)(t.li,{children:"Creating working directories."}),"\n",(0,r.jsx)(t.li,{children:"Environment variables."}),"\n",(0,r.jsx)(t.li,{children:"Download instructions."}),"\n",(0,r.jsx)(t.li,{children:"Permission setup."}),"\n",(0,r.jsx)(t.li,{children:"Download service."}),"\n",(0,r.jsx)(t.li,{children:"Starting the download service."}),"\n"]}),"\n",(0,r.jsx)(i.default,{})]})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(u,{...e})}):u(e)}},36668(e,t,n){n.r(t),n.d(t,{assets:()=>d,contentTitle:()=>l,default:()=>p,frontMatter:()=>a,metadata:()=>s,toc:()=>u});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/containerd/lifecycleDownloadStatus","title":"lifecycleDownloadStatus","description":"Executable files","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/containerd/lifecycleDownloadStatus.mdx","sourceDirName":"tech-docs/kubernetes/components/containerd","slug":"/tech-docs/kubernetes/components/containerd/lifecycleDownloadStatus","permalink":"/en/tech-docs/kubernetes/components/containerd/lifecycleDownloadStatus","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(94949),c=n(68741);const a={},l=void 0,d={},u=[];function h(e){return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h3",{children:"Executable files"}),"\n",(0,r.jsx)(i.N,{binaryName:"containerd",version:c.M.containerd.value,installSteps:["Extracting files...","Installing binaries..."],successMessage:"Containerd successfully updated to",grepCommand:'-E "containerd|ctr"',lsOutput:"-rwxr-xr-x  1 root root  54855296 Feb 18 15:12 containerd\n-rwxr-xr-x  1 root root  12169216 Feb 18 15:12 containerd-shim-runc-v2\n-rwxr-xr-x  1 root root  12169216 Feb 18 15:12 ctr"}),"\n",(0,r.jsx)("h3",{children:"Executable file version"}),"\n",(0,r.jsx)(i.y,{command:"containerd --version | awk '{print $3}' | sed 's/^v//'",output:c.M.containerd.value})]})}function p(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(h,{...e})}):h()}},46890(e,t,n){n.r(t),n.d(t,{assets:()=>d,contentTitle:()=>l,default:()=>p,frontMatter:()=>a,metadata:()=>s,toc:()=>u});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/containerd/lifecycleSettingsComponent","title":"lifecycleSettingsComponent","description":"Component configuration steps","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/containerd/lifecycleSettingsComponent.mdx","sourceDirName":"tech-docs/kubernetes/components/containerd","slug":"/tech-docs/kubernetes/components/containerd/lifecycleSettingsComponent","permalink":"/en/tech-docs/kubernetes/components/containerd/lifecycleSettingsComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=(n(7094),n(93306)),c=n(81009);const a={},l=void 0,d={},u=[...c.toc,...i.toc];function h(e){const t={a:"a",admonition:"admonition",li:"li",p:"p",ul:"ul",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h3",{children:"Component configuration steps"}),"\n",(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsx)(t.li,{children:"Component configuration"}),"\n",(0,r.jsx)(t.li,{children:"Systemd Unit setup for the component"}),"\n",(0,r.jsx)(t.li,{children:"Systemd Unit start"}),"\n"]}),"\n",(0,r.jsxs)(t.admonition,{title:"Note",type:"warning",children:[(0,r.jsx)(t.p,{children:"This section depends on the following documents:"}),(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:"/tech-docs/kubernetes/components/containerd/lifecycleDownload",children:"Containerd Install"}),"."]}),"\n",(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:"/tech-docs/kubernetes/components/runc/lifecycleDownload",children:"Runc Install"}),"."]}),"\n"]})]}),"\n",(0,r.jsx)("h3",{children:"Component configuration"}),"\n",(0,r.jsx)(c.default,{}),"\n",(0,r.jsx)("h3",{children:"Systemd Unit setup for the component"}),"\n",(0,r.jsx)(i.default,{})]})}function p(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(h,{...e})}):h(e)}},81009(e,t,n){n.r(t),n.d(t,{assets:()=>b,contentTitle:()=>m,default:()=>g,frontMatter:()=>p,metadata:()=>s,toc:()=>f});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/containerd/payload/configFiles","title":"configFiles","description":"Creating working directories","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/containerd/payload/configFiles.mdx","sourceDirName":"tech-docs/kubernetes/components/containerd/payload","slug":"/tech-docs/kubernetes/components/containerd/payload/configFiles","permalink":"/en/tech-docs/kubernetes/components/containerd/payload/configFiles","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390),a=n(44349);const l=i.A`
  version = 4
  imports = ["/etc/containerd/conf.d/*.toml"]
`,d=i.A`
  version = 4

  [plugins.'io.containerd.cri.v1.images'.pinned_images]
    sandbox = "${a.M.baseDockerRegistry.value}/${a.M.pausedImage.value}"

  [plugins.'io.containerd.cri.v1.images'.registry]
    config_path = "/etc/containerd/certs.d/"

  [plugins.'io.containerd.cri.v1.runtime'.containerd.runtimes.runc]
    runtime_type = "io.containerd.runc.v2"

  [plugins.'io.containerd.cri.v1.runtime'.containerd.runtimes.runc.options]
    SystemdCgroup = true
`;var u=n(9792),h=n(59804);const p={},m=void 0,b={},f=[];function k(e){return(0,r.jsxs)(h.A,{groupId:"install-type",children:[(0,r.jsxs)(u.A,{value:"Bash",children:[(0,r.jsx)("h4",{children:"Creating working directories"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
      mkdir -p /etc/containerd/
      mkdir -p /etc/containerd/conf.d
      mkdir -p /etc/containerd/certs.d
    `}),(0,r.jsx)("h4",{children:"Base configuration file"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
      cat <<"EOF" > /etc/containerd/config.toml
      ${l}
      EOF
    `}),(0,r.jsx)("h4",{children:"Custom configuration file template"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
      cat <<"EOF" > /etc/containerd/conf.d/in-cloud.toml
      ${d}
      EOF
    `})]}),(0,r.jsxs)(u.A,{value:"Cloud-init",children:[(0,r.jsx)("h4",{children:"Base configuration file"}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
      - path: /etc/containerd/config.toml
        owner: root:root
        permissions: '0644'
        content: |
          ${l}
    `}),(0,r.jsx)("h4",{children:"Custom configuration file template"}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
      - path: /etc/containerd/conf.d/in-cloud.toml
        owner: root:root
        permissions: '0644'
        content: |
          ${d}
    `})]})]})}function g(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(k,{...e})}):k()}},87672(e,t,n){n.r(t),n.d(t,{assets:()=>b,contentTitle:()=>m,default:()=>g,frontMatter:()=>p,metadata:()=>s,toc:()=>f});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/containerd/payload/downloadBIN","title":"downloadBIN","description":"Creating working directories","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/containerd/payload/downloadBIN.mdx","sourceDirName":"tech-docs/kubernetes/components/containerd/payload","slug":"/tech-docs/kubernetes/components/containerd/payload/downloadBIN","permalink":"/en/tech-docs/kubernetes/components/containerd/payload/downloadBIN","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390),a=n(58700),l=n(68741);const d={value:i.A`
      #!/bin/bash
      set -Eeuo pipefail

      ${a.P}

      COMPONENT_VERSION="$\{COMPONENT_VERSION:-${l.M.containerd.value}}"
      REPOSITORY="$\{REPOSITORY:-${a.m.containerd.baseUrl}}"
      PATH_BIN="$\{REPOSITORY}/${a.m.containerd.templateUrlBin}"
      PATH_SHA256="$\{REPOSITORY}/${a.m.containerd.templateUrlBinCheckSum}"
      BIN_FILE="$\{PATH_BIN##*/}"
      CHECKSUM_FILE="$\{PATH_SHA256##*/}"
      INSTALL_PATH="${a.m.containerd.path}"


      LOG_TAG="containerd-installer"
      TMP_DIR="$(mktemp -d)"

      logger -t "$LOG_TAG" "[INFO] Checking current containerd version..."

      CURRENT_VERSION=$($INSTALL_PATH/containerd --version 2>/dev/null | awk '{print $3}' | sed 's/v//') || CURRENT_VERSION="none"
      COMPONENT_VERSION_CLEAN=$(echo "$COMPONENT_VERSION" | sed 's/^v//')

      logger -t "$LOG_TAG" "[INFO] Current: $CURRENT_VERSION, Target: $COMPONENT_VERSION_CLEAN"

      if [[ "$CURRENT_VERSION" != "$COMPONENT_VERSION_CLEAN" ]]; then
        logger -t "$LOG_TAG" "[INFO] Download URL: $PATH_BIN"
        logger -t "$LOG_TAG" "[INFO] Updating containerd to version $COMPONENT_VERSION_CLEAN..."

        cd "$TMP_DIR"
        logger -t "$LOG_TAG" "[INFO] Working directory: $PWD"

        logger -t "$LOG_TAG" "[INFO] Downloading containerd..."
        curl -fsSL -o "$BIN_FILE" "$PATH_BIN" || { logger -t "$LOG_TAG" "[ERROR] Failed to download containerd"; exit 1; }

        logger -t "$LOG_TAG" "[INFO] Downloading checksum file..."
        curl -fsSL -o "$CHECKSUM_FILE" "$PATH_SHA256" || { logger -t "$LOG_TAG" "[ERROR] Failed to download checksum file"; exit 1; }

        logger -t "$LOG_TAG" "[INFO] Verifying checksum..."
        awk -v file="$BIN_FILE" '$2 == file || $2 == "*" file { print; found = 1 } END { exit !found }' "$CHECKSUM_FILE" |
          sha256sum -c - || { logger -t "$LOG_TAG" "[ERROR] Checksum verification failed!"; exit 1; }

        logger -t "$LOG_TAG" "[INFO] Extracting files..."
        tar -C "$TMP_DIR" -xvf "$BIN_FILE"

        logger -t "$LOG_TAG" "[INFO] Installing binaries..."
        install -m 755 "$TMP_DIR/bin/containerd" $INSTALL_PATH
        install -m 755 "$TMP_DIR/bin/containerd-shim"* $INSTALL_PATH
        install -m 755 "$TMP_DIR/bin/ctr" $INSTALL_PATH

        logger -t "$LOG_TAG" "[INFO] Containerd successfully updated to $COMPONENT_VERSION."
        rm -rf "$TMP_DIR"

      else
        logger -t "$LOG_TAG" "[INFO] Containerd is already up to date. Skipping installation."
      fi
    `};var u=n(9792),h=n(59804);const p={},m=void 0,b={},f=[];function k(e){return(0,r.jsxs)(h.A,{groupId:"install-type",children:[(0,r.jsxs)(u.A,{value:"Bash",children:[(0,r.jsx)("h4",{children:"Creating working directories"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
        mkdir -p /etc/default/containerd
      `}),(0,r.jsx)("h4",{children:"Environment variables"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
        cat <<EOF > /etc/default/containerd/download.env
        COMPONENT_VERSION="${l.M.containerd.value}"
        REPOSITORY="${a.m.containerd.baseUrl}"
        EOF
      `}),(0,r.jsx)("h4",{children:"Download instructions"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
        cat <<"EOF" > /etc/default/containerd/download-script.sh
        ${d.value}
        EOF
      `}),(0,r.jsx)("h4",{children:"Permission setup"}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
        chmod +x /etc/default/containerd/download-script.sh
      `}),(0,r.jsx)("h4",{children:"Download service"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
        cat <<EOF > /usr/lib/systemd/system/containerd-install.service
        [Unit]
        Description=Install and update in-cloud component containerd
        After=network.target
        Wants=network-online.target

        [Service]
        Type=oneshot
        EnvironmentFile=-/etc/default/containerd/download.env
        ExecStart=/bin/bash -c "/etc/default/containerd/download-script.sh"
        RemainAfterExit=yes

        [Install]
        WantedBy=multi-user.target
        EOF
      `}),(0,r.jsx)("h4",{children:"Starting the download service"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
        systemctl enable containerd-install.service
        systemctl start containerd-install.service
      `})]}),(0,r.jsxs)(u.A,{value:"Cloud-init",children:[(0,r.jsx)("h4",{children:"Environment variables"}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
      - path: /etc/default/containerd/download.env
        owner: root:root
        permissions: '0644'
        content: |
          COMPONENT_VERSION="${l.M.containerd.value}"
          REPOSITORY="${a.m.containerd.baseUrl}"
    `}),(0,r.jsx)("h4",{children:"Download instructions/Permission setup"}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
      - path: /etc/default/containerd/download-script.sh
        owner: root:root
        permissions: '0755'
        content: |
          ${d.value}
    `}),(0,r.jsx)("h4",{children:"Download service"}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
      - path: /usr/lib/systemd/system/containerd-install.service
        owner: root:root
        permissions: '0644'
        content: |
          [Unit]
          Description=Install and update in-cloud component containerd
          After=network.target
          Wants=network-online.target

          [Service]
          Type=oneshot
          EnvironmentFile=-/etc/default/containerd/download.env
          ExecStart=/bin/bash -c "/etc/default/containerd/download-script.sh"
          RemainAfterExit=yes

          [Install]
          WantedBy=multi-user.target
    `}),(0,r.jsx)("h4",{children:"Starting the download service"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
      - systemctl enable containerd-install.service
      - systemctl start containerd-install.service
    `})]})]})}function g(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(k,{...e})}):k()}},93306(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/containerd/payload/setupSystemdUnit","title":"setupSystemdUnit","description":"{dedent`","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/containerd/payload/setupSystemdUnit.mdx","sourceDirName":"tech-docs/kubernetes/components/containerd/payload","slug":"/tech-docs/kubernetes/components/containerd/payload/setupSystemdUnit","permalink":"/en/tech-docs/kubernetes/components/containerd/payload/setupSystemdUnit","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390),a=n(9792),l=n(59804);const d={},u=void 0,h={},p=[];function m(e){return(0,r.jsxs)(l.A,{groupId:"install-type",children:[(0,r.jsxs)(a.A,{value:"Bash",children:[(0,r.jsx)(c.A,{language:"bash",children:i.A`
      cat <<EOF > /usr/lib/systemd/system/containerd.service
      [Unit]
      Description=containerd container runtime
      Documentation=https://containerd.io
      After=network.target local-fs.target containerd-install.service runc-install.service
      Wants=containerd-install.service runc-install.service

      [Service]
      ExecStartPre=-/sbin/modprobe overlay
      ExecStart=/usr/local/bin/containerd

      Type=notify
      Delegate=yes
      KillMode=process
      Restart=always
      RestartSec=5
      LimitNPROC=infinity
      LimitCORE=infinity
      LimitNOFILE=infinity
      TasksMax=infinity
      OOMScoreAdjust=-999

      [Install]
      WantedBy=multi-user.target
      EOF
    `}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
      systemctl enable containerd
      systemctl start containerd
    `})]}),(0,r.jsxs)(a.A,{value:"Cloud-init",children:[(0,r.jsx)(c.A,{language:"yaml",children:i.A`
        # write_files:
        - path: /usr/lib/systemd/system/containerd.service
          owner: root:root
          permissions: '0644'
          content: |
            [Unit]
            Description=containerd container runtime
            Documentation=https://containerd.io
            After=network.target local-fs.target containerd-install.service runc-install.service
            Wants=containerd-install.service runc-install.service

            [Service]
            ExecStartPre=-/sbin/modprobe overlay
            ExecStart=/usr/local/bin/containerd

            Type=notify
            Delegate=yes
            KillMode=process
            Restart=always
            RestartSec=5
            LimitNPROC=infinity
            LimitCORE=infinity
            LimitNOFILE=infinity
            TasksMax=infinity
            OOMScoreAdjust=-999

            [Install]
            WantedBy=multi-user.target
      `}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
      #runcmd:
      - systemctl enable containerd
      - systemctl start containerd
    `})]})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m()}},7094(e,t,n){n.r(t),n.d(t,{assets:()=>d,contentTitle:()=>l,default:()=>p,frontMatter:()=>a,metadata:()=>s,toc:()=>u});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/containerd/payload/startSystemdUnit","title":"startSystemdUnit","description":"{dedent`","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/containerd/payload/startSystemdUnit.mdx","sourceDirName":"tech-docs/kubernetes/components/containerd/payload","slug":"/tech-docs/kubernetes/components/containerd/payload/startSystemdUnit","permalink":"/en/tech-docs/kubernetes/components/containerd/payload/startSystemdUnit","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390);const a={},l=void 0,d={},u=[];function h(e){return(0,r.jsx)(c.A,{language:"bash",children:i.A`
  systemctl enable containerd
  systemctl start containerd
`})}function p(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(h,{...e})}):h()}},42201(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>d,default:()=>m,frontMatter:()=>l,metadata:()=>s,toc:()=>h});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/controllerManager/kubeadm","title":"kubeadm","description":"Manifest generation","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/controllerManager/kubeadm.mdx","sourceDirName":"tech-docs/kubernetes/components/controllerManager","slug":"/tech-docs/kubernetes/components/controllerManager/kubeadm","permalink":"/en/tech-docs/kubernetes/components/controllerManager/kubeadm","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(44349),c=n(57390),a=n(84146);const l={},d=void 0,u={},h=[];function p(e){const t={admonition:"admonition",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Manifest generation"}),"\n",(0,r.jsx)(c.A,{language:"bash",children:a.A`
      kubeadm init phase  control-plane controller-manager \\
        --config=${i.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
  `}),"\n",(0,r.jsx)(t.admonition,{type:"note",children:(0,r.jsx)(c.A,{language:"bash",children:a.A`
      #### Kube API
      [control-plane] Creating static Pod manifest for "kube-controller-manager"
  `})})]})}function m(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(p,{...e})}):p(e)}},27450(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/controllerManager/staticPod","title":"staticPod","description":"Environment variables","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/controllerManager/staticPod.mdx","sourceDirName":"tech-docs/kubernetes/components/controllerManager","slug":"/tech-docs/kubernetes/components/controllerManager/staticPod","permalink":"/en/tech-docs/kubernetes/components/controllerManager/staticPod","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(99699),c=n(44349),a=n(84146),l=n(57390);const d={},u=void 0,h={},p=[];function m(e){const{Details:t}={...(0,o.R)(),...e.components};return t||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Environment variables"}),"\n",(0,r.jsx)(l.A,{language:"bash",children:a.A`
  export CLUSTER_NAME=${c.M.clusterName.value}
`}),"\n",(0,r.jsx)("h4",{children:"Working directory"}),"\n",(0,r.jsx)(l.A,{language:"bash",children:a.A`
  mkdir -p ${c.M.kubernetesBaseFolderPath.value}/manifests
`}),"\n",(0,r.jsxs)(t,{className:"custom-blue-block",children:[(0,r.jsx)("summary",{children:"Static Pod Kube-Controller-Manager"}),(0,r.jsx)("h4",{children:"Manifest generation"}),(0,r.jsx)(l.A,{language:"bash",children:a.A`
  cat <<EOF > ${c.M.kubernetesBaseFolderPath.value}/manifests/kube-controller-manager.yaml
  ${(0,i.Hy)("kube-controller-manager",{clusterName:"${CLUSTER_NAME}"})}
  EOF
`})]})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},94488(e,t,n){n.r(t),n.d(t,{assets:()=>d,contentTitle:()=>l,default:()=>p,frontMatter:()=>a,metadata:()=>s,toc:()=>u});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/crictl/checkBIN","title":"checkBIN","description":"Installation verification","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/crictl/checkBIN.mdx","sourceDirName":"tech-docs/kubernetes/components/crictl","slug":"/tech-docs/kubernetes/components/crictl/checkBIN","permalink":"/en/tech-docs/kubernetes/components/crictl/checkBIN","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(94949),c=n(68741);const a={},l=void 0,d={},u=[];function h(e){const{Details:t}={...(0,o.R)(),...e.components};return t||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Installation verification"}),"\n",(0,r.jsxs)(t,{className:"custom-blue-block",children:[(0,r.jsx)("summary",{children:"Installation verification"}),(0,r.jsx)(i.N,{binaryName:"crictl",version:c.M.crictl.value.replace(/^v/,""),installSteps:["Installing crictl..."],successMessage:"crictl successfully updated to",grepCommand:"'crictl$'",lsOutput:"-rwxr-xr-x  1 1001  127  58376628 Apr 18  2024 crictl"}),(0,r.jsx)(i.y,{command:"crictl --version | awk '{print $3}' | sed 's/^v//'",output:c.M.crictl.value.replace(/^v/,"")})]})]})}function p(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(h,{...e})}):h(e)}},74773(e,t,n){n.r(t),n.d(t,{assets:()=>l,contentTitle:()=>a,default:()=>h,frontMatter:()=>c,metadata:()=>s,toc:()=>d});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/crictl/checkComponent","title":"checkComponent","description":"Configuration verification","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/crictl/checkComponent.mdx","sourceDirName":"tech-docs/kubernetes/components/crictl","slug":"/tech-docs/kubernetes/components/crictl/checkComponent","permalink":"/en/tech-docs/kubernetes/components/crictl/checkComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(92204);const c={},a=void 0,l={},d=[...i.toc];function u(e){const{Details:t}={...(0,o.R)(),...e.components};return t||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h3",{children:"Configuration verification"}),"\n",(0,r.jsxs)(t,{className:"custom-blue-block",children:[(0,r.jsx)("summary",{children:"Configuration verification"}),(0,r.jsx)(i.default,{})]})]})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(u,{...e})}):u(e)}},92204(e,t,n){n.r(t),n.d(t,{assets:()=>d,contentTitle:()=>l,default:()=>p,frontMatter:()=>a,metadata:()=>s,toc:()=>u});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/crictl/checks/statusConfigFiles","title":"statusConfigFiles","description":"{dedent`","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/crictl/checks/statusConfigFiles.mdx","sourceDirName":"tech-docs/kubernetes/components/crictl/checks","slug":"/tech-docs/kubernetes/components/crictl/checks/statusConfigFiles","permalink":"/en/tech-docs/kubernetes/components/crictl/checks/statusConfigFiles","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390);const a={},l=void 0,d={},u=[];function h(e){const t={admonition:"admonition",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(c.A,{language:"bash",children:i.A`
  ls -la /etc/crictl.yaml
`}),"\n",(0,r.jsx)(t.admonition,{title:"Command output",type:"note",children:(0,r.jsx)(c.A,{language:"bash",children:i.A`
  -rw-r--r-- 1 root root 61 Feb 18 15:18 /etc/crictl.yaml
`})}),"\n",(0,r.jsx)(c.A,{language:"bash",children:i.A`
  crictl info \|
    jq '.status.conditions[] \|
    select(.type=="RuntimeReady") \|
    .status'

`}),"\n",(0,r.jsx)(t.admonition,{title:"Command output",type:"note",children:(0,r.jsx)(c.A,{language:"bash",children:i.A`
  true
`})})]})}function p(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(h,{...e})}):h(e)}},58041(e,t,n){n.r(t),n.d(t,{assets:()=>l,contentTitle:()=>a,default:()=>h,frontMatter:()=>c,metadata:()=>s,toc:()=>d});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/crictl/lifecycleDownloadComponent","title":"lifecycleDownloadComponent","description":"Component installation steps","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/crictl/lifecycleDownloadComponent.mdx","sourceDirName":"tech-docs/kubernetes/components/crictl","slug":"/tech-docs/kubernetes/components/crictl/lifecycleDownloadComponent","permalink":"/en/tech-docs/kubernetes/components/crictl/lifecycleDownloadComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(14256);const c={},a=void 0,l={},d=[...i.toc];function u(e){const t={li:"li",ul:"ul",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h3",{children:"Component installation steps"}),"\n",(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsx)(t.li,{children:"Creating working directories."}),"\n",(0,r.jsx)(t.li,{children:"Environment variables."}),"\n",(0,r.jsx)(t.li,{children:"Download instructions."}),"\n",(0,r.jsx)(t.li,{children:"Permission setup."}),"\n",(0,r.jsx)(t.li,{children:"Download service."}),"\n",(0,r.jsx)(t.li,{children:"Starting the download service."}),"\n"]}),"\n",(0,r.jsx)(i.default,{})]})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(u,{...e})}):u(e)}},40111(e,t,n){n.r(t),n.d(t,{assets:()=>l,contentTitle:()=>a,default:()=>h,frontMatter:()=>c,metadata:()=>s,toc:()=>d});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/crictl/lifecycleSettingsComponent","title":"lifecycleSettingsComponent","description":"Component configuration steps","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/crictl/lifecycleSettingsComponent.mdx","sourceDirName":"tech-docs/kubernetes/components/crictl","slug":"/tech-docs/kubernetes/components/crictl/lifecycleSettingsComponent","permalink":"/en/tech-docs/kubernetes/components/crictl/lifecycleSettingsComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(54481);const c={},a=void 0,l={},d=[...i.toc];function u(e){const t={a:"a",admonition:"admonition",li:"li",p:"p",ul:"ul",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h3",{children:"Component configuration steps"}),"\n",(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsx)(t.li,{children:"Component configuration"}),"\n",(0,r.jsx)(t.li,{children:"Systemd Unit setup for the component"}),"\n",(0,r.jsx)(t.li,{children:"Systemd Unit start"}),"\n"]}),"\n",(0,r.jsxs)(t.admonition,{title:"Note",type:"warning",children:[(0,r.jsx)(t.p,{children:"This section depends on the following documents:"}),(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:"/tech-docs/kubernetes/components/containerd/lifecycleDownload",children:"Containerd Install"}),"."]}),"\n"]})]}),"\n",(0,r.jsx)("h3",{children:"Component configuration"}),"\n",(0,r.jsx)(i.default,{})]})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(u,{...e})}):u(e)}},54481(e,t,n){n.r(t),n.d(t,{assets:()=>p,contentTitle:()=>h,default:()=>f,frontMatter:()=>u,metadata:()=>s,toc:()=>m});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/crictl/payload/configFiles","title":"configFiles","description":"Custom configuration file template","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/crictl/payload/configFiles.mdx","sourceDirName":"tech-docs/kubernetes/components/crictl/payload","slug":"/tech-docs/kubernetes/components/crictl/payload/configFiles","permalink":"/en/tech-docs/kubernetes/components/crictl/payload/configFiles","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390),a=n(44349),l=n(9792),d=n(59804);const u={},h=void 0,p={},m=[];function b(e){return(0,r.jsxs)(d.A,{groupId:"install-type",children:[(0,r.jsxs)(l.A,{value:"Bash",children:[(0,r.jsx)("h4",{children:"Custom configuration file template"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
      cat <<"EOF" > /etc/crictl.yaml
      runtime-endpoint: unix://${a.M.criEndpoint.value}
      EOF
    `})]}),(0,r.jsxs)(l.A,{value:"Cloud-init",children:[(0,r.jsx)("h4",{children:"Custom configuration file template"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
      - path: /etc/crictl.yaml
        owner: root:root
        permissions: '0644'
        content: |
          runtime-endpoint: unix://${a.M.criEndpoint.value}
    `})]})]})}function f(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(b,{...e})}):b()}},14256(e,t,n){n.r(t),n.d(t,{assets:()=>b,contentTitle:()=>m,default:()=>g,frontMatter:()=>p,metadata:()=>s,toc:()=>f});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/crictl/payload/downloadBIN","title":"downloadBIN","description":"Creating working directories","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/crictl/payload/downloadBIN.mdx","sourceDirName":"tech-docs/kubernetes/components/crictl/payload","slug":"/tech-docs/kubernetes/components/crictl/payload/downloadBIN","permalink":"/en/tech-docs/kubernetes/components/crictl/payload/downloadBIN","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390),a=n(58700),l=n(68741);const d={value:i.A`
      #!/bin/bash
      set -Eeuo pipefail

      ${a.P}

      COMPONENT_VERSION="$\{COMPONENT_VERSION:-${l.M.crictl.value}}"
      REPOSITORY="$\{REPOSITORY:-${a.m.crictl.baseUrl}}"
      PATH_BIN="$\{REPOSITORY}/${a.m.crictl.templateUrlBin}"
      PATH_SHA256="$\{REPOSITORY}/${a.m.crictl.templateUrlBinCheckSum}"
      BIN_FILE="$\{PATH_BIN##*/}"
      CHECKSUM_FILE="$\{PATH_SHA256##*/}"
      INSTALL_PATH="${a.m.crictl.path}"


      LOG_TAG="crictl-installer"
      TMP_DIR="$(mktemp -d)"

      logger -t "$LOG_TAG" "[INFO] Checking current crictl version..."

      CURRENT_VERSION=$($INSTALL_PATH --version 2>/dev/null | awk '{print $3}' | sed 's/v//') || CURRENT_VERSION="none"
      COMPONENT_VERSION_CLEAN=$(echo "$COMPONENT_VERSION" | sed 's/^v//')

      logger -t "$LOG_TAG" "[INFO] Current: $CURRENT_VERSION, Target: $COMPONENT_VERSION_CLEAN"

      if [[ "$CURRENT_VERSION" != "$COMPONENT_VERSION_CLEAN" ]]; then
        logger -t "$LOG_TAG" "[INFO] Download URL: $PATH_BIN"
        logger -t "$LOG_TAG" "[INFO] Updating crictl to version $COMPONENT_VERSION_CLEAN..."

        cd "$TMP_DIR"
        logger -t "$LOG_TAG" "[INFO] Working directory: $PWD"

        logger -t "$LOG_TAG" "[INFO] Downloading crictl..."
        curl -fsSL -o "$BIN_FILE" "$PATH_BIN" || { logger -t "$LOG_TAG" "[ERROR] Failed to download crictl"; exit 1; }

        logger -t "$LOG_TAG" "[INFO] Downloading checksum file..."
        curl -fsSL -o "$CHECKSUM_FILE" "$PATH_SHA256" || { logger -t "$LOG_TAG" "[ERROR] Failed to download checksum file"; exit 1; }

        logger -t "$LOG_TAG" "[INFO] Verifying checksum..."
        awk -v file="$BIN_FILE" 'NF { print $1 "  " file; found = 1 } END { exit !found }' "$CHECKSUM_FILE" |
          sha256sum -c - || { logger -t "$LOG_TAG" "[ERROR] Checksum verification failed!"; exit 1; }

        logger -t "$LOG_TAG" "[INFO] Extracting files..."
        tar -C "$TMP_DIR" -xvf "$BIN_FILE"

        logger -t "$LOG_TAG" "[INFO] Installing crictl..."
        install -m 755 "$TMP_DIR/crictl" "$INSTALL_PATH"

        logger -t "$LOG_TAG" "[INFO] crictl successfully updated to $COMPONENT_VERSION_CLEAN."
        rm -rf "$TMP_DIR"

      else
        logger -t "$LOG_TAG" "[INFO] crictl is already up to date. Skipping installation."
      fi
    `};var u=n(9792),h=n(59804);const p={},m=void 0,b={},f=[];function k(e){return(0,r.jsxs)(h.A,{groupId:"install-type",children:[(0,r.jsxs)(u.A,{value:"Bash",children:[(0,r.jsx)("h4",{children:"Creating working directories"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
            mkdir -p /etc/default/crictl
          `}),(0,r.jsx)("h4",{children:"Environment variables"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
            cat <<EOF > /etc/default/crictl/download.env
            COMPONENT_VERSION="${l.M.crictl.value}"
            REPOSITORY="${a.m.crictl.baseUrl}"
            EOF
          `}),(0,r.jsx)("h4",{children:"Download instructions"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
            cat <<"EOF" > /etc/default/crictl/download-script.sh
            ${d.value}
            EOF
          `}),(0,r.jsx)("h4",{children:"Permission setup"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
            chmod +x /etc/default/crictl/download-script.sh
          `}),(0,r.jsx)("h4",{children:"Download service"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
            cat <<EOF > /usr/lib/systemd/system/crictl-install.service
            [Unit]
            Description=Install and update in-cloud component crictl
            After=network.target
            Wants=network-online.target

            [Service]
            Type=oneshot
            EnvironmentFile=-/etc/default/crictl/download.env
            ExecStart=/bin/bash -c "/etc/default/crictl/download-script.sh"
            RemainAfterExit=yes

            [Install]
            WantedBy=multi-user.target
            EOF
          `}),(0,r.jsx)("h4",{children:"Download"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
            systemctl enable crictl-install.service
            systemctl start crictl-install.service
          `})]}),(0,r.jsxs)(u.A,{value:"Cloud-init",children:[(0,r.jsx)("h4",{children:"Environment variables"}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
            - path: /etc/default/crictl/download.env
              owner: root:root
              permissions: '0644'
              content: |
                COMPONENT_VERSION="${l.M.crictl.value}"
                REPOSITORY="${a.m.crictl.baseUrl}"
          `}),(0,r.jsx)("h4",{children:"Download instructions/Permission setup"}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
            - path: /etc/default/crictl/download-script.sh
              owner: root:root
              permissions: '0755'
              content: |
                ${d.value}
          `}),(0,r.jsx)("h4",{children:"Download service"}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
            - path: /usr/lib/systemd/system/crictl-install.service
              owner: root:root
              permissions: '0644'
              content: |
                [Unit]
                Description=Install and update in-cloud component crictl
                After=network.target
                Wants=network-online.target

                [Service]
                Type=oneshot
                EnvironmentFile=-/etc/default/crictl/download.env
                ExecStart=/bin/bash -c "/etc/default/crictl/download-script.sh"
                RemainAfterExit=yes

                [Install]
                WantedBy=multi-user.target
          `}),(0,r.jsx)("h4",{children:"Download"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
            - systemctl enable crictl-install.service
            - systemctl start crictl-install.service
          `})]})]})}function g(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(k,{...e})}):k()}},83349(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeAPI/admissionConfig","title":"admissionConfig","description":"The kube-apiserver loads this Pod Security configuration at startup. The default profile is restricted, and kube-system is exempt. A namespace can override the default with Pod Security labels.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeAPI/admissionConfig.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeAPI","slug":"/tech-docs/kubernetes/components/kubeAPI/admissionConfig","permalink":"/en/tech-docs/kubernetes/components/kubeAPI/admissionConfig","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390),a=n(44349);const l=i.A`
  cat <<'EOF' > ${a.M.kubernetesBaseFolderPath.value}/admission/admission-config.yaml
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
`;const d={},u=void 0,h={},p=[];function m(e){const t={blockquote:"blockquote",code:"code",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["The kube-apiserver loads this Pod Security configuration at startup. The default profile is ",(0,r.jsx)(t.code,{children:"restricted"}),", and ",(0,r.jsx)(t.code,{children:"kube-system"})," is exempt. A namespace can override the default with Pod Security labels."]}),"\n"]}),"\n",(0,r.jsx)("h3",{children:"Create the working directory"}),"\n",(0,r.jsx)(c.A,{language:"bash",children:i.A`
  mkdir -p ${a.M.kubernetesBaseFolderPath.value}/admission
`}),"\n",(0,r.jsx)("h3",{children:"Working directory permissions"}),"\n",(0,r.jsx)(c.A,{language:"bash",children:i.A`
  chmod 0755 ${a.M.kubernetesBaseFolderPath.value}/admission
`}),"\n",(0,r.jsx)("h3",{children:"Create the Pod Security configuration"}),"\n",(0,r.jsx)(c.A,{language:"bash",children:l}),"\n",(0,r.jsx)("h3",{children:"Configuration file permissions"}),"\n",(0,r.jsx)(c.A,{language:"bash",children:i.A`
  chown 0:0 ${a.M.kubernetesBaseFolderPath.value}/admission/admission-config.yaml
  chmod 0644 ${a.M.kubernetesBaseFolderPath.value}/admission/admission-config.yaml
`})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},60939(e,t,n){n.r(t),n.d(t,{assets:()=>p,contentTitle:()=>h,default:()=>f,frontMatter:()=>u,metadata:()=>s,toc:()=>m});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeAPI/auditPolicy","title":"auditPolicy","description":"The audit policy defines which requests to the API Server are logged and with what level of detail. The file is loaded at kube-apiserver startup via --audit-policy-file; changes require a restart.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeAPI/auditPolicy.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeAPI","slug":"/tech-docs/kubernetes/components/kubeAPI/auditPolicy","permalink":"/en/tech-docs/kubernetes/components/kubeAPI/auditPolicy","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390),a=n(44349),l=n(51430);const d=i.A`
  cat <<'EOF' > ${a.M.kubernetesAPIAuditPolicyPath.value}
  ${l.k.data.value}
  EOF
`;const u={},h=void 0,p={},m=[];function b(e){const t={blockquote:"blockquote",code:"code",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["The audit policy defines which requests to the API Server are logged and with what level of detail. The file is loaded at kube-apiserver startup via ",(0,r.jsx)(t.code,{children:"--audit-policy-file"}),"; changes require a restart."]}),"\n"]}),"\n",(0,r.jsx)("h3",{children:"Create the working directory"}),"\n",(0,r.jsx)(c.A,{language:"bash",children:i.A`
  mkdir -p /etc/kubernetes /var/log/kubernetes/audit
`}),"\n",(0,r.jsx)("h3",{children:"Working directory permissions"}),"\n",(0,r.jsx)(c.A,{language:"bash",children:i.A`
  chmod 0755 /etc/kubernetes
  chown -R 65011:65011 /var/log/kubernetes/audit
  chmod 0750 /var/log/kubernetes/audit
`}),"\n",(0,r.jsx)("h3",{children:"Create the audit policy"}),"\n",(0,r.jsx)(c.A,{language:"bash",children:d}),"\n",(0,r.jsx)("h3",{children:"Audit policy file permissions"}),"\n",(0,r.jsx)(c.A,{language:"bash",children:i.A`
  chown 0:0 ${a.M.kubernetesAPIAuditPolicyPath.value}
  chmod 0644 ${a.M.kubernetesAPIAuditPolicyPath.value}
`})]})}function f(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(b,{...e})}):b(e)}},7228(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>d,default:()=>m,frontMatter:()=>l,metadata:()=>s,toc:()=>h});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeAPI/kubeadm","title":"kubeadm","description":"Manifest generation","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeAPI/kubeadm.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeAPI","slug":"/tech-docs/kubernetes/components/kubeAPI/kubeadm","permalink":"/en/tech-docs/kubernetes/components/kubeAPI/kubeadm","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(44349),c=n(57390),a=n(84146);const l={},d=void 0,u={},h=[];function p(e){const t={admonition:"admonition",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Manifest generation"}),"\n",(0,r.jsx)(c.A,{language:"bash",className:"kube-api-manifest-command",children:a.A`
  kubeadm init phase control-plane apiserver \\
    --config=${i.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,r.jsx)(t.admonition,{title:"Command output",type:"note",children:(0,r.jsx)(c.A,{language:"text",className:"kube-api-manifest-command",children:'[control-plane] Creating static Pod manifest for "kube-apiserver"'})})]})}function m(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(p,{...e})}):p(e)}},15944(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeAPI/staticPod","title":"staticPod","description":"Environment variables","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeAPI/staticPod.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeAPI","slug":"/tech-docs/kubernetes/components/kubeAPI/staticPod","permalink":"/en/tech-docs/kubernetes/components/kubeAPI/staticPod","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(99699),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){const{Details:t}={...(0,o.R)(),...e.components};return t||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Environment variables"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
    export MACHINE_LOCAL_ADDRESS=${c.M.virtualMachineLocalAddress.value}
  `}),"\n",(0,r.jsx)("h4",{children:"Working directory"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
      mkdir -p ${c.M.kubernetesBaseFolderPath.value}/manifests
  `}),"\n",(0,r.jsxs)(t,{className:"custom-blue-block",children:[(0,r.jsx)("summary",{children:"Static Pod Kube-apiserver"}),(0,r.jsx)("h4",{children:"Manifest generation"}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
  cat <<EOF > ${c.M.kubernetesBaseFolderPath.value}/manifests/kube-apiserver.yaml
  ${(0,i.Hy)("kube-apiserver")}
  EOF
`})]})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},82121(e,t,n){n.r(t),n.d(t,{assets:()=>d,contentTitle:()=>l,default:()=>p,frontMatter:()=>a,metadata:()=>s,toc:()=>u});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeadm/checkBIN","title":"checkBIN","description":"Installation verification","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeadm/checkBIN.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeadm","slug":"/tech-docs/kubernetes/components/kubeadm/checkBIN","permalink":"/en/tech-docs/kubernetes/components/kubeadm/checkBIN","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(94949),c=n(68741);const a={},l=void 0,d={},u=[];function h(e){const{Details:t}={...(0,o.R)(),...e.components};return t||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Installation verification"}),"\n",(0,r.jsxs)(t,{className:"custom-blue-block",children:[(0,r.jsx)("summary",{children:"Installation verification"}),(0,r.jsx)(i.N,{binaryName:"kubeadm",version:c.M.kubernetes.value,installSteps:["Extracting files...","Installing binaries..."],successMessage:"kubeadm successfully updated to",grepCommand:"'kubeadm$'",lsOutput:"-rwxr-xr-x  1 root root  50253976 Aug 14  2024 kubeadm"}),(0,r.jsx)(i.y,{command:"kubeadm version -o short",output:c.M.kubernetes.value})]})]})}function p(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(h,{...e})}):h(e)}},37033(e,t,n){n.r(t),n.d(t,{assets:()=>l,contentTitle:()=>a,default:()=>h,frontMatter:()=>c,metadata:()=>s,toc:()=>d});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeadm/checkComponent","title":"checkComponent","description":"Configuration verification","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeadm/checkComponent.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeadm","slug":"/tech-docs/kubernetes/components/kubeadm/checkComponent","permalink":"/en/tech-docs/kubernetes/components/kubeadm/checkComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(57017);const c={},a=void 0,l={},d=[...i.toc];function u(e){const{Details:t}={...(0,o.R)(),...e.components};return t||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h3",{children:"Configuration verification"}),"\n",(0,r.jsxs)(t,{className:"custom-blue-block",children:[(0,r.jsx)("summary",{children:"Configuration verification"}),(0,r.jsx)(i.default,{})]})]})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(u,{...e})}):u(e)}},57017(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>d,default:()=>m,frontMatter:()=>l,metadata:()=>s,toc:()=>h});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeadm/checks/statusConfigFiles","title":"statusConfigFiles","description":"{dedent`","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeadm/checks/statusConfigFiles.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeadm/checks","slug":"/tech-docs/kubernetes/components/kubeadm/checks/statusConfigFiles","permalink":"/en/tech-docs/kubernetes/components/kubeadm/checks/statusConfigFiles","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390),a=n(44349);const l={},d=void 0,u={},h=[];function p(e){const t={admonition:"admonition",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(c.A,{language:"bash",children:i.A`
  ls -al ${a.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,r.jsx)(t.admonition,{title:"Command output",type:"note",children:(0,r.jsx)(c.A,{language:"bash",children:i.A`
  -rw-r--r-- 1 root root 6463 Feb 18 15:20 ${a.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`})})]})}function m(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(p,{...e})}):p(e)}},35981(e,t,n){n.r(t),n.d(t,{assets:()=>k,contentTitle:()=>f,default:()=>j,frontMatter:()=>b,metadata:()=>s,toc:()=>g});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeadm/configs/initConfig","title":"initConfig","description":"kubeadm configuration for cluster initialization","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeadm/configs/initConfig.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeadm/configs","slug":"/tech-docs/kubernetes/components/kubeadm/configs/initConfig","permalink":"/en/tech-docs/kubernetes/components/kubeadm/configs/initConfig","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390),a=n(9792),l=n(59804),d=n(44349),u=n(56223),h=n(12480),p=n(26225),m=n(99699);const b={},f=void 0,k={},g=[];function x(e){const t={admonition:"admonition",code:"code",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:"kubeadm configuration for cluster initialization"}),(0,r.jsx)(t.p,{children:"Generate the client control plane patches before running kubeadm. The same directory is used for individual phases and a full initialization."}),(0,r.jsxs)(l.A,{groupId:"install-type",children:[(0,r.jsxs)(a.A,{value:"Bash",children:[(0,r.jsx)("h4",{children:"Environment variables for configuration file template"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
        export CLUSTER_NAME='${d.M.clusterName.value}'
        export BASE_DOMAIN='${d.M.kubernetesBaseDomain.value}'
        export INTERNAL_API=api.${d.M.kubernetesClusterExternalDomain.value}
        export MACHINE_LOCAL_ADDRESS=${d.M.virtualMachineLocalAddress.value}
        CERTIFICATE_UPLOAD_KEY="$(kubeadm certs certificate-key)"
        BOOTSTRAP_TOKEN="$(kubeadm token generate)"
      `}),(0,r.jsx)("h4",{children:"kubeadm configuration file for cluster initialization"}),(0,r.jsx)(t.admonition,{type:"warning",children:(0,r.jsxs)(t.p,{children:["Note that in this configuration file the ",(0,r.jsx)(t.code,{children:"addons"})," installation phase is skipped."]})}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
        install -m 0600 /dev/null ${d.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
        cat <<EOF > ${d.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
        ---
        apiVersion: kubeadm.k8s.io/v1beta4
        kind: InitConfiguration
        skipPhases:
          - addon
        bootstrapTokens:
          - token: "$\{BOOTSTRAP_TOKEN}"
            description: "kubeadm bootstrap token"
            ttl: "24h"
        certificateKey: $\{CERTIFICATE_UPLOAD_KEY}
        localAPIEndpoint:
          advertiseAddress: $\{MACHINE_LOCAL_ADDRESS}
          bindPort: ${u.L.securePort.value}
        patches:
          directory: ${d.M.kubernetesBaseFolderPath.value}/patches
        nodeRegistration:
          criSocket: "unix://${d.M.criEndpoint.value}"
          kubeletExtraArgs:
            ${(0,m.QJ)(p.Y4)}
          imagePullPolicy: IfNotPresent
          ignorePreflightErrors:
            # > When building the cluster step by step rather than running a single command,
            # > you need to specify exceptions in the ignorePreflightErrors parameter
            # > so that the kubeadm init phase preflight command runs without obstacles.
            # > To do this, the following exceptions are added to nodeRegistration:
            - FileAvailable--etc-kubernetes-manifests-kube-apiserver.yaml
            - FileAvailable--etc-kubernetes-manifests-kube-controller-manager.yaml
            - FileAvailable--etc-kubernetes-manifests-kube-scheduler.yaml
            - FileAvailable--etc-kubernetes-manifests-etcd.yaml
        ---
        ${h.I.data.value}
        EOF
      `})]}),(0,r.jsxs)(a.A,{value:"Cloud-init",children:[(0,r.jsxs)(t.p,{children:["A full ",(0,r.jsx)(t.code,{children:"kubeadm init --upload-certs"})," generates fresh values when the token and certificate key are omitted. For separate phases, generate both values once as in the Bash tab and store them in ",(0,r.jsx)(t.code,{children:"bootstrapTokens"})," and ",(0,r.jsx)(t.code,{children:"certificateKey"})," in the same init file."]}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
        - path: ${d.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
          owner: root:root
          permissions: '0600'
          content: |
            ---
            apiVersion: kubeadm.k8s.io/v1beta4
            kind: InitConfiguration
            skipPhases:
              - addon
            patches:
              directory: ${d.M.kubernetesBaseFolderPath.value}/patches
            nodeRegistration:
              criSocket: "unix://${d.M.criEndpoint.value}"
              kubeletExtraArgs:
                ${(0,m.QJ)(p.Y4)}
              imagePullPolicy: IfNotPresent
              ignorePreflightErrors:
                # > When building the cluster step by step rather than running a single command,
                # > you need to specify exceptions in the ignorePreflightErrors parameter
                # > so that the kubeadm init phase preflight command runs without obstacles.
                # > To do this, the following exceptions are added to nodeRegistration:
                - FileAvailable--etc-kubernetes-manifests-kube-apiserver.yaml
                - FileAvailable--etc-kubernetes-manifests-kube-controller-manager.yaml
                - FileAvailable--etc-kubernetes-manifests-kube-scheduler.yaml
                - FileAvailable--etc-kubernetes-manifests-etcd.yaml
            ---
            # Use the same stable API hostname as JoinConfiguration.
            ${(0,h.b)(d.M.clusterName.value,`api.${d.M.clusterName.value}.${d.M.kubernetesBaseDomain.value}`)}
      `})]})]})]})}function j(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(x,{...e})}):x(e)}},36864(e,t,n){n.r(t),n.d(t,{assets:()=>b,contentTitle:()=>m,default:()=>g,frontMatter:()=>p,metadata:()=>s,toc:()=>f});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeadm/configs/joinConfigCP","title":"joinConfigCP","description":"Kubeadm configuration for joining a master node to the cluster","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeadm/configs/joinConfigCP.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeadm/configs","slug":"/tech-docs/kubernetes/components/kubeadm/configs/joinConfigCP","permalink":"/en/tech-docs/kubernetes/components/kubeadm/configs/joinConfigCP","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(57390),c=n(56223),a=n(84146),l=n(44349),d=n(285),u=n(26225),h=n(99699);const p={},m=void 0,b={},f=[];function k(e){const t={code:"code",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:"Kubeadm configuration for joining a master node to the cluster"}),(0,r.jsx)(t.p,{children:"Create the same control plane patches on the joining node before kubeadm generates its static Pod manifests."}),(0,r.jsxs)(t.p,{children:["On a working control-plane node, run ",(0,r.jsx)(t.code,{children:"kubeadm token create --kubeconfig=/etc/kubernetes/super-admin.conf --print-join-command"}),". Enter the token after ",(0,r.jsx)(t.code,{children:"--token"})," and the CA public key hash after ",(0,r.jsx)(t.code,{children:"--discovery-token-ca-cert-hash"}),", including the ",(0,r.jsx)(t.code,{children:"sha256:"})," prefix. Use the certificate key printed by the upload-certs phase."]}),(0,r.jsx)("h4",{children:"Environment variables for configuration file template"}),(0,r.jsx)(i.A,{language:"bash",children:a.A`
      export MACHINE_LOCAL_ADDRESS="${l.M.virtualMachineLocalAddress.value}"
      export CLUSTER_API_ENDPOINT=api.${l.M.clusterName.value}.${l.M.kubernetesBaseDomain.value}
      read -r -p "Certificate upload key: " CERTIFICATE_UPLOAD_KEY
      read -r -p "Bootstrap token: " BOOTSTRAP_TOKEN
      read -r -p "CA public key hash (sha256:...): " CA_CERT_HASH

    `}),(0,r.jsx)("h4",{children:"Kubeadm configuration file for joining a master to the cluster"}),(0,r.jsx)(i.A,{language:"bash",children:a.A`
    install -m 0600 /dev/null ${l.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
    cat <<EOF > ${l.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
    ---
    apiVersion: kubeadm.k8s.io/v1beta4
    kind: JoinConfiguration
    patches:
      directory: ${l.M.kubernetesBaseFolderPath.value}/patches
    nodeRegistration:
      criSocket: "unix://${l.M.criEndpoint.value}"
      kubeletExtraArgs:
        ${(0,h.QJ)(u.Y4)}
    controlPlane:
      localAPIEndpoint:
        advertiseAddress: $\{MACHINE_LOCAL_ADDRESS}
        bindPort: ${d.h.kubeAPIServer.portNumber}
      certificateKey: $\{CERTIFICATE_UPLOAD_KEY}
    discovery:
      bootstrapToken:
        apiServerEndpoint: $\{CLUSTER_API_ENDPOINT}:${c.L.securePort.value}
        caCertHashes:
          - "$\{CA_CERT_HASH}"
        token: "$\{BOOTSTRAP_TOKEN}"
    EOF
  `})]})}function g(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(k,{...e})}):k(e)}},89878(e,t,n){n.r(t),n.d(t,{assets:()=>m,contentTitle:()=>p,default:()=>k,frontMatter:()=>h,metadata:()=>s,toc:()=>b});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeadm/configs/joinConfigDP","title":"joinConfigDP","description":"Kubeadm configuration for joining a worker node to the cluster","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeadm/configs/joinConfigDP.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeadm/configs","slug":"/tech-docs/kubernetes/components/kubeadm/configs/joinConfigDP","permalink":"/en/tech-docs/kubernetes/components/kubeadm/configs/joinConfigDP","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(57390),c=n(56223),a=n(84146),l=n(44349),d=n(26225),u=n(99699);const h={},p=void 0,m={},b=[];function f(e){const t={code:"code",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:"Kubeadm configuration for joining a worker node to the cluster"}),(0,r.jsxs)(t.p,{children:["On a working control-plane node, run ",(0,r.jsx)(t.code,{children:"kubeadm token create --kubeconfig=/etc/kubernetes/super-admin.conf --print-join-command"}),". Enter the token after ",(0,r.jsx)(t.code,{children:"--token"})," and the CA public key hash after ",(0,r.jsx)(t.code,{children:"--discovery-token-ca-cert-hash"}),", including the ",(0,r.jsx)(t.code,{children:"sha256:"})," prefix."]}),(0,r.jsx)("h4",{children:"Environment variables for configuration file template"}),(0,r.jsx)(i.A,{language:"bash",children:a.A`
      export CLUSTER_API_ENDPOINT=api.${l.M.clusterName.value}.${l.M.kubernetesBaseDomain.value}
      read -r -p "Bootstrap token: " BOOTSTRAP_TOKEN
      read -r -p "CA public key hash (sha256:...): " CA_CERT_HASH
    `}),(0,r.jsx)("h4",{children:"Kubeadm configuration file for joining a worker to the cluster"}),(0,r.jsx)(i.A,{language:"bash",children:a.A`
    install -m 0600 /dev/null ${l.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
    cat <<EOF > ${l.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
    ---
    apiVersion: kubeadm.k8s.io/v1beta4
    kind: JoinConfiguration
    nodeRegistration:
      criSocket: "unix://${l.M.criEndpoint.value}"
      kubeletExtraArgs:
        ${(0,u.QJ)(d.a9)}
    discovery:
      bootstrapToken:
        apiServerEndpoint: $\{CLUSTER_API_ENDPOINT}:${c.L.securePort.value}
        caCertHashes:
          - "$\{CA_CERT_HASH}"
        token: "$\{BOOTSTRAP_TOKEN}"
    EOF
  `})]})}function k(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(f,{...e})}):f(e)}},2320(e,t,n){n.r(t),n.d(t,{assets:()=>l,contentTitle:()=>a,default:()=>h,frontMatter:()=>c,metadata:()=>s,toc:()=>d});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeadm/lifecycleDownloadComponent","title":"lifecycleDownloadComponent","description":"Component installation steps","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeadm/lifecycleDownloadComponent.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeadm","slug":"/tech-docs/kubernetes/components/kubeadm/lifecycleDownloadComponent","permalink":"/en/tech-docs/kubernetes/components/kubeadm/lifecycleDownloadComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(96336);const c={},a=void 0,l={},d=[...i.toc];function u(e){const t={li:"li",ul:"ul",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h3",{children:"Component installation steps"}),"\n",(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsx)(t.li,{children:"Creating working directories."}),"\n",(0,r.jsx)(t.li,{children:"Environment variables."}),"\n",(0,r.jsx)(t.li,{children:"Download instructions."}),"\n",(0,r.jsx)(t.li,{children:"Permission setup."}),"\n",(0,r.jsx)(t.li,{children:"Download service."}),"\n",(0,r.jsx)(t.li,{children:"Starting the download service."}),"\n"]}),"\n",(0,r.jsx)(i.default,{})]})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(u,{...e})}):u(e)}},85092(e,t,n){n.r(t),n.d(t,{assets:()=>d,contentTitle:()=>l,default:()=>p,frontMatter:()=>a,metadata:()=>s,toc:()=>u});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeadm/lifecycleSettingsComponentCP","title":"lifecycleSettingsComponentCP","description":"Component configuration steps","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeadm/lifecycleSettingsComponentCP.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeadm","slug":"/tech-docs/kubernetes/components/kubeadm/lifecycleSettingsComponentCP","permalink":"/en/tech-docs/kubernetes/components/kubeadm/lifecycleSettingsComponentCP","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(25192),c=n(26329);const a={},l=void 0,d={},u=[...c.toc,...i.toc];function h(e){const t={a:"a",admonition:"admonition",li:"li",p:"p",ul:"ul",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h3",{children:"Component configuration steps"}),"\n",(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsx)(t.li,{children:"Creating working directories."}),"\n",(0,r.jsx)(t.li,{children:"Component configuration"}),"\n"]}),"\n",(0,r.jsxs)(t.admonition,{title:"Note",type:"warning",children:[(0,r.jsx)(t.p,{children:"This section depends on the following documents:"}),(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:"/tech-docs/kubernetes/components/kubelet/lifecycleDownload",children:"Kubelet Install"}),"."]}),"\n",(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:"/tech-docs/kubernetes/components/containerd/lifecycleDownload",children:"Containerd Install"}),"."]}),"\n",(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:"/tech-docs/kubernetes/components/runc/lifecycleDownload",children:"Runc Install"}),"."]}),"\n"]})]}),"\n",(0,r.jsx)("h3",{children:"Creating working directories"}),"\n",(0,r.jsx)(c.default,{}),"\n",(0,r.jsx)("h3",{children:"Component configuration"}),"\n",(0,r.jsx)(i.default,{})]})}function p(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(h,{...e})}):h(e)}},26338(e,t,n){n.r(t),n.d(t,{assets:()=>d,contentTitle:()=>l,default:()=>p,frontMatter:()=>a,metadata:()=>s,toc:()=>u});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeadm/lifecycleSettingsComponentDP","title":"lifecycleSettingsComponentDP","description":"Component setup steps","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeadm/lifecycleSettingsComponentDP.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeadm","slug":"/tech-docs/kubernetes/components/kubeadm/lifecycleSettingsComponentDP","permalink":"/en/tech-docs/kubernetes/components/kubeadm/lifecycleSettingsComponentDP","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(39484),c=n(26329);const a={},l=void 0,d={},u=[...c.toc,...i.toc];function h(e){const t={a:"a",admonition:"admonition",li:"li",p:"p",ul:"ul",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h3",{children:"Component setup steps"}),"\n",(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsx)(t.li,{children:"Creating working directories."}),"\n",(0,r.jsx)(t.li,{children:"Component configuration"}),"\n"]}),"\n",(0,r.jsxs)(t.admonition,{title:"Note",type:"warning",children:[(0,r.jsx)(t.p,{children:"This section depends on the following documents:"}),(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:"/tech-docs/kubernetes/components/kubelet/lifecycleDownload",children:"Kubelet Install"}),"."]}),"\n",(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:"/tech-docs/kubernetes/components/containerd/lifecycleDownload",children:"Containerd Install"}),"."]}),"\n",(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:"/tech-docs/kubernetes/components/runc/lifecycleDownload",children:"Runc Install"}),"."]}),"\n"]})]}),"\n",(0,r.jsx)("h3",{children:"Creating working directories"}),"\n",(0,r.jsx)(c.default,{}),"\n",(0,r.jsx)("h3",{children:"Component configuration"}),"\n",(0,r.jsx)(i.default,{})]})}function p(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(h,{...e})}):h(e)}},25192(e,t,n){n.r(t),n.d(t,{assets:()=>m,contentTitle:()=>p,default:()=>k,frontMatter:()=>h,metadata:()=>s,toc:()=>b});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeadm/payload/configFilesCP","title":"configFilesCP","description":"The kubeadm configuration describes InitConfiguration parameters (bootstrap tokens, nodeRegistration, skipPhases) and ClusterConfiguration (controlPlaneEndpoint, network subnets, control plane component arguments). The init tab is used when creating the first node, join \u2014 when adding subsequent ones.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeadm/payload/configFilesCP.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeadm/payload","slug":"/tech-docs/kubernetes/components/kubeadm/payload/configFilesCP","permalink":"/en/tech-docs/kubernetes/components/kubeadm/payload/configFilesCP","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(36864),c=n(35981),a=n(98982),l=n(28415),d=n(9792),u=n(59804);const h={},p=void 0,m={},b=[...a.toc,...c.toc,...l.toc,...i.toc];function f(e){const t={blockquote:"blockquote",code:"code",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["The ",(0,r.jsx)(t.code,{children:"kubeadm"})," configuration describes ",(0,r.jsx)(t.code,{children:"InitConfiguration"})," parameters (bootstrap tokens, nodeRegistration, skipPhases) and ",(0,r.jsx)(t.code,{children:"ClusterConfiguration"})," (controlPlaneEndpoint, network subnets, control plane component arguments). The ",(0,r.jsx)(t.code,{children:"init"})," tab is used when creating the first node, ",(0,r.jsx)(t.code,{children:"join"})," \u2014 when adding subsequent ones."]}),"\n"]}),"\n",(0,r.jsxs)(u.A,{groupId:"phase",children:[(0,r.jsx)(d.A,{value:"init",label:"Init",children:(0,r.jsxs)(n,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:"Kubeadm Configuration"}),(0,r.jsx)(a.default,{}),(0,r.jsx)(c.default,{})]})}),(0,r.jsx)(d.A,{value:"join",label:"Join",children:(0,r.jsxs)(n,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:"Kubeadm Configuration"}),(0,r.jsx)(l.default,{}),(0,r.jsx)(i.default,{})]})})]})]})}function k(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(f,{...e})}):f(e)}},39484(e,t,n){n.r(t),n.d(t,{assets:()=>l,contentTitle:()=>a,default:()=>h,frontMatter:()=>c,metadata:()=>s,toc:()=>d});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeadm/payload/configFilesDP","title":"configFilesDP","description":"The kubeadm configuration for a worker node describes JoinConfiguration parameters (bootstrap token, apiServerEndpoint). It is used when joining a worker to an existing cluster.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeadm/payload/configFilesDP.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeadm/payload","slug":"/tech-docs/kubernetes/components/kubeadm/payload/configFilesDP","permalink":"/en/tech-docs/kubernetes/components/kubeadm/payload/configFilesDP","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(89878);const c={},a=void 0,l={},d=[...i.toc];function u(e){const t={blockquote:"blockquote",code:"code",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["The ",(0,r.jsx)(t.code,{children:"kubeadm"})," configuration for a worker node describes ",(0,r.jsx)(t.code,{children:"JoinConfiguration"})," parameters (bootstrap token, apiServerEndpoint). It is used when joining a worker to an existing cluster."]}),"\n"]}),"\n",(0,r.jsxs)(n,{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:"Kubeadm Configuration"}),(0,r.jsx)(i.default,{})]})]})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(u,{...e})}):u(e)}},26329(e,t,n){n.r(t),n.d(t,{assets:()=>d,contentTitle:()=>l,default:()=>p,frontMatter:()=>a,metadata:()=>s,toc:()=>u});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeadm/payload/dir","title":"dir","description":"{dedent`","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeadm/payload/dir.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeadm/payload","slug":"/tech-docs/kubernetes/components/kubeadm/payload/dir","permalink":"/en/tech-docs/kubernetes/components/kubeadm/payload/dir","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390);const a={},l=void 0,d={},u=[];function h(e){return(0,r.jsx)(c.A,{language:"bash",children:i.A`
  mkdir -p /var/run/kubeadm/
`})}function p(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(h,{...e})}):h()}},96336(e,t,n){n.r(t),n.d(t,{assets:()=>b,contentTitle:()=>m,default:()=>g,frontMatter:()=>p,metadata:()=>s,toc:()=>f});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeadm/payload/downloadBIN","title":"downloadBIN","description":"Creating working directories","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeadm/payload/downloadBIN.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeadm/payload","slug":"/tech-docs/kubernetes/components/kubeadm/payload/downloadBIN","permalink":"/en/tech-docs/kubernetes/components/kubeadm/payload/downloadBIN","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390),a=n(58700),l=n(68741);const d={value:i.A`
      #!/bin/bash
      set -Eeuo pipefail

      ${a.P}

      COMPONENT_VERSION="$\{COMPONENT_VERSION:-${l.M.kubernetes.value}}"
      REPOSITORY="$\{REPOSITORY:-${a.m.kubeadm.baseUrl}}"
      PATH_BIN="$\{REPOSITORY}/${a.m.kubeadm.templateUrlBin}"
      PATH_SHA256="$\{REPOSITORY}/${a.m.kubeadm.templateUrlBinCheckSum}"
      BIN_FILE="$\{PATH_BIN##*/}"
      CHECKSUM_FILE="$\{PATH_SHA256##*/}"
      INSTALL_PATH="${a.m.kubeadm.path}"


      LOG_TAG="kubeadm-installer"
      TMP_DIR="$(mktemp -d)"

      logger -t "$LOG_TAG" "[INFO] Checking current kubeadm version..."

      CURRENT_VERSION=$($INSTALL_PATH version -o json 2>/dev/null | jq -r '.clientVersion.gitVersion' | sed 's/^v//') || CURRENT_VERSION="none"
      COMPONENT_VERSION_CLEAN=$(echo "$COMPONENT_VERSION" | sed 's/^v//')

      logger -t "$LOG_TAG" "[INFO] Current: $CURRENT_VERSION, Target: $COMPONENT_VERSION_CLEAN"

      if [[ "$CURRENT_VERSION" != "$COMPONENT_VERSION_CLEAN" ]]; then
        logger -t "$LOG_TAG" "[INFO] Download URL: $PATH_BIN"
        logger -t "$LOG_TAG" "[INFO] Updating kubeadm to version $COMPONENT_VERSION_CLEAN..."

        cd "$TMP_DIR"
        logger -t "$LOG_TAG" "[INFO] Working directory: $PWD"

        logger -t "$LOG_TAG" "[INFO] Downloading kubeadm..."
        curl -fsSL -o "$BIN_FILE" "$PATH_BIN" || { logger -t "$LOG_TAG" "[ERROR] Failed to download kubeadm"; exit 1; }

        logger -t "$LOG_TAG" "[INFO] Downloading checksum file..."
        curl -fsSL -o "$CHECKSUM_FILE" "$PATH_SHA256" || { logger -t "$LOG_TAG" "[ERROR] Failed to download checksum file"; exit 1; }

        logger -t "$LOG_TAG" "[INFO] Verifying checksum..."
        awk -v file="$BIN_FILE" 'NF { print $1 "  " file; found = 1 } END { exit !found }' "$CHECKSUM_FILE" |
          sha256sum -c - || { logger -t "$LOG_TAG" "[ERROR] Checksum verification failed!"; exit 1; }

        logger -t "$LOG_TAG" "[INFO] Installing kubeadm..."
        install -m 755 "$BIN_FILE" "$INSTALL_PATH"

        logger -t "$LOG_TAG" "[INFO] kubeadm successfully updated to $COMPONENT_VERSION_CLEAN."
        rm -rf "$TMP_DIR"

      else
        logger -t "$LOG_TAG" "[INFO] kubeadm is already up to date. Skipping installation."
      fi
    `};var u=n(9792),h=n(59804);const p={},m=void 0,b={},f=[];function k(e){return(0,r.jsxs)(h.A,{groupId:"install-type",children:[(0,r.jsxs)(u.A,{value:"Bash",children:[(0,r.jsx)("h4",{children:"Creating working directories"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
            mkdir -p /etc/default/kubeadm
          `}),(0,r.jsx)("h4",{children:"Environment variables"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
            cat <<EOF > /etc/default/kubeadm/download.env
            COMPONENT_VERSION="${l.M.kubernetes.value}"
            REPOSITORY="${a.m.kubeadm.baseUrl}"
            EOF
          `}),(0,r.jsx)("h4",{children:"Download instructions"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
          cat <<"EOF" > /etc/default/kubeadm/download-script.sh
          ${d.value}
          EOF
        `}),(0,r.jsx)("h4",{children:"Permission setup"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
          chmod +x /etc/default/kubeadm/download-script.sh
        `}),(0,r.jsx)("h4",{children:"Download service"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
          cat <<EOF > /usr/lib/systemd/system/kubeadm-install.service
          [Unit]
          Description=Install and update kubeadm
          After=network.target
          Wants=network-online.target

          [Service]
          Type=oneshot
          EnvironmentFile=-/etc/default/kubeadm/download.env
          ExecStart=/bin/bash -c "/etc/default/kubeadm/download-script.sh"
          RemainAfterExit=yes

          [Install]
          WantedBy=multi-user.target
          EOF
        `}),(0,r.jsx)("h4",{children:"Download"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
          systemctl enable kubeadm-install.service
          systemctl start kubeadm-install.service
        `})]}),(0,r.jsxs)(u.A,{value:"Cloud-init",children:[(0,r.jsx)("h4",{children:"Environment variables"}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
          - path: /etc/default/kubeadm/download.env
            owner: root:root
            permissions: '0644'
            content: |
              COMPONENT_VERSION="${l.M.kubernetes.value}"
              REPOSITORY="${a.m.kubeadm.baseUrl}"
        `}),(0,r.jsx)("h4",{children:"Download instructions/Permission setup"}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
          - path: /etc/default/kubeadm/download-script.sh
            owner: root:root
            permissions: '0755'
            content: |
              ${d.value}
        `}),(0,r.jsx)("h4",{children:"Download service"}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
          - path: /usr/lib/systemd/system/kubeadm-install.service
            owner: root:root
            permissions: '0644'
            content: |
              [Unit]
              Description=Install and update kubeadm
              After=network.target
              Wants=network-online.target

              [Service]
              Type=oneshot
              EnvironmentFile=-/etc/default/kubeadm/download.env
              ExecStart=/bin/bash -c "/etc/default/kubeadm/download-script.sh"
              RemainAfterExit=yes

              [Install]
              WantedBy=multi-user.target
        `}),(0,r.jsx)("h4",{children:"Download"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
          - systemctl enable kubeadm-install.service
          - systemctl start kubeadm-install.service
        `})]})]})}function g(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(k,{...e})}):k()}},44617(e,t,n){n.r(t),n.d(t,{assets:()=>p,contentTitle:()=>h,default:()=>f,frontMatter:()=>u,metadata:()=>s,toc:()=>m});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeadmStaticPodPatches","title":"kubeadmStaticPodPatches","description":"<Details","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeadmStaticPodPatches.mdx","sourceDirName":"tech-docs/kubernetes/components","slug":"/tech-docs/kubernetes/components/kubeadmStaticPodPatches","permalink":"/en/tech-docs/kubernetes/components/kubeadmStaticPodPatches","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(99699),c=n(57390),a=n(69623),l=n(9792),d=n(59804);const u={},h=void 0,p={},m=[];function b(e){const t={admonition:"admonition",code:"code",p:"p",span:"span",summary:"summary",...(0,o.R)(),...e.components};return(0,r.jsxs)(a.A,{className:"kubeadm-static-pod-patches",summary:(0,r.jsx)(t.summary,{children:(0,r.jsxs)(t.span,{className:"static-pod-summary",children:[(0,r.jsx)(t.span,{children:"Static Pod patches for kubeadm"}),(0,r.jsx)(t.span,{className:"obligatory-note-orange",children:"\u25cf Required for kubeadm"})]})}),children:[(0,r.jsx)(t.p,{children:"On each control-plane node, run the commands in every tab as root before generating the static Pod manifests."}),(0,r.jsx)(t.admonition,{title:"Updating from a previous revision",type:"warning",children:(0,r.jsxs)(t.p,{children:["If you are updating from the previous revision, move ",(0,r.jsx)(t.code,{children:"kube-apiserver+strategic.yaml"}),", ",(0,r.jsx)(t.code,{children:"kube-controller-manager+strategic.yaml"}),", and ",(0,r.jsx)(t.code,{children:"kube-scheduler+strategic.yaml"})," out of ",(0,r.jsx)(t.code,{children:"/etc/kubernetes/patches"}),". Kubeadm applies all patches in this directory."]})}),(0,r.jsxs)(d.A,{children:[(0,r.jsx)(l.A,{value:"kube-apiserver",children:(0,r.jsx)(c.A,{language:"bash",children:(0,i.O7)("kube-apiserver")})}),(0,r.jsx)(l.A,{value:"kube-controller-manager",children:(0,r.jsx)(c.A,{language:"bash",children:(0,i.O7)("kube-controller-manager")})}),(0,r.jsx)(l.A,{value:"kube-scheduler",children:(0,r.jsx)(c.A,{language:"bash",children:(0,i.O7)("kube-scheduler")})}),!1!==e.includeEtcd&&(0,r.jsx)(l.A,{value:"etcd",children:(0,r.jsx)(c.A,{language:"bash",children:(0,i.O7)("etcd")})})]})]})}function f(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(b,{...e})}):b(e)}},8897(e,t,n){n.r(t),n.d(t,{assets:()=>l,contentTitle:()=>a,default:()=>h,frontMatter:()=>c,metadata:()=>s,toc:()=>d});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubectl/checkBIN","title":"checkBIN","description":"Installation verification","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubectl/checkBIN.mdx","sourceDirName":"tech-docs/kubernetes/components/kubectl","slug":"/tech-docs/kubernetes/components/kubectl/checkBIN","permalink":"/en/tech-docs/kubernetes/components/kubectl/checkBIN","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(90084);const c={},a=void 0,l={},d=[...i.toc];function u(e){const{Details:t}={...(0,o.R)(),...e.components};return t||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h3",{children:"Installation verification"}),"\n",(0,r.jsxs)(t,{className:"custom-blue-block",children:[(0,r.jsx)("summary",{children:"Installation verification"}),(0,r.jsx)(i.default,{})]})]})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(u,{...e})}):u(e)}},4588(e,t,n){n.r(t),n.d(t,{assets:()=>b,contentTitle:()=>m,default:()=>g,frontMatter:()=>p,metadata:()=>s,toc:()=>f});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubectl/downloadBIN","title":"downloadBIN","description":"Creating working directories","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubectl/downloadBIN.mdx","sourceDirName":"tech-docs/kubernetes/components/kubectl","slug":"/tech-docs/kubernetes/components/kubectl/downloadBIN","permalink":"/en/tech-docs/kubernetes/components/kubectl/downloadBIN","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390),a=n(58700),l=n(68741);const d={value:i.A`
      #!/bin/bash
      set -Eeuo pipefail

      ${a.P}

      COMPONENT_VERSION="$\{COMPONENT_VERSION:-${l.M.kubernetes.value}}"
      REPOSITORY="$\{REPOSITORY:-${a.m.kubectl.baseUrl}}"
      PATH_BIN="$\{REPOSITORY}/${a.m.kubectl.templateUrlBin}"
      PATH_SHA256="$\{REPOSITORY}/${a.m.kubectl.templateUrlBinCheckSum}"
      BIN_FILE="$\{PATH_BIN##*/}"
      CHECKSUM_FILE="$\{PATH_SHA256##*/}"
      INSTALL_PATH="${a.m.kubectl.path}"


      LOG_TAG="kubectl-installer"
      TMP_DIR="$(mktemp -d)"

      logger -t "$LOG_TAG" "[INFO] Checking current kubectl version..."

      CURRENT_VERSION=$($INSTALL_PATH version -o json --client=true 2>/dev/null | jq -r '.clientVersion.gitVersion' | sed 's/^v//') || CURRENT_VERSION="none"
      COMPONENT_VERSION_CLEAN=$(echo "$COMPONENT_VERSION" | sed 's/^v//')

      logger -t "$LOG_TAG" "[INFO] Current: $CURRENT_VERSION, Target: $COMPONENT_VERSION_CLEAN"

      if [[ "$CURRENT_VERSION" != "$COMPONENT_VERSION_CLEAN" ]]; then
        logger -t "$LOG_TAG" "[INFO] Download URL: $PATH_BIN"
        logger -t "$LOG_TAG" "[INFO] Updating kubectl to version $COMPONENT_VERSION_CLEAN..."

        cd "$TMP_DIR"
        logger -t "$LOG_TAG" "[INFO] Working directory: $PWD"

        logger -t "$LOG_TAG" "[INFO] Downloading kubectl..."
        curl -fsSL -o "$BIN_FILE" "$PATH_BIN" || { logger -t "$LOG_TAG" "[ERROR] Failed to download kubectl"; exit 1; }

        logger -t "$LOG_TAG" "[INFO] Downloading checksum file..."
        curl -fsSL -o "$CHECKSUM_FILE" "$PATH_SHA256" || { logger -t "$LOG_TAG" "[ERROR] Failed to download checksum file"; exit 1; }

        logger -t "$LOG_TAG" "[INFO] Verifying checksum..."
        awk -v file="$BIN_FILE" 'NF { print $1 "  " file; found = 1 } END { exit !found }' "$CHECKSUM_FILE" |
          sha256sum -c - || { logger -t "$LOG_TAG" "[ERROR] Checksum verification failed!"; exit 1; }

        logger -t "$LOG_TAG" "[INFO] Installing kubectl..."
        install -m 755 "$BIN_FILE" "$INSTALL_PATH"

        logger -t "$LOG_TAG" "[INFO] kubectl successfully updated to $COMPONENT_VERSION_CLEAN."
        rm -rf "$TMP_DIR"

      else
        logger -t "$LOG_TAG" "[INFO] kubectl is already up to date. Skipping installation."
      fi
    `};var u=n(9792),h=n(59804);const p={},m=void 0,b={},f=[];function k(e){return(0,r.jsxs)(h.A,{groupId:"install-type",children:[(0,r.jsxs)(u.A,{value:"Bash",children:[(0,r.jsx)("h4",{children:"Creating working directories"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
            mkdir -p /etc/default/kubectl
          `}),(0,r.jsx)("h4",{children:"Environment variables"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
            cat <<EOF > /etc/default/kubectl/download.env
            COMPONENT_VERSION="${l.M.kubernetes.value}"
            REPOSITORY="${a.m.kubectl.baseUrl}"
            EOF
          `}),(0,r.jsx)("h4",{children:"Download instructions"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
          cat <<"EOF" > /etc/default/kubectl/download-script.sh
          ${d.value}
          EOF
        `}),(0,r.jsx)("h4",{children:"Permission setup"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
          chmod +x /etc/default/kubectl/download-script.sh
        `}),(0,r.jsx)("h4",{children:"Download service"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
          cat <<EOF > /usr/lib/systemd/system/kubectl-install.service
          [Unit]
          Description=Install and update kubectl
          After=network.target
          Wants=network-online.target

          [Service]
          Type=oneshot
          EnvironmentFile=-/etc/default/kubectl/download.env
          ExecStart=/bin/bash -c "/etc/default/kubectl/download-script.sh"
          RemainAfterExit=yes

          [Install]
          WantedBy=multi-user.target
          EOF
        `}),(0,r.jsx)("h4",{children:"Download"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
          systemctl enable kubectl-install.service
          systemctl start kubectl-install.service
        `})]}),(0,r.jsxs)(u.A,{value:"Cloud-init",children:[(0,r.jsx)("h4",{children:"Environment variables"}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
          - path: /etc/default/kubectl/download.env
            owner: root:root
            permissions: '0644'
            content: |
              COMPONENT_VERSION="${l.M.kubernetes.value}"
              REPOSITORY="${a.m.kubectl.baseUrl}"
        `}),(0,r.jsx)("h4",{children:"Download instructions/Permission setup"}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
          - path: /etc/default/kubectl/download-script.sh
            owner: root:root
            permissions: '0755'
            content: |
              ${d.value}
        `}),(0,r.jsx)("h4",{children:"Download service"}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
          - path: /usr/lib/systemd/system/kubectl-install.service
            owner: root:root
            permissions: '0644'
            content: |
              [Unit]
              Description=Install and update kubectl
              After=network.target
              Wants=network-online.target

              [Service]
              Type=oneshot
              EnvironmentFile=-/etc/default/kubectl/download.env
              ExecStart=/bin/bash -c "/etc/default/kubectl/download-script.sh"
              RemainAfterExit=yes

              [Install]
              WantedBy=multi-user.target
        `}),(0,r.jsx)("h4",{children:"Download"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
          - systemctl enable kubectl-install.service
          - systemctl start kubectl-install.service
        `})]})]})}function g(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(k,{...e})}):k()}},81127(e,t,n){n.r(t),n.d(t,{assets:()=>l,contentTitle:()=>a,default:()=>h,frontMatter:()=>c,metadata:()=>s,toc:()=>d});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubectl/lifecycleDownloadComponent","title":"lifecycleDownloadComponent","description":"Component installation steps","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubectl/lifecycleDownloadComponent.mdx","sourceDirName":"tech-docs/kubernetes/components/kubectl","slug":"/tech-docs/kubernetes/components/kubectl/lifecycleDownloadComponent","permalink":"/en/tech-docs/kubernetes/components/kubectl/lifecycleDownloadComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(4588);const c={},a=void 0,l={},d=[...i.toc];function u(e){const t={li:"li",ul:"ul",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h3",{children:"Component installation steps"}),"\n",(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsx)(t.li,{children:"Creating working directories."}),"\n",(0,r.jsx)(t.li,{children:"Environment variables."}),"\n",(0,r.jsx)(t.li,{children:"Download instructions."}),"\n",(0,r.jsx)(t.li,{children:"Permission setup."}),"\n",(0,r.jsx)(t.li,{children:"Download service."}),"\n",(0,r.jsx)(t.li,{children:"Starting the download service."}),"\n"]}),"\n",(0,r.jsx)(i.default,{})]})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(u,{...e})}):u(e)}},90084(e,t,n){n.r(t),n.d(t,{assets:()=>d,contentTitle:()=>l,default:()=>p,frontMatter:()=>a,metadata:()=>s,toc:()=>u});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubectl/lifecycleDownloadStatus","title":"lifecycleDownloadStatus","description":"Executable files","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubectl/lifecycleDownloadStatus.mdx","sourceDirName":"tech-docs/kubernetes/components/kubectl","slug":"/tech-docs/kubernetes/components/kubectl/lifecycleDownloadStatus","permalink":"/en/tech-docs/kubernetes/components/kubectl/lifecycleDownloadStatus","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(94949),c=n(68741);const a={},l=void 0,d={},u=[];function h(e){return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h3",{children:"Executable files"}),"\n",(0,r.jsx)(i.N,{binaryName:"kubectl",version:c.M.kubernetes.value,installSteps:["Installing kubectl..."],successMessage:"kubectl successfully updated to",grepCommand:"'kubectl$'",lsOutput:"-rwxr-xr-x  1 root root  51454104 Aug 14  2024 kubectl"}),"\n",(0,r.jsx)("h3",{children:"Executable file version"}),"\n",(0,r.jsx)(i.y,{command:"kubectl version --client",output:`Client Version: ${c.M.kubernetes.value}`})]})}function p(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(h,{...e})}):h()}},95175(e,t,n){n.r(t),n.d(t,{assets:()=>f,contentTitle:()=>b,default:()=>x,frontMatter:()=>m,metadata:()=>s,toc:()=>k});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubelet/all-kubelet-start","title":"5.2.3.3. Kubelet Start","description":"This section covers the manual startup of Kubelet with systemd unit configuration. It describes the creation of a basic kubelet configuration file, setting up environment variables for the kubelet.service, and starting the service itself.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubelet/allServiceStartComponent.mdx","sourceDirName":"tech-docs/kubernetes/components/kubelet","slug":"/tech-docs/kubernetes/components/kubelet/all-kubelet-start","permalink":"/en/tech-docs/kubernetes/components/kubelet/all-kubelet-start","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{"id":"all-kubelet-start","title":"5.2.3.3. Kubelet Start"},"sidebar":"techDocs","previous":{"title":"5.2.3.2. \u0420\u0430\u0441\u0448\u0438\u0440\u0435\u043d\u0438\u0435","permalink":"/en/tech-docs/kubernetes/k8s-join"},"next":{"title":"5.2.4.1. \u041c\u0430\u0440\u043a\u0438\u0440\u043e\u0432\u043a\u0430","permalink":"/en/tech-docs/kubernetes/additional-setup/marking/all-marking"}}');var r=n(74848),o=n(28453),i=n(60726),c=n(25202),a=n(4687),l=n(9792),d=n(59804),u=n(84146),h=n(57390),p=n(44349);const m={id:"all-kubelet-start",title:"5.2.3.3. Kubelet Start"},b=void 0,f={},k=[...a.toc,...i.toc,...a.toc,...c.toc];function g(e){const t={blockquote:"blockquote",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"This section covers the manual startup of Kubelet with systemd unit configuration. It describes the creation of a basic kubelet configuration file, setting up environment variables for the kubelet.service, and starting the service itself."}),"\n"]}),"\n",(0,r.jsxs)(d.A,{groupId:"phase",children:[(0,r.jsx)(l.A,{value:"init",label:"Init",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Start/Configure kubelet"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsxs)(d.A,{groupId:"install-type",children:[(0,r.jsx)(l.A,{value:"HardWay",children:(0,r.jsx)(a.default,{})}),(0,r.jsx)(l.A,{value:"Kubeadm",children:(0,r.jsx)(i.default,{})})]})]})}),(0,r.jsx)(l.A,{value:"join",label:"Join",children:(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Start/Configure kubelet"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsxs)(d.A,{groupId:"install-type",children:[(0,r.jsxs)(l.A,{value:"HardWay",children:[(0,r.jsx)(h.A,{language:"bash",children:u.A`
            export BOOTSTRAP_TOKEN=${p.M.bootstrapToken.value}
          `}),(0,r.jsx)(h.A,{language:"bash",children:u.A`
            cat <<EOF > /etc/kubernetes/bootstrap-kubelet.conf
            apiVersion: v1
            clusters:
            - cluster:
                certificate-authority-data: $(base64 -w 0 /etc/kubernetes/pki/ca.crt)
                server: https://api.my-first-cluster.example.com:6443
              name: my-first-cluster
            contexts:
            - context:
                cluster: my-first-cluster
                user: tls-bootstrap-token-user
              name: tls-bootstrap-token-user@kubernetes
            current-context: tls-bootstrap-token-user@kubernetes
            kind: Config
            preferences: {}
            users:
            - name: tls-bootstrap-token-user
              user:
                token: $\{BOOTSTRAP_TOKEN}
            EOF
          `}),(0,r.jsx)(a.default,{})]}),(0,r.jsx)(l.A,{value:"Kubeadm",children:(0,r.jsx)(c.default,{})})]})]})})]})]})}function x(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(g,{...e})}):g(e)}},61008(e,t,n){n.r(t),n.d(t,{assets:()=>b,contentTitle:()=>m,default:()=>g,frontMatter:()=>p,metadata:()=>s,toc:()=>f});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubelet/all-kubelet-start-dp","title":"5.3.3. Kubelet Start","description":"This section describes connecting a worker node to a Kubernetes cluster and starting Kubelet.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubelet/allServiceStartComponentDP.mdx","sourceDirName":"tech-docs/kubernetes/components/kubelet","slug":"/tech-docs/kubernetes/components/kubelet/all-kubelet-start-dp","permalink":"/en/tech-docs/kubernetes/components/kubelet/all-kubelet-start-dp","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{"id":"all-kubelet-start-dp","title":"5.3.3. Kubelet Start"},"sidebar":"techDocs","previous":{"title":"5.3.2. \u0410\u0443\u0442\u0435\u043d\u0442\u0438\u0444\u0438\u043a\u0430\u0446\u0438\u044f","permalink":"/en/tech-docs/kubernetes/certificates/authentication-dp"}}');var r=n(74848),o=n(28453),i=n(4687),c=n(9792),a=n(59804),l=n(84146),d=n(57390),u=n(44349),h=n(63216);const p={id:"all-kubelet-start-dp",title:"5.3.3. Kubelet Start"},m=void 0,b={},f=[...i.toc,...h.toc];function k(e){const t={a:"a",admonition:"admonition",blockquote:"blockquote",code:"code",li:"li",p:"p",ul:"ul",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["This section describes connecting a worker node to a Kubernetes cluster and starting Kubelet.\nFor manual installation (Hard Way), you need to create a bootstrap kubeconfig with an authentication token,\na base kubelet configuration file, and start the systemd service.\nWhen using kubeadm, simply run the ",(0,r.jsx)(t.code,{children:"kubeadm join"})," command."]}),"\n"]}),"\n",(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Start/Configure kubelet"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsxs)(a.A,{groupId:"install-type",children:[(0,r.jsxs)(c.A,{value:"HardWay",children:[(0,r.jsxs)(t.admonition,{title:"Prerequisites",type:"warning",children:[(0,r.jsxs)(t.p,{children:["Before starting kubelet, complete the steps in ",(0,r.jsx)(t.a,{href:"/tech-docs/kubernetes/certificates/authentication-dp",children:"5.3.2. Authentication"}),":"]}),(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsxs)(t.li,{children:["Fetch the CA certificate (",(0,r.jsx)(t.code,{children:"ca.crt"}),")"]}),"\n",(0,r.jsxs)(t.li,{children:["Create ",(0,r.jsx)(t.code,{children:"bootstrap-kubelet.conf"})," (or generate certificates manually)"]}),"\n"]})]}),(0,r.jsx)(i.default,{controlPlane:!1})]}),(0,r.jsxs)(c.A,{value:"Kubeadm",children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"This command connects a worker node to the Kubernetes cluster,\nincluding starting kubelet, TLS Bootstrap, and node registration."}),"\n"]}),(0,r.jsxs)(t.admonition,{title:"Note",type:"warning",children:[(0,r.jsx)(t.p,{children:"This section depends on the following documents:"}),(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:"/tech-docs/kubernetes/components/all-setup-dp",children:"Software Config (DP)"}),".\nInstall the kubelet unit and create ",(0,r.jsx)(t.code,{children:"config-custom.yaml"})," before joining."]}),"\n"]})]}),(0,r.jsx)(d.A,{language:"bash",children:l.A`
        kubeadm join \\
          --config=${u.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
      `}),(0,r.jsx)(t.admonition,{title:"Command output",type:"note",children:(0,r.jsx)(d.A,{language:"bash",children:l.A`
  [preflight] Running pre-flight checks
  [preflight] Reading configuration from the cluster...
  [preflight] FYI: You can look at this config file with 'kubectl -n kube-system get cm kubeadm-config -o yaml'
  [kubelet-start] Writing kubelet configuration to file "/var/lib/kubelet/config.yaml"
  [kubelet-start] Writing kubelet environment file with flags to file "/var/lib/kubelet/kubeadm-flags.env"
  [kubelet-start] Starting the kubelet
  [kubelet-check] Waiting for a healthy kubelet at http://127.0.0.1:10248/healthz. This can take up to 4m0s
  [kubelet-check] The kubelet is healthy after 1.001250916s
  [kubelet-start] Waiting for the kubelet to perform the TLS Bootstrap

  This node has joined the cluster:
  * Certificate signing request was sent to apiserver and approval was received.
  * The Kubelet was informed of the new secure connection details.

  Run 'kubectl get nodes' on the control-plane to see this node join the cluster.
`})}),(0,r.jsx)(h.default,{})]})]})]})]})}function g(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(k,{...e})}):k(e)}},96569(e,t,n){n.r(t),n.d(t,{assets:()=>d,contentTitle:()=>l,default:()=>p,frontMatter:()=>a,metadata:()=>s,toc:()=>u});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubelet/checkBIN","title":"checkBIN","description":"Installation check","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubelet/checkBIN.mdx","sourceDirName":"tech-docs/kubernetes/components/kubelet","slug":"/tech-docs/kubernetes/components/kubelet/checkBIN","permalink":"/en/tech-docs/kubernetes/components/kubelet/checkBIN","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(94949),c=n(68741);const a={},l=void 0,d={},u=[];function h(e){const{Details:t}={...(0,o.R)(),...e.components};return t||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Installation check"}),"\n",(0,r.jsxs)(t,{className:"custom-blue-block",children:[(0,r.jsx)("summary",{children:"Installation check"}),(0,r.jsx)(i.N,{binaryName:"kubelet",version:c.M.kubernetes.value,installSteps:["Installing kubelet..."],successMessage:"kubelet successfully updated to",grepCommand:"'kubelet$'",lsOutput:"-rwxr-xr-x  1 root root 100125080 Aug 14  2024 kubelet"}),(0,r.jsx)(i.y,{command:"kubelet --version",output:`Kubernetes ${c.M.kubernetes.value}`})]})]})}function p(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(h,{...e})}):h(e)}},66440(e,t,n){n.r(t),n.d(t,{assets:()=>d,contentTitle:()=>l,default:()=>p,frontMatter:()=>a,metadata:()=>s,toc:()=>u});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubelet/checkComponent","title":"checkComponent","description":"Configuration check","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubelet/checkComponent.mdx","sourceDirName":"tech-docs/kubernetes/components/kubelet","slug":"/tech-docs/kubernetes/components/kubelet/checkComponent","permalink":"/en/tech-docs/kubernetes/components/kubelet/checkComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(39225),c=n(74989);const a={},l=void 0,d={},u=[...c.toc,...i.toc];function h(e){const{Details:t}={...(0,o.R)(),...e.components};return t||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h3",{children:"Configuration check"}),"\n",(0,r.jsxs)(t,{className:"custom-blue-block",children:[(0,r.jsx)("summary",{children:"Configuration check"}),(0,r.jsx)(c.default,{}),(0,r.jsx)(i.default,{})]})]})}function p(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(h,{...e})}):h(e)}},74989(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>d,default:()=>m,frontMatter:()=>l,metadata:()=>s,toc:()=>h});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubelet/checks/statusConfigFiles","title":"statusConfigFiles","description":"Note that when creating a cluster with _Kubeadm_ without running kubeadm init or kubeadm join, the Kubelet configuration file (/var/lib/kubelet/config.yaml) will not be created.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubelet/checks/statusConfigFiles.mdx","sourceDirName":"tech-docs/kubernetes/components/kubelet/checks","slug":"/tech-docs/kubernetes/components/kubelet/checks/statusConfigFiles","permalink":"/en/tech-docs/kubernetes/components/kubelet/checks/statusConfigFiles","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390),a=n(44349);const l={},d=void 0,u={},h=[];function p(e){const t={admonition:"admonition",code:"code",em:"em",p:"p",strong:"strong",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(t.admonition,{title:"Note",type:"warning",children:(0,r.jsxs)(t.p,{children:["Note that when creating a cluster with ",(0,r.jsx)(t.strong,{children:(0,r.jsx)(t.em,{children:"Kubeadm"})})," without running ",(0,r.jsx)(t.code,{children:"kubeadm init"})," or ",(0,r.jsx)(t.code,{children:"kubeadm join"}),", the Kubelet configuration file (",(0,r.jsx)(t.code,{children:"/var/lib/kubelet/config.yaml"}),") will not be created."]})}),"\n",(0,r.jsx)(c.A,{language:"bash",children:i.A`
      ls -la ${a.M.kuberneteKubeletFolderPath.value}/config-custom.yaml
  `}),"\n",(0,r.jsx)(c.A,{language:"bash",children:i.A`
      ls -la /usr/lib/systemd/system/kubelet.service.d/10-kubeadm.conf
  `}),"\n",(0,r.jsxs)(t.admonition,{title:"Command output",type:"note",children:[(0,r.jsx)(c.A,{language:"bash",children:i.A`
      -rw-r--r-- 1 root root 1721 Feb 19 18:57 /var/lib/kubelet/config.yaml
  `}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
      -rw-r--r-- 1 root root 903 Feb 19 22:10 /usr/lib/systemd/system/kubelet.service.d/10-kubeadm.conf
  `})]})]})}function m(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(p,{...e})}):p(e)}},39225(e,t,n){n.r(t),n.d(t,{assets:()=>d,contentTitle:()=>l,default:()=>p,frontMatter:()=>a,metadata:()=>s,toc:()=>u});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubelet/checks/statusSystemdUnitEnabled","title":"statusSystemdUnitEnabled","description":"Note that when creating a cluster with Kubeadm without running kubeadm init or kubeadm join, the Systemd Unit will be added to autostart but will be disabled.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubelet/checks/statusSystemdUnitEnabled.mdx","sourceDirName":"tech-docs/kubernetes/components/kubelet/checks","slug":"/tech-docs/kubernetes/components/kubelet/checks/statusSystemdUnitEnabled","permalink":"/en/tech-docs/kubernetes/components/kubelet/checks/statusSystemdUnitEnabled","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390);const a={},l=void 0,d={},u=[];function h(e){const t={admonition:"admonition",code:"code",em:"em",p:"p",strong:"strong",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(t.admonition,{title:"Note",type:"warning",children:(0,r.jsxs)(t.p,{children:["Note that when creating a cluster with ",(0,r.jsx)(t.em,{children:(0,r.jsx)(t.strong,{children:"Kubeadm"})})," without running ",(0,r.jsx)(t.code,{children:"kubeadm init"})," or ",(0,r.jsx)(t.code,{children:"kubeadm join"}),", the Systemd Unit will be added to autostart but will be disabled."]})}),"\n",(0,r.jsx)(c.A,{language:"bash",children:i.A`
      systemctl status kubelet
  `}),"\n",(0,r.jsx)(t.admonition,{title:"Command output",type:"note",children:(0,r.jsx)(c.A,{language:"bash",children:i.A`
      ○ kubelet.service - kubelet: The Kubernetes Node Agent
          Loaded: loaded (/usr/lib/systemd/system/kubelet.service; enabled; preset: enabled)
          Drop-In: /usr/lib/systemd/system/kubelet.service.d
                  └─10-kubeadm.conf
          Active: inactive (dead)
          Docs: https://kubernetes.io/docs/
  `})})]})}function p(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(h,{...e})}):h(e)}},73397(e,t,n){n.r(t),n.d(t,{assets:()=>d,contentTitle:()=>l,default:()=>p,frontMatter:()=>a,metadata:()=>s,toc:()=>u});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubelet/checks/statusSystemdUnitRunning","title":"statusSystemdUnitRunning","description":"Note that when creating a cluster with Kubeadm without running kubeadm init or kubeadm join, the Systemd Unit will be added to autostart but will be disabled.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubelet/checks/statusSystemdUnitRunning.mdx","sourceDirName":"tech-docs/kubernetes/components/kubelet/checks","slug":"/tech-docs/kubernetes/components/kubelet/checks/statusSystemdUnitRunning","permalink":"/en/tech-docs/kubernetes/components/kubelet/checks/statusSystemdUnitRunning","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390);const a={},l=void 0,d={},u=[];function h(e){const t={admonition:"admonition",code:"code",em:"em",p:"p",strong:"strong",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(t.admonition,{title:"Note",type:"warning",children:(0,r.jsxs)(t.p,{children:["Note that when creating a cluster with ",(0,r.jsx)(t.em,{children:(0,r.jsx)(t.strong,{children:"Kubeadm"})})," without running ",(0,r.jsx)(t.code,{children:"kubeadm init"})," or ",(0,r.jsx)(t.code,{children:"kubeadm join"}),", the Systemd Unit will be added to autostart but will be disabled."]})}),"\n",(0,r.jsx)(c.A,{language:"bash",children:i.A`
      systemctl status kubelet
  `}),"\n",(0,r.jsx)(t.admonition,{title:"Command output",type:"note",children:(0,r.jsx)(c.A,{language:"bash",children:i.A`
      ● kubelet.service - kubelet: The Kubernetes Node Agent
              Loaded: loaded (/usr/lib/systemd/system/kubelet.service; enabled; preset: enabled)
          Drop-In: /usr/lib/systemd/system/kubelet.service.d
                      └─10-kubeadm.conf
              Active: active (running) since Sat 2025-02-22 10:33:54 UTC; 17min ago
              Docs: https://kubernetes.io/docs/
          Main PID: 13779 (kubelet)
              Tasks: 14 (limit: 7069)
              Memory: 34.0M (peak: 35.3M)
              CPU: 27.131s
              CGroup: /system.slice/kubelet.service
                      └─13779 /usr/local/bin/kubelet --bootstrap-kubeconfig=/etc/kubernetes/bootstrap-kubelet.conf --kubeconfig=/etc/kubernetes/kubelet.conf --config=/var/lib/kubelet/config-custom.yaml
  `})})]})}function p(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(h,{...e})}):h(e)}},60726(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubelet/kubeadm/systemdUnitStartInit","title":"systemdUnitStartInit","description":"This command starts the Kubelet service as part of a dedicated Kubeadm utility phase.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubelet/kubeadm/systemdUnitStartInit.mdx","sourceDirName":"tech-docs/kubernetes/components/kubelet/kubeadm","slug":"/tech-docs/kubernetes/components/kubelet/kubeadm/systemdUnitStartInit","permalink":"/en/tech-docs/kubernetes/components/kubelet/kubeadm/systemdUnitStartInit","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390),a=n(44349),l=n(63216);const d={},u=void 0,h={},p=[...l.toc];function m(e){const t={a:"a",admonition:"admonition",blockquote:"blockquote",li:"li",p:"p",ul:"ul",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"This command starts the Kubelet service as part of a dedicated Kubeadm utility phase."}),"\n"]}),"\n",(0,r.jsxs)(t.admonition,{title:"Note",type:"warning",children:[(0,r.jsx)(t.p,{children:"This section depends on the following sections:"}),(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:"/en/tech-docs/kubernetes/components/kubeadm/lifecycleSettings",children:"Kubeadm Configs"}),"."]}),"\n",(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:"/tech-docs/kubernetes/components/kubelet/lifecycleSettings",children:"Kubelet Setup"}),"."]}),"\n"]})]}),"\n",(0,r.jsx)("h4",{children:"Start kubelet"}),"\n",(0,r.jsx)(c.A,{language:"bash",children:i.A`
  kubeadm init phase kubelet-start \\
    --config=${a.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,r.jsx)(t.admonition,{title:"Command output",type:"note",children:(0,r.jsx)(c.A,{language:"bash",children:i.A`
  [kubelet-start] Writing kubelet environment file with flags to file "/var/lib/kubelet/kubeadm-flags.env"
  [kubelet-start] Writing kubelet configuration to file "/var/lib/kubelet/config.yaml"
  [kubelet-start] Starting the kubelet
`})}),"\n",(0,r.jsx)(l.default,{}),"\n",(0,r.jsxs)(t.p,{children:["Continue with ",(0,r.jsx)(t.a,{href:"/tech-docs/kubernetes/additional-setup/upload-rbac/all-rbac",children:"RBAC and the kubelet client certificate rotation"})," once the API is available."]})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},25202(e,t,n){n.r(t),n.d(t,{assets:()=>p,contentTitle:()=>h,default:()=>f,frontMatter:()=>u,metadata:()=>s,toc:()=>m});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubelet/kubeadm/systemdUnitStartJoin","title":"systemdUnitStartJoin","description":"Complete the control-plane preparation steps. Kubeadm creates the manifests during the join, starts the kubelet, joins local etcd, and waits for TLS bootstrap through the new node\u2019s API server.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubelet/kubeadm/systemdUnitStartJoin.mdx","sourceDirName":"tech-docs/kubernetes/components/kubelet/kubeadm","slug":"/tech-docs/kubernetes/components/kubelet/kubeadm/systemdUnitStartJoin","permalink":"/en/tech-docs/kubernetes/components/kubelet/kubeadm/systemdUnitStartJoin","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390),a=n(44349),l=n(44617),d=n(63216);const u={},h=void 0,p={},m=[...l.toc,...d.toc];function b(e){const t={a:"a",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.p,{children:["Complete ",(0,r.jsx)(t.a,{href:"/tech-docs/kubernetes/k8s-join",children:"the control-plane preparation steps"}),". Kubeadm creates the manifests during the join, starts the kubelet, joins local etcd, and waits for TLS bootstrap through the new node\u2019s API server."]}),"\n",(0,r.jsx)(l.default,{}),"\n",(0,r.jsx)(c.A,{language:"bash",children:i.A`
  kubeadm join \\
    --config=${a.M.kubeadmBaseConfigPath.value}/kubeadm.yaml \\
    --skip-phases=control-plane-prepare/download-certs,control-plane-prepare/certs,control-plane-prepare/kubeconfig
`}),"\n",(0,r.jsx)(d.default,{})]})}function f(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(b,{...e})}):b(e)}},63216(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>d,default:()=>m,frontMatter:()=>l,metadata:()=>s,toc:()=>h});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubelet/kubeadm/verifyCustomConfig","title":"verifyCustomConfig","description":"Once the kubelet is running, check the arguments of its actual process. The presence of kubeadm\u2019s generated config.yaml does not identify which file is in use.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubelet/kubeadm/verifyCustomConfig.mdx","sourceDirName":"tech-docs/kubernetes/components/kubelet/kubeadm","slug":"/tech-docs/kubernetes/components/kubelet/kubeadm/verifyCustomConfig","permalink":"/en/tech-docs/kubernetes/components/kubelet/kubeadm/verifyCustomConfig","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390),a=n(44349);const l={},d=void 0,u={},h=[];function p(e){const t={code:"code",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.p,{children:["Once the kubelet is running, check the arguments of its actual process. The presence of kubeadm\u2019s generated ",(0,r.jsx)(t.code,{children:"config.yaml"})," does not identify which file is in use."]}),"\n",(0,r.jsx)(c.A,{language:"bash",children:i.A`
  KUBELET_PID=$(systemctl show --property=MainPID --value kubelet)
  test "$KUBELET_PID" -gt 0 &&
    test "$(tr '\\0' '\\n' < "/proc/$KUBELET_PID/cmdline" | grep '^--config=')" \\
      = "--config=${a.M.kuberneteKubeletFolderPath.value}/config-custom.yaml"
`})]})}function m(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(p,{...e})}):p(e)}},19417(e,t,n){n.r(t),n.d(t,{assets:()=>l,contentTitle:()=>a,default:()=>h,frontMatter:()=>c,metadata:()=>s,toc:()=>d});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubelet/lifecycleDownloadComponent","title":"lifecycleDownloadComponent","description":"Component installation steps","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubelet/lifecycleDownloadComponent.mdx","sourceDirName":"tech-docs/kubernetes/components/kubelet","slug":"/tech-docs/kubernetes/components/kubelet/lifecycleDownloadComponent","permalink":"/en/tech-docs/kubernetes/components/kubelet/lifecycleDownloadComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(86426);const c={},a=void 0,l={},d=[...i.toc];function u(e){const t={li:"li",ul:"ul",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h3",{children:"Component installation steps"}),"\n",(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsx)(t.li,{children:"Creating working directories."}),"\n",(0,r.jsx)(t.li,{children:"Environment variables."}),"\n",(0,r.jsx)(t.li,{children:"Download instructions."}),"\n",(0,r.jsx)(t.li,{children:"Permissions setup."}),"\n",(0,r.jsx)(t.li,{children:"Download service."}),"\n",(0,r.jsx)(t.li,{children:"Starting the download service."}),"\n"]}),"\n",(0,r.jsx)(i.default,{})]})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(u,{...e})}):u(e)}},82796(e,t,n){n.r(t),n.d(t,{assets:()=>d,contentTitle:()=>l,default:()=>p,frontMatter:()=>a,metadata:()=>s,toc:()=>u});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubelet/lifecycleSettingsComponent","title":"lifecycleSettingsComponent","description":"Component configuration steps","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubelet/lifecycleSettingsComponent.mdx","sourceDirName":"tech-docs/kubernetes/components/kubelet","slug":"/tech-docs/kubernetes/components/kubelet/lifecycleSettingsComponent","permalink":"/en/tech-docs/kubernetes/components/kubelet/lifecycleSettingsComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(96493),c=n(30221);const a={},l=void 0,d={},u=[...i.toc,...c.toc];function h(e){const t={a:"a",admonition:"admonition",li:"li",p:"p",ul:"ul",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h3",{children:"Component configuration steps"}),"\n",(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsx)(t.li,{children:"Component Systemd Unit configuration"}),"\n",(0,r.jsx)(t.li,{children:"Add Systemd Unit to autostart"}),"\n",(0,r.jsx)(t.li,{children:"Custom component configuration"}),"\n"]}),"\n",(0,r.jsxs)(t.admonition,{title:"Note",type:"warning",children:[(0,r.jsx)(t.p,{children:"This section depends on the following documents:"}),(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:"/tech-docs/kubernetes/components/containerd/lifecycleDownload",children:"Containerd Install"}),"."]}),"\n",(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:"/tech-docs/kubernetes/components/runc/lifecycleDownload",children:"Runc Install"}),"."]}),"\n"]})]}),"\n",(0,r.jsx)("h3",{children:"Component Systemd Unit configuration"}),"\n",(0,r.jsx)(i.default,{controlPlane:!1!==e.controlPlane}),"\n",(0,r.jsx)("h3",{children:"Custom component configuration"}),"\n",(0,r.jsxs)(n,{className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:"Kubelet config"}),(0,r.jsx)(c.default,{controlPlane:!1!==e.controlPlane})]})]})}function p(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(h,{...e})}):h(e)}},30221(e,t,n){n.r(t),n.d(t,{assets:()=>m,contentTitle:()=>p,default:()=>k,frontMatter:()=>h,metadata:()=>s,toc:()=>b});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubelet/payload/configFiles","title":"configFiles","description":"{props.controlPlane !== false &&","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubelet/payload/configFiles.mdx","sourceDirName":"tech-docs/kubernetes/components/kubelet/payload","slug":"/tech-docs/kubernetes/components/kubelet/payload/configFiles","permalink":"/en/tech-docs/kubernetes/components/kubelet/payload/configFiles","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390),a=n(44349),l=n(26225),d=n(9792),u=n(59804);const h={},p=void 0,m={},b=[];function f(e){return(0,r.jsxs)(u.A,{groupId:"install-type",children:[(0,r.jsxs)(d.A,{value:"Bash",children:[!1!==e.controlPlane&&(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("p",{children:"The control-plane profile requires cgroup v2 and checks the kernel defaults below when the kubelet starts."}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
          cat <<'EOF' > /etc/sysctl.d/99-kubelet.conf
          ${l.Is}
          EOF
          sysctl -p /etc/sysctl.d/99-kubelet.conf
        `})]}),(0,r.jsx)("h4",{children:"Custom kubelet configuration file"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
      cat <<EOF > ${a.M.kuberneteKubeletFolderPath.value}/config-custom.yaml
      ---
      ${(0,l.uD)(!1!==e.controlPlane)}
      EOF
    `})]}),(0,r.jsxs)(d.A,{value:"Cloud-init",children:[!1!==e.controlPlane&&(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("p",{children:"The control-plane profile requires cgroup v2 and checks the kernel defaults below when the kubelet starts."}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
          # write_files:
          - path: /etc/sysctl.d/99-kubelet.conf
            owner: root:root
            permissions: '0644'
            content: |
              ${l.Is}
        `}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
          # runcmd (before kubelet starts):
          - sysctl -p /etc/sysctl.d/99-kubelet.conf
        `})]}),(0,r.jsx)("h4",{children:"Custom kubelet configuration file"}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
      - path: ${a.M.kuberneteKubeletFolderPath.value}/config-custom.yaml
        owner: root:root
        permissions: '0644'
        content: |
          ---
          ${(0,l.uD)(!1!==e.controlPlane)}
    `})]})]})}function k(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(f,{...e})}):f(e)}},28778(e,t,n){n.r(t),n.d(t,{assets:()=>d,contentTitle:()=>l,default:()=>p,frontMatter:()=>a,metadata:()=>s,toc:()=>u});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubelet/payload/dir","title":"dir","description":"{dedent`","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubelet/payload/dir.mdx","sourceDirName":"tech-docs/kubernetes/components/kubelet/payload","slug":"/tech-docs/kubernetes/components/kubelet/payload/dir","permalink":"/en/tech-docs/kubernetes/components/kubelet/payload/dir","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390);const a={},l=void 0,d={},u=[];function h(e){return(0,r.jsx)(c.A,{language:"bash",children:i.A`
      mkdir -p /usr/lib/systemd/system/kubelet.service.d
      mkdir -p /var/lib/kubelet/
  `})}function p(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(h,{...e})}):h()}},86426(e,t,n){n.r(t),n.d(t,{assets:()=>b,contentTitle:()=>m,default:()=>g,frontMatter:()=>p,metadata:()=>s,toc:()=>f});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubelet/payload/downloadBIN","title":"downloadBIN","description":"Creating working directories","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubelet/payload/downloadBIN.mdx","sourceDirName":"tech-docs/kubernetes/components/kubelet/payload","slug":"/tech-docs/kubernetes/components/kubelet/payload/downloadBIN","permalink":"/en/tech-docs/kubernetes/components/kubelet/payload/downloadBIN","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390),a=n(58700),l=n(68741);const d={value:i.A`
      #!/bin/bash
      set -Eeuo pipefail

      ${a.P}

      COMPONENT_VERSION="$\{COMPONENT_VERSION:-${l.M.kubernetes.value}}"
      REPOSITORY="$\{REPOSITORY:-${a.m.kubelet.baseUrl}}"
      PATH_BIN="$\{REPOSITORY}/${a.m.kubelet.templateUrlBin}"
      PATH_SHA256="$\{REPOSITORY}/${a.m.kubelet.templateUrlBinCheckSum}"
      BIN_FILE="$\{PATH_BIN##*/}"
      CHECKSUM_FILE="$\{PATH_SHA256##*/}"
      INSTALL_PATH="${a.m.kubelet.path}"


      LOG_TAG="kubelet-installer"
      TMP_DIR="$(mktemp -d)"

      logger -t "$LOG_TAG" "[INFO] Checking current kubelet version..."

      CURRENT_VERSION=$($INSTALL_PATH --version 2>/dev/null | awk '{print $2}' | sed 's/v//') || CURRENT_VERSION="none"
      COMPONENT_VERSION_CLEAN=$(echo "$COMPONENT_VERSION" | sed 's/^v//')

      logger -t "$LOG_TAG" "[INFO] Current: $CURRENT_VERSION, Target: $COMPONENT_VERSION_CLEAN"

      if [[ "$CURRENT_VERSION" != "$COMPONENT_VERSION_CLEAN" ]]; then
        logger -t "$LOG_TAG" "[INFO] Download URL: $PATH_BIN"
        logger -t "$LOG_TAG" "[INFO] Updating kubelet to version $COMPONENT_VERSION_CLEAN..."

        cd "$TMP_DIR"
        logger -t "$LOG_TAG" "[INFO] Working directory: $PWD"

        logger -t "$LOG_TAG" "[INFO] Downloading kubelet..."
        curl -fsSL -o "$BIN_FILE" "$PATH_BIN" || { logger -t "$LOG_TAG" "[ERROR] Failed to download kubelet"; exit 1; }

        logger -t "$LOG_TAG" "[INFO] Downloading checksum file..."
        curl -fsSL -o "$CHECKSUM_FILE" "$PATH_SHA256" || { logger -t "$LOG_TAG" "[ERROR] Failed to download checksum file"; exit 1; }

        logger -t "$LOG_TAG" "[INFO] Verifying checksum..."
        awk -v file="$BIN_FILE" 'NF { print $1 "  " file; found = 1 } END { exit !found }' "$CHECKSUM_FILE" |
          sha256sum -c - || { logger -t "$LOG_TAG" "[ERROR] Checksum verification failed!"; exit 1; }

        logger -t "$LOG_TAG" "[INFO] Installing kubelet..."
        install -m 755 "$BIN_FILE" "$INSTALL_PATH"

        logger -t "$LOG_TAG" "[INFO] kubelet successfully updated to $COMPONENT_VERSION_CLEAN."
        rm -rf "$TMP_DIR"

      else
        logger -t "$LOG_TAG" "[INFO] kubelet is already up to date. Skipping installation."
      fi
    `};var u=n(9792),h=n(59804);const p={},m=void 0,b={},f=[];function k(e){return(0,r.jsxs)(h.A,{groupId:"install-type",children:[(0,r.jsxs)(u.A,{value:"Bash",children:[(0,r.jsx)("h4",{children:"Creating working directories"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
            mkdir -p /etc/default/kubelet
          `}),(0,r.jsx)("h4",{children:"Environment variables"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
            cat <<EOF > /etc/default/kubelet/download.env
            COMPONENT_VERSION="${l.M.kubernetes.value}"
            REPOSITORY="${a.m.kubelet.baseUrl}"
            EOF
          `}),(0,r.jsx)("h4",{children:"Download instructions"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
          cat <<"EOF" > /etc/default/kubelet/download-script.sh
          ${d.value}
          EOF
        `}),(0,r.jsx)("h4",{children:"Permissions setup"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
          chmod +x /etc/default/kubelet/download-script.sh
        `}),(0,r.jsx)("h4",{children:"Download service"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
          cat <<EOF > /usr/lib/systemd/system/kubelet-install.service
          [Unit]
          Description=Install and update kubelet
          After=network.target
          Wants=network-online.target

          [Service]
          Type=oneshot
          EnvironmentFile=-/etc/default/kubelet/download.env
          ExecStart=/bin/bash -c "/etc/default/kubelet/download-script.sh"
          RemainAfterExit=yes

          [Install]
          WantedBy=multi-user.target
          EOF
        `}),(0,r.jsx)("h4",{children:"Download"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
          systemctl enable kubelet-install.service
          systemctl start kubelet-install.service
        `})]}),(0,r.jsxs)(u.A,{value:"Cloud-init",children:[(0,r.jsx)("h4",{children:"Environment variables"}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
          - path: /etc/default/kubelet/download.env
            owner: root:root
            permissions: '0644'
            content: |
              COMPONENT_VERSION="${l.M.kubernetes.value}"
              REPOSITORY="${a.m.kubelet.baseUrl}"
        `}),(0,r.jsx)("h4",{children:"Download instructions/Permissions setup"}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
          - path: /etc/default/kubelet/download-script.sh
            owner: root:root
            permissions: '0755'
            content: |
              ${d.value}
        `}),(0,r.jsx)("h4",{children:"Download service"}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
          - path: /usr/lib/systemd/system/kubelet-install.service
            owner: root:root
            permissions: '0644'
            content: |
              [Unit]
              Description=Install and update kubelet
              After=network.target
              Wants=network-online.target

              [Service]
              Type=oneshot
              EnvironmentFile=-/etc/default/kubelet/download.env
              ExecStart=/bin/bash -c "/etc/default/kubelet/download-script.sh"
              RemainAfterExit=yes

              [Install]
              WantedBy=multi-user.target
        `}),(0,r.jsx)("h4",{children:"Download"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
          - systemctl enable kubelet-install.service
          - systemctl start kubelet-install.service
        `})]})]})}function g(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(k,{...e})}):k()}},96493(e,t,n){n.r(t),n.d(t,{assets:()=>b,contentTitle:()=>m,default:()=>g,frontMatter:()=>p,metadata:()=>s,toc:()=>f});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubelet/payload/setupSystemdUnit","title":"setupSystemdUnit","description":"Install this unit and create config-custom.yaml on each node before starting kubelet. The unit reads the --config argument from kubeadm-flags.env. Kubeadm writes that file during init or join. For Hard Way, the startup step writes the same arguments.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubelet/payload/setupSystemdUnit.mdx","sourceDirName":"tech-docs/kubernetes/components/kubelet/payload","slug":"/tech-docs/kubernetes/components/kubelet/payload/setupSystemdUnit","permalink":"/en/tech-docs/kubernetes/components/kubelet/payload/setupSystemdUnit","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390),a=n(44349),l=n(9792),d=n(59804),u=n(28778),h=n(58700);const p={},m=void 0,b={},f=[...u.toc];function k(e){const t={code:"code",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.p,{children:["Install this unit and create ",(0,r.jsx)(t.code,{children:"config-custom.yaml"})," on each node before starting kubelet. The unit reads the ",(0,r.jsx)(t.code,{children:"--config"})," argument from ",(0,r.jsx)(t.code,{children:"kubeadm-flags.env"}),". Kubeadm writes that file during init or join. For Hard Way, the startup step writes the same arguments."]}),"\n",(0,r.jsxs)(t.p,{children:["Set the CRI socket in ",(0,r.jsx)(t.code,{children:"containerRuntimeEndpoint"})," in ",(0,r.jsx)(t.code,{children:"config-custom.yaml"}),". Use the same value in ",(0,r.jsx)(t.code,{children:"nodeRegistration.criSocket"})," for kubeadm. The containerd configuration sets the Pod sandbox image and selects the ",(0,r.jsx)(t.code,{children:"systemd"})," cgroup driver. Kubelet detects that driver through CRI."]}),"\n",(0,r.jsxs)(t.p,{children:["On the control plane, the configuration uses the external cloud provider flag and a node-group label. The lab uses the node\u2019s Linux machine ID as a stable ",(0,r.jsx)(t.code,{children:"example:///"})," provider ID. The IPv4 address supplied by the same lookup as the API advertise address lets kubelet publish an InternalIP in the lab without a cloud controller. Workers use the local profile without a provider ID. Keep each node\u2019s machine ID unique when cloning VMs."]}),"\n",(0,r.jsxs)(d.A,{groupId:"install-type",children:[(0,r.jsxs)(l.A,{value:"Bash",children:[(0,r.jsx)(u.default,{}),(0,r.jsx)("h4",{children:"Systemd Unit"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
      cat <<EOF > /usr/lib/systemd/system/kubelet.service
      [Unit]
      Description=kubelet: The Kubernetes Node Agent
      Documentation=https://kubernetes.io/docs/
      Wants=network-online.target containerd.service
      After=network-online.target containerd.service

      [Service]
      ExecStart=${h.m.kubelet.path}
      Restart=always
      StartLimitInterval=0
      RestartSec=10

      [Install]
      WantedBy=multi-user.target
      EOF
    `}),(0,r.jsx)("h4",{children:"Systemd Unit Config"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
      cat <<EOF > /usr/lib/systemd/system/kubelet.service.d/10-kubeadm.conf
      # Note: This dropin only works with kubeadm and kubelet v1.11+
      [Service]
      Environment="KUBELET_KUBECONFIG_ARGS=--bootstrap-kubeconfig=${a.M.kubernetesBaseFolderPath.value}/bootstrap-kubelet.conf --kubeconfig=${a.M.kubernetesBaseFolderPath.value}/kubelet.conf"
      # This is a file that "kubeadm init" and "kubeadm join" generates at runtime, populating the KUBELET_KUBEADM_ARGS variable dynamically
      EnvironmentFile=-${a.M.kuberneteKubeletFolderPath.value}/kubeadm-flags.env
      # This is a file that the user can use for overrides of the kubelet args as a last resort. Preferably, the user should use
      # the .NodeRegistration.KubeletExtraArgs object in the configuration files instead. KUBELET_EXTRA_ARGS should be sourced from this file.
      EnvironmentFile=-/etc/default/kubelet/extra-args.env
      ExecStart=
      ExecStart=/usr/local/bin/kubelet \\$KUBELET_KUBECONFIG_ARGS \\$KUBELET_KUBEADM_ARGS \\$KUBELET_EXTRA_ARGS
      EOF
    `}),(0,r.jsx)("h4",{children:"Systemd Unit ENV"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
      mkdir -p /etc/default/kubelet
      printf 'KUBELET_EXTRA_ARGS="%s"\\n' "${!1!==e.controlPlane?`--node-ip=${a.M.virtualMachineLocalAddress.value} --provider-id=example:///$(cat /etc/machine-id)`:""}" > /etc/default/kubelet/extra-args.env
    `}),(0,r.jsx)("h3",{children:"Add Systemd Unit to autostart"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
      systemctl daemon-reload
      systemctl enable kubelet
    `})]}),(0,r.jsxs)(l.A,{value:"Cloud-init",children:[(0,r.jsx)("h4",{children:"Systemd Unit ENV"}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
      # write_files:
      - path: /usr/lib/systemd/system/kubelet.service
        owner: root:root
        permissions: '0644'
        content: |
          [Unit]
          Description=kubelet: The Kubernetes Node Agent
          Documentation=https://kubernetes.io/docs/
          Wants=network-online.target containerd.service
          After=network-online.target containerd.service

          [Service]
          ExecStart=${h.m.kubelet.path}
          Restart=always
          StartLimitInterval=0
          RestartSec=10

          [Install]
          WantedBy=multi-user.target
    `}),(0,r.jsx)("h4",{children:"Download instructions"}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
      # write_files:
      - path: /usr/lib/systemd/system/kubelet.service.d/10-kubeadm.conf
        owner: root:root
        permissions: '0644'
        content: |
          # Note: This dropin only works with kubeadm and kubelet v1.11+
          [Service]
          Environment="KUBELET_KUBECONFIG_ARGS=--bootstrap-kubeconfig=${a.M.kubernetesBaseFolderPath.value}/bootstrap-kubelet.conf --kubeconfig=${a.M.kubernetesBaseFolderPath.value}/kubelet.conf"
          # This is a file that "kubeadm init" and "kubeadm join" generates at runtime, populating the KUBELET_KUBEADM_ARGS variable dynamically
          EnvironmentFile=-${a.M.kuberneteKubeletFolderPath.value}/kubeadm-flags.env
          # This is a file that the user can use for overrides of the kubelet args as a last resort. Preferably, the user should use
          # the .NodeRegistration.KubeletExtraArgs object in the configuration files instead. KUBELET_EXTRA_ARGS should be sourced from this file.
          EnvironmentFile=-/etc/default/kubelet/extra-args.env
          ExecStart=
          ExecStart=/usr/local/bin/kubelet $KUBELET_KUBECONFIG_ARGS $KUBELET_KUBEADM_ARGS $KUBELET_EXTRA_ARGS
    `}),(0,r.jsx)("h3",{children:"Add Systemd Unit to autostart"}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
      # runcmd:
      - |
        mkdir -p /etc/default/kubelet
        printf 'KUBELET_EXTRA_ARGS="%s"\\n' "${!1!==e.controlPlane?`--node-ip=${a.M.virtualMachineLocalAddress.value} --provider-id=example:///$(cat /etc/machine-id)`:""}" > /etc/default/kubelet/extra-args.env
      - systemctl daemon-reload
      - systemctl enable kubelet
    `})]})]})]})}function g(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(k,{...e})}):k(e)}},4687(e,t,n){n.r(t),n.d(t,{assets:()=>b,contentTitle:()=>m,default:()=>g,frontMatter:()=>p,metadata:()=>s,toc:()=>f});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/kubelet/systemdUnitStart","title":"systemdUnitStart","description":"Environment variables","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubelet/systemdUnitStart.mdx","sourceDirName":"tech-docs/kubernetes/components/kubelet","slug":"/tech-docs/kubernetes/components/kubelet/systemdUnitStart","permalink":"/en/tech-docs/kubernetes/components/kubelet/systemdUnitStart","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390),a=n(44349),l=n(26225),d=n(9792),u=n(59804),h=n(73397);const p={},m=void 0,b={},f=[...h.toc];function k(e){const t={admonition:"admonition",blockquote:"blockquote",code:"code",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Environment variables"}),"\n",(0,r.jsxs)(t.admonition,{title:"Note",type:"warning",children:[(0,r.jsxs)(t.p,{children:["Use this step for Hard Way. Kubeadm writes the same file at kubelet startup from ",(0,r.jsx)(t.code,{children:"kubeletExtraArgs"})," and its built-in arguments."]}),(0,r.jsxs)(u.A,{groupId:"install-type",children:[(0,r.jsx)(d.A,{value:"Bash",children:(0,r.jsx)(c.A,{language:"bash",children:i.A`
        cat <<'EOF' > ${a.M.kuberneteKubeletFolderPath.value}/kubeadm-flags.env
        KUBELET_KUBEADM_ARGS="${(0,l.$s)(!1!==e.controlPlane)}"
        EOF
      `})}),(0,r.jsx)(d.A,{value:"Cloud-init",children:(0,r.jsx)(c.A,{language:"yaml",children:i.A`
        - path: ${a.M.kuberneteKubeletFolderPath.value}/kubeadm-flags.env
          owner: root:root
          permissions: '0644'
          content: |
            KUBELET_KUBEADM_ARGS="${(0,l.$s)(!1!==e.controlPlane)}"
      `})})]})]}),"\n",(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"This command starts the Kubelet service, which is responsible for deploying all containers based on Static Pods manifests."}),"\n"]}),"\n",(0,r.jsx)(c.A,{language:"bash",children:i.A`
      systemctl start kubelet
  `}),"\n",(0,r.jsx)("h3",{children:"Systemd Unit Status"}),"\n",(0,r.jsxs)(n,{className:"custom-blue-block",children:[(0,r.jsx)("summary",{children:"Systemd unit readiness check"}),(0,r.jsx)(h.default,{})]})]})}function g(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(k,{...e})}):k(e)}},46140(e,t,n){n.r(t),n.d(t,{assets:()=>l,contentTitle:()=>a,default:()=>h,frontMatter:()=>c,metadata:()=>s,toc:()=>d});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/runc/checkBIN","title":"checkBIN","description":"Installation check","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/runc/checkBIN.mdx","sourceDirName":"tech-docs/kubernetes/components/runc","slug":"/tech-docs/kubernetes/components/runc/checkBIN","permalink":"/en/tech-docs/kubernetes/components/runc/checkBIN","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(41284);const c={},a=void 0,l={},d=[...i.toc];function u(e){const{Details:t}={...(0,o.R)(),...e.components};return t||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Installation check"}),"\n",(0,r.jsxs)(t,{className:"custom-blue-block",children:[(0,r.jsx)("summary",{children:"Installation check"}),(0,r.jsx)(i.default,{})]})]})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(u,{...e})}):u(e)}},17255(e,t,n){n.r(t),n.d(t,{assets:()=>b,contentTitle:()=>m,default:()=>g,frontMatter:()=>p,metadata:()=>s,toc:()=>f});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/runc/downloadBIN","title":"downloadBIN","description":"Creating working directories","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/runc/downloadBIN.mdx","sourceDirName":"tech-docs/kubernetes/components/runc","slug":"/tech-docs/kubernetes/components/runc/downloadBIN","permalink":"/en/tech-docs/kubernetes/components/runc/downloadBIN","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(84146),c=n(57390),a=n(58700),l=n(68741);const d={value:i.A`
      #!/bin/bash
      set -Eeuo pipefail

      ${a.P}

      COMPONENT_VERSION="$\{COMPONENT_VERSION:-${l.M.runc.value}}"
      REPOSITORY="$\{REPOSITORY:-${a.m.runc.baseUrl}}"
      PATH_BIN="$\{REPOSITORY}/${a.m.runc.templateUrlBin}"
      PATH_SHA256="$\{REPOSITORY}/${a.m.runc.templateUrlBinCheckSum}"
      BIN_FILE="$\{PATH_BIN##*/}"
      CHECKSUM_FILE="$\{PATH_SHA256##*/}"
      INSTALL_PATH="${a.m.runc.path}"

      LOG_TAG="runc-installer"
      TMP_DIR="$(mktemp -d)"

      logger -t "$LOG_TAG" "[INFO] Checking current runc version..."

      CURRENT_VERSION=$($INSTALL_PATH --version 2>/dev/null | head -n1 | awk '{print $NF}') || CURRENT_VERSION="none"
      COMPONENT_VERSION_CLEAN=$(echo "$COMPONENT_VERSION" | sed 's/^v//')

      logger -t "$LOG_TAG" "[INFO] Current: $CURRENT_VERSION, Target: $COMPONENT_VERSION_CLEAN"

      if [[ "$CURRENT_VERSION" != "$COMPONENT_VERSION_CLEAN" ]]; then
        logger -t "$LOG_TAG" "[INFO] Download URL: $PATH_BIN"
        logger -t "$LOG_TAG" "[INFO] Updating runc to version $COMPONENT_VERSION..."

        cd "$TMP_DIR"
        logger -t "$LOG_TAG" "[INFO] Working directory: $PWD"

        logger -t "$LOG_TAG" "[INFO] Downloading runc..."
        curl -fsSL -o "$BIN_FILE" "$PATH_BIN" || { logger -t "$LOG_TAG" "[ERROR] Failed to download runc"; exit 1; }

        logger -t "$LOG_TAG" "[INFO] Downloading checksum file..."
        curl -fsSL -o "$CHECKSUM_FILE" "$PATH_SHA256" || { logger -t "$LOG_TAG" "[ERROR] Failed to download checksum file"; exit 1; }

        logger -t "$LOG_TAG" "[INFO] Verifying checksum..."
        awk -v file="$BIN_FILE" '$2 == file || $2 == "*" file { print; found = 1 } END { exit !found }' "$CHECKSUM_FILE" |
          sha256sum -c - || { logger -t "$LOG_TAG" "[ERROR] Checksum verification failed!"; exit 1; }

        logger -t "$LOG_TAG" "[INFO] Installing runc..."
        install -m 755 "$BIN_FILE" "$INSTALL_PATH"

        logger -t "$LOG_TAG" "[INFO] runc successfully updated to $COMPONENT_VERSION."
        rm -rf "$TMP_DIR"

      else
        logger -t "$LOG_TAG" "[INFO] runc is already up to date. Skipping installation."
      fi
    `};var u=n(9792),h=n(59804);const p={},m=void 0,b={},f=[];function k(e){return(0,r.jsxs)(h.A,{groupId:"install-type",children:[(0,r.jsxs)(u.A,{value:"Bash",children:[(0,r.jsx)("h4",{children:"Creating working directories"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
      mkdir -p /etc/default/runc
    `}),(0,r.jsx)("h4",{children:"Environment variables"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
      cat <<EOF > /etc/default/runc/download.env
      COMPONENT_VERSION="${l.M.runc.value}"
      REPOSITORY="${a.m.runc.baseUrl}"
      EOF
    `}),(0,r.jsx)("h4",{children:"Download instructions"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
      cat <<"EOF" > /etc/default/runc/download-script.sh
      ${d.value}
      EOF
    `}),(0,r.jsx)("h4",{children:"Permissions setup"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
      chmod +x /etc/default/runc/download-script.sh
    `}),(0,r.jsx)("h4",{children:"Download service"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
      cat <<EOF > /usr/lib/systemd/system/runc-install.service
      [Unit]
      Description=Install and update in-cloud component runc
      After=network.target
      Wants=network-online.target

      [Service]
      Type=oneshot
      EnvironmentFile=-/etc/default/runc/download.env
      ExecStart=/bin/bash -c "/etc/default/runc/download-script.sh"
      RemainAfterExit=yes

      [Install]
      WantedBy=multi-user.target
      EOF
    `}),(0,r.jsx)("h4",{children:"Download"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
      systemctl enable runc-install.service
      systemctl start runc-install.service
    `})]}),(0,r.jsxs)(u.A,{value:"Cloud-init",children:[(0,r.jsx)("h4",{children:"Environment variables"}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
      - path: /etc/default/runc/download.env
        owner: root:root
        permissions: '0644'
        content: |
          COMPONENT_VERSION="${l.M.runc.value}"
          REPOSITORY="${a.m.runc.baseUrl}"
    `}),(0,r.jsx)("h4",{children:"Download instructions/Permissions setup"}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
      - path: /etc/default/runc/download-script.sh
        owner: root:root
        permissions: '0755'
        content: |
          ${d.value}
    `}),(0,r.jsx)("h4",{children:"Download service"}),(0,r.jsx)(c.A,{language:"yaml",children:i.A`
      - path: /usr/lib/systemd/system/runc-install.service
        owner: root:root
        permissions: '0644'
        content: |
          [Unit]
          Description=Install and update in-cloud component runc
          After=network.target
          Wants=network-online.target

          [Service]
          Type=oneshot
          EnvironmentFile=-/etc/default/runc/download.env
          ExecStart=/bin/bash -c "/etc/default/runc/download-script.sh"
          RemainAfterExit=yes

          [Install]
          WantedBy=multi-user.target
    `}),(0,r.jsx)("h4",{children:"Download"}),(0,r.jsx)(c.A,{language:"bash",children:i.A`
      - systemctl enable runc-install.service
      - systemctl start runc-install.service
    `})]})]})}function g(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(k,{...e})}):k()}},17698(e,t,n){n.r(t),n.d(t,{assets:()=>l,contentTitle:()=>a,default:()=>h,frontMatter:()=>c,metadata:()=>s,toc:()=>d});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/runc/lifecycleDownloadComponent","title":"lifecycleDownloadComponent","description":"Component installation steps","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/runc/lifecycleDownloadComponent.mdx","sourceDirName":"tech-docs/kubernetes/components/runc","slug":"/tech-docs/kubernetes/components/runc/lifecycleDownloadComponent","permalink":"/en/tech-docs/kubernetes/components/runc/lifecycleDownloadComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(17255);const c={},a=void 0,l={},d=[...i.toc];function u(e){const t={li:"li",ul:"ul",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h3",{children:"Component installation steps"}),"\n",(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsx)(t.li,{children:"Creating working directories."}),"\n",(0,r.jsx)(t.li,{children:"Environment variables."}),"\n",(0,r.jsx)(t.li,{children:"Download instructions."}),"\n",(0,r.jsx)(t.li,{children:"Permissions setup."}),"\n",(0,r.jsx)(t.li,{children:"Download service."}),"\n",(0,r.jsx)(t.li,{children:"Starting the download service."}),"\n"]}),"\n",(0,r.jsx)(i.default,{})]})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(u,{...e})}):u(e)}},41284(e,t,n){n.r(t),n.d(t,{assets:()=>d,contentTitle:()=>l,default:()=>p,frontMatter:()=>a,metadata:()=>s,toc:()=>u});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/runc/lifecycleDownloadStatus","title":"lifecycleDownloadStatus","description":"Executable files","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/runc/lifecycleDownloadStatus.mdx","sourceDirName":"tech-docs/kubernetes/components/runc","slug":"/tech-docs/kubernetes/components/runc/lifecycleDownloadStatus","permalink":"/en/tech-docs/kubernetes/components/runc/lifecycleDownloadStatus","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(94949),c=n(68741);const a={},l=void 0,d={},u=[];function h(e){return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h3",{children:"Executable files"}),"\n",(0,r.jsx)(i.N,{binaryName:"runc",version:c.M.runc.value,installSteps:["Installing runc..."],successMessage:"runc successfully updated to",grepCommand:"'runc$'",lsOutput:"-rwxr-xr-x  1 root root  10709696 Jan 23  2024 runc"}),"\n",(0,r.jsx)("h3",{children:"Executable file version"}),"\n",(0,r.jsx)(i.y,{command:"runc --version | sed -n '1p'",output:`runc version ${c.M.runc.value.replace(/^v/,"")}`})]})}function p(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(h,{...e})}):h()}},56879(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>d,default:()=>m,frontMatter:()=>l,metadata:()=>s,toc:()=>h});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/scheduler/kubeadm","title":"kubeadm","description":"Manifest generation","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/scheduler/kubeadm.mdx","sourceDirName":"tech-docs/kubernetes/components/scheduler","slug":"/tech-docs/kubernetes/components/scheduler/kubeadm","permalink":"/en/tech-docs/kubernetes/components/scheduler/kubeadm","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(44349),c=n(57390),a=n(84146);const l={},d=void 0,u={},h=[];function p(e){const t={admonition:"admonition",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Manifest generation"}),"\n",(0,r.jsx)(c.A,{language:"bash",children:a.A`
  kubeadm init phase  control-plane scheduler \\
    --config=${i.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,r.jsx)(t.admonition,{type:"note",children:(0,r.jsx)(c.A,{language:"bash",children:a.A`
  #### Kube API
  [control-plane] Creating static Pod manifest for "kube-scheduler"
`})})]})}function m(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(p,{...e})}):p(e)}},33271(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/components/scheduler/staticPod","title":"staticPod","description":"Working directory","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/scheduler/staticPod.mdx","sourceDirName":"tech-docs/kubernetes/components/scheduler","slug":"/tech-docs/kubernetes/components/scheduler/staticPod","permalink":"/en/tech-docs/kubernetes/components/scheduler/staticPod","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(99699),c=n(44349),a=n(57390),l=n(84146);const d={},u=void 0,h={},p=[];function m(e){const{Details:t}={...(0,o.R)(),...e.components};return t||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Working directory"}),"\n",(0,r.jsx)(a.A,{language:"bash",children:l.A`
  mkdir -p ${c.M.kubernetesBaseFolderPath.value}/manifests
`}),"\n",(0,r.jsxs)(t,{className:"custom-blue-block",children:[(0,r.jsx)("summary",{children:"Static Pod Kube-Scheduler"}),(0,r.jsx)("h4",{children:"Manifest generation"}),(0,r.jsx)(a.A,{language:"bash",children:l.A`
  cat <<EOF > ${c.M.kubernetesBaseFolderPath.value}/manifests/kube-scheduler.yaml
  ${(0,i.Hy)("kube-scheduler")}
  EOF
`})]})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},98781(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/setup-environments/allMasterTabs","title":"allMasterTabs","description":"{dedent`","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/setup-environments/allMasterTabs.mdx","sourceDirName":"tech-docs/kubernetes/setup-environments","slug":"/tech-docs/kubernetes/setup-environments/allMasterTabs","permalink":"/en/tech-docs/kubernetes/setup-environments/allMasterTabs","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(9792),c=n(59804),a=n(84146),l=n(57390);const d={},u=void 0,h={},p=[];function m(e){return(0,r.jsxs)(c.A,{children:[(0,r.jsx)(i.A,{value:"master-1",children:(0,r.jsx)(l.A,{language:"bash",children:a.A`
        export HOST_NAME=master-1
      `})}),(0,r.jsx)(i.A,{value:"master-2",children:(0,r.jsx)(l.A,{language:"bash",children:a.A`
        export HOST_NAME=master-2
      `})}),(0,r.jsx)(i.A,{value:"master-3",children:(0,r.jsx)(l.A,{language:"bash",children:a.A`
        export HOST_NAME=master-3
      `})})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m()}},92100(e,t,n){n.r(t),n.d(t,{assets:()=>l,contentTitle:()=>a,default:()=>h,frontMatter:()=>c,metadata:()=>s,toc:()=>d});const s=JSON.parse('{"id":"tech-docs/kubernetes/setup-environments/base-os/allBaseOSSetupComponentCP","title":"allBaseOSSetupComponentCP","description":"This section covers the basic preparation of Kubernetes nodes before installing components.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/setup-environments/base-os/allBaseOSSetupComponentCP.mdx","sourceDirName":"tech-docs/kubernetes/setup-environments/base-os","slug":"/tech-docs/kubernetes/setup-environments/base-os/allBaseOSSetupComponentCP","permalink":"/en/tech-docs/kubernetes/setup-environments/base-os/allBaseOSSetupComponentCP","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(204);const c={},a=void 0,l={},d=[...i.toc];function u(e){const t={blockquote:"blockquote",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"This section covers the basic preparation of Kubernetes nodes before installing components.\nIt describes setting up environment variables, changing the hostname, and installing required system utilities. These steps are mandatory for the correct operation of kubelet and other control plane components."}),"\n"]}),"\n",(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Basic node setup"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(i.default,{})]})]})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(u,{...e})}):u(e)}},73641(e,t,n){n.r(t),n.d(t,{assets:()=>l,contentTitle:()=>a,default:()=>h,frontMatter:()=>c,metadata:()=>s,toc:()=>d});const s=JSON.parse('{"id":"tech-docs/kubernetes/setup-environments/base-os/allBaseOSSetupComponentDP","title":"allBaseOSSetupComponentDP","description":"This section covers the basic preparation of Kubernetes worker nodes before installing components.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/setup-environments/base-os/allBaseOSSetupComponentDP.mdx","sourceDirName":"tech-docs/kubernetes/setup-environments/base-os","slug":"/tech-docs/kubernetes/setup-environments/base-os/allBaseOSSetupComponentDP","permalink":"/en/tech-docs/kubernetes/setup-environments/base-os/allBaseOSSetupComponentDP","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(57063);const c={},a=void 0,l={},d=[...i.toc];function u(e){const t={blockquote:"blockquote",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"This section covers the basic preparation of Kubernetes worker nodes before installing components.\nIt describes setting up environment variables, changing the hostname, and installing required system utilities. These steps are mandatory for the correct operation of kubelet on worker nodes."}),"\n"]}),"\n",(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Basic node setup"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(i.default,{})]})]})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(u,{...e})}):u(e)}},204(e,t,n){n.r(t),n.d(t,{assets:()=>m,contentTitle:()=>p,default:()=>k,frontMatter:()=>h,metadata:()=>s,toc:()=>b});const s=JSON.parse('{"id":"tech-docs/kubernetes/setup-environments/base-os/baseOSSetupComponentCP","title":"baseOSSetupComponentCP","description":"Basic node settings","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/setup-environments/base-os/baseOSSetupComponentCP.mdx","sourceDirName":"tech-docs/kubernetes/setup-environments/base-os","slug":"/tech-docs/kubernetes/setup-environments/base-os/baseOSSetupComponentCP","permalink":"/en/tech-docs/kubernetes/setup-environments/base-os/baseOSSetupComponentCP","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(44349),c=n(98781),a=n(9792),l=n(59804),d=n(57390),u=n(84146);const h={},p=void 0,m={},b=[...c.toc];function f(e){const t={li:"li",ul:"ul",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Basic node settings"}),"\n",(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsx)(t.li,{children:"Node environment variables."}),"\n",(0,r.jsx)(t.li,{children:"Changing the node name."}),"\n",(0,r.jsx)(t.li,{children:"Installing dependencies."}),"\n"]}),"\n",(0,r.jsx)("h4",{children:"Node environment variables"}),"\n",(0,r.jsx)(c.default,{}),"\n",(0,r.jsx)(d.A,{language:"bash",children:u.A`
  export CLUSTER_NAME="${i.M.clusterName.value}"
  export BASE_DOMAIN="${i.M.kubernetesBaseDomain.value}"
  export CLUSTER_DOMAIN="${i.M.kubernetesClusterDomain.value}"
  export FULL_HOST_NAME="${i.M.virtualMachineFullName.value}"
`}),"\n",(0,r.jsx)("h4",{children:"Changing the node name"}),"\n",(0,r.jsx)(d.A,{language:"bash",children:u.A`
  hostnamectl set-hostname $\{FULL_HOST_NAME}
`}),"\n",(0,r.jsx)("h4",{children:"Installing dependencies"}),"\n",(0,r.jsxs)(l.A,{groupId:"install-pkg",children:[(0,r.jsx)(a.A,{value:"apt",children:(0,r.jsx)(d.A,{language:"bash",children:u.A`
        sudo apt update
        sudo apt install -y conntrack socat jq tree python3-cryptography
      `})}),(0,r.jsx)(a.A,{value:"yum",children:(0,r.jsx)(d.A,{language:"bash",children:u.A`
        sudo yum update
        sudo yum install -y conntrack-tools socat jq tree python3-cryptography
      `})}),(0,r.jsx)(a.A,{value:"dnf",children:(0,r.jsx)(d.A,{language:"bash",children:u.A`
        sudo dnf update
        sudo dnf install -y conntrack-tools socat jq tree python3-cryptography
      `})})]})]})}function k(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(f,{...e})}):f(e)}},57063(e,t,n){n.r(t),n.d(t,{assets:()=>p,contentTitle:()=>h,default:()=>f,frontMatter:()=>u,metadata:()=>s,toc:()=>m});const s=JSON.parse('{"id":"tech-docs/kubernetes/setup-environments/base-os/baseOSSetupComponentDP","title":"baseOSSetupComponentDP","description":"Basic node settings","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/setup-environments/base-os/baseOSSetupComponentDP.mdx","sourceDirName":"tech-docs/kubernetes/setup-environments/base-os","slug":"/tech-docs/kubernetes/setup-environments/base-os/baseOSSetupComponentDP","permalink":"/en/tech-docs/kubernetes/setup-environments/base-os/baseOSSetupComponentDP","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(44349),c=n(9792),a=n(59804),l=n(57390),d=n(84146);const u={},h=void 0,p={},m=[];function b(e){const t={li:"li",ul:"ul",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h4",{children:"Basic node settings"}),"\n",(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsx)(t.li,{children:"Node environment variables."}),"\n",(0,r.jsx)(t.li,{children:"Changing the node name."}),"\n",(0,r.jsx)(t.li,{children:"Installing dependencies."}),"\n"]}),"\n",(0,r.jsx)("h4",{children:"Node environment variables"}),"\n",(0,r.jsx)(l.A,{language:"bash",children:d.A`
  export HOST_NAME=worker-1
  export CLUSTER_NAME="${i.M.clusterName.value}"
  export BASE_DOMAIN="${i.M.kubernetesBaseDomain.value}"
  export CLUSTER_DOMAIN="${i.M.kubernetesClusterDomain.value}"
  export FULL_HOST_NAME="${i.M.virtualMachineFullName.value}"
`}),"\n",(0,r.jsx)("h4",{children:"Changing the node name"}),"\n",(0,r.jsx)(l.A,{language:"bash",children:d.A`
  hostnamectl set-hostname $\{FULL_HOST_NAME}
`}),"\n",(0,r.jsx)("h4",{children:"Installing dependencies"}),"\n",(0,r.jsxs)(a.A,{groupId:"install-pkg",children:[(0,r.jsx)(c.A,{value:"apt",children:(0,r.jsx)(l.A,{language:"bash",children:d.A`
        sudo apt update
        sudo apt install -y conntrack socat jq tree
      `})}),(0,r.jsx)(c.A,{value:"yum",children:(0,r.jsx)(l.A,{language:"bash",children:d.A`
        sudo yum update
        sudo yum install -y conntrack-tools socat jq tree
      `})}),(0,r.jsx)(c.A,{value:"dnf",children:(0,r.jsx)(l.A,{language:"bash",children:d.A`
        sudo dnf update
        sudo dnf install -y conntrack-tools socat jq tree
      `})})]})]})}function f(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(b,{...e})}):b(e)}},98982(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/setup-environments/initMaster","title":"initMaster","description":"{dedent`","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/setup-environments/initMaster.mdx","sourceDirName":"tech-docs/kubernetes/setup-environments","slug":"/tech-docs/kubernetes/setup-environments/initMaster","permalink":"/en/tech-docs/kubernetes/setup-environments/initMaster","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(9792),c=n(59804),a=n(84146),l=n(57390);const d={},u=void 0,h={},p=[];function m(e){return(0,r.jsx)(c.A,{children:(0,r.jsx)(i.A,{value:"master-1",children:(0,r.jsx)(l.A,{language:"bash",children:a.A`
        export HOST_NAME=master-1
      `})})})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m()}},95512(e,t,n){n.r(t),n.d(t,{assets:()=>l,contentTitle:()=>a,default:()=>h,frontMatter:()=>c,metadata:()=>s,toc:()=>d});const s=JSON.parse('{"id":"tech-docs/kubernetes/setup-environments/modprobe/allModprobeComponent","title":"allModprobeComponent","description":"This section covers loading kernel modules required for the correct operation of Kubernetes.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/setup-environments/modprobe/allModprobeComponent.mdx","sourceDirName":"tech-docs/kubernetes/setup-environments/modprobe","slug":"/tech-docs/kubernetes/setup-environments/modprobe/allModprobeComponent","permalink":"/en/tech-docs/kubernetes/setup-environments/modprobe/allModprobeComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(12817);const c={},a=void 0,l={},d=[...i.toc];function u(e){const t={blockquote:"blockquote",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"This section covers loading kernel modules required for the correct operation of Kubernetes.\nThe setup includes modprobe configuration and activation of the overlay and br_netfilter modules, which provide support for the container filesystem and network functions. These steps are mandatory for the functioning of network policies, iptables, and container runtimes."}),"\n"]}),"\n",(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Loading kernel modules"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(i.default,{})]})]})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(u,{...e})}):u(e)}},12817(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/setup-environments/modprobe/coreModulesComponent","title":"coreModulesComponent","description":"Component installation steps:","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/setup-environments/modprobe/coreModulesComponent.mdx","sourceDirName":"tech-docs/kubernetes/setup-environments/modprobe","slug":"/tech-docs/kubernetes/setup-environments/modprobe/coreModulesComponent","permalink":"/en/tech-docs/kubernetes/setup-environments/modprobe/coreModulesComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(57390),c=n(84146),a=n(9792),l=n(59804);const d={},u=void 0,h={},p=[{value:"Component installation steps:",id:"component-installation-steps",level:4},{value:"Modprobe configuration",id:"modprobe-configuration",level:4},{value:"Loading modules",id:"loading-modules",level:4},{value:"Modprobe configuration",id:"modprobe-configuration-1",level:4},{value:"Loading modules",id:"loading-modules-1",level:4}];function m(e){const t={admonition:"admonition",h4:"h4",li:"li",p:"p",ul:"ul",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(t.h4,{id:"component-installation-steps",children:"Component installation steps:"}),"\n",(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsx)(t.li,{children:"Modprobe configuration."}),"\n",(0,r.jsx)(t.li,{children:"Loading modules."}),"\n"]}),"\n",(0,r.jsxs)(l.A,{groupId:"install-type",children:[(0,r.jsxs)(a.A,{value:"Bash",children:[(0,r.jsx)(t.h4,{id:"modprobe-configuration",children:"Modprobe configuration"}),(0,r.jsx)(i.A,{language:"bash",children:c.A`
    cat <<EOF > /etc/modules-load.d/k8s.conf
    overlay
    br_netfilter
    EOF
  `}),(0,r.jsx)(t.h4,{id:"loading-modules",children:"Loading modules"}),(0,r.jsx)(i.A,{language:"bash",children:c.A`
    sudo -i
    modprobe overlay
    modprobe br_netfilter
  `})]}),(0,r.jsxs)(a.A,{value:"Cloud-init",children:[(0,r.jsx)(t.h4,{id:"modprobe-configuration-1",children:"Modprobe configuration"}),(0,r.jsx)(i.A,{language:"bash",children:c.A`
    # write_files:
    - path: /etc/modules-load.d/k8s.conf
      owner: root:root
      permissions: '0644'
      content: |
        overlay
        br_netfilter
  `}),(0,r.jsx)(t.h4,{id:"loading-modules-1",children:"Loading modules"}),(0,r.jsx)(i.A,{language:"bash",children:c.A`
    # runcmd:
    - modprobe overlay
    - modprobe br_netfilter
  `})]})]}),"\n",(0,r.jsxs)(t.admonition,{type:"note",children:[(0,r.jsx)(t.p,{children:"The overlay module is used by the OverlayFS filesystem to manage container layers. It allows merging multiple directories into a single virtual filesystem. It is used by runtimes such as Docker and containerd."}),(0,r.jsx)(t.p,{children:"The br_netfilter module enables processing of network bridge traffic through the netfilter subsystem. This is necessary for the correct operation of iptables in Kubernetes."})]})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},28415(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/setup-environments/secondaryMasters","title":"secondaryMasters","description":"{dedent`","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/setup-environments/secondaryMasters.mdx","sourceDirName":"tech-docs/kubernetes/setup-environments","slug":"/tech-docs/kubernetes/setup-environments/secondaryMasters","permalink":"/en/tech-docs/kubernetes/setup-environments/secondaryMasters","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(9792),c=n(59804),a=n(84146),l=n(57390);const d={},u=void 0,h={},p=[];function m(e){return(0,r.jsxs)(c.A,{children:[(0,r.jsx)(i.A,{value:"master-2",children:(0,r.jsx)(l.A,{language:"bash",children:a.A`
        export HOST_NAME=master-2
      `})}),(0,r.jsx)(i.A,{value:"master-3",children:(0,r.jsx)(l.A,{language:"bash",children:a.A`
        export HOST_NAME=master-3
      `})})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m()}},5831(e,t,n){n.r(t),n.d(t,{assets:()=>l,contentTitle:()=>a,default:()=>h,frontMatter:()=>c,metadata:()=>s,toc:()=>d});const s=JSON.parse('{"id":"tech-docs/kubernetes/setup-environments/sysctls/allSysctlsComponent","title":"allSysctlsComponent","description":"This section covers configuring kernel parameters using sysctl, which are necessary for Kubernetes networking.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/setup-environments/sysctls/allSysctlsComponent.mdx","sourceDirName":"tech-docs/kubernetes/setup-environments/sysctls","slug":"/tech-docs/kubernetes/setup-environments/sysctls/allSysctlsComponent","permalink":"/en/tech-docs/kubernetes/setup-environments/sysctls/allSysctlsComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(32009);const c={},a=void 0,l={},d=[...i.toc];function u(e){const t={blockquote:"blockquote",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"This section covers configuring kernel parameters using sysctl, which are necessary for Kubernetes networking.\nChanges are made to ensure traffic routing between pods and correct iptables operation for bridges. These parameters are mandatory for enabling IP packet forwarding and network flow filtering in the cluster."}),"\n"]}),"\n",(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Configuring sysctl parameters"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,r.jsx)(i.default,{})]})]})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(u,{...e})}):u(e)}},32009(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>b,frontMatter:()=>d,metadata:()=>s,toc:()=>p});const s=JSON.parse('{"id":"tech-docs/kubernetes/setup-environments/sysctls/sysctlsComponent","title":"sysctlsComponent","description":"Component installation steps:","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/setup-environments/sysctls/sysctlsComponent.mdx","sourceDirName":"tech-docs/kubernetes/setup-environments/sysctls","slug":"/tech-docs/kubernetes/setup-environments/sysctls/sysctlsComponent","permalink":"/en/tech-docs/kubernetes/setup-environments/sysctls/sysctlsComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(57390),c=n(84146),a=n(9792),l=n(59804);const d={},u=void 0,h={},p=[{value:"Component installation steps:",id:"component-installation-steps",level:4},{value:"Network Parameters",id:"network-parameters",level:4},{value:"Sysctl configuration",id:"sysctl-configuration",level:4},{value:"Applying configuration",id:"applying-configuration",level:4},{value:"Sysctl configuration",id:"sysctl-configuration-1",level:4},{value:"Applying configuration",id:"applying-configuration-1",level:4},{value:"Sysctl configuration",id:"sysctl-configuration-2",level:4},{value:"Sysctl configuration",id:"sysctl-configuration-3",level:4},{value:"Applying configuration",id:"applying-configuration-2",level:4}];function m(e){const t={admonition:"admonition",code:"code",h4:"h4",li:"li",p:"p",ul:"ul",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(t.h4,{id:"component-installation-steps",children:"Component installation steps:"}),"\n",(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsx)(t.li,{children:"Sysctl configuration."}),"\n",(0,r.jsx)(t.li,{children:"Applying configuration."}),"\n"]}),"\n",(0,r.jsxs)(t.admonition,{title:"Note",type:"warning",children:[(0,r.jsx)(t.h4,{id:"network-parameters",children:"Network Parameters"}),(0,r.jsx)(t.p,{children:"For correct traffic routing and filtering, kernel parameters must be set."}),(0,r.jsxs)(l.A,{groupId:"install-type",children:[(0,r.jsxs)(a.A,{value:"Bash",children:[(0,r.jsx)(t.h4,{id:"sysctl-configuration",children:"Sysctl configuration"}),(0,r.jsx)(i.A,{language:"bash",children:c.A`
      cat <<EOF > /etc/sysctl.d/99-br-netfilter.conf
      net.bridge.bridge-nf-call-iptables=1
      net.bridge.bridge-nf-call-ip6tables=1
      EOF
    `}),(0,r.jsx)(t.h4,{id:"applying-configuration",children:"Applying configuration"}),(0,r.jsx)(i.A,{language:"bash",children:c.A`
      sysctl --system
    `})]}),(0,r.jsxs)(a.A,{value:"Cloud-init",children:[(0,r.jsx)(t.h4,{id:"sysctl-configuration-1",children:"Sysctl configuration"}),(0,r.jsx)(i.A,{language:"bash",children:c.A`
      # write_files:
      - path: /etc/sysctl.d/99-br-netfilter.conf
        owner: root:root
        permissions: '0644'
        content: |
          net.bridge.bridge-nf-call-iptables=1
          net.bridge.bridge-nf-call-ip6tables=1
    `}),(0,r.jsx)(t.h4,{id:"applying-configuration-1",children:"Applying configuration"}),(0,r.jsx)(i.A,{language:"bash",children:c.A`
      # runcmd:
      - sysctl --system
    `})]})]}),(0,r.jsxs)(t.p,{children:["If the ",(0,r.jsx)(t.code,{children:"net.ipv4.ip_forward"})," parameter is not enabled, the system will not forward IP packets between interfaces. This can lead to network failures within the cluster, service unavailability, and loss of connectivity between pods."]}),(0,r.jsxs)(l.A,{groupId:"install-type",children:[(0,r.jsxs)(a.A,{value:"Bash",children:[(0,r.jsx)(t.h4,{id:"sysctl-configuration-2",children:"Sysctl configuration"}),(0,r.jsx)(i.A,{language:"bash",children:c.A`
      cat <<EOF > /etc/sysctl.d/99-network.conf
      net.ipv4.ip_forward=1
      EOF
    `}),(0,r.jsx)(i.A,{language:"bash",children:c.A`
      sysctl --system
    `})]}),(0,r.jsxs)(a.A,{value:"Cloud-init",children:[(0,r.jsx)(t.h4,{id:"sysctl-configuration-3",children:"Sysctl configuration"}),(0,r.jsx)(i.A,{language:"bash",children:c.A`
      # write_files:
      - path: /etc/sysctl.d/99-network.conf
        owner: root:root
        permissions: '0644'
        content: |
          net.ipv4.ip_forward=1
    `}),(0,r.jsx)(t.h4,{id:"applying-configuration-2",children:"Applying configuration"}),(0,r.jsx)(i.A,{language:"bash",children:c.A`
      # runcmd:
      - sysctl --system
    `})]})]})]})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(m,{...e})}):m(e)}},40180(e,t,n){n.r(t),n.d(t,{assets:()=>p,contentTitle:()=>h,default:()=>f,frontMatter:()=>u,metadata:()=>s,toc:()=>m});const s=JSON.parse('{"id":"tech-docs/kubernetes/statusCluster","title":"statusCluster","description":"After starting kubelet on a control-plane node, check that the images are available, the containers are running, and the Kubernetes API is ready.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/statusCluster.mdx","sourceDirName":"tech-docs/kubernetes","slug":"/tech-docs/kubernetes/statusCluster","permalink":"/en/tech-docs/kubernetes/statusCluster","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var r=n(74848),o=n(28453),i=n(57390),c=n(84146),a=n(68741),l=n(44349),d=n(99699);const u={},h=void 0,p={},m=[];function b(e){const t={admonition:"admonition",blockquote:"blockquote",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"After starting kubelet on a control-plane node, check that the images are available, the containers are running, and the Kubernetes API is ready."}),"\n"]}),"\n",(0,r.jsx)("h4",{children:"Image download check"}),"\n",(0,r.jsx)(i.A,{language:"bash",children:c.A`
  crictl images -o json | jq -r '.images[]?.repoTags[]?' | sort -u
`}),"\n",(0,r.jsxs)(t.admonition,{title:"Expected output",type:"note",children:[(0,r.jsx)(t.p,{children:"The output should include the images for this lab."}),(0,r.jsx)(i.A,{language:"text",children:c.A`
  ${d.He}
  ${l.M.baseDockerRegistry.value}/etcd:${a.M.etcd.value}
  ${l.M.baseDockerRegistry.value}/kube-apiserver:${a.M.kubernetes.value}
  ${l.M.baseDockerRegistry.value}/kube-controller-manager:${a.M.kubernetes.value}
  ${l.M.baseDockerRegistry.value}/kube-scheduler:${a.M.kubernetes.value}
  ${l.M.baseDockerRegistry.value}/${l.M.pausedImage.value}
`})]}),"\n",(0,r.jsx)("h4",{children:"Container state check"}),"\n",(0,r.jsx)(i.A,{language:"bash",children:c.A`
  crictl ps -a -o json |
    jq -r '.containers[]? | [.metadata.name, .state] | join(" ")' | sort -u
`}),"\n",(0,r.jsxs)(t.admonition,{title:"Expected output",type:"note",children:[(0,r.jsx)(t.p,{children:"Check that each component has a running container. The output may also show exited containers from earlier attempts."}),(0,r.jsx)(i.A,{language:"text",children:c.A`
  etcd CONTAINER_RUNNING
  kube-apiserver CONTAINER_RUNNING
  kube-controller-manager CONTAINER_RUNNING
  kube-scheduler CONTAINER_RUNNING
  rbac-proxy CONTAINER_RUNNING
`})]}),"\n",(0,r.jsx)("h4",{children:"Kubernetes API readiness check"}),"\n",(0,r.jsx)(i.A,{language:"bash",children:c.A`
  kubectl --kubeconfig=${l.M.kubernetesBaseFolderPath.value}/super-admin.conf get --raw=/readyz
`}),"\n",(0,r.jsx)(t.admonition,{title:"Expected output",type:"note",children:(0,r.jsx)(i.A,{language:"text",children:"ok"})})]})}function f(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(b,{...e})}):b(e)}},45454(e,t,n){n.r(t),n.d(t,{assets:()=>b,contentTitle:()=>m,default:()=>k,frontMatter:()=>p,metadata:()=>s});var s=n(63143),r=n(74848),o=n(28453),i=n(285),c=n(44349),a=n(68741),l=n(99106),d=n(22365),u=n(50400),h=n(72233);const p={title:"Kubernetes The Hard Way",description:"Manual Kubernetes deployment without kubeadm, including the control plane, certificates, kubeconfig, Cilium networking, and CoreDNS.",date:new Date("2025-03-23T00:00:00.000Z"),slug:"kubernetes-the-hard-way",authors:["dlputilin"],tags:["Kubernetes","Hard-Way"]},m=void 0,b={authorsImageUrls:[void 0]};function f(e){const t={a:"a",admonition:"admonition",blockquote:"blockquote",code:"code",em:"em",h2:"h2",h3:"h3",hr:"hr",li:"li",p:"p",strong:"strong",ul:"ul",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("h3",{children:(0,r.jsxs)(t.p,{children:["Kubernetes The Hard Way ",(0,r.jsx)("span",{style:{color:"#1cc5ac"},children:"#"})]})}),"\n",(0,r.jsx)("p",{style:{fontStyle:"italic",fontWeight:600},children:"Resuming the Kubernetes article series in a new format."}),"\n",(0,r.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",alignItems:"flex-start",gap:"30px",marginTop:"1.5rem"},children:[(0,r.jsxs)("div",{style:{flex:"1 1 55%",minWidth:"280px"},children:[(0,r.jsx)("p",{children:(0,r.jsxs)(t.p,{children:["This article describes the overall experience of manually deploying Kubernetes without\nusing automated tools such as\n",(0,r.jsx)("code",{children:"kubeadm"}),". The presented approach is consistent with our\ndocumentation, which we maintain according to best practices and\n",(0,r.jsx)("code",{children:"IAC"})," methodologies."]})}),(0,r.jsx)("p",{children:(0,r.jsxs)(t.p,{children:["The base control-plane setup follows the steps performed by ",(0,r.jsx)("code",{children:"kubeadm"}),".\nAfter the API is up, we configure Cilium Pod networking and CoreDNS separately."]})})]}),(0,r.jsx)("div",{style:{flex:"1 1 40%",minWidth:"220px",textAlign:"center",marginTop:"0rem"},children:(0,r.jsx)("img",{src:`${(0,d.I)()}img/blog/kthw-promo.png`,alt:"comics",style:{width:"90%",maxWidth:"330px",filter:"drop-shadow(0 0 12px rgba(255, 255, 255, 0.2))",transition:"transform 0.3s ease-in-out"}})})]}),"\n","\n",(0,r.jsx)(t.h3,{id:"1-introduction",children:"1. Introduction"}),"\n",(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Kubernetes"})," has become the de facto standard for managing containerized applications. Its installation and configuration have been greatly simplified thanks to tools like ",(0,r.jsx)(t.code,{children:"kubeadm"}),", which handle certificate generation, component startup, and basic cluster configuration."]}),"\n",(0,r.jsxs)(t.p,{children:["However, behind this convenience lies a complex architecture, understanding of which is critical when designing fault-tolerant solutions, creating custom automations, or debugging production issues. To truly understand ",(0,r.jsx)(t.em,{children:"how a Kubernetes cluster works"}),", it is important to go through the deployment process manually \u2014 from initialization to full readiness."]}),"\n",(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Kubernetes The Hard Way"})," is a guide in which a cluster is deployed step by step, ",(0,r.jsxs)(t.strong,{children:["without using ",(0,r.jsx)(t.code,{children:"kubeadm"})," or other automated tools"]}),". Instead of a black box \u2014 sequential execution of all the steps that are usually performed under the hood."]}),"\n",(0,r.jsxs)(t.p,{children:["Each stage corresponds to a specific phase of ",(0,r.jsx)(t.code,{children:"kubeadm init"})," or ",(0,r.jsx)(t.code,{children:"kubeadm join"}),", but is implemented manually, with explicit key generation, configuration preparation, process startup, and system state verification."]}),"\n",(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["\ud83d\udca1 ",(0,r.jsx)(t.strong,{children:"Result"})," \u2014 a fully functional Kubernetes cluster, virtually indistinguishable from one assembled via ",(0,r.jsx)(t.code,{children:"kubeadm"}),", but prepared with a complete understanding of all internal dependencies."]}),"\n"]}),"\n",(0,r.jsx)(t.admonition,{title:"Skill Level",type:"info",children:(0,r.jsxs)(t.p,{children:["This article is intended for readers who are already familiar with the basic concepts of containerization and Kubernetes in general.\nWithout this background, the level of detail will be overwhelming.\nIf you are just getting started, we recommend reviewing the official ",(0,r.jsx)(t.a,{href:"https://kubernetes.io/docs/tutorials/kubernetes-basics/",children:"Kubernetes Bootcamp"}),"."]})}),"\n",(0,r.jsx)(t.hr,{}),"\n",(0,r.jsx)("h4",{children:"\ud83d\udd27 Preface: Why the Startup Order Matters"}),"\n",(0,r.jsx)("p",{children:(0,r.jsxs)(t.p,{children:["Some systems are designed so that components are ",(0,r.jsx)("strong",{children:"interdependent"}),", and their management is partially performed"," ","\n",(0,r.jsx)("strong",{children:"within the system itself"}),". This requires a strict order of operations:"]})}),"\n",(0,r.jsxs)("ul",{children:[(0,r.jsx)("li",{children:(0,r.jsxs)(t.p,{children:["\u2699\ufe0f ",(0,r.jsx)("strong",{children:"Component Interdependency"}),(0,r.jsx)("br",{}),"\nOne component cannot start without another.",(0,r.jsx)("br",{}),"\n",(0,r.jsx)("em",{children:"Example:"})," API requires storage, and storage requires networking and configuration."]})}),(0,r.jsx)("li",{children:(0,r.jsxs)(t.p,{children:["\u23f1 ",(0,r.jsx)("strong",{children:"Cannot Start Everything Simultaneously"}),(0,r.jsx)("br",{}),"\nParallel startup leads to undesirable results.",(0,r.jsx)("br",{}),"\n",(0,r.jsx)("em",{children:"Example:"})," Scheduler waits for API, and API waits for data loading and initialization."]})}),(0,r.jsx)("li",{children:(0,r.jsxs)(t.p,{children:["\ud83d\udd04 ",(0,r.jsx)("strong",{children:"Some Components Are Started Externally"}),(0,r.jsx)("br",{}),"\nBefore the system is ready, some processes are started through the environment.",(0,r.jsx)("br",{}),"\n",(0,r.jsx)("em",{children:"Example:"})," ",(0,r.jsx)("code",{children:"kubelet"})," is started via systemd, not as part of the cluster."]})}),(0,r.jsx)("li",{children:(0,r.jsxs)(t.p,{children:["\ud83d\udee0 ",(0,r.jsx)("strong",{children:"A Bootstrap Stage Is Required"}),(0,r.jsx)("br",{}),"\nConfigs, certificates, addresses \u2014 everything is prepared manually.",(0,r.jsx)("br",{}),"\n",(0,r.jsx)("em",{children:"Example:"})," Initial generation of root CA, ",(0,r.jsx)("code",{children:"kubeconfig"}),", static pod manifests."]})}),(0,r.jsx)("li",{children:(0,r.jsxs)(t.p,{children:["\ud83e\udd16 ",(0,r.jsx)("strong",{children:"Transition to Self-Management"}),(0,r.jsx)("br",{}),"\nAfter startup, the system begins to manage its own processes and state.",(0,r.jsx)("br",{}),"\n",(0,r.jsx)("em",{children:"Example:"})," Control plane components begin to control each other through the API."]})})]}),"\n",(0,r.jsx)(t.admonition,{title:"Important",type:"danger",children:(0,r.jsxs)(t.p,{children:["Without a strictly defined sequence, such a system will not work.\nThis is exactly why tools and utilities like ",(0,r.jsx)("code",{children:"kubeadm"}),' exist \u2014 they solve the\n"chicken and egg" problem and establish the correct deployment order.']})}),"\n",(0,r.jsxs)("div",{style:{position:"relative"},children:[(0,r.jsx)("h4",{children:"Chapters:"}),(0,r.jsxs)("ul",{children:[(0,r.jsx)("li",{children:(0,r.jsx)("a",{href:"#1-introduction",children:"1. Introduction"})}),(0,r.jsx)("li",{children:(0,r.jsx)("a",{href:"#2-why-the-hard-way",children:'2. Why "The Hard Way"'})}),(0,r.jsx)("li",{children:(0,r.jsx)("a",{href:"#3-deployment-architecture",children:"3. Deployment Architecture"})}),(0,r.jsx)("li",{children:(0,r.jsx)("a",{href:"#4-creating-the-infrastructure",children:"4. Creating the Infrastructure"})}),(0,r.jsx)("li",{children:(0,r.jsx)("a",{href:"#5-basic-node-setup",children:"5. Basic Node Setup"})}),(0,r.jsx)("li",{children:(0,r.jsx)("a",{href:"#6-loading-kernel-modules",children:"6. Loading Kernel Modules"})}),(0,r.jsx)("li",{children:(0,r.jsx)("a",{href:"#7-configuring-sysctl-parameters",children:"7. Configuring sysctl Parameters"})}),(0,r.jsx)("li",{children:(0,r.jsx)("a",{href:"#8-installing-components",children:"8. Installing Components"})}),(0,r.jsx)("li",{children:(0,r.jsx)("a",{href:"#9-configuring-components",children:"9. Configuring Components"})}),(0,r.jsx)("li",{children:(0,r.jsx)("a",{href:"#10-verifying-component-readiness",children:"10. Verifying Component Readiness"})}),(0,r.jsx)("li",{children:(0,r.jsx)("a",{href:"#11-working-with-certificates",children:"11. Working with Certificates"})}),(0,r.jsx)("li",{children:(0,r.jsx)("a",{href:"#12-creating-root-certificates",children:"12. Creating Root Certificates"})}),(0,r.jsx)("li",{children:(0,r.jsx)("a",{href:"#13-creating-application-certificates",children:"13. Creating Application Certificates"})}),(0,r.jsx)("li",{children:(0,r.jsx)("a",{href:"#14-creating-the-serviceaccount-signing-key",children:"14. Creating the ServiceAccount Signing Key"})}),(0,r.jsx)("li",{children:(0,r.jsx)("a",{href:"#15-creating-all-certificates",children:"15*. Creating All Certificates"})}),(0,r.jsx)("li",{children:(0,r.jsx)("a",{href:"#16-creating-kubeconfig-configurations",children:"16. Creating kubeconfig Configurations"})}),(0,r.jsx)("li",{children:(0,r.jsx)("a",{href:"#17-creating-all-kubeconfigs",children:"17*. Creating All kubeconfigs"})}),(0,r.jsx)("li",{children:(0,r.jsx)("a",{href:"#18-verifying-the-certificate-block",children:"18. Verifying the Certificate Block"})}),(0,r.jsx)("li",{children:(0,r.jsx)("a",{href:"#19-creating-control-plane-static-pods",children:"19. Creating Control Plane Static Pods"})}),(0,r.jsx)("li",{children:(0,r.jsx)("a",{href:"#20-creating-all-control-plane-static-pods",children:"20*. Creating All Control Plane Static Pods"})}),(0,r.jsx)("li",{children:(0,r.jsx)("a",{href:"#21-creating-etcd-cluster-static-pods",children:"21. Creating ETCD Cluster Static Pods"})}),(0,r.jsx)("li",{children:(0,r.jsx)("a",{href:"#22-starting-the-kubelet-service",children:"22. Starting the Kubelet Service"})}),(0,r.jsx)("li",{children:(0,r.jsx)("a",{href:"#23-checking-cluster-status",children:"23. Checking Cluster Status"})}),(0,r.jsx)("li",{children:(0,r.jsx)("a",{href:"#24-configuring-the-role-model",children:"24. Configuring the Role Model"})}),(0,r.jsx)("li",{children:(0,r.jsx)("a",{href:"#25-uploading-configuration-to-the-cluster",children:"25. Uploading Configuration to the Cluster"})}),(0,r.jsx)("li",{children:(0,r.jsx)("a",{href:"#26-uploading-root-certificates-to-the-cluster",children:"26. Uploading Root Certificates to the Cluster"})}),(0,r.jsx)("li",{children:(0,r.jsx)("a",{href:"#27-labeling-and-tainting-nodes",children:"27. Labeling and Tainting Nodes"})}),(0,r.jsx)("li",{children:(0,r.jsx)("a",{href:"#pod-network-and-dns",children:"28. Pod Networking and CoreDNS"})}),(0,r.jsx)("li",{children:(0,r.jsx)("a",{href:"#28-adding-worker-nodes",children:"29. Adding Worker Nodes"})})]}),(0,r.jsx)(h.C,{})]}),"\n",(0,r.jsx)(t.hr,{}),"\n",(0,r.jsx)(t.h3,{id:"2-why-the-hard-way",children:'2. Why "The Hard Way"'}),"\n",(0,r.jsx)("p",{children:"Deploying Kubernetes manually requires additional effort. However, this approach has several advantages:"}),"\n",(0,r.jsxs)("ul",{children:[(0,r.jsx)("li",{children:"It provides a deep understanding of the architecture and internal logic of Kubernetes components."}),(0,r.jsx)("li",{children:"It allows flexible configuration of each cluster component to meet specific technical requirements."})]}),"\n",(0,r.jsx)(t.hr,{}),"\n",(0,r.jsx)(t.h3,{id:"3-deployment-architecture",children:"3. Deployment Architecture"}),"\n",(0,r.jsx)("h4",{children:"Component Layer"}),"\n",(0,r.jsxs)("figure",{style:{textAlign:"center",display:"contents"},children:[(0,r.jsx)(u.Y,{src:`${(0,d.I)()}img/components/pie.svg`,alt:"Kubernetes on three control-plane nodes with local etcd, Cilium and CoreDNS",style:{width:"100%",maxWidth:"none"}}),(0,r.jsx)("figcaption",{style:{marginTop:"0.5rem",fontSize:"0.9rem",color:"#666",textAlign:"center"},children:(0,r.jsx)(t.p,{children:"Kubernetes components, pod networking, and DNS."})})]}),"\n",(0,r.jsx)("p",{children:(0,r.jsx)(t.p,{children:"Below is a list of components required for manual cluster deployment. To ensure compatibility, all\nversions must be synchronized with each other."})}),"\n",(0,r.jsx)("div",{style:{overflowX:"auto"},children:(0,r.jsxs)("table",{children:[(0,r.jsx)("thead",{children:(0,r.jsxs)("tr",{children:[(0,r.jsx)("th",{children:"Component"}),(0,r.jsx)("th",{children:"Version"}),(0,r.jsx)("th",{children:"Purpose"})]})}),(0,r.jsxs)("tbody",{children:[(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:"containerd"}),(0,r.jsx)("td",{children:a.M.containerd.value}),(0,r.jsx)("td",{children:"Container runtime that manages the container lifecycle."})]}),(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:"runc"}),(0,r.jsx)("td",{children:a.M.runc.value}),(0,r.jsx)("td",{children:"Low-level tool for running containers using Linux kernel capabilities."})]}),(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:"crictl"}),(0,r.jsx)("td",{children:a.M.crictl.value}),(0,r.jsx)("td",{children:"Utility for debugging CRI runtimes with containerd interaction support."})]}),(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:"kubectl"}),(0,r.jsx)("td",{children:a.M.kubernetes.value}),(0,r.jsx)("td",{children:"Client for interacting with the Kubernetes API."})]}),(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:"kubeadm"}),(0,r.jsx)("td",{children:a.M.kubernetes.value}),(0,r.jsx)("td",{children:(0,r.jsx)(t.p,{children:"Tool for automating Kubernetes installation and configuration (used for configuration validation)."})})]}),(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:"kubelet"}),(0,r.jsx)("td",{children:a.M.kubernetes.value}),(0,r.jsx)("td",{children:"Agent running on each node, responsible for pod execution and health monitoring."})]}),(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:"etcd"}),(0,r.jsx)("td",{children:a.M.etcd.value}),(0,r.jsx)("td",{children:"Distributed key-value store for storing cluster configuration and state."})]}),(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:"kube-apiserver"}),(0,r.jsx)("td",{children:a.M.kubernetes.value}),(0,r.jsx)("td",{children:"Component providing a REST API for cluster interaction."})]}),(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:"kube-controller-manager"}),(0,r.jsx)("td",{children:a.M.kubernetes.value}),(0,r.jsx)("td",{children:"Manages the state of cluster objects using built-in controllers."})]}),(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:"kube-scheduler"}),(0,r.jsx)("td",{children:a.M.kubernetes.value}),(0,r.jsx)("td",{children:"Responsible for scheduling pod placement on nodes."})]}),(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:"conntrack"}),(0,r.jsx)("td",{children:"v1.4.+"}),(0,r.jsx)("td",{children:"Utility for tracking network connections (used by iptables and kubelet)."})]}),(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:"socat"}),(0,r.jsx)("td",{children:"1.8.+"}),(0,r.jsx)("td",{children:"Utility for port forwarding and TCP tunneling (used for debugging and proxying)."})]})]})]})}),"\n",(0,r.jsx)("h4",{children:"Switching Layer"}),"\n",(0,r.jsxs)("figure",{style:{textAlign:"center",display:"contents"},children:[(0,r.jsx)(u.Y,{src:`${(0,d.I)()}img/control-plane/transport.svg`,alt:"Control-plane traffic, Cilium VXLAN, pod DNS and metrics endpoints",style:{width:"100%",maxWidth:"none"}}),(0,r.jsx)("figcaption",{style:{marginTop:"0.5rem",fontSize:"0.9rem",color:"#666",textAlign:"center"},children:(0,r.jsx)(t.p,{children:"Control-plane and pod network traffic."})})]}),"\n",(0,r.jsx)("div",{style:{overflowX:"auto"},children:(0,r.jsxs)("table",{children:[(0,r.jsx)("thead",{children:(0,r.jsxs)("tr",{children:[(0,r.jsx)("th",{children:"Component"}),(0,r.jsx)("th",{children:"Port"}),(0,r.jsx)("th",{children:"Protocol"})]})}),(0,r.jsxs)("tbody",{children:[(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:"etcd-server"}),(0,r.jsx)("td",{children:i.h.etcdServer.portNumber}),(0,r.jsx)("td",{children:"TCP"})]}),(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:"etcd-peer"}),(0,r.jsx)("td",{children:i.h.etcdPeer.portNumber}),(0,r.jsx)("td",{children:"TCP"})]}),(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:"etcd-metrics"}),(0,r.jsx)("td",{children:i.h.etcdMetricServer.portNumber}),(0,r.jsx)("td",{children:"TCP"})]}),(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:"kube-apiserver"}),(0,r.jsx)("td",{children:i.h.kubeAPIServer.portNumber}),(0,r.jsx)("td",{children:"TCP"})]}),(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:"kube-controller-manager"}),(0,r.jsx)("td",{children:i.h.kubeControllerManager.portNumber}),(0,r.jsx)("td",{children:"TCP"})]}),(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:"kube-scheduler"}),(0,r.jsx)("td",{children:i.h.kubeScheduler.portNumber}),(0,r.jsx)("td",{children:"TCP"})]}),(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:"kubelet-healthz"}),(0,r.jsx)("td",{children:i.h.kubeletHealthz.portNumber}),(0,r.jsx)("td",{children:"TCP"})]}),(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:"kubelet-server"}),(0,r.jsx)("td",{children:i.h.kubeletServer.portNumber}),(0,r.jsx)("td",{children:"TCP"})]}),(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:"kubelet-read-only-port"}),(0,r.jsx)("td",{children:i.h.kubeletReadOnlyPort.portNumber}),(0,r.jsx)("td",{children:"TCP"})]})]})]})}),"\n",(0,r.jsx)("h4",{children:"Load Balancing Layer"}),"\n",(0,r.jsxs)("figure",{style:{textAlign:"center",display:"contents"},children:[(0,r.jsx)(u.Y,{src:`${(0,d.I)()}img/control-plane/load-balancer.svg`,alt:"A DNS record points to the load balancer, which passes through API TLS to three control-plane nodes",style:{width:"100%",maxWidth:"none"}}),(0,r.jsx)("figcaption",{style:{marginTop:"0.5rem",fontSize:"0.9rem",color:"#666",textAlign:"center"},children:(0,r.jsx)(t.p,{children:"DNS and TCP load balancing for the Kubernetes API."})})]}),"\n",(0,r.jsx)("div",{style:{overflowX:"auto"},children:(0,r.jsxs)("table",{children:[(0,r.jsx)("thead",{children:(0,r.jsxs)("tr",{children:[(0,r.jsx)("th",{children:"IP Address"}),(0,r.jsx)("th",{children:"Target Group"}),(0,r.jsx)("th",{children:"Port"}),(0,r.jsx)("th",{children:"Target Port"})]})}),(0,r.jsx)("tbody",{children:(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:"VIP-LB"}),(0,r.jsx)("td",{children:"- NODE-IP-1 - NODE-IP-2 - NODE-IP-3"}),(0,r.jsx)("td",{children:"6443"}),(0,r.jsx)("td",{children:"6443"})]})})]})}),"\n",(0,r.jsx)("h4",{children:"DNS Records"}),"\n",(0,r.jsx)("div",{style:{overflowX:"auto"},children:(0,r.jsxs)("table",{children:[(0,r.jsx)("thead",{children:(0,r.jsxs)("tr",{children:[(0,r.jsx)("th",{children:"A Record"}),(0,r.jsx)("th",{children:"IP Address"}),(0,r.jsx)("th",{children:"TTL"})]})}),(0,r.jsxs)("tbody",{children:[(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:(0,r.jsxs)(t.p,{children:["api.",c.M.clusterName.value,".",c.M.kubernetesBaseDomain.value]})}),(0,r.jsx)("td",{children:"VIP-LB"}),(0,r.jsx)("td",{children:"60s"})]}),(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:(0,r.jsxs)(t.p,{children:["master-1.",c.M.clusterName.value,".",c.M.kubernetesBaseDomain.value]})}),(0,r.jsx)("td",{children:"NODE-IP-1"}),(0,r.jsx)("td",{children:"60s"})]}),(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:(0,r.jsxs)(t.p,{children:["master-2.",c.M.clusterName.value,".",c.M.kubernetesBaseDomain.value]})}),(0,r.jsx)("td",{children:"NODE-IP-2"}),(0,r.jsx)("td",{children:"60s"})]}),(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:(0,r.jsxs)(t.p,{children:["master-3.",c.M.clusterName.value,".",c.M.kubernetesBaseDomain.value]})}),(0,r.jsx)("td",{children:"NODE-IP-3"}),(0,r.jsx)("td",{children:"60s"})]})]})]})}),"\n",(0,r.jsx)(t.hr,{}),"\n",(0,r.jsx)(t.h3,{id:"4-creating-the-infrastructure",children:"4. Creating the Infrastructure"}),"\n",(0,r.jsx)("p",{children:(0,r.jsx)(t.p,{children:"At this stage, the basic cluster architecture is defined, including its network topology, control plane nodes, and core parameters."})}),"\n",(0,r.jsx)("h4",{children:"Cluster Information"}),"\n",(0,r.jsx)("div",{style:{overflowX:"auto"},children:(0,r.jsxs)("table",{children:[(0,r.jsx)("thead",{children:(0,r.jsxs)("tr",{children:[(0,r.jsx)("th",{children:"Name"}),(0,r.jsx)("th",{children:"External Domain"}),(0,r.jsx)("th",{children:"Kubernetes Version"})]})}),(0,r.jsx)("tbody",{children:(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:c.M.clusterName.value}),(0,r.jsx)("td",{children:c.M.kubernetesBaseDomain.value}),(0,r.jsx)("td",{children:a.M.kubernetes.value})]})})]})}),"\n",(0,r.jsx)("h4",{children:"Control Plane Nodes"}),"\n",(0,r.jsx)("div",{style:{overflowX:"auto"},children:(0,r.jsxs)("table",{children:[(0,r.jsx)("thead",{children:(0,r.jsxs)("tr",{children:[(0,r.jsx)("th",{children:"Name"}),(0,r.jsx)("th",{children:"IP Address"}),(0,r.jsx)("th",{children:"Operating System"}),(0,r.jsx)("th",{children:"Resources"})]})}),(0,r.jsxs)("tbody",{children:[(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:(0,r.jsxs)(t.p,{children:["master-1.",c.M.clusterName.value,".",c.M.kubernetesBaseDomain.value]})}),(0,r.jsx)("td",{children:"NODE-IP-1"}),(0,r.jsx)("td",{children:"ubuntu-24-04-lts"}),(0,r.jsx)("td",{children:"2CPU / 2RAM / 20GB"})]}),(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:(0,r.jsxs)(t.p,{children:["master-2.",c.M.clusterName.value,".",c.M.kubernetesBaseDomain.value]})}),(0,r.jsx)("td",{children:"NODE-IP-2"}),(0,r.jsx)("td",{children:"ubuntu-24-04-lts"}),(0,r.jsx)("td",{children:"2CPU / 2RAM / 20GB"})]}),(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:(0,r.jsxs)(t.p,{children:["master-3.",c.M.clusterName.value,".",c.M.kubernetesBaseDomain.value]})}),(0,r.jsx)("td",{children:"NODE-IP-3"}),(0,r.jsx)("td",{children:"ubuntu-24-04-lts"}),(0,r.jsx)("td",{children:"2CPU / 2RAM / 20GB"})]})]})]})}),"\n",(0,r.jsx)(t.hr,{}),"\n",(0,r.jsx)(t.h3,{id:"5-basic-node-setup",children:"5. Basic Node Setup"}),"\n",(0,r.jsx)(l.xh,{}),"\n",(0,r.jsx)(t.hr,{}),"\n",(0,r.jsx)(t.h3,{id:"6-loading-kernel-modules",children:"6. Loading Kernel Modules"}),"\n",(0,r.jsx)(l.NQ,{}),"\n",(0,r.jsx)(t.hr,{}),"\n",(0,r.jsx)(t.h3,{id:"7-configuring-sysctl-parameters",children:"7. Configuring sysctl Parameters"}),"\n",(0,r.jsx)(l.EU,{}),"\n",(0,r.jsx)(t.hr,{}),"\n",(0,r.jsx)(t.h3,{id:"8-installing-components",children:"8. Installing Components"}),"\n",(0,r.jsx)(l.GT,{}),"\n",(0,r.jsx)(t.hr,{}),"\n",(0,r.jsx)(t.h3,{id:"9-configuring-components",children:"9. Configuring Components"}),"\n",(0,r.jsx)(l._G,{}),"\n",(0,r.jsx)(t.hr,{}),"\n",(0,r.jsx)(t.h3,{id:"10-verifying-component-readiness",children:"10. Verifying Component Readiness"}),"\n",(0,r.jsx)(l.zk,{}),"\n",(0,r.jsx)(t.hr,{}),"\n",(0,r.jsx)(t.h3,{id:"11-working-with-certificates",children:"11. Working with Certificates"}),"\n",(0,r.jsx)(l.vL,{}),"\n",(0,r.jsx)(t.hr,{}),"\n",(0,r.jsx)(t.h3,{id:"12-creating-root-certificates",children:"12. Creating Root Certificates"}),"\n",(0,r.jsx)(l.JT,{}),"\n",(0,r.jsx)(t.hr,{}),"\n",(0,r.jsx)(t.h3,{id:"13-creating-application-certificates",children:"13. Creating Application Certificates"}),"\n",(0,r.jsx)(l.Bb,{}),"\n",(0,r.jsx)(t.hr,{}),"\n",(0,r.jsx)(t.h3,{id:"14-creating-the-serviceaccount-signing-key",children:"14. Creating the ServiceAccount Signing Key"}),"\n",(0,r.jsx)(l.FU,{}),"\n",(0,r.jsx)(t.hr,{}),"\n",(0,r.jsx)(t.h3,{id:"15-creating-all-certificates",children:"15*. Creating All Certificates"}),"\n",(0,r.jsx)(l.Nv,{}),"\n",(0,r.jsx)(t.hr,{}),"\n",(0,r.jsx)(t.h3,{id:"16-creating-kubeconfig-configurations",children:"16. Creating kubeconfig Configurations"}),"\n",(0,r.jsx)(l.px,{}),"\n",(0,r.jsx)(t.hr,{}),"\n",(0,r.jsx)(t.h3,{id:"17-creating-all-kubeconfigs",children:"17*. Creating All kubeconfigs"}),"\n",(0,r.jsx)(l.r6,{}),"\n",(0,r.jsx)(t.hr,{}),"\n",(0,r.jsx)(t.h3,{id:"18-verifying-the-certificate-block",children:"18. Verifying the Certificate Block"}),"\n",(0,r.jsx)(l.mG,{}),"\n",(0,r.jsx)(t.hr,{}),"\n",(0,r.jsx)(t.h3,{id:"19-creating-control-plane-static-pods",children:"19. Creating Control Plane Static Pods"}),"\n",(0,r.jsx)(l.eg,{}),"\n",(0,r.jsx)(t.hr,{}),"\n",(0,r.jsx)(t.h3,{id:"20-creating-all-control-plane-static-pods",children:"20*. Creating All Control Plane Static Pods"}),"\n",(0,r.jsx)(l.sh,{}),"\n",(0,r.jsx)(t.hr,{}),"\n",(0,r.jsx)(t.h3,{id:"21-creating-etcd-cluster-static-pods",children:"21. Creating ETCD Cluster Static Pods"}),"\n",(0,r.jsx)(l.VR,{}),"\n",(0,r.jsx)(t.hr,{}),"\n",(0,r.jsx)(t.h3,{id:"22-starting-the-kubelet-service",children:"22. Starting the Kubelet Service"}),"\n",(0,r.jsx)(l.cr,{}),"\n",(0,r.jsx)(t.hr,{}),"\n",(0,r.jsx)(t.h3,{id:"23-checking-cluster-status",children:"23. Checking Cluster Status"}),"\n",(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsx)(t.p,{children:"This section is dedicated to verifying the status of cluster components after kubelet startup. It describes commands for monitoring image pulls, container startup, and successful initialization of cluster resources. This allows you to confirm that the cluster has started correctly before proceeding to the next stages."}),"\n"]}),"\n",(0,r.jsxs)(n,{children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Checking Cluster Status"}),(0,r.jsx)("p",{className:"obligatory-note-green",children:"\u25cf Not required"})]})}),(0,r.jsx)(l.Qm,{})]}),"\n",(0,r.jsxs)(n,{id:"kubelet-serving-csr",style:{scrollMarginTop:"calc(var(--ifm-navbar-height) + 0.5rem)"},children:[(0,r.jsx)("summary",{children:(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,r.jsx)("p",{style:{marginBottom:0},children:"Approve the kubelet serving certificate"}),(0,r.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required for pending requests"})]})}),(0,r.jsx)(l.k9,{})]}),"\n",(0,r.jsx)(t.hr,{}),"\n",(0,r.jsx)(t.h3,{id:"24-configuring-the-role-model",children:"24. Configuring the Role Model"}),"\n",(0,r.jsx)(l.Dp,{}),"\n",(0,r.jsx)(t.hr,{}),"\n",(0,r.jsx)(t.h3,{id:"25-uploading-configuration-to-the-cluster",children:"25. Uploading Configuration to the Cluster"}),"\n",(0,r.jsx)(l.aw,{}),"\n",(0,r.jsx)(t.hr,{}),"\n",(0,r.jsx)(t.h3,{id:"26-uploading-root-certificates-to-the-cluster",children:"26. Uploading Root Certificates to the Cluster"}),"\n",(0,r.jsx)(l.nv,{}),"\n",(0,r.jsx)(t.hr,{}),"\n",(0,r.jsx)(t.h3,{id:"27-labeling-and-tainting-nodes",children:"27. Labeling and Tainting Nodes"}),"\n",(0,r.jsx)(l.q3,{}),"\n",(0,r.jsx)(t.hr,{}),"\n",(0,r.jsx)(t.h3,{id:"pod-network-and-dns",children:"28. Pod Networking and CoreDNS"}),"\n",(0,r.jsx)(l.KV,{}),"\n",(0,r.jsx)(t.hr,{}),"\n",(0,r.jsx)(t.h3,{id:"28-adding-worker-nodes",children:"29. Adding Worker Nodes"}),"\n",(0,r.jsxs)(t.blockquote,{children:["\n",(0,r.jsxs)(t.p,{children:["After Cilium and CoreDNS start, configure ",(0,r.jsx)(t.code,{children:"/var/lib/kubelet/config-custom.yaml"})," on each worker and join it to the cluster. Cilium starts its agent on the node automatically. Then repeat the ",(0,r.jsx)(t.a,{href:"#verify-dns-from-a-pod",children:"DNS check from a Pod"})," on the new node."]}),"\n",(0,r.jsxs)(t.p,{children:["A detailed step-by-step guide for adding Worker nodes is available in a separate article:\n",(0,r.jsx)(t.strong,{children:(0,r.jsx)(t.a,{href:"/blog/kubernetes-the-hard-way-workers",children:"Kubernetes THW: Workers"})})]}),"\n"]}),"\n",(0,r.jsx)(t.hr,{}),"\n",(0,r.jsx)(t.h2,{id:"-conclusion",children:"\ud83c\udf40 Conclusion"}),"\n",(0,r.jsxs)(t.p,{children:["The ",(0,r.jsx)(t.strong,{children:"Kubernetes The Hard Way"})," journey for me has been a path spanning nearly two years. It opened up a wealth of new knowledge, opportunities... And, of course, challenges \ud83d\ude42"]}),"\n",(0,r.jsx)(t.p,{children:"This is far from my first article on this topic \u2014 if you're interested, check out my previous drafts on Habr:"}),"\n",(0,r.jsxs)(t.ul,{children:["\n",(0,r.jsx)(t.li,{children:(0,r.jsx)(t.a,{href:"https://habr.com/ru/articles/673730/",children:"K8S Certificates or How to Untangle the Spaghetti. Part 1"})}),"\n",(0,r.jsx)(t.li,{children:(0,r.jsx)(t.a,{href:"https://habr.com/ru/articles/695344/",children:"K8S Certificates or How to Untangle the Spaghetti. Part 2"})}),"\n",(0,r.jsx)(t.li,{children:(0,r.jsx)(t.a,{href:"https://habr.com/ru/articles/699074/",children:"Kubernetes the Hard Way"})}),"\n",(0,r.jsx)(t.li,{children:(0,r.jsx)(t.a,{href:"https://habr.com/ru/articles/704410/",children:"Kubernetes the Hard Way \u2014 Evolution. Part 1"})}),"\n",(0,r.jsx)(t.li,{children:(0,r.jsx)(t.a,{href:"https://habr.com/ru/articles/727820/",children:"Managed Kubernetes the Hard Way"})}),"\n",(0,r.jsx)(t.li,{children:(0,r.jsx)(t.a,{href:"https://habr.com/ru/articles/730850/",children:"Three Levels of Kubernetes in Kubernetes"})}),"\n"]}),"\n",(0,r.jsxs)(t.p,{children:["To sum it up: this article took about ",(0,r.jsx)(t.strong,{children:"four months"})," to write.\nEvery script was hand-polished (with the help of ",(0,r.jsx)(t.code,{children:"chatGPT"}),") and tested in real-world conditions.\nNo kidding \u2014 during all this time I spun up ",(0,r.jsx)(t.strong,{children:"over 400 clusters"}),"."]}),"\n",(0,r.jsx)(t.p,{children:"Thanks to those who understood the idea, and special thanks to those who read all the way to the end \ud83d\ude4c\nI'd love to hear your feedback and will definitely continue sharing my experience \u2014 in the same spirit, but in a new format."}),"\n",(0,r.jsx)(t.admonition,{type:"note",children:(0,r.jsx)(t.p,{children:"\ud83d\udc3e During all four months, no animals were harmed... except for the Good Cat \ud83d\ude3c\nIt was an amazing experience that I wouldn't recommend unless you have a slight inclination toward masochism \ud83d\ude05\nAnd if you do \u2014 welcome!"})})]})}function k(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(f,{...e})}):f(e)}n.d(t,["toc",0,[{value:"1. Introduction",id:"1-introduction",level:3},{value:"2. Why &quot;The Hard Way&quot;",id:"2-why-the-hard-way",level:3},{value:"3. Deployment Architecture",id:"3-deployment-architecture",level:3},{value:"4. Creating the Infrastructure",id:"4-creating-the-infrastructure",level:3},{value:"5. Basic Node Setup",id:"5-basic-node-setup",level:3},{value:"6. Loading Kernel Modules",id:"6-loading-kernel-modules",level:3},{value:"7. Configuring sysctl Parameters",id:"7-configuring-sysctl-parameters",level:3},{value:"8. Installing Components",id:"8-installing-components",level:3},{value:"9. Configuring Components",id:"9-configuring-components",level:3},{value:"10. Verifying Component Readiness",id:"10-verifying-component-readiness",level:3},{value:"11. Working with Certificates",id:"11-working-with-certificates",level:3},{value:"12. Creating Root Certificates",id:"12-creating-root-certificates",level:3},{value:"13. Creating Application Certificates",id:"13-creating-application-certificates",level:3},{value:"14. Creating the ServiceAccount Signing Key",id:"14-creating-the-serviceaccount-signing-key",level:3},{value:"15*. Creating All Certificates",id:"15-creating-all-certificates",level:3},{value:"16. Creating kubeconfig Configurations",id:"16-creating-kubeconfig-configurations",level:3},{value:"17*. Creating All kubeconfigs",id:"17-creating-all-kubeconfigs",level:3},{value:"18. Verifying the Certificate Block",id:"18-verifying-the-certificate-block",level:3},{value:"19. Creating Control Plane Static Pods",id:"19-creating-control-plane-static-pods",level:3},{value:"20*. Creating All Control Plane Static Pods",id:"20-creating-all-control-plane-static-pods",level:3},{value:"21. Creating ETCD Cluster Static Pods",id:"21-creating-etcd-cluster-static-pods",level:3},{value:"22. Starting the Kubelet Service",id:"22-starting-the-kubelet-service",level:3},{value:"23. Checking Cluster Status",id:"23-checking-cluster-status",level:3},{value:"24. Configuring the Role Model",id:"24-configuring-the-role-model",level:3},{value:"25. Uploading Configuration to the Cluster",id:"25-uploading-configuration-to-the-cluster",level:3},{value:"26. Uploading Root Certificates to the Cluster",id:"26-uploading-root-certificates-to-the-cluster",level:3},{value:"27. Labeling and Tainting Nodes",id:"27-labeling-and-tainting-nodes",level:3},{value:"28. Pod Networking and CoreDNS",id:"pod-network-and-dns",level:3},{value:"29. Adding Worker Nodes",id:"28-adding-worker-nodes",level:3},{value:"\ud83c\udf40 Conclusion",id:"-conclusion",level:2}]])},27653(e,t,n){n.d(t,{A:()=>M});var s=n(96540),r=n(74848);function o(e){const{mdxAdmonitionTitle:t,rest:n}=function(e){const t=s.Children.toArray(e),n=t.find(e=>s.isValidElement(e)&&"mdxAdmonitionTitle"===e.type),o=t.filter(e=>e!==n),i=n?.props.children;return{mdxAdmonitionTitle:i,rest:o.length>0?(0,r.jsx)(r.Fragment,{children:o}):null}}(e.children),o=e.title??t;return{...e,...o&&{title:o},children:n}}var i=n(34164),c=n(21312),a=n(17559);const l="admonition_xJq3",d="admonitionHeading_Gvgb",u="admonitionIcon_Rf37",h="admonitionContent_BuS1";function p({type:e,className:t,children:n,id:s}){return(0,r.jsx)("div",{className:(0,i.A)(a.G.common.admonition,a.G.common.admonitionType(e),l,t),id:s,children:n})}function m({icon:e,title:t}){return(0,r.jsxs)("div",{className:d,children:[(0,r.jsx)("span",{className:u,children:e}),t]})}function b({children:e}){return e?(0,r.jsx)("div",{className:h,children:e}):null}function f(e){const{type:t,icon:n,title:s,children:o,className:i,id:c}=e;return(0,r.jsxs)(p,{type:t,className:i,id:c,children:[s||n?(0,r.jsx)(m,{title:s,icon:n}):null,(0,r.jsx)(b,{children:o})]})}function k(e){return(0,r.jsx)("svg",{viewBox:"0 0 14 16",...e,children:(0,r.jsx)("path",{fillRule:"evenodd",d:"M6.3 5.69a.942.942 0 0 1-.28-.7c0-.28.09-.52.28-.7.19-.18.42-.28.7-.28.28 0 .52.09.7.28.18.19.28.42.28.7 0 .28-.09.52-.28.7a1 1 0 0 1-.7.3c-.28 0-.52-.11-.7-.3zM8 7.99c-.02-.25-.11-.48-.31-.69-.2-.19-.42-.3-.69-.31H6c-.27.02-.48.13-.69.31-.2.2-.3.44-.31.69h1v3c.02.27.11.5.31.69.2.2.42.31.69.31h1c.27 0 .48-.11.69-.31.2-.19.3-.42.31-.69H8V7.98v.01zM7 2.3c-3.14 0-5.7 2.54-5.7 5.68 0 3.14 2.56 5.7 5.7 5.7s5.7-2.55 5.7-5.7c0-3.15-2.56-5.69-5.7-5.69v.01zM7 .98c3.86 0 7 3.14 7 7s-3.14 7-7 7-7-3.12-7-7 3.14-7 7-7z"})})}const g={icon:(0,r.jsx)(k,{}),title:(0,r.jsx)(c.A,{id:"theme.admonition.note",description:"The default label used for the Note admonition (:::note)",children:"note"})};function x(e){return(0,r.jsx)(f,{...g,...e,className:(0,i.A)("alert alert--secondary",e.className),children:e.children})}function j(e){return(0,r.jsx)("svg",{viewBox:"0 0 12 16",...e,children:(0,r.jsx)("path",{fillRule:"evenodd",d:"M6.5 0C3.48 0 1 2.19 1 5c0 .92.55 2.25 1 3 1.34 2.25 1.78 2.78 2 4v1h5v-1c.22-1.22.66-1.75 2-4 .45-.75 1-2.08 1-3 0-2.81-2.48-5-5.5-5zm3.64 7.48c-.25.44-.47.8-.67 1.11-.86 1.41-1.25 2.06-1.45 3.23-.02.05-.02.11-.02.17H5c0-.06 0-.13-.02-.17-.2-1.17-.59-1.83-1.45-3.23-.2-.31-.42-.67-.67-1.11C2.44 6.78 2 5.65 2 5c0-2.2 2.02-4 4.5-4 1.22 0 2.36.42 3.22 1.19C10.55 2.94 11 3.94 11 5c0 .66-.44 1.78-.86 2.48zM4 14h5c-.23 1.14-1.3 2-2.5 2s-2.27-.86-2.5-2z"})})}const y={icon:(0,r.jsx)(j,{}),title:(0,r.jsx)(c.A,{id:"theme.admonition.tip",description:"The default label used for the Tip admonition (:::tip)",children:"tip"})};function v(e){return(0,r.jsx)(f,{...y,...e,className:(0,i.A)("alert alert--success",e.className),children:e.children})}function A(e){return(0,r.jsx)("svg",{viewBox:"0 0 14 16",...e,children:(0,r.jsx)("path",{fillRule:"evenodd",d:"M7 2.3c3.14 0 5.7 2.56 5.7 5.7s-2.56 5.7-5.7 5.7A5.71 5.71 0 0 1 1.3 8c0-3.14 2.56-5.7 5.7-5.7zM7 1C3.14 1 0 4.14 0 8s3.14 7 7 7 7-3.14 7-7-3.14-7-7-7zm1 3H6v5h2V4zm0 6H6v2h2v-2z"})})}const C={icon:(0,r.jsx)(A,{}),title:(0,r.jsx)(c.A,{id:"theme.admonition.info",description:"The default label used for the Info admonition (:::info)",children:"info"})};function P(e){return(0,r.jsx)(f,{...C,...e,className:(0,i.A)("alert alert--info",e.className),children:e.children})}function $(e){return(0,r.jsx)("svg",{viewBox:"0 0 16 16",...e,children:(0,r.jsx)("path",{fillRule:"evenodd",d:"M8.893 1.5c-.183-.31-.52-.5-.887-.5s-.703.19-.886.5L.138 13.499a.98.98 0 0 0 0 1.001c.193.31.53.501.886.501h13.964c.367 0 .704-.19.877-.5a1.03 1.03 0 0 0 .01-1.002L8.893 1.5zm.133 11.497H6.987v-2.003h2.039v2.003zm0-3.004H6.987V5.987h2.039v4.006z"})})}const N={icon:(0,r.jsx)($,{}),title:(0,r.jsx)(c.A,{id:"theme.admonition.warning",description:"The default label used for the Warning admonition (:::warning)",children:"warning"})};function S(e){return(0,r.jsx)("svg",{viewBox:"0 0 12 16",...e,children:(0,r.jsx)("path",{fillRule:"evenodd",d:"M5.05.31c.81 2.17.41 3.38-.52 4.31C3.55 5.67 1.98 6.45.9 7.98c-1.45 2.05-1.7 6.53 3.53 7.7-2.2-1.16-2.67-4.52-.3-6.61-.61 2.03.53 3.33 1.94 2.86 1.39-.47 2.3.53 2.27 1.67-.02.78-.31 1.44-1.13 1.81 3.42-.59 4.78-3.42 4.78-5.56 0-2.84-2.53-3.22-1.25-5.61-1.52.13-2.03 1.13-1.89 2.75.09 1.08-1.02 1.8-1.86 1.33-.67-.41-.66-1.19-.06-1.78C8.18 5.31 8.68 2.45 5.05.32L5.03.3l.02.01z"})})}const E={icon:(0,r.jsx)(S,{}),title:(0,r.jsx)(c.A,{id:"theme.admonition.danger",description:"The default label used for the Danger admonition (:::danger)",children:"danger"})};const w={icon:(0,r.jsx)($,{}),title:(0,r.jsx)(c.A,{id:"theme.admonition.caution",description:"The default label used for the Caution admonition (:::caution)",children:"caution"})};const T={...{note:x,tip:v,info:P,warning:function(e){return(0,r.jsx)(f,{...N,...e,className:(0,i.A)("alert alert--warning",e.className),children:e.children})},danger:function(e){return(0,r.jsx)(f,{...E,...e,className:(0,i.A)("alert alert--danger",e.className),children:e.children})}},...{secondary:e=>(0,r.jsx)(x,{title:"secondary",...e}),important:e=>(0,r.jsx)(P,{title:"important",...e}),success:e=>(0,r.jsx)(v,{title:"success",...e}),caution:function(e){return(0,r.jsx)(f,{...w,...e,className:(0,i.A)("alert alert--warning",e.className),children:e.children})}}};function M(e){const t=o(e),n=(s=t.type,T[s]||(console.warn(`No admonition component found for admonition type "${s}". Using Info as fallback.`),T.info));var s;return(0,r.jsx)(n,{...t})}},69623(e,t,n){n.d(t,{A:()=>f});var s=n(96540),r=n(34164),o=n(63427),i=n(92303),c=n(41422);const a="details_lb9f",l="isBrowser_bmU9",d="collapsibleContent_i85q";var u=n(74848);function h(e){return!!e&&("SUMMARY"===e.tagName||h(e.parentElement))}function p(e,t){return!!e&&(e===t||p(e.parentElement,t))}function m({summary:e,children:t,...n}){(0,o.A)().collectAnchor(n.id);const m=(0,i.A)(),b=(0,s.useRef)(null),{collapsed:f,setCollapsed:k}=(0,c.u)({initialState:!n.open}),[g,x]=(0,s.useState)(n.open),j=s.isValidElement(e)?e:(0,u.jsx)("summary",{children:e??"Details"});return(0,u.jsxs)("details",{...n,ref:b,open:g,"data-collapsed":f,className:(0,r.A)(a,m&&l,n.className),onMouseDown:e=>{h(e.target)&&e.detail>1&&e.preventDefault()},onClick:e=>{e.stopPropagation();const t=e.target;h(t)&&p(t,b.current)&&(e.preventDefault(),f?(k(!1),x(!0)):k(!0))},children:[j,(0,u.jsx)(c.N,{lazy:!1,collapsed:f,onCollapseTransitionEnd:e=>{k(e),x(!e)},children:(0,u.jsx)("div",{className:d,children:t})})]})}const b="details_b_Ee";function f({...e}){return(0,u.jsx)(m,{...e,className:(0,r.A)("alert alert--info",b,e.className)})}},99106(e,t,n){n.d(t,{vL:()=>K.default,xh:()=>F.default,z6:()=>q.default,JT:()=>o.default,Nv:()=>O.default,Bb:()=>i.default,px:()=>c.default,zk:()=>M.default,mG:()=>I.default,GT:()=>s.default,kq:()=>H.default,r6:()=>_.default,iD:()=>J.default,q3:()=>l.default,NQ:()=>D.default,KV:()=>P,FU:()=>R.default,cr:()=>B.default,_G:()=>r.default,iO:()=>G.default,sh:()=>w.default,eg:()=>E.default,VR:()=>T.default,EU:()=>a.default,nv:()=>$.default,aw:()=>N.default,Dp:()=>S.default,k9:()=>U.Ay,VC:()=>W.default,Qm:()=>L.default});var s=n(39097),r=n(80915),o=n(89243),i=n(93187),c=n(92741),a=n(5831),l=n(87355),d=n(74848),u=n(28453),h=n(69623),p=n(57390),m=n(84146),b=n(44349),f=n(68741),k=n(285);function g(e){const t={a:"a",code:"code",p:"p",...(0,u.R)(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)("h4",{children:"Checking IP ranges and API access"}),"\n",(0,d.jsxs)(t.p,{children:["Check that ",(0,d.jsx)(t.code,{children:"10.244.0.0/16"})," and ",(0,d.jsx)(t.code,{children:"10.245.0.0/16"})," are free and do not overlap node networks, VPNs, or the Service range ",(0,d.jsx)(t.code,{children:"29.64.0.0/16"}),". Allow ",(0,d.jsx)(t.code,{children:"8472/UDP"})," between nodes for VXLAN. ",(0,d.jsx)(t.a,{href:"https://docs.cilium.io/en/stable/operations/system_requirements/",children:"Cilium kernel requirements"})]}),"\n",(0,d.jsxs)(t.p,{children:["Set ",(0,d.jsx)(t.code,{children:"API_HOST"})," to your lab's API load balancer hostname. Every node must resolve it through host DNS, and it must appear in the API server certificate's SANs."]}),"\n",(0,d.jsx)(p.A,{language:"bash",children:m.A`
  export KUBECONFIG=${b.M.kubernetesBaseFolderPath.value}/super-admin.conf
  API_HOST=api.${b.M.clusterName.value}.${b.M.kubernetesBaseDomain.value}
  API_PORT=${k.h.kubeAPIServer.portNumber}

  getent ahostsv4 "$API_HOST"
  kubectl --server="https://$API_HOST:$API_PORT" get --raw=/readyz
`}),"\n",(0,d.jsx)("h4",{children:"Creating cilium-values.yaml"}),"\n",(0,d.jsxs)(t.p,{children:["In Multi-Pool mode, the Cilium operator assigns ",(0,d.jsx)(t.code,{children:"/24"})," blocks to nodes for Pod IPs. With ",(0,d.jsx)(t.code,{children:"dnsPolicy: Default"}),", Cilium uses host DNS before CoreDNS is installed. ",(0,d.jsx)(t.a,{href:"https://docs.cilium.io/en/stable/network/concepts/ipam/multi-pool/",children:"Multi-Pool IPAM"})]}),"\n",(0,d.jsx)(p.A,{language:"bash",children:m.A`
  cat <<'EOF' > cilium-values.yaml
  kubeProxyReplacement: true
  dnsPolicy: Default
  ipam:
    mode: multi-pool
    operator:
      autoCreateCiliumPodIPPools:
        default:
          ipv4:
            cidrs:
              - 10.244.0.0/16
            maskSize: 24
        dns-test:
          ipv4:
            cidrs:
              - 10.245.0.0/16
            maskSize: 24
  routingMode: tunnel
  tunnelProtocol: vxlan
  enableIPv4Masquerade: true
  bpf:
    masquerade: true
  operator:
    replicas: 1
    dnsPolicy: Default
  envoy:
    enabled: false
  tls:
    secretsNamespace:
      name: in-cloud-cilium-secrets
  EOF
`}),"\n",(0,d.jsx)("h4",{children:"Creating the namespace"}),"\n",(0,d.jsx)(t.p,{children:"The Cilium agent needs access to the host network and kernel. The Pod Security label allows privileged workloads in this namespace."}),"\n",(0,d.jsx)(p.A,{language:"bash",children:m.A`
  kubectl apply -f - <<'EOF'
  apiVersion: v1
  kind: Namespace
  metadata:
    name: in-cloud-cilium
    labels:
      pod-security.kubernetes.io/enforce: privileged
  EOF
`}),"\n",(0,d.jsx)("h4",{children:"Installing the Helm chart"}),"\n",(0,d.jsx)(p.A,{language:"bash",children:m.A`
  helm upgrade --install cilium cilium \\
    --repo https://helm.cilium.io/ --version ${f.M.ciliumChart.value} \\
    --namespace in-cloud-cilium -f cilium-values.yaml \\
    --set-string k8sServiceHost="$API_HOST" \\
    --set-string k8sServicePort="$API_PORT"
`}),"\n",(0,d.jsxs)(t.p,{children:["The chart creates ",(0,d.jsx)(t.code,{children:"in-cloud-cilium-secrets"})," for TLS secrets."]}),"\n",(0,d.jsx)("h4",{children:"Verifying Cilium"}),"\n",(0,d.jsxs)(t.p,{children:["If the kubelet is waiting for its serving certificate, ",(0,d.jsx)(t.a,{href:"#kubelet-serving-csr",children:"verify and approve the request"})," before running ",(0,d.jsx)(t.code,{children:"kubectl exec"}),"."]}),"\n",(0,d.jsx)(p.A,{language:"bash",children:m.A`
  kubectl -n in-cloud-cilium rollout status deployment/cilium-operator --timeout=5m
  kubectl -n in-cloud-cilium rollout status daemonset/cilium --timeout=5m
  kubectl -n in-cloud-cilium exec daemonset/cilium -c cilium-agent -- cilium-dbg status
  kubectl get ciliumpodippools
  kubectl get ciliumnodes -o 'custom-columns=NODE:.metadata.name,POOL:.spec.ipam.pools.allocated[*].pool,POD-CIDRS:.spec.ipam.pools.allocated[*].cidrs[*]'
  kubectl get nodes
`}),"\n",(0,d.jsxs)(t.p,{children:["Check that ",(0,d.jsx)(t.code,{children:"KubeProxyReplacement"})," is enabled, both ",(0,d.jsx)(t.code,{children:"default"})," and ",(0,d.jsx)(t.code,{children:"dns-test"})," exist, and the nodes report ",(0,d.jsx)(t.code,{children:"Ready"})," with CIDRs from ",(0,d.jsx)(t.code,{children:"default"}),". The node running the test Pod gets a block from ",(0,d.jsx)(t.code,{children:"dns-test"})," when the Pod starts. ",(0,d.jsx)(t.a,{href:"https://docs.cilium.io/en/stable/network/kubernetes/kubeproxy-free/",children:"Kubernetes without kube-proxy"})]}),"\n",(0,d.jsxs)(t.p,{children:["If a Pod fails to start, check its events, the configuration in ",(0,d.jsx)(t.code,{children:"/etc/cni/net.d"}),", and the presence of the ",(0,d.jsx)(t.code,{children:"cilium-cni"})," and ",(0,d.jsx)(t.code,{children:"loopback"})," binaries in ",(0,d.jsx)(t.code,{children:"/opt/cni/bin"}),"."]})]})}function x(e={}){const{wrapper:t}={...(0,u.R)(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(g,{...e})}):g(e)}function j(e){const t={code:"code",p:"p",...(0,u.R)(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)("h4",{children:"Creating coredns-values.yaml"}),"\n",(0,d.jsxs)(t.p,{children:["After checking Cilium, create the CoreDNS configuration file. Match the ",(0,d.jsx)(t.code,{children:"kube-dns"})," Service IP (",(0,d.jsx)(t.code,{children:"29.64.0.10"}),") and the ",(0,d.jsx)(t.code,{children:"cluster.local"})," zone to the kubelet configuration. The toleration allows CoreDNS to run on a control-plane node, and ",(0,d.jsx)(t.code,{children:"dnsPolicy: Default"})," lets it forward external queries to the node resolver. In this guide, the kubelet uses ",(0,d.jsx)(t.code,{children:"/run/systemd/resolve/resolv.conf"}),"."]}),"\n",(0,d.jsx)(p.A,{language:"bash",children:m.A`
  cat <<'EOF' > coredns-values.yaml
  fullnameOverride: coredns
  replicaCount: 1
  priorityClassName: system-cluster-critical
  deployment:
    dnsPolicy: Default
  service:
    name: kube-dns
    clusterIP: 29.64.0.10
  rollingUpdate:
    maxUnavailable: 0
    maxSurge: 1
  tolerations:
    - key: node-role.kubernetes.io/control-plane
      operator: Exists
      effect: NoSchedule
  servers:
    - zones:
        - zone: .
          use_tcp: true
      port: 53
      plugins:
        - name: errors
        - name: health
          configBlock: lameduck 5s
        - name: ready
        - name: kubernetes
          parameters: cluster.local in-addr.arpa ip6.arpa
          configBlock: |-
            pods verified
            fallthrough in-addr.arpa ip6.arpa
            ttl 30
        - name: forward
          parameters: . /etc/resolv.conf
        - name: cache
          parameters: "30"
        - name: loop
        - name: reload
        - name: loadbalance
  EOF
`}),"\n",(0,d.jsx)("h4",{children:"Creating the namespace"}),"\n",(0,d.jsx)(p.A,{language:"bash",children:m.A`
  export KUBECONFIG=${b.M.kubernetesBaseFolderPath.value}/super-admin.conf
  kubectl apply -f - <<'EOF'
  apiVersion: v1
  kind: Namespace
  metadata:
    name: in-cloud-coredns
    labels:
      pod-security.kubernetes.io/enforce: restricted
  EOF
`}),"\n",(0,d.jsx)("h4",{children:"Installing the Helm chart"}),"\n",(0,d.jsx)(p.A,{language:"bash",children:m.A`
  helm upgrade --install coredns coredns \\
    --repo https://coredns.github.io/helm --version ${f.M.coreDnsChart.value} \\
    --namespace in-cloud-coredns -f coredns-values.yaml
`}),"\n",(0,d.jsx)("h4",{children:"Verifying CoreDNS"}),"\n",(0,d.jsx)(p.A,{language:"bash",children:m.A`
  kubectl -n in-cloud-coredns rollout status deployment/coredns --timeout=5m
  kubectl -n in-cloud-coredns get service kube-dns
  kubectl -n in-cloud-coredns get endpointslice -l kubernetes.io/service-name=kube-dns -o wide
`}),"\n",(0,d.jsxs)(t.p,{children:["Check that the ",(0,d.jsx)(t.code,{children:"kube-dns"})," Service uses ",(0,d.jsx)(t.code,{children:"29.64.0.10"})," and port ",(0,d.jsx)(t.code,{children:"53"})," over UDP and TCP, and that its EndpointSlice contains a ready CoreDNS Pod address."]})]})}function y(e={}){const{wrapper:t}={...(0,u.R)(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(j,{...e})}):j(e)}function v(e){const t={a:"a",code:"code",li:"li",p:"p",ul:"ul",...(0,u.R)(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)("h4",{children:"Creating a test Pod"}),"\n",(0,d.jsxs)(t.p,{children:["The test Pod uses ",(0,d.jsx)(t.code,{children:"ClusterFirst"})," DNS and gets an address from the ",(0,d.jsx)(t.code,{children:"dns-test"})," pool. Its toleration lets it run on a control-plane node."]}),"\n",(0,d.jsxs)(t.p,{children:["To test a specific worker after it joins, add ",(0,d.jsx)(t.code,{children:"kubernetes.io/hostname"})," to ",(0,d.jsx)(t.code,{children:"spec.nodeSelector"})," with the value of that worker's label."]}),"\n",(0,d.jsx)(p.A,{language:"bash",children:m.A`
  export KUBECONFIG=${b.M.kubernetesBaseFolderPath.value}/super-admin.conf
  kubectl apply -f - <<'EOF'
  apiVersion: v1
  kind: Pod
  metadata:
    name: dns-check
    namespace: default
    annotations:
      ipam.cilium.io/ip-pool: dns-test
      ipam.cilium.io/require-pool-match: "true"
  spec:
    dnsPolicy: ClusterFirst
    restartPolicy: Never
    securityContext:
      runAsNonRoot: true
      runAsUser: 65532
      seccompProfile:
        type: RuntimeDefault
    tolerations:
      - key: node-role.kubernetes.io/control-plane
        operator: Exists
        effect: NoSchedule
    containers:
      - name: dns
        image: ${b.M.baseDockerRegistry.value}/e2e-test-images/agnhost:2.39
        securityContext:
          allowPrivilegeEscalation: false
          capabilities:
            drop: [ALL]
  EOF
`}),"\n",(0,d.jsx)("h4",{children:"Checking DNS queries"}),"\n",(0,d.jsx)(p.A,{language:"bash",children:m.A`
  kubectl -n default wait --for=condition=Ready pod/dns-check --timeout=2m
  kubectl -n default get pod dns-check -o wide
  kubectl -n default exec dns-check -- cat /etc/resolv.conf
  kubectl -n default exec dns-check -- nslookup kubernetes.default.svc.cluster.local.
  kubectl -n default exec dns-check -- dig +tcp +short kubernetes.default.svc.cluster.local.
  kubectl -n default exec dns-check -- nslookup kube-dns.in-cloud-coredns.svc.cluster.local.
  kubectl -n default exec dns-check -- nslookup example.org.
`}),"\n",(0,d.jsxs)(t.ul,{children:["\n",(0,d.jsxs)(t.li,{children:["The test Pod IP is in ",(0,d.jsx)(t.code,{children:"10.245.0.0/16"}),", and the CoreDNS Pod IP is in ",(0,d.jsx)(t.code,{children:"10.244.0.0/16"}),"."]}),"\n",(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:"/etc/resolv.conf"})," contains ",(0,d.jsx)(t.code,{children:"nameserver 29.64.0.10"}),"."]}),"\n",(0,d.jsxs)(t.li,{children:["UDP and TCP queries for ",(0,d.jsx)(t.code,{children:"kubernetes.default.svc.cluster.local."})," return ",(0,d.jsx)(t.code,{children:"29.64.0.1"}),"."]}),"\n",(0,d.jsxs)(t.li,{children:["A query for ",(0,d.jsx)(t.code,{children:"kube-dns.in-cloud-coredns.svc.cluster.local."})," returns ",(0,d.jsx)(t.code,{children:"29.64.0.10"}),"."]}),"\n",(0,d.jsxs)(t.li,{children:["The ",(0,d.jsx)(t.code,{children:"example.org."})," query succeeds if the lab can reach its upstream DNS."]}),"\n"]}),"\n",(0,d.jsx)(t.p,{children:(0,d.jsx)(t.a,{href:"https://kubernetes.io/docs/tasks/administer-cluster/dns-debugging-resolution/",children:"Kubernetes DNS debugging"})}),"\n",(0,d.jsx)("h4",{children:"Deleting the test Pod"}),"\n",(0,d.jsx)(p.A,{language:"bash",children:m.A`
  kubectl -n default delete pod dns-check
`})]})}function A(e={}){const{wrapper:t}={...(0,u.R)(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(v,{...e})}):v(e)}function C(e){const t={blockquote:"blockquote",code:"code",p:"p",span:"span",summary:"summary",...(0,u.R)(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)(t.blockquote,{children:["\n",(0,d.jsxs)(t.p,{children:["On the first control-plane node of a new IPv4 lab, install Cilium for Pod networking and Service routing, then CoreDNS for cluster DNS. Run the commands in order in the same shell before joining workers. You need Helm 3, ",(0,d.jsx)(t.code,{children:"kubectl"}),", and access to ",(0,d.jsx)(t.code,{children:"super-admin.conf"}),". At this stage the lab runs without a CNI or ",(0,d.jsx)(t.code,{children:"kube-proxy"}),"."]}),"\n"]}),"\n",(0,d.jsx)(h.A,{id:"pod-networking-and-service-routing",className:"custom-gray-block",style:{scrollMarginTop:"calc(var(--ifm-navbar-height) + 0.5rem)"},summary:(0,d.jsx)(t.summary,{children:(0,d.jsxs)(t.span,{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:"0.25rem 1rem"},children:[(0,d.jsx)(t.span,{children:"Installing Cilium"}),(0,d.jsx)(t.span,{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),children:(0,d.jsx)(x,{})}),"\n",(0,d.jsx)(h.A,{id:"coredns",className:"custom-gray-block",style:{scrollMarginTop:"calc(var(--ifm-navbar-height) + 0.5rem)"},summary:(0,d.jsx)(t.summary,{children:(0,d.jsxs)(t.span,{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:"0.25rem 1rem"},children:[(0,d.jsx)(t.span,{children:"Installing CoreDNS"}),(0,d.jsx)(t.span,{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),children:(0,d.jsx)(y,{})}),"\n",(0,d.jsx)(h.A,{id:"verify-dns-from-a-pod",className:"custom-gray-block",style:{scrollMarginTop:"calc(var(--ifm-navbar-height) + 0.5rem)"},summary:(0,d.jsx)(t.summary,{children:(0,d.jsxs)(t.span,{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:"0.25rem 1rem"},children:[(0,d.jsx)(t.span,{children:"Verifying DNS from a Pod"}),(0,d.jsx)(t.span,{className:"obligatory-note-green",children:"\u25cf Not required"})]})}),children:(0,d.jsx)(A,{})})]})}function P(e={}){const{wrapper:t}={...(0,u.R)(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(C,{...e})}):C(e)}var $=n(56646),N=n(46835),S=n(58179),E=n(39365),w=n(69770),T=n(53860),M=n(39402),R=n(59373),I=n(17861),O=n(55215),_=n(49887),D=n(95512),F=n(92100),B=n(95175),L=n(40180),U=n(87450),K=n(14537),q=n(73641),H=n(75418),G=n(26026),W=n(32189),J=n(61008)},72233(e,t,n){n.d(t,{C:()=>a});n(96540);var s=n(21312);const r="container_vd7F",o="image_l8wB";var i=n(22365),c=n(74848);const a=()=>(0,c.jsx)("div",{className:r,children:(0,c.jsx)("img",{src:`${(0,i.I)()}img/commics/monkey-user/aaa-bug.png`,alt:(0,s.T)({id:"aaaBug.alt",message:"\u0414\u0438\u0430\u0433\u0440\u0430\u043c\u043c\u0430 \u0443\u0441\u0442\u0430\u043d\u043e\u0432\u043a\u0438 \u043a\u043e\u043c\u043f\u043e\u043d\u0435\u043d\u0442\u043e\u0432 Kubernetes"}),className:o})})},94949(e,t,n){n.d(t,{N:()=>a,y:()=>c});n(96540);var s=n(57390),r=n(27653),o=n(21312),i=n(74848);const c=({command:e,output:t})=>(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(s.A,{language:"bash",children:e}),(0,i.jsx)(r.A,{type:"note",title:(0,o.T)({id:"common.commandOutput",message:"\u0412\u044b\u0432\u043e\u0434 \u043a\u043e\u043c\u0430\u043d\u0434\u044b"}),children:(0,i.jsx)(s.A,{language:"bash",children:t})})]}),a=({binaryName:e,version:t,installSteps:n,successMessage:c,grepCommand:a,lsOutput:l})=>{const d=[`***** [INFO] Checking current ${e} version...`,`***** [INFO] Current: none, Target: ${t}`,"***** [INFO] Download URL: https://*******",`***** [INFO] Updating ${e} to version ${t}...`,"***** [INFO] Working directory: /tmp/tmp.*****",`***** [INFO] Downloading ${e}...`,"***** [INFO] Downloading checksum file...","***** [INFO] Verifying checksum...",...n.map(e=>`***** [INFO] ${e}`),`***** [INFO] ${c} ${t}.`].join("\n");return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(s.A,{language:"bash",children:`journalctl -t ${e}-installer`}),(0,i.jsx)(r.A,{type:"note",title:(0,o.T)({id:"common.commandOutput",message:"\u0412\u044b\u0432\u043e\u0434 \u043a\u043e\u043c\u0430\u043d\u0434\u044b"}),children:(0,i.jsx)(s.A,{language:"text",children:d})}),(0,i.jsx)(s.A,{language:"bash",children:`ls -la /usr/local/bin/ | grep ${a}`}),(0,i.jsx)(r.A,{type:"note",title:(0,o.T)({id:"common.commandOutput",message:"\u0412\u044b\u0432\u043e\u0434 \u043a\u043e\u043c\u0430\u043d\u0434\u044b"}),children:(0,i.jsx)(s.A,{language:"bash",children:l})})]})}},21186(e,t,n){n.d(t,{A:()=>u});n(96540);var s=n(57390),r=n(27653),o=n(69623),i=n(28774),c=n(21312),a=n(84146),l=n(44349),d=n(74848);const u=({method:e,certPath:t,certDisplayName:n,caDisplayName:u})=>{const h="openssl"===e,p=h?`${l.M.kubernetesBaseFolderPath.value}/openssl/cert-report.sh ${t}`:"kubeadm certs check-expiration",m=h?(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(c.A,{id:"cert.dependsOnSections",children:"\u0414\u0430\u043d\u043d\u044b\u0439 \u0440\u0430\u0437\u0434\u0435\u043b \u0437\u0430\u0432\u0438\u0441\u0438\u0442 \u043e\u0442 \u0441\u043b\u0435\u0434\u0443\u044e\u0449\u0438\u0445 \u0440\u0430\u0437\u0434\u0435\u043b\u043e\u0432:"}),(0,d.jsx)("ul",{children:(0,d.jsx)("li",{children:(0,d.jsx)(i.A,{to:"/tech-docs/kubernetes/certificates/examination/all-examination",children:"SSL Certificate Check"})})})]}):(0,d.jsx)(c.A,{id:"cert.kubeadmLimitation",children:"\u0414\u0430\u043d\u043d\u0430\u044f \u043a\u043e\u043c\u0430\u043d\u0434\u0430 \u043d\u0435 \u0441\u043f\u043e\u0441\u043e\u0431\u043d\u0430 \u043e\u0442\u043e\u0431\u0440\u0430\u0436\u0430\u0442\u044c \u0441\u0442\u0430\u0442\u0443\u0441 \u043a\u043e\u043d\u043a\u0440\u0435\u0442\u043d\u043e\u0433\u043e \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442\u0430, \u0442\u043e\u043b\u044c\u043a\u043e \u0441\u043f\u0438\u0441\u043e\u043a \u0434\u043e\u0441\u0442\u0443\u043f\u043d\u044b\u0445."}),b=a.A`
    CERTIFICATE                EXPIRES                  RESIDUAL TIME   CERTIFICATE AUTHORITY   EXTERNALLY MANAGED
    ${n.padEnd(27)}Oct 22, 2025 22:06 UTC   364d            ${(u??"").padEnd(24)}no
  `;return(0,d.jsxs)(o.A,{className:"custom-blue-block",summary:(0,d.jsx)("summary",{children:(0,c.T)({id:"cert.checkReadiness",message:"\u041f\u0440\u043e\u0432\u0435\u0440\u043a\u0430 \u0433\u043e\u0442\u043e\u0432\u043d\u043e\u0441\u0442\u0438 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442\u0430"})}),children:[(0,d.jsx)(r.A,{type:"warning",title:(0,c.T)({id:"common.attention",message:"\u041e\u0431\u0440\u0430\u0442\u0438\u0442\u0435 \u0432\u043d\u0438\u043c\u0430\u043d\u0438\u0435"}),children:m}),(0,d.jsx)(s.A,{language:"bash",children:p}),(0,d.jsx)(r.A,{type:"note",title:(0,c.T)({id:"common.commandOutput",message:"\u0412\u044b\u0432\u043e\u0434 \u043a\u043e\u043c\u0430\u043d\u0434\u044b"}),children:(0,d.jsx)(s.A,{language:"bash",children:b})})]})}},99780(e,t,n){n.d(t,{l:()=>i});var s=n(96540),r=n(60197),o=n(74848);const i=({delegate:e,options:t,children:n})=>{const i=(0,s.useRef)(null);return(0,s.useEffect)(()=>{const n=i.current,s=e||"[data-fancybox]",o=t||{};return r.lX.bind(n,s,o),()=>{r.lX.unbind(n),r.lX.close()}}),(0,o.jsx)("div",{ref:i,children:n})}},50400(e,t,n){n.d(t,{Y:()=>o});n(96540);var s=n(99780),r=n(74848);const o=({src:e,alt:t=""})=>(0,r.jsx)(s.l,{options:{Carousel:{infinite:!1}},children:(0,r.jsx)("a",{"data-fancybox":"gallery",href:e,children:(0,r.jsx)("img",{src:e,alt:t})})})},69608(e,t,n){n.d(t,{V:()=>o});n(96540);var s=n(9792),r=n(74848);function o(e,t){return[{name:"controller-manager-server",label:"Controller server",content:e},{name:"scheduler-server",label:"Scheduler server",content:t}].map(({name:e,label:t,content:n})=>(0,r.jsx)(s.A,{value:e,label:t,children:(0,r.jsxs)("details",{open:!0,className:"custom-gray-block",children:[(0,r.jsx)("summary",{children:(0,r.jsx)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:(0,r.jsx)("p",{style:{marginBottom:0},children:t})})}),n]})},e))}},46568(e,t,n){n(96540);var s=n(69623),r=n(9792),o=n(59804),i=n(74848);n.d(t,["Z",0,({locale:e,apiServer:t,controllerManager:n,scheduler:c})=>{const a=[{name:"Kube-API",manifest:t},{name:"Kube Controller Manager",manifest:n},{name:"Kube Scheduler",manifest:c}];return(0,i.jsx)(o.A,{groupId:"component",children:a.map(({name:t,manifest:n})=>(0,i.jsx)(r.A,{value:t,children:(0,i.jsx)(s.A,{open:!0,className:"custom-gray-block",summary:(0,i.jsx)("summary",{children:(0,i.jsxs)("span",{className:"static-pod-summary",children:[(0,i.jsx)("span",{children:"ru"===e?`\u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0430 ${t}`:`${t} setup`}),(0,i.jsx)("span",{className:"obligatory-note-orange",children:"ru"===e?"\u25cf \u041e\u0431\u044f\u0437\u0430\u0442\u0435\u043b\u0435\u043d \u043a \u043f\u0440\u0438\u043c\u0435\u043d\u0435\u043d\u0438\u044e":"\u25cf Required"})]})}),children:n})},t))})}])},65742(e,t,n){var s=n(44349);const r={etcdCA:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/pki/etcd/ca.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/pki/etcd/ca.crt`,csrPath:"",crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/etcd-ca.conf`,keySize:"2048",cname:"etcd-ca"},kubernetesCA:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/pki/ca.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/pki/ca.crt`,csrPath:"",crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/ca.conf`,keySize:"2048",cname:"kubernetes"},frontProxyCA:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/pki/front-proxy-ca.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/pki/front-proxy-ca.crt`,csrPath:"",crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/front-proxy-ca.conf`,keySize:"2048",cname:"front-proxy-ca"},kubernetesControllerManagerClient:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/kubeconfig/controller-manager-client-key.pem`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/kubeconfig/controller-manager-client.pem`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/controller-manager-client.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/controller-manager-client.conf`,keySize:"2048",cname:"system:kube-controller-manager"},kubernetesControllerManagerServer:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/pki/controller-manager-server.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/pki/controller-manager-server.crt`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/controller-manager-server.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/controller-manager-server.conf`,keySize:"2048",cname:"system:kube-controller-manager-server"},etcdClient:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/pki/etcd/healthcheck-client.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/pki/etcd/healthcheck-client.crt`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/etcd-client.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/healthcheck-client.conf`,keySize:"2048",cname:"kube-etcd-healthcheck-client"},etcdServer:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/pki/etcd/server.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/pki/etcd/server.crt`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/etcd-server.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/etcd-server.conf`,keySize:"2048",cname:""},etcdPeer:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/pki/etcd/peer.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/pki/etcd/peer.crt`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/etcd-peer.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/etcd-peer.conf`,keySize:"2048",cname:""},kubernetesKubeletClient:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/pki/apiserver-kubelet-client.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/pki/apiserver-kubelet-client.crt`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/apiserver-kubelet-client.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/apiserver-kubelet-client.conf`,keySize:"2048",cname:"kube-apiserver-kubelet-client"},kubernetesFrontProxyClient:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/pki/front-proxy-client.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/pki/front-proxy-client.crt`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/front-proxy-client.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/front-proxy-client.conf`,keySize:"2048",cname:"front-proxy-client"},kubernetesRbacProxyServer:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/pki/rbac-proxy-server.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/pki/rbac-proxy-server.crt`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/rbac-proxy-server.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/rbac-proxy-server.conf`,keySize:"2048",cname:"system:kube-rbac-proxy"},kubernetesRbacProxyClient:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/pki/rbac-proxy-client.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/pki/rbac-proxy-client.crt`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/rbac-proxy-client.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/rbac-proxy-client.conf`,keySize:"2048",cname:"system:kube-rbac-proxy"},kubernetesEtcdClient:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/pki/apiserver-etcd-client.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/pki/apiserver-etcd-client.crt`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/apiserver-etcd-client.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/apiserver-etcd-client.conf`,keySize:"2048",cname:"kube-apiserver-etcd-client"},kubernetesServer:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/pki/apiserver.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/pki/apiserver.crt`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/apiserver.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/apiserver.conf`,keySize:"2048",cname:"kube-apiserver"},kubernetesSuperAdminClient:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/kubeconfig/super-admin.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/kubeconfig/super-admin.crt`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/super-admin.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/super-admin.conf`,keySize:"2048",cname:"kubernetes-super-admin"},kubernetesAdminClient:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/kubeconfig/admin.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/kubeconfig/admin.crt`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/admin.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/admin.conf`,keySize:"2048",cname:"kubernetes-admin"},kubernetesSA:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/pki/sa.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/pki/sa.pub`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubeletClient:{keyPath:`${s.M.kuberneteKubeletFolderPath.value}/pki/kubelet-client-key.pem`,crtPath:`${s.M.kuberneteKubeletFolderPath.value}/pki/kubelet-client.pem`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/kubelet-client.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/kubelet-client.conf`,keySize:"2048",cname:""},kubeletServer:{keyPath:`${s.M.kuberneteKubeletFolderPath.value}/pki/kubelet-server-key.pem`,crtPath:`${s.M.kuberneteKubeletFolderPath.value}/pki/kubelet-server.pem`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/kubelet-server.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/kubelet-server.conf`,keySize:"2048",cname:""},kubeletCurrentClient:{keyPath:"",crtPath:`${s.M.kuberneteKubeletFolderPath.value}/pki/kubelet-client-current.pem`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubeletNowClient:{keyPath:"",crtPath:`${s.M.kuberneteKubeletFolderPath.value}/pki/kubelet-client-$(date '+%Y-%m-%d-%H-%M-%S').pem`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubeletCurrentServer:{keyPath:"",crtPath:`${s.M.kuberneteKubeletFolderPath.value}/pki/kubelet-server-current.pem`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubeletNowServer:{keyPath:"",crtPath:`${s.M.kuberneteKubeletFolderPath.value}/pki/kubelet-server-$(date '+%Y-%m-%d-%H-%M-%S').pem`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubernetesSchedulerClient:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/kubeconfig/scheduler-client-key.pem`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/kubeconfig/scheduler-client.pem`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/scheduler-client.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/scheduler-client.conf`,keySize:"2048",cname:"system:kube-scheduler"},kubernetesSchedulerServer:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/pki/scheduler-server.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/pki/scheduler-server.crt`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/scheduler-server.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/scheduler-server.conf`,keySize:"2048",cname:"system:kube-scheduler-server"}};n.d(t,["$",0,r])},68741(e,t,n){n.d(t,["M",0,{kubernetes:{value:"v1.36.7"},etcd:{value:"3.6.8-0"},etcdctl:{value:"v3.6.8"},runc:{value:"v1.6.0"},containerd:{value:"2.3.8"},crictl:{value:"v1.36.0"},ciliumChart:{value:"1.20.5"},coreDnsChart:{value:"1.50.8"},coreDns:{value:"1.15.0"}}])},58700(e,t,n){const s=n(84146).A`
  MACHINE_ARCH="$(uname -m)"
  case "$MACHINE_ARCH" in
    x86_64|amd64) DOWNLOAD_ARCH=amd64 ;;
    aarch64|arm64) DOWNLOAD_ARCH=arm64 ;;
    *)
      echo "Unsupported CPU architecture: $MACHINE_ARCH" >&2
      exit 1
      ;;
  esac
`;n.d(t,["P",0,s,"m",0,{kubelet:{path:"/usr/local/bin/kubelet",templateUrlBin:"${COMPONENT_VERSION}/bin/linux/${DOWNLOAD_ARCH}/kubelet",templateUrlBinCheckSum:"${COMPONENT_VERSION}/bin/linux/${DOWNLOAD_ARCH}/kubelet.sha256",baseUrl:"https://dl.k8s.io"},kubectl:{path:"/usr/local/bin/kubectl",templateUrlBin:"${COMPONENT_VERSION}/bin/linux/${DOWNLOAD_ARCH}/kubectl",templateUrlBinCheckSum:"${COMPONENT_VERSION}/bin/linux/${DOWNLOAD_ARCH}/kubectl.sha256",baseUrl:"https://dl.k8s.io"},kubeadm:{path:"/usr/local/bin/kubeadm",templateUrlBin:"${COMPONENT_VERSION}/bin/linux/${DOWNLOAD_ARCH}/kubeadm",templateUrlBinCheckSum:"${COMPONENT_VERSION}/bin/linux/${DOWNLOAD_ARCH}/kubeadm.sha256",baseUrl:"https://dl.k8s.io"},runc:{path:"/usr/local/bin/runc",templateUrlBin:"${COMPONENT_VERSION}/runc.${DOWNLOAD_ARCH}",templateUrlBinCheckSum:"${COMPONENT_VERSION}/runc.sha256sum",baseUrl:"https://github.com/opencontainers/runc/releases/download"},containerd:{path:"/usr/local/bin/",templateUrlBin:"v${COMPONENT_VERSION}/containerd-${COMPONENT_VERSION}-linux-${DOWNLOAD_ARCH}.tar.gz",templateUrlBinCheckSum:"v${COMPONENT_VERSION}/containerd-${COMPONENT_VERSION}-linux-${DOWNLOAD_ARCH}.tar.gz.sha256sum",baseUrl:"https://github.com/containerd/containerd/releases/download"},crictl:{path:"/usr/local/bin/crictl",templateUrlBin:"${COMPONENT_VERSION}/crictl-${COMPONENT_VERSION}-linux-${DOWNLOAD_ARCH}.tar.gz",templateUrlBinCheckSum:"${COMPONENT_VERSION}/crictl-${COMPONENT_VERSION}-linux-${DOWNLOAD_ARCH}.tar.gz.sha256",baseUrl:"https://github.com/kubernetes-sigs/cri-tools/releases/download"},etcdctl:{path:"/usr/local/bin/",templateUrlBin:"${COMPONENT_VERSION}/etcd-${COMPONENT_VERSION}-linux-${DOWNLOAD_ARCH}.tar.gz",templateUrlBinCheckSum:"${COMPONENT_VERSION}/SHA256SUMS",baseUrl:"https://github.com/etcd-io/etcd/releases/download"}}])},95538(e,t,n){var s=n(65742),r=n(285);const o={name:{value:"${FULL_HOST_NAME}"},initialCluster:{value:"${ETCD_INITIAL_CLUSTER}"},initialAdvertisePeerUrls:{value:`https://\${MACHINE_LOCAL_ADDRESS}:${r.h.etcdPeer.portNumber}`},initialClusterToken:{value:"etcd"},initialClusterState:{value:"new"},peerCertFile:{value:`${s.$.etcdPeer.crtPath}`},peerKeyFile:{value:`${s.$.etcdPeer.keyPath}`},peerTrustedCAFile:{value:`${s.$.etcdCA.crtPath}`},peerClientCertAuth:{value:"true"},certFile:{value:`${s.$.etcdServer.crtPath}`},keyFile:{value:`${s.$.etcdServer.keyPath}`},trustedCAFile:{value:`${s.$.etcdCA.crtPath}`},listenClientUrls:{value:`https://0.0.0.0:${r.h.etcdServer.portNumber}`},listenPeerUrls:{value:`https://0.0.0.0:${r.h.etcdPeer.portNumber}`},listenMetricsUrls:{value:`http://127.0.0.1:${r.h.etcdMetricServer.portNumber}`},dataDir:{value:"/var/lib/etcd"},quotaBackendBytes:{value:"10737418240"},clientCertAuth:{value:"true"},heartbeatInterval:{value:"250"},electionTimeout:{value:"1500"},maxWals:{value:"10"},autoCompactionRetention:{value:"8"},metrics:{value:"extensive"},logger:{value:"zap"},advertiseClientUrls:{value:`https://\${MACHINE_LOCAL_ADDRESS}:${r.h.etcdServer.portNumber}`},workDir:{value:"/tmp/etcd"},dbPath:{value:"/var/lib/etcd/member/snap/db"},snapshotCount:{value:"10000"}};n.d(t,["D",0,o])},99699(e,t,n){n.d(t,{DM:()=>a,He:()=>l,Hy:()=>z,O7:()=>W,QJ:()=>G,kr:()=>w,l6:()=>H});var s=n(84146),r=n(79902),o=n(68741),i=n(44349),c=n(285);const a="10.244.0.0/16",l="quay.io/brancz/kube-rbac-proxy:v0.23.1",d=`${i.M.kubernetesBaseFolderPath.value}/patches`,u=i.M.kubernetesBaseFolderPath.value,h=`${u}/pki`,p=`${h}/etcd`,m=i.M.kubernetesServiceCIDR.value,b=c.h.kubeAPIServer.portNumber,f=c.h.etcdServer.portNumber,k=c.h.etcdPeer.portNumber,g=c.h.etcdMetricServer.portNumber,x="127.0.0.1",j=`http://${x}:${g}`,y=c.h.kubeControllerManager.portNumber,v=c.h.kubeScheduler.portNumber,A=`${u}/controller-manager.conf`,C=`${u}/scheduler.conf`,P=`${u}/admission`,$="/var/lib/etcd";function N(e,t,n,s){return{name:e,hostPath:t,mountPath:t,pathType:n,readOnly:s}}const S={"kube-apiserver":[N("k8s-audit-policy",i.M.kubernetesAPIAuditPolicyPath.value,"File",!0),N("k8s-audit","/var/log/kubernetes/audit/","DirectoryOrCreate"),N("k8s-admission",P,"Directory",!0)],"kube-controller-manager":[N("k8s-controller-manager-crt",`${h}/controller-manager-server.crt`,"File",!0),N("k8s-controller-manager-key",`${h}/controller-manager-server.key`,"File",!0)],"kube-scheduler":[N("k8s-scheduler-crt",`${h}/scheduler-server.crt`,"File",!0),N("k8s-scheduler-key",`${h}/scheduler-server.key`,"File",!0)]},E={imageRepository:i.M.baseDockerRegistry.value,imageTag:o.M.etcd.value,dataDir:$,serverCertSANs:["127.0.0.1"],peerCertSANs:["127.0.0.1"]};function w(e,{podSubnet:t=a}={}){return{"kube-apiserver":{"admission-control-config-file":`${P}/admission-config.yaml`,"anonymous-auth":"true","api-audiences":"konnectivity-server","audit-log-batch-buffer-size":"10000","audit-log-batch-max-size":"50","audit-log-batch-max-wait":"5s","audit-log-maxage":"1","audit-log-maxbackup":"10","audit-log-maxsize":"1000","audit-log-mode":"batch","audit-log-path":i.M.kubernetesAPIAuditLogPath.value,"audit-policy-file":i.M.kubernetesAPIAuditPolicyPath.value,"authorization-mode":"Node,RBAC","client-ca-file":`${h}/ca.crt`,"enable-admission-plugins":["NamespaceLifecycle","LimitRanger","ServiceAccount","DefaultStorageClass","DefaultTolerationSeconds","MutatingAdmissionWebhook","ValidatingAdmissionWebhook","ResourceQuota","NodeRestriction","PodSecurity","StorageObjectInUseProtection","PersistentVolumeClaimResize","RuntimeClass"].join(","),"enable-aggregator-routing":"true","enable-bootstrap-token-auth":"true","etcd-cafile":`${p}/ca.crt`,"etcd-certfile":`${h}/apiserver-etcd-client.crt`,"etcd-keyfile":`${h}/apiserver-etcd-client.key`,"etcd-servers":`https://127.0.0.1:${f}`,"kubelet-client-certificate":`${h}/apiserver-kubelet-client.crt`,"kubelet-client-key":`${h}/apiserver-kubelet-client.key`,"logging-format":"json",profiling:"false","proxy-client-cert-file":`${h}/front-proxy-client.crt`,"proxy-client-key-file":`${h}/front-proxy-client.key`,"requestheader-allowed-names":"front-proxy-client","requestheader-client-ca-file":`${h}/front-proxy-ca.crt`,"requestheader-extra-headers-prefix":"X-Remote-Extra-","requestheader-group-headers":"X-Remote-Group","requestheader-username-headers":"X-Remote-User","service-account-issuer":`https://kubernetes.default.svc.${i.M.kubernetesClusterDomain.value}`,"service-account-key-file":`${h}/sa.pub`,"service-account-signing-key-file":`${h}/sa.key`,"service-cluster-ip-range":m,"tls-cert-file":`${h}/apiserver.crt`,"tls-private-key-file":`${h}/apiserver.key`,v:"2","watch-cache":"false"},"kube-controller-manager":{"authentication-kubeconfig":A,"authorization-always-allow-paths":"/healthz,/readyz,/livez,/metrics","authorization-kubeconfig":A,"bind-address":"127.0.0.1","client-ca-file":`${h}/ca.crt`,"cloud-provider":"external","cluster-cidr":t,"cluster-name":e,"cluster-signing-cert-file":`${h}/ca.crt`,"cluster-signing-duration":"720h0m0s","cluster-signing-key-file":`${h}/ca.key`,"concurrent-replicaset-syncs":"20",controllers:"*,bootstrapsigner,tokencleaner",kubeconfig:A,"logging-format":"json","node-monitor-grace-period":"40s","node-monitor-period":"5s","node-startup-grace-period":"1m0s",profiling:"false","requestheader-client-ca-file":`${h}/front-proxy-ca.crt`,"root-ca-file":`${h}/ca.crt`,"service-account-private-key-file":`${h}/sa.key`,"service-cluster-ip-range":m,"terminated-pod-gc-threshold":"50","tls-cert-file":`${h}/controller-manager-server.crt`,"tls-private-key-file":`${h}/controller-manager-server.key`,"use-service-account-credentials":"true",v:"2"},"kube-scheduler":{"bind-address":"127.0.0.1","leader-elect":"true","logging-format":"json","tls-cert-file":`${h}/scheduler-server.crt`,"tls-private-key-file":`${h}/scheduler-server.key`},etcd:{"auto-compaction-retention":"8","cert-file":`${p}/server.crt`,"client-cert-auth":"true","data-dir":$,"election-timeout":"1500","heartbeat-interval":"250","key-file":`${p}/server.key`,"listen-metrics-urls":j,logger:"zap","max-wals":"10",metrics:"extensive","peer-cert-file":`${p}/peer.crt`,"peer-client-cert-auth":"true","peer-key-file":`${p}/peer.key`,"peer-trusted-ca-file":`${p}/ca.crt`,"quota-backend-bytes":"10737418240","snapshot-count":"10000","trusted-ca-file":`${p}/ca.crt`}}}function T({hostPath:e,name:t,pathType:n}){return{hostPath:{path:e,type:n},name:t}}function M({mountPath:e,name:t,readOnly:n}){return{mountPath:e,name:t,readOnly:n}}function R(e,t=!1){return{runAsNonRoot:!0,runAsUser:e,runAsGroup:e,allowPrivilegeEscalation:!1,readOnlyRootFilesystem:!0,capabilities:{drop:["ALL"],...t&&{add:["NET_BIND_SERVICE"]}}}}const I={"kube-apiserver":{uid:65011,port:b,requests:{cpu:"250m"}},"kube-controller-manager":{uid:65012,port:y,requests:{cpu:"200m"}},"kube-scheduler":{uid:65013,port:v,requests:{cpu:"100m"}},etcd:{uid:65010,port:g,requests:{cpu:"100m",memory:"100Mi"}}},O=[N("rbac-proxy-server-crt",`${h}/rbac-proxy-server.crt`,"File",!0),N("rbac-proxy-server-key",`${h}/rbac-proxy-server.key`,"File",!0),N("rbac-proxy-client-crt",`${h}/rbac-proxy-client.crt`,"File",!0),N("rbac-proxy-client-key",`${h}/rbac-proxy-client.key`,"File",!0),N("rbac-proxy-kubeconfig",`${u}/rbac-proxy.conf`,"File",!0)],_=N("kube-ca",`${h}/ca.crt`,"File",!0),D=N("etcd-certs",p,"DirectoryOrCreate",!0),F=N("etcd-data",$,"DirectoryOrCreate"),B=[N("ca-certs","/etc/ssl/certs","DirectoryOrCreate",!0),N("etc-ca-certificates","/etc/ca-certificates","DirectoryOrCreate",!0),N("usr-local-share-ca-certificates","/usr/local/share/ca-certificates","DirectoryOrCreate",!0),N("usr-share-ca-certificates","/usr/share/ca-certificates","DirectoryOrCreate",!0)],L={"kube-apiserver":{dnsPolicy:"ClusterFirstWithHostNet",supplementalGroups:[65020]},"kube-controller-manager":{supplementalGroups:[65020]},"kube-scheduler":{},etcd:{}};function U(e){return{appArmorProfile:{type:"RuntimeDefault"},..."supplementalGroups"in L[e]&&{supplementalGroups:[65020]}}}function K(e){const t={"kube-controller-manager":11044,"kube-scheduler":11045,etcd:11047}[e],n=I[e].port,s="etcd"===e;return{name:"rbac-proxy",image:l,securityContext:R(65532),args:[`--secure-listen-address=0.0.0.0:${t}`,"--upstream="+(s?`${j}/`:`https://${x}:${n}`),...s?["--allow-paths=/metrics"]:[],`--tls-cert-file=${h}/rbac-proxy-server.crt`,`--tls-private-key-file=${h}/rbac-proxy-server.key`,...s?[]:[`--upstream-ca-file=${h}/ca.crt`,`--upstream-client-cert-file=${h}/rbac-proxy-client.crt`,`--upstream-client-key-file=${h}/rbac-proxy-client.key`],`--kubeconfig=${u}/rbac-proxy.conf`,...s?[]:["--auth-header-fields-enabled"],"--v=2"],ports:[{name:"https-metrics",containerPort:t,protocol:"TCP"}],volumeMounts:[...O,_].map(M)}}const q=e=>(0,r.As)(e,{lineWidth:0}).trimEnd();function H(e){return Object.entries(e).map(([e,t])=>({name:e,value:t}))}function G(e){return q(H(e))}function W(e){return s.A`
    install -d -m 0755 ${d}
    cat <<'EOF' > ${d}/${e}0+strategic.yaml
    ${function(e){const t={name:e,securityContext:R(I[e].uid,"kube-apiserver"===e)},n={apiVersion:"v1",kind:"Pod"},s=U(e);return q("kube-apiserver"===e?{...n,spec:{dnsPolicy:L[e].dnsPolicy,securityContext:s,containers:[t]}}:{...n,spec:{securityContext:s,containers:[{...t,..."etcd"===e&&{volumeMounts:[M(D)]},..."kube-controller-manager"===e&&{volumeMounts:[{mountPath:"/usr/libexec/kubernetes/kubelet-plugins/volume/exec",$patch:"delete"}]}},K(e)],volumes:[..."kube-controller-manager"===e?[{name:"flexvolume-dir",$patch:"delete"}]:[],...[_,...O].map(T)]}})}(e)}
    EOF
  `}function J(e,t,n,s){return{httpGet:{host:e,path:t,port:"probe-port",scheme:n},failureThreshold:s,timeoutSeconds:15,...3===s?{periodSeconds:1}:{initialDelaySeconds:10,periodSeconds:10}}}function z(e,t={}){const n=t.address??"${MACHINE_LOCAL_ADDRESS}",s=t.nodeName??"${FULL_HOST_NAME}",r=t.clusterName??i.M.clusterName.value,c="etcd"===e,a="kube-apiserver"===e,l="kube-controller-manager"===e,d=I[e],u=w(r,t)[e],p=function(e,t){const{address:n,nodeName:s,initialEtcdCluster:r=`${s}=https://${n}:${k}`,joinEtcd:o}=t;switch(e){case"kube-apiserver":return{"advertise-address":n,"allow-privileged":"true","kubelet-preferred-address-types":"InternalIP,ExternalIP,Hostname","secure-port":b};case"kube-controller-manager":return{"allocate-node-cidrs":"true","leader-elect":"true"};case"kube-scheduler":return{"authentication-kubeconfig":C,"authorization-kubeconfig":C,kubeconfig:C};case"etcd":return{"advertise-client-urls":`https://${n}:${f}`,"feature-gates":"InitialCorruptCheck=true","initial-advertise-peer-urls":`https://${n}:${k}`,"initial-cluster":r,...o&&{"initial-cluster-state":"existing"},"listen-client-urls":`https://127.0.0.1:${f},https://${n}:${f}`,"listen-peer-urls":`https://${n}:${k}`,name:s,"watch-progress-notify-interval":"5s"}}}(e,{...t,address:n,nodeName:s}),m=[e,...Object.entries({...p,...u}).map(([e,t])=>`--${e}=${t}`)],g=a?n:x,j=c?"HTTP":"HTTPS",y=l?"/healthz":"/livez",v=function(e){switch(e){case"etcd":return[D,F];case"kube-scheduler":return[...S[e],N("kubeconfig",C,"FileOrCreate",!0)];case"kube-apiserver":case"kube-controller-manager":return[...B,N("k8s-certs",h,"DirectoryOrCreate",!0),...S[e],..."kube-controller-manager"===e?[N("kubeconfig",A,"FileOrCreate",!0)]:[]].sort((e,t)=>e.name.localeCompare(t.name,"en"))}}(e),P=(c?[F,D]:v).map(M);return q({apiVersion:"v1",kind:"Pod",metadata:{annotations:a?{"kubeadm.kubernetes.io/kube-apiserver.advertise-address.endpoint":`${n}:${b}`}:c?{"kubeadm.kubernetes.io/etcd.advertise-client-urls":`https://${n}:${f}`}:void 0,labels:{component:e,tier:"control-plane"},name:e,namespace:"kube-system"},spec:{containers:[{command:m,image:`${i.M.baseDockerRegistry.value}/${e}:${c?E.imageTag:o.M.kubernetes.value}`,imagePullPolicy:"IfNotPresent",name:e,ports:[{name:"probe-port",containerPort:Number(d.port),protocol:"TCP"}],livenessProbe:J(g,y,j,8),readinessProbe:l?void 0:J(g,"/readyz",j,3),startupProbe:J(g,c?"/readyz":y,j,24),resources:{requests:d.requests},securityContext:R(d.uid,a),volumeMounts:P},...a?[]:[{...K(e),resources:{}}]],dnsPolicy:a?L["kube-apiserver"].dnsPolicy:void 0,hostNetwork:!0,priority:2000001e3,priorityClassName:"system-node-critical",securityContext:{...U(e),seccompProfile:{type:"RuntimeDefault"}},volumes:(a?v:[_,...O,...v]).map(T)},status:{}})}n.d(t,["sn",0,S,"w7",0,E])},10993(e,t,n){var s=n(84146),r=n(65742),o=n(44349),i=n(285);const c=s.A`
  apiVersion: rbac.authorization.k8s.io/v1
  kind: ClusterRoleBinding
  metadata:
    name: kube-rbac-proxy-auth-delegator
  roleRef:
    apiGroup: rbac.authorization.k8s.io
    kind: ClusterRole
    name: system:auth-delegator
  subjects:
    - apiGroup: rbac.authorization.k8s.io
      kind: User
      name: system:kube-rbac-proxy
  ---
  apiVersion: rbac.authorization.k8s.io/v1
  kind: ClusterRole
  metadata:
    name: kube-rbac-proxy-metrics
  rules:
    - nonResourceURLs: [/metrics]
      verbs: [get]
  ---
  apiVersion: rbac.authorization.k8s.io/v1
  kind: ClusterRoleBinding
  metadata:
    name: kube-rbac-proxy-metrics
  roleRef:
    apiGroup: rbac.authorization.k8s.io
    kind: ClusterRole
    name: kube-rbac-proxy-metrics
  subjects:
    - apiGroup: rbac.authorization.k8s.io
      kind: User
      name: system:kube-rbac-proxy
`,a=`${o.M.kubernetesBaseFolderPath.value}/rbac-proxy.conf`,l=r.$.kubernetesRbacProxyClient,d=s.A`
  RBAC_PROXY_CONFIG_TMP=$(mktemp "${a}.XXXXXX") &&
  kubectl config set-cluster kubernetes \\
    --certificate-authority="${r.$.kubernetesCA.crtPath}" \\
    --embed-certs=true \\
    --server=https://127.0.0.1:${i.h.kubeAPIServer.portNumber} \\
    --kubeconfig="$RBAC_PROXY_CONFIG_TMP" &&

  kubectl config set-credentials ${l.cname} \\
    --client-certificate="${l.crtPath}" \\
    --client-key="${l.keyPath}" \\
    --embed-certs=true \\
    --kubeconfig="$RBAC_PROXY_CONFIG_TMP" &&

  kubectl config set-context default \\
    --cluster=kubernetes \\
    --user=${l.cname} \\
    --kubeconfig="$RBAC_PROXY_CONFIG_TMP" &&

  kubectl config use-context default \\
    --kubeconfig="$RBAC_PROXY_CONFIG_TMP"
`,u=s.A`
  kubectl config current-context --kubeconfig="$RBAC_PROXY_CONFIG_TMP" >/dev/null &&
  chown 0:65532 "$RBAC_PROXY_CONFIG_TMP" &&
  chmod 0640 "$RBAC_PROXY_CONFIG_TMP" &&
  mv -f "$RBAC_PROXY_CONFIG_TMP" "${a}"
`;n.d(t,["Po",0,u,"k4",0,c,"t$",0,d])},56223(e,t,n){var s=n(65742),r=n(285),o=n(44349);const i={etcdCafile:{value:`${s.$.etcdCA.crtPath}`},etcdCertfile:{value:`${s.$.kubernetesEtcdClient.crtPath}`},etcdKeyfile:{value:`${s.$.kubernetesEtcdClient.keyPath}`},certDir:{value:"/var/run/kubernetes"},kubeletClientCertificate:{value:`${s.$.kubernetesKubeletClient.crtPath}`},kubeletClientKey:{value:`${s.$.kubernetesKubeletClient.keyPath}`},clientCAFile:{value:`${s.$.kubernetesCA.crtPath}`},proxyClientCertFile:{value:`${s.$.kubernetesFrontProxyClient.crtPath}`},proxyClientKeyFile:{value:`${s.$.kubernetesFrontProxyClient.keyPath}`},tlsCertFile:{value:`${s.$.kubernetesServer.crtPath}`},tlsPrivateKeyFile:{value:`${s.$.kubernetesServer.keyPath}`},clientCaFile:{value:`${s.$.kubernetesCA.crtPath}`},serviceAccountKeyFile:{value:`${s.$.kubernetesSA.crtPath}`},requestheaderClientCaFile:{value:`${s.$.frontProxyCA.crtPath}`},serviceAccountSigningKeyFile:{value:`${s.$.kubernetesSA.keyPath}`},aggregatorRejectForwardingRedirect:{value:"true"},allowPrivileged:{value:"true"},anonymousAuth:{value:"true"},auditLogBatchThrottleEnable:{value:"false"},auditLogCompress:{value:"false"},auditLogTruncateEnabled:{value:"false"},auditWebhookBatchThrottleEnable:{value:"true"},auditWebhookTruncateEnabled:{value:"false"},contentionProfiling:{value:"false"},enableAggregatorRouting:{value:"true"},enableBootstrapTokenAuth:{value:"true"},enableGarbageCollector:{value:"true"},enableLogsHandler:{value:"true"},enablePriorityAndFairness:{value:"true"},encryptionProviderConfigAutomaticReload:{value:"false"},help:{value:"false"},permitAddressSharing:{value:"false"},permitPortSharing:{value:"false"},profiling:{value:"false"},version:{value:"false"},watchCache:{value:"true"},logTextSplitStream:{value:"false"},shutdownSendRetryAfter:{value:"false"},logJsonSplitStream:{value:"false"},serviceAccountExtendTokenExpiration:{value:"true"},serviceAccountLookup:{value:"true"},apiserverCount:{value:"1"},auditLogBatchBufferSize:{value:"10000"},auditLogBatchMaxSize:{value:"1"},auditLogBatchThrottleBurst:{value:"0"},auditLogBatchThrottleQps:{value:"0"},auditLogMaxage:{value:"30"},auditLogMaxbackup:{value:"10"},auditLogMaxsize:{value:"1000"},auditLogTruncateMaxBatchSize:{value:"10485760"},auditLogTruncateMaxEventSize:{value:"102400"},auditWebhookBatchBufferSize:{value:"10000"},auditWebhookBatchMaxSize:{value:"400"},auditWebhookBatchThrottleBurst:{value:"15"},auditWebhookBatchThrottleQps:{value:"10"},auditWebhookTruncateMaxBatchSize:{value:"10485760"},auditWebhookTruncateMaxEventSize:{value:"102400"},defaultNotReadyTolerationSeconds:{value:"300"},defaultUnreachableTolerationSeconds:{value:"300"},defaultWatchCacheSize:{value:"100"},deleteCollectionWorkers:{value:"1"},kubernetesServiceNodePort:{value:"0"},leaseReuseDurationSeconds:{value:"60"},maxMutatingRequestsInflight:{value:"200"},maxRequestsInflight:{value:"400"},minRequestTimeout:{value:"1800"},goawayChance:{value:"0"},http2MaxStreamsPerConnection:{value:"0"},v:{value:"2"},logJsonInfoBufferSize:{value:"0"},logTextInfoBufferSize:{value:"0"},maxConnectionBytesPerSec:{value:"0"},kubeletPort:{value:`${r.h.kubeletServer.portNumber}`},securePort:{value:`${r.h.kubeAPIServer.portNumber}`},kubeletReadOnlyPort:{value:`${r.h.kubeletReadOnlyPort.portNumber}`},serviceNodePortRange:{value:"30000-32767"},etcdServers:{value:`https://127.0.0.1:${r.h.etcdServer.portNumber}`},serviceAccountIssuer:{value:`https://kubernetes.default.svc.${o.M.kubernetesClusterDomain.value}`},serviceClusterIpRange:{value:`${o.M.kubernetesServiceCIDR.value}`},auditWebhookInitialBackoff:{value:"10s"},auditWebhookBatchMaxWait:{value:"30s"},serviceAccountMaxTokenExpiration:{value:"0s"},shutdownWatchTerminationGracePeriod:{value:"0s"},shutdownDelayDuration:{value:"0s"},requestTimeout:{value:"1m0s"},eventTtl:{value:"1h0m0s"},livezGracePeriod:{value:"0s"},logFlushFrequency:{value:"5s"},kubeletTimeout:{value:"5s"},etcdCompactionInterval:{value:"5m0s"},etcdCountMetricPollPeriod:{value:"1m0s"},etcdDbMetricPollInterval:{value:"30s"},etcdHealthcheckTimeout:{value:"2s"},etcdReadycheckTimeout:{value:"2s"},authenticationTokenWebhookCacheTtl:{value:"2m0s"},authorizationWebhookCacheAuthorizedTtl:{value:"5m0s"},authorizationWebhookCacheUnauthorizedTtl:{value:"30s"},auditWebhookBatchInitialBackoff:{value:"10s"},auditLogBatchMaxWait:{value:"0s"},bindAddress:{value:"0.0.0.0"},cloudProviderGceL7lbSrcCidrs:{value:"130.211.0.0/22,35.191.0.0/16"},cloudProviderGceLbSrcCidrs:{value:"130.211.0.0/22,209.85.152.0/22,209.85.204.0/22,35.191.0.0/16"},apiAudiences:{value:"konnectivity-server"},loggingFormat:{value:"text"},auditLogFormat:{value:"json"},auditLogMode:{value:"batch"},auditWebhookMode:{value:"batch"},auditLogVersion:{value:"audit.k8s.io/v1"},auditWebhookVersion:{value:"audit.k8s.io/v1"},authenticationTokenWebhookVersion:{value:"v1beta1"},authorizationMode:{value:"Node,RBAC"},authorizationWebhookVersion:{value:"v1beta1"},cloudProvider:{value:"external"},enableAdmissionPlugins:{value:"NamespaceLifecycle,LimitRanger,ServiceAccount,DefaultStorageClass,DefaultTolerationSeconds,MutatingAdmissionWebhook,ValidatingAdmissionWebhook,ResourceQuota,NodeRestriction,PodSecurity"},endpointReconcilerType:{value:"lease"},storageMediaType:{value:"application/vnd.kubernetes.protobuf"},etcdPrefix:{value:"/registry"},featureGates:{value:"RotateKubeletServerCertificate=true"},kubeletPreferredAddressTypes:{value:"InternalIP,ExternalIP,Hostname"},oidcSigningAlgs:{value:"RS256"},oidcUsernameClaim:{value:"sub"},requestheaderAllowedNames:{value:"front-proxy-client"},requestheaderExtraHeadersPrefix:{value:"X-Remote-Extra-"},requestheaderGroupHeaders:{value:"X-Remote-Group"},requestheaderUsernameHeaders:{value:"X-Remote-User"},runtimeConfig:{value:"api/all=true"},storageBackend:{value:"etcd3"},auditPolicyFile:{value:`${o.M.kubernetesAPIAuditPolicyPath.value}`},auditLogPath:{value:`${o.M.kubernetesAPIAuditLogPath.value}`},advertiseAddress:{value:""},admissionControl:{value:""},admissionControlConfigFile:{value:""},allowMetricLabels:{value:""},allowMetricLabelsManifest:{value:""},auditWebhookConfigFile:{value:""},authenticationConfig:{value:""},authenticationTokenWebhookConfigFile:{value:""},authorizationConfig:{value:""},authorizationPolicyFile:{value:""},authorizationWebhookConfigFile:{value:""},cloudConfig:{value:""},corsAllowedOrigins:{value:""},debugSocketPath:{value:""},disableAdmissionPlugins:{value:""},disabledMetrics:{value:""},egressSelectorConfigFile:{value:""},encryptionProviderConfig:{value:""},etcdServersOverrides:{value:""},externalHostname:{value:""},kubeletCertificateAuthority:{value:""},oidcCaFile:{value:""},oidcClientId:{value:""},oidcGroupsClaim:{value:""},oidcGroupsPrefix:{value:""},oidcIssuerUrl:{value:""},oidcRequiredClaim:{value:""},oidcUsernamePrefix:{value:""},peerAdvertiseIp:{value:""},peerAdvertisePort:{value:""},peerCaFile:{value:""},serviceAccountJwksUri:{value:""},showHiddenMetricsForVersion:{value:""},strictTransportSecurityDirectives:{value:""},tlsCipherSuites:{value:""},tlsMinVersion:{value:""},tlsSniCertKey:{value:""},tokenAuthFile:{value:""},tracingConfigFile:{value:""},vmodule:{value:""},watchCacheSizes:{value:""}};n.d(t,["L",0,i])},12480(e,t,n){n.d(t,{I:()=>l,b:()=>a});var s=n(79902),r=n(68741),o=n(99699),i=n(44349),c=n(285);function a(e,t,n={}){const a=(0,o.kr)(e,n),l=n.baseDomain??i.M.kubernetesBaseDomain.value;return(0,s.As)({apiVersion:"kubeadm.k8s.io/v1beta4",kind:"ClusterConfiguration",clusterName:e,certificatesDir:`${i.M.kubernetesBaseFolderPath.value}/pki`,controlPlaneEndpoint:`${t}:${c.h.kubeAPIServer.portNumber}`,imageRepository:i.M.baseDockerRegistry.value,networking:{serviceSubnet:i.M.kubernetesServiceCIDR.value,podSubnet:n.podSubnet??o.DM,dnsDomain:i.M.kubernetesClusterDomain.value},kubernetesVersion:r.M.kubernetes.value,dns:{disabled:!0},proxy:{disabled:!0},etcd:{local:{...o.w7,extraArgs:(0,o.l6)(a.etcd)}},apiServer:{certSANs:["127.0.0.1",t,`api-int.${e}.${l}`,`api.${e}.internal`,`api-int.${e}.internal`],extraArgs:(0,o.l6)(a["kube-apiserver"]),extraVolumes:o.sn["kube-apiserver"]},controllerManager:{extraArgs:(0,o.l6)(a["kube-controller-manager"]),extraVolumes:o.sn["kube-controller-manager"]},scheduler:{extraArgs:(0,o.l6)(a["kube-scheduler"]),extraVolumes:o.sn["kube-scheduler"]}},{lineWidth:0}).trimEnd()}const l={data:{value:a("${CLUSTER_NAME}","${INTERNAL_API}",{baseDomain:"${BASE_DOMAIN}"})}}},26225(e,t,n){n.d(t,{$s:()=>u,Is:()=>a,Y4:()=>l,a9:()=>d,hy:()=>p,uD:()=>h});var s=n(84146),r=n(65742),o=n(44349),i=n(285);const c=s.A`
  failCgroupV1: true
  enableDebugFlagsHandler: false
  enableProfilingHandler: false
  enableSystemLogHandler: false
  protectKernelDefaults: true
  seccompDefault: true
`,a=s.A`
  vm.overcommit_memory = 1
  vm.panic_on_oom = 0
  kernel.panic = 10
  kernel.panic_on_oops = 1
  kernel.keys.root_maxkeys = 1000000
  kernel.keys.root_maxbytes = 25000000
`,l={"cloud-provider":"external",config:`${o.M.kuberneteKubeletFolderPath.value}/config-custom.yaml`,"node-labels":`node-group.wrapper.com/name=${o.M.clusterName.value}-control-plane`},d={config:`${o.M.kuberneteKubeletFolderPath.value}/config-custom.yaml`};function u(e){const t=e?l:d;return Object.entries(t).map(([e,t])=>`--${e}=${t}`).join(" ")}function h(e){return s.A`
    apiVersion: kubelet.config.k8s.io/v1beta1
    authentication:
      anonymous:
          enabled: false
      webhook:
          cacheTTL: 0s
          enabled: true
      x509:
        clientCAFile: "${r.$.kubernetesCA.crtPath}"
    authorization:
      mode: Webhook
      webhook:
        cacheAuthorizedTTL: 0s
        cacheUnauthorizedTTL: 0s
    cgroupDriver: systemd
    ${e?c:""}
    kubeReserved:
      cpu: 250m
      memory: 512Mi
      ephemeral-storage: "2Gi"
    systemReserved:
      cpu: 250m
      memory: 256Mi
      ephemeral-storage: "2Gi"
    evictionHard:
      memory.available: "128Mi"
    evictionPressureTransitionPeriod: 1m
    clusterDNS:
      - ${o.M.kubernetesDNSAddress.value}
    clusterDomain: ${o.M.kubernetesClusterDomain.value}
    containerLogMaxSize: "50Mi"
    containerRuntimeEndpoint: "unix://${o.M.criEndpoint.value}"
    cpuManagerReconcilePeriod: 0s
    fileCheckFrequency: 0s
    healthzBindAddress: 127.0.0.1
    healthzPort: ${i.h.kubeletHealthz.portNumber}
    httpCheckFrequency: 0s
    imageGCHighThresholdPercent: 55
    imageGCLowThresholdPercent: 50
    imageMaximumGCAge: 0s
    imageMinimumGCAge: 0s
    kind: KubeletConfiguration
    logging:
      flushFrequency: 0
      options:
        json:
          infoBufferSize: "0"
        text:
          infoBufferSize: "0"
      verbosity: 0
    kubeAPIQPS: 50
    kubeAPIBurst: 100
    maxPods: 250
    memorySwap: {}
    nodeStatusReportFrequency: 5s
    nodeStatusUpdateFrequency: 5s
    podPidsLimit: 4096
    registerNode: true
    resolvConf: /run/systemd/resolve/resolv.conf
    rotateCertificates: true
    runtimeRequestTimeout: 0s
    serializeImagePulls: false
    serverTLSBootstrap: true
    shutdownGracePeriod: 15s
    shutdownGracePeriodCriticalPods: 5s
    staticPodPath: ${o.M.kubernetesBaseFolderPath.value}/manifests
    syncFrequency: 0s
    tlsMinVersion: "VersionTLS12"
    volumeStatsAggPeriod: 0s
    tlsCipherSuites:
      - "TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256"
      - "TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256"
      - "TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384"
      - "TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384"
      - "TLS_ECDHE_ECDSA_WITH_CHACHA20_POLY1305_SHA256"
      - "TLS_ECDHE_RSA_WITH_CHACHA20_POLY1305_SHA256"
  `}const p={data:{value:h(!1)}}},51430(e,t,n){const s={data:{value:n(84146).A`
      ---
      apiVersion: audit.k8s.io/v1
      kind: Policy

      # Общие правила
      # Исключаем раннюю стадию аудита "RequestReceived", чтобы снизить объем логов и дублирование
      # Эта настройка применяется глобально, но в некоторых правилах переопределяется локально
      # omitStages может быть указано также внутри отдельных правил
      rules:

        # Отключаем логирование "watch"-запросов от kube-proxy к endpoint'ам и сервисам
        - level: None
          users: ["system:kube-proxy"]
          verbs: ["watch"]
          resources:
            - group: ""  # Core API group
              resources: ["endpoints", "services", "services/status"]

        # Отключаем логирование чтения configmap в kube-system от "system:unsecured"
        - level: None
          users: ["system:unsecured"]
          namespaces: ["kube-system"]
          verbs: ["get"]
          resources:
            - group: ""
              resources: ["configmaps"]

        # Отключаем логирование чтения узлов legacy-пользователем "kubelet"
        - level: None
          users: ["kubelet"]
          verbs: ["get"]
          resources:
            - group: ""
              resources: ["nodes", "nodes/status"]

        # Отключаем логирование чтения узлов группой "system:nodes"
        - level: None
          userGroups: ["system:nodes"]
          verbs: ["get"]
          resources:
            - group: ""
              resources: ["nodes", "nodes/status"]

        # Отключаем логирование get/update endpoint'ов в kube-system от контроллеров
        - level: None
          users:
            - system:kube-controller-manager
            - system:kube-scheduler
            - system:serviceaccount:kube-system:endpoint-controller
          verbs: ["get", "update"]
          namespaces: ["kube-system"]
          resources:
            - group: ""
              resources: ["endpoints"]

        # Отключаем логирование операций с namespace'ами от системного пользователя apiserver
        - level: None
          users: ["system:apiserver"]
          verbs: ["get"]
          resources:
            - group: ""
              resources: ["namespaces", "namespaces/status", "namespaces/finalize"]

        # Отключаем логирование операций с configmap и endpoint в kube-system от cluster-autoscaler
        - level: None
          users: ["cluster-autoscaler"]
          verbs: ["get", "update"]
          namespaces: ["kube-system"]
          resources:
            - group: ""
              resources: ["configmaps", "endpoints"]

        # Отключаем логирование запросов к метрикам от kube-controller-manager
        - level: None
          users: ["system:kube-controller-manager"]
          verbs: ["get", "list"]
          resources:
            - group: "metrics.k8s.io"

        # Отключаем логирование системных non-resource URL (здоровье, версия, swagger и т.п.)
        - level: None
          nonResourceURLs:
            - /healthz*
            - /version
            - /swagger*

        # Отключаем логирование событий (events) — они часто шумные и не критичны
        - level: None
          resources:
            - group: ""
              resources: ["events"]

        # Логирование обновлений статуса узлов и подов от kubelet и node-problem-detector
        - level: Request
          users:
            - kubelet
            - system:node-problem-detector
            - system:serviceaccount:kube-system:node-problem-detector
          verbs:
            - update
            - patch
          resources:
            - group: ""
              resources:
                - nodes/status
                - pods/status
          omitStages:
            - "RequestReceived"

        # То же самое для всех участников группы system:nodes
        - level: Request
          userGroups: ["system:nodes"]
          verbs:
            - update
            - patch
          resources:
            - group: ""
              resources:
                - nodes/status
                - pods/status
          omitStages:
            - "RequestReceived"

        # Логирование массового удаления (deletecollection) от namespace-controller
        - level: Request
          users: ["system:serviceaccount:kube-system:namespace-controller"]
          verbs: ["deletecollection"]
          omitStages:
            - "RequestReceived"

        # Логирование метаданных для чувствительных ресурсов: секретов, токенов, токен-рецензий
        - level: Metadata
          resources:
            - group: ""
              resources: ["secrets", "configmaps", "serviceaccounts/token"]
            - group: authentication.k8s.io
              resources: ["tokenreviews"]
          omitStages:
            - "RequestReceived"

        # Логирование всех безопасных операций чтения (get/list/watch) по всем известным группам
        - level: Request
          verbs: ["get", "list", "watch"]
          resources:
            - group: ""  # Core
            - group: "admissionregistration.k8s.io"
            - group: "apiextensions.k8s.io"
            - group: "apiregistration.k8s.io"
            - group: "apps"
            - group: "authentication.k8s.io"
            - group: "authorization.k8s.io"
            - group: "autoscaling"
            - group: "batch"
            - group: "certificates.k8s.io"
            - group: "extensions"
            - group: "metrics.k8s.io"
            - group: "networking.k8s.io"
            - group: "policy"
            - group: "rbac.authorization.k8s.io"
            - group: "scheduling.k8s.io"
            - group: "settings.k8s.io"
            - group: "storage.k8s.io"
          omitStages:
            - "RequestReceived"

        # Логирование всех операций, включая тело запроса и ответа (RequestResponse)
        - level: RequestResponse
          resources:
            - group: ""  # Core
            - group: "admissionregistration.k8s.io"
            - group: "apiextensions.k8s.io"
            - group: "apiregistration.k8s.io"
            - group: "apps"
            - group: "authentication.k8s.io"
            - group: "authorization.k8s.io"
            - group: "autoscaling"
            - group: "batch"
            - group: "certificates.k8s.io"
            - group: "extensions"
            - group: "metrics.k8s.io"
            - group: "networking.k8s.io"
            - group: "policy"
            - group: "rbac.authorization.k8s.io"
            - group: "scheduling.k8s.io"
            - group: "settings.k8s.io"
            - group: "storage.k8s.io"
          omitStages:
            - "RequestReceived"

        # Финальный catch-all: логируем метаданные всего остального
        - level: Metadata
          omitStages:
            - "RequestReceived"
    `}};n.d(t,["k",0,s])},285(e,t,n){n.d(t,["h",0,{etcdServer:{portNumber:"2379"},etcdPeer:{portNumber:"2380"},etcdMetricServer:{portNumber:"2381"},kubeAPIServer:{portNumber:"6443"},kubeControllerManager:{portNumber:"10257"},kubeScheduler:{portNumber:"10259"},kubeletHealthz:{portNumber:"10248"},kubeletServer:{portNumber:"10250"},kubeletReadOnlyPort:{portNumber:"10255"}}])},22365(e,t,n){n.d(t,["I",0,()=>"/"])},63143(e){e.exports=JSON.parse('{"permalink":"/en/blog/kubernetes-the-hard-way","source":"@site/i18n/en/docusaurus-plugin-content-blog/kubernetes-the-hard-way.mdx","title":"Kubernetes The Hard Way","description":"Manual Kubernetes deployment without kubeadm, including the control plane, certificates, kubeconfig, Cilium networking, and CoreDNS.","date":"2025-03-23T00:00:00.000Z","tags":[{"inline":true,"label":"Kubernetes","permalink":"/en/blog/tags/kubernetes"},{"inline":true,"label":"Hard-Way","permalink":"/en/blog/tags/hard-way"}],"readingTime":13.31,"hasTruncateMarker":true,"authors":[{"name":"Putilin Dmitry Lvovich","title":"Architecturer","url":"https://t.me/bezumniy_kot_work","socials":{"github":"https://github.com/PRO-Robotech"},"imageURL":"https://avatars.githubusercontent.com/u/107264732?v=4","key":"dlputilin","page":null}],"frontMatter":{"title":"Kubernetes The Hard Way","description":"Manual Kubernetes deployment without kubeadm, including the control plane, certificates, kubeconfig, Cilium networking, and CoreDNS.","date":"2025-03-23T00:00:00.000Z","slug":"kubernetes-the-hard-way","authors":["dlputilin"],"tags":["Kubernetes","Hard-Way"]},"unlisted":false,"prevItem":{"title":"Kubernetes Audit","permalink":"/en/blog/kubernetes-audit"}}')}}]);