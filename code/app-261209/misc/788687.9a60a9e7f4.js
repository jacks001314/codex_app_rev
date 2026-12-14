export const __rspack_esm_ids = [788687]
export const __webpack_modules__ = {
  Wy3Y(e, t, a) {
    function i(e, t, a) {
      return `/members?${new URLSearchParams({ search: t, usage_upgrade_member: e, usage_upgrade_seat: "prolite" === a ? "premium" : a })}`
    }
    a.d(
      t,
      {},
      {
        wK: i,
        ws: function (e, t) {
          let a = e.get("usage_upgrade_member"),
            n = e.get("usage_upgrade_seat"),
            r = e.get("search")
          return !t ||
            e.get("manage_seats") !== t ||
            !a?.endsWith(`__${t}`) ||
            a === `__${t}` ||
            ("default" !== n && "prolite" !== n) ||
            !r ||
            (e.has("tab") && "members" !== e.get("tab")) ||
            ["manage_seats", "usage_upgrade_member", "usage_upgrade_seat", "search", "tab"].some(
              (t) => e.getAll(t).length > 1,
            )
            ? null
            : i(a, r, n)
        },
      },
    )
  },
  IPpC(e, t, a) {
    a.d(t, { Kg: () => l, W2: () => s, in: () => o })
    var i = a("niyd"),
      n = a("AApV")
    function r(e, t) {
      return new Promise((a, i) => {
        if (t.aborted) return void i(t.reason instanceof Error ? t.reason : new DOMException("Aborted", "AbortError"))
        let n = globalThis.setTimeout(() => {
            ;(t.removeEventListener("abort", r), a())
          }, e),
          r = () => {
            ;(globalThis.clearTimeout(n),
              i(t.reason instanceof Error ? t.reason : new DOMException("Aborted", "AbortError")))
          }
        t.addEventListener("abort", r, { once: !0 })
      })
    }
    function s(e, t) {
      let a,
        r,
        s,
        l,
        o = (0, i.c)(9),
        d = (0, n.useRef)(null),
        u = (0, n.useRef)(!1)
      o[0] !== t
        ? ((a = () => {
            u.current || ((u.current = !0), t("shown"))
          }),
          (o[0] = t),
          (o[1] = a))
        : (a = o[1])
      let c = a
      return (
        o[2] !== c || o[3] !== e
          ? ((r = () => {
              let t = d.current
              if (!e || u.current || !t || "u" < typeof IntersectionObserver) return
              let a = !0,
                i = !1,
                n = function () {
                  a && i && "visible" === document.visibilityState && (c(), s())
                },
                r = new IntersectionObserver((e) => {
                  let [t] = e
                  ;((i = t.isIntersecting && t.intersectionRatio > 0), n())
                })
              function s() {
                ;((a = !1), r.disconnect(), document.removeEventListener("visibilitychange", n))
              }
              return (document.addEventListener("visibilitychange", n), r.observe(t), s)
            }),
            (s = [e, c]),
            (o[2] = c),
            (o[3] = e),
            (o[4] = r),
            (o[5] = s))
          : ((r = o[4]), (s = o[5])),
        (0, n.useEffect)(r, s),
        o[6] !== t || o[7] !== c
          ? ((l = {
              buttonRef: d,
              recordClick: function () {
                ;(c(), t("clicked"))
              },
            }),
            (o[6] = t),
            (o[7] = c),
            (o[8] = l))
          : (l = o[8]),
        l
      )
    }
    async function l({ read: e, start: t }, a, i) {
      let n = AbortSignal.any([a, AbortSignal.timeout(3e5)])
      n.throwIfAborted()
      let s = await t(n),
        o = !1
      for (; "pending" === s.status;) {
        ;(await r(2e3, n),
          document.hidden &&
            (await (function (e) {
              return (
                e.throwIfAborted(),
                new Promise((t, a) => {
                  let i = () => {
                      document.hidden ||
                        (document.removeEventListener("visibilitychange", i), e.removeEventListener("abort", n), t())
                    },
                    n = () => {
                      ;(document.removeEventListener("visibilitychange", i), a(e.reason))
                    }
                  ;(document.addEventListener("visibilitychange", i), e.addEventListener("abort", n, { once: !0 }))
                })
              )
            })(n)),
          n.throwIfAborted())
        try {
          s = await e(n)
        } catch (e) {
          if ((n.throwIfAborted(), !i(e))) throw e
          continue
        }
        "available" !== s.status || o || ((o = !0), n.throwIfAborted(), (s = await t(n)))
      }
      return (n.throwIfAborted(), s)
    }
    function o(e, t, a) {
      let i = (0, n.useRef)(null),
        [s, l] = (0, n.useState)("idle")
      return (
        (0, n.useEffect)(
          () => () => {
            i.current && (i.current.abort(), (i.current = null), a(!1))
          },
          [a],
        ),
        {
          status: s,
          suggest: async function () {
            if (i.current) return
            let n = new AbortController()
            ;((i.current = n), l("loading"), a(!0))
            try {
              let a = await (async function (e, t) {
                let a = performance.now()
                try {
                  return await e(t)
                } finally {
                  let e = Math.ceil(a + 6e3 - performance.now())
                  ;(e > 0 && (await r(e, t)), t.throwIfAborted())
                }
              })(e, n.signal)
              n.signal.aborted || l(t(a) > 0 ? "ready" : "empty")
            } catch {
              n.signal.aborted || l("error")
            } finally {
              i.current === n && ((i.current = null), a(!1))
            }
          },
          cancel: function () {
            ;(i.current?.abort(), (i.current = null), l("idle"), a(!1))
          },
        }
      )
    }
  },
  khp7(e, t, a) {
    var i = a("alUj"),
      n = a("niyd"),
      r = a("aqd9")
    a.d(
      t,
      {},
      {
        W: function () {
          let e,
            t = (0, n.c)(1)
          return (
            t[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)("span", {
                  ref: r.d,
                  "aria-hidden": "true",
                  className:
                    "loading-shimmer-mask pointer-events-none absolute start-3 top-1/2 h-2.5 w-1/2 -translate-y-1/2 rounded-full bg-text/10",
                })),
                (t[0] = e))
              : (e = t[0]),
            e
          )
        },
      },
    )
  },
  bD9Y(e, t, a) {
    a.d(t, { U: () => ew, j: () => en })
    var i = a("alUj"),
      n = a("niyd"),
      r = a("NwSQ"),
      s = a("E2yB"),
      l = a("LA5s"),
      o = a("JyQW")
    let d = (0, a("xvF4").a)({
      name: "document-badge-plus-light-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 3.75, y: 2.75, width: 17.798828, height: 20.277344 },
        visualBounds: { x: 3.75, y: 2.75, width: 17.798828, height: 20.277344 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 3.75, y: 2.75, width: 17.798828, height: 20.277344 },
        center: { x: 12.649414, y: 12.888672 },
        insets: { top: 2.75, right: 2.451172, bottom: 0.972656, left: 3.75 },
        anchors: {
          frame: { x: 12, y: 12 },
          ink: { x: 12.649414, y: 12.888672 },
          foreground: { x: 12.649414, y: 12.888672 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M17.79375 15.525c0.4125 0 0.75 0.3375 0.75 0.75v2.25h2.25c0.4125 0 0.75 0.3375 0.75 0.75 0 0.4125-0.3375 0.75-0.75 0.75h-2.25v2.25c0 0.4125-0.3375 0.75-0.75 0.75-0.4125 0-0.75-0.3375-0.75-0.75v-2.25h-2.25c-0.4125 0-0.75-0.3375-0.75-0.75 0-0.4125 0.3375-0.75 0.75-0.75h2.25v-2.25c0-0.4125 0.3375-0.75 0.75-0.75z" fill="currentColor"/> <path d="M14.25 2.75625c0.99375 0 1.95 0.39375 2.6625 1.0875l2.23125 2.25c0.7125 0.69375 1.10625 1.65 1.10625 2.64375v3.2625c0 0.4125-0.3375 0.75-0.75 0.75-0.4125 0-0.75-0.3375-0.75-0.75v-1.74375h-2.75625c-1.51875 0-2.7375-1.2375-2.7375-2.75625v-3.24375h-5.75625c-1.2375 0-2.25 0.99375-2.25 2.25v10.9875c0 1.25625 1.0125 2.25 2.25 2.25h3c0.4125 0 0.75 0.3375 0.75 0.75 0 0.4125-0.3375 0.75-0.75 0.75h-3c-2.0625 0-3.75-1.66875-3.75-3.75v-10.9875c0-2.08125 1.6875-3.75 3.75-3.75h6.75zM14.75625 7.5c0 0.69375 0.5625 1.25625 1.2375 1.25625h2.75625v-0.01875c0-0.6-0.24375-1.1625-0.65625-1.59375l-2.25-2.23125c-0.3-0.3-0.675-0.50625-1.0875-0.6v3.1875z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var u = a("moVF"),
      c = a("Qj3r"),
      m = a("V6y6"),
      p = a("fo2r"),
      f = a("meUz"),
      g = a("AApV"),
      h = a("VsZQ"),
      b = a("Uokk"),
      v = a("H5Qk"),
      y = a("To5n"),
      x = a("SPnB"),
      _ = a("h6fL"),
      w = a("tvcH"),
      M = a("Kwur"),
      j = a("aTcy"),
      A = a("MM0V"),
      S = a("ygO2"),
      I = a("MrQ5"),
      k = a("Ot7V"),
      T = a("HOLv"),
      E = a("bVeK"),
      C = a("RNul"),
      P = a("zLIa"),
      L = a("SGsN"),
      U = a("smwl"),
      R = a("z1SE"),
      N = a("DAA7"),
      W = a("OWtl"),
      O = a("hZax"),
      D = a("eShZ")
    function q(e) {
      return e.isFetchedAfterMount && !e.isFetching && null == e.error ? e.data : void 0
    }
    var $ = a("khp7"),
      z = a("J3fE"),
      B = a("bia9"),
      V = a("sU6O"),
      G = a("otI6"),
      F = a("v2mk")
    function K(e, t) {
      return ("prolite" === e && (t.includeProlite || t.preserveProlite)) ||
        ("usage_based" === e && t.includeUsageBased)
        ? e
        : "default"
    }
    function H({ rows: e, defaultInviteSeatType: t, availablePaidSeatCounts: a }) {
      if (null == a) return [...e]
      let i = "prolite" === t ? "prolite" : "default",
        n = [i, "default" === i ? "prolite" : "default"],
        r = { default: 0, prolite: 0 }
      return e.map((e) => {
        let t = (0, F.E)(e.seatType, "default", "prolite") ? e.seatType : null,
          i = null != t && r[t] < a[t] ? t : n.find((e) => r[e] < a[e])
        return null == i ? e : ((r[i] += 1), e.seatType === i ? e : { ...e, seatType: i })
      })
    }
    function Q(e) {
      let t,
        a,
        r,
        s = (0, n.c)(9),
        { subscription: l, pricing: o, seatType: d } = e,
        u = (0, h.A)()
      l?.billing_period === "yearly" ? (t = "year") : l?.billing_period === "monthly" && (t = "month")
      let c = "business"
      "premium" === d
        ? (c = "business_prolite")
        : l?.non_profit_org_discount_applied === !0 && (c = "business_non_profit")
      let m = null != t && null != o && (0, R.BJ)(l, o) ? o.currency_config[c]?.[t]?.amount : void 0,
        p = l?.billing_currency
      if (null == m || null == p) {
        let e
        return (
          s[0] !== d
            ? ((e =
                "premium" === d
                  ? (0, i.jsx)(b.A, {
                      id: "WorkspaceMembers.seatTypePremiumUsageDescription.moreUsage",
                      defaultMessage: "More usage than Standard",
                    })
                  : null),
              (s[0] = d),
              (s[1] = e))
            : (e = s[1]),
          e
        )
      }
      s[2] !== p || s[3] !== u || s[4] !== m
        ? ((a = u.formatNumber(m, {
            style: "currency",
            currency: p,
            currencyDisplay: "narrowSymbol",
            minimumFractionDigits: 0,
          })),
          (s[2] = p),
          (s[3] = u),
          (s[4] = m),
          (s[5] = a))
        : (a = s[5])
      let f = a
      return (
        s[6] !== f || s[7] !== d
          ? ((r =
              "premium" === d
                ? (0, i.jsx)(b.A, {
                    id: "WorkspaceMembers.seatTypePremiumPriceDescription.moreUsage",
                    defaultMessage: "{price}/month, more usage than Standard",
                    values: { price: f },
                  })
                : (0, i.jsx)(b.A, {
                    id: "WorkspaceMembers.seatTypeStandardPriceDescription",
                    defaultMessage: "{price}/month",
                    values: { price: f },
                  })),
            (s[6] = f),
            (s[7] = d),
            (s[8] = r))
          : (r = s[8]),
        r
      )
    }
    var Y = a("eH3k"),
      Z = a("EOzk"),
      J = a("KxAz"),
      X = a("YyJL"),
      ee = a("MHmn"),
      et = a("rs5B"),
      ea = a("MUcX")
    let ei = {
      member: "standard-user",
      admin: "account-admin",
      owner: "account-owner",
      analytics_viewer: "analytics-viewer",
    }
    function en(e) {
      let t,
        a = (0, n.c)(2)
      return (a[0] !== e ? ((t = (0, i.jsx)(er, { ...e }, e.workspaceId)), (a[0] = e), (a[1] = t)) : (t = a[1]), t)
    }
    function er(e) {
      let t,
        a,
        r,
        s,
        l,
        o,
        d,
        u,
        m,
        h,
        b,
        v,
        y,
        x,
        w,
        j,
        A,
        S,
        I,
        k,
        T,
        E,
        P = (0, n.c)(74),
        L = (0, p.gh)(W.u)
      P[0] !== e.surface || P[1] !== e.workspace || P[2] !== L
        ? ((t = () => (0, ee.p)(L, e.workspace, e.surface)),
          (P[0] = e.surface),
          (P[1] = e.workspace),
          (P[2] = L),
          (P[3] = t))
        : (t = P[3])
      let [R] = (0, g.useState)(t),
        N = (0, g.useRef)(!1)
      ;(P[4] !== R
        ? ((a = () => {
            N.current = !0
            let e = (e) => {
              e.persisted || R.exit()
            }
            return (
              window.addEventListener("pagehide", e),
              () => {
                ;((N.current = !1),
                  window.removeEventListener("pagehide", e),
                  queueMicrotask(() => {
                    N.current || R.exit()
                  }))
              }
            )
          }),
          (r = [R]),
          (P[4] = R),
          (P[5] = a),
          (P[6] = r))
        : ((a = P[5]), (r = P[6])),
        (0, g.useEffect)(a, r))
      let O = e.workspaceId
      P[7] !== O ? ((s = { "ChatGPT-Account-ID": O, [f.zBc]: O }), (P[7] = O), (P[8] = s)) : (s = P[8])
      let D = s,
        { userId: $ } = (0, _.As)()
      P[9] !== O ? ((l = (0, V.BW)(O)), (P[9] = O), (P[10] = l)) : (l = P[10])
      let z = (0, c.I)(l),
        { data: B, isLoading: G } = z
      ;(P[11] !== $ || P[12] !== O
        ? ((o = ["business-onboarding-invite", O, "identity", $]), (P[11] = $), (P[12] = O), (P[13] = o))
        : (o = P[13]),
        P[14] !== D || P[15] !== O
          ? ((d = (e) => {
              let { signal: t } = e
              return M.Request.safeGet("/accounts/{account_id}/identity", {
                additionalHeaders: D,
                signal: t,
                parameters: { path: { account_id: O } },
              })
            }),
            (P[14] = D),
            (P[15] = O),
            (P[16] = d))
          : (d = P[16]),
        P[17] !== o || P[18] !== d
          ? ((u = { queryKey: o, staleTime: 0, queryFn: d }), (P[17] = o), (P[18] = d), (P[19] = u))
          : (u = P[19]))
      let F = (0, c.I)(u)
      P[20] !== O ? ((m = (0, V.FV)(O)), (P[20] = O), (P[21] = m)) : (m = P[21])
      let { data: K } = (0, c.I)(m)
      P[22] !== O ? ((h = (0, U.Ie)(O)), (P[22] = O), (P[23] = h)) : (h = P[23])
      let { data: H } = (0, c.I)(h)
      P[24] !== K ? ((b = (0, et.Y)(K)), (P[24] = K), (P[25] = b)) : (b = P[25])
      let Q = null != b
      P[26] !== O ? ((v = (0, V.ai)(O)), (P[26] = O), (P[27] = v)) : (v = P[27])
      let Y = null == e.onSubmissionStarted || Q
      P[28] !== v || P[29] !== Y
        ? ((y = { ...v, staleTime: 0, enabled: Y }), (P[28] = v), (P[29] = Y), (P[30] = y))
        : (y = P[30])
      let { data: Z } = (0, c.I)(y)
      ;(P[31] !== O ? ((x = ["business-onboarding-invite", O, "users"]), (P[31] = O), (P[32] = x)) : (x = P[32]),
        P[33] !== D || P[34] !== O
          ? ((w = async (e) => {
              let { signal: t } = e,
                a = await M.Request.safeGet("/accounts/{account_id}/users", {
                  additionalHeaders: D,
                  signal: t,
                  parameters: { path: { account_id: O }, query: { offset: 0, limit: 100, query: "" } },
                })
              if (null == a.total) throw Error("Expected a counted workspace users response")
              return a
            }),
            (P[33] = D),
            (P[34] = O),
            (P[35] = w))
          : (w = P[35]),
        P[36] !== Q || P[37] !== x || P[38] !== w
          ? ((j = { queryKey: x, enabled: Q, staleTime: 0, queryFn: w }),
            (P[36] = Q),
            (P[37] = x),
            (P[38] = w),
            (P[39] = j))
          : (j = P[39]))
      let { data: J } = (0, c.I)(j)
      ;(P[40] !== e.workspace || P[41] !== G || P[42] !== H || P[43] !== R
        ? ((A = () => {
            G || R.updateContext(e.workspace, H)
          }),
          (S = [R, e.workspace, H, G]),
          (P[40] = e.workspace),
          (P[41] = G),
          (P[42] = H),
          (P[43] = R),
          (P[44] = A),
          (P[45] = S))
        : ((A = P[44]), (S = P[45])),
        (0, g.useEffect)(A, S),
        P[46] !== e || P[47] !== G || P[48] !== R
          ? ((I = () => {
              ;(G || R.interaction({ action: "skip_clicked" }), R.cancel(), e.onCancel())
            }),
            (P[46] = e),
            (P[47] = G),
            (P[48] = R),
            (P[49] = I))
          : (I = P[49]))
      let X = I
      if (G) {
        let t,
          a,
          n = e.layout
        return (
          P[50] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, i.jsx)("div", {
                className: "flex min-h-48 items-center justify-center",
                children: (0, i.jsx)(C.y, { className: "size-6 text-tertiary" }),
              })),
              (P[50] = t))
            : (t = P[50]),
          P[51] !== n || P[52] !== X || P[53] !== e.header || P[54] !== e.profileDialog
            ? ((a = (0, i.jsx)(n, {
                header: e.header,
                profileDialog: e.profileDialog,
                content: t,
                busy: !1,
                canSubmit: !1,
                onSubmit: void 0,
                onCancel: X,
              })),
              (P[51] = n),
              (P[52] = X),
              (P[53] = e.header),
              (P[54] = e.profileDialog),
              (P[55] = a))
            : (a = P[55]),
          a
        )
      }
      let ea = F.data
      return (
        P[56] !== F || P[57] !== z || P[58] !== O
          ? ((k = (function (e, t, a) {
              let i = q(t)
              if (i?.workspace_id !== e || "boolean" != typeof i.allow_external_domain_invites) return
              if (i.allow_external_domain_invites) return { allowExternal: !0 }
              let n = q(a)
              return {
                allowExternal: !1,
                verifiedDomains: (n?.workspace_verified_domains ?? n?.domains)
                  ?.filter((e) => "verified" === e.status)
                  .map((e) => e.hostname),
              }
            })(O, z, F)),
            (P[56] = F),
            (P[57] = z),
            (P[58] = O),
            (P[59] = k))
          : (k = P[59]),
        P[60] !== Q || P[61] !== F.data || P[62] !== Z || P[63] !== B || P[64] !== H || P[65] !== k || P[66] !== J
          ? ((T = {
              settings: B,
              identity: ea,
              completionPolicy: k,
              subscription: H,
              invites: Z,
              users: J,
              hasTrial: Q,
            }),
            (P[60] = Q),
            (P[61] = F.data),
            (P[62] = Z),
            (P[63] = B),
            (P[64] = H),
            (P[65] = k),
            (P[66] = J),
            (P[67] = T))
          : (T = P[67]),
        P[68] !== X || P[69] !== e || P[70] !== T || P[71] !== R || P[72] !== O
          ? ((E = (0, i.jsx)(es, { ...e, onCancel: X, telemetry: R, workspaceId: O, data: T })),
            (P[68] = X),
            (P[69] = e),
            (P[70] = T),
            (P[71] = R),
            (P[72] = O),
            (P[73] = E))
          : (E = P[73]),
        E
      )
    }
    function es(e) {
      let t,
        a,
        l,
        f,
        v,
        M,
        C,
        P,
        q,
        $,
        V,
        ee,
        et,
        en,
        er,
        es,
        ew,
        ej,
        eA,
        eS,
        eI,
        ek,
        eT,
        eE,
        eC,
        eP,
        eL,
        eU,
        eR,
        eN,
        eW,
        eO,
        eD = (0, n.c)(145),
        {
          fixedRole: eq,
          ownerSetupInvite: e$,
          surface: ez,
          onSuggest: eB,
          workspace: eV,
          workspaceId: eG,
          emailAttribution: eF,
          maxInvites: eK,
          availablePaidSeatCounts: eH,
          billingLinkOpenTarget: eQ,
          allowAdminConsoleBillingRedirect: eY,
          onCancel: eZ,
          onSuccess: eJ,
          onSubmissionStarted: eX,
          onSubmissionSettled: e0,
          emailFormVisible: e1,
          layout: e2,
          profileDialog: e5,
          header: e3,
          data: e7,
          telemetry: e4,
        } = e,
        e6 = void 0 === e1 || e1,
        e8 = void 0 !== e5 && e5,
        e9 = (0, p.gh)(W.u),
        te = (0, h.A)(),
        tt = (0, m.jE)(),
        { accountId: ta, userId: ti, email: tn } = (0, _.As)(),
        tr = (0, z.p9)(eG, eV.account.plan_type),
        ts = e6 && tr.eligible ? ti : null
      eD[0] !== ta || eD[1] !== ts
        ? ((t = { accountId: ta, userId: ts }), (eD[0] = ta), (eD[1] = ts), (eD[2] = t))
        : (t = eD[2])
      let { data: tl } = (0, p._U)(w.km, t),
        [to] = (0, y.ok)()
      eD[3] !== to ? ((a = (0, r.Gm)(j.E_, to)), (eD[3] = to), (eD[4] = a)) : (a = eD[4])
      let td = a,
        tu = (0, O.Fj)("3528236309"),
        tc = "account-owner" === eV.account.account_user_role,
        tm = tc || "account-admin" === eV.account.account_user_role,
        tp = "free_workspace" === eV.account.plan_type
      eD[5] !== tn || eD[6] !== tp
        ? ((l = tp && null != tn && s.WL.test(tn.trim()) ? tn.trim().split("@")[1]?.toLowerCase() : void 0),
          (eD[5] = tn),
          (eD[6] = tp),
          (eD[7] = l))
        : (l = eD[7])
      let tf = l,
        tg = null != eq || (!e8 && !tp && tc),
        th = eq ?? (!e8 && tp && tc ? "owner" : "member"),
        tb = !0 === eV.account.is_usage_based_seat_enabled,
        tv = tb && null == eH,
        ty = !!eV.entitlement.has_active_subscription && !!eV.account.subscription_seat_pools_enabled,
        tx = tc && (tb || ty),
        t_ = (0, O.AS)()
      ;(eD[8] !== t_ ? ((f = (e) => (0, O.XM)(t_, "3768341700").get(e, !1)), (eD[8] = t_), (eD[9] = f)) : (f = eD[9]),
        eD[10] !== e7.subscription || eD[11] !== f || eD[12] !== eG
          ? ((v = (0, R.gN)(eG, e7.subscription, f, 4e3)),
            (eD[10] = e7.subscription),
            (eD[11] = f),
            (eD[12] = eG),
            (eD[13] = v))
          : (v = eD[13]),
        eD[14] !== e7.subscription || eD[15] !== ty || eD[16] !== tx
          ? ((M = tx && ty && null != (0, R.hh)(e7.subscription)),
            (eD[14] = e7.subscription),
            (eD[15] = ty),
            (eD[16] = tx),
            (eD[17] = M))
          : (M = eD[17]),
        eD[18] !== v || eD[19] !== M
          ? ((C = { ...v, staleTime: 3e4, enabled: M }), (eD[18] = v), (eD[19] = M), (eD[20] = C))
          : (C = eD[20]))
      let tw = (0, c.I)(C),
        tM = e7.settings?.default_seat_type
      eD[21] !== eH || eD[22] !== ty || eD[23] !== tM || eD[24] !== tb
        ? ((P = (function ({
            defaultInviteSeatTypeOverride: e,
            workspaceDefaultSeatType: t,
            isUsageBasedSeatEnabled: a,
            isPremiumSeatEnabled: i = !1,
            availablePaidSeatCounts: n,
          }) {
            let r =
              a || i || null != n
                ? K(e ?? t, { includeUsageBased: a, includeProlite: i, preserveProlite: null != n })
                : "default"
            if (null == n) return r
            let s = "prolite" === r ? "prolite" : "default",
              l = "default" === s ? "prolite" : "default"
            return n[s] > 0 || n[l] <= 0 ? s : l
          })({
            workspaceDefaultSeatType: tM,
            isUsageBasedSeatEnabled: tb,
            isPremiumSeatEnabled: ty,
            availablePaidSeatCounts: eH,
          })),
          (eD[21] = eH),
          (eD[22] = ty),
          (eD[23] = tM),
          (eD[24] = tb),
          (eD[25] = P))
        : (P = eD[25])
      let tj = P
      eD[26] !== tu || eD[27] !== tc
        ? ((q = tc
            ? ["member", ...(tu.get("can_see_analytics_viewer_role", !1) ? ["analytics_viewer"] : []), "admin", "owner"]
            : ["member"]),
          (eD[26] = tu),
          (eD[27] = tc),
          (eD[28] = q))
        : (q = eD[28])
      let tA = q,
        tS = null == eq || (tA.includes(eq) && (!tp || eq === (tc ? "owner" : "member")))
      eD[29] !== th || eD[30] !== tj || eD[31] !== eK || eD[32] !== e8
        ? (($ = () =>
            Array.from({ length: Math.min(e8 ? 3 : 1, eK ?? 1 / 0) }, () => ({
              id: crypto.randomUUID(),
              email: "",
              role: th,
              seatType: tj,
            }))),
          (eD[29] = th),
          (eD[30] = tj),
          (eD[31] = eK),
          (eD[32] = e8),
          (eD[33] = $))
        : ($ = eD[33])
      let [tI, tk] = (0, g.useState)($),
        [tT, tE] = (0, g.useState)(!1),
        [tC, tP] = (0, g.useState)(""),
        [tL, tU] = (0, g.useState)(!1),
        [tR, tN] = (0, g.useState)(!1),
        [tW, tO] = (0, g.useState)(null),
        [tD, tq] = (0, g.useState)(!1),
        t$ = (0, g.useRef)(null),
        tz = (0, g.useRef)(!0),
        tB = (0, g.useRef)(!1)
      ;(eD[34] === Symbol.for("react.memo_cache_sentinel")
        ? ((V = () => (
            (tz.current = !0),
            () => {
              tz.current = !1
            }
          )),
          (ee = []),
          (eD[34] = V),
          (eD[35] = ee))
        : ((V = eD[34]), (ee = eD[35])),
        (0, g.useEffect)(V, ee))
      let [tV, tG] = (0, g.useState)(!1),
        [tF, tK] = (0, g.useState)(!1),
        tH = tL || tR || tV,
        tQ = tI.filter(ey),
        tY = (e7.identity?.workspace_verified_domains ?? e7.identity?.domains)?.filter(ev),
        tZ = tl?.email ?? tn,
        tJ = tl?.email_domain_type
      eD[36] !== e7.completionPolicy || eD[37] !== tZ || eD[38] !== tJ
        ? ((et = (0, s.ob)(tZ, tJ, e7.completionPolicy)),
          (eD[36] = e7.completionPolicy),
          (eD[37] = tZ),
          (eD[38] = tJ),
          (eD[39] = et))
        : (et = eD[39])
      let tX = et
      ;(0, z.nU)(eG, e6 && tr.eligible && null != tX)
      let t0 = tr.treatment ? tX : void 0,
        t1 =
          e7.identity?.allow_external_domain_invites === !1 && null != tY && tY.length > 0
            ? tQ
                .filter((e) => !tY.some((t) => e.email.trim().toLowerCase().endsWith(`@${t.hostname.toLowerCase()}`)))
                .map(eb)
            : []
      eD[40] !== e7.hasTrial ||
      eD[41] !== e7.invites?.items ||
      eD[42] !== e7.invites?.items.flatMap ||
      eD[43] !== e7.subscription ||
      eD[44] !== e7.users?.items ||
      eD[45] !== e7.users?.items.flatMap ||
      eD[46] !== tI
        ? ((er = e7.invites?.items.flatMap(eh) ?? []),
          (en = e7.users?.items.flatMap(eg) ?? []),
          (es =
            e7.hasTrial &&
            (function (e, t, a, i) {
              if (null == t || t.seats_entitled > 10) return !1
              let n = new Set(a.map((e) => e.trim().toLowerCase())),
                r = new Set(e.map((e) => e.email.trim().toLowerCase()).filter((e) => e.length > 0 && !n.has(e)))
              return Math.max(0, t.seats_in_use) + i + r.size > 10
            })(tI, e7.subscription, [...er, ...en], er.length)),
          (eD[40] = e7.hasTrial),
          (eD[41] = e7.invites?.items),
          (eD[42] = e7.invites?.items.flatMap),
          (eD[43] = e7.subscription),
          (eD[44] = e7.users?.items),
          (eD[45] = e7.users?.items.flatMap),
          (eD[46] = tI),
          (eD[47] = en),
          (eD[48] = er),
          (eD[49] = es))
        : ((en = eD[47]), (er = eD[48]), (es = eD[49]))
      let t2 = es,
        t5 = eY && ((tD && tc) || (t2 && tm)) ? eG : null
      eD[50] !== td || eD[51] !== t5
        ? ((ew = { legacyUrl: td, accountId: t5 }), (eD[50] = td), (eD[51] = t5), (eD[52] = ew))
        : (ew = eD[52])
      let t3 = (0, p._U)(N.MR, ew),
        t7 = t3 ?? td
      eD[53] === Symbol.for("react.memo_cache_sentinel")
        ? ((ej = { member: eM.member, admin: eM.admin, owner: eM.owner, analytics_viewer: eM.analyticsViewer }),
          (eD[53] = ej))
        : (ej = eD[53])
      let t4 = ej,
        t6 = ["default", ...(ty || tI.some(ef) ? ["prolite"] : []), ...(tv ? ["usage_based"] : [])],
        t8 = ty ? eM.standard : eM.chatgpt
      eD[54] !== t8
        ? ((eA = { default: t8, prolite: eM.premium, usage_based: eM.codex }), (eD[54] = t8), (eD[55] = eA))
        : (eA = eD[55])
      let t9 = eA
      eD[56] !== eH || eD[57] !== tj || eD[58] !== te || eD[59] !== eK || eD[60] !== e9
        ? ((eS = function (e) {
            let t = (function (e, t) {
              if (null == t) return e
              let a = new Set()
              return e
                .filter((e) => {
                  let t = e.email.trim().toLowerCase()
                  return !a.has(t) && (a.add(t), !0)
                })
                .slice(0, t)
            })(e, eK)
            return (
              null != eK &&
                new Set(e.map(ep)).size > eK &&
                e9.get(L.Id).warning(te.formatMessage(eM.inviteLimit, { maxInvites: eK })),
              tk(H({ rows: t, defaultInviteSeatType: tj, availablePaidSeatCounts: eH })),
              t
            )
          }),
          (eD[56] = eH),
          (eD[57] = tj),
          (eD[58] = te),
          (eD[59] = eK),
          (eD[60] = e9),
          (eD[61] = eS))
        : (eS = eD[61])
      let ae = eS
      eD[62] !== tT || eD[63] !== th || eD[64] !== tj || eD[65] !== eK || eD[66] !== e4
        ? ((eI = function (e) {
            ;(tk((t) => {
              let a = t.filter((t) => t.id !== e)
              return tT || 0 !== a.length || 0 === eK
                ? a
                : [{ id: crypto.randomUUID(), email: "", role: th, seatType: tj }]
            }),
              e4.interaction({ action: "email_removed" }))
          }),
          (eD[62] = tT),
          (eD[63] = th),
          (eD[64] = tj),
          (eD[65] = eK),
          (eD[66] = e4),
          (eD[67] = eI))
        : (eI = eD[67])
      let at = eI
      eD[68] !== th || eD[69] !== tj || eD[70] !== eK || eD[71] !== ae || eD[72] !== tI || eD[73] !== e4
        ? ((ek = function (e, t) {
            let a = e
                .split(/[\s,]+/)
                .map(em)
                .filter(ec),
              i = (e) => (null == eK ? e : e.trim().toLowerCase()),
              n = new Set(tI.map((e) => i(e.email))),
              r = a
                .filter((e) => {
                  let t = i(e)
                  return !n.has(t) && (n.add(t), !0)
                })
                .map((e) => ({ id: crypto.randomUUID(), email: e, role: th, seatType: tj }))
            ;(ae([...tI, ...r]),
              tP(""),
              void 0 !== t &&
                t &&
                e4.interaction({
                  action: "emails_added",
                  count: a.length,
                  source: "CHATGPT_WORKSPACE_INVITE_EMAIL_INPUT_SOURCE_MANUAL",
                }))
          }),
          (eD[68] = th),
          (eD[69] = tj),
          (eD[70] = eK),
          (eD[71] = ae),
          (eD[72] = tI),
          (eD[73] = e4),
          (eD[74] = ek))
        : (ek = eD[74])
      let aa = ek
      eD[75] !== th ||
      eD[76] !== tj ||
      eD[77] !== eq ||
      eD[78] !== te ||
      eD[79] !== ae ||
      eD[80] !== tA ||
      eD[81] !== e9 ||
      eD[82] !== e4
        ? ((eT = async function (e) {
            if ("owner" !== eq && tz.current && !tB.current) {
              if (e.size > 0x1900000)
                return void e9
                  .get(L.Id)
                  .danger(te.formatMessage(eM.fileTooLarge, { maxSize: "25MB" }), {
                    errorAnalytics: { toastId: "csv_upload_too_large" },
                  })
              if ("text/csv" !== e.type)
                return void e9
                  .get(L.Id)
                  .danger(te.formatMessage(eM.fileType), { errorAnalytics: { toastId: "csv_upload" } })
              ;((tB.current = !0),
                tN(!0),
                tO(null),
                await e
                  .text()
                  .then((e) => {
                    let t = (function (e, t, a, i) {
                      let n = (0, G.parse)(e, {
                          bom: !0,
                          cast(e, { quoting: t }) {
                            let a = e.trim()
                            return t ? a : a.replace(/^'(.*)'$/, "$1").trim()
                          },
                          record_delimiter: ["\r\n", "\n", "\r"],
                          relax_column_count: !0,
                          relax_quotes: !0,
                          skip_empty_lines: !0,
                          trim: !0,
                        }),
                        r = [],
                        l = new Set()
                      for (let [e = "", o = "", d = ""] of n) {
                        if (!s.WL.test(e) || l.has(e)) continue
                        l.add(e)
                        let n = o.toLowerCase().replace(/[- ]/g, "_"),
                          u = d.toLowerCase().replace(/[- ]/g, "_"),
                          c = i
                        ;((0, F.E)(u, "codex", "usage_based")
                          ? (c = "usage_based")
                          : (0, F.E)(u, "premium", "prolite")
                            ? (c = "prolite")
                            : ["chatgpt", "default", "standard"].includes(u) && (c = "default"),
                          r.push({ id: crypto.randomUUID(), email: e, role: t.find((e) => e === n) ?? a, seatType: c }))
                      }
                      return r
                    })(e, null == eq ? tA : [eq], th, tj)
                    if (!tz.current) return
                    let a = ae(t)
                    ;(tE(!0),
                      e4.interaction({
                        action: "emails_added",
                        count: a.length,
                        source: "CHATGPT_WORKSPACE_INVITE_EMAIL_INPUT_SOURCE_BULK",
                      }))
                  })
                  .catch(() => {
                    tz.current && tO(te.formatMessage(eM.fileReadError))
                  })
                  .finally(() => {
                    ;((tB.current = !1), tz.current && tN(!1))
                  }))
            }
          }),
          (eD[75] = th),
          (eD[76] = tj),
          (eD[77] = eq),
          (eD[78] = te),
          (eD[79] = ae),
          (eD[80] = tA),
          (eD[81] = e9),
          (eD[82] = e4),
          (eD[83] = eT))
        : (eT = eD[83])
      let ai = eT,
        an = async function () {
          if (
            !tS ||
            !tz.current ||
            e9.get(x.PO).authenticatedAccountId !== eG ||
            tB.current ||
            tL ||
            tR ||
            0 === tQ.length ||
            t1.length > 0 ||
            t2
          )
            return
          ;((tB.current = !0), tU(!0), tO(null), tq(!1))
          let e = tQ
              .slice(0, eK ?? void 0)
              .map((e) => ({
                ...e,
                email: e.email.trim(),
                role: tg && null == eq ? e.role : th,
                seatType:
                  tx || null != eH
                    ? K(e.seatType, { includeUsageBased: tv, includeProlite: ty, preserveProlite: null != eH })
                    : tj,
              })),
            t = crypto.randomUUID()
          if (null != eX) {
            let e = e9.get(x.PO).authenticatedUserId,
              a = () => {
                let t = e9.get(x.PO)
                return tz.current && t.authenticatedAccountId === eG && t.authenticatedUserId === e
              }
            if ((await eX(t, a), !a())) {
              ;((tB.current = !1), tz.current && tU(!1))
              return
            }
          }
          let a = e4.start(e)
          e4.interaction({ action: "send_clicked" })
          let i = new Map()
          for (let t of e) {
            let e = ei[t.role],
              a = `${e}:${t.seatType}`,
              n = i.get(a)
            n ? n.emails.push(t.email) : i.set(a, { emails: [t.email], role: e, seatType: t.seatType })
          }
          let n = 0,
            r = 0,
            s = !1,
            l = !1,
            o = []
          await (async () => {
            for (let e of await Promise.allSettled(
              [...i.values()].flatMap((e) => {
                let i = [],
                  n = Math.max(5, Math.round(e.emails.length / 10))
                for (let t = 0; t < e.emails.length; t += n) i.push(e.emails.slice(t, t + n))
                return i.map((i) => {
                  let n = (0, Y.k)(
                    eG,
                    {
                      email_addresses: i,
                      role: e.role,
                      seat_type: e.seatType,
                      flow_id: a.flowId,
                      submission_id: t,
                      resend_emails: !0,
                      ...eF,
                    },
                    e$ ? "owner_setup" : void 0,
                  )
                  return (
                    null != e0 &&
                      n.then(
                        (t) => {
                          let { account_invites: a, errored_emails: i } = t
                          return e0(a ?? [], e.seatType, i?.map(eu))
                        },
                        () => e0([], e.seatType, i),
                      ),
                    n
                  )
                })
              }),
            )) {
              if ("rejected" === e.status) {
                ;((s = !0), e.reason instanceof D.FetchError && (0, Y.n)(e.reason) && (l = !0))
                continue
              }
              for (let t of ((n += e.value.account_invites?.length ?? 0),
              (r += e.value.already_member_emails?.length ?? 0),
              e.value.errored_emails ?? []))
                o.push(`${t.email_address}: ${t.error}`)
            }
            if ((a.finish(n, !s, r, s && !l ? void 0 : l), tz.current)) {
              if (
                (n > 0 &&
                  (e9
                    .get(L.Id)
                    .success(te.formatMessage(B.t.success, { count: n, workspaceName: eV.account.name ?? "" })),
                  setTimeout(() => {
                    ;(tt.invalidateQueries({ queryKey: ["business-onboarding-invite", eG] }),
                      tt.invalidateQueries({ queryKey: (0, U.Ie)(eG).queryKey }))
                  }, 1e3)),
                r > 0 &&
                  e9
                    .get(L.Id)
                    .info(
                      te.formatMessage(
                        {
                          id: "codex.business-onboarding.invite.toast.already_member",
                          defaultMessage:
                            "{count, plural, one {Already a member \u2014 no invitation sent} other {# people are already members \u2014 no invitations sent}}",
                        },
                        { count: r },
                      ),
                    ),
                o.length > 0 &&
                  e9
                    .get(L.Id)
                    .danger(te.formatMessage(eM.failure, { emailsStr: o.join(", ") }), {
                      errorAnalytics: { toastId: "admin_invite" },
                    }),
                s)
              )
                return void (l ? tq(!0) : tO(te.formatMessage(eM.sendError)))
              eJ()
            }
          })().finally(() => {
            ;((tB.current = !1), tz.current && tU(!1))
          })
        }
      eD[84] !== tT || eD[85] !== tH || eD[86] !== eq || eD[87] !== e8 || eD[88] !== tR || eD[89] !== e4
        ? ((eE =
            "owner" === eq
              ? null
              : (0, i.jsx)(o.m, {
                  content: (0, i.jsx)(b.A, { ...eM.uploadTooltip }),
                  side: "top",
                  maxWidth: 280,
                  openDelay: 200,
                  children: (0, i.jsxs)(S.$, {
                    type: "button",
                    color: e8 ? "ghost" : "outlineSurface",
                    className: e8 ? ea.A.Upload : void 0,
                    disabled: tH,
                    loading: tR,
                    onClick: () => {
                      ;(e4.interaction({ action: "upload_clicked" }), t$.current?.click())
                    },
                    children: [(0, i.jsx)(T.I, { asset: d }), (0, i.jsx)(b.A, { ...(tT ? eM.reupload : eM.upload) })],
                  }),
                })),
          (eD[84] = tT),
          (eD[85] = tH),
          (eD[86] = eq),
          (eD[87] = e8),
          (eD[88] = tR),
          (eD[89] = e4),
          (eD[90] = eE))
        : (eE = eD[90])
      let ar = eE,
        as = tF ? tQ.length : void 0,
        al = e8 ? (ar ?? void 0) : void 0,
        ao = tS && !tH && tQ.length > 0 && 0 === t1.length && !t2,
        ad = () => void an(),
        au =
          null != eB &&
          (0, i.jsx)(X.F, {
            entryPoint: (0, z.i)(ez).link,
            onSuggest: eB,
            suggestedCount: tI.filter(ed).length,
            disabled: tL || tR || tQ.length > 0,
            onPendingChange: tG,
            onSuggestions: (e) => {
              let t = (0, Z.I)(e, [tn, ...er, ...en], eK)
              return (
                t.length > 0
                  ? (ae(t.map((e) => ({ id: crypto.randomUUID(), email: e, role: th, seatType: tj, suggested: !0 }))),
                    tK(!0))
                  : tk(eo),
                t.length
              )
            },
          })
      ;(eD[91] !== tH || eD[92] !== eq || eD[93] !== ai
        ? ((eC =
            "owner" !== eq &&
            (0, i.jsx)("input", {
              ref: t$,
              type: "file",
              accept: ".csv,text/csv",
              className: "hidden",
              disabled: tH,
              onChange: (e) => {
                let t = e.target.files?.[0]
                ;((e.target.value = ""), t && ai(t))
              },
            })),
          (eD[91] = tH),
          (eD[92] = eq),
          (eD[93] = ai),
          (eD[94] = eC))
        : (eC = eD[94]),
        eD[95] !== tW
          ? ((eP = tW && (0, i.jsx)(A.l, { type: "error", content: tW })), (eD[95] = tW), (eD[96] = eP))
          : (eP = eD[96]),
        eD[97] !== t3 || eD[98] !== t7 || eD[99] !== eQ || eD[100] !== tc || eD[101] !== tD
          ? ((eL =
              tD &&
              (0, i.jsx)(A.l, {
                type: "error",
                content: tc
                  ? (0, i.jsx)(b.A, {
                      id: "codex.businessOnboarding.invitePaymentRequired.owner",
                      defaultMessage:
                        "Invitations couldn't be sent because your workspace has an unpaid subscription. Update your payment details, then try sending the invitations again.",
                    })
                  : (0, i.jsx)(b.A, {
                      id: "codex.businessOnboarding.invitePaymentRequired.member",
                      defaultMessage:
                        "Invitations couldn't be sent because your workspace has an unpaid subscription. Ask a workspace owner to update the payment details, then try again.",
                    }),
                customCtas: tc
                  ? (0, i.jsx)(S.z, {
                      href: t7,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      onClick: (e) =>
                        (0, k.PQ)({
                          event: e,
                          href: t7,
                          disposition: "new-tab",
                          openTarget: null == t3 ? eQ : "external-browser",
                          initiator: "open_in_browser_bridge",
                        }),
                      children: (0, i.jsx)(b.A, {
                        id: "codex.businessOnboarding.invitePaymentRequired.updatePayment",
                        defaultMessage: "Update payment",
                      }),
                    })
                  : void 0,
              })),
            (eD[97] = t3),
            (eD[98] = t7),
            (eD[99] = eQ),
            (eD[100] = tc),
            (eD[101] = tD),
            (eD[102] = eL))
          : (eL = eD[102]))
      let ac =
        t1.length > 0 &&
        (0, i.jsx)(A.l, {
          type: "error",
          content: (0, i.jsxs)(i.Fragment, {
            children: [
              (0, i.jsx)(b.A, { ...eM.externalDescription }),
              (0, i.jsx)("p", { className: "break-words select-text", children: t1.join(", ") }),
              (0, i.jsx)(b.A, { ...eM.externalResolution }),
            ],
          }),
        })
      ;(eD[103] !== t7 || eD[104] !== tm || eD[105] !== t2
        ? ((eU =
            t2 &&
            (0, i.jsx)(A.l, {
              type: "warning",
              title: (0, i.jsx)(b.A, { ...eM.trialTitle }),
              content: (0, i.jsx)(b.A, { ...(tm ? eM.trialLimit : eM.trialAskAdmin) }),
              customCtas: tm
                ? (0, i.jsx)("a", {
                    href: t7,
                    className:
                      "inline-flex h-9 shrink-0 cursor-interaction items-center justify-center rounded-full bg-primary-solid px-4 text-sm font-semibold text-primary-solid hover:opacity-90",
                    onClick: (e) =>
                      (0, k.PQ)({
                        event: e,
                        href: t7,
                        disposition: "current-tab",
                        openTarget: "external-browser",
                        initiator: "open_in_browser_bridge",
                      }),
                    children: (0, i.jsx)(b.A, { ...eM.upgrade }),
                  })
                : void 0,
            })),
          (eD[103] = t7),
          (eD[104] = tm),
          (eD[105] = t2),
          (eD[106] = eU))
        : (eU = eD[106]),
        eD[107] !== aa ||
        eD[108] !== tC ||
        eD[109] !== tT ||
        eD[110] !== tH ||
        eD[111] !== te ||
        eD[112] !== e8 ||
        eD[113] !== at ||
        eD[114] !== tI ||
        eD[115] !== ar
          ? ((eR =
              tT &&
              (0, i.jsxs)(i.Fragment, {
                children: [
                  !e8 && (0, i.jsx)("div", { className: "flex justify-end", children: ar }),
                  (0, i.jsxs)("div", {
                    className:
                      "flex h-48 min-h-48 flex-wrap content-start items-start overflow-auto rounded-lg border border-default bg-surface p-2 text-sm focus-within:border-ring",
                    children: [
                      tI.map((e) => (0, i.jsx)(e_, { email: e.email, disabled: tH, onRemove: () => at(e.id) }, e.id)),
                      (0, i.jsx)("input", {
                        "aria-label": te.formatMessage(eM.addEmails),
                        "aria-invalid": tI.some(el) || void 0,
                        className:
                          "h-8 min-w-20 flex-1 border-0 bg-transparent px-2 text-sm text-secondary outline-none placeholder:text-tertiary focus:ring-0",
                        name: "add-member-emails",
                        placeholder: 0 === tI.length ? te.formatMessage(eM.csvPlaceholder) : void 0,
                        value: tC,
                        disabled: tH,
                        onChange: (e) => tP(e.target.value),
                        onBlur: () => {
                          tC.trim() && aa(tC)
                        },
                        onKeyDown: (e) => {
                          if (!e.nativeEvent.isComposing) {
                            if (0 === tC.length && "Backspace" === e.key) {
                              let e = tI.at(-1)
                              null != e && at(e.id)
                              return
                            }
                            tC.length > 0 && ["Enter", ",", " "].includes(e.key) && (e.preventDefault(), aa(tC, !0))
                          }
                        },
                      }),
                    ],
                  }),
                ],
              })),
            (eD[107] = aa),
            (eD[108] = tC),
            (eD[109] = tT),
            (eD[110] = tH),
            (eD[111] = te),
            (eD[112] = e8),
            (eD[113] = at),
            (eD[114] = tI),
            (eD[115] = ar),
            (eD[116] = eR))
          : (eR = eD[116]),
        eD[117] !== t0 ||
        eD[118] !== tH ||
        eD[119] !== eq ||
        eD[120] !== tf ||
        eD[121] !== tI[0]?.email ||
        eD[122] !== e4
          ? ((eN =
              "owner" === eq &&
              (0, i.jsx)(ex, {
                findingSuggestions: !1,
                email: tI[0]?.email ?? "",
                duplicate: !1,
                disabled: tH,
                inviteDomain: tf,
                completionDomain: t0,
                onCompletionAccepted: e4.domainCompletionAccepted,
                onDomainMismatch: () => e4.domainMismatch(),
                onChange: (e) => tk((t) => t.map((t) => ({ ...t, email: e }))),
              })),
            (eD[117] = t0),
            (eD[118] = tH),
            (eD[119] = eq),
            (eD[120] = tf),
            (eD[121] = tI[0]?.email),
            (eD[122] = e4),
            (eD[123] = eN))
          : (eN = eD[123]))
      let am =
        "owner" !== eq &&
        !tT &&
        (0, i.jsxs)(i.Fragment, {
          children: [
            (0, i.jsx)(J.P, {
              className: e8 ? ea.A.Rows : "overflow-x-auto",
              pending: tV,
              rowCount: tI.length,
              children: (0, i.jsxs)("table", {
                className: "w-full table-fixed border-separate border-spacing-0 text-start text-base",
                children: [
                  (0, i.jsxs)("colgroup", {
                    children: [
                      (0, i.jsx)("col", {}),
                      tg && (0, i.jsx)("col", { className: "w-32" }),
                      tx && (0, i.jsx)("col", { className: "w-36" }),
                      (0, i.jsx)("col", { className: "w-12" }),
                    ],
                  }),
                  (0, i.jsx)("thead", {
                    className: e8 ? "sr-only" : void 0,
                    children: (0, i.jsxs)("tr", {
                      children: [
                        (0, i.jsx)("th", {
                          className: "border-b-[0.5px] border-default py-2 pe-4 text-start font-semibold",
                          children: (0, i.jsx)(b.A, { ...B.Q.email }),
                        }),
                        tg &&
                          (0, i.jsx)("th", {
                            className: "border-b-[0.5px] border-default py-2 ps-3 pe-4 text-start font-semibold",
                            children: (0, i.jsx)(b.A, { ...B.Q.role }),
                          }),
                        tx &&
                          (0, i.jsx)("th", {
                            className: "border-b-[0.5px] border-default py-2 ps-3 pe-4 text-start font-semibold",
                            children: (0, i.jsx)(b.A, { ...B.Q.seatType }),
                          }),
                        (0, i.jsx)("th", {
                          className: "w-12 border-b-[0.5px] border-default",
                          "aria-label": te.formatMessage(eM.remove),
                        }),
                      ],
                    }),
                  }),
                  (0, i.jsx)("tbody", {
                    "aria-busy": tV || void 0,
                    inert: tV || void 0,
                    children: tI.map((e, t) =>
                      (0, i.jsxs)(
                        "tr",
                        {
                          className: e8 ? void 0 : "h-14",
                          "data-suggested": e.suggested || void 0,
                          "data-has-seat": tx || void 0,
                          children: [
                            (0, i.jsx)("td", {
                              className: e8
                                ? void 0
                                : "border-b-[0.5px] border-default py-2 pe-4 align-middle [tr:last-child_&]:border-b-0",
                              children: (0, i.jsx)("div", {
                                className: "flex min-w-0 items-center gap-2",
                                children: (0, i.jsx)("div", {
                                  className: "min-w-0 flex-1",
                                  children: (0, i.jsx)(ex, {
                                    findingSuggestions: tV,
                                    email: e.email,
                                    duplicate: tI
                                      .slice(0, t)
                                      .some((t) => t.email.trim().toLowerCase() === e.email.trim().toLowerCase()),
                                    disabled: tH,
                                    inviteDomain: tf,
                                    completionDomain: t0,
                                    onCompletionAccepted: e4.domainCompletionAccepted,
                                    onDomainMismatch: () => e4.domainMismatch(),
                                    onChange: (t) =>
                                      tk((a) =>
                                        a.map((a) => (a.id === e.id ? { ...a, email: t, suggested: void 0 } : a)),
                                      ),
                                  }),
                                }),
                              }),
                            }),
                            tg &&
                              (0, i.jsx)("td", {
                                className:
                                  "border-b-[0.5px] border-default pe-4 align-middle [tr:last-child_&]:border-b-0",
                                children:
                                  null != eq
                                    ? (0, i.jsx)(b.A, { ...t4[eq] })
                                    : (0, i.jsx)(I.Ab, {
                                        surface: "chatgpt",
                                        triggerButton: (0, i.jsxs)(S.$, {
                                          className: "w-full justify-between",
                                          type: "button",
                                          color: "ghostActive",
                                          disabled: tH,
                                          size: "dialogGhost",
                                          children: [(0, i.jsx)(b.A, { ...t4[e.role] }), (0, i.jsx)(E.Aq_, {})],
                                        }),
                                        children: (0, i.jsx)(I.ms.RadioGroup, {
                                          value: e.role,
                                          onValueChange: (t) => {
                                            let a = tA.find((e) => e === t)
                                            a && tk((t) => t.map((t) => (t.id === e.id ? { ...t, role: a } : t)))
                                          },
                                          children: tA.map((e) =>
                                            (0, i.jsx)(
                                              I.ms.RadioItem,
                                              { value: e, variant: "chatgpt", children: (0, i.jsx)(b.A, { ...t4[e] }) },
                                              e,
                                            ),
                                          ),
                                        }),
                                      }),
                              }),
                            tx &&
                              (0, i.jsx)("td", {
                                "data-field": "seat",
                                className: e8
                                  ? void 0
                                  : "border-b-[0.5px] border-default pe-4 align-middle [tr:last-child_&]:border-b-0",
                                children: (0, i.jsx)(I.Ab, {
                                  surface: "chatgpt",
                                  triggerButton: (0, i.jsxs)(S.$, {
                                    className: "w-full justify-between",
                                    type: "button",
                                    color: "ghostActive",
                                    disabled: tH || tw.isLoading,
                                    "aria-busy": tw.isLoading,
                                    size: "dialogGhost",
                                    children: [(0, i.jsx)(b.A, { ...t9[e.seatType] }), (0, i.jsx)(E.Aq_, {})],
                                  }),
                                  children: (0, i.jsx)(I.ms.RadioGroup, {
                                    value: e.seatType,
                                    onValueChange: (t) => {
                                      ;("default" === t || "usage_based" === t || "prolite" === t) &&
                                        tk((a) => a.map((a) => (a.id === e.id ? { ...a, seatType: t } : a)))
                                    },
                                    children: t6.map((t) => {
                                      let a = null
                                      return (
                                        ty && "usage_based" !== t
                                          ? (a = (0, i.jsx)(Q, {
                                              subscription: e7.subscription,
                                              pricing: tw.data,
                                              seatType: "prolite" === t ? "premium" : "standard",
                                            }))
                                          : "usage_based" === t
                                            ? (a = (0, i.jsx)(b.A, {
                                                id: "WorkspaceMembers.seatTypeCodexSubtitle",
                                                defaultMessage: "No fixed costs, pay as you go pricing",
                                              }))
                                            : "default" === t &&
                                              (a = (0, i.jsx)(b.A, {
                                                id: "WorkspaceMembers.seatTypeChatgptSubtitle",
                                                defaultMessage:
                                                  "ChatGPT, ChatGPT Work, and Codex, fixed price per seat",
                                              })),
                                        (0, i.jsx)(
                                          I.ms.RadioItem,
                                          {
                                            value: t,
                                            variant: "chatgpt",
                                            SubText: a,
                                            disabled:
                                              ("prolite" === t && !ty) ||
                                              (function ({ rows: e, currentSeatType: t, availablePaidSeatCounts: a }) {
                                                if (null == a) return []
                                                let i = e.reduce(
                                                  (e, t) => (
                                                    (0, F.E)(t.seatType, "default", "prolite") && (e[t.seatType] += 1),
                                                    e
                                                  ),
                                                  { default: 0, prolite: 0 },
                                                )
                                                return ["default", "prolite"].filter((e) => i[e] - (e === t) >= a[e])
                                              })({
                                                rows: tI,
                                                currentSeatType: e.seatType,
                                                availablePaidSeatCounts: eH,
                                              }).includes(t),
                                            children: (0, i.jsx)(b.A, { ...t9[t] }),
                                          },
                                          t,
                                        )
                                      )
                                    }),
                                  }),
                                }),
                              }),
                            (0, i.jsx)("td", {
                              "data-field": "remove",
                              className: e8
                                ? void 0
                                : "border-b-[0.5px] border-default text-end align-middle [tr:last-child_&]:border-b-0",
                              children: (0, i.jsx)(S.$, {
                                type: "button",
                                size: "iconCircle",
                                color: "ghost",
                                disabled: tH,
                                "aria-label": te.formatMessage(eM.remove),
                                onClick: () => at(e.id),
                                children: (0, i.jsx)(E.cSG, {}),
                              }),
                            }),
                          ],
                        },
                        e.id,
                      ),
                    ),
                  }),
                ],
              }),
            }),
            (0, i.jsxs)("div", {
              className: e8 ? ea.A.AddRow : "mb-4 flex justify-between",
              children: [
                null == eK || tI.length < eK
                  ? (0, i.jsxs)(S.$, {
                      type: "button",
                      className: e8 ? ea.A.Add : void 0,
                      color: "outlineSurface",
                      disabled: tH,
                      onClick: () =>
                        tk((e) =>
                          H({
                            rows: [...e, { id: crypto.randomUUID(), email: "", role: th, seatType: tj }],
                            defaultInviteSeatType: tj,
                            availablePaidSeatCounts: eH,
                          }),
                        ),
                      children: [(0, i.jsx)(T.I, { asset: u.M }), (0, i.jsx)(b.A, { ...eM.addMore })],
                    })
                  : (0, i.jsx)("span", {}),
                !e8 && ar,
              ],
            }),
          ],
        })
      return (
        eD[124] !== au ||
        eD[125] !== eC ||
        eD[126] !== eP ||
        eD[127] !== eL ||
        eD[128] !== ac ||
        eD[129] !== eU ||
        eD[130] !== eR ||
        eD[131] !== eN ||
        eD[132] !== am
          ? ((eW = (0, i.jsxs)("div", {
              className: "flex min-w-0 flex-col gap-4",
              children: [au, eC, eP, eL, ac, eU, eR, eN, am],
            })),
            (eD[124] = au),
            (eD[125] = eC),
            (eD[126] = eP),
            (eD[127] = eL),
            (eD[128] = ac),
            (eD[129] = eU),
            (eD[130] = eR),
            (eD[131] = eN),
            (eD[132] = am),
            (eD[133] = eW))
          : (eW = eD[133]),
        eD[134] !== e2 ||
        eD[135] !== tL ||
        eD[136] !== e3 ||
        eD[137] !== eZ ||
        eD[138] !== e8 ||
        eD[139] !== as ||
        eD[140] !== al ||
        eD[141] !== ao ||
        eD[142] !== ad ||
        eD[143] !== eW
          ? ((eO = (0, i.jsx)(e2, {
              header: e3,
              recipientCount: as,
              profileDialog: e8,
              footerStart: al,
              busy: tL,
              canSubmit: ao,
              onSubmit: ad,
              onCancel: eZ,
              content: eW,
            })),
            (eD[134] = e2),
            (eD[135] = tL),
            (eD[136] = e3),
            (eD[137] = eZ),
            (eD[138] = e8),
            (eD[139] = as),
            (eD[140] = al),
            (eD[141] = ao),
            (eD[142] = ad),
            (eD[143] = eW),
            (eD[144] = eO))
          : (eO = eD[144]),
        eO
      )
    }
    function el(e) {
      return !s.WL.test(e.email)
    }
    function eo(e) {
      return e.slice(0, 1)
    }
    function ed(e) {
      return e.suggested
    }
    function eu(e) {
      let { email_address: t } = e
      return t
    }
    function ec(e) {
      return e.length > 0
    }
    function em(e) {
      return e.trim()
    }
    function ep(e) {
      return e.email.trim().toLowerCase()
    }
    function ef(e) {
      return "prolite" === e.seatType
    }
    function eg(e) {
      return e.email ? [e.email] : []
    }
    function eh(e) {
      return e.email_address ? [e.email_address] : []
    }
    function eb(e) {
      return e.email
    }
    function ev(e) {
      return "verified" === e.status
    }
    function ey(e) {
      return e.email.trim().length > 0
    }
    function ex(e) {
      let t,
        a,
        r,
        o,
        d,
        u,
        c,
        m,
        p = (0, n.c)(35),
        {
          findingSuggestions: f,
          email: v,
          duplicate: y,
          disabled: x,
          inviteDomain: _,
          completionDomain: w,
          onCompletionAccepted: M,
          onDomainMismatch: j,
          onChange: A,
        } = e,
        S = (0, h.A)(),
        [I, k] = (0, g.useState)(!1)
      p[0] !== v ? ((t = v.trim().length > 0 && !s.WL.test(v.trim())), (p[0] = v), (p[1] = t)) : (t = p[1])
      let T = t
      p[2] !== v || p[3] !== T || p[4] !== _
        ? ((a = v.trim().length > 0 && !T && null != _ && v.trim().split("@")[1]?.toLowerCase() !== _),
          (p[2] = v),
          (p[3] = T),
          (p[4] = _),
          (p[5] = a))
        : (a = p[5])
      let E = a
      return (
        p[6] !== I || p[7] !== y || p[8] !== v || p[9] !== T || p[10] !== E
          ? ((r = null),
            I && T
              ? (r = eM.invalidEmail)
              : I && E
                ? (r = eM.mismatchedDomain)
                : !T && !E && y && v.trim().length > 0 && (r = eM.duplicateEmail),
            (p[6] = I),
            (p[7] = y),
            (p[8] = v),
            (p[9] = T),
            (p[10] = E),
            (p[11] = r))
          : (r = p[11]),
        p[12] !== A || p[13] !== M
          ? ((o = (e) => {
              ;(A(e), M())
            }),
            (p[12] = A),
            (p[13] = M),
            (p[14] = o))
          : (o = p[14]),
        p[15] !== x ||
        p[16] !== v ||
        p[17] !== r ||
        p[18] !== f ||
        p[19] !== S ||
        p[20] !== E ||
        p[21] !== A ||
        p[22] !== j
          ? ((d = (e) =>
              (0, i.jsxs)("div", {
                className: "relative",
                children: [
                  (0, i.jsx)(P.pd, {
                    variant: "outlined",
                    type: "email",
                    "aria-label": S.formatMessage(B.Q.email),
                    "aria-invalid": null != r,
                    placeholder: f ? void 0 : S.formatMessage(eM.placeholder),
                    value: v,
                    disabled: x,
                    onChange: (e) => A(e.target.value),
                    onBlur: () => {
                      ;(k(!0), E && j())
                    },
                  }),
                  f && !v && (0, i.jsx)($.W, {}),
                  e &&
                    (0, i.jsxs)("span", {
                      "aria-hidden": "true",
                      dir: "ltr",
                      className: `pointer-events-none absolute inset-x-3 inset-y-0 mx-px flex items-center overflow-hidden text-sm leading-5 whitespace-pre text-tertiary ${ea.A.EmailCompletionHint}`,
                      children: [(0, i.jsx)("span", { className: "invisible shrink-0", children: v }), e],
                    }),
                ],
              })),
            (p[15] = x),
            (p[16] = v),
            (p[17] = r),
            (p[18] = f),
            (p[19] = S),
            (p[20] = E),
            (p[21] = A),
            (p[22] = j),
            (p[23] = d))
          : (d = p[23]),
        p[24] !== w || p[25] !== v || p[26] !== o || p[27] !== d
          ? ((u = (0, i.jsx)(l.M, { value: v, domain: w, onAccept: o, children: d })),
            (p[24] = w),
            (p[25] = v),
            (p[26] = o),
            (p[27] = d),
            (p[28] = u))
          : (u = p[28]),
        p[29] !== r || p[30] !== _
          ? ((c =
              r &&
              (0, i.jsx)("div", {
                className: "text-xs text-danger",
                children: (0, i.jsx)(b.A, { ...r, values: { domain: _ ?? "" } }),
              })),
            (p[29] = r),
            (p[30] = _),
            (p[31] = c))
          : (c = p[31]),
        p[32] !== u || p[33] !== c
          ? ((m = (0, i.jsxs)("div", { className: "flex flex-col gap-1", children: [u, c] })),
            (p[32] = u),
            (p[33] = c),
            (p[34] = m))
          : (m = p[34]),
        m
      )
    }
    function e_(e) {
      let t,
        a,
        r,
        l,
        d,
        u,
        c,
        m = (0, n.c)(20),
        { email: p, disabled: f, onRemove: g } = e,
        v = (0, h.A)()
      m[0] !== p ? ((t = s.WL.test(p)), (m[0] = p), (m[1] = t)) : (t = m[1])
      let y = t
      ;(m[2] !== p || m[3] !== y
        ? ((a = y ? null : (0, i.jsx)(b.A, { ...eM.invalidCsvEmail, values: { email: p } })),
          (m[2] = p),
          (m[3] = y),
          (m[4] = a))
        : (a = m[4]),
        m[5] !== p || m[6] !== v
          ? ((r = v.formatMessage(eM.removeMember, { member: p })), (m[5] = p), (m[6] = v), (m[7] = r))
          : (r = m[7]))
      let x = `m-1 inline-flex cursor-interaction items-center gap-1 rounded-md border border-transparent px-1.5 py-1 text-sm select-none disabled:cursor-default ${y ? "bg-primary-soft text-default hover:border-default" : "bg-danger-surface text-danger"}`
      return (
        m[8] !== p ? ((l = (0, i.jsx)("span", { children: p })), (m[8] = p), (m[9] = l)) : (l = m[9]),
        m[10] === Symbol.for("react.memo_cache_sentinel") ? ((d = (0, i.jsx)(E.Gmf, {})), (m[10] = d)) : (d = m[10]),
        m[11] !== f || m[12] !== g || m[13] !== r || m[14] !== x || m[15] !== l
          ? ((u = (0, i.jsxs)("button", {
              type: "button",
              disabled: f,
              "aria-label": r,
              className: x,
              onClick: g,
              children: [l, d],
            })),
            (m[11] = f),
            (m[12] = g),
            (m[13] = r),
            (m[14] = x),
            (m[15] = l),
            (m[16] = u))
          : (u = m[16]),
        m[17] !== a || m[18] !== u
          ? ((c = (0, i.jsx)(o.m, { content: a, side: "top", children: u })), (m[17] = a), (m[18] = u), (m[19] = c))
          : (c = m[19]),
        c
      )
    }
    function ew(e) {
      let t,
        a = (0, n.c)(4),
        { busy: r, recipientCount: s } = e
      if (!r && null != s) {
        let e
        return (
          a[0] !== s
            ? ((e = (0, i.jsx)(b.A, {
                id: "workspaceInvite.suggestions.sendCount",
                defaultMessage: "Send {count, plural, one {# invite} other {# invites}}",
                values: { count: s },
              })),
              (a[0] = s),
              (a[1] = e))
            : (e = a[1]),
          e
        )
      }
      let l = r ? eM.sending : eM.send
      return (a[2] !== l ? ((t = (0, i.jsx)(b.A, { ...l })), (a[2] = l), (a[3] = t)) : (t = a[3]), t)
    }
    let eM = (0, v.YK)({
      uploadTooltip: {
        id: "admin-invite.importCSVTooltip",
        defaultMessage: "Upload a CSV file. Your file must include an email on each line.",
      },
      csvPlaceholder: { id: "emailsTextarea.placeholder", defaultMessage: "Type an email and press enter..." },
      invalidCsvEmail: {
        id: "emailsTextarea.tooltipInvalidEmail",
        defaultMessage: '"{email}" may not be a valid email',
      },
      removeMember: { id: "emailsTextarea.removeMember", defaultMessage: "Remove {member}" },
      mismatchedDomain: {
        id: "admin-invite.mismatchedDomainWarning",
        defaultMessage: "Enter an email address with the {domain} domain.",
      },
      trialAskAdmin: {
        id: "admin-invite.freeTrialInviteLimitWarningAskAdmin",
        defaultMessage:
          "You can only invite 10 users while on an active free trial. Ask your workspace admin to upgrade for more.",
      },
      upgrade: { id: "admin-invite.upgradeButton", defaultMessage: "Upgrade" },
      member: { id: "admin-invite.inviteRoleMember", defaultMessage: "Member" },
      admin: { id: "admin-invite.inviteRoleAdmin", defaultMessage: "Admin" },
      owner: { id: "admin-invite.inviteRoleOwner", defaultMessage: "Owner" },
      analyticsViewer: { id: "admin-invite.inviteRoleAnalyticsViewer", defaultMessage: "Analytics viewer" },
      standard: { id: "WorkspaceMembers.seatTypeStandard", defaultMessage: "Standard" },
      premium: { id: "WorkspaceMembers.seatTypePremium", defaultMessage: "Premium" },
      chatgpt: { id: "WorkspaceMembers.seatTypeChatgpt", defaultMessage: "ChatGPT" },
      codex: { id: "WorkspaceMembers.seatTypeCodex", defaultMessage: "Codex" },
      placeholder: { id: "admin-invite.emailInputPlaceholder", defaultMessage: "Email" },
      invalidEmail: { id: "admin-invite.invalidEmailWarning", defaultMessage: "Please enter a valid email address." },
      duplicateEmail: { id: "admin-invite.duplicateEmailWarning", defaultMessage: "This email is a duplicate." },
      addMore: { id: "admin-invite.addEmailButton", defaultMessage: "Add more" },
      upload: { id: "admin-invite.importCSVButton", defaultMessage: "Upload CSV" },
      reupload: { id: "admin-invite.reimportCSVButton", defaultMessage: "Re-upload CSV" },
      send: { id: "admin-invite.inviteMemberInviteSubmitButton", defaultMessage: "Send invites" },
      sending: { id: "admin-invite.inviteMemberInviteSubmitButtonLoading", defaultMessage: "Sending invites..." },
      addEmails: { id: "admin-invite.addEmailsFieldName.0", defaultMessage: "Emails" },
      remove: { id: "codex.businessOnboarding.removeInvite", defaultMessage: "Remove invitation" },
      inviteLimit: {
        id: "admin-invite.inviteLimitWarning",
        defaultMessage: "You can invite up to {maxInvites} people at a time. Extra emails were not added.",
      },
      fileTooLarge: {
        id: "admin-invite.fileTooLargeWarning",
        defaultMessage: "File is too large. Please upload a CSV file smaller than {maxSize}.",
      },
      fileType: { id: "admin-invite.fileIncorrectTypeWarning", defaultMessage: "Please upload a CSV file." },
      failure: { id: "admin-invite.inviteMessageFailure", defaultMessage: "Unable to invite {emailsStr}" },
      externalDescription: {
        id: "admin-invite.prohibitedExternalEmailDescription",
        defaultMessage: "The following emails are not a part of your organization's verified domains:",
      },
      externalResolution: {
        id: "admin-invite.prohibitedExternalEmailResolution",
        defaultMessage:
          'Either remove these emails, enable "Allow External Domain Invites" from your workspace settings, or verify these email domains.',
      },
      trialTitle: { id: "admin-invite.freeTrialInviteLimitWarningTitle", defaultMessage: "Trial invite limit reached" },
      trialLimit: {
        id: "admin-invite.freeTrialInviteLimitWarning",
        defaultMessage: "You can only invite 10 users while on an active free trial. Upgrade now to invite more.",
      },
      loading: { id: "codex.businessOnboarding.loadingInvites", defaultMessage: "Loading invitation settings\u2026" },
      loadError: {
        id: "codex.businessOnboarding.inviteSettingsError",
        defaultMessage: "Unable to load invitation settings",
      },
      retry: { id: "codex.businessOnboarding.retryInvites", defaultMessage: "Retry" },
      sendError: {
        id: "codex.businessOnboarding.inviteSendError",
        defaultMessage: "Some invitations could not be sent. Please try again.",
      },
      fileReadError: {
        id: "codex.businessOnboarding.inviteFileReadError",
        defaultMessage: "Unable to read this CSV file. Please try again.",
      },
    })
  },
  sU6O(e, t, a) {
    var i = a("zoXj"),
      n = a("meUz"),
      r = a("Kwur")
    function s(e) {
      return { "ChatGPT-Account-ID": e, [n.zBc]: e }
    }
    a.d(
      t,
      {},
      {
        BW: function (e) {
          return (0, i.j)({
            queryKey: ["workspace-settings", e],
            staleTime: 0,
            queryFn: ({ signal: t }) =>
              r.Request.safeGet("/accounts/{account_id}/settings", {
                additionalHeaders: s(e),
                signal: t,
                parameters: { path: { account_id: e } },
              }),
          })
        },
        FV: function (e) {
          return (0, i.j)({
            queryKey: ["business-onboarding-invite", e, "promo"],
            staleTime: 0,
            queryFn: ({ signal: t }) =>
              r.Request.safeGet("/promo_campaign/check_coupon", {
                additionalHeaders: s(e),
                signal: t,
                parameters: { query: { coupon: "team-1-month-free", workspace_id: e } },
              }),
          })
        },
        ai: function (e) {
          return (0, i.j)({
            queryKey: ["business-onboarding-invite", e, "invites"],
            queryFn: ({ signal: t }) =>
              r.Request.safeGet("/accounts/{account_id}/invites", {
                additionalHeaders: s(e),
                signal: t,
                parameters: { path: { account_id: e }, query: { offset: 0, limit: 25, query: "" } },
              }),
          })
        },
      },
    )
  },
  EOzk(e, t, a) {
    var i = a("E2yB")
    a.d(
      t,
      {},
      {
        I: function (e, t, a) {
          let n = new Set(t.map((e) => e?.trim().toLowerCase()))
          return [...new Set(e.map((e) => e.trim().toLowerCase()))]
            .filter((e) => i.WL.test(e) && !n.has(e))
            .slice(0, Math.min(5, a ?? 5))
        },
      },
    )
  },
  KxAz(e, t, a) {
    a.d(t, { P: () => s })
    var i = a("alUj"),
      n = a("niyd"),
      r = a("AApV")
    function s(e) {
      let t,
        a,
        s,
        l = (0, n.c)(8),
        { children: o, className: d, pending: u, rowCount: c } = e,
        m = (0, r.useRef)(null),
        p = (0, r.useRef)(null)
      ;(l[0] !== u || l[1] !== c
        ? ((t = () => {
            let e = m.current
            if (!e) return
            if (u) {
              null == p.current && (p.current = { count: c, width: e.offsetWidth, height: e.offsetHeight })
              return
            }
            let t = p.current
            if (
              ((p.current = null),
              !t ||
                t.count === c ||
                t.width !== e.offsetWidth ||
                t.height === e.offsetHeight ||
                window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            )
              return
            let a = e.animate([{ height: `${t.height}px` }, { height: `${e.offsetHeight}px` }], {
              duration: 300,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            })
            return () => a.cancel()
          }),
          (a = [u, c]),
          (l[0] = u),
          (l[1] = c),
          (l[2] = t),
          (l[3] = a))
        : ((t = l[2]), (a = l[3])),
        (0, r.useLayoutEffect)(t, a))
      let f = `${d} rows-Z_Qz7z`,
        g = u || void 0
      return (
        l[4] !== o || l[5] !== f || l[6] !== g
          ? ((s = (0, i.jsx)("div", { ref: m, className: f, "aria-busy": g, children: o })),
            (l[4] = o),
            (l[5] = f),
            (l[6] = g),
            (l[7] = s))
          : (s = l[7]),
        s
      )
    }
  },
  YyJL(e, t, a) {
    a.d(t, { G: () => b, F: () => h })
    var i = a("alUj"),
      n = a("niyd"),
      r = a("IPpC"),
      s = a("on57"),
      l = a("VsZQ"),
      o = a("Uokk"),
      d = a("ygO2"),
      u = a("bVeK"),
      c = a("RNul"),
      m = a("M6da"),
      p = a("fo2r"),
      f = a("yGJW"),
      g = a("OWtl")
    function h(e) {
      let t,
        a = (0, n.c)(5),
        { entryPoint: s, onSuggest: l, onSuggestions: o, onPendingChange: d, suggestedCount: u, disabled: c } = e,
        m = (0, r.in)(l, o, d)
      return (
        a[0] !== c || a[1] !== s || a[2] !== m || a[3] !== u
          ? ((t = (0, i.jsx)(b, { entryPoint: s, request: m, suggestedCount: u, disabled: c })),
            (a[0] = c),
            (a[1] = s),
            (a[2] = m),
            (a[3] = u),
            (a[4] = t))
          : (t = a[4]),
        t
      )
    }
    function b(e) {
      var t
      let a,
        h,
        b,
        v,
        y,
        x,
        _,
        w,
        M,
        j,
        A,
        S,
        I,
        k = (0, n.c)(33),
        { entryPoint: T, request: E, suggestedCount: C, disabled: P, ownerOnboarding: L } = e,
        { status: U, suggest: R, cancel: N } = E,
        W = (0, l.A)(),
        O = "loading" === U,
        D = "ready" === U && C > 0,
        { buttonRef: q, recordClick: $ } =
          ((t = !O && !D && "empty" !== U),
          (A = (0, n.c)(3)),
          (S = (0, p.gh)(g.u)),
          A[0] !== T || A[1] !== S
            ? ((j = (e) => {
                ;(0, f.yy)(S, m.we, {
                  entryPoint: T,
                  action:
                    "shown" === e
                      ? m.md.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_SUGGEST_TEAMMATES_SHOWN
                      : m.md.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_SUGGEST_TEAMMATES_CLICKED,
                })
              }),
              (A[0] = T),
              (A[1] = S),
              (A[2] = j))
            : (j = A[2]),
          (I = j),
          (0, r.W2)(t, I))
      k[0] !== W || k[1] !== O
        ? ((a = O
            ? W.formatMessage({ id: "workspaceInvite.suggestions.manual", defaultMessage: "Enter emails manually" })
            : void 0),
          (k[0] = W),
          (k[1] = O),
          (k[2] = a))
        : (a = k[2])
      let z = a
      k[3] === Symbol.for("react.memo_cache_sentinel")
        ? ((h = (0, i.jsx)(o.A, {
            id: "workspaceInvite.suggestions.historyDisclosure",
            defaultMessage: "We\u2019ll use your chat history and plugins to suggest people you should invite.",
          })),
          (k[3] = h))
        : (h = k[3])
      let B = h
      if ("error" === U) {
        let e
        ;(k[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(o.A, {
              id: "workspaceInvite.suggestions.error",
              defaultMessage: "Couldn't load suggestions. Try again or enter emails manually.",
            })),
            (k[4] = e))
          : (e = k[4]),
          (B = e))
      } else if ("empty" === U) {
        let e
        ;(k[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(o.A, {
              id: "workspaceInvite.suggestions.empty",
              defaultMessage: "No suggestions found. You can enter emails manually.",
            })),
            (k[5] = e))
          : (e = k[5]),
          (B = e))
      }
      let V = void 0 !== L && L && "onboardingSlot-zMYvcM"
      k[6] !== V ? ((b = (0, s.A)("cardSlot-w097Ph", V)), (k[6] = V), (k[7] = b)) : (b = k[7])
      let G = D || void 0
      return (
        k[8] !== q ||
        k[9] !== N ||
        k[10] !== z ||
        k[11] !== P ||
        k[12] !== O ||
        k[13] !== $ ||
        k[14] !== U ||
        k[15] !== R
          ? ((v =
              "empty" !== U &&
              (0, i.jsxs)(d.$, {
                ref: q,
                type: "button",
                color: O ? "outlineActive" : "outlineSurface",
                radius: "full",
                size: "actionSm",
                className: "min-w-36",
                disabled: P && !O,
                "aria-label": z,
                title: z,
                onClick: () => {
                  O ? N() : ($(), R())
                },
                children: [
                  O
                    ? (0, i.jsx)(c.y, { as: "span", className: "size-4" })
                    : (0, i.jsx)(u.ZgQ, { "aria-hidden": "true" }),
                  O
                    ? (0, i.jsx)(o.A, {
                        id: "workspaceInvite.suggestions.loading",
                        defaultMessage: "Finding teammates\u2026",
                      })
                    : (0, i.jsx)(o.A, {
                        id: "workspaceInvite.suggestions.action",
                        defaultMessage: "Suggest teammates",
                      }),
                ],
              })),
            (k[8] = q),
            (k[9] = N),
            (k[10] = z),
            (k[11] = P),
            (k[12] = O),
            (k[13] = $),
            (k[14] = U),
            (k[15] = R),
            (k[16] = v))
          : (v = k[16]),
        k[17] !== B
          ? ((y = (0, i.jsx)("p", {
              role: "status",
              className: "max-w-sm text-sm text-balance text-secondary",
              children: B,
            })),
            (k[17] = B),
            (k[18] = y))
          : (y = k[18]),
        k[19] !== v || k[20] !== y
          ? ((x = (0, i.jsx)("div", {
              className: "min-h-0 overflow-hidden",
              children: (0, i.jsxs)("div", {
                className: "flex w-full flex-col items-center gap-2 rounded-2xl border border-default p-4 text-center",
                children: [v, y],
              }),
            })),
            (k[19] = v),
            (k[20] = y),
            (k[21] = x))
          : (x = k[21]),
        k[22] !== D || k[23] !== x || k[24] !== b || k[25] !== G
          ? ((_ = (0, i.jsx)("div", { className: b, "data-collapsed": G, inert: D, children: x })),
            (k[22] = D),
            (k[23] = x),
            (k[24] = b),
            (k[25] = G),
            (k[26] = _))
          : (_ = k[26]),
        k[27] !== D || k[28] !== C
          ? ((w =
              D &&
              (0, i.jsx)("span", {
                role: "status",
                className: "sr-only",
                children: (0, i.jsx)(o.A, {
                  id: "workspaceInvite.suggestions.readyCount",
                  defaultMessage: "{count, plural, one {# suggestion ready} other {# suggestions ready}}",
                  values: { count: C },
                }),
              })),
            (k[27] = D),
            (k[28] = C),
            (k[29] = w))
          : (w = k[29]),
        k[30] !== _ || k[31] !== w
          ? ((M = (0, i.jsxs)(i.Fragment, { children: [_, w] })), (k[30] = _), (k[31] = w), (k[32] = M))
          : (M = k[32]),
        M
      )
    }
  },
  rs5B(e, t, a) {
    a.d(
      t,
      {},
      {
        F: function (e, t) {
          let a = e?.seat_capacity.find((e) => "default" === e.type)
          if (!e?.is_active || a?.available == null || t.total !== t.items.length) return 0
          let i = e.assigned?.default ?? a.paid - a.available
          return Math.max(
            0,
            Math.min(a.available, 5 - i) -
              t.items.filter((e) => null == e.seat_type || "default" === e.seat_type).length,
          )
        },
        Y: function (e) {
          let t = e?.redemption
          if (e?.coupon !== "team-1-month-free" || !t?.redeemed || !t.redeemed_by_workspace || null == t.expires_at)
            return null
          let a = Date.parse(t.expires_at)
          return a > Date.now() ? a : null
        },
      },
    )
  },
  ZolK(e, t, a) {
    var i = a("Wy3Y"),
      n = a("NwSQ"),
      r = a("v2mk")
    let s = new Set(["account_id", "workspace_id", "source", "checkout_from"])
    function l(e, t) {
      let a = new URLSearchParams(),
        i = e.searchParams.get("catalog")
      if (null != i) {
        if (!(0, r.E)(i, "GLOBAL", "WORKSPACE")) return null
        a.set("scope", i)
      }
      return o(e, u(`/plugins${null == t ? "" : `/${encodeURIComponent(t)}`}`, a), "catalog")
    }
    function o(e, t, ...a) {
      for (let t of e.searchParams.keys()) if (!s.has(t) && !a.includes(t)) return null
      return t
    }
    function d(e, t) {
      let a = e.searchParams.get("search")
      null != a && t.set("search", a)
    }
    function u(e, t) {
      let a = t.toString()
      return "" === a ? e : `${e}?${a}`
    }
    a.d(
      t,
      {},
      {
        H: function (e, t) {
          let a
          if (!e.startsWith("/") && !e.startsWith("https://")) return null
          try {
            a = new URL(e, "https://chatgpt.com")
          } catch {
            return null
          }
          if (
            "https:" !== a.protocol ||
            "" !== a.username ||
            "" !== a.password ||
            "" !== a.hash ||
            !["chatgpt.com", "chatgpt-staging.com"].some((e) => a.hostname === e || a.hostname.endsWith(`.${e}`)) ||
            ["account_id", "workspace_id"].some((e) => a.searchParams.getAll(e).some((e) => e !== t))
          )
            return null
          let s = (function (e, t) {
            let a = e.pathname.replace(/\/$/u, "")
            switch (a) {
              case "/admin":
                return o(e, "")
              case "/admin/settings":
                return o(e, "/general")
              case "/admin/members": {
                let a = (0, i.ws)(e.searchParams, t)
                if (null != a)
                  return o(e, a, "tab", "search", "manage_seats", "usage_upgrade_member", "usage_upgrade_seat")
                let n = new URLSearchParams(),
                  s = e.searchParams.get("tab")
                if (null != s) {
                  if (!(0, r.E)(s, "invites", "requests")) return null
                  n.set("tab", s)
                }
                if (e.searchParams.has("request_id")) {
                  let t = e.searchParams.get("request_id")
                  if ("requests" !== s || !t || 1 !== e.searchParams.getAll("request_id").length) return null
                  n.set("request_id", t)
                }
                return (d(e, n), o(e, u("/members", n), "tab", "search", "request_id"))
              }
              case "/admin/billing":
                return o(e, "/billing")
              case "/admin/billing/manage_member_usage_limit": {
                let t = new URLSearchParams()
                return (d(e, t), o(e, u("/billing/member-overrides", t), "search"))
              }
              case "/admin/usage-limits/workspace":
                return o(e, "/usage-limits")
              case "/admin/usage":
                return o(e, "/analytics/chatgpt")
              case "/admin/plugins":
                return l(e)
              default: {
                let t,
                  i = /^\/admin\/plugins\/([^/]+)$/u.exec(a)?.[1]
                if (null == i) return null
                try {
                  t = decodeURIComponent(i)
                } catch {
                  return null
                }
                if (
                  !/^[A-Za-z0-9][A-Za-z0-9_.@~-]{0,255}$/u.test(t) ||
                  ["search", "list", "by-app", "settings", "marketplaces", "public-catalog"].includes(t)
                )
                  return null
                return l(e, t)
              }
            }
          })(a, t)
          if (null == s) return null
          let c = new URL(s || "/", a)
          return ((0, n.Qb)(a.searchParams, c.searchParams), `${"" === s ? "" : c.pathname}${c.search}`)
        },
      },
    )
  },
  DAA7(e, t, a) {
    var i = a("Wy3Y"),
      n = a("fo2r"),
      r = a("SPnB"),
      s = a("X1mr"),
      l = a("ReGc"),
      o = a("OWtl"),
      d = a("OMIV"),
      u = a("O666")
    a("WuIC")
    var c = a("ZolK")
    let m = { layer: "733648131", parameter: "redirect_to_admin_console" },
      p = (0, n.i1)(o.u, ({ legacyUrl: e, accountId: t }, { get: a }) => {
        if (null == h() || !t || null == (0, c.H)(e, t) || a(d.RS)) return !1
        let i = a(r.PO)
        return i.accountLoading && null == i.accountId && i.authenticatedAccountId === t && x(a(d.M9), t)
      }),
      f = (0, n.i1)(o.u, ({ legacyUrl: e, accountId: t }, { get: a }) => {
        let i,
          n = h()
        if (null == n || !t) return null
        let s = (0, c.H)(e, t)
        if (null == s || a(d.RS)) return null
        let o = a(r.PO)
        if (!y(o, a(d.M9), t) || (!a(d.JW, n) && !a(u.H$, m))) return null
        {
          let e = a(l.a).data
          i = null == e ? null : null != e.chatGptDesktopAuthOrigin
        }
        return null == i ? null : _(s, t, o.email, i)
      })
    function g(e, t, a) {
      let i = h()
      if (null == i || !a) return null
      let n = (0, c.H)(t, a)
      if (null == n || e.get(d.RS)) return null
      let s = e.get(d.M9)
      return y(e.get(r.PO), s, a) && b(s, i)
        ? (async function (e, t, a, i, n) {
            let s = await v(e),
              l = e.get(r.PO)
            return null == s || e.get(d.RS) || e.get(d.M9) !== n || !y(l, n, a) || !b(n, i, { disableExposureLog: !0 })
              ? null
              : _(t, a, l.email, s)
          })(e, n, a, i, s)
        : null
    }
    function h() {
      return "3980948882"
    }
    function b(e, t = h(), a = { disableExposureLog: !1 }) {
      if (null == t) return !1
      let { layer: i, parameter: n } = m
      return e.getFeatureGate(t, a).value || e.getLayer(i, a).get(n, !1)
    }
    function v(e) {
      return e.query.fetch(l.a).then(
        (e) => null != e.chatGptDesktopAuthOrigin,
        () => null,
      )
    }
    function y(e, t, a) {
      return "workspace" === e.accountStructure && e.accountId === a && e.authenticatedAccountId === a && x(t, a)
    }
    function x(e, t) {
      return e?.getContext().user.customIDs?.workspace_id === t
    }
    function _(e, t, a, i) {
      let n = new URL(
        `/workspace/${encodeURIComponent(t)}${e}`,
        i ? "https://admin.api.openai.org" : "https://admin.openai.com",
      )
      return (n.searchParams.set("redirectfrom", "chatgpt"), null != a && n.searchParams.set("login_hint", a), n.href)
    }
    a.d(
      t,
      {},
      {
        CZ: p,
        IQ: async function (e, t, a) {
          return g(e, t, a)
        },
        MR: f,
        SL: async function (e, t, a, n, s) {
          let l = await v(e),
            o = e.get(r.PO)
          if (
            null == l ||
            o.authenticatedAccountId !== t ||
            !o.authenticatedUserId ||
            a !== `${o.authenticatedUserId}__${t}`
          )
            throw Error("Owner workspace unavailable")
          return _((0, i.wK)(a, n, s), t, o.email, l)
        },
        WF: function ({ scope: e, legacyUrl: t, accountId: a, onNavigate: i, onRedirectPending: n }) {
          let r = g(e, t, a)
          null == r ? i(null) : (n?.(), r.then(i))
        },
        Wh: function (e, t, a) {
          let i = new URLSearchParams({ invite_members: t })
          return (
            a && i.set("invite_entry_surface", a),
            _(`/members?${i}`, t, e.get(r.PO).email, "openai-dev" === (0, s.WF)().auth.provider)
          )
        },
        hH: b,
        lU: g,
      },
    )
  },
  WuIC(e, t, a) {
    var i = a("ZhRn")
    a.d(
      t,
      {},
      {
        m: function (e) {
          let t = (0, i.Ri)("oai-locale")
          e.searchParams.set("locale", "fa" === t ? "en-US" : (t ?? "auto"))
        },
      },
    )
  },
  moVF(e, t, a) {
    let i = (0, a("xvF4").a)({
      name: "plus-lg-light-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 3.25, y: 3.25, width: 17.5, height: 17.5 },
        visualBounds: { x: 3.25, y: 3.25, width: 17.5, height: 17.5 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 3.25, y: 3.25, width: 17.5, height: 17.5 },
        center: { x: 12, y: 12 },
        insets: { top: 3.25, right: 3.25, bottom: 3.25, left: 3.25 },
        anchors: { frame: { x: 12, y: 12 }, ink: { x: 12, y: 12 }, foreground: { x: 12, y: 12 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M12 3.24375c0.4125 0 0.75 0.3375 0.75 0.75v7.25625h7.25625c0.4125 0 0.75 0.3375 0.75 0.75 0 0.4125-0.3375 0.75-0.75 0.75h-7.25625v7.25625c0 0.4125-0.3375 0.75-0.75 0.75-0.4125 0-0.75-0.3375-0.75-0.75v-7.25625h-7.25625c-0.4125 0-0.75-0.3375-0.75-0.75 0-0.4125 0.3375-0.75 0.75-0.75h7.25625v-7.25625c0-0.4125 0.3375-0.75 0.75-0.75z" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { M: i })
  },
}
//# sourceMappingURL=788687.9a60a9e7f4.js.map
