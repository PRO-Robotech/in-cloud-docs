"use strict";(Array.isArray(globalThis.webpackChunkdocumentation)?globalThis.webpackChunkdocumentation:globalThis.webpackChunkdocumentation=[]).push([[3995,7344],{52762(e,t,n){n.r(t),n.d(t,{assets:()=>m,contentTitle:()=>h,default:()=>p,frontMatter:()=>N,metadata:()=>l,toc:()=>E});const l=JSON.parse('{"id":"tech-docs/etcd/components/etcd/downloadBIN","title":"downloadBIN","description":"Creating working directories","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/components/etcd/downloadBIN.mdx","sourceDirName":"tech-docs/etcd/components/etcd","slug":"/tech-docs/etcd/components/etcd/downloadBIN","permalink":"/en/tech-docs/etcd/components/etcd/downloadBIN","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var c=n(74848),s=n(28453),a=n(84146),i=n(57390),o=n(9792),r=n(59804),d=n(58700),O=n(68741);const u={value:a.A`
      #!/bin/bash
      set -Eeuo pipefail

      ${d.P}

      COMPONENT_VERSION="$\{COMPONENT_VERSION:-${O.M.etcdctl.value}}"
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
    `},N={},h=void 0,m={},E=[];function A(e){return(0,c.jsxs)(r.A,{groupId:"install-type",children:[(0,c.jsxs)(o.A,{value:"Bash",children:[(0,c.jsx)("h4",{children:"Creating working directories"}),(0,c.jsx)(i.A,{language:"bash",children:a.A`
      mkdir -p /etc/default/etcd
    `}),(0,c.jsx)("h4",{children:"Environment variables"}),(0,c.jsx)(i.A,{language:"bash",children:a.A`
      cat <<EOF > /etc/default/etcd/download.env
      COMPONENT_VERSION="${O.M.etcdctl.value}"
      REPOSITORY="${d.m.etcdctl.baseUrl}"
      EOF
    `}),(0,c.jsx)("h4",{children:"Download instructions"}),(0,c.jsx)(i.A,{language:"bash",children:a.A`
      cat <<"EOF" > /etc/default/etcd/download-script.sh
      ${u.value}
      EOF
    `}),(0,c.jsx)("h4",{children:"Setting permissions"}),(0,c.jsx)(i.A,{language:"yaml",children:a.A`
      chmod +x /etc/default/etcd/download-script.sh
    `}),(0,c.jsx)("h4",{children:"Download service"}),(0,c.jsx)(i.A,{language:"bash",children:a.A`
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
    `}),(0,c.jsx)("h4",{children:"Download"}),(0,c.jsx)(i.A,{language:"bash",children:a.A`
      systemctl enable etcd-install.service
      systemctl start etcd-install.service
    `})]}),(0,c.jsxs)(o.A,{value:"Cloud-init",children:[(0,c.jsx)("h4",{children:"Environment variables"}),(0,c.jsx)(i.A,{language:"yaml",children:a.A`
      #write_files:
      - path: /etc/default/etcd/download.env
        owner: root:root
        permissions: '0644'
        content: |
          COMPONENT_VERSION="${O.M.etcdctl.value}"
          REPOSITORY="${d.m.etcdctl.baseUrl}"
    `}),(0,c.jsx)("h4",{children:"Download instructions"}),(0,c.jsx)(i.A,{language:"yaml",children:a.A`
      - path: /etc/default/etcd/download-script.sh
        owner: root:root
        permissions: '0755'
        content: |
          ${u.value}
    `}),(0,c.jsx)("h4",{children:"Download service"}),(0,c.jsx)(i.A,{language:"yaml",children:a.A`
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
    `}),(0,c.jsx)("h4",{children:"Download"}),(0,c.jsx)(i.A,{language:"bash",children:a.A`
      - systemctl enable etcd-install.service
      - systemctl start etcd-install.service
    `})]})]})}function p(e={}){const{wrapper:t}={...(0,s.R)(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(A,{...e})}):A()}},6284(e,t,n){n.r(t),n.d(t,{assets:()=>r,contentTitle:()=>o,default:()=>u,frontMatter:()=>i,metadata:()=>l,toc:()=>d});const l=JSON.parse('{"id":"tech-docs/etcd/components/etcd/lifecycleDownloadComponent","title":"lifecycleDownloadComponent","description":"Component installation steps","source":"@site/i18n/en/docusaurus-plugin-content-docs/current/tech-docs/etcd/components/etcd/lifecycleDownloadComponent.mdx","sourceDirName":"tech-docs/etcd/components/etcd","slug":"/tech-docs/etcd/components/etcd/lifecycleDownloadComponent","permalink":"/en/tech-docs/etcd/components/etcd/lifecycleDownloadComponent","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{}}');var c=n(74848),s=n(28453),a=n(52762);const i={},o=void 0,r={},d=[...a.toc];function O(e){const t={li:"li",ul:"ul",...(0,s.R)(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("h3",{children:"Component installation steps"}),"\n",(0,c.jsxs)(t.ul,{children:["\n",(0,c.jsx)(t.li,{children:"Creating working directories."}),"\n",(0,c.jsx)(t.li,{children:"Environment variables."}),"\n",(0,c.jsx)(t.li,{children:"Download instructions."}),"\n",(0,c.jsx)(t.li,{children:"Setting permissions."}),"\n",(0,c.jsx)(t.li,{children:"Download service."}),"\n",(0,c.jsx)(t.li,{children:"Starting the download service."}),"\n"]}),"\n",(0,c.jsx)(a.default,{})]})}function u(e={}){const{wrapper:t}={...(0,s.R)(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(O,{...e})}):O(e)}},68741(e,t,n){n.d(t,["M",0,{kubernetes:{value:"v1.36.7"},etcd:{value:"3.6.8-0"},etcdctl:{value:"v3.6.8"},runc:{value:"v1.6.0"},containerd:{value:"2.3.8"},crictl:{value:"v1.36.0"},ciliumChart:{value:"1.20.5"},coreDnsChart:{value:"1.50.8"},coreDns:{value:"1.15.0"}}])},58700(e,t,n){const l=n(84146).A`
  MACHINE_ARCH="$(uname -m)"
  case "$MACHINE_ARCH" in
    x86_64|amd64) DOWNLOAD_ARCH=amd64 ;;
    aarch64|arm64) DOWNLOAD_ARCH=arm64 ;;
    *)
      echo "Unsupported CPU architecture: $MACHINE_ARCH" >&2
      exit 1
      ;;
  esac
`;n.d(t,["P",0,l,"m",0,{kubelet:{path:"/usr/local/bin/kubelet",templateUrlBin:"${COMPONENT_VERSION}/bin/linux/${DOWNLOAD_ARCH}/kubelet",templateUrlBinCheckSum:"${COMPONENT_VERSION}/bin/linux/${DOWNLOAD_ARCH}/kubelet.sha256",baseUrl:"https://dl.k8s.io"},kubectl:{path:"/usr/local/bin/kubectl",templateUrlBin:"${COMPONENT_VERSION}/bin/linux/${DOWNLOAD_ARCH}/kubectl",templateUrlBinCheckSum:"${COMPONENT_VERSION}/bin/linux/${DOWNLOAD_ARCH}/kubectl.sha256",baseUrl:"https://dl.k8s.io"},kubeadm:{path:"/usr/local/bin/kubeadm",templateUrlBin:"${COMPONENT_VERSION}/bin/linux/${DOWNLOAD_ARCH}/kubeadm",templateUrlBinCheckSum:"${COMPONENT_VERSION}/bin/linux/${DOWNLOAD_ARCH}/kubeadm.sha256",baseUrl:"https://dl.k8s.io"},runc:{path:"/usr/local/bin/runc",templateUrlBin:"${COMPONENT_VERSION}/runc.${DOWNLOAD_ARCH}",templateUrlBinCheckSum:"${COMPONENT_VERSION}/runc.sha256sum",baseUrl:"https://github.com/opencontainers/runc/releases/download"},containerd:{path:"/usr/local/bin/",templateUrlBin:"v${COMPONENT_VERSION}/containerd-${COMPONENT_VERSION}-linux-${DOWNLOAD_ARCH}.tar.gz",templateUrlBinCheckSum:"v${COMPONENT_VERSION}/containerd-${COMPONENT_VERSION}-linux-${DOWNLOAD_ARCH}.tar.gz.sha256sum",baseUrl:"https://github.com/containerd/containerd/releases/download"},crictl:{path:"/usr/local/bin/crictl",templateUrlBin:"${COMPONENT_VERSION}/crictl-${COMPONENT_VERSION}-linux-${DOWNLOAD_ARCH}.tar.gz",templateUrlBinCheckSum:"${COMPONENT_VERSION}/crictl-${COMPONENT_VERSION}-linux-${DOWNLOAD_ARCH}.tar.gz.sha256",baseUrl:"https://github.com/kubernetes-sigs/cri-tools/releases/download"},etcdctl:{path:"/usr/local/bin/",templateUrlBin:"${COMPONENT_VERSION}/etcd-${COMPONENT_VERSION}-linux-${DOWNLOAD_ARCH}.tar.gz",templateUrlBinCheckSum:"${COMPONENT_VERSION}/SHA256SUMS",baseUrl:"https://github.com/etcd-io/etcd/releases/download"}}])}}]);