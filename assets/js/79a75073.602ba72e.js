"use strict";(Array.isArray(globalThis.webpackChunkdocumentation)?globalThis.webpackChunkdocumentation:globalThis.webpackChunkdocumentation=[]).push([[3634],{36123(e,r,t){t.r(r),t.d(r,{assets:()=>h,contentTitle:()=>b,default:()=>y,frontMatter:()=>p,metadata:()=>a,toc:()=>m});const a=JSON.parse('{"id":"tech-docs/kubernetes/additional-setup/upload-configs/uploadConfigsInitComponent","title":"uploadConfigsInitComponent","description":"\u0412 \u044d\u0442\u043e\u043c \u0440\u0430\u0437\u0434\u0435\u043b\u0435 \u043e\u043f\u0438\u0441\u0430\u043d\u0430 \u0438\u043d\u0441\u0442\u0440\u0443\u043a\u0446\u0438\u044f \u043f\u043e \u0437\u0430\u0433\u0440\u0443\u0437\u043a\u0435 \u0430\u043a\u0442\u0443\u0430\u043b\u044c\u043d\u043e\u0439 \u043a\u043e\u043d\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u0438 Kubeadm \u0438 Kubelet \u0432 \u0443\u043f\u0440\u0430\u0432\u043b\u044f\u044e\u0449\u0438\u0439 \u043a\u043e\u043d\u0442\u0443\u0440 Kubernetes \u0432 \u0432\u0438\u0434\u0435 \u0440\u0435\u0441\u0443\u0440\u0441\u0430 ConfigMap. \u042d\u0442\u043e\u0442 \u043f\u043e\u0434\u0445\u043e\u0434 \u0443\u043f\u0440\u043e\u0449\u0430\u0435\u0442 \u0443\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u0438\u0435 \u0438\u0437\u043c\u0435\u043d\u0435\u043d\u0438\u044f\u043c\u0438 \u0432 \u043a\u043e\u043d\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u0438 \u0443\u0437\u043b\u043e\u0432 Kubernetes, \u043e\u0445\u0432\u0430\u0442\u044b\u0432\u0430\u044f \u043a\u0430\u043a \u0440\u0430\u0431\u043e\u0447\u0438\u0435 (worker), \u0442\u0430\u043a \u0438 \u0443\u043f\u0440\u0430\u0432\u043b\u044f\u044e\u0449\u0438\u0435 (master) \u0443\u0437\u043b\u044b.","source":"@site/docs/tech-docs/kubernetes/additional-setup/upload-configs/uploadConfigsInitComponent.mdx","sourceDirName":"tech-docs/kubernetes/additional-setup/upload-configs","slug":"/tech-docs/kubernetes/additional-setup/upload-configs/uploadConfigsInitComponent","permalink":"/tech-docs/kubernetes/additional-setup/upload-configs/uploadConfigsInitComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=t(74848),n=t(28453),o=t(9792),c=t(59804),l=t(57390),i=t(84146),u=t(12480),d=t(26225),k=t(44349);const p={},b=void 0,h={},m=[];function v(e){const r={admonition:"admonition",blockquote:"blockquote",code:"code",p:"p",...(0,n.R)(),...e.components},{Details:t}=r;return t||function(e,r){throw new Error("Expected "+(r?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r.admonition,{title:"\u041e\u0431\u0440\u0430\u0442\u0438\u0442\u0435 \u0432\u043d\u0438\u043c\u0430\u043d\u0438\u0435",type:"warning",children:(0,s.jsxs)(r.p,{children:["\u0412 \u044d\u0442\u043e\u043c \u0440\u0430\u0437\u0434\u0435\u043b\u0435 \u043e\u043f\u0438\u0441\u0430\u043d\u0430 \u0438\u043d\u0441\u0442\u0440\u0443\u043a\u0446\u0438\u044f \u043f\u043e \u0437\u0430\u0433\u0440\u0443\u0437\u043a\u0435 \u0430\u043a\u0442\u0443\u0430\u043b\u044c\u043d\u043e\u0439 \u043a\u043e\u043d\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u0438 ",(0,s.jsx)(r.code,{children:"Kubeadm"})," \u0438 ",(0,s.jsx)(r.code,{children:"Kubelet"})," \u0432 \u0443\u043f\u0440\u0430\u0432\u043b\u044f\u044e\u0449\u0438\u0439 \u043a\u043e\u043d\u0442\u0443\u0440 Kubernetes \u0432 \u0432\u0438\u0434\u0435 \u0440\u0435\u0441\u0443\u0440\u0441\u0430 ",(0,s.jsx)(r.code,{children:"ConfigMap"}),". \u042d\u0442\u043e\u0442 \u043f\u043e\u0434\u0445\u043e\u0434 \u0443\u043f\u0440\u043e\u0449\u0430\u0435\u0442 \u0443\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u0438\u0435 \u0438\u0437\u043c\u0435\u043d\u0435\u043d\u0438\u044f\u043c\u0438 \u0432 \u043a\u043e\u043d\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u0438 \u0443\u0437\u043b\u043e\u0432 Kubernetes, \u043e\u0445\u0432\u0430\u0442\u044b\u0432\u0430\u044f \u043a\u0430\u043a \u0440\u0430\u0431\u043e\u0447\u0438\u0435 (",(0,s.jsx)(r.code,{children:"worker"}),"), \u0442\u0430\u043a \u0438 \u0443\u043f\u0440\u0430\u0432\u043b\u044f\u044e\u0449\u0438\u0435 (",(0,s.jsx)(r.code,{children:"master"}),") \u0443\u0437\u043b\u044b."]})}),"\n",(0,s.jsxs)(r.p,{children:["\u0412 ConfigMap \u0441\u043e\u0445\u0440\u0430\u043d\u044f\u0435\u0442\u0441\u044f \u0442\u0430 \u0436\u0435 \u043a\u043e\u043d\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u044f ",(0,s.jsx)(r.code,{children:"ClusterConfiguration"})," ",(0,s.jsx)(r.code,{children:"v1beta4"}),", \u0447\u0442\u043e \u0438 \u0432 \u0448\u0430\u0431\u043b\u043e\u043d\u0435 \u0438\u043d\u0438\u0446\u0438\u0430\u043b\u0438\u0437\u0430\u0446\u0438\u0438. ConfigMap ",(0,s.jsx)(r.code,{children:"kubelet-config"})," \u0437\u0430\u0434\u0430\u0451\u0442 \u043e\u0431\u0449\u0438\u0435 \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438 \u0434\u043b\u044f kubeadm. \u0420\u0430\u0431\u043e\u0442\u0430\u044e\u0449\u0438\u0439 kubelet \u0447\u0438\u0442\u0430\u0435\u0442 \u043b\u043e\u043a\u0430\u043b\u044c\u043d\u044b\u0439 \u0444\u0430\u0439\u043b ",(0,s.jsx)(r.code,{children:"config-custom.yaml"}),". \u041f\u0440\u0438 \u0441\u043c\u0435\u043d\u0435 DNS \u043e\u0431\u043d\u043e\u0432\u0438\u0442\u0435 \u044d\u0442\u043e\u0442 \u0444\u0430\u0439\u043b \u043d\u0430 \u043a\u0430\u0436\u0434\u043e\u043c \u0443\u0437\u043b\u0435 \u0438 \u043f\u0435\u0440\u0435\u0437\u0430\u043f\u0443\u0441\u0442\u0438\u0442\u0435 \u0441\u043b\u0443\u0436\u0431\u0443."]}),"\n",(0,s.jsxs)(c.A,{groupId:"install-type",children:[(0,s.jsxs)(o.A,{value:"HardWay",children:[(0,s.jsx)("h4",{children:"\u041f\u0435\u0440\u0435\u043c\u0435\u043d\u043d\u044b\u0435 \u043e\u043a\u0440\u0443\u0436\u0435\u043d\u0438\u044f \u0434\u043b\u044f \u0448\u0430\u0431\u043b\u043e\u043d\u0430 \u043a\u043e\u043d\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u043e\u043d\u043d\u043e\u0433\u043e \u0444\u0430\u0439\u043b\u0430"}),(0,s.jsx)(l.A,{language:"bash",children:i.A`
      export CLUSTER_NAME='${k.M.clusterName.value}'
      export BASE_DOMAIN='${k.M.kubernetesBaseDomain.value}'
      export INTERNAL_API=api.${k.M.kubernetesClusterExternalDomain.value}
      export AUTH_EXTRA_GROUPS="system:bootstrappers:kubeadm:default-node-token"
    `}),(0,s.jsxs)(t,{className:"custom-gray-block",children:[(0,s.jsx)("summary",{children:"kubeadm-config"}),(0,s.jsxs)(r.blockquote,{children:["\n",(0,s.jsxs)(r.p,{children:["\u0414\u0430\u043d\u043d\u044b\u0439 \u0431\u043b\u043e\u043a \u043d\u0435\u043e\u0431\u0445\u043e\u0434\u0438\u043c, \u0447\u0442\u043e\u0431\u044b \u0440\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u044c \u043d\u043e\u0434\u0430\u043c \u0447\u0438\u0442\u0430\u0442\u044c ConfigMap ",(0,s.jsx)(r.code,{children:"kubeadm-config"})," \u0432 \u043f\u0440\u043e\u0441\u0442\u0440\u0430\u043d\u0441\u0442\u0432\u0435 \u0438\u043c\u0435\u043d ",(0,s.jsx)(r.code,{children:"kube-system"}),":"]}),"\n"]}),(0,s.jsx)(l.A,{language:"bash",children:i.A`
        kubectl \\
          --kubeconfig=${k.M.kubernetesBaseFolderPath.value}/super-admin.conf \\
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
      `}),(0,s.jsxs)(r.blockquote,{children:["\n",(0,s.jsxs)(r.p,{children:["\u0414\u0430\u043d\u043d\u044b\u0439 \u0431\u043b\u043e\u043a \u043d\u0435\u043e\u0431\u0445\u043e\u0434\u0438\u043c, \u0447\u0442\u043e\u0431\u044b \u043f\u0440\u0438 \u0432\u044b\u043f\u043e\u043b\u043d\u0435\u043d\u0438\u0438 ",(0,s.jsx)(r.code,{children:"kubeadm join"})," \u0443\u0437\u0435\u043b \u043f\u043e\u043b\u0443\u0447\u0438\u043b \u0430\u043a\u0442\u0443\u0430\u043b\u044c\u043d\u044b\u0439 ",(0,s.jsx)(r.code,{children:"ClusterConfiguration"})," \u043e\u0442 \u0443\u043f\u0440\u0430\u0432\u043b\u044f\u044e\u0449\u0435\u0433\u043e \u043a\u043b\u0430\u0441\u0442\u0435\u0440\u0430 \u0438 \u043a\u043e\u0440\u0440\u0435\u043a\u0442\u043d\u043e \u043f\u0440\u0438\u0441\u043e\u0435\u0434\u0438\u043d\u0438\u043b\u0441\u044f \u043a control-plane."]}),"\n"]}),(0,s.jsx)(l.A,{language:"bash",children:i.A`
        kubectl \\
          --kubeconfig=${k.M.kubernetesBaseFolderPath.value}/super-admin.conf \\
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
      `})]}),(0,s.jsxs)(t,{className:"custom-gray-block",children:[(0,s.jsx)("summary",{children:"kubelet-config"}),(0,s.jsxs)(r.blockquote,{children:["\n",(0,s.jsxs)(r.p,{children:["\u0414\u0430\u043d\u043d\u044b\u0439 \u0431\u043b\u043e\u043a \u043d\u0435\u043e\u0431\u0445\u043e\u0434\u0438\u043c, \u0447\u0442\u043e\u0431\u044b \u0440\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u044c \u043d\u043e\u0434\u0430\u043c \u0447\u0438\u0442\u0430\u0442\u044c ConfigMap ",(0,s.jsx)(r.code,{children:"kubelet-config"})," \u0432 \u043f\u0440\u043e\u0441\u0442\u0440\u0430\u043d\u0441\u0442\u0432\u0435 \u0438\u043c\u0435\u043d ",(0,s.jsx)(r.code,{children:"kube-system"}),":"]}),"\n"]}),(0,s.jsx)(l.A,{language:"bash",children:i.A`
        kubectl \\
          --kubeconfig=${k.M.kubernetesBaseFolderPath.value}/super-admin.conf \\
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
      `}),(0,s.jsxs)(r.blockquote,{children:["\n",(0,s.jsxs)(r.p,{children:["\u0414\u0430\u043d\u043d\u044b\u0439 \u0431\u043b\u043e\u043a \u043d\u0435\u043e\u0431\u0445\u043e\u0434\u0438\u043c, \u0447\u0442\u043e\u0431\u044b \u043f\u0440\u0438 \u0432\u044b\u043f\u043e\u043b\u043d\u0435\u043d\u0438\u0438 ",(0,s.jsx)(r.code,{children:"kubeadm join"})," \u0443\u0437\u0435\u043b \u043f\u043e\u043b\u0443\u0447\u0438\u043b \u0430\u043a\u0442\u0443\u0430\u043b\u044c\u043d\u044b\u0439 ",(0,s.jsx)(r.code,{children:"kubelet-config"})," \u043e\u0442 \u0443\u043f\u0440\u0430\u0432\u043b\u044f\u044e\u0449\u0435\u0433\u043e \u043a\u043b\u0430\u0441\u0442\u0435\u0440\u0430 \u0438 \u043a\u043e\u0440\u0440\u0435\u043a\u0442\u043d\u043e \u043f\u0440\u0438\u0441\u043e\u0435\u0434\u0438\u043d\u0438\u043b\u0441\u044f \u043a control-plane."]}),"\n"]}),(0,s.jsx)(l.A,{language:"bash",children:i.A`
        kubectl \\
          --kubeconfig=${k.M.kubernetesBaseFolderPath.value}/super-admin.conf \\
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
      `})]})]}),(0,s.jsxs)(o.A,{value:"Kubeadm",children:[(0,s.jsx)("h4",{children:"\u041e\u0431\u043d\u043e\u0432\u043b\u0435\u043d\u0438\u0435 \u043a\u043e\u043d\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u0438"}),(0,s.jsx)(l.A,{language:"bash",children:i.A`
      kubeadm init phase upload-config all \\
        --config=${k.M.kubeadmBaseConfigPath.value}/kubeadm.yaml \\
        --kubeconfig=${k.M.kubernetesBaseFolderPath.value}/super-admin.conf
    `}),(0,s.jsx)(r.admonition,{type:"note",children:(0,s.jsx)(l.A,{language:"bash",children:i.A`
  [upload-config] Storing the configuration used in ConfigMap "kubeadm-config" in the "kube-system" Namespace
  [kubelet] Creating a ConfigMap "kubelet-config" in namespace kube-system with the configuration for the kubelets in the cluster
`})})]})]})]})}function y(e={}){const{wrapper:r}={...(0,n.R)(),...e.components};return r?(0,s.jsx)(r,{...e,children:(0,s.jsx)(v,{...e})}):v(e)}},65742(e,r,t){var a=t(44349);const s={etcdCA:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/pki/etcd/ca.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/pki/etcd/ca.crt`,csrPath:"",crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/etcd-ca.conf`,keySize:"2048",cname:"etcd-ca"},kubernetesCA:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/pki/ca.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/pki/ca.crt`,csrPath:"",crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/ca.conf`,keySize:"2048",cname:"kubernetes"},frontProxyCA:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/pki/front-proxy-ca.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/pki/front-proxy-ca.crt`,csrPath:"",crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/front-proxy-ca.conf`,keySize:"2048",cname:"front-proxy-ca"},kubernetesControllerManagerClient:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/kubeconfig/controller-manager-client-key.pem`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/kubeconfig/controller-manager-client.pem`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/controller-manager-client.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/controller-manager-client.conf`,keySize:"2048",cname:"system:kube-controller-manager"},kubernetesControllerManagerServer:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/pki/controller-manager-server.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/pki/controller-manager-server.crt`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/controller-manager-server.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/controller-manager-server.conf`,keySize:"2048",cname:"system:kube-controller-manager-server"},etcdClient:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/pki/etcd/healthcheck-client.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/pki/etcd/healthcheck-client.crt`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/etcd-client.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/healthcheck-client.conf`,keySize:"2048",cname:"kube-etcd-healthcheck-client"},etcdServer:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/pki/etcd/server.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/pki/etcd/server.crt`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/etcd-server.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/etcd-server.conf`,keySize:"2048",cname:""},etcdPeer:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/pki/etcd/peer.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/pki/etcd/peer.crt`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/etcd-peer.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/etcd-peer.conf`,keySize:"2048",cname:""},kubernetesKubeletClient:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/pki/apiserver-kubelet-client.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/pki/apiserver-kubelet-client.crt`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/apiserver-kubelet-client.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/apiserver-kubelet-client.conf`,keySize:"2048",cname:"kube-apiserver-kubelet-client"},kubernetesFrontProxyClient:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/pki/front-proxy-client.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/pki/front-proxy-client.crt`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/front-proxy-client.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/front-proxy-client.conf`,keySize:"2048",cname:"front-proxy-client"},kubernetesRbacProxyServer:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/pki/rbac-proxy-server.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/pki/rbac-proxy-server.crt`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/rbac-proxy-server.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/rbac-proxy-server.conf`,keySize:"2048",cname:"system:kube-rbac-proxy"},kubernetesRbacProxyClient:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/pki/rbac-proxy-client.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/pki/rbac-proxy-client.crt`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/rbac-proxy-client.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/rbac-proxy-client.conf`,keySize:"2048",cname:"system:kube-rbac-proxy"},kubernetesEtcdClient:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/pki/apiserver-etcd-client.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/pki/apiserver-etcd-client.crt`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/apiserver-etcd-client.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/apiserver-etcd-client.conf`,keySize:"2048",cname:"kube-apiserver-etcd-client"},kubernetesServer:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/pki/apiserver.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/pki/apiserver.crt`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/apiserver.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/apiserver.conf`,keySize:"2048",cname:"kube-apiserver"},kubernetesSuperAdminClient:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/kubeconfig/super-admin.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/kubeconfig/super-admin.crt`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/super-admin.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/super-admin.conf`,keySize:"2048",cname:"kubernetes-super-admin"},kubernetesAdminClient:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/kubeconfig/admin.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/kubeconfig/admin.crt`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/admin.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/admin.conf`,keySize:"2048",cname:"kubernetes-admin"},kubernetesSA:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/pki/sa.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/pki/sa.pub`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubeletClient:{keyPath:`${a.M.kuberneteKubeletFolderPath.value}/pki/kubelet-client-key.pem`,crtPath:`${a.M.kuberneteKubeletFolderPath.value}/pki/kubelet-client.pem`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/kubelet-client.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/kubelet-client.conf`,keySize:"2048",cname:""},kubeletServer:{keyPath:`${a.M.kuberneteKubeletFolderPath.value}/pki/kubelet-server-key.pem`,crtPath:`${a.M.kuberneteKubeletFolderPath.value}/pki/kubelet-server.pem`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/kubelet-server.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/kubelet-server.conf`,keySize:"2048",cname:""},kubeletCurrentClient:{keyPath:"",crtPath:`${a.M.kuberneteKubeletFolderPath.value}/pki/kubelet-client-current.pem`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubeletNowClient:{keyPath:"",crtPath:`${a.M.kuberneteKubeletFolderPath.value}/pki/kubelet-client-$(date '+%Y-%m-%d-%H-%M-%S').pem`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubeletCurrentServer:{keyPath:"",crtPath:`${a.M.kuberneteKubeletFolderPath.value}/pki/kubelet-server-current.pem`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubeletNowServer:{keyPath:"",crtPath:`${a.M.kuberneteKubeletFolderPath.value}/pki/kubelet-server-$(date '+%Y-%m-%d-%H-%M-%S').pem`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubernetesSchedulerClient:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/kubeconfig/scheduler-client-key.pem`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/kubeconfig/scheduler-client.pem`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/scheduler-client.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/scheduler-client.conf`,keySize:"2048",cname:"system:kube-scheduler"},kubernetesSchedulerServer:{keyPath:`${a.M.kubernetesBaseFolderPath.value}/pki/scheduler-server.key`,crtPath:`${a.M.kubernetesBaseFolderPath.value}/pki/scheduler-server.crt`,csrPath:`${a.M.kubernetesBaseFolderPath.value}/openssl/csr/scheduler-server.csr`,crtConf:`${a.M.kubernetesBaseFolderPath.value}/openssl/scheduler-server.conf`,keySize:"2048",cname:"system:kube-scheduler-server"}};t.d(r,["$",0,s])},68741(e,r,t){t.d(r,["M",0,{kubernetes:{value:"v1.36.7"},etcd:{value:"3.6.8-0"},etcdctl:{value:"v3.6.8"},runc:{value:"v1.6.0"},containerd:{value:"2.3.8"},crictl:{value:"v1.36.0"},ciliumChart:{value:"1.20.5"},coreDnsChart:{value:"1.50.8"},coreDns:{value:"1.15.0"}}])},99699(e,r,t){t.d(r,{DM:()=>l,He:()=>i,Hy:()=>W,O7:()=>V,QJ:()=>K,kr:()=>_,l6:()=>q});var a=t(84146),s=t(79902),n=t(68741),o=t(44349),c=t(285);const l="10.244.0.0/16",i="quay.io/brancz/kube-rbac-proxy:v0.23.1",u=`${o.M.kubernetesBaseFolderPath.value}/patches`,d=o.M.kubernetesBaseFolderPath.value,k=`${d}/pki`,p=`${k}/etcd`,b=o.M.kubernetesServiceCIDR.value,h=c.h.kubeAPIServer.portNumber,m=c.h.etcdServer.portNumber,v=c.h.etcdPeer.portNumber,y=c.h.etcdMetricServer.portNumber,f="127.0.0.1",P=`http://${f}:${y}`,g=c.h.kubeControllerManager.portNumber,$=c.h.kubeScheduler.portNumber,M=`${d}/controller-manager.conf`,C=`${d}/scheduler.conf`,x=`${d}/admission`,F="/var/lib/etcd";function S(e,r,t,a){return{name:e,hostPath:r,mountPath:r,pathType:t,readOnly:a}}const A={"kube-apiserver":[S("k8s-audit-policy",o.M.kubernetesAPIAuditPolicyPath.value,"File",!0),S("k8s-audit","/var/log/kubernetes/audit/","DirectoryOrCreate"),S("k8s-admission",x,"Directory",!0)],"kube-controller-manager":[S("k8s-controller-manager-crt",`${k}/controller-manager-server.crt`,"File",!0),S("k8s-controller-manager-key",`${k}/controller-manager-server.key`,"File",!0)],"kube-scheduler":[S("k8s-scheduler-crt",`${k}/scheduler-server.crt`,"File",!0),S("k8s-scheduler-key",`${k}/scheduler-server.key`,"File",!0)]},B={imageRepository:o.M.baseDockerRegistry.value,imageTag:n.M.etcd.value,dataDir:F,serverCertSANs:["127.0.0.1"],peerCertSANs:["127.0.0.1"]};function _(e,{podSubnet:r=l}={}){return{"kube-apiserver":{"admission-control-config-file":`${x}/admission-config.yaml`,"anonymous-auth":"true","api-audiences":"konnectivity-server","audit-log-batch-buffer-size":"10000","audit-log-batch-max-size":"50","audit-log-batch-max-wait":"5s","audit-log-maxage":"1","audit-log-maxbackup":"10","audit-log-maxsize":"1000","audit-log-mode":"batch","audit-log-path":o.M.kubernetesAPIAuditLogPath.value,"audit-policy-file":o.M.kubernetesAPIAuditPolicyPath.value,"authorization-mode":"Node,RBAC","client-ca-file":`${k}/ca.crt`,"enable-admission-plugins":["NamespaceLifecycle","LimitRanger","ServiceAccount","DefaultStorageClass","DefaultTolerationSeconds","MutatingAdmissionWebhook","ValidatingAdmissionWebhook","ResourceQuota","NodeRestriction","PodSecurity","StorageObjectInUseProtection","PersistentVolumeClaimResize","RuntimeClass"].join(","),"enable-aggregator-routing":"true","enable-bootstrap-token-auth":"true","etcd-cafile":`${p}/ca.crt`,"etcd-certfile":`${k}/apiserver-etcd-client.crt`,"etcd-keyfile":`${k}/apiserver-etcd-client.key`,"etcd-servers":`https://127.0.0.1:${m}`,"kubelet-client-certificate":`${k}/apiserver-kubelet-client.crt`,"kubelet-client-key":`${k}/apiserver-kubelet-client.key`,"logging-format":"json",profiling:"false","proxy-client-cert-file":`${k}/front-proxy-client.crt`,"proxy-client-key-file":`${k}/front-proxy-client.key`,"requestheader-allowed-names":"front-proxy-client","requestheader-client-ca-file":`${k}/front-proxy-ca.crt`,"requestheader-extra-headers-prefix":"X-Remote-Extra-","requestheader-group-headers":"X-Remote-Group","requestheader-username-headers":"X-Remote-User","service-account-issuer":`https://kubernetes.default.svc.${o.M.kubernetesClusterDomain.value}`,"service-account-key-file":`${k}/sa.pub`,"service-account-signing-key-file":`${k}/sa.key`,"service-cluster-ip-range":b,"tls-cert-file":`${k}/apiserver.crt`,"tls-private-key-file":`${k}/apiserver.key`,v:"2","watch-cache":"false"},"kube-controller-manager":{"authentication-kubeconfig":M,"authorization-always-allow-paths":"/healthz,/readyz,/livez,/metrics","authorization-kubeconfig":M,"bind-address":"127.0.0.1","client-ca-file":`${k}/ca.crt`,"cloud-provider":"external","cluster-cidr":r,"cluster-name":e,"cluster-signing-cert-file":`${k}/ca.crt`,"cluster-signing-duration":"720h0m0s","cluster-signing-key-file":`${k}/ca.key`,"concurrent-replicaset-syncs":"20",controllers:"*,bootstrapsigner,tokencleaner",kubeconfig:M,"logging-format":"json","node-monitor-grace-period":"40s","node-monitor-period":"5s","node-startup-grace-period":"1m0s",profiling:"false","requestheader-client-ca-file":`${k}/front-proxy-ca.crt`,"root-ca-file":`${k}/ca.crt`,"service-account-private-key-file":`${k}/sa.key`,"service-cluster-ip-range":b,"terminated-pod-gc-threshold":"50","tls-cert-file":`${k}/controller-manager-server.crt`,"tls-private-key-file":`${k}/controller-manager-server.key`,"use-service-account-credentials":"true",v:"2"},"kube-scheduler":{"bind-address":"127.0.0.1","leader-elect":"true","logging-format":"json","tls-cert-file":`${k}/scheduler-server.crt`,"tls-private-key-file":`${k}/scheduler-server.key`},etcd:{"auto-compaction-retention":"8","cert-file":`${p}/server.crt`,"client-cert-auth":"true","data-dir":F,"election-timeout":"1500","heartbeat-interval":"250","key-file":`${p}/server.key`,"listen-metrics-urls":P,logger:"zap","max-wals":"10",metrics:"extensive","peer-cert-file":`${p}/peer.crt`,"peer-client-cert-auth":"true","peer-key-file":`${p}/peer.key`,"peer-trusted-ca-file":`${p}/ca.crt`,"quota-backend-bytes":"10737418240","snapshot-count":"10000","trusted-ca-file":`${p}/ca.crt`}}}function j({hostPath:e,name:r,pathType:t}){return{hostPath:{path:e,type:t},name:r}}function z({mountPath:e,name:r,readOnly:t}){return{mountPath:e,name:r,readOnly:t}}function N(e,r=!1){return{runAsNonRoot:!0,runAsUser:e,runAsGroup:e,allowPrivilegeEscalation:!1,readOnlyRootFilesystem:!0,capabilities:{drop:["ALL"],...r&&{add:["NET_BIND_SERVICE"]}}}}const D={"kube-apiserver":{uid:65011,port:h,requests:{cpu:"250m"}},"kube-controller-manager":{uid:65012,port:g,requests:{cpu:"200m"}},"kube-scheduler":{uid:65013,port:$,requests:{cpu:"100m"}},etcd:{uid:65010,port:y,requests:{cpu:"100m",memory:"100Mi"}}},E=[S("rbac-proxy-server-crt",`${k}/rbac-proxy-server.crt`,"File",!0),S("rbac-proxy-server-key",`${k}/rbac-proxy-server.key`,"File",!0),S("rbac-proxy-client-crt",`${k}/rbac-proxy-client.crt`,"File",!0),S("rbac-proxy-client-key",`${k}/rbac-proxy-client.key`,"File",!0),S("rbac-proxy-kubeconfig",`${d}/rbac-proxy.conf`,"File",!0)],R=S("kube-ca",`${k}/ca.crt`,"File",!0),T=S("etcd-certs",p,"DirectoryOrCreate",!0),H=S("etcd-data",F,"DirectoryOrCreate"),I=[S("ca-certs","/etc/ssl/certs","DirectoryOrCreate",!0),S("etc-ca-certificates","/etc/ca-certificates","DirectoryOrCreate",!0),S("usr-local-share-ca-certificates","/usr/local/share/ca-certificates","DirectoryOrCreate",!0),S("usr-share-ca-certificates","/usr/share/ca-certificates","DirectoryOrCreate",!0)],O={"kube-apiserver":{dnsPolicy:"ClusterFirstWithHostNet",supplementalGroups:[65020]},"kube-controller-manager":{supplementalGroups:[65020]},"kube-scheduler":{},etcd:{}};function w(e){return{appArmorProfile:{type:"RuntimeDefault"},..."supplementalGroups"in O[e]&&{supplementalGroups:[65020]}}}function G(e){const r={"kube-controller-manager":11044,"kube-scheduler":11045,etcd:11047}[e],t=D[e].port,a="etcd"===e;return{name:"rbac-proxy",image:i,securityContext:N(65532),args:[`--secure-listen-address=0.0.0.0:${r}`,"--upstream="+(a?`${P}/`:`https://${f}:${t}`),...a?["--allow-paths=/metrics"]:[],`--tls-cert-file=${k}/rbac-proxy-server.crt`,`--tls-private-key-file=${k}/rbac-proxy-server.key`,...a?[]:[`--upstream-ca-file=${k}/ca.crt`,`--upstream-client-cert-file=${k}/rbac-proxy-client.crt`,`--upstream-client-key-file=${k}/rbac-proxy-client.key`],`--kubeconfig=${d}/rbac-proxy.conf`,...a?[]:["--auth-header-fields-enabled"],"--v=2"],ports:[{name:"https-metrics",containerPort:r,protocol:"TCP"}],volumeMounts:[...E,R].map(z)}}const L=e=>(0,s.As)(e,{lineWidth:0}).trimEnd();function q(e){return Object.entries(e).map(([e,r])=>({name:e,value:r}))}function K(e){return L(q(e))}function V(e){return a.A`
    install -d -m 0755 ${u}
    cat <<'EOF' > ${u}/${e}0+strategic.yaml
    ${function(e){const r={name:e,securityContext:N(D[e].uid,"kube-apiserver"===e)},t={apiVersion:"v1",kind:"Pod"},a=w(e);return L("kube-apiserver"===e?{...t,spec:{dnsPolicy:O[e].dnsPolicy,securityContext:a,containers:[r]}}:{...t,spec:{securityContext:a,containers:[{...r,..."etcd"===e&&{volumeMounts:[z(T)]},..."kube-controller-manager"===e&&{volumeMounts:[{mountPath:"/usr/libexec/kubernetes/kubelet-plugins/volume/exec",$patch:"delete"}]}},G(e)],volumes:[..."kube-controller-manager"===e?[{name:"flexvolume-dir",$patch:"delete"}]:[],...[R,...E].map(j)]}})}(e)}
    EOF
  `}function U(e,r,t,a){return{httpGet:{host:e,path:r,port:"probe-port",scheme:t},failureThreshold:a,timeoutSeconds:15,...3===a?{periodSeconds:1}:{initialDelaySeconds:10,periodSeconds:10}}}function W(e,r={}){const t=r.address??"${MACHINE_LOCAL_ADDRESS}",a=r.nodeName??"${FULL_HOST_NAME}",s=r.clusterName??o.M.clusterName.value,c="etcd"===e,l="kube-apiserver"===e,i="kube-controller-manager"===e,u=D[e],d=_(s,r)[e],p=function(e,r){const{address:t,nodeName:a,initialEtcdCluster:s=`${a}=https://${t}:${v}`,joinEtcd:n}=r;switch(e){case"kube-apiserver":return{"advertise-address":t,"allow-privileged":"true","kubelet-preferred-address-types":"InternalIP,ExternalIP,Hostname","secure-port":h};case"kube-controller-manager":return{"allocate-node-cidrs":"true","leader-elect":"true"};case"kube-scheduler":return{"authentication-kubeconfig":C,"authorization-kubeconfig":C,kubeconfig:C};case"etcd":return{"advertise-client-urls":`https://${t}:${m}`,"feature-gates":"InitialCorruptCheck=true","initial-advertise-peer-urls":`https://${t}:${v}`,"initial-cluster":s,...n&&{"initial-cluster-state":"existing"},"listen-client-urls":`https://127.0.0.1:${m},https://${t}:${m}`,"listen-peer-urls":`https://${t}:${v}`,name:a,"watch-progress-notify-interval":"5s"}}}(e,{...r,address:t,nodeName:a}),b=[e,...Object.entries({...p,...d}).map(([e,r])=>`--${e}=${r}`)],y=l?t:f,P=c?"HTTP":"HTTPS",g=i?"/healthz":"/livez",$=function(e){switch(e){case"etcd":return[T,H];case"kube-scheduler":return[...A[e],S("kubeconfig",C,"FileOrCreate",!0)];case"kube-apiserver":case"kube-controller-manager":return[...I,S("k8s-certs",k,"DirectoryOrCreate",!0),...A[e],..."kube-controller-manager"===e?[S("kubeconfig",M,"FileOrCreate",!0)]:[]].sort((e,r)=>e.name.localeCompare(r.name,"en"))}}(e),x=(c?[H,T]:$).map(z);return L({apiVersion:"v1",kind:"Pod",metadata:{annotations:l?{"kubeadm.kubernetes.io/kube-apiserver.advertise-address.endpoint":`${t}:${h}`}:c?{"kubeadm.kubernetes.io/etcd.advertise-client-urls":`https://${t}:${m}`}:void 0,labels:{component:e,tier:"control-plane"},name:e,namespace:"kube-system"},spec:{containers:[{command:b,image:`${o.M.baseDockerRegistry.value}/${e}:${c?B.imageTag:n.M.kubernetes.value}`,imagePullPolicy:"IfNotPresent",name:e,ports:[{name:"probe-port",containerPort:Number(u.port),protocol:"TCP"}],livenessProbe:U(y,g,P,8),readinessProbe:i?void 0:U(y,"/readyz",P,3),startupProbe:U(y,c?"/readyz":g,P,24),resources:{requests:u.requests},securityContext:N(u.uid,l),volumeMounts:x},...l?[]:[{...G(e),resources:{}}]],dnsPolicy:l?O["kube-apiserver"].dnsPolicy:void 0,hostNetwork:!0,priority:2000001e3,priorityClassName:"system-node-critical",securityContext:{...w(e),seccompProfile:{type:"RuntimeDefault"}},volumes:(l?$:[R,...E,...$]).map(j)},status:{}})}t.d(r,["sn",0,A,"w7",0,B])},12480(e,r,t){t.d(r,{I:()=>i,b:()=>l});var a=t(79902),s=t(68741),n=t(99699),o=t(44349),c=t(285);function l(e,r,t={}){const l=(0,n.kr)(e,t),i=t.baseDomain??o.M.kubernetesBaseDomain.value;return(0,a.As)({apiVersion:"kubeadm.k8s.io/v1beta4",kind:"ClusterConfiguration",clusterName:e,certificatesDir:`${o.M.kubernetesBaseFolderPath.value}/pki`,controlPlaneEndpoint:`${r}:${c.h.kubeAPIServer.portNumber}`,imageRepository:o.M.baseDockerRegistry.value,networking:{serviceSubnet:o.M.kubernetesServiceCIDR.value,podSubnet:t.podSubnet??n.DM,dnsDomain:o.M.kubernetesClusterDomain.value},kubernetesVersion:s.M.kubernetes.value,dns:{disabled:!0},proxy:{disabled:!0},etcd:{local:{...n.w7,extraArgs:(0,n.l6)(l.etcd)}},apiServer:{certSANs:["127.0.0.1",r,`api-int.${e}.${i}`,`api.${e}.internal`,`api-int.${e}.internal`],extraArgs:(0,n.l6)(l["kube-apiserver"]),extraVolumes:n.sn["kube-apiserver"]},controllerManager:{extraArgs:(0,n.l6)(l["kube-controller-manager"]),extraVolumes:n.sn["kube-controller-manager"]},scheduler:{extraArgs:(0,n.l6)(l["kube-scheduler"]),extraVolumes:n.sn["kube-scheduler"]}},{lineWidth:0}).trimEnd()}const i={data:{value:l("${CLUSTER_NAME}","${INTERNAL_API}",{baseDomain:"${BASE_DOMAIN}"})}}},26225(e,r,t){t.d(r,{$s:()=>d,Is:()=>l,Y4:()=>i,a9:()=>u,hy:()=>p,uD:()=>k});var a=t(84146),s=t(65742),n=t(44349),o=t(285);const c=a.A`
  failCgroupV1: true
  enableDebugFlagsHandler: false
  enableProfilingHandler: false
  enableSystemLogHandler: false
  protectKernelDefaults: true
  seccompDefault: true
`,l=a.A`
  vm.overcommit_memory = 1
  vm.panic_on_oom = 0
  kernel.panic = 10
  kernel.panic_on_oops = 1
  kernel.keys.root_maxkeys = 1000000
  kernel.keys.root_maxbytes = 25000000
`,i={"cloud-provider":"external",config:`${n.M.kuberneteKubeletFolderPath.value}/config-custom.yaml`,"node-labels":`node-group.wrapper.com/name=${n.M.clusterName.value}-control-plane`},u={config:`${n.M.kuberneteKubeletFolderPath.value}/config-custom.yaml`};function d(e){const r=e?i:u;return Object.entries(r).map(([e,r])=>`--${e}=${r}`).join(" ")}function k(e){return a.A`
    apiVersion: kubelet.config.k8s.io/v1beta1
    authentication:
      anonymous:
          enabled: false
      webhook:
          cacheTTL: 0s
          enabled: true
      x509:
        clientCAFile: "${s.$.kubernetesCA.crtPath}"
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
      - ${n.M.kubernetesDNSAddress.value}
    clusterDomain: ${n.M.kubernetesClusterDomain.value}
    containerLogMaxSize: "50Mi"
    containerRuntimeEndpoint: "unix://${n.M.criEndpoint.value}"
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
    staticPodPath: ${n.M.kubernetesBaseFolderPath.value}/manifests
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
  `}const p={data:{value:k(!1)}}},285(e,r,t){t.d(r,["h",0,{etcdServer:{portNumber:"2379"},etcdPeer:{portNumber:"2380"},etcdMetricServer:{portNumber:"2381"},kubeAPIServer:{portNumber:"6443"},kubeControllerManager:{portNumber:"10257"},kubeScheduler:{portNumber:"10259"},kubeletHealthz:{portNumber:"10248"},kubeletServer:{portNumber:"10250"},kubeletReadOnlyPort:{portNumber:"10255"}}])}}]);