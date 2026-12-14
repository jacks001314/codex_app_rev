export const __rspack_esm_ids = [937025]
export const __webpack_modules__ = {
  nOSG(e, t) {
    t.A = {
      InlineCodePane: "InlineCodePane-EYx4bd",
      inlineCodePane: "InlineCodePane-EYx4bd",
      SourceFallback: "SourceFallback-pkw6RK",
      sourceFallback: "SourceFallback-pkw6RK",
      ViewerContent: "ViewerContent-Cg8AgN",
      viewerContent: "ViewerContent-Cg8AgN",
      Comment: "Comment-dh5VVn",
      comment: "Comment-dh5VVn",
      Viewer: "Viewer-ALA646",
      viewer: "Viewer-ALA646",
      Scrollport: "Scrollport-kY3Nlm",
      scrollport: "Scrollport-kY3Nlm",
    }
  },
  OuPJ(e, t, n) {
    let r = {
      document: ["document", "google-docs"],
      presentation: ["presentation", "google-slides"],
      spreadsheet: ["spreadsheet", "google-sheets"],
      site: ["site"],
    }
    function l(e) {
      return r[e]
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
          let n = l(t),
            r = new Set()
          return e
            .filter(({ template: e, enabled: t }) => !(!t || !n.includes(e.type) || r.has(e.id)) && (r.add(e.id), !0))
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
          return Object.entries(r).find((t) => t[1].some((t) => t === e))?.[0] ?? null
        },
        qt: l,
      },
    )
  },
  NvrT(e, t, n) {
    n.d(t, { R: () => A, Z: () => S })
    var r = n("alUj"),
      l = n("niyd"),
      a = n("on57"),
      i = n("fo2r"),
      o = n("AApV"),
      s = n("VsZQ"),
      c = n("Vc45"),
      d = n("OWtl"),
      u = n("MZ1a"),
      f = n("Hjmv"),
      h = n("TPBT")
    let m = (0, n("Bbed")._)(async () => (await n.e(270393).then(() => n("VfBj"))).FileInfoPanel)
    var p = n("Uokk"),
      g = n("H5Qk"),
      v = n("SPnB"),
      y = n("LhhH"),
      x = n("ygO2"),
      b = n("RNul"),
      w = n("ibLK"),
      _ = n("lM9l")
    function I(e) {
      let t,
        n,
        a,
        o,
        f,
        h,
        m,
        g,
        v,
        y = (0, l.c)(40),
        { history: _ } = e,
        I = (0, i.gh)(d.u),
        S = (0, s.A)(),
        A = (0, w.U)("(max-width: 767px)"),
        F = _.versions
      if (y[0] !== _ || y[1] !== S || y[2] !== A || y[3] !== I || y[4] !== F) {
        let e,
          l,
          i =
            null == F
              ? []
              : (function (e) {
                  let t = []
                  for (let n of e) {
                    let e = new Date(n.version_created_at ?? n.file_upload_time)
                    e.setHours(0, 0, 0, 0)
                    let r = t.at(-1)
                    r?.dayStart === e.getTime() ? r.versions.push(n) : t.push({ dayStart: e.getTime(), versions: [n] })
                  }
                  return t
                })(F),
          s = _.isRestoring
        ;(y[10] !== S
          ? ((e = S.formatMessage({
              id: "chatgptFilePreview.versionHistory.close",
              defaultMessage: "Close version history",
            })),
            (y[10] = S),
            (y[11] = e))
          : (e = y[11]),
          y[12] === Symbol.for("react.memo_cache_sentinel")
            ? ((l = (0, r.jsx)(p.A, {
                id: "chatgptFilePreview.versionHistory.title",
                defaultMessage: "Version history",
              })),
              (y[12] = l))
            : (l = y[12]),
          y[13] !== _.close || y[14] !== _.isRestoring || y[15] !== e
            ? ((f = (0, r.jsx)(u.xx, { closeDisabled: s, closeLabel: e, title: l, onClose: _.close })),
              (y[13] = _.close),
              (y[14] = _.isRestoring),
              (y[15] = e),
              (y[16] = f))
            : (f = y[16]),
          (t = "min-h-0 flex-1 overflow-y-auto px-3 py-4"),
          y[17] !== _.isPending
            ? ((n = _.isPending
                ? (0, r.jsxs)("div", {
                    className: "flex h-20 items-center justify-center",
                    role: "status",
                    children: [
                      (0, r.jsx)(b.y, {}),
                      (0, r.jsx)("span", {
                        className: "sr-only",
                        children: (0, r.jsx)(p.A, {
                          id: "chatgptFilePreview.versionHistory.loading",
                          defaultMessage: "Loading version history\u2026",
                        }),
                      }),
                    ],
                  })
                : null),
              (y[17] = _.isPending),
              (y[18] = n))
            : (n = y[18]),
          y[19] !== F?.length
            ? ((a =
                F?.length === 0
                  ? (0, r.jsx)("p", {
                      className: "text-sm text-tertiary",
                      children: (0, r.jsx)(p.A, {
                        id: "chatgptFilePreview.versionHistory.empty",
                        defaultMessage: "No saved versions",
                      }),
                    })
                  : null),
              (y[19] = F?.length),
              (y[20] = a))
            : (a = y[20]),
          (o =
            i.length > 0
              ? (0, r.jsx)("div", {
                  className: "flex flex-col gap-6",
                  children: i.map((e) =>
                    (0, r.jsxs)(
                      "section",
                      {
                        children: [
                          (0, r.jsx)("h3", {
                            className: "mb-3 px-1 text-sm font-medium text-tertiary",
                            children: (0, r.jsx)(C, { dayStart: e.dayStart }),
                          }),
                          (0, r.jsx)("ol", {
                            children: e.versions.map((t, n) =>
                              (0, r.jsx)(
                                E,
                                {
                                  isLast: n === e.versions.length - 1,
                                  isRestoring: _.isRestoring,
                                  isSelected: t === _.selectedVersion,
                                  version: t,
                                  onSelect: () => {
                                    ;(_.select(t), A && I.set(c.y$, _.ownerId, j))
                                  },
                                },
                                t.version_number,
                              ),
                            ),
                          }),
                        ],
                      },
                      e.dayStart,
                    ),
                  ),
                })
              : null),
          (y[0] = _),
          (y[1] = S),
          (y[2] = A),
          (y[3] = I),
          (y[4] = F),
          (y[5] = t),
          (y[6] = n),
          (y[7] = a),
          (y[8] = o),
          (y[9] = f))
      } else ((t = y[5]), (n = y[6]), (a = y[7]), (o = y[8]), (f = y[9]))
      return (
        y[21] !== _.isError || y[22] !== _.isFetching || y[23] !== _.refetch
          ? ((h = _.isError
              ? (0, r.jsxs)("div", {
                  className: "flex items-center justify-between gap-3 py-2 text-sm text-tertiary",
                  children: [
                    (0, r.jsx)(p.A, {
                      id: "chatgptFilePreview.versionHistory.loadFailed",
                      defaultMessage: "Couldn\u2019t load version history",
                    }),
                    (0, r.jsx)(x.$, {
                      color: "secondary",
                      size: "compact",
                      loading: _.isFetching,
                      onClick: _.refetch,
                      children: (0, r.jsx)(p.A, {
                        id: "chatgptFilePreview.versionHistory.retry",
                        defaultMessage: "Retry",
                      }),
                    }),
                  ],
                })
              : null),
            (y[21] = _.isError),
            (y[22] = _.isFetching),
            (y[23] = _.refetch),
            (y[24] = h))
          : (h = y[24]),
        y[25] !== _.fetchNextPage || y[26] !== _.hasNextPage || y[27] !== _.isError || y[28] !== _.isFetchingNextPage
          ? ((m =
              !_.isError && _.hasNextPage
                ? (0, r.jsx)(x.$, {
                    color: "secondary",
                    loading: _.isFetchingNextPage,
                    size: "compact",
                    onClick: _.fetchNextPage,
                    children: (0, r.jsx)(p.A, {
                      id: "chatgptFilePreview.versionHistory.showMore",
                      defaultMessage: "Show more",
                    }),
                  })
                : null),
            (y[25] = _.fetchNextPage),
            (y[26] = _.hasNextPage),
            (y[27] = _.isError),
            (y[28] = _.isFetchingNextPage),
            (y[29] = m))
          : (m = y[29]),
        y[30] !== t || y[31] !== n || y[32] !== a || y[33] !== o || y[34] !== h || y[35] !== m
          ? ((g = (0, r.jsxs)("div", { className: t, children: [n, a, o, h, m] })),
            (y[30] = t),
            (y[31] = n),
            (y[32] = a),
            (y[33] = o),
            (y[34] = h),
            (y[35] = m),
            (y[36] = g))
          : (g = y[36]),
        y[37] !== f || y[38] !== g
          ? ((v = (0, r.jsxs)(r.Fragment, { children: [f, g] })), (y[37] = f), (y[38] = g), (y[39] = v))
          : (v = y[39]),
        v
      )
    }
    function j() {
      return { accessory: "version-history", phase: "preview" }
    }
    function E(e) {
      let t,
        n,
        c,
        d,
        u,
        f,
        h,
        m,
        x,
        b,
        w,
        I,
        j,
        E,
        C = (0, l.c)(47),
        { isLast: S, isRestoring: A, isSelected: F, version: T, onSelect: N } = e,
        k = (0, s.A)(),
        R = (0, i.Ul)(v.Kw),
        P = (0, o.useId)(),
        M = T.version_provenance?.action ?? (0 === T.version_number ? "create" : "edit"),
        H = T.version_provenance?.actor === "agent",
        O = T.version_provenance?.actor_id?.trim(),
        L = !H && null != O && null != R && O !== R
      if (H) {
        let e
        ;(C[0] !== k
          ? ((e = k.formatMessage({ id: "chatgptFilePreview.versionHistory.chatgpt", defaultMessage: "ChatGPT" })),
            (C[0] = k),
            (C[1] = e))
          : (e = C[1]),
          (t = e))
      } else if (L) {
        let e
        ;(C[2] !== k
          ? ((e = k.formatMessage({
              id: "chatgptFilePreview.versionHistory.collaborator",
              defaultMessage: "Collaborator",
            })),
            (C[2] = k),
            (C[3] = e))
          : (e = C[3]),
          (t = e))
      }
      C[4] !== T.version_provenance?.reason
        ? ((n = T.version_provenance?.reason?.trim()), (C[4] = T.version_provenance?.reason), (C[5] = n))
        : (n = C[5])
      let U = n,
        $ = T.version_created_at ?? T.file_upload_time
      if (T.is_current) {
        let e
        ;(C[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, r.jsx)(p.A, {
              id: "chatgptFilePreview.versionHistory.currentVersion",
              defaultMessage: "Current version",
            })),
            (C[6] = e))
          : (e = C[6]),
          (c = e))
      } else if (U) c = U
      else {
        let e
        ;(C[7] !== M
          ? ((e = (0, r.jsx)(p.A, {
              id: "chatgptFilePreview.versionHistory.versionKind",
              defaultMessage: "{action, select, create {Created} restore {Restored} other {Edited}}",
              values: { action: M },
            })),
            (C[7] = M),
            (C[8] = e))
          : (e = C[8]),
          (c = e))
      }
      C[9] !== S
        ? ((d = S
            ? null
            : (0, r.jsx)("span", {
                "aria-hidden": "true",
                className: "pointer-events-none absolute start-1 top-6 -bottom-2 flex w-1.5 justify-center",
                children: (0, r.jsx)("span", { className: "w-px bg-border" }),
              })),
          (C[9] = S),
          (C[10] = d))
        : (d = C[10])
      let D = T.is_current ? "bg-text" : "bg-text-tertiary"
      ;(C[11] !== D
        ? ((u = (0, a.A)("pointer-events-none absolute start-1 top-3.5 size-1.5 rounded-full", D)),
          (C[11] = D),
          (C[12] = u))
        : (u = C[12]),
        C[13] !== u
          ? ((f = (0, r.jsx)("span", { "aria-hidden": "true", className: u })), (C[13] = u), (C[14] = f))
          : (f = C[14]))
      let G = F ? "page" : void 0,
        q = null == t ? `${P}-time ${P}-description` : `${P}-time ${P}-description ${P}-actor`
      C[15] !== k || C[16] !== T.version_number
        ? ((h = k.formatMessage(
            { id: "chatgptFilePreview.versionHistory.version", defaultMessage: "Version {version}" },
            { version: T.version_number },
          )),
          (C[15] = k),
          (C[16] = T.version_number),
          (C[17] = h))
        : (h = C[17])
      let z = F ? "bg-primary-soft-active" : "hover:bg-secondary-ghost-hover focus-within:bg-secondary-ghost-hover"
      C[18] !== z
        ? ((m = (0, a.A)(
            "w-full cursor-interaction rounded-xl p-2 text-start focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-default",
            z,
          )),
          (C[18] = z),
          (C[19] = m))
        : (m = C[19])
      let V = `${P}-time`
      ;(C[20] !== $
        ? ((x = (0, r.jsx)(g.XU, { value: $, hour: "numeric", minute: "2-digit" })), (C[20] = $), (C[21] = x))
        : (x = C[21]),
        C[22] !== V || C[23] !== x || C[24] !== $
          ? ((b = (0, r.jsx)("time", {
              id: V,
              className: "block text-sm leading-5 text-tertiary",
              dateTime: $,
              children: x,
            })),
            (C[22] = V),
            (C[23] = x),
            (C[24] = $),
            (C[25] = b))
          : (b = C[25]))
      let B = `${P}-description`
      return (
        C[26] !== B || C[27] !== c
          ? ((w = (0, r.jsx)("span", { id: B, className: "mt-1 block text-sm leading-5 text-default", children: c })),
            (C[26] = B),
            (C[27] = c),
            (C[28] = w))
          : (w = C[28]),
        C[29] !== t || C[30] !== P || C[31] !== H
          ? ((I =
              null == t
                ? null
                : (0, r.jsxs)("span", {
                    id: `${P}-actor`,
                    className: "mt-1 flex items-center gap-1.5 text-xs leading-4 text-tertiary",
                    children: [
                      H
                        ? (0, r.jsx)(_.A, { "aria-hidden": !0, className: "size-3.5 shrink-0" })
                        : (0, r.jsx)(y.e, { alt: "", colorKey: t, name: t, size: "inline", src: null }),
                      (0, r.jsx)("span", { className: "truncate", children: t }),
                    ],
                  })),
            (C[29] = t),
            (C[30] = P),
            (C[31] = H),
            (C[32] = I))
          : (I = C[32]),
        C[33] !== A ||
        C[34] !== N ||
        C[35] !== m ||
        C[36] !== b ||
        C[37] !== w ||
        C[38] !== I ||
        C[39] !== G ||
        C[40] !== q ||
        C[41] !== h
          ? ((j = (0, r.jsxs)("button", {
              type: "button",
              "aria-current": G,
              "aria-describedby": q,
              "aria-label": h,
              className: m,
              disabled: A,
              onClick: N,
              children: [b, w, I],
            })),
            (C[33] = A),
            (C[34] = N),
            (C[35] = m),
            (C[36] = b),
            (C[37] = w),
            (C[38] = I),
            (C[39] = G),
            (C[40] = q),
            (C[41] = h),
            (C[42] = j))
          : (j = C[42]),
        C[43] !== j || C[44] !== d || C[45] !== f
          ? ((E = (0, r.jsxs)("li", { className: "relative ps-5 pb-5 last:pb-0", children: [d, f, j] })),
            (C[43] = j),
            (C[44] = d),
            (C[45] = f),
            (C[46] = E))
          : (E = C[46]),
        E
      )
    }
    function C(e) {
      let t,
        n,
        a,
        i,
        o,
        s,
        c,
        d = (0, l.c)(15),
        { dayStart: u } = e
      if (d[0] !== u) {
        s = Symbol.for("react.early_return_sentinel")
        e: {
          let e = new Date()
          e.setHours(0, 0, 0, 0)
          let l = new Date(e)
          if ((l.setDate(l.getDate() - 1), u === e.getTime())) {
            let e
            ;(d[7] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, r.jsx)(p.A, { id: "chatgptFilePreview.versionHistory.today", defaultMessage: "Today" })),
                (d[7] = e))
              : (e = d[7]),
              (s = e))
            break e
          }
          if (u === l.getTime()) {
            let e
            ;(d[8] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, r.jsx)(p.A, {
                  id: "chatgptFilePreview.versionHistory.yesterday",
                  defaultMessage: "Yesterday",
                })),
                (d[8] = e))
              : (e = d[8]),
              (s = e))
            break e
          }
          ;((t = g.XU),
            (n = u),
            (a = "short"),
            (i = "numeric"),
            (o = new Date(u).getFullYear() === e.getFullYear() ? void 0 : "numeric"))
        }
        ;((d[0] = u), (d[1] = t), (d[2] = n), (d[3] = a), (d[4] = i), (d[5] = o), (d[6] = s))
      } else ((t = d[1]), (n = d[2]), (a = d[3]), (i = d[4]), (o = d[5]), (s = d[6]))
      return s !== Symbol.for("react.early_return_sentinel")
        ? s
        : (d[9] !== t || d[10] !== n || d[11] !== a || d[12] !== i || d[13] !== o
            ? ((c = (0, r.jsx)(t, { value: n, month: a, day: i, year: o })),
              (d[9] = t),
              (d[10] = n),
              (d[11] = a),
              (d[12] = i),
              (d[13] = o),
              (d[14] = c))
            : (c = d[14]),
          c)
    }
    function S(e) {
      let t,
        n,
        a = (0, l.c)(15),
        {
          accountId: i,
          comments: o,
          contentOverflow: s,
          fileInfoSource: c,
          layout: d,
          ownerId: u,
          renderLayout: h,
          userId: m,
          versionHistory: p,
        } = e,
        g = "overlay" === d.headerPlacement
      return (
        a[0] !== i ||
        a[1] !== o ||
        a[2] !== s ||
        a[3] !== c ||
        a[4] !== d.content ||
        a[5] !== d.panels ||
        a[6] !== u ||
        a[7] !== g ||
        a[8] !== m ||
        a[9] !== p
          ? ((t = (0, r.jsx)(A, {
              accountId: i,
              comments: o,
              contentOverflow: s,
              fileInfoSource: c,
              ownerId: u,
              panelClearsHeader: g,
              panels: d.panels,
              userId: m,
              versionHistory: p,
              children: d.content,
            })),
            (a[0] = i),
            (a[1] = o),
            (a[2] = s),
            (a[3] = c),
            (a[4] = d.content),
            (a[5] = d.panels),
            (a[6] = u),
            (a[7] = g),
            (a[8] = m),
            (a[9] = p),
            (a[10] = t))
          : (t = a[10]),
        a[11] !== d || a[12] !== h || a[13] !== t
          ? ((n = (0, r.jsx)(f.t, { ...d, content: t, renderLayout: h })),
            (a[11] = d),
            (a[12] = h),
            (a[13] = t),
            (a[14] = n))
          : (n = a[14]),
        n
      )
    }
    function A(e) {
      let t,
        n = (0, l.c)(18),
        {
          accountId: a,
          children: i,
          comments: o,
          contentOverflow: s,
          fileInfoSource: c,
          ownerId: d,
          panelClearsHeader: u,
          panels: f,
          userId: h,
          versionHistory: m,
        } = e
      if (null == d) {
        let e, t
        return (
          n[0] !== f
            ? ((e = null != f && f.length > 0 ? (0, r.jsx)(k, { panels: f }) : null), (n[0] = f), (n[1] = e))
            : (e = n[1]),
          n[2] !== i || n[3] !== s || n[4] !== u || n[5] !== e
            ? ((t = (0, r.jsx)(N, { contentOverflow: s, panelClearsHeader: u, panel: e, children: i })),
              (n[2] = i),
              (n[3] = s),
              (n[4] = u),
              (n[5] = e),
              (n[6] = t))
            : (t = n[6]),
          t
        )
      }
      return (
        n[7] !== a ||
        n[8] !== i ||
        n[9] !== o ||
        n[10] !== s ||
        n[11] !== c ||
        n[12] !== d ||
        n[13] !== u ||
        n[14] !== f ||
        n[15] !== h ||
        n[16] !== m
          ? ((t = (0, r.jsx)(F, {
              accountId: a,
              comments: o,
              contentOverflow: s,
              fileInfoSource: c,
              ownerId: d,
              panelClearsHeader: u,
              panels: f,
              userId: h,
              versionHistory: m,
              children: i,
            })),
            (n[7] = a),
            (n[8] = i),
            (n[9] = o),
            (n[10] = s),
            (n[11] = c),
            (n[12] = d),
            (n[13] = u),
            (n[14] = f),
            (n[15] = h),
            (n[16] = m),
            (n[17] = t))
          : (t = n[17]),
        t
      )
    }
    function F(e) {
      let t,
        n,
        u,
        f,
        h,
        p,
        g,
        v,
        y,
        x,
        b = (0, l.c)(42),
        {
          accountId: w,
          children: _,
          comments: j,
          contentOverflow: E,
          fileInfoSource: C,
          ownerId: S,
          panelClearsHeader: A,
          panels: F,
          userId: R,
          versionHistory: P,
        } = e,
        M = (0, i.gh)(d.u),
        H = (0, i._U)(c.y$, S),
        O = (0, s.A)(),
        L = (0, i._U)(c.IB, S),
        U = P ?? L,
        $ = H?.accessory
      ;(b[0] !== $ || b[1] !== S || b[2] !== M
        ? ((t = () => {
            if (null != $) return () => (0, c.zg)(M, S, $)
          }),
          (n = [$, S, M]),
          (b[0] = $),
          (b[1] = S),
          (b[2] = M),
          (b[3] = t),
          (b[4] = n))
        : ((t = b[3]), (n = b[4])),
        (0, o.useLayoutEffect)(t, n),
        b[5] !== S || b[6] !== M
          ? ((u = () => (0, c.J)(M, S, "file-info")), (b[5] = S), (b[6] = M), (b[7] = u))
          : (u = b[7]),
        b[8] !== $ || b[9] !== w || b[10] !== C || b[11] !== U || b[12] !== u || b[13] !== R
          ? ((f = (function ({
              accountId: e,
              accessory: t,
              fileInfoSource: n,
              userId: l,
              versionHistory: a,
              onCloseFileInfo: i,
            }) {
              return "file-info" === t && null != n
                ? (0, r.jsx)(m, { accountId: e, source: n, userId: l, onClose: i })
                : "version-history" === t && null != a
                  ? (0, r.jsx)(I, { history: a })
                  : null
            })({ accountId: w, accessory: $, fileInfoSource: C, userId: R, versionHistory: U, onCloseFileInfo: u })),
            (b[8] = $),
            (b[9] = w),
            (b[10] = C),
            (b[11] = U),
            (b[12] = u),
            (b[13] = R),
            (b[14] = f))
          : (f = b[14]))
      let D = f,
        G = "comments" === $ ? null != j : null != D,
        q = "version-history" === $ && U?.isRestoring
      if (b[15] !== $ || b[16] !== O)
        ((h =
          "file-info" === $
            ? O.formatMessage({ id: "chatgptFilePreview.fileInfo.title", defaultMessage: "File info" })
            : "version-history" === $
              ? O.formatMessage({ id: "chatgptFilePreview.versionHistory.title", defaultMessage: "Version history" })
              : O.formatMessage({ id: "artifactComments.heading", defaultMessage: "Comments" })),
          (b[15] = $),
          (b[16] = O),
          (b[17] = h))
      else h = b[17]
      b[18] !== $ || b[19] !== S || b[20] !== M
        ? ((p = () => {
            null != $ && (0, c.zg)(M, S, $)
          }),
          (b[18] = $),
          (b[19] = S),
          (b[20] = M),
          (b[21] = p))
        : (p = b[21])
      let z = G && H?.phase === "open"
      b[22] !== j || b[23] !== F
        ? ((g = null == j ? F : F?.filter(T)), (b[22] = j), (b[23] = F), (b[24] = g))
        : (g = b[24])
      let V = "file-info" === $ || "version-history" === $ || ("comments" === $ && null != j)
      b[25] !== $ || b[26] !== j
        ? ((v =
            null != j &&
            (0, r.jsx)("div", {
              className: (0, a.A)("flex min-h-0 flex-1 flex-col", "comments" !== $ && "hidden"),
              children: j,
            })),
          (b[25] = $),
          (b[26] = j),
          (b[27] = v))
        : (v = b[27])
      let B = "comments" === $ || H?.phase !== "open" ? null : D
      return (
        b[28] !== V ||
        b[29] !== v ||
        b[30] !== B ||
        b[31] !== q ||
        b[32] !== h ||
        b[33] !== p ||
        b[34] !== z ||
        b[35] !== g
          ? ((y = (0, r.jsxs)(k, {
              busy: q,
              label: h,
              onExitComplete: p,
              open: z,
              panels: g,
              hideEditorPanels: V,
              children: [v, B],
            })),
            (b[28] = V),
            (b[29] = v),
            (b[30] = B),
            (b[31] = q),
            (b[32] = h),
            (b[33] = p),
            (b[34] = z),
            (b[35] = g),
            (b[36] = y))
          : (y = b[36]),
        b[37] !== _ || b[38] !== E || b[39] !== A || b[40] !== y
          ? ((x = (0, r.jsx)(N, { contentOverflow: E, panelClearsHeader: A, panel: y, children: _ })),
            (b[37] = _),
            (b[38] = E),
            (b[39] = A),
            (b[40] = y),
            (b[41] = x))
          : (x = b[41]),
        x
      )
    }
    function T(e) {
      return "comments" !== e.id
    }
    function N(e) {
      let t,
        n,
        i,
        o,
        s,
        c,
        d = (0, l.c)(17),
        { children: u, contentOverflow: f, panel: h, panelClearsHeader: m } = e,
        p = void 0 === f ? "hidden" : f,
        g = void 0 !== m && m,
        v = "hidden" === p && "overflow-hidden"
      d[0] !== v
        ? ((t = (0, a.A)("relative flex h-full min-h-0 min-w-0 flex-1", v)), (d[0] = v), (d[1] = t))
        : (t = d[1])
      let y = "hidden" === p && "overflow-hidden"
      ;(d[2] !== y
        ? ((n = (0, a.A)("flex h-full min-h-0 min-w-0 flex-1 flex-col", y)), (d[2] = y), (d[3] = n))
        : (n = d[3]),
        d[4] !== u || d[5] !== n
          ? ((i = (0, r.jsx)("div", { className: n, children: u })), (d[4] = u), (d[5] = n), (d[6] = i))
          : (i = d[6]))
      let x = "visible" === p
      return (
        d[7] !== g || d[8] !== x
          ? ((o = (0, a.A)("pointer-events-none absolute inset-y-0 end-0 grid min-h-0 max-w-full min-w-0", {
              "start-0 justify-items-end overflow-hidden": x,
              "pt-13": g,
            })),
            (d[7] = g),
            (d[8] = x),
            (d[9] = o))
          : (o = d[9]),
        d[10] !== h || d[11] !== o
          ? ((s = (0, r.jsx)("div", { className: o, children: h })), (d[10] = h), (d[11] = o), (d[12] = s))
          : (s = d[12]),
        d[13] !== s || d[14] !== t || d[15] !== i
          ? ((c = (0, r.jsxs)("div", { className: t, children: [i, s] })),
            (d[13] = s),
            (d[14] = t),
            (d[15] = i),
            (d[16] = c))
          : (c = d[16]),
        c
      )
    }
    function k(e) {
      let t,
        n,
        i,
        o,
        s,
        c = (0, l.c)(20),
        { busy: d, children: f, hideEditorPanels: m, label: p, onExitComplete: g, open: v, panels: y } = e,
        x = void 0 !== m && m
      c[0] !== x || c[1] !== y ? ((t = x ? void 0 : y?.find(R)), (c[0] = x), (c[1] = y), (c[2] = t)) : (t = c[2])
      let b = t,
        w = null == b ? p : b.title,
        _ = null == b ? d : void 0,
        I = null != y && "relative"
      c[3] !== I ? ((n = (0, a.A)("pointer-events-auto", I)), (c[3] = I), (c[4] = n)) : (n = c[4])
      let j = "string" == typeof w ? w : void 0,
        E = (void 0 !== v && v) || null != b
      return (
        c[5] !== b || c[6] !== f
          ? ((i =
              null != f &&
              (0, r.jsx)("div", {
                className: (0, a.A)("flex min-h-0 flex-1 flex-col", null != b && "hidden"),
                "aria-hidden": null != b,
                inert: null != b,
                children: f,
              })),
            (c[5] = b),
            (c[6] = f),
            (c[7] = i))
          : (i = c[7]),
        c[8] !== b || c[9] !== y
          ? ((o = y?.map((e) =>
              (0, r.jsx)(
                h.ve,
                { active: e === b, className: null == b ? "invisible" : void 0, children: e.content },
                e.id,
              ),
            )),
            (c[8] = b),
            (c[9] = y),
            (c[10] = o))
          : (o = c[10]),
        c[11] !== x ||
        c[12] !== g ||
        c[13] !== o ||
        c[14] !== _ ||
        c[15] !== n ||
        c[16] !== j ||
        c[17] !== E ||
        c[18] !== i
          ? ((s = (0, r.jsxs)(u.Io, {
              animateExit: x,
              busy: _,
              className: n,
              label: j,
              onExitComplete: g,
              open: E,
              preserveContent: !0,
              size: "compact",
              children: [i, o],
            })),
            (c[11] = x),
            (c[12] = g),
            (c[13] = o),
            (c[14] = _),
            (c[15] = n),
            (c[16] = j),
            (c[17] = E),
            (c[18] = i),
            (c[19] = s))
          : (s = c[19]),
        s
      )
    }
    function R(e) {
      return e.open
    }
  },
  TJ1J(e, t, n) {
    n.d(t, { p: () => m })
    var r = n("ZU27"),
      l = n("jv3l"),
      a = n("alUj"),
      i = n("EpL9")
    function o() {
      let e = null,
        t = null
      return {
        readPreview: () => e?.() ?? t,
        previewRef: (n) => {
          if (null != n)
            return (
              (e = n),
              () => {
                ;((t = n()), (e = null))
              }
            )
        },
      }
    }
    var s = n("Bbed"),
      c = n("HFg1")
    let d = (0, s._)(
        async () => {
          let { ArtifactSessionTabContent: e } = await Promise.all([
            n.e(868961),
            n.e(442291),
            n.e(863972),
            n.e(773276),
            n.e(164460),
            n.e(464366),
            n.e(819786),
            n.e(119966),
            n.e(150734),
            n.e(85416),
            n.e(622947),
            n.e(779322),
            n.e(74045),
            n.e(431727),
            n.e(849873),
            n.e(666723),
            n.e(139067),
            n.e(430031),
            n.e(333164),
            n.e(302450),
            n.e(504515),
            n.e(838627),
            n.e(884197),
            n.e(150029),
          ]).then(() => n("wqv8"))
          return e
        },
        { propagateLoadError: !0 },
      ),
      u = (0, s._)(
        async () => {
          let { ArtifactSessionThumbnail: e } = await n.e(614750).then(() => n("j5CD"))
          return e
        },
        { propagateLoadError: !0 },
      )
    function f({ artifactRef: e, hostId: t, threadId: n }) {
      return `artifact-session:${t}:${n}:${e}`
    }
    let h = (function ({ open: e }) {
      return (0, i.v)("artifact-session", d, {
        showsArtifact: () => !0,
        defaultState: o,
        getIcon: (e, { kind: t }) => {
          let n = c.Q[t][16]
          return (0, a.jsx)(n, {})
        },
        getId: (e, t) => f(t),
        getTitle: (e, { title: t }) => t,
        isAvailable: (e, t) => null != t && (0, l.f)(t.hostId),
        open: e,
        retainWhileInactive: () => !0,
        renderThumbnail: (e, t, n) => (0, a.jsx)(u, { icon: t.icon, title: t.title, kind: e.kind, readState: n }),
      })
    })({ open: m })
    async function m(e, t, { revealAndFocus: a = !0 } = {}) {
      if (!(0, l.f)(t.hostId)) return "unavailable"
      let { openSharedArtifactPage: i } = await n.e(170359).then(() => n("i1aZ"))
      if (await i(e, t, { revealAndFocus: a })) return "existing"
      if (t.artifactRef.startsWith("artifact_external_")) return "unavailable"
      let o = f(t),
        s = null != e.get(r.It.tabById$, o)
      return ((0, r.AP)(e, h, {
        revealAndFocus: "if-created" === a ? !s : a,
        id: o,
        kind: h.kind,
        props: t,
        title: t.title,
        tooltip: t.title,
      }),
      null == e.get(r.It.tabById$, o))
        ? "unavailable"
        : s
          ? "existing"
          : "created"
    }
  },
  vkud(e, t, n) {
    var r = n("alUj"),
      l = n("niyd"),
      a = n("Uokk")
    n.d(
      t,
      {},
      {
        h: function (e) {
          let t,
            n,
            i,
            o,
            s = (0, l.c)(10),
            { status: c } = e
          return (
            s[0] !== c
              ? ((t =
                  "loading" === c &&
                  (0, r.jsx)(a.A, { id: "chatgpt.appBlock.executionPolicy.loading", defaultMessage: "Loading app" })),
                (s[0] = c),
                (s[1] = t))
              : (t = s[1]),
            s[2] !== c
              ? ((n =
                  "error" === c &&
                  (0, r.jsx)(a.A, {
                    id: "chatgpt.appBlock.executionPolicy.error",
                    defaultMessage: "Unable to load workspace settings",
                  })),
                (s[2] = c),
                (s[3] = n))
              : (n = s[3]),
            s[4] !== c
              ? ((i =
                  "unavailable" === c &&
                  (0, r.jsx)(a.A, {
                    id: "chatgpt.appBlock.executionPolicy.disabled",
                    defaultMessage: "Code execution is disabled for this workspace",
                  })),
                (s[4] = c),
                (s[5] = i))
              : (i = s[5]),
            s[6] !== t || s[7] !== n || s[8] !== i
              ? ((o = (0, r.jsxs)("div", {
                  className: "mt-4 mb-1 text-sm text-secondary select-none",
                  role: "status",
                  children: [t, n, i],
                })),
                (s[6] = t),
                (s[7] = n),
                (s[8] = i),
                (s[9] = o))
              : (o = s[9]),
            o
          )
        },
      },
    )
  },
  ue6n(e, t, n) {
    var r = n("SZCv"),
      l = n.n(r),
      a = n("fo2r"),
      i = n("SPnB"),
      o = n("OWtl"),
      s = n("YJm0")
    let c = (0, a.un)(
      o.u,
      ({ get: e }) => {
        let t = e(i.m0)
        if ("loading" === t.status) return { status: "loading" }
        let n = e(i.chatGptAuthenticatedAccountId$),
          r = e(i.chatGptAuthenticatedUserId$)
        if ("allowed" !== t.status || null == n || null == r) return { status: "unavailable" }
        let l = e(s.t, n)
        return l.isError
          ? { status: "error" }
          : null == l.data
            ? { status: "loading" }
            : l.data.features?.includes("canvas_code_execution")
              ? {
                  status: "allowed",
                  accountId: n,
                  userId: r,
                  networkAccessEnabled: l.data.features.includes("canvas_code_network_access"),
                }
              : { status: "unavailable" }
      },
      { isEqual: l() },
    )
    n.d(t, {}, { t: c })
  },
  RbtI(e, t, n) {
    n.d(
      t,
      {},
      {
        M: function ({ chatGptFile: e, libraryFile: t, providerFile: n, title: r }) {
          let l,
            a = e?.target,
            { fileId: i, mimeType: o, sourceUrl: s } = n ?? {},
            c = t?.libraryFileId
          if (null != a)
            switch (a.type) {
              case "file-id":
                ;((i = a.fileId), (c = c ?? a.libraryFileId))
                break
              case "page-file":
                return
              case "mounted-library":
                ;((i = a.fileId ?? i), (c = c ?? a.mountedLibraryFileId), (o = o ?? a.mimeType), (s = s ?? a.sourceUrl))
                break
              case "sandbox":
                ;((i = a.fileId ?? i), (c = c ?? a.libraryFileId))
            }
          if (null != c) l = { type: "library", libraryFileId: c, fileId: i }
          else {
            if (null == i) return
            l = { type: "file", fileId: i }
          }
          return {
            conversationId: e?.conversationId ?? t?.conversationId,
            gizmoId: e?.gizmoId ?? t?.gizmoId,
            identity: l,
            mimeType: o,
            name: r,
            sourceUrl: s,
          }
        },
      },
    )
  },
  LEHX(e, t, n) {
    ;(n.r(t), n.d(t, { ChatGptTextDocumentPreview: () => X }))
    var r = n("alUj"),
      l = n("niyd"),
      a = n("Qj3r"),
      i = n("wBBm"),
      o = n("fo2r"),
      s = n("meUz"),
      c = n("VsZQ"),
      d = n("Uokk"),
      u = n("dbK8"),
      f = n("C6sh"),
      h = n("iQF0"),
      m = n("Nwab"),
      p = n("SPnB"),
      g = n("ygO2"),
      v = n("evwP"),
      y = n("SGsN"),
      x = n("ZNSO"),
      b = n("Lh3v"),
      w = n("j6Ud"),
      _ = n("OFFK"),
      I = n("aPiu"),
      j = n("zkSD"),
      E = n("tl2n"),
      C = n("hN1A"),
      S = n("tmlN"),
      A = n("Rui1"),
      F = n("heYt"),
      T = n("zOE4"),
      N = n("HWQc"),
      k = n("d4T2"),
      R = n("QpPI"),
      P = n("GaA7"),
      M = n("q77y"),
      H = n("tSEg"),
      O = n("gTKF"),
      L = n("yI91"),
      U = n("bnxy"),
      $ = n("rvFo"),
      D = n("MZ1a"),
      G = n("NvrT"),
      q = n("Vc45"),
      z = n("YDoP")
    function V(e) {
      let t,
        n = (0, l.c)(12),
        { accountId: a, children: i, fileInfoSource: s, ownerId: c, panelClearsHeader: d, userId: u } = e,
        f = (0, o.Ul)(z._$),
        h = c
      if (null == h && null != s) {
        let e
        ;(n[0] !== s ? ((e = (0, q.xd)(s)), (n[0] = s), (n[1] = e)) : (e = n[1]), (h = e))
      } else if (null == h && null != f) {
        let e
        ;(n[2] !== f.file.libraryFileId
          ? ((e = (0, q.uq)(f.file.libraryFileId)), (n[2] = f.file.libraryFileId), (n[3] = e))
          : (e = n[3]),
          (h = e))
      }
      let m = f ?? void 0
      return (
        n[4] !== a || n[5] !== i || n[6] !== s || n[7] !== h || n[8] !== d || n[9] !== m || n[10] !== u
          ? ((t = (0, r.jsx)(G.R, {
              accountId: a,
              fileInfoSource: s,
              ownerId: h,
              panelClearsHeader: d,
              userId: u,
              versionHistory: m,
              children: i,
            })),
            (n[4] = a),
            (n[5] = i),
            (n[6] = s),
            (n[7] = h),
            (n[8] = d),
            (n[9] = m),
            (n[10] = u),
            (n[11] = t))
          : (t = n[11]),
        t
      )
    }
    var B = n("RbtI"),
      Y = n("UBr4"),
      K = n("cNwL"),
      W = n("dWS5"),
      Q = n("zq1C"),
      J = n("Qbvi"),
      Z = n("Uzui")
    function X(e) {
      let t,
        n,
        a = (0, l.c)(12)
      a[0] !== e.chatGptFile ||
      a[1] !== e.environmentId ||
      a[2] !== e.hostId ||
      a[3] !== e.libraryFile ||
      a[4] !== e.loadText ||
      a[5] !== e.previewContent ||
      a[6] !== e.previewKind ||
      a[7] !== e.providerFile
        ? ((t =
            "html" === e.previewKind &&
            null != e.environmentId &&
            (e.hostId === s.iwv || (0, u.C)(e.hostId)) &&
            null == e.chatGptFile &&
            null == e.libraryFile &&
            null == e.providerFile &&
            null == e.loadText &&
            null == e.previewContent),
          (a[0] = e.chatGptFile),
          (a[1] = e.environmentId),
          (a[2] = e.hostId),
          (a[3] = e.libraryFile),
          (a[4] = e.loadText),
          (a[5] = e.previewContent),
          (a[6] = e.previewKind),
          (a[7] = e.providerFile),
          (a[8] = t))
        : (t = a[8])
      let i = t
      return (
        a[9] !== i || a[10] !== e
          ? ((n = i
              ? (0, r.jsx)(ee, { ...e }, JSON.stringify([e.hostId, e.environmentId, e.path]))
              : (0, r.jsx)(et, { ...e })),
            (a[9] = i),
            (a[10] = e),
            (a[11] = n))
          : (n = a[11]),
        n
      )
    }
    function ee(e) {
      let t,
        n,
        a,
        i,
        o = (0, l.c)(15),
        s = e.tabState?.htmlSelection,
        c = s?.hostId === e.hostId && s.environmentId === e.environmentId && s.sourcePath === e.path ? s.path : e.path
      o[0] !== e.path || o[1] !== e.workspaceRoot
        ? ((t =
            (0, R.Sj)({ cwd: null, path: e.path, workspaceRoots: null == e.workspaceRoot ? [] : [e.workspaceRoot] }) ??
            (0, U.ZS)(e.path)),
          (o[0] = e.path),
          (o[1] = e.workspaceRoot),
          (o[2] = t))
        : (t = o[2])
      let d = t
      o[3] !== c || o[4] !== e.path || o[5] !== e.title
        ? ((n = c === e.path ? e.title : (0, U.Q0)(c)), (o[3] = c), (o[4] = e.path), (o[5] = e.title), (o[6] = n))
        : (n = o[6])
      let u = d ?? void 0
      return (
        o[7] !== e
          ? ((a = (t) => {
              e.setTabState((n) => ({
                ...n,
                htmlSelection: { hostId: e.hostId, environmentId: e.environmentId, sourcePath: e.path, path: t },
              }))
            }),
            (o[7] = e),
            (o[8] = a))
          : (a = o[8]),
        o[9] !== c || o[10] !== e || o[11] !== n || o[12] !== u || o[13] !== a
          ? ((i = (0, r.jsx)(et, { ...e, path: c, title: n, workspaceRoot: u, onSelectFile: a })),
            (o[9] = c),
            (o[10] = e),
            (o[11] = n),
            (o[12] = u),
            (o[13] = a),
            (o[14] = i))
          : (i = o[14]),
        i
      )
    }
    function et(e) {
      let t,
        n,
        a,
        i,
        o,
        s,
        c = (0, l.c)(29),
        { chatGptFile: d, hostId: u, libraryFile: f, path: h, providerFile: m, title: p } = e
      c[0] !== d || c[1] !== f || c[2] !== m || c[3] !== p
        ? ((n =
            null == (t = (0, B.M)({ chatGptFile: d, libraryFile: f, providerFile: m, title: p }))
              ? void 0
              : (0, q.xd)(t)),
          (c[0] = d),
          (c[1] = f),
          (c[2] = m),
          (c[3] = p),
          (c[4] = t),
          (c[5] = n))
        : ((t = c[4]), (n = c[5]))
      let g = n
      c[6] !== g || c[7] !== t || c[8] !== u || c[9] !== f || c[10] !== h || c[11] !== e
        ? ((a = (n) => {
            let { hostId: l, path: a, title: i, versionNumber: o } = n
            return (0, r.jsx)(en, {
              ...e,
              fileInfoOwnerId: g,
              fileInfoSource: t,
              hostId: l,
              libraryFile: null == f ? void 0 : { ...f, versionNumber: o },
              path: a,
              title: i,
              onThumbnailReady:
                l === u && a === h
                  ? (t) =>
                      e.setTabState((n) => ({
                        ...n,
                        thumbnail: { hostId: u, path: h, previewKind: e.previewKind, excerpt: t },
                      }))
                  : void 0,
            })
          }),
          (c[6] = g),
          (c[7] = t),
          (c[8] = u),
          (c[9] = f),
          (c[10] = h),
          (c[11] = e),
          (c[12] = a))
        : (a = c[12])
      let v = a
      if (null != e.previewContent) {
        let n
        return (
          c[13] !== g || c[14] !== t || c[15] !== e
            ? ((n = (0, r.jsx)(Q.F, { children: (0, r.jsx)(en, { ...e, fileInfoOwnerId: g, fileInfoSource: t }) })),
              (c[13] = g),
              (c[14] = t),
              (c[15] = e),
              (c[16] = n))
            : (n = c[16]),
          n
        )
      }
      let y = f?.libraryFileId,
        x = f?.versionNumber
      return (
        c[17] !== u || c[18] !== h || c[19] !== x || c[20] !== p
          ? ((i = { hostId: u, path: h, title: p, versionNumber: x }),
            (c[17] = u),
            (c[18] = h),
            (c[19] = x),
            (c[20] = p),
            (c[21] = i))
          : (i = c[21]),
        c[22] !== v || c[23] !== i
          ? ((o = (0, r.jsx)(Z.Y, { current: i, renderPreview: v })), (c[22] = v), (c[23] = i), (c[24] = o))
          : (o = c[24]),
        c[25] !== f || c[26] !== y || c[27] !== o
          ? ((s = (0, r.jsx)(Q.F, { file: f, children: o }, y)), (c[25] = f), (c[26] = y), (c[27] = o), (c[28] = s))
          : (s = c[28]),
        s
      )
    }
    function en(e) {
      let t,
        n,
        R,
        U,
        G,
        q,
        B,
        Q,
        Z,
        X,
        ee,
        et,
        en,
        er,
        el,
        ea,
        ei,
        eo,
        es,
        ec,
        ed,
        eu,
        ef,
        eh,
        em,
        ep,
        eg,
        ev,
        ey,
        ex,
        eb,
        ew = (0, l.c)(168),
        {
          chatGptFile: e_,
          draftReplacement: eI,
          fileInfoOwnerId: ej,
          fileInfoSource: eE,
          hostId: eC,
          environmentId: eS,
          isActive: eA,
          isVisible: eF,
          workspaceRoot: eT,
          libraryFavoriteFile: eN,
          libraryFile: ek,
          loadText: eR,
          providerFile: eP,
          onClose: eM,
          onDownload: eH,
          onSelectFile: eO,
          onThumbnailReady: eL,
          path: eU,
          previewContent: e$,
          previewKind: eD,
          tabId: eG,
          title: eq,
        } = e,
        ez = void 0 === eA || eA,
        eV = void 0 === eF || eF,
        eB = (0, o.gh)(H.GD)
      ;(ew[0] !== eB.value ? ((t = (0, H.Qm)(eB.value)), (ew[0] = eB.value), (ew[1] = t)) : (t = ew[1]),
        ew[2] !== eS || ew[3] !== t
          ? ((n = { conversationId: t, environmentId: eS }), (ew[2] = eS), (ew[3] = t), (ew[4] = n))
          : (n = ew[4]))
      let eY = (0, o._U)(O.threadFileRequestContext$, n),
        { executorAccess: eK } = eY,
        eW = (0, o.Ul)(z._$),
        eQ = (0, c.A)(),
        eJ = (0, o.Ul)(p.chatGptAuthenticatedAccountId$),
        eZ = (0, o.Ul)(p.chatGptAuthenticatedUserId$),
        eX = (0, o.Ul)(F.Sz),
        e0 = (0, o.Ul)(E.$7)
      ew[5] !== eq ? ((R = (0, K.KX)(eq)), (ew[5] = eq), (ew[6] = R)) : (R = ew[6])
      let e1 = R
      ew[7] !== eS || ew[8] !== eC
        ? ((U = eC === s.iwv || (null != eS && (0, u.C)(eC))), (ew[7] = eS), (ew[8] = eC), (ew[9] = U))
        : (U = ew[9])
      let e2 = U
      if (
        ew[10] !== eJ ||
        ew[11] !== eS ||
        ew[12] !== eK ||
        ew[13] !== eC ||
        ew[14] !== e2 ||
        ew[15] !== eR ||
        ew[16] !== eU ||
        ew[17] !== eB.value ||
        ew[18] !== eG ||
        ew[19] !== eZ
      ) {
        if (((G = ["chatgpt-text-document-preview", eC, eU]), null != eR)) G.push(eG)
        else if (e2) {
          let e
          ;(ew[21] !== eB.value ? ((e = (0, H.Qm)(eB.value)), (ew[21] = eB.value), (ew[22] = e)) : (e = ew[22]),
            G.push(eS, eK, eJ, eZ, e))
        }
        ;((ew[10] = eJ),
          (ew[11] = eS),
          (ew[12] = eK),
          (ew[13] = eC),
          (ew[14] = e2),
          (ew[15] = eR),
          (ew[16] = eU),
          (ew[17] = eB.value),
          (ew[18] = eG),
          (ew[19] = eZ),
          (ew[20] = G))
      } else G = ew[20]
      let e5 = null == e$
      ;(ew[23] !== eS ||
      ew[24] !== eK ||
      ew[25] !== eC ||
      ew[26] !== e2 ||
      ew[27] !== eR ||
      ew[28] !== eL ||
      ew[29] !== eU ||
      ew[30] !== eD ||
      ew[31] !== eB
        ? ((q = async (e) => {
            let t,
              { signal: n } = e
            if (null != eR) t = await eR(n)
            else if (e2) {
              if (null == eS || null == P.appServices.hostedThreadFiles) throw Error("Cloud environment unavailable")
              let { contents: e } = await (0, M.P)(
                P.appServices.hostedThreadFiles.readFile({ environmentId: eS, executorAccess: eK, path: eU }),
                n,
              ).catch((e) => (0, b.y_)(eB, e, eS, eK, n))
              if (new TextEncoder().encode(e).byteLength > w.R) throw Error("File exceeds the preview size limit")
              t = e
            } else {
              let e = await P.appServices.workspaceFiles.read({
                hostId: eC,
                maxBytes: w.R,
                path: eU,
                representation: "text",
              })
              t = "text" in e ? e.text : new TextDecoder().decode((0, L.K)(e.blob))
            }
            return (eL?.((0, W.e)(t, eD)), t)
          }),
          (ew[23] = eS),
          (ew[24] = eK),
          (ew[25] = eC),
          (ew[26] = e2),
          (ew[27] = eR),
          (ew[28] = eL),
          (ew[29] = eU),
          (ew[30] = eD),
          (ew[31] = eB),
          (ew[32] = q))
        : (q = ew[32]),
        ew[33] !== G || ew[34] !== e5 || ew[35] !== q
          ? ((B = { queryKey: G, enabled: e5, queryFn: q, gcTime: 0, retry: !1, staleTime: 0 }),
            (ew[33] = G),
            (ew[34] = e5),
            (ew[35] = q),
            (ew[36] = B))
          : (B = ew[36]))
      let {
        data: e3,
        dataUpdatedAt: e6,
        error: e4,
        errorUpdateCount: e7,
        isError: e8,
        isFetching: e9,
        refetch: te,
      } = (0, a.I)(B)
      ;(ew[37] !== eS ||
      ew[38] !== eY ||
      ew[39] !== eC ||
      ew[40] !== eH ||
      ew[41] !== eO ||
      ew[42] !== eU ||
      ew[43] !== eB ||
      ew[44] !== eq
        ? ((Q = async () => {
            if (null != eH)
              return void (await eH(
                null == eO ? void 0 : { ...eY, environmentId: eS, fileName: eq, hostId: eC, path: eU },
              ))
            if (eC === s.iwv)
              return void (await (0, _.SD)(eB, {
                environmentId: eS,
                path: eU,
                threadId: (0, H.Qm)(eB.value) ?? void 0,
              }))
            let e = P.appServices.workspaceFiles.downloadCopy
            if (null == e) throw Error("File downloads are unavailable")
            await e({ ...eY, environmentId: eS, fileName: eq, hostId: eC, path: eU })
          }),
          (ew[37] = eS),
          (ew[38] = eY),
          (ew[39] = eC),
          (ew[40] = eH),
          (ew[41] = eO),
          (ew[42] = eU),
          (ew[43] = eB),
          (ew[44] = eq),
          (ew[45] = Q))
        : (Q = ew[45]),
        ew[46] !== eQ || ew[47] !== eB
          ? ((Z = () => {
              eB.get(y.Id).danger(
                eQ.formatMessage({
                  id: "chatgptTextDocumentPreview.downloadFailed",
                  defaultMessage: "Couldn\u2019t download this file",
                }),
                { errorAnalytics: { toastId: "chatgptTextDocumentPreview.downloadFailed" } },
              )
            }),
            (ew[46] = eQ),
            (ew[47] = eB),
            (ew[48] = Z))
          : (Z = ew[48]),
        ew[49] !== Q || ew[50] !== Z
          ? ((X = { gcTime: $.D.THIRTY_SECONDS, mutationFn: Q, onError: Z }), (ew[49] = Q), (ew[50] = Z), (ew[51] = X))
          : (X = ew[51]))
      let { isPending: tt, mutate: tn } = (0, i.n)(X)
      ew[52] !== eJ || ew[53] !== ek || ew[54] !== eB || ew[55] !== eX || ew[56] !== eq
        ? ((ee =
            eX && null != eJ && null != ek
              ? () => {
                  ;(0, j.Yx)(eB, { accountId: eJ, fileName: eq, libraryFileId: ek.libraryFileId, resourceKind: "file" })
                }
              : void 0),
          (ew[52] = eJ),
          (ew[53] = ek),
          (ew[54] = eB),
          (ew[55] = eX),
          (ew[56] = eq),
          (ew[57] = ee))
        : (ee = ew[57])
      let tr = ee,
        tl = ek?.libraryFileId
      ;(ew[58] !== tl ? ((et = (0, C.Y)(tl)), (ew[58] = tl), (ew[59] = et)) : (et = ew[59]),
        ew[60] !== eN ? ((en = (0, r.jsx)(f.g, { libraryFile: eN })), (ew[60] = eN), (ew[61] = en)) : (en = ew[61]))
      let ta = e0 ? ek : void 0
      ;(ew[62] !== ej || ew[63] !== eE || ew[64] !== en || ew[65] !== ta
        ? ((er = (0, r.jsx)(Y.h, { favoriteAction: en, file: ta, fileInfoOwnerId: ej, fileInfoSource: eE })),
          (ew[62] = ej),
          (ew[63] = eE),
          (ew[64] = en),
          (ew[65] = ta),
          (ew[66] = er))
        : (er = ew[66]),
        ew[67] !== e1 || ew[68] !== et || ew[69] !== er || ew[70] !== eq
          ? ((el = (0, r.jsx)(D.jH, { fileName: eq, ...et, title: e1, children: er })),
            (ew[67] = e1),
            (ew[68] = et),
            (ew[69] = er),
            (ew[70] = eq),
            (ew[71] = el))
          : (el = ew[71]))
      let ti = el
      ;(ew[72] !== eS || ew[73] !== e2
        ? ((ea =
            e2 && null == eS
              ? (0, r.jsx)(d.A, {
                  id: "chatgptTextDocumentPreview.cloudEnvironmentUnavailable",
                  defaultMessage: "Cloud environment unavailable. Open this file again when your chat is ready",
                })
              : (0, r.jsx)(d.A, {
                  id: "chatgptTextDocumentPreview.readFailed",
                  defaultMessage: "Couldn\u2019t load this file",
                })),
          (ew[72] = eS),
          (ew[73] = e2),
          (ew[74] = ea))
        : (ea = ew[74]),
        ew[75] !== e9 || ew[76] !== te
          ? ((ei = () => {
              e9 || te()
            }),
            (ew[75] = e9),
            (ew[76] = te),
            (ew[77] = ei))
          : (ei = ew[77]),
        ew[78] === Symbol.for("react.memo_cache_sentinel")
          ? ((eo = (0, r.jsx)(d.A, { id: "chatgptTextDocumentPreview.retry", defaultMessage: "Retry" })), (ew[78] = eo))
          : (eo = ew[78]),
        ew[79] !== e9 || ew[80] !== ei
          ? ((es = (0, r.jsx)(g.$, { "aria-disabled": e9, color: "secondary", onClick: ei, children: eo })),
            (ew[79] = e9),
            (ew[80] = ei),
            (ew[81] = es))
          : (es = ew[81]),
        ew[82] !== ea || ew[83] !== es
          ? ((ec = (0, r.jsxs)(v.W, { className: "h-full flex-col gap-3", children: [ea, es] })),
            (ew[82] = ea),
            (ew[83] = es),
            (ew[84] = ec))
          : (ec = ew[84]))
      let to = ec
      if (null != e$) ed = e$
      else if (e4 instanceof b.WU) {
        let e, t, n
        ;(ew[85] !== e4.request
          ? ((e = JSON.stringify(e4.request)), (ew[85] = e4.request), (ew[86] = e))
          : (e = ew[86]),
          ew[87] !== G || ew[88] !== eB.queryClient
            ? ((t = () => {
                eB.queryClient.resetQueries({ queryKey: G, exact: !0 })
              }),
              (ew[87] = G),
              (ew[88] = eB.queryClient),
              (ew[89] = t))
            : (t = ew[89]),
          ew[90] !== e4.request || ew[91] !== e || ew[92] !== t
            ? ((n = (0, r.jsx)(x.z, { request: e4.request, onReady: t }, e)),
              (ew[90] = e4.request),
              (ew[91] = e),
              (ew[92] = t),
              (ew[93] = n))
            : (n = ew[93]),
          (ed = n))
      } else if (e8 || (null == e3 && e7 > 0)) ed = to
      else if (null == e3) {
        let e
        ;(ew[94] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, r.jsx)(T.LoadingPage, { debugName: "ChatGptTextDocumentPreview", fillParent: !0 })), (ew[94] = e))
          : (e = ew[94]),
          (ed = e))
      } else if ("html" === eD) {
        let e, t, n, l
        ;(ew[95] !== eC || ew[96] !== eU || ew[97] !== eG
          ? ((e = JSON.stringify([eG, eC, eU])), (ew[95] = eC), (ew[96] = eU), (ew[97] = eG), (ew[98] = e))
          : (e = ew[98]),
          ew[99] !== tn ? ((t = () => tn()), (ew[99] = tn), (ew[100] = t)) : (t = ew[100]),
          ew[101] !== e6 ||
          ew[102] !== eS ||
          ew[103] !== to ||
          ew[104] !== eC ||
          ew[105] !== ez ||
          ew[106] !== eV ||
          ew[107] !== eO ||
          ew[108] !== eU ||
          ew[109] !== e3 ||
          ew[110] !== eT
            ? ((n =
                null == eO
                  ? void 0
                  : {
                      contents: e3,
                      environmentId: eS,
                      errorFallback: to,
                      hostId: eC,
                      isActive: ez && eV,
                      loadingFallback: (0, r.jsx)(T.LoadingPage, {
                        debugName: "ChatGptTextDocumentPreview",
                        fillParent: !0,
                      }),
                      onSelectFile: eO,
                      path: eU,
                      sourceUpdatedAt: e6,
                      workspaceRoot: eT ?? null,
                    }),
              (ew[101] = e6),
              (ew[102] = eS),
              (ew[103] = to),
              (ew[104] = eC),
              (ew[105] = ez),
              (ew[106] = eV),
              (ew[107] = eO),
              (ew[108] = eU),
              (ew[109] = e3),
              (ew[110] = eT),
              (ew[111] = n))
            : (n = ew[111]),
          ew[112] !== e || ew[113] !== t || ew[114] !== n || ew[115] !== e3 || ew[116] !== eq
            ? ((l = (0, r.jsx)("div", {
                className: "relative h-full w-full overflow-y-auto",
                children: (0, r.jsx)(
                  S.y,
                  { fileName: eq, onDownload: t, content: e3, showErrorAlert: !1, workspaceFile: n },
                  e,
                ),
              })),
              (ew[112] = e),
              (ew[113] = t),
              (ew[114] = n),
              (ew[115] = e3),
              (ew[116] = eq),
              (ew[117] = l))
            : (l = ew[117]),
          (ed = l))
      } else {
        let e
        ;(ew[118] !== eD || ew[119] !== e3
          ? ((e = (0, r.jsx)("div", {
              className: "h-full min-h-0 overflow-y-auto bg-surface text-start",
              children: (0, r.jsx)("div", {
                className: "mx-auto w-full max-w-(--thread-content-max-width) px-toolbar pt-20 pb-8",
                children:
                  "markdown" === eD
                    ? (0, r.jsx)(I.y, { children: (0, r.jsx)(N.T, { enableMetadataPreview: !0, markdown: e3 }) })
                    : (0, r.jsx)("div", {
                        className: "text-base leading-7 wrap-anywhere whitespace-pre-wrap text-default select-text",
                        children: e3,
                      }),
              }),
            })),
            (ew[118] = eD),
            (ew[119] = e3),
            (ew[120] = e))
          : (e = ew[120]),
          (ed = e))
      }
      ew[121] !== eN
        ? ((eu = (0, r.jsx)(f.g, { libraryFile: eN, prefetch: !0 })), (ew[121] = eN), (ew[122] = eu))
        : (eu = ew[122])
      let ts = null != ek && null == e$
      return (
        ew[123] !== e_ ||
        ew[124] !== eI ||
        ew[125] !== e8 ||
        ew[126] !== e9 ||
        ew[127] !== eU ||
        ew[128] !== e$ ||
        ew[129] !== eD ||
        ew[130] !== eP ||
        ew[131] !== eG ||
        ew[132] !== e3 ||
        ew[133] !== eq ||
        ew[134] !== eW
          ? ((ef =
              "markdown" === eD && null == e$
                ? (0, k.q)({
                    sourceKey: eU,
                    tabId: eG,
                    draftReplacement: eI,
                    source: e_,
                    providerFile: eP,
                    versionHistory: eW,
                    filename: eq,
                    content: e3,
                    isError: e8,
                    isFetching: e9,
                  })
                : null),
            (ew[123] = e_),
            (ew[124] = eI),
            (ew[125] = e8),
            (ew[126] = e9),
            (ew[127] = eU),
            (ew[128] = e$),
            (ew[129] = eD),
            (ew[130] = eP),
            (ew[131] = eG),
            (ew[132] = e3),
            (ew[133] = eq),
            (ew[134] = eW),
            (ew[135] = ef))
          : (ef = ew[135]),
        ew[136] !== eD
          ? ((eh = "html" === eD ? void 0 : (0, m.f)("text-document")), (ew[136] = eD), (ew[137] = eh))
          : (eh = ew[137]),
        ew[138] !== eP
          ? ((em = null == eP ? null : (0, r.jsx)(A.r, { ...eP, toolbar: !0 })), (ew[138] = eP), (ew[139] = em))
          : (em = ew[139]),
        ew[140] !== em ? ((ep = { ...h.U, supplementalActions: em }), (ew[140] = em), (ew[141] = ep)) : (ep = ew[141]),
        ew[142] !== tn ? ((eg = () => tn()), (ew[142] = tn), (ew[143] = eg)) : (eg = ew[143]),
        ew[144] !== ti ||
        ew[145] !== e1 ||
        ew[146] !== tt ||
        ew[147] !== eM ||
        ew[148] !== tr ||
        ew[149] !== ts ||
        ew[150] !== ef ||
        ew[151] !== eh ||
        ew[152] !== ep ||
        ew[153] !== eg ||
        ew[154] !== eG
          ? ((ev = (0, r.jsx)(J.Y, {
              enabled: ts,
              actions: ti,
              primaryAction: ef,
              placement: eh,
              controls: ep,
              downloadPending: tt,
              onClose: eM,
              onDownload: eg,
              onShare: tr,
              tabId: eG,
              title: e1,
            })),
            (ew[144] = ti),
            (ew[145] = e1),
            (ew[146] = tt),
            (ew[147] = eM),
            (ew[148] = tr),
            (ew[149] = ts),
            (ew[150] = ef),
            (ew[151] = eh),
            (ew[152] = ep),
            (ew[153] = eg),
            (ew[154] = eG),
            (ew[155] = ev))
          : (ev = ew[155]),
        ew[156] !== eJ || ew[157] !== ed || ew[158] !== ej || ew[159] !== eE || ew[160] !== eZ
          ? ((ey = (0, r.jsx)("div", {
              className: "relative min-h-0 flex-1",
              children: (0, r.jsx)(V, {
                accountId: eJ,
                fileInfoSource: eE,
                ownerId: ej,
                panelClearsHeader: !0,
                userId: eZ,
                children: ed,
              }),
            })),
            (ew[156] = eJ),
            (ew[157] = ed),
            (ew[158] = ej),
            (ew[159] = eE),
            (ew[160] = eZ),
            (ew[161] = ey))
          : (ey = ew[161]),
        ew[162] !== ev || ew[163] !== ey
          ? ((ex = (0, r.jsxs)("section", {
              className: "relative flex h-full min-h-0 flex-col bg-surface",
              children: [ev, ey],
            })),
            (ew[162] = ev),
            (ew[163] = ey),
            (ew[164] = ex))
          : (ex = ew[164]),
        ew[165] !== eu || ew[166] !== ex
          ? ((eb = (0, r.jsxs)(r.Fragment, { children: [eu, ex] })), (ew[165] = eu), (ew[166] = ex), (ew[167] = eb))
          : (eb = ew[167]),
        eb
      )
    }
  },
  dWS5(e, t, n) {
    var r = n("KdGa")
    n.d(
      t,
      {},
      {
        e: function (e, t) {
          if ("html" === t) return ""
          let n = "markdown" === t ? ((0, r.w)(e.slice(0, 65536)) ?? e) : e
          return [n.slice(0, 1), n.slice(1, 600)].join("")
        },
      },
    )
  },
  ZHeh(e, t, n) {
    var r = n("ianF"),
      l = n("yGJW")
    let a = {
      create: {
        started: "CHATGPT_FILE_LIBRARY_VERSION_HISTORY_COUNTER_CREATE_STARTED",
        succeeded: "CHATGPT_FILE_LIBRARY_VERSION_HISTORY_COUNTER_CREATE_SUCCEEDED",
        failed: "CHATGPT_FILE_LIBRARY_VERSION_HISTORY_COUNTER_CREATE_FAILED",
      },
      restore: {
        started: "CHATGPT_FILE_LIBRARY_VERSION_HISTORY_COUNTER_RESTORE_STARTED",
        succeeded: "CHATGPT_FILE_LIBRARY_VERSION_HISTORY_COUNTER_RESTORE_SUCCEEDED",
        failed: "CHATGPT_FILE_LIBRARY_VERSION_HISTORY_COUNTER_RESTORE_FAILED",
      },
    }
    async function i(e, t) {
      try {
        await e.get(l.YV).trackCounter(t)
      } catch {}
    }
    n.d(
      t,
      {},
      {
        F: async function (e, t, n) {
          let l
          i(e, a[t].started)
          try {
            l = await n()
          } catch (n) {
            throw (n instanceof r.cc || (n instanceof Error && "AbortError" === n.name) || i(e, a[t].failed), n)
          }
          return (i(e, a[t].succeeded), l)
        },
      },
    )
  },
  zq1C(e, t, n) {
    var r = n("alUj"),
      l = n("niyd"),
      a = n("V6y6"),
      i = n("ianF"),
      o = n("JOAf"),
      s = n("wBBm"),
      c = n("fo2r"),
      d = n("AApV"),
      u = n("VsZQ"),
      f = n("Kwur"),
      h = n("g2p6"),
      m = n("SGsN"),
      p = n("yGJW"),
      g = n("OWtl"),
      v = n("tSEg"),
      y = n("Vc45"),
      x = n("ZHeh"),
      b = n("YDoP")
    function w(e) {
      let t,
        n,
        w,
        S,
        A,
        F,
        T,
        N,
        k,
        R,
        P,
        M,
        H,
        O,
        L,
        U,
        $,
        D,
        G,
        q,
        z,
        V,
        B,
        Y = (0, l.c)(97),
        { file: K, savedVersion: W, onRestored: Q } = e,
        J = (0, c.gh)(v.GD),
        Z = (0, c.gh)(g.u)
      Y[0] !== K.libraryFileId ? ((t = (0, y.uq)(K.libraryFileId)), (Y[0] = K.libraryFileId), (Y[1] = t)) : (t = Y[1])
      let X = t,
        ee = (0, c._U)(y.kT, X),
        et = ee?.accessory === "version-history",
        en = (0, u.A)(),
        er = (0, c.Ul)(h.Sk),
        el = (0, a.jE)(),
        [ea, ei] = (0, d.useState)(null),
        [eo, es] = (0, d.useState)()
      Y[2] !== er || Y[3] !== K.libraryFileId
        ? ((n = ["chatgpt-file-preview-version-history", er, K.libraryFileId]),
          (Y[2] = er),
          (Y[3] = K.libraryFileId),
          (Y[4] = n))
        : (n = Y[4])
      let ec = n
      ;(Y[5] !== er || Y[6] !== K.libraryFileId || Y[7] !== J
        ? ((w = async (e) => {
            let t,
              { pageParam: n, signal: r } = e
            if (r.aborted || J.get(h.Sk) !== er) throw new i.cc()
            try {
              t = await f.Request.safeGet("/files/library/files/{library_file_id}/versions", {
                parameters: { path: { library_file_id: K.libraryFileId }, query: { cursor: n || void 0, limit: 20 } },
                signal: r,
              })
            } catch (e) {
              throw (
                r.aborted ||
                  e instanceof i.cc ||
                  (e instanceof Error && "AbortError" === e.name) ||
                  J.get(h.Sk) !== er ||
                  J.get(p.YV).trackCounter("CHATGPT_FILE_LIBRARY_VERSION_HISTORY_COUNTER_LOAD_FAILED"),
                e
              )
            }
            if (r.aborted || J.get(h.Sk) !== er) throw new i.cc()
            return (
              J.get(p.YV).trackCounter("CHATGPT_FILE_LIBRARY_VERSION_HISTORY_COUNTER_LOAD_SUCCEEDED"),
              t.items.length > 0 &&
                J.get(p.YV).trackCounter("CHATGPT_FILE_LIBRARY_VERSION_HISTORY_COUNTER_LOADED_ITEMS", t.items.length),
              t
            )
          }),
          (Y[5] = er),
          (Y[6] = K.libraryFileId),
          (Y[7] = J),
          (Y[8] = w))
        : (w = Y[8]),
        Y[9] !== ec || Y[10] !== et || Y[11] !== w
          ? ((S = {
              enabled: et,
              initialPageParam: "",
              getNextPageParam: E,
              queryFn: w,
              queryKey: ec,
              refetchOnWindowFocus: !1,
              retry: !1,
              staleTime: 0,
            }),
            (Y[9] = ec),
            (Y[10] = et),
            (Y[11] = w),
            (Y[12] = S))
          : (S = Y[12]))
      let {
        data: ed,
        fetchNextPage: eu,
        hasNextPage: ef,
        isError: eh,
        isFetching: em,
        isFetchingNextPage: ep,
        isPending: eg,
        refetch: ev,
      } = (0, o.q)(S)
      if (
        Y[13] !== ed?.pages ||
        Y[14] !== ed?.pages.flatMap ||
        Y[15] !== K.versionNumber ||
        Y[16] !== et ||
        Y[17] !== eo ||
        Y[18] !== W ||
        Y[19] !== ea
      ) {
        let e = ed?.pages.flatMap(j),
          t =
            (T = null != eo && (null == K.versionNumber || eo.version_number >= K.versionNumber) ? eo : void 0) ??
            (et && e?.length ? W : void 0)
        ;((k =
          null == t || e?.some((e) => e.is_current && e.version_number >= t.version_number)
            ? e
            : [t, ...(e ?? []).filter((e) => e.version_number !== t.version_number).map(I)]),
          (F = k?.find(_)),
          (A = null == T ? (K.versionNumber ?? F?.version_number) : F?.version_number),
          (N = k?.find((e) => e.version_number === (ea ?? A)) ?? F),
          (Y[13] = ed?.pages),
          (Y[14] = ed?.pages.flatMap),
          (Y[15] = K.versionNumber),
          (Y[16] = et),
          (Y[17] = eo),
          (Y[18] = W),
          (Y[19] = ea),
          (Y[20] = A),
          (Y[21] = F),
          (Y[22] = T),
          (Y[23] = N),
          (Y[24] = k))
      } else ((A = Y[20]), (F = Y[21]), (T = Y[22]), (N = Y[23]), (k = Y[24]))
      let ey = N
      ;(Y[25] !== A || Y[26] !== F || Y[27] !== et || Y[28] !== T || Y[29] !== ey
        ? ((R = null == T ? void 0 : F),
          et && ey?.version_number !== A && (R = ey),
          (Y[25] = A),
          (Y[26] = F),
          (Y[27] = et),
          (Y[28] = T),
          (Y[29] = ey),
          (Y[30] = R))
        : (R = Y[30]),
        Y[31] !== K.openFileContext || Y[32] !== R || Y[33] !== J
          ? ((P = () => {
              K.openFileContext?.selectVersion(J, R)
            }),
            (Y[31] = K.openFileContext),
            (Y[32] = R),
            (Y[33] = J),
            (Y[34] = P))
          : (P = Y[34]),
        Y[35] !== K.openFileContext || Y[36] !== R || Y[37] !== J
          ? ((M = [K.openFileContext, R, J]), (Y[35] = K.openFileContext), (Y[36] = R), (Y[37] = J), (Y[38] = M))
          : (M = Y[38]),
        (0, d.useLayoutEffect)(P, M),
        Y[39] !== er || Y[40] !== F || Y[41] !== K.libraryFileId || Y[42] !== em || Y[43] !== ep || Y[44] !== J
          ? ((H = async (e) => {
              if ((em && !ep) || null == F || e.is_current || J.get(h.Sk) !== er) return null
              let t = await (0, x.F)(J, "restore", () =>
                f.Request.safePost("/files/library/files/{library_file_id}/versions/{version_number}/restore", {
                  parameters: { path: { library_file_id: K.libraryFileId, version_number: e.version_number } },
                  requestBody: { expected_current_version: F.version_number },
                }),
              )
              if (J.get(h.Sk) !== er) return null
              if (null == t.current_version_number) throw Error("The restored Library file revision is unavailable")
              return t
            }),
            (Y[39] = er),
            (Y[40] = F),
            (Y[41] = K.libraryFileId),
            (Y[42] = em),
            (Y[43] = ep),
            (Y[44] = J),
            (Y[45] = H))
          : (H = Y[45]),
        Y[46] !== en || Y[47] !== J
          ? ((O = () => {
              J.get(m.Id).danger(
                en.formatMessage({
                  id: "chatgptFilePreview.versionHistory.restoreFailed",
                  defaultMessage: "The file changed or this version couldn\u2019t be restored. Try again",
                }),
                { errorAnalytics: { toastId: "chatgptFilePreview.versionHistory.restoreFailed" } },
              )
            }),
            (Y[46] = en),
            (Y[47] = J),
            (Y[48] = O))
          : (O = Y[48]),
        Y[49] !== er || Y[50] !== K.openFileContext || Y[51] !== ec || Y[52] !== Q || Y[53] !== el || Y[54] !== J
          ? ((L = async (e) => {
              if (null == e) return
              let t = (0, b.DO)(e)
              null != t &&
                (K.openFileContext?.selectVersion(J, t),
                es(t),
                ei(null),
                await Promise.all([
                  el.invalidateQueries({ queryKey: ec }),
                  el.invalidateQueries({ queryKey: ["library-api", er] }),
                  Q?.(e),
                ]))
            }),
            (Y[49] = er),
            (Y[50] = K.openFileContext),
            (Y[51] = ec),
            (Y[52] = Q),
            (Y[53] = el),
            (Y[54] = J),
            (Y[55] = L))
          : (L = Y[55]),
        Y[56] !== L || Y[57] !== H || Y[58] !== O
          ? ((U = { mutationFn: H, onError: O, onSuccess: L }), (Y[56] = L), (Y[57] = H), (Y[58] = O), (Y[59] = U))
          : (U = Y[59]))
      let { isPending: ex, mutate: eb } = (0, s.n)(U)
      Y[60] !== eu ? (($ = () => void eu()), (Y[60] = eu), (Y[61] = $)) : ($ = Y[61])
      let ew = !0 === ef
      ;(Y[62] !== ev ? ((D = () => void ev()), (Y[62] = ev), (Y[63] = D)) : (D = Y[63]),
        Y[64] !== Z || Y[65] !== X || Y[66] !== ex
          ? ((G = () => {
              ex || (ei(null), (0, y.J)(Z, X, "version-history"))
            }),
            (Y[64] = Z),
            (Y[65] = X),
            (Y[66] = ex),
            (Y[67] = G))
          : (G = Y[67]),
        Y[68] !== Z || Y[69] !== X || Y[70] !== et || Y[71] !== J
          ? ((q = (e) => {
              ;(et || J.get(p.YV).trackCounter("CHATGPT_FILE_LIBRARY_VERSION_HISTORY_COUNTER_OPENED"),
                ei(void 0 === e ? null : e),
                (0, y.hj)(Z, X, "version-history"))
            }),
            (Y[68] = Z),
            (Y[69] = X),
            (Y[70] = et),
            (Y[71] = J),
            (Y[72] = q))
          : (q = Y[72]),
        Y[73] !== ex || Y[74] !== J
          ? ((z = (e) => {
              ex ||
                (J.get(p.YV).trackCounter("CHATGPT_FILE_LIBRARY_VERSION_HISTORY_COUNTER_SELECTED"),
                ei(e.version_number))
            }),
            (Y[73] = ex),
            (Y[74] = J),
            (Y[75] = z))
          : (z = Y[75]),
        Y[76] !== K ||
        Y[77] !== X ||
        Y[78] !== eh ||
        Y[79] !== em ||
        Y[80] !== ep ||
        Y[81] !== et ||
        Y[82] !== eg ||
        Y[83] !== ex ||
        Y[84] !== R ||
        Y[85] !== eb ||
        Y[86] !== ey ||
        Y[87] !== $ ||
        Y[88] !== ew ||
        Y[89] !== D ||
        Y[90] !== G ||
        Y[91] !== q ||
        Y[92] !== z ||
        Y[93] !== k
          ? ((V = {
              ownerId: X,
              fetchNextPage: $,
              file: K,
              hasNextPage: ew,
              isError: eh,
              isFetching: em,
              isFetchingNextPage: ep,
              isOpen: et,
              isPending: eg,
              isRestoring: ex,
              previewVersion: R,
              refetch: D,
              selectedVersion: ey,
              versions: k,
              close: G,
              open: q,
              restore: eb,
              select: z,
            }),
            (Y[76] = K),
            (Y[77] = X),
            (Y[78] = eh),
            (Y[79] = em),
            (Y[80] = ep),
            (Y[81] = et),
            (Y[82] = eg),
            (Y[83] = ex),
            (Y[84] = R),
            (Y[85] = eb),
            (Y[86] = ey),
            (Y[87] = $),
            (Y[88] = ew),
            (Y[89] = D),
            (Y[90] = G),
            (Y[91] = q),
            (Y[92] = z),
            (Y[93] = k),
            (Y[94] = V))
          : (V = Y[94]))
      let e_ = V
      return (Y[95] !== e_ ? ((B = (0, r.jsx)(C, { value: e_ })), (Y[95] = e_), (Y[96] = B)) : (B = Y[96]), B)
    }
    function _(e) {
      return e.is_current
    }
    function I(e) {
      return e.is_current ? { ...e, is_current: !1 } : e
    }
    function j(e) {
      return e.items
    }
    function E(e) {
      return e.cursor ?? void 0
    }
    function C(e) {
      let t,
        n,
        r = (0, l.c)(4),
        { value: a } = e,
        i = (0, c.gh)(b.sC)
      return (
        r[0] !== i || r[1] !== a
          ? ((t = () => {
              i.set(b._$, a)
            }),
            (n = [i, a]),
            (r[0] = i),
            (r[1] = a),
            (r[2] = t),
            (r[3] = n))
          : ((t = r[2]), (n = r[3])),
        (0, d.useLayoutEffect)(t, n),
        null
      )
    }
    n.d(
      t,
      {},
      {
        F: function (e) {
          let t,
            n,
            a,
            i = (0, l.c)(10),
            { children: o, file: s, savedVersion: u, onRestored: f } = e,
            h = (0, d.useId)()
          return (
            i[0] !== h ? ((t = { id: h }), (i[0] = h), (i[1] = t)) : (t = i[1]),
            i[2] !== s || i[3] !== f || i[4] !== u
              ? ((n = null == s ? null : (0, r.jsx)(w, { file: s, savedVersion: u, onRestored: f })),
                (i[2] = s),
                (i[3] = f),
                (i[4] = u),
                (i[5] = n))
              : (n = i[5]),
            i[6] !== o || i[7] !== t || i[8] !== n
              ? ((a = (0, r.jsxs)(c.Ui, { scope: b.sC, value: t, children: [n, o] })),
                (i[6] = o),
                (i[7] = t),
                (i[8] = n),
                (i[9] = a))
              : (a = i[9]),
            a
          )
        },
      },
    )
  },
  Uzui(e, t, n) {
    var r = n("alUj"),
      l = n("niyd"),
      a = n("ianF"),
      i = n("Qj3r"),
      o = n("fo2r"),
      s = n("meUz"),
      c = n("AApV"),
      d = n("Uokk"),
      u = n("LoSp"),
      f = n("g2p6"),
      h = n("ygO2"),
      m = n("RNul"),
      p = n("GaA7"),
      g = n("tSEg"),
      v = n("kfGJ"),
      y = n("YDoP")
    n.d(
      t,
      {},
      {
        Y: function (e) {
          let t,
            n,
            x,
            b,
            w,
            _,
            I,
            j,
            E = (0, l.c)(27),
            { current: C, renderPreview: S } = e,
            A = (0, o.gh)(g.GD),
            F = (0, o.Ul)(f.Sk),
            T = (0, o.Ul)(y._$),
            N = T?.previewVersion,
            k = null != T && null != N
          E[0] !== F || E[1] !== T || E[2] !== N || E[3] !== A
            ? ((t = async (e) => {
                let { signal: t } = e
                if (null == T || null == N || A.get(f.Sk) !== F) throw new a.cc()
                let n = await (0, u.fetchChatGptFileBlob)({
                  conversationId: T.file.conversationId,
                  gizmoId: T.file.gizmoId,
                  maxBytes: s.jQ,
                  signal: t,
                  target: { fileId: N.file_id, libraryFileId: T.file.libraryFileId, type: "file-id" },
                })
                if (t.aborted || A.get(f.Sk) !== F) throw new a.cc()
                let r = await p.appServices.workspaceFiles.createTemporaryFile?.({
                  bytes: new Uint8Array(await n.arrayBuffer()),
                  fileName: N.file_name,
                })
                if (null == r) throw Error("Library file version preview is unavailable")
                if (t.aborted || A.get(f.Sk) !== F)
                  throw (await p.appServices.workspaceFiles.releaseTemporaryFile?.({ path: r.path }), new a.cc())
                return { hostId: v.fI, path: r.path, title: N.file_name, versionNumber: N.version_number }
              }),
              (E[0] = F),
              (E[1] = T),
              (E[2] = N),
              (E[3] = A),
              (E[4] = t))
            : (t = E[4])
          let R = T?.file.libraryFileId,
            P = N?.file_id
          ;(E[5] !== F || E[6] !== R || E[7] !== P
            ? ((n = ["library-file-version-preview", F, R, P]), (E[5] = F), (E[6] = R), (E[7] = P), (E[8] = n))
            : (n = E[8]),
            E[9] !== k || E[10] !== t || E[11] !== n
              ? ((x = { enabled: k, gcTime: 0, queryFn: t, queryKey: n, retry: !1, staleTime: 1 / 0 }),
                (E[9] = k),
                (E[10] = t),
                (E[11] = n),
                (E[12] = x))
              : (x = E[12]))
          let { data: M, isError: H, isFetching: O, refetch: L } = (0, i.I)(x)
          ;(E[13] !== M
            ? ((b = () => {
                if (null != M)
                  return () => {
                    p.appServices.workspaceFiles.releaseTemporaryFile?.({ path: M.path })
                  }
              }),
              (w = [M]),
              (E[13] = M),
              (E[14] = b),
              (E[15] = w))
            : ((b = E[14]), (w = E[15])),
            (0, c.useEffect)(b, w))
          let U = M ?? C
          E[16] !== T || E[17] !== S || E[18] !== U
            ? ((_ = S(U, T)), (E[16] = T), (E[17] = S), (E[18] = U), (E[19] = _))
            : (_ = E[19])
          let $ = _
          return null == N || null != M
            ? $
            : (E[20] !== H || E[21] !== O || E[22] !== L
                ? ((I = (0, r.jsx)("div", {
                    className:
                      "absolute inset-x-0 top-toolbar bottom-0 z-20 flex items-center justify-center bg-surface",
                    children: H
                      ? (0, r.jsxs)("div", {
                          className: "flex flex-col items-center gap-3 px-6 text-center text-sm text-secondary",
                          children: [
                            (0, r.jsx)(d.A, {
                              id: "chatgptFilePreview.versionHistory.previewFailed",
                              defaultMessage: "Couldn\u2019t load this version",
                            }),
                            (0, r.jsx)(h.$, {
                              "aria-disabled": O,
                              color: "secondary",
                              onClick: () => {
                                O || L()
                              },
                              children: (0, r.jsx)(d.A, {
                                id: "chatgptFilePreview.versionHistory.retryPreview",
                                defaultMessage: "Retry",
                              }),
                            }),
                          ],
                        })
                      : (0, r.jsxs)("div", {
                          role: "status",
                          children: [
                            (0, r.jsx)(m.y, {}),
                            (0, r.jsx)("span", {
                              className: "sr-only",
                              children: (0, r.jsx)(d.A, {
                                id: "chatgptFilePreview.versionHistory.loadingPreview",
                                defaultMessage: "Loading file version\u2026",
                              }),
                            }),
                          ],
                        }),
                  })),
                  (E[20] = H),
                  (E[21] = O),
                  (E[22] = L),
                  (E[23] = I))
                : (I = E[23]),
              E[24] !== $ || E[25] !== I
                ? ((j = (0, r.jsxs)("div", { className: "relative h-full min-h-0", children: [$, I] })),
                  (E[24] = $),
                  (E[25] = I),
                  (E[26] = j))
                : (j = E[26]),
              j)
        },
      },
    )
  },
  SKhr(e, t, n) {
    var r = n("qwal"),
      l = n("agQa")
    let a = "data-content-search-match-id",
      i = "codex-thread-find-shadow-style",
      o = `
mark[data-search-match] {
  background-color: var(--color-chart-yellow);
  color: var(--color-text);
  border-radius: var(--radius-2xs);
}

mark[data-search-match][data-active] {
  background-color: var(--color-chart-orange);
}
`
    function s(e, t) {
      return `${e}:${t}`
    }
    function c(e) {
      return `[${a}="${j(e)}"]`
    }
    function d(e, t, n) {
      let r = j(`${t}`),
        l = "additions" === n ? "[data-additions]" : "deletions" === n ? "[data-deletions]" : null
      for (let t of e) {
        if (null != l) {
          var a
          let e =
            u({
              root: t,
              selector: `[data-line="${r}"][data-line-type="${"additions" === n ? "change-addition" : "change-deletion"}"]`,
            }) ??
            u({ root: t, selector: `${l}[data-line="${r}"]` }) ??
            u({ root: t, selector: `${l} [data-line="${r}"]` }) ??
            u({ root: t, selector: `[data-line="${r}"] ${l}` })
          if (null != e) return e
          if (
            ((a = t) instanceof HTMLElement && (a.matches("[data-additions]") || a.matches("[data-deletions]"))) ||
            null != a.querySelector("[data-additions], [data-deletions]")
          )
            continue
        }
        let e = u({ root: t, selector: `[data-line="${r}"]` })
        if (null != e) return e
      }
      return null
    }
    function u({ root: e, selector: t }) {
      if (e instanceof HTMLElement && e.matches(t)) return e
      let n = e.querySelector(t)
      return null != n ? n : null
    }
    function f(e) {
      let t = e.ownerDocument.getSelection()
      return t?.rangeCount !== 1 || t.isCollapsed ? null : t
    }
    function h(e, t) {
      let n = e.parentNode
      if (null == n) return
      let r = t?.anchorNode === e || t?.focusNode === e ? Array.from(n.childNodes).indexOf(e) : 0
      ;(_(
        t,
        e,
        () => {
          for (; e.firstChild;) n.insertBefore(e.firstChild, e)
          n.removeChild(e)
        },
        (t, l) => (t === e ? { node: n, offset: r + l } : { node: t, offset: l }),
      ),
        n instanceof HTMLElement && null != n.closest(".katex-html") && n.normalize())
    }
    function m(e) {
      let t = e.trim(),
        n = (0, r.e)(t)
      return ({ roots: e, maxMatches: r, refresh: l, foldSpaces: a }) => {
        let i = []
        for (let o of e) {
          if (!t || i.length >= r) break
          let { text: e, segments: s } = v(g(o)),
            c = a ? y(e) : e,
            { offsets: d } = n(c, r - i.length)
          i.push(...w(s, x(e, c, d), l))
        }
        return i
      }
    }
    function p(e, t) {
      let n = [e]
      if (!t.includeShadowRoots) return n
      let r = [e]
      for (; r.length > 0;) {
        let e = r.pop()
        if (null == e) continue
        let t = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT),
          l = t.currentNode
        for (; null != l;)
          (l instanceof HTMLElement &&
            null != l.shadowRoot &&
            ((function (e) {
              if (null != e.getElementById(i)) return
              let t = document.createElement("style")
              ;((t.id = i), (t.textContent = o), e.append(t))
            })(l.shadowRoot),
            n.push(l.shadowRoot),
            r.push(l.shadowRoot)),
            (l = t.nextNode()))
      }
      return n
    }
    function* g(e) {
      let t = "script, style, textarea, [hidden], [inert], [contenteditable='true'], [data-thread-find-skip]"
      if (null != (e instanceof ShadowRoot ? e.host : e).closest(t)) return
      let n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
        acceptNode: (e) =>
          e instanceof Element
            ? e.matches(t)
              ? NodeFilter.FILTER_REJECT
              : e instanceof HTMLBRElement
                ? NodeFilter.FILTER_ACCEPT
                : NodeFilter.FILTER_SKIP
            : !(e instanceof Text) ||
                0 === e.data.length ||
                null == e.parentElement ||
                e.parentElement.matches(
                  "[data-column-number], [data-line-number-content], [data-line-num], [data-line-old-num], [data-line-new-num]",
                )
              ? NodeFilter.FILTER_REJECT
              : NodeFilter.FILTER_ACCEPT,
      })
      for (let e = n.nextNode(); null != e; e = n.nextNode())
        (e instanceof Text || e instanceof HTMLBRElement) && (yield e)
    }
    function v(e) {
      let t = "",
        n = null,
        r = !1,
        l = []
      for (let a of e) {
        if (a instanceof HTMLBRElement) {
          r = !0
          continue
        }
        let e =
            a.parentElement?.closest("p, li, td, th, pre, h1, h2, h3, h4, h5, h6, blockquote, div, fieldset") ?? null,
          i = a.data,
          o = l.at(-1)
        ;(null == o || (!r && e === n) || /\s$/.test(o.data) || /^\s/.test(i) || (t += " "), (n = e), (r = !1))
        let s = t.length
        ;((t += i), l.push({ node: a, start: s, end: t.length, data: i }))
      }
      return { text: t, segments: l }
    }
    function y(e) {
      return e.trim().replace(/\s{2,}|[^\S ]/g, " ")
    }
    function x(e, t, n) {
      if (e.length === t.length || 0 === n.length) return n
      let r = /\s{2,}/g,
        l = e.length - e.trimStart().length
      r.lastIndex = l
      let a = r.exec(e)
      function i(t) {
        for (; null != a && a.index < t + l;) ((l += a[0].length - 1), (a = r.exec(e)))
        return t + l
      }
      return n.map(({ start: e, end: t }) => ({ start: i(e), end: i(t) }))
    }
    function b() {
      let e = document.createElement("mark")
      return (
        (e.className = "rounded-2xs bg-chart-yellow text-default data-[active]:bg-chart-orange"),
        (e.dataset.searchMatch = ""),
        e
      )
    }
    function w(e, t, n) {
      let r = [],
        l = e.length
      for (let a = t.length - 1; a >= 0; a -= 1) {
        let { start: i, end: o } = t[a],
          s = []
        for (; l > 0 && e[l - 1].end > i;) l--
        for (let t = l; t < e.length && e[t].start < o; t++) {
          let { node: r, start: l } = e[t]
          s.push(
            (function (e, t, n, r) {
              let l = e.parentElement
              if (0 === t && n === e.length && l?.childNodes.length === 1 && r?.staleMarks.delete(l)) return l
              let a = document.createRange()
              ;(a.setStart(e, t), a.setEnd(e, n))
              let i = b()
              return (
                _(
                  r?.selection ?? null,
                  e,
                  () => a.surroundContents(i),
                  (e, r) => (i.firstChild && t <= r && r <= n ? { node: i.firstChild, offset: r - t } : null),
                ),
                i
              )
            })(r, Math.max(0, i - l), Math.min(r.length, o - l), n),
          )
        }
        r.push(s)
      }
      return r.reverse()
    }
    function _(e, t, n, r) {
      if (!e?.anchorNode || !e.focusNode) return void n()
      let { anchorNode: l, anchorOffset: a, focusNode: i, focusOffset: o } = e,
        s = t.contains(l),
        c = t.contains(i)
      n()
      let d = s ? r(l, a) : null,
        u = c ? r(i, o) : null
      ;(d || u) &&
        e.setBaseAndExtent(
          d?.node ?? e.anchorNode,
          d?.offset ?? e.anchorOffset,
          u?.node ?? e.focusNode,
          u?.offset ?? e.focusOffset,
        )
    }
    function I(e) {
      return e instanceof HTMLElement && e.matches("mark[data-search-match]")
    }
    function j(e) {
      return "u" > typeof CSS && "function" == typeof CSS.escape
        ? CSS.escape(e)
        : e.replace(/\\/g, "\\\\").replace(/"/g, '\\"')
    }
    n.d(
      t,
      {},
      {
        AG: function (e, t) {
          e.toggleAttribute("data-active", t)
        },
        Cc: function ({ container: e, lineNumber: t, side: n, includeShadowRoots: r }) {
          return d(p(e, { includeShadowRoots: r }), t, n)
        },
        EG: function (e) {
          let t = null == e.equationIndex ? `${e.matchIndex}` : `equation:${e.equationIndex}:${e.matchIndex}`
          return `conversation:${e.turnKey}:${e.sourceItemId ?? e.unitId}:${t}`
        },
        GL: m,
        H$: y,
        IF: function (e) {
          return v(g(e)).text
        },
        Rw: c,
        Si: function (e) {
          let t = f(e)
          e.querySelectorAll("mark[data-search-match]").forEach((e) => h(e, t))
        },
        Uw: function (e) {
          return `diff:${e.path}:${e.hunkId}:${e.start}`
        },
        Xs: function (e) {
          e.querySelectorAll("mark[data-search-match]").forEach((e) => h(e, null))
        },
        Y4: async function (e, t, n, a) {
          let i = e.flatMap(({ element: e, maxMatches: t }, n) => {
              if (0 === t) return []
              let r = (e) => {
                  let { text: t, segments: r } = v(e)
                  return { targetIndex: n, segments: r, text: y(t), sourceText: t }
                },
                l = g(e),
                a = "[data-math-source]"
              if (null == e.querySelector(a) && null == e.closest(a)) return [r(l)]
              let i = [[]],
                o = !1
              for (let e of l)
                e.parentElement?.closest(a) != null ? (o = !0) : (o && (i.push([]), (o = !1)), i[i.length - 1].push(e))
              return i.map(r)
            }),
            o =
              null == n || 0 === i.length
                ? null
                : await (0, l.O)({ query: n, texts: i.map(({ text: e }) => e), maxMatches: 250 }, a)
          if (a.aborted || o?.error) return () => []
          let s = e.map(({ maxMatches: e }) => e),
            c = (0, r.e)(t),
            d = i.map(({ text: e, sourceText: t, targetIndex: n }, r) => {
              let l = null == o ? c(e, s[n]).offsets : (o.offsets[r] ?? []).slice(0, s[n])
              return ((s[n] -= l.length), x(t, e, l))
            })
          return () => {
            let t = e.map(() => [])
            return (
              i.forEach(({ segments: e, targetIndex: n }, r) => {
                0 === d[r].length ||
                  e.some(({ node: e, data: t }) => !e.isConnected || e.data !== t) ||
                  t[n].push(...w(e, d[r]))
              }),
              t
            )
          }
        },
        _S: b,
        aU: p,
        ew: d,
        gN: function (e, t) {
          let n = s(t.turnKey, t.unitId),
            r = `[data-content-search-unit-key="${j(n)}"]`
          return e.some((e) =>
            Array.from(e.addedNodes).some((e) => e instanceof Element && (e.matches(r) || null != e.querySelector(r))),
          )
        },
        j6: s,
        ki: function (e, t, n) {
          let r = { staleMarks: new Set(e.querySelectorAll("mark[data-search-match]")), selection: f(e) },
            l = m(n),
            a = /^\S+(?: \S+)+$/.test(n.trim()),
            i = t.map(({ element: e, maxMatches: t }) => {
              let n = a && "true" === e.dataset.searchMarkdown
              return l({ roots: [e], maxMatches: t, refresh: r, foldSpaces: n })
            })
          return (r.staleMarks.forEach((e) => h(e, r.selection)), i)
        },
        ly: function ({ element: e, matchId: t }) {
          e.setAttribute(a, t)
        },
        tk: function ({ container: e, matchId: t, includeShadowRoots: n }) {
          let r = c(t)
          for (let t of p(e, { includeShadowRoots: n })) {
            let e = t.querySelector(r)
            if (null != e) return e
          }
          return null
        },
        x_: function (e) {
          for (let t of e)
            if (
              !(function (e) {
                if ("childList" !== e.type) return !1
                if (I(e.target)) return !0
                let t = [...e.addedNodes, ...e.removedNodes],
                  n = !1
                for (let e of t)
                  if (!(e instanceof Text)) {
                    if (I(e)) {
                      n = !0
                      continue
                    }
                    return !1
                  }
                return n
              })(t)
            )
              return !0
          return !1
        },
      },
    )
  },
  agQa(e, t, n) {
    n.d(
      t,
      {},
      {
        O: function (e, t) {
          return new Promise((r) => {
            let l,
              a = { offsets: [], totalMatches: 0 }
            if (t?.aborted) return void r(a)
            try {
              l = new Worker(new URL(n.p + n.u(266731), n.b), Object.assign({}, { type: "module" }, { type: "module" }))
            } catch {
              r({ ...a, error: "regex-unavailable" })
              return
            }
            let i = (e) => {
                ;(clearTimeout(s), t?.removeEventListener("abort", o), l.terminate(), r(e))
              },
              o = () => i(a),
              s = setTimeout(() => i({ ...a, error: "regex-timeout" }), 1e3)
            ;(t?.addEventListener("abort", o, { once: !0 }),
              (l.onmessage = (e) => {
                i(e.data)
              }),
              (l.onerror = (e) => {
                ;(e.preventDefault(), i({ ...a, error: "regex-unavailable" }))
              }))
            try {
              l.postMessage(e)
            } catch {
              i({ ...a, error: "regex-unavailable" })
            }
          })
        },
      },
    )
  },
  ZNSO(e, t, n) {
    var r = n("alUj"),
      l = n("niyd"),
      a = n("wBBm"),
      i = n("AApV"),
      o = n("VsZQ"),
      s = n("Uokk"),
      c = n("ygO2"),
      d = n("evwP"),
      u = n("zOE4"),
      f = n("Lh3v")
    n.d(
      t,
      {},
      {
        z: function (e) {
          let t,
            n,
            h,
            m,
            p,
            g,
            v,
            y,
            x = (0, l.c)(19),
            { request: b, onReady: w } = e,
            _ = (0, o.A)(),
            I = (0, i.useRef)(null)
          ;(x[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = () => () => I.current?.abort()), (n = []), (x[0] = t), (x[1] = n))
            : ((t = x[0]), (n = x[1])),
            (0, i.useEffect)(t, n),
            x[2] !== b ? ((h = { mutationFn: (e) => (0, f.rd)(b, e), retry: !1 }), (x[2] = b), (x[3] = h)) : (h = x[3]))
          let { mutate: j, isPending: E, isError: C } = (0, a.n)(h)
          if (E) {
            let e, t
            return (
              x[4] !== _
                ? ((e = _.formatMessage({ id: "hostedFile.reconnecting", defaultMessage: "Reconnecting\u2026" })),
                  (x[4] = _),
                  (x[5] = e))
                : (e = x[5]),
              x[6] !== e
                ? ((t = (0, r.jsx)(u.LoadingPage, { delay: !1, status: e })), (x[6] = e), (x[7] = t))
                : (t = x[7]),
              t
            )
          }
          return (
            x[8] !== C
              ? ((m = C
                  ? (0, r.jsx)(s.A, {
                      id: "hostedFile.reconnectFailed",
                      defaultMessage: "Couldn\u2019t reconnect to the cloud environment",
                    })
                  : (0, r.jsx)(s.A, {
                      id: "hostedFile.environmentPaused",
                      defaultMessage: "This cloud environment is paused",
                    })),
                (x[8] = C),
                (x[9] = m))
              : (m = x[9]),
            x[10] !== j || x[11] !== w
              ? ((p = () => {
                  ;((I.current = new AbortController()), j(I.current.signal, { onSuccess: w }))
                }),
                (x[10] = j),
                (x[11] = w),
                (x[12] = p))
              : (p = x[12]),
            x[13] === Symbol.for("react.memo_cache_sentinel")
              ? ((g = (0, r.jsx)(s.A, { id: "hostedFile.reconnect", defaultMessage: "Reconnect" })), (x[13] = g))
              : (g = x[13]),
            x[14] !== p
              ? ((v = (0, r.jsx)(c.$, { color: "secondary", onClick: p, children: g })), (x[14] = p), (x[15] = v))
              : (v = x[15]),
            x[16] !== m || x[17] !== v
              ? ((y = (0, r.jsxs)(d.W, { className: "h-full flex-col gap-3", children: [m, v] })),
                (x[16] = m),
                (x[17] = v),
                (x[18] = y))
              : (y = x[18]),
            y
          )
        },
      },
    )
  },
  aPiu(e, t, n) {
    var r = n("alUj"),
      l = n("niyd"),
      a = n("fo2r"),
      i = n("Sd8U"),
      o = n("uHE8"),
      s = n("tSEg")
    n.d(
      t,
      {},
      {
        y: function (e) {
          let t,
            n,
            c = (0, l.c)(7),
            { children: d } = e,
            u = (0, a.gh)(s.GD)
          if ("home" === u.value.routeKind) {
            let e
            return (c[0] !== d ? ((e = (0, r.jsx)(o.A, { children: d })), (c[0] = d), (c[1] = e)) : (e = c[1]), e)
          }
          c[2] !== u
            ? ((t = (0, i.Oq)(u)?.getOwnValue(i.PR) ?? (0, i.CN)(u.value, void 0, u.value.clientThreadId)),
              (c[2] = u),
              (c[3] = t))
            : (t = c[3])
          let f = t
          return (
            c[4] !== d || c[5] !== f
              ? ((n = (0, r.jsx)(a.Ui, { scope: i.PR, value: f, children: d })), (c[4] = d), (c[5] = f), (c[6] = n))
              : (n = c[6]),
            n
          )
        },
      },
    )
  },
  sGpZ(e, t, n) {
    var r = n("Bbed")
    let l = (0, r._)(() =>
        n
          .e(578765)
          .then(() => n("qIkV"))
          .then(({ ReadingFocusMessage: e }) => e),
      ),
      a = (0, r._)(() =>
        n
          .e(738131)
          .then(() => n("dzXi"))
          .then(({ ReadingFocusCoordinator: e }) => e),
      ),
      i = (0, r._)(() =>
        n
          .e(803100)
          .then(() => n("gz93"))
          .then(({ ReadingControlsSurface: e }) => e),
      )
    n.d(t, {}, { BR: a, Ct: l, Gb: i })
  },
  MgCe(e, t, n) {
    var r = n("alUj"),
      l = n("niyd"),
      a = n("AApV"),
      i = n("sGpZ")
    n.d(
      t,
      {},
      {
        x: function (e) {
          let t,
            n,
            o,
            s = (0, l.c)(8),
            { children: c, size: d, speaker: u } = e,
            f = void 0 === u ? "assistant" : u,
            h = (0, a.useRef)(null)
          return (
            s[0] !== c
              ? ((t = (0, r.jsx)("div", {
                  "data-reading-focus-content": "",
                  ref: h,
                  className: "flow-root min-w-0",
                  children: c,
                })),
                (s[0] = c),
                (s[1] = t))
              : (t = s[1]),
            s[2] !== d || s[3] !== f
              ? ((n = "off" !== d ? (0, r.jsx)(i.Ct, { contentRef: h, size: d, speaker: f }) : null),
                (s[2] = d),
                (s[3] = f),
                (s[4] = n))
              : (n = s[4]),
            s[5] !== t || s[6] !== n
              ? ((o = (0, r.jsxs)("div", { "data-reading-focus-message": "", children: [t, n] })),
                (s[5] = t),
                (s[6] = n),
                (s[7] = o))
              : (o = s[7]),
            o
          )
        },
      },
    )
  },
  QMnG(e, t, n) {
    var r = n("alUj"),
      l = n("niyd"),
      a = n("fo2r"),
      i = n("egOE"),
      o = n("dJBt"),
      s = n("OWtl")
    n.d(
      t,
      {},
      {
        m: function (e) {
          let t,
            n,
            c = (0, l.c)(6),
            { fileId: d } = e,
            u = (0, a.gh)(s.u)
          return (
            c[0] !== d || c[1] !== u
              ? ((t = () => (0, i.nC)(u, `file:${d}`)), (c[0] = d), (c[1] = u), (c[2] = t))
              : (t = c[2]),
            c[3] !== d || c[4] !== t
              ? ((n = (0, r.jsx)(o.X, { requireVisibleAtPaint: !0, onPaint: t }, d)),
                (c[3] = d),
                (c[4] = t),
                (c[5] = n))
              : (n = c[5]),
            n
          )
        },
      },
    )
  },
  tmlN(e, t, n) {
    var r = n("alUj"),
      l = n("niyd"),
      a = n("mBJV"),
      i = n("LPKZ"),
      o = n.n(i),
      s = n("fo2r"),
      c = n("AApV"),
      d = n("Uokk"),
      u = n("vkud"),
      f = n("ue6n"),
      h = n("MM0V"),
      m = n("Bbed"),
      p = n("j6Ud"),
      g = n("yGJW"),
      v = n("OWtl"),
      y = n("sZWC"),
      x = n("e71N"),
      b = n("QMnG")
    let w = (0, m._)(
      () =>
        Promise.all([n.e(490915), n.e(473403), n.e(115432), n.e(90400)])
          .then(() => n("mHsW"))
          .then((e) => e.WorkspaceHtmlPreviewContent),
      { fallback: (e) => e.loadingFallback, errorFallback: (e) => e.errorFallback },
    )
    function _(e) {
      let t,
        n,
        i,
        u,
        f,
        m = (0, l.c)(23),
        {
          fileName: _,
          fileId: I,
          content: j,
          sharedFrameKey: E,
          showErrorAlert: C,
          onDownload: S,
          workspaceFile: A,
          networkAccessEnabled: F,
        } = e,
        T = (0, s.gh)(v.u),
        [N, k] = (0, c.useState)(!1),
        [R, P] = (0, c.useState)(null)
      m[0] !== j || m[1] !== S || m[2] !== T
        ? ((t = () => ({
            onRunStart: (e) => {
              let { signal: t } = e
              ;(P(null), k(!1))
              let n = (e) => {
                ;(0, g.yy)(T, a.Zuf, { category: e, previewHost: "apps", previewLanguage: "html" })
              }
              n("html.file_preview_started")
              let r = !1
              return {
                onReady: () => {
                  t.aborted || r || P(j)
                },
                onPrintRequested: null == S ? void 0 : () => k(!0),
                onComplete: o(),
                onContentMeasured: o(),
                onContentUpdated: o(),
                onFailure: () => {
                  t.aborted || r || ((r = !0), P(null), n("html.file_preview_failed"))
                },
              }
            },
          })),
          (m[0] = j),
          (m[1] = S),
          (m[2] = T),
          (m[3] = t))
        : (t = m[3])
      let M = t,
        H = F ? y.R : y.p
      return (
        m[4] !== j || m[5] !== I || m[6] !== R
          ? ((n = null != I && R === j ? (0, r.jsx)(b.m, { fileId: I }) : null),
            (m[4] = j),
            (m[5] = I),
            (m[6] = R),
            (m[7] = n))
          : (n = m[7]),
        m[8] !== S || m[9] !== N
          ? ((i =
              N && null != S
                ? (0, r.jsx)("div", {
                    className: "absolute inset-x-2 bottom-2 z-40",
                    children: (0, r.jsx)(h.l, {
                      role: "status",
                      ariaLive: "polite",
                      content: (0, r.jsx)(d.A, {
                        id: "libraryHtmlPreview.printInBrowser",
                        defaultMessage: "To print or save a PDF, download this file and open it in your browser",
                      }),
                      primaryCtaText: (0, r.jsx)(d.A, {
                        id: "libraryHtmlPreview.downloadHtml",
                        defaultMessage: "Download HTML",
                      }),
                      onPrimaryCtaClick: () => {
                        ;(k(!1), S())
                      },
                    }),
                  })
                : null),
            (m[8] = S),
            (m[9] = N),
            (m[10] = i))
          : (i = m[10]),
        m[11] !== j || m[12] !== M || m[13] !== _ || m[14] !== H || m[15] !== E || m[16] !== C || m[17] !== A
          ? ((u =
              null != A
                ? (0, r.jsx)(w, { ...A, contents: j, createRenderObserver: M, sandboxDocument: H, showErrorAlert: C })
                : (0, r.jsx)(x.VisualizationDirectiveRenderer, {
                    attributes: { path: _ },
                    createRenderObserver: M,
                    embeddedHtml: j,
                    embeddedMaxLength: p.ARTIFACT_PREVIEW_MAX_BYTES,
                    embeddedFillContainer: !0,
                    presentation: "app-block",
                    sandboxDocument: H,
                    showEmbeddedErrorAlert: C,
                    sharedFrame: null == E ? void 0 : { key: E, surface: "panel" },
                    onSendFollowUpMessage: null,
                    title: _,
                  })),
            (m[11] = j),
            (m[12] = M),
            (m[13] = _),
            (m[14] = H),
            (m[15] = E),
            (m[16] = C),
            (m[17] = A),
            (m[18] = u))
          : (u = m[18]),
        m[19] !== n || m[20] !== i || m[21] !== u
          ? ((f = (0, r.jsxs)(r.Fragment, { children: [n, i, u] })), (m[19] = n), (m[20] = i), (m[21] = u), (m[22] = f))
          : (f = m[22]),
        f
      )
    }
    n.d(
      t,
      {},
      {
        y: function (e) {
          let t,
            n = (0, l.c)(5),
            a = (0, s.Ul)(f.t)
          if ("allowed" !== a.status) {
            let e
            return (
              n[0] !== a.status
                ? ((e = (0, r.jsx)(u.h, { status: a.status })), (n[0] = a.status), (n[1] = e))
                : (e = n[1]),
              e
            )
          }
          return (
            n[2] !== a.networkAccessEnabled || n[3] !== e
              ? ((t = (0, r.jsx)(_, { ...e, networkAccessEnabled: a.networkAccessEnabled })),
                (n[2] = a.networkAccessEnabled),
                (n[3] = e),
                (n[4] = t))
              : (t = n[4]),
            t
          )
        },
      },
    )
  },
  SqqO(e, t, n) {
    var r = n("zkY4"),
      l = n("meUz")
    let a = /^data:(?:audio|image|video)\//i
    function i(e) {
      let t = e.match(/^data:([^;,]+)/i)
      if (null != t) return t[1] ?? null
      let n = (0, r.lookup)(e)
      return "string" == typeof n ? n : null
    }
    function o(e) {
      let t
      try {
        t = new URL(e)
      } catch {
        return !1
      }
      return "http:" === t.protocol || "https:" === t.protocol
    }
    n.d(
      t,
      {},
      {
        EL: function (e) {
          let t
          try {
            t = new URL(e)
          } catch {
            return null
          }
          return "https:" === t.protocol && "img.shields.io" === t.hostname && t.pathname.startsWith("/badge/")
            ? (t.pathname.match(/^\/badge\/(P[0-9]+)(?:-|$)/)?.[1] ?? null)
            : null
        },
        KO: function (e) {
          return "P0" === e
            ? "bg-chart-red text-white"
            : "P1" === e
              ? "bg-chart-orange text-white"
              : "bg-text/5 text-default"
        },
        M0: function (e) {
          return !!e.startsWith("//") || o(e)
        },
        Ws: o,
        X9: function ({ contentsBase64: e, mimeType: t, path: n }) {
          let r = t ?? i(n) ?? "application/octet-stream"
          return `data:${r};base64,${e}`
        },
        sJ: function (e) {
          if (!a.test(e) && !(0, l.cxl)(e)) return "image"
          let t = i(e)
          return t?.startsWith("audio/") ? "audio" : t?.startsWith("video/") ? "video" : "image"
        },
      },
    )
  },
  HWQc(e, t, n) {
    var r = n("alUj"),
      l = n("niyd"),
      a = n("KoXI"),
      i = n("on57"),
      o = n("AApV"),
      s = n("Uokk"),
      c = n("UxN3"),
      d = n("PTWq"),
      u = n("tKUf"),
      f = n("GwrJ")
    function h(e) {
      let t,
        n,
        u,
        f,
        h,
        g,
        v = (0, l.c)(15),
        { entries: y } = e,
        [x, b] = (0, o.useState)(!1),
        w = y.length > 8
      v[0] !== y || v[1] !== x || v[2] !== w
        ? ((t = w && !x ? y.slice(0, 8) : y), (v[0] = y), (v[1] = x), (v[2] = w), (v[3] = t))
        : (t = v[3])
      let _ = t
      return (
        v[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, r.jsx)("div", {
              className: "mb-2 font-medium text-secondary",
              children: (0, r.jsx)(s.A, { id: "markdown.metadata.title", defaultMessage: "Metadata" }),
            })),
            (v[4] = n))
          : (n = v[4]),
        v[5] !== _ ? ((u = _.map(p)), (v[5] = _), (v[6] = u)) : (u = v[6]),
        v[7] !== u
          ? ((f = (0, r.jsx)("dl", {
              className: "grid grid-cols-[minmax(0,8rem)_minmax(0,1fr)] gap-x-3 gap-y-1.5",
              children: u,
            })),
            (v[7] = u),
            (v[8] = f))
          : (f = v[8]),
        v[9] !== x || v[10] !== w
          ? ((h = w
              ? (0, r.jsxs)("button", {
                  type: "button",
                  "aria-expanded": x,
                  className:
                    "mt-1.5 inline-flex cursor-interaction items-center gap-1 text-secondary hover:text-default",
                  onClick: () => {
                    b(m)
                  },
                  children: [
                    (0, r.jsx)("span", {
                      children: x
                        ? (0, r.jsx)(s.A, { id: "markdown.metadata.showLess", defaultMessage: "Show less" })
                        : (0, r.jsx)(s.A, { id: "markdown.metadata.showMore", defaultMessage: "Show more" }),
                    }),
                    (0, r.jsx)(c.bF, {
                      className: (0, i.A)("transition-transform", x ? "rotate-180" : "rotate-0"),
                      "aria-hidden": !1,
                      asset16: a.K,
                      legacyIcon: d.A,
                      legacyClassName: "icon-2xs",
                    }),
                  ],
                })
              : null),
            (v[9] = x),
            (v[10] = w),
            (v[11] = h))
          : (h = v[11]),
        v[12] !== f || v[13] !== h
          ? ((g = (0, r.jsxs)("div", {
              className: "mb-3 rounded-md border border-border/60 bg-text/5 px-3 py-2 text-xs",
              children: [n, f, h],
            })),
            (v[12] = f),
            (v[13] = h),
            (v[14] = g))
          : (g = v[14]),
        g
      )
    }
    function m(e) {
      return !e
    }
    function p(e, t) {
      return (0, r.jsxs)(
        "div",
        {
          className: "contents",
          children: [
            (0, r.jsx)("dt", { className: "truncate font-mono text-secondary", title: e.key, children: e.key }),
            (0, r.jsx)("dd", { className: "min-w-0 text-default", children: (0, r.jsx)(g, { value: e.value }) }),
          ],
        },
        `${e.key}-${t}`,
      )
    }
    function g(e) {
      let t,
        n = (0, l.c)(6),
        { value: a } = e
      if (Array.isArray(a)) {
        let e, t
        return (
          n[0] !== a ? ((e = a.map(v)), (n[0] = a), (n[1] = e)) : (e = n[1]),
          n[2] !== e
            ? ((t = (0, r.jsx)("span", { className: "flex min-w-0 flex-wrap gap-1", children: e })),
              (n[2] = e),
              (n[3] = t))
            : (t = n[3]),
          t
        )
      }
      let i = 0 === a.length ? '""' : a
      return (
        n[4] !== i
          ? ((t = (0, r.jsx)("span", { className: "font-mono break-words", children: i })), (n[4] = i), (n[5] = t))
          : (t = n[5]),
        t
      )
    }
    function v(e, t) {
      return (0, r.jsx)(
        "span",
        {
          className: "max-w-full rounded-sm bg-text/10 px-1.5 py-0.5 font-mono break-words",
          children: 0 === e.length ? '""' : e,
        },
        `${e}-${t}`,
      )
    }
    n.d(
      t,
      {},
      {
        EQ: h,
        ND: function (e) {
          let t,
            n,
            a = (0, l.c)(7),
            { background: o, className: s, children: c, overflow: d } = e,
            u = "normal" === (void 0 === o ? "subtle" : o) ? "bg-surface" : "bg-text/5",
            f = "auto" === (void 0 === d ? "clip" : d) ? "overflow-auto" : "overflow-clip"
          return (
            a[0] !== s || a[1] !== u || a[2] !== f
              ? ((t = (0, i.A)("relative rounded-lg", u, f, s)), (a[0] = s), (a[1] = u), (a[2] = f), (a[3] = t))
              : (t = a[3]),
            a[4] !== c || a[5] !== t
              ? ((n = (0, r.jsx)("div", { className: t, children: c })), (a[4] = c), (a[5] = t), (a[6] = n))
              : (n = a[6]),
            n
          )
        },
        T: function (e) {
          let t,
            n,
            a,
            i,
            o = (0, l.c)(15),
            {
              enableMetadataPreview: s,
              markdown: c,
              conversationId: d,
              cwd: m,
              hideCodeBlocks: p,
              hostId: g,
              isStreaming: v,
            } = e,
            y = void 0 !== s && s,
            x = void 0 === d ? null : d,
            b = void 0 === m ? null : m,
            w = void 0 !== v && v
          o[0] !== y || o[1] !== c ? ((t = y ? (0, u.x)(c) : null), (o[0] = y), (o[1] = c), (o[2] = t)) : (t = o[2])
          let _ = t,
            I = _?.body ?? c
          return (
            o[3] !== _
              ? ((n = null != _ && _.entries.length > 0 ? (0, r.jsx)(h, { entries: _.entries }) : null),
                (o[3] = _),
                (o[4] = n))
              : (n = o[4]),
            o[5] !== x || o[6] !== b || o[7] !== p || o[8] !== g || o[9] !== w || o[10] !== I
              ? ((a = (0, r.jsx)(f.K, {
                  className: "text-size-chat",
                  conversationId: x,
                  hideCodeBlocks: p,
                  hostId: g,
                  isStreaming: w,
                  cwd: b,
                  children: I,
                })),
                (o[5] = x),
                (o[6] = b),
                (o[7] = p),
                (o[8] = g),
                (o[9] = w),
                (o[10] = I),
                (o[11] = a))
              : (a = o[11]),
            o[12] !== n || o[13] !== a
              ? ((i = (0, r.jsxs)("div", { className: "px-4 py-3", children: [n, a] })),
                (o[12] = n),
                (o[13] = a),
                (o[14] = i))
              : (i = o[14]),
            i
          )
        },
      },
    )
  },
  sJSS(e, t, n) {
    n.d(t, { C: () => H })
    var r = n("alUj"),
      l = n("niyd"),
      a = n("JyQW")
    let i = (0, n("xvF4").a)({
      name: "generate-edit-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.565308, y: 0.640625, width: 12.538544, height: 14.716797 },
        visualBounds: { x: 1.565308, y: 0.640625, width: 12.538544, height: 14.716797 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.565308, y: 0.640625, width: 12.538544, height: 14.716797 },
        center: { x: 7.83458, y: 7.999024 },
        insets: { top: 0.640625, right: 1.896148, bottom: 0.642578, left: 1.565308 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.83458, y: 7.999024 }, foreground: { x: 7.83458, y: 7.999024 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M2.3375 7.5125c0.2875 0 0.525 0.2375 0.525 0.525v2.6625c0 0.8875 0.7125 1.6125 1.6 1.6125h7.95l-1.1-1.1125c-0.2-0.2-0.2-0.5375 0-0.7375 0.2-0.2125 0.5375-0.2125 0.7375 0l1.825 1.825c0.3 0.3 0.3 0.7875 0 1.0875l-1.825 1.825c-0.2 0.2125-0.5375 0.2125-0.7375 0-0.2-0.2-0.2-0.5375 0-0.7375l1.1-1.1h-7.95c-1.4625 0-2.65-1.2-2.65-2.6625v-2.6625c0-0.2875 0.225-0.525 0.525-0.525z" fill="currentColor"/> <path d="M8.6625 8.8875c0.3 0 0.525 0.2375 0.525 0.525 0 0.3-0.225 0.525-0.525 0.525h-3c-0.2875 0-0.525-0.225-0.525-0.525 0-0.2875 0.2375-0.525 0.525-0.525h3z" fill="currentColor"/> <path d="M3.6125 0.8c0.2125-0.2125 0.5375-0.2125 0.75 0 0.2 0.2 0.2 0.5375 0 0.7375l-1.1125 1.1h7.95c1.475 0 2.6625 1.1875 2.6625 2.6625v2.6625c0 0.2875-0.2375 0.525-0.525 0.525-0.2875 0-0.525-0.2375-0.525-0.525v-2.6625c0-0.8875-0.725-1.6125-1.6125-1.6125h-7.95l1.1125 1.1125c0.2 0.2 0.2 0.5375 0 0.7375-0.2125 0.2-0.5375 0.2-0.75 0l-1.825-1.825c-0.3-0.3-0.3-0.7875 0-1.1l1.825-1.8125z" fill="currentColor"/> <path d="M10.3375 6.0625c0.2875 0 0.525 0.2375 0.525 0.525 0 0.2875-0.2375 0.525-0.525 0.525h-4.675c-0.2875 0-0.525-0.2375-0.525-0.525 0-0.2875 0.2375-0.525 0.525-0.525h4.675z" fill="currentColor"/>',
      ],
    })
    var o = n("yn6f"),
      s = n("fo2r"),
      c = n("AApV"),
      d = n("H5Qk"),
      u = n("VsZQ"),
      f = n("SPnB"),
      h = n("ygO2"),
      m = n("fUne"),
      p = n("mUDD"),
      g = n("UxN3"),
      v = n("ahQQ"),
      y = n("tSEg"),
      x = n("MZ1a"),
      b = n("NRR1"),
      w = n("CWeU"),
      _ = n("Kktf"),
      I = n("rxj0"),
      j = n("cNwL"),
      E = n("jAnS"),
      C = n("Qw5s"),
      S = n("SGsN"),
      A = n("svjy"),
      F = n("nlNF"),
      T = n("e1xH"),
      N = n("atZq"),
      k = n("hEJC")
    n("R5J4")
    let R = (0, s.i1)(y.GD, (e, { get: t, scope: n }) => {
      let r = n.value
      if (!t(T.x2) || t(y.Rj) || (0, E.CV)(r.search ?? "")) return !1
      let l = e ?? ("chatgpt-thread" === r.routeKind || "home" === r.routeKind ? (0, y.n1)(r) : null)
      return null == l || (!t(_.yq, l) && !t(I.Dr, l))
    })
    async function P(e, t, r, l) {
      let a = (0, b.hI)(e, e.get(b.DO), void 0, e.get(b.jv), e.get(b.$M)),
        i = AbortSignal.any([a.signal, l]),
        o = () => !i.aborted && (0, F.Hj)(e) && e.get(R, r.conversationId ?? null)
      try {
        let l = r.title ?? (0, j.KX)(r.filename),
          a = await r.markdown(i, e.get(A.g))
        if (null == a) throw Error("file_content_unavailable")
        if (a.length > 5e5) throw RangeError("page_import_character_limit")
        if (null != r.libraryFileId) {
          let { convertLibraryMarkdown: s } = await Promise.all([
            n.e(490057),
            n.e(434505),
            n.e(6085),
            n.e(787498),
          ]).then(() => n("IHb7"))
          t &&
            o() &&
            (await s(e, { ...r, library: t, libraryFileId: r.libraryFileId, title: l, markdown: a, preview: i }))
        } else
          await (async function (e, t, r, l) {
            var a, i, o
            let s,
              c,
              { startPageTabCreation: d, getInitialDocument: u } = await Promise.resolve().then(() => n("igBs")),
              f = !(function (e) {
                let { pathname: t } = e.value
                return !e.get(N.lX) && ((0, k.Sv)(t) || "/library" === t || t.startsWith("/library/"))
              })(e)
                ? null
                : await n.e(461515).then(() => n("s4OC"))
            if (!l()) return
            if (null != f) {
              let t = u(r.markdown)
              if (null == t) throw RangeError("page_import_update_limit")
              f.createAndOpenPage(e, void 0, { content: { title: r.title, initialDocument: t } })
              return
            }
            let { replaceTabId: h, draftReplacement: m } = t
            if (null != m && e.get(C.sK, m.uploadId)?.pending) return
            let p = d(e, { content: r, replaceTabId: h }, (n) => {
              ;(0, F.Hj)(e) && e.get(R, t.conversationId ?? null) && m?.replace(n, r.title)
            })
            null != p &&
              (t.onOpened?.(),
              null != m &&
                ((a = e),
                (i = m.uploadId),
                (o = p.completion),
                (s = Symbol()),
                (0, C.fh)(a, i, { generation: a.get(w.EE), token: s, pending: !0 }),
                (c = () => {
                  a.get(C.sK, i)?.token === s && (0, C.fh)(a, i, null)
                }),
                o.then(c, c)))
          })(e, r, { title: l, markdown: a }, o)
      } catch (n) {
        var s, c
        let t
        o() &&
          ((s = e),
          (c = n),
          (t = s.get(A.g)),
          s
            .get(S.Id)
            .danger(
              c instanceof RangeError
                ? t.formatMessage({
                    id: "artifactHandoff.fileCopyTooLarge",
                    defaultMessage: "This file is too large to copy to a Page",
                  })
                : t.formatMessage({
                    id: "artifactHandoff.editFileAsPageError",
                    defaultMessage: "Couldn\u2019t copy this file\u2019s text to a Page",
                  }),
              { errorAnalytics: { toastId: "artifactHandoff.editFileAsPageError" } },
            ))
      } finally {
        a.stop()
      }
    }
    let M = (0, d.YK)({
      title: { id: "artifactHandoff.convertMarkdownTitle", defaultMessage: "Convert {filename} to a page?" },
      description: {
        id: "artifactHandoff.convertLibraryMarkdownDescription",
        defaultMessage:
          "After the page is saved, the Markdown file will move to Trash. You can restore it for 30 days.",
      },
      confirm: { id: "artifactHandoff.confirmConvertMarkdown", defaultMessage: "Convert" },
    })
    function H(e) {
      let t,
        n,
        a,
        i = (0, l.c)(25),
        o = (0, s.gh)(y.GD),
        c = (0, s._U)(R, e.conversationId ?? null),
        d = (0, s.Ul)(b.DO),
        u = (0, s.Ul)(b.jv),
        h = (0, s.Ul)(null != e.libraryFileId ? f.chatGptAuthenticatedUserId$ : null)
      if (!c || null == d || (null != e.libraryFileId && null == h)) return null
      i[0] !== d || i[1] !== u || i[2] !== e.conversationId || i[3] !== e.filename
        ? ((t = JSON.stringify([d, u, e.conversationId, e.filename])),
          (i[0] = d),
          (i[1] = u),
          (i[2] = e.conversationId),
          (i[3] = e.filename),
          (i[4] = t))
        : (t = i[4])
      let m = t
      if (null != e.libraryFileId) {
        let t, n, l, a
        return (
          i[5] !== d || i[6] !== h
            ? ((t = { accountId: d, userId: h }), (i[5] = d), (i[6] = h), (i[7] = t))
            : (t = i[7]),
          i[8] !== e || i[9] !== o ? ((n = (t, n) => P(o, t, e, n)), (i[8] = e), (i[9] = o), (i[10] = n)) : (n = i[10]),
          i[11] !== e || i[12] !== m || i[13] !== n
            ? ((l = (0, r.jsx)(O, { file: e, create: n }, m)), (i[11] = e), (i[12] = m), (i[13] = n), (i[14] = l))
            : (l = i[14]),
          i[15] !== t || i[16] !== l
            ? ((a = (0, r.jsx)(s.Ui, { scope: v.oD, value: t, children: l })), (i[15] = t), (i[16] = l), (i[17] = a))
            : (a = i[17]),
          a
        )
      }
      return (
        i[18] !== e || i[19] !== o
          ? ((n = (t) => P(o, null, e, t)), (i[18] = e), (i[19] = o), (i[20] = n))
          : (n = i[20]),
        i[21] !== e || i[22] !== m || i[23] !== n
          ? ((a = (0, r.jsx)(L, { file: e, create: n }, m)), (i[21] = e), (i[22] = m), (i[23] = n), (i[24] = a))
          : (a = i[24]),
        a
      )
    }
    function O(e) {
      let t,
        n,
        a = (0, l.c)(6),
        { file: i, create: o } = e,
        c = (0, s.gh)(v.oD)
      return (
        a[0] !== o || a[1] !== c ? ((t = (e) => o(c, e)), (a[0] = o), (a[1] = c), (a[2] = t)) : (t = a[2]),
        a[3] !== i || a[4] !== t
          ? ((n = (0, r.jsx)(L, { file: i, create: t })), (a[3] = i), (a[4] = t), (a[5] = n))
          : (n = a[5]),
        n
      )
    }
    function L(e) {
      let t,
        n,
        s,
        d,
        f,
        v,
        y,
        b,
        w,
        _,
        I,
        j,
        E,
        C = (0, l.c)(38),
        { file: S, create: A } = e,
        F = (0, u.A)(),
        T = (0, c.useRef)(null)
      ;(C[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = () => () => T.current?.abort()), (n = []), (C[0] = t), (C[1] = n))
        : ((t = C[0]), (n = C[1])),
        (0, c.useLayoutEffect)(t, n))
      let [N, k] = (0, c.useState)("idle"),
        R = null != S.libraryFileId ? M : S.confirmation,
        P = null != S.libraryFileId || null != S.draftReplacement
      C[2] !== P || C[3] !== F
        ? ((s = P
            ? F.formatMessage({ id: "artifactHandoff.convertMarkdown", defaultMessage: "Convert to page" })
            : F.formatMessage({ id: "artifactHandoff.editFileAsPage", defaultMessage: "Edit as Page" })),
          (C[2] = P),
          (C[3] = F),
          (C[4] = s))
        : (s = C[4])
      let H = s
      C[5] !== R || C[6] !== S.filename || C[7] !== F
        ? ((d = R && F.formatMessage(R.title, { filename: S.filename })),
          (C[5] = R),
          (C[6] = S.filename),
          (C[7] = F),
          (C[8] = d))
        : (d = C[8])
      let O = d
      C[9] === Symbol.for("react.memo_cache_sentinel") ? ((f = () => k("idle")), (C[9] = f)) : (f = C[9])
      let L = f
      C[10] !== A || C[11] !== S.disabled
        ? ((v = () => {
            if (T.current || S.disabled) return
            let e = new AbortController()
            ;((T.current = e),
              k("opening"),
              A(e.signal).finally(() => {
                ;((T.current = null), k("idle"))
              }))
          }),
          (C[10] = A),
          (C[11] = S.disabled),
          (C[12] = v))
        : (v = C[12])
      let U = v,
        $ = "opening" === N
      return (
        C[13] !== R || C[14] !== U
          ? ((y = R ? () => k("confirm") : U), (C[13] = R), (C[14] = U), (C[15] = y))
          : (y = C[15]),
        C[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((b = (0, r.jsx)(g.b5, { icon: { assets: { 16: i, 20: o.W } } })), (C[16] = b))
          : (b = C[16]),
        C[17] !== H
          ? ((w = (0, r.jsx)("span", {
              "data-popcorn-header-action-label": !0,
              "data-viewer-header-collapsible": !0,
              children: H,
            })),
            (C[17] = H),
            (C[18] = w))
          : (w = C[18]),
        C[19] !== S.disabled || C[20] !== H || C[21] !== w || C[22] !== $ || C[23] !== y
          ? ((_ = (0, r.jsxs)(x.DW, {
              "aria-label": H,
              disabled: S.disabled,
              loading: $,
              onClick: y,
              children: [b, w],
            })),
            (C[19] = S.disabled),
            (C[20] = H),
            (C[21] = w),
            (C[22] = $),
            (C[23] = y),
            (C[24] = _))
          : (_ = C[24]),
        C[25] !== H || C[26] !== _
          ? ((I = (0, r.jsx)(a.m, { content: H, children: _ })), (C[25] = H), (C[26] = _), (C[27] = I))
          : (I = C[27]),
        C[28] !== R || C[29] !== S.disabled || C[30] !== F || C[31] !== U || C[32] !== N || C[33] !== O
          ? ((j =
              "confirm" === N &&
              R &&
              (0, r.jsx)(m.lG, {
                open: !0,
                onOpenChange: L,
                size: "compact",
                showDialogClose: !1,
                children: (0, r.jsxs)(p.R4, {
                  as: "form",
                  onSubmit: (e) => {
                    ;(e.preventDefault(), U())
                  },
                  children: [
                    (0, r.jsx)(p.OO, {
                      children: (0, r.jsx)(p.c7, {
                        title: (0, r.jsx)(m.L3, { className: "contents", children: O }),
                        subtitle: (0, r.jsx)(m.rr, { className: "contents", children: F.formatMessage(R.description) }),
                      }),
                    }),
                    (0, r.jsx)(p.OO, {
                      children: (0, r.jsxs)(p.Es, {
                        children: [
                          (0, r.jsx)(h.$, {
                            color: "secondary",
                            type: "button",
                            onClick: L,
                            children: F.formatMessage({
                              id: "artifactHandoff.cancelFileCopy",
                              defaultMessage: "Cancel",
                            }),
                          }),
                          (0, r.jsx)(h.$, {
                            color: "primary",
                            type: "submit",
                            disabled: S.disabled,
                            children: F.formatMessage(R.confirm),
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              })),
            (C[28] = R),
            (C[29] = S.disabled),
            (C[30] = F),
            (C[31] = U),
            (C[32] = N),
            (C[33] = O),
            (C[34] = j))
          : (j = C[34]),
        C[35] !== I || C[36] !== j
          ? ((E = (0, r.jsxs)(r.Fragment, { children: [I, j] })), (C[35] = I), (C[36] = j), (C[37] = E))
          : (E = C[37]),
        E
      )
    }
  },
  d4T2(e, t, n) {
    var r = n("alUj"),
      l = n("H5Qk"),
      a = n("sJSS")
    let i = (0, l.YK)({
      title: { id: "artifactHandoff.editFileAsPageTitle", defaultMessage: "Create a Page from this file?" },
      description: {
        id: "artifactHandoff.editDocxAsPageDescription",
        defaultMessage:
          "ChatGPT will save a copy of the body text and basic formatting. Images and page layout stay in the original file.",
      },
      confirm: { id: "artifactHandoff.createFileCopy", defaultMessage: "Create Page" },
    })
    n.d(
      t,
      {},
      {
        q: function (e) {
          let { content: t } = e
          if (
            null == t ||
            e.isError ||
            e.isFetching ||
            !(function ({ source: e, providerFile: t, versionHistory: n }) {
              return !n?.isOpen && null == t && e?.sharedConversationId == null && !e?.artifactInteractionExcluded
            })(e)
          )
            return null
          let l =
            "string" == typeof t
              ? {
                  filename: e.filename,
                  markdown: () => t,
                  libraryFileId: e.libraryFileId,
                  replaceTabId: e.tabId,
                  versionNumber: e.versionNumber,
                  fileId: e.fileId,
                  draftReplacement: e.draftReplacement,
                }
              : {
                  filename: e.filename,
                  title: e.filename.replace(/\.docx$/iu, ""),
                  confirmation: i,
                  markdown: async (e, r) => {
                    let { docxToPageMarkdown: l } = await Promise.all([n.e(819813), n.e(14889)]).then(() => n("gRMy"))
                    return l(t, r, e)
                  },
                }
          return (0, r.jsx)(
            a.C,
            { ...l, conversationId: e.source?.conversationId, onOpened: null == e.tabId ? e.onClose : void 0 },
            e.sourceKey,
          )
        },
      },
    )
  },
  R5J4(e, t, n) {
    var r = n("tAfg"),
      l = n("E5y2")
    n.d(
      t,
      { AT: () => r.AT, Wc: () => 100 },
      {
        rl: function (e) {
          let t = e.update.byteLength
          if (t > r.AT) throw Error("artifact_import_asset_limit")
          let n = new Set(),
            a = e.htmlAssets ?? [],
            i = e.assets.length + a.length
          if (i > 100) throw new l.N("artifact_import_too_many_assets", "asset_count", i, 100)
          for (let a of e.assets) {
            if ((t += a.byteLength) > r.AT) throw new l.N("artifact_import_asset_limit", "image_bytes", t, r.AT)
            if (a.imageIds.length > 1e3)
              throw new l.N("artifact_import_asset_limit", "image_id_count", a.imageIds.length, 1e3)
            if (
              a.byteLength <= 0 ||
              a.byteLength !== a.data.byteLength ||
              !/^image\/[a-zA-Z0-9!#$&^_.+-]{1,100}$/.test(a.contentType) ||
              0 === a.imageIds.length
            )
              throw Error("artifact_import_asset_limit")
            for (let e of a.imageIds) {
              if (0 === e.length || e.length > 256) throw Error("artifact_import_invalid_image_id")
              if (n.has(e)) throw Error("artifact_import_duplicate_image")
              if ((n.add(e), n.size > 1e3)) throw new l.N("artifact_import_asset_limit", "image_id_count", n.size, 1e3)
            }
          }
          let o = new Set()
          for (let e of a) {
            if (
              ((t += e.byteLength),
              e.byteLength <= 0 ||
                e.byteLength > r.Jw ||
                e.byteLength !== e.data.byteLength ||
                t > r.AT ||
                "text/html" !== e.contentType ||
                0 === e.htmlAssetIds.length ||
                e.htmlAssetIds.length > 1e3)
            )
              throw Error("artifact_import_asset_limit")
            for (let t of e.htmlAssetIds) {
              if (0 === t.length || t.length > 256) throw Error("artifact_import_invalid_html_id")
              if (o.has(t)) throw Error("artifact_import_duplicate_html")
              if ((o.add(t), o.size > 1e3)) throw Error("artifact_import_asset_limit")
            }
          }
        },
      },
    )
  },
  yJ85(e, t, n) {
    var r = n("meUz"),
      l = n("ASxG"),
      a = n("o7rp"),
      i = n("fiy3")
    let o = l.Ikc({
      path: l.YjP().min(1),
      line: a.ai().int().positive(),
      side: l.k5n(["left", "right"]).default("right"),
    })
    n.d(
      t,
      {},
      {
        g: function (e) {
          let t = (0, r.Ab$)(e)
          if (t?.destination !== "review" || "" !== t.url.pathname) return null
          let n = t.url.searchParams,
            l = (0, i.XT)(n.get("pr") ?? "")
          if (null == l) return null
          let a = o.safeParse({ path: n.get("path"), line: n.get("line"), side: n.get("side") ?? void 0 })
          return a.success ? { pullRequest: l, location: a.data } : null
        },
      },
    )
  },
  uHE8(e, t, n) {
    var r = n("alUj"),
      l = n("niyd"),
      a = n("fo2r"),
      i = n("To5n"),
      o = n("Ve8c"),
      s = n("gyrn"),
      c = n("WLgA"),
      d = n("jAnS"),
      u = n("Sd8U"),
      f = n("Dh1c"),
      h = n("tSEg")
    n.d(
      t,
      {},
      {
        A: function (e) {
          let t,
            n,
            m,
            p,
            g,
            v,
            y,
            x,
            b = (0, l.c)(27),
            { children: w, pendingRetainedScopes: _ } = e,
            I = (0, a.gh)(h.GD),
            j = (0, a.Ul)(f.z),
            E = (0, a.Ul)(s.cz)
          b[0] !== E || b[1] !== I.value.pathname
            ? ((t = null != E && (0, c.vl)(I.value.pathname) === E.projectId),
              (b[0] = E),
              (b[1] = I.value.pathname),
              (b[2] = t))
            : (t = b[2])
          let C = t,
            S = (0, i.zy)()
          b[3] !== S.state || b[4] !== I.value.pathname || b[5] !== I.value.search
            ? ((n = (0, d.hm)(I.value.pathname, I.value.search ?? "") ? void 0 : S.state),
              (b[3] = S.state),
              (b[4] = I.value.pathname),
              (b[5] = I.value.search),
              (b[6] = n))
            : (n = b[6])
          let A = n,
            F
          b[7] !== S.state ? ((m = S.state ?? {}), (b[7] = S.state), (b[8] = m)) : (m = b[8])
          let T = m
          if (
            b[9] !== A ||
            b[10] !== C ||
            b[11] !== E ||
            b[12] !== _ ||
            b[13] !== T ||
            b[14] !== j ||
            b[15] !== I.value ||
            b[16] !== F
          ) {
            let e =
              "home" === I.value.routeKind
                ? {
                    homeDraftKey: C ? `locked-project:${E.accountId}:${E.userId}:${E.projectId}` : F,
                    cloudThreadPrototype: T.prefillCloudThreadPrototype,
                    initialTeam: T.prefillTeam,
                    focusComposerNonce: T.focusComposerNonce,
                    gptId: A?.chatGptCustomGptHomepage === !0 ? (0, o.Hw)(A)?.id : void 0,
                    localExecution: T.prefillLocalExecution,
                    remoteExecutionHostId: T.prefillRemoteExecutionHostId,
                    executionRootPaths: T.prefillExecutionRootPaths,
                    initialChatGptConversationId:
                      null == T.initialChatGptBusinessAgentGizmoId
                        ? T.initialChatGptConversationId
                        : A?.initialChatGptConversationId,
                    initialChatGptBusinessAgentGizmoId: A?.initialChatGptBusinessAgentGizmoId,
                  }
                : void 0
            ;((p = a.Ui),
              (g = u.PR),
              (v = _),
              (y = j ?? (0, u.CN)(I.value, e, I.value.clientThreadId)),
              (b[9] = A),
              (b[10] = C),
              (b[11] = E),
              (b[12] = _),
              (b[13] = T),
              (b[14] = j),
              (b[15] = I.value),
              (b[16] = F),
              (b[17] = p),
              (b[18] = g),
              (b[19] = v),
              (b[20] = y))
          } else ((p = b[17]), (g = b[18]), (v = b[19]), (y = b[20]))
          return (
            b[21] !== p || b[22] !== w || b[23] !== g || b[24] !== v || b[25] !== y
              ? ((x = (0, r.jsx)(p, { scope: g, pendingRetainedScopes: v, value: y, children: w })),
                (b[21] = p),
                (b[22] = w),
                (b[23] = g),
                (b[24] = v),
                (b[25] = y),
                (b[26] = x))
              : (x = b[26]),
            x
          )
        },
      },
    )
  },
  Dh1c(e, t, n) {
    var r = n("fo2r"),
      l = n("meUz"),
      a = n("To5n"),
      i = n("Bl6U"),
      o = n("Iu8W"),
      s = n("hEJC"),
      c = n("Sd8U"),
      d = n("tSEg")
    let u = (0, r.un)(d.GD, ({ get: e, scope: t }) => {
      let { pathname: n, persistentWorkspace: r } = t.value
      if (null == r) return null
      let d = (0, s.EB)(n)
      if (!d && null == (0, a.B6)(l.RNG, n)) return null
      let { session: u } = r,
        f = e(o.eY, {
          clientThreadId: u.clientThreadId,
          conversationId: u.conversationId,
          hostId: d ? e(i.qX, u.conversationId) : u.hostId,
        })
      return (0, c.p)(null == f ? u.conversationId : null, "main", null, u.clientThreadId)
    })
    n.d(t, {}, { z: u })
  },
  ajVv(e, t, n) {
    let r = "data-selected-text-overlay-target",
      l = `[${r}]`
    n.d(t, {}, { X: l, y: r })
  },
  KdGa(e, t, n) {
    var r = n("jXtE")
    n.d(
      t,
      {},
      {
        w: function (e) {
          if (!e.includes("#")) return null
          let t = [],
            n = null
          for (let [l] of e.matchAll(/[^\r\n]+/g)) {
            let e = !(n = (0, r.OA)(n, l)) && /^ {0,3}(#{1,6})[\t ]+(.*)/s.exec(l),
              a = e && e[2].replace(/[\t ]#+\s*$/, "").trim()
            if ((a && t.push("  ".repeat(e[1].length - 1) + a.slice(0, 160)), 8 === t.length)) break
          }
          return t.join("\n") || null
        },
      },
    )
  },
  sZWC(e, t, n) {
    var r = n("vaO0")
    let l = {
        requiresReadySignal: !1,
        hasPaintGutter: !1,
        inlineMaxHeight: 600,
        csp: {
          ...r.qD,
          resourceDomains: [...r.qD.resourceDomains, "https://cdn.tailwindcss.com", "https://images.openai.com"],
        },
        async buildHtml(e, t, r) {
          let l,
            { getVisualizationSandboxHtml: a } = await Promise.all([n.e(88096), n.e(76604)]).then(() => n("bTWC")),
            i = r.replace(/[^a-zA-Z0-9-]/g, "") || "en",
            o =
              (null == t.printRequestTool
                ? ""
                : `<script>
(() => {
  const report = globalThis.openai.callTool.bind(globalThis.openai, ${JSON.stringify(t.printRequestTool)}, {});
  document.currentScript?.remove();
  let click;
  globalThis.addEventListener("click", (event) => {
    click = event;
    globalThis.setTimeout(() => { if (click === event) click = undefined; }, 0);
  }, true);
  globalThis.print = () => {
    if (click?.isTrusted && click.eventPhase !== Event.NONE) {
      void report().catch(() => {});
    }
  };
})();
<\/script>`) + "\x3c!--__INLINE_VISUALIZATION_FRAGMENT__--\x3e"
          if (/<!doctype\b|<html[\s>]/i.test(e)) {
            let t = e.match(/<\/body\s*>(?=\s*(?:<\/html\s*>)?\s*$)/i) ?? e.match(/<\/html\s*>\s*$/i)
            if (t?.index == null)
              l = `${e}
${o}`
            else {
              let n = t.index
              l = [e.slice(0, n), o, e.slice(n)].join("\n")
            }
          } else
            l = `<!doctype html>
<html lang="${i}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>body{margin:0}</style>
</head>
<body>${e}${o}</body>
</html>`
          return a("", { ...t, innerKit: l, lockDocumentOverflow: !1, styles: "", syncHostStyles: !1 })
        },
      },
      a = { ...l, csp: { ...l.csp, disableNetworkRequests: !0 } }
    n.d(t, {}, { R: l, p: a })
  },
  eCcI(e, t, n) {
    n.d(t, {}, { Z: "production", e: "visualization-" })
  },
  vaO0(e, t, n) {
    var r = n("a6Ic"),
      l = n("v2mk"),
      a = n("eCcI")
    let i = "https://persistent.oaistatic.com/plugins/visualize/",
      o = [i],
      s = "staging" === a.Z ? ["local-network-access"] : [],
      c = /^(charts|widgets)\/([\w-][\w.+-]*)\/([\w-][\w.-]*)\.js(?:[?#].*)?$/,
      d = /^charts\/data-analytics-plugin\/([\w-][\w.+-]*)\/charts\/element\.js(?:[?#].*)?$/,
      u = new Set([
        "1.0.47",
        "1c8383a7df79e8f31436638b38d4c8be8fcfd768eb7cb8c1bee2caa1f0bed385",
        "363d845378004f630eec5281a686aa89ba02d7580c0e1b281406a98555b95971",
        "4b0bb0520911026a25e30f1d903f3fe77c27d842660b08802558ca2cfac9f04d",
        "5276bbd1d5442293b9d818091d122b9c5aba2b1ca029010397654afe6b394ff4",
        "638570209306068d86c043de3c3b55d36b9b4b2750dd83fb5e43d101b0961107",
        "76f43e6bd74a23456a939bd9419647edacb3c93f68a80a13ca5d05c938977e76",
        "869b4a6b99419e1a3936b7be59ad3817012e52cfb1cfc7fe14130854e3126542",
        "b6df51f66d88821b96f333f6546994831601f29bd143505de4f3633fd778f8f1",
        "d8f21d7ba5d8ea3789ccdb44906776a7a5153895a6d3785fb05ea46333333921",
      ])
    function f(e) {
      return m(
        e,
        ({ library: e, release: t, name: n }) => "widgets" === e || "dashboard" === n || ("element" === n && !u.has(t)),
        'script[type="application/json"][data-codex-inline-data-chart][id^="data-inline-"][id$="-data"]',
      )
    }
    function h(e) {
      return m(e, ({ library: e, name: t }) => "widgets" === e && (0, l.E)(t, "calendar", "element"))
    }
    function m(e, t, n) {
      let a = (e) => {
          let n = o.find((t) => e.startsWith(t))
          if (null == n) return !1
          let r = e.slice(n.length),
            l = c.exec(r)
          if (null != l) {
            let [, e, n, r] = l
            return t({ library: e, release: n, name: r })
          }
          let a = d.exec(r)
          return null != a && t({ library: "charts", release: a[1], name: "element" })
        },
        i = document.createElement("template")
      return (
        (i.innerHTML = e),
        (null != n && null != i.content.querySelector(n)) ||
          Array.from(i.content.querySelectorAll("script")).some((e) => {
            let t = (e.getAttribute("type") ?? "").trim().toLowerCase()
            if (
              ("module" !== t && e.hasAttribute("nomodule")) ||
              (!(0, l.E)(t, "module", "") && !/^(?:text|application)\/(?:java|ecma)script$/.test(t))
            )
              return !1
            let n = e.getAttribute("src")
            if (null != n) return "module" === t && a(n.trim())
            let i = e.textContent ?? ""
            if (!o.some((e) => i.includes(e))) return !1
            let s = !1
            return (
              r.parser.parse(i).iterate({
                enter(e) {
                  if ("String" !== e.name && "TemplateString" !== e.name) return
                  let n = e.node.parent?.name
                  ;("DynamicImport" === n
                    ? null == e.node.getChild("Interpolation")
                    : "String" === e.name && "module" === t && (0, l.E)(n, "ImportDeclaration", "ExportDeclaration")) &&
                    a(i.slice(e.from + 1, e.to - 1)) &&
                    (s = !0)
                },
              }),
              s
            )
          })
      )
    }
    n.d(
      t,
      {
        $t: () => "__codex_inline_visualization_error__",
        CI: () => f,
        Pi: () => "__codex_inline_visualization_download__",
        Pp: () => h,
        TS: () => s,
        Tg: () => "__codex_inline_visualization_preview_key__",
        Uf: () => "__codex_inline_visualization_ready__",
        _G: () => "__codex_inline_visualization_wheel__",
        dF: () => "__codex_inline_visualization_input__",
        ex: () => a.e,
      },
      {
        j3: "__codex_inline_visualization_hover__",
        kr: "__codex_inline_visualization_height__",
        n_: "__codex_inline_visualization_click__",
        qD: {
          baseUriDomains: [],
          connectDomains: ["blob:", "data:"],
          frameDomains: [],
          includeDefaultDomains: !1,
          isTrusted: !0,
          resourceDomains: [
            "blob:",
            "data:",
            i,
            "https://cdnjs.cloudflare.com",
            "https://cdn.jsdelivr.net",
            "https://esm.sh",
            "https://fonts.bunny.net",
            "https://fonts.googleapis.com",
            "https://fonts.gstatic.com",
            "https://unpkg.com",
          ],
        },
        rp: function (e) {
          return m(e, ({ library: e, name: t }) => "widgets" === e && (0, l.E)(t, "sources", "element"))
        },
      },
    )
  },
}
//# sourceMappingURL=937025.d650609f36.js.map
