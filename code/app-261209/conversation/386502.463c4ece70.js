export const __rspack_esm_ids = [386502]
export const __webpack_modules__ = {
  tOYk(e, t, n) {
    var a,
      r =
        (((a = {}).CHATGPT_SHARE_PROMPT_EDITED_FIELD_UNSPECIFIED = "CHATGPT_SHARE_PROMPT_EDITED_FIELD_UNSPECIFIED"),
        (a.CHATGPT_SHARE_PROMPT_EDITED_FIELD_PROMPT = "CHATGPT_SHARE_PROMPT_EDITED_FIELD_PROMPT"),
        (a.CHATGPT_SHARE_PROMPT_EDITED_FIELD_TITLE = "CHATGPT_SHARE_PROMPT_EDITED_FIELD_TITLE"),
        (a.UNRECOGNIZED = "UNRECOGNIZED"),
        a)
    n.d(
      t,
      {},
      {
        AV: { $type: "protobuf_analytics_events.v1.ChatgptSharePromptEdited" },
        bX: { $type: "protobuf_analytics_events.v1.ChatgptSharePromptLinkLanded" },
        es: r,
        m3: { $type: "protobuf_analytics_events.v1.ChatgptSharePromptLinkSubmitted" },
      },
    )
  },
  OuPJ(e, t, n) {
    let a = {
      document: ["document", "google-docs"],
      presentation: ["presentation", "google-slides"],
      spreadsheet: ["spreadsheet", "google-sheets"],
      site: ["site"],
    }
    function r(e) {
      return a[e]
    }
    n.d(
      t,
      {},
      {
        AH: function (e) {
          switch (e) {
            case "documents":
            case "documents-router":
            case "documents-router@openai-curated-remote":
            case "documents@openai-primary-runtime":
            case "connector_openai_documents":
            case "google-docs":
              return "document"
            case "presentations":
            case "presentations-router":
            case "presentations-router@openai-curated-remote":
            case "presentations@openai-primary-runtime":
            case "connector_openai_presentations":
            case "google-slides":
              return "presentation"
            case "spreadsheets":
            case "spreadsheets-router":
            case "spreadsheets-router@openai-curated-remote":
            case "spreadsheets@openai-primary-runtime":
            case "connector_openai_spreadsheets":
            case "google-sheets":
              return "spreadsheet"
            default:
              return null
          }
        },
        C$: function (e, t) {
          return e.filter((e) => t.includes(e.type))
        },
        IP: function (e, t) {
          let n = r(t),
            a = new Set()
          return e
            .filter(({ template: e, enabled: t }) => !(!t || !n.includes(e.type) || a.has(e.id)) && (a.add(e.id), !0))
            .toSorted((e, t) =>
              e.personal !== t.personal
                ? e.personal
                  ? -1
                  : 1
                : (e.personal && (t.template.createdAt ?? -1 / 0) - (e.template.createdAt ?? -1 / 0)) || 0,
            )
            .map(({ template: e }) => e)
        },
        K$: function e(t) {
          return "string" == typeof t ? "document" === t || "google-docs" === t : t.length > 0 && t.every(e)
        },
        Zk: function (e) {
          return Object.entries(a).find((t) => t[1].some((t) => t === e))?.[0] ?? null
        },
        qt: r,
      },
    )
  },
  DDpB(e, t, n) {
    n.d(t, { u: () => k })
    var a = n("alUj"),
      r = n("niyd"),
      l = n("fo2r"),
      o = n("AApV"),
      i = n("Uokk"),
      s = n("q3HK"),
      d = n("ygO2"),
      c = n("FrrB"),
      u = n("OWtl"),
      f = n("IO5C"),
      g = n("moHC"),
      p = n("kjzf"),
      m = n("x1Sp"),
      h = n("SPnB"),
      v = n("OFP1"),
      y = n("YJm0"),
      x = n("yGJW"),
      _ = n("v2mk"),
      b = n("D015"),
      w = n("ChYf"),
      C = n("w5lF"),
      I = n("eShZ")
    function M(e) {
      if (!(e instanceof I.FetchError)) return { clientErrorType: "client_error" }
      let t = e.diagnosticError instanceof C.rX ? e.diagnosticError : void 0
      return {
        clientErrorType: "invalid_json_response" === e.errorCode ? "invalid_json_response" : "request_failed",
        errorCode: C.m.parse(e.errorCode ?? t?.code),
        statusCode: (0, b.At)(e.responseStatus),
        isNetworkError: "network" === e.errorKind,
        ...(0, C.gT)(t),
        ...e.requestDiagnostics,
      }
    }
    let S = (0, l.vP)(u.u, null),
      E = (0, l.SZ)(
        u.u,
        ({ scope: e }) => T(e),
        ({ scope: e, get: t, set: n }) => {
          t(h.PO)
          let a = T(e)
          return (
            n(a),
            e.queryClient.getQueryCache().subscribe((t) => {
              ;("added" === t.type || "updated" === t.type || "removed" === t.type) &&
                a.keys.some((e) => (0, p.MK)({ queryKey: e, exact: !0 }, t.query)) &&
                n(T(e))
            })
          )
        },
      )
    function T(e) {
      let { authenticatedAccountId: t } = e.get(h.PO),
        n = e.query.snapshot(y.f, t),
        a = null == t ? void 0 : e.query.snapshot(v.Jk, t)
      return {
        keys: [n.queryKey, ...(null == a ? [] : [a.queryKey])],
        inventory: e.queryClient.getQueryState(n.queryKey),
        settings: null == a ? void 0 : e.queryClient.getQueryState(a.queryKey),
      }
    }
    function A() {
      let e,
        t = (0, r.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(d.$, {
              color: "primary",
              size: "recoveryAction",
              onClick: P,
              children: (0, a.jsx)(i.A, { id: "home.accountAccessError.reload", defaultMessage: "Reload" }),
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    function P() {
      return window.location.reload()
    }
    function j() {
      let e,
        t = (0, r.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(i.A, {
              id: "home.accountAccessError.description",
              defaultMessage: "Try reloading, or sign out and sign in again",
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    function k(e) {
      let t,
        n,
        s,
        p,
        b,
        C,
        I = (0, r.c)(8),
        { presentationId: P } = e,
        k = void 0 === P ? "home_account_access_error" : P,
        R = (0, l.gh)(u.u),
        D = (0, o.useRef)(!1)
      return (
        I[0] !== k || I[1] !== R
          ? ((t = () =>
              R.watch((e) => {
                let t,
                  { get: n } = e,
                  a = n(x.YV),
                  r = n(h.PO),
                  l = n(m.A, { accountId: r.authenticatedAccountId, userId: r.authenticatedUserId ?? null })
                if (n(l.isPending$)) return
                n(E)
                let { inventory: o, settings: i } = T(R)
                if (a === x.Cg) return
                let s = (function (e) {
                    let t = e.get(h.PO)
                    if (t.authLoading) return { errorReason: "auth_loading" }
                    if ("chatgpt" !== t.authMethod) return { errorReason: "not_chatgpt_auth" }
                    if (!t.hasChatGptToken) return { errorReason: "missing_token" }
                    let n = t.authenticatedAccountId
                    if (null == n) return { errorReason: "missing_account_identity" }
                    let a = e.query.snapshot(y.f, n),
                      r = e.queryClient.getQueryState(a.queryKey)
                    if (r?.status === "error") return { errorReason: "account_inventory_failed", ...M(r.error) }
                    if (r?.status === "pending") return { errorReason: "account_inventory_pending" }
                    let l = a.getData()
                    if (null == l) return { errorReason: "account_inventory_unavailable" }
                    let o = l.account_ordering.map((e) => l.accounts[e]).find((e) => e?.account.account_id === n)
                    if (null == o)
                      return {
                        errorReason:
                          0 === l.account_ordering.length ? "account_inventory_empty" : "selected_account_missing",
                      }
                    if (!1 === o.can_access_with_session) return { errorReason: "session_access_denied" }
                    if (o.account.is_deactivated) return { errorReason: "account_deactivated" }
                    let i = e.get(h.m0)
                    if ("denied" === i.status && !("debugOverride" in i))
                      return { errorReason: `chat_access_${i.reason}` }
                    let s = e.get(v.lN)
                    if ("error" === s.status && "workspace-settings" === s.source) {
                      let t = e.query.getOptions(v.Jk, n)
                      return {
                        errorReason: "workspace_settings_failed",
                        ...M(e.queryClient.getQueryState(t.queryKey)?.error),
                      }
                    }
                    return {
                      errorReason: e.get(w.G, { name: "chatgpt" }).isLoading
                        ? "chat_capability_pending"
                        : "chat_capability_unavailable",
                    }
                  })(e),
                  d = s.errorReason
                "account_inventory_failed" === d && o?.status === "error"
                  ? (t = o)
                  : "workspace_settings_failed" === d && i?.status === "error" && (t = i)
                let c = (0, _.E)(
                  d,
                  "account_inventory_empty",
                  "selected_account_missing",
                  "session_access_denied",
                  "account_deactivated",
                )
                if (D.current && null == t && !c) return
                D.current = !0
                let u = {
                  authenticatedUserId: r.authenticatedUserId,
                  request: [
                    r.authenticatedAccountId,
                    r.userId,
                    d,
                    t?.error,
                    t?.errorUpdateCount ?? (c ? o?.dataUpdateCount : void 0),
                    t?.errorUpdatedAt ?? (c ? o?.dataUpdatedAt : void 0),
                  ],
                }
                if (null != t || c) {
                  let e = R.get(S)
                  if (
                    e?.request.every((e, t) => e === u.request[t]) &&
                    (null == e.authenticatedUserId ||
                      null == u.authenticatedUserId ||
                      e.authenticatedUserId === u.authenticatedUserId)
                  ) {
                    null == e.authenticatedUserId && null != u.authenticatedUserId && R.set(S, u)
                    return
                  }
                  R.set(S, u)
                } else R.set(S, null)
                a.logProductEvent(g.eZ, {
                  ...s,
                  surface: "CHATGPT_USER_FACING_ERROR_SURFACE_UNSPECIFIED",
                  format: "CHATGPT_USER_FACING_ERROR_FORMAT_INLINE",
                  severity: "CHATGPT_USER_FACING_ERROR_SEVERITY_ERROR",
                  errorCategory: "CHATGPT_USER_FACING_ERROR_CATEGORY_AUTHENTICATION",
                  presentationId: k,
                  operation: "resolve_account_access",
                  canRetry: !0,
                })
              })),
            (n = [R, k]),
            (I[0] = k),
            (I[1] = R),
            (I[2] = t),
            (I[3] = n))
          : ((t = I[2]), (n = I[3])),
        (0, o.useEffect)(t, n),
        I[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, a.jsx)("h1", {
              ref: f.sW,
              children: (0, a.jsx)(i.A, {
                id: "home.accountAccessError.title",
                defaultMessage: "We couldn\u2019t load your account",
              }),
            })),
            (I[4] = s))
          : (s = I[4]),
        I[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, a.jsx)("p", { role: "alert", children: (0, a.jsx)(j, {}) })),
            (b = (0, a.jsx)(A, {})),
            (I[5] = p),
            (I[6] = b))
          : ((p = I[5]), (b = I[6])),
        I[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((C = (0, a.jsx)(c.A, {
              className: "select-none",
              layout: "page",
              spacing: "default",
              title: s,
              description: p,
              actions: (0, a.jsxs)(a.Fragment, {
                children: [
                  b,
                  (0, a.jsx)(d.$, {
                    color: "secondary",
                    size: "recoveryAction",
                    onClick: U,
                    children: (0, a.jsx)(i.A, { id: "home.accountAccessError.signOut", defaultMessage: "Sign out" }),
                  }),
                ],
              }),
            })),
            (I[7] = C))
          : (C = I[7]),
        C
      )
    }
    function U() {
      return (0, s.d1)("logOut", "account_access_error")
    }
  },
  vidr(e, t, n) {
    var a = n("alUj"),
      r = n("XyTt"),
      l = n("Bbed"),
      o = n("NpNX")
    let i = (0, l._)(r.Pv, {
      errorFallback: ({ entries: e, renderSlot: t, trackVisibility: n }) =>
        null == e ? null : (t?.(e) ?? (0, a.jsx)(o.p, { entries: e, trackVisibility: n })),
    })
    n.d(t, {}, { V: i })
  },
  LpHH(e, t, n) {
    var a = n("uUv4")
    let r = {
      google: { provider: "google", pluginId: a.Q["google-drive"], actionId: "connect_google_drive" },
      microsoft: { provider: "microsoft", pluginId: a.Q.sharepoint, actionId: "connect_sharepoint" },
    }
    n.d(t, {}, { R: r })
  },
  hGHw(e, t, n) {
    var a = n("fo2r"),
      r = n("CMv2"),
      l = n("pxeg"),
      o = n("Kwur"),
      i = n("OWtl"),
      s = n("v2mk"),
      d = n("rvFo"),
      c = n("LpHH"),
      u = n("i7xo")
    let f = (0, a.vU)(i.u, (e) => {
      let t = !1 === e.includeWorkspaceStats ? (0, u.M)(e) : void 0
      return {
        queryKey: ["workspace-member-onboarding", "recommendation", e],
        ...(null == t ? {} : { initialData: t.provider, initialDataUpdatedAt: t.updatedAt }),
        queryFn: async ({ signal: t }) => {
          var n, a
          let i = await o.Request.safeGet("/aip/workspace/connector-recommendation", {
            additionalHeaders: { "ChatGPT-Account-Id": e.accountId },
            ...(!1 === e.includeWorkspaceStats ? { parameters: { query: { include_workspace_stats: !1 } } } : {}),
            signal: t,
          })
          t.throwIfAborted()
          let d =
            ((n = i),
            !1 !== (a = e.includeWorkspaceStats) && r._k.some(({ connectorId: e }) => e === n?.connector_id)
              ? c.R.google.provider
              : !1 !== a && l.zd.some(({ connectorId: e }) => e === n?.connector_id)
                ? c.R.microsoft.provider
                : (0, s.E)(n?.mx_provider, "google", "microsoft")
                  ? n.mx_provider
                  : null)
          if (!1 === e.includeWorkspaceStats) {
            if (null == d) return (0, u.M)(e)?.provider ?? null
            ;(0, u.g)(e, d)
          }
          return d
        },
        retry: !1,
        staleTime: d.D.FIVE_MINUTES,
        retryOnMount: !0,
        refetchOnMount: !0,
      }
    })
    n.d(t, {}, { Q: f })
  },
  i7xo(e, t, n) {
    var a = n("ASxG")
    let r = a.Ikc({
        accountId: a.YjP(),
        userId: a.YjP(),
        provider: a.k5n(["google", "microsoft"]),
        updatedAt: a.aig(),
      }),
      l = "codex:workspace-mx-hint:v1"
    n.d(
      t,
      {},
      {
        M: function (e) {
          try {
            let t = sessionStorage.getItem(l)
            if (null == t) return
            let n = r.safeParse(JSON.parse(t)).data
            if (n?.accountId !== e.accountId || n.userId !== e.userId) return
            let a = Date.now() - n.updatedAt
            if (a < 0 || a >= 864e5) return void sessionStorage.removeItem(l)
            return { provider: n.provider, updatedAt: n.updatedAt }
          } catch {
            return
          }
        },
        g: function (e, t) {
          try {
            let { accountId: n, userId: a } = e
            sessionStorage.setItem(l, JSON.stringify({ accountId: n, userId: a, provider: t, updatedAt: Date.now() }))
          } catch {}
        },
      },
    )
  },
  r5nL(e, t, n) {
    n.d(t, { C: () => u })
    var a = n("alUj"),
      r = n("niyd"),
      l = n("AApV"),
      o = n("TL6G"),
      i = n("bIvi"),
      s = n("v2mk"),
      d = n("s3wR"),
      c = n("e8Ti")
    function u(e) {
      let t,
        n,
        u,
        f,
        g,
        p,
        m = (0, r.c)(19),
        { children: h, getTarget: v, runCommand: y, onFindOpen: x, onFindStateChange: _ } = e,
        [b, w] = (0, l.useState)(null)
      m[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = () => {
            let e, t
            return (
              (e = 0),
              (t = null),
              {
                startCommand(n, a) {
                  if (!(0, s.d)(n, "open-find", "set-find-query", "find-next", "find-previous", "close-find")) return
                  let r = ++e
                  return (
                    (0, s.d)(n, "set-find-query", "close-find") &&
                      (t = { target: a, query: "close-find" === n.type ? "" : n.query }),
                    (n) => {
                      r === e && (w(n ? null : a), n || (t = null))
                    }
                  )
                },
                acceptState: (e, n) =>
                  (!(null != t && (0, d.U)(t.target, e)) || t.query === n.query) && ((t = null), !0),
              }
            )
          }),
          (m[0] = t))
        : (t = m[0])
      let [C] = (0, l.useState)(t)
      m[1] !== C || m[2] !== v || m[3] !== y
        ? ((n = async (e) => {
            let { command: t, ...n } = e,
              a = C.startCommand(t, n),
              r = await (0, c.q)({ ...n, command: t }, y)
            return ((0, d.U)(n, v()) && a?.("accepted" === r), r)
          }),
          (m[1] = C),
          (m[2] = v),
          (m[3] = y),
          (m[4] = n))
        : (n = m[4])
      let I = (0, i.K)(n)
      return (
        m[5] !== I || m[6] !== v || m[7] !== x
          ? ((u = (e) => {
              "open-find" === e.command.type
                ? x?.({ browserTabId: e.browserTabId, conversationId: e.conversationId })
                : (0, d.U)(e, v()) &&
                  ("find-next" === e.command.type || "find-previous" === e.command.type) &&
                  I({ browserTabId: e.browserTabId, conversationId: e.conversationId, command: e.command })
            }),
            (m[5] = I),
            (m[6] = v),
            (m[7] = x),
            (m[8] = u))
          : (u = m[8]),
        (0, o.JX)("browser-sidebar-command", u),
        m[9] !== C || m[10] !== v || m[11] !== _
          ? ((f = (e) => {
              ;(0, d.U)(e, v()) && C.acceptState(e, e.state) && _(e.state)
            }),
            (m[9] = C),
            (m[10] = v),
            (m[11] = _),
            (m[12] = f))
          : (f = m[12]),
        (0, o.JX)("browser-sidebar-find-state", f),
        m[13] !== h || m[14] !== I || m[15] !== b
          ? ((g = h({ runCommand: I, find: { failedTarget: b } })), (m[13] = h), (m[14] = I), (m[15] = b), (m[16] = g))
          : (g = m[16]),
        m[17] !== g ? ((p = (0, a.jsx)(a.Fragment, { children: g })), (m[17] = g), (m[18] = p)) : (p = m[18]),
        p
      )
    }
  },
  NsEU(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("VsZQ"),
      o = n("Uokk"),
      i = n("nMUV"),
      s = n("AXTp"),
      d = n("yGns"),
      c = n("s3wR")
    function u(e) {
      return e.currentTarget.select()
    }
    n.d(
      t,
      {},
      {
        g: function (e) {
          let t,
            n,
            f,
            g,
            p,
            m,
            h,
            v,
            y,
            x,
            _,
            b,
            w,
            C,
            I,
            M,
            S = (0, r.c)(59),
            {
              controller: E,
              focusRequest: T,
              inputId: A,
              target: P,
              state: j,
              domainControl: k,
              onQueryChange: U,
              onClose: R,
              focusPage: D,
            } = e,
            F = (0, l.A)()
          S[0] !== E.find.failedTarget || S[1] !== P
            ? ((t = (0, c.U)(P, E.find.failedTarget)), (S[0] = E.find.failedTarget), (S[1] = P), (S[2] = t))
            : (t = S[2])
          let N = t
          S[3] !== E || S[4] !== D || S[5] !== R || S[6] !== P
            ? ((n = () => {
                ;(R(), E.runCommand({ ...P, command: { type: "close-find" } }), D())
              }),
              (S[3] = E),
              (S[4] = D),
              (S[5] = R),
              (S[6] = P),
              (S[7] = n))
            : (n = S[7])
          let O = n,
            G = j.query.length > 0
          ;(S[8] !== F
            ? ((f = F.formatMessage({ id: "codex.threadFindBar.label.browser", defaultMessage: "Find in page" })),
              (S[8] = F),
              (S[9] = f))
            : (f = S[9]),
            S[10] !== F
              ? ((g = F.formatMessage({
                  id: "codex.threadFindBar.placeholder.browser",
                  defaultMessage: "Find in page\u2026",
                })),
                (S[10] = F),
                (S[11] = g))
              : (g = S[11]),
            S[12] !== E || S[13] !== U || S[14] !== P
              ? ((p = (e) => {
                  ;(U(e), E.runCommand({ ...P, command: { type: "set-find-query", query: e } }))
                }),
                (S[12] = E),
                (S[13] = U),
                (S[14] = P),
                (S[15] = p))
              : (p = S[15]),
            S[16] !== E || S[17] !== P
              ? ((m = (e) => void E.runCommand({ ...P, command: { type: e ? "find-previous" : "find-next" } })),
                (S[16] = E),
                (S[17] = P),
                (S[18] = m))
              : (m = S[18]),
            S[19] !== O ||
            S[20] !== T ||
            S[21] !== A ||
            S[22] !== j.query ||
            S[23] !== f ||
            S[24] !== g ||
            S[25] !== p ||
            S[26] !== m
              ? ((h = (0, a.jsx)(i.rV, {
                  focusRequest: T,
                  id: A,
                  label: f,
                  placeholder: g,
                  value: j.query,
                  onChange: p,
                  onEnter: m,
                  onEscape: O,
                  onFocus: u,
                })),
                (S[19] = O),
                (S[20] = T),
                (S[21] = A),
                (S[22] = j.query),
                (S[23] = f),
                (S[24] = g),
                (S[25] = p),
                (S[26] = m),
                (S[27] = h))
              : (h = S[27]))
          let L = j.matches
          return (
            S[28] !== F
              ? ((v = F.formatMessage({ id: "codex.threadFindBar.previousResult", defaultMessage: "Previous result" })),
                (S[28] = F),
                (S[29] = v))
              : (v = S[29]),
            S[30] !== F
              ? ((y = F.formatMessage({ id: "codex.threadFindBar.nextResult", defaultMessage: "Next result" })),
                (S[30] = F),
                (S[31] = y))
              : (y = S[31]),
            S[32] !== E || S[33] !== P
              ? ((x = () => void E.runCommand({ ...P, command: { type: "find-next" } })),
                (_ = () => void E.runCommand({ ...P, command: { type: "find-previous" } })),
                (S[32] = E),
                (S[33] = P),
                (S[34] = x),
                (S[35] = _))
              : ((x = S[34]), (_ = S[35])),
            S[36] !== G || S[37] !== j.matches || S[38] !== y || S[39] !== x || S[40] !== _ || S[41] !== v
              ? ((b = (0, a.jsx)(i.rr, {
                  isVisible: G,
                  matches: L,
                  previousLabel: v,
                  nextLabel: y,
                  onNext: x,
                  onPrevious: _,
                })),
                (S[36] = G),
                (S[37] = j.matches),
                (S[38] = y),
                (S[39] = x),
                (S[40] = _),
                (S[41] = v),
                (S[42] = b))
              : (b = S[42]),
            S[43] !== N || S[44] !== G || S[45] !== j.activeMatchOrdinal || S[46] !== j.matches
              ? ((w = N
                  ? (0, a.jsx)(i.Af, {
                      isVisible: !0,
                      label: (0, a.jsx)(o.A, {
                        id: "codex.threadFindBar.unavailable",
                        defaultMessage: "Couldn\u2019t search this page",
                      }),
                    })
                  : (0, a.jsx)(d.k, {
                      active: j.activeMatchOrdinal,
                      hasQuery: G,
                      isPending: !1,
                      totalMatches: j.matches,
                    })),
                (S[43] = N),
                (S[44] = G),
                (S[45] = j.activeMatchOrdinal),
                (S[46] = j.matches),
                (S[47] = w))
              : (w = S[47]),
            S[48] !== F
              ? ((C = F.formatMessage({ id: "codex.threadFindBar.close", defaultMessage: "Close find" })),
                (S[48] = F),
                (S[49] = C))
              : (C = S[49]),
            S[50] !== O || S[51] !== C
              ? ((I = (0, a.jsx)(i.$1, { label: C, onClose: O })), (S[50] = O), (S[51] = C), (S[52] = I))
              : (I = S[52]),
            S[53] !== k || S[54] !== b || S[55] !== w || S[56] !== I || S[57] !== h
              ? ((M = (0, a.jsxs)(s.N, { children: [h, k, b, w, I] })),
                (S[53] = k),
                (S[54] = b),
                (S[55] = w),
                (S[56] = I),
                (S[57] = h),
                (S[58] = M))
              : (M = S[58]),
            M
          )
        },
      },
    )
  },
  e8Ti(e, t, n) {
    var a = n("WFY2")
    n.d(
      t,
      {},
      {
        q: async function (e, t) {
          try {
            return await t(e)
          } catch (t) {
            return (
              a.v.error("Browser page command failed", { safe: { command: e.command.type }, sensitive: { error: t } }),
              "failed"
            )
          }
        },
      },
    )
  },
  s3wR(e, t, n) {
    n.d(
      t,
      {},
      {
        U: function (e, t) {
          return null != e && null != t && e.browserTabId === t.browserTabId && e.conversationId === t.conversationId
        },
      },
    )
  },
  VXxo(e, t, n) {
    var a = n("fo2r"),
      r = n("QcW8"),
      l = n("ZU27"),
      o = n("gbrq"),
      i = n("hZ6E"),
      s = n("KXCj"),
      d = n("tSEg"),
      c = n("pZMh")
    let u = (0, a.un)(d.GD, ({ get: e }) => e(r.eN) && e(l.It.activeTab$)?.tabType.kind === "mcp-app"),
      f = (0, a.i1)(
        d.GD,
        ({ layout: e, isContentFullWidth: t, isRenderingOnClient: n }, { get: a }) => {
          let l = "embedded" !== e && a(c.dX),
            d = "embedded" !== e && a(o.SZ),
            f = "embedded" !== e && ("content" === e || (l ? !a(c.H9) : d && (t ?? a(r.kF)))),
            [g, p] = f ? a(c.K$) : [],
            m = p ?? g
          return {
            placement: f ? "floating" : "pane",
            isChatPaneHidden: f,
            isHidden:
              a(i.h) ||
              (f &&
                ((d && a(r.eN) && n && m?.tabType.kind !== "image-preview" && !a(u)) ||
                  ((d || l) && (a(s.o) || m?.tabType.showComposerInFullWidth?.(m.props, a) === !1)))),
          }
        },
        {
          isEqual: (e, t) =>
            e.placement === t.placement && e.isHidden === t.isHidden && e.isChatPaneHidden === t.isChatPaneHidden,
        },
      )
    n.d(t, {}, { S: f, h: u })
  },
  fDoT(e, t, n) {
    var a = n("niyd"),
      r = n("fo2r"),
      l = n("AApV"),
      o = n("I7bK"),
      i = n("jZDY"),
      s = n("VXxo")
    n.d(
      t,
      {},
      {
        b: function (e) {
          let t,
            n = (0, a.c)(4),
            d = void 0 === e ? "workspace" : e,
            c = (0, l.useContext)(o.f$),
            u = (0, i.I)(),
            f = c?.isContentFullWidth
          return (
            n[0] !== u || n[1] !== d || n[2] !== f
              ? ((t = { layout: d, isContentFullWidth: f, isRenderingOnClient: u }),
                (n[0] = u),
                (n[1] = d),
                (n[2] = f),
                (n[3] = t))
              : (t = n[3]),
            (0, r._U)(s.S, t)
          )
        },
      },
    )
  },
  zHQF(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("fo2r"),
      o = n("Uokk"),
      i = n("ygO2"),
      s = n("OWtl"),
      d = n("KV28")
    function c() {
      let e,
        t = (0, r.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(o.A, {
              id: "chatgpt.ads.business_agent.organic.unavailable",
              defaultMessage: "This client or account can\u2019t open this business chat",
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    n.d(
      t,
      {},
      {
        F: c,
        S: function (e) {
          let t,
            n,
            u,
            f,
            g = (0, r.c)(7),
            p = (0, l.gh)(s.u)
          return (
            g[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, a.jsx)(c, {})), (g[0] = t)) : (t = g[0]),
            g[1] !== e || g[2] !== p
              ? ((n =
                  "retry" in e
                    ? e.retry
                    : () => {
                        p.query.invalidate(d.Dg, e.target)
                      }),
                (g[1] = e),
                (g[2] = p),
                (g[3] = n))
              : (n = g[3]),
            g[4] === Symbol.for("react.memo_cache_sentinel")
              ? ((u = (0, a.jsx)(o.A, {
                  id: "chatgpt.entity.businessProfile.chatInit.retry",
                  defaultMessage: "Try again",
                })),
                (g[4] = u))
              : (u = g[4]),
            g[5] !== n
              ? ((f = (0, a.jsxs)("div", {
                  role: "alert",
                  className: "flex items-center justify-center gap-2 text-sm",
                  children: [t, (0, a.jsx)(i.$, { color: "secondary", onClick: n, children: u })],
                })),
                (g[5] = n),
                (g[6] = f))
              : (f = g[6]),
            f
          )
        },
      },
    )
  },
  zVr5(e, t, n) {
    var a = n("wCYo"),
      r = n("D015"),
      l = n("yGJW")
    function o(e, t) {
      let n = t.items?.findIndex((t) => t.id === e.id)
      return {
        promptId: e.id,
        promptGroupId: t.id,
        promptGroupPresentation: (function (e) {
          switch (e) {
            case "image_card":
              return "CHATGPT_IMAGE_PROMPT_GROUP_PRESENTATION_TYPE_IMAGE_CARD"
            case "portrait":
              return "CHATGPT_IMAGE_PROMPT_GROUP_PRESENTATION_TYPE_PORTRAIT"
            case "text_pill":
              return "CHATGPT_IMAGE_PROMPT_GROUP_PRESENTATION_TYPE_TEXT_PILL"
            case "icon_pill":
              return "CHATGPT_IMAGE_PROMPT_GROUP_PRESENTATION_TYPE_ICON_PILL"
          }
        })(t.presentation),
        position: null != n && n >= 0 ? n : void 0,
      }
    }
    n.d(
      t,
      {},
      {
        S: function (e, t, n, i, s, d) {
          ;(0, l.yy)(e, a.Zo, {
            ...o(t, n),
            imageSendUuid: i,
            aspectRatio: d?.aspectRatio,
            imageUploadCount: (0, r.At)(d?.imageUploadCount),
            referenceImageCount: (0, r.At)(d?.referenceImageCount),
            promptPresentation: d?.promptPresentation,
            surface:
              "images" === s
                ? "CHATGPT_IMAGE_PROMPT_SENT_SURFACE_TYPE_IMAGES"
                : "CHATGPT_IMAGE_PROMPT_SENT_SURFACE_TYPE_CHATGPT_HOME",
          })
        },
        c: function (e, t, n, r, i) {
          ;(0, l.yy)(e, "impression" === t ? a.gA : a.YY, {
            ...o(n, r),
            ...("selected" === t ? { sectionId: n.section || "trending" } : {}),
            surface:
              "home" === i
                ? "CHATGPT_IMAGE_PROMPT_SENT_SURFACE_TYPE_CHATGPT_HOME"
                : "CHATGPT_IMAGE_PROMPT_SENT_SURFACE_TYPE_IMAGES",
          })
        },
      },
    )
  },
  Pti6(e, t, n) {
    var a = n("RqCy"),
      r = n("tSEg")
    let l = (0, a.Es)(r.GD, (e) => e.signal$(null, [])),
      o = (0, a.Ee)(r.GD, (e, { get: t }) => e.derived$(null, () => t(l).some((e) => t(e))))
    n.d(
      t,
      {},
      {
        N: function (e, t) {
          let n = e.resolve(l)
          return (
            n.set((e) => [...e, t]),
            () => {
              n.set((e) => e.filter((e) => e !== t))
            }
          )
        },
        x: o,
      },
    )
  },
  U6kB(e, t, n) {
    n.d(
      t,
      {},
      {
        U: function (e) {
          return e?.input_requirements?.source === "styles" && (e.strategy ?? "auto_send") === "auto_send"
        },
        w: function (e) {
          return e?.item.action ?? e?.group.action
        },
      },
    )
  },
  O9Pc(e, t, n) {
    let a = (0, n("AApV").createContext)(null)
    n.d(t, {}, { k: a })
  },
  fDIZ(e, t, n) {
    let a = (0, n("AApV").createContext)(null)
    n.d(t, {}, { H: a })
  },
  AKr5(e, t, n) {
    n.d(
      t,
      {},
      {
        _: function (e) {
          let t = e?.matches("[data-codex-composer-request]") ? e : e?.querySelector("[data-codex-composer-request]")
          if (null == t) return null
          for (let e of t.querySelectorAll("[tabindex], input:not([type=hidden]), textarea, select, button"))
            if (
              !e.matches(":disabled, [aria-disabled=true]") &&
              null == e.closest("[hidden], [inert], [aria-hidden=true]")
            )
              return e
          return null
        },
      },
    )
  },
  KidQ(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("f6KK"),
      o = n("meUz"),
      i = n("AApV"),
      s = n("ho10"),
      d = n("RxZZ"),
      c = n("q9P1"),
      u = n("jVko"),
      f = n("OVyJ"),
      g = n("hGwx"),
      p = n("td7D")
    n.d(
      t,
      {},
      {
        l: function (e) {
          let t,
            n,
            m,
            h,
            v,
            y,
            x,
            _,
            b,
            w,
            C,
            I,
            M,
            S,
            E = (0, r.c)(48),
            {
              children: T,
              composerController: A,
              controllerOptions: P,
              defaultText: j,
              defaultTextKind: k,
              initialDocument: U,
              initialDocumentPlainTextMode: R,
              initialSelection: D,
              getInitialContent: F,
              getInitialInput: N,
              initialSuggestionOptions: O,
              onDocumentChange: G,
              onDocumentDispose: L,
              onSelectionDispose: H,
              renderWhilePending: q,
            } = e,
            B = void 0 === k ? "plain" : k,
            V = (0, d.iK)(o.Szl.composerEnterBehavior),
            z = (0, d.iK)(o.Szl.composerPlainTextMode),
            K = (0, d.xV)()
          E[0] !== N ? ((t = () => N), (E[0] = N), (E[1] = t)) : (t = E[1])
          let [$] = (0, i.useState)(t),
            [Y] = (0, i.useState)(O)
          E[2] !== j || E[3] !== B || E[4] !== U || E[5] !== R || E[6] !== D || E[7] !== z
            ? ((n = {
                defaultText: j,
                defaultTextKind: B,
                initialDocument: U,
                initialDocumentPlainTextMode: R,
                initialSelection: D,
                plainTextMode: z,
              }),
              (E[2] = j),
              (E[3] = B),
              (E[4] = U),
              (E[5] = R),
              (E[6] = D),
              (E[7] = z),
              (E[8] = n))
            : (n = E[8])
          let W = n,
            [Q, X] = (0, i.useState)(null == N ? W : null)
          null != Q || K || X(W)
          let [Z, J] = (0, i.useState)(null),
            ee = (0, i.useRef)(null),
            [et, en] = (0, i.useState)(!1)
          E[9] !== F ? ((m = (e) => F?.(e)), (E[9] = F), (E[10] = m)) : (m = E[10])
          let ea = (0, i.useEffectEvent)(m)
          E[11] !== G
            ? ((h = (e, t) => {
                G?.(e, t)
              }),
              (E[11] = G),
              (E[12] = h))
            : (h = E[12])
          let er = (0, i.useEffectEvent)(h)
          E[13] !== L || E[14] !== H || E[15] !== z
            ? ((v = (e) => {
                let { doc: t } = e.state
                ;(H?.((0, g.g)(e)), L?.(t, z))
              }),
              (E[13] = L),
              (E[14] = H),
              (E[15] = z),
              (E[16] = v))
            : (v = E[16])
          let el = (0, i.useEffectEvent)(v)
          ;(E[17] === Symbol.for("react.memo_cache_sentinel")
            ? ((y = () => () => {
                let e = ee.current?.controller
                window.setTimeout(() => e?.destroy(), 0)
              }),
              (x = []),
              (E[17] = y),
              (E[18] = x))
            : ((y = E[17]), (x = E[18])),
            (0, i.useInsertionEffect)(y, x),
            E[19] !== P ||
            E[20] !== ea ||
            E[21] !== er ||
            E[22] !== el ||
            E[23] !== Q ||
            E[24] !== $ ||
            E[25] !== Y ||
            E[26] !== A
              ? ((_ = () => {
                  if (null != A) {
                    ee.current = null
                    return
                  }
                  if (null == Q) return
                  let e = $?.(),
                    t = e?.element,
                    n = t?.ownerDocument.defaultView,
                    a = ee.current,
                    r = null == a || a.options !== P || a.controller.view.isDestroyed ? void 0 : a.controller,
                    o = (n) => {
                      let a = r
                      if (null == t || null == a) return
                      let o = "true" === t.dataset.edited,
                        i = t.ownerDocument.activeElement
                      ;(i === t
                        ? (a.initialInputFocused = !0)
                        : i !== t.ownerDocument.body && (a.initialInputFocused = !1),
                        o && null != e && a.consumeLocationPromptPrefill(e.locationKey))
                      let { state: s } = a.view,
                        d = s.tr
                      if (
                        (n &&
                          o &&
                          d.replaceWith(0, s.doc.content.size, (0, p.hI)({ schema: s.schema, text: t.value }).content),
                        d.doc.textBetween(0, d.doc.content.size, "\n") === t.value)
                      ) {
                        let e = (e) => e + 1 + (t.value.slice(0, e).match(/\n/g)?.length ?? 0),
                          n = e(t.selectionStart),
                          r = e(t.selectionEnd)
                        ;(d.setSelection(
                          l.U3.create(
                            d.doc,
                            "backward" === t.selectionDirection ? r : n,
                            "backward" === t.selectionDirection ? n : r,
                          ),
                        ),
                          a.view.dispatch(d),
                          null != t.dataset.firstInputAtMs &&
                            a.inputTiming.adoptFirstInputAtMs(Number(t.dataset.firstInputAtMs)))
                      }
                    },
                    i = () => {
                      if ((0, c.Nu)(t) || null != r) return
                      let e = t?.dataset.edited === "true",
                        n = ea(Q.plainTextMode) ?? Q
                      ee.current = {
                        controller: (r = (0, f.zI)(e ? t.value : n.defaultText, {
                          enableCodeBlocks: !0,
                          enableRichText: !0,
                          enableSelectedTextLinks: !0,
                          ...P,
                          defaultTextKind: e ? "literal" : n.defaultTextKind,
                          initialDocument: e ? void 0 : n.initialDocument,
                          initialDocumentPlainTextMode: n.initialDocumentPlainTextMode,
                          onDocumentChange: er,
                          plainTextMode: Q.plainTextMode,
                          suggestionOptions: Y,
                        })),
                        options: P,
                      }
                      let { initialSelection: a } = n,
                        { view: l } = r
                      ;(!e &&
                        a?.$anchor.doc.eq(l.state.doc) &&
                        l.dispatch(l.state.tr.setSelection(a.getBookmark().resolve(l.state.doc))),
                        o(!1),
                        er(r.view.state.doc, Q.plainTextMode),
                        J(r))
                    },
                    d = () => {
                      ;(0, c.Nu)(t) ||
                        (0, s.flushSync)(() => {
                          ;(i(), en(!1))
                        })
                    },
                    u = (e) => {
                      e.target !== t || r?.view.dom.isConnected || en(!0)
                    },
                    g = (e) => {
                      e.target !== t || r?.view.dom.isConnected || o(!0)
                    },
                    m = () => {
                      r?.view.dom.isConnected || o(!1)
                    }
                  return (
                    t?.addEventListener("pending-input-busy", u),
                    t?.addEventListener("pending-input-ready", d),
                    n?.addEventListener("compositionstart", u, !0),
                    n?.addEventListener("input", g, !0),
                    t?.addEventListener("select", m),
                    t?.addEventListener("focus", m),
                    t?.addEventListener("blur", m),
                    i(),
                    () => {
                      if (
                        (t?.removeEventListener("pending-input-busy", u),
                        t?.removeEventListener("pending-input-ready", d),
                        n?.removeEventListener("compositionstart", u, !0),
                        n?.removeEventListener("input", g, !0),
                        t?.removeEventListener("select", m),
                        t?.removeEventListener("focus", m),
                        t?.removeEventListener("blur", m),
                        null != r)
                      ) {
                        el(r.view)
                        let e = r
                        window.setTimeout(() => {
                          ee.current?.controller !== e && e.destroy()
                        }, 0)
                      }
                    }
                  )
                }),
                (E[19] = P),
                (E[20] = ea),
                (E[21] = er),
                (E[22] = el),
                (E[23] = Q),
                (E[24] = $),
                (E[25] = Y),
                (E[26] = A),
                (E[27] = _))
              : (_ = E[27]),
            E[28] !== P || E[29] !== Q || E[30] !== $ || E[31] !== Y || E[32] !== A
              ? ((b = [$, Q, Y, A, P]), (E[28] = P), (E[29] = Q), (E[30] = $), (E[31] = Y), (E[32] = A), (E[33] = b))
              : (b = E[33]),
            (0, i.useLayoutEffect)(_, b))
          let eo = A ?? (et || Z?.view.isDestroyed ? null : Z)
          ;(E[34] !== eo || E[35] !== V
            ? ((w = () => {
                eo?.setEnterBehavior(V)
              }),
              (C = [eo, V]),
              (E[34] = eo),
              (E[35] = V),
              (E[36] = w),
              (E[37] = C))
            : ((w = E[36]), (C = E[37])),
            (0, i.useLayoutEffect)(w, C),
            E[38] !== eo || E[39] !== z
              ? ((I = () => {
                  eo?.setPlainTextMode(z)
                }),
                (M = [eo, z]),
                (E[38] = eo),
                (E[39] = z),
                (E[40] = I),
                (E[41] = M))
              : ((I = E[40]), (M = E[41])),
            (0, i.useLayoutEffect)(I, M))
          let ei = null
          if (null != eo || (void 0 !== q && q)) {
            let e
            ;(E[42] !== T || E[43] !== eo
              ? ((e = "function" == typeof T ? T(eo) : T), (E[42] = T), (E[43] = eo), (E[44] = e))
              : (e = E[44]),
              (ei = e))
          }
          return (
            E[45] !== eo || E[46] !== ei
              ? ((S = (0, a.jsx)(u.U.Provider, { value: eo, children: ei })), (E[45] = eo), (E[46] = ei), (E[47] = S))
              : (S = E[47]),
            S
          )
        },
      },
    )
  },
  moNn(e, t, n) {
    var a = n("H5Qk")
    let r = (0, a.YK)({
        none: { id: "composer.mode.local.reasoning.none.label", defaultMessage: "None" },
        minimal: { id: "composer.mode.local.reasoning.minimal.label", defaultMessage: "Minimal" },
        low: { id: "composer.mode.local.reasoning.low.label.v2", defaultMessage: "Light" },
        medium: { id: "composer.mode.local.reasoning.medium.label", defaultMessage: "Medium" },
        high: { id: "composer.mode.local.reasoning.high.label", defaultMessage: "High" },
        xhigh: { id: "composer.mode.local.reasoning.xhigh.label", defaultMessage: "Extra High" },
        max: { id: "composer.mode.local.reasoning.max.label", defaultMessage: "Max" },
        ultra: { id: "composer.mode.local.reasoning.ultra.label", defaultMessage: "Ultra" },
        persistent: { id: "composer.mode.local.reasoning.persistent.label", defaultMessage: "Persistent" },
      }),
      l = {
        ...r,
        medium: (0, a.zR)({ id: "composer.modelPicker.work.reasoning.standard.label", defaultMessage: "Standard" }),
        high: (0, a.zR)({ id: "composer.modelPicker.work.reasoning.extended.label", defaultMessage: "Extended" }),
      },
      o = { ...r, ultra: (0, a.zR)({ id: "composer.mode.local.reasoning.pro.label", defaultMessage: "Pro" }) },
      i = { ...l, ultra: o.ultra }
    n.d(
      t,
      {},
      {
        $: function (e, t) {
          return "work-slider" === t ? (e ? i : l) : e ? o : r
        },
        h: r,
      },
    )
  },
  WtxH(e, t, n) {
    var a = n("RqCy"),
      r = n("OWtl"),
      l = n("jBHQ"),
      o = n("O666"),
      i = n("moNn")
    let s = (0, a.Ee)(r.u, (e, { get: t }) =>
        e.derived$(
          null,
          () =>
            t(l.P, "2498756587") && t(o.H$, { layer: "3040264819", parameter: "pro_effort", disableExposureLog: !0 }),
        ),
      ),
      d = (0, a.Q8)(r.u, (e, t, { get: n }) => e.derived$(null, () => (0, i.$)(n(s), t)))
    n.d(t, {}, { C: s, x: d })
  },
  arfI(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("AApV")
    n.d(
      t,
      {},
      {
        Q: function (e) {
          let t,
            n,
            o,
            i,
            s,
            d = (0, r.c)(11),
            { editor: c, hidden: u, collapseWithLayout: f, isActive: g } = e,
            p = void 0 !== f && f,
            m = (0, l.useRef)(null),
            h = (0, l.useRef)(!1)
          return (
            d[0] !== p || d[1] !== c || d[2] !== u
              ? ((t = () => {
                  if (!u) return
                  let e = c.view.dom,
                    t = e.hasAttribute("hidden"),
                    n = e.hasAttribute("inert")
                  return (
                    p || e.toggleAttribute("hidden", !0),
                    e.toggleAttribute("inert", !0),
                    () => {
                      ;(e.toggleAttribute("hidden", t), e.toggleAttribute("inert", n))
                    }
                  )
                }),
                (n = [p, c, u]),
                (d[0] = p),
                (d[1] = c),
                (d[2] = u),
                (d[3] = t),
                (d[4] = n))
              : ((t = d[3]), (n = d[4])),
            (0, l.useLayoutEffect)(t, n),
            d[5] !== c || d[6] !== u || d[7] !== g
              ? ((o = () => {
                  let e = h.current && !g
                  h.current = u
                  let t = m.current?.parentElement
                  if (!e || null == t || c.view.isDestroyed) return
                  let n = t.ownerDocument
                  n.hasFocus() && (n.activeElement === n.body || t.contains(n.activeElement)) && c.focus()
                }),
                (i = [c, u, g]),
                (d[5] = c),
                (d[6] = u),
                (d[7] = g),
                (d[8] = o),
                (d[9] = i))
              : ((o = d[8]), (i = d[9])),
            (0, l.useEffect)(o, i),
            d[10] === Symbol.for("react.memo_cache_sentinel")
              ? ((s = (0, a.jsx)("span", { ref: m, hidden: !0 })), (d[10] = s))
              : (s = d[10]),
            s
          )
        },
      },
    )
  },
  JvtY(e, t, n) {
    var a = n("GaA7")
    n.d(
      t,
      {},
      {
        e: async function (e) {
          let t = a.appServices.browserHost
          return null == t ? "page-unavailable" : t.runPageCommand(e)
        },
      },
    )
  },
  nMUV(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("B1bV"),
      o = n("K2kJ"),
      i = n("s3Uq"),
      s = n("on57"),
      d = n("AApV"),
      c = n("ygO2"),
      u = n("HOLv"),
      f = n("xw4A")
    n.d(
      t,
      {},
      {
        $1: function (e) {
          let t,
            n,
            l,
            o = (0, r.c)(5),
            { label: s, onClose: d } = e
          return (
            o[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, a.jsx)("div", { className: "ms-2 me-2 h-4 w-px bg-border" })), (o[0] = t))
              : (t = o[0]),
            o[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((n = (0, a.jsx)(u.I, { className: "text-default", "aria-hidden": !1, asset: i.Q })), (o[1] = n))
              : (n = o[1]),
            o[2] !== s || o[3] !== d
              ? ((l = (0, a.jsxs)("div", {
                  className: "col-[3/4] row-[1] flex h-[44px] items-center pe-4",
                  children: [
                    t,
                    (0, a.jsx)(c.$, {
                      className: "-m-0.5 size-6",
                      size: "icon",
                      color: "ghost",
                      uniform: !0,
                      onClick: d,
                      "aria-label": s,
                      children: n,
                    }),
                  ],
                })),
                (o[2] = s),
                (o[3] = d),
                (o[4] = l))
              : (l = o[4]),
            l
          )
        },
        Af: function (e) {
          let t,
            n,
            l = (0, r.c)(5),
            { isVisible: o, label: i } = e,
            d = o ? "max-h-9 translate-y-0 py-2 opacity-100" : "max-h-0 -translate-y-2 py-0 opacity-0"
          return (
            l[0] !== d
              ? ((t = (0, s.A)(
                  "text-codex-description pointer-events-none col-[1/4] row-[2] min-w-0 px-4 text-end text-base leading-6 transition-[max-height,opacity,padding,translate] duration-basic ease-out",
                  d,
                )),
                (l[0] = d),
                (l[1] = t))
              : (t = l[1]),
            l[2] !== i || l[3] !== t
              ? ((n = (0, a.jsx)("span", { className: t, children: i })), (l[2] = i), (l[3] = t), (l[4] = n))
              : (n = l[4]),
            n
          )
        },
        rV: function (e) {
          let t,
            n,
            l,
            i,
            s,
            c,
            g,
            p,
            m = (0, r.c)(27),
            {
              autoFocus: h,
              focusRequest: v,
              id: y,
              isLoading: x,
              label: _,
              onChange: b,
              onEnter: w,
              onEscape: C,
              onFocus: I,
              placeholder: M,
              value: S,
            } = e,
            E = void 0 === h || h,
            T = void 0 !== x && x,
            A = (0, d.useRef)(null)
          ;(m[0] !== v
            ? ((t = () => {
                let e = A.current
                null != e && v?.consume() && (e.focus(), e.select())
              }),
              (n = [v]),
              (m[0] = v),
              (m[1] = t),
              (m[2] = n))
            : ((t = m[1]), (n = m[2])),
            (0, d.useLayoutEffect)(t, n),
            m[3] !== T
              ? ((l = T
                  ? (0, a.jsx)(f.A, { "aria-hidden": !0, className: "size-4 animate-spin text-default" })
                  : (0, a.jsx)(u.I, { className: "text-default", "aria-hidden": !1, asset: o.Y })),
                (m[3] = T),
                (m[4] = l))
              : (l = m[4]),
            m[5] !== y || m[6] !== _
              ? ((i = (0, a.jsx)("label", { className: "sr-only", htmlFor: y, children: _ })),
                (m[5] = y),
                (m[6] = _),
                (m[7] = i))
              : (i = m[7]))
          let P = T || void 0
          return (
            m[8] !== b
              ? ((s = (e) => {
                  b(e.target.value)
                }),
                (m[8] = b),
                (m[9] = s))
              : (s = m[9]),
            m[10] !== w || m[11] !== C
              ? ((c = (e) => {
                  if (
                    ("Enter" === e.key || "Escape" === e.key) &&
                    (e.nativeEvent.isComposing || 229 === e.nativeEvent.keyCode)
                  )
                    return void e.stopPropagation()
                  if ("Enter" === e.key) {
                    ;(e.preventDefault(), w(e.shiftKey))
                    return
                  }
                  "Escape" === e.key && (e.preventDefault(), e.stopPropagation(), C())
                }),
                (m[10] = w),
                (m[11] = C),
                (m[12] = c))
              : (c = m[12]),
            m[13] !== E ||
            m[14] !== y ||
            m[15] !== _ ||
            m[16] !== I ||
            m[17] !== M ||
            m[18] !== P ||
            m[19] !== s ||
            m[20] !== c ||
            m[21] !== S
              ? ((g = (0, a.jsx)("input", {
                  id: y,
                  type: "text",
                  ref: A,
                  autoFocus: E,
                  value: S,
                  "aria-busy": P,
                  "aria-label": _,
                  placeholder: M,
                  className:
                    "h-6 min-w-0 flex-1 bg-transparent text-base leading-6 text-default outline-none placeholder:text-tertiary",
                  "data-codex-find-input": !0,
                  onChange: s,
                  onFocus: I,
                  onKeyDown: c,
                })),
                (m[13] = E),
                (m[14] = y),
                (m[15] = _),
                (m[16] = I),
                (m[17] = M),
                (m[18] = P),
                (m[19] = s),
                (m[20] = c),
                (m[21] = S),
                (m[22] = g))
              : (g = m[22]),
            m[23] !== g || m[24] !== l || m[25] !== i
              ? ((p = (0, a.jsxs)("div", {
                  className: "col-[1/2] row-[1] flex h-[44px] min-w-0 items-center gap-2 ps-4",
                  children: [l, i, g],
                })),
                (m[23] = g),
                (m[24] = l),
                (m[25] = i),
                (m[26] = p))
              : (p = m[26]),
            p
          )
        },
        rr: function (e) {
          let t,
            n,
            o,
            i,
            d,
            f,
            g,
            p = (0, r.c)(18),
            { isVisible: m, matches: h, nextLabel: v, onNext: y, onPrevious: x, previousLabel: _ } = e,
            b = m
              ? "max-h-9 translate-y-0 border-t py-2 opacity-100"
              : "pointer-events-none max-h-0 -translate-y-2 border-t-0 py-0 opacity-0"
          p[0] !== b
            ? ((t = (0, s.A)(
                "col-[1/4] row-[2] flex min-w-0 items-center border-default px-4 text-base leading-6 transition-[border-width,max-height,opacity,padding,translate] duration-basic ease-out",
                b,
              )),
              (p[0] = b),
              (p[1] = t))
            : (t = p[1])
          let w = 0 === h
          ;(p[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, a.jsx)(u.I, { "aria-hidden": !1, asset: l.l })), (p[2] = n))
            : (n = p[2]),
            p[3] !== x || p[4] !== _ || p[5] !== w
              ? ((o = (0, a.jsx)(c.$, {
                  className: "h-4 w-4 p-0 text-codex-description",
                  size: "icon",
                  color: "ghost",
                  uniform: !0,
                  onClick: x,
                  disabled: w,
                  "aria-label": _,
                  children: n,
                })),
                (p[3] = x),
                (p[4] = _),
                (p[5] = w),
                (p[6] = o))
              : (o = p[6]))
          let C = 0 === h
          return (
            p[7] === Symbol.for("react.memo_cache_sentinel")
              ? ((i = (0, a.jsx)(u.I, { className: "rotate-180", "aria-hidden": !1, asset: l.l })), (p[7] = i))
              : (i = p[7]),
            p[8] !== v || p[9] !== y || p[10] !== C
              ? ((d = (0, a.jsx)(c.$, {
                  className: "h-4 w-4 p-0 text-codex-description",
                  size: "icon",
                  color: "ghost",
                  uniform: !0,
                  onClick: y,
                  disabled: C,
                  "aria-label": v,
                  children: i,
                })),
                (p[8] = v),
                (p[9] = y),
                (p[10] = C),
                (p[11] = d))
              : (d = p[11]),
            p[12] !== o || p[13] !== d
              ? ((f = (0, a.jsxs)("div", { className: "flex items-center gap-3", children: [o, d] })),
                (p[12] = o),
                (p[13] = d),
                (p[14] = f))
              : (f = p[14]),
            p[15] !== t || p[16] !== f
              ? ((g = (0, a.jsx)("div", { className: t, children: f })), (p[15] = t), (p[16] = f), (p[17] = g))
              : (g = p[17]),
            g
          )
        },
      },
    )
  },
  AXTp(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("on57")
    n.d(
      t,
      {},
      {
        N: function (e) {
          let t,
            n,
            o = (0, r.c)(5),
            { children: i, className: s } = e
          return (
            o[0] !== s
              ? ((t = (0, l.A)(
                  "no-drag pointer-events-auto grid w-[340px] max-w-full grid-cols-[minmax(0,1fr)_auto_auto] overflow-hidden rounded-[20px] border-[0.5px] border-default bg-surface-secondary shadow-[0px_8px_16px_-4px_rgba(0,0,0,0.12)]",
                  s,
                )),
                (o[0] = s),
                (o[1] = t))
              : (t = o[1]),
            o[2] !== i || o[3] !== t
              ? ((n = (0, a.jsx)("div", { className: t, children: i })), (o[2] = i), (o[3] = t), (o[4] = n))
              : (n = o[4]),
            n
          )
        },
      },
    )
  },
  dZTS(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("AApV"),
      o = n("ZZ6D"),
      i = n("wD9O"),
      s = n("i7gm"),
      d = n("TNWb")
    function c() {
      return !1
    }
    n.d(
      t,
      {},
      {
        Q: function (e) {
          let t,
            n,
            u,
            f,
            g = (0, r.c)(10),
            { children: p } = e,
            m = (0, i.dz)(),
            h = (0, o.a)()
          if ((0, l.useSyncExternalStore)(d.tb, d.zf, c)) return null
          let v = 16 + h.right
          if (
            (g[0] !== v ? ((t = { right: v }), (g[0] = v), (g[1] = t)) : (t = g[1]),
            g[2] !== m ? ((n = { zoom: m }), (g[2] = m), (g[3] = n)) : (n = g[3]),
            g[4] !== p || g[5] !== n
              ? ((u = (0, a.jsx)("div", { className: "max-w-[70vw]", style: n, children: p })),
                (g[4] = p),
                (g[5] = n),
                (g[6] = u))
              : (u = g[6]),
            g[7] !== t || g[8] !== u)
          ) {
            let e = (0, a.jsx)("div", {
              className: "pointer-events-none fixed top-2 z-[55] flex justify-end",
              style: t,
              children: u,
            })
            ;((f = "u" < typeof document ? e : (0, a.jsx)(s.s, { container: document.body, children: e })),
              (g[7] = t),
              (g[8] = u),
              (g[9] = f))
          } else f = g[9]
          return f
        },
      },
    )
  },
  Xyus(e, t, n) {
    n.d(t, { I: () => ee, Y: () => K })
    var a = n("alUj"),
      r = n("niyd"),
      l = n("on57"),
      o = n("fo2r"),
      i = n("AApV"),
      s = n("TwSq"),
      d = n("TNWb"),
      c = n("tSEg"),
      u = n("r5nL"),
      f = n("NsEU"),
      g = n("JvtY"),
      p = n("JyQW"),
      m = n("lXpK"),
      h = n("bPeV"),
      v = n("LrxE"),
      y = n("Yecv"),
      x = n("VsZQ"),
      _ = n("ygO2"),
      b = n("HOLv")
    function w(e) {
      let t,
        n,
        l,
        i,
        d,
        u,
        f,
        g,
        w,
        C,
        I,
        M,
        S,
        E,
        T,
        A,
        P = (0, r.c)(47),
        { browserController: j } = e,
        k = (0, o.gh)(c.GD),
        U = (0, x.A)(),
        R = (0, o.Ul)(s.Jz)
      P[0] !== U
        ? ((t = U.formatMessage({ id: "codex.threadFindBar.fileFilter", defaultMessage: "Search file" })),
          (P[0] = U),
          (P[1] = t))
        : (t = P[1])
      let D = t,
        F = (0, o.Ul)(s.l0),
        N = (0, o.Ul)(s.YP),
        O = (0, o.Ul)(s.wo),
        G = "chatgpt-thread" === k.value.routeKind
      P[2] !== U || P[3] !== G
        ? ((n = G
            ? U.formatMessage({ id: "chatgpt.threadFindBar.chatFilter", defaultMessage: "Search chat" })
            : U.formatMessage({ id: "codex.threadFindBar.chatFilter", defaultMessage: "Search chat" })),
          (P[2] = U),
          (P[3] = G),
          (P[4] = n))
        : (n = P[4])
      let L = n
      P[5] !== U
        ? ((l = U.formatMessage({ id: "codex.threadFindBar.diffFilter", defaultMessage: "Search diffs" })),
          (P[5] = U),
          (P[6] = l))
        : (l = P[6])
      let H = l
      P[7] !== U
        ? ((i = U.formatMessage({ id: "codex.threadFindBar.browserFilter", defaultMessage: "Search browser page" })),
          (P[7] = U),
          (P[8] = i))
        : (i = P[8])
      let q = i
      P[9] !== j || P[10] !== F || P[11] !== O || P[12] !== k
        ? ((d = (e) => {
            if (e === O) return
            if ("browser" === O) {
              ;(null != F && j.runCommand({ ...F, command: { type: "close-find" } }),
                (0, s.kB)(k, e),
                (0, s.X0)(k, s.s_))
              return
            }
            let t = k.get(s.sq)
            ;((0, s.kB)(k, e),
              "browser" === e &&
                t.length > 0 &&
                null != F &&
                j.runCommand({ ...F, command: { type: "set-find-query", query: t } }))
          }),
          (P[9] = j),
          (P[10] = F),
          (P[11] = O),
          (P[12] = k),
          (P[13] = d))
        : (d = P[13])
      let B = d
      if ("page" === O || (null == N && null == F && null == R)) return null
      ;(P[14] !== L ? ((u = { label: L, asset: m._ }), (P[14] = L), (P[15] = u)) : (u = P[15]),
        P[16] !== H ? ((f = { label: H, asset: y.L }), (P[16] = H), (P[17] = f)) : (f = P[17]),
        P[18] !== D ? ((g = { label: D, asset: h.f }), (P[18] = D), (P[19] = g)) : (g = P[19]),
        P[20] !== q ? ((w = { label: q, asset: v.b }), (P[20] = q), (P[21] = w)) : (w = P[21]),
        P[22] !== u || P[23] !== f || P[24] !== g || P[25] !== w
          ? ((C = { conversation: u, diff: f, file: g, browser: w }),
            (P[22] = u),
            (P[23] = f),
            (P[24] = g),
            (P[25] = w),
            (P[26] = C))
          : (C = P[26]))
      let V = C
      P[27] !== O || P[28] !== V || P[29] !== B
        ? ((I = (e, t) => {
            let { label: n, asset: r } = V[e]
            return (0, a.jsx)(p.m, {
              content: t ?? n,
              children: (0, a.jsx)(_.$, {
                className: "-m-0.5 size-6",
                size: "icon",
                color: O === e ? "ghostActive" : "ghost",
                uniform: !0,
                onClick: () => B(e),
                "aria-pressed": O === e,
                "aria-label": n,
                children: (0, a.jsx)(b.I, { "aria-hidden": !1, asset: r }),
              }),
            })
          }),
          (P[27] = O),
          (P[28] = V),
          (P[29] = B),
          (P[30] = I))
        : (I = P[30])
      let z = I
      return (
        P[31] !== z ? ((M = z("conversation")), (P[31] = z), (P[32] = M)) : (M = P[32]),
        P[33] !== N || P[34] !== z
          ? ((S = null == N ? null : z("diff")), (P[33] = N), (P[34] = z), (P[35] = S))
          : (S = P[35]),
        P[36] !== R || P[37] !== z
          ? ((E = null == R ? null : z("file", R.title)), (P[36] = R), (P[37] = z), (P[38] = E))
          : (E = P[38]),
        P[39] !== F || P[40] !== z
          ? ((T = null == F ? null : z("browser")), (P[39] = F), (P[40] = z), (P[41] = T))
          : (T = P[41]),
        P[42] !== M || P[43] !== S || P[44] !== E || P[45] !== T
          ? ((A = (0, a.jsxs)("div", {
              className: "col-[2/3] row-[1] flex h-[44px] items-center justify-center gap-2",
              children: [M, S, E, T],
            })),
            (P[42] = M),
            (P[43] = S),
            (P[44] = E),
            (P[45] = T),
            (P[46] = A))
          : (A = P[46]),
        A
      )
    }
    function C(e) {
      let t,
        n,
        l,
        i = (0, r.c)(8),
        { children: d } = e,
        f = (0, o.gh)(c.GD)
      return (
        i[0] !== f ? ((t = () => f.get(s.l0)), (i[0] = f), (i[1] = t)) : (t = i[1]),
        i[2] !== f ? ((n = (e) => (0, s.X0)(f, e)), (i[2] = f), (i[3] = n)) : (n = i[3]),
        i[4] !== d || i[5] !== t || i[6] !== n
          ? ((l = (0, a.jsx)(u.C, { getTarget: t, runCommand: g.e, onFindStateChange: n, children: d })),
            (i[4] = d),
            (i[5] = t),
            (i[6] = n),
            (i[7] = l))
          : (l = i[7]),
        l
      )
    }
    function I(e) {
      let t,
        n,
        l,
        i,
        d,
        u,
        g = (0, r.c)(21),
        { controller: p } = e,
        m = (0, o.gh)(c.GD),
        h = (0, o.Ul)(s.l0),
        v = (0, o.Ul)(s.BU),
        y = (0, o.Ul)(s.lS),
        x = (0, o.Ul)(s.aL),
        _ = (0, o.Ul)(s.wo),
        b = (0, o.Ul)(s.eb),
        C = (0, o.Ul)(s.sq)
      return null != h && b && "browser" === _
        ? (g[0] !== C || g[1] !== x ? ((t = { ...x, query: C }), (g[0] = C), (g[1] = x), (g[2] = t)) : (t = g[2]),
          g[3] !== p ? ((n = (0, a.jsx)(w, { browserController: p })), (g[3] = p), (g[4] = n)) : (n = g[4]),
          g[5] !== m
            ? ((l = (e) => (0, s.fX)(m, e)),
              (i = () => {
                ;((0, s.SY)(m), (0, s.X0)(m, { query: "", matches: 0, activeMatchOrdinal: 0 }))
              }),
              (g[5] = m),
              (g[6] = l),
              (g[7] = i))
            : ((l = g[6]), (i = g[7])),
          g[8] !== m || g[9] !== h ? ((d = () => (0, s.$C)(m, h)), (g[8] = m), (g[9] = h), (g[10] = d)) : (d = g[10]),
          g[11] !== p ||
          g[12] !== y ||
          g[13] !== v ||
          g[14] !== t ||
          g[15] !== n ||
          g[16] !== l ||
          g[17] !== i ||
          g[18] !== d ||
          g[19] !== h
            ? ((u = (0, a.jsx)(f.g, {
                controller: p,
                focusRequest: y,
                inputId: v,
                target: h,
                state: t,
                domainControl: n,
                onQueryChange: l,
                onClose: i,
                focusPage: d,
              })),
              (g[11] = p),
              (g[12] = y),
              (g[13] = v),
              (g[14] = t),
              (g[15] = n),
              (g[16] = l),
              (g[17] = i),
              (g[18] = d),
              (g[19] = h),
              (g[20] = u))
            : (u = g[20]),
          u)
        : null
    }
    var M = n("nMUV")
    function S() {
      let e,
        t,
        n,
        l = (0, r.c)(7),
        i = (0, o.gh)(c.GD),
        d = (0, x.A)()
      return (
        l[0] !== d
          ? ((e = d.formatMessage({ id: "codex.threadFindBar.close", defaultMessage: "Close find" })),
            (l[0] = d),
            (l[1] = e))
          : (e = l[1]),
        l[2] !== i
          ? ((t = () => {
              ;(0, s.SY)(i)
            }),
            (l[2] = i),
            (l[3] = t))
          : (t = l[3]),
        l[4] !== e || l[5] !== t
          ? ((n = (0, a.jsx)(M.$1, { label: e, onClose: t })), (l[4] = e), (l[5] = t), (l[6] = n))
          : (n = l[6]),
        n
      )
    }
    var E = n("AXTp"),
      T = n("ZU27"),
      A = n("gbrq"),
      P = n("nKJ6"),
      j = n("jDEJ"),
      k = n("DU0b"),
      U = n("tO3J"),
      R = n("TL6G")
    let D = "[data-pierre-editor-surface], [data-editor-search-surface], [data-artifact-search-surface]"
    function F(e) {
      let t,
        n,
        a,
        l,
        u,
        f,
        g,
        p,
        m,
        h,
        v,
        y = (0, r.c)(33),
        { browserController: x } = e,
        _ = (0, o.gh)(c.GD),
        b = (0, o.Ul)(T.It.tabs$),
        w = (0, o.Ul)(T.It.activeTab$),
        C = (0, o.Ul)(A.SZ)
      y[0] !== _ ? ((t = (0, P.getThreadBrowserConversationId)(_)), (y[0] = _), (y[1] = t)) : (t = y[1])
      let I = t
      y[2] !== w || y[3] !== C
        ? ((n = C ? (0, P.getThreadBrowserTabIdFromPanelTab)(w) : null), (y[2] = w), (y[3] = C), (y[4] = n))
        : (n = y[4])
      let M = n
      y[5] !== M || y[6] !== C || y[7] !== b
        ? ((a = C ? (M ?? b.map(P.getThreadBrowserTabIdFromPanelTab).find(N)) : null),
          (y[5] = M),
          (y[6] = C),
          (y[7] = b),
          (y[8] = a))
        : (a = y[8])
      let S = a
      ;(y[9] !== I || y[10] !== S || y[11] !== _
        ? ((l = () => {
            ;(0, s.nf)(_, null != I && null != S ? { conversationId: I, browserTabId: S } : null)
          }),
          (u = [I, S, _]),
          (y[9] = I),
          (y[10] = S),
          (y[11] = _),
          (y[12] = l),
          (y[13] = u))
        : ((l = y[12]), (u = y[13])),
        (0, i.useEffect)(l, u),
        y[14] !== M || y[15] !== x || y[16] !== I || y[17] !== _
          ? ((f = function (e) {
              let { selectDefaultTarget: t } = void 0 === e ? {} : e,
                n = void 0 !== t && t,
                a = (0, s._d)(_)
              if (null != a) {
                if (!_.get(s.eb)) {
                  let e = L()
                  null != e && (0, s.aM)(_, e)
                }
                ;(0, s.KE)(_, a)
                return
              }
              if (H()) return
              let r = _.get(s.BU),
                l = null != I && null != M ? { conversationId: I, browserTabId: M } : null,
                o =
                  null != l &&
                  (function ({ browserTabId: e, conversationId: t }) {
                    let n = document.activeElement
                    return (
                      n instanceof HTMLElement &&
                      (("webview" === n.tagName.toLowerCase() &&
                        n.getAttribute("data-browser-sidebar-conversation-id") === t &&
                        (n.getAttribute("data-browser-sidebar-browser-tab-id") ?? e) === e) ||
                        null != n.closest('[data-app-shell-focus-area="right-panel"]'))
                    )
                  })(l)
                    ? l
                    : null,
                i = !n && document.activeElement?.id === r
              if (i && "page" === _.get(s.wo)) return void (0, s.uH)(_, { selectDefaultTarget: !1 })
              let d = i || n ? void 0 : L(),
                c = _.get(s.l0),
                u = _.get(s.YP),
                f = _.get(s.uj)
              if (
                (i
                  ? (f = (0, s.x3)({
                      currentDomain: _.get(s.wo),
                      hasDiffSource: null != u,
                      hasBrowserTarget: null != c,
                      hasFileTarget: null != _.get(s.Jz),
                    }))
                  : null != o
                    ? (f = "browser")
                    : "file" === f && null == _.get(s.Jz)
                      ? (f = "conversation")
                      : "diff" === f && null == u && (f = "conversation"),
                null != o && (0, s.nf)(_, o),
                O(_, f, d),
                "browser" === f)
              ) {
                let e = d ?? _.get(s.sq),
                  t = o ?? c
                e.length > 0 && null != t && x.runCommand({ ...t, command: { type: "set-find-query", query: e } })
              }
              ;(0, s.uH)(_, { selectDefaultTarget: !i })
            }),
            (y[14] = M),
            (y[15] = x),
            (y[16] = I),
            (y[17] = _),
            (y[18] = f))
          : (f = y[18]))
      let E = f
      y[19] !== _
        ? ((g = function () {
            return document.activeElement?.closest("[data-content-search-file]") != null && null == (0, s._d)(_)
          }),
          (y[19] = _),
          (y[20] = g))
        : (g = y[20])
      let j = g
      ;(y[21] !== j || y[22] !== E || y[23] !== _
        ? ((p = () => {
            if (!j()) {
              if ((0, d.zf)() && ("page" === _.get(s.uj) || (_.get(s.eb) && "page" === _.get(s.wo))))
                return void window.requestAnimationFrame(() => {
                  ;(0, d.zf)() || E({ selectDefaultTarget: !0 })
                })
              E()
            }
          }),
          (y[21] = j),
          (y[22] = E),
          (y[23] = _),
          (y[24] = p))
        : (p = y[24]),
        (0, R.JX)("find-in-thread", p),
        y[25] !== j || y[26] !== x || y[27] !== _
          ? ((m = (e) => {
              if (!(j() || (null == (0, s._d)(_) && H(e))) && _.get(s.eb) && !("page" === _.get(s.wo) && (0, d.zf)())) {
                if ("browser" === _.get(s.wo)) {
                  let t = _.get(s.l0)
                  null != t && x.runCommand({ ...t, command: { type: "next" === e ? "find-next" : "find-previous" } })
                  return
                }
                "next" === e ? (0, s.Xl)(_) : (0, s.LD)(_)
              }
            }),
            (y[25] = j),
            (y[26] = x),
            (y[27] = _),
            (y[28] = m))
          : (m = y[28]))
      let k = m
      return (
        y[29] !== k
          ? ((h = () => {
              k("next")
            }),
            (y[29] = k),
            (y[30] = h))
          : (h = y[30]),
        (0, R.JX)("find-next-in-thread", h),
        y[31] !== k
          ? ((v = () => {
              k("previous")
            }),
            (y[31] = k),
            (y[32] = v))
          : (v = y[32]),
        (0, R.JX)("find-previous-in-thread", v),
        null
      )
    }
    function N(e) {
      return null != e
    }
    function O(e, t, n) {
      ;(t !== e.get(s.wo) && (0, s.kB)(e, t),
        null != n && ("browser" === t ? (0, s.fX)(e, n) : n !== e.get(s.sq) && (0, s.aM)(e, n)))
    }
    function G(e) {
      let t = document.activeElement
      if (t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement) {
        if (e && !e.contains(t)) return null
        let { selectionStart: n, selectionEnd: a } = t
        return null == n || null == a ? "" : t.value.slice(n, a)
      }
      let n = window.getSelection?.()
      if (e && n)
        for (let t = 0; t < n.rangeCount; t++) {
          let a = n.getRangeAt(t)
          if (!a.collapsed && !e.contains(a.commonAncestorContainer)) return null
        }
      return n?.toString() ?? ""
    }
    function L(e = G()) {
      let t = e?.trim()
      if (t) return /[\r\n]/.test(t) ? "" : t
    }
    function H(e) {
      let t = document.activeElement,
        n = t?.closest(D) ?? t?.closest("[data-app-shell-tab-panel-controller]")?.querySelector(D)
      if (null == n || null != n.closest("[inert]")) return !1
      let a = n.closest("[data-app-shell-tab-panel-controller]")?.querySelector("[data-pierre-find-input-id]")
          ?.dataset.pierreFindInputId,
        r = n.querySelector("[data-codex-find-input]") ?? (null == a ? null : document.getElementById(a)),
        l = n.matches("[data-artifact-search-surface]")
          ? n
          : (r ??
            n.querySelector("diffs-container")?.shadowRoot?.querySelector("[data-content]") ??
            n.querySelector(".cm-content"))
      if (null == l) return !1
      let o = (0, j.Z)()
      return (
        l.dispatchEvent(
          new KeyboardEvent("keydown", {
            bubbles: !0,
            cancelable: !0,
            composed: !0,
            ctrlKey: !o,
            key: null == e ? "f" : "g",
            metaKey: o,
            shiftKey: "previous" === e,
          }),
        ),
        !0
      )
    }
    function q() {
      let e,
        t,
        n,
        l,
        i,
        d,
        u = (0, r.c)(31),
        f = (0, o.gh)(c.GD),
        g = (0, o.Ul)(s.BU),
        p = (0, o.Ul)(s.lS),
        m = (0, x.A)(),
        h = (0, o.Ul)(s.hj),
        v = (0, o.Ul)(s.wo),
        y = (0, o.Ul)(s.Sp),
        _ = (0, o.Ul)(s.sq),
        b = "chatgpt-thread" === f.value.routeKind
      u[0] !== v || u[1] !== m || u[2] !== b
        ? ((e =
            "diff" === v
              ? m.formatMessage({ id: "codex.threadFindBar.placeholder.review", defaultMessage: "Search diff\u2026" })
              : b
                ? m.formatMessage({ id: "chatgpt.threadFindBar.placeholder", defaultMessage: "Search chat\u2026" })
                : m.formatMessage({ id: "codex.threadFindBar.placeholder", defaultMessage: "Search chat\u2026" })),
          (u[0] = v),
          (u[1] = m),
          (u[2] = b),
          (u[3] = e))
        : (e = u[3])
      let w = e
      u[4] !== m || u[5] !== b
        ? ((t = b
            ? m.formatMessage({ id: "chatgpt.threadFindBar.label", defaultMessage: "Find in chat" })
            : m.formatMessage({ id: "codex.threadFindBar.label", defaultMessage: "Find in chat" })),
          (u[4] = m),
          (u[5] = b),
          (u[6] = t))
        : (t = u[6])
      let C = t
      if ("diff" === v) {
        let e
        ;(u[7] !== m
          ? ((e = m.formatMessage({ id: "codex.threadFindBar.label.diff", defaultMessage: "Find in diff" })),
            (u[7] = m),
            (u[8] = e))
          : (e = u[8]),
          (C = e))
      }
      if ("page" === v) {
        let e, t
        ;(u[9] !== m
          ? ((e = m.formatMessage({ id: "codex.pageFindBar.placeholder", defaultMessage: "Find in Page\u2026" })),
            (u[9] = m),
            (u[10] = e))
          : (e = u[10]),
          (w = e),
          u[11] !== m
            ? ((t = m.formatMessage({ id: "codex.pageFindBar.label", defaultMessage: "Find in Page" })),
              (u[11] = m),
              (u[12] = t))
            : (t = u[12]),
          (C = t))
      }
      if ("file" === v) {
        let e, t
        ;(u[13] !== m
          ? ((e = m.formatMessage({ id: "textFileEditor.find.placeholder", defaultMessage: "Find in file\u2026" })),
            (u[13] = m),
            (u[14] = e))
          : (e = u[14]),
          (w = e),
          u[15] !== m
            ? ((t = m.formatMessage({ id: "textFileEditor.find.label", defaultMessage: "Find in file" })),
              (u[15] = m),
              (u[16] = t))
            : (t = u[16]),
          (C = t))
      }
      let I = "file" === v ? h.pending : y
      return (
        u[17] !== f
          ? ((n = (e) => {
              ;(0, s.aM)(f, e)
            }),
            (l = (e) => {
              ;(0, s.iz)(f, { shift: e })
            }),
            (i = () => {
              ;(0, s.SY)(f)
            }),
            (u[17] = f),
            (u[18] = n),
            (u[19] = l),
            (u[20] = i))
          : ((n = u[18]), (l = u[19]), (i = u[20])),
        u[21] !== p ||
        u[22] !== g ||
        u[23] !== C ||
        u[24] !== w ||
        u[25] !== _ ||
        u[26] !== I ||
        u[27] !== n ||
        u[28] !== l ||
        u[29] !== i
          ? ((d = (0, a.jsx)(M.rV, {
              focusRequest: p,
              id: g,
              isLoading: I,
              label: C,
              placeholder: w,
              value: _,
              onChange: n,
              onEnter: l,
              onEscape: i,
            })),
            (u[21] = p),
            (u[22] = g),
            (u[23] = C),
            (u[24] = w),
            (u[25] = _),
            (u[26] = I),
            (u[27] = n),
            (u[28] = l),
            (u[29] = i),
            (u[30] = d))
          : (d = u[30]),
        d
      )
    }
    var B = n("yGns")
    function V() {
      let e,
        t,
        n,
        l,
        i,
        d,
        u,
        f = (0, r.c)(24),
        g = (0, o.gh)(c.GD),
        p = (0, x.A)(),
        m = (0, o.Ul)(s.hj),
        h = (0, o.Ul)(s.wo),
        v = (0, o.Ul)(s.m9),
        y = (0, o.Ul)(s.Sp),
        _ = (0, o.Ul)(s.JA),
        b = (0, o.Ul)(s.e8),
        w = "file" === h ? m.total : _?.totalMatches,
        C = w ?? 0
      ;(f[0] !== p
        ? ((e = p.formatMessage({ id: "codex.threadFindBar.nextResult", defaultMessage: "Next result" })),
          (f[0] = p),
          (f[1] = e))
        : (e = f[1]),
        f[2] !== p
          ? ((t = p.formatMessage({ id: "codex.threadFindBar.previousResult", defaultMessage: "Previous result" })),
            (f[2] = p),
            (f[3] = t))
          : (t = f[3]),
        f[4] !== g
          ? ((n = () => (0, s.Xl)(g)), (l = () => (0, s.LD)(g)), (f[4] = g), (f[5] = n), (f[6] = l))
          : ((n = f[5]), (l = f[6])),
        f[7] !== v || f[8] !== C || f[9] !== e || f[10] !== t || f[11] !== n || f[12] !== l
          ? ((i = (0, a.jsx)(M.rr, {
              isVisible: v,
              matches: C,
              nextLabel: e,
              previousLabel: t,
              onNext: n,
              onPrevious: l,
            })),
            (f[7] = v),
            (f[8] = C),
            (f[9] = e),
            (f[10] = t),
            (f[11] = n),
            (f[12] = l),
            (f[13] = i))
          : (i = f[13]))
      let I = "file" === h ? m.current : (b ?? 0) + 1,
        S = _?.error,
        E = "file" === h ? m.isCapped : _?.isCapped,
        T = "file" === h ? m.pending : y
      return (
        f[14] !== v || f[15] !== I || f[16] !== S || f[17] !== E || f[18] !== T || f[19] !== w
          ? ((d = (0, a.jsx)(B.k, { active: I, error: S, hasQuery: v, isCapped: E, isPending: T, totalMatches: w })),
            (f[14] = v),
            (f[15] = I),
            (f[16] = S),
            (f[17] = E),
            (f[18] = T),
            (f[19] = w),
            (f[20] = d))
          : (d = f[20]),
        f[21] !== d || f[22] !== i
          ? ((u = (0, a.jsxs)(a.Fragment, { children: [i, d] })), (f[21] = d), (f[22] = i), (f[23] = u))
          : (u = f[23]),
        u
      )
    }
    var z = n("dZTS")
    let K = (0, o.vP)(c.GD, 0)
    function $(e) {
      let t,
        n = (0, r.c)(3),
        { children: l, className: c } = e,
        u = (0, o.Ul)(s.eb),
        f = (0, i.useSyncExternalStore)(d.tb, d.zf, Y)
      return !u || f
        ? null
        : (n[0] !== l || n[1] !== c
            ? ((t = (0, a.jsx)("div", {
                className: "contents",
                "data-content-search-bar": "true",
                children: (0, a.jsx)(E.N, { className: c, children: l }),
              })),
              (n[0] = l),
              (n[1] = c),
              (n[2] = t))
            : (t = n[2]),
          t)
    }
    function Y() {
      return !1
    }
    function W(e) {
      let t,
        n,
        i,
        d = (0, r.c)(8),
        { children: u, className: f } = e,
        g = void 0 === f ? "top-0" : f,
        p = (0, o.gh)(c.GD)
      return (
        d[0] !== g
          ? ((t = (0, l.A)("absolute inset-x-0 flex justify-end px-4 py-2", g)), (d[0] = g), (d[1] = t))
          : (t = d[1]),
        d[2] !== p
          ? ((n = (e) => {
              "Escape" !== e.key || e.nativeEvent.isComposing || (e.preventDefault(), e.stopPropagation(), (0, s.SY)(p))
            }),
            (d[2] = p),
            (d[3] = n))
          : (n = d[3]),
        d[4] !== u || d[5] !== t || d[6] !== n
          ? ((i = (0, a.jsx)("div", {
              className: "pointer-events-none relative z-50 h-0 shrink-0",
              children: (0, a.jsx)("div", {
                className: t,
                "data-content-search-overlay": !0,
                role: "search",
                onKeyDown: n,
                children: u,
              }),
            })),
            (d[4] = u),
            (d[5] = t),
            (d[6] = n),
            (d[7] = i))
          : (i = d[7]),
        i
      )
    }
    function Q(e) {
      let t,
        n,
        l,
        c,
        u,
        f = (0, r.c)(9),
        { browserController: g } = e,
        p = (0, o.Ul)(s.wo)
      if ((0, i.useSyncExternalStore)(d.tb, d.zf, X)) return null
      if ("browser" === p) {
        let e
        return (f[0] !== g ? ((e = (0, a.jsx)(I, { controller: g })), (f[0] = g), (f[1] = e)) : (e = f[1]), e)
      }
      return (
        f[2] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, a.jsx)(q, {})), (f[2] = t)) : (t = f[2]),
        f[3] !== g ? ((n = (0, a.jsx)(w, { browserController: g })), (f[3] = g), (f[4] = n)) : (n = f[4]),
        f[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, a.jsx)(V, {})), (c = (0, a.jsx)(S, {})), (f[5] = l), (f[6] = c))
          : ((l = f[5]), (c = f[6])),
        f[7] !== n ? ((u = (0, a.jsxs)($, { children: [t, n, l, c] })), (f[7] = n), (f[8] = u)) : (u = f[8]),
        u
      )
    }
    function X() {
      return !1
    }
    function Z(e) {
      return e - 1
    }
    function J(e) {
      return e + 1
    }
    let ee = Object.assign(
      function (e) {
        let t,
          n = (0, r.c)(2),
          { children: l } = e
        return (n[0] !== l ? ((t = (0, a.jsx)(a.Fragment, { children: l })), (n[0] = l), (n[1] = t)) : (t = n[1]), t)
      },
      {
        ConversationShortcut: function (e) {
          let t,
            n = (0, r.c)(4),
            { rootRef: a, contextId: l } = e,
            i = (0, o.gh)(c.GD)
          return (
            n[0] !== l || n[1] !== a || n[2] !== i
              ? ((t = {
                  accelerator: "CmdOrCtrl+F",
                  allowRepeat: !0,
                  capture: !1,
                  onKeyDown(e) {
                    var t, n, r
                    let o = a.current,
                      c = e.target
                    if (
                      e.defaultPrevented ||
                      (0, k.z)(e) ||
                      (0, d.zf)() ||
                      !(c instanceof Node) ||
                      null == o ||
                      null != o.closest("[inert]")
                    )
                      return
                    let u = document.getElementById(i.get(s.BU)),
                      f = i.get(s.PR)?.contextId === l && u?.closest("[data-content-search-bar]")?.contains(c)
                    if (!f && !e.composedPath().includes(o) && !c.contains(o)) return
                    let g = f ? "" : G(o)
                    null != g &&
                      (e.preventDefault(),
                      (t = i),
                      (n = l),
                      (r = L(g)),
                      (0, s.gb)(t, "conversation", n),
                      O(t, "conversation", r),
                      (0, s.uH)(t))
                  },
                }),
                (n[0] = l),
                (n[1] = a),
                (n[2] = i),
                (n[3] = t))
              : (t = n[3]),
            (0, U.EE)(t),
            null
          )
        },
        Frame: $,
        PaneOverlay: W,
        Surface: function (e) {
          let t,
            n,
            l,
            d = (0, r.c)(7),
            { conversationInPane: u } = e,
            f = (0, o.gh)(c.GD),
            g = (0, o.Ul)(s.wo),
            p = (0, o.Ul)(s.eb)
          ;(d[0] !== f
            ? ((t = () => (f.set(K, J), () => f.set(K, Z))), (n = [f]), (d[0] = f), (d[1] = t), (d[2] = n))
            : ((t = d[1]), (n = d[2])),
            (0, i.useLayoutEffect)(t, n))
          let m = void 0 !== u && u && "conversation" === g ? W : z.Q
          return (
            d[3] !== m || d[4] !== g || d[5] !== p
              ? ((l = (0, a.jsx)(C, {
                  children: (e) =>
                    (0, a.jsxs)(a.Fragment, {
                      children: [
                        (0, a.jsx)(F, { browserController: e }),
                        p && "page" !== g ? (0, a.jsx)(m, { children: (0, a.jsx)(Q, { browserController: e }) }) : null,
                      ],
                    }),
                })),
                (d[3] = m),
                (d[4] = g),
                (d[5] = p),
                (d[6] = l))
              : (l = d[6]),
            l
          )
        },
        Controls: Q,
        Controller: C,
        Input: q,
        DomainToggle: w,
        Navigation: V,
        Close: S,
      },
    )
  },
  UuVq(e, t, n) {
    var a = n("niyd"),
      r = n("fo2r"),
      l = n("AApV"),
      o = n("tSEg"),
      i = n("TwSq")
    n.d(
      t,
      {},
      {
        f: function (e) {
          let t,
            n,
            s = (0, a.c)(8),
            { conversationSource: d, diffSource: c, orchestrationId: u, isDefault: f, closeOnDispose: g } = e,
            p = void 0 === d ? null : d,
            m = void 0 === c ? null : c,
            h = (0, r.gh)(o.GD)
          return (
            s[0] !== g || s[1] !== p || s[2] !== m || s[3] !== f || s[4] !== u || s[5] !== h
              ? ((t = () =>
                  (0, i.Dh)(
                    h,
                    { conversationSource: p, diffSource: m },
                    { orchestrationId: u, isDefault: f, closeOnDispose: g },
                  )),
                (n = [g, p, m, f, u, h]),
                (s[0] = g),
                (s[1] = p),
                (s[2] = m),
                (s[3] = f),
                (s[4] = u),
                (s[5] = h),
                (s[6] = t),
                (s[7] = n))
              : ((t = s[6]), (n = s[7])),
            (0, l.useEffect)(t, n),
            null
          )
        },
      },
    )
  },
  yGns(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("VsZQ"),
      o = n("nMUV")
    n.d(
      t,
      {},
      {
        k: function (e) {
          let t,
            n,
            i = (0, r.c)(17),
            { active: s, error: d, hasQuery: c, isCapped: u, isPending: f, totalMatches: g } = e,
            p = (0, l.A)()
          if (!c || f || null == g) {
            let e
            return (
              i[0] !== c ? ((e = (0, a.jsx)(o.Af, { isVisible: c, label: null })), (i[0] = c), (i[1] = e)) : (e = i[1]),
              e
            )
          }
          if ("invalid-regex" === d) {
            let e
            ;(i[2] !== p
              ? ((e = p.formatMessage({
                  id: "chatgpt.threadFindBar.invalidRegex",
                  defaultMessage: "Invalid regular expression",
                })),
                (i[2] = p),
                (i[3] = e))
              : (e = i[3]),
              (t = e))
          } else if ("regex-timeout" === d) {
            let e
            ;(i[4] !== p
              ? ((e = p.formatMessage({
                  id: "chatgpt.threadFindBar.regexTimeout",
                  defaultMessage: "Pattern took too long",
                })),
                (i[4] = p),
                (i[5] = e))
              : (e = i[5]),
              (t = e))
          } else if ("regex-unavailable" === d) {
            let e
            ;(i[6] !== p
              ? ((e = p.formatMessage({
                  id: "chatgpt.threadFindBar.regexUnavailable",
                  defaultMessage: "Regex search unavailable",
                })),
                (i[6] = p),
                (i[7] = e))
              : (e = i[7]),
              (t = e))
          } else if (0 === g) {
            let e
            ;(i[8] !== p
              ? ((e = p.formatMessage({ id: "codex.threadFindBar.noResults", defaultMessage: "0 results" })),
                (i[8] = p),
                (i[9] = e))
              : (e = i[9]),
              (t = e))
          } else {
            let e
            ;(i[10] !== s || i[11] !== p || i[12] !== u || i[13] !== g
              ? ((e = p.formatMessage(
                  u
                    ? {
                        id: "codex.threadFindBar.results.capped",
                        defaultMessage: "{active} / {matches}+ results",
                        description: "Find-in-thread label showing the active match index when matches are capped",
                      }
                    : {
                        id: "codex.threadFindBar.results",
                        defaultMessage: "{active} / {matches} results",
                        description: "Find-in-thread label showing the active match index",
                      },
                  { active: s, matches: g },
                )),
                (i[10] = s),
                (i[11] = p),
                (i[12] = u),
                (i[13] = g),
                (i[14] = e))
              : (e = i[14]),
              (t = e))
          }
          return (
            i[15] !== t ? ((n = (0, a.jsx)(o.Af, { isVisible: !0, label: t })), (i[15] = t), (i[16] = n)) : (n = i[16]),
            n
          )
        },
      },
    )
  },
  PD37(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("on57")
    n.d(
      t,
      {},
      {
        D: function (e) {
          let t,
            n,
            o,
            i,
            s,
            d,
            c,
            u,
            f = (0, r.c)(17)
          f[0] !== e
            ? (({ children: t, className: n, tone: i, ...o } = e),
              (f[0] = e),
              (f[1] = t),
              (f[2] = n),
              (f[3] = o),
              (f[4] = i))
            : ((t = f[1]), (n = f[2]), (o = f[3]), (i = f[4]))
          let g = void 0 === i ? "accent" : i,
            p = "neutral" === g ? "bg-surface/80" : "bg-codex-drop-overlay/60"
          f[5] !== n || f[6] !== p
            ? ((s = (0, l.A)(
                "pointer-events-none absolute inset-0 z-40 flex items-center justify-center select-none",
                p,
                n,
              )),
              (f[5] = n),
              (f[6] = p),
              (f[7] = s))
            : (s = f[7])
          let m = "neutral" === g ? "bg-surface-elevated" : "bg-codex-drop-prompt"
          return (
            f[8] !== m
              ? ((d = (0, l.A)(
                  "inline-flex items-center gap-1 rounded-md border border-border/50 px-3 py-1 text-sm text-default shadow",
                  m,
                )),
                (f[8] = m),
                (f[9] = d))
              : (d = f[9]),
            f[10] !== t || f[11] !== d
              ? ((c = (0, a.jsx)("div", { className: d, children: t })), (f[10] = t), (f[11] = d), (f[12] = c))
              : (c = f[12]),
            f[13] !== o || f[14] !== s || f[15] !== c
              ? ((u = (0, a.jsx)("div", { className: s, ...o, children: c })),
                (f[13] = o),
                (f[14] = s),
                (f[15] = c),
                (f[16] = u))
              : (u = f[16]),
            u
          )
        },
      },
    )
  },
  dFbl(e, t, n) {
    ;(n("Qiwg"),
      n.d(
        t,
        {},
        {
          sX: function (e, t) {
            let n =
              "prior_context_memory_plus_upsell_convo_beacon" === e.beacon_id
                ? "prior_context_memory_plus_upsell_convo_beacon_go"
                : e.beacon_id
            return [
              "go_plus_thinking_high_intent_banner",
              "imagegen_thinking_intent_upsell_banner_go",
              "prior_context_memory_plus_upsell_convo_beacon_go",
            ].includes(n) &&
              ("beacon_banner_info" === e.ui_info.type || "beacon_conversation_inline_info" === e.ui_info.type) &&
              "get_plus" === t.action_v2.action_enum &&
              null == t.action_v2.promo_campaign_id
              ? t.id === `${n}_rejoin_plus_direct_checkout` && "direct" === t.action_v2.checkout_mode
                ? "direct"
                : t.id === `${n}_rejoin_plus` && null == t.action_v2.checkout_mode
                  ? "pricing"
                  : null
              : null
          },
        },
      ))
  },
  NpNX(e, t, n) {
    var a = n("alUj"),
      r = n("AApV"),
      l = n("Qjrx"),
      o = n("vkjh")
    ;(n("mmXj"),
      n.d(
        t,
        {},
        {
          p: function ({ entries: e, trackVisibility: t = !0 }) {
            let n = (0, r.useRef)(void 0),
              i = n.current
            if (void 0 === i) {
              let t = (function (e) {
                for (let [t, n] of e.entries()) {
                  if (n.isEligible) return t
                  if (n.isLoading) return
                }
                return null
              })(e)
              i = t
              let a = e.some((e, n) => e.isError && (null == t || n <= t))
              void 0 === t || a || (n.current = t)
            }
            if (null == i) return null
            let s = e[i]
            if (null == s || s.isLoading || !s.isEligible || null == s.content) return null
            let d =
                null == s.pageContextClaim
                  ? s.content
                  : (0, a.jsx)(o.d, { claim: s.pageContextClaim, children: s.content }),
              c = t ? (0, a.jsx)(o.d, { claim: "home-announcement", children: d }) : d
            return "home-beacon" !== s.pageContextClaim &&
              e.some((e) => e.isEligible && "home-beacon" === e.pageContextClaim)
              ? (0, a.jsxs)(a.Fragment, { children: [(0, a.jsx)(l.I, {}), c] })
              : c
          },
        },
      ))
  },
  NSim(e, t, n) {
    let a
    n.d(t, { HomeComposerRoute: () => e2 })
    var r = n("alUj"),
      l = n("niyd"),
      o = n("RqCy")
    let i = { $type: "protobuf_analytics_events.v1.ChatgptChatModePickerEvent" }
    var s = n("iRMi"),
      d = n("fo2r"),
      c = n("PGrW"),
      u = n("AApV"),
      f = n("VsZQ"),
      g = n("To5n"),
      p = n("DDpB"),
      m = n("ChYf"),
      h = n("QcW8"),
      v = n("brGR"),
      y = n("SPnB"),
      x = n("OFP1"),
      _ = n("h6fL"),
      b = n("x8jM"),
      w = n("kYSX"),
      C = n("pio6"),
      I = n("iLYI"),
      M = n("Ve8c"),
      S = n("x4uR"),
      E = n("u4MG"),
      T = n("wVX4")
    n("hyOe")
    var A = n("uZMB"),
      P = n("vzxm"),
      j = (n("jVlT"), n("WLgA")),
      k = n("Z64o"),
      U = n("SZCv"),
      R = n.n(U),
      D = n("aqNX"),
      F = n("uIWx"),
      N = n("p4N2"),
      O = n("sMGP"),
      G = n("qJjJ"),
      L = n("jAnS"),
      H = n("XnNL"),
      q = n("EFj1"),
      B = n("I1cu"),
      V = n("sIex"),
      z = n("T8X0")
    ;(n("ylgz"), n("AKNp"))
    var K = n("hZax")
    let $ = (0, n("Nwp9").Kn)((e) => `work-toggle-upsell-clicked/${e}`, !1)
    var Y = n("RsWy"),
      W = n("b1qU"),
      Q = n("KidQ"),
      X = n("TYyY"),
      Z = n("X6Vn"),
      J = n("SGsN"),
      ee = n("H5SE")
    ;(n("uDXB"), n("QdUF"), n("Kwur"), n("xCqv"), n("RVN2"))
    var et = n("nlNF"),
      en = n("OWtl"),
      ea = n("o4oB")
    ;(0, d.vP)(en.u, !1)
    let er = (0, d.vP)(en.u, !1)
    var el = n("hsSf"),
      eo = n("dJI3"),
      ei = n("yJxs"),
      es = n("IxgT"),
      ed = n("ASxG"),
      ec = n("X1mr")
    let eu = ed.Ikc({
        id: ed.uRe(),
        revision: ed.aig().int().nonnegative().optional(),
        createdAtMs: ed.aig(),
        content: ed.YjP().max(131072),
        owner: ed
          .Ikc({ userId: ed.YjP(), accountId: ed.YjP(), pathname: ed.YjP(), landingRef: ed.YjP().nullable() })
          .optional(),
      }),
      ef = (e) => `oai/apps/noAuthPromptPendingDraft/${e}`
    function eg(e, t) {
      if (null == a || a.pathname !== e || (null != a.owner && a.owner.landingRef !== (t ?? null))) return
      let n = (0, ec.WF)().session
      if (a.userId !== n?.user?.id || a.accountId !== n?.account?.id) return
      let r = Date.now() - a.createdAtMs
      return null != a.owner || (r >= 0 && r <= 6e5) ? a.content : void 0
    }
    function ep(e, t) {
      return null == eg(e, t) || a?.id == null ? void 0 : { id: a.id, revision: a.revision ?? 0 }
    }
    var em = n("Y0jW"),
      eh = n("Nboy"),
      ev = n("LVH0"),
      ey = n("fDfx"),
      ex = n("OOaz"),
      e_ = n("Sd8U"),
      eb = n("td7D")
    let ew = (0, d.T1)(e_.PR, () => ({ handoff: void 0 }))
    var eC = n("ibLK"),
      eI = n("Q8aV"),
      eM = n("zOE4"),
      eS = n("Y94G"),
      eE = n("X0li")
    ;(n("Yvtl"), n("AGHv"), n("OMIV"))
    var eT = n("jZDY"),
      eA = n("IsnP"),
      eP = n("oS3Z"),
      ej = n("Y5Sy"),
      ek = n("QSoo"),
      eU = n("Qu4l"),
      eR = n("KdfG"),
      eD = n("xbQv")
    function eF(e, t) {
      var n
      let a, r
      if (
        ((a = (n = e).get(m.G, { name: "chatgpt" })),
        (r = n.get(m.G, { name: "chatgpt.seat-access" })),
        !(
          !a.isCapable ||
          r.isLoading ||
          r.isCapable ||
          n.get(ej.Nk) ||
          n.get(ek.L6)?.required ||
          n.get(eU.H) ||
          (null != t && e.get(eR.Bp, t()))
        ))
      )
        return e.get(eD.e).prefetchCompletionIntegrity()
    }
    var eN = n("LNWO"),
      eO = n("Pagv")
    let eG = [
      {
        id: "chatgpt-models",
        when: (e) =>
          "navigation" === e.kind
            ? "/" === e.location.pathname && null == e.location.state && "chat" === e.scope.get(z.uI)
            : "chat" === e.effectiveMode && !e.hasCustomAssistant,
        run: () => (e) => (0, eP.t)(e.scope, "home-composer" === e.kind ? e.usesMergedModelPicker : void 0),
      },
      {
        id: "home-codex-composer",
        kind: "home-composer",
        when: (e) => !1,
        run: () => async () => {
          await Promise.all([
            n.e(164460),
            n.e(990214),
            n.e(688167),
            n.e(212894),
            n.e(957440),
            n.e(586229),
            n.e(520755),
            n.e(601264),
            n.e(285155),
            n.e(342763),
            n.e(910264),
          ]).then(() => n("Tqg2"))
        },
      },
      {
        id: "home-user-reads",
        when: (e) => !1,
        async run() {
          let { prefetchHomeUserQueries: e } = await n.e(188996).then(() => n("sF1M"))
          return ({ scope: t }) => e(t)
        },
      },
      {
        id: "workspace-agent-detail",
        kind: "navigation",
        when: ({ scope: e, location: t }) => null != (0, g.B6)(eO.XM, t.pathname) && !0 === e.get(eN.XL),
        async run() {
          let { prefetchWorkspaceAgentDetail: e } = await n.e(475078).then(() => n("n1rj"))
          return ({ scope: t, location: n }) => {
            let a = (0, g.B6)(eO.XM, n.pathname),
              r = a?.params.agentId
            if (null != r) return e(t, r)
          }
        },
      },
      {
        id: "sentinel-integrity-navigation",
        kind: "navigation",
        when: (e) => !1,
        run:
          () =>
          ({ scope: e }) =>
            eF(e, null),
      },
      {
        id: "sentinel-integrity-home",
        kind: "home-composer",
        when: (e) => !1,
        async run() {
          let { homeConversationId$: e } = await Promise.resolve().then(() => n("iLYI"))
          return ({ scope: t }) => eF(t, () => t.get(e))
        },
      },
    ]
    var eL = n("yGJW"),
      eH = n("gBBC"),
      eq = n("gLQa"),
      eB = n("WVuR"),
      eV = n("kXFg"),
      ez = n("tSEg"),
      eK = n("ndjw"),
      e$ = n("qixt"),
      eY = n("O666"),
      eW = n("LjYy"),
      eQ = n("soaw"),
      eX = n("qqut")
    let eZ = [
        ...eG,
        {
          id: "enterprise-task-tiles",
          when: (e) => !1,
          async run() {
            let e = await (0, eE.ku)()
            return ({ scope: t }) => e(t)
          },
        },
      ],
      eJ = { "/": "slash-command", "@": "at-mention", $: "skill-mention" },
      e0 = (0, o.Ee)(en.u, (e, { get: t }) =>
        e.derived$(null, () => t(eV.RJ)?.request.source === "composer_button_new_thread"),
      ),
      e1 = (0, d.un)(ez.GD, ({ get: e }) => {
        let t = e(ea.S)
        return t?.type !== "local"
          ? null
          : (0, E.w7)(t.projectId)
            ? t.projectId
            : ((0, eq._z)(t.projectId, e(eK.Gv), e(eB.d)) ?? null)
      })
    function e2(e) {
      let t,
        n,
        i,
        s,
        p,
        h,
        v,
        y,
        _,
        A,
        k,
        U,
        R,
        D,
        F,
        N,
        O,
        G,
        q,
        K = (0, l.c)(80),
        { initialMode: $, routeProjectId: X, workspaceAgent: Z } = e,
        ee = (0, d.gh)(e_.PR)
      ;(0, eS.zq)("home_route.render")
      let en = (0, d.Ul)(z.uI)
      K[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { name: "chatgpt" }), (K[0] = t)) : (t = K[0])
      let ei = (0, d._U)(m.G, t)
      K[1] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = { name: "chatgpt.seat-access" }), (K[1] = n))
        : (n = K[1])
      let ed = (0, d._U)(m.G, n),
        ec = (0, d.Ul)(x.rQ),
        { workModeAccess: eC, isModeUnavailable: eI } = (0, c.L7)((0, o.yv)(b.Iz)),
        eM = (0, d.Ul)(x.Lt),
        eE = (0, d.Ul)(H.Gb),
        eP = "cloud" === eE.effectiveLocation
      if (eP) {
        let e = ee.query.getOptions(C.av),
          t = ee.queryClient.getQueryState(e.queryKey)
        ;(null == t || ("pending" === t.status && "idle" === t.fetchStatus)) && ee.queryClient.prefetchQuery(e)
      }
      let ej = (0, d.Ul)(x.QA),
        ek = (0, g.zy)(),
        { pathname: eU, search: eR, hash: eD, key: eF } = ek
      K[2] !== ek ? ((i = (0, eo.A$)(ek)), (K[2] = ek), (K[3] = i)) : (i = K[3])
      let eN = i,
        eO = (0, eT.I)(),
        eG = (0, d.Ul)(es.n),
        eL = (0, d.Ul)(es.J),
        eH = (0, u.useContext)(V.K)
      K[4] !== eH || K[5] !== eO
        ? ((s = !eO || eH?.getInput()?.id === W.by), (K[4] = eH), (K[5] = eO), (K[6] = s))
        : (s = K[6])
      let [eq] = (0, u.useState)(s)
      K[7] !== eU || K[8] !== eN.initialChatGptBusinessAgentGizmoId || K[9] !== Z
        ? ((p = null != (0, P.U0)(eU) || null != Z || null != eN.initialChatGptBusinessAgentGizmoId),
          (K[7] = eU),
          (K[8] = eN.initialChatGptBusinessAgentGizmoId),
          (K[9] = Z),
          (K[10] = p))
        : (p = K[10])
      let eB = p
      K[11] !== eU ? ((h = (0, j.vl)(eU)), (K[11] = eU), (K[12] = h)) : (h = K[12])
      let eV = h,
        ez = "allowed" === eC.status,
        eK = (0, d.Ul)(!1),
        eQ = !0 === eN.preferWorkMode && (ez || "loading" === eC.status),
        eX = (0, e$.r9)() === e$.O$ || eL?.mode === "work" || eQ
      K[13] !== eC.reason || K[14] !== eC.status
        ? ((v = null),
          "denied" === eC.status &&
            ("go-plan" === eC.reason ? (v = eW.x.GO) : "free-plan" === eC.reason && (v = eW.x.FREE)),
          (K[13] = eC.reason),
          (K[14] = eC.status),
          (K[15] = v))
        : (v = K[15])
      let eJ = new URLSearchParams(eR),
        e0 = eB || null != eN.sharedSnapshotId || !1,
        e2 = (0, g.Zp)(),
        e7 = (0, f.A)()
      K[16] !== e7 || K[17] !== e2 || K[18] !== ee
        ? ((y = () => {
            ;(ee
              .get(J.Id)
              .warning(
                e7.formatMessage({
                  id: "browser.paidImageHandoff.toast.unavailable",
                  defaultMessage: "We couldn\u2019t restore your image request. Please try again",
                }),
                { id: "paid-image-handoff-unavailable" },
              ),
              e2("/", { replace: !0 }))
          }),
          (K[16] = e7),
          (K[17] = e2),
          (K[18] = ee),
          (K[19] = y))
        : (y = K[19])
      let e6 = (0, u.useEffectEvent)(y)
      ;(!1 !== K[20] || K[21] !== e6 ? ((_ = () => {}), (K[20] = !1), (K[21] = e6), (K[22] = _)) : (_ = K[22]),
        !1 !== K[23] ? ((A = [!1]), (K[23] = !1), (K[24] = A)) : (A = K[24]),
        (0, u.useEffect)(_, A),
        K[25] !== ei || K[26] !== ed || K[27] !== ej
          ? ((k = "allowed"),
            !ej && (ed.isLoading || !ed.isCapable) && (ei.isLoading || ei.isCapable)
              ? (ei.isLoading || ed.isLoading) && (k = "loading")
              : (k = "blocked"),
            (K[25] = ei),
            (K[26] = ed),
            (K[27] = ej),
            (K[28] = k))
          : (k = K[28]),
        K[29] !== k || !1 !== K[30] ? ((U = () => {}), (K[29] = k), (K[30] = !1), (K[31] = U)) : (U = K[31]),
        K[32] !== k || !1 !== K[33] ? ((R = [!1, k]), (K[32] = k), (K[33] = !1), (K[34] = R)) : (R = K[34]),
        (0, u.useLayoutEffect)(U, R))
      let e8 = {
          chatGptProductAccess: ei,
          chatSeatAccess: ed,
          isModeToggleBlocked: e0 || eM,
          windowType: "electron",
          workOnlyModeEnabled: ej,
          workModeEnabled: eX,
        },
        e9 = (0, z.Iw)(e8),
        te = eN.preferWorkMode ? (eN.focusComposerNonce ?? eF) : eF,
        [tt, tn] = (0, u.useState)(),
        ta = tt?.draftKey,
        tr =
          0 !== (0, d.Ul)(Y.Ef) ||
          ta === te ||
          null != eN.codexAppMode ||
          eN.preferWorkMode ||
          (eN.prefillChatGptSystemHints?.length ?? 0) !== 0 ||
          null != (0, M.Hw)(ek.state)
            ? void 0
            : "work"
      if (null != $ || eQ) {
        let e = eQ ? eN.draftModeChoice : void 0
        tr = tt?.draftKey === te ? tt.mode : (e ?? $ ?? "work")
      }
      ;(null != ta ||
        "1" !== eJ.get("sketch") ||
        "/" !== eU ||
        null != X ||
        ["work", "tpp"].includes(new URLSearchParams(eD.slice(1)).get("surface") ?? eJ.get("surface") ?? "") ||
        !ei.isCapable ||
        ej ||
        (tr = "chat"),
        null != eL && ez && (tr = eL.mode),
        eB || (null == X && (0, L.hm)(eU, eR)) ? (tr = "chat") : e0 && (tr = "work"),
        K[35] !== ek.state ? ((D = (0, M.xf)(ek.state)), (K[35] = ek.state), (K[36] = D)) : (D = K[36]))
      let tl = D,
        to =
          null == tr &&
          !["work", "tpp"].includes(eJ.get("surface") ?? "") &&
          !0 !== eN.chatGptUrlEntry &&
          null == (0, M.Hw)(ek.state) &&
          (null != eV || null == X) &&
          !(0, L.CV)(eR),
        ti = to && e9 && (ez || "loading" === eC.status),
        ts = (0, d.Ul)(ti && w.LY),
        td = (0, d.Ul)(eP ? e1 : null),
        tc = (0, d.Ul)(w.n3),
        tu = "loading" === eE.unavailableReason,
        tf = (0, d.Ul)(e$.gm)
      K[37] === Symbol.for("react.memo_cache_sentinel")
        ? ((F = { layer: "3040264819", parameter: "merged_picker", disableExposureLog: !0 }), (K[37] = F))
        : (F = K[37])
      let tg = (0, d._U)(eY.H$, F),
        tp = (0, d.Ul)(tg ? w.XK : "denied"),
        tm =
          tc &&
          ("denied" === tp ||
            ("allowed" === tp && !tf && !ei.isLoading && !ed.isLoading && "loading" !== eC.status && !tu)),
        th = eV ?? (eP ? (tl ?? td) : null),
        { data: tv, isPending: ty } = (0, d._U)(S.jf, th),
        tx = e9,
        t_ = ts,
        tb = !0
      if (null != th && !ty) {
        if (((tb = !1), tv?.gizmo.gizmo_snorlax_type === "locked_chats")) tb = !0
        else if ((0, E.y7)(tv)) {
          let e
          ;(K[38] !== tv ? ((e = (0, T.yV)(tv)), (K[38] = tv), (K[39] = e)) : (e = K[39]), (tb = "open-default" === e))
        }
        tb || ((tx = !1), (t_ = !1), !e0 && ei.isCapable && (tr = "chat"))
      }
      let tw =
          tb &&
          to &&
          !tm &&
          (ez || "loading" === eC.status) &&
          (0, z.Iw)({
            ...e8,
            chatGptProductAccess: { ...ei, isCapable: ei.isCapable || ei.isLoading },
            chatSeatAccess: { ...ed, isCapable: ed.isCapable || ed.isLoading },
            workModeEnabled: eX || tf,
          }),
        tC = (0, d.Ul)(t_ ? I.h3 : null)
      eK && ((tx = !1), (t_ = "work" === tC), (tr = tr ?? "work"))
      let tI = tx && (ez || ("denied" === eC.status && "workspace-disabled" === eC.reason)),
        tM = tx && "loading" === eC.status,
        tS = t_ ? (tC ?? "chat") : (tr ?? en)
      if ((eM && (tS = en), eZ.length > 0)) {
        let e = t_ ? (ee.get(I.h3) ?? "chat") : (tr ?? ee.get(z.uI))
        ;(ee.get(x.Lt) && (e = ee.get(z.uI)),
          (0, eA.M)(eZ, {
            scope: ee,
            kind: "home-composer",
            pathname: eU,
            effectiveMode: e,
            usesMergedModelPicker: t_ || (tb && !tm),
            isHydrationRender: !eO,
            hasCustomAssistant: eB || ("chat" === e && null != (0, M.Hw)(ek.state)),
            hasProject: null != X || null != eV || null != tl || null != ee.get(ea.S),
          }))
      }
      let tE = eX && ("allowed" === ec.status || ez || "loading" === eC.status),
        [tT] = (0, u.useState)({ effectiveMode: tS, usesSharedHome: tI || "chat" === tS || tE, workModeEnabled: eX })
      if (eI("work" === tS) && (eX || "work" !== tS)) return "chat" === tS ? eG : null
      if (null == tS && (!eq || null == tT.effectiveMode)) {
        let e
        return (
          K[42] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, r.jsx)(e4, {})), (K[42] = e)) : (e = K[42]),
          e
        )
      }
      let tA = Q.l
      K[43] !== ee.value ? ((N = (0, e_.eL)(ee.value)), (K[43] = ee.value), (K[44] = N)) : (N = K[44])
      let tP = (function (
        e,
        {
          mode: t,
          location: { pathname: n, search: r, state: l, key: o },
          urlPrompt: i,
          getNativeInput: s,
          onDraftChanged: d,
          navigate: c,
        },
      ) {
        let u = (0, L.CV)(r),
          f = new URLSearchParams(r).get("mfr")
        return {
          getInitialContent(o) {
            let d,
              c = (0, I.kn)(e, l?.temporaryChatDraftHandoffId)
            l?.prefillPrompt == null &&
              null != i &&
              (d = "codex-app" === new URLSearchParams(r).get("promptSource") ? "sites-prompt" : "literal")
            let g = l?.prefillPromptOnlyIfEmpty && null != l.prefillPrompt ? void 0 : (l?.prefillPrompt ?? i),
              p = (function (
                e,
                {
                  pathname: t,
                  landingRef: n,
                  carryoverId: a,
                  plainTextMode: r,
                  isTemporaryChat: l = !1,
                  handoff: o,
                  prefillPrompt: i,
                  urlPromptKind: s,
                  restoreWorkSelection: d = !1,
                },
              ) {
                let c =
                    "chatgpt" === e.value.kind &&
                    null != e.value.conversationId &&
                    (0, ex.YA)(e.value.conversationId) &&
                    null != n
                      ? (0, ey.UQ)(e, e.value.conversationId, n)
                      : void 0,
                  u = c?.prompt,
                  f,
                  g = null == f ? void 0 : ep(t, n),
                  p = e.get(B.aN)?.loginCarryover,
                  m = null != g && p?.id === g.id,
                  h = !l && ((m && p.revision >= g.revision) || (null == f && null != a && p?.id === a)),
                  v = null != f && !l && (0, B.rD)(e) && !m,
                  y = v || h,
                  x = y ? void 0 : f,
                  _ = y ? void 0 : (u ?? i),
                  b = null == u ? void 0 : (0, B.$H)(e),
                  w = null != b && (0, B.Cb)(b.document, b.plainTextMode) === u ? b : void 0,
                  C = o ?? w ?? (null != _ || null != x || l ? void 0 : (0, B.$H)(e)),
                  I = (0, B.s)(C, r),
                  M = o?.prompt ?? x ?? _ ?? (null != I || l ? "" : e.get(B.$e)),
                  S = "plain"
                return (
                  null != o
                    ? (S = "prompt")
                    : null != c
                      ? (S = c.defaultTextKind)
                      : null != x
                        ? (S = "literal")
                        : null != s && null != _
                          ? (S = s)
                          : (0, eb.d5)(M) && (S = "prompt"),
                  {
                    defaultText: M,
                    defaultTextKind: S,
                    initialDocument: I,
                    initialDocumentPlainTextMode: C?.plainTextMode,
                    consumedCarryover: v ? void 0 : f,
                    initialSelection: d && null == o && null != C ? e.get(B.s5, (0, e_.eL)(e.value)) : null,
                  }
                )
              })(e, {
                pathname: n,
                landingRef: f,
                carryoverId: new URLSearchParams(r).get("prompt_carryover"),
                plainTextMode: o,
                isTemporaryChat: u,
                handoff: c,
                prefillPrompt: g,
                urlPromptKind: d,
                restoreWorkSelection: "work" === t,
              }),
              m =
                null == p.consumedCarryover
                  ? void 0
                  : (function (e, t, n, r = !0, l = 0) {
                      let o = a
                      if (null == o || eg(e, t) !== n) return
                      let i = o
                      return async (n, o, s) => {
                        if (a !== i || eg(e, t) !== i.content) return
                        if (r && null != i.owner) {
                          let e = eu.safeParse({
                            id: i.id,
                            revision: Math.max(i.revision ?? 0, l) + 1,
                            createdAtMs: Date.now(),
                            content: n,
                            owner: i.owner,
                          })
                          if (!e.success) return
                          let t = JSON.stringify(e.data),
                            r = { ...i, ...e.data }
                          try {
                            let e = ef(i.id)
                            if (localStorage.getItem(e) !== (i.storedValue ?? null)) return
                            ;(localStorage.setItem(e, t), (r = { ...r, storedValue: t }))
                          } catch {}
                          a = i = r
                        }
                        let d = i,
                          c = () => a === d && eg(e, t) === d.content
                        ;(!r || null == i.owner || (await o(c, ep(e, t)))) &&
                          c() &&
                          ((function (e) {
                            if (
                              null == e ||
                              (a?.pathname === e.pathname &&
                                (a.owner?.landingRef ?? null) === (e.landingRef ?? null) &&
                                (null == e.content || a.content === e.content))
                            ) {
                              try {
                                a?.storedValue != null &&
                                  localStorage.getItem(ef(a.id)) === a.storedValue &&
                                  localStorage.removeItem(ef(a.id))
                              } catch {}
                              a = void 0
                            }
                          })({ pathname: e, landingRef: t, content: d.content }),
                          s?.())
                      }
                    })(n, f, p.consumedCarryover, !u, e.get(B.aN)?.loginCarryover?.revision)
            return (
              (e.get(ew, void 0).handoff =
                null == m ? void 0 : { pathname: n, landingRef: f, isTemporaryChat: u, update: m }),
              "chat" === t &&
                l?.prefillChatGptSystemHints == null &&
                s?.()?.dataset.edited !== "true" &&
                (function (e, { initialDocument: t, defaultTextKind: n, defaultText: a }, r) {
                  let l = []
                  ;(null != t
                    ? (l = (0, eh.m)(t).systemHints)
                    : "prompt" === n && (l = (0, eh.g)(a, { plainTextMode: r }).systemHints),
                    (0, ev.f_)(e, e.get(I.homeConversationId$), l))
                })(e, p, o),
              p
            )
          },
          onSelectionDispose: "work" !== t || u ? void 0 : (t) => e.set(B.s5, (0, e_.eL)(e.value), t),
          getInitialInput:
            null == s
              ? void 0
              : () => {
                  let e = s()
                  return null == e ? null : { element: e, locationKey: o }
                },
          renderWhilePending: !1,
          initialSuggestionOptions: {
            enableInlineSystemHints: "chat" === t,
            variant: "chat" === t ? "chatgpt" : void 0,
          },
          onDocumentChange(t, n) {
            if (
              (e.get(ew, void 0).handoff,
              (0, L.CV)(e.get(et.x2)?.search ?? r) || (0, B.Xu)(e, t, n),
              s?.()?.dataset.edited === "true")
            ) {
              let t = e.get(em.Q)
              null != t && t.conversationId === l?.initialChatGptConversationId && t.editedOrSent()
            }
            d()
          },
        }
      })(ee, {
        mode: tS,
        location: ek,
        navigate: e2,
        urlPrompt: void 0,
        getNativeInput: eq ? W.rs : void 0,
        onDraftChanged: () => {
          ;(eq &&
            null == ta &&
            (0, eo.pZ)(ek) &&
            null == X &&
            null == tr &&
            "work" === tS &&
            tx &&
            (0, W.rs)()?.dataset.edited !== "true" &&
            ee.get(ea.S),
            eH?.getInput()?.id === W.by && eH.onAdopt())
        },
      })
      return (
        K[45] !== ee
          ? ((O = () => {
              ee.set(er, !1)
            }),
            (K[45] = ee),
            (K[46] = O))
          : (O = K[46]),
        K[47] !== eq ||
        K[48] !== tI ||
        K[49] !== tv ||
        K[50] !== eV ||
        K[51] !== eL ||
        K[52] !== te ||
        K[53] !== tS ||
        K[54] !== $ ||
        K[55] !== tT ||
        K[56] !== tp ||
        K[57] !== eG ||
        K[58] !== X ||
        K[59] !== ee ||
        K[60] !== tn ||
        K[61] !== tM ||
        K[62] !== eN.sharedSnapshotHandoffId ||
        K[63] !== eN.sharedSnapshotId ||
        K[64] !== t_ ||
        K[65] !== tE ||
        K[66] !== tw ||
        K[67] !== eC.status ||
        K[68] !== ez ||
        K[69] !== eM ||
        K[70] !== eX ||
        K[71] !== v ||
        K[72] !== Z
          ? ((G = (e) => {
              let t = tw ? null : e,
                n = eq && null == t,
                a = n ? tT : { effectiveMode: tS, usesSharedHome: tI || "chat" === tS || tE, workModeEnabled: eX }
              return eG && "chat" === a.effectiveMode && "loading" !== eC.status
                ? eG
                : null == a.effectiveMode
                  ? (0, r.jsx)(e4, {})
                  : (0, r.jsxs)(r.Fragment, {
                      children: [
                        null,
                        eM || null == eN.sharedSnapshotId || null == t
                          ? null
                          : (0, r.jsx)(el.Hd, { shareId: eN.sharedSnapshotId, handoffId: eN.sharedSnapshotHandoffId }),
                        a.usesSharedHome
                          ? (0, r.jsx)(
                              e3,
                              {
                                composerController: t,
                                canSwitchMode: eL?.showSwitcher !== !1 && tI,
                                showPendingModeToggle: eL?.showSwitcher !== !1 && tM,
                                unifiedModelPickerEnabled: t_,
                                showMergedPickerLoading: n && tw && "denied" !== tp,
                                workspaceAgent: Z,
                                mode: a.effectiveMode,
                                preservePendingInput: n,
                                routeProjectId: null == eV ? X : (tv?.gizmo.id ?? X),
                                workModeAllowed: ez,
                                workModeLoading: "loading" === eC.status,
                                workModeUpgradePlan: v,
                                onModeChange: (e, t) => {
                                  if ((ee.set(er, !1), tn({ draftKey: te, mode: e }), null != eL)) eL.onChange(e)
                                  else {
                                    if (null != $) return
                                    "mode_picker" === t ? (0, z.rs)(ee, e) : (0, z.Rm)(ee, e)
                                  }
                                },
                              },
                              a.workModeEnabled ? "chatgpt" : "codex",
                            )
                          : (0, r.jsx)(e5, { preservePendingInput: n, composerController: t, routeProjectId: X }),
                      ],
                    })
            }),
            (K[47] = eq),
            (K[48] = tI),
            (K[49] = tv),
            (K[50] = eV),
            (K[51] = eL),
            (K[52] = te),
            (K[53] = tS),
            (K[54] = $),
            (K[55] = tT),
            (K[56] = tp),
            (K[57] = eG),
            (K[58] = X),
            (K[59] = ee),
            (K[60] = tn),
            (K[61] = tM),
            (K[62] = eN.sharedSnapshotHandoffId),
            (K[63] = eN.sharedSnapshotId),
            (K[64] = t_),
            (K[65] = tE),
            (K[66] = tw),
            (K[67] = eC.status),
            (K[68] = ez),
            (K[69] = eM),
            (K[70] = eX),
            (K[71] = v),
            (K[72] = Z),
            (K[73] = G))
          : (G = K[73]),
        K[74] !== tA || K[75] !== N || K[76] !== tP || K[77] !== O || K[78] !== G
          ? ((q = (0, r.jsx)(tA, { ...tP, onDocumentDispose: O, children: G }, N)),
            (K[74] = tA),
            (K[75] = N),
            (K[76] = tP),
            (K[77] = O),
            (K[78] = G),
            (K[79] = q))
          : (q = K[79]),
        q
      )
    }
    function e5(e) {
      let t,
        n,
        a,
        o,
        i,
        s = (0, l.c)(12),
        { composerController: c, routeProjectId: f, preservePendingInput: g } = e,
        p = (0, d.Ul)(eK.Gv),
        m = (0, d.Ul)(eB.d)
      s[0] !== m || s[1] !== p || s[2] !== f
        ? ((t = null == f ? void 0 : (0, eq.Wd)(f, p, m)), (s[0] = m), (s[1] = p), (s[2] = f), (s[3] = t))
        : (t = s[3])
      let h = t
      ;(s[4] !== c
        ? ((n = () => {
            c?.setSuggestionTriggers(eJ, { enableInlineSystemHints: !1, variant: void 0 })
          }),
          (a = [c]),
          (s[4] = c),
          (s[5] = n),
          (s[6] = a))
        : ((n = s[5]), (a = s[6])),
        (0, u.useLayoutEffect)(n, a),
        s[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, r.jsx)(eX.Mc, { mode: "codex" })), (s[7] = o))
          : (o = s[7]))
      let v = h ?? f ?? void 0
      return (
        s[8] !== c || s[9] !== g || s[10] !== v
          ? ((i = (0, r.jsxs)(r.Fragment, {
              children: [
                (0, r.jsxs)(r.Fragment, {
                  children: [
                    o,
                    (0, r.jsx)(ei.Z, {
                      isCodexHome: !0,
                      preservePendingInput: g,
                      homeComposerController: c,
                      projectId: v,
                    }),
                  ],
                }),
                null,
              ],
            })),
            (s[8] = c),
            (s[9] = g),
            (s[10] = v),
            (s[11] = i))
          : (i = s[11]),
        i
      )
    }
    function e3({
      composerController: e,
      canSwitchMode: t,
      showPendingModeToggle: n,
      unifiedModelPickerEnabled: a,
      showMergedPickerLoading: l,
      workspaceAgent: p,
      mode: b,
      routeProjectId: C,
      preservePendingInput: S,
      workModeAllowed: T,
      workModeLoading: P,
      workModeUpgradePlan: U,
      onModeChange: H,
    }) {
      let V = (0, d.gh)(e_.PR),
        z = (0, d.gh)(en.u),
        W = (0, _.As)(),
        Q = (0, eQ.a)(),
        et = (0, d.Ul)(y.kf),
        er = (0, K.AS)(),
        eo = (0, eC.U)("(min-width: 768px)"),
        es = (0, c.L7)((0, o.yv)(eU.H)),
        ed = (0, d._U)($, W.userId),
        ec = (0, d._U)(m.G, { name: "chatgpt.seat-access" }),
        eu = (0, f.A)(),
        ef = (0, ee.j)(),
        { hash: eg, pathname: ep, search: em, state: eh } = (0, g.zy)(),
        ev = (0, d.Ul)((t || n) && "chat" === b && !(0, L.CV)(em) && null == (0, M.Hw)(eh) && w.db),
        ey = (0, M.xf)(eh),
        ex = (0, g.Zp)(),
        eb = (0, c.L7)((0, o.yv)(e0)),
        ew = (0, d.Ul)(eK.Q9),
        eM = C ?? ew,
        eS = (0, d.Ul)(eK.Gv),
        eE = (0, d.Ul)(eB.d),
        eT = null == eM ? void 0 : (0, eq.Wd)(eM, eS, eE),
        eA = null != C && null != (0, j.vl)(ep),
        [eP, ej] = (0, u.useState)(!1),
        ek = (0, u.useRef)(!1),
        [eR, eD] = (0, u.useState)(!1),
        eF = (0, u.useRef)(b),
        eN = t && eR && !T && null == U,
        eO = eN ? "work" : b,
        eG = (function ({
          client: e,
          auth: t,
          accountStructure: n,
          hasUpgradeOpportunity: a,
          isTemporaryChat: r,
          isVoiceActive: l,
          hasClicked: o,
        }) {
          return !1
        })({
          client: er,
          auth: W,
          accountStructure: "loaded" === et.status ? et.structure : null,
          hasUpgradeOpportunity: t && eo && null != U,
          isTemporaryChat: null == eM && (0, L.CV)(em),
          isVoiceActive: es || eb,
          hasClicked: !0 === ed,
        }),
        eV = !a && t && !0,
        ez = eh?.temporaryChatDraftHandoffId,
        e$ = (0, u.useEffectEvent)(() => {
          if ("work" !== eF.current || !ev) return
          let t = e?.view,
            n = requestAnimationFrame(() => {
              t?.dom.isConnected && (eY(), t.focus())
            })
          return () => cancelAnimationFrame(n)
        })
      function eY() {
        ek.current &&
          null != e &&
          ((ek.current = !1),
          (0, A.o2)(V)
            ? V.get(J.Id).warning(
                eu.formatMessage({
                  id: "composer.home.localProjectToChatNoCloudProjectsToast",
                  defaultMessage: "Local projects don't support Chat",
                }),
              )
            : (0, X.xb)(e.view, M.e_, { dismissOnInput: !0 }))
      }
      ;(0, u.useLayoutEffect)(() => {
        if (null == e) return
        let t = (0, I.kn)(V, ez)
        if ((null != t && e.restoreDocument(t.document, t.plainTextMode), "chat" === eF.current && "work" === b)) {
          let t = V.get(B.$e)
          e.getPersistedText() !== t && e.setPromptText(t)
        }
        "work" === b && e.setSuggestionTriggers(eJ, { enableInlineSystemHints: !1, variant: void 0 })
        let n = e$()
        return ((eF.current = b), n)
      }, [e, b, V, ez])
      let eW = (n, a, r = "mode_picker") => {
        if (n === eO) return
        if ((e?.cancelPendingSubmit(), (0, eL.yy)(z, s.CodexNavClicked, { item: n }), "work" === n && null != U)) {
          ;(W.userId,
            (0, Z.qf)(z, el.PF, {
              currentPlan: U,
              onUpgrade: (e, t) => {
                let { accountId: n, defaultTab: a, openModalLocation: r, promoCampaignId: l, userId: o } = t,
                  i = z.get(x.lN)
                Q() &&
                  n === W.accountId &&
                  o === W.userId &&
                  z.get(y.chatGptAuthenticatedAccountId$) === n &&
                  z.get(y.chatGptAuthenticatedUserId$) === o &&
                  "denied" === i.status &&
                  i.reason === `${U}-plan` &&
                  ef({
                    currentPlan: U,
                    defaultTab: a,
                    event: e,
                    chatGptContext: {
                      openModalLocation: r,
                      targetPlan: "business" === a ? "team" : "plus",
                      checkoutOriginProductExperience: "work",
                      ...(null != l ? { promoCampaignId: l } : {}),
                    },
                    source: "work_mode_upsell",
                  })
              },
            }))
          return
        }
        if ("work" === n && !T) {
          t && (ej(!0), eD(!0))
          return
        }
        ;((0, eL.yy)(z, i, {
          surface: "CHATGPT_CHAT_MODE_PICKER_SURFACE_TOGGLE",
          uiEvent: {
            type: "CHATGPT_CHAT_MODE_PICKER_UI_EVENT_TYPE_MODE_CLICKED",
            workDiscoveryBadgeVisible: a,
            selectedMode: "work" === n ? "CHATGPT_CHAT_MODE_PICKER_MODE_WORK" : "CHATGPT_CHAT_MODE_PICKER_MODE_CHAT",
          },
        }),
          eD(!1))
        let l = V.get(ea.S),
          o = V.get(eK.Gv),
          d = null == eM ? void 0 : (0, eq._z)(eM, o, V.get(eB.d)),
          c = null != eM && (0, E.w7)(eM) ? eM : d,
          u = null != eM && ((l?.type === "local" && l.projectId === eM) || null != o[eM])
        ek.current = "chat" === n && null != eM && u && null == c
        let f = null != eM,
          g = ey
        eA || ("chat" === n ? (g = c ?? null) : null != c && (g = c))
        let p = new URLSearchParams("work" === n ? (0, L.sD)(em, !1) : em)
        f && (p.delete("projectId"), p.delete("hostId"))
        let m = p.toString(),
          h = m ? `?${m}` : ""
        if ("chat" !== n || eA || null != d) {
          if ("work" === n && null != g) {
            let e = (0, eq.Wd)(g, o, V.get(eB.d))
            ;(null == e || e !== ew) && (0, eH.yN)(V, { projectId: e ?? g, projectKind: "local" })
          }
        } else (0, eH.yN)(V, null)
        let _ = f && !eA ? "/" : ep,
          C = (null != eM && !eA) || g !== ey || _ !== ep || h !== em,
          I = eh?.preferWorkMode === !0 && eh.draftModeChoice !== n ? { ...eh, draftModeChoice: n } : eh
        ;((C || I !== eh) &&
          ex(
            { hash: eg, pathname: _, search: h },
            { replace: !0, state: C ? (0, M.nv)(0 === V.get(Y.Ef) ? { ...I, codexAppMode: n } : I, g) : I },
          ),
          "chat" === n && null != e && ((0, v.B)(V, e), (0, B.O_)(V, e.getPersistedText())),
          ej(!("chat" === n && !(0, L.CV)(h) && null == (0, M.Hw)(eh) && V.get(w.db))),
          "mode_picker" === r && n !== b && (0, k.$)(V, n),
          H(n, r))
      }
      ;((0, q.K)("newTask", () => (0, eI.startNewConversation)(V, { selectChat: !0 }), {
        enabled: t && null != e,
        keyboardHandler: () => {
          let t = V.get(B.np)
          if (
            !(
              V.get(h.kF) ||
              e?.hasText() !== !1 ||
              null != t.pullRequestMergeConflict ||
              Object.values(t).some((e) => Array.isArray(e) && e.length > 0)
            ) &&
            ("chat" !== b || T)
          )
            return (eW("chat" === b ? "work" : "chat"), !0)
        },
      }),
        (0, q.K)("switchToMode1", () => eW("chat"), { enabled: eV }),
        (0, q.K)("switchToMode2", () => eW("work"), { enabled: eV }))
      let eZ =
        ev || a || l || (!t && !n)
          ? void 0
          : (0, r.jsx)(el.Hn, {
              autoFocusSelected: eP,
              value: eO,
              disabled: n,
              shortcutsEnabled: eV,
              onSelectedAutoFocus: () => {
                ej(!1)
              },
              onTransitionComplete: eY,
              onValueChange: eW,
              workRequiresUpgrade: null != U,
              emphasizeWorkUpgrade: eG,
            })
      return eN && null != eZ
        ? (0, r.jsxs)(r.Fragment, {
            children: [(0, r.jsx)(eX.t3, { availability: "unavailable" }), (0, r.jsx)(el.Oi, { modeToggle: eZ })],
          })
        : "chat" === b && ec.isLoading
          ? null
          : "chat" === b && ec.isCapable
            ? (0, r.jsxs)(r.Fragment, {
                children: [
                  (0, r.jsx)(eX.t3, { availability: "unavailable" }),
                  (0, r.jsx)(el.ut, { modeToggle: eZ, onSwitchToWork: () => eW("work") }),
                ],
              })
            : (0, r.jsxs)(r.Fragment, {
                children: [
                  (0, r.jsx)(eX.Mc, { mode: b }),
                  (0, r.jsx)(ei.Z, {
                    preservePendingInput: S,
                    workspaceAgent: p,
                    homeComposerController: e,
                    homeComposerMode: b,
                    unifiedModelPickerEnabled: a,
                    showMergedPickerLoading: l,
                    homeComposerModeToggle: eb ? void 0 : eZ,
                    onTemporaryChatToggle: () => {
                      ej(!1)
                    },
                    taskSuggestionsLoading: P,
                    onChatGptTaskSuggestionSelected: T
                      ? (e, n) => {
                          if (e !== b) {
                            if (!t) throw Error("Suggestion destination is unavailable")
                            if (a)
                              return (async function (e, t, n = {}) {
                                let { fileDropTargetId: a, isCurrent: r } = n
                                if ("chat" === t) {
                                  let { models: t } = e.get(I.nx),
                                    n = e.get(N.HP, null),
                                    r = null != t && null == n.thinkingEffort ? (0, F.W)(t, n.slug, null) : n
                                  if (null != r && (await (0, I.rp)(e, r, () => !1, { fileDropTargetId: a }))) return !0
                                } else {
                                  let t = e.get(I.homeConversationId$),
                                    { selectedModel: l } = e.get(I.nx)
                                  await Promise.all([(0, G.NT)(e), e.query.getOrFetch(O.av)])
                                  let o = e.get(I.nx)
                                  if (
                                    e.get(I.homeConversationId$) !== t ||
                                    o.isCommitting ||
                                    !R()(o.selectedModel, l) ||
                                    r?.() === !1
                                  )
                                    return !1
                                  let i = o.models && (0, D.fy)(e, o.models)
                                  if (null != i)
                                    return (0, I.rp)(
                                      e,
                                      i,
                                      async (e) => (await n.applyNativeModel?.(e)) !== !1 && r?.() !== !1,
                                      { fileDropTargetId: a },
                                      N.zh,
                                    )
                                }
                                throw Error("Suggestion destination is unavailable")
                              })(V, e, n)
                            eW(e, void 0, "task_suggestion")
                          }
                        }
                      : void 0,
                    projectId: "work" === b ? (eT ?? eM) : null,
                  }),
                ],
              })
    }
    function e4() {
      let e,
        t,
        n = (0, l.c)(5),
        a = (0, d.Ul)(x.lN)
      if ("loading" === a.status) {
        let e
        return (
          n[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, r.jsx)(eM.LoadingPage, {})), (n[0] = e))
            : (e = n[0]),
          e
        )
      }
      return (
        n[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, r.jsx)(eX.t3, { availability: "unavailable" })), (n[1] = e))
          : (e = n[1]),
        n[2] !== a.reason || n[3] !== a.status
          ? ((t = (0, r.jsxs)(r.Fragment, {
              children: [
                e,
                "denied" === a.status && "workspace-disabled" === a.reason
                  ? (0, r.jsx)(el.Oi, { modeToggle: null })
                  : (0, r.jsx)(p.u, {}),
              ],
            })),
            (n[2] = a.reason),
            (n[3] = a.status),
            (n[4] = t))
          : (t = n[4]),
        t
      )
    }
  },
  GFXK(e, t, n) {
    var a = n("hOO0")
    let r = new Map([
        ["connector_2128aebfecb84f64a069897515042a44", "google"],
        ["connector_947e0d954944416db111db556030eea6", "google"],
        ["connector_5f3c8c41a1e54ad7a76272c89e2554fa", "google"],
        ["connector_4aaab2856305417b993eca9a216aaf6e", "microsoft"],
        ["connector_e6a7394682e24467ac68c60696f275a4", "microsoft"],
        ["connector_1e4f6a44acf14e3ca1d96672f8c945bc", "microsoft"],
        ["connector_c0f748249d6a42aea4b00fd375570ded", "google"],
        ["connector_246af0940da3457da0e751171dc1ce60", "microsoft"],
      ]),
      l = [...r.keys()]
    function o(e) {
      return e.some(
        ({ plugin: e, canonicalAppId: t, appIds: n }) =>
          e.installed && [t, ...(n ?? [])].some((e) => null != e && r.has((0, a.$)(e))),
      )
    }
    n.d(
      t,
      {},
      {
        $_: o,
        Gb: function (e, t) {
          if (null != t && e.some(({ app: e }) => r.get(e.id) === t)) return t
          for (let t of ["microsoft", "google"]) if (e.some(({ app: e }) => r.get(e.id) === t)) return t
          return null
        },
        bk: l,
        jY: function (e, t) {
          return null == t ? [] : e.filter(({ app: e }) => r.get(e.id) === t)
        },
        nC: function (e, t, n) {
          if (o(n)) return []
          let r = new Map(t.map((e) => [(0, a.$)(e.id), e])),
            i = new Map(e.map((e) => [(0, a.$)(e.id), e]))
          return l.flatMap((e) => {
            let t = r.get(e),
              n = i.get(e)
            return null == n || null == t || "DISABLED_BY_ADMIN" === t.status ? [] : [{ app: n, isReconnecting: !1 }]
          })
        },
        ou: function (e, t) {
          let n = new Map(t.map((e) => [e.id, e])),
            a = new Map(e.map((e) => [e.id, e]))
          return l.flatMap((e) => {
            var t
            let r = n.get(e),
              l = a.get(e)
            return null != l &&
              "boolean" == typeof r?.ready &&
              (t = r).available &&
              null == t.disabled_reason &&
              "DISABLED_BY_ADMIN" !== t.status &&
              (t.can_install || t.installed)
              ? [{ app: l, isConnected: r.ready, isReconnecting: r.installed && !r.ready }]
              : []
          })
        },
      },
    )
  },
  oNhc(e, t, n) {
    var a = n("fo2r"),
      r = n("meUz"),
      l = n("BQbE"),
      o = n("pDRe"),
      i = n("OWtl"),
      s = n("GFXK")
    let d = (0, a.vU)(i.u, (e) => (0, o.ps)({ ...e, appIds: s.bk, productSku: "CONNECTOR_SETTING", enabled: !0 })),
      c = (0, a.vU)(i.u, (e) => (0, o.zh)({ ...e, connectorIds: s.bk, productSku: "CONNECTOR_SETTING" })),
      u = (0, a.vU)(i.u, (e, { scope: t, queryClient: n }) =>
        (0, l.getAppsReadQueryOptions)({
          scope: t,
          queryClient: n,
          appIds: s.bk,
          browserAccountId: e.accountId,
          hostId: r.iwv,
          supportsAppRead: !0,
        }),
      )
    n.d(t, {}, { He: d, Ju: c, te: u })
  },
  zQJS(e, t, n) {
    var a = n("fo2r"),
      r = n("ASxG"),
      l = n("hGHw")
    ;(n("SPnB"), n("jAnS"), n("ad0f"), n("AGHv"), n("nlNF"), n("mI8t"))
    var o = n("Epxj"),
      i = n("OWtl"),
      s = n("kfGJ"),
      d = n("OMIV")
    n("ynVx")
    var c = n("GFXK"),
      u = n("oNhc")
    let f = (0, a.bD)(i.u, (e) => null),
      g = (0, a.bD)(i.u, (e) => null)
    ;(0, a.vP)(i.u, () => null)
    let p = ["name", "enabled", "cooldownHours"]
    ;(0, a.SZ)(
      i.u,
      ({ get: e }) => x(e(d.M9)),
      ({ get: e, set: t }) => {
        let n = e(d.M9)
        if (null == n) return
        let a = () => t(x(n))
        return (n.on("values_updated", a), () => n.off("values_updated", a))
      },
      { isEqual: (e, t) => p.every((n) => e?.[n] === t?.[n]) },
    )
    let m = (0, a.un)(i.u, ({ get: e }) => null)
    ;(0, a.un)(i.u, ({ get: e }) => {
      let t = e(m)
      return null != t && t.presentationKnown && !t.assignmentPending && !t.cooldown
    })
    let h = (0, a.un)(i.u, ({ get: e }) => {
      let t = e(m)
      if (null == t || (!1 === t.treatment && e(g, t.identity)?.visit === t.visit)) return "ineligible"
      if (t.cooldown || e(f, t.identity) === t.visit) return "bypassed"
      if (t.assignmentPending || !t.presentationKnown) return "checking"
      let n = e(l.Q, t.identity),
        a = e(u.Ju, t.identity),
        r = e(o.qF, { accountId: t.identity.accountId, hostId: s.fI, roots: void 0 }),
        i = e(u.te, { ...t.identity }),
        d = [n, a, r, i]
      if (d.some(w)) return "failed"
      if (!d.every(b)) return "checking"
      if (null == r.data || null == a.data || null == i.data) return "failed"
      let p = (0, c.nC)(i.data, a.data, r.data)
      if (0 === p.length) return (0, c.$_)(r.data) ? "ineligible" : "unavailable"
      let h = (0, c.Gb)(p, n.data ?? null)
      return (0, c.jY)(p, h).length > 0 ? "prompt" : "ineligible"
    })
    ;(0, a.un)(i.u, ({ get: e }) => "prompt" === e(h))
    let v = (0, a.un)(i.u, ({ get: e }) => {
        let t = e(h)
        return "checking" === t || "prompt" === t
      }),
      y = (0, a.un)(i.u, ({ get: e }) => "ineligible" !== e(h))
    function x(e) {
      return _(e, "2922477050") ?? _(e, "2922477049")
    }
    function _(e, t) {
      let n = e?.getExperiment(t, { disableExposureLog: !0 })
      return null != n &&
        ((n.__evaluation?.is_user_in_experiment === !0 && !1 !== n.__evaluation.is_experiment_active) ||
          ("launchedGroup" === n.ruleID && n.get("enabled", !1)) ||
          (n.details.reason?.endsWith(":Recognized") === !0 &&
            (n.ruleID.endsWith(":override") || n.ruleID.endsWith(":id_override"))))
        ? {
            name: t,
            enabled: n.get("enabled", !1),
            cooldownHours: r.aig().nonnegative().catch(24).parse(n.get("cooldown_hours", 24)),
          }
        : null
    }
    function b(e) {
      return !e.isPending && !e.isFetching && !e.isError
    }
    function w(e) {
      return e.isError && !e.isFetching
    }
    n.d(t, {}, { Nf: y, bE: v })
  },
  Qjrx(e, t, n) {
    var a = n("niyd"),
      r = n("AApV"),
      l = n("oHzU"),
      o = n("Hoch")
    n.d(
      t,
      {},
      {
        I: function (e) {
          let t,
            n,
            i,
            s = (0, a.c)(12),
            { active: d, beacon: c, mergedStarterVisit: u, product: f } = e,
            g = void 0 === d || d,
            p = void 0 === c ? null : c,
            { starterRow: m, recordMergedStarterVisit: h } = (0, r.useContext)(o.FU),
            v = m?.visitKey,
            y = m?.release
          s[0] !== g || s[1] !== p || s[2] !== f || s[3] !== m?.product
            ? ((t = g && (null == f || m?.product === f) && (null == p || !(0, l.s9)(p))),
              (s[0] = g),
              (s[1] = p),
              (s[2] = f),
              (s[3] = m?.product),
              (s[4] = t))
            : (t = s[4])
          let x = t
          return (
            s[5] !== x || s[6] !== u || s[7] !== h || s[8] !== y || s[9] !== v
              ? ((n = () => {
                  x && (null != u ? h?.(u) : null != v && y?.(v))
                }),
                (i = [x, u, h, y, v]),
                (s[5] = x),
                (s[6] = u),
                (s[7] = h),
                (s[8] = y),
                (s[9] = v),
                (s[10] = n),
                (s[11] = i))
              : ((n = s[10]), (i = s[11])),
            (0, r.useLayoutEffect)(n, i),
            null
          )
        },
      },
    )
  },
  hZ6E(e, t, n) {
    var a = n("fo2r"),
      r = n("QcW8"),
      l = n("ZU27"),
      o = n("gbrq"),
      i = n("tSEg")
    let s = (0, a.bD)(i.GD, (e) => null),
      d = (0, a.un)(i.GD, ({ get: e }) => {
        let t = e(l.It.activeTab$)?.tabId
        return null != t && e(o.SZ) && e(o.yN) && (e(r.kF) || e(r.eN)) && null != e(s, t)
      })
    n.d(
      t,
      {},
      {
        N: function (e, t) {
          let n = Symbol()
          return (
            e.set(s, t, n),
            () => {
              e.get(s, t) === n && e.set(s, t, null)
            }
          )
        },
        h: d,
      },
    )
  },
  Fjd0(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("fo2r"),
      o = n("AApV"),
      i = n("vCWX"),
      s = n("wqvF"),
      d = n("HgLj"),
      c = n("RSwQ"),
      u = n("phoH"),
      f = n("ZOQb")
    let g = (0, o.createContext)(null)
    n.d(
      t,
      {},
      {
        F: function (e) {
          let t,
            n,
            l = (0, r.c)(8),
            s = (0, o.useContext)(g),
            c = !1 === e.showFilePicker || e.readOnly ? null : s,
            u = c?.pickerRef,
            { ref: f } = e
          l[0] !== u || l[1] !== f ? ((t = (e) => (0, d.P)(f, u)(e)), (l[0] = u), (l[1] = f), (l[2] = t)) : (t = l[2])
          let p = t,
            m = null == u ? f : p,
            h = c?.id,
            v = c?.register
          return (
            l[3] !== e || l[4] !== m || l[5] !== h || l[6] !== v
              ? ((n = (0, a.jsx)(i.r, { ...e, ref: m, fileDropTargetId: h, onFileDropTargetChange: v })),
                (l[3] = e),
                (l[4] = m),
                (l[5] = h),
                (l[6] = v),
                (l[7] = n))
              : (n = l[7]),
            n
          )
        },
        q: function (e) {
          let t,
            n,
            i,
            d,
            p,
            m = (0, r.c)(15),
            { children: h, renderSurface: v } = e,
            y = (0, o.useContext)(c.f),
            [x, _] = (0, o.useState)(null),
            b = null != x && y?.composerHost === x,
            w = (0, l.Ul)(b ? f.a : null)
          m[0] !== y
            ? ((t = (e) => {
                ;(_(e), y?.setComposerHost(e))
              }),
              (m[0] = y),
              (m[1] = t))
            : (t = m[1])
          let C = y?.target?.container,
            I = b ? (y?.target?.fileDrop ?? null) : null
          return (
            m[2] !== h || m[3] !== v ? ((n = null == v ? h : v(h)), (m[2] = h), (m[3] = v), (m[4] = n)) : (n = m[4]),
            m[5] !== w || m[6] !== n
              ? ((i = (0, a.jsx)(u.u, { mode: w, children: n })), (m[5] = w), (m[6] = n), (m[7] = i))
              : (i = m[7]),
            m[8] !== I || m[9] !== i
              ? ((d = (0, a.jsx)(g, { value: I, children: i })), (m[8] = I), (m[9] = i), (m[10] = d))
              : (d = m[10]),
            m[11] !== t || m[12] !== C || m[13] !== d
              ? ((p = (0, a.jsx)(s.D, { onHostChange: t, target: C, children: d })),
                (m[11] = t),
                (m[12] = C),
                (m[13] = d),
                (m[14] = p))
              : (p = m[14]),
            p
          )
        },
      },
    )
  },
  ZOQb(e, t, n) {
    var a = n("fo2r"),
      r = n("tSEg")
    let l = (0, a.vP)(r.GD, () => null)
    n.d(t, {}, { a: l })
  },
  UCYd(e, t, n) {
    n.d(
      t,
      {},
      {
        l: function (e) {
          return e instanceof Element && null != e.closest("[data-mcp-form-file-drop]")
        },
      },
    )
  },
  mI8t(e, t, n) {
    var a = n("RqCy"),
      r = n("SPnB"),
      l = n("nlNF"),
      o = n("OWtl")
    let i = (0, a.Ee)(o.u, (e, { get: t }) =>
        e.derived$(null, () => JSON.stringify([t(l.Jw), t(r.chatGptAuthenticatedAccountId$), t(r.o8)])),
      ),
      s = (0, a.Es)(o.u, (e) => e.signal$(null, null))
    ;(0, a.Ee)(o.u, (e, { get: t }) => e.derived$(null, () => t(s) === t(i)))
  },
  KXCj(e, t, n) {
    var a = n("fo2r"),
      r = n("ASxG"),
      l = n("ZU27"),
      o = n("gbrq"),
      i = n("OWtl"),
      s = n("tSEg"),
      d = n("JYRT")
    let c = r.Ikc({ app_ids: r.YOg(r.YjP()).catch([]), mcp_servers: r.YOg(r.YjP()).catch([]) }),
      u = (0, a.i1)(i.u, (e, { get: t }) => {
        if (null == e) return !1
        let n = c.safeParse(t(d.X, "2503859075")?.value)
        return (
          !!n.success &&
          (null != e.connectorId ? n.data.app_ids.includes(e.connectorId) : n.data.mcp_servers.includes(e.server))
        )
      }),
      f = (0, a.un)(s.GD, ({ get: e }) => {
        let t = e(l.It.activeTab$)
        return t?.tabType.composerAppSource != null && e(u, e(p))
      }),
      g = (0, a.i1)(s.GD, (e, { get: t }) => null != e && t(u, (t(o.SZ) ? t(p) : null) ?? e)),
      p = (0, a.un)(s.GD, ({ get: e }) => {
        let t = e(l.It.activeTab$)
        return t?.tabType.composerAppSource?.(t.props)
      })
    n.d(t, {}, { X: g, o: f })
  },
  Fj96(e, t, n) {
    let a = (0, n("H5Qk").YK)({
      editNamedReference: {
        id: "chatgptConversations.referenceImages.menu.edit.ariaLabel",
        defaultMessage: "Edit {name}",
      },
      usedReferenceHeading: {
        id: "chatgptConversations.referenceImages.menu.used.heading",
        defaultMessage: "{count, plural, one {Reference} other {References}}",
      },
      recreateWithHeading: {
        id: "chatgptConversations.referenceImages.menu.recreate.heading",
        defaultMessage: "Recreate with",
      },
      loadingReferences: {
        id: "chatgptConversations.referenceImages.menu.loading.label",
        defaultMessage: "Loading references\u2026",
      },
      retryReferences: {
        id: "chatgptConversations.referenceImages.menu.retry.label",
        defaultMessage: "Retry loading references",
      },
      referenceActionError: {
        id: "chatgptConversations.referenceImages.menu.action.error",
        defaultMessage: "Couldn\u2019t complete this action. Try again",
      },
      uploadImage: { id: "chatgptConversations.referenceImages.uploadImage", defaultMessage: "Upload image" },
      dropImage: {
        id: "chatgptConversations.referenceImages.dropImage",
        defaultMessage: "Drop image to use as reference",
      },
      edit: { id: "chatgptConversations.referenceImages.edit", defaultMessage: "Edit" },
      editTitle: { id: "chatgptConversations.referenceImages.editTitle", defaultMessage: "Edit reference" },
      deleteReference: {
        id: "chatgptConversations.referenceImages.deleteReference",
        defaultMessage: "Delete reference",
      },
      deleteTitle: { id: "chatgptConversations.referenceImages.deleteTitle", defaultMessage: "Delete reference?" },
      deleteDescription: {
        id: "chatgptConversations.referenceImages.deleteDescription",
        defaultMessage: "This reference will be removed. The original image will stay in your Library.",
      },
      deleteDescriptionSpace: {
        id: "chatgptConversations.referenceImages.deleteDescription.space",
        defaultMessage: "This reference will be removed. The original image will stay in your Space.",
      },
      updateError: {
        id: "chatgptConversations.referenceImages.updateError",
        defaultMessage: "Couldn\u2019t update the reference. Try again",
      },
      deleteError: {
        id: "chatgptConversations.referenceImages.deleteError",
        defaultMessage: "Couldn\u2019t delete the reference. Try again",
      },
      updateSuccess: {
        id: "chatgptConversations.referenceImages.updateSuccess.reference",
        defaultMessage: "Updated your reference",
      },
      deleteSuccess: {
        id: "chatgptConversations.referenceImages.deleteSuccess",
        defaultMessage: "Deleted {name} from your references",
      },
      libraryManage: {
        id: "chatgptConversations.referenceImages.libraryManage",
        defaultMessage: "View reference {name}",
      },
      add: { id: "chatgptConversations.referenceImages.add", defaultMessage: "Add" },
      addReference: { id: "chatgptConversations.referenceImages.addReference", defaultMessage: "Add reference" },
      cancel: { id: "chatgptConversations.referenceImages.cancel", defaultMessage: "Cancel" },
      confirmDescription: {
        id: "chatgptConversations.referenceImages.confirmDescription",
        defaultMessage:
          "ChatGPT can use this photo as a reference for future images. Only save photos you own or have permission to use.",
      },
      confirmTitle: { id: "chatgptConversations.referenceImages.confirmTitle", defaultMessage: "Save reference" },
      uploadTitle: { id: "chatgptConversations.referenceImages.uploadTitle", defaultMessage: "Upload reference" },
      createError: {
        id: "chatgptConversations.referenceImages.createError",
        defaultMessage: "Couldn\u2019t add the reference. Try again",
      },
      dismissSuggestion: {
        id: "chatgptConversations.referenceImages.dismissSuggestion",
        defaultMessage: "Dismiss reference suggestion",
      },
      entityAsset: { id: "chatgptConversations.referenceImages.entityAsset", defaultMessage: "Other" },
      entityName: { id: "chatgptConversations.referenceImages.entityName", defaultMessage: "Name" },
      entityPerson: { id: "chatgptConversations.referenceImages.entityPerson", defaultMessage: "Friends" },
      entityPet: { id: "chatgptConversations.referenceImages.entityPet", defaultMessage: "Pets" },
      entityPlace: { id: "chatgptConversations.referenceImages.entityPlace", defaultMessage: "Spaces" },
      entitySelf: { id: "chatgptConversations.referenceImages.entitySelf", defaultMessage: "Me" },
      entityType: { id: "chatgptConversations.referenceImages.entityType", defaultMessage: "Reference type" },
      firstUseDescription: {
        id: "chatgptConversations.referenceImages.firstUseDescription",
        defaultMessage: "Save your photos so ChatGPT can personalize future images.",
      },
      firstUsePreview: {
        id: "chatgptConversations.referenceImages.firstUsePreview.subject",
        defaultMessage:
          "Create an image of <reference>{entityType, select, self {me} pet {my pet} person {my friend} place {my space} named {{name}} other {this reference}}</reference>",
      },
      firstUseTitle: {
        id: "chatgptConversations.referenceImages.firstUseTitle",
        defaultMessage: "Make image creation easier",
      },
      firstUseTry: { id: "chatgptConversations.referenceImages.firstUseTry", defaultMessage: "Try it" },
      libraryHeading: { id: "chatgptConversations.referenceImages.libraryHeading", defaultMessage: "References" },
      moreReferencesCount: {
        id: "chatgptConversations.referenceImages.moreReferencesCount",
        defaultMessage: "+{count}",
      },
      save: { id: "chatgptConversations.referenceImages.save", defaultMessage: "Save" },
      saveSuccess: {
        id: "chatgptConversations.referenceImages.saveSuccess.library",
        defaultMessage: "Reference saved. You can manage your saved references in Library.",
      },
      saveSuccessSpace: {
        id: "chatgptConversations.referenceImages.saveSuccess.space",
        defaultMessage: "Reference saved. You can manage your saved references in Space.",
      },
      selfEntityName: { id: "chatgptConversations.referenceImages.selfEntityName", defaultMessage: "Self" },
      selfMention: { id: "chatgptConversations.referenceImages.selfMention", defaultMessage: "me" },
      overlayAddLabel: {
        id: "chatgptConversations.referenceImages.overlayAddLabel",
        defaultMessage: "Add this image as a reference",
      },
      usedReferencesLabel: {
        id: "chatgptConversations.referenceImages.usedReferencesLabel",
        defaultMessage: "{count, plural, one {Show the reference used} other {Show the # references used}}",
      },
    })
    n.d(t, {}, { T: a })
  },
  ddyq(e, t, n) {
    var a = n("gUEK")
    n.d(
      t,
      {},
      {
        t: function (e) {
          return (t, n) =>
            n.replace(
              /translate([XY])\((-?[\d.]+(?:e[+-]?\d+)?)px\)/g,
              (t, n, r) => `translate${n}(${(0, a.K)(Number(r), e)}px)`,
            )
        },
      },
    )
  },
  ONXT(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("AApV"),
      o = n("Uokk"),
      i = n("JIuM"),
      s = n("LhhH"),
      d = n("ygO2"),
      c = n("fUne"),
      u = n("mUDD"),
      f = n("bVeK"),
      g = n("v0Gf"),
      p = n("V7Gd"),
      m = n("pPxA"),
      h = n("hZax")
    function v(e) {
      return e.preventDefault()
    }
    function y(e) {
      let t,
        n = (0, r.c)(3),
        { name: l, url: o } = e,
        d = (0, i.Dv)(o),
        c = l ?? null
      return (
        n[0] !== d || n[1] !== c
          ? ((t = (0, a.jsx)(s.e, { alt: "", name: c, src: d, size: "lg" })), (n[0] = d), (n[1] = c), (n[2] = t))
          : (t = n[2]),
        t
      )
    }
    function x(e) {
      let t,
        n,
        i,
        s,
        c,
        p,
        h,
        v,
        y,
        x,
        b,
        w = (0, r.c)(31),
        { policyText: C, error: I, action: M, acknowledgeRef: S } = e,
        [E, T] = (0, l.useState)(!1),
        [A, P] = (0, l.useState)(!1),
        j = (0, l.useId)(),
        k = (0, l.useRef)(null),
        U = (0, l.useRef)(null),
        R = E ? "none" : "mask"
      w[0] !== S || w[1] !== E
        ? ((t = (e) => {
            E || (e || document.activeElement !== U.current || S.current?.focus(), P(e))
          }),
          (w[0] = S),
          (w[1] = E),
          (w[2] = t))
        : (t = w[2])
      let D = E ? "min-h-0 flex-1 overflow-y-auto" : "max-h-40 overflow-hidden"
      return (
        w[3] !== A
          ? ((n = () => {
              A && T(!0)
            }),
            (w[3] = A),
            (w[4] = n))
          : (n = w[4]),
        w[5] !== j || w[6] !== n
          ? ((i = { id: j, ref: k, onFocusCapture: n }), (w[5] = j), (w[6] = n), (w[7] = i))
          : (i = w[7]),
        w[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = { a: _ }), (c = { kind: "inherit" }), (w[8] = s), (w[9] = c))
          : ((s = w[8]), (c = w[9])),
        w[10] !== C
          ? ((p = (0, a.jsx)(m.o, {
              components: s,
              textStyle: c,
              className: "[--markdown-font-size:var(--text-document)]! [--markdown-line-height:22px]!",
              children: C,
            })),
            (w[10] = C),
            (w[11] = p))
          : (p = w[11]),
        w[12] !== R || w[13] !== t || w[14] !== D || w[15] !== i || w[16] !== p
          ? ((h = (0, a.jsx)(u.OO, {
              spacing: "large",
              className: "min-h-0 flex-1",
              children: (0, a.jsx)(g.Q, {
                className: "relative flex min-h-0 flex-1 flex-col",
                fade: R,
                onOverflowChange: t,
                scrollClassName: D,
                scrollProps: i,
                children: p,
              }),
            })),
            (w[12] = R),
            (w[13] = t),
            (w[14] = D),
            (w[15] = i),
            (w[16] = p),
            (w[17] = h))
          : (h = w[17]),
        w[18] !== I
          ? ((v = null != I ? (0, a.jsx)(u.OO, { children: I }) : null), (w[18] = I), (w[19] = v))
          : (v = w[19]),
        w[20] !== j || w[21] !== E || w[22] !== A
          ? ((y = A
              ? (0, a.jsxs)(d.$, {
                  ref: U,
                  className: "me-auto",
                  size: "takeoverHeroAction",
                  color: "ghostSecondary",
                  type: "button",
                  "aria-controls": j,
                  "aria-expanded": E,
                  onClick: () => {
                    ;(null != k.current && (k.current.scrollTop = 0), T(!E))
                  },
                  children: [
                    (0, a.jsx)(f.HIf, { className: E ? "size-4 rotate-180" : "size-4", "aria-hidden": !0 }),
                    E
                      ? (0, a.jsx)(o.A, { id: "workspacePolicy.showLess", defaultMessage: "Show less" })
                      : (0, a.jsx)(o.A, { id: "workspacePolicy.showMore", defaultMessage: "Show more" }),
                  ],
                })
              : null),
            (w[20] = j),
            (w[21] = E),
            (w[22] = A),
            (w[23] = y))
          : (y = w[23]),
        w[24] !== M || w[25] !== y
          ? ((x = (0, a.jsx)(u.OO, {
              spacing: "large",
              children: (0, a.jsxs)(u.Es, { expandSingleButton: !1, children: [y, M] }),
            })),
            (w[24] = M),
            (w[25] = y),
            (w[26] = x))
          : (x = w[26]),
        w[27] !== v || w[28] !== x || w[29] !== h
          ? ((b = (0, a.jsxs)(a.Fragment, { children: [h, v, x] })), (w[27] = v), (w[28] = x), (w[29] = h), (w[30] = b))
          : (b = w[30]),
        b
      )
    }
    function _(e) {
      let t,
        n = (0, r.c)(3),
        { children: l, href: o } = e
      return (
        n[0] !== l || n[1] !== o
          ? ((t = (0, a.jsx)(p.t, { href: o, openTarget: "external-browser", children: l })),
            (n[0] = l),
            (n[1] = o),
            (n[2] = t))
          : (t = n[2]),
        t
      )
    }
    n.d(
      t,
      {},
      {
        Q: function (e) {
          let t,
            n,
            i,
            s,
            f,
            g,
            p,
            b,
            w,
            C,
            I,
            M,
            S = (0, r.c)(37),
            { workspaceName: E, workspaceLogoUrl: T, policyText: A, pending: P, error: j, onAcknowledge: k } = e,
            U = void 0 !== P && P,
            R = void 0 !== j && j,
            D = (0, l.useRef)(null),
            F = (0, h.Zj)("2469870962")
          S[0] !== R
            ? ((t = R
                ? (0, a.jsx)("p", {
                    role: "alert",
                    children: (0, a.jsx)(o.A, {
                      id: "workspacePolicy.error",
                      defaultMessage: "Couldn\u2019t complete the workspace policy acknowledgment. Please try again.",
                    }),
                  })
                : null),
              (S[0] = R),
              (S[1] = t))
            : (t = S[1])
          let N = t,
            O = F ? "takeoverHeroAction" : "default"
          ;(S[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, a.jsx)(o.A, { id: "workspacePolicy.acknowledge", defaultMessage: "Acknowledge" })), (S[2] = n))
            : (n = S[2]),
            S[3] !== U || S[4] !== F || S[5] !== O
              ? ((i = (0, a.jsx)(d.$, {
                  ref: D,
                  size: O,
                  autoFocus: F,
                  disabled: U,
                  loading: U,
                  type: "submit",
                  children: n,
                })),
                (S[3] = U),
                (S[4] = F),
                (S[5] = O),
                (S[6] = i))
              : (i = S[6]))
          let G = i,
            L = F ? "wide" : "xxxwideTall"
          S[7] === Symbol.for("react.memo_cache_sentinel") ? ((s = { onEscapeKeyDown: v }), (S[7] = s)) : (s = S[7])
          let H = F ? "scrollable" : "full"
          S[8] !== k || S[9] !== U
            ? ((f = (e) => {
                ;(e.preventDefault(), U || k())
              }),
              (S[8] = k),
              (S[9] = U),
              (S[10] = f))
            : (f = S[10])
          let q = F ? "gap-3" : void 0
          S[11] !== F || S[12] !== T || S[13] !== E
            ? ((g = F ? (0, a.jsx)(y, { name: E, url: T }) : null), (S[11] = F), (S[12] = T), (S[13] = E), (S[14] = g))
            : (g = S[14])
          let B = F ? "text-heading-sm leading-[26px] font-semibold sm:text-heading-md sm:leading-7" : void 0
          return (
            S[15] !== E
              ? ((p =
                  null != E
                    ? (0, a.jsx)(o.A, {
                        id: "workspacePolicy.welcome",
                        defaultMessage: "Welcome to the {workspaceName} workspace",
                        values: { workspaceName: E },
                      })
                    : (0, a.jsx)(o.A, { id: "workspacePolicy.title", defaultMessage: "Workspace policy" })),
                (S[15] = E),
                (S[16] = p))
              : (p = S[16]),
            S[17] !== B || S[18] !== p
              ? ((b = (0, a.jsx)(u.c7, {
                  className: "select-none",
                  title: (0, a.jsx)(c.L3, { className: B, children: p }),
                })),
                (S[17] = B),
                (S[18] = p),
                (S[19] = b))
              : (b = S[19]),
            S[20] !== q || S[21] !== g || S[22] !== b
              ? ((w = (0, a.jsxs)(u.OO, { className: q, children: [g, b] })),
                (S[20] = q),
                (S[21] = g),
                (S[22] = b),
                (S[23] = w))
              : (w = S[23]),
            S[24] !== G || S[25] !== A || S[26] !== F || S[27] !== N
              ? ((C = F
                  ? (0, a.jsx)(x, { policyText: A, error: N, action: G, acknowledgeRef: D }, A)
                  : (0, a.jsxs)(a.Fragment, {
                      children: [
                        (0, a.jsxs)(u.OO, {
                          className: "min-h-0 flex-1 overflow-y-auto",
                          children: [
                            (0, a.jsx)(m.o, { components: { a: _ }, textStyle: { kind: "small" }, children: A }),
                            N,
                          ],
                        }),
                        (0, a.jsx)(u.OO, { children: (0, a.jsx)(u.Es, { expandSingleButton: !1, children: G }) }),
                      ],
                    })),
                (S[24] = G),
                (S[25] = A),
                (S[26] = F),
                (S[27] = N),
                (S[28] = C))
              : (C = S[28]),
            S[29] !== f || S[30] !== w || S[31] !== C || S[32] !== H
              ? ((I = (0, a.jsxs)(u.R4, { as: "form", size: H, onSubmit: f, children: [w, C] })),
                (S[29] = f),
                (S[30] = w),
                (S[31] = C),
                (S[32] = H),
                (S[33] = I))
              : (I = S[33]),
            S[34] !== I || S[35] !== L
              ? ((M = (0, a.jsx)(c.lG, {
                  open: !0,
                  shouldIgnoreClickOutside: !0,
                  showDialogClose: !1,
                  size: L,
                  contentProps: s,
                  children: I,
                })),
                (S[34] = I),
                (S[35] = L),
                (S[36] = M))
              : (M = S[36]),
            M
          )
        },
      },
    )
  },
  qqut(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("fo2r"),
      o = n("To5n"),
      i = n("fILU"),
      s = n("SAA4"),
      d = n("OAko"),
      c = n("X6Vn"),
      u = n("zQJS"),
      f = n("OWtl"),
      g = n("ONXT"),
      p = n("StaQ"),
      m = n("CsbC")
    function h(e) {
      let t,
        n,
        d,
        u,
        f,
        g = (0, r.c)(16),
        { surface: h, availability: x, announcementSourceId: _ } = e,
        b = void 0 === h ? "chat" : h,
        w = void 0 === x ? "available" : x,
        { key: C } = (0, o.zy)()
      g[0] !== w || g[1] !== b
        ? ((t = "available" === w ? { chat: m.lC, work: m.PY, codex: m.Fd }[b] : null),
          (g[0] = w),
          (g[1] = b),
          (g[2] = t))
        : (t = g[2])
      let I = (0, l.Ul)(t),
        M = (0, c.LL)(p.B)
      g[3] !== I || g[4] !== M
        ? ((n =
            I?.status !== "required" || M ? null : (0, a.jsx)(y, { ...I }, I.identity.accountId + I.identity.userId)),
          (g[3] = I),
          (g[4] = M),
          (g[5] = n))
        : (n = g[5])
      let S = n
      g[6] !== _ || g[7] !== C || g[8] !== b
        ? ((d = _ ?? ("chat" === b ? (0, s.Ys)(C) : null)), (g[6] = _), (g[7] = C), (g[8] = b), (g[9] = d))
        : (d = g[9])
      let E = d
      if (null == E) return S
      let T = "unavailable" === w || I?.status === "hidden" ? "ineligible" : "loading"
      return (
        g[10] !== E || g[11] !== T
          ? ((u = (0, a.jsx)(i.F, { source: "workspace-policy", candidate: { id: E, status: T, render: v } })),
            (g[10] = E),
            (g[11] = T),
            (g[12] = u))
          : (u = g[12]),
        g[13] !== S || g[14] !== u
          ? ((f = (0, a.jsxs)(a.Fragment, { children: [u, S] })), (g[13] = S), (g[14] = u), (g[15] = f))
          : (f = g[15]),
        f
      )
    }
    function v() {
      return null
    }
    function y(e) {
      let t,
        n,
        o,
        i = (0, r.c)(12),
        { identity: s, policyText: c } = e,
        u = (0, l.gh)(f.u)
      i[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { preview: !1 }), (i[0] = t)) : (t = i[0])
      let { data: p } = (0, d.YL)(void 0, t),
        { isPending: h, isError: v } = (0, l._U)(m.CF, s),
        y = p?.id === s.accountId ? p.name : void 0,
        x = p?.id === s.accountId ? p.profile_picture_url : void 0
      return (
        i[1] !== s || i[2] !== c || i[3] !== u
          ? ((n = () => {
              let e = u.get(m.CF, s)
              e.isPending || e.mutate(c)
            }),
            (i[1] = s),
            (i[2] = c),
            (i[3] = u),
            (i[4] = n))
          : (n = i[4]),
        i[5] !== v || i[6] !== h || i[7] !== c || i[8] !== y || i[9] !== x || i[10] !== n
          ? ((o = (0, a.jsx)(g.Q, {
              workspaceName: y,
              workspaceLogoUrl: x,
              policyText: c,
              pending: h,
              error: v,
              onAcknowledge: n,
            })),
            (i[5] = v),
            (i[6] = h),
            (i[7] = c),
            (i[8] = y),
            (i[9] = x),
            (i[10] = n),
            (i[11] = o))
          : (o = i[11]),
        o
      )
    }
    n.d(
      t,
      {},
      {
        Mc: function (e) {
          let t,
            n,
            i = (0, r.c)(8),
            { mode: d } = e,
            { pathname: c, search: f } = (0, o.zy)(),
            g = (0, l.Ul)(u.bE) ? "unavailable" : "available"
          return (
            i[0] !== d || i[1] !== c || i[2] !== f
              ? ((t = (0, s.VU)(c, f, d)), (i[0] = d), (i[1] = c), (i[2] = f), (i[3] = t))
              : (t = i[3]),
            i[4] !== d || i[5] !== g || i[6] !== t
              ? ((n = (0, a.jsx)(h, { surface: d, availability: g, announcementSourceId: t })),
                (i[4] = d),
                (i[5] = g),
                (i[6] = t),
                (i[7] = n))
              : (n = i[7]),
            n
          )
        },
        cS: function (e) {
          let t,
            n,
            l = (0, r.c)(2),
            { isWorkConversation: o, hasConversationContent: i, hasLoadError: s } = e
          return (
            (t = o ? "unavailable" : i ? "available" : s ? "unavailable" : "pending"),
            l[0] !== t ? ((n = (0, a.jsx)(h, { availability: t })), (l[0] = t), (l[1] = n)) : (n = l[1]),
            n
          )
        },
        t3: h,
      },
    )
  },
  StaQ(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("fo2r"),
      o = n("AApV"),
      i = n("SPnB"),
      s = n("OAko"),
      d = n("OWtl"),
      c = n("ONXT"),
      u = n("CsbC")
    n.d(
      t,
      {},
      {
        B: function (e) {
          let t,
            n,
            f,
            g,
            p,
            m = (0, r.c)(17),
            { identity: h, policyText: v, onClose: y } = e,
            x = (0, l.gh)(d.u),
            _ = (0, l.Ul)(i.chatGptAuthenticatedAccountId$),
            b = (0, l.Ul)(i.chatGptAuthenticatedUserId$)
          m[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { preview: !1 }), (m[0] = t)) : (t = m[0])
          let { data: w } = (0, s.YL)(void 0, t),
            { isPending: C, isError: I } = (0, l._U)(u.CF, h),
            M = _ === h.accountId && b === h.userId
          if (
            (m[1] !== M || m[2] !== y
              ? ((n = () => {
                  M || y()
                }),
                (f = [M, y]),
                (m[1] = M),
                (m[2] = y),
                (m[3] = n),
                (m[4] = f))
              : ((n = m[3]), (f = m[4])),
            (0, o.useEffect)(n, f),
            !M)
          )
            return null
          let S = w?.id === h.accountId ? w.name : void 0,
            E = w?.id === h.accountId ? w.profile_picture_url : void 0
          return (
            m[5] !== h || m[6] !== y || m[7] !== v || m[8] !== x
              ? ((g = () => {
                  let e = x.get(u.CF, h)
                  e.isPending ||
                    e.mutate(v, {
                      onSuccess: () => {
                        x.get(i.chatGptAuthenticatedAccountId$) === h.accountId &&
                          x.get(i.chatGptAuthenticatedUserId$) === h.userId &&
                          y()
                      },
                    })
                }),
                (m[5] = h),
                (m[6] = y),
                (m[7] = v),
                (m[8] = x),
                (m[9] = g))
              : (g = m[9]),
            m[10] !== I || m[11] !== C || m[12] !== v || m[13] !== S || m[14] !== E || m[15] !== g
              ? ((p = (0, a.jsx)(c.Q, {
                  workspaceName: S,
                  workspaceLogoUrl: E,
                  policyText: v,
                  pending: C,
                  error: I,
                  onAcknowledge: g,
                })),
                (m[10] = I),
                (m[11] = C),
                (m[12] = v),
                (m[13] = S),
                (m[14] = E),
                (m[15] = g),
                (m[16] = p))
              : (p = m[16]),
            p
          )
        },
      },
    )
  },
  pZuV(e, t, n) {
    let a = (0, n("xvF4").a)({
      name: "stop-fill-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 3.141235, y: 3.141113, width: 9.716797, height: 9.716797 },
        visualBounds: { x: 3.141235, y: 3.141113, width: 9.716797, height: 9.716797 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 3.141235, y: 3.141113, width: 9.716797, height: 9.716797 },
        center: { x: 7.999634, y: 7.999512 },
        insets: { top: 3.141113, right: 3.141968, bottom: 3.14209, left: 3.141235 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.999634, y: 7.999512 }, foreground: { x: 7.999634, y: 7.999512 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10.4625 3.1375c1.325 0 2.4 1.075 2.4 2.4v4.925c0 1.325-1.075 2.4-2.4 2.4h-4.925c-1.325 0-2.4-1.075-2.4-2.4v-4.925c0-1.325 1.075-2.4 2.4-2.4h4.925z" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { L: a })
  },
  dUva(e, t, n) {
    let a = (0, n("xvF4").a)({
      name: "triangle-exclamation-mark-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.182861, y: 2.03125, width: 13.633759, height: 11.82666 },
        visualBounds: { x: 1.182861, y: 2.03125, width: 13.633759, height: 11.82666 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.182861, y: 2.03125, width: 13.633759, height: 11.82666 },
        center: { x: 7.999741, y: 7.94458 },
        insets: { top: 2.03125, right: 1.18338, bottom: 2.14209, left: 1.182861 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.999741, y: 7.94458 }, foreground: { x: 7.999741, y: 7.94458 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8.0875 10.05c0.4125 0.05 0.725 0.4 0.725 0.8125 0 0.45-0.3625 0.825-0.8125 0.825-0.425 0-0.775-0.325-0.8125-0.7375l0-0.0875 0-0.075c0.0375-0.4125 0.3875-0.7375 0.8125-0.7375l0.0875 0z" fill="currentColor"/> <path d="M8 5.8125c0.2875 0 0.525 0.225 0.525 0.525v2.1625c0 0.2875-0.2375 0.525-0.525 0.525-0.2875 0-0.525-0.2375-0.525-0.525v-2.1625c0-0.3 0.2375-0.525 0.525-0.525z" fill="currentColor"/> <path fill-rule="evenodd" clip-rule="evenodd" d="M6.4125 2.925c0.725-1.1875 2.45-1.1875 3.175 0l4.95 8.1c0.7625 1.2375-0.125 2.8375-1.5875 2.8375h-9.9125c-1.45 0-2.3375-1.6-1.575-2.8375l4.95-8.1zM8.6875 3.4625c-0.3125-0.5125-1.0625-0.5125-1.375 0l-4.9625 8.1125c-0.325 0.5375 0.0625 1.2375 0.6875 1.2375h9.9125c0.6375 0 1.025-0.7 0.7-1.2375l-4.9625-8.1125z" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { A: a })
  },
}
//# sourceMappingURL=386502.463c4ece70.js.map
