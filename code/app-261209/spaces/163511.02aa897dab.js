export const __rspack_esm_ids = [163511]
export const __webpack_modules__ = {
  Cvn7(e, t) {
    t.A = {
      spaceAction: "spaceAction-hzPvxD",
      "action-in": "action-in-YhTyia",
      actionIn: "action-in-YhTyia",
      spaceMembers: "spaceMembers-djoYzo",
      "members-in": "members-in-PjLouU",
      membersIn: "members-in-PjLouU",
      flatHome: "flatHome-cqAotE",
      pageToolbar: "pageToolbar-pzImpt",
      withParentPath: "withParentPath-BqxVwq",
    }
  },
  ZAtJ(e, t, a) {
    a.d(t, { F: () => m, x: () => h })
    var l = a("alUj"),
      n = a("niyd"),
      r = a("on57"),
      s = a("cntB"),
      i = a("AApV"),
      o = a("X3K1"),
      c = a("ijGK"),
      d = a("Fl4Y"),
      u = (e) =>
        (0, l.jsx)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: 120,
          height: 75,
          viewBox: "0 0 120 75",
          fill: "none",
          ...e,
          children: (0, l.jsxs)("g", {
            transform: "translate(48 25.5)",
            children: [
              (0, l.jsx)("path", {
                d: "M22 19.2727C22 20.779 20.779 22 19.2727 22H14.7273C13.221 22 12 20.779 12 19.2727V12H19.2727C20.779 12 22 13.221 22 14.7273V19.2727Z",
                fill: "#68C4FF",
              }),
              (0, l.jsx)("path", {
                d: "M20 2C21.1046 2 22 2.89543 22 4V7C22 8.10457 21.1046 9 20 9H17C15.8954 9 15 8.10457 15 7V4C15 2.89543 15.8954 2 17 2H20Z",
                fill: "#0C79D8",
              }),
              (0, l.jsx)("path", {
                d: "M7 15C8.10457 15 9 15.8954 9 17V20C9 21.1046 8.10457 22 7 22H4C2.89543 22 2 21.1046 2 20V17C2 15.8954 2.89543 15 4 15H7Z",
                fill: "#0C79D8",
              }),
              (0, l.jsx)("path", {
                d: "M12 12H4.72727C3.22104 12 2 10.779 2 9.27273V4.72727C2 3.22104 3.22104 2 4.72727 2H9.27273C10.779 2 12 3.22104 12 4.72727V12Z",
                fill: "#2E9EFF",
              }),
            ],
          }),
        })
    function p(e) {
      let t,
        a,
        s,
        i = (0, n.c)(7),
        { className: o, gallery: c } = e
      return (
        i[0] !== o
          ? ((t = (0, r.A)("flex aspect-8/5 items-center justify-center overflow-hidden bg-surface", o)),
            (i[0] = o),
            (i[1] = t))
          : (t = i[1]),
        i[2] !== c
          ? ((a = c ? (0, l.jsx)(u, { className: "size-full" }) : (0, l.jsx)(d.A, { className: "shrink-0" })),
            (i[2] = c),
            (i[3] = a))
          : (a = i[3]),
        i[4] !== t || i[5] !== a
          ? ((s = (0, l.jsx)("span", { "aria-hidden": !0, className: t, children: a })),
            (i[4] = t),
            (i[5] = a),
            (i[6] = s))
          : (s = i[6]),
        s
      )
    }
    function h(e) {
      let t,
        a,
        r = (0, n.c)(4),
        o = (0, i.useRef)(null)
      r[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { margin: "200px", once: !0 }), (r[0] = t)) : (t = r[0])
      let c = (0, s.W)(o, t)
      return (
        r[1] !== e || r[2] !== c
          ? ((a = c ? (0, l.jsx)(g, { ...e }) : (0, l.jsx)("span", { ref: o, className: f(e.viewMode) })),
            (r[1] = e),
            (r[2] = c),
            (r[3] = a))
          : (a = r[3]),
        a
      )
    }
    function g(e) {
      let t,
        a,
        s = (0, n.c)(5),
        { screenshotUrl: i, viewMode: d } = e
      return (
        s[0] !== d
          ? ((t = (e) => {
              let { image: t, isLoaded: a, showFallback: n } = e
              return (0, l.jsx)("span", {
                className: (0, r.A)(f(d), !n && "bg-surface-secondary"),
                children: n
                  ? (0, l.jsx)(p, { className: "size-full", gallery: "grid" === d })
                  : (0, l.jsxs)(l.Fragment, {
                      children: [
                        (0, l.jsx)(o.X, {
                          as: "span",
                          animate: !a,
                          className: "absolute inset-0 rounded-none",
                          size: "fill",
                          variant: "chatgpt-project",
                        }),
                        t,
                      ],
                    }),
              })
            }),
            (s[0] = d),
            (s[1] = t))
          : (t = s[1]),
        s[2] !== i || s[3] !== t
          ? ((a = (0, l.jsx)(c.h, { screenshotUrl: i, imageClassName: "relative", loading: "lazy", children: t })),
            (s[2] = i),
            (s[3] = t),
            (s[4] = a))
          : (a = s[4]),
        a
      )
    }
    function m(e) {
      let t,
        a,
        o,
        c,
        d = (0, n.c)(7),
        { screenshotUrl: u } = e,
        p = (0, i.useRef)(null)
      d[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { margin: "200px", once: !0 }), (d[0] = t)) : (t = d[0])
      let h = (0, s.W)(p, t)
      return (
        d[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, r.A)(
              "relative after:pointer-events-none after:absolute after:inset-0 after:z-10 after:rounded-[inherit] after:shadow-[inset_0_0_0_1px_var(--color-border)]",
              "h-7.5 w-10 shrink-0 rounded-xs",
              "pointer-events-none flex overflow-hidden bg-surface",
            )),
            (d[1] = a))
          : (a = d[1]),
        d[2] !== u || d[3] !== h
          ? ((o = h ? (0, l.jsx)(g, { screenshotUrl: u, viewMode: "grid" }) : null), (d[2] = u), (d[3] = h), (d[4] = o))
          : (o = d[4]),
        d[5] !== o
          ? ((c = (0, l.jsx)("span", {
              ref: p,
              "aria-hidden": !0,
              "data-library-item-icon": "",
              className: a,
              children: o,
            })),
            (d[5] = o),
            (d[6] = c))
          : (c = d[6]),
        c
      )
    }
    function f(e) {
      return (0, r.A)(
        "pointer-events-none relative z-10 overflow-hidden",
        "grid" === e
          ? "min-h-0 flex-1"
          : [
              "relative after:pointer-events-none after:absolute after:inset-0 after:z-10 after:rounded-[inherit] after:shadow-[inset_0_0_0_1px_var(--color-border)]",
              "h-[50px] w-20 shrink-0 rounded-[6px]",
            ],
      )
    }
  },
  NkHr(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      r = a("Uokk"),
      s = a("H5Qk"),
      i = a("tWaO"),
      o = a("KIKs")
    a.d(
      t,
      {},
      {
        g: function (e) {
          let t,
            a,
            c = (0, n.c)(10),
            { dateString: d } = e,
            u = (0, o.wv)()
          c[0] !== d || c[1] !== u ? ((t = (0, i.w)(d, u)), (c[0] = d), (c[1] = u), (c[2] = t)) : (t = c[2])
          let { unit: p, value: h } = t
          if ("minute" === p) {
            let e
            return (
              c[3] !== h
                ? ((e = (0, l.jsx)(r.A, {
                    id: "appgenPage.updatedMinutesAgo",
                    defaultMessage: "{value}m ago",
                    values: { value: h },
                  })),
                  (c[3] = h),
                  (c[4] = e))
                : (e = c[4]),
              e
            )
          }
          if ("hour" === p) {
            let e
            return (
              c[5] !== h
                ? ((e = (0, l.jsx)(r.A, {
                    id: "appgenPage.updatedHoursAgo",
                    defaultMessage: "{value}h ago",
                    values: { value: h },
                  })),
                  (c[5] = h),
                  (c[6] = e))
                : (e = c[6]),
              e
            )
          }
          if ("day" === p && 1 === h) {
            let e
            return (
              c[7] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, l.jsx)(r.A, { id: "appgenPage.updatedYesterday", defaultMessage: "Yesterday" })),
                  (c[7] = e))
                : (e = c[7]),
              e
            )
          }
          return (
            c[8] !== d
              ? ((a = (0, l.jsx)(s.XU, { value: d, month: "short", day: "numeric" })), (c[8] = d), (c[9] = a))
              : (a = c[9]),
            a
          )
        },
      },
    )
  },
  p690(e, t, a) {
    var l = a("fo2r"),
      n = a("SPnB"),
      r = a("xjn7"),
      s = a("OWtl"),
      i = a("Nwp9")
    let o = "list",
      c = (0, i.m3)("sites-view-mode", o, { coerceStoredValue: (e) => ("grid" === e || "list" === e ? e : o) }),
      d = (0, l.un)(s.u, ({ get: e }) => {
        let t = e(n.chatGptAuthenticatedAccountId$)
        return null == t ? null : (0, r.XS)({ accountId: t, userId: e(n.chatGptAuthenticatedUserId$) })
      }),
      u = (0, l.un)(s.u, ({ get: e }) => {
        let t = e(d)
        return (null == t ? void 0 : e(r.by, t).viewMode) ?? e(c)
      })
    a.d(
      t,
      {},
      {
        b: function (e, t) {
          let a = e.get(d)
          null == a ? e.set(c, t) : (0, r.pV)(e, a, { viewMode: t })
        },
        x: u,
      },
    )
  },
  M3lc(e, t, a) {
    var l = a("niyd"),
      n = a("fo2r"),
      r = a("AApV"),
      s = a("uNsz"),
      i = a("jU86"),
      o = a("QoH2"),
      c = a("jrp4"),
      d = a("yjV3"),
      u = a("hZax"),
      p = a("bIvi"),
      h = a("cyb2")
    a("SQbA")
    var g = a("B1DJ"),
      m = a("YR5g")
    a.d(
      t,
      {},
      {
        O: function (e) {
          let t,
            a,
            f = (0, l.c)(8),
            { routeScope: v, isVisible: y, onNavigateToSite: b } = e,
            x = (0, n.gh)(i.Qy),
            _ = (0, u.Zj)("2881922323"),
            j = (0, n.Ul)(!!y && i.Lo),
            I = (0, p.K)(b)
          return (
            f[0] !== y || f[1] !== I || f[2] !== v || f[3] !== x || f[4] !== j || f[5] !== _
              ? ((t = () => {
                  if ((!_ && !j) || !y) return
                  let e = (e, t, a, l) => {
                    let n = "node" in e,
                      r = n ? (0, o.G9)(e) : e.live_url
                    if (null == r) return !1
                    let u = !1
                    if (!n) {
                      if ("suspended" === e.status || !x.get(i.Lo)) return !1
                      let n = v.get(m.G, {
                        canEdit: "owner" === e.current_user_role || "editor" === e.current_user_role,
                        hasLiveUrl: !0,
                        canNavigateToSite: !0,
                      })
                      if (!n.opensPreview) return ((0, m.I)({ event: t, externalUrl: r, onEdit: l }), a(), !0)
                      u = n.showComposer
                    }
                    let p = n ? (0, s.h5)(e) : e.id,
                      f = n ? x.get(c.g, e) : e.title
                    return n &&
                      (0, d._F)(x, r, "sites_library", null == p ? void 0 : { projectId: p, title: f, url: r })
                      ? (a(), !0)
                      : null != p &&
                          ((0, g.A)(v, {
                            analyticsSource: h.Mz.CODEX_APPGEN_INTERACTION_SOURCE_LIBRARY,
                            resource: {
                              type: "appgen-app",
                              projectId: p,
                              title: f,
                              url: r,
                              preferredLiveUrl: n ? r : void 0,
                              publishedSiteUrl: r,
                            },
                            event: t,
                            onOpened: (e) => {
                              a()
                            },
                            onNavigateToSite: I,
                            presentation: "full-width",
                            showComposer: u,
                          }),
                          !0)
                  }
                  return (
                    x.set(o.u$, () => e),
                    () => {
                      x.get(o.u$) === e && x.set(o.u$, null)
                    }
                  )
                }),
                (a = [_, j, y, I, v, x]),
                (f[0] = y),
                (f[1] = I),
                (f[2] = v),
                (f[3] = x),
                (f[4] = j),
                (f[5] = _),
                (f[6] = t),
                (f[7] = a))
              : ((t = f[6]), (a = f[7])),
            (0, r.useLayoutEffect)(t, a),
            null
          )
        },
      },
    )
  },
  B1DJ(e, t, a) {
    a("QdUF")
    var l = a("Ot7V"),
      n = a("uk1V")
    a.d(
      t,
      {},
      {
        A: function (
          e,
          {
            resource: t,
            analyticsSource: a,
            event: r,
            onNavigateToSite: s,
            presentation: i = "split",
            showComposer: o = !1,
            onOpened: c,
          },
        ) {
          null == t.url ||
            ((0, n.oY)(e, t, r, !0, s, i, o, a)
              ? c?.("preview")
              : (r
                  ? (0, l.PQ)({
                      event: r,
                      href: t.url,
                      initiator: "sites_library",
                      openTarget: "external-browser",
                      disposition: "new-tab",
                    })
                  : (0, l.E0)({
                      href: t.url,
                      initiator: "sites_library",
                      openTarget: "external-browser",
                      disposition: "new-tab",
                    })) && c?.("external"))
        },
      },
    )
  },
  YR5g(e, t, a) {
    var l = a("fo2r"),
      n = a("Ot7V"),
      r = a("tSEg"),
      s = a("uk1V"),
      i = a("ZIh4")
    let o = (0, l.i1)(r.GD, ({ canEdit: e, hasLiveUrl: t, canNavigateToSite: a }, { get: l, scope: n }) => {
      let r = !0 === s.Fg.isAvailable(n)
      return { opensPreview: (a || r) && t, showComposer: e && r && l(i.Wb) }
    })
    a.d(
      t,
      {},
      {
        G: o,
        I: function ({ event: e, externalUrl: t, onEdit: a }) {
          if (null != a) a()
          else if (null != t) {
            let a = { href: t, initiator: "sites_library", openTarget: "external-browser" }
            return null == e ? (0, n.E0)(a) : (0, n.PQ)({ ...a, event: e })
          }
          return !1
        },
      },
    )
  },
  OWcD(e, t, a) {
    var l = a("fo2r"),
      n = a("SPnB"),
      r = a("Kwur"),
      s = a("e1xH"),
      i = a("OWtl")
    let o = (0, l.vU)(i.u, (e, { get: t }) => {
      let a = t(n.chatGptAuthenticatedAccountId$),
        l = t(n.chatGptAuthenticatedUserId$)
      return {
        queryKey: ["global-search-open", e, a, l],
        enabled: null != a && null != l && t(s.gG),
        queryFn: async ({ signal: e }) =>
          (await r.Request.postResponse("/global/search/open", { signal: e, retry: !1 })).status,
        retry: !1,
        retryOnMount: !0,
        refetchOnMount: "always",
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }
    })
    a.d(t, {}, { f: o })
  },
  GigQ(e, t, a) {
    a.d(
      t,
      {},
      {
        $: function (e, t) {
          let a,
            l = e.attachments[0]
          if (l?.kind === "media_generation") {
            if (1 !== e.attachments.length || l.output_blocked || null == l.asset_pointer || null == l.messages)
              return null
            let t = l.asset_pointer.split("?")[0],
              n = l.messages
            if (
              !n.some(
                (e, a) =>
                  "assistant" === e.author.role &&
                  "string" == typeof e.recipient &&
                  n
                    .slice(a + 1)
                    .some(
                      (a) =>
                        "tool" === a.author.role &&
                        a.author.name === e.recipient &&
                        "multimodal_text" === a.content.content_type &&
                        a.content.parts.some(
                          (e) =>
                            "string" != typeof e &&
                            "content_type" in e &&
                            "image_asset_pointer" === e.content_type &&
                            e.asset_pointer.split("?")[0] === t,
                        ),
                    ),
              )
            )
              return null
            a = n
          } else {
            if (!(
              e.attachments.length > 0 &&
              e.attachments.every(
                (e) => ("message_slice" === e.kind || "deep_research" === e.kind) && e.messages.length > 0,
              )
            ))
              return null
            a = e.attachments.flatMap((e) =>
              "message_slice" === e.kind || "deep_research" === e.kind ? e.messages : [],
            )
          }
          let n = { id: "y-root", message: null, parent: null, children: [] },
            r = [n],
            s = new Set([n.id])
          for (let e of a) {
            if (!e.id || s.has(e.id)) return null
            ;(s.add(e.id), (n.children = [e.id]))
            let t = { id: e.id, message: e, parent: n.id, children: [] }
            ;(r.push(t), (n = t))
          }
          return {
            conversation_id: t,
            current_node: n.id,
            mapping: Object.fromEntries(r.map((e) => [e.id, e])),
            linear_conversation: r,
            title: null,
            moderation_results: [],
            moderation_state: {},
            has_user_editable_context: !1,
            is_public: !1,
            is_indexable: !1,
            continue_conversation_url: "",
          }
        },
      },
    )
  },
  XPCU(e, t, a) {
    var l = a("Kwur")
    a.d(
      t,
      {},
      {
        I: function (e) {
          if (null == e || 0 === e.trim().length) return null
          try {
            return new URL((0, l.CP)(e) ?? e, window.location.href).href
          } catch {
            return null
          }
        },
      },
    )
  },
  eMKR(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      r = a("fo2r"),
      s = a("AApV"),
      i = a("SPnB"),
      o = a("UxLW"),
      c = a("OMIV"),
      d = a("zHp1"),
      u = a("QufO"),
      p = a("HBVP"),
      h = a("TCFx"),
      g = a("jU86"),
      m = a("ahQQ"),
      f = a("iMhR")
    function v() {
      let e,
        t,
        a = (0, n.c)(3),
        l = (0, r.gh)(m.Qy)
      return (
        a[0] !== l
          ? ((e = () => {
              let e,
                t = !1,
                a = l.watch((a) => {
                  if (!a.get(c.JW, "2092319279") || !a.get(c.JW, "2457328746")) return void e?.abort()
                  let n = a.query.getOptions(g.i3),
                    r = a.get(i.chatGptAuthenticatedAccountId$),
                    s = a.get(i.chatGptAuthenticatedUserId$),
                    o = a.get(i.o8)
                  if (!1 === n.enabled || l.value.accountId !== r || l.value.userId !== s) return void e?.abort()
                  let { signal: m } = (e = e ?? new AbortController())
                  if (t || m.aborted) return
                  let f = l.queryClient.getQueryCache(),
                    v = f.build(l.queryClient, n),
                    b = () => {
                      if (t || null == v.state.data) return
                      t = !0
                      let e = l.get(g.AH)?.filter(y).slice(0, 15)
                      if (null == e) return
                      let a = e.values()
                      Promise.all(
                        Array.from({ length: Math.min(4, e.length) }, async () => {
                          for (let e of a) {
                            if (
                              m.aborted ||
                              "visible" !== document.visibilityState ||
                              !(0, i.MI)(l, { accountId: r, userId: s }) ||
                              l.get(i.o8) !== o
                            )
                              return
                            if (!((0, h.zu)(e) && l.get(u.sd) && l.get(c.JW, "3795342290")))
                              try {
                                await (0, d.r1)(
                                  l.queryClient,
                                  e.node.id,
                                  (0, p.L)({
                                    accountId: r,
                                    userId: o,
                                    file: {
                                      id: e.node.id,
                                      file_id: e.node.file_id ?? e.node.id,
                                      file_name: e.node.name,
                                      gizmo_id: e.node.gizmo_id,
                                      mime_type: e.node.mime_type,
                                    },
                                    currentVersion: e.node.current_version_number,
                                    modifiedAt: e.node.updated_at,
                                    useDownloadUrlAsImageSrc: !0,
                                  }),
                                  m,
                                  () => (0, i.MI)(l, { accountId: r, userId: s }) && l.get(i.o8) === o,
                                )
                              } catch {}
                          }
                        }),
                      )
                    },
                    x = f.subscribe((e) => {
                      e.query === v && b()
                    })
                  return (b(), x)
                })
              return () => {
                ;(e?.abort(), a())
              }
            }),
            (t = [l]),
            (a[0] = l),
            (a[1] = e),
            (a[2] = t))
          : ((e = a[1]), (t = a[2])),
        (0, s.useEffect)(e, t),
        null
      )
    }
    function y(e) {
      let t = (0, h.sm)(e)
      return (
        "file" === e.node.kind &&
        "image" === e.node.library_file_category &&
        null == e.node.saved_entity &&
        (0, o.OM)(t)
      )
    }
    a.d(
      t,
      {},
      {
        n: function () {
          let e,
            t = (0, n.c)(2),
            a = (0, r.Ul)(f.w)
          return (
            t[0] !== a
              ? ((e = null != a ? (0, l.jsx)(r.Ui, { scope: m.Qy, value: a, children: (0, l.jsx)(v, {}) }) : null),
                (t[0] = a),
                (t[1] = e))
              : (e = t[1]),
            e
          )
        },
      },
    )
  },
  tUxX(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      r = a("ctsb"),
      s = a("Uokk"),
      i = a("HOLv")
    a.d(
      t,
      {},
      {
        a: function () {
          let e,
            t,
            a = (0, n.c)(2)
          return (
            a[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, l.jsx)(i.I, { asset: r.B, className: "shrink-0" })), (a[0] = e))
              : (e = a[0]),
            a[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, l.jsxs)(l.Fragment, {
                  children: [
                    e,
                    (0, l.jsx)("span", {
                      className: "sr-only",
                      children: (0, l.jsx)(s.A, {
                        id: "libraryNext.items.sharingStatus.shared",
                        defaultMessage: "Shared",
                      }),
                    }),
                  ],
                })),
                (a[1] = t))
              : (t = a[1]),
            t
          )
        },
      },
    )
  },
  BuIP(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      r = a("on57"),
      s = a("fo2r"),
      i = a("ZAtJ"),
      o = a("NkHr"),
      c = a("bVeK"),
      d = a("OWtl"),
      u = a("T7QO"),
      p = a("BG6H"),
      h = a("W9pA")
    a.d(
      t,
      {},
      {
        G: function (e) {
          let t,
            a,
            g,
            m,
            f,
            v,
            y = (0, n.c)(31),
            {
              project: b,
              viewMode: x,
              structuredGridEnabled: _,
              previewBorder: j,
              layout: I,
              reserveDisclosureSpace: w,
              link: S,
              onOpen: A,
              actions: P,
              scheduled: k,
              owner: E,
              source: U,
              detail: C,
              status: T,
              pin: O,
            } = e,
            M = void 0 !== _ && _,
            N = void 0 !== j && j,
            R = (0, s.gh)(d.u)
          y[0] !== O || y[1] !== x
            ? ((t =
                O &&
                ((e) => {
                  let { className: t } = e
                  return (0, l.jsx)(h.K, { className: t, action: O, viewMode: x })
                })),
              (y[0] = O),
              (y[1] = x),
              (y[2] = t))
            : (t = y[2])
          let F = t
          y[3] !== S || y[4] !== A || y[5] !== b.title
            ? ((a = { name: b.title, link: S, onOpen: A }), (y[3] = S), (y[4] = A), (y[5] = b.title), (y[6] = a))
            : (a = y[6])
          let D = a
          return (
            y[7] !== O || y[8] !== R
              ? ((g = () => O?.prefetch?.(R)),
                (m = () => O?.prefetch?.(R)),
                (y[7] = O),
                (y[8] = R),
                (y[9] = g),
                (y[10] = m))
              : ((g = y[9]), (m = y[10])),
            y[11] !== P ||
            y[12] !== C ||
            y[13] !== D ||
            y[14] !== I ||
            y[15] !== E ||
            y[16] !== O ||
            y[17] !== F ||
            y[18] !== N ||
            y[19] !== b ||
            y[20] !== w ||
            y[21] !== k ||
            y[22] !== U ||
            y[23] !== T ||
            y[24] !== M ||
            y[25] !== x
              ? ((f =
                  "list" === x
                    ? (0, l.jsx)(u.kt, {
                        ...D,
                        layout: I,
                        reserveDisclosureSpace: w,
                        artwork: (0, l.jsx)(c.pKn, {}),
                        thumbnail: "stacked" === I ? (0, l.jsx)(i.F, { screenshotUrl: b.screenshot_url }) : void 0,
                        source: U,
                        favoriteMarker: T,
                        detail: C,
                        activity: b.updated_at ? (0, l.jsx)(o.g, { dateString: b.updated_at }) : null,
                        sharedBy: "stacked" === I ? (E ?? (0, l.jsx)(p.M, { item: { siteProject: b } })) : void 0,
                        actions: [
                          { key: "automations", render: k },
                          { key: "pin", render: F, alwaysVisible: O?.pinned },
                          { key: "menu", render: P },
                        ],
                      })
                    : (0, l.jsx)(u.cu, {
                        ...D,
                        structuredGridEnabled: M,
                        sitePreview: !0,
                        previewStageClassName: (0, r.A)(N && "border border-subtle"),
                        square: !0,
                        landscape: !0,
                        actions: P,
                        pinAction: F,
                        actionIndicator: O?.pinned ? (0, l.jsx)(h.L, { action: O }) : null,
                        header: (0, l.jsxs)(l.Fragment, {
                          children: [
                            !M && (0, l.jsx)(c.pKn, {}),
                            (0, l.jsx)("span", { className: "min-w-0 truncate", children: b.title }),
                            T,
                          ],
                        }),
                        children: (0, l.jsx)(i.x, { screenshotUrl: b.screenshot_url, viewMode: "grid" }),
                      })),
                (y[11] = P),
                (y[12] = C),
                (y[13] = D),
                (y[14] = I),
                (y[15] = E),
                (y[16] = O),
                (y[17] = F),
                (y[18] = N),
                (y[19] = b),
                (y[20] = w),
                (y[21] = k),
                (y[22] = U),
                (y[23] = T),
                (y[24] = M),
                (y[25] = x),
                (y[26] = f))
              : (f = y[26]),
            y[27] !== g || y[28] !== m || y[29] !== f
              ? ((v = (0, l.jsx)("div", { className: "contents", onPointerEnter: g, onFocusCapture: m, children: f })),
                (y[27] = g),
                (y[28] = m),
                (y[29] = f),
                (y[30] = v))
              : (v = y[30]),
            v
          )
        },
      },
    )
  },
  AoIz(e, t, a) {
    a.a(e, async function (e, l) {
      try {
        var n = a("alUj"),
          r = a("niyd"),
          s = a("Qj3r"),
          i = a("fo2r"),
          o = a("meUz"),
          c = a("AApV"),
          d = a("Uokk"),
          u = a("To5n"),
          p = a("OHD8k"),
          h = a("I7bK"),
          g = a("ZU27"),
          m = a("SPnB"),
          f = a("ygO2"),
          v = a("Ot7V"),
          y = a("FrrB"),
          b = a("Bbed"),
          x = a("uNsz"),
          _ = a("zkSD"),
          j = a("LhrG"),
          I = a("MExO"),
          w = a("heYt"),
          S = a("tSEg"),
          A = a("eShZ"),
          P = a("TCFx"),
          k = a("jU86"),
          E = a("qQj3"),
          U = a("KhCM"),
          C = a("UxLW"),
          T = a("jJ9V"),
          O = a("avsj"),
          M = a("ycWl"),
          N = a("MZ5W"),
          R = e([N])
        N = (R.then ? (await R)() : R)[0]
        let L = (0, b._)(
          async () =>
            (
              await Promise.all([
                a.e(704615),
                a.e(789927),
                a.e(519320),
                a.e(953347),
                a.e(950353),
                a.e(775570),
                a.e(394085),
              ]).then(() => a("DWJ8"))
            ).LibraryRoutedNotePreview,
          { fallback: (0, n.jsx)(O.E, {}) },
        )
        function F(e) {
          let t,
            a,
            l,
            u,
            p,
            h,
            b,
            x,
            P,
            k,
            E = (0, r.c)(59),
            { fallbackHref: U, libraryFileId: N, identity: R, onClose: F, tabId: L } = e,
            G = (0, i.gh)(S.GD),
            H = (0, i.Ul)(m.qz),
            V = (0, i.Ul)(m.chatGptAuthenticatedAccountId$),
            B = (0, i.Ul)(m.chatGptAuthenticatedUserId$),
            z = (0, i.Ul)(m.cj),
            Q = (0, i.Ul)(w.Ym),
            $ = "loading" === H || ("allowed" === H && !z),
            Y =
              !$ &&
              "allowed" === H &&
              null != V &&
              (null == R || (R.accountId === V && R.userId === B)) &&
              null != N &&
              ((0, o.PKK)(N) || null != (0, I.CN)(N))
                ? N
                : null
          E[0] !== V || E[1] !== Y || E[2] !== B
            ? ((t = (0, j.h)(V, B, Y)), (E[0] = V), (E[1] = Y), (E[2] = B), (E[3] = t))
            : (t = E[3])
          let { data: q, error: K, isPending: W, isFetching: Z, refetch: J } = (0, s.I)(t)
          ;(E[4] !== q || E[5] !== K || E[6] !== Y
            ? ((a = null),
              null != Y && null != q && null == K && (a = "file_name" in q ? q.file_name : q.name),
              (E[4] = q),
              (E[5] = K),
              (E[6] = Y),
              (E[7] = a))
            : (a = E[7]),
            E[8] !== G || E[9] !== L || E[10] !== a
              ? ((l = () => {
                  null != L && null != a && g.It.updateTab(G, L, { title: a })
                }),
                (E[8] = G),
                (E[9] = L),
                (E[10] = a),
                (E[11] = l))
              : (l = E[11]),
            E[12] !== G || E[13] !== L || E[14] !== a
              ? ((u = [G, L, a]), (E[12] = G), (E[13] = L), (E[14] = a), (E[15] = u))
              : (u = E[15]),
            (0, c.useLayoutEffect)(l, u),
            E[16] !== U || E[17] !== Y
              ? ((p =
                  null != U && null != Y
                    ? (0, n.jsx)(f.$, {
                        color: "outline",
                        onClick: (e) => (0, v.PQ)({ event: e, href: U, initiator: "sites_library", openAsWebsite: !0 }),
                        children: (0, n.jsx)(d.A, {
                          id: "library.file.openOriginal",
                          defaultMessage: "Open in Library",
                        }),
                      })
                    : null),
                (E[16] = U),
                (E[17] = Y),
                (E[18] = p))
              : (p = E[18]))
          let X = p
          if ($ || (null != Y && W)) {
            let e, t, a
            return (
              E[19] !== X ? ((e = (0, n.jsx)(O.C, { action: X })), (E[19] = X), (E[20] = e)) : (e = E[20]),
              E[21] !== F || E[22] !== e || E[23] !== L
                ? ((t = (0, n.jsx)(T.c, { actions: !1, onClose: F, tabId: L, title: "", children: e })),
                  (E[21] = F),
                  (E[22] = e),
                  (E[23] = L),
                  (E[24] = t))
                : (t = E[24]),
              E[25] !== F || E[26] !== t
                ? ((a = (0, n.jsx)(M.gK, {
                    assetName: null,
                    contentOwnsHeader: !0,
                    reserveImageComposerSpace: !0,
                    onClose: F,
                    children: t,
                  })),
                  (E[25] = F),
                  (E[26] = t),
                  (E[27] = a))
                : (a = E[27]),
              a
            )
          }
          if (null != Y && null != q && null == K) {
            let e, t, a
            return (
              E[28] !== V || E[29] !== Y || E[30] !== B
                ? ((e = JSON.stringify([V, B, Y])), (E[28] = V), (E[29] = Y), (E[30] = B), (E[31] = e))
                : (e = E[31]),
              E[32] !== V || E[33] !== q || E[34] !== G || E[35] !== Q || E[36] !== B
                ? ((t =
                    Q &&
                    !1 !== q.sharing_can_manage &&
                    null != V &&
                    "saved_web_image" !== q.library_artifact_type &&
                    null == (0, C.AG)(q.id)
                      ? () => {
                          ;(0, _.Yx)(G, {
                            accountId: V,
                            fileName: "file_name" in q ? q.file_name : q.name,
                            knownOwnerUserId: "owned" === q.access_kind ? (B ?? void 0) : void 0,
                            libraryFileId: q.id,
                            sharingEntryId: q.sharing_entry_id ?? void 0,
                            resourceKind: "file",
                            showOrganizationSharing: "writing_block" !== q.library_artifact_type,
                            sharedDirectoryId: "parent_directory_id" in q ? q.parent_directory_id : void 0,
                          })
                        }
                      : void 0),
                  (E[32] = V),
                  (E[33] = q),
                  (E[34] = G),
                  (E[35] = Q),
                  (E[36] = B),
                  (E[37] = t))
                : (t = E[37]),
              E[38] !== q || E[39] !== F || E[40] !== e || E[41] !== t || E[42] !== L
                ? ((a = (0, n.jsx)(D, { data: q, onClose: F, tabId: L, onShare: t }, e)),
                  (E[38] = q),
                  (E[39] = F),
                  (E[40] = e),
                  (E[41] = t),
                  (E[42] = L),
                  (E[43] = a))
                : (a = E[43]),
              a
            )
          }
          E[44] !== K || E[45] !== Y
            ? ((h = null != Y && !A.FetchError.hasStatus(K, 403, 404)), (E[44] = K), (E[45] = Y), (E[46] = h))
            : (h = E[46])
          let ee = h
          return (
            E[47] === Symbol.for("react.memo_cache_sentinel")
              ? ((b = (0, n.jsx)("h1", {
                  role: "alert",
                  children: (0, n.jsx)(d.A, { id: "library.file.failed", defaultMessage: "Unable to open this file" }),
                })),
                (E[47] = b))
              : (b = E[47]),
            E[48] !== ee || E[49] !== Z || E[50] !== J
              ? ((x = ee
                  ? (0, n.jsx)(f.$, {
                      disabled: Z,
                      onClick: () => void J(),
                      children: (0, n.jsx)(d.A, { id: "library.file.retry", defaultMessage: "Try again" }),
                    })
                  : null),
                (E[48] = ee),
                (E[49] = Z),
                (E[50] = J),
                (E[51] = x))
              : (x = E[51]),
            E[52] !== F || E[53] !== L
              ? ((P =
                  null == L
                    ? (0, n.jsx)(f.$, {
                        color: "outline",
                        onClick: F,
                        children: (0, n.jsx)(d.A, {
                          id: "appgenPage.filePreview.close",
                          defaultMessage: "Close preview",
                        }),
                      })
                    : null),
                (E[52] = F),
                (E[53] = L),
                (E[54] = P))
              : (P = E[54]),
            E[55] !== X || E[56] !== x || E[57] !== P
              ? ((k = (0, n.jsx)(y.A, {
                  className: "select-none",
                  layout: "page",
                  title: b,
                  actions: (0, n.jsxs)(n.Fragment, { children: [x, X, P] }),
                })),
                (E[55] = X),
                (E[56] = x),
                (E[57] = P),
                (E[58] = k))
              : (k = E[58]),
            k
          )
        }
        function D(e) {
          let t,
            a,
            l = (0, r.c)(18),
            { data: s, onClose: o, onShare: d, tabId: u } = e,
            p = (0, i.gh)(S.GD),
            g = (0, c.useContext)(h.f$),
            f = (0, i.Ul)(m.chatGptAuthenticatedAccountId$),
            v = (0, i.Ul)(m.chatGptAuthenticatedUserId$)
          if (l[0] !== f || l[1] !== s || l[2] !== o || l[3] !== d || l[4] !== p || l[5] !== u || l[6] !== v) {
            let e,
              a,
              r = "file_name" in s ? (0, P.Jw)(s) : { node: s }
            l[8] !== s
              ? ((e =
                  (null == s.access_kind || "owned" === s.access_kind) &&
                  (!("kind" in s) || !(0, x.GS)({ node: s })) &&
                  "chat_message_snapshot" !== s.library_artifact_type &&
                  !s.id.startsWith("external-")),
                (l[8] = s),
                (l[9] = e))
              : (e = l[9])
            let c = e
            ;(l[10] !== c || l[11] !== s.id
              ? ((a = c ? (0, n.jsx)(E.V, { libraryFileId: s.id }) : null), (l[10] = c), (l[11] = s.id), (l[12] = a))
              : (a = l[12]),
              (t = (0, n.jsxs)(n.Fragment, {
                children: [
                  a,
                  null != f && (0, x.S6)(r)
                    ? (0, n.jsx)(i.Ui, {
                        scope: k.oD,
                        value: { accountId: f, userId: v },
                        children: (0, n.jsx)(i.Ui, {
                          scope: k.vn,
                          value: {},
                          children: (0, n.jsx)(
                            L,
                            {
                              routeScope: p,
                              accountId: f,
                              userId: v,
                              entry: r,
                              onClose: o,
                              showComposer: null == u,
                              tabId: u,
                            },
                            JSON.stringify([f, v, s.id]),
                          ),
                        }),
                      })
                    : (0, n.jsx)(N.f, {
                        downloadAnalyticsFile: r.node,
                        renderFavoriteAction: () =>
                          c
                            ? (0, n.jsx)(E.q, {
                                libraryFileId: s.id,
                                entityKind: (0, U.Z)(r.node),
                                surface: "image" === s.library_file_category ? "image_lightbox" : "file_preview",
                              })
                            : void 0,
                        file: {
                          originationThreadId: s.origination_thread_id,
                          originationMessageId: s.origination_message_id,
                          externalAccount: "external_account" in s ? s.external_account : void 0,
                          fileExtension: s.file_extension,
                          id: s.id,
                          fileId: "file_name" in s ? (s.file_id ?? s.id) : s.id,
                          currentVersion: "current_version_number" in s ? (s.current_version_number ?? void 0) : void 0,
                          gizmoId: s.gizmo_id,
                          libraryArtifactType: s.library_artifact_type,
                          name: "file_name" in s ? s.file_name : s.name,
                          parentDirectoryId:
                            "parent_directory_id" in s ? s.parent_directory_id : (s.directory_id ?? null),
                          category: s.library_file_category ?? "other",
                          mimeType: s.mime_type ?? null,
                          modifiedAt: s.file_upload_time ?? null,
                          provider: (0, C.AG)(s.id) ?? void 0,
                          sizeBytes: s.file_size_bytes ?? null,
                          sourceUrl: s.cloud_doc_url ?? void 0,
                        },
                        onClose: o,
                        onShare: d,
                        showComposer: null == u,
                        tabId: u,
                      }),
                ],
              })),
              (l[0] = f),
              (l[1] = s),
              (l[2] = o),
              (l[3] = d),
              (l[4] = p),
              (l[5] = u),
              (l[6] = v),
              (l[7] = t))
          } else t = l[7]
          let y = t
          if (null == u) {
            let e
            return (
              l[13] !== y
                ? ((e = (0, n.jsx)("div", {
                    className: "h-full min-h-0 [--viewer-header-start-inset:var(--app-shell-titlebar-left-inset,0px)]",
                    children: y,
                  })),
                  (l[13] = y),
                  (l[14] = e))
                : (e = l[14]),
              e
            )
          }
          return (
            l[15] !== g || l[16] !== y
              ? ((a =
                  g?.titlebarSlots == null || g.hasTitlebarHeader
                    ? y
                    : (0, n.jsx)("div", { className: "h-full min-h-0 pt-[var(--height-toolbar)]", children: y })),
                (l[15] = g),
                (l[16] = y),
                (l[17] = a))
              : (a = l[17]),
            a
          )
        }
        ;(a.d(
          t,
          {},
          {
            LibraryFileLinkPreview: D,
            LibraryFilePreview: F,
            LibraryFileRoute: function (e) {
              let t,
                a,
                l,
                s = (0, r.c)(7),
                { returnTo: i } = e,
                o = void 0 === i ? "/library" : i,
                { libraryFileId: c } = (0, u.g)(),
                d = (0, u.Zp)()
              return (
                s[0] === Symbol.for("react.memo_cache_sentinel")
                  ? ((t = (0, n.jsx)(p.G.HeaderLayout, { contentInset: "none", inline: !0 })), (s[0] = t))
                  : (t = s[0]),
                s[1] !== d || s[2] !== o ? ((a = () => void d(o)), (s[1] = d), (s[2] = o), (s[3] = a)) : (a = s[3]),
                s[4] !== c || s[5] !== a
                  ? ((l = (0, n.jsxs)(n.Fragment, { children: [t, (0, n.jsx)(F, { libraryFileId: c, onClose: a })] })),
                    (s[4] = c),
                    (s[5] = a),
                    (s[6] = l))
                  : (l = s[6]),
                l
              )
            },
          },
        ),
          l())
      } catch (e) {
        l(e)
      }
    })
  },
  FM08(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      r = a("AApV")
    a.d(
      t,
      {},
      {
        j: function (e) {
          let t,
            a = (0, n.c)(5),
            { className: s, src: i, fallback: o } = e,
            [c, d] = (0, r.useState)(null)
          return (
            a[0] !== s || a[1] !== c || a[2] !== o || a[3] !== i
              ? ((t =
                  null != i && i !== c
                    ? (0, l.jsx)("img", {
                        alt: "",
                        className: s,
                        decoding: "async",
                        draggable: !1,
                        loading: "lazy",
                        src: i,
                        onError: () => d(i),
                      })
                    : (0, l.jsx)(l.Fragment, { children: o })),
                (a[0] = s),
                (a[1] = c),
                (a[2] = o),
                (a[3] = i),
                (a[4] = t))
              : (t = a[4]),
            t
          )
        },
      },
    )
  },
  mroC(e, t, a) {
    var l = a("fo2r"),
      n = a("RU3e"),
      r = a("SPnB"),
      s = a("aXWg"),
      i = a("OWtl"),
      o = a("rvFo"),
      c = a("kK7d")
    let d = (0, l.$A)(i.u, (e) => ({ ...g(e.get), refetchOnWindowFocus: !0 })),
      u = (0, l.$A)(i.u, (e) => ({
        ...g(e.get),
        refetchInterval: !!(e.get(n.$O) && e.get(s.s)) && o.D.THIRTY_SECONDS,
      })),
      p = (0, l.N3)(i.u, (e, t) => ({
        ...g(t.get),
        refetchOnMount: (e) => !e.state.data?.pages.some((e) => e.items.length > 0) && "always",
      })),
      h = (0, l.un)(i.u, ({ get: e }) => {
        let { data: t, isSuccess: a } = e(d)
        return !!t?.pages.some((e) => e.items.length > 0) || (!a && void 0)
      })
    function g(e) {
      let t = e(r.chatGptAuthenticatedAccountId$),
        a = e(r.Kw),
        l = e(r.o8)
      return {
        enabled: null != t && null != a && null != l,
        queryKey: ["space", "assigned-tasks", t, a, l],
        initialPageParam: "",
        getNextPageParam: (e) => e.cursor || void 0,
        queryFn: async ({ pageParam: e, signal: a }) => {
          if (null == t || null == l) throw Error("Sign in to see assigned tasks")
          let n = e
          for (;;) {
            let e = await c.CodexRequest.safeGet("/pages/tasks/assigned", {
              parameters: { query: { limit: 30, cursor: n || void 0 } },
              additionalHeaders: { "ChatGPT-Account-ID": t },
              expectedIdentity: { accountId: t, userId: l },
              cache: "no-store",
              signal: a,
            })
            if (e.items.length > 0 || !e.cursor) return e
            n = e.cursor
          }
        },
        gcTime: 0,
        staleTime: o.D.THIRTY_SECONDS,
      }
    }
    a.d(t, {}, { a_: u, iR: p, kA: h })
  },
  dc3a(e, t, a) {
    var l = a("meUz"),
      n = a("SPnB"),
      r = a("jAir"),
      s = a("hlkZ"),
      i = a("eShZ")
    a.d(
      t,
      {},
      {
        U9: async function (e, t = !1) {
          let a = e.get(s.DO),
            l = e.get(n.chatGptAuthenticatedUserId$)
          await Promise.all([
            (0, s.q1)(e, "none"),
            e.queryClient.invalidateQueries(
              { queryKey: e.query.getOptions(s.B9).queryKey, exact: !0 },
              { throwOnError: t },
            ),
            ...[r.vy, r.DT].map((n) =>
              e.queryClient.invalidateQueries(
                { queryKey: [...n, a], predicate: ({ queryKey: e }) => e[4] === l },
                { throwOnError: t },
              ),
            ),
            e.queryClient.invalidateQueries({ queryKey: ["library-api", a, l, "browse"] }, { throwOnError: t }),
          ])
        },
        cQ: function (e) {
          return (
            (e instanceof Error && "TimeoutError" === e.name) ||
            (e instanceof i.FetchError &&
              ("network" === e.errorKind || [0, 408, 429, 500, 502, 503, 504].includes(e.status)))
          )
        },
        f0: async function (e, t) {
          let a
          try {
            await (0, l._qC)(
              new Promise((t) => {
                a = setTimeout(t, Date.now() - e < 6e4 ? 2e3 : 5e3)
              }),
              t,
            )
          } finally {
            clearTimeout(a)
          }
        },
      },
    )
  },
  idI8(e, t, a) {
    var l = a("E8Sp"),
      n = a("Wj4L"),
      r = a("BWJF"),
      s = a("mXik"),
      i = a("m2t2"),
      o = a("gc8z"),
      c = a("hlkZ")
    a.d(
      t,
      {},
      {
        openGlobalSearchSpacePage: async function (e, t, a, d, u, { onOpenPage: p, target: h = {} } = {}) {
          if (!u()) return !1
          let g = e.get(c.DO)
          if (null == g) return !1
          let m = e.get(c.m4, d.page_id)
          return (
            m?.access.can_read === !1 && (0, o.V)(e, d.page_id),
            !!(null == p && (0, i.Nk)(e, t, a, d.page_id, h)) ||
              (null != h.blockId || null != h.navigationTarget
                ? await (0, i.J1)(e, d.page_id, {
                    navigate: (a, n) => (0, l.VK)(e, t, a, n),
                    to: (0, r.E)(e, d.page_id, h),
                  })
                : (0, s.U)(e, t, a, g, d.page_id, {
                    onOpenPage: p,
                    pagePreview:
                      m?.access.can_read &&
                      null == m.deleted_at &&
                      null == m.site_project_id &&
                      !1 !== m.display_metadata_included &&
                      "page" === (0, n.th)(m) &&
                      null != m.title
                        ? { title: m.title, documentType: "page", textPageCard: { symbol: m.symbol } }
                        : void 0,
                  }),
              !0)
          )
        },
      },
    )
  },
  FiJQ(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      r = a("SZCv"),
      s = a.n(r),
      i = a("fo2r"),
      o = a("VsZQ"),
      c = a("Uokk"),
      d = a("RaBo"),
      u = a("BrP7"),
      p = a("cGrE"),
      h = a("jU86"),
      g = a("RjIR"),
      m = a("khOd"),
      f = a("e1xH"),
      v = a("ARUL"),
      y = a("Ekk2"),
      b = a("nJVl"),
      x = a("tQdV"),
      _ = a("KczA"),
      j = a("MbY3")
    let I = {
        suggested: "all",
        all: "all",
        spaces: null,
        pages: "pages",
        assigned: null,
        presentations: "slides",
        spreadsheets: "sheets",
        "page-type": null,
        images: "images",
        sites: "sites",
        custom: null,
        favorites: null,
      },
      w = {
        all: { ...I, suggested: "suggested", all: "suggested" },
        your_items: { ...I, favorites: "favorites" },
        shared_with_you: I,
      }
    a.d(
      t,
      {},
      {
        h: function (e) {
          let t,
            a,
            r,
            I,
            S,
            A,
            P,
            k,
            E,
            U,
            C = (0, n.c)(57),
            {
              scope: T,
              spacesNavigation: O,
              spacesSelected: M,
              showFavorites: N,
              sitesSelected: R,
              assignmentsEnabled: F,
              assignmentsSelected: D,
            } = e,
            L = (0, o.A)(),
            G = (0, i.Ul)(d.ND),
            H = (0, i.Ul)(f.pagesEnabled$),
            V = (0, i.Ul)(m.GB),
            B = (0, i.Ul)(f.Vy),
            z = null != O,
            Q = "library:collection:shared-with-me" === T.value.directoryId,
            $ = (0, i.Ul)(!Q || d.rf),
            Y = "favorites" === T.value.tab,
            q = null == T.value.directoryId && ("all" === T.value.tab || Y),
            K = "suggested" === T.value.tab && !Q
          if (
            (C[0] !== z ? ((t = z ? [j.ri] : []), (C[0] = z), (C[1] = t)) : (t = C[1]),
            C[2] !== O ? ((a = "tab" === O ? [j.DS] : []), (C[2] = O), (C[3] = a)) : (a = C[3]),
            C[4] !== V || C[5] !== T.value.directoryId || C[6] !== T.value.tab
              ? ((r =
                  V && null == T.value.directoryId && "suggested" === T.value.tab
                    ? j.ri.name
                    : (0, l.jsx)(c.A, { id: "space.home.allTitle", defaultMessage: "All" })),
                (C[4] = V),
                (C[5] = T.value.directoryId),
                (C[6] = T.value.tab),
                (C[7] = r))
              : (r = C[7]),
            C[8] !== r ? ((I = { key: "all", name: r }), (C[8] = r), (C[9] = I)) : (I = C[9]),
            C[10] !== F ||
              C[11] !== D ||
              C[12] !== Y ||
              C[13] !== B ||
              C[14] !== z ||
              C[15] !== T.value.categories ||
              C[16] !== T.value.includePages ||
              C[17] !== T.value.pageTypeFilter ||
              C[18] !== T.value.spaceHomeAll ||
              C[19] !== $ ||
              C[20] !== N ||
              C[21] !== G ||
              C[22] !== H ||
              C[23] !== R ||
              C[24] !== M ||
              C[25] !== K ||
              C[26] !== t ||
              C[27] !== a ||
              C[28] !== I)
          ) {
            A = [
              ...t,
              ...a,
              I,
              ...(0, j.jX)({
                showPages: !!T.value.includePages || Y,
                showDashboards: "available" === T.value.pageTypeFilter || "selected" === T.value.pageTypeFilter,
                showSites: H && "available" === G && $,
                showImages: !0,
              }),
            ]
            let e = T.value.categories,
              n = 1 === e.length ? e[0] : null
            if (
              ((S = "custom"),
              M
                ? (S = "spaces")
                : D
                  ? (S = "assigned")
                  : R
                    ? (S = "sites")
                    : "selected" === T.value.pageTypeFilter
                      ? (S = "page-type")
                      : Y
                        ? (S = 0 === e.length ? "favorites" : "custom")
                        : 0 === e.length
                          ? (S = z && K && !T.value.spaceHomeAll ? "suggested" : "all")
                          : null != n && (S = A.find((e) => e.key === n)?.key ?? "custom"),
              "custom" === S)
            ) {
              let e
              ;(C[31] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = {
                    key: "custom",
                    name: (0, l.jsx)(c.A, { id: "space.home.artifactTabs.filtered", defaultMessage: "Filtered" }),
                  }),
                  (C[31] = e))
                : (e = C[31]),
                A.push(e))
            }
            if (N && !B) {
              let e
              ;(C[32] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = {
                    key: "favorites",
                    name: (0, l.jsx)(c.A, { id: "library.tabs.favorites", defaultMessage: "Favorites" }),
                  }),
                  (C[32] = e))
                : (e = C[32]),
                A.push(e))
            }
            if (F) {
              let e
              ;(C[33] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = {
                    key: "assigned",
                    name: (0, l.jsx)(c.A, { id: "space.home.artifactTabs.assigned", defaultMessage: "Assigned" }),
                  }),
                  (C[33] = e))
                : (e = C[33]),
                A.push(e))
            }
            ;((C[10] = F),
              (C[11] = D),
              (C[12] = Y),
              (C[13] = B),
              (C[14] = z),
              (C[15] = T.value.categories),
              (C[16] = T.value.includePages),
              (C[17] = T.value.pageTypeFilter),
              (C[18] = T.value.spaceHomeAll),
              (C[19] = $),
              (C[20] = N),
              (C[21] = G),
              (C[22] = H),
              (C[23] = R),
              (C[24] = M),
              (C[25] = K),
              (C[26] = t),
              (C[27] = a),
              (C[28] = I),
              (C[29] = S),
              (C[30] = A))
          } else ((S = C[29]), (A = C[30]))
          C[34] !== D ||
          C[35] !== Y ||
          C[36] !== z ||
          C[37] !== T ||
          C[38] !== S ||
          C[39] !== Q ||
          C[40] !== R ||
          C[41] !== K ||
          C[42] !== q
            ? ((P = (e, t) => {
                if (e === S || "custom" === e) return
                if ("spaces" === e) return void (0, h.zl)(T, (0, b.tw)())
                if ("suggested" === e && !K)
                  return void (0, h.zl)(T, (0, b.QB)("suggested", [], null, T.value.search, T.value.sources))
                if ("assigned" === e) return void (0, h.zl)(T, "/space?view=assigned")
                let a = (a) => {
                  let l = "all"
                  q ? (l = "your_items") : Q && (l = "shared_with_you")
                  let n = w[l],
                    r = n[S],
                    s = n[e],
                    i =
                      !(z && ("all" === e || "all" === S)) &&
                      "/space" === T.value.basePath &&
                      (Q || q || (null == T.value.directoryId && "suggested" === T.value.tab)),
                    o = "favorites" === e || "favorites" === S,
                    c = Q && ("sites" === e || "sites" === S),
                    u =
                      "images" === e &&
                      ("suggested" === S || "all" === S) &&
                      !R &&
                      !D &&
                      T.get(x.eR) &&
                      (0, y.ao)(T) &&
                      T.get(x.ud)
                  ;(0, h.zl)(T, a, {
                    onAccepted:
                      i &&
                      null != r &&
                      null != s &&
                      (!o || T.get(g._)) &&
                      (!c || ("available" === T.get(d.ND) && T.get(d.rf)))
                        ? () => {
                            ;((0, v.AT)(T, l, r, s, a, t), u && (0, y.r1)(T, { href: a, startedAt: t }))
                          }
                        : void 0,
                  })
                }
                if ("sites" === e) {
                  let e = new URL(
                    (0, h.SE)({
                      ...T.value,
                      tab: Y ? "all" : T.value.tab,
                      categories: [],
                      sources: [],
                      suggestedProvider: void 0,
                    }),
                    "https://chatgpt.com",
                  )
                  ;(e.searchParams.set("artifact", "sites"), a(e.pathname + e.search))
                  return
                }
                let l = T.value.tab
                if ("favorites" === e || Y) {
                  let t = "favorites" === e ? "favorites" : "all"
                  ;(t !== l && ((0, p.np)(T, { category: t }), (0, h.me)(T, { lastTab: t })), (l = t))
                }
                let n = "page-type" === e,
                  r = "suggested" === e || "all" === e || "favorites" === e ? [] : [n ? "pages" : e]
                "favorites" === e || n || s()(r, T.value.categories) || (0, p.np)(T, { fileTypes: r })
                let i = (0, h.SE)({
                  ...T.value,
                  tab: l,
                  categories: r,
                  spaceHomeAll: z && "all" === e,
                  pageTypeFilter: n ? "selected" : void 0,
                  sources: l !== T.value.tab ? [] : T.value.sources,
                })
                a("/space" === i ? "/space?tab=suggested" : i)
              }),
              (C[34] = D),
              (C[35] = Y),
              (C[36] = z),
              (C[37] = T),
              (C[38] = S),
              (C[39] = Q),
              (C[40] = R),
              (C[41] = K),
              (C[42] = q),
              (C[43] = P))
            : (P = C[43])
          let W = P
          ;(C[44] !== L
            ? ((k = L.formatMessage({ id: "space.home.artifactTabs.label", defaultMessage: "Artifact types" })),
              (C[44] = L),
              (C[45] = k))
            : (k = C[45]),
            C[46] !== W || C[47] !== S || C[48] !== k || C[49] !== A
              ? ((E = { ariaLabel: k, tabs: A, selectedKey: S, onSelect: W }),
                (C[46] = W),
                (C[47] = S),
                (C[48] = k),
                (C[49] = A),
                (C[50] = E))
              : (E = C[50]))
          let Z = E
          return (
            C[51] !== Z || C[52] !== z || C[53] !== T || C[54] !== S || C[55] !== O
              ? ((U = z
                  ? (0, l.jsx)(_.H, {
                      onTabHover: (e) => {
                        e !== S &&
                          T.get(h.Q0) &&
                          ("all" === e || "pages" === e || "presentations" === e || "spreadsheets" === e) &&
                          T.set(h.G1, e)
                      },
                      spaceSwitcher: "tab" === O ? null : O,
                      ...Z,
                    })
                  : (0, l.jsx)(u.t, { variant: "browse", scrollable: !0, ...Z })),
                (C[51] = Z),
                (C[52] = z),
                (C[53] = T),
                (C[54] = S),
                (C[55] = O),
                (C[56] = U))
              : (U = C[56]),
            U
          )
        },
      },
    )
  },
  YYHB(e, t, a) {
    a.a(e, async function (e, l) {
      try {
        var n = a("alUj"),
          r = a("niyd"),
          s = a("RqCy"),
          i = a("fo2r"),
          o = a("AApV"),
          c = a("VsZQ"),
          d = a("Uokk"),
          u = a("H5Qk"),
          p = a("To5n"),
          h = a("Y5Sy"),
          g = a("p690"),
          m = a("SPnB"),
          f = a("wKT5"),
          v = a("Bbed"),
          y = a("PkPj"),
          b = a("V080"),
          x = a("uNsz"),
          _ = a("cGrE"),
          j = a("TCFx"),
          I = a("jU86"),
          w = a("QufO"),
          S = a("fhVa"),
          A = a("dLIb"),
          P = a("C1yV"),
          k = a("M4Gn"),
          E = a("vGxR"),
          U = a("u878"),
          C = a("elmM"),
          T = a("OWtl"),
          O = a("khOd"),
          M = a("OMIV"),
          N = a("mroC"),
          R = a("e1xH"),
          F = a("ARUL"),
          D = a("lJyx"),
          L = a("f67h"),
          G = a("VQtk"),
          H = a("reVW"),
          V = a("EWUC"),
          B = a("FiJQ"),
          z = a("D14d"),
          Q = a("FEDd"),
          $ = a("nJVl"),
          Y = a("iC9N"),
          q = a("XLpt"),
          K = a("xt7w"),
          W = a("LwtL"),
          Z = a("ZKw1"),
          J = a("OSk5"),
          X = a("cGnG"),
          ee = a("SEOK"),
          et = a("l7Ch"),
          ea = a("vcr8"),
          el = a("rIom"),
          en = a("HUbZ"),
          er = a("CJ4l"),
          es = a("Waus"),
          ei = a("GeyJ"),
          eo = a("Pr1E"),
          ec = a("VvQU"),
          ed = a("ttq5"),
          eu = a("R2cU"),
          ep = a("sjQG"),
          eh = e([S])
        S = (eh.then ? (await eh)() : eh)[0]
        let e_ = (0, v._)(async () => (await a.e(828040).then(() => a("gp3f"))).AssignedTaskList),
          ej = (0, v._)(async () => (await a.e(977756).then(() => a("c110"))).AssignedTaskFilters),
          eI = (0, v._)(async () => (await Promise.resolve().then(() => a("LgX3"))).SlateSpaceCreateMenu),
          ew = (0, v._)(async () => (await a.e(730972).then(() => a("kXqA"))).SpaceDirectory)
        function eg(e) {
          return e.items.length > 0
        }
        function em(e) {
          let t,
            a = (0, r.c)(25),
            { browse: l, collection: s, inlineSites: i, view: o, slides: u, pinsEnabled: p, activePinnedFilter: h } = e,
            g = (0, c.A)()
          if (l.deleted) {
            let e
            return (
              a[0] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, n.jsx)(d.A, { id: "libraryNext.title.trash", defaultMessage: "Trash" })), (a[0] = e))
                : (e = a[0]),
              e
            )
          }
          let m = "files" === o ? eS.files : eS.all
          if (null != l.directoryId && ("files" === o || "library:collection:shared-with-me" !== l.directoryId)) {
            let e, t
            return (
              a[1] !== g || a[2] !== m ? ((e = g.formatMessage(m)), (a[1] = g), (a[2] = m), (a[3] = e)) : (e = a[3]),
              a[4] !== e ? ((t = (0, n.jsx)(k.e9, { rootName: e })), (a[4] = e), (a[5] = t)) : (t = a[5]),
              t
            )
          }
          if (null != s) {
            let e,
              t,
              r,
              o = l.categories
            if (i) {
              let e
              ;(a[6] === Symbol.for("react.memo_cache_sentinel") ? ((e = ["sites"]), (a[6] = e)) : (e = a[6]), (o = e))
            } else if ("selected" === l.pageTypeFilter) {
              let e
              ;(a[7] === Symbol.for("react.memo_cache_sentinel") ? ((e = [f.fX]), (a[7] = e)) : (e = a[7]), (o = e))
            }
            let c = "favorites" === l.tab
            a[8] !== s
              ? ((e =
                  $.YO.find((e) => {
                    let { key: t } = e
                    return t === s
                  }) ?? $.YO["0"]),
                (a[8] = s),
                (a[9] = e))
              : (e = a[9])
            let u = e
            return (
              a[10] !== h || a[11] !== s || a[12] !== c || a[13] !== g || a[14] !== p || a[15] !== u || a[16] !== o
                ? ((t =
                    p && ("suggested" !== s || h) && (o.length > 0 || c)
                      ? (0, $.eL)(g, c ? "favorites" : s, o)
                      : (0, n.jsx)(d.A, { ...u.message })),
                  (a[10] = h),
                  (a[11] = s),
                  (a[12] = c),
                  (a[13] = g),
                  (a[14] = p),
                  (a[15] = u),
                  (a[16] = o),
                  (a[17] = t))
                : (t = a[17]),
              a[18] !== t ? ((r = (0, n.jsx)(n.Fragment, { children: t })), (a[18] = t), (a[19] = r)) : (r = a[19]),
              r
            )
          }
          if (u) {
            let e
            return (
              a[20] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, n.jsx)(d.A, { ...X.Lt.presentations })), (a[20] = e))
                : (e = a[20]),
              e
            )
          }
          if ("images" === o || ("sites" === o && !i)) {
            let e,
              t = X.Lt[o]
            return (a[21] !== t ? ((e = (0, n.jsx)(d.A, { ...t })), (a[21] = t), (a[22] = e)) : (e = a[22]), e)
          }
          return (a[23] !== m ? ((t = (0, n.jsx)(d.A, { ...m })), (a[23] = m), (a[24] = t)) : (t = a[24]), t)
        }
        function ef(e) {
          return null != e && "native" !== (0, j.oh)(e)
        }
        function ev(e) {
          let t,
            a,
            l,
            s,
            o,
            c,
            d = (0, r.c)(18),
            { slides: u, view: p, pathname: h, showActivity: g, onOpenPage: m, isCurrent: f } = e,
            v = (0, i.gh)(I.Qy)
          d[0] !== v
            ? ((a = (t = v.getOwnValue(I.Qy)).spaceHomeFolder && !ef(t.directoryId)),
              (d[0] = v),
              (d[1] = t),
              (d[2] = a))
            : ((t = d[1]), (a = d[2]))
          let y = a
          d[3] !== h || d[4] !== u || d[5] !== p
            ? ((l = (0, n.jsx)(ey, { slides: u, view: p, pathname: h })),
              (d[3] = h),
              (d[4] = u),
              (d[5] = p),
              (d[6] = l))
            : (l = d[6])
          let b = l
          return (
            d[7] !== t || d[8] !== b || d[9] !== y
              ? ((s = y
                  ? (0, n.jsx)(i.Ui, {
                      scope: I.Qy,
                      value: { ...t, search: "", categories: [], sources: [] },
                      children: b,
                    })
                  : b),
                (d[7] = t),
                (d[8] = b),
                (d[9] = y),
                (d[10] = s))
              : (s = d[10]),
            d[11] !== f || d[12] !== m || d[13] !== g
              ? ((o = g ? (0, n.jsx)(U.F, { onOpenPage: m, isCurrent: f }) : null),
                (d[11] = f),
                (d[12] = m),
                (d[13] = g),
                (d[14] = o))
              : (o = d[14]),
            d[15] !== s || d[16] !== o
              ? ((c = (0, n.jsxs)(n.Fragment, { children: [s, o] })), (d[15] = s), (d[16] = o), (d[17] = c))
              : (c = d[17]),
            c
          )
        }
        function ey(e) {
          let t,
            a = (0, r.c)(13),
            { slides: l, view: s, pathname: o } = e,
            { value: c } = (0, i.gh)(I.Qy),
            { directoryId: d, basePath: u, deleted: p } = c,
            g = null == s && null != d && (0, x.Tf)(d, u),
            m = (0, i.Ul)(R.Vy),
            f = m && c.spaceHomeFolder && g,
            v = (0, i.Ul)(f ? E.hv : null),
            y = (0, i.Ul)(!!m && "/space" === u && (null == s || "sites" === s) && h.S5),
            _ = (0, i.Ul)(E.uw)
          if ((0, i.Ul)(!_ && E.wh) && (null == s || "files" === s)) {
            let e
            return (a[0] !== y ? ((e = y ? null : (0, n.jsx)(b.JA, {})), (a[0] = y), (a[1] = e)) : (e = a[1]), e)
          }
          if (!_ || p || ef(d)) return null
          if (y || (f && null == v)) {
            let e
            return (
              a[2] !== y ? ((e = (0, n.jsx)(q.b, { seatBlocksEdits: y })), (a[2] = y), (a[3] = e)) : (e = a[3]),
              e
            )
          }
          if (l) {
            let e
            return (
              a[4] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, n.jsx)(eI, { action: "slides" })), (a[4] = e))
                : (e = a[4]),
              e
            )
          }
          if ("images" === s) {
            let e
            return (
              a[5] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, n.jsx)(eI, { action: "images" })), (a[5] = e))
                : (e = a[5]),
              e
            )
          }
          if (
            "sites" === s ||
            (null == s && ("/space" === o || null == d || "library:collection:shared-with-me" === d))
          ) {
            let e
            return (
              a[6] !== u || a[7] !== m
                ? ((e =
                    m && "/space" === u
                      ? (0, n.jsx)(i.Ui, {
                          scope: I.Qy,
                          value: { ...(0, I.ER)("/space", "", "/space"), entrySurface: "spaces" },
                          children: (0, n.jsx)(eI, {}),
                        })
                      : (0, n.jsx)(eI, {})),
                  (a[6] = u),
                  (a[7] = m),
                  (a[8] = e))
                : (e = a[8]),
              e
            )
          }
          if (g) {
            let e
            return (
              a[9] !== d ? ((e = (0, n.jsx)(eI, { parentFolderId: d })), (a[9] = d), (a[10] = e)) : (e = a[10]),
              e
            )
          }
          let j = null == s ? "space" : void 0
          return (
            a[11] !== j
              ? ((t = (0, n.jsx)(b.Rr, { variant: j, compactOnMobile: !0, showNote: !1 })), (a[11] = j), (a[12] = t))
              : (t = a[12]),
            t
          )
        }
        function eb(e) {
          let t,
            a,
            l,
            s,
            o,
            c,
            d,
            u,
            p,
            h,
            g = (0, r.c)(44),
            {
              collectionTabs: m,
              collectionFilter: f,
              responsive: v,
              providerViews: b,
              showArtifactTabs: x,
              assignmentFilters: j,
              pin: S,
              viewMode: A,
              slides: k,
              trackHomeClick: E,
            } = e,
            U = (0, i.gh)(I.Qy),
            C = (0, i.Ul)(I.eY),
            T = (0, i.Ul)(!0 === U.value.spaceHomeFolder && "recent" !== U.value.tab && ("grid" === A || w.sd))
          g[0] !== U.value
            ? ((t = U.value.spaceHomeFolder && !(0, $.Cl)(U.value)), (g[0] = U.value), (g[1] = t))
            : (t = g[1])
          let O = t,
            M = x || O,
            N = null != j,
            R = !0 === U.value.imageSourceTabs
          g[2] !== U.value || g[3] !== N || g[4] !== T || g[5] !== R || g[6] !== M
            ? ((a = !N && !R && (!M || T || (0, I.cZ)(U.value))),
              (g[2] = U.value),
              (g[3] = N),
              (g[4] = T),
              (g[5] = R),
              (g[6] = M),
              (g[7] = a))
            : (a = g[7])
          let F = a,
            D = null
          if (null != f) {
            let e
            ;(g[8] !== f ? ((e = (0, n.jsx)(Q.D, { selectedKey: f })), (g[8] = f), (g[9] = e)) : (e = g[9]), (D = e))
          } else if (F && (0, I.BG)(U.value)) {
            let e, t
            g[10] !== b || g[11] !== T
              ? ((e = T ? (0, n.jsx)(ec.$f, {}) : b), (g[10] = b), (g[11] = T), (g[12] = e))
              : (e = g[12])
            let a = !k && !M
            ;(g[13] !== e || g[14] !== a
              ? ((t = (0, n.jsx)(P.d5, { providerViews: e, showCategoryFilters: a })),
                (g[13] = e),
                (g[14] = a),
                (g[15] = t))
              : (t = g[15]),
              (D = t))
          }
          ;(g[16] !== E
            ? ((l = E && (0, n.jsx)(L.k, { milestone: "interactive" })), (g[16] = E), (g[17] = l))
            : (l = g[17]),
            g[18] !== m || g[19] !== O
              ? ((s = O ? (0, n.jsx)(ed.$, {}) : m), (g[18] = m), (g[19] = O), (g[20] = s))
              : (s = g[20]))
          let G = v || U.value.spaceHomeFolder ? "ms-auto min-w-0" : "min-w-0 flex-auto"
          ;(g[21] !== f || g[22] !== v || g[23] !== F || g[24] !== M || g[25] !== k
            ? ((o =
                (F || null != f) &&
                (0, n.jsx)(P.lr, { showCategoryFilters: !k && !M, getSourceFilterHref: v ? $.cf : void 0 })),
              (g[21] = f),
              (g[22] = v),
              (g[23] = F),
              (g[24] = M),
              (g[25] = k),
              (g[26] = o))
            : (o = g[26]),
            g[27] !== S ? ((c = S && (0, n.jsx)(et.C, { ...S })), (g[27] = S), (g[28] = c)) : (c = g[28]))
          let H = j ?? D,
            V = C || N ? null : A
          return (
            g[29] !== U
              ? ((d = (e) => {
                  ;((0, _.np)(U, { layout: e }), (0, I.ul)(U, e))
                }),
                (g[29] = U),
                (g[30] = d))
              : (d = g[30]),
            g[31] !== d || g[32] !== o || g[33] !== c || g[34] !== H || g[35] !== V
              ? ((u = (0, n.jsx)(ep.G, { filterTags: o, pin: c, filters: H, viewMode: V, onViewModeChange: d })),
                (g[31] = d),
                (g[32] = o),
                (g[33] = c),
                (g[34] = H),
                (g[35] = V),
                (g[36] = u))
              : (u = g[36]),
            g[37] !== u || g[38] !== G
              ? ((p = (0, n.jsx)("div", { className: G, children: u })), (g[37] = u), (g[38] = G), (g[39] = p))
              : (p = g[39]),
            g[40] !== p || g[41] !== l || g[42] !== s
              ? ((h = (0, n.jsx)("div", {
                  className: "w-full",
                  children: (0, n.jsxs)(y.uC, { inset: !1, wrap: !0, children: [l, s, p] }),
                })),
                (g[40] = p),
                (g[41] = l),
                (g[42] = s),
                (g[43] = h))
              : (h = g[43]),
            h
          )
        }
        function ex(e) {
          let t,
            a,
            l,
            s = (0, r.c)(21),
            {
              spacesNavigation: o,
              showArtifactTabs: c,
              showFavorites: d,
              showAssignmentTab: u,
              showAssignments: p,
              showProviderBrowseTabs: h,
              slides: g,
              view: m,
              legacyFileTab: f,
            } = e,
            v = (0, i.gh)(I.Qy),
            y = !0 === v.value.imageSourceTabs,
            b = h || (0, $.ZU)(v.value, m)
          if (c) {
            let e
            ;(s[0] !== v || s[1] !== u || s[2] !== p || s[3] !== d || s[4] !== o
              ? ((e = (0, n.jsx)(B.h, {
                  scope: v,
                  spacesNavigation: o,
                  showFavorites: d,
                  assignmentsEnabled: u,
                  assignmentsSelected: p,
                })),
                (s[0] = v),
                (s[1] = u),
                (s[2] = p),
                (s[3] = d),
                (s[4] = o),
                (s[5] = e))
              : (e = s[5]),
              (t = e))
          } else if (g) {
            let e
            ;(s[6] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, n.jsx)(er.i, {})), (s[6] = e)) : (e = s[6]),
              (t = e))
          } else if ("images" === m && y) {
            let e
            ;(s[7] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, n.jsx)(W.c, {})), (s[7] = e)) : (e = s[7]),
              (t = e))
          } else if (!g && !b && !v.value.deleted && (!v.value.search || f) && null == v.value.directoryId) {
            let e, a, l
            ;(s[8] !== v
              ? ((e = (e) => (0, _.np)(v, { category: e })),
                (a = (e) => (0, I.zl)(v, e)),
                (s[8] = v),
                (s[9] = e),
                (s[10] = a))
              : ((e = s[9]), (a = s[10])),
              s[11] !== f || s[12] !== v.value || s[13] !== e || s[14] !== a
                ? ((l = (0, n.jsx)(k.I2, {
                    basePath: v.value.basePath,
                    browseLocation: v.value,
                    selectedKey: v.value.tab,
                    preserveSearch: f,
                    onFileTabSelect: e,
                    onNavigate: a,
                  })),
                  (s[11] = f),
                  (s[12] = v.value),
                  (s[13] = e),
                  (s[14] = a),
                  (s[15] = l))
                : (l = s[15]),
              (t = l))
          }
          if (null == t && !h) return null
          let x = null != o ? "min-w-0 grow basis-72" : "min-w-0 flex-auto overflow-x-auto"
          return (
            s[16] !== t ? ((a = t ?? (0, n.jsx)(en.K, {})), (s[16] = t), (s[17] = a)) : (a = s[17]),
            s[18] !== x || s[19] !== a
              ? ((l = (0, n.jsx)("div", { className: x, children: a })), (s[18] = x), (s[19] = a), (s[20] = l))
              : (l = s[20]),
            l
          )
        }
        let eS = (0, u.YK)({
          files: { id: "codex.space.files.title", defaultMessage: "Files" },
          all: { id: "space.home.allTitle", defaultMessage: "All" },
        })
        ;(a.d(
          t,
          {},
          {
            m: function (e) {
              let t,
                a,
                l,
                u,
                h,
                f,
                v,
                y,
                b,
                x,
                j,
                w,
                P,
                E,
                U,
                L,
                q,
                W,
                et,
                er,
                ed,
                ep,
                eh,
                ef,
                ey = (0, r.c)(164),
                {
                  routeScope: eI,
                  tabId: eS,
                  embedded: eA,
                  isVisible: eP,
                  trackHomeClick: ek,
                  inlineSites: eE,
                  spacesSelected: eU,
                  collectionHref: eC,
                  navigation: eT,
                  view: eO,
                  url: eM,
                  onOpenItem: eN,
                  isCurrent: eR,
                } = e,
                eF = (0, i.gh)(I.Qy),
                eD = (0, i.gh)(T.u),
                eL = ek ? eF.get(D.a)?.startRender() : void 0,
                eG = (0, c.A)(),
                eH = (0, p.zy)(),
                eV = (0, o.useRef)(null),
                { accountId: eB, userId: ez, includePages: eQ } = eF.value,
                e$ = !eA && eQ && eC === eH.pathname + eH.search
              ;(ey[0] !== eB || ey[1] !== eD || ey[2] !== eH || ey[3] !== e$ || ey[4] !== ez
                ? ((t = () => {
                    let e = eV.current
                    if (e$ && null != e) return (0, ee.wU)(eD, e, eH, { accountId: eB, userId: ez })
                  }),
                  (a = [eB, eD, eH, e$, ez]),
                  (ey[0] = eB),
                  (ey[1] = eD),
                  (ey[2] = eH),
                  (ey[3] = e$),
                  (ey[4] = ez),
                  (ey[5] = t),
                  (ey[6] = a))
                : ((t = ey[5]), (a = ey[6])),
                (0, o.useLayoutEffect)(t, a))
              let eY = (0, i.Ul)(R.GU),
                eq = "enabled" === eY,
                eK = (0, i.Ul)(K.ul)
              ey[7] !== eE ||
              ey[8] !== eO ||
              ey[9] !== eF.value.deleted ||
              ey[10] !== eF.value.directoryId ||
              ey[11] !== eM.searchParams
                ? ((l =
                    !eE &&
                    null == eO &&
                    !eF.value.deleted &&
                    "library:collection:shared-with-me" === eF.value.directoryId &&
                    "sites" === eM.searchParams.get("artifact")),
                  (ey[7] = eE),
                  (ey[8] = eO),
                  (ey[9] = eF.value.deleted),
                  (ey[10] = eF.value.directoryId),
                  (ey[11] = eM.searchParams),
                  (ey[12] = l))
                : (l = ey[12])
              let eW = l,
                eZ = (0, i._U)(eW && eq ? M.dx : null, "476199071"),
                eJ = "loading" === eY || eZ
              ;(ey[13] !== eC || ey[14] !== eR || ey[15] !== eF || ey[16] !== eW || ey[17] !== eJ
                ? ((u = () => {
                    if (!eW || eJ || null == eC || eR?.() === !1) return
                    let e = eF.get(F.h1)
                    e?.visit === (0, F.OK)(eF) && e.targetHref === (0, F.gK)(eC) && e.cancel("eligibility_denied")
                  }),
                  (h = [eC, eR, eF, eW, eJ]),
                  (ey[13] = eC),
                  (ey[14] = eR),
                  (ey[15] = eF),
                  (ey[16] = eW),
                  (ey[17] = eJ),
                  (ey[18] = u),
                  (ey[19] = h))
                : ((u = ey[18]), (h = ey[19])),
                (0, o.useEffect)(u, h),
                ey[20] !== eM.pathname
                  ? ((f = (0, H.GD)(eM.pathname)), (ey[20] = eM.pathname), (ey[21] = f))
                  : (f = ey[21]))
              let eX = f,
                e0 = eq && null == eO && eX && ("images" === eF.value.tab || "folders" === eF.value.tab)
              ey[22] !== eE || ey[23] !== e0 || ey[24] !== eO
                ? ((v = eO),
                  eE ? (v = "sites") : e0 && (v = "files"),
                  (ey[22] = eE),
                  (ey[23] = e0),
                  (ey[24] = eO),
                  (ey[25] = v))
                : (v = ey[25])
              let e1 = (0, i.Ul)("sites" === v ? g.x : I.YH),
                e2 = (0, i.Ul)(!(null == eC || !eF.value.includePages || "grid" !== e1 || (0, es.D)(eF.value)) && R.wr)
              ;(ey[26] !== e2
                ? ((y = () => {
                    e2 && G.I.prefetch()
                  }),
                  (b = [e2]),
                  (ey[26] = e2),
                  (ey[27] = y),
                  (ey[28] = b))
                : ((y = ey[27]), (b = ey[28])),
                (0, o.useEffect)(y, b))
              let e3 = (0, i.Ul)(O.GB),
                e5 = (0, i.Ul)(R.CY)
              ey[29] !== e5 || ey[30] !== eF.value || ey[31] !== v
                ? ((x = e5 && "slides" === v && (0, es.D)(eF.value)),
                  (ey[29] = e5),
                  (ey[30] = eF.value),
                  (ey[31] = v),
                  (ey[32] = x))
                : (x = ey[32])
              let e4 = x,
                e6 =
                  eq &&
                  !eK &&
                  (null == v || eE) &&
                  !eF.value.deleted &&
                  (null == eF.value.directoryId || "library:collection:shared-with-me" === eF.value.directoryId),
                e7 = (0, i.Ul)(!!e6 && null != eC && K.UI),
                e8 =
                  e6 &&
                  !eU &&
                  "/space" === eF.value.basePath &&
                  null == eF.value.directoryId &&
                  "suggested" === eF.value.tab,
                e9 = null != eC
              ey[33] !== e8 || ey[34] !== eH.key || ey[35] !== e9 || ey[36] !== eM
                ? ((j = { allCollection: e8, isCollectionActive: e9, locationKey: eH.key, url: eM }),
                  (ey[33] = e8),
                  (ey[34] = eH.key),
                  (ey[35] = e9),
                  (ey[36] = eM),
                  (ey[37] = j))
                : (j = ey[37])
              let { showAssignments: te, showAssignmentTab: tt } = (function (e) {
                  let t,
                    a,
                    l,
                    n,
                    s,
                    c = (0, r.c)(14),
                    { allCollection: d, isCollectionActive: u, locationKey: p, url: h } = e,
                    g = (0, i.gh)(I.Qy),
                    m = (0, i.Ul)(!!d && R.K8),
                    f = (0, i.Ul)(m && u ? N.kA : void 0)
                  c[0] !== m || c[1] !== h.searchParams
                    ? ((t = m && "assigned" === h.searchParams.get("view")),
                      (c[0] = m),
                      (c[1] = h.searchParams),
                      (c[2] = t))
                    : (t = c[2])
                  let v = t,
                    y = (0, i._U)(v && u ? N.iR : null, `${p}:${h.pathname}${h.search}`)
                  c[3] !== y
                    ? ((a = y?.isSuccess === !0 && y.isFetchedAfterMount && !y.isFetching && !y.data.pages.some(eg)),
                      (c[3] = y),
                      (c[4] = a))
                    : (a = c[4])
                  let b = a,
                    x = !0 === f || v
                  return (
                    c[5] !== b || c[6] !== g || c[7] !== h.pathname || c[8] !== h.search
                      ? ((l = () => {
                          b && (0, I.zl)(g, "/space", { expectedUrl: h.pathname + h.search, replace: !0 })
                        }),
                        (n = [b, g, h.pathname, h.search]),
                        (c[5] = b),
                        (c[6] = g),
                        (c[7] = h.pathname),
                        (c[8] = h.search),
                        (c[9] = l),
                        (c[10] = n))
                      : ((l = c[9]), (n = c[10])),
                    (0, o.useEffect)(l, n),
                    c[11] !== x || c[12] !== v
                      ? ((s = { showAssignments: v, showAssignmentTab: x }), (c[11] = x), (c[12] = v), (c[13] = s))
                      : (s = c[13]),
                    s
                  )
                })(j),
                [ta, tl] = (0, o.useState)("all"),
                [tn, tr] = (0, o.useState)("all"),
                [ts, ti] = (0, o.useState)(""),
                to = eM.pathname + eM.search
              ;(ey[38] !== eA || ey[39] !== eP || ey[40] !== eF || ey[41] !== e6 || ey[42] !== to
                ? ((w = () => {
                    if (!e6 || eA || !eP) return
                    let e = (e, t) => {
                      t === to &&
                        eF.value.accountId === eF.get(m.chatGptAuthenticatedAccountId$) &&
                        eF.value.userId === eF.get(m.chatGptAuthenticatedUserId$) &&
                        ("clear-filters" === e
                          ? (eF.value.categories.length > 0 && (0, _.np)(eF, { fileTypes: [] }),
                            eF.value.sources.length > 0 && (0, _.np)(eF, { sources: [] }))
                          : (0, _.np)(eF, { category: e }))
                    }
                    return (
                      eF.set(z.t, () => e),
                      () => {
                        eF.get(z.t) === e && eF.set(z.t, null)
                      }
                    )
                  }),
                  (P = [eA, eP, eF, e6, to]),
                  (ey[38] = eA),
                  (ey[39] = eP),
                  (ey[40] = eF),
                  (ey[41] = e6),
                  (ey[42] = to),
                  (ey[43] = w),
                  (ey[44] = P))
                : ((w = ey[43]), (P = ey[44])),
                (0, o.useEffect)(w, P),
                ey[45] !== eG
                  ? ((E = eG.formatMessage({ id: "space.list.searchPlaceholder", defaultMessage: "Search" })),
                    (ey[45] = eG),
                    (ey[46] = E))
                  : (E = ey[46]))
              let tc = E,
                td = !e3,
                tu = eT?.onOpenPage
              ey[47] !== eR || ey[48] !== e4 || ey[49] !== td || ey[50] !== tu || ey[51] !== eM.pathname || ey[52] !== v
                ? ((U = (0, n.jsx)(ev, {
                    slides: e4,
                    view: v,
                    pathname: eM.pathname,
                    showActivity: td,
                    onOpenPage: tu,
                    isCurrent: eR,
                  })),
                  (ey[47] = eR),
                  (ey[48] = e4),
                  (ey[49] = td),
                  (ey[50] = tu),
                  (ey[51] = eM.pathname),
                  (ey[52] = v),
                  (ey[53] = U))
                : (U = ey[53])
              let tp = U,
                th = e6 ? (0, $.Qv)(eF.value, eM.pathname, eM.searchParams) : null,
                tg = (0, i.Ul)(R.Vy),
                tm = eK || e3 || (null != v && !eE) || te || (tg && null == th) ? null : (0, $.dm)(eF.value, th),
                tf = null != tm ? th : null,
                tv = tg && null != tf,
                ty = e8 || (tg && null != th),
                tb = (0, i.Ul)(!!tv && !eA && R.nB),
                tx = (0, i.Ul)(!!tb && R.jv),
                t_ = (0, s.yv)(tb ? ei.a : null)
              ey[54] !== eU || ey[55] !== t_
                ? ((L = t_ && (0, n.jsx)(Z.u, { directory: eU, visitKey$: t_ })),
                  (ey[54] = eU),
                  (ey[55] = t_),
                  (ey[56] = L))
                : (L = ey[56])
              let tj = L,
                tI = tv ? (tj ?? "tab") : null,
                tw = (0, i.Ul)(R.jf)
              ey[57] !== th || ey[58] !== eE || ey[59] !== tw || ey[60] !== eF.value || ey[61] !== te || ey[62] !== eU
                ? ((q = !tw || null == th || te || eU ? null : (0, el.L)(eF.value, eE)),
                  (ey[57] = th),
                  (ey[58] = eE),
                  (ey[59] = tw),
                  (ey[60] = eF.value),
                  (ey[61] = te),
                  (ey[62] = eU),
                  (ey[63] = q))
                : (q = ey[63])
              let tS = q,
                tA = (0, i.Ul)(null != tS ? ea.Iz : null)
              ey[64] !== eH.state?.spacePinnedFilterId || ey[65] !== tS || ey[66] !== tA
                ? ((W =
                    null != tS &&
                    tA?.some((e) => e.href === tS && (e.id ?? e.href) === eH.state?.spacePinnedFilterId) === !0),
                  (ey[64] = eH.state?.spacePinnedFilterId),
                  (ey[65] = tS),
                  (ey[66] = tA),
                  (ey[67] = W))
                : (W = ey[67])
              let tP = W
              ey[68] !== tS || ey[69] !== tA
                ? ((et = null != tS && null != tA ? { href: tS, saved: tA.some((e) => e.href === tS) } : null),
                  (ey[68] = tS),
                  (ey[69] = tA),
                  (ey[70] = et))
                : (et = ey[70])
              let tk = et
              if (eK) {
                let e
                ;(ey[71] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, n.jsx)(d.A, { id: "library.tabs.favorites", defaultMessage: "Favorites" })), (ey[71] = e))
                  : (e = ey[71]),
                  (er = e))
              } else if (null != tm) {
                let e
                ;(ey[72] !== tx || ey[73] !== eF
                  ? ((e = tx
                      ? (0, n.jsx)("span", {
                          className: "inline-block",
                          ref: (e) => (0, eo.f)(eF, e),
                          children: (0, n.jsx)(d.A, { ...X.Yb }),
                        })
                      : (0, n.jsx)(d.A, { ...X.Yb })),
                    (ey[72] = tx),
                    (ey[73] = eF),
                    (ey[74] = e))
                  : (e = ey[74]),
                  (er = e))
              } else {
                let e
                ;(ey[75] !== tP ||
                ey[76] !== th ||
                ey[77] !== eE ||
                ey[78] !== tw ||
                ey[79] !== eF.value ||
                ey[80] !== e4 ||
                ey[81] !== v
                  ? ((e = (0, n.jsx)(em, {
                      browse: eF.value,
                      collection: th,
                      inlineSites: eE,
                      view: v,
                      slides: e4,
                      pinsEnabled: tw,
                      activePinnedFilter: tP,
                    })),
                    (ey[75] = tP),
                    (ey[76] = th),
                    (ey[77] = eE),
                    (ey[78] = tw),
                    (ey[79] = eF.value),
                    (ey[80] = e4),
                    (ey[81] = v),
                    (ey[82] = e))
                  : (e = ey[82]),
                  (er = e))
              }
              if (eU) {
                let e,
                  t,
                  a,
                  l = eT?.onOpenSpace
                return (
                  ey[83] !== eM.searchParams
                    ? ((e = eM.searchParams.get("space_search") ?? ""), (ey[83] = eM.searchParams), (ey[84] = e))
                    : (e = ey[84]),
                  ey[85] !== eF || ey[86] !== e7 || ey[87] !== tj
                    ? ((t =
                        tj ??
                        (0, n.jsx)(B.h, { scope: eF, showFavorites: e7, spacesNavigation: "tab", spacesSelected: !0 })),
                      (ey[85] = eF),
                      (ey[86] = e7),
                      (ey[87] = tj),
                      (ey[88] = t))
                    : (t = ey[88]),
                  ey[89] !== tp ||
                  ey[90] !== eR ||
                  ey[91] !== eP ||
                  ey[92] !== l ||
                  ey[93] !== e ||
                  ey[94] !== t ||
                  ey[95] !== er ||
                  ey[96] !== e1
                    ? ((a = (0, n.jsx)(ew, {
                        active: eP,
                        isCurrent: eR,
                        title: er,
                        actions: tp,
                        onOpenSpace: l,
                        viewMode: e1,
                        query: e,
                        tabs: t,
                      })),
                      (ey[89] = tp),
                      (ey[90] = eR),
                      (ey[91] = eP),
                      (ey[92] = l),
                      (ey[93] = e),
                      (ey[94] = t),
                      (ey[95] = er),
                      (ey[96] = e1),
                      (ey[97] = a))
                    : (a = ey[97]),
                  a
                )
              }
              if ("sites" === v && !eK) {
                let e
                return (
                  ey[98] !== tp ||
                  ey[99] !== tf ||
                  ey[100] !== eC ||
                  ey[101] !== eA ||
                  ey[102] !== e3 ||
                  ey[103] !== eE ||
                  ey[104] !== eR ||
                  ey[105] !== eP ||
                  ey[106] !== tk ||
                  ey[107] !== eI ||
                  ey[108] !== ty ||
                  ey[109] !== tt ||
                  ey[110] !== e7 ||
                  ey[111] !== tI ||
                  ey[112] !== er ||
                  ey[113] !== eM ||
                  ey[114] !== e1
                    ? ((e = (0, n.jsx)(eu.h, {
                        routeScope: eI,
                        url: eM,
                        inlineSites: eE,
                        collectionHref: eC,
                        collectionFilter: tf,
                        spacesNavigation: tI,
                        embedded: eA,
                        isVisible: eP,
                        isCurrent: eR,
                        showArtifactEmptyStates: ty,
                        featureNavigationEnabled: e3,
                        showFavorites: e7,
                        showAssignmentTab: tt,
                        title: er,
                        actions: tp,
                        pin: tk,
                        viewMode: e1,
                      })),
                      (ey[98] = tp),
                      (ey[99] = tf),
                      (ey[100] = eC),
                      (ey[101] = eA),
                      (ey[102] = e3),
                      (ey[103] = eE),
                      (ey[104] = eR),
                      (ey[105] = eP),
                      (ey[106] = tk),
                      (ey[107] = eI),
                      (ey[108] = ty),
                      (ey[109] = tt),
                      (ey[110] = e7),
                      (ey[111] = tI),
                      (ey[112] = er),
                      (ey[113] = eM),
                      (ey[114] = e1),
                      (ey[115] = e))
                    : (e = ey[115]),
                  e
                )
              }
              ey[116] !== eF.value ? ((ed = (0, $.Cl)(eF.value)), (ey[116] = eF.value), (ey[117] = ed)) : (ed = ey[117])
              let tE = ed
              if (
                (ey[118] !== tp || ey[119] !== ts || ey[120] !== eK || ey[121] !== tc || ey[122] !== te
                  ? ((ep = eK
                      ? (0, n.jsx)(k.pH, {})
                      : te
                        ? (0, n.jsx)(A.Pu, {
                            fixedSearchWidth: !0,
                            showViewToggle: !1,
                            searchQuery: ts,
                            onSearchQueryChange: ti,
                            searchPlaceholder: tc,
                            searchLabel: tc,
                          })
                        : (0, n.jsx)(k.pH, {
                            showBrowseControls: !1,
                            searchPlaceholder: tc,
                            searchLabel: tc,
                            actions: tp,
                          })),
                    (ey[118] = tp),
                    (ey[119] = ts),
                    (ey[120] = eK),
                    (ey[121] = tc),
                    (ey[122] = te),
                    (ey[123] = ep))
                  : (ep = ey[123]),
                eL?.(),
                ey[124] !== tn ||
                  ey[125] !== ts ||
                  ey[126] !== ta ||
                  ey[127] !== ep ||
                  ey[128] !== tf ||
                  ey[129] !== eC ||
                  ey[130] !== tm ||
                  ey[131] !== eA ||
                  ey[132] !== eK ||
                  ey[133] !== tg ||
                  ey[134] !== eR ||
                  ey[135] !== eP ||
                  ey[136] !== e0 ||
                  ey[137] !== eT ||
                  ey[138] !== eN ||
                  ey[139] !== tk ||
                  ey[140] !== tv ||
                  ey[141] !== eI ||
                  ey[142] !== eF.value.deleted ||
                  ey[143] !== eF.value.spaceHomeFolder ||
                  ey[144] !== eF.value.supportsStructuredGrid ||
                  ey[145] !== tr ||
                  ey[146] !== tl ||
                  ey[147] !== eW ||
                  ey[148] !== ty ||
                  ey[149] !== e6 ||
                  ey[150] !== tt ||
                  ey[151] !== te ||
                  ey[152] !== e7 ||
                  ey[153] !== tE ||
                  ey[154] !== e4 ||
                  ey[155] !== tI ||
                  ey[156] !== eS ||
                  ey[157] !== er ||
                  ey[158] !== ek ||
                  ey[159] !== eM.pathname ||
                  ey[160] !== v ||
                  ey[161] !== e1)
              ) {
                ef = Symbol.for("react.early_return_sentinel")
                e: {
                  let e = (e) =>
                    (0, n.jsx)(S.b, {
                      scrollContainerRef: eV,
                      isVisible: eP,
                      flatSpace: tg,
                      onSelectionToolbarMount: eA ? () => (0, V.E)(eI, eS ?? null) : void 0,
                      title: e,
                      controls: eF.value.deleted ? void 0 : ep,
                      navigation: eF.value.deleted
                        ? void 0
                        : !eK &&
                          (0, n.jsx)(eb, {
                            collectionTabs:
                              null != tm && null == tf
                                ? (0, n.jsx)("div", {
                                    className: "min-w-0 flex-auto overflow-x-auto",
                                    children: (0, n.jsx)(Q.D, { selectedKey: tm }),
                                  })
                                : (0, n.jsx)(ex, {
                                    spacesNavigation: tI,
                                    showArtifactTabs: e6,
                                    showFavorites: e7,
                                    showAssignmentTab: tt,
                                    showAssignments: te,
                                    showProviderBrowseTabs: tE,
                                    slides: e4,
                                    view: v,
                                    legacyFileTab: e0,
                                  }),
                            providerViews: null != tm && tE ? (0, n.jsx)(en.y, {}) : void 0,
                            showArtifactTabs: e6,
                            responsive: tv,
                            collectionFilter: tf,
                            assignmentFilters: te
                              ? (0, n.jsx)(ej, { status: ta, assigner: tn, onStatusChange: tl, onAssignerChange: tr })
                              : null,
                            pin: tk,
                            viewMode: e1,
                            slides: e4,
                            trackHomeClick: ek,
                          }),
                      onOpenItem: eN,
                      results: te
                        ? eP &&
                          (0, n.jsx)(e_, {
                            isCurrent: eR,
                            status: ta,
                            assigner: tn,
                            search: ts,
                            onOpenPage: eT?.onOpenPage,
                          })
                        : (0, n.jsx)(J.K, {
                            collectionHref: eW ? void 0 : eC,
                            trackHomeClick: ek,
                            structuredGridEnabled: "grid" === e1 && !0 === eF.value.supportsStructuredGrid,
                            collectionRows: e6,
                            showArtifactEmptyStates: ty,
                            pathname: eM.pathname,
                            navigation: eT,
                            isCurrent: eR,
                            onOpenItem: eN,
                            onOpenProfile: (e) => {
                              ;(0, C.openProfileTab)(eI, e)
                            },
                            searchFileActions: (0, Y.w)(eI),
                          }),
                    })
                  if (eK) {
                    ef = (0, n.jsx)(ec.AI, { inline: eA, title: er, children: e(er) })
                    break e
                  }
                  if (eF.value.spaceHomeFolder) {
                    ef = (0, n.jsx)(ec.oN, { inline: eA, children: e })
                    break e
                  }
                  eh = e(er)
                }
                ;((ey[124] = tn),
                  (ey[125] = ts),
                  (ey[126] = ta),
                  (ey[127] = ep),
                  (ey[128] = tf),
                  (ey[129] = eC),
                  (ey[130] = tm),
                  (ey[131] = eA),
                  (ey[132] = eK),
                  (ey[133] = tg),
                  (ey[134] = eR),
                  (ey[135] = eP),
                  (ey[136] = e0),
                  (ey[137] = eT),
                  (ey[138] = eN),
                  (ey[139] = tk),
                  (ey[140] = tv),
                  (ey[141] = eI),
                  (ey[142] = eF.value.deleted),
                  (ey[143] = eF.value.spaceHomeFolder),
                  (ey[144] = eF.value.supportsStructuredGrid),
                  (ey[145] = tr),
                  (ey[146] = tl),
                  (ey[147] = eW),
                  (ey[148] = ty),
                  (ey[149] = e6),
                  (ey[150] = tt),
                  (ey[151] = te),
                  (ey[152] = e7),
                  (ey[153] = tE),
                  (ey[154] = e4),
                  (ey[155] = tI),
                  (ey[156] = eS),
                  (ey[157] = er),
                  (ey[158] = ek),
                  (ey[159] = eM.pathname),
                  (ey[160] = v),
                  (ey[161] = e1),
                  (ey[162] = eh),
                  (ey[163] = ef))
              } else ((eh = ey[162]), (ef = ey[163]))
              return ef !== Symbol.for("react.early_return_sentinel") ? ef : eh
            },
          },
        ),
          l())
      } catch (e) {
        l(e)
      }
    })
  },
  ttq5(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      r = a("fo2r"),
      s = a("VsZQ"),
      i = a("Uokk"),
      o = a("cGrE"),
      c = a("jU86"),
      d = a("Q9li"),
      u = a("nJVl"),
      p = a("KczA")
    let h = ["documents", "presentations", "spreadsheets", "pdfs", "images"]
    function g(e) {
      return { key: e, name: (0, l.jsx)(i.A, { ...d.s[e] }) }
    }
    a.d(
      t,
      {},
      {
        $: function () {
          let e,
            t,
            a,
            d,
            m = (0, n.c)(10),
            f = (0, r.gh)(c.Qy),
            v = (0, s.A)()
          m[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = [{ key: "all", name: (0, l.jsx)(i.A, { ...u.YO["0"].message }) }, ...h.map(g)]), (m[0] = e))
            : (e = m[0])
          let y = e,
            b =
              y.find((e) => {
                let { key: t } = e
                return t === f.value.categories[0]
              })?.key ?? "all"
          return (
            m[1] !== v
              ? ((t = v.formatMessage({ id: "space.home.artifactTabs.label", defaultMessage: "Artifact types" })),
                (m[1] = v),
                (m[2] = t))
              : (t = m[2]),
            m[3] !== f || m[4] !== b
              ? ((a = (e) => {
                  if (e === b) return
                  let t = "all" === e ? [] : [e]
                  ;((0, o.np)(f, { fileTypes: t }), (0, c.zl)(f, (0, c.SE)({ ...f.value, categories: t })))
                }),
                (m[3] = f),
                (m[4] = b),
                (m[5] = a))
              : (a = m[5]),
            m[6] !== b || m[7] !== t || m[8] !== a
              ? ((d = (0, l.jsx)("div", {
                  className: "min-w-0 grow basis-72",
                  children: (0, l.jsx)(p.H, { ariaLabel: t, selectedKey: b, tabs: y, onSelect: a }),
                })),
                (m[6] = b),
                (m[7] = t),
                (m[8] = a),
                (m[9] = d))
              : (d = m[9]),
            d
          )
        },
      },
    )
  },
  VvQU(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      r = a("TtsH"),
      s = a("UuAS"),
      i = a("on57"),
      o = a("fo2r"),
      c = a("AApV"),
      d = a("VsZQ"),
      u = a("Uokk"),
      p = a("OxhE"),
      h = a("MrQ5"),
      g = a("TCFx"),
      m = a("jU86"),
      f = a("DZee"),
      v = a("M4Gn"),
      y = a("UxLW"),
      b = a("UfjI"),
      x = a("Ui6L"),
      _ = a("e1xH"),
      j = a("nJVl"),
      I = a("cGnG"),
      w = a("Pr1E"),
      S = a("cVcd"),
      A = a("Cvn7")
    function P(e) {
      let t,
        a,
        r,
        s,
        d = (0, n.c)(15),
        { inline: u, alignToPage: h, motionKey: g, breadcrumbs: f, children: v } = e,
        y = (0, o.gh)(m.Qy),
        b = (0, c.useContext)(p.d),
        x = h && A.A.withParentPath
      ;(d[0] !== x ? ((t = (0, i.A)("contents", x)), (d[0] = x), (d[1] = t)) : (t = d[1]),
        d[2] !== g || d[3] !== y
          ? ((a = (e) => (0, w.H)(y, g, e, "heading")), (d[2] = g), (d[3] = y), (d[4] = a))
          : (a = d[4]))
      let _ = u || null == b
      return (
        d[5] !== h || d[6] !== f || d[7] !== g || d[8] !== _
          ? ((r = (0, l.jsx)(S.q, { inline: _, alignToPage: h, motionKey: g, children: f })),
            (d[5] = h),
            (d[6] = f),
            (d[7] = g),
            (d[8] = _),
            (d[9] = r))
          : (r = d[9]),
        d[10] !== v || d[11] !== t || d[12] !== a || d[13] !== r
          ? ((s = (0, l.jsxs)("div", { className: t, ref: a, children: [r, v] })),
            (d[10] = v),
            (d[11] = t),
            (d[12] = a),
            (d[13] = r),
            (d[14] = s))
          : (s = d[14]),
        s
      )
    }
    a.d(
      t,
      {},
      {
        $f: function () {
          let e,
            t,
            a,
            i = (0, n.c)(7),
            c = (0, o.gh)(m.Qy),
            d = (0, o.Ul)(m.oW),
            p = (0, o.Ul)(m.QQ),
            g = d?.direction === "asc" ? s.n : r.I
          return (
            i[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, l.jsx)(h.ms.SectionLabel, {
                  children: (0, l.jsx)(u.A, { id: "space.folder.sort", defaultMessage: "Sort by" }),
                })),
                (t = ["name", "date", "size"]),
                (i[0] = e),
                (i[1] = t))
              : ((e = i[0]), (t = i[1])),
            i[2] !== p || i[3] !== c || i[4] !== d || i[5] !== g
              ? ((a = (0, l.jsxs)(l.Fragment, {
                  children: [
                    e,
                    t.map((e) => {
                      let t = d?.key === e ? d.direction : null
                      return (0, l.jsxs)(
                        h.ms.Item,
                        {
                          disabled: !p,
                          rightIconAsset: null == t ? void 0 : g,
                          onSelect: () => c.set(m.C6, (0, f.Tg)(d, e)),
                          children: [
                            (0, l.jsx)(u.A, {
                              id: "space.folder.sortBy",
                              defaultMessage: "{key, select, name {Name} date {Modified} other {Size}}",
                              values: { key: e },
                            }),
                            null != t &&
                              (0, l.jsx)("span", {
                                className: "sr-only",
                                children: (0, l.jsx)(u.A, {
                                  id: "space.folder.sortDirection",
                                  defaultMessage: "{direction, select, asc {Ascending} other {Descending}}",
                                  values: { direction: t },
                                }),
                              }),
                          ],
                        },
                        e,
                      )
                    }),
                  ],
                })),
                (i[2] = p),
                (i[3] = c),
                (i[4] = d),
                (i[5] = g),
                (i[6] = a))
              : (a = i[6]),
            a
          )
        },
        AI: function (e) {
          let t,
            a,
            r,
            s = (0, n.c)(11),
            { inline: i, title: c, children: d } = e,
            u = (0, o.gh)(m.Qy),
            p = (0, o.Ul)(!i && _.nB),
            h = (0, o.Ul)(!i && _.jv),
            g = u.value.deleted ? "trash" : "favorites",
            f = h ? g : void 0
          return (
            s[0] !== u ? ((t = () => (0, m.zl)(u, "/space")), (s[0] = u), (s[1] = t)) : (t = s[1]),
            s[2] !== t || s[3] !== c
              ? ((a = (0, l.jsx)(S.n, { title: c, onHome: t })), (s[2] = t), (s[3] = c), (s[4] = a))
              : (a = s[4]),
            s[5] !== p || s[6] !== d || s[7] !== i || s[8] !== f || s[9] !== a
              ? ((r = (0, l.jsx)(P, { inline: i, alignToPage: p, motionKey: f, breadcrumbs: a, children: d })),
                (s[5] = p),
                (s[6] = d),
                (s[7] = i),
                (s[8] = f),
                (s[9] = a),
                (s[10] = r))
              : (r = s[10]),
            r
          )
        },
        oN: function (e) {
          let t,
            a,
            r,
            s,
            c,
            p = (0, n.c)(17),
            { inline: h, children: f } = e,
            { value: w } = (0, o.gh)(m.Qy),
            S = (0, d.A)()
          p[0] !== S || p[1] !== w.directoryId
            ? ((t = (0, y.AG)(w.directoryId)),
              (a = (0, x.Y)(S, t)),
              (p[0] = S),
              (p[1] = w.directoryId),
              (p[2] = t),
              (p[3] = a))
            : ((t = p[2]), (a = p[3]))
          let A = a,
            k = (0, o.Ul)(_.nB),
            E = w.folderReturnLocations,
            U =
              null != t &&
              E?.accountId === w.accountId &&
              E?.userId === w.userId &&
              E?.locations[0]?.href === "/space?artifact=all"
          p[4] !== U || p[5] !== S
            ? ((r = S.formatMessage(U ? j.YO["0"].message : I.Yb)), (p[4] = U), (p[5] = S), (p[6] = r))
            : (r = p[6])
          let C = r
          return (
            p[7] !== f || p[8] !== h || p[9] !== t || p[10] !== A || p[11] !== k || p[12] !== w.directoryId
              ? ((s = (e, a) =>
                  (0, l.jsx)(P, {
                    inline: h,
                    alignToPage: k && !h,
                    breadcrumbs: e,
                    children: f(
                      null != t
                        ? (0, l.jsxs)("span", {
                            className: "flex min-w-0 items-center gap-1",
                            children: [
                              (0, l.jsx)("span", {
                                className: (0, i.A)(
                                  "flex h-9 shrink-0 items-center justify-center",
                                  k ? "me-0.5 w-6" : "w-9",
                                ),
                                children: (0, l.jsx)(b._, { provider: t, size: k ? "picker" : "default" }),
                              }),
                              (0, l.jsx)("span", {
                                className: "min-w-0 truncate",
                                title: a,
                                children: (0, g.vM)(w.directoryId) ? A : (a ?? A),
                              }),
                            ],
                          })
                        : (0, l.jsx)("span", {
                            className: "block min-w-0 truncate",
                            title: a,
                            children: a ?? (0, l.jsx)(u.A, { id: "space.folder.type", defaultMessage: "Folder" }),
                          }),
                    ),
                  })),
                (p[7] = f),
                (p[8] = h),
                (p[9] = t),
                (p[10] = A),
                (p[11] = k),
                (p[12] = w.directoryId),
                (p[13] = s))
              : (s = p[13]),
            p[14] !== C || p[15] !== s
              ? ((c = (0, l.jsx)(v.CN, { rootName: C, showProviderParent: !0, children: s })),
                (p[14] = C),
                (p[15] = s),
                (p[16] = c))
              : (c = p[16]),
            c
          )
        },
      },
    )
  },
  R2cU(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      r = a("QBk8"),
      s = a("fo2r"),
      i = a("AApV"),
      o = a("ho10"),
      c = a("VsZQ"),
      d = a("Uokk"),
      u = a("To5n"),
      p = a("MeAu"),
      h = a("SPnB"),
      g = a("Bbed"),
      m = a("PkPj"),
      f = a("DiyT"),
      v = a("jU86"),
      y = a("LcBG"),
      b = a("QufO"),
      x = a("FBu8"),
      _ = a("dLIb"),
      j = a("dJBt"),
      I = a("tSEg"),
      w = a("V3rO"),
      S = a("ynMj"),
      A = a("hVOg"),
      P = a("ARUL"),
      k = a("Rlv5"),
      E = a("hlkZ"),
      U = a("FiJQ"),
      C = a("FEDd"),
      T = a("egOE"),
      O = a("R0Z4"),
      M = a("l7Ch"),
      N = a("dLrD"),
      R = a("kqqm")
    let F = (0, g._)(
      async () => (await Promise.all([a.e(210706), a.e(118939), a.e(739113)]).then(() => a("Strz"))).SpaceSitesPage,
      { suspendToParent: !0, errorFallback: (0, l.jsx)(S.B, {}) },
    )
    function D(e) {
      let { onCreate: t, titleMarker: a } = e
      return (0, l.jsx)(R.Td, { view: "sites", titleMarker: a, onCreateSite: t })
    }
    function L(e) {
      let t,
        a,
        r,
        s,
        i = (0, n.c)(15),
        {
          title: o,
          navigation: u,
          actions: p,
          viewMode: h,
          structuredGridEnabled: g,
          searchQuery: m,
          onSearchQueryChange: f,
        } = e,
        v = (0, c.A)()
      i[0] !== v
        ? ((t = v.formatMessage({ id: "appgenPage.sites.search", defaultMessage: "Search sites" })),
          (i[0] = v),
          (i[1] = t))
        : (t = i[1])
      let b = t
      return (
        i[2] !== p || i[3] !== f || i[4] !== m || i[5] !== b
          ? ((a = (0, l.jsx)(_.Pu, {
              fixedSearchWidth: !0,
              showViewToggle: !1,
              searchPlaceholder: b,
              searchLabel: b,
              searchQuery: m,
              searchMaxLength: 200,
              onSearchQueryChange: f,
              actions: p,
            })),
            (i[2] = p),
            (i[3] = f),
            (i[4] = m),
            (i[5] = b),
            (i[6] = a))
          : (a = i[6]),
        i[7] !== g || i[8] !== h
          ? ((r =
              "grid" === h
                ? (0, l.jsx)(y.oH, { square: !0, layout: g ? "uniform" : void 0 })
                : (0, l.jsx)(x.SA, {
                    rowCount: 7,
                    loadingLabel: (0, l.jsx)(d.A, { id: "appgenPage.loading", defaultMessage: "Loading sites" }),
                  })),
            (i[7] = g),
            (i[8] = h),
            (i[9] = r))
          : (r = i[9]),
        i[10] !== u || i[11] !== a || i[12] !== r || i[13] !== o
          ? ((s = (0, l.jsx)(_.WI, { title: o, navigation: u, controls: a, children: r })),
            (i[10] = u),
            (i[11] = a),
            (i[12] = r),
            (i[13] = o),
            (i[14] = s))
          : (s = i[14]),
        s
      )
    }
    function G(e) {
      let t,
        a,
        r,
        s,
        i = (0, n.c)(16),
        {
          responsive: o,
          children: c,
          inlineSites: d,
          artifactTabs: u,
          filters: h,
          pin: g,
          viewMode: v,
          onViewModeChange: y,
        } = e,
        b = u ?? c,
        x = null == y
      i[0] !== y || i[1] !== x || i[2] !== v
        ? ((t = (0, l.jsx)(_.E2, { value: v, onChange: y, disabled: x })),
          (i[0] = y),
          (i[1] = x),
          (i[2] = v),
          (i[3] = t))
        : (t = i[3])
      let j = t,
        I = o ? "min-w-0 grow basis-72" : "min-w-0 flex-auto overflow-x-auto"
      return (
        i[4] !== I || i[5] !== b
          ? ((a = (0, l.jsx)("div", { className: I, children: b })), (i[4] = I), (i[5] = b), (i[6] = a))
          : (a = i[6]),
        i[7] !== h || i[8] !== d || i[9] !== g || i[10] !== o || i[11] !== j
          ? ((r = d
              ? (0, l.jsx)("div", {
                  className: o ? "ms-auto min-w-0" : "min-w-0 flex-auto",
                  children: (0, l.jsx)(f.Tz, {
                    search: null,
                    controls: (0, l.jsxs)(l.Fragment, {
                      children: [
                        g && (0, l.jsx)(M.C, { ...g }),
                        g && (0, l.jsx)(p.Ow, {}),
                        h && (0, l.jsxs)(l.Fragment, { children: [h, (0, l.jsx)(p.Ow, {})] }),
                        j,
                      ],
                    }),
                  }),
                })
              : (0, l.jsx)("div", { className: "flex shrink-0 items-center gap-1", children: j })),
            (i[7] = h),
            (i[8] = d),
            (i[9] = g),
            (i[10] = o),
            (i[11] = j),
            (i[12] = r))
          : (r = i[12]),
        i[13] !== a || i[14] !== r
          ? ((s = (0, l.jsx)("div", {
              className: "w-full",
              children: (0, l.jsxs)(m.uC, { inset: !1, wrap: !0, children: [a, r] }),
            })),
            (i[13] = a),
            (i[14] = r),
            (i[15] = s))
          : (s = i[15]),
        s
      )
    }
    a.d(
      t,
      {},
      {
        h: function (e) {
          let t,
            a,
            c,
            d,
            p,
            g,
            m,
            f,
            y,
            x = (0, n.c)(51),
            {
              routeScope: M,
              url: R,
              inlineSites: H,
              collectionHref: V,
              collectionFilter: B,
              spacesNavigation: z,
              embedded: Q,
              isVisible: $,
              isCurrent: Y,
              showArtifactEmptyStates: q,
              featureNavigationEnabled: K,
              showFavorites: W,
              showAssignmentTab: Z,
              title: J,
              actions: X,
              pin: ee,
              viewMode: et,
            } = e,
            ea = (0, s.gh)(v.Qy),
            el = (0, u.zy)(),
            en = (0, s.Ul)(H && null != V ? O.J8 : null),
            er = (0, s.Ul)(!!H && "grid" === et && b.sd),
            [es, ei] = (0, i.useState)(null),
            [eo, ec] = (0, i.useState)(null)
          x[0] !== H || x[1] !== ea.value
            ? ((t = H
                ? (function ({ directoryId: e, tab: t }) {
                    return "library:collection:shared-with-me" === e
                      ? "shared"
                      : "all" === t || "favorites" === t
                        ? "owned"
                        : "all"
                  })(ea.value)
                : void 0),
              (x[0] = H),
              (x[1] = ea.value),
              (x[2] = t))
            : (t = x[2])
          let ed = t
          x[3] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, l.jsx)("div", { ref: ei, className: "contents" })), (x[3] = a))
            : (a = x[3])
          let eu = a
          x[4] !== ea ? ((c = ea.get(E.DO)), (x[4] = ea), (x[5] = c)) : (c = x[5])
          let ep = c,
            eh = el.state?.spaceSidebarAccountId === ep ? el.state : null
          x[6] !== ea || x[7] !== Z || x[8] !== W || x[9] !== z
            ? ((d = (0, l.jsx)(U.h, {
                scope: ea,
                spacesNavigation: z,
                showFavorites: W,
                sitesSelected: !0,
                assignmentsEnabled: Z,
              })),
              (x[6] = ea),
              (x[7] = Z),
              (x[8] = W),
              (x[9] = z),
              (x[10] = d))
            : (d = x[10])
          let eg = d,
            em = null != z,
            ef = H ? eg : null
          ;(x[11] !== B
            ? ((p = null != B ? (0, l.jsx)("div", { ref: ec, className: "contents" }) : null), (x[11] = B), (x[12] = p))
            : (p = x[12]),
            x[13] !== H || x[14] !== ee || x[15] !== em || x[16] !== ef || x[17] !== p
              ? ((g = { responsive: em, inlineSites: H, pin: ee, artifactTabs: ef, filters: p }),
                (x[13] = H),
                (x[14] = ee),
                (x[15] = em),
                (x[16] = ef),
                (x[17] = p),
                (x[18] = g))
              : (g = x[18]))
          let ev = g,
            ey = R.pathname + R.search
          return (
            x[19] !== el.state || x[20] !== ea
              ? ((m = (e, t) => (0, v.zl)(ea, e, { state: el.state, ...t })),
                (x[19] = el.state),
                (x[20] = ea),
                (x[21] = m))
              : (m = x[21]),
            x[22] !== ep ||
            x[23] !== X ||
            x[24] !== B ||
            x[25] !== V ||
            x[26] !== ed ||
            x[27] !== Q ||
            x[28] !== K ||
            x[29] !== en ||
            x[30] !== H ||
            x[31] !== Y ||
            x[32] !== $ ||
            x[33] !== el.state ||
            x[34] !== eh?.spaceSidebarRootPageId ||
            x[35] !== M ||
            x[36] !== ea ||
            x[37] !== q ||
            x[38] !== es ||
            x[39] !== eo ||
            x[40] !== ev ||
            x[41] !== er ||
            x[42] !== J ||
            x[43] !== R ||
            x[44] !== et
              ? ((f = (e, t) =>
                  null == t
                    ? (0, l.jsxs)(l.Fragment, {
                        children: [
                          (0, l.jsx)(s.Ui, {
                            scope: w.l7,
                            value: M.getOwnValue(w.l7),
                            children: (0, l.jsx)(s.Ui, {
                              scope: I.GD,
                              value: M.getOwnValue(I.GD),
                              children: (0, l.jsx)(i.Suspense, {
                                fallback: H
                                  ? (0, l.jsx)(L, {
                                      title: J,
                                      navigation: (0, l.jsx)(G, { ...ev, viewMode: et }),
                                      actions: eu,
                                      viewMode: et,
                                      structuredGridEnabled: er,
                                      searchQuery: R.searchParams.get("search") ?? "",
                                      onSearchQueryChange: (e) => {
                                        let t = new URL(R)
                                        ;(e ? t.searchParams.set("search", e) : t.searchParams.delete("search"),
                                          (0, v.zl)(ea, t.pathname + t.search, { replace: !0, state: el.state }))
                                      },
                                    })
                                  : (0, l.jsx)(S.V, {}),
                                children: (0, l.jsx)(F, {
                                  renderEmptyState: q && H ? D : void 0,
                                  renderResultPaint:
                                    null != V &&
                                    null != ed &&
                                    ea.value.accountId === ea.get(h.chatGptAuthenticatedAccountId$) &&
                                    (null == ea.value.userId ||
                                      ea.value.userId === ea.get(h.chatGptAuthenticatedUserId$))
                                      ? (e) =>
                                          (0, l.jsxs)(l.Fragment, {
                                            children: [
                                              !Q &&
                                                (0, l.jsx)(A.BY, {
                                                  ready: "populated" === e || "empty" === e,
                                                  failed: "error" === e,
                                                }),
                                              null != en &&
                                                (0, l.jsx)(
                                                  j.X,
                                                  {
                                                    paintIdentity: en,
                                                    requireVisibleAtPaint: !0,
                                                    onPaint: () => {
                                                      Y?.() !== !1 &&
                                                        (0, T.H9)(ea, en.owner) &&
                                                        (0, T.dX)(
                                                          ea,
                                                          "populated" === e || "empty" === e
                                                            ? r.CodexSpacesHomeRankingOutcome
                                                                .CODEX_SPACES_HOME_RANKING_OUTCOME_SUCCESS
                                                            : r.CodexSpacesHomeRankingOutcome
                                                                .CODEX_SPACES_HOME_RANKING_OUTCOME_FAILURE,
                                                        )
                                                    },
                                                  },
                                                  e,
                                                ),
                                              (0, l.jsx)(k.D, {
                                                visit: (0, P.OK)(ea),
                                                href: V,
                                                state: e,
                                                isCurrent: Y,
                                              }),
                                            ],
                                          })
                                      : void 0,
                                  isVisible: $,
                                  collectionNavigation: {
                                    href: H ? R.pathname + R.search : "/space/sites" + R.search,
                                    view: ed,
                                    onNavigate: (e, t) => (0, v.zl)(ea, e, { state: el.state, ...t }),
                                    state: K
                                      ? {
                                          sidebarArea: "space",
                                          spaceSidebarAccountId: ep ?? void 0,
                                          spaceSidebarRootPageId: eh?.spaceSidebarRootPageId,
                                        }
                                      : void 0,
                                  },
                                  onNavigateToSite: e,
                                  renderLayout: (e) => {
                                    let {
                                      tabs: t,
                                      children: a,
                                      searchQuery: n,
                                      onSearchQueryChange: r,
                                      searchPlaceholder: s,
                                      searchMaxLength: i,
                                      viewMode: o,
                                      onViewModeChange: c,
                                    } = e
                                    return (0, l.jsx)(_.WI, {
                                      title: J,
                                      navigation: (0, l.jsx)(G, {
                                        ...ev,
                                        viewMode: o,
                                        onViewModeChange: c,
                                        children: t,
                                      }),
                                      controls: (0, l.jsx)(_.Pu, {
                                        fixedSearchWidth: !0,
                                        showViewToggle: !1,
                                        searchPlaceholder: s,
                                        searchLabel: s,
                                        searchQuery: n,
                                        searchMaxLength: i,
                                        onSearchQueryChange: r,
                                        actions: eu,
                                      }),
                                      children: a,
                                    })
                                  },
                                }),
                              }),
                            }),
                          }),
                          es && (0, o.createPortal)(X, es),
                          null != B &&
                            eo &&
                            (0, o.createPortal)((0, l.jsx)(C.D, { selectedKey: B, sitesSelected: !0 }), eo),
                        ],
                      })
                    : (0, l.jsx)(s.Ui, {
                        scope: w.l7,
                        value: M.getOwnValue(w.l7),
                        children: (0, l.jsx)(s.Ui, { scope: I.GD, value: M.getOwnValue(I.GD), children: t }),
                      })),
                (x[22] = ep),
                (x[23] = X),
                (x[24] = B),
                (x[25] = V),
                (x[26] = ed),
                (x[27] = Q),
                (x[28] = K),
                (x[29] = en),
                (x[30] = H),
                (x[31] = Y),
                (x[32] = $),
                (x[33] = el.state),
                (x[34] = eh?.spaceSidebarRootPageId),
                (x[35] = M),
                (x[36] = ea),
                (x[37] = q),
                (x[38] = es),
                (x[39] = eo),
                (x[40] = ev),
                (x[41] = er),
                (x[42] = J),
                (x[43] = R),
                (x[44] = et),
                (x[45] = f))
              : (f = x[45]),
            x[46] !== H || x[47] !== m || x[48] !== f || x[49] !== ey
              ? ((y = (0, l.jsx)(N.M, { inlineCollection: H, href: ey, onNavigate: m, children: f })),
                (x[46] = H),
                (x[47] = m),
                (x[48] = f),
                (x[49] = ey),
                (x[50] = y))
              : (y = x[50]),
            y
          )
        },
      },
    )
  },
  cVcd(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      r = a("RqCy"),
      s = a("on57"),
      i = a("AApV"),
      o = a("Uokk"),
      c = a("OxhE"),
      d = a("dNkn"),
      u = a("QcW8"),
      p = a("MeAu"),
      h = a("tVrA"),
      g = a("ygO2"),
      m = a("UtcH"),
      f = a("OWtl"),
      v = a("cGnG"),
      y = a("Pr1E"),
      b = a("Cvn7")
    a.d(
      t,
      {},
      {
        n: function (e) {
          let t,
            a,
            r,
            s,
            i,
            c = (0, n.c)(12),
            { title: d, parent: u, onHome: p, homeDisabled: h } = e,
            f = void 0 !== h && h
          ;(c[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, l.jsx)("span", {
                "data-space-home-label": !0,
                className: "pointer-events-none",
                children: (0, l.jsx)(o.A, { ...v.Yb }),
              })),
              (c[0] = t))
            : (t = c[0]),
            c[1] !== f || c[2] !== p
              ? ((a = {
                  id: "space",
                  content: (0, l.jsx)(g.$, {
                    color: "ghost",
                    size: "toolbar",
                    className: "shrink-0",
                    disabled: f,
                    onClick: p,
                    children: t,
                  }),
                }),
                (c[1] = f),
                (c[2] = p),
                (c[3] = a))
              : (a = c[3]))
          let y = a
          return (
            c[4] !== y || c[5] !== u ? ((r = u ? [y, u] : [y]), (c[4] = y), (c[5] = u), (c[6] = r)) : (r = c[6]),
            c[7] !== d
              ? ((s = null == d ? null : (0, l.jsx)("span", { className: "truncate", children: d })),
                (c[7] = d),
                (c[8] = s))
              : (s = c[8]),
            c[9] !== r || c[10] !== s
              ? ((i = (0, l.jsx)(m.V, { textSm: !0, ancestors: r, current: s })), (c[9] = r), (c[10] = s), (c[11] = i))
              : (i = c[11]),
            i
          )
        },
        q: function (e) {
          let t,
            a,
            o,
            g = (0, n.c)(10),
            { children: m, alignToPage: v, inline: x, motionKey: _ } = e,
            j = void 0 !== v && v,
            I = void 0 !== x && x,
            w = (0, r.gh)(f.u),
            S = (0, i.useContext)(c.d)
          g[0] !== j || g[1] !== m || g[2] !== _ || g[3] !== w
            ? ((t = j
                ? (0, l.jsx)(p.oE, {
                    inset: "page",
                    className: (0, s.A)(
                      b.A.pageToolbar,
                      "[--thread-content-max-width:var(--container-page-extra-wide)] lg:[--padding-panel:--spacing(12)]",
                    ),
                    children: (0, l.jsx)("div", {
                      className: "-ms-[calc(var(--spacing-button-toolbar-inline)+1px)] min-w-0 flex-1",
                      ref: (e) => (0, y.H)(w, _, e, "path"),
                      children: m,
                    }),
                  })
                : (0, l.jsx)(p.oE, { inset: "primary-title", children: m })),
              (g[0] = j),
              (g[1] = m),
              (g[2] = _),
              (g[3] = w),
              (g[4] = t))
            : (t = g[4])
          let A = t
          g[5] !== A
            ? ((a = { content: A, desktopPlacement: "titlebar", contentFade: !1, divider: !1, separator: !1 }),
              (g[5] = A),
              (g[6] = a))
            : (a = g[6])
          let P = a
          return ((0, h.I)(I ? null : S, u.hP, P), I)
            ? A
            : (g[7] !== P || g[8] !== S
                ? ((o = null == S ? (0, l.jsx)(d.F, { signal: u.hP, value: P }) : null),
                  (g[7] = P),
                  (g[8] = S),
                  (g[9] = o))
                : (o = g[9]),
              o)
        },
      },
    )
  },
  sjQG(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      r = a("MeAu"),
      s = a("DiyT"),
      i = a("dLIb")
    a.d(
      t,
      {},
      {
        G: function (e) {
          let t,
            a,
            o,
            c,
            d = (0, n.c)(15),
            { filterTags: u, pin: p, filters: h, viewMode: g, onViewModeChange: m } = e
          return (
            d[0] !== h || d[1] !== p || d[2] !== g
              ? ((t = null != g && (null != p || null != h) && (0, l.jsx)(r.Ow, {})),
                (d[0] = h),
                (d[1] = p),
                (d[2] = g),
                (d[3] = t))
              : (t = d[3]),
            d[4] !== m || d[5] !== g
              ? ((a = null != g && (0, l.jsx)(i.E2, { value: g, onChange: m, disabled: null == m })),
                (d[4] = m),
                (d[5] = g),
                (d[6] = a))
              : (a = d[6]),
            d[7] !== h || d[8] !== p || d[9] !== t || d[10] !== a
              ? ((o = (0, l.jsxs)(l.Fragment, { children: [p, h, t, a] })),
                (d[7] = h),
                (d[8] = p),
                (d[9] = t),
                (d[10] = a),
                (d[11] = o))
              : (o = d[11]),
            d[12] !== u || d[13] !== o
              ? ((c = (0, l.jsx)(s.Tz, { search: null, filterTags: u, controls: o })),
                (d[12] = u),
                (d[13] = o),
                (d[14] = c))
              : (c = d[14]),
            c
          )
        },
      },
    )
  },
  RecD(e, t, a) {
    var l = a("alUj"),
      n = a("Bbed"),
      r = a("ynMj")
    let s = (0, n._)(async () => (await a.e(484852).then(() => a("SM1I"))).FlatSpaceTrashPage, {
      fallback: (0, l.jsx)(r.V, {}),
      errorFallback: ({ children: e }) => e,
    })
    a.d(t, {}, { L: s })
  },
  b684(e, t, a) {
    var l = a("e1xH")
    a.d(
      t,
      {},
      {
        V: function (e) {
          return (
            "/space" === e.pathname &&
            "true" === e.searchParams.get("deleted") &&
            "sites" !== e.searchParams.get("view") &&
            l.Vy
          )
        },
      },
    )
  },
  PlSX(e, t, a) {
    a.a(e, async function (e, l) {
      try {
        var n = a("alUj"),
          r = a("niyd"),
          s = a("cIap"),
          i = a("SRBo"),
          o = a("on57"),
          c = a("fo2r"),
          d = a("AApV"),
          u = a("To5n"),
          p = a("VEyj"),
          h = a("ZU27"),
          g = a("RaBo"),
          m = a("l5Vd"),
          f = a("M3lc"),
          v = a("OWcD"),
          y = a("wKT5"),
          b = a("Bbed"),
          x = a("TCFx"),
          _ = a("jU86"),
          j = a("ORiO"),
          I = a("XEnQ"),
          w = a("heYt"),
          S = a("Rj2I"),
          A = a("khOd"),
          P = a("hZax"),
          k = a("XXJV"),
          E = a("moBM"),
          U = a("pZMh"),
          C = a("e1xH"),
          T = a("ynMj"),
          O = a("ARUL"),
          M = a("reVW"),
          N = a("nJVl"),
          R = a("xt7w"),
          F = a("I8SU"),
          D = a("XPum"),
          L = a("R0Z4"),
          G = a("IFrF"),
          H = a("dLrD"),
          V = a("GeyJ"),
          B = a("YYHB"),
          z = a("RecD"),
          Q = a("b684"),
          $ = a("Cvn7"),
          Y = e([j, B])
        ;[j, B] = Y.then ? (await Y)() : Y
        let X = (0, b._)(i.Af)
        function q(e) {
          let t,
            a,
            l = (0, r.c)(5),
            { href: n } = e,
            s = (0, c.gh)(_.vn),
            { state: i } = (0, u.zy)()
          return (
            l[0] !== n || l[1] !== s || l[2] !== i
              ? ((t = () => {
                  ;(0, _.zl)(s, n, {
                    replace: !0,
                    state: s.value.embedded ? { libraryFolderReturnLocations: s.get(_.xo) } : i,
                  })
                }),
                (a = [s, n, i]),
                (l[0] = n),
                (l[1] = s),
                (l[2] = i),
                (l[3] = t),
                (l[4] = a))
              : ((t = l[3]), (a = l[4])),
            (0, d.useEffect)(t, a),
            null
          )
        }
        function K(e) {
          let t,
            a,
            l,
            s,
            i,
            o,
            d,
            u,
            h,
            g,
            m = (0, r.c)(50),
            {
              routeScope: v,
              browse: y,
              url: b,
              navigationState: x,
              flatTrash: j,
              spacesSelected: I,
              view: w,
              inlineSites: S,
              isSharedCollection: A,
              active: P,
              isVisitActive: k,
              isVisible: E,
              foregroundHome: U,
              embedded: C,
              navigation: T,
              tabId: O,
              isCurrent: M,
              onOpenItem: N,
            } = e,
            R = (0, c.gh)(_.vn),
            F = b.pathname + b.search,
            D = P && k && E,
            L = U && P,
            G = D ? F : void 0
          m[0] !== C ||
          m[1] !== S ||
          m[2] !== M ||
          m[3] !== E ||
          m[4] !== T ||
          m[5] !== N ||
          m[6] !== v ||
          m[7] !== I ||
          m[8] !== L ||
          m[9] !== G ||
          m[10] !== O ||
          m[11] !== b ||
          m[12] !== w
            ? ((t = {
                routeScope: v,
                spacesSelected: I,
                inlineSites: S,
                trackHomeClick: L,
                collectionHref: G,
                embedded: C,
                isVisible: E,
                navigation: T,
                view: w,
                url: b,
                tabId: O,
                onOpenItem: N,
                isCurrent: M,
              }),
              (m[0] = C),
              (m[1] = S),
              (m[2] = M),
              (m[3] = E),
              (m[4] = T),
              (m[5] = N),
              (m[6] = v),
              (m[7] = I),
              (m[8] = L),
              (m[9] = G),
              (m[10] = O),
              (m[11] = b),
              (m[12] = w),
              (m[13] = t))
            : (t = m[13])
          let V = t
          m[14] !== V ? ((a = (0, n.jsx)(B.m, { ...V })), (m[14] = V), (m[15] = a)) : (a = m[15])
          let Q = a,
            $ = "suggested" === y.tab ? "all" : "your_items"
          m[16] !== P ? ((l = (0, n.jsx)(Z, { active: P })), (m[16] = P), (m[17] = l)) : (l = m[17])
          let Y = P ? "visible" : "hidden"
          return (
            m[18] !== y.directoryId ||
            m[19] !== y.includePages ||
            m[20] !== D ||
            m[21] !== A ||
            m[22] !== $ ||
            m[23] !== I ||
            m[24] !== b.searchParams ||
            m[25] !== w
              ? ((s =
                  D &&
                  !I &&
                  null == w &&
                  "assigned" !== b.searchParams.get("view") &&
                  y.includePages &&
                  (null == y.directoryId || A) &&
                  (0, n.jsx)("span", { hidden: !0, "data-drive-collection": A ? "shared_with_you" : $ })),
                (m[18] = y.directoryId),
                (m[19] = y.includePages),
                (m[20] = D),
                (m[21] = A),
                (m[22] = $),
                (m[23] = I),
                (m[24] = b.searchParams),
                (m[25] = w),
                (m[26] = s))
              : (s = m[26]),
            m[27] !== Q || m[28] !== V || m[29] !== j
              ? ((i = j ? (0, n.jsx)(z.L, { ...V, children: Q }) : Q),
                (m[27] = Q),
                (m[28] = V),
                (m[29] = j),
                (m[30] = i))
              : (i = m[30]),
            m[31] !== x || m[32] !== R
              ? ((o = (e, t) => (0, _.zl)(R, e, { state: x, ...t })), (m[31] = x), (m[32] = R), (m[33] = o))
              : (o = m[33]),
            m[34] !== E || m[35] !== v
              ? ((d = (e) => (0, n.jsx)(f.O, { routeScope: v, isVisible: E, onNavigateToSite: e })),
                (m[34] = E),
                (m[35] = v),
                (m[36] = d))
              : (d = m[36]),
            m[37] !== F || m[38] !== d || m[39] !== o
              ? ((u = (0, n.jsx)(H.M, { href: F, onNavigate: o, children: d })),
                (m[37] = F),
                (m[38] = d),
                (m[39] = o),
                (m[40] = u))
              : (u = m[40]),
            m[41] !== u || m[42] !== Y || m[43] !== s || m[44] !== i
              ? ((h = (0, n.jsxs)(p.Y, { mode: Y, children: [s, i, u] })),
                (m[41] = u),
                (m[42] = Y),
                (m[43] = s),
                (m[44] = i),
                (m[45] = h))
              : (h = m[45]),
            m[46] !== y || m[47] !== h || m[48] !== l
              ? ((g = (0, n.jsxs)(c.Ui, { scope: _.Qy, value: y, children: [l, h] })),
                (m[46] = y),
                (m[47] = h),
                (m[48] = l),
                (m[49] = g))
              : (g = m[49]),
            g
          )
        }
        function W(e) {
          let t,
            a,
            l,
            s,
            i,
            c,
            u,
            p = (0, r.c)(17),
            { flatHome: h, flatFolder: g, retain: m, href: f, children: v } = e
          p[0] !== v || p[1] !== f
            ? ((t = () => ({ href: f, children: v, views: [{ href: f, children: v }] })),
              (p[0] = v),
              (p[1] = f),
              (p[2] = t))
            : (t = p[2])
          let [y, b] = (0, d.useState)(t)
          if (y.href !== f || y.children !== v) {
            let e = [{ href: f, children: v }]
            ;(m &&
              (e = y.views.some((e) => e.href === f)
                ? y.views.map((e) => (e.href === f ? { href: f, children: v } : e))
                : [...y.views.filter((e) => e.href === y.href), { href: f, children: v }]),
              b({ href: f, children: v, views: e }))
          }
          let x = (0, d.useRef)(null),
            _ = (0, d.useRef)(!1)
          ;(p[3] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = () => {
                if (_.current) {
                  let e = x.current?.querySelector('[data-active-section="true"] [role="tab"][aria-selected="true"]')
                  ;(e?.focus({ preventScroll: !0 }), e?.scrollIntoView({ block: "nearest", inline: "nearest" }))
                }
              }),
              (p[3] = a))
            : (a = p[3]),
            p[4] !== f ? ((l = [f]), (p[4] = f), (p[5] = l)) : (l = p[5]),
            (0, d.useLayoutEffect)(a, l))
          let j = (h || g) && $.A.flatHome
          if (
            (p[6] !== j ? ((s = (0, o.A)("contents", j)), (p[6] = j), (p[7] = s)) : (s = p[7]),
            p[8] === Symbol.for("react.memo_cache_sentinel")
              ? ((i = (e) => {
                  _.current = null != e.target.closest('[role="tab"]')
                }),
                (p[8] = i))
              : (i = p[8]),
            p[9] !== y.views || p[10] !== f)
          ) {
            let e
            ;(p[12] !== f
              ? ((e = (e) =>
                  (0, n.jsxs)(
                    d.Fragment,
                    {
                      children: [
                        (0, n.jsx)(S.A, {
                          active: e.href === f,
                          ttlSeconds: 600,
                          onExpire: () =>
                            b((t) => ({ ...t, views: t.views.filter((a) => a.href === t.href || a.href !== e.href) })),
                        }),
                        (0, n.jsx)("div", {
                          className: "contents",
                          "data-active-section": e.href === f,
                          children: e.children(e.href === f),
                        }),
                      ],
                    },
                    e.href,
                  )),
                (p[12] = f),
                (p[13] = e))
              : (e = p[13]),
              (c = y.views.map(e)),
              (p[9] = y.views),
              (p[10] = f),
              (p[11] = c))
          } else c = p[11]
          return (
            p[14] !== s || p[15] !== c
              ? ((u = (0, n.jsx)("div", {
                  className: s,
                  "data-space-browse": !0,
                  ref: x,
                  onFocusCapture: i,
                  children: c,
                })),
                (p[14] = s),
                (p[15] = c),
                (p[16] = u))
              : (u = p[16]),
            u
          )
        }
        function Z(e) {
          let t,
            a,
            l = (0, r.c)(4),
            { active: n } = e,
            s = (0, c.gh)(_.Qy)
          return (
            l[0] !== n || l[1] !== s
              ? ((t = () => {
                  !n && s.get(I.oe).size > 0 && s.set(I.oe, new Set())
                }),
                (a = [n, s]),
                (l[0] = n),
                (l[1] = s),
                (l[2] = t),
                (l[3] = a))
              : ((t = l[2]), (a = l[3])),
            (0, d.useLayoutEffect)(t, a),
            null
          )
        }
        function J(e) {
          let t,
            a,
            l,
            s,
            i = (0, r.c)(11),
            { category: o, search: u } = e,
            p = (0, c.gh)(_.vn),
            h = (0, P.Zj)("183803860"),
            g = (0, P.DR)("183803860")
          return (i[0] !== h || i[1] !== g || i[2] !== p
            ? ((t = () => {
                h || g || (0, _.zl)(p, "/space", { replace: !0 })
              }),
              (a = [h, g, p]),
              (i[0] = h),
              (i[1] = g),
              (i[2] = p),
              (i[3] = t),
              (i[4] = a))
            : ((t = i[3]), (a = i[4])),
          (0, d.useEffect)(t, a),
          h)
            ? (i[5] !== p
                ? ((l = (e, t) => {
                    let a = new URLSearchParams({ view: "templates" })
                    ;(e && a.set("category", e), t && a.set("search", t), (0, _.zl)(p, `/space?${a}`, { replace: !0 }))
                  }),
                  (i[5] = p),
                  (i[6] = l))
                : (l = i[6]),
              i[7] !== o || i[8] !== u || i[9] !== l
                ? ((s = (0, n.jsx)(X, { category: o, search: u, onNavigate: l })),
                  (i[7] = o),
                  (i[8] = u),
                  (i[9] = l),
                  (i[10] = s))
                : (s = i[10]),
              s)
            : null
        }
        ;(a.d(
          t,
          {},
          {
            F: function (e) {
              var t, a
              let l,
                i,
                o,
                p,
                f,
                b,
                I,
                S,
                H,
                B,
                z,
                $,
                Y = (0, r.c)(47),
                {
                  routeScope: Z,
                  embedded: X,
                  isActive: ee,
                  isVisible: et,
                  navigation: ea,
                  onOpenItem: el,
                  onNavigate: en,
                  tabId: er,
                } = e,
                es = void 0 !== X && X,
                ei = (0, c.gh)(_.vn),
                eo = (0, c.Ul)(D.i)
              ;((0, c._U)(ee && et && eo ? v.f : null, "space-home"),
                Y[0] !== ee || Y[1] !== et || Y[2] !== ei
                  ? ((l = () => {
                      if (ee && et) return (0, L.s0)(ei)
                      et || (0, L._f)(ei)
                    }),
                    (i = [ei, ee, et]),
                    (Y[0] = ee),
                    (Y[1] = et),
                    (Y[2] = ei),
                    (Y[3] = l),
                    (Y[4] = i))
                  : ((l = Y[3]), (i = Y[4])),
                (0, d.useEffect)(l, i),
                Y[5] !== es || Y[6] !== ee || Y[7] !== et || Y[8] !== ei
                  ? ((o = () => {
                      if (!es || !ee || !et) return
                      let e = (0, O.OK)(ei)
                      return () => {
                        let t = ei.get(O.h1)
                        t?.visit === e && t.cancel()
                      }
                    }),
                    (p = [es, ee, et, ei]),
                    (Y[5] = es),
                    (Y[6] = ee),
                    (Y[7] = et),
                    (Y[8] = ei),
                    (Y[9] = o),
                    (Y[10] = p))
                  : ((o = Y[9]), (p = Y[10])),
                (0, d.useLayoutEffect)(o, p))
              let ec = (0, P.Zj)("2881922323"),
                ed = (0, c.Ul)(C.CY)
              ;(Y[11] !== en || Y[12] !== ei
                ? ((f = () => {
                    if (null != en)
                      return (
                        ei.set(_.xZ, () => en),
                        () => {
                          ei.get(_.xZ) === en && ei.set(_.xZ, null)
                        }
                      )
                  }),
                  (b = [en, ei]),
                  (Y[11] = en),
                  (Y[12] = ei),
                  (Y[13] = f),
                  (Y[14] = b))
                : ((f = Y[13]), (b = Y[14])),
                (0, d.useLayoutEffect)(f, b))
              let eu = (0, u.zy)(),
                ep = (0, c.Ul)(_.g_),
                eh = new URL(ep ?? eu.pathname + eu.search + eu.hash, "https://chatgpt.com"),
                eg = (0, c.Ul)(C.pagesEnabled$),
                em = (0, c.Ul)(A.GB),
                ef = (0, c.Ul)(C.Vy)
              ;(Y[15] !== es || Y[16] !== ef || Y[17] !== ei
                ? ((I = () => {
                    if (ef && !es)
                      return ei.watch((e) => {
                        let { get: t } = e
                        !t(V.W) && t(F.kx) && ei.resolve(V.W).set(!0)
                      })
                  }),
                  (S = [es, ef, ei]),
                  (Y[15] = es),
                  (Y[16] = ef),
                  (Y[17] = ei),
                  (Y[18] = I),
                  (Y[19] = S))
                : ((I = Y[18]), (S = Y[19])),
                (0, d.useLayoutEffect)(I, S))
              let ev = (0, c.Ul)((0, Q.V)(eh)),
                ey = eu.state,
                eb = (0, c.Ul)(_.xo),
                ex = !0 === ei.value.mainHome && ee && et && "/space" === eh.pathname && !eh.search,
                e_ = (0, c.Ul)(w.Et)
              Y[20] !== eb || Y[21] !== ey || Y[22] !== ep
                ? ((H = null == ep ? ey : { libraryFolderReturnLocations: eb }),
                  (Y[20] = eb),
                  (Y[21] = ey),
                  (Y[22] = ep),
                  (Y[23] = H))
                : (H = Y[23])
              let {
                  browse: ej,
                  view: eI,
                  isSharedCollection: ew,
                  redirectSitesIndex: eS,
                  sharedSitesIndex: eA,
                  needsSharedSitesGate: eP,
                  inlineSitesRequested: ek,
                } = (function (e, { state: t, createSlidesEnabled: a, sharedSlidesAvailable: l, pagesEnabled: n }) {
                  let r = e.pathname.startsWith("/space/files"),
                    s = e.searchParams.get("view"),
                    i = "assigned" === s ? null : s,
                    o = "/space"
                  "/space/sites" === e.pathname || e.pathname.startsWith("/space/sites/")
                    ? ((i = "sites"), (o = "/space/sites"))
                    : r && ((i = "files"), (o = "/space/files"))
                  let c = (0, _.ER)(e.pathname, e.search, o, t)
                  ;("slides" === i && (a ? (c.slidesIncludeShared = l) : (delete c.slidesCollection, (i = null))),
                    r &&
                      "images" === c.tab &&
                      ((i = "images"),
                      null != c.directoryId ||
                        c.deleted ||
                        ((c.imageSourceTabs = !0),
                        1 !== c.sources.length && (c.sources = ["generated"]),
                        (c.categories = c.search ? ["images"] : []))))
                  let d = "library:collection:shared-with-me" === c.directoryId,
                    p = n && null != (0, u.B6)("/space/sites", e.pathname) && "pinned" !== s,
                    h = p && "shared" === s
                  return {
                    browse: c,
                    view: i,
                    isSharedCollection: d || "shared" === c.slidesCollection,
                    redirectSitesIndex: p,
                    sharedSitesIndex: h,
                    needsSharedSitesGate: h || (n && null == i && d),
                    inlineSitesRequested:
                      n &&
                      null == i &&
                      "sites" === e.searchParams.get("artifact") &&
                      !c.deleted &&
                      (null == c.directoryId || d),
                  }
                })(eh, {
                  state: H,
                  createSlidesEnabled: ed,
                  sharedSlidesAvailable: "available" === e_,
                  pagesEnabled: eg,
                }),
                eE = "/space/files" === ej.basePath,
                { slidesCollection: eU } = ej,
                eC = (0, c.Ul)(C.jf),
                eT = (0, c.Ul)(!eP || g.rf),
                eO = ek && eT,
                eM = null == eI && (0, N.ZU)(ej, eI),
                eN = "/space" === eh.pathname && eM,
                eR = eg && eM && ("suggested" === ej.tab || "all" === ej.tab || "favorites" === ej.tab),
                eF = (0, c.Ul)(!!eR && y.IN)
              ;(0, d.useEffect)(() => {
                ew &&
                  "loading" !== e_ &&
                  "available" !== e_ &&
                  (0, _.zl)(ei, null != eU ? "/space?view=slides" : "/space?tab=all", {
                    expectedUrl: eh.pathname + eh.search,
                    replace: !0,
                  })
              }, [ew, ei, e_, eU, eh.pathname, eh.search])
              let eD = ef
                ? (function (e, t) {
                    if (null != e.directoryId || e.deleted || e.imageSourceTabs) return null
                    let a = t ?? e.tab
                    if ("files" !== a && "folders" !== a && "images" !== a) return null
                    let l = "suggested"
                    e.storageCleanup ? (l = "all") : "favorites" === e.tab && (l = "favorites")
                    let n = "images" === t || "images" === e.tab
                    return (0, _.SE)({
                      ...e,
                      basePath: "/space",
                      tab: l,
                      categories: n && 0 === e.categories.length ? ["images"] : e.categories,
                      spaceHomeAll: "favorites" !== l,
                    })
                  })(ej, eI)
                : null
              if (null != eD) {
                let e,
                  t = eD + eh.hash
                return (Y[24] !== t ? ((e = (0, n.jsx)(q, { href: t })), (Y[24] = t), (Y[25] = e)) : (e = Y[25]), e)
              }
              if ("/space" === eh.pathname && "pages" === eI) {
                let e, a
                return (0, n.jsx)(q, {
                  href:
                    ((t = eh),
                    (a = (e = new URL(t)).searchParams.get("pages_tab")),
                    e.searchParams.delete("view"),
                    e.searchParams.delete("pages_tab"),
                    e.searchParams.set("category", "pages"),
                    "owned" === a || "shared" === a ? e.searchParams.set("tab", "all") : e.searchParams.delete("tab"),
                    "shared" === a &&
                      (e.pathname = `/space/d/${encodeURIComponent("library:collection:shared-with-me")}`),
                    e.pathname + e.search + e.hash),
                })
              }
              if (eA && eT && "loading" === e_) {
                let e
                return (
                  Y[26] === Symbol.for("react.memo_cache_sentinel")
                    ? ((e = (0, n.jsx)(T.V, {})), (Y[26] = e))
                    : (e = Y[26]),
                  e
                )
              }
              if (eS && (!eA || (eT && "available" === e_)))
                return (0, n.jsx)(q, {
                  href: (function (e) {
                    let t = new URL(m.Ve, e),
                      a = e.searchParams.get("view")
                    for (let [l, n] of (("owned" === a || "shared" === a) && t.searchParams.set("tab", "all"),
                    "shared" === a &&
                      (t.pathname = `/space/d/${encodeURIComponent("library:collection:shared-with-me")}`),
                    e.searchParams))
                      ["view", "artifact", "tab", "site_path", "deleted"].includes(l) || t.searchParams.append(l, n)
                    return t.pathname + t.search + e.hash
                  })(eh),
                })
              if ("/space" === eh.pathname && "templates" === eh.searchParams.get("view"))
                return (0, n.jsx)(J, {
                  category: eh.searchParams.get("category"),
                  search: eh.searchParams.get("search") ?? "",
                })
              if (ew && "available" !== e_) {
                let e
                return (
                  Y[27] === Symbol.for("react.memo_cache_sentinel")
                    ? ((e = (0, n.jsx)(n.Fragment, {})), (Y[27] = e))
                    : (e = Y[27]),
                  e
                )
              }
              let eL = ef && (0, N.OB)(eh, ej)
              eL &&
                !(0, N.Cl)(ej) &&
                ((a = ej),
                "images" === a.tab &&
                  ((a.tab = "all"), a.search || 0 !== a.categories.length || (a.categories = ["images"])),
                (a.categories.length > 1 || a.categories.some(x.bI)) && (a.categories = []))
              let eG =
                !eE &&
                "sites" !== eI &&
                ("suggested" === ej.tab || "all" === ej.tab) &&
                !ej.deleted &&
                (0, x.No)(ej.directoryId)
              ;(eR &&
                ((ej.pageTypeFilter = eF ? "available" : "unavailable"),
                eF &&
                  eG &&
                  eh.searchParams.get("artifact") === y.fX &&
                  ((ej.pageTypeFilter = "selected"), (ej.categories = ["pages"])),
                ef && ((0, N.f4)(ej) || (0, _.E2)(ej)) && (ej.sources = [])),
                Y[28] !== Z || Y[29] !== ei || Y[30] !== er || Y[31] !== ep
                  ? ((B = () =>
                      ei.get(_.g_) === ep &&
                      (null != er
                        ? Z.get(k.Kx, er) && Z.get(h.It.activeTab$)?.tabId === er
                        : "chat" === Z.get(U.Em) && !Z.get(E.JJ))),
                    (Y[28] = Z),
                    (Y[29] = ei),
                    (Y[30] = er),
                    (Y[31] = ep),
                    (Y[32] = B))
                  : (B = Y[32]))
              let eH = B,
                eV =
                  !ej.deleted &&
                  ("suggested" === ej.tab || "all" === ej.tab || "recent" === ej.tab) &&
                  "sites" !== eI &&
                  !eO &&
                  ((0, N.ZU)(ej, eI) || ("/space" === ej.basePath && null != ej.directoryId)),
                eB = "assigned" !== eh.searchParams.get("view") ? (0, N.Qv)(ej, eh.pathname, eh.searchParams) : null,
                ez = eh.searchParams.get("source"),
                eQ =
                  ef && null != ez && null != eB && !eh.searchParams.has("artifact") && (0, _.wx)(ej)
                    ? G.aT.find((e) => {
                        let { provider: t } = e
                        return t === ez
                      })
                    : void 0
              if (eQ && (0, s.ZR)(eQ.provider)) {
                let e
                return (
                  Y[33] !== eQ ? ((e = (0, n.jsx)(q, { href: eQ.href })), (Y[33] = eQ), (Y[34] = e)) : (e = Y[34]),
                  e
                )
              }
              let e$ = eQ?.provider,
                eY = !eE && "files" !== eI && "sites" !== eI && null == e$,
                eq = ef && (0, R.LP)(ej),
                eK = ef && "suggested" === eB && "spaces" === eh.searchParams.get("artifact"),
                eW =
                  ef &&
                  ((eL && "suggested" === ej.tab && null != ej.directoryId && "native" === (0, x.oh)(ej.directoryId)) ||
                    (null != eB &&
                      "favorites" !== ej.tab &&
                      "all" === eh.searchParams.get("artifact") &&
                      0 === ej.categories.length)),
                eZ =
                  eC && null != eB
                    ? `space-collection:${eB}`
                    : JSON.stringify([eh.pathname, eI, ej.tab, ej.directoryId]),
                eJ = eK ? "spaces" : eZ,
                eX = eW && { spaceHomeAll: eW },
                e0 = eL && { spaceHomeFolder: eL }
              Y[35] !== e$ ? ((z = e$ && { suggestedProvider: e$ }), (Y[35] = e$), (Y[36] = z)) : (z = Y[36])
              let e1 = !em && eR && (0, M.GD)(eh.pathname) ? ej.sources : (0, N.MU)(ej, eG),
                e2 = ec && eY,
                e3 = !eW && eY
              Y[37] !== ej ||
              Y[38] !== eG ||
              Y[39] !== eV ||
              Y[40] !== eX ||
              Y[41] !== e0 ||
              Y[42] !== z ||
              Y[43] !== e1 ||
              Y[44] !== e2 ||
              Y[45] !== e3
                ? (($ = {
                    ...ej,
                    entrySurface: "spaces",
                    ...eX,
                    ...e0,
                    ...z,
                    supportsStructuredGrid: eV,
                    includePages: eG,
                    sources: e1,
                    defaultViewMode: "list",
                    includeSites: e2,
                    includePinnedSites: e3,
                  }),
                  (Y[37] = ej),
                  (Y[38] = eG),
                  (Y[39] = eV),
                  (Y[40] = eX),
                  (Y[41] = e0),
                  (Y[42] = z),
                  (Y[43] = e1),
                  (Y[44] = e2),
                  (Y[45] = e3),
                  (Y[46] = $))
                : ($ = Y[46])
              let e5 = {
                routeScope: Z,
                browse: $,
                url: eh,
                navigationState: ey,
                flatTrash: ev,
                spacesSelected: eK,
                view: eI,
                inlineSites: eO,
                isSharedCollection: ew,
                isVisitActive: ee,
                isVisible: et,
                foregroundHome: ex,
                embedded: es,
                navigation: ea,
                tabId: er,
                isCurrent: es ? eH : void 0,
              }
              return es
                ? (0, n.jsx)(j.u, {
                    routeScope: Z,
                    isCurrent: eH,
                    tabId: er,
                    children: (e) =>
                      (0, n.jsx)(
                        W,
                        { retain: eN, href: eJ, children: (t) => (0, n.jsx)(K, { ...e5, active: t, onOpenItem: e }) },
                        JSON.stringify([ei.value.accountId, ei.value.userId]),
                      ),
                  })
                : (0, n.jsx)(
                    W,
                    {
                      flatHome: ef && null != eB && !eq,
                      flatFolder: eL || ev || eq,
                      retain: eN,
                      href: eJ,
                      children: (e) => (0, n.jsx)(K, { ...e5, active: e, onOpenItem: el }),
                    },
                    JSON.stringify([ei.value.accountId, ei.value.userId]),
                  )
            },
          },
        ),
          l())
      } catch (e) {
        l(e)
      }
    })
  },
  D14d(e, t, a) {
    var l = a("niyd"),
      n = a("fo2r"),
      r = a("AApV"),
      s = a("SPnB"),
      i = a("heYt"),
      o = a("OWtl"),
      c = a("nJVl"),
      d = a("oERU")
    let u = (0, n.vP)(o.u, null)
    a.d(
      t,
      {},
      {
        O: function () {
          let e,
            t,
            a,
            u = (0, l.c)(5),
            p = (0, n.gh)(o.u),
            h = (0, n.Ul)(i.Et),
            g = (0, n.Ul)(s.chatGptAuthenticatedAccountId$),
            m = (0, n.Ul)(s.chatGptAuthenticatedUserId$),
            f = (0, n.Ul)(d.j),
            v = f?.accountId === g && f.userId === m && f.available,
            y = "available" === h || (("loading" === h || "error" === h) && v)
          return (
            u[0] !== p
              ? ((e = () => {
                  var e
                  return (e = p).watch(({ get: t }) => {
                    let a = t(i.Et),
                      l = t(s.chatGptAuthenticatedAccountId$),
                      n = t(s.chatGptAuthenticatedUserId$)
                    if (null == l || null == n || ("available" !== a && "unavailable" !== a)) return
                    let r = { accountId: l, userId: n, available: "available" === a },
                      o = e.get(d.j)
                    ;(o?.accountId !== r.accountId || o.userId !== r.userId || o.available !== r.available) &&
                      e.set(d.j, r)
                  })
                }),
                (t = [p]),
                (u[0] = p),
                (u[1] = e),
                (u[2] = t))
              : ((e = u[1]), (t = u[2])),
            (0, r.useEffect)(e, t),
            u[3] !== y
              ? ((a = c.YO.filter((e) => {
                  let { key: t } = e
                  return "shared" !== t || y
                })),
                (u[3] = y),
                (u[4] = a))
              : (a = u[4]),
            a
          )
        },
        t: u,
      },
    )
  },
  FEDd(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      r = a("cIap"),
      s = a("fo2r"),
      i = a("AApV"),
      o = a("VsZQ"),
      c = a("Uokk"),
      d = a("RaBo"),
      u = a("wKT5"),
      p = a("MrQ5"),
      h = a("bVeK"),
      g = a("UxN3"),
      m = a("BrP7"),
      f = a("cGrE"),
      v = a("jU86"),
      y = a("X5eB"),
      b = a("C1yV"),
      x = a("UfjI"),
      _ = a("Ui6L"),
      j = a("e1xH"),
      I = a("ioFt"),
      w = a("RecD"),
      S = a("b684"),
      A = a("D14d"),
      P = a("nJVl"),
      k = a("xt7w"),
      E = a("IFrF")
    function U() {
      let e,
        t,
        a,
        r,
        o,
        c = (0, n.c)(10),
        d = new URL(I.zI.trash, "https://chatgpt.com"),
        u = (0, s.Ul)((0, S.V)(d))
      ;(c[0] !== u
        ? ((e = () => {
            u && w.L.prefetch()
          }),
          (t = [u]),
          (c[0] = u),
          (c[1] = e),
          (c[2] = t))
        : ((e = c[1]), (t = c[2])),
        (0, i.useEffect)(e, t))
      let p = s.Ui,
        h = v.Qy,
        g = (0, v.ER)(d.pathname, d.search, "/space")
      return (
        c[3] !== g
          ? ((a = { ...g, entrySurface: "spaces", defaultViewMode: "list", includePages: !1, includePinnedSites: !0 }),
            (c[3] = g),
            (c[4] = a))
          : (a = c[4]),
        c[5] === Symbol.for("react.memo_cache_sentinel") ? ((r = (0, l.jsx)(y.F, {})), (c[5] = r)) : (r = c[5]),
        c[6] !== p || c[7] !== h || c[8] !== a
          ? ((o = (0, l.jsx)(p, { scope: h, value: a, children: r })), (c[6] = p), (c[7] = h), (c[8] = a), (c[9] = o))
          : (o = c[9]),
        o
      )
    }
    function C(e) {
      let { key: t, message: a } = e
      return { key: t, name: (0, l.jsx)(c.A, { ...a }), href: (0, P.QB)(t, [], null) }
    }
    a.d(
      t,
      {},
      {
        D: function (e) {
          let t,
            a,
            y,
            w,
            S,
            T,
            O = (0, n.c)(77),
            { selectedKey: M, sitesSelected: N } = e,
            R = void 0 !== N && N,
            F = (0, s.gh)(v.Qy),
            D = (0, s.gh)(v.oD),
            L = (0, o.A)(),
            G = (0, A.O)(),
            H = (0, s.Ul)(j.Vy),
            V = !H || !R,
            B = (0, s.Ul)(V ? E.aq : null) ?? [],
            z = (0, s.Ul)(!!R && d.rf)
          ;(O[0] !== D || O[1] !== V
            ? ((t = () => {
                if (V) return (0, E.jc)(D)
              }),
              (a = [D, V]),
              (O[0] = D),
              (O[1] = V),
              (O[2] = t),
              (O[3] = a))
            : ((t = O[2]), (a = O[3])),
            (0, i.useEffect)(t, a))
          let Q = G.some((e) => {
              let { key: t } = e
              return t === M
            }),
            $ = (0, s.Ul)(
              ("suggested" === M || "all" === M) &&
                !!H &&
                !R &&
                0 === F.value.categories.length &&
                "selected" !== F.value.pageTypeFilter &&
                k.nv,
            )
          if (Q) {
            let e,
              t,
              a,
              n,
              s,
              i,
              o,
              d,
              m,
              { categories: y, sources: j, search: w, pageTypeFilter: S } = F.value
            O[4] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, l.jsx)("span", {
                  className: "icon-xs flex shrink-0 items-center justify-center",
                  children: (0, l.jsx)(h.gXS, {}),
                })),
                (O[4] = e))
              : (e = O[4])
            let A = e
            O[5] !== H || O[6] !== F.value
              ? ((t = H && (0, P.f4)(F.value)), (O[5] = H), (O[6] = F.value), (O[7] = t))
              : (t = O[7])
            let k = t
            O[8] !== H || O[9] !== k || O[10] !== F.value || O[11] !== M || O[12] !== R
              ? ((a = !k && !R && "shared" !== M && !(H && (0, v.E2)(F.value))),
                (O[8] = H),
                (O[9] = k),
                (O[10] = F.value),
                (O[11] = M),
                (O[12] = R),
                (O[13] = a))
              : (a = O[13])
            let E = a
            O[14] !== F.value || O[15] !== E
              ? ((n = E ? (0, v.qN)(F.value) : 0), (O[14] = F.value), (O[15] = E), (O[16] = n))
              : (n = O[16])
            let C = Number("suggested" !== M) + n
            if (
              O[17] !== y ||
              O[18] !== G ||
              O[19] !== H ||
              O[20] !== S ||
              O[21] !== F ||
              O[22] !== w ||
              O[23] !== M ||
              O[24] !== z ||
              O[25] !== E ||
              O[26] !== R ||
              O[27] !== j
            ) {
              let e
              ;(O[29] !== y ||
              O[30] !== H ||
              O[31] !== S ||
              O[32] !== F ||
              O[33] !== w ||
              O[34] !== M ||
              O[35] !== z ||
              O[36] !== E ||
              O[37] !== R ||
              O[38] !== j
                ? ((e = (e) => {
                    let { key: t, message: a } = e
                    return (0, l.jsx)(
                      p.ms.RadioItem,
                      {
                        value: t,
                        variant: H ? "descriptive" : "default",
                        onSelect: () => {
                          if (M === t) return
                          let e = "selected" === S ? u.fX : null
                          ;(H ? (e = "all") : R && (e = "shared" !== t || z ? "sites" : null),
                            (0, v.zl)(F, (0, P.QB)(t, e ? [] : y, e, w, E ? j : [])))
                        },
                        children: (0, l.jsx)(c.A, { ...a }),
                      },
                      t,
                    )
                  }),
                  (O[29] = y),
                  (O[30] = H),
                  (O[31] = S),
                  (O[32] = F),
                  (O[33] = w),
                  (O[34] = M),
                  (O[35] = z),
                  (O[36] = E),
                  (O[37] = R),
                  (O[38] = j),
                  (O[39] = e))
                : (e = O[39]),
                (s = G.map(e)),
                (O[17] = y),
                (O[18] = G),
                (O[19] = H),
                (O[20] = S),
                (O[21] = F),
                (O[22] = w),
                (O[23] = M),
                (O[24] = z),
                (O[25] = E),
                (O[26] = R),
                (O[27] = j),
                (O[28] = s))
            } else s = O[28]
            return (
              O[40] !== M || O[41] !== s
                ? ((i = (0, l.jsx)(p.ms.RadioGroup, { value: M, children: s })), (O[40] = M), (O[41] = s), (O[42] = i))
                : (i = O[42]),
              O[43] !== H || O[44] !== L || O[45] !== k || O[46] !== B || O[47] !== F || O[48] !== w || O[49] !== E
                ? ((o =
                    !k &&
                    (E || B.length > 0) &&
                    (0, l.jsxs)(l.Fragment, {
                      children: [
                        (0, l.jsx)(p.ms.Separator, {}),
                        E && (0, l.jsx)(b.EP, { singleSelect: !0, getSourceFilterHref: H ? P.cf : void 0 }),
                        H &&
                          !E &&
                          (0, l.jsx)(p.ms.SectionLabel, {
                            children: (0, l.jsx)(c.A, { id: "libraryNext.filters.source", defaultMessage: "Source" }),
                          }),
                        B.map((e) => {
                          let { provider: t, href: a } = e,
                            n = (0, _.Y)(L, t),
                            s = (0, l.jsx)(x._, { provider: t, size: "leading" })
                          return H && !(0, r.ZR)(t)
                            ? (0, l.jsx)(
                                p.ms.CheckboxItem,
                                {
                                  leftIcon: s,
                                  closeOnSelect: !0,
                                  checked: t === F.value.suggestedProvider,
                                  onCheckedChange: (e) =>
                                    (0, v.zl)(
                                      F,
                                      (0, v.SE)({
                                        ...(0, v.ER)("/space", "", "/space"),
                                        search: w,
                                        suggestedProvider: e ? t : void 0,
                                      }),
                                    ),
                                  children: (0, l.jsx)("span", { className: "flex-1", children: n }),
                                },
                                t,
                              )
                            : (0, l.jsx)(
                                p.ms.Item,
                                {
                                  leftIcon: s,
                                  rightIcon: H ? A : void 0,
                                  onSelect: () => (0, v.zl)(F, a),
                                  children: n,
                                },
                                t,
                              )
                        }),
                      ],
                    })),
                  (O[43] = H),
                  (O[44] = L),
                  (O[45] = k),
                  (O[46] = B),
                  (O[47] = F),
                  (O[48] = w),
                  (O[49] = E),
                  (O[50] = o))
                : (o = O[50]),
              O[51] !== H || O[52] !== F || O[53] !== $
                ? ((d =
                    H &&
                    (0, l.jsxs)(l.Fragment, {
                      children: [
                        (0, l.jsx)(p.ms.Separator, {}),
                        $ &&
                          (0, l.jsx)(p.ms.Item, {
                            leftIcon: (0, l.jsx)(g.b5, { icon: { 16: h.IYP, 20: h.dbo } }),
                            rightIcon: A,
                            onSelect: () => {
                              ;((0, f.np)(F, { category: "favorites" }),
                                (0, v.zl)(F, (0, v.SE)({ ...F.value, directoryId: null, tab: "favorites" })))
                            },
                            children: (0, l.jsx)(c.A, { id: "library.tabs.favorites", defaultMessage: "Favorites" }),
                          }),
                        (0, l.jsx)(U, {}),
                        (0, l.jsx)(p.ms.Item, {
                          leftIcon: (0, l.jsx)(g.b5, { icon: { 16: h.cSG, 20: h.zwW } }),
                          rightIcon: A,
                          onSelect: () => (0, v.zl)(F, I.zI.trash),
                          children: (0, l.jsx)(c.A, { id: "space.home.filters.deleted", defaultMessage: "Deleted" }),
                        }),
                      ],
                    })),
                  (O[51] = H),
                  (O[52] = F),
                  (O[53] = $),
                  (O[54] = d))
                : (d = O[54]),
              O[55] !== i || O[56] !== o || O[57] !== d || O[58] !== C
                ? ((m = (0, l.jsxs)(b.nZ, { activeFilterCount: C, children: [i, o, d] })),
                  (O[55] = i),
                  (O[56] = o),
                  (O[57] = d),
                  (O[58] = C),
                  (O[59] = m))
                : (m = O[59]),
              m
            )
          }
          if (O[60] !== G || O[61] !== L || O[62] !== B) {
            let e
            ;(O[64] !== L
              ? ((e = (e) => {
                  let { provider: t, href: a } = e
                  return { key: t, name: (0, _.Y)(L, t), href: a }
                }),
                (O[64] = L),
                (O[65] = e))
              : (e = O[65]),
              (y = [...G.map(C), ...B.map(e)]),
              (O[60] = G),
              (O[61] = L),
              (O[62] = B),
              (O[63] = y))
          } else y = O[63]
          let Y = y
          return Y.some((e) => {
            let { key: t } = e
            return t === M
          })
            ? (O[66] !== L
                ? ((w = L.formatMessage({
                    id: "space.home.collectionTabs.label",
                    defaultMessage: "Space collections",
                  })),
                  (O[66] = L),
                  (O[67] = w))
                : (w = O[67]),
              O[68] !== F || O[69] !== M || O[70] !== Y
                ? ((S = (e) => {
                    let t = Y.find((t) => t.key === e)
                    null != t && t.key !== M && (0, v.zl)(F, t.href)
                  }),
                  (O[68] = F),
                  (O[69] = M),
                  (O[70] = Y),
                  (O[71] = S))
                : (S = O[71]),
              O[72] !== M || O[73] !== w || O[74] !== S || O[75] !== Y
                ? ((T = (0, l.jsx)(m.t, {
                    variant: "browse",
                    scrollable: !0,
                    ariaLabel: w,
                    tabs: Y,
                    selectedKey: M,
                    onSelect: S,
                  })),
                  (O[72] = M),
                  (O[73] = w),
                  (O[74] = S),
                  (O[75] = Y),
                  (O[76] = T))
                : (T = O[76]),
              T)
            : null
        },
      },
    )
  },
  nJVl(e, t, a) {
    var l = a("cIap"),
      n = a("G6xx"),
      r = a("Eg2v"),
      s = a("cFNI"),
      i = a("yKhQ"),
      o = a("H5Qk"),
      c = a("xmjg"),
      d = a("TCFx"),
      u = a("jU86"),
      p = a("reVW"),
      h = a("Waus")
    let g = [
      {
        key: "suggested",
        metricCollection: "all",
        assets: { 16: c.Z, 20: c.e },
        message: (0, o.zR)({ id: "space.home.allTitle", defaultMessage: "All" }),
      },
      {
        key: "all",
        metricCollection: "your_items",
        assets: { 16: s.x, 20: i.y },
        message: (0, o.zR)({ id: "space.home.yourItems", defaultMessage: "Your items" }),
      },
      {
        key: "shared",
        metricCollection: "shared_with_you",
        assets: { 16: n.P, 20: r.s },
        message: (0, o.zR)({ id: "space.home.sharedWithYou", defaultMessage: "Shared with you" }),
      },
    ]
    a.d(
      t,
      {},
      {
        Cl: function (e) {
          return "/space" === e.basePath && !e.deleted && ((0, d.vM)(e.directoryId) || (0, d.$n)(e.directoryId))
        },
        Lm: function (e) {
          return `/spaces/${encodeURIComponent(e)}`
        },
        MU: function (e, t) {
          return !t || "suggested" !== e.tab || e.search || e.categories.some(d.bI) ? e.sources : []
        },
        OB: function (e, t = (0, u.ER)(e.pathname, e.search, "/space")) {
          return (
            "/space" === t.basePath &&
            !t.deleted &&
            null != t.directoryId &&
            !t.directoryId.startsWith("library:") &&
            null == e.searchParams.get("view") &&
            ("suggested" === t.tab || "all" === t.tab || "recent" === t.tab || "native" !== (0, d.oh)(t.directoryId))
          )
        },
        QB: function (e, t, a, l = "", n = []) {
          let r = new URL(
            (0, u.SE)({
              basePath: "/space",
              directoryId: "shared" === e ? "library:collection:shared-with-me" : null,
              tab: "suggested" === e ? "suggested" : "all",
              deleted: !1,
              search: l,
              categories: t,
              sources: "shared" === e ? [] : n,
            }),
            "https://chatgpt.com",
          )
          return (
            null != a && r.searchParams.set("artifact", a),
            r.search ? r.pathname + r.search : "/space?tab=suggested"
          )
        },
        Qv: function (e, t, a) {
          let l = a.get("view")
          return e.deleted || (null != l && "assigned" !== l)
            ? null
            : (0, p.yP)(t)?.route === p.K.directory && "library:collection:shared-with-me" === e.directoryId
              ? "shared"
              : (0, p.GD)(t)
                ? "favorites" === e.tab || "all" === e.tab
                  ? "all"
                  : "suggested" === e.tab
                    ? "suggested"
                    : null
                : null
        },
        YO: g,
        ZU: function (e, t) {
          return (
            !("slides" === t && (0, h.D)(e)) &&
            "images" !== t &&
            "files" !== t &&
            !e.deleted &&
            (null == e.directoryId || "library:collection:shared-with-me" === e.directoryId)
          )
        },
        _l: { pages: "pages", images: "images", presentations: "slides", spreadsheets: "sheets" },
        cf: function (e) {
          return (0, u.SE)({ ...e, categories: [], spaceHomeAll: !0 })
        },
        dm: function (e, t) {
          if ("/space" !== e.basePath || e.deleted) return null
          if (null != t) return t
          let { directoryId: a } = e
          return null != a && ((0, l.YO)(a)?.kind === "root" || (0, d.$n)(a)) ? (0, d.oh)(a) : null
        },
        eL: function (e, t, a, l = [], n = "") {
          let r = 1 === a.length ? a[0] : "items",
            s =
              a.length > 1
                ? e.formatList(
                    a.map((t) =>
                      e.formatMessage(
                        {
                          id: "space.savedSearch.listType",
                          defaultMessage:
                            "{key, select, sites {sites} dashboards {dashboards} pages {pages} presentations {slides} spreadsheets {sheets} images {images} meetings {meeting notes} documents {documents} pdfs {PDFs} other {items}}",
                        },
                        { key: t },
                      ),
                    ),
                  )
                : null,
            i = e.formatMessage(
              {
                id: "space.savedSearch.viewDescription",
                defaultMessage:
                  "{collection, select, all {Your } shared {Shared } suggested {All } favorites {Your favorite } other {}}{source, select, uploaded {uploaded } generated {generated } both {uploaded or generated } other {}}{type, select, sites {sites} dashboards {dashboards} pages {pages} presentations {slides} spreadsheets {sheets} images {images} meetings {meeting notes} documents {documents} pdfs {PDFs} other {items}}{hasQuery, select, yes { matching \u2018{query}\u2019} other {}}",
              },
              {
                collection: t ?? "standalone",
                source: l.length > 1 ? "both" : (l[0] ?? "any"),
                type: r,
                hasQuery: n ? "yes" : "no",
                query: n,
              },
            ),
            o = null == t ? i.charAt(0).toLocaleUpperCase(e.locale) + i.slice(1) : i
          return null == s ? o : `${o} \xb7 ${s}`
        },
        f4: function (e) {
          return "selected" === e.pageTypeFilter || (1 === e.categories.length && "images" === e.categories[0])
        },
        tw: function (e = "") {
          if (null == e) return "/space?artifact=all"
          let t = new URLSearchParams({ artifact: "spaces" })
          return (e && t.set("space_search", e), `/space?${t}`)
        },
      },
    )
  },
  iC9N(e, t, a) {
    var l = a("HGuJ"),
      n = a("QxN6")
    a.d(
      t,
      {},
      {
        w: function (e) {
          return {
            openPageFile: (t) => (0, l.openChatGptFile)(e, t),
            openLibraryFile: (t, a) => (0, n.openLibraryFileTab)(e, t, a),
          }
        },
      },
    )
  },
  XLpt(e, t, a) {
    a.d(t, { b: () => q, C: () => Q })
    var l = a("alUj"),
      n = a("niyd"),
      r = a("QBk8"),
      s = a("JyQW"),
      i = a("fo2r"),
      o = a("AApV"),
      c = a("Uokk"),
      d = a("VsZQ"),
      u = a("To5n"),
      p = a("Y5Sy"),
      h = a("SGsN"),
      g = a("svjy"),
      m = a("nlNF"),
      f = a("NRR1"),
      v = a("OoIX"),
      y = a("rpnz"),
      b = a("SEOK"),
      x = a("m2t2"),
      _ = a("hlkZ"),
      j = a("OWtl"),
      I = a("wKT5")
    let w = (0, i.vP)(j.u, !1)
    var S = a("DaEN"),
      A = a("ygO2"),
      P = a("MrQ5"),
      k = a("bVeK"),
      E = a("Bbed"),
      U = a("UxN3"),
      C = a("OTVG"),
      T = a("Irpi"),
      O = a("yGJW"),
      M = a("s4OC"),
      N = a("vWM6"),
      R = a("e1xH"),
      F = a("cGL0"),
      D = a("NnV7"),
      L = a("Kw4a"),
      G = a("kqqm"),
      H = a("vtoG"),
      V = a("N7ab")
    let B = (0, E._)(
        async () =>
          (
            await Promise.all([
              a.e(704615),
              a.e(633784),
              a.e(233836),
              a.e(885259),
              a.e(38232),
              a.e(901236),
              a.e(30471),
            ]).then(() => a("xr6p"))
          ).SpaceDocumentTemplateGallery,
        { fallback: V.Z, errorFallback: (e) => (0, l.jsx)(V.Z, { ...e, failed: !0 }) },
      ),
      z = { pages: "page", slides: "presentation", sheets: "spreadsheet", "page-type": "page-type" }
    function Q(e) {
      let t,
        a,
        s,
        d,
        p,
        E,
        C,
        V,
        Q,
        q,
        W,
        Z,
        J = (0, n.c)(71),
        { space: X, onCreateFolder: ee, flat: et, emptyAction: ea, onImport: el } = e,
        en = void 0 !== et && et,
        er = (0, i.gh)(j.u),
        es = (0, u.Zp)(),
        ei = (0, u.zy)(),
        eo = (0, i.Ul)(R.q),
        ec = (0, i.Ul)(!!en && I.IN),
        [ed, eu] = (0, o.useState)(),
        ep = (0, i.Ul)(en && L.ou)
      J[0] !== eo || J[1] !== en || J[2] !== ep
        ? ((t = en && (ep || eo.includes("granola_presentation"))), (J[0] = eo), (J[1] = en), (J[2] = ep), (J[3] = t))
        : (t = J[3])
      let eh = t,
        eg = (0, i.Ul)(y.ut),
        em = (0, i.Ul)(!!ec && w),
        ef = (0, i._U)(v.m2, X.root_page_id),
        { data: ev, isError: ey } = (0, i._U)(_.VB, X.root_page_id),
        eb = null == ef && !ey && ev?.metadata.access.can_write === !0 && "request_changes" !== X.interaction_mode,
        ex = eh && eb && ed === X.root_page_id,
        e_ = (0, o.useRef)(!1)
      J[4] !== er
        ? ((a = () => {
            e_.current &&
              ((e_.current = !1),
              (0, O.yy)(er, r.CodexSpacesTemplateGallery, {
                action: r.CodexSpacesTemplateGalleryAction.CODEX_SPACES_TEMPLATE_GALLERY_ACTION_CLOSED,
              }))
          }),
          (J[4] = er),
          (J[5] = a))
        : (a = J[5])
      let ej = a
      ;(J[6] !== ex || J[7] !== ej
        ? ((s = () => {
            ex ? (e_.current = !0) : ej()
          }),
          (d = [ex, ej]),
          (J[6] = ex),
          (J[7] = ej),
          (J[8] = s),
          (J[9] = d))
        : ((s = J[8]), (d = J[9])),
        (0, o.useLayoutEffect)(s, d),
        null == ed || ex || eu(void 0))
      let eI = eg || em || !eb,
        ew = eI ? void 0 : N.o
      J[10] !== ei || J[11] !== es || J[12] !== er || J[13] !== X.root_page_id
        ? ((p = () =>
            (0, M.createAndOpenPage)(er, void 0, {
              parentPageId: X.root_page_id,
              fromList: { location: ei, navigate: es },
            })),
          (J[10] = ei),
          (J[11] = es),
          (J[12] = er),
          (J[13] = X.root_page_id),
          (J[14] = p))
        : (p = J[14])
      let eS = p
      if (
        (J[15] !== eS || J[16] !== eI || J[17] !== ew
          ? ((E = { ...T.Eu, disabled: eI, onSelect: eS, onFocus: ew, onPointerEnter: ew, onPointerDown: ew }),
            (J[15] = eS),
            (J[16] = eI),
            (J[17] = ew),
            (J[18] = E))
          : (E = J[18]),
        J[19] !== ec || J[20] !== eI || J[21] !== eo || J[22] !== er || J[23] !== X || J[24] !== E)
      ) {
        let e, t
        ;(J[26] !== er || J[27] !== X.root_page_id
          ? ((e = (e) => void (0, F.createAndOpenNativePage)(er, e, X.root_page_id)),
            (J[26] = er),
            (J[27] = X.root_page_id),
            (J[28] = e))
          : (e = J[28]),
          J[29] !== ec || J[30] !== eI || J[31] !== er || J[32] !== X
            ? ((t = ec
                ? [
                    {
                      key: "page-type",
                      leftIcon: (0, l.jsx)(U.b5, { icon: S.H }),
                      label: (0, l.jsx)(c.A, { ...D.cl.dashboardType }),
                      disabled: eI,
                      onSelect: () =>
                        void (async function (e, t) {
                          let a = e.get(f.DO),
                            l = e.get(f.$M)
                          if (null == a || null == l || e.get(w) || e.get(y.ut) || !(0, v.pF)(e, t.root_page_id)) return
                          let n = e.get(m.x2),
                            r = (0, f.hI)(e, a, void 0, void 0, l)
                          e.set(w, !0)
                          try {
                            let s = await e
                              .get(_.N3)
                              .mutateAsync({
                                accountId: a,
                                signal: r.signal,
                                expectedIdentity: { accountId: a, userId: l },
                                requestBody: {
                                  title: e
                                    .get(g.g)
                                    .formatMessage({
                                      id: "space.create.dashboard.untitled",
                                      defaultMessage: "Untitled dashboard",
                                      description: "Initial title of a blank dashboard in a Space",
                                    }),
                                  document_type: I.K5,
                                  parent_page_id: t.root_page_id,
                                  idempotency_key: crypto.randomUUID(),
                                },
                              })
                            if (
                              (r.signal.throwIfAborted(),
                              s.metadata.document_type !== I.K5 || s.metadata.drive_space_id !== t.id)
                            )
                              throw Error("dashboard_creation_destination_mismatch")
                            if (((0, _.Ok)(e, a, s), e.get(m.x2) === n)) {
                              let l = s.metadata.page_id
                              ;(0, x.J1)(e, l, {
                                to: `/space/${l}`,
                                state: {
                                  ...(n && (0, b.$B)(n, a, l)),
                                  spaceSidebarAccountId: a,
                                  spaceSidebarRootPageId: t.root_page_id,
                                },
                              })
                            }
                          } catch {
                            r.signal.aborted ||
                              e
                                .get(h.Id)
                                .danger(
                                  e
                                    .get(g.g)
                                    .formatMessage({
                                      id: "space.create.dashboard.unconfirmed",
                                      defaultMessage:
                                        "Couldn\u2019t confirm the new dashboard. Check this space before trying again.",
                                      description:
                                        "Creation failed or the new dashboard could not be confirmed in the Space",
                                    }),
                                  { errorAnalytics: { toastId: "space.create.dashboard.failed" } },
                                )
                          } finally {
                            ;(e.set(w, !1), r.stop())
                          }
                        })(er, X),
                    },
                  ]
                : []),
              (J[29] = ec),
              (J[30] = eI),
              (J[31] = er),
              (J[32] = X),
              (J[33] = t))
            : (t = J[33]),
          (C = [E, ...(0, T.s2)(eo, eI, e), ...t]),
          (J[19] = ec),
          (J[20] = eI),
          (J[21] = eo),
          (J[22] = er),
          (J[23] = X),
          (J[24] = E),
          (J[25] = C))
      } else C = J[25]
      let eA = C
      J[34] !== eI ||
      J[35] !== eA ||
      J[36] !== en ||
      J[37] !== ex ||
      J[38] !== ei ||
      J[39] !== ee ||
      J[40] !== el ||
      J[41] !== ej ||
      J[42] !== eh ||
      J[43] !== X
        ? ((V = (e) =>
            (0, l.jsxs)(l.Fragment, {
              children: [
                (0, l.jsxs)(P.Ab, {
                  disabled: en ? eI : void 0,
                  align: "end",
                  contentClassName: en ? "text-start" : void 0,
                  contentWidth: "menu",
                  triggerButton: e,
                  children: [
                    eA.map(Y),
                    null != ee && (0, l.jsx)(P.ms.Separator, {}),
                    null != ee &&
                      (0, l.jsx)(P.ms.Item, {
                        disabled: eI,
                        leftIcon: (0, l.jsx)(U.b5, { icon: { 16: k.efV, 20: k.nex } }),
                        onSelect: ee,
                        children: (0, l.jsx)(c.A, { id: "space.create.folder", defaultMessage: "Folder" }),
                      }),
                    (eh || null != el) && (0, l.jsx)(P.ms.Separator, {}),
                    eh && (0, l.jsx)(H.i, { disabled: eI, prefetch: $, onOpen: () => eu(X.root_page_id) }),
                    null != el &&
                      (0, l.jsx)(P.ms.Item, {
                        leftIcon: (0, l.jsx)(U.b5, { icon: { 16: k.MxM, 20: k.vHO } }),
                        onSelect: el,
                        children: (0, l.jsx)(c.A, {
                          id: "codex.pages.import.fromNotion",
                          defaultMessage: "Import from Notion",
                        }),
                      }),
                  ],
                }),
                ex &&
                  (0, l.jsx)(B, {
                    space: X,
                    initialCategory: new URLSearchParams(ei.search).get("category"),
                    onClose: () => {
                      ;(ej(), eu(void 0))
                    },
                  }),
              ],
            })),
          (J[34] = eI),
          (J[35] = eA),
          (J[36] = en),
          (J[37] = ex),
          (J[38] = ei),
          (J[39] = ee),
          (J[40] = el),
          (J[41] = ej),
          (J[42] = eh),
          (J[43] = X),
          (J[44] = V))
        : (V = J[44])
      let eP = V
      if (null != ea) {
        let e,
          t,
          { view: a, label: n } = ea
        if ("all" === a) {
          let e, t
          return (
            J[45] !== eI || J[46] !== n
              ? ((e = (0, l.jsx)(G.EC, { disabled: eI, children: n })), (J[45] = eI), (J[46] = n), (J[47] = e))
              : (e = J[47]),
            J[48] !== eP || J[49] !== e ? ((t = eP(e)), (J[48] = eP), (J[49] = e), (J[50] = t)) : (t = J[50]),
            t
          )
        }
        J[51] !== eA || J[52] !== a
          ? ((e = eA.find((e) => {
              let { key: t } = e
              return t === z[a]
            })),
            (J[51] = eA),
            (J[52] = a),
            (J[53] = e))
          : (e = J[53])
        let r = e,
          s = r?.disabled !== !1,
          i = r?.onSelect,
          o = "pages" === a ? ew : void 0
        return (
          J[54] !== n || J[55] !== s || J[56] !== i || J[57] !== o
            ? ((t = (0, l.jsx)(G.EC, { disabled: s, onClick: i, onIntent: o, children: n })),
              (J[54] = n),
              (J[55] = s),
              (J[56] = i),
              (J[57] = o),
              (J[58] = t))
            : (t = J[58]),
          t
        )
      }
      if (en) {
        let e, t
        return (
          J[59] !== eI ? ((e = (0, l.jsx)(K, { disabled: eI })), (J[59] = eI), (J[60] = e)) : (e = J[60]),
          J[61] !== eP || J[62] !== e ? ((t = eP(e)), (J[61] = eP), (J[62] = e), (J[63] = t)) : (t = J[63]),
          t
        )
      }
      return (
        J[64] === Symbol.for("react.memo_cache_sentinel")
          ? ((Q = (0, l.jsx)(c.A, { id: "space.home.create.new", defaultMessage: "New" })),
            (q = (0, l.jsx)(k.Aq_, {})),
            (J[64] = Q),
            (J[65] = q))
          : ((Q = J[64]), (q = J[65])),
        J[66] !== eI
          ? ((W = (0, l.jsxs)(A.$, {
              color: "primary",
              size: "pageAction",
              radius: "full",
              disabled: eI,
              children: [Q, q],
            })),
            (J[66] = eI),
            (J[67] = W))
          : (W = J[67]),
        J[68] !== eP || J[69] !== W ? ((Z = eP(W)), (J[68] = eP), (J[69] = W), (J[70] = Z)) : (Z = J[70]),
        Z
      )
    }
    function $() {
      B.prefetch()
    }
    function Y(e) {
      let { key: t, label: a, ...n } = e
      return (0, l.jsx)(P.ms.Item, { ...n, children: a }, t)
    }
    function q(e) {
      let t,
        a,
        r,
        o = (0, n.c)(8),
        { seatBlocksEdits: c, needsSpaceAccess: u } = e,
        h = (0, d.A)(),
        g = (0, i.Ul)(c && p.Nk)
      if (!(void 0 !== u && u) && !g) {
        let e
        return (
          o[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, l.jsx)(K, { disabled: !0 })), (o[0] = e))
            : (e = o[0]),
          e
        )
      }
      o[1] !== h
        ? ((t = h.formatMessage({
            id: "space.create.editAccess",
            defaultMessage: "You need edit access to create items in this space",
          })),
          (o[1] = h),
          (o[2] = t))
        : (t = o[2])
      let m = t
      return (
        o[3] !== m
          ? ((a = (0, l.jsx)("span", {
              className: "inline-flex",
              children: (0, l.jsx)(K, { disabled: !0, "aria-description": m }),
            })),
            (o[3] = m),
            (o[4] = a))
          : (a = o[4]),
        o[5] !== m || o[6] !== a
          ? ((r = (0, l.jsx)(s.m, { content: m, children: a })), (o[5] = m), (o[6] = a), (o[7] = r))
          : (r = o[7]),
        r
      )
    }
    function K(e) {
      let t,
        a = (0, n.c)(2)
      return (
        a[0] !== e
          ? ((t = (0, l.jsx)(C.G, { size: "pageAction", uniformAtMobile: !0, flatSpace: !0, ...e })),
            (a[0] = e),
            (a[1] = t))
          : (t = a[1]),
        t
      )
    }
  },
  Kw4a(e, t, a) {
    var l = a("fo2r"),
      n = a("OFP1"),
      r = a("QufO"),
      s = a("OWtl"),
      i = a("OMIV"),
      o = a("e1xH")
    let c = (0, l.i1)(s.u, (e, { get: t }) =>
        "grid" === e || "create" === e || ("onboarding" === e && t(r.sd)) ? "template" : "default",
      ),
      d = (0, l.un)(s.u, ({ get: e }) => {
        let t = e(n.lN).status
        return e(o.pagesEnabled$) && ("allowed" === t || "denied" === t)
      }),
      u = (0, l.un)(s.u, ({ get: e }) => e(d) && e(i.JW, "183803860"))
    a.d(t, {}, { Pu: c, ou: d, wu: u, xk: d })
  },
  I8SU(e, t, a) {
    var l = a("fo2r"),
      n = a("meUz"),
      r = a("ASxG"),
      s = a("SkLA"),
      i = a("SPnB"),
      o = a("g2p6"),
      c = a("xjn7"),
      d = a("e1xH"),
      u = a("OWtl"),
      p = a("WFY2"),
      h = a("kpIY"),
      g = a("NRR1"),
      m = a("v5SL")
    let f = r.Ikc({ [s.iI]: r.YjP() }),
      v = (0, l.bD)(u.u, (e) => !1),
      y = (0, l.bD)(u.u, (e) => !1),
      b = (0, l.un)(u.u, ({ get: e }) => {
        let t = e(s.Df)
        return null != t && t.accountId === e(g.DO) ? t : null
      }),
      x = (0, l.un)(u.u, ({ get: e }) => {
        let t = e(b)
        return e(d.pagesEnabled$) && null != t && !e(m.i2, t.key) && (e(s.f_, t.key) || e(y, t.key) || !1 === e(s.aJ))
      })
    async function _(e) {
      let t = e.get(b)
      if (!e.get(d.pagesEnabled$) || null == t || e.get(m.i2, t.key) || !0 !== e.get(s.zw)[t.key] || e.get(v, t.key))
        return
      let l = new AbortController(),
        r = e.watch(({ get: e }) => {
          ;(e(b)?.key !== t.key || e(g.DO) !== t.accountId) && l.abort()
        }),
        i = e.query.snapshot(o.s6)
      e.set(v, t.key, !0)
      try {
        let { Request: e } = await Promise.resolve().then(() => a("Kwur"))
        l.signal.throwIfAborted()
        let r = await e.safePost("/settings/announcement_viewed", {
          expectedIdentity: { accountId: t.accountId, userId: t.userId },
          additionalHeaders: { "ChatGPT-Account-ID": t.accountId, [n.zBc]: t.accountId },
          parameters: { query: { announcement_id: s.iI } },
          signal: l.signal,
        })
        l.signal.throwIfAborted()
        let o = f.safeParse(r)
        if (!o.success) return
        ;((0, h.EG)(s.Ew, { entries: { [t.key]: { value: o.data[s.iI] } } }),
          await i.cancel(),
          i.setData((e) =>
            null == e ? e : { ...e, seenAnnouncements: { ...e.seenAnnouncements, [s.iI]: o.data[s.iI] } },
          ),
          null != i.getData() || l.signal.aborted || (await i.invalidate()))
      } catch {
        l.signal.aborted || p.v.warning("Failed to sync Space introduction viewed state")
      } finally {
        ;(r(), e.set(v, t.key, !1))
      }
    }
    a.d(
      t,
      {},
      {
        Tj: function (e, t) {
          let a = e.get(b)
          if (!(a?.key !== t || e.get(m.i2, t))) {
            if ((e.set(y, t, !1), !0 !== e.get(s.aJ))) {
              let l = (0, c.XS)({ accountId: a.accountId, userId: e.get(i.chatGptAuthenticatedUserId$) })
              ;(null != l && (0, c.pV)(e, l, { viewMode: "list" }),
                (0, h.EG)(s.Ew, { entries: { [t]: { value: !0 } } }))
            }
            _(e)
          }
        },
        kx: x,
        spaceIntroductionIdentity$: b,
        syncSpaceIntroductionSeen: _,
        vV: y,
      },
    )
  },
  VU3o(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      r = a("QBk8"),
      s = a("D015"),
      i = a("RmvK"),
      o = a("fo2r"),
      c = a("AApV"),
      d = a("Uokk"),
      u = a("SPnB"),
      p = a("ygO2"),
      h = a("evwP"),
      g = a("RNul"),
      m = a("Eqxm"),
      f = a("QufO"),
      v = a("rpnz"),
      y = a("e1xH"),
      b = a("iyTF"),
      x = a("yGJW"),
      _ = a("OWtl"),
      j = a("UFWi"),
      I = a("Vx7B"),
      w = a("gXUG"),
      S = a("iOgI")
    function A(e) {
      let t,
        a,
        u,
        p,
        h,
        b,
        w = (0, n.c)(25),
        {
          template: A,
          parentPageId: P,
          onOpen: k,
          onSelect: E,
          templatePosition: U,
          surface: C,
          compactTitle: T,
          disabled: O,
        } = e,
        M = (0, o.gh)(_.u),
        N = (0, o._U)(y.H6, "granola_presentation"),
        R = (0, o.Ul)(S.M),
        F = (0, o.Ul)(f.vH),
        D = (0, o.Ul)(v.ut),
        L = (0, i.tF)(),
        G = "onboarding" === C || "grid" === C,
        H = (0, c.useRef)(null)
      if (
        (w[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = () => () => H.current?.abort()), (a = []), (w[0] = t), (w[1] = a))
          : ((t = w[0]), (a = w[1])),
        (0, c.useEffect)(t, a),
        !N)
      )
        return null
      if (R === A.id) {
        let e
        ;(w[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsxs)("span", {
              className: "inline-flex items-center gap-1",
              role: "status",
              children: [
                (0, l.jsx)(g.y, { as: "span", className: "icon-xxs" }),
                (0, l.jsx)(d.A, { id: "space.slideTemplates.opening", defaultMessage: "Opening\u2026" }),
              ],
            })),
            (w[2] = e))
          : (e = w[2]),
          (u = e))
      } else if (void 0 !== T && T) {
        let e
        ;(w[3] !== A.title
          ? ((e = (0, l.jsx)("span", { className: "text-sm", children: A.title })), (w[3] = A.title), (w[4] = e))
          : (e = w[4]),
          (u = e))
      }
      w[5] !== F || w[6] !== C || w[7] !== A
        ? ((p =
            "create" === C || F
              ? (0, l.jsx)(
                  j.gr,
                  {
                    metadata: "source" in A ? A.thumbnailMetadata : void 0,
                    src: "source" in A ? A.thumbnailUrl : A.thumbnail,
                  },
                  "source" in A ? A.thumbnailUrl : A.thumbnail,
                )
              : (0, l.jsx)("img", {
                  ref: "grid" === C ? m.b : void 0,
                  crossOrigin: "grid" === C && "source" in A ? "anonymous" : void 0,
                  className: "size-full object-cover",
                  src: "source" in A ? A.thumbnailUrl : A.thumbnail,
                  alt: "",
                  draggable: !1,
                })),
          (w[5] = F),
          (w[6] = C),
          (w[7] = A),
          (w[8] = p))
        : (p = w[8])
      let V = (void 0 !== O && O) || null != R || (D && null == E) || !L,
        B = R === A.id ? "dimmed" : "unchanged"
      return (
        w[9] !== k || w[10] !== E || w[11] !== G || w[12] !== P || w[13] !== M || w[14] !== A || w[15] !== U
          ? ((h = () => {
              ;(G &&
                (0, x.yy)(M, r.CodexSpacesOnboarding, {
                  action: r.CodexSpacesOnboardingAction.CODEX_SPACES_ONBOARDING_ACTION_ITEM_SELECTED,
                  item: r.CodexSpacesOnboardingItem.CODEX_SPACES_ONBOARDING_ITEM_TEMPLATES,
                }),
              (0, x.yy)(M, r.CodexSpacesTemplateGallery, {
                action: G
                  ? r.CodexSpacesTemplateGalleryAction.CODEX_SPACES_TEMPLATE_GALLERY_ACTION_HOME_TILE_SELECTED
                  : r.CodexSpacesTemplateGalleryAction.CODEX_SPACES_TEMPLATE_GALLERY_ACTION_TEMPLATE_SELECTED,
                category: "slides",
                templateId: A.id,
                templatePosition: null == U ? void 0 : (0, s.At)(U),
                selectionSurface: G
                  ? r.CodexSpacesTemplateSelectionSurface.CODEX_SPACES_TEMPLATE_SELECTION_SURFACE_SPACE_HOME_TILE
                  : r.CodexSpacesTemplateSelectionSurface.CODEX_SPACES_TEMPLATE_SELECTION_SURFACE_MODAL,
              }),
              null != E)
                ? E(A)
                : ((H.current = new AbortController()),
                  (0, S._)({ scope: M, template: A, parentPageId: P, onOpen: k, signal: H.current.signal }))
            }),
            (w[9] = k),
            (w[10] = E),
            (w[11] = G),
            (w[12] = P),
            (w[13] = M),
            (w[14] = A),
            (w[15] = U),
            (w[16] = h))
          : (h = w[16]),
        w[17] !== C || w[18] !== p || w[19] !== V || w[20] !== B || w[21] !== h || w[22] !== A.title || w[23] !== u
          ? ((b = (0, l.jsx)(I.Z, {
              title: A.title,
              kind: "slides",
              surface: C,
              titleContent: u,
              preview: p,
              disabled: V,
              disabledAppearance: B,
              onOpen: h,
            })),
            (w[17] = C),
            (w[18] = p),
            (w[19] = V),
            (w[20] = B),
            (w[21] = h),
            (w[22] = A.title),
            (w[23] = u),
            (w[24] = b))
          : (b = w[24]),
        b
      )
    }
    a.d(
      t,
      {},
      {
        X: function (e) {
          let t,
            a,
            r,
            s,
            i = (0, n.c)(24),
            { heading: m, onSelect: f } = e,
            v = (0, o.gh)(_.u),
            x = (0, o._U)(y.H6, "granola_presentation"),
            j = (0, o.Ul)(u.o8),
            I = (0, o.Ul)(x ? w.G : null),
            { isLoading: S, isError: P } = (0, o.Ul)(x ? b.i8 : null) ?? {},
            k = (0, c.useId)()
          if (!x) return null
          if (S) {
            let e, a
            ;(i[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, l.jsx)(g.y, {})), (i[0] = e)) : (e = i[0]),
              i[1] === Symbol.for("react.memo_cache_sentinel")
                ? ((a = (0, l.jsxs)("div", {
                    className: "flex min-h-56 items-center justify-center",
                    role: "status",
                    children: [
                      e,
                      (0, l.jsx)("span", {
                        className: "sr-only",
                        children: (0, l.jsx)(d.A, {
                          id: "space.slideTemplates.loading",
                          defaultMessage: "Loading Slides templates",
                        }),
                      }),
                    ],
                  })),
                  (i[1] = a))
                : (a = i[1]),
              (t = a))
          } else if (P) {
            let e, a, n, r
            ;(i[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, l.jsx)(d.A, {
                  id: "space.slideTemplates.loadFailed",
                  defaultMessage: "Couldn\u2019t load Slides templates",
                })),
                (i[2] = e))
              : (e = i[2]),
              i[3] !== v ? ((a = () => void (0, b.JF)(v)), (i[3] = v), (i[4] = a)) : (a = i[4]),
              i[5] === Symbol.for("react.memo_cache_sentinel")
                ? ((n = (0, l.jsx)(d.A, { id: "space.slideTemplates.retry", defaultMessage: "Try again" })), (i[5] = n))
                : (n = i[5]),
              i[6] !== a
                ? ((r = (0, l.jsxs)(h.W, {
                    children: [e, (0, l.jsx)(p.$, { color: "ghost", size: "toolbar", onClick: a, children: n })],
                  })),
                  (i[6] = a),
                  (i[7] = r))
                : (r = i[7]),
              (t = r))
          } else if (I?.length === 0) {
            let e
            ;(i[8] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, l.jsx)(h.W, {
                  children: (0, l.jsx)(d.A, {
                    id: "space.slideTemplates.empty",
                    defaultMessage: "No Slides templates available",
                  }),
                })),
                (i[8] = e))
              : (e = i[8]),
              (t = e))
          } else {
            let e, a
            ;(i[9] !== f || i[10] !== I || i[11] !== j
              ? ((e = I?.map((e, t) =>
                  (0, l.jsx)(
                    A,
                    {
                      template: e,
                      templatePosition: null == j ? void 0 : t + 1,
                      onSelect: f,
                      surface: "gallery",
                      compactTitle: !0,
                    },
                    e.id,
                  ),
                )),
                (i[9] = f),
                (i[10] = I),
                (i[11] = j),
                (i[12] = e))
              : (e = i[12]),
              i[13] !== e
                ? ((a = (0, l.jsx)("div", {
                    className:
                      "-m-2 grid min-w-0 grid-cols-3 gap-4 p-2 [@media(max-width:30rem)]:grid-cols-1 [@media(max-width:48rem)]:grid-cols-2",
                    children: e,
                  })),
                  (i[13] = e),
                  (i[14] = a))
                : (a = i[14]),
              (t = a))
          }
          return (
            i[15] !== m || i[16] !== k
              ? ((a = (0, l.jsx)("div", {
                  className: "sticky top-0 z-10 -mx-4 mb-3 flex items-center justify-between gap-2 px-4 py-4",
                  children: (0, l.jsx)("h3", { id: k, className: "m-0 body-md font-semibold", children: m }),
                })),
                (i[15] = m),
                (i[16] = k),
                (i[17] = a))
              : (a = i[17]),
            i[18] !== t
              ? ((r = (0, l.jsx)("div", { "data-sticky-section-content": !0, children: t })), (i[18] = t), (i[19] = r))
              : (r = i[19]),
            i[20] !== k || i[21] !== a || i[22] !== r
              ? ((s = (0, l.jsxs)("section", { "aria-labelledby": k, children: [a, r] })),
                (i[20] = k),
                (i[21] = a),
                (i[22] = r),
                (i[23] = s))
              : (s = i[23]),
            s
          )
        },
        q: A,
      },
    )
  },
  gXUG(e, t, a) {
    a.d(t, { G: () => p })
    var l = a("fo2r"),
      n = a("SPnB"),
      r = a("iyTF"),
      s = a("OWtl"),
      i = a("JYRT"),
      o = a("ASxG"),
      c = a("wzAt")
    let d = o.YOg(o.YjP().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)).refine((e) => new Set(e).size === e.length),
      u = o.Ikc({
        targeting: o.Ikc({ recommendations: o.Ikc({ business: d, education: d, individual: d, fallback: d }) }),
      }),
      p = (0, l.un)(s.u, ({ get: e }) => {
        let { data: t } = e(r.i8)
        if (null == t || null == e(n.o8)) return t
        let a = e(i.X, "1122994996")
        return (function (e, t, a) {
          let l = u.safeParse(t)
          if (!l.success) return e
          let n = l.data.targeting.recommendations[(0, c.r)(a)],
            r = n.flatMap((t) => e.find((e) => e.id === t) ?? [])
          if (0 === r.length) return e
          let s = e.filter(({ id: e }) => !n.includes(e))
          return [...r, ...s]
        })(t, a?.value, e(n.e0))
      })
  },
  iOgI(e, t, a) {
    var l = a("fo2r"),
      n = a("SPnB"),
      r = a("SGsN"),
      s = a("svjy"),
      i = a("QufO"),
      o = a("nlNF"),
      c = a("rpnz"),
      d = a("dc3a"),
      u = a("e1xH"),
      p = a("SEOK"),
      h = a("kkOV"),
      g = a("m2t2"),
      m = a("hlkZ"),
      f = a("iyTF"),
      v = a("OWtl"),
      y = a("kK7d")
    let b = (0, l.vP)(v.u, null)
    a.d(
      t,
      {},
      {
        M: b,
        _: async function ({ scope: e, template: t, parentPageId: l, onOpen: v, signal: x }) {
          let _,
            j,
            I = e.get(m.DO),
            w = e.get(n.o8)
          if (null == I || null == w || null != e.get(b) || e.get(c.ut) || !e.get(u.H6, "granola_presentation")) return
          let S = (0, m.hI)(e, I, void 0, void 0, w),
            A = new AbortController(),
            P = AbortSignal.any([S.signal, A.signal]),
            k = () => {
              null == _ && A.abort(x.reason)
            }
          ;(x.addEventListener("abort", k, { once: !0 }), x.aborted && k())
          let E = e.get(o.x2)
          e.set(b, t.id)
          try {
            let [n, { preparePageHandoff: o }, { importPreparedArtifact: c }] = await Promise.all([
                (0, f.TM)(e, t, P),
                Promise.all([
                  a.e(593475),
                  a.e(666723),
                  a.e(139067),
                  a.e(430031),
                  a.e(333164),
                  a.e(68876),
                  a.e(302450),
                  a.e(284412),
                  a.e(694843),
                  a.e(752175),
                  a.e(637754),
                  a.e(83317),
                  a.e(504515),
                  a.e(448366),
                ]).then(() => a("azJ3")),
                Promise.all([
                  a.e(593475),
                  a.e(666723),
                  a.e(139067),
                  a.e(430031),
                  a.e(333164),
                  a.e(68876),
                  a.e(302450),
                  a.e(284412),
                  a.e(694843),
                  a.e(752175),
                  a.e(637754),
                  a.e(83317),
                  a.e(504515),
                  a.e(844945),
                ]).then(() => a("kO7B")),
              ]),
              m = await o(
                { kind: "presentation", artifactProto: n, stateVersion: 0, assets: [] },
                P,
                e.get(u.El, "granola_presentation"),
              )
            if ((P.throwIfAborted(), !e.get(u.H6, "granola_presentation"))) return
            let S = await c(e, {
              accountId: I,
              title: t.title,
              documentType: "granola_presentation",
              parentPageId: l,
              prepared: m,
              signal: P,
              onSaveRetry: (t) => {
                if ((j?.close(), (j = void 0), null != t && null == _ && !P.aborted)) {
                  let a = e.get(s.g)
                  j = e
                    .get(r.Id)
                    .danger(a.formatMessage(h.v.granola_presentation.syncFailed), {
                      duration: 0,
                      hasCloseButton: !1,
                      errorAnalytics: { toastId: "space.slideTemplates.saveFailed" },
                      primaryAction: {
                        label: a.formatMessage({
                          id: "pages.native.retry",
                          defaultMessage: "Retry",
                          description: "Retry native document synchronization",
                        }),
                        onClick: t,
                      },
                    })
                }
              },
              onPageCreated: (t) => {
                ;((_ = t),
                  e.set(b, null),
                  x.aborted ||
                    P.aborted ||
                    (v?.(),
                    (0, g.J1)(e, t, {
                      to: `/space/${t}`,
                      state: {
                        ...(null != E ? (0, p.$B)(E, I, t) : void 0),
                        spaceSidebarAccountId: I,
                        spaceSidebarRootPageId: l,
                      },
                    })))
              },
            })
            if ((S.releaseNativeDocument(), !P.aborted && e.get(i.vH) && e.get(u.wr))) {
              let t = await y.Kd.safePost("/pages/{page_id}/preview", {
                parameters: { path: { page_id: S.pageId } },
                expectedIdentity: { accountId: I, userId: w },
                additionalHeaders: { "ChatGPT-Account-ID": I },
                signal: P,
                retry: !1,
              })
              null == t.preview_url || P.aborted || (await (0, d.U9)(e))
            }
          } catch {
            null != _ ||
              P.aborted ||
              e
                .get(r.Id)
                .danger(
                  e
                    .get(s.g)
                    .formatMessage({
                      id: "space.slideTemplates.openFailed",
                      defaultMessage: "Couldn\u2019t open this Slides template. Try again.",
                      description: "Error when a native Slides template cannot be downloaded or opened",
                    }),
                  { errorAnalytics: { toastId: "space.slideTemplates.openFailed" } },
                )
          } finally {
            ;(j?.close(), x.removeEventListener("abort", k), S.stop(), null == _ && e.set(b, null))
          }
        },
      },
    )
  },
  R0Z4(e, t, a) {
    var l = a("fo2r"),
      n = a("SPnB"),
      r = a("ahQQ"),
      s = a("NRR1"),
      i = a("dH0j"),
      o = a("egOE"),
      c = a("XPum")
    let d = (0, l.vP)(r.vn, () => null),
      u = (0, l.un)(r.vn, ({ get: e, scope: t }) => {
        let a = e(n.chatGptAuthenticatedAccountId$),
          l = e(n.chatGptAuthenticatedUserId$),
          i = t.getOwnValue(r.oD)
        return null != a && null != l && i.accountId === a && (null == i.userId || i.userId === l) && e(c.P)
          ? JSON.stringify([a, l, e(s.jv), e(s.$M)])
          : null
      }),
      p = (0, l.un)(r.vn, ({ get: e }) => {
        let t = e(d)
        return null != t && t.identity === e(u) ? t : null
      })
    function h(e) {
      e.set(d, null)
    }
    a.d(
      t,
      {},
      {
        J8: p,
        _f: h,
        s0: function (e) {
          let t = e.watch(({ get: t }) => {
            let a = t(u)
            if (null == a) return void h(e)
            let l = e.get(d)
            return (
              l?.identity !== a && ((l = { identity: a, owner: Symbol("Home visit") }), e.set(d, l)),
              (0, o.OU)(e, l.owner, (0, i.To)(t))
            )
          })
          return () => {
            let a = e.get(d)?.owner
            ;(t(),
              null != a &&
                queueMicrotask(() => {
                  e.get(d)?.owner !== a || (0, o.H9)(e, a) || h(e)
                }))
          }
        },
      },
    )
  },
  LwtL(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      r = a("fo2r"),
      s = a("VsZQ"),
      i = a("Uokk"),
      o = a("BrP7"),
      c = a("cGrE"),
      d = a("jU86")
    a.d(
      t,
      {},
      {
        c: function () {
          let e,
            t,
            a,
            u,
            p,
            h = (0, n.c)(10),
            g = (0, r.gh)(d.Qy),
            m = (0, s.A)()
          ;(h[0] !== m
            ? ((e = m.formatMessage({ id: "space.images.tabs.label", defaultMessage: "Image sources" })),
              (h[0] = m),
              (h[1] = e))
            : (e = h[1]),
            h[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = {
                  key: "generated",
                  name: (0, l.jsx)(i.A, { id: "space.images.tabs.creations", defaultMessage: "Your creations" }),
                }),
                (h[2] = t))
              : (t = h[2]),
            h[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((a = [
                  t,
                  {
                    key: "uploaded",
                    name: (0, l.jsx)(i.A, { id: "space.images.tabs.uploads", defaultMessage: "Uploads" }),
                  },
                ]),
                (h[3] = a))
              : (a = h[3]))
          let f = g.value.sources[0] ?? "generated"
          return (
            h[4] !== g
              ? ((u = (e) => {
                  ;((0, c.np)(g, { sources: [e] }), (0, d.zl)(g, (0, d.SE)({ ...g.value, sources: [e] })))
                }),
                (h[4] = g),
                (h[5] = u))
              : (u = h[5]),
            h[6] !== e || h[7] !== f || h[8] !== u
              ? ((p = (0, l.jsx)(o.t, {
                  variant: "browse",
                  scrollable: !0,
                  ariaLabel: e,
                  tabs: a,
                  selectedKey: f,
                  onSelect: u,
                })),
                (h[6] = e),
                (h[7] = f),
                (h[8] = u),
                (h[9] = p))
              : (p = h[9]),
            p
          )
        },
      },
    )
  },
  ZKw1(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      r = a("AApV"),
      s = a("Uokk"),
      i = a("ygO2"),
      o = a("bVeK"),
      c = a("Bbed"),
      d = a("MbY3")
    let u = (0, c._)(async () => (await a.e(279004).then(() => a("U9kP"))).SpaceSwitcher, {
      fallback: (0, l.jsxs)(i.$, {
        "aria-hidden": !0,
        disabled: !0,
        color: "ghost",
        size: "dialog",
        radius: "full",
        className: "-ms-3 min-w-0",
        children: [(0, l.jsx)("span", { className: "truncate", children: d.DS.name }), (0, l.jsx)(o.Awc, {})],
      }),
      errorFallback: (e) => (0, l.jsx)(p, { ...e }),
    })
    function p(e) {
      let t,
        a,
        o,
        c,
        d = (0, n.c)(7),
        [p, h] = (0, r.useState)("failed")
      if ("ready" === p) {
        let t
        return (d[0] !== e ? ((t = (0, l.jsx)(u, { ...e })), (d[0] = e), (d[1] = t)) : (t = d[1]), t)
      }
      d[2] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = async function () {
            h("loading")
            try {
              ;(await u.preload(), h("ready"))
            } catch {
              h("failed")
            }
          }),
          (d[2] = t))
        : (t = d[2])
      let g = t,
        m = "loading" === p
      return (
        d[3] === Symbol.for("react.memo_cache_sentinel") ? ((a = () => void g()), (d[3] = a)) : (a = d[3]),
        d[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, l.jsx)("span", {
              className: "truncate",
              children: (0, l.jsx)(s.A, { id: "space.switcher.retry", defaultMessage: "Retry space menu" }),
            })),
            (d[4] = o))
          : (o = d[4]),
        d[5] !== m
          ? ((c = (0, l.jsx)(i.$, {
              size: "dialog",
              color: "ghost",
              radius: "full",
              className: "-ms-3 min-w-0",
              loading: m,
              onClick: a,
              children: o,
            })),
            (d[5] = m),
            (d[6] = c))
          : (c = d[6]),
        c
      )
    }
    a.d(t, {}, { u: u })
  },
  OSk5(e, t, a) {
    a.d(t, { K: () => t9 })
    var l = a("alUj"),
      n = a("niyd"),
      r = a("dSuP"),
      s = a("D015"),
      i = a("JOAf"),
      o = a("fo2r"),
      c = a("Bl5Q"),
      d = a("AApV"),
      u = a("VsZQ"),
      p = a("Uokk"),
      h = a("TzYl"),
      g = a("h6fL"),
      m = a("Kwur"),
      f = a("ygO2"),
      v = a("wZQ4"),
      y = a("RNul"),
      b = a("cGrE"),
      x = a("TCFx"),
      _ = a("jU86"),
      j = a("ahQQ"),
      I = a("LcBG"),
      w = a("QufO"),
      S = a("EAun"),
      A = a("aYWA"),
      P = a("QoH2"),
      k = a("sz7l"),
      E = a("vq5I"),
      U = a("yGJW"),
      C = a("hZax"),
      T = a("OMIV"),
      O = a("Wj4L"),
      M = a("e1xH"),
      N = a("hVOg"),
      R = a("ARUL"),
      F = a("Rlv5"),
      D = a("Ekk2"),
      L = a("lJyx"),
      G = a("f67h"),
      H = a("hbwb"),
      V = a("sO5n"),
      B = a("nTUY"),
      z = a("hlkZ"),
      Q = a("E0bF"),
      $ = a("sg90"),
      Y = a("H5Qk"),
      q = a("SPnB"),
      K = a("tl2n"),
      W = a("T7QO"),
      Z = a("UfjI"),
      J = a("Ui6L"),
      X = a("NRR1"),
      ee = a("HhD2"),
      et = a("Ih0z"),
      ea = a("BkKO"),
      el = a("di3x"),
      en = a("x4VO"),
      er = a("IFrF")
    let es = (0, o.vP)(_.Qy, 50),
      ei = (0, Y.YK)({
        "retry-drives": { id: "space.home.retryDrives", defaultMessage: "Retry loading connected drives" },
        "retry-spaces": { id: "space.home.retrySpaces", defaultMessage: "Retry loading spaces" },
        "more-spaces": { id: "space.home.showMoreSpaces", defaultMessage: "Show more spaces" },
      }),
      eo = (0, o.un)(_.Qy, ({ get: e, scope: t }) => {
        let { accountId: a, userId: l } = t.value
        if (null == a || a !== e(X.DO) || l !== e(q.chatGptAuthenticatedUserId$))
          return { items: [], loadingDrives: !1, loadingSpaces: !1, shortcutsAfterFolders: !1 }
        let { providers: n } = e(_.sp),
          r = e(K.$7),
          s = e(_.Lq),
          i = r && !s.isPlaceholderData ? s.data : void 0,
          o = s.isError && null == s.data && r,
          c = e(T.JW, "2015171115") ? null : e(ea.spacesQuery$),
          d = []
        if (null != c) {
          let t = e(q.Kw),
            n = e(es),
            r = e(ee.sB),
            s = (e(en.Zd) ?? [])
              .filter((e) => null == e.deleted_at)
              .sort((e, t) => (r.get(t.id) ?? 0) - (r.get(e.id) ?? 0))
          for (let e of (0 === s.length && c.isError && d.push({ kind: "retry-spaces" }), s.slice(0, n)))
            d.push({ kind: "space", space: e, identity: JSON.stringify([l, a, t, e.id]) })
          s.length > n && d.push({ kind: "more-spaces" })
        }
        let u = [
            ...(o ? [{ kind: "retry-drives" }] : []),
            ...(i ?? []).flatMap((t) => {
              let a = (0, x.sm)(t),
                l = er.aT.find((e) => e.provider === a)
              return null != l && n.includes(a) && ("onedrive" !== a || e(_.UI, a)) ? [{ kind: "drive", ...l }] : []
            }),
          ],
          p = e(T.JW, "2385274044")
        return {
          items: p ? [...u, ...d] : [...d, ...u],
          loadingDrives: null == i && s.isFetching,
          loadingSpaces: c?.isPending === !0,
          shortcutsAfterFolders: p,
        }
      })
    var ec = a("nJVl"),
      ed = a("pyo2"),
      eu = a("QBk8"),
      ep = a("RmvK"),
      eh = a("iyTF"),
      eg = a("OWtl"),
      em = a("jG6n"),
      ef = a("ibtF"),
      ev = a("gXUG")
    let ey = (0, a("xvF4").a)({
      name: "xmark-md-regular-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 3.916565, y: 3.916748, width: 8.166748, height: 8.166687 },
        visualBounds: { x: 3.916565, y: 3.916748, width: 8.166748, height: 8.166687 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 3.916565, y: 3.916748, width: 8.166748, height: 8.166687 },
        center: { x: 7.999939, y: 8.000092 },
        insets: { top: 3.916748, right: 3.916687, bottom: 3.916565, left: 3.916565 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.999939, y: 8.000092 }, foreground: { x: 7.999939, y: 8.000092 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10.8 4.1375c0.3-0.3 0.775-0.3 1.0625 0 0.3 0.2875 0.3 0.7625 0 1.0625l-2.8 2.8 2.8 2.8c0.3 0.3 0.3 0.775 0 1.0625-0.2875 0.3-0.7625 0.3-1.0625 0l-2.8-2.8-2.8 2.8c-0.3 0.3-0.775 0.3-1.0625 0-0.3-0.2875-0.3-0.7625 0-1.0625l2.8-2.8-2.8-2.8c-0.3-0.3-0.3-0.775 0-1.0625 0.2875-0.3 0.7625-0.3 1.0625 0l2.8 2.8 2.8-2.8z" fill="currentColor"/>',
      ],
    })
    var eb = a("HOLv"),
      ex = a("PArc"),
      e_ = a("W0bA"),
      ej = a("QPNv"),
      eI = a.p + "assets/browse-templates.5630a0cf36.webp",
      ew = a("VU3o"),
      eS = a("To5n"),
      eA = a("Kw4a"),
      eP = a("g70H"),
      ek = a("Vx7B"),
      eE = a("BBQT"),
      eU = a("wvfh")
    function eC(e) {
      let t,
        a,
        r,
        i,
        c,
        d = (0, n.c)(31),
        { template: p, templatePosition: h, surface: g } = e,
        m = void 0 === g ? "onboarding" : g,
        f = (0, o.gh)(eg.u),
        v = (0, u.A)(),
        y = (0, eS.Zp)(),
        b = (0, ep.tF)(),
        x = (0, o.Ul)(eU.K),
        _ = "grid" === m ? p.gridPreviewMarkdown : void 0,
        j = `space-template-preview-${p.id}`,
        I = _ ?? p.previewMarkdown
      return (
        d[0] !== _ || d[1] !== p.previewDocument
          ? ((t = null == _ ? p.previewDocument : [{ kind: "markdown", markdown: _ }]),
            (d[0] = _),
            (d[1] = p.previewDocument),
            (d[2] = t))
          : (t = d[2]),
        d[3] !== I || d[4] !== t || d[5] !== p.title
          ? ((a = { title: p.title, markdown: I, units: t }), (d[3] = I), (d[4] = t), (d[5] = p.title), (d[6] = a))
          : (a = d[6]),
        d[7] !== m || d[8] !== j || d[9] !== a || d[10] !== p.symbol
          ? ((r = (0, l.jsx)(eP.D, { surface: m, symbol: p.symbol, pageId: j, document: a })),
            (d[7] = m),
            (d[8] = j),
            (d[9] = a),
            (d[10] = p.symbol),
            (d[11] = r))
          : (r = d[11]),
        d[12] !== v ||
        d[13] !== y ||
        d[14] !== x ||
        d[15] !== b ||
        d[16] !== f ||
        d[17] !== m ||
        d[18] !== p.id ||
        d[19] !== p.prefillPrompt ||
        d[20] !== p.previewDocument ||
        d[21] !== p.prompt ||
        d[22] !== p.symbol ||
        d[23] !== p.title ||
        d[24] !== h
          ? ((i =
              x || !b
                ? void 0
                : () => {
                    ;((0, U.yy)(f, eu.CodexSpacesOnboarding, {
                      action: eu.CodexSpacesOnboardingAction.CODEX_SPACES_ONBOARDING_ACTION_ITEM_SELECTED,
                      item: eu.CodexSpacesOnboardingItem.CODEX_SPACES_ONBOARDING_ITEM_TEMPLATES,
                    }),
                      (0, U.yy)(f, eu.CodexSpacesTemplateGallery, {
                        action:
                          eu.CodexSpacesTemplateGalleryAction.CODEX_SPACES_TEMPLATE_GALLERY_ACTION_HOME_TILE_SELECTED,
                        category: "page",
                        templateId: p.id,
                        templatePosition: null == h ? void 0 : (0, s.At)(h),
                        selectionSurface:
                          eu.CodexSpacesTemplateSelectionSurface
                            .CODEX_SPACES_TEMPLATE_SELECTION_SURFACE_SPACE_HOME_TILE,
                      }),
                      (0, eE.K)({
                        scope: f,
                        isAvailable: "grid" === m ? eT : void 0,
                        title: p.title,
                        prompt: p.prompt,
                        prefillPrompt: p.prefillPrompt,
                        initialDocument: p.previewDocument,
                        initialSymbol: p.symbol,
                        revealSetupComment: "project-home" === p.id || "project-tracker" === p.id,
                        navigate: y,
                        intl: v,
                      }))
                  }),
            (d[12] = v),
            (d[13] = y),
            (d[14] = x),
            (d[15] = b),
            (d[16] = f),
            (d[17] = m),
            (d[18] = p.id),
            (d[19] = p.prefillPrompt),
            (d[20] = p.previewDocument),
            (d[21] = p.prompt),
            (d[22] = p.symbol),
            (d[23] = p.title),
            (d[24] = h),
            (d[25] = i))
          : (i = d[25]),
        d[26] !== m || d[27] !== r || d[28] !== i || d[29] !== p.title
          ? ((c = (0, l.jsx)(ek.Z, { title: p.title, surface: m, preview: r, onOpen: i })),
            (d[26] = m),
            (d[27] = r),
            (d[28] = i),
            (d[29] = p.title),
            (d[30] = c))
          : (c = d[30]),
        c
      )
    }
    function eT(e) {
      return e.get(eA.xk)
    }
    function eO(e) {
      let t,
        a,
        r,
        s,
        i,
        o,
        c,
        h,
        g,
        m = (0, n.c)(32),
        {
          page: v,
          pagePending: y,
          slide: b,
          slidePending: x,
          trackPosition: _,
          visibleContentMarker: j,
          onDismiss: w,
        } = e,
        S = (0, d.useId)(),
        A = (0, u.A)()
      if (m[0] !== v || m[1] !== y || m[2] !== b || m[3] !== x || m[4] !== _) {
        t = []
        let e = (e) => {
          t.push({ id: e, content: (0, l.jsx)(I.c5, { square: !1, layout: "uniform", index: t.length }) })
        }
        if (null != v) {
          let e,
            a = _ ? 1 : void 0
          ;(m[6] !== v || m[7] !== a
            ? ((e = (0, l.jsx)(eC, { surface: "grid", template: v, templatePosition: a })),
              (m[6] = v),
              (m[7] = a),
              (m[8] = e))
            : (e = m[8]),
            t.push({ id: `page:${v.id}`, content: e }))
        } else y && e("page:pending")
        if (null != b) {
          let e,
            a = _ ? t.length + 1 : void 0
          ;(m[9] !== b || m[10] !== a
            ? ((e = (0, l.jsx)(ew.q, { surface: "grid", template: b, templatePosition: a })),
              (m[9] = b),
              (m[10] = a),
              (m[11] = e))
            : (e = m[11]),
            t.push({ id: `slides:${b.id}`, content: e }))
        } else x && e("slides:pending")
        if (y || x) e("browse:pending")
        else {
          let e
          ;(m[12] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = { id: "browse", content: (0, l.jsx)(eM, {}) }), (m[12] = e))
            : (e = m[12]),
            t.push(e))
        }
        ;((m[0] = v), (m[1] = y), (m[2] = b), (m[3] = x), (m[4] = _), (m[5] = t))
      } else t = m[5]
      return (
        m[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, l.jsx)(p.A, { id: "space.gettingStarted.gridHeading", defaultMessage: "Start with a template" })),
            (m[13] = a))
          : (a = m[13]),
        m[14] !== S
          ? ((r = (0, l.jsx)("h2", { id: S, className: "text-sm leading-5 font-medium", children: a })),
            (m[14] = S),
            (m[15] = r))
          : (r = m[15]),
        m[16] !== A
          ? ((s = A.formatMessage({
              id: "space.gettingStarted.dismissGrid",
              defaultMessage: "Dismiss template suggestions",
            })),
            (m[16] = A),
            (m[17] = s))
          : (s = m[17]),
        m[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, l.jsx)(eb.I, { asset: ey })), (m[18] = i))
          : (i = m[18]),
        m[19] !== w || m[20] !== s
          ? ((o = (0, l.jsx)(f.$, {
              color: "ghostTertiary",
              size: "inline",
              "aria-label": s,
              onClick: w,
              children: i,
            })),
            (m[19] = w),
            (m[20] = s),
            (m[21] = o))
          : (o = m[21]),
        m[22] !== r || m[23] !== o
          ? ((c = (0, l.jsxs)("div", { className: "flex items-center gap-1 text-tertiary", children: [r, o] })),
            (m[22] = r),
            (m[23] = o),
            (m[24] = c))
          : (c = m[24]),
        m[25] !== t ? ((h = (0, l.jsx)(ex.n, { items: t })), (m[25] = t), (m[26] = h)) : (h = m[26]),
        m[27] !== S || m[28] !== c || m[29] !== h || m[30] !== j
          ? ((g = (0, l.jsxs)("section", {
              "aria-labelledby": S,
              className: "flex min-w-0 flex-col gap-3",
              onPointerEnter: e_.FM,
              onFocus: e_.FM,
              children: [j, c, h],
            })),
            (m[27] = S),
            (m[28] = c),
            (m[29] = h),
            (m[30] = j),
            (m[31] = g))
          : (g = m[31]),
        g
      )
    }
    function eM() {
      let e,
        t,
        a,
        r,
        s,
        i,
        c = (0, n.c)(13),
        p = (0, o.gh)(eg.u),
        h = (0, u.A)(),
        [g, m] = (0, d.useState)(null),
        f = (0, d.useRef)(null)
      return (
        c[0] !== h
          ? ((e = h.formatMessage({
              id: "space.gettingStarted.browseTemplates",
              defaultMessage: "Browse all templates",
            })),
            (c[0] = h),
            (c[1] = e))
          : (e = c[1]),
        c[2] !== p
          ? ((t = (e) => {
              ;(e?.currentTarget instanceof HTMLElement && (f.current = e.currentTarget),
                m(performance.now()),
                (0, U.yy)(p, eu.CodexSpacesTemplateGallery, {
                  action: eu.CodexSpacesTemplateGalleryAction.CODEX_SPACES_TEMPLATE_GALLERY_ACTION_OPEN_REQUESTED,
                }))
            }),
            (c[2] = p),
            (c[3] = t))
          : (t = c[3]),
        c[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, l.jsx)("img", {
              src: eI,
              alt: "",
              draggable: !1,
              className: "m-auto block h-[78%] w-[87%] object-contain",
            })),
            (c[4] = a))
          : (a = c[4]),
        c[5] !== e || c[6] !== t
          ? ((r = (0, l.jsx)(W.cu, {
              name: e,
              square: !1,
              structuredGridEnabled: !0,
              fullBleed: !0,
              onOpen: t,
              children: a,
            })),
            (c[5] = e),
            (c[6] = t),
            (c[7] = r))
          : (r = c[7]),
        c[8] !== g
          ? ((s =
              null != g &&
              (0, l.jsx)(ej.SpaceTemplateGalleryDialog, {
                openedAt: g,
                onClose: () => m(null),
                onCloseAutoFocus: (e) => {
                  ;(e.preventDefault(), f.current?.focus({ preventScroll: !0 }))
                },
              })),
            (c[8] = g),
            (c[9] = s))
          : (s = c[9]),
        c[10] !== r || c[11] !== s
          ? ((i = (0, l.jsxs)(l.Fragment, { children: [r, s] })), (c[10] = r), (c[11] = s), (c[12] = i))
          : (i = c[12]),
        i
      )
    }
    function eN(e) {
      let t,
        a,
        r,
        s,
        i,
        c,
        d = (0, n.c)(23),
        { filter: p, visibleContentMarker: h, showRecommendations: g, showDivider: m } = e,
        f = void 0 !== m && m,
        v = (0, o.gh)(eg.u),
        y = (0, u.A)(),
        b = (0, o._U)(M.H6, "granola_presentation"),
        x = (0, o.Ul)(b ? ev.G : null) ?? [],
        { isLoading: _ } = (0, o.Ul)(b ? eh.i8 : null) ?? {},
        j = (0, o.Ul)(M.j9),
        I = (0, ep.tF)(),
        w = (0, o.Ul)(q.e0),
        S = "slides" !== (void 0 === p ? "all" : p),
        A = (0, o.Ul)(S ? em.Wz : null),
        P = A?.config,
        k = (0, o.Ul)(q.o8),
        E = P?.value
      d[0] !== y || d[1] !== w || d[2] !== E
        ? ((t = (0, ef.X)(y, E, w)), (d[0] = y), (d[1] = w), (d[2] = E), (d[3] = t))
        : (t = d[3])
      let C = t,
        T = null != k ? C.recommended : null,
        O = C.current
      ;(null != T && (O = void 0 !== g && g ? T : C.catalog),
        d[4] !== P || d[5] !== O || d[6] !== S
          ? ((a = S && void 0 !== P ? O : []), (d[4] = P), (d[5] = O), (d[6] = S), (d[7] = a))
          : (a = d[7]))
      let N = a
      d[8] !== v
        ? ((r = () => {
            ;((0, U.yy)(v, eu.CodexSpacesOnboarding, {
              action: eu.CodexSpacesOnboardingAction.CODEX_SPACES_ONBOARDING_ACTION_ITEM_DISMISSED,
              item: eu.CodexSpacesOnboardingItem.CODEX_SPACES_ONBOARDING_ITEM_TEMPLATES,
            }),
              (0, ed.Ii)(v))
          }),
          (d[8] = v),
          (d[9] = r))
        : (r = d[9])
      let R = r,
        F = A?.isLoading === !0,
        D = j?.isLoading === !0 || !0 === _,
        L = null != k,
        G = I && h
      return (
        d[10] !== R || d[11] !== N[0] || d[12] !== x[0] || d[13] !== L || d[14] !== G || d[15] !== F || d[16] !== D
          ? ((s = (0, l.jsx)(eO, {
              page: N[0],
              pagePending: F,
              slide: x[0],
              slidePending: D,
              trackPosition: L,
              visibleContentMarker: G,
              onDismiss: R,
            })),
            (d[10] = R),
            (d[11] = N[0]),
            (d[12] = x[0]),
            (d[13] = L),
            (d[14] = G),
            (d[15] = F),
            (d[16] = D),
            (d[17] = s))
          : (s = d[17]),
        d[18] !== f
          ? ((i = f && (0, l.jsx)("div", { className: "mt-8 border-t border-subtle", "aria-hidden": "true" })),
            (d[18] = f),
            (d[19] = i))
          : (i = d[19]),
        d[20] !== s || d[21] !== i
          ? ((c = (0, l.jsxs)(l.Fragment, { children: [s, i] })), (d[20] = s), (d[21] = i), (d[22] = c))
          : (c = d[22]),
        c
      )
    }
    var eR = a("egOE"),
      eF = a("XPum"),
      eD = a("Qj3r"),
      eL = a("ne1e"),
      eG = a.n(eL),
      eH = a("DZee"),
      eV = a("BG6H"),
      eB = a("iRMi"),
      ez = a("BF4Y"),
      eQ = a("SQbA"),
      e$ = a("ex8A"),
      eY = a("Um9I"),
      eq = a("CqWC"),
      eK = a("CmGX"),
      eW = a("rH0R"),
      eZ = a("rBG6"),
      eJ = a("v2mk"),
      eX = a("e7El"),
      e0 = a("uNsz"),
      e1 = a("zkSD"),
      e2 = a("heYt"),
      e3 = a("jLa0"),
      e5 = a("tUxX")
    function e4(e) {
      let t,
        a,
        r = (0, n.c)(12),
        { item: s, children: i } = e,
        c = void 0 === i ? eG() : i,
        d = (0, o.gh)(_.Qy),
        u = (0, o.Ul)(M.pagesEnabled$),
        p = (0, o.Ul)(z.DO),
        h = (0, o.Ul)(q.chatGptAuthenticatedUserId$)
      if (!u || d.value.deleted || null == p || p !== d.value.accountId || null == h || h !== d.value.userId) {
        let e
        return (r[0] !== c ? ((e = c(null)), (r[0] = c), (r[1] = e)) : (e = r[1]), e)
      }
      return (
        r[2] !== p || r[3] !== s || r[4] !== h
          ? ((t = JSON.stringify([p, h, (0, x.e4)(s)])), (r[2] = p), (r[3] = s), (r[4] = h), (r[5] = t))
          : (t = r[5]),
        r[6] !== p || r[7] !== s || r[8] !== c || r[9] !== t || r[10] !== h
          ? ((a = (0, l.jsx)(e6, { item: s, accountId: p, userId: h, children: c }, t)),
            (r[6] = p),
            (r[7] = s),
            (r[8] = c),
            (r[9] = t),
            (r[10] = h),
            (r[11] = a))
          : (a = r[11]),
        a
      )
    }
    function e6(e) {
      let t,
        a,
        r,
        s,
        i,
        c,
        u,
        p,
        h = (0, n.c)(34),
        { item: g, accountId: m, userId: f, children: v } = e,
        y = (0, o.gh)(_.Qy)
      "node" in g ? (t = g) : "libraryPage" in g ? (t = g.libraryPage) : "page" in g && (t = g.libraryItem)
      let b = "searchResult" in g ? g.searchResult.payload : null,
        j = null
      "page" in g
        ? (j = g.page.page_id)
        : t?.node.library_artifact_type === "page"
          ? (j = t.node.id)
          : b?.kind === "space_page" && (j = b.page_id)
      let I = "siteProject" in g ? g.siteProject : null,
        w = I?.id ?? (t ? (0, e0.h5)(t) : null),
        S = (0, o._U)(
          null != j &&
            t?.node.is_shared == null &&
            t?.node.access_kind !== "shared" &&
            !t?.node.page_metadata?.sharing_badge_resolved
            ? eK.D
            : null,
          j ?? "",
          { enabled: !1 },
        )?.data,
        A = (0, o._U)(
          t?.deferredSharingBadge && (0, x.sE)(t) ? e3.J : null,
          { kind: t?.node.kind ?? "file", id: t?.node.id ?? "" },
          { enabled: !1 },
        )?.data,
        P =
          t?.node.is_shared ??
          ((null != t && (0, e0.GS)(t)) ||
            !0 === S ||
            !0 === A ||
            (null != I && (0, ez.zq)(I, "library:collection:shared-with-me" === y.value.directoryId))),
        k = (0, C.Zj)(null != w && "2881922323"),
        E = (0, o.Ul)(e2.Ym),
        U = (0, o._U)(null != t ? eX.SA : null, t?.node.id ?? ""),
        [O, N] = (0, d.useState)(!1),
        [R, F] = (0, d.useState)(null),
        D = (0, o._U)(null != R ? eY.jy : null, R ?? j ?? ""),
        L = (0, d.useRef)(!0)
      ;(h[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = () => (
            (L.current = !0),
            () => {
              L.current = !1
            }
          )),
          (r = []),
          (h[0] = a),
          (h[1] = r))
        : ((a = h[0]), (r = h[1])),
        (0, d.useEffect)(a, r),
        h[2] !== m || h[3] !== y || h[4] !== f
          ? ((s = () =>
              L.current && y.get(M.pagesEnabled$) && y.get(z.DO) === m && y.get(q.chatGptAuthenticatedUserId$) === f),
            (h[2] = m),
            (h[3] = y),
            (h[4] = f),
            (h[5] = s))
          : (s = h[5]))
      let G = s,
        H = null != t && E && (0, e0.yU)(t)
      if (null != j) H = !("page" in g) || g.page.access.can_share
      else if (null != w) {
        let e
        ;(h[6] !== I || h[7] !== k
          ? ((e = k && (null == I || (0, eJ.E)(I.current_user_role, "owner", "editor"))),
            (h[6] = I),
            (h[7] = k),
            (h[8] = e))
          : (e = h[8]),
          (H = e))
      }
      h[9] === Symbol.for("react.memo_cache_sentinel") ? ((i = (0, l.jsx)(e5.a, {})), (h[9] = i)) : (i = h[9])
      let V = i,
        B = null
      if (P) {
        let e
        ;(h[10] !== m ||
        h[11] !== H ||
        h[12] !== G ||
        h[13] !== t ||
        h[14] !== O ||
        h[15] !== j ||
        h[16] !== U ||
        h[17] !== y ||
        h[18] !== N ||
        h[19] !== F ||
        h[20] !== I ||
        h[21] !== w ||
        h[22] !== f
          ? ((e = H
              ? (0, l.jsx)("button", {
                  type: "button",
                  className:
                    "pointer-events-auto relative z-10 inline-flex cursor-interaction items-center gap-1 rounded-sm hover:text-default focus-visible:text-default",
                  disabled: O || !0 === U,
                  onClick: (e) => {
                    ;(e.preventDefault(),
                      e.stopPropagation(),
                      !G() ||
                        O ||
                        U ||
                        (N(!0),
                        (async () => {
                          if (null != j) {
                            let e = await (0, eq.AQ)(y, j, m, f)
                            G() && e?.access.can_share === !0 && "request_changes" !== y.get(eY.jy, e) && F(e)
                          } else if (null != w) {
                            let e = I ?? (await (0, eQ.vX)(w, { expectedIdentity: { accountId: m, userId: f } }))
                            G() &&
                              y.get(T.JW, "2881922323") &&
                              (0, eJ.E)(e.current_user_role, "owner", "editor") &&
                              (0, e$.l)(y, w, {
                                initialIsOwner: "owner" === e.current_user_role,
                                initialProjectTitle: e.title,
                                source: eB.CodexSitesSharingSource.CODEX_SITES_SHARING_SOURCE_LIBRARY_ACCESS_BADGE,
                                shouldOpen: () => G() && y.get(T.JW, "2881922323"),
                              })
                          } else
                            null != t &&
                              G() &&
                              y.get(e2.Ym) &&
                              (0, e0.yU)(t) &&
                              (await (0, e1.jj)(y, { accountId: m, entry: t }, () => G() && y.get(e2.Ym)))
                        })()
                          .catch(e7)
                          .finally(() => {
                            L.current && N(!1)
                          })))
                  },
                  children: V,
                })
              : (0, l.jsx)("span", { className: "inline-flex items-center gap-1", children: V })),
            (h[10] = m),
            (h[11] = H),
            (h[12] = G),
            (h[13] = t),
            (h[14] = O),
            (h[15] = j),
            (h[16] = U),
            (h[17] = y),
            (h[18] = N),
            (h[19] = F),
            (h[20] = I),
            (h[21] = w),
            (h[22] = f),
            (h[23] = e))
          : (e = h[23]),
          (B = e))
      }
      return (
        h[24] !== v || h[25] !== B
          ? ((c = v(B, { iconOnly: !0 })), (h[24] = v), (h[25] = B), (h[26] = c))
          : (c = h[26]),
        h[27] !== D || h[28] !== R || h[29] !== F
          ? ((u =
              R?.access.can_share === !0 && "request_changes" !== D
                ? (0, l.jsx)(eW.PageSharingDialog, { pageId: R.page_id, onClose: () => F(null) })
                : null),
            (h[27] = D),
            (h[28] = R),
            (h[29] = F),
            (h[30] = u))
          : (u = h[30]),
        h[31] !== c || h[32] !== u
          ? ((p = (0, l.jsxs)(l.Fragment, { children: [c, u] })), (h[31] = c), (h[32] = u), (h[33] = p))
          : (p = h[33]),
        p
      )
    }
    function e7(e) {
      ;(0, eZ.dk)(e instanceof Error ? e : Error(String(e)))
    }
    var e8 = a("P6OM"),
      e9 = a("q99I"),
      te = a("SyuA"),
      tt = a("E8Sp"),
      ta = a("q5BN"),
      tl = a("QGkM"),
      tn = a("ikCk"),
      tr = a("nJU9"),
      ts = a("TjgH"),
      ti = a("Ot7V"),
      to = a("Q8aV"),
      tc = a("BuIP"),
      td = a("i4m7"),
      tu = a("khOd")
    function tp(e) {
      let t,
        a,
        r,
        s,
        i,
        c,
        d,
        u,
        h = (0, n.c)(54),
        {
          layout: m,
          project: f,
          viewMode: v,
          structuredGridEnabled: y,
          source: b,
          showSize: x,
          reserveDisclosureSpace: _,
          onOpenSite: j,
        } = e,
        I = void 0 !== y && y,
        w = (0, o.gh)(eg.u),
        S = (0, C.Zj)("553767319"),
        A = (0, o.Ul)(M.pagesEnabled$),
        { accountId: P, userId: k } = (0, g.As)()
      h[0] !== P || h[1] !== f || h[2] !== k
        ? ((t = { accountId: P, userId: k, projectId: f.id, title: f.title, initialPinned: f.is_pinned, site: f }),
          (h[0] = P),
          (h[1] = f),
          (h[2] = k),
          (h[3] = t))
        : (t = h[3])
      let E = (0, o._U)(tn.X, t),
        U = (0, eS.zy)(),
        T = (0, to.p8)(),
        O = "suspended" === f.status || "deleting" === f.status,
        N = O ? null : f.live_url,
        R = "owner" === f.current_user_role,
        F = R || "editor" === f.current_user_role
      h[4] !== P ||
      h[5] !== N ||
      h[6] !== U ||
      h[7] !== f.id ||
      h[8] !== f.latest_edit_context ||
      h[9] !== f.title ||
      h[10] !== w ||
      h[11] !== T
        ? ((a = (e) => {
            ;(0, tr.$)(
              w,
              T,
              {
                type: void 0 === e ? "edit" : e,
                projectId: f.id,
                projectTitle: f.title,
                latestEditContext: f.latest_edit_context,
                liveUrl: N,
              },
              w.get(tu.GB) ? (0, td.E)(U, P) : void 0,
            )
          }),
          (h[4] = P),
          (h[5] = N),
          (h[6] = U),
          (h[7] = f.id),
          (h[8] = f.latest_edit_context),
          (h[9] = f.title),
          (h[10] = w),
          (h[11] = T),
          (h[12] = a))
        : (a = h[12])
      let D = a
      h[13] !== F || h[14] !== D || h[15] !== j
        ? ((r = (e) => !!j?.(e, F ? D : void 0) && (e?.preventDefault(), !0)),
          (h[13] = F),
          (h[14] = D),
          (h[15] = j),
          (h[16] = r))
        : (r = h[16])
      let L = r
      h[17] !== N || h[18] !== L
        ? ((s = null == N ? void 0 : { href: N, initiator: "sites_library", onUnmodifiedClick: L }),
          (h[17] = N),
          (h[18] = L),
          (h[19] = s))
        : (s = h[19])
      let G = s
      if (null != G) {
        let e
        ;(h[20] !== G || h[21] !== L
          ? ((e = (e) => {
              !(
                !e?.metaKey &&
                !e?.ctrlKey &&
                !e?.shiftKey &&
                !e?.altKey &&
                (null == e || !("button" in e) || 0 === e.button) &&
                L(e)
              ) && (null == e ? (0, ti.E0)(G) : (0, ti.PQ)({ ...G, event: e }))
            }),
            (h[20] = G),
            (h[21] = L),
            (h[22] = e))
          : (e = h[22]),
          (i = e))
      } else if (!O && F) {
        let e
        ;(h[23] !== D ? ((e = () => D()), (h[23] = D), (h[24] = e)) : (e = h[24]), (i = e))
      }
      h[25] !== O
        ? ((c = O
            ? (0, l.jsx)(ts.E, {
                children: (0, l.jsx)(p.A, { id: "appgenPage.disabledBadge", defaultMessage: "Disabled" }),
              })
            : null),
          (h[25] = O),
          (h[26] = c))
        : (c = h[26])
      let H = c
      h[27] !== P ||
      h[28] !== F ||
      h[29] !== R ||
      h[30] !== O ||
      h[31] !== D ||
      h[32] !== N ||
      h[33] !== U ||
      h[34] !== S ||
      h[35] !== A ||
      h[36] !== E?.pinned ||
      h[37] !== f ||
      h[38] !== w ||
      h[39] !== v
        ? ((d = (e) => {
            let { className: t } = e
            return (0, l.jsx)(ta.u, {
              className: t,
              canEdit: F,
              canManage: R,
              disabled: O,
              disabledBy: f.disabled_by,
              isPinned: E?.pinned,
              liveUrl: N,
              onEdit: D,
              onNavigateToSite: A
                ? (e) => {
                    ;(0, tt.oo)(w, `${w.get(M.pagesEnabled$) ? "/space" : ""}${e}`, { state: (0, td.L)(U, P) })
                  }
                : void 0,
              projectId: f.id,
              projectTitle: f.title,
              compact: !0,
              surface: "library",
              unpublished: (0, tl.Dc)(f, S),
              viewMode: v,
            })
          }),
          (h[27] = P),
          (h[28] = F),
          (h[29] = R),
          (h[30] = O),
          (h[31] = D),
          (h[32] = N),
          (h[33] = U),
          (h[34] = S),
          (h[35] = A),
          (h[36] = E?.pinned),
          (h[37] = f),
          (h[38] = w),
          (h[39] = v),
          (h[40] = d))
        : (d = h[40])
      let V = d,
        B = x ? "\u2014" : void 0
      return (
        h[41] !== V ||
        h[42] !== m ||
        h[43] !== G ||
        h[44] !== i ||
        h[45] !== E ||
        h[46] !== f ||
        h[47] !== _ ||
        h[48] !== b ||
        h[49] !== H ||
        h[50] !== I ||
        h[51] !== B ||
        h[52] !== v
          ? ((u = (0, l.jsx)(tc.G, {
              previewBorder: !0,
              project: f,
              viewMode: v,
              layout: m,
              structuredGridEnabled: I,
              reserveDisclosureSpace: _,
              link: G,
              onOpen: i,
              actions: V,
              pin: E,
              source: b,
              status: H,
              detail: B,
            })),
            (h[41] = V),
            (h[42] = m),
            (h[43] = G),
            (h[44] = i),
            (h[45] = E),
            (h[46] = f),
            (h[47] = _),
            (h[48] = b),
            (h[49] = H),
            (h[50] = I),
            (h[51] = B),
            (h[52] = v),
            (h[53] = u))
          : (u = h[53]),
        u
      )
    }
    var th = a("meUz"),
      tg = a("bVeK"),
      tm = a("SGsN"),
      tf = a("bg92"),
      tv = a("VbPJ"),
      ty = a("OBs1"),
      tb = a("nlNF"),
      tx = a("idI8"),
      t_ = a("Ptto"),
      tj = a("r3cu"),
      tI = a("jfk2"),
      tw = a("atZq"),
      tS = a("Lowz")
    a("DUyD")
    var tA = a("wN9P")
    function tP(e) {
      let t,
        a,
        r,
        s,
        i,
        c,
        d,
        h,
        g,
        m,
        f,
        v,
        y,
        b = (0, n.c)(95),
        {
          layout: x,
          isCurrent: _,
          navigation: j,
          result: I,
          showPageCreator: S,
          viewMode: A,
          structuredGridEnabled: P,
          source: k,
          reserveDisclosureSpace: E,
          onOpen: C,
          fileActions: T,
        } = e,
        O = void 0 !== S && S,
        N = (0, o.gh)(eg.u),
        R = (0, u.A)(),
        F = (0, eS.Zp)(),
        D = (0, eS.zy)(),
        L = (0, o.Ul)(z.DO),
        G = (0, o.Ul)(q.chatGptAuthenticatedUserId$),
        { payload: H, title: V } = I,
        B = (0, o.Ul)(("stacked" === x || "grid" === A) && M.Vy)
      b[0] !== I || b[1] !== A ? ((t = (0, tI.JT)(I, A)), (b[0] = I), (b[1] = A), (b[2] = t)) : (t = b[2])
      let Q = (0, o._U)(tI.rZ, t),
        $ = Q?.documentType,
        Y = (0, o.Ul)("grid" === A && !!P && "granola_presentation" === $ && w.vH)
      if ("space_page" !== H.kind && "space_file" !== H.kind) return null
      b[3] !== R || b[4] !== V
        ? ((a = V || R.formatMessage({ id: "space.home.untitledSearchResult", defaultMessage: "Untitled" })),
          (b[3] = R),
          (b[4] = V),
          (b[5] = a))
        : (a = b[5])
      let K = a
      b[6] !== K || b[7] !== B || b[8] !== H.kind || b[9] !== A
        ? ((r = B && "space_file" === H.kind ? (0, ty.Tr)(K, void 0, A) : void 0),
          (b[6] = K),
          (b[7] = B),
          (b[8] = H.kind),
          (b[9] = A),
          (b[10] = r))
        : (r = b[10])
      let Z = r
      b[11] !== $ || b[12] !== Z?.typeLabel || b[13] !== B || b[14] !== R || b[15] !== H.kind
        ? ((s = B && "space_page" === H.kind ? R.formatMessage(ty.FT.page, { type: $ ?? "page" }) : Z?.typeLabel),
          (b[11] = $),
          (b[12] = Z?.typeLabel),
          (b[13] = B),
          (b[14] = R),
          (b[15] = H.kind),
          (b[16] = s))
        : (s = b[16])
      let J = s
      b[17] !== B || b[18] !== I.update_time || b[19] !== A
        ? ((i =
            null == I.update_time
              ? null
              : (0, l.jsx)(tf.A, {
                  timestamp: new Date(1e3 * I.update_time).toISOString(),
                  dateKind: B && "list" === A ? "activity" : "suggested",
                  activityFormat: "relative",
                  relative: "list" === A,
                })),
          (b[17] = B),
          (b[18] = I.update_time),
          (b[19] = A),
          (b[20] = i))
        : (i = b[20])
      let X = i
      b[21] !== L || b[22] !== _ || b[23] !== D || b[24] !== N || b[25] !== G
        ? ((c = () =>
            N.get(z.DO) === L &&
            N.get(q.chatGptAuthenticatedUserId$) === G &&
            N.get(M.pagesEnabled$) &&
            N.get(tb.x2)?.key === D.key &&
            (_?.() ?? !0)),
          (b[21] = L),
          (b[22] = _),
          (b[23] = D),
          (b[24] = N),
          (b[25] = G),
          (b[26] = c))
        : (c = b[26])
      let ee = c
      b[27] !== N
        ? ((d = () => {
            ;(0, U.yy)(N, eu.CodexSpacesPageOpenRequested, {
              referrer: eu.CodexSpacesPageOpenReferrer.CODEX_SPACES_PAGE_OPEN_REFERRER_SEARCH,
            })
          }),
          (b[27] = N),
          (b[28] = d))
        : (d = b[28])
      let et = d
      b[29] !== ee || b[30] !== et || b[31] !== H.kind
        ? ((h = (e) => {}), (b[29] = ee), (b[30] = et), (b[31] = H.kind), (b[32] = h))
        : (h = b[32])
      let ea = h
      b[33] !== L ||
      b[34] !== ee ||
      b[35] !== T ||
      b[36] !== K ||
      b[37] !== D ||
      b[38] !== et ||
      b[39] !== F ||
      b[40] !== j ||
      b[41] !== C ||
      b[42] !== H ||
      b[43] !== N ||
      b[44] !== G
        ? ((g = () => {
            if (ee()) {
              if ((C?.(), "space_page" !== H.kind)) {
                if ("space_file" === H.kind) {
                  let e = () => {
                    ee() &&
                      N.get(tm.Id).danger(
                        (0, l.jsx)(p.A, {
                          id: "codex.chatGptSearch.previewFailed",
                          defaultMessage: "Unable to open file preview",
                        }),
                        { errorAnalytics: { toastId: "codex.chatGptSearch.previewFailed" } },
                      )
                  }
                  null != H.page_id
                    ? T.openPageFile({
                        allowTaskPreview: !0,
                        browserPreview: !0,
                        conversationId: null,
                        downloadFallback: !1,
                        fileName: K,
                        isAccessBlocked: (e) =>
                          e.get(z.DO) !== L || e.get(q.chatGptAuthenticatedUserId$) !== G || !e.get(M.pagesEnabled$),
                        tabKey: `page:${L}:${H.page_id}:${H.file_id}`,
                        target: { type: "page-file", fileId: H.file_id, pageId: H.page_id },
                      }).catch(e)
                    : (0, th.PKK)(H.file_id)
                      ? null == j && N.get(tw.kJ)
                        ? (0, tS.D)(N, H.file_id)
                        : T.openLibraryFile(H.file_id, K)
                      : e()
                }
                return
              }
              ;(et(),
                (0, tx.openGlobalSearchSpacePage)(N, F, D, H, ee, { onOpenPage: j?.onOpenPage }).catch(() => {
                  ee() &&
                    N.get(tm.Id).danger(
                      (0, l.jsx)(p.A, {
                        id: "codex.chatGptSearch.pageOpenFailed.byDocumentType",
                        values: { documentType: N.get(z.m4, H.page_id)?.document_type ?? "page" },
                        defaultMessage:
                          "{documentType, select, granola_presentation {Unable to open this slide} granola_workbook {Unable to open this sheet} other {Unable to open this page}}",
                      }),
                      { errorAnalytics: { toastId: "codex.chatGptSearch.pageOpenFailed" } },
                    )
                }))
            }
          }),
          (b[33] = L),
          (b[34] = ee),
          (b[35] = T),
          (b[36] = K),
          (b[37] = D),
          (b[38] = et),
          (b[39] = F),
          (b[40] = j),
          (b[41] = C),
          (b[42] = H),
          (b[43] = N),
          (b[44] = G),
          (b[45] = g))
        : (g = b[45])
      let el = g
      ;(b[46] !== H.file_id || b[47] !== H.kind || b[48] !== H.page_id
        ? ((b[46] = H.file_id), (b[47] = H.kind), (b[48] = H.page_id), (b[49] = m))
        : (m = b[49]),
        b[50] !== X ||
        b[51] !== Z?.displayName ||
        b[52] !== m ||
        b[53] !== x ||
        b[54] !== ea ||
        b[55] !== el ||
        b[56] !== E ||
        b[57] !== I ||
        b[58] !== O ||
        b[59] !== k ||
        b[60] !== J
          ? ((f = (e, t) =>
              (0, l.jsx)(W.kt, {
                layout: x,
                reserveDisclosureSpace: E,
                name: e,
                displayName: Z?.displayName,
                typeLabel: J,
                artwork: t,
                source: k,
                sharedBy: "stacked" === x ? (0, l.jsx)(eV.M, { item: { searchResult: I } }) : void 0,
                titleAccessory:
                  "stacked" !== x && O
                    ? (0, l.jsx)(eV.M, { item: { searchResult: I }, showName: !0, children: tk })
                    : void 0,
                activity: X,
                href: m,
                onActivate: ea,
                onOpen: el,
              })),
            (b[50] = X),
            (b[51] = Z?.displayName),
            (b[52] = m),
            (b[53] = x),
            (b[54] = ea),
            (b[55] = el),
            (b[56] = E),
            (b[57] = I),
            (b[58] = O),
            (b[59] = k),
            (b[60] = J),
            (b[61] = f))
          : (f = b[61]))
      let en = f
      if (null != Q) {
        let e, t
        b[62] !== X ||
        b[63] !== $ ||
        b[64] !== m ||
        b[65] !== ea ||
        b[66] !== el ||
        b[67] !== Q ||
        b[68] !== Y ||
        b[69] !== P
          ? ((e = (e) =>
              (0, l.jsx)(W.cu, {
                name: e,
                square: !0,
                structuredGridEnabled: P,
                fullBleed: Y,
                landscape: "granola_presentation" === $ || "granola_workbook" === $ || "granola_whiteboard" === $,
                documentHeader: (0, l.jsx)("span", { className: "truncate", children: e }),
                caption:
                  !P && X && (0, l.jsx)("div", { className: "truncate ps-1 pt-2 text-xs text-secondary", children: X }),
                href: m,
                onActivate: ea,
                onOpen: el,
                children: (0, l.jsx)(t_.e, {
                  ...Q,
                  slideStack: Y,
                  iconColor: "file-type",
                  structuredGridEnabled: P,
                  deferDocumentMount: !0,
                }),
              })),
            (b[62] = X),
            (b[63] = $),
            (b[64] = m),
            (b[65] = ea),
            (b[66] = el),
            (b[67] = Q),
            (b[68] = Y),
            (b[69] = P),
            (b[70] = e))
          : (e = b[70])
        let a = e,
          n = "grid" === A ? a : en
        ;(b[71] !== Q || b[72] !== n
          ? ((t = (0, l.jsx)(tj.$, { page: Q, iconColor: "file-type", children: n })),
            (b[71] = Q),
            (b[72] = n),
            (b[73] = t))
          : (t = b[73]),
          (v = t))
      } else if ("grid" === A) {
        let e,
          t = Z?.displayName
        ;(b[74] !== X || b[75] !== K || b[76] !== m || b[77] !== ea || b[78] !== el || b[79] !== P || b[80] !== t
          ? ((e = (0, l.jsx)(tE, {
              name: K,
              displayName: t,
              structuredGridEnabled: P,
              activity: X,
              href: m,
              onActivate: ea,
              onOpen: el,
            })),
            (b[74] = X),
            (b[75] = K),
            (b[76] = m),
            (b[77] = ea),
            (b[78] = el),
            (b[79] = P),
            (b[80] = t),
            (b[81] = e))
          : (e = b[81]),
          (v = e))
      } else {
        let e, t
        ;(b[82] !== Z || b[83] !== K
          ? ((e = Z
              ? (0, l.jsx)(tv.p, { fileName: K, mimeType: void 0, provider: "native", style: "row" })
              : (0, l.jsx)(tg.o_G, {})),
            (b[82] = Z),
            (b[83] = K),
            (b[84] = e))
          : (e = b[84]),
          b[85] !== K || b[86] !== en || b[87] !== e
            ? ((t = en(K, e)), (b[85] = K), (b[86] = en), (b[87] = e), (b[88] = t))
            : (t = b[88]),
          (v = t))
      }
      return (
        b[89] !== ee || b[90] !== v || b[91] !== m || b[92] !== H.kind || b[93] !== H.page_id
          ? ((y =
              "space_page" === H.kind
                ? (0, l.jsx)(tA.A, {
                    pageId: H.page_id,
                    selector: null == m ? "button" : "a[href]",
                    canPrepare: ee,
                    children: v,
                  })
                : v),
            (b[89] = ee),
            (b[90] = v),
            (b[91] = m),
            (b[92] = H.kind),
            (b[93] = H.page_id),
            (b[94] = y))
          : (y = b[94]),
        y
      )
    }
    function tk(e) {
      return (0, l.jsx)("span", {
        className: "relative z-10 max-w-40 min-w-0 shrink-0 text-sm text-secondary",
        children: e,
      })
    }
    function tE(e) {
      let t,
        a,
        r,
        s,
        i,
        o,
        c,
        d,
        u,
        p = (0, n.c)(24)
      p[0] !== e
        ? (({ name: s, displayName: r, structuredGridEnabled: i, activity: a, ...t } = e),
          (p[0] = e),
          (p[1] = t),
          (p[2] = a),
          (p[3] = r),
          (p[4] = s),
          (p[5] = i))
        : ((t = p[1]), (a = p[2]), (r = p[3]), (s = p[4]), (i = p[5]))
      let h = r ?? s,
        g = null == r ? void 0 : s,
        m = i ? "artwork" : "card",
        f = i ? void 0 : "size-14"
      p[6] !== g || p[7] !== m || p[8] !== f
        ? ((o = (0, l.jsx)(tv.p, { fileName: g, mimeType: void 0, provider: "native", style: m, className: f })),
          (p[6] = g),
          (p[7] = m),
          (p[8] = f),
          (p[9] = o))
        : (o = p[9])
      let v = o
      return (
        p[10] !== i || p[11] !== h
          ? ((c = i ? (0, l.jsx)("span", { className: "truncate", children: h }) : void 0),
            (p[10] = i),
            (p[11] = h),
            (p[12] = c))
          : (c = p[12]),
        p[13] !== a || p[14] !== v || p[15] !== i || p[16] !== h
          ? ((d = i
              ? (0, l.jsx)("span", {
                  className: "relative flex min-h-0 w-full flex-1",
                  children: (0, l.jsx)("span", {
                    className: "absolute inset-0 flex items-center justify-center",
                    children: v,
                  }),
                })
              : (0, l.jsx)(W.JV, {
                  heading: h,
                  artwork: v,
                  footer: (0, l.jsx)("span", { className: "min-w-0 truncate", children: a }),
                })),
            (p[13] = a),
            (p[14] = v),
            (p[15] = i),
            (p[16] = h),
            (p[17] = d))
          : (d = p[17]),
        p[18] !== t || p[19] !== s || p[20] !== i || p[21] !== c || p[22] !== d
          ? ((u = (0, l.jsx)(W.cu, {
              name: s,
              square: !0,
              structuredGridEnabled: i,
              documentHeader: c,
              ...t,
              children: d,
            })),
            (p[18] = t),
            (p[19] = s),
            (p[20] = i),
            (p[21] = c),
            (p[22] = d),
            (p[23] = u))
          : (u = p[23]),
        u
      )
    }
    var tU = a("XYGD")
    function tC(e) {
      let t,
        a,
        r,
        s = (0, n.c)(40),
        { item: i, catalog: c, navigation: d, onOpenProfile: u, inline: p, children: h } = e,
        g = void 0 !== p && p,
        m = void 0 === h ? eG() : h,
        { value: f } = (0, o.gh)(_.Qy),
        v = (0, o.Ul)(void 0 === c ? z.sK : null),
        y = c ?? v?.data
      if (g && f.spaceHomeFolder && ("node" in i || "page" in i || "libraryPage" in i)) {
        let e
        return (s[0] !== m ? ((e = m(null)), (s[0] = m), (s[1] = e)) : (e = s[1]), e)
      }
      if ("siteProject" in i) {
        let e
        return (
          s[2] !== i || s[3] !== m
            ? ((e = (0, l.jsx)(e4, { item: i, children: m })), (s[2] = i), (s[3] = m), (s[4] = e))
            : (e = s[4]),
          e
        )
      }
      if (!g && "suggested" === f.tab && "node" in i && null != i.node.created_by) {
        let e
        return (
          s[5] !== i || s[6] !== u || s[7] !== m
            ? ((e = (0, l.jsx)(eV.M, {
                item: i,
                column: "source",
                showFileCreator: !0,
                loadCreatorNameFirst: !0,
                onOpenProfile: u,
                children: m,
              })),
              (s[5] = i),
              (s[6] = u),
              (s[7] = m),
              (s[8] = e))
            : (e = s[8]),
          e
        )
      }
      s[9] !== i || s[10] !== y ? ((t = tF(y, i)), (s[9] = i), (s[10] = y), (s[11] = t)) : (t = s[11])
      let b = t
      if (null == b) {
        let e
        if (g) {
          let e, t
          if (null == y) {
            let e
            return (s[12] !== m ? ((e = m(null)), (s[12] = m), (s[13] = e)) : (e = s[13]), e)
          }
          if ("node" in i && null != i.node.parent_directory_id && ["native", "native_shared"].includes((0, x.sm)(i))) {
            let e
            return (
              s[14] !== i || s[15] !== d || s[16] !== m || s[17] !== y
                ? ((e = (0, l.jsx)(tO, { spaces: y, item: i, navigation: d, inline: !0, children: m })),
                  (s[14] = i),
                  (s[15] = d),
                  (s[16] = m),
                  (s[17] = y),
                  (s[18] = e))
                : (e = s[18]),
              e
            )
          }
          return (
            "libraryPage" in i
              ? (e = i.libraryPage.node.page_metadata?.drive_space_id)
              : "page" in i
                ? (e = i.page.drive_space_id)
                : "searchResult" in i &&
                  ("space_page" === i.searchResult.payload.kind || "space_file" === i.searchResult.payload.kind) &&
                  (e = i.searchResult.payload.space_id),
            s[19] !== i || s[20] !== m || s[21] !== e
              ? ((t = e ? m(null) : (0, l.jsx)(e4, { item: i, children: m })),
                (s[19] = i),
                (s[20] = m),
                (s[21] = e),
                (s[22] = t))
              : (t = s[22]),
            t
          )
        }
        if ("page" in i || "libraryPage" in i) {
          let e,
            t = "suggested" === f.tab
          return (
            s[23] !== i || s[24] !== u || s[25] !== m || s[26] !== t
              ? ((e = (0, l.jsx)(eV.M, {
                  item: i,
                  column: "source",
                  loadCreatorNameFirst: t,
                  onOpenProfile: u,
                  children: m,
                })),
                (s[23] = i),
                (s[24] = u),
                (s[25] = m),
                (s[26] = t),
                (s[27] = e))
              : (e = s[27]),
            e
          )
        }
        return (
          s[28] !== i || s[29] !== d || s[30] !== m || s[31] !== y
            ? ((e =
                "node" in i && null != i.node.parent_directory_id && ["native", "native_shared"].includes((0, x.sm)(i))
                  ? (0, l.jsx)(tO, { spaces: y, item: i, navigation: d, children: m })
                  : m("\u2014")),
              (s[28] = i),
              (s[29] = d),
              (s[30] = m),
              (s[31] = y),
              (s[32] = e))
            : (e = s[32]),
          e
        )
      }
      return (
        s[33] !== g || s[34] !== d || s[35] !== b
          ? ((a = (0, l.jsx)(e9.Q, { navigation: d, space: b, inline: g })),
            (s[33] = g),
            (s[34] = d),
            (s[35] = b),
            (s[36] = a))
          : (a = s[36]),
        s[37] !== m || s[38] !== a ? ((r = m(a)), (s[37] = m), (s[38] = a), (s[39] = r)) : (r = s[39]),
        r
      )
    }
    function tT(e) {
      let t,
        a,
        r,
        s,
        i = (0, n.c)(75),
        {
          browseLocation: o,
          spaces: c,
          showRowThumbnails: d,
          structuredGridEnabled: u,
          searchFileActions: p,
          observeSearchResult: h,
          onOpenSearchResult: g,
          onOpenSite: m,
          isCurrent: f,
          item: v,
          exportToGoogleDrive: y,
          navigation: b,
          onOpenProfile: x,
          viewMode: j,
          source: I,
          pageTree: w,
          reserveDisclosureSpace: S,
        } = e,
        A = void 0 !== d && d
      if ("searchResult" in v) {
        let e,
          t,
          a,
          { payload: n } = v.searchResult
        i[0] !== h ? ((e = (e) => (null == e ? void 0 : h(e))), (i[0] = h), (i[1] = e)) : (e = i[1])
        let r = A ? "stacked" : "columns",
          s =
            !o.deleted &&
            "space_page" === n.kind &&
            ("library:collection:shared-with-me" === o.directoryId ||
              (null == o.directoryId && ("all" === o.tab || "suggested" === o.tab)))
        return (
          i[2] !== f ||
          i[3] !== v.searchResult ||
          i[4] !== b ||
          i[5] !== g ||
          i[6] !== S ||
          i[7] !== p ||
          i[8] !== I ||
          i[9] !== u ||
          i[10] !== r ||
          i[11] !== s ||
          i[12] !== j
            ? ((t = (0, l.jsx)(tP, {
                layout: r,
                isCurrent: f,
                navigation: b,
                result: v.searchResult,
                showPageCreator: s,
                structuredGridEnabled: u,
                viewMode: j,
                source: I,
                reserveDisclosureSpace: S,
                onOpen: g,
                fileActions: p,
              })),
              (i[2] = f),
              (i[3] = v.searchResult),
              (i[4] = b),
              (i[5] = g),
              (i[6] = S),
              (i[7] = p),
              (i[8] = I),
              (i[9] = u),
              (i[10] = r),
              (i[11] = s),
              (i[12] = j),
              (i[13] = t))
            : (t = i[13]),
          i[14] !== e || i[15] !== t
            ? ((a = (0, l.jsx)("div", { ref: e, "data-library-item": "", children: t })),
              (i[14] = e),
              (i[15] = t),
              (i[16] = a))
            : (a = i[16]),
          a
        )
      }
      if ("siteProject" in v) {
        let e,
          t,
          a = A ? "stacked" : "columns",
          n = v.siteProject
        return (
          i[17] !== o ? ((e = (0, _.fQ)(o)), (i[17] = o), (i[18] = e)) : (e = i[18]),
          i[19] !== v.siteProject ||
          i[20] !== m ||
          i[21] !== S ||
          i[22] !== I ||
          i[23] !== u ||
          i[24] !== a ||
          i[25] !== e ||
          i[26] !== j
            ? ((t = (0, l.jsx)(tp, {
                layout: a,
                structuredGridEnabled: u,
                project: n,
                onOpenSite: m,
                viewMode: j,
                source: I,
                showSize: e,
                reserveDisclosureSpace: S,
              })),
              (i[19] = v.siteProject),
              (i[20] = m),
              (i[21] = S),
              (i[22] = I),
              (i[23] = u),
              (i[24] = a),
              (i[25] = e),
              (i[26] = j),
              (i[27] = t))
            : (t = i[27]),
          t
        )
      }
      i[28] !== v || i[29] !== c ? ((t = tF(c, v)), (i[28] = v), (i[29] = c), (i[30] = t)) : (t = i[30])
      let P = t,
        k = A && "list" === j && "library:collection:shared-with-me" === o.directoryId
      if (null != w && "list" === j) {
        let e,
          t,
          a,
          n = A ? "stacked" : "columns",
          r = "page" in v ? v.page : v.libraryPage,
          s = void 0 !== I,
          d = "library:collection:shared-with-me" === o.directoryId
        return (
          i[31] !== o ? ((e = (0, _.fQ)(o)), (i[31] = o), (i[32] = e)) : (e = i[32]),
          i[33] !== o ||
          i[34] !== y ||
          i[35] !== b ||
          i[36] !== x ||
          i[37] !== w.itemsByPageId ||
          i[38] !== P ||
          i[39] !== k ||
          i[40] !== A ||
          i[41] !== I ||
          i[42] !== c
            ? ((t = (e, t) => {
                let a = w.itemsByPageId.get("node" in e ? e.node.id : e.page_id)
                return (0, l.jsx)(tU.M, {
                  exportToGoogleDrive: 0 === t.depth ? y : void 0,
                  navigation: b,
                  showRowThumbnail: A,
                  activityDate: (0, eH.sm)(a),
                  page: null != a && "libraryPage" in a ? a.libraryPage : e,
                  libraryItem: null != a && "page" in a ? a.libraryItem : void 0,
                  parentSpace: P,
                  viewMode: "list",
                  browseLocation: o,
                  source:
                    void 0 !== I || k
                      ? (t) =>
                          (0, l.jsx)(tC, {
                            catalog: c ?? null,
                            navigation: b,
                            onOpenProfile: x,
                            inline: A,
                            item: a ?? ("node" in e ? { libraryPage: e } : { page: e }),
                            children: t,
                          })
                      : void 0,
                  tree: t,
                })
              }),
              (i[33] = o),
              (i[34] = y),
              (i[35] = b),
              (i[36] = x),
              (i[37] = w.itemsByPageId),
              (i[38] = P),
              (i[39] = k),
              (i[40] = A),
              (i[41] = I),
              (i[42] = c),
              (i[43] = t))
            : (t = i[43]),
          i[44] !== w.expansion ||
          i[45] !== w.knownChildrenByParent ||
          i[46] !== n ||
          i[47] !== r ||
          i[48] !== s ||
          i[49] !== d ||
          i[50] !== e ||
          i[51] !== t
            ? ((a = (0, l.jsx)(te.Z, {
                discoverChildren: !0,
                layout: n,
                page: r,
                showSource: s,
                showSharedBy: d,
                showSize: e,
                expansion: w.expansion,
                knownChildrenByParent: w.knownChildrenByParent,
                renderPage: t,
              })),
              (i[44] = w.expansion),
              (i[45] = w.knownChildrenByParent),
              (i[46] = n),
              (i[47] = r),
              (i[48] = s),
              (i[49] = d),
              (i[50] = e),
              (i[51] = t),
              (i[52] = a))
            : (a = i[52]),
          a
        )
      }
      i[53] !== v ? ((a = (0, eH.sm)(v)), (i[53] = v), (i[54] = a)) : (a = i[54])
      let E = "page" in v ? v.page : v.libraryPage,
        U = "page" in v ? v.libraryItem : void 0
      return (
        i[55] !== v || i[56] !== b || i[57] !== x || i[58] !== k || i[59] !== I || i[60] !== c
          ? ((r =
              I ??
              (k
                ? (e) =>
                    (0, l.jsx)(tC, {
                      catalog: c ?? null,
                      item: v,
                      navigation: b,
                      onOpenProfile: x,
                      inline: !0,
                      children: e,
                    })
                : void 0)),
            (i[55] = v),
            (i[56] = b),
            (i[57] = x),
            (i[58] = k),
            (i[59] = I),
            (i[60] = c),
            (i[61] = r))
          : (r = i[61]),
        i[62] !== o ||
        i[63] !== y ||
        i[64] !== b ||
        i[65] !== P ||
        i[66] !== S ||
        i[67] !== A ||
        i[68] !== u ||
        i[69] !== a ||
        i[70] !== E ||
        i[71] !== U ||
        i[72] !== r ||
        i[73] !== j
          ? ((s = (0, l.jsx)(tU.M, {
              exportToGoogleDrive: y,
              structuredGridEnabled: u,
              navigation: b,
              showRowThumbnail: A,
              activityDate: a,
              page: E,
              libraryItem: U,
              parentSpace: P,
              viewMode: j,
              browseLocation: o,
              source: r,
              reserveDisclosureSpace: S,
            })),
            (i[62] = o),
            (i[63] = y),
            (i[64] = b),
            (i[65] = P),
            (i[66] = S),
            (i[67] = A),
            (i[68] = u),
            (i[69] = a),
            (i[70] = E),
            (i[71] = U),
            (i[72] = r),
            (i[73] = j),
            (i[74] = s))
          : (s = i[74]),
        s
      )
    }
    function tO(e) {
      let t,
        a,
        r,
        s,
        i,
        c,
        d,
        u = (0, n.c)(33),
        { item: p, spaces: h, navigation: g, inline: m, children: f } = e,
        v = void 0 === f ? eG() : f,
        y = (0, o.gh)(_.Qy),
        b = p.node.parent_directory_id
      ;(u[0] !== b || u[1] !== y.value.accountId || u[2] !== y.value.userId
        ? ((t = (0, e8.c)(y.value.accountId, y.value.userId, b)),
          (u[0] = b),
          (u[1] = y.value.accountId),
          (u[2] = y.value.userId),
          (u[3] = t))
        : (t = u[3]),
        u[4] !== b || u[5] !== y
          ? ((a = (e) => {
              let { signal: t } = e
              return y
                .get(_.c7)
                .safeGet("/files/library/directories/path", {
                  parameters: { query: { directory_id: b } },
                  isExpectedError: tR,
                  signal: t,
                })
            }),
            (u[4] = b),
            (u[5] = y),
            (u[6] = a))
          : (a = u[6]),
        u[7] !== b || u[8] !== h?.items || u[9] !== h?.items.some
          ? ((r = null != b && h?.items.some(tN) === !0),
            (u[7] = b),
            (u[8] = h?.items),
            (u[9] = h?.items.some),
            (u[10] = r))
          : (r = u[10]),
        u[11] !== t || u[12] !== a || u[13] !== r
          ? ((s = { queryKey: t, queryFn: a, enabled: r, staleTime: 6e4 }),
            (u[11] = t),
            (u[12] = a),
            (u[13] = r),
            (u[14] = s))
          : (s = u[14]))
      let { data: x, isPending: j, isError: I } = (0, eD.I)(s, y.queryClient)
      u[15] !== x || u[16] !== h?.items || u[17] !== h?.items.find
        ? ((i = h?.items.find(
            (e) => null != e.root_directory_id && x?.items.some((t) => t.id === e.root_directory_id),
          )),
          (u[15] = x),
          (u[16] = h?.items),
          (u[17] = h?.items.find),
          (u[18] = i))
        : (i = u[18])
      let w = i
      if (null == w) {
        let e
        if (!m) {
          let e
          return (u[19] !== v ? ((e = v("\u2014")), (u[19] = v), (u[20] = e)) : (e = u[20]), e)
        }
        if ((j || I) && h?.items.some(tM)) {
          let e
          return (u[21] !== v ? ((e = v(null)), (u[21] = v), (u[22] = e)) : (e = u[22]), e)
        }
        return (
          u[23] !== p || u[24] !== v
            ? ((e = (0, l.jsx)(e4, { item: p, children: v })), (u[23] = p), (u[24] = v), (u[25] = e))
            : (e = u[25]),
          e
        )
      }
      return (
        u[26] !== m || u[27] !== g || u[28] !== w
          ? ((c = (0, l.jsx)(e9.Q, { navigation: g, space: w, inline: m })),
            (u[26] = m),
            (u[27] = g),
            (u[28] = w),
            (u[29] = c))
          : (c = u[29]),
        u[30] !== v || u[31] !== c ? ((d = v(c)), (u[30] = v), (u[31] = c), (u[32] = d)) : (d = u[32]),
        d
      )
    }
    function tM(e) {
      return null != e.root_directory_id
    }
    function tN(e) {
      return null != e.root_directory_id
    }
    function tR(e) {
      return 403 === e.status || 404 === e.status
    }
    function tF(e, t) {
      return e?.items.find((e) => {
        if ("libraryPage" in t) return t.libraryPage.node.page_metadata?.drive_space_id === e.id
        if ("page" in t) return t.page.drive_space_id === e.id
        if ("node" in t) return null != e.root_directory_id && e.root_directory_id === t.node.parent_directory_id
        if (!("searchResult" in t)) return !1
        let a = t.searchResult.payload
        return ("space_page" === a.kind || "space_file" === a.kind) && a.space_id === e.id
      })
    }
    var tD = a("y67V"),
      tL = a("OOaz"),
      tG = a("GigQ")
    let tH = `${tL.Yu}opened-share-renderability`
    function tV(e, t) {
      if (!("posted_at" in e)) return !0
      let a = e.attachments[0]
      return a?.kind === "prompt_share"
        ? !t && a.prompt_share.content.prompt.trim().length > 0
        : (a?.kind === "prompt" && a.prompt.trim().length > 0 && e.attachments.every((e) => "prompt" === e.kind)) ||
            null != (0, tG.$)(e, tH) ||
            e.attachments.some(tB)
    }
    function tB(e) {
      return "media_generation" === e.kind && "image_gen" === e.generation_type && !0 !== e.output_blocked
    }
    function tz(e, t) {
      if ("posted_at" in e) {
        let a = e.attachments[0]
        return (
          (a?.kind === "prompt_share"
            ? a.prompt_share.content.title
            : e.text?.trim() || (a?.kind === "media_generation" ? a.title?.trim() : null)) ||
          t.formatMessage({ id: "space.openedSharedLinks.untitledPost", defaultMessage: "Untitled shared post" })
        )
      }
      return (
        e.title?.trim() ||
        t.formatMessage({ id: "space.openedSharedLinks.untitledChat", defaultMessage: "Untitled shared chat" })
      )
    }
    var tQ = a("on57"),
      t$ = a("XPCU"),
      tY = a("FM08")
    function tq(e) {
      let t,
        a,
        i,
        c,
        d,
        p,
        h,
        g,
        m,
        v,
        y,
        x = (0, n.c)(65),
        {
          layout: j,
          item: I,
          viewMode: w,
          structuredGridEnabled: S,
          reserveDisclosureSpace: A,
          position: P,
          onDelete: k,
        } = e,
        C = void 0 !== S && S,
        T = (0, o.gh)(_.Qy),
        O = (0, u.A)(),
        M = "posted_at" in I
      x[0] !== O || x[1] !== I ? ((t = tz(I, O)), (x[0] = O), (x[1] = I), (x[2] = t)) : (t = x[2])
      let N = t
      x[3] !== M ? ((a = M ? (0, l.jsx)(tg.DIB, {}) : (0, l.jsx)(tg.VhP, {})), (x[3] = M), (x[4] = a)) : (a = x[4])
      let R = a
      x[5] !== M
        ? ((i = M ? (0, l.jsx)(tg.DIB, { className: "size-14" }) : (0, l.jsx)(tg.VhP, { className: "size-14" })),
          (x[5] = M),
          (x[6] = i))
        : (i = x[6])
      let F = i,
        D = M && I.attachments.some(tK),
        L = null
      if (M && !D)
        if (x[7] !== I.attachments) {
          for (let e of I.attachments)
            if (tB(e)) {
              L = (0, t$.I)(e.url)
              break
            }
          ;((x[7] = I.attachments), (x[8] = L))
        } else L = x[8]
      let G = M
          ? `/s/${encodeURIComponent(I.id)}`
          : `${null == I.workspace_id ? "/share/" : "/share/e/"}${encodeURIComponent(I.id)}`,
        H = I.last_opened_at ?? I.first_opened_at
      x[9] !== H
        ? ((c = null == H ? "\u2014" : (0, l.jsx)(tf.A, { timestamp: H, dateKind: "shared" })), (x[9] = H), (x[10] = c))
        : (c = x[10])
      let V = c
      x[11] !== M || x[12] !== I.id || x[13] !== P || x[14] !== T || x[15] !== w
        ? ((d = (e) => {
            ;(0, U.yy)(T, r.pG, {
              ...(0, b.zH)(T),
              interactionType: e,
              artifactId: I.id,
              entityKind: M ? "received_post" : "received_conversation",
              libraryOrigin: b._0,
              provider: (0, E.Pw)(T.value.directoryId),
              folderKind: "CHATGPT_FILE_LIBRARY_FOLDER_KIND_SHARED_WITH_ME",
              layout: "grid" === w ? "CHATGPT_FILE_LIBRARY_LAYOUT_GRID" : "CHATGPT_FILE_LIBRARY_LAYOUT_LIST",
              position: (0, s.PZ)(P),
            })
          }),
          (x[11] = M),
          (x[12] = I.id),
          (x[13] = P),
          (x[14] = T),
          (x[15] = w),
          (x[16] = d))
        : (d = x[16])
      let B = d
      x[17] !== O || x[18] !== M || x[19] !== I.id || x[20] !== B || x[21] !== k || x[22] !== T || x[23] !== N
        ? ((p = (e) => {
            let { className: t } = e
            return (0, l.jsx)(f.$, {
              className: t,
              "aria-label": O.formatMessage(
                { id: "space.openedSharedLinks.delete", defaultMessage: "Delete {title} from Shared with you" },
                { title: N },
              ),
              color: "ghostDanger",
              onClick: () => {
                ;(B("CHATGPT_FILE_LIBRARY_FILE_INTERACTION_TYPE_DELETE_INITIATED"),
                  (0, _.ZT)(T, `${M ? "post" : "conversation"}:${I.id}`, k)
                    .then(() => {
                      B("CHATGPT_FILE_LIBRARY_FILE_INTERACTION_TYPE_DELETE_SUCCEEDED")
                    })
                    .catch(() => {
                      ;(B("CHATGPT_FILE_LIBRARY_FILE_INTERACTION_TYPE_DELETE_FAILED"),
                        T.get(tm.Id).danger(
                          O.formatMessage({
                            id: "space.openedSharedLinks.deleteFailed",
                            defaultMessage: "Unable to delete this shared item",
                          }),
                          { errorAnalytics: { toastId: "space.openedSharedLinks.deleteFailed" } },
                        ))
                    }))
              },
              size: "actionSm",
              uniform: !0,
              children: (0, l.jsx)(tg.cSG, {}),
            })
          }),
          (x[17] = O),
          (x[18] = M),
          (x[19] = I.id),
          (x[20] = B),
          (x[21] = k),
          (x[22] = T),
          (x[23] = N),
          (x[24] = p))
        : (p = x[24])
      let z = p
      if ("grid" === w) {
        let e, t, a, n
        return (
          x[25] !== B
            ? ((e = () => B("CHATGPT_FILE_LIBRARY_FILE_INTERACTION_TYPE_OPENED")), (x[25] = B), (x[26] = e))
            : (e = x[26]),
          x[27] !== R || x[28] !== L || x[29] !== C || x[30] !== N
            ? ((t =
                C && null != L
                  ? void 0
                  : (0, l.jsxs)(l.Fragment, {
                      children: [!C && R, (0, l.jsx)("span", { className: "truncate", children: N })],
                    })),
              (x[27] = R),
              (x[28] = L),
              (x[29] = C),
              (x[30] = N),
              (x[31] = t))
            : (t = x[31]),
          x[32] !== F || x[33] !== L || x[34] !== C
            ? ((a = (0, l.jsx)("span", {
                className: "relative min-h-0 w-full flex-1",
                children:
                  null == L
                    ? (0, l.jsx)(W.Qe, { artwork: F, structuredGridEnabled: C })
                    : (0, l.jsx)(tY.j, {
                        className: (0, tQ.A)(
                          "absolute inset-0",
                          C
                            ? "m-auto h-auto max-h-full w-auto max-w-full rounded-xl object-contain"
                            : "size-full object-cover",
                        ),
                        src: L,
                        fallback: (0, l.jsx)(W.Qe, { artwork: F, structuredGridEnabled: C }),
                      }),
              })),
              (x[32] = F),
              (x[33] = L),
              (x[34] = C),
              (x[35] = a))
            : (a = x[35]),
          x[36] !== z || x[37] !== G || x[38] !== C || x[39] !== a || x[40] !== e || x[41] !== t || x[42] !== N
            ? ((n = (0, l.jsx)(W.cu, {
                structuredGridEnabled: C,
                name: N,
                href: G,
                onActivate: e,
                actions: z,
                square: !0,
                documentHeader: t,
                children: a,
              })),
              (x[36] = z),
              (x[37] = G),
              (x[38] = C),
              (x[39] = a),
              (x[40] = e),
              (x[41] = t),
              (x[42] = N),
              (x[43] = n))
            : (n = x[43]),
          n
        )
      }
      let Q = !M
      return (
        x[44] !== R || x[45] !== L
          ? ((h = null == L ? R : (0, l.jsx)(tY.j, { className: "size-full object-cover", src: L, fallback: R })),
            (x[44] = R),
            (x[45] = L),
            (x[46] = h))
          : (h = x[46]),
        x[47] !== I.shared_by || x[48] !== j
          ? ((g = "stacked" === j ? (0, l.jsx)(eV.M, { sharedByName: I.shared_by }) : I.shared_by?.trim() || "\u2014"),
            (x[47] = I.shared_by),
            (x[48] = j),
            (x[49] = g))
          : (g = x[49]),
        x[50] !== B
          ? ((m = () => B("CHATGPT_FILE_LIBRARY_FILE_INTERACTION_TYPE_OPENED")), (x[50] = B), (x[51] = m))
          : (m = x[51]),
        x[52] !== z ? ((v = [{ key: "delete", render: z }]), (x[52] = z), (x[53] = v)) : (v = x[53]),
        x[54] !== V ||
        x[55] !== G ||
        x[56] !== j ||
        x[57] !== A ||
        x[58] !== g ||
        x[59] !== m ||
        x[60] !== v ||
        x[61] !== Q ||
        x[62] !== h ||
        x[63] !== N
          ? ((y = (0, l.jsx)(W.kt, {
              layout: j,
              activateLinkFromNameCell: Q,
              reserveDisclosureSpace: A,
              name: N,
              artwork: h,
              activity: V,
              sharedBy: g,
              href: G,
              onActivate: m,
              actions: v,
            })),
            (x[54] = V),
            (x[55] = G),
            (x[56] = j),
            (x[57] = A),
            (x[58] = g),
            (x[59] = m),
            (x[60] = v),
            (x[61] = Q),
            (x[62] = h),
            (x[63] = N),
            (x[64] = y))
          : (y = x[64]),
        y
      )
    }
    function tK(e) {
      return "prompt_share" === e.kind || "message_slice" === e.kind
    }
    function tW(e) {
      let t,
        a,
        r,
        s,
        i = (0, n.c)(11),
        { paint: o, error: c, hasCachedItems: d, isFetching: u, isNextPageError: h, onRetry: g } = e
      if (!c) return null
      i[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, l.jsx)(p.A, {
            id: "space.openedSharedLinks.error",
            defaultMessage: "Unable to load opened links",
          })),
          (i[0] = t))
        : (t = i[0])
      let m = t
      if (h) {
        let e
        ;(i[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)(p.A, {
              id: "space.openedSharedLinks.loadMoreError",
              defaultMessage: "Unable to load more opened links",
            })),
            (i[1] = e))
          : (e = i[1]),
          (m = e))
      } else if (d) {
        let e
        ;(i[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)(p.A, {
              id: "space.openedSharedLinks.refreshError",
              defaultMessage: "Unable to refresh opened links",
            })),
            (i[2] = e))
          : (e = i[2]),
          (m = e))
      }
      return (
        i[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, l.jsx)(p.A, { id: "libraryNext.results.retry", defaultMessage: "Try again" })), (i[3] = a))
          : (a = i[3]),
        i[4] !== u || i[5] !== g
          ? ((r = (0, l.jsx)(f.$, { color: "ghost", disabled: u, onClick: g, children: a })),
            (i[4] = u),
            (i[5] = g),
            (i[6] = r))
          : (r = i[6]),
        i[7] !== m || i[8] !== o || i[9] !== r
          ? ((s = (0, l.jsxs)("div", {
              className: "flex items-center gap-3 pb-4 text-secondary",
              role: "alert",
              children: [o, m, r],
            })),
            (i[7] = m),
            (i[8] = o),
            (i[9] = r),
            (i[10] = s))
          : (s = i[10]),
        s
      )
    }
    function tZ(e) {
      let t,
        a,
        r = (0, n.c)(4),
        { hasNextPage: s, isFetchingNextPage: i, onLoadNextPage: o } = e
      return s
        ? (r[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, l.jsx)(p.A, { id: "space.openedSharedLinks.loadMore", defaultMessage: "Load more" })),
              (r[0] = t))
            : (t = r[0]),
          r[1] !== i || r[2] !== o
            ? ((a = (0, l.jsx)("div", {
                className: "flex justify-center pb-4",
                children: (0, l.jsx)(f.$, { color: "ghost", disabled: i, loading: i, onClick: o, children: t }),
              })),
              (r[1] = i),
              (r[2] = o),
              (r[3] = a))
            : (a = r[3]),
          a)
        : null
    }
    var tJ = a("NRh3"),
      tX = a("kqqm"),
      t0 = a("iw2R"),
      t1 = a("T1PX"),
      t2 = a("gLTP"),
      t3 = a("nucZ"),
      t5 = a("V8uZ")
    function t4(e) {
      let t,
        a,
        r,
        s,
        i = (0, n.c)(11),
        { children: o, animate: c } = e
      if (!c) {
        let e
        return (
          i[0] !== o
            ? ((e = null == o ? null : (0, l.jsx)("div", { className: "pt-4 pb-8 empty:hidden", children: o })),
              (i[0] = o),
              (i[1] = e))
            : (e = i[1]),
          e
        )
      }
      let d = null == o ? "0fr" : "1fr"
      return (
        i[2] !== d ? ((t = { gridTemplateRows: d }), (i[2] = d), (i[3] = t)) : (t = i[3]),
        i[4] !== o
          ? ((a = null == o ? null : (0, l.jsx)(t6, { children: o }, o.key)), (i[4] = o), (i[5] = a))
          : (a = i[5]),
        i[6] !== a
          ? ((r = (0, l.jsx)("div", {
              className: "min-h-0 overflow-y-clip",
              children: (0, l.jsx)(t2.N, { initial: !1, mode: "wait", children: a }),
            })),
            (i[6] = a),
            (i[7] = r))
          : (r = i[7]),
        i[8] !== t || i[9] !== r
          ? ((s = (0, l.jsx)("div", {
              className: "grid transition-[grid-template-rows] duration-basic ease-enter-snappy",
              style: t,
              children: r,
            })),
            (i[8] = t),
            (i[9] = r),
            (i[10] = s))
          : (s = i[10]),
        s
      )
    }
    function t6(e) {
      let t,
        a,
        r,
        s,
        i,
        o = (0, n.c)(8),
        { children: c } = e,
        d = (0, ep.tF)(),
        u = !d,
        p = !d
      return (
        o[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = { opacity: 0 }),
            (a = { opacity: 1 }),
            (r = { opacity: 0 }),
            (s = { duration: 0.15, ease: t5.Wu }),
            (o[0] = t),
            (o[1] = a),
            (o[2] = r),
            (o[3] = s))
          : ((t = o[0]), (a = o[1]), (r = o[2]), (s = o[3])),
        o[4] !== c || o[5] !== u || o[6] !== p
          ? ((i = (0, l.jsx)(t3.P.div, {
              className: "pt-4 pb-8 empty:hidden",
              "aria-hidden": u,
              inert: p,
              initial: t,
              animate: a,
              exit: r,
              transition: s,
              children: c,
            })),
            (o[4] = c),
            (o[5] = u),
            (o[6] = p),
            (o[7] = i))
          : (i = o[7]),
        i
      )
    }
    var t7 = a("SCmN")
    function t8(e) {
      let t,
        a,
        r,
        s = (0, n.c)(10),
        { trackHomeClick: i, showGettingStartedDivider: c } = e,
        d = void 0 !== i && i,
        u = void 0 !== c && c,
        p = (0, o.Ul)(t7.jm),
        h = (0, o.Ul)(ed.Wz),
        g = (0, o.Ul)(M.pagesEnabled$),
        m = (0, t1.I)(),
        f = g && !m
      s[0] !== d ? ((t = d && (0, l.jsx)(G.k, { milestone: "visible" })), (s[0] = d), (s[1] = t)) : (t = s[1])
      let v = t,
        y = p?.key
      return (
        s[2] !== h || s[3] !== u || s[4] !== v
          ? ((a = h
              ? (0, l.jsx)(eN, { showRecommendations: !0, visibleContentMarker: v, showDivider: u }, "getting-started")
              : null),
            (s[2] = h),
            (s[3] = u),
            (s[4] = v),
            (s[5] = a))
          : (a = s[5]),
        s[6] !== f || s[7] !== y || s[8] !== a
          ? ((r = (0, l.jsx)(t4, { animate: f, children: a }, y)), (s[6] = f), (s[7] = y), (s[8] = a), (s[9] = r))
          : (r = s[9]),
        r
      )
    }
    function t9(e) {
      let t,
        a,
        y,
        j,
        O,
        $,
        Y,
        q,
        K,
        X,
        ee,
        en,
        eu,
        ep,
        eh,
        eg,
        em,
        ef,
        ev,
        ey,
        eb,
        ex,
        e_,
        ej,
        eI,
        ew,
        eS,
        eA,
        eP,
        ek,
        eE,
        eU,
        eC,
        eT,
        eO,
        eM,
        eD,
        eL,
        eG,
        eH,
        eV,
        eB,
        ez = (0, n.c)(290),
        {
          collectionHref: eQ,
          trackHomeClick: e$,
          collectionRows: eY,
          showArtifactEmptyStates: eq,
          structuredGridEnabled: eK,
          onOpenItem: eW,
          onOpenProfile: eZ,
          searchFileActions: eJ,
          navigation: eX,
          pathname: e0,
          isCurrent: e1,
        } = e,
        e2 = void 0 !== e$ && e$,
        e3 = void 0 !== eY && eY,
        e5 = void 0 !== eK && eK,
        e4 = (0, o.gh)(_.Qy),
        e6 = (0, o.gh)(_.oD),
        e7 = (0, o.Ul)(D.dy),
        e8 = (0, d.useRef)(null),
        e9 = e2 ? e4.get(L.a)?.startRender() : void 0,
        te = e3 || !0 === e4.value.spaceHomeFolder,
        tt = (0, o.Ul)((!!e5 || !!te) && w.sd),
        ta = e5 && tt,
        tl = (0, C.Zj)(
          ta &&
            e3 &&
            ("all" === e4.value.tab || "suggested" === e4.value.tab) &&
            !e4.value.search &&
            1 === e4.value.categories.length &&
            "images" === e4.value.categories[0] &&
            "2869403289",
        )
          ? "image-masonry"
          : "uniform",
        tn = te && tt,
        tr = (0, u.A)(),
        { items: ts, pending: ti, fetching: to, failedPageIds: tc } = (0, o.Ul)(tD.Uk),
        {
          data: td,
          dataUpdatedAt: tu,
          errorUpdatedAt: tp,
          hasNextPage: th,
          isFetchNextPageError: tg,
          isError: tm,
          isPending: tf,
          isFetching: tv,
          isPlaceholderData: ty,
          refetch: tb,
        } = (0, o.Ul)(_.i3)
      ez[0] !== eQ || ez[1] !== e4
        ? ((t =
            null != eQ &&
            "suggested" === e4.value.tab &&
            0 === e4.value.sources.length &&
            1 === e4.value.categories.length &&
            "images" === e4.value.categories[0] &&
            !e4.value.search &&
            null == e4.value.directoryId &&
            !e4.value.deleted &&
            (0, D.ao)(e4)),
          (ez[0] = eQ),
          (ez[1] = e4),
          (ez[2] = t))
        : (t = ez[2])
      let tx = t
      ;(ez[3] !== tx || ez[4] !== e7
        ? ((a = () => {
            if (null != e7 && tx && e8.current?.parentElement != null) return (0, D.jb)(e7, e8.current.parentElement)
          }),
          (ez[3] = tx),
          (ez[4] = e7),
          (ez[5] = a))
        : (a = ez[5]),
        ez[6] !== tx || ez[7] !== e7 || ez[8] !== e4
          ? ((y = [e4, e7, tx]), (ez[6] = tx), (ez[7] = e7), (ez[8] = e4), (ez[9] = y))
          : (y = ez[9]),
        (0, d.useEffect)(a, y),
        ez[10] !== th ||
        ez[11] !== td ||
        ez[12] !== tx ||
        ez[13] !== e7 ||
        ez[14] !== tm ||
        ez[15] !== tv ||
        ez[16] !== tf ||
        ez[17] !== ty ||
        ez[18] !== ts?.length
          ? ((j = () => {
              null != e7 &&
                tx &&
                !tf &&
                !ty &&
                (tm && !ts?.length
                  ? tv || e7.finish("listing_error")
                  : null == td || tv || th || ts?.length !== 0 || e7.finish("empty"))
            }),
            (ez[10] = th),
            (ez[11] = td),
            (ez[12] = tx),
            (ez[13] = e7),
            (ez[14] = tm),
            (ez[15] = tv),
            (ez[16] = tf),
            (ez[17] = ty),
            (ez[18] = ts?.length),
            (ez[19] = j))
          : (j = ez[19]),
        ez[20] !== th ||
        ez[21] !== td ||
        ez[22] !== tx ||
        ez[23] !== e7 ||
        ez[24] !== tm ||
        ez[25] !== tv ||
        ez[26] !== tf ||
        ez[27] !== ty ||
        ez[28] !== ts ||
        ez[29] !== e4
          ? ((O = [e4, e7, tx, tf, ty, tm, tv, th, td, ts]),
            (ez[20] = th),
            (ez[21] = td),
            (ez[22] = tx),
            (ez[23] = e7),
            (ez[24] = tm),
            (ez[25] = tv),
            (ez[26] = tf),
            (ez[27] = ty),
            (ez[28] = ts),
            (ez[29] = e4),
            (ez[30] = O))
          : (O = ez[30]),
        (0, d.useEffect)(j, O))
      let t_ = (0, o.Ul)(er.aq),
        tj = (0, o.Ul)(_.sp),
        tI = (0, o.Ul)(_.gZ),
        tw = (0, o.Ul)(eF.i),
        tS = (0, o.Ul)(tD.$q),
        tA = (0, o.Ul)(_.oW),
        tP = (0, o.Ul)(_.rk),
        tk = (0, o.Ul)(_.YH),
        { visibleItems: tE, pageTree: tU, reserveDisclosureSpace: tO } = (0, o.Ul)(tD.iF),
        { accountId: tM, userId: tN } = (0, g.As)(),
        { getExperiment: tR, isLoading: tF } = (0, C.cn)(),
        tL = "supplemental" === (0, o.Ul)(tS ? null : tJ.a),
        tG = "pinned" === e4.value.slidesCollection,
        tH = (0, C.Zj)("1939400492")
      ez[31] !== e1 ? (($ = e1?.()), (ez[31] = e1), (ez[32] = $)) : ($ = ez[32])
      let tB = !1 !== $,
        tQ = tB && ("grid" === tk ? e5 : e3) ? eQ : void 0,
        t$ = tQ ?? ""
      ez[33] !== t$ || ez[34] !== tk
        ? ((Y = { href: t$, layout: tk }), (ez[33] = t$), (ez[34] = tk), (ez[35] = Y))
        : (Y = ez[35])
      let tY = (0, o._U)(null != tQ ? H.WT : null, Y),
        tK =
          null != tM && null != tN && tM === e6.value.accountId && (null == e6.value.userId || tN === e6.value.userId),
        tX = null == e4.value.directoryId && null == tj.allowlistIds,
        t1 = (0, _.qN)(e4.value) > 0,
        t2 = !e4.value.search && !t1 && 0 === e4.value.categories.length,
        t3 = !0 === e4.value.spaceHomeAll && "suggested" === e4.value.tab && tX && t2 && !e4.value.deleted && tK,
        t5 = (0, o.Ul)(t3 ? eo : null),
        t4 = t5?.items,
        t6 = t5?.shortcutsAfterFolders
      ez[36] !== tB || ez[37] !== t4 || ez[38] !== eX?.onOpenSpace
        ? ((q = tB && eX?.onOpenSpace == null && t4?.some(as) === !0),
          (ez[36] = tB),
          (ez[37] = t4),
          (ez[38] = eX?.onOpenSpace),
          (ez[39] = q))
        : (q = ez[39])
      let t7 = q
      ;(ez[40] !== t7
        ? ((K = () => {
            t7 && Q.r.prefetch()
          }),
          (X = [t7]),
          (ez[40] = t7),
          (ez[41] = K),
          (ez[42] = X))
        : ((K = ez[41]), (X = ez[42])),
        (0, d.useEffect)(K, X))
      let t9 = tS && tm && !t3,
        ac =
          tB &&
          tK &&
          "library:collection:shared-with-me" === e4.value.directoryId &&
          !e4.value.search &&
          0 === e4.value.categories.length &&
          0 === e4.value.sources.length &&
          !e4.value.deleted
      ez[43] !== tR || ez[44] !== tF || ez[45] !== ac
        ? ((ee = ac && !tF && !0 === tR("1021766746", { disableExposureLog: !1 }).get("show_opened_share_history", !1)),
          (ez[43] = tR),
          (ez[44] = tF),
          (ez[45] = ac),
          (ez[46] = ee))
        : (ee = ez[46])
      let ad = ee,
        au = ["opened-shared-links", tM, tN],
        ap = [...au, tH]
      ez[47] !== tH
        ? ((en = async (e) => {
            let { pageParam: t, signal: a } = e,
              l = t || void 0
            for (;;) {
              let e = await m.Request.safeGet("/received-shares", {
                parameters: { query: { limit: 20, cursor: l } },
                signal: a,
              })
              if (null == e.cursor || e.items.some((e) => tV(e, tH))) return e
              l = e.cursor ?? void 0
            }
          }),
          (ez[47] = tH),
          (ez[48] = en))
        : (en = ez[48])
      let {
          data: ah,
          dataUpdatedAt: ag,
          isError: am,
          isFetchNextPageError: af,
          isLoading: av,
          isFetching: ay,
          hasNextPage: ab,
          isFetchingNextPage: ax,
          fetchNextPage: a_,
          refetch: aj,
        } = (0, i.q)({
          queryKey: ap,
          subscribed: ad,
          enabled: ad && null != tM && null != tN,
          initialPageParam: "",
          queryFn: en,
          getNextPageParam: ar,
          staleTime: 15e3,
          refetchOnMount: "always",
          refetchOnWindowFocus: !0,
        }),
        aI = !0 === e4.value.includePages && "suggested" === e4.value.tab && !e4.value.spaceHomeAll,
        aw = aI && t2,
        aS = (0, o.Ul)(M.Vy),
        aA = aw && (!aS || (e3 && tX)),
        aP = (0, o.Ul)(!!aA && !!tn && "list" === tk && ed.Wz),
        ak = !0 === (0, o._U)(e3 && aw && "list" === tk && null == tA ? T.JW : null, "3319560513"),
        aE = e4.value.search.trim().toLowerCase(),
        aU = (0, o.Ul)(tG ? B.IO : null),
        aC = Array.from(aE)
      ez[49] !== aC ? ((eu = aC.slice(0, 200)), (ez[49] = aC), (ez[50] = eu)) : (eu = ez[50])
      let aT = eu.join("")
      ez[51] !== tM || ez[52] !== aT || ez[53] !== tN
        ? ((ep = { accountId: tM, userId: tN, query: aT }), (ez[51] = tM), (ez[52] = aT), (ez[53] = tN), (ez[54] = ep))
        : (ep = ez[54])
      let aO = (0, o._U)(tL ? h.$B : null, ep),
        aM = aO?.data?.sites,
        aN = tG ? aU : aO,
        aR = (0, o.Ul)(tD.Dw),
        aF = (0, o.Ul)(
          aE || 0 !== e4.value.sources.length || null != tj.allowlistIds || "all" !== e4.value.slidesCollection
            ? null
            : ed.OG,
        )
      ez[55] !== t_ ||
      ez[56] !== e4.value.basePath ||
      ez[57] !== e4.value.deleted ||
      ez[58] !== e4.value.directoryId ||
      ez[59] !== e4.value.search ||
      ez[60] !== e4.value.spaceHomeAll ||
      ez[61] !== e4.value.tab ||
      ez[62] !== tS ||
      ez[63] !== tE
        ? ((eh =
            tS ||
            "/space" !== e4.value.basePath ||
            ("all" !== e4.value.tab && !e4.value.spaceHomeAll) ||
            null != e4.value.directoryId ||
            e4.value.deleted
              ? tE
              : tE?.filter(
                  (e) =>
                    !("node" in e) ||
                    ("library:collection:shared-with-me" !== e.node.id &&
                      !(
                        !e4.value.search &&
                        (0, x.kS)(e) &&
                        t_?.some((t) => {
                          let { provider: a } = t
                          return (0, x.sm)(e) === a
                        })
                      )),
                )),
          (ez[55] = t_),
          (ez[56] = e4.value.basePath),
          (ez[57] = e4.value.deleted),
          (ez[58] = e4.value.directoryId),
          (ez[59] = e4.value.search),
          (ez[60] = e4.value.spaceHomeAll),
          (ez[61] = e4.value.tab),
          (ez[62] = tS),
          (ez[63] = tE),
          (ez[64] = eh))
        : (eh = ez[64])
      let aD = eh
      if (t3) {
        let e
        ;(ez[65] !== aD ? ((e = aD?.filter(an)), (ez[65] = aD), (ez[66] = e)) : (e = ez[66]), (aD = e))
      }
      if (tL && null != aM) {
        let e
        ;(ez[67] !== tj || ez[68] !== tP || ez[69] !== aM || ez[70] !== aD || ez[71] !== tA
          ? ((e = (0, tJ.s)(aD, aM, tj, tA, tP)),
            (ez[67] = tj),
            (ez[68] = tP),
            (ez[69] = aM),
            (ez[70] = aD),
            (ez[71] = tA),
            (ez[72] = e))
          : (e = ez[72]),
          (aD = e))
      }
      let aL = (0, o.Ul)(aD?.length ? z.sK : null)?.data
      ez[73] !== aD ? ((eg = aD?.some(al)), (ez[73] = aD), (ez[74] = eg)) : (eg = ez[74])
      let aG = !!eg,
        { exportToGoogleDrive: aH, connectDialog: aV } = (0, V.i)(aG),
        aB = (0, d.useRef)(void 0),
        az = ad ? (ah?.pages.flatMap((e) => e.items.filter((e) => tV(e, tH))) ?? []) : [],
        aQ =
          ac &&
          !tF &&
          null != tM &&
          null != tN &&
          (null != ts || tm || tc.length > 0) &&
          !tf &&
          !tv &&
          !ti &&
          !to &&
          (!ad || (!av && !ay)),
        a$ = td?.pages.some(aa) ?? !1,
        aY = aD?.length ?? 0,
        aq = az.length,
        aK = JSON.stringify([tM, tN, tu, ag, aY, aq, a$, tm, tc.length, am, ad])
      ;(ez[75] !== tc.length ||
      ez[76] !== a$ ||
      ez[77] !== tm ||
      ez[78] !== ac ||
      ez[79] !== am ||
      ez[80] !== e4 ||
      ez[81] !== aK ||
      ez[82] !== aQ ||
      ez[83] !== ad ||
      ez[84] !== tk ||
      ez[85] !== aY ||
      ez[86] !== aq
        ? ((em = () => {
            if (!ac) {
              aB.current = void 0
              return
            }
            if (!aQ || aB.current === aK) return
            aB.current = aK
            let e = aY + aq,
              t = tm || tc.length > 0 || am,
              a = "CHATGPT_FILE_LIBRARY_RESULTS_STATE_EMPTY"
            ;(a$ || (t && e > 0)
              ? (a = "CHATGPT_FILE_LIBRARY_RESULTS_STATE_PARTIAL")
              : t
                ? (a = "CHATGPT_FILE_LIBRARY_RESULTS_STATE_ERROR")
                : e > 0 && (a = "CHATGPT_FILE_LIBRARY_RESULTS_STATE_POPULATED"),
              (0, U.yy)(e4, r.oq, {
                ...e4.get(b.Vu),
                visibleItemCount: (0, s.PZ)(e),
                emptyReason: 0 !== e || t || a$ ? void 0 : "CHATGPT_FILE_LIBRARY_EMPTY_REASON_EMPTY_FOLDER",
                provider: (0, E.Pw)(e4.value.directoryId),
                folderKind: "CHATGPT_FILE_LIBRARY_FOLDER_KIND_SHARED_WITH_ME",
                openedShareItemCount: ad ? (0, s.PZ)(aq) : void 0,
                layout: "grid" === tk ? "CHATGPT_FILE_LIBRARY_LAYOUT_GRID" : "CHATGPT_FILE_LIBRARY_LAYOUT_LIST",
                resultsState: a,
              }))
          }),
          (ef = [tc.length, a$, tm, am, ac, e4, aK, aQ, ad, tk, aY, aq]),
          (ez[75] = tc.length),
          (ez[76] = a$),
          (ez[77] = tm),
          (ez[78] = ac),
          (ez[79] = am),
          (ez[80] = e4),
          (ez[81] = aK),
          (ez[82] = aQ),
          (ez[83] = ad),
          (ez[84] = tk),
          (ez[85] = aY),
          (ez[86] = aq),
          (ez[87] = em),
          (ez[88] = ef))
        : ((em = ez[87]), (ef = ez[88])),
        (0, d.useEffect)(em, ef))
      let aW = az.map((e) => {
          let t
          return {
            id: `${"posted_at" in e ? "post" : "conversation"}:${e.id}`,
            sortMetadata:
              ((t = e.last_opened_at ?? e.first_opened_at),
              {
                name: tz(e, tr),
                date: null == t ? void 0 : Date.parse(t),
                size: void 0,
                isDirectory: !1,
                isNavigationRoot: !1,
              }),
            render: (t, a) =>
              (0, l.jsx)(tq, {
                layout: tn ? "stacked" : "columns",
                structuredGridEnabled: ta,
                item: e,
                viewMode: t,
                reserveDisclosureSpace: tO,
                position: a,
                onDelete: async () => {
                  let t = "posted_at" in e ? "post" : "conversation"
                  await m.Request.safeDelete("/received-shares/{share_kind}/{share_id}", {
                    parameters: { path: { share_kind: t, share_id: e.id } },
                  })
                  let a = { queryKey: au }
                  ;(await e4.queryClient.cancelQueries(a),
                    e4.queryClient.setQueriesData(a, (a) =>
                      null == a
                        ? a
                        : {
                            ...a,
                            pages: a.pages.map((a) => ({
                              ...a,
                              items: a.items.filter(
                                (a) => a.id !== e.id || ("posted_at" in a ? "post" : "conversation") !== t,
                              ),
                            })),
                          },
                    ))
                },
              }),
          }
        }),
        aZ = t6 && (null == aD ? 0 === tp : th && !tg && aD.every(at))
      if (t4?.length && !ty && !aZ) {
        let e
        ;(ez[89] !== ta ||
        ez[90] !== tr ||
        ez[91] !== eX?.onOpenSpace ||
        ez[92] !== tn ||
        ez[93] !== tO ||
        ez[94] !== e4
          ? ((e = (e) =>
              (function (
                e,
                { scope: t, intl: a, layout: n, structured: r, reserveDisclosureSpace: s, onOpenSpace: i },
              ) {
                if ("drive" !== e.kind && "space" !== e.kind) {
                  let n = a.formatMessage(ei[e.kind]),
                    r = (0, l.jsx)(f.$, {
                      color: "secondary",
                      onClick: () => {
                        "retry-drives" === e.kind
                          ? t.get(_.Lq).refetch()
                          : "retry-spaces" === e.kind
                            ? t.get(ea.spacesQuery$).refetch()
                            : t.set(es, t.get(es) + 50)
                      },
                      children: n,
                    })
                  return {
                    id: e.kind,
                    sortMetadata: { name: n, date: void 0, size: void 0, isDirectory: !0, isNavigationRoot: !0 },
                    render: (e) =>
                      "grid" === e
                        ? (0, l.jsx)("div", { className: "flex h-full items-center justify-center", children: r })
                        : (0, l.jsx)("div", {
                            role: "row",
                            "aria-label": n,
                            children: (0, l.jsx)("div", {
                              role: "gridcell",
                              className: "flex items-center py-3",
                              children: r,
                            }),
                          }),
                  }
                }
                let o = "space" === e.kind ? `space:${e.identity}` : `drive:${e.provider}`,
                  c = "drive" === e.kind ? ((0, J.Y)(a, e.provider) ?? e.provider) : e.space.name,
                  d = "drive" === e.kind ? e.href : `/spaces/${encodeURIComponent(e.space.id)}`,
                  u = (t) => {
                    if ("drive" === e.kind)
                      return (0, l.jsx)("span", {
                        className: t
                          ? "flex size-14 items-center justify-center [&>svg]:size-full"
                          : "flex items-center justify-center",
                        children: (0, l.jsx)(Z._, { provider: e.provider, size: "picker" }),
                      })
                    let { space: a } = e
                    return (0, l.jsx)(el.O, {
                      spaceId: a.id,
                      loadMissingAppearance: !1,
                      symbol: (0, et.xR)(a, void 0, void 0) ?? (0, et.rL)(a.appearance),
                      size: t ? 56 : 24,
                    })
                  },
                  p = {
                    name: c,
                    href: d,
                    onOpen: () => {
                      "drive" === e.kind
                        ? (0, _.zl)(t, d, {
                            state: {
                              libraryFolderReturnLocations: {
                                accountId: t.value.accountId,
                                userId: t.value.userId,
                                locations: [{ directoryId: null, href: (0, _.SE)(t.value) }],
                              },
                            },
                          })
                        : null != i
                          ? i(e.space)
                          : (0, _.zl)(t, d, {
                              state: {
                                pickedSpaceIdentity: t.get(M.nB) ? e.identity : void 0,
                                spaceDirectory: { identity: e.identity, query: null },
                              },
                            })
                    },
                  },
                  h =
                    "space" === e.kind
                      ? a.formatMessage({ id: "space.home.allSpaceKind", defaultMessage: "Space" })
                      : void 0
                return {
                  id: o,
                  sortMetadata: { name: c, date: void 0, size: void 0, isDirectory: !0, isNavigationRoot: !0 },
                  render: (e) =>
                    "grid" === e
                      ? (0, l.jsx)(W.cu, {
                          ...p,
                          structuredGridEnabled: r,
                          square: !0,
                          header: (0, l.jsx)("span", { className: "truncate", children: c }),
                          description: h,
                          caption:
                            null != h &&
                            (0, l.jsx)("div", {
                              className: r ? "text-center text-xs text-secondary" : "ps-1 pt-2 text-xs text-secondary",
                              children: h,
                            }),
                          children: (0, l.jsx)(W.Qe, { structuredGridEnabled: r, artwork: u(!0) }),
                        })
                      : (0, l.jsx)(W.kt, {
                          ...p,
                          layout: n,
                          artwork: u(!1),
                          activity: h ?? null,
                          reserveDisclosureSpace: s,
                          activateLinkFromNameCell: !0,
                        }),
                }
              })(e, {
                scope: e4,
                intl: tr,
                layout: tn ? "stacked" : "columns",
                structured: ta,
                reserveDisclosureSpace: tO,
                onOpenSpace: eX?.onOpenSpace,
              })),
            (ez[89] = ta),
            (ez[90] = tr),
            (ez[91] = eX?.onOpenSpace),
            (ez[92] = tn),
            (ez[93] = tO),
            (ez[94] = e4),
            (ez[95] = e))
          : (e = ez[95]),
          aW.push(...t4.map(e)))
      }
      ez[96] !== tB ||
      ez[97] !== td ||
      ez[98] !== tc.length ||
      ez[99] !== to ||
      ez[100] !== tm ||
      ez[101] !== tv ||
      ez[102] !== tf ||
      ez[103] !== ts ||
      ez[104] !== e0 ||
      ez[105] !== ti ||
      ez[106] !== aw
        ? ((ev =
            tB &&
            aw &&
            (0, l.jsx)(N.qG, {
              pathname: e0,
              ready: !tf && !tv && !ti && !to && null != ts,
              failed: !tv && !to && (tm || tc.length > 0 || td?.pages.some(ae) === !0),
            })),
          (ez[96] = tB),
          (ez[97] = td),
          (ez[98] = tc.length),
          (ez[99] = to),
          (ez[100] = tm),
          (ez[101] = tv),
          (ez[102] = tf),
          (ez[103] = ts),
          (ez[104] = e0),
          (ez[105] = ti),
          (ez[106] = aw),
          (ez[107] = ev))
        : (ev = ez[107])
      let aJ = !ti && !to && null != ts && tB && (!ad || !av),
        aX = tB && (tm || tc.length > 0 || (ad && am))
      ;(ez[108] !== tB || ez[109] !== tw || ez[110] !== aJ || ez[111] !== aX
        ? ((ey = (0, l.jsx)(N.BY, { active: tB, homeRanking: tw, ready: aJ, failed: aX })),
          (ez[108] = tB),
          (ez[109] = tw),
          (ez[110] = aJ),
          (ez[111] = aX),
          (ez[112] = ey))
        : (ey = ez[112]),
        ez[113] !== ev || ez[114] !== ey
          ? ((eb = (0, l.jsxs)(l.Fragment, { children: [ev, ey] })), (ez[113] = ev), (ez[114] = ey), (ez[115] = eb))
          : (eb = ez[115]))
      let a0 = eb
      ez[116] !== th ||
      ez[117] !== eQ ||
      ez[118] !== tB ||
      ez[119] !== td ||
      ez[120] !== tc.length ||
      ez[121] !== tI ||
      ez[122] !== to ||
      ez[123] !== a$ ||
      ez[124] !== e1 ||
      ez[125] !== tK ||
      ez[126] !== tm ||
      ez[127] !== tv ||
      ez[128] !== tf ||
      ez[129] !== ty ||
      ez[130] !== tF ||
      ez[131] !== ts ||
      ez[132] !== ac ||
      ez[133] !== ah ||
      ez[134] !== am ||
      ez[135] !== ay ||
      ez[136] !== ab ||
      ez[137] !== ti ||
      ez[138] !== aN?.isError ||
      ez[139] !== aN?.isFetching ||
      ez[140] !== aN?.isPending ||
      ez[141] !== e4 ||
      ez[142] !== ad ||
      ez[143] !== aO?.hasNextPage
        ? ((ex = (e) => {
            let t = e
            if (null == eQ || !tB || !tK) return null
            if ("empty" === e || "error" === e) {
              let a = ac && (tF || (ad && (ay || (null == ah && !am))))
              if (ti || to || tv || (!tm && th) || a || (ad && !am && ab) || aN?.isFetching) return null
              if ("empty" === e) {
                if (tf || null == td || null == ts || ty || aN?.isPending || aO?.hasNextPage) return null
                if (a$ || tm || tc.length > 0 || aN?.isError || (ad && am)) t = "error"
                else if (tI) return null
              }
            }
            return (0, l.jsx)(F.D, { visit: (0, R.OK)(e4), href: eQ, state: t, isCurrent: e1 })
          }),
          (ez[116] = th),
          (ez[117] = eQ),
          (ez[118] = tB),
          (ez[119] = td),
          (ez[120] = tc.length),
          (ez[121] = tI),
          (ez[122] = to),
          (ez[123] = a$),
          (ez[124] = e1),
          (ez[125] = tK),
          (ez[126] = tm),
          (ez[127] = tv),
          (ez[128] = tf),
          (ez[129] = ty),
          (ez[130] = tF),
          (ez[131] = ts),
          (ez[132] = ac),
          (ez[133] = ah),
          (ez[134] = am),
          (ez[135] = ay),
          (ez[136] = ab),
          (ez[137] = ti),
          (ez[138] = aN?.isError),
          (ez[139] = aN?.isFetching),
          (ez[140] = aN?.isPending),
          (ez[141] = e4),
          (ez[142] = ad),
          (ez[143] = aO?.hasNextPage),
          (ez[144] = ex))
        : (ex = ez[144])
      let a1 = ex
      ez[145] !== a1 || ez[146] !== aY || ez[147] !== aq
        ? ((e_ = 0 === aY && 0 === aq ? a1("error") : null),
          (ez[145] = a1),
          (ez[146] = aY),
          (ez[147] = aq),
          (ez[148] = e_))
        : (e_ = ez[148])
      let a2 = e_,
        { categories: a3, pageTypeFilter: a5 } = e4.value,
        [a4] = a3
      if (
        (void 0 === eq ||
          !eq ||
          aE ||
          t1 ||
          ("favorites" === e4.value.tab && 0 !== a3.length) ||
          null != tj.allowlistIds ||
          ("selected" === a5
            ? (ej = "page-type")
            : 0 === a3.length
              ? (ej = "all")
              : 1 === a3.length && null != a4 && (ej = ec._l[a4])),
        (ad && am) ||
          (tL && (aN?.isPending === !0 || aO?.hasNextPage || aN?.isError === !0)) ||
          (null != ej && (a$ || ty)))
      )
        eI = null
      else if (
        null != ej ||
        (("/space" === e4.value.basePath || "/space/files" === e4.value.basePath) &&
          (e4.value.includePages || "images" === e4.value.tab || e4.value.deleted || null != e4.value.directoryId) &&
          !e4.value.search &&
          0 === a3.length &&
          !t1 &&
          !e4.value.directoryId?.startsWith("external-") &&
          !e4.value.directoryId?.startsWith("library:") &&
          "favorites" !== e4.value.tab &&
          "recent" !== e4.value.tab)
      ) {
        let e,
          t,
          a = ej
        ;(ez[149] !== a1 ? ((e = a1("empty")), (ez[149] = a1), (ez[150] = e)) : (e = ez[150]),
          ez[151] !== ej || ez[152] !== aA || ez[153] !== e || ez[154] !== e2
            ? ((t = (0, l.jsx)(ao, { showGettingStarted: aA, artifactView: a, trackHomeClick: e2, emptyPaint: e })),
              (ez[151] = ej),
              (ez[152] = aA),
              (ez[153] = e),
              (ez[154] = e2),
              (ez[155] = t))
            : (t = ez[155]),
          (eI = t))
      }
      if ((tL || tG) && aN?.isError === !0) {
        let e, t, a, n, r
        ;(ez[156] !== tG
          ? ((e = tG
              ? (0, l.jsx)(p.A, { id: "space.slides.pins.loadError", defaultMessage: "Unable to load pinned Slides" })
              : (0, l.jsx)(p.A, { id: "appgenPage.error.title", defaultMessage: "Unable to load sites" })),
            (ez[156] = tG),
            (ez[157] = e))
          : (e = ez[157]),
          ez[158] !== aN || ez[159] !== aO
            ? ((t = () => {
                aO?.isFetchNextPageError ? aO.fetchNextPage({ cancelRefetch: !1 }) : aN.refetch()
              }),
              (ez[158] = aN),
              (ez[159] = aO),
              (ez[160] = t))
            : (t = ez[160]),
          ez[161] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, l.jsx)(p.A, { id: "libraryNext.results.retry", defaultMessage: "Try again" })), (ez[161] = a))
            : (a = ez[161]),
          ez[162] !== aN.isFetching || ez[163] !== t
            ? ((n = (0, l.jsx)(f.$, { color: "ghost", disabled: aN.isFetching, onClick: t, children: a })),
              (ez[162] = aN.isFetching),
              (ez[163] = t),
              (ez[164] = n))
            : (n = ez[164]),
          ez[165] !== a2 || ez[166] !== e || ez[167] !== n
            ? ((r = (0, l.jsxs)("div", {
                className: "flex items-center gap-3 pb-4 text-secondary",
                role: "status",
                children: [a2, e, n],
              })),
              (ez[165] = a2),
              (ez[166] = e),
              (ez[167] = n),
              (ez[168] = r))
            : (r = ez[168]),
          (ew = r))
      } else if (tL && null != aO) {
        let e,
          t,
          a = aO.hasNextPage && !aO.isFetching
        ;(ez[169] !== aO
          ? ((e = () => void aO.fetchNextPage({ cancelRefetch: !1 })), (ez[169] = aO), (ez[170] = e))
          : (e = ez[170]),
          ez[171] !== aO.isFetchingNextPage || ez[172] !== a || ez[173] !== e
            ? ((t = (0, l.jsx)(v.D, { hasNextPage: a, isFetchingNextPage: aO.isFetchingNextPage, onLoadNextPage: e })),
              (ez[171] = aO.isFetchingNextPage),
              (ez[172] = a),
              (ez[173] = e),
              (ez[174] = t))
            : (t = ez[174]),
          (ew = t))
      }
      ez[175] !== ta ||
      ez[176] !== aH ||
      ez[177] !== e1 ||
      ez[178] !== eX ||
      ez[179] !== eZ ||
      ez[180] !== tU ||
      ez[181] !== tn ||
      ez[182] !== tO ||
      ez[183] !== e4 ||
      ez[184] !== eJ ||
      ez[185] !== aL
        ? ((eS = (e, t, a) =>
            (0, l.jsx)(tT, {
              spaces: aL,
              item: e,
              viewMode: t,
              source: a,
              browseLocation: e4.getOwnValue(_.Qy),
              navigation: eX,
              onOpenProfile: eZ,
              isCurrent: e1,
              showRowThumbnails: tn,
              pageTree: tU,
              reserveDisclosureSpace: tO,
              structuredGridEnabled: ta,
              exportToGoogleDrive: aH,
              searchFileActions: eJ,
              observeSearchResult: (t) => (0, k.pF)(e4, e, t),
              onOpenSearchResult: () => (0, k.PP)(e4, e),
              onOpenSite:
                "siteProject" in e
                  ? (t, a) => e4.get(_.Lo) && (e4.get(P.u$)?.(e.siteProject, t, () => (0, k.PP)(e4, e), a) ?? !1)
                  : void 0,
            })),
          (ez[175] = ta),
          (ez[176] = aH),
          (ez[177] = e1),
          (ez[178] = eX),
          (ez[179] = eZ),
          (ez[180] = tU),
          (ez[181] = tn),
          (ez[182] = tO),
          (ez[183] = e4),
          (ez[184] = eJ),
          (ez[185] = aL),
          (ez[186] = eS))
        : (eS = ez[186])
      let a6 = eS,
        a7 = ta ? tl : void 0,
        a8 = tn ? "stacked" : "columns",
        a9 = (tn && "list" === tk) || e4.value.deleted || (aI && !e4.value.search)
      ;(ez[187] !== ta || ez[188] !== tn || ez[189] !== a1 || ez[190] !== tY || ez[191] !== tk
        ? ((eA = (e) =>
            "populated" === e && null != tY && ("grid" === tk ? ta : tn)
              ? (0, l.jsxs)(l.Fragment, { children: [a1(e), (0, l.jsx)("span", { hidden: !0, ref: tY.attach })] })
              : a1(e)),
          (ez[187] = ta),
          (ez[188] = tn),
          (ez[189] = a1),
          (ez[190] = tY),
          (ez[191] = tk),
          (ez[192] = eA))
        : (eA = ez[192]),
        ez[193] !== tB || ez[194] !== e1 || ez[195] !== tK || ez[196] !== e0 || ez[197] !== e4.value.search
          ? ((eP = tB && tK && !e4.value.search && (0, l.jsx)(N.UJ, { pathname: e0, isCurrent: e1 })),
            (ez[193] = tB),
            (ez[194] = e1),
            (ez[195] = tK),
            (ez[196] = e0),
            (ez[197] = e4.value.search),
            (ez[198] = eP))
          : (eP = ez[198]),
        ez[199] !== e2
          ? ((ek = e2 && (0, l.jsx)(G.k, { milestone: "visible" })), (ez[199] = e2), (ez[200] = ek))
          : (ek = ez[200]),
        ez[201] !== eP || ez[202] !== ek
          ? ((eE = (0, l.jsxs)(l.Fragment, { children: [eP, ek] })), (ez[201] = eP), (ez[202] = ek), (ez[203] = eE))
          : (eE = ez[203]))
      let le = tB && null != eQ,
        lt = aP || e4.value.spaceHomeFolder,
        la =
          ti ||
          t5?.loadingSpaces === !0 ||
          (!tm && t5?.loadingDrives === !0) ||
          (!ts?.length && (to || (tL && aN?.isPending === !0) || (ad && av)))
      ;(ez[204] !== a_ ||
      ez[205] !== am ||
      ez[206] !== ax ||
      ez[207] !== ab ||
      ez[208] !== ew ||
      ez[209] !== aw ||
      ez[210] !== ad
        ? ((eU =
            aw || (null == ew && (!ad || !ab || am))
              ? void 0
              : (0, l.jsxs)(l.Fragment, {
                  children: [
                    ew,
                    ad
                      ? (0, l.jsx)(tZ, {
                          hasNextPage: ab && !am,
                          isFetchingNextPage: ax,
                          onLoadNextPage: () => {
                            a_({ cancelRefetch: !1 })
                          },
                        })
                      : null,
                  ],
                })),
          (ez[204] = a_),
          (ez[205] = am),
          (ez[206] = ax),
          (ez[207] = ab),
          (ez[208] = ew),
          (ez[209] = aw),
          (ez[210] = ad),
          (ez[211] = eU))
        : (eU = ez[211]),
        ez[212] !== eX || ez[213] !== eZ || ez[214] !== tn || ez[215] !== a9 || ez[216] !== aL
          ? ((eC = a9
              ? (e) => (t) =>
                  (0, l.jsx)(tC, {
                    catalog: aL ?? null,
                    inline: tn,
                    item: e,
                    navigation: eX,
                    onOpenProfile: eZ,
                    children: t,
                  })
              : void 0),
            (ez[212] = eX),
            (ez[213] = eZ),
            (ez[214] = tn),
            (ez[215] = a9),
            (ez[216] = aL),
            (ez[217] = eC))
          : (eC = ez[217]),
        ez[218] !== tj.tab ||
        ez[219] !== a2 ||
        ez[220] !== tc ||
        ez[221] !== a_ ||
        ez[222] !== to ||
        ez[223] !== am ||
        ez[224] !== ay ||
        ez[225] !== af ||
        ez[226] !== ti ||
        ez[227] !== tb ||
        ez[228] !== aj ||
        ez[229] !== az ||
        ez[230] !== aR ||
        ez[231] !== e4 ||
        ez[232] !== ad ||
        ez[233] !== t9
          ? ((eT =
              t9 || tc.length > 0 || (ad && am)
                ? (0, l.jsxs)(l.Fragment, {
                    children: [
                      t9
                        ? (0, l.jsx)(S._, {
                            paint: a2,
                            favorites: "favorites" === tj.tab,
                            folderError: null,
                            onRetry: () => void tb(),
                          })
                        : null,
                      tc.length > 0
                        ? (0, l.jsxs)("div", {
                            className: "flex items-center gap-3 pb-4 text-secondary",
                            role: "status",
                            children: [
                              a2,
                              (0, l.jsx)(p.A, {
                                id: "libraryNext.results.incompletePages",
                                defaultMessage: "Some pages could not be loaded",
                              }),
                              (0, l.jsx)(f.$, {
                                color: "ghost",
                                disabled: ti || to || aR,
                                onClick: () => {
                                  ;(e4.set(tD.Dw, !0),
                                    (0, c.Ay)(tc, (e) => e4.get(z.VB, e, { enabled: !1 }).refetch(), {
                                      concurrency: 4,
                                    }).finally(() => {
                                      e4.set(tD.Dw, !1)
                                    }))
                                },
                                children: (0, l.jsx)(p.A, {
                                  id: "libraryNext.results.retry",
                                  defaultMessage: "Try again",
                                }),
                              }),
                            ],
                          })
                        : null,
                      ad
                        ? (0, l.jsx)(tW, {
                            paint: a2,
                            error: am,
                            hasCachedItems: az.length > 0,
                            isFetching: ay,
                            isNextPageError: af,
                            onRetry: () => {
                              af ? a_({ cancelRefetch: !1 }) : aj()
                            },
                          })
                        : null,
                    ],
                  })
                : null),
            (ez[218] = tj.tab),
            (ez[219] = a2),
            (ez[220] = tc),
            (ez[221] = a_),
            (ez[222] = to),
            (ez[223] = am),
            (ez[224] = ay),
            (ez[225] = af),
            (ez[226] = ti),
            (ez[227] = tb),
            (ez[228] = aj),
            (ez[229] = az),
            (ez[230] = aR),
            (ez[231] = e4),
            (ez[232] = ad),
            (ez[233] = t9),
            (ez[234] = eT))
          : (eT = ez[234]),
        ez[235] !== eI ||
        ez[236] !== ak ||
        ez[237] !== eW ||
        ez[238] !== a6 ||
        ez[239] !== tO ||
        ez[240] !== aD ||
        ez[241] !== a8 ||
        ez[242] !== t6 ||
        ez[243] !== a7 ||
        ez[244] !== aW ||
        ez[245] !== eA ||
        ez[246] !== eE ||
        ez[247] !== le ||
        ez[248] !== lt ||
        ez[249] !== la ||
        ez[250] !== eU ||
        ez[251] !== eC ||
        ez[252] !== eT
          ? ((eO = (0, l.jsx)(A.Y, {
              renderResultPaint: eA,
              populatedContentMarker: eE,
              spaceGridLayout: a7,
              searchFolderPreviewsActive: le,
              rowLayout: a8,
              showLeadingDivider: lt,
              emptyState: eI,
              reserveDisclosureSpace: tO,
              groupByActivityDate: ak,
              items: aD,
              supplementalItems: aW,
              shortcutsAfterFolders: t6,
              contentPending: la,
              additionalPagination: eU,
              onOpenItem: eW,
              renderContentItem: a6,
              renderSource: eC,
              notice: eT,
            })),
            (ez[235] = eI),
            (ez[236] = ak),
            (ez[237] = eW),
            (ez[238] = a6),
            (ez[239] = tO),
            (ez[240] = aD),
            (ez[241] = a8),
            (ez[242] = t6),
            (ez[243] = a7),
            (ez[244] = aW),
            (ez[245] = eA),
            (ez[246] = eE),
            (ez[247] = le),
            (ez[248] = lt),
            (ez[249] = la),
            (ez[250] = eU),
            (ez[251] = eC),
            (ez[252] = eT),
            (ez[253] = eO))
          : (eO = ez[253]))
      let ll = eO
      ez[254] !== aA || ez[255] !== aF || ez[256] !== e2 || ez[257] !== tk || ez[258] !== aY || ez[259] !== aq
        ? ((eM = aA
            ? (0, l.jsx)(t8, { trackHomeClick: e2, showGettingStartedDivider: "grid" === tk && (aY > 0 || aq > 0) })
            : aF &&
              (0, l.jsx)("div", {
                className: "pt-4 pb-8 empty:hidden",
                children: (0, l.jsx)(eN, { filter: "slides" }),
              })),
          (ez[254] = aA),
          (ez[255] = aF),
          (ez[256] = e2),
          (ez[257] = tk),
          (ez[258] = aY),
          (ez[259] = aq),
          (ez[260] = eM))
        : (eM = ez[260])
      let ln = eM
      ez[261] !== e4
        ? ((eD = (e) => {
            if (
              e.defaultPrevented ||
              e.altKey ||
              ("click" === e.type ? 0 !== e.button : 1 !== e.button) ||
              !(e.target instanceof Element)
            )
              return
            let t = e.target.closest("a[data-library-item-action][href]")
            null == t || !e.currentTarget.contains(t) || t.hasAttribute("download") || (0, eR.Uf)(e4, e4.get(eF.i))
          }),
          (ez[261] = e4),
          (ez[262] = eD))
        : (eD = ez[262])
      let lr = eD
      if (tj.search && e4.value.spaceHomeFolder) {
        let e
        ;(ez[263] !== tO || ez[264] !== a8 || ez[265] !== a9 || ez[266] !== a7 || ez[267] !== tk
          ? ((e =
              "grid" === tk
                ? (0, l.jsx)(I.oH, { layout: a7, square: !1 })
                : (0, l.jsx)(A.O, { layout: a8, showSource: a9, reserveDisclosureSpace: tO })),
            (ez[263] = tO),
            (ez[264] = a8),
            (ez[265] = a9),
            (ez[266] = a7),
            (ez[267] = tk),
            (ez[268] = e))
          : (e = ez[268]),
          (eL = e))
      }
      ;(ez[269] !== tj.search || ez[270] !== ll || ez[271] !== eL
        ? ((eG = tj.search ? (0, l.jsx)(ai, { loading: eL, children: ll }) : ll),
          (ez[269] = tj.search),
          (ez[270] = ll),
          (ez[271] = eL),
          (ez[272] = eG))
        : (eG = ez[272]),
        ez[273] !== tx || ez[274] !== e7
          ? ((eH = tx && null != e7 ? (0, l.jsx)("span", { hidden: !0, ref: e8 }) : null),
            (ez[273] = tx),
            (ez[274] = e7),
            (ez[275] = eH))
          : (eH = ez[275]),
        ez[276] !== aV || ez[277] !== ln || ez[278] !== a0 || ez[279] !== eG || ez[280] !== eH
          ? ((eV = (0, l.jsxs)(l.Fragment, { children: [ln, a0, eG, eH, aV] })),
            (ez[276] = aV),
            (ez[277] = ln),
            (ez[278] = a0),
            (ez[279] = eG),
            (ez[280] = eH),
            (ez[281] = eV))
          : (eV = ez[281]))
      let ls = eV
      if (aI || tw) {
        let e,
          t = aw ? "flex min-h-0 flex-1 flex-col" : "contents"
        ;(ez[282] !== ls || ez[283] !== lr || ez[284] !== t
          ? ((e = (0, l.jsx)("div", { className: t, onClick: lr, onAuxClick: lr, role: "presentation", children: ls })),
            (ez[282] = ls),
            (ez[283] = lr),
            (ez[284] = t),
            (ez[285] = e))
          : (e = ez[285]),
          (ls = e))
      }
      return (
        e9?.(),
        ez[286] !== ls || ez[287] !== tn || ez[288] !== tk
          ? ((eB = tn ? (0, l.jsx)(t0.A, { viewMode: tk, children: ls }) : ls),
            (ez[286] = ls),
            (ez[287] = tn),
            (ez[288] = tk),
            (ez[289] = eB))
          : (eB = ez[289]),
        eB
      )
    }
    function ae(e) {
      return !0 === e.partialResults
    }
    function at(e) {
      return "node" in e && "directory" === e.node.kind
    }
    function aa(e) {
      return e.partialResults
    }
    function al(e) {
      return (
        ("page" in e && "page" === (0, O.th)(e.page)) ||
        ("libraryPage" in e && "page" === (0, O.th)(e.libraryPage.node.page_metadata ?? {}))
      )
    }
    function an(e) {
      return !("node" in e && (0, x.kS)(e))
    }
    function ar(e) {
      return e.cursor ?? void 0
    }
    function as(e) {
      return "space" === e.kind
    }
    function ai(e) {
      let t,
        a,
        r,
        s,
        i = (0, n.c)(11),
        { children: c, loading: d } = e,
        u = (0, o.Ul)(j.fJ)
      i[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, l.jsx)(p.A, { id: "space.search.replacingResults", defaultMessage: "Searching" })), (i[0] = t))
        : (t = i[0])
      let h = t
      i[1] !== d || i[2] !== u
        ? ((a =
            null != d
              ? (0, l.jsxs)(l.Fragment, {
                  children: [
                    (0, l.jsx)("span", { className: "sr-only", role: "status", children: u && h }),
                    u && (0, l.jsx)("div", { className: "contents", "aria-hidden": !0, inert: !0, children: d }),
                  ],
                })
              : u &&
                (0, l.jsxs)("div", {
                  className: "flex justify-center py-12",
                  role: "status",
                  children: [(0, l.jsx)("span", { className: "sr-only", children: h }), (0, l.jsx)(y.y, {})],
                })),
          (i[1] = d),
          (i[2] = u),
          (i[3] = a))
        : (a = i[3])
      let g = u ? "hidden" : "contents"
      return (
        i[4] !== c || i[5] !== u || i[6] !== g
          ? ((r = (0, l.jsx)("div", { className: g, hidden: u, children: c })),
            (i[4] = c),
            (i[5] = u),
            (i[6] = g),
            (i[7] = r))
          : (r = i[7]),
        i[8] !== a || i[9] !== r
          ? ((s = (0, l.jsxs)(l.Fragment, { children: [a, r] })), (i[8] = a), (i[9] = r), (i[10] = s))
          : (s = i[10]),
        s
      )
    }
    function ao(e) {
      let t,
        a,
        r,
        s = (0, n.c)(21),
        { showGettingStarted: i, artifactView: c, trackHomeClick: d, emptyPaint: u } = e,
        p = (0, o.gh)(_.Qy),
        h = (0, o.Ul)(!!i && ed.Wz),
        g = (0, o.Ul)($.Q)
      if (h) return null
      if (p.value.deleted) {
        let e,
          t = g ? "trash" : "trash-files"
        return (
          s[0] !== u || s[1] !== t
            ? ((e = (0, l.jsx)(tX.nY, { titleMarker: u, view: t })), (s[0] = u), (s[1] = t), (s[2] = e))
            : (e = s[2]),
          e
        )
      }
      if (null != c && "favorites" === p.value.tab) {
        let e
        return (
          s[3] !== u
            ? ((e = (0, l.jsx)(tX.Tq, { view: "favorites", titleMarker: u })), (s[3] = u), (s[4] = e))
            : (e = s[4]),
          e
        )
      }
      if (null != c && "library:collection:shared-with-me" === p.value.directoryId) {
        let e,
          t = "all" === c ? "shared" : c
        return (
          s[5] !== u || s[6] !== t
            ? ((e = (0, l.jsx)(tX.Tq, { view: t, titleMarker: u })), (s[5] = u), (s[6] = t), (s[7] = e))
            : (e = s[7]),
          e
        )
      }
      if (null != p.value.directoryId) {
        let e
        if (p.value.spaceHomeFolder && "native" === (0, x.oh)(p.value.directoryId)) {
          let e
          return (s[8] !== u ? ((e = (0, l.jsx)(tX.A$, { titleMarker: u })), (s[8] = u), (s[9] = e)) : (e = s[9]), e)
        }
        return (
          s[10] !== u
            ? ((e = (0, l.jsx)(tX.nY, { titleMarker: u, view: "folder" })), (s[10] = u), (s[11] = e))
            : (e = s[11]),
          e
        )
      }
      return (
        s[12] !== d ? ((t = d && (0, l.jsx)(G.k, { milestone: "visible" })), (s[12] = d), (s[13] = t)) : (t = s[13]),
        s[14] !== c || s[15] !== u || s[16] !== p.value.tab
          ? ((a =
              null != c
                ? (0, l.jsx)(tX.Td, { view: c, titleMarker: u })
                : (0, l.jsx)(tX.nY, { titleMarker: u, view: "images" === p.value.tab ? "images" : "all" })),
            (s[14] = c),
            (s[15] = u),
            (s[16] = p.value.tab),
            (s[17] = a))
          : (a = s[17]),
        s[18] !== t || s[19] !== a
          ? ((r = (0, l.jsxs)(l.Fragment, { children: [t, a] })), (s[18] = t), (s[19] = a), (s[20] = r))
          : (r = s[20]),
        r
      )
    }
  },
  pka1(e, t, a) {
    var l = a("fo2r"),
      n = a("svjy"),
      r = a("OWtl"),
      s = a("MeSw"),
      i = a("hlkZ")
    let o = (0, l.i1)(r.u, ({ pageId: e, title: t, documentType: a }, { get: l }) => {
        let r = l(s.WL).includes(e),
          o = l(n.g),
          c = d(o, r, t)
        return (
          t?.trim() ||
            (c = r
              ? o.formatMessage(
                  {
                    id: "space.list.unpinUntitledPage.byDocumentType",
                    defaultMessage:
                      "{documentType, select, granola_presentation {Unpin untitled slide} granola_workbook {Unpin untitled sheet} other {Unpin untitled page}}",
                  },
                  { documentType: a ?? "page" },
                )
              : o.formatMessage(
                  {
                    id: "space.list.pinUntitledPage.byDocumentType",
                    defaultMessage:
                      "{documentType, select, granola_presentation {Pin untitled slide} granola_workbook {Pin untitled sheet} other {Pin untitled page}}",
                  },
                  { documentType: a ?? "page" },
                )),
          {
            pinned: r,
            pending: !1,
            label: c,
            indicatorLabel: o.formatMessage({ id: "space.home.pinnedPage", defaultMessage: "Pinned" }),
            toggle: (t) => (0, i.WZ)(t, e, !t.get(s.WL).includes(e)),
          }
        )
      }),
      c = (0, l.i1)(r.u, ({ spaceId: e, rootPageId: t, title: a }, { get: l }) => {
        let r = { spaceId: e, rootPageId: t },
          o = l(s.RK, r),
          c = l(n.g)
        return {
          pinned: o,
          pending: !1,
          label: d(c, o, a),
          indicatorLabel: c.formatMessage({ id: "space.home.pinnedPage", defaultMessage: "Pinned" }),
          toggle: (t) => (0, i.RW)(t, e, !t.get(s.RK, r)),
        }
      })
    function d(e, t, a) {
      return t
        ? e.formatMessage({ id: "codex.space.sidebar.unpinItem", defaultMessage: "Unpin {title}" }, { title: a ?? "" })
        : e.formatMessage({ id: "codex.space.sidebar.pinItem", defaultMessage: "Pin {title}" }, { title: a ?? "" })
    }
    a.d(t, {}, { K: c, v: o })
  },
  l7Ch(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      r = a("JyQW"),
      s = a("fo2r"),
      i = a("VsZQ"),
      o = a("bVeK"),
      c = a("pIbZ"),
      d = a("OWtl"),
      u = a("vcr8")
    a.d(
      t,
      {},
      {
        C: function (e) {
          let t,
            a,
            p,
            h,
            g,
            m = (0, n.c)(17),
            { href: f, saved: v } = e,
            y = (0, s.gh)(d.u),
            b = (0, i.A)()
          m[0] !== b || m[1] !== v
            ? ((t = v
                ? b.formatMessage({ id: "space.savedSearch.unpinView", defaultMessage: "Unpin this view" })
                : b.formatMessage({ id: "space.savedSearch.pinView", defaultMessage: "Pin this view" })),
              (m[0] = b),
              (m[1] = v),
              (m[2] = t))
            : (t = m[2])
          let x = t
          return (
            m[3] !== v
              ? ((a = v ? { 16: o.W7X, 20: o.PsC } : { 16: o.P0k, 20: o.Qut }), (m[3] = v), (m[4] = a))
              : (a = m[4]),
            m[5] !== f || m[6] !== v || m[7] !== y
              ? ((p = () => (0, u.Ml)(y, f, !v)), (m[5] = f), (m[6] = v), (m[7] = y), (m[8] = p))
              : (p = m[8]),
            m[9] !== x || m[10] !== v || m[11] !== a || m[12] !== p
              ? ((h = (0, l.jsx)(c.p, {
                  color: "secondary",
                  variant: "ghost",
                  uniform: !0,
                  "aria-label": x,
                  "aria-pressed": v,
                  icon: a,
                  onClick: p,
                })),
                (m[9] = x),
                (m[10] = v),
                (m[11] = a),
                (m[12] = p),
                (m[13] = h))
              : (h = m[13]),
            m[14] !== x || m[15] !== h
              ? ((g = (0, l.jsx)(r.m, { content: x, children: h })), (m[14] = x), (m[15] = h), (m[16] = g))
              : (g = m[16]),
            g
          )
        },
      },
    )
  },
  rIom(e, t, a) {
    var l = a("H5Qk"),
      n = a("wKT5"),
      r = a("jU86"),
      s = a("Q9li"),
      i = a("cGnG"),
      o = a("nJVl")
    let c = new Map(
      Object.entries({
        ...s.s,
        favorites: (0, l.zR)({ id: "library.tabs.favorites", defaultMessage: "Favorites" }),
        sites: i.Lt.sites,
        presentations: i.Lt.presentations,
        spreadsheets: i.Lt.spreadsheets,
      }),
    )
    a.d(
      t,
      {},
      {
        L: function (e, t) {
          let a = new URL(
            (0, r.SE)({
              ...e,
              categories: t ? [] : [...new Set(e.categories)].sort(),
              sources: t ? [] : [...e.sources].sort(),
            }),
            "https://chatgpt.com",
          )
          return (a.searchParams.set("tab", "library:collection:shared-with-me" === e.directoryId ? "all" : e.tab),
          t && a.searchParams.set("artifact", "sites"),
          1 === a.searchParams.size && "favorites" !== a.searchParams.get("tab"))
            ? null
            : (a.searchParams.sort(), a.pathname + a.search)
        },
        z: function (e, t) {
          if (null != t.customName) return t.customName
          let a = new URL(t.href, "https://chatgpt.com"),
            l = a.searchParams,
            r = l.get("tab"),
            s = "suggested"
          if (
            (a.pathname.startsWith("/space/d/") ? (s = "shared") : ("all" === r || "favorites" === r) && (s = "all"),
            null != t.name &&
              !(function (e, t, a, l) {
                let n = o.YO.find(({ key: e }) => e === t) ?? o.YO["0"],
                  r = e.formatMessage(n.message) + " \xb7 "
                if (!l.startsWith(r)) return !1
                let s = a.get("search"),
                  i = null == s ? "" : " \xb7 " + s
                if (!l.endsWith(i)) return !1
                let d = [a.get("tab"), a.get("artifact"), ...a.getAll("category"), ...a.getAll("source")].flatMap(
                  (t) => {
                    let a = null == t ? void 0 : c.get(t)
                    return null == a ? [] : [e.formatMessage(a)]
                  },
                )
                return 0 === d.length
                  ? null != s && l === r + s
                  : l
                      .slice(r.length, l.length - i.length)
                      .split(" \xb7 ")
                      .sort()
                      .join(" \xb7 ") === d.sort().join(" \xb7 ")
              })(e, s, l, t.name))
          )
            return t.name
          let i = l.get("artifact"),
            d = "sites" === i || i === n.fX ? [i] : l.getAll("category"),
            u = "favorites" === r ? "favorites" : s
          return (0, o.eL)(e, "suggested" === u ? null : u, d, l.getAll("source"), l.get("search") ?? "")
        },
      },
    )
  },
  HUbZ(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      r = a("cIap"),
      s = a("on57"),
      i = a("fo2r"),
      o = a("VsZQ"),
      c = a("Uokk"),
      d = a("MrQ5"),
      u = a("BrP7"),
      p = a("cGrE"),
      h = a("TCFx"),
      g = a("jU86"),
      m = a("e1xH")
    function f(e) {
      let { key: t, name: a } = e
      return (0, l.jsx)(
        d.ms.RadioItem,
        { value: t, children: (0, l.jsx)("span", { className: "font-normal", children: a }) },
        t,
      )
    }
    function v(e, t) {
      let a = null == e.value.directoryId ? null : (0, h.oh)(e.value.directoryId),
        n = "google_drive" === a,
        s = !(0, r.ZR)(a),
        i = (0, h.$n)(e.value.directoryId),
        o = i ? e.value.directoryId?.replace(/collection:shared-with-me$/u, "root") : e.value.directoryId,
        d = "all"
      i ? (d = "shared") : "recent" === e.value.tab && (d = "recent")
      let u = n
        ? t.formatMessage({ id: "space.googleDrive.tabs.label", defaultMessage: "Google Drive views" })
        : t.formatMessage({ id: "space.provider.tabs.label", defaultMessage: "Provider views" })
      return {
        label: u,
        selectedKey: d,
        views: [
          ...(s
            ? [
                {
                  key: "recent",
                  name: n
                    ? (0, l.jsx)(c.A, { id: "space.googleDrive.tabs.recent", defaultMessage: "Recent" })
                    : (0, l.jsx)(c.A, { id: "space.provider.tabs.recents", defaultMessage: "Recents" }),
                },
              ]
            : []),
          {
            key: "all",
            name: n
              ? (0, l.jsx)(c.A, { id: "space.googleDrive.tabs.myDrive", defaultMessage: "My Drive" })
              : (0, l.jsx)(c.A, { id: "space.provider.tabs.myItems", defaultMessage: "Your items" }),
          },
          ...(n
            ? [
                {
                  key: "shared",
                  name: (0, l.jsx)(c.A, {
                    id: "space.googleDrive.tabs.sharedWithMe",
                    defaultMessage: "Shared with me",
                  }),
                },
              ]
            : []),
        ],
        selectView: (t) => {
          ;(("recent" === t || "all" === t) && (0, p.np)(e, { category: t }),
            e.set(g.C6, void 0),
            (0, g.zl)(
              e,
              (0, g.SE)({
                ...e.value,
                directoryId: "shared" === t ? (o?.replace(/root$/u, "collection:shared-with-me") ?? null) : (o ?? null),
                tab: "recent" === t ? "recent" : "all",
                search: "",
                categories: [],
                sources: [],
              }),
            ))
        },
      }
    }
    a.d(
      t,
      {},
      {
        K: function () {
          let e,
            t,
            a,
            r = (0, n.c)(11),
            c = (0, i.gh)(g.Qy),
            d = (0, o.A)(),
            p = (0, i.Ul)(m.Vy)
          r[0] !== d || r[1] !== c ? ((e = v(c, d)), (r[0] = d), (r[1] = c), (r[2] = e)) : (e = r[2])
          let { label: h, selectedKey: f, views: y, selectView: b } = e
          return p && 1 === y.length
            ? null
            : (r[3] !== c.value.spaceHomeFolder
                ? ((t = (0, s.A)({ "max-sm:[&_button]:px-2": c.value.spaceHomeFolder })),
                  (r[3] = c.value.spaceHomeFolder),
                  (r[4] = t))
                : (t = r[4]),
              r[5] !== h || r[6] !== b || r[7] !== f || r[8] !== t || r[9] !== y
                ? ((a = (0, l.jsx)(u.t, {
                    variant: "browse",
                    className: t,
                    scrollable: !0,
                    ariaLabel: h,
                    selectedKey: f,
                    tabs: y,
                    onSelect: b,
                  })),
                  (r[5] = h),
                  (r[6] = b),
                  (r[7] = f),
                  (r[8] = t),
                  (r[9] = y),
                  (r[10] = a))
                : (a = r[10]),
              a)
        },
        y: function () {
          let e,
            t,
            a,
            r,
            s,
            c,
            u = (0, n.c)(13),
            p = (0, i.gh)(g.Qy),
            h = (0, o.A)()
          if (u[0] !== h || u[1] !== p) {
            let { label: l, selectedKey: n, views: i, selectView: o } = v(p, h)
            ;((e = d.ms.RadioGroup),
              (t = l),
              (a = n),
              (r = o),
              (s = i.map(f)),
              (u[0] = h),
              (u[1] = p),
              (u[2] = e),
              (u[3] = t),
              (u[4] = a),
              (u[5] = r),
              (u[6] = s))
          } else ((e = u[2]), (t = u[3]), (a = u[4]), (r = u[5]), (s = u[6]))
          return (
            u[7] !== e || u[8] !== t || u[9] !== a || u[10] !== r || u[11] !== s
              ? ((c = (0, l.jsx)(e, { "aria-label": t, value: a, onValueChange: r, children: s })),
                (u[7] = e),
                (u[8] = t),
                (u[9] = a),
                (u[10] = r),
                (u[11] = s),
                (u[12] = c))
              : (c = u[12]),
            c
          )
        },
      },
    )
  },
  IFrF(e, t, a) {
    var l = a("SZCv"),
      n = a.n(l),
      r = a("fo2r"),
      s = a("jU86"),
      i = a("ioFt"),
      o = a("oERU")
    let c = [
        { provider: "google_drive", href: i.UW },
        { provider: "imanage", href: "/space/d/external-imanage%3Aroot?tab=all" },
        { provider: "box", href: "/space/d/external-box%3Aroot?tab=recent" },
        { provider: "dropbox", href: "/space/d/external-dropbox%3Aroot?tab=recent" },
        { provider: "sharepoint", href: "/space/d/external-sharepoint%3Aroot?tab=all" },
        { provider: "onedrive", href: "/space/d/external-onedrive%3Aroot?tab=all" },
      ],
      d = (0, r.un)(
        s.oD,
        ({ get: e, scope: t }) => {
          let a = e(s.c0)
          if ("disabled" === a) return []
          if ("success" !== a) {
            let l = e(o.C)
            if (l?.accountId === t.value.accountId && l.userId === t.value.userId)
              return c.filter(({ provider: t }) => l.providers.includes(t) && e(s.m_, t))
            if ("pending" === a) return
          }
          return c.filter(({ provider: t }) => e(s.UI, t))
        },
        { isEqual: n() },
      )
    a.d(
      t,
      {},
      {
        aT: c,
        aq: d,
        jc: function (e) {
          return e.watch(({ get: t }) => {
            let { accountId: a, userId: l } = e.value
            if (null == l || "success" !== t(s.c0)) return
            let r = t(d)
            if (null == r) return
            let i = { accountId: a, userId: l, providers: r.map(({ provider: e }) => e) }
            n()(e.get(o.C), i) || e.set(o.C, i)
          })
        },
      },
    )
  },
  KczA(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      r = a("on57"),
      s = a("eiFJ"),
      i = a.n(s),
      o = a("AApV"),
      c = a("MeAu"),
      d = a("ygO2"),
      u = a("MrQ5"),
      p = a("bVeK"),
      h = a("BrP7"),
      g = a("nsuH"),
      m = a("HgLj")
    function f(e) {
      let { key: t } = e
      return "all" === t
    }
    a.d(
      t,
      {},
      {
        H: function (e) {
          let t,
            a,
            s,
            v,
            y,
            b,
            x,
            _,
            j,
            I,
            w,
            S,
            A,
            P = (0, n.c)(46),
            { tabs: k, spaceSwitcher: E, selectedKey: U, onSelect: C, onTabClick: T, onTabHover: O, ariaLabel: M } = e,
            [N, R] = (0, o.useState)(!1)
          P[0] !== O ? ((t = O && i()(O, 100)), (P[0] = O), (P[1] = t)) : (t = P[1])
          let F = t
          P[2] !== F ? ((a = F?.cancel.bind(F)), (P[2] = F), (P[3] = a)) : (a = P[3])
          let D = a
          ;(P[4] !== D ? ((s = () => D), (P[4] = D), (P[5] = s)) : (s = P[5]),
            P[6] !== D || P[7] !== N || P[8] !== U
              ? ((v = [D, N, U]), (P[6] = D), (P[7] = N), (P[8] = U), (P[9] = v))
              : (v = P[9]),
            (0, o.useLayoutEffect)(s, v),
            P[10] === Symbol.for("react.memo_cache_sentinel")
              ? ((y = { available: 0, needed: 0 }), (P[10] = y))
              : (y = P[10]))
          let L = (0, o.useRef)(y),
            G = (0, o.useRef)(null),
            H = (0, o.useRef)(null)
          P[11] !== C || P[12] !== U
            ? ((b = function (e, t) {
                let a = H.current?.closest("[data-app-shell-inline-page-header]")
                ;(e !== U && a && (a.scrollTop = 0), C(e, t))
              }),
              (P[11] = C),
              (P[12] = U),
              (P[13] = b))
            : (b = P[13])
          let V = b
          P[14] !== N
            ? ((x = function (e, t, a) {
                if (0 === t) return
                L.current[e] = t
                let { available: l, needed: n } = L.current
                if (l && n) {
                  let e = n > l
                  ;(e !== N &&
                    (a?.contains(document.activeElement) || a?.querySelector('[aria-expanded="true"]')) &&
                    (G.current = a),
                    R(e))
                }
              }),
              (P[14] = N),
              (P[15] = x))
            : (x = P[15])
          let B = x
          P[16] !== B
            ? ((_ = (e, t) => {
                let { contentRect: a } = e
                return B("available", a.width, t)
              }),
              (P[16] = B),
              (P[17] = _))
            : (_ = P[17])
          let z = (0, g.wY)(_)
          P[18] !== B
            ? ((j = (e, t) => {
                let { contentRect: a } = e
                return B("needed", a.width, t.parentElement)
              }),
              (P[18] = B),
              (P[19] = j))
            : (j = P[19])
          let Q = (0, g.wY)(j)
          if (
            (P[20] !== N
              ? ((I = () => {
                  ;(G.current
                    ?.querySelector(N ? '[aria-pressed="true"]' : '[aria-selected="true"]')
                    ?.focus({ preventScroll: !0 }),
                    (G.current = null))
                }),
                (w = [N]),
                (P[20] = N),
                (P[21] = I),
                (P[22] = w))
              : ((I = P[21]), (w = P[22])),
            (0, o.useLayoutEffect)(I, w),
            P[23] !== z ||
              P[24] !== M ||
              P[25] !== Q ||
              P[26] !== D ||
              P[27] !== N ||
              P[28] !== F ||
              P[29] !== T ||
              P[30] !== V ||
              P[31] !== U ||
              P[32] !== E ||
              P[33] !== k)
          ) {
            let e,
              t,
              a,
              n,
              s = k.findIndex(f),
              i = k.slice(s)
            P[35] !== U
              ? ((e = (e) => {
                  let { key: t } = e
                  return t === U
                }),
                (P[35] = U),
                (P[36] = e))
              : (e = P[36])
            let o = i.find(e)
            P[37] !== z ? ((t = (0, m.P)(z, H)), (P[37] = z), (P[38] = t)) : (t = P[38])
            let c = E && "min-w-0 flex-1"
            P[39] !== c ? ((a = (0, r.A)("relative overflow-clip", c)), (P[39] = c), (P[40] = a)) : (a = P[40])
            let g = N && "invisible absolute"
            ;(P[41] !== g ? ((n = (0, r.A)("w-max", g)), (P[41] = g), (P[42] = n)) : (n = P[42]),
              (S = (0, l.jsxs)("div", {
                ref: t,
                className: a,
                children: [
                  (0, l.jsx)("div", {
                    ref: Q,
                    inert: N,
                    "aria-hidden": N || void 0,
                    className: n,
                    children: (0, l.jsx)(h.t, {
                      variant: "browse",
                      ariaLabel: M,
                      tabs: k,
                      dividerBefore: i[1]?.key,
                      selectedKey: U,
                      onSelect: V,
                      onTabClick: T,
                      onTabHover: F,
                      onTabLeave: D,
                    }),
                  }),
                  N &&
                    (0, l.jsxs)("div", {
                      role: "group",
                      "aria-label": M,
                      className: "grid w-fit max-w-full auto-cols-auto grid-flow-col gap-1",
                      children: [
                        k.slice(0, s).map((e) => {
                          let { key: t, name: a } = e
                          return (0, l.jsx)(
                            d.$,
                            {
                              className: "min-w-0",
                              color: t === U ? "ghostActive" : "ghost",
                              focusRing: "inset",
                              size: "dialogAction",
                              "aria-pressed": t === U,
                              onClick: (e) => V(t, e.timeStamp),
                              children: (0, l.jsx)("span", { className: "truncate", children: a }),
                            },
                            t,
                          )
                        }),
                        (0, l.jsx)(u.Ab, {
                          align: "start",
                          contentWidth: "menu",
                          onOpenChange: D,
                          triggerButton: (0, l.jsxs)(d.$, {
                            className: "min-w-0",
                            color: o ? "ghostActive" : "ghost",
                            focusRing: "inset",
                            size: "dialogAction",
                            "aria-pressed": null != o,
                            children: [
                              (0, l.jsx)("span", { className: "truncate", children: (o ?? i[0]).name }),
                              (0, l.jsx)(p.Awc, {}),
                            ],
                          }),
                          children: (0, l.jsx)(u.ms.RadioGroup, {
                            value: U,
                            children: i.map((e) => {
                              let { key: t, name: a } = e
                              return (0, l.jsx)(
                                u.ms.RadioItem,
                                {
                                  value: t,
                                  onPointerEnter: () => F?.(t),
                                  onPointerLeave: D,
                                  onSelect: (e) => V(t, e.timeStamp),
                                  children: a,
                                },
                                t,
                              )
                            }),
                          }),
                        }),
                      ],
                    }),
                ],
              })),
              (P[23] = z),
              (P[24] = M),
              (P[25] = Q),
              (P[26] = D),
              (P[27] = N),
              (P[28] = F),
              (P[29] = T),
              (P[30] = V),
              (P[31] = U),
              (P[32] = E),
              (P[33] = k),
              (P[34] = S))
          } else S = P[34]
          let $ = S
          return (
            P[43] !== $ || P[44] !== E
              ? ((A = E
                  ? (0, l.jsxs)("div", { className: "flex items-center gap-2", children: [E, (0, l.jsx)(c.Ow, {}), $] })
                  : $),
                (P[43] = $),
                (P[44] = E),
                (P[45] = A))
              : (A = P[45]),
            A
          )
        },
      },
    )
  },
  dLrD(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      r = a("fo2r"),
      s = a("To5n"),
      i = a("SPnB"),
      o = a("Bbed"),
      c = a("nlNF"),
      d = a("OWtl"),
      u = a("ynMj")
    let p = (0, o._)(async () => (await a.e(111855).then(() => a("cTH9"))).SpaceSiteDetails, {
      fallback: (0, l.jsx)(u.V, {}),
      errorFallback: (0, l.jsx)(u.B, {}),
    })
    a.d(
      t,
      {},
      {
        M: function (e) {
          let t,
            a,
            o,
            u,
            h,
            g,
            m = (0, n.c)(21),
            { children: f, inlineCollection: v, href: y, onNavigate: b } = e,
            x = void 0 !== v && v,
            _ = (0, r.gh)(d.u),
            j = (0, s.zy)(),
            I = (0, s.Zp)()
          m[0] !== y || m[1] !== x || m[2] !== j.pathname || m[3] !== j.search
            ? ((o = new URL(y ?? j.pathname + j.search, "https://chatgpt.com")),
              (t = null),
              x
                ? (t = o.searchParams.get("site_path"))
                : o.pathname.startsWith("/space/sites/") && "/space/sites/" !== o.pathname && (t = o.pathname.slice(6)),
              (a = null == t ? null : (0, s.B6)("/sites/:projectId/*", t)),
              (m[0] = y),
              (m[1] = x),
              (m[2] = j.pathname),
              (m[3] = j.search),
              (m[4] = t),
              (m[5] = a),
              (m[6] = o))
            : ((t = m[4]), (a = m[5]), (o = m[6]))
          let w = a,
            S = x && null == w ? null : t
          m[7] !== x || m[8] !== j.state || m[9] !== I || m[10] !== b || m[11] !== _ || m[12] !== o
            ? ((u = (e, t) => {
                let a = "/sites/library" === e ? "/sites" : e,
                  l = j.state?.spaceSidebarSiteReturnLocation
                if (
                  !x &&
                  "/sites" === a &&
                  null != l &&
                  j.state?.spaceSidebarAccountId === _.get(i.chatGptAuthenticatedAccountId$)
                )
                  return void (0, c.nQ)(_, I, l)
                let n = new URLSearchParams(o.search)
                ;("sites" === n.get("view") && n.delete("view"),
                  x && ("/sites" === a ? n.delete("site_path") : n.set("site_path", a)))
                let r = `${x ? o.pathname : `/space${a}`}${n.size > 0 ? `?${n}` : ""}`
                null != b ? b(r, t) : I(r, { state: j.state, ...t })
              }),
              (m[7] = x),
              (m[8] = j.state),
              (m[9] = I),
              (m[10] = b),
              (m[11] = _),
              (m[12] = o),
              (m[13] = u))
            : (u = m[13])
          let A = u
          return (
            m[14] !== A || m[15] !== S
              ? ((h = null != S ? (0, l.jsx)(p, { path: S, onNavigate: A }) : null),
                (m[14] = A),
                (m[15] = S),
                (m[16] = h))
              : (h = m[16]),
            m[17] !== f || m[18] !== A || m[19] !== h
              ? ((g = f(A, h)), (m[17] = f), (m[18] = A), (m[19] = h), (m[20] = g))
              : (g = m[20]),
            g
          )
        },
      },
    )
  },
  eM3f(e, t, a) {
    a.a(e, async function (e, l) {
      try {
        var n = a("alUj"),
          r = a("niyd"),
          s = a("fo2r"),
          i = a("AApV"),
          o = a("To5n"),
          c = a("OHD8k"),
          d = a("jU86"),
          u = a("eMKR"),
          p = a("XmDk"),
          h = a("QoH2"),
          g = a("AoIz"),
          m = a("tSEg"),
          f = a("e1xH"),
          v = a("sSEJ"),
          y = a("hlkZ"),
          b = a("atZq"),
          x = a("Lowz"),
          _ = a("b684"),
          j = a("PlSX"),
          I = a("nJVl"),
          w = a("xt7w"),
          S = a("ReXg"),
          A = a("SCmN"),
          P = e([g, j, p])
        ;(([g, j, p] = P.then ? (await P)() : P),
          a.d(
            t,
            {},
            {
              SlateSpacePage: function (e) {
                let t,
                  a,
                  l,
                  P,
                  k,
                  E,
                  U,
                  C,
                  T = (0, r.c)(49),
                  {
                    embedded: O,
                    mainHome: M,
                    isActive: N,
                    isVisible: R,
                    navigation: F,
                    initialHref: D,
                    initialFolderReturnLocations: L,
                    onNavigate: G,
                    tabId: H,
                  } = e,
                  V = void 0 !== O && O,
                  B = void 0 !== M && M,
                  z = void 0 === N || N,
                  Q = void 0 === R || R,
                  $ = (0, s.gh)(m.GD),
                  Y = (0, i.useId)()
                ;(T[0] !== z || T[1] !== Q || T[2] !== B || T[3] !== $
                  ? ((t = () => {
                      if (B && z && Q)
                        return $.watch((e) => {
                          let { get: t } = e
                          if (null == t(A.jm)) return
                          let a = () => {
                            ;(0, A.Hh)($)
                          }
                          return (
                            a(),
                            window.addEventListener("online", a),
                            window.addEventListener("focus", a),
                            () => {
                              ;(window.removeEventListener("online", a), window.removeEventListener("focus", a))
                            }
                          )
                        })
                    }),
                    (a = [z, Q, B, $]),
                    (T[0] = z),
                    (T[1] = Q),
                    (T[2] = B),
                    (T[3] = $),
                    (T[4] = t),
                    (T[5] = a))
                  : ((t = T[4]), (a = T[5])),
                  (0, i.useEffect)(t, a))
                let q = (0, o.zy)(),
                  K = D ?? q.pathname + q.search,
                  W = new URL(K, "https://chatgpt.com"),
                  Z = (0, s.Ul)(!V && (0, _.V)(W)),
                  J = (0, s.Ul)(!V && (0, w.qw)(W)),
                  X = (0, s.Ul)(!!(!V && K.startsWith("/space/d/")) && f.Vy),
                  ee = (0, o.Zp)(),
                  { libraryFileId: et } = (0, o.g)(),
                  ea = q.state
                T[6] !== V || T[7] !== et || T[8] !== q.pathname || T[9] !== ea?.libraryPreview || T[10] !== ee
                  ? ((l =
                      !V && (0, S.z_)(q.pathname) && null != et && ea?.libraryPreview == null
                        ? (0, n.jsx)(g.LibraryFilePreview, {
                            libraryFileId: et,
                            onClose: () => void ee("/space", { replace: !0 }),
                          })
                        : void 0),
                    (T[6] = V),
                    (T[7] = et),
                    (T[8] = q.pathname),
                    (T[9] = ea?.libraryPreview),
                    (T[10] = ee),
                    (T[11] = l))
                  : (l = T[11])
                let el = l,
                  [en] = (0, i.useState)(K)
                if (V) {
                  let e, t, a, l
                  return (
                    T[12] !== L || T[13] !== B || T[14] !== Y || T[15] !== en
                      ? ((e = {
                          embedded: !0,
                          mainHome: B,
                          initialHref: en,
                          initialFolderReturnLocations: L,
                          visitId: Y,
                        }),
                        (T[12] = L),
                        (T[13] = B),
                        (T[14] = Y),
                        (T[15] = en),
                        (T[16] = e))
                      : (e = T[16]),
                    T[17] !== Q ? ((t = Q ? (0, n.jsx)(u.n, {}) : null), (T[17] = Q), (T[18] = t)) : (t = T[18]),
                    T[19] !== z || T[20] !== Q || T[21] !== F || T[22] !== G || T[23] !== $ || T[24] !== H
                      ? ((a = (0, n.jsx)(j.F, {
                          embedded: !0,
                          isActive: z,
                          isVisible: Q,
                          navigation: F,
                          onNavigate: G,
                          tabId: H,
                          routeScope: $,
                        })),
                        (T[19] = z),
                        (T[20] = Q),
                        (T[21] = F),
                        (T[22] = G),
                        (T[23] = $),
                        (T[24] = H),
                        (T[25] = a))
                      : (a = T[25]),
                    T[26] !== a || T[27] !== e || T[28] !== t
                      ? ((l = (0, n.jsx)(p.$, {
                          embedded: !0,
                          children: (0, n.jsxs)(s.Ui, { scope: d.vn, value: e, children: [t, a] }),
                        })),
                        (T[26] = a),
                        (T[27] = e),
                        (T[28] = t),
                        (T[29] = l))
                      : (l = T[29]),
                    l
                  )
                }
                let er = X && (0, I.OB)(W)
                return (
                  T[30] !== J || T[31] !== Z || T[32] !== er
                    ? ((P = !er && !Z && !J && (0, n.jsx)(c.G.HeaderLayout, { contentInset: "none", inline: !0 })),
                      (T[30] = J),
                      (T[31] = Z),
                      (T[32] = er),
                      (T[33] = P))
                    : (P = T[33]),
                  T[34] === Symbol.for("react.memo_cache_sentinel")
                    ? ((k = (0, n.jsx)(v.y, {})), (T[34] = k))
                    : (k = T[34]),
                  T[35] !== D || T[36] !== z || T[37] !== Q || T[38] !== q || T[39] !== B || T[40] !== F || T[41] !== $
                    ? ((E = (e) =>
                        (0, n.jsxs)(s.Ui, {
                          scope: d.vn,
                          value: { mainHome: B, initialHref: D, routeHref: q.pathname + q.search },
                          children: [
                            Q ? (0, n.jsx)(u.n, {}) : null,
                            (0, n.jsx)(j.F, {
                              isActive: z,
                              isVisible: Q,
                              routeScope: $,
                              navigation: F,
                              onOpenItem: (t, a) => {
                                let l = (0, S.rV)(t),
                                  n = $.get(h.Hb),
                                  r = n?.entry === t && (n.imageVersions?.length ?? 0) > 1
                                if (null != l && !r && (0, x.D)($, t)) return void $.set(h.Hb, null)
                                let s = {
                                  ...q,
                                  state: {
                                    ...q.state,
                                    sidebarArea: "space",
                                    spaceSidebarAccountId: $.get(y.DO) ?? void 0,
                                  },
                                }
                                e(t, a, s, r && $.get(b.kJ) ? void 0 : l)
                              },
                            }),
                          ],
                        })),
                      (T[35] = D),
                      (T[36] = z),
                      (T[37] = Q),
                      (T[38] = q),
                      (T[39] = B),
                      (T[40] = F),
                      (T[41] = $),
                      (T[42] = E))
                    : (E = T[42]),
                  T[43] !== el || T[44] !== E
                    ? ((U = (0, n.jsx)(p.$, { routePreview: el, children: E })), (T[43] = el), (T[44] = E), (T[45] = U))
                    : (U = T[45]),
                  T[46] !== U || T[47] !== P
                    ? ((C = (0, n.jsxs)(n.Fragment, { children: [P, k, U] })), (T[46] = U), (T[47] = P), (T[48] = C))
                    : (C = T[48]),
                  C
                )
              },
            },
          ),
          l())
      } catch (e) {
        l(e)
      }
    })
  },
  CJ4l(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      r = a("fo2r"),
      s = a("VsZQ"),
      i = a("Uokk"),
      o = a("BrP7"),
      c = a("jU86")
    a.d(
      t,
      {},
      {
        i: function () {
          let e,
            t,
            a,
            d,
            u,
            p,
            h,
            g = (0, n.c)(14),
            m = (0, r.gh)(c.Qy),
            f = (0, s.A)()
          g[0] !== f
            ? ((e = f.formatMessage({ id: "space.slides.tabs.label", defaultMessage: "Slide collections" })),
              (g[0] = f),
              (g[1] = e))
            : (e = g[1])
          let v = m.value.slidesCollection ?? "all"
          return (
            g[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = { key: "all", name: (0, l.jsx)(i.A, { id: "space.slides.tabs.all", defaultMessage: "All" }) }),
                (g[2] = t))
              : (t = g[2]),
            g[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((a = {
                  key: "pinned",
                  name: (0, l.jsx)(i.A, { id: "space.slides.tabs.pinned", defaultMessage: "Pinned" }),
                }),
                (g[3] = a))
              : (a = g[3]),
            g[4] === Symbol.for("react.memo_cache_sentinel")
              ? ((d = {
                  key: "owned",
                  name: (0, l.jsx)(i.A, { id: "space.slides.tabs.owned", defaultMessage: "Yours" }),
                }),
                (g[4] = d))
              : (d = g[4]),
            g[5] !== m.value.slidesIncludeShared
              ? ((u = [
                  t,
                  a,
                  d,
                  ...(m.value.slidesIncludeShared
                    ? [
                        {
                          key: "shared",
                          name: (0, l.jsx)(i.A, { id: "space.slides.tabs.shared", defaultMessage: "Shared with you" }),
                        },
                      ]
                    : []),
                ]),
                (g[5] = m.value.slidesIncludeShared),
                (g[6] = u))
              : (u = g[6]),
            g[7] !== m
              ? ((p = (e) => (0, c.zl)(m, (0, c.SE)({ ...m.value, slidesCollection: e, search: "" }))),
                (g[7] = m),
                (g[8] = p))
              : (p = g[8]),
            g[9] !== e || g[10] !== v || g[11] !== u || g[12] !== p
              ? ((h = (0, l.jsx)(o.t, {
                  variant: "browse",
                  scrollable: !0,
                  ariaLabel: e,
                  selectedKey: v,
                  tabs: u,
                  onSelect: p,
                })),
                (g[9] = e),
                (g[10] = v),
                (g[11] = u),
                (g[12] = p),
                (g[13] = h))
              : (h = g[13]),
            h
          )
        },
      },
    )
  },
  Waus(e, t, a) {
    a.d(
      t,
      {},
      {
        D: function (e) {
          return "/space" === e.basePath && null == e.directoryId && !e.deleted && null != e.slidesCollection
        },
      },
    )
  },
  iw2R(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      r = a("on57"),
      s = a("zkPp")
    a.d(
      t,
      {},
      {
        A: function (e) {
          let t,
            a,
            i = (0, n.c)(5),
            { viewMode: o, children: c } = e,
            d = "list" === o && "[--padding-row-cell-x:calc(var(--spacing)*3)]"
          return (
            i[0] !== d ? ((t = (0, r.A)("contents", d)), (i[0] = d), (i[1] = t)) : (t = i[1]),
            i[2] !== c || i[3] !== t
              ? ((a = (0, l.jsx)(s.eb, { className: t, density: "preview", children: c })),
                (i[2] = c),
                (i[3] = t),
                (i[4] = a))
              : (a = i[4]),
            a
          )
        },
      },
    )
  },
  GeyJ(e, t, a) {
    var l = a("RqCy"),
      n = a("SkLA"),
      r = a("ahQQ"),
      s = a("pyOZ"),
      i = a("I8SU")
    let o = (0, l.Es)(r.vn, (e) => e.signal$(null, !1)),
      c = (0, l.Ee)(r.vn, (e, { get: t }) =>
        e.derived$(null, () => (!t(o) && t(s.aJ) && !0 === t(n.aJ) ? t(i.spaceIntroductionIdentity$)?.key : void 0)),
      )
    a.d(t, {}, { W: o, a: c })
  },
  Pr1E(e, t, a) {
    var l = a("RqCy"),
      n = a("OWtl"),
      r = a("eGPX"),
      s = a("V8uZ")
    let i = (0, l.Es)(n.u, (e) => e.signal$(null, null)),
      o = { duration: 150, easing: `cubic-bezier(${s.Wu.join(",")})` },
      c = [
        { opacity: 0, transform: "translateY(calc(var(--spacing) * 2))" },
        { opacity: 1, transform: "none" },
      ],
      d = [
        { opacity: 0, transform: "translateY(calc(var(--spacing) * 4))" },
        { opacity: 1, transform: "none" },
      ]
    a.d(
      t,
      {},
      {
        H: function (e, t, a, l) {
          if (!a || a.closest('[data-active-section="false"]')) return
          let n = e.get(i)
          if (null == n) return
          if (null == t || (null != n.key && n.key !== t) || e.get(r.x)) return void e.resolve(i).set(null)
          let s = null == n.key ? { ...n, key: t } : n
          ;(s !== n && e.resolve(i).set(s), "heading" === l && (a.dataset.spaceEntry = ""))
          let u = a.ownerDocument.timeline?.currentTime,
            p =
              "number" == typeof u && (null == s.start || u - s.start < o.duration)
                ? (function (e, t, { from: a, color: l, fontWeight: n }) {
                    if ("heading" === t) {
                      let t = e.querySelector("h1")
                      return t ? [t.animate(d, o)] : []
                    }
                    let r = [],
                      s = e.querySelector("[data-space-home-label]")
                    if (s) {
                      r.push(s.animate([{ color: l, fontWeight: n }, {}], o))
                      let e = s.getBoundingClientRect()
                      if (e.width > 0) {
                        let t = a.left - e.left + (a.width - e.width) / 2,
                          l = a.top - e.top + (a.height - e.height) / 2,
                          n = `translate(${t}px, ${l}px) scale(${a.width / e.width})`
                        r.push(s.animate([{ transform: n }, { transform: "none" }], o))
                      }
                    }
                    for (let t of e.querySelectorAll("nav > :not(:first-child)")) r.push(t.animate(c, o))
                    return r
                  })(a, l, s)
                : []
          return (
            (function (e, t, a) {
              for (let e of a) t.pending.add(e)
              let l = (e) => {
                for (let a of t.pending) a.startTime !== e && (a.startTime = e)
                t.pending.clear()
              }
              null != t.start
                ? l(t.start)
                : a[0]?.ready.then(
                    ({ startTime: a }) => {
                      e.get(i) === t && "number" == typeof a && (e.resolve(i).set({ ...t, start: a }), l(a))
                    },
                    () => void 0,
                  )
            })(e, s, p),
            () => {
              for (let e of p) (s.pending.delete(e), e.cancel())
              delete a.dataset.spaceEntry
            }
          )
        },
        f: function (e, t) {
          if (!t || t.closest('[data-active-section="false"]')) return
          let a = e.resolve(i)
          return (
            a.set(null),
            () => {
              let e = t.getBoundingClientRect()
              if (e.width > 0) {
                let { color: l, fontWeight: n } = getComputedStyle(t)
                a.set({ from: e, color: l, fontWeight: n, pending: new Set() })
              }
            }
          )
        },
      },
    )
  },
  MbY3(e, t, a) {
    var l = a("alUj"),
      n = a("Uokk"),
      r = a("ggnR"),
      s = a("cGnG")
    let i = { key: "spaces", name: (0, l.jsx)(n.A, { id: "space.home.spacesTab", defaultMessage: "Spaces" }) },
      o = { key: "suggested", name: (0, l.jsx)(n.A, { id: "libraryNext.tabs.suggested", defaultMessage: "Suggested" }) }
    a.d(
      t,
      {},
      {
        DS: i,
        jX: function ({ showPages: e, showDashboards: t, showImages: a, showSites: i }) {
          let o = (e) => ({ key: e, name: (0, l.jsx)(n.A, { ...s.Lt[e] }) })
          return [
            ...(e ? [o("pages")] : []),
            o("presentations"),
            o("spreadsheets"),
            ...(t ? [{ key: "page-type", name: (0, l.jsx)(n.A, { ...r.Z4 }) }] : []),
            ...(a ? [o("images")] : []),
            ...(i ? [o("sites")] : []),
          ]
        },
        ri: o,
      },
    )
  },
  SCmN(e, t, a) {
    var l = a("QBk8"),
      n = a("fo2r"),
      r = a("SPnB"),
      s = a("pio6"),
      i = a("g2p6"),
      o = a("e1xH"),
      c = a("yGJW"),
      d = a("OWtl"),
      u = a("WFY2"),
      p = a("kpIY"),
      h = a("Nwp9")
    a("OHD8")
    var g = a("hlkZ"),
      m = a("v5SL"),
      f = a("nndI")
    let v = "space-welcome-dismissal-v1",
      y = (0, h.m3)(v, {}),
      b = (0, n.bD)(d.u, (e) => !1),
      x = (0, n.vP)(d.u, () => null),
      _ = (0, n.un)(d.u, ({ get: e }) => {
        let t = e(g.DO),
          a = e(r.chatGptAuthenticatedUserId$)
        return null != t && null != a && t === e(i.Sk) ? { accountId: t, userId: a, key: JSON.stringify([t, a]) } : null
      }),
      j = (0, n.i1)(d.u, (e, { get: t }) => {
        let a = t(_)
        return null != a && t(f.ax)[a.key] === e
      })
    ;((0, n.bD)(d.u, (e) => !1), (0, n.bD)(d.u, (e) => "unknown"))
    let I = (0, n.i1)(d.u, (e, { get: t }) => {
      let a = t(x)
      return (
        t(o.pagesEnabled$) &&
        a?.awaitingPaint === !0 &&
        !t(m.i2, a.identityKey) &&
        a.pageId === e &&
        a.identityKey === t(_)?.key
      )
    })
    async function w(e) {
      if (!e.get(o.pagesEnabled$)) return
      let t = e.get(_)
      if (null == t || e.get(m.i2, t.key) || "pending" !== e.get(y)[t.key] || e.get(b, t.key)) return
      let a = (0, g.hI)(e, t.accountId, t.userId)
      e.set(b, t.key, !0)
      try {
        if (
          (await (0, s.hs)(e, "oai/apps/hasOpenedSpaceWelcome", !1, a.signal),
          a.signal.throwIfAborted(),
          "pending" !== e.get(y)[t.key])
        )
          return
        ;((0, p.EG)(v, { entries: { [t.key]: { value: "saved" } } }), await e.query.snapshot(i.s6).invalidate())
      } catch {
        a.signal.aborted || u.v.warning("Failed to save Space welcome dismissal")
      } finally {
        ;(a.stop(), e.set(b, t.key, !1))
      }
    }
    a.d(
      t,
      {},
      {
        AR: j,
        As: I,
        Hh: w,
        MT: function (e, t) {
          let a = e.get(x)
          if (a?.pageId !== t || !e.get(o.pagesEnabled$)) return
          let n = e.get(_)
          null == n ||
            a.identityKey !== n.key ||
            e.get(m.i2, n.key) ||
            ((0, c.yy)(e, l.CodexSpacesOnboarding, {
              action: l.CodexSpacesOnboardingAction.CODEX_SPACES_ONBOARDING_ACTION_WELCOME_PAGE_OPENED,
              item: l.CodexSpacesOnboardingItem.CODEX_SPACES_ONBOARDING_ITEM_WELCOME,
              pageId: t,
            }),
            (0, p.EG)(v, { entries: { [n.key]: { value: "pending" } } }),
            e.set(x, null),
            w(e))
        },
        jm: _,
      },
    )
  },
  ynMj(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      r = a("Uokk"),
      s = a("FrrB"),
      i = a("RNul")
    a.d(
      t,
      {},
      {
        B: function () {
          let e,
            t = (0, n.c)(1)
          return (
            t[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, l.jsx)(s.A, {
                  layout: "page",
                  title: (0, l.jsx)(r.A, {
                    id: "codex.space.libraryAsset.loadError",
                    defaultMessage: "Unable to load items",
                  }),
                })),
                (t[0] = e))
              : (e = t[0]),
            e
          )
        },
        V: function () {
          let e,
            t = (0, n.c)(1)
          return (
            t[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, l.jsx)("div", {
                  className: "flex min-h-96 items-center justify-center",
                  children: (0, l.jsx)(i.y, {}),
                })),
                (t[0] = e))
              : (e = t[0]),
            e
          )
        },
      },
    )
  },
  Rlv5(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      r = a("fo2r"),
      s = a("ARUL"),
      i = a("nKwv")
    a.d(
      t,
      {},
      {
        D: function (e) {
          let t,
            a = (0, n.c)(6),
            { href: o, visit: c, state: d, isCurrent: u } = e,
            p = (0, r.Ul)(s.h1)
          return (
            a[0] !== p || a[1] !== o || a[2] !== u || a[3] !== d || a[4] !== c
              ? ((t =
                  null != p && (null == p.visit || p.visit === c) && p.targetHref === (0, s.gK)(o)
                    ? (0, l.jsx)(i.W, { state: d, onPaint: p.finish, isCurrent: u })
                    : null),
                (a[0] = p),
                (a[1] = o),
                (a[2] = u),
                (a[3] = d),
                (a[4] = c),
                (a[5] = t))
              : (t = a[5]),
            t
          )
        },
      },
    )
  },
  f67h(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      r = a("fo2r"),
      s = a("dJBt"),
      i = a("lJyx")
    a.d(
      t,
      {},
      {
        k: function (e) {
          let t,
            a = (0, n.c)(3),
            { milestone: o } = e,
            c = (0, r.Ul)(i.a)
          return (
            a[0] !== c || a[1] !== o
              ? ((t =
                  null == c
                    ? null
                    : (0, l.jsx)(s.X, { requireVisibleAtPaint: !0, paintIdentity: c, onPaint: () => c.paint(o) })),
                (a[0] = c),
                (a[1] = o),
                (a[2] = t))
              : (t = a[2]),
            t
          )
        },
      },
    )
  },
  CYRu(e, t, a) {
    var l = a("fo2r"),
      n = a("mNPx"),
      r = a("yGJW"),
      s = a("GaA7"),
      i = a("OWtl"),
      o = a("WFY2")
    let c = (0, l.vP)(i.u, () => []),
      d = (0, l.SZ)(
        i.u,
        () => null,
        ({ get: e, set: t }) => {
          let a = s.appServices?.pageCreationIntents
          if (null == a) return void t([])
          let l = !0,
            i = a.subscribe((e) => {
              l && t(e)
            })
          return (
            Promise.resolve(i).catch((a) => {
              l && ((0, n.ZD)(e(r.YV), "pages.native.creation-intents.load", a), t(null))
            }),
            () => {
              ;((l = !1), i[Symbol.dispose]())
            }
          )
        },
      )
    a.d(
      t,
      {},
      {
        DX: async function (e, t, a) {
          if (s.appServices?.pageCreationIntents == null) throw Error("native_page_creation_storage_unavailable")
          await s.appServices.pageCreationIntents.update({
            kind: "resolve-parent",
            accountId: e.accountId,
            userId: e.userId,
            localPageId: e.localPageId,
            localParentId: t,
            serverParentId: a,
          })
        },
        Fp: async function (e) {
          let t = s.appServices?.pageCreationIntents
          if (null != t) return t.claim({ accountId: e.accountId, userId: e.userId, localPageId: e.localPageId })
        },
        J7: async function (e, t, a) {
          if (s.appServices?.pageCreationIntents == null) throw Error("native_page_creation_storage_unavailable")
          await s.appServices?.pageCreationIntents.update({
            kind: t,
            accountId: e.accountId,
            userId: e.userId,
            localPageId: e.localPageId,
            updateIds: a,
          })
        },
        Oy: async function (e) {
          if (s.appServices?.pageCreationIntents == null) throw Error("native_page_creation_storage_unavailable")
          await s.appServices?.pageCreationIntents.update({ kind: "save", entry: e })
        },
        Q_: d,
        Ru: async function (e, t) {
          if (s.appServices?.pageCreationIntents == null) throw Error("native_page_creation_storage_unavailable")
          await s.appServices?.pageCreationIntents.update({
            kind: "progress",
            accountId: e.accountId,
            userId: e.userId,
            localPageId: e.localPageId,
            progress: t,
          })
        },
        Uv: async function (e) {
          if ("string" == typeof e.initialUpdate) return e.initialUpdate
          if (s.appServices?.pageCreationIntents?.readInitialUpdate == null)
            throw Error("native_page_creation_storage_unavailable")
          return s.appServices?.pageCreationIntents.readInitialUpdate({
            accountId: e.accountId,
            userId: e.userId,
            localPageId: e.localPageId,
          })
        },
        m: async function (e) {
          try {
            if (s.appServices?.pageCreationIntents == null) return !1
            return (
              await s.appServices?.pageCreationIntents.update({
                kind: "forget",
                accountId: e.accountId,
                userId: e.userId,
                localPageId: e.localPageId,
              }),
              !0
            )
          } catch (e) {
            return (
              o.v.warning("Could not remove completed Page creation intent", { safe: {}, sensitive: { error: e } }),
              !1
            )
          }
        },
        qI: function (e, t) {
          let a = { ...t }
          return (
            e.set(c, (e) => [...e, a]),
            () => {
              e.set(c, (e) => e.filter((e) => e !== a))
            }
          )
        },
        s7: c,
        u9: async function (e) {
          let t = await s.appServices?.pageCreationIntents?.list()
          return t?.find((t) => t.accountId === e.accountId && t.userId === e.userId && t.localPageId === e.localPageId)
        },
      },
    )
  },
  sSEJ(e, t, a) {
    var l = a("niyd"),
      n = a("SZCv"),
      r = a.n(n),
      s = a("fo2r"),
      i = a("AApV"),
      o = a("SPnB"),
      c = a("rpnz"),
      d = a("mNPx"),
      u = a("e1xH"),
      p = a("hlkZ"),
      h = a("yGJW"),
      g = a("OWtl"),
      m = a("OMIV"),
      f = a("CYRu")
    let v = (0, s.un)(g.u, ({ get: e }) => null != e(m.M9) && !e(m.RS) && "loading" !== e(u.GU))
    a.d(
      t,
      {},
      {
        y: function () {
          let e,
            t,
            n = (0, l.c)(3),
            u = (0, s.gh)(g.u)
          return (
            n[0] !== u
              ? ((e = () =>
                  (function (e) {
                    let t = !0,
                      l = new Map(),
                      n = !1,
                      s = !1,
                      i = (e) => JSON.stringify([e.accountId, e.userId, e.localPageId])
                    function u(e, a) {
                      let n = i(e),
                        s = l.get(n)
                      clearTimeout(s?.timer)
                      let o = r()(s?.entry, a) ? (s?.attempts ?? 0) + 1 : 1,
                        c = { entry: a, attempts: o, ready: !1 }
                      ;(l.set(n, c),
                        (c.timer = setTimeout(
                          () => {
                            t && l.get(n) === c && ((c.ready = !0), g())
                          },
                          Math.min(3e4, 1e3 * 2 ** Math.min(o - 1, 5)),
                        )))
                    }
                    function g() {
                      ;((n = !0),
                        s ||
                          ((s = !0),
                          (async () => {
                            for (; t && n;)
                              ((n = !1),
                                await (async function () {
                                  let n = e.get(p.DO),
                                    s = e.get(o.chatGptAuthenticatedUserId$),
                                    g = e.get(f.Q_)
                                  if (null == n || null == s || null == g) return
                                  let m = e.get(c.Sq, n),
                                    y = e.get(f.s7),
                                    b = e.get(v),
                                    x = new Set(g.map(i))
                                  for (let e of l.keys()) x.has(e) || (clearTimeout(l.get(e)?.timer), l.delete(e))
                                  let _ = g.filter(
                                    (e) =>
                                      e.accountId === n &&
                                      e.userId === s &&
                                      !y.some(
                                        (t) => t.accountId === n && t.userId === s && t.localPageId === e.localPageId,
                                      ) &&
                                      (l.get(i(e))?.ready === !0 || !r()(l.get(i(e))?.entry, e)) &&
                                      (e.progress?.serverPageId != null || e.progress?.outcome === "rejected" || b) &&
                                      !m.some((t) => t.localPageId === e.localPageId && t.native?.userId === s),
                                  )
                                  0 !== _.length &&
                                    (await Promise.all([
                                      a.e(593475),
                                      a.e(61422),
                                      a.e(548464),
                                      a.e(666723),
                                      a.e(139067),
                                      a.e(430031),
                                      a.e(333164),
                                      a.e(68876),
                                      a.e(302450),
                                      a.e(284412),
                                      a.e(694843),
                                      a.e(752175),
                                      a.e(637754),
                                      a.e(83317),
                                      a.e(504515),
                                      a.e(440401),
                                      a.e(851268),
                                    ])
                                      .then(() => a("LWSA"))
                                      .then(async ({ startNativePageCreation: a }) => {
                                        if (t && e.get(p.DO) === n && e.get(o.chatGptAuthenticatedUserId$) === s)
                                          for (let r of _) {
                                            let c,
                                              g,
                                              m = r
                                            try {
                                              if (((c = await (0, f.Fp)(m)), void 0 !== c && null == c)) continue
                                              let e = await (0, f.u9)(m)
                                              if (null == e) {
                                                c?.[Symbol.dispose]()
                                                continue
                                              }
                                              ;((m = e), (g = await (0, f.Uv)(m)))
                                            } catch (a) {
                                              ;(u(r, m),
                                                c?.[Symbol.dispose](),
                                                t &&
                                                  e.get(p.DO) === n &&
                                                  e.get(o.chatGptAuthenticatedUserId$) === s &&
                                                  (0, d.ZD)(e.get(h.YV), "pages.native.creation.recover", a))
                                              continue
                                            }
                                            if (!t || e.get(p.DO) !== n || e.get(o.chatGptAuthenticatedUserId$) !== s)
                                              return void c?.[Symbol.dispose]()
                                            if (
                                              !e
                                                .get(f.Q_)
                                                ?.some(
                                                  (e) =>
                                                    e.localPageId === m.localPageId &&
                                                    e.accountId === n &&
                                                    e.userId === s,
                                                ) ||
                                              (m.progress?.serverPageId == null &&
                                                m.progress?.outcome !== "rejected" &&
                                                !e.get(v))
                                            ) {
                                              c?.[Symbol.dispose]()
                                              continue
                                            }
                                            try {
                                              ;(a(
                                                e,
                                                n,
                                                m.documentType,
                                                m.parentPageId,
                                                void 0,
                                                void 0,
                                                { ...m, initialUpdate: g },
                                                void 0,
                                                void 0,
                                                c ?? void 0,
                                              ).completion.catch(() => void 0),
                                                clearTimeout(l.get(i(m))?.timer),
                                                l.delete(i(m)))
                                            } catch (t) {
                                              ;(u(r, m),
                                                c?.[Symbol.dispose](),
                                                (0, d.ZD)(e.get(h.YV), "pages.native.creation.recover", t))
                                            }
                                          }
                                      }))
                                })())
                          })()
                            .catch((t) => {
                              ;(0, d.ZD)(e.get(h.YV), "pages.native.creation.recover", t)
                            })
                            .finally(() => {
                              ;((s = !1), t && n && g())
                            })))
                    }
                    let m = e.watch(({ get: e }) => {
                      let t = e(p.DO)
                      ;(e(o.chatGptAuthenticatedUserId$), e(f.Q_), e(f.s7), e(v), null != t && e(c.Sq, t), g())
                    })
                    return () => {
                      for (let e of ((t = !1), l.values())) clearTimeout(e.timer)
                      m()
                    }
                  })(u)),
                (t = [u]),
                (n[0] = u),
                (n[1] = e),
                (n[2] = t))
              : ((e = n[1]), (t = n[2])),
            (0, i.useEffect)(e, t),
            null
          )
        },
      },
    )
  },
  iyTF(e, t, a) {
    a.d(t, { TM: () => I, i8: () => _, JF: () => j })
    var l = a("fo2r"),
      n = a("TNqT"),
      r = a("OWtl"),
      s = a("OMIV"),
      i = a("SPnB"),
      o = a("NRR1"),
      c = a("e1xH"),
      d = a("JYRT"),
      u = a("zgGI"),
      p = a("rvFo"),
      h = a("VDGE"),
      g = a("ASxG"),
      m = a("L6k2")
    let f = g.Ikc({
        width: g.aig().int().positive().max(65535),
        height: g.aig().int().positive().max(65535),
        blurhash: g.YjP().max(166),
        blurhashAlpha: g.YjP().max(166).optional(),
        presentation: g.L5J().transform(m.dA).optional(),
      }),
      v = g.YjP().regex(/^[a-f0-9]{64}$/),
      y = g
        .Ikc({
          id: g.YjP().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
          title: g.YjP().trim().min(1),
          thumbnailUrl: g.YjP(),
          thumbnailMetadata: f.optional().catch(void 0),
          publisher: g.euz("openai"),
          revision: v,
          source: g.Ikc({
            format: g.euz("presentation-protobuf"),
            url: g.YjP(),
            byteLength: g.aig().int().positive().max(0x6400000),
            sha256: v,
          }),
        })
        .refine((e) => {
          let t = `https://persistent.oaistatic.com/space-presentation-templates/${e.id}/${e.revision}`
          return e.thumbnailUrl === `${t}/cover.png` && e.source.url === `${t}/presentation.pb`
        }, "Template URLs must identify the same immutable revision"),
      b = g.Ikc({
        schemaVersion: g.euz(1),
        templates: g
          .YOg(y)
          .refine((e) => new Set(e.map(({ id: e }) => e)).size === e.length, "Template IDs must be unique"),
      }),
      x = (0, l.RD)(r.u, ({ get: e }) => {
        let t = e(i.chatGptAuthenticatedAccountId$),
          a = e(i.o8),
          l = e(d.X, "1122994996")
        return {
          queryKey: ["default-presentation-templates", t, a, l?.value],
          enabled: e(c.pagesEnabled$) && !e(s.RS) && null != t && null != a && e(o.DO) === t,
          gcTime: 0,
          staleTime: p.D.FIVE_MINUTES,
          retry: !1,
          queryFn: () =>
            (function (e) {
              let t = b.safeParse(e)
              if (!t.success) throw Error("Default presentation catalog unavailable")
              return t.data.templates
            })(l?.value),
        }
      }),
      _ = (0, l.un)(r.u, ({ get: e }) => (e(s.JW, "2419050919") ? e(x) : e(n.R)))
    async function j(e) {
      e.get(s.JW, "2419050919")
        ? await (async function (e) {
            ;(await e.get(s.M9)?.refreshValuesAsync(), await e.query.invalidate(x))
          })(e)
        : await e.get(n.R).refetch()
    }
    function I(e, t, a) {
      return "source" in t
        ? (async function (e, t, a) {
            let l = e.get(i.chatGptAuthenticatedAccountId$),
              n = e.get(i.o8)
            if (null == l || null == n || e.get(o.DO) !== l) throw Error("Template account unavailable")
            let r = (0, o.hI)(e, l, void 0, void 0, n),
              s = AbortSignal.any([a, r.signal])
            try {
              if ((s.throwIfAborted(), t.source.byteLength > 0x6400000)) throw Error("Template exceeds download limit")
              let e = await h._n.getInstance().fetch(t.source.url, { signal: s })
              if (!e.ok) throw Error("Default presentation template unavailable")
              let a = await (0, u.A)(e, t.source.byteLength, s)
              if (a.size !== t.source.byteLength) throw Error("Template length mismatch")
              let l = await a.arrayBuffer(),
                n = await crypto.subtle.digest("SHA-256", l),
                r = Array.from(new Uint8Array(n), (e) => e.toString(16).padStart(2, "0")).join("")
              if ((s.throwIfAborted(), r !== t.source.sha256)) throw Error("Template integrity mismatch")
              return new Uint8Array(l)
            } catch (t) {
              throw (s.aborted || e.query.invalidate(x), t)
            } finally {
              r.stop()
            }
          })(e, t, a)
        : (0, n.G)(e, t, a)
    }
  },
  jfk2(e, t, a) {
    var l = a("RqCy"),
      n = a("SZCv"),
      r = a.n(n),
      s = a("fo2r"),
      i = a("SPnB"),
      o = a("Kwur"),
      c = a("OWtl"),
      d = a("caug"),
      u = a("rvFo"),
      p = a("NRR1"),
      h = a("hlkZ")
    let g = (0, s.i1)(
        c.u,
        (e, { get: t }) => {
          if (null == e) return null
          let { viewMode: a, ...l } = e,
            n = t(h.m4, l.pageId)
          return {
            ...l,
            documentType: l.documentType ?? n?.document_type,
            namespace: n?.namespace,
            symbol: l.symbol ?? n?.symbol,
            imagePreview: "grid" === a ? n?.image_preview : void 0,
            updatedAt: "grid" === a ? n?.updated_at : void 0,
          }
        },
        { isEqual: r() },
      ),
      m = (0, l.T1)(c.u, ({ accountId: e, userId: t }, { scope: a }) =>
        (0, d.M)({
          key: (e) => e,
          maxBatchSize: 10,
          watchIdentity: () => (0, p.hI)(a, e, t),
          fetcher: async (t, a) =>
            new Map(
              (
                await o.Request.safePost("/pages/metadata/batch", {
                  requestBody: { page_ids: t },
                  additionalHeaders: { "ChatGPT-Account-ID": e },
                  signal: a,
                  retry: !1,
                })
              ).items.flatMap((e) => ("available" === e.status ? [[e.page_id, e.metadata]] : [])),
            ),
        }),
      ),
      f = (0, l.vU)(c.u, (e, { get: t }) => {
        let a = t(p.DO),
          l = t(i.chatGptAuthenticatedUserId$),
          n = null == a || null == l ? null : t(m, { accountId: a, userId: l })
        return {
          enabled: null != e && null != n,
          queryKey: ["space", "search-page-attribution", a, l, e],
          staleTime: u.D.THIRTY_SECONDS,
          refetchOnWindowFocus: !1,
          retry: !1,
          queryFn: ({ signal: t }) =>
            null == e || null == n ? Promise.resolve(null) : n.fetch({ target: e, signal: t }),
        }
      })
    a.d(
      t,
      {},
      {
        $m: f,
        JT: function ({ payload: e, title: t }, a) {
          return "space_page" === e.kind
            ? {
                pageId: e.page_id,
                title: t.trim(),
                documentType: e.document_type,
                defaultIconName: e.default_symbol?.value,
                symbol: e.symbol,
                viewMode: a,
              }
            : null
        },
        rZ: g,
      },
    )
  },
  JtEZ(e, t, a) {
    var l = a("SZCv"),
      n = a.n(l),
      r = a("fo2r"),
      s = a("ASxG"),
      i = a("Kktf"),
      o = a("C9uP"),
      c = a("sjCL"),
      d = a("YF6h"),
      u = a("tSEg"),
      p = a("kpIY"),
      h = a("Nwp9"),
      g = a("Iq2T")
    let m = "spaces-workspace-chat-selections-v1",
      f = s
        .g1P(
          s.YjP(),
          s
            .Ikc({ ownerClientThreadId: s.YjP(), selection: o.D.nullable() })
            .or(
              s
                .Ikc({ ownerClientThreadId: s.YjP(), ownerSelected: s.zMY(), recentChats: s.YOg(o.D.nullable()) })
                .transform(({ ownerClientThreadId: e, ownerSelected: t, recentChats: a }) => ({
                  ownerClientThreadId: e,
                  selection: t ? null : (a[0] ?? null),
                })),
            )
            .nullable()
            .catch(null),
        )
        .catch({}),
      v = (0, h.m3)(m, {}, { coerceStoredValue: (e) => f.parse(e) }),
      y = (0, r.un)(
        u.GD,
        ({ get: e }) => {
          let t = e(g.qe)
          if (null != t.conversationId) return { kind: "local", conversationId: t.conversationId, hostId: t.hostId }
          let a = e(g.OM)
          if (null != a && e(c.Oh, a)) {
            let t = e(d.d5, a)
            return null == t.conversationId
              ? null
              : { kind: "chatgpt", conversationId: e(i.jS, t.conversationId) ?? t.conversationId }
          }
          return { kind: "local-draft", clientThreadId: t.clientThreadId, hostId: t.hostId }
        },
        { isEqual: n() },
      ),
      b = (0, r.un)(
        u.GD,
        ({ get: e }) => {
          let t = e(y)
          if (t?.kind === "local") return t
          let a = e(g.OM)
          if (t?.kind !== "chatgpt" || null == a) return null
          let l = e(i.jS, t.conversationId)
          return null == l ? null : { kind: "chatgpt", conversationId: l, title: e(d.d5, a).title ?? "" }
        },
        { isEqual: n() },
      ),
      x = (0, r.un)(
        u.GD,
        ({ get: e }) => {
          let t = e(g.qe),
            a = e(v)[t.accountKey],
            l = a?.selection ?? null
          return a?.ownerClientThreadId !== t.clientThreadId || (0, o.p)(e(b), l) ? null : l
        },
        { isEqual: n() },
      ),
      _ = (0, r.i1)(
        u.GD,
        (e, { get: t, scope: a }) => (a.value.persistentWorkspace?.key !== "/space" || null == t(x)) && t(c.Oh, e),
      ),
      j = (0, r.un)(
        u.GD,
        ({ get: e }) => {
          let t = e(x)
          return t?.kind === "chatgpt" ? { kind: "chatgpt", conversationId: t.conversationId } : (t ?? e(y))
        },
        { isEqual: n() },
      )
    a.d(
      t,
      {},
      {
        $g: x,
        Dh: _,
        I4: y,
        KK: j,
        TC: function (e) {
          let t = (0, g.Lm)(e)
          null != t &&
            ((0, p.EG)(m, {
              entries: { [t.accountKey]: { value: { ownerClientThreadId: t.clientThreadId, selection: null } } },
              maxEntries: 500,
            }),
            e.set(v, (0, p.TB)(m, {})))
        },
        XL: b,
      },
    )
  },
  TNqT(e, t, a) {
    var l = a("i5fo"),
      n = a("fo2r"),
      r = a("HJEB"),
      s = a("ldD6"),
      i = a("ASxG"),
      o = a("OiCI"),
      c = a("SPnB"),
      d = a("Kwur"),
      u = a("WzdM"),
      p = a("OWtl"),
      h = a("zgGI"),
      g = a("rvFo"),
      m = a("VDGE"),
      f = a("ygu7"),
      v = a("EEop")
    let y = "artifact-template-",
      b = i.Ikc({
        schemaVersion: i.euz(1),
        kind: i.euz("presentation"),
        nativePresentation: i.Ikc({ schemaVersion: i.euz(1), reference: i.YjP() }),
      }),
      x = (0, n.RD)(p.u, ({ get: e, scope: t }) => {
        let a = e(o.tT),
          n = e(c.o8)
        return {
          queryKey: ["native-presentation-templates", a, n],
          enabled: null != a && null != n,
          staleTime: g.D.FIVE_MINUTES,
          retry: !1,
          queryFn: async ({ signal: e }) => {
            _(t, a, n, e)
            let { plugin_id: i } = await t.query.fetch(f.b4, {
              appId: "connector_openai_default_templates",
              productContext: "chatgpt",
            })
            if ((_(t, a, n, e), null == i)) return []
            let { plugin: o } = await t.queryClient.fetchQuery((0, v.K0)(a, i, e, "chatgpt"))
            _(t, a, n, e)
            let { id: c, version: d } = o.release
            return "ENABLED" !== o.status ||
              null != o.disabled_reason ||
              null == c ||
              null == d ||
              !(0, s.D)(d) ||
              0 > (0, s.r)(d, "0.1.2")
              ? []
              : (o.release.skills ?? []).flatMap((e) => {
                  let t = e.interface?.icon_large_url
                  return e.name.startsWith(y) && "presentation" === (0, l.Ru)(e.description) && t
                    ? [
                        {
                          id: e.name.slice(y.length),
                          title: e.interface?.display_name || (0, r.l)(e.name.slice(y.length)),
                          thumbnail: t,
                          pluginId: i,
                          releaseId: c,
                          skillName: e.name,
                          skillId: e.plugin_release_skill_id,
                        },
                      ]
                    : []
                })
          },
        }
      })
    function _(e, t, a, l) {
      if ((l.throwIfAborted(), null == t || null == a || e.get(o.tT) !== t || e.get(c.o8) !== a))
        throw Error("Template account changed")
    }
    a.d(
      t,
      {},
      {
        G: async function (e, t, l) {
          let n = e.get(o.tT),
            r = e.get(c.o8)
          if (null == n || null == r) throw Error("Template account unavailable")
          let s = await e.queryClient.fetchQuery({
            queryKey: ["plugins", "skill-download", n, r, t.skillId],
            staleTime: g.D.ONE_MINUTE,
            retry: !1,
            queryFn: () =>
              d.Request.safeGet("/ps/plugins/{plugin_id}/skills/{skill_name}", {
                parameters: {
                  path: { plugin_id: t.pluginId, skill_name: t.skillName },
                  query: { includeDownloadUrls: !0 },
                },
                additionalHeaders: { ...(0, u.Ac)("chatgpt"), "ChatGPT-Account-Id": n },
                signal: l,
                expectedErrorStatuses: [401, 403, 404],
              }),
          })
          if ((_(e, n, r, l), s.plugin_release_id !== t.releaseId || s.plugin_release_skill_id !== t.skillId))
            throw (e.query.invalidate(x), Error("Template release changed"))
          if ("ENABLED" !== s.status || null == s.skill_bundle_download_url) throw Error("Template unavailable")
          let i = await m._n.getInstance().fetch(s.skill_bundle_download_url, { signal: l }),
            p = await (0, h.A)(i, 0x6400000, l),
            f = await (0, h.A)(new Response(p.stream().pipeThrough(new DecompressionStream("gzip"))), 0x6400000, l),
            { parseTar: v } = await a.e(13996).then(() => a("zXE4")),
            y = v(await f.arrayBuffer(), { filter: (e) => "file" === e.type }),
            j = y.find((e) => "artifact-template.json" === e.name)
          if (null == j || j.size > 65536) throw Error("Native template manifest unavailable")
          let { nativePresentation: I } = b.parse(JSON.parse(j.text)),
            w = y.find((e) => e.name === I.reference)?.data
          if ((_(e, n, r, l), !w?.byteLength)) throw Error("Native template unavailable")
          return Uint8Array.from(w)
        },
        R: x,
      },
    )
  },
  ctsb(e, t, a) {
    let l = (0, a("xvF4").a)({
      name: "person-2-light-12",
      canvas: {
        width: 12,
        height: 12,
        viewBox: "0 0 12 12",
        frame: { x: 0, y: 0, width: 12, height: 12 },
        inkBounds: { x: 0.313232, y: 1.369141, width: 11.344803, height: 8.909668 },
        visualBounds: { x: 0.313232, y: 1.369141, width: 11.344803, height: 8.909668 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 0.313232, y: 1.369141, width: 11.344803, height: 8.909668 },
        center: { x: 5.985634, y: 5.823975 },
        insets: { top: 1.369141, right: 0.341965, bottom: 1.721191, left: 0.313232 },
        anchors: { frame: { x: 6, y: 6 }, ink: { x: 5.985634, y: 5.823975 }, foreground: { x: 5.985634, y: 5.823975 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M4.021875 6.440625c1.95 0.009375 3.553125 1.5 3.7125 3.403125 0.01875 0.225-0.140625 0.4125-0.365625 0.43125-0.215625 0.01875-0.4125-0.140625-0.43125-0.365625-0.13125-1.490625-1.3875-2.6625-2.915625-2.6625-1.528125 0-2.784375 1.171875-2.90625 2.6625-0.01875 0.225-0.215625 0.384375-0.440625 0.365625-0.215625-0.01875-0.375-0.20625-0.35625-0.43125 0.159375-1.903125 1.7625-3.403125 3.703125-3.403125z" fill="currentColor"/> <path d="M8.49375 6.478125c1.659375 0 3.01875 1.265625 3.159375 2.8875 0.01875 0.225-0.140625 0.4125-0.35625 0.43125-0.225 0.01875-0.421875-0.140625-0.440625-0.365625-0.103125-1.209375-1.115625-2.15625-2.3625-2.15625-0.065625 0-0.13125 0-0.1875 0.009375-0.225 0.01875-0.421875-0.15-0.43125-0.365625-0.01875-0.225 0.140625-0.4125 0.35625-0.43125 0.09375-0.009375 0.178125-0.009375 0.2625-0.009375z" fill="currentColor"/> <path d="M4.021875 1.36875c1.171875 0 2.11875 0.946875 2.11875 2.11875 0 1.1625-0.946875 2.109375-2.11875 2.109375-1.1625 0-2.109375-0.946875-2.109375-2.109375 0-1.171875 0.946875-2.11875 2.109375-2.11875zM4.021875 2.165625c-0.721875 0-1.3125 0.590625-1.3125 1.321875 0 0.721875 0.590625 1.3125 1.3125 1.3125 0.73125 0 1.321875-0.590625 1.321875-1.3125 0-0.73125-0.590625-1.321875-1.321875-1.321875z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M9.01875 1.809375c1.003125 0 1.828125 0.825 1.828125 1.828125 0 1.0125-0.825 1.828125-1.828125 1.828125-1.0125 0-1.828125-0.815625-1.828125-1.828125 0-1.003125 0.815625-1.828125 1.828125-1.828125zM9.01875 2.615625c-0.571875 0-1.03125 0.459375-1.03125 1.021875 0 0.571875 0.459375 1.03125 1.03125 1.03125 0.5625 0 1.021875-0.459375 1.021875-1.03125 0-0.5625-0.459375-1.021875-1.021875-1.021875z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { B: l })
  },
}
//# sourceMappingURL=163511.02aa897dab.js.map
