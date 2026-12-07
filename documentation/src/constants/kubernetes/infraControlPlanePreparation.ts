import dedent from 'ts-dedent'
import { CUSTOM_VALUE } from './customValue'
import { YANDEX_KUBERNETES_AUDIT_POLICY } from './kubernetesAudit'

export const INFRA_OIDC_ISSUER = 'https://127.0.0.1:5554'

export const INFRA_CONTROL_PLANE_PREPARATION = dedent`
  (
    set -euo pipefail
    umask 077

    kube_dir=/etc/kubernetes
    pki=$kube_dir/pki
    oidc_dir=$kube_dir/oidc
    oidc_issuer=${INFRA_OIDC_ISSUER}
    cluster_name=\${CLUSTER_NAME:-${CUSTOM_VALUE.clusterName.value}}
    if [[ ! -s $pki/ca.crt || ! -s $pki/ca.key ]]; then
      echo 'Create or download the Kubernetes CA before preparing this control-plane node.' >&2
      exit 1
    fi

    exec 9>/run/lock/kthw-infra-preparation.lock
    flock 9
    tmp=$(mktemp -d)
    trap 'rm -rf -- "$tmp"' EXIT
    install -d -m 0755 "$kube_dir/admission"
    install -d -o root -g 65534 -m 0750 "$oidc_dir"

    cat > "$tmp/admission-config.yaml" <<'EOF'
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
    install -m 0644 "$tmp/admission-config.yaml" "$kube_dir/admission/admission-config.yaml"

    cat > "$tmp/audit-policy.yaml" <<'EOF'
  ${YANDEX_KUBERNETES_AUDIT_POLICY.data.value}
  EOF
    install -m 0644 "$tmp/audit-policy.yaml" "$kube_dir/audit-policy.yaml"

    issue_certificate() {
      local name=$1 subject=$2 ca=$3 purpose=$4 extensions=$5
      shift 5
      if [[ -s $name.crt && -s $name.key ]] &&
        openssl verify -purpose "$purpose" -CAfile "$ca.crt" "$@" "$name.crt" >/dev/null 2>&1 &&
        [[ $(openssl x509 -in "$name.crt" -noout -subject -nameopt RFC2253) == "subject=CN=$subject" ]] &&
        [[ $(openssl x509 -in "$name.crt" -noout -pubkey) == "$(openssl pkey -in "$name.key" -pubout)" ]]; then
        return
      fi
      printf '%s\\n' "$extensions" > "$tmp/extensions.cnf"
      openssl genrsa -out "$tmp/leaf.key" 2048
      openssl req -new -key "$tmp/leaf.key" -subj "/CN=$subject" -out "$tmp/leaf.csr"
      openssl x509 -req -in "$tmp/leaf.csr" -CA "$ca.crt" -CAkey "$ca.key" \\
        -set_serial "0x$(openssl rand -hex 16)" -days 365 -sha256 \\
        -extfile "$tmp/extensions.cnf" -out "$tmp/leaf.crt"
      install -m 0600 "$tmp/leaf.key" "$name.key"
      install -m 0644 "$tmp/leaf.crt" "$name.crt"
    }

    server_extensions() {
      printf '%s\\n' 'keyUsage = critical, keyEncipherment, dataEncipherment' \\
        'extendedKeyUsage = serverAuth' "subjectAltName = $1"
    }

    component_sans() {
      local name=$cluster_name-$1
      printf '%s' "DNS:$name,DNS:$name.kube-system,DNS:$name.kube-system.svc,IP:127.0.0.1"
    }

    issue_certificate "$pki/controller-manager-server" system:kube-controller-manager-server "$pki/ca" sslserver \\
      "$(server_extensions "$(component_sans controller-manager)")" -verify_hostname "$cluster_name-controller-manager" -verify_ip 127.0.0.1
    issue_certificate "$pki/scheduler-server" system:kube-scheduler-server "$pki/ca" sslserver \\
      "$(server_extensions "$(component_sans scheduler),DNS:$cluster_name-scheduler.kube-system.svc.cluster.local")" \\
      -verify_hostname "$cluster_name-scheduler" -verify_ip 127.0.0.1
    issue_certificate "$pki/rbac-proxy-server" system:kube-rbac-proxy "$pki/ca" sslserver \\
      "$(server_extensions "$(component_sans rbac-proxy)")" -verify_hostname "$cluster_name-rbac-proxy" -verify_ip 127.0.0.1
    issue_certificate "$pki/rbac-proxy-client" system:kube-rbac-proxy "$pki/ca" sslclient \\
      "$(printf '%s\\n' 'keyUsage = critical, digitalSignature, keyEncipherment' 'extendedKeyUsage = clientAuth')"

    cat > "$tmp/rbac-proxy.conf" <<'EOF'
  apiVersion: v1
  kind: Config
  preferences: {}
  clusters:
    - name: my-cluster
      cluster:
        server: https://127.0.0.1:6443
        certificate-authority: /etc/kubernetes/pki/ca.crt
  users:
    - name: my-user
      user:
        client-certificate: /etc/kubernetes/pki/rbac-proxy-client.crt
        client-key: /etc/kubernetes/pki/rbac-proxy-client.key
  contexts:
    - name: my-context
      context:
        cluster: my-cluster
        user: my-user
  current-context: my-context
  EOF
    install -m 0644 "$tmp/rbac-proxy.conf" "$kube_dir/rbac-proxy.conf"

    cat > "$tmp/infra-metrics-rbac.yaml" <<'EOF'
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
  EOF
    install -m 0644 "$tmp/infra-metrics-rbac.yaml" "$kube_dir/infra-metrics-rbac.yaml"

    if [[ ! -s $pki/ca-oidc.crt || ! -s $pki/ca-oidc.key ]]; then
      openssl req -x509 -newkey rsa:2048 -nodes -days 3650 -sha256 \\
        -subj '/CN=Kubernetes lab OIDC CA' \\
        -addext 'basicConstraints=critical,CA:true,pathlen:0' \\
        -addext 'keyUsage=critical,keyCertSign,cRLSign' \\
        -keyout "$tmp/oidc-ca.key" -out "$tmp/oidc-ca.crt" 2>/dev/null
      install -m 0600 "$tmp/oidc-ca.key" "$pki/ca-oidc.key"
      install -m 0644 "$tmp/oidc-ca.crt" "$pki/ca-oidc.crt"
    fi
    issue_certificate "$oidc_dir/tls" 'Kubernetes lab OIDC' "$pki/ca-oidc" sslserver \\
      "$(printf '%s\\n' 'keyUsage = critical, digitalSignature, keyEncipherment' \\
        'extendedKeyUsage = serverAuth' 'subjectAltName = IP:127.0.0.1')" -verify_ip 127.0.0.1
    chown root:65534 "$oidc_dir/tls.key"
    chmod 0640 "$oidc_dir/tls.key"

    # Publish a public key for discovery. The temporary signing key is not installed.
    if [[ ! -s $oidc_dir/jwks.json ]]; then
      openssl genrsa -out "$tmp/oidc-signing.key" 2048
      modulus=$(openssl rsa -in "$tmp/oidc-signing.key" -noout -modulus)
      python3 - "$modulus" > "$tmp/jwks.json" <<'PY'
  import base64
  import json
  import sys

  modulus = bytes.fromhex(sys.argv[1].split("=", 1)[1])
  key = base64.urlsafe_b64encode(modulus).decode().rstrip("=")
  print(json.dumps({"keys": [{"kty": "RSA", "use": "sig", "alg": "RS256",
                             "kid": "kthw-lab", "n": key, "e": "AQAB"}]}))
  PY
      install -m 0644 "$tmp/jwks.json" "$oidc_dir/jwks.json"
    fi

    cat > "$tmp/server.py" <<'PY'
  import json
  import ssl
  from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
  from pathlib import Path

  issuer = "${INFRA_OIDC_ISSUER}"
  files = Path("/etc/kubernetes/oidc")
  discovery = json.dumps({
      "issuer": issuer,
      "jwks_uri": issuer + "/jwks",
      "id_token_signing_alg_values_supported": ["RS256"],
  }).encode()
  responses = {
      "/.well-known/openid-configuration": discovery,
      "/jwks": (files / "jwks.json").read_bytes(),
  }

  class DiscoveryHandler(BaseHTTPRequestHandler):
      def do_GET(self):
          body = responses.get(self.path)
          if body is None:
              self.send_error(404)
              return
          self.send_response(200)
          self.send_header("Content-Type", "application/json")
          self.send_header("Content-Length", str(len(body)))
          self.end_headers()
          self.wfile.write(body)

  with ThreadingHTTPServer(("127.0.0.1", 5554), DiscoveryHandler) as server:
      tls = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
      tls.minimum_version = ssl.TLSVersion.TLSv1_2
      tls.load_cert_chain(files / "tls.crt", files / "tls.key")
      server.socket = tls.wrap_socket(server.socket, server_side=True)
      server.serve_forever()
  PY
    install -m 0644 "$tmp/server.py" "$oidc_dir/server.py"

    cat > "$tmp/kthw-oidc-discovery.service" <<'EOF'
  [Unit]
  Description=Kubernetes lab OIDC discovery
  Before=kubelet.service

  [Service]
  ExecStart=/usr/bin/python3 /etc/kubernetes/oidc/server.py
  User=65534
  Group=65534
  NoNewPrivileges=yes
  ProtectSystem=strict
  Restart=on-failure

  [Install]
  WantedBy=multi-user.target
  EOF
    install -m 0644 "$tmp/kthw-oidc-discovery.service" /etc/systemd/system/kthw-oidc-discovery.service

    cat > "$tmp/cp-rootless.sh" <<'EOF'
  #!/bin/sh
  set -eu
  pki=/etc/kubernetes/pki

  own() {
    owner=$1 mode=$2
    shift 2
    for file in "$@"; do
      if [ -f "$file" ]; then
        chown "$owner" "$file"
        chmod "$mode" "$file"
      fi
    done
  }

  for directory in /etc/kubernetes "$pki" "$pki/etcd" /etc/kubernetes/admission; do
    if [ -d "$directory" ]; then chmod 0755 "$directory"; fi
  done
  own 0:0 0644 "$pki"/*.crt "$pki"/etcd/*.crt "$pki/sa.pub"

  install -d -m 0700 -o 65010 -g 65010 /var/lib/etcd
  chown -R 65010:65010 /var/lib/etcd
  own 65010:65010 0600 "$pki/etcd/server.key" "$pki/etcd/peer.key"

  install -d -m 0750 -o 65011 -g 65011 /var/log/kubernetes/audit
  chown -R 65011:65011 /var/log/kubernetes/audit
  own 65011:65011 0600 "$pki/apiserver.key" "$pki/apiserver-etcd-client.key" \\
    "$pki/apiserver-kubelet-client.key" "$pki/front-proxy-client.key"
  own 0:65020 0640 "$pki/sa.key"

  own 65012:65012 0600 "$pki/ca.key" "$pki/controller-manager-server.key" \\
    /etc/kubernetes/controller-manager.conf
  own 65013:65013 0600 "$pki/scheduler-server.key" /etc/kubernetes/scheduler.conf
  own 0:65532 0640 "$pki/rbac-proxy-server.key" "$pki/rbac-proxy-client.key"
  EOF
    install -m 0700 "$tmp/cp-rootless.sh" "$kube_dir/cp-rootless.sh"

    cat > "$tmp/20-cp-rootless.conf" <<'EOF'
  [Service]
  ExecStartPre=-/bin/sh /etc/kubernetes/cp-rootless.sh
  EOF
    install -d -m 0755 /etc/systemd/system/kubelet.service.d
    install -m 0644 "$tmp/20-cp-rootless.conf" /etc/systemd/system/kubelet.service.d/20-cp-rootless.conf
    "$kube_dir/cp-rootless.sh"

    systemctl daemon-reload
    systemctl enable kthw-oidc-discovery.service
    systemctl restart kthw-oidc-discovery.service
    curl --noproxy '*' --cacert "$pki/ca-oidc.crt" --fail --silent --show-error \\
      --retry 8 --retry-connrefused --retry-delay 1 --max-time 3 \\
      "$oidc_issuer/.well-known/openid-configuration" -o "$tmp/discovery.json"
    curl --noproxy '*' --cacert "$pki/ca-oidc.crt" --fail --silent --show-error \\
      --max-time 3 "$oidc_issuer/jwks" -o "$tmp/jwks-response.json"
    python3 - "$tmp" "$oidc_issuer" <<'PY'
  import json
  from pathlib import Path
  import sys

  responses = Path(sys.argv[1])
  issuer = sys.argv[2]
  discovery = json.loads((responses / "discovery.json").read_text())
  if discovery.get("issuer") != issuer or discovery.get("jwks_uri") != issuer + "/jwks":
      raise SystemExit("The local OIDC discovery document returned an unexpected issuer or JWKS URI.")
  if not json.loads((responses / "jwks-response.json").read_text()).get("keys"):
      raise SystemExit("The local OIDC endpoint returned an empty JWKS.")
  PY
  )
`
