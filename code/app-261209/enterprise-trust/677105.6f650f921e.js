export const __rspack_esm_ids = [677105]
export const __webpack_modules__ = {
  tD5i(e, t, i) {
    i.d(t, { OutboundIdentityConnectionDialog: () => N })
    var n = i("alUj"),
      s = i("niyd"),
      a = i("JAD6"),
      r = i("yfaY")
    let l = (0, i("xvF4").a)({
      name: "microsoft-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 2.708252, y: 2.708252, width: 14.583496, height: 14.583496 },
        visualBounds: { x: 2.708252, y: 2.708252, width: 14.583496, height: 14.583496 },
      },
      paint: {
        kind: "multicolor",
        layers: [
          {
            role: "fixed",
            color: "#F35325",
            bounds: { x: 2.708252, y: 2.708252, width: 6.666748, height: 6.666748 },
            wideGamut: "color(display-p3 0.9529 0.3255 0.1451)",
          },
          {
            role: "fixed",
            color: "#81BC06",
            bounds: { x: 10.625, y: 2.708252, width: 6.666748, height: 6.666748 },
            wideGamut: "color(display-p3 0.5059 0.7373 0.0235)",
          },
          {
            role: "fixed",
            color: "#05A6F0",
            bounds: { x: 2.708252, y: 10.625, width: 6.666748, height: 6.666748 },
            wideGamut: "color(display-p3 0.0196 0.6510 0.9412)",
          },
          {
            role: "fixed",
            color: "#FFBA08",
            bounds: { x: 10.625, y: 10.625, width: 6.666748, height: 6.666748 },
            wideGamut: "color(display-p3 1.0000 0.7294 0.0314)",
          },
        ],
      },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.708252, y: 2.708252, width: 14.583496, height: 14.583496 },
        center: { x: 10, y: 10 },
        insets: { top: 2.708252, right: 2.708252, bottom: 2.708252, left: 2.708252 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 10, y: 10 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M2.70313 2.70313h6.67187v6.67187h-6.67187v-6.67187z" fill="#F35325"/> <path d="M10.625 2.70313h6.67188v6.67187h-6.67188v-6.67187z" fill="#81BC06"/> <path d="M2.70313 10.625h6.67187v6.67188h-6.67187v-6.67188z" fill="#05A6F0"/> <path d="M10.625 10.625h6.67188v6.67188h-6.67188v-6.67188z" fill="#FFBA08"/>',
      ],
    })
    var o = i("mtDM"),
      c = i("AApV"),
      d = i("VsZQ"),
      u = i("Uokk"),
      m = i("ygO2"),
      p = i("fUne"),
      h = i("mUDD"),
      x = i("HOLv"),
      v = i("EShr"),
      g = i("zLIa"),
      f = i("F0xz"),
      j = i("AWNZ"),
      _ = i("ZEx5"),
      b = i("R3Dy"),
      y = i("uuN8"),
      S = i("sMz9")
    function A(e) {
      let t,
        i,
        a,
        r,
        l,
        o,
        c,
        d,
        m,
        p,
        h,
        x,
        v,
        g,
        f = (0, s.c)(35),
        { connection: j } = e
      return (
        f[0] !== j.provider_kind
          ? ((t =
              "azure" === j.provider_kind
                ? (0, n.jsx)(u.A, {
                    id: "restricted.environmentSetup.oic.azureTrustHelp",
                    defaultMessage:
                      "Add a federated credential to your Entra app registration with this issuer, audience, and subject",
                  })
                : null),
            (f[0] = j.provider_kind),
            (f[1] = t))
          : (t = f[1]),
        f[2] !== j.provider_kind
          ? ((i =
              "aws" === j.provider_kind
                ? (0, n.jsx)(u.A, {
                    id: "restricted.environmentSetup.oic.awsTrustHelp",
                    defaultMessage:
                      "Add this OIDC provider in IAM, then restrict the role\u2019s trust policy to this audience and subject",
                  })
                : null),
            (f[2] = j.provider_kind),
            (f[3] = i))
          : (i = f[3]),
        f[4] !== j.provider_kind
          ? ((a =
              "gcp" === j.provider_kind
                ? (0, n.jsx)(u.A, {
                    id: "restricted.environmentSetup.oic.gcpTrustHelp",
                    defaultMessage:
                      "Set these values on your workload identity provider and grant the matching identity access to the service account",
                  })
                : null),
            (f[4] = j.provider_kind),
            (f[5] = a))
          : (a = f[5]),
        f[6] !== t || f[7] !== i || f[8] !== a
          ? ((r = (0, n.jsxs)("p", { className: "text-sm text-secondary select-none", children: [t, i, a] })),
            (f[6] = t),
            (f[7] = i),
            (f[8] = a),
            (f[9] = r))
          : (r = f[9]),
        f[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, n.jsx)(u.A, {
              id: "restricted.environmentSetup.oic.connectionId",
              defaultMessage: "Connection ID",
            })),
            (f[10] = l))
          : (l = f[10]),
        f[11] !== j.connection_id
          ? ((o = (0, n.jsx)(M, { label: l, value: j.connection_id })), (f[11] = j.connection_id), (f[12] = o))
          : (o = f[12]),
        f[13] !== j.issuer
          ? ((c =
              null == j.issuer
                ? null
                : (0, n.jsx)(M, {
                    label: (0, n.jsx)(u.A, { id: "restricted.environmentSetup.oic.issuer", defaultMessage: "Issuer" }),
                    value: j.issuer,
                  })),
            (f[13] = j.issuer),
            (f[14] = c))
          : (c = f[14]),
        f[15] !== j.audience
          ? ((d =
              null == j.audience
                ? null
                : (0, n.jsx)(M, {
                    label: (0, n.jsx)(u.A, {
                      id: "restricted.environmentSetup.oic.audience",
                      defaultMessage: "Audience",
                    }),
                    value: j.audience,
                  })),
            (f[15] = j.audience),
            (f[16] = d))
          : (d = f[16]),
        f[17] !== j.subject
          ? ((m =
              null == j.subject
                ? null
                : (0, n.jsx)(M, {
                    label: (0, n.jsx)(u.A, {
                      id: "restricted.environmentSetup.oic.subject",
                      defaultMessage: "Subject",
                    }),
                    value: j.subject,
                  })),
            (f[17] = j.subject),
            (f[18] = m))
          : (m = f[18]),
        f[19] !== o || f[20] !== c || f[21] !== d || f[22] !== m
          ? ((p = (0, n.jsxs)(_.t, { children: [o, c, d, m] })),
            (f[19] = o),
            (f[20] = c),
            (f[21] = d),
            (f[22] = m),
            (f[23] = p))
          : (p = f[23]),
        f[24] !== j.audience || f[25] !== j.issuer
          ? ((h =
              null == j.issuer || null == j.audience
                ? (0, n.jsx)("p", {
                    role: "status",
                    className: "text-sm text-secondary select-none",
                    children: (0, n.jsx)(u.A, {
                      id: "restricted.environmentSetup.oic.trustUnavailable",
                      defaultMessage:
                        "The connection is saved, but its issuer or audience is not available yet. Reopen it later to load the federation details",
                    }),
                  })
                : null),
            (f[24] = j.audience),
            (f[25] = j.issuer),
            (f[26] = h))
          : (h = f[26]),
        f[27] !== j.subject
          ? ((x =
              null == j.subject
                ? (0, n.jsx)("p", {
                    className: "text-sm text-secondary select-none",
                    children: (0, n.jsx)(u.A, {
                      id: "restricted.environmentSetup.oic.runtimeSubject",
                      defaultMessage:
                        "This subject depends on the user or environment at runtime. Configure your provider for the resolved subject; this template has no fixed subject to copy",
                    }),
                  })
                : null),
            (f[27] = j.subject),
            (f[28] = x))
          : (x = f[28]),
        f[29] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, n.jsx)("p", {
              className: "text-xs text-secondary select-none",
              children: (0, n.jsx)(u.A, {
                id: "restricted.environmentSetup.oic.savedAttachmentHelp",
                defaultMessage: "Environment access starts after its attachment is saved and approved",
              }),
            })),
            (f[29] = v))
          : (v = f[29]),
        f[30] !== p || f[31] !== h || f[32] !== x || f[33] !== r
          ? ((g = (0, n.jsxs)("div", { className: "flex min-w-0 flex-col gap-3", children: [r, p, h, x, v] })),
            (f[30] = p),
            (f[31] = h),
            (f[32] = x),
            (f[33] = r),
            (f[34] = g))
          : (g = f[34]),
        g
      )
    }
    function M(e) {
      let t,
        i,
        a,
        r,
        l,
        o,
        u,
        m = (0, s.c)(20),
        { label: p, value: h } = e,
        x = (0, c.useId)(),
        v = (0, d.A)()
      return (
        m[0] !== p || m[1] !== x
          ? ((t = (0, n.jsx)("span", { id: x, children: p })), (m[0] = p), (m[1] = x), (m[2] = t))
          : (t = m[2]),
        m[3] !== h
          ? ((i = (0, n.jsx)("code", {
              className: "min-w-0 flex-1 text-xs break-all whitespace-pre-wrap",
              children: h,
            })),
            (m[3] = h),
            (m[4] = i))
          : (i = m[4]),
        m[5] !== v || m[6] !== h
          ? ((a = v.formatMessage(
              { id: "restricted.environmentSetup.oic.copyValue", defaultMessage: "Copy {value}" },
              { value: h },
            )),
            (m[5] = v),
            (m[6] = h),
            (m[7] = a))
          : (a = m[7]),
        m[8] !== h ? ((r = (e) => (0, S.lW)(h, e)), (m[8] = h), (m[9] = r)) : (r = m[9]),
        m[10] !== a || m[11] !== r
          ? ((l = (0, n.jsx)(y.i, { variant: "codeBlock", iconOnly: !0, ariaLabel: a, onCopy: r })),
            (m[10] = a),
            (m[11] = r),
            (m[12] = l))
          : (l = m[12]),
        m[13] !== x || m[14] !== i || m[15] !== l
          ? ((o = (0, n.jsxs)("div", {
              className: "flex min-w-0 items-center gap-2",
              role: "group",
              "aria-labelledby": x,
              children: [i, l],
            })),
            (m[13] = x),
            (m[14] = i),
            (m[15] = l),
            (m[16] = o))
          : (o = m[16]),
        m[17] !== t || m[18] !== o
          ? ((u = (0, n.jsx)(j.$5, { label: t, children: o })), (m[17] = t), (m[18] = o), (m[19] = u))
          : (u = m[19]),
        u
      )
    }
    function w(e) {
      let t,
        i,
        a,
        r,
        l,
        o,
        c = (0, s.c)(42),
        { target: d, onChange: m, readOnly: p } = e
      if (c[0] !== m || c[1] !== p || c[2] !== d) {
        let e
        switch (d.provider_kind) {
          case "azure": {
            let i, s, a, r, l
            ;(c[6] === Symbol.for("react.memo_cache_sentinel")
              ? ((i = (0, n.jsx)(u.A, {
                  id: "restricted.environmentSetup.oic.azureHelp",
                  defaultMessage:
                    "Use IDs from your Entra app registration, not a client secret. Access comes from the app\u2019s service principal",
                })),
                (c[6] = i))
              : (i = c[6]),
              (t = i),
              c[7] === Symbol.for("react.memo_cache_sentinel")
                ? ((s = (0, n.jsx)(u.A, {
                    id: "restricted.environmentSetup.oic.tenantId",
                    defaultMessage: "Directory (tenant) ID",
                  })),
                  (c[7] = s))
                : (s = c[7]),
              c[8] !== m || c[9] !== d
                ? ((a = (e) => m({ ...d, tenant_id: e })), (c[8] = m), (c[9] = d), (c[10] = a))
                : (a = c[10]),
              c[11] === Symbol.for("react.memo_cache_sentinel")
                ? ((r = (0, n.jsx)(u.A, {
                    id: "restricted.environmentSetup.oic.clientId",
                    defaultMessage: "Application (client) ID",
                  })),
                  (c[11] = r))
                : (r = c[11]),
              c[12] !== m || c[13] !== d
                ? ((l = (e) => m({ ...d, client_id: e })), (c[12] = m), (c[13] = d), (c[14] = l))
                : (l = c[14]),
              (e = [
                { label: s, value: d.tenant_id, placeholder: "11111111-1111-4111-8111-111111111111", onChange: a },
                { label: r, value: d.client_id, placeholder: "22222222-2222-4222-8222-222222222222", onChange: l },
              ]))
            break
          }
          case "aws": {
            let i, s, a, r, l
            ;(c[15] === Symbol.for("react.memo_cache_sentinel")
              ? ((i = (0, n.jsx)(u.A, {
                  id: "restricted.environmentSetup.oic.awsHelp",
                  defaultMessage: "Use the role\u2019s ARN, not an access key. Its IAM policies determine access",
                })),
                (c[15] = i))
              : (i = c[15]),
              (t = i),
              c[16] === Symbol.for("react.memo_cache_sentinel")
                ? ((s = (0, n.jsx)(u.A, {
                    id: "restricted.environmentSetup.oic.awsRoleArn",
                    defaultMessage: "IAM role ARN",
                  })),
                  (c[16] = s))
                : (s = c[16]),
              c[17] !== m || c[18] !== d
                ? ((a = (e) => m({ ...d, role_arn: e })), (c[17] = m), (c[18] = d), (c[19] = a))
                : (a = c[19]),
              c[20] === Symbol.for("react.memo_cache_sentinel")
                ? ((r = (0, n.jsx)(u.A, {
                    id: "restricted.environmentSetup.oic.awsRegion",
                    defaultMessage: "AWS region",
                  })),
                  (c[20] = r))
                : (r = c[20]),
              c[21] !== m || c[22] !== d
                ? ((l = (e) => m({ ...d, region: e })), (c[21] = m), (c[22] = d), (c[23] = l))
                : (l = c[23]),
              (e = [
                {
                  label: s,
                  value: d.role_arn,
                  placeholder: "arn:aws:iam::123456789012:role/codex-readers",
                  onChange: a,
                },
                { label: r, value: d.region, placeholder: "us-east-1", onChange: l },
              ]))
            break
          }
          case "gcp": {
            let i, s, a, r, l
            ;(c[24] === Symbol.for("react.memo_cache_sentinel")
              ? ((i = (0, n.jsx)(u.A, {
                  id: "restricted.environmentSetup.oic.gcpHelp",
                  defaultMessage: "Use a workload identity pool provider and service account, not a JSON key",
                })),
                (c[24] = i))
              : (i = c[24]),
              (t = i),
              c[25] === Symbol.for("react.memo_cache_sentinel")
                ? ((s = (0, n.jsx)(u.A, {
                    id: "restricted.environmentSetup.oic.gcpProvider",
                    defaultMessage: "Workload identity provider",
                  })),
                  (c[25] = s))
                : (s = c[25]),
              c[26] !== m || c[27] !== d
                ? ((a = (e) => m({ ...d, workload_identity_provider: e })), (c[26] = m), (c[27] = d), (c[28] = a))
                : (a = c[28]),
              c[29] === Symbol.for("react.memo_cache_sentinel")
                ? ((r = (0, n.jsx)(u.A, {
                    id: "restricted.environmentSetup.oic.gcpServiceAccount",
                    defaultMessage: "Service account email",
                  })),
                  (c[29] = r))
                : (r = c[29]),
              c[30] !== m || c[31] !== d
                ? ((l = (e) => m({ ...d, service_account_email: e })), (c[30] = m), (c[31] = d), (c[32] = l))
                : (l = c[32]),
              (e = [
                {
                  label: s,
                  value: d.workload_identity_provider,
                  placeholder: "projects/123456789/locations/global/workloadIdentityPools/codex/providers/openai",
                  onChange: a,
                },
                {
                  label: r,
                  value: d.service_account_email,
                  placeholder: "codex-readers@my-project.iam.gserviceaccount.com",
                  onChange: l,
                },
              ]))
          }
        }
        ;((i = "flex min-w-0 flex-col gap-3"),
          (a = p ? (0, n.jsx)(_.t, { children: e.map(C) }) : e.map(k)),
          (c[0] = m),
          (c[1] = p),
          (c[2] = d),
          (c[3] = i),
          (c[4] = a),
          (c[5] = t))
      } else ((i = c[3]), (a = c[4]), (t = c[5]))
      return (
        c[33] !== t || c[34] !== p
          ? ((r = p
              ? (0, n.jsx)(u.A, {
                  id: "restricted.environmentSetup.oic.immutableTarget",
                  defaultMessage: "The provider and target are fixed for this connection",
                })
              : t),
            (c[33] = t),
            (c[34] = p),
            (c[35] = r))
          : (r = c[35]),
        c[36] !== r
          ? ((l = (0, n.jsx)("p", { className: "text-xs text-secondary select-none", children: r })),
            (c[36] = r),
            (c[37] = l))
          : (l = c[37]),
        c[38] !== i || c[39] !== a || c[40] !== l
          ? ((o = (0, n.jsxs)("div", { className: i, children: [a, l] })),
            (c[38] = i),
            (c[39] = a),
            (c[40] = l),
            (c[41] = o))
          : (o = c[41]),
        o
      )
    }
    function k(e) {
      return (0, n.jsx)(
        z,
        {
          label: e.label,
          children: (0, n.jsx)(g.pd, {
            autoComplete: "off",
            required: !0,
            value: e.value,
            placeholder: e.placeholder,
            onChange: (t) => e.onChange(t.target.value),
          }),
        },
        e.placeholder,
      )
    }
    function C(e) {
      return (0, n.jsx)(M, { label: e.label, value: e.value }, e.placeholder)
    }
    function z(e) {
      let t,
        i,
        a = (0, s.c)(5),
        { label: r, children: l } = e
      return (
        a[0] !== r
          ? ((t = (0, n.jsx)("span", { className: "select-none", children: r })), (a[0] = r), (a[1] = t))
          : (t = a[1]),
        a[2] !== l || a[3] !== t
          ? ((i = (0, n.jsxs)("label", {
              className: "flex min-w-0 flex-col gap-2 text-sm text-secondary",
              children: [t, l],
            })),
            (a[2] = l),
            (a[3] = t),
            (a[4] = i))
          : (i = a[4]),
        i
      )
    }
    function N(e) {
      let t,
        i,
        y,
        S,
        M,
        k,
        C,
        N,
        I,
        O,
        F,
        D,
        T,
        U,
        B,
        H,
        E,
        P,
        R,
        L = (0, s.c)(71),
        { isOpen: G, connection: W, onClose: J, onSubmit: q } = e,
        $ = (0, d.A)(),
        V = W?.display_name ?? "",
        Z = W?.subject_template ?? "oai:v1:oic:{connection_id}",
        Y = W?.include_actor_email ?? !1
      L[0] !== V || L[1] !== Z || L[2] !== Y
        ? ((t = { display_name: V, subject_template: Z, include_actor_email: Y }),
          (L[0] = V),
          (L[1] = Z),
          (L[2] = Y),
          (L[3] = t))
        : (t = L[3])
      let [K, Q] = (0, c.useState)(t)
      L[4] !== W
        ? ((i = W?.target ?? {
            provider_kind: "azure",
            tenant_id: W?.provider_kind === "azure" ? W.azure_tenant_id : "",
            client_id: W?.provider_kind === "azure" ? W.azure_client_id : "",
          }),
          (L[4] = W),
          (L[5] = i))
        : (i = L[5])
      let [X, ee] = (0, c.useState)(i)
      L[6] !== W?.additional_claims
        ? ((y = JSON.stringify(W?.additional_claims ?? {}, null, 2)), (L[6] = W?.additional_claims), (L[7] = y))
        : (y = L[7])
      let [et, ei] = (0, c.useState)(y),
        [en, es] = (0, c.useState)(!1),
        [ea, er] = (0, c.useState)(null),
        [el, eo] = (0, c.useState)(null)
      if (null != ea) {
        let e, t
        ;(L[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(u.A, {
              id: "restricted.environmentSetup.oic.savedTitle",
              defaultMessage: "Connection saved",
            })),
            (L[8] = e))
          : (e = L[8]),
          (S = e),
          L[9] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, n.jsx)(u.A, {
                id: "restricted.environmentSetup.oic.savedSubtitle",
                defaultMessage: "Finish setup in your cloud provider using these trust settings",
              })),
              (L[9] = t))
            : (t = L[9]),
          (M = t))
      } else if (null == W) {
        let e, t
        ;(L[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(u.A, {
              id: "restricted.environmentSetup.oic.newTitle",
              defaultMessage: "New identity connection",
            })),
            (L[10] = e))
          : (e = L[10]),
          (S = e),
          L[11] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, n.jsx)(u.A, {
                id: "restricted.environmentSetup.oic.newSubtitle",
                defaultMessage: "Let this environment access your cloud resources without storing secrets",
              })),
              (L[11] = t))
            : (t = L[11]),
          (M = t))
      } else {
        let e, t
        ;(L[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(u.A, {
              id: "restricted.environmentSetup.oic.editTitle",
              defaultMessage: "Edit identity connection",
            })),
            (L[12] = e))
          : (e = L[12]),
          (S = e),
          L[13] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, n.jsx)(u.A, {
                id: "restricted.environmentSetup.oic.editSubtitle",
                defaultMessage: "Changes apply to every environment using this connection",
              })),
              (L[13] = t))
            : (t = L[13]),
          (M = t))
      }
      L[14] !== W
        ? ((k =
            null == W
              ? (0, n.jsx)(u.A, { id: "restricted.environmentSetup.oic.create", defaultMessage: "Create connection" })
              : (0, n.jsx)(u.A, { id: "restricted.environmentSetup.oic.save", defaultMessage: "Save connection" })),
          (L[14] = W),
          (L[15] = k))
        : (k = L[15])
      let ec = k,
        ed =
          null == W &&
          null != el &&
          ("unavailable" === el.error ||
            "invalid-response" === el.error ||
            "authentication" === el.error ||
            ("http" === el.error && (null == el.status || 408 === el.status || el.status >= 500)))
      L[16] !== et ||
      L[17] !== ed ||
      L[18] !== K ||
      L[19] !== G ||
      L[20] !== q ||
      L[21] !== ea ||
      L[22] !== en ||
      L[23] !== X
        ? ((C = async () => {
            let e
            if (G && !en && null == ea && !ed) {
              try {
                e = o.OI.parse({
                  ...K,
                  additional_claims: JSON.parse(et),
                  ...("azure" === X.provider_kind
                    ? { azure_tenant_id: X.tenant_id, azure_client_id: X.client_id }
                    : { target: X }),
                })
              } catch {
                eo({ ok: !1, error: "invalid-request" })
                return
              }
              ;(eo(null), es(!0))
              try {
                let t = await q(e)
                t.ok
                  ? t.data.provider_kind === X.provider_kind
                    ? er(t.data)
                    : eo({ ok: !1, error: "invalid-response" })
                  : eo(t)
              } catch {
                eo({ ok: !1, error: "unavailable" })
              }
              es(!1)
            }
          }),
          (L[16] = et),
          (L[17] = ed),
          (L[18] = K),
          (L[19] = G),
          (L[20] = q),
          (L[21] = ea),
          (L[22] = en),
          (L[23] = X),
          (L[24] = C))
        : (C = L[24])
      let eu = C
      return (
        L[25] !== J || L[26] !== en
          ? ((N = (e) => {
              e || en || J()
            }),
            (L[25] = J),
            (L[26] = en),
            (L[27] = N))
          : (N = L[27]),
        L[28] !== eu
          ? ((I = (e) => {
              ;(e.preventDefault(), e.stopPropagation(), eu())
            }),
            (L[28] = eu),
            (L[29] = I))
          : (I = L[29]),
        L[30] !== S
          ? ((O = (0, n.jsx)(p.L3, { className: "sr-only", children: S })), (L[30] = S), (L[31] = O))
          : (O = L[31]),
        L[32] !== M ? ((F = (0, n.jsx)(p.rr, { children: M })), (L[32] = M), (L[33] = F)) : (F = L[33]),
        L[34] !== F || L[35] !== S
          ? ((D = (0, n.jsx)(h.OO, { children: (0, n.jsx)(h.c7, { title: S, subtitleSize: "sm", subtitle: F }) })),
            (L[34] = F),
            (L[35] = S),
            (L[36] = D))
          : (D = L[36]),
        L[37] !== et ||
        L[38] !== W ||
        L[39] !== ed ||
        L[40] !== K ||
        L[41] !== $ ||
        L[42] !== ea ||
        L[43] !== en ||
        L[44] !== X
          ? ((T =
              null != ea
                ? (0, n.jsx)(A, { connection: ea })
                : (0, n.jsxs)(n.Fragment, {
                    children: [
                      (0, n.jsxs)("fieldset", {
                        disabled: en || ed,
                        className: "flex min-w-0 flex-col gap-4",
                        children: [
                          null == W
                            ? (0, n.jsx)(v.T, {
                                fullWidth: !0,
                                size: "dialog",
                                ariaLabel: $.formatMessage({
                                  id: "restricted.environmentSetup.oic.provider",
                                  defaultMessage: "Cloud provider",
                                }),
                                selectedId: X.provider_kind,
                                options: [
                                  {
                                    id: "azure",
                                    label: (0, n.jsxs)(n.Fragment, {
                                      children: [
                                        (0, n.jsx)(x.I, { asset: l }),
                                        (0, n.jsx)(u.A, {
                                          id: "restricted.environmentSetup.oic.azurePreset",
                                          defaultMessage: "Azure",
                                        }),
                                      ],
                                    }),
                                  },
                                  {
                                    id: "aws",
                                    label: (0, n.jsxs)(n.Fragment, {
                                      children: [
                                        (0, n.jsx)(x.I, { asset: a.k }),
                                        (0, n.jsx)(u.A, {
                                          id: "restricted.environmentSetup.oic.awsPreset",
                                          defaultMessage: "AWS",
                                        }),
                                      ],
                                    }),
                                  },
                                  {
                                    id: "gcp",
                                    label: (0, n.jsxs)(n.Fragment, {
                                      children: [
                                        (0, n.jsx)(x.I, { asset: r.U }),
                                        (0, n.jsx)(u.A, {
                                          id: "restricted.environmentSetup.oic.gcpPreset",
                                          defaultMessage: "Google Cloud",
                                        }),
                                      ],
                                    }),
                                  },
                                ],
                                onSelect: (e) => {
                                  if (e !== X.provider_kind)
                                    switch ((eo(null), e)) {
                                      case "azure":
                                        ee({ provider_kind: "azure", tenant_id: "", client_id: "" })
                                        break
                                      case "aws":
                                        ee({ provider_kind: "aws", role_arn: "", region: "us-east-1" })
                                        break
                                      case "gcp":
                                        ee({
                                          provider_kind: "gcp",
                                          workload_identity_provider: "",
                                          service_account_email: "",
                                        })
                                    }
                                },
                              })
                            : null,
                          (0, n.jsx)(z, {
                            label: (0, n.jsx)(u.A, {
                              id: "restricted.environmentSetup.oic.name",
                              defaultMessage: "Connection name",
                            }),
                            children: (0, n.jsx)(g.pd, {
                              autoFocus: !0,
                              autoComplete: "off",
                              required: !0,
                              maxLength: 200,
                              value: K.display_name,
                              placeholder: $.formatMessage({
                                id: "restricted.environmentSetup.oic.namePlaceholder",
                                defaultMessage: "e.g. Analytics read-only",
                              }),
                              onChange: (e) => Q({ ...K, display_name: e.target.value }),
                            }),
                          }),
                          (0, n.jsx)(w, { target: X, onChange: ee, readOnly: null != W }),
                          (0, n.jsxs)("details", {
                            children: [
                              (0, n.jsx)("summary", {
                                className: "cursor-interaction text-sm text-secondary select-none",
                                children: (0, n.jsx)(u.A, {
                                  id: "restricted.environmentSetup.oic.subjectAndClaims",
                                  defaultMessage: "Subject and token claims",
                                }),
                              }),
                              (0, n.jsxs)("div", {
                                className: "flex min-w-0 flex-col gap-3",
                                children: [
                                  (0, n.jsx)(z, {
                                    label: (0, n.jsx)(u.A, {
                                      id: "restricted.environmentSetup.oic.subjectTemplate",
                                      defaultMessage: "Subject template",
                                    }),
                                    children: (0, n.jsx)(g.pd, {
                                      autoComplete: "off",
                                      required: !0,
                                      value: K.subject_template,
                                      onChange: (e) => Q({ ...K, subject_template: e.target.value }),
                                    }),
                                  }),
                                  (0, n.jsx)("p", {
                                    className: "text-sm text-secondary select-none",
                                    children: (0, n.jsx)(u.A, {
                                      id: "restricted.environmentSetup.oic.templateHelp",
                                      defaultMessage:
                                        "Keep {prefix} at the start. You can append fields such as {actor}, {environment}, and {workspace}; AuthAPI fills them from verified runtime context",
                                      values: {
                                        prefix: "oai:v1:oic:{connection_id}",
                                        actor: "{actor_id}",
                                        environment: "{environment_id}",
                                        workspace: "{workspace_id}",
                                      },
                                    }),
                                  }),
                                  (0, n.jsx)(z, {
                                    label: (0, n.jsx)(u.A, {
                                      id: "restricted.environmentSetup.oic.additionalClaims",
                                      defaultMessage: "Additional claims (JSON)",
                                    }),
                                    children: (0, n.jsx)(g.TM, {
                                      autoComplete: "off",
                                      rows: 4,
                                      value: et,
                                      onChange: (e) => ei(e.target.value),
                                    }),
                                  }),
                                  (0, n.jsx)(_.t, {
                                    children: (0, n.jsx)(j.ic, {
                                      size: "compact",
                                      label: (0, n.jsx)(u.A, {
                                        id: "restricted.environmentSetup.oic.includeEmail",
                                        defaultMessage: "Include the triggering user's verified email",
                                      }),
                                      control: (e) =>
                                        (0, n.jsx)(f.l, {
                                          ...e,
                                          checked: K.include_actor_email,
                                          onChange: (e) => Q({ ...K, include_actor_email: e }),
                                        }),
                                    }),
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      null == W
                        ? null
                        : (0, n.jsxs)("details", {
                            children: [
                              (0, n.jsx)("summary", {
                                className: "cursor-interaction text-sm text-secondary select-none",
                                children: (0, n.jsx)(u.A, {
                                  id: "restricted.environmentSetup.oic.savedTrustDisclosure",
                                  defaultMessage: "Saved federation settings",
                                }),
                              }),
                              (0, n.jsx)(h.OO, { children: (0, n.jsx)(A, { connection: W }) }),
                            ],
                          }),
                    ],
                  })),
            (L[37] = et),
            (L[38] = W),
            (L[39] = ed),
            (L[40] = K),
            (L[41] = $),
            (L[42] = ea),
            (L[43] = en),
            (L[44] = X),
            (L[45] = T))
          : (T = L[45]),
        L[46] !== ed
          ? ((U = ed
              ? (0, n.jsx)("p", {
                  role: "alert",
                  className: "text-sm text-danger select-none",
                  children: (0, n.jsx)(u.A, {
                    id: "restricted.environmentSetup.oic.createUnconfirmed",
                    defaultMessage:
                      "Couldn't confirm whether this connection was created. Close this dialog and check the available connections before creating another",
                  }),
                })
              : null),
            (L[46] = ed),
            (L[47] = U))
          : (U = L[47]),
        L[48] !== ed || L[49] !== el
          ? ((B = ed || null == el ? null : (0, n.jsx)(b.R, { error: el })), (L[48] = ed), (L[49] = el), (L[50] = B))
          : (B = L[50]),
        L[51] !== T || L[52] !== U || L[53] !== B
          ? ((H = (0, n.jsx)(h.OO, {
              spacing: "large",
              children: (0, n.jsxs)("div", { className: "flex min-w-0 flex-col gap-4", children: [T, U, B] }),
            })),
            (L[51] = T),
            (L[52] = U),
            (L[53] = B),
            (L[54] = H))
          : (H = L[54]),
        L[55] !== ed || L[56] !== J || L[57] !== ea || L[58] !== en || L[59] !== ec
          ? ((E = (0, n.jsx)(h.OO, {
              spacing: "large",
              children: (0, n.jsx)(h.Es, {
                expandSingleButton: !1,
                children:
                  null != ea
                    ? (0, n.jsx)(m.$, {
                        type: "button",
                        size: "dialog",
                        onClick: J,
                        children: (0, n.jsx)(u.A, {
                          id: "restricted.environmentSetup.oic.done",
                          defaultMessage: "Done",
                        }),
                      })
                    : (0, n.jsxs)(n.Fragment, {
                        children: [
                          (0, n.jsx)(m.$, {
                            type: "button",
                            color: "secondary",
                            size: "dialog",
                            disabled: en,
                            onClick: J,
                            children: ed
                              ? (0, n.jsx)(u.A, {
                                  id: "restricted.environmentSetup.oic.closeUnconfirmed",
                                  defaultMessage: "Close",
                                })
                              : (0, n.jsx)(u.A, {
                                  id: "restricted.environmentSetup.oic.cancel",
                                  defaultMessage: "Cancel",
                                }),
                          }),
                          (0, n.jsx)(m.$, {
                            type: "submit",
                            size: "dialog",
                            disabled: en || ed,
                            children: en
                              ? (0, n.jsx)(u.A, {
                                  id: "restricted.environmentSetup.oic.saving",
                                  defaultMessage: "Saving\u2026",
                                })
                              : ec,
                          }),
                        ],
                      }),
              }),
            })),
            (L[55] = ed),
            (L[56] = J),
            (L[57] = ea),
            (L[58] = en),
            (L[59] = ec),
            (L[60] = E))
          : (E = L[60]),
        L[61] !== I || L[62] !== O || L[63] !== D || L[64] !== H || L[65] !== E
          ? ((P = (0, n.jsxs)(h.R4, { as: "form", size: "viewport", onSubmit: I, children: [O, D, H, E] })),
            (L[61] = I),
            (L[62] = O),
            (L[63] = D),
            (L[64] = H),
            (L[65] = E),
            (L[66] = P))
          : (P = L[66]),
        L[67] !== G || L[68] !== P || L[69] !== N
          ? ((R = (0, n.jsx)(p.lG, { open: G, onOpenChange: N, children: P })),
            (L[67] = G),
            (L[68] = P),
            (L[69] = N),
            (L[70] = R))
          : (R = L[70]),
        R
      )
    }
  },
}
//# sourceMappingURL=677105.6f650f921e.js.map
