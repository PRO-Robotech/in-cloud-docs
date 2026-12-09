"use strict";(Array.isArray(globalThis.webpackChunkdocumentation)?globalThis.webpackChunkdocumentation:globalThis.webpackChunkdocumentation=[]).push([[288,316,344,1068,1157,1648,1740,1915,2056,2102,2480,2630,3114,3577,3862,4033,4665,4963,5458,5978,6361,7662,7873,7918,7952,8072,8532,8625,9028,9033],{80915(e,t,n){n.r(t),n.d(t,{assets:()=>x,contentTitle:()=>y,default:()=>j,frontMatter:()=>v,metadata:()=>r,toc:()=>C});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/all-setup-cp","title":"5.2.1.3. Software Configuration","description":"This section describes the setup and configuration of Kubernetes components that ensure proper cluster operation.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/allSetupComponentCP.mdx","sourceDirName":"tech-docs/kubernetes/components","slug":"/tech-docs/kubernetes/components/all-setup-cp","permalink":"/en/tech-docs/kubernetes/components/all-setup-cp","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{"id":"all-setup-cp","title":"5.2.1.3. Software Configuration"},"sidebar":"techDocs","previous":{"title":"5.2.1.2. \u0423\u0441\u0442\u0430\u043d\u043e\u0432\u043a\u0430 \u041f\u041e","permalink":"/en/tech-docs/kubernetes/components/all-install-cp"},"next":{"title":"5.2.1.4. \u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0430 SP","permalink":"/en/tech-docs/kubernetes/components/all-static-pods-cp"}}');var s=n(74848),o=n(28453),a=n(11952),i=n(46890),c=n(66440),l=n(82796),u=n(74773),d=n(40111),p=n(37033),h=n(85092),m=n(60939),b=n(83349),k=n(28774),f=n(9792),g=n(59804);const v={id:"all-setup-cp",title:"5.2.1.3. Software Configuration"},y=void 0,x={},C=[...i.toc,...a.toc,...l.toc,...c.toc,...d.toc,...u.toc,...h.toc,...p.toc,...m.toc,...b.toc];function P(e){const t={blockquote:"blockquote",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(t.blockquote,{children:["\n",(0,s.jsx)(t.p,{children:"This section describes the setup and configuration of Kubernetes components that ensure proper cluster operation."}),"\n"]}),"\n",(0,s.jsx)(k.A,{id:"api-server-policies",style:{display:"block",scrollMarginTop:"calc(var(--ifm-navbar-height) + 0.5rem)"}}),"\n",(0,s.jsx)("p",{children:(0,s.jsxs)(t.p,{children:["Follow the instructions in the ",(0,s.jsx)("strong",{children:"Kubernetes Audit"})," and ",(0,s.jsx)("strong",{children:"Pod Security"})," tabs on each control-plane node."]})}),"\n",(0,s.jsxs)(g.A,{groupId:"component",children:[(0,s.jsx)(f.A,{value:"containerd",children:(0,s.jsxs)(n,{children:[(0,s.jsx)("summary",{children:(0,s.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,s.jsx)("p",{style:{marginBottom:0},children:"Configuration of containerd"}),(0,s.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,s.jsx)(i.default,{}),(0,s.jsx)(a.default,{})]})}),(0,s.jsx)(f.A,{value:"kubelet",children:(0,s.jsxs)(n,{children:[(0,s.jsx)("summary",{children:(0,s.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,s.jsx)("p",{style:{marginBottom:0},children:"Configuration of kubelet"}),(0,s.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,s.jsx)(l.default,{}),(0,s.jsx)(c.default,{})]})}),(0,s.jsx)(f.A,{value:"crictl",children:(0,s.jsxs)(n,{children:[(0,s.jsx)("summary",{children:(0,s.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,s.jsx)("p",{style:{marginBottom:0},children:"Configuration of crictl"}),(0,s.jsx)("p",{className:"obligatory-note-green",children:"\u25cf Optional"})]})}),(0,s.jsx)("h4",{children:"Component configuration"}),(0,s.jsx)(d.default,{}),(0,s.jsx)(u.default,{})]})}),(0,s.jsx)(f.A,{value:"kubeadm",children:(0,s.jsxs)(n,{children:[(0,s.jsx)("summary",{children:(0,s.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,s.jsx)("p",{style:{marginBottom:0},children:"Configuration of kubeadm"}),(0,s.jsx)("p",{className:"obligatory-note-green",children:"\u25cf Optional"})]})}),(0,s.jsx)(h.default,{}),(0,s.jsx)(p.default,{})]})}),(0,s.jsx)(f.A,{value:"Kubernetes Audit",children:(0,s.jsxs)(n,{children:[(0,s.jsx)("summary",{children:(0,s.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,s.jsx)("p",{style:{marginBottom:0},children:"Configuration of Kubernetes Audit"}),(0,s.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,s.jsx)(m.default,{})]})}),(0,s.jsx)(f.A,{value:"Pod Security",children:(0,s.jsxs)(n,{children:[(0,s.jsx)("summary",{children:(0,s.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,s.jsx)("p",{style:{marginBottom:0},children:"Configuration of Pod Security"}),(0,s.jsx)("p",{className:"obligatory-note-orange",children:"\u25cf Required"})]})}),(0,s.jsx)(b.default,{})]})})]})]})}function j(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(P,{...e})}):P(e)}},11952(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>l,default:()=>h,frontMatter:()=>c,metadata:()=>r,toc:()=>d});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/containerd/checkComponent","title":"checkComponent","description":"Configuration verification","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/containerd/checkComponent.mdx","sourceDirName":"tech-docs/kubernetes/components/containerd","slug":"/tech-docs/kubernetes/components/containerd/checkComponent","permalink":"/en/tech-docs/kubernetes/components/containerd/checkComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=n(74848),o=n(28453),a=n(56772),i=n(6301);const c={},l=void 0,u={},d=[...i.toc,...a.toc];function p(e){const{Details:t}={...(0,o.R)(),...e.components};return t||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("h3",{children:"Configuration verification"}),"\n",(0,s.jsxs)(t,{className:"custom-blue-block",children:[(0,s.jsx)("summary",{children:"Configuration verification"}),(0,s.jsx)(i.default,{}),(0,s.jsx)(a.default,{})]})]})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(p,{...e})}):p(e)}},6301(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>l,default:()=>h,frontMatter:()=>c,metadata:()=>r,toc:()=>d});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/containerd/checks/statusConfigFiles","title":"statusConfigFiles","description":"{dedent`","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/containerd/checks/statusConfigFiles.mdx","sourceDirName":"tech-docs/kubernetes/components/containerd/checks","slug":"/tech-docs/kubernetes/components/containerd/checks/statusConfigFiles","permalink":"/en/tech-docs/kubernetes/components/containerd/checks/statusConfigFiles","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=n(74848),o=n(28453),a=n(84146),i=n(57390);const c={},l=void 0,u={},d=[];function p(e){const t={admonition:"admonition",...(0,o.R)(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i.A,{language:"bash",children:a.A`
  tree /etc/containerd/
`}),"\n",(0,s.jsx)(t.admonition,{title:"Command output",type:"note",children:(0,s.jsx)(i.A,{language:"bash",children:a.A`
  /etc/containerd/
  ├── certs.d
  ├── conf.d
  │   └── cloud.toml
  └── config.toml
`})})]})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(p,{...e})}):p(e)}},56772(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>l,default:()=>h,frontMatter:()=>c,metadata:()=>r,toc:()=>d});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/containerd/checks/statusSystemdUnit","title":"statusSystemdUnit","description":"{dedent`","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/containerd/checks/statusSystemdUnit.mdx","sourceDirName":"tech-docs/kubernetes/components/containerd/checks","slug":"/tech-docs/kubernetes/components/containerd/checks/statusSystemdUnit","permalink":"/en/tech-docs/kubernetes/components/containerd/checks/statusSystemdUnit","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=n(74848),o=n(28453),a=n(84146),i=n(57390);const c={},l=void 0,u={},d=[];function p(e){const t={admonition:"admonition",...(0,o.R)(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i.A,{language:"bash",children:a.A`
  systemctl status containerd
`}),"\n",(0,s.jsx)(t.admonition,{title:"Command output",type:"note",children:(0,s.jsx)(i.A,{language:"bash",children:a.A`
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

`})})]})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(p,{...e})}):p(e)}},46890(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>l,default:()=>h,frontMatter:()=>c,metadata:()=>r,toc:()=>d});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/containerd/lifecycleSettingsComponent","title":"lifecycleSettingsComponent","description":"Component configuration steps","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/containerd/lifecycleSettingsComponent.mdx","sourceDirName":"tech-docs/kubernetes/components/containerd","slug":"/tech-docs/kubernetes/components/containerd/lifecycleSettingsComponent","permalink":"/en/tech-docs/kubernetes/components/containerd/lifecycleSettingsComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=n(74848),o=n(28453),a=(n(7094),n(93306)),i=n(81009);const c={},l=void 0,u={},d=[...i.toc,...a.toc];function p(e){const t={a:"a",admonition:"admonition",li:"li",p:"p",ul:"ul",...(0,o.R)(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("h3",{children:"Component configuration steps"}),"\n",(0,s.jsxs)(t.ul,{children:["\n",(0,s.jsx)(t.li,{children:"Component configuration"}),"\n",(0,s.jsx)(t.li,{children:"Systemd Unit setup for the component"}),"\n",(0,s.jsx)(t.li,{children:"Systemd Unit start"}),"\n"]}),"\n",(0,s.jsxs)(t.admonition,{title:"Note",type:"warning",children:[(0,s.jsx)(t.p,{children:"This section depends on the following documents:"}),(0,s.jsxs)(t.ul,{children:["\n",(0,s.jsxs)(t.li,{children:[(0,s.jsx)(t.a,{href:"/tech-docs/kubernetes/components/containerd/lifecycleDownload",children:"Containerd Install"}),"."]}),"\n",(0,s.jsxs)(t.li,{children:[(0,s.jsx)(t.a,{href:"/tech-docs/kubernetes/components/runc/lifecycleDownload",children:"Runc Install"}),"."]}),"\n"]})]}),"\n",(0,s.jsx)("h3",{children:"Component configuration"}),"\n",(0,s.jsx)(i.default,{}),"\n",(0,s.jsx)("h3",{children:"Systemd Unit setup for the component"}),"\n",(0,s.jsx)(a.default,{})]})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(p,{...e})}):p(e)}},81009(e,t,n){n.r(t),n.d(t,{assets:()=>b,contentTitle:()=>m,default:()=>g,frontMatter:()=>h,metadata:()=>r,toc:()=>k});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/containerd/payload/configFiles","title":"configFiles","description":"Creating working directories","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/containerd/payload/configFiles.mdx","sourceDirName":"tech-docs/kubernetes/components/containerd/payload","slug":"/tech-docs/kubernetes/components/containerd/payload/configFiles","permalink":"/en/tech-docs/kubernetes/components/containerd/payload/configFiles","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=n(74848),o=n(28453),a=n(84146),i=n(57390),c=n(44349);const l=a.A`
  version = 4
  imports = ["/etc/containerd/conf.d/*.toml"]
`,u=a.A`
  version = 4

  [plugins.'io.containerd.cri.v1.images'.pinned_images]
    sandbox = "${c.M.baseDockerRegistry.value}/${c.M.pausedImage.value}"

  [plugins.'io.containerd.cri.v1.images'.registry]
    config_path = "/etc/containerd/certs.d/"

  [plugins.'io.containerd.cri.v1.runtime'.containerd.runtimes.runc]
    runtime_type = "io.containerd.runc.v2"

  [plugins.'io.containerd.cri.v1.runtime'.containerd.runtimes.runc.options]
    SystemdCgroup = true
`;var d=n(9792),p=n(59804);const h={},m=void 0,b={},k=[];function f(e){return(0,s.jsxs)(p.A,{groupId:"install-type",children:[(0,s.jsxs)(d.A,{value:"Bash",children:[(0,s.jsx)("h4",{children:"Creating working directories"}),(0,s.jsx)(i.A,{language:"bash",children:a.A`
      mkdir -p /etc/containerd/
      mkdir -p /etc/containerd/conf.d
      mkdir -p /etc/containerd/certs.d
    `}),(0,s.jsx)("h4",{children:"Base configuration file"}),(0,s.jsx)(i.A,{language:"bash",children:a.A`
      cat <<"EOF" > /etc/containerd/config.toml
      ${l}
      EOF
    `}),(0,s.jsx)("h4",{children:"Custom configuration file template"}),(0,s.jsx)(i.A,{language:"bash",children:a.A`
      cat <<"EOF" > /etc/containerd/conf.d/in-cloud.toml
      ${u}
      EOF
    `})]}),(0,s.jsxs)(d.A,{value:"Cloud-init",children:[(0,s.jsx)("h4",{children:"Base configuration file"}),(0,s.jsx)(i.A,{language:"yaml",children:a.A`
      - path: /etc/containerd/config.toml
        owner: root:root
        permissions: '0644'
        content: |
          ${l}
    `}),(0,s.jsx)("h4",{children:"Custom configuration file template"}),(0,s.jsx)(i.A,{language:"yaml",children:a.A`
      - path: /etc/containerd/conf.d/in-cloud.toml
        owner: root:root
        permissions: '0644'
        content: |
          ${u}
    `})]})]})}function g(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(f,{...e})}):f()}},93306(e,t,n){n.r(t),n.d(t,{assets:()=>p,contentTitle:()=>d,default:()=>b,frontMatter:()=>u,metadata:()=>r,toc:()=>h});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/containerd/payload/setupSystemdUnit","title":"setupSystemdUnit","description":"{dedent`","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/containerd/payload/setupSystemdUnit.mdx","sourceDirName":"tech-docs/kubernetes/components/containerd/payload","slug":"/tech-docs/kubernetes/components/containerd/payload/setupSystemdUnit","permalink":"/en/tech-docs/kubernetes/components/containerd/payload/setupSystemdUnit","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=n(74848),o=n(28453),a=n(84146),i=n(57390),c=n(9792),l=n(59804);const u={},d=void 0,p={},h=[];function m(e){return(0,s.jsxs)(l.A,{groupId:"install-type",children:[(0,s.jsxs)(c.A,{value:"Bash",children:[(0,s.jsx)(i.A,{language:"bash",children:a.A`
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
    `}),(0,s.jsx)(i.A,{language:"bash",children:a.A`
      systemctl enable containerd
      systemctl start containerd
    `})]}),(0,s.jsxs)(c.A,{value:"Cloud-init",children:[(0,s.jsx)(i.A,{language:"yaml",children:a.A`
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
      `}),(0,s.jsx)(i.A,{language:"bash",children:a.A`
      #runcmd:
      - systemctl enable containerd
      - systemctl start containerd
    `})]})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(m,{...e})}):m()}},7094(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>l,default:()=>h,frontMatter:()=>c,metadata:()=>r,toc:()=>d});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/containerd/payload/startSystemdUnit","title":"startSystemdUnit","description":"{dedent`","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/containerd/payload/startSystemdUnit.mdx","sourceDirName":"tech-docs/kubernetes/components/containerd/payload","slug":"/tech-docs/kubernetes/components/containerd/payload/startSystemdUnit","permalink":"/en/tech-docs/kubernetes/components/containerd/payload/startSystemdUnit","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=n(74848),o=n(28453),a=n(84146),i=n(57390);const c={},l=void 0,u={},d=[];function p(e){return(0,s.jsx)(i.A,{language:"bash",children:a.A`
  systemctl enable containerd
  systemctl start containerd
`})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(p,{...e})}):p()}},74773(e,t,n){n.r(t),n.d(t,{assets:()=>l,contentTitle:()=>c,default:()=>p,frontMatter:()=>i,metadata:()=>r,toc:()=>u});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/crictl/checkComponent","title":"checkComponent","description":"Configuration verification","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/crictl/checkComponent.mdx","sourceDirName":"tech-docs/kubernetes/components/crictl","slug":"/tech-docs/kubernetes/components/crictl/checkComponent","permalink":"/en/tech-docs/kubernetes/components/crictl/checkComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=n(74848),o=n(28453),a=n(92204);const i={},c=void 0,l={},u=[...a.toc];function d(e){const{Details:t}={...(0,o.R)(),...e.components};return t||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("h3",{children:"Configuration verification"}),"\n",(0,s.jsxs)(t,{className:"custom-blue-block",children:[(0,s.jsx)("summary",{children:"Configuration verification"}),(0,s.jsx)(a.default,{})]})]})}function p(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(d,{...e})}):d(e)}},92204(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>l,default:()=>h,frontMatter:()=>c,metadata:()=>r,toc:()=>d});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/crictl/checks/statusConfigFiles","title":"statusConfigFiles","description":"{dedent`","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/crictl/checks/statusConfigFiles.mdx","sourceDirName":"tech-docs/kubernetes/components/crictl/checks","slug":"/tech-docs/kubernetes/components/crictl/checks/statusConfigFiles","permalink":"/en/tech-docs/kubernetes/components/crictl/checks/statusConfigFiles","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=n(74848),o=n(28453),a=n(84146),i=n(57390);const c={},l=void 0,u={},d=[];function p(e){const t={admonition:"admonition",...(0,o.R)(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i.A,{language:"bash",children:a.A`
  ls -la /etc/crictl.yaml
`}),"\n",(0,s.jsx)(t.admonition,{title:"Command output",type:"note",children:(0,s.jsx)(i.A,{language:"bash",children:a.A`
  -rw-r--r-- 1 root root 61 Feb 18 15:18 /etc/crictl.yaml
`})}),"\n",(0,s.jsx)(i.A,{language:"bash",children:a.A`
  crictl info \|
    jq '.status.conditions[] \|
    select(.type=="RuntimeReady") \|
    .status'

`}),"\n",(0,s.jsx)(t.admonition,{title:"Command output",type:"note",children:(0,s.jsx)(i.A,{language:"bash",children:a.A`
  true
`})})]})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(p,{...e})}):p(e)}},40111(e,t,n){n.r(t),n.d(t,{assets:()=>l,contentTitle:()=>c,default:()=>p,frontMatter:()=>i,metadata:()=>r,toc:()=>u});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/crictl/lifecycleSettingsComponent","title":"lifecycleSettingsComponent","description":"Component configuration steps","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/crictl/lifecycleSettingsComponent.mdx","sourceDirName":"tech-docs/kubernetes/components/crictl","slug":"/tech-docs/kubernetes/components/crictl/lifecycleSettingsComponent","permalink":"/en/tech-docs/kubernetes/components/crictl/lifecycleSettingsComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=n(74848),o=n(28453),a=n(54481);const i={},c=void 0,l={},u=[...a.toc];function d(e){const t={a:"a",admonition:"admonition",li:"li",p:"p",ul:"ul",...(0,o.R)(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("h3",{children:"Component configuration steps"}),"\n",(0,s.jsxs)(t.ul,{children:["\n",(0,s.jsx)(t.li,{children:"Component configuration"}),"\n",(0,s.jsx)(t.li,{children:"Systemd Unit setup for the component"}),"\n",(0,s.jsx)(t.li,{children:"Systemd Unit start"}),"\n"]}),"\n",(0,s.jsxs)(t.admonition,{title:"Note",type:"warning",children:[(0,s.jsx)(t.p,{children:"This section depends on the following documents:"}),(0,s.jsxs)(t.ul,{children:["\n",(0,s.jsxs)(t.li,{children:[(0,s.jsx)(t.a,{href:"/tech-docs/kubernetes/components/containerd/lifecycleDownload",children:"Containerd Install"}),"."]}),"\n"]})]}),"\n",(0,s.jsx)("h3",{children:"Component configuration"}),"\n",(0,s.jsx)(a.default,{})]})}function p(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(d,{...e})}):d(e)}},54481(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>p,default:()=>k,frontMatter:()=>d,metadata:()=>r,toc:()=>m});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/crictl/payload/configFiles","title":"configFiles","description":"Custom configuration file template","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/crictl/payload/configFiles.mdx","sourceDirName":"tech-docs/kubernetes/components/crictl/payload","slug":"/tech-docs/kubernetes/components/crictl/payload/configFiles","permalink":"/en/tech-docs/kubernetes/components/crictl/payload/configFiles","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=n(74848),o=n(28453),a=n(84146),i=n(57390),c=n(44349),l=n(9792),u=n(59804);const d={},p=void 0,h={},m=[];function b(e){return(0,s.jsxs)(u.A,{groupId:"install-type",children:[(0,s.jsxs)(l.A,{value:"Bash",children:[(0,s.jsx)("h4",{children:"Custom configuration file template"}),(0,s.jsx)(i.A,{language:"bash",children:a.A`
      cat <<"EOF" > /etc/crictl.yaml
      runtime-endpoint: unix://${c.M.criEndpoint.value}
      EOF
    `})]}),(0,s.jsxs)(l.A,{value:"Cloud-init",children:[(0,s.jsx)("h4",{children:"Custom configuration file template"}),(0,s.jsx)(i.A,{language:"bash",children:a.A`
      - path: /etc/crictl.yaml
        owner: root:root
        permissions: '0644'
        content: |
          runtime-endpoint: unix://${c.M.criEndpoint.value}
    `})]})]})}function k(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(b,{...e})}):b()}},83349(e,t,n){n.r(t),n.d(t,{assets:()=>p,contentTitle:()=>d,default:()=>b,frontMatter:()=>u,metadata:()=>r,toc:()=>h});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeAPI/admissionConfig","title":"admissionConfig","description":"The kube-apiserver loads this Pod Security configuration at startup. The default profile is restricted, and kube-system is exempt. A namespace can override the default with Pod Security labels.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeAPI/admissionConfig.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeAPI","slug":"/tech-docs/kubernetes/components/kubeAPI/admissionConfig","permalink":"/en/tech-docs/kubernetes/components/kubeAPI/admissionConfig","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=n(74848),o=n(28453),a=n(84146),i=n(57390),c=n(44349);const l=a.A`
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
`;const u={},d=void 0,p={},h=[];function m(e){const t={blockquote:"blockquote",code:"code",p:"p",...(0,o.R)(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(t.blockquote,{children:["\n",(0,s.jsxs)(t.p,{children:["The kube-apiserver loads this Pod Security configuration at startup. The default profile is ",(0,s.jsx)(t.code,{children:"restricted"}),", and ",(0,s.jsx)(t.code,{children:"kube-system"})," is exempt. A namespace can override the default with Pod Security labels."]}),"\n"]}),"\n",(0,s.jsx)("h3",{children:"Create the working directory"}),"\n",(0,s.jsx)(i.A,{language:"bash",children:a.A`
  mkdir -p ${c.M.kubernetesBaseFolderPath.value}/admission
`}),"\n",(0,s.jsx)("h3",{children:"Working directory permissions"}),"\n",(0,s.jsx)(i.A,{language:"bash",children:a.A`
  chmod 0755 ${c.M.kubernetesBaseFolderPath.value}/admission
`}),"\n",(0,s.jsx)("h3",{children:"Create the Pod Security configuration"}),"\n",(0,s.jsx)(i.A,{language:"bash",children:l}),"\n",(0,s.jsx)("h3",{children:"Configuration file permissions"}),"\n",(0,s.jsx)(i.A,{language:"bash",children:a.A`
  chown 0:0 ${c.M.kubernetesBaseFolderPath.value}/admission/admission-config.yaml
  chmod 0644 ${c.M.kubernetesBaseFolderPath.value}/admission/admission-config.yaml
`})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(m,{...e})}):m(e)}},60939(e,t,n){n.r(t),n.d(t,{assets:()=>h,contentTitle:()=>p,default:()=>k,frontMatter:()=>d,metadata:()=>r,toc:()=>m});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeAPI/auditPolicy","title":"auditPolicy","description":"The audit policy defines which requests to the API Server are logged and with what level of detail. The file is loaded at kube-apiserver startup via --audit-policy-file; changes require a restart.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeAPI/auditPolicy.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeAPI","slug":"/tech-docs/kubernetes/components/kubeAPI/auditPolicy","permalink":"/en/tech-docs/kubernetes/components/kubeAPI/auditPolicy","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=n(74848),o=n(28453),a=n(84146),i=n(57390),c=n(44349),l=n(51430);const u=a.A`
  cat <<'EOF' > ${c.M.kubernetesAPIAuditPolicyPath.value}
  ${l.k.data.value}
  EOF
`;const d={},p=void 0,h={},m=[];function b(e){const t={blockquote:"blockquote",code:"code",p:"p",...(0,o.R)(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(t.blockquote,{children:["\n",(0,s.jsxs)(t.p,{children:["The audit policy defines which requests to the API Server are logged and with what level of detail. The file is loaded at kube-apiserver startup via ",(0,s.jsx)(t.code,{children:"--audit-policy-file"}),"; changes require a restart."]}),"\n"]}),"\n",(0,s.jsx)("h3",{children:"Create the working directory"}),"\n",(0,s.jsx)(i.A,{language:"bash",children:a.A`
  mkdir -p /etc/kubernetes /var/log/kubernetes/audit
`}),"\n",(0,s.jsx)("h3",{children:"Working directory permissions"}),"\n",(0,s.jsx)(i.A,{language:"bash",children:a.A`
  chmod 0755 /etc/kubernetes
  chown -R 65011:65011 /var/log/kubernetes/audit
  chmod 0750 /var/log/kubernetes/audit
`}),"\n",(0,s.jsx)("h3",{children:"Create the audit policy"}),"\n",(0,s.jsx)(i.A,{language:"bash",children:u}),"\n",(0,s.jsx)("h3",{children:"Audit policy file permissions"}),"\n",(0,s.jsx)(i.A,{language:"bash",children:a.A`
  chown 0:0 ${c.M.kubernetesAPIAuditPolicyPath.value}
  chmod 0644 ${c.M.kubernetesAPIAuditPolicyPath.value}
`})]})}function k(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(b,{...e})}):b(e)}},37033(e,t,n){n.r(t),n.d(t,{assets:()=>l,contentTitle:()=>c,default:()=>p,frontMatter:()=>i,metadata:()=>r,toc:()=>u});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeadm/checkComponent","title":"checkComponent","description":"Configuration verification","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeadm/checkComponent.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeadm","slug":"/tech-docs/kubernetes/components/kubeadm/checkComponent","permalink":"/en/tech-docs/kubernetes/components/kubeadm/checkComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=n(74848),o=n(28453),a=n(57017);const i={},c=void 0,l={},u=[...a.toc];function d(e){const{Details:t}={...(0,o.R)(),...e.components};return t||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("h3",{children:"Configuration verification"}),"\n",(0,s.jsxs)(t,{className:"custom-blue-block",children:[(0,s.jsx)("summary",{children:"Configuration verification"}),(0,s.jsx)(a.default,{})]})]})}function p(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(d,{...e})}):d(e)}},57017(e,t,n){n.r(t),n.d(t,{assets:()=>d,contentTitle:()=>u,default:()=>m,frontMatter:()=>l,metadata:()=>r,toc:()=>p});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeadm/checks/statusConfigFiles","title":"statusConfigFiles","description":"{dedent`","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeadm/checks/statusConfigFiles.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeadm/checks","slug":"/tech-docs/kubernetes/components/kubeadm/checks/statusConfigFiles","permalink":"/en/tech-docs/kubernetes/components/kubeadm/checks/statusConfigFiles","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=n(74848),o=n(28453),a=n(84146),i=n(57390),c=n(44349);const l={},u=void 0,d={},p=[];function h(e){const t={admonition:"admonition",...(0,o.R)(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i.A,{language:"bash",children:a.A`
  ls -al ${c.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`}),"\n",(0,s.jsx)(t.admonition,{title:"Command output",type:"note",children:(0,s.jsx)(i.A,{language:"bash",children:a.A`
  -rw-r--r-- 1 root root 6463 Feb 18 15:20 ${c.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
`})})]})}function m(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(h,{...e})}):h(e)}},35981(e,t,n){n.r(t),n.d(t,{assets:()=>f,contentTitle:()=>k,default:()=>y,frontMatter:()=>b,metadata:()=>r,toc:()=>g});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeadm/configs/initConfig","title":"initConfig","description":"kubeadm configuration for cluster initialization","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeadm/configs/initConfig.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeadm/configs","slug":"/tech-docs/kubernetes/components/kubeadm/configs/initConfig","permalink":"/en/tech-docs/kubernetes/components/kubeadm/configs/initConfig","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=n(74848),o=n(28453),a=n(84146),i=n(57390),c=n(9792),l=n(59804),u=n(44349),d=n(56223),p=n(12480),h=n(26225),m=n(99699);const b={},k=void 0,f={},g=[];function v(e){const t={admonition:"admonition",code:"code",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,s.jsxs)(n,{children:[(0,s.jsx)("summary",{children:"kubeadm configuration for cluster initialization"}),(0,s.jsx)(t.p,{children:"Generate the client control plane patches before running kubeadm. The same directory is used for individual phases and a full initialization."}),(0,s.jsxs)(l.A,{groupId:"install-type",children:[(0,s.jsxs)(c.A,{value:"Bash",children:[(0,s.jsx)("h4",{children:"Environment variables for configuration file template"}),(0,s.jsx)(i.A,{language:"bash",children:a.A`
        export CLUSTER_NAME='${u.M.clusterName.value}'
        export BASE_DOMAIN='${u.M.kubernetesBaseDomain.value}'
        export INTERNAL_API=api.${u.M.kubernetesClusterExternalDomain.value}
        export MACHINE_LOCAL_ADDRESS=${u.M.virtualMachineLocalAddress.value}
        CERTIFICATE_UPLOAD_KEY="$(kubeadm certs certificate-key)"
        BOOTSTRAP_TOKEN="$(kubeadm token generate)"
      `}),(0,s.jsx)("h4",{children:"kubeadm configuration file for cluster initialization"}),(0,s.jsx)(t.admonition,{type:"warning",children:(0,s.jsxs)(t.p,{children:["Note that in this configuration file the ",(0,s.jsx)(t.code,{children:"addons"})," installation phase is skipped."]})}),(0,s.jsx)(i.A,{language:"bash",children:a.A`
        install -m 0600 /dev/null ${u.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
        cat <<EOF > ${u.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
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
          bindPort: ${d.L.securePort.value}
        patches:
          directory: ${u.M.kubernetesBaseFolderPath.value}/patches
        nodeRegistration:
          criSocket: "unix://${u.M.criEndpoint.value}"
          kubeletExtraArgs:
            ${(0,m.QJ)(h.Y4)}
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
        ${p.I.data.value}
        EOF
      `})]}),(0,s.jsxs)(c.A,{value:"Cloud-init",children:[(0,s.jsxs)(t.p,{children:["A full ",(0,s.jsx)(t.code,{children:"kubeadm init --upload-certs"})," generates fresh values when the token and certificate key are omitted. For separate phases, generate both values once as in the Bash tab and store them in ",(0,s.jsx)(t.code,{children:"bootstrapTokens"})," and ",(0,s.jsx)(t.code,{children:"certificateKey"})," in the same init file."]}),(0,s.jsx)(i.A,{language:"yaml",children:a.A`
        - path: ${u.M.kubeadmBaseConfigPath.value}/kubeadm.yaml
          owner: root:root
          permissions: '0600'
          content: |
            ---
            apiVersion: kubeadm.k8s.io/v1beta4
            kind: InitConfiguration
            skipPhases:
              - addon
            patches:
              directory: ${u.M.kubernetesBaseFolderPath.value}/patches
            nodeRegistration:
              criSocket: "unix://${u.M.criEndpoint.value}"
              kubeletExtraArgs:
                ${(0,m.QJ)(h.Y4)}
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
            ${(0,p.b)(u.M.clusterName.value,`api.${u.M.clusterName.value}.${u.M.kubernetesBaseDomain.value}`)}
      `})]})]})]})}function y(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(v,{...e})}):v(e)}},36864(e,t,n){n.r(t),n.d(t,{assets:()=>b,contentTitle:()=>m,default:()=>g,frontMatter:()=>h,metadata:()=>r,toc:()=>k});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeadm/configs/joinConfigCP","title":"joinConfigCP","description":"Kubeadm configuration for joining a master node to the cluster","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeadm/configs/joinConfigCP.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeadm/configs","slug":"/tech-docs/kubernetes/components/kubeadm/configs/joinConfigCP","permalink":"/en/tech-docs/kubernetes/components/kubeadm/configs/joinConfigCP","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=n(74848),o=n(28453),a=n(57390),i=n(56223),c=n(84146),l=n(44349),u=n(285),d=n(26225),p=n(99699);const h={},m=void 0,b={},k=[];function f(e){const t={code:"code",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,s.jsxs)(n,{children:[(0,s.jsx)("summary",{children:"Kubeadm configuration for joining a master node to the cluster"}),(0,s.jsx)(t.p,{children:"Create the same control plane patches on the joining node before kubeadm generates its static Pod manifests."}),(0,s.jsxs)(t.p,{children:["On a working control-plane node, run ",(0,s.jsx)(t.code,{children:"kubeadm token create --kubeconfig=/etc/kubernetes/super-admin.conf --print-join-command"}),". Enter the token after ",(0,s.jsx)(t.code,{children:"--token"})," and the CA public key hash after ",(0,s.jsx)(t.code,{children:"--discovery-token-ca-cert-hash"}),", including the ",(0,s.jsx)(t.code,{children:"sha256:"})," prefix. Use the certificate key printed by the upload-certs phase."]}),(0,s.jsx)("h4",{children:"Environment variables for configuration file template"}),(0,s.jsx)(a.A,{language:"bash",children:c.A`
      export MACHINE_LOCAL_ADDRESS="${l.M.virtualMachineLocalAddress.value}"
      export CLUSTER_API_ENDPOINT=api.${l.M.clusterName.value}.${l.M.kubernetesBaseDomain.value}
      read -r -p "Certificate upload key: " CERTIFICATE_UPLOAD_KEY
      read -r -p "Bootstrap token: " BOOTSTRAP_TOKEN
      read -r -p "CA public key hash (sha256:...): " CA_CERT_HASH

    `}),(0,s.jsx)("h4",{children:"Kubeadm configuration file for joining a master to the cluster"}),(0,s.jsx)(a.A,{language:"bash",children:c.A`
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
        ${(0,p.QJ)(d.Y4)}
    controlPlane:
      localAPIEndpoint:
        advertiseAddress: $\{MACHINE_LOCAL_ADDRESS}
        bindPort: ${u.h.kubeAPIServer.portNumber}
      certificateKey: $\{CERTIFICATE_UPLOAD_KEY}
    discovery:
      bootstrapToken:
        apiServerEndpoint: $\{CLUSTER_API_ENDPOINT}:${i.L.securePort.value}
        caCertHashes:
          - "$\{CA_CERT_HASH}"
        token: "$\{BOOTSTRAP_TOKEN}"
    EOF
  `})]})}function g(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(f,{...e})}):f(e)}},85092(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>l,default:()=>h,frontMatter:()=>c,metadata:()=>r,toc:()=>d});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeadm/lifecycleSettingsComponentCP","title":"lifecycleSettingsComponentCP","description":"Component configuration steps","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeadm/lifecycleSettingsComponentCP.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeadm","slug":"/tech-docs/kubernetes/components/kubeadm/lifecycleSettingsComponentCP","permalink":"/en/tech-docs/kubernetes/components/kubeadm/lifecycleSettingsComponentCP","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=n(74848),o=n(28453),a=n(25192),i=n(26329);const c={},l=void 0,u={},d=[...i.toc,...a.toc];function p(e){const t={a:"a",admonition:"admonition",li:"li",p:"p",ul:"ul",...(0,o.R)(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("h3",{children:"Component configuration steps"}),"\n",(0,s.jsxs)(t.ul,{children:["\n",(0,s.jsx)(t.li,{children:"Creating working directories."}),"\n",(0,s.jsx)(t.li,{children:"Component configuration"}),"\n"]}),"\n",(0,s.jsxs)(t.admonition,{title:"Note",type:"warning",children:[(0,s.jsx)(t.p,{children:"This section depends on the following documents:"}),(0,s.jsxs)(t.ul,{children:["\n",(0,s.jsxs)(t.li,{children:[(0,s.jsx)(t.a,{href:"/tech-docs/kubernetes/components/kubelet/lifecycleDownload",children:"Kubelet Install"}),"."]}),"\n",(0,s.jsxs)(t.li,{children:[(0,s.jsx)(t.a,{href:"/tech-docs/kubernetes/components/containerd/lifecycleDownload",children:"Containerd Install"}),"."]}),"\n",(0,s.jsxs)(t.li,{children:[(0,s.jsx)(t.a,{href:"/tech-docs/kubernetes/components/runc/lifecycleDownload",children:"Runc Install"}),"."]}),"\n"]})]}),"\n",(0,s.jsx)("h3",{children:"Creating working directories"}),"\n",(0,s.jsx)(i.default,{}),"\n",(0,s.jsx)("h3",{children:"Component configuration"}),"\n",(0,s.jsx)(a.default,{})]})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(p,{...e})}):p(e)}},25192(e,t,n){n.r(t),n.d(t,{assets:()=>m,contentTitle:()=>h,default:()=>f,frontMatter:()=>p,metadata:()=>r,toc:()=>b});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeadm/payload/configFilesCP","title":"configFilesCP","description":"The kubeadm configuration describes InitConfiguration parameters (bootstrap tokens, nodeRegistration, skipPhases) and ClusterConfiguration (controlPlaneEndpoint, network subnets, control plane component arguments). The init tab is used when creating the first node, join \u2014 when adding subsequent ones.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeadm/payload/configFilesCP.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeadm/payload","slug":"/tech-docs/kubernetes/components/kubeadm/payload/configFilesCP","permalink":"/en/tech-docs/kubernetes/components/kubeadm/payload/configFilesCP","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=n(74848),o=n(28453),a=n(36864),i=n(35981),c=n(98982),l=n(28415),u=n(9792),d=n(59804);const p={},h=void 0,m={},b=[...c.toc,...i.toc,...l.toc,...a.toc];function k(e){const t={blockquote:"blockquote",code:"code",p:"p",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(t.blockquote,{children:["\n",(0,s.jsxs)(t.p,{children:["The ",(0,s.jsx)(t.code,{children:"kubeadm"})," configuration describes ",(0,s.jsx)(t.code,{children:"InitConfiguration"})," parameters (bootstrap tokens, nodeRegistration, skipPhases) and ",(0,s.jsx)(t.code,{children:"ClusterConfiguration"})," (controlPlaneEndpoint, network subnets, control plane component arguments). The ",(0,s.jsx)(t.code,{children:"init"})," tab is used when creating the first node, ",(0,s.jsx)(t.code,{children:"join"})," \u2014 when adding subsequent ones."]}),"\n"]}),"\n",(0,s.jsxs)(d.A,{groupId:"phase",children:[(0,s.jsx)(u.A,{value:"init",label:"Init",children:(0,s.jsxs)(n,{open:!0,className:"custom-gray-block",children:[(0,s.jsx)("summary",{children:"Kubeadm Configuration"}),(0,s.jsx)(c.default,{}),(0,s.jsx)(i.default,{})]})}),(0,s.jsx)(u.A,{value:"join",label:"Join",children:(0,s.jsxs)(n,{open:!0,className:"custom-gray-block",children:[(0,s.jsx)("summary",{children:"Kubeadm Configuration"}),(0,s.jsx)(l.default,{}),(0,s.jsx)(a.default,{})]})})]})]})}function f(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(k,{...e})}):k(e)}},26329(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>l,default:()=>h,frontMatter:()=>c,metadata:()=>r,toc:()=>d});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/kubeadm/payload/dir","title":"dir","description":"{dedent`","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubeadm/payload/dir.mdx","sourceDirName":"tech-docs/kubernetes/components/kubeadm/payload","slug":"/tech-docs/kubernetes/components/kubeadm/payload/dir","permalink":"/en/tech-docs/kubernetes/components/kubeadm/payload/dir","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=n(74848),o=n(28453),a=n(84146),i=n(57390);const c={},l=void 0,u={},d=[];function p(e){return(0,s.jsx)(i.A,{language:"bash",children:a.A`
  mkdir -p /var/run/kubeadm/
`})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(p,{...e})}):p()}},66440(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>l,default:()=>h,frontMatter:()=>c,metadata:()=>r,toc:()=>d});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/kubelet/checkComponent","title":"checkComponent","description":"Configuration check","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubelet/checkComponent.mdx","sourceDirName":"tech-docs/kubernetes/components/kubelet","slug":"/tech-docs/kubernetes/components/kubelet/checkComponent","permalink":"/en/tech-docs/kubernetes/components/kubelet/checkComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=n(74848),o=n(28453),a=n(39225),i=n(74989);const c={},l=void 0,u={},d=[...i.toc,...a.toc];function p(e){const{Details:t}={...(0,o.R)(),...e.components};return t||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("h3",{children:"Configuration check"}),"\n",(0,s.jsxs)(t,{className:"custom-blue-block",children:[(0,s.jsx)("summary",{children:"Configuration check"}),(0,s.jsx)(i.default,{}),(0,s.jsx)(a.default,{})]})]})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(p,{...e})}):p(e)}},74989(e,t,n){n.r(t),n.d(t,{assets:()=>d,contentTitle:()=>u,default:()=>m,frontMatter:()=>l,metadata:()=>r,toc:()=>p});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/kubelet/checks/statusConfigFiles","title":"statusConfigFiles","description":"Note that when creating a cluster with _Kubeadm_ without running kubeadm init or kubeadm join, the Kubelet configuration file (/var/lib/kubelet/config.yaml) will not be created.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubelet/checks/statusConfigFiles.mdx","sourceDirName":"tech-docs/kubernetes/components/kubelet/checks","slug":"/tech-docs/kubernetes/components/kubelet/checks/statusConfigFiles","permalink":"/en/tech-docs/kubernetes/components/kubelet/checks/statusConfigFiles","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=n(74848),o=n(28453),a=n(84146),i=n(57390),c=n(44349);const l={},u=void 0,d={},p=[];function h(e){const t={admonition:"admonition",code:"code",em:"em",p:"p",strong:"strong",...(0,o.R)(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(t.admonition,{title:"Note",type:"warning",children:(0,s.jsxs)(t.p,{children:["Note that when creating a cluster with ",(0,s.jsx)(t.strong,{children:(0,s.jsx)(t.em,{children:"Kubeadm"})})," without running ",(0,s.jsx)(t.code,{children:"kubeadm init"})," or ",(0,s.jsx)(t.code,{children:"kubeadm join"}),", the Kubelet configuration file (",(0,s.jsx)(t.code,{children:"/var/lib/kubelet/config.yaml"}),") will not be created."]})}),"\n",(0,s.jsx)(i.A,{language:"bash",children:a.A`
      ls -la ${c.M.kuberneteKubeletFolderPath.value}/config-custom.yaml
  `}),"\n",(0,s.jsx)(i.A,{language:"bash",children:a.A`
      ls -la /usr/lib/systemd/system/kubelet.service.d/10-kubeadm.conf
  `}),"\n",(0,s.jsxs)(t.admonition,{title:"Command output",type:"note",children:[(0,s.jsx)(i.A,{language:"bash",children:a.A`
      -rw-r--r-- 1 root root 1721 Feb 19 18:57 /var/lib/kubelet/config.yaml
  `}),(0,s.jsx)(i.A,{language:"bash",children:a.A`
      -rw-r--r-- 1 root root 903 Feb 19 22:10 /usr/lib/systemd/system/kubelet.service.d/10-kubeadm.conf
  `})]})]})}function m(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(h,{...e})}):h(e)}},39225(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>l,default:()=>h,frontMatter:()=>c,metadata:()=>r,toc:()=>d});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/kubelet/checks/statusSystemdUnitEnabled","title":"statusSystemdUnitEnabled","description":"Note that when creating a cluster with Kubeadm without running kubeadm init or kubeadm join, the Systemd Unit will be added to autostart but will be disabled.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubelet/checks/statusSystemdUnitEnabled.mdx","sourceDirName":"tech-docs/kubernetes/components/kubelet/checks","slug":"/tech-docs/kubernetes/components/kubelet/checks/statusSystemdUnitEnabled","permalink":"/en/tech-docs/kubernetes/components/kubelet/checks/statusSystemdUnitEnabled","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=n(74848),o=n(28453),a=n(84146),i=n(57390);const c={},l=void 0,u={},d=[];function p(e){const t={admonition:"admonition",code:"code",em:"em",p:"p",strong:"strong",...(0,o.R)(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(t.admonition,{title:"Note",type:"warning",children:(0,s.jsxs)(t.p,{children:["Note that when creating a cluster with ",(0,s.jsx)(t.em,{children:(0,s.jsx)(t.strong,{children:"Kubeadm"})})," without running ",(0,s.jsx)(t.code,{children:"kubeadm init"})," or ",(0,s.jsx)(t.code,{children:"kubeadm join"}),", the Systemd Unit will be added to autostart but will be disabled."]})}),"\n",(0,s.jsx)(i.A,{language:"bash",children:a.A`
      systemctl status kubelet
  `}),"\n",(0,s.jsx)(t.admonition,{title:"Command output",type:"note",children:(0,s.jsx)(i.A,{language:"bash",children:a.A`
      ○ kubelet.service - kubelet: The Kubernetes Node Agent
          Loaded: loaded (/usr/lib/systemd/system/kubelet.service; enabled; preset: enabled)
          Drop-In: /usr/lib/systemd/system/kubelet.service.d
                  └─10-kubeadm.conf
          Active: inactive (dead)
          Docs: https://kubernetes.io/docs/
  `})})]})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(p,{...e})}):p(e)}},82796(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>l,default:()=>h,frontMatter:()=>c,metadata:()=>r,toc:()=>d});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/kubelet/lifecycleSettingsComponent","title":"lifecycleSettingsComponent","description":"Component configuration steps","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubelet/lifecycleSettingsComponent.mdx","sourceDirName":"tech-docs/kubernetes/components/kubelet","slug":"/tech-docs/kubernetes/components/kubelet/lifecycleSettingsComponent","permalink":"/en/tech-docs/kubernetes/components/kubelet/lifecycleSettingsComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=n(74848),o=n(28453),a=n(96493),i=n(30221);const c={},l=void 0,u={},d=[...a.toc,...i.toc];function p(e){const t={a:"a",admonition:"admonition",li:"li",p:"p",ul:"ul",...(0,o.R)(),...e.components},{Details:n}=t;return n||function(e,t){throw new Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}("Details",!0),(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("h3",{children:"Component configuration steps"}),"\n",(0,s.jsxs)(t.ul,{children:["\n",(0,s.jsx)(t.li,{children:"Component Systemd Unit configuration"}),"\n",(0,s.jsx)(t.li,{children:"Add Systemd Unit to autostart"}),"\n",(0,s.jsx)(t.li,{children:"Custom component configuration"}),"\n"]}),"\n",(0,s.jsxs)(t.admonition,{title:"Note",type:"warning",children:[(0,s.jsx)(t.p,{children:"This section depends on the following documents:"}),(0,s.jsxs)(t.ul,{children:["\n",(0,s.jsxs)(t.li,{children:[(0,s.jsx)(t.a,{href:"/tech-docs/kubernetes/components/containerd/lifecycleDownload",children:"Containerd Install"}),"."]}),"\n",(0,s.jsxs)(t.li,{children:[(0,s.jsx)(t.a,{href:"/tech-docs/kubernetes/components/runc/lifecycleDownload",children:"Runc Install"}),"."]}),"\n"]})]}),"\n",(0,s.jsx)("h3",{children:"Component Systemd Unit configuration"}),"\n",(0,s.jsx)(a.default,{controlPlane:!1!==e.controlPlane}),"\n",(0,s.jsx)("h3",{children:"Custom component configuration"}),"\n",(0,s.jsxs)(n,{className:"custom-gray-block",children:[(0,s.jsx)("summary",{children:"Kubelet config"}),(0,s.jsx)(i.default,{controlPlane:!1!==e.controlPlane})]})]})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(p,{...e})}):p(e)}},30221(e,t,n){n.r(t),n.d(t,{assets:()=>m,contentTitle:()=>h,default:()=>f,frontMatter:()=>p,metadata:()=>r,toc:()=>b});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/kubelet/payload/configFiles","title":"configFiles","description":"{props.controlPlane !== false &&","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubelet/payload/configFiles.mdx","sourceDirName":"tech-docs/kubernetes/components/kubelet/payload","slug":"/tech-docs/kubernetes/components/kubelet/payload/configFiles","permalink":"/en/tech-docs/kubernetes/components/kubelet/payload/configFiles","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=n(74848),o=n(28453),a=n(84146),i=n(57390),c=n(44349),l=n(26225),u=n(9792),d=n(59804);const p={},h=void 0,m={},b=[];function k(e){return(0,s.jsxs)(d.A,{groupId:"install-type",children:[(0,s.jsxs)(u.A,{value:"Bash",children:[!1!==e.controlPlane&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("p",{children:"The control-plane profile requires cgroup v2 and checks the kernel defaults below when the kubelet starts."}),(0,s.jsx)(i.A,{language:"bash",children:a.A`
          cat <<'EOF' > /etc/sysctl.d/99-kubelet.conf
          ${l.Is}
          EOF
          sysctl -p /etc/sysctl.d/99-kubelet.conf
        `})]}),(0,s.jsx)("h4",{children:"Custom kubelet configuration file"}),(0,s.jsx)(i.A,{language:"bash",children:a.A`
      cat <<EOF > ${c.M.kuberneteKubeletFolderPath.value}/config-custom.yaml
      ---
      ${(0,l.uD)(!1!==e.controlPlane)}
      EOF
    `})]}),(0,s.jsxs)(u.A,{value:"Cloud-init",children:[!1!==e.controlPlane&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("p",{children:"The control-plane profile requires cgroup v2 and checks the kernel defaults below when the kubelet starts."}),(0,s.jsx)(i.A,{language:"yaml",children:a.A`
          # write_files:
          - path: /etc/sysctl.d/99-kubelet.conf
            owner: root:root
            permissions: '0644'
            content: |
              ${l.Is}
        `}),(0,s.jsx)(i.A,{language:"yaml",children:a.A`
          # runcmd (before kubelet starts):
          - sysctl -p /etc/sysctl.d/99-kubelet.conf
        `})]}),(0,s.jsx)("h4",{children:"Custom kubelet configuration file"}),(0,s.jsx)(i.A,{language:"yaml",children:a.A`
      - path: ${c.M.kuberneteKubeletFolderPath.value}/config-custom.yaml
        owner: root:root
        permissions: '0644'
        content: |
          ---
          ${(0,l.uD)(!1!==e.controlPlane)}
    `})]})]})}function f(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(k,{...e})}):k(e)}},28778(e,t,n){n.r(t),n.d(t,{assets:()=>u,contentTitle:()=>l,default:()=>h,frontMatter:()=>c,metadata:()=>r,toc:()=>d});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/kubelet/payload/dir","title":"dir","description":"{dedent`","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubelet/payload/dir.mdx","sourceDirName":"tech-docs/kubernetes/components/kubelet/payload","slug":"/tech-docs/kubernetes/components/kubelet/payload/dir","permalink":"/en/tech-docs/kubernetes/components/kubelet/payload/dir","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=n(74848),o=n(28453),a=n(84146),i=n(57390);const c={},l=void 0,u={},d=[];function p(e){return(0,s.jsx)(i.A,{language:"bash",children:a.A`
      mkdir -p /usr/lib/systemd/system/kubelet.service.d
      mkdir -p /var/lib/kubelet/
  `})}function h(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(p,{...e})}):p()}},96493(e,t,n){n.r(t),n.d(t,{assets:()=>b,contentTitle:()=>m,default:()=>g,frontMatter:()=>h,metadata:()=>r,toc:()=>k});const r=JSON.parse('{"id":"tech-docs/kubernetes/components/kubelet/payload/setupSystemdUnit","title":"setupSystemdUnit","description":"Install this unit and create config-custom.yaml on each node before starting kubelet. The unit reads the --config argument from kubeadm-flags.env. Kubeadm writes that file during init or join. For Hard Way, the startup step writes the same arguments.","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/components/kubelet/payload/setupSystemdUnit.mdx","sourceDirName":"tech-docs/kubernetes/components/kubelet/payload","slug":"/tech-docs/kubernetes/components/kubelet/payload/setupSystemdUnit","permalink":"/en/tech-docs/kubernetes/components/kubelet/payload/setupSystemdUnit","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=n(74848),o=n(28453),a=n(84146),i=n(57390),c=n(44349),l=n(9792),u=n(59804),d=n(28778),p=n(58700);const h={},m=void 0,b={},k=[...d.toc];function f(e){const t={code:"code",p:"p",...(0,o.R)(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(t.p,{children:["Install this unit and create ",(0,s.jsx)(t.code,{children:"config-custom.yaml"})," on each node before starting kubelet. The unit reads the ",(0,s.jsx)(t.code,{children:"--config"})," argument from ",(0,s.jsx)(t.code,{children:"kubeadm-flags.env"}),". Kubeadm writes that file during init or join. For Hard Way, the startup step writes the same arguments."]}),"\n",(0,s.jsxs)(t.p,{children:["Set the CRI socket in ",(0,s.jsx)(t.code,{children:"containerRuntimeEndpoint"})," in ",(0,s.jsx)(t.code,{children:"config-custom.yaml"}),". Use the same value in ",(0,s.jsx)(t.code,{children:"nodeRegistration.criSocket"})," for kubeadm. The containerd configuration sets the Pod sandbox image and selects the ",(0,s.jsx)(t.code,{children:"systemd"})," cgroup driver. Kubelet detects that driver through CRI."]}),"\n",(0,s.jsxs)(t.p,{children:["On the control plane, the configuration uses the external cloud provider flag and a node-group label. The lab uses the node\u2019s Linux machine ID as a stable ",(0,s.jsx)(t.code,{children:"example:///"})," provider ID. The IPv4 address supplied by the same lookup as the API advertise address lets kubelet publish an InternalIP in the lab without a cloud controller. Workers use the local profile without a provider ID. Keep each node\u2019s machine ID unique when cloning VMs."]}),"\n",(0,s.jsxs)(u.A,{groupId:"install-type",children:[(0,s.jsxs)(l.A,{value:"Bash",children:[(0,s.jsx)(d.default,{}),(0,s.jsx)("h4",{children:"Systemd Unit"}),(0,s.jsx)(i.A,{language:"bash",children:a.A`
      cat <<EOF > /usr/lib/systemd/system/kubelet.service
      [Unit]
      Description=kubelet: The Kubernetes Node Agent
      Documentation=https://kubernetes.io/docs/
      Wants=network-online.target containerd.service
      After=network-online.target containerd.service

      [Service]
      ExecStart=${p.m.kubelet.path}
      Restart=always
      StartLimitInterval=0
      RestartSec=10

      [Install]
      WantedBy=multi-user.target
      EOF
    `}),(0,s.jsx)("h4",{children:"Systemd Unit Config"}),(0,s.jsx)(i.A,{language:"bash",children:a.A`
      cat <<EOF > /usr/lib/systemd/system/kubelet.service.d/10-kubeadm.conf
      # Note: This dropin only works with kubeadm and kubelet v1.11+
      [Service]
      Environment="KUBELET_KUBECONFIG_ARGS=--bootstrap-kubeconfig=${c.M.kubernetesBaseFolderPath.value}/bootstrap-kubelet.conf --kubeconfig=${c.M.kubernetesBaseFolderPath.value}/kubelet.conf"
      # This is a file that "kubeadm init" and "kubeadm join" generates at runtime, populating the KUBELET_KUBEADM_ARGS variable dynamically
      EnvironmentFile=-${c.M.kuberneteKubeletFolderPath.value}/kubeadm-flags.env
      # This is a file that the user can use for overrides of the kubelet args as a last resort. Preferably, the user should use
      # the .NodeRegistration.KubeletExtraArgs object in the configuration files instead. KUBELET_EXTRA_ARGS should be sourced from this file.
      EnvironmentFile=-/etc/default/kubelet/extra-args.env
      ExecStart=
      ExecStart=/usr/local/bin/kubelet \\$KUBELET_KUBECONFIG_ARGS \\$KUBELET_KUBEADM_ARGS \\$KUBELET_EXTRA_ARGS
      EOF
    `}),(0,s.jsx)("h4",{children:"Systemd Unit ENV"}),(0,s.jsx)(i.A,{language:"bash",children:a.A`
      mkdir -p /etc/default/kubelet
      printf 'KUBELET_EXTRA_ARGS="%s"\\n' "${!1!==e.controlPlane?`--node-ip=${c.M.virtualMachineLocalAddress.value} --provider-id=example:///$(cat /etc/machine-id)`:""}" > /etc/default/kubelet/extra-args.env
    `}),(0,s.jsx)("h3",{children:"Add Systemd Unit to autostart"}),(0,s.jsx)(i.A,{language:"bash",children:a.A`
      systemctl daemon-reload
      systemctl enable kubelet
    `})]}),(0,s.jsxs)(l.A,{value:"Cloud-init",children:[(0,s.jsx)("h4",{children:"Systemd Unit ENV"}),(0,s.jsx)(i.A,{language:"yaml",children:a.A`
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
          ExecStart=${p.m.kubelet.path}
          Restart=always
          StartLimitInterval=0
          RestartSec=10

          [Install]
          WantedBy=multi-user.target
    `}),(0,s.jsx)("h4",{children:"Download instructions"}),(0,s.jsx)(i.A,{language:"yaml",children:a.A`
      # write_files:
      - path: /usr/lib/systemd/system/kubelet.service.d/10-kubeadm.conf
        owner: root:root
        permissions: '0644'
        content: |
          # Note: This dropin only works with kubeadm and kubelet v1.11+
          [Service]
          Environment="KUBELET_KUBECONFIG_ARGS=--bootstrap-kubeconfig=${c.M.kubernetesBaseFolderPath.value}/bootstrap-kubelet.conf --kubeconfig=${c.M.kubernetesBaseFolderPath.value}/kubelet.conf"
          # This is a file that "kubeadm init" and "kubeadm join" generates at runtime, populating the KUBELET_KUBEADM_ARGS variable dynamically
          EnvironmentFile=-${c.M.kuberneteKubeletFolderPath.value}/kubeadm-flags.env
          # This is a file that the user can use for overrides of the kubelet args as a last resort. Preferably, the user should use
          # the .NodeRegistration.KubeletExtraArgs object in the configuration files instead. KUBELET_EXTRA_ARGS should be sourced from this file.
          EnvironmentFile=-/etc/default/kubelet/extra-args.env
          ExecStart=
          ExecStart=/usr/local/bin/kubelet $KUBELET_KUBECONFIG_ARGS $KUBELET_KUBEADM_ARGS $KUBELET_EXTRA_ARGS
    `}),(0,s.jsx)("h3",{children:"Add Systemd Unit to autostart"}),(0,s.jsx)(i.A,{language:"yaml",children:a.A`
      # runcmd:
      - |
        mkdir -p /etc/default/kubelet
        printf 'KUBELET_EXTRA_ARGS="%s"\\n' "${!1!==e.controlPlane?`--node-ip=${c.M.virtualMachineLocalAddress.value} --provider-id=example:///$(cat /etc/machine-id)`:""}" > /etc/default/kubelet/extra-args.env
      - systemctl daemon-reload
      - systemctl enable kubelet
    `})]})]})]})}function g(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(f,{...e})}):f(e)}},98982(e,t,n){n.r(t),n.d(t,{assets:()=>p,contentTitle:()=>d,default:()=>b,frontMatter:()=>u,metadata:()=>r,toc:()=>h});const r=JSON.parse('{"id":"tech-docs/kubernetes/setup-environments/initMaster","title":"initMaster","description":"{dedent`","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/setup-environments/initMaster.mdx","sourceDirName":"tech-docs/kubernetes/setup-environments","slug":"/tech-docs/kubernetes/setup-environments/initMaster","permalink":"/en/tech-docs/kubernetes/setup-environments/initMaster","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=n(74848),o=n(28453),a=n(9792),i=n(59804),c=n(84146),l=n(57390);const u={},d=void 0,p={},h=[];function m(e){return(0,s.jsx)(i.A,{children:(0,s.jsx)(a.A,{value:"master-1",children:(0,s.jsx)(l.A,{language:"bash",children:c.A`
        export HOST_NAME=master-1
      `})})})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(m,{...e})}):m()}},28415(e,t,n){n.r(t),n.d(t,{assets:()=>p,contentTitle:()=>d,default:()=>b,frontMatter:()=>u,metadata:()=>r,toc:()=>h});const r=JSON.parse('{"id":"tech-docs/kubernetes/setup-environments/secondaryMasters","title":"secondaryMasters","description":"{dedent`","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/kubernetes/setup-environments/secondaryMasters.mdx","sourceDirName":"tech-docs/kubernetes/setup-environments","slug":"/tech-docs/kubernetes/setup-environments/secondaryMasters","permalink":"/en/tech-docs/kubernetes/setup-environments/secondaryMasters","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var s=n(74848),o=n(28453),a=n(9792),i=n(59804),c=n(84146),l=n(57390);const u={},d=void 0,p={},h=[];function m(e){return(0,s.jsxs)(i.A,{children:[(0,s.jsx)(a.A,{value:"master-2",children:(0,s.jsx)(l.A,{language:"bash",children:c.A`
        export HOST_NAME=master-2
      `})}),(0,s.jsx)(a.A,{value:"master-3",children:(0,s.jsx)(l.A,{language:"bash",children:c.A`
        export HOST_NAME=master-3
      `})})]})}function b(e={}){const{wrapper:t}={...(0,o.R)(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(m,{...e})}):m()}},65742(e,t,n){var r=n(44349);const s={etcdCA:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/etcd/ca.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/etcd/ca.crt`,csrPath:"",crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/etcd-ca.conf`,keySize:"2048",cname:"etcd-ca"},kubernetesCA:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/ca.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/ca.crt`,csrPath:"",crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/ca.conf`,keySize:"2048",cname:"kubernetes"},frontProxyCA:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/front-proxy-ca.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/front-proxy-ca.crt`,csrPath:"",crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/front-proxy-ca.conf`,keySize:"2048",cname:"front-proxy-ca"},kubernetesControllerManagerClient:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/kubeconfig/controller-manager-client-key.pem`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/kubeconfig/controller-manager-client.pem`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/controller-manager-client.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/controller-manager-client.conf`,keySize:"2048",cname:"system:kube-controller-manager"},kubernetesControllerManagerServer:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/controller-manager-server.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/controller-manager-server.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/controller-manager-server.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/controller-manager-server.conf`,keySize:"2048",cname:"system:kube-controller-manager-server"},etcdClient:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/etcd/healthcheck-client.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/etcd/healthcheck-client.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/etcd-client.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/healthcheck-client.conf`,keySize:"2048",cname:"kube-etcd-healthcheck-client"},etcdServer:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/etcd/server.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/etcd/server.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/etcd-server.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/etcd-server.conf`,keySize:"2048",cname:""},etcdPeer:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/etcd/peer.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/etcd/peer.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/etcd-peer.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/etcd-peer.conf`,keySize:"2048",cname:""},kubernetesKubeletClient:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/apiserver-kubelet-client.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/apiserver-kubelet-client.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/apiserver-kubelet-client.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/apiserver-kubelet-client.conf`,keySize:"2048",cname:"kube-apiserver-kubelet-client"},kubernetesFrontProxyClient:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/front-proxy-client.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/front-proxy-client.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/front-proxy-client.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/front-proxy-client.conf`,keySize:"2048",cname:"front-proxy-client"},kubernetesRbacProxyServer:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/rbac-proxy-server.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/rbac-proxy-server.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/rbac-proxy-server.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/rbac-proxy-server.conf`,keySize:"2048",cname:"system:kube-rbac-proxy"},kubernetesRbacProxyClient:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/rbac-proxy-client.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/rbac-proxy-client.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/rbac-proxy-client.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/rbac-proxy-client.conf`,keySize:"2048",cname:"system:kube-rbac-proxy"},kubernetesEtcdClient:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/apiserver-etcd-client.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/apiserver-etcd-client.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/apiserver-etcd-client.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/apiserver-etcd-client.conf`,keySize:"2048",cname:"kube-apiserver-etcd-client"},kubernetesServer:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/apiserver.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/apiserver.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/apiserver.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/apiserver.conf`,keySize:"2048",cname:"kube-apiserver"},kubernetesSuperAdminClient:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/kubeconfig/super-admin.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/kubeconfig/super-admin.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/super-admin.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/super-admin.conf`,keySize:"2048",cname:"kubernetes-super-admin"},kubernetesAdminClient:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/kubeconfig/admin.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/kubeconfig/admin.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/admin.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/admin.conf`,keySize:"2048",cname:"kubernetes-admin"},kubernetesSA:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/sa.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/sa.pub`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubeletClient:{keyPath:`${r.M.kuberneteKubeletFolderPath.value}/pki/kubelet-client-key.pem`,crtPath:`${r.M.kuberneteKubeletFolderPath.value}/pki/kubelet-client.pem`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/kubelet-client.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/kubelet-client.conf`,keySize:"2048",cname:""},kubeletServer:{keyPath:`${r.M.kuberneteKubeletFolderPath.value}/pki/kubelet-server-key.pem`,crtPath:`${r.M.kuberneteKubeletFolderPath.value}/pki/kubelet-server.pem`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/kubelet-server.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/kubelet-server.conf`,keySize:"2048",cname:""},kubeletCurrentClient:{keyPath:"",crtPath:`${r.M.kuberneteKubeletFolderPath.value}/pki/kubelet-client-current.pem`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubeletNowClient:{keyPath:"",crtPath:`${r.M.kuberneteKubeletFolderPath.value}/pki/kubelet-client-$(date '+%Y-%m-%d-%H-%M-%S').pem`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubeletCurrentServer:{keyPath:"",crtPath:`${r.M.kuberneteKubeletFolderPath.value}/pki/kubelet-server-current.pem`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubeletNowServer:{keyPath:"",crtPath:`${r.M.kuberneteKubeletFolderPath.value}/pki/kubelet-server-$(date '+%Y-%m-%d-%H-%M-%S').pem`,csrPath:"",crtConf:"",keySize:"2048",cname:""},kubernetesSchedulerClient:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/kubeconfig/scheduler-client-key.pem`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/kubeconfig/scheduler-client.pem`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/scheduler-client.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/scheduler-client.conf`,keySize:"2048",cname:"system:kube-scheduler"},kubernetesSchedulerServer:{keyPath:`${r.M.kubernetesBaseFolderPath.value}/pki/scheduler-server.key`,crtPath:`${r.M.kubernetesBaseFolderPath.value}/pki/scheduler-server.crt`,csrPath:`${r.M.kubernetesBaseFolderPath.value}/openssl/csr/scheduler-server.csr`,crtConf:`${r.M.kubernetesBaseFolderPath.value}/openssl/scheduler-server.conf`,keySize:"2048",cname:"system:kube-scheduler-server"}};n.d(t,["$",0,s])},68741(e,t,n){n.d(t,["M",0,{kubernetes:{value:"v1.36.7"},etcd:{value:"3.6.8-0"},etcdctl:{value:"v3.6.8"},runc:{value:"v1.6.0"},containerd:{value:"2.3.8"},crictl:{value:"v1.36.0"},ciliumChart:{value:"1.20.5"},coreDnsChart:{value:"1.50.8"},coreDns:{value:"1.15.0"}}])},58700(e,t,n){const r=n(84146).A`
  MACHINE_ARCH="$(uname -m)"
  case "$MACHINE_ARCH" in
    x86_64|amd64) DOWNLOAD_ARCH=amd64 ;;
    aarch64|arm64) DOWNLOAD_ARCH=arm64 ;;
    *)
      echo "Unsupported CPU architecture: $MACHINE_ARCH" >&2
      exit 1
      ;;
  esac
`;n.d(t,["P",0,r,"m",0,{kubelet:{path:"/usr/local/bin/kubelet",templateUrlBin:"${COMPONENT_VERSION}/bin/linux/${DOWNLOAD_ARCH}/kubelet",templateUrlBinCheckSum:"${COMPONENT_VERSION}/bin/linux/${DOWNLOAD_ARCH}/kubelet.sha256",baseUrl:"https://dl.k8s.io"},kubectl:{path:"/usr/local/bin/kubectl",templateUrlBin:"${COMPONENT_VERSION}/bin/linux/${DOWNLOAD_ARCH}/kubectl",templateUrlBinCheckSum:"${COMPONENT_VERSION}/bin/linux/${DOWNLOAD_ARCH}/kubectl.sha256",baseUrl:"https://dl.k8s.io"},kubeadm:{path:"/usr/local/bin/kubeadm",templateUrlBin:"${COMPONENT_VERSION}/bin/linux/${DOWNLOAD_ARCH}/kubeadm",templateUrlBinCheckSum:"${COMPONENT_VERSION}/bin/linux/${DOWNLOAD_ARCH}/kubeadm.sha256",baseUrl:"https://dl.k8s.io"},runc:{path:"/usr/local/bin/runc",templateUrlBin:"${COMPONENT_VERSION}/runc.${DOWNLOAD_ARCH}",templateUrlBinCheckSum:"${COMPONENT_VERSION}/runc.sha256sum",baseUrl:"https://github.com/opencontainers/runc/releases/download"},containerd:{path:"/usr/local/bin/",templateUrlBin:"v${COMPONENT_VERSION}/containerd-${COMPONENT_VERSION}-linux-${DOWNLOAD_ARCH}.tar.gz",templateUrlBinCheckSum:"v${COMPONENT_VERSION}/containerd-${COMPONENT_VERSION}-linux-${DOWNLOAD_ARCH}.tar.gz.sha256sum",baseUrl:"https://github.com/containerd/containerd/releases/download"},crictl:{path:"/usr/local/bin/crictl",templateUrlBin:"${COMPONENT_VERSION}/crictl-${COMPONENT_VERSION}-linux-${DOWNLOAD_ARCH}.tar.gz",templateUrlBinCheckSum:"${COMPONENT_VERSION}/crictl-${COMPONENT_VERSION}-linux-${DOWNLOAD_ARCH}.tar.gz.sha256",baseUrl:"https://github.com/kubernetes-sigs/cri-tools/releases/download"},etcdctl:{path:"/usr/local/bin/",templateUrlBin:"${COMPONENT_VERSION}/etcd-${COMPONENT_VERSION}-linux-${DOWNLOAD_ARCH}.tar.gz",templateUrlBinCheckSum:"${COMPONENT_VERSION}/SHA256SUMS",baseUrl:"https://github.com/etcd-io/etcd/releases/download"}}])},99699(e,t,n){n.d(t,{DM:()=>c,He:()=>l,Hy:()=>V,O7:()=>q,QJ:()=>W,kr:()=>N,l6:()=>H});var r=n(84146),s=n(79902),o=n(68741),a=n(44349),i=n(285);const c="10.244.0.0/16",l="quay.io/brancz/kube-rbac-proxy:v0.23.1",u=`${a.M.kubernetesBaseFolderPath.value}/patches`,d=a.M.kubernetesBaseFolderPath.value,p=`${d}/pki`,h=`${p}/etcd`,m=a.M.kubernetesServiceCIDR.value,b=i.h.kubeAPIServer.portNumber,k=i.h.etcdServer.portNumber,f=i.h.etcdPeer.portNumber,g=i.h.etcdMetricServer.portNumber,v="127.0.0.1",y=`http://${v}:${g}`,x=i.h.kubeControllerManager.portNumber,C=i.h.kubeScheduler.portNumber,P=`${d}/controller-manager.conf`,j=`${d}/scheduler.conf`,A=`${d}/admission`,S="/var/lib/etcd";function $(e,t,n,r){return{name:e,hostPath:t,mountPath:t,pathType:n,readOnly:r}}const M={"kube-apiserver":[$("k8s-audit-policy",a.M.kubernetesAPIAuditPolicyPath.value,"File",!0),$("k8s-audit","/var/log/kubernetes/audit/","DirectoryOrCreate"),$("k8s-admission",A,"Directory",!0)],"kube-controller-manager":[$("k8s-controller-manager-crt",`${p}/controller-manager-server.crt`,"File",!0),$("k8s-controller-manager-key",`${p}/controller-manager-server.key`,"File",!0)],"kube-scheduler":[$("k8s-scheduler-crt",`${p}/scheduler-server.crt`,"File",!0),$("k8s-scheduler-key",`${p}/scheduler-server.key`,"File",!0)]},F={imageRepository:a.M.baseDockerRegistry.value,imageTag:o.M.etcd.value,dataDir:S,serverCertSANs:["127.0.0.1"],peerCertSANs:["127.0.0.1"]};function N(e,{podSubnet:t=c}={}){return{"kube-apiserver":{"admission-control-config-file":`${A}/admission-config.yaml`,"anonymous-auth":"true","api-audiences":"konnectivity-server","audit-log-batch-buffer-size":"10000","audit-log-batch-max-size":"50","audit-log-batch-max-wait":"5s","audit-log-maxage":"1","audit-log-maxbackup":"10","audit-log-maxsize":"1000","audit-log-mode":"batch","audit-log-path":a.M.kubernetesAPIAuditLogPath.value,"audit-policy-file":a.M.kubernetesAPIAuditPolicyPath.value,"authorization-mode":"Node,RBAC","client-ca-file":`${p}/ca.crt`,"enable-admission-plugins":["NamespaceLifecycle","LimitRanger","ServiceAccount","DefaultStorageClass","DefaultTolerationSeconds","MutatingAdmissionWebhook","ValidatingAdmissionWebhook","ResourceQuota","NodeRestriction","PodSecurity","StorageObjectInUseProtection","PersistentVolumeClaimResize","RuntimeClass"].join(","),"enable-aggregator-routing":"true","enable-bootstrap-token-auth":"true","etcd-cafile":`${h}/ca.crt`,"etcd-certfile":`${p}/apiserver-etcd-client.crt`,"etcd-keyfile":`${p}/apiserver-etcd-client.key`,"etcd-servers":`https://127.0.0.1:${k}`,"kubelet-client-certificate":`${p}/apiserver-kubelet-client.crt`,"kubelet-client-key":`${p}/apiserver-kubelet-client.key`,"logging-format":"json",profiling:"false","proxy-client-cert-file":`${p}/front-proxy-client.crt`,"proxy-client-key-file":`${p}/front-proxy-client.key`,"requestheader-allowed-names":"front-proxy-client","requestheader-client-ca-file":`${p}/front-proxy-ca.crt`,"requestheader-extra-headers-prefix":"X-Remote-Extra-","requestheader-group-headers":"X-Remote-Group","requestheader-username-headers":"X-Remote-User","service-account-issuer":`https://kubernetes.default.svc.${a.M.kubernetesClusterDomain.value}`,"service-account-key-file":`${p}/sa.pub`,"service-account-signing-key-file":`${p}/sa.key`,"service-cluster-ip-range":m,"tls-cert-file":`${p}/apiserver.crt`,"tls-private-key-file":`${p}/apiserver.key`,v:"2","watch-cache":"false"},"kube-controller-manager":{"authentication-kubeconfig":P,"authorization-always-allow-paths":"/healthz,/readyz,/livez,/metrics","authorization-kubeconfig":P,"bind-address":"127.0.0.1","client-ca-file":`${p}/ca.crt`,"cloud-provider":"external","cluster-cidr":t,"cluster-name":e,"cluster-signing-cert-file":`${p}/ca.crt`,"cluster-signing-duration":"720h0m0s","cluster-signing-key-file":`${p}/ca.key`,"concurrent-replicaset-syncs":"20",controllers:"*,bootstrapsigner,tokencleaner",kubeconfig:P,"logging-format":"json","node-monitor-grace-period":"40s","node-monitor-period":"5s","node-startup-grace-period":"1m0s",profiling:"false","requestheader-client-ca-file":`${p}/front-proxy-ca.crt`,"root-ca-file":`${p}/ca.crt`,"service-account-private-key-file":`${p}/sa.key`,"service-cluster-ip-range":m,"terminated-pod-gc-threshold":"50","tls-cert-file":`${p}/controller-manager-server.crt`,"tls-private-key-file":`${p}/controller-manager-server.key`,"use-service-account-credentials":"true",v:"2"},"kube-scheduler":{"bind-address":"127.0.0.1","leader-elect":"true","logging-format":"json","tls-cert-file":`${p}/scheduler-server.crt`,"tls-private-key-file":`${p}/scheduler-server.key`},etcd:{"auto-compaction-retention":"8","cert-file":`${h}/server.crt`,"client-cert-auth":"true","data-dir":S,"election-timeout":"1500","heartbeat-interval":"250","key-file":`${h}/server.key`,"listen-metrics-urls":y,logger:"zap","max-wals":"10",metrics:"extensive","peer-cert-file":`${h}/peer.crt`,"peer-client-cert-auth":"true","peer-key-file":`${h}/peer.key`,"peer-trusted-ca-file":`${h}/ca.crt`,"quota-backend-bytes":"10737418240","snapshot-count":"10000","trusted-ca-file":`${h}/ca.crt`}}}function E({hostPath:e,name:t,pathType:n}){return{hostPath:{path:e,type:n},name:t}}function R({mountPath:e,name:t,readOnly:n}){return{mountPath:e,name:t,readOnly:n}}function w(e,t=!1){return{runAsNonRoot:!0,runAsUser:e,runAsGroup:e,allowPrivilegeEscalation:!1,readOnlyRootFilesystem:!0,capabilities:{drop:["ALL"],...t&&{add:["NET_BIND_SERVICE"]}}}}const T={"kube-apiserver":{uid:65011,port:b,requests:{cpu:"250m"}},"kube-controller-manager":{uid:65012,port:x,requests:{cpu:"200m"}},"kube-scheduler":{uid:65013,port:C,requests:{cpu:"100m"}},etcd:{uid:65010,port:g,requests:{cpu:"100m",memory:"100Mi"}}},O=[$("rbac-proxy-server-crt",`${p}/rbac-proxy-server.crt`,"File",!0),$("rbac-proxy-server-key",`${p}/rbac-proxy-server.key`,"File",!0),$("rbac-proxy-client-crt",`${p}/rbac-proxy-client.crt`,"File",!0),$("rbac-proxy-client-key",`${p}/rbac-proxy-client.key`,"File",!0),$("rbac-proxy-kubeconfig",`${d}/rbac-proxy.conf`,"File",!0)],B=$("kube-ca",`${p}/ca.crt`,"File",!0),D=$("etcd-certs",h,"DirectoryOrCreate",!0),I=$("etcd-data",S,"DirectoryOrCreate"),_=[$("ca-certs","/etc/ssl/certs","DirectoryOrCreate",!0),$("etc-ca-certificates","/etc/ca-certificates","DirectoryOrCreate",!0),$("usr-local-share-ca-certificates","/usr/local/share/ca-certificates","DirectoryOrCreate",!0),$("usr-share-ca-certificates","/usr/share/ca-certificates","DirectoryOrCreate",!0)],L={"kube-apiserver":{dnsPolicy:"ClusterFirstWithHostNet",supplementalGroups:[65020]},"kube-controller-manager":{supplementalGroups:[65020]},"kube-scheduler":{},etcd:{}};function U(e){return{appArmorProfile:{type:"RuntimeDefault"},..."supplementalGroups"in L[e]&&{supplementalGroups:[65020]}}}function z(e){const t={"kube-controller-manager":11044,"kube-scheduler":11045,etcd:11047}[e],n=T[e].port,r="etcd"===e;return{name:"rbac-proxy",image:l,securityContext:w(65532),args:[`--secure-listen-address=0.0.0.0:${t}`,"--upstream="+(r?`${y}/`:`https://${v}:${n}`),...r?["--allow-paths=/metrics"]:[],`--tls-cert-file=${p}/rbac-proxy-server.crt`,`--tls-private-key-file=${p}/rbac-proxy-server.key`,...r?[]:[`--upstream-ca-file=${p}/ca.crt`,`--upstream-client-cert-file=${p}/rbac-proxy-client.crt`,`--upstream-client-key-file=${p}/rbac-proxy-client.key`],`--kubeconfig=${d}/rbac-proxy.conf`,...r?[]:["--auth-header-fields-enabled"],"--v=2"],ports:[{name:"https-metrics",containerPort:t,protocol:"TCP"}],volumeMounts:[...O,B].map(R)}}const K=e=>(0,s.As)(e,{lineWidth:0}).trimEnd();function H(e){return Object.entries(e).map(([e,t])=>({name:e,value:t}))}function W(e){return K(H(e))}function q(e){return r.A`
    install -d -m 0755 ${u}
    cat <<'EOF' > ${u}/${e}0+strategic.yaml
    ${function(e){const t={name:e,securityContext:w(T[e].uid,"kube-apiserver"===e)},n={apiVersion:"v1",kind:"Pod"},r=U(e);return K("kube-apiserver"===e?{...n,spec:{dnsPolicy:L[e].dnsPolicy,securityContext:r,containers:[t]}}:{...n,spec:{securityContext:r,containers:[{...t,..."etcd"===e&&{volumeMounts:[R(D)]},..."kube-controller-manager"===e&&{volumeMounts:[{mountPath:"/usr/libexec/kubernetes/kubelet-plugins/volume/exec",$patch:"delete"}]}},z(e)],volumes:[..."kube-controller-manager"===e?[{name:"flexvolume-dir",$patch:"delete"}]:[],...[B,...O].map(E)]}})}(e)}
    EOF
  `}function G(e,t,n,r){return{httpGet:{host:e,path:t,port:"probe-port",scheme:n},failureThreshold:r,timeoutSeconds:15,...3===r?{periodSeconds:1}:{initialDelaySeconds:10,periodSeconds:10}}}function V(e,t={}){const n=t.address??"${MACHINE_LOCAL_ADDRESS}",r=t.nodeName??"${FULL_HOST_NAME}",s=t.clusterName??a.M.clusterName.value,i="etcd"===e,c="kube-apiserver"===e,l="kube-controller-manager"===e,u=T[e],d=N(s,t)[e],h=function(e,t){const{address:n,nodeName:r,initialEtcdCluster:s=`${r}=https://${n}:${f}`,joinEtcd:o}=t;switch(e){case"kube-apiserver":return{"advertise-address":n,"allow-privileged":"true","kubelet-preferred-address-types":"InternalIP,ExternalIP,Hostname","secure-port":b};case"kube-controller-manager":return{"allocate-node-cidrs":"true","leader-elect":"true"};case"kube-scheduler":return{"authentication-kubeconfig":j,"authorization-kubeconfig":j,kubeconfig:j};case"etcd":return{"advertise-client-urls":`https://${n}:${k}`,"feature-gates":"InitialCorruptCheck=true","initial-advertise-peer-urls":`https://${n}:${f}`,"initial-cluster":s,...o&&{"initial-cluster-state":"existing"},"listen-client-urls":`https://127.0.0.1:${k},https://${n}:${k}`,"listen-peer-urls":`https://${n}:${f}`,name:r,"watch-progress-notify-interval":"5s"}}}(e,{...t,address:n,nodeName:r}),m=[e,...Object.entries({...h,...d}).map(([e,t])=>`--${e}=${t}`)],g=c?n:v,y=i?"HTTP":"HTTPS",x=l?"/healthz":"/livez",C=function(e){switch(e){case"etcd":return[D,I];case"kube-scheduler":return[...M[e],$("kubeconfig",j,"FileOrCreate",!0)];case"kube-apiserver":case"kube-controller-manager":return[..._,$("k8s-certs",p,"DirectoryOrCreate",!0),...M[e],..."kube-controller-manager"===e?[$("kubeconfig",P,"FileOrCreate",!0)]:[]].sort((e,t)=>e.name.localeCompare(t.name,"en"))}}(e),A=(i?[I,D]:C).map(R);return K({apiVersion:"v1",kind:"Pod",metadata:{annotations:c?{"kubeadm.kubernetes.io/kube-apiserver.advertise-address.endpoint":`${n}:${b}`}:i?{"kubeadm.kubernetes.io/etcd.advertise-client-urls":`https://${n}:${k}`}:void 0,labels:{component:e,tier:"control-plane"},name:e,namespace:"kube-system"},spec:{containers:[{command:m,image:`${a.M.baseDockerRegistry.value}/${e}:${i?F.imageTag:o.M.kubernetes.value}`,imagePullPolicy:"IfNotPresent",name:e,ports:[{name:"probe-port",containerPort:Number(u.port),protocol:"TCP"}],livenessProbe:G(g,x,y,8),readinessProbe:l?void 0:G(g,"/readyz",y,3),startupProbe:G(g,i?"/readyz":x,y,24),resources:{requests:u.requests},securityContext:w(u.uid,c),volumeMounts:A},...c?[]:[{...z(e),resources:{}}]],dnsPolicy:c?L["kube-apiserver"].dnsPolicy:void 0,hostNetwork:!0,priority:2000001e3,priorityClassName:"system-node-critical",securityContext:{...U(e),seccompProfile:{type:"RuntimeDefault"}},volumes:(c?C:[B,...O,...C]).map(E)},status:{}})}n.d(t,["sn",0,M,"w7",0,F])},56223(e,t,n){var r=n(65742),s=n(285),o=n(44349);const a={etcdCafile:{value:`${r.$.etcdCA.crtPath}`},etcdCertfile:{value:`${r.$.kubernetesEtcdClient.crtPath}`},etcdKeyfile:{value:`${r.$.kubernetesEtcdClient.keyPath}`},certDir:{value:"/var/run/kubernetes"},kubeletClientCertificate:{value:`${r.$.kubernetesKubeletClient.crtPath}`},kubeletClientKey:{value:`${r.$.kubernetesKubeletClient.keyPath}`},clientCAFile:{value:`${r.$.kubernetesCA.crtPath}`},proxyClientCertFile:{value:`${r.$.kubernetesFrontProxyClient.crtPath}`},proxyClientKeyFile:{value:`${r.$.kubernetesFrontProxyClient.keyPath}`},tlsCertFile:{value:`${r.$.kubernetesServer.crtPath}`},tlsPrivateKeyFile:{value:`${r.$.kubernetesServer.keyPath}`},clientCaFile:{value:`${r.$.kubernetesCA.crtPath}`},serviceAccountKeyFile:{value:`${r.$.kubernetesSA.crtPath}`},requestheaderClientCaFile:{value:`${r.$.frontProxyCA.crtPath}`},serviceAccountSigningKeyFile:{value:`${r.$.kubernetesSA.keyPath}`},aggregatorRejectForwardingRedirect:{value:"true"},allowPrivileged:{value:"true"},anonymousAuth:{value:"true"},auditLogBatchThrottleEnable:{value:"false"},auditLogCompress:{value:"false"},auditLogTruncateEnabled:{value:"false"},auditWebhookBatchThrottleEnable:{value:"true"},auditWebhookTruncateEnabled:{value:"false"},contentionProfiling:{value:"false"},enableAggregatorRouting:{value:"true"},enableBootstrapTokenAuth:{value:"true"},enableGarbageCollector:{value:"true"},enableLogsHandler:{value:"true"},enablePriorityAndFairness:{value:"true"},encryptionProviderConfigAutomaticReload:{value:"false"},help:{value:"false"},permitAddressSharing:{value:"false"},permitPortSharing:{value:"false"},profiling:{value:"false"},version:{value:"false"},watchCache:{value:"true"},logTextSplitStream:{value:"false"},shutdownSendRetryAfter:{value:"false"},logJsonSplitStream:{value:"false"},serviceAccountExtendTokenExpiration:{value:"true"},serviceAccountLookup:{value:"true"},apiserverCount:{value:"1"},auditLogBatchBufferSize:{value:"10000"},auditLogBatchMaxSize:{value:"1"},auditLogBatchThrottleBurst:{value:"0"},auditLogBatchThrottleQps:{value:"0"},auditLogMaxage:{value:"30"},auditLogMaxbackup:{value:"10"},auditLogMaxsize:{value:"1000"},auditLogTruncateMaxBatchSize:{value:"10485760"},auditLogTruncateMaxEventSize:{value:"102400"},auditWebhookBatchBufferSize:{value:"10000"},auditWebhookBatchMaxSize:{value:"400"},auditWebhookBatchThrottleBurst:{value:"15"},auditWebhookBatchThrottleQps:{value:"10"},auditWebhookTruncateMaxBatchSize:{value:"10485760"},auditWebhookTruncateMaxEventSize:{value:"102400"},defaultNotReadyTolerationSeconds:{value:"300"},defaultUnreachableTolerationSeconds:{value:"300"},defaultWatchCacheSize:{value:"100"},deleteCollectionWorkers:{value:"1"},kubernetesServiceNodePort:{value:"0"},leaseReuseDurationSeconds:{value:"60"},maxMutatingRequestsInflight:{value:"200"},maxRequestsInflight:{value:"400"},minRequestTimeout:{value:"1800"},goawayChance:{value:"0"},http2MaxStreamsPerConnection:{value:"0"},v:{value:"2"},logJsonInfoBufferSize:{value:"0"},logTextInfoBufferSize:{value:"0"},maxConnectionBytesPerSec:{value:"0"},kubeletPort:{value:`${s.h.kubeletServer.portNumber}`},securePort:{value:`${s.h.kubeAPIServer.portNumber}`},kubeletReadOnlyPort:{value:`${s.h.kubeletReadOnlyPort.portNumber}`},serviceNodePortRange:{value:"30000-32767"},etcdServers:{value:`https://127.0.0.1:${s.h.etcdServer.portNumber}`},serviceAccountIssuer:{value:`https://kubernetes.default.svc.${o.M.kubernetesClusterDomain.value}`},serviceClusterIpRange:{value:`${o.M.kubernetesServiceCIDR.value}`},auditWebhookInitialBackoff:{value:"10s"},auditWebhookBatchMaxWait:{value:"30s"},serviceAccountMaxTokenExpiration:{value:"0s"},shutdownWatchTerminationGracePeriod:{value:"0s"},shutdownDelayDuration:{value:"0s"},requestTimeout:{value:"1m0s"},eventTtl:{value:"1h0m0s"},livezGracePeriod:{value:"0s"},logFlushFrequency:{value:"5s"},kubeletTimeout:{value:"5s"},etcdCompactionInterval:{value:"5m0s"},etcdCountMetricPollPeriod:{value:"1m0s"},etcdDbMetricPollInterval:{value:"30s"},etcdHealthcheckTimeout:{value:"2s"},etcdReadycheckTimeout:{value:"2s"},authenticationTokenWebhookCacheTtl:{value:"2m0s"},authorizationWebhookCacheAuthorizedTtl:{value:"5m0s"},authorizationWebhookCacheUnauthorizedTtl:{value:"30s"},auditWebhookBatchInitialBackoff:{value:"10s"},auditLogBatchMaxWait:{value:"0s"},bindAddress:{value:"0.0.0.0"},cloudProviderGceL7lbSrcCidrs:{value:"130.211.0.0/22,35.191.0.0/16"},cloudProviderGceLbSrcCidrs:{value:"130.211.0.0/22,209.85.152.0/22,209.85.204.0/22,35.191.0.0/16"},apiAudiences:{value:"konnectivity-server"},loggingFormat:{value:"text"},auditLogFormat:{value:"json"},auditLogMode:{value:"batch"},auditWebhookMode:{value:"batch"},auditLogVersion:{value:"audit.k8s.io/v1"},auditWebhookVersion:{value:"audit.k8s.io/v1"},authenticationTokenWebhookVersion:{value:"v1beta1"},authorizationMode:{value:"Node,RBAC"},authorizationWebhookVersion:{value:"v1beta1"},cloudProvider:{value:"external"},enableAdmissionPlugins:{value:"NamespaceLifecycle,LimitRanger,ServiceAccount,DefaultStorageClass,DefaultTolerationSeconds,MutatingAdmissionWebhook,ValidatingAdmissionWebhook,ResourceQuota,NodeRestriction,PodSecurity"},endpointReconcilerType:{value:"lease"},storageMediaType:{value:"application/vnd.kubernetes.protobuf"},etcdPrefix:{value:"/registry"},featureGates:{value:"RotateKubeletServerCertificate=true"},kubeletPreferredAddressTypes:{value:"InternalIP,ExternalIP,Hostname"},oidcSigningAlgs:{value:"RS256"},oidcUsernameClaim:{value:"sub"},requestheaderAllowedNames:{value:"front-proxy-client"},requestheaderExtraHeadersPrefix:{value:"X-Remote-Extra-"},requestheaderGroupHeaders:{value:"X-Remote-Group"},requestheaderUsernameHeaders:{value:"X-Remote-User"},runtimeConfig:{value:"api/all=true"},storageBackend:{value:"etcd3"},auditPolicyFile:{value:`${o.M.kubernetesAPIAuditPolicyPath.value}`},auditLogPath:{value:`${o.M.kubernetesAPIAuditLogPath.value}`},advertiseAddress:{value:""},admissionControl:{value:""},admissionControlConfigFile:{value:""},allowMetricLabels:{value:""},allowMetricLabelsManifest:{value:""},auditWebhookConfigFile:{value:""},authenticationConfig:{value:""},authenticationTokenWebhookConfigFile:{value:""},authorizationConfig:{value:""},authorizationPolicyFile:{value:""},authorizationWebhookConfigFile:{value:""},cloudConfig:{value:""},corsAllowedOrigins:{value:""},debugSocketPath:{value:""},disableAdmissionPlugins:{value:""},disabledMetrics:{value:""},egressSelectorConfigFile:{value:""},encryptionProviderConfig:{value:""},etcdServersOverrides:{value:""},externalHostname:{value:""},kubeletCertificateAuthority:{value:""},oidcCaFile:{value:""},oidcClientId:{value:""},oidcGroupsClaim:{value:""},oidcGroupsPrefix:{value:""},oidcIssuerUrl:{value:""},oidcRequiredClaim:{value:""},oidcUsernamePrefix:{value:""},peerAdvertiseIp:{value:""},peerAdvertisePort:{value:""},peerCaFile:{value:""},serviceAccountJwksUri:{value:""},showHiddenMetricsForVersion:{value:""},strictTransportSecurityDirectives:{value:""},tlsCipherSuites:{value:""},tlsMinVersion:{value:""},tlsSniCertKey:{value:""},tokenAuthFile:{value:""},tracingConfigFile:{value:""},vmodule:{value:""},watchCacheSizes:{value:""}};n.d(t,["L",0,a])},12480(e,t,n){n.d(t,{I:()=>l,b:()=>c});var r=n(79902),s=n(68741),o=n(99699),a=n(44349),i=n(285);function c(e,t,n={}){const c=(0,o.kr)(e,n),l=n.baseDomain??a.M.kubernetesBaseDomain.value;return(0,r.As)({apiVersion:"kubeadm.k8s.io/v1beta4",kind:"ClusterConfiguration",clusterName:e,certificatesDir:`${a.M.kubernetesBaseFolderPath.value}/pki`,controlPlaneEndpoint:`${t}:${i.h.kubeAPIServer.portNumber}`,imageRepository:a.M.baseDockerRegistry.value,networking:{serviceSubnet:a.M.kubernetesServiceCIDR.value,podSubnet:n.podSubnet??o.DM,dnsDomain:a.M.kubernetesClusterDomain.value},kubernetesVersion:s.M.kubernetes.value,dns:{disabled:!0},proxy:{disabled:!0},etcd:{local:{...o.w7,extraArgs:(0,o.l6)(c.etcd)}},apiServer:{certSANs:["127.0.0.1",t,`api-int.${e}.${l}`,`api.${e}.internal`,`api-int.${e}.internal`],extraArgs:(0,o.l6)(c["kube-apiserver"]),extraVolumes:o.sn["kube-apiserver"]},controllerManager:{extraArgs:(0,o.l6)(c["kube-controller-manager"]),extraVolumes:o.sn["kube-controller-manager"]},scheduler:{extraArgs:(0,o.l6)(c["kube-scheduler"]),extraVolumes:o.sn["kube-scheduler"]}},{lineWidth:0}).trimEnd()}const l={data:{value:c("${CLUSTER_NAME}","${INTERNAL_API}",{baseDomain:"${BASE_DOMAIN}"})}}},26225(e,t,n){n.d(t,{$s:()=>d,Is:()=>c,Y4:()=>l,a9:()=>u,hy:()=>h,uD:()=>p});var r=n(84146),s=n(65742),o=n(44349),a=n(285);const i=r.A`
  failCgroupV1: true
  enableDebugFlagsHandler: false
  enableProfilingHandler: false
  enableSystemLogHandler: false
  protectKernelDefaults: true
  seccompDefault: true
`,c=r.A`
  vm.overcommit_memory = 1
  vm.panic_on_oom = 0
  kernel.panic = 10
  kernel.panic_on_oops = 1
  kernel.keys.root_maxkeys = 1000000
  kernel.keys.root_maxbytes = 25000000
`,l={"cloud-provider":"external",config:`${o.M.kuberneteKubeletFolderPath.value}/config-custom.yaml`,"node-labels":`node-group.wrapper.com/name=${o.M.clusterName.value}-control-plane`},u={config:`${o.M.kuberneteKubeletFolderPath.value}/config-custom.yaml`};function d(e){const t=e?l:u;return Object.entries(t).map(([e,t])=>`--${e}=${t}`).join(" ")}function p(e){return r.A`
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
      - ${o.M.kubernetesDNSAddress.value}
    clusterDomain: ${o.M.kubernetesClusterDomain.value}
    containerLogMaxSize: "50Mi"
    containerRuntimeEndpoint: "unix://${o.M.criEndpoint.value}"
    cpuManagerReconcilePeriod: 0s
    fileCheckFrequency: 0s
    healthzBindAddress: 127.0.0.1
    healthzPort: ${a.h.kubeletHealthz.portNumber}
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
  `}const h={data:{value:p(!1)}}},51430(e,t,n){const r={data:{value:n(84146).A`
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
    `}};n.d(t,["k",0,r])},285(e,t,n){n.d(t,["h",0,{etcdServer:{portNumber:"2379"},etcdPeer:{portNumber:"2380"},etcdMetricServer:{portNumber:"2381"},kubeAPIServer:{portNumber:"6443"},kubeControllerManager:{portNumber:"10257"},kubeScheduler:{portNumber:"10259"},kubeletHealthz:{portNumber:"10248"},kubeletServer:{portNumber:"10250"},kubeletReadOnlyPort:{portNumber:"10255"}}])}}]);