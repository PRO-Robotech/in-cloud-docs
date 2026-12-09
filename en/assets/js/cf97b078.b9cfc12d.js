"use strict";(Array.isArray(globalThis.webpackChunkdocumentation)?globalThis.webpackChunkdocumentation:globalThis.webpackChunkdocumentation=[]).push([[5687],{1420(e,t,r){r.r(t),r.d(t,{assets:()=>h,contentTitle:()=>i,default:()=>m,frontMatter:()=>o,metadata:()=>s,toc:()=>u});const s=JSON.parse('{"id":"tech-docs/etcd/troubleshooting/restore/ThreeNodeK8s","title":"ThreeNodeK8s","description":"The restore script must be run on all three nodes. Environment variables also need to be prepared on each node before running.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/troubleshooting/restore/threeNodeK8sNEW.mdx","sourceDirName":"tech-docs/etcd/troubleshooting/restore","slug":"/tech-docs/etcd/troubleshooting/restore/ThreeNodeK8s","permalink":"/en/tech-docs/etcd/troubleshooting/restore/ThreeNodeK8s","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{"id":"ThreeNodeK8s"}}');var a=r(74848),d=r(28453),n=r(57390),l=r(84146),c=r(44349);r(9792),r(59804),r(95538),r(60437),r(65742),r(94203);const o={id:"ThreeNodeK8s"},i=void 0,h={},u=[];function p(e){const t={admonition:"admonition",li:"li",ol:"ol",p:"p",...(0,d.R)(),...e.components};return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(t.admonition,{title:"Note",type:"warning",children:(0,a.jsx)(t.p,{children:"The restore script must be run on all three nodes. Environment variables also need to be prepared on each node before running."})}),"\n",(0,a.jsx)("h4",{children:"Environment variables"}),"\n",(0,a.jsx)(n.A,{language:"bash",children:l.A`
    # General
    export NODE_NAME_1="master-1"; export NODE_IP_1="10.0.0.11"
    export NODE_NAME_2="master-2"; export NODE_IP_2="10.0.0.12"
    export NODE_NAME_3="master-3"; export NODE_IP_3="10.0.0.13"

    export S3_REGION=ru1
    export S3_ACCESS_KEY_ID=""
    export S3_SECRET_ACCESS_KEY=""
    export S3_ENDPOINT=https://example.com
    export S3_FORCE_PATH_STYLE=true
    export S3_BUCKET=etcd-backups
    export S3_PREFIX=cluster-name

  `}),"\n",(0,a.jsxs)(t.ol,{children:["\n",(0,a.jsx)(t.li,{children:"Run the restore script created in section 5.1.1.2"}),"\n"]}),"\n",(0,a.jsx)(n.A,{language:"bash",children:l.A`
    bash ${c.M.kubernetesBaseFolderPath.value}/etcd/backup/restore.sh
  `}),"\n",(0,a.jsxs)(t.ol,{start:"2",children:["\n",(0,a.jsx)(t.li,{children:"After successful script execution, positive output:"}),"\n"]}),"\n",(0,a.jsx)(n.A,{language:"bash",children:l.A`
    [2025-09-15 22:15:47] backup original manifest -> /etc/kubernetes/etcd/backup/etcd.yaml.orig-20250915
    [2025-09-15 22:15:47] move manifest to staging -> /etc/kubernetes/etcd/backup/etcd.yaml.staged
    [2025-09-15 22:15:47] run etcdbrctl restore (via container) -> /var/lib/etcd-restore-20250915
    europe-docker.pkg.dev/gardener-project/releases/gardener/etcdbrctl:v0.43.0:       resolved       |++++++++++++++++++++++++++++++++++++++|
    index-sha256:9dbab758cc0f945db50757a045251f4247a9fd3c99852397b5d6e174290dcf37:    exists         |++++++++++++++++++++++++++++++++++++++|
    manifest-sha256:21c0c5d2b3ffa80b1cd9721a11c1bd5a900cade17cd9cacd0df743bdfa991d12: exists         |++++++++++++++++++++++++++++++++++++++|
    layer-sha256:473d8557b1b27974f7dc7c4b4e1a209df0e27e8cae1e3e33b7bb45c969b6fc7e:    done           |++++++++++++++++++++++++++++++++++++++|
    layer-sha256:5664b15f108bf9436ce3312090a767300800edbbfd4511aa1a6d64357024d5dd:    done           |++++++++++++++++++++++++++++++++++++++|
    layer-sha256:354595d008e6afb16261ec6a1220e8aff0decf76852719ea123b3d8f18941eae:    done           |++++++++++++++++++++++++++++++++++++++|
    config-sha256:ed587eaf7ad70ea8f13eea9f494a10ea62174b2007e9385ec74bdea625c334e1:   done           |++++++++++++++++++++++++++++++++++++++|
    layer-sha256:b6824ed73363f94b3b2b44084c51c31bc32af77a96861d49e16f91e3ab6bed71:    done           |++++++++++++++++++++++++++++++++++++++|
    layer-sha256:27be814a09ebd97fac6fb7b82d19f117185e90601009df3fbab6f442f85cd6b3:    done           |++++++++++++++++++++++++++++++++++++++|
    layer-sha256:1c56d6035a42c0a75d79cc88acf6c9d4104343639f19b8262b520c449731445d:    done           |++++++++++++++++++++++++++++++++++++++|
    layer-sha256:4aa0ea1413d37a58615488592a0b827ea4b2e48fa5a77cf707d0e35f025e613f:    done           |++++++++++++++++++++++++++++++++++++++|
    layer-sha256:7c12895b777bcaa8ccae0605b4de635b68fc32d60fa08f421dc3818bf55ee212:    done           |++++++++++++++++++++++++++++++++++++++|
    layer-sha256:e33bce57de289fffd2380f73997dfb7e1ec193877904bed99f28c715d071fdc4:    done           |++++++++++++++++++++++++++++++++++++++|
    layer-sha256:9ef7d74bdfdf3c517b28bd694a9159e94e5f53ff1ca87b39f8ca1ac0be2ed317:    done           |++++++++++++++++++++++++++++++++++++++|
    layer-sha256:33e068de264953dfdc9f9ada207e76b61159721fd64a4820b320d05133a55fb8:    done           |++++++++++++++++++++++++++++++++++++++|
    layer-sha256:9112d77ee5b16873acaa186b816c3c61f5f8eba40730e729e9614a27f40211e0:    done           |++++++++++++++++++++++++++++++++++++++|
    elapsed: 0.9 s                                                                    total:   0.0 B (0.0 B/s)
    unpacking linux/amd64 sha256:9dbab758cc0f945db50757a045251f4247a9fd3c99852397b5d6e174290dcf37...
    done: 16.795957ms
    time="2025-09-15T22:15:48Z" level=info msg="Finding latest set of snapshot to recover from..."
    time="2025-09-15T22:15:48Z" level=info msg="Bucket versioning is not found to be enabled."
    time="2025-09-15T22:15:48Z" level=info msg="Creating temporary directory default.restoration.tmp for persisting full and delta snapshots locally." actor=restorer
    time="2025-09-15T22:15:48Z" level=info msg="Restoring from base snapshot: Full-00000000-00424681-1757974467.gz" actor=restorer
    time="2025-09-15T22:15:48Z" level=info msg="start decompressing the snapshot with gzip compressionPolicy" actor=de-compressor
    time="2025-09-15T22:15:50Z" level=info msg="Fetched the snapshot from the object store in 1.680048616 seconds" actor=restorer
    time="2025-09-15T22:15:50Z" level=info msg="Successfully fetched and saved data of the base snapshot in 1.680048616 seconds [CompressionPolicy:gzip]" actor=restorer
    {"level":"info","ts":1757974550.407757,"caller":"snapshot/v3_snapshot.go:306","msg":"restoring snapshot","path":"default.restoration.tmp/snapshot-3632706098.db","wal-dir":"/var/etcd/restore/member/wal","data-dir":"/var/etcd/restore","snap-dir":"/var/etcd/restore/member/snap"}
    {"level":"info","ts":1757974552.6158156,"caller":"mvcc/kvstore.go:417","msg":"restored last compact revision","meta-bucket-name":"meta","meta-bucket-name-key":"finishedCompactRev","restored-compact-revision":416712}
    {"level":"info","ts":1757974552.7440662,"caller":"membership/cluster.go:395","msg":"added member","cluster-id":"a440bb4fb07040e6","local-member-id":"0","added-peer-id":"4a327bad03efe02d","added-peer-peer-urls":["https://10.16.0.4:2380"]}
    {"level":"info","ts":1757974552.7443075,"caller":"membership/cluster.go:395","msg":"added member","cluster-id":"a440bb4fb07040e6","local-member-id":"0","added-peer-id":"711fe66f5ed3f099","added-peer-peer-urls":["https://10.16.0.5:2380"]}
    {"level":"info","ts":1757974552.7443626,"caller":"membership/cluster.go:395","msg":"added member","cluster-id":"a440bb4fb07040e6","local-member-id":"0","added-peer-id":"d4bc596dd8b92f8e","added-peer-peer-urls":["https://10.16.0.3:2380"]}
    {"level":"info","ts":1757974552.7520623,"caller":"snapshot/v3_snapshot.go:326","msg":"restored snapshot","path":"default.restoration.tmp/snapshot-3632706098.db","wal-dir":"/var/etcd/restore/member/wal","data-dir":"/var/etcd/restore","snap-dir":"/var/etcd/restore/member/snap"}
    time="2025-09-15T22:15:52Z" level=info msg="Successfully restored from base snapshot: Full-00000000-00424681-1757974467.gz" actor=restorer
    time="2025-09-15T22:15:52Z" level=info msg="No delta snapshots present over base snapshot." actor=restorer
    time="2025-09-15T22:15:52Z" level=info msg="Successfully restored the etcd data directory."
    [2025-09-15 22:15:52] patch staged manifest hostPath to /var/lib/etcd-restore-20250915
    [2025-09-15 22:15:53] return manifest to manifests/
    [2025-09-15 22:15:53] done; original manifest backup: /etc/kubernetes/etcd/backup/etcd.yaml.orig-20250915

  `}),"\n",(0,a.jsxs)(t.ol,{start:"4",children:["\n",(0,a.jsx)(t.li,{children:"Check the ETCD cluster status using the commands:"}),"\n"]}),"\n",(0,a.jsx)(n.A,{language:"bash",children:l.A`
    etcdctl --endpoints=$(etcdctlMembers) endpoint status -w table
  `}),"\n",(0,a.jsx)(n.A,{language:"bash",children:l.A`
    +------------------------+------------------+---------+---------+-----------+------------+-----------+------------+--------------------+--------+
    |        ENDPOINT        |        ID        | VERSION | DB SIZE | IS LEADER | IS LEARNER | RAFT TERM | RAFT INDEX | RAFT APPLIED INDEX | ERRORS |
    +------------------------+------------------+---------+---------+-----------+------------+-----------+------------+--------------------+--------+
    | https://10.16.0.3:2379 | d4bc596dd8b92f8e |  3.5.12 |  133 MB |     false |      false |         3 |    2301973 |            2301973 |        |
    | https://10.16.0.4:2379 | 710bdf7e445d9872 |  3.5.12 |  133 MB |      true |      false |         3 |    2301975 |            2301975 |        |
    | https://10.16.0.5:2379 | 7da50acd64535d83 |  3.5.12 |  133 MB |     false |      false |         3 |    2301975 |            2301975 |        |
    +------------------------+------------------+---------+---------+-----------+------------+-----------+------------+--------------------+--------+
  `})]})}function m(e={}){const{wrapper:t}={...(0,d.R)(),...e.components};return t?(0,a.jsx)(t,{...e,children:(0,a.jsx)(p,{...e})}):p(e)}},94203(e,t,r){r.d(t,{ij:()=>ee,dS:()=>se,iJ:()=>J,hy:()=>te,YX:()=>Q,xz:()=>re,vF:()=>ae});var s={};r.r(s),r.d(s,{Input1:()=>k,Master1ETCDArgs:()=>P,Master2ETCDArgs:()=>j,Master3ETCDArgs:()=>D,Output1:()=>g,Provider:()=>b,useContextHook:()=>E});var a={};r.r(a),r.d(a,{Input1:()=>_,Master1ETCDArgs:()=>y,Master2ETCDArgs:()=>M,Master3ETCDArgs:()=>O,Output1:()=>T,Provider:()=>f,useContextHook:()=>S});var d={};r.r(d),r.d(d,{Input1:()=>I,Master1ETCDArgs:()=>B,Master2ETCDArgs:()=>z,Master3ETCDArgs:()=>U,Output1:()=>K,Provider:()=>F,useContextHook:()=>w});var n={};r.r(n),r.d(n,{Master:()=>Y});var l={};r.r(l),r.d(l,{Master:()=>G});var c={};r.r(c),r.d(c,{Master:()=>V});var o={};r.r(o),r.d(o,{Master:()=>W});var i=r(96540),h=r(71635),u=r(71513),p=r(57390),m=r(84146),x=r(65742),N=r(285),$=r(95538),A=r(74848);const v=(0,i.createContext)(void 0),b=({children:e})=>{const[t,r]=(0,i.useState)(""),[s,a]=(0,i.useState)(""),[d,n]=(0,i.useState)(""),[l,c]=(0,i.useState)(""),[o,h]=(0,i.useState)(""),[u,p]=(0,i.useState)(""),[m,x]=(0,i.useState)(""),[N,$]=(0,i.useState)(""),[b,E]=(0,i.useState)(""),[k,g]=(0,i.useState)(""),[P,j]=(0,i.useState)(""),[D,C]=(0,i.useState)(""),[f,S]=(0,i.useState)(""),[_,T]=(0,i.useState)("");return(0,A.jsx)(v.Provider,{value:{testNamespace:t,setTestNamespace:r,testPodName:s,setTestPodName:a,nodeName1:d,setNodeName1:n,nodeName2:l,setNodeName2:c,nodeName3:o,setNodeName3:h,nodeAddress1:u,setNodeAddress1:p,nodeAddress2:m,setNodeAddress2:x,nodeAddress3:N,setNodeAddress3:$,k8sNodeAddress1:b,setK8sNodeAddress1:E,k8sNodeAddress2:k,setK8sNodeAddress2:g,k8sNodeAddress3:P,setK8sNodeAddress3:j,clientPort:D,setClientPort:C,peerPort:f,setPeerPort:S,nodeUser:_,setNodeUser:T},children:e})},E=()=>{const e=(0,i.useContext)(v);if(!e)throw new Error("useContextHook must be used within Provider");return e},k=()=>{const{testNamespace:e,setTestNamespace:t,testPodName:r,setTestPodName:s,nodeName1:a,setNodeName1:d,nodeName2:n,setNodeName2:l,nodeName3:c,setNodeName3:o,nodeAddress1:i,setNodeAddress1:p,nodeAddress2:m,setNodeAddress2:x,nodeAddress3:N,setNodeAddress3:$,k8sNodeAddress1:v,setK8sNodeAddress1:b,k8sNodeAddress2:k,setK8sNodeAddress2:g,k8sNodeAddress3:P,setK8sNodeAddress3:j,clientPort:D,setClientPort:C,peerPort:f,setPeerPort:S,nodeUser:_,setNodeUser:T}=E();return(0,A.jsxs)(h.A,{vertical:!0,gap:"small",children:[(0,A.jsx)(u.A,{placeholder:"testNamespace",value:e,onChange:e=>t(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"testPodName",value:r,onChange:e=>s(e.target.value)}),"First, set the variables:",(0,A.jsx)(u.A,{placeholder:"ETCD cluster node 1 name",value:a,onChange:e=>d(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"ETCD cluster node 2 name",value:n,onChange:e=>l(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"ETCD cluster node 3 name",value:c,onChange:e=>o(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"ETCD cluster node 1 IP address",value:i,onChange:e=>p(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"ETCD cluster node 2 IP address",value:m,onChange:e=>x(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"ETCD cluster node 3 IP address",value:N,onChange:e=>$(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"K8s cluster node 1 IP address",value:v,onChange:e=>b(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"K8s cluster node 2 IP address",value:k,onChange:e=>g(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"K8s cluster node 3 IP address",value:P,onChange:e=>j(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"ETCD cluster client connection port",value:D,onChange:e=>C(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"ETCD cluster inter-node connection port",value:f,onChange:e=>S(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"Username for SSH connection to K8s cluster nodes",value:_,onChange:e=>T(e.target.value)})]})},g=()=>{const{nodeName1:e,nodeName2:t,nodeName3:r,nodeAddress1:s,nodeAddress2:a,nodeAddress3:d,k8sNodeAddress1:n,k8sNodeAddress2:l,k8sNodeAddress3:c,clientPort:o,peerPort:i,nodeUser:u}=E();return(0,A.jsx)(h.A,{vertical:!0,gap:"small",children:(0,A.jsx)(p.A,{language:"bash",children:m.A`
          export ETCD_NODE_NAME_1=${e}
          export ETCD_NODE_NAME_2=${t}
          export ETCD_NODE_NAME_3=${r}
          export ETCD_NODE_ADDRESS=${s}
          export ETCD_NODE_ADDRESS=${a}
          export ETCD_NODE_ADDRESS=${d}
          export K8S_NODE_ADDRESS_1=${n}
          export K8S_NODE_ADDRESS_1=${l}
          export K8S_NODE_ADDRESS_1=${c}
          export ETCD_CLIENT_PORT=${o}
          export ETCD_PEER_PORT=${i}
          export K8S_NODE_USERNAME=${u}
          `})})},P=()=>{const{nodeName1:e,nodeAddress1:t,clientPort:r}=E();return(0,A.jsx)(h.A,{vertical:!0,gap:"small",children:(0,A.jsx)(p.A,{language:"bash",children:m.A`
          --advertise-client-urls=https://${t}:${r}
          --cert-file=${x.$.etcdServer.crtPath}
          --client-cert-auth=true
          --data-dir=${$.D.dataDir.value}
          --key-file=${x.$.etcdServer.keyPath}
          --listen-client-urls=https://127.0.0.1:${N.h.etcdServer.portNumber},https://${t}:${r}
          --listen-metrics-urls=http://0.0.0.0:${N.h.etcdMetricServer.portNumber}
          --listen-peer-urls=https://${t}:${N.h.etcdPeer.portNumber}
          --name=${e}
          --peer-cert-file=${x.$.etcdPeer.crtPath}
          --peer-client-cert-auth=true
          --peer-key-file=${x.$.etcdPeer.keyPath}
          --peer-trusted-ca-file=${x.$.etcdCA.crtPath}
          --trusted-ca-file=${x.$.etcdCA.keyPath}
        `})})},j=()=>{const{nodeName1:e,nodeAddress1:t,nodeName2:r,nodeAddress2:s,clientPort:a}=E();return(0,A.jsx)(h.A,{vertical:!0,gap:"small",children:(0,A.jsx)(p.A,{language:"bash",children:m.A`
          --advertise-client-urls=https://${s}:${a}
          --cert-file=${x.$.etcdServer.crtPath}
          --client-cert-auth=true
          --data-dir=${$.D.dataDir.value}
          --initial-advertise-peer-urls=https://${s}:${N.h.etcdPeer.portNumber}
          --initial-cluster=${e}=https://${t}:${N.h.etcdPeer.portNumber},${r}=https://${s}:${N.h.etcdPeer.portNumber}
          --key-file=${x.$.etcdServer.keyPath}
          --listen-client-urls=https://127.0.0.1:${N.h.etcdServer.portNumber},https://${s}:${a}
          --listen-metrics-urls=http://0.0.0.0:${N.h.etcdMetricServer.portNumber}
          --listen-peer-urls=https://${s}:${N.h.etcdPeer.portNumber}
          --name=${r}
          --peer-cert-file=${x.$.etcdPeer.crtPath}
          --peer-client-cert-auth=true
          --peer-key-file=${x.$.etcdPeer.keyPath}
          --peer-trusted-ca-file=${x.$.etcdCA.crtPath}
          --trusted-ca-file=${x.$.etcdCA.keyPath}
        `})})},D=()=>{const{nodeName1:e,nodeAddress1:t,nodeName2:r,nodeAddress2:s,nodeName3:a,nodeAddress3:d,clientPort:n}=E();return(0,A.jsx)(h.A,{vertical:!0,gap:"small",children:(0,A.jsx)(p.A,{language:"bash",children:m.A`
          --advertise-client-urls=https://${d}:${n}
          --cert-file=${x.$.etcdServer.crtPath}
          --client-cert-auth=true
          --data-dir=${$.D.dataDir.value}
          --initial-advertise-peer-urls=https://${d}:${N.h.etcdPeer.portNumber}
          --initial-cluster=${e}=https://${t}:${N.h.etcdPeer.portNumber},${r}=https://${s}:${N.h.etcdPeer.portNumber},${a}=https://${d}:${N.h.etcdPeer.portNumber}
          --key-file=${x.$.etcdServer.keyPath}
          --listen-client-urls=https://127.0.0.1:${N.h.etcdServer.portNumber},https://${d}:${n}
          --listen-metrics-urls=http://0.0.0.0:${N.h.etcdMetricServer.portNumber}
          --listen-peer-urls=https://${d}:${N.h.etcdPeer.portNumber}
          --name=${a}
          --peer-cert-file=${x.$.etcdPeer.crtPath}
          --peer-client-cert-auth=true
          --peer-key-file=${x.$.etcdPeer.keyPath}
          --peer-trusted-ca-file=${x.$.etcdCA.crtPath}
          --trusted-ca-file=${x.$.etcdCA.keyPath}
        `})})},C=(0,i.createContext)(void 0),f=({children:e})=>{const[t,r]=(0,i.useState)(""),[s,a]=(0,i.useState)(""),[d,n]=(0,i.useState)("etcd-main-1"),[l,c]=(0,i.useState)("etcd-main-2"),[o,h]=(0,i.useState)("etcd-main-3"),[u,p]=(0,i.useState)("10.10.10.3"),[m,x]=(0,i.useState)("10.10.10.4"),[N,$]=(0,i.useState)("10.10.10.5"),[v,b]=(0,i.useState)("10.10.10.3"),[E,k]=(0,i.useState)("10.10.10.4"),[g,P]=(0,i.useState)("10.10.10.5"),[j,D]=(0,i.useState)("2379"),[f,S]=(0,i.useState)("2380"),[_,T]=(0,i.useState)("admin");return(0,A.jsx)(C.Provider,{value:{testNamespace:t,setTestNamespace:r,testPodName:s,setTestPodName:a,nodeName1:d,setNodeName1:n,nodeName2:l,setNodeName2:c,nodeName3:o,setNodeName3:h,nodeAddress1:u,setNodeAddress1:p,nodeAddress2:m,setNodeAddress2:x,nodeAddress3:N,setNodeAddress3:$,k8sNodeAddress1:v,setK8sNodeAddress1:b,k8sNodeAddress2:E,setK8sNodeAddress2:k,k8sNodeAddress3:g,setK8sNodeAddress3:P,clientPort:j,setClientPort:D,peerPort:f,setPeerPort:S,nodeUser:_,setNodeUser:T},children:e})},S=()=>{const e=(0,i.useContext)(C);if(!e)throw new Error("useContextHook must be used within Provider");return e},_=()=>{const{testNamespace:e,setTestNamespace:t,testPodName:r,setTestPodName:s,nodeName1:a,setNodeName1:d,nodeName2:n,setNodeName2:l,nodeName3:c,setNodeName3:o,nodeAddress1:i,setNodeAddress1:p,nodeAddress2:m,setNodeAddress2:x,nodeAddress3:N,setNodeAddress3:$,k8sNodeAddress1:v,setK8sNodeAddress1:b,k8sNodeAddress2:E,setK8sNodeAddress2:k,k8sNodeAddress3:g,setK8sNodeAddress3:P,clientPort:j,setClientPort:D,peerPort:C,setPeerPort:f,nodeUser:_,setNodeUser:T}=S();return(0,A.jsxs)(h.A,{vertical:!0,gap:"small",children:[(0,A.jsx)(u.A,{placeholder:"testNamespace",value:e,onChange:e=>t(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"testPodName",value:r,onChange:e=>s(e.target.value)}),"First, set the variables:",(0,A.jsx)(u.A,{placeholder:"nodeName1",value:a,onChange:e=>d(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"nodeName2",value:n,onChange:e=>l(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"nodeName3",value:c,onChange:e=>o(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"nodeAddress1",value:i,onChange:e=>p(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"nodeAddress2",value:m,onChange:e=>x(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"nodeAddress3",value:N,onChange:e=>$(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"k8sNodeAddress1",value:v,onChange:e=>b(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"k8sNodeAddress2",value:E,onChange:e=>k(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"k8sNodeAddress3",value:g,onChange:e=>P(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"clientPort",value:j,onChange:e=>D(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"peerPort",value:C,onChange:e=>f(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"nodeUser",value:_,onChange:e=>T(e.target.value)})]})},T=()=>{const{nodeName1:e,nodeName2:t,nodeName3:r,nodeAddress1:s,nodeAddress2:a,nodeAddress3:d,k8sNodeAddress1:n,k8sNodeAddress2:l,k8sNodeAddress3:c,clientPort:o,peerPort:i,nodeUser:u}=S();return(0,A.jsx)(h.A,{vertical:!0,gap:"small",children:(0,A.jsx)(p.A,{language:"bash",children:m.A`
          export ETCD_NODE_NAME_1=${e}
          export ETCD_NODE_NAME_2=${t}
          export ETCD_NODE_NAME_3=${r}
          export ETCD_NODE_ADDRESS=${s}
          export ETCD_NODE_ADDRESS=${a}
          export ETCD_NODE_ADDRESS=${d}
          export K8S_NODE_ADDRESS_1=${n}
          export K8S_NODE_ADDRESS_1=${l}
          export K8S_NODE_ADDRESS_1=${c}
          export ETCD_CLIENT_PORT=${o}
          export ETCD_PEER_PORT=${i}
          export K8S_NODE_USERNAME=${u}
          `})})},y=()=>{const{nodeName1:e,nodeAddress1:t,clientPort:r}=S();return(0,A.jsx)(h.A,{vertical:!0,gap:"small",children:(0,A.jsx)(p.A,{language:"bash",children:m.A`
          --advertise-client-urls=https://${t}:${r}
          --cert-file=${x.$.etcdServer.crtPath}
          --client-cert-auth=true
          --data-dir=${$.D.dataDir.value}
          --key-file=${x.$.etcdServer.keyPath}
          --listen-client-urls=https://127.0.0.1:${N.h.etcdServer.portNumber},https://${t}:${r}
          --listen-metrics-urls=http://0.0.0.0:${N.h.etcdMetricServer.portNumber}
          --listen-peer-urls=https://${t}:${N.h.etcdPeer.portNumber}
          --name=${e}
          --peer-cert-file=${x.$.etcdPeer.crtPath}
          --peer-client-cert-auth=true
          --peer-key-file=${x.$.etcdPeer.keyPath}
          --peer-trusted-ca-file=${x.$.etcdCA.crtPath}
          --trusted-ca-file=${x.$.etcdCA.keyPath}
        `})})},M=()=>{const{nodeName1:e,nodeAddress1:t,nodeName2:r,nodeAddress2:s,clientPort:a}=S();return(0,A.jsx)(h.A,{vertical:!0,gap:"small",children:(0,A.jsx)(p.A,{language:"bash",children:m.A`
          --advertise-client-urls=https://${s}:${a}
          --cert-file=${x.$.etcdServer.crtPath}
          --client-cert-auth=true
          --data-dir=${$.D.dataDir.value}
          --initial-advertise-peer-urls=https://${s}:${N.h.etcdPeer.portNumber}
          --initial-cluster=${e}=https://${t}:${N.h.etcdPeer.portNumber},${r}=https://${s}:${N.h.etcdPeer.portNumber}
          --key-file=${x.$.etcdServer.keyPath}
          --listen-client-urls=https://127.0.0.1:${N.h.etcdServer.portNumber},https://${s}:${a}
          --listen-metrics-urls=http://0.0.0.0:${N.h.etcdMetricServer.portNumber}
          --listen-peer-urls=https://${s}:${N.h.etcdPeer.portNumber}
          --name=${r}
          --peer-cert-file=${x.$.etcdPeer.crtPath}
          --peer-client-cert-auth=true
          --peer-key-file=${x.$.etcdPeer.keyPath}
          --peer-trusted-ca-file=${x.$.etcdCA.crtPath}
          --trusted-ca-file=${x.$.etcdCA.keyPath}
        `})})},O=()=>{const{nodeName1:e,nodeAddress1:t,nodeName2:r,nodeAddress2:s,nodeName3:a,nodeAddress3:d,clientPort:n}=S();return(0,A.jsx)(h.A,{vertical:!0,gap:"small",children:(0,A.jsx)(p.A,{language:"bash",children:m.A`
          --advertise-client-urls=https://${d}:${n}
          --cert-file=${x.$.etcdServer.crtPath}
          --client-cert-auth=true
          --data-dir=${$.D.dataDir.value}
          --initial-advertise-peer-urls=https://${d}:${N.h.etcdPeer.portNumber}
          --initial-cluster=${e}=https://${t}:${N.h.etcdPeer.portNumber},${r}=https://${s}:${N.h.etcdPeer.portNumber},${a}=https://${d}:${N.h.etcdPeer.portNumber}
          --key-file=${x.$.etcdServer.keyPath}
          --listen-client-urls=https://127.0.0.1:${N.h.etcdServer.portNumber},https://${d}:${n}
          --listen-metrics-urls=http://0.0.0.0:${N.h.etcdMetricServer.portNumber}
          --listen-peer-urls=https://${d}:${N.h.etcdPeer.portNumber}
          --name=${a}
          --peer-cert-file=${x.$.etcdPeer.crtPath}
          --peer-client-cert-auth=true
          --peer-key-file=${x.$.etcdPeer.keyPath}
          --peer-trusted-ca-file=${x.$.etcdCA.crtPath}
          --trusted-ca-file=${x.$.etcdCA.keyPath}
        `})})},R=(0,i.createContext)(void 0),F=({children:e})=>{const[t,r]=(0,i.useState)(""),[s,a]=(0,i.useState)(""),[d,n]=(0,i.useState)("etcd-main-1"),[l,c]=(0,i.useState)("etcd-main-2"),[o,h]=(0,i.useState)("etcd-main-3"),[u,p]=(0,i.useState)("10.10.10.3"),[m,x]=(0,i.useState)("10.10.10.4"),[N,$]=(0,i.useState)("10.10.10.5"),[v,b]=(0,i.useState)("10.10.10.3"),[E,k]=(0,i.useState)("10.10.10.4"),[g,P]=(0,i.useState)("10.10.10.5"),[j,D]=(0,i.useState)("2379"),[C,f]=(0,i.useState)("2380"),[S,_]=(0,i.useState)("admin");return(0,A.jsx)(R.Provider,{value:{testNamespace:t,setTestNamespace:r,testPodName:s,setTestPodName:a,nodeName1:d,setNodeName1:n,nodeName2:l,setNodeName2:c,nodeName3:o,setNodeName3:h,nodeAddress1:u,setNodeAddress1:p,nodeAddress2:m,setNodeAddress2:x,nodeAddress3:N,setNodeAddress3:$,k8sNodeAddress1:v,setK8sNodeAddress1:b,k8sNodeAddress2:E,setK8sNodeAddress2:k,k8sNodeAddress3:g,setK8sNodeAddress3:P,clientPort:j,setClientPort:D,peerPort:C,setPeerPort:f,nodeUser:S,setNodeUser:_},children:e})},w=()=>{const e=(0,i.useContext)(R);if(!e)throw new Error("useContextHook must be used within Provider");return e},I=()=>{const{testNamespace:e,setTestNamespace:t,testPodName:r,setTestPodName:s,nodeName1:a,setNodeName1:d,nodeName2:n,setNodeName2:l,nodeName3:c,setNodeName3:o,nodeAddress1:i,setNodeAddress1:p,nodeAddress2:m,setNodeAddress2:x,nodeAddress3:N,setNodeAddress3:$,k8sNodeAddress1:v,setK8sNodeAddress1:b,k8sNodeAddress2:E,setK8sNodeAddress2:k,k8sNodeAddress3:g,setK8sNodeAddress3:P,clientPort:j,setClientPort:D,peerPort:C,setPeerPort:f,nodeUser:S,setNodeUser:_}=w();return(0,A.jsxs)(h.A,{vertical:!0,gap:"small",children:[(0,A.jsx)(u.A,{placeholder:"testNamespace",value:e,onChange:e=>t(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"testPodName",value:r,onChange:e=>s(e.target.value)}),"First, set the variables:",(0,A.jsx)(u.A,{placeholder:"nodeName1",value:a,onChange:e=>d(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"nodeName2",value:n,onChange:e=>l(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"nodeName3",value:c,onChange:e=>o(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"nodeAddress1",value:i,onChange:e=>p(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"nodeAddress2",value:m,onChange:e=>x(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"nodeAddress3",value:N,onChange:e=>$(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"k8sNodeAddress1",value:v,onChange:e=>b(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"k8sNodeAddress2",value:E,onChange:e=>k(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"k8sNodeAddress3",value:g,onChange:e=>P(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"clientPort",value:j,onChange:e=>D(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"peerPort",value:C,onChange:e=>f(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"nodeUser",value:S,onChange:e=>_(e.target.value)})]})},K=()=>{const{nodeName1:e,nodeName2:t,nodeName3:r,nodeAddress1:s,nodeAddress2:a,nodeAddress3:d,k8sNodeAddress1:n,k8sNodeAddress2:l,k8sNodeAddress3:c,clientPort:o,peerPort:i,nodeUser:u}=w();return(0,A.jsx)(h.A,{vertical:!0,gap:"small",children:(0,A.jsx)(p.A,{language:"bash",children:m.A`
          export ETCD_NODE_NAME_1=${e}
          export ETCD_NODE_NAME_2=${t}
          export ETCD_NODE_NAME_3=${r}
          export ETCD_NODE_ADDRESS=${s}
          export ETCD_NODE_ADDRESS=${a}
          export ETCD_NODE_ADDRESS=${d}
          export K8S_NODE_ADDRESS_1=${n}
          export K8S_NODE_ADDRESS_1=${l}
          export K8S_NODE_ADDRESS_1=${c}
          export ETCD_CLIENT_PORT=${o}
          export ETCD_PEER_PORT=${i}
          export K8S_NODE_USERNAME=${u}
          `})})},B=()=>{const{nodeName1:e,nodeAddress1:t,clientPort:r}=w();return(0,A.jsx)(h.A,{vertical:!0,gap:"small",children:(0,A.jsx)(p.A,{language:"bash",children:m.A`
          --advertise-client-urls=https://${t}:${r}
          --cert-file=${x.$.etcdServer.crtPath}
          --client-cert-auth=true
          --data-dir=${$.D.dataDir.value}
          --key-file=${x.$.etcdServer.keyPath}
          --listen-client-urls=https://127.0.0.1:${N.h.etcdServer.portNumber},https://${t}:${r}
          --listen-metrics-urls=http://0.0.0.0:${N.h.etcdMetricServer.portNumber}
          --listen-peer-urls=https://${t}:${N.h.etcdPeer.portNumber}
          --name=${e}
          --peer-cert-file=${x.$.etcdPeer.crtPath}
          --peer-client-cert-auth=true
          --peer-key-file=${x.$.etcdPeer.keyPath}
          --peer-trusted-ca-file=${x.$.etcdCA.crtPath}
          --trusted-ca-file=${x.$.etcdCA.keyPath}
        `})})},z=()=>{const{nodeName1:e,nodeAddress1:t,nodeName2:r,nodeAddress2:s,clientPort:a}=w();return(0,A.jsx)(h.A,{vertical:!0,gap:"small",children:(0,A.jsx)(p.A,{language:"bash",children:m.A`
          --advertise-client-urls=https://${s}:${a}
          --cert-file=${x.$.etcdServer.crtPath}
          --client-cert-auth=true
          --data-dir=${$.D.dataDir.value}
          --initial-advertise-peer-urls=https://${s}:${N.h.etcdPeer.portNumber}
          --initial-cluster=${e}=https://${t}:${N.h.etcdPeer.portNumber},${r}=https://${s}:${N.h.etcdPeer.portNumber}
          --key-file=${x.$.etcdServer.keyPath}
          --listen-client-urls=https://127.0.0.1:${N.h.etcdServer.portNumber},https://${s}:${a}
          --listen-metrics-urls=http://0.0.0.0:${N.h.etcdMetricServer.portNumber}
          --listen-peer-urls=https://${s}:${N.h.etcdPeer.portNumber}
          --name=${r}
          --peer-cert-file=${x.$.etcdPeer.crtPath}
          --peer-client-cert-auth=true
          --peer-key-file=${x.$.etcdPeer.keyPath}
          --peer-trusted-ca-file=${x.$.etcdCA.crtPath}
          --trusted-ca-file=${x.$.etcdCA.keyPath}
        `})})},U=()=>{const{nodeName1:e,nodeAddress1:t,nodeName2:r,nodeAddress2:s,nodeName3:a,nodeAddress3:d,clientPort:n}=w();return(0,A.jsx)(h.A,{vertical:!0,gap:"small",children:(0,A.jsx)(p.A,{language:"bash",children:m.A`
          --advertise-client-urls=https://${d}:${n}
          --cert-file=${x.$.etcdServer.crtPath}
          --client-cert-auth=true
          --data-dir=${$.D.dataDir.value}
          --initial-advertise-peer-urls=https://${d}:${N.h.etcdPeer.portNumber}
          --initial-cluster=${e}=https://${t}:${N.h.etcdPeer.portNumber},${r}=https://${s}:${N.h.etcdPeer.portNumber},${a}=https://${d}:${N.h.etcdPeer.portNumber}
          --key-file=${x.$.etcdServer.keyPath}
          --listen-client-urls=https://127.0.0.1:${N.h.etcdServer.portNumber},https://${d}:${n}
          --listen-metrics-urls=http://0.0.0.0:${N.h.etcdMetricServer.portNumber}
          --listen-peer-urls=https://${d}:${N.h.etcdPeer.portNumber}
          --name=${a}
          --peer-cert-file=${x.$.etcdPeer.crtPath}
          --peer-client-cert-auth=true
          --peer-key-file=${x.$.etcdPeer.keyPath}
          --peer-trusted-ca-file=${x.$.etcdCA.crtPath}
          --trusted-ca-file=${x.$.etcdCA.keyPath}
        `})})};var L=r(65160),H=r(44349),q=r(9792),X=r(59804),Z=r(60437);const Y=()=>{const[e,t]=(0,i.useState)("etcd-in-cloud-k8s-sandbox-dev-csko-1-tcgzn-7plhz"),[r,s]=(0,i.useState)("etcd-in-cloud-k8s-sandbox-dev-csko-1-tcgzn-h9g49"),[a,d]=(0,i.useState)("etcd-in-cloud-k8s-sandbox-dev-csko-1-tcgzn-wps6k"),[n,l]=(0,i.useState)("in-cloud-k8s-sandbox-dev-csko-1-tcgzn-7plhz"),[c,o]=(0,i.useState)("in-cloud-k8s-sandbox-dev-csko-1-tcgzn-h9g49"),[v,b]=(0,i.useState)("in-cloud-k8s-sandbox-dev-csko-1-tcgzn-wps6k"),[E,k]=(0,i.useState)("10.10.10.3"),[g,P]=(0,i.useState)("10.10.10.4"),[j,D]=(0,i.useState)("10.10.10.5"),[C,f]=(0,i.useState)("2379"),[S,_]=(0,i.useState)("2380"),[T,y]=(0,i.useState)("admin");return(0,A.jsxs)(h.A,{vertical:!0,gap:"small",children:["This ETCD cluster variant is deployed on ControlPlane cluster nodes, one per each. ",(0,A.jsx)("br",{}),"First, set the variables:",(0,A.jsxs)("li",{children:[(0,A.jsx)("code",{children:"ETCD_NODE_NAME_N"}),"    - ETCD pod name (Usually formatted as `etcd-CONTROLPLANE_NODE_NAME`)"]}),(0,A.jsxs)("li",{children:[(0,A.jsx)("code",{children:"K8S_NODE_NAME_N"}),"     - K8s cluster node name where ETCD is running."]}),(0,A.jsxs)("li",{children:[(0,A.jsx)("code",{children:"K8S_NODE_ADDRESS_N"}),"  - K8s cluster node IP address where ETCD is running."]}),(0,A.jsxs)("li",{children:[(0,A.jsx)("code",{children:"ETCD_CLIENT_PORT"}),"    - ETCD cluster client connection port."]}),(0,A.jsxs)("li",{children:[(0,A.jsx)("code",{children:"ETCD_PEER_PORT"}),"      - Port for inter-node communication within the ETCD cluster."]}),(0,A.jsxs)("li",{children:[(0,A.jsx)("code",{children:"K8S_NODE_USERNAME"}),"   - Username for SSH connection to K8s cluster nodes."]}),(0,A.jsx)(u.A,{placeholder:"etcdNodeName1",value:e,onChange:e=>t(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"etcdNodeName2",value:r,onChange:e=>s(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"etcdNodeName3",value:a,onChange:e=>d(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"k8sNodeName1",value:n,onChange:e=>l(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"k8sNodeName2",value:c,onChange:e=>o(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"k8sNodeName3",value:v,onChange:e=>b(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"k8sNodeAddress1",value:E,onChange:e=>k(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"k8sNodeAddress2",value:g,onChange:e=>P(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"k8sNodeAddress3",value:j,onChange:e=>D(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"clientPort",value:C,onChange:e=>f(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"peerPort",value:S,onChange:e=>_(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"nodeUser",value:T,onChange:e=>y(e.target.value)}),(0,A.jsx)(p.A,{language:"bash",children:m.A`
          export ETCD_NODE_NAME_1=${e}
          export ETCD_NODE_NAME_2=${r}
          export ETCD_NODE_NAME_3=${a}
          export K8S_NODE_NAME_1=${E}
          export K8S_NODE_NAME_2=${g}
          export K8S_NODE_NAME_3=${j}
          export K8S_NODE_ADDRESS_1=${E}
          export K8S_NODE_ADDRESS_2=${g}
          export K8S_NODE_ADDRESS_3=${j}
          export ETCD_CLIENT_PORT=${C}
          export ETCD_PEER_PORT=${S}
          export K8S_NODE_USERNAME=${T}
          `}),(0,A.jsx)(L.A,{message:"WARNING",description:"If the first node's address is specified in the configuration of other still running nodes, they will fail with an error until they are connected to the new cluster.",type:"warning",showIcon:!0}),(0,A.jsx)(L.A,{message:"INFO",description:"The recovery process is described using CRICTL and NSENTER. For this, you will need SSH access to K8s cluster nodes.",type:"info",showIcon:!0}),(0,A.jsx)(L.A,{message:"INFO",description:"You will need the following aliases: <code>cidsearch</code>.",type:"info",showIcon:!0}),(0,A.jsxs)(X.A,{groupId:"etcd-node",children:[(0,A.jsxs)(q.A,{value:"Master-1",children:["1. Upload the snapshot file to the first cluster node VM at the path ",(0,A.jsxs)("code",{children:[$.D.workDir.value,"/backup.db"]})," using rsync",(0,A.jsx)(p.A,{language:"bash",children:m.A`
              ssh \${K8S_NODE_USERNAME}@$\{K8S_NODE_ADDRESS_1} "mkdir -p ${$.D.workDir.value}"
              rsync --rsync-path="sudo rsync" \\
                backup.db \\
                \${K8S_NODE_USERNAME}@$\{K8S_NODE_ADDRESS_1}:${$.D.workDir.value}/backup.db
            `}),"2. Connect to the first cluster node VM via SSH and switch to the superuser. Then stop `kubelet` to prevent it from starting ETCD.",(0,A.jsx)(p.A,{language:"bash",children:m.A`
              ssh \${K8S_NODE_USERNAME}@$\{K8S_NODE_ADDRESS_1}
              sudo su -
              systemctl stop kubelet
            `}),"3. Identify the `etcd` container on the node: List the running etcd containers.",(0,A.jsx)(p.A,{language:"bash",children:m.A`
              crictl ps \\
              --label io.kubernetes.container.name=etcd \\
              -o json | jq -r \\
                '(["PODNAME","PODNAMESPACE","CONTAINERNAME","CONTAINERID"] | (., map(length*"-"))), (.containers[] | [.labels."io.kubernetes.pod.name", .labels."io.kubernetes.pod.namespace", .metadata.name, .id ])| @tsv' | column -t
            `}),"Using the output of the previous command, set the namespace and pod name of the container:",(0,A.jsx)(Z.LX,{}),"4. Collecting Flags",(0,A.jsx)(p.A,{language:"bash",children:m.A`
              ectlflagsearch() {
                ETCD_ARGS=$(
                    crictl inspect \\
                    -o yaml \\
                    $(cidsearch \\
                      \${SEARCH_POD_NAME} \\
                      \${SEARCH_NAMESPACE} \\
                    )) ; \\
                  echo -n \\
                  '--cert='$(grep --\
                    '--peer-cert-file=' <<< $ETCD_ARGS |
                      head -n1 |
                      sed 's/[^=]*=//') \\
                  '--key='$(grep --\
                    '--peer-key-file=' <<< $ETCD_ARGS |
                      head -n1 |
                      sed 's/[^=]*=//') \\
                  '--cacert='$(grep --\
                    '--trusted-ca-file=' <<< $ETCD_ARGS |
                      head -n1 |
                      sed 's/[^=]*=//') \\
                  '--endpoints='$(grep --\
                    '--advertise-client-urls=' <<< $ETCD_ARGS |
                      head -n1 |
                      sed 's/[^=]*=//' |
                      sed 's/$(POD_NAME)/'\${SEARCH_POD_NAME}'/' |
                      sed 's/$(POD_NAMESPACE)/'\${SEARCH_NAMESPACE}'/')
              }
            `}),"Execute commands to stop and remove the container:",(0,A.jsx)(p.A,{language:"bash",children:m.A`
              crictl stop $(cidsearch \${SEARCH_POD_NAME} \${SEARCH_NAMESPACE})
              crictl rm $(cidsearch \${SEARCH_POD_NAME} \${SEARCH_NAMESPACE})
            `}),"4. Create a filesystem backup (The process is described in the Backups chapter). 5. Delete old files from the directory ",(0,A.jsx)("code",{children:$.D.dataDir.value}),(0,A.jsx)(p.A,{language:"bash",children:`rm -rf ${$.D.dataDir.value}/*`}),"6. Prepare the database from the snapshot:",(0,A.jsx)(p.A,{language:"bash",children:m.A`
              etcdctl snapshot restore ${$.D.workDir.value}/backup.db \\
                --name=\${ETCD_NODE_NAME_1} \\
                --data-dir ${$.D.dataDir.value} \\
                --initial-advertise-peer-urls=https://\${K8S_NODE_ADDRESS_1}:\${ETCD_PEER_PORT} \\
                --initial-cluster=\${ETCD_NODE_NAME_1}=https://\${K8S_NODE_ADDRESS_1}:\${ETCD_PEER_PORT}
            `}),":::note Note that the local `etcdctl` file is being used and the snapshot is also located on the master in the directory ",(0,A.jsx)("code",{children:$.D.workDir.value}),". The `data-dir` specifies the directory that is mounted inside the ETCD container and will be used to store database files. ::: 7. Check and if necessary edit the ETCD startup parameters in the file ",(0,A.jsxs)("code",{children:["$",H.M.kubernetesBaseFolderPath.value,"/manifests/etcd.yaml"]}),"specified in the `spec.containers[0].command` section. Specifically, verify the required fields and their values; do not delete fields that are not in this list!",(0,A.jsx)(p.A,{language:"bash",children:m.A`
              --advertise-client-urls=https://${E}:${C}
              --cert-file=${x.$.etcdServer.crtPath}
              --client-cert-auth=true
              --data-dir=${$.D.dataDir.value}
              --key-file=${x.$.etcdServer.keyPath}
              --listen-client-urls=https://127.0.0.1:${N.h.etcdServer.portNumber},https://${E}:${C}
              --listen-metrics-urls=http://0.0.0.0:${N.h.etcdMetricServer.portNumber}
              --listen-peer-urls=https://${E}:${N.h.etcdPeer.portNumber}
              --name=${e}
              --peer-cert-file=${x.$.etcdPeer.crtPath}
              --peer-client-cert-auth=true
              --peer-key-file=${x.$.etcdPeer.keyPath}
              --peer-trusted-ca-file=${x.$.etcdCA.crtPath}
              --trusted-ca-file=${x.$.etcdCA.keyPath}
            `}),(0,A.jsxs)("table",{children:[(0,A.jsxs)("tr",{children:[(0,A.jsx)("th",{children:"Parameter"}),(0,A.jsx)("th",{children:"Description"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`advertise-client-urls` "}),(0,A.jsx)("td",{children:"Advertised connection endpoints for client connections. Matches the k8s cluster node IP address"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`cert-file`             "}),(0,A.jsx)("td",{children:"Path to the ETCD cluster certificate"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`client-cert-auth`      "}),(0,A.jsx)("td",{children:"Enable/disable client certificate authentication"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`data-dir`              "}),(0,A.jsx)("td",{children:"Directory where ETCD database files are stored"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`key-file`              "}),(0,A.jsx)("td",{children:"Path to the ETCD cluster certificate key"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`listen-client-urls`    "}),(0,A.jsx)("td",{children:"Endpoint where ETCD will accept client requests (`0.0.0.0`, `127.0.0.1` or k8s cluster node IP address)"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`listen-metrics-urls`   "}),(0,A.jsx)("td",{children:"Endpoint where ETCD will accept metrics requests (`0.0.0.0`, `127.0.0.1` or k8s cluster node IP address)"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`listen-peer-urls`      "}),(0,A.jsx)("td",{children:"Endpoint where ETCD will accept requests from other ETCD cluster nodes (`0.0.0.0`, `127.0.0.1` or k8s cluster node IP address)"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`name`                  "}),(0,A.jsx)("td",{children:"ETCD cluster node name"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`peer-cert-file`        "}),(0,A.jsx)("td",{children:"Path to the certificate for inter-node communication within the ETCD cluster"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`peer-client-cert-auth` "}),(0,A.jsx)("td",{children:"Certificate for authenticating connections between ETCD cluster nodes"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`peer-key-file`         "}),(0,A.jsx)("td",{children:"Path to the certificate key for inter-node communication within the ETCD cluster"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`peer-trusted-ca-file`  "}),(0,A.jsx)("td",{children:"Path to the trusted root certificate for inter-node communication within the ETCD cluster"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`trusted-ca-file`       "}),(0,A.jsx)("td",{children:"Path to the ETCD cluster trusted root certificate"})]})]}),(0,A.jsx)(L.A,{message:"Warning",description:"If the `initial-cluster-state` parameter equals `existing` or the database and metadata files are missing, then all other parameters whose names start with `initial` will be ignored. In our case, we have already restored the database files and added metadata during the database preparation from the snapshot.",type:"warning",showIcon:!0}),"8. Start kubelet:",(0,A.jsx)(p.A,{language:"bash",children:m.A`
              systemctl start kubelet
            `}),"9. Check the container status and logs List running containers containing etcd in the pod name, container name, or namespace",(0,A.jsx)(p.A,{language:"bash",children:m.A`
              crictl ps -o json | jq -r \\
                '(["PODNAME","PODNAMESPACE","CONTAINERNAME","CONTAINERID"] | (., map(length*"-"))), (.containers[] | [.labels."io.kubernetes.pod.name", .labels."io.kubernetes.pod.namespace", .metadata.name, .id ])| @tsv' |
              grep -e "etcd" -e "PODNAME" -e "---"  |
              column -t
            `}),"Using the output of the previous command, set the namespace and pod name to inspect:",(0,A.jsx)(Z.LX,{}),(0,A.jsx)(p.A,{language:"bash",children:m.A`
              crictl ps $(cidsearch \${SEARCH_POD_NAME} \${SEARCH_NAMESPACE})
              crictl logs $(cidsearch \${SEARCH_POD_NAME} \${SEARCH_NAMESPACE})
            `}),"11. Using the `etcdctl member list` and `etcdctl endpoint status --cluster` commands, check the cluster status. 12. Proceed to configuring the second node."]}),(0,A.jsxs)(q.A,{value:"Master-2",children:["1. On the first ETCD cluster node, add the second cluster node in learner mode:",(0,A.jsx)(p.A,{language:"bash",children:`etcdctl member add \${ETCD_NODE_NAME_2} --peer-urls=https://\${K8S_NODE_ADDRESS_2}:${S} --learner ;`}),"2. Connect to the second cluster node VM via SSH and stop `kubelet` to prevent it from starting ETCD.",(0,A.jsx)(p.A,{language:"bash",children:"systemctl stop kubelet"}),"3. Stop and remove the `etcd` container:",(0,A.jsx)(p.A,{language:"bash",children:m.A`
              export CONTAINER_ID="$(crictl ps -a  \\
                --label io.kubernetes.container.name=etcd \\
                --label io.kubernetes.pod.namespace=kube-system \\
                | awk 'NR>1{r=$1} $0~/Running/{exit} END{print r}')"
              crictl stop \${CONTAINER_ID}
              crictl rm \${CONTAINER_ID}
            `}),"4. Create a backup. 5. Delete old files from the directory ",(0,A.jsx)("code",{children:$.D.dataDir.value}),(0,A.jsx)(p.A,{language:"bash",children:`rm -rf ${$.D.workDir.value}/*`}),"6. Open the file ",(0,A.jsxs)("code",{children:["$",H.M.kubernetesBaseFolderPath.value,"/manifests/etcd.yaml"]})," for editing: Find and replace the values of the following keys in the `spec.containers[0].command` section as shown in the example below according to your parameters and the description table:",(0,A.jsx)(p.A,{language:"bash",children:m.A`
              --advertise-client-urls=https://${g}:${C}
              --cert-file=${x.$.etcdServer.crtPath}
              --client-cert-auth=true
              --data-dir=${$.D.dataDir.value}
              --initial-advertise-peer-urls=https://${g}:${N.h.etcdPeer.portNumber}
              --initial-cluster=${e}=https://${E}:${N.h.etcdPeer.portNumber},${r}=https://${g}:${N.h.etcdPeer.portNumber}
              --key-file=${x.$.etcdServer.keyPath}
              --listen-client-urls=https://127.0.0.1:${N.h.etcdServer.portNumber},https://${g}:${C}
              --listen-metrics-urls=http://0.0.0.0:${N.h.etcdMetricServer.portNumber}
              --listen-peer-urls=https://${g}:${N.h.etcdPeer.portNumber}
              --name=${r}
              --peer-cert-file=${x.$.etcdPeer.crtPath}
              --peer-client-cert-auth=true
              --peer-key-file=${x.$.etcdPeer.keyPath}
              --peer-trusted-ca-file=${x.$.etcdCA.crtPath}
              --trusted-ca-file=${x.$.etcdCA.keyPath}
            `}),(0,A.jsxs)("table",{children:[(0,A.jsxs)("tr",{children:[(0,A.jsx)("th",{children:"Parameter"}),(0,A.jsx)("th",{children:"Description"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`advertise-client-urls`       "}),(0,A.jsx)("td",{children:"Advertised connection endpoints for client connections. Matches the k8s cluster node IP address"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`cert-file`                   "}),(0,A.jsx)("td",{children:"Path to the ETCD cluster certificate"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`client-cert-auth`            "}),(0,A.jsx)("td",{children:"Enable/disable client certificate authentication"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`data-dir`                    "}),(0,A.jsx)("td",{children:"Directory where ETCD database files are stored"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`key-file`                    "}),(0,A.jsx)("td",{children:"Path to the ETCD cluster certificate key"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`initial-advertise-peer-urls` "}),(0,A.jsx)("td",{children:"Advertised connection endpoints for inter-node communication within the ETCD cluster"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`initial-cluster`             "}),(0,A.jsx)("td",{children:"List of ETCD cluster nodes and their connection endpoints for inter-node communication, which will be added to the database metadata when the current node starts."})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`listen-client-urls`          "}),(0,A.jsx)("td",{children:"Endpoint where ETCD will accept client requests (`0.0.0.0`, `127.0.0.1` or k8s cluster node IP address)"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`listen-metrics-urls`         "}),(0,A.jsx)("td",{children:"Endpoint where ETCD will accept metrics requests (`0.0.0.0`, `127.0.0.1` or k8s cluster node IP address)"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`listen-peer-urls`            "}),(0,A.jsx)("td",{children:"Endpoint where ETCD will accept requests from other ETCD cluster nodes (`0.0.0.0`, `127.0.0.1` or k8s cluster node IP address)"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`name`                        "}),(0,A.jsx)("td",{children:"ETCD cluster node name"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`peer-cert-file`              "}),(0,A.jsx)("td",{children:"Path to the certificate for inter-node communication within the ETCD cluster"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`peer-client-cert-auth`       "}),(0,A.jsx)("td",{children:"Certificate for authenticating connections between ETCD cluster nodes"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`peer-key-file`               "}),(0,A.jsx)("td",{children:"Path to the certificate key for inter-node communication within the ETCD cluster"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`peer-trusted-ca-file`        "}),(0,A.jsx)("td",{children:"Path to the trusted root certificate for inter-node communication within the ETCD cluster"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`trusted-ca-file`             "}),(0,A.jsx)("td",{children:"Path to the ETCD cluster trusted root certificate"})]})]}),"7. Start kubelet:",(0,A.jsx)(p.A,{language:"bash",children:"systemctl start kubelet"}),"8. Check the container status and errors",(0,A.jsx)(p.A,{language:"bash",children:m.A`
              export CONTAINER_ID="$(crictl ps -a  \\
                --label io.kubernetes.container.name=etcd \\
                --label io.kubernetes.pod.namespace=kube-system \\
                | awk 'NR>1{r=$1} $0~/Running/{exit} END{print r}')"

              crictl ps --id $CONTAINER_ID

              crictl logs $CONTAINER_ID
            `}),"9. Return to the first cluster node and verify that the second node has been detected (Its state should be `started`):",(0,A.jsx)(p.A,{language:"bash",children:"ectl member list -w table"}),"10. Then promote the second node to active mode:",(0,A.jsx)(p.A,{language:"bash",children:"ectl member promote ${ETCD_NODE_NAME_2}"}),"11. Using the `member list` and `endpoint status` commands described above, check the cluster status. 12. Proceed to the third cluster node"]}),(0,A.jsxs)(q.A,{value:"Master-3",children:["1. Connect to the first ETCD cluster node and add the third cluster node in learner mode:",(0,A.jsx)(p.A,{language:"bash",children:`etcdctl member add \${ETCD_NODE_NAME_3} --peer-urls=https://\${K8S_NODE_ADDRESS_3}:${S} --learner ;`}),"2. Connect to the third cluster node VM via SSH and stop `kubelet` to prevent it from starting ETCD.",(0,A.jsx)(p.A,{language:"bash",children:"systemctl stop kubelet"}),"3. Stop and remove the `etcd` container:",(0,A.jsx)(p.A,{language:"bash",children:m.A`
              export CONTAINER_ID="$(crictl ps -a  \\
                --label io.kubernetes.container.name=etcd \\
                --label io.kubernetes.pod.namespace=kube-system \\
                | awk 'NR>1{r=$1} $0~/Running/{exit} END{print r}')"
              crictl stop \${CONTAINER_ID}
              crictl rm \${CONTAINER_ID}
            `}),"4. Create a backup. 5. Delete old files from the directory ",(0,A.jsx)("code",{children:$.D.dataDir.value}),(0,A.jsx)(p.A,{language:"bash",children:`rm -rf ${$.D.workDir.value}/*`}),"6. Open the file ",(0,A.jsxs)("code",{children:["$",H.M.kubernetesBaseFolderPath.value,"/manifests/etcd.yaml"]})," for editing: Find and replace the values of the following keys in the `spec.containers[0].command` section as shown in the example below according to your parameters and the description table:",(0,A.jsx)(p.A,{language:"bash",children:m.A`
              --advertise-client-urls=https://${j}:${C}
              --cert-file=${x.$.etcdServer.crtPath}
              --client-cert-auth=true
              --data-dir=${$.D.dataDir.value}
              --initial-advertise-peer-urls=https://${j}:${N.h.etcdPeer.portNumber}
              --initial-cluster=${e}=https://${E}:${N.h.etcdPeer.portNumber},${r}=https://${g}:${N.h.etcdPeer.portNumber},${a}=https://${j}:${N.h.etcdPeer.portNumber}
              --key-file=${x.$.etcdServer.keyPath}
              --listen-client-urls=https://127.0.0.1:${N.h.etcdServer.portNumber},https://${j}:${C}
              --listen-metrics-urls=http://0.0.0.0:${N.h.etcdMetricServer.portNumber}
              --listen-peer-urls=https://${j}:${N.h.etcdPeer.portNumber}
              --name=${a}
              --peer-cert-file=${x.$.etcdPeer.crtPath}
              --peer-client-cert-auth=true
              --peer-key-file=${x.$.etcdPeer.keyPath}
              --peer-trusted-ca-file=${x.$.etcdCA.crtPath}
              --trusted-ca-file=${x.$.etcdCA.keyPath}
            `}),(0,A.jsxs)("table",{children:[(0,A.jsxs)("tr",{children:[(0,A.jsx)("th",{children:"Parameter"}),(0,A.jsx)("th",{children:"Description"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`advertise-client-urls`       "}),(0,A.jsx)("td",{children:"Advertised connection endpoints for client connections. Matches the k8s cluster node IP address"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`cert-file`                   "}),(0,A.jsx)("td",{children:"Path to the ETCD cluster certificate"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`client-cert-auth`            "}),(0,A.jsx)("td",{children:"Enable/disable client certificate authentication"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`data-dir`                    "}),(0,A.jsx)("td",{children:"Directory where ETCD database files are stored"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`key-file`                    "}),(0,A.jsx)("td",{children:"Path to the ETCD cluster certificate key"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`initial-advertise-peer-urls` "}),(0,A.jsx)("td",{children:"Advertised connection endpoints for inter-node communication within the ETCD cluster"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`initial-cluster`             "}),(0,A.jsx)("td",{children:"List of ETCD cluster nodes and their connection endpoints for inter-node communication, which will be added to the database metadata when the current node starts."})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`listen-client-urls`          "}),(0,A.jsx)("td",{children:"Endpoint where ETCD will accept client requests (`0.0.0.0`, `127.0.0.1` or k8s cluster node IP address)"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`listen-metrics-urls`         "}),(0,A.jsx)("td",{children:"Endpoint where ETCD will accept metrics requests (`0.0.0.0`, `127.0.0.1` or k8s cluster node IP address)"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`listen-peer-urls`            "}),(0,A.jsx)("td",{children:"Endpoint where ETCD will accept requests from other ETCD cluster nodes (`0.0.0.0`, `127.0.0.1` or k8s cluster node IP address)"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`name`                        "}),(0,A.jsx)("td",{children:"ETCD cluster node name"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`peer-cert-file`              "}),(0,A.jsx)("td",{children:"Path to the certificate for inter-node communication within the ETCD cluster"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`peer-client-cert-auth`       "}),(0,A.jsx)("td",{children:"Certificate for authenticating connections between ETCD cluster nodes"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`peer-key-file`               "}),(0,A.jsx)("td",{children:"Path to the certificate key for inter-node communication within the ETCD cluster"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`peer-trusted-ca-file`        "}),(0,A.jsx)("td",{children:"Path to the trusted root certificate for inter-node communication within the ETCD cluster"})]}),(0,A.jsxs)("tr",{children:[(0,A.jsx)("td",{children:"`trusted-ca-file`             "}),(0,A.jsx)("td",{children:"Path to the ETCD cluster trusted root certificate"})]})]}),"7. Start kubelet:",(0,A.jsx)(p.A,{language:"bash",children:"systemctl start kubelet"}),"8. Check the container status and errors",(0,A.jsx)(p.A,{language:"bash",children:m.A`
              export CONTAINER_ID="$(crictl ps -a  \\
                --label io.kubernetes.container.name=etcd \\
                --label io.kubernetes.pod.namespace=kube-system \\
                | awk 'NR>1{r=$1} $0~/Running/{exit} END{print r}')"

              crictl ps --id $CONTAINER_ID

              crictl logs $CONTAINER_ID
            `}),"9. Return to the first cluster node and verify that the third node has been detected (Its state should be `started`):",(0,A.jsx)(p.A,{language:"bash",children:"ectl member list -w table"}),"10. Then promote the third node to active mode:",(0,A.jsx)(p.A,{language:"bash",children:"ectl member promote ${ETCD_NODE_NAME_3}"}),"11. Using the `member list` and `endpoint status` commands described above, check the cluster status."]})]}),"After completing the work on all three ETCD cluster nodes, the cluster is restored and ready to operate."]})},G=()=>{const[e,t]=(0,i.useState)("etcd-in-cloud-k8s-sandbox-dev-csko-1-tcgzn-7plhz"),[r,s]=(0,i.useState)("etcd-in-cloud-k8s-sandbox-dev-csko-1-tcgzn-h9g49"),[a,d]=(0,i.useState)("etcd-in-cloud-k8s-sandbox-dev-csko-1-tcgzn-wps6k"),[n,l]=(0,i.useState)("in-cloud-k8s-sandbox-dev-csko-1-tcgzn-7plhz"),[c,o]=(0,i.useState)("in-cloud-k8s-sandbox-dev-csko-1-tcgzn-h9g49"),[x,N]=(0,i.useState)("in-cloud-k8s-sandbox-dev-csko-1-tcgzn-wps6k"),[$,v]=(0,i.useState)("10.10.10.3"),[b,E]=(0,i.useState)("10.10.10.4"),[k,g]=(0,i.useState)("10.10.10.5"),[P,j]=(0,i.useState)("2379"),[D,C]=(0,i.useState)("2380"),[f,S]=(0,i.useState)("admin");return(0,A.jsxs)(h.A,{vertical:!0,gap:"small",children:["This ETCD cluster variant is deployed on ControlPlane cluster nodes, one per each. ",(0,A.jsx)("br",{}),"First, set the variables:",(0,A.jsxs)("li",{children:[(0,A.jsx)("code",{children:"ETCD_NODE_NAME_N"}),"    - ETCD pod name (Usually formatted as `etcd-CONTROLPLANE_NODE_NAME`)"]}),(0,A.jsxs)("li",{children:[(0,A.jsx)("code",{children:"K8S_NODE_NAME_N"}),"     - K8s cluster node name where ETCD is running."]}),(0,A.jsxs)("li",{children:[(0,A.jsx)("code",{children:"K8S_NODE_ADDRESS_N"}),"  - K8s cluster node IP address where ETCD is running."]}),(0,A.jsxs)("li",{children:[(0,A.jsx)("code",{children:"ETCD_CLIENT_PORT"}),"    - ETCD cluster client connection port."]}),(0,A.jsxs)("li",{children:[(0,A.jsx)("code",{children:"ETCD_PEER_PORT"}),"      - Port for inter-node communication within the ETCD cluster."]}),(0,A.jsxs)("li",{children:[(0,A.jsx)("code",{children:"K8S_NODE_USERNAME"}),"   - Username for SSH connection to K8s cluster nodes."]}),(0,A.jsx)(u.A,{placeholder:"etcdNodeName1",value:e,onChange:e=>t(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"etcdNodeName2",value:r,onChange:e=>s(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"etcdNodeName3",value:a,onChange:e=>d(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"k8sNodeName1",value:n,onChange:e=>l(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"k8sNodeName2",value:c,onChange:e=>o(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"k8sNodeName3",value:x,onChange:e=>N(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"k8sNodeAddress1",value:$,onChange:e=>v(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"k8sNodeAddress2",value:b,onChange:e=>E(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"k8sNodeAddress3",value:k,onChange:e=>g(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"clientPort",value:P,onChange:e=>j(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"peerPort",value:D,onChange:e=>C(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"nodeUser",value:f,onChange:e=>S(e.target.value)}),(0,A.jsx)(p.A,{language:"bash",children:m.A`
          export ETCD_NODE_NAME_1=${e}
          export ETCD_NODE_NAME_2=${r}
          export ETCD_NODE_NAME_3=${a}
          export K8S_NODE_NAME_1=${$}
          export K8S_NODE_NAME_2=${b}
          export K8S_NODE_NAME_3=${k}
          export K8S_NODE_ADDRESS_1=${$}
          export K8S_NODE_ADDRESS_2=${b}
          export K8S_NODE_ADDRESS_3=${k}
          export ETCD_CLIENT_PORT=${P}
          export ETCD_PEER_PORT=${D}
          export K8S_NODE_USERNAME=${f}
          `})]})},V=()=>{const[e,t]=(0,i.useState)("etcd-in-cloud-k8s-sandbox-dev-csko-1-tcgzn-7plhz"),[r,s]=(0,i.useState)("etcd-in-cloud-k8s-sandbox-dev-csko-1-tcgzn-h9g49"),[a,d]=(0,i.useState)("etcd-in-cloud-k8s-sandbox-dev-csko-1-tcgzn-wps6k"),[n,l]=(0,i.useState)("in-cloud-k8s-sandbox-dev-csko-1-tcgzn-7plhz"),[c,o]=(0,i.useState)("in-cloud-k8s-sandbox-dev-csko-1-tcgzn-h9g49"),[x,N]=(0,i.useState)("in-cloud-k8s-sandbox-dev-csko-1-tcgzn-wps6k"),[$,v]=(0,i.useState)("10.10.10.3"),[b,E]=(0,i.useState)("10.10.10.4"),[k,g]=(0,i.useState)("10.10.10.5"),[P,j]=(0,i.useState)("2379"),[D,C]=(0,i.useState)("2380"),[f,S]=(0,i.useState)("admin");return(0,A.jsxs)(h.A,{vertical:!0,gap:"small",children:["This ETCD cluster variant is deployed on ControlPlane cluster nodes, one per each. ",(0,A.jsx)("br",{}),"First, set the variables:",(0,A.jsxs)("li",{children:[(0,A.jsx)("code",{children:"ETCD_NODE_NAME_N"}),"    - ETCD pod name (Usually formatted as `etcd-CONTROLPLANE_NODE_NAME`)"]}),(0,A.jsxs)("li",{children:[(0,A.jsx)("code",{children:"K8S_NODE_NAME_N"}),"     - K8s cluster node name where ETCD is running."]}),(0,A.jsxs)("li",{children:[(0,A.jsx)("code",{children:"K8S_NODE_ADDRESS_N"}),"  - K8s cluster node IP address where ETCD is running."]}),(0,A.jsxs)("li",{children:[(0,A.jsx)("code",{children:"ETCD_CLIENT_PORT"}),"    - ETCD cluster client connection port."]}),(0,A.jsxs)("li",{children:[(0,A.jsx)("code",{children:"ETCD_PEER_PORT"}),"      - Port for inter-node communication within the ETCD cluster."]}),(0,A.jsxs)("li",{children:[(0,A.jsx)("code",{children:"K8S_NODE_USERNAME"}),"   - Username for SSH connection to K8s cluster nodes."]}),(0,A.jsx)(u.A,{placeholder:"etcdNodeName1",value:e,onChange:e=>t(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"etcdNodeName2",value:r,onChange:e=>s(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"etcdNodeName3",value:a,onChange:e=>d(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"k8sNodeName1",value:n,onChange:e=>l(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"k8sNodeName2",value:c,onChange:e=>o(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"k8sNodeName3",value:x,onChange:e=>N(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"k8sNodeAddress1",value:$,onChange:e=>v(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"k8sNodeAddress2",value:b,onChange:e=>E(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"k8sNodeAddress3",value:k,onChange:e=>g(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"clientPort",value:P,onChange:e=>j(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"peerPort",value:D,onChange:e=>C(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"nodeUser",value:f,onChange:e=>S(e.target.value)}),(0,A.jsx)(p.A,{language:"bash",children:m.A`
          export ETCD_NODE_NAME_1=${e}
          export ETCD_NODE_NAME_2=${r}
          export ETCD_NODE_NAME_3=${a}
          export K8S_NODE_NAME_1=${$}
          export K8S_NODE_NAME_2=${b}
          export K8S_NODE_NAME_3=${k}
          export K8S_NODE_ADDRESS_1=${$}
          export K8S_NODE_ADDRESS_2=${b}
          export K8S_NODE_ADDRESS_3=${k}
          export ETCD_CLIENT_PORT=${P}
          export ETCD_PEER_PORT=${D}
          export K8S_NODE_USERNAME=${f}
          `})]})},W=()=>{const[e,t]=(0,i.useState)("etcd-in-cloud-k8s-sandbox-dev-csko-1-tcgzn-7plhz"),[r,s]=(0,i.useState)("etcd-in-cloud-k8s-sandbox-dev-csko-1-tcgzn-h9g49"),[a,d]=(0,i.useState)("etcd-in-cloud-k8s-sandbox-dev-csko-1-tcgzn-wps6k"),[n,l]=(0,i.useState)("in-cloud-k8s-sandbox-dev-csko-1-tcgzn-7plhz"),[c,o]=(0,i.useState)("in-cloud-k8s-sandbox-dev-csko-1-tcgzn-h9g49"),[x,N]=(0,i.useState)("in-cloud-k8s-sandbox-dev-csko-1-tcgzn-wps6k"),[$,v]=(0,i.useState)("10.10.10.3"),[b,E]=(0,i.useState)("10.10.10.4"),[k,g]=(0,i.useState)("10.10.10.5"),[P,j]=(0,i.useState)("2379"),[D,C]=(0,i.useState)("2380"),[f,S]=(0,i.useState)("admin");return(0,A.jsxs)(h.A,{vertical:!0,gap:"small",children:["This ETCD cluster variant is deployed on ControlPlane cluster nodes, one per each. ",(0,A.jsx)("br",{}),"First, set the variables:",(0,A.jsxs)("li",{children:[(0,A.jsx)("code",{children:"ETCD_NODE_NAME_N"}),"    - ETCD pod name (Usually formatted as `etcd-CONTROLPLANE_NODE_NAME`)"]}),(0,A.jsxs)("li",{children:[(0,A.jsx)("code",{children:"K8S_NODE_NAME_N"}),"     - K8s cluster node name where ETCD is running."]}),(0,A.jsxs)("li",{children:[(0,A.jsx)("code",{children:"K8S_NODE_ADDRESS_N"}),"  - K8s cluster node IP address where ETCD is running."]}),(0,A.jsxs)("li",{children:[(0,A.jsx)("code",{children:"ETCD_CLIENT_PORT"}),"    - ETCD cluster client connection port."]}),(0,A.jsxs)("li",{children:[(0,A.jsx)("code",{children:"ETCD_PEER_PORT"}),"      - Port for inter-node communication within the ETCD cluster."]}),(0,A.jsxs)("li",{children:[(0,A.jsx)("code",{children:"K8S_NODE_USERNAME"}),"   - Username for SSH connection to K8s cluster nodes."]}),(0,A.jsx)(u.A,{placeholder:"etcdNodeName1",value:e,onChange:e=>t(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"etcdNodeName2",value:r,onChange:e=>s(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"etcdNodeName3",value:a,onChange:e=>d(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"k8sNodeName1",value:n,onChange:e=>l(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"k8sNodeName2",value:c,onChange:e=>o(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"k8sNodeName3",value:x,onChange:e=>N(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"k8sNodeAddress1",value:$,onChange:e=>v(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"k8sNodeAddress2",value:b,onChange:e=>E(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"k8sNodeAddress3",value:k,onChange:e=>g(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"clientPort",value:P,onChange:e=>j(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"peerPort",value:D,onChange:e=>C(e.target.value)}),(0,A.jsx)(u.A,{placeholder:"nodeUser",value:f,onChange:e=>S(e.target.value)}),(0,A.jsx)(p.A,{language:"bash",children:m.A`
          export ETCD_NODE_NAME_1=${e}
          export ETCD_NODE_NAME_2=${r}
          export ETCD_NODE_NAME_3=${a}
          export K8S_NODE_NAME_1=${$}
          export K8S_NODE_NAME_2=${b}
          export K8S_NODE_NAME_3=${k}
          export K8S_NODE_ADDRESS_1=${$}
          export K8S_NODE_ADDRESS_2=${b}
          export K8S_NODE_ADDRESS_3=${k}
          export ETCD_CLIENT_PORT=${P}
          export ETCD_PEER_PORT=${D}
          export K8S_NODE_USERNAME=${f}
          `})]})},J={...s},Q={...a},ee={...d},te={...n},re={...l},se={...c},ae={...o}},94949(e,t,r){r.d(t,{N:()=>c,y:()=>l});r(96540);var s=r(57390),a=r(27653),d=r(21312),n=r(74848);const l=({command:e,output:t})=>(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(s.A,{language:"bash",children:e}),(0,n.jsx)(a.A,{type:"note",title:(0,d.T)({id:"common.commandOutput",message:"\u0412\u044b\u0432\u043e\u0434 \u043a\u043e\u043c\u0430\u043d\u0434\u044b"}),children:(0,n.jsx)(s.A,{language:"bash",children:t})})]}),c=({binaryName:e,version:t,installSteps:r,successMessage:l,grepCommand:c,lsOutput:o})=>{const i=[`***** [INFO] Checking current ${e} version...`,`***** [INFO] Current: none, Target: ${t}`,"***** [INFO] Download URL: https://*******",`***** [INFO] Updating ${e} to version ${t}...`,"***** [INFO] Working directory: /tmp/tmp.*****",`***** [INFO] Downloading ${e}...`,"***** [INFO] Downloading checksum file...","***** [INFO] Verifying checksum...",...r.map(e=>`***** [INFO] ${e}`),`***** [INFO] ${l} ${t}.`].join("\n");return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(s.A,{language:"bash",children:`journalctl -t ${e}-installer`}),(0,n.jsx)(a.A,{type:"note",title:(0,d.T)({id:"common.commandOutput",message:"\u0412\u044b\u0432\u043e\u0434 \u043a\u043e\u043c\u0430\u043d\u0434\u044b"}),children:(0,n.jsx)(s.A,{language:"text",children:i})}),(0,n.jsx)(s.A,{language:"bash",children:`ls -la /usr/local/bin/ | grep ${c}`}),(0,n.jsx)(a.A,{type:"note",title:(0,d.T)({id:"common.commandOutput",message:"\u0412\u044b\u0432\u043e\u0434 \u043a\u043e\u043c\u0430\u043d\u0434\u044b"}),children:(0,n.jsx)(s.A,{language:"bash",children:o})})]})}},21186(e,t,r){r.d(t,{A:()=>h});r(96540);var s=r(57390),a=r(27653),d=r(69623),n=r(28774),l=r(21312),c=r(84146),o=r(44349),i=r(74848);const h=({method:e,certPath:t,certDisplayName:r,caDisplayName:h})=>{const u="openssl"===e,p=u?`${o.M.kubernetesBaseFolderPath.value}/openssl/cert-report.sh ${t}`:"kubeadm certs check-expiration",m=u?(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(l.A,{id:"cert.dependsOnSections",children:"\u0414\u0430\u043d\u043d\u044b\u0439 \u0440\u0430\u0437\u0434\u0435\u043b \u0437\u0430\u0432\u0438\u0441\u0438\u0442 \u043e\u0442 \u0441\u043b\u0435\u0434\u0443\u044e\u0449\u0438\u0445 \u0440\u0430\u0437\u0434\u0435\u043b\u043e\u0432:"}),(0,i.jsx)("ul",{children:(0,i.jsx)("li",{children:(0,i.jsx)(n.A,{to:"/tech-docs/kubernetes/certificates/examination/all-examination",children:"SSL Certificate Check"})})})]}):(0,i.jsx)(l.A,{id:"cert.kubeadmLimitation",children:"\u0414\u0430\u043d\u043d\u0430\u044f \u043a\u043e\u043c\u0430\u043d\u0434\u0430 \u043d\u0435 \u0441\u043f\u043e\u0441\u043e\u0431\u043d\u0430 \u043e\u0442\u043e\u0431\u0440\u0430\u0436\u0430\u0442\u044c \u0441\u0442\u0430\u0442\u0443\u0441 \u043a\u043e\u043d\u043a\u0440\u0435\u0442\u043d\u043e\u0433\u043e \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442\u0430, \u0442\u043e\u043b\u044c\u043a\u043e \u0441\u043f\u0438\u0441\u043e\u043a \u0434\u043e\u0441\u0442\u0443\u043f\u043d\u044b\u0445."}),x=c.A`
    CERTIFICATE                EXPIRES                  RESIDUAL TIME   CERTIFICATE AUTHORITY   EXTERNALLY MANAGED
    ${r.padEnd(27)}Oct 22, 2025 22:06 UTC   364d            ${(h??"").padEnd(24)}no
  `;return(0,i.jsxs)(d.A,{className:"custom-blue-block",summary:(0,i.jsx)("summary",{children:(0,l.T)({id:"cert.checkReadiness",message:"\u041f\u0440\u043e\u0432\u0435\u0440\u043a\u0430 \u0433\u043e\u0442\u043e\u0432\u043d\u043e\u0441\u0442\u0438 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442\u0430"})}),children:[(0,i.jsx)(a.A,{type:"warning",title:(0,l.T)({id:"common.attention",message:"\u041e\u0431\u0440\u0430\u0442\u0438\u0442\u0435 \u0432\u043d\u0438\u043c\u0430\u043d\u0438\u0435"}),children:m}),(0,i.jsx)(s.A,{language:"bash",children:p}),(0,i.jsx)(a.A,{type:"note",title:(0,l.T)({id:"common.commandOutput",message:"\u0412\u044b\u0432\u043e\u0434 \u043a\u043e\u043c\u0430\u043d\u0434\u044b"}),children:(0,i.jsx)(s.A,{language:"bash",children:x})})]})}},99780(e,t,r){r.d(t,{l:()=>n});var s=r(96540),a=r(60197),d=r(74848);const n=({delegate:e,options:t,children:r})=>{const n=(0,s.useRef)(null);return(0,s.useEffect)(()=>{const r=n.current,s=e||"[data-fancybox]",d=t||{};return a.lX.bind(r,s,d),()=>{a.lX.unbind(r),a.lX.close()}}),(0,d.jsx)("div",{ref:n,children:r})}},50400(e,t,r){r.d(t,{Y:()=>d});r(96540);var s=r(99780),a=r(74848);const d=({src:e,alt:t=""})=>(0,a.jsx)(s.l,{options:{Carousel:{infinite:!1}},children:(0,a.jsx)("a",{"data-fancybox":"gallery",href:e,children:(0,a.jsx)("img",{src:e,alt:t})})})},60437(e,t,r){r.d(t,{LX:()=>o,iu:()=>x});var s=r(96540),a=r(71635),d=r(71513),n=r(57390),l=r(84146),c=r(74848);const o=()=>{const[e,t]=(0,s.useState)(),[r,o]=(0,s.useState)();return(0,c.jsxs)(a.A,{vertical:!0,gap:"small",children:[(0,c.jsx)(d.A,{placeholder:"namespace",value:e,onChange:e=>t(e.target.value)}),(0,c.jsx)(d.A,{placeholder:"pod",value:r,onChange:e=>o(e.target.value)}),(0,c.jsx)(n.A,{language:"bash",children:l.A`
          export SEARCH_NAMESPACE=${e}
          export SEARCH_POD_NAME=${r}
          `})]})};var i=r(59804),h=r(9792),u=r(21312);const p=({command:e})=>(0,c.jsxs)("table",{children:[(0,c.jsxs)("tr",{children:[(0,c.jsx)("th",{children:(0,c.jsx)(u.A,{id:"etcd.commands",children:"\u041a\u043e\u043c\u0430\u043d\u0434\u044b"})}),(0,c.jsx)("th",{children:(0,c.jsx)(u.A,{id:"etcd.description",children:"\u041e\u043f\u0438\u0441\u0430\u043d\u0438\u0435"})})]})," ",(0,c.jsxs)("tr",{children:[(0,c.jsx)("td",{children:(0,c.jsx)(n.A,{language:"bash",children:`${e} --endpoints=$(${e}Members) member list -w table`})}),(0,c.jsx)("td",{children:(0,c.jsx)(u.A,{id:"etcd.cmd.memberList",children:"\u0412\u044b\u0432\u0435\u0441\u0442\u0438 \u043f\u0435\u0440\u0435\u0447\u0435\u043d\u044c \u0443\u0437\u043b\u043e\u0432 ETCD \u043a\u043b\u0430\u0441\u0442\u0435\u0440\u0430 \u0441 \u043e\u0434\u043d\u043e\u0433\u043e \u0438\u0437 \u0443\u0437\u043b\u043e\u0432 \u0432 \u0442\u0430\u0431\u043b\u0438\u0447\u043d\u043e\u043c \u0444\u043e\u0440\u043c\u0430\u0442\u0435"})})]})," ",(0,c.jsxs)("tr",{children:[(0,c.jsx)("td",{children:(0,c.jsx)(n.A,{language:"bash",children:`${e} --endpoints=$(${e}Members) endpoint status -w table`})}),(0,c.jsx)("td",{children:(0,c.jsx)(u.A,{id:"etcd.cmd.endpointStatus",children:"\u0412\u044b\u0432\u0435\u0441\u0442\u0438 \u0441\u0442\u0430\u0442\u0443\u0441 \u0443\u0437\u043b\u043e\u0432 ETCD \u043a\u043b\u0430\u0441\u0442\u0435\u0440\u0430 \u0432 \u0442\u0430\u0431\u043b\u0438\u0447\u043d\u043e\u043c \u0444\u043e\u0440\u043c\u0430\u0442\u0435"})})]})," ",(0,c.jsxs)("tr",{children:[(0,c.jsx)("td",{children:(0,c.jsx)(n.A,{language:"bash",children:`${e} --endpoints=$(${e}Members) get / --prefix`})}),(0,c.jsx)("td",{children:(0,c.jsx)(u.A,{id:"etcd.cmd.getPrefix",children:"\u0412\u044b\u0432\u0435\u0441\u0442\u0438 \u0432\u0441\u0435 \u043a\u043b\u044e\u0447\u0438 \u0438 \u0437\u043d\u0430\u0447\u0435\u043d\u0438\u044f, \u0447\u0435\u0439 \u043a\u043b\u044e\u0447 \u0443\u0434\u043e\u0432\u043b\u0435\u0442\u0432\u043e\u0440\u044f\u0435\u0442 \u0437\u0430\u0434\u0430\u043d\u043d\u043e\u043c\u0443 \u043f\u0440\u0435\u0444\u0438\u043a\u0441\u0443."})})]})," ",(0,c.jsxs)("tr",{children:[(0,c.jsx)("td",{children:(0,c.jsx)(n.A,{language:"bash",children:`${e} --endpoints=$(${e}Members) get / --prefix --keys-only`})}),(0,c.jsx)("td",{children:(0,c.jsx)(u.A,{id:"etcd.cmd.getPrefixKeysOnly",children:"\u0412\u044b\u0432\u0435\u0441\u0442\u0438 \u0432\u0441\u0435 \u043a\u043b\u044e\u0447\u0438, \u0447\u0435\u0439 \u043a\u043b\u044e\u0447 \u0443\u0434\u043e\u0432\u043b\u0435\u0442\u0432\u043e\u0440\u044f\u0435\u0442 \u0437\u0430\u0434\u0430\u043d\u043d\u043e\u043c\u0443 \u043f\u0440\u0435\u0444\u0438\u043a\u0441\u0443."})})]})," ",(0,c.jsxs)("tr",{children:[(0,c.jsx)("td",{children:(0,c.jsx)(n.A,{language:"bash",children:`${e} --endpoints=$(${e}Members) snapshot save PATH_TO_SAVE.db`})}),(0,c.jsx)("td",{children:(0,c.jsx)(u.A,{id:"etcd.cmd.snapshotSave",children:"\u0421\u043e\u0437\u0434\u0430\u0442\u044c \u043c\u043e\u043c\u0435\u043d\u0442\u0430\u043b\u044c\u043d\u044b\u0439 \u0441\u043d\u0438\u043c\u043e\u043a \u0441\u043e\u0441\u0442\u043e\u044f\u043d\u0438\u044f \u0431\u0430\u0437\u044b \u0434\u0430\u043d\u043d\u044b\u0445 ETCD_api_address"})})]})," ",(0,c.jsxs)("tr",{children:[(0,c.jsx)("td",{children:(0,c.jsx)(n.A,{language:"bash",children:`${e} --endpoints=$(${e}Members) defrag --cluster`})}),(0,c.jsx)("td",{children:(0,c.jsx)(u.A,{id:"etcd.cmd.defrag",children:"\u0412\u044b\u043f\u043e\u043b\u043d\u0438\u0442\u044c \u0434\u0435\u0444\u0440\u0430\u0433\u043c\u0435\u043d\u0442\u0430\u0446\u0438\u044e \u0444\u0430\u0439\u043b\u043e\u0432 \u0411\u0414. (\u041f\u0440\u0438 \u0432\u044b\u043a\u043b\u044e\u0447\u0435\u043d\u043d\u043e\u043c \u043a\u043b\u0430\u0441\u0442\u0435\u0440\u0435 \u043f\u0440\u0438\u043c\u0435\u043d\u044f\u0435\u0442\u0441\u044f \u0441 \u0444\u043b\u0430\u0433\u043e\u043c --data-dir \u0438 \u0443\u043a\u0430\u0437\u044b\u0432\u0430\u043d\u0438\u0435\u043c \u043f\u0443\u0442\u0438 \u0434\u043e \u0444\u0430\u0439\u043b\u0430)"})})]})," ",(0,c.jsxs)("tr",{children:[(0,c.jsx)("td",{children:(0,c.jsx)(n.A,{language:"bash",children:`${e} --endpoints=$(${e}Members) compaction \${INDEX}`})}),(0,c.jsx)("td",{children:(0,c.jsx)(u.A,{id:"etcd.cmd.compaction",children:"\u0412\u044b\u043f\u043e\u043b\u043d\u0438\u0442\u044c \u043a\u043e\u043c\u043f\u043e\u043d\u043e\u0432\u043a\u0443 \u0434\u0430\u043d\u043d\u044b\u0445 \u0438 \u043d\u0430\u0437\u043d\u0430\u0447\u0438\u0442\u044c \u043d\u043e\u043c\u0435\u0440 \u0440\u0435\u0432\u0438\u0437\u0438\u0438"})})]})]}),m=["etcdctl","ectl","nectl","kectl"],x=()=>(0,c.jsx)(i.A,{groupId:"etcd-alias",children:m.map(e=>(0,c.jsx)(h.A,{value:e,label:e,children:(0,c.jsx)(p,{command:e})},e))});r(99780),r(50400),r(23217);r(21186),r(94949)},65742(e,t,r){var s=r(44349);const a={etcdCA:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/pki/etcd/ca.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/pki/etcd/ca.crt`,csrPath:"",crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/etcd-ca.conf`,keySize:"2048",cname:"etcd-ca"},kubernetesCA:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/pki/ca.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/pki/ca.crt`,csrPath:"",crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/ca.conf`,keySize:"2048",cname:"kubernetes"},frontProxyCA:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/pki/front-proxy-ca.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/pki/front-proxy-ca.crt`,csrPath:"",crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/front-proxy-ca.conf`,keySize:"2048",cname:"front-proxy-ca"},kubernetesControllerManagerClient:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/kubeconfig/controller-manager-client-key.pem`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/kubeconfig/controller-manager-client.pem`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/controller-manager-client.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/controller-manager-client.conf`,keySize:"2048",cname:"system:kube-controller-manager"},kubernetesControllerManagerServer:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/pki/controller-manager-server.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/pki/controller-manager-server.crt`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/controller-manager-server.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/controller-manager-server.conf`,keySize:"2048",cname:"system:kube-controller-manager-server"},etcdClient:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/pki/etcd/healthcheck-client.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/pki/etcd/healthcheck-client.crt`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/etcd-client.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/healthcheck-client.conf`,keySize:"2048",cname:"kube-etcd-healthcheck-client"},etcdServer:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/pki/etcd/server.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/pki/etcd/server.crt`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/etcd-server.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/etcd-server.conf`,keySize:"2048",cname:""},etcdPeer:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/pki/etcd/peer.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/pki/etcd/peer.crt`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/etcd-peer.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/etcd-peer.conf`,keySize:"2048",cname:""},kubernetesKubeletClient:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/pki/apiserver-kubelet-client.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/pki/apiserver-kubelet-client.crt`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/apiserver-kubelet-client.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/apiserver-kubelet-client.conf`,keySize:"2048",cname:"kube-apiserver-kubelet-client"},kubernetesFrontProxyClient:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/pki/front-proxy-client.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/pki/front-proxy-client.crt`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/front-proxy-client.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/front-proxy-client.conf`,keySize:"2048",cname:"front-proxy-client"},kubernetesRbacProxyServer:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/pki/rbac-proxy-server.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/pki/rbac-proxy-server.crt`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/rbac-proxy-server.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/rbac-proxy-server.conf`,keySize:"2048",cname:"system:kube-rbac-proxy"},kubernetesRbacProxyClient:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/pki/rbac-proxy-client.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/pki/rbac-proxy-client.crt`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/rbac-proxy-client.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/rbac-proxy-client.conf`,keySize:"2048",cname:"system:kube-rbac-proxy"},kubernetesEtcdClient:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/pki/apiserver-etcd-client.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/pki/apiserver-etcd-client.crt`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/apiserver-etcd-client.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/apiserver-etcd-client.conf`,keySize:"2048",cname:"kube-apiserver-etcd-client"},kubernetesServer:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/pki/apiserver.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/pki/apiserver.crt`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/apiserver.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/apiserver.conf`,keySize:"2048",cname:"kube-apiserver"},kubernetesSuperAdminClient:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/kubeconfig/super-admin.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/kubeconfig/super-admin.crt`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/super-admin.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/super-admin.conf`,keySize:"2048",cname:"kubernetes-super-admin"},kubernetesAdminClient:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/kubeconfig/admin.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/kubeconfig/admin.crt`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/admin.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/admin.conf`,keySize:"2048",cname:"kubernetes-admin"},kubernetesSA:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/pki/sa.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/pki/sa.pub`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubeletClient:{keyPath:`${s.M.kuberneteKubeletFolderPath.value}/pki/kubelet-client-key.pem`,crtPath:`${s.M.kuberneteKubeletFolderPath.value}/pki/kubelet-client.pem`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/kubelet-client.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/kubelet-client.conf`,keySize:"2048",cname:""},kubeletServer:{keyPath:`${s.M.kuberneteKubeletFolderPath.value}/pki/kubelet-server-key.pem`,crtPath:`${s.M.kuberneteKubeletFolderPath.value}/pki/kubelet-server.pem`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/kubelet-server.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/kubelet-server.conf`,keySize:"2048",cname:""},kubeletCurrentClient:{keyPath:"",crtPath:`${s.M.kuberneteKubeletFolderPath.value}/pki/kubelet-client-current.pem`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubeletNowClient:{keyPath:"",crtPath:`${s.M.kuberneteKubeletFolderPath.value}/pki/kubelet-client-$(date '+%Y-%m-%d-%H-%M-%S').pem`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubeletCurrentServer:{keyPath:"",crtPath:`${s.M.kuberneteKubeletFolderPath.value}/pki/kubelet-server-current.pem`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubeletNowServer:{keyPath:"",crtPath:`${s.M.kuberneteKubeletFolderPath.value}/pki/kubelet-server-$(date '+%Y-%m-%d-%H-%M-%S').pem`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubernetesSchedulerClient:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/kubeconfig/scheduler-client-key.pem`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/kubeconfig/scheduler-client.pem`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/scheduler-client.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/scheduler-client.conf`,keySize:"2048",cname:"system:kube-scheduler"},kubernetesSchedulerServer:{keyPath:`${s.M.kubernetesBaseFolderPath.value}/pki/scheduler-server.key`,crtPath:`${s.M.kubernetesBaseFolderPath.value}/pki/scheduler-server.crt`,csrPath:`${s.M.kubernetesBaseFolderPath.value}/openssl/csr/scheduler-server.csr`,crtConf:`${s.M.kubernetesBaseFolderPath.value}/openssl/scheduler-server.conf`,keySize:"2048",cname:"system:kube-scheduler-server"}};r.d(t,["$",0,a])},95538(e,t,r){var s=r(65742),a=r(285);const d={name:{value:"${FULL_HOST_NAME}"},initialCluster:{value:"${ETCD_INITIAL_CLUSTER}"},initialAdvertisePeerUrls:{value:`https://\${MACHINE_LOCAL_ADDRESS}:${a.h.etcdPeer.portNumber}`},initialClusterToken:{value:"etcd"},initialClusterState:{value:"new"},peerCertFile:{value:`${s.$.etcdPeer.crtPath}`},peerKeyFile:{value:`${s.$.etcdPeer.keyPath}`},peerTrustedCAFile:{value:`${s.$.etcdCA.crtPath}`},peerClientCertAuth:{value:"true"},certFile:{value:`${s.$.etcdServer.crtPath}`},keyFile:{value:`${s.$.etcdServer.keyPath}`},trustedCAFile:{value:`${s.$.etcdCA.crtPath}`},listenClientUrls:{value:`https://0.0.0.0:${a.h.etcdServer.portNumber}`},listenPeerUrls:{value:`https://0.0.0.0:${a.h.etcdPeer.portNumber}`},listenMetricsUrls:{value:`http://127.0.0.1:${a.h.etcdMetricServer.portNumber}`},dataDir:{value:"/var/lib/etcd"},quotaBackendBytes:{value:"10737418240"},clientCertAuth:{value:"true"},heartbeatInterval:{value:"250"},electionTimeout:{value:"1500"},maxWals:{value:"10"},autoCompactionRetention:{value:"8"},metrics:{value:"extensive"},logger:{value:"zap"},advertiseClientUrls:{value:`https://\${MACHINE_LOCAL_ADDRESS}:${a.h.etcdServer.portNumber}`},workDir:{value:"/tmp/etcd"},dbPath:{value:"/var/lib/etcd/member/snap/db"},snapshotCount:{value:"10000"}};r.d(t,["D",0,d])},285(e,t,r){r.d(t,["h",0,{etcdServer:{portNumber:"2379"},etcdPeer:{portNumber:"2380"},etcdMetricServer:{portNumber:"2381"},kubeAPIServer:{portNumber:"6443"},kubeControllerManager:{portNumber:"10257"},kubeScheduler:{portNumber:"10259"},kubeletHealthz:{portNumber:"10248"},kubeletServer:{portNumber:"10250"},kubeletReadOnlyPort:{portNumber:"10255"}}])}}]);