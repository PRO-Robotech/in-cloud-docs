"use strict";(Array.isArray(globalThis.webpackChunkdocumentation)?globalThis.webpackChunkdocumentation:globalThis.webpackChunkdocumentation=[]).push([[186,1497,4614,5803,6223,6712,7396,8405,8925,9843],{21063(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>k,frontMatter:()=>d,metadata:()=>r,toc:()=>m});const r=JSON.parse('{"id":"tech-docs/etcd/certificates/components/etcdClient/kubeadm","title":"kubeadm","description":"Certificate generation","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/certificates/components/etcdClient/kubeadm.mdx","sourceDirName":"tech-docs/etcd/certificates/components/etcdClient","slug":"/tech-docs/etcd/certificates/components/etcdClient/kubeadm","permalink":"/en/tech-docs/etcd/certificates/components/etcdClient/kubeadm","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var c=n(74848),s=n(28453),a=n(65742),i=n(44349),o=n(57390),l=n(84146);const d={},u=void 0,h={},m=[];function p(e){const t={admonition:"admonition",p:"p",...(0,s.R)(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("h4",{children:"Certificate generation"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  kubeadm init phase certs etcd-healthcheck-client \\
    --config=${i.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,c.jsx)("h4",{children:"Key and Certificate Permissions"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  chown 0:0 ${a.$.etcdClient.keyPath}
  chmod 0600 ${a.$.etcdClient.keyPath}
  chown 0:0 ${a.$.etcdClient.crtPath}
  chmod 0644 ${a.$.etcdClient.crtPath}
`}),"\n",(0,c.jsxs)(t.admonition,{type:"note",children:[(0,c.jsx)(t.p,{children:"After running the command, we get the following output."}),(0,c.jsx)(o.A,{language:"bash",children:l.A`
  #### Certificate generation
  [certs] Generating "etcd/healthcheck-client" certificate and key
`})]})]})}function k(e={}){const{wrapper:t}={...(0,s.R)(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(p,{...e})}):p(e)}},25069(e,t,n){n.r(t),n.d(t,{assets:()=>p,contentTitle:()=>m,default:()=>v,frontMatter:()=>h,metadata:()=>r,toc:()=>k});const r=JSON.parse('{"id":"tech-docs/etcd/certificates/components/etcdClient/main","title":"main","description":"Purpose: Client certificate for etcd healthcheck probes (liveness probe). Used for connecting to the etcd client API when checking cluster availability. Signed by etcd-ca.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/certificates/components/etcdClient/main.mdx","sourceDirName":"tech-docs/etcd/certificates/components/etcdClient","slug":"/tech-docs/etcd/certificates/components/etcdClient/main","permalink":"/en/tech-docs/etcd/certificates/components/etcdClient/main","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var c=n(74848),s=n(28453),a=n(9792),i=n(59804),o=n(33945),l=n(21063),d=n(21186),u=n(65742);const h={},m=void 0,p={},k=[...o.toc,...l.toc];function f(e){const t={blockquote:"blockquote",p:"p",strong:"strong",...(0,s.R)(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)(t.blockquote,{children:["\n",(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:"Purpose:"})," Client certificate for etcd healthcheck probes (liveness probe). Used for connecting to the etcd client API when checking cluster availability. Signed by ",(0,c.jsx)(t.strong,{children:"etcd-ca"}),"."]}),"\n"]}),"\n",(0,c.jsxs)(i.A,{groupId:"install-type",children:[(0,c.jsxs)(a.A,{value:"HardWay",children:[(0,c.jsx)(o.default,{}),(0,c.jsx)(d.A,{method:"openssl",certPath:u.$.etcdClient.crtPath,certDisplayName:"etcd-healthcheck-client",caDisplayName:"etcd-ca"})]}),(0,c.jsxs)(a.A,{value:"Kubeadm",children:[(0,c.jsx)(l.default,{}),(0,c.jsx)(d.A,{method:"kubeadm",certDisplayName:"etcd-healthcheck-client",caDisplayName:"etcd-ca"})]})]})]})}function v(e={}){const{wrapper:t}={...(0,s.R)(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(f,{...e})}):f(e)}},33945(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>k,frontMatter:()=>d,metadata:()=>r,toc:()=>m});const r=JSON.parse('{"id":"tech-docs/etcd/certificates/components/etcdClient/openssl","title":"openssl","description":"Working directory","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/certificates/components/etcdClient/openssl.mdx","sourceDirName":"tech-docs/etcd/certificates/components/etcdClient","slug":"/tech-docs/etcd/certificates/components/etcdClient/openssl","permalink":"/en/tech-docs/etcd/certificates/components/etcdClient/openssl","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var c=n(74848),s=n(28453),a=n(65742),i=n(44349),o=n(57390),l=n(84146);const d={},u=void 0,h={},m=[];function p(e){return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("h4",{children:"Working directory"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  mkdir -p ${i.M.kubernetesBaseFolderPath.value}/pki/etcd
  mkdir -p ${i.M.kubernetesBaseFolderPath.value}/openssl/csr
`}),"\n",(0,c.jsx)("h4",{children:"Configuration"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  cat <<EOF > ${a.$.etcdClient.crtConf}
  [ req ]
  default_bits        = ${a.$.etcdClient.keySize}
  prompt              = no
  default_md          = sha256
  distinguished_name  = dn

  [ dn ]
  CN = ${a.$.etcdClient.cname}

  [ v3_ext ]
  authorityKeyIdentifier=keyid,issuer:always
  basicConstraints=critical,CA:FALSE
  keyUsage=critical,digitalSignature,keyEncipherment
  extendedKeyUsage=clientAuth
  EOF
`}),"\n",(0,c.jsx)("h4",{children:"Private key generation"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  openssl genrsa \\
    -out ${a.$.etcdClient.keyPath} ${a.$.etcdClient.keySize}
`}),"\n",(0,c.jsx)("h4",{children:"Private Key Permissions"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  chown 0:0 ${a.$.etcdClient.keyPath}
  chmod 0600 ${a.$.etcdClient.keyPath}
`}),"\n",(0,c.jsx)("h4",{children:"CSR generation"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  openssl req \\
    -new \\
    -key ${a.$.etcdClient.keyPath} \\
    -out ${a.$.etcdClient.csrPath} \\
    -config ${a.$.etcdClient.crtConf}
  `}),"\n",(0,c.jsx)("h4",{children:"CSR signing"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  openssl x509 \\
    -req \\
    -days 365 \\
    -sha256 \\
    -CA ${a.$.etcdCA.crtPath} \\
    -CAkey ${a.$.etcdCA.keyPath} \\
    -CAcreateserial \\
    -in ${a.$.etcdClient.csrPath} \\
    -out ${a.$.etcdClient.crtPath} \\
    -extensions v3_ext \\
    -extfile ${a.$.etcdClient.crtConf}
  `}),"\n",(0,c.jsx)("h4",{children:"Certificate Permissions"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  chown 0:0 ${a.$.etcdClient.crtPath}
  chmod 0644 ${a.$.etcdClient.crtPath}
`})]})}function k(e={}){const{wrapper:t}={...(0,s.R)(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(p,{...e})}):p()}},77794(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>k,frontMatter:()=>d,metadata:()=>r,toc:()=>m});const r=JSON.parse('{"id":"tech-docs/etcd/certificates/components/etcdPeer/kubeadm","title":"kubeadm","description":"Certificate generation","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/certificates/components/etcdPeer/kubeadm.mdx","sourceDirName":"tech-docs/etcd/certificates/components/etcdPeer","slug":"/tech-docs/etcd/certificates/components/etcdPeer/kubeadm","permalink":"/en/tech-docs/etcd/certificates/components/etcdPeer/kubeadm","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var c=n(74848),s=n(28453),a=n(65742),i=n(44349),o=n(57390),l=n(84146);const d={},u=void 0,h={},m=[];function p(e){const t={admonition:"admonition",p:"p",...(0,s.R)(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("h4",{children:"Certificate generation"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  kubeadm init phase certs etcd-peer \\
    --config=${i.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,c.jsx)("h4",{children:"Key and Certificate Permissions"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  chown 65010:65010 ${a.$.etcdPeer.keyPath}
  chmod 0600 ${a.$.etcdPeer.keyPath}
  chown 0:0 ${a.$.etcdPeer.crtPath}
  chmod 0644 ${a.$.etcdPeer.crtPath}
`}),"\n",(0,c.jsxs)(t.admonition,{type:"note",children:[(0,c.jsx)(t.p,{children:"After running the command, we get the following output."}),(0,c.jsx)(o.A,{language:"bash",children:l.A`
  #### Certificate generation
  [certs] Generating "etcd/peer" certificate and key
  [certs] etcd/peer serving cert is signed for DNS names [localhost master-1.my-first-cluster.example.com] and IPs [192.168.10.27 127.0.0.1 ::1]
`})]})]})}function k(e={}){const{wrapper:t}={...(0,s.R)(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(p,{...e})}):p(e)}},51511(e,t,n){n.r(t),n.d(t,{assets:()=>p,contentTitle:()=>m,default:()=>v,frontMatter:()=>h,metadata:()=>r,toc:()=>k});const r=JSON.parse('{"id":"tech-docs/etcd/certificates/components/etcdPeer/main","title":"main","description":"Purpose: Certificate for mutual authentication (mutual TLS) between etcd cluster nodes on port 2380. Each cluster member uses the peer certificate for both the server and client side of the connection. Signed by etcd-ca.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/certificates/components/etcdPeer/main.mdx","sourceDirName":"tech-docs/etcd/certificates/components/etcdPeer","slug":"/tech-docs/etcd/certificates/components/etcdPeer/main","permalink":"/en/tech-docs/etcd/certificates/components/etcdPeer/main","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var c=n(74848),s=n(28453),a=n(9792),i=n(59804),o=n(13840),l=n(77794),d=n(21186),u=n(65742);const h={},m=void 0,p={},k=[...o.toc,...l.toc];function f(e){const t={blockquote:"blockquote",p:"p",strong:"strong",...(0,s.R)(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)(t.blockquote,{children:["\n",(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:"Purpose:"})," Certificate for mutual authentication (mutual TLS) between etcd cluster nodes on port 2380. Each cluster member uses the peer certificate for both the server and client side of the connection. Signed by ",(0,c.jsx)(t.strong,{children:"etcd-ca"}),"."]}),"\n"]}),"\n",(0,c.jsxs)(i.A,{groupId:"install-type",children:[(0,c.jsxs)(a.A,{value:"HardWay",children:[(0,c.jsx)(o.default,{}),(0,c.jsx)(d.A,{method:"openssl",certPath:u.$.etcdPeer.crtPath,certDisplayName:"etcd-peer",caDisplayName:"etcd-ca"})]}),(0,c.jsxs)(a.A,{value:"Kubeadm",children:[(0,c.jsx)(l.default,{}),(0,c.jsx)(d.A,{method:"kubeadm",certDisplayName:"etcd-peer",caDisplayName:"etcd-ca"})]})]})]})}function v(e={}){const{wrapper:t}={...(0,s.R)(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(f,{...e})}):f(e)}},13840(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>k,frontMatter:()=>d,metadata:()=>r,toc:()=>m});const r=JSON.parse('{"id":"tech-docs/etcd/certificates/components/etcdPeer/openssl","title":"openssl","description":"Environment variables","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/certificates/components/etcdPeer/openssl.mdx","sourceDirName":"tech-docs/etcd/certificates/components/etcdPeer","slug":"/tech-docs/etcd/certificates/components/etcdPeer/openssl","permalink":"/en/tech-docs/etcd/certificates/components/etcdPeer/openssl","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var c=n(74848),s=n(28453),a=n(65742),i=n(44349),o=n(57390),l=n(84146);const d={},u=void 0,h={},m=[];function p(e){return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("h4",{children:"Environment variables"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
      export CLUSTER_NAME=${i.M.clusterName.value}
      export BASE_DOMAIN=${i.M.kubernetesBaseDomain.value}
      export FULL_HOST_NAME=${i.M.virtualMachineFullName.value}
      export MACHINE_LOCAL_ADDRESS=${i.M.virtualMachineLocalAddress.value}
  `}),"\n",(0,c.jsx)("h4",{children:"Working directory"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
      mkdir -p ${i.M.kubernetesBaseFolderPath.value}/pki
      mkdir -p ${i.M.kubernetesBaseFolderPath.value}/openssl/csr
  `}),"\n",(0,c.jsx)("h4",{children:"Configuration"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  cat <<EOF > ${a.$.etcdPeer.crtConf}
  [ req ]
  default_bits        = ${a.$.etcdPeer.keySize}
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
  `}),"\n",(0,c.jsx)("h4",{children:"Private key generation"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  openssl genrsa \\
    -out ${a.$.etcdPeer.keyPath} ${a.$.etcdPeer.keySize}
  `}),"\n",(0,c.jsx)("h4",{children:"Private Key Permissions"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  chown 65010:65010 ${a.$.etcdPeer.keyPath}
  chmod 0600 ${a.$.etcdPeer.keyPath}
`}),"\n",(0,c.jsx)("h4",{children:"CSR generation"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  openssl req \\
    -new \\
    -key ${a.$.etcdPeer.keyPath} \\
    -out ${a.$.etcdPeer.csrPath} \\
    -config ${a.$.etcdPeer.crtConf}
  `}),"\n",(0,c.jsx)("h4",{children:"CSR signing"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  openssl x509 \\
    -req \\
    -days 365 \\
    -sha256 \\
    -CA ${a.$.etcdCA.crtPath} \\
    -CAkey ${a.$.etcdCA.keyPath} \\
    -CAcreateserial \\
    -in ${a.$.etcdPeer.csrPath} \\
    -out ${a.$.etcdPeer.crtPath} \\
    -extensions v3_ext \\
    -extfile ${a.$.etcdPeer.crtConf}
  `}),"\n",(0,c.jsx)("h4",{children:"Certificate Permissions"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  chown 0:0 ${a.$.etcdPeer.crtPath}
  chmod 0644 ${a.$.etcdPeer.crtPath}
`})]})}function k(e={}){const{wrapper:t}={...(0,s.R)(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(p,{...e})}):p()}},29673(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>k,frontMatter:()=>d,metadata:()=>r,toc:()=>m});const r=JSON.parse('{"id":"tech-docs/etcd/certificates/components/etcdServer/kubeadm","title":"kubeadm","description":"Certificate generation","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/certificates/components/etcdServer/kubeadm.mdx","sourceDirName":"tech-docs/etcd/certificates/components/etcdServer","slug":"/tech-docs/etcd/certificates/components/etcdServer/kubeadm","permalink":"/en/tech-docs/etcd/certificates/components/etcdServer/kubeadm","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var c=n(74848),s=n(28453),a=n(65742),i=n(44349),o=n(57390),l=n(84146);const d={},u=void 0,h={},m=[];function p(e){const t={admonition:"admonition",p:"p",...(0,s.R)(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("h4",{children:"Certificate generation"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  kubeadm init phase certs etcd-server \\
    --config=${i.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,c.jsx)("h4",{children:"Key and Certificate Permissions"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  chown 65010:65010 ${a.$.etcdServer.keyPath}
  chmod 0600 ${a.$.etcdServer.keyPath}
  chown 0:0 ${a.$.etcdServer.crtPath}
  chmod 0644 ${a.$.etcdServer.crtPath}
`}),"\n",(0,c.jsxs)(t.admonition,{type:"note",children:[(0,c.jsx)(t.p,{children:"After running the command, we get the following output."}),(0,c.jsx)(o.A,{language:"bash",children:l.A`
  #### Certificate generation
  [certs] Generating "etcd/server" certificate and key
  [certs] etcd/server serving cert is signed for DNS names [localhost master-1.my-first-cluster.example.com] and IPs [192.168.10.27 127.0.0.1 ::1]
`})]})]})}function k(e={}){const{wrapper:t}={...(0,s.R)(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(p,{...e})}):p(e)}},28250(e,t,n){n.r(t),n.d(t,{assets:()=>p,contentTitle:()=>m,default:()=>v,frontMatter:()=>h,metadata:()=>r,toc:()=>k});const r=JSON.parse('{"id":"tech-docs/etcd/certificates/components/etcdServer/main","title":"main","description":"Purpose: Server certificate for etcd serving client connections on port 2379. Presented during TLS connection from kube-apiserver and other etcd clients. Signed by etcd-ca.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/certificates/components/etcdServer/main.mdx","sourceDirName":"tech-docs/etcd/certificates/components/etcdServer","slug":"/tech-docs/etcd/certificates/components/etcdServer/main","permalink":"/en/tech-docs/etcd/certificates/components/etcdServer/main","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var c=n(74848),s=n(28453),a=n(9792),i=n(59804),o=n(85447),l=n(29673),d=n(21186),u=n(65742);const h={},m=void 0,p={},k=[...o.toc,...l.toc];function f(e){const t={blockquote:"blockquote",p:"p",strong:"strong",...(0,s.R)(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)(t.blockquote,{children:["\n",(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:"Purpose:"})," Server certificate for etcd serving client connections on port 2379. Presented during TLS connection from kube-apiserver and other etcd clients. Signed by ",(0,c.jsx)(t.strong,{children:"etcd-ca"}),"."]}),"\n"]}),"\n",(0,c.jsxs)(i.A,{groupId:"install-type",children:[(0,c.jsxs)(a.A,{value:"HardWay",children:[(0,c.jsx)(o.default,{}),(0,c.jsx)(d.A,{method:"openssl",certPath:u.$.etcdServer.crtPath,certDisplayName:"etcd-server",caDisplayName:"etcd-ca"})]}),(0,c.jsxs)(a.A,{value:"Kubeadm",children:[(0,c.jsx)(l.default,{}),(0,c.jsx)(d.A,{method:"kubeadm",certDisplayName:"etcd-server",caDisplayName:"etcd-ca"})]})]})]})}function v(e={}){const{wrapper:t}={...(0,s.R)(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(f,{...e})}):f(e)}},85447(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>u,default:()=>k,frontMatter:()=>d,metadata:()=>r,toc:()=>m});const r=JSON.parse('{"id":"tech-docs/etcd/certificates/components/etcdServer/openssl","title":"openssl","description":"Environment variables","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/certificates/components/etcdServer/openssl.mdx","sourceDirName":"tech-docs/etcd/certificates/components/etcdServer","slug":"/tech-docs/etcd/certificates/components/etcdServer/openssl","permalink":"/en/tech-docs/etcd/certificates/components/etcdServer/openssl","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var c=n(74848),s=n(28453),a=n(65742),i=n(44349),o=n(57390),l=n(84146);const d={},u=void 0,h={},m=[];function p(e){return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("h4",{children:"Environment variables"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  export CLUSTER_NAME=${i.M.clusterName.value}
  export BASE_DOMAIN=${i.M.kubernetesBaseDomain.value}
  export FULL_HOST_NAME=${i.M.virtualMachineFullName.value}
  export MACHINE_LOCAL_ADDRESS=${i.M.virtualMachineLocalAddress.value}
`}),"\n",(0,c.jsx)("h4",{children:"Working directory"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  mkdir -p ${i.M.kubernetesBaseFolderPath.value}/pki
  mkdir -p ${i.M.kubernetesBaseFolderPath.value}/openssl/csr
`}),"\n",(0,c.jsx)("h4",{children:"Configuration"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  cat <<EOF > ${a.$.etcdServer.crtConf}
  [ req ]
  default_bits        = ${a.$.etcdServer.keySize}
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
  `}),"\n",(0,c.jsx)("h4",{children:"Private key generation"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  openssl genrsa \\
    -out ${a.$.etcdServer.keyPath} ${a.$.etcdServer.keySize}
  `}),"\n",(0,c.jsx)("h4",{children:"Private Key Permissions"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  chown 65010:65010 ${a.$.etcdServer.keyPath}
  chmod 0600 ${a.$.etcdServer.keyPath}
`}),"\n",(0,c.jsx)("h4",{children:"CSR generation"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  openssl req \\
    -new \\
    -key ${a.$.etcdServer.keyPath} \\
    -out ${a.$.etcdServer.csrPath} \\
    -config ${a.$.etcdServer.crtConf}
  `}),"\n",(0,c.jsx)("h4",{children:"CSR signing"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  openssl x509 \\
    -req \\
    -days 365 \\
    -sha256 \\
    -CA ${a.$.etcdCA.crtPath} \\
    -CAkey ${a.$.etcdCA.keyPath} \\
    -CAcreateserial \\
    -in ${a.$.etcdServer.csrPath} \\
    -out ${a.$.etcdServer.crtPath} \\
    -extensions v3_ext \\
    -extfile ${a.$.etcdServer.crtConf}
  `}),"\n",(0,c.jsx)("h4",{children:"Certificate Permissions"}),"\n",(0,c.jsx)(o.A,{language:"bash",children:l.A`
  chown 0:0 ${a.$.etcdServer.crtPath}
  chmod 0644 ${a.$.etcdServer.crtPath}
`})]})}function k(e={}){const{wrapper:t}={...(0,s.R)(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(p,{...e})}):p()}},88223(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>d,default:()=>p,frontMatter:()=>l,metadata:()=>r,toc:()=>h});const r=JSON.parse('{"id":"tech-docs/etcd/certificates/components/main","title":"main","description":"5.1.2.2.1. Etcd client > Etcd","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/certificates/components/main.mdx","sourceDirName":"tech-docs/etcd/certificates/components","slug":"/tech-docs/etcd/certificates/components/main","permalink":"/en/tech-docs/etcd/certificates/components/main","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var c=n(74848),s=n(28453),a=n(25069),i=n(28250),o=n(51511);const l={},d=void 0,u={},h=[{value:"5.1.2.2.1. Etcd client &gt; Etcd",id:"51221-etcd-client--etcd",level:2},...a.toc,{value:"5.1.2.2.2. Etcd server",id:"51222-etcd-server",level:2},...i.toc,{value:"5.1.2.2.3. Etcd peer &gt; Etcd",id:"51223-etcd-peer--etcd",level:2},...o.toc];function m(e){const t={h2:"h2",...(0,s.R)(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(t.h2,{id:"51221-etcd-client--etcd",children:"5.1.2.2.1. Etcd client > Etcd"}),"\n",(0,c.jsx)(a.default,{}),"\n",(0,c.jsx)(t.h2,{id:"51222-etcd-server",children:"5.1.2.2.2. Etcd server"}),"\n",(0,c.jsx)(i.default,{}),"\n",(0,c.jsx)(t.h2,{id:"51223-etcd-peer--etcd",children:"5.1.2.2.3. Etcd peer > Etcd"}),"\n",(0,c.jsx)(o.default,{})]})}function p(e={}){const{wrapper:t}={...(0,s.R)(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(m,{...e})}):m(e)}},27653(e,t,n){n.d(t,{A:()=>E});var r=n(96540),c=n(74848);function s(e){const{mdxAdmonitionTitle:t,rest:n}=function(e){const t=r.Children.toArray(e),n=t.find(e=>r.isValidElement(e)&&"mdxAdmonitionTitle"===e.type),s=t.filter(e=>e!==n),a=n?.props.children;return{mdxAdmonitionTitle:a,rest:s.length>0?(0,c.jsx)(c.Fragment,{children:s}):null}}(e.children),s=e.title??t;return{...e,...s&&{title:s},children:n}}var a=n(34164),i=n(21312),o=n(17559);const l="admonition_xJq3",d="admonitionHeading_Gvgb",u="admonitionIcon_Rf37",h="admonitionContent_BuS1";function m({type:e,className:t,children:n,id:r}){return(0,c.jsx)("div",{className:(0,a.A)(o.G.common.admonition,o.G.common.admonitionType(e),l,t),id:r,children:n})}function p({icon:e,title:t}){return(0,c.jsxs)("div",{className:d,children:[(0,c.jsx)("span",{className:u,children:e}),t]})}function k({children:e}){return e?(0,c.jsx)("div",{className:h,children:e}):null}function f(e){const{type:t,icon:n,title:r,children:s,className:a,id:i}=e;return(0,c.jsxs)(m,{type:t,className:a,id:i,children:[r||n?(0,c.jsx)(p,{title:r,icon:n}):null,(0,c.jsx)(k,{children:s})]})}function v(e){return(0,c.jsx)("svg",{viewBox:"0 0 14 16",...e,children:(0,c.jsx)("path",{fillRule:"evenodd",d:"M6.3 5.69a.942.942 0 0 1-.28-.7c0-.28.09-.52.28-.7.19-.18.42-.28.7-.28.28 0 .52.09.7.28.18.19.28.42.28.7 0 .28-.09.52-.28.7a1 1 0 0 1-.7.3c-.28 0-.52-.11-.7-.3zM8 7.99c-.02-.25-.11-.48-.31-.69-.2-.19-.42-.3-.69-.31H6c-.27.02-.48.13-.69.31-.2.2-.3.44-.31.69h1v3c.02.27.11.5.31.69.2.2.42.31.69.31h1c.27 0 .48-.11.69-.31.2-.19.3-.42.31-.69H8V7.98v.01zM7 2.3c-3.14 0-5.7 2.54-5.7 5.68 0 3.14 2.56 5.7 5.7 5.7s5.7-2.55 5.7-5.7c0-3.15-2.56-5.69-5.7-5.69v.01zM7 .98c3.86 0 7 3.14 7 7s-3.14 7-7 7-7-3.12-7-7 3.14-7 7-7z"})})}const b={icon:(0,c.jsx)(v,{}),title:(0,c.jsx)(i.A,{id:"theme.admonition.note",description:"The default label used for the Note admonition (:::note)",children:"note"})};function P(e){return(0,c.jsx)(f,{...b,...e,className:(0,a.A)("alert alert--secondary",e.className),children:e.children})}function x(e){return(0,c.jsx)("svg",{viewBox:"0 0 12 16",...e,children:(0,c.jsx)("path",{fillRule:"evenodd",d:"M6.5 0C3.48 0 1 2.19 1 5c0 .92.55 2.25 1 3 1.34 2.25 1.78 2.78 2 4v1h5v-1c.22-1.22.66-1.75 2-4 .45-.75 1-2.08 1-3 0-2.81-2.48-5-5.5-5zm3.64 7.48c-.25.44-.47.8-.67 1.11-.86 1.41-1.25 2.06-1.45 3.23-.02.05-.02.11-.02.17H5c0-.06 0-.13-.02-.17-.2-1.17-.59-1.83-1.45-3.23-.2-.31-.42-.67-.67-1.11C2.44 6.78 2 5.65 2 5c0-2.2 2.02-4 4.5-4 1.22 0 2.36.42 3.22 1.19C10.55 2.94 11 3.94 11 5c0 .66-.44 1.78-.86 2.48zM4 14h5c-.23 1.14-1.3 2-2.5 2s-2.27-.86-2.5-2z"})})}const g={icon:(0,c.jsx)(x,{}),title:(0,c.jsx)(i.A,{id:"theme.admonition.tip",description:"The default label used for the Tip admonition (:::tip)",children:"tip"})};function $(e){return(0,c.jsx)(f,{...g,...e,className:(0,a.A)("alert alert--success",e.className),children:e.children})}function y(e){return(0,c.jsx)("svg",{viewBox:"0 0 14 16",...e,children:(0,c.jsx)("path",{fillRule:"evenodd",d:"M7 2.3c3.14 0 5.7 2.56 5.7 5.7s-2.56 5.7-5.7 5.7A5.71 5.71 0 0 1 1.3 8c0-3.14 2.56-5.7 5.7-5.7zM7 1C3.14 1 0 4.14 0 8s3.14 7 7 7 7-3.14 7-7-3.14-7-7-7zm1 3H6v5h2V4zm0 6H6v2h2v-2z"})})}const j={icon:(0,c.jsx)(y,{}),title:(0,c.jsx)(i.A,{id:"theme.admonition.info",description:"The default label used for the Info admonition (:::info)",children:"info"})};function A(e){return(0,c.jsx)(f,{...j,...e,className:(0,a.A)("alert alert--info",e.className),children:e.children})}function C(e){return(0,c.jsx)("svg",{viewBox:"0 0 16 16",...e,children:(0,c.jsx)("path",{fillRule:"evenodd",d:"M8.893 1.5c-.183-.31-.52-.5-.887-.5s-.703.19-.886.5L.138 13.499a.98.98 0 0 0 0 1.001c.193.31.53.501.886.501h13.964c.367 0 .704-.19.877-.5a1.03 1.03 0 0 0 .01-1.002L8.893 1.5zm.133 11.497H6.987v-2.003h2.039v2.003zm0-3.004H6.987V5.987h2.039v4.006z"})})}const M={icon:(0,c.jsx)(C,{}),title:(0,c.jsx)(i.A,{id:"theme.admonition.warning",description:"The default label used for the Warning admonition (:::warning)",children:"warning"})};function S(e){return(0,c.jsx)("svg",{viewBox:"0 0 12 16",...e,children:(0,c.jsx)("path",{fillRule:"evenodd",d:"M5.05.31c.81 2.17.41 3.38-.52 4.31C3.55 5.67 1.98 6.45.9 7.98c-1.45 2.05-1.7 6.53 3.53 7.7-2.2-1.16-2.67-4.52-.3-6.61-.61 2.03.53 3.33 1.94 2.86 1.39-.47 2.3.53 2.27 1.67-.02.78-.31 1.44-1.13 1.81 3.42-.59 4.78-3.42 4.78-5.56 0-2.84-2.53-3.22-1.25-5.61-1.52.13-2.03 1.13-1.89 2.75.09 1.08-1.02 1.8-1.86 1.33-.67-.41-.66-1.19-.06-1.78C8.18 5.31 8.68 2.45 5.05.32L5.03.3l.02.01z"})})}const F={icon:(0,c.jsx)(S,{}),title:(0,c.jsx)(i.A,{id:"theme.admonition.danger",description:"The default label used for the Danger admonition (:::danger)",children:"danger"})};const N={icon:(0,c.jsx)(C,{}),title:(0,c.jsx)(i.A,{id:"theme.admonition.caution",description:"The default label used for the Caution admonition (:::caution)",children:"caution"})};const B={...{note:P,tip:$,info:A,warning:function(e){return(0,c.jsx)(f,{...M,...e,className:(0,a.A)("alert alert--warning",e.className),children:e.children})},danger:function(e){return(0,c.jsx)(f,{...F,...e,className:(0,a.A)("alert alert--danger",e.className),children:e.children})}},...{secondary:e=>(0,c.jsx)(P,{title:"secondary",...e}),important:e=>(0,c.jsx)(A,{title:"important",...e}),success:e=>(0,c.jsx)($,{title:"success",...e}),caution:function(e){return(0,c.jsx)(f,{...N,...e,className:(0,a.A)("alert alert--warning",e.className),children:e.children})}}};function E(e){const t=s(e),n=(r=t.type,B[r]||(console.warn(`No admonition component found for admonition type "${r}". Using Info as fallback.`),B.info));var r;return(0,c.jsx)(n,{...t})}},69623(e,t,n){n.d(t,{A:()=>f});var r=n(96540),c=n(34164),s=n(63427),a=n(92303),i=n(41422);const o="details_lb9f",l="isBrowser_bmU9",d="collapsibleContent_i85q";var u=n(74848);function h(e){return!!e&&("SUMMARY"===e.tagName||h(e.parentElement))}function m(e,t){return!!e&&(e===t||m(e.parentElement,t))}function p({summary:e,children:t,...n}){(0,s.A)().collectAnchor(n.id);const p=(0,a.A)(),k=(0,r.useRef)(null),{collapsed:f,setCollapsed:v}=(0,i.u)({initialState:!n.open}),[b,P]=(0,r.useState)(n.open),x=r.isValidElement(e)?e:(0,u.jsx)("summary",{children:e??"Details"});return(0,u.jsxs)("details",{...n,ref:k,open:b,"data-collapsed":f,className:(0,c.A)(o,p&&l,n.className),onMouseDown:e=>{h(e.target)&&e.detail>1&&e.preventDefault()},onClick:e=>{e.stopPropagation();const t=e.target;h(t)&&m(t,k.current)&&(e.preventDefault(),f?(v(!1),P(!0)):v(!0))},children:[x,(0,u.jsx)(i.N,{lazy:!1,collapsed:f,onCollapseTransitionEnd:e=>{v(e),P(!e)},children:(0,u.jsx)("div",{className:d,children:t})})]})}const k="details_b_Ee";function f({...e}){return(0,u.jsx)(p,{...e,className:(0,c.A)("alert alert--info",k,e.className)})}},21186(e,t,n){n.d(t,{A:()=>u});n(96540);var r=n(57390),c=n(27653),s=n(69623),a=n(28774),i=n(21312),o=n(84146),l=n(44349),d=n(74848);const u=({method:e,certPath:t,certDisplayName:n,caDisplayName:u})=>{const h="openssl"===e,m=h?`${l.M.kubernetesBaseFolderPath.value}/openssl/cert-report.sh ${t}`:"kubeadm certs check-expiration",p=h?(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(i.A,{id:"cert.dependsOnSections",children:"\u0414\u0430\u043d\u043d\u044b\u0439 \u0440\u0430\u0437\u0434\u0435\u043b \u0437\u0430\u0432\u0438\u0441\u0438\u0442 \u043e\u0442 \u0441\u043b\u0435\u0434\u0443\u044e\u0449\u0438\u0445 \u0440\u0430\u0437\u0434\u0435\u043b\u043e\u0432:"}),(0,d.jsx)("ul",{children:(0,d.jsx)("li",{children:(0,d.jsx)(a.A,{to:"/tech-docs/kubernetes/certificates/examination/all-examination",children:"SSL Certificate Check"})})})]}):(0,d.jsx)(i.A,{id:"cert.kubeadmLimitation",children:"\u0414\u0430\u043d\u043d\u0430\u044f \u043a\u043e\u043c\u0430\u043d\u0434\u0430 \u043d\u0435 \u0441\u043f\u043e\u0441\u043e\u0431\u043d\u0430 \u043e\u0442\u043e\u0431\u0440\u0430\u0436\u0430\u0442\u044c \u0441\u0442\u0430\u0442\u0443\u0441 \u043a\u043e\u043d\u043a\u0440\u0435\u0442\u043d\u043e\u0433\u043e \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442\u0430, \u0442\u043e\u043b\u044c\u043a\u043e \u0441\u043f\u0438\u0441\u043e\u043a \u0434\u043e\u0441\u0442\u0443\u043f\u043d\u044b\u0445."}),k=o.A`
    CERTIFICATE                EXPIRES                  RESIDUAL TIME   CERTIFICATE AUTHORITY   EXTERNALLY MANAGED
    ${n.padEnd(27)}Oct 22, 2025 22:06 UTC   364d            ${(u??"").padEnd(24)}no
  `;return(0,d.jsxs)(s.A,{className:"custom-blue-block",summary:(0,d.jsx)("summary",{children:(0,i.T)({id:"cert.checkReadiness",message:"\u041f\u0440\u043e\u0432\u0435\u0440\u043a\u0430 \u0433\u043e\u0442\u043e\u0432\u043d\u043e\u0441\u0442\u0438 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442\u0430"})}),children:[(0,d.jsx)(c.A,{type:"warning",title:(0,i.T)({id:"common.attention",message:"\u041e\u0431\u0440\u0430\u0442\u0438\u0442\u0435 \u0432\u043d\u0438\u043c\u0430\u043d\u0438\u0435"}),children:p}),(0,d.jsx)(r.A,{language:"bash",children:m}),(0,d.jsx)(c.A,{type:"note",title:(0,i.T)({id:"common.commandOutput",message:"\u0412\u044b\u0432\u043e\u0434 \u043a\u043e\u043c\u0430\u043d\u0434\u044b"}),children:(0,d.jsx)(r.A,{language:"bash",children:k})})]})}},65742(e,t,n){var r=n(44349);const c={etcdCA:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/etcd/ca.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/etcd/ca.crt`,csrPath:"",crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/etcd-ca.conf`,keySize:"2048",cname:"etcd-ca"},kubernetesCA:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/ca.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/ca.crt`,csrPath:"",crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/ca.conf`,keySize:"2048",cname:"kubernetes"},frontProxyCA:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/front-proxy-ca.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/front-proxy-ca.crt`,csrPath:"",crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/front-proxy-ca.conf`,keySize:"2048",cname:"front-proxy-ca"},kubernetesControllerManagerClient:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/kubeconfig/controller-manager-client-key.pem`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/kubeconfig/controller-manager-client.pem`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/controller-manager-client.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/controller-manager-client.conf`,keySize:"2048",cname:"system:kube-controller-manager"},kubernetesControllerManagerServer:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/controller-manager-server.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/controller-manager-server.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/controller-manager-server.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/controller-manager-server.conf`,keySize:"2048",cname:"system:kube-controller-manager-server"},etcdClient:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/etcd/healthcheck-client.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/etcd/healthcheck-client.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/etcd-client.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/healthcheck-client.conf`,keySize:"2048",cname:"kube-etcd-healthcheck-client"},etcdServer:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/etcd/server.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/etcd/server.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/etcd-server.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/etcd-server.conf`,keySize:"2048",cname:""},etcdPeer:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/etcd/peer.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/etcd/peer.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/etcd-peer.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/etcd-peer.conf`,keySize:"2048",cname:""},kubernetesKubeletClient:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/apiserver-kubelet-client.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/apiserver-kubelet-client.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/apiserver-kubelet-client.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/apiserver-kubelet-client.conf`,keySize:"2048",cname:"kube-apiserver-kubelet-client"},kubernetesFrontProxyClient:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/front-proxy-client.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/front-proxy-client.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/front-proxy-client.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/front-proxy-client.conf`,keySize:"2048",cname:"front-proxy-client"},kubernetesRbacProxyServer:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/rbac-proxy-server.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/rbac-proxy-server.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/rbac-proxy-server.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/rbac-proxy-server.conf`,keySize:"2048",cname:"system:kube-rbac-proxy"},kubernetesRbacProxyClient:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/rbac-proxy-client.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/rbac-proxy-client.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/rbac-proxy-client.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/rbac-proxy-client.conf`,keySize:"2048",cname:"system:kube-rbac-proxy"},kubernetesEtcdClient:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/apiserver-etcd-client.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/apiserver-etcd-client.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/apiserver-etcd-client.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/apiserver-etcd-client.conf`,keySize:"2048",cname:"kube-apiserver-etcd-client"},kubernetesServer:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/apiserver.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/apiserver.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/apiserver.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/apiserver.conf`,keySize:"2048",cname:"kube-apiserver"},kubernetesSuperAdminClient:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/kubeconfig/super-admin.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/kubeconfig/super-admin.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/super-admin.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/super-admin.conf`,keySize:"2048",cname:"kubernetes-super-admin"},kubernetesAdminClient:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/kubeconfig/admin.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/kubeconfig/admin.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/admin.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/admin.conf`,keySize:"2048",cname:"kubernetes-admin"},kubernetesSA:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/sa.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/sa.pub`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubeletClient:{keyPath:`${r.M.kuberneteKubeletFolderPath.value}/pki/kubelet-client-key.pem`,crtPath:`${r.M.kuberneteKubeletFolderPath.value}/pki/kubelet-client.pem`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/kubelet-client.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/kubelet-client.conf`,keySize:"2048",cname:""},kubeletServer:{keyPath:`${r.M.kuberneteKubeletFolderPath.value}/pki/kubelet-server-key.pem`,crtPath:`${r.M.kuberneteKubeletFolderPath.value}/pki/kubelet-server.pem`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/kubelet-server.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/kubelet-server.conf`,keySize:"2048",cname:""},kubeletCurrentClient:{keyPath:"",crtPath:`${r.M.kuberneteKubeletFolderPath.value}/pki/kubelet-client-current.pem`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubeletNowClient:{keyPath:"",crtPath:`${r.M.kuberneteKubeletFolderPath.value}/pki/kubelet-client-$(date '+%Y-%m-%d-%H-%M-%S').pem`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubeletCurrentServer:{keyPath:"",crtPath:`${r.M.kuberneteKubeletFolderPath.value}/pki/kubelet-server-current.pem`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubeletNowServer:{keyPath:"",crtPath:`${r.M.kuberneteKubeletFolderPath.value}/pki/kubelet-server-$(date '+%Y-%m-%d-%H-%M-%S').pem`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubernetesSchedulerClient:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/kubeconfig/scheduler-client-key.pem`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/kubeconfig/scheduler-client.pem`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/scheduler-client.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/scheduler-client.conf`,keySize:"2048",cname:"system:kube-scheduler"},kubernetesSchedulerServer:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/scheduler-server.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/scheduler-server.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/scheduler-server.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/scheduler-server.conf`,keySize:"2048",cname:"system:kube-scheduler-server"}};n.d(t,["$",0,c])}}]);