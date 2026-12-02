"use strict";(Array.isArray(globalThis.webpackChunkdocumentation)?globalThis.webpackChunkdocumentation:globalThis.webpackChunkdocumentation=[]).push([[747,1663,2149,3207,8246],{54084(e,t,a){a.d(t,{Ay:()=>s});var r=a(74848),o=a(28453),n=a(44349),l=a(57390),i=a(84146);function u(e){const t={admonition:"admonition",p:"p",...(0,o.R)(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(t.admonition,{title:"Warning",type:"danger",children:(0,r.jsx)(t.p,{children:"Please note: during the Join phase, you cannot choose which manifests to generate \u2014 kubeadm creates all of them at once, in full."})}),"\n",(0,r.jsx)("h4",{children:"Manifest generation"}),"\n",(0,r.jsx)(l.A,{language:"bash",children:i.A`
  kubeadm join phase control-plane-prepare control-plane \\
    --config=${n.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,r.jsx)(t.admonition,{type:"note",children:(0,r.jsx)(l.A,{language:"bash",children:i.A`
  [preflight] Reading configuration from the cluster...
  [preflight] FYI: You can look at this config file with 'kubectl -n kube-system get cm kubeadm-config -o yaml'
  [control-plane] Using manifest folder "/etc/kubernetes/manifests"
  [control-plane] Creating static Pod manifest for "kube-apiserver"
  [control-plane] Creating static Pod manifest for "kube-controller-manager"
  [control-plane] Creating static Pod manifest for "kube-scheduler"
`})})]})}function s(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(u,{...e})}):u(e)}a.d(t,["RM",0,[]])},7228(e,t,a){a.r(t),a.d(t,{assets:()=>d,contentTitle:()=>c,default:()=>k,frontMatter:()=>s,metadata:()=>r,toc:()=>h});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeAPI/kubeadm","title":"kubeadm","description":"Manifest generation","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeAPI/kubeadm.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeAPI","slug":"/tech-docs/kubernetes/components/kubeAPI/kubeadm","permalink":"/en/tech-docs/kubernetes/components/kubeAPI/kubeadm","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var o=a(74848),n=a(28453),l=a(44349),i=a(57390),u=a(84146);const s={},c=void 0,d={},h=[];function v(e){const t={admonition:"admonition",...(0,n.R)(),...e.components};return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)("h4",{children:"Manifest generation"}),"\n",(0,o.jsx)(i.A,{language:"bash",children:u.A`
      kubeadm init phase  control-plane apiserver \\
        --config=${l.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
  `}),"\n",(0,o.jsx)(t.admonition,{type:"note",children:(0,o.jsx)(i.A,{language:"bash",children:u.A`
      #### Kube API
      [control-plane] Creating static Pod manifest for "apiserver"
  `})})]})}function k(e={}){const{wrapper:t}={...(0,n.R)(),...e.components};return t?(0,o.jsx)(t,{...e,children:(0,o.jsx)(v,{...e})}):v(e)}},24999(e,t,a){a.r(t),a.d(t,{assets:()=>c,contentTitle:()=>s,default:()=>v,frontMatter:()=>u,metadata:()=>r,toc:()=>d});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeAPI/setup","title":"Kubernetes API","description":"","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeAPI/setup.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeAPI","slug":"/tech-docs/kubernetes/components/kubeAPI/setup","permalink":"/en/tech-docs/kubernetes/components/kubeAPI/setup","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var o=a(74848),n=a(28453),l=a(74923),i=a(85029);const u={},s="Kubernetes API",c={},d=[...l.toc,...i.toc];function h(e){const t={h1:"h1",header:"header",...(0,n.R)(),...e.components};return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(t.header,{children:(0,o.jsx)(t.h1,{id:"kubernetes-api",children:"Kubernetes API"})}),"\n",(0,o.jsx)(l.default,{}),"\n",(0,o.jsx)(i.default,{})]})}function v(e={}){const{wrapper:t}={...(0,n.R)(),...e.components};return t?(0,o.jsx)(t,{...e,children:(0,o.jsx)(h,{...e})}):h(e)}},74923(e,t,a){a.r(t),a.d(t,{assets:()=>h,contentTitle:()=>d,default:()=>b,frontMatter:()=>c,metadata:()=>r,toc:()=>v});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeAPI/setupInitComponent","title":"setupInitComponent","description":"This section is optional and intended only for cases where this resource needs to be configured separately from the others.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeAPI/setupInitComponent.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeAPI","slug":"/tech-docs/kubernetes/components/kubeAPI/setupInitComponent","permalink":"/en/tech-docs/kubernetes/components/kubeAPI/setupInitComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var o=a(74848),n=a(28453),l=a(9792),i=a(59804),u=a(15944),s=a(7228);const c={},d=void 0,h={},v=[...u.toc,...s.toc];function k(e){const t={admonition:"admonition",p:"p",...(0,n.R)(),...e.components};return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(t.admonition,{title:"Note",type:"warning",children:(0,o.jsx)(t.p,{children:"This section is optional and intended only for cases where this resource needs to be configured separately from the others."})}),"\n",(0,o.jsxs)(i.A,{groupId:"install-type",children:[(0,o.jsx)(l.A,{value:"HardWay",children:(0,o.jsx)(u.default,{})}),(0,o.jsx)(l.A,{value:"Kubeadm",children:(0,o.jsx)(s.default,{})})]})]})}function b(e={}){const{wrapper:t}={...(0,n.R)(),...e.components};return t?(0,o.jsx)(t,{...e,children:(0,o.jsx)(k,{...e})}):k(e)}},85029(e,t,a){a.r(t),a.d(t,{assets:()=>h,contentTitle:()=>d,default:()=>b,frontMatter:()=>c,metadata:()=>r,toc:()=>v});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeAPI/setupJoinComponent","title":"setupJoinComponent","description":"This section is optional and intended only for cases where this resource needs to be configured separately from the others.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeAPI/setupJoinComponent.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeAPI","slug":"/tech-docs/kubernetes/components/kubeAPI/setupJoinComponent","permalink":"/en/tech-docs/kubernetes/components/kubeAPI/setupJoinComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var o=a(74848),n=a(28453),l=a(9792),i=a(59804),u=a(15944),s=a(54084);const c={},d=void 0,h={},v=[...u.toc,...s.RM];function k(e){const t={admonition:"admonition",p:"p",...(0,n.R)(),...e.components};return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(t.admonition,{title:"Note",type:"warning",children:(0,o.jsx)(t.p,{children:"This section is optional and intended only for cases where this resource needs to be configured separately from the others."})}),"\n",(0,o.jsxs)(i.A,{groupId:"install-type",children:[(0,o.jsx)(l.A,{value:"HardWay",children:(0,o.jsx)(u.default,{})}),(0,o.jsx)(l.A,{value:"Kubeadm",children:(0,o.jsx)(s.Ay,{})})]})]})}function b(e={}){const{wrapper:t}={...(0,n.R)(),...e.components};return t?(0,o.jsx)(t,{...e,children:(0,o.jsx)(k,{...e})}):k(e)}},15944(e,t,a){a.r(t),a.d(t,{assets:()=>k,contentTitle:()=>v,default:()=>m,frontMatter:()=>h,metadata:()=>r,toc:()=>b});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeAPI/staticPod","title":"staticPod","description":"Environment variables","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeAPI/staticPod.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeAPI","slug":"/tech-docs/kubernetes/components/kubeAPI/staticPod","permalink":"/en/tech-docs/kubernetes/components/kubeAPI/staticPod","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var o=a(74848),n=a(28453),l=a(44349),i=a(68741),u=a(56223),s=a(285),c=a(57390),d=a(84146);const h={},v=void 0,k={},b=[];function p(e){const{Details:t}={...(0,n.R)(),...e.components};return t||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)("h4",{children:"Environment variables"}),"\n",(0,o.jsx)(c.A,{language:"bash",children:d.A`
    export MACHINE_LOCAL_ADDRESS=${l.M.virtualMachineLocalAddress.value}
  `}),"\n",(0,o.jsx)("h4",{children:"Working directory"}),"\n",(0,o.jsx)(c.A,{language:"bash",children:d.A`
      mkdir -p ${l.M.kubernetesBaseFolderPath.value}/manifests
  `}),"\n",(0,o.jsxs)(t,{className:"custom-blue-block",children:[(0,o.jsx)("summary",{children:"Static Pod Kube-apiserver"}),(0,o.jsx)("h4",{children:"Manifest generation"}),(0,o.jsx)(c.A,{language:"bash",children:d.A`
  cat <<EOF > ${l.M.kubernetesBaseFolderPath.value}/manifests/kube-apiserver.yaml
  ---
  apiVersion: v1
  kind: Pod
  metadata:
    annotations:
      kubeadm.kubernetes.io/kube-apiserver.advertise-address.endpoint: $\{MACHINE_LOCAL_ADDRESS}:${u.L.securePort.value}
    creationTimestamp: null
    labels:
      component: kube-apiserver
      tier: control-plane
    name: kube-apiserver
    namespace: kube-system
  spec:
    containers:
    - command:
      - kube-apiserver
      - --advertise-address=$\{MACHINE_LOCAL_ADDRESS}
      - --aggregator-reject-forwarding-redirect=${u.L.aggregatorRejectForwardingRedirect.value}
      - --allow-privileged=${u.L.allowPrivileged.value}
      - --anonymous-auth=${u.L.anonymousAuth.value}
      - --api-audiences=${u.L.apiAudiences.value}
      - --apiserver-count=${u.L.apiserverCount.value}
      - --audit-log-batch-buffer-size=${u.L.auditLogBatchBufferSize.value}
      - --audit-log-batch-max-size=${u.L.auditLogBatchMaxSize.value}
      - --audit-log-batch-max-wait=${u.L.auditLogBatchMaxWait.value}
      - --audit-log-batch-throttle-burst=${u.L.auditLogBatchThrottleBurst.value}
      - --audit-log-batch-throttle-enable=${u.L.auditLogBatchThrottleEnable.value}
      - --audit-log-batch-throttle-qps=${u.L.auditLogBatchThrottleQps.value}
      - --audit-log-compress=${u.L.auditLogCompress.value}
      - --audit-log-format=${u.L.auditLogFormat.value}
      - --audit-log-maxage=${u.L.auditLogMaxage.value}
      - --audit-log-maxbackup=${u.L.auditLogMaxbackup.value}
      - --audit-log-maxsize=${u.L.auditLogMaxsize.value}
      - --audit-log-mode=${u.L.auditLogMode.value}
      - --audit-log-truncate-enabled=${u.L.auditLogTruncateEnabled.value}
      - --audit-log-truncate-max-batch-size=${u.L.auditLogTruncateMaxBatchSize.value}
      - --audit-log-truncate-max-event-size=${u.L.auditLogTruncateMaxEventSize.value}
      - --audit-log-version=${u.L.auditLogVersion.value}
      - --audit-webhook-batch-buffer-size=${u.L.auditWebhookBatchBufferSize.value}
      - --audit-webhook-batch-initial-backoff=${u.L.auditWebhookBatchInitialBackoff.value}
      - --audit-webhook-batch-max-size=${u.L.auditWebhookBatchMaxSize.value}
      - --audit-webhook-batch-max-wait=${u.L.auditWebhookBatchMaxWait.value}
      - --audit-webhook-batch-throttle-burst=${u.L.auditWebhookBatchThrottleBurst.value}
      - --audit-webhook-batch-throttle-enable=${u.L.auditWebhookBatchThrottleEnable.value}
      - --audit-webhook-batch-throttle-qps=${u.L.auditWebhookBatchThrottleQps.value}
      - --audit-webhook-initial-backoff=${u.L.auditWebhookInitialBackoff.value}
      - --audit-webhook-mode=${u.L.auditWebhookMode.value}
      - --audit-webhook-truncate-enabled=${u.L.auditWebhookTruncateEnabled.value}
      - --audit-webhook-truncate-max-batch-size=${u.L.auditWebhookTruncateMaxBatchSize.value}
      - --audit-webhook-truncate-max-event-size=${u.L.auditWebhookTruncateMaxEventSize.value}
      - --audit-webhook-version=${u.L.auditWebhookVersion.value}
      - --audit-policy-file=${u.L.auditPolicyFile.value}
      - --audit-log-path=${u.L.auditLogPath.value}
      - --authentication-token-webhook-cache-ttl=${u.L.authenticationTokenWebhookCacheTtl.value}
      - --authentication-token-webhook-version=${u.L.authenticationTokenWebhookVersion.value}
      - --authorization-mode=${u.L.authorizationMode.value}
      - --authorization-webhook-cache-authorized-ttl=${u.L.authorizationWebhookCacheAuthorizedTtl.value}
      - --authorization-webhook-cache-unauthorized-ttl=${u.L.authorizationWebhookCacheUnauthorizedTtl.value}
      - --authorization-webhook-version=${u.L.authorizationWebhookVersion.value}
      - --bind-address=${u.L.bindAddress.value}
      - --cert-dir=${u.L.certDir.value}
      - --client-ca-file=${u.L.clientCaFile.value}
      # -> Enable if managing state via Cloud Controller Manager
      # - --cloud-provider=${u.L.cloudProvider.value}
      - --cloud-provider-gce-l7lb-src-cidrs=${u.L.cloudProviderGceL7lbSrcCidrs.value}
      - --cloud-provider-gce-lb-src-cidrs=${u.L.cloudProviderGceLbSrcCidrs.value}
      - --contention-profiling=${u.L.contentionProfiling.value}
      - --default-not-ready-toleration-seconds=${u.L.defaultNotReadyTolerationSeconds.value}
      - --default-unreachable-toleration-seconds=${u.L.defaultUnreachableTolerationSeconds.value}
      - --default-watch-cache-size=${u.L.defaultWatchCacheSize.value}
      - --delete-collection-workers=${u.L.deleteCollectionWorkers.value}
      - --enable-admission-plugins=${u.L.enableAdmissionPlugins.value}
      - --enable-aggregator-routing=${u.L.enableAggregatorRouting.value}
      - --enable-bootstrap-token-auth=${u.L.enableBootstrapTokenAuth.value}
      - --enable-garbage-collector=${u.L.enableGarbageCollector.value}
      - --enable-logs-handler=${u.L.enableLogsHandler.value}
      - --enable-priority-and-fairness=${u.L.enablePriorityAndFairness.value}
      - --encryption-provider-config-automatic-reload=${u.L.encryptionProviderConfigAutomaticReload.value}
      - --endpoint-reconciler-type=${u.L.endpointReconcilerType.value}
      - --etcd-cafile=${u.L.etcdCafile.value}
      - --etcd-certfile=${u.L.etcdCertfile.value}
      - --etcd-compaction-interval=${u.L.etcdCompactionInterval.value}
      - --etcd-count-metric-poll-period=${u.L.etcdCountMetricPollPeriod.value}
      - --etcd-db-metric-poll-interval=${u.L.etcdDbMetricPollInterval.value}
      - --etcd-healthcheck-timeout=${u.L.etcdHealthcheckTimeout.value}
      - --etcd-keyfile=${u.L.etcdKeyfile.value}
      - --etcd-prefix=${u.L.etcdPrefix.value}
      - --etcd-readycheck-timeout=${u.L.etcdReadycheckTimeout.value}
      - --etcd-servers=${u.L.etcdServers.value}
      - --event-ttl=${u.L.eventTtl.value}
      - --feature-gates=${u.L.featureGates.value}
      - --goaway-chance=${u.L.goawayChance.value}
      - --help=${u.L.help.value}
      - --http2-max-streams-per-connection=${u.L.http2MaxStreamsPerConnection.value}
      - --kubelet-client-certificate=${u.L.kubeletClientCertificate.value}
      - --kubelet-client-key=${u.L.kubeletClientKey.value}
      - --kubelet-port=${u.L.kubeletPort.value}
      - --kubelet-preferred-address-types=${u.L.kubeletPreferredAddressTypes.value}
      - --kubelet-read-only-port=${u.L.kubeletReadOnlyPort.value}
      - --kubelet-timeout=${u.L.kubeletTimeout.value}
      - --kubernetes-service-node-port=${u.L.kubernetesServiceNodePort.value}
      - --lease-reuse-duration-seconds=${u.L.leaseReuseDurationSeconds.value}
      - --livez-grace-period=${u.L.livezGracePeriod.value}
      - --log-flush-frequency=${u.L.logFlushFrequency.value}
      - --logging-format=${u.L.loggingFormat.value}
      - --log-json-info-buffer-size=${u.L.logJsonInfoBufferSize.value}
      - --log-json-split-stream=${u.L.logJsonSplitStream.value}
      - --log-text-info-buffer-size=${u.L.logTextInfoBufferSize.value}
      - --log-text-split-stream=${u.L.logTextSplitStream.value}
      - --max-connection-bytes-per-sec=${u.L.maxConnectionBytesPerSec.value}
      - --max-mutating-requests-inflight=${u.L.maxMutatingRequestsInflight.value}
      - --max-requests-inflight=${u.L.maxRequestsInflight.value}
      - --min-request-timeout=${u.L.minRequestTimeout.value}
      - --permit-address-sharing=${u.L.permitAddressSharing.value}
      - --permit-port-sharing=${u.L.permitPortSharing.value}
      - --profiling=${u.L.profiling.value}
      - --proxy-client-cert-file=${u.L.proxyClientCertFile.value}
      - --proxy-client-key-file=${u.L.proxyClientKeyFile.value}
      - --requestheader-allowed-names=${u.L.requestheaderAllowedNames.value}
      - --requestheader-client-ca-file=${u.L.requestheaderClientCaFile.value}
      - --requestheader-extra-headers-prefix=${u.L.requestheaderExtraHeadersPrefix.value}
      - --requestheader-group-headers=${u.L.requestheaderGroupHeaders.value}
      - --requestheader-username-headers=${u.L.requestheaderUsernameHeaders.value}
      - --request-timeout=${u.L.requestTimeout.value}
      - --runtime-config=${u.L.runtimeConfig.value}
      - --secure-port=${u.L.securePort.value}
      - --service-account-extend-token-expiration=${u.L.serviceAccountExtendTokenExpiration.value}
      - --service-account-issuer=${u.L.serviceAccountIssuer.value}
      - --service-account-key-file=${u.L.serviceAccountKeyFile.value}
      - --service-account-lookup=${u.L.serviceAccountLookup.value}
      - --service-account-max-token-expiration=${u.L.serviceAccountMaxTokenExpiration.value}
      - --service-account-signing-key-file=${u.L.serviceAccountSigningKeyFile.value}
      - --service-cluster-ip-range=${u.L.serviceClusterIpRange.value}
      - --service-node-port-range=${u.L.serviceNodePortRange.value}
      - --shutdown-delay-duration=${u.L.shutdownDelayDuration.value}
      - --shutdown-send-retry-after=${u.L.shutdownSendRetryAfter.value}
      - --shutdown-watch-termination-grace-period=${u.L.shutdownWatchTerminationGracePeriod.value}
      - --storage-backend=${u.L.storageBackend.value}
      - --storage-media-type=${u.L.storageMediaType.value}
      - --tls-cert-file=${u.L.tlsCertFile.value}
      - --tls-private-key-file=${u.L.tlsPrivateKeyFile.value}
      - --v=${u.L.v.value}
      - --version=${u.L.version.value}
      - --watch-cache=${u.L.watchCache.value}
      # IF YOU NEED TO CONNECT CLOUD-CONTROLLER-MANAGER
      # UNCOMMENT THE FOLLOWING
      # ->
      # - --cloud-provider: "${u.L.cloudProvider.value}"
      # Do not specify if value is "" or undefined
      # - --cloud-config=${u.L.cloudConfig.value}
      # - --strict-transport-security-directives=${u.L.strictTransportSecurityDirectives.value}
      # - --disable-admission-plugins=${u.L.disableAdmissionPlugins.value}
      # - --disabled-metrics=${u.L.disabledMetrics.value}
      # - --egress-selector-config-file=${u.L.egressSelectorConfigFile.value}
      # - --encryption-provider-config=${u.L.encryptionProviderConfig.value}
      # - --etcd-servers-overrides=${u.L.etcdServersOverrides.value}
      # - --external-hostname=${u.L.externalHostname.value}
      # - --kubelet-certificate-authority=${u.L.kubeletCertificateAuthority.value}
      # - --oidc-ca-file=${u.L.oidcCaFile.value}
      # - --oidc-client-id=${u.L.oidcClientId.value}
      # - --oidc-groups-claim=${u.L.oidcGroupsClaim.value}
      # - --oidc-groups-prefix=${u.L.oidcGroupsPrefix.value}
      # - --oidc-issuer-url=${u.L.oidcIssuerUrl.value}
      # - --oidc-required-claim=${u.L.oidcRequiredClaim.value}
      # - --oidc-signing-algs=${u.L.oidcSigningAlgs.value}
      # - --oidc-username-claim=${u.L.oidcUsernameClaim.value}
      # - --oidc-username-prefix=${u.L.oidcUsernamePrefix.value}
      # - --peer-advertise-ip=${u.L.peerAdvertiseIp.value}
      # - --peer-advertise-port=${u.L.peerAdvertisePort.value}
      # - --peer-ca-file=${u.L.peerCaFile.value}
      # - --service-account-jwks-uri=${u.L.serviceAccountJwksUri.value}
      # - --show-hidden-metrics-for-version=${u.L.showHiddenMetricsForVersion.value}
      # - --tls-cipher-suites=${u.L.tlsCipherSuites.value}
      # - --tls-min-version=${u.L.tlsMinVersion.value}
      # - --tls-sni-cert-key=${u.L.tlsSniCertKey.value}
      # - --token-auth-file=${u.L.tokenAuthFile.value}
      # - --tracing-config-file=${u.L.tracingConfigFile.value}
      # - --vmodule=${u.L.vmodule.value}
      # - --watch-cache-sizes=${u.L.watchCacheSizes.value}
      # - --authorization-webhook-config-file=${u.L.authorizationWebhookConfigFile.value}
      # - --cors-allowed-origins=${u.L.corsAllowedOrigins.value}
      # - --debug-socket-path=${u.L.debugSocketPath.value}
      # - --authorization-policy-file=${u.L.authorizationPolicyFile.value}
      # - --authorization-config=${u.L.authorizationConfig.value}
      # - --authentication-token-webhook-config-file=${u.L.authenticationTokenWebhookConfigFile.value}
      # - --authentication-config=${u.L.authenticationConfig.value}
      # - --audit-webhook-config-file=${u.L.auditWebhookConfigFile.value}
      # - --allow-metric-labels=${u.L.allowMetricLabels.value}
      # - --allow-metric-labels-manifest=${u.L.allowMetricLabelsManifest.value}
      # - --admission-control=${u.L.admissionControl.value}
      # - --admission-control-config-file=${u.L.admissionControlConfigFile.value}
      # - --advertise-address=${u.L.advertiseAddress.value}
      image: ${l.M.baseDockerRegistry.value}/kube-apiserver:${i.M.kubernetes.value}
      imagePullPolicy: IfNotPresent
      livenessProbe:
        failureThreshold: 8
        httpGet:
          host: $\{MACHINE_LOCAL_ADDRESS}
          path: /livez
          port: ${s.h.kubeAPIServer.portNumber}
          scheme: HTTPS
        initialDelaySeconds: 10
        periodSeconds: 10
        timeoutSeconds: 15
      name: kube-apiserver
      readinessProbe:
        failureThreshold: 3
        httpGet:
          host: $\{MACHINE_LOCAL_ADDRESS}
          path: /readyz
          port: ${s.h.kubeAPIServer.portNumber}
          scheme: HTTPS
        periodSeconds: 1
        timeoutSeconds: 15
      resources:
        requests:
          cpu: 250m
      startupProbe:
        failureThreshold: 24
        httpGet:
          host: $\{MACHINE_LOCAL_ADDRESS}
          path: /livez
          port: ${s.h.kubeAPIServer.portNumber}
          scheme: HTTPS
        initialDelaySeconds: 10
        periodSeconds: 10
        timeoutSeconds: 15
      volumeMounts:
      - mountPath: /etc/ssl/certs
        name: ca-certs
        readOnly: true
      - mountPath: /etc/ca-certificates
        name: etc-ca-certificates
        readOnly: true
      - mountPath: /etc/pki
        name: etc-pki
        readOnly: true
      - mountPath: /var/log/kubernetes/audit/
        name: k8s-audit
      - mountPath: /etc/kubernetes/audit-policy.yaml
        name: k8s-audit-policy
        readOnly: true
      - mountPath: ${l.M.kubernetesBaseFolderPath.value}/pki
        name: k8s-certs
        readOnly: true
      - mountPath: /usr/local/share/ca-certificates
        name: usr-local-share-ca-certificates
        readOnly: true
      - mountPath: /usr/share/ca-certificates
        name: usr-share-ca-certificates
        readOnly: true
    hostNetwork: true
    priority: 2000001000
    priorityClassName: system-node-critical
    securityContext:
      seccompProfile:
        type: RuntimeDefault
    volumes:
    - hostPath:
        path: /etc/ssl/certs
        type: DirectoryOrCreate
      name: ca-certs
    - hostPath:
        path: /etc/ca-certificates
        type: DirectoryOrCreate
      name: etc-ca-certificates
    - hostPath:
        path: /etc/pki
        type: DirectoryOrCreate
      name: etc-pki
    - hostPath:
        path: /var/log/kubernetes/audit/
        type: DirectoryOrCreate
      name: k8s-audit
    - hostPath:
        path: /etc/kubernetes/audit-policy.yaml
        type: File
      name: k8s-audit-policy
    - hostPath:
        path: ${l.M.kubernetesBaseFolderPath.value}/pki
        type: DirectoryOrCreate
      name: k8s-certs
    - hostPath:
        path: /usr/local/share/ca-certificates
        type: DirectoryOrCreate
      name: usr-local-share-ca-certificates
    - hostPath:
        path: /usr/share/ca-certificates
        type: DirectoryOrCreate
      name: usr-share-ca-certificates
  status: {}
  EOF
`})]})]})}function m(e={}){const{wrapper:t}={...(0,n.R)(),...e.components};return t?(0,o.jsx)(t,{...e,children:(0,o.jsx)(p,{...e})}):p(e)}},65742(e,t,a){var r=a(44349);const o={etcdCA:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/etcd/ca.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/etcd/ca.crt`,csrPath:"",crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/etcd-ca.conf`,keySize:"2048",cname:"etcd-ca"},kubernetesCA:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/ca.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/ca.crt`,csrPath:"",crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/ca.conf`,keySize:"2048",cname:"kubernetes"},frontProxyCA:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/front-proxy-ca.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/front-proxy-ca.crt`,csrPath:"",crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/front-proxy-ca.conf`,keySize:"2048",cname:"front-proxy-ca"},kubernetesControllerManagerClient:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/kubeconfig/controller-manager-client-key.pem`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/kubeconfig/controller-manager-client.pem`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/controller-manager-client.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/controller-manager-client.conf`,keySize:"2048",cname:"system:kube-controller-manager"},kubernetesControllerManagerServer:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/controller-manager-server.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/controller-manager-server.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/controller-manager-server.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/controller-manager-server.conf`,keySize:"2048",cname:"system:kube-controller-manager-server"},etcdClient:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/etcd/healthcheck-client.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/etcd/healthcheck-client.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/etcd-client.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/healthcheck-client.conf`,keySize:"2048",cname:"kube-etcd-healthcheck-client"},etcdServer:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/etcd/server.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/etcd/server.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/etcd-server.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/etcd-server.conf`,keySize:"2048",cname:""},etcdPeer:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/etcd/peer.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/etcd/peer.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/etcd-peer.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/etcd-peer.conf`,keySize:"2048",cname:""},kubernetesKubeletClient:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/apiserver-kubelet-client.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/apiserver-kubelet-client.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/apiserver-kubelet-client.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/apiserver-kubelet-client.conf`,keySize:"2048",cname:"kube-apiserver-kubelet-client"},kubernetesFrontProxyClient:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/front-proxy-client.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/front-proxy-client.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/front-proxy-client.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/front-proxy-client.conf`,keySize:"2048",cname:"front-proxy-client"},kubernetesEtcdClient:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/apiserver-etcd-client.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/apiserver-etcd-client.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/apiserver-etcd-client.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/apiserver-etcd-client.conf`,keySize:"2048",cname:"kube-apiserver-etcd-client"},kubernetesServer:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/apiserver.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/apiserver.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/apiserver.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/apiserver.conf`,keySize:"2048",cname:"kube-apiserver"},kubernetesSuperAdminClient:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/kubeconfig/super-admin.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/kubeconfig/super-admin.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/super-admin.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/super-admin.conf`,keySize:"2048",cname:"kubernetes-super-admin"},kubernetesAdminClient:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/kubeconfig/admin.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/kubeconfig/admin.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/admin.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/admin.conf`,keySize:"2048",cname:"kubernetes-admin"},kubernetesSA:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/sa.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/sa.pub`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubeletClient:{keyPath:`${r.M.kuberneteKubeletFolderPath.value}/pki/kubelet-client-key.pem`,crtPath:`${r.M.kuberneteKubeletFolderPath.value}/pki/kubelet-client.pem`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/kubelet-client.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/kubelet-client.conf`,keySize:"2048",cname:""},kubeletServer:{keyPath:`${r.M.kuberneteKubeletFolderPath.value}/pki/kubelet-server-key.pem`,crtPath:`${r.M.kuberneteKubeletFolderPath.value}/pki/kubelet-server.pem`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/kubelet-server.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/kubelet-server.conf`,keySize:"2048",cname:""},kubeletCurrentClient:{keyPath:"",crtPath:`${r.M.kuberneteKubeletFolderPath.value}/pki/kubelet-client-current.pem`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubeletNowClient:{keyPath:"",crtPath:`${r.M.kuberneteKubeletFolderPath.value}/pki/kubelet-client-$(date '+%Y-%m-%d-%H-%M-%S').pem`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubeletCurrentServer:{keyPath:"",crtPath:`${r.M.kuberneteKubeletFolderPath.value}/pki/kubelet-server-current.pem`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubeletNowServer:{keyPath:"",crtPath:`${r.M.kuberneteKubeletFolderPath.value}/pki/kubelet-server-$(date '+%Y-%m-%d-%H-%M-%S').pem`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubernetesSchedulerClient:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/kubeconfig/scheduler-client-key.pem`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/kubeconfig/scheduler-client.pem`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/scheduler-client.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/scheduler-client.conf`,keySize:"2048",cname:"system:kube-scheduler"},kubernetesSchedulerServer:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/scheduler-server.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/scheduler-server.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/scheduler-server.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/scheduler-server.conf`,keySize:"2048",cname:"system:kube-scheduler-server"}};a.d(t,["$",0,o])},68741(e,t,a){a.d(t,["M",0,{kubernetes:{value:"v1.34.5"},etcd:{value:"3.6.5-0"},etcdctl:{value:"v3.6.5"},runc:{value:"v1.3.4"},containerd:{value:"2.1.6"},crictl:{value:"v1.33.0"}}])},56223(e,t,a){var r=a(65742),o=a(285),n=a(44349);const l={etcdCafile:{value:`${r.$.etcdCA.crtPath}`},etcdCertfile:{value:`${r.$.kubernetesEtcdClient.crtPath}`},etcdKeyfile:{value:`${r.$.kubernetesEtcdClient.keyPath}`},certDir:{value:"/var/run/kubernetes"},kubeletClientCertificate:{value:`${r.$.kubernetesKubeletClient.crtPath}`},kubeletClientKey:{value:`${r.$.kubernetesKubeletClient.keyPath}`},clientCAFile:{value:`${r.$.kubernetesCA.crtPath}`},proxyClientCertFile:{value:`${r.$.kubernetesFrontProxyClient.crtPath}`},proxyClientKeyFile:{value:`${r.$.kubernetesFrontProxyClient.keyPath}`},tlsCertFile:{value:`${r.$.kubernetesServer.crtPath}`},tlsPrivateKeyFile:{value:`${r.$.kubernetesServer.keyPath}`},clientCaFile:{value:`${r.$.kubernetesCA.crtPath}`},serviceAccountKeyFile:{value:`${r.$.kubernetesSA.crtPath}`},requestheaderClientCaFile:{value:`${r.$.frontProxyCA.crtPath}`},serviceAccountSigningKeyFile:{value:`${r.$.kubernetesSA.keyPath}`},aggregatorRejectForwardingRedirect:{value:"true"},allowPrivileged:{value:"true"},anonymousAuth:{value:"true"},auditLogBatchThrottleEnable:{value:"false"},auditLogCompress:{value:"false"},auditLogTruncateEnabled:{value:"false"},auditWebhookBatchThrottleEnable:{value:"true"},auditWebhookTruncateEnabled:{value:"false"},contentionProfiling:{value:"false"},enableAggregatorRouting:{value:"true"},enableBootstrapTokenAuth:{value:"true"},enableGarbageCollector:{value:"true"},enableLogsHandler:{value:"true"},enablePriorityAndFairness:{value:"true"},encryptionProviderConfigAutomaticReload:{value:"false"},help:{value:"false"},permitAddressSharing:{value:"false"},permitPortSharing:{value:"false"},profiling:{value:"false"},version:{value:"false"},watchCache:{value:"true"},logTextSplitStream:{value:"false"},shutdownSendRetryAfter:{value:"false"},logJsonSplitStream:{value:"false"},serviceAccountExtendTokenExpiration:{value:"true"},serviceAccountLookup:{value:"true"},apiserverCount:{value:"1"},auditLogBatchBufferSize:{value:"10000"},auditLogBatchMaxSize:{value:"1"},auditLogBatchThrottleBurst:{value:"0"},auditLogBatchThrottleQps:{value:"0"},auditLogMaxage:{value:"30"},auditLogMaxbackup:{value:"10"},auditLogMaxsize:{value:"1000"},auditLogTruncateMaxBatchSize:{value:"10485760"},auditLogTruncateMaxEventSize:{value:"102400"},auditWebhookBatchBufferSize:{value:"10000"},auditWebhookBatchMaxSize:{value:"400"},auditWebhookBatchThrottleBurst:{value:"15"},auditWebhookBatchThrottleQps:{value:"10"},auditWebhookTruncateMaxBatchSize:{value:"10485760"},auditWebhookTruncateMaxEventSize:{value:"102400"},defaultNotReadyTolerationSeconds:{value:"300"},defaultUnreachableTolerationSeconds:{value:"300"},defaultWatchCacheSize:{value:"100"},deleteCollectionWorkers:{value:"1"},kubernetesServiceNodePort:{value:"0"},leaseReuseDurationSeconds:{value:"60"},maxMutatingRequestsInflight:{value:"200"},maxRequestsInflight:{value:"400"},minRequestTimeout:{value:"1800"},goawayChance:{value:"0"},http2MaxStreamsPerConnection:{value:"0"},v:{value:"2"},logJsonInfoBufferSize:{value:"0"},logTextInfoBufferSize:{value:"0"},maxConnectionBytesPerSec:{value:"0"},kubeletPort:{value:`${o.h.kubeletServer.portNumber}`},securePort:{value:`${o.h.kubeAPIServer.portNumber}`},kubeletReadOnlyPort:{value:`${o.h.kubeletReadOnlyPort.portNumber}`},serviceNodePortRange:{value:"30000-32767"},etcdServers:{value:`https://127.0.0.1:${o.h.etcdServer.portNumber}`},serviceAccountIssuer:{value:`https://kubernetes.default.svc.${n.M.kubernetesClusterDomain.value}`},serviceClusterIpRange:{value:`${n.M.kubernetesServiceCIDR.value}`},auditWebhookInitialBackoff:{value:"10s"},auditWebhookBatchMaxWait:{value:"30s"},serviceAccountMaxTokenExpiration:{value:"0s"},shutdownWatchTerminationGracePeriod:{value:"0s"},shutdownDelayDuration:{value:"0s"},requestTimeout:{value:"1m0s"},eventTtl:{value:"1h0m0s"},livezGracePeriod:{value:"0s"},logFlushFrequency:{value:"5s"},kubeletTimeout:{value:"5s"},etcdCompactionInterval:{value:"5m0s"},etcdCountMetricPollPeriod:{value:"1m0s"},etcdDbMetricPollInterval:{value:"30s"},etcdHealthcheckTimeout:{value:"2s"},etcdReadycheckTimeout:{value:"2s"},authenticationTokenWebhookCacheTtl:{value:"2m0s"},authorizationWebhookCacheAuthorizedTtl:{value:"5m0s"},authorizationWebhookCacheUnauthorizedTtl:{value:"30s"},auditWebhookBatchInitialBackoff:{value:"10s"},auditLogBatchMaxWait:{value:"0s"},bindAddress:{value:"0.0.0.0"},cloudProviderGceL7lbSrcCidrs:{value:"130.211.0.0/22,35.191.0.0/16"},cloudProviderGceLbSrcCidrs:{value:"130.211.0.0/22,209.85.152.0/22,209.85.204.0/22,35.191.0.0/16"},apiAudiences:{value:"konnectivity-server"},loggingFormat:{value:"text"},auditLogFormat:{value:"json"},auditLogMode:{value:"batch"},auditWebhookMode:{value:"batch"},auditLogVersion:{value:"audit.k8s.io/v1"},auditWebhookVersion:{value:"audit.k8s.io/v1"},authenticationTokenWebhookVersion:{value:"v1beta1"},authorizationMode:{value:"Node,RBAC"},authorizationWebhookVersion:{value:"v1beta1"},cloudProvider:{value:"external"},enableAdmissionPlugins:{value:"NamespaceLifecycle,LimitRanger,ServiceAccount,DefaultStorageClass,DefaultTolerationSeconds,MutatingAdmissionWebhook,ValidatingAdmissionWebhook,ResourceQuota,NodeRestriction,PodSecurity"},endpointReconcilerType:{value:"lease"},storageMediaType:{value:"application/vnd.kubernetes.protobuf"},etcdPrefix:{value:"/registry"},featureGates:{value:"RotateKubeletServerCertificate=true"},kubeletPreferredAddressTypes:{value:"InternalIP,ExternalIP,Hostname"},oidcSigningAlgs:{value:"RS256"},oidcUsernameClaim:{value:"sub"},requestheaderAllowedNames:{value:"front-proxy-client"},requestheaderExtraHeadersPrefix:{value:"X-Remote-Extra-"},requestheaderGroupHeaders:{value:"X-Remote-Group"},requestheaderUsernameHeaders:{value:"X-Remote-User"},runtimeConfig:{value:"api/all=true"},storageBackend:{value:"etcd3"},auditPolicyFile:{value:`${n.M.kubernetesAPIAuditPolicyPath.value}`},auditLogPath:{value:`${n.M.kubernetesAPIAuditLogPath.value}`},advertiseAddress:{value:""},admissionControl:{value:""},admissionControlConfigFile:{value:""},allowMetricLabels:{value:""},allowMetricLabelsManifest:{value:""},auditWebhookConfigFile:{value:""},authenticationConfig:{value:""},authenticationTokenWebhookConfigFile:{value:""},authorizationConfig:{value:""},authorizationPolicyFile:{value:""},authorizationWebhookConfigFile:{value:""},cloudConfig:{value:""},corsAllowedOrigins:{value:""},debugSocketPath:{value:""},disableAdmissionPlugins:{value:""},disabledMetrics:{value:""},egressSelectorConfigFile:{value:""},encryptionProviderConfig:{value:""},etcdServersOverrides:{value:""},externalHostname:{value:""},kubeletCertificateAuthority:{value:""},oidcCaFile:{value:""},oidcClientId:{value:""},oidcGroupsClaim:{value:""},oidcGroupsPrefix:{value:""},oidcIssuerUrl:{value:""},oidcRequiredClaim:{value:""},oidcUsernamePrefix:{value:""},peerAdvertiseIp:{value:""},peerAdvertisePort:{value:""},peerCaFile:{value:""},serviceAccountJwksUri:{value:""},showHiddenMetricsForVersion:{value:""},strictTransportSecurityDirectives:{value:""},tlsCipherSuites:{value:""},tlsMinVersion:{value:""},tlsSniCertKey:{value:""},tokenAuthFile:{value:""},tracingConfigFile:{value:""},vmodule:{value:""},watchCacheSizes:{value:""}};a.d(t,["L",0,l])},285(e,t,a){a.d(t,["h",0,{etcdServer:{portNumber:"2379"},etcdPeer:{portNumber:"2380"},etcdMetricServer:{portNumber:"2381"},kubeAPIServer:{portNumber:"6443"},kubeControllerManager:{portNumber:"10257"},kubeScheduler:{portNumber:"10259"},kubeletHealthz:{portNumber:"10248"},kubeletServer:{portNumber:"10250"},kubeletReadOnlyPort:{portNumber:"10255"}}])}}]);