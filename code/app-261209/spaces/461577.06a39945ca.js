export const __rspack_esm_ids = [461577]
export const __webpack_modules__ = {
  rLEB(e, t, a) {
    var n = a("OFP1"),
      i = a("aTcy"),
      r = a("Ot7V")
    function l(e) {
      null != e &&
        (0, r.E0)({
          href: e,
          initiator: "open_in_browser_bridge",
          disposition: "new-tab",
          openAsWebsite: !0,
          openTarget: "external-browser",
        })
    }
    a.d(
      t,
      {},
      {
        Af: function (e) {
          let t = new URL("/admin/members", i.e)
          ;(t.searchParams.set("account_id", e),
            t.searchParams.set("tab", "requests"),
            (0, r.Rh)({ href: t.toString(), initiator: "open_in_browser_bridge", openAsWebsite: !0 }))
        },
        Ub: function (e, t) {
          l(e.query.getData(n.Jk, t)?.access_request?.request_url)
        },
        jJ: l,
      },
    )
  },
  SgPg(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      r = a("JIuM"),
      l = a("LhhH"),
      s = a("ISnp")
    a.d(
      t,
      {},
      {
        T: function (e) {
          let t,
            a = (0, i.c)(10),
            {
              avatarUrl: o,
              colorKey: c,
              fadeIn: d,
              initialsAppearance: u,
              loading: p,
              loadingFallback: f,
              muted: m,
              name: g,
              size: h,
            } = e,
            _ = void 0 === h ? "md" : h,
            { isProfileVisible: y } = (0, s.D)(),
            { src: x, isError: v } = (0, r._w)(y ? o : null),
            w = y && (p || (null != o && null == x && !v)) ? f : void 0
          return (
            a[0] !== c ||
            a[1] !== d ||
            a[2] !== u ||
            a[3] !== f ||
            a[4] !== m ||
            a[5] !== g ||
            a[6] !== _ ||
            a[7] !== x ||
            a[8] !== w
              ? ((t = (0, n.jsx)(l.e, {
                  alt: "",
                  colorKey: c,
                  fadeIn: d,
                  initialsAppearance: u,
                  fallback: w,
                  loadingFallback: f,
                  muted: m,
                  name: g,
                  size: _,
                  src: x,
                })),
                (a[0] = c),
                (a[1] = d),
                (a[2] = u),
                (a[3] = f),
                (a[4] = m),
                (a[5] = g),
                (a[6] = _),
                (a[7] = x),
                (a[8] = w),
                (a[9] = t))
              : (t = a[9]),
            t
          )
        },
      },
    )
  },
  LMw7(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      r = a("on57")
    a.d(
      t,
      {},
      {
        Q: function (e) {
          let t,
            a,
            l,
            s,
            o,
            c,
            d = (0, i.c)(12)
          d[0] !== e
            ? (({ children: t, className: a, tone: s, ...l } = e),
              (d[0] = e),
              (d[1] = t),
              (d[2] = a),
              (d[3] = l),
              (d[4] = s))
            : ((t = d[1]), (a = d[2]), (l = d[3]), (s = d[4]))
          let u = "danger" === (void 0 === s ? "secondary" : s) ? "text-chart-red" : "text-tertiary"
          return (
            d[5] !== a || d[6] !== u
              ? ((o = (0, r.A)(
                  "flex min-h-[var(--height-token-row)] items-center justify-center gap-2 py-row-y text-[length:var(--detail-row-font-size,var(--text-base))] leading-5",
                  u,
                  a,
                )),
                (d[5] = a),
                (d[6] = u),
                (d[7] = o))
              : (o = d[7]),
            d[8] !== t || d[9] !== l || d[10] !== o
              ? ((c = (0, n.jsx)("div", { className: o, ...l, children: t })),
                (d[8] = t),
                (d[9] = l),
                (d[10] = o),
                (d[11] = c))
              : (c = d[11]),
            c
          )
        },
      },
    )
  },
  zWqe(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      r = a("on57"),
      l = a("sGhZ"),
      s = a("aqd9"),
      o = a("zkPp")
    let c = new Map([
        ["compact", "gap-0"],
        ["sidebar", "gap-1.5"],
        ["default", "gap-2"],
      ]),
      d = [
        { key: "first", secondLineWidth: "w-1/2", titleWidth: "w-2/3" },
        { key: "second", secondLineWidth: "w-2/5", titleWidth: "w-1/2" },
        { key: "third", secondLineWidth: "w-3/5", titleWidth: "w-3/4" },
        { key: "fourth", secondLineWidth: "w-1/3", titleWidth: "w-5/12" },
        { key: "fifth", secondLineWidth: "w-1/2", titleWidth: "w-7/12" },
      ]
    a.d(
      t,
      {},
      {
        W: function (e) {
          let t,
            a,
            u,
            p,
            f = (0, i.c)(12),
            { density: m, icon: g, loadingLabel: h, rowCount: _ } = e,
            y = void 0 === m ? "default" : m
          if (f[0] !== y || f[1] !== g || f[2] !== _) {
            let e =
              "sidebar" === y
                ? {
                    row: "h-[var(--height-token-row)] items-center px-[var(--padding-row-cell-x,var(--padding-row-x))]",
                    icon: "size-4",
                  }
                : { row: "min-h-10 px-3", icon: "size-5" }
            ;((t = d
              .slice(0, _ ?? ("sidebar" === y ? 4 : 5))
              .map((t) =>
                "row" === y
                  ? (0, n.jsx)(
                      "div",
                      {
                        ref: s.d,
                        "aria-hidden": !0,
                        children: (0, n.jsx)(o.fy, {
                          density: "row",
                          icon: g,
                          compactSecondLine: !0,
                          title: (0, n.jsx)("span", {
                            className: "inline-block h-4 w-32 rounded bg-text/10 motion-safe:animate-pulse",
                          }),
                          secondLine: (0, n.jsx)("span", {
                            className: "inline-block h-3 w-24 rounded bg-text/10 motion-safe:animate-pulse",
                          }),
                          isSelected: !1,
                          hasInteractiveContent: !0,
                          buttonProps: { disabled: !0 },
                        }),
                      },
                      t.key,
                    )
                  : (0, n.jsxs)(
                      "div",
                      {
                        ref: s.d,
                        className: (0, r.A)("flex w-full gap-2 motion-safe:animate-pulse", e.row, {
                          "items-center rounded-xl py-2.5": "compact" === y,
                          "items-start rounded-lg py-3": "default" === y,
                        }),
                        "aria-hidden": !0,
                        children: [
                          g ??
                            ("compact" !== y
                              ? (0, n.jsx)("div", { className: (0, r.A)("shrink-0 rounded-full bg-text/10", e.icon) })
                              : null),
                          (0, n.jsxs)("div", {
                            className: (0, r.A)("flex min-w-0 flex-1 flex-col", c.get(y)),
                            children: [
                              (0, n.jsxs)("div", {
                                className: (0, r.A)("flex min-w-0 items-center gap-3", { "h-6": "compact" === y }),
                                children: [
                                  (0, n.jsx)("div", {
                                    className: (0, r.A)("h-4 max-w-full rounded bg-text/10", t.titleWidth),
                                  }),
                                  "default" === y
                                    ? (0, n.jsx)("div", { className: "ms-auto h-3 w-12 shrink-0 rounded bg-text/10" })
                                    : null,
                                ],
                              }),
                              "sidebar" === y
                                ? null
                                : (0, n.jsx)("div", {
                                    className: (0, r.A)("flex items-center", { "h-4": "compact" === y }),
                                    children: (0, n.jsx)("div", {
                                      className: (0, r.A)("h-3 max-w-full rounded bg-text/10", t.secondLineWidth),
                                    }),
                                  }),
                            ],
                          }),
                        ],
                      },
                      t.key,
                    ),
              )),
              (f[0] = y),
              (f[1] = g),
              (f[2] = _),
              (f[3] = t))
          } else t = f[3]
          let x = t
          return (
            f[4] !== h
              ? ((a = (0, n.jsx)("span", { className: "sr-only", children: h })), (f[4] = h), (f[5] = a))
              : (a = f[5]),
            f[6] !== y || f[7] !== x
              ? ((u =
                  "sidebar" === y
                    ? (0, n.jsx)(l.c0, { itemSpacing: "default", children: x })
                    : (0, n.jsx)("div", { className: "flex flex-col gap-0.5", children: x })),
                (f[6] = y),
                (f[7] = x),
                (f[8] = u))
              : (u = f[8]),
            f[9] !== a || f[10] !== u
              ? ((p = (0, n.jsxs)("div", { role: "status", children: [a, u] })), (f[9] = a), (f[10] = u), (f[11] = p))
              : (p = f[11]),
            p
          )
        },
      },
    )
  },
  aDEf(e, t, a) {
    var n = a("fo2r")
    a("gbrq")
    var i = a("SPnB")
    a("P1uk")
    var r = a("OWtl"),
      l = a("dGxW")
    ;((0, n.vP)(r.u, () => null),
      a.d(
        t,
        {},
        {
          S: function (e, t, a, n) {
            let r = e.get(l.vA, a),
              s = e.get(i.PO),
              o = void 0 === r ? s.authenticatedUserId : r
            return !!o && s.authenticatedAccountId === a && ((0, l.Ul)(e, a, o, n), !0)
          },
        },
      ))
  },
  dGxW(e, t, a) {
    var n = a("fo2r")
    a("PFjh")
    var i = a("CLax"),
      r = a("SPnB"),
      l = a("Ot7V"),
      s = a("Bbed")
    a("X6Vn")
    var o = a("zYeY"),
      c = a("OWtl"),
      d = a("OMIV"),
      u = a("UR81")
    ;(0, s._)(
      async () => (await Promise.all([a.e(898586), a.e(426743), a.e(954209)]).then(() => a("Oo1z"))).JoinRequestsDialog,
    )
    let p = (0, n.i1)(c.u, (e, { get: t }) => {
        if (null == e) return null
        let a = t(r.PO)
        if (a.authLoading || a.accountLoading) return
        if (
          "chatgpt" !== a.authMethod ||
          a.authenticatedAccountId !== e ||
          a.accountId !== e ||
          !a.authenticatedUserId ||
          !(0, u.Hw)(a.plan)
        )
          return null
        let n = t(i.sE, e)
        if (!n.isPending)
          return n.data?.accounts[e]?.account.account_user_role !== "account-owner" ? null : a.authenticatedUserId
      }),
      f = (0, n.i1)(c.u, (e, { get: t }) => {
        let a = t(p, e)
        if (null == a) return a
        if (t(d.RS)) return
        let n = t(d.M9),
          i = t(r.PO)
        return i.userId &&
          n?.getContext().user.userID === i.userId &&
          n?.getContext().user.customIDs?.workspace_id === e &&
          n.getLayer("2076331205", { disableExposureLog: !0 }).get("enabled", !1)
          ? a
          : null
      })
    function m(e, t, a, n) {
      let i = e.queryClient.getQueryData(["accounts", "check"])?.accounts?.find((e) => e.id === t)
      ;(0, o.V)(e, i).then((i) => {
        if (n) {
          let n = e.get(r.PO)
          if (n.authenticatedAccountId !== t || n.authenticatedUserId !== a) return
        } else if (e.get(f, t) !== a) return
        let s = new URL(`/workspace/${encodeURIComponent(t)}/join-requests`, i)
        ;(n && s.searchParams.set("notification", n),
          (0, l.E0)({
            href: s.href,
            initiator: "open_in_browser_bridge",
            openAsWebsite: !0,
            openTarget: "external-browser",
          }))
      })
    }
    a.d(
      t,
      {},
      {
        QK: function (e, t, a) {},
        Ul: m,
        aD: f,
        iB: function (e, t, a, n) {
          let i = e.get(f, t)
          return !!i && (m(e, t, i), !0)
        },
        vA: p,
      },
    )
  },
  IyAC(e, t, a) {
    var n = a("To5n"),
      i = a("gbrq"),
      r = a("Ot7V"),
      l = a("DAA7"),
      s = a("nlNF"),
      o = a("P1uk"),
      c = a("PC7y"),
      d = a("Qm3q"),
      u = a("lmYi")
    a.d(
      t,
      {},
      {
        E: function (e, t, a) {
          let r = a.destination
          if ("detail" !== r.type || !r.usageRequestId) return !1
          let l = e.get(o.DX),
            d = e.get(s.x2)
          if (!l || !d) return !1
          let p = (0, n.tW)(u.c, { accountId: l.accountId, requestId: r.usageRequestId }),
            f = l.openerKey,
            m = (0, c.p0)(d)?.origin === f && null != (0, n.B6)(u.c, d.pathname)
          return (
            e.get(o.d9) || (0, i.is)(e, !1),
            t(p, {
              replace: m,
              state: {
                activityInbox: l,
                activityPage: { origin: f, pathname: p, notificationId: a.id },
                sidebarPrimaryContent: !0,
              },
            }),
            !0
          )
        },
        T: function (e, t, a) {
          let n = (0, d.c)(t, a).href
          ;(0, l.WF)({
            scope: e,
            accountId: t,
            legacyUrl: n,
            onNavigate: (e) => {
              ;(0, r.Rh)({ href: e ?? n, initiator: "open_in_browser_bridge", openAsWebsite: !0 })
            },
          })
        },
      },
    )
  },
  Qm3q(e, t, a) {
    var n = a("aTcy")
    a.d(
      t,
      {},
      {
        c: function (e, t) {
          let a = new URL("/admin/members", n.e)
          return (
            a.searchParams.set("tab", "requests"),
            a.searchParams.set("account_id", e),
            a.searchParams.set("request_id", t),
            a
          )
        },
      },
    )
  },
  lmYi(e, t, a) {
    a.d(t, {}, { c: "/workspace/:accountId/usage-requests/:requestId" })
  },
  jTnN(e, t, a) {
    var n = a("v2mk")
    function i(e) {
      if (null == e || ("string" == typeof e && "" === e.trim())) return null
      let t = Number(e)
      return Number.isFinite(t) ? t : null
    }
    function r(e) {
      return (0, n.E)(e, "STANDARD_SEAT_REQUESTED", "PREMIUM_SEAT_REQUESTED")
    }
    function l(e) {
      return (0, n.E)(
        e,
        "INDIVIDUAL_SPEND_LIMIT_REACHED",
        "SEAT_TYPE_SPEND_LIMIT_REACHED",
        "WORKSPACE_CREDITS_EXHAUSTED",
      )
    }
    a.d(
      t,
      {},
      {
        Hh: r,
        ML: function (e) {
          return "INCLUDED_USAGE_EXHAUSTED" === e || l(e)
        },
        mT: function (e) {
          if (!e) return []
          let t = "reason" in e ? e.reason : void 0,
            a = i(e.workspace_credits),
            l = e.current_usage?.credits,
            s = i(l?.used),
            o = i(l?.limit)
          return e.recovery_actions.filter((e) =>
            "add_workspace_credits" === e.kind
              ? !r(t) && (null == a || a <= 0 || "WORKSPACE_CREDITS_LOW" === t)
              : "increase_individual_spend_limit" !== e.kind ||
                (!l?.unlimited &&
                  ((0, n.E)(
                    t,
                    "SEAT_TYPE_SPEND_LIMIT_APPROACHING",
                    "SEAT_TYPE_SPEND_LIMIT_REACHED",
                    "INDIVIDUAL_SPEND_LIMIT_APPROACHING",
                  ) ||
                    null == s ||
                    s < 0 ||
                    null == o ||
                    o <= 0 ||
                    s >= o)),
          )
        },
        qS: l,
        vj: i,
      },
    )
  },
  zYeY(e, t, a) {
    a("fDDa")
    var n = a("MwLV"),
      i = a("X1mr"),
      r = a("aTcy"),
      l = a("ReGc")
    function s(e) {
      let t = e?.workspace_backend_origin
      return null == t || "NO_CONSTRAINT" === t ? r.e : t
    }
    a.d(
      t,
      {},
      {
        R: function (e) {
          return (0, n.El)()
            ? window.location.origin
            : "openai-dev" === (0, i.WF)().auth.provider
              ? "https://chatgpt-staging.com"
              : new URL(s(e)).origin
        },
        V: async function (e, t) {
          let a = s(t)
          return new URL(
            (a = await e.query.fetch(l.a).then(
              (e) => e.chatGptDesktopAuthOrigin ?? a,
              () => a,
            )),
          ).origin
        },
      },
    )
  },
  VilR(e, t, a) {
    var n = a("fo2r"),
      i = a("Kwur"),
      r = a("NRR1"),
      l = a("OWtl")
    let s = (0, n.vU)(l.u, ({ accountId: e, userId: t, target: a, invitationId: n }, { scope: l }) => ({
        queryKey: ["page-invitation", e, t, a.kind, a.id, n],
        staleTime: 0,
        gcTime: 0,
        retry: !1,
        refetchOnMount: "always",
        queryFn: async ({ signal: s }) => {
          let o = (0, r.hI)(l, e, t),
            c = AbortSignal.any([s, o.signal])
          return (
            "page" === a.kind
              ? i.Request.safeGet("/pages/{page_id}/invitation", {
                  parameters: { path: { page_id: a.id }, query: { invitation_id: n ?? void 0 } },
                  additionalHeaders: { "ChatGPT-Account-ID": e },
                  expectedErrorStatuses: [403, 404],
                  signal: c,
                })
              : i.Request.safeGet("/spaces/v2/{space_id}/invitation", {
                  parameters: { path: { space_id: a.id }, query: { invitation_id: n ?? void 0 } },
                  additionalHeaders: { "ChatGPT-Account-ID": e },
                  expectedErrorStatuses: [403, 404],
                  signal: c,
                })
          )
            .then((e) => (c.throwIfAborted(), e))
            .finally(() => o.stop())
        },
      })),
      o = (0, n.i1)(l.u, (e, { get: t }) => {
        let a = t(s, e)
        return a.isSuccess ? a.data?.resource_name?.trim() : void 0
      })
    a.d(t, {}, { V: o, x: s })
  },
  YklL(e, t, a) {
    var n = a("fo2r"),
      i = a("nlNF"),
      r = a("k6J1"),
      l = a("OWtl"),
      s = a("PC7y"),
      o = a("BVar")
    let c = (0, n.vP)(l.u, null),
      d = (0, n.i1)(
        l.u,
        ({ pageId: e, requestId: t }, { get: a }) => {
          let n = a(c)
          if (n?.pageId !== e || a(r.h7)?.accountUserId !== n.seat) return null
          let l = a(i.x2)
          return t === n.key || l?.state?.inboxClickKey === n.key || (0, s.p0)(l)?.clickKey === n.key ? n : null
        },
        { autoDispose: !0 },
      )
    function u(e, t, a, n) {
      e.get(c)?.cancel()
      let i = {
        startedAt: performance.now(),
        tags: { notification_kind: (0, o.qK)(t), inbox_surface: n, experiment_cohort: (0, o.RY)(e), destination: a },
      }
      return ((0, o.WE)(e, "notification_clicked", i.tags), i)
    }
    a.d(
      t,
      {},
      {
        CT: d,
        h$: function (e, t) {
          let a = "page"
          return (
            "workspace_join_requested" === t.kind
              ? (a = "workspace_join_requests")
              : "space-share" === t.destination.type
                ? (a = "space")
                : "detail" === t.destination.type && (a = "detail"),
            u(e, t.kind, a, "sidebar")
          )
        },
        ln: function (e, t, a, n) {
          let l,
            d = n ?? crypto.randomUUID(),
            u = e.get(r.h7)?.accountUserId,
            p = e.get(i.x2)?.key,
            f = {
              pageId: a,
              key: d,
              seat: u,
              click: t,
              cancel() {
                ;(l?.(), e.get(c) === f && e.set(c, null))
              },
            }
          e.set(c, f)
          let m = !1
          return (
            (l = e.watch(({ get: e }) => {
              let t = e(i.x2),
                a = t?.state?.inboxClickKey === d || (0, s.p0)(t)?.clickKey === d
              ;((e(r.h7)?.accountUserId !== u || (!a && (m || t?.key !== p))) && f.cancel(), (m = m || a))
            })),
            null == n && (0, o.WE)(e, "page_navigation_started", t.tags),
            d
          )
        },
        m0: u,
        sv: function (e, t) {
          ;(0, o.WE)(e, "destination_shown", t.tags, {
            click_to_shown_ms: Math.max(0, Math.round(performance.now() - t.startedAt)),
          })
        },
      },
    )
  },
  FRRI(e, t, a) {
    var n = a("fo2r"),
      i = a("SPnB"),
      r = a("NRR1"),
      l = a("OWtl"),
      s = a("Nwp9"),
      o = a("ZAqb")
    let c = { category: "all", unreadOnly: !1 },
      d = (0, n.un)(l.u, ({ get: e }) => {
        let t = e(r.DO),
          a = e(i.chatGptAuthenticatedUserId$)
        return null == t || null == a ? null : JSON.stringify([t, a])
      }),
      u = (0, s.Kn)((e) => `activity-filters:${e}`, c)
    a.d(
      t,
      {},
      {
        DL: u,
        S7: c,
        UT: function (e) {
          return Object.hasOwn(o.gx, e)
        },
        kv: d,
      },
    )
  },
  ZAqb(e, t, a) {
    a.d(t, { gx: () => s, Wd: () => g, LM: () => d, bB: () => c, Go: () => _, oh: () => p })
    var n = a("N8kH"),
      i = a("H5Qk"),
      r = a("jTnN"),
      l = a("pyQg")
    let s = (0, i.YK)({
      all: { id: "codex.activity.type.all", defaultMessage: "All types" },
      mentions: { id: "codex.activity.type.mentions", defaultMessage: "Mentions" },
      shares: { id: "codex.activity.type.shares", defaultMessage: "Shared with you" },
    })
    function o(e, t) {
      let a = e[t]
      return "string" == typeof a && a.trim() ? a : null
    }
    function c(e) {
      return "page_mention" === e || "page_reply" === e || "page_comment" === e
    }
    function d(e, t, a, n = "sidebar") {
      let i,
        l,
        { notification_kind: s, payload: p } = e,
        f = o(p, "resource_kind"),
        m = o(p, "resource_id"),
        g = t?.page_id ?? o(p, "page_id") ?? ("page" === f ? m : null),
        h = "page" === f || (null == f && null != g),
        _ = t?.block_id ?? o(p, "block_id") ?? void 0,
        y = t?.actor_display_name ?? o(p, "actor_display_name"),
        x = o(p, "title"),
        v = "all",
        w = o(p, "context")
      if (c(s)) {
        v = "mentions"
        let n = t?.thread_id ?? o(p, "thread_id") ?? void 0
        ;((l = {
          type: "page",
          navigationTarget: {
            openComments: "page_mention" !== s || null != n || void 0,
            requestId: e.notification_id,
            blockId: _,
            mentionId: t?.mention_id || o(p, "mention_id") || void 0,
            threadId: n,
            messageId: t?.message_id ?? o(p, "message_id") ?? void 0,
          },
        }),
          (i = a.formatMessage(
            {
              id: "codex.activity.page.headline",
              defaultMessage:
                "{actor} {kind, select, page_comment {commented on your page} page_reply {replied to a comment} other {mentioned you}}",
            },
            { actor: y ?? a.formatMessage({ id: "codex.activity.unknownActor", defaultMessage: "Someone" }), kind: s },
          )))
      } else if ("workspace_usage_requested" === s) {
        var b, k
        let e, t
        ;((l = { type: "detail", usageRequestId: o(p, "request_id") ?? void 0 }),
          ({ headline: i, context: w } =
            ((b = o(p, "reason")),
            (k = "compact" === n),
            (e = a.formatMessage(
              {
                id: "codex.activity.usageRequests.title",
                defaultMessage: `{showName, select, true {{name} \xb7 } other {}}{reason, select,
        INCLUDED_USAGE_EXHAUSTED {Usage limit hit}
        INCLUDED_USAGE_LOW {Nearing usage limit}
        INDIVIDUAL_SPEND_LIMIT_REACHED {Monthly spend limit reached}
        SEAT_TYPE_SPEND_LIMIT_REACHED {Monthly spend limit reached}
        INDIVIDUAL_SPEND_LIMIT_APPROACHING {Nearing monthly spend limit}
        SEAT_TYPE_SPEND_LIMIT_APPROACHING {Nearing monthly spend limit}
        WORKSPACE_CREDITS_EXHAUSTED {Workspace out of credits}
        WORKSPACE_CREDITS_LOW {Workspace credits running low}
        STANDARD_SEAT_REQUESTED {Standard seat requested}
        PREMIUM_SEAT_REQUESTED {Premium seat requested}
        other {Usage request}
      }`,
              },
              { showName: k && !!y, name: y, reason: b ?? "other" },
            )),
            (t = "other"),
            y ? ((0, r.Hh)(b) || (0, r.ML)(b)) && (t = "review") : (t = "unnamed"),
            {
              headline: e,
              context: a.formatMessage(
                {
                  id: "codex.activity.usageRequests.requestContext",
                  defaultMessage:
                    "{kind, select, review {Review {name}\u2019s request} unnamed {Review this member\u2019s request} other {{name} requested more usage}}",
                },
                { name: y, kind: t },
              ),
            })))
      } else if ("workspace_join_requested" === s) ((l = { type: "detail" }), (i = u(a, 1, y)))
      else if ("direct_share" === s)
        ((v = "shares"),
          (l = h
            ? { type: "page-share", invitationId: o(p, "invitation_id") ?? void 0 }
            : "space" === f && null != m && /^[a-z0-9_-]+$/i.test(m) && "new" !== m.toLowerCase()
              ? { type: "space-share", spaceId: m, invitationId: o(p, "invitation_id") ?? void 0 }
              : { type: "detail" }),
          (i =
            x ??
            (y
              ? a.formatMessage(
                  {
                    id: "codex.pages.activity.directShare.fromActor",
                    defaultMessage:
                      "{actor} shared {resource, select, page {a page} space {a space} file {a file} folder {a folder} other {an item}} with you",
                  },
                  { actor: y, resource: f ?? "other" },
                )
              : a.formatMessage(
                  {
                    id: "codex.pages.activity.directShare",
                    defaultMessage:
                      "{resource, select, page {A page} space {A space} file {A file} folder {A folder} other {An item}} was shared with you",
                  },
                  { resource: f ?? "other" },
                ))))
      else if ("access_request" === s) {
        l = h ? { type: "page-access-review", reviewPath: o(p, "review_path") ?? void 0 } : { type: "detail" }
        let e = o(p, "beneficiary_display_name")
        i =
          e && !x
            ? a.formatMessage(
                {
                  id: "codex.pages.activity.accessRequest.forBeneficiary",
                  defaultMessage:
                    "Access for {beneficiary} requested by {hasActor, select, yes {{actor}} other {someone}}",
                },
                { actor: y, hasActor: y ? "yes" : "no", beneficiary: e },
              )
            : (x ??
              (y
                ? a.formatMessage(
                    {
                      id: "codex.pages.activity.accessRequest.fromActor",
                      defaultMessage:
                        "{actor} requested access to {resource, select, page {your page} space {your space} other {an item you own}}",
                    },
                    { actor: y, resource: f ?? "other" },
                  )
                : a.formatMessage(
                    {
                      id: "codex.pages.activity.accessRequest",
                      defaultMessage:
                        "Someone requested access to {resource, select, page {your page} space {your space} other {an item you own}}",
                    },
                    { resource: f ?? "other" },
                  )))
      } else
        ((l = { type: "detail" }),
          (i =
            x ??
            a.formatMessage({
              id: "codex.pages.activity.generalNotification",
              defaultMessage: "You have a new notification",
            })))
      return {
        id: e.notification_id,
        kind: s,
        createdAt: e.created_at,
        unread: null == e.read_at,
        category: v,
        actor: y,
        resourceId: m ?? void 0,
        resourceKind: f,
        actorId: t?.actor_account_user_id ?? o(p, "actor_account_user_id"),
        headline: i,
        context:
          t?.page_title ||
          o(p, "resource_title") ||
          w ||
          (f
            ? a.formatMessage(
                {
                  id: "codex.activity.resourceType",
                  defaultMessage: "{kind, select, page {Page} space {Space} file {File} folder {Folder} other {}}",
                },
                { kind: f },
              )
            : ""),
        body: o(p, "body") ?? "",
        pageId: g,
        blockId: _,
        destination: l,
      }
    }
    function u(e, t, a) {
      return a
        ? e.formatMessage(
            { id: "codex.activity.workspaceJoinRequestedBy", defaultMessage: "{name} asked to join your workspace" },
            { name: a },
          )
        : e.formatMessage(
            {
              id: "codex.activity.workspaceJoinRequests.headline",
              defaultMessage:
                "{count, plural, =1 {Someone asked to join your workspace} one {# person asked to join your workspace} other {# people asked to join your workspace}}",
            },
            { count: t },
          )
    }
    function p(e, t) {
      let a = (1 === e.pending_count && e.actor_display_name?.trim()) || null
      return {
        id: `group:${e.group_kind}`,
        kind: "workspace_join_requested",
        createdAt: e.latest_created_at,
        unread: null != e.read_token,
        groupReadToken: e.read_token,
        category: "all",
        actor: a,
        actorId: null,
        resourceKind: null,
        headline: u(t, e.pending_count, a),
        context: t.formatMessage({
          id: "codex.activity.workspaceJoinRequests.reviewAction",
          defaultMessage: "Review requests",
        }),
        body: "",
        pageId: null,
        destination: { type: "detail" },
      }
    }
    let f = n.h
    function m(e) {
      let t = 0,
        a = 0
      return e.map((e) =>
        "string" == typeof e ? { key: `text:${a++}`, text: e } : { key: `author:${t++}`, text: e.text, emphasized: !0 },
      )
    }
    function g(e) {
      if (e.groupedHeadline) return e.groupedHeadline
      let { actor: t, headline: a } = e
      return "workspace_usage_requested" === e.kind
        ? m([{ text: a }])
        : t && a.startsWith(t)
          ? m([{ text: t }, a.slice(t.length)])
          : m([a])
    }
    let h = (0, i.YK)({
      headline: {
        id: "codex.activity.page.groupedHeadlineByAuthors",
        defaultMessage: `<authors>{namedCount, plural,
      =0 {{authorCount, plural, one {Someone} other {# people}}}
      =1 {{others, plural, =0 {{first}} one {{first} and one other} other {{first} and # others}}}
      other {{others, plural, =0 {{first} and {second}} one {{first}, {second}, and one other} other {{first}, {second}, and # others}}}
    }</authors> {activity, select, page_mention {mentioned you} page_comment {commented on your page} page_reply {replied to a comment} other {joined the discussion}}`,
      },
      context: {
        id: "codex.activity.page.groupedUnreadSummary",
        defaultMessage: `{page} \xb7 {types, select,
      mentions {{mentions, plural, one {# mention} other {# mentions}}}
      comments {{comments, plural, one {# comment} other {# comments}}}
      replies {{replies, plural, one {# reply} other {# replies}}}
      mentions_comments {{mentions, plural, one {# mention} other {# mentions}}, {comments, plural, one {# comment} other {# comments}}}
      mentions_replies {{mentions, plural, one {# mention} other {# mentions}}, {replies, plural, one {# reply} other {# replies}}}
      comments_replies {{comments, plural, one {# comment} other {# comments}}, {replies, plural, one {# reply} other {# replies}}}
      other {{mentions, plural, one {# mention} other {# mentions}}, {comments, plural, one {# comment} other {# comments}}, {replies, plural, one {# reply} other {# replies}}}
    }`,
      },
    })
    function _(e, t, a, n) {
      let { authors: i, latest_event: r, unread_counts: s } = e,
        o = i.recent.map((e) => ({
          person: e,
          dotConversationId:
            "agent" === e.actor_type && "o" === e.agent_kind && e.account_user_id === a
              ? (e.actor_conversation_id ?? void 0)
              : void 0,
        })),
        c = o.flatMap(({ person: e, dotConversationId: a }) =>
          "agent" === e.actor_type
            ? [(null != a ? n?.(a, e.display_name ?? void 0) : void 0) ?? (0, l.g)(t, e.agent_kind, e.display_name)]
            : e.display_name?.trim() || [],
        ),
        { mentions: d, comments: u, replies: p } = s,
        g = r.kind
      d > 0 ? (g = "page_mention") : u > 0 ? (g = p > 0 ? "discussion" : "page_comment") : p > 0 && (g = "page_reply")
      let _ = f({ ...t, defaultRichTextElements: void 0 }, t.formatters, h.headline, {
          namedCount: c.length,
          authorCount: i.count,
          others: i.count - c.length,
          first: c[0] ?? "",
          second: c[1] ?? "",
          activity: g,
          authors: (e) => ({ text: e.map((e) => ("string" == typeof e ? e : e.text)).join("") }),
        }),
        y = m(Array.isArray(_) ? _ : [_]),
        x = i.recent[0],
        v = `page:${e.page_id}`
      return {
        id: v,
        pageId: e.page_id,
        destination: {
          type: "page",
          navigationTarget: {
            requestId: v,
            openComments: e.has_thread_mention || u > 0 || p > 0 || "page_mention" !== g || void 0,
          },
        },
        kind: r.kind,
        category: "mentions",
        createdAt: r.created_at,
        unread: null != e.read_token,
        groupReadToken: e.read_token,
        resourceKind: "page",
        actor: c[0] ?? null,
        actorId: x?.actor_type === "user" ? x.account_user_id : null,
        avatarUrl: i.avatar_url ?? null,
        agentAuthor: x?.actor_type === "agent" ? x : void 0,
        dotConversationId: o[0]?.dotConversationId,
        avatarName: x?.display_name?.trim() || null,
        groupedHeadline: y,
        headline: y.map((e) => e.text).join(""),
        context:
          d + u + p > 1
            ? t.formatMessage(h.context, {
                page: e.page_title,
                types: ["mentions", "comments", "replies"].filter((e) => s[e] > 0).join("_"),
                ...s,
              })
            : e.page_title,
        body: "",
      }
    }
  },
  RaVl(e, t, a) {
    var n = a("meUz"),
      i = a("WoME"),
      r = a("G4E3"),
      l = a("To5n"),
      s = a("SPnB"),
      o = a("SGsN"),
      c = a("svjy"),
      d = a("heYt"),
      u = a("nlNF"),
      p = a("Zgpy"),
      f = a("rpnz"),
      m = a("BWJF"),
      g = a("e1xH"),
      h = a("m2t2"),
      _ = a("hlkZ"),
      y = a("atZq"),
      x = a("hEJC"),
      v = a("k6J1"),
      w = a("eShZ"),
      b = a("YklL"),
      k = a("P1uk"),
      j = a("RO6a"),
      I = a("PC7y"),
      A = a("BVar")
    function M(e, t, a, n) {
      let r = (0, l.Rr)(t ?? ""),
        s = new URLSearchParams(r.search).get("account_id")
      if (null != s && s !== a && !("personal" === s && n)) return null
      let o = e
      if (null != t) {
        let e = (0, l.B6)("/space/:pageId", r.pathname ?? "")?.params.pageId
        if (null == e || (null != o && e !== o)) return null
        o = e
      }
      if (null == o || !i.bS.test(o)) return null
      let c = new URLSearchParams({ review_access_requests: "1", review_access_requests_scope: "page" })
      return (null != s && c.set("account_id", s), { pageId: o, search: c })
    }
    function U(e, { destination: t }) {
      return "space-share" === t.type && e.get(g.pagesEnabled$) ? `/spaces/${encodeURIComponent(t.spaceId)}` : null
    }
    function E(e, t) {
      let a,
        { destination: n } = t
      if ("detail" === n.type || "space-share" === n.type) return null
      let r = "page-share" === n.type ? n.invitationId : void 0,
        o = t.pageId
      if ("page-access-review" === n.type) {
        let t = M(o, n.reviewPath, e.get(v.h7)?.accountId, e.get(s.MS))
        if (null == t) return null
        ;({ pageId: o, search: a } = t)
      } else null != r && (a = new URLSearchParams({ invitation_id: r }))
      if (null == o || !i.bS.test(o)) return null
      let c = "page" === n.type ? n.navigationTarget : void 0,
        { pathname: d, search: u } = (0, l.Rr)((0, i.yl)(o, c))
      return null == d || (0, x.uv)(d) !== o
        ? null
        : {
            pageId: o,
            pathname: d,
            pageSearch: u,
            navigationTarget: c,
            standalone: e.get(g.wc, d),
            invitationId: r,
            search: a,
          }
    }
    function N(e, { pageId: t, invitationId: a, standalone: n }) {
      let i = e.get(_.T5, t),
        r = e.get(_.QE, t, { enabled: !1 }),
        l = r.error ?? (null == r.data ? e.get(_.VB, t, { enabled: !1 }).error : null)
      return (
        i?.deleted_at != null ||
        (i?.access.can_read === !1 && null == a) ||
        (i?.site_project_id != null && (n || !e.get(g.bd))) ||
        P(l, null != a)
      )
    }
    function S(e) {
      return e.get(p.Ek) && "unavailable" !== e.get(d.v0)
    }
    function P(e, t) {
      return e instanceof w.FetchError && (410 === e.status || (!t && [403, 404].includes(e.status)))
    }
    a.d(
      t,
      {},
      {
        GO: M,
        Lg: function (e, t, a, n, i) {
          let r,
            l = e.get(k.DX),
            s = l?.openerKey ?? null
          if ("popover" !== n && null == s) return !1
          let d = E(e, a)
          if (null == d || ("preview" === n && (d.standalone || !e.get(k.d9) || N(e, d)))) return !1
          if ("page-access-review" === a.destination.type && !S(e))
            return (
              "preview" !== n &&
              (e
                .get(o.Id)
                .info(
                  e
                    .get(c.g)
                    .formatMessage({
                      id: "codex.pages.mentions.accessReviewUnavailable",
                      defaultMessage: "Page access request review is unavailable",
                      description:
                        "Toast shown when an Activity notification cannot open a Page access request for review",
                    }),
                ),
              !1)
            )
          let {
            pageId: p,
            pathname: f,
            pageSearch: _,
            navigationTarget: v,
            invitationId: w,
            search: A,
            standalone: M,
          } = d
          if (!M && !e.get(g.pagesEnabled$)) return !1
          let U = (0, I.p0)(e.get(u.x2)),
            P = "popover" !== n && U?.origin === s
          if ("preview" === n && P && U.notificationId === a.id)
            return (null != i && null != U.clickKey && (0, b.ln)(e, i, p, U.clickKey), !0)
          let T = "popover" !== n && null != l
          r =
            M || null != A || T
              ? {
                  pathname: T && e.get(y.kJ) ? (0, x.xB)(p, `activity-${l.openerKey}`) : f,
                  search: A?.toString() ?? _,
                  hash: M && a.blockId ? `#${encodeURIComponent(a.blockId)}` : void 0,
                }
              : (0, m.E)(e, p, { navigationTarget: v })
          let D = {
            sidebarPrimaryContent: !0,
            ...(T && "preview" === n ? { activityInbox: l } : {}),
            activityPage: {
              origin: "preview" === n ? s : null,
              pathname: r.pathname ?? f,
              notificationId: a.id,
              ...(null == i ? {} : { clickKey: (0, b.ln)(e, i, p) }),
              invitationId: w,
            },
          }
          return (
            (0, h.J1)(e, p, { navigate: t, to: r, state: D, replace: P }),
            "popover" !== n && a.unread && "page-access-review" === a.destination.type && (0, j.$)(e, a),
            !0
          )
        },
        wT: function (e, t) {
          let { destination: a } = t
          if ("detail" === a.type)
            return ("workspace_join_requested" === t.kind && null != e.get(_.DO)) || null != a.usageRequestId
              ? {}
              : null
          if ("space-share" === a.type) {
            let i = U(e, t)
            if (null == i) return null
            let { data: r, error: l } = e.get(_.ZQ, a.spaceId, { enabled: !1 })
            return r?.deleted_at != null || P(l, null != a.invitationId) ? null : { href: new URL(i, n.WaA).href }
          }
          let i = E(e, t)
          if (null == i || (!i.standalone && !e.get(g.pagesEnabled$)) || ("page-access-review" === a.type && !S(e)))
            return null
          let { pageId: l, pageSearch: s } = i
          if (N(e, i)) return null
          if ((0, f.sD)(l)) return {}
          let o = new URL((0, r.fM)(l, t.blockId))
          return ("page" === a.type && (o.search = s ?? ""), { href: o.href })
        },
        wU: function (e, t, a, n) {
          let i = U(e, a)
          return (
            null != i &&
            ((0, A.WE)(e, "destination_handoff", n.tags), t(i, { state: { sidebarPrimaryContent: !0 } }), !0)
          )
        },
      },
    )
  },
  RO6a(e, t, a) {
    var n = a("Bl5Q"),
      i = a("SPnB"),
      r = a("Kwur"),
      l = a("SGsN"),
      s = a("svjy"),
      o = a("e1xH"),
      c = a("hlkZ"),
      d = a("eShZ"),
      u = a("ZAqb"),
      p = a("rLnD"),
      f = a("yYNr")
    async function m(e, t, a = "all", g = !0) {
      let h = e.get(c.DO),
        _ = e.get(i.chatGptAuthenticatedUserId$),
        y = e.get(i.o8)
      if (null == h || null == _ || null == y) return
      let x = (0, c.hI)(e, h, _),
        v = { ...(0, f.HC)(h, y), signal: x.signal },
        w = ["space", "notifications-inbox", h, _],
        b = new Date().toISOString(),
        k = new Set()
      try {
        let i =
          g && "all" === a && e.get(p.fy)
            ? e.queryClient.getQueryData(["space", "notifications-grouped-inbox", h, _])
            : void 0
        if (i?.pages[0] != null || t?.groupReadToken !== void 0)
          return void (await (async function (e, t, a, i) {
            let l = new Map()
            function s(e) {
              for (let t of e?.items ?? [])
                if ("page_activity" === t.type && null != t.read_token) {
                  let e = `page:${t.page_id}`
                  l.has(e) ||
                    l.set(e, { id: e, kind: t.latest_event.kind, pageId: t.page_id, groupReadToken: t.read_token })
                } else if ("notification_group" === t.type && null != t.read_token) {
                  let e = `group:${t.group_kind}`
                  l.has(e) || l.set(e, { id: e, kind: "workspace_join_requested", groupReadToken: t.read_token })
                } else
                  "notification" === t.type &&
                    null == t.read_at &&
                    l.set(t.notification_id, { id: t.notification_id, kind: t.notification_kind })
            }
            if (i) l.set(i.id, i)
            else {
              a.forEach(s)
              let e = a.at(-1)?.next_cursor
              for (; e;) {
                let a = await (0, f.yG)(t, e, { includeDisplayDetails: !1 })
                ;(s(a), (e = a.next_cursor))
              }
            }
            if (!l.size) return
            let o = !1
            try {
              await (0, n.Ay)(
                l.values(),
                async (e) => {
                  if (void 0 !== e.groupReadToken) {
                    if (!e.groupReadToken) return
                    try {
                      "workspace_join_requested" === e.kind
                        ? ((o = !0),
                          await r.Request.safePost("/notifications/groups/workspace_join_requests/read", {
                            ...t,
                            requestBody: { read_token: e.groupReadToken },
                          }))
                        : e.pageId &&
                          (await r.Request.safePost("/notifications/pages/{page_id}/read", {
                            ...t,
                            parameters: { path: { page_id: e.pageId } },
                            requestBody: { read_token: e.groupReadToken },
                          }))
                    } catch (e) {
                      if (!(e instanceof d.FetchError && 409 === e.status)) throw e
                      o = !0
                      return
                    }
                  } else
                    await r.Request.safePost("/notifications/{notification_id}/read", {
                      ...t,
                      parameters: { path: { notification_id: e.id } },
                    })
                  o = !0
                },
                { concurrency: 4, stopOnError: !1, signal: t.signal },
              )
            } finally {
              if (o && !t.signal.aborted) {
                e.query.invalidate(f.e)
                let a = await e.get(f.Ux).refetch(),
                  n = a.data?.pages[0]?.counts.unread_count
                a.isSuccess &&
                  null != n &&
                  !t.signal.aborted &&
                  e.get(f.rJ).dataUpdatedAt <= a.dataUpdatedAt &&
                  e.query.setData(f.rJ, n)
              }
            }
          })(e, v, i?.pages ?? [], t))
        let l = new Map()
        if (null != t) l.set(t.id, t.kind)
        else {
          let t = e.queryClient.getQueryData(w)?.pages
          if (null == t || 0 === t.length) return
          function j(e) {
            for (let t of e.items)
              null != t.read_at ||
                ("all" !== a && (0, u.bB)(t.notification_kind)) ||
                l.set(t.notification_id, t.notification_kind)
          }
          t.forEach(j)
          let n = new Set(),
            i = t.at(-1)?.next_cursor ?? void 0
          for (; null != i;) {
            if (n.has(i)) throw Error("Repeated notification inbox cursor")
            n.add(i)
            let e = await (0, f.Ct)(v, i, { includeDisplayDetails: !1 })
            ;(j(e), (i = e.next_cursor ?? void 0))
          }
        }
        await (0, n.Ay)(
          l,
          async ([t, a]) => {
            let n = { ...v, parameters: { path: { notification_id: t } } }
            try {
              await r.Request.safePost("/notifications/{notification_id}/read", n)
            } catch (t) {
              if (!(0, f.DV)(t) || !(0, u.bB)(a) || !e.get(o.pagesEnabled$)) throw t
              await r.Request.safePost("/pages/mentions/inbox/{notification_id}/read", n)
            }
            k.add(t)
          },
          { concurrency: 4, stopOnError: !1, signal: x.signal },
        )
      } catch {
        x.signal.aborted ||
          e
            .get(l.Id)
            .danger(
              e
                .get(s.g)
                .formatMessage({
                  id: "codex.activity.markReadError",
                  defaultMessage: "Couldn\u2019t mark notifications as read. Try again.",
                  description: "Error when one or more Activity inbox read updates fail",
                }),
              { errorAnalytics: { toastId: "codex.activity.markReadError" } },
            )
      } finally {
        x.stop()
      }
      if (x.signal.aborted || 0 === k.size) return
      let I =
          e.queryClient
            .getQueryData(w)
            ?.pages.flatMap((e) => e.items)
            .filter((e) => null == e.read_at && k.has(e.notification_id)).length ?? 0,
        A = (e) => (k.has(e.notification_id) && null == e.read_at ? { ...e, read_at: b } : e)
      for (let t of (e.query.setData(f.dH, (e) =>
        null == e ? e : { ...e, pages: e.pages.map((e) => ({ ...e, items: e.items.map(A) })) },
      ),
      [!1, !0]))
        e.query.setData(f.Uv, t, (e) =>
          null == e
            ? e
            : {
                ...e,
                pages: e.pages.map((e) => ({
                  ...e,
                  items: t ? e.items.filter((e) => !k.has(e.notification_id)) : e.items.map(A),
                })),
              },
        )
      if (
        (e.query.setData(f.rJ, (e) => (null == e ? e : Math.max(0, e - I))),
        e.queryClient.setQueriesData({ queryKey: ["space", "comment-notifications", h, _] }, (e) =>
          e?.some((e) => k.has(e.notification_id)) ? e.filter((e) => !k.has(e.notification_id)) : void 0,
        ),
        e.query.invalidate(f.e),
        !g && (t?.kind === "workspace_join_requested" || t?.kind === "workspace_usage_requested") && e.get(p.fy))
      ) {
        let t = e.get(f.Ux)
        t.data?.pages[0] != null && (await t.refetch())
      }
      if ("all" === a && (null == t || I < k.size)) {
        let t = ["space", "notifications-unread-count", h, _],
          a = e.queryClient.getQueryState(t)?.dataUpdatedAt
        try {
          let { unread_count: n } = await r.Request.safeGet("/notifications/counts", v)
          e.queryClient.getQueryState(t)?.dataUpdatedAt === a && e.queryClient.setQueryData(t, n)
        } catch {
          e.queryClient.invalidateQueries({ queryKey: t, exact: !0 })
        }
      }
    }
    a.d(
      t,
      {},
      {
        $: async function (e, t, { useGroupedInbox: a = !0 } = {}) {
          await m(e, t, "all", a)
        },
        K: async function (e, t = "all") {
          await m(e, void 0, t)
        },
      },
    )
  },
  pyQg(e, t, a) {
    a.d(
      t,
      {},
      {
        g: function (e, t, a) {
          let n = a?.trim().split(/\s+/u)[0]
          return e.formatMessage(
            {
              id: "codex.pages.activity.agentActorName",
              defaultMessage:
                "{isDot, select, true {{hasOwner, select, true {{owner}\u2019s {dot}} other {{dot}}}} other {ChatGPT}}",
            },
            { isDot: "o" === t, hasOwner: !!n, owner: n, dot: "dot" },
          )
        },
      },
    )
  },
  eIeP(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      r = a("IWSp"),
      l = a("zOWn")
    a.d(
      t,
      {},
      {
        K: function (e) {
          let t,
            a = (0, i.c)(2),
            { agentKind: s } = e
          return (
            a[0] !== s
              ? ((t =
                  "o" === s
                    ? (0, n.jsx)(l.r, { className: "size-8", conversationId: void 0 })
                    : (0, n.jsx)(r.A, { "aria-hidden": !0, className: "size-8" })),
                (a[0] = s),
                (a[1] = t))
              : (t = a[1]),
            t
          )
        },
      },
    )
  },
  miD5(e, t, a) {
    a.d(t, { PageActivityMenu: () => eh })
    var n = a("alUj"),
      i = a("niyd"),
      r = a("RqCy"),
      l = a("QBk8"),
      s = a("JyQW"),
      o = a("xvF4")
    let c = (0, o.a)({
        name: "bell-light-24",
        canvas: {
          width: 24,
          height: 24,
          viewBox: "0 0 24 24",
          frame: { x: 0, y: 0, width: 24, height: 24 },
          inkBounds: { x: 2.969727, y: 2, width: 18.060524, height: 20 },
          visualBounds: { x: 2.969727, y: 2, width: 18.060524, height: 20 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 2.969727, y: 2, width: 18.060524, height: 20 },
          center: { x: 11.999989, y: 12 },
          insets: { top: 2, right: 2.969749, bottom: 2, left: 2.969727 },
          anchors: { frame: { x: 12, y: 12 }, ink: { x: 11.999989, y: 12 }, foreground: { x: 11.999989, y: 12 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M12 2.00625c2.15625 0 3.9375 0.73125 5.19375 2.00625 1.25625 1.25625 1.95 2.98125 2.04375 4.85625l0.1875 3.65625c0.01875 0.1875 0.05625 0.35625 0.15 0.50625l1.2375 2.4c0.24375 0.4875 0.31875 1.125 0.05625 1.66875-0.3 0.58125-0.9 0.9-1.63125 0.9h-2.55c-0.35625 2.26875-2.325 3.99375-4.6875 3.99375-2.3625 0-4.33125-1.725-4.6875-3.99375h-2.55c-0.73125 0-1.33125-0.31875-1.6125-0.9-0.24375-0.4875-0.225-1.0125-0.0375-1.48125l0.075-0.1875 1.2375-2.4c0.09375-0.15 0.13125-0.31875 0.15-0.50625l0.1875-3.65625c0.09375-1.875 0.7875-3.6 2.04375-4.85625 1.25625-1.275 3.0375-2.00625 5.19375-2.00625zM8.83125 18c0.3375 1.425 1.63125 2.49375 3.16875 2.49375 1.5375 0 2.83125-1.06875 3.16875-2.49375h-6.3375zM12 3.50625c-1.8 0-3.1875 0.6-4.14375 1.55625-0.95625 0.95625-1.51875 2.325-1.6125 3.88125l-0.16875 3.65625c-0.01875 0.39375-0.13125 0.7875-0.3 1.125l-1.2375 2.4c-0.09375 0.16875-0.075 0.28125-0.05625 0.3 0 0.01875 0.01875 0.01875 0.0375 0.0375 0.01875 0 0.09375 0.0375 0.24375 0.0375h14.475c0.15 0 0.225-0.0375 0.24375-0.0375 0.01875-0.01875 0.0375-0.01875 0.0375-0.0375 0.01875-0.01875 0.0375-0.13125-0.05625-0.3l-1.21875-2.4c-0.1875-0.3375-0.3-0.73125-0.31875-1.125l-0.16875-3.65625c-0.09375-1.55625-0.65625-2.925-1.6125-3.88125-0.95625-0.95625-2.34375-1.55625-4.14375-1.55625z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
        ],
      }),
      d = (0, o.a)({
        name: "exclamation-mark-triangle-regular-20",
        canvas: {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          frame: { x: 0, y: 0, width: 20, height: 20 },
          inkBounds: { x: 1.259277, y: 2.321777, width: 17.481201, height: 15.219971 },
          visualBounds: { x: 1.259277, y: 2.321777, width: 17.481201, height: 15.219971 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 1.259277, y: 2.321777, width: 17.481201, height: 15.219971 },
          center: { x: 9.999878, y: 9.931763 },
          insets: { top: 2.321777, right: 1.259522, bottom: 2.458252, left: 1.259277 },
          anchors: {
            frame: { x: 10, y: 10 },
            ink: { x: 9.999878, y: 9.931763 },
            foreground: { x: 9.999878, y: 9.931763 },
          },
        },
        capabilities: ["icon"],
        body: [
          '<path fill-rule="evenodd" clip-rule="evenodd" d="M10 12.34375c0.6875 0 1.23438 0.5625 1.23438 1.23438 0 0.6875-0.54688 1.25-1.23438 1.25-0.6875 0-1.23437-0.5625-1.23437-1.25 0-0.67188 0.54687-1.23438 1.23437-1.23438z" fill="currentColor"/> <path d="M10 7.04688c0.48438 0 0.875 0.39062 0.875 0.875v2.70312c0 0.48438-0.39062 0.875-0.875 0.875-0.48437 0-0.875-0.39062-0.875-0.875v-2.70312c0-0.48438 0.39063-0.875 0.875-0.875z" fill="currentColor"/> <path fill-rule="evenodd" clip-rule="evenodd" d="M7.82813 3.53125c1-1.60937 3.34375-1.60937 4.34375 0l6.1875 10.14063c1.04687 1.70312-0.1875 3.875-2.17188 3.875h-12.375c-2 0-3.21875-2.17188-2.17187-3.875l6.1875-10.14063zM10.67188 4.45313c-0.3125-0.5-1.03125-0.5-1.34375 0l-6.20313 10.14062c-0.3125 0.51563 0.0625 1.20313 0.6875 1.20313h12.375c0.625 0 1-0.6875 0.6875-1.20313l-6.20312-10.14062z" fill="currentColor"/>',
        ],
      })
    var u = a("zLxM"),
      p = a("on57"),
      f = a("fo2r"),
      m = a("AApV"),
      g = a("VsZQ"),
      h = a("Uokk"),
      _ = a("To5n"),
      y = a("rLEB"),
      x = a("RU3e"),
      v = a("SPnB"),
      w = a("Kwur"),
      b = a("ygO2"),
      k = a("LMw7"),
      j = a("MrQ5"),
      I = a("xs0e"),
      A = a("HOLv"),
      M = a("bVeK"),
      U = a("wZQ4"),
      E = a("FrrB"),
      N = a("OElI"),
      S = a("nzx4"),
      P = a("zkPp"),
      T = a("zWqe"),
      D = a("RNul"),
      C = a("UxN3"),
      q = a("KIKs"),
      R = a("aDEf"),
      O = a("IyAC"),
      L = a("NRR1"),
      W = a("BWJF"),
      z = a("e1xH"),
      G = a("VilR"),
      F = a("m2t2"),
      $ = a("UOwN"),
      V = a("zOWn"),
      B = a("Adh7"),
      K = a("hlkZ"),
      H = a("uAks"),
      Q = a("yGJW"),
      Y = a("k6J1"),
      X = a("OWtl"),
      J = a("khOd"),
      Z = a("jc85"),
      ee = a("eShZ")
    function et(e) {
      let t,
        a,
        r,
        l = (0, i.c)(12),
        { actions: s, ariaLabel: o, children: c, compact: d, ref: u, tabIndex: f, title: m } = e,
        g = !(void 0 !== d && d) && "flex-1"
      return (
        l[0] !== g ? ((t = (0, p.A)("flex min-h-0 flex-col gap-2", g)), (l[0] = g), (l[1] = t)) : (t = l[1]),
        l[2] !== s || l[3] !== m
          ? ((a =
              null != m || null != s
                ? (0, n.jsxs)("div", {
                    className: "flex min-h-9 flex-wrap items-center justify-between gap-2",
                    children: [
                      (0, n.jsx)("h2", { className: "text-base font-medium", children: m }),
                      (0, n.jsx)("div", { className: "flex flex-wrap items-center gap-2", children: s }),
                    ],
                  })
                : null),
            (l[2] = s),
            (l[3] = m),
            (l[4] = a))
          : (a = l[4]),
        l[5] !== o || l[6] !== c || l[7] !== u || l[8] !== t || l[9] !== a || l[10] !== f
          ? ((r = (0, n.jsxs)("section", { ref: u, "aria-label": o, className: t, tabIndex: f, children: [a, c] })),
            (l[5] = o),
            (l[6] = c),
            (l[7] = u),
            (l[8] = t),
            (l[9] = a),
            (l[10] = f),
            (l[11] = r))
          : (r = l[11]),
        r
      )
    }
    var ea = a("YklL"),
      en = a("FRRI"),
      ei = a("ZAqb"),
      er = a("RaVl"),
      el = a("RO6a"),
      es = a("pyQg"),
      eo = a("eIeP"),
      ec = a("rLnD"),
      ed = a("yYNr"),
      eu = a("BVar"),
      ep = a("TkkN")
    let ef = (0, f.i1)(X.u, (e, { get: t }) => {
        let a = new Map()
        for (let n of e) {
          let e = t(K.VB, n),
            i = e.data?.metadata
          e.isSuccess &&
            i?.page_id === n &&
            i.access.can_read &&
            null == i.deleted_at &&
            !1 !== i.display_metadata_included &&
            i.title?.trim() &&
            a.set(n, i.title)
        }
        return a
      }),
      em = (0, f.i1)(X.u, (e, { get: t }) => {
        let a = t(L.DO),
          n = t(v.chatGptAuthenticatedUserId$),
          i = new Map()
        if (!a || !n) return i
        for (let { spaceId: r, invitationId: l } of e) {
          if (!l) continue
          let e = t(G.V, { accountId: a, userId: n, target: { kind: "space", id: r }, invitationId: l })
          e && i.set(l, e)
        }
        return i
      }),
      eg = (0, f.i1)(
        X.u,
        (e, { get: t }) => (
          !1 !== t(x.$O) &&
            null != t(v.o8) &&
            null != t(L.DO) &&
            (t(z.pagesEnabled$) && t(ed.Uv, e), t(ec.MF) && t(ed.dH)),
          null
        ),
      )
    function eh(e) {
      let t,
        a,
        r,
        o,
        c,
        d,
        u,
        p,
        _,
        y,
        x,
        v,
        w,
        k = (0, i.c)(40),
        { defaultOpen: j, onOpenPage: I, isCurrent: A, sidebar: U } = e,
        E = void 0 !== U && U,
        N = (0, f.gh)(X.u),
        P = (0, g.A)(),
        T = (0, m.useId)(),
        [D, q] = (0, m.useState)(void 0 !== j && j),
        R = (0, f.Ul)(ed.JY),
        O = (0, f.Ul)(en.kv),
        L = (0, f._U)(null == O ? null : en.DL, O ?? "")
      ;(0, f._U)(eg, L?.unreadOnly ?? !1)
      let W = (0, f.Ul)(J.GB)
      k[0] !== R || k[1] !== P
        ? ((t = R
            ? P.formatMessage({
                id: "codex.pages.mentions.activityUnread",
                defaultMessage: "Notifications, unread items",
              })
            : P.formatMessage({ id: "codex.pages.mentions.activity", defaultMessage: "Notifications" })),
          (k[0] = R),
          (k[1] = P),
          (k[2] = t))
        : (t = k[2])
      let z = t,
        G = R ? M.$z2 : M.k2u,
        F = R ? "[--accent-icon:var(--color-accent)]" : void 0
      k[3] !== G || k[4] !== R || k[5] !== F || k[6] !== E || k[7] !== W
        ? ((a =
            E || W
              ? (0, n.jsx)(C.b5, { className: F, icon: R ? { 16: M.qq0, 20: M.$z2 } : { 16: M.xn8, 20: M.k2u } })
              : (0, n.jsx)(G, { className: F })),
          (k[3] = G),
          (k[4] = R),
          (k[5] = F),
          (k[6] = E),
          (k[7] = W),
          (k[8] = a))
        : (a = k[8])
      let $ = a
      k[9] !== N
        ? ((r = () => {
            ;(0, Q.yy)(N, l.CodexSpacesNotificationBellClicked, {})
          }),
          (k[9] = N),
          (k[10] = r))
        : (r = k[10])
      let V = r
      k[11] === Symbol.for("react.memo_cache_sentinel")
        ? ((o = (0, n.jsx)(h.A, { id: "codex.pages.mentions.activity", defaultMessage: "Notifications" })), (k[11] = o))
        : (o = k[11])
      let B = E ? "bottom" : "top"
      ;(k[12] !== $ || k[13] !== z || k[14] !== E
        ? ((c = E
            ? (0, n.jsx)(Z.sH, { "aria-label": z, uniform: !0, children: $ })
            : (0, n.jsx)(b.$, { color: "ghost", size: "inputIcon", radius: "full", "aria-label": z, children: $ })),
          (k[12] = $),
          (k[13] = z),
          (k[14] = E),
          (k[15] = c))
        : (c = k[15]),
        k[16] !== V || k[17] !== c
          ? ((d = (0, n.jsx)(S.Wv, { asChild: !0, onClick: V, children: c })), (k[16] = V), (k[17] = c), (k[18] = d))
          : (d = k[18]),
        k[19] !== B || k[20] !== d
          ? ((u = (0, n.jsx)(s.m, { content: o, side: B, children: d })), (k[19] = B), (k[20] = d), (k[21] = u))
          : (u = k[21]))
      let K = E ? "start" : "end"
      return (
        k[22] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, n.jsx)(h.A, { ...ep.v })), (k[22] = p))
          : (p = k[22]),
        k[23] !== T
          ? ((_ = (0, n.jsx)(S.eO, { id: T, className: "sr-only", children: p })), (k[23] = T), (k[24] = _))
          : (_ = k[24]),
        k[25] !== A || k[26] !== I || k[27] !== D
          ? ((y = D ? (0, n.jsx)(e_, { onOpen: () => q(!1), onOpenPage: I, isCurrent: A }) : null),
            (k[25] = A),
            (k[26] = I),
            (k[27] = D),
            (k[28] = y))
          : (y = k[28]),
        k[29] !== _ || k[30] !== y
          ? ((x = (0, n.jsxs)("div", { className: "flex flex-col", children: [_, y] })),
            (k[29] = _),
            (k[30] = y),
            (k[31] = x))
          : (x = k[31]),
        k[32] !== K || k[33] !== x || k[34] !== T
          ? ((v = (0, n.jsx)(S.hl, {
              align: K,
              size: "large",
              opaque: !0,
              disablePadding: !0,
              "aria-labelledby": T,
              children: x,
            })),
            (k[32] = K),
            (k[33] = x),
            (k[34] = T),
            (k[35] = v))
          : (v = k[35]),
        k[36] !== D || k[37] !== u || k[38] !== v
          ? ((w = (0, n.jsxs)(S.AM, { open: D, onOpenChange: q, children: [u, v] })),
            (k[36] = D),
            (k[37] = u),
            (k[38] = v),
            (k[39] = w))
          : (w = k[39]),
        w
      )
    }
    function e_(e) {
      let t,
        a,
        r,
        l,
        s = (0, i.c)(7),
        o = (0, f.gh)(X.u),
        c = (0, m.useRef)(null),
        d = void 0 === e.searchQuery ? "popover" : "space_feed"
      return (
        s[0] !== o || s[1] !== d
          ? ((t = () => {
              if (null != c.current)
                return (0, eu.lb)(o, c.current, () => {
                  ;(0, eu.WE)(o, "inbox_visible", { inbox_surface: d })
                })
            }),
            (a = [o, d]),
            (s[0] = o),
            (s[1] = d),
            (s[2] = t),
            (s[3] = a))
          : ((t = s[2]), (a = s[3])),
        (0, m.useEffect)(t, a),
        s[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, n.jsx)("span", { ref: c, className: "pointer-events-none absolute inset-x-0 top-0 h-px" })),
            (s[4] = r))
          : (r = s[4]),
        s[5] !== e
          ? ((l = (0, n.jsxs)("div", { className: "relative", children: [r, (0, n.jsx)(ey, { ...e })] })),
            (s[5] = e),
            (s[6] = l))
          : (l = s[6]),
        l
      )
    }
    function ey(e) {
      let t,
        a,
        l,
        o,
        x,
        S,
        C,
        G,
        V,
        K,
        Q,
        J,
        Z,
        eo,
        eg,
        eh,
        e_,
        ey,
        ev,
        eb = (0, i.c)(175),
        { searchQuery: eE, onOpen: eN, onOpenPage: eS, isCurrent: eP } = e,
        eT = (0, f.gh)(X.u),
        eD = (0, g.A)(),
        eC = (0, _.Zp)(),
        eq = (0, f.Ul)(L.DO),
        eR = (0, f.Ul)(v.chatGptAuthenticatedUserId$),
        eO = (0, f.Ul)(L.jv),
        eL = (0, f.Ul)(L.$M),
        eW = (0, f.Ul)(Y.h7),
        ez = (0, f.Ul)(v.MS),
        eG = (0, m.useRef)(null),
        [eF, e$] = (0, m.useState)(!1),
        eV = (0, f.Ul)(void 0 === eE ? en.kv : null),
        eB = (0, f.Ul)(void 0 === eE ? z.Vy : null),
        { category: eK, unreadOnly: eH } = (0, f._U)(null == eV ? null : en.DL, eV ?? "") ?? en.S7,
        eQ = (0, m.useDeferredValue)(!0, void 0 !== eE),
        { data: eY } = (0, f.Ul)(ed.e),
        eX = (0, f.Ul)(ed.V6),
        eJ = (0, f.Ul)(ec.MF),
        [eZ, e0] = (0, m.useState)(!1),
        e1 = (0, r.Ss)(eJ ? ed.rJ : null),
        e5 = (0, f.Ul)(eJ ? ed.dH : null),
        e2 = (0, q.wv)()
      eb[0] !== e2 ? ((t = new Date(e2).setHours(0, 0, 0, 0)), (eb[0] = e2), (eb[1] = t)) : (t = eb[1])
      let e3 = t,
        e7 = new Date(e3)
      e7.setDate(e7.getDate() - 1)
      let e8 = (e) => {
          let t = Date.parse(e.created_at)
          return t >= e3 ? "today" : t >= e7.getTime() ? "yesterday" : "earlier"
        },
        e6 = (0, f._U)(ed.Uv, eH),
        e4 = (0, f.Ul)(z.pagesEnabled$),
        e9 = ("mentions" !== eK || e4) && ("shares" !== eK || eJ) ? eK : "all",
        te = e4 && "shares" !== e9 ? e6 : null,
        tt = "mentions" === e9 ? null : e5,
        ta = te?.data?.pages,
        tn = tt?.data?.pages,
        ti = ta?.flatMap(eA),
        tr = tn?.flatMap((e) =>
          e.items.filter((e) =>
            "shares" === e9 ? "direct_share" === e.notification_kind : !(0, ei.bB)(e.notification_kind),
          ),
        )
      eb[2] !== ta ? ((a = eM(ta)), (eb[2] = ta), (eb[3] = a)) : (a = eb[3])
      let tl = a
      eb[4] !== tn ? ((l = eM(tn)), (eb[4] = tn), (eb[5] = l)) : (l = eb[5])
      let ts = l,
        to = Math.max(tl, ts),
        tc = te?.hasNextPage && tl === to,
        td = tt?.hasNextPage && ts === to,
        tu = tc || td,
        tp = te?.isError || tt?.isError,
        tf = te?.isPending || tt?.isPending,
        tm = (eE ?? "").trim().toLocaleLowerCase()
      eb[6] !== eW?.accountId || eb[7] !== eD || eb[8] !== ez
        ? ((o = (e) => {
            let t = (0, ei.LM)(e, void 0, eD, "compact"),
              { destination: a } = t,
              n = "page-share" === a.type || "space-share" === a.type || "page-access-review" === a.type ? t : null,
              i =
                "page-access-review" === a.type
                  ? (0, er.GO)(t.pageId, a.reviewPath, eW?.accountId, ez)?.pageId
                  : n?.pageId
            return { item: e, activity: t, action: n, pageId: i }
          }),
          (eb[6] = eW?.accountId),
          (eb[7] = eD),
          (eb[8] = ez),
          (eb[9] = o))
        : (o = eb[9])
      let tg = (tr ?? []).map(o),
        th = (0, f._U)(ef, [...new Set(tg.flatMap(eI))]),
        t_ = (0, f._U)(em, tg.flatMap(ej))
      eb[10] !== eD || eb[11] !== th || eb[12] !== t_
        ? ((x = (e) => {
            let { item: t, activity: a, action: n, pageId: i } = e,
              r = a.destination,
              l = null == i ? void 0 : th.get(i),
              s = t.payload.resource_title
            "space-share" === r.type && r.invitationId
              ? (s = t_.get(r.invitationId) ?? s)
              : "page-share" === r.type && i && (s = l)
            let o =
              "page-access-review" !== r.type && n && "string" == typeof s && s.trim()
                ? eD.formatMessage(
                    {
                      id: "codex.pages.activity.namedPageShare",
                      defaultMessage:
                        "{knownActor, select, true {{actor} shared {page} with you} other {{page} was shared with you}}",
                    },
                    { knownActor: !!n.actor, actor: n.actor, page: s },
                  )
                : a.headline
            return {
              ...t,
              displayTitle: o,
              action: n,
              pageId: i,
              requestPageTitle: "page-access-review" === r.type ? l : void 0,
              usageRequestId: "detail" === r.type ? r.usageRequestId : void 0,
              sourceRow: t,
            }
          }),
          (eb[10] = eD),
          (eb[11] = th),
          (eb[12] = t_),
          (eb[13] = x))
        : (x = eb[13])
      let ty = tg.map(x),
        tx = null != tn ? [...(ti ?? []), ...ty].filter((e) => Date.parse(e.created_at) >= to).sort(ek) : ti,
        tv = tx?.filter(
          (e) =>
            (!eH || null == e.read_at) &&
            (!tm ||
              ("displayTitle" in e
                ? e.displayTitle.toLocaleLowerCase().includes(tm) ||
                  e.requestPageTitle?.toLocaleLowerCase().includes(tm)
                : e.page_title.toLocaleLowerCase().includes(tm) ||
                  e.actor_display_name?.toLocaleLowerCase().includes(tm) ||
                  ("agent" === e.actor_type &&
                    (0, es.g)(eD, e.agent_kind, e.actor_display_name).toLocaleLowerCase().includes(tm)))),
        ),
        tw = void 0 === eE || eF || tm ? tv : tv?.slice(0, 3),
        tb = void 0 === eE ? "popover" : "space_feed",
        tk = tw?.[0],
        tj = tk?.notification_id,
        tI = tk?.notification_kind ?? "page_mention",
        tA = (0, m.useRef)(null)
      ;(0, m.useEffect)(() => {
        if (null != tj && null != tA.current) return (0, eu.jW)(eT, tA.current, tI, tb)
      }, [eT, tb, tj, tI])
      let tM = null != tk && "sourceRow" in tk ? tk.sourceRow : tk,
        tU = null != tk && null == tk.read_at
      ;((0, m.useEffect)(() => {
        if (null != tM && null != tA.current) return (0, eu.nn)(eT, tM, tA.current, tU, tb)
      }, [eT, tb, tM, tU]),
        eb[14] !== eq ||
        eb[15] !== eP ||
        eb[16] !== eC ||
        eb[17] !== eN ||
        eb[18] !== eS ||
        eb[19] !== eL ||
        eb[20] !== eT ||
        eb[21] !== tb ||
        eb[22] !== eR ||
        eb[23] !== eO
          ? ((S = async (e) => {
              if (
                null == eq ||
                null == eL ||
                !eT.get(z.pagesEnabled$) ||
                !(eP?.() ?? !0) ||
                eT.get(L.DO) !== eq ||
                eT.get(v.chatGptAuthenticatedUserId$) !== eR ||
                eT.get(L.jv) !== eO ||
                eT.get(L.$M) !== eL
              )
                return
              let t = (0, ea.m0)(eT, e.notification_kind ?? "page_mention", "page", tb),
                a = (0, ea.ln)(eT, t, e.page_id),
                n = {
                  inboxClickKey: a,
                  navigationTarget: {
                    mentionId: e.mention_id || void 0,
                    blockId: e.block_id,
                    threadId: e.thread_id ?? void 0,
                    messageId: e.message_id ?? void 0,
                    requestId: e.notification_id,
                  },
                }
              ;(eN?.(),
                null != eS
                  ? eS(e.page_id, n)
                  : (0, F.J1)(eT, e.page_id, {
                      navigate: eC,
                      to: (0, W.E)(eT, e.page_id, n),
                      state: { inboxClickKey: a },
                    }))
              let i = (0, L.hI)(eT, eq, eR, eO, eL)
              await (async () => {
                try {
                  if (i.signal.aborted) return
                  let t = await w.Request.safeGet("/pages/mentions/inbox/{notification_id}", {
                    parameters: { path: { notification_id: e.notification_id } },
                    ...(0, ed.HC)(eq, eL),
                    cache: "no-store",
                    signal: i.signal,
                  })
                  if (
                    i.signal.aborted ||
                    !eT.get(z.pagesEnabled$) ||
                    t.notification_id !== e.notification_id ||
                    t.page_id !== e.page_id ||
                    null != t.read_at
                  )
                    return
                  eT.get(ec.MF)
                    ? (0, el.$)(
                        eT,
                        { id: t.notification_id, kind: t.notification_kind ?? "page_mention" },
                        { useGroupedInbox: !1 },
                      )
                    : (0, ed.av)(eT, t)
                } catch (a) {
                  if (i.signal.aborted || !eT.get(z.pagesEnabled$)) return
                  let t = a instanceof ee.FetchError && [403, 404, 410].includes(a.status)
                  for (let a of [!1, !0])
                    (t &&
                      eT.query.setData(ed.Uv, a, (t) =>
                        null == t
                          ? t
                          : {
                              ...t,
                              pages: t.pages.map((t) => ({
                                ...t,
                                items: t.items.filter((t) => t.notification_id !== e.notification_id),
                              })),
                            },
                      ),
                      eT.query.invalidate(ed.Uv, a))
                  eT.query.invalidate(ed.e)
                }
              })().finally(() => i.stop())
            }),
            (eb[14] = eq),
            (eb[15] = eP),
            (eb[16] = eC),
            (eb[17] = eN),
            (eb[18] = eS),
            (eb[19] = eL),
            (eb[20] = eT),
            (eb[21] = tb),
            (eb[22] = eR),
            (eb[23] = eO),
            (eb[24] = S))
          : (S = eb[24]))
      let tE = S,
        tN =
          tm || "all" !== e9
            ? (0, n.jsx)(h.A, { id: "codex.pages.mentions.noMatches", defaultMessage: "No matching notifications" })
            : (0, n.jsx)(h.A, {
                id: "codex.pages.mentions.noUnreadNotifications",
                defaultMessage: "No unread notifications",
              }),
        tS = null
      if (tw?.length === 0 && !tp && !tf && !tu) {
        let e
        ;(eb[25] !== tN ? ((e = (0, n.jsx)(k.Q, { children: tN })), (eb[25] = tN), (eb[26] = e)) : (e = eb[26]),
          (tS = e))
      }
      eb[27] === Symbol.for("react.memo_cache_sentinel")
        ? ((C = (0, n.jsx)(h.A, {
            id: "codex.pages.mentions.inboxLoading",
            defaultMessage: "Loading notifications\u2026",
          })),
          (eb[27] = C))
        : (C = eb[27])
      let tP = C
      ;(eb[28] !== tf || eb[29] !== tP || eb[30] !== eE
        ? ((G =
            tf && void 0 !== eE
              ? (0, n.jsxs)(k.Q, { role: "status", children: [(0, n.jsx)(D.y, { className: "icon-xs" }), tP] })
              : null),
          (eb[28] = tf),
          (eb[29] = tP),
          (eb[30] = eE),
          (eb[31] = G))
        : (G = eb[31]),
        eb[32] !== tp || eb[33] !== te || eb[34] !== tt
          ? ((V = tp
              ? (0, n.jsxs)(k.Q, {
                  role: "alert",
                  tone: "danger",
                  children: [
                    (0, n.jsx)(h.A, {
                      id: "codex.pages.mentions.inboxError",
                      defaultMessage: "Could not load notifications",
                    }),
                    (0, n.jsx)(b.$, {
                      color: "secondary",
                      size: "compact",
                      onClick: () => {
                        ;(te?.isError && te.refetch(), tt?.isError && tt.refetch())
                      },
                      children: (0, n.jsx)(h.A, { id: "codex.pages.mentions.retry", defaultMessage: "Try again" }),
                    }),
                  ],
                })
              : null),
            (eb[32] = tp),
            (eb[33] = te),
            (eb[34] = tt),
            (eb[35] = V))
          : (V = eb[35]),
        eb[36] !== tS || eb[37] !== G || eb[38] !== V
          ? ((K = (0, n.jsxs)(n.Fragment, { children: [G, V, tS] })),
            (eb[36] = tS),
            (eb[37] = G),
            (eb[38] = V),
            (eb[39] = K))
          : (K = eb[39]))
      let tT = K
      ;(eb[40] !== eD
        ? ((Q = eD.formatMessage({ id: "codex.pages.mentions.unread", defaultMessage: "Unread" })),
          (eb[40] = eD),
          (eb[41] = Q))
        : (Q = eb[41]),
        eb[42] !== Q
          ? ((J = (0, n.jsx)("span", {
              className: "size-2 shrink-0 rounded-full bg-accent",
              role: "img",
              "aria-label": Q,
            })),
            (eb[42] = Q),
            (eb[43] = J))
          : (J = eb[43]))
      let tD = J
      eb[44] !== eD || eb[45] !== tE || eb[46] !== tD || eb[47] !== eO
        ? ((Z = function (e) {
            let t =
              "agent" === e.actor_type && "o" === e.agent_kind && e.actor_account_user_id === eO
                ? (e.actor_conversation_id ?? void 0)
                : void 0
            return (0, n.jsx)(P.fy, {
              surface: "flush",
              density: "compact",
              compactSecondLine: !0,
              showDivider: !1,
              titleWrap: !0,
              icon: (0, n.jsx)(eU, { item: e, conversationId: t }),
              isSelected: !1,
              onSelect: () => {
                tE(e)
              },
              secondLine: (0, n.jsx)("span", {
                className: "text-xs text-secondary",
                children: (0, n.jsx)(I.A, { dateString: e.created_at, format: "relative" }),
              }),
              title: (0, n.jsx)("span", {
                className: "text-sm text-default",
                children:
                  "agent" === e.actor_type
                    ? (0, n.jsx)(h.A, {
                        id: "codex.pages.activity.agentNotificationSentence",
                        defaultMessage:
                          "{actor} {kind, select, page_comment {commented on} other {replied in}} {hasPageTitle, select, true {{page}} other {Untitled page}}",
                        values: {
                          actor:
                            null == t
                              ? (0, es.g)(eD, e.agent_kind, e.actor_display_name)
                              : (0, n.jsx)(H._, { ownerName: e.actor_display_name ?? void 0, conversationId: t }),
                          kind: e.notification_kind,
                          page: e.page_title,
                          hasPageTitle: e.page_title.trim().length > 0,
                        },
                      })
                    : (0, n.jsx)(h.A, {
                        id: "codex.pages.activity.notificationSentenceWithPageTitleFallback",
                        defaultMessage:
                          "{knownActor, select, true {<actorName>{actor}</actorName>} other {Someone}} {kind, select, page_comment {commented on} page_reply {replied in} other {mentioned you in}} {hasPageTitle, select, true {{page}} other {Untitled page}}",
                        values: {
                          kind: e.notification_kind ?? "page_mention",
                          knownActor: null != e.actor_display_name,
                          actor: e.actor_display_name,
                          actorName: (t) =>
                            null == e.actor_display_name
                              ? t
                              : (0, n.jsx)(B.Ve, {
                                  inline: !0,
                                  accountUserId: e.actor_account_user_id,
                                  label: e.actor_display_name,
                                  children: t,
                                }),
                          page: e.page_title,
                          hasPageTitle: e.page_title.trim().length > 0,
                        },
                      }),
              }),
              rightText: null == e.read_at ? tD : null,
            })
          }),
          (eb[44] = eD),
          (eb[45] = tE),
          (eb[46] = tD),
          (eb[47] = eO),
          (eb[48] = Z))
        : (Z = eb[48])
      let tC = Z
      eb[49] !== eq ||
      eb[50] !== eW ||
      eb[51] !== eC ||
      eb[52] !== eN ||
      eb[53] !== e4 ||
      eb[54] !== tC ||
      eb[55] !== eT ||
      eb[56] !== tb ||
      eb[57] !== tD
        ? ((eo = function (e) {
            if (!("displayTitle" in e)) return tC(e)
            let { usageRequestId: t } = e
            if (("workspace_join_requested" === e.notification_kind || t) && null != eq)
              return (0, n.jsx)(P.fy, {
                surface: "flush",
                density: "compact",
                compactSecondLine: !0,
                showDivider: !1,
                titleWrap: !0,
                isSelected: !1,
                icon: (0, n.jsx)("span", {
                  "aria-hidden": !0,
                  className: "grid size-8 shrink-0 place-items-center rounded-full bg-surface-secondary text-secondary",
                  children: t
                    ? (0, n.jsx)(A.I, { asset: d, className: "text-chart-orange" })
                    : (0, n.jsx)(A.I, { asset: u.P }),
                }),
                title: (0, n.jsx)("span", { className: "text-sm text-default", children: e.displayTitle }),
                secondLine: (0, n.jsx)("time", {
                  dateTime: e.created_at,
                  className: "text-xs text-secondary",
                  children: (0, n.jsx)(I.A, { dateString: e.created_at, format: "relative" }),
                }),
                rightText: null == e.read_at ? tD : null,
                onSelect: () => {
                  if (eT.get(L.DO) !== eq) return
                  null == e.read_at &&
                    (0, el.$)(eT, { id: e.notification_id, kind: e.notification_kind }, { useGroupedInbox: !1 })
                  let a = (0, ea.m0)(eT, e.notification_kind, t ? "detail" : "workspace_join_requests", tb)
                  ;((0, eu.WE)(eT, "destination_handoff", a.tags), eN?.(), t)
                    ? (0, O.T)(eT, eq, t)
                    : (0, R.S)(eT, eC, eq, e.notification_id) || (0, y.Af)(eq)
                },
              })
            let { action: a, displayTitle: i, pageId: r, requestPageTitle: l } = e
            if (null == a) return (0, n.jsx)("div", { className: "px-4 py-2 text-sm text-default", children: i })
            let s = "space-share" === a.destination.type,
              o = (0, n.jsx)(I.A, { dateString: e.created_at, format: "relative" })
            return (0, n.jsx)(P.fy, {
              surface: "flush",
              density: "compact",
              compactSecondLine: !0,
              showDivider: !1,
              titleWrap: !0,
              isSelected: !1,
              isDisabled: s ? !e4 : null == r,
              icon:
                a.actor || a.actorId
                  ? (0, n.jsx)($.Y, { size: "md", accountUserId: a.actorId, name: a.actor })
                  : (0, n.jsx)("span", {
                      "aria-hidden": !0,
                      className:
                        "grid size-8 shrink-0 place-items-center rounded-full bg-surface-secondary text-secondary",
                      children: (0, n.jsx)(M.oQS, {}),
                    }),
              title: i,
              secondLine: l ? (0, n.jsx)("span", { className: "block truncate", children: l }) : o,
              secondLineRightText: l ? o : void 0,
              rightText: null == e.read_at ? tD : null,
              onSelect: () => {
                if ("page-access-review" === a.destination.type && eT.get(Y.h7) !== eW) return
                let t = (0, ea.m0)(eT, a.kind, s ? "space" : "page", tb)
                ;(0, er.wU)(eT, eC, a, t) || (0, er.Lg)(eT, eC, a, "popover", t)
                  ? (null == e.read_at && (0, el.$)(eT, a), eN?.())
                  : (0, eu.WE)(eT, "destination_unavailable", { ...t.tags, reason: "target_unavailable" })
              },
            })
          }),
          (eb[49] = eq),
          (eb[50] = eW),
          (eb[51] = eC),
          (eb[52] = eN),
          (eb[53] = e4),
          (eb[54] = tC),
          (eb[55] = eT),
          (eb[56] = tb),
          (eb[57] = tD),
          (eb[58] = eo))
        : (eo = eb[58])
      let tq = eo,
        tR = eQ ? tw : tw?.slice(0, 8),
        tO =
          null != tR && tR.length > 0
            ? (0, n.jsx)("ul", {
                className: "flex shrink-0 flex-col select-none",
                children: tR.map((e, t) => {
                  var a
                  return (0, n.jsxs)(
                    "li",
                    {
                      ref: 0 === t ? tA : void 0,
                      className: "border-b border-subtle",
                      children: [
                        void 0 === eE && t > 0 && e8(e) !== e8(tR[t - 1])
                          ? (0, n.jsx)("div", {
                              className: "px-4 py-3 text-sm text-secondary",
                              children:
                                ((a = e8(e)),
                                (0, n.jsx)(h.A, {
                                  id: "codex.pages.mentions.dateGroup",
                                  defaultMessage:
                                    "{group, select, today {Today} yesterday {Yesterday} other {Earlier}}",
                                  values: { group: a },
                                })),
                            })
                          : null,
                        tq(e),
                      ],
                    },
                    e.notification_id,
                  )
                }),
              })
            : null
      eb[59] !== te || eb[60] !== tc || eb[61] !== td || eb[62] !== tt
        ? ((eg = () => {
            ;(tc && te.fetchNextPage({ cancelRefetch: !1 }), td && tt.fetchNextPage({ cancelRefetch: !1 }))
          }),
          (eb[59] = te),
          (eb[60] = tc),
          (eb[61] = td),
          (eb[62] = tt),
          (eb[63] = eg))
        : (eg = eb[63])
      let tL = eg,
        tW = !!(te?.isFetchingNextPage || tt?.isFetchingNextPage)
      if (void 0 === eE) {
        let e,
          t,
          a,
          i,
          r,
          l,
          o,
          d,
          u,
          f,
          m,
          g,
          _,
          y,
          x,
          v,
          w,
          I,
          S,
          P,
          D,
          C,
          q,
          R,
          O,
          L,
          W,
          z,
          G,
          F,
          $,
          V = !!tu && !tp && !tf,
          B = V && !tw?.length,
          K = eB && B && "shares" !== e9,
          H = K && ((tc && te.isRefetching) || (td && tt.isRefetching))
        eb[64] !== e9 || eb[65] !== tx?.length || eb[66] !== tS || eb[67] !== e4 || eb[68] !== eH
          ? ((e =
              eH || "all" !== e9 || tx?.length !== 0 || null == tS
                ? null
                : (0, n.jsx)(E.A, {
                    className: "select-none",
                    layout: "popover",
                    illustration: (0, n.jsx)(A.I, { asset: c }),
                    illustrationSize: "tile",
                    spacing: "default",
                    title: (0, n.jsx)("h2", {
                      children: (0, n.jsx)(h.A, {
                        id: "codex.pages.mentions.emptyTitle",
                        defaultMessage: "No notifications yet",
                      }),
                    }),
                    description: e4
                      ? (0, n.jsx)(h.A, {
                          id: "codex.pages.mentions.emptyDescription",
                          defaultMessage:
                            "You\u2019ll get notified when someone mentions you, comments on your Page, or replies to a conversation you\u2019re part of.",
                        })
                      : (0, n.jsx)(h.A, {
                          id: "codex.inbox.emptyDescription",
                          defaultMessage: "New notifications will appear here.",
                        }),
                  })),
            (eb[64] = e9),
            (eb[65] = tx?.length),
            (eb[66] = tS),
            (eb[67] = e4),
            (eb[68] = eH),
            (eb[69] = e))
          : (e = eb[69])
        let Q = e
        eb[70] !== eD
          ? ((t = eD.formatMessage({ id: "codex.pages.mentions.filter", defaultMessage: "Filter notifications" })),
            (eb[70] = eD),
            (eb[71] = t))
          : (t = eb[71])
        let Y = t
        eb[72] !== eD
          ? ((a = eD.formatMessage({ id: "codex.pages.mentions.markAllRead", defaultMessage: "Mark all as read" })),
            (eb[72] = eD),
            (eb[73] = a))
          : (a = eb[73])
        let X = a
        ;(eb[74] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, n.jsx)("span", {
              children: (0, n.jsx)(h.A, {
                id: "codex.pages.activity.notificationsTab",
                defaultMessage: "Notifications",
              }),
            })),
            (eb[74] = i))
          : (i = eb[74]),
          eb[75] === Symbol.for("react.memo_cache_sentinel")
            ? ((r = (0, n.jsx)(M.YWV, {})), (eb[75] = r))
            : (r = eb[75]),
          eb[76] !== Y
            ? ((l = (0, n.jsx)(b.$, { color: "toolbar", size: "formatToolbarIcon", "aria-label": Y, children: r })),
              (eb[76] = Y),
              (eb[77] = l))
            : (l = eb[77]),
          eb[78] !== Y || eb[79] !== l
            ? ((o = (0, n.jsx)(s.m, { content: Y, children: l })), (eb[78] = Y), (eb[79] = l), (eb[80] = o))
            : (o = eb[80]),
          eb[81] !== eD
            ? ((d = eD.formatMessage({ id: "codex.activity.filters.type", defaultMessage: "Notification type" })),
              (eb[81] = eD),
              (eb[82] = d))
            : (d = eb[82]),
          eb[83] !== eV || eb[84] !== eT
            ? ((u = (e) => {
                null != eV && (0, en.UT)(e) && eT.set(en.DL, eV, (t) => ({ ...t, category: e }))
              }),
              (eb[83] = eV),
              (eb[84] = eT),
              (eb[85] = u))
            : (u = eb[85]),
          eb[86] === Symbol.for("react.memo_cache_sentinel")
            ? ((f = (0, n.jsx)(j.ms.RadioItem, {
                value: "all",
                icon: (0, n.jsx)(N.S, { layout: "menu", children: (0, n.jsx)(M.xn8, {}) }),
                children: (0, n.jsx)(h.A, { ...ei.gx.all }),
              })),
              (eb[86] = f))
            : (f = eb[86]),
          eb[87] !== e4
            ? ((m =
                e4 &&
                (0, n.jsx)(j.ms.RadioItem, {
                  value: "mentions",
                  icon: (0, n.jsx)(N.S, { layout: "menu", children: (0, n.jsx)(M.uxM, {}) }),
                  children: (0, n.jsx)(h.A, { ...ei.gx.mentions }),
                })),
              (eb[87] = e4),
              (eb[88] = m))
            : (m = eb[88]),
          eb[89] !== eJ
            ? ((g =
                eJ &&
                (0, n.jsx)(j.ms.RadioItem, {
                  value: "shares",
                  icon: (0, n.jsx)(N.S, { layout: "menu", children: (0, n.jsx)(M.pYv, {}) }),
                  children: (0, n.jsx)(h.A, { ...ei.gx.shares }),
                })),
              (eb[89] = eJ),
              (eb[90] = g))
            : (g = eb[90]),
          eb[91] !== e9 || eb[92] !== d || eb[93] !== u || eb[94] !== m || eb[95] !== g
            ? ((_ = (0, n.jsxs)(j.ms.RadioGroup, {
                "aria-label": d,
                value: e9,
                onValueChange: u,
                children: [f, m, g],
              })),
              (eb[91] = e9),
              (eb[92] = d),
              (eb[93] = u),
              (eb[94] = m),
              (eb[95] = g),
              (eb[96] = _))
            : (_ = eb[96]),
          eb[97] === Symbol.for("react.memo_cache_sentinel")
            ? ((y = (0, n.jsx)(j.ms.Separator, {})), (eb[97] = y))
            : (y = eb[97]),
          eb[98] === Symbol.for("react.memo_cache_sentinel")
            ? ((x = (0, n.jsx)(j.ms.SectionLabel, {
                children: (0, n.jsx)(h.A, { id: "codex.pages.mentions.filterBy", defaultMessage: "Filter by" }),
              })),
              (eb[98] = x))
            : (x = eb[98]),
          eb[99] === Symbol.for("react.memo_cache_sentinel")
            ? ((v = (0, n.jsx)(M.qq0, {})), (eb[99] = v))
            : (v = eb[99]),
          eb[100] !== eV || eb[101] !== eT
            ? ((w = (e) => {
                null != eV && eT.set(en.DL, eV, (t) => ({ ...t, unreadOnly: !0 === e }))
              }),
              (eb[100] = eV),
              (eb[101] = eT),
              (eb[102] = w))
            : (w = eb[102]),
          eb[103] === Symbol.for("react.memo_cache_sentinel")
            ? ((I = (0, n.jsx)(h.A, { id: "codex.pages.mentions.filterUnread", defaultMessage: "Unread only" })),
              (eb[103] = I))
            : (I = eb[103]),
          eb[104] !== w || eb[105] !== eH
            ? ((S = (0, n.jsx)(j.ms.CheckboxItem, { checked: eH, leftIcon: v, onCheckedChange: w, children: I })),
              (eb[104] = w),
              (eb[105] = eH),
              (eb[106] = S))
            : (S = eb[106]),
          eb[107] !== o || eb[108] !== _ || eb[109] !== S
            ? ((P = (0, n.jsxs)(j.Ab, { align: "end", triggerButton: o, children: [_, y, x, S] })),
              (eb[107] = o),
              (eb[108] = _),
              (eb[109] = S),
              (eb[110] = P))
            : (P = eb[110]),
          eb[111] !== e6 ||
          eb[112] !== eX ||
          eb[113] !== eZ ||
          eb[114] !== e5?.data ||
          eb[115] !== eY ||
          eb[116] !== e4 ||
          eb[117] !== e1?.data
            ? ((D =
                eX ||
                eZ ||
                (!(e4 && eY) && !(e1?.data && e5?.data) && !e6.data?.pages.some(ew) && !e5?.data?.pages.some(ex))),
              (eb[111] = e6),
              (eb[112] = eX),
              (eb[113] = eZ),
              (eb[114] = e5?.data),
              (eb[115] = eY),
              (eb[116] = e4),
              (eb[117] = e1?.data),
              (eb[118] = D))
            : (D = eb[118]),
          eb[119] !== e5?.data || eb[120] !== e4 || eb[121] !== eT || eb[122] !== e1
            ? ((C = () => {
                let e = e4 ? (0, ed.hj)(eT) : void 0
                e5?.data &&
                  (e0(!0),
                  Promise.all([e, (0, el.K)(eT, "other")])
                    .then(() => e1?.refetch())
                    .finally(() => e0(!1)))
              }),
              (eb[119] = e5?.data),
              (eb[120] = e4),
              (eb[121] = eT),
              (eb[122] = e1),
              (eb[123] = C))
            : (C = eb[123]),
          eb[124] === Symbol.for("react.memo_cache_sentinel")
            ? ((q = (0, n.jsx)(M.TlE, {})), (eb[124] = q))
            : (q = eb[124]),
          eb[125] !== X || eb[126] !== D || eb[127] !== C
            ? ((R = (0, n.jsx)(b.$, {
                color: "toolbar",
                size: "formatToolbarIcon",
                disabled: D,
                onClick: C,
                "aria-label": X,
                children: q,
              })),
              (eb[125] = X),
              (eb[126] = D),
              (eb[127] = C),
              (eb[128] = R))
            : (R = eb[128]),
          eb[129] !== X || eb[130] !== R
            ? ((O = (0, n.jsx)(s.m, { content: X, children: R })), (eb[129] = X), (eb[130] = R), (eb[131] = O))
            : (O = eb[131]),
          eb[132] !== P || eb[133] !== O
            ? ((L = (0, n.jsxs)("div", {
                className:
                  "flex shrink-0 items-center justify-between border-b border-default px-4 py-2 text-sm select-none",
                children: [i, (0, n.jsxs)("div", { className: "flex items-center gap-1", children: [P, O] })],
              })),
              (eb[132] = P),
              (eb[133] = O),
              (eb[134] = L))
            : (L = eb[134]))
        let J = K ? "grid *:col-start-1 *:row-start-1" : "flex flex-col gap-2"
        ;(eb[135] !== J
          ? ((W = (0, p.A)("min-h-0 overflow-y-auto pt-1", J)), (eb[135] = J), (eb[136] = W))
          : (W = eb[136]),
          eb[137] !== K || eb[138] !== tp || eb[139] !== tf || eb[140] !== tP || eb[141] !== tw?.length
            ? ((z =
                (tf && !tp && !tw?.length) || K
                  ? (0, n.jsx)(T.W, {
                      density: "compact",
                      rowCount: 3,
                      icon: (0, n.jsx)("span", { className: "size-8 shrink-0 rounded-full bg-text/10" }),
                      loadingLabel: tP,
                    })
                  : null),
              (eb[137] = K),
              (eb[138] = tp),
              (eb[139] = tf),
              (eb[140] = tP),
              (eb[141] = tw?.length),
              (eb[142] = z))
            : (z = eb[142]))
        let Z = Q ?? tT
        return (
          eb[143] !== V || eb[144] !== e9 || eb[145] !== B || eb[146] !== tW || eb[147] !== tL || eb[148] !== H
            ? ((G =
                B && "shares" === e9
                  ? (0, n.jsx)(k.Q, {
                      children: (0, n.jsx)(b.$, {
                        color: "secondary",
                        size: "compact",
                        loading: tW,
                        onClick: tL,
                        children: (0, n.jsx)(h.A, { id: "codex.pages.mentions.more", defaultMessage: "Show more" }),
                      }),
                    })
                  : (0, n.jsx)(U.D, {
                      rootRef: eG,
                      hasNextPage: V && !H,
                      isFetchingNextPage: tW,
                      onLoadNextPage: tL,
                      loadingPlaceholder: null,
                    })),
              (eb[143] = V),
              (eb[144] = e9),
              (eb[145] = B),
              (eb[146] = tW),
              (eb[147] = tL),
              (eb[148] = H),
              (eb[149] = G))
            : (G = eb[149]),
          eb[150] !== tO || eb[151] !== W || eb[152] !== z || eb[153] !== Z || eb[154] !== G
            ? ((F = (0, n.jsxs)("div", { ref: eG, className: W, children: [z, Z, tO, G] })),
              (eb[150] = tO),
              (eb[151] = W),
              (eb[152] = z),
              (eb[153] = Z),
              (eb[154] = G),
              (eb[155] = F))
            : (F = eb[155]),
          eb[156] !== L || eb[157] !== F
            ? (($ = (0, n.jsxs)("div", { className: "flex max-h-96 min-h-56 flex-col", children: [L, F] })),
              (eb[156] = L),
              (eb[157] = F),
              (eb[158] = $))
            : ($ = eb[158]),
          $
        )
      }
      return (
        eb[159] === Symbol.for("react.memo_cache_sentinel")
          ? ((eh = (0, n.jsx)(h.A, { ...ep.v })), (eb[159] = eh))
          : (eh = eb[159]),
        eb[160] !== eF || eb[161] !== tu || eb[162] !== tv?.length
          ? ((e_ =
              (tv?.length ?? 0) > 3 || tu
                ? (0, n.jsx)(b.$, {
                    color: "ghost",
                    size: "toolbar",
                    onClick: () => e$(!eF),
                    children: eF
                      ? (0, n.jsx)(h.A, { id: "codex.pages.mentions.showLess", defaultMessage: "Show less" })
                      : (0, n.jsx)(h.A, { id: "codex.pages.mentions.viewAll", defaultMessage: "View all" }),
                  })
                : null),
            (eb[160] = eF),
            (eb[161] = tu),
            (eb[162] = tv?.length),
            (eb[163] = e_))
          : (e_ = eb[163]),
        eb[164] !== eF || eb[165] !== tu || eb[166] !== tW || eb[167] !== tL || eb[168] !== tm
          ? ((ey =
              tu && (eF || tm)
                ? (0, n.jsx)("div", {
                    className: "flex shrink-0 flex-col gap-2",
                    children: (0, n.jsx)(b.$, {
                      color: "secondary",
                      loading: tW,
                      size: "compact",
                      onClick: tL,
                      children: (0, n.jsx)(h.A, { id: "codex.pages.mentions.more", defaultMessage: "Show more" }),
                    }),
                  })
                : null),
            (eb[164] = eF),
            (eb[165] = tu),
            (eb[166] = tW),
            (eb[167] = tL),
            (eb[168] = tm),
            (eb[169] = ey))
          : (ey = eb[169]),
        eb[170] !== tO || eb[171] !== tT || eb[172] !== e_ || eb[173] !== ey
          ? ((ev = (0, n.jsxs)(et, { title: eh, compact: !0, actions: e_, children: [tT, tO, ey] })),
            (eb[170] = tO),
            (eb[171] = tT),
            (eb[172] = e_),
            (eb[173] = ey),
            (eb[174] = ev))
          : (ev = eb[174]),
        ev
      )
    }
    function ex(e) {
      return e.items.some(ev)
    }
    function ev(e) {
      return null == e.read_at
    }
    function ew(e) {
      return e.items.some(eb)
    }
    function eb(e) {
      return null == e.read_at
    }
    function ek(e, t) {
      return Date.parse(t.created_at) - Date.parse(e.created_at)
    }
    function ej(e) {
      let { action: t } = e
      return t?.destination.type === "space-share" ? [t.destination] : []
    }
    function eI(e) {
      let { pageId: t } = e
      return t ? [t] : []
    }
    function eA(e) {
      return e.items
    }
    function eM(e) {
      if (e?.at(-1)?.next_cursor == null) return -1 / 0
      let t = e.findLast((e) => e.items.length > 0)?.items.at(-1)
      return null == t ? 1 / 0 : Date.parse(t.created_at)
    }
    function eU(e) {
      let t,
        a,
        r = (0, i.c)(10),
        { item: l, conversationId: s } = e
      if ("agent" === l.actor_type) {
        let e
        return (
          r[0] !== s || r[1] !== l.agent_kind
            ? ((e =
                "o" === l.agent_kind
                  ? (0, n.jsx)(V.r, { className: "size-8", conversationId: s })
                  : (0, n.jsx)(eo.K, { agentKind: l.agent_kind })),
              (r[0] = s),
              (r[1] = l.agent_kind),
              (r[2] = e))
            : (e = r[2]),
          e
        )
      }
      let o = l.actor_display_name ?? "?"
      r[3] !== l.actor_account_user_id || r[4] !== o
        ? ((t = (0, n.jsx)($.Y, { size: "md", accountUserId: l.actor_account_user_id, name: o })),
          (r[3] = l.actor_account_user_id),
          (r[4] = o),
          (r[5] = t))
        : (t = r[5])
      let c = t
      return (
        r[6] !== c || r[7] !== l.actor_account_user_id || r[8] !== l.actor_display_name
          ? ((a =
              null == l.actor_display_name
                ? c
                : (0, n.jsx)(B.Ve, {
                    accountUserId: l.actor_account_user_id,
                    label: l.actor_display_name,
                    children: c,
                  })),
            (r[6] = c),
            (r[7] = l.actor_account_user_id),
            (r[8] = l.actor_display_name),
            (r[9] = a))
          : (a = r[9]),
        a
      )
    }
  },
  UOwN(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      r = a("fo2r"),
      l = a("SgPg"),
      s = a("LhhH"),
      o = a("ISnp"),
      c = a("oXsw"),
      d = a("rTPf")
    a.d(
      t,
      {},
      {
        Y: function (e) {
          let t,
            a,
            u,
            p,
            f = (0, i.c)(18),
            {
              accountUserId: m,
              avatarUrl: g,
              fadeIn: h,
              initialsAppearance: _,
              loading: y,
              showPlaceholder: x,
              muted: v,
              name: w,
              profileQueryEnabled: b,
              size: k,
            } = e,
            j = void 0 === b || b,
            I = void 0 === k ? "sm" : k,
            { isProfileVisible: A } = (0, o.D)()
          f[0] !== m || f[1] !== A ? ((t = A && null != m ? [m] : []), (f[0] = m), (f[1] = A), (f[2] = t)) : (t = f[2])
          let M = (0, r._U)(c.H, t)
          f[3] !== j ? ((a = { enabled: j }), (f[3] = j), (f[4] = a)) : (a = f[4])
          let U = (0, r._U)(d.tg, null == M.url && null == g ? m : null, a),
            E = M.url ?? g ?? U,
            N = m ?? void 0,
            S = y || (M.loading && null == g)
          return (
            f[5] !== x || f[6] !== I
              ? ((u = x ? (0, n.jsx)(s.V, { size: I }) : void 0), (f[5] = x), (f[6] = I), (f[7] = u))
              : (u = f[7]),
            f[8] !== h ||
            f[9] !== _ ||
            f[10] !== v ||
            f[11] !== w ||
            f[12] !== I ||
            f[13] !== E ||
            f[14] !== N ||
            f[15] !== S ||
            f[16] !== u
              ? ((p = (0, n.jsx)(l.T, {
                  avatarUrl: E,
                  colorKey: N,
                  fadeIn: h,
                  initialsAppearance: _,
                  loading: S,
                  loadingFallback: u,
                  muted: v,
                  name: w,
                  size: I,
                })),
                (f[8] = h),
                (f[9] = _),
                (f[10] = v),
                (f[11] = w),
                (f[12] = I),
                (f[13] = E),
                (f[14] = N),
                (f[15] = S),
                (f[16] = u),
                (f[17] = p))
              : (p = f[17]),
            p
          )
        },
      },
    )
  },
  zOWn(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      r = a("fo2r"),
      l = a("meUz"),
      s = a("oz6U"),
      o = a("jTFC")
    a.d(
      t,
      {},
      {
        r: function (e) {
          let t,
            a,
            c = (0, i.c)(6),
            { className: d, conversationId: u } = e
          c[0] !== u ? ((t = null == u ? null : (0, l.JXB)(u)), (c[0] = u), (c[1] = t)) : (t = c[1])
          let p = t,
            f = (0, r._U)(s.Hx, p),
            m = f?.avatar ?? null,
            g = p ?? "orbit-draft"
          return (
            c[2] !== d || c[3] !== m || c[4] !== g
              ? ((a = (0, n.jsx)(o.Xm, { className: d, avatar: m, identity: g, animated: !1 })),
                (c[2] = d),
                (c[3] = m),
                (c[4] = g),
                (c[5] = a))
              : (a = c[5]),
            a
          )
        },
      },
    )
  },
  ExVD(e, t, a) {
    var n = a("iRMi"),
      i = a("SPnB"),
      r = a("yGJW")
    function l(e, t) {
      if (null != t)
        return e === t ? n.CodexProfileOwner.CODEX_PROFILE_OWNER_SELF : n.CodexProfileOwner.CODEX_PROFILE_OWNER_OTHER
    }
    a.d(
      t,
      {},
      {
        H5: function (e, t, a) {
          return e && null != t && t !== a ? t : null
        },
        MF: function (e, t) {
          ;(0, r.yy)(e, n.CodexProfileCardAction, {
            action: n.CodexProfileCardActionType.CODEX_PROFILE_CARD_ACTION_TYPE_VIEW_PROFILE_CLICKED,
            context: { profileOwner: l(t, e.get(i.Kw)), viewedAccountUserId: t },
          })
        },
        rM: function (e, t) {
          ;(0, r.yy)(e, n.CodexProfileCardShown, {
            context: null == t ? void 0 : { profileOwner: l(t, e.get(i.Kw)), viewedAccountUserId: t },
          })
        },
      },
    )
  },
  vSFv(e, t, a) {
    var n = a("fo2r"),
      i = a("SPnB"),
      r = a("OFP1"),
      l = a("hlkZ"),
      s = a("OWtl"),
      o = a("O666"),
      c = a("VSSi")
    let d = "616940475",
      u = (0, n.un)(s.u, ({ get: e }) => {
        let t = e(i.kf),
          a = e(l.DO)
        if ("loaded" !== t.status || "workspace" !== t.structure || null == a || e(c.Q) !== a) return !1
        let { data: n } = e(r.Jk, a)
        return (
          n?.member_profiles_enabled !== !1 &&
          n?.member_profiles_sharing === "workspace" &&
          e(o.H$, { layer: d, parameter: "enabled" })
        )
      }),
      p = (0, n.un)(s.u, ({ get: e }) => e(o.H$, { layer: d, parameter: "show_usage_stats" })),
      f = (0, n.un)(s.u, ({ get: e }) => e(u) && e(o.H$, { layer: d, parameter: "enabled_in_share_dialog" }))
    a.d(t, {}, { JG: u, XC: p, sX: f })
  },
  Adh7(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      r = a("c4JK"),
      l = a("JyQW"),
      s = a("kjzf"),
      o = a("Qj3r"),
      c = a("on57"),
      d = a("fo2r"),
      u = a("meUz"),
      p = a("AApV"),
      f = a("VsZQ"),
      m = a("Uokk"),
      g = a("E8Sp"),
      h = a("ZU27"),
      _ = a("SPnB"),
      y = a("ygO2"),
      x = a("uuN8"),
      v = a("Ot7V"),
      w = a("X6Vn"),
      b = a("X3K1"),
      k = a("aAWW"),
      j = a("UOwN"),
      I = a("ExVD"),
      A = a("vSFv"),
      M = a("rTPf"),
      U = a("hlkZ"),
      E = a("elmM"),
      N = a("vNsB"),
      S = a("AOG7"),
      P = a("OWtl"),
      T = a("tSEg"),
      D = a("nBky"),
      C = a("gqQv"),
      q = a("dHX4"),
      R = a("pZMh"),
      O = a("sMz9"),
      L = a("rvFo")
    let W = {
        id: "pages.personHoverCard.profileCardLabel",
        defaultMessage: "Profile for {name}",
        description: "Accessible label for a workspace person's profile card",
      },
      z = "min-w-0 max-w-full rounded-sm text-start text-inherit! underline-offset-2",
      G = { avatar: "shrink-0 rounded-full", name: (0, c.A)(z, "hover:underline"), owner: z },
      F = (0, d.T1)(
        T.GD,
        ({ pathname: e, tabId: t }, { derived: a }) => ({
          isActive$: a(
            (a, { scope: n }) =>
              n.get(g.gM).pathname === e &&
              ("content" === n.get(R.Em) ? (n.get(h.It.activeTab$)?.tabId ?? null) : null) === t,
          ),
        }),
        { autoDispose: !0 },
      )
    function $(e) {
      let t,
        a,
        r,
        l = (0, i.c)(15),
        { accountUserId: s, children: o, className: c, label: u, onOpenProfile: p, tabIndex: m } = e,
        g = (0, f.A)(),
        { data: h } = (0, d._U)(M.Ks, s)
      l[0] !== h?.profile_url ? ((t = h?.profile_url?.trim()), (l[0] = h?.profile_url), (l[1] = t)) : (t = l[1])
      let _ = t
      if (!_) {
        let e
        return (l[2] !== o ? ((e = (0, n.jsx)(n.Fragment, { children: o })), (l[2] = o), (l[3] = e)) : (e = l[3]), e)
      }
      return (
        l[4] !== g || l[5] !== u
          ? ((a = g.formatMessage(W, { name: u.replace(/^@/, "") })), (l[4] = g), (l[5] = u), (l[6] = a))
          : (a = l[6]),
        l[7] !== s || l[8] !== o || l[9] !== c || l[10] !== p || l[11] !== _ || l[12] !== a || l[13] !== m
          ? ((r = (0, n.jsx)(X, {
              accountUserId: s,
              "aria-label": a,
              className: c,
              onOpenProfile: p,
              profileUrl: _,
              tabIndex: m,
              unstyled: !0,
              children: o,
            })),
            (l[7] = s),
            (l[8] = o),
            (l[9] = c),
            (l[10] = p),
            (l[11] = _),
            (l[12] = a),
            (l[13] = m),
            (l[14] = r))
          : (r = l[14]),
        r
      )
    }
    function V(e) {
      return e.stopPropagation()
    }
    function B(e) {
      let t,
        a,
        r,
        l,
        c,
        u,
        f,
        m,
        g,
        h,
        y,
        x,
        v = (0, i.c)(41),
        { avatarUrl: w, email: k, isOpen: M, label: E, onOpenProfile: N, onViewProfile: T } = e,
        D = (0, d.gh)(P.u),
        C = (0, d.Ul)(U.DO),
        q = (0, d.Ul)(_.chatGptAuthenticatedUserId$),
        R = (0, d.Ul)(A.XC),
        O = (0, p.useRef)(null)
      ;(v[0] !== C || v[1] !== k || v[2] !== q
        ? ((t = ["space-person-by-email", C, q, k]), (v[0] = C), (v[1] = k), (v[2] = q), (v[3] = t))
        : (t = v[3]),
        v[4] !== C || v[5] !== k
          ? ((a =
              null != C
                ? async (e) => {
                    let { signal: t } = e
                    return (await (0, S.C4)(C, k, t)) ?? null
                  }
                : s.hT),
            (v[4] = C),
            (v[5] = k),
            (v[6] = a))
          : (a = v[6]),
        v[7] !== t || v[8] !== a
          ? ((r = { queryKey: t, queryFn: a, staleTime: L.D.TEN_MINUTES, retry: !1 }),
            (v[7] = t),
            (v[8] = a),
            (v[9] = r))
          : (r = v[9]))
      let { data: W, isLoading: z } = (0, o.I)(r)
      if (
        (v[10] !== W || v[11] !== M || v[12] !== D
          ? ((l = () => {
              if (!M) {
                O.current = null
                return
              }
              let e = (0, I.H5)(M, W ?? null, O.current)
              null != e && ((0, I.rM)(D, e), (O.current = e))
            }),
            (c = [W, M, D]),
            (v[10] = W),
            (v[11] = M),
            (v[12] = D),
            (v[13] = l),
            (v[14] = c))
          : ((l = v[13]), (c = v[14])),
        (0, p.useEffect)(l, c),
        null != W)
      ) {
        let e
        return (
          v[15] !== W || v[16] !== w || v[17] !== E || v[18] !== N || v[19] !== T
            ? ((e = (0, n.jsx)(K, { accountUserId: W, avatarUrl: w, label: E, onOpenProfile: N, onViewProfile: T })),
              (v[15] = W),
              (v[16] = w),
              (v[17] = E),
              (v[18] = N),
              (v[19] = T),
              (v[20] = e))
            : (e = v[20]),
          e
        )
      }
      return (
        v[21] !== w || v[22] !== E
          ? ((u = (0, n.jsx)(j.Y, {
              accountUserId: null,
              avatarUrl: w,
              name: E,
              profileQueryEnabled: !1,
              size: "row",
            })),
            (v[21] = w),
            (v[22] = E),
            (v[23] = u))
          : (u = v[23]),
        v[24] !== E
          ? ((f = (0, n.jsx)("div", { className: "truncate text-sm leading-5 font-medium", children: E })),
            (v[24] = E),
            (v[25] = f))
          : (f = v[25]),
        v[26] !== k || v[27] !== z
          ? ((m = (0, n.jsx)("div", {
              className: "flex h-4.5 items-center truncate text-xs leading-4.5 text-codex-description",
              children: z ? (0, n.jsx)(b.X, { className: "w-32", size: "sm" }) : (0, n.jsx)(ee, { email: k }),
            })),
            (v[26] = k),
            (v[27] = z),
            (v[28] = m))
          : (m = v[28]),
        v[29] !== f || v[30] !== m
          ? ((g = (0, n.jsxs)("div", { className: "min-w-0 flex-1", children: [f, m] })),
            (v[29] = f),
            (v[30] = m),
            (v[31] = g))
          : (g = v[31]),
        v[32] !== u || v[33] !== g
          ? ((h = (0, n.jsxs)("div", { className: "flex h-10 items-start gap-3", children: [u, g] })),
            (v[32] = u),
            (v[33] = g),
            (v[34] = h))
          : (h = v[34]),
        v[35] !== z || v[36] !== R
          ? ((y =
              z && R
                ? (0, n.jsxs)("div", {
                    className: "flex h-5 items-center gap-5",
                    children: [
                      (0, n.jsx)(b.X, { className: "w-16", size: "sm" }),
                      (0, n.jsx)(b.X, { className: "w-12", size: "sm" }),
                    ],
                  })
                : null),
            (v[35] = z),
            (v[36] = R),
            (v[37] = y))
          : (y = v[37]),
        v[38] !== h || v[39] !== y
          ? ((x = (0, n.jsxs)("div", { className: "flex w-56 max-w-full flex-col gap-2 p-4", children: [h, y] })),
            (v[38] = h),
            (v[39] = y),
            (v[40] = x))
          : (x = v[40]),
        x
      )
    }
    function K(e) {
      let t,
        a,
        r,
        l = (0, i.c)(9),
        { accountUserId: s } = e,
        { data: o, isLoading: c } = (0, d._U)(M.Ks, s)
      return (
        l[0] !== o?.profile_url
          ? ((t = o?.profile_url?.trim() || null), (l[0] = o?.profile_url), (l[1] = t))
          : (t = l[1]),
        l[2] !== o?.profile_username
          ? ((a = o?.profile_username?.trim() || null), (l[2] = o?.profile_username), (l[3] = a))
          : (a = l[3]),
        l[4] !== c || l[5] !== e || l[6] !== t || l[7] !== a
          ? ((r = (0, n.jsx)(H, { ...e, isLoading: c, profileUrl: t, profileUsername: a })),
            (l[4] = c),
            (l[5] = e),
            (l[6] = t),
            (l[7] = a),
            (l[8] = r))
          : (r = l[8]),
        r
      )
    }
    function H(e) {
      let t,
        a,
        r,
        l,
        s,
        u,
        p,
        g,
        h,
        y = (0, i.c)(64),
        {
          accountUserId: x,
          avatarUrl: v,
          isLoading: w,
          label: k,
          onOpenProfile: I,
          onViewProfile: M,
          profileUrl: E,
          profileUsername: S,
        } = e,
        P = (0, f.A)(),
        T = (0, d.Ul)(U.DO),
        q = (0, d.Ul)(_.chatGptAuthenticatedUserId$),
        R = (0, d.Ul)(A.XC)
      y[0] !== T || y[1] !== E || y[2] !== S || y[3] !== q
        ? ((t = null == E ? null : (0, N.G)(E)),
          (r = o.I),
          (a = (0, D.Pc)(T, q, t?.username ?? S ?? void 0, !1, void 0, t?.workspaceSlug)),
          (y[0] = T),
          (y[1] = E),
          (y[2] = S),
          (y[3] = q),
          (y[4] = t),
          (y[5] = a),
          (y[6] = r))
        : ((t = y[4]), (a = y[5]), (r = y[6]))
      let O = R && null != t
      y[7] !== a || y[8] !== O
        ? ((l = { ...a, enabled: O, staleTime: L.D.TEN_MINUTES, retry: !1 }), (y[7] = a), (y[8] = O), (y[9] = l))
        : (l = y[9])
      let { data: z, isLoading: F } = r(l)
      y[10] !== k || y[11] !== z?.profile_details.display_name
        ? ((s = z?.profile_details.display_name?.trim() || k.replace(/^@/, "")),
          (y[10] = k),
          (y[11] = z?.profile_details.display_name),
          (y[12] = s))
        : (s = y[12])
      let $ = s
      y[13] !== z?.profile_details.username || y[14] !== S
        ? ((u = z?.profile_details.username?.trim() || S),
          (y[13] = z?.profile_details.username),
          (y[14] = S),
          (y[15] = u))
        : (u = y[15])
      let V = u
      y[16] !== P || y[17] !== V
        ? ((p =
            null == V
              ? null
              : P.formatMessage({ id: "profile.usernameValue", defaultMessage: "@{username}" }, { username: V })),
          (y[16] = P),
          (y[17] = V),
          (y[18] = p))
        : (p = y[18])
      let B = p,
        K = z?.page.display_settings
      y[19] !== K ? ((g = (0, D.Dm)(K)), (y[19] = K), (y[20] = g)) : (g = y[20])
      let H = g
      if (
        y[21] !== x ||
        y[22] !== v ||
        y[23] !== H ||
        y[24] !== P ||
        y[25] !== w ||
        y[26] !== F ||
        y[27] !== $ ||
        y[28] !== I ||
        y[29] !== M ||
        y[30] !== z ||
        y[31] !== E ||
        y[32] !== R ||
        y[33] !== V ||
        y[34] !== B
      ) {
        let e,
          t,
          a,
          i,
          r,
          l,
          s,
          o,
          d = R && null != z && H.showUsageStatistics ? (0, D.Gr)(z).summary : null,
          u = d?.totalTextTokens,
          p = d?.currentStreakDays
        y[36] !== B
          ? ((e = B ?? (0, n.jsx)("span", { className: "block h-lh" })), (y[36] = B), (y[37] = e))
          : (e = y[37])
        let f = e,
          g = w || (R && F),
          _ = !w && null != V && null != E,
          k = v ?? z?.profile_details.profile_picture_url
        ;(y[38] !== x || y[39] !== $ || y[40] !== k
          ? ((t = (0, n.jsx)(j.Y, { accountUserId: x, avatarUrl: k, fadeIn: !0, name: $, size: "row" })),
            (y[38] = x),
            (y[39] = $),
            (y[40] = k),
            (y[41] = t))
          : (t = y[41]),
          y[42] !== x || y[43] !== _ || y[44] !== P || y[45] !== $ || y[46] !== I || y[47] !== M || y[48] !== E
            ? ((a = _
                ? (0, n.jsx)(X, {
                    accountUserId: x,
                    "aria-label": P.formatMessage(W, { name: $ }),
                    className: (0, c.A)(G.name, "block truncate text-sm leading-5 font-medium"),
                    onOpenProfile: I,
                    onViewProfile: M,
                    profileUrl: E,
                    unstyled: !0,
                    children: $,
                  })
                : (0, n.jsx)("div", { className: "truncate text-sm leading-5 font-medium", children: $ })),
              (y[42] = x),
              (y[43] = _),
              (y[44] = P),
              (y[45] = $),
              (y[46] = I),
              (y[47] = M),
              (y[48] = E),
              (y[49] = a))
            : (a = y[49]),
          y[50] !== w || y[51] !== f
            ? ((i = w ? (0, n.jsx)(b.X, { className: "w-32", size: "sm" }) : f), (y[50] = w), (y[51] = f), (y[52] = i))
            : (i = y[52]),
          y[53] !== i
            ? ((r = (0, n.jsx)("div", {
                className: "flex h-4.5 items-center truncate text-xs leading-4.5 text-codex-description",
                children: i,
              })),
              (y[53] = i),
              (y[54] = r))
            : (r = y[54]),
          y[55] !== a || y[56] !== r
            ? ((l = (0, n.jsxs)("div", { className: "min-w-0 flex-1", children: [a, r] })),
              (y[55] = a),
              (y[56] = r),
              (y[57] = l))
            : (l = y[57]),
          y[58] !== t || y[59] !== l
            ? ((s = (0, n.jsxs)("div", { className: "flex h-10 items-start gap-3", children: [t, l] })),
              (y[58] = t),
              (y[59] = l),
              (y[60] = s))
            : (s = y[60]),
          y[61] !== g || y[62] !== R
            ? ((o =
                R && g
                  ? (0, n.jsxs)("div", {
                      className: "flex h-5 items-center gap-5",
                      children: [
                        (0, n.jsx)(b.X, { className: "w-16", size: "sm" }),
                        (0, n.jsx)(b.X, { className: "w-12", size: "sm" }),
                      ],
                    })
                  : null),
              (y[61] = g),
              (y[62] = R),
              (y[63] = o))
            : (o = y[63]),
          (h = (0, n.jsxs)("div", {
            className: "flex w-56 max-w-full flex-col gap-2 p-4",
            children: [
              s,
              o,
              g || (null == u && null == p)
                ? null
                : (0, n.jsxs)("div", {
                    className: "flex h-5 items-center gap-5 text-sm leading-5 text-secondary select-none",
                    children: [
                      null == u
                        ? null
                        : (0, n.jsx)("span", {
                            children: (0, n.jsx)(m.A, {
                              id: "pages.personMention.profileTokensWithEmphasis",
                              defaultMessage: "<value>{tokens}</value> tokens",
                              values: { tokens: (0, C.eX)(P, u), value: Y },
                            }),
                          }),
                      null == p
                        ? null
                        : (0, n.jsx)("span", {
                            children: (0, n.jsx)(m.A, {
                              id: "pages.personMention.profileStreakWithEmphasis",
                              defaultMessage: "<value>{days}d</value> streak",
                              values: { days: p, value: Q },
                            }),
                          }),
                    ],
                  }),
            ],
          })),
          (y[21] = x),
          (y[22] = v),
          (y[23] = H),
          (y[24] = P),
          (y[25] = w),
          (y[26] = F),
          (y[27] = $),
          (y[28] = I),
          (y[29] = M),
          (y[30] = z),
          (y[31] = E),
          (y[32] = R),
          (y[33] = V),
          (y[34] = B),
          (y[35] = h))
      } else h = y[35]
      return h
    }
    function Q(e) {
      return (0, n.jsx)("strong", { className: "font-medium text-default", children: e })
    }
    function Y(e) {
      return (0, n.jsx)("strong", { className: "font-medium text-default", children: e })
    }
    function X(e) {
      let t,
        a,
        r,
        l,
        s,
        o,
        c,
        p,
        f = (0, i.c)(18)
      f[0] !== e
        ? (({ accountUserId: t, onOpenProfile: a, onViewProfile: r, profileUrl: l, ...s } = e),
          (f[0] = e),
          (f[1] = t),
          (f[2] = a),
          (f[3] = r),
          (f[4] = l),
          (f[5] = s))
        : ((t = f[1]), (a = f[2]), (r = f[3]), (l = f[4]), (s = f[5]))
      let m = (0, d.gh)(P.u)
      return (
        f[6] !== t || f[7] !== r || f[8] !== m
          ? ((o = () => {
              ;(r?.(), (0, k.e)(), (0, I.MF)(m, t))
            }),
            (f[6] = t),
            (f[7] = r),
            (f[8] = m),
            (f[9] = o))
          : (o = f[9]),
        f[10] !== l
          ? ((c = (e) => {
              ;(0, v.PQ)({
                event: e,
                href: new URL(l, u.WaA).href,
                initiator: "open_in_browser_bridge",
                openTarget: "external-browser",
                disposition: "new-tab",
              })
            }),
            (f[10] = l),
            (f[11] = c))
          : (c = f[11]),
        f[12] !== a || f[13] !== l || f[14] !== s || f[15] !== o || f[16] !== c
          ? ((p = (0, n.jsx)(J, { ...s, to: l, onOpenProfile: a, onViewProfileClicked: o, profileUrl: l, onClick: c })),
            (f[12] = a),
            (f[13] = l),
            (f[14] = s),
            (f[15] = o),
            (f[16] = c),
            (f[17] = p))
          : (p = f[17]),
        p
      )
    }
    function J(e) {
      let t,
        a,
        r,
        l,
        s,
        o,
        c = (0, i.c)(17)
      if (
        (c[0] !== e
          ? (({ onOpenProfile: t, onViewProfileClicked: a, profileUrl: r, ...l } = e),
            (c[0] = e),
            (c[1] = t),
            (c[2] = a),
            (c[3] = r),
            (c[4] = l))
          : ((t = c[1]), (a = c[2]), (r = c[3]), (l = c[4])),
        null == t)
      ) {
        let e
        return (
          c[5] !== a || c[6] !== r || c[7] !== l
            ? ((e = (0, n.jsx)(q.MO, { children: (0, n.jsx)(Z, { ...l, onViewProfileClicked: a, profileUrl: r }) })),
              (c[5] = a),
              (c[6] = r),
              (c[7] = l),
              (c[8] = e))
            : (e = c[8]),
          e
        )
      }
      return (
        c[9] !== t || c[10] !== a || c[11] !== r || c[12] !== l
          ? ((s = (e) => {
              ;(a(), null != t ? (e.preventDefault(), t(r)) : l.onClick?.(e))
            }),
            (c[9] = t),
            (c[10] = a),
            (c[11] = r),
            (c[12] = l),
            (c[13] = s))
          : (s = c[13]),
        c[14] !== l || c[15] !== s
          ? ((o = (0, n.jsx)(y.z, { ...l, onClick: s })), (c[14] = l), (c[15] = s), (c[16] = o))
          : (o = c[16]),
        o
      )
    }
    function Z(e) {
      let t,
        a,
        r,
        l,
        s,
        o = (0, i.c)(11)
      o[0] !== e
        ? (({ onViewProfileClicked: t, profileUrl: a, ...r } = e), (o[0] = e), (o[1] = t), (o[2] = a), (o[3] = r))
        : ((t = o[1]), (a = o[2]), (r = o[3]))
      let c = (0, d.gh)(T.GD)
      return (
        o[4] !== t || o[5] !== a || o[6] !== c
          ? ((l = (e) => {
              ;(t(), e.preventDefault())
              let n = c.get(w.O0)
                ? c.get(F, {
                    pathname: c.get(g.gM).pathname,
                    tabId: "content" === c.get(R.Em) ? (c.get(h.It.activeTab$)?.tabId ?? null) : null,
                  })
                : null
              ;(0, E.openProfileTab)(c, a) && null != n && (0, w.qz)(c, n.isActive$)
            }),
            (o[4] = t),
            (o[5] = a),
            (o[6] = c),
            (o[7] = l))
          : (l = o[7]),
        o[8] !== r || o[9] !== l
          ? ((s = (0, n.jsx)(y.z, { ...r, onClick: l })), (o[8] = r), (o[9] = l), (o[10] = s))
          : (s = o[10]),
        s
      )
    }
    function ee(e) {
      let t,
        a,
        r,
        l = (0, i.c)(10),
        { email: s } = e,
        o = (0, f.A)()
      if (!s) {
        let e
        return (
          l[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)("span", { className: "block h-lh" })), (l[0] = e))
            : (e = l[0]),
          e
        )
      }
      return (
        l[1] !== s || l[2] !== o
          ? ((t = o.formatMessage(
              { id: "pages.personMention.copyEmail", defaultMessage: "Copy email address: {email}" },
              { email: s },
            )),
            (l[1] = s),
            (l[2] = o),
            (l[3] = t))
          : (t = l[3]),
        l[4] !== s ? ((a = (e) => (0, O.lW)(s, e)), (l[4] = s), (l[5] = a)) : (a = l[5]),
        l[6] !== s || l[7] !== t || l[8] !== a
          ? ((r = (0, n.jsx)(x.i, { ariaLabel: t, buttonText: s, onCopy: a, variant: "inline" })),
            (l[6] = s),
            (l[7] = t),
            (l[8] = a),
            (l[9] = r))
          : (r = l[9]),
        r
      )
    }
    a.d(
      t,
      {},
      {
        BF: function (e) {
          let t,
            a,
            r,
            l,
            s = (0, i.c)(13),
            { accountUserId: o, label: c, onViewProfile: u } = e
          s[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { enabled: !1 }), (s[0] = t)) : (t = s[0])
          let { data: p, isLoading: f } = (0, d._U)(M.Ks, o, t),
            m = p?.avatar_url
          return (
            s[1] !== p?.profile_url
              ? ((a = p?.profile_url?.trim() || null), (s[1] = p?.profile_url), (s[2] = a))
              : (a = s[2]),
            s[3] !== p?.profile_username
              ? ((r = p?.profile_username?.trim() || null), (s[3] = p?.profile_username), (s[4] = r))
              : (r = s[4]),
            s[5] !== o || s[6] !== f || s[7] !== c || s[8] !== u || s[9] !== m || s[10] !== a || s[11] !== r
              ? ((l = (0, n.jsx)(H, {
                  accountUserId: o,
                  avatarUrl: m,
                  onViewProfile: u,
                  isLoading: f,
                  label: c,
                  profileUrl: a,
                  profileUsername: r,
                })),
                (s[5] = o),
                (s[6] = f),
                (s[7] = c),
                (s[8] = u),
                (s[9] = m),
                (s[10] = a),
                (s[11] = r),
                (s[12] = l))
              : (l = s[12]),
            l
          )
        },
        Lz: ee,
        Ve: function (e) {
          let t,
            a,
            s,
            o,
            u,
            m,
            g,
            h,
            _,
            y,
            x = (0, i.c)(54),
            {
              accountUserId: v,
              accountUserEmail: w,
              avatarUrl: b,
              children: k,
              fallbackTooltip: j,
              inShareDialog: U,
              inline: E,
              label: N,
              labelEmail: S,
              onClick: T,
              onOpenProfile: D,
              openOnClick: C,
              triggerDescriptionId: q,
              triggerIsFocusable: R,
            } = e,
            O = void 0 !== E && E,
            L = void 0 !== R && R,
            z = (0, d.gh)(P.u),
            G = (0, f.A)(),
            F = (0, d.Ul)(void 0 !== U && U ? A.sX : A.JG),
            [$, H] = (0, p.useState)(!1)
          if (!F || (null == v && !w)) {
            let e
            return (
              x[0] !== k || x[1] !== j
                ? ((e =
                    null == j ? (0, n.jsx)(n.Fragment, { children: k }) : (0, n.jsx)(l.m, { content: j, children: k })),
                  (x[0] = k),
                  (x[1] = j),
                  (x[2] = e))
                : (e = x[2]),
              e
            )
          }
          x[3] !== G || x[4] !== N
            ? ((t = G.formatMessage(W, { name: N.replace(/^@/, "") })), (x[3] = G), (x[4] = N), (x[5] = t))
            : (t = x[5])
          let Q = t
          x[6] !== G || x[7] !== N || x[8] !== S || x[9] !== Q
            ? ((a =
                null == S || S === N
                  ? Q
                  : G.formatMessage(
                      {
                        id: "pages.personHoverCard.profileCardLabelWithEmail",
                        defaultMessage: "Profile for {name}, {email}",
                      },
                      { name: N.replace(/^@/, ""), email: S },
                    )),
              (x[6] = G),
              (x[7] = N),
              (x[8] = S),
              (x[9] = Q),
              (x[10] = a))
            : (a = x[10])
          let Y = a,
            X = null
          if (null != v) {
            let e, t
            ;(x[11] === Symbol.for("react.memo_cache_sentinel") ? ((e = () => H(!1)), (x[11] = e)) : (e = x[11]),
              x[12] !== v || x[13] !== b || x[14] !== N || x[15] !== D
                ? ((t = (0, n.jsx)(K, {
                    accountUserId: v,
                    avatarUrl: b,
                    label: N,
                    onOpenProfile: D,
                    onViewProfile: e,
                  })),
                  (x[12] = v),
                  (x[13] = b),
                  (x[14] = N),
                  (x[15] = D),
                  (x[16] = t))
                : (t = x[16]),
              (X = t))
          } else if (w) {
            let e, t
            ;(x[17] === Symbol.for("react.memo_cache_sentinel") ? ((e = () => H(!1)), (x[17] = e)) : (e = x[17]),
              x[18] !== w || x[19] !== b || x[20] !== $ || x[21] !== N || x[22] !== D
                ? ((t = (0, n.jsx)(B, {
                    avatarUrl: b,
                    email: w,
                    isOpen: $,
                    label: N,
                    onOpenProfile: D,
                    onViewProfile: e,
                  })),
                  (x[18] = w),
                  (x[19] = b),
                  (x[20] = $),
                  (x[21] = N),
                  (x[22] = D),
                  (x[23] = t))
                : (t = x[23]),
              (X = t))
          }
          return (
            x[24] !== v || x[25] !== z
              ? ((s = (e) => {
                  ;(H(e), e && null != v && (0, I.rM)(z, v))
                }),
                (x[24] = v),
                (x[25] = z),
                (x[26] = s))
              : (s = x[26]),
            x[27] !== v || x[28] !== z
              ? ((o = (e) => {
                  if (null != v && "touch" !== e.pointerType && 0 === e.buttons) {
                    let e = z.query.snapshot(M.Ks, v).getOptions()
                    !0 === e.enabled && z.queryClient.prefetchQuery({ ...e, retry: !1 })
                  }
                }),
                (x[27] = v),
                (x[28] = z),
                (x[29] = o))
              : (o = x[29]),
            x[30] !== T || x[31] !== C || x[32] !== L
              ? ((u = (e) => {
                  ;(T?.(e), (C ?? !L) || "A" === e.currentTarget.tagName || (e.preventDefault(), H(!1)))
                }),
                (x[30] = T),
                (x[31] = C),
                (x[32] = L),
                (x[33] = u))
              : (u = x[33]),
            x[34] !== k || x[35] !== O || x[36] !== q || x[37] !== L || x[38] !== Y
              ? ((m = L
                  ? k
                  : (0, n.jsx)("button", {
                      "aria-describedby": q,
                      "aria-label": Y,
                      className: (0, c.A)(
                        "min-w-0 cursor-interaction rounded-sm text-start outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        O && "align-baseline",
                      ),
                      type: "button",
                      onClick: V,
                      children: k,
                    })),
                (x[34] = k),
                (x[35] = O),
                (x[36] = q),
                (x[37] = L),
                (x[38] = Y),
                (x[39] = m))
              : (m = x[39]),
            x[40] !== u || x[41] !== m
              ? ((g = (0, n.jsx)(r.A.Trigger, { onClick: u, children: m })), (x[40] = u), (x[41] = m), (x[42] = g))
              : (g = x[42]),
            x[43] !== g || x[44] !== o
              ? ((h = (0, n.jsx)("span", { className: "contents", onPointerEnter: o, children: g })),
                (x[43] = g),
                (x[44] = o),
                (x[45] = h))
              : (h = x[45]),
            x[46] !== X || x[47] !== Q
              ? ((_ = (0, n.jsx)(r.A.Content, {
                  "aria-label": Q,
                  side: "bottom",
                  sideOffset: 4,
                  minWidth: "auto",
                  className: "rounded-3xl! p-0!",
                  children: X,
                })),
                (x[46] = X),
                (x[47] = Q),
                (x[48] = _))
              : (_ = x[48]),
            x[49] !== $ || x[50] !== h || x[51] !== _ || x[52] !== s
              ? ((y = (0, n.jsxs)(r.A, {
                  showOnHover: !0,
                  hoverOpenDelay: 400,
                  open: $,
                  onOpenChange: s,
                  children: [h, _],
                })),
                (x[49] = $),
                (x[50] = h),
                (x[51] = _),
                (x[52] = s),
                (x[53] = y))
              : (y = x[53]),
            y
          )
        },
        c$: function (e) {
          let t,
            a,
            r = (0, i.c)(12),
            { accountUserId: l, children: s, className: o, label: d, onOpenProfile: u, tabIndex: p, variant: f } = e
          if (null == l) {
            let e
            return (
              r[0] !== s ? ((e = (0, n.jsx)(n.Fragment, { children: s })), (r[0] = s), (r[1] = e)) : (e = r[1]),
              e
            )
          }
          let m = G[void 0 === f ? "name" : f]
          return (
            r[2] !== o || r[3] !== m ? ((t = (0, c.A)(m, o)), (r[2] = o), (r[3] = m), (r[4] = t)) : (t = r[4]),
            r[5] !== l || r[6] !== s || r[7] !== d || r[8] !== u || r[9] !== t || r[10] !== p
              ? ((a = (0, n.jsx)($, {
                  accountUserId: l,
                  className: t,
                  label: d,
                  onOpenProfile: u,
                  tabIndex: p,
                  children: s,
                })),
                (r[5] = l),
                (r[6] = s),
                (r[7] = d),
                (r[8] = u),
                (r[9] = t),
                (r[10] = p),
                (r[11] = a))
              : (a = r[11]),
            a
          )
        },
      },
    )
  },
  oXsw(e, t, a) {
    var n = a("fo2r"),
      i = a("SPnB"),
      r = a("wVQa"),
      l = a("bvo3"),
      s = a("OWtl")
    let o = (0, n.vU)(s.u, (e, { get: t }) => {
        let a = t(i.chatGptAuthenticatedAccountId$)
        return (0, l.PS)({
          accountId: a,
          userId: t(i.chatGptAuthenticatedUserId$),
          isProfileVisible: t(r.H),
          enabled: null != a,
        })
      }),
      c = (0, n.i1)(s.u, (e, { get: t }) => {
        let a = t(i.chatGptAuthenticatedUserId$),
          n = e.find((e) => null != a && e.split("__")[0] === a.split("__")[0]) ?? null
        if (null == n) return { accountUserId: n, url: null, loading: !1 }
        let r = t(o, null),
          l = r.data?.imageUrl
        return {
          accountUserId: n,
          url: l?.startsWith("https://cdn.auth0.com/avatars/") ? null : (l ?? null),
          loading: r.isLoading,
        }
      })
    a.d(t, {}, { H: c })
  },
  rTPf(e, t, a) {
    var n = a("CpsU"),
      i = a.n(n),
      r = a("fo2r"),
      l = a("meUz"),
      s = a("SPnB"),
      o = a("Kwur"),
      c = a("hlkZ"),
      d = a("AOG7"),
      u = a("OWtl"),
      p = a("Wuyk"),
      f = a("rvFo")
    let m = (0, r.T1)(u.u, ({ accountId: e, userId: t, namesOnly: a = !1 }, { scope: n }) => {
        let r = null
        return (s, d) => {
          d.throwIfAborted()
          let u = (0, l.udX)()
          if (r?.account?.signal.aborted || null == r) {
            let l = { lookups: [{ accountUserId: s, signal: d, result: u }] }
            r = l
            let p = (0, c.hI)(n, e, t)
            ;((l.account = p),
              setTimeout(() => {
                r === l && (r = null)
                let t = l.lookups.filter((e) => !e.signal.aborted || (e.result.reject(e.signal.reason), !1))
                Promise.all(
                  i()(t, 50).map(async (t) => {
                    try {
                      p.signal.throwIfAborted()
                      let n = await o.Request.safeGet("/spaces/people", {
                        parameters: {
                          query: {
                            account_id: e,
                            ...(a ? { names_only: !0 } : { include_profile_details: !0 }),
                            account_user_ids: t.map((e) => e.accountUserId),
                            limit: t.length,
                          },
                        },
                        signal: p.signal,
                      })
                      for (let e of (p.signal.throwIfAborted(), t))
                        e.result.resolve(n.items.find((t) => t.account_user_id === e.accountUserId) ?? null)
                    } catch (e) {
                      for (let a of t) a.result.reject(e)
                    }
                  }),
                ).finally(p.stop)
              }, 0))
          } else r.lookups.push({ accountUserId: s, signal: d, result: u })
          return u.promise
        }
      }),
      g = (0, r.vU)(u.u, (e, { get: t }) => {
        let a = t(c.DO),
          n = t(s.chatGptAuthenticatedUserId$),
          i = t(s.kf),
          r = null == a ? null : t(m, { accountId: a, userId: n })
        return {
          enabled: null != a && null != n && "loaded" === i.status && "workspace" === i.structure,
          queryKey: ["space-person", a, n, e],
          staleTime: 3e5,
          retry: p.kh,
          refetchOnMount: !0,
          queryFn: async ({ signal: t }) => {
            if (null == r) throw Error("account id is required")
            let a = await r(e, t)
            return (t.throwIfAborted(), a)
          },
        }
      }),
      h = (0, r.vU)(u.u, (e, { get: t }) => {
        let a = t(c.DO),
          n = t(s.chatGptAuthenticatedUserId$),
          i = t(s.kf),
          r =
            "loaded" === i.status
              ? "workspace" === i.structure
              : "workspace" === i.structureAtLogin && a === t(s.chatGptAuthenticatedAccountId$)
        return {
          enabled: null != a && null != n && r,
          queryKey: ["space-person-name", a, n, e],
          staleTime: 3e5,
          retry: !1,
          queryFn: async ({ signal: i }) => {
            if (null == a) return null
            let r = t(m, { accountId: a, userId: n, namesOnly: !0 }),
              l = await r(e, i)
            return (i.throwIfAborted(), l?.name?.trim() || null)
          },
        }
      }),
      _ = (0, r.i1)(u.u, (e, { get: t }) => {
        if (null == e) return null
        let a = t(g, e, { enabled: !1 }).data?.name?.trim()
        if (a) return a
        let n = t(h, e)
        return n.isError ? t(g, e).data?.name?.trim() || null : (n.data ?? null)
      }),
      y = (0, r.vU)(u.u, (e, { get: t, scope: a }) => {
        let n = t(c.DO),
          i = t(s.chatGptAuthenticatedUserId$)
        return {
          enabled: null != n && n === t(s.Ys) && e.length > 0,
          queryKey: ["space-people", n, i, e],
          staleTime: f.D.THIRTY_SECONDS,
          gcTime: f.D.ONE_MINUTE,
          retry: p.kh,
          refetchOnMount: !0,
          queryFn: async ({ signal: t }) => {
            if (
              (await new Promise((e, a) => {
                let n = () => {
                    ;(clearTimeout(i), a(new DOMException("Aborted", "AbortError")))
                  },
                  i = setTimeout(() => {
                    ;(t.removeEventListener("abort", n), e())
                  }, 150)
                ;(t.addEventListener("abort", n, { once: !0 }), t.aborted && n())
              }),
              null == n)
            )
              throw Error("account id is required")
            let r = (0, c.hI)(a, n, i),
              l = AbortSignal.any([t, r.signal])
            try {
              l.throwIfAborted()
              let t = await (0, d.We)(n, e, l)
              for (let e of (l.throwIfAborted(), t)) {
                let t = a.query.snapshot(g, e.account_user_id),
                  n = t.getData(),
                  i = e.profile_username === n?.profile_username,
                  r = {
                    ...n,
                    ...e,
                    name: e.name ?? n?.name ?? null,
                    profile_username: i ? n?.profile_username : null,
                    profile_url: i ? n?.profile_url : null,
                  }
                ;((r.avatar_url = r.avatar_url ?? n?.avatar_url),
                  t.setData(r, { updatedAt: i ? (a.queryClient.getQueryState(t.queryKey)?.dataUpdatedAt ?? 0) : 0 }))
              }
              return t.map((e) => ({ ...e, name: e.name ?? null }))
            } finally {
              r.stop()
            }
          },
        }
      }),
      x = (0, r.i1)(u.u, (e, { get: t }) => (null == e || null == t(c.DO) ? null : (t(g, e).data?.avatar_url ?? null))),
      v = (0, r.i1)(u.u, (e, { get: t }) => (null == e ? null : t(g, e).data?.name?.trim() || null))
    a.d(t, {}, { DC: y, Ks: g, ik: v, tg: x, xW: _ })
  },
  AAxy(e, t, a) {
    var n = a("fo2r"),
      i = a("meUz"),
      r = a("svjy"),
      l = a("q3j5"),
      s = a("TYK1"),
      o = a("rTPf"),
      c = a("OWtl"),
      d = a("fEVS")
    let u = (0, n.i1)(c.u, ({ ownerName: e, conversationId: t, mention: a = !1 }, { get: n }) => {
        let o = null == t ? null : n(s.cloudAeonByThreadId$, (0, i.JXB)(t)).data
        if (null != o && !(0, l.x)(o.display_name)) return (a ? "@" : "") + o.display_name
        let c = e?.trim().split(/\s+/u)[0]
        return n(r.g).formatMessage(
          {
            id: "codex.page.dot.ownerLabel.productName",
            defaultMessage:
              "{mention, select, true {@} other {}}{hasOwner, select, true {{name}\u2019s {dot}} other {{dot}}}",
            description:
              "Shared Page label for a dot, an always-on agent, using the responsible person's first name when known. dot is a common noun for the agent and must remain untranslated. Mention labels start with @. Never use the agent's private nickname.",
          },
          { mention: a, hasOwner: !!c, name: c, dot: "dot" },
        )
      }),
      p = (0, n.i1)(c.u, ({ owner: e, ownerName: t, viewer: a, orbit: n }, { get: i }) => {
        let l = i(o.ik, e) ?? t,
          s = l === e ? void 0 : l?.trim().split(/\s+/u)[0]
        if (null != n) return i(u, { ownerName: s, conversationId: e === a ? n.threadId : void 0, mention: !0 })
        let c = i(r.g)
        return e !== a && s
          ? c.formatMessage(
              {
                id: "codex.page.taskMention.ownerLabel",
                defaultMessage: "@{name}\u2019s ChatGPT",
                description: "ChatGPT task mention shown to someone other than its owner, using the owner's first name",
              },
              { name: s },
            )
          : c.formatMessage({
              id: "codex.page.taskMention.selfLabel",
              defaultMessage: "@ChatGPT",
              description:
                "ChatGPT task mention shown to its owner or when the owner\u2019s name is unavailable; keep the product name",
            })
      }),
      f = (0, n.i1)(
        c.u,
        ({ sources: e, viewer: t }, { get: a }) => {
          if (!e.length) return
          let n = {}
          for (let i of e) {
            let e = (0, d.FD)(i)[0]
            if (null != e) {
              let { owner: r, ownerName: l, orbit: s } = e
              n[i] = a(p, { owner: r, ownerName: l, orbit: s, viewer: t })
            }
          }
          return n
        },
        { autoDispose: !0 },
      )
    a.d(
      t,
      {},
      {
        GD: p,
        bx: u,
        f9: f,
        ft: function (e) {
          let t = new Set()
          for (let a of e) if (a.includes("](task")) for (let { from: e, to: n } of (0, d.FD)(a)) t.add(a.slice(e, n))
          return [...t].sort()
        },
      },
    )
  },
  uAks(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      r = a("fo2r"),
      l = a("AAxy")
    a.d(
      t,
      {},
      {
        _: function (e) {
          let t,
            a = (0, i.c)(2),
            s = (0, r._U)(l.bx, e)
          return (a[0] !== s ? ((t = (0, n.jsx)(n.Fragment, { children: s })), (a[0] = s), (a[1] = t)) : (t = a[1]), t)
        },
        a: function (e) {
          let t,
            a,
            s = (0, i.c)(7),
            { owner: o, ownerName: c, viewer: d, orbit: u } = e
          s[0] !== u || s[1] !== o || s[2] !== c || s[3] !== d
            ? ((t = { owner: o, ownerName: c, viewer: d, orbit: u }),
              (s[0] = u),
              (s[1] = o),
              (s[2] = c),
              (s[3] = d),
              (s[4] = t))
            : (t = s[4])
          let p = (0, r._U)(l.GD, t)
          return (s[5] !== p ? ((a = (0, n.jsx)(n.Fragment, { children: p })), (s[5] = p), (s[6] = a)) : (a = s[6]), a)
        },
      },
    )
  },
  elmM(e, t, a) {
    a.r(t)
    var n = a("ZU27"),
      i = a("q5VV"),
      r = a("XXJV"),
      l = a("vNsB")
    let s = (0, i.Y)({ open: o })
    function o(e, t, { tabId: a, insertPosition: i, revealAndFocus: c = !0 } = {}) {
      return (
        !!s.isAvailable(e) &&
        null != (0, l.G)(t) &&
        ((0, n.AP)(e, s, {
          kind: s.kind,
          id: a ?? `profile:${crypto.randomUUID()}`,
          insertPosition: i,
          props: { profileUrl: t },
          revealAndFocus: c,
        }),
        c && (0, r.yI)(e),
        !0)
      )
    }
    a.d(t, {}, { openProfileTab: o })
  },
  AOG7(e, t, a) {
    var n = a("niyd"),
      i = a("Qj3r"),
      r = a("jwbD"),
      l = a("h6fL"),
      s = a("rvFo"),
      o = a("kK7d"),
      c = a("GEsy"),
      d = a("eShZ")
    async function u(e, t, a, { includeProfilePhotos: n = !1, includeTotal: i, limit: r = 10 } = {}) {
      return (
        await o.CodexRequest.safeGet("/accounts/{account_id}/users", {
          parameters: {
            path: { account_id: e },
            query: { limit: r, offset: 0, query: t, include_profile_photos: n, include_total: i },
          },
          signal: a,
        })
      ).items
    }
    a.d(
      t,
      {},
      {
        AB: u,
        C4: async function (e, t, a) {
          let n = t.trim().toLowerCase(),
            i = await u(e, n, a)
          return i.find((e) => e.email?.trim().toLowerCase() === n)?.account_user_id
        },
        Nc: function (e, t) {
          let a,
            d,
            u,
            p,
            f,
            m,
            g,
            h = (0, n.c)(23)
          h[0] !== t ? ((a = void 0 === t ? {} : t), (h[0] = t), (h[1] = a)) : (a = h[1])
          let { includeMemberCounts: _ } = a,
            y = void 0 !== _ && _,
            { accountId: x, authMethod: v } = (0, l.As)()
          h[2] !== e ? ((d = e.trim()), (h[2] = e), (h[3] = d)) : (d = h[3])
          let w = d,
            b = (0, c.o)(w, 150)
          return (
            h[4] !== y ? ((u = y ? ["member-counts"] : []), (h[4] = y), (h[5] = u)) : (u = h[5]),
            h[6] !== x || h[7] !== w || h[8] !== u
              ? ((p = ["workspace-groups", x, w, ...u]), (h[6] = x), (h[7] = w), (h[8] = u), (h[9] = p))
              : (p = h[9]),
            h[10] !== x || h[11] !== v || h[12] !== b || h[13] !== w
              ? ((f = (0, r.TE)(v) && null != x && w.length > 0 && w === b),
                (h[10] = x),
                (h[11] = v),
                (h[12] = b),
                (h[13] = w),
                (h[14] = f))
              : (f = h[14]),
            h[15] !== x || h[16] !== y || h[17] !== w
              ? ((m = async (e) => {
                  let { signal: t } = e
                  if (null == x) throw Error("account id is required")
                  return (
                    await o.CodexRequest.safeGet("/accounts/{account_id}/groups", {
                      parameters: {
                        path: { account_id: x },
                        query: { limit: 10, offset: 0, query: w, include_member_counts: y, include_total: !1 },
                      },
                      signal: AbortSignal.any([t, AbortSignal.timeout(15e3)]),
                    })
                  ).items
                }),
                (h[15] = x),
                (h[16] = y),
                (h[17] = w),
                (h[18] = m))
              : (m = h[18]),
            h[19] !== p || h[20] !== f || h[21] !== m
              ? ((g = {
                  queryKey: p,
                  enabled: f,
                  networkMode: "always",
                  refetchOnReconnect: !0,
                  retry: !1,
                  queryFn: m,
                  staleTime: s.D.ONE_MINUTE,
                }),
                (h[19] = p),
                (h[20] = f),
                (h[21] = m),
                (h[22] = g))
              : (g = h[22]),
            (0, i.I)(g)
          )
        },
        Nv: function (e, t) {
          let a,
            o,
            d,
            p,
            f,
            m,
            g,
            h = (0, n.c)(23)
          h[0] !== t ? ((a = void 0 === t ? {} : t), (h[0] = t), (h[1] = a)) : (a = h[1])
          let { includeProfilePhotos: _ } = a,
            y = void 0 !== _ && _,
            { accountId: x, authMethod: v } = (0, l.As)()
          h[2] !== e ? ((o = e.trim()), (h[2] = e), (h[3] = o)) : (o = h[3])
          let w = o,
            b = (0, c.o)(w, 150)
          return (
            h[4] !== y ? ((d = y ? ["profile-photos"] : []), (h[4] = y), (h[5] = d)) : (d = h[5]),
            h[6] !== x || h[7] !== w || h[8] !== d
              ? ((p = ["workspace-users", x, w, ...d]), (h[6] = x), (h[7] = w), (h[8] = d), (h[9] = p))
              : (p = h[9]),
            h[10] !== x || h[11] !== v || h[12] !== b || h[13] !== w
              ? ((f = (0, r.TE)(v) && null != x && w.length > 0 && w === b),
                (h[10] = x),
                (h[11] = v),
                (h[12] = b),
                (h[13] = w),
                (h[14] = f))
              : (f = h[14]),
            h[15] !== x || h[16] !== y || h[17] !== w
              ? ((m = (e) => {
                  let { signal: t } = e
                  if (null == x) throw Error("account id is required")
                  return u(x, w, AbortSignal.any([t, AbortSignal.timeout(15e3)]), { includeProfilePhotos: y })
                }),
                (h[15] = x),
                (h[16] = y),
                (h[17] = w),
                (h[18] = m))
              : (m = h[18]),
            h[19] !== p || h[20] !== f || h[21] !== m
              ? ((g = {
                  queryKey: p,
                  enabled: f,
                  networkMode: "always",
                  refetchOnReconnect: !0,
                  retry: !1,
                  queryFn: m,
                  staleTime: s.D.ONE_MINUTE,
                }),
                (h[19] = p),
                (h[20] = f),
                (h[21] = m),
                (h[22] = g))
              : (g = h[22]),
            (0, i.I)(g)
          )
        },
        We: async function (e, t, a) {
          try {
            return (
              await o.CodexRequest.safeGet("/spaces/people", {
                parameters: { query: { account_id: e, query: t, limit: 10, offset: 0 } },
                signal: a,
              })
            ).items
          } catch (e) {
            if (!(e instanceof d.FetchError && 404 === e.status)) throw e
          }
          return u(e, t, a)
        },
      },
    )
  },
  GEsy(e, t, a) {
    var n = a("niyd"),
      i = a("AApV")
    a.d(
      t,
      {},
      {
        o: function (e, t) {
          let a,
            r,
            l = (0, n.c)(4),
            [s, o] = (0, i.useState)(e)
          return (
            l[0] !== t || l[1] !== e
              ? ((a = () => {
                  let a = window.setTimeout(() => o(e), t)
                  return () => window.clearTimeout(a)
                }),
                (r = [e, t]),
                (l[0] = t),
                (l[1] = e),
                (l[2] = a),
                (l[3] = r))
              : ((a = l[2]), (r = l[3])),
            (0, i.useEffect)(a, r),
            s
          )
        },
      },
    )
  },
  zLxM(e, t, a) {
    let n = (0, a("xvF4").a)({
      name: "person-2-badge-plus-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 0.523682, y: 2.752441, width: 19.090393, height: 15.952148 },
        visualBounds: { x: 0.523682, y: 2.752441, width: 19.090393, height: 15.952148 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 0.523682, y: 2.752441, width: 19.090393, height: 15.952148 },
        center: { x: 10.068879, y: 10.728515 },
        insets: { top: 2.752441, right: 0.385925, bottom: 1.295411, left: 0.523682 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 10.068879, y: 10.728515 },
          foreground: { x: 10.068879, y: 10.728515 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M16.45313 12.375c0.35937 0 0.65625 0.29688 0.65625 0.67188v1.82812h1.84375c0.35937 0 0.65625 0.29688 0.65625 0.67188 0 0.35937-0.29688 0.65625-0.65625 0.65625h-1.84375v1.84375c0 0.35937-0.29688 0.65625-0.65625 0.65625-0.375 0-0.67188-0.29688-0.67188-0.65625v-1.84375h-1.82812c-0.375 0-0.67188-0.29688-0.67188-0.65625 0-0.375 0.29688-0.67188 0.67188-0.67188h1.82812v-1.82812c0-0.375 0.29688-0.67188 0.67188-0.67188z" fill="currentColor"/> <path d="M13.25 10.75c0.35938 0 0.65625 0.29688 0.65625 0.65625 0 0.375-0.29687 0.67188-0.65625 0.67188-2.5625 0-4.65625 1.95312-4.85937 4.4375-0.03125 0.375-0.35938 0.64062-0.71875 0.60937-0.375-0.03125-0.64063-0.35937-0.60938-0.71875 0.26563-3.17187 2.9375-5.65625 6.1875-5.65625z" fill="currentColor"/> <path d="M5.78125 10.625c0.35938 0 0.70313 0.03125 1.03125 0.10938 0.35938 0.07812 0.59375 0.42187 0.51563 0.78125-0.07813 0.35937-0.4375 0.59375-0.79688 0.51562-0.23437-0.04687-0.48437-0.07812-0.75-0.07812-2.0625 0-3.75 1.59375-3.9375 3.60937-0.03125 0.35938-0.34375 0.625-0.71875 0.59375-0.35937-0.03125-0.625-0.34375-0.59375-0.71875 0.23438-2.6875 2.5-4.8125 5.25-4.8125z" fill="currentColor"/> <path d="M13.25 2.75c1.9375 0 3.51563 1.57813 3.51563 3.53125 0 1.9375-1.57813 3.51563-3.51563 3.51563-1.95312 0-3.53125-1.57813-3.53125-3.51563 0-1.95312 1.57813-3.53125 3.53125-3.53125zM13.25 4.07813c-1.21875 0-2.20312 0.98437-2.20312 2.20312 0 1.20313 0.98437 2.1875 2.20312 2.1875 1.20313 0 2.1875-0.98437 2.1875-2.1875 0-1.21875-0.98437-2.20312-2.1875-2.20312z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M5.60938 3.48438c1.6875 0 3.04687 1.375 3.04687 3.04687 0 1.6875-1.35937 3.04688-3.04687 3.04688-1.67188 0-3.04688-1.35938-3.04688-3.04688 0-1.67187 1.375-3.04687 3.04688-3.04687zM5.60938 4.8125c-0.9375 0-1.70313 0.78125-1.70313 1.71875 0 0.95313 0.76563 1.71875 1.70313 1.71875 0.95312 0 1.71875-0.76562 1.71875-1.71875 0-0.9375-0.76563-1.71875-1.71875-1.71875z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { P: n })
  },
}
//# sourceMappingURL=461577.06a39945ca.js.map
