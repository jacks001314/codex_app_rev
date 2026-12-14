export const __rspack_esm_ids = [111761]
export const __webpack_modules__ = {
  TC6X(e, t, l) {
    var o = l("alUj"),
      n = l("niyd"),
      a = l("Uokk"),
      s = l("ygO2"),
      c = l("fUne"),
      i = l("mUDD"),
      r = l("FROa"),
      d = l("lmaZ")
    function u(e) {
      let t,
        l,
        r,
        u,
        h,
        p,
        g,
        x,
        m,
        f,
        b,
        y,
        k = (0, n.c)(27),
        { isPending: v, embedded: w, isFetching: A, onOpenChange: M, onRetry: _ } = e,
        C = void 0 !== w && w,
        I = C ? "h2" : c.L3,
        z = C ? "p" : c.rr
      if (v) {
        let e
        return (k[0] !== C ? ((e = (0, o.jsx)(d.$, { embedded: C })), (k[0] = C), (k[1] = e)) : (e = k[1]), e)
      }
      return (
        k[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, o.jsx)(a.A, {
              id: "beacons.connectApp.loadError.title",
              defaultMessage: "Couldn\u2019t load connector",
            })),
            (k[2] = t))
          : (t = k[2]),
        k[3] !== I ? ((l = (0, o.jsx)(I, { children: t })), (k[3] = I), (k[4] = l)) : (l = k[4]),
        k[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, o.jsx)(a.A, {
              id: "beacons.connectApp.loadError.description",
              defaultMessage: "Try again, or cancel and return to the previous page",
            })),
            (k[5] = r))
          : (r = k[5]),
        k[6] !== z ? ((u = (0, o.jsx)(z, { children: r })), (k[6] = z), (k[7] = u)) : (u = k[7]),
        k[8] !== l || k[9] !== u
          ? ((h = (0, o.jsx)(i.c7, { title: l, subtitle: u })), (k[8] = l), (k[9] = u), (k[10] = h))
          : (h = k[10]),
        k[11] !== M ? ((p = () => M(!1)), (k[11] = M), (k[12] = p)) : (p = k[12]),
        k[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, o.jsx)(a.A, { id: "beacons.connectApp.loadError.button.cancel", defaultMessage: "Cancel" })),
            (k[13] = g))
          : (g = k[13]),
        k[14] !== A || k[15] !== p
          ? ((x = (0, o.jsx)(s.$, { color: "secondary", disabled: A, onClick: p, type: "button", children: g })),
            (k[14] = A),
            (k[15] = p),
            (k[16] = x))
          : (x = k[16]),
        k[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, o.jsx)(a.A, { id: "beacons.connectApp.loadError.button.retry", defaultMessage: "Retry" })),
            (k[17] = m))
          : (m = k[17]),
        k[18] !== A || k[19] !== _
          ? ((f = (0, o.jsx)(s.$, { color: "primary", loading: A, onClick: _, type: "button", children: m })),
            (k[18] = A),
            (k[19] = _),
            (k[20] = f))
          : (f = k[20]),
        k[21] !== f || k[22] !== x
          ? ((b = (0, o.jsxs)(i.Es, { children: [x, f] })), (k[21] = f), (k[22] = x), (k[23] = b))
          : (b = k[23]),
        k[24] !== b || k[25] !== h
          ? ((y = (0, o.jsxs)(i.R4, { className: "select-none", children: [h, b] })),
            (k[24] = b),
            (k[25] = h),
            (k[26] = y))
          : (y = k[26]),
        y
      )
    }
    l.d(
      t,
      {},
      {
        m: u,
        p: function (e) {
          let t,
            l,
            a = (0, n.c)(6)
          return (
            a[0] !== e ? ((t = (0, o.jsx)(u, { ...e })), (a[0] = e), (a[1] = t)) : (t = a[1]),
            a[2] !== e.isPending || a[3] !== e.onOpenChange || a[4] !== t
              ? ((l = (0, o.jsx)(r.YM, { loading: e.isPending, onOpenChange: e.onOpenChange, children: t })),
                (a[2] = e.isPending),
                (a[3] = e.onOpenChange),
                (a[4] = t),
                (a[5] = l))
              : (l = a[5]),
            l
          )
        },
      },
    )
  },
  Sx5O(e, t, l) {
    var o = l("alUj"),
      n = l("niyd"),
      a = l("ecE5"),
      s = l("TC6X")
    function c(e) {
      let t,
        l = (0, n.c)(2)
      return (l[0] !== e ? ((t = (0, o.jsx)(a.Z, { ...e, app: null })), (l[0] = e), (l[1] = t)) : (t = l[1]), t)
    }
    l.d(t, { B: () => c, p: () => s.p })
  },
  keHI(e, t, l) {
    var o = l("zoXj"),
      n = l("CpsU"),
      a = l.n(n),
      s = l("i5ac"),
      c = l.n(s),
      i = l("Kwur"),
      r = l("rvFo")
    l.d(
      t,
      {},
      {
        T3: function (e, t, l, n) {
          return (0, o.j)({
            queryKey: ["workspace-agent", "connector-actions", e, t, l, n ?? null],
            enabled: null != t,
            queryFn: async ({ signal: o }) => {
              if (null == t) throw Error("Sign in before loading agent app actions")
              let a = await i.Request.safeGet("/aip/connectors/{connector_id}/actions", {
                expectedIdentity: { accountId: e, userId: t },
                parameters: { path: { connector_id: l }, query: { discover_tools: !0, link_id: n } },
                signal: o,
              })
              if ("boolean" != typeof a.dynamic_tools) throw Error("Agent app discovery is unavailable")
              return {
                dynamicTools: a.dynamic_tools,
                actions: a.actions.map((e) => ({
                  name: e.name,
                  title: e.title ?? null,
                  description: e.description,
                  isEnabled: !1 !== e.is_enabled,
                  isPrivate: "private" === e.visibility,
                  isReadOnly: !0 === e.is_read_only,
                  isConsequential: !1 !== e.is_consequential,
                })),
              }
            },
            retry: !1,
            staleTime: (e) => (e.state.data?.dynamicTools ? 0 : r.D.FIVE_MINUTES),
          })
        },
        T9: function (e, t, l = !0) {
          return (0, o.j)({
            queryKey: ["workspace-agent", "app-catalog", e, t],
            enabled: l && null != t,
            queryFn: async ({ signal: l }) => {
              if (null == t) throw Error("Sign in before loading agent apps")
              let o = await i.Request.safeGet("/hermes/apps/browse", {
                  expectedIdentity: { accountId: e, userId: t },
                  signal: l,
                }),
                n = [
                  ["recommended", o.recommended_apps],
                  ["workspace", o.workspace_apps],
                  ["public", o.public_apps],
                ]
              return c()(
                n.flatMap(([e, t]) =>
                  t.map((t) => ({
                    id: t.id,
                    name: t.display_name,
                    description: t.subtitle ?? null,
                    logoUrl: t.logo_url ?? null,
                    logoDarkUrl: t.logo_dark_url ?? null,
                    source: e,
                    disabledByAdmin: !0 === t.disabled_by_admin,
                    connectorType: null,
                    status: null,
                    supportedAuthTypes: null,
                  })),
                ),
                "id",
              )
            },
            retry: !1,
            staleTime: r.D.FIVE_MINUTES,
          })
        },
        ve: function ({ accountId: e, userId: t, connectorIds: l, enabled: n = !0 }) {
          let s = [...new Set(l)].sort()
          return (0, o.j)({
            queryKey: ["workspace-agent", "apps", e, t, s],
            queryFn: ({ signal: l }) =>
              (async function (e, t, l, o) {
                if (null == t) throw Error("Sign in before loading agent apps")
                let n = await Promise.all(
                  a()(l, 500).map((l) =>
                    i.Request.safePost("/hermes/apps/content", {
                      requestBody: { app_ids: l },
                      expectedIdentity: { accountId: e, userId: t },
                      signal: o,
                    }),
                  ),
                )
                return {
                  apps: n.flatMap((e) =>
                    e.apps.map((e) => ({
                      id: e.id,
                      name: e.name,
                      description: e.description?.trim() || null,
                      logoUrl: e.logo_url ?? null,
                      logoDarkUrl: e.logo_url_dark ?? null,
                      source: "selected",
                      disabledByAdmin: !1,
                      connectorType: e.connector_type ?? null,
                      status: e.status ?? null,
                      supportedAuthTypes: e.supported_auth_types ?? null,
                    })),
                  ),
                  missingConnectorIds: n.flatMap((e) => e.missing_app_ids),
                }
              })(e, t, s, l),
            enabled: n && null != t,
            retry: !1,
            staleTime: r.D.FIVE_MINUTES,
          })
        },
      },
    )
  },
  esvS(e, t, l) {
    var o = l("alUj"),
      n = l("niyd"),
      a = l("fo2r"),
      s = l("meUz"),
      c = l("AApV"),
      i = l("VsZQ"),
      r = l("Uokk"),
      d = l("To5n"),
      u = l("ASxG"),
      h = l("Sx5O"),
      p = l("JAom"),
      g = l("SPnB"),
      x = l("MM0V"),
      m = l("ygO2"),
      f = l("RNul"),
      b = l("OWtl"),
      y = l("AWNZ"),
      k = l("ZEx5"),
      v = l("soaw"),
      w = l("H253")
    let A = u.Ikc({ workspaceAgentPersonalConnectionFailed: u.zMY() })
    function M(e) {
      let t,
        l,
        u,
        M,
        C,
        I,
        z,
        R,
        j = (0, n.c)(37),
        { accountId: T, userId: E, agentId: F, returnTo: S, children: O } = e,
        N = (0, a.gh)(b.u),
        P = (0, i.A)(),
        B = (0, v.a)(),
        U = (0, d.zy)(),
        { data: G, isPending: D, isError: L, refetch: q } = (0, a._U)(w.Q, F),
        [V, Y] = (0, c.useState)(null)
      j[0] !== U.state
        ? ((t = A.safeParse(U.state).data?.workspaceAgentPersonalConnectionFailed ?? !1), (j[0] = U.state), (j[1] = t))
        : (t = j[1])
      let [$, H] = (0, c.useState)(t),
        { markAppConnectOAuthPending: K } = (0, p.ZN)()
      j[2] !== T || j[3] !== B || j[4] !== N || j[5] !== E
        ? ((l = () => B() && N.get(g.chatGptAuthenticatedAccountId$) === T && N.get(g.o8) === E),
          (j[2] = T),
          (j[3] = B),
          (j[4] = N),
          (j[5] = E),
          (j[6] = l))
        : (l = j[6])
      let W = l
      j[7] !== S
        ? ((u = () => ({
            returnTo: S,
            resumeTarget: {
              kind: "return-to-location-state",
              successState: { workspaceAgentPersonalConnectionFailed: !1 },
              failureState: { workspaceAgentPersonalConnectionFailed: !0 },
            },
          })),
          (j[7] = S),
          (j[8] = u))
        : (u = j[8])
      let Q = u
      if (D) {
        let e
        return (
          j[9] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, o.jsxs)("div", {
                role: "status",
                children: [
                  (0, o.jsx)(f.y, {}),
                  (0, o.jsx)(r.A, {
                    id: "workspaceAgents.connections.loading",
                    defaultMessage: "Checking app connections\u2026",
                  }),
                ],
              })),
              (j[9] = e))
            : (e = j[9]),
          e
        )
      }
      if (L) {
        let e, t, l, n
        return (
          j[10] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, o.jsx)(r.A, {
                id: "workspaceAgents.connections.loadError",
                defaultMessage: "Unable to check app connections",
              })),
              (j[10] = e))
            : (e = j[10]),
          j[11] !== q ? ((t = () => void q()), (j[11] = q), (j[12] = t)) : (t = j[12]),
          j[13] === Symbol.for("react.memo_cache_sentinel")
            ? ((l = (0, o.jsx)(r.A, { id: "workspaceAgents.connections.retry", defaultMessage: "Retry" })), (j[13] = l))
            : (l = j[13]),
          j[14] !== t
            ? ((n = (0, o.jsx)(x.l, {
                type: "error",
                content: e,
                customCtas: (0, o.jsx)(m.$, { color: "secondary", onClick: t, children: l }),
              })),
              (j[14] = t),
              (j[15] = n))
            : (n = j[15]),
          n
        )
      }
      if (j[16] !== O || j[17] !== V || j[18] !== G || j[19] !== P) {
        let e = G?.filter(_)
        ;((M = V?.link_status === "missing_link" ? void 0 : (V?.link_id ?? void 0)),
          (C =
            null == O
              ? (0, o.jsxs)(o.Fragment, {
                  children: [
                    e?.length === 0
                      ? (0, o.jsx)("p", {
                          className: "text-sm text-secondary",
                          children: (0, o.jsx)(r.A, {
                            id: "workspaceAgents.connections.none",
                            defaultMessage: "This agent does not need a personal app connection",
                          }),
                        })
                      : null,
                    (0, o.jsx)(k.t, {
                      children: e?.map((e) => {
                        let t = e.needs_binding || "healthy" !== e.link_status,
                          l = (0, o.jsx)(r.A, {
                            id: "workspaceAgents.connections.connected",
                            defaultMessage: "Connected",
                          })
                        return (
                          t &&
                            (l =
                              "self" === e.fixability
                                ? (0, o.jsx)(m.$, {
                                    color: "secondary",
                                    size: "toolbar",
                                    disabled: null != V,
                                    onClick: () => {
                                      ;(H(!1), Y(e))
                                    },
                                    children:
                                      "missing_link" === e.link_status
                                        ? (0, o.jsx)(r.A, {
                                            id: "workspaceAgents.connections.connect",
                                            defaultMessage: "Connect",
                                          })
                                        : (0, o.jsx)(r.A, {
                                            id: "workspaceAgents.connections.reconnect",
                                            defaultMessage: "Reconnect",
                                          }),
                                  })
                                : (0, o.jsx)(r.A, {
                                    id: "workspaceAgents.connections.unavailable",
                                    defaultMessage: "Unavailable",
                                  })),
                          (0, o.jsx)(
                            y.ic,
                            {
                              description: e.account_label,
                              label:
                                e.connector_name?.trim() ||
                                P.formatMessage({
                                  id: "workspaceAgents.connections.unnamed",
                                  defaultMessage: "Unnamed app",
                                }),
                              control: l,
                            },
                            e.connector_id,
                          )
                        )
                      }),
                    }),
                  ],
                })
              : O({
                  connections: G ?? [],
                  connecting: null != V,
                  onConnect: (e) => {
                    ;(H(!1), Y(e))
                  },
                })),
          (j[16] = O),
          (j[17] = V),
          (j[18] = G),
          (j[19] = P),
          (j[20] = M),
          (j[21] = C))
      } else ((M = j[20]), (C = j[21]))
      return (
        j[22] !== $
          ? ((I = $
              ? (0, o.jsx)(x.l, {
                  type: "error",
                  content: (0, o.jsx)(r.A, {
                    id: "workspaceAgents.connections.failed",
                    defaultMessage: "Unable to connect the app. Try again",
                  }),
                })
              : null),
            (j[22] = $),
            (j[23] = I))
          : (I = j[23]),
        j[24] !== F ||
        j[25] !== V ||
        j[26] !== Q ||
        j[27] !== W ||
        j[28] !== K ||
        j[29] !== M ||
        j[30] !== q ||
        j[31] !== N
          ? ((z =
              null == V
                ? null
                : (0, o.jsx)(h.B, {
                    isAppInstall: !0,
                    connectorId: V.connector_id,
                    hostId: s.iwv,
                    appConnectOptions: {
                      connectorId: V.connector_id,
                      productSku: "HERMES",
                      oauthReferrer: "workspace_agent_connections",
                    },
                    reauthLinkId: M,
                    isReconnecting: null != M,
                    beforeConnect: async () => W(),
                    getOAuthResumeContext: Q,
                    postConnectSource: null,
                    showConnectedToast: !1,
                    waitForConnectedHandler: !0,
                    onOAuthStarted: (e) => {
                      ;(K({
                        ...e,
                        ...Q(),
                        hostId: s.iwv,
                        appConnectOptions: {
                          connectorId: V.connector_id,
                          productSku: "HERMES",
                          oauthReferrer: "workspace_agent_connections",
                        },
                      }),
                        N.query.invalidate(w.Q, F))
                    },
                    onConnected: async () => {
                      if (!W()) throw Error("The active account changed during app connection")
                      let e = await q()
                      if (W()) {
                        if (e.isError) throw e.error
                        ;(H(!1), Y(null))
                      }
                    },
                    onConnectFailed: () => {
                      W() && H(!0)
                    },
                    onOpenChange: (e) => {
                      e || Y(null)
                    },
                  })),
            (j[24] = F),
            (j[25] = V),
            (j[26] = Q),
            (j[27] = W),
            (j[28] = K),
            (j[29] = M),
            (j[30] = q),
            (j[31] = N),
            (j[32] = z))
          : (z = j[32]),
        j[33] !== C || j[34] !== I || j[35] !== z
          ? ((R = (0, o.jsxs)(o.Fragment, { children: [C, I, z] })), (j[33] = C), (j[34] = I), (j[35] = z), (j[36] = R))
          : (R = j[36]),
        R
      )
    }
    function _(e) {
      return "PERSONAL" === e.auth_type
    }
    l.d(
      t,
      {},
      {
        x: function (e) {
          let t,
            l = (0, n.c)(6),
            { agentId: s, returnTo: c, children: i } = e,
            r = (0, a.Ul)(g.chatGptAuthenticatedAccountId$),
            d = (0, a.Ul)(g.o8)
          return (
            l[0] !== r || l[1] !== s || l[2] !== i || l[3] !== c || l[4] !== d
              ? ((t =
                  null == r || null == d
                    ? (0, o.jsx)(f.y, {})
                    : (0, o.jsx)(
                        M,
                        { accountId: r, userId: d, agentId: s, returnTo: c, children: i },
                        `${r}:${d}:${s}`,
                      )),
                (l[0] = r),
                (l[1] = s),
                (l[2] = i),
                (l[3] = c),
                (l[4] = d),
                (l[5] = t))
              : (t = l[5]),
            t
          )
        },
      },
    )
  },
  H253(e, t, l) {
    var o = l("fo2r"),
      n = l("SPnB"),
      a = l("OWtl"),
      s = l("QxT8")
    let c = (0, o.vU)(a.u, (e, { get: t }) => {
      let l = t(n.chatGptAuthenticatedAccountId$),
        o = t(n.o8)
      return (0, s.As)({
        accountId: l ?? "",
        userId: o,
        agentId: e,
        versionScope: "published",
        enabled: null != l && null != o,
      })
    })
    l.d(t, {}, { Q: c })
  },
  r9FN(e, t, l) {
    l.d(t, { WorkspaceAgentDirectoryDetails: () => I })
    var o = l("alUj"),
      n = l("niyd"),
      a = l("vvDI"),
      s = l("fo2r"),
      c = l("AApV"),
      i = l("Uokk"),
      r = l("To5n"),
      d = l("MM0V"),
      u = l("ygO2"),
      h = l("NXhR"),
      p = l("fUne"),
      g = l("mUDD"),
      x = l("RNul"),
      m = l("yGJW"),
      f = l("OWtl"),
      b = l("AWNZ"),
      y = l("ZEx5"),
      k = l("soaw"),
      v = l("esvS"),
      w = l("Pagv"),
      A = l("KYL2"),
      M = l("xm0K"),
      _ = l("tYw1"),
      C = l("LK7E")
    function I(e) {
      let t,
        l,
        b,
        C,
        I,
        j,
        T,
        E,
        F,
        S,
        O,
        N,
        P,
        B,
        U,
        G,
        D,
        L,
        q,
        V,
        Y,
        $,
        H,
        K,
        W,
        Q,
        Z = (0, n.c)(124),
        { agentId: X, onClose: J } = e,
        ee = (0, s.gh)(f.u),
        et = (0, r.Zp)(),
        el = (0, r.zy)(),
        eo = (0, k.a)(),
        en = (0, c.useId)(),
        { data: ea, isPending: es, isError: ec, refetch: ei } = (0, s._U)(A.a3, X),
        er = (0, s._U)(_.VB, X),
        [ed, eu] = (0, c.useState)(!1),
        [eh, ep] = (0, c.useState)(!1),
        [eg, ex] = (0, c.useState)(!1)
      if (
        Z[0] !== X ||
        Z[1] !== ea?.latest_published_version ||
        Z[2] !== eg ||
        Z[3] !== ec ||
        Z[4] !== eo ||
        Z[5] !== es ||
        Z[6] !== er ||
        Z[7] !== el.pathname ||
        Z[8] !== el.search ||
        Z[9] !== et ||
        Z[10] !== eh ||
        Z[11] !== ed ||
        Z[12] !== ei ||
        Z[13] !== ee
      ) {
        let e, n, s
        ;((T = new URLSearchParams(el.search)),
          (t = ea?.latest_published_version),
          Z[23] !== t?.config?.tools.connectors
            ? ((e = t?.config?.tools.connectors?.some(R)), (Z[23] = t?.config?.tools.connectors), (Z[24] = e))
            : (e = Z[24]))
        let c = !0 === e
        if (
          ((F = c && T.has("setup")),
          (I = c && !F),
          Z[25] !== t?.name || Z[26] !== t?.name.trim || Z[27] !== X
            ? ((n = t?.name.trim() || X), (Z[25] = t?.name), (Z[26] = t?.name.trim), (Z[27] = X), (Z[28] = n))
            : (n = Z[28]),
          (C = n),
          (l = null == t || ec),
          Z[29] !== t ||
          Z[30] !== X ||
          Z[31] !== l ||
          Z[32] !== eo ||
          Z[33] !== er ||
          Z[34] !== C ||
          Z[35] !== et ||
          Z[36] !== eh ||
          Z[37] !== ed ||
          Z[38] !== ee
            ? ((s = () => {
                if (l || eh) return
                ;(ep(!0), ex(!1))
                let e = ed && !er
                ;((0, m.yy)(ee, a.QS, {
                  actionType: e
                    ? "CHATGPT_AGENT_DIRECTORY_ACTION_TYPE_TEAM_DIRECTORY_ADD_AGENT_CLICK"
                    : "CHATGPT_AGENT_DIRECTORY_ACTION_TYPE_TEAM_DIRECTORY_VIEW_AGENT_CLICK",
                  surface: "CHATGPT_AGENT_DIRECTORY_SURFACE_TEAM_DIRECTORY_MODAL",
                  agentId: X,
                  isPinned: !0 === er,
                }),
                  (e ? (0, _.HS)(ee, { id: X, name: C, icon: t.icon }, !0) : Promise.resolve())
                    .then(() => {
                      eo() && et((0, w.OH)(X))
                    })
                    .catch(() => {
                      eo() && ex(!0)
                    })
                    .finally(() => {
                      eo() && ep(!1)
                    }))
              }),
              (Z[29] = t),
              (Z[30] = X),
              (Z[31] = l),
              (Z[32] = eo),
              (Z[33] = er),
              (Z[34] = C),
              (Z[35] = et),
              (Z[36] = eh),
              (Z[37] = ed),
              (Z[38] = ee),
              (Z[39] = s))
            : (s = Z[39]),
          (j = s),
          I)
        ) {
          let e
          ;(Z[40] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, o.jsx)(i.A, {
                id: "workspaceAgents.discovery.setupDot",
                defaultMessage: "Set up {dot}",
                values: { dot: "agent" },
              })),
              (Z[40] = e))
            : (e = Z[40]),
            (E = e))
        } else if (ed && !er) {
          let e
          ;(Z[41] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, o.jsx)(i.A, { id: "workspaceAgents.discovery.add", defaultMessage: "Add agent" })), (Z[41] = e))
            : (e = Z[41]),
            (E = e))
        } else {
          let e
          ;(Z[42] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, o.jsx)(i.A, { id: "workspaceAgents.discovery.view", defaultMessage: "View agent" })),
              (Z[42] = e))
            : (e = Z[42]),
            (E = e))
        }
        if (es) {
          let e
          ;(Z[43] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, o.jsx)(x.y, {})), (Z[43] = e)) : (e = Z[43]),
            (b = e))
        } else if (l) {
          let e, t, l, n
          ;(Z[44] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, o.jsx)(i.A, {
                id: "workspaceAgents.discovery.unavailable",
                defaultMessage: "This agent is unavailable",
              })),
              (Z[44] = e))
            : (e = Z[44]),
            Z[45] !== ei ? ((t = () => void ei()), (Z[45] = ei), (Z[46] = t)) : (t = Z[46]),
            Z[47] === Symbol.for("react.memo_cache_sentinel")
              ? ((l = (0, o.jsx)(i.A, { id: "workspaceAgents.discovery.retry", defaultMessage: "Retry" })), (Z[47] = l))
              : (l = Z[47]),
            Z[48] !== t
              ? ((n = (0, o.jsx)(d.l, {
                  type: "error",
                  content: e,
                  customCtas: (0, o.jsx)(u.$, { color: "secondary", onClick: t, children: l }),
                })),
                (Z[48] = t),
                (Z[49] = n))
              : (n = Z[49]),
            (b = n))
        } else {
          let e,
            l,
            n = F
              ? (0, o.jsx)(v.x, { agentId: X, returnTo: `${el.pathname}?${T.toString()}` })
              : (0, o.jsx)(o.Fragment, {
                  children:
                    0 === t.starter_prompts.length
                      ? null
                      : (0, o.jsx)("div", {
                          className: "border-t border-subtle",
                          children: (0, o.jsx)(y.t, {
                            variant: "rows",
                            dividers: !1,
                            children: t.starter_prompts.slice(0, 3).map(z),
                          }),
                        }),
                })
          ;(Z[50] !== eg
            ? ((e = eg
                ? (0, o.jsx)(d.l, {
                    type: "error",
                    content: (0, o.jsx)(i.A, {
                      id: "workspaceAgents.discovery.pinError",
                      defaultMessage: "Unable to pin this agent. Try again",
                    }),
                  })
                : null),
              (Z[50] = eg),
              (Z[51] = e))
            : (e = Z[51]),
            Z[52] !== n || Z[53] !== e
              ? ((l = (0, o.jsxs)(o.Fragment, { children: [n, e] })), (Z[52] = n), (Z[53] = e), (Z[54] = l))
              : (l = Z[54]),
            (b = l))
        }
        ;((Z[0] = X),
          (Z[1] = ea?.latest_published_version),
          (Z[2] = eg),
          (Z[3] = ec),
          (Z[4] = eo),
          (Z[5] = es),
          (Z[6] = er),
          (Z[7] = el.pathname),
          (Z[8] = el.search),
          (Z[9] = et),
          (Z[10] = eh),
          (Z[11] = ed),
          (Z[12] = ei),
          (Z[13] = ee),
          (Z[14] = t),
          (Z[15] = l),
          (Z[16] = b),
          (Z[17] = C),
          (Z[18] = I),
          (Z[19] = j),
          (Z[20] = T),
          (Z[21] = E),
          (Z[22] = F))
      } else
        ((t = Z[14]),
          (l = Z[15]),
          (b = Z[16]),
          (C = Z[17]),
          (I = Z[18]),
          (j = Z[19]),
          (T = Z[20]),
          (E = Z[21]),
          (F = Z[22]))
      ;(Z[55] !== J || Z[56] !== eh
        ? ((S = (e) => {
            e || eh || J()
          }),
          (Z[55] = J),
          (Z[56] = eh),
          (Z[57] = S))
        : (S = Z[57]),
        Z[58] !== X ||
        Z[59] !== er ||
        Z[60] !== el.pathname ||
        Z[61] !== et ||
        Z[62] !== I ||
        Z[63] !== j ||
        Z[64] !== T ||
        Z[65] !== ee
          ? ((O = (e) => {
              ;(e.preventDefault(),
                e.target === e.currentTarget &&
                  (I
                    ? ((0, m.yy)(ee, a.QS, {
                        actionType: "CHATGPT_AGENT_DIRECTORY_ACTION_TYPE_TEAM_DIRECTORY_SETUP_CLICK",
                        surface: "CHATGPT_AGENT_DIRECTORY_SURFACE_TEAM_DIRECTORY_MODAL",
                        agentId: X,
                        isPinned: !0 === er,
                      }),
                      T.set("setup", "1"),
                      et({ pathname: el.pathname, search: T.toString() }))
                    : j()))
            }),
            (Z[58] = X),
            (Z[59] = er),
            (Z[60] = el.pathname),
            (Z[61] = et),
            (Z[62] = I),
            (Z[63] = j),
            (Z[64] = T),
            (Z[65] = ee),
            (Z[66] = O))
          : (O = Z[66]),
        Z[67] !== t || Z[68] !== l || Z[69] !== es || Z[70] !== F
          ? ((N = l || es || F ? null : (0, o.jsx)(M.WorkspaceAgentGraphic, { icon: t.icon, size: 56 })),
            (Z[67] = t),
            (Z[68] = l),
            (Z[69] = es),
            (Z[70] = F),
            (Z[71] = N))
          : (N = Z[71]),
        Z[72] !== t || Z[73] !== C
          ? ((P =
              null == t
                ? (0, o.jsx)(i.A, { id: "workspaceAgents.discovery.details", defaultMessage: "Agent details" })
                : C),
            (Z[72] = t),
            (Z[73] = C),
            (Z[74] = P))
          : (P = Z[74]),
        Z[75] !== P
          ? ((B = (0, o.jsx)(p.L3, { className: "title-g7Keii", children: P })), (Z[75] = P), (Z[76] = B))
          : (B = Z[76]))
      let em = t?.tagline || t?.description
      ;(Z[77] !== em ? ((U = (0, o.jsx)(p.rr, { children: em })), (Z[77] = em), (Z[78] = U)) : (U = Z[78]),
        Z[79] !== ea || Z[80] !== ec || Z[81] !== es
          ? ((G =
              !ec && !es && ea?.agent.creator_name
                ? (0, o.jsx)("p", {
                    className: "text-sm text-tertiary",
                    children: (0, o.jsx)(i.A, {
                      id: "workspaceAgents.discovery.by",
                      defaultMessage: "By {creatorName}",
                      values: { creatorName: ea.agent.creator_name },
                    }),
                  })
                : null),
            (Z[79] = ea),
            (Z[80] = ec),
            (Z[81] = es),
            (Z[82] = G))
          : (G = Z[82]),
        Z[83] !== U || Z[84] !== G
          ? ((D = (0, o.jsxs)("div", {
              className: "flex flex-col gap-2 text-sm leading-normal tracking-normal text-codex-description",
              children: [U, G],
            })),
            (Z[83] = U),
            (Z[84] = G),
            (Z[85] = D))
          : (D = Z[85]),
        Z[86] !== B || Z[87] !== D
          ? ((L = (0, o.jsxs)("div", { className: "flex min-w-0 flex-col gap-2 self-stretch", children: [B, D] })),
            (Z[86] = B),
            (Z[87] = D),
            (Z[88] = L))
          : (L = Z[88]),
        Z[89] !== L || Z[90] !== N
          ? ((q = (0, o.jsxs)(g.OO, { className: "shrink-0 gap-5", children: [N, L] })),
            (Z[89] = L),
            (Z[90] = N),
            (Z[91] = q))
          : (q = Z[91]),
        Z[92] !== b
          ? ((V = (0, o.jsx)(g.OO, {
              className: "min-h-0 overflow-y-auto",
              children: (0, o.jsx)("div", { className: "shrink-0", children: b }),
            })),
            (Z[92] = b),
            (Z[93] = V))
          : (V = Z[93]),
        Z[94] !== l || Z[95] !== es || Z[96] !== er || Z[97] !== I || Z[98] !== eh || Z[99] !== ed || Z[100] !== en
          ? ((Y =
              l || es || I || er
                ? null
                : (0, o.jsxs)("div", {
                    className: "relative me-auto flex items-center gap-2",
                    children: [
                      (0, o.jsx)(h.S, { id: en, checked: ed, disabled: eh, onCheckedChange: eu }),
                      (0, o.jsx)("label", {
                        htmlFor: en,
                        className: "text-sm text-default",
                        children: (0, o.jsx)(i.A, {
                          id: "workspaceAgents.discovery.pin",
                          defaultMessage: "Pin to sidebar",
                        }),
                      }),
                    ],
                  })),
            (Z[94] = l),
            (Z[95] = es),
            (Z[96] = er),
            (Z[97] = I),
            (Z[98] = eh),
            (Z[99] = ed),
            (Z[100] = en),
            (Z[101] = Y))
          : (Y = Z[101]),
        Z[102] !== el.pathname || Z[103] !== et || Z[104] !== T || Z[105] !== F
          ? (($ = F
              ? (0, o.jsx)(u.$, {
                  color: "secondary",
                  onClick: () => {
                    ;(T.delete("setup"), et({ pathname: el.pathname, search: T.toString() }, { replace: !0 }))
                  },
                  children: (0, o.jsx)(i.A, { id: "workspaceAgents.discovery.back", defaultMessage: "Back" }),
                })
              : null),
            (Z[102] = el.pathname),
            (Z[103] = et),
            (Z[104] = T),
            (Z[105] = F),
            (Z[106] = $))
          : ($ = Z[106]))
      let ef = l || eh
      return (
        Z[107] !== eh || Z[108] !== E || Z[109] !== ef
          ? ((H = (0, o.jsx)(u.$, {
              color: "primary",
              size: "dialog",
              disabled: ef,
              loading: eh,
              type: "submit",
              children: E,
            })),
            (Z[107] = eh),
            (Z[108] = E),
            (Z[109] = ef),
            (Z[110] = H))
          : (H = Z[110]),
        Z[111] !== I || Z[112] !== Y || Z[113] !== $ || Z[114] !== H
          ? ((K = (0, o.jsx)(g.OO, { children: (0, o.jsxs)(g.Es, { expandSingleButton: I, children: [Y, $, H] }) })),
            (Z[111] = I),
            (Z[112] = Y),
            (Z[113] = $),
            (Z[114] = H),
            (Z[115] = K))
          : (K = Z[115]),
        Z[116] !== q || Z[117] !== V || Z[118] !== K || Z[119] !== O
          ? ((W = (0, o.jsxs)(g.R4, {
              as: "form",
              size: "scrollable",
              className: "p-6",
              variant: "chatgpt",
              onSubmit: O,
              children: [q, V, K],
            })),
            (Z[116] = q),
            (Z[117] = V),
            (Z[118] = K),
            (Z[119] = O),
            (Z[120] = W))
          : (W = Z[120]),
        Z[121] !== S || Z[122] !== W
          ? ((Q = (0, o.jsx)(p.lG, {
              open: !0,
              size: "responsiveSheet",
              unstyledContent: !0,
              contentClassName: "overview-VTFlfU",
              onOpenChange: S,
              children: W,
            })),
            (Z[121] = S),
            (Z[122] = W),
            (Z[123] = Q))
          : (Q = Z[123]),
        Q
      )
    }
    function z(e, t) {
      return (0, o.jsx)(
        b.ic,
        {
          icon: (0, o.jsx)(C.v, { name: e.icon }),
          inset: !1,
          labelWeight: "normal",
          label: (0, o.jsx)("span", { className: "line-clamp-2", children: e.title }),
          control: null,
        },
        `${e.title}:${t}`,
      )
    }
    function R(e) {
      return "LINK_PLACEHOLDER" === e.auth.type
    }
  },
  KYL2(e, t, l) {
    var o = l("fo2r"),
      n = l("keHI"),
      a = l("SPnB"),
      s = l("Kwur"),
      c = l("OWtl"),
      i = l("rvFo"),
      r = l("LNWO"),
      d = l("aL7s")
    let u = (0, o.vU)(c.u, (e, { get: t }) => {
        let l = (0, d.w)(t)
        return {
          enabled: l.enabled,
          queryKey: ["workspace-agent", "detail", l.accountId, e, l.userId],
          queryFn: ({ signal: t }) =>
            s.Request.safeGet("/hermes/agent/{agent_id}/detail-view", {
              parameters: { path: { agent_id: e } },
              signal: t,
              expectedIdentity: l.requireIdentity(),
            }),
          retry: !1,
          staleTime: i.D.ONE_MINUTE,
        }
      }),
      h = (0, o.N3)(c.u, (e, { get: t }) => {
        let l = (0, d.w)(t)
        return {
          enabled: l.enabled,
          initialPageParam: null,
          queryKey: ["workspace-agent", "activity", l.accountId, e, l.userId],
          queryFn: ({ pageParam: t, signal: o }) =>
            s.Request.safeGet("/hermes/agent/{agent_id}/conversations", {
              parameters: { path: { agent_id: e }, query: { cursor: t, limit: 25 } },
              expectedIdentity: l.requireIdentity("Cannot load Workspace Agent activity without an identity"),
              signal: o,
            }),
          getNextPageParam: (e) => e.cursor ?? void 0,
          retry: !1,
          staleTime: i.D.ONE_MINUTE,
        }
      }),
      p = (0, o.vU)(c.u, (e, { get: t }) => {
        let l = t(a.chatGptAuthenticatedAccountId$)
        return {
          ...(0, n.ve)({ accountId: l ?? "", userId: t(a.o8), connectorIds: e }),
          enabled: null != l && null != t(a.o8) && e.length > 0 && !0 === t(r.XL),
        }
      })
    l.d(t, {}, { a3: u, lL: p, sy: h })
  },
  LK7E(e, t, l) {
    l.d(t, { v: () => h })
    var o = l("alUj"),
      n = l("niyd"),
      a = l("xvF4")
    let s = (0, a.a)({
        name: "multicolor-skills-dark-20",
        canvas: {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          frame: { x: 0, y: 0, width: 20, height: 20 },
          inkBounds: { x: 3.333496, y: 1.070068, width: 13.333008, height: 18.157227 },
          visualBounds: { x: 3.333496, y: 1.070068, width: 13.333008, height: 18.157227 },
        },
        paint: {
          kind: "multicolor",
          layers: [
            {
              role: "fixed",
              color: "#FFCC38",
              bounds: { x: 3.333496, y: 5.755615, width: 5.467285, height: 13.470947 },
              wideGamut: "color(display-p3 1.0000 0.8000 0.2196)",
            },
            {
              role: "fixed",
              color: "#FF3D5F",
              bounds: { x: 8.800293, y: 4.508057, width: 7.866211, height: 14.718994 },
              wideGamut: "color(display-p3 1.0000 0.2392 0.3725)",
            },
            {
              role: "fixed",
              color: "#2A5CDA",
              bounds: { x: 8.800293, y: 9.53125, width: 7.866211, height: 9.696045 },
              wideGamut: "color(display-p3 0.1647 0.3608 0.8549)",
            },
            {
              role: "fixed",
              color: "#6491F4",
              bounds: { x: 3.333496, y: 10.806885, width: 5.467285, height: 8.419678 },
              wideGamut: "color(display-p3 0.3922 0.5686 0.9569)",
            },
            {
              role: "fixed",
              color: "#FF933B",
              bounds: { x: 3.535156, y: 1.070068, width: 12.884277, height: 8.20752 },
              wideGamut: "color(display-p3 1.0000 0.5765 0.2314)",
            },
          ],
        },
        optical: {
          shape: "non-circular",
          bounds: { x: 3.333496, y: 1.070068, width: 13.333008, height: 18.157227 },
          center: { x: 10, y: 10.148681 },
          insets: { top: 1.070068, right: 3.333496, bottom: 0.772705, left: 3.333496 },
          anchors: { frame: { x: 10, y: 10 }, ink: { x: 10, y: 10.148681 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M8.80208 9.28125v9.94792c-0.01041 0-0.02083 0-0.03125 0-0.38541-0.01042-0.75-0.125-1.07291-0.34375l-3.47917-2.375c-0.28125-0.19792-0.5-0.4375-0.65625-0.72917-0.15625-0.29167-0.22917-0.60417-0.22917-0.9375v-8.20833c0-0.3125 0.0625-0.60417 0.19792-0.875l5.27083 3.52083z" fill="#FFCC38"/> <path d="M16.4375 4.54167c0.15625 0.27083 0.22917 0.57291 0.22917 0.89583v8.21875c0 0.33333-0.08334 0.65625-0.26042 0.96875-0.16667 0.30208-0.39583 0.54167-0.69792 0.72917l-5.83333 3.58333c-0.33333 0.19792-0.6875 0.30208-1.07292 0.29167v-9.95834l7.61459-4.76041c0.01041 0.01041 0.01041 0.02083 0.02083 0.03125z" fill="#FF3D5F"/> <path d="M16.66667 13.65625c0 0.33333-0.08334 0.65625-0.26042 0.96875-0.16667 0.30208-0.39583 0.54167-0.69792 0.72917l-5.83333 3.58333c-0.33333 0.19792-0.6875 0.30208-1.07292 0.29167v-4.79167l7.61459-4.76042c0.01041 0.01042 0.25-0.14583 0.25-0.14583v4.125z" fill="#2A5CDA"/> <path d="M8.80208 14.44792v4.78125c-0.01041 0-0.02083 0-0.03125 0-0.38541-0.01042-0.75-0.125-1.07291-0.34375l-3.47917-2.375c-0.28125-0.19792-0.5-0.4375-0.65625-0.72917-0.15625-0.29167-0.22917-0.60417-0.22917-0.9375v-4.04167l5.46875 3.64584z" fill="#6491F4"/> <path d="M3.53125 5.76042c0.02083-0.03125 0.03125-0.0625 0.05208-0.09375 0.16667-0.3125 0.39584-0.55209 0.69792-0.72917l5.80208-3.5625c0.33334-0.20833 0.69792-0.3125 1.08334-0.30208 0.38541 0 0.75 0.10416 1.07291 0.33333l3.57292 2.4375c0.26042 0.17708 0.45833 0.39583 0.60417 0.66667l-7.61459 4.76041v0.01042l-5.27083-3.52083z" fill="#FF933B"/>',
        ],
      }),
      c = (0, a.a)({
        name: "multicolor-skills-light-20",
        canvas: {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          frame: { x: 0, y: 0, width: 20, height: 20 },
          inkBounds: { x: 3.333496, y: 1.070068, width: 13.333008, height: 18.157227 },
          visualBounds: { x: 3.333496, y: 1.070068, width: 13.333008, height: 18.157227 },
        },
        paint: {
          kind: "multicolor",
          layers: [
            {
              role: "fixed",
              color: "#FFCC38",
              bounds: { x: 3.333496, y: 5.755615, width: 5.467285, height: 13.470947 },
              wideGamut: "color(display-p3 1.0000 0.8000 0.2196)",
            },
            {
              role: "fixed",
              color: "#FF3D5F",
              bounds: { x: 8.800293, y: 4.508057, width: 7.866211, height: 14.718994 },
              wideGamut: "color(display-p3 1.0000 0.2392 0.3725)",
            },
            {
              role: "fixed",
              color: "#234FC9",
              bounds: { x: 8.800293, y: 9.53125, width: 7.866211, height: 9.696045 },
              wideGamut: "color(display-p3 0.1373 0.3098 0.7882)",
            },
            {
              role: "fixed",
              color: "#8295F5",
              bounds: { x: 3.333496, y: 10.806885, width: 5.467285, height: 8.419678 },
              wideGamut: "color(display-p3 0.5098 0.5843 0.9608)",
            },
            {
              role: "fixed",
              color: "#FF933B",
              bounds: { x: 3.535156, y: 1.070068, width: 12.884277, height: 8.20752 },
              wideGamut: "color(display-p3 1.0000 0.5765 0.2314)",
            },
          ],
        },
        optical: {
          shape: "non-circular",
          bounds: { x: 3.333496, y: 1.070068, width: 13.333008, height: 18.157227 },
          center: { x: 10, y: 10.148681 },
          insets: { top: 1.070068, right: 3.333496, bottom: 0.772705, left: 3.333496 },
          anchors: { frame: { x: 10, y: 10 }, ink: { x: 10, y: 10.148681 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M8.80208 9.28125v9.94792c-0.01041 0-0.02083 0-0.03125 0-0.38541-0.01042-0.75-0.125-1.07291-0.34375l-3.47917-2.375c-0.28125-0.19792-0.5-0.4375-0.65625-0.72917-0.15625-0.29167-0.22917-0.60417-0.22917-0.9375v-8.20833c0-0.3125 0.0625-0.60417 0.19792-0.875l5.27083 3.52083z" fill="#FFCC38"/> <path d="M16.4375 4.54167c0.15625 0.27083 0.22917 0.57291 0.22917 0.89583v8.21875c0 0.33333-0.08334 0.65625-0.26042 0.96875-0.16667 0.30208-0.39583 0.54167-0.69792 0.72917l-5.83333 3.58333c-0.33333 0.19792-0.6875 0.30208-1.07292 0.29167v-9.95834l7.61459-4.76041c0.01041 0.01041 0.01041 0.02083 0.02083 0.03125z" fill="#FF3D5F"/> <path d="M16.66667 13.65625c0 0.33333-0.08334 0.65625-0.26042 0.96875-0.16667 0.30208-0.39583 0.54167-0.69792 0.72917l-5.83333 3.58333c-0.33333 0.19792-0.6875 0.30208-1.07292 0.29167v-4.79167l7.61459-4.76042c0.01041 0.01042 0.25-0.14583 0.25-0.14583v4.125z" fill="#234FC9"/> <path d="M8.80208 14.44792v4.78125c-0.01041 0-0.02083 0-0.03125 0-0.38541-0.01042-0.75-0.125-1.07291-0.34375l-3.47917-2.375c-0.28125-0.19792-0.5-0.4375-0.65625-0.72917-0.15625-0.29167-0.22917-0.60417-0.22917-0.9375v-4.04167l5.46875 3.64584z" fill="#8295F5"/> <path d="M3.53125 5.76042c0.02083-0.03125 0.03125-0.0625 0.05208-0.09375 0.16667-0.3125 0.39584-0.55209 0.69792-0.72917l5.80208-3.5625c0.33334-0.20833 0.69792-0.3125 1.08334-0.30208 0.38541 0 0.75 0.10416 1.07291 0.33333l3.57292 2.4375c0.26042 0.17708 0.45833 0.39583 0.60417 0.66667l-7.61459 4.76041v0.01042l-5.27083-3.52083z" fill="#FF933B"/>',
        ],
      })
    var i = l("on57"),
      r = l("HOLv"),
      d = l("a6Zv"),
      u = l("RG28")
    function h(e) {
      let t,
        l,
        a,
        h = (0, n.c)(9),
        { name: p } = e,
        g = (0, d.Y)()
      if (h[0] !== g || h[1] !== p) {
        l = Symbol.for("react.early_return_sentinel")
        e: {
          if (null == (t = p ? u.c.get(p) : void 0)) {
            let e,
              t = g ? s : c
            ;(h[4] !== t
              ? ((e = (0, o.jsx)(r.I, { asset: t, className: "shrink-0" })), (h[4] = t), (h[5] = e))
              : (e = h[5]),
              (l = e))
            break e
          }
          if (null != t.asset) {
            l = (0, o.jsx)(r.I, { asset: t.asset, className: (0, i.A)("shrink-0", t.color), focusable: "false" })
            break e
          }
        }
        ;((h[0] = g), (h[1] = p), (h[2] = t), (h[3] = l))
      } else ((t = h[2]), (l = h[3]))
      if (l !== Symbol.for("react.early_return_sentinel")) return l
      let x = t.icon
      return (
        h[6] !== x || h[7] !== t.color
          ? ((a = (0, o.jsx)(x, { className: t.color })), (h[6] = x), (h[7] = t.color), (h[8] = a))
          : (a = h[8]),
        a
      )
    }
  },
  RG28(e, t, l) {
    l.d(t, { c: () => p })
    var o = l("vnpO"),
      n = l("xvF4")
    let a = (0, n.a)({
      name: "deep-research-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.803589, y: 1.823486, width: 16.460106, height: 16.341309 },
        visualBounds: { x: 1.803589, y: 1.823486, width: 16.460106, height: 16.341309 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.803589, y: 1.823486, width: 16.460106, height: 16.341309 },
        center: { x: 10.033642, y: 9.994141 },
        insets: { top: 1.823486, right: 1.736305, bottom: 1.835205, left: 1.803589 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 10.033642, y: 9.994141 },
          foreground: { x: 10.033642, y: 9.994141 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path fill-rule="evenodd" clip-rule="evenodd" d="M13.67188 1.9375c1.125-0.39062 2.35937 0.21875 2.75 1.34375l1.71875 5.04688c0.39062 1.14062-0.20313 2.35937-1.34375 2.75l-1.09375 0.375c-0.82813 0.29687-1.70313 0.04687-2.26563-0.54688l-0.98437 0.25c0 0.03125 0.01562 0.04688 0.01562 0.0625 0.375 1.09375 0.03125 2.25-0.78125 2.96875l2.20313 2.90625c0.23437 0.29688 0.17187 0.71875-0.125 0.9375-0.28125 0.21875-0.70313 0.15625-0.92188-0.125l-2.35937-3.10937c-0.34375 0.07812-0.67188 0.07812-0.98438 0.04687l-2.32812 3.0625c-0.21875 0.28125-0.64063 0.34375-0.9375 0.125-0.28125-0.21875-0.34375-0.64062-0.125-0.9375l2.10937-2.78125c-0.42187-0.3125-0.75-0.76562-0.9375-1.29687-0.0625-0.17188-0.09375-0.34375-0.125-0.5l-2.3125 0.59375c-1 0.25-2.04687-0.3125-2.375-1.29688l-0.5625-1.60937c-0.32812-0.98438 0.14063-2.0625 1.09375-2.48438l8.10938-3.51562c0.0625-0.84375 0.60937-1.59375 1.45312-1.89063l1.10938-0.375zM11.21875 11.65625c-0.25-0.73437-1.0625-1.14062-1.79687-0.875-0.75 0.25-1.14063 1.0625-0.89063 1.79688 0.25 0.73437 1.0625 1.14062 1.79688 0.875 0.75-0.25 1.14062-1.04688 0.89062-1.79688zM3.53125 8.9375c-0.3125 0.14063-0.46875 0.5-0.35937 0.82813l0.54687 1.625c0.125 0.32812 0.46875 0.51562 0.79688 0.42187l2.8125-0.71875c0.28125-0.71875 0.875-1.3125 1.65625-1.57812 0.9375-0.3125 1.92187-0.10938 2.64062 0.48437l1.17188-0.29687-1.42188-4.17188-7.84375 3.40625zM15.15625 3.71875c-0.14062-0.4375-0.625-0.67187-1.0625-0.51562l-1.09375 0.375c-0.4375 0.15625-0.67187 0.625-0.53125 1.0625l1.73438 5.04687c0.15625 0.4375 0.625 0.65625 1.0625 0.51563l1.10937-0.375c0.4375-0.15625 0.65625-0.625 0.51563-1.0625l-1.73438-5.04688z" fill="currentColor"/>',
      ],
    })
    var s = l("eVXa"),
      c = l("PpLC"),
      i = l("MmLl")
    let r = (0, n.a)({
      name: "map-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.834961, y: 2.736328, width: 16.330078, height: 14.526367 },
        visualBounds: { x: 1.834961, y: 2.736328, width: 16.330078, height: 14.526367 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.834961, y: 2.736328, width: 16.330078, height: 14.526367 },
        center: { x: 10, y: 9.999512 },
        insets: { top: 2.736328, right: 1.834961, bottom: 2.737305, left: 1.834961 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 10, y: 9.999512 }, foreground: { x: 10, y: 9.999512 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M11.89063 2.82813c0.39062-0.125 0.82812-0.125 1.21875 0l3.73437 1.25c0.78125 0.26562 1.32813 1 1.32813 1.82812v9c0 1.32813-1.29688 2.25-2.54688 1.82813l-2.9375-0.96875c-0.125-0.04688-0.25-0.04688-0.375 0l-4.20312 1.39062c-0.39063 0.14063-0.82813 0.14063-1.21875 0l-3.73438-1.23437c-0.78125-0.26563-1.32812-1-1.32812-1.82813v-9c0-1.32812 1.29687-2.25 2.54687-1.84375l2.9375 0.98438c0.125 0.04687 0.25 0.04687 0.375 0l4.20313-1.40625zM3.95313 4.51563c-0.39063-0.125-0.78125 0.15625-0.78125 0.57812v9c0 0.25 0.15625 0.48438 0.40625 0.5625l3.25 1.09375v-10.26562l-2.875-0.96875zM8.17188 5.48438v10.26562l3.65625-1.23437v-10.26563l-3.65625 1.23438zM13.17188 14.51563l2.875 0.96875c0.39062 0.125 0.78125-0.17188 0.78125-0.57813v-9c0-0.25-0.15625-0.48437-0.40625-0.5625l-3.25-1.09375v10.26563z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var d = l("LhfU"),
      u = l("H5Qk"),
      h = l("bVeK")
    let p = new Map(
      Object.entries({
        bolt: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.bolt", defaultMessage: "Lightning" }),
          icon: h.o1J,
          color: "text-orange",
        },
        chart: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.chart", defaultMessage: "Chart" }),
          icon: h.sBI,
          color: "text-green",
        },
        chat: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.chat", defaultMessage: "Chat" }),
          icon: h.VhP,
          color: "text-blue",
        },
        code: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.code", defaultMessage: "Code" }),
          icon: h.u1Q,
          color: "text-purple",
        },
        cursor: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.cursor", defaultMessage: "Cursor" }),
          icon: h.cW$,
          color: "text-blue",
        },
        heart: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.heart", defaultMessage: "Heart" }),
          icon: h.BaQ,
          color: "text-red",
        },
        hierarchy: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.hierarchy", defaultMessage: "Hierarchy" }),
          icon: h.Evk,
          color: "text-blue",
        },
        pen: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.pen", defaultMessage: "Pen" }),
          icon: h.aRI,
          color: "text-purple",
        },
        radar: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.radar", defaultMessage: "Radar" }),
          icon: h.ysX,
          color: "text-green",
        },
        search: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.search", defaultMessage: "Search" }),
          icon: h.zcw,
          color: "text-blue",
        },
        lightbulb: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.lightbulb", defaultMessage: "Light bulb" }),
          icon: h.ufP,
          color: "text-orange",
        },
        bubble: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.bubble", defaultMessage: "Speech bubble" }),
          icon: h.VhP,
          color: "text-blue",
        },
        "bubble-on-bubble": {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.bubble-on-bubble", defaultMessage: "Conversation" }),
          icon: h.oMj,
          color: "text-blue",
        },
        person: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.person", defaultMessage: "Person" }),
          icon: h.CVn,
          color: "text-blue",
        },
        "text-bubble-figure": {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.text-bubble-figure", defaultMessage: "Text message" }),
          icon: h.izo,
          color: "text-blue",
        },
        microphone: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.microphone", defaultMessage: "Microphone" }),
          icon: h.rK5,
          color: "text-red",
        },
        audiowave: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.audiowave", defaultMessage: "Audio" }),
          icon: h.n1L,
          color: "text-red",
        },
        newspaper: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.newspaper", defaultMessage: "Newspaper" }),
          asset: d._,
          color: "text-purple",
        },
        envelope: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.envelope", defaultMessage: "Envelope" }),
          icon: h.VDi,
          color: "text-blue",
        },
        paperclip: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.paperclip", defaultMessage: "Paperclip" }),
          icon: h.rjw,
          color: "text-blue",
        },
        "paint-palette": {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.paint-palette", defaultMessage: "Paint palette" }),
          icon: h.UpC,
          color: "text-pink",
        },
        media: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.media", defaultMessage: "Photo" }),
          icon: h.pYT,
          color: "text-pink",
        },
        "color-swatches": {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.color-swatches", defaultMessage: "Colors" }),
          icon: h.UpC,
          color: "text-pink",
        },
        presentation: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.presentation", defaultMessage: "Presentation" }),
          icon: h.jXf,
          color: "text-orange",
        },
        "file-video": {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.file-video", defaultMessage: "Video" }),
          icon: h.Tv9,
          color: "text-pink",
        },
        "book-open": {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.book-open", defaultMessage: "Book" }),
          icon: h.AcO,
          color: "text-blue",
        },
        notepad: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.notepad", defaultMessage: "Notebook" }),
          icon: h.Sh$,
          color: "text-purple",
        },
        calendar: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.calendar", defaultMessage: "Calendar" }),
          icon: h.h8o,
          color: "text-red",
        },
        briefcase: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.briefcase", defaultMessage: "Briefcase" }),
          icon: h.c8T,
          color: "text-green",
        },
        "credit-card": {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.credit-card", defaultMessage: "Credit card" }),
          icon: h.Y5G,
          color: "text-green",
        },
        calculator: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.calculator", defaultMessage: "Calculator" }),
          asset: o.v,
          color: "text-green",
        },
        checklist: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.checklist", defaultMessage: "Checklist" }),
          asset: i.I,
          color: "text-green",
        },
        summary: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.summary", defaultMessage: "Summary" }),
          asset: c.V,
          color: "text-purple",
        },
        "document-search": {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.document-search", defaultMessage: "Document search" }),
          asset: s.a,
          color: "text-blue",
        },
        "components-window": {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.components-window", defaultMessage: "Components" }),
          icon: h.MhR,
          color: "text-purple",
        },
        terminal: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.terminal", defaultMessage: "Terminal" }),
          icon: h.h3q,
          color: "text-purple",
        },
        gear: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.gear", defaultMessage: "Settings" }),
          icon: h.IR,
          color: "text-blue",
        },
        map: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.map", defaultMessage: "Map" }),
          asset: r,
          color: "text-green",
        },
        "map-pin": {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.map-pin", defaultMessage: "Map pin" }),
          icon: h.vP7,
          color: "text-red",
        },
        pointer: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.pointer", defaultMessage: "Pointer" }),
          icon: h.cW$,
          color: "text-blue",
        },
        "deep-research": {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.deep-research", defaultMessage: "Research" }),
          asset: a,
          color: "text-blue",
        },
        globe: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.globe", defaultMessage: "Globe" }),
          icon: h.cfl,
          color: "text-blue",
        },
        flask: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.flask", defaultMessage: "Flask" }),
          icon: h.qPR,
          color: "text-green",
        },
        toolbox: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.toolbox", defaultMessage: "Tools" }),
          icon: h.IW0,
          color: "text-orange",
        },
        puzzle: {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.puzzle", defaultMessage: "Puzzle" }),
          icon: h.HUG,
          color: "text-purple",
        },
        "game-controller": {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.game-controller", defaultMessage: "Game controller" }),
          icon: h.HUG,
          color: "text-purple",
        },
        "star-bookmark": {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.star-bookmark", defaultMessage: "Star" }),
          icon: h.YTp,
          color: "text-orange",
        },
        "heart-text-clipboard": {
          label: (0, u.zR)({ id: "workspaceAgents.skillIcon.heart-text-clipboard", defaultMessage: "Care" }),
          icon: h.BaQ,
          color: "text-red",
        },
      }),
    )
  },
  vnpO(e, t, l) {
    let o = (0, l("xvF4").a)({
      name: "calculator-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 3.084961, y: 2.251465, width: 13.830078, height: 15.49707 },
        visualBounds: { x: 3.084961, y: 2.251465, width: 13.830078, height: 15.49707 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 3.084961, y: 2.251465, width: 13.830078, height: 15.49707 },
        center: { x: 10, y: 10 },
        insets: { top: 2.251465, right: 3.084961, bottom: 2.251465, left: 3.084961 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 10, y: 10 }, foreground: { x: 10, y: 10 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M7.90625 10.39063c0 0.53125-0.4375 0.98437-0.98437 0.98437-0.54688 0-0.98438-0.45312-0.98438-0.98437 0-0.54688 0.4375-1 0.98438-1 0.54687 0 0.98437 0.45312 0.98437 1z" fill="currentColor"/> <path d="M11.21875 10.39063c0 0.53125-0.4375 0.98437-0.98437 0.98437-0.54688 0-0.98438-0.45312-0.98438-0.98437 0-0.54688 0.4375-1 0.98438-1 0.54687 0 0.98437 0.45312 0.98437 1z" fill="currentColor"/> <path d="M7.90625 13.32813c0 0.54687-0.4375 0.98437-0.98437 0.98437-0.54688 0-0.98438-0.4375-0.98438-0.98437 0-0.54688 0.4375-0.98438 0.98438-0.98438 0.54687 0 0.98437 0.4375 0.98437 0.98438z" fill="currentColor"/> <path d="M11.21875 13.32813c0 0.54687-0.4375 0.98437-0.98437 0.98437-0.54688 0-0.98438-0.4375-0.98438-0.98437 0-0.54688 0.4375-0.98438 0.98438-0.98438 0.54687 0 0.98437 0.4375 0.98437 0.98438z" fill="currentColor"/> <path d="M15.57813 6.65625c0-0.67187 0-1.125-0.01563-1.48437-0.03125-0.34375-0.09375-0.53125-0.15625-0.67188-0.15625-0.32812-0.42187-0.57812-0.73437-0.73437-0.14063-0.07813-0.32813-0.125-0.67188-0.15625-0.35937-0.03125-0.8125-0.03125-1.48437-0.03125h-5.03125c-0.67188 0-1.125 0-1.48438 0.03125-0.34375 0.03125-0.53125 0.07812-0.67187 0.15625-0.3125 0.15625-0.57813 0.40625-0.73438 0.73437-0.0625 0.14063-0.125 0.32813-0.15625 0.67188-0.01562 0.35937-0.01562 0.8125-0.01562 1.48437v6.6875c0 0.67188 0 1.125 0.01562 1.48438 0.03125 0.34375 0.09375 0.54687 0.15625 0.67187 0.15625 0.32813 0.42188 0.57813 0.73438 0.73438 0.14062 0.07812 0.32812 0.125 0.67187 0.15625 0.35938 0.03125 0.8125 0.03125 1.48438 0.03125h5.03125c0.67187 0 1.125 0 1.48437-0.03125 0.34375-0.03125 0.53125-0.07813 0.67188-0.15625 0.3125-0.15625 0.57812-0.40625 0.73437-0.73438 0.0625-0.125 0.125-0.32812 0.15625-0.67187 0.01563-0.35938 0.01563-0.8125 0.01563-1.48438v-6.6875zM16.92188 13.34375c0 0.65625 0 1.17188-0.04688 1.59375-0.03125 0.42188-0.10937 0.8125-0.28125 1.17188-0.29687 0.5625-0.75 1.03125-1.3125 1.3125-0.35937 0.1875-0.75 0.25-1.17187 0.29687-0.42188 0.03125-0.95313 0.03125-1.59375 0.03125h-5.03125c-0.64063 0-1.17188 0-1.59375-0.03125-0.42188-0.04687-0.8125-0.10937-1.17188-0.29687-0.5625-0.28125-1.01562-0.75-1.3125-1.3125-0.17187-0.35938-0.25-0.75-0.28125-1.17188-0.04687-0.42187-0.04687-0.9375-0.04687-1.59375v-6.6875c0-0.65625 0-1.17187 0.04687-1.59375 0.03125-0.42187 0.10938-0.8125 0.28125-1.17187 0.29688-0.5625 0.75-1.03125 1.3125-1.3125 0.35938-0.1875 0.75-0.25 1.17188-0.29688 0.42187-0.03125 0.95312-0.03125 1.59375-0.03125h5.03125c0.64062 0 1.17187 0 1.59375 0.03125 0.42187 0.04688 0.8125 0.10938 1.17187 0.29688 0.5625 0.28125 1.01563 0.75 1.3125 1.3125 0.17188 0.35937 0.25 0.75 0.28125 1.17187 0.04688 0.42188 0.04688 0.9375 0.04688 1.59375v6.6875z" fill="currentColor"/> <path d="M12.73438 13.54688v-3.34375c0-0.35938 0.29687-0.65625 0.65625-0.65625 0.375 0 0.67187 0.29687 0.67187 0.65625v3.34375c0 0.35937-0.29687 0.65625-0.67187 0.65625-0.35938 0-0.65625-0.29688-0.65625-0.65625z" fill="currentColor"/> <path d="M12.85938 6c0.35937 0 0.65625 0.29688 0.65625 0.67188 0 0.35937-0.29688 0.65625-0.65625 0.65625h-5.70313c-0.375 0-0.67187-0.29688-0.67187-0.65625 0-0.375 0.29687-0.67188 0.67187-0.67188h5.70313z" fill="currentColor"/>',
      ],
    })
    l.d(t, {}, { v: o })
  },
  eVXa(e, t, l) {
    let o = (0, l("xvF4").a)({
      name: "document-badge-magnifyingglass-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 3.016602, y: 2.251465, width: 15.150635, height: 16.775635 },
        visualBounds: { x: 3.016602, y: 2.251465, width: 15.150635, height: 16.775635 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 3.016602, y: 2.251465, width: 15.150635, height: 16.775635 },
        center: { x: 10.59192, y: 10.639283 },
        insets: { top: 2.251465, right: 1.832763, bottom: 0.9729, left: 3.016602 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 10.59192, y: 10.639283 },
          foreground: { x: 10.59192, y: 10.639283 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M13.59375 11c1.89063 0 3.42188 1.53125 3.42188 3.4375 0 0.70313-0.20313 1.375-0.57813 1.92188l1.53125 1.53125c0.26563 0.26562 0.26563 0.6875 0 0.9375-0.25 0.26562-0.67187 0.26562-0.9375 0l-1.54687-1.53125c-0.53125 0.35937-1.1875 0.57812-1.89063 0.57812-1.90625 0-3.4375-1.54687-3.4375-3.4375 0-1.90625 1.53125-3.4375 3.4375-3.4375zM13.59375 12.32813c-1.17187 0-2.10937 0.9375-2.10937 2.10937 0 1.15625 0.9375 2.10938 2.10937 2.10938 1.15625 0 2.09375-0.95313 2.09375-2.10938 0-1.17187-0.9375-2.10937-2.09375-2.10937z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M11.8125 2.25c0.84375 0 1.64063 0.32813 2.23438 0.92188l1.875 1.875c0.59375 0.59375 0.92187 1.40625 0.92187 2.23437v1.79688c0 0.375-0.29687 0.67187-0.65625 0.67187-0.375 0-0.67187-0.29687-0.67187-0.67187v-0.5h-2.09375c-1.29688 0-2.34375-1.04688-2.34375-2.32813v-2.67187h-4.89063c-1.01562 0-1.84375 0.82812-1.84375 1.84375v9.15625c0 1.01562 0.82813 1.84375 1.84375 1.84375h2c0.35938 0 0.65625 0.29687 0.65625 0.65625 0 0.375-0.29687 0.67187-0.65625 0.67187h-2c-1.75 0-3.17187-1.42187-3.17187-3.17187v-9.15625c0-1.75 1.42187-3.17188 3.17187-3.17188h5.625zM12.42188 6.25c0 0.54688 0.4375 1 1 1h2.09375c-0.01563-0.46875-0.20313-0.92187-0.53125-1.26562l-1.875-1.85938c-0.20313-0.20312-0.4375-0.34375-0.6875-0.4375v2.5625z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    l.d(t, {}, { a: o })
  },
  PpLC(e, t, l) {
    let o = (0, l("xvF4").a)({
      name: "document-text-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 3.084961, y: 2.251953, width: 13.830078, height: 15.49707 },
        visualBounds: { x: 3.084961, y: 2.251953, width: 13.830078, height: 15.49707 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 3.084961, y: 2.251953, width: 13.830078, height: 15.49707 },
        center: { x: 10, y: 10.000488 },
        insets: { top: 2.251953, right: 3.084961, bottom: 2.250977, left: 3.084961 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 10, y: 10.000488 }, foreground: { x: 10, y: 10.000488 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M12.5 12.67188c0.375 0 0.67188 0.29687 0.67188 0.65625 0 0.375-0.29688 0.67187-0.67188 0.67187h-5c-0.375 0-0.67187-0.29687-0.67187-0.67187 0-0.35938 0.29687-0.65625 0.67187-0.65625h5z" fill="currentColor"/> <path d="M10.82813 9.32813c0.375 0 0.67187 0.29687 0.67187 0.67187 0 0.375-0.29687 0.67188-0.67187 0.67188h-3.32813c-0.375 0-0.67187-0.29688-0.67187-0.67188 0-0.375 0.29687-0.67187 0.67187-0.67187h3.32813z" fill="currentColor"/> <path d="M11.875 2.25c0.84375 0 1.65625 0.32813 2.25 0.92188l1.85938 1.875c0.59375 0.59375 0.9375 1.40625 0.9375 2.23437v7.29688c0 1.75-1.42188 3.17187-3.17188 3.17187h-7.5c-1.75 0-3.17187-1.42187-3.17187-3.17187v-9.15625c0-1.75 1.42187-3.17188 3.17187-3.17188h5.625zM6.25 3.57813c-1.01562 0-1.82812 0.82812-1.82812 1.84375v9.15625c0 1.01562 0.8125 1.84375 1.82812 1.84375h7.5c1.01563 0 1.82813-0.82813 1.82813-1.84375v-6h-2.25c-1.28125 0-2.32813-1.04688-2.32813-2.32813v-2.67187h-4.75zM12.32813 6.25c0 0.54688 0.45312 1 1 1h2.25c0-0.46875-0.1875-0.92187-0.53125-1.26562l-1.875-1.85938c-0.23438-0.23437-0.51563-0.40625-0.84375-0.48437v2.60937z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    l.d(t, {}, { V: o })
  },
  MmLl(e, t, l) {
    let o = (0, l("xvF4").a)({
      name: "list-checkmark-circle-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.697998, y: 2.705078, width: 16.467773, height: 14.626953 },
        visualBounds: { x: 1.697998, y: 2.705078, width: 16.467773, height: 14.626953 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.697998, y: 2.705078, width: 16.467773, height: 14.626953 },
        center: { x: 9.931885, y: 10.018555 },
        insets: { top: 2.705078, right: 1.834229, bottom: 2.667969, left: 1.697998 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 9.931885, y: 10.018555 },
          foreground: { x: 9.931885, y: 10.018555 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M4.89063 10.95313c1.76562 0 3.1875 1.42187 3.1875 3.1875 0 1.76562-1.42188 3.1875-3.1875 3.1875-1.76563 0-3.1875-1.42188-3.1875-3.1875 0-1.76563 1.42187-3.1875 3.1875-3.1875zM4.89063 12.28125c-1.03125 0-1.85938 0.82813-1.85938 1.85938 0 1.03125 0.82813 1.85937 1.85938 1.85937 1.03125 0 1.85937-0.82812 1.85937-1.85937 0-1.03125-0.82812-1.85938-1.85937-1.85938z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M17.5 13.51563c0.375 0 0.67188 0.29687 0.67188 0.65625 0 0.375-0.29688 0.67187-0.67188 0.67187h-6.67187c-0.35938 0-0.65625-0.29687-0.65625-0.67187 0-0.35938 0.29687-0.65625 0.65625-0.65625h6.67187z" fill="currentColor"/> <path d="M6.84375 3.03125c0.1875-0.3125 0.59375-0.42187 0.90625-0.23437 0.28125 0.17187 0.39063 0.5 0.29688 0.79687l-0.0625 0.125 0 0c0 0 0 0 0 0-0.01563 0-0.01563 0.01563-0.01563 0.03125-0.01562 0.01563-0.03125 0.04688-0.0625 0.07813-0.03125 0.07812-0.10937 0.17187-0.1875 0.3125-0.15625 0.26562-0.39062 0.64062-0.65625 1.09375-0.54687 0.875-1.23437 2-1.875 3-0.3125 0.5-1.03125 0.5625-1.4375 0.125l-1.64062-1.76563c-0.25-0.26562-0.25-0.6875 0.03125-0.9375 0.26562-0.25 0.6875-0.23437 0.9375 0.03125l1.28125 1.375c0.54687-0.85937 1.10937-1.78125 1.5625-2.53125 0.26562-0.4375 0.5-0.8125 0.65625-1.07812 0.09375-0.14063 0.15625-0.23438 0.20312-0.3125 0.01563-0.03125 0.03125-0.0625 0.04688-0.07813 0-0.01562 0-0.01562 0.01562-0.03125 0 0 0 0 0 0l0 0z" fill="currentColor"/> <path d="M17.5 5.17188c0.375 0 0.67188 0.29687 0.67188 0.65625 0 0.375-0.29688 0.67187-0.67188 0.67187h-6.67187c-0.35938 0-0.65625-0.29687-0.65625-0.67187 0-0.35938 0.29687-0.65625 0.65625-0.65625h6.67187z" fill="currentColor"/>',
      ],
    })
    l.d(t, {}, { I: o })
  },
  LhfU(e, t, l) {
    let o = (0, l("xvF4").a)({
      name: "newspaper-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.834961, y: 2.668213, width: 16.330078, height: 14.663086 },
        visualBounds: { x: 1.834961, y: 2.668213, width: 16.330078, height: 14.663086 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.834961, y: 2.668213, width: 16.330078, height: 14.663086 },
        center: { x: 10, y: 9.999756 },
        insets: { top: 2.668213, right: 1.834961, bottom: 2.668701, left: 1.834961 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 10, y: 9.999756 }, foreground: { x: 10, y: 9.999756 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M14.17188 12.67188c0.35937 0 0.65625 0.29687 0.65625 0.65625 0 0.375-0.29688 0.67187-0.65625 0.67187h-8.34375c-0.35938 0-0.65625-0.29687-0.65625-0.67187 0-0.35938 0.29687-0.65625 0.65625-0.65625h8.34375z" fill="currentColor"/> <path d="M8.75 6c0.59375 0 1.07813 0.48438 1.07813 1.07813v2.5c0 0.60937-0.48438 1.09375-1.07813 1.09375h-2.5c-0.59375 0-1.07812-0.48438-1.07812-1.09375v-2.5c0-0.59375 0.48437-1.07813 1.07812-1.07813h2.5zM6.5 9.32813h2v-2h-2v2z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M14.17188 9.32813c0.35937 0 0.65625 0.3125 0.65625 0.67187 0 0.375-0.29688 0.67188-0.65625 0.67188h-2.09375c-0.35938 0-0.65625-0.29688-0.65625-0.67188 0-0.35937 0.29687-0.67187 0.65625-0.67187h2.09375z" fill="currentColor"/> <path d="M14.17188 6c0.35937 0 0.65625 0.29688 0.65625 0.67188 0 0.35937-0.29688 0.65625-0.65625 0.65625h-2.09375c-0.35938 0-0.65625-0.29688-0.65625-0.65625 0-0.375 0.29687-0.67188 0.65625-0.67188h2.09375z" fill="currentColor"/> <path d="M15.17188 2.67188c1.65625 0 3 1.34375 3 3v8.65625c0 1.65625-1.34375 3-3 3h-10.34375c-1.65625 0-3-1.34375-3-3v-8.65625c0-1.65625 1.34375-3 3-3h10.34375zM4.82813 4c-0.92188 0-1.65625 0.75-1.65625 1.67188v8.65625c0 0.92187 0.73437 1.67187 1.65625 1.67187h10.34375c0.92187 0 1.65625-0.75 1.65625-1.67187v-8.65625c0-0.92188-0.73438-1.67188-1.65625-1.67188h-10.34375z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    l.d(t, {}, { _: o })
  },
}
//# sourceMappingURL=111761.e04eb6e7f6.js.map
