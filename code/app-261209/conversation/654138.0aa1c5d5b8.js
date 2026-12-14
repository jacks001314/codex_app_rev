export const __rspack_esm_ids = [654138]
export const __webpack_modules__ = {
  BXfA(e, t, n) {
    var a = n("KaH3")
    n.d(
      t,
      {},
      {
        A: function (e, t) {
          let n = (0, a.GI)(t ?? void 0) ?? e.url ?? t
          return null == n ? null : { ...e, url: n }
        },
      },
    )
  },
  EWTL(e, t, n) {
    var a = n("i5ac"),
      r = n.n(a),
      l = n("g3QY")
    function s(e) {
      return e.content
        .flatMap((e) => ("text" === e.content_type ? [e.text] : []))
        .join("\n\n")
        .trim()
    }
    function i({ replyToReviewThreadId: e, position: t }) {
      return JSON.stringify([e, t.path, t.side, t.line])
    }
    n.d(
      t,
      {},
      {
        BI: function (e) {
          return {
            line: e.position.line,
            path: e.position.path,
            side: e.position.side,
            startLine: e.position.start_line ?? void 0,
            startSide: e.position.start_side ?? void 0,
          }
        },
        GM: s,
        K: function (e) {
          return e.reviewThreadId ?? e.url ?? (0, l.y6)(e)
        },
        jX: function (e, t, n) {
          if ((0, l.y6)({ ...t, content: e.content }) !== (0, l.y6)(e)) return 0
          let a = s(e),
            r = (e) => null != n && e?.toLowerCase() === n.toLowerCase()
          if (null != e.replyToReviewThreadId)
            return t.reviewThreadId !== e.replyToReviewThreadId
              ? 0
              : null != t.replies
                ? t.replies.filter((e) => r(e.authorLogin) && e.body.trim() === a).length
                : (0, l.Rx)(t)
                    .slice(1)
                    .filter((e) => r(e.authorLogin) && e.text === a).length
          let i = (0, l.Rx)(t)[0]
          return i?.text === a && r(i.authorLogin ?? t.authorLogin) ? 1 : 0
        },
        qm: function ({ currentComments: e, nextComments: t }) {
          let n = new Set(),
            a = new Set()
          for (let t of e) (n.add((0, l.y6)(t)), null != t.replyToReviewThreadId && "" === s(t) && a.add(i(t)))
          let o = [],
            u = []
          for (let e of t)
            "" !== s(e) &&
              (null != e.replyToReviewThreadId && a.has(i(e)) ? o.push(e) : n.has((0, l.y6)(e)) || u.push(e))
          return r()([...o, ...u], l.y6)
        },
        r8: function (e, t, n) {
          return { commentKey: (0, l.y6)(t), revision: e, ...(null == n ? {} : { diffSnapshot: n }) }
        },
      },
    )
  },
  CASd(e, t, n) {
    var a = n("tUUe")
    n.d(
      t,
      {},
      {
        U$: function (e, t, n) {
          switch (t) {
            case "closed":
              return "close"
            case "draft":
              return "mark-draft"
            case "open":
              if ("closed" !== e) return "mark-ready"
              return n ? "reopen-ready" : "reopen"
          }
        },
        XE: function (e, t) {
          if (null != e.reviewThreadId) {
            let n = t.byReviewThreadId.get(e.reviewThreadId)
            if (null != n) return n
          }
          return (null == e.url ? null : t.byUrl.get(e.url)) ?? null
        },
        ZF: function (e) {
          let t = new Map(),
            n = new Map()
          for (let a of e ?? [])
            (null == a.reviewThreadId || t.has(a.reviewThreadId) || t.set(a.reviewThreadId, a),
              null != a.reviewThreadId || null == a.url || n.has(a.url) || n.set(a.url, a))
          return { byReviewThreadId: t, byUrl: n }
        },
        ah: function (e, t, n) {
          let r =
              null != n
                ? n.position
                : null == t.line || null == t.path || null == t.side
                  ? null
                  : {
                      line: t.line,
                      path: t.path,
                      side: t.side,
                      start_line: t.startLine ?? void 0,
                      start_side: t.startSide ?? void 0,
                    },
            l =
              null == r || null == t.originalLine
                ? r
                : { ...r, line: t.originalLine, start_line: t.originalStartLine ?? t.originalLine }
          return { provider: (0, a.u)(e), position: r, diffHunkPosition: l }
        },
      },
    )
  },
  fFMT(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("KoXI"),
      s = n("XbZH"),
      i = n("Uokk"),
      o = n("HOLv"),
      u = n("BWrV"),
      c = n("MIZk")
    function d(e) {
      let { isExpanded: t, isLoadingMore: n, onToggle: r } = e
      return (0, a.jsxs)(c.Ck, {
        tone: "tertiary",
        disabled: n,
        "aria-busy": n,
        onClick: r,
        children: [
          (0, a.jsx)(c.sW, { variant: "custom", children: (0, a.jsx)(o.I, { asset: t ? s.V : l.K }) }),
          (0, a.jsx)(c.Qw, {
            children: t
              ? (0, a.jsx)(i.A, { id: "codex.dynamicIsle.showLess", defaultMessage: "Show less" })
              : (0, a.jsx)(i.A, { id: "codex.dynamicIsle.showMore", defaultMessage: "Show more" }),
          }),
        ],
      })
    }
    n.d(
      t,
      {},
      {
        L: function (e) {
          let t,
            n = (0, r.c)(2)
          return (
            n[0] !== e ? ((t = (0, a.jsx)(u.n, { ...e, renderPagination: d })), (n[0] = e), (n[1] = t)) : (t = n[1]),
            t
          )
        },
      },
    )
  },
  HFiL(e, t, n) {
    var a = n("fo2r"),
      r = n("OWtl"),
      l = n("OMIV")
    let s = (0, a.un)(r.u, ({ get: e }) => e(l.JW, "2208356192"))
    n.d(t, {}, { U: s })
  },
  Tk44(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("Uokk"),
      s = n("To5n"),
      i = n("ygO2"),
      o = n("FrrB"),
      u = n("RNul"),
      c = n("DV3c"),
      d = n("uwcW")
    function m(e) {
      return (0, a.jsx)(s.N_, { className: "underline", to: "/archive", children: e }, "archivedChats")
    }
    n.d(
      t,
      {},
      {
        HX: function () {
          let e,
            t = (0, r.c)(1)
          return (
            t[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, a.jsx)(c.x.Item, {
                  className: "select-none",
                  role: "status",
                  tone: "muted",
                  children: (0, a.jsx)(c.x.ItemLabel, {
                    children: (0, a.jsx)(l.A, {
                      id: "restricted.aeonMessaging.activity.empty",
                      defaultMessage: "No recent activity",
                    }),
                  }),
                })),
                (t[0] = e))
              : (e = t[0]),
            e
          )
        },
        Ib: function () {
          let e,
            t = (0, r.c)(1)
          return (
            t[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, a.jsx)(c.x.Item, {
                  className: "select-none",
                  role: "status",
                  tone: "muted",
                  children: (0, a.jsx)(c.x.ItemLabel, {
                    children: (0, a.jsx)(d.q, {
                      children: (0, a.jsx)(l.A, {
                        id: "restricted.aeonMessaging.activity.loading",
                        defaultMessage: "Loading activity",
                      }),
                    }),
                  }),
                })),
                (t[0] = e))
              : (e = t[0]),
            e
          )
        },
        Sd: function (e) {
          let t,
            n,
            s,
            u,
            c = (0, r.c)(12),
            { state: d, isRetrying: g, onRetry: h } = e,
            p = void 0 !== g && g
          c[0] !== d
            ? ((t = (0, a.jsx)(l.A, {
                id: "orbit.activity.detail.feedback.title",
                defaultMessage:
                  "{state, select, archived {Couldn\u2019t load this archived chat} missing {This chat is no longer available} empty {No messages yet} other {Couldn\u2019t load this chat}}",
                values: { state: d },
              })),
              (c[0] = d),
              (c[1] = t))
            : (t = c[1])
          let f = t
          c[2] !== d
            ? ((n = (0, a.jsx)(l.A, {
                id: "orbit.activity.detail.feedback.descriptionWithArchivedSettings",
                defaultMessage:
                  "{state, select, archived {We couldn\u2019t retrieve its messages. View <archivedChats>archived chats</archivedChats>} missing {It may have been deleted or you may no longer have access} empty {This chat doesn\u2019t have any messages to display} other {Check your connection and try again}}",
                values: { state: d, archivedChats: m },
              })),
              (c[2] = d),
              (c[3] = n))
            : (n = c[3])
          let v = n
          c[4] !== p || c[5] !== h || c[6] !== d
            ? ((s =
                "empty" !== d && h
                  ? (0, a.jsx)(i.$, {
                      loading: p,
                      disabled: p,
                      onClick: h,
                      children: (0, a.jsx)(l.A, {
                        id: "orbit.activity.detail.feedback.retry",
                        defaultMessage: "Try again",
                      }),
                    })
                  : null),
              (c[4] = p),
              (c[5] = h),
              (c[6] = d),
              (c[7] = s))
            : (s = c[7])
          let x = s
          return (
            c[8] !== x || c[9] !== v || c[10] !== f
              ? ((u = (0, a.jsx)("div", {
                  className: "flex min-h-0 flex-1",
                  role: "status",
                  children: (0, a.jsx)(o.A, { className: "flex-1", title: f, description: v, actions: x }),
                })),
                (c[8] = x),
                (c[9] = v),
                (c[10] = f),
                (c[11] = u))
              : (u = c[11]),
            u
          )
        },
        oi: function (e) {
          let t,
            n,
            s,
            i,
            o = (0, r.c)(14),
            { isRetrying: d, onRetry: m } = e,
            g = void 0 !== d && d,
            h = m ? c.x.ItemButton : c.x.Item
          return (
            o[0] !== g
              ? ((t = g
                  ? (0, a.jsx)(c.x.ItemLeading, { "aria-hidden": !0, children: (0, a.jsx)(u.y, { as: "span" }) })
                  : null),
                (o[0] = g),
                (o[1] = t))
              : (t = o[1]),
            o[2] !== g
              ? ((n = (0, a.jsx)(c.x.ItemLabel, {
                  children: g
                    ? (0, a.jsx)(l.A, {
                        id: "restricted.aeonMessaging.activity.retrying",
                        defaultMessage: "Retrying activity\u2026",
                      })
                    : (0, a.jsx)(l.A, {
                        id: "restricted.aeonMessaging.activity.error",
                        defaultMessage: "Couldn\u2019t load activity",
                      }),
                })),
                (o[2] = g),
                (o[3] = n))
              : (n = o[3]),
            o[4] !== g || o[5] !== m
              ? ((s =
                  !g && m
                    ? (0, a.jsx)(c.x.ItemMeta, {
                        children: (0, a.jsx)(l.A, {
                          id: "restricted.aeonMessaging.activity.retry",
                          defaultMessage: "Try again",
                        }),
                      })
                    : null),
                (o[4] = g),
                (o[5] = m),
                (o[6] = s))
              : (s = o[6]),
            o[7] !== h || o[8] !== g || o[9] !== m || o[10] !== t || o[11] !== n || o[12] !== s
              ? ((i = (0, a.jsx)("div", {
                  role: "status",
                  children: (0, a.jsxs)(h, { className: "select-none", disabled: g, onClick: m, children: [t, n, s] }),
                })),
                (o[7] = h),
                (o[8] = g),
                (o[9] = m),
                (o[10] = t),
                (o[11] = n),
                (o[12] = s),
                (o[13] = i))
              : (i = o[13]),
            i
          )
        },
        t1: function (e) {
          let t,
            n,
            s = (0, r.c)(6),
            { animateContentResize: i, children: o, title: u } = e,
            d = void 0 !== i && i
          return (
            s[0] !== u
              ? ((t =
                  u ??
                  (0, a.jsx)(l.A, {
                    id: "restricted.aeonMessaging.activityHeading",
                    defaultMessage: "Recent activity",
                  })),
                (s[0] = u),
                (s[1] = t))
              : (t = s[1]),
            s[2] !== d || s[3] !== o || s[4] !== t
              ? ((n = (0, a.jsx)(c.x.Section, {
                  animateContentResize: d,
                  sectionKey: "orbit-activity",
                  divider: !1,
                  mode: "accordion",
                  headingLevel: 3,
                  landmark: !1,
                  title: t,
                  children: o,
                })),
                (s[2] = d),
                (s[3] = o),
                (s[4] = t),
                (s[5] = n))
              : (n = s[5]),
            n
          )
        },
      },
    )
  },
  uwcW(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("X3K1")
    n.d(
      t,
      {},
      {
        q: function (e) {
          let t,
            n,
            s,
            i = (0, r.c)(5),
            { children: o } = e
          return (
            i[0] !== o
              ? ((t = (0, a.jsx)("span", { className: "opacity-0", children: o })), (i[0] = o), (i[1] = t))
              : (t = i[1]),
            i[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((n = (0, a.jsx)("span", {
                  className: "absolute inset-0 flex items-center",
                  "aria-hidden": !0,
                  children: (0, a.jsx)(l.X, { className: "w-full", as: "span", size: "sm" }),
                })),
                (i[2] = n))
              : (n = i[2]),
            i[3] !== t
              ? ((s = (0, a.jsxs)("span", { className: "relative inline-block", children: [t, n] })),
                (i[3] = t),
                (i[4] = s))
              : (s = i[4]),
            s
          )
        },
      },
    )
  },
  Swc1(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("Qp2d"),
      s = n("Uokk"),
      i = n("HOLv"),
      o = n("CPf1")
    n.d(
      t,
      {},
      {
        K: function (e) {
          let t,
            n,
            u,
            c,
            d = (0, r.c)(8),
            { atCapacity: m, titleAs: g } = e,
            h = void 0 !== m && m,
            p = void 0 === g ? "h3" : g
          return (
            d[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, a.jsx)(i.I, { asset: l.G, className: "text-info" })), (d[0] = t))
              : (t = d[0]),
            d[1] !== h
              ? ((n = h
                  ? (0, a.jsx)(s.A, {
                      id: "restricted.aeon.messaging.setup.capacityTitle",
                      defaultMessage: "We\u2019re out of phone lines for now",
                    })
                  : (0, a.jsx)(s.A, {
                      id: "restricted.aeon.messaging.setup.unavailableTitle",
                      defaultMessage: "Texting isn\u2019t available right now",
                    })),
                (u = h
                  ? (0, a.jsx)(s.A, {
                      id: "restricted.aeon.messaging.setup.capacityDescription.productName",
                      defaultMessage:
                        "Please check back later to set up texting. You can keep using your {dot} in the meantime.",
                      values: { dot: "dot" },
                    })
                  : (0, a.jsx)(s.A, {
                      id: "restricted.aeon.messaging.setup.unavailableDescription.productName",
                      defaultMessage: "You can keep using your {dot} in the meantime",
                      values: { dot: "dot" },
                    })),
                (d[1] = h),
                (d[2] = n),
                (d[3] = u))
              : ((n = d[2]), (u = d[3])),
            d[4] !== n || d[5] !== u || d[6] !== p
              ? ((c = (0, a.jsx)("div", {
                  className: "flex flex-1 flex-col gap-6",
                  role: "status",
                  children: (0, a.jsx)(o.mz, { icon: t, titleAs: p, title: n, description: u }),
                })),
                (d[4] = n),
                (d[5] = u),
                (d[6] = p),
                (d[7] = c))
              : (c = d[7]),
            c
          )
        },
      },
    )
  },
  tPFR(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("tMFs"),
      s = n("Id12"),
      i = n("CEvE"),
      o = n("V6y6"),
      u = n("taIy"),
      c = n("fo2r"),
      d = n("meUz"),
      m = n("AApV"),
      g = n("VsZQ"),
      h = n("Uokk"),
      p = n("SPnB"),
      f = n("ygO2"),
      v = n("MrQ5"),
      x = n("Ot7V"),
      y = n("bVeK"),
      b = n("m22M"),
      j = n("OWtl"),
      I = n("DV3c"),
      w = n("sMz9"),
      M = n("v2mk"),
      _ = n("gdZA"),
      S = n("TYK1"),
      A = n("nZBp"),
      q = n("OS61"),
      k = n("om2R"),
      C = n("wufW"),
      R = n("a22I"),
      P = n("CPf1"),
      L = n("Swc1")
    let U = (0, m.lazy)(async () => ({
      default: (await Promise.all([n.e(357381), n.e(512908)]).then(() => n("q7NM"))).DotMessagingPhoneSetupDialog,
    }))
    function T(e) {
      let t,
        n,
        l,
        s,
        i,
        u,
        v,
        x,
        w,
        q,
        T,
        $,
        N,
        Q,
        O,
        B,
        E,
        W,
        F = (0, r.c)(104),
        {
          renderShortcut: K,
          embeddedTextingSetup: G,
          accountId: V,
          children: H,
          conversationId: X,
          isVisible: z,
          messagingEnabled: Y,
          mode: Z,
          userId: J,
          onSetup: ee,
          onClose: et,
        } = e,
        en = (0, c.gh)(j.u),
        ea = (0, g.A)(),
        er = (0, o.jE)(),
        el = (0, c._U)(b.NE, X),
        es = (0, c._U)(_.zQ, X) ?? el,
        ei = (0, m.useRef)(null),
        [eo, eu] = (0, m.useState)(null)
      F[0] !== V || F[1] !== X || F[2] !== J
        ? ((t = ["aeon-messaging-phone", V, J, X]), (F[0] = V), (F[1] = X), (F[2] = J), (F[3] = t))
        : (t = F[3])
      let ec = t
      F[4] !== z ? ((n = { enabled: z }), (F[4] = z), (F[5] = n)) : (n = F[5])
      let ed = (0, c._U)(C.OG, X, n),
        em = (0, c._U)(z ? C.q1 : "unavailable", X)
      F[6] !== Y || F[7] !== Z || F[8] !== ed.data || F[9] !== em
        ? ((l =
            (0, M.E)(em, "complete", "incomplete", "capacity") ||
            (ed.data?.binding?.state === "active" &&
              (!Y || (!1 === ed.data.texting_eligible && (0, M.E)(Z, "section", "content"))))),
          (F[6] = Y),
          (F[7] = Z),
          (F[8] = ed.data),
          (F[9] = em),
          (F[10] = l))
        : (l = F[10])
      let eg = l,
        eh = "capacity" === em
      F[11] !== ed
        ? ((s = () => {
            ed.refetch()
          }),
          (F[11] = ed),
          (F[12] = s))
        : (s = F[12])
      let ep = s
      F[13] !== V || F[14] !== X || F[15] !== en || F[16] !== J
        ? ((i = () => en.get(C.H5, X) && (0, p.MI)(en, { accountId: V, userId: J })),
          (F[13] = V),
          (F[14] = X),
          (F[15] = en),
          (F[16] = J),
          (F[17] = i))
        : (i = F[17])
      let ef = i
      F[18] !== V || F[19] !== ef || F[20] !== X || F[21] !== en || F[22] !== J
        ? ((u = async () => {
            if (null == V || null == J || !ef()) throw Error("Your dot\u2019s phone setup account changed")
            let e = await en.query.getOrFetch(S.cloudAeonByThreadId$, X)
            if (null != e) return e.id
            let t = en.get(A.kj)
            if (!t.isSuccess) throw Error("Your primary dot is unavailable")
            let n = t.data
            if (n?.active_root_thread_id === X) return n.id
            let a = await en.get(A.fy).mutateAsync({ accountId: V, userId: J, threadId: X })
            if (a.selection?.thread_id !== X || !a.selection.available || null == a.selection.aeon_id)
              throw Error("Your primary dot changed during phone setup")
            return a.selection.aeon_id
          }),
          (F[18] = V),
          (F[19] = ef),
          (F[20] = X),
          (F[21] = en),
          (F[22] = J),
          (F[23] = u))
        : (u = F[23])
      let ev = u
      F[24] !== V || F[25] !== er || F[26] !== en || F[27] !== J
        ? ((v = () => {
            er.invalidateQueries({
              queryKey: ["aeon-messaging-phone", V, J],
              refetchType: (0, p.MI)(en, { accountId: V, userId: J }) ? "active" : "none",
            })
          }),
          (F[24] = V),
          (F[25] = er),
          (F[26] = en),
          (F[27] = J),
          (F[28] = v))
        : (v = F[28])
      let ex = v
      F[29] !== et
        ? ((x = () => {
            ;(eu(null), et?.())
          }),
          (F[29] = et),
          (F[30] = x))
        : (x = F[30])
      let ey = x
      F[31] !== ee
        ? ((w = () => {
            null != ee ? ee(ei.current) : eu("settings")
          }),
          (F[31] = ee),
          (F[32] = w))
        : (w = F[32])
      let eb = w
      F[33] !== Z || F[34] !== em
        ? ((q = "section" !== Z && (0, M.E)(em, "loading", "error")), (F[33] = Z), (F[34] = em), (F[35] = q))
        : (q = F[35])
      let ej = q
      if ("setup" === Z && ej) {
        let e, t, n
        if ("loading" === em) {
          let e
          return (
            F[36] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, a.jsx)(P.MV, {})), (F[36] = e)) : (e = F[36]),
            e
          )
        }
        return (
          F[37] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(P.mz, {
                role: "alert",
                title: (0, a.jsx)(h.A, {
                  id: "restricted.aeon.messaging.summary.loadError",
                  defaultMessage: "Couldn\u2019t load text settings",
                }),
                description: (0, a.jsx)(h.A, {
                  id: "restricted.aeon.messaging.summary.loadErrorDescription",
                  defaultMessage: "Try again to load your phone number and texting settings",
                }),
              })),
              (F[37] = e))
            : (e = F[37]),
          F[38] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, a.jsx)(h.A, { id: "restricted.aeon.messaging.summary.tryAgain", defaultMessage: "Try again" })),
              (F[38] = t))
            : (t = F[38]),
          F[39] !== ep
            ? ((n = (0, a.jsxs)("div", {
                className: "flex flex-col gap-6",
                children: [e, (0, a.jsx)(f.$, { color: "primary", size: "detailAction", onClick: ep, children: t })],
              })),
              (F[39] = ep),
              (F[40] = n))
            : (n = F[40]),
          n
        )
      }
      let eI = eh || "incomplete" === em
      ;(F[41] !== eh ||
      F[42] !== X ||
      F[43] !== eg ||
      F[44] !== Z ||
      F[45] !== eI ||
      F[46] !== ee ||
      F[47] !== eo ||
      F[48] !== eb ||
      F[49] !== ed.data?.binding ||
      F[50] !== ed.data?.texting?.destination_phone_number ||
      F[51] !== em ||
      F[52] !== K
        ? ((T =
            "setup" !== Z && eg
              ? (0, a.jsx)(D, {
                  renderShortcut: K,
                  conversationId: X,
                  binding: eh ? null : (ed.data?.binding ?? null),
                  destinationPhoneNumber:
                    "complete" === em ? (ed.data?.texting?.destination_phone_number ?? null) : null,
                  mode: Z,
                  open: null != ee && eI ? void 0 : null != eo,
                  triggerRef: ei,
                  onOpen: () => {
                    eI && ("shortcut" === Z || ed.data?.binding?.state !== "active") ? eb() : eu("settings")
                  },
                })
              : null),
          (F[41] = eh),
          (F[42] = X),
          (F[43] = eg),
          (F[44] = Z),
          (F[45] = eI),
          (F[46] = ee),
          (F[47] = eo),
          (F[48] = eb),
          (F[49] = ed.data?.binding),
          (F[50] = ed.data?.texting?.destination_phone_number),
          (F[51] = em),
          (F[52] = K),
          (F[53] = T))
        : (T = F[53]),
        F[54] !== ea || F[55] !== Z || F[56] !== em || F[57] !== K || F[58] !== ep || F[59] !== ej
          ? (($ = ej
              ? (0, a.jsx)(k.R, {
                  renderShortcut: K,
                  ref: ei,
                  mode: "setup" === Z ? "content" : Z,
                  icon: "shortcut" === Z ? (0, a.jsx)(y.VhP, {}) : (0, a.jsx)(y.fhs, {}),
                  disabled: "loading" === em,
                  loading: "loading" === em,
                  "aria-busy": "loading" === em,
                  title:
                    "error" === em
                      ? ea.formatMessage({
                          id: "restricted.aeon.messaging.summary.retry",
                          defaultMessage: "Couldn\u2019t load text settings. Try again",
                        })
                      : ea.formatMessage({
                          id: "orbit.messaging.summary.loadingAction",
                          defaultMessage: "Loading text settings\u2026",
                        }),
                  onClick: ep,
                  children: (0, a.jsx)(h.A, { id: "restricted.aeonMessaging.textShortcut", defaultMessage: "Text" }),
                })
              : null),
            (F[54] = ea),
            (F[55] = Z),
            (F[56] = em),
            (F[57] = K),
            (F[58] = ep),
            (F[59] = ej),
            (F[60] = $))
          : ($ = F[60]),
        F[61] !== H || F[62] !== T || F[63] !== $
          ? ((N = (0, a.jsxs)(a.Fragment, { children: [T, $, H] })), (F[61] = H), (F[62] = T), (F[63] = $), (F[64] = N))
          : (N = F[64]))
      let ew = N,
        eM = null
      if (eg || null != H || ej) {
        let e
        ;(F[65] !== ew || F[66] !== Z
          ? ((e =
              "section" !== Z
                ? ew
                : (0, a.jsx)(I.x.Section, { sectionKey: "aeon-messaging-channels", mode: "headerless", children: ew })),
            (F[65] = ew),
            (F[66] = Z),
            (F[67] = e))
          : (e = F[67]),
          (eM = e))
      }
      F[68] !== V ||
      F[69] !== eh ||
      F[70] !== ef ||
      F[71] !== ey ||
      F[72] !== X ||
      F[73] !== G?.onUserCloseRef ||
      F[74] !== G?.setupAttempt ||
      F[75] !== eg ||
      F[76] !== Y ||
      F[77] !== Z ||
      F[78] !== eo ||
      F[79] !== es ||
      F[80] !== ed.data?.binding ||
      F[81] !== em ||
      F[82] !== er ||
      F[83] !== ec ||
      F[84] !== ex ||
      F[85] !== ev ||
      F[86] !== J
        ? ((Q =
            (("setup" === Z && "complete" !== em) || null != eo) && eg && null != V && null != J
              ? (0, a.jsx)(
                  U,
                  {
                    setupAttempt: G?.setupAttempt,
                    onUserCloseRef: G?.onUserCloseRef,
                    accountId: V,
                    atCapacity: eh,
                    canStartSetup: ef,
                    initialBinding: ed.data?.binding ?? null,
                    initialStep: Y && ("setup" === Z || "activation" === eo) ? "phone" : void 0,
                    presentation: "setup" === Z ? "embedded" : "dialog",
                    orbitName: es,
                    resolveTextingTarget: ev,
                    onBindingChange: (e) => {
                      ;(er.setQueryData(ec, (t) => ({
                        texting_eligible: t?.texting_eligible,
                        texting_can_setup: t?.texting_can_setup,
                        ...e,
                      })),
                        ex())
                    },
                    onActivated: (e) => {
                      ;(er.setQueryData(ec, (t) =>
                        t?.binding?.state === "active" &&
                        t.binding.generation === e.binding?.generation &&
                        e.texting?.destination_phone_number != null
                          ? e
                          : t,
                      ),
                        ex())
                    },
                    onCloseAutoFocus: () => ei.current?.focus(),
                    onClose: ey,
                    onRefresh: ex,
                  },
                  `${V}:${J}:${X}`,
                )
              : null),
          (F[68] = V),
          (F[69] = eh),
          (F[70] = ef),
          (F[71] = ey),
          (F[72] = X),
          (F[73] = G?.onUserCloseRef),
          (F[74] = G?.setupAttempt),
          (F[75] = eg),
          (F[76] = Y),
          (F[77] = Z),
          (F[78] = eo),
          (F[79] = es),
          (F[80] = ed.data?.binding),
          (F[81] = em),
          (F[82] = er),
          (F[83] = ec),
          (F[84] = ex),
          (F[85] = ev),
          (F[86] = J),
          (F[87] = Q))
        : (Q = F[87])
      let e_ = Q
      return (
        F[88] !== Z || F[89] !== ed.data || F[90] !== em
          ? ((O =
              "setup" === Z && "complete" === em && ed.data?.texting != null
                ? (0, a.jsx)(R.g, {
                    conversationId: (0, d.JXB)(ed.data.texting.thread_id),
                    method: "text",
                    destination: ed.data.texting.destination_phone_number,
                  })
                : null),
            (F[88] = Z),
            (F[89] = ed.data),
            (F[90] = em),
            (F[91] = O))
          : (O = F[91]),
        F[92] !== eg || F[93] !== Z || F[94] !== em
          ? ((B = "setup" !== Z || "unavailable" !== em || eg ? null : (0, a.jsx)(L.K, {})),
            (F[92] = eg),
            (F[93] = Z),
            (F[94] = em),
            (F[95] = B))
          : (B = F[95]),
        F[96] !== Z || F[97] !== e_
          ? ((E = "setup" === Z ? e_ : (0, a.jsx)(m.Suspense, { fallback: null, children: e_ })),
            (F[96] = Z),
            (F[97] = e_),
            (F[98] = E))
          : (E = F[98]),
        F[99] !== eM || F[100] !== O || F[101] !== B || F[102] !== E
          ? ((W = (0, a.jsxs)(a.Fragment, { children: [eM, O, B, E] })),
            (F[99] = eM),
            (F[100] = O),
            (F[101] = B),
            (F[102] = E),
            (F[103] = W))
          : (W = F[103]),
        W
      )
    }
    function D(e) {
      let t,
        n,
        o,
        d,
        p,
        f,
        b,
        I,
        M = (0, r.c)(42),
        {
          renderShortcut: _,
          binding: S,
          conversationId: A,
          destinationPhoneNumber: q,
          mode: R,
          onOpen: P,
          open: L,
          triggerRef: U,
        } = e,
        T = (0, c.gh)(j.u),
        D = (0, g.A)(),
        [N, Q] = (0, m.useState)(!1),
        O = "shortcut" === R ? q : S?.phone_number
      M[0] !== S?.state || M[1] !== O
        ? ((t = S?.state === "active" && null != O ? ((0, u.l)(O)?.formatInternational() ?? O) : null),
          (M[0] = S?.state),
          (M[1] = O),
          (M[2] = t))
        : (t = M[2])
      let B = t,
        E = null != B,
        W = "shortcut" === R && (E || N)
      M[3] !== A || M[4] !== T.query
        ? ((n = () => {
            T.query.fetch(C.OG, A).catch($)
          }),
          (M[3] = A),
          (M[4] = T.query),
          (M[5] = n))
        : (n = M[5])
      let F = n
      if ("shortcut" === R) {
        let e
        ;(M[6] !== D
          ? ((e = D.formatMessage({
              id: "restricted.aeonMessaging.textShortcutLabel",
              defaultMessage: "Text messaging settings",
            })),
            (M[6] = D),
            (M[7] = e))
          : (e = M[7]),
          (o = e))
      } else if (E) {
        let e
        ;(M[8] !== D || M[9] !== B
          ? ((e = D.formatMessage(
              { id: "restricted.aeon.messaging.summary.remove", defaultMessage: "Remove phone number {phoneNumber}" },
              { phoneNumber: B },
            )),
            (M[8] = D),
            (M[9] = B),
            (M[10] = e))
          : (e = M[10]),
          (o = e))
      }
      if ("shortcut" === R) {
        let e
        ;(M[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(h.A, { id: "restricted.aeonMessaging.textShortcut", defaultMessage: "Text" })),
            (M[11] = e))
          : (e = M[11]),
          (d = e))
      } else if (E) d = B
      else {
        let e
        ;(M[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(h.A, {
              id: "restricted.aeon.messaging.summary.setup",
              defaultMessage: "Set up phone number",
            })),
            (M[12] = e))
          : (e = M[12]),
          (d = e))
      }
      M[13] !== R
        ? ((p = "shortcut" === R ? (0, a.jsx)(y.VhP, {}) : (0, a.jsx)(y.fhs, {})), (M[13] = R), (M[14] = p))
        : (p = M[14])
      let K = W ? void 0 : L,
        G = W ? void 0 : "dialog"
      ;(M[15] !== R || M[16] !== P || M[17] !== F || M[18] !== W
        ? ((f = W
            ? void 0
            : () => {
                ;("shortcut" === R && F(), P())
              }),
          (M[15] = R),
          (M[16] = P),
          (M[17] = F),
          (M[18] = W),
          (M[19] = f))
        : (f = M[19]),
        M[20] !== o ||
        M[21] !== E ||
        M[22] !== d ||
        M[23] !== R ||
        M[24] !== B ||
        M[25] !== _ ||
        M[26] !== p ||
        M[27] !== K ||
        M[28] !== G ||
        M[29] !== f ||
        M[30] !== U
          ? ((b = (0, a.jsx)(k.R, {
              renderShortcut: _,
              ref: U,
              mode: R,
              settingsValue: B,
              icon: p,
              selectable: E,
              "aria-label": o,
              "aria-expanded": K,
              "aria-haspopup": G,
              onClick: f,
              children: d,
            })),
            (M[20] = o),
            (M[21] = E),
            (M[22] = d),
            (M[23] = R),
            (M[24] = B),
            (M[25] = _),
            (M[26] = p),
            (M[27] = K),
            (M[28] = G),
            (M[29] = f),
            (M[30] = U),
            (M[31] = b))
          : (b = M[31]))
      let V = b
      return (
        M[32] !== E ||
        M[33] !== q ||
        M[34] !== N ||
        M[35] !== P ||
        M[36] !== L ||
        M[37] !== B ||
        M[38] !== F ||
        M[39] !== W ||
        M[40] !== V
          ? ((I = W
              ? (0, a.jsx)(v.Ab, {
                  side: "bottom",
                  align: "center",
                  contentWidth: "menu",
                  triggerButton: V,
                  open: N,
                  onOpenChange: (e) => {
                    ;(Q(e), e && F())
                  },
                  onCloseAutoFocus: (e) => {
                    L && e.preventDefault()
                  },
                  children: E
                    ? (0, a.jsxs)(a.Fragment, {
                        children: [
                          (0, a.jsx)(v.ms.SectionLabel, {
                            children: (0, a.jsx)("span", {
                              className: "break-all whitespace-normal select-text",
                              children: B,
                            }),
                          }),
                          (0, a.jsx)(v.ms.Item, {
                            leftIconAsset: s.u,
                            onClick: (e) => void (0, w.lW)(q ?? B, e),
                            children: (0, a.jsx)(h.A, {
                              id: "restricted.aeon.messaging.summary.copyOrbitPhone",
                              defaultMessage: "Copy number",
                            }),
                          }),
                          (0, a.jsx)(v.ms.Item, {
                            leftIconAsset: l.C,
                            href: `sms:${q}`,
                            onClick: (e) => (0, x.PQ)({ event: e, href: `sms:${q}`, initiator: "side_panel_menu" }),
                            children: (0, a.jsx)(h.A, {
                              id: "orbit.messaging.openMessages",
                              defaultMessage: "Open in Messages",
                            }),
                          }),
                          (0, a.jsx)(v.ms.Separator, {}),
                          (0, a.jsx)(v.ms.Item, {
                            leftIconAsset: i.N,
                            tone: "destructive",
                            onSelect: P,
                            children: (0, a.jsx)(h.A, {
                              id: "restricted.aeon.messaging.summary.removePhone",
                              defaultMessage: "Turn off texting",
                            }),
                          }),
                        ],
                      })
                    : (0, a.jsx)(v.ms.Item, {
                        onSelect: P,
                        children: (0, a.jsx)(h.A, {
                          id: "restricted.aeon.messaging.summary.setup",
                          defaultMessage: "Set up phone number",
                        }),
                      }),
                })
              : V),
            (M[32] = E),
            (M[33] = q),
            (M[34] = N),
            (M[35] = P),
            (M[36] = L),
            (M[37] = B),
            (M[38] = F),
            (M[39] = W),
            (M[40] = V),
            (M[41] = I))
          : (I = M[41]),
        I
      )
    }
    function $() {}
    n.d(
      t,
      {},
      {
        n: function (e) {
          let t,
            n = (0, r.c)(15),
            {
              renderShortcut: l,
              embeddedTextingSetup: s,
              children: i,
              conversationId: o,
              isVisible: u,
              mode: d,
              onSetup: m,
              onClose: g,
            } = e,
            h = void 0 === d ? "section" : d,
            f = "disabled" !== (0, c.Ul)(q.x),
            v = (0, c.Ul)(p.chatGptAuthenticatedAccountId$),
            x = (0, c.Ul)(p.chatGptAuthenticatedUserId$)
          if (!f && (0, M.E)(h, "shortcut", "setup")) {
            let e
            return (
              n[0] !== i ? ((e = (0, a.jsx)(a.Fragment, { children: i })), (n[0] = i), (n[1] = e)) : (e = n[1]),
              e
            )
          }
          let y = `${v}:${x}:${o}:${f}`
          return (
            n[2] !== v ||
            n[3] !== i ||
            n[4] !== o ||
            n[5] !== s ||
            n[6] !== u ||
            n[7] !== f ||
            n[8] !== h ||
            n[9] !== g ||
            n[10] !== m ||
            n[11] !== l ||
            n[12] !== y ||
            n[13] !== x
              ? ((t = (0, a.jsx)(
                  T,
                  {
                    renderShortcut: l,
                    embeddedTextingSetup: s,
                    accountId: v,
                    conversationId: o,
                    isVisible: u,
                    messagingEnabled: f,
                    mode: h,
                    userId: x,
                    onSetup: m,
                    onClose: g,
                    children: i,
                  },
                  y,
                )),
                (n[2] = v),
                (n[3] = i),
                (n[4] = o),
                (n[5] = s),
                (n[6] = u),
                (n[7] = f),
                (n[8] = h),
                (n[9] = g),
                (n[10] = m),
                (n[11] = l),
                (n[12] = y),
                (n[13] = x),
                (n[14] = t))
              : (t = n[14]),
            t
          )
        },
      },
    )
  },
  uC9c(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("RqCy"),
      s = n("lXpK"),
      i = n("Nhg6"),
      o = n("fVtZ"),
      u = n("L0Hk"),
      c = n("YgmD"),
      d = n("e2eO"),
      m = n("a7PZ"),
      g = n("CdAe"),
      h = n("on57"),
      p = n("fo2r"),
      f = n("PGrW"),
      v = n("VsZQ"),
      x = n("z5kY"),
      y = n("RNul"),
      b = n("UxN3"),
      j = n("tSEg"),
      I = n("DV3c"),
      w = n("HgAn"),
      M = n("Yz7e")
    n.d(
      t,
      {},
      {
        w: function (e) {
          let t,
            n,
            _,
            S,
            A,
            q,
            k,
            C,
            R,
            P,
            L,
            U,
            T = (0, r.c)(47)
          T[0] !== e
            ? (({ compact: _, profile: S, kind: A, onSelect: n, ...t } = e),
              (T[0] = e),
              (T[1] = t),
              (T[2] = n),
              (T[3] = _),
              (T[4] = S),
              (T[5] = A))
            : ((t = T[1]), (n = T[2]), (_ = T[3]), (S = T[4]), (A = T[5]))
          let D = void 0 !== _ && _,
            $ = void 0 !== S && S,
            N = void 0 === A ? "agent" : A,
            Q = (0, p.gh)(j.GD),
            O = (0, v.A)(),
            B = (0, p._U)(M.e, t),
            E = (0, f.No)((0, l.WT)($ ? x.IG : null, t))
          T[6] !== O || T[7] !== B.title
            ? ((q =
                B.title ??
                O.formatMessage({ id: "restricted.aeon.topOfMind.untitledTask", defaultMessage: "Created task" })),
              (T[6] = O),
              (T[7] = B.title),
              (T[8] = q))
            : (q = T[8])
          let W = q,
            F = null
          if ("completed" === B.status && "agent" === N) {
            let e
            ;(T[9] === Symbol.for("react.memo_cache_sentinel") ? ((e = { 16: o.t, 20: u.Y }), (T[9] = e)) : (e = T[9]),
              (F = e))
          } else if ("failed" === B.status || "needsInput" === B.status) {
            let e
            ;(T[10] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = { 16: c.A, 20: d.X }), (T[10] = e))
              : (e = T[10]),
              (F = e))
          } else if ("interrupted" === B.status) {
            let e
            ;(T[11] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = { 16: m.G, 20: g.D }), (T[11] = e))
              : (e = T[11]),
              (F = e))
          }
          let K = null
          if ("loading" === B.status || "inProgress" === B.status) {
            let e,
              t,
              n = !$ && "inProgress" === B.status
            ;(T[12] !== $ || T[13] !== n
              ? ((e = (0, h.A)("icon-sm", { "text-tertiary": $, "text-orange": n })),
                (T[12] = $),
                (T[13] = n),
                (T[14] = e))
              : (e = T[14]),
              T[15] !== e
                ? ((t = (0, a.jsx)(y.y, { className: e, as: "span" })), (T[15] = e), (T[16] = t))
                : (t = T[16]),
              (K = t))
          } else if (null != F) {
            let e,
              t,
              n = $ ? "text-tertiary" : void 0
            ;(T[17] !== F ? ((e = { assets: F }), (T[17] = F), (T[18] = e)) : (e = T[18]),
              T[19] !== n || T[20] !== e
                ? ((t = (0, a.jsx)(b.b5, { className: n, icon: e, size: "secondary" })),
                  (T[19] = n),
                  (T[20] = e),
                  (T[21] = t))
                : (t = T[21]),
              (K = t))
          }
          T[22] !== O || T[23] !== B.status || T[24] !== W
            ? ((k = O.formatMessage(
                {
                  id: "restricted.aeon.topOfMind.taskLabel",
                  defaultMessage:
                    "{title}, {status, select, loading {Loading} unavailable {Status unavailable} completed {Completed} failed {Failed} interrupted {Stopped} needsInput {Needs input} thinking {Starting} other {Active}}",
                },
                { title: W, status: B.status },
              )),
              (T[22] = O),
              (T[23] = B.status),
              (T[24] = W),
              (T[25] = k))
            : (k = T[25])
          let G = k
          T[26] !== t || T[27] !== n || T[28] !== Q || T[29] !== W
            ? ((C = () => {
                null != n ? n(t, W) : (0, w.E)(Q, t, W)
              }),
              (T[26] = t),
              (T[27] = n),
              (T[28] = Q),
              (T[29] = W),
              (T[30] = C))
            : (C = T[30])
          let V = C,
            H = !!$ && (E ?? void 0),
            X = "loading" !== B.status && ($ || "unavailable" !== B.status) ? "default" : "muted"
          ;(T[31] !== $ || T[32] !== K
            ? ((R =
                K ??
                ($
                  ? (0, a.jsx)(b.b5, {
                      className: "text-tertiary",
                      icon: { assets: { 16: s._, 20: i.X } },
                      size: "secondary",
                    })
                  : null)),
              (T[31] = $),
              (T[32] = K),
              (T[33] = R))
            : (R = T[33]),
            T[34] !== R
              ? ((P = (0, a.jsx)(I.x.ItemLeading, { variant: "custom", "aria-hidden": !0, children: R })),
                (T[34] = R),
                (T[35] = P))
              : (P = T[35]))
          let z = D ? "leading-5" : void 0
          return (
            T[36] !== z || T[37] !== W
              ? ((L = (0, a.jsx)(I.x.ItemLabel, { className: z, children: W })), (T[36] = z), (T[37] = W), (T[38] = L))
              : (L = T[38]),
            T[39] !== G || T[40] !== V || T[41] !== P || T[42] !== L || T[43] !== H || T[44] !== X || T[45] !== W
              ? ((U = (0, a.jsxs)(I.x.ItemButton, {
                  className: "select-none",
                  "aria-label": G,
                  unread: H,
                  title: W,
                  tone: X,
                  onClick: V,
                  children: [P, L],
                })),
                (T[39] = G),
                (T[40] = V),
                (T[41] = P),
                (T[42] = L),
                (T[43] = H),
                (T[44] = X),
                (T[45] = W),
                (T[46] = U))
              : (U = T[46]),
            U
          )
        },
      },
    )
  },
  Yz7e(e, t, n) {
    var a = n("SZCv"),
      r = n.n(a),
      l = n("c7eY"),
      s = n.n(l),
      i = n("pkoC"),
      o = n.n(i),
      u = n("fo2r"),
      c = n("meUz"),
      d = n("Biv6"),
      m = n("dbK8"),
      g = n("OWtl"),
      h = n("EgLy"),
      p = n("WPuL")
    let f = (0, u.i1)(
        g.u,
        (e, { get: t }) => {
          let n = t(d.M5, e),
            a = t(d.pC, { hostId: e.hostId, conversationId: e.threadId }),
            r = (0, m.C)(e.hostId) || n?.lastTurnId == null,
            { data: l, isLoading: s, isError: i } = t(h.Jr, e, { enabled: r }),
            o = r ? l : void 0,
            u = (0, h.LK)(
              n?.threadRuntimeStatus ?? a?.threadRuntimeStatus,
              n?.lastTurnId == null ? null : n.lastTurnStatus,
            ),
            c =
              (o?.status === "thinking" ? null : o?.status) ??
              ("thinking" === u ? null : u) ??
              (s || (o?.status === "thinking" && !i) ? "loading" : "unavailable")
          return {
            title: t(d.HX, e) ?? o?.title ?? a?.title,
            threadSource: o?.threadSource ?? a?.threadSource,
            status: c,
            recencyAt:
              ("completed" === c ? o?.completedAtMs : null) ??
              Math.max((o?.liveTurnStartedAt ?? 0) * 1e3, n?.recencyAtMs ?? a?.recencyAt ?? a?.updatedAt ?? 0),
          }
        },
        { isEqual: r(), owner: (e) => e.threadId },
      ),
      v = (0, u.i1)(
        g.u,
        (e, { get: t }) => {
          if (null == e || !(0, m.C)(e.hostId)) return null
          let n = t(p.U1)
          if (null == n) return null
          let a = new Map()
          for (let t of n) {
            if (t.parent_thread_id !== e.threadId) continue
            let n = (0, c.JXB)(t.thread_id)
            a.set(`${e.hostId}:${n}`, { hostId: e.hostId, threadId: n })
          }
          let r = s()(
              Array.from(a.values()),
              [(e) => "interrupted" === t(f, e).status, (e) => t(f, e).recencyAt],
              ["asc", "desc"],
            ),
            [l, i] = o()(r, (e) => {
              let { status: n } = t(f, e)
              return "inProgress" === n || "needsInput" === n
            }),
            u = i.filter((e) => {
              let { status: n } = t(f, e)
              return "failed" !== n && "interrupted" !== n
            })
          return {
            all: [...l, ...i],
            named: [...l, ...i].filter((e) => !!t(f, e).title?.trim()),
            visible: [...l, ...u.slice(0, 3)],
          }
        },
        { isEqual: r(), owner: (e) => e?.threadId },
      )
    n.d(t, {}, { F: v, e: f })
  },
  NJmW(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("fo2r"),
      s = n("OWtl"),
      i = n("QT2E")
    let o = (0, l.i1)(s.u, (e, { get: t }) => t(i.SN, e)?.connectedAtMs),
      u = (0, l.SZ)(s.u, Date.now, ({ set: e }) => {
        let t,
          n = () => {
            ;(window.clearInterval(t),
              (t = void 0),
              document.hidden || (e(Date.now()), (t = window.setInterval(() => e(Date.now()), 1e3))))
          }
        return (
          document.addEventListener("visibilitychange", n),
          n(),
          () => {
            ;(document.removeEventListener("visibilitychange", n), window.clearInterval(t))
          }
        )
      })
    n.d(
      t,
      {},
      {
        I: function (e) {
          let t,
            n,
            s,
            i = (0, r.c)(7),
            { locator: c } = e,
            d = (0, l._U)(o, c),
            m = (0, l.Ul)(u),
            g = null == d ? 0 : Math.max(0, Math.floor((m - d) / 1e3))
          return (
            i[0] !== g
              ? ((t = Math.floor(g / 60)
                  .toString()
                  .padStart(2, "0")),
                (i[0] = g),
                (i[1] = t))
              : (t = i[1]),
            i[2] !== g ? ((n = (g % 60).toString().padStart(2, "0")), (i[2] = g), (i[3] = n)) : (n = i[3]),
            i[4] !== t || i[5] !== n
              ? ((s = (0, a.jsxs)("span", { className: "tabular-nums", children: [t, ":", n] })),
                (i[4] = t),
                (i[5] = n),
                (i[6] = s))
              : (s = i[6]),
            s
          )
        },
      },
    )
  },
  UFYL(e, t, n) {
    var a = n("g3QY")
    function r(e, t) {
      return e.flatMap((e) =>
        e.nodeId !== t.nodeId ? [e] : "delete" === t.action ? [] : [{ ...e, body: t.body, rawBody: t.body }],
      )
    }
    n.d(
      t,
      {},
      {
        l: function (e, t) {
          let n,
            l,
            s = []
          for (let a of e.activityItems) {
            let e
            if ("event" === a.type || "commit_group" === a.type) {
              s.push(a)
              continue
            }
            if (a.nodeId === t.nodeId) {
              if ("delete" === t.action) {
                "review_comment" === a.type && null != a.reviewThreadId && (n = a.reviewThreadId)
                continue
              }
              e = { ...a, body: t.body, rawBody: t.body }
            } else if (a.replies?.some((e) => e.nodeId === t.nodeId)) e = { ...a, replies: r(a.replies, t) }
            else {
              s.push(a)
              continue
            }
            ;(s.push(e), "review_comment" === e.type && null != e.reviewThreadId && (l = e))
          }
          return {
            ...e,
            activityItems: s,
            commentAttachments: e.commentAttachments.flatMap((e) => {
              if (null != n && e.reviewThreadId === n) return []
              let s = l?.reviewThreadId === e.reviewThreadId ? l : void 0
              if (null == s && !e.replies?.some((e) => e.nodeId === t.nodeId)) return [e]
              let i = s?.replies?.filter((e) => !e.isPending) ?? r(e.replies ?? [], t),
                o = [
                  s ??
                    (function (e) {
                      let { authorLogin: t, text: n } = (0, a.dj)(e)
                      return { authorLogin: t, body: n, isDeleted: e.isDeleted, isPending: !1 }
                    })(e),
                  ...i,
                ]
                  .filter((e) => !e.isPending && !e.isDeleted && e.body.trim().length > 0)
                  .map(({ authorLogin: e, body: t }) =>
                    null == e
                      ? t
                      : `@${e}:
${t}`,
                  )
                  .join("\n\n")
              return o
                ? [{ ...e, ...(null != e.replies ? { replies: i } : {}), content: [{ content_type: "text", text: o }] }]
                : []
            }),
          }
        },
      },
    )
  },
  P6qQ(e, t, n) {
    var a = n("g3QY"),
      r = n("EWTL")
    n.d(
      t,
      { BI: () => r.BI, GM: () => r.GM, qm: () => r.qm },
      {
        r8: function (e, t) {
          return { commentKey: (0, a.y6)(t), revision: e }
        },
      },
    )
  },
  d21A(e, t, n) {
    n.d(t, { B: () => w })
    var a = n("alUj"),
      r = n("niyd"),
      l = n("fo2r"),
      s = n("meUz"),
      i = n("AApV"),
      o = n("VsZQ"),
      u = n("CASd"),
      c = n("EFj1"),
      d = n("SGsN"),
      m = n("MUnn"),
      g = n("OWtl"),
      h = n("RxZZ"),
      p = n("JOzF"),
      f = n("wrup"),
      v = n("TDVu"),
      x = n("Uokk"),
      y = n("MrQ5"),
      b = n("HOLv"),
      j = n("RNul")
    function I(e) {
      let t,
        n,
        l,
        s,
        i,
        o,
        u,
        c,
        d,
        m,
        g,
        h,
        p,
        f = (0, r.c)(40),
        { disabled: I, pendingStatus: w, status: M, onStatusChange: _ } = e,
        S = "draft" === w || void 0,
        A = I || "closed" === M || "draft" === M,
        q = "draft" === w
      ;(f[0] !== w || f[1] !== M
        ? ((t =
            "draft" === w
              ? (0, a.jsx)(j.y, { className: "icon-xs" })
              : "draft" === M && (0, a.jsx)(b.I, { "aria-hidden": !1, asset: v.G })),
          (f[0] = w),
          (f[1] = M),
          (f[2] = t))
        : (t = f[2]),
        f[3] !== _
          ? ((n = (e) => {
              ;(e.preventDefault(), _("draft"))
            }),
            (f[3] = _),
            (f[4] = n))
          : (n = f[4]),
        f[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, a.jsx)(x.A, { id: "pullRequestSidePanel.status.draft", defaultMessage: "Draft" })), (f[5] = l))
          : (l = f[5]),
        f[6] !== S || f[7] !== A || f[8] !== q || f[9] !== t || f[10] !== n
          ? ((s = (0, a.jsx)(y.ms.Item, {
              "aria-busy": S,
              disabled: A,
              focusableWhenDisabled: q,
              rightIcon: t,
              onSelect: n,
              children: l,
            })),
            (f[6] = S),
            (f[7] = A),
            (f[8] = q),
            (f[9] = t),
            (f[10] = n),
            (f[11] = s))
          : (s = f[11]))
      let k = "open" === w || void 0,
        C = I || "open" === M,
        R = "open" === w
      ;(f[12] !== w || f[13] !== M
        ? ((i =
            "open" === w
              ? (0, a.jsx)(j.y, { className: "icon-xs" })
              : "open" === M && (0, a.jsx)(b.I, { "aria-hidden": !1, asset: v.G })),
          (f[12] = w),
          (f[13] = M),
          (f[14] = i))
        : (i = f[14]),
        f[15] !== _
          ? ((o = (e) => {
              ;(e.preventDefault(), _("open"))
            }),
            (f[15] = _),
            (f[16] = o))
          : (o = f[16]),
        f[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, a.jsx)(x.A, { id: "pullRequestDetail.header.openState", defaultMessage: "Open" })), (f[17] = u))
          : (u = f[17]),
        f[18] !== R || f[19] !== i || f[20] !== o || f[21] !== k || f[22] !== C
          ? ((c = (0, a.jsx)(y.ms.Item, {
              "aria-busy": k,
              disabled: C,
              focusableWhenDisabled: R,
              rightIcon: i,
              onSelect: o,
              children: u,
            })),
            (f[18] = R),
            (f[19] = i),
            (f[20] = o),
            (f[21] = k),
            (f[22] = C),
            (f[23] = c))
          : (c = f[23]))
      let P = "closed" === w || void 0,
        L = I || "closed" === M,
        U = "closed" === w
      return (
        f[24] !== w || f[25] !== M
          ? ((d =
              "closed" === w
                ? (0, a.jsx)(j.y, { className: "icon-xs" })
                : "closed" === M && (0, a.jsx)(b.I, { "aria-hidden": !1, asset: v.G })),
            (f[24] = w),
            (f[25] = M),
            (f[26] = d))
          : (d = f[26]),
        f[27] !== _
          ? ((m = (e) => {
              ;(e.preventDefault(), _("closed"))
            }),
            (f[27] = _),
            (f[28] = m))
          : (m = f[28]),
        f[29] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, a.jsx)(x.A, { id: "pullRequestSidePanel.status.close", defaultMessage: "Closed" })), (f[29] = g))
          : (g = f[29]),
        f[30] !== P || f[31] !== L || f[32] !== U || f[33] !== d || f[34] !== m
          ? ((h = (0, a.jsx)(y.ms.Item, {
              "aria-busy": P,
              disabled: L,
              focusableWhenDisabled: U,
              rightIcon: d,
              onSelect: m,
              children: g,
            })),
            (f[30] = P),
            (f[31] = L),
            (f[32] = U),
            (f[33] = d),
            (f[34] = m),
            (f[35] = h))
          : (h = f[35]),
        f[36] !== c || f[37] !== h || f[38] !== s
          ? ((p = (0, a.jsxs)(a.Fragment, { children: [s, c, h] })), (f[36] = c), (f[37] = h), (f[38] = s), (f[39] = p))
          : (p = f[39]),
        p
      )
    }
    function w(e) {
      let t,
        n = (0, r.c)(4),
        { account: l, detail: s, placement: i } = e
      return s.isAuthor && "merged" !== s.state && ("status-menu" === i || "open" === s.state)
        ? (n[0] !== l || n[1] !== s || n[2] !== i
            ? ((t = (0, a.jsx)(M, { account: l, detail: s, placement: i })),
              (n[0] = l),
              (n[1] = s),
              (n[2] = i),
              (n[3] = t))
            : (t = n[3]),
          t)
        : null
    }
    function M(e) {
      var t, n, v
      let x,
        y,
        b,
        j,
        w,
        M,
        _,
        S,
        A,
        q,
        k,
        C,
        R = (0, r.c)(66),
        { account: P, detail: L, placement: U } = e,
        T = (0, l.gh)(g.u),
        D = (0, o.A)()
      R[0] !== P || R[1] !== L.pullRequest
        ? ((x = { account: P, pullRequest: L.pullRequest }), (R[0] = P), (R[1] = L.pullRequest), (R[2] = x))
        : (x = R[2])
      let $ = x,
        N = (0, l._U)(p.Kc, $),
        Q = (0, l._U)(p.RR, $),
        O = (0, l._U)(p.Cn, $),
        [B, E] = (0, i.useState)(!1),
        [W, F] = (0, i.useState)(!1),
        K = (0, h.iK)(s.Ugj.pullRequestMergeMethod),
        G = "open" !== L.state || null != L.mergeBlocker || !L.canMerge || N,
        V = Q.isPending && Q.variables?.action === "toggle-auto-merge" ? Q.variables.enabled : null,
        H = Q.isPending ? Q.variables?.action : null,
        X = null
      "mark-draft" === H
        ? (X = "draft")
        : "close" === H
          ? (X = "closed")
          : ("mark-ready" === H || "reopen" === H || "reopen-ready" === H) && (X = "open")
      let z = V ?? !0 === L.isAutoMergeEnabled,
        Y = "open" !== L.state || (!z && L.isDraft) || N,
        Z = W ? "squash" : (K ?? "merge")
      R[3] !== L.allowedMergeMethods || R[4] !== Z || R[5] !== W
        ? ((y =
            W || null == L.allowedMergeMethods || L.allowedMergeMethods.includes(Z)
              ? Z
              : (L.allowedMergeMethods[0] ?? Z)),
          (R[3] = L.allowedMergeMethods),
          (R[4] = Z),
          (R[5] = W),
          (R[6] = y))
        : (y = R[6])
      let J = y,
        ee = "closed" === L.state ? "closed" : L.isDraft ? "draft" : "open"
      R[7] === Symbol.for("react.memo_cache_sentinel")
        ? ((b = () => {
            E(!0)
          }),
          (R[7] = b))
        : (b = R[7])
      let et = "side-panel" === U && !0 === L.isAuthor && "open" === L.state && !L.isDraft && !z && !N
      ;(R[8] !== et ? ((j = { enabled: et }), (R[8] = et), (R[9] = j)) : (j = R[9]),
        (0, c.K)("git.mergePullRequest", b, j),
        R[10] !== T
          ? ((w = function (e) {
              T.get(d.Id).danger(e, { errorAnalytics: { toastId: "pullRequestDetailActions.showError" } })
            }),
            (R[10] = T),
            (R[11] = w))
          : (w = R[11]))
      let en = w
      R[12] !== D || R[13] !== K || R[14] !== T || R[15] !== W
        ? ((M = function () {
            W &&
              "squash" !== K &&
              (0, h.gc)(T, s.Ugj.pullRequestMergeMethod, "squash").catch(() => {
                T.get(d.Id).danger(
                  D.formatMessage({
                    id: "pullRequestDetail.actions.squashPreferenceError",
                    defaultMessage: "Couldn\u2019t save squash as your default merge method",
                  }),
                  { errorAnalytics: { toastId: "pullRequestDetail.actions.squashPreferenceError" } },
                )
              })
          }),
          (R[12] = D),
          (R[13] = K),
          (R[14] = T),
          (R[15] = W),
          (R[16] = M))
        : (M = R[16])
      let ea = M
      R[17] !== L || R[18] !== $ || R[19] !== T || R[20] !== en || R[21] !== ee
        ? ((_ = function (e) {
            let t = (0, u.U$)(ee, e, L.isDraft)
            ;((0, m.H)(T, {
              action: (function (e) {
                switch (e) {
                  case "close":
                    return "close"
                  case "mark-draft":
                    return "mark_draft"
                  case "mark-ready":
                    return "mark_ready"
                  case "reopen":
                  case "reopen-ready":
                    return "reopen"
                }
              })(t),
              item: L,
              surface: "thread_side_panel",
            }),
              T.get(p.RR, $)
                .mutateAsync({ ...$, action: t, source: "pull_request_board" })
                .catch((e) => {
                  en(e.message)
                }))
          }),
          (R[17] = L),
          (R[18] = $),
          (R[19] = T),
          (R[20] = en),
          (R[21] = ee),
          (R[22] = _))
        : (_ = R[22])
      let er = _
      R[23] !== D || R[24] !== J || R[25] !== en
        ? ((S = function (e, t) {
            if (t && "merge" === J && /merge commits are not allowed on this repository/i.test(e.message)) {
              ;(F(!0),
                en(
                  D.formatMessage({
                    id: "pullRequestDetail.actions.repoRestrictionError",
                    defaultMessage: "Merge commits are disabled in this repository; try again with squash",
                  }),
                ))
              return
            }
            en(e.message)
          }),
          (R[23] = D),
          (R[24] = J),
          (R[25] = en),
          (R[26] = S))
        : (S = R[26])
      let el = S
      R[27] !== L || R[28] !== D || R[29] !== $ || R[30] !== J || R[31] !== ea || R[32] !== T || R[33] !== el
        ? ((A = function (e) {
            ;((0, m.H)(T, {
              action: e ? "enable_auto_merge" : "disable_auto_merge",
              item: L,
              surface: "thread_side_panel",
            }),
              T.get(p.RR, $)
                .mutateAsync({
                  ...$,
                  action: "toggle-auto-merge",
                  enabled: e,
                  mergeMethod: J,
                  source: "pull_request_board",
                })
                .then(() => {
                  ;(e && ea(),
                    F(!1),
                    T.get(d.Id).success(
                      D.formatMessage({
                        id: "pullRequestsPage.detail.actions.enableAutoMerge.success",
                        defaultMessage: "Updated auto-merge",
                      }),
                    ))
                })
                .catch((t) => {
                  el(t, e)
                }))
          }),
          (R[27] = L),
          (R[28] = D),
          (R[29] = $),
          (R[30] = J),
          (R[31] = ea),
          (R[32] = T),
          (R[33] = el),
          (R[34] = A))
        : (A = R[34])
      let es = A
      R[35] !== L || R[36] !== D || R[37] !== $ || R[38] !== J || R[39] !== ea || R[40] !== T || R[41] !== el
        ? ((q = function () {
            ;((0, m.H)(T, { action: "merge", item: L, surface: "thread_side_panel" }),
              T.get(p.Cn, $)
                .mutateAsync({ expectedHeadRevision: L.headRevision, mergeMethod: J, source: "pull_request_board" })
                .then(() => {
                  ;(ea(),
                    F(!1),
                    T.get(d.Id).success(
                      D.formatMessage({
                        id: "pullRequestsPage.detail.merge.success",
                        defaultMessage: "Merged pull request",
                      }),
                    ))
                })
                .catch((e) => {
                  el(e, !0)
                }))
          }),
          (R[35] = L),
          (R[36] = D),
          (R[37] = $),
          (R[38] = J),
          (R[39] = ea),
          (R[40] = T),
          (R[41] = el),
          (R[42] = q))
        : (q = R[42])
      let ei = q
      if ("status-menu" === U) {
        let e
        return (
          R[43] !== N || R[44] !== X || R[45] !== ee || R[46] !== er
            ? ((e = (0, a.jsx)(I, { disabled: N, pendingStatus: X, status: ee, onStatusChange: er })),
              (R[43] = N),
              (R[44] = X),
              (R[45] = ee),
              (R[46] = er),
              (R[47] = e))
            : (e = R[47]),
          e
        )
      }
      let eo = !1 === V,
        eu = !0 === V,
        ec = Q.isPending,
        ed = L.isDraft,
        em = O.isPending
      R[48] !== L || R[49] !== D || R[50] !== N
        ? ((t = L),
          (n = N),
          (v = D),
          (k = n
            ? v.formatMessage({
                id: "pullRequestDetail.actions.merge.disabled.pending",
                defaultMessage: "Another pull request update is in progress",
              })
            : "closed" === t.state
              ? v.formatMessage({
                  id: "pullRequestDetail.actions.merge.disabled.closed",
                  defaultMessage: "Reopen this pull request before merging",
                })
              : t.isDraft
                ? v.formatMessage({
                    id: "pullRequestDetail.actions.merge.disabled.draft",
                    defaultMessage: "Mark this pull request ready for review before merging",
                  })
                : "conflicts" === t.mergeBlocker
                  ? v.formatMessage({
                      id: "pullRequestDetail.actions.merge.disabled.conflicts",
                      defaultMessage: "Resolve merge conflicts before merging",
                    })
                  : "unknown" === t.mergeBlocker
                    ? v.formatMessage({
                        id: "pullRequestDetail.actions.merge.disabled.unknown",
                        defaultMessage: "GitHub is still checking whether this can be merged",
                      })
                    : t.canMerge
                      ? null
                      : v.formatMessage({
                          id: "pullRequestDetail.actions.merge.disabled.blocked",
                          defaultMessage: "This pull request can\u2019t be merged yet",
                        })),
          (R[48] = L),
          (R[49] = D),
          (R[50] = N),
          (R[51] = k))
        : (k = R[51])
      let eg = "merge-menu" === U
      return (
        R[52] !== Y ||
        R[53] !== z ||
        R[54] !== L.isDraft ||
        R[55] !== G ||
        R[56] !== O.isPending ||
        R[57] !== B ||
        R[58] !== ei ||
        R[59] !== eo ||
        R[60] !== eu ||
        R[61] !== k ||
        R[62] !== eg ||
        R[63] !== es ||
        R[64] !== Q.isPending
          ? ((C = (0, a.jsx)(f.M, {
              autoMergeDisabled: Y,
              isAutoMergeDisabling: eo,
              isAutoMergeEnabled: z,
              isAutoMergeEnabling: eu,
              isAutoMergePending: ec,
              isDraft: ed,
              isMergePending: em,
              mergeDisabled: G,
              mergeDisabledMessage: k,
              menuItem: eg,
              open: B,
              onAutoMergeChange: es,
              onMerge: ei,
              onOpenChange: E,
            })),
            (R[52] = Y),
            (R[53] = z),
            (R[54] = L.isDraft),
            (R[55] = G),
            (R[56] = O.isPending),
            (R[57] = B),
            (R[58] = ei),
            (R[59] = eo),
            (R[60] = eu),
            (R[61] = k),
            (R[62] = eg),
            (R[63] = es),
            (R[64] = Q.isPending),
            (R[65] = C))
          : (C = R[65]),
        C
      )
    }
  },
  wrup(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("JyQW"),
      s = n("KoXI"),
      i = n("VsZQ"),
      o = n("Uokk"),
      u = n("ygO2"),
      c = n("MrQ5"),
      d = n("bVeK"),
      m = n("RNul"),
      g = n("UxN3"),
      h = n("PTWq"),
      p = n("L6Tj")
    n.d(
      t,
      {},
      {
        M: function (e) {
          let t,
            n,
            f,
            v,
            x,
            y,
            b,
            j,
            I,
            w,
            M = (0, r.c)(67),
            {
              autoMergeDisabled: _,
              isAutoMergeDisabling: S,
              isAutoMergeEnabled: A,
              isAutoMergeEnabling: q,
              isAutoMergePending: k,
              isDraft: C,
              isMergePending: R,
              mergeDisabled: P,
              mergeDisabledMessage: L,
              menuItem: U,
              menuIcon: T,
              open: D,
              onAutoMergeChange: $,
              onMerge: N,
              onOpenChange: Q,
            } = e,
            O = void 0 !== U && U,
            B = (0, i.A)()
          if (R || q || S) {
            let e, t
            if (R) {
              let t
              ;(M[0] === Symbol.for("react.memo_cache_sentinel")
                ? ((t = (0, a.jsx)(o.A, {
                    id: "pullRequestsPage.detail.actions.merging",
                    defaultMessage: "Merging\u2026",
                  })),
                  (M[0] = t))
                : (t = M[0]),
                (e = t))
            } else if (q) {
              let t
              ;(M[1] === Symbol.for("react.memo_cache_sentinel")
                ? ((t = (0, a.jsx)(o.A, {
                    id: "pullRequestsPage.detail.actions.enablingAutoMerge",
                    defaultMessage: "Enabling auto-merge\u2026",
                  })),
                  (M[1] = t))
                : (t = M[1]),
                (e = t))
            } else {
              let t
              ;(M[2] === Symbol.for("react.memo_cache_sentinel")
                ? ((t = (0, a.jsx)(o.A, {
                    id: "pullRequestsPage.detail.actions.disablingAutoMerge",
                    defaultMessage: "Disabling auto-merge\u2026",
                  })),
                  (M[2] = t))
                : (t = M[2]),
                (e = t))
            }
            return (
              M[3] !== e || M[4] !== O
                ? ((t = O
                    ? (0, a.jsx)(c.ms.Item, {
                        LeftIcon: m.y,
                        "aria-busy": !0,
                        "aria-live": "polite",
                        disabled: !0,
                        focusableWhenDisabled: !0,
                        children: e,
                      })
                    : (0, a.jsxs)(u.$, {
                        "aria-live": "polite",
                        className: "w-full justify-center py-3",
                        color: "secondary",
                        disabled: !0,
                        role: "status",
                        size: "medium",
                        children: [(0, a.jsx)(m.y, { "aria-hidden": !0, className: "icon-sm" }), e],
                      })),
                  (M[3] = e),
                  (M[4] = O),
                  (M[5] = t))
                : (t = M[5]),
              t
            )
          }
          let E = O && A,
            W = void 0 === T ? d.SGL : void 0
          M[6] !== A ||
          M[7] !== k ||
          M[8] !== C ||
          M[9] !== R ||
          M[10] !== O ||
          M[11] !== P ||
          M[12] !== L ||
          M[13] !== N
            ? ((t = A
                ? null
                : (0, a.jsx)(c.ms.Item, {
                    disabled: C || P || k || R,
                    focusableWhenDisabled: P && null != L,
                    tooltipText: P ? L : void 0,
                    onSelect: (e) => {
                      ;(O && e.preventDefault(), N())
                    },
                    children: (0, a.jsx)(o.A, {
                      id: "pullRequestsPage.detail.actions.merge.menuItem",
                      defaultMessage: "Merge",
                    }),
                  })),
              (M[6] = A),
              (M[7] = k),
              (M[8] = C),
              (M[9] = R),
              (M[10] = O),
              (M[11] = P),
              (M[12] = L),
              (M[13] = N),
              (M[14] = t))
            : (t = M[14])
          let F = E ? W : void 0,
            K = E ? T : void 0
          ;(M[15] !== A || M[16] !== O || M[17] !== $
            ? ((n = (e) => {
                ;(O && e.preventDefault(), $(!A))
              }),
              (M[15] = A),
              (M[16] = O),
              (M[17] = $),
              (M[18] = n))
            : (n = M[18]),
            M[19] !== A
              ? ((f = A
                  ? (0, a.jsx)(o.A, {
                      id: "pullRequestsPage.detail.actions.disableAutoMerge",
                      defaultMessage: "Disable auto-merge",
                    })
                  : (0, a.jsx)(o.A, {
                      id: "pullRequestsPage.detail.actions.autoMerge.menuItem",
                      defaultMessage: "Enable auto-merge",
                    })),
                (M[19] = A),
                (M[20] = f))
              : (f = M[20]),
            M[21] !== _ || M[22] !== E || M[23] !== F || M[24] !== K || M[25] !== n || M[26] !== f
              ? ((v = (0, a.jsx)(c.ms.Item, {
                  LeftIcon: F,
                  leftIcon: K,
                  disabled: _,
                  focusableWhenDisabled: E,
                  onSelect: n,
                  children: f,
                })),
                (M[21] = _),
                (M[22] = E),
                (M[23] = F),
                (M[24] = K),
                (M[25] = n),
                (M[26] = f),
                (M[27] = v))
              : (v = M[27]),
            M[28] !== t || M[29] !== v
              ? ((x = (0, a.jsxs)(a.Fragment, { children: [t, v] })), (M[28] = t), (M[29] = v), (M[30] = x))
              : (x = M[30]))
          let G = x
          if (O) {
            let e
            return (
              M[31] !== W || M[32] !== G || M[33] !== T || M[34] !== E
                ? ((e = E
                    ? G
                    : (0, a.jsx)(c.ms.FlyoutSubmenuItem, {
                        LeftIcon: W,
                        leftIcon: T,
                        contentWidth: "menu",
                        label: (0, a.jsx)(o.A, {
                          id: "pullRequestsPage.detail.actions.merge.trigger",
                          defaultMessage: "Merge",
                        }),
                        children: G,
                      })),
                  (M[31] = W),
                  (M[32] = G),
                  (M[33] = T),
                  (M[34] = E),
                  (M[35] = e))
                : (e = M[35]),
              e
            )
          }
          if (A) {
            let e, t, n, r
            return (
              M[36] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, a.jsx)(o.A, {
                    id: "pullRequestsPage.detail.actions.autoMerge.tooltip",
                    defaultMessage: "Your branch will be merged when all requirements are met",
                  })),
                  (M[36] = e))
                : (e = M[36]),
              M[37] !== $ ? ((t = () => $(!1)), (M[37] = $), (M[38] = t)) : (t = M[38]),
              M[39] === Symbol.for("react.memo_cache_sentinel")
                ? ((n = (0, a.jsx)(o.A, {
                    id: "pullRequestsPage.detail.actions.disableAutoMerge",
                    defaultMessage: "Disable auto-merge",
                  })),
                  (M[39] = n))
                : (n = M[39]),
              M[40] !== _ || M[41] !== t
                ? ((r = (0, a.jsx)(l.m, {
                    side: "bottom",
                    content: e,
                    children: (0, a.jsx)(u.$, {
                      className: "w-full justify-center py-3",
                      color: "secondary",
                      disabled: _,
                      size: "medium",
                      onClick: t,
                      children: n,
                    }),
                  })),
                  (M[40] = _),
                  (M[41] = t),
                  (M[42] = r))
                : (r = M[42]),
              r
            )
          }
          let V = P && _,
            H = C || V || void 0,
            X = C || k || V
          ;(M[43] === Symbol.for("react.memo_cache_sentinel")
            ? ((y = (0, a.jsx)(p.A, { "aria-hidden": !0, className: "icon-sm" })),
              (b = (0, a.jsx)(o.A, { id: "pullRequestsPage.detail.actions.merge.trigger", defaultMessage: "Merge" })),
              (j = (0, a.jsx)(g.bF, {
                "aria-hidden": !0,
                className: "opacity-70",
                asset16: s.K,
                legacyIcon: h.A,
                legacyClassName: "icon-2xs",
              })),
              (M[43] = y),
              (M[44] = b),
              (M[45] = j))
            : ((y = M[43]), (b = M[44]), (j = M[45])),
            M[46] !== X || M[47] !== H
              ? ((I = (0, a.jsxs)(u.$, {
                  "aria-hidden": H,
                  className: "w-full justify-center py-3",
                  color: "secondary",
                  disabled: X,
                  size: "medium",
                  children: [y, b, j],
                })),
                (M[46] = X),
                (M[47] = H),
                (M[48] = I))
              : (I = M[48]))
          let z = I
          if (C || V) {
            let e, t, n, r
            M[49] !== B || M[50] !== C || M[51] !== L
              ? ((e = C
                  ? B.formatMessage({
                      id: "pullRequestDetail.actions.merge.disabled.draft",
                      defaultMessage: "Mark this pull request ready for review before merging",
                    })
                  : L),
                (M[49] = B),
                (M[50] = C),
                (M[51] = L),
                (M[52] = e))
              : (e = M[52])
            let s = e
            return null == s
              ? z
              : (M[53] !== B || M[54] !== s
                  ? ((t = B.formatMessage(
                      {
                        id: "pullRequestsPage.detail.actions.merge.disabled.label",
                        defaultMessage: "Merge unavailable: {reason}",
                      },
                      { reason: s },
                    )),
                    (M[53] = B),
                    (M[54] = s),
                    (M[55] = t))
                  : (t = M[55]),
                M[56] !== z || M[57] !== t
                  ? ((n = (0, a.jsx)("span", {
                      "aria-label": t,
                      "aria-disabled": "true",
                      className: "inline-flex w-full",
                      role: "button",
                      tabIndex: 0,
                      children: z,
                    })),
                    (M[56] = z),
                    (M[57] = t),
                    (M[58] = n))
                  : (n = M[58]),
                M[59] !== n || M[60] !== s
                  ? ((r = (0, a.jsx)(l.m, { content: s, children: n })), (M[59] = n), (M[60] = s), (M[61] = r))
                  : (r = M[61]),
                r)
          }
          return (
            M[62] !== G || M[63] !== z || M[64] !== Q || M[65] !== D
              ? ((w = (0, a.jsx)(c.Ab, { align: "end", open: D, triggerButton: z, onOpenChange: Q, children: G })),
                (M[62] = G),
                (M[63] = z),
                (M[64] = Q),
                (M[65] = D),
                (M[66] = w))
              : (w = M[66]),
            w
          )
        },
      },
    )
  },
  JOzF(e, t, n) {
    var a = n("fo2r"),
      r = n("MiZI"),
      l = n("g3QY"),
      s = n("P8dk"),
      i = n("UFYL"),
      o = n("kVSf"),
      u = n("IReU"),
      c = n("SxRN"),
      d = n("zKjj"),
      m = n("OWtl"),
      g = n("tSEg"),
      h = n("P6qQ"),
      p = n("Y4Ny")
    let f = (0, a.c4)(m.u, (e) => ({
        mutationFn: (
          { body: t, onSuccess: n, replyToReviewThreadId: a, source: r = "pull_requests_page" },
          { client: l },
        ) =>
          w(
            l,
            e,
            () =>
              (0, d.P)("gh-pr-comment", null == a ? { ...e, body: t } : { ...e, body: t, replyToReviewThreadId: a }, {
                source: r,
              }),
            {
              awaitRefresh: !1,
              onSuccess: () => {
                ;(A(l, e, t, a), n?.())
              },
            },
          ),
      })),
      v = (0, a.c4)(m.u, ({ request: e }) => ({
        mutationFn: (t, { client: n }) => {
          let { source: a = "pull_requests_page", ...r } = t
          return w(n, e, () => (0, d.P)("gh-pr-comment-update", { ...r, ...e }, { source: a }), {
            awaitRefresh: !1,
            onSuccess: () => {
              "update" === r.action && S(n, e, r)
            },
            refetchSearch: !1,
          })
        },
        onMutate: async (t, { client: n }) => {
          if ("delete" !== t.action) return
          let a = _(e, "gh-pr-discussion")
          await Promise.all(a.map(({ exact: e, queryKey: t }) => n.cancelQueries({ exact: e, queryKey: t })))
          let r = a.map(({ queryKey: e }) => ({ queryKey: e, status: n.getQueryData(e) }))
          return (S(n, e, t), r)
        },
        onError: (e, t, n, { client: a }) => {
          for (let { queryKey: e, status: t } of n ?? []) a.setQueryData(e, t)
        },
      })),
      x = (0, a.c4)(m.u, (e, { scope: t }) => ({
        mutationFn: (
          { action: n, onResolved: a, reviewThreadId: l, source: s = "pull_requests_page" },
          { client: i },
        ) =>
          w(i, e, () => (0, d.P)("gh-pr-review-thread-update", { ...e, action: n, reviewThreadId: l }, { source: s }), {
            onSuccess:
              "resolve" === n
                ? () => {
                    ;(a?.(), (0, r.M9)(t, l, null))
                  }
                : void 0,
          }),
      })),
      y = (0, a.c4)(g.GD, ({ request: e, submissionKey: t }) => ({
        mutationFn: ({ comment: n, onSuccess: a }, { client: r }) => {
          let l = r.getQueryData((0, o.U)(e, "github-cli", "gh-pr-discussion")),
            s = new Set(
              (0, c.Q)(l)
                ? l.commentAttachments.flatMap((e) => (null == e.reviewThreadId ? [] : [e.reviewThreadId]))
                : [],
            )
          return w(
            r,
            e,
            () => {
              let a = (0, h.GM)(n)
              return (0, d.P)(
                "gh-pr-comment",
                null == n.replyToReviewThreadId
                  ? { ...e, body: a, expectedHeadRevision: t.revision, inlineComment: (0, h.BI)(n) }
                  : { ...e, body: a, replyToReviewThreadId: n.replyToReviewThreadId },
                { source: "pull_requests_page" },
              )
            },
            {
              awaitRefresh: !1,
              onSuccess:
                null == n.replyToReviewThreadId
                  ? () => {
                      ;(A(r, e, (0, h.GM)(n), null, { comment: n, previousReviewThreadIds: s }), a())
                    }
                  : void 0,
            },
          )
        },
      })),
      b = (0, a.c4)(m.u, (e) => ({
        networkMode: "always",
        mutationFn: (t, { client: n }) => {
          let { source: a = "pull_requests_page", ...r } = t
          return w(n, e, () => (0, d.P)("gh-pr-update", { ...r, ...e }, { source: a }), {
            resources: M[r.action],
            deferRefreshWhilePending: "remove-reviewers" === r.action || "request-reviewers" === r.action,
            onSuccess: () => {
              "remove-reviewers" !== r.action && "request-reviewers" !== r.action && q(n, e, r)
            },
          })
        },
        onMutate: async (t, { client: n }) => {
          if ("remove-reviewers" !== t.action && "request-reviewers" !== t.action) return
          let a = _(e, "gh-pr-reviews")
          await Promise.all(a.map(({ exact: e, queryKey: t }) => n.cancelQueries({ exact: e, queryKey: t })))
          let r = a.map(({ queryKey: e }) => ({ queryKey: e, status: n.getQueryData(e) }))
          return (q(n, e, t), r)
        },
        onError: (e, t, n, { client: a }) => {
          if (null != n)
            for (let { queryKey: e, status: r } of n)
              a.setQueryData(e, (e) =>
                (0, c.Q)(e) && (0, c.Q)(r)
                  ? "remove-reviewers" === t.action
                    ? {
                        ...e,
                        reviewers: {
                          ...e.reviewers,
                          requested: Array.from(
                            new Set([
                              ...r.reviewers.requested.filter(
                                (n) => e.reviewers.requested.includes(n) || t.reviewers.includes(n),
                              ),
                              ...e.reviewers.requested,
                            ]),
                          ),
                          requestedTeams: Array.from(
                            new Set([
                              ...r.reviewers.requestedTeams.filter(
                                (n) =>
                                  e.reviewers.requestedTeams.includes(n) ||
                                  t.teamReviewers.includes(r.reviewers.requestedTeamSlugs?.[n] ?? n),
                              ),
                              ...e.reviewers.requestedTeams,
                            ]),
                          ),
                        },
                      }
                    : "request-reviewers" === t.action
                      ? {
                          ...e,
                          reviewers: {
                            ...e.reviewers,
                            requested: e.reviewers.requested.filter(
                              (e) => !t.reviewers.includes(e) || r.reviewers.requested.includes(e),
                            ),
                          },
                        }
                      : r
                  : r,
              )
        },
      })),
      j = (0, a.c4)(m.u, (e) => ({
        networkMode: "always",
        mutationFn: ({ expectedHeadRevision: t, mergeMethod: n, source: a = "pull_requests_page" }, { client: r }) =>
          w(r, e, () => (0, d.P)("gh-pr-merge", { ...e, expectedHeadRevision: t, mergeMethod: n }, { source: a }), {
            onSuccess: () => {
              q(r, e, { action: "merge" })
            },
          }),
      })),
      I = (0, a.i1)(m.u, (e, { get: t }) => t(b, e).isPending || t(j, e).isPending)
    async function w(
      e,
      t,
      n,
      {
        awaitRefresh: a = !0,
        deferRefreshWhilePending: r = !1,
        onSuccess: l,
        refetchSearch: i = !0,
        resources: u = ["gh-pr-summary", "gh-pr-mergeability", "gh-pr-metadata", "gh-pr-reviews", "gh-pr-discussion"],
      } = {},
    ) {
      let c = [
          "github",
          "pull-request",
          t.account.hostId,
          t.pullRequest.hostname,
          t.pullRequest.owner,
          t.pullRequest.repository,
          t.pullRequest.number,
        ],
        d = !1
      try {
        ;(await e
          .getMutationCache()
          .build(e, {
            mutationFn: async () => {
              let e = await n()
              if ("error" === e.status) throw Error(e.error)
            },
            mutationKey: c,
            retry: !1,
            networkMode: "always",
            scope: {
              id: [
                t.account.hostId,
                t.pullRequest.hostname.toLowerCase(),
                t.pullRequest.owner.toLowerCase(),
                t.pullRequest.repository.toLowerCase(),
                t.pullRequest.number,
              ].join("/"),
            },
          })
          .execute(void 0),
          (d = !0),
          await Promise.all(u.flatMap((e) => _(t, e)).map((t) => e.cancelQueries(t))),
          l?.())
      } finally {
        if (!r || 0 === e.isMutating({ mutationKey: c })) {
          let n =
            0 === e.isFetching({ queryKey: (0, s.Lc)(t) })
              ? []
              : ["gh-pr-summary", "gh-pr-body", "gh-pr-metadata", "gh-pr-reviews", "gh-pr-discussion"]
                  .filter((e) => !u.includes(e))
                  .map((e) => ({ queryKey: (0, o.U)(t, "github-connector", e), exact: !0 }))
                  .filter((t) => e.isFetching(t) > 0)
          await Promise.all([...n.map((t) => e.cancelQueries(t)), (0, s.zR)(e, t)])
          let r = Promise.allSettled([
            ...n.map((t) => e.invalidateQueries(t)),
            ...u.flatMap((e) => _(t, e)).map((t) => e.invalidateQueries(t)),
            e.invalidateQueries({ queryKey: (0, p.as)(t.account), refetchType: i ? "active" : "none" }),
          ])
          a && d && (await r)
        }
      }
    }
    let M = {
      "update-body": ["gh-pr-body"],
      "update-title": ["gh-pr-summary"],
      "request-reviewers": ["gh-pr-reviews", "gh-pr-summary", "gh-pr-mergeability"],
      "remove-reviewers": ["gh-pr-reviews", "gh-pr-summary", "gh-pr-mergeability"],
      "toggle-auto-merge": ["gh-pr-metadata", "gh-pr-summary", "gh-pr-mergeability"],
      "mark-draft": ["gh-pr-summary", "gh-pr-mergeability"],
      "mark-ready": ["gh-pr-summary", "gh-pr-mergeability"],
      close: ["gh-pr-summary", "gh-pr-metadata", "gh-pr-discussion", "gh-pr-mergeability"],
      reopen: ["gh-pr-summary", "gh-pr-metadata", "gh-pr-discussion", "gh-pr-mergeability"],
      "reopen-ready": ["gh-pr-summary", "gh-pr-metadata", "gh-pr-discussion", "gh-pr-mergeability"],
    }
    function _(e, t) {
      return ["github-cli", "github-connector"].map((n) => ({
        exact: !0,
        queryKey: (0, o.U)(e, "github-cli" === n ? "github-cli" : "github-connector", t),
      }))
    }
    function S(e, t, n) {
      for (let { queryKey: a } of _(t, "gh-pr-discussion")) e.setQueryData(a, (e) => ((0, c.Q)(e) ? (0, i.l)(e, n) : e))
    }
    function A(e, t, n, a, r) {
      let s = {
        authorLogin: t.account.login,
        body: n,
        createdAt: new Date().toISOString(),
        id: crypto.randomUUID(),
        url: null,
      }
      for (let { queryKey: i } of _(t, "gh-pr-discussion"))
        e.setQueryData(i, (e) =>
          (0, c.Q)(e)
            ? null != r
              ? e.commentAttachments.some(
                  (e) =>
                    null != e.reviewThreadId &&
                    !r.previousReviewThreadIds.has(e.reviewThreadId) &&
                    e.authorLogin?.toLowerCase() === t.account.login.toLowerCase() &&
                    (0, l.y6)({ ...e, content: r.comment.content }) === (0, l.y6)(r.comment) &&
                    (0, l.dj)(e).text === n,
                )
                ? e
                : {
                    ...e,
                    commentAttachments: [...e.commentAttachments, { ...r.comment, authorLogin: t.account.login }],
                  }
              : {
                  ...e,
                  activityItems:
                    null == a
                      ? [...e.activityItems, { ...s, type: "comment" }]
                      : e.activityItems.map((e) =>
                          "review_comment" === e.type && e.reviewThreadId === a
                            ? { ...e, replies: [...(e.replies ?? []), s] }
                            : e,
                        ),
                  commentAttachments:
                    null == a
                      ? e.commentAttachments
                      : e.commentAttachments.map((e) =>
                          e.reviewThreadId === a
                            ? (function (e, t, n) {
                                let a = null != e.authorLogin && null == (0, l.dj)(e).authorLogin
                                return {
                                  ...e,
                                  content: [
                                    ...e.content.map((t, n) =>
                                      0 === n && "text" === t.content_type && a
                                        ? {
                                            ...t,
                                            text: `@${e.authorLogin}:
${t.text}`,
                                          }
                                        : t,
                                    ),
                                    {
                                      content_type: "text",
                                      text: `

@${t}:
${n}`,
                                    },
                                  ],
                                }
                              })(e, t.account.login, n)
                            : e,
                        ),
                }
            : e,
        )
    }
    function q(e, t, n) {
      ;(e.setQueriesData({ queryKey: (0, u.O)(t) }, (e) => {
        if (!(0, c.Q)(e)) return e
        switch (n.action) {
          case "merge":
          case "close":
            return {
              ...e,
              canMerge: !1,
              checks: [],
              checksComplete: !0,
              ciStatus: "none",
              hasPendingChecks: !1,
              hasOpenPr: !1,
              mergeBlocker: null,
              state: "merge" === n.action ? "merged" : "closed",
            }
          case "mark-draft":
            return { ...e, isDraft: !0, canMerge: !1 }
          case "mark-ready":
            return { ...e, isDraft: !1 }
          case "reopen":
          case "reopen-ready":
            return {
              ...e,
              hasOpenPr: !0,
              isDraft: !1,
              state: "open",
              checksComplete: !1,
              ciStatus: "pending",
              hasPendingChecks: !0,
              mergeBlocker: "unknown",
              canMerge: !1,
            }
          case "update-title":
            return { ...e, title: n.title }
          case "remove-reviewers":
          case "request-reviewers":
          case "toggle-auto-merge":
          case "update-body":
            return e
        }
      }),
        "update-body" === n.action
          ? e.setQueriesData({ queryKey: (0, o.U)(t, "github-cli", "gh-pr-body") }, (e) =>
              (0, c.Q)(e) ? { ...e, body: n.body } : e,
            )
          : "toggle-auto-merge" === n.action
            ? e.setQueriesData({ queryKey: (0, o.U)(t, "github-cli", "gh-pr-metadata") }, (e) =>
                (0, c.Q)(e) ? { ...e, isAutoMergeEnabled: n.enabled } : e,
              )
            : ("request-reviewers" === n.action || "remove-reviewers" === n.action) &&
              e.setQueriesData({ queryKey: (0, o.U)(t, "github-cli", "gh-pr-reviews") }, (e) =>
                (0, c.Q)(e)
                  ? {
                      ...e,
                      reviewers: {
                        ...e.reviewers,
                        requested:
                          "request-reviewers" === n.action
                            ? Array.from(new Set([...e.reviewers.requested, ...n.reviewers]))
                            : e.reviewers.requested.filter((e) => !n.reviewers.includes(e)),
                        requestedTeams:
                          "remove-reviewers" === n.action
                            ? e.reviewers.requestedTeams.filter(
                                (t) => !n.teamReviewers.includes(e.reviewers.requestedTeamSlugs?.[t] ?? t),
                              )
                            : e.reviewers.requestedTeams,
                      },
                    }
                  : e,
              ))
    }
    n.d(t, {}, { Cn: j, DJ: y, Kc: I, RR: b, Su: x, nF: f, wW: v })
  },
  MUnn(e, t, n) {
    var a = n("iRMi"),
      r = n("yGJW"),
      l = n("feds")
    n.d(
      t,
      {},
      {
        H: function (e, { action: t, item: n, surface: s }) {
          var i
          ;(0, r.yy)(e, a.CodexPullRequestActionClicked, {
            action: t,
            surface: s,
            state:
              "canonical" in (i = n)
                ? "closed" === i.state
                  ? "closed"
                  : (0, l.S)({
                      canMerge: i.canMerge,
                      ciStatus: i.ciStatus,
                      hasMergeConflicts: "conflicts" === i.mergeBlocker,
                      status: "merged" === i.state ? "merged" : i.isDraft ? "draft" : "open",
                    })
                : i.state,
            isAuthor: n.isAuthor ?? void 0,
          })
        },
        s: function (e, { item: t, surface: n }) {
          ;(0, r.yy)(e, a.CodexPullRequestSelected, { surface: n, state: t.state, isAuthor: t.isAuthor ?? void 0 })
        },
      },
    )
  },
  rrDB(e, t, n) {
    var a = n("fo2r"),
      r = n("GaA7"),
      l = n("OWtl")
    let s = (0, a.un)(l.u, () => null == r.appServices || null != r.appServices.github)
    n.d(t, {}, { W: s })
  },
  ijVv(e, t, n) {
    n.d(t, { openThreadPullRequestCodeTab: () => f })
    var a = n("ZU27"),
      r = n("svjy"),
      l = n("bDs9"),
      s = n("fiy3"),
      i = n("Y4Ny"),
      o = n("alUj"),
      u = n("EpL9"),
      c = n("bVeK"),
      d = n("Bbed")
    let m = (0, d._)(
        async () => {
          let { PullRequestRevisionTab: e } = await Promise.all([
            n.e(222773),
            n.e(868961),
            n.e(442291),
            n.e(753841),
            n.e(281477),
            n.e(923712),
            n.e(863972),
            n.e(773276),
            n.e(757833),
            n.e(304156),
            n.e(464686),
            n.e(389238),
            n.e(480801),
            n.e(48995),
            n.e(876224),
            n.e(464366),
            n.e(58851),
            n.e(73627),
            n.e(710512),
            n.e(797306),
            n.e(521940),
            n.e(963028),
            n.e(435951),
            n.e(438846),
            n.e(769666),
            n.e(27025),
            n.e(960811),
            n.e(468555),
            n.e(139323),
            n.e(783255),
            n.e(231582),
            n.e(823313),
            n.e(377086),
            n.e(544355),
            n.e(60649),
            n.e(774909),
          ]).then(() => n("KG0S"))
          return e
        },
        { fallback: ({ renderSlots: e }) => e({ headerRows: [], content: null }), propagateLoadError: !0 },
      ),
      g = (0, d._)(
        async () => {
          let { RegisteredPullRequestThumbnail: e } = await Promise.all([n.e(854102), n.e(124676)]).then(() =>
            n("WY1u"),
          )
          return e
        },
        { propagateLoadError: !0 },
      )
    var h = n("XXJV")
    let p = (function ({ open: e }) {
      return (0, u.v)("pull-request-code", m, {
        defaultState: () => ({ snapshot: null, commitSha: null }),
        getIcon: () => (0, o.jsx)(c.JJf, {}),
        isAvailable: () => !0,
        open: e,
        renderThumbnail: (e, t) =>
          (0, o.jsx)(g, { props: { request: { provider: "github", ...e.request } }, title: t.title }),
      })
    })({ open: f })
    function f(e, t, n, o = !1) {
      let u,
        c,
        d,
        m,
        g,
        v =
          ((u = {
            ...t.pullRequest,
            hostname: (0, s.jU)(t.pullRequest.hostname),
            owner: t.pullRequest.owner.toLowerCase(),
            repository: t.pullRequest.repository.toLowerCase(),
          }),
          (c = { account: (0, s.Qn)(t.account), pullRequest: u }),
          (d = (0, s.QC)(u)),
          (m = `pull-request-code:${encodeURIComponent(t.account.hostId)}|${d}`),
          {
            id: m,
            props: { request: c },
            title:
              (g = n ?? e.get(i.in, { request: t, source: "pull_requests_page" }).data?.title ?? "").trim() ||
              (0, l.g)(e.get(r.g), "github", u.number),
            tooltip: `${u.hostname}/${u.owner}/${u.repository} #${u.number} \u{2014} ${g} (${t.account.hostId})`,
          }),
        x = v.id,
        y = null != e.get(a.It.tabById$, x)
      return (
        (0, a.AP)(e, p, { ...v, kind: "pull-request-code", requiresWorkspaceReady: !1, revealAndFocus: !0 }),
        o && a.It.updateTabState(e, x, () => ({ snapshot: null, commitSha: null })),
        (0, h.yI)(e),
        { tabId: x, placement: "right", status: y ? "existing" : "opened" }
      )
    }
  },
  miXB(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("AApV"),
      s = n("bVeK"),
      i = n("SUhA"),
      o = n("DV3c")
    n.d(
      t,
      {},
      {
        X: function (e) {
          let t,
            n,
            u,
            c = (0, r.c)(11),
            { src: d, conversationId: m, hostId: g, imageAssetResolver: h, variant: p } = e,
            f = void 0 === p ? "preview" : p,
            v = m ?? null
          c[0] !== g || c[1] !== h || c[2] !== d || c[3] !== v
            ? ((t = { src: d, conversationId: v, hostId: g, imageAssetResolver: h, shouldLoadFileDataUrl: !1 }),
              (c[0] = g),
              (c[1] = h),
              (c[2] = d),
              (c[3] = v),
              (c[4] = t))
            : (t = c[4])
          let { previewSrc: x } = (0, i.D)(t),
            [y, b] = (0, l.useState)(null)
          return (
            c[5] !== y || c[6] !== x
              ? ((n =
                  null == x || x === y
                    ? (0, a.jsx)(s.Gdf, {})
                    : (0, a.jsx)("img", {
                        alt: "",
                        className: "size-full shrink-0 rounded-[inherit] border border-default object-cover",
                        decoding: "async",
                        loading: "lazy",
                        referrerPolicy: "no-referrer",
                        src: x,
                        onError: () => b(x),
                      })),
                (c[5] = y),
                (c[6] = x),
                (c[7] = n))
              : (n = c[7]),
            c[8] !== n || c[9] !== f
              ? ((u = (0, a.jsx)(o.x.ItemLeading, { variant: f, children: n })), (c[8] = n), (c[9] = f), (c[10] = u))
              : (u = c[10]),
            u
          )
        },
      },
    )
  },
  CrJX(e, t, n) {
    n.d(t, { t: () => em })
    var a = n("alUj"),
      r = n("niyd"),
      l = n("fo2r"),
      s = n("AApV"),
      i = n("VsZQ"),
      o = n("Uokk"),
      u = n("H5Qk"),
      c = n("ChYf"),
      d = n("wHBU"),
      m = n("MrQ5"),
      g = n("tWaO"),
      h = n("ZtSy"),
      p = n("Rcr1"),
      f = n("Ot7V"),
      v = n("bVeK"),
      x = n("KIKs"),
      y = n("ge4b"),
      b = n("i6yo"),
      j = n("MdT9"),
      I = n("bDs9"),
      w = n("c1xW"),
      M = n("rBiz"),
      _ = n("fiy3"),
      S = n("MUnn"),
      A = n("Y4Ny"),
      q = n("rrDB"),
      k = n("ZS5A"),
      C = n("O3D5"),
      R = n("Sd8U"),
      P = n("ijVv"),
      L = n("NRHd"),
      U = n("a8tI"),
      T = n("RqCy"),
      D = n("PGrW"),
      $ = n("tSEg"),
      N = n("gAOF")
    function Q(e) {
      let t,
        n,
        l,
        i,
        o,
        u,
        c = (0, r.c)(17)
      c[0] !== e
        ? (({ onOpenChange: n, onCloseAutoFocus: t, ...l } = e), (c[0] = e), (c[1] = t), (c[2] = n), (c[3] = l))
        : ((t = c[1]), (n = c[2]), (l = c[3]))
      let d = (0, T.gh)($.GD),
        g = (0, s.useId)(),
        h = (0, D.L7)((0, T.WT)(N.o, g))
      return (
        c[4] !== g || c[5] !== t || c[6] !== d
          ? ((i = (e) => {
              let n = d.get(N.D)
              ;(null != n && n !== g && e.preventDefault(), t?.(e))
            }),
            (c[4] = g),
            (c[5] = t),
            (c[6] = d),
            (c[7] = i))
          : (i = c[7]),
        c[8] !== g || c[9] !== n || c[10] !== d
          ? ((o = (e) => {
              ;(d.resolve(N.D).set((t) => (e ? g : t === g ? null : t)), n?.(e))
            }),
            (c[8] = g),
            (c[9] = n),
            (c[10] = d),
            (c[11] = o))
          : (o = c[11]),
        c[12] !== h || c[13] !== l || c[14] !== i || c[15] !== o
          ? ((u = (0, a.jsx)(m.Ab, { ...l, open: h, onCloseAutoFocus: i, onOpenChange: o })),
            (c[12] = h),
            (c[13] = l),
            (c[14] = i),
            (c[15] = o),
            (c[16] = u))
          : (u = c[16]),
        u
      )
    }
    var O = n("kIfn"),
      B = n("DV3c"),
      E = n("sMz9"),
      W = n("jMz3"),
      F = n("UAo1"),
      K = n("x0Jl"),
      G = n("d21A")
    function V(e) {
      let t,
        n,
        l,
        i,
        o,
        u = (0, r.c)(8)
      u[0] !== e ? (({ hostedReviewUrl: t, ...n } = e), (u[0] = e), (u[1] = t), (u[2] = n)) : ((t = u[1]), (n = u[2]))
      let c = (0, s.useRef)(null)
      return (
        u[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (e) => {
              if (null == e) return
              let t = new MutationObserver(() => {
                c.current?.isConnected === !1 &&
                  e.ownerDocument.activeElement === e.ownerDocument.body &&
                  e.querySelector('[role="menuitem"]:not([data-disabled])')?.focus()
              })
              return (t.observe(e, { childList: !0, subtree: !0 }), () => t.disconnect())
            }),
            (i = (e) => {
              c.current = e.target
            }),
            (u[3] = l),
            (u[4] = i))
          : ((l = u[3]), (i = u[4])),
        u[5] !== t || u[6] !== n
          ? ((o = (0, a.jsx)("div", {
              ref: l,
              onFocusCapture: i,
              children: null != t ? (0, a.jsx)(H, { url: t, placement: n.placement }) : (0, a.jsx)(z, { ...n }),
            })),
            (u[5] = t),
            (u[6] = n),
            (u[7] = o))
          : (o = u[7]),
        o
      )
    }
    function H(e) {
      let t,
        n,
        s = (0, r.c)(5),
        { url: i, placement: o } = e
      s[0] !== i ? ((t = { url: i }), (s[0] = i), (s[1] = t)) : (t = s[1])
      let u = (0, l._U)(K.u, t)
      return (
        s[2] !== o || s[3] !== u
          ? ((n =
              null == u
                ? (0, a.jsx)(Z, { loading: void 0 === u, placement: o })
                : (0, a.jsx)(X, { request: u, placement: o })),
            (s[2] = o),
            (s[3] = u),
            (s[4] = n))
          : (n = s[4]),
        n
      )
    }
    function X(e) {
      let t,
        n,
        s,
        i = (0, r.c)(10),
        { request: o, placement: u } = e
      i[0] !== o ? ((t = { request: o, source: "pull_request_board" }), (i[0] = o), (i[1] = t)) : (t = i[1])
      let { data: c, isPending: d, isError: m } = (0, l._U)(F.in, t)
      i[2] !== d || i[3] !== u
        ? ((n = (0, a.jsx)(Z, { loading: d, placement: u })), (i[2] = d), (i[3] = u), (i[4] = n))
        : (n = i[4])
      let g = n
      if (null == c || m || "merged" === c.state || ("merge-menu" === u && "open" !== c.state)) return g
      let h = "status-menu" === u ? "status" : "header"
      return (
        i[5] !== c || i[6] !== o.account || i[7] !== h || i[8] !== g
          ? ((s = (0, a.jsx)(W.B, {
              account: o.account,
              detail: c,
              placement: h,
              surface: "thread_side_panel",
              unavailable: g,
              menu: !0,
            })),
            (i[5] = c),
            (i[6] = o.account),
            (i[7] = h),
            (i[8] = g),
            (i[9] = s))
          : (s = i[9]),
        s
      )
    }
    function z(e) {
      let t,
        n,
        s = (0, r.c)(8),
        { hostId: i, pullRequest: o, placement: u } = e
      s[0] !== i || s[1] !== o.hostname
        ? ((t = { hostId: i, hostname: o.hostname, source: "pull_request_board" }),
          (s[0] = i),
          (s[1] = o.hostname),
          (s[2] = t))
        : (t = s[2])
      let { data: c, isPending: d } = (0, l._U)(A.currentGitHubUserQuery$, t)
      return (
        s[3] !== c || s[4] !== d || s[5] !== u || s[6] !== o
          ? ((n =
              c?.status === "success"
                ? (0, a.jsx)(Y, { request: { account: c.account, pullRequest: o }, placement: u })
                : (0, a.jsx)(Z, { loading: d, placement: u })),
            (s[3] = c),
            (s[4] = d),
            (s[5] = u),
            (s[6] = o),
            (s[7] = n))
          : (n = s[7]),
        n
      )
    }
    function Y(e) {
      let t,
        n,
        s = (0, r.c)(9),
        { request: i, placement: o } = e
      s[0] !== i ? ((t = { request: i, source: "pull_request_board" }), (s[0] = i), (s[1] = t)) : (t = s[1])
      let { data: u, isPending: c } = (0, l._U)(A.in, t)
      if (
        u?.status !== "success" ||
        !u.canonical ||
        !u.isAuthor ||
        "merged" === u.state ||
        ("merge-menu" === o && "open" !== u.state)
      ) {
        let e
        return (
          s[2] !== c || s[3] !== o
            ? ((e = (0, a.jsx)(Z, { loading: c, placement: o })), (s[2] = c), (s[3] = o), (s[4] = e))
            : (e = s[4]),
          e
        )
      }
      return (
        s[5] !== u || s[6] !== o || s[7] !== i.account
          ? ((n = (0, a.jsx)(G.B, { account: i.account, detail: u, placement: o })),
            (s[5] = u),
            (s[6] = o),
            (s[7] = i.account),
            (s[8] = n))
          : (n = s[8]),
        n
      )
    }
    function Z(e) {
      let t,
        n,
        l,
        s = (0, r.c)(10),
        { loading: i, placement: u } = e
      s[0] !== i
        ? ((t = i
            ? (0, a.jsx)(o.A, {
                id: "codex.localConversation.gitSummary.loadingPrActions",
                defaultMessage: "Loading actions\u2026",
              })
            : (0, a.jsx)(o.A, {
                id: "codex.localConversation.gitSummary.unavailablePrActions",
                defaultMessage: "No available actions",
              })),
          (s[0] = i),
          (s[1] = t))
        : (t = s[1])
      let c = t,
        d = "merge-menu" === u ? v.SGL : void 0,
        g = "merge-menu" === u,
        h = "merge-menu" === u ? c : void 0
      return (
        s[2] !== c || s[3] !== u
          ? ((n =
              "merge-menu" === u
                ? (0, a.jsx)(o.A, { id: "pullRequestsPage.detail.actions.merge.trigger", defaultMessage: "Merge" })
                : c),
            (s[2] = c),
            (s[3] = u),
            (s[4] = n))
          : (n = s[4]),
        s[5] !== d || s[6] !== g || s[7] !== h || s[8] !== n
          ? ((l = (0, a.jsx)(m.ms.Item, {
              LeftIcon: d,
              disabled: !0,
              focusableWhenDisabled: g,
              tooltipText: h,
              children: n,
            })),
            (s[5] = d),
            (s[6] = g),
            (s[7] = h),
            (s[8] = n),
            (s[9] = l))
          : (l = s[9]),
        l
      )
    }
    var J = n("Q4pM"),
      ee = n("DEUe")
    function et(e) {
      let t,
        n,
        s,
        u,
        c,
        d,
        g,
        h,
        p,
        f,
        x,
        y,
        b,
        j,
        I,
        w,
        M,
        S,
        A,
        q = (0, r.c)(74),
        { conversationId: k, pullRequestStatus: C, target: P } = e,
        L = (0, l.gh)(R.PR),
        U = (0, i.A)(),
        T = C.details
      if (null == T || "open" !== C.state) return null
      q[0] !== T.activityItems ? ((t = (0, J.O6)(T.activityItems)), (q[0] = T.activityItems), (q[1] = t)) : (t = q[1])
      let D = t,
        $ = C.url ?? T.url ?? T.boardItem?.url ?? null,
        N = null == $ ? null : (0, _.g0)($)?.pullRequest,
        Q = null == N ? T.repo : `${N.hostname}/${N.owner}/${N.repository}`,
        O = N?.number ?? T.number
      q[2] !== T.checks ? ((n = T.checks.filter(en)), (q[2] = T.checks), (q[3] = n)) : (n = q[3])
      let B = n,
        E = T.boardItem?.headBranch ?? C.headBranch,
        W = null != C.baseBranch && null != E && null != O,
        F = W && null != k && D.length > 0,
        K = W && B.length > 0,
        G = "conflicts" === T.mergeBlocker
      q[4] !== G || q[5] !== E || q[6] !== O || q[7] !== Q || q[8] !== C.baseBranch || q[9] !== $
        ? ((s =
            G && null != C.baseBranch && null != E && null != O && null != $
              ? { baseBranch: C.baseBranch, headBranch: E, number: O, repo: Q, url: $ }
              : null),
          (q[4] = G),
          (q[5] = E),
          (q[6] = O),
          (q[7] = Q),
          (q[8] = C.baseBranch),
          (q[9] = $),
          (q[10] = s))
        : (s = q[10])
      let V = s,
        H = W && (0 === D.length || null != k) && (!G || null != $),
        X = D.length + B.length + +!!G
      q[11] !== U
        ? ((u = U.formatMessage({ id: "codex.localConversation.gitSummary.repair", defaultMessage: "Repair" })),
          (q[11] = U),
          (q[12] = u))
        : (u = q[12])
      let z = !F && !K && null == V
      ;(q[13] !== X
        ? ((c = X > 0 ? (0, a.jsx)("span", { className: "text-danger", children: X }) : null), (q[13] = X), (q[14] = c))
        : (c = q[14]),
        q[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, a.jsx)(o.A, { id: "codex.localConversation.gitSummary.repair", defaultMessage: "Repair" })),
            (q[15] = d))
          : (d = q[15]))
      let Y = !F,
        Z = D.length > 0 ? D.length : null
      ;(q[16] !== D ||
      q[17] !== k ||
      q[18] !== E ||
      q[19] !== O ||
      q[20] !== Q ||
      q[21] !== L ||
      q[22] !== C.baseBranch ||
      q[23] !== P
        ? ((g = () =>
            (0, J.sK)(L, {
              baseBranch: C.baseBranch,
              comments: D,
              conversationId: k,
              focusComposer: !0,
              headBranch: E,
              number: O,
              repo: Q,
              target: P,
            })),
          (q[16] = D),
          (q[17] = k),
          (q[18] = E),
          (q[19] = O),
          (q[20] = Q),
          (q[21] = L),
          (q[22] = C.baseBranch),
          (q[23] = P),
          (q[24] = g))
        : (g = q[24]),
        q[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = (0, a.jsx)(o.A, {
              id: "codex.localConversation.gitSummary.repairComments",
              defaultMessage: "Comments",
            })),
            (q[25] = h))
          : (h = q[25]),
        q[26] !== g || q[27] !== Y || q[28] !== Z
          ? ((p = (0, a.jsx)(m.ms.Item, { LeftIcon: v.LI0, disabled: Y, rightIcon: Z, onSelect: g, children: h })),
            (q[26] = g),
            (q[27] = Y),
            (q[28] = Z),
            (q[29] = p))
          : (p = q[29]))
      let et = !K,
        ea = B.length > 0 ? B.length : null
      ;(q[30] !== B || q[31] !== E || q[32] !== O || q[33] !== Q || q[34] !== L || q[35] !== C.baseBranch || q[36] !== P
        ? ((f = () =>
            (0, ee.XW)(L, { baseBranch: C.baseBranch, checks: B, headBranch: E, number: O, repo: Q, target: P })),
          (q[30] = B),
          (q[31] = E),
          (q[32] = O),
          (q[33] = Q),
          (q[34] = L),
          (q[35] = C.baseBranch),
          (q[36] = P),
          (q[37] = f))
        : (f = q[37]),
        q[38] === Symbol.for("react.memo_cache_sentinel")
          ? ((x = (0, a.jsx)(o.A, {
              id: "codex.localConversation.gitSummary.repairChecks",
              defaultMessage: "Failing checks",
            })),
            (q[38] = x))
          : (x = q[38]),
        q[39] !== et || q[40] !== ea || q[41] !== f
          ? ((y = (0, a.jsx)(m.ms.Item, { LeftIcon: v.TlE, disabled: et, rightIcon: ea, onSelect: f, children: x })),
            (q[39] = et),
            (q[40] = ea),
            (q[41] = f),
            (q[42] = y))
          : (y = q[42]))
      let er = null == V,
        el = G ? 1 : null
      ;(q[43] !== V || q[44] !== L || q[45] !== P
        ? ((b = () => (0, ee.wj)(L, V, P)), (q[43] = V), (q[44] = L), (q[45] = P), (q[46] = b))
        : (b = q[46]),
        q[47] === Symbol.for("react.memo_cache_sentinel")
          ? ((j = (0, a.jsx)(o.A, {
              id: "codex.localConversation.gitSummary.repairMergeConflicts",
              defaultMessage: "Merge conflicts",
            })),
            (q[47] = j))
          : (j = q[47]),
        q[48] !== er || q[49] !== el || q[50] !== b
          ? ((I = (0, a.jsx)(m.ms.Item, { LeftIcon: v.SGL, disabled: er, rightIcon: el, onSelect: b, children: j })),
            (q[48] = er),
            (q[49] = el),
            (q[50] = b),
            (q[51] = I))
          : (I = q[51]))
      let es = !H || 0 === X
      return (
        q[52] !== k ||
        q[53] !== T ||
        q[54] !== E ||
        q[55] !== O ||
        q[56] !== Q ||
        q[57] !== L ||
        q[58] !== C.baseBranch ||
        q[59] !== P ||
        q[60] !== $
          ? ((w = () =>
              (0, ee.AD)(L, {
                baseBranch: C.baseBranch,
                conversationId: k,
                headBranch: E,
                pullRequestStatus: { ...T, number: O, repo: Q, url: $ },
                target: P,
              })),
            (q[52] = k),
            (q[53] = T),
            (q[54] = E),
            (q[55] = O),
            (q[56] = Q),
            (q[57] = L),
            (q[58] = C.baseBranch),
            (q[59] = P),
            (q[60] = $),
            (q[61] = w))
          : (w = q[61]),
        q[62] === Symbol.for("react.memo_cache_sentinel")
          ? ((M = (0, a.jsx)(o.A, {
              id: "codex.localConversation.gitSummary.repairEverything",
              defaultMessage: "Everything",
            })),
            (q[62] = M))
          : (M = q[62]),
        q[63] !== es || q[64] !== w
          ? ((S = (0, a.jsx)(m.ms.Item, { LeftIcon: v.wbR, disabled: es, onSelect: w, children: M })),
            (q[63] = es),
            (q[64] = w),
            (q[65] = S))
          : (S = q[65]),
        q[66] !== p || q[67] !== y || q[68] !== I || q[69] !== S || q[70] !== u || q[71] !== z || q[72] !== c
          ? ((A = (0, a.jsxs)(m.ms.FlyoutSubmenuItem, {
              ariaLabel: u,
              LeftIcon: v.FJG,
              disabled: z,
              rightIcon: c,
              contentWidth: "menu",
              label: d,
              children: [p, y, I, S],
            })),
            (q[66] = p),
            (q[67] = y),
            (q[68] = I),
            (q[69] = S),
            (q[70] = u),
            (q[71] = z),
            (q[72] = c),
            (q[73] = A))
          : (A = q[73]),
        A
      )
    }
    function en(e) {
      return "failing" === e.status
    }
    var ea = n("I1cu"),
      er = n("jEN2"),
      el = n("SGsN"),
      es = n("svjy"),
      ei = n("rkZ2"),
      eo = n("v2mk")
    function eu(e, t, n, a) {
      let r = t.details,
        l = t.url ?? r?.url ?? r?.boardItem?.url,
        s = null == l ? null : (0, _.g0)(l)?.pullRequest,
        i = null == s ? t.repo : `${s.hostname}/${s.owner}/${s.repository}`,
        o = r?.activityItems.filter((e) => (0, eo.E)(e.type, "comment", "review", "review_comment")),
        u = o?.filter((e) => !0 !== e.isResolved && e.body.trim().length > 0),
        c = r?.checks,
        d = c?.filter((e) => (0, eo.E)(e.status, "failing", "pending")),
        m = [
          `Pull request: ${l ?? t.number ?? "unknown"}`,
          null == t.title ? null : `Title: ${t.title}`,
          `Repository: ${i ?? "unknown"}; host: ${n}${null == a ? "" : `; workspace: ${a.root}`}`,
          `Branch: ${t.headBranch ?? "unknown"} -> ${t.baseBranch ?? "unknown"}`,
          `Status: ${t.state}${t.isDraft ? " (draft)" : ""}`,
          r?.headRevision == null ? null : `Head revision: ${r.headRevision}`,
          null == r
            ? "Further PR details have not loaded; consult the PR URL."
            : `${"none" === r.reviewStatus ? "" : `Review: ${r.reviewStatus}; `}CI: ${r.ciStatus}; merge blocker: ${r.mergeBlocker ?? "none"}`,
          r?.body ? `Summary: ${ed(r.body, 600)}` : null,
          null == c
            ? null
            : `Checks: ${c.length} total; ${c.filter((e) => "failing" === e.status).length} failing; ${c.filter((e) => "pending" === e.status).length} pending`,
          ...(d?.slice(0, 8).map((e) => `- ${e.status}: ${e.name}${e.link ? ` (${e.link})` : ""}`) ?? []),
          null != d && d.length > 8 ? `- ${d.length - 8} more checks; see PR` : null,
          null == o
            ? null
            : `Comments: ${o.length} total; ${r?.reviewers.unresolvedCommentCount ?? 0} unresolved review comments`,
          ...(u
            ?.slice(-5)
            .map(
              (e) =>
                `- ${e.authorLogin ?? "Unknown author"}${e.path ? ` (${e.path}${null == e.line ? "" : `:${e.line}`})` : ""}: ${ed(e.body, 280)}${e.url ? ` (${e.url})` : ""}`,
            ) ?? []),
          null != u && u.length > 5 ? `- ${u.length - 5} more comments; see PR` : null,
        ]
      ;((0, ea.gP)(
        e,
        m.filter((e) => null != e).join("\n"),
        null == s ? void 0 : { kind: "pull-request", hostId: n, pullRequest: s, title: t.title },
      ),
        (0, er.xJ)())
    }
    function ec(e, t, n) {
      let { pullRequest: a, title: r } = t,
        l = [
          `Pull request: ${t.url ?? (0, _.QC)(a)}`,
          null == r ? null : `Title: ${r}`,
          `Repository: ${a.hostname}/${a.owner}/${a.repository}; host: ${n}`,
          "PR status and details have not loaded; consult the PR URL.",
        ]
          .filter((e) => null != e)
          .join("\n")
      return e.get(ei.SU) || e.get(ei.pp, e.value.routeConversationId)
        ? !!(0, er.tN)((0, R.eL)(e.value), l) ||
            (e
              .get(el.Id)
              .warning(
                e
                  .get(es.g)
                  .formatMessage({
                    id: "codex.localConversation.gitSummary.pullRequestComposerUnavailable",
                    defaultMessage: "Open an editable chat to add this pull request",
                    description:
                      "Shown when Add to chat cannot add a pull request reference because the current message editor is hidden, disabled, or unavailable",
                  }),
              ),
            !1)
        : ((0, ea.gP)(e, l, { kind: "pull-request", hostId: n, pullRequest: a, title: r }), (0, er.xJ)(), !0)
    }
    function ed(e, t) {
      let n = e.replace(/\s+/g, " ").trim()
      return n.length > t ? `${n.slice(0, t)}\u{2026}` : n
    }
    function em(e) {
      let t,
        n,
        u,
        c,
        g,
        p,
        x,
        b,
        w,
        M,
        k,
        C,
        T,
        D,
        $,
        N,
        W,
        F,
        K,
        G = (0, r.c)(85),
        {
          conversationId: H,
          hostId: X,
          onOpenCanonicalPullRequest: z,
          onOpenPullRequestSidePanel: Y,
          onOpenChanges: Z,
          onRemove: J,
          pullRequestStatus: ee,
          reference: en,
          onOpenReference: ea,
          repositoryTarget: er,
          reviewUrl: el,
          statusKey: es,
          visualState: ei,
        } = e,
        eo = (0, l.gh)(R.PR),
        ed = (0, i.A)(),
        em = (0, s.useRef)(!1),
        ex = (0, l.Ul)(q.W),
        eb = ee?.details?.boardItem ?? null,
        ej = ee?.details?.canonical ? ee.details : eb
      G[0] !== eb?.url || G[1] !== ee || G[2] !== en
        ? ((t = null == en ? (ee.url ?? eb?.url ?? null) : (en.url ?? (0, _.QC)(en.pullRequest))),
          (G[0] = eb?.url),
          (G[1] = ee),
          (G[2] = en),
          (G[3] = t))
        : (t = G[3])
      let eI = t
      if (
        G[4] !== el ||
        G[5] !== eb ||
        G[6] !== H ||
        G[7] !== X ||
        G[8] !== ed ||
        G[9] !== ex ||
        G[10] !== Z ||
        G[11] !== Y ||
        G[12] !== J ||
        G[13] !== ee ||
        G[14] !== en ||
        G[15] !== er ||
        G[16] !== eI
      ) {
        w = Symbol.for("react.early_return_sentinel")
        e: {
          let e = null == eI ? null : (0, _.g0)(eI)
          if (
            ((x = el ?? ee?.hostedReviewUrl),
            (p = (null == eI ? null : (0, _.XT)(eI)) ?? (e?.preserveDestination ? e.pullRequest : null)),
            e?.provider === "gitlab" &&
              ("gitlab.com" === e.pullRequest.hostname || ee?.hostedReviewUrl != null) &&
              null != eI)
          ) {
            w = (0, a.jsx)(ep, {
              onOpenChanges: Z,
              conversationId: H,
              hostId: X,
              onOpenPullRequestSidePanel: Y,
              onRemove: J,
              pullRequest: e.pullRequest,
              referenceTitle: en?.title,
              reviewUrl: x,
              pullRequestStatus: ee,
              repositoryTarget: er,
              url: eI,
            })
            break e
          }
          ;((c = !1),
            (n = null != (u = ee?.hostedReviewUrl) || (!c && ex)),
            (g = null != Y && (null != eb || null != p)),
            (b = (function (e, t, n, a, r) {
              if (null != t) return t
              if (null != e) return (0, I.g)(n, a, e, r)
              let l = n.formatMessage({
                id: "codex.localConversation.gitSummary.pullRequestFallbackNumber",
                defaultMessage: "-",
              })
              return n.formatMessage(
                { id: "codex.localConversation.gitSummary.pullRequestWithState", defaultMessage: "PR {number}" },
                { number: l },
              )
            })(
              ee?.number ?? en?.pullRequest.number ?? null,
              ee?.title ?? en?.title ?? null,
              ed,
              e?.provider ?? "github",
              eI ?? void 0,
            )))
        }
        ;((G[4] = el),
          (G[5] = eb),
          (G[6] = H),
          (G[7] = X),
          (G[8] = ed),
          (G[9] = ex),
          (G[10] = Z),
          (G[11] = Y),
          (G[12] = J),
          (G[13] = ee),
          (G[14] = en),
          (G[15] = er),
          (G[16] = eI),
          (G[17] = n),
          (G[18] = u),
          (G[19] = c),
          (G[20] = g),
          (G[21] = p),
          (G[22] = x),
          (G[23] = b),
          (G[24] = w))
      } else ((n = G[17]), (u = G[18]), (c = G[19]), (g = G[20]), (p = G[21]), (x = G[22]), (b = G[23]), (w = G[24]))
      if (w !== Symbol.for("react.early_return_sentinel")) return w
      let ew = b
      G[25] !== ed || G[26] !== eI
        ? ((M = null == eI ? null : (0, j.$)(eI)),
          (k = M?.filesUrl),
          (C = null == M ? void 0 : ed.formatMessage(M.openLabel)),
          (G[25] = ed),
          (G[26] = eI),
          (G[27] = M),
          (G[28] = k),
          (G[29] = C))
        : ((M = G[27]), (k = G[28]), (C = G[29]))
      let eM = C
      G[30] !== eb || G[31] !== eo
        ? ((T = () => {
            null != eb && (0, S.H)(eo, { action: "open_in_browser", item: eb, surface: "thread_side_panel" })
          }),
          (G[30] = eb),
          (G[31] = eo),
          (G[32] = T))
        : (T = G[32])
      let e_ = T
      G[33] !== X || G[34] !== e_ || G[35] !== eI
        ? ((D = (e) => {
            null != eI && (e_(), (0, f.PQ)({ event: e, href: eI, initiator: "pull_request_link", originHostId: X }))
          }),
          (G[33] = X),
          (G[34] = e_),
          (G[35] = eI),
          (G[36] = D))
        : (D = G[36])
      let eS = D
      G[37] !== eb ||
      G[38] !== X ||
      G[39] !== c ||
      G[40] !== z ||
      G[41] !== Y ||
      G[42] !== ea ||
      G[43] !== g ||
      G[44] !== eS ||
      G[45] !== p ||
      G[46] !== ee?.repo ||
      G[47] !== er ||
      G[48] !== ew ||
      G[49] !== eo ||
      G[50] !== es ||
      G[51] !== eI
        ? (($ = (e) => {
            if (null != eI) {
              if (null != ea) return void ea(e)
              if (g)
                return (null != eb && null != er && (0, S.s)(eo, { item: eb, surface: "thread_side_panel" }),
                (0, d.C)(eo, { pullRequestUrl: eI, originHostId: X, respectLinkPreference: !0 }))
                  ? void 0
                  : c
                    ? void eS(e)
                    : void (null != eb && null != er
                        ? Y({
                            kind: "task",
                            provider: "github",
                            hostId: X,
                            item: eb,
                            repo: ee?.repo ?? null,
                            repositoryTarget: er,
                            statusKey: es,
                          })
                        : null != z
                          ? z()
                          : null != p &&
                            eo.query
                              .getOrFetch(A.currentGitHubUserQuery$, {
                                hostId: X,
                                hostname: p.hostname,
                                source: "pull_request_board",
                              })
                              .then((t) => {
                                "success" === t.status
                                  ? Y({
                                      kind: "canonical",
                                      request: { provider: "github", account: t.account, pullRequest: p },
                                      repositoryTarget: er ?? void 0,
                                      title: ew,
                                    })
                                  : eS(e)
                              })
                              .catch(() => {
                                eS(e)
                              }))
              eS(e)
            }
          }),
          (G[37] = eb),
          (G[38] = X),
          (G[39] = c),
          (G[40] = z),
          (G[41] = Y),
          (G[42] = ea),
          (G[43] = g),
          (G[44] = eS),
          (G[45] = p),
          (G[46] = ee?.repo),
          (G[47] = er),
          (G[48] = ew),
          (G[49] = eo),
          (G[50] = es),
          (G[51] = eI),
          (G[52] = $))
        : ($ = G[52])
      let eA = $
      ;(G[53] !== ee || G[54] !== ei
        ? ((N = (0, a.jsx)(B.x.ItemLeading, {
            variant: "status",
            children: (0, a.jsx)(eh, { status: ee, visualState: ei }),
          })),
          (G[53] = ee),
          (G[54] = ei),
          (G[55] = N))
        : (N = G[55]),
        G[56] !== ew ? ((W = (0, a.jsx)(B.x.ItemLabel, { children: ew })), (G[56] = ew), (G[57] = W)) : (W = G[57]),
        G[58] !== N || G[59] !== W
          ? ((F = (0, a.jsxs)(a.Fragment, { children: [N, W] })), (G[58] = N), (G[59] = W), (G[60] = F))
          : (F = G[60]))
      let eq = F
      return (
        G[61] !== n ||
        G[62] !== eq ||
        G[63] !== H ||
        G[64] !== M?.icon ||
        G[65] !== M?.navigationProvider ||
        G[66] !== ej ||
        G[67] !== k ||
        G[68] !== X ||
        G[69] !== u ||
        G[70] !== ed ||
        G[71] !== e_ ||
        G[72] !== Z ||
        G[73] !== J ||
        G[74] !== eM ||
        G[75] !== eA ||
        G[76] !== p ||
        G[77] !== ee ||
        G[78] !== en ||
        G[79] !== er ||
        G[80] !== x ||
        G[81] !== ew ||
        G[82] !== eo ||
        G[83] !== eI
          ? ((K =
              null == eI
                ? (0, a.jsx)(B.x.Item, { tone: "muted", children: eq })
                : (0, a.jsxs)(Q, {
                    openOnHover: !0,
                    contentWidth: "menu",
                    getPlacement: U.J,
                    onCloseAutoFocus: (e) => {
                      em.current && (e.preventDefault(), (em.current = !1))
                    },
                    triggerButton: (0, a.jsx)(O.U, {
                      children: (0, a.jsx)(B.x.Item, {
                        interactive: !0,
                        children: (0, a.jsx)(ef, {
                          "aria-label": ew,
                          conversationId: H,
                          hostId: X,
                          reviewUrl: x,
                          url: eI,
                          onClick: eA,
                          children: eq,
                        }),
                      }),
                    }),
                    children: [
                      (0, a.jsxs)("div", {
                        className: "flex items-center",
                        children: [
                          (0, a.jsx)(m.ms.Item, {
                            className: "min-w-0 flex-1",
                            LeftIcon: v.Wq_,
                            onClick: eA,
                            children: (0, a.jsx)(o.A, {
                              id: "codex.localConversation.gitSummary.prSummary",
                              defaultMessage: "View PR",
                            }),
                          }),
                          (0, a.jsx)(m.ms.Item, {
                            "aria-label": ed.formatMessage(ey.copyLink),
                            tooltipText: ed.formatMessage(ey.copyLink),
                            onSelect: () => {
                              ;(0, E.lW)(eI)
                            },
                            children: (0, a.jsx)(v.ibM, {}),
                          }),
                          (0, a.jsx)(m.ms.Item, {
                            asChild: !0,
                            tooltipText: eM,
                            onClick: e_,
                            onAuxClick: (e) => {
                              1 === e.button && e_()
                            },
                            children: (0, a.jsx)(h.G, {
                              "aria-label": eM,
                              conversationId: H,
                              contextMenuInitiator: "side_panel_menu",
                              href: eI,
                              initiator: "pull_request_link",
                              openAsWebsite: !0,
                              originHostId: X,
                              children: M?.icon,
                            }),
                          }),
                        ],
                      }),
                      (0, a.jsx)(m.ms.Item, {
                        LeftIcon: v.JJf,
                        disabled: !Z && (null == p || null == k),
                        rightText:
                          ej?.additions != null && null != ej.deletions
                            ? (0, a.jsx)(y.S, { linesAdded: ej.additions, linesRemoved: ej.deletions })
                            : null,
                        onClick: (e) => {
                          if (Z) return void Z()
                          if (null == p || null == k) return
                          let t = () => {
                            ;(0, f.PQ)({
                              event: e,
                              href: k,
                              initiator: "pull_request_link",
                              openAsWebsite: !0,
                              originHostId: X,
                            })
                          }
                          null != en || M?.navigationProvider !== "github"
                            ? t()
                            : eo.query
                                .getOrFetch(A.currentGitHubUserQuery$, {
                                  hostId: X,
                                  hostname: p.hostname,
                                  source: "pull_request_board",
                                })
                                .then((e) => {
                                  "success" === e.status
                                    ? (0, P.openThreadPullRequestCodeTab)(
                                        eo,
                                        { account: e.account, pullRequest: p },
                                        ew,
                                      )
                                    : t()
                                })
                                .catch(t)
                        },
                        children: (0, a.jsx)(o.A, { ...ey.codeChanges }),
                      }),
                      null != ee &&
                        (n && null != p && "merged" !== ee.state
                          ? (0, a.jsx)(eg, {
                              pullRequestStatus: ee,
                              children: (0, a.jsx)(V, {
                                hostedReviewUrl: u,
                                hostId: X,
                                pullRequest: p,
                                placement: "status-menu",
                              }),
                            })
                          : (0, a.jsx)(m.ms.Item, {
                              LeftIcon: v.ono,
                              rightIcon: (0, a.jsx)(ev, { pullRequestStatus: ee }),
                              onClick: eA,
                              children: (0, a.jsx)(o.A, {
                                id: "codex.localConversation.gitSummary.prStatus",
                                defaultMessage: "Status",
                              }),
                            })),
                      null == er || null == ee
                        ? null
                        : (0, a.jsx)(et, { conversationId: H, pullRequestStatus: ee, target: er }),
                      n && null != ee && null != p && "open" === ee.state && !ee.isDraft
                        ? (0, a.jsx)(V, { hostedReviewUrl: u, hostId: X, pullRequest: p, placement: "merge-menu" })
                        : null,
                      (0, a.jsx)(m.ms.Item, {
                        LeftIcon: v.avw,
                        onSelect: () => {
                          null != en ? (em.current = ec(eo, en, X)) : eu(eo, ee, X, er)
                        },
                        children: (0, a.jsx)(o.A, {
                          id: "codex.localConversation.gitSummary.addPullRequestToChat",
                          defaultMessage: "Add to chat",
                        }),
                      }),
                      null == J ? null : (0, a.jsx)(L.d, { kind: "pull-request", onRemove: J }),
                    ],
                  })),
            (G[61] = n),
            (G[62] = eq),
            (G[63] = H),
            (G[64] = M?.icon),
            (G[65] = M?.navigationProvider),
            (G[66] = ej),
            (G[67] = k),
            (G[68] = X),
            (G[69] = u),
            (G[70] = ed),
            (G[71] = e_),
            (G[72] = Z),
            (G[73] = J),
            (G[74] = eM),
            (G[75] = eA),
            (G[76] = p),
            (G[77] = ee),
            (G[78] = en),
            (G[79] = er),
            (G[80] = x),
            (G[81] = ew),
            (G[82] = eo),
            (G[83] = eI),
            (G[84] = K))
          : (K = G[84]),
        K
      )
    }
    function eg(e) {
      let t,
        n,
        l,
        s = (0, r.c)(6),
        { pullRequestStatus: i, children: u } = e
      return (
        s[0] !== i ? ((t = (0, a.jsx)(ev, { pullRequestStatus: i })), (s[0] = i), (s[1] = t)) : (t = s[1]),
        s[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, a.jsx)(o.A, { id: "codex.localConversation.gitSummary.prStatus", defaultMessage: "Status" })),
            (s[2] = n))
          : (n = s[2]),
        s[3] !== u || s[4] !== t
          ? ((l = (0, a.jsx)(m.ms.FlyoutSubmenuItem, {
              LeftIcon: v.ono,
              contentWidth: "menu",
              rightIcon: t,
              label: n,
              children: u,
            })),
            (s[3] = u),
            (s[4] = t),
            (s[5] = l))
          : (l = s[5]),
        l
      )
    }
    function eh(e) {
      let t,
        n = (0, r.c)(7),
        { status: l, visualState: s } = e
      if (null == l) {
        let e
        return (
          n[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(v.ibM, { className: "text-tertiary" })), (n[0] = e))
            : (e = n[0]),
          e
        )
      }
      let i = "merged" === l.state ? "status" : "currentColor"
      if (null != s) {
        let e
        return (
          n[1] !== i || n[2] !== s
            ? ((e = (0, a.jsx)(k.r, { state: s, tone: i })), (n[1] = i), (n[2] = s), (n[3] = e))
            : (e = n[3]),
          e
        )
      }
      let o = "open" === l.state && l.isDraft ? "draft" : l.state
      return (
        n[4] !== o || n[5] !== i
          ? ((t = (0, a.jsx)(k.c, { status: o, tone: i })), (n[4] = o), (n[5] = i), (n[6] = t))
          : (t = n[6]),
        t
      )
    }
    function ep(e) {
      let t,
        n,
        s,
        u,
        c,
        g,
        p,
        x,
        y,
        j,
        _,
        S,
        A,
        q,
        k,
        C,
        P,
        T,
        D,
        $ = (0, r.c)(71),
        {
          conversationId: N,
          hostId: E,
          onOpenPullRequestSidePanel: W,
          onOpenChanges: F,
          onRemove: K,
          pullRequest: G,
          pullRequestStatus: H,
          referenceTitle: X,
          reviewUrl: z,
          repositoryTarget: Y,
          url: Z,
        } = e,
        J = (0, l.gh)(R.PR),
        ee = (0, i.A)()
      if (!(0, l.Ul)(b.l)) return null
      $[0] !== ee || $[1] !== G || $[2] !== H?.title || $[3] !== X
        ? ((t = H?.title ?? X ?? (0, I.g)(ee, "gitlab", G.number)),
          ($[0] = ee),
          ($[1] = G),
          ($[2] = H?.title),
          ($[3] = X),
          ($[4] = t))
        : (t = $[4])
      let et = t,
        en = H?.state === "open" && H.isDraft ? "draft" : H?.state
      $[5] !== E || $[6] !== G || $[7] !== H
        ? ((n = H?.hostedReviewUrl == null ? null : { hostId: E, pullRequest: G, hostedReviewUrl: H.hostedReviewUrl }),
          ($[5] = E),
          ($[6] = G),
          ($[7] = H),
          ($[8] = n))
        : (n = $[8])
      let ea = n
      $[9] !== E || $[10] !== G || $[11] !== H || $[12] !== Y || $[13] !== J || $[14] !== Z
        ? ((s = () => {
            null == H ? ec(J, { pullRequest: G, title: null, url: Z }, E) : eu(J, H, E, Y)
          }),
          ($[9] = E),
          ($[10] = G),
          ($[11] = H),
          ($[12] = Y),
          ($[13] = J),
          ($[14] = Z),
          ($[15] = s))
        : (s = $[15])
      let er = s
      $[16] !== E || $[17] !== et || $[18] !== W || $[19] !== G || $[20] !== J || $[21] !== Z
        ? ((u = async (e) => {
            if (!(0, d.C)(J, { pullRequestUrl: Z, originHostId: E, respectLinkPreference: !0 })) {
              if ("gitlab.com" === G.hostname && (0, b.$)(J) && null != W)
                try {
                  let e = await (0, M.xH)(J, E)
                  if ((0, b.$)(J))
                    return void W({
                      kind: "canonical",
                      request: { provider: "gitlab", account: e, pullRequest: G },
                      title: et,
                    })
                } catch {}
              ;(0, b.$)(J) && (0, f.PQ)({ event: e, href: Z, initiator: "pull_request_link" })
            }
          }),
          ($[16] = E),
          ($[17] = et),
          ($[18] = W),
          ($[19] = G),
          ($[20] = J),
          ($[21] = Z),
          ($[22] = u))
        : (u = $[22])
      let el = u
      return (
        $[23] !== el
          ? ((c = (e) => {
              el(e)
            }),
            ($[23] = el),
            ($[24] = c))
          : (c = $[24]),
        $[25] !== H
          ? ((g = (0, a.jsx)(B.x.ItemLeading, { variant: "status", children: (0, a.jsx)(eh, { status: H }) })),
            ($[25] = H),
            ($[26] = g))
          : (g = $[26]),
        $[27] !== et ? ((p = (0, a.jsx)(B.x.ItemLabel, { children: et })), ($[27] = et), ($[28] = p)) : (p = $[28]),
        $[29] !== en
          ? ((x =
              null != en &&
              (0, a.jsx)(B.x.ItemMeta, { className: "select-none", children: (0, a.jsx)(w.X, { status: en }) })),
            ($[29] = en),
            ($[30] = x))
          : (x = $[30]),
        $[31] !== N ||
        $[32] !== E ||
        $[33] !== z ||
        $[34] !== c ||
        $[35] !== g ||
        $[36] !== p ||
        $[37] !== x ||
        $[38] !== Z
          ? ((y = (0, a.jsx)(O.U, {
              children: (0, a.jsx)(B.x.Item, {
                interactive: !0,
                children: (0, a.jsxs)(ef, {
                  conversationId: N,
                  hostId: E,
                  reviewUrl: z,
                  url: Z,
                  onClick: c,
                  children: [g, p, x],
                }),
              }),
            })),
            ($[31] = N),
            ($[32] = E),
            ($[33] = z),
            ($[34] = c),
            ($[35] = g),
            ($[36] = p),
            ($[37] = x),
            ($[38] = Z),
            ($[39] = y))
          : (y = $[39]),
        $[40] !== W || $[41] !== el
          ? ((j =
              null != W
                ? (0, a.jsx)(m.ms.Item, {
                    LeftIcon: v.Wq_,
                    onClick: (e) => {
                      el(e)
                    },
                    children: (0, a.jsx)(o.A, { id: "gitlabMergeRequest.view", defaultMessage: "View merge request" }),
                  })
                : null),
            ($[40] = W),
            ($[41] = el),
            ($[42] = j))
          : (j = $[42]),
        $[43] !== F
          ? ((_ =
              F &&
              (0, a.jsx)(m.ms.Item, {
                LeftIcon: v.JJf,
                onSelect: () => void F(),
                children: (0, a.jsx)(o.A, { ...ey.codeChanges }),
              })),
            ($[43] = F),
            ($[44] = _))
          : (_ = $[44]),
        $[45] !== ea || $[46] !== H || $[47] !== en
          ? ((S =
              null != ea && null != H && "merged" !== en
                ? (0, a.jsx)(eg, { pullRequestStatus: H, children: (0, a.jsx)(V, { ...ea, placement: "status-menu" }) })
                : null),
            ($[45] = ea),
            ($[46] = H),
            ($[47] = en),
            ($[48] = S))
          : (S = $[48]),
        $[49] !== ea || $[50] !== en
          ? ((A = null != ea && "open" === en ? (0, a.jsx)(V, { ...ea, placement: "merge-menu" }) : null),
            ($[49] = ea),
            ($[50] = en),
            ($[51] = A))
          : (A = $[51]),
        $[52] === Symbol.for("react.memo_cache_sentinel")
          ? ((q = (0, a.jsx)(o.A, {
              id: "codex.localConversation.gitSummary.addPullRequestToChat",
              defaultMessage: "Add to chat",
            })),
            ($[52] = q))
          : (q = $[52]),
        $[53] !== er
          ? ((k = (0, a.jsx)(m.ms.Item, { LeftIcon: v.avw, onSelect: er, children: q })), ($[53] = er), ($[54] = k))
          : (k = $[54]),
        $[55] === Symbol.for("react.memo_cache_sentinel")
          ? ((C = (0, a.jsx)(o.A, { id: "gitlabMergeRequest.open", defaultMessage: "Open merge request on GitLab" })),
            ($[55] = C))
          : (C = $[55]),
        $[56] !== N || $[57] !== E || $[58] !== Z
          ? ((P = (0, a.jsx)(m.ms.Item, {
              asChild: !0,
              children: (0, a.jsx)(h.G, {
                conversationId: N,
                contextMenuInitiator: "side_panel_menu",
                href: Z,
                initiator: "pull_request_link",
                originHostId: E,
                children: C,
              }),
            })),
            ($[56] = N),
            ($[57] = E),
            ($[58] = Z),
            ($[59] = P))
          : (P = $[59]),
        $[60] !== K
          ? ((T = null == K ? null : (0, a.jsx)(L.d, { kind: "pull-request", onRemove: K })), ($[60] = K), ($[61] = T))
          : (T = $[61]),
        $[62] !== j ||
        $[63] !== _ ||
        $[64] !== S ||
        $[65] !== A ||
        $[66] !== k ||
        $[67] !== P ||
        $[68] !== T ||
        $[69] !== y
          ? ((D = (0, a.jsxs)(Q, {
              openOnHover: !0,
              contentWidth: "menu",
              getPlacement: U.J,
              triggerButton: y,
              children: [j, _, S, A, k, P, T],
            })),
            ($[62] = j),
            ($[63] = _),
            ($[64] = S),
            ($[65] = A),
            ($[66] = k),
            ($[67] = P),
            ($[68] = T),
            ($[69] = y),
            ($[70] = D))
          : (D = $[70]),
        D
      )
    }
    function ef(e) {
      let t,
        n,
        i,
        o,
        u,
        d,
        m,
        g,
        f,
        v = (0, r.c)(20)
      ;(v[0] !== e
        ? (({ conversationId: n, hostId: i, reviewUrl: o, url: u, ...t } = e),
          (v[0] = e),
          (v[1] = t),
          (v[2] = n),
          (v[3] = i),
          (v[4] = o),
          (v[5] = u))
        : ((t = v[1]), (n = v[2]), (i = v[3]), (o = v[4]), (u = v[5])),
        v[6] === Symbol.for("react.memo_cache_sentinel") ? ((d = { name: "browser.in-app" }), (v[6] = d)) : (d = v[6]))
      let x = (0, l._U)(c.G, d).isCapable,
        y = (0, s.useId)(),
        b = null == o ? void 0 : y
      ;(v[7] !== y || v[8] !== o
        ? ((m =
            null != o && (0, a.jsx)("span", { hidden: !0, id: y, children: (0, a.jsx)(C.Y, { url: o, label: !0 }) })),
          (v[7] = y),
          (v[8] = o),
          (v[9] = m))
        : (m = v[9]),
        v[10] !== t || v[11] !== b || v[12] !== m
          ? ((g = (0, a.jsxs)(B.x.ItemTrigger, { ...t, "aria-describedby": b, children: [t.children, m] })),
            (v[10] = t),
            (v[11] = b),
            (v[12] = m),
            (v[13] = g))
          : (g = v[13]))
      let j = g
      return null != n && (0, p.$j)({ href: u })
        ? (v[14] !== j || v[15] !== n || v[16] !== i || v[17] !== x || v[18] !== u
            ? ((f = (0, a.jsx)(h.S, {
                conversationId: n,
                hostId: i,
                href: u,
                initiator: "side_panel_menu",
                isBrowserEnabled: x,
                children: j,
              })),
              (v[14] = j),
              (v[15] = n),
              (v[16] = i),
              (v[17] = x),
              (v[18] = u),
              (v[19] = f))
            : (f = v[19]),
          f)
        : j
    }
    function ev(e) {
      let t,
        n,
        l,
        s = (0, r.c)(14),
        { pullRequestStatus: i } = e,
        u = (0, x.wv)()
      s[0] !== i.details || s[1] !== i.mergedAt
        ? ((t = i.mergedAt ?? i.details?.activityItems.find(ex)?.createdAt ?? i.details?.boardItem?.updatedAt),
          (s[0] = i.details),
          (s[1] = i.mergedAt),
          (s[2] = t))
        : (t = s[2])
      let c = t
      if ("merged" === i.state && null != c) {
        let e, t
        s[3] !== c || s[4] !== u ? ((e = (0, g.w)(c, u)), (s[3] = c), (s[4] = u), (s[5] = e)) : (e = s[5])
        let { unit: n, value: r } = e
        return (
          s[6] !== n || s[7] !== r
            ? ((t = (0, a.jsx)(o.A, {
                id: "codex.localConversation.gitSummary.pullRequestMergedRelativeTime",
                defaultMessage:
                  "{unit, select, minute {Merged {value}m ago} hour {Merged {value}h ago} day {Merged {value}d ago} week {Merged {value}w ago} month {Merged {value}mo ago} year {Merged {value}y ago} other {Merged}}",
                values: { unit: n, value: r },
              })),
              (s[6] = n),
              (s[7] = r),
              (s[8] = t))
            : (t = s[8]),
          t
        )
      }
      let d = "open" === i.state && i.isDraft ? "draft" : i.state,
        m = "open" === d ? "text-tertiary" : void 0
      return (
        s[9] !== d ? ((n = (0, a.jsx)(w.X, { status: d })), (s[9] = d), (s[10] = n)) : (n = s[10]),
        s[11] !== m || s[12] !== n
          ? ((l = (0, a.jsx)("span", { className: m, children: n })), (s[11] = m), (s[12] = n), (s[13] = l))
          : (l = s[13]),
        l
      )
    }
    function ex(e) {
      return "event" === e.type && "merged" === e.event
    }
    let ey = (0, u.YK)({
      codeChanges: { id: "codex.localConversation.gitSummary.prCodeChanges", defaultMessage: "Code changes" },
      copyLink: { id: "codex.localConversation.gitSummary.copyPullRequestLink", defaultMessage: "Copy link" },
    })
  },
  VOO2(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("VsZQ"),
      s = n("XpTL"),
      i = n("jEN2"),
      o = n("gKxp")
    n.d(
      t,
      {},
      {
        M: function (e) {
          let t,
            n,
            u = (0, r.c)(5),
            c = (0, l.A)()
          return (
            u[0] !== c ? ((t = (e) => (0, i.jf)((0, s.D)(c, e))), (u[0] = c), (u[1] = t)) : (t = u[1]),
            u[2] !== e || u[3] !== t
              ? ((n = (0, a.jsx)(o.p, { ...e, onCreate: t })), (u[2] = e), (u[3] = t), (u[4] = n))
              : (n = u[4]),
            n
          )
        },
      },
    )
  },
  Vigm(e, t, n) {
    n.d(t, { N: () => eH })
    var a = n("alUj"),
      r = n("niyd"),
      l = n("SZCv"),
      s = n.n(l),
      i = n("i5ac"),
      o = n.n(i),
      u = n("fo2r"),
      c = n("meUz"),
      d = n("G4E3"),
      m = n("VsZQ"),
      g = n("Uokk"),
      h = n("Biv6"),
      p = n("dbK8"),
      f = n("h6fL"),
      v = n("evwP"),
      x = n("N2Ld"),
      y = n("m22M"),
      b = n("M3k3"),
      j = n("Ygco"),
      I = n("OWtl"),
      w = n("qMca")
    let M = (0, u.i1)(
      I.u,
      (e, { get: t }) => (null != e && t(w.D0, e) ? (0, b.M)(t(j.Op, { conversationId: e, hostId: t(h.qX, e) })) : []),
      { isEqual: s() },
    )
    var _ = n("liTb"),
      S = n("AXK1"),
      A = n("RNul"),
      q = n("tSEg"),
      k = n("DV3c"),
      C = n("uwcW"),
      R = n("qcWZ")
    function P(e) {
      let t,
        n = (0, r.c)(14),
        { conversationId: l, hasOutputs: s, isInitialLoading: i } = e,
        o = void 0 !== i && i,
        c = (0, u.gh)(q.GD),
        { isPending: d, isError: m, isFetching: h } = (0, u._U)(R.xw, l)
      if (m) {
        let e, t, r, s, i
        return (
          n[0] !== l || n[1] !== c
            ? ((e = () => void (0, R.oh)(c, l)), (n[0] = l), (n[1] = c), (n[2] = e))
            : (e = n[2]),
          n[3] !== h
            ? ((t = h
                ? (0, a.jsx)(k.x.ItemLeading, { "aria-hidden": !0, children: (0, a.jsx)(A.y, { as: "span" }) })
                : null),
              (n[3] = h),
              (n[4] = t))
            : (t = n[4]),
          n[5] === Symbol.for("react.memo_cache_sentinel")
            ? ((r = (0, a.jsx)(k.x.ItemLabel, {
                children: (0, a.jsx)(g.A, {
                  id: "orbit.outputs.loadError",
                  defaultMessage: "Couldn\u2019t load all outputs",
                }),
              })),
              (n[5] = r))
            : (r = n[5]),
          n[6] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = (0, a.jsx)(k.x.ItemMeta, {
                children: (0, a.jsx)(g.A, { id: "orbit.outputs.retry", defaultMessage: "Try again" }),
              })),
              (n[6] = s))
            : (s = n[6]),
          n[7] !== h || n[8] !== e || n[9] !== t
            ? ((i = (0, a.jsxs)(k.x.ItemButton, {
                className: "select-none",
                disabled: h,
                onClick: e,
                children: [t, r, s],
              })),
              (n[7] = h),
              (n[8] = e),
              (n[9] = t),
              (n[10] = i))
            : (i = n[10]),
          i
        )
      }
      return s && !o
        ? null
        : (n[11] !== d || n[12] !== o
            ? ((t = (0, a.jsx)(k.x.Item, {
                className: "select-none",
                role: "status",
                tone: "muted",
                children: (0, a.jsx)(k.x.ItemLabel, {
                  children:
                    d || o
                      ? (0, a.jsx)(C.q, {
                          children: (0, a.jsx)(g.A, {
                            id: "orbit.outputs.loading",
                            defaultMessage: "Loading outputs\u2026",
                          }),
                        })
                      : (0, a.jsx)(g.A, { id: "orbit.outputs.empty", defaultMessage: "No outputs yet" }),
                }),
              })),
              (n[11] = d),
              (n[12] = o),
              (n[13] = t))
            : (t = n[13]),
          t)
    }
    var L = n("To5n"),
      U = n("Ot7V"),
      T = n("bVeK"),
      D = n("UxN3"),
      $ = n("qQgp"),
      N = n("fAUH"),
      Q = n("EjHO"),
      O = n("fiy3"),
      B = n("feds"),
      E = n("sGhZ"),
      W = n("CrJX")
    function F(e) {
      let t,
        n,
        l = (0, r.c)(9),
        { List: s, hostId: i, onOpenPullRequestSidePanel: o, outputs: u, presentation: c } = e,
        d = void 0 === s ? k.x.List : s,
        m = void 0 === c ? "summary" : c
      l[0] !== i || l[1] !== o || l[2] !== m
        ? ((t = (e) =>
            (0, a.jsx)(
              G,
              {
                hostId: i,
                onOpenPullRequestSidePanel: o,
                output: e,
                showPreview: "plain" === m,
                navigation: "navigation" === m,
              },
              (0, O.S9)(e.pullRequest),
            )),
          (l[0] = i),
          (l[1] = o),
          (l[2] = m),
          (l[3] = t))
        : (t = l[3])
      let g = t
      return (
        l[4] !== d || l[5] !== u || l[6] !== m || l[7] !== g
          ? ((n =
              "navigation" === m
                ? (0, a.jsx)(a.Fragment, { children: u.map(g) })
                : (0, a.jsx)(d, {
                    presentation: m,
                    visibleItemLimit: "summary" === m ? void 0 : 3,
                    items: u,
                    getKey: K,
                    children: g,
                  })),
            (l[4] = d),
            (l[5] = u),
            (l[6] = m),
            (l[7] = g),
            (l[8] = n))
          : (n = l[8]),
        n
      )
    }
    function K(e) {
      return (0, O.S9)(e.pullRequest)
    }
    function G(e) {
      let t,
        n,
        l,
        s,
        i,
        o,
        c,
        d = (0, r.c)(74),
        { hostId: g, onOpenPullRequestSidePanel: h, output: p, showPreview: f, navigation: v } = e,
        x = (0, u.gh)(q.GD)
      ;(d[0] !== p.pullRequest ? ((t = (0, O.QC)(p.pullRequest)), (d[0] = p.pullRequest), (d[1] = t)) : (t = d[1]),
        d[2] !== g || d[3] !== t
          ? ((n = {
              hostId: g,
              cwd: null,
              headBranch: null,
              url: t,
              operationSource: "local_conversation_git_summary",
            }),
            (d[2] = g),
            (d[3] = t),
            (d[4] = n))
          : (n = d[4]))
      let y = n
      d[5] !== y ? ((l = { ...y, includeDetails: !0 }), (d[5] = y), (d[6] = l)) : (l = d[6])
      let { data: b } = (0, u._U)(Q.w, l),
        j = (0, m.A)(),
        I = (0, L.Zp)(),
        { pullRequest: w } = p
      d[7] !== j || d[8] !== p.title || d[9] !== w || d[10] !== b?.title
        ? ((s =
            b?.title ??
            p.title ??
            j.formatMessage(
              { id: "codex.localConversation.outputs.pullRequestFallbackTitle", defaultMessage: "PR #{number}" },
              { number: w.number },
            )),
          (d[7] = j),
          (d[8] = p.title),
          (d[9] = w),
          (d[10] = b?.title),
          (d[11] = s))
        : (s = d[11])
      let M = s,
        _ = null == b && "gitlab.com" !== w.hostname
      d[12] !== g || d[13] !== I || d[14] !== h || d[15] !== w || d[16] !== x || d[17] !== y || d[18] !== M
        ? ((i = () => {
            if (null != h) {
              let { githubAccount: e } = x.get(Q.w, y)
              if (null != e)
                return void h({
                  kind: "canonical",
                  request: { provider: "github", account: e, pullRequest: w },
                  title: M,
                })
            }
            I((0, O.yR)(w), { state: { hostId: (0, N.Es)(g), hostname: w.hostname } })
          }),
          (d[12] = g),
          (d[13] = I),
          (d[14] = h),
          (d[15] = w),
          (d[16] = x),
          (d[17] = y),
          (d[18] = M),
          (d[19] = i))
        : (i = d[19])
      let S = i
      d[20] !== S || d[21] !== _ || d[22] !== w
        ? ((o = (e) => {
            _ ? (0, U.PQ)({ event: e, href: (0, O.QC)(w), initiator: "pull_request_link", openAsWebsite: !0 }) : S()
          }),
          (d[20] = S),
          (d[21] = _),
          (d[22] = w),
          (d[23] = o))
        : (o = d[23])
      let A = o
      if (v) {
        let e, t, n
        return (
          d[24] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(D.b5, { icon: { 16: T.ono, 20: T.bvY }, className: "text-tertiary" })), (d[24] = e))
            : (e = d[24]),
          d[25] !== A ? ((t = (e) => A(e)), (d[25] = A), (d[26] = t)) : (t = d[26]),
          d[27] !== t || d[28] !== M
            ? ((n = (0, a.jsx)(E.jl, { label: M, title: M, icon: e, disclosure: !0, onClick: t })),
              (d[27] = t),
              (d[28] = M),
              (d[29] = n))
            : (n = d[29]),
          n
        )
      }
      let C = b?.summary
      if (null != b) {
        let e,
          t,
          n = "local-thread" === x.value.routeKind ? x.value.conversationId : null,
          r = h ?? S
        return (
          d[30] !== b || d[31] !== C
            ? ((e =
                null == C
                  ? null
                  : (0, B.S)({
                      canMerge: C.canMerge,
                      ciStatus: C.ciStatus,
                      hasMergeConflicts: "conflicts" === C.mergeBlocker,
                      status: "open" === b.state && b.isDraft ? "draft" : b.state,
                    })),
              (d[30] = b),
              (d[31] = C),
              (d[32] = e))
            : (e = d[32]),
          d[33] !== S || d[34] !== g || d[35] !== b || d[36] !== y || d[37] !== n || d[38] !== r || d[39] !== e
            ? ((t = (0, a.jsx)(W.t, {
                conversationId: n,
                hostId: g,
                onOpenCanonicalPullRequest: S,
                onOpenPullRequestSidePanel: r,
                pullRequestStatus: b,
                repositoryTarget: null,
                statusKey: y,
                visualState: e,
              })),
              (d[33] = S),
              (d[34] = g),
              (d[35] = b),
              (d[36] = y),
              (d[37] = n),
              (d[38] = r),
              (d[39] = e),
              (d[40] = t))
            : (t = d[40]),
          t
        )
      }
      if ("gitlab.com" === w.hostname) {
        let e,
          t,
          n,
          r,
          l,
          s,
          i,
          o,
          u,
          c,
          m,
          g = `${w.owner}/${w.repository}#${w.number}`
        d[41] !== w ? ((e = (0, O.QC)(w)), (d[41] = w), (d[42] = e)) : (e = d[42])
        let h = e
        d[43] !== A ? ((t = (e) => A(e)), (d[43] = A), (d[44] = t)) : (t = d[44])
        let p = f ? "thumbnail" : "status"
        ;(d[45] === Symbol.for("react.memo_cache_sentinel") ? ((n = (0, a.jsx)(T.ono, {})), (d[45] = n)) : (n = d[45]),
          d[46] !== p
            ? ((r = (0, a.jsx)(k.x.ItemLeading, { variant: p, children: n })), (d[46] = p), (d[47] = r))
            : (r = d[47]))
        let v = f ? g : void 0
        return (
          d[48] !== v || d[49] !== M
            ? ((l = (0, a.jsx)(k.x.ItemLabel, { description: v, children: M })), (d[48] = v), (d[49] = M), (d[50] = l))
            : (l = d[50]),
          d[51] !== r || d[52] !== l || d[53] !== t || d[54] !== M
            ? ((s = (0, a.jsxs)(k.x.ItemTrigger, { "aria-label": M, onClick: t, children: [r, l] })),
              (d[51] = r),
              (d[52] = l),
              (d[53] = t),
              (d[54] = M),
              (d[55] = s))
            : (s = d[55]),
          d[56] !== j
            ? ((i = j.formatMessage({
                id: "codex.localConversation.outputs.openPullRequestInBrowser",
                defaultMessage: "Open pull request in browser",
              })),
              (d[56] = j),
              (d[57] = i))
            : (i = d[57]),
          d[58] !== h
            ? ((o = (e) => (0, U.PQ)({ event: e, href: h, initiator: "pull_request_link", openAsWebsite: !0 })),
              (d[58] = h),
              (d[59] = o))
            : (o = d[59]),
          d[60] === Symbol.for("react.memo_cache_sentinel")
            ? ((u = (0, a.jsx)($.A, { "aria-hidden": !0 })), (d[60] = u))
            : (u = d[60]),
          d[61] !== i || d[62] !== o || d[63] !== h
            ? ((c = (0, a.jsx)(k.x.ItemActions, {
                visibility: "interaction",
                children: (0, a.jsx)(k.x.ItemActionLink, {
                  label: i,
                  href: h,
                  rel: "noreferrer",
                  target: "_blank",
                  onClick: o,
                  children: u,
                }),
              })),
              (d[61] = i),
              (d[62] = o),
              (d[63] = h),
              (d[64] = c))
            : (c = d[64]),
          d[65] !== s || d[66] !== c
            ? ((m = (0, a.jsxs)(k.x.Item, { className: "select-none", interactive: !0, children: [s, c] })),
              (d[65] = s),
              (d[66] = c),
              (d[67] = m))
            : (m = d[67]),
          m
        )
      }
      let R = "local-thread" === x.value.routeKind ? x.value.conversationId : null
      return (
        d[68] !== A || d[69] !== g || d[70] !== p || d[71] !== y || d[72] !== R
          ? ((c = (0, a.jsx)(W.t, {
              kind: "reference",
              conversationId: R,
              hostId: g,
              onOpenReference: A,
              reference: p,
              repositoryTarget: null,
              statusKey: y,
              visualState: null,
            })),
            (d[68] = A),
            (d[69] = g),
            (d[70] = p),
            (d[71] = y),
            (d[72] = R),
            (d[73] = c))
          : (c = d[73]),
        c
      )
    }
    var V = n("e1xH"),
      H = n("tcAD"),
      X = n("tKel"),
      z = n("Ba78"),
      Y = n("hlkZ"),
      Z = n("aqTO"),
      J = n("i8Vs"),
      ee = n("nf3G"),
      et = n("qixt"),
      en = n("AApV"),
      ea = n("SQbA"),
      er = n("b3Qd"),
      el = n("BXfA"),
      es = n("FzwW"),
      ei = n("aQvR"),
      eo = n("bWX0"),
      eu = n("Fl4Y"),
      ec = n("ylNI"),
      ed = n("VPBa"),
      em = n("dkxK"),
      eg = n("lnSV"),
      eh = n("xGPz"),
      ep = n("SPnB"),
      ef = n("Kwur"),
      ev = n("miXB"),
      ex = n("XDdZ")
    function ey(e) {
      let t,
        n,
        l,
        s = (0, r.c)(13),
        { artifact: i, variant: o } = e,
        d = (0, u.gh)(I.u),
        m = (0, u.Ul)(ep.chatGptAuthenticatedAccountId$),
        g = (0, u.Ul)(ep.chatGptAuthenticatedUserId$)
      s[0] !== m || s[1] !== d || s[2] !== g
        ? ((t = () => {
            if (!(0, ep.MI)(d, { accountId: m, userId: g }))
              throw new DOMException("Messaging account changed", "AbortError")
          }),
          (s[0] = m),
          (s[1] = d),
          (s[2] = g),
          (s[3] = t))
        : (t = s[3])
      let h = t
      s[4] !== m || s[5] !== i || s[6] !== h || s[7] !== g
        ? ((n =
            null == m || null == g
              ? void 0
              : {
                  cacheKey: ["orbit-room-file", m, g, i.roomId],
                  resolveAsset: async (e) => {
                    h()
                    let t = await ef.Request.safeGet("/messaging/rooms/{room_id}/files/{file_id}", {
                      additionalHeaders: { [c.zBc]: m },
                      expectedErrorStatuses: [401, 403, 404],
                      retry: !1,
                      parameters: { path: { room_id: i.roomId, file_id: e } },
                    })
                    return (h(), null == t.download_url)
                      ? { kind: "permanently-deleted" }
                      : { kind: "available", ...(0, ex.o)(t.download_url, m) }
                  },
                }),
          (s[4] = m),
          (s[5] = i),
          (s[6] = h),
          (s[7] = g),
          (s[8] = n))
        : (n = s[8])
      let p = n,
        f = null == p ? "" : `file-service://${i.fileId}`
      return (
        s[9] !== p || s[10] !== f || s[11] !== o
          ? ((l = (0, a.jsx)(ev.X, { src: f, imageAssetResolver: p, variant: o })),
            (s[9] = p),
            (s[10] = f),
            (s[11] = o),
            (s[12] = l))
          : (l = s[12]),
        l
      )
    }
    var eb = n("JyQW")
    function ej() {
      let e,
        t,
        n,
        l,
        s = (0, r.c)(8),
        i = (0, m.A)()
      s[0] !== i
        ? ((e = i.formatMessage({ id: "orbit.fileAttachment.unavailable", defaultMessage: "Unavailable" })),
          (s[0] = i),
          (s[1] = e))
        : (e = s[1])
      let o = e
      return (
        s[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)(T.r$P, { "aria-hidden": !0 })), (s[2] = t))
          : (t = s[2]),
        s[3] !== o
          ? ((n = (0, a.jsx)("span", { role: "img", "aria-label": o, className: "inline-flex shrink-0", children: t })),
            (s[3] = o),
            (s[4] = n))
          : (n = s[4]),
        s[5] !== o || s[6] !== n
          ? ((l = (0, a.jsx)(eb.m, { content: o, children: n })), (s[5] = o), (s[6] = n), (s[7] = l))
          : (l = s[7]),
        l
      )
    }
    var eI = n("NnV7"),
      ew = n("vADh"),
      eM = n("GaA7"),
      e_ = n("bnxy"),
      eS = n("JQLC"),
      eA = n("DvSb")
    function eq(e) {
      let t,
        n,
        l,
        s,
        i = (0, r.c)(27),
        {
          List: o,
          artifacts: d,
          previewArtifacts: h,
          conversationTitle: p,
          getImagePreviewSrc: f,
          isEverydayWorkMode: v,
          onOpen: x,
          presentation: y,
        } = e,
        b = void 0 === o ? k.x.List : o,
        j = void 0 === h ? d : h,
        I = void 0 === p ? null : p,
        w = void 0 !== v && v,
        M = void 0 === y ? "summary" : y,
        _ = (0, u.gh)(q.GD),
        S = (0, m.A)(),
        A = (0, u.Ul)(ee.$q)
      i[0] !== A
        ? ((t = null != eM.appServices.fileDrags && window.electronBridge?.startFileDrag != null && !(0, c.rsL)(A)),
          (i[0] = A),
          (i[1] = t))
        : (t = i[1])
      let C = t
      i[2] !== C || i[3] !== A
        ? ((n = (e) => {
            C && eM.appServices.fileDrags?.prepareDrag({ hostId: A.id, path: e }).catch(eP)
          }),
          (i[2] = C),
          (i[3] = A),
          (i[4] = n))
        : (n = i[4])
      let R = n,
        P = eR
      i[5] !== C || i[6] !== A
        ? ((l = (e, t) => {
            C &&
              (e.preventDefault(),
              (e.currentTarget.dataset.fileDragStarted = String(
                window.electronBridge?.startFileDrag?.({ hostId: A.id, path: t }) === !0,
              )))
          }),
          (i[5] = C),
          (i[6] = A),
          (i[7] = l))
        : (l = i[7])
      let L = l
      if (
        i[8] !== b ||
        i[9] !== d ||
        i[10] !== C ||
        i[11] !== I ||
        i[12] !== f ||
        i[13] !== L ||
        i[14] !== A ||
        i[15] !== S ||
        i[16] !== w ||
        i[17] !== x ||
        i[18] !== R ||
        i[19] !== M ||
        i[20] !== j ||
        i[21] !== _
      ) {
        let e,
          t,
          n = j.flatMap(eC)
        i[23] !== j ? ((e = new Set(j.flatMap(ek))), (i[23] = j), (i[24] = e)) : (e = i[24])
        let r = e,
          l = r.size > 0,
          o = new Map(n.map((e, t) => [e, l ? n.length - t : t + 1])),
          u = j
            .slice()
            .reverse()
            .flatMap((e) => {
              if (("file" !== e.type && "generated-image" !== e.type) || "always" !== (0, eo.$A)(e.path)) return []
              let t = (0, e_.Q0)(e.path),
                n = o.get((0, eS.sL)(e)),
                a =
                  null == n
                    ? t
                    : S.formatMessage(
                        {
                          id: "codex.localConversation.artifacts.generatedImage",
                          defaultMessage: "Generated image {imageNumber}",
                        },
                        { imageNumber: n },
                      ),
                r =
                  null == n || null == I
                    ? a
                    : S.formatMessage(
                        {
                          id: "codex.localConversation.generatedImageTabTitle",
                          defaultMessage: "{conversationTitle} - Generated image {imageNumber}",
                        },
                        { conversationTitle: I, imageNumber: n },
                      )
              return [
                {
                  artifactKey: (0, eS.sL)(e),
                  alt: a,
                  id: "generated-image" === e.type ? e.imageGenerationItemId : e.path,
                  previewSrc: null == e.source ? (f?.(e.path) ?? e.path) : e.path,
                  src: e.path,
                  tabTitle: r,
                },
              ]
            })
        i[25] !== r ? ((t = (e) => r.has(e.id)), (i[25] = r), (i[26] = t)) : (t = i[26])
        let m = u.filter(t),
          h = "plain" === M,
          p = (e) => {
            let t = h
                ? (function (e) {
                    if ("file" === e.type || "message-file" === e.type) {
                      let t = (0, eo.Zo)("file" === e.type ? e.path : e.name)
                      if (null != t)
                        return (0, a.jsx)(g.A, {
                          id: "codex.localConversation.artifacts.fileType",
                          defaultMessage: "{extension} file",
                          values: { extension: t.toUpperCase() },
                        })
                    }
                    let t = e.type
                    return ("message-file" === e.type
                      ? (t = e.mimeType.startsWith("image/") ? "image" : "file")
                      : "google-drive" === e.type
                        ? (t = e.resourceKind)
                        : "external-resource" === e.type
                          ? (t = (0, eg.mN)(e.resource.mimeType) ?? (0, eg.K5)(e.resource.url))
                          : "generated-image" === e.type
                            ? (t = "image")
                            : "appgen-app" === e.type && (t = "website"),
                    null == t && "external-resource" === e.type && null != e.resource.provider)
                      ? e.resource.provider.name
                      : (0, a.jsx)(g.A, {
                          id: "codex.localConversation.artifacts.outputType",
                          defaultMessage:
                            "{kind, select, document {Document} spreadsheet {Spreadsheet} presentation {Presentation} drive {Google Drive file} file {File} image {Image} website {Website} other {Link}}",
                          values: { kind: t },
                        })
                  })(e)
                : void 0,
              n = h ? "thumbnail" : "preview"
            switch (e.type) {
              case "message-file": {
                let r = e.mimeType.startsWith("image/"),
                  l = r && !e.isUnavailable
                return (0, a.jsx)(eT, {
                  navigation: "navigation" === M,
                  icon: r ? { 16: T.UJ6, 20: T.pYT } : { 16: T.oQS, 20: T.hXV },
                  label: e.isUnavailable
                    ? (0, a.jsxs)("span", {
                        className: "flex min-w-0 items-center gap-1.5",
                        children: [(0, a.jsx)("span", { className: "truncate", children: e.name }), (0, a.jsx)(ej, {})],
                      })
                    : e.name,
                  description: t,
                  preview: l ? (0, a.jsx)(ey, { artifact: e, variant: n }) : void 0,
                  previewIsLeading: l,
                  showPreview: h,
                  title: e.name,
                  disabled: e.isUnavailable,
                  onClick: (t) => x(e, t),
                })
              }
              case "external-resource":
                return (0, a.jsx)(eU, {
                  artifact: e,
                  navigation: "navigation" === M,
                  description: t,
                  showPreview: h,
                  onOpen: x,
                })
              case "website": {
                let n =
                  w && (0, c.hfz)(e.target)
                    ? (0, a.jsx)(g.A, {
                        id: "codex.localConversation.artifacts.localPreview",
                        defaultMessage: "Local preview",
                      })
                    : (function (e) {
                        if (!(0, eh.F)(e)) {
                          let t = (0, e_.Q0)(e)
                          return t.length > 0 ? t : e.length > 0 ? e : null
                        }
                        try {
                          let t = new URL(e)
                          return `${t.host}${"/" === t.pathname ? "" : t.pathname}${t.search}`
                        } catch {
                          return e.length > 0 ? e : null
                        }
                      })(e.target)
                return (0, a.jsx)(eT, {
                  navigation: "navigation" === M,
                  icon: { 16: T.ZEl, 20: T.cfl },
                  label:
                    n ??
                    (0, a.jsx)(g.A, { id: "codex.localConversation.artifacts.website", defaultMessage: "Web preview" }),
                  description: t,
                  showPreview: h,
                  title: e.target,
                  onClick: (t) => x(e, t),
                })
              }
              case "google-drive":
                return (0, a.jsx)(eT, {
                  navigation: "navigation" === M,
                  icon: { 16: T.oQS, 20: T.hXV },
                  label: e.title,
                  description: t,
                  preview: (0, a.jsx)(em.v, { className: "icon-leading", resourceKind: e.resourceKind }),
                  showPreview: h,
                  title: e.url,
                  onClick: (t) => x(e, t),
                })
              case "appgen-app":
                return (0, a.jsx)(eL, {
                  artifact: e,
                  description: t,
                  showPreview: h,
                  navigation: "navigation" === M,
                  onOpen: x,
                })
              case "file":
              case "generated-image": {
                let { source: r } = e,
                  l = (0, e_.Q0)(e.path),
                  s = o.get((0, eS.sL)(e)),
                  i = u.find((t) => t.artifactKey === (0, eS.sL)(e)),
                  c =
                    null == s
                      ? l
                      : (0, a.jsx)(g.A, {
                          id: "codex.localConversation.artifacts.generatedImageGeneric",
                          defaultMessage: "Generated image",
                        })
                return (0, a.jsx)(eT, {
                  navigation: "navigation" === M,
                  icon: "always" === (0, eo.$A)(e.path) ? { 16: T.UJ6, 20: T.pYT } : { 16: T.oQS, 20: T.hXV },
                  label: c,
                  description: t,
                  preview:
                    null != s || (null != r && null != i)
                      ? (0, a.jsx)(ev.X, {
                          conversationId: r?.conversationId,
                          hostId: r?.hostId ?? A.id,
                          src: null == r ? (f?.(e.path) ?? e.path) : e.path,
                          variant: n,
                        })
                      : (0, a.jsx)(k.x.ItemLeading, {
                          variant: n,
                          children: (0, a.jsx)(es.y, {
                            getImagePreviewSrc: f,
                            iconClassName: h ? "icon-leading" : "icon-sm",
                            imageClassName: "size-full border border-default",
                            path: e.path,
                          }),
                        }),
                  previewIsLeading: !0,
                  "aria-label": null == s ? void 0 : i?.alt,
                  draggable: C,
                  title: null == s ? e.path : void 0,
                  onClick: (t) => {
                    let n = "true" === t.currentTarget.dataset.fileDragStarted
                    ;((t.currentTarget.dataset.fileDragStarted = "false"),
                      n ||
                        (null != i &&
                          (0, ec.openImagePreview)(
                            _,
                            {
                              alt: i.alt,
                              attachmentSrc: e.path,
                              downloadSrc: i.previewSrc,
                              generatedImages: "generated-image" === e.type && null == r ? m : void 0,
                              imageSourceContext: r,
                              sourceConversationId: r?.conversationId,
                              imageSource: "generated-image" === e.type ? "generated" : void 0,
                              initialImageId: "generated-image" === e.type ? i.id : void 0,
                              referrerPolicy: "no-referrer",
                              src: i.previewSrc,
                              title: i.tabTitle,
                            },
                            {
                              durableIdentity:
                                "generated-image" === e.type
                                  ? { imageItemId: e.imageGenerationItemId, source: "generated-image" }
                                  : (0, ed.$m)(r?.hostId ?? A.id, e.path),
                            },
                          )) ||
                        x(e, t))
                  },
                  onDragStart: (t) => {
                    L(t, e.path)
                  },
                  onKeyDown: P,
                  onPointerDown: (t) => {
                    ;(P(t), R(e.path))
                  },
                  onPointerEnter: () => {
                    R(e.path)
                  },
                })
              }
            }
          }
        ;((s =
          "navigation" === M
            ? d.map((e) => (0, a.jsx)(en.Fragment, { children: p(e) }, (0, eS.sL)(e)))
            : (0, a.jsx)(b, {
                presentation: M,
                visibleItemLimit: "summary" === M ? void 0 : 3,
                items: d,
                getKey: eS.sL,
                listClassName: "-mx-2 max-h-[28rem] overflow-y-auto px-2",
                empty: (0, a.jsx)(k.x.Item, {
                  tone: "muted",
                  children: (0, a.jsx)(k.x.ItemLabel, {
                    children: (0, a.jsx)(g.A, {
                      id: "codex.localConversation.artifacts.empty",
                      defaultMessage: "No artifacts yet",
                    }),
                  }),
                }),
                children: p,
              })),
          (i[8] = b),
          (i[9] = d),
          (i[10] = C),
          (i[11] = I),
          (i[12] = f),
          (i[13] = L),
          (i[14] = A),
          (i[15] = S),
          (i[16] = w),
          (i[17] = x),
          (i[18] = R),
          (i[19] = M),
          (i[20] = j),
          (i[21] = _),
          (i[22] = s))
      } else s = i[22]
      return s
    }
    function ek(e) {
      return "generated-image" === e.type ? [e.imageGenerationItemId] : []
    }
    function eC(e) {
      return "generated-image" === e.type || ("file" === e.type && (0, eS.aS)(e.path)) ? [(0, eS.sL)(e)] : []
    }
    function eR(e) {
      e.currentTarget.dataset.fileDragStarted = "false"
    }
    function eP() {}
    function eL(e) {
      let t,
        n,
        l,
        s,
        i,
        o,
        c,
        d,
        m,
        g = (0, r.c)(27),
        { artifact: h, description: p, showPreview: f, navigation: v, onOpen: x } = e,
        { data: y } = (0, u._U)(null == h.url ? ea.ry : null, h.projectId) ?? {}
      ;(g[0] !== h || g[1] !== v || g[2] !== y?.current_live_url || g[3] !== y?.title
        ? ((n = (0, el.A)(h, y?.current_live_url)),
          (t = eT),
          (l = v),
          g[9] === Symbol.for("react.memo_cache_sentinel") ? ((s = { 16: T.ZEl, 20: T.cfl }), (g[9] = s)) : (s = g[9]),
          (i = h.title ?? y?.title ?? (null == n ? null : ((0, er.Go)(n.url) ?? n.url))),
          (g[0] = h),
          (g[1] = v),
          (g[2] = y?.current_live_url),
          (g[3] = y?.title),
          (g[4] = t),
          (g[5] = n),
          (g[6] = l),
          (g[7] = s),
          (g[8] = i))
        : ((t = g[4]), (n = g[5]), (l = g[6]), (s = g[7]), (i = g[8])),
        g[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, a.jsx)(eu.A, { className: "icon-leading" })), (g[10] = o))
          : (o = g[10]),
        g[11] !== n
          ? ((c =
              null == n
                ? null
                : (0, a.jsx)(a.Fragment, {
                    children: (0, a.jsx)(k.x.ItemMeta, {
                      visibility: "interaction",
                      children: (0, a.jsx)(ei.g, { size: "secondary", href: n.url }),
                    }),
                  })),
            (g[11] = n),
            (g[12] = c))
          : (c = g[12]))
      let b = null == n,
        j = n?.url
      return (
        g[13] !== n || g[14] !== x
          ? ((d = (e) => {
              null != n && x(n, e)
            }),
            (g[13] = n),
            (g[14] = x),
            (g[15] = d))
          : (d = g[15]),
        g[16] !== t ||
        g[17] !== p ||
        g[18] !== f ||
        g[19] !== l ||
        g[20] !== s ||
        g[21] !== i ||
        g[22] !== c ||
        g[23] !== b ||
        g[24] !== j ||
        g[25] !== d
          ? ((m = (0, a.jsx)(t, {
              navigation: l,
              icon: s,
              label: i,
              description: p,
              preview: o,
              showPreview: f,
              trailing: c,
              disabled: b,
              title: j,
              onClick: d,
            })),
            (g[16] = t),
            (g[17] = p),
            (g[18] = f),
            (g[19] = l),
            (g[20] = s),
            (g[21] = i),
            (g[22] = c),
            (g[23] = b),
            (g[24] = j),
            (g[25] = d),
            (g[26] = m))
          : (m = g[26]),
        m
      )
    }
    function eU(e) {
      let t,
        n,
        l,
        s,
        i,
        o,
        c,
        h = (0, r.c)(29),
        { artifact: p, navigation: f, description: v, showPreview: x, onOpen: y } = e,
        b = (0, m.A)()
      h[0] !== p.resource.url ? ((t = (0, d.I0)(p.resource.url)), (h[0] = p.resource.url), (h[1] = t)) : (t = h[1])
      let j = t,
        I = (0, u._U)(X.qF, j),
        w = (0, ew.Y)(I)
      h[2] !== p.resource.title || h[3] !== b || h[4] !== I || h[5] !== j?.kind
        ? ((n = j?.kind === "page" ? (0, z.LV)(I, b) : p.resource.title),
          (h[2] = p.resource.title),
          (h[3] = b),
          (h[4] = I),
          (h[5] = j?.kind),
          (h[6] = n))
        : (n = h[6])
      let M = n
      ;(h[7] !== w ? ((l = w ?? { 16: T.oQS, 20: T.hXV }), (h[7] = w), (h[8] = l)) : (l = h[8]),
        h[9] !== v || h[10] !== w || h[11] !== x
          ? ((s = null != w && x ? (0, a.jsx)(g.A, { ...eI.cl.dashboardType }) : v),
            (h[9] = v),
            (h[10] = w),
            (h[11] = x),
            (h[12] = s))
          : (s = h[12]))
      let _ = x ? "icon-leading" : "icon-sm"
      return (
        h[13] !== p.resource || h[14] !== _
          ? ((i = (0, a.jsx)(eA.b, { className: _, resource: p.resource })),
            (h[13] = p.resource),
            (h[14] = _),
            (h[15] = i))
          : (i = h[15]),
        h[16] !== p || h[17] !== y || h[18] !== M
          ? ((o = (e) => y({ ...p, resource: { ...p.resource, title: M } }, e)),
            (h[16] = p),
            (h[17] = y),
            (h[18] = M),
            (h[19] = o))
          : (o = h[19]),
        h[20] !== p.resource.url ||
        h[21] !== f ||
        h[22] !== x ||
        h[23] !== l ||
        h[24] !== s ||
        h[25] !== i ||
        h[26] !== o ||
        h[27] !== M
          ? ((c = (0, a.jsx)(eT, {
              navigation: f,
              icon: l,
              label: M,
              description: s,
              preview: i,
              showPreview: x,
              title: p.resource.url,
              onClick: o,
            })),
            (h[20] = p.resource.url),
            (h[21] = f),
            (h[22] = x),
            (h[23] = l),
            (h[24] = s),
            (h[25] = i),
            (h[26] = o),
            (h[27] = M),
            (h[28] = c))
          : (c = h[28]),
        c
      )
    }
    function eT(e) {
      let t,
        n,
        l,
        s,
        i,
        o,
        u,
        c,
        d,
        m,
        g,
        h,
        p = (0, r.c)(29)
      p[0] !== e
        ? (({
            navigation: s,
            icon: n,
            label: l,
            description: t,
            preview: i,
            previewIsLeading: u,
            showPreview: c,
            trailing: d,
            ...o
          } = e),
          (p[0] = e),
          (p[1] = t),
          (p[2] = n),
          (p[3] = l),
          (p[4] = s),
          (p[5] = i),
          (p[6] = o),
          (p[7] = u),
          (p[8] = c),
          (p[9] = d))
        : ((t = p[1]), (n = p[2]), (l = p[3]), (s = p[4]), (i = p[5]), (o = p[6]), (u = p[7]), (c = p[8]), (d = p[9]))
      let f = void 0 !== u && u,
        v = void 0 !== c && c
      if (s) {
        let e, t
        return (
          p[10] !== n
            ? ((e = (0, a.jsx)(D.b5, { icon: n, className: "text-tertiary" })), (p[10] = n), (p[11] = e))
            : (e = p[11]),
          p[12] !== l || p[13] !== o || p[14] !== e
            ? ((t = (0, a.jsx)(E.jl, { ...o, icon: e, label: l, disclosure: !0 })),
              (p[12] = l),
              (p[13] = o),
              (p[14] = e),
              (p[15] = t))
            : (t = p[15]),
          t
        )
      }
      let x = "glyph"
      return (
        v ? (x = "thumbnail") : null == i && (x = "custom"),
        p[16] !== n || p[17] !== x || p[18] !== i || p[19] !== f
          ? ((m = f
              ? i
              : (0, a.jsx)(k.x.ItemLeading, {
                  variant: x,
                  children: i ?? (0, a.jsx)(D.b5, { className: "text-tertiary", icon: n, size: "secondary" }),
                })),
            (p[16] = n),
            (p[17] = x),
            (p[18] = i),
            (p[19] = f),
            (p[20] = m))
          : (m = p[20]),
        p[21] !== t || p[22] !== l
          ? ((g = (0, a.jsx)(k.x.ItemLabel, { description: t, children: l })), (p[21] = t), (p[22] = l), (p[23] = g))
          : (g = p[23]),
        p[24] !== o || p[25] !== m || p[26] !== g || p[27] !== d
          ? ((h = (0, a.jsxs)(k.x.ItemButton, { ...o, children: [m, g, d] })),
            (p[24] = o),
            (p[25] = m),
            (p[26] = g),
            (p[27] = d),
            (p[28] = h))
          : (h = p[28]),
        h
      )
    }
    var eD = n("aUQk"),
      e$ = n("wEsY"),
      eN = n("VOO2"),
      eQ = n("iRMi"),
      eO = n("ChYf"),
      eB = n("uk1V"),
      eE = n("B09n"),
      eW = n("uqg3"),
      eF = n("ndjw")
    function eK(e, t, a) {
      let r = null == t.source ? e.get(ee.$q) : e.get(eF.fm, t.source.hostId),
        l = t.source?.hostId ?? r.id
      switch (t.type) {
        case "message-file":
          Promise.all([n.e(490057), n.e(434505), n.e(150734), n.e(6085), n.e(638099)])
            .then(() => n("YyG6"))
            .then(({ openOrbitFile: n }) => n(e, l, t))
          return
        case "external-resource":
          if ((0, eW.openSpacePageResource)(e, t.resource)) return
          ;(0, U.PQ)({ event: a, href: t.resource.url, originHostId: l, initiator: t.resource.openInitiator })
          return
        case "appgen-app":
          if (
            null == t.url ||
            (0, eB.oY)(
              e,
              { ...t, url: t.url },
              a,
              !0,
              void 0,
              "split",
              void 0,
              eQ.CodexAppgenInteractionSource.CODEX_APPGEN_INTERACTION_SOURCE_RESPONSE_CARD,
            )
          )
            return
          ;(0, U.PQ)({ event: a, href: t.url, originHostId: l, initiator: "mcp_app_resource" })
          return
        case "google-drive":
          ;(0, U.PQ)({ event: a, href: t.url, originHostId: l, initiator: "mcp_app_resource" })
          return
        case "website": {
          let e = (0, eh.r)(t.target)
          if (null != e) return void (0, U.PQ)({ event: a, href: t.target, originHostId: l, initiator: e })
        }
      }
      let { cwd: s } = e.get(Z.XU)
      ;(0, eE.openWorkspaceFile)({
        scope: e,
        conversationId: t.source?.conversationId,
        path: "website" === t.type ? t.target : t.path,
        cwd: null != t.source || null == s ? null : (0, c.DIv)(s),
        browserEnabled: e.get(eO.G, { name: "browser.in-app" }).isCapable,
        hostConfig: r.id === l ? r : void 0,
        hostId: l,
        openInSidePanel: "website" !== t.type,
        activatePresentationAnnotationOnboarding: "website" !== t.type,
      })
    }
    let eG = (0, u.i1)(
        I.u,
        (e, { get: t }) =>
          new Set(
            e.filter((e) => {
              let n = t(Y.m4, e)
              if (null != n) return null != n.deleted_at || !1 === n.access.can_read
              let { error: a } = t(Y.VB, e, { enabled: !1 })
              return (0, H.Mu)(a)
            }),
          ),
        { isEqual: s() },
      ),
      eV = (0, u.i1)(I.u, (e, { get: t }) => new Map(e.map((e) => [e, t(X.qF, { kind: "page", id: e })])), {
        isEqual: s(),
      })
    function eH(e) {
      let t,
        n,
        l,
        s,
        i,
        b,
        j,
        I,
        w,
        A,
        C,
        L,
        U,
        T,
        D,
        $ = (0, r.c)(99),
        {
          List: N,
          forceShowArtifacts: Q,
          isInitialLoading: B,
          isVisible: E,
          onOpenPullRequestSidePanel: W,
          presentation: K,
          renderCloudAeonSummary: G,
          searchQuery: H,
          showCollapsedCount: X,
        } = e,
        Y = void 0 === N ? k.x.List : N,
        en = void 0 !== B && B,
        ea = void 0 === K ? "summary" : K,
        er = void 0 === H ? "" : H,
        el = void 0 === X || X,
        es = (0, u.gh)(q.GD),
        ei = (0, m.A)(),
        eo = "local-thread" === es.value.routeKind ? es.value.conversationId : null,
        eu = (0, u._U)(h.EL, eo),
        ec = (0, u._U)(h.W3, eo),
        ed = (0, u._U)(S.v, eo),
        em = (0, u.Ul)(Z.XU),
        eg = (0, u._U)(y.Qu, eo),
        eh = (0, u.Ul)(ee.$q),
        ep = (0, u.Ul)(ee.threadHostId$),
        ef = (0, f.As)()
      $[0] !== eh.id ? ((t = { hostId: eh.id }), ($[0] = eh.id), ($[1] = t)) : (t = $[1])
      let ev = (0, x.H)(t)
      $[2] !== eo || $[3] !== eh.id
        ? ((n = { conversationId: eo, hostId: eh.id }), ($[2] = eo), ($[3] = eh.id), ($[4] = n))
        : (n = $[4])
      let ex = ev && !ef.isLoading && null != ef.userId
      $[5] !== ex ? ((l = { enabled: ex }), ($[5] = ex), ($[6] = l)) : (l = $[6])
      let ey = (0, u._U)(eD.a, n, l),
        eb = (0, u._U)(M, E ? eo : null) ?? []
      $[7] !== ed || $[8] !== es.value || $[9] !== ec
        ? ((s = (0, _.hi)(es.value) || (ed && "durable" === ec)),
          ($[7] = ed),
          ($[8] = es.value),
          ($[9] = ec),
          ($[10] = s))
        : (s = $[10])
      let ej = s,
        eI = (0, u._U)(R.P_, ej && E ? eo : null),
        ew = (0, u._U)(R.dQ, ej && E ? eo : null) ?? []
      ;($[11] !== eI || $[12] !== ey || $[13] !== ej
        ? ((i = ej ? (0, eS.Uu)([[...ey, ...eI].sort(e4)]) : ey), ($[11] = eI), ($[12] = ey), ($[13] = ej), ($[14] = i))
        : (i = $[14]),
        $[15] !== ep
          ? ((b = (e) => {
              if (
                !(0, p.C)(ep) &&
                "external-resource" === e.type &&
                "markdown_link_click" === e.resource.openInitiator
              ) {
                let t = (0, O.XT)(e.resource.url)
                return null == t || !(0, J.nv)(t.hostname)
              }
              return !0
            }),
            ($[15] = ep),
            ($[16] = b))
          : (b = $[16]))
      let eM = i.filter(b),
        e_ = ej ? ew : eb,
        eA = o()(eM.flatMap(e5), e6),
        ek = new Map(eA.map(e3)),
        eC = o()([...e_, ...eA], e2).map((e) => ({ ...e, title: e.title ?? ek.get((0, O.S9)(e.pullRequest)) ?? null })),
        eR = (0, et.r9)() === et.O$,
        eP = "projectless" !== eu && "git" === em.kind,
        eL = "summary" !== ea || (void 0 !== Q && Q) || !eP || eR,
        eU = (0, u.Ul)(V.pagesEnabled$),
        eT = new Set(eC.map(e1)),
        eQ = (0, u._U)(eG, eM.flatMap(e0)),
        eO = eM.filter((e) => {
          if ("external-resource" === e.type) {
            let t = (0, d.I0)(e.resource.url)
            if (t?.kind === "page" && eQ.has(t.id)) return !1
            let n = (0, O.XT)(e.resource.url)
            if (null != n && eT.has((0, O.S9)(n))) return !1
            if ((null != n && (0, J.nv)(n.hostname)) || (eU && t?.kind === "page")) return !0
          }
          return eL
        }),
        eB = (0, u._U)(eV, 0 === er.trim().length ? [] : eO.flatMap(eJ)),
        eE = eO.length + eC.length,
        eW = "local" === eh.kind ? e$._ : void 0
      if (ej && "summary" === ea && null != G) {
        let e, t
        $[17] !== eE || $[18] !== G ? ((e = G(eE)), ($[17] = eE), ($[18] = G), ($[19] = e)) : (e = $[19])
        let n =
          eA.length > 0 ? (0, a.jsx)(F, { List: Y, hostId: ep, outputs: eA, onOpenPullRequestSidePanel: W }) : null
        return (
          $[20] !== e || $[21] !== n
            ? ((t = (0, a.jsxs)(a.Fragment, { children: [e, n] })), ($[20] = e), ($[21] = n), ($[22] = t))
            : (t = $[22]),
          t
        )
      }
      let eF = er.trim().toLocaleLowerCase(),
        eH = eO.filter((e) => {
          let t = "external-resource" === e.type ? (0, d.I0)(e.resource.url) : null
          return (
            "external-resource" === e.type && t?.kind === "page"
              ? `${(0, z.LV)(eB.get(t.id), ei)} ${e.resource.url}`
              : (function (e, t) {
                  switch (e.type) {
                    case "message-file":
                      return e.name
                    case "file":
                    case "generated-image":
                      return "generated-image" === e.type || (0, eS.aS)(e.path)
                        ? `${t.formatMessage({ id: "codex.localConversation.artifacts.generatedImageGeneric", defaultMessage: "Generated image" })} ${e.path}`
                        : e.path
                    case "external-resource":
                      return `${e.resource.title} ${e.resource.url}`
                    case "google-drive":
                    case "appgen-app":
                      return `${e.title} ${e.url}`
                    case "website":
                      return (0, c.hfz)(e.target)
                        ? `${t.formatMessage({ id: "codex.localConversation.artifacts.localPreview", defaultMessage: "Local preview" })} ${e.target}`
                        : e.target
                  }
                })(e, ei)
          )
            .toLocaleLowerCase()
            .includes(eF)
        }),
        e7 = eC.filter((e) => {
          let { title: t, pullRequest: n } = e
          return `${t ?? ""} ${n.owner}/${n.repository}#${n.number}`.toLocaleLowerCase().includes(eF)
        }),
        e8 = "card" === ea || "plain" === ea
      ;($[23] !== Y || $[24] !== ep || $[25] !== e8 || $[26] !== e7 || $[27] !== W || $[28] !== ea
        ? ((j =
            e7.length > 0
              ? (0, a.jsx)(F, {
                  List: Y,
                  presentation: e8 ? ea : "summary",
                  hostId: ep,
                  onOpenPullRequestSidePanel: W,
                  outputs: e7,
                })
              : null),
          ($[23] = Y),
          ($[24] = ep),
          ($[25] = e8),
          ($[26] = e7),
          ($[27] = W),
          ($[28] = ea),
          ($[29] = j))
        : (j = $[29]),
        $[30] !== Y ||
        $[31] !== eg ||
        $[32] !== eW ||
        $[33] !== eR ||
        $[34] !== e8 ||
        $[35] !== eH ||
        $[36] !== ea ||
        $[37] !== es
          ? ((I =
              eH.length > 0
                ? (0, a.jsx)(eq, {
                    List: Y,
                    presentation: e8 ? ea : "summary",
                    onOpen: (e, t) => eK(es, e, t),
                    artifacts: eH,
                    conversationTitle: eg,
                    getImagePreviewSrc: eW,
                    isEverydayWorkMode: eR,
                  })
                : null),
            ($[30] = Y),
            ($[31] = eg),
            ($[32] = eW),
            ($[33] = eR),
            ($[34] = e8),
            ($[35] = eH),
            ($[36] = ea),
            ($[37] = es),
            ($[38] = I))
          : (I = $[38]),
        $[39] !== j || $[40] !== I
          ? ((w = (0, a.jsxs)(a.Fragment, { children: [j, I] })), ($[39] = j), ($[40] = I), ($[41] = w))
          : (w = $[41]))
      let e9 = w
      if ("list" === ea) {
        let e
        return (
          $[42] !== eH.length || $[43] !== e7.length || $[44] !== e9
            ? ((e =
                eH.length + e7.length > 0
                  ? e9
                  : (0, a.jsx)(v.W, {
                      children: (0, a.jsx)(g.A, {
                        id: "codex.localConversation.outputs.noMatches",
                        defaultMessage: "No outputs found",
                      }),
                    })),
              ($[42] = eH.length),
              ($[43] = e7.length),
              ($[44] = e9),
              ($[45] = e))
            : (e = $[45]),
          e
        )
      }
      if (0 === eE && (!eL || e8 || "profile" === ea)) return null
      $[46] === Symbol.for("react.memo_cache_sentinel")
        ? ((A = (0, a.jsx)(g.A, { id: "codex.localConversation.outputs.title.v2", defaultMessage: "Outputs" })),
          ($[46] = A))
        : (A = $[46])
      let te = A
      if ("card" === ea) {
        let e
        ;($[47] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(g.A, {
              id: "codex.localConversation.outputs.recentFiles",
              defaultMessage: "Recent files",
            })),
            ($[47] = e))
          : (e = $[47]),
          (te = e))
      }
      if ("profile" === ea) {
        let e, t, n, r, l, s
        $[48] !== eH || $[49] !== e7
          ? ((e = [...e7.map(eZ), ...eH.map(eY)]), ($[48] = eH), ($[49] = e7), ($[50] = e))
          : (e = $[50])
        let i = e
        $[51] !== eo || $[52] !== ej || $[53] !== en || $[54] !== eE
          ? ((t =
              ej && null != eo
                ? (0, a.jsx)(P, { conversationId: eo, hasOutputs: eE > 0, isInitialLoading: en })
                : null),
            ($[51] = eo),
            ($[52] = ej),
            ($[53] = en),
            ($[54] = eE),
            ($[55] = t))
          : (t = $[55])
        let o = en ? "hidden" : "contents",
          u = en || void 0
        return (
          $[56] !== eg || $[57] !== eW || $[58] !== ep || $[59] !== eR || $[60] !== eH || $[61] !== W || $[62] !== es
            ? ((n = (e) =>
                "pull-request" === e.kind
                  ? (0, a.jsx)(F, {
                      presentation: "summary",
                      hostId: ep,
                      onOpenPullRequestSidePanel: W,
                      outputs: [e.output],
                    })
                  : (0, a.jsx)(eq, {
                      presentation: "summary",
                      artifacts: [e.output],
                      previewArtifacts: eH,
                      conversationTitle: eg,
                      getImagePreviewSrc: eW,
                      isEverydayWorkMode: eR,
                      onOpen: (e, t) => eK(es, e, t),
                    })),
              ($[56] = eg),
              ($[57] = eW),
              ($[58] = ep),
              ($[59] = eR),
              ($[60] = eH),
              ($[61] = W),
              ($[62] = es),
              ($[63] = n))
            : (n = $[63]),
          $[64] !== Y || $[65] !== i || $[66] !== n
            ? ((r = (0, a.jsx)(Y, {
                items: i,
                visibleItemLimit: 3,
                visibleItemIncrement: 3,
                preserveExpandedOrder: !0,
                getNewItemPosition: ez,
                getKey: eX,
                children: n,
              })),
              ($[64] = Y),
              ($[65] = i),
              ($[66] = n),
              ($[67] = r))
            : (r = $[67]),
          $[68] !== en || $[69] !== o || $[70] !== u || $[71] !== r
            ? ((l = (0, a.jsx)("div", { className: o, inert: en, "aria-hidden": u, children: r })),
              ($[68] = en),
              ($[69] = o),
              ($[70] = u),
              ($[71] = r),
              ($[72] = l))
            : (l = $[72]),
          $[73] !== t || $[74] !== l || $[75] !== te
            ? ((s = (0, a.jsxs)(k.x.Section, {
                sectionKey: "artifacts",
                analyticsControl: "outputs_disclosure",
                divider: !1,
                mode: "accordion",
                headingLevel: 3,
                landmark: !1,
                title: te,
                children: [t, l],
              })),
              ($[73] = t),
              ($[74] = l),
              ($[75] = te),
              ($[76] = s))
            : (s = $[76]),
          s
        )
      }
      let tt = "summary" === ea ? "accordion" : ea
      return (
        $[77] !== eL
          ? ((C = eL ? (0, a.jsx)(k.x.SectionActions, { children: (0, a.jsx)(eN.M, { variant: "icon" }) }) : null),
            ($[77] = eL),
            ($[78] = C))
          : (C = $[78]),
        $[79] !== eE || $[80] !== el
          ? ((L = el ? (0, a.jsx)(k.x.SectionCount, { count: eE }) : void 0), ($[79] = eE), ($[80] = el), ($[81] = L))
          : (L = $[81]),
        $[82] !== eE || $[83] !== eF || $[84] !== eL
          ? ((U = eL && 0 === eF.length && 0 === eE ? (0, a.jsx)(eN.M, { variant: "row" }) : null),
            ($[82] = eE),
            ($[83] = eF),
            ($[84] = eL),
            ($[85] = U))
          : (U = $[85]),
        $[86] !== e8 || $[87] !== eH.length || $[88] !== e7.length || $[89] !== e9 || $[90] !== eF
          ? ((T =
              e8 && eF.length > 0 && eH.length + e7.length === 0
                ? (0, a.jsx)(v.W, {
                    children: (0, a.jsx)(g.A, {
                      id: "codex.localConversation.outputs.noMatches",
                      defaultMessage: "No outputs found",
                    }),
                  })
                : e9),
            ($[86] = e8),
            ($[87] = eH.length),
            ($[88] = e7.length),
            ($[89] = e9),
            ($[90] = eF),
            ($[91] = T))
          : (T = $[91]),
        $[92] !== tt || $[93] !== C || $[94] !== L || $[95] !== U || $[96] !== T || $[97] !== te
          ? ((D = (0, a.jsxs)(k.x.Section, {
              sectionKey: "artifacts",
              analyticsControl: "outputs_disclosure",
              mode: tt,
              after: C,
              title: te,
              titleSuffix: L,
              children: [U, T],
            })),
            ($[92] = tt),
            ($[93] = C),
            ($[94] = L),
            ($[95] = U),
            ($[96] = T),
            ($[97] = te),
            ($[98] = D))
          : (D = $[98]),
        D
      )
    }
    function eX(e) {
      return "pull-request" === e.kind ? (0, O.S9)(e.output.pullRequest) : (0, eS.sL)(e.output)
    }
    function ez(e) {
      return "pull-request" === e.kind ? "start" : "end"
    }
    function eY(e) {
      return { kind: "artifact", output: e }
    }
    function eZ(e) {
      return { kind: "pull-request", output: e }
    }
    function eJ(e) {
      let t = "external-resource" === e.type ? (0, d.I0)(e.resource.url) : null
      return t?.kind === "page" ? [t.id] : []
    }
    function e0(e) {
      let t = "external-resource" === e.type ? (0, d.I0)(e.resource.url) : null
      return t?.kind === "page" ? [t.id] : []
    }
    function e1(e) {
      let { pullRequest: t } = e
      return (0, O.S9)(t)
    }
    function e2(e) {
      return (0, O.S9)(e.pullRequest)
    }
    function e3(e) {
      let { pullRequest: t, title: n } = e
      return [(0, O.S9)(t), n]
    }
    function e6(e) {
      return (0, O.S9)(e.pullRequest)
    }
    function e5(e) {
      if ("external-resource" !== e.type || "markdown_link_click" !== e.resource.openInitiator) return []
      let t = (0, O.XT)(e.resource.url)
      return null != t && (0, J.nv)(t.hostname) ? [{ pullRequest: t, title: e.resource.title }] : []
    }
    function e4(e, t) {
      return (t.producedAtMs ?? 0) - (e.producedAtMs ?? 0)
    }
  },
  NRHd(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("N1y6"),
      s = n("wBBm"),
      i = n("fo2r"),
      o = n("H5Qk"),
      u = n("Uokk"),
      c = n("MrQ5"),
      d = n("bVeK"),
      m = n("SGsN"),
      g = n("OWtl")
    let h = (0, o.YK)({
      workspace: {
        id: "taskAttachment.worktreeArchiveWorkspace",
        defaultMessage: "Remove this worktree from your projects before archiving it",
      },
      "in-use": {
        id: "taskAttachment.worktreeArchiveInUseToast",
        defaultMessage: "Another chat is using this worktree.",
      },
      owner: { id: "taskAttachment.worktreeArchiveOwner", defaultMessage: "This chat does not own this worktree" },
    })
    n.d(
      t,
      {},
      {
        d: function (e) {
          let t,
            n,
            o,
            p,
            f,
            v,
            x,
            y = (0, r.c)(23),
            { disabled: b, kind: j, onRemove: I, worktree: w } = e,
            M = (0, i.gh)(g.u),
            _ = w?.hostId,
            S = w?.root
          y[0] !== _ || y[1] !== S
            ? ((t = { mutationKey: ["archive-thread-worktree", _, S], exact: !0 }), (y[0] = _), (y[1] = S), (y[2] = t))
            : (t = y[2])
          let A = t,
            q = (0, l.l)(A, M.queryClient) > 0
          y[3] !== I ? ((n = async () => I()), (y[3] = I), (y[4] = n)) : (n = y[4])
          let { isPending: k, mutate: C } = (0, s.n)(
              {
                mutationKey: null == w ? void 0 : A.mutationKey,
                mutationFn: n,
                onSuccess: (e) => {
                  e && P(e)
                },
                onError: () => P(),
              },
              M.queryClient,
            ),
            R = k || q
          function P(e) {
            let t = M.get(m.Id)
            "worktree" === j
              ? t.danger(
                  (0, a.jsx)(u.A, {
                    id: "taskAttachment.worktreeArchiveFailed",
                    defaultMessage: "Could not archive worktree",
                  }),
                  {
                    description: e && (0, a.jsx)(u.A, { ...h[e] }),
                    errorAnalytics: { toastId: "taskAttachment.worktreeArchiveFailed" },
                  },
                )
              : t.danger(
                  (0, a.jsx)(u.A, {
                    id: "taskAttachment.removeFailed",
                    defaultMessage: "Could not remove chat attachment",
                  }),
                  { errorAnalytics: { toastId: "taskAttachment.removeFailed" } },
                )
          }
          y[5] !== j
            ? ((o = "pull-request" === j ? (0, a.jsx)(c.ms.Separator, { className: "first:hidden" }) : null),
              (y[5] = j),
              (y[6] = o))
            : (o = y[6])
          let L = "worktree" === j ? d.kaj : void 0,
            U = b || R
          return (
            y[7] !== A || y[8] !== C || y[9] !== M.queryClient || y[10] !== w
              ? ((p = () => {
                  ;(null != w && M.queryClient.isMutating(A) > 0) || C()
                }),
                (y[7] = A),
                (y[8] = C),
                (y[9] = M.queryClient),
                (y[10] = w),
                (y[11] = p))
              : (p = y[11]),
            y[12] !== j
              ? ((f =
                  "pull-request" === j
                    ? (0, a.jsx)(u.A, { id: "taskAttachment.removePullRequest", defaultMessage: "Remove PR from chat" })
                    : (0, a.jsx)(u.A, { id: "taskAttachment.removeWorktree", defaultMessage: "Archive worktree" })),
                (y[12] = j),
                (y[13] = f))
              : (f = y[13]),
            y[14] !== R || y[15] !== L || y[16] !== U || y[17] !== p || y[18] !== f
              ? ((v = (0, a.jsx)(c.ms.Item, {
                  LeftIcon: L,
                  tone: "danger",
                  "aria-busy": R,
                  disabled: U,
                  onSelect: p,
                  children: f,
                })),
                (y[14] = R),
                (y[15] = L),
                (y[16] = U),
                (y[17] = p),
                (y[18] = f),
                (y[19] = v))
              : (v = y[19]),
            y[20] !== v || y[21] !== o
              ? ((x = (0, a.jsxs)(a.Fragment, { children: [o, v] })), (y[20] = v), (y[21] = o), (y[22] = x))
              : (x = y[22]),
            x
          )
        },
      },
    )
  },
  gKxp(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("fo2r"),
      s = n("AApV"),
      i = n("VsZQ"),
      o = n("Uokk"),
      u = n("MrQ5"),
      c = n("bVeK"),
      d = n("UxN3"),
      m = n("HFg1"),
      g = n("igBs"),
      h = n("tSEg"),
      p = n("DV3c"),
      f = n("TUyF"),
      v = n("QyDA"),
      x = n("ZAU2")
    let y = [
      { icon: { 16: c.Wq_, 20: c.rFX }, kind: "document", label: v._.document },
      { icon: m.Q.presentation, kind: "presentation", label: v._.presentation },
      { icon: m.Q.spreadsheet, kind: "spreadsheet", label: v._.spreadsheet },
      { icon: { 16: c.q_r, 20: c.pKn }, kind: "site", label: v._.site },
    ]
    n.d(
      t,
      {},
      {
        p: function (e) {
          let t,
            n,
            m,
            b,
            j,
            I,
            w = (0, r.c)(20),
            M = (0, l.gh)(h.GD),
            _ = (0, i.A)(),
            S = (0, l.Ul)(f.U),
            A = (0, s.useRef)(!1),
            { analytics: q } = (0, s.useContext)(x.G),
            k = e.open
          w[0] !== q || w[1] !== e
            ? ((t = (t) => {
                ;(t && (0, x.X)(q, "row" === e.variant ? "create_output_row" : "create_output_plus"),
                  e.onOpenChange?.(t))
              }),
              (w[0] = q),
              (w[1] = e),
              (w[2] = t))
            : (t = w[2])
          let C = e.onInteractOutside
          return (
            w[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((n = (e) => {
                  A.current && (e.preventDefault(), (A.current = !1))
                }),
                (w[3] = n))
              : (n = w[3]),
            w[4] !== _ || w[5] !== e.variant
              ? ((m =
                  "row" === e.variant
                    ? (0, a.jsx)(p.x.ItemButton, {
                        className: "select-none",
                        interaction: "foreground",
                        tone: "conversation-summary",
                        children: (0, a.jsx)(p.x.ItemLabel, { children: (0, a.jsx)(o.A, { ...v._.create }) }),
                      })
                    : (0, a.jsx)(p.x.AddButton, { label: _.formatMessage(v._.create) })),
                (w[4] = _),
                (w[5] = e.variant),
                (w[6] = m))
              : (m = w[6]),
            w[7] !== S || w[8] !== M
              ? ((b =
                  null != S &&
                  (0, a.jsx)(u.ms.Item, {
                    disabled: !S,
                    leftIcon: (0, a.jsx)(d.b5, { icon: { 16: c.oQS, 20: c.hXV } }),
                    onSelect: () => {
                      A.current = (0, g.kJ)(M)
                    },
                    children: (0, a.jsx)(o.A, {
                      id: "codex.localConversation.artifacts.page",
                      defaultMessage: "Create page",
                    }),
                  })),
                (w[7] = S),
                (w[8] = M),
                (w[9] = b))
              : (b = w[9]),
            w[10] !== e
              ? ((j = y.map((t) => {
                  let { icon: n, kind: r, label: l } = t
                  return (0, a.jsx)(
                    u.ms.Item,
                    {
                      disabled: null != e.availableKinds && !e.availableKinds.includes(r),
                      leftIcon: (0, a.jsx)(d.b5, { icon: n }),
                      onSelect: () => {
                        A.current = e.onCreate(r)
                      },
                      children: (0, a.jsx)(o.A, { ...l }),
                    },
                    l.id,
                  )
                })),
                (w[10] = e),
                (w[11] = j))
              : (j = w[11]),
            w[12] !== e.children ||
            w[13] !== e.onInteractOutside ||
            w[14] !== e.open ||
            w[15] !== t ||
            w[16] !== m ||
            w[17] !== b ||
            w[18] !== j
              ? ((I = (0, a.jsxs)(u.Ab, {
                  align: "end",
                  contentWidth: "sm",
                  open: k,
                  onOpenChange: t,
                  onInteractOutside: C,
                  onCloseAutoFocus: n,
                  triggerButton: m,
                  children: [b, j, e.children],
                })),
                (w[12] = e.children),
                (w[13] = e.onInteractOutside),
                (w[14] = e.open),
                (w[15] = t),
                (w[16] = m),
                (w[17] = b),
                (w[18] = j),
                (w[19] = I))
              : (I = w[19]),
            I
          )
        },
      },
    )
  },
  QyDA(e, t, n) {
    let a = (0, n("H5Qk").YK)({
      create: { id: "codex.localConversation.artifacts.create", defaultMessage: "Create an output" },
      document: { id: "codex.localConversation.artifacts.document", defaultMessage: "Create document" },
      presentation: { id: "codex.localConversation.artifacts.presentation", defaultMessage: "Create presentation" },
      spreadsheet: { id: "codex.localConversation.artifacts.spreadsheet", defaultMessage: "Create spreadsheet" },
      site: { id: "codex.localConversation.artifacts.site", defaultMessage: "Create site" },
    })
    n.d(t, {}, { _: a })
  },
  a8tI(e, t, n) {
    n.d(
      t,
      {},
      {
        J: (e, t, n) => {
          let a = e.closest("[data-summary-panel-variant]")
          if (null != a && null != n) {
            let r = a.getBoundingClientRect()
            if (r.left >= (n + 8) * t + 6)
              return { align: "start", side: "left", sideOffset: e.getBoundingClientRect().left - r.left + 8 * t }
          }
          return { align: "end", side: "bottom" }
        },
      },
    )
  },
  gAOF(e, t, n) {
    var a = n("RqCy"),
      r = n("tSEg")
    let l = (0, a.Es)(r.GD, (e) => e.signal$(null, null)),
      s = (0, a.Q8)(r.GD, (e, t, { get: n }) => e.derived$(null, () => n(l) === t))
    n.d(t, {}, { D: l, o: s })
  },
  kIfn(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("YTSA")
    n.d(
      t,
      {},
      {
        U: function (e) {
          let t,
            n,
            s,
            i,
            o,
            u,
            c,
            d,
            m = (0, r.c)(16)
          return (
            m[0] !== e
              ? (({ onClick: t, onFocus: n, onKeyDown: s, ...i } = e),
                (m[0] = e),
                (m[1] = t),
                (m[2] = n),
                (m[3] = s),
                (m[4] = i))
              : ((t = m[1]), (n = m[2]), (s = m[3]), (i = m[4])),
            m[5] !== t
              ? ((o = (e) => {
                  ;(e.preventDefault(), t?.(e))
                }),
                (m[5] = t),
                (m[6] = o))
              : (o = m[6]),
            m[7] !== n
              ? ((u = (e) => {
                  ;(e.target === e.currentTarget && e.currentTarget.querySelector("button, a")?.focus(), n?.(e))
                }),
                (m[7] = n),
                (m[8] = u))
              : (u = m[8]),
            m[9] !== s
              ? ((c = (e) => {
                  e.target !== e.currentTarget && (0, l.O)(e.key) ? e.stopPropagation() : s?.(e)
                }),
                (m[9] = s),
                (m[10] = c))
              : (c = m[10]),
            m[11] !== i || m[12] !== o || m[13] !== u || m[14] !== c
              ? ((d = (0, a.jsx)("div", {
                  ...i,
                  role: "presentation",
                  tabIndex: -1,
                  onClick: o,
                  onFocus: u,
                  onKeyDown: c,
                })),
                (m[11] = i),
                (m[12] = o),
                (m[13] = u),
                (m[14] = c),
                (m[15] = d))
              : (d = m[15]),
            d
          )
        },
      },
    )
  },
  e2eO(e, t, n) {
    let a = (0, n("xvF4").a)({
      name: "exclamation-mark-triangle-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.469971, y: 2.531738, width: 17.060303, height: 14.800293 },
        visualBounds: { x: 1.469971, y: 2.531738, width: 17.060303, height: 14.800293 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.469971, y: 2.531738, width: 17.060303, height: 14.800293 },
        center: { x: 10.000123, y: 9.931884 },
        insets: { top: 2.531738, right: 1.469726, bottom: 2.667969, left: 1.469971 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 10.000123, y: 9.931884 },
          foreground: { x: 10.000123, y: 9.931884 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10.10938 12.5625c0.51562 0.04688 0.92187 0.48438 0.92187 1.01563 0 0.57812-0.46875 1.03125-1.03125 1.03125-0.53125 0-0.96875-0.40625-1.03125-0.92188l0-0.10937 0-0.09375c0.0625-0.53125 0.5-0.92188 1.03125-0.92188l0.10938 0z" fill="currentColor"/> <path d="M10 7.25c0.375 0 0.67188 0.29688 0.67188 0.67188v2.70312c0 0.375-0.29688 0.67188-0.67188 0.67188-0.35937 0-0.67187-0.29688-0.67187-0.67188v-2.70312c0-0.375 0.3125-0.67188 0.67187-0.67188z" fill="currentColor"/> <path fill-rule="evenodd" clip-rule="evenodd" d="M8.01563 3.64063c0.90625-1.48438 3.0625-1.48438 3.96875 0l6.20312 10.14062c0.95313 1.5625-0.17187 3.54688-2 3.54688h-12.375c-1.82812 0-2.95312-1.98438-2-3.54688l6.20313-10.14062zM10.85938 4.34375c-0.39063-0.64062-1.32813-0.64062-1.71875 0l-6.1875 10.14063c-0.40625 0.65625 0.0625 1.51562 0.85937 1.51562h12.375c0.79688 0 1.26563-0.85937 0.85938-1.51562l-6.1875-10.14063z" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { X: a })
  },
}
//# sourceMappingURL=654138.0aa1c5d5b8.js.map
