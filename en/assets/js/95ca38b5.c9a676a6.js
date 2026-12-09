"use strict";(Array.isArray(globalThis.webpackChunkdocumentation)?globalThis.webpackChunkdocumentation:globalThis.webpackChunkdocumentation=[]).push([[3737,8851],{46835(e,r,t){t.r(r),t.d(r,{assets:()=>d,contentTitle:()=>u,default:()=>h,frontMatter:()=>l,metadata:()=>a,toc:()=>p});const a=JSON.parse('{"id":"tech-docs/kubernetes/additional-setup/upload-configs/all-configs","title":"5.2.4.3. Configuration upload","description":"This section covers uploading the current kubeadm and kubelet configuration to the cluster as a ConfigMap. This configuration is required for the correct execution of the kubeadm join command, as it is used during initialization of new control plane nodes.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/additional-setup/upload-configs/allUploadConfigsComponent.mdx","sourceDirName":"tech-docs/kubernetes/additional-setup/upload-configs","slug":"/tech-docs/kubernetes/additional-setup/upload-configs/all-configs","permalink":"/en/tech-docs/kubernetes/additional-setup/upload-configs/all-configs","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{"id":"all-configs","title":"5.2.4.3. Configuration upload"},"sidebar":"techDocs","previous":{"title":"5.2.4.2. \u0420\u043e\u043b\u0435\u0432\u0430\u044f \u043c\u043e\u0434\u0435\u043b\u044c","permalink":"/en/tech-docs/kubernetes/additional-setup/upload-rbac/all-rbac"},"next":{"title":"5.2.4.4. \u0417\u0430\u0433\u0440\u0443\u0437\u043a\u0430 \u0426\u0410","permalink":"/en/tech-docs/kubernetes/additional-setup/upload-ca/all-ca"}}');var n=t(74848),s=t(28453),o=t(34675),i=t(9792),c=t(59804);const l={id:"all-configs",title:"5.2.4.3. Configuration upload"},u=void 0,d={},p=[...o.toc];function k(e){const r={blockquote:"blockquote",code:"code",p:"p",...(0,s.R)(),...e.components},{Details:t}=r;return t||function(e,r){throw new Error("Expected "+(r?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.blockquote,{children:["\n",(0,n.jsxs)(r.p,{children:["This section covers uploading the current ",(0,n.jsx)(r.code,{children:"kubeadm"})," and ",(0,n.jsx)(r.code,{children:"kubelet"})," configuration to the cluster as a ",(0,n.jsx)(r.code,{children:"ConfigMap"}),". This configuration is required for the correct execution of the ",(0,n.jsx)(r.code,{children:"kubeadm join"})," command, as it is used during initialization of new control plane nodes.\nUploading the configuration centralizes cluster parameter management and ensures consistency across all nodes, including both ",(0,n.jsx)(r.code,{children:"master"})," and ",(0,n.jsx)(r.code,{children:"worker"})," nodes."]}),"\n"]}),"\n",(0,n.jsxs)(c.A,{groupId:"phase",children:[(0,n.jsx)(i.A,{value:"init",label:"Init",children:(0,n.jsxs)(t,{children:[(0,n.jsx)("summary",{children:(0,n.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,n.jsx)("p",{style:{marginBottom:0},children:"Uploading configuration to the cluster"}),(0,n.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,n.jsx)(o.default,{})]})}),(0,n.jsx)(i.A,{value:"join",label:"Join",children:(0,n.jsxs)(t,{children:[(0,n.jsx)("summary",{children:(0,n.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,n.jsx)("p",{style:{marginBottom:0},children:"Uploading configuration to the cluster"}),(0,n.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,n.jsxs)(r.p,{children:["When adding a new control plane node (",(0,n.jsx)(r.code,{children:"join"}),"), configuration upload is performed automatically\nas part of the ",(0,n.jsx)(r.code,{children:"kubeadm join"})," phase. The ",(0,n.jsx)(r.code,{children:"kubeadm"})," and ",(0,n.jsx)(r.code,{children:"kubelet"})," configuration is read from the existing ",(0,n.jsx)(r.code,{children:"ConfigMap"}),"\nin the ",(0,n.jsx)(r.code,{children:"kube-system"})," namespace, which was uploaded during the initialization of the first node."]}),(0,n.jsxs)(r.p,{children:["A separate manual ",(0,n.jsx)(r.code,{children:"upload-config"})," call is not required during join \u2014 ",(0,n.jsx)(r.code,{children:"kubeadm join"})," independently\nretrieves the necessary parameters from the cluster."]})]})})]})]})}function h(e={}){const{wrapper:r}={...(0,s.R)(),...e.components};return r?(0,n.jsx)(r,{...e,children:(0,n.jsx)(k,{...e})}):k(e)}},34675(e,r,t){t.r(r),t.d(r,{assets:()=>b,contentTitle:()=>h,default:()=>v,frontMatter:()=>k,metadata:()=>a,toc:()=>m});const a=JSON.parse('{"id":"tech-docs/kubernetes/additional-setup/upload-configs/uploadConfigsInitComponent","title":"uploadConfigsInitComponent","description":"This section describes the instructions for uploading the current Kubeadm and Kubelet configuration to the Kubernetes control plane as a ConfigMap resource. This approach simplifies managing configuration changes for Kubernetes nodes, covering both worker and master nodes.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/additional-setup/upload-configs/uploadConfigsInitComponent.mdx","sourceDirName":"tech-docs/kubernetes/additional-setup/upload-configs","slug":"/tech-docs/kubernetes/additional-setup/upload-configs/uploadConfigsInitComponent","permalink":"/en/tech-docs/kubernetes/additional-setup/upload-configs/uploadConfigsInitComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var n=t(74848),s=t(28453),o=t(9792),i=t(59804),c=t(57390),l=t(84146),u=t(12480),d=t(26225),p=t(44349);const k={},h=void 0,b={},m=[];function f(e){const r={admonition:"admonition",blockquote:"blockquote",code:"code",p:"p",...(0,s.R)(),...e.components},{Details:t}=r;return t||function(e,r){throw new Error("Expected "+(r?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.admonition,{title:"Note",type:"warning",children:(0,n.jsxs)(r.p,{children:["This section describes the instructions for uploading the current ",(0,n.jsx)(r.code,{children:"Kubeadm"})," and ",(0,n.jsx)(r.code,{children:"Kubelet"})," configuration to the Kubernetes control plane as a ",(0,n.jsx)(r.code,{children:"ConfigMap"})," resource. This approach simplifies managing configuration changes for Kubernetes nodes, covering both ",(0,n.jsx)(r.code,{children:"worker"})," and ",(0,n.jsx)(r.code,{children:"master"})," nodes."]})}),"\n",(0,n.jsxs)(r.p,{children:["The ConfigMap stores the same ",(0,n.jsx)(r.code,{children:"v1beta4"})," ",(0,n.jsx)(r.code,{children:"ClusterConfiguration"})," as the initialization template. The ",(0,n.jsx)(r.code,{children:"kubelet-config"})," ConfigMap supplies kubeadm with cluster-wide defaults. The running kubelet reads the local ",(0,n.jsx)(r.code,{children:"config-custom.yaml"})," file. Apply DNS changes to that file on each node and restart the service."]}),"\n",(0,n.jsxs)(i.A,{groupId:"install-type",children:[(0,n.jsxs)(o.A,{value:"HardWay",children:[(0,n.jsx)("h4",{children:"Environment variables for configuration file template"}),(0,n.jsx)(c.A,{language:"bash",children:l.A`
      export CLUSTER_NAME='${p.M.clusterName.value}'
      export BASE_DOMAIN='${p.M.kubernetesBaseDomain.value}'
      export INTERNAL_API=api.${p.M.kubernetesClusterExternalDomain.value}
      export AUTH_EXTRA_GROUPS="system:bootstrappers:kubeadm:default-node-token"
    `}),(0,n.jsxs)(t,{className:"custom-gray-block",children:[(0,n.jsx)("summary",{children:"kubeadm-config"}),(0,n.jsxs)(r.blockquote,{children:["\n",(0,n.jsxs)(r.p,{children:["This block is required to allow nodes to read the ",(0,n.jsx)(r.code,{children:"kubeadm-config"})," ConfigMap in the ",(0,n.jsx)(r.code,{children:"kube-system"})," namespace:"]}),"\n"]}),(0,n.jsx)(c.A,{language:"bash",children:l.A`
        kubectl \\
          --kubeconfig=${p.M.kubernetesBaseFolderPath.value}/super-admin.conf \\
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
      `}),(0,n.jsxs)(r.blockquote,{children:["\n",(0,n.jsxs)(r.p,{children:["This block is required so that when executing ",(0,n.jsx)(r.code,{children:"kubeadm join"}),", the node receives the current ",(0,n.jsx)(r.code,{children:"ClusterConfiguration"})," from the control cluster and correctly joins the control-plane."]}),"\n"]}),(0,n.jsx)(c.A,{language:"bash",children:l.A`
        kubectl \\
          --kubeconfig=${p.M.kubernetesBaseFolderPath.value}/super-admin.conf \\
          apply -f - <<EOF
        ---
        apiVersion: v1
        kind: ConfigMap
        metadata:
          name: kubeadm-config
          namespace: kube-system
        data:
          ClusterConfiguration: |
            ${u.I.data.value}
        EOF
      `})]}),(0,n.jsxs)(t,{className:"custom-gray-block",children:[(0,n.jsx)("summary",{children:"kubelet-config"}),(0,n.jsxs)(r.blockquote,{children:["\n",(0,n.jsxs)(r.p,{children:["This block is required to allow nodes to read the ",(0,n.jsx)(r.code,{children:"kubelet-config"})," ConfigMap in the ",(0,n.jsx)(r.code,{children:"kube-system"})," namespace:"]}),"\n"]}),(0,n.jsx)(c.A,{language:"bash",children:l.A`
        kubectl \\
          --kubeconfig=${p.M.kubernetesBaseFolderPath.value}/super-admin.conf \\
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
      `}),(0,n.jsxs)(r.blockquote,{children:["\n",(0,n.jsxs)(r.p,{children:["This block is required so that when executing ",(0,n.jsx)(r.code,{children:"kubeadm join"}),", the node receives the current ",(0,n.jsx)(r.code,{children:"kubelet-config"})," from the control cluster and correctly joins the control-plane."]}),"\n"]}),(0,n.jsx)(c.A,{language:"bash",children:l.A`
        kubectl \\
          --kubeconfig=${p.M.kubernetesBaseFolderPath.value}/super-admin.conf \\
          apply -f - <<EOF
        ---
        apiVersion: v1
        kind: ConfigMap
        metadata:
          name: kubelet-config
          namespace: kube-system
        data:
          kubelet: |
            ${d.hy.data.value}
        EOF
      `})]})]}),(0,n.jsxs)(o.A,{value:"Kubeadm",children:[(0,n.jsx)("h4",{children:"Configuration update"}),(0,n.jsx)(c.A,{language:"bash",children:l.A`
      kubeadm init phase upload-config all \\
        --config=${p.M.kubeadmBaseConfigPath.value}/kubeadm.yaml \\
        --kubeconfig=${p.M.kubernetesBaseFolderPath.value}/super-admin.conf
    `}),(0,n.jsx)(r.admonition,{type:"note",children:(0,n.jsx)(c.A,{language:"bash",children:l.A`
  [upload-config] Storing the configuration used in ConfigMap "kubeadm-config" in the "kube-system" Namespace
  [kubelet] Creating a ConfigMap "kubelet-config" in namespace kube-system with the configuration for the kubelets in the cluster
`})})]})]})]})}function v(e={}){const{wrapper:r}={...(0,s.R)(),...e.components};return r?(0,n.jsx)(r,{...e,children:(0,n.jsx)(f,{...e})}):f(e)}},65742(e,r,t){var a=t(44349);const n={etcdCA:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/pki/etcd/ca.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/pki/etcd/ca.crt`,csrPath:"",crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/etcd-ca.conf`,keySize:"2048",cname:"etcd-ca"},kubernetesCA:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/pki/ca.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/pki/ca.crt`,csrPath:"",crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/ca.conf`,keySize:"2048",cname:"kubernetes"},frontProxyCA:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/pki/front-proxy-ca.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/pki/front-proxy-ca.crt`,csrPath:"",crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/front-proxy-ca.conf`,keySize:"2048",cname:"front-proxy-ca"},kubernetesControllerManagerClient:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/kubeconfig/controller-manager-client-key.pem`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/kubeconfig/controller-manager-client.pem`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/controller-manager-client.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/controller-manager-client.conf`,keySize:"2048",cname:"system:kube-controller-manager"},kubernetesControllerManagerServer:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/pki/controller-manager-server.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/pki/controller-manager-server.crt`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/controller-manager-server.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/controller-manager-server.conf`,keySize:"2048",cname:"system:kube-controller-manager-server"},etcdClient:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/pki/etcd/healthcheck-client.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/pki/etcd/healthcheck-client.crt`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/etcd-client.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/healthcheck-client.conf`,keySize:"2048",cname:"kube-etcd-healthcheck-client"},etcdServer:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/pki/etcd/server.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/pki/etcd/server.crt`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/etcd-server.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/etcd-server.conf`,keySize:"2048",cname:""},etcdPeer:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/pki/etcd/peer.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/pki/etcd/peer.crt`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/etcd-peer.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/etcd-peer.conf`,keySize:"2048",cname:""},kubernetesKubeletClient:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/pki/apiserver-kubelet-client.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/pki/apiserver-kubelet-client.crt`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/apiserver-kubelet-client.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/apiserver-kubelet-client.conf`,keySize:"2048",cname:"kube-apiserver-kubelet-client"},kubernetesFrontProxyClient:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/pki/front-proxy-client.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/pki/front-proxy-client.crt`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/front-proxy-client.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/front-proxy-client.conf`,keySize:"2048",cname:"front-proxy-client"},kubernetesRbacProxyServer:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/pki/rbac-proxy-server.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/pki/rbac-proxy-server.crt`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/rbac-proxy-server.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/rbac-proxy-server.conf`,keySize:"2048",cname:"system:kube-rbac-proxy"},kubernetesRbacProxyClient:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/pki/rbac-proxy-client.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/pki/rbac-proxy-client.crt`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/rbac-proxy-client.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/rbac-proxy-client.conf`,keySize:"2048",cname:"system:kube-rbac-proxy"},kubernetesEtcdClient:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/pki/apiserver-etcd-client.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/pki/apiserver-etcd-client.crt`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/apiserver-etcd-client.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/apiserver-etcd-client.conf`,keySize:"2048",cname:"kube-apiserver-etcd-client"},kubernetesServer:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/pki/apiserver.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/pki/apiserver.crt`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/apiserver.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/apiserver.conf`,keySize:"2048",cname:"kube-apiserver"},kubernetesSuperAdminClient:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/kubeconfig/super-admin.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/kubeconfig/super-admin.crt`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/super-admin.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/super-admin.conf`,keySize:"2048",cname:"kubernetes-super-admin"},kubernetesAdminClient:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/kubeconfig/admin.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/kubeconfig/admin.crt`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/admin.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/admin.conf`,keySize:"2048",cname:"kubernetes-admin"},kubernetesSA:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/pki/sa.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/pki/sa.pub`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubeletClient:{keyPath:`${a.M.kuberneteKubeletFolderPath.value}/pki/kubelet-client-key.pem`,crtPath:`${a.M.kuberneteKubeletFolderPath.value}/pki/kubelet-client.pem`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/kubelet-client.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/kubelet-client.conf`,keySize:"2048",cname:""},kubeletServer:{keyPath:`${a.M.kuberneteKubeletFolderPath.value}/pki/kubelet-server-key.pem`,crtPath:`${a.M.kuberneteKubeletFolderPath.value}/pki/kubelet-server.pem`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/kubelet-server.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/kubelet-server.conf`,keySize:"2048",cname:""},kubeletCurrentClient:{keyPath:"",crtPath:`${a.M.kuberneteKubeletFolderPath.value}/pki/kubelet-client-current.pem`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubeletNowClient:{keyPath:"",crtPath:`${a.M.kuberneteKubeletFolderPath.value}/pki/kubelet-client-$(date '+%Y-%m-%d-%H-%M-%S').pem`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubeletCurrentServer:{keyPath:"",crtPath:`${a.M.kuberneteKubeletFolderPath.value}/pki/kubelet-server-current.pem`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubeletNowServer:{keyPath:"",crtPath:`${a.M.kuberneteKubeletFolderPath.value}/pki/kubelet-server-$(date '+%Y-%m-%d-%H-%M-%S').pem`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubernetesSchedulerClient:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/kubeconfig/scheduler-client-key.pem`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/kubeconfig/scheduler-client.pem`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/scheduler-client.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/scheduler-client.conf`,keySize:"2048",cname:"system:kube-scheduler"},kubernetesSchedulerServer:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/pki/scheduler-server.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/pki/scheduler-server.crt`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/scheduler-server.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/scheduler-server.conf`,keySize:"2048",cname:"system:kube-scheduler-server"}};t.d(r,["$",0,n])},68741(e,r,t){t.d(r,["M",0,{kubernetes:{value:"v1.36.7"},etcd:{value:"3.6.8-0"},etcdctl:{value:"v3.6.8"},runc:{value:"v1.6.0"},containerd:{value:"2.3.8"},crictl:{value:"v1.36.0"},ciliumChart:{value:"1.20.5"},coreDnsChart:{value:"1.50.8"},coreDns:{value:"1.15.0"}}])},99699(e,r,t){t.d(r,{DM:()=>c,He:()=>l,Hy:()=>W,O7:()=>V,QJ:()=>K,kr:()=>B,l6:()=>L});var a=t(84146),n=t(79902),s=t(68741),o=t(44349),i=t(285);const c="10.244.0.0/16",l="quay.io/brancz/kube-rbac-proxy:v0.23.1",u=`${o.M.kubernetesBaseFolderPath.value}/patches`,d=o.M.kubernetesBaseFolderPath.value,p=`${d}/pki`,k=`${p}/etcd`,h=o.M.kubernetesServiceCIDR.value,b=i.h.kubeAPIServer.portNumber,m=i.h.etcdServer.portNumber,f=i.h.etcdPeer.portNumber,v=i.h.etcdMetricServer.portNumber,g="127.0.0.1",y=`http://${g}:${v}`,P=i.h.kubeControllerManager.portNumber,$=i.h.kubeScheduler.portNumber,x=`${d}/controller-manager.conf`,M=`${d}/scheduler.conf`,C=`${d}/admission`,F="/var/lib/etcd";function S(e,r,t,a){return{name:e,hostPath:r,mountPath:r,pathType:t,readOnly:a}}const j={"kube-apiserver":[S("k8s-audit-policy",o.M.kubernetesAPIAuditPolicyPath.value,"File",!0),S("k8s-audit","/var/log/kubernetes/audit/","DirectoryOrCreate"),S("k8s-admission",C,"Directory",!0)],"kube-controller-manager":[S("k8s-controller-manager-crt",`${p}/controller-manager-server.crt`,"File",!0),S("k8s-controller-manager-key",`${p}/controller-manager-server.key`,"File",!0)],"kube-scheduler":[S("k8s-scheduler-crt",`${p}/scheduler-server.crt`,"File",!0),S("k8s-scheduler-key",`${p}/scheduler-server.key`,"File",!0)]},A={imageRepository:o.M.baseDockerRegistry.value,imageTag:s.M.etcd.value,dataDir:F,serverCertSANs:["127.0.0.1"],peerCertSANs:["127.0.0.1"]};function B(e,{podSubnet:r=c}={}){return{"kube-apiserver":{"admission-control-config-file":`${C}/admission-config.yaml`,"anonymous-auth":"true","api-audiences":"konnectivity-server","audit-log-batch-buffer-size":"10000","audit-log-batch-max-size":"50","audit-log-batch-max-wait":"5s","audit-log-maxage":"1","audit-log-maxbackup":"10","audit-log-maxsize":"1000","audit-log-mode":"batch","audit-log-path":o.M.kubernetesAPIAuditLogPath.value,"audit-policy-file":o.M.kubernetesAPIAuditPolicyPath.value,"authorization-mode":"Node,RBAC","client-ca-file":`${p}/ca.crt`,"enable-admission-plugins":["NamespaceLifecycle","LimitRanger","ServiceAccount","DefaultStorageClass","DefaultTolerationSeconds","MutatingAdmissionWebhook","ValidatingAdmissionWebhook","ResourceQuota","NodeRestriction","PodSecurity","StorageObjectInUseProtection","PersistentVolumeClaimResize","RuntimeClass"].join(","),"enable-aggregator-routing":"true","enable-bootstrap-token-auth":"true","etcd-cafile":`${k}/ca.crt`,"etcd-certfile":`${p}/apiserver-etcd-client.crt`,"etcd-keyfile":`${p}/apiserver-etcd-client.key`,"etcd-servers":`https://127.0.0.1:${m}`,"kubelet-client-certificate":`${p}/apiserver-kubelet-client.crt`,"kubelet-client-key":`${p}/apiserver-kubelet-client.key`,"logging-format":"json",profiling:"false","proxy-client-cert-file":`${p}/front-proxy-client.crt`,"proxy-client-key-file":`${p}/front-proxy-client.key`,"requestheader-allowed-names":"front-proxy-client","requestheader-client-ca-file":`${p}/front-proxy-ca.crt`,"requestheader-extra-headers-prefix":"X-Remote-Extra-","requestheader-group-headers":"X-Remote-Group","requestheader-username-headers":"X-Remote-User","service-account-issuer":`https://kubernetes.default.svc.${o.M.kubernetesClusterDomain.value}`,"service-account-key-file":`${p}/sa.pub`,"service-account-signing-key-file":`${p}/sa.key`,"service-cluster-ip-range":h,"tls-cert-file":`${p}/apiserver.crt`,"tls-private-key-file":`${p}/apiserver.key`,v:"2","watch-cache":"false"},"kube-controller-manager":{"authentication-kubeconfig":x,"authorization-always-allow-paths":"/healthz,/readyz,/livez,/metrics","authorization-kubeconfig":x,"bind-address":"127.0.0.1","client-ca-file":`${p}/ca.crt`,"cloud-provider":"external","cluster-cidr":r,"cluster-name":e,"cluster-signing-cert-file":`${p}/ca.crt`,"cluster-signing-duration":"720h0m0s","cluster-signing-key-file":`${p}/ca.key`,"concurrent-replicaset-syncs":"20",controllers:"*,bootstrapsigner,tokencleaner",kubeconfig:x,"logging-format":"json","node-monitor-grace-period":"40s","node-monitor-period":"5s","node-startup-grace-period":"1m0s",profiling:"false","requestheader-client-ca-file":`${p}/front-proxy-ca.crt`,"root-ca-file":`${p}/ca.crt`,"service-account-private-key-file":`${p}/sa.key`,"service-cluster-ip-range":h,"terminated-pod-gc-threshold":"50","tls-cert-file":`${p}/controller-manager-server.crt`,"tls-private-key-file":`${p}/controller-manager-server.key`,"use-service-account-credentials":"true",v:"2"},"kube-scheduler":{"bind-address":"127.0.0.1","leader-elect":"true","logging-format":"json","tls-cert-file":`${p}/scheduler-server.crt`,"tls-private-key-file":`${p}/scheduler-server.key`},etcd:{"auto-compaction-retention":"8","cert-file":`${k}/server.crt`,"client-cert-auth":"true","data-dir":F,"election-timeout":"1500","heartbeat-interval":"250","key-file":`${k}/server.key`,"listen-metrics-urls":y,logger:"zap","max-wals":"10",metrics:"extensive","peer-cert-file":`${k}/peer.crt`,"peer-client-cert-auth":"true","peer-key-file":`${k}/peer.key`,"peer-trusted-ca-file":`${k}/ca.crt`,"quota-backend-bytes":"10737418240","snapshot-count":"10000","trusted-ca-file":`${k}/ca.crt`}}}function T({hostPath:e,name:r,pathType:t}){return{hostPath:{path:e,type:t},name:r}}function z({mountPath:e,name:r,readOnly:t}){return{mountPath:e,name:r,readOnly:t}}function N(e,r=!1){return{runAsNonRoot:!0,runAsUser:e,runAsGroup:e,allowPrivilegeEscalation:!1,readOnlyRootFilesystem:!0,capabilities:{drop:["ALL"],...r&&{add:["NET_BIND_SERVICE"]}}}}const _={"kube-apiserver":{uid:65011,port:b,requests:{cpu:"250m"}},"kube-controller-manager":{uid:65012,port:P,requests:{cpu:"200m"}},"kube-scheduler":{uid:65013,port:$,requests:{cpu:"100m"}},etcd:{uid:65010,port:v,requests:{cpu:"100m",memory:"100Mi"}}},D=[S("rbac-proxy-server-crt",`${p}/rbac-proxy-server.crt`,"File",!0),S("rbac-proxy-server-key",`${p}/rbac-proxy-server.key`,"File",!0),S("rbac-proxy-client-crt",`${p}/rbac-proxy-client.crt`,"File",!0),S("rbac-proxy-client-key",`${p}/rbac-proxy-client.key`,"File",!0),S("rbac-proxy-kubeconfig",`${d}/rbac-proxy.conf`,"File",!0)],E=S("kube-ca",`${p}/ca.crt`,"File",!0),R=S("etcd-certs",k,"DirectoryOrCreate",!0),w=S("etcd-data",F,"DirectoryOrCreate"),H=[S("ca-certs","/etc/ssl/certs","DirectoryOrCreate",!0),S("etc-ca-certificates","/etc/ca-certificates","DirectoryOrCreate",!0),S("usr-local-share-ca-certificates","/usr/local/share/ca-certificates","DirectoryOrCreate",!0),S("usr-share-ca-certificates","/usr/share/ca-certificates","DirectoryOrCreate",!0)],I={"kube-apiserver":{dnsPolicy:"ClusterFirstWithHostNet",supplementalGroups:[65020]},"kube-controller-manager":{supplementalGroups:[65020]},"kube-scheduler":{},etcd:{}};function O(e){return{appArmorProfile:{type:"RuntimeDefault"},..."supplementalGroups"in I[e]&&{supplementalGroups:[65020]}}}function q(e){const r={"kube-controller-manager":11044,"kube-scheduler":11045,etcd:11047}[e],t=_[e].port,a="etcd"===e;return{name:"rbac-proxy",image:l,securityContext:N(65532),args:[`--secure-listen-address=0.0.0.0:${r}`,"--upstream="+(a?`${y}/`:`https://${g}:${t}`),...a?["--allow-paths=/metrics"]:[],`--tls-cert-file=${p}/rbac-proxy-server.crt`,`--tls-private-key-file=${p}/rbac-proxy-server.key`,...a?[]:[`--upstream-ca-file=${p}/ca.crt`,`--upstream-client-cert-file=${p}/rbac-proxy-client.crt`,`--upstream-client-key-file=${p}/rbac-proxy-client.key`],`--kubeconfig=${d}/rbac-proxy.conf`,...a?[]:["--auth-header-fields-enabled"],"--v=2"],ports:[{name:"https-metrics",containerPort:r,protocol:"TCP"}],volumeMounts:[...D,E].map(z)}}const G=e=>(0,n.As)(e,{lineWidth:0}).trimEnd();function L(e){return Object.entries(e).map(([e,r])=>({name:e,value:r}))}function K(e){return G(L(e))}function V(e){return a.A`
    install -d -m 0755 ${u}
    cat <<'EOF' > ${u}/${e}0+strategic.yaml
    ${function(e){const r={name:e,securityContext:N(_[e].uid,"kube-apiserver"===e)},t={apiVersion:"v1",kind:"Pod"},a=O(e);return G("kube-apiserver"===e?{...t,spec:{dnsPolicy:I[e].dnsPolicy,securityContext:a,containers:[r]}}:{...t,spec:{securityContext:a,containers:[{...r,..."etcd"===e&&{volumeMounts:[z(R)]},..."kube-controller-manager"===e&&{volumeMounts:[{mountPath:"/usr/libexec/kubernetes/kubelet-plugins/volume/exec",$patch:"delete"}]}},q(e)],volumes:[..."kube-controller-manager"===e?[{name:"flexvolume-dir",$patch:"delete"}]:[],...[E,...D].map(T)]}})}(e)}
    EOF
  `}function U(e,r,t,a){return{httpGet:{host:e,path:r,port:"probe-port",scheme:t},failureThreshold:a,timeoutSeconds:15,...3===a?{periodSeconds:1}:{initialDelaySeconds:10,periodSeconds:10}}}function W(e,r={}){const t=r.address??"${MACHINE_LOCAL_ADDRESS}",a=r.nodeName??"${FULL_HOST_NAME}",n=r.clusterName??o.M.clusterName.value,i="etcd"===e,c="kube-apiserver"===e,l="kube-controller-manager"===e,u=_[e],d=B(n,r)[e],k=function(e,r){const{address:t,nodeName:a,initialEtcdCluster:n=`${a}=https://${t}:${f}`,joinEtcd:s}=r;switch(e){case"kube-apiserver":return{"advertise-address":t,"allow-privileged":"true","kubelet-preferred-address-types":"InternalIP,ExternalIP,Hostname","secure-port":b};case"kube-controller-manager":return{"allocate-node-cidrs":"true","leader-elect":"true"};case"kube-scheduler":return{"authentication-kubeconfig":M,"authorization-kubeconfig":M,kubeconfig:M};case"etcd":return{"advertise-client-urls":`https://${t}:${m}`,"feature-gates":"InitialCorruptCheck=true","initial-advertise-peer-urls":`https://${t}:${f}`,"initial-cluster":n,...s&&{"initial-cluster-state":"existing"},"listen-client-urls":`https://127.0.0.1:${m},https://${t}:${m}`,"listen-peer-urls":`https://${t}:${f}`,name:a,"watch-progress-notify-interval":"5s"}}}(e,{...r,address:t,nodeName:a}),h=[e,...Object.entries({...k,...d}).map(([e,r])=>`--${e}=${r}`)],v=c?t:g,y=i?"HTTP":"HTTPS",P=l?"/healthz":"/livez",$=function(e){switch(e){case"etcd":return[R,w];case"kube-scheduler":return[...j[e],S("kubeconfig",M,"FileOrCreate",!0)];case"kube-apiserver":case"kube-controller-manager":return[...H,S("k8s-certs",p,"DirectoryOrCreate",!0),...j[e],..."kube-controller-manager"===e?[S("kubeconfig",x,"FileOrCreate",!0)]:[]].sort((e,r)=>e.name.localeCompare(r.name,"en"))}}(e),C=(i?[w,R]:$).map(z);return G({apiVersion:"v1",kind:"Pod",metadata:{annotations:c?{"kubeadm.kubernetes.io/kube-apiserver.advertise-address.endpoint":`${t}:${b}`}:i?{"kubeadm.kubernetes.io/etcd.advertise-client-urls":`https://${t}:${m}`}:void 0,labels:{component:e,tier:"control-plane"},name:e,namespace:"kube-system"},spec:{containers:[{command:h,image:`${o.M.baseDockerRegistry.value}/${e}:${i?A.imageTag:s.M.kubernetes.value}`,imagePullPolicy:"IfNotPresent",name:e,ports:[{name:"probe-port",containerPort:Number(u.port),protocol:"TCP"}],livenessProbe:U(v,P,y,8),readinessProbe:l?void 0:U(v,"/readyz",y,3),startupProbe:U(v,i?"/readyz":P,y,24),resources:{requests:u.requests},securityContext:N(u.uid,c),volumeMounts:C},...c?[]:[{...q(e),resources:{}}]],dnsPolicy:c?I["kube-apiserver"].dnsPolicy:void 0,hostNetwork:!0,priority:2000001e3,priorityClassName:"system-node-critical",securityContext:{...O(e),seccompProfile:{type:"RuntimeDefault"}},volumes:(c?$:[E,...D,...$]).map(T)},status:{}})}t.d(r,["sn",0,j,"w7",0,A])},12480(e,r,t){t.d(r,{I:()=>l,b:()=>c});var a=t(79902),n=t(68741),s=t(99699),o=t(44349),i=t(285);function c(e,r,t={}){const c=(0,s.kr)(e,t),l=t.baseDomain??o.M.kubernetesBaseDomain.value;return(0,a.As)({apiVersion:"kubeadm.k8s.io/v1beta4",kind:"ClusterConfiguration",clusterName:e,certificatesDir:`${o.M.kubernetesBaseFolderPath.value}/pki`,controlPlaneEndpoint:`${r}:${i.h.kubeAPIServer.portNumber}`,imageRepository:o.M.baseDockerRegistry.value,networking:{serviceSubnet:o.M.kubernetesServiceCIDR.value,podSubnet:t.podSubnet??s.DM,dnsDomain:o.M.kubernetesClusterDomain.value},kubernetesVersion:n.M.kubernetes.value,dns:{disabled:!0},proxy:{disabled:!0},etcd:{local:{...s.w7,extraArgs:(0,s.l6)(c.etcd)}},apiServer:{certSANs:["127.0.0.1",r,`api-int.${e}.${l}`,`api.${e}.internal`,`api-int.${e}.internal`],extraArgs:(0,s.l6)(c["kube-apiserver"]),extraVolumes:s.sn["kube-apiserver"]},controllerManager:{extraArgs:(0,s.l6)(c["kube-controller-manager"]),extraVolumes:s.sn["kube-controller-manager"]},scheduler:{extraArgs:(0,s.l6)(c["kube-scheduler"]),extraVolumes:s.sn["kube-scheduler"]}},{lineWidth:0}).trimEnd()}const l={data:{value:c("${CLUSTER_NAME}","${INTERNAL_API}",{baseDomain:"${BASE_DOMAIN}"})}}},26225(e,r,t){t.d(r,{$s:()=>d,Is:()=>c,Y4:()=>l,a9:()=>u,hy:()=>k,uD:()=>p});var a=t(84146),n=t(65742),s=t(44349),o=t(285);const i=a.A`
  failCgroupV1: true
  enableDebugFlagsHandler: false
  enableProfilingHandler: false
  enableSystemLogHandler: false
  protectKernelDefaults: true
  seccompDefault: true
`,c=a.A`
  vm.overcommit_memory = 1
  vm.panic_on_oom = 0
  kernel.panic = 10
  kernel.panic_on_oops = 1
  kernel.keys.root_maxkeys = 1000000
  kernel.keys.root_maxbytes = 25000000
`,l={"cloud-provider":"external",config:`${s.M.kuberneteKubeletFolderPath.value}/config-custom.yaml`,"node-labels":`node-group.wrapper.com/name=${s.M.clusterName.value}-control-plane`},u={config:`${s.M.kuberneteKubeletFolderPath.value}/config-custom.yaml`};function d(e){const r=e?l:u;return Object.entries(r).map(([e,r])=>`--${e}=${r}`).join(" ")}function p(e){return a.A`
    apiVersion: kubelet.config.k8s.io/v1beta1
    authentication:
      anonymous:
          enabled: false
      webhook:
          cacheTTL: 0s
          enabled: true
      x509:
        clientCAFile: "${n.$.kubernetesCA.crtPath}"
    authorization:
      mode: Webhook
      webhook:
        cacheAuthorizedTTL: 0s
        cacheUnauthorizedTTL: 0s
    cgroupDriver: systemd
    ${e?i:""}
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
      - ${s.M.kubernetesDNSAddress.value}
    clusterDomain: ${s.M.kubernetesClusterDomain.value}
    containerLogMaxSize: "50Mi"
    containerRuntimeEndpoint: "unix://${s.M.criEndpoint.value}"
    cpuManagerReconcilePeriod: 0s
    fileCheckFrequency: 0s
    healthzBindAddress: 127.0.0.1
    healthzPort: ${o.h.kubeletHealthz.portNumber}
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
    staticPodPath: ${s.M.kubernetesBaseFolderPath.value}/manifests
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
  `}const k={data:{value:p(!1)}}},285(e,r,t){t.d(r,["h",0,{etcdServer:{portNumber:"2379"},etcdPeer:{portNumber:"2380"},etcdMetricServer:{portNumber:"2381"},kubeAPIServer:{portNumber:"6443"},kubeControllerManager:{portNumber:"10257"},kubeScheduler:{portNumber:"10259"},kubeletHealthz:{portNumber:"10248"},kubeletServer:{portNumber:"10250"},kubeletReadOnlyPort:{portNumber:"10255"}}])}}]);