export const __rspack_esm_ids = [916431]
export const __webpack_modules__ = {
  vK2O(e, t, n) {
    var a = n("alUj")
    ;(n("AApV"),
      (t.A = (e) =>
        (0, a.jsx)("svg", {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, a.jsx)("path", {
            d: "M9.33467 12.5V4.93978L7.13738 7.13707C6.87768 7.39677 6.45567 7.39677 6.19597 7.13707C5.93655 6.87747 5.93666 6.45631 6.19597 6.19664L9.52998 2.86263L9.63447 2.77767C9.8925 2.60753 10.2433 2.63564 10.4704 2.86263L13.8044 6.19664L13.8894 6.30114C14.0598 6.55925 14.0316 6.90985 13.8044 7.13707C13.5772 7.36417 13.2265 7.39245 12.9685 7.22203L12.864 7.13707L10.6647 4.9388V12.5C10.6647 12.8673 10.367 13.1651 9.99971 13.1651C9.63259 13.1649 9.33467 12.8672 9.33467 12.5ZM3.33334 11.8353C3.70061 11.8353 3.99838 12.1331 3.99838 12.5004V12.6664C3.99838 13.3773 3.99929 13.8708 4.03061 14.2543C4.0613 14.6299 4.11812 14.8414 4.19858 14.9994L4.26889 15.1263C4.4452 15.4138 4.69823 15.6482 5.00034 15.8021L5.13022 15.8578C5.27399 15.9092 5.4635 15.9471 5.74545 15.9701C6.12897 16.0014 6.62231 16.0013 7.33334 16.0013H12.6664C13.3772 16.0013 13.8708 16.0014 14.2542 15.9701C14.6296 15.9394 14.8414 15.8825 14.9994 15.8021L15.1263 15.7308C15.4137 15.5545 15.6482 15.3014 15.8021 14.9994L15.8578 14.8695C15.9092 14.7258 15.947 14.5361 15.9701 14.2543C16.0014 13.8708 16.0013 13.3772 16.0013 12.6664V12.5004C16.0013 12.1332 16.2992 11.8355 16.6664 11.8353C17.0336 11.8353 17.3314 12.1331 17.3314 12.5004V12.6664C17.3314 13.3554 17.332 13.9125 17.2953 14.3627C17.2625 14.7636 17.1975 15.1248 17.0531 15.4613L16.9867 15.6039C16.7212 16.1248 16.3173 16.5606 15.8216 16.8646L15.6039 16.9867C15.2271 17.1787 14.8206 17.2579 14.3626 17.2953C13.9124 17.3321 13.3554 17.3314 12.6664 17.3314H7.33334C6.64425 17.3314 6.0873 17.3321 5.63706 17.2953C5.23651 17.2626 4.87562 17.1982 4.5394 17.0541L4.39682 16.9867C3.8757 16.7212 3.4392 16.3175 3.1351 15.8217L3.01303 15.6039C2.82106 15.2271 2.74186 14.8207 2.70444 14.3627C2.66767 13.9125 2.66831 13.3554 2.66831 12.6664V12.5004C2.66831 12.1331 2.96607 11.8353 3.33334 11.8353Z",
            fill: "currentColor",
          }),
        })))
  },
  y7e5(e, t, n) {
    var a = n("alUj")
    ;(n("AApV"),
      (t.A = (e) =>
        (0, a.jsxs)("svg", {
          width: 24,
          height: 24,
          viewBox: "0 0 24 24",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: [
            (0, a.jsx)("path", {
              d: "M13 9.50004L20 9.5",
              stroke: "currentColor",
              strokeWidth: 2,
              strokeLinecap: "round",
            }),
            (0, a.jsx)("path", {
              d: "M13 14.5L17 14.5",
              stroke: "currentColor",
              strokeWidth: 2,
              strokeLinecap: "round",
            }),
            (0, a.jsx)("path", {
              d: "M6.23999 4V9",
              stroke: "currentColor",
              strokeWidth: 1.8,
              strokeLinecap: "round",
              strokeLinejoin: "round",
            }),
            (0, a.jsx)("path", {
              d: "M6.23999 15V20",
              stroke: "currentColor",
              strokeWidth: 1.8,
              strokeLinecap: "round",
              strokeLinejoin: "round",
            }),
            (0, a.jsx)("path", {
              d: "M3.74009 16.5L6.24009 14L8.74009 16.5",
              stroke: "currentColor",
              strokeWidth: 2,
              strokeLinecap: "round",
              strokeLinejoin: "round",
            }),
            (0, a.jsx)("path", {
              d: "M8.74009 7.5L6.24009 10L3.74009 7.5",
              stroke: "currentColor",
              strokeWidth: 2,
              strokeLinecap: "round",
              strokeLinejoin: "round",
            }),
          ],
        })))
  },
  AtEl(e, t, n) {
    var a = n("Jaao")
    let r = "inProgressSendId",
      i = "senderLinkId",
      l = "emailAction",
      s = /<([^<>]+)>/
    function o(e) {
      let t = [],
        n = new Set()
      for (let r of p(e)) {
        let e = r.toLowerCase()
        !(0, a.SW)(r) || n.has(e) || (n.add(e), t.push(r))
      }
      return t
    }
    function d(e) {
      return p(e).some((e) => !(0, a.SW)(e))
    }
    function u(e) {
      return "sending_in_progress" === e.kind || "polling_final" === e.kind
    }
    function c(e) {
      if (null == e || "object" != typeof e) return
      let { type: t, referenceMessageId: n, provider: a } = e
      if ("reply" !== t || "string" != typeof n || "string" != typeof a) return
      let r = n.trim(),
        i = a.trim()
      if (0 !== r.length && ("gmail" === i || "outlook" === i)) return { type: t, referenceMessageId: r, provider: i }
    }
    function p(e) {
      let t = []
      for (let n of e.split(/[;,\n]+/)) {
        let e = n.trim()
        0 !== e.length && t.push(e.match(s)?.[1]?.trim() ?? e)
      }
      return t
    }
    n.d(
      t,
      {},
      {
        E3: function (e) {
          return e?.isSent === !0
        },
        Em: u,
        GF: function (e) {
          return e.flatMap(({ link: e, needsReconnect: t, provider: n }) => {
            if (null == e) return []
            let a = e.ownerEmail?.trim() || void 0,
              r = a || e.ownerName?.trim() || e.name.trim() || void 0
            return null == r ? [] : [{ id: e.id, label: r, needsReconnect: t, ownerEmail: a, provider: n }]
          })
        },
        HM: l,
        Hi: o,
        Rc: d,
        Uj: function (e) {
          return c(e?.[l])
        },
        aZ: function ({
          sendId: e,
          selectedSenderAccount: t,
          recipient: n,
          cc: a,
          bcc: r,
          subject: i,
          body: l,
          sourceId: s,
          sourceType: u,
          emailAction: c,
        }) {
          let p = o(n),
            m = o(a),
            h = o(r)
          return null != c && c.provider !== t.provider
            ? {
                status: "error",
                error: "provider_mismatch",
                errorMessage: `Selected ${t.provider} sender cannot reply to a ${c.provider} message.`,
              }
            : !(function ({ to: e, cc: t, bcc: n }) {
                  return d(e) || d(t) || d(n)
                })({ to: n, cc: a, bcc: r })
              ? !(function ({ to: e, cc: t, bcc: n }) {
                  return e.length > 0 || t.length > 0 || n.length > 0
                })({ to: p, cc: m, bcc: h })
                ? { status: "error", error: "missing_recipients" }
                : {
                    status: "success",
                    request: {
                      send_id: e,
                      link_id: t.id,
                      to: p,
                      cc: m,
                      bcc: h,
                      subject: i,
                      body: l,
                      ...(null == s ? {} : { source_id: s }),
                      ...(null == u ? {} : { source_type: u }),
                      ...(null == c ? {} : { email_action: c.type, reference_message_id: c.referenceMessageId }),
                    },
                  }
              : { status: "error", error: "invalid_recipients" }
        },
        eE: function (e) {
          return u(e) || "success_sent" === e.kind
        },
        fZ: function (e) {
          let t = e?.[r]
          return "string" == typeof t && t.length > 0 ? t : null
        },
        ry: i,
        te: r,
        w: function (e) {
          let t = e?.[i]
          return "string" == typeof t ? t : void 0
        },
        xi: c,
      },
    )
  },
  SWlc(e, t, n) {
    n.d(
      t,
      {},
      {
        PR: function (e) {
          return e?.allowGlobalPersistentApproval !== !1
        },
        VQ: "all-sites",
        o8: "browser_use_persistent_approval_scope",
      },
    )
  },
  DDpB(e, t, n) {
    n.d(t, { u: () => U })
    var a = n("alUj"),
      r = n("niyd"),
      i = n("fo2r"),
      l = n("AApV"),
      s = n("Uokk"),
      o = n("q3HK"),
      d = n("ygO2"),
      u = n("FrrB"),
      c = n("OWtl"),
      p = n("IO5C"),
      m = n("moHC"),
      h = n("kjzf"),
      f = n("x1Sp"),
      g = n("SPnB"),
      v = n("OFP1"),
      y = n("YJm0"),
      b = n("yGJW"),
      I = n("v2mk"),
      x = n("D015"),
      w = n("ChYf"),
      _ = n("w5lF"),
      A = n("eShZ")
    function j(e) {
      if (!(e instanceof A.FetchError)) return { clientErrorType: "client_error" }
      let t = e.diagnosticError instanceof _.rX ? e.diagnosticError : void 0
      return {
        clientErrorType: "invalid_json_response" === e.errorCode ? "invalid_json_response" : "request_failed",
        errorCode: _.m.parse(e.errorCode ?? t?.code),
        statusCode: (0, x.At)(e.responseStatus),
        isNetworkError: "network" === e.errorKind,
        ...(0, _.gT)(t),
        ...e.requestDiagnostics,
      }
    }
    let S = (0, i.vP)(c.u, null),
      k = (0, i.SZ)(
        c.u,
        ({ scope: e }) => M(e),
        ({ scope: e, get: t, set: n }) => {
          t(g.PO)
          let a = M(e)
          return (
            n(a),
            e.queryClient.getQueryCache().subscribe((t) => {
              ;("added" === t.type || "updated" === t.type || "removed" === t.type) &&
                a.keys.some((e) => (0, h.MK)({ queryKey: e, exact: !0 }, t.query)) &&
                n(M(e))
            })
          )
        },
      )
    function M(e) {
      let { authenticatedAccountId: t } = e.get(g.PO),
        n = e.query.snapshot(y.f, t),
        a = null == t ? void 0 : e.query.snapshot(v.Jk, t)
      return {
        keys: [n.queryKey, ...(null == a ? [] : [a.queryKey])],
        inventory: e.queryClient.getQueryState(n.queryKey),
        settings: null == a ? void 0 : e.queryClient.getQueryState(a.queryKey),
      }
    }
    function C() {
      let e,
        t = (0, r.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(d.$, {
              color: "primary",
              size: "recoveryAction",
              onClick: T,
              children: (0, a.jsx)(s.A, { id: "home.accountAccessError.reload", defaultMessage: "Reload" }),
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    function T() {
      return window.location.reload()
    }
    function P() {
      let e,
        t = (0, r.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(s.A, {
              id: "home.accountAccessError.description",
              defaultMessage: "Try reloading, or sign out and sign in again",
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    function U(e) {
      let t,
        n,
        o,
        h,
        x,
        _,
        A = (0, r.c)(8),
        { presentationId: T } = e,
        U = void 0 === T ? "home_account_access_error" : T,
        O = (0, i.gh)(c.u),
        R = (0, l.useRef)(!1)
      return (
        A[0] !== U || A[1] !== O
          ? ((t = () =>
              O.watch((e) => {
                let t,
                  { get: n } = e,
                  a = n(b.YV),
                  r = n(g.PO),
                  i = n(f.A, { accountId: r.authenticatedAccountId, userId: r.authenticatedUserId ?? null })
                if (n(i.isPending$)) return
                n(k)
                let { inventory: l, settings: s } = M(O)
                if (a === b.Cg) return
                let o = (function (e) {
                    let t = e.get(g.PO)
                    if (t.authLoading) return { errorReason: "auth_loading" }
                    if ("chatgpt" !== t.authMethod) return { errorReason: "not_chatgpt_auth" }
                    if (!t.hasChatGptToken) return { errorReason: "missing_token" }
                    let n = t.authenticatedAccountId
                    if (null == n) return { errorReason: "missing_account_identity" }
                    let a = e.query.snapshot(y.f, n),
                      r = e.queryClient.getQueryState(a.queryKey)
                    if (r?.status === "error") return { errorReason: "account_inventory_failed", ...j(r.error) }
                    if (r?.status === "pending") return { errorReason: "account_inventory_pending" }
                    let i = a.getData()
                    if (null == i) return { errorReason: "account_inventory_unavailable" }
                    let l = i.account_ordering.map((e) => i.accounts[e]).find((e) => e?.account.account_id === n)
                    if (null == l)
                      return {
                        errorReason:
                          0 === i.account_ordering.length ? "account_inventory_empty" : "selected_account_missing",
                      }
                    if (!1 === l.can_access_with_session) return { errorReason: "session_access_denied" }
                    if (l.account.is_deactivated) return { errorReason: "account_deactivated" }
                    let s = e.get(g.m0)
                    if ("denied" === s.status && !("debugOverride" in s))
                      return { errorReason: `chat_access_${s.reason}` }
                    let o = e.get(v.lN)
                    if ("error" === o.status && "workspace-settings" === o.source) {
                      let t = e.query.getOptions(v.Jk, n)
                      return {
                        errorReason: "workspace_settings_failed",
                        ...j(e.queryClient.getQueryState(t.queryKey)?.error),
                      }
                    }
                    return {
                      errorReason: e.get(w.G, { name: "chatgpt" }).isLoading
                        ? "chat_capability_pending"
                        : "chat_capability_unavailable",
                    }
                  })(e),
                  d = o.errorReason
                "account_inventory_failed" === d && l?.status === "error"
                  ? (t = l)
                  : "workspace_settings_failed" === d && s?.status === "error" && (t = s)
                let u = (0, I.E)(
                  d,
                  "account_inventory_empty",
                  "selected_account_missing",
                  "session_access_denied",
                  "account_deactivated",
                )
                if (R.current && null == t && !u) return
                R.current = !0
                let c = {
                  authenticatedUserId: r.authenticatedUserId,
                  request: [
                    r.authenticatedAccountId,
                    r.userId,
                    d,
                    t?.error,
                    t?.errorUpdateCount ?? (u ? l?.dataUpdateCount : void 0),
                    t?.errorUpdatedAt ?? (u ? l?.dataUpdatedAt : void 0),
                  ],
                }
                if (null != t || u) {
                  let e = O.get(S)
                  if (
                    e?.request.every((e, t) => e === c.request[t]) &&
                    (null == e.authenticatedUserId ||
                      null == c.authenticatedUserId ||
                      e.authenticatedUserId === c.authenticatedUserId)
                  ) {
                    null == e.authenticatedUserId && null != c.authenticatedUserId && O.set(S, c)
                    return
                  }
                  O.set(S, c)
                } else O.set(S, null)
                a.logProductEvent(m.eZ, {
                  ...o,
                  surface: "CHATGPT_USER_FACING_ERROR_SURFACE_UNSPECIFIED",
                  format: "CHATGPT_USER_FACING_ERROR_FORMAT_INLINE",
                  severity: "CHATGPT_USER_FACING_ERROR_SEVERITY_ERROR",
                  errorCategory: "CHATGPT_USER_FACING_ERROR_CATEGORY_AUTHENTICATION",
                  presentationId: U,
                  operation: "resolve_account_access",
                  canRetry: !0,
                })
              })),
            (n = [O, U]),
            (A[0] = U),
            (A[1] = O),
            (A[2] = t),
            (A[3] = n))
          : ((t = A[2]), (n = A[3])),
        (0, l.useEffect)(t, n),
        A[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, a.jsx)("h1", {
              ref: p.sW,
              children: (0, a.jsx)(s.A, {
                id: "home.accountAccessError.title",
                defaultMessage: "We couldn\u2019t load your account",
              }),
            })),
            (A[4] = o))
          : (o = A[4]),
        A[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = (0, a.jsx)("p", { role: "alert", children: (0, a.jsx)(P, {}) })),
            (x = (0, a.jsx)(C, {})),
            (A[5] = h),
            (A[6] = x))
          : ((h = A[5]), (x = A[6])),
        A[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((_ = (0, a.jsx)(u.A, {
              className: "select-none",
              layout: "page",
              spacing: "default",
              title: o,
              description: h,
              actions: (0, a.jsxs)(a.Fragment, {
                children: [
                  x,
                  (0, a.jsx)(d.$, {
                    color: "secondary",
                    size: "recoveryAction",
                    onClick: E,
                    children: (0, a.jsx)(s.A, { id: "home.accountAccessError.signOut", defaultMessage: "Sign out" }),
                  }),
                ],
              }),
            })),
            (A[7] = _))
          : (_ = A[7]),
        _
      )
    }
    function E() {
      return (0, o.d1)("logOut", "account_access_error")
    }
  },
  liiY(e, t, n) {
    var a = n("Euaq"),
      r = n("fo2r"),
      i = n("R18E"),
      l = n("Dgwo"),
      s = n("rljs"),
      o = n("Biv6"),
      d = n("SPnB"),
      u = n("OWtl")
    let c = (0, r.vU)(
      u.u,
      (e, { get: t, scope: n }) => ({
        enabled:
          null != t(d.chatGptAuthenticatedAccountId$) &&
          null != t(d.chatGptAuthenticatedUserId$) &&
          t(s.EX, e.hostId) &&
          "connected" === t(s.y2, e.hostId),
        queryKey: [
          "thread-metadata",
          e.hostId,
          e.threadId,
          e.threadAccess,
          t(d.chatGptAuthenticatedAccountId$),
          t(d.chatGptAuthenticatedUserId$),
        ],
        queryFn: async ({ signal: t }) => {
          let { thread: r } = await (0, l.V)(n, e.hostId).readThread(e.threadId, {
            includeTurns: !1,
            requestOptions: { priority: "background", source: "thread_hydration", threadAccess: e.threadAccess },
          })
          t.throwIfAborted()
          let { environmentConfigId: s, environments: d } = (0, a.$N)(
              r,
              n.get(o.pC, { hostId: e.hostId, conversationId: e.threadId }),
              "stored",
            ),
            u = null != r.parentThreadId || ("object" == typeof r.source && "subAgent" in r.source),
            c = "unknown" === r.source ? "unknown" : "thread"
          return {
            environmentConfigId: s,
            environments: d,
            threadSource: r.threadSource,
            name: u ? ((0, i.U)(r) ?? r.name) : r.name,
            title: r.name,
            kind: u ? "subagent" : c,
          }
        },
        staleTime: 6e4,
        retry: 1,
      }),
      { owner: (e) => e.threadId },
    )
    n.d(t, {}, { w: c })
  },
  OusJ(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      i = n("DcsM"),
      l = n("AApV"),
      s = n("Uokk"),
      o = n("HOLv"),
      d = n("MyoZ")
    n.d(
      t,
      {},
      {
        _: function (e) {
          let t,
            n,
            u,
            c,
            p,
            m,
            h,
            f,
            g = (0, r.c)(32),
            {
              ref: v,
              title: y,
              subtitle: b,
              icon: I,
              ariaLabel: x,
              canOpen: w,
              onOpen: _,
              openLabel: A,
              actions: j,
            } = e,
            S = (0, l.useId)(),
            k = (0, l.useId)(),
            M = j
          if (null == j && w) {
            let e, t
            ;(g[0] !== A
              ? ((e = A ?? (0, a.jsx)(s.A, { id: "automation.updateDirective.open", defaultMessage: "Open" })),
                (g[0] = A),
                (g[1] = e))
              : (e = g[1]),
              g[2] !== e ? ((t = (0, a.jsx)(d.X, { label: e })), (g[2] = e), (g[3] = t)) : (t = g[3]),
              (M = t))
          }
          ;(g[4] !== I
            ? ((t = void 0 === I ? (0, a.jsx)(o.I, { asset: i.p, "aria-hidden": !0 }) : I), (g[4] = I), (g[5] = t))
            : (t = g[5]),
            g[6] !== t ? ((n = (0, a.jsx)(d.y7, { children: t })), (g[6] = t), (g[7] = n)) : (n = g[7]),
            g[8] !== y || g[9] !== k
              ? ((u = (0, a.jsx)("span", { id: k, children: y })), (g[8] = y), (g[9] = k), (g[10] = u))
              : (u = g[10]),
            g[11] !== S || g[12] !== b
              ? ((c = b ? (0, a.jsx)("span", { id: S, children: b }) : null), (g[11] = S), (g[12] = b), (g[13] = c))
              : (c = g[13]),
            g[14] !== M
              ? ((p =
                  null != M
                    ? (0, a.jsx)("span", {
                        className: "pointer-events-auto flex shrink-0 items-center gap-1",
                        children: M,
                      })
                    : null),
                (g[14] = M),
                (g[15] = p))
              : (p = g[15]),
            g[16] !== n || g[17] !== u || g[18] !== c || g[19] !== p
              ? ((m = (0, a.jsx)(d.Ni, {
                  className: "pointer-events-none relative z-10",
                  icon: n,
                  title: u,
                  subtitle: c,
                  trailing: p,
                })),
                (g[16] = n),
                (g[17] = u),
                (g[18] = c),
                (g[19] = p),
                (g[20] = m))
              : (m = g[20]))
          let C = m,
            T = null == x ? k : void 0,
            P = b ? S : void 0,
            U = !w,
            E = null == j ? C : null
          g[21] !== x || g[22] !== _ || g[23] !== v || g[24] !== E || g[25] !== T || g[26] !== P || g[27] !== U
            ? ((h = (0, a.jsx)(d.dQ, {
                ref: v,
                "aria-label": x,
                "aria-labelledby": T,
                "aria-describedby": P,
                disabled: U,
                onClick: _,
                children: E,
              })),
              (g[21] = x),
              (g[22] = _),
              (g[23] = v),
              (g[24] = E),
              (g[25] = T),
              (g[26] = P),
              (g[27] = U),
              (g[28] = h))
            : (h = g[28])
          let O = null != j ? C : null
          return (
            g[29] !== h || g[30] !== O
              ? ((f = (0, a.jsx)(d.zU, {
                  as: "span",
                  className: "mt-3 select-none",
                  variant: "attachment",
                  children: (0, a.jsxs)("span", {
                    className: "group/resource-card relative",
                    "data-automation-card": !0,
                    children: [h, O],
                  }),
                })),
                (g[29] = h),
                (g[30] = O),
                (g[31] = f))
              : (f = g[31]),
            f
          )
        },
      },
    )
  },
  ydDm(e, t, n) {
    var a = n("Kwur"),
      r = n("rvFo"),
      i = n("eShZ")
    n.d(
      t,
      {},
      {
        r: function (e, t, n) {
          return {
            queryKey: ["dot-plan-summary-preview", e, t, n],
            queryFn: async ({ signal: e }) => {
              try {
                let t = await a.Request.safeGet("/files/library/automation-plans/{automation_id}/plan-summary", {
                  parameters: { path: { automation_id: n } },
                  expectedErrorStatuses: [403, 404],
                  signal: e,
                })
                return t?.state?.automation_id === n ? t : null
              } catch (e) {
                if (i.FetchError.hasStatus(e, 404)) return null
                throw e
              }
            },
            staleTime: r.D.THIRTY_SECONDS,
            retry: !1,
          }
        },
        s: function (e, t, n) {
          return {
            queryKey: ["library-plan-summary-preview", e, t, n],
            queryFn: ({ signal: e }) =>
              a.Request.safeGet("/files/library/files/{library_file_id}/plan-summary", {
                parameters: { path: { library_file_id: n } },
                signal: e,
              }),
            staleTime: 0,
            retry: !1,
          }
        },
      },
    )
  },
  QkVh(e, t, n) {
    var a = n("fo2r"),
      r = n("SPnB"),
      i = n("OWtl"),
      l = n("rvFo"),
      s = n("eShZ"),
      o = n("Kwur")
    let d = (0, a.vU)(i.u, (e, { get: t }) => {
      let n = t(r.chatGptAuthenticatedAccountId$)
      return {
        queryKey: ["automation-plan-file", n, e],
        enabled: null != n && "" !== e,
        staleTime: l.D.ONE_MINUTE,
        retry: !1,
        queryFn: async ({ signal: t }) => {
          try {
            return await o.Request.safeGet("/files/library/files/{library_file_id}/node", {
              parameters: { path: { library_file_id: e } },
              additionalHeaders: null == n ? void 0 : { "ChatGPT-Account-ID": n },
              expectedErrorStatuses: [403, 404],
              signal: t,
            })
          } catch (e) {
            if (s.FetchError.hasStatus(e, 403, 404)) return null
            throw e
          }
        },
      }
    })
    n.d(t, {}, { T: d })
  },
  y9NQ(e, t, n) {
    var a = n("niyd"),
      r = n("Qj3r"),
      i = n("fo2r"),
      l = n("AApV"),
      s = n("VsZQ"),
      o = n("SPnB"),
      d = n("vHop"),
      u = n("Ro2M"),
      c = n("ydDm"),
      p = n("SGsN"),
      m = n("tSEg"),
      h = n("OMIV"),
      f = n("rvFo"),
      g = n("g2p6"),
      v = n("rxj0"),
      y = n("QkVh")
    function b(e) {
      return /^file-inline-(libfile[_-][^~]+)(?:~.*)?$/.exec(e ?? "")?.[1]
    }
    n.d(
      t,
      {},
      {
        V: function (e, t) {
          let I,
            x,
            w,
            _,
            A,
            j,
            S,
            k,
            M,
            C,
            T,
            P,
            U,
            E,
            O,
            R = (0, a.c)(70),
            N = (0, i.gh)(m.GD),
            D = (0, s.A)(),
            L = (0, i._U)(null == e ? null : h.JW, "3901104270"),
            q = null == t,
            G = (0, i.Ul)(o.chatGptAuthenticatedAccountId$),
            F = (0, i.Ul)(o.chatGptAuthenticatedUserId$),
            $ = !q
          R[0] !== $ ? ((I = { enabled: $ }), (R[0] = $), (R[1] = I)) : (I = R[1])
          let B = (0, i._U)(L ? u.jv : null, e ?? "", I),
            z = q && (null == F || B?.data?.viewerUserId !== F) ? void 0 : B?.data,
            W = q && !0 === L && null != e && null != G && null != F,
            K = (0, i.Ul)(W ? v.chatGptConsumerLockdownAccountState$ : null)
          R[2] !== G || R[3] !== e || R[4] !== B?.isSuccess || R[5] !== q || R[6] !== z || R[7] !== N
            ? ((x =
                q && null != z && B?.isSuccess
                  ? N.queryClient.getQueryCache().find({ queryKey: (0, u.XZ)(e ?? "", G).queryKey, exact: !0 })
                  : void 0),
              (w =
                null != z && x?.isStaleByTime(f.D.THIRTY_SECONDS) === !1
                  ? (function (e) {
                      let { automation: t } = e,
                        n = b(t.plan_file_id)
                      return (0, d.B4)(e) &&
                        "owner" === t.current_user_role &&
                        null != n &&
                        t.plan_summary?.steps != null &&
                        t.title.trim() &&
                        null != t.goal_summary
                        ? {
                            component: "CachedGoalProgress",
                            state: {
                              automation_id: t.id,
                              library_file_id: n,
                              title: t.title,
                              steps: t.plan_summary.steps,
                            },
                            goal_summary: t.goal_summary,
                            display_emoji: t.display_emoji,
                          }
                        : null
                    })(z)
                  : null),
              (R[2] = G),
              (R[3] = e),
              (R[4] = B?.isSuccess),
              (R[5] = q),
              (R[6] = z),
              (R[7] = N),
              (R[8] = x),
              (R[9] = w))
            : ((x = R[8]), (w = R[9]))
          let Y = w,
            H = e ?? ""
          R[10] !== G || R[11] !== H || R[12] !== F
            ? ((_ = (0, c.r)(G, F, H)), (R[10] = G), (R[11] = H), (R[12] = F), (R[13] = _))
            : (_ = R[13])
          let V = _
          ;(R[14] !== Y || R[15] !== W || R[16] !== K || R[17] !== z
            ? ((A = W && "disabled" === K && null == Y && (null == z || (0, d.B4)(z))),
              (R[14] = Y),
              (R[15] = W),
              (R[16] = K),
              (R[17] = z),
              (R[18] = A))
            : (A = R[18]),
            R[19] !== V || R[20] !== A
              ? ((j = { ...V, staleTime: V.staleTime, enabled: A }), (R[19] = V), (R[20] = A), (R[21] = j))
              : (j = R[21]))
          let J = (0, r.I)(j),
            Z = Y ?? (J.isSuccess ? J.data : null)
          R[22] !== t
            ? ((S = function (e) {
                return null == t ? (0, d.B4)(e) : null != e.automation.plan_file_id
              }),
              (R[22] = t),
              (R[23] = S))
            : (S = R[23])
          let Q = S
          R[24] !== L || R[25] !== z || R[26] !== Q
            ? ((k = !0 === L && (null == z || Q(z))), (R[24] = L), (R[25] = z), (R[26] = Q), (R[27] = k))
            : (k = R[27])
          let X = k,
            ee = z?.automation.plan_file_id
          R[28] !== ee ? ((M = b(ee)), (R[28] = ee), (R[29] = M)) : (M = R[29])
          let et = M,
            en = X && (null != Z || null != et),
            [ea, er] = (0, l.useState)(!1),
            ei = (0, l.useRef)(null)
          ;(R[30] === Symbol.for("react.memo_cache_sentinel")
            ? ((C = () => () => ei.current?.abort()), (R[30] = C))
            : (C = R[30]),
            R[31] !== e || R[32] !== t || R[33] !== N
              ? ((T = [N, t, e]), (R[31] = e), (R[32] = t), (R[33] = N), (R[34] = T))
              : (T = R[34]),
            (0, l.useEffect)(C, T),
            R[35] !== G ||
            R[36] !== e ||
            R[37] !== Y ||
            R[38] !== t ||
            R[39] !== B?.dataUpdatedAt ||
            R[40] !== x ||
            R[41] !== W ||
            R[42] !== V ||
            R[43] !== X ||
            R[44] !== en ||
            R[45] !== D ||
            R[46] !== q ||
            R[47] !== z ||
            R[48] !== et ||
            R[49] !== N ||
            R[50] !== Q ||
            R[51] !== F
              ? ((P = function (a) {
                  if (!X || null == e || (null != z && null == et)) return void a()
                  ei.current?.abort()
                  let r = new AbortController()
                  ;((ei.current = r), er(!0))
                  let i = (e) =>
                      r.signal.aborted ||
                      !e.get(h.JW, "3901104270") ||
                      e.get(o.chatGptAuthenticatedAccountId$) !== G ||
                      e.get(o.chatGptAuthenticatedUserId$) !== F,
                    l = (e) => i(e) || (0, v.G3)(e, t),
                    s = en
                  ;(async () => {
                    if (q) {
                      if (!W) return void a()
                      if ((N.get(g.T$) && (await N.query.getOrFetch(g.s6)), l(N))) {
                        i(N) || en || a()
                        return
                      }
                      let e = null != Y && x?.isStaleByTime(f.D.THIRTY_SECONDS) === !1,
                        t = e ? Y : await N.queryClient.fetchQuery(V)
                      if (l(N)) return
                      let o = t?.state.library_file_id ?? (null != z && (0, d.B4)(z) ? et : null)
                      if (null == o) return void a()
                      let u = (0, c.s)(G, F, o),
                        p = e ? B?.dataUpdatedAt : N.queryClient.getQueryState(V.queryKey)?.dataUpdatedAt,
                        m = N.queryClient.getQueryState(u.queryKey)
                      ;(null != t &&
                        (null == m || ("error" !== m.status && null != p && m.dataUpdatedAt < p)) &&
                        N.queryClient.setQueryData(u.queryKey, t, { updatedAt: p }),
                        (s = !0))
                      let { openSavedGoal: h } = await n.e(28434).then(() => n("Tn6D"))
                      return void (
                        l(N) ||
                        (await h(N, {
                          conversationId: null,
                          libraryFileId: o,
                          fileName: t?.file_name ?? void 0,
                          signal: r.signal,
                        }))
                      )
                    }
                    let o = await N.query.getOrFetch(u.jv, e)
                    if (i(N)) return
                    if (!Q(o)) {
                      l(N) || a()
                      return
                    }
                    if (((s = s || null != o.automation.plan_file_id), l(N))) return
                    let p = b(o.automation.plan_file_id),
                      m =
                        null == p
                          ? null
                          : await N.query.getOrFetch(y.T, p).catch((e) => {
                              if (null != o.automation.plan_file_id) throw e
                              return null
                            })
                    if (l(N)) return
                    if (null == m && null == o.automation.plan_file_id) return void a()
                    if (m?.mime_type !== "text/markdown" || "owned" !== m.access_kind)
                      throw Error("Saved plan is inaccessible")
                    s = !0
                    let { openChatGptFile: h } = await Promise.resolve().then(() => n("HGuJ"))
                    await h(N, {
                      allowTaskPreview: !1,
                      conversationId: t,
                      fileName: m.name,
                      libraryArtifactType: m.library_artifact_type,
                      mimeType: m.mime_type,
                      browserPreview: !0,
                      downloadFallback: !1,
                      tabKey: `automation-plan:${m.id}`,
                      signal: r.signal,
                      isAccessBlocked: l,
                      target: { type: "file-id", fileId: `file-inline-${m.id}`, libraryFileId: m.id },
                    })
                  })()
                    .catch(() => {
                      if (!i(N)) {
                        if (!s) {
                          ;(null != t && l(N)) || a()
                          return
                        }
                        l(N) ||
                          N.get(p.Id).danger(
                            D.formatMessage({
                              id: "chatgptConversations.automationSource.openFailed",
                              defaultMessage: "Failed to open task",
                            }),
                            { errorAnalytics: { toastId: "chatgptConversations.automationSource.openFailed" } },
                          )
                      }
                    })
                    .finally(() => {
                      ei.current === r && ((ei.current = null), er(!1))
                    })
                }),
                (R[35] = G),
                (R[36] = e),
                (R[37] = Y),
                (R[38] = t),
                (R[39] = B?.dataUpdatedAt),
                (R[40] = x),
                (R[41] = W),
                (R[42] = V),
                (R[43] = X),
                (R[44] = en),
                (R[45] = D),
                (R[46] = q),
                (R[47] = z),
                (R[48] = et),
                (R[49] = N),
                (R[50] = Q),
                (R[51] = F),
                (R[52] = P))
              : (P = R[52]))
          let el = P
          return (
            R[53] !== Z
              ? ((U = null != Z ? { title: Z.state.title, emoji: Z.display_emoji } : void 0), (R[53] = Z), (R[54] = U))
              : (U = R[54]),
            R[55] !== G ||
            R[56] !== e ||
            R[57] !== Y ||
            R[58] !== J ||
            R[59] !== K ||
            R[60] !== L ||
            R[61] !== z ||
            R[62] !== F
              ? ((E =
                  null == e ||
                  (null != G && null != F && (!L || "enabled" === K)) ||
                  (null == Y && (J.isError || (J.isSuccess && null == J.data) || (null != z && !(0, d.B4)(z))))),
                (R[55] = G),
                (R[56] = e),
                (R[57] = Y),
                (R[58] = J),
                (R[59] = K),
                (R[60] = L),
                (R[61] = z),
                (R[62] = F),
                (R[63] = E))
              : (E = R[63]),
            R[64] !== en || R[65] !== ea || R[66] !== el || R[67] !== U || R[68] !== E
              ? ((O = { hasGoal: en, isOpening: ea, open: el, dotAttachment: U, useDetailLabel: E }),
                (R[64] = en),
                (R[65] = ea),
                (R[66] = el),
                (R[67] = U),
                (R[68] = E),
                (R[69] = O))
              : (O = R[69]),
            O
          )
        },
      },
    )
  },
  BTKZ(e, t, n) {
    var a = n("RqCy"),
      r = n("OWtl")
    n("jBHQ")
    var i = n("O666")
    let l = "planning:",
      s = (0, a.Q8)(r.u, (e, t, { get: n }) => {
        let a = t ? "1247120795" : "4264595051"
        return e.derived$(
          null,
          () =>
            !t &&
            n(i.H$, { layer: a, parameter: "experiment_enabled", disableExposureLog: !0 }) &&
            n(i.H$, { layer: a, parameter: "beacon_enabled", disableExposureLog: !0 }),
        )
      })
    n.d(t, {}, { B2: l, F4: s, ge: (e) => e?.startsWith(l) ?? !1, yq: "dot_personal_planning_discovery" })
  },
  wxDG(e, t, n) {
    n.d(t, { t: () => c })
    var a = n("Kwur"),
      r = n("heoH"),
      i = n("LhrG"),
      l = n("UxLW")
    function s(
      {
        createdAt: e = null,
        externalAccount: t = null,
        mimeType: n = null,
        name: a,
        parentDirectoryId: r = null,
        sizeBytes: i = null,
        sourceUrl: l,
        updatedAt: o = null,
      },
      d,
      u,
    ) {
      return {
        access: null,
        conversation: u,
        createdAt: e,
        createdBy: null,
        externalAccount: t,
        fileExtension: null,
        libraryFileId: d,
        mimeType: n,
        name: a,
        parentDirectoryId: r,
        sizeBytes: i,
        sourceUrl: l,
        updatedAt: o,
        updatedBy: null,
      }
    }
    async function o(e, t, n) {
      if (null == e) return null
      try {
        let a = await (0, r.fetchFullConversationForDisplay)(e, {
          additionalHeaders: { "ChatGPT-Account-ID": t },
          expectedErrorStatuses: [403, 404],
          signal: n,
        })
        return (n.throwIfAborted(), { id: e, title: a.title ?? null })
      } catch {
        return (n.throwIfAborted(), null)
      }
    }
    function d(e) {
      let t = e?.display_name?.trim() || e?.email?.trim()
      return null == t ? null : { kind: "person", name: t }
    }
    function u(e) {
      return "fulfilled" === e.status ? e.value : null
    }
    function c({ accountId: e, source: t, userId: n }) {
      return {
        enabled: null != e,
        queryFn: ({ signal: r }) => {
          if (null == e) throw Error("Cannot fetch file info without an account")
          return (async function (e, t, n, r) {
            if ("library" === e.identity.type) {
              let n = e.identity.libraryFileId
              return null != (0, l.AG)(n)
                ? s(e, n, await o(e.conversationId, t, r))
                : (async function (e, t, n, r) {
                    var l, c, p
                    let m = await (0, i.F)(t, n, r)
                    r.throwIfAborted()
                    let h = m.access_kind,
                      f = e.conversationId ?? m.origination_thread_id,
                      g = { "ChatGPT-Account-ID": n },
                      [v, y, b, I] = await Promise.allSettled([
                        "mounted" === h
                          ? Promise.resolve(null)
                          : a.Request.safeGet("/files/library/files/{library_file_id}/sharing-state", {
                              parameters: { path: { library_file_id: t }, query: { include_profile_photos: !1 } },
                              additionalHeaders: g,
                              expectedErrorStatuses: [403, 404],
                              signal: r,
                            }),
                        "mounted" === h
                          ? Promise.resolve(null)
                          : a.Request.safeGet("/files/library/files/{library_file_id}/versions", {
                              parameters: { path: { library_file_id: t }, query: { limit: 1 } },
                              additionalHeaders: g,
                              expectedErrorStatuses: [403, 404],
                              signal: r,
                            }),
                        "shared" === h
                          ? a.Request.safeGet("/files/library/shared/files/{library_file_id}/access", {
                              parameters: { path: { library_file_id: t } },
                              additionalHeaders: g,
                              expectedErrorStatuses: [403, 404],
                              signal: r,
                            })
                          : Promise.resolve(null),
                        o(f, n, r),
                      ])
                    r.throwIfAborted()
                    let x = u(v),
                      w = u(y)?.items[0] ?? null,
                      _ = u(b),
                      A = d(x?.owner ?? null),
                      j = s(e, t, u(I))
                    return {
                      access:
                        ((l = h),
                        (c = x),
                        (p = _?.can_edit),
                        null != c &&
                        c.viewer.principal.principal_type === c.owner.principal.principal_type &&
                        c.viewer.principal.principal_id === c.owner.principal.principal_id
                          ? "owner"
                          : c?.viewer.role_id.includes("editor") || !0 === p
                            ? "editor"
                            : "owned" === l
                              ? "owner"
                              : "shared" !== l || (null == c && null == p)
                                ? null
                                : "viewer"),
                      conversation: j.conversation,
                      createdAt: m.record_creation_time ?? m.file_upload_time ?? j.createdAt,
                      createdBy: A,
                      externalAccount: m.external_account ?? j.externalAccount,
                      fileExtension: m.file_extension ?? null,
                      libraryFileMetadata: "image" === m.library_file_category ? m : void 0,
                      libraryFileId: t,
                      mimeType: m.mime_type ?? j.mimeType,
                      name: ("kind" in m ? m.name : m.file_name) || j.name,
                      parentDirectoryId: ("kind" in m ? m.parent_directory_id : m.directory_id) ?? null,
                      sizeBytes: m.file_size_bytes ?? j.sizeBytes,
                      sourceUrl: m.cloud_doc_url ?? j.sourceUrl,
                      updatedAt: w?.version_created_at ?? m.updated_at ?? m.file_upload_time ?? j.updatedAt,
                      updatedBy: (function (e, t, n) {
                        let a = e?.version_provenance
                        if (null == a) return null
                        if ("agent" === a.actor) return { kind: "chatgpt" }
                        let r = a.actor_id?.trim()
                        if (null != r && null != t) {
                          if (r === t.owner.principal.principal_id) return d(t.owner)
                          if (r === t.viewer.principal.principal_id) return d(t.viewer) ?? { kind: "you" }
                        }
                        let i = a.actor_display_name?.trim() || a.actor_email?.trim()
                        return null != i
                          ? { kind: "person", name: i }
                          : "create" === a.action && null != n
                            ? n
                            : { kind: "collaborator" }
                      })(w, x, A),
                    }
                  })(e, n, t, r)
            }
            let [c, p] = await Promise.all([
              a.Request.safeGet("/files/{file_id}", {
                parameters: { path: { file_id: e.identity.fileId }, query: { gizmo_id: e.gizmoId } },
                additionalHeaders: { "ChatGPT-Account-ID": t },
                signal: r,
              }).catch((t) => {
                if ((r.throwIfAborted(), null == e.sourceUrl && null == e.externalAccount)) throw t
                return null
              }),
              o(e.conversationId, t, r),
            ])
            r.throwIfAborted()
            let m = s(e, null, p)
            if (null == c) return m
            let h = null != n && c.owner_id === n,
              f = h ? { kind: "you" } : null
            return {
              ...m,
              access: h ? "owner" : "viewer",
              createdAt: c.creation_time,
              createdBy: f,
              fileExtension: c.file_extension,
              mimeType: c.mime_type ?? m.mimeType,
              name: c.name || m.name,
              sizeBytes: c.size ?? m.sizeBytes,
              updatedAt: c.ready_time ?? c.creation_time,
              updatedBy: f,
            }
          })(t, e, n, r)
        },
        queryKey: ["chatgpt-file-preview-file-info", e, n, t],
        refetchOnWindowFocus: !1,
        retry: !1,
        staleTime: 3e4,
      }
    }
  },
  UBr4(e, t, n) {
    n.d(t, { h: () => M })
    var a = n("alUj"),
      r = n("niyd"),
      i = n("MrQ5"),
      l = n("Bbed"),
      s = n("VQXu"),
      o = n("NC1I"),
      d = n("jYUf"),
      u = n("fo2r"),
      c = n("Uokk"),
      p = n("SPnB"),
      m = n("UxN3"),
      h = n("OWtl"),
      f = n("Vc45"),
      g = n("wxDG")
    function v(e) {
      let t,
        n,
        l,
        d,
        p,
        g,
        v = (0, r.c)(12),
        { ownerId: b, source: I } = e,
        x = (0, u.gh)(h.u)
      return (
        v[0] !== I ? ((t = (0, a.jsx)(y, { source: I })), (v[0] = I), (v[1] = t)) : (t = v[1]),
        v[2] !== b || v[3] !== x
          ? ((n = () => {
              ;(0, f.hj)(x, b, "file-info")
            }),
            (v[2] = b),
            (v[3] = x),
            (v[4] = n))
          : (n = v[4]),
        v[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, a.jsx)(i.ms.ItemIcon, {
              children: (0, a.jsx)(m.b5, { icon: { assets: { 16: s.c, 20: o.b } } }),
            })),
            (d = (0, a.jsx)(c.A, { id: "chatgptFilePreview.fileInfo.menuItem", defaultMessage: "File info" })),
            (v[5] = l),
            (v[6] = d))
          : ((l = v[5]), (d = v[6])),
        v[7] !== n
          ? ((p = (0, a.jsxs)(i.ms.Item, { onSelect: n, children: [l, d] })), (v[7] = n), (v[8] = p))
          : (p = v[8]),
        v[9] !== t || v[10] !== p
          ? ((g = (0, a.jsxs)(a.Fragment, { children: [t, p] })), (v[9] = t), (v[10] = p), (v[11] = g))
          : (g = v[11]),
        g
      )
    }
    function y(e) {
      let t,
        n = (0, r.c)(4),
        { source: a } = e,
        i = (0, u.gh)(h.u),
        l = (0, u.Ul)(p.chatGptAuthenticatedAccountId$),
        s = (0, u.Ul)(p.chatGptAuthenticatedUserId$)
      return (
        n[0] !== l || n[1] !== a || n[2] !== s
          ? ((t = (0, g.t)({ accountId: l, source: a, userId: s })), (n[0] = l), (n[1] = a), (n[2] = s), (n[3] = t))
          : (t = n[3]),
        (0, d.f)(t, i.queryClient),
        null
      )
    }
    var b = n("u4xD"),
      I = n("JWKY"),
      x = n("E8Sp"),
      w = n("xmjg"),
      _ = n("O8Pw"),
      A = n("tl2n"),
      j = n("Lowz")
    function S(e) {
      let t,
        n,
        l,
        s,
        o,
        d = (0, r.c)(16),
        { libraryFileId: p, disabled: f, onSelect: g } = e,
        v = (0, u.gh)(h.u),
        { pathname: y } = (0, u.Ul)(x.gM),
        S = (0, _.Tq)(),
        k = (0, _.o0)()
      return !(0, u.Ul)(A.$7) ||
        "/library" === y ||
        y?.startsWith("/library/") ||
        "/space" === y ||
        y?.startsWith("/space/")
        ? null
        : (d[0] !== k ? ((t = k({ 16: b.Y, 20: I.V }, { 16: w.Z, 20: w.e })), (d[0] = k), (d[1] = t)) : (t = d[1]),
          d[2] !== t ? ((n = (0, a.jsx)(m.b5, { icon: { assets: t } })), (d[2] = t), (d[3] = n)) : (n = d[3]),
          d[4] !== p || d[5] !== k || d[6] !== g || d[7] !== v
            ? ((l = () => {
                ;(g?.(),
                  (0, j.v)(v, p, k(`/library/file/${encodeURIComponent(p)}`, `/space/file/${encodeURIComponent(p)}`)))
              }),
              (d[4] = p),
              (d[5] = k),
              (d[6] = g),
              (d[7] = v),
              (d[8] = l))
            : (l = d[8]),
          d[9] !== S
            ? ((s = S
                ? (0, a.jsx)(c.A, { id: "artifactViewer.openInLibrary.space", defaultMessage: "Open in Space" })
                : (0, a.jsx)(c.A, { id: "artifactViewer.openInLibrary", defaultMessage: "Open in Library" })),
              (d[9] = S),
              (d[10] = s))
            : (s = d[10]),
          d[11] !== f || d[12] !== n || d[13] !== l || d[14] !== s
            ? ((o = (0, a.jsx)(i.ms.Item, { disabled: f, leftIcon: n, onSelect: l, children: s })),
              (d[11] = f),
              (d[12] = n),
              (d[13] = l),
              (d[14] = s),
              (d[15] = o))
            : (o = d[15]),
          o)
    }
    let k = (0, l._)(async () => (await n.e(978294).then(() => n("FXCS"))).LibraryFilePreviewVersionHistory)
    function M(e) {
      let t,
        n,
        l,
        s,
        o,
        d,
        u = (0, r.c)(23),
        {
          children: c,
          favoriteAction: p,
          file: m,
          fileInfoOwnerId: h,
          fileInfoSource: g,
          libraryFileId: y,
          openInLibraryDisabled: b,
          onOpenLibrary: I,
          versionHistoryAction: x,
        } = e,
        w = y ?? m?.libraryFileId
      u[0] !== h || u[1] !== g
        ? ((t = null == g ? void 0 : (h ?? (0, f.xd)(g))), (u[0] = h), (u[1] = g), (u[2] = t))
        : (t = u[2])
      let _ = t,
        A = null != _ || null != w || null != p || null != x || null != m
      return A || null != c
        ? (u[3] !== _ || u[4] !== g
            ? ((n = null == _ || null == g ? null : (0, a.jsx)(v, { ownerId: _, source: g })),
              (u[3] = _),
              (u[4] = g),
              (u[5] = n))
            : (n = u[5]),
          u[6] !== w || u[7] !== I || u[8] !== b
            ? ((l = null == w ? null : (0, a.jsx)(S, { disabled: b, libraryFileId: w, onSelect: I })),
              (u[6] = w),
              (u[7] = I),
              (u[8] = b),
              (u[9] = l))
            : (l = u[9]),
          u[10] !== m || u[11] !== x
            ? ((s = x ?? (null == m ? null : (0, a.jsx)(k, { file: m }))), (u[10] = m), (u[11] = x), (u[12] = s))
            : (s = u[12]),
          u[13] !== c || u[14] !== A
            ? ((o = A && null != c ? (0, a.jsx)(i.ms.Separator, { className: "last:hidden" }) : null),
              (u[13] = c),
              (u[14] = A),
              (u[15] = o))
            : (o = u[15]),
          u[16] !== c || u[17] !== p || u[18] !== n || u[19] !== l || u[20] !== s || u[21] !== o
            ? ((d = (0, a.jsxs)(a.Fragment, { children: [n, l, p, s, o, c] })),
              (u[16] = c),
              (u[17] = p),
              (u[18] = n),
              (u[19] = l),
              (u[20] = s),
              (u[21] = o),
              (u[22] = d))
            : (d = u[22]),
          d)
        : null
    }
  },
  M7Ra(e, t, n) {
    var a = n("fo2r"),
      r = n("OWtl")
    let i = (0, a.vP)(r.u, () => new Map())
    n.d(
      t,
      {},
      {
        NR: function (e, t, n) {
          e.set(i, (e) => {
            let a = new Map(e)
            return (a.set(t, n), a)
          })
        },
        e1: function (e, t, n) {
          return JSON.stringify([e, t, n])
        },
        el: i,
        kJ: function (e, t, n) {
          e.set(i, (e) => {
            if (e.get(t)?.requestId !== n) return e
            let a = new Map(e)
            return (a.delete(t), a)
          })
        },
      },
    )
  },
  VbOM(e, t, n) {
    var a = n("QcW8")
    n.d(t, {}, { c: { kind: "content-chat", durableRoute: { version: 1 }, isAvailable: (e) => e.get(a.dX) || !1 } })
  },
  vyos(e, t, n) {
    var a = n("fo2r"),
      r = n("ASxG"),
      i = n("Biv6"),
      l = n("Bl6U"),
      s = n("ZU27"),
      o = n("B0Wx"),
      d = n("Kktf"),
      u = n("hx97"),
      c = n("OWtl"),
      p = n("tSEg"),
      m = n("V3rO"),
      h = n("gF7J")
    let f = r.Ikc({
        accountId: r.YjP().nullable(),
        chat: h.I,
        page: r.Ikc({ accountId: r.YjP(), pageId: r.YjP() }).nullable(),
      }),
      g = (0, a.i1)(c.u, (e, { get: t }) => {
        if (null != e)
          return "local-draft" === e.kind
            ? null
            : "local" === e.kind
              ? t(i.HX, { hostId: e.hostId, threadId: e.conversationId })
              : t(o.T7, e.conversationId)?.trim() || ("chatgpt" === e.kind ? e.title : null)
      }),
      v = (0, a.i1)(c.u, (e, { get: t }) => {
        if ("local-draft" === e.kind) {
          let n = t(m.Tl, e.clientThreadId)
          return null == n ? e : { kind: "local", conversationId: n, hostId: t(l.qX, n) ?? e.hostId }
        }
        if ("local" === e.kind) return e
        let n = "chatgpt-draft" === e.kind ? t(d.jS, e.conversationId) : e.conversationId
        if (null == n) return e
        let a = t(d.fl, n),
          r = a ? !(0, u.Hx)(t(d.uh, n)) : (0, h.X)(e.conversationOrigin)
        return "chatgpt-draft" === e.kind
          ? { kind: "chatgpt", conversationId: n, title: "", ...(r ? { conversationOrigin: null } : {}) }
          : a
            ? { ...e, conversationOrigin: r ? null : "tpp" }
            : e
      }),
      y = (0, a.un)(p.GD, ({ get: e }) =>
        e(s.It.tabs$)
          .filter(({ tabType: e }) => "workspace-chat" === e.kind || "content-chat" === e.kind)
          .map(({ tabId: t, title: n, tabType: a, durableRoute: r }) => {
            let i = "content-chat" === a.kind ? f.safeParse(r?.params).data : null
            return { tabId: t, title: n, chat: i && e(v, i.chat) }
          }),
      )
    n.d(t, {}, { Eh: y, I6: g, kU: v, lq: f })
  },
  oaG4(e, t, n) {
    n.r(t)
    var a = n("alUj"),
      r = n("meUz"),
      i = n("z5kY"),
      l = n("QcW8"),
      s = n("ZU27"),
      o = n("EpL9"),
      d = n("SPnB"),
      u = n("OtLV"),
      c = n("OOaz"),
      p = n("Kktf"),
      m = n("rPIX"),
      h = n("fwnP"),
      f = n("bVeK"),
      g = n("Bbed"),
      v = n("svjy"),
      y = n("sjCL"),
      b = n("YF6h")
    n("G5p6")
    var I = n("YNMW"),
      x = n("VbOM"),
      w = n("vyos"),
      _ = n("gF7J")
    let A = (0, g._)(
        async () =>
          (
            await Promise.all([
              n.e(222773),
              n.e(292738),
              n.e(177162),
              n.e(490057),
              n.e(648165),
              n.e(854102),
              n.e(207991),
              n.e(906567),
              n.e(984404),
              n.e(868961),
              n.e(442291),
              n.e(753841),
              n.e(281477),
              n.e(348103),
              n.e(923712),
              n.e(863972),
              n.e(773276),
              n.e(757833),
              n.e(304156),
              n.e(652500),
              n.e(358012),
              n.e(877652),
              n.e(164460),
              n.e(464686),
              n.e(389238),
              n.e(480801),
              n.e(374757),
              n.e(807829),
              n.e(901368),
              n.e(48995),
              n.e(461556),
              n.e(876224),
              n.e(990214),
              n.e(376195),
              n.e(901175),
              n.e(310215),
              n.e(383002),
              n.e(491653),
              n.e(160267),
              n.e(133510),
              n.e(304076),
              n.e(464366),
              n.e(780533),
              n.e(869590),
              n.e(74219),
              n.e(55286),
              n.e(819786),
              n.e(756731),
              n.e(688167),
              n.e(58851),
              n.e(440541),
              n.e(515970),
              n.e(530030),
              n.e(679632),
              n.e(219272),
              n.e(418752),
              n.e(658881),
              n.e(666398),
              n.e(72271),
              n.e(815163),
              n.e(301030),
              n.e(434505),
              n.e(991488),
              n.e(700756),
              n.e(212894),
              n.e(822815),
              n.e(676334),
              n.e(807336),
              n.e(667577),
              n.e(293628),
              n.e(426774),
              n.e(163309),
              n.e(119966),
              n.e(587936),
              n.e(150734),
              n.e(372023),
              n.e(452048),
              n.e(848904),
              n.e(664734),
              n.e(6085),
              n.e(612928),
              n.e(992177),
              n.e(73627),
              n.e(847740),
              n.e(841255),
              n.e(957440),
              n.e(428069),
              n.e(835890),
              n.e(183204),
              n.e(571962),
              n.e(18172),
              n.e(90304),
              n.e(210371),
              n.e(390843),
              n.e(352772),
              n.e(980572),
              n.e(5636),
              n.e(944947),
              n.e(555365),
              n.e(809801),
              n.e(465238),
              n.e(456011),
              n.e(34134),
              n.e(42596),
              n.e(710512),
              n.e(98869),
              n.e(827769),
              n.e(963703),
              n.e(252316),
              n.e(963028),
              n.e(311293),
              n.e(586229),
              n.e(183046),
              n.e(7625),
              n.e(596411),
              n.e(243305),
              n.e(520755),
              n.e(460412),
              n.e(756304),
              n.e(865206),
              n.e(355475),
              n.e(24666),
              n.e(644390),
              n.e(295540),
              n.e(119439),
              n.e(656205),
              n.e(880847),
              n.e(352167),
              n.e(387215),
              n.e(663776),
              n.e(173051),
              n.e(172601),
              n.e(263740),
              n.e(231920),
              n.e(969408),
              n.e(841092),
              n.e(64992),
              n.e(601264),
              n.e(336604),
              n.e(241608),
              n.e(550799),
              n.e(285155),
              n.e(52774),
              n.e(874918),
              n.e(814243),
              n.e(535208),
              n.e(483412),
              n.e(34937),
              n.e(51586),
              n.e(654138),
              n.e(639035),
              n.e(403127),
              n.e(410966),
              n.e(436644),
              n.e(298096),
              n.e(233836),
              n.e(126753),
              n.e(596870),
              n.e(252450),
              n.e(662859),
              n.e(79032),
              n.e(408819),
              n.e(514917),
              n.e(127523),
              n.e(910880),
              n.e(542902),
              n.e(584808),
              n.e(458447),
              n.e(291039),
            ]).then(() => n("ROzU"))
          ).WorkspaceChatInstance,
      ),
      j = (0, g._)(async () => (await n.e(652391).then(() => n("UaNf"))).WorkspaceChatThumbnail),
      S = (0, o.v)(x.c.kind, A, {
        ...x.c,
        open: k,
        getContextMenuItems: (e, { onNewChat: t }) => [{ id: "new-chat", message: u.D.newChat, onSelect: t }],
        durableRoute: {
          ...x.c.durableRoute,
          serialize: (e, { params: t }) => ({
            kind: "content-chat",
            payloadVersion: 1,
            params: { ...t, chat: e.get(w.kU, t.chat) },
          }),
          restore: ({ scope: e, descriptor: t, revealAndFocus: n, isDisconnected: a, insertPosition: r }) => {
            let i = w.lq.safeParse(t.params)
            return (
              1 === t.payloadVersion &&
              !a() &&
              i.success &&
              i.data.accountId === e.get(d.chatGptAuthenticatedAccountId$) &&
              null != M(e, i.data, { tabId: t.tabId, insertPosition: r, revealAndFocus: n })
            )
          },
        },
        isVisible: x.c.isAvailable,
        hasUnreadChat: (e, { params: t }) => {
          let n = e(w.kU, t.chat)
          return "local" === n.kind
            ? (0, i._W)(e, n.conversationId, n.hostId)
            : "local-draft" !== n.kind && e(h.oZ, n.conversationId)
        },
        getTitle: (e, { params: t }) => C(e, e.get(w.kU, t.chat)),
        getIcon: () => (0, a.jsx)(f.OHc, {}),
        retainWhileInactive: () => !0,
        showComposerInFullWidth: () => !1,
        renderThumbnail: (e, t) => (0, a.jsx)(j, { title: t.title }),
        sync: (e, { params: t }, n) =>
          e.watch((a) => {
            let r = a.get(w.kU, t.chat)
            s.It.updateTab(e, n.tabId, {
              title: C(a, r),
              durableRoute: { kind: "content-chat", payloadVersion: 1, params: { ...t, chat: r } },
            })
          }),
      })
    function k(e, t = {}) {
      let n = e.get(m.Px),
        a = n?.kind === "codex" ? n : n?.page,
        i = t.work ?? (null != a && e.get(y.Oh, a)),
        l =
          n?.kind === "chatgpt" &&
          null != n.page &&
          null == n.conversationOrigin &&
          e.get(m.Mg)?.conversationId != null &&
          e.get(b.vo, { accountId: n.page.accountId, pageId: n.page.pageId, conversationOrigin: null })
            .conversationId === e.get(m.Mg)?.conversationId,
        s =
          i || l
            ? { kind: "chatgpt-draft", conversationId: (0, c.co)(), conversationOrigin: l ? null : "tpp" }
            : {
                kind: "local-draft",
                clientThreadId: (0, r.xa2)(),
                hostId: e.value.persistentWorkspace?.session.hostId ?? "local",
              }
      return M(
        e,
        {
          accountId: e.get(d.chatGptAuthenticatedAccountId$),
          chat: s,
          page: null == a ? null : { accountId: a.accountId, pageId: a.pageId },
        },
        t,
      )
    }
    function M(
      e,
      t,
      {
        tabId: n = `workspace-chat:${crypto.randomUUID()}`,
        replaceTabId: a,
        insertPosition: r,
        revealAndFocus: i = !0,
      } = {},
    ) {
      return x.c.isAvailable(e)
        ? ("chatgpt-draft" === t.chat.kind &&
            (0, c.YA)(t.chat.conversationId) &&
            (0, p.dL)(e, t.chat.conversationId, (0, _.X)(t.chat.conversationOrigin) ? null : "tpp"),
          s.It.openTab(e, S, {
            id: n,
            props: {
              params: t,
              onNewChat: () => {
                k(e)
              },
              onDeleteConversation: () => {
                s.It.closeTab(e, n, { recordCloseUndo: !1 })
              },
            },
            replaceTabId: a,
            insertPosition: r,
            revealAndFocus: i,
            allowDuringThreadCreation: !0,
            requiresWorkspaceReady: !1,
            workspaceKey: e.value.persistentWorkspace?.key,
          }),
          null == e.get(s.It.tabById$, n))
          ? null
          : (i && (e.set(l.ab, !1), (0, I.tH)(e)), n)
        : null
    }
    function C(e, t) {
      return (
        e.get(w.I6, t)?.trim() || e.get(v.g).formatMessage({ id: "threadWorkspace.tab.chat", defaultMessage: "Chat" })
      )
    }
    n.d(
      t,
      {},
      {
        getWorkspaceChatLauncherAction: function (e, t) {
          return {
            tabType: S,
            id: "workspace-chat",
            icon: (0, a.jsx)(f.TmP, {}),
            title: t.formatMessage({ id: "threadWorkspace.newTab.chat", defaultMessage: "Chat" }),
            onSelect: (t) => {
              k(e, { replaceTabId: t })
            },
          }
        },
        openNewWorkspaceChat: k,
        openWorkspaceChatInstance: M,
      },
    )
  },
  gF7J(e, t, n) {
    var a = n("meUz"),
      r = n("ASxG"),
      i = n("OOaz"),
      l = n("C9uP")
    let s = r.KCZ([
      l.D,
      r.Ikc({ kind: r.euz("local-draft"), clientThreadId: r.YjP().refine(a.L$F), hostId: r.YjP() }),
      r.Ikc({
        kind: r.euz("chatgpt-draft"),
        conversationId: r.YjP().transform(i.createChatGptThreadId),
        conversationOrigin: r.euz("tpp").nullable().optional(),
      }),
    ])
    n.d(
      t,
      {},
      {
        I: s,
        X: function (e) {
          return Object.is(e, null)
        },
      },
    )
  },
  L6Md(e, t, n) {
    let a = /^\\(?:[dt]?frac|binom|overset|underset)$/,
      r =
        /^\\(?:sqrt|mathbf|boldsymbol|bm|mathrm|mathit|mathsf|mathtt|mathcal|mathbb|mathfrak|mathnormal|mathscr|operatorname|text|textrm|textbf|textit|vec|hat|widehat|bar|overline|underline|tilde|widetilde|dot|ddot)$/,
      i = /^(?:\\[a-zA-Z]+|\\[^]|[^])/u
    n.d(
      t,
      {},
      {
        b: function (e, t) {
          if (t.every(({ start: t, end: n }) => 0 === t && n === e.length)) return t
          let n = [...e.matchAll(/\\(?:[a-zA-Z]+|[^])|[{}]/g)],
            l = [],
            s = new Map()
          for (let { 0: e, index: t } of n)
            if ("{" === e) l.push(t)
            else if ("}" === e) {
              let e = l.pop()
              null != e && (s.set(e, t), s.set(t, e))
            }
          let o = 0
          for (let l of t) {
            let t = l.end
            for (let d = o; d < n.length && n[d].index < t; d++) {
              let { 0: u, index: c } = n[d],
                p = c + u.length
              if (p <= l.start) {
                o = d + 1
                continue
              }
              if ("}" === u || "{" === u) {
                let e = s.get(c) ?? c
                ;((l.start = Math.min(l.start, e)), (l.end = Math.max(l.end, e + 1)))
                continue
              }
              ;((l.start = Math.min(l.start, c)),
                (t = Math.max(
                  t,
                  (function (t, n) {
                    let l = n,
                      o = a.test(t) ? 2 : Number(r.test(t))
                    if ("\\sqrt" === t && "[" === e[l]) {
                      let t = e.indexOf("]", l)
                      t >= 0 && (l = t + 1)
                    }
                    for (let t = o; t > 0; t -= 1) {
                      for (; /\s/.test(e[l] ?? "");) l += 1
                      let t = "{" === e[l] ? s.get(l) : void 0
                      l = null != t ? t + 1 : l + (e.slice(l).match(i)?.[0].length ?? 0)
                    }
                    return l
                  })(u, p),
                )))
            }
            l.end = Math.max(l.end, t)
          }
          return t
        },
      },
    )
  },
  CnsO(e, t, n) {
    var a = n("niyd"),
      r = n("AApV")
    n.d(
      t,
      {},
      {
        y: function (e) {
          let t,
            n,
            i = (0, a.c)(2),
            { children: l } = e,
            [s, o] = (0, r.useState)(!1)
          return (
            i[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = () => {
                  let e = window.setTimeout(() => o(!0), 200)
                  return () => window.clearTimeout(e)
                }),
                (n = []),
                (i[0] = t),
                (i[1] = n))
              : ((t = i[0]), (n = i[1])),
            (0, r.useEffect)(t, n),
            s ? l : null
          )
        },
      },
    )
  },
  LhrG(e, t, n) {
    var a = n("cIap"),
      r = n("kjzf"),
      i = n("Kwur"),
      l = n("eShZ"),
      s = n("jgEm"),
      o = n("MExO")
    async function d(e, t, n) {
      let r,
        d = (0, o.CN)(e)
      if (null != d) {
        n.throwIfAborted()
        let r = await i.Request.safePost("/files/library/mounted/{provider_key}/file_metadata", {
          parameters: { path: { provider_key: d.provider } },
          requestBody: { file_id: e },
          additionalHeaders: { "ChatGPT-Account-ID": t },
          expectedErrorStatuses: [400, 401, 403, 404, 409, 422, 429, 502, 503, 504],
          signal: n,
        })
        n.throwIfAborted()
        let l = (0, o.CN)(r.file_id)
        if (
          r.file_id !== e &&
          ((0, a.YO)(e)?.encodedAccountKey != null || l?.provider !== d.provider || l.nativeFileId !== d.nativeFileId)
        )
          throw Error("Provider file metadata does not match the requested file")
        return {
          id: r.file_id,
          kind: "file",
          name: r.name,
          parent_directory_id: null,
          access_kind: "mounted",
          mime_type: r.mime_type,
          file_size_bytes: r.file_size_bytes,
        }
      }
      let u = {
        parameters: { path: { library_file_id: e } },
        additionalHeaders: { "ChatGPT-Account-ID": t },
        expectedErrorStatuses: [403, 404],
        signal: n,
      }
      if ((n.throwIfAborted(), /^libfile_fde[123]_/.test(e))) {
        let t = await i.Request.safeGet("/files/library/files/{library_file_id}/node", u)
        return (n.throwIfAborted(), (0, s.U9)(t, e))
      }
      try {
        let e = await i.Request.safeGet("/files/library/files/{library_file_id}", u)
        return (n.throwIfAborted(), e)
      } catch (e) {
        if (!l.FetchError.hasStatus(e, 403, 404)) throw e
      }
      n.throwIfAborted()
      try {
        if (
          ((r = await i.Request.safeGet("/files/library/files/{library_file_id}/node", u)),
          n.throwIfAborted(),
          "owned" === r.access_kind && "image" === r.library_file_category && null == r.library_artifact_type)
        ) {
          let e = await i.Request.safeGet("/files/library/files/{library_file_id}/versions", {
            ...u,
            parameters: { ...u.parameters, query: { limit: 1 } },
          })
          return (
            n.throwIfAborted(),
            { ...r, library_artifact_type: e.items[0]?.library_artifact_type ?? r.library_artifact_type }
          )
        }
        return (0, s.U9)(r, e)
      } catch (o) {
        if (!l.FetchError.hasStatus(o, 403, 404)) throw o
        let t = null,
          a = new Set()
        do {
          n.throwIfAborted()
          let r = await i.Request.safePost("/files/library", {
            requestBody: { cursor: t, limit: 100, include_hidden_files: !0, include_saved_entities: !0 },
            additionalHeaders: u.additionalHeaders,
            expectedErrorStatuses: [403, 404],
            signal: n,
          })
          n.throwIfAborted()
          let l = r.items.find((t) => t.id === e)
          if (null != l) return l
          if (null == (t = r.cursor ?? null) || a.has(t)) break
          a.add(t)
        } while (null != t)
        if (null != r) return (0, s.U9)(r, e)
        throw o
      }
    }
    n.d(
      t,
      {},
      {
        F: d,
        h: function (e, t, n) {
          return {
            queryKey: ["library-api", e, t, "file", n],
            queryFn: null != n && null != e ? ({ signal: t }) => d(n, e, t) : r.hT,
            gcTime: 0,
            staleTime: 0,
            retry: !1,
            refetchOnWindowFocus: !1,
          }
        },
      },
    )
  },
  DIdv(e, t, n) {
    var a = n("w7Qu"),
      r = n("bWX0"),
      i = n("v2mk"),
      l = n("PABA")
    let s = /^external-gdrive:file:([A-Za-z0-9_-]+)$/u,
      o = new Set([
        "c",
        "conf",
        "cpp",
        "css",
        "go",
        "h",
        "hpp",
        "java",
        "js",
        "json",
        "jsonl",
        "jsx",
        "log",
        "py",
        "rb",
        "rs",
        "sh",
        "ts",
        "tsx",
        "txt",
        "xml",
        "yaml",
        "yml",
      ]),
      d = new Set([
        "application/javascript",
        "application/json",
        "application/ld+json",
        "application/x-javascript",
        "application/x-ndjson",
        "application/xml",
        "application/yaml",
        "application/yml",
        "text/javascript",
      ]),
      u = new Map([
        ["application/x-ipynb+json", "ipynb"],
        ["application/vnd.ms-excel.sheet.macroenabled.12", "xlsx"],
        ...l.f.map(({ officeMimeType: e, importKind: t }) => [e, t]),
        ["text/csv", "csv"],
        ["text/tab-separated-values", "tsv"],
      ])
    function c(e) {
      let t = p(e)
      if (null != t) {
        let e = u.get(t)
        if (null != e) return e
      }
      let n = (null == e.file_extension ? null : (0, a.Yg)(`file.${e.file_extension}`)) ?? (0, a.Yg)(e.file_name)
      return (0, i.E)(n, "pdf", "tex") ? null : n
    }
    function p(e) {
      return e.mime_type?.split(";")[0]?.trim().toLowerCase() || null
    }
    n.d(
      t,
      {},
      {
        CR: function (e, { canStreamVideo: t = !1 } = {}) {
          var n, a, l, s
          let u, m, h
          if ("deep_research_report" === e.library_artifact_type) return "deep-research"
          let f = e.file_extension ? `${e.file_name}.${e.file_extension}` : e.file_name
          if (t && ("video" === e.library_file_category || p(e)?.startsWith("video/") || /\.(?:mp4|webm)$/iu.test(f)))
            return "video"
          if (((u = p((n = e))), "image" === n.library_file_category || u?.startsWith("image/") === !0)) return "image"
          if (
            ((m = p((a = e))), "pdf" === a.library_file_category || "application/pdf" === m || (0, r.ZH)(a.file_name))
          )
            return "pdf"
          if (null != c(e)) return "artifact"
          if ((0, r.e$)(f) || "text/markdown" === p(e)) return "markdown"
          let g = (0, r.Zo)(f)
          return (0, i.E)(g, "html", "htm") || "text/html" === p(e)
            ? "html"
            : ((l = e),
                (s = g),
                (h = p(l)),
                "text" === l.library_file_category ||
                  h?.startsWith("text/") === !0 ||
                  (null != h && d.has(h)) ||
                  (null != s && o.has(s)))
              ? "text"
              : "unsupported"
        },
        FE: c,
        ZB: function (e, t) {
          let n = (0, r.Zo)(e),
            a = (0, i.E)(n, "json", "py") ? n : t.file_extension?.replace(/^\./u, "").toLowerCase(),
            l = p(t)
          return "json" === a || (0, i.E)(l, "application/json", "application/ld+json")
            ? "json"
            : "py" === a || (0, i.E)(l, "text/x-python", "text/x-script.python")
              ? "python"
              : null
        },
        gv: function ({ fileId: e, mimeType: t, sourceUrl: n }) {
          let a = s.exec(e)?.[1],
            r = (0, l.C)(t)?.path
          if (null == a || null == r) return null
          let i = `https://docs.google.com/${r}/d/${a}/preview`
          if (null == n) return i
          if (!URL.canParse(n)) return null
          let o = new URL(n),
            d = o.searchParams.get("resourcekey")
          return null == d
            ? i
            : "https://docs.google.com" !== o.origin && "https://drive.google.com" !== o.origin
              ? null
              : `${i}?${new URLSearchParams({ resourcekey: d })}`
        },
      },
    )
  },
  avsj(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      i = n("VsZQ"),
      l = n("w7Qu"),
      s = n("sdtd"),
      o = n("NRvl"),
      d = n("CnsO"),
      u = n("RNul")
    n.d(
      t,
      {},
      {
        C: function (e) {
          let t,
            n,
            l,
            s,
            o,
            c = (0, r.c)(10),
            { action: p } = e,
            m = (0, i.A)()
          return (
            c[0] !== m
              ? ((t = m.formatMessage({ id: "filePreview.loading", defaultMessage: "Loading preview" })),
                (c[0] = m),
                (c[1] = t))
              : (t = c[1]),
            c[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((n = (0, a.jsx)(u.y, { className: "icon-sm text-tertiary" })), (c[2] = n))
              : (n = c[2]),
            c[3] !== t
              ? ((l = (0, a.jsx)("div", { "aria-label": t, role: "status", children: n })), (c[3] = t), (c[4] = l))
              : (l = c[4]),
            c[5] !== p
              ? ((s = null != p ? (0, a.jsx)(d.y, { children: p }) : null), (c[5] = p), (c[6] = s))
              : (s = c[6]),
            c[7] !== l || c[8] !== s
              ? ((o = (0, a.jsxs)("div", {
                  className: "flex h-full min-h-0 flex-col items-center justify-center gap-4 overflow-hidden p-6",
                  children: [l, s],
                })),
                (c[7] = l),
                (c[8] = s),
                (c[9] = o))
              : (o = c[9]),
            o
          )
        },
        E: function (e) {
          let t,
            n,
            i,
            d,
            u,
            c = (0, r.c)(16)
          c[0] !== e ? ((t = void 0 === e ? {} : e), (c[0] = e), (c[1] = t)) : (t = c[1])
          let { fileName: p, importKind: m } = t
          c[2] !== p || c[3] !== m
            ? ((n = m ?? (null == p ? void 0 : (0, l.u6)(p)?.importKind)), (c[2] = p), (c[3] = m), (c[4] = n))
            : (n = c[4])
          let h = n
          if (null == h) {
            let e
            return (
              c[5] !== p || c[6] !== m
                ? ((e = (0, a.jsx)(s.w, { fileName: p, filePreviewKind: m })), (c[5] = p), (c[6] = m), (c[7] = e))
                : (e = c[7]),
              e
            )
          }
          let f = "writing-block" === h ? "text-document" : h
          c[8] !== f ? ((i = (0, o.V)(f)), (c[8] = f), (c[9] = i)) : (i = c[9])
          let g = `h-full min-h-0 ${i}`
          return (
            c[10] !== p || c[11] !== h
              ? ((d = (0, a.jsx)(s.w, { fileName: p, filePreviewKind: h })), (c[10] = p), (c[11] = h), (c[12] = d))
              : (d = c[12]),
            c[13] !== g || c[14] !== d
              ? ((u = (0, a.jsx)("div", { className: g, children: d })), (c[13] = g), (c[14] = d), (c[15] = u))
              : (u = c[15]),
            u
          )
        },
      },
    )
  },
  QxN6(e, t, n) {
    n.r(t)
    var a = n("alUj"),
      r = n("QcW8"),
      i = n("ZU27"),
      l = n("EpL9"),
      s = n("SPnB"),
      o = n("Bbed"),
      d = n("gLLv"),
      u = n("avsj")
    let c = (0, o._)(
        async () =>
          (
            await Promise.all([
              n.e(222773),
              n.e(292738),
              n.e(177162),
              n.e(648165),
              n.e(868961),
              n.e(442291),
              n.e(753841),
              n.e(281477),
              n.e(348103),
              n.e(923712),
              n.e(863972),
              n.e(773276),
              n.e(757833),
              n.e(304156),
              n.e(652500),
              n.e(877652),
              n.e(164460),
              n.e(464686),
              n.e(389238),
              n.e(480801),
              n.e(374757),
              n.e(807829),
              n.e(48995),
              n.e(461556),
              n.e(876224),
              n.e(990214),
              n.e(901175),
              n.e(310215),
              n.e(383002),
              n.e(491653),
              n.e(160267),
              n.e(304076),
              n.e(464366),
              n.e(780533),
              n.e(869590),
              n.e(74219),
              n.e(55286),
              n.e(756731),
              n.e(688167),
              n.e(58851),
              n.e(440541),
              n.e(515970),
              n.e(530030),
              n.e(679632),
              n.e(418752),
              n.e(666398),
              n.e(815163),
              n.e(700756),
              n.e(212894),
              n.e(822815),
              n.e(676334),
              n.e(807336),
              n.e(293628),
              n.e(426774),
              n.e(163309),
              n.e(119966),
              n.e(372023),
              n.e(992177),
              n.e(73627),
              n.e(957440),
              n.e(390843),
              n.e(980572),
              n.e(944947),
              n.e(465238),
              n.e(456011),
              n.e(34134),
              n.e(710512),
              n.e(797306),
              n.e(521940),
              n.e(252316),
              n.e(963028),
              n.e(85416),
              n.e(435951),
              n.e(586229),
              n.e(596411),
              n.e(520755),
              n.e(460412),
              n.e(756304),
              n.e(865206),
              n.e(3050),
              n.e(995555),
              n.e(438846),
              n.e(295540),
              n.e(119439),
              n.e(490915),
              n.e(473403),
              n.e(851943),
              n.e(880847),
              n.e(387215),
              n.e(769666),
              n.e(231920),
              n.e(115432),
              n.e(27025),
              n.e(440149),
              n.e(601264),
              n.e(622947),
              n.e(285155),
              n.e(403127),
              n.e(779322),
              n.e(129966),
              n.e(757458),
              n.e(844966),
              n.e(408819),
              n.e(343559),
              n.e(947605),
              n.e(570662),
              n.e(666723),
              n.e(139067),
              n.e(430031),
              n.e(333164),
              n.e(302450),
              n.e(544355),
              n.e(60649),
              n.e(504515),
              n.e(838627),
              n.e(576321),
              n.e(154985),
            ]).then(() => n("AoIz"))
          ).LibraryFilePreview,
        { fallback: (0, a.jsx)(u.E, {}), propagateLoadError: !0 },
      ),
      p = (0, l.v)("library-file", c, {
        showsArtifact: () => !0,
        workspaceResource: d.H0,
        durableRoute: {
          version: 1,
          serialize: (e, { libraryFileId: t, identity: n }) =>
            null == n || null == t
              ? void 0
              : { kind: "library-file", payloadVersion: 1, params: { libraryFileId: t, ...n } },
          restore: async ({ scope: e, descriptor: t, insertPosition: n, revealAndFocus: a, isDisconnected: r }) => {
            let i = d.Bl.safeParse(t.params)
            return (
              1 === t.payloadVersion &&
              !!i.success &&
              (await e.when((e) => e.get(s.cj)),
              !(!r() && (0, s.MI)(e, i.data)) ||
                (m(e, i.data.libraryFileId, void 0, { tabId: t.tabId, insertPosition: n, revealAndFocus: a }), !0))
            )
          },
        },
        getContextMenuItems: async (e, { libraryFileId: t }) => {
          let { getLibraryFileTabContextMenuItems: a } = await n.e(819944).then(() => n("oeXD"))
          return a(e, t)
        },
        closeOnEscape: !0,
        isAvailable: (e) => e.get(r.D_),
        isAvailableInApp: (e) => null != e.get(s.chatGptAuthenticatedAccountId$),
        open: m,
      })
    function m(e, t, n, a = {}) {
      let r = e.get(s.chatGptAuthenticatedAccountId$)
      if (null == r || !e.get(s.cj)) return null
      let l = a.tabId ?? `library-file:${t}`
      return (0, i.AP)(e, p, {
        id: l,
        title: n || t,
        props: {
          libraryFileId: t,
          fallbackHref: a.fallbackHref,
          identity: { accountId: r, userId: e.get(s.chatGptAuthenticatedUserId$) },
        },
        requiresWorkspaceReady: !1,
        revealAndFocus: a.revealAndFocus ?? !0,
        insertPosition: a.insertPosition,
      })
    }
    n.d(t, {}, { libraryFileTab: p, openLibraryFileTab: m })
  },
  Pq1B(e, t, n) {
    function a(e) {
      return /^\p{ASCII}*$/u.test(e)
        ? e.toLowerCase()
        : Array.from(e, (e) =>
            "\u0131" === e
              ? e
              : /\p{Script=Cherokee}/u.test(e)
                ? e.toUpperCase()
                : e.toLowerCase().toUpperCase().toLowerCase(),
          ).join("")
    }
    n.d(
      t,
      {},
      {
        E: function (e) {
          return a(e.normalize("NFC")).replace(/[^\p{L}\p{N}\p{M}]/gu, "")
        },
        S: a,
      },
    )
  },
  YMAX(e, t, n) {
    let a = s(
        /\b(?:fictional|hypothetical|dummy|made[- ]up|placeholder|for example|e\.g\.|mock(?:ed)?|sample (?:name|data)|imagine|suppose|toy example|just an example|random example|i['\u2019]m guessing|maybe|not sure|might be|possibly)\b/iu,
      ),
      r = s(
        /\b(?:api[-_ ]?key|api[-_ ]?token|password|passwd|bearer|authorization|secret|private key|recovery code|backup code|passcode|access[-_ ]?token|refresh[-_ ]?token|session cookie)\b|(?:\bsk-|\bghp_|\bxox[baprs]-|\bAKIA)[\p{L}\p{N}_-]{6,}/iu,
      ),
      i =
        /(?:AIza[\w-]{35}|ASIA[A-Z0-9]{16}|\b(?:iban|otp|totp|pin|(?:verification|security|authentication|confirmation|login|one[- \u2010\u2011\u2012\u2013\u2014]time|2fa|mfa)[- ](?:code|password|pin))\b|\uc778\uc99d\s*(?:\ucf54\ub4dc|\ubc88\ud638)|\u9a8c\u8bc1\u7801|\u9a57\u8b49\u78bc|\u8a8d\u8a3c(?:\u30b3\u30fc\u30c9|\u756a\u53f7)|\u0631\u0645\u0632\s*\u0627\u0644\u062a\u062d\u0642\u0642|code de v\xe9rification|c\xf3digo de verificaci\xf3n|c\xf3digo de verifica\xe7\xe3o|best\xe4tigungscode|do\u011frulama kodu|\u043a\u043e\u0434 \u043f\u043e\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043d\u0438\u044f|\u0938\u0924\u094d\u092f\u093e\u092a\u0928 \u0915\u094b\u0921|passphrase|pass phrase|\ube44\ubc00\ubc88\ud638|\uc554\ud638|\uc561\uc138\uc2a4 \ud0a4|\ube44\ubc00 \ud0a4|\u5bc6\u7801|\u5bc6\u78bc|\u53e3\u4ee4|\u5bc6\u94a5|\u5bc6\u9470|\u901a\u884c\u77ed\u8bed|\u901a\u884c\u77ed\u8a9e|\u30d1\u30b9\u30ef\u30fc\u30c9|\u30d1\u30b9\u30d5\u30ec\u30fc\u30ba|\u6697\u8a3c\u756a\u53f7|\u30a2\u30af\u30bb\u30b9\u30ad\u30fc|\u79d8\u5bc6\u9375|clave de acceso|frase de contrase\xf1a|contrase\xf1a|contrasenya|mot de passe|phrase de passe|cl\xe9 d[\u2019']acc\xe8s|senha|frase secreta|passwort|zugangsschl\xfcssel|has\u0142o|\u043f\u0430\u0440\u043e\u043b|\u015fifre|\u0643\u0644\u0645\u0629 (?:\u0627\u0644\u0645\u0631\u0648\u0631|\u0627\u0644\u0633\u0631)|\u05e1\u05d9\u05e1\u05de\u05d4|\u092a\u093e\u0938\u0935\u0930\u094d\u0921|\u09aa\u09be\u09b8\u0993\u09af\u09bc\u09be\u09b0\u09cd\u09a1|\u0b95\u0b9f\u0bb5\u0bc1\u0b9a\u0bcd\u0b9a\u0bca\u0bb2\u0bcd|\u0e23\u0e2b\u0e31\u0e2a\u0e1c\u0e48\u0e32\u0e19|m\u1eadt kh\u1ea9u|kata sandi)/iu,
      l = s(/\b(?:pasted|following|quoted) (?:prompt|message|text|log)\b/iu)
    function s(e, t = "re") {
      let n = "regex" === t ? "[\\p{L}\\p{N}\\p{M}\\p{Pc}\\u200c\\u200d]" : "[\\p{L}\\p{N}_]",
        a = `(?:(?<!${n})(?=${n})|(?<=${n})(?!${n}))`
      return new RegExp(
        (e.ignoreCase
          ? e.source.replace(/\\p\{[^}]+\}|\[[^\]]+\]|[iI]/gu, (e) =>
              "i" === e
                ? "regex" === t
                  ? "[i\u0130]"
                  : "[i\u0130\u0131]"
                : "I" === e
                  ? "regex" === t
                    ? "[I\u0131]"
                    : "[I\u0130\u0131]"
                  : e,
            )
          : e.source
        ).replaceAll("\\b", a),
        e.flags,
      )
    }
    n.d(
      t,
      {},
      {
        _A: function (e) {
          let t = e.normalize("NFC")
          return r.test(t) || i.test(t)
        },
        ch: l,
        xY: a,
      },
    )
  },
  cEXl(e, t, n) {
    var a = n("Pq1B")
    n.d(
      t,
      {},
      {
        av: function (e) {
          return "number" == typeof e && Number.isInteger(e) && e > 0 && Number.isSafeInteger(864e5 * e) ? e : 1 / 0
        },
        k9: function (e, t, n) {
          if (!e || n < e.asOf) return []
          let r = Object.hasOwn(e.local, t) ? e.local[t] : [],
            i = (e) => e.expires > n && Array.from(e.term).length <= 64,
            l = e.account.filter(i),
            s = new Set(l.slice(0, 80).map((e) => (0, a.E)(e.term))),
            o = new Map(),
            d = (e) => {
              let t = (0, a.E)(e.term)
              !o.has(t) && o.size < 100 && o.set(t, e.term.replace(/[\u2010\u2011]/gu, "-"))
            },
            u = (e.recent ?? []).filter(i)
          r.filter(i).forEach(d)
          let c = 20 + [...o.keys()].filter((e) => s.has(e)).length
          for (let e of u) {
            if (o.size >= c) break
            s.has((0, a.E)(e.term)) || d(e)
          }
          return (l.forEach(d), u.forEach(d), [...o.values()])
        },
        nv: 1 / 0,
        vS: { intervalDays: 7, userTurns: 50 },
      },
    )
  },
  elTP(e, t, n) {
    var a = n("ASxG")
    let r = a.Ikc({ reason: a.YjP().trim().min(1) })
    n.d(
      t,
      {},
      {
        D: function (e, t) {
          let n = e.trim()
          if (null == t) return { title: n, reason: t }
          let a = `Reason: ${t}`
          return (n.endsWith(a) && (n = n.slice(0, -a.length).trim() || n),
          /^tool call needs your approval\.?$/i.test(n))
            ? { title: t, reason: null }
            : { title: n, reason: t }
        },
        g: function (e) {
          return r.safeParse(e).data?.reason ?? null
        },
      },
    )
  },
  N1sE(e, t, n) {
    var a = n("meUz"),
      r = n("AmGD")
    function i(e) {
      return e.some(s)
        ? "recordAndReplay"
        : e.some(l)
          ? "computerUse"
          : e.some(r.N)
            ? "browserUse"
            : e.some(o)
              ? "messages"
              : "default"
    }
    function l(e) {
      let t = (0, r.h)(e)
      return "computer-use" === t || t.startsWith("computer-use-")
    }
    function s(e) {
      let t = (0, r.h)(e)
      return "record-replay" === t || t === a.jWG || t.startsWith(`${a.jWG}-`)
    }
    function o(e) {
      let t = (0, r.h)(e)
      return t === a.ovW || t.startsWith(`${a.ovW}-`)
    }
    n.d(
      t,
      {},
      {
        H: function ({ approval: e, connector: t, fallbackConnectorName: n }) {
          let a = i([e.connector_id, e.connector_name]),
            r = "browserUse" === a || "recordAndReplay" === a
          return {
            kind: a,
            name: t?.name ?? e.connector_name ?? n,
            logoUrl: r ? null : (t?.iconUrl ?? null),
            logoDarkUrl: r ? null : (t?.iconUrlDark ?? null),
          }
        },
        y: function ({ name: e, serverName: t }) {
          return { kind: i([t]), name: e, logoUrl: null, logoDarkUrl: null }
        },
      },
    )
  },
  AmGD(e, t, n) {
    var a = n("meUz")
    function r(e) {
      return (e ?? "")
        .trim()
        .toLowerCase()
        .split(/[^a-z0-9]+/g)
        .filter((e) => e.length > 0)
        .join("-")
        .replace(/^connector-/u, "")
    }
    n.d(
      t,
      {},
      {
        N: function (e) {
          let t = r(e)
          return t === a.zV$ || t === a.XUd
        },
        h: r,
      },
    )
  },
  Gcgz(e, t, n) {
    n.d(t, { j: () => W, i: () => J })
    var a = n("alUj"),
      r = n("niyd"),
      i = n("RqCy"),
      l = n("KoXI"),
      s = n("ryri"),
      o = n("AO1f"),
      d = n("SWlc"),
      u = n("on57"),
      c = n("Wyro"),
      p = n.n(c),
      m = n("I3F6"),
      h = n("AApV"),
      f = n("Uokk"),
      g = n("VsZQ"),
      v = n("Dgwo"),
      y = n("g6Vb"),
      b = n("BQbE"),
      I = n.p + "assets/record-and-replay-plugin-icon.906bea4cfb.png",
      x = n("jEN2"),
      w = n("FvYa"),
      _ = n("HOLv"),
      A = n("RNul"),
      j = n("UxN3"),
      S = n("oQwr"),
      k = n("YQvr"),
      M = n("PTWq"),
      C = n("MYUN"),
      T = n("pxBP"),
      P = n("O6fx"),
      U = n("TYK1"),
      E = n("OWtl"),
      O = n("RltM"),
      R = n("ygO2"),
      N = n("fUne"),
      D = n("mUDD")
    function L(e) {
      let t,
        n,
        i,
        l,
        s,
        o,
        d,
        u,
        c,
        p = (0, r.c)(16),
        { onClose: m, onConfirm: h } = e
      return (
        p[0] !== h
          ? ((t = (e) => {
              ;(e.preventDefault(), h())
            }),
            (p[0] = h),
            (p[1] = t))
          : (t = p[1]),
        p[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, a.jsx)(N.L3, {
              className: "contents",
              children: (0, a.jsx)(f.A, {
                id: "composer.browserDownload.confirm.title",
                defaultMessage: "Allow downloads from all sites?",
              }),
            })),
            (p[2] = n))
          : (n = p[2]),
        p[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, a.jsx)(D.OO, {
              children: (0, a.jsx)(D.c7, {
                title: n,
                subtitle: (0, a.jsx)(N.rr, {
                  className: "contents",
                  children: (0, a.jsx)(f.A, {
                    id: "composer.browserDownload.confirm.description",
                    defaultMessage:
                      "ChatGPT can download files of any type in all chats without asking again. Blocked sites stay blocked. You can change this in Browser settings.",
                  }),
                }),
              }),
            })),
            (p[3] = i))
          : (i = p[3]),
        p[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, a.jsx)(f.A, { id: "composer.browserDownload.confirm.cancel", defaultMessage: "Cancel" })),
            (p[4] = l))
          : (l = p[4]),
        p[5] !== m
          ? ((s = (0, a.jsx)(R.$, { color: "ghost", onClick: m, children: l })), (p[5] = m), (p[6] = s))
          : (s = p[6]),
        p[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, a.jsx)(R.$, {
              color: "primary",
              type: "submit",
              children: (0, a.jsx)(f.A, {
                id: "composer.browserDownload.confirm.allowAll",
                defaultMessage: "Allow all sites",
              }),
            })),
            (p[7] = o))
          : (o = p[7]),
        p[8] !== s
          ? ((d = (0, a.jsx)(D.OO, { children: (0, a.jsxs)(D.Es, { children: [s, o] }) })), (p[8] = s), (p[9] = d))
          : (d = p[9]),
        p[10] !== t || p[11] !== d
          ? ((u = (0, a.jsxs)(D.R4, { as: "form", onSubmit: t, children: [i, d] })),
            (p[10] = t),
            (p[11] = d),
            (p[12] = u))
          : (u = p[12]),
        p[13] !== m || p[14] !== u
          ? ((c = (0, a.jsx)(N.lG, { open: !0, size: "compact", showDialogClose: !1, onOpenChange: m, children: u })),
            (p[13] = m),
            (p[14] = u),
            (p[15] = c))
          : (c = p[15]),
        c
      )
    }
    var q = n("alO6"),
      G = n("WLXs"),
      F = n("elTP"),
      $ = n("N1sE"),
      B = n("mjcS")
    function z(e) {
      let t,
        n,
        l,
        s,
        u,
        c,
        p,
        g,
        y,
        b = (0, r.c)(50),
        {
          ApprovalCard: I,
          parameterDisclosure: w,
          disabled: A,
          collapseToolParams: j,
          conversationId: S,
          hostId: k,
          requestId: M,
          headerContent: C,
          title: U,
          reason: O,
          toolParams: R,
          toolParamsDisplay: N,
          persist: D,
          browserDownload: q,
          subtitle: G,
          riskLevel: F,
          approveDisabled: $,
          approveLabel: B,
          acceptContent: z,
          onReply: W,
        } = e,
        K = (0, i.gh)(E.u),
        H = (0, T.D)(D),
        V = "high" === F,
        J = (0, P.y)(R, N),
        Z = (0, h.useRef)(!1),
        [Q, X] = (0, h.useState)(!1)
      b[0] !== z || b[1] !== S || b[2] !== A || b[3] !== k || b[4] !== W || b[5] !== M || b[6] !== K
        ? ((t = (e, t) => {
            if (A || Z.current) return !1
            Z.current = null == W
            let n = (0, m.Se)(e, void 0 === t ? null : t, z)
            return (
              (null != W ? W(n) : (0, v.V)(K, k).replyWithMcpServerElicitationResponse(S, M, n)).catch(() => {
                Z.current = !1
              }),
              !0
            )
          }),
          (b[0] = z),
          (b[1] = S),
          (b[2] = A),
          (b[3] = k),
          (b[4] = W),
          (b[5] = M),
          (b[6] = K),
          (b[7] = t))
        : (t = b[7])
      let ee = t
      b[8] !== $ || b[9] !== W || b[10] !== ee
        ? ((n = (e) => {
            !$ && ee("accept", void 0 === e ? null : e) && null == W && (0, x.bY)()
          }),
          (b[8] = $),
          (b[9] = W),
          (b[10] = ee),
          (b[11] = n))
        : (n = b[11])
      let et = n
      b[12] !== C || b[13] !== V
        ? ((l = V
            ? (0, a.jsxs)(a.Fragment, {
                children: [
                  (0, a.jsx)(_.I, { className: "shrink-0 text-warning", "aria-hidden": !1, asset: o.h }),
                  (0, a.jsx)("span", {
                    className: "font-medium text-warning",
                    children: (0, a.jsx)(f.A, {
                      id: "composer.mcpToolCallApproval.elevatedRiskLabel",
                      defaultMessage: "Elevated Risk",
                    }),
                  }),
                ],
              })
            : C),
          (b[12] = C),
          (b[13] = V),
          (b[14] = l))
        : (l = b[14])
      let en = l,
        ea = J.length > 0 && !w,
        er = !$ && H.includes("always")
      if (er) {
        let e, t
        b[15] !== et ? ((e = () => et({ persist: "always" })), (b[15] = et), (b[16] = e)) : (e = b[16])
        let n = e
        if ((b[17] !== n ? ((t = { onClick: n }), (b[17] = n), (b[18] = t)) : (t = b[18]), (s = t), null != q)) {
          let e, t, r
          ;(b[19] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(f.A, {
                id: "composer.browserDownload.allowSite",
                defaultMessage: "Allow for this site",
              })),
              (b[19] = e))
            : (e = b[19]),
            b[20] !== n ? ((t = { label: e, onClick: n }), (b[20] = n), (b[21] = t)) : (t = b[21]))
          let i = t
          ;(b[22] !== q.supportsAllSites || b[23] !== i
            ? ((r = q.supportsAllSites
                ? {
                    onClick: () => X(!0),
                    tooltipContent: (0, a.jsx)(f.A, {
                      id: "composer.browserDownload.allowAllTooltip",
                      defaultMessage: "Allow downloads from all sites",
                    }),
                    scopedAction: i,
                  }
                : i),
              (b[22] = q.supportsAllSites),
              (b[23] = i),
              (b[24] = r))
            : (r = b[24]),
            (s = r))
        }
      }
      let ei = Q && er && q?.supportsAllSites === !0
      b[25] !== w || b[26] !== en
        ? ((u = w
            ? (0, a.jsxs)(a.Fragment, {
                children: [
                  (0, a.jsx)("div", {
                    className: "flex min-w-0 flex-1 items-center gap-2 wrap-anywhere",
                    children: en,
                  }),
                  w.toggle,
                ],
              })
            : en),
          (b[25] = w),
          (b[26] = en),
          (b[27] = u))
        : (u = b[27])
      let el =
          ei &&
          (0, a.jsx)(L, {
            onClose: () => X(!1),
            onConfirm: () => {
              ;(X(!1), et({ persist: "always", [d.o8]: d.VQ }))
            },
          }),
        es = w?.renderExpanded?.(J) ?? (ea ? (0, a.jsx)(Y, { collapsible: j, toolParamEntries: J }) : null),
        eo = !$ && H.includes("session") ? { onClick: () => et({ persist: "session" }) } : void 0
      return (
        b[28] !== et ? ((c = () => et()), (b[28] = et), (b[29] = c)) : (c = b[29]),
        b[30] !== ee
          ? ((p = () => {
              ee("decline")
            }),
            (b[30] = ee),
            (b[31] = p))
          : (p = b[31]),
        b[32] !== $ ||
        b[33] !== B ||
        b[34] !== ei ||
        b[35] !== A ||
        b[36] !== s ||
        b[37] !== eo ||
        b[38] !== c ||
        b[39] !== p
          ? ((g = {
              disabled: A,
              disableHotkeys: ei,
              scopedApproveAction: eo,
              leadingAction: s,
              approveDisabled: $,
              approveLabel: B,
              onApprove: c,
              onDeny: p,
            }),
            (b[32] = $),
            (b[33] = B),
            (b[34] = ei),
            (b[35] = A),
            (b[36] = s),
            (b[37] = eo),
            (b[38] = c),
            (b[39] = p),
            (b[40] = g))
          : (g = b[40]),
        b[41] !== I ||
        b[42] !== O ||
        b[43] !== G ||
        b[44] !== g ||
        b[45] !== u ||
        b[46] !== el ||
        b[47] !== es ||
        b[48] !== U
          ? ((y = (0, a.jsx)(I, {
              headerContent: u,
              title: U,
              subtitle: G,
              reason: O,
              body: el,
              details: es,
              actions: g,
            })),
            (b[41] = I),
            (b[42] = O),
            (b[43] = G),
            (b[44] = g),
            (b[45] = u),
            (b[46] = el),
            (b[47] = es),
            (b[48] = U),
            (b[49] = y))
          : (y = b[49]),
        y
      )
    }
    function W(e) {
      let t,
        n,
        l,
        o,
        d,
        u,
        c,
        m,
        h,
        v,
        I,
        x,
        _,
        j,
        S,
        k,
        M = (0, r.c)(109),
        {
          ApprovalCard: C,
          parameterDisclosure: T,
          renderConnectorSource: P,
          disabled: E,
          conversationId: O,
          hostId: R,
          requestId: N,
          elicitation: D,
          onReply: L,
        } = e,
        W = (0, g.A)(),
        Y = "generic" === D.kind ? D.browserEmailOtp : void 0,
        H = (0, i.S2)(null != Y ? U.cloudAeonByThreadId$ : null, O)
      ;(M[0] !== D.approval || M[1] !== D.kind
        ? ((t = "mcpToolCall" === D.kind ? [D.approval.connector_id] : []),
          (M[0] = D.approval),
          (M[1] = D.kind),
          (M[2] = t))
        : (t = M[2]),
        M[3] !== R || M[4] !== t ? ((n = { appIds: t, hostId: R }), (M[3] = R), (M[4] = t), (M[5] = n)) : (n = M[5]))
      let { data: V } = (0, b.KA)(n)
      M[6] !== V ? ((l = void 0 === V ? [] : V), (M[6] = V), (M[7] = l)) : (l = M[7])
      let J = l
      if (null != Y && H?.isLoading) {
        let e
        return (
          M[8] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, a.jsx)(A.y, {})), (M[8] = e)) : (e = M[8]),
          e
        )
      }
      if ("generic" === D.kind) {
        let e, t, n, r, i, l, s, o
        M[9] !== D.message || M[10] !== D.metadata
          ? ((e = (0, F.D)(D.message, (0, F.g)(D.metadata))), (M[9] = D.message), (M[10] = D.metadata), (M[11] = e))
          : (e = M[11])
        let d = e
        if (M[12] !== D.serverName || M[13] !== W) {
          let e,
            n = D.serverName.trim(),
            a = 0 === (e = D.serverName.trim().replace(/^connector[_-]/, "")).length ? null : p()(e)
          ;(null == a &&
            (a =
              n.length > 0
                ? n
                : W.formatMessage({
                    id: "composer.mcpServerElicitation.generic.serverFallbackName",
                    defaultMessage: "Server",
                  })),
            (t = (0, $.y)({ name: a, serverName: D.serverName })),
            (M[12] = D.serverName),
            (M[13] = W),
            (M[14] = t))
        } else t = M[14]
        let u = t,
          c = H?.data != null ? H.data.display_name : "ChatGPT",
          m = null != Y && (null == L || H?.isError === !0),
          h = d.title,
          g = d.reason
        if (null != Y) {
          let e, t
          ;(M[15] !== c || M[16] !== H?.isError
            ? ((e = H?.isError
                ? (0, a.jsx)(f.A, {
                    id: "composer.browserEmailOtp.unavailable",
                    defaultMessage: "Automatic filling is unavailable",
                  })
                : (0, a.jsx)(f.A, {
                    id: "composer.browserEmailOtp.title",
                    defaultMessage: "Allow {name} to fill this verification code?",
                    values: { name: c },
                  })),
              (M[15] = c),
              (M[16] = H?.isError),
              (M[17] = e))
            : (e = M[17]),
            (h = e),
            M[18] !== c || M[19] !== Y || M[20] !== W || M[21] !== H?.isError
              ? ((t = H?.isError
                  ? null
                  : W.formatMessage(
                      {
                        id: "composer.browserEmailOtp.description",
                        defaultMessage:
                          "A verification code from your connected email will be sent privately to {origin}. {name} cannot see the code. You can also enter it yourself.",
                      },
                      { origin: Y.origin, name: c },
                    )),
                (M[18] = c),
                (M[19] = Y),
                (M[20] = W),
                (M[21] = H?.isError),
                (M[22] = t))
              : (t = M[22]),
            (g = t))
        }
        ;(M[23] !== Y ? ((n = null == Y ? void 0 : { approved: !0 }), (M[23] = Y), (M[24] = n)) : (n = M[24]),
          M[25] !== D.subtitle || M[26] !== W || M[27] !== m
            ? ((r = m
                ? W.formatMessage({
                    id: "composer.browserEmailOtp.manualEntryRequired",
                    defaultMessage: "Automatic filling is unavailable here. Choose Deny to enter the code yourself.",
                  })
                : D.subtitle),
              (M[25] = D.subtitle),
              (M[26] = W),
              (M[27] = m),
              (M[28] = r))
            : (r = M[28]))
        let v = null == Y ? u.kind : "browserUse"
        M[29] !== v ? ((i = (0, a.jsx)(K, { kind: v })), (M[29] = v), (M[30] = i)) : (i = M[30])
        let y = Y?.origin ?? u.name
        return (
          M[31] !== y ? ((l = (0, a.jsx)("span", { children: y })), (M[31] = y), (M[32] = l)) : (l = M[32]),
          M[33] !== i || M[34] !== l
            ? ((s = (0, a.jsxs)(a.Fragment, { children: [i, l] })), (M[33] = i), (M[34] = l), (M[35] = s))
            : (s = M[35]),
          M[36] !== C ||
          M[37] !== O ||
          M[38] !== E ||
          M[39] !== D.persist ||
          M[40] !== D.riskLevel ||
          M[41] !== D.toolParams ||
          M[42] !== D.toolParamsDisplay ||
          M[43] !== R ||
          M[44] !== m ||
          M[45] !== L ||
          M[46] !== g ||
          M[47] !== N ||
          M[48] !== s ||
          M[49] !== n ||
          M[50] !== r ||
          M[51] !== h
            ? ((o = (0, a.jsx)(z, {
                ApprovalCard: C,
                disabled: E,
                onReply: L,
                conversationId: O,
                hostId: R,
                requestId: N,
                title: h,
                reason: g,
                acceptContent: n,
                approveDisabled: m,
                persist: D.persist,
                riskLevel: D.riskLevel,
                subtitle: r,
                toolParams: D.toolParams,
                toolParamsDisplay: D.toolParamsDisplay,
                headerContent: s,
              })),
              (M[36] = C),
              (M[37] = O),
              (M[38] = E),
              (M[39] = D.persist),
              (M[40] = D.riskLevel),
              (M[41] = D.toolParams),
              (M[42] = D.toolParamsDisplay),
              (M[43] = R),
              (M[44] = m),
              (M[45] = L),
              (M[46] = g),
              (M[47] = N),
              (M[48] = s),
              (M[49] = n),
              (M[50] = r),
              (M[51] = h),
              (M[52] = o))
            : (o = M[52]),
          o
        )
      }
      let Z = D.approval
      if (
        M[53] !== Z ||
        M[54] !== J ||
        M[55] !== D.approvalPresentation ||
        M[56] !== D.message ||
        M[57] !== W ||
        M[58] !== P
      ) {
        var Q, X
        let e,
          t,
          n = W.formatMessage({
            id: "composer.mcpToolCallApproval.connectorFallbackName",
            defaultMessage: "Connector",
          }),
          r = J.find((e) => e.id === Z.connector_id) ?? null
        ;((v = "messages" === (c = (0, $.H)({ approval: Z, connector: r, fallbackConnectorName: n })).kind),
          (u = W.formatMessage(
            { id: "composer.mcpToolCallApproval.connectorLogoAlt", defaultMessage: "{name} logo" },
            { name: c.name },
          )),
          M[66] !== D.approvalPresentation || M[67] !== W
            ? ((t = null == D.approvalPresentation ? null : (0, y.hN)(D.approvalPresentation, W)),
              (M[66] = D.approvalPresentation),
              (M[67] = W),
              (M[68] = t))
            : (t = M[68]),
          (h =
            null == (o = null == (d = t) ? (0, q.xB)({ approval: Z, matchingApp: r }) : null)
              ? ((Q = D.message),
                (X = c.name),
                null == (e = /^Allow\s+(.+?)\s+to\s+run\s+tool\s+"([^"]+)"\?$/.exec(Q))
                  ? Q
                  : (0, a.jsx)(f.A, {
                      id: "composer.mcpToolCallApproval.formattedToolTitle",
                      defaultMessage: "Allow {connectorName} to run <tool>{toolName}</tool> tool?",
                      values: {
                        connectorName: X,
                        toolName: e[2],
                        tool: (e) => (0, a.jsx)("span", { className: "font-medium", children: e }),
                      },
                    }))
              : (0, a.jsx)(G.w, { message: o })),
          (m = P?.(r)),
          (M[53] = Z),
          (M[54] = J),
          (M[55] = D.approvalPresentation),
          (M[56] = D.message),
          (M[57] = W),
          (M[58] = P),
          (M[59] = o),
          (M[60] = d),
          (M[61] = u),
          (M[62] = c),
          (M[63] = m),
          (M[64] = h),
          (M[65] = v))
      } else ((o = M[59]), (d = M[60]), (u = M[61]), (c = M[62]), (m = M[63]), (h = M[64]), (v = M[65]))
      let ee = m,
        et = null != o,
        en = d?.message ?? h
      M[69] !== o || M[70] !== W
        ? ((I = o?.description == null ? null : W.formatMessage(o.description, o.values)),
          (M[69] = o),
          (M[70] = W),
          (M[71] = I))
        : (I = M[71])
      let ea = d?.toolParamsDisplay ?? D.toolParamsDisplay
      return (
        M[72] !== Z.connector_id || M[73] !== Z.file_transfer || M[74] !== Z.origin || M[75] !== Z.supports_all_sites
          ? ((x =
              "browser-use" !== Z.connector_id ||
              "download" !== Z.file_transfer ||
              ("string" == typeof Z.origin && Z.origin.startsWith("file:"))
                ? void 0
                : { supportsAllSites: !0 === Z.supports_all_sites }),
            (M[72] = Z.connector_id),
            (M[73] = Z.file_transfer),
            (M[74] = Z.origin),
            (M[75] = Z.supports_all_sites),
            (M[76] = x))
          : (x = M[76]),
        M[77] !== ee || M[78] !== D.subtitle
          ? ((_ = null == ee ? D.subtitle : (0, a.jsxs)(a.Fragment, { children: [D.subtitle, ee] })),
            (M[77] = ee),
            (M[78] = D.subtitle),
            (M[79] = _))
          : (_ = M[79]),
        M[80] !== o
          ? ((j = o?.approveLabel == null ? void 0 : (0, a.jsx)(f.A, { ...o.approveLabel, values: o.values })),
            (M[80] = o),
            (M[81] = j))
          : (j = M[81]),
        M[82] !== Z.connector_id || M[83] !== ee || M[84] !== u || M[85] !== R || M[86] !== c || M[87] !== v
          ? ((S =
              null == ee
                ? (0, a.jsxs)(a.Fragment, {
                    children: [
                      v
                        ? (0, a.jsx)(B.V, {
                            alt: u,
                            className: "icon-sm rounded-sm object-contain",
                            fallback: { asset: s.m, className: "shrink-0 text-secondary", "aria-hidden": !1 },
                            hostId: R,
                            knownAppId: c.name,
                            logoUrl: c.logoUrl,
                            logoDarkUrl: c.logoDarkUrl,
                            pluginId: Z.connector_id,
                          })
                        : (0, a.jsx)(w.R, {
                            alt: u,
                            className: "icon-sm rounded-sm object-contain",
                            knownAppId: c.name,
                            logoUrl: c.logoUrl,
                            logoDarkUrl: c.logoDarkUrl,
                            fallback: (0, a.jsx)(K, { kind: c.kind }),
                          }),
                      (0, a.jsx)("span", { children: c.name }),
                    ],
                  })
                : null),
            (M[82] = Z.connector_id),
            (M[83] = ee),
            (M[84] = u),
            (M[85] = R),
            (M[86] = c),
            (M[87] = v),
            (M[88] = S))
          : (S = M[88]),
        M[89] !== C ||
        M[90] !== Z.persist ||
        M[91] !== Z.tool_params ||
        M[92] !== O ||
        M[93] !== E ||
        M[94] !== D.approveDisabled ||
        M[95] !== D.riskLevel ||
        M[96] !== R ||
        M[97] !== L ||
        M[98] !== T ||
        M[99] !== N ||
        M[100] !== x ||
        M[101] !== _ ||
        M[102] !== j ||
        M[103] !== S ||
        M[104] !== et ||
        M[105] !== en ||
        M[106] !== I ||
        M[107] !== ea
          ? ((k = (0, a.jsx)(z, {
              ApprovalCard: C,
              disabled: E,
              onReply: L,
              parameterDisclosure: T,
              collapseToolParams: et,
              conversationId: O,
              hostId: R,
              requestId: N,
              title: en,
              reason: I,
              toolParams: Z.tool_params,
              toolParamsDisplay: ea,
              persist: Z.persist,
              browserDownload: x,
              riskLevel: D.riskLevel,
              subtitle: _,
              approveDisabled: D.approveDisabled,
              approveLabel: j,
              headerContent: S,
            })),
            (M[89] = C),
            (M[90] = Z.persist),
            (M[91] = Z.tool_params),
            (M[92] = O),
            (M[93] = E),
            (M[94] = D.approveDisabled),
            (M[95] = D.riskLevel),
            (M[96] = R),
            (M[97] = L),
            (M[98] = T),
            (M[99] = N),
            (M[100] = x),
            (M[101] = _),
            (M[102] = j),
            (M[103] = S),
            (M[104] = et),
            (M[105] = en),
            (M[106] = I),
            (M[107] = ea),
            (M[108] = k))
          : (k = M[108]),
        k
      )
    }
    function K(e) {
      let t = (0, r.c)(4),
        { kind: n } = e
      switch (n) {
        case "browserUse": {
          let e
          return (
            t[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, a.jsx)(k.A, { className: "icon-sm text-secondary" })), (t[0] = e))
              : (e = t[0]),
            e
          )
        }
        case "computerUse": {
          let e
          return (
            t[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, a.jsx)(C.A, { className: "icon-sm text-secondary" })), (t[1] = e))
              : (e = t[1]),
            e
          )
        }
        case "recordAndReplay": {
          let e
          return (
            t[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, a.jsx)("img", {
                  alt: "",
                  className: "icon-sm rounded-[3px] object-contain",
                  draggable: !1,
                  src: I,
                })),
                (t[2] = e))
              : (e = t[2]),
            e
          )
        }
        case "messages":
        case "default": {
          let e
          return (
            t[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, a.jsx)(_.I, { className: "shrink-0 text-secondary", "aria-hidden": !1, asset: s.m })),
                (t[3] = e))
              : (e = t[3]),
            e
          )
        }
      }
    }
    function Y(e) {
      let t,
        n,
        i,
        l,
        s,
        o = (0, r.c)(17),
        { collapsible: d, toolParamEntries: u } = e,
        [c, p] = (0, h.useState)(!1),
        [m, g] = (0, h.useState)(!1)
      o[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = {}), (o[0] = t)) : (t = o[0])
      let [v, y] = (0, h.useState)(t)
      o[1] !== m || o[2] !== u ? ((n = m ? u : u.slice(0, 4)), (o[1] = m), (o[2] = u), (o[3] = n)) : (n = o[3])
      let b = n,
        I = u.length - 4
      return (
        o[4] !== d || o[5] !== c
          ? ((i = d
              ? (0, a.jsx)(Q, {
                  isExpanded: c,
                  onClick: () => p(V),
                  children: c
                    ? (0, a.jsx)(f.A, {
                        id: "composer.mcpToolCallApproval.toolParam.hideDetails",
                        defaultMessage: "Hide details",
                      })
                    : (0, a.jsx)(f.A, {
                        id: "composer.mcpToolCallApproval.toolParam.showDetails",
                        defaultMessage: "Show details",
                      }),
                })
              : null),
            (o[4] = d),
            (o[5] = c),
            (o[6] = i))
          : (i = o[6]),
        o[7] !== I || o[8] !== d || o[9] !== b || o[10] !== v || o[11] !== c || o[12] !== m
          ? ((l =
              (!d || c) &&
              (0, a.jsxs)(a.Fragment, {
                children: [
                  b.map((e, t) => {
                    let n = `${e.name}:${t}`
                    return (0, a.jsx)(
                      J,
                      {
                        label: e.displayName,
                        value: e.value,
                        isExpanded: !0 === v[n],
                        onToggle: () => {
                          y((e) => ({ ...e, [n]: !e[n] }))
                        },
                      },
                      n,
                    )
                  }),
                  I > 0 &&
                    (0, a.jsx)(Q, {
                      isExpanded: m,
                      onClick: () => g(H),
                      children: m
                        ? (0, a.jsx)(f.A, {
                            id: "composer.mcpToolCallApproval.toolParam.less",
                            defaultMessage: "Show fewer items",
                          })
                        : (0, a.jsx)(f.A, {
                            id: "composer.mcpToolCallApproval.toolParam.more",
                            defaultMessage: "Show {count} more items",
                            values: { count: I },
                          }),
                    }),
                ],
              })),
            (o[7] = I),
            (o[8] = d),
            (o[9] = b),
            (o[10] = v),
            (o[11] = c),
            (o[12] = m),
            (o[13] = l))
          : (l = o[13]),
        o[14] !== i || o[15] !== l
          ? ((s = (0, a.jsxs)(a.Fragment, { children: [i, l] })), (o[14] = i), (o[15] = l), (o[16] = s))
          : (s = o[16]),
        s
      )
    }
    function H(e) {
      return !e
    }
    function V(e) {
      return !e
    }
    function J(e) {
      var t
      let n,
        i,
        l,
        s,
        o,
        d,
        c,
        p = (0, r.c)(28),
        { label: m, value: h, isExpanded: v, onToggle: y } = e,
        b = (0, g.A)(),
        I =
          Array.isArray((t = h)) &&
          t.length > 0 &&
          t.every((e) => "string" == typeof e && e.length > 0 && e.trim() === e && !/\p{Cc}/u.test(e))
            ? h
            : null
      p[0] !== I || p[1] !== h ? ((n = I?.join("\n") ?? h), (p[0] = I), (p[1] = h), (p[2] = n)) : (n = p[2])
      let x = n,
        w = null != x && "object" == typeof x,
        _ = w ? JSON.stringify(x) : String(x),
        { setTextContentMeasurementRef: A, collapseState: j } = (0, S.ee)({
          text: _,
          collapsedLineCount: 4,
          forceCollapsible: null != I && I.length > 4,
          fallbackFontSizePx: 13,
        }),
        k = w ? _.length > 48 : "uncollapsible" !== j,
        M = _
      w && k && (M = v ? JSON.stringify(h, null, 2) : `${_.slice(0, 47)}\u{2026}`)
      let C = !v && (w ? "line-clamp-12" : "max-h-[4lh] overflow-hidden"),
        T =
          !v &&
          null == I &&
          k &&
          "after:pointer-events-none after:absolute after:right-0 after:bottom-0 after:left-0 after:h-6 after:bg-gradient-to-b after:from-transparent after:to-background-primary-soft after:content-['']"
      return (
        p[3] !== C || p[4] !== T
          ? ((i = (0, u.A)("relative min-w-0 break-words whitespace-pre-wrap", C, T)),
            (p[3] = C),
            (p[4] = T),
            (p[5] = i))
          : (i = p[5]),
        p[6] !== M || p[7] !== v || p[8] !== w || p[9] !== I || p[10] !== A || p[11] !== _
          ? ((l = w
              ? M
              : (0, a.jsx)("div", {
                  ref: A,
                  children:
                    null == I
                      ? (0, a.jsx)(O.i, { children: _ })
                      : (0, a.jsx)("ul", {
                          className: (0, u.A)("wrap-anywhere", I.length > 1 && "list-disc ps-4"),
                          children: (v ? I : I.slice(0, 4)).map(Z),
                        }),
                })),
            (p[6] = M),
            (p[7] = v),
            (p[8] = w),
            (p[9] = I),
            (p[10] = A),
            (p[11] = _),
            (p[12] = l))
          : (l = p[12]),
        p[13] !== i || p[14] !== l
          ? ((s = (0, a.jsx)("div", { className: i, children: l })), (p[13] = i), (p[14] = l), (p[15] = s))
          : (s = p[15]),
        p[16] !== b || p[17] !== k || p[18] !== v || p[19] !== m || p[20] !== y
          ? ((o =
              k &&
              (0, a.jsx)(Q, {
                isExpanded: v,
                "aria-label": v
                  ? b.formatMessage(
                      {
                        id: "composer.mcpToolCallApproval.toolParam.collapse.label",
                        defaultMessage: "Collapse {label}",
                      },
                      { label: m },
                    )
                  : b.formatMessage(
                      { id: "composer.mcpToolCallApproval.toolParam.expand.label", defaultMessage: "Expand {label}" },
                      { label: m },
                    ),
                className: "mt-auto shrink-0 self-end",
                onClick: y,
                children: v
                  ? (0, a.jsx)(f.A, {
                      id: "composer.mcpToolCallApproval.toolParam.collapse.short",
                      defaultMessage: "Collapse",
                    })
                  : (0, a.jsx)(f.A, {
                      id: "composer.mcpToolCallApproval.toolParam.expand.short",
                      defaultMessage: "Expand",
                    }),
              })),
            (p[16] = b),
            (p[17] = k),
            (p[18] = v),
            (p[19] = m),
            (p[20] = y),
            (p[21] = o))
          : (o = p[21]),
        p[22] !== s || p[23] !== o
          ? ((d = (0, a.jsxs)("div", { className: "flex w-full min-w-0 flex-col gap-1", children: [s, o] })),
            (p[22] = s),
            (p[23] = o),
            (p[24] = d))
          : (d = p[24]),
        p[25] !== m || p[26] !== d
          ? ((c = (0, a.jsx)(O.S, { label: m, children: d })), (p[25] = m), (p[26] = d), (p[27] = c))
          : (c = p[27]),
        c
      )
    }
    function Z(e, t) {
      return (0, a.jsx)("li", { children: e }, t)
    }
    function Q(e) {
      let t,
        n,
        i,
        s,
        o,
        d,
        c,
        p,
        m,
        h = (0, r.c)(19)
      h[0] !== e
        ? (({ children: t, isExpanded: n, className: s, ...i } = e),
          (h[0] = e),
          (h[1] = t),
          (h[2] = n),
          (h[3] = i),
          (h[4] = s))
        : ((t = h[1]), (n = h[2]), (i = h[3]), (s = h[4]))
      let f = void 0 === s ? "me-auto ms-0" : s
      ;(h[5] !== f
        ? ((o = (0, u.A)(
            "text-size-chat-sm flex w-fit cursor-interaction items-center gap-1 leading-5 text-codex-description opacity-70 hover:opacity-100",
            f,
          )),
          (h[5] = f),
          (h[6] = o))
        : (o = h[6]),
        h[7] !== t ? ((d = (0, a.jsx)("span", { children: t })), (h[7] = t), (h[8] = d)) : (d = h[8]))
      let g = n && "rotate-180"
      return (
        h[9] !== g ? ((c = (0, u.A)("transition-transform duration-basic", g)), (h[9] = g), (h[10] = c)) : (c = h[10]),
        h[11] !== c
          ? ((p = (0, a.jsx)(j.bF, {
              className: c,
              "aria-hidden": !1,
              asset16: l.K,
              legacyIcon: M.A,
              legacyClassName: "icon-2xs",
            })),
            (h[11] = c),
            (h[12] = p))
          : (p = h[12]),
        h[13] !== n || h[14] !== i || h[15] !== o || h[16] !== d || h[17] !== p
          ? ((m = (0, a.jsxs)("button", { ...i, type: "button", "aria-expanded": n, className: o, children: [d, p] })),
            (h[13] = n),
            (h[14] = i),
            (h[15] = o),
            (h[16] = d),
            (h[17] = p),
            (h[18] = m))
          : (m = h[18]),
        m
      )
    }
  },
  O6fx(e, t, n) {
    var a = n("Wyro"),
      r = n.n(a)
    n.d(
      t,
      {},
      {
        y: function (e, t) {
          return null != t
            ? t
            : null == e
              ? []
              : Object.entries(e).map(([e, t]) => ({ name: e, value: t, displayName: r()(e.trim()) }))
        },
      },
    )
  },
  HXbD(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      i = n("RmvK"),
      l = n("T1PX"),
      s = n("wbOy")
    n.d(
      t,
      {},
      {
        K: function (e) {
          let t,
            n = (0, r.c)(3),
            { children: o } = e,
            d = (0, i.tF)(),
            u = (0, l.I)()
          if (!d) return null
          let c = !u
          return (
            n[0] !== o || n[1] !== c
              ? ((t = (0, a.jsx)(s.N, {
                  className:
                    "max-w-[432px] min-w-0 truncate text-sm leading-5 tracking-[-0.14px] text-tertiary select-none",
                  active: c,
                  children: o,
                })),
                (n[0] = o),
                (n[1] = c),
                (n[2] = t))
              : (t = n[2]),
            t
          )
        },
        d: function (e) {
          let t,
            n,
            i = (0, r.c)(5),
            { avatar: l, children: s } = e
          return (
            i[0] !== l
              ? ((t = (0, a.jsx)("span", {
                  className: "flex size-9 shrink-0 items-center justify-center",
                  children: l,
                })),
                (i[0] = l),
                (i[1] = t))
              : (t = i[1]),
            i[2] !== s || i[3] !== t
              ? ((n = (0, a.jsxs)("div", {
                  className: "inline-flex h-9 max-w-full min-w-0 items-center gap-1 overflow-hidden",
                  children: [t, s],
                })),
                (i[2] = s),
                (i[3] = t),
                (i[4] = n))
              : (n = i[4]),
            n
          )
        },
      },
    )
  },
  wbP4(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      i = n("on57"),
      l = n("Uokk"),
      s = n("ygO2"),
      o = n("bVeK"),
      d = n("MyoZ"),
      u = n("nLCn")
    n.d(
      t,
      {},
      {
        L: function (e) {
          let t,
            n,
            c,
            p,
            m,
            h,
            f,
            g,
            v,
            y,
            b = (0, r.c)(36)
          b[0] !== e
            ? (({ icon: p, accessory: t, showChevron: h, children: c, cardKind: n, ...m } = e),
              (b[0] = e),
              (b[1] = t),
              (b[2] = n),
              (b[3] = c),
              (b[4] = p),
              (b[5] = m),
              (b[6] = h))
            : ((t = b[1]), (n = b[2]), (c = b[3]), (p = b[4]), (m = b[5]), (h = b[6]))
          let I = void 0 === h || h
          if (null != n) {
            let e, r, i, s, h, f
            return (
              b[7] !== m ? ((e = (0, a.jsx)(d.dQ, { ...m })), (b[7] = m), (b[8] = e)) : (e = b[8]),
              b[9] !== c || b[10] !== m
                ? ((r =
                    !0 === m["aria-busy"]
                      ? (0, a.jsx)("span", { className: "loading-shimmer-pure-text", children: c })
                      : c),
                  (b[9] = c),
                  (b[10] = m),
                  (b[11] = r))
                : (r = b[11]),
              b[12] !== n
                ? ((i = (0, a.jsx)(l.A, {
                    id: "orbit.messaging.attachment.threadKind",
                    defaultMessage: "{kind, select, goal {Goal} automation {Automation} other {Chat}}",
                    values: { kind: n },
                  })),
                  (b[12] = n),
                  (b[13] = i))
                : (i = b[13]),
              b[14] === Symbol.for("react.memo_cache_sentinel")
                ? ((s = (0, a.jsx)(o.uM3, { className: "text-secondary", "aria-hidden": !0 })), (b[14] = s))
                : (s = b[14]),
              b[15] !== t
                ? ((h = (0, a.jsxs)(a.Fragment, { children: [t, s] })), (b[15] = t), (b[16] = h))
                : (h = b[16]),
              b[17] !== p || b[18] !== e || b[19] !== r || b[20] !== i || b[21] !== h
                ? ((f = (0, a.jsx)(u.K5, {
                    primaryAction: e,
                    truncate: !0,
                    icon: p,
                    title: r,
                    subtitle: i,
                    trailing: h,
                  })),
                  (b[17] = p),
                  (b[18] = e),
                  (b[19] = r),
                  (b[20] = i),
                  (b[21] = h),
                  (b[22] = f))
                : (f = b[22]),
              f
            )
          }
          let x = !0 === m["aria-busy"] && "loading-shimmer-pure-text"
          return (
            b[23] !== x ? ((f = (0, i.A)("min-w-0 truncate", x)), (b[23] = x), (b[24] = f)) : (f = b[24]),
            b[25] !== c || b[26] !== f
              ? ((g = (0, a.jsx)("span", { className: f, children: c })), (b[25] = c), (b[26] = f), (b[27] = g))
              : (g = b[27]),
            b[28] !== I
              ? ((v = I && (0, a.jsx)(o.uM3, { className: "text-tertiary" })), (b[28] = I), (b[29] = v))
              : (v = b[29]),
            b[30] !== t || b[31] !== p || b[32] !== m || b[33] !== g || b[34] !== v
              ? ((y = (0, a.jsxs)(s.$, {
                  ...m,
                  className: "w-fit max-w-full text-start",
                  allowShrink: !0,
                  color: "outlineSurface",
                  size: "messageChip",
                  radius: "full",
                  children: [p, g, t, v],
                })),
                (b[30] = t),
                (b[31] = p),
                (b[32] = m),
                (b[33] = g),
                (b[34] = v),
                (b[35] = y))
              : (y = b[35]),
            y
          )
        },
        M: function (e) {
          let t,
            n = (0, r.c)(2),
            { emoji: i } = e
          return (
            n[0] !== i
              ? ((t = (0, a.jsx)("span", {
                  "aria-hidden": !0,
                  className: "flex size-5 shrink-0 items-center justify-center p-0.5 leading-none",
                  children: i,
                })),
                (n[0] = i),
                (n[1] = t))
              : (t = n[1]),
            t
          )
        },
      },
    )
  },
  Ktjt(e, t, n) {
    n.d(
      t,
      {},
      {
        P: function (e) {
          return e
        },
        d: function ({ protocol: e, host: t }) {
          return (
            "https:" === e &&
            /^(chatgpt\.com|chatgpt-staging\.com|dev-ephemeral-pr[0-9]+\.chatgpt-staging\.com)$/.test(t)
          )
        },
      },
    )
  },
  hL0E(e, t, n) {
    var a = n("fo2r"),
      r = n("meUz"),
      i = n("AApV"),
      l = n("Biv6"),
      s = n("ZU27"),
      o = n("EpL9"),
      d = n("gbrq"),
      u = n("z94Y"),
      c = n("bVeK"),
      p = n("svjy"),
      m = n("nIa3"),
      h = n("qMca"),
      f = n("q3j5"),
      g = n("TYK1"),
      v = n("AXK1"),
      y = n("tSEg"),
      b = n("xFOT"),
      I = n("Il50"),
      x = n("af1Y")
    let w = "cloud-aeon-computer",
      _ = (0, i.createElement)(c.b1_),
      A = (0, i.createElement)(c.Som),
      j = (0, a.un)(y.GD, ({ get: e, scope: t }) => {
        if ("local-thread" === t.value.routeKind) return t.value.conversationId
        let n = e(g.jC, t.value.orbitId ?? null).data
        return n?.scope === "shared" && null != n.active_root_thread_id ? (0, r.JXB)(n.active_root_thread_id) : null
      }),
      S = (0, a.un)(y.GD, ({ get: e }) => {
        let t = e(j)
        return null != t && e(d.yN) && e(s.It.activeTab$)?.tabId === `${w}:${t}`
      }),
      k = (0, a.un)(y.GD, ({ get: e }) => {
        let t = e(j)
        if (null == t) return null
        let n = e(x.g, t)
        return e(n.presentation$)?.variant === "expanded" ? e(n.connectionThreadId$) : null
      }),
      M = (0, a.un)(y.GD, ({ get: e, scope: t }) => {
        if ("local-thread" !== t.value.routeKind) return null != e(j)
        let { conversationId: n } = t.value,
          a = e(l.qX, n)
        return "durable" === (0, m.d)(a) && (e(h.D0, n) || e(v.K, { hostId: a, threadId: n }))
      }),
      C = (0, o.v)(w, I.I, {
        getIcon: P,
        getId: (e, { conversationId: t }) => `${w}:${t}`,
        isAvailable: (e) => e.get(M),
        open: T,
        getTitle: (e, { conversationId: t }) => U(e, t),
        sync: (e, { conversationId: t }, n, a) =>
          e.watch((r) => {
            a.updateTab(e, n.tabId, { icon: P(r), title: U(r, t) })
          }),
      })
    function T(e, t, n) {
      if (!C?.isAvailable(e)) return !1
      let a = e.get(j)
      if (null == a) return !1
      let r = e.get(x.g, a),
        i = n?.handoff ?? n?.focusTab,
        l = null != i ? (i.connectionThreadId ?? a) : n?.connectionThreadId,
        o = l ?? a
      if (e.get(S) && e.get(r.connectionThreadId$) === o) {
        let t = e.get(s.It.activeTab$),
          d = null != t && "connectionThreadId" in t.props ? t.props.connectionThreadId : void 0
        return (
          null != t &&
            d !== l &&
            e.get(r.presentation$)?.preparedAeonId == null &&
            s.It.updateTab(e, t.tabId, { props: { conversationId: a, connectionThreadId: l } }),
          r.requestHandoff(i),
          n?.takeOver && r.requestTakeover(o),
          !0
        )
      }
      let d = n?.handoff == null || "target" in n.handoff ? "user" : "model_handoff",
        c = r.beginViewerAttempt("open", { trigger: d, handoffId: n?.handoff?.requestId })
      ;(0, u.D)(e, "dots", {
        action: "open",
        phase: "requested",
        transport: "webrtc",
        presentation: "expanded",
        trigger: d,
        attemptId: c.id,
        handoffId: n?.handoff?.requestId,
      })
      let p = !1
      return (
        s.It.openPendingTab(e, C, {
          revealAndFocus: !0,
          props: { conversationId: a, connectionThreadId: l },
          onClose: () => r.finishViewerAttempt(c.id, "view_closed"),
          onRenderError: () => {
            let t = p ? e.get(r.handoff$) : i
            null != t && "tabId" in t && t.onResult?.("error", "viewer_failure")
          },
          replaceTabId: t,
        }).then((e) => {
          if (null == e || !e.isCurrent()) {
            ;(r.finishViewerAttempt(c.id, "view_closed"), null != i && "tabId" in i && i.onResult?.("cancelled"))
            return
          }
          ;((p = !0), r.requestHandoff(i), n?.takeOver && r.requestTakeover(o))
        }),
        !0
      )
    }
    function P(e) {
      return e.get(b.J) ? _ : A
    }
    function U(e, t) {
      let n = e.get(p.g),
        a = e.get(g.cloudAeonByThreadId$, t).data?.display_name
      return e.get(b.J)
        ? (0, f.x)(a)
          ? n.formatMessage(
              {
                id: "restricted.aeon.computer.browserTabTitle.dot",
                defaultMessage: "Your {dot}\u2019s browser",
                description:
                  "Title of the live cloud browser tab when the agent has no custom name. The dot placeholder is the untranslated term for the user's agent.",
              },
              { dot: "dot" },
            )
          : n.formatMessage(
              {
                id: "restricted.aeon.computer.namedBrowserTabTitle.dot",
                defaultMessage: "{orbitName}\u2019s browser",
                description:
                  "Title of the live cloud browser tab belonging to a named dot. orbitName is the dot's display name. Translate the complete possessive phrase.",
              },
              { orbitName: a },
            )
        : (0, f.x)(a)
          ? n.formatMessage({
              id: "restricted.aeon.computer.tabTitle.dot",
              defaultMessage: "Your dot\u2019s computer",
              description:
                "Title of the live cloud computer tab when the dot has no custom name. dot is an untranslated product name.",
            })
          : n.formatMessage(
              {
                id: "restricted.aeon.computer.namedTabTitle.dot",
                defaultMessage: "{orbitName}\u2019s computer",
                description:
                  "Title of the live cloud computer tab belonging to a dot. orbitName is its unmodified proper name; translate the complete possessive phrase according to your language\u2019s grammar.",
              },
              { orbitName: a },
            )
    }
    n.d(
      t,
      {},
      {
        TD: function (e) {
          let t = e.get(j)
          null != t && s.It.closeTab(e, `${w}:${t}`)
        },
        YA: k,
        jh: S,
        tJ: T,
        vL: M,
        xh: function (e) {
          e.get(S) ? s.It.closeActiveTab(e) : T(e)
        },
      },
    )
  },
  vUWk(e, t, n) {
    var a = n("fo2r"),
      r = n("SPnB"),
      i = n("GaA7"),
      l = n("OWtl")
    let s = (0, a.RD)(l.u, ({ get: e }) => {
      let t = e(r.chatGptAuthenticatedAccountId$),
        n = e(r.o8),
        a = i.appServices?.recordMeetingAudio
      return {
        queryKey: ["dot-local-record-consent", t, n],
        enabled: null != a && null != t && null != n,
        staleTime: 6e4,
        retry: !1,
        queryFn: async () => (a && t && n ? a.needsConsent({ accountId: t, userId: n }) : null),
      }
    })
    n.d(t, {}, { B: s })
  },
  NPZJ(e, t, n) {
    let a = (0, n("Bbed")._)(() =>
      Promise.all([n.e(995388), n.e(11962)])
        .then(() => n("GG8m"))
        .then((e) => e.RecordStopAction),
    )
    n.d(t, {}, { I: a })
  },
  opxc(e, t, n) {
    n.d(t, { C: () => w })
    var a = n("SZCv"),
      r = n.n(a),
      i = n("SPnB"),
      l = n("v9CB"),
      s = n("Yp9l"),
      o = n("gE5T"),
      d = n("uQmz"),
      u = n("CguJ"),
      c = n("x74N"),
      p = n("ASxG"),
      m = n("YAwS")
    let h = p.Ikc({
        uploadId: p.YjP(),
        contentSha256: p.YjP(),
        name: p.YjP(),
        mime: p.YjP(),
        size: p.aig(),
        fileId: p.YjP().nullable(),
        expiresAt: p.YjP().nullable(),
        ready: p.zMY(),
        ownerId: p.YjP(),
        createdAt: p.aig(),
      }),
      f = p.Ikc({
        roomId: p.YjP(),
        requestId: p.YjP(),
        text: p.YjP(),
        attachmentIds: p.YOg(p.YjP()).optional(),
        replyToMessageId: p.YjP().optional(),
        replyToPart: p.Ikc({ attachmentId: p.YjP(), attachmentPartId: p.YjP() }).optional(),
        messageMetadata: p.g1P(p.YjP(), p.L5J()).optional(),
        pageContext: p.Ikc({ page_id: p.YjP().nullable() }).optional(),
      }),
      g = p.Ikc({
        request: f,
        createdAt: p.YjP(),
        comments: p.YOg(p.Ikc({ id: p.YjP(), digest: p.YjP() })),
        submitted: p.zMY(),
        queued: p.zMY(),
        uploadIds: p.YOg(p.YjP()),
        ownerId: p.YjP(),
        sourceId: p.YjP().optional(),
        sourceSha256: p.YjP().optional(),
      }),
      v = p.Ikc({ uploads: p.YOg(h), sends: p.YOg(g) }),
      y = p.g1P(p.YjP(), p.Ikc({ roomId: p.YjP(), bytes: p.aig() })),
      b = p
        .Ikc({ version: p.euz(2), files: y, rooms: p.g1P(p.YjP(), p.Ikc({ count: p.aig(), bytes: p.aig() })) })
        .default(() => ({ version: 2, files: {}, rooms: {} }))
    class I extends Error {}
    class x extends Error {}
    function w({ scope: e, media: t, signal: n, roomId: a, accountId: r, userId: h, intl: f }) {
      let g = (function (e, t, n, a) {
          let r = `orbit-annotation-uploads-v1:${JSON.stringify([e, t])}`,
            i = `${r}:room:${n}`,
            l = `${r}:quota`,
            s = (e) => `${r}:file:${e}`,
            o = (e) => (null == e ? { uploads: [], sends: [] } : v.parse(e))
          function d(e, t, a) {
            if (Object.keys(e).length >= 128 || Object.values(e).reduce((e, t) => e + t.bytes, a) > 0xa000000)
              throw new x("Annotation upload storage is full")
            e[t] = { roomId: n, bytes: a }
          }
          let u = (e) =>
              (0, m.accessBrowserHostRecordDurably)(s(e), (e) => ({
                result: p
                  .IeY((e) => ArrayBuffer.isView(e))
                  .transform((e) => new Uint8Array(e.buffer, e.byteOffset, e.byteLength))
                  .parse(e),
              })),
            c = async () => {
              let e = [
                ...new Set(
                  Object.values(
                    (await (0, m.accessBrowserHostRecordDurably)(l, (e) => ({ result: b.parse(e) }))).files,
                  ).map((e) => `${r}:room:${e.roomId}`),
                ),
              ]
              await (0, m.Cf)([l, ...e], (t) => {
                let n = b.parse(t.get(l)),
                  a = new Map(),
                  r = []
                for (let i of e) {
                  let e = o(t.get(i)),
                    l = new Set(e.sends.flatMap((e) => e.uploadIds)),
                    d = e.uploads.filter(
                      (e) =>
                        !!(e.createdAt > Date.now() - 864e5 || l.has(e.uploadId)) ||
                        (delete n.files[e.uploadId], r.push(s(e.uploadId)), !1),
                    )
                  d.length !== e.uploads.length && a.set(i, { ...e, uploads: d })
                }
                return (a.set(l, n), { updates: a, deletes: r, result: void 0 })
              })
            }
          return {
            read: async () => {
              let e = await (0, m.accessBrowserHostRecordDurably)(i, (e) => ({ result: o(e) }))
              return (a?.(e.sends), e)
            },
            update: async (e, t) => {
              let r,
                u = () =>
                  (0, m.Cf)([i, l], (a) => {
                    var r
                    let u = o(a.get(i)),
                      c = new Set(u.sends.map((e) => e.request.requestId)),
                      p = e(u),
                      m = b.parse(a.get(l))
                    if (
                      (p.sends.length > 0
                        ? (m.rooms[n] = {
                            count: (r = p.sends).length,
                            bytes: new TextEncoder().encode(JSON.stringify(r)).byteLength,
                          })
                        : delete m.rooms[n],
                      p.sends.some((e) => !c.has(e.request.requestId)) &&
                        (Object.values(m.rooms).reduce((e, t) => e + t.count, 0) > 64 ||
                          Object.values(m.rooms).reduce((e, t) => e + t.bytes, 0) > 8388608 ||
                          new TextEncoder().encode(JSON.stringify(p)).byteLength > 8388608))
                    )
                      throw new I("Annotation upload journal is full")
                    let h = new Map(),
                      f = new Set([
                        ...p.uploads.map((e) => e.uploadId),
                        ...p.sends.flatMap((e) => (null == e.sourceId ? [] : [e.sourceId])),
                      ]),
                      g = [
                        ...u.uploads.map((e) => e.uploadId),
                        ...u.sends.flatMap((e) => (null == e.sourceId ? [] : [e.sourceId])),
                      ].filter((e) => !f.has(e))
                    for (let e of g) delete m.files[e]
                    return (
                      null != t &&
                        f.has(t.id) &&
                        null == m.files[t.id] &&
                        (d(m.files, t.id, t.bytes.byteLength), h.set(s(t.id), t.bytes)),
                      h.set(i, p),
                      h.set(l, m),
                      { updates: h, deletes: g.map(s), result: p }
                    )
                  })
              try {
                r = await u()
              } catch (e) {
                if (!(e instanceof x)) throw e
                ;(await c(), (r = await u()))
              }
              return (a?.(r.sends), r)
            },
            source: u,
            async add(e, t, n) {
              let a = crypto.randomUUID(),
                r = new Uint8Array(await e.arrayBuffer()),
                u = () =>
                  (0, m.Cf)([i, l], (u) => {
                    let c = o(u.get(i)),
                      p = b.parse(u.get(l))
                    d(p.files, a, r.byteLength)
                    let m = {
                      uploadId: a,
                      contentSha256: t,
                      name: e.name,
                      mime: e.type,
                      size: e.size,
                      fileId: null,
                      expiresAt: null,
                      ready: !1,
                      ownerId: n,
                      createdAt: Date.now(),
                    }
                    return {
                      updates: new Map([
                        [i, { ...c, uploads: [...c.uploads, m] }],
                        [l, p],
                        [s(a), r],
                      ]),
                      result: m,
                    }
                  })
              try {
                return await u()
              } catch (e) {
                if (!(e instanceof x)) throw e
                return (await c(), u())
              }
            },
            file: async (e) => new File([(await u(e.uploadId)).slice()], e.name, { type: e.mime }),
          }
        })(r, h, a, (t) => (0, u.Q)(e, r, h, a, t)),
        y = crypto.randomUUID(),
        A = new Map(),
        j = new Map(),
        S = new Set(),
        k = new Set(),
        M = new Map(),
        C = new Map()
      function T() {
        if ((n.throwIfAborted(), !(0, i.MI)(e, { accountId: r, userId: h }))) throw (0, o.t)(e)
      }
      function P(e) {
        return e
          ? new l.oy(
              f.formatMessage({
                id: "orbit.browserAnnotations.uploadPending",
                defaultMessage: "Couldn't finish uploading these annotations. Your message is saved; try sending again",
              }),
              void 0,
              { retryWithSameRequest: e, deliveryUnknown: !1 },
            )
          : new l.oy(
              f.formatMessage({
                id: "orbit.browserAnnotations.prepareUnavailable",
                defaultMessage: "Couldn't prepare these annotations. Your comments are still available; try again",
              }),
            )
      }
      async function U(e) {
        T()
        let r = A.get(e)
        return (
          null == r &&
            ((r = (async () => {
              let r = await (async function (e) {
                let t = (await g.read()).uploads.find((t) => t.uploadId === e)
                if (null == t) throw new DOMException("Annotation upload is no longer retained", "AbortError")
                return t
              })(e)
              if (null != r.fileId) return r
              let i = await t.reserveUpload(
                a,
                {
                  upload_id: e,
                  name: r.name,
                  mime_type: r.mime || "application/octet-stream",
                  content_sha256: r.contentSha256,
                },
                n,
              )
              ;(S.add(e), T())
              let l = (
                await g.update((t) => ({
                  ...t,
                  uploads: t.uploads.map((t) =>
                    t.uploadId === e ? { ...t, fileId: i.id, expiresAt: i.expires_at, ready: "ready" === i.status } : t,
                  ),
                }))
              ).uploads.find((t) => t.uploadId === e)
              if (null == l) throw new DOMException("Annotation upload is no longer retained", "AbortError")
              return l
            })()),
            A.set(e, r),
            r.finally(() => A.delete(e)).catch(() => {})),
          r
        )
      }
      async function E(e) {
        T()
        let r = j.get(e)
        return (
          null == r &&
            ((r = (async () => {
              let r = await U(e)
              if (!S.has(e) || k.has(e) || (!r.ready && null != r.expiresAt && Date.parse(r.expiresAt) <= Date.now())) {
                let i = await t.getUpload(a, e, n).catch((e) => {
                  if (r.ready || !(e instanceof l.Kr) || 404 !== e.status || e.deliveryUnknown) throw e
                })
                if (
                  ((null == i || "expired" === i.status) &&
                    (i = await t.reserveUpload(
                      a,
                      {
                        upload_id: e,
                        name: r.name,
                        mime_type: r.mime || "application/octet-stream",
                        content_sha256: r.contentSha256,
                      },
                      n,
                    )),
                  i.id !== r.fileId || "expired" === i.status)
                )
                  throw P(!0)
                ;((r =
                  (
                    await g.update((t) => ({
                      ...t,
                      uploads: t.uploads.map((t) =>
                        t.uploadId === e ? { ...t, ready: "ready" === i.status, expiresAt: i.expires_at } : t,
                      ),
                    }))
                  ).uploads.find((t) => t.uploadId === e) ?? r),
                  S.add(e))
              }
              if (r.ready) return void k.delete(e)
              k.add(e)
              let i = new AbortController()
              M.set(e, i)
              let s = AbortSignal.any([n, i.signal]),
                o = await g.file(r)
              if ((await t.completeUpload(a, e, o, { signal: s, onProgress: () => {} })).fileId !== r.fileId)
                throw P(!0)
              ;(T(),
                await g.update((t) => ({
                  ...t,
                  uploads: t.uploads.map((t) => (t.uploadId === e ? { ...t, ready: !0 } : t)),
                })),
                k.delete(e))
            })()),
            j.set(e, r),
            r
              .finally(() => {
                ;(j.delete(e), M.delete(e))
              })
              .catch(() => {})),
          r
        )
      }
      function O(e) {
        for (let t of e) {
          M.get(t)?.abort()
          let e = C.get(t)
          ;(null != e && (URL.revokeObjectURL(e), C.delete(t)), k.delete(t), S.delete(t))
        }
      }
      return (
        n.addEventListener(
          "abort",
          () => {
            for (let e of C.values()) URL.revokeObjectURL(e)
            C.clear()
          },
          { once: !0 },
        ),
        {
          prepare: async function (e, t) {
            T()
            let a = crypto.randomUUID()
            return (0, c.k)({
              comments: e,
              ordinaryAttachmentIds: t,
              intl: f,
              signal: n,
              reserve: async (e) => {
                let t
                ;(T(), n.throwIfAborted())
                let r = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", await e.arrayBuffer())), (e) =>
                  e.toString(16).padStart(2, "0"),
                ).join("")
                try {
                  t = await g.add(e, r, a)
                } catch {
                  throw P(!1)
                }
                let i = await U(t.uploadId)
                ;(n.throwIfAborted(), E(t.uploadId).catch(() => {}))
                let l = (0, s.tm)({
                  type: "file",
                  file_id: i.fileId,
                  name: e.name,
                  mime_type: e.type,
                  status: i.ready ? "ready" : "uploading",
                  isLoading: !i.ready,
                  size_bytes: e.size,
                })
                if (null == l) throw P(!1)
                return l
              },
            })
          },
          async retainRequest(e, t) {
            if ((T(), e.roomId !== a)) throw P(!1)
            let n = (0, d.Yi)(e.messageMetadata)
            if (0 === n.length) return
            let r = new Set([...n.map(({ data: e }) => e.context_file_id), ...(0, d.Yd)(e.messageMetadata)]),
              i = null == t.source ? void 0 : { id: crypto.randomUUID(), bytes: t.source.bytes },
              s = []
            try {
              await g.update((n) => {
                s = []
                let a = n.sends.find((t) => t.request.requestId === e.requestId)
                if (null != a) {
                  if (!_(a.request, e)) throw P(!1)
                  return {
                    ...n,
                    sends: n.sends.map((e) =>
                      e === a
                        ? {
                            ...e,
                            queued: !0,
                            sourceId: e.sourceId ?? i?.id,
                            sourceSha256: null == e.sourceId ? t.source?.sha256 : e.sourceSha256,
                          }
                        : e,
                    ),
                  }
                }
                let l = n.uploads.filter((e) => null != e.fileId && r.has(e.fileId)),
                  o = l[0]?.ownerId
                if (
                  l.length !== r.size ||
                  null == o ||
                  l.some((e) => e.ownerId !== o || n.sends.some((t) => t.uploadIds.includes(e.uploadId)))
                )
                  throw P(!1)
                let d = {
                    request: structuredClone(e),
                    createdAt: t.createdAt,
                    comments: t.comments.map((e) => ({ ...e })),
                    uploadIds: l.map((e) => e.uploadId),
                    submitted: !1,
                    queued: !0,
                    ownerId: y,
                    sourceId: i?.id,
                    sourceSha256: t.source?.sha256,
                  },
                  u = n.sends.filter((e) => null != i && e.ownerId === y && !e.queued && !e.submitted),
                  c = [...n.sends.filter((e) => !u.includes(e)), d]
                return (
                  (s = u.flatMap((e) => e.uploadIds)),
                  { ...n, sends: c, uploads: n.uploads.filter((e) => !s.includes(e.uploadId)) }
                )
              }, i)
            } catch (e) {
              if (e instanceof I)
                throw new l.oy(
                  f.formatMessage({
                    id: "orbit.browserAnnotations.pendingSendLimit",
                    defaultMessage: "Finish retrying pending annotation messages before sending another",
                  }),
                  429,
                )
              throw P(!1)
            }
            O(s)
          },
          async waitForRequest(e) {
            if ((T(), 0 !== (0, d.Yi)(e.messageMetadata).length))
              try {
                let t = (await g.read()).sends.find((t) => t.request.requestId === e.requestId)
                if (null == t || e.roomId !== a || !_(t.request, e)) throw P(!0)
                ;(await Promise.all(t.uploadIds.map(E)), T())
              } catch {
                throw P(!0)
              }
          },
          async markSubmitted(e) {
            if ((T(), 0 !== (0, d.Yi)(e.messageMetadata).length))
              try {
                await g.update((t) => {
                  if (!t.sends.some((t) => _(t.request, e))) throw P(!0)
                  return { ...t, sends: t.sends.map((t) => (_(t.request, e) ? { ...t, submitted: !0 } : t)) }
                })
              } catch {
                throw P(!0)
              }
          },
          async rejectRequest(e) {
            if (0 !== (0, d.Yi)(e.messageMetadata).length) {
              if (e.roomId !== a) throw P(!0)
              try {
                await g.update((t) => ({
                  ...t,
                  sends: t.sends.map((t) => (_(t.request, e) ? { ...t, submitted: !1, queued: !1 } : t)),
                }))
              } catch {
                throw P(!0)
              }
            }
          },
          async completeRequest(e) {
            if ((T(), 0 === (0, d.Yi)(e.messageMetadata).length)) return
            if (e.roomId !== a) throw P(!0)
            let t = []
            ;(await g.update((n) => {
              let a = n.sends.find((t) => _(t.request, e)),
                r = n.sends.filter((e) => e !== a)
              return (
                (t = a?.uploadIds ?? []),
                { ...n, sends: r, uploads: n.uploads.filter((e) => !t.includes(e.uploadId)) }
              )
            }),
              O(t))
          },
          async restore(e = !1) {
            T()
            let t = await g.read()
            if ((T(), !e)) return t.sends
            let n = await Promise.all(
              t.sends.map(async (e) => ({
                ...e,
                sourceBytes: null == e.sourceId ? void 0 : await g.source(e.sourceId).catch(() => void 0),
                attachments: (
                  await Promise.all(
                    t.uploads
                      .filter(
                        (t) => e.uploadIds.includes(t.uploadId) && e.request.attachmentIds?.includes(t.fileId ?? ""),
                      )
                      .map(async (e) => {
                        let t = (0, s.tm)({
                          type: "file",
                          file_id: e.fileId,
                          name: e.name,
                          mime_type: e.mime,
                          status: e.ready ? "ready" : "uploading",
                        })
                        if (null == t) return null
                        let n = C.get(e.uploadId)
                        if (null == n)
                          try {
                            let t = await g.file(e)
                            ;(T(), (n = URL.createObjectURL(t)), C.set(e.uploadId, n))
                          } catch {}
                        return (T(), { ...t, imageDataUrl: n ?? "", isLoading: !e.ready })
                      }),
                  )
                ).filter((e) => null != e),
              })),
            )
            return (T(), n)
          },
        }
      )
    }
    function _(e, t) {
      return r()(
        [
          e.roomId,
          e.requestId,
          e.text,
          e.attachmentIds,
          e.replyToMessageId,
          e.replyToPart,
          e.pageContext,
          e.messageMetadata,
        ],
        [
          t.roomId,
          t.requestId,
          t.text,
          t.attachmentIds,
          t.replyToMessageId,
          t.replyToPart,
          t.pageContext,
          t.messageMetadata,
        ],
      )
    }
  },
  k3jg(e, t, n) {
    var a = n("B8LQ"),
      r = n("l00C"),
      i = n("TrP8"),
      l = n("YWcr")
    ;(n("G5p6"),
      n.d(
        t,
        {},
        {
          O: function (e, t, n = []) {
            let s = (function (e) {
                if (!e.includes("thread://")) return []
                let t = [],
                  n = [...(0, a.Y)(e).children]
                for (let a of n)
                  if ("link" === a.type) {
                    let n = (0, l.tP)(a.url),
                      r = a.position?.end.offset
                    n?.hostId === "local" &&
                      null != r &&
                      e.slice(r - a.url.length - 2, r) === `(${a.url})` &&
                      t.push({ start: r - a.url.length - 1, end: r - 1, reference: n })
                  } else "children" in a && n.push(...a.children)
                return t.sort((e, t) => e.start - t.start)
              })(t),
              o = new Set(
                [...s.map(({ reference: e }) => e), ...n]
                  .filter((e) => "local" === e.hostId && null == e.environmentId)
                  .map((e) => e.threadId),
              )
            if (0 === o.size) return
            let d = (0, i.sb)(),
              u = e.get(r.M4, "local"),
              c = "request-only" === u.status ? u.requestClient : u.client
            if (null != d && null != c)
              return (async () => {
                let e = await d.getState().catch(() => null),
                  a = e?.environmentId
                if (null == a) return { prompt: t, threadReferences: n }
                let r = new Set(
                    await Promise.all(
                      [...o].map(async (e) => {
                        let t = await c.rpc.readThread(e, { includeTurns: !1 }).catch(() => null)
                        return t?.thread.id === e ? e : null
                      }),
                    ),
                  ),
                  i = t
                for (let { start: e, end: t, reference: n } of s.toReversed())
                  if (null == n.environmentId && r.has(n.threadId)) {
                    let r = (0, l.yO)(n.threadId, n.hostId, a)
                    i = i.slice(0, e) + r + i.slice(t)
                  }
                return {
                  prompt: i,
                  threadReferences: n.map((e) =>
                    "local" === e.hostId && null == e.environmentId && r.has(e.threadId)
                      ? { ...e, environmentId: a }
                      : e,
                  ),
                }
              })()
          },
        },
      ))
  },
  Ctm2(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      i = n("Uokk"),
      l = n("VsZQ"),
      s = n("H5Qk"),
      o = n("rmk3"),
      d = n("bVeK"),
      u = n("sMz9")
    function c(e) {
      let t,
        n = (0, r.c)(2),
        { subject: l } = e
      return (
        n[0] !== l
          ? ((t = l?.trim()
              ? (0, a.jsx)(a.Fragment, { children: l })
              : (0, a.jsx)(i.A, { id: "restricted.aeonMessaging.email.noSubject", defaultMessage: "No subject" })),
            (n[0] = l),
            (n[1] = t))
          : (t = n[1]),
        t
      )
    }
    function p(e) {
      let t,
        n = (0, r.c)(4),
        { preview: l, copied: s } = e
      if (s) {
        let e
        return (
          n[0] !== l
            ? ((e = l?.trim()
                ? (0, a.jsx)(i.A, {
                    id: "restricted.aeonMessaging.email.copiedPreview",
                    defaultMessage: "CC \u2022 {preview}",
                    values: { preview: l },
                  })
                : (0, a.jsx)(i.A, {
                    id: "restricted.aeonMessaging.email.copiedNoPreview",
                    defaultMessage: "CC \u2022 No preview available",
                  })),
              (n[0] = l),
              (n[1] = e))
            : (e = n[1]),
          e
        )
      }
      return (
        n[2] !== l
          ? ((t = l?.trim()
              ? (0, a.jsx)(a.Fragment, { children: l })
              : (0, a.jsx)(i.A, {
                  id: "restricted.aeonMessaging.email.noPreview",
                  defaultMessage: "No preview available",
                })),
            (n[2] = l),
            (n[3] = t))
          : (t = n[3]),
        t
      )
    }
    n.d(
      t,
      {},
      {
        D: c,
        n: function (e) {
          let t,
            n,
            i,
            m,
            h,
            f,
            g,
            v,
            y,
            b,
            I,
            x = (0, r.c)(24),
            { email: w, incoming: _, fullText: A, onOpen: j } = e,
            S = (0, l.A)()
          x[0] !== S
            ? ((t = S.formatMessage({
                id: "restricted.aeonMessaging.email.open",
                defaultMessage: "Open email details",
              })),
              (x[0] = S),
              (x[1] = t))
            : (t = x[1])
          let k = t
          ;(x[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, s.zR)({ id: "restricted.aeonMessaging.email.copy", defaultMessage: "Copy" })),
              (i = (0, s.zR)({
                id: "restricted.aeonMessaging.email.copyFull",
                defaultMessage: "Copy full message text",
              })),
              (x[2] = n),
              (x[3] = i))
            : ((n = x[2]), (i = x[3])),
            x[4] !== A
              ? ((m = [
                  {
                    id: "copy-email",
                    icon: d.R3B,
                    message: n,
                    tooltipMessage: i,
                    onSelect: () => {
                      ;(0, u.lW)(A)
                    },
                  },
                ]),
                (x[4] = A),
                (x[5] = m))
              : (m = x[5]),
            x[6] !== j ? ((h = (e) => j(e.currentTarget)), (x[6] = j), (x[7] = h)) : (h = x[7]),
            x[8] === Symbol.for("react.memo_cache_sentinel") ? ((f = (0, a.jsx)(d.VDi, {})), (x[8] = f)) : (f = x[8]),
            x[9] !== w.subject
              ? ((g = (0, a.jsx)("span", {
                  className: "truncate text-base font-medium",
                  children: (0, a.jsx)(c, { subject: w.subject }),
                })),
                (x[9] = w.subject),
                (x[10] = g))
              : (g = x[10]))
          let M = _ && "cc" === w.recipient_role
          return (
            x[11] !== w.body_preview || x[12] !== M
              ? ((v = (0, a.jsx)("span", {
                  className: "truncate text-sm text-secondary",
                  children: (0, a.jsx)(p, { preview: w.body_preview, copied: M }),
                })),
                (x[11] = w.body_preview),
                (x[12] = M),
                (x[13] = v))
              : (v = x[13]),
            x[14] !== g || x[15] !== v
              ? ((y = (0, a.jsxs)("span", { className: "flex min-w-0 flex-1 flex-col", children: [g, v] })),
                (x[14] = g),
                (x[15] = v),
                (x[16] = y))
              : (y = x[16]),
            x[17] !== k || x[18] !== y || x[19] !== h
              ? ((b = (0, a.jsxs)("button", {
                  type: "button",
                  className:
                    "flex w-full min-w-0 cursor-interaction items-center gap-2.5 rounded-xl border border-default bg-surface px-3 py-2 text-start text-default select-none hover:bg-secondary-ghost-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                  title: k,
                  onClick: h,
                  children: [f, y],
                })),
                (x[17] = k),
                (x[18] = y),
                (x[19] = h),
                (x[20] = b))
              : (b = x[20]),
            x[21] !== b || x[22] !== m
              ? ((I = (0, a.jsx)(o.t, { items: m, children: b })), (x[21] = b), (x[22] = m), (x[23] = I))
              : (I = x[23]),
            I
          )
        },
      },
    )
  },
  G07Z(e, t, n) {
    var a = n("SGsN"),
      r = n("POXM"),
      i = n("svjy")
    n.d(
      t,
      {},
      {
        n: async function (e, t, n) {
          let l = await (0, r.gZ)(e, t, n)
          return (
            null != l &&
              e
                .get(a.Id)
                .info(
                  e
                    .get(i.g)
                    .formatMessage(
                      {
                        id: "orbit.feedback.unavailable",
                        defaultMessage:
                          "{reason, select, policy {Your organization has turned off feedback} configuration {Feedback is turned off in your configuration} other {Couldn't verify feedback permissions. Please try again}}",
                        description: "Notice explaining why the Dots feedback form is unavailable",
                      },
                      { reason: l },
                    ),
                ),
            null == l
          )
        },
      },
    )
  },
  vRMv(e, t, n) {
    var a = n("bWX0")
    let r = new Set(["7z", "bz2", "gz", "rar", "tar", "tbz2", "tgz", "txz", "xz", "zip", "zst"]),
      i = new Set([
        "application/gzip",
        "application/vnd.rar",
        "application/x-7z-compressed",
        "application/x-bzip2",
        "application/x-rar-compressed",
        "application/x-tar",
        "application/x-xz",
        "application/zip",
        "application/zstd",
      ])
    n.d(
      t,
      {},
      {
        v: function (e, t) {
          let n = (0, a.Zo)(e)
          return null != n ? r.has(n) : i.has(t?.split(";", 1)[0]?.trim().toLowerCase() ?? "")
        },
      },
    )
  },
  bSKm(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      i = n("GDku"),
      l = n("XChj"),
      s = n("OZum"),
      o = n("AApV"),
      d = n("VsZQ"),
      u = n("Uokk"),
      c = n("ygO2"),
      p = n("HOLv"),
      m = n("MyoZ"),
      h = n("RNul"),
      f = n("NwXu"),
      g = n("CIP2"),
      v = n("nLCn")
    let y = {
      audio: "text-file-audio",
      code: "text-orange",
      document: "text-file-document",
      html: "text-orange",
      image: "text-purple",
      pdf: "text-file-pdf",
      presentation: "text-orange",
      spreadsheet: "text-file-spreadsheet",
    }
    n.d(
      t,
      {},
      {
        k: function (e) {
          let t,
            n,
            b,
            I,
            x,
            w,
            _,
            A,
            j,
            S = (0, r.c)(68),
            { attachment: k, compact: M, label: C, pending: T, onPreview: P, onDownload: U } = e,
            E = void 0 !== M && M,
            O = (0, d.A)(),
            R = (0, o.useId)(),
            N = k.isUnavailable
          S[0] !== O || S[1] !== C
            ? ((t = (e) =>
                O.formatMessage(
                  {
                    id: "orbit.fileAttachment.action",
                    defaultMessage: "{action, select, download {Download {filename}} other {Open {filename}}}",
                  },
                  { action: e, filename: C },
                )),
              (S[0] = O),
              (S[1] = C),
              (S[2] = t))
            : (t = S[2])
          let D = t,
            L = k.name || C
          if (S[3] !== k.mime || S[4] !== L || S[5] !== C || S[6] !== N) {
            let e
            b = (0, i.Ze)({ fileName: L, mimeType: k.mime })
            let t = !N && "file" !== b.iconKey && L.toUpperCase().endsWith(`.${b.label}`)
            ;(S[10] !== k.mime || S[11] !== L || S[12] !== C || S[13] !== t
              ? ((e =
                  (t &&
                    C === L &&
                    (0, g.Q)(L, k.mime)
                      .split(/\b-(?=\d)/u)
                      .map((e) => (0, s.g)(e))
                      .join("-")) ||
                  C),
                (S[10] = k.mime),
                (S[11] = L),
                (S[12] = C),
                (S[13] = t),
                (S[14] = e))
              : (e = S[14]),
              (n = e),
              (I = t ? b.label : (0, a.jsx)(u.A, { ...(0, i.yI)(b.category, b.iconKey) })),
              (S[3] = k.mime),
              (S[4] = L),
              (S[5] = C),
              (S[6] = N),
              (S[7] = n),
              (S[8] = b),
              (S[9] = I))
          } else ((n = S[7]), (b = S[8]), (I = S[9]))
          let q = I
          if (!N && P) {
            let e, t, n, r
            ;(S[15] !== D ? ((e = D("open")), (S[15] = D), (S[16] = e)) : (e = S[16]),
              S[17] !== D || S[18] !== E
                ? ((t = E ? D("open") : void 0), (S[17] = D), (S[18] = E), (S[19] = t))
                : (t = S[19]),
              S[20] !== C || S[21] !== P ? ((n = () => P(C)), (S[20] = C), (S[21] = P), (S[22] = n)) : (n = S[22]),
              S[23] !== T || S[24] !== e || S[25] !== t || S[26] !== n
                ? ((r = (0, a.jsx)(m.dQ, { "aria-label": e, title: t, "aria-busy": T, disabled: T, onClick: n })),
                  (S[23] = T),
                  (S[24] = e),
                  (S[25] = t),
                  (S[26] = n),
                  (S[27] = r))
                : (r = S[27]),
              (x = r))
          } else if (!N && U) {
            let e, t
            ;(S[28] !== D ? ((e = D("download")), (S[28] = D), (S[29] = e)) : (e = S[29]),
              S[30] !== R || S[31] !== e
                ? ((t = (0, a.jsx)("label", {
                    htmlFor: R,
                    "aria-label": e,
                    className: "absolute inset-0 cursor-interaction rounded-[inherit] hover:bg-text/5",
                  })),
                  (S[30] = R),
                  (S[31] = e),
                  (S[32] = t))
                : (t = S[32]),
              (x = t))
          } else if (!N && k.publicUrl) {
            let e, t
            ;(S[33] !== D ? ((e = D("open")), (S[33] = D), (S[34] = e)) : (e = S[34]),
              S[35] !== k.publicUrl || S[36] !== e
                ? ((t = (0, a.jsx)(m.dQ, { "aria-label": e, href: k.publicUrl, initiator: "external_link" })),
                  (S[35] = k.publicUrl),
                  (S[36] = e),
                  (S[37] = t))
                : (t = S[37]),
              (x = t))
          }
          S[38] !== k.mime || S[39] !== L || S[40] !== b || S[41] !== T || S[42] !== N
            ? ((w =
                T && !N
                  ? (0, a.jsx)(h.y, { as: "span", "aria-hidden": !0, className: "size-5" })
                  : (0, a.jsx)(f.B, {
                      "aria-hidden": !0,
                      className: y[b.category],
                      fileName: L,
                      mimeType: k.mime,
                      size: 20,
                      variant: "monochrome",
                    })),
              (S[38] = k.mime),
              (S[39] = L),
              (S[40] = b),
              (S[41] = T),
              (S[42] = N),
              (S[43] = w))
            : (w = S[43])
          let G = w
          if (E && !N && P && !U) {
            let e, t, n
            return (
              S[44] !== G
                ? ((e = (0, a.jsx)("span", { className: "pointer-events-none relative shrink-0", children: G })),
                  (S[44] = G),
                  (S[45] = e))
                : (e = S[45]),
              S[46] !== C
                ? ((t = (0, a.jsx)("span", {
                    className: "pointer-events-none relative truncate",
                    title: C,
                    children: C,
                  })),
                  (S[46] = C),
                  (S[47] = t))
                : (t = S[47]),
              S[48] !== x || S[49] !== e || S[50] !== t
                ? ((n = (0, a.jsxs)("div", {
                    className:
                      "group/resource-card relative inline-flex min-h-8 max-w-full min-w-0 items-center gap-1.5 overflow-hidden rounded-xl border border-default bg-surface ps-2.5 pe-3 text-sm leading-5 text-default select-none",
                    children: [x, e, t],
                  })),
                  (S[48] = x),
                  (S[49] = e),
                  (S[50] = t),
                  (S[51] = n))
                : (n = S[51]),
              n
            )
          }
          let F = N || void 0
          return (
            S[52] !== D || S[53] !== R || S[54] !== U || S[55] !== T || S[56] !== N
              ? ((_ =
                  !N && U
                    ? (0, a.jsx)(c.$, {
                        id: R,
                        className: "relative",
                        "aria-label": D("download"),
                        "aria-busy": T,
                        color: "ghost",
                        size: "iconCircle",
                        disabled: T,
                        onClick: U,
                        children: (0, a.jsx)(p.I, { asset: l.R }),
                      })
                    : null),
                (S[52] = D),
                (S[53] = R),
                (S[54] = U),
                (S[55] = T),
                (S[56] = N),
                (S[57] = _))
              : (_ = S[57]),
            S[58] !== q || S[59] !== N
              ? ((A = N
                  ? (0, a.jsx)(u.A, { id: "orbit.fileAttachment.unavailable", defaultMessage: "Unavailable" })
                  : q),
                (S[58] = q),
                (S[59] = N),
                (S[60] = A))
              : (A = S[60]),
            S[61] !== n || S[62] !== G || S[63] !== x || S[64] !== F || S[65] !== _ || S[66] !== A
              ? ((j = (0, a.jsx)(v.K5, {
                  truncate: !0,
                  "data-dot-file-card": !0,
                  className: "select-none",
                  "aria-disabled": F,
                  primaryAction: x,
                  trailing: _,
                  title: n,
                  subtitle: A,
                  icon: G,
                })),
                (S[61] = n),
                (S[62] = G),
                (S[63] = x),
                (S[64] = F),
                (S[65] = _),
                (S[66] = A),
                (S[67] = j))
              : (j = S[67]),
            j
          )
        },
      },
    )
  },
  KH0O(e, t, n) {
    var a = n("f6KK"),
      r = n("HWdm"),
      i = n("HOOG"),
      l = n("MnjQ")
    let s = (0, r.Zd)("orbit-message-drafts-v1", { maxDrafts: 100 }),
      o = (0, r.Zd)("orbit-message-draft-documents-v1", { maxDrafts: 100 })
    n.d(
      t,
      {},
      {
        H_: function (e, t) {
          let n = e.get(s.drafts$)[t] ?? "",
            a = e.get(o.drafts$)[t],
            r = "" !== n && a?.text === n ? a : void 0,
            l = { text: n, reply: null, usedDictation: r?.usedDictation }
          if (r?.document != null)
            try {
              let e = (0, i.N9)().pmu.schema().nodeFromJSON(r.document)
              return (e.check(), { ...l, document: { document: e, plainTextMode: r.plainTextMode } })
            } catch {}
          return l
        },
        KE: function ({
          activityTopicId: e,
          accountId: t,
          userId: n,
          accountUserId: a,
          roomId: r,
          orbitId: i,
          hostId: l,
          conversationId: s,
          isOrbit: o,
        }) {
          return JSON.stringify([t, n, a, r, i, l, s, o, ...(e ? [e] : [])])
        },
        Qw: function (e, t, n) {
          let { text: a, document: r, usedDictation: i } = n ?? {},
            l = "" === a ? void 0 : a
          ;(s.setDraft(e, [t], l),
            o.setDraft(
              e,
              [t],
              null != l && (null != r || i)
                ? { text: l, document: r?.document.toJSON(), plainTextMode: r?.plainTextMode ?? !1, usedDictation: i }
                : void 0,
            ))
        },
        eV: function (e, t) {
          if (null == e.document) return { ...e, text: t(e.text) }
          let n = e.document.document,
            r = (0, l.jw)(n).content,
            s = t(r).slice(r.length)
          if ("" === s) return e
          let o = n.lastChild?.isAtom ? n.content.size : a.U3.atEnd(n).to,
            d = a.$t.create({ doc: n }).tr.insertText(s, o, o).doc
          return {
            ...e,
            text: (0, i.ts)(d, e.document.plainTextMode ? void 0 : (0, i.N9)().serialize),
            document: { ...e.document, document: d },
          }
        },
      },
    )
  },
  gFV7(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      i = n("fo2r"),
      l = n("Uokk"),
      s = n("Epxj")
    n.d(
      t,
      {},
      {
        a: function (e) {
          let t,
            n,
            o,
            d,
            u = (0, r.c)(11),
            { accountId: c, connectorId: p, failed: m, ref: h } = e
          u[0] !== c
            ? ((t = { accountId: c, hostId: s.h4, roots: void 0, cacheOnly: !0 }), (u[0] = c), (u[1] = t))
            : (t = u[1])
          let { data: f } = (0, i._U)(s.qF, t)
          if (u[2] !== p || u[3] !== f) {
            let e = f?.find((e) => {
              let { appIds: t } = e
              return null != p && t?.includes(p)
            })
            ;((n = e?.displayName?.trim()), (u[2] = p), (u[3] = f), (u[4] = n))
          } else n = u[4]
          let g = n
          return (
            u[5] !== m || u[6] !== g
              ? ((o = g
                  ? (0, a.jsx)(l.A, {
                      id: "orbit.messaging.widget.namedPluginStatus",
                      defaultMessage:
                        "{failed, select, true {Couldn\u2019t load {pluginName}} other {Loading {pluginName}\u2026}}",
                      values: { failed: String(m), pluginName: g },
                    })
                  : (0, a.jsx)(l.A, {
                      id: "orbit.messaging.widget.pluginStatus",
                      defaultMessage: "{failed, select, true {Couldn\u2019t load plugin} other {Loading plugin\u2026}}",
                      values: { failed: String(m) },
                    })),
                (u[5] = m),
                (u[6] = g),
                (u[7] = o))
              : (o = u[7]),
            u[8] !== h || u[9] !== o
              ? ((d = (0, a.jsx)("div", {
                  ref: h,
                  role: "status",
                  className: "text-size-chat-sm text-codex-description",
                  children: o,
                })),
                (u[8] = h),
                (u[9] = o),
                (u[10] = d))
              : (d = u[10]),
            d
          )
        },
      },
    )
  },
  sN9Y(e, t, n) {
    var a = n("RqCy"),
      r = n("fo2r"),
      i = n("SPnB"),
      l = n("OWtl"),
      s = n("KH0O")
    let o = (0, r.T1)(l.u, (e) => new Map()),
      d = (0, a.Ee)(l.u, (e, { get: t }) =>
        e.derived$(null, () => {
          let e = t(i.chatGptAuthenticatedAccountId$),
            n = t(i.chatGptAuthenticatedUserId$),
            a = t(i.kf),
            r = "loaded" === a.status && "personal" === a.structure ? n : t(i.Kw)
          return "loaded" === a.status && e && n && r
            ? { accountId: e, userId: n, accountUserId: r }
            : !t(i.cj) || t(i.PO).accountLoading
              ? "pending"
              : null
        }),
      )
    n.d(
      t,
      {},
      {
        Bi: d,
        E8: o,
        fs: function (e, t, n, a = "empty-only") {
          let r = e.get(d)
          if (null == r || "pending" === r) throw Error("Sign in before preparing this chat")
          let i = (0, s.KE)({ ...t, ...r, isOrbit: !0 }),
            l = e.get(o, void 0).get(i),
            u = l?.state.getSnapshot().drafts.get(t.roomId) ?? (0, s.H_)(e, i)
          if ("empty-only" === a && (u.text.trim() || null != u.reply)) return
          let c =
            "append" === a
              ? (0, s.eV)(u, (e) =>
                  e
                    ? `${e}
${n}`
                    : n,
                )
              : { text: n, reply: null, document: void 0 }
          ;(l?.text(t.roomId, c.text, c.document), (0, s.Qw)(e, i, c))
        },
      },
    )
  },
  YyG6(e, t, n) {
    var a = n("fo2r"),
      r = n("meUz"),
      i = n("w7Qu"),
      l = n("SPnB"),
      s = n("Kwur"),
      o = n("L6Ag"),
      d = n("cNwL"),
      u = n("WLtw"),
      c = n("SGsN"),
      p = n("j6Ud"),
      m = n("svjy"),
      h = n("LhrG"),
      f = n("QxN6"),
      g = n("pMIa"),
      v = n("OWtl"),
      y = n("tSEg"),
      b = n("OMIV"),
      I = n("zHp1"),
      x = n("liTb"),
      w = n("vRMv"),
      _ = n("XDdZ"),
      A = n("vPdz")
    let j = (0, a.vP)(v.u, () => new Set())
    n.d(
      t,
      {},
      {
        openOrbitFile: async function (e, t, a, v = new AbortController().signal) {
          if (a.isUnavailable) return
          let S = e.get(l.chatGptAuthenticatedAccountId$),
            k = e.get(l.chatGptAuthenticatedUserId$)
          if (null == S || null == k) return
          let M = JSON.stringify([S, k, a.roomId, a.fileId])
          if (e.get(j).has(M)) return
          e.set(j, new Set([...e.get(j), M]))
          let C = e.get(m.g),
            T = (t) => {
              if ((t?.throwIfAborted(), !(0, l.MI)(e, { accountId: S, userId: k })))
                throw new DOMException("Account changed", "AbortError")
            },
            P = async (e) => {
              T(e)
              let t = await s.Request.safeGet("/messaging/rooms/{room_id}/files/{file_id}", {
                additionalHeaders: { [r.zBc]: S },
                expectedErrorStatuses: [401, 403, 404],
                retry: !1,
                signal: e,
                parameters: { path: { room_id: a.roomId, file_id: a.fileId } },
              })
              return (T(e), t)
            },
            U = async (e, t) => {
              if ((T(t), null == e.download_url)) throw Error("File download is unavailable")
              let n = await (0, I.jE)((0, _.o)(e.download_url, S), t)
              return (T(t), n)
            },
            E = async (t) => {
              let n = await P(t)
              await (0, A.I)(e, await U(n, t), n.name || a.name, () => T(t))
            }
          try {
            let s = await P(v),
              m = s.name || a.name
            if ((0, w.v)(m, s.mime_type)) return void (await (0, A.I)(e, await U(s, v), m, () => T(v)))
            let I = (0, g.KV)(m),
              _ = "audio" === I || ("video" === I && null != s.download_url),
              j =
                null != s.download_url &&
                (0, i.X4)((0, i.Yg)(m)) &&
                (0, x.hi)(e.value) &&
                null != (0, y.n1)(e.value) &&
                !e.get(y.Rj) &&
                e.get(b.JW, "451195040")
                  ? await Promise.all([n.e(390843), n.e(668163), n.e(82973)]).then(() => n("HGuJ"))
                  : null
            if (
              null != s.library_file_id &&
              (0, r.PKK)(s.library_file_id) &&
              !_ &&
              !j?.canOpenChatGptFilePreview({ browserPreview: !0 }) &&
              f.libraryFileTab.isAvailable(e)
            ) {
              let t = await (0, h.F)(s.library_file_id, S, v).then(
                () => !0,
                () => !1,
              )
              if ((T(v), t)) return void (0, f.openLibraryFileTab)(e, s.library_file_id, m)
              e.get(c.Id).warning(
                C.formatMessage({
                  id: "restricted.aeon.messaging.libraryFileUnavailable",
                  defaultMessage:
                    "Couldn\u2019t access this file in Library, so we\u2019ll use the message attachment instead",
                  description:
                    "Shown when a dot message attachment cannot be opened through Library but may still be opened from its message",
                }),
              )
            }
            let M = (0, d.oi)(m, s.mime_type),
              O = `orbit-document:${a.roomId}:${a.fileId}`
            if (("markdown" === M || "plain-text" === M) && (null == a.sizeBytes || a.sizeBytes <= p.R))
              return void (0, o.openChatGptTextDocumentPreview)(e, m, {
                allowTaskPreview: !0,
                hostId: t,
                loadText: async (e) => {
                  let t = await U(await P(e), e)
                  if (t.size > p.R) throw Error("Attachment is too large to preview")
                  let n = await t.text()
                  return (T(e), n)
                },
                onDownload: () => E(void 0),
                previewKind: M,
                tabId: O,
                title: m,
              })
            let { canOpenChatGptFilePreview: R, openChatGptFile: N } =
              j ?? (await Promise.all([n.e(390843), n.e(668163), n.e(82973)]).then(() => n("HGuJ")))
            if (null == s.download_url || !R({ browserPreview: !0 })) return void (await E(v))
            ;(T(v),
              await N(e, {
                allowTaskPreview: !0,
                annotationSourceFileId: a.fileId,
                browserPreview: !0,
                conversationId: null,
                downloadFallback: !1,
                fileName: m,
                mimeType: s.mime_type,
                onDownload: () => E(void 0),
                signal: v,
                tabKey: O,
                isAccessBlocked: (e) => !(0, l.MI)(e, { accountId: S, userId: k }),
                target: { type: "download-url", ...(0, u.LX)({ download_url: s.download_url }) },
              }))
          } catch (t) {
            if (t instanceof Error && "AbortError" === t.name) return
            e.get(c.Id).danger(
              C.formatMessage({
                id: "restricted.aeon.messaging.fileOpenFailed",
                defaultMessage: "Couldn\u2019t open this file. Try again",
                description: "Error when a dot message file cannot be opened",
              }),
              { errorAnalytics: { toastId: "restricted.aeon.messaging.fileOpenFailed" } },
            )
          } finally {
            e.set(j, (e) => {
              let t = new Set(e)
              return (t.delete(M), t)
            })
          }
        },
      },
    )
  },
  ujF3(e, t, n) {
    var a = n("meUz"),
      r = n("ASxG"),
      i = n("SPnB"),
      l = n("iDIa"),
      s = n("Kwur"),
      o = n("r0y7"),
      d = n("OMIV"),
      u = n("TYK1"),
      c = n("wnqq"),
      p = n("MZvE"),
      m = n("mRSS"),
      h = n("gE5T"),
      f = n("nTtw"),
      g = n("i6BJ")
    let v = r.Ikc({ exp: r.aig().int().positive(), prepared_context_expires_at: r.aig().int().positive().optional() })
    n.d(
      t,
      {},
      {
        OrbitPrewarmRuntime: class {
          selection
          rooms = new Set()
          preparing = new Set()
          retryAfter = new Map()
          abort = new AbortController()
          stopLiveState
          liveStateTimeout
          constructor(e) {
            this.selection = e
          }
          dispose() {
            ;(this.abort.abort(), this.releaseLiveState())
          }
          releaseLiveState() {
            ;(this.stopLiveState?.(), (this.stopLiveState = void 0), clearTimeout(this.liveStateTimeout))
          }
          thread(e, t) {
            if (this.abort.signal.aborted || (0, a.L$F)(t) || !e.get(m.Th) || !e.get(d.JW, "775990392")) return
            let n = e.get(i.chatGptAuthenticatedAccountId$),
              r = e.get(i.chatGptAuthenticatedUserId$)
            if (null == n || null == r) return
            let l = e.get(u.cloudAeonByThreadId$, t).data
            void 0 !== l
              ? this.room(e, l)
              : e.query
                  .getOrFetch(u.cloudAeonByThreadId$, t)
                  .then((t) => {
                    ;(0, i.MI)(e, { accountId: n, userId: r }) && this.room(e, t)
                  })
                  .catch(() => void 0)
          }
          room(e, t) {
            let n = (0, p.s)(e.get, t),
              a = e.get(i.chatGptAuthenticatedAccountId$),
              r = e.get(i.chatGptAuthenticatedUserId$)
            if (
              this.abort.signal.aborted ||
              null == n ||
              null == a ||
              null == r ||
              !e.get(m.Th) ||
              !e.get(d.JW, "775990392")
            )
              return
            let l = (0, g.RH)(a, r, n)
            if (this.rooms.has(l)) return
            this.rooms.add(l)
            let s = e.get(i.kf),
              u = "loaded" === s.status && "personal" === s.structure ? r : e.get(o.bm)?.accountUserId,
              f = (0, c.Q)(e)
            ;(f &&
              u &&
              (async () => {
                await f.waitForSubscription(this.abort.signal)
                let { client: t } = (0, h.createNativeMessagingApi)({
                  scope: e,
                  accountId: a,
                  userId: r,
                  accountUserId: u,
                  cache: f,
                  signal: this.abort.signal,
                })
                await Promise.all([t.getRoom(n), t.messages(n, { limit: 20 })])
              })().catch(() => void 0),
              this.bridgeLiveState(e, n),
              this.prepare(e, n, a, r, l).catch(() => void 0))
          }
          createdRoom(e, t) {
            let n = e.get(i.chatGptAuthenticatedAccountId$),
              a = e.get(i.chatGptAuthenticatedUserId$)
            null != n &&
              null != a &&
              e.get(m.Th) &&
              e.get(d.JW, "775990392") &&
              (this.rooms.add((0, g.RH)(n, a, t)), this.bridgeLiveState(e, t))
          }
          bridgeLiveState(e, t) {
            ;(this.releaseLiveState(),
              (this.stopLiveState = e.watch(({ get: e }) => e(f.$, t))),
              (this.liveStateTimeout = setTimeout(() => this.releaseLiveState(), 3e4)))
          }
          refresh(e, t, { hasDraft: n }) {
            let a = e.get(i.chatGptAuthenticatedAccountId$),
              r = e.get(i.chatGptAuthenticatedUserId$)
            if (this.abort.signal.aborted || null == a || null == r || !e.get(m.Th) || !e.get(d.JW, "775990392")) return
            let s = (0, g.RH)(a, r, t)
            if (this.preparing.has(s) || e.get(g.Gg, void 0).isPending(s) || Date.now() < (this.retryAfter.get(s) ?? 0))
              return 3e4
            let o = e.get(g.D7).get(s)
            try {
              let e = o ? v.parse((0, l.K)(o)) : void 0
              if (!n && e?.prepared_context_expires_at === void 0) return
              if (e) {
                let t = 1e3 * Math.min(e.exp, e.prepared_context_expires_at ?? e.exp) - Date.now() - 6e4
                if (t > 0) return t
              }
            } catch {
              return
            }
            return (this.prepare(e, t, a, r, s).catch(() => void 0), 3e4)
          }
          async prepare(e, t, n, r, l) {
            let o = () => !this.abort.signal.aborted && (0, i.MI)(e, { accountId: n, userId: r })
            if (!o()) return
            this.preparing.add(l)
            let d = e.get(g.D7).get(l),
              u = e.get(g.Gg, void 0).begin(l, this.abort.signal)
            try {
              let r = await s.Request.postResponse("/messaging/rooms/{room_id}/aeon/prepare", {
                parameters: { path: { room_id: t } },
                additionalHeaders: {
                  [a.zBc]: n,
                  ...(this.selection ? { "X-OpenAI-Orbit-Selection": this.selection } : {}),
                  ...(d ? { [g.PR]: d } : {}),
                },
                assertRequestCurrent: () => {
                  if (!o() || !u.isCurrent()) throw new DOMException("The operation was aborted", "AbortError")
                },
                signal: this.abort.signal,
                retry: !1,
                returnErrorResponse: !0,
              })
              if ((await r.body?.cancel(), !r.ok && 409 !== r.status && 503 !== r.status)) return
              let i = r.headers.get(g.PR)
              if (!(0, g.Kj)(i) || !o() || !u.isCurrent()) return
              ;(0, g.Jf)(e, l, i)
            } finally {
              ;(u.release(), this.preparing.delete(l), this.retryAfter.set(l, Date.now() + 3e4))
            }
          }
        },
      },
    )
  },
  c4s1(e, t, n) {
    var a = n("fo2r"),
      r = n("tSEg")
    let i = (0, a.bD)(r.GD, (e) => null)
    n.d(
      t,
      {},
      {
        Z: i,
        g: function (e, t) {
          return e.closest("[data-activity-reply-topic]")?.dataset.activityReplyTopic === t
        },
      },
    )
  },
  b5fF(e, t, n) {
    n.d(t, { AeonMessagingRoomView: () => is })
    var a = n("alUj"),
      r = n("niyd"),
      i = n("RqCy"),
      l = n("on57"),
      s = n("nucZ"),
      o = n("fo2r"),
      d = n("meUz"),
      u = n("AApV"),
      c = n("Uokk"),
      p = n("To5n"),
      m = n("DDpB"),
      h = n("HsGx"),
      f = n("QcW8"),
      g = n("IDNd"),
      v = n("SPnB"),
      y = n("Kwur"),
      b = n("ygO2"),
      I = n("evwP"),
      x = n("FrrB"),
      w = n("RNul"),
      _ = n("aXWg"),
      A = n("Aof8"),
      j = n("nlNF"),
      S = n("jYwU"),
      k = n("fgWu"),
      M = n("aNYY"),
      C = n("Dp2V"),
      T = n("OWtl"),
      P = n("tSEg"),
      U = n("D0rr"),
      E = n("OMIV"),
      O = n("KkZX"),
      R = n("GaCK"),
      N = n("BdYu"),
      D = n("bIvi"),
      L = n("TYK1"),
      q = n("vUWk"),
      G = n("NPZJ"),
      F = n("avj8"),
      $ = n("jiwy"),
      B = n("liTb"),
      z = n("HmLy"),
      W = n("gGps"),
      K = n("HXbD"),
      Y = n("mCgi"),
      H = n("euGC"),
      V = n("rred"),
      J = n("J8d1")
    function Z(e) {
      let t,
        n,
        i,
        l,
        s,
        d = (0, r.c)(27),
        { conversationId: u, roomId: p } = e,
        m = (0, o._U)(V.l0, p)
      d[0] !== u || d[1] !== p
        ? ((t = { conversationId: u, roomId: p }), (d[0] = u), (d[1] = p), (d[2] = t))
        : (t = d[2])
      let h = (0, o._U)(V.MO, t)
      d[3] !== u || d[4] !== p
        ? ((n = { conversationId: u, roomId: p }), (d[3] = u), (d[4] = p), (d[5] = n))
        : (n = d[5])
      let f = (0, o._U)(V.DB, n),
        g = (0, o._U)(Y.dH, u)
      if (null == h && null == m && "stopped" !== g) return null
      let v = h?.runtimeStatus
      if ("stopped" !== g && f?.heading != null) {
        let e, t, n
        ;(d[6] !== f.state
          ? ((e = null != f.state ? (0, a.jsx)("span", { children: (0, a.jsx)(J.N, { state: f.state }) }) : null),
            (d[6] = f.state),
            (d[7] = e))
          : (e = d[7]),
          d[8] !== f.heading
            ? ((t = (0, a.jsx)("span", { children: f.heading })), (d[8] = f.heading), (d[9] = t))
            : (t = d[9]),
          d[10] !== e || d[11] !== t
            ? ((n = (0, a.jsxs)("span", {
                className: "flex flex-wrap items-center gap-2 leading-5 text-tertiary",
                children: [e, t],
              })),
              (d[10] = e),
              (d[11] = t),
              (d[12] = n))
            : (n = d[12]),
          (i = n))
      } else if ("stopped" !== g && v?.type === "active" && v.activeFlags.includes("waitingOnUserInput")) {
        let e
        ;(d[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)("span", {
              className: "leading-5 text-tertiary",
              children: (0, a.jsx)(c.A, {
                id: "localConversation.agentActivity.waitingForYourAnswer",
                defaultMessage: "Waiting for your answer",
              }),
            })),
            (d[13] = e))
          : (e = d[13]),
          (i = e))
      } else {
        let e, t
        d[14] !== f || d[15] !== m
          ? ((e =
              null == f || (null != m && null == f.state)
                ? void 0
                : (0, a.jsx)(J.W, { heading: f.heading, state: f.state })),
            (d[14] = f),
            (d[15] = m),
            (d[16] = e))
          : (e = d[16])
        let n = null != f,
          r = "stopped" === g
        ;(d[17] !== u || d[18] !== e || d[19] !== n || d[20] !== r
          ? ((t = (0, a.jsx)(H.ok, { conversationId: u, liveActivityLabel: e, isActive: n, isPaused: r }, u)),
            (d[17] = u),
            (d[18] = e),
            (d[19] = n),
            (d[20] = r),
            (d[21] = t))
          : (t = d[21]),
          (i = t))
      }
      return (
        d[22] !== u
          ? ((l = (0, a.jsx)(W.I, { className: "size-7", conversationId: u })), (d[22] = u), (d[23] = l))
          : (l = d[23]),
        d[24] !== i || d[25] !== l
          ? ((s = (0, a.jsx)("div", {
              className: "shrink-0 text-sm font-normal select-none",
              role: "status",
              children: (0, a.jsx)(K.d, { avatar: l, children: i }),
            })),
            (d[24] = i),
            (d[25] = l),
            (d[26] = s))
          : (s = d[26]),
        s
      )
    }
    var Q = n("OS61"),
      X = n("MZvE"),
      ee = n("mRSS"),
      et = n("scb0")
    let en = { $type: "protobuf_analytics_events.v1.DotAnswerInteraction" }
    var ea = n("ox67"),
      er = n.n(ea),
      ei = n("i5ac"),
      el = n.n(ei),
      es = n("VpTR"),
      eo = n("PGrW"),
      ed = n("VsZQ"),
      eu = n("ChYf"),
      ec = n("E8Sp"),
      ep = n("Biv6"),
      em = n("KaH3"),
      eh = n("RaBo"),
      ef = n("KdgD"),
      eg = n("jAnS"),
      ev = n("pwjC"),
      ey = n("Ot7V"),
      eb = n("Bbed"),
      eI = n("SGsN"),
      ex = n("eA5w"),
      ew = n("O8Pw"),
      e_ = n("tl2n"),
      eA = n("Xc94"),
      ej = n("QnVT"),
      eS = n("H5Qk"),
      ek = n("Lhpx"),
      eM = n("bVeK"),
      eC = n("tnQ4"),
      eT = n("nzx4"),
      eP = n("xprp"),
      eU = n("VAbi"),
      eE = n("sMz9"),
      eO = n("XChj"),
      eR = n("HOLv"),
      eN = n("ts3W"),
      eD = n("urzV")
    function eL(e) {
      let t,
        n,
        i,
        l = (0, r.c)(15),
        { image: s, onSelect: d } = e,
        u = (0, o.gh)(T.u),
        p = (0, ed.A)()
      return (
        l[0] !== s.alt || l[1] !== s.src || l[2] !== p || l[3] !== d || l[4] !== u
          ? ((t =
              (0, eN.p)() &&
              (0, a.jsx)(eC.Tt, {
                leftIcon: (0, a.jsx)(eM.R3B, {}),
                onClick: () => {
                  ;((0, eN.D)({
                    conversationId: null,
                    filename: s.alt || "image.png",
                    hostId: "local",
                    src: s.src,
                    onFailure: () => {
                      u.get(eI.Id).danger(
                        p.formatMessage({
                          id: "messageActions.copyImageFailure",
                          defaultMessage: "Could not copy image",
                        }),
                        { errorAnalytics: { toastId: "messageActions.copyImageFailure" } },
                      )
                    },
                  }),
                    d())
                },
                children: (0, a.jsx)(c.A, { id: "messageActions.copyImage", defaultMessage: "Copy image" }),
              })),
            (l[0] = s.alt),
            (l[1] = s.src),
            (l[2] = p),
            (l[3] = d),
            (l[4] = u),
            (l[5] = t))
          : (t = l[5]),
        l[6] !== s.canDownload || l[7] !== s.src || l[8] !== p || l[9] !== d || l[10] !== u
          ? ((n =
              s.canDownload &&
              (0, a.jsx)(eC.Tt, {
                leftIcon: (0, a.jsx)(eR.I, { className: "shrink-0", asset: eO.R, focusable: "false" }),
                onClick: () => {
                  ;((0, eD.er)({
                    downloadSrc: s.src,
                    suggestedFilename: (0, eD.lO)(p, (0, eD.TP)(s.src) ?? "png"),
                  }).then((e) => {
                    e ||
                      u
                        .get(eI.Id)
                        .danger(
                          p.formatMessage({
                            id: "messageActions.downloadImageFailure",
                            defaultMessage: "Could not download image",
                          }),
                          { errorAnalytics: { toastId: "messageActions.downloadImageFailure" } },
                        )
                  }),
                    d())
                },
                children: (0, a.jsx)(c.A, { id: "messageActions.downloadImage", defaultMessage: "Download image" }),
              })),
            (l[6] = s.canDownload),
            (l[7] = s.src),
            (l[8] = p),
            (l[9] = d),
            (l[10] = u),
            (l[11] = n))
          : (n = l[11]),
        l[12] !== t || l[13] !== n
          ? ((i = (0, a.jsxs)(a.Fragment, { children: [t, n] })), (l[12] = t), (l[13] = n), (l[14] = i))
          : (i = l[14]),
        i
      )
    }
    n("G5p6")
    var eq = n("rK5x")
    function eG(e) {
      let t,
        n,
        i,
        s,
        o,
        d,
        p,
        m,
        h,
        f = (0, r.c)(39),
        { children: g, reactions: v, reactionPending: y, onReact: b, onReply: I, onDeleteFailedMessage: x } = e,
        w = void 0 !== y && y,
        _ = (0, ed.A)(),
        [A, j] = (0, u.useState)(null),
        [S, k] = (0, u.useState)(null),
        [M, C] = (0, u.useState)(null),
        [T, P] = (0, u.useState)(null),
        [U, E] = (0, u.useState)(!1),
        O = (0, u.useRef)(null),
        R = (0, u.useRef)(null),
        N = (0, u.useRef)(null),
        D = null != x,
        L = !D && null != b,
        q = !D && null != I,
        G = D || L || q,
        F = v.find(eF)?.emoji ?? null
      f[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (e) => {
            ;(e || document.hasFocus() || (N.current = null), j(e ? "quick" : null))
          }),
          (f[0] = t))
        : (t = f[0])
      let { open: $, handleOpenChange: B } = (0, ek.Cu)((G || null != T || null != M) && null != A, t)
      f[1] !== w
        ? ((n = (e) => {
            ;(w || (R.current = e), j(null))
          }),
          (f[1] = w),
          (f[2] = n))
        : (n = f[2])
      let z = n
      f[3] !== _ || f[4] !== F
        ? ((i = (e) => _.formatMessage(F === e ? e$.remove : e$.react, { emoji: e })),
          (f[3] = _),
          (f[4] = F),
          (f[5] = i))
        : (i = f[5])
      let W = i
      f[6] !== G || f[7] !== D
        ? ((s = (e) => {
            var t, n
            let a, r, i, l
            if (
              e.defaultPrevented ||
              (e.target instanceof Element && e.target.closest("input, textarea, select, [contenteditable='true']"))
            )
              return
            let s =
                ((a = (t = e.currentTarget).ownerDocument.getSelection()),
                null != (r = a?.rangeCount ? a.getRangeAt(0) : null) && !r.collapsed && r.intersectsNode(t)
                  ? (0, eP.vn)(t.ownerDocument.body, a)
                  : (0, eP.WW)(t, { includeCollapsedContent: !0 })),
              o = D
                ? null
                : ((i = (n = e.target) instanceof Element ? n.closest("[data-message-image]") : null),
                  (l = i?.querySelector("img")),
                  l?.getAttribute("src")
                    ? { src: l.currentSrc || l.src, alt: l.alt, canDownload: i?.dataset.messageImage === "original" }
                    : null)
            if (G || null != s || null != o) {
              if ((e.preventDefault(), e.stopPropagation(), E("contextmenu" === e.type), P(s), C(o), "clientX" in e))
                k(new DOMRect(e.clientX, e.clientY))
              else {
                let t = e.currentTarget.getBoundingClientRect()
                k(new DOMRect(t.left, t.bottom))
              }
              j("quick")
            }
          }),
          (f[6] = G),
          (f[7] = D),
          (f[8] = s))
        : (s = f[8])
      let K = s
      f[9] !== S ||
      f[10] !== L ||
      f[11] !== q ||
      f[12] !== z ||
      f[13] !== T ||
      f[14] !== B ||
      f[15] !== M ||
      f[16] !== _ ||
      f[17] !== D ||
      f[18] !== x ||
      f[19] !== b ||
      f[20] !== I ||
      f[21] !== $ ||
      f[22] !== U ||
      f[23] !== A ||
      f[24] !== F ||
      f[25] !== W ||
      f[26] !== w
        ? ((o =
            S &&
            (0, a.jsxs)(eT.AM, {
              open: $,
              onOpenChange: B,
              children: [
                (0, a.jsx)(eT.dT, { virtualRef: { current: { getBoundingClientRect: () => S } } }),
                (0, a.jsxs)(eT.hl, {
                  "aria-label": _.formatMessage({ id: "messageActions.title", defaultMessage: "Message actions" }),
                  variant: "menu",
                  size: "content",
                  side: "all" === A ? "top" : "bottom",
                  className: (0, l.A)("select-none", (0, ek.xk)("xs")),
                  disablePadding: !0,
                  onOpenAutoFocus: (e) => {
                    ;((N.current = document.activeElement instanceof HTMLElement ? document.activeElement : null),
                      U &&
                        e.target instanceof HTMLElement &&
                        (e.preventDefault(), e.target.focus({ preventScroll: !0 })))
                  },
                  onInteractOutside: () => {
                    N.current = null
                  },
                  onCloseAutoFocus: (e) => {
                    e.preventDefault()
                    let t = O.current
                    O.current = null
                    let n = R.current
                    ;((R.current = null), null != n && b?.(n), t ? t() : N.current?.focus({ preventScroll: !0 }))
                  },
                  children: [
                    L &&
                      "all" === A &&
                      (0, a.jsx)(eU.T, {
                        capabilities: { emoji: { selectedEmojis: null == F ? [] : [F], getEmojiLabel: W } },
                        onClear: null == F ? void 0 : () => z(F),
                        onSelect: (e) => {
                          "emoji" === e.kind && z(e.value)
                        },
                      }),
                    "all" !== A &&
                      (0, a.jsxs)(a.Fragment, {
                        children: [
                          (L || q) &&
                            (0, a.jsx)(eq.g, {
                              reaction: F,
                              showReactions: L,
                              reactionsEnabled: !w,
                              onSelect: z,
                              onMore: () => j("all"),
                              onReply: q
                                ? () => {
                                    ;((O.current = I), j(null))
                                  }
                                : void 0,
                            }),
                          null != T &&
                            null == M &&
                            (0, a.jsx)(eC.Tt, {
                              leftIcon: (0, a.jsx)(eM.R3B, {}),
                              onClick: (e) => {
                                ;((0, eE.lW)({ "text/plain": T.plainText, "text/html": T.htmlText }, e), j(null))
                              },
                              children: (0, a.jsx)(c.A, { id: "messageActions.copyText", defaultMessage: "Copy" }),
                            }),
                          null != M && (0, a.jsx)(eL, { image: M, onSelect: () => j(null) }),
                          D &&
                            (0, a.jsx)(eC.Tt, {
                              tone: "destructive",
                              leftIcon: (0, a.jsx)(eM.cSG, {}),
                              onClick: () => {
                                ;((O.current = x), j(null))
                              },
                              children: (0, a.jsx)(c.A, {
                                id: "messageActions.deleteFailedMessage",
                                defaultMessage: "Delete",
                              }),
                            }),
                        ],
                      }),
                  ],
                }),
              ],
            })),
          (f[9] = S),
          (f[10] = L),
          (f[11] = q),
          (f[12] = z),
          (f[13] = T),
          (f[14] = B),
          (f[15] = M),
          (f[16] = _),
          (f[17] = D),
          (f[18] = x),
          (f[19] = b),
          (f[20] = I),
          (f[21] = $),
          (f[22] = U),
          (f[23] = A),
          (f[24] = F),
          (f[25] = W),
          (f[26] = w),
          (f[27] = o))
        : (o = f[27])
      let Y = o
      return (
        f[28] !== g || f[29] !== K
          ? ((d = (e) => {
              ;(g.props.onContextMenu?.(e), K(e))
            }),
            (p = (e) => {
              ;(g.props.onKeyDown?.(e), ("ContextMenu" === e.key || (e.shiftKey && "F10" === e.key)) && K(e))
            }),
            (f[28] = g),
            (f[29] = K),
            (f[30] = d),
            (f[31] = p))
          : ((d = f[30]), (p = f[31])),
        f[32] !== g || f[33] !== d || f[34] !== p
          ? ((m = (0, u.cloneElement)(g, { onContextMenu: d, onKeyDown: p })),
            (f[32] = g),
            (f[33] = d),
            (f[34] = p),
            (f[35] = m))
          : (m = f[35]),
        f[36] !== Y || f[37] !== m
          ? ((h = (0, a.jsxs)(a.Fragment, { children: [m, Y] })), (f[36] = Y), (f[37] = m), (f[38] = h))
          : (h = f[38]),
        h
      )
    }
    function eF(e) {
      return e.reacted
    }
    let e$ = (0, eS.YK)({
      react: { id: "messageActions.react", defaultMessage: "React with {emoji}" },
      remove: { id: "messageActions.remove", defaultMessage: "Remove {emoji} reaction" },
    })
    var eB = n("IYFr"),
      ez = n("oY2M")
    let eW = (0, n("Nwp9").m3)("dot-monitor-review-v1", {}),
      eK = /\bi (?:don['\u2019]t|do not) have (?:slack access|access to slack)\b/i,
      eY =
        /(?:^|[.!?\n]\s*|\bplease\s+|\byou (?:can|need to)\s+)(?:(?:connect|set up) slack|add (?:me|(?:this|your|the) dot) to slack)\b/i,
      eH = /\b(?:i need (?:you )?to (?:add me to|connect) slack|(?:tap|click|choose) [\u201c"\u2018']?add to slack)\b/i,
      eV = /\bslack\b|(?:^|\s)#[\w-]+\b|\bfeedback channel\b/i,
      eJ =
        /\b(?:couldn['\u2019]t|cannot|can['\u2019]t|could not|haven['\u2019]t|unable to) (?:verify|confirm|check|get|read|access|find)\b[^.!?\n]*\bchannel\b/i
    var eZ = n("q3j5"),
      eQ = n("BTKZ"),
      eX = n("TjnS"),
      e0 = n("UjoQ")
    function e1(e, { conversationId: t, orbitId: n, roomId: a }) {
      return e?.status === "active" && !e.isSafetyFlagged && null == e.safety_flag && (0, eX.gt)(e, n, a, t)
    }
    let e2 = (0, i.Q8)(T.u, (e, t, { get: n }) =>
      e.derived$(null, () => {
        let { conversationId: e } = t
        return !1
      }),
    )
    var e3 = n("ASxG"),
      e4 = n("Kktf"),
      e5 = n("rxj0"),
      e6 = n("svjy")
    let e7 = "dot-chat-beacon-handoff-v1",
      e9 = e3.Ikc({
        id: e3.KCZ([e3.YjP().min(1), e3.Ikc({ planning: e3.YjP().startsWith(eQ.B2) }).transform((e) => e.planning)]),
        accountId: e3.YjP().min(1),
        userId: e3.YjP().min(1),
        conversationId: e3.YjP().min(1),
        nodeId: e3.YjP().min(1),
        expires: e3.aig(),
      })
    var e8 = n("Obfh"),
      te = n("Ctm2")
    function tt(e) {
      let t = e.externalSource
      return e.email?.provider === "botmail" &&
        t?.channel === "email" &&
        t.provider_conversation_id?.startsWith("botmail:") &&
        ("from_user" === t.direction || "to_user" === t.direction)
        ? e.email
        : void 0
    }
    let tn = (0, eb._)(async () => (await n.e(293405).then(() => n("ExlR"))).OrbitEmailDetails)
    function ta(e) {
      let t,
        n,
        i,
        l = (0, r.c)(17),
        { client: s, sessionKey: o, roomId: d, enabled: c, children: p } = e,
        m = (0, u.useRef)(0),
        [h, f] = (0, u.useState)(null)
      if (
        (null == h || (c && h.sessionKey === o && h.roomId === d) || f(null),
        l[0] !== p || l[1] !== s || l[2] !== c || l[3] !== d || l[4] !== o)
      ) {
        let e
        ;(l[6] !== c
          ? ((e = (e) => {
              let t = c ? tt(e) : void 0
              return null != t ? (0, a.jsx)(te.D, { subject: t.subject }) : null
            }),
            (l[6] = c),
            (l[7] = e))
          : (e = l[7]),
          (t = p({
            renderMessageContent: (e) => {
              let t = c && "user" === e.role && !e.deletedAt ? tt(e) : void 0
              return null != t && null != s
                ? (0, a.jsx)(te.n, {
                    email: t,
                    fullText: e.text,
                    incoming: e.externalSource?.direction === "from_user",
                    onOpen: (t) =>
                      f({ messageId: e.id, trigger: t, openId: (m.current = m.current + 1), sessionKey: o, roomId: d }),
                  })
                : null
            },
            renderReplyPreview: e,
          })),
          (l[0] = p),
          (l[1] = s),
          (l[2] = c),
          (l[3] = d),
          (l[4] = o),
          (l[5] = t))
      } else t = l[5]
      return (
        l[8] !== s || l[9] !== c || l[10] !== d || l[11] !== h || l[12] !== o
          ? ((n =
              c &&
              null != h &&
              h.sessionKey === o &&
              h.roomId === d &&
              null != d &&
              null != s &&
              (0, a.jsx)(
                tn,
                {
                  client: s,
                  sessionKey: o,
                  roomId: d,
                  messageId: h.messageId,
                  openId: h.openId,
                  trigger: h.trigger,
                  onClose: () => f(null),
                },
                h.openId,
              )),
            (l[8] = s),
            (l[9] = c),
            (l[10] = d),
            (l[11] = h),
            (l[12] = o),
            (l[13] = n))
          : (n = l[13]),
        l[14] !== t || l[15] !== n
          ? ((i = (0, a.jsxs)(a.Fragment, { children: [t, n] })), (l[14] = t), (l[15] = n), (l[16] = i))
          : (i = l[16]),
        i
      )
    }
    var tr = n("xUpi"),
      ti = n("aqtt"),
      tl = n("VEAh"),
      ts = n("J8in"),
      to = n("Io1r"),
      td = n("U7BX"),
      tu = n("DiEz"),
      tc = n("yGJW"),
      tp = n("hZax"),
      tm = n("O666"),
      th = n("zHp1"),
      tf = n("WFY2"),
      tg = n("kpIY"),
      tv = n("kjzf"),
      ty = n("crIx"),
      tb = n("Yp9l")
    let tI = (0, o.N3)(P.GD, (e) => ({
      queryKey: ["dot-activity-conversation", e?.accountId, e?.userId, e?.roomId, e?.topicId, e?.includeExternal],
      initialPageParam: null,
      queryFn:
        null == e
          ? tv.hT
          : ({ signal: t, pageParam: n }) =>
              y.Request.safeGet("/messaging/rooms/{room_id}/activity/topics/{topic_id}/messages", {
                parameters: {
                  path: { room_id: e.roomId, topic_id: e.topicId },
                  query: { cursor: n ?? void 0, include_external: e.includeExternal || void 0 },
                },
                expectedIdentity: { accountId: e.accountId, userId: e.userId },
                additionalHeaders: { [d.zBc]: e.accountId },
                signal: t,
              }),
      getNextPageParam: (e) => e.before,
      refetchInterval: 6e3,
      retry: !1,
    }))
    var tx = n("PtcT"),
      tw = n("oz6U"),
      t_ = n("QDCl"),
      tA = n("wgP2"),
      tj = n("KWWZ"),
      tS = n("Br0z"),
      tk = n("pjkD"),
      tM = n("fDv2")
    let tC = e3.Ikc({
        occurrence_id: e3.YjP().trim().min(1),
        title: e3.YjP().trim().min(1),
        starts_at: tM.w$({ offset: !0 }),
        event_id: e3.YjP().trim().min(1).max(512).optional(),
        source: e3.k5n(["google_calendar", "outlook_calendar"]).optional(),
        meeting_url: e3.YjP().nullish(),
        description: e3.YjP().trim().optional(),
        can_listen: e3.zMY().optional(),
        state: e3.euz("pending").optional(),
      }),
      tT = (0, eb._)(async () => (await n.e(201863).then(() => n("V5Nm"))).NativeMeetingReminder, {
        errorFallback: ({ reminder: e }) => (0, a.jsx)("span", { children: e.title }),
      })
    var tP = n("ylll")
    function tU(e) {
      let t,
        n,
        i = (0, r.c)(7)
      if ("omni-dot" !== (0, u.useContext)(h.mw)) {
        let t
        return (i[0] !== e ? ((t = (0, a.jsx)("div", { ...e })), (i[0] = e), (i[1] = t)) : (t = i[1]), t)
      }
      return (
        i[2] !== e.className
          ? ((t = (0, l.$)(e.className, tP.A.headerFade)), (i[2] = e.className), (i[3] = t))
          : (t = i[3]),
        i[4] !== e || i[5] !== t
          ? ((n = (0, a.jsx)("div", {
              ...e,
              className: t,
              "aria-disabled": "true",
              onClickCapture: tN,
              onAuxClickCapture: tN,
              onContextMenuCapture: tN,
              onPointerDownCapture: tR,
              onMouseDownCapture: tO,
              onDoubleClickCapture: tE,
              onKeyDownCapture: tD,
              onKeyUpCapture: tD,
            })),
            (i[4] = e),
            (i[5] = t),
            (i[6] = n))
          : (n = i[6]),
        n
      )
    }
    function tE(e) {
      return e.stopPropagation()
    }
    function tO(e) {
      return e.stopPropagation()
    }
    function tR(e) {
      return e.stopPropagation()
    }
    function tN(e) {
      ;(e.preventDefault(), e.stopPropagation())
    }
    function tD(e) {
      ;("Enter" === e.key || " " === e.key || "ContextMenu" === e.key || (e.shiftKey && "F10" === e.key)) && tN(e)
    }
    let tL = { $type: "protobuf_analytics_events.v1.ChatgptTboRoomImpression" },
      tq = (0, o.T1)(T.u, (e) => ({ identity: e, visit: null, viewGeneration: 0 }))
    function tG(e, t) {
      ;((t.visit = null), (0, o.st)(e, tq, t.identity))
    }
    let tF = (0, u.createContext)(void 0)
    var t$ = n("hiDq"),
      tB = n("e0By")
    let tz = (0, o.z8)("OrbitStartupComposerScope", { parent: t$.L9, key: ({ viewId: e }) => e }),
      tW = (0, o.un)(tz, ({ scope: e }) => e.getOwnValue(tz))
    var tK = n("CLxC")
    function tY(e) {
      let t,
        n,
        i,
        l,
        s = (0, r.c)(19),
        d = (0, o.gh)(tz),
        c = (0, o.Ul)(tW),
        p = (0, u.useContext)(tF),
        m = (0, u.useContext)(t$.I4),
        h = (0, o.Ul)(void 0),
        f = (0, o._U)(e0.Fw, c.threadId ?? null),
        { data: g, isSuccess: v } = (0, o._U)(L.cloudAeonByThreadId$, c.threadId ?? null)
      s[0] !== g || s[1] !== v || s[2] !== c.threadId
        ? ((t = null != c.threadId && v && (!(0, L.h2)(g, c.threadId) || null == g.safety_flag)),
          (s[0] = g),
          (s[1] = v),
          (s[2] = c.threadId),
          (s[3] = t))
        : (t = s[3])
      let y = t
      ;(s[4] !== e.editor.disabled || s[5] !== f || s[6] !== y || s[7] !== d || s[8] !== c
        ? ((n = () => {
            if (!c.ready) return
            let t = (0, tK.z)(d, c)
            if (f) {
              ;(t?.record("client.composer", "failure", "safety_blocked"), t?.finish("failure", "safety_blocked"))
              return
            }
            !e.editor.disabled && (t?.record("client.composer"), c.hasIncomingMessages && y && t?.finish("success"))
          }),
          (i = [d, c, e.editor.disabled, f, y]),
          (s[4] = e.editor.disabled),
          (s[5] = f),
          (s[6] = y),
          (s[7] = d),
          (s[8] = c),
          (s[9] = n),
          (s[10] = i))
        : ((n = s[9]), (i = s[10])),
        (0, u.useEffect)(n, i))
      let b = m ?? void 0
      return (
        s[11] !== p ||
        s[12] !== e ||
        s[13] !== h ||
        s[14] !== c.composerPresentation ||
        s[15] !== c.tboId ||
        s[16] !== c.threadId ||
        s[17] !== b
          ? ((l = (0, a.jsx)(tB.A, {
              ...e,
              conversationId: c.threadId,
              tboId: c.tboId,
              feedbackRoom: b,
              annotationContext: p,
              sendAnimationOptions: h,
              composerPresentation: c.composerPresentation,
            })),
            (s[11] = p),
            (s[12] = e),
            (s[13] = h),
            (s[14] = c.composerPresentation),
            (s[15] = c.tboId),
            (s[16] = c.threadId),
            (s[17] = b),
            (s[18] = l))
          : (l = s[18]),
        l
      )
    }
    var tH = n("oPib"),
      tV = n("JyQW"),
      tJ = n("rmk3")
    function tZ(e) {
      let t,
        n,
        i,
        s,
        o,
        d,
        p,
        m,
        h,
        f,
        g,
        v,
        y,
        b,
        I,
        x,
        w,
        _,
        A = (0, r.c)(62),
        { ref: j, call: S, summary: k, summarizing: M, onOpenTranscript: C, getMenuItems: T } = e,
        P = (0, ed.A)(),
        U = (0, u.useRef)(null)
      if (
        A[0] !== S.call_id ||
        A[1] !== S.call_type ||
        A[2] !== S.duration_ms ||
        A[3] !== T ||
        A[4] !== P ||
        A[5] !== C ||
        A[6] !== j
      ) {
        let e, a
        ;((n =
          null != T &&
          "juno" !== S.call_type &&
          S.call_id.length <= 128 &&
          /^(?:rtc|live)_[A-Za-z0-9_]+$/.test(S.call_id)),
          A[15] !== P
            ? ((e = P.formatMessage({
                id: "orbit.voiceCall.history.openTranscript",
                defaultMessage: "Show transcript",
              })),
              (A[15] = P),
              (A[16] = e))
            : (e = A[16]),
          (m = e),
          A[17] !== C || A[18] !== m
            ? ((a = null == C ? { element: "div" } : { element: "button", type: "button", description: m }),
              (A[17] = C),
              (A[18] = m),
              (A[19] = a))
            : (a = A[19]))
        let r = (p = a).element
        ;((s = Math.floor(Math.max(0, S.duration_ms ?? 0) / 1e3)),
          (i = n ? { popup: "menu", shortcut: "Shift+F10" } : {}),
          (t = r),
          A[20] !== j ? ((o = (e) => ((U.current = e), j?.(e))), (A[20] = j), (A[21] = o)) : (o = A[21]),
          (d = (0, l.A)(
            "flex min-h-(--height-token-message) w-80 max-w-full flex-col justify-center gap-1 rounded-3xl px-3 py-2 text-start text-size-chat-sm leading-5 wrap-anywhere text-default select-text",
            "Card-aHskN8",
            (null != C || n) &&
              "cursor-interaction focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset",
          )),
          (A[0] = S.call_id),
          (A[1] = S.call_type),
          (A[2] = S.duration_ms),
          (A[3] = T),
          (A[4] = P),
          (A[5] = C),
          (A[6] = j),
          (A[7] = t),
          (A[8] = n),
          (A[9] = i),
          (A[10] = s),
          (A[11] = o),
          (A[12] = d),
          (A[13] = p),
          (A[14] = m))
      } else ((t = A[7]), (n = A[8]), (i = A[9]), (s = A[10]), (o = A[11]), (d = A[12]), (p = A[13]), (m = A[14]))
      let E = null == C && n ? 0 : void 0
      ;(A[22] !== S.call_id || A[23] !== C
        ? ((h = null == C ? void 0 : () => C(S.call_id)), (A[22] = S.call_id), (A[23] = C), (A[24] = h))
        : (h = A[24]),
        A[25] !== S.call_type
          ? ((f = "juno" === S.call_type ? (0, a.jsx)(eM.U8U, {}) : (0, a.jsx)(eM.fhs, { className: "rotate-135" })),
            (A[25] = S.call_type),
            (A[26] = f))
          : (f = A[26]),
        A[27] !== S.duration_ms || A[28] !== S.outcome || A[29] !== s
          ? ((g = (0, a.jsx)("span", {
              className: "min-w-0 flex-1",
              children:
                null == S.duration_ms
                  ? (0, a.jsx)(c.A, {
                      id: "restricted.orbit.voiceCall.history.outcome",
                      defaultMessage:
                        "{outcome, select, failed {Call failed} interrupted {Call interrupted} not_connected {Call didn\u2019t connect} other {Call ended}}",
                      values: { outcome: S.outcome },
                    })
                  : (0, a.jsx)(c.A, {
                      id: "restricted.orbit.voiceCall.history.durationAndOutcome",
                      defaultMessage:
                        "{duration} \xb7 {outcome, select, failed {Call failed} interrupted {Call interrupted} not_connected {Call didn\u2019t connect} other {Call ended}}",
                      values: {
                        duration: `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`,
                        outcome: S.outcome,
                      },
                    }),
            })),
            (A[27] = S.duration_ms),
            (A[28] = S.outcome),
            (A[29] = s),
            (A[30] = g))
          : (g = A[30]),
        A[31] !== C || A[32] !== m
          ? ((v =
              null != C &&
              (0, a.jsx)(tV.m, {
                content: m,
                children: (0, a.jsx)("span", { className: "flex shrink-0", children: (0, a.jsx)(eM.uM3, {}) }),
              })),
            (A[31] = C),
            (A[32] = m),
            (A[33] = v))
          : (v = A[33]),
        A[34] !== f || A[35] !== g || A[36] !== v
          ? ((y = (0, a.jsxs)("span", { className: "flex items-center gap-2 select-none", children: [f, g, v] })),
            (A[34] = f),
            (A[35] = g),
            (A[36] = v),
            (A[37] = y))
          : (y = A[37]),
        A[38] !== M
          ? ((b =
              M &&
              (0, a.jsx)("span", {
                role: "status",
                className: "flex select-none",
                children: (0, a.jsx)("span", {
                  className: "loading-shimmer-pure-text",
                  children: (0, a.jsx)(c.A, {
                    id: "orbit.voiceCall.history.summarizing",
                    defaultMessage: "Summarizing",
                  }),
                }),
              })),
            (A[38] = M),
            (A[39] = b))
          : (b = A[39]),
        A[40] !== M || A[41] !== k
          ? ((I = !M && k?.trim() && (0, a.jsx)("span", { className: "whitespace-pre-wrap", children: k })),
            (A[40] = M),
            (A[41] = k),
            (A[42] = I))
          : (I = A[42]),
        A[43] !== t ||
        A[44] !== i.popup ||
        A[45] !== i.shortcut ||
        A[46] !== o ||
        A[47] !== I ||
        A[48] !== d ||
        A[49] !== E ||
        A[50] !== h ||
        A[51] !== y ||
        A[52] !== b ||
        A[53] !== p.description ||
        A[54] !== p.type
          ? ((x = (0, a.jsxs)(t, {
              ref: o,
              className: d,
              type: p.type,
              tabIndex: E,
              "aria-haspopup": i.popup,
              "aria-keyshortcuts": i.shortcut,
              "aria-description": p.description,
              onClick: h,
              children: [y, b, I],
            })),
            (A[43] = t),
            (A[44] = i.popup),
            (A[45] = i.shortcut),
            (A[46] = o),
            (A[47] = I),
            (A[48] = d),
            (A[49] = E),
            (A[50] = h),
            (A[51] = y),
            (A[52] = b),
            (A[53] = p.description),
            (A[54] = p.type),
            (A[55] = x))
          : (x = A[55]))
      let O = x
      return (
        A[56] !== T || A[57] !== n
          ? ((w = () => {
              let e = U.current
              return n && null != e ? T(e) : []
            }),
            (A[56] = T),
            (A[57] = n),
            (A[58] = w))
          : (w = A[58]),
        A[59] !== O || A[60] !== w
          ? ((_ = (0, a.jsx)(tJ.t, { disableNative: !0, getItems: w, children: O })),
            (A[59] = O),
            (A[60] = w),
            (A[61] = _))
          : (_ = A[61]),
        _
      )
    }
    var tQ = n("X6Vn"),
      tX = n("G07Z"),
      t0 = n("jIx1")
    let t1 = (0, eb._)(async () => (await n.e(661979).then(() => n("P1ny"))).PublicCallFeedbackDialog)
    function t2(e) {
      let t,
        n,
        i = (0, r.c)(5),
        { history: l, feedbackIdentity: s, isOwnMessage: c, onOpenTranscript: p } = e,
        m = void 0 !== c && c,
        h = (0, o.gh)(T.u)
      ;(0, ed.A)()
      let f = (0, u.useRef)(new Set()),
        g = (0, o.Ul)(null)
      ;(0, o._U)(!1, "1800847952")
      let v = (0, o.Ul)(t0.zI)
      i[0] !== g || i[1] !== s ? ((t = !1), (i[0] = g), (i[1] = s), (i[2] = t)) : (t = i[2])
      let y = (0, o._U)(E.JW, "1510511039"),
        b = function (e) {
          let t = (t) => {
            f.current.has(e) || (f.current.add(e), t().finally(() => f.current.delete(e)))
          }
          if (m && null != s && (0, t0.te)(v, s))
            return (n) => {
              var a, r
              return f.current.has(e)
                ? []
                : ((a = n),
                  (r = {
                    goodCall: () => t(() => (0, t0.vy)(h, s, e, "thumbs_up")),
                    leaveFeedback: () => {
                      !(async function (e, t, n, a) {
                        ;(await (0, tX.n)(e, d.iwv, null)) &&
                          (0, t0.te)(e.get(t0.zI), t) &&
                          !(0, tQ.oY)(e, t1) &&
                          (0, tQ.qf)(e, t1, { room: t, restoreFocus: n, onSubmit: a })
                      })(
                        h,
                        s,
                        (function (e) {
                          return () => {
                            e.isConnected && e.focus()
                          }
                        })(n),
                        (n, a) => t(() => (0, t0.vy)(h, s, e, "thumbs_down", { reasons: n, text: a })),
                      )
                    },
                  }),
                  [
                    {
                      id: "good-call",
                      message: t3.goodCall,
                      icon: eM.BaC,
                      selectAfterClose: !0,
                      onSelect: () => {
                        a.isConnected && (a.focus({ preventScroll: !0 }), r.goodCall())
                      },
                    },
                    {
                      id: "leave-call-feedback",
                      message: t3.leaveFeedback,
                      icon: eM.cFr,
                      selectAfterClose: !0,
                      onSelect: () => {
                        a.isConnected && r.leaveFeedback()
                      },
                    },
                  ])
            }
        },
        I = l.calls.map((e, t) =>
          (0, a.jsx)(
            tZ,
            {
              ref: (n) => {
                if (null != n && 0 === t && !l.summarizing && l.summary?.trim()) return (0, tH.AC)(h, e.call_id, n)
              },
              call: e,
              summary: 0 === t ? l.summary : null,
              summarizing: 0 === t && l.summarizing,
              onOpenTranscript: y ? p : void 0,
              getMenuItems: b(e.call_id),
            },
            e.call_id,
          ),
        )
      return (
        i[3] !== I
          ? ((n = (0, a.jsx)("div", { className: "flex min-w-0 flex-col gap-2", children: I })), (i[3] = I), (i[4] = n))
          : (n = i[4]),
        n
      )
    }
    let t3 = (0, eS.YK)({
      goodCall: { id: "orbit.voiceCall.history.goodCall", defaultMessage: "Good call" },
      leaveFeedback: { id: "orbit.voiceCall.history.leaveFeedback", defaultMessage: "Leave feedback" },
    })
    var t4 = n("dJDN"),
      t5 = n("ZU27"),
      t6 = n("EpL9")
    let t7 = (0, eb._)(async () => (await n.e(879832).then(() => n("jdoA"))).OrbitCallTranscriptPanel, {
        propagateLoadError: !0,
      }),
      t9 = (0, t6.v)("orbit-call-transcript", t7, {
        getId: (e, { accountId: t, userId: n, tboId: a, callId: r }) => `orbit-call-transcript:${t}:${n}:${a}:${r}`,
        getIcon: () => (0, u.createElement)(eR.I, { asset: t4.I }),
        isAvailable: (e) => e.get(E.JW, "1510511039"),
        open: t8,
      })
    function t8(e, t) {
      if (!e.get(E.JW, "1510511039")) return
      let n = e.get(v.chatGptAuthenticatedAccountId$),
        a = e.get(v.o8)
      null != n &&
        null != a &&
        (0, t5.AP)(e, t9, {
          props: { ...t, accountId: n, userId: a },
          revealAndFocus: !0,
          title: e
            .get(e6.g)
            .formatMessage({
              id: "orbit.voiceCall.transcript.title",
              defaultMessage: "Call transcript",
              description: "Title of the side pane displaying the spoken conversation from one completed dot call",
            }),
        })
    }
    var ne = n("opxc"),
      nt = n("BeTW"),
      nn = n("lHc5"),
      na = n("J5Kp"),
      nr = n("LZ1k"),
      ni = n("uQmz")
    function nl(e) {
      let t,
        n,
        i,
        l = (0, r.c)(8),
        { message: s, hostId: o } = e
      l[0] !== s.messageMetadata
        ? ((t = (0, ni.Yi)(s.messageMetadata).flatMap(ns)), (l[0] = s.messageMetadata), (l[1] = t))
        : (t = l[1])
      let d = t
      return 0 === d.length || s.deletedAt
        ? null
        : (l[2] !== d || l[3] !== o
            ? ((n = (0, a.jsx)(nn.x, { cwd: null, hostId: o, comments: d })), (l[2] = d), (l[3] = o), (l[4] = n))
            : (n = l[4]),
          l[5] !== d.length || l[6] !== n
            ? ((i = (0, a.jsx)("div", {
                className: "mt-2",
                children: (0, a.jsx)(nt.w, { attachmentKind: "annotation", count: d.length, tooltipContent: n }),
              })),
              (l[5] = d.length),
              (l[6] = n),
              (l[7] = i))
            : (i = l[7]),
          i)
    }
    function ns(e) {
      switch (e.kind) {
        case "browser":
          return e.data.annotations.map(na.FP)
        case "file":
          return e.data.annotations.map(nr.X)
      }
    }
    var no = n("DZSU"),
      nd = n("zYvD"),
      nu = n("Qj3r"),
      nc = n("cntB"),
      np = n("fAj4"),
      nm = n("vbTL"),
      nh = n("Yscs")
    function nf(e) {
      let t,
        n,
        i,
        l,
        s,
        d,
        c,
        p = (0, r.c)(36),
        { message: m, attachment: h, context: f, media: g } = e,
        y = (0, ed.A)(),
        I = (0, u.useRef)(null)
      p[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { once: !0 }), (p[0] = t)) : (t = p[0])
      let x = (0, nc.W)(I, t),
        w = (0, o.Ul)(v.chatGptAuthenticatedAccountId$),
        _ = (0, o.Ul)(v.chatGptAuthenticatedUserId$)
      p[1] !== f.bundleIdentifier || p[2] !== f.imageName
        ? ((n = { bundleIdentifier: f.bundleIdentifier, imageName: f.imageName }),
          (p[1] = f.bundleIdentifier),
          (p[2] = f.imageName),
          (p[3] = n))
        : (n = p[3])
      let A = (0, o._U)(np.u, n)
      ;(p[4] !== w || p[5] !== h.attachmentId || p[6] !== h.fileId || p[7] !== m.id || p[8] !== m.roomId || p[9] !== _
        ? ((i = ["orbit-appshot", w, _, m.roomId, m.id, h.attachmentId, h.fileId]),
          (p[4] = w),
          (p[5] = h.attachmentId),
          (p[6] = h.fileId),
          (p[7] = m.id),
          (p[8] = m.roomId),
          (p[9] = _),
          (p[10] = i))
        : (i = p[10]),
        p[11] !== h || p[12] !== g || p[13] !== m.id || p[14] !== m.roomId
          ? ((l = async (e) => {
              let { signal: t } = e,
                n = await g.image(m.roomId, m.id, h, t),
                a = n.image instanceof Blob ? await (0, nh.G)(n.image) : n.image
              if (!a) throw Error("Appshot image unavailable")
              return a
            }),
            (p[11] = h),
            (p[12] = g),
            (p[13] = m.id),
            (p[14] = m.roomId),
            (p[15] = l))
          : (l = p[15]),
        p[16] !== i || p[17] !== l || p[18] !== x
          ? ((s = { queryKey: i, queryFn: l, enabled: x, staleTime: 1 / 0, retry: !1 }),
            (p[16] = i),
            (p[17] = l),
            (p[18] = x),
            (p[19] = s))
          : (s = p[19]))
      let { data: j, isError: S, refetch: k } = (0, nu.I)(s)
      if (S) {
        let e, t, n
        p[20] !== y
          ? ((e = y.formatMessage({
              id: "restricted.aeon.messaging.retryAppshot",
              defaultMessage: "Retry loading Appshot",
            })),
            (p[20] = y),
            (p[21] = e))
          : (e = p[21])
        let r = e
        ;(p[22] !== k ? ((t = () => void k()), (p[22] = k), (p[23] = t)) : (t = p[23]),
          p[24] !== r || p[25] !== t
            ? ((n = (0, a.jsx)(b.$, { title: r, onClick: t, children: r })), (p[24] = r), (p[25] = t), (p[26] = n))
            : (n = p[26]),
          (d = n))
      } else {
        let e,
          t = f.windowTitle ?? f.appName
        ;(p[27] !== f.appName ||
        p[28] !== f.axTree ||
        p[29] !== f.windowTitle ||
        p[30] !== A ||
        p[31] !== j ||
        p[32] !== t
          ? ((e = (0, a.jsx)(nm.z, {
              variant: "thread",
              appName: f.appName,
              appIconSrc: A,
              accessibilityText: f.axTree,
              screenshotAlt: t,
              screenshotSrc: j,
              windowTitle: f.windowTitle,
            })),
            (p[27] = f.appName),
            (p[28] = f.axTree),
            (p[29] = f.windowTitle),
            (p[30] = A),
            (p[31] = j),
            (p[32] = t),
            (p[33] = e))
          : (e = p[33]),
          (d = e))
      }
      return (
        p[34] !== d ? ((c = (0, a.jsx)("div", { ref: I, children: d })), (p[34] = d), (p[35] = c)) : (c = p[35]),
        c
      )
    }
    var ng = n("FER9"),
      nv = n("rljs"),
      ny = n("liiY"),
      nb = n("pio6"),
      nI = n("aqd9"),
      nx = n("hXwB"),
      nw = n("LKEZ"),
      n_ = n("tz0P"),
      nA = n("Ioto"),
      nj = n("j89V"),
      nS = n("yP7T"),
      nk = n("v2mk"),
      nM = n("fyx9"),
      nC = n("B0Wx"),
      nT = n("wbP4"),
      nP = n("Ro2M"),
      nU = n("y9NQ")
    function nE(e) {
      let t,
        n = (0, r.c)(4),
        a = (0, nU.V)(e, null),
        i = (0, o._U)(a.useDetailLabel ? nP.uQ : null, e),
        l = a.hasGoal ? "goal" : "automation",
        s = null == e ? "chat" : l,
        d = a.dotAttachment ?? i ?? void 0
      return (
        n[0] !== a || n[1] !== s || n[2] !== d
          ? ((t = { ...a, kind: s, attachment: d }), (n[0] = a), (n[1] = s), (n[2] = d), (n[3] = t))
          : (t = n[3]),
        t
      )
    }
    function nO(e) {
      let t,
        n,
        i,
        l,
        s,
        d = (0, r.c)(23),
        { automationId: u, conversationId: c, compact: p } = e,
        m = (0, o.gh)(P.GD),
        h = (0, ed.A)(),
        f = (0, o._U)(null == c ? null : nC.Mx, c ?? ""),
        g = nE(u),
        v = g.attachment
      d[0] !== v?.title || d[1] !== c || d[2] !== f || d[3] !== g.kind || d[4] !== h
        ? ((t =
            v?.title ??
            (null == c
              ? h.formatMessage(
                  {
                    id: "orbit.messaging.attachedAutomation.title",
                    defaultMessage: "{kind, select, goal {View goal} other {View automation}}",
                  },
                  { kind: g.kind },
                )
              : f)),
          (d[0] = v?.title),
          (d[1] = c),
          (d[2] = f),
          (d[3] = g.kind),
          (d[4] = h),
          (d[5] = t))
        : (t = d[5])
      let y = t
      d[6] !== u || d[7] !== c || d[8] !== m
        ? ((n = function () {
            if (null == c && null == u) return
            let e =
              null != c
                ? (0, eg.mv)(c)
                : `${(0, nM.d0)()}?${new URLSearchParams({ automationId: u ?? "", automationSource: "cloud" })}`
            ;(0, ec.oo)(m, e)
          }),
          (d[6] = u),
          (d[7] = c),
          (d[8] = m),
          (d[9] = n))
        : (n = d[9])
      let b = n
      d[10] !== v
        ? ((i = v?.emoji == null ? (0, a.jsx)(eM.VhP, { "aria-hidden": !0 }) : (0, a.jsx)(nT.M, { emoji: v.emoji })),
          (d[10] = v),
          (d[11] = i))
        : (i = d[11])
      let I = p ? void 0 : g.kind,
        x = y ?? void 0,
        w = p ? (y ?? void 0) : void 0
      return (
        d[12] !== g || d[13] !== b ? ((l = () => g.open(b)), (d[12] = g), (d[13] = b), (d[14] = l)) : (l = d[14]),
        d[15] !== g.isOpening || d[16] !== i || d[17] !== I || d[18] !== x || d[19] !== w || d[20] !== l || d[21] !== y
          ? ((s = (0, a.jsx)(nT.L, {
              icon: i,
              cardKind: I,
              "aria-label": x,
              title: w,
              "aria-busy": g.isOpening,
              disabled: g.isOpening,
              onClick: l,
              children: y,
            })),
            (d[15] = g.isOpening),
            (d[16] = i),
            (d[17] = I),
            (d[18] = x),
            (d[19] = w),
            (d[20] = l),
            (d[21] = y),
            (d[22] = s))
          : (s = d[22]),
        s
      )
    }
    var nR = n("HgAn"),
      nN = n("Yz7e")
    let nD = RegExp(`^(?:${(0, ng.A)().source})`, "u"),
      nL = (0, o.i1)(T.u, (e, { get: t }) => {
        if (null == e || (t(v.cj) && null == t(v.chatGptAuthenticatedAccountId$))) return !1
        if (!t(nv.EX, e)) return !0
        let n = t(nv.y2, e)
        return !(0, nk.E)(n, "disconnected", "error")
      })
    function nq(e) {
      let t,
        n,
        i,
        s = (0, r.c)(14),
        { attachments: o, compact: u, hostId: c, parentConversationId: p } = e,
        m = void 0 !== u && u,
        h = m ? "gap-1" : "gap-2"
      if (
        (s[0] !== h
          ? ((t = (0, l.A)("flex max-w-full min-w-0 flex-wrap items-start", h)), (s[0] = h), (s[1] = t))
          : (t = s[1]),
        s[2] !== o || s[3] !== m || s[4] !== c || s[5] !== p)
      ) {
        let e
        ;(s[7] !== m || s[8] !== c || s[9] !== p
          ? ((e = (e) =>
              null == e.threadId
                ? (0, a.jsx)(
                    nO,
                    { compact: m, automationId: e.automationId, conversationId: e.conversationId },
                    null == e.automationId ? `conversation:${e.conversationId}` : `automation:${e.automationId}`,
                  )
                : (0, a.jsx)(
                    nG,
                    {
                      compact: m,
                      automationId: e.automationId,
                      hostId: c,
                      parentConversationId: p,
                      threadId: (0, d.JXB)(e.threadId),
                    },
                    null == e.automationId ? e.threadId : `automation:${e.automationId}`,
                  )),
            (s[7] = m),
            (s[8] = c),
            (s[9] = p),
            (s[10] = e))
          : (e = s[10]),
          (n = (function (e) {
            let t = [],
              n = new Map()
            for (let a of e) {
              let { automationId: e } = a
              if (null == e) {
                t.push(a)
                continue
              }
              let r = n.get(e)
              null == r
                ? (n.set(e, t.length), t.push(a))
                : null == t[r].conversationId && null != a.conversationId && (t[r] = a)
            }
            return t
          })(o).map(e)),
          (s[2] = o),
          (s[3] = m),
          (s[4] = c),
          (s[5] = p),
          (s[6] = n))
      } else n = s[6]
      return (
        s[11] !== t || s[12] !== n
          ? ((i = (0, a.jsx)("div", { className: t, children: n })), (s[11] = t), (s[12] = n), (s[13] = i))
          : (i = s[13]),
        i
      )
    }
    function nG(e) {
      let t,
        n,
        i,
        l,
        s,
        d,
        p,
        m,
        h,
        f,
        g,
        v,
        y,
        b,
        I,
        x = (0, r.c)(69),
        { automationId: w, compact: _, hostId: A, parentConversationId: j, threadId: S } = e,
        k = (0, o.gh)(P.GD),
        M = (0, ed.A)(),
        C = (0, u.useId)(),
        [T, U] = (0, u.useState)(!1)
      ;(x[0] !== A || x[1] !== S ? ((t = { hostId: A, threadId: S }), (x[0] = A), (x[1] = S), (x[2] = t)) : (t = x[2]),
        x[3] !== T ? ((n = { enabled: T }), (x[3] = T), (x[4] = n)) : (n = x[4]))
      let { data: E, isPending: O } = (0, o._U)(ny.w, t, n),
        R = nE(w),
        N = O && !R.hasGoal,
        D = (0, o._U)(nL, N ? A : null),
        L = E?.kind === "subagent",
        q = R.attachment,
        G = D && q?.title == null
      if (x[5] !== q?.emoji || x[6] !== q?.title || x[7] !== M || x[8] !== L || x[9] !== E?.title) {
        l =
          q?.title ??
          E?.title ??
          M.formatMessage({ id: "restricted.aeon.attachedThread.fallback", defaultMessage: "Created task" })
        let e = L ? void 0 : nD.exec(l)?.[0]
        ;((i = q?.emoji ?? e),
          (s = null == e ? l : l.slice(e.length).trimStart()),
          (x[5] = q?.emoji),
          (x[6] = q?.title),
          (x[7] = M),
          (x[8] = L),
          (x[9] = E?.title),
          (x[10] = i),
          (x[11] = l),
          (x[12] = s))
      } else ((i = x[10]), (l = x[11]), (s = x[12]))
      let F = s
      x[13] !== M || x[14] !== l
        ? ((d = M.formatMessage(
            { id: "restricted.aeon.attachedThread.open", defaultMessage: "Open {name}" },
            { name: l },
          )),
          (x[13] = M),
          (x[14] = l),
          (x[15] = d))
        : (d = x[15])
      let $ = d
      x[16] === Symbol.for("react.memo_cache_sentinel")
        ? ((p = (0, a.jsx)(eM.VhP, { "aria-hidden": !0 })), (x[16] = p))
        : (p = x[16])
      let B = p
      if (null != i) {
        let e
        ;(x[17] !== i ? ((e = (0, a.jsx)(nT.M, { emoji: i })), (x[17] = i), (x[18] = e)) : (e = x[18]), (B = e))
      } else if (L) {
        let e
        ;(x[19] !== S
          ? ((e = (0, a.jsx)(nS.B, { seed: S, className: "size-5", "aria-hidden": !0 })), (x[19] = S), (x[20] = e))
          : (e = x[20]),
          (B = e))
      }
      if (null != E && !L && q?.emoji == null) {
        let e
        ;(x[21] !== A || x[22] !== T || x[23] !== j || x[24] !== E || x[25] !== B
          ? ((e = (0, a.jsx)(nB, { hostId: A, isVisible: T, parentConversationId: j, thread: E, children: B })),
            (x[21] = A),
            (x[22] = T),
            (x[23] = j),
            (x[24] = E),
            (x[25] = B),
            (x[26] = e))
          : (e = x[26]),
          (B = e))
      }
      x[27] !== A || x[28] !== l || x[29] !== k || x[30] !== E?.kind || x[31] !== S
        ? ((m = function () {
            ;(0, nR.E)(k, { hostId: A, threadId: S }, l, { canInteract: E?.kind === "thread" })
          }),
          (x[27] = A),
          (x[28] = l),
          (x[29] = k),
          (x[30] = E?.kind),
          (x[31] = S),
          (x[32] = m))
        : (m = x[32])
      let z = m,
        W = _ ? void 0 : R.kind,
        K = `${C}-trigger`
      ;(x[33] === Symbol.for("react.memo_cache_sentinel") ? ((h = (e) => (0, nI.d)(e, U)), (x[33] = h)) : (h = x[33]),
        x[34] !== q?.emoji || x[35] !== A || x[36] !== D || x[37] !== T || x[38] !== C || x[39] !== B || x[40] !== S
          ? ((f = T
              ? (0, a.jsx)(nF, {
                  id: C,
                  hostId: A,
                  threadId: S,
                  isLoading: D,
                  showStatusIcon: q?.emoji == null,
                  children: B,
                })
              : B),
            (x[34] = q?.emoji),
            (x[35] = A),
            (x[36] = D),
            (x[37] = T),
            (x[38] = C),
            (x[39] = B),
            (x[40] = S),
            (x[41] = f))
          : (f = x[41]),
        x[42] !== T || x[43] !== C || x[44] !== E?.kind || x[45] !== S
          ? ((g = T && E?.kind === "thread" && (0, a.jsx)(n$, { id: `${C}-unread`, threadId: S })),
            (x[42] = T),
            (x[43] = C),
            (x[44] = E?.kind),
            (x[45] = S),
            (x[46] = g))
          : (g = x[46]))
      let Y = D || R.isOpening,
        H = N || R.isOpening
      x[47] !== M || x[48] !== l || x[49] !== G
        ? ((v = G
            ? M.formatMessage({ id: "restricted.aeon.attachedThread.loading", defaultMessage: "Loading attached task" })
            : l),
          (x[47] = M),
          (x[48] = l),
          (x[49] = G),
          (x[50] = v))
        : (v = x[50])
      let V = T ? `${C} ${C}-unread` : void 0,
        J = _ ? $ : void 0
      return (
        x[51] !== R || x[52] !== z ? ((y = () => R.open(z)), (x[51] = R), (x[52] = z), (x[53] = y)) : (y = x[53]),
        x[54] !== G || x[55] !== F
          ? ((b = G
              ? (0, a.jsx)(c.A, { id: "restricted.aeon.attachedThread.loadingTitle", defaultMessage: "Loading" })
              : F),
            (x[54] = G),
            (x[55] = F),
            (x[56] = b))
          : (b = x[56]),
        x[57] !== f ||
        x[58] !== g ||
        x[59] !== Y ||
        x[60] !== H ||
        x[61] !== v ||
        x[62] !== V ||
        x[63] !== J ||
        x[64] !== y ||
        x[65] !== b ||
        x[66] !== W ||
        x[67] !== K
          ? ((I = (0, a.jsx)(nT.L, {
              cardKind: W,
              id: K,
              ref: h,
              icon: f,
              accessory: g,
              "aria-busy": Y,
              disabled: H,
              "aria-label": v,
              "aria-describedby": V,
              title: J,
              onClick: y,
              children: b,
            })),
            (x[57] = f),
            (x[58] = g),
            (x[59] = Y),
            (x[60] = H),
            (x[61] = v),
            (x[62] = V),
            (x[63] = J),
            (x[64] = y),
            (x[65] = b),
            (x[66] = W),
            (x[67] = K),
            (x[68] = I))
          : (I = x[68]),
        I
      )
    }
    function nF(e) {
      let t,
        n,
        i,
        l,
        s,
        d,
        u,
        p,
        m,
        h = (0, r.c)(28)
      h[0] !== e
        ? (({ id: n, children: t, isLoading: i, showStatusIcon: s, ...l } = e),
          (h[0] = e),
          (h[1] = t),
          (h[2] = n),
          (h[3] = i),
          (h[4] = l),
          (h[5] = s))
        : ((t = h[1]), (n = h[2]), (i = h[3]), (l = h[4]), (s = h[5]))
      let { status: f } = (0, o._U)(nN.e, l),
        g = (0, o._U)(nv.y2, l.hostId)
      if ("needsInput" === f) {
        let e, r, i
        return (
          h[6] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(nj.N, { statusState: { type: "idle", attention: "input" } })), (h[6] = e))
            : (e = h[6]),
          h[7] !== n
            ? ((r = (0, a.jsx)("span", { id: n, className: "inline-flex shrink-0", children: e })),
              (h[7] = n),
              (h[8] = r))
            : (r = h[8]),
          h[9] !== t || h[10] !== r
            ? ((i = (0, a.jsxs)(a.Fragment, { children: [t, r] })), (h[9] = t), (h[10] = r), (h[11] = i))
            : (i = h[11]),
          i
        )
      }
      h[12] !== g || h[13] !== i || h[14] !== f
        ? ((d = "connected" === g && (i || (0, nk.E)(f, "loading", "inProgress"))),
          (h[12] = g),
          (h[13] = i),
          (h[14] = f),
          (h[15] = d))
        : (d = h[15])
      let v = d,
        y = t
      if (s && v) {
        let e
        ;(h[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)("span", {
              "aria-hidden": !0,
              className: "inline-flex shrink-0",
              children: (0, a.jsx)(w.y, { as: "span", className: "size-5" }),
            })),
            (h[16] = e))
          : (e = h[16]),
          (y = e))
      } else if (s && "completed" === f) {
        let e
        ;(h[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(eM.hEG, { className: "opacity-50" })), (h[17] = e))
          : (e = h[17]),
          (y = e))
      }
      return (
        h[18] !== i || h[19] !== v || h[20] !== f
          ? ((u =
              v &&
              (0, a.jsx)(c.A, {
                id: "restricted.aeon.attachedThread.activity",
                defaultMessage: "{status, select, loading {Loading} other {Working}}",
                values: { status: i ? "loading" : f },
              })),
            (h[18] = i),
            (h[19] = v),
            (h[20] = f),
            (h[21] = u))
          : (u = h[21]),
        h[22] !== n || h[23] !== u
          ? ((p = (0, a.jsx)("span", { id: n, className: "sr-only", children: u })),
            (h[22] = n),
            (h[23] = u),
            (h[24] = p))
          : (p = h[24]),
        h[25] !== y || h[26] !== p
          ? ((m = (0, a.jsxs)(a.Fragment, { children: [y, p] })), (h[25] = y), (h[26] = p), (h[27] = m))
          : (m = h[27]),
        m
      )
    }
    function n$(e) {
      let t,
        n,
        l,
        s = (0, r.c)(4),
        { id: o, threadId: d } = e
      return (0, eo.L7)((0, i.WT)(nA.u4, d))
        ? (s[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, a.jsx)(nj.N, { statusState: { type: "idle", unread: !0 } })), (s[0] = t))
            : (t = s[0]),
          s[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, a.jsx)(c.A, { id: "restricted.aeon.attachedThread.unread", defaultMessage: "Unread updates" })),
              (s[1] = n))
            : (n = s[1]),
          s[2] !== o
            ? ((l = (0, a.jsxs)(a.Fragment, {
                children: [t, (0, a.jsx)("span", { id: o, className: "sr-only", children: n })],
              })),
              (s[2] = o),
              (s[3] = l))
            : (l = s[3]),
          l)
        : null
    }
    function nB(e) {
      let t,
        n,
        i,
        l,
        s,
        d,
        u,
        c,
        p,
        m,
        h,
        f = (0, r.c)(32),
        { children: g, hostId: v, isVisible: y, parentConversationId: b, thread: I } = e,
        x = (0, ed.A)()
      f[0] !== v || f[1] !== b ? ((t = { hostId: v, threadId: b }), (f[0] = v), (f[1] = b), (f[2] = t)) : (t = f[2])
      let w = (0, o._U)(ep.pT, t),
        _ = I.environments?.length === 1 ? I.environments[0]?.environmentId : void 0
      if (f[3] !== _ || f[4] !== w) {
        let e = null == w ? null : new Set(w.map(nz))
        ;((n = null != _ && "managed" !== _ && null != e && !e.has("managed") && !(1 === e.size && e.has(_))),
          (f[3] = _),
          (f[4] = w),
          (f[5] = n))
      } else n = f[5]
      let A = n,
        j = y && A
      f[6] !== j ? ((i = { enabled: j }), (f[6] = j), (f[7] = i)) : (i = f[7])
      let { data: S } = (0, o._U)(n_.A$, I.environmentConfigId, i),
        k = A && null == I.environmentConfigId,
        M = y && k
      f[8] !== M ? ((l = { enabled: M }), (f[8] = M), (f[9] = l)) : (l = f[9])
      let { data: C, isLoading: T } = (0, o.Ul)(nb.cH, l)
      ;(f[10] !== M ? ((s = M && (0, nx.EV)()), (f[10] = M), (f[11] = s)) : (s = f[11]),
        f[12] !== s ? ((d = { enabled: s }), (f[12] = s), (f[13] = d)) : (d = f[13]))
      let { data: P } = (0, o.Ul)(nw.v, d),
        U = k && C?.environmentId === _
      f[14] !== P || f[15] !== _ || f[16] !== k
        ? ((u = k ? P?.find((e) => e.environmentId === _) : void 0), (f[14] = P), (f[15] = _), (f[16] = k), (f[17] = u))
        : (u = f[17])
      let E = u
      if (!A || (k && T) || (null == S && !U && null == E)) return g
      f[18] !== E?.displayName || f[19] !== S?.name || f[20] !== x || f[21] !== U
        ? ((c = U
            ? x.formatMessage({
                id: "restricted.aeon.attachedThread.localEnvironment",
                defaultMessage: "Environment: This computer",
              })
            : x.formatMessage(
                { id: "restricted.aeon.attachedThread.environment", defaultMessage: "Environment: {environment}" },
                { environment: S?.name ?? E?.displayName },
              )),
          (f[18] = E?.displayName),
          (f[19] = S?.name),
          (f[20] = x),
          (f[21] = U),
          (f[22] = c))
        : (c = f[22])
      let O = c
      return (
        f[23] !== S || f[24] !== U
          ? ((p = null != S || U ? (0, a.jsx)(eM.VhP, {}) : (0, a.jsx)(eM.cfl, {})),
            (f[23] = S),
            (f[24] = U),
            (f[25] = p))
          : (p = f[25]),
        f[26] !== O || f[27] !== p
          ? ((m = (0, a.jsx)("span", {
              className: "inline-flex shrink-0",
              role: "img",
              "aria-label": O,
              title: "",
              children: p,
            })),
            (f[26] = O),
            (f[27] = p),
            (f[28] = m))
          : (m = f[28]),
        f[29] !== O || f[30] !== m
          ? ((h = (0, a.jsx)(tV.m, { content: O, children: m })), (f[29] = O), (f[30] = m), (f[31] = h))
          : (h = f[31]),
        h
      )
    }
    function nz(e) {
      return e.environmentId
    }
    var nW = n("wnqq"),
      nK = n("SCzD"),
      nY = n("RU3e"),
      nH = n("ujF3")
    class nV {
      scope
      controller
      runtime = new nH.OrbitPrewarmRuntime(void 0)
      accountId
      userId
      connected = !1
      timer
      constructor(e, t) {
        ;((this.scope = e),
          (this.controller = t),
          (this.accountId = e.get(v.chatGptAuthenticatedAccountId$)),
          (this.userId = e.get(v.chatGptAuthenticatedUserId$)))
      }
      connect() {
        this.connected = !0
        let e = this.scope.watch(({ get: e }) => {
            ;(e(nY.$O), e(v.chatGptAuthenticatedAccountId$), e(v.chatGptAuthenticatedUserId$), this.refresh())
          }),
          t = this.controller.services.composer.state.subscribe(this.refresh)
        return (
          document.addEventListener("visibilitychange", this.refresh),
          () => {
            ;((this.connected = !1),
              clearTimeout(this.timer),
              e(),
              t(),
              document.removeEventListener("visibilitychange", this.refresh))
          }
        )
      }
      dispose() {
        ;((this.connected = !1), clearTimeout(this.timer), this.runtime.dispose())
      }
      refresh = () => {
        if (
          (clearTimeout(this.timer),
          !this.connected ||
            "hidden" === document.visibilityState ||
            !0 !== this.scope.get(nY.$O) ||
            !(0, v.MI)(this.scope, { accountId: this.accountId, userId: this.userId }))
        )
          return
        let { roomId: e, services: t } = this.controller,
          n = t.composer.state.getSnapshot(),
          a = !!n.drafts.get(e)?.text.trim() || n.uploads.some((t) => t.roomId === e),
          r = this.runtime.refresh(this.scope, e, { hasDraft: a })
        a && (this.timer = setTimeout(this.refresh, Math.min(r ?? 3e4, 0x7fffffff)))
      }
    }
    var nJ = n("Nxsk"),
      nZ = n("jQrl"),
      nQ = n("hL9c"),
      nX = n("JlHl"),
      n0 = n("p1kG")
    let n1 = (0, eb._)(
      async () =>
        (
          await Promise.all([
            n.e(990214),
            n.e(160267),
            n.e(869590),
            n.e(410220),
            n.e(256148),
            n.e(957440),
            n.e(85416),
            n.e(158400),
            n.e(821284),
            n.e(133453),
            n.e(416871),
            n.e(388937),
            n.e(886895),
            n.e(26681),
            n.e(666723),
            n.e(35260),
            n.e(984894),
          ]).then(() => n("wzvp"))
        ).ImagePreviewOverlay,
      { errorFallback: n0.q },
    )
    function n2(e) {
      let t,
        n = (0, r.c)(8),
        { uploads: i, onRetry: l, onRemove: s, renderImagePreview: d } = e,
        c = (0, o.Ul)(nJ.eU),
        p = (0, o.Ul)(nJ.XF),
        m = (0, o.Ul)(nJ.dc)
      if (n[0] !== m || n[1] !== p || n[2] !== s || n[3] !== l || n[4] !== c || n[5] !== d || n[6] !== i) {
        let e = [...i]
        for (let t of c) {
          if (null != t.imageName) continue
          let n = p.indexOf(t.requestId),
            a = e.findIndex((e) => {
              if (!("context" in e) || null == e.context) return !1
              let t = p.indexOf(m[e.context.id])
              return -1 === t || t > n
            })
          e.splice(-1 === a ? e.length : a, 0, t)
        }
        ;((t = (0, a.jsx)(a.Fragment, {
          children: e.map((e) =>
            "requestId" in e
              ? (0, a.jsx)(nX.N, { captures: [e] }, e.requestId)
              : e.context && "failed" !== e.status
                ? (0, a.jsx)(u.Fragment, { children: e.context.renderPreview(() => s(e.id)) }, e.id)
                : e.previewUrl && "failed" !== e.status
                  ? (0, a.jsx)(
                      nQ.x,
                      {
                        src: e.previewUrl,
                        filename: e.name,
                        alt: e.name,
                        variant: "composer",
                        previewOverlay: n1,
                        previewItems: [
                          {
                            src: e.previewUrl,
                            renderOverlay: d ? (t) => d({ ...t, source: e }) : void 0,
                            alt: e.name,
                            overlayImage: {
                              src: e.previewUrl,
                              attachmentSrc: e.previewUrl,
                              alt: e.name,
                              title: e.name,
                              downloadFilename: e.name,
                              readOnly: !0,
                              contextMenuEnabled: !1,
                            },
                          },
                        ],
                        loading: "complete" !== e.status,
                        loadingPercentage: "uploading" === e.status ? e.progress : void 0,
                        onRemove: () => s(e.id),
                      },
                      e.id,
                    )
                  : (0, a.jsx)(
                      nZ.m,
                      {
                        filename: e.name,
                        layout: "tile",
                        subtitle:
                          "complete" !== e.status
                            ? (0, a.jsx)(n3, {
                                status: "failed" === e.status ? "error" : "uploading",
                                errorMessage: "failed" === e.status ? e.error : void 0,
                                onRetry: "failed" === e.status ? () => l(e.id) : void 0,
                              })
                            : void 0,
                        onRemove: () => s(e.id),
                      },
                      e.id,
                    ),
          ),
        })),
          (n[0] = m),
          (n[1] = p),
          (n[2] = s),
          (n[3] = l),
          (n[4] = c),
          (n[5] = d),
          (n[6] = i),
          (n[7] = t))
      } else t = n[7]
      return t
    }
    function n3(e) {
      let t = (0, r.c)(9),
        { status: n, errorMessage: i, onRetry: l } = e,
        s = (0, ed.A)()
      switch (n) {
        case "uploading": {
          let e
          return (
            t[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, a.jsxs)(
                  "span",
                  {
                    className: "flex shrink-0 items-center gap-1 text-tertiary",
                    children: [
                      (0, a.jsx)(w.y, { className: "icon-2xs" }),
                      (0, a.jsx)(c.A, {
                        id: "chatgptConversations.composer.uploadingAttachment",
                        defaultMessage: "Uploading",
                      }),
                    ],
                  },
                  "uploading",
                )),
                (t[0] = e))
              : (e = t[0]),
            e
          )
        }
        case "error": {
          let e, n, r
          return (
            t[1] !== i
              ? ((e = (0, a.jsx)("span", {
                  role: "alert",
                  className: "pointer-events-auto line-clamp-3 text-center text-chart-red",
                  title: i,
                  children: i,
                })),
                (t[1] = i),
                (t[2] = e))
              : (e = t[2]),
            t[3] !== s || t[4] !== l
              ? ((n =
                  l &&
                  (0, a.jsx)(b.$, {
                    className: "pointer-events-auto",
                    type: "button",
                    size: "compact",
                    color: "ghost",
                    title: s.formatMessage({ id: "composer.fileAttachment.retryHint", defaultMessage: "Retry upload" }),
                    onClick: l,
                    children: (0, a.jsx)(c.A, { id: "composer.fileAttachment.retry", defaultMessage: "Retry" }),
                  })),
                (t[3] = s),
                (t[4] = l),
                (t[5] = n))
              : (n = t[5]),
            t[6] !== e || t[7] !== n
              ? ((r = (0, a.jsxs)(
                  "span",
                  { className: "flex flex-col items-center gap-2", children: [e, n] },
                  "error",
                )),
                (t[6] = e),
                (t[7] = n),
                (t[8] = r))
              : (r = t[8]),
            r
          )
        }
      }
    }
    var n4 = n("k3jg"),
      n5 = n("wLjW"),
      n6 = n("ls28"),
      n7 = n("TEkT")
    function n9(e) {
      let t,
        n,
        i,
        l,
        s,
        o,
        d,
        u,
        p = (0, r.c)(19),
        { action: m, onAction: h } = e,
        f = "pricing" === m.kind
      return (
        p[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)("div", {
              className: "grid size-10 shrink-0 place-items-center rounded-xl bg-surface",
              children: (0, a.jsx)(eR.I, { className: "text-tip", asset: n6.i }),
            })),
            (p[0] = t))
          : (t = p[0]),
        p[1] !== f
          ? ((n = (0, a.jsx)("div", {
              className: "text-sm/5 font-medium",
              children: f
                ? (0, a.jsx)(c.A, { id: "orbit.throughputNotice.proTitle", defaultMessage: "ChatGPT Pro" })
                : (0, a.jsx)(c.A, {
                    id: "orbit.throughputNotice.businessPremiumTitle",
                    defaultMessage: "Business Premium",
                  }),
            })),
            (p[1] = f),
            (p[2] = n))
          : (n = p[2]),
        p[3] !== f
          ? ((i = (0, a.jsx)("div", {
              className: "-mt-0.5 text-xs/4.5 text-secondary",
              children: f
                ? (0, a.jsx)(c.A, {
                    id: "orbit.throughputNotice.moreActivityWithDots",
                    defaultMessage: "More activity with {dots}",
                    values: { dots: "dots" },
                  })
                : (0, a.jsx)(c.A, {
                    id: "orbit.throughputNotice.businessIncreasedUsage",
                    defaultMessage: "Increased usage",
                  }),
            })),
            (p[3] = f),
            (p[4] = i))
          : (i = p[4]),
        p[5] !== n || p[6] !== i
          ? ((l = (0, a.jsxs)("div", {
              className: "flex min-w-0 items-center gap-2",
              children: [t, (0, a.jsxs)("div", { className: "min-w-0 pe-1.5 wrap-anywhere", children: [n, i] })],
            })),
            (p[5] = n),
            (p[6] = i),
            (p[7] = l))
          : (l = p[7]),
        p[8] !== m.kind || p[9] !== m.label
          ? ((s = "pricing" === m.kind ? m.label : (0, a.jsx)(n8, { kind: m.kind })),
            (p[8] = m.kind),
            (p[9] = m.label),
            (p[10] = s))
          : (s = p[10]),
        p[11] !== s
          ? ((o = (0, a.jsx)("span", { className: "text-sm/5 wrap-anywhere whitespace-normal", children: s })),
            (p[11] = s),
            (p[12] = o))
          : (o = p[12]),
        p[13] !== h || p[14] !== o
          ? ((d = (0, a.jsx)(b.$, {
              className:
                "min-h-8 w-full justify-center rounded-xl bg-surface px-2 py-1.25 hover:bg-secondary-ghost-hover",
              unstyled: !0,
              onClick: h,
              children: o,
            })),
            (p[13] = h),
            (p[14] = o),
            (p[15] = d))
          : (d = p[15]),
        p[16] !== l || p[17] !== d
          ? ((u = (0, a.jsxs)(n7.l, {
              embedded: !0,
              className:
                "mt-1 w-fit max-w-80 min-w-50 gap-2.5 rounded-[calc(var(--radius-xl)+var(--spacing)*2)] bg-secondary-soft p-2 select-none",
              children: [l, d],
            })),
            (p[16] = l),
            (p[17] = d),
            (p[18] = u))
          : (u = p[18]),
        u
      )
    }
    function n8(e) {
      let t = (0, r.c)(2),
        { kind: n } = e
      switch (n) {
        case "request": {
          let e
          return (
            t[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, a.jsx)(c.A, {
                  id: "orbit.throughputNotice.requestUpgrade",
                  defaultMessage: "Request upgrade",
                })),
                (t[0] = e))
              : (e = t[0]),
            e
          )
        }
        case "manage-usage": {
          let e
          return (
            t[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, a.jsx)(c.A, { id: "orbit.throughputNotice.businessUpgrade", defaultMessage: "Upgrade" })),
                (t[1] = e))
              : (e = t[1]),
            e
          )
        }
      }
    }
    var ae = n("h6ff")
    function at(e) {
      return !e.deletedAt && "system" !== e.role
    }
    function an(e) {
      let t,
        n,
        i,
        l = (0, r.c)(7),
        { message: s } = e,
        { dotLimitNoticeId: d } = (0, o.gh)(tz).value
      if (d !== s.id) return null
      l[0] !== s.messageMetadata
        ? ((t = (function (e) {
            if (e?.server_notice !== "orbit_daily_limit") return null
            let t = ae.$4.safeParse(e.dot_action)
            return t.success &&
              "upgrade_dots" === t.data.id &&
              "get_pro" === t.data.action_v2.action_enum &&
              t.data.text?.trim()
              ? t.data.text
              : null
          })(s.messageMetadata)),
          (l[0] = s.messageMetadata),
          (l[1] = t))
        : (t = l[1])
      let u = t,
        c = null != u
      return (
        l[2] !== u
          ? ((n = (e, t) => {
              let n =
                null == e
                  ? null
                  : "request" === e.kind
                    ? { kind: "request" }
                    : "pricingPlan" in e
                      ? null == u
                        ? null
                        : { kind: "pricing", label: u }
                      : { kind: "manage-usage" }
              return null == n
                ? null
                : (0, a.jsx)("div", {
                    "data-markdown-copy": "exclude",
                    children: (0, a.jsx)(n9, { action: n, onAction: t }),
                  })
            }),
            (l[2] = u),
            (l[3] = n))
          : (n = l[3]),
        l[4] !== c || l[5] !== n
          ? ((i = (0, a.jsx)(n5.Y, { source: "dot_throughput_notice", hasPersonalOffer: c, children: n })),
            (l[4] = c),
            (l[5] = n),
            (l[6] = i))
          : (i = l[6]),
        i
      )
    }
    var aa = n("ZHHN"),
      ar = n("vRMv"),
      ai = n("bSKm"),
      al = n("DlO4"),
      as = n("eHJT"),
      ao = n("zPtR"),
      ad = n("ETwP"),
      au = n("ylgz"),
      ac = n("osar"),
      ap = n("ddzD"),
      am = n("LulU"),
      ah = n("enVv"),
      af = n("v5fl"),
      ag = n("zdsX"),
      av = n("UxN3"),
      ay = n("xqnZ")
    function ab(e) {
      let t,
        n,
        l,
        s,
        d,
        c,
        p,
        m,
        h,
        f,
        g,
        v,
        y,
        b,
        I,
        x,
        w,
        _,
        A = (0, r.c)(61),
        { conversationId: j, submit: S, disabled: k, allowEmpty: M, onSubmitted: C } = e,
        T = void 0 !== k && k,
        U = void 0 !== M && M,
        E = (0, i.gh)(P.GD),
        R = (0, ed.A)()
      A[0] !== j || A[1] !== E.value.orbitId
        ? ((t = { dotId: E.value.orbitId, conversationId: j }), (A[0] = j), (A[1] = E.value.orbitId), (A[2] = t))
        : (t = A[2])
      let N = (0, eo.L7)((0, i.WT)(tj.ZZ, t)),
        D = (0, o._U)(e0.Fw, j),
        L = (0, o.Ul)(P.Rj),
        [q] = (0, u.useState)(ax)
      ;(A[3] !== q ? ((n = () => q.destroy()), (A[3] = q), (A[4] = n)) : (n = A[4]), (0, ay.fP)(n, q))
      let G = (0, af.lD)(q, aI, "document")
      A[5] !== q
        ? ((l = {
            composerController: q,
            composerLayoutMode: "auto-single-line",
            hasVisibleAttachments: !1,
            isVoiceLayoutActive: !1,
          }),
          (A[5] = q),
          (A[6] = l))
        : (l = A[6])
      let {
          layout: F,
          isComposing: $,
          shouldUseSingleLineComposer: B,
          setComposerWidthMeasureRef: z,
          onCompositionStateChange: W,
          onSingleLineOverflowChange: K,
        } = (0, ag.T)(l),
        Y = T || D || L,
        H = !Y && (G || U) && !$
      A[7] !== U ||
      A[8] !== q ||
      A[9] !== j ||
      A[10] !== T ||
      A[11] !== R ||
      A[12] !== $ ||
      A[13] !== C ||
      A[14] !== E ||
      A[15] !== S
        ? ((s = async () => {
            let e = q.getText().trim()
            if (!(T || E.get(e0.Fw, j) || E.get(P.Rj)) && !$ && (e || U)) {
              try {
                if (await S(e)) return void C()
              } catch (e) {
                if (e instanceof DOMException && "AbortError" === e.name) return
              }
              E.get(eI.Id).danger(
                R.formatMessage({
                  id: "restricted.aeonMessaging.roomUi.sendMessageFailed",
                  defaultMessage: "Couldn\u2019t send this message",
                }),
                { errorAnalytics: { toastId: "orbit.imageEdit.sendFailed" } },
              )
            }
          }),
          (A[7] = U),
          (A[8] = q),
          (A[9] = j),
          (A[10] = T),
          (A[11] = R),
          (A[12] = $),
          (A[13] = C),
          (A[14] = E),
          (A[15] = S),
          (A[16] = s))
        : (s = A[16])
      let V = s
      A[17] !== R
        ? ((d = R.formatMessage({ id: "composer.submitButtonTooltip.send", defaultMessage: "Send" })),
          (A[17] = R),
          (A[18] = d))
        : (d = A[18])
      let J = d
      ;(A[19] !== N
        ? ((c = (function (e) {
            if (null == e) return
            let t = (0, tx.cZ)(e)
            return {
              "--color-background-composer-primary": t.background,
              "--color-text-composer-primary": t.foreground,
            }
          })(N)),
          (A[19] = N),
          (A[20] = c))
        : (c = A[20]),
        A[21] !== R
          ? ((p = R.formatMessage({ id: "images.history.editPrompt", defaultMessage: "Describe edits" })),
            (A[21] = R),
            (A[22] = p))
          : (p = A[22]),
        A[23] !== V ? ((m = () => void V()), (A[23] = V), (A[24] = m)) : (m = A[24]),
        A[25] !== H || A[26] !== q || A[27] !== W || A[28] !== K || A[29] !== B || A[30] !== m || A[31] !== p
          ? ((h = (0, a.jsx)(ay.kB, {
              className: "text-base",
              composerController: q,
              disableAutoFocus: !0,
              placeholder: p,
              singleLine: B,
              submitReady: H,
              onCompositionStateChange: W,
              onSingleLineOverflowChange: K,
              onSubmit: m,
            })),
            (A[25] = H),
            (A[26] = q),
            (A[27] = W),
            (A[28] = K),
            (A[29] = B),
            (A[30] = m),
            (A[31] = p),
            (A[32] = h))
          : (h = A[32]),
        A[33] !== F || A[34] !== h
          ? ((f = (0, a.jsx)(ac.r.Input, { layout: F, children: h })), (A[33] = F), (A[34] = h), (A[35] = f))
          : (f = A[35]),
        A[36] === Symbol.for("react.memo_cache_sentinel") ? ((g = (0, a.jsx)(aw, {})), (A[36] = g)) : (g = A[36]))
      let Z = !H
      return (
        A[37] !== V ? ((v = () => void V()), (A[37] = V), (A[38] = v)) : (v = A[38]),
        A[39] !== J || A[40] !== Z || A[41] !== v
          ? ((y = (0, a.jsx)(ah.f, { Icon: eM.O2y, ariaLabel: J, tooltipContent: J, disabled: Z, onClick: v })),
            (A[39] = J),
            (A[40] = Z),
            (A[41] = v),
            (A[42] = y))
          : (y = A[42]),
        A[43] !== F || A[44] !== y
          ? ((b = (0, a.jsx)(ac.r.FooterControls, { layout: F, children: y })), (A[43] = F), (A[44] = y), (A[45] = b))
          : (b = A[45]),
        A[46] !== F || A[47] !== f || A[48] !== b
          ? ((I = (0, a.jsx)(ac.r.AdaptiveFooter, { layout: F, input: f, leadingControls: g, trailingControls: b })),
            (A[46] = F),
            (A[47] = f),
            (A[48] = b),
            (A[49] = I))
          : (I = A[49]),
        A[50] !== F || A[51] !== z || A[52] !== I
          ? ((x = (0, a.jsx)(ac.r.Body, { ref: z, layout: F, children: I })),
            (A[50] = F),
            (A[51] = z),
            (A[52] = I),
            (A[53] = x))
          : (x = A[53]),
        A[54] !== Y || A[55] !== F || A[56] !== x
          ? ((w = (0, a.jsx)(ac.r, { inert: Y, layout: F, children: x })),
            (A[54] = Y),
            (A[55] = F),
            (A[56] = x),
            (A[57] = w))
          : (w = A[57]),
        A[58] !== w || A[59] !== c
          ? ((_ = (0, a.jsx)("div", { className: O.Aj, style: c, "data-image-preview-composer": !0, children: w })),
            (A[58] = w),
            (A[59] = c),
            (A[60] = _))
          : (_ = A[60]),
        _
      )
    }
    function aI(e) {
      return e.getText().trim().length > 0
    }
    function ax() {
      return (0, ay.Sr)("", {
        defaultTextKind: "prompt",
        enableFileMentions: !1,
        enableSkillMentions: !1,
        enableSlashCommands: !1,
        enterBehavior: "enter",
        plainTextMode: !0,
      })
    }
    function aw() {
      let e,
        t,
        n,
        i,
        l = (0, r.c)(8),
        s = (0, ed.A)()
      l[0] !== s
        ? ((e = s.formatMessage({ id: "orbit.imageEdit.attachmentsDisabled", defaultMessage: "Attachments disabled" })),
          (l[0] = s),
          (l[1] = e))
        : (e = l[1])
      let o = e
      return (
        l[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)(av.b5, { className: "text-default", icon: { 16: eM.D8j, 20: eM.ssU } })), (l[2] = t))
          : (t = l[2]),
        l[3] !== o
          ? ((n = (0, a.jsx)(b.$, {
              "aria-disabled": !0,
              "aria-label": o,
              color: "ghost",
              size: "composer",
              uniform: !0,
              onMouseDown: a_,
              children: t,
            })),
            (l[3] = o),
            (l[4] = n))
          : (n = l[4]),
        l[5] !== o || l[6] !== n
          ? ((i = (0, a.jsx)(tV.m, { content: o, sideOffset: 4, children: n })), (l[5] = o), (l[6] = n), (l[7] = i))
          : (i = l[7]),
        i
      )
    }
    function a_(e) {
      return e.preventDefault()
    }
    let aA = (0, eb._)(
      async () =>
        (
          await Promise.all([
            n.e(990214),
            n.e(160267),
            n.e(869590),
            n.e(410220),
            n.e(256148),
            n.e(957440),
            n.e(85416),
            n.e(158400),
            n.e(821284),
            n.e(133453),
            n.e(416871),
            n.e(388937),
            n.e(886895),
            n.e(26681),
            n.e(666723),
            n.e(35260),
            n.e(984894),
          ]).then(() => n("wzvp"))
        ).ImagePreviewOverlay,
      { errorFallback: n0.q },
    )
    function aj(e) {
      let t,
        n,
        i,
        l,
        s,
        d,
        u,
        c = (0, r.c)(20)
      c[0] !== e
        ? (({ source: i, conversationId: t, submit: l, ...n } = e),
          (c[0] = e),
          (c[1] = t),
          (c[2] = n),
          (c[3] = i),
          (c[4] = l))
        : ((t = c[1]), (n = c[2]), (i = c[3]), (l = c[4]))
      let p = (0, tp.Ou)("4161245824")
      c[5] !== p ? ((s = p.get("dots_image_overlay_editing_enabled", !1)), (c[5] = p), (c[6] = s)) : (s = c[6])
      let m = s,
        h = (0, o._U)(e0.Fw, t),
        f = (0, o.Ul)(P.Rj),
        g = "roomId" in i ? "complete" === i.status : "file" === i.type && !!i.fileId && !i.isLoading,
        v = "roomId" in i ? i.mimeType : i.mime
      c[7] !== i.name || c[8] !== v
        ? ((d = (0, ap.R)({ mimeType: v, isAnimated: i.name.toLowerCase().endsWith(".gif") })),
          (c[7] = i.name),
          (c[8] = v),
          (c[9] = d))
        : (d = c[9])
      let { canEdit: y } = d
      return (
        c[10] !== f ||
        c[11] !== y ||
        c[12] !== t ||
        c[13] !== m ||
        c[14] !== n ||
        c[15] !== g ||
        c[16] !== h ||
        c[17] !== i ||
        c[18] !== l
          ? ((u =
              m && g && y && !h && !f
                ? (0, a.jsx)(
                    aS,
                    { ...n, source: i, conversationId: t, submit: l },
                    "roomId" in i ? i.id : i.attachmentId || i.fileId,
                  )
                : (0, a.jsx)(aA, { ...n, image: { ...n.image, editInOverlay: !1 } })),
            (c[10] = f),
            (c[11] = y),
            (c[12] = t),
            (c[13] = m),
            (c[14] = n),
            (c[15] = g),
            (c[16] = h),
            (c[17] = i),
            (c[18] = l),
            (c[19] = u))
          : (u = c[19]),
        u
      )
    }
    function aS(e) {
      let t,
        n,
        i,
        l,
        s,
        d,
        c,
        p,
        m,
        h,
        f,
        g,
        v,
        y,
        b,
        I,
        x,
        w,
        _ = (0, r.c)(43)
      _[0] !== e
        ? (({ image: n, source: l, conversationId: t, submit: s, ...i } = e),
          (_[0] = e),
          (_[1] = t),
          (_[2] = n),
          (_[3] = i),
          (_[4] = l),
          (_[5] = s))
        : ((t = _[1]), (n = _[2]), (i = _[3]), (l = _[4]), (s = _[5]))
      let A = (0, o.gh)(T.u),
        j = (0, o.gh)(t$.L9)
      _[6] !== j ? ((d = j.resolve(t$.CX)), (_[6] = j), (_[7] = d)) : (d = _[7])
      let S = d
      ;(_[8] !== S
        ? ((c = () => (
            S.set(!0),
            () => {
              S.set(!1)
            }
          )),
          (p = [S]),
          (_[8] = S),
          (_[9] = c),
          (_[10] = p))
        : ((c = _[9]), (p = _[10])),
        (0, u.useLayoutEffect)(c, p))
      let k = (0, ed.A)(),
        [M, C] = (0, u.useState)(!1),
        [P, U] = (0, u.useState)(!1),
        [E, O] = (0, u.useState)(!1),
        R = (0, u.useRef)(null),
        N = (0, u.useRef)(null)
      ;(_[11] === Symbol.for("react.memo_cache_sentinel")
        ? ((m = () => () => N.current?.abort()), (h = []), (_[11] = m), (_[12] = h))
        : ((m = _[11]), (h = _[12])),
        (0, u.useEffect)(m, h),
        _[13] !== n || _[14] !== A || _[15] !== l || _[16] !== s
          ? ((f = async (e, t, a, r, i) => {
              let o = await s(e, t, a, void 0 === i ? "edit" : i)
              return (
                o &&
                  (0, tc.yy)(A, ad.pE, {
                    ...r,
                    surface: "CHATGPT_IMAGEGEN_EDITOR_SURFACE_FULLSCREEN",
                    imageSource: "roomId" in l ? "uploaded" : n.imageEditAttribution?.imageSource,
                    editEntryPoint: "roomId" in l ? "composer" : "conversation",
                    device: (0, au.Xb)() ? "mobile" : "desktop",
                    metadata: { source: "dot" },
                  }),
                o
              )
            }),
            (_[13] = n),
            (_[14] = A),
            (_[15] = l),
            (_[16] = s),
            (_[17] = f))
          : (f = _[17]))
      let D = f
      _[18] === Symbol.for("react.memo_cache_sentinel")
        ? ((g = async (e, t) => {
            if (null != N.current) return !1
            let n = new AbortController()
            ;((N.current = n), O(!0))
            let a = null == t ? n.signal : AbortSignal.any([t, n.signal])
            return e(a)
              .then((e) => (a.throwIfAborted(), e))
              .finally(() => {
                n.signal.aborted || ((N.current = null), O(!1))
              })
          }),
          (_[18] = g))
        : (g = _[18])
      let L = g
      return (
        _[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (e) => {
              ;((R.current = e), U(e?.hasContent ?? !1))
            }),
            (_[19] = v))
          : (v = _[19]),
        _[20] !== E || _[21] !== M
          ? ((y = { active: M, onActiveChange: C, editorRef: v, isSubmitting: E, standaloneComposer: !1 }),
            (_[20] = E),
            (_[21] = M),
            (_[22] = y))
          : (y = _[22]),
        _[23] !== k || _[24] !== D
          ? ((b = (e, t) =>
              L(async (t) => {
                let n = null == e.maskSrc ? [] : [(0, am.bX)(e.maskSrc, "selection.png").file]
                return (
                  e.layoutPreviewSrc && n.push((0, am.bX)(e.layoutPreviewSrc, "layout-preview.png").file),
                  D(
                    null == e.maskSrc
                      ? e.prompt
                      : k.formatMessage({
                          id: "imageSidePanel.removePrompt",
                          defaultMessage: "Remove the area marked in the second image from the first image",
                        }),
                    n,
                    t,
                    {
                      editMode: null == e.annotationCount ? (e.editMode ?? "transformation") : "annotation",
                      annotationCount: (0, ao.At)(e.annotationCount),
                    },
                  )
                )
              }, t)),
            (_[23] = k),
            (_[24] = D),
            (_[25] = b))
          : (b = _[25]),
        _[26] !== t ||
        _[27] !== P ||
        _[28] !== n ||
        _[29] !== k ||
        _[30] !== E ||
        _[31] !== M ||
        _[32] !== i ||
        _[33] !== D
          ? ((I = (e) =>
              (0, a.jsx)(ac.r.VisibleSurface, {
                visible: e,
                className: "px-6 pb-6",
                hidden: !e,
                "data-image-preview-composer": !0,
                children: (0, a.jsx)(ab, {
                  conversationId: t,
                  disabled: E,
                  allowEmpty: M && P,
                  submit: (e) =>
                    L(async (t) => {
                      if (!M) return D(e, [], t, { editMode: "transformation" })
                      let a = R.current
                      if (null == a || a.isReadOnly || (!e && !a.hasContent) || a.editor.getSnapshot().hasActiveGesture)
                        return !1
                      ;(a.commitComment(), a.editor.commitPendingTextEdit())
                      let r = a.editor.getSnapshot().effectiveDocument,
                        { createLocalMarkupPreview: i } = await (0, as.yO)(),
                        l = await i(n.attachmentSrc, r, t)
                      if (null == l)
                        throw Error(
                          k.formatMessage({
                            id: "imageMarkup.prepareError",
                            defaultMessage: "Could not prepare markup. Try again",
                          }),
                        )
                      return (
                        t.throwIfAborted(),
                        D(
                          [l.prompt, e].filter(aC).join("\n\n"),
                          [(0, am.bX)(l.src, "markup.png").file],
                          t,
                          {
                            editMode: r.objects.length > 0 ? "markup" : "transformation",
                            annotationCount: (0, ao.At)(r.objects.filter(aM).length),
                            markupObjectCount: (0, ao.At)(r.objects.filter(ak).length),
                          },
                          "markup",
                        )
                      )
                    }),
                  onSubmitted: i.onClose,
                }),
              })),
            (_[26] = t),
            (_[27] = P),
            (_[28] = n),
            (_[29] = k),
            (_[30] = E),
            (_[31] = M),
            (_[32] = i),
            (_[33] = D),
            (_[34] = I))
          : (I = _[34]),
        _[35] !== n || _[36] !== b || _[37] !== I || _[38] !== y
          ? ((x = { ...n, editInOverlay: !0, readOnly: !1, markupMode: y, onImageEditSubmit: b, renderComposer: I }),
            (_[35] = n),
            (_[36] = b),
            (_[37] = I),
            (_[38] = y),
            (_[39] = x))
          : (x = _[39]),
        _[40] !== i || _[41] !== x
          ? ((w = (0, a.jsx)(aA, { ...i, image: x })), (_[40] = i), (_[41] = x), (_[42] = w))
          : (w = _[42]),
        w
      )
    }
    function ak(e) {
      return "comment" !== e.kind && "eraser" !== e.kind
    }
    function aM(e) {
      return "comment" === e.kind
    }
    function aC(e) {
      return e.length > 0
    }
    var aT = n("bqVn"),
      aP = n("cJwP"),
      aU = n("dABh"),
      aE = n("KH0O"),
      aO = n("yM7r"),
      aR = n("C5tg")
    function aN(e) {
      let t,
        n,
        i,
        l,
        s,
        o = (0, r.c)(39),
        {
          client: d,
          elicitations: u,
          sendMessage: c,
          accountId: p,
          userId: m,
          hostId: h,
          roomId: f,
          orbitId: g,
          message: v,
          request: y,
          fallback: b,
        } = e
      if (null == y) return b ?? null
      if (
        o[0] !== p ||
        o[1] !== u ||
        o[2] !== b ||
        o[3] !== h ||
        o[4] !== v ||
        o[5] !== g ||
        o[6] !== y ||
        o[7] !== f ||
        o[8] !== c ||
        o[9] !== m
      ) {
        l = Symbol.for("react.early_return_sentinel")
        e: {
          if (((n = (0, aa.mD)(y)), n?.kind !== "browserAuth")) {
            let e, t
            o[14] !== y.request_id || o[15] !== y.thread_id
              ? ((e = JSON.stringify([y.thread_id, y.request_id])),
                (o[14] = y.request_id),
                (o[15] = y.thread_id),
                (o[16] = e))
              : (e = o[16])
            let n = null != b
            ;(o[17] !== u ||
            o[18] !== b ||
            o[19] !== v ||
            o[20] !== y ||
            o[21] !== f ||
            o[22] !== c ||
            o[23] !== e ||
            o[24] !== n
              ? ((t = (0, a.jsx)(
                  aR.c,
                  {
                    client: u,
                    sendMessage: c,
                    roomId: f,
                    messageId: v.id,
                    message: v,
                    request: y,
                    isMessageContent: n,
                    fallback: b,
                  },
                  e,
                )),
                (o[17] = u),
                (o[18] = b),
                (o[19] = v),
                (o[20] = y),
                (o[21] = f),
                (o[22] = c),
                (o[23] = e),
                (o[24] = n),
                (o[25] = t))
              : (t = o[25]),
              (l = t))
            break e
          }
          if (v.senderAeonId !== g) {
            l = b ?? null
            break e
          }
          ;((t = aO._), (i = JSON.stringify([p, m, h, y.thread_id, y.request_id, n.challengeId])))
        }
        ;((o[0] = p),
          (o[1] = u),
          (o[2] = b),
          (o[3] = h),
          (o[4] = v),
          (o[5] = g),
          (o[6] = y),
          (o[7] = f),
          (o[8] = c),
          (o[9] = m),
          (o[10] = t),
          (o[11] = n),
          (o[12] = i),
          (o[13] = l))
      } else ((t = o[10]), (n = o[11]), (i = o[12]), (l = o[13]))
      return l !== Symbol.for("react.early_return_sentinel")
        ? l
        : (o[26] !== t ||
          o[27] !== p ||
          o[28] !== d ||
          o[29] !== n ||
          o[30] !== u ||
          o[31] !== h ||
          o[32] !== v.id ||
          o[33] !== v.signInBrowser ||
          o[34] !== y ||
          o[35] !== f ||
          o[36] !== i ||
          o[37] !== m
            ? ((s = (0, a.jsx)(
                t,
                {
                  client: d,
                  elicitations: u,
                  accountId: p,
                  userId: m,
                  hostId: h,
                  roomId: f,
                  messageId: v.id,
                  request: y,
                  auth: n,
                  browser: v.signInBrowser,
                },
                i,
              )),
              (o[26] = t),
              (o[27] = p),
              (o[28] = d),
              (o[29] = n),
              (o[30] = u),
              (o[31] = h),
              (o[32] = v.id),
              (o[33] = v.signInBrowser),
              (o[34] = y),
              (o[35] = f),
              (o[36] = i),
              (o[37] = m),
              (o[38] = s))
            : (s = o[38]),
          s)
    }
    var aD = n("dJBt"),
      aL = n("NNZM")
    function aq(e) {
      let t,
        n = (0, r.c)(3),
        { active: i } = (0, o.gh)(t$.L9).value
      return (
        n[0] !== i || n[1] !== e
          ? ((t = i ? (0, a.jsx)(aL.Y, { ...e }) : null), (n[0] = i), (n[1] = e), (n[2] = t))
          : (t = n[2]),
        t
      )
    }
    function aG(e) {
      let t,
        n = (0, r.c)(6),
        { inputMessageId: i, isThoughtBalloon: l, performance: s, iconRef: d } = e,
        { active: c } = (0, o.gh)(t$.L9).value,
        p = (0, u.useRef)(l)
      return (
        n[0] !== c || n[1] !== d || n[2] !== i || n[3] !== l || n[4] !== s
          ? ((t = c
              ? (0, a.jsx)(
                  aL.H,
                  {
                    targetRef: d,
                    onFirstFrame: () => {
                      p.current = l
                    },
                    onPaint: () => s.workingEmojiRendered(i, p.current),
                  },
                  i,
                )
              : null),
            (n[0] = c),
            (n[1] = d),
            (n[2] = i),
            (n[3] = l),
            (n[4] = s),
            (n[5] = t))
          : (t = n[5]),
        t
      )
    }
    function aF(e) {
      let t,
        n = (0, r.c)(3),
        { messageId: i, performance: l } = e,
        { active: s } = (0, o.gh)(t$.L9).value
      return s
        ? (n[0] !== i || n[1] !== l
            ? ((t = (0, a.jsx)(aD.X, {
                onCommit: () => l.committed(i),
                onPaint: () => l.paintOpportunity(i),
                requireVisibleAtPaint: !0,
              })),
              (n[0] = i),
              (n[1] = l),
              (n[2] = t))
            : (t = n[2]),
          t)
        : null
    }
    function a$(e) {
      let t,
        n = (0, r.c)(3),
        { message: i, performance: l } = e,
        { active: s } = (0, o.gh)(t$.L9).value
      return s
        ? (n[0] !== i || n[1] !== l
            ? ((t = (0, a.jsx)(aD.X, { onPaint: () => l.reactionPaintOpportunity(i), requireVisibleAtPaint: !0 })),
              (n[0] = i),
              (n[1] = l),
              (n[2] = t))
            : (t = n[2]),
          t)
        : null
    }
    var aB = n("T1PX")
    let az = new WeakMap()
    function aW(e) {
      var t
      let n, a, r, i, l, s, o
      if (!e) return
      let d = e.closest(".message-row"),
        u = d?.parentElement
      if (!d || !u) return (e.setAttribute("aria-hidden", "false"), () => e.setAttribute("aria-hidden", "true"))
      let c =
        az.get(u) ??
        ((t = u),
        (r = new Map()),
        (i = !1),
        (s = new MutationObserver(
          (l = () => {
            i ||
              ((i = !0),
              queueMicrotask(() => {
                let e
                if (((i = !1), 0 !== r.size)) {
                  for (
                    let n = t.lastElementChild;
                    n &&
                    !(
                      n.classList.contains("message-row") &&
                      (!n.classList.contains("self") ||
                        (!n.hasAttribute("data-message-send-animating") && (e = r.get(n))))
                    );
                    n = n.previousElementSibling
                  );
                  ;(a !== e && (a?.setAttribute("aria-hidden", "true"), (a = e)),
                    e?.getAttribute("aria-hidden") === "true" && e.setAttribute("aria-hidden", "false"))
                }
              }))
          }),
        )).observe(t, { childList: !0 }),
        (o = { confirmed: r, schedule: l, observer: s }),
        az.set(t, o),
        o)
      return (
        c.confirmed.set(d, e),
        c.schedule(),
        d.hasAttribute("data-message-send-animating") &&
          (n = new MutationObserver(() => {
            d.hasAttribute("data-message-send-animating") || (n?.disconnect(), c.schedule())
          })).observe(d, { attributeFilter: ["data-message-send-animating"] }),
        () => {
          ;(n?.disconnect(),
            e.setAttribute("aria-hidden", "true"),
            c.confirmed.delete(d),
            0 === c.confirmed.size ? (c.observer.disconnect(), az.delete(u)) : c.schedule())
        }
      )
    }
    function aK(e) {
      let t,
        n,
        i,
        s,
        d,
        u,
        p,
        m = (0, r.c)(19),
        { receipts: h, message: f, deliveryUnconfirmed: g } = e,
        v = (0, o._U)(h.readAtMinute$, f.createdAt),
        y = (0, aB.I)(),
        b = "" === f.deliveryState && !(void 0 !== g && g),
        I = void 0 !== v
      if (!f.self || "user" !== f.role || f.deletedAt) return null
      let x = !y && "transition-[grid-template-rows,opacity,visibility] duration-400 ease-basic"
      m[0] !== x
        ? ((t = (0, l.A)(
            "receipt-yXjjdw",
            "pointer-events-none grid content-center overflow-hidden text-end text-xs leading-4 text-tertiary select-none",
            x,
          )),
          (m[0] = x),
          (m[1] = t))
        : (t = m[1])
      let w = b ? aW : void 0,
        _ = !y && "transition-[scale] duration-400 ease-basic"
      return (
        m[2] !== _
          ? ((n = (0, l.A)("content-xpbg4J", "origin-center px-4 pt-1", _)), (m[2] = _), (m[3] = n))
          : (n = m[3]),
        m[4] !== I
          ? ((i = !I && (0, a.jsx)(c.A, { id: "restricted.aeon.messaging.delivered", defaultMessage: "Delivered" })),
            (m[4] = I),
            (m[5] = i))
          : (i = m[5]),
        m[6] !== I || m[7] !== v
          ? ((s =
              I &&
              (null != v
                ? (0, a.jsx)(c.A, {
                    id: "restricted.aeon.messaging.readAt",
                    defaultMessage: "Read {time}",
                    values: { time: (0, a.jsx)(eS.ib, { value: v, hour: "numeric", minute: "2-digit" }, "time") },
                  })
                : (0, a.jsx)(c.A, { id: "restricted.aeon.messaging.read", defaultMessage: "Read" }))),
            (m[6] = I),
            (m[7] = v),
            (m[8] = s))
          : (s = m[8]),
        m[9] !== i || m[10] !== s
          ? ((d = (0, a.jsxs)("span", { className: "inline-block", children: [i, s] })),
            (m[9] = i),
            (m[10] = s),
            (m[11] = d))
          : (d = m[11]),
        m[12] !== n || m[13] !== d
          ? ((u = (0, a.jsx)("div", {
              className: "flex min-h-0 items-center justify-end",
              children: (0, a.jsx)("div", { className: n, children: d }),
            })),
            (m[12] = n),
            (m[13] = d),
            (m[14] = u))
          : (u = m[14]),
        m[15] !== u || m[16] !== t || m[17] !== w
          ? ((p = (0, a.jsx)("div", {
              className: t,
              ref: w,
              "aria-hidden": "true",
              "data-markdown-copy": "exclude",
              role: "status",
              children: u,
            })),
            (m[15] = u),
            (m[16] = t),
            (m[17] = w),
            (m[18] = p))
          : (p = m[18]),
        p
      )
    }
    var aY = n("gFV7"),
      aH = n("BCjz"),
      aV = n("gE5T"),
      aJ = n("FR7A"),
      aZ = n("sN9Y"),
      aQ = n("YyG6"),
      aX = n("nLCn"),
      a0 = n("y0hA"),
      a1 = n("SOIp"),
      a2 = n("PmYV")
    function a3(e) {
      let t,
        n,
        i,
        l,
        s,
        o,
        d,
        c,
        p,
        m,
        h,
        f,
        g,
        v,
        y,
        b = (0, r.c)(40),
        { message: I, messages: x, controller: w, prompt: _, capturePageContext: A } = e,
        { composer: j } = w.services,
        S = (0, a0.P)(x)
      b[0] !== j.state ? ((t = () => j.state.getSnapshot().unconfirmedSends), (b[0] = j.state), (b[1] = t)) : (t = b[1])
      let k = t,
        M = (0, u.useSyncExternalStore)(j.state.subscribe, k, k)
      b[2] !== I.messageMetadata
        ? ((n = (0, a2.IT)(I.messageMetadata)), (b[2] = I.messageMetadata), (b[3] = n))
        : (n = b[3])
      let C = n
      if (null == C || I.deletedAt) return null
      b[4] !== S ||
      b[5] !== I.id ||
      b[6] !== I.preview ||
      b[7] !== I.text ||
      b[8] !== _ ||
      b[9] !== C.options ||
      b[10] !== C.selected ||
      b[11] !== M
        ? ((o = S?.findLast(
            (e) => !e.deletedAt && e.replyTo?.messageId === I.id && null != (0, a2.EI)(e.messageMetadata),
          )),
          (s = null != C.selected),
          (f = M.find((e) => {
            let { request: t } = e
            return t.requestId === o?.requestId
          })),
          (l = aX.R9),
          (m = !0),
          (h = !1 === _ ? void 0 : (_ ?? (I.text || I.preview))),
          (i = a1.E),
          (d = I.text || I.preview),
          (c = C.options),
          (p = C.selected ?? (o?.deliveryState !== "failed" ? (0, a2.EI)(o?.messageMetadata) : void 0)),
          (b[4] = S),
          (b[5] = I.id),
          (b[6] = I.preview),
          (b[7] = I.text),
          (b[8] = _),
          (b[9] = C.options),
          (b[10] = C.selected),
          (b[11] = M),
          (b[12] = i),
          (b[13] = l),
          (b[14] = s),
          (b[15] = o),
          (b[16] = d),
          (b[17] = c),
          (b[18] = p),
          (b[19] = m),
          (b[20] = h),
          (b[21] = f))
        : ((i = b[12]),
          (l = b[13]),
          (s = b[14]),
          (o = b[15]),
          (d = b[16]),
          (c = b[17]),
          (p = b[18]),
          (m = b[19]),
          (h = b[20]),
          (f = b[21]))
      let T = s || (null != o && ("failed" !== o.deliveryState || null != f))
      return (
        b[22] !== A ||
        b[23] !== w.services.composer ||
        b[24] !== w.services.conversations ||
        b[25] !== I ||
        b[26] !== C.options
          ? ((g = async (e) => {
              let t = w.services.conversations.get(I.roomId).messages,
                n = t.find((e) => e.id === I.id) ?? I,
                a = (0, a2.IT)(n?.messageMetadata)
              if (
                null == a ||
                null != a.selected ||
                a.options[e] !== C.options[e] ||
                t.some(
                  (e) =>
                    e.replyTo?.messageId === I.id &&
                    null != (0, a2.EI)(e.messageMetadata) &&
                    "failed" !== e.deliveryState,
                )
              )
                return !1
              let r = w.services.composer.sendPrepared(I.roomId, {
                requestId: crypto.randomUUID(),
                text: a.options[e],
                createdAt: new Date().toISOString(),
                consumeDraft: !1,
                pageContext: A?.(),
                reply: { messageId: I.id, text: n.text, author: n.senderName },
                messageMetadata: { option_picker: { selection: e } },
              })
              return (await r?.delivery) ?? !1
            }),
            (b[22] = A),
            (b[23] = w.services.composer),
            (b[24] = w.services.conversations),
            (b[25] = I),
            (b[26] = C.options),
            (b[27] = g))
          : (g = b[27]),
        b[28] !== i || b[29] !== d || b[30] !== c || b[31] !== p || b[32] !== T || b[33] !== g
          ? ((v = (0, a.jsx)(i, { label: d, options: c, selected: p, disabled: T, onChoose: g })),
            (b[28] = i),
            (b[29] = d),
            (b[30] = c),
            (b[31] = p),
            (b[32] = T),
            (b[33] = g),
            (b[34] = v))
          : (v = b[34]),
        b[35] !== l || b[36] !== v || b[37] !== m || b[38] !== h
          ? ((y = (0, a.jsx)(l, { widePrompt: m, prompt: h, children: v })),
            (b[35] = l),
            (b[36] = v),
            (b[37] = m),
            (b[38] = h),
            (b[39] = y))
          : (y = b[39]),
        y
      )
    }
    var a4 = n("lA5q"),
      a5 = n("HVBu"),
      a6 = n.n(a5),
      a7 = n("lsky"),
      a9 = n("G4E3"),
      a8 = n("GwrJ"),
      re = n("GJ52"),
      rt = n("HRVs"),
      rn = n("ZjkF"),
      ra = n("V7Gd"),
      rr = n("TxRk"),
      ri = n("geXJ"),
      rl = n("pqpL"),
      rs = n("c9QS"),
      ro = n("v0rv"),
      rd = n("IQg5"),
      ru = n("QvXf"),
      rc = n("Ktjt"),
      rp = n("AXK1"),
      rm = n("ZOqs"),
      rh = n("sDfK")
    let rf = {
        [a4.Z5]: function (e) {
          let t,
            n,
            i = (0, r.c)(5),
            l = (0, u.useId)()
          return (
            i[0] !== l
              ? ((t = () => (e) => {
                  let { renderView: t } = e
                  return t({ editorKey: l })
                }),
                (i[0] = l),
                (i[1] = t))
              : (t = i[1]),
            i[2] !== e || i[3] !== t
              ? ((n = (0, a.jsx)(rd.WritingBlockDirectiveRenderer, {
                  ...e,
                  isStreaming: !1,
                  renderExtension: t,
                  testId: "orbit-writing-block",
                })),
                (i[2] = e),
                (i[3] = t),
                (i[4] = n))
              : (n = i[4]),
            n
          )
        },
        [rl.DE]: ri.Z,
      },
      rg = /^( {0,3}(?:[*+\u2022-]|\d{1,9}[.)]))([ \t][^\n]+?)?(?:\n|$)/,
      rv = [
        {
          extensions: [
            {
              name: "orbitBulletList",
              level: "block",
              start: (e) => {
                let t = /\n {0,3}\u2022(?:[ \t]|$)/m.exec(e)
                return null == t ? -1 : t.index + 1
              },
              tokenizer(e) {
                let t = this.lexer.options.tokenizer?.rules
                if (null == t || !rg.test(e)) return
                let n = new a7._F(this.lexer.options)
                return (
                  (n.lexer = this.lexer),
                  (n.rules = {
                    ...t,
                    block: { ...t.block, list: rg },
                    other: {
                      ...t.other,
                      nextBulletRegex: (e) =>
                        new RegExp(t.other.nextBulletRegex(e).source.replace("[*+-]", "[*+\u2022-]")),
                    },
                  }),
                  n.list(e)
                )
              },
            },
          ],
        },
      ]
    function ry(e) {
      let t,
        n,
        i,
        s,
        d,
        u,
        c,
        p,
        m,
        h,
        f,
        g = (0, r.c)(42),
        {
          conversationId: v,
          hostId: y,
          linkColor: b,
          isDotReply: I,
          showOnePasswordStatus: x,
          splitRichBlocks: w,
          retainedPageLinkSource: _,
          rowRef: A,
          text: j,
        } = e,
        S = void 0 !== I && I,
        k = void 0 !== x && x,
        M = void 0 !== w && w,
        C = (0, o._U)(y ?? ep.qX, v)
      g[0] !== v || g[1] !== C
        ? ((t = null == v ? null : { hostId: C, threadId: v }), (g[0] = v), (g[1] = C), (g[2] = t))
        : (t = g[2])
      let T = (0, o._U)(rp.K, t)
      g[3] === Symbol.for("react.memo_cache_sentinel") ? ((n = { name: "browser.in-app" }), (g[3] = n)) : (n = g[3])
      let P = (0, o._U)(eu.G, n).isCapable
      g[4] !== _
        ? ((i =
            null == _
              ? void 0
              : a6()(() => {
                  var e
                  let t, n
                  return (
                    (e = _),
                    (t = a7.JG.lex((0, re.h)(e).trimEnd()).findLast((e) => "space" !== e.type)),
                    (n = t?.type === "paragraph" && t.tokens?.length === 1 ? t.tokens[0] : null),
                    n?.type === "link" && "string" == typeof n.href && (0, a9.I0)(n.href)?.kind === "page"
                      ? n.href
                      : void 0
                  )
                })),
          (g[4] = _),
          (g[5] = i))
        : (i = g[5])
      let U = i,
        E = v ?? null
      g[6] !== C || g[7] !== P || g[8] !== k || g[9] !== E
        ? ((s = (0, rt.j$)({
            showOnePasswordStatus: k,
            conversationId: E,
            hostId: C,
            externalLinkAppearance: "underlined-text",
            isBrowserEnabled: P,
            openFileLinksInSidePanel: !1,
            pluginMentionPresentation: "text",
          })),
          (g[6] = C),
          (g[7] = P),
          (g[8] = k),
          (g[9] = E),
          (g[10] = s))
        : (s = g[10])
      let O = s
      g[11] !== O || g[12] !== v || g[13] !== U || g[14] !== C || g[15] !== P || g[16] !== S
        ? ((d = {
            ...ru.V,
            a: (e) => {
              let { href: t } = e
              if (null == t || (0, a9.I0)(t)?.kind !== "page" || (!S && t !== U?.()))
                return (0, a.jsx)(O, { ...e, href: S ? (0, rc.P)(t) : t })
              let n = (0, a.jsx)(ra.t, {
                href: t,
                title: e.title,
                appearance: "underlined-text",
                conversationId: v,
                originHostId: C,
                isBrowserEnabled: P,
                children: e.children,
              })
              return S
                ? (0, a.jsx)("span", {
                    "data-inline-mention-preserve-appearance": !0,
                    className:
                      "**:data-[appearance=inline-mention]:text-inherit **:data-[appearance=inline-mention]:underline-offset-2 **:data-[appearance=inline-mention]:[font:inherit] **:data-[appearance=inline-mention]:[text-decoration:underline]",
                    children: (0, a.jsx)(rs.P, {
                      href: t,
                      isUserMessage: !0,
                      routeThroughLinkBridge: !0,
                      fallback: n,
                      linkLabel: (0, rn.X)(e.children).trim(),
                    }),
                  })
                : n
            },
          }),
          (g[11] = O),
          (g[12] = v),
          (g[13] = U),
          (g[14] = C),
          (g[15] = P),
          (g[16] = S),
          (g[17] = d))
        : (d = g[17])
      let R = d,
        N = T && "[--cursor-interaction:pointer]",
        D = S && "[&_[data-markdown-copy=inline-code]]:inline-markdown"
      g[18] !== N || g[19] !== D
        ? ((u = (0, l.A)(
            "whitespace-normal [&_.contain-inline-size]:[contain:initial] [&>*:last-child]:mb-0 [&>ol:first-child]:mt-0 [&>ul:first-child]:mt-0",
            N,
            D,
          )),
          (g[18] = N),
          (g[19] = D),
          (g[20] = u))
        : (u = g[20])
      let L = T || S ? "currentColor" : b
      g[21] !== L
        ? ((c = { kind: "assistant-message", tone: "inherit", linkColor: L }), (g[21] = L), (g[22] = c))
        : (c = g[22])
      let q = j.includes("\u2022") ? rv : void 0
      return (
        g[23] !== S || g[24] !== A || g[25] !== M
          ? ((p = (e, t) =>
              M
                ? (function (e, t, n, r) {
                    let i = (e) =>
                      "code" === e.type
                        ? "codeBlock"
                        : "codexDirective" !== e.type
                          ? null
                          : e.name === a4.Z5
                            ? "writingBlock"
                            : n && e.name === ro.py
                              ? "visualization"
                              : e.name === rl.DE
                                ? "pagePreview"
                                : null
                    if (!e.some((e) => null != i(e))) return rb(e, t, r)
                    let l = []
                    for (let t of e) {
                      if ("space" === t.type) continue
                      let e = i(t) ?? "text",
                        n = l.at(-1)
                      "text" === e && n?.kind === "text" ? n.tokens.push(t) : l.push({ kind: e, tokens: [t] })
                    }
                    return [
                      (0, a.jsx)(
                        "div",
                        {
                          "data-orbit-message-parts": !0,
                          "data-markdown-copy": "contents",
                          children: l.map((e, n) =>
                            "text" !== e.kind
                              ? (0, a.jsx)(
                                  "div",
                                  {
                                    className:
                                      "codeBlock" === e.kind
                                        ? "w-fit max-w-full min-w-0 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0"
                                        : void 0,
                                    "data-orbit-message-block": e.kind,
                                    "data-markdown-copy": "contents",
                                    children: t(e.tokens),
                                  },
                                  n,
                                )
                              : (0, a.jsx)(
                                  "div",
                                  {
                                    className: `${rh.A.MarkdownRoot} message-bubble`,
                                    "data-orbit-message-text-part": !0,
                                    "data-markdown-copy": "contents",
                                    "data-markdown-text-style": "assistant-message",
                                    "data-markdown-text-tone": "inherit",
                                    children: rb(e.tokens, t, r),
                                  },
                                  n,
                                ),
                          ),
                        },
                        "orbit-message-parts",
                      ),
                    ]
                  })(e, t, S, A)
                : rb(e, t, A)),
            (g[23] = S),
            (g[24] = A),
            (g[25] = M),
            (g[26] = p))
          : (p = g[26]),
        g[27] !== S || g[28] !== j ? ((m = S ? (0, ro.qY)(j) : j), (g[27] = S), (g[28] = j), (g[29] = m)) : (m = g[29]),
        g[30] !== m ? ((h = (0, re.h)(m)), (g[30] = m), (g[31] = h)) : (h = g[31]),
        g[32] !== R ||
        g[33] !== v ||
        g[34] !== C ||
        g[35] !== S ||
        g[36] !== u ||
        g[37] !== c ||
        g[38] !== q ||
        g[39] !== p ||
        g[40] !== h
          ? ((f = (0, a.jsx)(rr.hG, {
              appearance: "underlined-text",
              children: (0, a.jsx)(a8.Markdown, {
                className: u,
                textStyle: c,
                conversationId: v,
                hostId: C,
                directives: rf,
                extensions: q,
                renderCodeBlocksImmediately: !0,
                renderInlineVisualizations: S,
                components: R,
                externalLinkAppearance: "underlined-text",
                pluginMentionPresentation: "text",
                renderRoot: p,
                children: h,
              }),
            })),
            (g[32] = R),
            (g[33] = v),
            (g[34] = C),
            (g[35] = S),
            (g[36] = u),
            (g[37] = c),
            (g[38] = q),
            (g[39] = p),
            (g[40] = h),
            (g[41] = f))
          : (f = g[41]),
        f
      )
    }
    function rb(e, t, n) {
      let r = t(e),
        i = (e) =>
          ["paragraph", "space", "text", "escape", "strong", "em", "del", "codespan", "br", "link"].includes(e.type) &&
          (!("tokens" in e) || e.tokens?.every(i) !== !1)
      return null != n && e.every(i)
        ? [
            (0, a.jsx)(
              rm.N,
              {
                className: `${rh.A.MarkdownRoot} [&>*:last-child]:mb-0`,
                text: e.map((e) => e.raw).join(""),
                "data-markdown-text-style": "assistant-message",
                "data-markdown-text-tone": "inherit",
                children: r.map((e) =>
                  (0, u.isValidElement)(e) && "p" === e.type
                    ? (0, u.cloneElement)(
                        e,
                        {},
                        (0, a.jsx)("span", { "data-fit-line": !0, children: e.props.children }),
                      )
                    : e,
                ),
              },
              "fitted-prose",
            ),
          ]
        : r
    }
    var rI = n("Eq07"),
      rx = n("CV1W"),
      rw = n("rijG"),
      r_ = n("NRIv"),
      rA = n("yJfM")
    function rj(e, t, n, r, i, l = !1) {
      let { hostId: s, threadId: o } = "string" == typeof r ? { hostId: void 0, threadId: r } : r,
        d = (0, aU.Sk)({ ...e, text: t }),
        u = l && e.senderAeonId === n,
        c = e.self ? void 0 : "var(--orbit-message-link-color, var(--link-primary-text-color))"
      return d !== t
        ? (0, a.jsx)(ry, {
            showOnePasswordStatus: u,
            rowRef: i,
            conversationId: o,
            hostId: s,
            linkColor: c,
            splitRichBlocks: !0,
            retainedPageLinkSource: d,
            text: d,
          })
        : "user" === e.role && (null == e.senderAeonId || e.senderAeonId === n)
          ? (0, a.jsx)(ry, {
              showOnePasswordStatus: u,
              rowRef: i,
              conversationId: o,
              hostId: s,
              linkColor: c,
              isDotReply: e.senderAeonId === n,
              splitRichBlocks: !0,
              retainedPageLinkSource: e.senderAeonId === n ? void 0 : t,
              text:
                e.senderAeonId === n
                  ? t
                  : (function (e) {
                      let t = (0, r_.hf)(e)
                      if (null == t) return e
                      let n = `
${rA.SJ}
${rA.dP}
`,
                        a = t.indexOf(n)
                      if (-1 === a) return e
                      let r = a + n.length,
                        i = t.indexOf("\n", r)
                      if (-1 === i) return e
                      try {
                        let n = JSON.parse(t.slice(r, i))
                        return Array.isArray(n) && n.length > 0 ? (0, r_.Dh)(e) : e
                      } catch {
                        return e
                      }
                    })(t),
            })
          : void 0
    }
    var rS = n("IgxH"),
      rk = n("c4s1"),
      rM = n("WzCE"),
      rC = n("rkZU")
    class rT {
      roomId
      data
      showOptionReplies$
      entries = new Map()
      messageIds = new Set()
      relations = new Map()
      aliases = new Map()
      resolvedRoots = new Map()
      displayedAliasIds = new Set()
      withdrawnOptimistic = new Set()
      verifiedIds = new Set()
      displayedRoots = new WeakMap()
      stopObservingMessages
      listeners = new Set()
      replyGroups = { rootMessageIds: new Map(), repliesByMessageId: new Map(), retainedParents: new Map() }
      uncertainReplyRoots = new Set()
      previousOptimisticIds = new Set()
      latestRoomMessageId
      roomMessageIds = new Set()
      hasCompleteTail = !1
      historyGeneration = 0
      oldestVerifiedId
      historyExhausted = !1
      constructor(e, t = new rC._(), n) {
        ;((this.roomId = e), (this.data = t), (this.showOptionReplies$ = n))
      }
      subscribe = (e) => {
        if ((this.listeners.add(e), null == this.stopObservingMessages)) {
          let e = () => this.publish(),
            t = this.data.subscribe(this.roomId, e),
            n = this.showOptionReplies$?.subscribe(e)
          ;((this.stopObservingMessages = () => {
            ;(t(), n?.())
          }),
            this.publish())
        }
        return () => {
          this.listeners.delete(e) && 0 === this.listeners.size && this.dispose()
        }
      }
      get(e) {
        return this.entry(this.rootOf(e)).snapshot
      }
      getMessage(e) {
        return this.data.message(this.roomId, this.canonical(e))
      }
      updateReactions(e) {
        ;(this.data.ingest(this.roomId, [e], "local"), this.publish())
      }
      getSnapshot = () => this.replyGroups
      getHistoryBackfill() {
        if (this.hasCompleteTail && this.oldestVerifiedId && !this.historyExhausted) {
          for (let [e, t] of this.replyGroups.repliesByMessageId)
            if (
              null == t &&
              this.roomMessageIds.has(e) &&
              this.canonical(e) === e &&
              !this.verifiedIds.has(e) &&
              !this.uncertainReplyRoots.has(e)
            )
              return { before: this.oldestVerifiedId, generation: this.historyGeneration }
        }
      }
      seed(e, t) {
        ;(this.data.transaction(() => {
          this.hasCompleteTail = t
          let n = new Set(),
            a = new Set()
          for (let { id: t, deliveryState: r } of e) (n.add(t), r && a.add(t))
          for (let t of ((this.roomMessageIds = n),
          (this.latestRoomMessageId = e.at(-1)?.id),
          this.previousOptimisticIds))
            n.has(t) || this.canonical(t) !== t || (this.messageIds.delete(t), this.withdrawnOptimistic.add(t))
          for (let t of ((this.previousOptimisticIds = a), e)) this.merge(t)
        }),
          this.publish())
      }
      invalidateHistory() {
        ;(this.historyGeneration++,
          this.verifiedIds.clear(),
          (this.oldestVerifiedId = void 0),
          (this.historyExhausted = !1),
          this.publish())
      }
      observeHistory() {
        let e = this.historyGeneration
        return (t, { before: n, after: a }) => {
          let r = e === this.historyGeneration
          for (let e of t) {
            if (e.roomId !== this.roomId) continue
            let t = r ? this.reconcileSendId(e.id, e.self ? e.requestId : void 0) : this.canonical(e.id)
            ;(r &&
              (this.withdrawnOptimistic.delete(t),
              this.recordRelationship(t, e.replyTo?.messageId, e.replyRootMessageId)),
              (e.deletedAt || this.data.message(this.roomId, t)?.deletedAt) && this.merge(e))
          }
          if (!r) return void this.publish()
          let i = n ?? a,
            l =
              (null != i && this.verifiedIds.has(i)) ||
              (this.verifiedIds.size > 0 && t.some((e) => this.verifiedIds.has(e.id)))
          if (null == i || l) {
            if (null != i || l) {
              if (null != n) {
                let e = t[0]?.id
                n === this.oldestVerifiedId && (null == e || e === n)
                  ? (this.historyExhausted = !0)
                  : null == e ||
                    e === n ||
                    this.verifiedIds.has(e) ||
                    ((this.oldestVerifiedId = e), (this.historyExhausted = !1))
              }
            } else (this.verifiedIds.clear(), (this.oldestVerifiedId = t[0]?.id), (this.historyExhausted = !1))
            for (let e of t) e.roomId === this.roomId && this.verifiedIds.add(e.id)
          }
          this.publish()
        }
      }
      remember(e) {
        let t = this.reconcileSendId(e.id, e.requestId)
        ;(this.withdrawnOptimistic.delete(t), this.recordRelationship(t, e.parentId), this.publish())
      }
      open(e) {
        this.messageIds.has(e.id) || this.merge(e)
        let t = this.rootOf(e.id)
        return (this.entry(t), this.publish(), t)
      }
      async loadOlder(e, t) {
        let n = this.rootOf(e),
          a = this.entry(n)
        if (a.loading || null === a.before || this.data.message(this.roomId, n)?.deliveryState) return
        let r = a.before
        ;((a.loading = !0), (a.error = !1), this.publish())
        try {
          let e = await t(n, r)
          for (let t of e.messages) {
            if (t.roomId !== this.roomId) continue
            t.deletedAt && t.id !== n && this.recordRelationship(t.id, void 0, n)
            let e = this.data.message(this.roomId, t.id)
            null == e || e.deletedAt || t.deletedAt
              ? this.merge(t)
              : (this.recordRelationship(t.id, t.replyTo?.messageId, t.replyRootMessageId), this.merge(e))
          }
          a.before = e.before === r ? null : e.before
        } catch {
          a.error = !0
        } finally {
          ;((a.loading = !1), this.publish())
        }
      }
      dispose() {
        ;(this.stopObservingMessages?.(), (this.stopObservingMessages = void 0), this.listeners.clear())
      }
      entry(e) {
        let t = this.entries.get(e)
        if (!t) {
          let n = this.getMessage(e)
          ;((t = {
            snapshot: {
              rootId: e,
              messages: n ? [n] : [],
              olderCursor: n?.deliveryState ? null : void 0,
              isLoadingOlder: !1,
              loadOlderError: !1,
            },
          }),
            this.entries.set(e, t))
        }
        return t
      }
      canonical(e) {
        let t = e,
          n = this.aliases.get(t)
        if (null == n) return t
        let a = new Set()
        for (; null != n && !a.has(t);) (a.add(t), (t = n), (n = this.aliases.get(t)))
        return t
      }
      rootOf(e) {
        let t,
          n = this.canonical(e)
        for (;;) {
          let e = this.resolvedRoots.get(n)
          if (null != e) {
            n = e
            break
          }
          let a = this.relations.get(n),
            r = a?.rootId ?? a?.parentId
          if (!r) break
          ;(t = t ?? new Set()).add(n)
          let i = this.canonical(r)
          if (t.has(i)) return n
          n = i
        }
        if (t) for (let e of t) this.resolvedRoots.set(e, n)
        return n
      }
      reconcileSendId(e, t) {
        let n = this.canonical(e)
        if (t && e !== t) {
          let e = this.canonical(t)
          if (e !== n) {
            let t = this.relations.get(e)
            ;(this.recordRelationship(n, t?.parentId, t?.rootId),
              this.aliases.set(e, n),
              this.resolvedRoots.clear(),
              this.messageIds.has(e) && this.displayedAliasIds.add(e),
              this.relations.delete(e),
              this.withdrawnOptimistic.delete(e))
          }
        }
        return n
      }
      recordRelationship(e, t, n) {
        if (t || n) {
          let a = this.relations.get(e),
            r = a?.parentId ?? t,
            i = n ?? a?.rootId
          ;(a?.parentId !== r || a?.rootId !== i) &&
            (this.relations.set(e, { parentId: r, rootId: i }), this.resolvedRoots.clear())
        }
      }
      merge(e) {
        if (e.roomId !== this.roomId) return
        let t = e.deliveryState ? this.canonical(e.id) : this.reconcileSendId(e.id, e.self ? e.requestId : void 0)
        if (
          (this.recordRelationship(t, e.replyTo?.messageId, e.replyRootMessageId),
          this.withdrawnOptimistic.delete(t),
          t === e.id && !e.deliveryState)
        )
          for (let e of this.displayedAliasIds)
            this.canonical(e) === t && (this.messageIds.delete(e), this.displayedAliasIds.delete(e))
        if (t === e.id) {
          let n = this.data.message(this.roomId, t)
          ;(this.messageIds.add(t), n !== e && this.data.ingest(this.roomId, [e], "history"))
        }
      }
      displayRoot(e, t) {
        if (e.id === t || this.canonical(e.id) !== t) return e
        let n = this.displayedRoots.get(e)
        if (n?.id === t) return n
        let a = { ...e, id: t }
        return (this.displayedRoots.set(e, a), a)
      }
      collectReplyIndicators() {
        let e = this.showOptionReplies$?.get() ?? !1,
          t = new Map()
        for (let e of this.displayedAliasIds) t.set(this.canonical(e), e)
        let n = this.latestRoomMessageId ? this.rootOf(this.latestRoomMessageId) : void 0,
          a = new Map()
        for (let r of ((this.uncertainReplyRoots = new Set()), this.relations.keys())) {
          if (this.withdrawnOptimistic.has(r)) continue
          let i = this.rootOf(r)
          if (i === r) continue
          let l = this.data.message(this.roomId, r),
            s = t.get(r)
          if (!l && null == s && i === n && this.verifiedIds.has(i) && !this.verifiedIds.has(r)) continue
          let o = l?.deliveryState
          if ("failed" === o) continue
          let d = a.get(i)
          void 0 === d && (d = this.hasCompleteTail && this.roomMessageIds.has(i) && this.verifiedIds.has(i) ? 0 : null)
          let u = l ?? (null == s ? void 0 : this.data.message(this.roomId, s)),
            c = null != u && (0, a2.HP)(u, e)
          ;("unknown" !== o || c || (this.uncertainReplyRoots.add(i), (d = null)),
            null != d && !l?.deletedAt && !c && d++,
            a.set(i, d))
        }
        for (let [e, n] of t) a.has(e) && a.set(n, a.get(e) ?? null)
        return a
      }
      hasSameReplyIndicators(e) {
        if (e.size !== this.replyGroups.repliesByMessageId.size) return !1
        for (let [t, n] of e) if (this.replyGroups.repliesByMessageId.get(t) !== n) return !1
        return !0
      }
      publish() {
        if (0 === this.relations.size && 0 === this.entries.size && 0 === this.displayedAliasIds.size) return
        let e = new Map()
        for (let t of this.messageIds) {
          let n = this.data.message(this.roomId, t)
          n && e.set(n.id, n)
        }
        let t = this.collectReplyIndicators(),
          n = new Map(),
          a = new Map(),
          r = new Map(),
          i = !1
        for (let t of e.values()) {
          let e = this.rootOf(t.id)
          t.id !== e && (a.set(t.id, e), (i = i || this.replyGroups.rootMessageIds.get(t.id) !== e))
          let l = t.replyTo?.messageId
          if (l) {
            let e = this.getMessage(l)
            e &&
              (e.deletedAt || (this.roomMessageIds.has(t.id) && !this.roomMessageIds.has(l))) &&
              (r.set(l, e), (i = i || this.replyGroups.retainedParents.get(l) !== e))
          }
          if (e !== t.id || this.entries.has(e)) {
            this.entry(e)
            let a = n.get(e) ?? []
            ;(a.push(this.displayRoot(t, e)), n.set(e, a))
          }
        }
        let l =
          i ||
          a.size !== this.replyGroups.rootMessageIds.size ||
          r.size !== this.replyGroups.retainedParents.size ||
          !this.hasSameReplyIndicators(t)
        for (let [e, i] of (l && (this.replyGroups = { rootMessageIds: a, repliesByMessageId: t, retainedParents: r }),
        this.entries)) {
          let t = this.rootOf(e)
          if (t !== e) {
            ;(this.entry(t), i.redirect !== t && ((i.redirect = t), (l = !0)))
            continue
          }
          let a = n.get(e) ?? [],
            r = this.data.message(this.roomId, e),
            s = r?.deliveryState ? null : i.before
          r && !a.includes(r) && a.push(r)
          let o =
            s !== i.snapshot.olderCursor ||
            !!i.loading !== i.snapshot.isLoadingOlder ||
            !!i.error !== i.snapshot.loadOlderError
          ;(!o && rP(a, i.snapshot.messages)) ||
            (a.sort((t, n) =>
              t.id === e
                ? n.id === e
                  ? 0
                  : -1
                : n.id === e
                  ? 1
                  : !!t.deliveryState != !!n.deliveryState
                    ? t.deliveryState
                      ? 1
                      : -1
                    : t.createdAt && n.createdAt
                      ? (0, rM.$)(t.createdAt, n.createdAt)
                      : 0,
            ),
            (o || !rP(a, i.snapshot.messages)) &&
              ((i.snapshot = {
                rootId: e,
                messages: a,
                olderCursor: s,
                isLoadingOlder: !!i.loading,
                loadOlderError: !!i.error,
              }),
              (l = !0)))
        }
        if (l) for (let e of this.listeners) e()
      }
    }
    function rP(e, t) {
      return e.length === t.length && e.every((e, n) => e === t[n])
    }
    var rU = n("EPo4"),
      rE = n("v9CB"),
      rO = n("GaA7"),
      rR = n("lh8E"),
      rN = n("SQbA"),
      rD = n("Lujp"),
      rL = n("MyoZ")
    function rq(e) {
      let t,
        n,
        i = (0, r.c)(16),
        { conversationId: l, attachment: s, resource: d } = e,
        u = "disabled" !== (0, o.Ul)(e5.chatGptConsumerLockdownAccountState$),
        c = !u
      i[0] !== c ? ((t = { enabled: c }), (i[0] = c), (i[1] = t)) : (t = i[1])
      let { data: p, isError: m } = (0, o._U)(rN.ry, d.projectId, t),
        h = URL.parse(s.publicUrl),
        f = null != h && ("/" !== h.pathname || "" !== h.search || "" !== h.hash)
      if (!u && (null == p || m || f)) {
        let e,
          t,
          n,
          r = f ? s.publicUrl : (d.preferredLiveUrl ?? s.publicUrl),
          o = s.title || s.publicUrl,
          u = s.title || s.publicUrl
        return (
          i[2] !== l || i[3] !== r
            ? ((e = (e) => {
                ;(e.preventDefault(),
                  (0, ey.E0)({ conversationId: l, href: r, initiator: "external_link", openTarget: "in-app-browser" }))
              }),
              (i[2] = l),
              (i[3] = r),
              (i[4] = e))
            : (e = i[4]),
          i[5] !== r || i[6] !== u || i[7] !== e
            ? ((t = (0, a.jsx)(rL.dQ, { "aria-label": u, href: r, initiator: "external_link", onClick: e })),
              (i[5] = r),
              (i[6] = u),
              (i[7] = e),
              (i[8] = t))
            : (t = i[8]),
          i[9] !== o || i[10] !== t
            ? ((n = (0, a.jsx)(rG, { title: o, action: t })), (i[9] = o), (i[10] = t), (i[11] = n))
            : (n = i[11]),
          n
        )
      }
      return (
        i[12] !== l || i[13] !== d || i[14] !== u
          ? ((n = (0, a.jsx)(rD.J, {
              Attachment: rG,
              preferNativePreview: !0,
              conversationId: l,
              resource: d,
              trackDeployment: !1,
              shouldBlockExternalEgress: u,
            })),
            (i[12] = l),
            (i[13] = d),
            (i[14] = u),
            (i[15] = n))
          : (n = i[15]),
        n
      )
    }
    function rG(e) {
      let t,
        n,
        i,
        l,
        s = (0, r.c)(7),
        { title: o, action: d, ref: u } = e
      return (
        s[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)(eR.I, { asset: rR.D })), (s[0] = t))
          : (t = s[0]),
        s[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, a.jsx)(c.A, { id: "orbit.messaging.attachment.site", defaultMessage: "Site" })), (s[1] = n))
          : (n = s[1]),
        s[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, a.jsx)(eM.uM3, { "aria-hidden": !0, className: "text-secondary" })), (s[2] = i))
          : (i = s[2]),
        s[3] !== d || s[4] !== u || s[5] !== o
          ? ((l = (0, a.jsx)(aX.K5, {
              ref: u,
              truncate: !0,
              icon: t,
              title: o,
              subtitle: n,
              primaryAction: d,
              trailing: i,
            })),
            (s[3] = d),
            (s[4] = u),
            (s[5] = o),
            (s[6] = l))
          : (l = s[6]),
        l
      )
    }
    var rF = n("rXNt")
    function r$(e) {
      let t,
        n,
        i = (0, r.c)(5),
        { message: l, showTimestamp: s } = e
      return "system" !== l.role && s
        ? (i[0] !== l.createdAt
            ? ((t = (0, a.jsx)(rF.P, { createdAt: l.createdAt })), (i[0] = l.createdAt), (i[1] = t))
            : (t = i[1]),
          i[2] !== l.createdAt || i[3] !== t
            ? ((n = (0, a.jsx)("div", {
                className: "timestamp-divider select-none",
                "data-markdown-copy": "exclude",
                children: (0, a.jsx)("time", { className: "block min-h-lh", dateTime: l.createdAt, children: t }),
              })),
              (i[2] = l.createdAt),
              (i[3] = t),
              (i[4] = n))
            : (n = i[4]),
          n)
        : null
    }
    var rB = n("agNe")
    n("eGD5")
    let rz = (0, eb._)(async () => (await n.e(192206).then(() => n("c4a2"))).OrbitMessageWidgetContent, {
        errorFallback: ({ accountId: e, widget: t }) => {
          let n = "item" in t ? (0, ef.U)(t.item.metadata, t.item.metadata.resolved_pineapple_uri) : null
          return (0, a.jsx)(aY.a, { accountId: e, connectorId: n?.connectorId ?? null, failed: !0 })
        },
      }),
      rW = (0, eb._)(async () => (await n.e(507710).then(() => n("JFdH"))).DotJobEmptyState),
      rK = (0, eb._)(async () => (await n.e(6780).then(() => n("tmP8"))).DotCustomizeBubble, {
        fallback: (e) => e.fallback,
        errorFallback: (e) => e.fallback,
      }),
      rY = (0, eb._)(
        async () =>
          (await Promise.all([n.e(352167), n.e(118555), n.e(167347), n.e(854919), n.e(745353)]).then(() => n("YQzo")))
            .ReplyReviewLinks,
      ),
      rH = (0, eb._)(
        async () =>
          (await Promise.all([n.e(352167), n.e(118555), n.e(167347), n.e(854919), n.e(290745)]).then(() => n("yhKz")))
            .OnboardingSlackSetup,
      ),
      rV = (0, eb._)(
        async () =>
          (await Promise.all([n.e(352167), n.e(118555), n.e(167347), n.e(854919), n.e(290745)]).then(() => n("yhKz")))
            .OnboardingProfileSetup,
      ),
      rJ = (0, o.T1)(T.u, (e) => ({
        unsent: new Map(),
        attachments: new es.q({
          max: 20,
          maxSize: 0xa000000,
          sizeCalculation: (e) => er()(e, ({ file: e }) => e.size),
        }),
        replyHandoffs: new es.q({ max: 20 }),
      })),
      rZ = (0, o.T1)(T.u, (e) => new Map()),
      rQ = (0, i.Q8)(T.u, (e, t, { get: n }) =>
        e.derived$(
          null,
          () => null != t && n(aJ.U, t.identity).data.roomMetadata(n, t.roomId)?.type === "DM" && n(E.JW, "1609804515"),
        ),
      )
    function rX(e) {
      let t,
        l,
        s,
        m,
        h,
        g,
        y,
        b,
        I,
        x,
        w,
        _,
        j,
        k,
        C,
        U,
        O,
        R,
        N,
        D,
        q,
        G,
        F,
        $,
        z,
        W,
        K,
        Y,
        H,
        V,
        J,
        Z,
        Q,
        X,
        ee,
        et,
        ea,
        er,
        ei,
        es,
        eu,
        ef,
        eg,
        eb,
        eA,
        eS,
        ek,
        eM,
        eC,
        eT,
        eP,
        eU,
        eE,
        eO,
        eR,
        eN,
        eD,
        eL = (0, r.c)(275),
        {
          initialMessageId: eq,
          discussionTopic: eG,
          revealTarget: eF,
          hostId: e$,
          roomId: e3,
          conversationId: te,
          orbitId: tt,
          isOrbit: tn,
          active: tu,
          composerPresentation: tv,
          surface: tM,
          statusContent: tP,
          onboardingError: tE,
          onEscape: tO,
          renderMessages: tR,
          renderHeader: tN,
          headerPresentation: tD,
        } = e,
        t$ = void 0 === tD ? "full" : tD,
        tW = (0, i.gh)(T.u),
        tH = (0, i.gh)(P.GD),
        tV = (0, o._U)(!!tn && E.JW, "4249245021"),
        tJ = (0, o._U)(e8.oR, te)
      eL[0] !== tJ
        ? (null != tJ && (t = "arrived" === tJ ? "ready" : "pending"), (eL[0] = tJ), (eL[1] = t))
        : (t = eL[1])
      let tZ = (0, o.Ul)(P.Rj),
        tQ = (0, u.useId)(),
        tX = (0, ed.A)(),
        { isAppgenEnabled: t0 } = (0, eh.zH)(),
        t1 = (0, tp.Zj)("1332096247"),
        t3 = (0, o.Ul)(v.chatGptAuthenticatedAccountId$),
        t4 = (0, o._U)(e$ ?? ep.qX, te),
        t5 = (0, o.Ul)(v.chatGptAuthenticatedUserId$),
        t6 = (0, o.Ul)(v.cj),
        t7 = (0, o.Ul)(v.kf),
        t9 = (0, o.Ul)(v.Kw),
        nt = (0, o._U)(tw.Hx, te)
      eL[2] !== te || eL[3] !== tt
        ? ((l = { dotId: tt, conversationId: te }), (eL[2] = te), (eL[3] = tt), (eL[4] = l))
        : (l = eL[4])
      let nn = l,
        na = (0, eo.L7)((0, i.WT)(tj.q6, nn)),
        nr = (0, eo.L7)((0, i.WT)(tj.ZZ, nn)),
        ns = nt?.color ?? tw.ZX.color,
        nu = (0, eo.L7)((0, i.yv)(tj.Kz)),
        nc = nr ?? "cyan"
      eL[5] !== ns || eL[6] !== nu || eL[7] !== tn || eL[8] !== nc
        ? ((s = tn
            ? { ...(0, tx.r1)(nc), ...(nu && { "--orbit-message-link-color": "var(--link-primary-text-color)" }) }
            : (0, tx.ii)(ns)),
          (eL[5] = ns),
          (eL[6] = nu),
          (eL[7] = tn),
          (eL[8] = nc),
          (eL[9] = s))
        : (s = eL[9])
      let np = s
      eL[10] !== na || eL[11] !== ns || eL[12] !== tn
        ? ((m = tn ? (0, tx.cZ)(na ?? "cyan") : (0, tx.RE)(ns)),
          (eL[10] = na),
          (eL[11] = ns),
          (eL[12] = tn),
          (eL[13] = m))
        : (m = eL[13])
      let nm = m
      eL[14] !== tn || eL[15] !== nr || eL[16] !== nm
        ? ((h = tn ? nr && (0, tx.cZ)(nr) : nm), (eL[14] = tn), (eL[15] = nr), (eL[16] = nm), (eL[17] = h))
        : (h = eL[17])
      let nh = h,
        ng = (0, o.Ul)(ej.y)
      ;(eL[18] !== tM
        ? ((g = "transparent" === tM ? { "--color-background-primary": "transparent" } : {}),
          (eL[18] = tM),
          (eL[19] = g))
        : (g = eL[19]),
        eL[20] !== ng || eL[21] !== g
          ? ((y = { ...ng, ...g }), (eL[20] = ng), (eL[21] = g), (eL[22] = y))
          : (y = eL[22]))
      let nv = y,
        ny = "loaded" === t7.status && "personal" === t7.structure ? t5 : t9,
        nb = t6 && "loaded" === t7.status && null != t3 && null != t5 && null != ny && null != e3 && null != tt,
        nI = nb
          ? (0, aE.KE)({
              activityTopicId: eG?.id,
              accountId: t3,
              userId: t5,
              accountUserId: ny,
              roomId: e3,
              orbitId: tt,
              hostId: t4,
              conversationId: te,
              isOrbit: tn,
            })
          : null,
        nx = null == tR,
        [nw, n_] = (0, u.useState)(null),
        nA = te ?? e3
      eL[23] !== eG || eL[24] !== t4 || eL[25] !== nA
        ? ((b = null == nA ? null : { hostId: t4, threadId: nA, ...(eG && { activityTopicId: eG.id }) }),
          (eL[23] = eG),
          (eL[24] = t4),
          (eL[25] = nA),
          (eL[26] = b))
        : (b = eL[26])
      let nj = b,
        nS = (0, i.WT)(tu && nx ? rk.Z : null, nj)
      eL[27] !== t3 || eL[28] !== nb || eL[29] !== tn || eL[30] !== e3 || eL[31] !== t5
        ? ((I = nb && tn && 1 ? { identity: (0, aJ.m)(t3, t5), roomId: e3 } : null),
          (eL[27] = t3),
          (eL[28] = nb),
          (eL[29] = tn),
          (eL[30] = e3),
          (eL[31] = t5),
          (eL[32] = I))
        : (I = eL[32])
      let nk = (0, i.WT)(rQ, I)
      eL[33] !== nw ? ((x = nw ?? {}), (eL[33] = nw), (eL[34] = x)) : (x = eL[34])
      let { key: nM, onComposerInput: nC, feedbackRoom: nT, email: nP, openMessage: nU, sendChatText: nE } = x
      ;(((nM ?? null) !== nI || (null != nw && (nw.composerEnabled !== nx || nw.isDisposed()))) &&
        n_(
          nb && null != nI && null != nj
            ? (function ({
                scope: e,
                routeScope: t,
                initialMessageId: n,
                key: r,
                replyKey: i,
                showOptionReplies$: l,
                composerEnabled: s,
                intl: d,
                hostId: u,
                accountId: p,
                userId: m,
                accountUserId: h,
                roomId: f,
                conversationId: g,
                orbitId: y,
                isOrbit: b,
                onDisposedStart: I,
              }) {
                var x, w
                let _,
                  A,
                  j,
                  S,
                  k,
                  M,
                  C,
                  T,
                  U,
                  O = g ?? void 0,
                  R = b && s,
                  N = () => e.get(v.chatGptAuthenticatedAccountId$) === p && e.get(v.chatGptAuthenticatedUserId$) === m,
                  D = () =>
                    (0, B.hi)(t.value) &&
                    (0, P.Qm)(t.value) === g &&
                    t.get(ec.gM).pathname === t.value.pathname &&
                    !t.get(P.Rj) &&
                    N(),
                  q = (0, nW.Q)(e),
                  G = JSON.stringify([p, m, y, f]),
                  F = (0, rw.w)(e, f),
                  $ = e.get(aJ.U, (0, aJ.m)(p, m)),
                  z = !1,
                  W = (0, rI.D)(e, { accountId: p, userId: m, accountUserId: h, roomId: f })
                W.setRoomKind(b ? "dot" : "other")
                let K = new AbortController(),
                  Y = b ? JSON.stringify([p, m, h, f, y, i.activityTopicId ?? null]) : r,
                  H = e.get(rJ, void 0).unsent,
                  V = e.get(rJ, void 0).replyHandoffs,
                  J = new Map(),
                  Z = (e) => ({
                    ...e,
                    deliveryState: "unknown",
                    deliveryError: d.formatMessage({
                      id: "restricted.aeonMessaging.roomUi.deliveryUnknown",
                      defaultMessage: "Message delivery is unknown; check the conversation before sending again",
                    }),
                  })
                function Q() {
                  let t = ee.get(f)
                  if (
                    null == t ||
                    A === t ||
                    K.signal.aborted ||
                    ((A = t), F.receiveSnapshot(t), !b || null == t.aeon_id)
                  )
                    return
                  let n = (0, aV.B)(t)
                  if (!n) return
                  let a = null != n.avatar_file_id && (0, th.fi)(n.avatar_file_id) ? n.avatar_file_id : n.avatar_url,
                    r = JSON.stringify([n.avatar_id, a, n.avatar_file_id, n.color, n.avatar_type, n.avatar_manifest])
                  null != g &&
                    r !== _ &&
                    (0, tS.ys)(e, g, {
                      accountId: p,
                      userId: m,
                      aeonId: t.aeon_id,
                      avatarId: n.avatar_id,
                      avatarType: n.avatar_type,
                      avatarManifest: n.avatar_manifest,
                      avatarUrl: a ?? null,
                      avatarVersion: n.avatar_file_id ?? n.avatar_url ?? null,
                      colorId: n.color,
                      currentProfile: e.query.getData(L.cloudAeonByThreadId$, g),
                    }) &&
                    (_ = r)
                  let i = JSON.stringify([
                    n.name,
                    n.avatar_id,
                    n.avatar_file_id ?? n.avatar_manifest ?? n.avatar_url,
                    n.color,
                    n.avatar_type,
                    n.avatar_manifest,
                  ])
                  i !== $.profileVersions.get(t.aeon_id) &&
                    ($.profileVersions.set(t.aeon_id, i), (0, L.KQ)(e, p, m, t.aeon_id))
                }
                let {
                    data: X,
                    roomMetadata: ee,
                    client: et,
                    watchFirstJobDelivery: ea,
                    replyMessages: er,
                    media: ei,
                    elicitations: es,
                    browserAuth: eo,
                    widgets: ed,
                    calls: eu,
                    threadAttachments: ep,
                    email: em,
                    subscribeSendIntegrity: eh,
                    primeSendIntegrity: ef,
                    preparingSends: eg,
                  } = (0, aV.createNativeMessagingApi)({
                    scope: e,
                    signal: K.signal,
                    retainDispatchedSends: b,
                    cache: q,
                    accountId: p,
                    userId: m,
                    accountUserId: h,
                    conversationId: O,
                    beforeSend: (e) => {
                      let { room: t, error: n } = eU.state.getSnapshot()
                      if (null == t) throw new DOMException(n, "AbortError")
                      if (e.localAttachmentAccess?.some((n) => !(0, rU.Q7)(t) || !n.allowed(e.roomId)))
                        throw Error("Attachment unavailable")
                      let a = (0, a2.EI)(e.messageMetadata)
                      if (null != a) {
                        let t =
                            eU.services.conversations.get(f).messages.find((t) => t.id === e.replyToMessageId) ??
                            (null == e.replyToMessageId ? void 0 : eA.getMessage(e.replyToMessageId)),
                          n = (0, a2.IT)(t?.messageMetadata)
                        if (t?.deletedAt || null == n || null != n.selected || n.options[a] !== e.text)
                          throw new rE.oy(
                            d.formatMessage({
                              id: "orbit.optionPicker.changed",
                              defaultMessage: "This question has changed or has already been answered",
                            }),
                          )
                      }
                      J.delete(e.requestId)
                    },
                    onHistoryRequest: () => {
                      let e = eA.observeHistory()
                      return (t, n) => {
                        ;(e(t, n), ej())
                      }
                    },
                    performance: W,
                    waitForUploads: (e) => eM.waitForRequest(e),
                    markSubmitted: (e) => eM.markSubmitted(e),
                    completeRequest: (e) => eM.completeRequest(e),
                    rejectRequest: (e) => eM.rejectRequest(e),
                  }),
                  eb = ({ dot_id: n }) => {
                    if (
                      !b ||
                      n !== y ||
                      !e.get(E.JW, tk.rw) ||
                      null == g ||
                      K.signal.aborted ||
                      !N() ||
                      ee.get(f)?.aeon_id !== y ||
                      t.get(e0.Fw, g)
                    )
                      return !1
                    let a = e.query.getData(L.jC, y),
                      r = e.query.getData(L.cloudAeonByThreadId$, g)
                    return (0, tk.Ri)(a, r, y, f, g)
                  },
                  eA = new rT(f, X, l),
                  ej =
                    ((x = () => z),
                    (w = (e) => et.messages(f, { before: e, limit: 32 })),
                    (T = !1),
                    (U = !1),
                    function e() {
                      T ||
                        ((T = !0),
                        queueMicrotask(() => {
                          if (((T = !1), !x() || U)) return
                          let t = eA.getHistoryBackfill()
                          t &&
                            (C?.before !== t.before || C.generation !== t.generation) &&
                            ((C = t),
                            (U = !0),
                            w(t.before)
                              .catch(() => {})
                              .finally(() => {
                                ;((U = !1), e())
                              }))
                        }))
                    }),
                  eS = null == q ? eB.m : q.subscribe.bind(q)
                function ek() {
                  if (!R || !D()) return
                  let e = (0, td.Zo)(t, p)
                  return null == e ? void 0 : { page_id: e }
                }
                let eM = (0, ne.C)({
                    scope: e,
                    media: ei,
                    signal: K.signal,
                    roomId: f,
                    accountId: p,
                    userId: m,
                    intl: d,
                  }),
                  eC = R
                    ? (n) =>
                        (0, a.jsx)(aj, {
                          ...n,
                          conversationId: g,
                          submit: async (a, r, i, l) => {
                            let s,
                              o = AbortSignal.any([i, K.signal]),
                              d = () =>
                                !o.aborted &&
                                N() &&
                                !t.get(e0.Fw, g) &&
                                !t.get(P.Rj) &&
                                e.get(tm.H$, {
                                  layer: "4161245824",
                                  parameter: "dots_image_overlay_editing_enabled",
                                  disableExposureLog: !0,
                                })
                            if (!d()) return !1
                            let u = await Promise.all(
                              r.map((e) => ei.upload(f, e, { signal: o, onProgress: () => {} })),
                            )
                            if ("markup" === l) {
                              let e = u[0]
                              if (e?.type !== "file" || !e.fileId) return !1
                              s = { image_markup: { file_id: e.fileId } }
                            }
                            return (
                              d() && null != eU.services.composer.sendImageEdit(f, n.source, a, u, "markup" !== l, s)
                            )
                          },
                        })
                    : void 0,
                  eT = (e) => b && e.senderAeonId === y && !e.self && !e.deletedAt && null == e.externalSource,
                  eP = (e) => b && e.senderAeonId === y && null != (0, a2.IT)(e.messageMetadata),
                  eU = (0, tr.MJ)({
                    data: X,
                    offerLibraryUpload(t, n) {
                      if (!b || t > 0x20000000 || !e.get(E.JW, "121139986") || !e.get(e_.$7)) return !1
                      let r = e.get(eI.Id).warning(n, {
                        id: "dot-oversized-attachment",
                        duration: 12,
                        primaryAction: {
                          label: (0, a.jsx)(c.A, {
                            id: "dots.oversizedAttachment.uploadDestination",
                            defaultMessage: "{space, select, true {Upload in Space} other {Upload in Library}}",
                            values: { space: String((0, ew.AW)(e)) },
                          }),
                          onClick() {
                            ;(r.close(), e.get(ec.gM).navigate("/library?tab=all"))
                          },
                        },
                      })
                      return !0
                    },
                    onAnswerCardInteraction: b
                      ? (t, n) => {
                          ;(0, tc.yy)(e, en, {
                            target: "DOT_ANSWER_INTERACTION_TARGET_ANSWER_CARD",
                            action:
                              "click" === n
                                ? "DOT_ANSWER_INTERACTION_ACTION_CLICK"
                                : "DOT_ANSWER_INTERACTION_ACTION_IMPRESSION",
                            threadId: O,
                            dotId: t.senderAeonId,
                            roomId: f,
                            messageId: t.id,
                          })
                        }
                      : void 0,
                    initialMessageId: n,
                    roomId: f,
                    replyMessages: eA,
                    capturePageContext: ek,
                    async discardFailedMessage(e, t) {
                      let n = e.requestId || e.id
                      if ((0, ni.Yi)(e.messageMetadata).length > 0) {
                        let e = t ?? (await eM.restore()).find((e) => e.request.requestId === n)?.request
                        null != e && (await eM.completeRequest(e))
                      }
                      J.delete(n)
                      let a = H.get(Y)
                      if (null != a) {
                        let e = a.filter(({ message: e }) => (e.requestId || e.id) !== n)
                        e.length > 0 ? H.set(Y, e) : H.delete(Y)
                      }
                    },
                    getTypingTimeoutMs: () => (0, rB.z)(e),
                    refreshUpdatedMessages: !0,
                    renderComposerControls: (t) =>
                      null == g
                        ? t.children(null, !1)
                        : (0, a.jsx)(nK.n, {
                            conversationId: g,
                            composer: t,
                            onTranscriptInsert: (n, a) => {
                              if (!N()) return
                              if (!K.signal.aborted)
                                return void t.onChange(
                                  n(eU.services.composer.state.getSnapshot().drafts.get(f)?.text ?? ""),
                                  a || void 0,
                                )
                              let i = e.get(aZ.E8, void 0).get(r),
                                l = (0, aE.eV)(
                                  null == i ? (0, aE.H_)(e, r) : (i.state.getSnapshot().drafts.get(f) ?? ti.xW),
                                  n,
                                )
                              null != i
                                ? i.text(f, l.text, l.document, a || void 0)
                                : (0, aE.Qw)(e, r, { ...l, usedDictation: a || l.usedDictation })
                            },
                          }),
                    renderComposerSurface: function (t) {
                      let n = (0, o.Ul)(void 0)
                      return (0, a.jsx)(tB.A, {
                        ...t,
                        feedbackRoom: eN,
                        conversationId: O,
                        onComposerText: (t) => {
                          let n = eU.services.composer.state.getSnapshot(),
                            a = n.drafts.get(f)
                          if (
                            !R ||
                            K.signal.aborted ||
                            !D() ||
                            a?.text.length ||
                            a?.reply ||
                            n.uploads.some((e) => e.roomId === f)
                          )
                            throw Error("This room is not available for a draft")
                          ;(0, aZ.fs)(e, { roomId: f, orbitId: y, conversationId: g, hostId: u }, t)
                        },
                        sendAnimationOptions: n,
                        annotationContext:
                          null == g
                            ? void 0
                            : { conversationId: g, client: { controller: eU, uploads: eM, capturePageContext: ek } },
                      })
                    },
                    renderComposerUploads: (e) => (0, a.jsx)(n2, { ...e, renderImagePreview: eC }),
                    renderImagePreview: eC,
                    captureSendPreparation: () => {
                      let n = null != g && e.get(E.JW, "451195040") ? e.get(ev.$B, g).filter(ni.j0) : []
                      return (a) => {
                        let r = (0, n4.O)(e, a.text)
                        if (null != r || 0 !== n.length)
                          return (async () => {
                            let e = (await r)?.prompt ?? a.text,
                              i = a.uploads.flatMap((e) => ("complete" === e.status ? [e.fileId] : [])),
                              l = a.reply ?? void 0
                            if (null != g && n.length > 0) {
                              if (a.uploads.some((e) => e.context?.sendAccess)) throw Error("Attachment unavailable")
                              return (0, no.c)({
                                scope: t,
                                conversationId: g,
                                controller: eU,
                                uploads: eM,
                                comments: n,
                                prompt: e,
                                sourceDraft: { ...a.draft, reply: a.reply },
                                ordinaryAttachmentIds: i,
                                reply: l,
                                pageContext: a.pageContext,
                              })
                            }
                            return {
                              requestId: crypto.randomUUID(),
                              createdAt: new Date().toISOString(),
                              text: e,
                              attachmentIds: i,
                              reply: l,
                              pageContext: a.pageContext,
                            }
                          })()
                      }
                    },
                    accountUserId: h,
                    locale: d.locale,
                    client: et,
                    checkConnection: b ? () => (0, eB.f)(p, m) : void 0,
                    subscribeToUpdates: (e) => {
                      let t = eS({
                          accountId: p,
                          userId: m,
                          ...e,
                          includeMessageBody: !0,
                          onUpdate: (t, n) => {
                            "message-added" === t.type && t.roomId === f && n && et.receiveLiveMessage(f, n)
                              ? eU.services.typing.receive(t)
                              : ("resync" === t.type && eA.invalidateHistory(), e.onUpdate(t))
                          },
                          onSubscribedChange: (t) => {
                            ;(t || eA.invalidateHistory(), W.subscription(t), e.onSubscribedChange(t))
                          },
                          onMessageReceived: (e, t) => {
                            null != t.id &&
                              e === f &&
                              eA.remember({
                                id: t.id,
                                requestId:
                                  "user" === t.role && t.account_user_id === h ? (t.request_id ?? void 0) : void 0,
                                parentId: t.reply_to?.message_id,
                              })
                          },
                          onReadReceipt: (t) => {
                            if (t.room_id === f) {
                              let n = et.receiveReadReceipt(t)
                              ;(F.receive(t) && n) || e.onUpdate({ type: "room", roomId: f })
                            }
                          },
                        }),
                        n = X.subscribe(f, Q)
                      return (
                        Q(),
                        () => {
                          ;(n(), t())
                        }
                      )
                    },
                    renderFileAttachment: (e) => (0, a.jsx)(ai.k, { ...e }),
                    WorkingEmojiMarker: (e) => b && (0, a.jsx)(aG, { performance: W, ...e }),
                    getImagePresentation: (e, t) =>
                      "file" === t.type && (0, ni.Yd)(e.messageMetadata).includes(t.fileId) ? "thumbnail" : void 0,
                    renderMessageFooter: (t, n, r, i, l) => {
                      var s
                      let o = es.get(t.id),
                        d = ep.get(t.id),
                        h = "" === t.text.trim() && "" === t.preview.trim() && 0 === t.attachments.length,
                        v = [],
                        I = ed.get(t.id) ?? [],
                        x = R && null != g && e.get(to.Ju),
                        w = x && t.senderAeonId === y ? eR().get(t.id) : void 0,
                        _ = x && !t.deliveryState && eT(t),
                        A = []
                      for (let e of I) {
                        let n = e.setupSuggestion
                        if (n?.action === "review_automation" || (_ && n?.action === "review_instructions")) {
                          A.push(n)
                          continue
                        }
                        if (
                          (null != e.settings && (null != e.caption || e.settings.dot_id !== y || !eT(t))) ||
                          (x && e.setupSuggestion?.action === "share_dot" && void 0 !== w)
                        )
                          continue
                        let a =
                            null != e.settings ||
                            null != e.pluginSuggestions ||
                            null != e.connectorAuth ||
                            (null != e.setupSuggestion && "manage_slack_workspace_access" !== e.setupSuggestion.action),
                          r = v.at(-1)
                        a && r?.bubbles ? r.widgets.push(e) : v.push({ bubbles: a, widgets: [e] })
                      }
                      let j = _
                          ? (function (e, t, n, a) {
                              let r = e.get(eW)[t]
                              if (!r?.length) return a
                              let i = new Set(r.filter((e) => e.messageId === n).map((e) => e.automationId))
                              for (let e of a) "review_automation" === e.action && i.delete(e.automation_id)
                              return [
                                ...Array.from(i, (e) => ({
                                  action: "review_automation",
                                  messageId: n,
                                  automation_id: e,
                                })),
                                ...a,
                              ]
                            })(e, G, t.id, A)
                          : [],
                        S = R && null != g && e.get(ez.U9, y) ? n?.getSnapshot() : void 0,
                        k =
                          null != S &&
                          !t.self &&
                          ((s = t.text), eK.test(s) || eY.test(s) || eH.test(s) || eJ.test(s)) &&
                          (function (e, t) {
                            let n, a
                            for (let e of t)
                              if (!e.deletedAt && !e.deliveryState && null == e.externalSource) {
                                if (e.self) n = e.text
                                else {
                                  var r
                                  n &&
                                    !a &&
                                    ((r = n),
                                    !e.self &&
                                      !e.deletedAt &&
                                      !e.deliveryState &&
                                      null == e.externalSource &&
                                      (null == e.senderAeonId ? "assistant" === e.role : e.senderAeonId === y) &&
                                      (eK.test(e.text) ||
                                        eY.test(e.text) ||
                                        eH.test(e.text) ||
                                        (null != r && eV.test(r) && eJ.test(e.text)))) &&
                                    (a = e.id)
                                }
                                if (ed.get(e.id)?.some((e) => e.setupSuggestion?.action === "add_to_slack")) return !1
                              }
                            return a === e
                          })(t.id, S)
                      return (0, a.jsxs)(a.Fragment, {
                        children: [
                          (null != t.email || eu.has(t.id)) &&
                            null == o &&
                            eP(t) &&
                            (0, a.jsx)(a3, {
                              message: t,
                              messages: n,
                              controller: eU,
                              prompt: !1,
                              capturePageContext: ek,
                            }),
                          (0, a.jsx)(nl, { message: t, hostId: u }),
                          r9(t) &&
                            (!r9(r) || !(0, tl.Kr)(t, r) || (0, tl.zz)(t, r)) &&
                            (0, a.jsx)("div", {
                              className:
                                "pointer-events-none px-4 pt-1 text-end text-xs leading-4 text-tertiary select-none",
                              children: (0, a.jsx)(c.A, {
                                id: "restricted.aeon.messaging.sentInPage",
                                defaultMessage: "Sent in page",
                              }),
                            }),
                          !t.deletedAt &&
                            null != g &&
                            null != d &&
                            (0, a.jsx)("div", {
                              className: h
                                ? "max-w-full in-[.messaging-root]:mt-0.5"
                                : "max-w-full in-[.messaging-root]:mt-1",
                              "data-orbit-thread-only": h,
                              children: (0, a.jsx)(nq, { attachments: d, hostId: u, parentConversationId: g }),
                            }),
                          !t.deletedAt &&
                            null != g &&
                            v.map((e) =>
                              (0, a.jsx)(
                                "div",
                                {
                                  className: e.bubbles
                                    ? "message-bubble-group mt-1 flex flex-col items-start"
                                    : "message-widget mt-3 w-lg max-w-full min-w-0 empty:hidden",
                                  children: e.widgets.map((e) =>
                                    (0, a.jsx)(
                                      rz,
                                      {
                                        accountId: p,
                                        conversationId: g,
                                        hostId: u,
                                        orbitId: y,
                                        widget: e,
                                        canOpenSettings: eb,
                                      },
                                      e.id,
                                    ),
                                  ),
                                },
                                e.widgets[0].id,
                              ),
                            ),
                          null != w &&
                            null != g &&
                            (0, a.jsx)("div", {
                              className: "message-bubble-group flex flex-col items-start",
                              children: (0, a.jsx)(rV, {
                                action: "share_dot",
                                query: w,
                                accountId: p,
                                conversationId: g,
                                orbitId: y,
                              }),
                            }),
                          null != g &&
                            j.length > 0 &&
                            (0, a.jsx)(rY, { reviews: j, accountId: p, orbitId: y, conversationId: g }),
                          k &&
                            null != g &&
                            (0, a.jsx)("div", {
                              className: "message-bubble-group flex flex-col items-start",
                              children: (0, a.jsx)(rH, { accountId: p, conversationId: g, orbitId: y }),
                            }),
                          null != t.senderAeonId &&
                            !t.deletedAt &&
                            (b &&
                            t.senderAeonId === y &&
                            null == t.externalSource &&
                            (t.messageMetadata?.browser_activity != null ||
                              t.messageMetadata?.cloud_browser_handoff !== void 0)
                              ? (0, a.jsx)(aT.N, {
                                  accountId: p,
                                  userId: m,
                                  conversationId: g,
                                  message: t,
                                  orbitId: y,
                                  reservePreviewOnMount: null == r,
                                  rowRef: i,
                                })
                              : t.messageMetadata?.cloud_browser_handoff !== void 0 &&
                                (0, a.jsx)(aP.v, { conversationId: g, message: t, orbitId: y })),
                          b &&
                            !t.self &&
                            !t.deletedAt &&
                            W.hasLifecycleCandidate(t.id) &&
                            (0, a.jsx)(aq, { messageId: t.id, performance: W, rowRef: i }),
                          W.hasPendingReply(t.id) && (0, a.jsx)(aF, { messageId: t.id, performance: W }),
                          W.hasPendingReaction(t) && (0, a.jsx)(a$, { message: t, performance: W }),
                          null != o &&
                            (null != t.email ||
                              eu.has(t.id) ||
                              !(0, aa.OB)(t.text || t.preview, o, eU.state.getSnapshot().room?.type === "DM")) &&
                            (0, a.jsx)(aN, {
                              client: eo,
                              elicitations: es,
                              sendMessage: et.send,
                              accountId: p,
                              userId: m,
                              hostId: u,
                              roomId: f,
                              orbitId: y,
                              message: t,
                              request: o,
                            }),
                          !l && R && t.messageMetadata?.server_notice != null && (0, a.jsx)(an, { message: t }),
                          null == o &&
                            t.self &&
                            (0, a.jsx)(aK, {
                              receipts: F,
                              message: t,
                              deliveryUnconfirmed: eU.services.composer.state
                                .getSnapshot()
                                .unconfirmedSends.some(
                                  ({ request: e }) => e.roomId === f && e.requestId === (t.requestId || t.id),
                                ),
                            }),
                        ],
                      })
                    },
                    media: {
                      ...ei,
                      documentPreview: {
                        isSupported: (e) =>
                          "file" === e.type &&
                          e.hasContent &&
                          "document" === e.contentType &&
                          "" !== e.fileId &&
                          !(0, ar.v)(e.name, e.mime),
                        open: ({ attachment: e, title: n, roomId: a }) => {
                          ;(0, aQ.openOrbitFile)(
                            t,
                            u,
                            {
                              type: "message-file",
                              roomId: a,
                              fileId: e.fileId,
                              name: n,
                              mimeType: e.mime,
                              sizeBytes: e.sizeBytes,
                              isUnavailable: e.isUnavailable,
                            },
                            K.signal,
                          )
                        },
                      },
                    },
                    openLink: async (e) => {
                      ;(0, ey.E0)({ href: e, initiator: "external_link" })
                    },
                  }),
                  eE = eU.services.conversations.timeline(f),
                  eO = new Map()
                function eR() {
                  let e = eE.getSnapshot().messages
                  return (
                    e !== j &&
                      ((j = e),
                      (eO = (function (e, t, n) {
                        let a,
                          r,
                          i = new Map(),
                          l = null,
                          s = !1
                        for (let o of e) {
                          if (o.senderAeonId !== t || o.self) {
                            ;((l =
                              !o.self || o.deletedAt || o.deliveryState || o.externalSource
                                ? null
                                : (function (e) {
                                    let t = e
                                        .trim()
                                        .replace(/^(?:oh[ ,]+)?(?:btw|by the way|also)[ ,]+/i, "")
                                        .replace(/^(?:(?:can|could|would) you\s+)?(?:please\s+)?/i, ""),
                                      n =
                                        /^share (?:yourself|(?:this|the|our) (?:team )?dot) with\s+([^\n!?;]+)/i.exec(
                                          t,
                                        ) ??
                                        /^(?:invite|add) ([^\n!?;]+?) to (?:this|the|our) (?:team )?dot(?:[.!?]|$)/i.exec(
                                          t,
                                        )
                                    if (!n?.[1]) return null
                                    let [a] = n[1].split(/\.\s+|\s+as\s+|\s+so\s+/i, 1),
                                      r = a?.replace(/[.,]+$/, "").trim() ?? ""
                                    return !r || /\b(?:if|unless|except|not|don['\u2019]t|never)\b/i.test(r)
                                      ? null
                                      : r.length > 100 || /[,;&]|\b(?:and|or|everyone|anyone)\b/i.test(r)
                                        ? ""
                                        : r.replace(/^@/, "")
                                  })(o.text)),
                              (a = o.replyRootMessageId),
                              (r = o.id),
                              (s = !1))
                            continue
                          }
                          if (null == l || o.deletedAt || o.deliveryState) continue
                          if (
                            o.externalSource ||
                            o.isTaskUpdate ||
                            (o.replyRootMessageId !== a && o.replyRootMessageId !== r) ||
                            (o.messageMetadata?.turn_trigger != null &&
                              "chatgpt_messaging" !== o.messageMetadata.turn_trigger)
                          ) {
                            l = null
                            continue
                          }
                          let e = n(o.id)
                          if (s) {
                            e && i.set(o.id, null)
                            continue
                          }
                          if (!e) {
                            let e = o.text.trim()
                            if (
                              !e ||
                              /^(?:(?:sure|okay|ok)[,.!]?\s+)?(?:(?:i[\u2019']ll|i will|let me) (?:check|look|find|verify|search|see)|(?:i[\u2019']m |i am )?(?:checking|looking|finding|verifying|searching))\b/i.test(
                                e,
                              )
                            )
                              continue
                            if (
                              !/\b(?:shar(?:e|ing)|invit(?:e|ing)|access|accounts?|collaborator|teammate|manager|which .+ did you mean)\b/i.test(
                                e,
                              )
                            ) {
                              l = null
                              continue
                            }
                          }
                          ;(i.set(o.id, l), (s = !0))
                        }
                        return i
                      })(e, y, (e) => ed.get(e)?.some((e) => e.setupSuggestion?.action === "share_dot") ?? !1))),
                    eO
                  )
                }
                let eN = {
                    tboId: y,
                    roomId: f,
                    conversationId: g,
                    isDot: b,
                    getRoomMetadata: () => ee.get(f),
                    roomIdentity: { accountId: p, userId: m, requestUserId: e.get(v.o8) },
                    loadedMessages: { subscribe: eE.subscribe, getSnapshot: () => eE.getSnapshot().messages },
                  },
                  eD = (e = eE.getSnapshot()) => {
                    ;(eA.seed(e.messages, e.loaded && !e.cursors.after), ej())
                  },
                  eL = eU.services.composer,
                  eq = (e) => {
                    let { message: t, unconfirmed: n } = e
                    if (n)
                      (eL.restoreUnconfirmedSends([
                        {
                          request: n.request,
                          deliveryUnknown: n.deliveryUnknown,
                          createdAt: t.createdAt,
                          attachments: t.attachments,
                        },
                      ]),
                        "" === t.deliveryState && $.data.ingest(f, [t], "local"))
                    else if ((0, ni.Yi)(t.messageMetadata).length > 0) eU.services.conversations.addOptimistic(Z(t))
                    else {
                      let n = t.requestId || t.id
                      ;(J.set(n, e), $.data.saveLocalMessage(t), eU.services.conversations.includeLocalSend(f, n))
                    }
                  },
                  eG = { resumeInFlightSend: eL.resumeInFlightSend, restoreUnsentMessage: eq },
                  eF = ({ text: e, document: t, usedDictation: n }) => {
                    eL.text(f, e, t, n ?? !1)
                  },
                  e$ = R ? new nV(e, eU) : void 0,
                  eZ = (0, aE.H_)(e, r)
                eF(eZ)
                let eQ = eL.state.getSnapshot().drafts.get(f),
                  eX = "" === eZ.text && "host" !== (0, tg.cz)(),
                  e1 = () => {
                    if (!N()) return
                    let t = eL.state.getSnapshot()
                    if (s) {
                      let t = eL.getAttachmentDraft(f),
                        n = e.get(rJ, void 0).attachments
                      t.length > 0 ? n.set(r, t) : n.delete(r)
                    }
                    let n = t.drafts.get(f)
                    n !== eQ &&
                      ((n === ti.xW || (n?.text ?? "") !== (eQ?.text ?? "") || n?.document !== eQ?.document) &&
                        ((eX = !1), S?.(), (S = void 0)),
                      (eQ = n),
                      (0, aE.Qw)(e, r, n))
                  },
                  e2 = () => {
                    if (!eX || "host" !== (0, tg.cz)() || ((eX = !1), S?.(), (S = void 0), !N())) return
                    let t = (0, aE.H_)(e, r)
                    ;(k?.(), eF(t), (eQ = eL.state.getSnapshot().drafts.get(f)), (k = eL.state.subscribe(e1)))
                  },
                  e3 = () => K.signal.aborted || $.signal.aborted,
                  e4 = !1,
                  e5 = {
                    key: r,
                    retainVisible() {
                      var e
                      let t, n
                      e4 = !0
                      let a =
                        ((e = { accountId: p, userId: m, roomId: f }),
                        (n = !0),
                        Promise.resolve(
                          rO.appServices?.notifications?.registerVisibleConversation(
                            JSON.stringify([e.accountId, e.userId, e.roomId]),
                          ),
                        )
                          .then((e) => {
                            null != e && (n ? (t = e) : e[Symbol.dispose]())
                          })
                          .catch((e) => {
                            tf.v.warning("Failed to register visible notification conversation", {
                              safe: {},
                              sensitive: { error: e },
                            })
                          }),
                        () => {
                          ;((n = !1), t?.[Symbol.dispose]())
                        })
                      return () => {
                        ;((e4 = !1), a())
                      }
                    },
                    openMessage: (e) => {
                      let n = t.get(rk.Z, i)
                      ;(n && "activity-reply" !== n.type && t.set(rk.Z, i, null), eU.openMessage(e))
                    },
                    sendChatText: (t) => {
                      if (
                        !e4 ||
                        e3() ||
                        null == g ||
                        e.get(e0.Fw, g) ||
                        "pausing" === e.get(t_.qh, g) ||
                        e.get(t_.ju, { conversationId: g, executionHostId: (0, ex.Y)() }) ||
                        e.get(tA.Pt)
                      )
                        return !1
                      let n = eU.services.composer.sendPrepared(f, {
                        text: t,
                        requestId: crypto.randomUUID(),
                        createdAt: new Date().toISOString(),
                        consumeDraft: !1,
                        pageContext: ek(),
                      })
                      return (
                        n?.delivery.catch((e) => {
                          tf.v.warning("Failed to finish a queued Dot message", { safe: {}, sensitive: { error: e } })
                        }),
                        null != n
                      )
                    },
                    watchFirstJobDelivery: ea,
                    shareReplies: eR,
                    feedbackRoom: eN,
                    composerEnabled: s,
                    isDisposed: e3,
                    capturePageContext: ek,
                    controller: {
                      ...eU,
                      start() {
                        if (e3()) return (I(), Promise.resolve())
                        if (s && null == k) {
                          let n = e.get(rZ, void 0),
                            a = n.get(r),
                            l = e.get(E.JW, "2891919907")
                          ;(null != a && a.controller !== e5.controller && (a.exclusive || l) && a.controller.dispose(),
                            n.set(r, { controller: e5.controller, exclusive: l }))
                          let s = V.get(r)
                          null != s && (s.source !== t && t.set(rk.Z, i, s.selection), V.delete(r))
                          let o = (0, aE.H_)(e, r)
                          ;(eF(o),
                            (eQ = eL.state.getSnapshot().drafts.get(f)),
                            (eX = "" === o.text && "host" !== (0, tg.cz)()))
                          let d = e.get(rJ, void 0).attachments.get(r)
                          null != d && eL.restoreAttachmentDraft(f, d)
                          let u = H.get(Y) ?? []
                          for (let e of (H.delete(Y), b && $.addSendOwner(Y, eG), $.takeDetachedSends(Y)))
                            $.data.isDelivered(f, e.request.requestId) || eL.resumeInFlightSend(e)
                          ;(u.forEach(eq),
                            e.get(aZ.E8, void 0).set(r, eL),
                            null != g &&
                              ((M = e.watch(({ get: e }) => {
                                "pausing" === e(t_.qh, g) && eL.cancelPendingSend(f)
                              })),
                              (0, nd.t)({
                                scope: t,
                                conversationId: g,
                                controller: eU,
                                accountId: p,
                                userId: m,
                                uploads: eM,
                                signal: K.signal,
                              })),
                            (k = eL.state.subscribe(e1)),
                            eX && ((S = (0, tg.vm)(e2)), e2()))
                        }
                        return eU.start()
                      },
                      dispose() {
                        if (K.signal.aborted) return
                        let n = R ? $.removeSendOwner(Y, eG) : void 0,
                          a = e.get(rZ, void 0),
                          l = a.get(r)?.exclusive
                        a.get(r)?.controller === e5.controller && a.delete(r)
                        let o = e.get(aZ.E8, void 0)
                        ;(o.get(r) === eL && o.delete(r),
                          k?.(),
                          S?.(),
                          M?.(),
                          null != k && e1(),
                          s &&
                            !$.signal.aborted &&
                            N() &&
                            ((l || e.get(E.JW, "2891919907")) && V.set(r, { source: t, selection: t.get(rk.Z, i) }),
                            ((e) => {
                              let t = new Set(),
                                n = []
                              if (b)
                                for (let a of eL.inFlightSends()) {
                                  let { requestId: r, messageMetadata: i } = a.request
                                  if (!((0, ni.Yi)(i).length > 0) && (t.add(r), !$.data.isDelivered(f, r)))
                                    if (eg.has(r)) {
                                      let e = $.data.message(f, r)
                                      e?.deliveryState === "pending" &&
                                        n.push({ message: { ...e, deliveryState: "failed" } })
                                    } else e ? e.resumeInFlightSend(a) : $.detachSend(Y, a)
                                }
                              for (let e of eL.state.getSnapshot().unconfirmedSends) {
                                let { requestId: a } = e.request
                                if (t.has(a)) continue
                                let r = $.data.message(f, a)
                                r?.self &&
                                  !(0, ni.Yi)(r.messageMetadata).length &&
                                  (t.add(a), n.push({ message: r, unconfirmed: e }))
                              }
                              for (let e of eE.getSnapshot().messages)
                                !t.has(e.requestId) &&
                                  ((0, ni.Yi)(e.messageMetadata).length > 0
                                    ? "" !== e.deliveryState && n.push({ message: Z(e) })
                                    : ("failed" === e.deliveryState ||
                                        ("pending" === e.deliveryState && eg.has(e.requestId))) &&
                                      n.push({ message: { ...e, deliveryState: "failed" } }))
                              let a = [...(H.get(Y) ?? []), ...J.values()].filter(
                                  ({ message: e }) => !t.has(e.requestId),
                                ),
                                r = []
                              for (let t of el()([...a, ...n], ({ message: e }) => e.requestId)) {
                                let { message: n } = t
                                $.data.isDelivered(f, n.requestId || n.id) ||
                                  (e && 0 === (0, ni.Yi)(n.messageMetadata).length
                                    ? e.restoreUnsentMessage(t)
                                    : r.push(t))
                              }
                              r.length > 0 ? H.set(Y, r) : H.delete(Y)
                            })(n)),
                          K.abort(),
                          e$?.dispose(),
                          eU.dispose())
                      },
                    },
                    performance: W,
                    media: ei,
                    annotationUploads: eM,
                    email: em,
                    getDotLimitNoticeId: (e) =>
                      (function (e, t, n) {
                        var a, r, i
                        let l = e.findLast(at)
                        if (!(
                          null == l ||
                          ((a = l.messageMetadata),
                          a?.server_notice !== "orbit_subagent_throughput_limit" &&
                            a?.server_notice !== "orbit_daily_limit") ||
                          ((r = l),
                          (i = t),
                          r.self ||
                            "" !== r.deliveryState ||
                            (null == r.senderAeonId ? "assistant" !== r.role : r.senderAeonId !== i)) ||
                          e.some((e) => at(e) && n(e.id))
                        ))
                          return l
                      })(e, y, (e) => es.get(e)?.status === "pending")?.id,
                    renderMessageContent: (n, r, i) => {
                      let l = eu.get(n.id)
                      if (!n.deletedAt && null != l)
                        return (0, a.jsx)(t2, {
                          history: l,
                          feedbackIdentity: b && "pending" !== n.deliveryState ? eN.roomIdentity : void 0,
                          isOwnMessage: n.senderId === h,
                          onOpenTranscript:
                            "pending" === n.deliveryState ? void 0 : (e) => t8(t, { tboId: y, callId: e }),
                        })
                      let s = es.get(n.id)
                      if (r && b && null == s && null != g && n.messageMetadata?.meeting_reminder != null) {
                        let t = (function (e, t, n) {
                          if (
                            t?.type !== "DM" ||
                            t.aeon_id !== n.dotId ||
                            e.senderAeonId !== n.dotId ||
                            e.self ||
                            e.deletedAt ||
                            e.messageMetadata?.option_picker != null ||
                            !n.userId
                          )
                            return null
                          let r = tC.safeParse(e.messageMetadata?.meeting_reminder)
                          if (!r.success) return null
                          let { accountId: i, userId: l, dotId: s, conversationId: o, hostId: d } = n
                          return (0, a.jsx)(
                            tT,
                            {
                              reminder: r.data,
                              roomId: t.id,
                              target: { accountId: i, userId: l, dotId: s, locator: { conversationId: o, hostId: d } },
                            },
                            JSON.stringify([i, l, s, e.id, r.data.occurrence_id]),
                          )
                        })(n, eU.state.getSnapshot().room, {
                          accountId: p,
                          userId: e.get(v.o8),
                          dotId: y,
                          conversationId: g,
                          hostId: u,
                        })
                        if (t) return t
                      }
                      let o = n.text || n.preview,
                        d = ed.get(n.id)?.find((e) => null != e.settings && null != e.caption)
                      if (
                        d?.settings != null &&
                        null != d.caption &&
                        null != g &&
                        d.settings.dot_id === y &&
                        eT(n) &&
                        null == n.email &&
                        null == s
                      ) {
                        let { settings: e, caption: t } = d,
                          r = (e) =>
                            (0, a.jsx)("div", {
                              className: "message-bubble",
                              children: (0, a.jsx)("div", {
                                className: "message-text",
                                children: rj(n, e, y, { hostId: u, threadId: g }),
                              }),
                            })
                        return (0, a.jsx)(rK, {
                          dotId: e.dot_id,
                          roomId: f,
                          conversationId: g,
                          section: e.section,
                          canOpen: () => eb(e),
                          caption: t ? (0, a.jsx)("div", { className: "mb-1", children: r(t) }) : void 0,
                          fallback: r(o),
                        })
                      }
                      return null == n.email && null == s && eP(n)
                        ? (0, a.jsx)(a3, {
                            message: { ...n, roomId: f },
                            messages: i,
                            controller: eU,
                            prompt: (0, a.jsx)(ry, { conversationId: O, hostId: u, isDotReply: !0, text: o }),
                            capturePageContext: ek,
                          })
                        : null == n.email && null != s && (0, aa.OB)(o, s, eU.state.getSnapshot().room?.type === "DM")
                          ? (0, a.jsx)(aN, {
                              client: eo,
                              elicitations: es,
                              sendMessage: et.send,
                              accountId: p,
                              userId: m,
                              hostId: u,
                              roomId: f,
                              orbitId: y,
                              message: n,
                              request: s,
                              fallback: (0, a.jsx)(ry, {
                                conversationId: O,
                                hostId: u,
                                isDotReply: n.senderAeonId === y,
                                text: o,
                              }),
                            })
                          : null
                    },
                    threadAttachments: ep,
                    subscribeSendIntegrity: eh,
                    prewarm: e$,
                    onComposerInput: ef,
                    replies: eA,
                    openReply: (e) => (eD(), eA.open(e)),
                    loadOlderReply: (e) => {
                      eA.loadOlder(e, (e, t) => er(f, e, t))
                    },
                    connectReplies: (e) => {
                      z = e
                      let t = eE.getSnapshot()
                      eD(t)
                      let n = eE.subscribe(() => {
                        let e = eE.getSnapshot()
                        e.messages !== t.messages || e.loaded !== t.loaded || e.cursors.after !== t.cursors.after
                          ? ((t = e), eD(e))
                          : ej()
                      })
                      return () => {
                        ;(n(), (z = !1), eA.invalidateHistory())
                      }
                    },
                  }
                return e5
              })({
                scope: tW,
                routeScope: tH,
                initialMessageId: eq,
                key: nI,
                replyKey: nj,
                showOptionReplies$: nk,
                composerEnabled: nx,
                intl: tX,
                accountId: t3,
                userId: t5,
                accountUserId: ny,
                roomId: e3,
                conversationId: te,
                orbitId: tt,
                isOrbit: tn,
                hostId: t4,
                onDisposedStart: () => {
                  n_(r5)
                },
              })
            : null,
        ),
        eL[35] !== nw
          ? ((w = nw?.controller.services.conversations.timeline(nw.controller.roomId)), (eL[35] = nw), (eL[36] = w))
          : (w = eL[36]))
      let nO = w,
        nR = (0, u.useSyncExternalStore)(null == nO ? it : nO.subscribe, null == nO ? r8 : nO.getSnapshot, r8),
        { loaded: nN, error: nD, messages: nL } = nR ?? {},
        nG = void 0 === nL ? [] : nL
      eL[37] !== nw?.controller.state || eL[38] !== nw?.controller.state.getSnapshot
        ? ((_ = () => nw?.controller.state.getSnapshot().room != null),
          (eL[37] = nw?.controller.state),
          (eL[38] = nw?.controller.state.getSnapshot),
          (eL[39] = _))
        : (_ = eL[39])
      let nF = _,
        n$ = null == nw ? it : nw.controller.state.subscribe,
        nB = (0, u.useSyncExternalStore)(n$, nF, r4),
        nz = (0, o._U)(nx && tn && tu ? ez.sX : null, tt ?? null)
      ;(eL[40] !== nz || eL[41] !== tt || eL[42] !== nB || eL[43] !== nw
        ? ((j = () => {
            if (!nB || !nw || !tt || !nz || (null != nz.roomId && nz.roomId !== nw.controller.roomId)) return
            let { requestId: e, text: t, createdAt: n } = nz,
              a = { roomId: nw.controller.roomId, requestId: e, text: t }
            return (
              nw.controller.services.composer.restoreUnconfirmedSends([
                { request: a, createdAt: n ?? new Date().toISOString() },
              ]),
              nw.watchFirstJobDelivery(tt, a)
            )
          }),
          (k = [nB, nw, nz, tt]),
          (eL[40] = nz),
          (eL[41] = tt),
          (eL[42] = nB),
          (eL[43] = nw),
          (eL[44] = j),
          (eL[45] = k))
        : ((j = eL[44]), (k = eL[45])),
        (0, u.useEffect)(j, k))
      let nH = tn && tu && null == tR,
        nJ = nH && !tZ,
        nZ = nH ? te : null,
        nQ = (0, o._U)(e0.Fw, nZ),
        { data: nX, isSuccess: n0 } = (0, o._U)(L.cloudAeonByThreadId$, tV && tu ? te : nZ),
        n1 = (0, p.zy)(),
        n3 = n1.state?.dotChatHandoffId,
        n5 =
          (0, eo.No)(
            (0, i.WT)(n3 && nB && !eG && !tZ ? e2 : null, {
              conversationId: nZ,
              orbitId: tt,
              roomId: e3,
              handoffId: n3,
            }),
          ) ?? !1
      ;(eL[46] !== n5 ||
      eL[47] !== n3 ||
      eL[48] !== tX ||
      eL[49] !== nZ ||
      eL[50] !== tt ||
      eL[51] !== e3 ||
      eL[52] !== tW ||
      eL[53] !== nw
        ? ((C = () => {
            if (!n5 || !n3 || !nw || !tt || nw.controller.roomId !== e3) return
            let e = new AbortController()
            return (
              (async function (e, t, a, r, i, l) {
                let s = (0, eQ.ge)(t),
                  o = () =>
                    !i.aborted &&
                    e.get(eQ.F4, s) &&
                    e.get(ec.gM).pathname === (0, B.xP)(a) &&
                    l() &&
                    (function (e, t) {
                      try {
                        let n = e9.parse(JSON.parse(sessionStorage.getItem(e7) ?? "null"))
                        if (
                          n.id !== t ||
                          n.expires <= Date.now() ||
                          n.accountId !== e.get(v.chatGptAuthenticatedAccountId$) ||
                          n.userId !== e.get(v.chatGptAuthenticatedUserId$)
                        )
                          return null
                        return n
                      } catch {
                        return null
                      }
                    })(e, t),
                  u = o()
                if (!u) return "ignored"
                try {
                  let { fetchFullConversationForDisplay: c } = await Promise.resolve().then(() => n("heoH")),
                    { buildDotChatDraft: p, chatTranscriptAttachment: m } = await n.e(517200).then(() => n("BNec"))
                  if (!o()) return "ignored"
                  let h = e.get(e6.g),
                    f = async (t) => {
                      let n = await c(u.conversationId, { signal: t, additionalHeaders: { [d.zBc]: u.accountId } })
                      if (
                        n.conversation_id !== u.conversationId ||
                        n.is_do_not_remember ||
                        (0, e5.G3)(e, u.conversationId)
                      )
                        throw Error("Source unavailable")
                      return p(n, u.nodeId, h, e.get(e4.cC, u.conversationId))
                    },
                    { text: g, file: y, transcript: b } = await f(i)
                  if (!o()) return "ignored"
                  let { roomId: I } = r,
                    x = r.services.composer.state.getSnapshot(),
                    w = x.drafts.get(I)
                  if (
                    (sessionStorage.removeItem(e7),
                    w?.text.trim() || w?.reply || w?.document || x.uploads.some((e) => e.roomId === I))
                  )
                    return "occupied"
                  let _ = m(
                    t,
                    y.name,
                    b,
                    (t) =>
                      t === I &&
                      u.accountId === e.get(v.chatGptAuthenticatedAccountId$) &&
                      u.userId === e.get(v.chatGptAuthenticatedUserId$) &&
                      e.get(ec.gM).pathname === (0, B.xP)(a) &&
                      e.get(eQ.F4, s) &&
                      l() &&
                      !(0, e5.G3)(e, u.conversationId),
                    async (e) => {
                      try {
                        return (await f(e)).transcript === b
                      } catch {
                        return !1
                      }
                    },
                  )
                  if (!r.services.composer.addFiles(I, [y], _)) return "failed"
                  return (r.services.composer.text(I, g), "applied")
                } catch {
                  return o() ? "failed" : "ignored"
                }
              })(tW, n3, tt, nw.controller, e.signal, () =>
                (function (e, t) {
                  if (!t.orbitId || !e.get(e2, t)) return !1
                  let n = e.query.getData(L.cloudAeonByThreadId$, t.conversationId),
                    a = e.query.getData(L.jC, t.orbitId)
                  return e1(n, t) && (void 0 === a || e1(a, t))
                })(tW, { handoffId: n3, conversationId: nZ, orbitId: tt, roomId: e3 }),
              ).then((t) => {
                e.signal.aborted ||
                  ("occupied" === t &&
                    tW
                      .get(eI.Id)
                      .warning(
                        tX.formatMessage({
                          id: "orbit.chatHandoff.occupied",
                          defaultMessage:
                            "Your draft is still here. Finish or clear it, then try again from the original chat.",
                        }),
                      ),
                  "failed" === t &&
                    tW
                      .get(eI.Id)
                      .warning(
                        tX.formatMessage({
                          id: "orbit.chatHandoff.failed",
                          defaultMessage: "Couldn\u2019t attach the conversation. Try again from the original chat.",
                        }),
                      ))
              }),
              () => e.abort()
            )
          }),
          (U = [n5, n3, nw, tt, e3, tW, tX, nZ]),
          (eL[46] = n5),
          (eL[47] = n3),
          (eL[48] = tX),
          (eL[49] = nZ),
          (eL[50] = tt),
          (eL[51] = e3),
          (eL[52] = tW),
          (eL[53] = nw),
          (eL[54] = C),
          (eL[55] = U))
        : ((C = eL[54]), (U = eL[55])),
        (0, u.useEffect)(C, U))
      let n6 = (0, o.Ul)(to.Ju),
        n7 = (0, o.Ul)(!!n6 && eX.Te)
      eL[56] !== te || eL[57] !== tZ || eL[58] !== tV || eL[59] !== tt || eL[60] !== nX || eL[61] !== e3
        ? ((O = !0 === tV && !tZ && (0, eX.gt)(nX, tt, e3, te)),
          (eL[56] = te),
          (eL[57] = tZ),
          (eL[58] = tV),
          (eL[59] = tt),
          (eL[60] = nX),
          (eL[61] = e3),
          (eL[62] = O))
        : (O = eL[62])
      let n9 = O
      eL[63] !== nZ || eL[64] !== nX || eL[65] !== n0
        ? ((R = null != nZ && n0 && (!(0, L.h2)(nX, nZ) || null == nX.safety_flag)),
          (eL[63] = nZ),
          (eL[64] = nX),
          (eL[65] = n0),
          (eL[66] = R))
        : (R = eL[66])
      let n8 = R
      eL[67] !== nw?.controller.state || eL[68] !== nw?.controller.state.getSnapshot
        ? ((N = () => nw?.controller.state.getSnapshot().error),
          (eL[67] = nw?.controller.state),
          (eL[68] = nw?.controller.state.getSnapshot),
          (eL[69] = N))
        : (N = eL[69])
      let ae = N,
        as = (0, u.useSyncExternalStore)(n$, ae, r8),
        ao = tn && nX?.scope !== "shared",
        ad = (0, o.Ul)(M.Rn) && ao,
        au = (0, o.Ul)(M.Xr) && ao,
        ac = (0, eo.No)(au || ad ? nS : null),
        ap = au && ac?.type === "activity-reply" ? ac : void 0,
        am =
          ad &&
          ac?.type === "activity-topic" &&
          (null == ac.jump.revealOnNavigationKey || ac.jump.revealOnNavigationKey === n1.key)
            ? ac
            : null,
        ah = (0, o.Ul)(!!am && M.Yw)
      eL[70] !== t3 || eL[71] !== ah || eL[72] !== e3 || eL[73] !== am || eL[74] !== t5
        ? ((D =
            am && e3 && t3 && t5
              ? { roomId: e3, accountId: t3, userId: t5, topicId: am.id, includeExternal: ah }
              : null),
          (eL[70] = t3),
          (eL[71] = ah),
          (eL[72] = e3),
          (eL[73] = am),
          (eL[74] = t5),
          (eL[75] = D))
        : (D = eL[75])
      let af = D,
        ag = (0, o._U)(tu && af ? tI : null, af),
        av =
          am && ag && nw && e3 && ny
            ? (function (e, t, n, a, r, i, l, s, o) {
                let { id: d, openedAt: u } = a,
                  c = new Map()
                for (let a of e)
                  for (let e of a.messages) {
                    if (e.external_message_channel && !t) continue
                    let a = (function (e, t, n, a, r) {
                      if (t?.deletedAt) return null
                      let i = e.external_message_channel
                      if (!i && t) return t.externalSource ? null : t
                      let l = "owner" === e.speaker,
                        s = (0, tb.H)(
                          {
                            id: e.id,
                            text: e.text,
                            external_message_channel: i,
                            external_message_metadata: i
                              ? {
                                  direction: l ? "from_user" : "to_user",
                                  conversation_display_name: e.conversation_display_name,
                                }
                              : void 0,
                            createdAt: new Date(1e3 * e.at).toISOString(),
                            role: "user",
                            self: l,
                            senderId: l ? a : void 0,
                            senderAeonId: l ? void 0 : r.id,
                            senderName: l ? "You" : r.name,
                          },
                          n,
                          a,
                        )
                      return s && t && i && t.externalSource?.channel === i
                        ? { ...s, reactions: t.reactions, reactionParticipants: t.reactionParticipants }
                        : s
                    })(e, l(e.id), n, r, i)
                    a && c.set(a.id, a)
                  }
                function p(e) {
                  e.externalSource || c.get(e.id)?.externalSource || c.set(e.id, e)
                }
                for (let e of (0, ty.y)(s, d, i.id, o)) p(e)
                for (let e of s) {
                  let t = e.activityTopic
                    ? e.activityTopic.id === d
                    : null != e.replyTo && c.has(e.replyTo.messageId) && Date.parse(e.createdAt) >= u
                  !e.deletedAt && t && p(e)
                }
                return [...c.values()].sort(
                  (e, t) => Date.parse(e.createdAt) - Date.parse(t.createdAt) || e.id.localeCompare(t.id),
                )
              })(
                ag.data?.pages ?? [],
                ah,
                e3,
                am,
                ny,
                { id: tt, name: null == nX || (0, eZ.x)(nX.display_name) ? "Dot" : nX.display_name },
                (e) => nw.replies.getMessage(e),
                nG,
                nR?.gapBeforeMessageId,
              )
            : [],
        ay =
          am && ag
            ? {
                rootMessageId: am.id,
                isActivityTopic: !0,
                showActivitySources: ah,
                messages: av,
                scrollRequest: {
                  key: am,
                  revealInThread: null != am.jump.revealOnNavigationKey,
                  messageId: (function (e, t, n) {
                    let a = e.sourceIds.length ? t.findLast((t) => e.sourceIds.includes(t.id)) : void 0,
                      r = e.opening && null == e.revealOnNavigationKey
                    if (a && (!a.self || r)) return a.id
                    if (!a && e.sourceIds.length && n) return
                    if (r) return n ? void 0 : (t.find((e) => e.self) ?? t[0])?.id
                    let i = a ? t.indexOf(a) : t.findLastIndex((t) => t.self && Date.parse(t.createdAt) <= e.at)
                    if (i < 0 && n) return
                    let l = t.findIndex((e, t) => t > i && e.self),
                      s = l < 0 ? t.length : l,
                      o = t[Math.max(0, s - 1)]
                    return null != e.revealOnNavigationKey && o?.self ? void 0 : o?.id
                  })(am.jump, av, !ag.data || ag.hasNextPage),
                },
                activityTopic: { id: am.id, title: am.title },
                olderHistory: { cursor: ag.data ? (ag.data.pages.at(-1)?.before ?? null) : void 0 },
                isLoadingOlder: ag.isFetchingNextPage || ag.isLoading,
                emptyLabel: tX.formatMessage({
                  id: "orbit.activity.conversation.empty",
                  defaultMessage: "No messages linked to this topic yet.",
                }),
                loadOlderError: ag.isError
                  ? tX.formatMessage({
                      id: "orbit.activity.conversation.error",
                      defaultMessage: "Couldn\u2019t load this topic\u2019s messages.",
                    })
                  : void 0,
                onLoadOlder: () => {
                  ag.data ? ag.fetchNextPage() : ag.refetch()
                },
              }
            : null
      ;(eL[76] !== tu || eL[77] !== nw
        ? ((q = () => {
            if (null != nw && !nw.isDisposed()) return nw.connectReplies(tu)
          }),
          (G = [tu, nw]),
          (eL[76] = tu),
          (eL[77] = nw),
          (eL[78] = q),
          (eL[79] = G))
        : ((q = eL[78]), (G = eL[79])),
        (0, u.useEffect)(q, G),
        eL[80] !== tu || eL[81] !== nw
          ? ((F = () => (tu && nw?.composerEnabled && !nw.isDisposed() ? nw.subscribeSendIntegrity() : void 0)),
            ($ = [tu, nw]),
            (eL[80] = tu),
            (eL[81] = nw),
            (eL[82] = F),
            (eL[83] = $))
          : ((F = eL[82]), ($ = eL[83])),
        (0, u.useEffect)(F, $),
        eL[84] !== tu || eL[85] !== nw
          ? ((z = () => {
              if (tu && null != nw && !nw.isDisposed()) return nw.prewarm?.connect()
            }),
            (W = [tu, nw]),
            (eL[84] = tu),
            (eL[85] = nw),
            (eL[86] = z),
            (eL[87] = W))
          : ((z = eL[86]), (W = eL[87])),
        (0, u.useEffect)(z, W),
        eL[88] !== tu || eL[89] !== te || eL[90] !== t4 || eL[91] !== tn || eL[92] !== tW || eL[93] !== nw
          ? ((K = () => {
              let e
              if (!tu || !tn || null == te || null == nw || nw.isDisposed()) return
              let t = !1
              return (
                n
                  .e(83482)
                  .then(() => n("fZU0"))
                  .then((n) => {
                    let { connectOrbitVoicePreparation: a } = n
                    t || nw.isDisposed() || (e = a(tW, { conversationId: te, hostId: t4 }))
                  })
                  .catch(r3),
                () => {
                  ;((t = !0), e?.())
                }
              )
            }),
            (Y = [tu, tn, te, t4, tW, nw]),
            (eL[88] = tu),
            (eL[89] = te),
            (eL[90] = t4),
            (eL[91] = tn),
            (eL[92] = tW),
            (eL[93] = nw),
            (eL[94] = K),
            (eL[95] = Y))
          : ((K = eL[94]), (Y = eL[95])),
        (0, u.useEffect)(K, Y))
      let [ab, aI] = (0, u.useState)(null)
      if ((null != nw && nN && ab !== nw && aI(nw), eL[96] !== nG || eL[97] !== nw)) {
        let e
        ;(eL[99] !== nw
          ? ((e = (e) =>
              !e.self &&
              !e.deletedAt &&
              ("user" === e.role || "assistant" === e.role) &&
              (e.text.trim().length > 0 || e.attachments.length > 0 || nw?.threadAttachments.has(e.id))),
            (eL[99] = nw),
            (eL[100] = e))
          : (e = eL[100]),
          (H = nG.some(e)),
          (eL[96] = nG),
          (eL[97] = nw),
          (eL[98] = H))
      } else H = eL[98]
      let ax = H,
        aw = (0, u.useRef)(void 0)
      ;(eL[101] !== t3 ||
      eL[102] !== tu ||
      eL[103] !== te ||
      eL[104] !== tt ||
      eL[105] !== tR ||
      eL[106] !== e3 ||
      eL[107] !== tW ||
      eL[108] !== t5
        ? ((V = () => {
            if (!tu || null == t3 || null == t5 || null != tR || null == te) {
              aw.current = void 0
              return
            }
            let e = { threadId: te ?? void 0, profileId: tt, roomId: e3 ?? void 0 },
              t = (0, tK.z)(tW, e),
              n = null != t && t === aw.current ? t : (0, tK.S)(tW, e, "room_mount")
            return (n.identify(e), (aw.current = n), n.observeView())
          }),
          (J = [tW, tu, t3, t5, tR, te, tt, e3]),
          (eL[101] = t3),
          (eL[102] = tu),
          (eL[103] = te),
          (eL[104] = tt),
          (eL[105] = tR),
          (eL[106] = e3),
          (eL[107] = tW),
          (eL[108] = t5),
          (eL[109] = V),
          (eL[110] = J))
        : ((V = eL[109]), (J = eL[110])),
        (0, u.useLayoutEffect)(V, J),
        eL[111] !== t3 ||
        eL[112] !== tu ||
        eL[113] !== te ||
        eL[114] !== ax ||
        eL[115] !== nD ||
        eL[116] !== nN ||
        eL[117] !== tR ||
        eL[118] !== tW ||
        eL[119] !== t5
          ? ((Z = () => {
              if (!tu || null == t3 || null == t5 || null != tR) return
              let e = (0, tK.z)(tW, { threadId: te ?? void 0 })
              ;(nN && e?.record("client.history"),
                ax && e?.record("client.persisted_message"),
                nD && e?.record("client.history", "failure", "load_failed"))
            }),
            (Q = [tW, tu, t3, t5, tR, te, nN, nD, ax]),
            (eL[111] = t3),
            (eL[112] = tu),
            (eL[113] = te),
            (eL[114] = ax),
            (eL[115] = nD),
            (eL[116] = nN),
            (eL[117] = tR),
            (eL[118] = tW),
            (eL[119] = t5),
            (eL[120] = Z),
            (eL[121] = Q))
          : ((Z = eL[120]), (Q = eL[121])),
        (0, u.useLayoutEffect)(Z, Q),
        eL[122] !== tu || eL[123] !== tZ || eL[124] !== nw
          ? ((X = () => {
              if (tu && !tZ) return nw?.retainVisible()
            }),
            (ee = [tu, tZ, nw]),
            (eL[122] = tu),
            (eL[123] = tZ),
            (eL[124] = nw),
            (eL[125] = X),
            (eL[126] = ee))
          : ((X = eL[125]), (ee = eL[126])),
        (0, u.useLayoutEffect)(X, ee))
      let a_ = as || nD,
        aA = tu && au && nB && !a_ ? nX?.id : null,
        aS = (0, u.useRef)(void 0)
      ;(eL[127] === Symbol.for("react.memo_cache_sentinel")
        ? ((et = () => () => aS.current?.()), (eL[127] = et))
        : (et = eL[127]),
        eL[128] !== tH || eL[129] !== nw || eL[130] !== aA
          ? ((ea = [aA, tH, nw]), (eL[128] = tH), (eL[129] = nw), (eL[130] = aA), (eL[131] = ea))
          : (ea = eL[131]),
        (0, u.useLayoutEffect)(et, ea),
        eL[132] !== ap || eL[133] !== nj || eL[134] !== tH || eL[135] !== aA
          ? ((er =
              null != aA && null != nj
                ? (e, t) => {
                    ;(ap || tH.set(rk.Z, nj, null),
                      aS.current?.(),
                      (aS.current = (0, S.GR)(tH, { tboId: aA, topicId: e, returnFocusTo: t })))
                  }
                : void 0),
            (eL[132] = ap),
            (eL[133] = nj),
            (eL[134] = tH),
            (eL[135] = aA),
            (eL[136] = er))
          : (er = eL[136]))
      let ak = er
      ;(eL[137] !== tu || eL[138] !== nw
        ? ((ei = () => {
            if (null != nw) return (nw.performance.setActive(tu, nw), () => nw.performance.release(nw))
          }),
          (es = [tu, nw]),
          (eL[137] = tu),
          (eL[138] = nw),
          (eL[139] = ei),
          (eL[140] = es))
        : ((ei = eL[139]), (es = eL[140])),
        (0, u.useLayoutEffect)(ei, es))
      let aM = null != nw && ab === nw,
        aC = (0, o._U)(
          n6 && nJ && nX?.scope === "shared" && null != te && (0, L.h2)(nX, te) ? ez.dw : null,
          tt ?? null,
        ),
        aO = nJ && !eG ? nU : void 0
      ;(eL[141] !== aO || eL[142] !== tt || eL[143] !== tH
        ? ((eu = () => {
            if (!tt || !aO) return
            let e = { dotId: tt, openMessage: aO }
            return (
              tH.set(S.dj, e),
              () => {
                tH.get(S.dj) === e && tH.set(S.dj, null)
              }
            )
          }),
          (ef = [tH, tt, aO]),
          (eL[141] = aO),
          (eL[142] = tt),
          (eL[143] = tH),
          (eL[144] = eu),
          (eL[145] = ef))
        : ((eu = eL[144]), (ef = eL[145])),
        (0, u.useLayoutEffect)(eu, ef))
      let aR = nM === nI && nB && aM && n8 && !nQ && !a_ && null == tE,
        aD = nJ && aR
      ;(eL[146] !== aD ? ((eg = { enabled: aD }), (eL[146] = aD), (eL[147] = eg)) : (eg = eL[147]), (0, o.Ul)(al.M, eg))
      let aL = a_ && (!nB || (!nN && 0 === nG.length))
      ;(eL[148] !== t3 ||
      eL[149] !== tZ ||
      eL[150] !== nH ||
      eL[151] !== aR ||
      eL[152] !== e3 ||
      eL[153] !== tH ||
      eL[154] !== t5
        ? ((eb = () => {
            if (nH && aR && !tZ && null != t3 && null != t5 && null != e3)
              return tH.watch((e) => {
                let { get: t } = e
                if (!t(f.kF)) {
                  var n
                  return (
                    (n = { accountId: t3, userId: t5, roomId: e3 }),
                    tH.watch(({ get: e }) => {
                      let t,
                        a = e(v.chatGptAuthenticatedAccountId$),
                        r = e(v.chatGptAuthenticatedUserId$)
                      if (a !== n.accountId || r !== n.userId || !0 !== e(nY.$O)) return
                      let i = JSON.stringify([a, r]),
                        l = !0,
                        s = !1,
                        o = () => {
                          ;(clearTimeout(t), (0, aH.$I)(i, null))
                        },
                        d = () => {
                          if ((clearTimeout(t), l)) {
                            if (!s || document.hidden || !document.hasFocus()) return void o()
                            ;((0, aH.$I)(i, {
                              orbit_mobile_notifications: {
                                schema_version: 2,
                                selected_account_id: a,
                                viewing_room_ids: [n.roomId],
                                expires_at_ms: Date.now() + 3e4,
                              },
                            }),
                              (t = setTimeout(d, 1e4)))
                          }
                        },
                        u = (0, eB.m)({
                          accountId: a,
                          userId: r,
                          onUpdate: () => {},
                          onSubscribedChange: (e) => {
                            ;((s = e), d())
                          },
                        })
                      return (
                        document.addEventListener("visibilitychange", d),
                        window.addEventListener("focus", d),
                        window.addEventListener("blur", d),
                        () => {
                          ;((l = !1),
                            o(),
                            u(),
                            document.removeEventListener("visibilitychange", d),
                            window.removeEventListener("focus", d),
                            window.removeEventListener("blur", d))
                        }
                      )
                    })
                  )
                }
              })
          }),
          (eA = [tH, nH, aR, tZ, t3, t5, e3]),
          (eL[148] = t3),
          (eL[149] = tZ),
          (eL[150] = nH),
          (eL[151] = aR),
          (eL[152] = e3),
          (eL[153] = tH),
          (eL[154] = t5),
          (eL[155] = eb),
          (eL[156] = eA))
        : ((eb = eL[155]), (eA = eL[156])),
        (0, u.useLayoutEffect)(eb, eA))
      let aB = aL ? "CHATGPT_TBO_ONBOARDING_FAILURE_STAGE_ROOM_HISTORY" : tE?.stage,
        az = aL ? "CHATGPT_TBO_ONBOARDING_ERROR_CATEGORY_FAILED" : tE?.category
      eL[157] !== az ||
      eL[158] !== aB ||
      eL[159] !== nH ||
      eL[160] !== tt ||
      eL[161] !== aR ||
      eL[162] !== e3 ||
      eL[163] !== tW
        ? ((eS = () =>
            (function (e, t) {
              let n = e.get(v.chatGptAuthenticatedAccountId$),
                a = e.get(v.chatGptAuthenticatedUserId$)
              if (null == n || null == a || null == t.tboId) return () => {}
              let r = e.get(tq, { accountId: n, userId: a, tboId: t.tboId }),
                i = ++r.viewGeneration
              if (!t.active) return (tG(e, r), () => {})
              ;(null == r.visit || (null != r.visit.roomId && null != t.roomId && r.visit.roomId !== t.roomId)) &&
                (r.visit = { id: crypto.randomUUID() })
              let l = r.visit
              return (
                t.ready &&
                  null == t.error &&
                  null != t.roomId &&
                  null == l.roomId &&
                  ((l.roomId = t.roomId),
                  (0, tc.yy)(e, tL, {
                    tboId: t.tboId,
                    roomId: t.roomId,
                    tboSessionId: l.id,
                    source: "CHATGPT_TBO_ROOM_SOURCE_OTHER",
                  })),
                () => {
                  queueMicrotask(() => {
                    r.viewGeneration === i && tG(e, r)
                  })
                }
              )
            })(tW, {
              tboId: tt,
              roomId: e3 ?? void 0,
              active: nH && "visible" === document.visibilityState,
              ready: aR,
              error: null == aB || null == az ? void 0 : { stage: aB, category: az },
            })),
          (eL[157] = az),
          (eL[158] = aB),
          (eL[159] = nH),
          (eL[160] = tt),
          (eL[161] = aR),
          (eL[162] = e3),
          (eL[163] = tW),
          (eL[164] = eS))
        : (eS = eL[164])
      let aW = (0, u.useEffectEvent)(eS)
      if (
        (eL[165] !== aW
          ? ((ek = () => {
              let e = aW(),
                t = () => {
                  ;(e(), (e = aW()))
                }
              return (
                document.addEventListener("visibilitychange", t),
                () => {
                  ;(document.removeEventListener("visibilitychange", t), e())
                }
              )
            }),
            (eL[165] = aW),
            (eL[166] = ek))
          : (ek = eL[166]),
        eL[167] !== t3 ||
        eL[168] !== az ||
        eL[169] !== aB ||
        eL[170] !== nH ||
        eL[171] !== tt ||
        eL[172] !== aR ||
        eL[173] !== e3 ||
        eL[174] !== t5
          ? ((eM = [t3, t5, tt, e3, nH, aR, aB, az]),
            (eL[167] = t3),
            (eL[168] = az),
            (eL[169] = aB),
            (eL[170] = nH),
            (eL[171] = tt),
            (eL[172] = aR),
            (eL[173] = e3),
            (eL[174] = t5),
            (eL[175] = eM))
          : (eM = eL[175]),
        (0, u.useEffect)(ek, eM),
        null != tR && null != nw)
      ) {
        let e, t, n, r, i
        eL[176] !== nv || eL[177] !== np
          ? ((e = { ...nv, ...np }), (eL[176] = nv), (eL[177] = np), (eL[178] = e))
          : (e = eL[178])
        let l = tu && null != tt
        return (
          eL[179] !== tR || eL[180] !== nw || eL[181] !== n9
            ? ((t = (e) => {
                let { renderMessageContent: t } = e
                return tR(nw.controller, nw.media, (e, n) => t(e) ?? nw.renderMessageContent(e, n9, n))
              }),
              (eL[179] = tR),
              (eL[180] = nw),
              (eL[181] = n9),
              (eL[182] = t))
            : (t = eL[182]),
          eL[183] !== e3 || eL[184] !== nw.email || eL[185] !== nw.key || eL[186] !== l || eL[187] !== t
            ? ((n = (0, a.jsx)(ta, { client: nw.email, sessionKey: nw.key, roomId: e3, enabled: l, children: t })),
              (eL[183] = e3),
              (eL[184] = nw.email),
              (eL[185] = nw.key),
              (eL[186] = l),
              (eL[187] = t),
              (eL[188] = n))
            : (n = eL[188]),
          eL[189] !== tu || eL[190] !== n
            ? ((r = (0, a.jsx)(nK.D, { active: tu, children: n })), (eL[189] = tu), (eL[190] = n), (eL[191] = r))
            : (r = eL[191]),
          eL[192] !== e || eL[193] !== r
            ? ((i = (0, a.jsx)("div", { className: "contents", style: e, children: r })),
              (eL[192] = e),
              (eL[193] = r),
              (eL[194] = i))
            : (i = eL[194]),
          i
        )
      }
      eL[195] !== tX || eL[196] !== nj || eL[197] !== tH || eL[198] !== nw
        ? ((eC = function (e, t, n) {
            nw &&
              tH.set(rk.Z, nj, {
                type: "message",
                rootId: nw.openReply(e),
                entryId: e.id,
                target:
                  n ??
                  (e.deliveryState && e.replyTo
                    ? e.replyTo
                    : {
                        messageId: e.id,
                        text: (0, aU.yv)(e, tX),
                        author: t,
                        email: e.email,
                        externalSource: e.externalSource,
                      }),
              })
          }),
          (eL[195] = tX),
          (eL[196] = nj),
          (eL[197] = tH),
          (eL[198] = nw),
          (eL[199] = eC))
        : (eC = eL[199])
      let aY = eC,
        a0 = tn && (!nB || (!aM && 0 === nG.length)) && null == tP && !a_
      ;(eL[200] !== a0 || eL[201] !== tP
        ? ((eT = tP),
          a0 && (eT = (0, a.jsx)(A.u, { delay: !1, debugName: "NativeMessagingRoom", chromeProvided: !0 })),
          (eL[200] = a0),
          (eL[201] = tP),
          (eL[202] = eT))
        : (eT = eL[202]),
        eL[203] !== nJ || eL[204] !== tN || eL[205] !== nE
          ? ((eP = tN?.(nJ ? nE : void 0)), (eL[203] = nJ), (eL[204] = tN), (eL[205] = nE), (eL[206] = eP))
          : (eP = eL[206]))
      let a1 = eP
      eL[207] !== nR || eL[208] !== nH || eL[209] !== nw || eL[210] !== tM
        ? ((eU =
            nH &&
            "transparent" !== tM &&
            nR?.loaded &&
            !nR.loading &&
            !nR.historyAnchor &&
            !nR.cursors.after &&
            void 0 === nR.gapBeforeMessageId
              ? nw?.getDotLimitNoticeId(nR.messages)
              : void 0),
          (eL[207] = nR),
          (eL[208] = nH),
          (eL[209] = nw),
          (eL[210] = tM),
          (eL[211] = eU))
        : (eU = eL[211])
      let a4 = eU
      eL[212] !== nv || eL[213] !== np
        ? ((eE = { ...nv, ...np }), (eL[212] = nv), (eL[213] = np), (eL[214] = eE))
        : (eE = eL[214])
      let a5 = "actions" === t$ && a1,
        a6 = nM ?? "pending",
        a7 = tu && null != tt && null != nw
      return (
        eL[215] !== tu ||
        eL[216] !== ap ||
        eL[217] !== nx ||
        eL[218] !== tv ||
        eL[219] !== te ||
        eL[220] !== eG ||
        eL[221] !== a4 ||
        eL[222] !== aC ||
        eL[223] !== ay ||
        eL[224] !== ax ||
        eL[225] !== a1 ||
        eL[226] !== t$ ||
        eL[227] !== aM ||
        eL[228] !== t4 ||
        eL[229] !== nv ||
        eL[230] !== t ||
        eL[231] !== nJ ||
        eL[232] !== tX ||
        eL[233] !== t0 ||
        eL[234] !== tZ ||
        eL[235] !== tn ||
        eL[236] !== t1 ||
        eL[237] !== a0 ||
        eL[238] !== np ||
        eL[239] !== tO ||
        eL[240] !== ak ||
        eL[241] !== aY ||
        eL[242] !== tt ||
        eL[243] !== nX ||
        eL[244] !== aR ||
        eL[245] !== nj ||
        eL[246] !== nS ||
        eL[247] !== eF ||
        eL[248] !== eT ||
        eL[249] !== tH ||
        eL[250] !== tW ||
        eL[251] !== nh ||
        eL[252] !== nw ||
        eL[253] !== n7 ||
        eL[254] !== n9 ||
        eL[255] !== tQ ||
        eL[256] !== tM ||
        eL[257] !== am ||
        eL[258] !== nm
          ? ((eO = (e) => {
              let { renderMessageContent: n, renderReplyPreview: r } = e
              return (0, a.jsx)(tF.Provider, {
                value: {
                  conversationId: te,
                  client:
                    null == nw
                      ? null
                      : {
                          controller: nw.controller,
                          capturePageContext: nw.capturePageContext,
                          uploads: nw.annotationUploads,
                        },
                },
                children: (0, a.jsx)(o.Ui, {
                  scope: tz,
                  value: {
                    viewId: tQ,
                    threadId: te ?? void 0,
                    tboId: tu ? tt : void 0,
                    ready: tu && !a0 && aM,
                    hasIncomingMessages: ax,
                    dotLimitNoticeId: a4,
                    composerPresentation: tv,
                  },
                  children: (0, a.jsx)(r6, {
                    revealTarget: eF,
                    transcriptContainer: tU,
                    fadeBehindComposer: "transparent" === tM,
                    transcriptStyle: { ...nv, ...np },
                    initialMessageEntrance: t,
                    session: nw,
                    replySelection$: nS,
                    onEscape: tO,
                    renderMessageActions: r2,
                    renderMessageContent: (e, t) => n(e) ?? nw?.renderMessageContent(e, n9, t),
                    renderReplyPreview: (e, t) => {
                      let n,
                        i = nw?.replies.getMessage("messageId" in e ? e.messageId : e.id) ?? e
                      if ("deletedAt" in i && i.deletedAt)
                        return (0, a.jsx)(c.A, {
                          id: "restricted.aeonMessaging.roomUi.messageDeleted",
                          defaultMessage: "Message deleted",
                        })
                      let l = "composer" !== t || ("part" in e && e.part) ? e : i
                      return (
                        r(l) ??
                        (!(n = "preview" in l ? (0, aU.yv)(l, tX) : l.text) &&
                        "attachments" in l &&
                        l.attachments.length > 0
                          ? tX.formatMessage({
                              id: "restricted.aeonMessaging.roomUi.attachment",
                              defaultMessage: "Attachment",
                            })
                          : n
                            ? (0, rS.i)(n)
                            : null)
                      )
                    },
                    active: tu,
                    header: "full" === t$ ? a1 : null,
                    showEmptyState: !tn,
                    emptyState:
                      aC && null == aC.job && aR && null != nw && null == eT
                        ? (0, a.jsx)(rW, { draftId: aC.clientThreadId, onSelect: nw.sendChatText })
                        : void 0,
                    replyThreads: {
                      activityReply: ap,
                      discussionTopic: eG,
                      indicator: {
                        groups: nw?.replies,
                        label: (e) =>
                          null == e
                            ? tX.formatMessage({
                                id: "restricted.aeon.messaging.viewReplies",
                                defaultMessage: "View replies",
                              })
                            : tX.formatMessage(
                                {
                                  id: "restricted.aeon.messaging.replyCount",
                                  defaultMessage: "{count, plural, one {# reply} other {# replies}}",
                                },
                                { count: e },
                              ),
                      },
                      focused: ay,
                      onOpen: aY,
                      onClose: () => {
                        let e = am ?? ap
                        ;(e && tH.get(rk.Z, nj) !== e) || tH.set(rk.Z, nj, null)
                      },
                      onOpenActivity: ak,
                    },
                    onOpenLink: r1,
                    statusContent: eT,
                    renderComposerSurface: tY,
                    renderAttachment: (e, t) => {
                      if (null != tt && e.senderAeonId === tt) {
                        let e = (function (e, t) {
                          if ("link" !== t.type || t.site || !t.title?.trim()) return null
                          let n = URL.parse(t.publicUrl)
                          if (null == n || !(0, B.OL)(n.origin)) return null
                          let r = /^#settings\/Plugins\/((?:Plugin_|plugin_)[A-Za-z0-9_-]{1,160})$/.exec(n.hash)
                          if (null == r || t.publicUrl !== `${n.origin}/${n.hash}`) return null
                          let i = (0, rx.i4)(r[1])
                          return (0, a.jsx)(aX.R9, {
                            children: (0, a.jsx)(aX.TY, { onClick: () => e.get(ec.gM).navigate(i), children: t.title }),
                          })
                        })(tW, t)
                        if (null != e) return e
                      }
                      if (t0 && t1 && null != te && null != t.site) {
                        let n = (0, em.GI)((0, ts.WL)(t.site.live_url))
                        if (null != n)
                          return (0, a.jsx)(rq, {
                            attachment: t,
                            messageId: e.id,
                            conversationId: te,
                            resource: {
                              type: "appgen-app",
                              projectId: t.site.project_id,
                              url: n,
                              preferredLiveUrl: n,
                              title: t.title || null,
                            },
                          })
                      }
                      let n = (0, aU.gq)(e, t)
                      return null == n || null == nw
                        ? void 0
                        : (0, a.jsx)(nf, { message: e, attachment: t, context: n, media: nw.media })
                    },
                    renderChannelDivider: r0,
                    renderMessageText: (e, t, n) => {
                      if (null == tt || null == te) return
                      let a =
                        n7 &&
                        nx &&
                        !tZ &&
                        nX?.scope === "shared" &&
                        nX.id === tt &&
                        (0, eX.bH)(nX) &&
                        e.senderAeonId === tt &&
                        nw?.shareReplies().get(e.id) != null
                          ? (function (e) {
                              if (
                                !/\b(?:can[\u2019']t|cannot) (?:grant|share|invite)\b[^.!?\n]*\bchat\b/i.test(e) ||
                                !/\bsharing settings\b/i.test(e) ||
                                /\b(?:denied|restricted|blocked|policy|permissions?|not authorized|already has access|cannot be shared|can[\u2019']t be shared|not allowed|not permitted|warning|sensitive|connected apps?|connectors?)\b/i.test(
                                  e,
                                )
                              )
                                return null
                              let t = /\bI found (?:two|multiple|\d+) [\p{L}\p{M} \u2019'-]{1,80} accounts\b/u.exec(
                                e,
                              )?.[0]
                              return e
                                .trim()
                                .split(/[.!?]\s+|\n+/)
                                .every(
                                  (e) =>
                                    (null != t && e.startsWith(t)) ||
                                    /^(?:I (?:can verify access, but I )?(?:can[\u2019']t|cannot) (?:grant|share|invite)\b|(?:in|open|go to) [^.!?]*\bsharing settings\b|that won[\u2019']t share this private chat\b)/i.test(
                                      e,
                                    ),
                                )
                                ? { finding: t }
                                : null
                            })(t)
                          : null
                      return rj(
                        e,
                        a
                          ? tX.formatMessage(
                              {
                                id: "orbit.job.chat.shareChooseAccount",
                                defaultMessage:
                                  "{hasFinding, select, yes {{finding}. Choose the account and role to share this dot.} other {Choose the account and role to share this dot.}}",
                              },
                              { hasFinding: a.finding ? "yes" : "no", finding: a.finding ?? "" },
                            )
                          : t,
                        tt,
                        { hostId: t4, threadId: te },
                        n,
                        nJ,
                      )
                    },
                    colorScheme: { outgoingMessage: nm, sendButton: nh ?? void 0 },
                  }),
                }),
              })
            }),
            (eL[215] = tu),
            (eL[216] = ap),
            (eL[217] = nx),
            (eL[218] = tv),
            (eL[219] = te),
            (eL[220] = eG),
            (eL[221] = a4),
            (eL[222] = aC),
            (eL[223] = ay),
            (eL[224] = ax),
            (eL[225] = a1),
            (eL[226] = t$),
            (eL[227] = aM),
            (eL[228] = t4),
            (eL[229] = nv),
            (eL[230] = t),
            (eL[231] = nJ),
            (eL[232] = tX),
            (eL[233] = t0),
            (eL[234] = tZ),
            (eL[235] = tn),
            (eL[236] = t1),
            (eL[237] = a0),
            (eL[238] = np),
            (eL[239] = tO),
            (eL[240] = ak),
            (eL[241] = aY),
            (eL[242] = tt),
            (eL[243] = nX),
            (eL[244] = aR),
            (eL[245] = nj),
            (eL[246] = nS),
            (eL[247] = eF),
            (eL[248] = eT),
            (eL[249] = tH),
            (eL[250] = tW),
            (eL[251] = nh),
            (eL[252] = nw),
            (eL[253] = n7),
            (eL[254] = n9),
            (eL[255] = tQ),
            (eL[256] = tM),
            (eL[257] = am),
            (eL[258] = nm),
            (eL[259] = eO))
          : (eO = eL[259]),
        eL[260] !== nP || eL[261] !== e3 || eL[262] !== a6 || eL[263] !== a7 || eL[264] !== eO
          ? ((eR = (0, a.jsx)(ta, { client: nP, sessionKey: a6, roomId: e3, enabled: a7, children: eO })),
            (eL[260] = nP),
            (eL[261] = e3),
            (eL[262] = a6),
            (eL[263] = a7),
            (eL[264] = eO),
            (eL[265] = eR))
          : (eR = eL[265]),
        eL[266] !== tu || eL[267] !== nT || eL[268] !== a5 || eL[269] !== eR
          ? ((eN = (0, a.jsx)("div", {
              className: "h-full min-h-0",
              children: (0, a.jsxs)(nK.D, { active: tu, feedbackRoom: nT, children: [a5, eR] }),
            })),
            (eL[266] = tu),
            (eL[267] = nT),
            (eL[268] = a5),
            (eL[269] = eR),
            (eL[270] = eN))
          : (eN = eL[270]),
        eL[271] !== nC || eL[272] !== eE || eL[273] !== eN
          ? ((eD = (0, a.jsx)("div", {
              className: "h-full min-h-0",
              style: eE,
              onFocusCapture: nC,
              onInputCapture: nC,
              children: eN,
            })),
            (eL[271] = nC),
            (eL[272] = eE),
            (eL[273] = eN),
            (eL[274] = eD))
          : (eD = eL[274]),
        eD
      )
    }
    function r0(e, t) {
      return (0, a.jsx)(r$, { message: e, showTimestamp: t })
    }
    function r1(e) {
      ;(0, ey.E0)({ href: e, initiator: "external_link" })
    }
    function r2(e) {
      return (0, a.jsx)(eG, { ...e })
    }
    function r3() {}
    function r4() {
      return !1
    }
    function r5(e) {
      return e?.isDisposed() ? null : e
    }
    function r6(e) {
      let t,
        n,
        i,
        l,
        s,
        o,
        d,
        c,
        p = (0, r.c)(22)
      p[0] !== e
        ? (({ session: l, replySelection$: n, replyThreads: i, ...t } = e),
          (p[0] = e),
          (p[1] = t),
          (p[2] = n),
          (p[3] = i),
          (p[4] = l))
        : ((t = p[1]), (n = p[2]), (i = p[3]), (l = p[4]))
      let m = (0, ed.A)(),
        h = (0, eo.No)(n),
        f = (0, eo.No)(l?.replies.showOptionReplies$ ?? null),
        g = h?.type === "message" ? h : null,
        v = g?.rootId
      p[5] !== v || p[6] !== l
        ? ((s = () => (null == v ? void 0 : l?.replies.get(v))), (p[5] = v), (p[6] = l), (p[7] = s))
        : (s = p[7])
      let y = s,
        b = (0, u.useSyncExternalStore)(null == l ? it : l.replies.subscribe, y, ie),
        I = l?.controller ?? null,
        x = f ?? !1
      return (
        p[8] !== m || p[9] !== b || p[10] !== i.focused || p[11] !== g || p[12] !== l
          ? ((o =
              i.focused ??
              (g && b
                ? {
                    target: g.target,
                    rootMessageId: b.rootId,
                    ...(function ({ messages: e, rootId: t }, n, a) {
                      let r = e.find((e) => e.id === t),
                        i = r?.attachments.some((e) => e.parts?.length)
                      if (!n.part && !i && !e.some((e) => e.replyTo?.part)) return { messages: e }
                      let l = new Map(e.map((e) => [e.id, e])),
                        s = new Map(),
                        o = !1
                      function d(e) {
                        let t,
                          n = e,
                          a = new Set()
                        for (; !a.has(n);) {
                          if (s.has(n)) {
                            t = s.get(n)
                            break
                          }
                          a.add(n)
                          let e = l.get(n)
                          if (!e) {
                            o = !0
                            break
                          }
                          if (e.deletedAt || !e.replyTo) break
                          if (e.replyTo.part) {
                            t = e.replyTo
                            break
                          }
                          n = e.replyTo.messageId
                        }
                        for (let e of a) s.set(e, t)
                        return t
                      }
                      let u = n.part ? n : d(a)
                      if (!u?.part) return o ? { messages: e.filter((e) => e.id === a) } : { messages: e }
                      let { attachmentId: c, attachmentPartId: p } = u.part,
                        m = l.get(u.messageId),
                        h = m?.attachments
                          .find((e) => e.attachmentId === c && !e.isUnavailable)
                          ?.parts?.find((e) => e.attachmentPartId === p)
                      return {
                        messages: e.filter((e) => {
                          if (e.deletedAt) return !1
                          if (e.id === u.messageId) return null != h
                          let t = d(e.id)
                          return (
                            t?.messageId === u.messageId && t.part?.attachmentId === c && t.part.attachmentPartId === p
                          )
                        }),
                        bubbleTitle: m?.deletedAt ? void 0 : h?.title,
                      }
                    })(b, g.target, g.entryId),
                    olderHistory: { cursor: b.olderCursor },
                    isLoadingOlder: b.isLoadingOlder,
                    loadOlderError: b.loadOlderError
                      ? m.formatMessage({
                          id: "restricted.aeon.messaging.olderRepliesError",
                          defaultMessage: "Could not load earlier replies",
                        })
                      : void 0,
                    onLoadOlder: () => l?.loadOlderReply(g.rootId),
                  }
                : null)),
            (p[8] = m),
            (p[9] = b),
            (p[10] = i.focused),
            (p[11] = g),
            (p[12] = l),
            (p[13] = o))
          : (o = p[13]),
        p[14] !== i || p[15] !== x || p[16] !== o
          ? ((d = { ...i, showOptionReplies: x, focused: o }), (p[14] = i), (p[15] = x), (p[16] = o), (p[17] = d))
          : (d = p[17]),
        p[18] !== t || p[19] !== I || p[20] !== d
          ? ((c = (0, a.jsx)(r7, { ...t, controller: I, replyThreads: d })),
            (p[18] = t),
            (p[19] = I),
            (p[20] = d),
            (p[21] = c))
          : (c = p[21]),
        c
      )
    }
    function r7(e) {
      let t,
        n,
        l,
        s,
        o = (0, r.c)(8),
        d = (0, i.gh)(T.u),
        c = (0, u.useContext)(eA.C)
      o[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = { name: "chatgpt.conversations" }), (o[0] = t))
        : (t = o[0])
      let { isCapable: p } = (0, eo.L7)((0, i.WT)(eu.G, t))
      o[1] !== d ? ((n = (e) => (0, ec.oo)(d, (0, eg.mv)(e))), (o[1] = d), (o[2] = n)) : (n = o[2])
      let m = n,
        h = c ?? (p ? m : null)
      return (
        o[3] !== e ? ((l = (0, a.jsx)(tr.Co, { ...e })), (o[3] = e), (o[4] = l)) : (l = o[4]),
        o[5] !== h || o[6] !== l
          ? ((s = (0, a.jsx)(eA.C, { value: h, children: l })), (o[5] = h), (o[6] = l), (o[7] = s))
          : (s = o[7]),
        s
      )
    }
    function r9(e) {
      return null != e && !e.deletedAt && "user" === e.role && null == e.senderAeonId && null != (0, tu.oC)(e.text)
    }
    let r8 = () => null,
      ie = () => void 0,
      it = () => () => {}
    var ia = n("wufW"),
      ir = n("awvH"),
      ii = n("sdD8"),
      il = n("rkZ2")
    function is(e) {
      let t,
        n = (0, r.c)(12),
        i = (0, o.gh)(T.u),
        l = (0, o.Ul)(ee.Th),
        s = (0, o.Ul)(ee.U8),
        d = (0, o.Ul)(ee.Vq),
        { isError: u } = (0, o.Ul)($.vA),
        p = (0, o.Ul)(v.m0)
      if (!l && (u || d)) {
        let e, t, r, l, s
        return (
          n[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)("span", {
                role: "alert",
                children: (0, a.jsx)(c.A, {
                  id: "orbit.messaging.accessError",
                  defaultMessage: "We couldn\u2019t check access to messages",
                }),
              })),
              (t = G.I && (0, a.jsx)(G.I, {})),
              (n[0] = e),
              (n[1] = t))
            : ((e = n[0]), (t = n[1])),
          n[2] !== i ? ((r = () => void (0, $.Bu)(i)), (n[2] = i), (n[3] = r)) : (r = n[3]),
          n[4] === Symbol.for("react.memo_cache_sentinel")
            ? ((l = (0, a.jsx)(c.A, { id: "orbit.messaging.retryAccess", defaultMessage: "Try again" })), (n[4] = l))
            : (l = n[4]),
          n[5] !== r
            ? ((s = (0, a.jsx)(x.A, {
                className: "h-full select-none",
                layout: "page",
                title: e,
                actions: (0, a.jsxs)(a.Fragment, {
                  children: [t, (0, a.jsx)(b.$, { color: "secondary", onClick: r, children: l })],
                }),
              })),
              (n[5] = r),
              (n[6] = s))
            : (s = n[6]),
          s
        )
      }
      if ("denied" === p.status && ("missing-account" === p.reason || "account-mismatch" === p.reason)) {
        let e
        return (
          n[7] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(m.u, { presentationId: "orbit_account_access_error" })), (n[7] = e))
            : (e = n[7]),
          e
        )
      }
      if (!l && s) {
        let e
        return (
          n[8] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(A.u, { delay: !1 })), (n[8] = e))
            : (e = n[8]),
          e
        )
      }
      return (
        n[9] !== l || n[10] !== e
          ? ((t = l
              ? (0, a.jsx)(io, { ...e })
              : (0, a.jsx)(I.W, {
                  className: "h-full",
                  children: (0, a.jsx)(c.A, {
                    id: "restricted.aeonMessaging.unavailable",
                    defaultMessage: "Messages aren\u2019t available for this account",
                  }),
                })),
            (n[9] = l),
            (n[10] = e),
            (n[11] = t))
          : (t = n[11]),
        t
      )
    }
    function io(e) {
      let t,
        n,
        m,
        x,
        T,
        G,
        $,
        W,
        K,
        Y,
        H,
        V,
        J,
        Q,
        ee,
        en,
        ea,
        er,
        ei,
        el,
        es,
        eo,
        ed,
        eu,
        ec,
        ep,
        em,
        eh,
        ef,
        eg,
        ev,
        ey = (0, r.c)(178),
        {
          conversationId: eb,
          discussionTopic: eI,
          dotId: ex,
          hostId: ew,
          active: e_,
          headerPresentation: eA,
          composerPresentation: ej,
          surface: eS,
          onEscape: ek,
        } = e,
        eM = void 0 === eA ? (e_ ? "full" : "none") : eA,
        eC = (0, o.gh)(P.GD),
        eT = "omni-dot" === (0, u.useContext)(h.mw),
        eP = (0, o.Ul)(eT ? null : F.i3),
        eU = (0, u.useContext)(g.Gc),
        [eE] = (0, u.useState)(z.gz),
        eO = (0, p.Zp)(),
        eR = (0, p.zy)(),
        eN = (0, o._U)(E.JW, "703400933"),
        eD = new URLSearchParams(eR.search),
        eL = (0, o.Ul)(v.chatGptAuthenticatedAccountId$),
        eq = (0, o.Ul)(v.chatGptAuthenticatedUserId$),
        eG = (0, o.Ul)(il.SU),
        eF = null != ex && eC.value.orbitId === ex && "local-thread" === eC.value.routeKind ? eC.value.hostId : null,
        e$ = "full" === eM,
        eB = (0, o._U)(L.jC, ex ?? null),
        ez = (0, o._U)(L.cloudAeonByThreadId$, null == ex ? eb : null),
        { data: eW, isPending: eK, isFetching: eY, isError: eH, refetch: eV } = null == ex ? ez : eB,
        eJ = "open" === (0, il.Y_)(eG)
      ey[0] !== eL || ey[1] !== eb || ey[2] !== ex || ey[3] !== eR.state || ey[4] !== eJ || ey[5] !== eq
        ? ((t = (0, ir.kk)({
            conversationId: eb,
            dotId: ex,
            profileOpen: eJ,
            accountId: eL,
            userId: eq,
            locationState: eR.state,
          })),
          (ey[0] = eL),
          (ey[1] = eb),
          (ey[2] = ex),
          (ey[3] = eR.state),
          (ey[4] = eJ),
          (ey[5] = eq),
          (ey[6] = t))
        : (t = ey[6])
      let { isProfileOpen: eZ } = t,
        eQ = e_ && e$,
        eX = eW?.id ?? null
      ey[7] !== eb || ey[8] !== eG || ey[9] !== eZ || ey[10] !== eQ || ey[11] !== eX
        ? ((n = { enabled: eQ, isOrbitMessagingView: eG, conversationId: eb, profileId: eX, isProfileOpen: eZ }),
          (ey[7] = eb),
          (ey[8] = eG),
          (ey[9] = eZ),
          (ey[10] = eQ),
          (ey[11] = eX),
          (ey[12] = n))
        : (n = ey[12])
      let {
          summaryCard: e0,
          hasPanelHost: e1,
          setSummaryContainer: e2,
          contentShift: e3,
        } = (function (e) {
          let t,
            n,
            a,
            i = (0, r.c)(17),
            { enabled: l, isOrbitMessagingView: s, conversationId: d, profileId: c, isProfileOpen: p } = e,
            m = (0, o._U)(C.Y, c),
            h = (0, o.Ul)(f.kF),
            [g, v] = (0, u.useState)(!1),
            [y, b] = (0, u.useState)(null),
            I = l && !h,
            x = I && m && s && null != d,
            w = (0, o.Ul)(!!m && R.qr),
            _ = (0, o._U)(x && !w ? S.zB : void 0, c ?? ""),
            A = I && p && !m ? 300 : _,
            j = w ? 340 : void 0,
            k = g && null == _,
            M = m ? void 0 : 300
          i[0] !== d || i[1] !== A || i[2] !== x || i[3] !== j || i[4] !== k || i[5] !== M || i[6] !== w
            ? ((t = {
                contentShiftResetKey: d,
                isEnabled: x,
                supportsDocking: w,
                summaryPanelWidth: j,
                controlledIsOpen: k,
                centeredPanelGap: M,
                floatingPanelWidth: A,
              }),
              (i[0] = d),
              (i[1] = A),
              (i[2] = x),
              (i[3] = j),
              (i[4] = k),
              (i[5] = M),
              (i[6] = w),
              (i[7] = t))
            : (t = i[7])
          let { contentShift: T, displayMode: P } = (0, N.u)(t),
            U = x && "overlay" !== P,
            E = "docked" === P && g,
            O = U ? y : null
          return (
            i[8] !== E || i[9] !== g || i[10] !== O || i[11] !== w
              ? ((n = { open: g, onOpenChange: v, unified: w, dockedOpen: E, inlineContainer: O }),
                (i[8] = E),
                (i[9] = g),
                (i[10] = O),
                (i[11] = w),
                (i[12] = n))
              : (n = i[12]),
            i[13] !== T || i[14] !== x || i[15] !== n
              ? ((a = { hasPanelHost: x, setSummaryContainer: b, contentShift: T, summaryCard: n }),
                (i[13] = T),
                (i[14] = x),
                (i[15] = n),
                (i[16] = a))
              : (a = i[16]),
            a
          )
        })(n),
        { dockedOpen: e4 } = e0,
        e5 = eG ? e3 : void 0
      ey[13] !== e5 ? ((m = { "--orbit-messages-content-x": e5 }), (ey[13] = e5), (ey[14] = m)) : (m = ey[14])
      let e6 = m,
        e7 = eW?.scope === "shared" ? eW.id : null
      ey[15] !== e_ || ey[16] !== eb || ey[17] !== ex || ey[18] !== eW
        ? ((x = !1), (ey[15] = e_), (ey[16] = eb), (ey[17] = ex), (ey[18] = eW), (ey[19] = x))
        : (x = ey[19])
      let e9 = x
      ;(ey[20] !== e9 ? ((T = { enabled: e9 }), (ey[20] = e9), (ey[21] = T)) : (T = ey[21]),
        (0, o.Ul)(q.B, T),
        ey[22] !== e_ ? ((G = { enabled: e_ }), (ey[22] = e_), (ey[23] = G)) : (G = ey[23]))
      let { data: e8, isPending: te, isError: tt, refetch: tn } = (0, o._U)(X.K, e7, G),
        ta = null == e7 ? eW?.messaging_room_id : e8,
        tr = e_ && null != e8 && eW?.created_by_me === !1 ? e7 : null
      ;(ey[24] !== tr || ey[25] !== eC
        ? (($ = () => {
            null != tr && (0, U.lU)(eC, tr)
          }),
          (W = [tr, eC]),
          (ey[24] = tr),
          (ey[25] = eC),
          (ey[26] = $),
          (ey[27] = W))
        : (($ = ey[26]), (W = ey[27])),
        (0, u.useEffect)($, W))
      let ti = (0, o.Ul)(M.Rn),
        { data: tl, isFetching: ts } = (0, i.S2)(k.b, { tboId: e_ && ti ? ex : null, automationId: eD.get(k.u) }),
        to = eT || ts || null != tl,
        td = eR.state?.openDotMessage,
        tu = to
          ? void 0
          : eD.get("message_id") || (eN && eD.get("roomId") === ta ? (eD.get("messageId") ?? void 0) : void 0)
      ey[28] !== eL ||
      ey[29] !== e_ ||
      ey[30] !== eb ||
      ey[31] !== ex ||
      ey[32] !== eG ||
      ey[33] !== eW ||
      ey[34] !== e7 ||
      ey[35] !== eq
        ? ((K =
            e_ &&
            eG &&
            null != eL &&
            null != eq &&
            (null != ex || null != eb) &&
            null != eW &&
            null == e7 &&
            (null != ex ? eW?.status === "active" : null != eb && (0, L.h2)(eW, eb)) &&
            null != eW &&
            null == eW.messaging_room_id),
          (ey[28] = eL),
          (ey[29] = e_),
          (ey[30] = eb),
          (ey[31] = ex),
          (ey[32] = eG),
          (ey[33] = eW),
          (ey[34] = e7),
          (ey[35] = eq),
          (ey[36] = K))
        : (K = ey[36])
      let tc = K
      ey[37] !== eL || ey[38] !== eb || ey[39] !== ex || ey[40] !== eW || ey[41] !== eq
        ? ((Y =
            null != eW && null != eL && null != eq && (null != ex || null != eb)
              ? JSON.stringify([eL, eq, eb, eW.id])
              : null),
          (ey[37] = eL),
          (ey[38] = eb),
          (ey[39] = ex),
          (ey[40] = eW),
          (ey[41] = eq),
          (ey[42] = Y))
        : (Y = ey[42])
      let tp = Y,
        [tm, th] = (0, u.useState)(null),
        tf = (0, u.useRef)(null),
        [tg, tv] = (0, u.useState)(null)
      ey[43] !== eL ||
      ey[44] !== tm ||
      ey[45] !== eb ||
      ey[46] !== ex ||
      ey[47] !== eV ||
      ey[48] !== tc ||
      ey[49] !== tp ||
      ey[50] !== eC ||
      ey[51] !== eq
        ? ((H = async (e) => {
            if (
              !tc ||
              null == tp ||
              (null == ex && null == eb) ||
              null == eL ||
              null == eq ||
              tf.current === tp ||
              (!(void 0 !== e && e) && tm === tp)
            )
              return
            ;(th(tp), (tf.current = tp), tv({ key: tp, status: "pending" }))
            let t = null == ex ? eC.query.snapshot(L.cloudAeonByThreadId$, eb) : eC.query.snapshot(L.jC, ex)
            ;(await eV()
              .then(async (e) => {
                if (e.isError) throw e.error
                let n = e.data
                if (
                  !(0, v.MI)(eC, { accountId: eL, userId: eq }) ||
                  null == n ||
                  (null != ex ? n.id !== ex || "active" !== n.status : null == eb || !(0, L.h2)(n, eb)) ||
                  null == n ||
                  null != n.messaging_room_id
                )
                  return void tv((e) => (e?.key === tp ? null : e))
                let a = await y.Request.safePost("/tbo/{tbo_id}/messaging-room", {
                  parameters: { path: { tbo_id: n.id } },
                  additionalHeaders: { [d.zBc]: eL },
                  expectedIdentity: { accountId: eL, userId: eq },
                })
                if (a.id !== n.id || null == a.messaging_room_id) throw Error("Dot messaging room is unavailable")
                ;(await t.cancel(), t.setData(a), tv((e) => (e?.key === tp ? null : e)))
              })
              .catch(() => {
                tv((e) => (e?.key === tp ? { key: tp, status: "failed" } : e))
              }),
              tf.current === tp && (tf.current = null))
          }),
          (ey[43] = eL),
          (ey[44] = tm),
          (ey[45] = eb),
          (ey[46] = ex),
          (ey[47] = eV),
          (ey[48] = tc),
          (ey[49] = tp),
          (ey[50] = eC),
          (ey[51] = eq),
          (ey[52] = H))
        : (H = ey[52])
      let ty = (0, D.K)(H)
      ;(ey[53] !== eH || ey[54] !== eK || ey[55] !== ty || ey[56] !== tc
        ? ((V = () => {
            !tc || eK || eH || ty()
          }),
          (J = [tc, eK, eH, ty]),
          (ey[53] = eH),
          (ey[54] = eK),
          (ey[55] = ty),
          (ey[56] = tc),
          (ey[57] = V),
          (ey[58] = J))
        : ((V = ey[57]), (J = ey[58])),
        (0, u.useEffect)(V, J))
      let tb = null != tp && tc && (tg?.key === tp ? "pending" === tg.status : !eK && !eH && tm !== tp)
      ey[59] !== eV || ey[60] !== tn || ey[61] !== ty || ey[62] !== tc || ey[63] !== e7
        ? ((Q = () => {
            null != e7 ? tn() : tc ? ty(!0) : eV()
          }),
          (ey[59] = eV),
          (ey[60] = tn),
          (ey[61] = ty),
          (ey[62] = tc),
          (ey[63] = e7),
          (ey[64] = Q))
        : (Q = ey[64])
      let tI = Q,
        tx = e_ && !eT && (null != ex || null != eb) && null != eL && null != eq && !eK && !eY && !eH && null == eW
      ;(ey[65] !== tx || ey[66] !== eO
        ? ((ee = () => {
            tx && eO(B.VS, { replace: !0 })
          }),
          (en = [tx, eO]),
          (ey[65] = tx),
          (ey[66] = eO),
          (ey[67] = ee),
          (ey[68] = en))
        : ((ee = ey[67]), (en = ey[68])),
        (0, u.useEffect)(ee, en))
      let tw = null != eP && eW?.id === eP,
        t_ = ex ?? eb,
        tA = e_ && eU && !eT && e$ && eG && !tw && !tx && null != t_
      if (
        (ey[69] !== eE || ey[70] !== eC || ey[71] !== tA
          ? ((ea = () => {
              if (!tA) return
              let e = !1,
                t = (t) => {
                  let n = t.get(_.s) && (0, j.Hj)(t)
                  eE.observe(n && !e ? t.get(j.Jw) : void 0)
                },
                n = eC.watch(t),
                a = () => {
                  ;((e = !0), eE.observe(void 0))
                },
                r = () => {
                  ;((e = !1), t(eC))
                }
              return (
                window.addEventListener("pagehide", a),
                window.addEventListener("pageshow", r),
                () => {
                  ;(n(),
                    window.removeEventListener("pagehide", a),
                    window.removeEventListener("pageshow", r),
                    eE.observe(void 0))
                }
              )
            }),
            (ey[69] = eE),
            (ey[70] = eC),
            (ey[71] = tA),
            (ey[72] = ea))
          : (ea = ey[72]),
        ey[73] !== eL || ey[74] !== eE || ey[75] !== eC || ey[76] !== tA || ey[77] !== eq || ey[78] !== t_
          ? ((er = [eC, tA, t_, eL, eq, eE]),
            (ey[73] = eL),
            (ey[74] = eE),
            (ey[75] = eC),
            (ey[76] = tA),
            (ey[77] = eq),
            (ey[78] = t_),
            (ey[79] = er))
          : (er = ey[79]),
        (0, u.useLayoutEffect)(ea, er),
        tx)
      ) {
        let e
        return (
          ey[80] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(I.W, { children: (0, a.jsx)(w.y, { className: "size-4" }) })), (ey[80] = e))
            : (e = ey[80]),
          e
        )
      }
      if (tw) {
        let e, t, n, r
        return (
          ey[81] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(c.A, {
                id: "orbit.omni.openInSidebar",
                defaultMessage: "This conversation is open in the sidebar",
              })),
              (ey[81] = e))
            : (e = ey[81]),
          ey[82] !== eC ? ((t = () => eC.set(F.fH, null)), (ey[82] = eC), (ey[83] = t)) : (t = ey[83]),
          ey[84] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, a.jsx)(c.A, {
                id: "orbit.omni.returnToConversation",
                defaultMessage: "Show conversation here",
              })),
              (ey[84] = n))
            : (n = ey[84]),
          ey[85] !== t
            ? ((r = (0, a.jsxs)(I.W, {
                className: "h-full select-none",
                children: [e, (0, a.jsx)(b.$, { color: "secondary", onClick: t, children: n })],
              })),
              (ey[85] = t),
              (ey[86] = r))
            : (r = ey[86]),
          r
        )
      }
      if (eH && eW?.messaging_room_id == null) {
        let e, t, n, r, i
        ;(ey[87] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = {
              stage: "CHATGPT_TBO_ONBOARDING_FAILURE_STAGE_ROOM_LOOKUP",
              category: "CHATGPT_TBO_ONBOARDING_ERROR_CATEGORY_FAILED",
            }),
            (ey[87] = e))
          : (e = ey[87]),
          (el = e),
          ey[88] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, a.jsx)(c.A, {
                id: "restricted.aeonMessaging.dotUnavailable",
                defaultMessage: "Couldn\u2019t load your dot",
              })),
              (ey[88] = t))
            : (t = ey[88]),
          ey[89] !== eV || ey[90] !== tI || ey[91] !== e7
            ? ((n = null != e7 ? () => void eV() : tI), (ey[89] = eV), (ey[90] = tI), (ey[91] = e7), (ey[92] = n))
            : (n = ey[92]),
          ey[93] === Symbol.for("react.memo_cache_sentinel")
            ? ((r = (0, a.jsx)(c.A, { id: "orbit.messaging.profile.retry", defaultMessage: "Try again" })),
              (ey[93] = r))
            : (r = ey[93]),
          ey[94] !== n
            ? ((i = (0, a.jsxs)(I.W, {
                children: [t, (0, a.jsx)(b.$, { color: "secondary", onClick: n, children: r })],
              })),
              (ey[94] = n),
              (ey[95] = i))
            : (i = ey[95]),
          (ei = i))
      } else if ((null == ex && null == eb) || eK || null != eW) {
        if (tb || (null != e7 && te)) {
          let e, t, n
          ;(ey[96] !== e_
            ? ((e = e_ && (0, a.jsx)(A.u, { delay: !1, chromeProvided: !0 })), (ey[96] = e_), (ey[97] = e))
            : (e = ey[97]),
            ey[98] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, a.jsx)("span", {
                  className: "sr-only",
                  role: "status",
                  children: (0, a.jsx)(c.A, {
                    id: "restricted.aeonMessaging.repairingRoom",
                    defaultMessage: "Getting your dot ready",
                  }),
                })),
                (ey[98] = t))
              : (t = ey[98]),
            ey[99] !== e
              ? ((n = (0, a.jsxs)(a.Fragment, { children: [e, t] })), (ey[99] = e), (ey[100] = n))
              : (n = ey[100]),
            (ei = n))
        } else if ((null != ex || null != eb) && !eK && null != eW && null == ta) {
          let e, t, n, r, i
          ;(ey[101] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = {
                stage: "CHATGPT_TBO_ONBOARDING_FAILURE_STAGE_ROOM_LOOKUP",
                category: "CHATGPT_TBO_ONBOARDING_ERROR_CATEGORY_FAILED",
              }),
              (ey[101] = e))
            : (e = ey[101]),
            (el = e),
            ey[102] !== tg || ey[103] !== tp || ey[104] !== tt
              ? ((t =
                  tt || (tg?.key === tp && "failed" === tg.status)
                    ? (0, a.jsx)(c.A, {
                        id: "restricted.aeonMessaging.roomSetupError",
                        defaultMessage: "Couldn\u2019t get your dot ready",
                      })
                    : (0, a.jsx)(c.A, {
                        id: "restricted.aeonMessaging.noRoom.dot",
                        defaultMessage: "No message room is associated with your dot",
                      })),
                (ey[102] = tg),
                (ey[103] = tp),
                (ey[104] = tt),
                (ey[105] = t))
              : (t = ey[105]),
            ey[106] === Symbol.for("react.memo_cache_sentinel")
              ? ((n = (0, a.jsx)(c.A, { id: "orbit.messaging.room.retry", defaultMessage: "Try again" })),
                (ey[106] = n))
              : (n = ey[106]),
            ey[107] !== tI
              ? ((r = (0, a.jsx)(b.$, { color: "secondary", onClick: tI, children: n })), (ey[107] = tI), (ey[108] = r))
              : (r = ey[108]),
            ey[109] !== t || ey[110] !== r
              ? ((i = (0, a.jsxs)(I.W, { children: [t, r] })), (ey[109] = t), (ey[110] = r), (ey[111] = i))
              : (i = ey[111]),
            (ei = i))
        }
      } else ei = null
      ey[112] !== eb ||
      ey[113] !== ex ||
      ey[114] !== eM ||
      ey[115] !== eG ||
      ey[116] !== eE ||
      ey[117] !== ta ||
      ey[118] !== e0 ||
      ey[119] !== tA
        ? ((es = function (e) {
            return "none" !== eM && eG
              ? (0, a.jsx)(
                  et.S,
                  {
                    dotId: ex,
                    conversationId: eb,
                    roomId: ta ?? void 0,
                    presentation: eM,
                    measureOpenToCall: tA ? eE.measure : void 0,
                    sendChatText: e,
                    summaryCard: e0,
                  },
                  ex ?? eb,
                )
              : null
          }),
          (ey[112] = eb),
          (ey[113] = ex),
          (ey[114] = eM),
          (ey[115] = eG),
          (ey[116] = eE),
          (ey[117] = ta),
          (ey[118] = e0),
          (ey[119] = tA),
          (ey[120] = es))
        : (es = ey[120])
      let tj = es,
        tS = e4 || void 0,
        tk = e4 ? "@container" : "flex-col"
      ;(ey[121] !== tk
        ? ((eo = (0, l.A)("relative flex h-full min-h-0", tk)), (ey[121] = tk), (ey[122] = eo))
        : (eo = ey[122]),
        ey[123] !== e4 || ey[124] !== e1 || ey[125] !== e2
          ? ((ed =
              e1 &&
              (0, a.jsx)("div", {
                ref: e2,
                className: e4 ? "contents" : "pointer-events-none absolute inset-0",
                "data-thread-summary-card-host": !0,
              })),
            (ey[123] = e4),
            (ey[124] = e1),
            (ey[125] = e2),
            (ey[126] = ed))
          : (ed = ey[126]),
        ey[127] !== e_ || ey[128] !== eb || ey[129] !== eG
          ? ((eu = e_ && eG && null != eb ? (0, a.jsx)(id, { conversationId: eb }) : null),
            (ey[127] = e_),
            (ey[128] = eb),
            (ey[129] = eG),
            (ey[130] = eu))
          : (eu = ey[130]),
        ey[131] !== e_ || ey[132] !== eb || ey[133] !== eM || ey[134] !== eG
          ? ((ec = e_ && eG && null != eb && "none" === eM ? (0, a.jsx)(ii.GA, { conversationId: eb }) : null),
            (ey[131] = e_),
            (ey[132] = eb),
            (ey[133] = eM),
            (ey[134] = eG),
            (ey[135] = ec))
          : (ec = ey[135]),
        ey[136] !== e_ || ey[137] !== eb || ey[138] !== eG || ey[139] !== ta
          ? ((ep =
              e_ && !eG && null != eb
                ? (0, a.jsx)("div", {
                    className: (0, l.A)(O.Aj, "translate-x-[calc(var(--orbit-messages-content-x,0)*1px)]"),
                    children: (0, a.jsx)(Z, { conversationId: eb, roomId: ta ?? void 0 }),
                  })
                : null),
            (ey[136] = e_),
            (ey[137] = eb),
            (ey[138] = eG),
            (ey[139] = ta),
            (ey[140] = ep))
          : (ep = ey[140]))
      let tM =
        e$ &&
        eG &&
        (e4
          ? "mt-[var(--thread-panel-header-inset,0px)]"
          : "[--messaging-header-inset:calc(var(--spacing)*28)] @max-xl/app-shell-main-content:mt-(--app-shell-scroll-header-height)")
      ey[141] !== tM
        ? ((em = (0, l.A)("relative min-h-0 min-w-0 flex-1", tM)), (ey[141] = tM), (ey[142] = em))
        : (em = ey[142])
      let tC = ew ?? eF ?? void 0,
        tT = null == tu ? void 0 : eR.key
      ey[143] !== eR.key || ey[144] !== td || ey[145] !== ta || ey[146] !== to
        ? ((eh = to || null == td || td.roomId !== ta ? void 0 : { messageId: td.messageId, navigationKey: eR.key }),
          (ey[143] = eR.key),
          (ey[144] = td),
          (ey[145] = ta),
          (ey[146] = to),
          (ey[147] = eh))
        : (eh = ey[147])
      let tP = eG || null != eW,
        tU = ta ?? null,
        tE = eW?.id
      return (
        ey[148] !== e_ ||
        ey[149] !== ej ||
        ey[150] !== eb ||
        ey[151] !== eI ||
        ey[152] !== eM ||
        ey[153] !== tu ||
        ey[154] !== ek ||
        ey[155] !== el ||
        ey[156] !== tj ||
        ey[157] !== ei ||
        ey[158] !== eS ||
        ey[159] !== tC ||
        ey[160] !== tT ||
        ey[161] !== eh ||
        ey[162] !== tP ||
        ey[163] !== tU ||
        ey[164] !== tE
          ? ((ef = (0, a.jsx)(
              rX,
              {
                discussionTopic: eI,
                hostId: tC,
                initialMessageId: tu,
                revealTarget: eh,
                isOrbit: tP,
                renderHeader: tj,
                headerPresentation: eM,
                roomId: tU,
                conversationId: eb,
                statusContent: ei,
                onboardingError: el,
                orbitId: tE,
                active: e_,
                composerPresentation: ej,
                surface: eS,
                onEscape: ek,
              },
              tT,
            )),
            (ey[148] = e_),
            (ey[149] = ej),
            (ey[150] = eb),
            (ey[151] = eI),
            (ey[152] = eM),
            (ey[153] = tu),
            (ey[154] = ek),
            (ey[155] = el),
            (ey[156] = tj),
            (ey[157] = ei),
            (ey[158] = eS),
            (ey[159] = tC),
            (ey[160] = tT),
            (ey[161] = eh),
            (ey[162] = tP),
            (ey[163] = tU),
            (ey[164] = tE),
            (ey[165] = ef))
          : (ef = ey[165]),
        ey[166] !== em || ey[167] !== ef
          ? ((eg = (0, a.jsx)("div", { className: em, children: ef })), (ey[166] = em), (ey[167] = ef), (ey[168] = eg))
          : (eg = ey[168]),
        ey[169] !== e6 ||
        ey[170] !== tS ||
        ey[171] !== eo ||
        ey[172] !== ed ||
        ey[173] !== eu ||
        ey[174] !== ec ||
        ey[175] !== ep ||
        ey[176] !== eg
          ? ((ev = (0, a.jsxs)(s.P.div, {
              "data-thread-summary-card-host": tS,
              className: eo,
              style: e6,
              children: [ed, eu, ec, ep, eg],
            })),
            (ey[169] = e6),
            (ey[170] = tS),
            (ey[171] = eo),
            (ey[172] = ed),
            (ey[173] = eu),
            (ey[174] = ec),
            (ey[175] = ep),
            (ey[176] = eg),
            (ey[177] = ev))
          : (ev = ey[177]),
        ev
      )
    }
    function id(e) {
      let t,
        n = (0, r.c)(2),
        { conversationId: a } = e,
        i = "disabled" !== (0, o.Ul)(Q.x)
      return (n[0] !== i ? ((t = { enabled: i }), (n[0] = i), (n[1] = t)) : (t = n[1]), (0, o._U)(ia.OG, a, t), null)
    }
  },
  avj8(e, t, n) {
    var a = n("fo2r"),
      r = n("SPnB"),
      i = n("OWtl"),
      l = n("pTJN"),
      s = n("OMIV"),
      o = n("v2mk"),
      d = n("kzhd"),
      u = n("mRSS"),
      c = n("nZBp"),
      p = n("ELJq")
    let m = (0, a.un)(i.u, ({ get: e }) => e(s.JW, "2891919907") && e(u.Th)),
      h = (0, a.vP)(i.u, null),
      f = (0, a.un)(i.u, ({ get: e }) => {
        if (!e(m) || e(c.Sb) || e(c.f)) return null
        let t = e(r.chatGptAuthenticatedAccountId$),
          n = e(r.chatGptAuthenticatedUserId$)
        if (null == t || null == n) return null
        let { step: a } = e(l.h8, JSON.stringify([t, n]))
        if ((0, o.E)(a, "creating", "unknown", "accepted", "complete")) return null
        let { data: i, error: s } = e(c.kj)
        if (i?.active_root_thread_id == null || (0, d.BB)(s)) return null
        let u = e(p.TQ, i.id)
        return "ready" === u.status ? u : null
      }),
      g = (0, a.un)(i.u, ({ get: e }) => {
        let t = e(h)
        if (
          null == t ||
          t.accountId !== e(r.chatGptAuthenticatedAccountId$) ||
          t.userId !== e(r.chatGptAuthenticatedUserId$)
        )
          return null
        let n = e(f)
        return n?.profile.id === t.dotId ? t.dotId : null
      })
    n.d(t, {}, { Su: m, U7: f, fH: h, i3: g })
  },
  CLxC(e, t, n) {
    var a = n("fo2r"),
      r = n("PFjh")
    n("fVOX")
    var i = n("E8Sp"),
      l = n("SPnB"),
      s = n("B3N0"),
      o = n("OWtl"),
      d = n("tSEg"),
      u = n("WFY2")
    let c = (0, a.T1)(o.u, (e) => new Set())
    function p(e, t) {
      return [...e.get(c, void 0)].find((n) => n.matches(e, t))
    }
    class m {
      scope
      identity
      boundary
      views
      deadlineAt = Date.now() + 6e5
      startupAttemptId = crypto.randomUUID()
      accountId
      userId
      recordedOutcomes = new Set()
      timeout
      stopWatching
      finished = !1
      constructor(e, t, n, a = { count: 0, observed: !1 }) {
        ;((this.scope = e),
          (this.identity = t),
          (this.boundary = n),
          (this.views = a),
          (this.accountId = e.get(l.chatGptAuthenticatedAccountId$)),
          (this.userId = e.get(l.chatGptAuthenticatedUserId$)),
          (this.timeout = setTimeout(() => this.finish("timeout", "deadline"), 6e5)),
          window.addEventListener("pagehide", this.pageHidden),
          this.emit("client.entry", "started"),
          (this.stopWatching = e.watch(({ get: e }) => {
            ;(e(l.chatGptAuthenticatedAccountId$) !== this.accountId ||
              e(l.chatGptAuthenticatedUserId$) !== this.userId) &&
              this.finish("cancelled", "account_changed")
            let t = e(i.gM).pathname,
              n = "idle" !== e(i.hu)
            !this.views.observed ||
              0 !== this.views.count ||
              n ||
              this.isStartupRoute(t) ||
              this.finish("cancelled", "view_closed")
          })))
      }
      matches(e, t) {
        return (
          this.accountId === e.get(l.chatGptAuthenticatedAccountId$) &&
          this.userId === e.get(l.chatGptAuthenticatedUserId$) &&
          ((null != t.clientThreadId && t.clientThreadId === this.identity.clientThreadId) ||
            (null != t.threadId && t.threadId === this.identity.threadId))
        )
      }
      identify(e) {
        for (let t of ["clientThreadId", "threadId", "profileId", "roomId"]) null != e[t] && (this.identity[t] = e[t])
      }
      stage(e) {
        this.finished || this.emit(e, "started")
        let t = !1
        return (n, a = "none") => {
          t || this.finished || ((t = !0), this.emit(e, n, a))
        }
      }
      record(e, t = "success", n = "none") {
        let a = `${e}:${t}:${n}`
        this.finished || this.recordedOutcomes.has(a) || (this.recordedOutcomes.add(a), this.emit(e, t, n))
      }
      observeView() {
        return (
          (this.views.observed = !0),
          this.views.count++,
          () => {
            ;(this.views.count--,
              queueMicrotask(() => {
                let e = p(this.scope, this.identity)
                e?.views.count !== 0 ||
                  "idle" !== this.scope.get(i.hu) ||
                  e.isStartupRoute(this.scope.get(i.gM).pathname) ||
                  e.finish("cancelled", "view_closed")
              }))
          }
        )
      }
      finish(e, t = "none") {
        if (this.finished) return
        this.finished = !0
        let n = "success" === e && Date.now() >= this.deadlineAt
        ;(clearTimeout(this.timeout),
          this.stopWatching?.(),
          window.removeEventListener("pagehide", this.pageHidden),
          this.emit("client.ready", n ? "timeout" : e, n ? "deadline" : t))
      }
      pageHidden = () => this.finish("cancelled", "page_hidden")
      isStartupRoute(e) {
        if (null == e) return !1
        let t = this.scope.get(s.PY, (0, d.VJ)({ pathname: e, routeTemplate: e }))
        if (null != this.identity.profileId && t.orbitId === this.identity.profileId) return !0
        let n = (0, d.n1)(t)
        return null != n && (n === this.identity.clientThreadId || n === this.identity.threadId)
      }
      emit(e, t, n = "none") {
        let a = {
            stage: e,
            outcome: t,
            reason: n,
            flow: "room_mount" === this.boundary ? "reopen" : "create",
            boundary: this.boundary,
          },
          i = {
            event: "orbit.startup.stage",
            ...a,
            startupAttemptId: this.startupAttemptId,
            threadId: this.identity.threadId,
            roomId: this.identity.roomId,
          }
        ;(h(() => {
          ;(0, r.dj)(this.scope).count("codex_orbit", "startup_stage", a)
        }),
          h(() =>
            u.v.info("Orbit startup stage", {
              safe: i,
              sensitive: { clientThreadId: this.identity.clientThreadId, profileId: this.identity.profileId },
            }),
          ))
      }
    }
    function h(e) {
      try {
        e()
      } catch {}
    }
    n.d(
      t,
      {},
      {
        S: function (e, t, n) {
          let a = e.get(c, void 0),
            r = p(e, t)
          if (null != r && (!r.finished || "draft_mount" === n)) return (r.identify(t), r)
          for (null != r && a.delete(r); a.size >= 32;) {
            let e = a.values().next().value
            if (null == e) break
            ;(e.finish("cancelled", "capacity"), a.delete(e))
          }
          let i = new m(e, t, n, "room_mount" === n ? void 0 : r?.views)
          return (a.add(i), i)
        },
        z: p,
      },
    )
  },
  Yz7e(e, t, n) {
    var a = n("SZCv"),
      r = n.n(a),
      i = n("c7eY"),
      l = n.n(i),
      s = n("pkoC"),
      o = n.n(s),
      d = n("fo2r"),
      u = n("meUz"),
      c = n("Biv6"),
      p = n("dbK8"),
      m = n("OWtl"),
      h = n("EgLy"),
      f = n("WPuL")
    let g = (0, d.i1)(
        m.u,
        (e, { get: t }) => {
          let n = t(c.M5, e),
            a = t(c.pC, { hostId: e.hostId, conversationId: e.threadId }),
            r = (0, p.C)(e.hostId) || n?.lastTurnId == null,
            { data: i, isLoading: l, isError: s } = t(h.Jr, e, { enabled: r }),
            o = r ? i : void 0,
            d = (0, h.LK)(
              n?.threadRuntimeStatus ?? a?.threadRuntimeStatus,
              n?.lastTurnId == null ? null : n.lastTurnStatus,
            ),
            u =
              (o?.status === "thinking" ? null : o?.status) ??
              ("thinking" === d ? null : d) ??
              (l || (o?.status === "thinking" && !s) ? "loading" : "unavailable")
          return {
            title: t(c.HX, e) ?? o?.title ?? a?.title,
            threadSource: o?.threadSource ?? a?.threadSource,
            status: u,
            recencyAt:
              ("completed" === u ? o?.completedAtMs : null) ??
              Math.max((o?.liveTurnStartedAt ?? 0) * 1e3, n?.recencyAtMs ?? a?.recencyAt ?? a?.updatedAt ?? 0),
          }
        },
        { isEqual: r(), owner: (e) => e.threadId },
      ),
      v = (0, d.i1)(
        m.u,
        (e, { get: t }) => {
          if (null == e || !(0, p.C)(e.hostId)) return null
          let n = t(f.U1)
          if (null == n) return null
          let a = new Map()
          for (let t of n) {
            if (t.parent_thread_id !== e.threadId) continue
            let n = (0, u.JXB)(t.thread_id)
            a.set(`${e.hostId}:${n}`, { hostId: e.hostId, threadId: n })
          }
          let r = l()(
              Array.from(a.values()),
              [(e) => "interrupted" === t(g, e).status, (e) => t(g, e).recencyAt],
              ["asc", "desc"],
            ),
            [i, s] = o()(r, (e) => {
              let { status: n } = t(g, e)
              return "inProgress" === n || "needsInput" === n
            }),
            d = s.filter((e) => {
              let { status: n } = t(g, e)
              return "failed" !== n && "interrupted" !== n
            })
          return {
            all: [...i, ...s],
            named: [...i, ...s].filter((e) => !!t(g, e).title?.trim()),
            visible: [...i, ...d.slice(0, 3)],
          }
        },
        { isEqual: r(), owner: (e) => e?.threadId },
      )
    n.d(t, {}, { F: v, e: g })
  },
  jIx1(e, t, n) {
    var a = n("fo2r"),
      r = n("meUz"),
      i = n("SPnB"),
      l = n("gBBO"),
      s = n("Kwur"),
      o = n("SGsN"),
      d = n("svjy"),
      u = n("G07Z"),
      c = n("OWtl")
    let p = (0, a.un)(c.u, ({ get: e }) => {
      let t = e(i.PO)
      return t.authLoading ||
        t.accountLoading ||
        "chatgpt" !== t.authMethod ||
        null == t.accountId ||
        t.accountId !== t.authenticatedAccountId ||
        null == t.userId ||
        null == t.authenticatedUserId ||
        !t.email ||
        (0, r.DX9)(t.email)
        ? null
        : { accountId: t.accountId, userId: t.userId, requestUserId: t.authenticatedUserId }
    })
    function m(e, t) {
      return null != e && null != t && (0, l.s)(e, t) && e.requestUserId === t.requestUserId
    }
    n.d(
      t,
      {},
      {
        te: m,
        vy: async function (e, t, n, a, i) {
          try {
            if (
              !(await (0, u.n)(e, r.iwv, null)) ||
              null == t.requestUserId ||
              !m(e.get(p), t) ||
              (await s.Request.safePost("/conversation/voice/feedback", {
                expectedIdentity: { accountId: t.accountId, userId: t.requestUserId },
                requestBody: {
                  feedback_source: "dot_post_call",
                  voice_session_id: n,
                  feedback: a,
                  ...(i && { reasons: i.reasons, other_option_text: i.text.trim() || null }),
                },
              }),
              !m(e.get(p), t))
            )
              return !1
            return (
              e
                .get(o.Id)
                .success(
                  e
                    .get(d.g)
                    .formatMessage({
                      id: "orbit.voiceCall.publicFeedback.thanks",
                      defaultMessage: "Thank you for your feedback",
                      description: "Toast shown after feedback about a single Dot call is submitted",
                    }),
                ),
              !0
            )
          } catch {
            return (
              m(e.get(p), t) &&
                e
                  .get(o.Id)
                  .warning(
                    e
                      .get(d.g)
                      .formatMessage({
                        id: "orbit.voiceCall.publicFeedback.submitError",
                        defaultMessage: "Failed to submit feedback. Please try again.",
                        description: "Toast when feedback about a public Dot call fails to submit.",
                      }),
                  ),
              !1
            )
          }
        },
        zI: p,
      },
    )
  },
  E5y2(e, t, n) {
    n.d(
      t,
      {},
      {
        N: class extends Error {
          dimension
          actual
          maximum
          constructor(e, t, n, a) {
            ;(super(e), (this.dimension = t), (this.actual = n), (this.maximum = a))
          }
        },
      },
    )
  },
  U7BX(e, t, n) {
    var a = n("psdj"),
      r = n("E8Sp"),
      i = n("SPnB"),
      l = n("tSEg"),
      s = n("RN91"),
      o = n("hiu4")
    function d(e, t) {
      return (0, a.w1)({ companionPage: u(e, t) })
    }
    function u(e, t) {
      let {
        pageId: n,
        pageTitle: a,
        composerEditMode: r,
        documentType: i,
        artifactExecution: l,
        interactionMode: s,
        namespace: d,
      } = e
      return {
        pageId: n,
        pageTitle: a,
        composerEditMode: r,
        documentType: i,
        artifactExecution: l,
        ...(null == s ? {} : { interactionMode: s }),
        namespace: d,
        comment: e.comment,
        documentView: t,
        sources: (0, o.yJ)(e).map(({ page_id: e, title: t }) => ({ pageId: e, title: t })),
      }
    }
    n.d(
      t,
      { JE: () => d, Zo: () => s.Zo },
      {
        bm: function (e, t) {
          let n = e.value,
            a = e.getOwnValue(l.GD),
            o = e.get(i.chatGptAuthenticatedAccountId$)
          if (
            null == o ||
            "background" === t.navigation ||
            t.literalPrompt ||
            e.get(l.Rj) ||
            e.get(r.gM).pathname !== a.pathname
          )
            return
          if ("local" === n.kind) {
            if ("main" !== n.placement || (0, l.wg)(a) !== (n.conversationId ?? n.clientThreadId)) return
          } else if (
            "new" !== n.kind ||
            (("home" !== n.entrypoint || "home" !== a.routeKind) &&
              ("panel" !== n.entrypoint || "new-thread-panel" !== a.routeKind))
          )
            return
          let d = (0, s.Zo)(e, o)
          return null == d ? {} : { openPage: { pageId: d } }
        },
        qN: u,
      },
    )
  },
  RN91(e, t, n) {
    var a = n("fo2r"),
      r = n("ZU27"),
      i = n("gbrq"),
      l = n("SPnB"),
      s = n("tSEg"),
      o = n("muCt"),
      d = n("rpnz"),
      u = n("zeCl"),
      c = n("hlkZ")
    let p = (0, a.un)(s.GD, ({ get: e }) => {
        let t = e(l.chatGptAuthenticatedAccountId$)
        return null == t ? null : h(e, t)
      }),
      m = (0, a.un)(s.GD, ({ get: e }) => {
        let t = e(p),
          n = null == t ? void 0 : e(c.m4, t)?.document_type
        return (0, o.N)(n) ? n : null
      })
    function h(e, t) {
      if (!e(i.yN)) return null
      let n = e(r.It.activeTab$)
      if (null == n || n.isSuspended || n.tabType.kind !== u.E) return null
      let a = u.T.safeParse(n.props)
      if (!a.success || a.data.accountId !== t) return null
      let l = e(c.TF, a.data.pageId)
      return (0, d.sD)(l) ? null : l
    }
    n.d(
      t,
      {},
      {
        MP: m,
        Xx: p,
        Zo: function (e, t) {
          return h(e.get, t)
        },
      },
    )
  },
  KxDL(e, t, n) {
    var a = n("alUj"),
      r = n("fo2r"),
      i = n("bVeK"),
      l = n("tSEg"),
      s = n("uTet"),
      o = n("e1xH"),
      d = n("hlkZ"),
      u = n("uqg3"),
      c = n("igBs")
    let p = [
        { id: "new-sheet", documentType: "granola_workbook" },
        { id: "new-slides", documentType: "granola_presentation" },
      ],
      m = (0, r.i1)(l.GD, (e, { get: t }) =>
        t(o.pagesEnabled$) && null != t(d.DO) ? ("panel-launcher" === e ? [] : t(o._s) ? t(o.q) : null) : null,
      )
    n.d(
      t,
      {},
      {
        $: function (e, t, { attachConversationId: n, documentTypes: r, surface: l }) {
          let o = []
          return null == r
            ? o
            : [
                ...o,
                {
                  id: "new-page",
                  icon: (0, a.jsx)(i.oQS, {}),
                  tabType: u.spacePageTabType,
                  requiresCodexAccess: "panel-launcher" === l,
                  title: t.formatMessage("new-tab" === l ? s._J.page : s.iE.page),
                  onSelect: (t) => {
                    ;(0, c.kJ)(e, { replaceTabId: t })
                  },
                },
                ...p
                  .filter(({ documentType: e }) => r.includes(e))
                  .map(({ id: n, documentType: r }) => {
                    let i = s.f0[r][16]
                    return {
                      id: n,
                      tabType: u.spacePageTabType,
                      icon: (0, a.jsx)(i, {}),
                      title: t.formatMessage(s._J[r]),
                      onSelect: (t) => {
                        ;(0, c.hb)(e, r, t)
                      },
                    }
                  }),
              ]
        },
        Y: m,
      },
    )
  },
  Lowz(e, t, n) {
    var a = n("SPnB"),
      r = n("nlNF"),
      i = n("GyF4"),
      l = n("atZq"),
      s = n("DUyD"),
      o = n("GZWF")
    function d(e, t, n, a) {
      let r = "string" == typeof t ? { kind: "library", id: t } : { kind: "library", id: t.node.id, file: t }
      ;(0, i.ud)(e, (e, t) => ((0, s.g4)(t) === r.id ? r : null), n, a)
    }
    n.d(
      t,
      {},
      {
        D: function (e, t, n) {
          if (!e.get(l.kJ) || null == e.get(a.chatGptAuthenticatedAccountId$)) return !1
          let i = (0, o.v_)(e, { kind: "library", libraryFileId: "string" == typeof t ? t : t.node.id })
          if (null == i) return !1
          let s = e.get(r.x2)
          return (
            d(e, t, i, {
              state: {
                ...(null == n ? s?.state : { sidebarPrimaryContent: !0 }),
                libraryPreview: void 0,
                sidebarArea: n ?? "space",
                spaceFileOpen: { returnLocation: s ?? void 0 },
              },
            }),
            !0
          )
        },
        v: d,
      },
    )
  },
  K0RC(e, t, n) {
    var a = n("pBUY"),
      r = n.n(a),
      i = n("N2rm")
    n("G5p6")
    let l = (0, n("Nwp9").m3)("recent-plugin-install-times", {})
    n.d(
      t,
      {},
      {
        RQ: function (e, t) {
          return JSON.stringify([e, t === i.iw ? "local" : t])
        },
        Y4: function (e, t, n, a) {
          let i = Date.now()
          e.set(l, (e) => ({
            ...e,
            [t]: { ...r()(e[t], (e) => e + 12096e5 > i), [n]: i, ...(null != a ? { [a]: i } : {}) },
          }))
        },
        es: 12096e5,
        ml: l,
      },
    )
  },
  oKDe(e, t, n) {
    var a = n("niyd"),
      r = n("fo2r"),
      i = n("AApV"),
      l = n("tSEg"),
      s = n("bIvi"),
      o = n("dTIf")
    let d = (0, r.vP)(l.GD, null),
      u = (0, r.vP)(l.GD, void 0, { onMount: (e) => (e(null), () => e(void 0)) })
    n.d(
      t,
      {},
      {
        Et: u,
        Wt: function (e) {
          let t,
            n,
            o = (0, a.c)(4),
            { onRename: u } = e,
            c = (0, r.gh)(l.GD),
            p = (0, s.K)(u)
          return (
            o[0] !== p || o[1] !== c
              ? ((t = () => (
                  c.set(d, () => p),
                  () => {
                    c.set(d, (e) => (e === p ? null : e))
                  }
                )),
                (n = [p, c]),
                (o[0] = p),
                (o[1] = c),
                (o[2] = t),
                (o[3] = n))
              : ((t = o[2]), (n = o[3])),
            (0, i.useLayoutEffect)(t, n),
            null
          )
        },
        a7: d,
        dj: function (e, t) {
          let n = (0, o.d)({ ...t, close: () => e.set(u, (e) => (e === n ? null : e)) }),
            a = !1
          return (e.set(u, (e) => (void 0 === e ? e : ((a = !0), n))), a)
        },
      },
    )
  },
  dTIf(e, t, n) {
    var a = n("HVBu"),
      r = n.n(a)
    n.d(
      t,
      {},
      {
        d: function ({ title: e, suggestTitle: t, onSave: n, close: a, restoreFocus: i }) {
          let l = !1,
            s = (e) => {
              ;((l = !0), e && n(e))
            },
            o = (e) => {
              ;((l = !0), a(), e && queueMicrotask(i))
            }
          return {
            titleValue: e,
            suggestTitle: t && r()(t),
            onRename: s,
            onFinish: o,
            inputRef(t) {
              if (null != t)
                return () => {
                  let n = t.value.trim()
                  !l && n !== e.trim() && (o(!1), t.dataset.acceptedSuggestion || s(n))
                }
            },
          }
        },
      },
    )
  },
  NVRI(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      i = n("JyQW"),
      l = n("gLTP"),
      s = n("nucZ"),
      o = n("RmvK"),
      d = n("fo2r"),
      u = n("VsZQ"),
      c = n("OHD8k"),
      p = n("gbrq"),
      m = n("T1PX"),
      h = n("V8uZ"),
      f = n("Zt82"),
      g = n("ZEXA")
    function v(e) {
      let t,
        n,
        i,
        l,
        d = (0, r.c)(12),
        { children: u, shouldReduceMotion: c, transition: p } = e,
        m = (0, o.tF)(),
        h = !m,
        f = !m
      ;(d[0] !== c ? ((t = !c && { opacity: 0, x: -4 }), (d[0] = c), (d[1] = t)) : (t = d[1]),
        d[2] === Symbol.for("react.memo_cache_sentinel") ? ((n = { opacity: 1, x: 0 }), (d[2] = n)) : (n = d[2]))
      let g = c ? 0 : -4
      return (
        d[3] !== g ? ((i = { opacity: 0, x: g }), (d[3] = g), (d[4] = i)) : (i = d[4]),
        d[5] !== u || d[6] !== h || d[7] !== f || d[8] !== t || d[9] !== i || d[10] !== p
          ? ((l = (0, a.jsx)(s.P.div, {
              "aria-hidden": h,
              inert: f,
              layout: "position",
              className: "flex min-w-0 items-center gap-1",
              initial: t,
              animate: n,
              exit: i,
              transition: p,
              children: u,
            })),
            (d[5] = u),
            (d[6] = h),
            (d[7] = f),
            (d[8] = t),
            (d[9] = i),
            (d[10] = p),
            (d[11] = l))
          : (l = d[11]),
        l
      )
    }
    function y(e) {
      let t,
        n,
        l,
        s,
        o = (0, r.c)(17),
        { project: c } = e,
        m = (0, u.A)()
      ;((0, d.Ul)(p.s1),
        o[0] !== m || o[1] !== c.accessibleLabel || o[2] !== c.name
          ? ((t = c.accessibleLabel ?? (0, f.V)(m, c.name)),
            (o[0] = m),
            (o[1] = c.accessibleLabel),
            (o[2] = c.name),
            (o[3] = t))
          : (t = o[3]))
      let h = t
      if (null == c.icon) {
        let e
        return (
          o[4] !== h
            ? ((e = (0, a.jsx)("span", { className: "sr-only", children: h })), (o[4] = h), (o[5] = e))
            : (e = o[5]),
          e
        )
      }
      let g = c.iconInteractive ? void 0 : null == h,
        v = c.iconInteractive ? void 0 : h,
        y = c.iconInteractive ? void 0 : "img"
      return (
        o[6] !== c.icon || o[7] !== g || o[8] !== v || o[9] !== y
          ? ((n = (0, a.jsx)("span", {
              "aria-hidden": g,
              "aria-label": v,
              className:
                "pointer-events-auto flex aspect-square h-token-button-composer shrink-0 items-center justify-center no-drag",
              role: y,
              children: c.icon,
            })),
            (o[6] = c.icon),
            (o[7] = g),
            (o[8] = v),
            (o[9] = y),
            (o[10] = n))
          : (n = o[10]),
        o[11] !== c.name || o[12] !== n
          ? ((l = (0, a.jsx)(i.m, { content: c.name, children: n })), (o[11] = c.name), (o[12] = n), (o[13] = l))
          : (l = o[13]),
        null !== o[14] || o[15] !== l
          ? ((s = (0, a.jsxs)(a.Fragment, { children: [null, l] })), (o[14] = null), (o[15] = l), (o[16] = s))
          : (s = o[16]),
        s
      )
    }
    n.d(
      t,
      {},
      {
        H: y,
        J: function (e) {
          let t,
            n,
            i,
            o,
            d,
            u,
            p,
            f,
            b,
            I,
            x = (0, r.c)(37),
            {
              animateIdentity: w,
              className: _,
              inset: A,
              start: j,
              startActions: S,
              env: k,
              leading: M,
              project: C,
              titleIncludesProject: T,
              secondary: P,
              trailing: U,
              hostConfig: E,
            } = e,
            O = void 0 !== w && w,
            R = void 0 === A ? "tab-strip" : A,
            N = void 0 !== T && T,
            D = (0, m.I)()
          x[0] !== C || x[1] !== N
            ? ((t = null == C || (N && !C.iconInteractive) ? null : (0, a.jsx)(y, { project: C })),
              (x[0] = C),
              (x[1] = N),
              (x[2] = t))
            : (t = x[2])
          let L = t,
            q = 0.3 * !D
          x[3] !== q ? ((n = { duration: q, ease: h.Wu }), (x[3] = q), (x[4] = n)) : (n = x[4])
          let G = n
          x[5] !== O || x[6] !== G || x[7] !== M || x[8] !== C || x[9] !== L || x[10] !== D || x[11] !== j
            ? ((i =
                O || null != C || j
                  ? (0, a.jsxs)("div", {
                      className: "flex min-w-0 items-center gap-1",
                      children: [
                        M,
                        O
                          ? (0, a.jsx)(l.N, {
                              initial: !1,
                              mode: "popLayout",
                              children:
                                null != L || j
                                  ? (0, a.jsxs)(
                                      v,
                                      {
                                        shouldReduceMotion: D,
                                        transition: G,
                                        children: [
                                          L,
                                          j
                                            ? (0, a.jsx)("div", {
                                                className:
                                                  "max-w-[320px] min-w-0 truncate focus-within:overflow-visible",
                                                children: j,
                                              })
                                            : null,
                                        ],
                                      },
                                      "thread-identity",
                                    )
                                  : null,
                            })
                          : null,
                        O ? null : L,
                        j && !O
                          ? (0, a.jsx)("div", {
                              className: "max-w-[320px] min-w-0 truncate focus-within:overflow-visible",
                              children: j,
                            })
                          : null,
                      ],
                    })
                  : null),
              (x[5] = O),
              (x[6] = G),
              (x[7] = M),
              (x[8] = C),
              (x[9] = L),
              (x[10] = D),
              (x[11] = j),
              (x[12] = i))
            : (i = x[12])
          let F = !!O && "position"
          return (
            x[13] !== k || x[14] !== E
              ? ((o = "remote" === k && null != E && (0, a.jsx)(g.pZ, { hostId: E.id })),
                (x[13] = k),
                (x[14] = E),
                (x[15] = o))
              : (o = x[15]),
            x[16] !== k
              ? ((d = ("worktree" === k || "local" === k) && (0, a.jsx)(g.MI, { isWorktree: "worktree" === k })),
                (x[16] = k),
                (x[17] = d))
              : (d = x[17]),
            x[18] !== P
              ? ((u = P
                  ? (0, a.jsx)("div", {
                      className: "flex min-w-0 truncate leading-[18px] font-normal text-codex-description",
                      children: P,
                    })
                  : null),
                (x[18] = P),
                (x[19] = u))
              : (u = x[19]),
            x[20] !== G || x[21] !== S || x[22] !== d || x[23] !== u || x[24] !== F || x[25] !== o
              ? ((p = (0, a.jsxs)(s.P.div, {
                  layout: F,
                  className: "flex min-w-0 items-center gap-1",
                  transition: G,
                  children: [o, d, u, S],
                })),
                (x[20] = G),
                (x[21] = S),
                (x[22] = d),
                (x[23] = u),
                (x[24] = F),
                (x[25] = o),
                (x[26] = p))
              : (p = x[26]),
            x[27] !== p || x[28] !== i
              ? ((f = (0, a.jsxs)("div", {
                  className:
                    "text-md flex min-w-0 flex-1 items-center gap-0 truncate text-base focus-within:overflow-visible electron:font-medium",
                  children: [i, p],
                })),
                (x[27] = p),
                (x[28] = i),
                (x[29] = f))
              : (f = x[29]),
            x[30] !== U
              ? ((b = (0, a.jsx)(c.G.HeaderToolbar.Actions, { children: U })), (x[30] = U), (x[31] = b))
              : (b = x[31]),
            x[32] !== _ || x[33] !== R || x[34] !== f || x[35] !== b
              ? ((I = (0, a.jsxs)(c.G.HeaderToolbar, { className: _, inset: R, children: [f, b] })),
                (x[32] = _),
                (x[33] = R),
                (x[34] = f),
                (x[35] = b),
                (x[36] = I))
              : (I = x[36]),
            I
          )
        },
      },
    )
  },
  qlx5(e, t, n) {
    var a = n("b3Qd"),
      r = n("JQLC"),
      i = n("bnxy")
    function l(e) {
      switch (e.type) {
        case "message-file":
          return e.name
        case "external-resource":
          return e.resource.url
        case "file":
        case "generated-image":
          return e.path
        case "google-drive":
          return e.url
        case "appgen-app":
          return (0, a.Go)(e.url) ?? e.url ?? e.title ?? e.projectId
        case "website":
          return e.target
      }
    }
    n.d(
      t,
      {},
      {
        EB: function (e) {
          return (0, r.QG)(e) ? `file:${e.path}` : "website" === e.type ? `website:${e.target}` : (0, r.sL)(e)
        },
        le: function (e) {
          switch (e.type) {
            case "message-file":
              return e.name
            case "external-resource":
              return e.resource.title
            case "file":
            case "generated-image":
              return (0, i.Q0)(e.path)
            case "google-drive":
              return e.title
            case "appgen-app":
              return e.title ?? l(e)
            case "website":
              var t = e.target
              try {
                let e = new URL(t)
                return `${e.host}${"/" === e.pathname ? "" : e.pathname}${e.search}`
              } catch {
                return (0, i.Q0)(t) || t
              }
          }
        },
        p: l,
      },
    )
  },
  RFzS(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      i = n("FzwW"),
      l = n("axUt"),
      s = n("Fl4Y"),
      o = n("dkxK"),
      d = n("DvSb")
    n.d(
      t,
      {},
      {
        o: function (e) {
          let t = (0, r.c)(18),
            { artifact: n, getImagePreviewSrc: u, iconClassName: c, imageClassName: p } = e
          switch (n.type) {
            case "external-resource": {
              let e
              return (
                t[0] !== n.resource || t[1] !== c
                  ? ((e = (0, a.jsx)(d.b, { className: c, resource: n.resource })),
                    (t[0] = n.resource),
                    (t[1] = c),
                    (t[2] = e))
                  : (e = t[2]),
                e
              )
            }
            case "message-file": {
              let e
              return (
                t[3] !== n.name || t[4] !== c
                  ? ((e = (0, a.jsx)(i.y, { iconClassName: c, path: n.name })), (t[3] = n.name), (t[4] = c), (t[5] = e))
                  : (e = t[5]),
                e
              )
            }
            case "file":
            case "generated-image": {
              let e
              return (
                t[6] !== n.path || t[7] !== u || t[8] !== c || t[9] !== p
                  ? ((e = (0, a.jsx)(i.y, {
                      getImagePreviewSrc: u,
                      iconClassName: c,
                      imageClassName: p,
                      path: n.path,
                    })),
                    (t[6] = n.path),
                    (t[7] = u),
                    (t[8] = c),
                    (t[9] = p),
                    (t[10] = e))
                  : (e = t[10]),
                e
              )
            }
            case "google-drive": {
              let e
              return (
                t[11] !== n.resourceKind || t[12] !== c
                  ? ((e = (0, a.jsx)(o.v, { className: c, resourceKind: n.resourceKind })),
                    (t[11] = n.resourceKind),
                    (t[12] = c),
                    (t[13] = e))
                  : (e = t[13]),
                e
              )
            }
            case "appgen-app": {
              let e
              return (
                t[14] !== c ? ((e = (0, a.jsx)(s.A, { className: c })), (t[14] = c), (t[15] = e)) : (e = t[15]),
                e
              )
            }
            case "website": {
              let e
              return (
                t[16] !== c ? ((e = (0, a.jsx)(l.A, { className: c })), (t[16] = c), (t[17] = e)) : (e = t[17]),
                e
              )
            }
          }
        },
      },
    )
  },
  GjUJ(e, t, n) {
    n.d(t, { w: () => eU, r: () => eC })
    var a = n("alUj"),
      r = n("niyd"),
      i = n("RqCy"),
      l = n("iRMi"),
      s = n("fo2r"),
      o = n("PGrW"),
      d = n("meUz"),
      u = n("VsZQ"),
      c = n("ChYf"),
      p = n("Biv6"),
      m = n("dbK8"),
      h = n("QcW8"),
      f = n("ZU27"),
      g = n("uk1V"),
      v = n("OFP1"),
      y = n("mkNg"),
      b = n("fnec"),
      I = n("nKJ6"),
      x = n("Kktf"),
      w = n("gSkP"),
      _ = n("t9Vz"),
      A = n("n5iL"),
      j = n("CSxw"),
      S = n("oaG4"),
      k = n("Ot7V"),
      M = n("bVeK"),
      C = n("SGsN"),
      T = n("ffwH"),
      P = n("B09n")
    n("y7e5")
    var U = n("zTux"),
      E = n("tjIF"),
      O = n("uqEk"),
      R = n("xGPz"),
      N = n("mZlb"),
      D = n("MfeX"),
      L = n("Wv1R"),
      q = n("gzCc"),
      G = n("UwXS"),
      F = n("AXK1"),
      $ = n("KxDL"),
      B = n("uqg3"),
      z = n("OiCI"),
      W = n("CWeU"),
      K = n("K0RC"),
      Y = n("tSEg"),
      H = n("ndjw"),
      V = n("Epxj")
    let J = (0, s.i1)(Y.GD, (e, { get: t, scope: n }) => {
      let a = (0, V.hE)(e),
        r = t(V.qF, {
          hostId: e,
          accountId: a ? t(z.Sk) : null,
          productContext: "chatgpt-thread" === n.value.routeKind ? "chatgpt" : "codex",
          roots: a ? void 0 : t(H.FM, { hostId: e }).data?.roots,
        }).data,
        i = t(K.ml)[(0, K.RQ)(t(W.tE), e)] ?? {},
        l = new Map()
      for (let { plugin: e } of r ?? []) {
        if (!e.installed || !e.enabled || "INSTALLED_BY_DEFAULT" === e.installPolicy) continue
        let t = Math.max(
          (e.installedAt ?? 0) * 1e3,
          i[e.id] ?? 0,
          null == e.remotePluginId ? 0 : (i[e.remotePluginId] ?? 0),
        )
        0 !== t && (l.set(e.id, t), null != e.remotePluginId && l.set(e.remotePluginId, t))
      }
      return l
    })
    var Z = n("aqTO"),
      Q = n("B81s"),
      X = n("KRYX"),
      ee = n("UaWr"),
      et = n("os8c"),
      en = n("GaA7"),
      ea = n("nf3G"),
      er = n("qixt"),
      ei = n("kfGJ"),
      el = n("PCxL"),
      es = n("T8jz"),
      eo = n("s5y5"),
      ed = n("aUQk"),
      eu = n("moBM"),
      ec = n("SZCv"),
      ep = n.n(ec),
      em = n("OWtl")
    let eh = (0, s.i1)(em.u, (e, { get: t }) => t(ed.a, e).slice(0, 24), { isEqual: ep() })
    var ef = n("Gt1K"),
      eg = n("MJE8"),
      ev = n("nu1b"),
      ey = n("WFY2"),
      eb = n("HFi9"),
      eI = n.n(eb),
      ex = n("KJ1J"),
      ew = n("geS6"),
      e_ = n("XXJV"),
      eA = n("Yc0o"),
      ej = n("uR4R")
    let eS = (0, s.i1)(Y.GD, (e, { get: t, scope: n }) => {
        var a
        let r,
          i,
          l,
          s,
          o = "chatgpt-thread" === n.value.routeKind,
          u = o || e === ei.fI || e === d.iwv ? V.h4 : ei.fI,
          c = t(L.h7, { hostId: u, productContext: o ? "chatgpt" : "codex" }),
          p = o ? [] : t(L.uC, e),
          m = !o && t(L.sF) && "app-server" === (0, N.WY)(e) && t(Q.lt, e).isPending
        return {
          views:
            ((a = c.filter((e) => !0 === (0, q.Kh)(n, e))),
            (r = p
              .filter((e) => "thread" === e.entrypoint.type && !0 === (0, q.Kh)(n, e))
              .map((e) => ({
                view: e,
                id: `${e.hostId}:${e.server}:${e.tool.name}`,
                identity: (0, ex.fI)(e.server) ? (0, ew.AM)(e.tool) : null,
              }))),
            (i = eI()(r, ({ identity: e }) => (null == e ? "" : JSON.stringify([e.connectorId, e.actionName])))),
            (s = new Set(
              (l = a.map((e) => {
                let t = i[JSON.stringify([e.appId, e.toolName])] ?? [],
                  n = t.filter(({ identity: n }) => (null == e.linkId ? 1 === t.length : n?.targetId === e.linkId))
                return { view: e, id: `${e.hostId}:${e.server}:${e.toolName}`, legacyIds: n.map(({ id: e }) => e) }
              })).flatMap(({ legacyIds: e }) => e),
            )),
            [...l, ...r.filter(({ id: e }) => !s.has(e))]),
          isPending: m,
        }
      }),
      ek = (0, s.i1)(Y.GD, (e, { get: t }) => {
        let { views: n } = t(eS, e)
        return new Map(
          n.map(({ view: e }) => {
            let n = "appId" in e ? null : e.hostedPluginId,
              a = n ?? e.pluginId,
              r = null != n ? V.h4 : e.hostId
            return [e, null == a ? void 0 : t(J, r).get(a)]
          }),
        )
      }),
      eM = { review: 0, "new-page": 1, terminal: 2, desktop: 3, browser: 4, "open-file": 5 }
    function eC(e) {
      let t,
        k,
        L,
        q,
        z,
        W,
        K,
        H,
        V,
        J,
        Q,
        ei,
        ec,
        ep,
        em,
        eb,
        eI,
        ex,
        ew,
        eC,
        eE,
        eO,
        eR = (0, r.c)(117),
        { loadArtifactSuggestions: eN, loadMcpExtensions: eD, surface: eL } = e,
        eq = void 0 === eD || eD,
        eG = (0, i.gh)(Y.GD),
        eF = (0, u.A)(),
        e$ = (0, v.dE)(),
        eB = (0, s._U)($.Y, eL),
        ez = (0, s.Ul)(ea.$q),
        eW = "new-tab" === eL
      ;(eR[0] !== ez.id || eR[1] !== eq
        ? ((t = eq || "hosted" === (0, N.WY)(ez.id)), (eR[0] = ez.id), (eR[1] = eq), (eR[2] = t))
        : (t = eR[2]),
        eR[3] !== t ? ((k = { enabled: t }), (eR[3] = t), (eR[4] = k)) : (k = eR[4]))
      let { views: eK, isPending: eY } = (0, s._U)(eS, ez.id, k),
        eH = (0, s._U)(eW && eK.length > 0 ? ek : null, ez.id),
        eV = (0, s.Ul)(!!eW && h.dX)
      eR[5] === Symbol.for("react.memo_cache_sentinel") ? ((L = { name: "browser.in-app" }), (eR[5] = L)) : (L = eR[5])
      let eJ = (0, s._U)(c.G, L).isCapable,
        eZ = (0, s.Ul)(Z.nl),
        eQ = (0, s.Ul)(Z.XU),
        eX = (0, s.Ul)(Z.Xi)[0] ?? null,
        e0 = (0, s.Ul)(ea.pz),
        e1 = "local-thread" === eG.value.routeKind ? eG.value.conversationId : null,
        e2 = (0, s._U)(p.EL, e1),
        e3 = (0, s._U)(p.u4, e1),
        e4 = (0, s._U)(el.ZA, e1),
        e5 = e3 || e4,
        e6 = (0, s._U)(F.v, e1),
        e7 = (0, s.Ul)(null),
        e9 = (0, s.Ul)(_.VA),
        e8 = (0, s.Ul)(!!eW && T.f5),
        te = (0, s.Ul)(!1),
        tt = (0, s.Ul)(!1),
        tn = (0, s._U)(p.qX, e1),
        ta = (0, s._U)(p.aG, e1),
        tr = (0, s._U)(A.X1, "toggleFileTreePanel"),
        ti = (0, s._U)(A.X1, "openSideChat"),
        tl = (0, s._U)(A.X1, "newTab"),
        ts = (0, s._U)(A.X1, "openReviewTab"),
        to = (0, s._U)(A.X1, "toggleTerminal"),
        td = "allowed" === e$.status || "loading" === e$.status,
        tu = td && ("new-tab" === eL || "git" !== eQ.kind)
      eR[6] !== e1 || eR[7] !== ez.id
        ? ((q = { conversationId: e1, hostId: ez.id }), (eR[6] = e1), (eR[7] = ez.id), (eR[8] = q))
        : (q = eR[8])
      let tc = void 0 !== eN && eN && td
      eR[9] !== tc ? ((z = { enabled: tc }), (eR[9] = tc), (eR[10] = z)) : (z = eR[10])
      let tp = (0, s._U)((tu && ("new-tab" === eL ? eh : ed.a)) || null, q, z)
      eR[11] !== e0
        ? ((W = null != en.appServices.hostedThreadFiles && null != e0 && (0, m.C)(e0.hostId)),
          (eR[11] = e0),
          (eR[12] = W))
        : (W = eR[12])
      let tm = W,
        th = tm || ("projectless" !== e2 && null != eX),
        tf = (0, s._U)(!1, e1),
        tg = (0, s.Ul)(eu.sU)
      eR[13] !== e1 || eR[14] !== e6 || eR[15] !== e5 || eR[16] !== tg
        ? ((K = tg && null != e1 && !e5 && !e6 && !(0, j.$t)()),
          (eR[13] = e1),
          (eR[14] = e6),
          (eR[15] = e5),
          (eR[16] = tg),
          (eR[17] = K))
        : (K = eR[17])
      let tv = K,
        ty = (0, s.Ul)(!!tv && O.f),
        tb = (0, s._U)(null, e1),
        tI = (0, s.Ul)(!!ty && er.e2),
        tx = (0, s._U)(x.uh, "chatgpt-thread" === eG.value.routeKind ? eG.value.conversationId : null)
      eR[18] !== tg || eR[19] !== tx
        ? ((H = tg && "tpp" === tx && !(0, j.$t)()), (eR[18] = tg), (eR[19] = tx), (eR[20] = H))
        : (H = eR[20])
      let tw = H,
        t_ = ty || tw,
        tA = null != e7 || null != e9,
        tj = null != e9 ? w.b : void 0,
        tS = (0, s.Ul)(ea.lA),
        tk = (0, s.Ul)(null != (0, d.SSJ)(tS.id) ? ev.lP : null),
        tM = eZ && ("git" === eQ.kind || (null != tk && tk.length > 0)),
        tC = (0, o.No)((0, i.yv)(th && !tm ? et.nU : null)) ?? !1,
        tT = (0, o.No)((0, i.WT)(tC ? f.It.tabById$ : null, eA.my.DIFF))
      eR[21] !== tT ? ((V = null != tT && !(0, eA.zd)(tT)), (eR[21] = tT), (eR[22] = V)) : (V = eR[22])
      let tP = V,
        tU = (0, s.Ul)(eW && tM ? X.yb : null),
        tE = (0, s.Ul)(eW && tM && tU?.metrics == null ? X.xK : null)
      eR[23] !== eZ || eR[24] !== eG
        ? ((J = eZ && (0, eo.canOpenTerminalPanelTab)(eG)), (eR[23] = eZ), (eR[24] = eG), (eR[25] = J))
        : (J = eR[25])
      let tO = J
      eR[26] !== tp ? ((Q = tp?.filter(eP) ?? null), (eR[26] = tp), (eR[27] = Q)) : (Q = eR[27])
      let tR = Q
      eR[28] !== eG
        ? ((ei = (e) => {
            if (null == e) return
            let t = eG.get(f.It.tabById$, e),
              n = (0, I.getThreadBrowserTabIdFromPanelTab)(t),
              a = (0, I.getThreadBrowserConversationIdFromPanelTab)(t),
              r = eG.get(f.It.tabStateById$, e)?.value,
              i = t?.tabType.kind === eg._,
              l = i && "string" == typeof r ? r : void 0
            return (
              null == l && null != n && null != a && (l = y.p.getAddressInputDraft(a, n)?.value),
              (e, n) => {
                ;(0, ef.b)(eG, {
                  tabId: i ? t.tabId : void 0,
                  draft: l,
                  replaceTabId: e,
                  deferPresentation: !n,
                  logEntrypoint: !1,
                })
              }
            )
          }),
          (eR[28] = eG),
          (eR[29] = ei))
        : (ei = eR[29])
      let tN = ei
      eR[30] !== ta ||
      eR[31] !== e1 ||
      eR[32] !== eF ||
      eR[33] !== tN ||
      eR[34] !== eQ.cwd ||
      eR[35] !== tn ||
      eR[36] !== eG
        ? ((ec = (e) => {
            if (null == e1 && "chatgpt-thread" !== eG.value.routeKind) return
            let t = tN(e)
            ;(async () => {
              if ("chatgpt-thread" === eG.value.routeKind) {
                let { createAndOpenWorkSideChat: t } = await n.e(304081).then(() => n("f8of"))
                t(eG, { replaceTabId: e })
                return
              }
              null != e1 &&
                (await (0, U.openLocalConversationSideChat)(eG, E.LocalConversationSideChatTab, {
                  sourceConversationId: e1,
                  cwd: eQ.cwd,
                  hostId: tn,
                  collaborationMode: ta,
                  intl: eF,
                  replaceTabId: e,
                  onCreationError: t,
                }))
            })().catch((e) => {
              ;(ey.v.error("Error opening side chat", { safe: {}, sensitive: { error: e } }),
                eG
                  .get(C.Id)
                  .danger(
                    eF.formatMessage({
                      id: "thread.sidePanel.openSideChatError",
                      defaultMessage: "Failed to open side chat",
                    }),
                    { errorAnalytics: { toastId: "thread.sidePanel.openSideChatError" } },
                  ))
            })
          }),
          (eR[30] = ta),
          (eR[31] = e1),
          (eR[32] = eF),
          (eR[33] = tN),
          (eR[34] = eQ.cwd),
          (eR[35] = tn),
          (eR[36] = eG),
          (eR[37] = ec))
        : (ec = eR[37])
      let tD = ec
      eR[38] !== e1 || eR[39] !== tN ? ((ep = (e) => {}), (eR[38] = e1), (eR[39] = tN), (eR[40] = ep)) : (ep = eR[40])
      let tL = ep
      eR[41] !== eG
        ? ((em = (e, t) => {
            ;(0, es.openWorkspaceTab)(eG, e, t)
          }),
          (eR[41] = eG),
          (eR[42] = em))
        : (em = eR[42])
      let tq = em
      eR[43] !== eG
        ? ((eb = (e) => {
            let t = null == e ? null : eG.get(f.It.tabById$, e)
            t?.isNewTab ? (0, e_.Xr)(eG, t.tabId, { restoreFocus: !0 }) : (0, ef.b)(eG)
          }),
          (eR[43] = eG),
          (eR[44] = eb))
        : (eb = eR[44])
      let tG = eb
      eR[45] !== e9 || eR[46] !== e7 || eR[47] !== eG
        ? ((eI = (e) => {
            if (null != e9) return void (0, w.H)(eG, e9, e)
          }),
          (eR[45] = e9),
          (eR[46] = e7),
          (eR[47] = eG),
          (eR[48] = eI))
        : (eI = eR[48])
      let tF = eI
      eR[49] !== e1 || eR[50] !== eG
        ? ((ex = (e) => {
            ;(0, ej.openThreadTimelineSidePanel)(eG, e1, { replaceTabId: e })
          }),
          (eR[49] = e1),
          (eR[50] = eG),
          (eR[51] = ex))
        : (ex = eR[51])
      let t$ = ex
      eR[52] !== eG
        ? ((ew = (e) => {
            ;(0, eo.openNewTerminalPanelTab)(eG, e)
          }),
          (eR[52] = eG),
          (eR[53] = ew))
        : (ew = eR[53])
      let tB = ew,
        tz = eT
      eR[54] !== ez || eR[55] !== eJ || eR[56] !== tn || eR[57] !== eG || eR[58] !== eX
        ? ((eC = (e, t, a) => {
            switch (e.type) {
              case "message-file":
                return void (async function (e, t, a) {
                  let { openOrbitFile: r } = await Promise.all([
                    n.e(490057),
                    n.e(434505),
                    n.e(150734),
                    n.e(6085),
                    n.e(638099),
                    n.e(290307),
                  ]).then(() => n("YyG6"))
                  await r(e, t, a)
                })(eG, e.source?.hostId ?? tn, e)
              case "file":
              case "generated-image":
                return void (0, P.openWorkspaceFile)({
                  scope: eG,
                  path: e.path,
                  cwd: null == eX ? null : (0, d.DIv)(eX),
                  browserEnabled: eJ,
                  hostConfig: ez,
                  hostId: tn,
                  openInSidePanel: !0,
                  sidePanelOptions: null == a ? void 0 : { replaceTabId: a },
                })
              case "google-drive":
                return void tz(e.url, t, ez.id)
              case "appgen-app":
                if (null != e.url) {
                  if (
                    "local-thread" === eG.value.routeKind &&
                    !eG.get(er.e2) &&
                    (0, g.oY)(
                      eG,
                      { ...e, url: e.url },
                      t,
                      !0,
                      void 0,
                      "split",
                      void 0,
                      l.CodexAppgenInteractionSource.CODEX_APPGEN_INTERACTION_SOURCE_RESPONSE_CARD,
                    )
                  )
                    return
                  tz(e.url, t, ez.id)
                }
                return
              case "external-resource":
                if ((0, B.openSpacePageResource)(eG, e.resource)) return
                tz(e.resource.url, t, ez.id)
                return
              case "website": {
                let n = (0, R.r)(e.target)
                if (null != n) return void tz(e.target, t, void 0, n)
                ;(0, P.openWorkspaceFile)({
                  scope: eG,
                  path: e.target,
                  cwd: null == eX ? null : (0, d.DIv)(eX),
                  browserEnabled: eJ,
                  hostConfig: ez,
                  hostId: tn,
                })
              }
            }
          }),
          (eR[54] = ez),
          (eR[55] = eJ),
          (eR[56] = tn),
          (eR[57] = eG),
          (eR[58] = eX),
          (eR[59] = eC))
        : (eC = eR[59])
      let tW = eC
      if (
        eR[60] !== tt ||
        eR[61] !== tU?.metrics?.fileCount ||
        eR[62] !== e$ ||
        eR[63] !== e1 ||
        eR[64] !== tj ||
        eR[65] !== e8 ||
        eR[66] !== e0 ||
        eR[67] !== tP ||
        eR[68] !== tr ||
        eR[69] !== eF ||
        eR[70] !== tI ||
        !1 !== eR[71] ||
        eR[72] !== tE?.fileCount ||
        eR[73] !== eK ||
        eR[74] !== te ||
        eR[75] !== tG ||
        eR[76] !== tl ||
        eR[77] !== tF ||
        eR[78] !== tL ||
        eR[79] !== ts ||
        eR[80] !== tD ||
        eR[81] !== ti ||
        eR[82] !== tB ||
        eR[83] !== to ||
        eR[84] !== t$ ||
        eR[85] !== tq ||
        eR[86] !== eB ||
        eR[87] !== eH ||
        eR[88] !== eQ.kind ||
        eR[89] !== eG ||
        eR[90] !== tC ||
        eR[91] !== eJ ||
        eR[92] !== tA ||
        eR[93] !== tv ||
        eR[94] !== tm ||
        eR[95] !== th ||
        eR[96] !== tM ||
        eR[97] !== t_ ||
        eR[98] !== tb ||
        eR[99] !== tO ||
        eR[100] !== tf ||
        eR[101] !== tw ||
        eR[102] !== eV ||
        eR[103] !== eL ||
        eR[104] !== eX ||
        eR[105] !== tT
      ) {
        let e,
          t,
          n = tm
            ? { hostId: e0.hostId, workspaceRoot: e0.cwd }
            : { hostId: eG.get(ea.threadHostId$), workspaceRoot: eX },
          r = tC ? eA.my.DIFF : (0, ee.getReviewFileSourceTabId)(eG, null, n)
        eR[107] !== eH || eR[108] !== eG
          ? ((e = (e) => {
              let { view: t, id: n, legacyIds: r } = e
              return {
                tabType: G.mcpExtensionTabType,
                isMcpProvided: !0,
                pluginInstalledAtMs: eH?.get(t),
                id: n,
                legacyIds: r,
                icon: (0, a.jsx)(D.K, { icon: t.icon }),
                onSelect: (e) => {
                  ;(0, G.openMcpExtensionThreadSidePanelTab)(eG, t, { replaceTabId: e })
                },
                requiresCodexAccess: !("appId" in t),
                title: t.title,
              }
            }),
            (eR[107] = eH),
            (eR[108] = eG),
            (eR[109] = e))
          : (e = eR[109])
        let i = eU(
            [
              ...(eV ? [(0, S.getWorkspaceChatLauncherAction)(eG, eF)] : []),
              ...(th
                ? [
                    {
                      deferSelectionUntilDropdownClose: !0,
                      id: "open-file",
                      tabType: ee.reviewFileSourceTabType,
                      singletonTabId: (0, eA.zd)(tT) ? void 0 : r,
                      icon: (0, a.jsx)(M.V37, {}),
                      keyboardShortcut: tr,
                      onSelect: (e) => tq(n, e),
                      requiresCodexAccess: !0,
                      title: eF.formatMessage({ id: "thread.sidePanel.openFile", defaultMessage: "Files" }),
                    },
                  ]
                : []),
              ...(t_
                ? [
                    {
                      tabType: U.sideChatTabType,
                      id: "side-chat",
                      icon: (0, a.jsx)(M.oKy, {}),
                      keyboardShortcut: ti,
                      onSelect: tD,
                      requiresCodexAccess: !tI && !tw,
                      title: eF.formatMessage({ id: "thread.sidePanel.openSideChat", defaultMessage: "Side chat" }),
                    },
                  ]
                : []),
              ...(eJ
                ? [
                    {
                      deferSelectionUntilDropdownClose: !0,
                      tabType: b.browserTabType,
                      id: "browser",
                      icon: (0, a.jsx)(M.ZEl, {}),
                      keyboardShortcut: tl,
                      onSelect: tG,
                      title: eF.formatMessage({ id: "thread.sidePanel.openBrowserTab", defaultMessage: "Browser" }),
                    },
                  ]
                : []),
              ...(tA
                ? [
                    {
                      tabType: tj,
                      id: "desktop",
                      singletonTabId: tj?.kind,
                      icon: (0, a.jsx)(M.Som, {}),
                      onSelect: tF,
                      requiresCodexAccess: !0,
                      title: eF.formatMessage({
                        id: "thread.sidePanel.newTab.desktop.title",
                        defaultMessage: "Desktop",
                      }),
                    },
                  ]
                : []),
              ...(tM
                ? [
                    {
                      tabType: es.reviewTabType,
                      id: "review",
                      singletonTabId: tP ? void 0 : eA.my.DIFF,
                      isDefaultShortcut: (tU?.metrics?.fileCount ?? tE?.fileCount ?? 0) > 0,
                      icon: (0, a.jsx)(M.JJf, {}),
                      keyboardShortcut: ts,
                      onSelect: (e) => tq("changes", e),
                      requiresCodexAccess: !0,
                      title: eF.formatMessage({ id: "thread.sidePanel.openReviewTab", defaultMessage: "Changes" }),
                    },
                  ]
                : []),
              ...(0, $.$)(eG, eF, { attachConversationId: tb ? e1 : null, documentTypes: eB, surface: eL }),
              ...(e8 ? [(0, T.Ct)(eG, eF)] : []),
              ...eK.map(e),
              ...(tO
                ? [
                    {
                      tabType: eo.terminalTabType,
                      id: "terminal",
                      icon: (0, a.jsx)(M._dX, {}),
                      keyboardShortcut: to,
                      onSelect: tB,
                      requiresCodexAccess: !0,
                      title: eF.formatMessage({
                        id: "thread.sidePanel.newTab.terminal.title",
                        defaultMessage: "Terminal",
                      }),
                    },
                  ]
                : []),
            ],
            { codexFeatureAccess: e$, surface: eL },
          ),
          l = "git" === eQ.kind ? [...i].sort((e, t) => (eM[e.id] ?? i.length) - (eM[t.id] ?? i.length)) : i
        ;(eR[110] !== eG
          ? ((t = (e) => {
              let { singletonTabId: t } = e
              return null == t || t === eA.my.DIFF
                ? e
                : {
                    ...e,
                    onSelect: (n) => {
                      ;(null == n && (0, e_.Xr)(eG, t, { restoreFocus: !0 })) || e.onSelect(n)
                    },
                  }
            }),
            (eR[110] = eG),
            (eR[111] = t))
          : (t = eR[111]),
          (eE = l.map(t)),
          (eR[60] = tt),
          (eR[61] = tU?.metrics?.fileCount),
          (eR[62] = e$),
          (eR[63] = e1),
          (eR[64] = tj),
          (eR[65] = e8),
          (eR[66] = e0),
          (eR[67] = tP),
          (eR[68] = tr),
          (eR[69] = eF),
          (eR[70] = tI),
          (eR[71] = !1),
          (eR[72] = tE?.fileCount),
          (eR[73] = eK),
          (eR[74] = te),
          (eR[75] = tG),
          (eR[76] = tl),
          (eR[77] = tF),
          (eR[78] = tL),
          (eR[79] = ts),
          (eR[80] = tD),
          (eR[81] = ti),
          (eR[82] = tB),
          (eR[83] = to),
          (eR[84] = t$),
          (eR[85] = tq),
          (eR[86] = eB),
          (eR[87] = eH),
          (eR[88] = eQ.kind),
          (eR[89] = eG),
          (eR[90] = tC),
          (eR[91] = eJ),
          (eR[92] = tA),
          (eR[93] = tv),
          (eR[94] = tm),
          (eR[95] = th),
          (eR[96] = tM),
          (eR[97] = t_),
          (eR[98] = tb),
          (eR[99] = tO),
          (eR[100] = tf),
          (eR[101] = tw),
          (eR[102] = eV),
          (eR[103] = eL),
          (eR[104] = eX),
          (eR[105] = tT),
          (eR[106] = eE))
      } else eE = eR[106]
      return (
        eR[112] !== eY || eR[113] !== tW || eR[114] !== tR || eR[115] !== eE
          ? ((eO = { actions: eE, isLoadingExtensions: eY, onOpenArtifact: tW, outputArtifacts: tR }),
            (eR[112] = eY),
            (eR[113] = tW),
            (eR[114] = tR),
            (eR[115] = eE),
            (eR[116] = eO))
          : (eO = eR[116]),
        eO
      )
    }
    function eT(e, t, n, a) {
      null == t
        ? (0, k.E0)({ href: e, initiator: "mcp_app_resource", originHostId: n })
        : (0, k.PQ)({ event: t, href: e, initiator: void 0 === a ? "mcp_app_resource" : a, originHostId: n })
    }
    function eP(e) {
      return "appgen-app" !== e.type || null != e.url
    }
    function eU(e, { codexFeatureAccess: t, surface: n }) {
      let a = "allowed" === t.status || "loading" === t.status
      return e.filter(
        (e) =>
          (!e.requiresCodexAccess || a) &&
          null != e.tabType &&
          ("new-tab" !== n || !1 !== e.tabType.showInNewTabLauncher),
      )
    }
  },
  uR4R(e, t, n) {
    n.r(t)
    var a = n("jdxe"),
      r = n("YNMW"),
      i = n("Yc0o")
    n.d(
      t,
      {
        THREAD_SIDE_PANEL_TAB: () => i.my,
        closeThreadMcpAppSidePanelTab: () => r.gO,
        getThreadMcpAppSidePanelTabId: () => i.hh,
        openThreadMcpAppSidePanelTab: () => a.S,
      },
      {
        openThreadTimelineSidePanel: function (e, t, n = {}) {
          return !1
        },
      },
    )
  },
  zTAs(e, t, n) {
    var a = n("BhZP"),
      r = n("CL6A"),
      i = n("wDWo"),
      l = n("ASxG")
    let s = l.YOg(l._H3({ content: l.YjP() }))
    function o(e, { contentReferences: t, isStreaming: n }) {
      return (0, i.EQ)(e, { content_references: t }, { isStreaming: n })
    }
    function d(e, t) {
      let n = e
      for (let a of ["options", "style_variants"]) {
        let r = s.safeParse(e?.[a])
        r.success && (n = { ...n, [a]: r.data.map((e) => ({ ...e, content: o(e.content, t) })) })
      }
      return n
    }
    n.d(
      t,
      {},
      {
        Io: o,
        Yn: d,
        _h: function (e, t, n) {
          let i = { ...e.metadata }
          return (
            null != e.options && (i.options = e.options),
            {
              content:
                (0, a.I$)(i)[0]?.content ??
                (function (e, t) {
                  if (t && "string" == typeof e?.matched_text)
                    return (0, r.vV)((0, r.PV)(e.matched_text, { isStreaming: !0 })) ?? void 0
                })(t, n) ??
                e.content ??
                "",
              metadata: i,
            }
          )
        },
        nm: function (e, t) {
          return e?.edited !== !1 || e.locallyEdited
            ? e
            : { ...e, content: o(e.content, t), metadata: d(e.metadata, t) }
        },
      },
    )
  },
  GO1D(e, t, n) {
    var a = n("AtEl"),
      r = n("BhZP"),
      i = n("yqKZ"),
      l = n("RF9q"),
      s = n("c3f5")
    function o(e, t, n) {
      if (null == t && null == n) return e
      let r = { ...e, ...t }
      return (null != n && (r[a.HM] = n), r)
    }
    function d({ content: e, metadata: t, preserveEmptySections: n = !1 }) {
      if (t?.[r.uV] === !0) return (0, r.I$)(t).map((e) => ({ content: e.content, id: e.id, tone: e.label }))
      let a = (0, i.b_)({ content: e, metadata: t, preserveEmptySections: n }),
        l = (0, i.b_)({ content: "", metadata: t })
      return null == a || null == l
        ? a
        : a.map((e, t) => {
            let n = l[t]
            return null == n || n.tone !== e.tone || n.id === e.id ? e : { ...e, id: n.id }
          })
    }
    n.d(
      t,
      {},
      {
        D4: o,
        He: function (e) {
          return (0, l.oz)({ ...e, metadata: e.sourceMetadata })
        },
        IA: d,
        Is: function ({ attributes: e, isStreaming: t, rawText: n }) {
          let r = (n ?? "").replace(/^\r?\n/, "").replace(/\r?\n$/, ""),
            i = (0, s.B)(e, "variant"),
            u = (0, l.q4)((0, s.B)(e, "metadata")),
            c =
              "email" === i
                ? (0, a.xi)({
                    type: e.email_action,
                    provider: e.email_provider,
                    referenceMessageId: e.reference_message_id,
                  })
                : void 0,
            p = o(u, void 0, c),
            m = d({ content: r, metadata: p, preserveEmptySections: !t })
          return {
            bodyContent: r,
            content: m?.[0]?.content ?? r,
            emailAction: c,
            emailMetadata: {
              bcc: (0, s.B)(e, "bcc"),
              cc: (0, s.B)(e, "cc"),
              recipient: (0, s.B)(e, "recipient"),
              subject: (0, s.B)(e, "subject"),
            },
            id: (0, s.B)(e, "id"),
            metadata: p,
            sourceMetadata: u,
            title: (0, s.B)(e, "title"),
            toneSections: m,
            variant: i,
          }
        },
      },
    )
  },
  IQg5(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      i = n("zTAs"),
      l = n("NSb9"),
      s = n("GO1D")
    n.d(
      t,
      {},
      {
        WritingBlockDirectiveRenderer: function (e) {
          let t,
            n,
            o,
            d,
            u,
            c,
            p,
            m,
            h,
            f,
            g,
            v,
            y = (0, r.c)(29),
            {
              attributes: b,
              contentReferences: I,
              isStreaming: x,
              rawText: w,
              renderExtension: _,
              renderPersisted: A,
              testId: j,
            } = e
          if (y[0] !== b || y[1] !== I || y[2] !== x || y[3] !== w || y[4] !== _ || y[5] !== A || y[6] !== j) {
            g = Symbol.for("react.early_return_sentinel")
            e: {
              n = (0, s.Is)({ attributes: b, isStreaming: x, rawText: w })
              let e = A?.(n)
              if (null != e) {
                g = (0, a.jsx)(a.Fragment, { children: e })
                break e
              }
              ;((t = l.i),
                (o = (0, i.Io)(n.content, { contentReferences: I, isStreaming: x })),
                (d = void 0),
                (u = n.emailMetadata),
                (c = !1),
                (p = _?.(n)),
                (m = j),
                (h = n.title),
                (f =
                  n.toneSections?.map((e) => ({
                    ...e,
                    content: (0, i.Io)(e.content, { contentReferences: I, isStreaming: x }),
                  })) ?? null))
            }
            ;((y[0] = b),
              (y[1] = I),
              (y[2] = x),
              (y[3] = w),
              (y[4] = _),
              (y[5] = A),
              (y[6] = j),
              (y[7] = t),
              (y[8] = n),
              (y[9] = o),
              (y[10] = d),
              (y[11] = u),
              (y[12] = c),
              (y[13] = p),
              (y[14] = m),
              (y[15] = h),
              (y[16] = f),
              (y[17] = g))
          } else
            ((t = y[7]),
              (n = y[8]),
              (o = y[9]),
              (d = y[10]),
              (u = y[11]),
              (c = y[12]),
              (p = y[13]),
              (m = y[14]),
              (h = y[15]),
              (f = y[16]),
              (g = y[17]))
          return g !== Symbol.for("react.early_return_sentinel")
            ? g
            : (y[18] !== t ||
              y[19] !== n.variant ||
              y[20] !== o ||
              y[21] !== d ||
              y[22] !== u ||
              y[23] !== c ||
              y[24] !== p ||
              y[25] !== m ||
              y[26] !== h ||
              y[27] !== f
                ? ((v = (0, a.jsx)(t, {
                    content: o,
                    editorKey: d,
                    emailMetadata: u,
                    isEditable: c,
                    render: p,
                    testId: m,
                    title: h,
                    toneSections: f,
                    variant: n.variant,
                  })),
                  (y[18] = t),
                  (y[19] = n.variant),
                  (y[20] = o),
                  (y[21] = d),
                  (y[22] = u),
                  (y[23] = c),
                  (y[24] = p),
                  (y[25] = m),
                  (y[26] = h),
                  (y[27] = f),
                  (y[28] = v))
                : (v = y[28]),
              v)
        },
      },
    )
  },
  dS6X(e, t, n) {
    var a = n("UP8A"),
      r = n("v5Cs"),
      i = TypeError
    e.exports = function (e) {
      if (a(e)) return e
      throw new i(r(e) + " is not a function")
    }
  },
  aRew(e, t, n) {
    var a = n("dBSE"),
      r = String,
      i = TypeError
    e.exports = function (e) {
      if (a(e)) return e
      throw new i(r(e) + " is not an object")
    }
  },
  M4Rs(e, t, n) {
    var a = n("lbJk"),
      r = a({}.toString),
      i = a("".slice)
    e.exports = function (e) {
      return i(r(e), 8, -1)
    }
  },
  Szsi(e) {
    e.exports = function (e, t) {
      return { enumerable: !(1 & e), configurable: !(2 & e), writable: !(4 & e), value: t }
    }
  },
  FgJi(e, t, n) {
    var a = n("vlAc"),
      r = Object.defineProperty
    e.exports = function (e, t) {
      try {
        r(a, e, { value: t, configurable: !0, writable: !0 })
      } catch (n) {
        a[e] = t
      }
      return t
    }
  },
  ritu(e, t, n) {
    e.exports = !n("MGoG")(function () {
      return (
        7 !==
        Object.defineProperty({}, 1, {
          get: function () {
            return 7
          },
        })[1]
      )
    })
  },
  be5s(e, t, n) {
    var a = n("vlAc"),
      r = n("dBSE"),
      i = a.document,
      l = r(i) && r(i.createElement)
    e.exports = function (e) {
      return l ? i.createElement(e) : {}
    }
  },
  RpEq(e, t, n) {
    var a = n("vlAc").navigator,
      r = a && a.userAgent
    e.exports = r ? String(r) : ""
  },
  cOJA(e, t, n) {
    var a,
      r,
      i = n("vlAc"),
      l = n("RpEq"),
      s = i.process,
      o = i.Deno,
      d = (s && s.versions) || (o && o.version),
      u = d && d.v8
    ;(u && (r = (a = u.split("."))[0] > 0 && a[0] < 4 ? 1 : +(a[0] + a[1])),
      !r && l && (!(a = l.match(/Edge\/(\d+)/)) || a[1] >= 74) && (a = l.match(/Chrome\/(\d+)/)) && (r = +a[1]),
      (e.exports = r))
  },
  MGoG(e) {
    e.exports = function (e) {
      try {
        return !!e()
      } catch (e) {
        return !0
      }
    }
  },
  kRXN(e, t, n) {
    e.exports = !n("MGoG")(function () {
      var e = function () {}.bind()
      return "function" != typeof e || e.hasOwnProperty("prototype")
    })
  },
  z7cn(e, t, n) {
    var a = n("kRXN"),
      r = Function.prototype.call
    e.exports = a
      ? r.bind(r)
      : function () {
          return r.apply(r, arguments)
        }
  },
  lbJk(e, t, n) {
    var a = n("kRXN"),
      r = Function.prototype,
      i = r.call,
      l = a && r.bind.bind(i, i)
    e.exports = a
      ? l
      : function (e) {
          return function () {
            return i.apply(e, arguments)
          }
        }
  },
  lcaZ(e, t, n) {
    var a = n("vlAc"),
      r = n("UP8A")
    e.exports = function (e, t) {
      var n
      return arguments.length < 2 ? (r((n = a[e])) ? n : void 0) : a[e] && a[e][t]
    }
  },
  Dg3G(e, t, n) {
    var a = n("dS6X"),
      r = n("sFRP")
    e.exports = function (e, t) {
      var n = e[t]
      return r(n) ? void 0 : a(n)
    }
  },
  vlAc(e, t, n) {
    var a = function (e) {
      return e && e.Math === Math && e
    }
    e.exports =
      a("object" == typeof globalThis && globalThis) ||
      a("object" == typeof window && window) ||
      a("object" == typeof self && self) ||
      a("object" == typeof n.g && n.g) ||
      a("object" == typeof this && this) ||
      (function () {
        return this
      })() ||
      Function("return this")()
  },
  QKnk(e, t, n) {
    var a = n("lbJk"),
      r = n("fuV1"),
      i = a({}.hasOwnProperty)
    e.exports =
      Object.hasOwn ||
      function (e, t) {
        return i(r(e), t)
      }
  },
  QqHG(e, t, n) {
    var a = n("ritu"),
      r = n("MGoG"),
      i = n("be5s")
    e.exports =
      !a &&
      !r(function () {
        return (
          7 !==
          Object.defineProperty(i("div"), "a", {
            get: function () {
              return 7
            },
          }).a
        )
      })
  },
  EzAB(e, t, n) {
    var a = n("lbJk"),
      r = n("MGoG"),
      i = n("M4Rs"),
      l = Object,
      s = a("".split)
    e.exports = r(function () {
      return !l("z").propertyIsEnumerable(0)
    })
      ? function (e) {
          return "String" === i(e) ? s(e, "") : l(e)
        }
      : l
  },
  UP8A(e) {
    var t = "object" == typeof document && document.all
    e.exports =
      void 0 === t && void 0 !== t
        ? function (e) {
            return "function" == typeof e || e === t
          }
        : function (e) {
            return "function" == typeof e
          }
  },
  sFRP(e) {
    e.exports = function (e) {
      return null == e
    }
  },
  dBSE(e, t, n) {
    var a = n("UP8A")
    e.exports = function (e) {
      return "object" == typeof e ? null !== e : a(e)
    }
  },
  kPrk(e) {
    e.exports = !1
  },
  vJHk(e, t, n) {
    var a = n("lcaZ"),
      r = n("UP8A"),
      i = n("RmRk"),
      l = n("pyD8"),
      s = Object
    e.exports = l
      ? function (e) {
          return "symbol" == typeof e
        }
      : function (e) {
          var t = a("Symbol")
          return r(t) && i(t.prototype, s(e))
        }
  },
  oP4q(e, t, n) {
    var a = n("ritu"),
      r = n("QqHG"),
      i = n("Q5Uw"),
      l = n("aRew"),
      s = n("Quqj"),
      o = TypeError,
      d = Object.defineProperty,
      u = Object.getOwnPropertyDescriptor,
      c = "enumerable",
      p = "configurable",
      m = "writable"
    t.f = a
      ? i
        ? function (e, t, n) {
            if (
              (l(e), (t = s(t)), l(n), "function" == typeof e && "prototype" === t && "value" in n && m in n && !n[m])
            ) {
              var a = u(e, t)
              a &&
                a[m] &&
                ((e[t] = n.value),
                (n = { configurable: p in n ? n[p] : a[p], enumerable: c in n ? n[c] : a[c], writable: !1 }))
            }
            return d(e, t, n)
          }
        : d
      : function (e, t, n) {
          if ((l(e), (t = s(t)), l(n), r))
            try {
              return d(e, t, n)
            } catch (e) {}
          if ("get" in n || "set" in n) throw new o("Accessors not supported")
          return ("value" in n && (e[t] = n.value), e)
        }
  },
  aNGg(e, t, n) {
    var a = n("ritu"),
      r = n("z7cn"),
      i = n("cyXn"),
      l = n("Szsi"),
      s = n("MV5a"),
      o = n("Quqj"),
      d = n("QKnk"),
      u = n("QqHG"),
      c = Object.getOwnPropertyDescriptor
    t.f = a
      ? c
      : function (e, t) {
          if (((e = s(e)), (t = o(t)), u))
            try {
              return c(e, t)
            } catch (e) {}
          if (d(e, t)) return l(!r(i.f, e, t), e[t])
        }
  },
  RmRk(e, t, n) {
    e.exports = n("lbJk")({}.isPrototypeOf)
  },
  cyXn(e, t) {
    var n = {}.propertyIsEnumerable,
      a = Object.getOwnPropertyDescriptor
    t.f =
      a && !n.call({ 1: 2 }, 1)
        ? function (e) {
            var t = a(this, e)
            return !!t && t.enumerable
          }
        : n
  },
  mGId(e, t, n) {
    var a = n("z7cn"),
      r = n("UP8A"),
      i = n("dBSE"),
      l = TypeError
    e.exports = function (e, t) {
      var n, s
      if (
        ("string" === t && r((n = e.toString)) && !i((s = a(n, e)))) ||
        (r((n = e.valueOf)) && !i((s = a(n, e)))) ||
        ("string" !== t && r((n = e.toString)) && !i((s = a(n, e))))
      )
        return s
      throw new l("Can't convert object to primitive value")
    }
  },
  Rim5(e, t, n) {
    var a = n("sFRP"),
      r = TypeError
    e.exports = function (e) {
      if (a(e)) throw new r("Can't call method on " + e)
      return e
    }
  },
  r60i(e, t, n) {
    var a = n("kPrk"),
      r = n("vlAc"),
      i = n("FgJi"),
      l = "__core-js_shared__",
      s = (e.exports = r[l] || i(l, {}))
    ;(s.versions || (s.versions = [])).push({
      version: "3.46.0",
      mode: a ? "pure" : "global",
      copyright: "\xa9 2014-2025 Denis Pushkarev (zloirock.ru), 2025 CoreJS Company (core-js.io)",
      license: "https://github.com/zloirock/core-js/blob/v3.46.0/LICENSE",
      source: "https://github.com/zloirock/core-js",
    })
  },
  AGIv(e, t, n) {
    var a = n("r60i")
    e.exports = function (e, t) {
      return a[e] || (a[e] = t || {})
    }
  },
  mPJy(e, t, n) {
    var a = n("cOJA"),
      r = n("MGoG"),
      i = n("vlAc").String
    e.exports =
      !!Object.getOwnPropertySymbols &&
      !r(function () {
        var e = Symbol("symbol detection")
        return !i(e) || !(Object(e) instanceof Symbol) || (!Symbol.sham && a && a < 41)
      })
  },
  MV5a(e, t, n) {
    var a = n("EzAB"),
      r = n("Rim5")
    e.exports = function (e) {
      return a(r(e))
    }
  },
  fuV1(e, t, n) {
    var a = n("Rim5"),
      r = Object
    e.exports = function (e) {
      return r(a(e))
    }
  },
  NuUD(e, t, n) {
    var a = n("z7cn"),
      r = n("dBSE"),
      i = n("vJHk"),
      l = n("Dg3G"),
      s = n("mGId"),
      o = n("eUVA"),
      d = TypeError,
      u = o("toPrimitive")
    e.exports = function (e, t) {
      if (!r(e) || i(e)) return e
      var n,
        o = l(e, u)
      if (o) {
        if ((void 0 === t && (t = "default"), !r((n = a(o, e, t))) || i(n))) return n
        throw new d("Can't convert object to primitive value")
      }
      return (void 0 === t && (t = "number"), s(e, t))
    }
  },
  Quqj(e, t, n) {
    var a = n("NuUD"),
      r = n("vJHk")
    e.exports = function (e) {
      var t = a(e, "string")
      return r(t) ? t : t + ""
    }
  },
  v5Cs(e) {
    var t = String
    e.exports = function (e) {
      try {
        return t(e)
      } catch (e) {
        return "Object"
      }
    }
  },
  JZZs(e, t, n) {
    var a = n("lbJk"),
      r = 0,
      i = Math.random(),
      l = a((1.1).toString)
    e.exports = function (e) {
      return "Symbol(" + (void 0 === e ? "" : e) + ")_" + l(++r + i, 36)
    }
  },
  pyD8(e, t, n) {
    e.exports = n("mPJy") && !Symbol.sham && "symbol" == typeof Symbol.iterator
  },
  Q5Uw(e, t, n) {
    var a = n("ritu"),
      r = n("MGoG")
    e.exports =
      a &&
      r(function () {
        return 42 !== Object.defineProperty(function () {}, "prototype", { value: 42, writable: !1 }).prototype
      })
  },
  eUVA(e, t, n) {
    var a = n("vlAc"),
      r = n("AGIv"),
      i = n("QKnk"),
      l = n("JZZs"),
      s = n("mPJy"),
      o = n("pyD8"),
      d = a.Symbol,
      u = r("wks"),
      c = o ? d.for || d : (d && d.withoutSetter) || l
    e.exports = function (e) {
      return (i(u, e) || (u[e] = s && i(d, e) ? d[e] : c("Symbol." + e)), u[e])
    }
  },
  XChj(e, t, n) {
    let a = (0, n("xvF4").a)({
      name: "arrow-down-line-horizontal-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 2.307861, y: 2.141113, width: 11.383789, height: 11.717773 },
        visualBounds: { x: 2.307861, y: 2.141113, width: 11.383789, height: 11.717773 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.307861, y: 2.141113, width: 11.383789, height: 11.717773 },
        center: { x: 7.999756, y: 7.999999 },
        insets: { top: 2.141113, right: 2.30835, bottom: 2.141114, left: 2.307861 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.999756, y: 7.999999 }, foreground: { x: 7.999756, y: 7.999999 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M13.1625 12.8125c0.2875 0 0.525 0.225 0.525 0.525 0 0.2875-0.2375 0.525-0.525 0.525h-10.325c-0.3 0-0.525-0.2375-0.525-0.525 0-0.3 0.225-0.525 0.525-0.525h10.325z" fill="currentColor"/> <path d="M8 2.1375c0.2875 0 0.525 0.2375 0.525 0.525v6.0625l2.4375-2.425c0.2-0.2125 0.5375-0.2125 0.7375 0 0.2125 0.2 0.2125 0.5375 0 0.7375l-2.975 2.975c-0.4 0.4-1.05 0.4-1.45 0l-2.975-2.975c-0.2125-0.2-0.2125-0.5375 0-0.7375 0.2-0.2125 0.5375-0.2125 0.7375 0l2.4375 2.4375v-6.075c0-0.2875 0.2375-0.525 0.525-0.525z" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { R: a })
  },
  ls28(e, t, n) {
    let a = (0, n("xvF4").a)({
      name: "sparkle-fill-regular-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.182373, y: 1.182617, width: 17.503906, height: 17.503906 },
        visualBounds: { x: 1.182373, y: 1.182617, width: 17.503906, height: 17.503906 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.182373, y: 1.182617, width: 17.503906, height: 17.503906 },
        center: { x: 9.934326, y: 9.93457 },
        insets: { top: 1.182617, right: 1.313721, bottom: 1.313477, left: 1.182373 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 9.934326, y: 9.93457 }, foreground: { x: 9.934326, y: 9.93457 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10 1.1875c0.29688 0 0.78125 0.1875 0.90625 0.6875l0.01563 0.10938 0.0625 0.40625c0.32812 1.98437 1.01562 3.48437 2.04687 4.54687 1.09375 1.125 2.65625 1.85938 4.84375 2.14063 0.64063 0.07812 0.8125 0.65625 0.8125 0.92187 0 0.26563-0.17187 0.84375-0.8125 0.92188-2.14062 0.28125-3.71875 1-4.84375 2.10937-1.10937 1.125-1.82812 2.70313-2.10937 4.84375-0.07813 0.64063-0.65625 0.8125-0.92188 0.8125-0.26562 0-0.84375-0.17187-0.92187-0.8125-0.28125-2.1875-1.01563-3.75-2.15625-4.84375-1.125-1.09375-2.75-1.79687-4.9375-2.10937-0.59375-0.07813-0.79688-0.59375-0.79688-0.92188 0-0.32812 0.20313-0.84375 0.79688-0.92187l0.40625-0.0625c2.03125-0.34375 3.5-1.04688 4.54687-2.07813 1.10938-1.10937 1.82813-2.70312 2.14063-4.95312l0.01562-0.10938c0.125-0.5 0.60938-0.6875 0.90625-0.6875z" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { i: a })
  },
  jYUf(e, t, n) {
    var a = n("V6y6")
    n.d(
      t,
      {},
      {
        f: function (e, t) {
          let n = (0, a.jE)(t)
          n.getQueryState(e.queryKey) || n.prefetchQuery(e)
        },
      },
    )
  },
}
//# sourceMappingURL=916431.4080bc2487.js.map
