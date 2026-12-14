export const __rspack_esm_ids = [16841]
export const __webpack_modules__ = {
  UgOu(e, t) {
    t.A = { standalone: "standalone-WBQC54" }
  },
  aiHW(e, t, a) {
    let l = "shadow:"
    function r(e) {
      if (null == e || "object" != typeof e) return !1
      let t = e.ownerDocument?.defaultView,
        a = t?.HTMLElement ?? ("u" < typeof HTMLElement ? null : HTMLElement)
      if (null != a && e instanceof a) return !0
      let l = t?.Node ?? ("u" < typeof Node ? null : Node)
      return (
        null != l &&
        e.nodeType === l.ELEMENT_NODE &&
        null != e.ownerDocument &&
        "function" == typeof e.getBoundingClientRect &&
        "string" == typeof e.tagName
      )
    }
    function s(e) {
      if (null == e || "object" != typeof e) return !1
      let t = e.ownerDocument?.defaultView,
        a = t?.HTMLIFrameElement ?? ("u" < typeof HTMLIFrameElement ? null : HTMLIFrameElement)
      return (null != a && e instanceof a) || (e.tagName?.toLowerCase() === "iframe" && "contentWindow" in e)
    }
    function n(e) {
      if (!s(e)) return null
      try {
        let t = e.contentWindow
        if (t?.document == null) return null
        return t
      } catch {
        return null
      }
    }
    function i(e, t) {
      let a = (function (e, t) {
        let a = t.startsWith(l) ? t.slice(l.length).split(">>>") : [t],
          s = e
        for (let [e, t] of a.entries()) {
          let l = s.querySelector(t)
          if (e === a.length - 1) return r(l) ? l : null
          if (!r(l) || null == l.shadowRoot) break
          s = l.shadowRoot
        }
        return null
      })(e, t)
      return s(a) ? a : null
    }
    ;(new WeakMap(),
      Symbol("denied-browser-frame-target"),
      a.d(
        t,
        {},
        {
          Ai: function (e) {
            let t = window,
              a = document
            for (let l of e) {
              let e = i(a, l)
              if (null == e) return null
              let r = n(e)
              if (null == r) return null
              ;((t = r), (a = r.document))
            }
            return t
          },
          b0: s,
          kt: n,
          lh: function (e) {
            var t
            if (null != e.assignedSlot) return e.assignedSlot
            if (null != e.parentElement) return e.parentElement
            let a = e.getRootNode()
            return (t = a).nodeType === Node.DOCUMENT_FRAGMENT_NODE &&
              "host" in t &&
              r(t.host) &&
              t.host.shadowRoot === t
              ? a.host
              : null
          },
          qI: i,
          sb: r,
        },
      ))
  },
  Hh7n(e, t, a) {
    var l = a("X6Vn"),
      r = a("pdPj"),
      s = a("iHfE")
    a.d(
      t,
      {},
      {
        Su: async function (e, t, { onClose: n } = {}) {
          let i = e.get(s.ts)
          if (null == i || !e.get(r.l)) return
          let { ReferenceImageManageDialog: o } = await Promise.all([a.e(584510), a.e(4746)]).then(() => a("LUIA"))
          e.get(r.l) &&
            e.get(s.ts) === i &&
            (0, l.qf)(e, o, { onClose: n, referenceImage: t, referenceImagesAccountId: i })
        },
        h9: async function (e, { onSaved: t } = {}) {
          let n = e.get(s.ts)
          if (null == n || !e.get(r.l)) return
          let { ReferenceImageFormDialog: i } = await Promise.all([a.e(584510), a.e(933749)]).then(() => a("Ktng"))
          e.get(r.l) && e.get(s.ts) === n && (0, l.qf)(e, i, { referenceImagesAccountId: n, onSaved: t })
        },
        rk: async function (e, t) {
          let n = e.get(s.ts)
          if (null == n || !e.get(r.l)) return
          let { ReferenceImageSuggestionDialog: i } = await Promise.all([a.e(584510), a.e(835361)]).then(() =>
            a("RrZF"),
          )
          e.get(r.l) && e.get(s.ts) === n && (0, l.qf)(e, i, { ...t, referenceImagesAccountId: n })
        },
      },
    )
  },
  fDIZ(e, t, a) {
    let l = (0, a("AApV").createContext)(null)
    a.d(t, {}, { H: l })
  },
  AKr5(e, t, a) {
    a.d(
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
  wEIr(e, t, a) {
    var l = a("alUj"),
      r = a("niyd"),
      s = a("Dcal"),
      n = a("Uokk"),
      i = a("HOLv"),
      o = a("FrrB")
    function u(e) {
      return (0, l.jsx)("span", { className: "block", children: e })
    }
    a.d(
      t,
      {},
      {
        H: function (e) {
          let t,
            a,
            d,
            c,
            g,
            f = (0, r.c)(9),
            { query: m, titleMarker: h } = e
          return (
            f[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, l.jsx)("span", {
                  className:
                    "flex size-12 shrink-0 items-center justify-center rounded-xl bg-background-secondary-soft",
                  children: (0, l.jsx)(i.I, { asset: s.H }),
                })),
                (f[0] = t))
              : (t = f[0]),
            f[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((a = (0, l.jsx)(n.A, { id: "search.empty.title", defaultMessage: "No results found" })), (f[1] = a))
              : (a = f[1]),
            f[2] !== h ? ((d = (0, l.jsxs)("h2", { children: [h, a] })), (f[2] = h), (f[3] = d)) : (d = f[3]),
            f[4] !== m
              ? ((c = (0, l.jsx)(n.A, {
                  id: "spaceSearch.empty.descriptionWithQuery",
                  defaultMessage: "No matches for \u201C{query}\u201D. <guidance>Try a different search.</guidance>",
                  values: { query: m, guidance: u },
                })),
                (f[4] = m),
                (f[5] = c))
              : (c = f[5]),
            f[6] !== d || f[7] !== c
              ? ((g = (0, l.jsx)(o.A, {
                  className: "max-w-80 self-center wrap-anywhere select-none",
                  layout: "page",
                  spacing: "default",
                  illustration: t,
                  title: d,
                  description: c,
                })),
                (f[6] = d),
                (f[7] = c),
                (f[8] = g))
              : (g = f[8]),
            g
          )
        },
      },
    )
  },
  dFbl(e, t, a) {
    ;(a("Qiwg"),
      a.d(
        t,
        {},
        {
          sX: function (e, t) {
            let a =
              "prior_context_memory_plus_upsell_convo_beacon" === e.beacon_id
                ? "prior_context_memory_plus_upsell_convo_beacon_go"
                : e.beacon_id
            return [
              "go_plus_thinking_high_intent_banner",
              "imagegen_thinking_intent_upsell_banner_go",
              "prior_context_memory_plus_upsell_convo_beacon_go",
            ].includes(a) &&
              ("beacon_banner_info" === e.ui_info.type || "beacon_conversation_inline_info" === e.ui_info.type) &&
              "get_plus" === t.action_v2.action_enum &&
              null == t.action_v2.promo_campaign_id
              ? t.id === `${a}_rejoin_plus_direct_checkout` && "direct" === t.action_v2.checkout_mode
                ? "direct"
                : t.id === `${a}_rejoin_plus` && null == t.action_v2.checkout_mode
                  ? "pricing"
                  : null
              : null
          },
        },
      ))
  },
  TVpO(e, t, a) {
    var l = a("zPtR"),
      r = a("dSuP"),
      s = a("T8X0"),
      n = a("yGJW"),
      i = a("vq5I")
    let o = "CHATGPT_FILE_LIBRARY_ORIGIN_RECENTLY_DELETED_SCREEN"
    a.d(
      t,
      {},
      {
        g: function (e, t) {
          ;(0, n.yy)(e, r.Lq, {
            artifactIds: t.map(({ node: e }) => e.id),
            directoryIds: [],
            itemCount: (0, l.PZ)(t.length),
            libraryOrigin: o,
          })
        },
        h: function (e, t, a, l) {
          ;(0, n.yy)(e, r.pG, {
            interactionType: a,
            sessionId: t,
            libraryVariant: "CHATGPT_FILE_LIBRARY_VARIANT_DEFAULT",
            productExperience: e.get(s.pc),
            libraryOrigin: o,
            operation: "CHATGPT_FILE_LIBRARY_OPERATION_PERMANENT_DELETE",
            scope: "CHATGPT_FILE_LIBRARY_SCOPE_ALL",
            error: (0, i.QJ)(l, "empty-trash"),
          })
        },
      },
    )
  },
  VpUQ(e, t, a) {
    var l = a("alUj"),
      r = a("niyd"),
      s = a("fo2r"),
      n = a("Uokk"),
      i = a("MM0V"),
      o = a("fUne"),
      u = a("mUDD"),
      d = a("Bbed"),
      c = a("X6Vn"),
      g = a("pIbZ"),
      f = a("e1xH"),
      m = a("v2mk"),
      h = a("cGrE"),
      y = a("jU86"),
      v = a("TVpO")
    let p = (0, d._)(async () => (await a.e(327702).then(() => a("iKaf"))).EmptyLibraryTrashDialog, {
        errorFallback: function (e) {
          let t,
            a,
            s,
            i,
            d = (0, r.c)(6),
            { onClose: c } = e
          return (
            d[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = { "aria-describedby": void 0 }), (d[0] = t))
              : (t = d[0]),
            d[1] !== c
              ? ((a = (e) => {
                  e || c()
                }),
                (d[1] = c),
                (d[2] = a))
              : (a = d[2]),
            d[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((s = (0, l.jsx)(u.R4, {
                  children: (0, l.jsx)(u.OO, {
                    children: (0, l.jsx)(u.c7, {
                      title: (0, l.jsx)(o.L3, {
                        children: (0, l.jsx)(n.A, {
                          id: "library.emptyTrash.loadError.title",
                          defaultMessage: "Couldn\u2019t open Empty file trash",
                        }),
                      }),
                      subtitle: (0, l.jsx)(n.A, {
                        id: "library.emptyTrash.loadError.reload",
                        defaultMessage: "Reload the app and try again",
                      }),
                    }),
                  }),
                })),
                (d[3] = s))
              : (s = d[3]),
            d[4] !== a
              ? ((i = (0, l.jsx)(o.lG, { open: !0, contentProps: t, onOpenChange: a, children: s })),
                (d[4] = a),
                (d[5] = i))
              : (i = d[5]),
            i
          )
        },
      }),
      _ = (0, s.un)(y.Qy, ({ get: e, scope: t }) => {
        if (
          !(0, m.E)(t.value.basePath, "/space", "/space/files") ||
          !t.value.deleted ||
          null != t.value.directoryId ||
          (0, m.E)(t.value.tab, "favorites", "recent") ||
          "" !== t.value.search.trim() ||
          t.value.categories.length > 0 ||
          t.value.sources.length > 0
        )
          return !1
        let { isPending: a, isFetching: l, isError: r, hasNextPage: s } = e(y.i3)
        return !a && !l && !r && !s && !e(y.nt) && "available" === e(y.IM) && e(y.PP)?.length === 0
      })
    a.d(
      t,
      {},
      {
        e: function (e) {
          let t,
            a,
            o,
            u,
            d = (0, r.c)(17),
            { asButton: m } = e,
            x = (0, s.gh)(y.Qy),
            b = (0, s.Ul)(y.YV),
            I = (0, s.Ul)(y.nt),
            A = (0, s.Ul)(f.pagesEnabled$),
            j = (0, s.Ul)(A ? y.RK : null)
          if ((0, s.Ul)(_) && !j) return null
          d[0] !== A || d[1] !== x.value.basePath
            ? ((t =
                A || "/space" === x.value.basePath
                  ? (0, l.jsx)(n.A, { id: "library.emptyTrash.shortAction", defaultMessage: "Empty trash" })
                  : (0, l.jsx)(n.A, { id: "library.emptyTrash.action", defaultMessage: "Empty file trash" })),
              (d[0] = A),
              (d[1] = x.value.basePath),
              (d[2] = t))
            : (t = d[2])
          let E = t
          if (j) {
            let e
            ;(d[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, l.jsx)(n.A, { id: "library.emptyTrash.pending", defaultMessage: "Emptying trash\u2026" })),
                (d[3] = e))
              : (e = d[3]),
              (E = e))
          }
          let T = b || I || !!j
          d[4] !== x
            ? ((a = () => {
                let e = x.get(h.Vu).sessionId
                ;((0, v.h)(x, e, "CHATGPT_FILE_LIBRARY_FILE_INTERACTION_TYPE_DELETE_INITIATED"),
                  (0, c.qf)(x, p, { accountId: x.value.accountId, userId: x.value.userId, sessionId: e }))
              }),
              (d[4] = x),
              (d[5] = a))
            : (a = d[5])
          let N = a
          if (void 0 !== m && m) {
            let e
            return (
              d[6] !== T || d[7] !== E || d[8] !== N
                ? ((e = (0, l.jsx)(g.p, {
                    color: "secondary",
                    variant: "outline",
                    disabled: T,
                    onClick: N,
                    children: E,
                  })),
                  (d[6] = T),
                  (d[7] = E),
                  (d[8] = N),
                  (d[9] = e))
                : (e = d[9]),
              e
            )
          }
          return (
            d[10] !== A
              ? ((o = A
                  ? (0, l.jsx)(n.A, {
                      id: "libraryNext.trash.unifiedDescription",
                      defaultMessage:
                        "Restore items you've recently deleted. Items are permanently deleted after 30 days.",
                    })
                  : (0, l.jsx)(n.A, {
                      id: "libraryNext.trash.description",
                      defaultMessage: "Restore files you've recently deleted. Files are deleted forever after 30 days.",
                    })),
                (d[10] = A),
                (d[11] = o))
              : (o = d[11]),
            d[12] !== T || d[13] !== E || d[14] !== N || d[15] !== o
              ? ((u = (0, l.jsx)("div", {
                  className: "mb-3 select-none",
                  children: (0, l.jsx)(i.l, {
                    variant: "insetNotice",
                    primaryCtaColor: "outlineSurface",
                    content: o,
                    primaryCtaText: E,
                    isPrimaryCtaDisabled: T,
                    onPrimaryCtaClick: N,
                  }),
                })),
                (d[12] = T),
                (d[13] = E),
                (d[14] = N),
                (d[15] = o),
                (d[16] = u))
              : (u = d[16]),
            u
          )
        },
      },
    )
  },
  Vcg4(e, t, a) {
    var l = a("niyd"),
      r = a("dSuP"),
      s = a("D015"),
      n = a("kjzf"),
      i = a("ianF"),
      o = a("fo2r"),
      u = a("AApV"),
      d = a("yGJW"),
      c = a("cGrE"),
      g = a("TCFx"),
      f = a("jU86"),
      m = a("RjIR"),
      h = a("vq5I"),
      y = a("F1Es")
    let v = (0, o.un)(f.Qy, (e) => (0, n.EN)(f.i3.getOptions(e).queryKey)),
      p = (0, o.A4)(
        f.Qy,
        (e) => null,
        (e, { scope: t, set: a }) => {
          let l,
            r = t.value.deleted ? "CHATGPT_FILE_LIBRARY_ORIGIN_RECENTLY_DELETED_SCREEN" : c._0,
            n = t.queryClient.getQueryCache(),
            o = (0, h.Pw)(t.value.deleted ? null : t.value.directoryId),
            u = (e, t = !1) => {
              if ("idle" === e.state.fetchStatus) return
              let s =
                e.state.fetchMeta?.fetchMore?.direction === "forward"
                  ? "CHATGPT_FILE_LIBRARY_LOAD_TYPE_APPEND"
                  : "CHATGPT_FILE_LIBRARY_LOAD_TYPE_REFRESH"
              ;(t || l?.loadType !== s) &&
                ((l = { loadType: s, operationId: crypto.randomUUID(), startedAt: performance.now() }),
                a({
                  loadType: s,
                  operationId: l.operationId,
                  libraryOrigin: r,
                  provider: o,
                  trigger: (0, y.e)(e, t ? "start" : "active"),
                }))
            },
            d = n.subscribe((d) => {
              if (d.query.queryHash !== e) return
              if ("removed" === d.type) {
                l = void 0
                return
              }
              if ("updated" !== d.type) return
              let c = n.get(e)
              if (null != c && c === d.query) {
                if ("fetch" === d.action.type || "continue" === d.action.type)
                  return void u(c, "fetch" === d.action.type)
                if (null != l)
                  if ("success" === d.action.type) {
                    if (!0 === d.action.manual) return
                    let { loadType: e, operationId: n, startedAt: i } = l
                    l = void 0
                    let u = t.query.getData(f.i3)
                    a({
                      loadType: e,
                      operationId: n,
                      latencyMs: (0, s.N3)(Math.max(0, performance.now() - i), "round"),
                      libraryOrigin: r,
                      provider: o,
                      success: !0,
                      itemCount: (0, s.PZ)((0, g.yF)(u?.pages ?? []).length),
                    })
                  } else if ("error" === d.action.type) {
                    let { loadType: e, operationId: t, startedAt: n } = l
                    ;((l = void 0),
                      d.action.error instanceof i.cc ||
                        a({
                          loadType: e,
                          operationId: t,
                          latencyMs: (0, s.N3)(Math.max(0, performance.now() - n), "round"),
                          libraryOrigin: r,
                          provider: o,
                          success: !1,
                          errorType: "request_failed",
                          error: (0, h.QJ)(d.action.error),
                        }))
                  } else "setState" === d.action.type && "idle" === c.state.fetchStatus && (l = void 0)
              }
            }),
            m = n.get(e)
          return (null != m && u(m), d)
        },
      )
    a.d(
      t,
      {},
      {
        i: function (e) {
          let t,
            a,
            n,
            i,
            g,
            y,
            _,
            x = (0, l.c)(21),
            { initialEntryPoint: b } = e,
            I = (0, o.gh)(f.vn),
            A = (0, o.gh)(f.Qy),
            [j] = (0, u.useState)(b),
            E = (0, o.Ul)(v),
            T = A.value.deleted ? "CHATGPT_FILE_LIBRARY_ORIGIN_RECENTLY_DELETED_SCREEN" : c._0,
            N = (0, u.useRef)(T),
            S = (0, u.useRef)(void 0)
          x[0] !== A || x[1] !== j || x[2] !== T || x[3] !== I
            ? ((t = () => {
                let e = I.get(c.Vu),
                  t = N.current
                return (
                  (N.current = T),
                  (t === T &&
                    "favorites" === A.value.tab &&
                    null == A.value.directoryId &&
                    !A.value.deleted &&
                    A.get(m._)) ||
                    (0, d.yy)(I, r.N6, {
                      ...e,
                      action: "CHATGPT_FILE_LIBRARY_ACTION_SHOWN",
                      libraryOrigin: T,
                      entryPoint: j,
                      layout:
                        "grid" === A.get(f.YH)
                          ? "CHATGPT_FILE_LIBRARY_LAYOUT_GRID"
                          : "CHATGPT_FILE_LIBRARY_LAYOUT_LIST",
                    }),
                  e
                )
              }),
              (x[0] = A),
              (x[1] = j),
              (x[2] = T),
              (x[3] = I),
              (x[4] = t))
            : (t = x[4])
          let R = (0, u.useEffectEvent)(t)
          return (
            x[5] !== T || x[6] !== R || x[7] !== I
              ? ((a = () => {
                  let e = R()
                  return () => {
                    ;(0, d.yy)(I, r.N6, { ...e, action: "CHATGPT_FILE_LIBRARY_ACTION_DISMISSED", libraryOrigin: T })
                  }
                }),
                (x[5] = T),
                (x[6] = R),
                (x[7] = I),
                (x[8] = a))
              : (a = x[8]),
            x[9] !== T || x[10] !== I ? ((n = [I, T]), (x[9] = T), (x[10] = I), (x[11] = n)) : (n = x[11]),
            (0, u.useEffect)(a, n),
            x[12] !== A || x[13] !== E || x[14] !== I
              ? ((i = () => {
                  if ("favorites" === A.value.tab && null == A.value.directoryId && !A.value.deleted) return
                  let e = A.watch((e) => {
                    let t = e.get(p, E)
                    null != t && (0, d.yy)(I, r.Xz, { ...I.get(c.Vu), ...t })
                  })
                  return () => {
                    ;(e(), (0, o.st)(A, p, E))
                  }
                }),
                (g = [E, A, I]),
                (x[12] = A),
                (x[13] = E),
                (x[14] = I),
                (x[15] = i),
                (x[16] = g))
              : ((i = x[15]), (g = x[16])),
            (0, u.useEffect)(i, g),
            x[17] !== A || x[18] !== I
              ? ((y = () =>
                  A.watch((e) => {
                    let t,
                      { search: a, tab: l, directoryId: n, deleted: i, categories: o, sources: u } = e.value
                    if (
                      a ||
                      ("favorites" === l && null == n && !i) ||
                      ("library:collection:shared-with-me" === n && !i && 0 === o.length && 0 === u.length)
                    ) {
                      S.current = void 0
                      return
                    }
                    let g = e.get(f.i3, { enabled: !1 })
                    if (null == g.data || g.isPending || g.isFetching || g.isError) return
                    let m = e.get(f.q3)
                    if (null == m || (0 === m.length && g.hasNextPage)) return
                    let y = o.length > 0 || u.length > 0 || "images" === l || ("folders" === l && null == n)
                    0 === m.length &&
                      (t = y
                        ? "CHATGPT_FILE_LIBRARY_EMPTY_REASON_FILTER"
                        : null != n
                          ? "CHATGPT_FILE_LIBRARY_EMPTY_REASON_EMPTY_FOLDER"
                          : "CHATGPT_FILE_LIBRARY_EMPTY_REASON_NO_LIBRARY_FILES")
                    let p = JSON.stringify([e.get(v), g.dataUpdatedAt, m.length, y, t])
                    S.current !== p &&
                      ((S.current = p),
                      (0, d.yy)(I, r.oq, {
                        ...I.get(c.Vu),
                        visibleItemCount: (0, s.PZ)(m.length),
                        emptyReason: t,
                        provider: (0, h.Pw)(n),
                      }))
                  })),
                (_ = [A, I]),
                (x[17] = A),
                (x[18] = I),
                (x[19] = y),
                (x[20] = _))
              : ((y = x[19]), (_ = x[20])),
            (0, u.useEffect)(y, _),
            null
          )
        },
      },
    )
  },
  iMhR(e, t, a) {
    var l = a("fo2r"),
      r = a("jU86"),
      s = a("ahQQ")
    let n = {
        ...(0, r.ER)("/space/files", "?tab=images", "/space/files"),
        entrySurface: "spaces",
        includePages: !1,
        includeSites: !1,
        imageSourceTabs: !0,
        sources: ["generated"],
        defaultViewMode: "list",
      },
      i = (0, l.vP)(s.vn, null)
    a.d(t, {}, { B: n, w: i })
  },
  X5eB(e, t, a) {
    var l = a("alUj"),
      r = a("niyd"),
      s = a("ianF"),
      n = a("fo2r"),
      i = a("AApV"),
      o = a("PFjh"),
      u = a("SPnB"),
      d = a("tl2n"),
      c = a("XPum"),
      g = a("tQdV"),
      f = a("Ekk2"),
      m = a("OMIV"),
      h = a("aHFa"),
      y = a("jU86"),
      v = a("ahQQ"),
      p = a("iMhR")
    let _ = (0, n.vP)(v.vn, () => new Set()),
      x = (0, n.SZ)(
        v.Qy,
        () => null,
        ({ get: e, set: t, scope: a }) => {
          let l,
            r = a.getOwnValue(v.Qy),
            s = e(c.i)
          if ((t(null), r.categories.length > 0 || (s && (!e(g.eR) || !e(g.ud))) || !e(y.Q0))) return
          let n = s ? [] : [{ ...r, tab: "all" }, { ...r, tab: "favorites", includePages: !1 }, p.B]
          s && e(g.Kg) && n.push({ ...r, categories: ["images"] })
          let i = () => {
            ;(clearTimeout(l), t(null), "visible" === document.visibilityState && (l = setTimeout(() => t(n), 1e3)))
          }
          return (
            i(),
            document.addEventListener("visibilitychange", i),
            () => {
              ;(clearTimeout(l), document.removeEventListener("visibilitychange", i))
            }
          )
        },
      ),
      b = (0, n.un)(v.Qy, ({ get: e, scope: t }) => {
        let a = e(y.G1)
        if (!a || !e(y.Q0)) return null
        let l = "all" === a
        return {
          ...t.getOwnValue(v.Qy),
          spaceHomeAll: l,
          includePinnedSites: !l,
          categories: l ? [] : [a],
          pageTypeFilter: void 0,
        }
      })
    function I(e) {
      return (0, l.jsx)(n.Ui, { scope: v.Qy, value: e, children: (0, l.jsx)(A, {}) }, e.categories[0] ?? e.tab)
    }
    function A() {
      let e,
        t,
        a = (0, r.c)(3),
        l = (0, n.gh)(v.Qy)
      return (
        a[0] !== l
          ? ((e = () => {
              let e = !0,
                t = (function (e, t) {
                  let { queryClient: a } = e,
                    l = e.getOwnValue(v.Qy)
                  return e.watch((r) => {
                    let n = r.query.getOptions(y.i3),
                      i = n.queryFn
                    if (
                      !1 === n.enabled ||
                      "function" != typeof i ||
                      e.value.accountId !== r.get(u.chatGptAuthenticatedAccountId$) ||
                      e.value.userId !== r.get(u.chatGptAuthenticatedUserId$)
                    )
                      return
                    let o = "images" === l.tab,
                      f = "images" === l.categories[0]
                    if (f && !r.get(g.Kg)) return
                    o && e.set(p.w, l)
                    let v = a.getQueryCache().build(a, n)
                    if (null != v.state.data || v.state.isInvalidated) return
                    if (l.deleted) return void (0, h.VR)(a, { ...n, select: void 0 })
                    let x = f ? "home-v2-images" : v.queryHash
                    if ("idle" !== v.state.fetchStatus || e.get(_).has(x)) return
                    e.set(_, (e) => new Set([...e, x]))
                    let b = f ? r.get(u.o8) : null,
                      I = () =>
                        e.value.accountId === e.get(u.chatGptAuthenticatedAccountId$) &&
                        e.value.userId === e.get(u.chatGptAuthenticatedUserId$) &&
                        (!f || b === e.get(u.o8))
                    ;(0, h.VR)(a, {
                      ...n,
                      select: void 0,
                      queryFn: async (a) => {
                        try {
                          if (
                            !I() ||
                            (!v.isActive() &&
                              !(
                                t() &&
                                "visible" === document.visibilityState &&
                                e.get(d.$7) &&
                                e.get(m.JW, "2092319279") &&
                                (!f || (e.get(c.i) && e.get(g.Kg)))
                              ))
                          )
                            throw new s.cc()
                          let l = await i(
                            (o || f) && !v.isActive()
                              ? {
                                  ...a,
                                  meta: {
                                    ...a.meta,
                                    generatedImagesListingPhase: f ? "home_prefetch" : "other_destination",
                                  },
                                }
                              : a,
                          )
                          if (!I() || (f && !v.isActive() && !e.get(g.Kg))) throw new s.cc()
                          return l
                        } catch (e) {
                          throw (
                            a.signal.aborted || v.isActive() || null != v.state.data || v.cancel({ revert: !0 }),
                            e
                          )
                        }
                      },
                      retry: (e, t) => I() && !(t instanceof s.cc) && "function" == typeof n.retry && n.retry(e, t),
                    })
                  })
                })(l, () => e)
              return () => {
                ;((e = !1), t())
              }
            }),
            (t = [l]),
            (a[0] = l),
            (a[1] = e),
            (a[2] = t))
          : ((e = a[1]), (t = a[2])),
        (0, i.useEffect)(e, t),
        null
      )
    }
    a.d(
      t,
      {},
      {
        $: function () {
          let e,
            t,
            a,
            s,
            u,
            d = (0, r.c)(11),
            g = (0, n.gh)(v.Qy),
            m = (0, n.Ul)(x),
            h = (0, i.useRef)(null)
          ;(d[0] !== m || d[1] !== g
            ? ((e = () => {
                if (null == m || !g.get(c.i)) return
                let { prefetch: e, ...t } = (0, f.fT)(g, "v2")
                ;(h.current?.scope !== g || h.current.arm !== t.arm) &&
                  ((h.current = { scope: g, arm: t.arm }),
                  g.get(o.T$).count("codex_pages", "generated_images_home_eligible", t))
              }),
              (t = [g, m]),
              (d[0] = m),
              (d[1] = g),
              (d[2] = e),
              (d[3] = t))
            : ((e = d[2]), (t = d[3])),
            (0, i.useEffect)(e, t))
          let y = (0, n.Ul)(b)
          d[4] !== m || d[5] !== y ? ((a = y ? [...(m ?? []), y] : m), (d[4] = m), (d[5] = y), (d[6] = a)) : (a = d[6])
          let p = a
          return (
            d[7] !== p ? ((s = p?.map(I)), (d[7] = p), (d[8] = s)) : (s = d[8]),
            d[9] !== s ? ((u = (0, l.jsx)(l.Fragment, { children: s })), (d[9] = s), (d[10] = u)) : (u = d[10]),
            u
          )
        },
        F: A,
      },
    )
  },
  K9Zg(e, t, a) {
    var l = a("niyd"),
      r = a("zPtR"),
      s = a("dSuP"),
      n = a("MVHH"),
      i = a("kjzf"),
      o = a("ianF"),
      u = a("fo2r"),
      d = a("AApV"),
      c = a("SPnB"),
      g = a("T8X0"),
      f = a("yGJW"),
      m = a("WFY2"),
      h = a("cGrE"),
      y = a("TCFx"),
      v = a("jU86"),
      p = a("vq5I"),
      _ = a("F1Es"),
      x = a("RjIR")
    let b = "CHATGPT_FILE_LIBRARY_CATEGORY_FAVORITES",
      I = "CHATGPT_FILE_LIBRARY_ORIGIN_LIBRARY_SCREEN",
      A = {
        uploaded: "CHATGPT_FILE_LIBRARY_SOURCE_FILTER_UPLOADED",
        generated: "CHATGPT_FILE_LIBRARY_SOURCE_FILTER_GENERATED",
      },
      j = {
        meetings: "CHATGPT_FILE_LIBRARY_FILE_TYPE_FILTER_MEETINGS",
        pages: "CHATGPT_FILE_LIBRARY_FILE_TYPE_FILTER_PAGES",
        images: "CHATGPT_FILE_LIBRARY_FILE_TYPE_FILTER_IMAGES",
        documents: "CHATGPT_FILE_LIBRARY_FILE_TYPE_FILTER_DOCUMENTS",
        spreadsheets: "CHATGPT_FILE_LIBRARY_FILE_TYPE_FILTER_SPREADSHEETS",
        presentations: "CHATGPT_FILE_LIBRARY_FILE_TYPE_FILTER_PRESENTATIONS",
        pdfs: "CHATGPT_FILE_LIBRARY_FILE_TYPE_FILTER_PDFS",
      }
    function E(e, t) {
      return e + (t.favoriteItemCount ?? t.items.length)
    }
    a.d(
      t,
      {},
      {
        m: function (e) {
          let t,
            a,
            T,
            N = (0, l.c)(5),
            { initialEntryPoint: S } = e,
            R = (0, u.gh)(v.Qy),
            [w] = (0, d.useState)(S)
          N[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = {}), (N[0] = t)) : (t = N[0])
          let L = (0, d.useRef)(t)
          return (
            N[1] !== w || N[2] !== R
              ? ((a = () => {
                  let e,
                    t = !0,
                    a = L.current,
                    l = () =>
                      t &&
                      !a.failed &&
                      "favorites" === R.value.tab &&
                      null == R.value.directoryId &&
                      !R.value.deleted &&
                      R.get(x._) &&
                      R.get(c.chatGptAuthenticatedAccountId$) === R.value.accountId &&
                      R.get(c.chatGptAuthenticatedUserId$) === R.value.userId,
                    u = () => ({
                      sessionId: R.get(h.Vu).sessionId,
                      libraryVariant: "CHATGPT_FILE_LIBRARY_VARIANT_DEFAULT",
                      productExperience: "work" === R.get(g.uI) ? "work" : "chat",
                    }),
                    d = () => {
                      a.operation = { operationId: crypto.randomUUID(), startedAtMs: performance.now() }
                    },
                    T = (e) => {
                      ;(0, f.yy)(R, s.N6, { ...u(), libraryOrigin: I, ...e })
                    },
                    N = R.queryClient.getQueryCache().subscribe((t) => {
                      try {
                        if (
                          ("updated" !== t.type && "removed" !== t.type) ||
                          "library-api" !== t.query.queryKey[0] ||
                          "browse" !== t.query.queryKey[3] ||
                          !l() ||
                          t.query.queryHash !== (0, i.EN)(R.query.getOptions(v.i3).queryKey)
                        )
                          return
                        if ("removed" === t.type) {
                          e = void 0
                          return
                        }
                        if ("fetch" === t.action.type)
                          ((e = {
                            operationId: crypto.randomUUID(),
                            startedAtMs: performance.now(),
                            loadType:
                              t.query.state.fetchMeta?.fetchMore?.direction === "forward"
                                ? "CHATGPT_FILE_LIBRARY_LOAD_TYPE_APPEND"
                                : "CHATGPT_FILE_LIBRARY_LOAD_TYPE_REFRESH",
                          }),
                            (null == a.operation || a.operation.operationId === a.lastResultsOperationId) && d(),
                            (0, f.yy)(R, s.Xz, {
                              ...u(),
                              category: b,
                              libraryOrigin: I,
                              operationId: e.operationId,
                              loadType: e.loadType,
                              trigger: (0, _.e)(t.query, "start"),
                            }))
                        else if (
                          null == e ||
                          ("error" !== t.action.type && ("success" !== t.action.type || t.action.manual))
                        )
                          "setState" === t.action.type && "idle" === t.query.state.fetchStatus && (e = void 0)
                        else {
                          let a = e
                          if (((e = void 0), "error" === t.action.type && t.action.error instanceof o.cc)) return
                          let l = "success" === t.action.type
                          ;(0, f.yy)(R, s.Xz, {
                            ...u(),
                            category: b,
                            libraryOrigin: I,
                            success: l,
                            operationId: a.operationId,
                            loadType: a.loadType,
                            latencyMs: (0, r.N3)(performance.now() - a.startedAtMs, "round"),
                            itemCount: l ? (0, r.PZ)(R.query.getData(v.i3)?.pages.reduce(E, 0) ?? 0) : void 0,
                            errorType: l ? void 0 : "request_failed",
                            error: "error" === t.action.type ? (0, p.QJ)(t.action.error, "file-request") : void 0,
                          })
                        }
                      } catch (e) {
                        ;((a.failed = !0),
                          m.v.warning("Favorites analytics failed", {
                            safe: { stage: "query" },
                            sensitive: { error: e },
                          }))
                      }
                    }),
                    S = R.watch((e) => {
                      if (!a.failed)
                        try {
                          let t = a.location,
                            i = a.viewMode,
                            o = e.get(v.YH)
                          ;((a.location = e.value), (a.viewMode = o))
                          let g = e.get(x._),
                            h = e.get(c.chatGptAuthenticatedAccountId$),
                            p = e.get(c.chatGptAuthenticatedUserId$)
                          if (!g || h !== e.value.accountId || p !== e.value.userId || !l()) {
                            ;((a.active = !1), (a.hadLoadError = !1))
                            return
                          }
                          let _ =
                              "grid" === o ? "CHATGPT_FILE_LIBRARY_LAYOUT_GRID" : "CHATGPT_FILE_LIBRARY_LAYOUT_LIST",
                            I = "grid" === o ? "library_grid" : "library_list",
                            E = JSON.stringify(t?.sources) !== JSON.stringify(e.value.sources),
                            N = JSON.stringify(t?.categories) !== JSON.stringify(e.value.categories)
                          if (a.active) {
                            if (
                              i !== o ||
                              E ||
                              N ||
                              t?.search.toLocaleLowerCase() !== e.value.search.toLocaleLowerCase()
                            ) {
                              d()
                              let a = "CHATGPT_FILE_LIBRARY_ACTION_VIEW_CHANGED"
                              if (
                                (i !== o &&
                                  T({
                                    action: a,
                                    layout: _,
                                    changedProperty: "CHATGPT_FILE_LIBRARY_CHANGED_PROPERTY_LAYOUT",
                                  }),
                                t?.sources[0] !== e.value.sources[0])
                              ) {
                                let t = e.value.sources[0]
                                T({
                                  action: a,
                                  changedProperty: "CHATGPT_FILE_LIBRARY_CHANGED_PROPERTY_SOURCE_FILTER",
                                  sourceFilter: null == t ? "CHATGPT_FILE_LIBRARY_SOURCE_FILTER_NONE" : A[t],
                                })
                              }
                              if (t?.categories[0] !== e.value.categories[0]) {
                                let t = e.value.categories[0]
                                T({
                                  action: a,
                                  changedProperty: "CHATGPT_FILE_LIBRARY_CHANGED_PROPERTY_FILE_TYPE_FILTER",
                                  fileTypeFilter: null == t ? "CHATGPT_FILE_LIBRARY_FILE_TYPE_FILTER_NONE" : j[t],
                                })
                              }
                            }
                          } else
                            (d(),
                              T({
                                action:
                                  null == t
                                    ? "CHATGPT_FILE_LIBRARY_ACTION_SHOWN"
                                    : "CHATGPT_FILE_LIBRARY_ACTION_VIEW_CHANGED",
                                changedProperty: null == t ? void 0 : "CHATGPT_FILE_LIBRARY_CHANGED_PROPERTY_CATEGORY",
                                category: b,
                                layout: _,
                                entryPoint: null == t ? w : void 0,
                                operationId: a.operation?.operationId,
                              }),
                              (0, f.yy)(e, n.aF, {
                                eventType: "CHATGPT_WEB_SAVED_ENTITIES_INTERACTION_EVENT_TYPE_BOOKMARKS_TAB_VIEWED",
                                surface: I,
                                viewMode: o,
                              }))
                          a.active = !0
                          let S = e.get(v.sp).favoritesServerFiltering,
                            R = e.get(v.i3, { enabled: !1 })
                          ;(R.isError &&
                            !a.hadLoadError &&
                            (0, f.yy)(e, n.aF, {
                              eventType: "CHATGPT_WEB_SAVED_ENTITIES_INTERACTION_EVENT_TYPE_BOOKMARKS_LOAD_ERROR",
                              surface: I,
                              result: "error",
                              viewMode: o,
                            }),
                            (a.hadLoadError = R.isError))
                          let L = a.operation,
                            M = e.get(v.en)
                          if (
                            null == L ||
                            L.operationId === a.lastResultsOperationId ||
                            null == R.data ||
                            R.isPending ||
                            R.isFetching ||
                            R.isError ||
                            (!S &&
                              (e.value.search || e.value.categories.length > 0 || e.value.sources.length > 0) &&
                              R.hasNextPage)
                          )
                            return
                          let P = R.data.pages
                          queueMicrotask(() => {
                            try {
                              let t
                              if (
                                !l() ||
                                a.operation !== L ||
                                a.lastResultsOperationId === L.operationId ||
                                e.get(v.i3, { enabled: !1 }).isFetching
                              )
                                return
                              let n = (0, y.me)(P).filter((e) => !M.has((0, y.sm)(e))).length
                              if (0 === n && (S || !e.value.search) && R.hasNextPage) return
                              ;((a.lastResultsOperationId = L.operationId),
                                0 !== n ||
                                  e.value.search ||
                                  (t =
                                    e.value.categories.length > 0 || e.value.sources.length > 0
                                      ? "CHATGPT_FILE_LIBRARY_EMPTY_REASON_FILTER"
                                      : "CHATGPT_FILE_LIBRARY_EMPTY_REASON_NO_LIBRARY_FILES"),
                                (0, f.yy)(e, s.oq, {
                                  ...u(),
                                  category: b,
                                  operationId: L.operationId,
                                  latencyMs: (0, r.N3)(performance.now() - L.startedAtMs, "round"),
                                  visibleItemCount: (0, r.PZ)(n),
                                  emptyReason: t,
                                }))
                            } catch (e) {
                              ;((a.failed = !0),
                                m.v.warning("Favorites analytics failed", {
                                  safe: { stage: "results" },
                                  sensitive: { error: e },
                                }))
                            }
                          })
                        } catch (e) {
                          ;((a.failed = !0),
                            m.v.warning("Favorites analytics failed", {
                              safe: { stage: "view" },
                              sensitive: { error: e },
                            }))
                        }
                    })
                  return () => {
                    ;((t = !1), S(), N())
                  }
                }),
                (T = [w, R]),
                (N[1] = w),
                (N[2] = R),
                (N[3] = a),
                (N[4] = T))
              : ((a = N[3]), (T = N[4])),
            (0, d.useLayoutEffect)(a, T),
            null
          )
        },
      },
    )
  },
  uxCS(e, t, a) {
    var l = a("alUj"),
      r = a("niyd"),
      s = a("on57"),
      n = a("zkPp")
    a.d(
      t,
      {},
      {
        e: function (e) {
          let t,
            a,
            i,
            o,
            u = (0, r.c)(8)
          return (
            u[0] !== e ? (({ className: t, ...a } = e), (u[0] = e), (u[1] = t), (u[2] = a)) : ((t = u[1]), (a = u[2])),
            u[3] !== t
              ? ((i = (0, s.A)("-mx-[var(--padding-row-cell-x,var(--padding-row-x))]", t)), (u[3] = t), (u[4] = i))
              : (i = u[4]),
            u[5] !== a || u[6] !== i
              ? ((o = (0, l.jsx)(n.eb, { ...a, className: i, role: "grid" })), (u[5] = a), (u[6] = i), (u[7] = o))
              : (o = u[7]),
            o
          )
        },
      },
    )
  },
  EAun(e, t, a) {
    var l = a("alUj"),
      r = a("niyd"),
      s = a("fo2r"),
      n = a("Uokk"),
      i = a("ygO2"),
      o = a("jU86")
    function u(e) {
      let t,
        a,
        u,
        d,
        c,
        g = (0, r.c)(13),
        { error: f, paint: m } = e,
        h = (0, s.gh)(o.Qy),
        { data: y } = (0, s.Ul)(o.rQ)
      return (
        g[0] !== f
          ? ((t =
              "not-found" === f
                ? (0, l.jsx)(n.A, {
                    id: "library.folder.notFoundOrNoAccess",
                    defaultMessage: "This folder doesn\u2019t exist or you don\u2019t have access",
                  })
                : (0, l.jsx)(n.A, {
                    id: "artifacts.folder_surface.sharepoint.permission_denied.description",
                    defaultMessage: "You don\u2019t have permission to view this site or folder.",
                  })),
            (g[0] = f),
            (g[1] = t))
          : (t = g[1]),
        g[2] !== y?.items || g[3] !== y?.items.at || g[4] !== h
          ? ((a = () => {
              let e = y?.items.at(-2)
              ;(0, o.zl)(h, (0, o.SE)({ ...h.value, directoryId: e?.is_root ? null : (e?.id ?? null) }))
            }),
            (g[2] = y?.items),
            (g[3] = y?.items.at),
            (g[4] = h),
            (g[5] = a))
          : (a = g[5]),
        g[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, l.jsx)(n.A, {
              id: "artifacts.folder_surface.sharepoint.permission_denied.button.back",
              defaultMessage: "Go back",
            })),
            (g[6] = u))
          : (u = g[6]),
        g[7] !== a ? ((d = (0, l.jsx)(i.$, { onClick: a, children: u })), (g[7] = a), (g[8] = d)) : (d = g[8]),
        g[9] !== m || g[10] !== t || g[11] !== d
          ? ((c = (0, l.jsxs)("div", {
              className: "flex flex-col items-center gap-4 py-12",
              role: "alert",
              children: [m, t, d],
            })),
            (g[9] = m),
            (g[10] = t),
            (g[11] = d),
            (g[12] = c))
          : (c = g[12]),
        c
      )
    }
    a.d(
      t,
      {},
      {
        _: function (e) {
          let t,
            a,
            s,
            o,
            d = (0, r.c)(12),
            { favorites: c, onRetry: g, folderError: f, paint: m } = e
          if (null != f) {
            let e
            return (
              d[0] !== f || d[1] !== m
                ? ((e = (0, l.jsx)(u, { error: f, paint: m })), (d[0] = f), (d[1] = m), (d[2] = e))
                : (e = d[2]),
              e
            )
          }
          return (
            d[3] !== c
              ? ((t = c
                  ? (0, l.jsx)(n.A, { id: "library.favorites.loadFailed", defaultMessage: "Failed to load favorites" })
                  : (0, l.jsx)(n.A, { id: "libraryNext.results.failed", defaultMessage: "Failed to load files." })),
                (d[3] = c),
                (d[4] = t))
              : (t = d[4]),
            d[5] === Symbol.for("react.memo_cache_sentinel")
              ? ((a = (0, l.jsx)(n.A, { id: "libraryNext.results.retry", defaultMessage: "Try again" })), (d[5] = a))
              : (a = d[5]),
            d[6] !== g ? ((s = (0, l.jsx)(i.$, { onClick: g, children: a })), (d[6] = g), (d[7] = s)) : (s = d[7]),
            d[8] !== m || d[9] !== t || d[10] !== s
              ? ((o = (0, l.jsxs)("div", {
                  className: "flex flex-col items-center gap-4 py-12",
                  role: "alert",
                  children: [m, t, s],
                })),
                (d[8] = m),
                (d[9] = t),
                (d[10] = s),
                (d[11] = o))
              : (o = d[11]),
            o
          )
        },
      },
    )
  },
  fhVa(e, t, a) {
    a.a(e, async function (e, l) {
      try {
        var r = a("alUj"),
          s = a("niyd"),
          n = a("on57"),
          i = a("fo2r"),
          o = a("AApV"),
          u = a("To5n"),
          d = a("OHD8k"),
          c = a("Bbed"),
          g = a("e1xH"),
          f = a("kqqm"),
          m = a("sg90"),
          h = a("pdPj"),
          y = a("V080"),
          v = a("VpUQ"),
          p = a("cGrE"),
          _ = a("Vcg4"),
          x = a("jU86"),
          b = a("X5eB"),
          I = a("K9Zg"),
          A = a("XmDk"),
          j = a("kQiD"),
          E = a("aYWA"),
          T = a("BV4m"),
          N = a("dLIb"),
          S = a("wHLp"),
          R = a("M4Gn"),
          w = a("QoH2"),
          L = a("Wg4b"),
          M = a("XEnQ"),
          P = a("LVlF"),
          F = a("dX4t"),
          C = a("jx6J"),
          U = a("UgOu"),
          k = e([A])
        A = (k.then ? (await k)() : k)[0]
        let H = (0, c._)(async () => (await a.e(432250).then(() => a("hAA2"))).PendingPageArchives),
          B = (0, c._)(async () => (await a.e(856236).then(() => a("USMx"))).PendingSpaceArchives)
        function D(e) {
          return (0, r.jsx)(O, { onOpenItem: e })
        }
        function O(e) {
          let t,
            a,
            l,
            n,
            d,
            c,
            g,
            f,
            m = (0, s.c)(25),
            { onOpenItem: h } = e,
            y = (0, u.zy)(),
            v = (0, u.Zp)()
          m[0] !== y.search ? ((t = (0, S.G)(y.search)), (m[0] = y.search), (m[1] = t)) : (t = m[1])
          let p = t
          ;(m[2] !== y.hash || m[3] !== y.pathname || m[4] !== y.search || m[5] !== y.state || m[6] !== v
            ? ((a = () => {
                let e = new URLSearchParams(y.search)
                e.has("entry_point") &&
                  ((0, x.ER)(y.pathname, y.search).storageCleanup && e.set("storage_cleanup", "true"),
                  e.delete("entry_point"),
                  v({ pathname: y.pathname, search: e.toString(), hash: y.hash }, { replace: !0, state: y.state }))
              }),
              (m[2] = y.hash),
              (m[3] = y.pathname),
              (m[4] = y.search),
              (m[5] = y.state),
              (m[6] = v),
              (m[7] = a))
            : (a = m[7]),
            m[8] !== y || m[9] !== v ? ((l = [y, v]), (m[8] = y), (m[9] = v), (m[10] = l)) : (l = m[10]),
            (0, o.useEffect)(a, l))
          let _ = y.state
          return (
            m[12] === Symbol.for("react.memo_cache_sentinel") ? ((n = {}), (m[12] = n)) : (n = m[12]),
            m[13] !== y.pathname || m[14] !== y.search || m[15] !== _
              ? ((d = (0, x.ER)(y.pathname, y.search, "/library", _)),
                (m[13] = y.pathname),
                (m[14] = y.search),
                (m[15] = _),
                (m[16] = d))
              : (d = m[16]),
            m[17] !== d ? ((c = { ...d, entrySurface: "library" }), (m[17] = d), (m[18] = c)) : (c = m[18]),
            m[19] !== p || m[20] !== h
              ? ((g = (0, r.jsx)(Y, { entryPoint: p, onOpenItem: h })), (m[19] = p), (m[20] = h), (m[21] = g))
              : (g = m[21]),
            m[22] !== c || m[23] !== g
              ? ((f = (0, r.jsx)(i.Ui, {
                  scope: x.vn,
                  value: n,
                  children: (0, r.jsx)(i.Ui, { scope: x.Qy, value: c, children: g }),
                })),
                (m[22] = c),
                (m[23] = g),
                (m[24] = f))
              : (f = m[24]),
            f
          )
        }
        function Y(e) {
          let t,
            a,
            l,
            u,
            d,
            c,
            A,
            S,
            M,
            k,
            D,
            O,
            Y,
            V,
            Q,
            q,
            z,
            $,
            K,
            W,
            J,
            Z,
            X,
            ee,
            et,
            ea,
            el,
            er = (0, s.c)(96),
            {
              scrollContainerRef: es,
              entryPoint: en,
              isVisible: ei,
              flatSpace: eo,
              onOpenItem: eu,
              title: ed,
              controls: ec,
              navigation: eg,
              results: ef,
              onSelectionToolbarMount: em,
            } = e,
            eh = void 0 === ei || ei,
            ey = void 0 !== eo && eo,
            ev = (0, i.gh)(x.Qy),
            ep = (0, i.Ul)(h.l),
            e_ = (0, i.Ul)(x.eY),
            ex = (0, i.Ul)(w.N3),
            eb = (0, i.Ul)(ev.value.deleted ? g.pagesEnabled$ : null),
            eI = (0, i.Ul)(eb ? x.RK : null),
            eA = (0, i.Ul)(ev.value.deleted ? m.Q : null),
            ej = (0, o.useRef)(null),
            eE = es ?? ej
          ;(er[0] !== ev
            ? ((t = () => (0, x.Rd)(ev)), (a = [ev]), (er[0] = ev), (er[1] = t), (er[2] = a))
            : ((t = er[1]), (a = er[2])),
            (0, o.useEffect)(t, a),
            er[3] !== eh || er[4] !== ev
              ? ((l = () => {
                  if (eh) return (0, x.iK)(ev)
                }),
                (u = [ev, eh]),
                (er[3] = eh),
                (er[4] = ev),
                (er[5] = l),
                (er[6] = u))
              : ((l = er[5]), (u = er[6])),
            (0, o.useEffect)(l, u),
            er[7] !== ev ? ((d = (e) => (0, p.np)(ev, { category: e })), (er[7] = ev), (er[8] = d)) : (d = er[8]))
          let eT = d
          if (!ev.value.deleted && !ev.value.search && null == ev.value.directoryId) {
            let e, t
            ;(er[9] !== ev ? ((e = (e) => (0, x.zl)(ev, e)), (er[9] = ev), (er[10] = e)) : (e = er[10]),
              er[11] !== eT || er[12] !== ev.value || er[13] !== e
                ? ((t = (0, r.jsx)(R.I2, {
                    basePath: ev.value.basePath,
                    browseLocation: ev.value,
                    selectedKey: ev.value.tab,
                    onFileTabSelect: eT,
                    onNavigate: e,
                  })),
                  (er[11] = eT),
                  (er[12] = ev.value),
                  (er[13] = e),
                  (er[14] = t))
                : (t = er[14]),
              (c = t))
          }
          ;(er[16] !== ev.value.accountId || er[17] !== ev.value.userId
            ? ((A = JSON.stringify([ev.value.accountId, ev.value.userId])),
              (er[16] = ev.value.accountId),
              (er[17] = ev.value.userId),
              (er[18] = A))
            : (A = er[18]),
            er[19] !== ey || er[20] !== eh || er[21] !== A
              ? ((S = (0, r.jsx)(F.M, { isVisible: eh, flatSpace: ey }, A)),
                (er[19] = ey),
                (er[20] = eh),
                (er[21] = A),
                (er[22] = S))
              : (S = er[22]))
          let eN = S
          er[23] !== eI || er[24] !== eu || er[25] !== ef || er[26] !== eb
            ? ((M = eb
                ? (0, r.jsx)(E.Y, { onOpenItem: eu, emptyingTrash: !!eI })
                : (ef ?? (0, r.jsx)(E.Y, { onOpenItem: eu }))),
              (er[23] = eI),
              (er[24] = eu),
              (er[25] = ef),
              (er[26] = eb),
              (er[27] = M))
            : (M = er[27])
          let eS = M,
            eR = "library" === ev.value.entrySurface && U.A.standalone
          ;(er[28] !== eR
            ? ((k = (0, n.A)("h-full min-h-0 contain-layout", eR)), (er[28] = eR), (er[29] = k))
            : (k = er[29]),
            er[30] !== eh ? ((D = eh ? (0, r.jsx)(b.$, {}) : null), (er[30] = eh), (er[31] = D)) : (D = er[31]),
            er[32] !== ev.value.accountId || er[33] !== ev.value.userId
              ? ((O = JSON.stringify([ev.value.accountId, ev.value.userId])),
                (er[32] = ev.value.accountId),
                (er[33] = ev.value.userId),
                (er[34] = O))
              : (O = er[34]),
            er[35] !== en || er[36] !== O
              ? ((Y = (0, r.jsx)(I.m, { initialEntryPoint: en }, O)), (er[35] = en), (er[36] = O), (er[37] = Y))
              : (Y = er[37]),
            er[38] !== ev.value.accountId || er[39] !== ev.value.userId
              ? ((V = JSON.stringify([ev.value.accountId, ev.value.userId])),
                (er[38] = ev.value.accountId),
                (er[39] = ev.value.userId),
                (er[40] = V))
              : (V = er[40]))
          let ew = `analytics:${V}`
          ;(er[41] !== en || er[42] !== ew
            ? ((Q = (0, r.jsx)(_.i, { initialEntryPoint: en }, ew)), (er[41] = en), (er[42] = ew), (er[43] = Q))
            : (Q = er[43]),
            er[44] === Symbol.for("react.memo_cache_sentinel")
              ? ((q = (0, r.jsx)(T.c, {})), (er[44] = q))
              : (q = er[44]),
            er[45] !== ed
              ? ((z = void 0 === ed ? (0, r.jsx)(R.e9, {}) : ed), (er[45] = ed), (er[46] = z))
              : (z = er[46]))
          let eL = ey ? null : eN
          er[47] !== ec || er[48] !== ev.value.accountId || er[49] !== ev.value.deleted || er[50] !== eA
            ? (($ =
                void 0 === ec
                  ? !eA &&
                    (0, r.jsx)(R.pH, {
                      actions: ev.value.deleted
                        ? void 0
                        : (0, r.jsx)(y.Rr, { handleOnboarding: !0 }, ev.value.accountId),
                    })
                  : ec),
              (er[47] = ec),
              (er[48] = ev.value.accountId),
              (er[49] = ev.value.deleted),
              (er[50] = eA),
              (er[51] = $))
            : ($ = er[51])
          let eM = void 0 === eg ? c : eg,
            eP = ey ? eN : null
          return (
            er[52] !== eh || er[53] !== eb
              ? ((K = eh && eb ? (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(B, {}), (0, r.jsx)(H, {})] }) : null),
                (er[52] = eh),
                (er[53] = eb),
                (er[54] = K))
              : (K = er[54]),
            er[55] !== eI || er[56] !== ev.value.deleted || er[57] !== eA
              ? ((W = ev.value.deleted && (!eA || eI) ? (0, r.jsx)(v.e, {}) : null),
                (er[55] = eI),
                (er[56] = ev.value.deleted),
                (er[57] = eA),
                (er[58] = W))
              : (W = er[58]),
            er[59] !== e_ || er[60] !== ep || er[61] !== ev.value.search
              ? ((J = ep && e_ && !ev.value.search && (0, r.jsx)(j.Y, {})),
                (er[59] = e_),
                (er[60] = ep),
                (er[61] = ev.value.search),
                (er[62] = J))
              : (J = er[62]),
            er[63] !== e_ ? ((Z = !1), (er[63] = e_), (er[64] = Z)) : (Z = er[64]),
            er[65] !== eI || er[66] !== eS || er[67] !== eA
              ? ((X = eA && !eI ? (0, r.jsx)(f.nY, { view: "trash" }) : eS),
                (er[65] = eI),
                (er[66] = eS),
                (er[67] = eA),
                (er[68] = X))
              : (X = er[68]),
            er[69] !== eE || er[70] !== X
              ? ((ee = (0, r.jsx)(G, { children: (0, r.jsx)(L.G, { scrollContainerRef: eE, children: X }) })),
                (er[69] = eE),
                (er[70] = X),
                (er[71] = ee))
              : (ee = er[71]),
            er[72] !== eE ||
            er[73] !== z ||
            er[74] !== eL ||
            er[75] !== $ ||
            er[76] !== eM ||
            er[77] !== eP ||
            er[78] !== K ||
            er[79] !== W ||
            er[80] !== J ||
            er[81] !== Z ||
            er[82] !== ee
              ? ((et = (0, r.jsx)(C.v, {
                  children: (0, r.jsxs)(N.WI, {
                    scrollContainerRef: eE,
                    title: z,
                    banner: eL,
                    controls: $,
                    navigation: eM,
                    children: [eP, K, W, J, Z, ee],
                  }),
                })),
                (er[72] = eE),
                (er[73] = z),
                (er[74] = eL),
                (er[75] = $),
                (er[76] = eM),
                (er[77] = eP),
                (er[78] = K),
                (er[79] = W),
                (er[80] = J),
                (er[81] = Z),
                (er[82] = ee),
                (er[83] = et))
              : (et = er[83]),
            er[84] !== eI || er[85] !== em || er[86] !== ex || er[87] !== eE
              ? ((ea =
                  eI || (null != ex && ex.entry?.node.saved_entity == null)
                    ? null
                    : (0, r.jsx)(P.l, { scrollContainerRef: eE, onMount: em })),
                (er[84] = eI),
                (er[85] = em),
                (er[86] = ex),
                (er[87] = eE),
                (er[88] = ea))
              : (ea = er[88]),
            er[89] !== k || er[90] !== D || er[91] !== Y || er[92] !== Q || er[93] !== et || er[94] !== ea
              ? ((el = (0, r.jsxs)("div", { className: k, children: [D, Y, Q, q, et, ea] })),
                (er[89] = k),
                (er[90] = D),
                (er[91] = Y),
                (er[92] = Q),
                (er[93] = et),
                (er[94] = ea),
                (er[95] = el))
              : (el = er[95]),
            el
          )
        }
        function G(e) {
          let t,
            a,
            l = (0, s.c)(5),
            { children: o } = e,
            u = (0, i.Ul)(M.oe).size > 0 && "pb-24"
          return (
            l[0] !== u ? ((t = (0, n.A)("flex min-h-0 flex-1 flex-col", u)), (l[0] = u), (l[1] = t)) : (t = l[1]),
            l[2] !== o || l[3] !== t
              ? ((a = (0, r.jsx)("div", { className: t, children: o })), (l[2] = o), (l[3] = t), (l[4] = a))
              : (a = l[4]),
            a
          )
        }
        ;(a.d(
          t,
          {},
          {
            LibraryPage: function () {
              let e,
                t = (0, s.c)(1)
              return (
                t[0] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, r.jsxs)(r.Fragment, {
                      children: [
                        (0, r.jsx)(d.G.HeaderLayout, { contentInset: "none", inline: !0 }),
                        (0, r.jsx)(A.$, { children: D }),
                      ],
                    })),
                    (t[0] = e))
                  : (e = t[0]),
                e
              )
            },
            b: Y,
          },
        ),
          l())
      } catch (e) {
        l(e)
      }
    })
  },
  kQiD(e, t, a) {
    var l = a("alUj"),
      r = a("niyd"),
      s = a("nGRg"),
      n = a("fo2r"),
      i = a("AApV"),
      o = a("VsZQ"),
      u = a("Uokk"),
      d = a("Hh7n"),
      c = a("iHfE"),
      g = a("t5e6"),
      f = a("ygO2"),
      m = a("HOLv"),
      h = a("Fj96"),
      y = a("OWtl"),
      v = a("WFY2")
    function p(e) {
      v.v.warning("Failed to open reference image dialog", { safe: {}, sensitive: { error: e } })
    }
    a.d(
      t,
      {},
      {
        Y: function () {
          let e,
            t,
            a,
            v,
            _,
            x,
            b,
            I,
            A,
            j,
            E,
            T = (0, r.c)(25),
            N = (0, n.gh)(y.u),
            S = (0, i.useId)(),
            R = (0, o.A)(),
            { data: w } = (0, n.Ul)(c.$4)
          T[0] !== N
            ? ((e = (e) => {
                ;(null == e ? (0, d.h9)(N) : (0, d.Su)(N, e)).catch(p)
              }),
              (T[0] = N),
              (T[1] = e))
            : (e = T[1])
          let L = e
          return (
            T[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, l.jsx)(u.A, { ...h.T.libraryHeading })), (T[2] = t))
              : (t = T[2]),
            T[3] !== S
              ? ((a = (0, l.jsx)("h2", { id: S, className: "text-sm font-semibold text-primary", children: t })),
                (T[3] = S),
                (T[4] = a))
              : (a = T[4]),
            T[5] !== R ? ((v = R.formatMessage(h.T.addReference)), (T[5] = R), (T[6] = v)) : (v = T[6]),
            T[7] !== L ? ((_ = () => L()), (T[7] = L), (T[8] = _)) : (_ = T[8]),
            T[9] === Symbol.for("react.memo_cache_sentinel")
              ? ((x = (0, l.jsx)(m.I, { asset: s.f })), (b = (0, l.jsx)(u.A, { ...h.T.add })), (T[9] = x), (T[10] = b))
              : ((x = T[9]), (b = T[10])),
            T[11] !== v || T[12] !== _
              ? ((I = (0, l.jsx)("li", {
                  className: "shrink-0",
                  children: (0, l.jsxs)(f.$, {
                    "aria-label": v,
                    color: "outlineGhost",
                    radius: "full",
                    size: "dialogAction",
                    onClick: _,
                    children: [x, b],
                  }),
                })),
                (T[11] = v),
                (T[12] = _),
                (T[13] = I))
              : (I = T[13]),
            T[14] !== R || T[15] !== L || T[16] !== w
              ? ((A = w?.map((e) => {
                  let t = "self" === e.entity_type ? R.formatMessage(h.T.entitySelf) : e.entity_name
                  return (0, l.jsx)(
                    "li",
                    {
                      className: "shrink-0",
                      children: (0, l.jsxs)(f.$, {
                        className: "ps-1.25",
                        "aria-label": R.formatMessage(h.T.libraryManage, { name: t }),
                        color: "outline",
                        radius: "full",
                        size: "dialogAction",
                        onClick: () => L(e),
                        children: [
                          (0, l.jsx)(g.A, {
                            alt: "",
                            assetPointer: e.thumbnail_asset_pointer ?? e.asset_pointer,
                            fallbackUrl: e.thumbnail_url ?? e.content_url,
                            name: t,
                          }),
                          (0, l.jsx)("span", { className: "max-w-40 truncate", children: t }),
                        ],
                      }),
                    },
                    e.id,
                  )
                })),
                (T[14] = R),
                (T[15] = L),
                (T[16] = w),
                (T[17] = A))
              : (A = T[17]),
            T[18] !== I || T[19] !== A
              ? ((j = (0, l.jsxs)("ul", {
                  className: "no-scrollbar mt-3 flex min-w-0 items-center gap-2 overflow-x-auto pb-1",
                  children: [I, A],
                })),
                (T[18] = I),
                (T[19] = A),
                (T[20] = j))
              : (j = T[20]),
            T[21] !== S || T[22] !== a || T[23] !== j
              ? ((E = (0, l.jsxs)("section", { "aria-labelledby": S, className: "py-4", children: [a, j] })),
                (T[21] = S),
                (T[22] = a),
                (T[23] = j),
                (T[24] = E))
              : (E = T[24]),
            E
          )
        },
      },
    )
  },
  aYWA(e, t, a) {
    a.d(t, { O: () => ei, Y: () => er })
    var l = a("alUj"),
      r = a("niyd"),
      s = a("TtsH"),
      n = a("UuAS"),
      i = a("c5Pt"),
      o = a("mOff"),
      u = a("on57"),
      d = a("fo2r"),
      c = a("AApV"),
      g = a("Uokk"),
      f = a("VsZQ"),
      m = a("ygO2"),
      h = a("HOLv"),
      y = a("bVeK"),
      v = a("wZQ4"),
      p = a("FrrB"),
      _ = a("wEIr"),
      x = a("zkPp"),
      b = a("X3K1"),
      I = a("KIKs"),
      A = a("WuYL"),
      j = a("e1xH"),
      E = a("kqqm"),
      T = a("OMIV"),
      N = a("V080"),
      S = a("tl2n"),
      R = a("CpsU"),
      w = a.n(R),
      L = a("SPnB"),
      M = a("rvFo"),
      P = a("TCFx"),
      F = a("jU86"),
      C = a("ahQQ")
    let U = (0, d.vU)(C.oD, (e, { get: t, scope: a }) => {
        let l = t(F.c7),
          { accountId: r, userId: s } = a.value
        return {
          queryKey: ["library-api", r, s, "folder-previews", e],
          queryFn: ({ signal: t }) =>
            l.safePost("/files/library/folder-previews", {
              requestBody: { directory_ids: e },
              expectedErrorStatuses: [403, 404],
              signal: t,
            }),
          staleTime: M.D.THIRTY_SECONDS,
          retry: !1,
        }
      }),
      k = (0, d.i1)(
        C.Qy,
        (e, { get: t, scope: a }) => {
          let { accountId: l, userId: r } = a.value
          if (!r || !l || t(L.chatGptAuthenticatedUserId$) !== r || t(L.chatGptAuthenticatedAccountId$) !== l) return e
          let s = !!a.value.search,
            n = new Set(
              e.flatMap((e) =>
                "node" in e && (0, P.m_)(e) && (!s || ("owned" === e.node.access_kind && "native" === (0, P.sm)(e)))
                  ? [e.node.id]
                  : [],
              ),
            )
          if (0 === n.size) return e
          let i = []
          for (let e of t(F.i3).data?.pages ?? []) {
            if (s && e.searchPending) continue
            let t = e.items.flatMap(({ node: e }) => (n.delete(e.id) ? [e.id] : []))
            if ((i.push(...w()(t, 100)), 0 === n.size)) break
          }
          s || i.push(...w()([...n], 100))
          let o = new Map()
          for (let e of i) {
            let a = t(U, e)
            for (let t of e) {
              let e = a.data?.[t]
              ;(void 0 !== e || a.isPending) && o.set(t, e ?? null)
            }
          }
          return 0 === o.size
            ? e
            : e.map((e) => {
                let t = "node" in e ? o.get(e.node.id) : void 0
                return void 0 === t ? e : { ...e, folderPreviewItems: t }
              })
        },
        { key: (e) => e, autoDispose: !0 },
      )
    var D = a("yqtf"),
      O = a("DZee"),
      Y = a("RjIR"),
      G = a("uxCS"),
      H = a("T7QO"),
      B = a("uSjY"),
      V = a("LcBG"),
      Q = a("e3Ux"),
      q = a("QufO"),
      z = a("oGMr"),
      $ = a("FBu8"),
      K = a("EAun"),
      W = a("lbUx"),
      J = a("mdUy"),
      Z = a("XEnQ")
    function X(e) {
      let t,
        a,
        s = (0, r.c)(6),
        n = (0, d.Ul)(L.chatGptAuthenticatedAccountId$),
        i = (0, d.Ul)(L.chatGptAuthenticatedUserId$)
      return (
        s[0] !== n || s[1] !== i ? ((t = JSON.stringify([i, n])), (s[0] = n), (s[1] = i), (s[2] = t)) : (t = s[2]),
        s[3] !== e || s[4] !== t ? ((a = (0, l.jsx)(ee, { ...e }, t)), (s[3] = e), (s[4] = t), (s[5] = a)) : (a = s[5]),
        a
      )
    }
    function ee(e) {
      let t,
        a,
        s,
        n,
        i = (0, r.c)(14),
        { entries: o, groupEdits: u, groupIterations: c, renderedItems: g, renderItem: f, spaceGridLayout: m } = e,
        h = void 0 === c || c,
        y = (0, d.Ul)(Z.CO)
      if (i[0] !== o || i[1] !== u || i[2] !== h || i[3] !== f || i[4] !== g || i[5] !== y || i[6] !== m) {
        let e = u && !y ? (0, J.vK)(o) : new Map()
        if (h && !y) {
          let t = new Map()
          for (let a of o) {
            if (
              !("node" in a) ||
              e.has((0, P.e4)(a)) ||
              "owned" !== a.node.access_kind ||
              !a.node.origination_thread_id
            )
              continue
            let l = a.node,
              r = l.image_iteration_group_id
            if (!r) continue
            let s = JSON.stringify([l.origination_thread_id, r]),
              n = t.get(s) ?? []
            ;(n.push(a), t.set(s, n))
          }
          for (let a of t.values()) {
            if (a.length < 2) continue
            let t = { items: (0, J.HV)(a) }
            for (let l of a) e.set((0, P.e4)(l), t)
          }
        }
        let l = new Set()
        ;((t = V.cZ),
          (a = m),
          (s = g.flatMap((t) => {
            let a = e.get(t.id)
            if (!a) return [t]
            if (l.has(a)) return []
            l.add(a)
            let r = a.items[0]
            return [{ id: (0, P.e4)(r), content: f(r, a) }]
          })),
          (i[0] = o),
          (i[1] = u),
          (i[2] = h),
          (i[3] = f),
          (i[4] = g),
          (i[5] = y),
          (i[6] = m),
          (i[7] = t),
          (i[8] = a),
          (i[9] = s))
      } else ((t = i[7]), (a = i[8]), (s = i[9]))
      return (
        i[10] !== t || i[11] !== a || i[12] !== s
          ? ((n = (0, l.jsx)(t, { layout: a, items: s })), (i[10] = t), (i[11] = a), (i[12] = s), (i[13] = n))
          : (n = i[13]),
        n
      )
    }
    var et = a("sz7l"),
      ea = a("vmOG"),
      el = a("F1Es")
    function er(e) {
      let t,
        a,
        s,
        n,
        i,
        o,
        u,
        c,
        f,
        h,
        y,
        _,
        b,
        I,
        A,
        j,
        E,
        N,
        R,
        w,
        L = (0, r.c)(143),
        {
          rowLayout: M,
          showLeadingDivider: C,
          onOpenItem: U,
          spaceGridLayout: O,
          searchFolderPreviewsActive: G,
          renderContentItem: H,
          items: B,
          supplementalItems: V,
          shortcutsAfterFolders: Q,
          contentPending: J,
          populatedContentMarker: Z,
          renderResultPaint: X,
          notice: ee,
          additionalPagination: et,
          renderSource: ea,
          emptyState: er,
          emptyingTrash: eu,
          reserveDisclosureSpace: ed,
          groupByActivityDate: ec,
        } = e,
        eg = void 0 === M ? "columns" : M,
        ef = void 0 !== C && C
      L[0] !== V ? ((t = void 0 === V ? [] : V), (L[0] = V), (L[1] = t)) : (t = L[1])
      let em = t,
        eh = void 0 !== Q && Q,
        ey = void 0 !== J && J,
        ev = void 0 !== eu && eu,
        ep = void 0 !== ed && ed,
        e_ = void 0 !== ec && ec,
        ex = (0, d.gh)(F.Qy),
        eb = (0, d.Ul)(F.YH),
        eI = (0, d.Ul)(null == B ? F.PP : void 0),
        eA = (0, d.Ul)(F.nt),
        ej = (0, d.Ul)(D.U),
        eE = (0, d.Ul)(F.u$),
        eT = B ?? eI,
        eN = em
      if (eE.length > 0) {
        let e, t
        if (
          (L[2] !== eT || L[3] !== eE
            ? ((e = eT?.filter((e) => !eE.includes((0, P.e4)(e)))), (L[2] = eT), (L[3] = eE), (L[4] = e))
            : (e = L[4]),
          (eT = e),
          L[5] !== eE || L[6] !== eN)
        ) {
          let e
          ;(L[8] !== eE ? ((e = (e) => !eE.includes(e.id)), (L[8] = eE), (L[9] = e)) : (e = L[9]),
            (t = eN.filter(e)),
            (L[5] = eE),
            (L[6] = eN),
            (L[7] = t))
        } else t = L[7]
        eN = t
      }
      let eS = (0, d.Ul)(Y._),
        eR = (0, d.Ul)(F.JZ),
        ew = "favorites" === ex.value.tab && null == ex.value.directoryId && !ex.value.deleted,
        eL = (0, d.Ul)(!!ew && !eS && null != X && T.RS),
        {
          isPending: eM,
          isFetchedAfterMount: eP,
          isFetching: eF,
          error: eC,
          refetch: eU,
          hasNextPage: ek,
          isFetchingNextPage: eD,
          isFetchNextPageError: eO,
          fetchNextPage: eY,
          data: eG,
        } = (0, d.Ul)(F.i3),
        eH = (0, d.Ul)(F.sp),
        eB = (0, d.Ul)(!!(void 0 !== G && G && null != O && "grid" === eb && eH.search && (0, P._w)(eH)) && q.Vp)
      ;(L[10] !== eT ? ((a = eT ?? []), (L[10] = eT), (L[11] = a)) : (a = L[11]),
        (eT = (0, d._U)("grid" === eb && (eH.deferFolderThumbnails || eB) && null != eT ? k : null, a) ?? eT))
      let eV = !!eT?.length || eN.length > 0,
        eQ = (0, d.Ul)(F.IM),
        eq = "error" === (0, d.Ul)(S.dk) && null == ex.value.directoryId && "all" === ex.value.tab
      L[12] !== eC || L[13] !== ex.value.directoryId
        ? ((s = null == ex.value.directoryId ? null : (0, z.m)(eC, (0, P.oh)(ex.value.directoryId))),
          (L[12] = eC),
          (L[13] = ex.value.directoryId),
          (L[14] = s))
        : (s = L[14])
      let ez = s
      if (ew && !eS) {
        let e, t, a
        return (
          L[15] !== eL || L[16] !== X
            ? ((e = !eL && X?.("favorites_unavailable")), (L[15] = eL), (L[16] = X), (L[17] = e))
            : (e = L[17]),
          L[18] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, l.jsx)(g.A, {
                id: "library.favorites.unavailable",
                defaultMessage: "Favorites are not available for this account",
              })),
              (L[18] = t))
            : (t = L[18]),
          L[19] !== e
            ? ((a = (0, l.jsx)(p.A, { layout: "browse", title: (0, l.jsxs)(l.Fragment, { children: [e, t] }) })),
              (L[19] = e),
              (L[20] = a))
            : (a = L[20]),
          a
        )
      }
      L[21] !== ex ? ((n = () => void (0, F.PV)(ex)), (L[21] = ex), (L[22] = n)) : (n = L[22])
      let e$ = n
      if ("unavailable" === eQ) {
        let e, t
        return (
          L[23] !== X ? ((e = X?.("error")), (L[23] = X), (L[24] = e)) : (e = L[24]),
          L[25] !== ew || L[26] !== e$ || L[27] !== e
            ? ((t = (0, l.jsx)(K._, { paint: e, favorites: ew, folderError: null, onRetry: e$ })),
              (L[25] = ew),
              (L[26] = e$),
              (L[27] = e),
              (L[28] = t))
            : (t = L[28]),
          t
        )
      }
      if (ev && !eT?.length) return null
      L[29] !== eG?.pages || L[30] !== eG?.pages.some
        ? ((i = eG?.pages.some(en)), (L[29] = eG?.pages), (L[30] = eG?.pages.some), (L[31] = i))
        : (i = L[31])
      let eK = !0 === i,
        eW = !ev && eF && (!eP || eD || null == eG || eK)
      L[32] !== eQ ||
      L[33] !== ey ||
      L[34] !== eG ||
      L[35] !== er ||
      L[36] !== eV ||
      L[37] !== eP ||
      L[38] !== eF ||
      L[39] !== eM ||
      L[40] !== ej?.isPending ||
      L[41] !== eR
        ? ((o =
            ej?.isPending ||
            "loading" === eQ ||
            (eR && eF && !eP) ||
            (!eV && (ey || eM || (eF && (void 0 !== er || !!eG?.pages.every(es)))))),
          (L[32] = eQ),
          (L[33] = ey),
          (L[34] = eG),
          (L[35] = er),
          (L[36] = eV),
          (L[37] = eP),
          (L[38] = eF),
          (L[39] = eM),
          (L[40] = ej?.isPending),
          (L[41] = eR),
          (L[42] = o))
        : (o = L[42])
      let eJ = o
      L[43] !== eY ? ((u = () => void eY({ cancelRefetch: !1 })), (L[43] = eY), (L[44] = u)) : (u = L[44])
      let eZ = u
      L[45] !== eH ||
      L[46] !== eG ||
      L[47] !== eC ||
      L[48] !== eO ||
      L[49] !== eZ ||
      L[50] !== eU ||
      L[51] !== ex.query ||
      L[52] !== ex.queryClient
        ? ((c = () => {
            let { queryKey: e } = ex.query.getOptions(F.i3)
            ;(0, el.S)(ex.queryClient, e, () => {
              null != eG && (0, P.hk)(eC, eH)
                ? ex.queryClient.resetQueries({ queryKey: e, exact: !0 })
                : eO && !(0, P.sW)(eC)
                  ? eZ()
                  : eU()
            })
          }),
          (L[45] = eH),
          (L[46] = eG),
          (L[47] = eC),
          (L[48] = eO),
          (L[49] = eZ),
          (L[50] = eU),
          (L[51] = ex.query),
          (L[52] = ex.queryClient),
          (L[53] = c))
        : (c = L[53])
      let eX = c
      if (!eJ && ((null == eG && !eV) || null != ez)) {
        let e, t, a
        L[54] !== X ? ((e = X?.("error")), (L[54] = X), (L[55] = e)) : (e = L[55])
        let r = eq ? e$ : eX
        return (
          L[56] !== ew || L[57] !== ez || L[58] !== e || L[59] !== r
            ? ((t = (0, l.jsx)(K._, { paint: e, favorites: ew, onRetry: r, folderError: ez })),
              (L[56] = ew),
              (L[57] = ez),
              (L[58] = e),
              (L[59] = r),
              (L[60] = t))
            : (t = L[60]),
          L[61] !== et || L[62] !== t
            ? ((a = (0, l.jsxs)(l.Fragment, { children: [t, et] })), (L[61] = et), (L[62] = t), (L[63] = a))
            : (a = L[63]),
          a
        )
      }
      L[64] !== eG?.pages || L[65] !== eG?.pages.at
        ? ((f = eG?.pages.at(-1)), (L[64] = eG?.pages), (L[65] = eG?.pages.at), (L[66] = f))
        : (f = L[66])
      let e0 = f,
        e1 = null
      if (ex.value.search && !eF && !ek && (!e0?.partialResults || (!eV && null == eC)) && (0, P.I9)(eG?.pages)) {
        let e
        ;(L[67] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)(g.A, {
              id: "libraryNext.results.searchIncomplete",
              defaultMessage: "Some search results could not be loaded",
            })),
            (L[67] = e))
          : (e = L[67]),
          (e1 = e))
      } else if (null != eC) {
        let e
        ;(L[68] !== ew
          ? ((e = ew
              ? (0, l.jsx)(g.A, { id: "library.favorites.loadFailed", defaultMessage: "Failed to load favorites" })
              : (0, l.jsx)(g.A, { id: "libraryNext.results.pageFailed", defaultMessage: "Failed to load files." })),
            (L[68] = ew),
            (L[69] = e))
          : (e = L[69]),
          (e1 = e))
      }
      let e2 =
          ex.value.includePages &&
          "suggested" === ex.value.tab &&
          !ex.value.spaceHomeAll &&
          !ex.value.search &&
          0 === ex.value.categories.length &&
          ek &&
          (e0?.results ?? e0?.items)?.length === 0,
        e3 = "available" === eQ && !eV && ek && null == eC && !eq && !e2,
        e5 = ek || eW,
        e4 = eG?.pages.length
      L[70] !== ek || L[71] !== eF || L[72] !== eZ || L[73] !== e4
        ? ((h = (0, l.jsx)(
            v.D,
            { loadingPlaceholder: null, hasNextPage: ek, isFetchingNextPage: eF, onLoadNextPage: eZ },
            e4,
          )),
          (L[70] = ek),
          (L[71] = eF),
          (L[72] = eZ),
          (L[73] = e4),
          (L[74] = h))
        : (h = L[74])
      let e6 = h
      L[75] !== eV || L[76] !== X
        ? ((y = eV ? null : X?.("error")), (L[75] = eV), (L[76] = X), (L[77] = y))
        : (y = L[77])
      let e7 = y
      ;(L[78] !== e7 || L[79] !== eq || L[80] !== e$
        ? ((_ = eq && (0, l.jsx)(K._, { paint: e7, favorites: !1, folderError: null, onRetry: e$ })),
          (L[78] = e7),
          (L[79] = eq),
          (L[80] = e$),
          (L[81] = _))
        : (_ = L[81]),
        L[82] !== ee || L[83] !== _
          ? ((b = (0, l.jsxs)(l.Fragment, { children: [_, ee] })), (L[82] = ee), (L[83] = _), (L[84] = b))
          : (b = L[84]))
      let e8 = b,
        e9 = eJ || e3,
        te = null != eT || eV,
        tt = "folders" === ex.value.tab && !ex.value.search,
        ta = null != ea
      ;(L[85] !== e_ || L[86] !== ep || L[87] !== eg || L[88] !== ta
        ? ((I = (0, l.jsx)(ei, { layout: eg, showSource: ta, reserveDisclosureSpace: ep, groupByActivityDate: e_ })),
          (L[85] = e_),
          (L[86] = ep),
          (L[87] = eg),
          (L[88] = ta),
          (L[89] = I))
        : (I = L[89]),
        L[90] !== e1 || L[91] !== e7
          ? ((A = e1 && (0, l.jsxs)(l.Fragment, { children: [e7, e1] })), (L[90] = e1), (L[91] = e7), (L[92] = A))
          : (A = L[92]),
        L[93] !== e5 ||
        L[94] !== eD ||
        L[95] !== eZ ||
        L[96] !== eW ||
        L[97] !== e2 ||
        L[98] !== e6 ||
        L[99] !== ea ||
        L[100] !== ep ||
        L[101] !== eg ||
        L[102] !== eb
          ? ((j = e2
              ? (0, l.jsx)(m.$, {
                  color: "ghost",
                  disabled: eD,
                  loading: eD,
                  onClick: eZ,
                  children: (0, l.jsx)(g.A, { id: "libraryNext.results.loadMore", defaultMessage: "Load more" }),
                })
              : (0, l.jsxs)(l.Fragment, {
                  children: [
                    e6,
                    "list" === eb &&
                      e5 &&
                      (0, l.jsx)(x.eb, {
                        className: "-mx-[var(--padding-row-cell-x,var(--padding-row-x))]",
                        "aria-hidden": !eW,
                        children: (0, l.jsx)($.VT, {
                          layout: eg,
                          rowCount: 3,
                          showSource: null != ea,
                          reserveDisclosureSpace: ep,
                        }),
                      }),
                  ],
                })),
            (L[93] = e5),
            (L[94] = eD),
            (L[95] = eZ),
            (L[96] = eW),
            (L[97] = e2),
            (L[98] = e6),
            (L[99] = ea),
            (L[100] = ep),
            (L[101] = eg),
            (L[102] = eb),
            (L[103] = j))
          : (j = L[103]))
      let tl = eV && Z,
        tr = eG?.pages[0]?.serverHome === !0,
        ts = "grid" === eb && e5 && null == e1,
        tn =
          eq ||
          eA ||
          (ex.value.search && (null != e1 || eF || eK)) ||
          ((void 0 !== er || null != ex.value.directoryId) && (eC || ee))
            ? null
            : er
      ;(L[104] !== eT ||
      L[105] !== e_ ||
      L[106] !== ek ||
      L[107] !== U ||
      L[108] !== H ||
      L[109] !== X ||
      L[110] !== ea ||
      L[111] !== ep ||
      L[112] !== eg ||
      L[113] !== eh ||
      L[114] !== ef ||
      L[115] !== O ||
      L[116] !== eN ||
      L[117] !== tr ||
      L[118] !== ts ||
      L[119] !== tn
        ? ((E = (0, l.jsx)(eo, {
            renderResultPaint: X,
            spaceGridLayout: O,
            serverHome: tr,
            hasNextPage: ek,
            rowLayout: eg,
            showLeadingDivider: ef,
            entries: eT,
            supplementalItems: eN,
            shortcutsAfterFolders: eh,
            groupByActivityDate: e_,
            onOpenItem: U,
            renderContentItem: H,
            renderSource: ea,
            gridLoading: ts,
            emptyState: tn,
            reserveDisclosureSpace: ep,
          })),
          (L[104] = eT),
          (L[105] = e_),
          (L[106] = ek),
          (L[107] = U),
          (L[108] = H),
          (L[109] = X),
          (L[110] = ea),
          (L[111] = ep),
          (L[112] = eg),
          (L[113] = eh),
          (L[114] = ef),
          (L[115] = O),
          (L[116] = eN),
          (L[117] = tr),
          (L[118] = ts),
          (L[119] = tn),
          (L[120] = E))
        : (E = L[120]),
        L[121] !== et ||
        L[122] !== e8 ||
        L[123] !== eX ||
        L[124] !== O ||
        L[125] !== e9 ||
        L[126] !== te ||
        L[127] !== tt ||
        L[128] !== I ||
        L[129] !== A ||
        L[130] !== j ||
        L[131] !== tl ||
        L[132] !== E ||
        L[133] !== eb
          ? ((N = (0, l.jsxs)(W.b, {
              spaceGridLayout: O,
              loading: e9,
              hasData: te,
              viewMode: eb,
              squareLoading: tt,
              listLoading: I,
              error: A,
              onRetry: eX,
              notice: e8,
              additionalPagination: et,
              pagination: j,
              children: [tl, E],
            })),
            (L[121] = et),
            (L[122] = e8),
            (L[123] = eX),
            (L[124] = O),
            (L[125] = e9),
            (L[126] = te),
            (L[127] = tt),
            (L[128] = I),
            (L[129] = A),
            (L[130] = j),
            (L[131] = tl),
            (L[132] = E),
            (L[133] = eb),
            (L[134] = N))
          : (N = L[134]))
      let ti = N
      return (
        L[135] !== et || L[136] !== e6 || L[137] !== e8 || L[138] !== e3
          ? ((R = e3 && (0, l.jsxs)(l.Fragment, { children: [e8, e6, et] })),
            (L[135] = et),
            (L[136] = e6),
            (L[137] = e8),
            (L[138] = e3),
            (L[139] = R))
          : (R = L[139]),
        L[140] !== ti || L[141] !== R
          ? ((w = (0, l.jsxs)(l.Fragment, { children: [R, ti] })), (L[140] = ti), (L[141] = R), (L[142] = w))
          : (w = L[142]),
        w
      )
    }
    function es(e) {
      return 0 === e.items.length && !e.results?.length
    }
    function en(e) {
      return e.searchPending
    }
    function ei(e) {
      let t,
        a,
        s,
        n,
        i,
        o = (0, r.c)(17),
        { layout: u, showSource: d, reserveDisclosureSpace: c, groupByActivityDate: g } = e,
        m = void 0 !== g && g,
        h = (0, f.A)()
      return (
        o[0] !== h
          ? ((t = h.formatMessage({ id: "library.list.label", defaultMessage: "Library files" })),
            (o[0] = h),
            (o[1] = t))
          : (t = o[1]),
        o[2] !== u || o[3] !== c || o[4] !== d
          ? ((a = (0, l.jsx)(e_, { layout: u, isLoading: !0, showSource: d, reserveDisclosureSpace: c })),
            (o[2] = u),
            (o[3] = c),
            (o[4] = d),
            (o[5] = a))
          : (a = o[5]),
        o[6] !== m
          ? ((s = m
              ? (0, l.jsx)("div", {
                  "aria-hidden": !0,
                  className: "mx-3 shrink-0 border-b border-subtle pt-5 pb-2",
                  children: (0, l.jsx)("div", {
                    className: "flex h-5 items-center",
                    children: (0, l.jsx)(b.X, { className: "w-16", size: "sm", variant: "chatgpt-project" }),
                  }),
                })
              : null),
            (o[6] = m),
            (o[7] = s))
          : (s = o[7]),
        o[8] !== u || o[9] !== c || o[10] !== d
          ? ((n = (0, l.jsx)($.VT, { layout: u, showSource: d, reserveDisclosureSpace: c })),
            (o[8] = u),
            (o[9] = c),
            (o[10] = d),
            (o[11] = n))
          : (n = o[11]),
        o[12] !== t || o[13] !== a || o[14] !== s || o[15] !== n
          ? ((i = (0, l.jsxs)(G.e, {
              className: "flex min-h-0 flex-1 flex-col",
              tabIndex: -1,
              "aria-label": t,
              "aria-multiselectable": !0,
              onKeyDown: B.T,
              children: [a, s, n],
            })),
            (o[12] = t),
            (o[13] = a),
            (o[14] = s),
            (o[15] = n),
            (o[16] = i))
          : (i = o[16]),
        i
      )
    }
    function eo(e) {
      let t,
        a,
        s,
        n,
        i,
        o,
        c,
        f,
        m,
        h,
        y,
        v,
        p,
        _,
        x,
        b,
        I,
        A,
        j,
        T,
        N,
        S,
        R,
        w = (0, r.c)(69)
      w[0] !== e
        ? (({
            renderResultPaint: f,
            hasNextPage: i,
            serverHome: m,
            showLeadingDivider: y,
            entries: a,
            supplementalItems: v,
            shortcutsAfterFolders: h,
            groupByActivityDate: n,
            renderContentItem: c,
            emptyState: t,
            gridLoading: s,
            ...o
          } = e),
          (w[0] = e),
          (w[1] = t),
          (w[2] = a),
          (w[3] = s),
          (w[4] = n),
          (w[5] = i),
          (w[6] = o),
          (w[7] = c),
          (w[8] = f),
          (w[9] = m),
          (w[10] = h),
          (w[11] = y),
          (w[12] = v))
        : ((t = w[1]),
          (a = w[2]),
          (s = w[3]),
          (n = w[4]),
          (i = w[5]),
          (o = w[6]),
          (c = w[7]),
          (f = w[8]),
          (m = w[9]),
          (h = w[10]),
          (y = w[11]),
          (v = w[12]))
      let L = (0, d.gh)(F.Qy),
        M = (0, d.Ul)(F.YH)
      if (null == a && 0 === v.length) return null
      w[13] !== a ? ((p = a ?? []), (w[13] = a), (w[14] = p)) : (p = w[14])
      let P = p
      if (0 === P.length && 0 === v.length && !s) {
        let e, a
        if (i) return null
        if (void 0 !== t) {
          let e
          return (
            w[15] !== t ? ((e = (0, l.jsx)(l.Fragment, { children: t })), (w[15] = t), (w[16] = e)) : (e = w[16]),
            e
          )
        }
        if (
          null != L.value.directoryId &&
          !L.value.search &&
          0 === L.value.categories.length &&
          0 === L.value.sources.length &&
          !L.value.directoryId.startsWith("external-") &&
          !L.value.directoryId.startsWith("library:")
        ) {
          let e, t, a
          return (
            w[17] !== M
              ? ((e =
                  "list" === M
                    ? (0, l.jsx)("div", {
                        className: "-mx-[var(--padding-row-cell-x,var(--padding-row-x))]",
                        children: (0, l.jsx)(e_, {}),
                      })
                    : null),
                (w[17] = M),
                (w[18] = e))
              : (e = w[18]),
            w[19] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, l.jsx)(E.nY, { view: "folder" })), (w[19] = t))
              : (t = w[19]),
            w[20] !== e
              ? ((a = (0, l.jsxs)("div", { className: "flex min-h-0 flex-1 flex-col", children: [e, t] })),
                (w[20] = e),
                (w[21] = a))
              : (a = w[21]),
            a
          )
        }
        return (
          w[22] !== f ? ((e = f?.("empty")), (w[22] = f), (w[23] = e)) : (e = w[23]),
          w[24] !== e ? ((a = (0, l.jsx)(ec, { titleMarker: e })), (w[24] = e), (w[25] = a)) : (a = w[25]),
          a
        )
      }
      if (!(
        !m &&
        !L.value.spaceHomeFolder &&
        "grid" === M &&
        !L.value.search &&
        !L.value.deleted &&
        ("all" === L.value.tab || null != L.value.directoryId) &&
        P.some(eb) &&
        P.some(ed)
      )) {
        let e,
          t,
          a,
          r,
          i = "grid" === M && "pt-4"
        return (
          w[26] !== i ? ((e = (0, u.A)(i)), (w[26] = i), (w[27] = e)) : (e = w[27]),
          w[28] !== f || w[29] !== P.length || w[30] !== v
            ? ((t = (P.length > 0 || v.length > 0) && f?.("populated")),
              (w[28] = f),
              (w[29] = P.length),
              (w[30] = v),
              (w[31] = t))
            : (t = w[31]),
          w[32] !== s ||
          w[33] !== n ||
          w[34] !== o ||
          w[35] !== c ||
          w[36] !== P ||
          w[37] !== h ||
          w[38] !== y ||
          w[39] !== v
            ? ((a = (0, l.jsx)(eg, {
                ...o,
                showLeadingDivider: y,
                entries: P,
                supplementalItems: v,
                shortcutsAfterFolders: h,
                groupByActivityDate: n,
                renderContentItem: c,
                gridLoading: s,
              })),
              (w[32] = s),
              (w[33] = n),
              (w[34] = o),
              (w[35] = c),
              (w[36] = P),
              (w[37] = h),
              (w[38] = y),
              (w[39] = v),
              (w[40] = a))
            : (a = w[40]),
          w[41] !== e || w[42] !== t || w[43] !== a
            ? ((r = (0, l.jsxs)("div", { className: e, children: [t, a] })),
              (w[41] = e),
              (w[42] = t),
              (w[43] = a),
              (w[44] = r))
            : (r = w[44]),
          r
        )
      }
      ;(w[45] === Symbol.for("react.memo_cache_sentinel")
        ? ((_ = (0, l.jsx)(g.A, { id: "libraryNext.results.folders", defaultMessage: "Folders" })), (w[45] = _))
        : (_ = w[45]),
        w[46] !== P ? ((x = P.filter(eb)), (w[46] = P), (w[47] = x)) : (x = w[47]),
        w[48] !== x ? ((b = { title: _, entries: x, kind: "directory" }), (w[48] = x), (w[49] = b)) : (b = w[49]),
        w[50] === Symbol.for("react.memo_cache_sentinel")
          ? ((I = (0, l.jsx)(g.A, { id: "libraryNext.results.items", defaultMessage: "Items" })), (w[50] = I))
          : (I = w[50]),
        w[51] !== P ? ((A = P.filter(eu)), (w[51] = P), (w[52] = A)) : (A = w[52]),
        w[53] !== s || w[54] !== c || w[55] !== v || w[56] !== A
          ? ((j = { title: I, entries: A, kind: "file", supplementalItems: v, renderContentItem: c, gridLoading: s }),
            (w[53] = s),
            (w[54] = c),
            (w[55] = v),
            (w[56] = A),
            (w[57] = j))
          : (j = w[57]),
        w[58] !== b || w[59] !== j ? ((T = [b, j]), (w[58] = b), (w[59] = j), (w[60] = T)) : (T = w[60]))
      let C = T
      return (
        w[61] !== f ? ((N = f?.("populated")), (w[61] = f), (w[62] = N)) : (N = w[62]),
        w[63] !== o || w[64] !== C
          ? ((S = C.map((e) => {
              let { title: t, ...a } = e
              return (0, l.jsxs)(
                "section",
                {
                  className: "flex flex-col gap-4",
                  children: [
                    (0, l.jsx)("h2", { className: "text-lg font-medium", children: t }),
                    (0, l.jsx)(eg, { ...o, ...a }),
                  ],
                },
                a.kind,
              )
            })),
            (w[63] = o),
            (w[64] = C),
            (w[65] = S))
          : (S = w[65]),
        w[66] !== S || w[67] !== N
          ? ((R = (0, l.jsxs)("div", { className: "flex flex-col gap-8 pt-4", children: [N, S] })),
            (w[66] = S),
            (w[67] = N),
            (w[68] = R))
          : (R = w[68]),
        R
      )
    }
    function eu(e) {
      return !eb(e)
    }
    function ed(e) {
      return !eb(e)
    }
    function ec(e) {
      let t,
        a,
        s,
        n,
        f,
        m,
        v,
        x,
        b,
        I = (0, r.c)(61),
        { titleMarker: A } = e,
        T = (0, d.gh)(F.Qy),
        S = (0, d.Ul)(T.value.deleted ? j.pagesEnabled$ : null),
        R = (0, d.Ul)(D.U)
      if (
        (I[0] !== T
          ? ((t = () => (0, et.mz)(T)), (a = [T]), (I[0] = T), (I[1] = t), (I[2] = a))
          : ((t = I[1]), (a = I[2])),
        (0, c.useEffect)(t, a),
        T.value.basePath.startsWith("/space") && T.value.search.trim())
      ) {
        let e
        return (
          I[3] !== T.value.search || I[4] !== A
            ? ((e = (0, l.jsx)(_.H, { titleMarker: A, query: T.value.search })),
              (I[3] = T.value.search),
              (I[4] = A),
              (I[5] = e))
            : (e = I[5]),
          e
        )
      }
      if (T.value.includePages && "suggested" === T.value.tab) {
        let e, t
        return (
          I[6] !== T.value
            ? ((e =
                T.value.search || T.value.categories.length || (0, F.qN)(T.value)
                  ? (0, l.jsx)(g.A, { id: "space.home.suggestedNoResults", defaultMessage: "No results" })
                  : (0, l.jsx)(g.A, { id: "space.home.noSuggestions", defaultMessage: "Nothing to suggest yet" })),
              (I[6] = T.value),
              (I[7] = e))
            : (e = I[7]),
          I[8] !== e || I[9] !== A
            ? ((t = (0, l.jsx)(p.A, { layout: "browse", title: (0, l.jsxs)(l.Fragment, { children: [A, e] }) })),
              (I[8] = e),
              (I[9] = A),
              (I[10] = t))
            : (t = I[10]),
          t
        )
      }
      if ("favorites" === T.value.tab && null == T.value.directoryId && !T.value.deleted) {
        let e, t
        return (
          I[11] !== T.value.categories || I[12] !== T.value.search || I[13] !== T.value.sources
            ? ((e =
                T.value.search || T.value.categories.length > 0 || T.value.sources.length > 0
                  ? (0, l.jsx)(g.A, { id: "library.favorites.noResults", defaultMessage: "No favorites found" })
                  : (0, l.jsx)(g.A, { id: "library.favorites.empty", defaultMessage: "No favorites yet" })),
              (I[11] = T.value.categories),
              (I[12] = T.value.search),
              (I[13] = T.value.sources),
              (I[14] = e))
            : (e = I[14]),
          I[15] !== e || I[16] !== A
            ? ((t = (0, l.jsx)(p.A, { layout: "browse", title: (0, l.jsxs)(l.Fragment, { children: [A, e] }) })),
              (I[15] = e),
              (I[16] = A),
              (I[17] = t))
            : (t = I[17]),
          t
        )
      }
      if (
        T.value.search ||
        T.value.categories.length > 0 ||
        null != R ||
        (T.value.sources.length > 0 && !T.value.imageSourceTabs)
      ) {
        let e, t, a
        return (
          I[18] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, l.jsx)(y.zcw, {})), (I[18] = e)) : (e = I[18]),
          I[19] !== T.value.includePages
            ? ((t = T.value.includePages
                ? (0, l.jsx)(g.A, { id: "space.home.noItemsFound", defaultMessage: "No items found" })
                : (0, l.jsx)(g.A, { id: "libraryNext.results.noFilesFound", defaultMessage: "No files found" })),
              (I[19] = T.value.includePages),
              (I[20] = t))
            : (t = I[20]),
          I[21] !== t || I[22] !== A
            ? ((a = (0, l.jsx)(p.A, {
                layout: "browse",
                illustration: e,
                title: (0, l.jsxs)(l.Fragment, { children: [A, t] }),
              })),
              (I[21] = t),
              (I[22] = A),
              (I[23] = a))
            : (a = I[23]),
          a
        )
      }
      if (T.value.deleted) {
        let e,
          t = S ? "trash" : "trash-files"
        return (I[24] !== t ? ((e = (0, l.jsx)(E.nY, { view: t })), (I[24] = t), (I[25] = e)) : (e = I[25]), e)
      }
      if ("recent" === T.value.tab) {
        let e
        return (
          I[26] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, l.jsx)(p.A, {
                layout: "page",
                title: (0, l.jsx)(g.A, {
                  id: "libraryNext.results.noRecentFiles",
                  defaultMessage: "No recently opened files",
                }),
              })),
              (I[26] = e))
            : (e = I[26]),
          e
        )
      }
      if ("library:collection:shared-with-me" === T.value.directoryId) {
        let e, t, a, r, s
        return (
          I[27] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, l.jsx)(y.Seu, {})), (I[27] = e)) : (e = I[27]),
          I[28] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, l.jsx)(g.A, {
                id: "libraryNext.results.nothingSharedYet",
                defaultMessage: "Nothing shared with you yet",
              })),
              (I[28] = t))
            : (t = I[28]),
          I[29] !== A ? ((a = (0, l.jsxs)("h2", { children: [A, t] })), (I[29] = A), (I[30] = a)) : (a = I[30]),
          I[31] !== T.value.includePages
            ? ((r = (0, l.jsx)("p", {
                children: T.value.includePages
                  ? (0, l.jsx)(g.A, {
                      id: "space.home.sharedEmptyDescription",
                      defaultMessage: "Files and Pages shared with you will live here",
                    })
                  : (0, l.jsx)(g.A, {
                      id: "libraryNext.results.sharedEmptyDescription",
                      defaultMessage: "Files shared with you will live here",
                    }),
              })),
              (I[31] = T.value.includePages),
              (I[32] = r))
            : (r = I[32]),
          I[33] !== a || I[34] !== r
            ? ((s = (0, l.jsx)(p.A, {
                layout: "browse",
                className: "select-none",
                illustration: e,
                title: a,
                description: r,
              })),
              (I[33] = a),
              (I[34] = r),
              (I[35] = s))
            : (s = I[35]),
          s
        )
      }
      if (null != T.value.directoryId) {
        let e
        return (
          I[36] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, l.jsx)(p.A, {
                layout: "browse",
                title: (0, l.jsx)(g.A, {
                  id: "libraryNext.results.emptyFolder",
                  defaultMessage: "This folder is empty.",
                }),
              })),
              (I[36] = e))
            : (e = I[36]),
          e
        )
      }
      I[37] === Symbol.for("react.memo_cache_sentinel")
        ? ((s = (0, l.jsx)(h.I, { asset: o.x })), (I[37] = s))
        : (s = I[37])
      let w = s,
        L = T.value.imageSourceTabs && "uploaded" === T.value.sources[0]
      if ("images" === T.value.tab) {
        let e
        ;(I[38] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)("span", {
              className: "flex size-12 shrink-0 items-center justify-center rounded-xl bg-background-secondary-soft",
              children: (0, l.jsx)(h.I, { asset: i.v }),
            })),
            (I[38] = e))
          : (e = I[38]),
          (w = e))
      } else if ("folders" === T.value.tab) {
        let e
        ;(I[39] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, l.jsx)(y.nex, {})), (I[39] = e)) : (e = I[39]),
          (w = e))
      }
      let M = "images" === T.value.tab && "max-w-80 self-center"
      I[40] !== M ? ((n = (0, u.A)("select-none", M)), (I[40] = M), (I[41] = n)) : (n = I[41])
      let P = "images" === T.value.tab ? "page" : "browse",
        C = "images" === T.value.tab ? "default" : "compact"
      return (
        I[42] !== T.value.tab || I[43] !== L
          ? ((f = L
              ? (0, l.jsx)(g.A, { id: "library.images.uploads.emptyTitle", defaultMessage: "No uploads yet" })
              : (0, l.jsx)(g.A, {
                  id: "libraryNext.results.emptyTabTitle",
                  defaultMessage:
                    "{tab, select, images {No images yet} folders {Create your first folder} other {Create something new}}",
                  values: { tab: T.value.tab },
                })),
            (I[42] = T.value.tab),
            (I[43] = L),
            (I[44] = f))
          : (f = I[44]),
        I[45] !== f || I[46] !== A
          ? ((m = (0, l.jsxs)("h2", { children: [A, f] })), (I[45] = f), (I[46] = A), (I[47] = m))
          : (m = I[47]),
        I[48] !== T.value.tab || I[49] !== L
          ? ((v = (0, l.jsx)("p", {
              children: L
                ? (0, l.jsx)(g.A, {
                    id: "library.images.uploads.emptyDescription",
                    defaultMessage: "Images you upload will appear here",
                  })
                : (0, l.jsx)(g.A, {
                    id: "libraryNext.results.emptyTabDescription",
                    defaultMessage:
                      "{tab, select, images {Create an image with ChatGPT.} folders {Create folders to organize items in your library} other {Things you make with ChatGPT, like images and documents, will appear here}}",
                    values: { tab: T.value.tab },
                  }),
            })),
            (I[48] = T.value.tab),
            (I[49] = L),
            (I[50] = v))
          : (v = I[50]),
        I[51] !== L ? ((x = L ? (0, l.jsx)(N.JA, {}) : (0, l.jsx)(N.be, {})), (I[51] = L), (I[52] = x)) : (x = I[52]),
        I[53] !== w || I[54] !== v || I[55] !== x || I[56] !== n || I[57] !== P || I[58] !== C || I[59] !== m
          ? ((b = (0, l.jsx)(p.A, {
              className: n,
              layout: P,
              spacing: C,
              illustration: w,
              title: m,
              description: v,
              actions: x,
            })),
            (I[53] = w),
            (I[54] = v),
            (I[55] = x),
            (I[56] = n),
            (I[57] = P),
            (I[58] = C),
            (I[59] = m),
            (I[60] = b))
          : (b = I[60]),
        b
      )
    }
    function eg(e) {
      let t,
        a,
        s,
        n,
        i,
        o,
        m,
        h,
        y,
        v,
        p,
        _,
        b = (0, r.c)(84),
        {
          rowLayout: j,
          entries: E,
          spaceGridLayout: N,
          supplementalItems: S,
          shortcutsAfterFolders: R,
          groupByActivityDate: w,
          kind: L,
          onOpenItem: M,
          renderContentItem: C,
          renderSource: U,
          showLeadingDivider: k,
          reserveDisclosureSpace: D,
          gridLoading: Y,
        } = e,
        q = void 0 === j ? "columns" : j
      b[0] !== S ? ((t = void 0 === S ? [] : S), (b[0] = S), (b[1] = t)) : (t = b[1])
      let z = t,
        $ = void 0 !== R && R,
        K = void 0 !== w && w,
        W = void 0 !== k && k,
        J = void 0 !== Y && Y,
        Z = (0, d.gh)(F.Qy),
        ee = (0, f.A)(),
        et = (0, d.Ul)(F.YH),
        el = (0, d._U)(T.JW, "3544043810"),
        er = "grid" === et && el && !Z.value.deleted && !Z.value.search,
        es = !0 === (0, d.Ul)(er && E.some(ep) ? A.z : null),
        en = (0, d.Ul)(F.oW),
        ei = (0, d.Ul)(F.rk)
      b[2] !== M || b[3] !== C || b[4] !== U || b[5] !== D || b[6] !== q || b[7] !== N || b[8] !== et
        ? ((a = (e, t) =>
            "node" in e
              ? (0, l.jsx)(ea.Vz, {
                  layout: q,
                  structuredGridEnabled: null != N,
                  imageMasonry: "image-masonry" === N && "image" === e.node.library_file_category,
                  entry: e,
                  stack: t,
                  onOpenItem: M,
                  viewMode: et,
                  source: U?.(e),
                  reserveDisclosureSpace: D,
                })
              : (0, l.jsx)("div", { "data-library-item": !0, children: C?.(e, et, U?.(e)) })),
          (b[2] = M),
          (b[3] = C),
          (b[4] = U),
          (b[5] = D),
          (b[6] = q),
          (b[7] = N),
          (b[8] = et),
          (b[9] = a))
        : (a = b[9])
      let eo = a
      b[10] !== K ? ((s = { enabled: K }), (b[10] = K), (b[11] = s)) : (s = b[11])
      let eu = (0, I.wv)(ev, s)
      if (
        b[12] !== en ||
        b[13] !== ei ||
        b[14] !== E ||
        b[15] !== J ||
        b[16] !== K ||
        b[17] !== es ||
        b[18] !== ee ||
        b[19] !== L ||
        b[20] !== eo ||
        b[21] !== U ||
        b[22] !== D ||
        b[23] !== q ||
        b[24] !== Z.value.categories ||
        b[25] !== Z.value.directoryId ||
        b[26] !== Z.value.includePages ||
        b[27] !== Z.value.search ||
        b[28] !== Z.value.spaceHomeAll ||
        b[29] !== Z.value.tab ||
        b[30] !== $ ||
        b[31] !== W ||
        b[32] !== N ||
        b[33] !== er ||
        b[34] !== z ||
        b[35] !== eu ||
        b[36] !== et
      ) {
        p = Symbol.for("react.early_return_sentinel")
        e: {
          var ed
          let e, t, a, r, s, d, f
          b[45] !== ei || b[46] !== eo
            ? ((e = (e) => ({ id: (0, P.e4)(e), sortMetadata: (0, O.Bl)(e, ei), render: () => eo(e) })),
              (b[45] = ei),
              (b[46] = eo),
              (b[47] = e))
            : (e = b[47])
          let _ = E.map(e)
          if (
            (b[48] !== et
              ? ((t = (e) => ({ id: e.id, sortMetadata: e.sortMetadata, render: (t) => e.render(et, t) })),
                (b[48] = et),
                (b[49] = t))
              : (t = b[49]),
            _.push(...z.map(t)),
            Z.value.spaceHomeAll && "suggested" === Z.value.tab && z.some(ey))
          ) {
            let e, t
            b[50] !== $
              ? ((e = (e) => (e.isNavigationRoot ? ($ ? 1 : -1) : 2 * !e.isDirectory)), (b[50] = $), (b[51] = e))
              : (e = b[51])
            let a = e
            ;(b[52] !== a
              ? ((t = (e, t) => a(e.sortMetadata) - a(t.sortMetadata)), (b[52] = a), (b[53] = t))
              : (t = b[53]),
              _.sort(t))
          } else if (null != en && z.length > 0) {
            let e
            ;(b[54] !== en || b[55] !== ei
              ? ((e = (e, t) => (0, O.Gf)(e.sortMetadata, t.sortMetadata, en, ei)),
                (b[54] = en),
                (b[55] = ei),
                (b[56] = e))
              : (e = b[56]),
              _.sort(e))
          }
          let I = _.map(eh)
          if ("grid" === et) {
            if (J) {
              let e
              ;(b[57] !== L || b[58] !== Z.value.search || b[59] !== Z.value.tab || b[60] !== N
                ? ((e = (e, t) => ({
                    id: `loading-${t}`,
                    content: (0, l.jsx)(V.c5, {
                      layout: N,
                      square: "directory" === L || ("folders" === Z.value.tab && !Z.value.search),
                      index: t,
                    }),
                  })),
                  (b[57] = L),
                  (b[58] = Z.value.search),
                  (b[59] = Z.value.tab),
                  (b[60] = N),
                  (b[61] = e))
                : (e = b[61]),
                I.push(...Array.from({ length: 3 }, e)))
            }
            if (null != N) {
              let e
              b[62] !== Z.value.categories
                ? ((e = Z.value.categories.includes("images")), (b[62] = Z.value.categories), (b[63] = e))
                : (e = b[63])
              let t = e
              if (er && (t || es)) {
                p = (0, l.jsx)(X, {
                  spaceGridLayout: N,
                  groupIterations: t,
                  groupEdits: es,
                  entries: E,
                  renderedItems: I,
                  renderItem: eo,
                })
                break e
              }
              p = (0, l.jsx)(V.cZ, { layout: N, items: I })
              break e
            }
            if (!Z.value.search && 0 === z.length && E.every(eb)) {
              p = (0, l.jsx)("div", {
                className: "@container",
                children: (0, l.jsx)("div", {
                  className:
                    "grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 @max-sm:grid-cols-1",
                  children: I.map(em),
                }),
              })
              break e
            }
            p = er
              ? (0, l.jsx)(X, { groupEdits: es, entries: E, renderedItems: I, renderItem: eo })
              : (0, l.jsx)(V.bg, { items: I })
            break e
          }
          let A = K
            ? ((ed = _.map(ef)),
              (d = new Date((s = new Date(eu)).getFullYear(), s.getMonth(), 1).getTime()),
              (f = s.setDate(s.getDate() - 1)),
              ed.map((e) => {
                let t
                if (
                  (t =
                    null != e && Number.isFinite(e)
                      ? e >= eu
                        ? "today"
                        : e >= f
                          ? "yesterday"
                          : e >= d
                            ? "month"
                            : "older"
                      : "unknown") !== r
                )
                  return ((r = t), t)
              }))
            : []
          if (Z.value.spaceHomeAll && "suggested" === Z.value.tab) {
            let e
            ;(b[64] !== ee
              ? ((e = ee.formatMessage({ id: "space.home.allList", defaultMessage: "All items" })),
                (b[64] = ee),
                (b[65] = e))
              : (e = b[65]),
              (a = e))
          } else if (Z.value.includePages)
            if ("library:collection:shared-with-me" === Z.value.directoryId) {
              let e
              ;(b[68] !== ee
                ? ((e = ee.formatMessage({ id: "space.home.sharedList", defaultMessage: "Shared with you" })),
                  (b[68] = ee),
                  (b[69] = e))
                : (e = b[69]),
                (a = e))
            } else if ("recent" === Z.value.tab) {
              let e
              ;(b[70] !== ee
                ? ((e = ee.formatMessage({
                    id: "space.provider.recents.list",
                    defaultMessage: "Recently opened files",
                  })),
                  (b[70] = ee),
                  (b[71] = e))
                : (e = b[71]),
                (a = e))
            } else if ("suggested" === Z.value.tab) {
              let e
              ;(b[72] !== ee
                ? ((e = ee.formatMessage({ id: "space.home.suggestedList", defaultMessage: "Suggested content" })),
                  (b[72] = ee),
                  (b[73] = e))
                : (e = b[73]),
                (a = e))
            } else {
              let e
              ;(b[74] !== ee
                ? ((e = ee.formatMessage({ id: "space.home.itemsList", defaultMessage: "Your items" })),
                  (b[74] = ee),
                  (b[75] = e))
                : (e = b[75]),
                (a = e))
            }
          else {
            let e
            ;(b[66] !== ee
              ? ((e = ee.formatMessage({ id: "library.list.label", defaultMessage: "Library files" })),
                (b[66] = ee),
                (b[67] = e))
              : (e = b[67]),
              (a = e))
          }
          ;((n = G.e),
            (i = -1),
            (o = a),
            (m = !0),
            (h = B.T),
            (y =
              "stacked" === q
                ? W && I.length > 0 && null == A[0] && (0, l.jsx)(H.zs, {})
                : (0, l.jsx)(e_, { layout: q, kind: L, showSource: null != U, reserveDisclosureSpace: D })),
            (v = I.map((e, t) =>
              (0, l.jsxs)(
                c.Fragment,
                {
                  children: [
                    null != A[t] &&
                      (0, l.jsx)("div", {
                        role: "row",
                        "data-library-date-heading": "",
                        children: (0, l.jsx)("div", {
                          role: "gridcell",
                          className: (0, u.A)("mx-3 border-b border-subtle pb-2", 0 === t ? "pt-5" : "pt-10"),
                          children: (0, l.jsx)("h2", {
                            className: "text-sm font-medium text-tertiary select-none",
                            children: (0, l.jsx)(g.A, {
                              id: "space.home.recent.dateSection",
                              defaultMessage:
                                "{period, select, today {Today} yesterday {Yesterday} month {This month} older {Older} other {Date unavailable}}",
                              values: { period: A[t] },
                            }),
                          }),
                        }),
                      }),
                    (0, l.jsx)(Q.hm, {
                      value: { defer: "stacked" === q && t >= 24, pageList: !1 },
                      children: (0, l.jsx)(x.Pn, { role: "presentation", children: e.content }),
                    }),
                  ],
                },
                e.id,
              ),
            )))
        }
        ;((b[12] = en),
          (b[13] = ei),
          (b[14] = E),
          (b[15] = J),
          (b[16] = K),
          (b[17] = es),
          (b[18] = ee),
          (b[19] = L),
          (b[20] = eo),
          (b[21] = U),
          (b[22] = D),
          (b[23] = q),
          (b[24] = Z.value.categories),
          (b[25] = Z.value.directoryId),
          (b[26] = Z.value.includePages),
          (b[27] = Z.value.search),
          (b[28] = Z.value.spaceHomeAll),
          (b[29] = Z.value.tab),
          (b[30] = $),
          (b[31] = W),
          (b[32] = N),
          (b[33] = er),
          (b[34] = z),
          (b[35] = eu),
          (b[36] = et),
          (b[37] = n),
          (b[38] = i),
          (b[39] = o),
          (b[40] = m),
          (b[41] = h),
          (b[42] = y),
          (b[43] = v),
          (b[44] = p))
      } else ((n = b[37]), (i = b[38]), (o = b[39]), (m = b[40]), (h = b[41]), (y = b[42]), (v = b[43]), (p = b[44]))
      return p !== Symbol.for("react.early_return_sentinel")
        ? p
        : (b[76] !== n || b[77] !== i || b[78] !== o || b[79] !== m || b[80] !== h || b[81] !== y || b[82] !== v
            ? ((_ = (0, l.jsxs)(n, {
                tabIndex: i,
                "aria-label": o,
                "aria-multiselectable": m,
                onKeyDown: h,
                children: [y, v],
              })),
              (b[76] = n),
              (b[77] = i),
              (b[78] = o),
              (b[79] = m),
              (b[80] = h),
              (b[81] = y),
              (b[82] = v),
              (b[83] = _))
            : (_ = b[83]),
          _)
    }
    function ef(e) {
      return e.sortMetadata.date
    }
    function em(e) {
      return (0, l.jsx)(c.Fragment, { children: e.content }, e.id)
    }
    function eh(e, t) {
      let { id: a, render: l } = e
      return { id: a, content: l(t + 1) }
    }
    function ey(e) {
      return e.sortMetadata.isNavigationRoot
    }
    function ev(e) {
      return new Date(e.getFullYear(), e.getMonth(), e.getDate()).getTime()
    }
    function ep(e) {
      return "node" in e && (0, J.cw)(e.node)
    }
    function e_(e) {
      let t,
        a,
        s,
        n,
        i,
        o,
        c,
        f,
        m,
        h,
        y,
        v = (0, r.c)(35),
        { layout: p, kind: _, isLoading: x, showSource: b, reserveDisclosureSpace: I } = e,
        A = void 0 !== x && x,
        j = void 0 !== b && b,
        E = void 0 !== I && I,
        T = (0, d.Ul)(F.rk),
        N = (0, d.Ul)(F.AB)
      v[0] !== T || v[1] !== A || v[2] !== N
        ? ((t = N
            ? (0, l.jsx)(ex, {
                column: "size",
                className: (0, u.A)(
                  "hidden w-16 shrink-0 @lg/library-row:block",
                  "deleted" === T && "@3xl/library-row:w-40",
                ),
                isLoading: A,
                children: (0, l.jsx)(g.A, { id: "libraryNext.results.size", defaultMessage: "Size" }),
              })
            : null),
          (v[0] = T),
          (v[1] = A),
          (v[2] = N),
          (v[3] = t))
        : (t = v[3])
      let S = t
      ;(v[4] !== T || v[5] !== A || v[6] !== _
        ? ((a = A || "saved" === T ? void 0 : (0, l.jsx)(ea.j8, { kind: _ })),
          (v[4] = T),
          (v[5] = A),
          (v[6] = _),
          (v[7] = a))
        : (a = v[7]),
        v[8] !== E ? ((s = E ? (0, l.jsx)(H.aH, { depth: 0 }) : null), (v[8] = E), (v[9] = s)) : (s = v[9]),
        v[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, l.jsx)(g.A, { id: "libraryNext.results.name", defaultMessage: "Name" })), (v[10] = n))
          : (n = v[10]),
        v[11] !== s
          ? ((i = (0, l.jsxs)("span", { className: "flex items-center", children: [s, n] })), (v[11] = s), (v[12] = i))
          : (i = v[12]),
        v[13] !== A || v[14] !== i
          ? ((o = (0, l.jsx)(ex, { column: "name", className: "min-w-0 flex-1", isLoading: A, children: i })),
            (v[13] = A),
            (v[14] = i),
            (v[15] = o))
          : (o = v[15]),
        v[16] !== T || v[17] !== j
          ? ((c = j
              ? (0, l.jsx)("span", {
                  role: "columnheader",
                  "data-library-column": "source",
                  tabIndex: 0,
                  className: (0, u.A)("hidden shrink-0 @3xl/library-row:block", "deleted" === T ? "w-40" : "w-60"),
                  children:
                    "deleted" === T
                      ? (0, l.jsx)(g.A, { id: "libraryNext.results.space", defaultMessage: "Space" })
                      : (0, l.jsx)(g.A, { id: "libraryNext.results.source", defaultMessage: "Source" }),
                })
              : null),
            (v[16] = T),
            (v[17] = j),
            (v[18] = c))
          : (c = v[18]),
        v[19] !== T
          ? ((f =
              "shared" === T
                ? (0, l.jsx)("span", {
                    role: "columnheader",
                    "data-library-column": "shared",
                    tabIndex: 0,
                    className: "hidden w-60 shrink-0 @3xl/library-row:block",
                    children: (0, l.jsx)(g.A, { id: "libraryNext.results.sharedBy", defaultMessage: "Shared by" }),
                  })
                : null),
            (v[19] = T),
            (v[20] = f))
          : (f = v[20]))
      let R = "deleted" === T ? S : null
      ;(v[21] !== T
        ? ((m =
            "activity" === T
              ? (0, l.jsx)(g.A, { id: "libraryNext.results.date", defaultMessage: "Last activity" })
              : (0, l.jsx)(g.A, {
                  id: "libraryNext.results.dateHeadingWithSaved",
                  defaultMessage:
                    "{kind, select, suggested {Last activity} shared {Shared} deleted {Deleted} saved {Saved} other {Modified}}",
                  values: { kind: T },
                })),
          (v[21] = T),
          (v[22] = m))
        : (m = v[22]),
        v[23] !== A || v[24] !== m
          ? ((h = (0, l.jsx)(ex, {
              column: "date",
              className: "hidden w-32 shrink-0 @lg/library-row:block",
              isLoading: A,
              children: m,
            })),
            (v[23] = A),
            (v[24] = m),
            (v[25] = h))
          : (h = v[25]))
      let w = "deleted" !== T ? S : null
      return (
        v[26] !== p ||
        v[27] !== c ||
        v[28] !== f ||
        v[29] !== R ||
        v[30] !== h ||
        v[31] !== w ||
        v[32] !== a ||
        v[33] !== o
          ? ((y = (0, l.jsxs)(H.Xg, { layout: p, selection: a, children: [o, c, f, R, h, w] })),
            (v[26] = p),
            (v[27] = c),
            (v[28] = f),
            (v[29] = R),
            (v[30] = h),
            (v[31] = w),
            (v[32] = a),
            (v[33] = o),
            (v[34] = y))
          : (y = v[34]),
        y
      )
    }
    function ex(e) {
      let t,
        a,
        i,
        o,
        c,
        g = (0, r.c)(19),
        { column: f, className: m, isLoading: y, children: v } = e,
        p = (0, d.gh)(F.Qy),
        _ = (0, d.Ul)(F.oW),
        x = (0, d.Ul)(F.QQ),
        b = y || !x,
        I = !b && _?.key === f,
        A = _?.direction === "asc" ? "ascending" : "descending",
        j = _?.direction === "asc" ? n.n : s.I
      g[0] !== m ? ((t = (0, u.A)("h-full", m)), (g[0] = m), (g[1] = t)) : (t = g[1])
      let E = I ? A : "none"
      return (
        g[2] !== f || g[3] !== p || g[4] !== _
          ? ((a = () => p.set(F.C6, (0, O.Tg)(_, f))), (g[2] = f), (g[3] = p), (g[4] = _), (g[5] = a))
          : (a = g[5]),
        g[6] !== I || g[7] !== j
          ? ((i = I ? (0, l.jsx)(h.I, { className: "shrink-0", asset: j, focusable: "false" }) : null),
            (g[6] = I),
            (g[7] = j),
            (g[8] = i))
          : (i = g[8]),
        g[9] !== v || g[10] !== b || g[11] !== a || g[12] !== i
          ? ((o = (0, l.jsxs)("button", {
              type: "button",
              disabled: b,
              className:
                "flex size-full cursor-interaction items-center gap-1 text-start outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default",
              onClick: a,
              children: [v, i],
            })),
            (g[9] = v),
            (g[10] = b),
            (g[11] = a),
            (g[12] = i),
            (g[13] = o))
          : (o = g[13]),
        g[14] !== f || g[15] !== t || g[16] !== E || g[17] !== o
          ? ((c = (0, l.jsx)("div", {
              role: "columnheader",
              "data-library-column": f,
              className: t,
              "aria-sort": E,
              children: o,
            })),
            (g[14] = f),
            (g[15] = t),
            (g[16] = E),
            (g[17] = o),
            (g[18] = c))
          : (c = g[18]),
        c
      )
    }
    function eb(e) {
      return "node" in e && "directory" === e.node.kind
    }
  },
  BV4m(e, t, a) {
    var l = a("niyd"),
      r = a("fo2r"),
      s = a("AApV"),
      n = a("To5n"),
      i = a("jU86"),
      o = a("EAw5")
    a.d(
      t,
      {},
      {
        c: function () {
          let e,
            t,
            a = (0, l.c)(5),
            u = (0, r.gh)(i.Qy),
            { key: d } = (0, n.zy)(),
            c = (0, n.wQ)()
          return (
            a[0] !== d || a[1] !== c || a[2] !== u
              ? ((e = () => (0, o.z)(u, d, c)),
                (t = [u, d, c]),
                (a[0] = d),
                (a[1] = c),
                (a[2] = u),
                (a[3] = e),
                (a[4] = t))
              : ((e = a[3]), (t = a[4])),
            (0, s.useEffect)(e, t),
            null
          )
        },
      },
    )
  },
  PcRp(e, t, a) {
    var l = a("alUj"),
      r = a("niyd"),
      s = a("on57"),
      n = a("AApV"),
      i = a("VsZQ"),
      o = a("ygO2"),
      u = a("MrQ5"),
      d = a("bVeK"),
      c = a("UtcH")
    function g(e, t) {
      return e + t
    }
    function f(e) {
      return e.getBoundingClientRect().width
    }
    function m(e) {
      return e.name
    }
    a.d(
      t,
      {},
      {
        Q: function (e) {
          let t,
            a,
            h,
            y,
            v,
            p,
            _,
            x,
            b,
            I,
            A,
            j,
            E = (0, r.c)(60),
            { items: T, disabled: N, toolbar: S, currentId: R, onSelect: w } = e,
            L = void 0 !== N && N,
            M = void 0 !== S && S,
            P = (0, n.useRef)(null),
            F = (0, n.useRef)(null),
            [C, U] = (0, n.useState)(0),
            k = (0, i.A)()
          E[0] !== T ? ((t = JSON.stringify(T.map(m))), (E[0] = T), (E[1] = t)) : (t = E[1])
          let D = t
          ;(E[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = () => {
                let e = P.current,
                  t = F.current
                if (!e || !t) return
                let a = () => {
                    let a = Array.from(t.children, f),
                      l = a.pop() ?? 0,
                      r = e.getBoundingClientRect().width
                    if (a.reduce(g, 0) <= r) return void U(Math.max(0, a.length - 1))
                    let s = (a[0] ?? 0) + l,
                      n = 0
                    for (let e = a.length - 1; e > 0 && !((s += a[e]) > r); e--) n++
                    U(n)
                  },
                  l = new ResizeObserver(a)
                for (let a of [e, t]) l.observe(a)
                return (a(), () => l.disconnect())
              }),
              (E[2] = a))
            : (a = E[2]),
            E[3] !== D || E[4] !== M ? ((h = [D, M]), (E[3] = D), (E[4] = M), (E[5] = h)) : (h = E[5]),
            (0, n.useLayoutEffect)(a, h))
          let O = Math.min(Math.max(C, +!!M), Math.max(0, T.length - 1))
          if (E[6] !== O || E[7] !== R || E[8] !== L || E[9] !== k || E[10] !== T || E[11] !== w || E[12] !== M) {
            let e,
              t,
              a,
              r,
              n,
              i,
              g,
              f = 0 === O ? T.slice(0, -1) : T.slice(1, -O),
              m = 0 === O ? T.slice(-1) : [T[0], ...T.slice(-O)]
            E[17] !== T ? ((e = T.at(-1)), (E[17] = T), (E[18] = e)) : (e = E[18])
            let h = e,
              x = h?.id != null && (void 0 === R || h.id === R) ? h : null,
              b = +(0 !== O),
              I = M ? "mx-1" : "mx-2 text-tertiary"
            ;(E[19] !== I ? ((t = (0, l.jsx)(d.uM3, { className: I })), (E[19] = I), (E[20] = t)) : (t = E[20]),
              (_ = t))
            let A = M ? "ghost" : "ghostTertiary",
              j = M ? "toolbar" : "inline"
            E[21] !== L || E[22] !== j || E[23] !== A
              ? ((a = { color: A, size: j, disabled: L }), (E[21] = L), (E[22] = j), (E[23] = A), (E[24] = a))
              : (a = E[24])
            let N = a
            ;(E[25] !== N || E[26] !== w || E[27] !== M
              ? ((r = (e) =>
                  (0, l.jsx)(o.$, {
                    ...N,
                    className: (0, s.A)(M && (null == e.id ? "shrink-0" : "min-w-0")),
                    onClick: () => w(e.id),
                    children: M ? (0, l.jsx)("span", { className: "truncate text-sm", children: e.name }) : e.name,
                  })),
                (E[25] = N),
                (E[26] = w),
                (E[27] = M),
                (E[28] = r))
              : (r = E[28]),
              (p = r),
              E[29] !== k
                ? ((n = k.formatMessage({
                    id: "libraryNext.breadcrumbs.parents",
                    defaultMessage: "Open parent folders",
                  })),
                  (E[29] = k),
                  (E[30] = n))
                : (n = E[30]),
              E[31] === Symbol.for("react.memo_cache_sentinel")
                ? ((i = (0, l.jsx)(d.l0Y, {})), (E[31] = i))
                : (i = E[31]),
              E[32] !== N || E[33] !== n
                ? ((g = (0, l.jsx)(o.$, { ...N, className: "shrink-0", "aria-label": n, children: i })),
                  (E[32] = N),
                  (E[33] = n),
                  (E[34] = g))
                : (g = E[34]),
              (y = g))
            let S =
              f.length > 0
                ? (0, l.jsx)(u.Ab, {
                    align: "start",
                    triggerButton: y,
                    children: f.map((e) =>
                      (0, l.jsx)(u.ms.Item, { disabled: L, onSelect: () => w(e.id), children: e.name }, e.id ?? "root"),
                    ),
                  })
                : null
            if (M) {
              let e
              E[35] !== x || E[36] !== p
                ? ((e = (e) => ({
                    id: e.id ?? "root",
                    content:
                      e === x
                        ? (0, l.jsx)("span", {
                            "aria-current": "page",
                            className:
                              "flex button-toolbar min-w-0 items-center border border-transparent text-default",
                            children: (0, l.jsx)("span", { className: "truncate", title: e.name, children: e.name }),
                          })
                        : p(e),
                  })),
                  (E[35] = x),
                  (E[36] = p),
                  (E[37] = e))
                : (e = E[37])
              let t = m.map(e)
              ;(S && t.splice(b, 0, { id: "parents", content: S }),
                (v = (0, l.jsx)("div", {
                  className: "col-start-1 row-start-1 min-w-0",
                  children: (0, l.jsx)(c.V, { textSm: !0, ancestors: t }),
                })))
            } else
              v = (0, l.jsx)("span", {
                className: "col-start-1 row-start-1 -my-1 flex min-w-0 items-center overflow-hidden py-1",
                children: m.map((e, t) =>
                  (0, l.jsxs)(
                    "span",
                    {
                      className: (0, s.A)("flex min-w-0 items-center", t === m.length - 1 ? "shrink" : "shrink-0"),
                      children: [
                        t > 0 ? _ : null,
                        t === b && S ? (0, l.jsxs)(l.Fragment, { children: [S, _] }) : null,
                        e === x
                          ? (0, l.jsx)("span", {
                              className: "-my-1 min-w-0 truncate py-1",
                              "aria-current": "page",
                              title: e.name,
                              children: e.name,
                            })
                          : p(e),
                      ],
                    },
                    e.id ?? "root",
                  ),
                ),
              })
            ;((E[6] = O),
              (E[7] = R),
              (E[8] = L),
              (E[9] = k),
              (E[10] = T),
              (E[11] = w),
              (E[12] = M),
              (E[13] = y),
              (E[14] = v),
              (E[15] = p),
              (E[16] = _))
          } else ((y = E[13]), (v = E[14]), (p = E[15]), (_ = E[16]))
          let Y = M ? "div" : "span",
            G = v
          if (E[38] !== T || E[39] !== p || E[40] !== _ || E[41] !== M) {
            let e
            ;(E[43] !== p || E[44] !== _ || E[45] !== M
              ? ((e = (e, t) =>
                  (0, l.jsxs)(
                    "span",
                    {
                      className: "flex shrink-0 items-center",
                      children: [t > 0 ? _ : null, M ? p(e) : (0, l.jsx)("span", { children: e.name })],
                    },
                    e.id ?? "root",
                  )),
                (E[43] = p),
                (E[44] = _),
                (E[45] = M),
                (E[46] = e))
              : (e = E[46]),
              (x = T.map(e)),
              (E[38] = T),
              (E[39] = p),
              (E[40] = _),
              (E[41] = M),
              (E[42] = x))
          } else x = E[42]
          return (
            E[47] !== y || E[48] !== M
              ? ((b = M ? y : (0, l.jsx)(d.l0Y, {})), (E[47] = y), (E[48] = M), (E[49] = b))
              : (b = E[49]),
            E[50] !== _ || E[51] !== b
              ? ((I = (0, l.jsxs)("span", { className: "absolute flex shrink-0 items-center", children: [_, b] })),
                (E[50] = _),
                (E[51] = b),
                (E[52] = I))
              : (I = E[52]),
            E[53] !== x || E[54] !== I
              ? ((A = (0, l.jsx)("span", {
                  ref: P,
                  "aria-hidden": "true",
                  className: "pointer-events-none invisible col-start-1 row-start-1 min-w-0 overflow-hidden",
                  children: (0, l.jsxs)("span", { ref: F, className: "flex w-max items-center", children: [x, I] }),
                })),
                (E[53] = x),
                (E[54] = I),
                (E[55] = A))
              : (A = E[55]),
            E[56] !== Y || E[57] !== v || E[58] !== A
              ? ((j = (0, l.jsxs)(Y, {
                  className: "relative grid w-full min-w-0 grid-cols-1 select-none",
                  children: [G, A],
                })),
                (E[56] = Y),
                (E[57] = v),
                (E[58] = A),
                (E[59] = j))
              : (j = E[59]),
            j
          )
        },
      },
    )
  },
  M4Gn(e, t, a) {
    a.d(t, { CN: () => q, pH: () => z, I2: () => V, e9: () => B })
    var l = a("alUj"),
      r = a("niyd"),
      s = a("kjzf"),
      n = a("Qj3r"),
      i = a("fo2r"),
      o = a("AApV"),
      u = a("Uokk"),
      d = a("VsZQ"),
      c = a("H5Qk"),
      g = a("To5n"),
      f = a("HsGx"),
      m = a("MeAu"),
      h = a("BrP7"),
      y = a("Fx3v"),
      v = a("i7fz"),
      p = a("UxLW"),
      _ = a("WzqN"),
      x = a("Ui6L"),
      b = a("XPum"),
      I = a("pzCo"),
      A = a("bIvi"),
      j = a("cGrE"),
      E = a("TCFx"),
      T = a("jU86"),
      N = a("ahQQ"),
      S = a("RjIR"),
      R = a("EAw5"),
      w = a("PcRp"),
      L = a("dLIb"),
      M = a("C1yV"),
      P = a("i5ac"),
      F = a.n(P),
      C = a("MrQ5"),
      U = a("bVeK"),
      k = a("pIbZ"),
      D = a("UxN3"),
      O = a("xicY"),
      Y = a("XdIt")
    function G() {
      let e,
        t,
        a,
        s = (0, r.c)(5),
        n = (0, d.A)()
      s[0] !== n
        ? ((e = n.formatMessage({ id: "libraryNext.settings.label", defaultMessage: "Settings" })),
          (s[0] = n),
          (s[1] = e))
        : (e = s[1])
      let i = e
      return (
        s[2] === Symbol.for("react.memo_cache_sentinel") ? ((t = { 16: U.YWV, 20: U.RhA }), (s[2] = t)) : (t = s[2]),
        s[3] !== i
          ? ((a = (0, l.jsx)(C.Ab, {
              align: "end",
              contentWidth: "menu",
              triggerButton: (0, l.jsx)(k.p, {
                color: "secondary",
                variant: "ghost",
                uniform: !0,
                icon: t,
                "aria-label": i,
              }),
              children: (0, l.jsx)(H, { label: i }),
            })),
            (s[3] = i),
            (s[4] = a))
          : (a = s[4]),
        a
      )
    }
    function H(e) {
      let t,
        a,
        s,
        n,
        o,
        d,
        c,
        f,
        m = (0, r.c)(14),
        { label: h } = e,
        y = (0, i.gh)(T.Qy),
        v = (0, i.Ul)(T.en),
        x = (0, i.Ul)(_.y),
        { data: b } = (0, i.Ul)(T.o_),
        I = (0, i.Ul)(T.xG),
        A = (0, i.Ul)(T.d8),
        N = (0, i.Ul)(O.Ai),
        S =
          null == b
            ? void 0
            : F()(b, E.sm).flatMap((e) => {
                let t = (0, E.sm)(e),
                  a = I?.filter((e) => e.provider === t)
                return !(0, p.OM)(t) && N.has(t)
                  ? (a?.map((t) => ({ entry: e, account: t })) ?? [])
                  : [{ entry: e, account: void 0 }]
              })
      ;((0, g.Zp)(),
        m[0] !== h
          ? ((t = (0, l.jsx)(C.ms.SectionLabel, {
              children: (0, l.jsx)("span", { className: "text-secondary", children: h }),
            })),
            (m[0] = h),
            (m[1] = t))
          : (t = m[1]))
      let R = S?.map((e) => {
        let { entry: t, account: a } = e,
          r = (0, E.sm)(t)
        if (x.has(r)) return null
        let s = (0, l.jsx)(u.A, {
          id: "libraryNext.settings.providerName",
          defaultMessage: "{provider}",
          values: { provider: t.node.name },
        })
        return (
          null != a &&
            S.filter((e) => (0, E.sm)(e.entry) === r).length > 1 &&
            (s =
              null != a.accountLabel
                ? (0, l.jsx)(u.A, {
                    id: "libraryNext.settings.providerAccount",
                    defaultMessage: "{provider} \xb7 {account}",
                    values: { provider: t.node.name, account: a.accountLabel },
                  })
                : (0, l.jsx)(u.A, {
                    id: "libraryNext.settings.providerUnnamedAccount",
                    defaultMessage: "{provider} \xb7 Account {number}",
                    values: { provider: t.node.name, number: a.accountNumber },
                  })),
          (0, l.jsx)(
            C.ms.CheckboxItem,
            {
              indicator: "switch",
              leftIcon: (0, l.jsx)(Y.u, { provider: r, standalone: "row" }),
              checked: null == a ? !v.has(r) : A.has(a.id),
              onCheckedChange: (e) => {
                a?.accountKey != null ? (0, T.hK)(y, a.id, !0 === e) : (0, T.$4)(y, r, !0 === e)
              },
              children: s,
            },
            a?.id ?? t.node.id,
          )
        )
      })
      return (
        m[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, l.jsx)(C.ms.Separator, {})), (m[2] = a))
          : (a = m[2]),
        m[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, l.jsx)(C.ms.SectionLabel, {
              children: (0, l.jsx)("span", {
                className: "text-secondary",
                children: (0, l.jsx)(u.A, { id: "libraryNext.settings.manage", defaultMessage: "Manage" }),
              }),
            })),
            (m[3] = s))
          : (s = m[3]),
        m[4] !== y
          ? ((n = () => {
              ;(y.value.deleted || (0, j.np)(y, { section: "recently_deleted" }),
                (0, T.zl)(
                  y,
                  (0, T.SE)({
                    ...y.value,
                    directoryId: null,
                    search: "",
                    categories: [],
                    sources: [],
                    deleted: !0,
                    tab: "all",
                  }),
                ))
            }),
            (m[4] = y),
            (m[5] = n))
          : (n = m[5]),
        m[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, l.jsx)(D.b5, { icon: { 16: U.cSG, 20: U.zwW } })),
            (d = (0, l.jsx)(u.A, { id: "libraryNext.settings.trash", defaultMessage: "Trash" })),
            (m[6] = o),
            (m[7] = d))
          : ((o = m[6]), (d = m[7])),
        m[8] !== n
          ? ((c = (0, l.jsx)(C.ms.Item, { onSelect: n, leftIcon: o, children: d })), (m[8] = n), (m[9] = c))
          : (c = m[9]),
        m[10] !== t || m[11] !== R || m[12] !== c
          ? ((f = (0, l.jsxs)(l.Fragment, { children: [t, R, a, s, null, c] })),
            (m[10] = t),
            (m[11] = R),
            (m[12] = c),
            (m[13] = f))
          : (f = m[13]),
        f
      )
    }
    function B(e) {
      let t,
        a = (0, r.c)(6),
        { rootName: s, showProviderParent: n } = e,
        o = void 0 !== n && n,
        d = (0, i.gh)(T.Qy)
      if (null != d.value.directoryId || d.value.deleted) {
        let e,
          t = `${d.value.accountId}:${d.value.userId ?? ""}:${!!d.value.deleted}`
        return (
          a[0] !== s || a[1] !== o || a[2] !== t
            ? ((e = (0, l.jsx)(q, { rootName: s, showProviderParent: o }, t)),
              (a[0] = s),
              (a[1] = o),
              (a[2] = t),
              (a[3] = e))
            : (e = a[3]),
          e
        )
      }
      if (d.value.search) {
        let e
        return (
          a[4] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, l.jsx)(u.A, { id: "libraryNext.title.search", defaultMessage: "Search", tagName: "span" })),
              (a[4] = e))
            : (e = a[4]),
          e
        )
      }
      return (
        a[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, l.jsx)(u.A, { id: "libraryNext.title.library", defaultMessage: "Library", tagName: "span" })),
            (a[5] = t))
          : (t = a[5]),
        t
      )
    }
    function V(e) {
      let t,
        a,
        s,
        n,
        o,
        c,
        f,
        m = (0, r.c)(36),
        {
          selectedKey: y,
          additionalTabs: v,
          onFileTabSelect: p,
          basePath: _,
          browseLocation: x,
          onNavigate: b,
          fileTabs: I,
          tabLabels: A,
          preserveSearch: j,
        } = e
      m[0] !== v ? ((t = void 0 === v ? [] : v), (m[0] = v), (m[1] = t)) : (t = m[1])
      let E = t,
        N = void 0 === _ ? "/library" : _
      m[2] !== I
        ? ((a = void 0 === I ? ["suggested", "favorites", "folders", "images", "all"] : I), (m[2] = I), (m[3] = a))
        : (a = m[3])
      let R = a,
        w = void 0 !== j && j,
        L = (0, i.gh)(T.oD),
        M = (0, g.zy)(),
        P = (0, g.Zp)(),
        F = (0, d.A)(),
        C = (0, i.Ul)(S._)
      m[4] !== N || m[5] !== x || m[6] !== M
        ? ((s = x ?? (0, T.ER)(M.pathname, M.search, N)), (m[4] = N), (m[5] = x), (m[6] = M), (m[7] = s))
        : (s = m[7])
      let U = s
      if (m[8] !== E || m[9] !== U || m[10] !== C || m[11] !== R || m[12] !== w || m[13] !== A) {
        let e, t
        ;(m[15] !== C ? ((e = (e) => "favorites" !== e || C), (m[15] = C), (m[16] = e)) : (e = m[16]),
          m[17] !== U || m[18] !== w || m[19] !== A
            ? ((t = (e) => ({
                key: e,
                name: A?.[e] ?? (0, l.jsx)(u.A, { ...K[e] }),
                href: (0, T.SE)({
                  ...U,
                  tab: e,
                  directoryId: null,
                  search: w ? U.search : "",
                  categories: [],
                  sources: [],
                }),
              })),
              (m[17] = U),
              (m[18] = w),
              (m[19] = A),
              (m[20] = t))
            : (t = m[20]),
          (n = [...R.filter(e).map(t), ...E]),
          (m[8] = E),
          (m[9] = U),
          (m[10] = C),
          (m[11] = R),
          (m[12] = w),
          (m[13] = A),
          (m[14] = n))
      } else n = m[14]
      let k = n
      return (
        m[21] !== F
          ? ((o = F.formatMessage({ id: "libraryNext.tabs.label", defaultMessage: "Library sections" })),
            (m[21] = F),
            (m[22] = o))
          : (o = m[22]),
        m[23] !== R || m[24] !== P || m[25] !== p || m[26] !== b || m[27] !== L || m[28] !== y || m[29] !== k
          ? ((c = (e) => {
              if (e === y) return
              let t = k.find((t) => t.key === e)
              if (null != t) {
                let a = R.find((t) => t === e)
                ;(null != a && (p?.(a), (0, T.me)(L, { lastTab: a })), null != b ? b(t.href) : P(t.href))
              }
            }),
            (m[23] = R),
            (m[24] = P),
            (m[25] = p),
            (m[26] = b),
            (m[27] = L),
            (m[28] = y),
            (m[29] = k),
            (m[30] = c))
          : (c = m[30]),
        m[31] !== y || m[32] !== c || m[33] !== o || m[34] !== k
          ? ((f = (0, l.jsx)(h.t, {
              variant: "browse",
              scrollable: !0,
              tabs: k,
              selectedKey: y,
              ariaLabel: o,
              onSelect: c,
            })),
            (m[31] = y),
            (m[32] = c),
            (m[33] = o),
            (m[34] = k),
            (m[35] = f))
          : (f = m[35]),
        f
      )
    }
    let Q = (0, i.i1)(
      T.oD,
      (e, { get: t }) =>
        e?.map((e) => {
          let a = t(T.WC, e.id)
          return a?.previousName === e.name ? { ...e, name: a.name } : e
        }),
      { autoDispose: !0 },
    )
    function q(e) {
      let t,
        a,
        u,
        c,
        f,
        m,
        h,
        y,
        v,
        b,
        I = (0, r.c)(60),
        { rootName: A, showProviderParent: j, children: N } = e,
        S = (0, i.gh)(T.Qy),
        L = (0, g.zy)(),
        M = (0, i.Ul)(T.g_),
        P = (0, i.Ul)(T.JZ),
        F = "available" === (0, i.Ul)(T.IM),
        C = (0, i.Ul)(_.y),
        U = (0, i.Ul)(T.R4),
        k = (0, i.Ul)(T.L$)
      I[0] !== U ? ((t = { ...U, placeholderData: s.rX, staleTime: U.staleTime }), (I[0] = U), (I[1] = t)) : (t = I[1])
      let {
        data: D,
        dataUpdatedAt: O,
        isPlaceholderData: Y,
        isFetching: G,
        isError: H,
        isSuccess: B,
        isFetchedAfterMount: V,
      } = (0, n.I)(t, S.queryClient)
      I[2] !== F ||
      I[3] !== D ||
      I[4] !== V ||
      I[5] !== G ||
      I[6] !== Y ||
      I[7] !== B ||
      I[8] !== P ||
      I[9] !== S.value.directoryId
        ? ((a = F && P && B && V && !G && !Y ? (0, E.F6)(S.value.directoryId, D.items) : null),
          (I[2] = F),
          (I[3] = D),
          (I[4] = V),
          (I[5] = G),
          (I[6] = Y),
          (I[7] = B),
          (I[8] = P),
          (I[9] = S.value.directoryId),
          (I[10] = a))
        : (a = I[10])
      let q = a
      I[11] !== L || I[12] !== M
        ? ((u = null == M ? L : (0, g.Rr)(M)), (I[11] = L), (I[12] = M), (I[13] = u))
        : (u = I[13])
      let z = u
      if (
        I[14] !== z.hash ||
        I[15] !== z.search ||
        I[16] !== q ||
        I[17] !== C ||
        I[18] !== S.value.basePath ||
        I[19] !== S.value.directoryId
      ) {
        let e = new URLSearchParams(z.search)
        ;("external-sharepoint:root" === S.value.directoryId && C.has("sharepoint") && e.delete("search"),
          (c =
            null == q
              ? null
              : `${S.value.basePath}/d/${encodeURIComponent(q)}${e.size > 0 ? `?${e.toString()}` : ""}${z.hash ?? ""}`),
          (I[14] = z.hash),
          (I[15] = z.search),
          (I[16] = q),
          (I[17] = C),
          (I[18] = S.value.basePath),
          (I[19] = S.value.directoryId),
          (I[20] = c))
      } else c = I[20]
      let $ = c
      ;(I[21] !== $ || I[22] !== S
        ? ((f = () => {
            null != $ && (0, T.zl)(S, $, { replace: !0 })
          }),
          (m = [$, S]),
          (I[21] = $),
          (I[22] = S),
          (I[23] = f),
          (I[24] = m))
        : ((f = I[23]), (m = I[24])),
        (0, o.useEffect)(f, m))
      let K = "/space" === S.value.basePath ? S.value.directoryId : null,
        W = (0, p.AG)(K),
        J = F
          ? D?.items.filter(
              (e) =>
                (!e.is_root || (null != W && (0, E.oh)(e.id) === W)) &&
                !("google_drive" === W && (0, E.$n)(S.value.directoryId) && e.id === S.value.directoryId),
            )
          : void 0
      ;(F &&
        !H &&
        k?.directoryId === S.value.directoryId &&
        (null == D || Y || (G && O < k.navigationStartedAt)) &&
        (J = k.items),
        I[25] !== J || I[26] !== L.state || I[27] !== S
          ? ((h = (e) => {
              ;(S.value.deleted ||
                null == S.value.directoryId ||
                e === S.value.directoryId ||
                (0, R.i)(S, "CHATGPT_FILE_LIBRARY_FOLDER_NAVIGATION_ACTION_BACK", S.value.directoryId),
                (0, T.gb)(S, e, J?.slice(0, J.findIndex((t) => t.id === e) + 1)))
              let t = S.value.folderReturnLocations,
                a = t?.accountId === S.value.accountId && t.userId === S.value.userId ? t.locations : [],
                l = a.findIndex((t) => t.directoryId === e),
                r =
                  l >= 0
                    ? a.slice(0, l)
                    : a.filter(
                        (t) =>
                          null == t.directoryId ||
                          J?.slice(
                            0,
                            Math.max(
                              0,
                              J.findIndex((t) => t.id === e),
                            ),
                          ).some((e) => e.id === t.directoryId),
                      )
              ;(0, T.zl)(
                S,
                a[l]?.href ??
                  (0, T.SE)({ ...S.value, directoryId: e, deleted: !1, search: null == e ? "" : S.value.search }),
                {
                  state: {
                    ...L.state,
                    libraryFolderReturnLocations: null != t && a.length > 0 ? { ...t, locations: r } : void 0,
                  },
                },
              )
            }),
            (I[25] = J),
            (I[26] = L.state),
            (I[27] = S),
            (I[28] = h))
          : (h = I[28]))
      let Z = h,
        X = (0, d.A)(),
        ee = (0, x.Y)(X, W),
        et = (0, i._U)(Q, J)
      if (null != K && null != ee) {
        let e
        if (
          (I[29] !== et || I[30] !== K || I[31] !== ee
            ? ((e = et?.length ? et : [{ id: `${K.split(":", 1)[0]}:root`, name: ee }]),
              (I[29] = et),
              (I[30] = K),
              (I[31] = ee),
              (I[32] = e))
            : (e = I[32]),
          (y = e),
          void 0 !== j && j && null != A)
        ) {
          let e, t
          ;(I[33] !== A ? ((e = { id: null, name: A }), (I[33] = A), (I[34] = e)) : (e = I[34]),
            I[35] !== y || I[36] !== e ? ((t = [e, ...y]), (I[35] = y), (I[36] = e), (I[37] = t)) : (t = I[37]),
            (y = t))
        }
      } else {
        let e, t, a, l
        ;(I[38] !== X || I[39] !== A
          ? ((e = A ?? X.formatMessage({ id: "libraryNext.title.library", defaultMessage: "Library" })),
            (I[38] = X),
            (I[39] = A),
            (I[40] = e))
          : (e = I[40]),
          I[41] !== e ? ((t = { id: null, name: e }), (I[41] = e), (I[42] = t)) : (t = I[42]),
          I[43] !== et || I[44] !== X || I[45] !== S.value.deleted
            ? ((a = S.value.deleted
                ? [{ id: "trash", name: X.formatMessage({ id: "libraryNext.title.trash", defaultMessage: "Trash" }) }]
                : (et ?? [])),
              (I[43] = et),
              (I[44] = X),
              (I[45] = S.value.deleted),
              (I[46] = a))
            : (a = I[46]),
          I[47] !== t || I[48] !== a ? ((l = [t, ...a]), (I[47] = t), (I[48] = a), (I[49] = l)) : (l = I[49]),
          (y = l))
      }
      let ea = S.value.spaceHomeFolder ? (q ?? S.value.directoryId) : void 0
      I[50] !== Z || I[51] !== y || I[52] !== S.value.spaceHomeFolder || I[53] !== ea
        ? ((v = (0, l.jsx)(w.Q, { items: y, currentId: ea, onSelect: Z, toolbar: S.value.spaceHomeFolder })),
          (I[50] = Z),
          (I[51] = y),
          (I[52] = S.value.spaceHomeFolder),
          (I[53] = ea),
          (I[54] = v))
        : (v = I[54])
      let el = v
      return (
        I[55] !== el || I[56] !== N || I[57] !== y || I[58] !== S.value.directoryId
          ? ((b = N ? N(el, y.find((e) => e.id === S.value.directoryId)?.name) : el),
            (I[55] = el),
            (I[56] = N),
            (I[57] = y),
            (I[58] = S.value.directoryId),
            (I[59] = b))
          : (b = I[59]),
        b
      )
    }
    function z(e) {
      let t,
        a,
        s,
        n,
        u,
        c,
        h,
        p,
        _,
        x,
        E,
        S,
        R,
        w,
        P,
        F,
        C,
        U,
        k,
        D,
        O,
        Y,
        H,
        B,
        V,
        Q,
        q,
        z,
        K,
        W,
        J = (0, r.c)(101),
        { actions: Z, showBrowseControls: X, forceSearch: ee, filters: et, searchLabel: ea, searchPlaceholder: el } = e,
        er = void 0 === X || X,
        es = void 0 !== ee && ee,
        en = (0, i.gh)(T.Qy),
        ei = (0, i.gh)(T.oD),
        eo = (0, d.A)(),
        eu = (0, i.Ul)(T.eY),
        ed = (0, i.Ul)(T.YH),
        ec = (0, i.Ul)(T.JZ)
      ;(J[0] !== en
        ? ((t = () => (0, T.hV)(en)), (a = [en]), (J[0] = en), (J[1] = t), (J[2] = a))
        : ((t = J[1]), (a = J[2])),
        (0, o.useEffect)(t, a))
      let eg = (0, g.zy)(),
        ef = (0, i.Ul)(T.g_)
      J[3] !== eg || J[4] !== ef
        ? ((s = null == ef ? eg : (0, g.Rr)(ef)), (J[3] = eg), (J[4] = ef), (J[5] = s))
        : (s = J[5])
      let em = s,
        eh = (0, o.useContext)(f.iL)
      J[6] !== em.search
        ? ((n = new URLSearchParams(em.search).get("search") ?? ""), (J[6] = em.search), (J[7] = n))
        : (n = J[7])
      let ey = n,
        ev = (0, g.wQ)()
      J[8] !== ey || J[9] !== ei || J[10] !== en
        ? ((u = { library: ei, scope: en, committedSearch: ey, requested: ey, target: "" }),
          (J[8] = ey),
          (J[9] = ei),
          (J[10] = en),
          (J[11] = u))
        : (u = J[11])
      let ep = u,
        [e_, ex] = (0, o.useState)(ep),
        [eb, eI] = (0, o.useState)(ey)
      J[12] !== eb ? ((c = eb.trim() ? eb : ""), (J[12] = eb), (J[13] = c)) : (c = J[13])
      let eA = c
      ;((e_.scope !== en || e_.committedSearch !== ey) &&
        (eI(e_.library === ei && e_.target === (0, g.AO)(em) && (null != ef || ev === g.rc.Replace) ? eA : ey), ex(ep)),
        J[14] !== ep || J[15] !== eg || J[16] !== en || J[17] !== e_.requested
          ? ((h = (e) => {
              if (e !== e_.requested) {
                let t = (0, T.SE)({ ...en.value, search: e })
                ;(0, T.zl)(en, t, {
                  replace: !0,
                  state: eg.state,
                  onAccepted: () => ex({ ...ep, target: t, requested: e }),
                })
              }
            }),
            (J[14] = ep),
            (J[15] = eg),
            (J[16] = en),
            (J[17] = e_.requested),
            (J[18] = h))
          : (h = J[18]))
      let ej = (0, A.K)(h),
        eE = "spaces" === en.value.entrySurface && "" !== ey
      J[19] !== ey || J[20] !== eb || J[21] !== eE
        ? ((p = eE && "" !== ey.trim() && eb.trim() !== ey.trim()),
          (J[19] = ey),
          (J[20] = eb),
          (J[21] = eE),
          (J[22] = p))
        : (p = J[22])
      let eT = p
      ;(J[23] !== eT || J[24] !== en
        ? ((_ = () => {
            en.set(N.fJ, eT)
          }),
          (x = [en, eT]),
          (J[23] = eT),
          (J[24] = en),
          (J[25] = _),
          (J[26] = x))
        : ((_ = J[25]), (x = J[26])),
        (0, o.useLayoutEffect)(_, x))
      let eN = eE && "" !== eA && eb !== ey
      ;(J[27] !== eN || J[28] !== en
        ? ((E = () => {
            if (eN) return (0, I.S)(en)
          }),
          (S = [en, eN]),
          (J[27] = eN),
          (J[28] = en),
          (J[29] = E),
          (J[30] = S))
        : ((E = J[29]), (S = J[30])),
        (0, o.useLayoutEffect)(E, S))
      let eS = eA !== e_.requested
      ;(J[31] !== eS || J[32] !== eA || J[33] !== ej
        ? ((R = () => {
            if (!eS) return
            if (!eA) return ej("")
            let e = window.setTimeout(() => ej(eA), 200)
            return () => window.clearTimeout(e)
          }),
          (w = [eS, eA, ej]),
          (J[31] = eS),
          (J[32] = eA),
          (J[33] = ej),
          (J[34] = R),
          (J[35] = w))
        : ((R = J[34]), (w = J[35])),
        (0, o.useEffect)(R, w),
        J[36] !== eo || J[37] !== ec || J[38] !== en.value.deleted || J[39] !== en.value.directoryId
          ? ((P = function () {
              return en.value.deleted
                ? eo.formatMessage({ id: "libraryNext.search.trashLabel", defaultMessage: "Search trash" })
                : null == en.value.directoryId || ec
                  ? void 0
                  : eo.formatMessage({ id: "libraryNext.search.folderLabel", defaultMessage: "Search folder" })
            }),
            (J[36] = eo),
            (J[37] = ec),
            (J[38] = en.value.deleted),
            (J[39] = en.value.directoryId),
            (J[40] = P))
          : (P = J[40]))
      let eR = P
      ;(J[41] !== es || J[42] !== en.value.basePath || J[43] !== en.value.deleted || J[44] !== en.value.search
        ? ((F = es || !en.value.deleted || "/space" !== en.value.basePath || "" !== en.value.search.trim()),
          (J[41] = es),
          (J[42] = en.value.basePath),
          (J[43] = en.value.deleted),
          (J[44] = en.value.search),
          (J[45] = F))
        : (F = J[45]),
        J[46] !== eR || J[47] !== ea ? ((C = ea ?? eR()), (J[46] = eR), (J[47] = ea), (J[48] = C)) : (C = J[48]))
      let ew = er && !eu
      return (
        J[49] !== en ? ((U = (e) => (0, T.ul)(en, e)), (J[49] = en), (J[50] = U)) : (U = J[50]),
        J[51] !== U || J[52] !== ed
          ? ((k = { value: ed, onChange: U }), (J[51] = U), (J[52] = ed), (J[53] = k))
          : (k = J[53]),
        J[54] !== ej || J[55] !== eh || J[56] !== en
          ? ((D = (e) => {
              let { nativeEvent: t, currentTarget: a } = e
              "insertFromPaste" === t.inputType &&
                !t.isComposing &&
                null != eh &&
                "all" === en.value.tab &&
                en.get(b.i) &&
                "" !== a.value.trim() &&
                ej(a.value)
            }),
            (J[54] = ej),
            (J[55] = eh),
            (J[56] = en),
            (J[57] = D))
          : (D = J[57]),
        J[58] !== eA || J[59] !== ej
          ? ((O = (e) => {
              "Enter" !== e.key || e.defaultPrevented || (0, y.r)(e) || (0, v.X)(e.nativeEvent) || ej(eA)
            }),
            (J[58] = eA),
            (J[59] = ej),
            (J[60] = O))
          : (O = J[60]),
        J[61] !== en ? ((Y = () => $(en)?.openSession()), (J[61] = en), (J[62] = Y)) : (Y = J[62]),
        J[63] !== ey || J[64] !== eb || J[65] !== en
          ? ((H = (e) => {
              ;(eb === ey && e !== ey && (0, T.VP)(en), eI(e), $(en)?.setSearch(e))
            }),
            (J[63] = ey),
            (J[64] = eb),
            (J[65] = en),
            (J[66] = H))
          : (H = J[66]),
        J[67] !== en ? ((B = (e) => (0, j.np)(en, { layout: e })), (J[67] = en), (J[68] = B)) : (B = J[68]),
        J[69] !== et || J[70] !== er
          ? ((V = er && void 0 === et && (0, l.jsx)(M.d5, {})), (J[69] = et), (J[70] = er), (J[71] = V))
          : (V = J[71]),
        J[72] !== eu || J[73] !== en.value.deleted || J[74] !== er
          ? ((Q = er && en.value.deleted && !eu && (0, l.jsx)(m.Ow, {})),
            (J[72] = eu),
            (J[73] = en.value.deleted),
            (J[74] = er),
            (J[75] = Q))
          : (Q = J[75]),
        J[76] !== et || J[77] !== V || J[78] !== Q
          ? ((q = (0, l.jsxs)(l.Fragment, { children: [et, V, Q] })),
            (J[76] = et),
            (J[77] = V),
            (J[78] = Q),
            (J[79] = q))
          : (q = J[79]),
        J[80] !== er ? ((z = er ? (0, l.jsx)(M.lr, {}) : null), (J[80] = er), (J[81] = z)) : (z = J[81]),
        J[82] !== en.value.basePath || J[83] !== er
          ? ((K =
              er && "/space" !== en.value.basePath && "/space/files" !== en.value.basePath ? (0, l.jsx)(G, {}) : null),
            (J[82] = en.value.basePath),
            (J[83] = er),
            (J[84] = K))
          : (K = J[84]),
        J[85] !== Z ||
        J[86] !== eb ||
        J[87] !== el ||
        J[88] !== F ||
        J[89] !== C ||
        J[90] !== ew ||
        J[91] !== k ||
        J[92] !== D ||
        J[93] !== O ||
        J[94] !== Y ||
        J[95] !== H ||
        J[96] !== B ||
        J[97] !== q ||
        J[98] !== z ||
        J[99] !== K
          ? ((W = (0, l.jsx)(L.Pu, {
              fixedSearchWidth: !0,
              showSearch: F,
              searchLabel: C,
              searchPlaceholder: el,
              showViewToggle: ew,
              viewModeControl: k,
              searchQuery: eb,
              onSearchInput: D,
              onSearchKeyDown: O,
              onSearchFocus: Y,
              onSearchQueryChange: H,
              onViewModeChange: B,
              actions: Z,
              filters: q,
              filterTags: z,
              settings: K,
            })),
            (J[85] = Z),
            (J[86] = eb),
            (J[87] = el),
            (J[88] = F),
            (J[89] = C),
            (J[90] = ew),
            (J[91] = k),
            (J[92] = D),
            (J[93] = O),
            (J[94] = Y),
            (J[95] = H),
            (J[96] = B),
            (J[97] = q),
            (J[98] = z),
            (J[99] = K),
            (J[100] = W))
          : (W = J[100]),
        W
      )
    }
    function $(e) {
      return !e.get(T.JZ) && (0, E._w)(e.get(T.sp)) ? e.get(T.mS, null) : null
    }
    let K = (0, c.YK)({
      favorites: { id: "library.tabs.favorites", defaultMessage: "Favorites" },
      suggested: { id: "libraryNext.tabs.suggested", defaultMessage: "Suggested" },
      folders: { id: "libraryNext.tabs.folders", defaultMessage: "Folders" },
      all: { id: "libraryNext.tabs.all", defaultMessage: "All" },
      images: { id: "libraryNext.filters.images", defaultMessage: "Images" },
    })
  },
  dX4t(e, t, a) {
    a.d(t, { M: () => B })
    var l = a("alUj"),
      r = a("niyd"),
      s = a("dSuP"),
      n = a("JyQW"),
      i = a("fo2r"),
      o = a("AApV"),
      u = a("VsZQ"),
      d = a("Uokk"),
      c = a("To5n"),
      g = a("E8Sp"),
      f = a("h6fL"),
      m = a("MM0V"),
      h = a("ygO2"),
      y = a("bVeK"),
      v = a("AKNp"),
      p = a("laUo"),
      _ = a("H5SE"),
      x = a("O8Pw"),
      b = a("yGJW"),
      I = a("OWtl"),
      A = a("OMIV"),
      j = a("Nwp9"),
      E = a("By8r"),
      T = a("lKJY")
    a("ylgz")
    var N = a("SPnB"),
      S = a("O666"),
      R = a("v2mk")
    let w = "1723404263",
      L = (0, i.vP)(I.u, () => !1, { getServerSnapshot: () => !1 }),
      M = (0, i.vP)(I.u, () => void 0),
      P = (0, i.T1)(I.u, (e) => new WeakMap()),
      F = (0, i.un)(I.u, ({ get: e }) => {
        let t,
          a = e(S.$Q, w),
          l = e(A.M9),
          r = null != l && !e(A.RS),
          s = r ? a?.__value.variant : void 0,
          n = (0, R.E)(s, "near_capacity_meter", "persistent_meter") ? s : "control"
        if (null != l && r) {
          let { user: r } = l.getContext(),
            s = a?.__evaluation,
            i = JSON.stringify([
              e(N.chatGptAuthenticatedAccountId$),
              e(N.chatGptAuthenticatedUserId$),
              r.userID,
              r.custom?.account_id,
              Object.entries(r.customIDs ?? {}).sort(([e], [t]) => e.localeCompare(t)),
              n,
              a?.ruleID,
              a?.groupName,
              s?.allocated_experiment_name,
              s?.parameter_rule_ids?.variant,
              s?.is_experiment_active,
              s?.is_user_in_experiment,
              s?.explicit_parameters.includes("variant"),
            ]),
            o = e(P, "session"),
            u = o.get(l)
          ;(u?.key !== i && ((u = { key: i, identity: Symbol() }), o.set(l, u)), (t = u.identity))
        }
        return { variant: n, identity: t }
      })
    ;(0, i.un)(I.u, ({ get: e }) => {
      let t = e(F)
      return null != t.identity && e(M) === t.identity ? t.variant : "control"
    })
    var C = a("jU86"),
      U = a("wHLp"),
      k = a("ARVD")
    function D(e) {
      let t,
        a,
        s,
        o,
        c,
        g,
        f,
        v,
        p,
        _ = (0, r.c)(29),
        { state: x, remainingBytes: b, allowedBytes: I, onDismiss: A, manageStorage: j, onUpgrade: E } = e,
        T = (0, u.A)(),
        { storageCleanup: N } = (0, i.gh)(C.Qy).value
      _[0] !== j || _[1] !== N
        ? ((t = N
            ? void 0
            : () => {
                j((0, U.h)("/space/files?tab=all&storage_cleanup=true", "banner"))
              }),
          (_[0] = j),
          (_[1] = N),
          (_[2] = t))
        : (t = _[2])
      let S = t
      _[3] !== T
        ? ((a = T.formatMessage({
            id: "library.storageBanner.dismiss.storage.space",
            defaultMessage: "Dismiss storage warning",
          })),
          (_[3] = T),
          (_[4] = a))
        : (a = _[4])
      let R = a
      return (
        _[5] !== I || _[6] !== T || _[7] !== b || _[8] !== x
          ? ((s =
              "full" === x
                ? (0, l.jsx)(d.A, { id: "library.storageBanner.full.title", defaultMessage: "ChatGPT storage is full" })
                : (0, l.jsx)(d.A, {
                    id: "library.storageBanner.usedPercentage",
                    defaultMessage: "ChatGPT storage is {percent} full",
                    values: { percent: T.formatNumber((I - b) / I, { style: "percent", roundingMode: "floor" }) },
                  })),
            (_[5] = I),
            (_[6] = T),
            (_[7] = b),
            (_[8] = x),
            (_[9] = s))
          : (s = _[9]),
        _[10] !== T || _[11] !== b || _[12] !== x
          ? ((o =
              "full" === x
                ? (0, l.jsx)(d.A, {
                    id: "library.storageBanner.full.description",
                    defaultMessage: "Delete files or images to make room for new ones.",
                  })
                : (0, l.jsx)(d.A, {
                    id: "library.storageBanner.remaining",
                    defaultMessage: "You have {remaining} left for files and images.",
                    values: { remaining: (0, k.z)(b, T) },
                  })),
            (_[10] = T),
            (_[11] = b),
            (_[12] = x),
            (_[13] = o))
          : (o = _[13]),
        _[14] !== S || _[15] !== E
          ? ((c =
              S || E
                ? (0, l.jsxs)(l.Fragment, {
                    children: [
                      S
                        ? (0, l.jsx)(h.$, {
                            color: "outlineSurface",
                            size: "dialog",
                            onClick: S,
                            children: (0, l.jsx)(d.A, {
                              id: "library.storageBanner.manageStorage",
                              defaultMessage: "Manage storage",
                            }),
                          })
                        : null,
                      E
                        ? (0, l.jsx)(h.$, {
                            color: "upgrade",
                            size: "dialog",
                            onClick: E,
                            children: (0, l.jsx)(d.A, {
                              id: "library.storageBanner.upgrade",
                              defaultMessage: "Upgrade",
                            }),
                          })
                        : null,
                    ],
                  })
                : void 0),
            (_[14] = S),
            (_[15] = E),
            (_[16] = c))
          : (c = _[16]),
        _[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, l.jsx)(y.pgK, { className: "text-secondary" })), (_[17] = g))
          : (g = _[17]),
        _[18] !== R || _[19] !== A
          ? ((f = (0, l.jsx)(h.$, { color: "ghost", size: "iconCircle", onClick: A, "aria-label": R, children: g })),
            (_[18] = R),
            (_[19] = A),
            (_[20] = f))
          : (f = _[20]),
        _[21] !== R || _[22] !== f
          ? ((v = (0, l.jsx)(n.m, { content: R, children: f })), (_[21] = R), (_[22] = f), (_[23] = v))
          : (v = _[23]),
        _[24] !== s || _[25] !== o || _[26] !== c || _[27] !== v
          ? ((p = (0, l.jsx)(m.l, {
              variant: "announcement",
              role: "status",
              ariaLive: "polite",
              Icon: y.dGN,
              wrapCtas: !0,
              title: s,
              content: o,
              customCtas: c,
              trailingAction: v,
            })),
            (_[24] = s),
            (_[25] = o),
            (_[26] = c),
            (_[27] = v),
            (_[28] = p))
          : (p = _[28]),
        p
      )
    }
    let O = (0, a("H5Qk").YK)({
      full: { id: "library.storageMeter.full", defaultMessage: "Storage is full" },
      almostFull: { id: "library.storageMeter.almostFull", defaultMessage: "Storage is almost full" },
      healthy: { id: "library.storageMeter.healthy", defaultMessage: "Storage" },
    })
    function Y(e) {
      let t,
        a,
        s,
        i,
        o,
        c,
        g,
        f,
        v,
        p,
        _,
        x,
        b,
        I,
        A = (0, r.c)(35),
        { usage: j, state: E, onDismiss: T, onManage: N, onUpgrade: S } = e,
        R = (0, u.A)(),
        w = (j.used_bytes / j.allowed_bytes) * 100
      A[0] !== R
        ? ((t = R.formatMessage({ id: "library.storageMeter.dismiss", defaultMessage: "Dismiss storage warning" })),
          (A[0] = R),
          (A[1] = t))
        : (t = A[1])
      let L = t,
        M = O[E]
      ;(A[2] !== M
        ? ((a = (0, l.jsx)("div", {
            className: "text-sm font-medium text-default",
            children: (0, l.jsx)(d.A, { ...M }),
          })),
          (A[2] = M),
          (A[3] = a))
        : (a = A[3]),
        A[4] !== R || A[5] !== w
          ? ((s = R.formatNumber(w / 100, { style: "percent", maximumFractionDigits: 1 })),
            (A[4] = R),
            (A[5] = w),
            (A[6] = s))
          : (s = A[6]),
        A[7] !== s
          ? ((i = (0, l.jsx)("div", {
              className: "text-xs text-secondary",
              children: (0, l.jsx)(d.A, {
                id: "library.storageMeter.usedPercentage",
                defaultMessage: "{usedPercent} of available space used",
                values: { usedPercent: s },
              }),
            })),
            (A[7] = s),
            (A[8] = i))
          : (i = A[8]),
        A[9] !== a || A[10] !== i
          ? ((o = (0, l.jsxs)("div", { className: "min-w-0 grow basis-64", children: [a, i] })),
            (A[9] = a),
            (A[10] = i),
            (A[11] = o))
          : (o = A[11]),
        A[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, l.jsx)(d.A, { id: "library.storageBanner.manage", defaultMessage: "Manage" })), (A[12] = c))
          : (c = A[12]),
        A[13] !== N
          ? ((g = (0, l.jsx)(h.$, { color: "outlineSurface", size: "dialog", onClick: N, children: c })),
            (A[13] = N),
            (A[14] = g))
          : (g = A[14]),
        A[15] !== S
          ? ((f = S
              ? (0, l.jsxs)(h.$, {
                  color: "upgrade",
                  size: "dialog",
                  onClick: S,
                  children: [
                    (0, l.jsx)(y.ZgQ, {}),
                    (0, l.jsx)(d.A, { id: "library.storageBanner.upgrade", defaultMessage: "Upgrade" }),
                  ],
                })
              : null),
            (A[15] = S),
            (A[16] = f))
          : (f = A[16]),
        A[17] !== L || A[18] !== T
          ? ((v = T
              ? (0, l.jsx)(n.m, {
                  content: L,
                  children: (0, l.jsx)(h.$, {
                    color: "ghostActive",
                    size: "iconCircle",
                    onClick: T,
                    "aria-label": L,
                    children: (0, l.jsx)(y.pgK, {}),
                  }),
                })
              : null),
            (A[17] = L),
            (A[18] = T),
            (A[19] = v))
          : (v = A[19]),
        A[20] !== v || A[21] !== g || A[22] !== f
          ? ((p = (0, l.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [g, f, v] })),
            (A[20] = v),
            (A[21] = g),
            (A[22] = f),
            (A[23] = p))
          : (p = A[23]),
        A[24] !== p || A[25] !== o
          ? ((_ = (0, l.jsxs)("div", { className: "flex flex-wrap items-center gap-3", children: [o, p] })),
            (A[24] = p),
            (A[25] = o),
            (A[26] = _))
          : (_ = A[26]))
      let P = Math.min(100, Math.max(0, w))
      return (
        A[27] !== R
          ? ((x = R.formatMessage({ id: "library.storageMeter.progressLabel", defaultMessage: "Storage used" })),
            (A[27] = R),
            (A[28] = x))
          : (x = A[28]),
        A[29] !== P || A[30] !== x
          ? ((b = (0, l.jsx)("progress", {
              className:
                "h-1.5 w-full overflow-hidden rounded-full [&::-moz-progress-bar]:bg-neutral-solid [&::-ms-fill]:bg-neutral-solid [&::-webkit-progress-bar]:bg-text/10 [&::-webkit-progress-value]:bg-neutral-solid",
              max: 100,
              value: P,
              "aria-label": x,
            })),
            (A[29] = P),
            (A[30] = x),
            (A[31] = b))
          : (b = A[31]),
        A[32] !== _ || A[33] !== b
          ? ((I = (0, l.jsx)(m.l, {
              variant: "settings",
              layout: "vertical",
              content: (0, l.jsxs)("div", { className: "flex flex-col gap-3 select-none", children: [_, b] }),
            })),
            (A[32] = _),
            (A[33] = b),
            (A[34] = I))
          : (I = A[34]),
        I
      )
    }
    let G = (0, j.m3)("library-storage-full-banner-dismissed-at", null),
      H = (0, j.m3)("library-storage-almost-full-banner-dismissed-at", null)
    function B(e) {
      let t,
        a = (0, r.c)(5),
        { isVisible: s, flatSpace: n } = e,
        o = void 0 === s || s,
        u = void 0 !== n && n,
        d = (0, i._U)(A.JW, "2767344663"),
        c = (0, i._U)(A.JW, "4231797315")
      return (
        a[0] !== u || a[1] !== o || a[2] !== d || a[3] !== c
          ? ((t = d && c ? (0, l.jsx)(V, { isVisible: o, flatSpace: u }) : null),
            (a[0] = u),
            (a[1] = o),
            (a[2] = d),
            (a[3] = c),
            (a[4] = t))
          : (t = a[4]),
        t
      )
    }
    function V(e) {
      let t,
        a,
        n,
        u,
        d,
        m,
        h,
        y,
        x,
        j,
        N,
        S,
        P,
        C,
        U,
        k,
        O,
        B,
        V,
        q,
        z,
        $ = (0, r.c)(94),
        { isVisible: K, flatSpace: W } = e,
        J = (0, i.gh)(I.u),
        { pathname: Z } = (0, i.Ul)(g.gM),
        X = (0, c.Zp)(),
        ee = (0, _.j)(),
        et = (0, f.As)(),
        ea = (0, i.Ul)(A.M9),
        el = (0, i.Ul)(A.RS),
        er = (0, i.Ul)(L),
        es = (0, i.Ul)(F),
        en = es.variant,
        { data: ei } = (0, i.Ul)(T.a),
        eo = (0, i.Ul)(G),
        eu = (0, i.Ul)(H),
        [ed, ec] = (0, o.useState)(Date.now),
        eg = (0, o.useRef)(null)
      $[0] !== ei
        ? ((t = null),
          null != ei &&
            (ei.is_over_limit || ei.remaining_bytes <= 0
              ? (t = "full")
              : ei.allowed_bytes > 0 && ei.remaining_bytes / ei.allowed_bytes <= 0.1 && (t = "almostFull")),
          ($[0] = ei),
          ($[1] = t))
        : (t = $[1])
      let ef = "full" === t ? eo : eu,
        em = null != ef && ed < ef + 6048e5 ? null : t
      $[2] !== et || $[3] !== er || $[4] !== ei
        ? ((a =
            er &&
            null != ei &&
            !et.isLoading &&
            "chatgpt" === et.authMethod &&
            null != et.userId &&
            null != et.accountId &&
            Number.isFinite(ei.allowed_bytes) &&
            ei.allowed_bytes > 0 &&
            Number.isFinite(ei.used_bytes) &&
            ei.used_bytes >= 0 &&
            Number.isFinite(ei.remaining_bytes) &&
            (0, R.E)(ei.plan_type, "free", "free_workspace", "go", "plus")),
          ($[2] = et),
          ($[3] = er),
          ($[4] = ei),
          ($[5] = a))
        : (a = $[5])
      let eh = a
      $[6] !== eh || $[7] !== ea || $[8] !== ei || $[9] !== em
        ? ((n =
            null != ei &&
            (null != em || eh) &&
            ("free" === ei.limit_tier
              ? "free" === ei.plan_type || "free_workspace" === ei.plan_type
              : "go" === ei.limit_tier || "plus" === ei.limit_tier || "prolite" === ei.limit_tier) &&
            null != ea &&
            (0, v.ku)(ea, "library_storage_limit_banner")),
          ($[6] = eh),
          ($[7] = ea),
          ($[8] = ei),
          ($[9] = em),
          ($[10] = n))
        : (n = $[10])
      let ey = n,
        ev = eh && ey,
        ep = ev && "persistent_meter" === en,
        e_ = ev && "near_capacity_meter" === en
      if (
        ($[11] !== K || $[12] !== ev || $[13] !== J || $[14] !== el
          ? ((u = () => {
              ev &&
                K &&
                !el &&
                (function (e) {
                  let t = e.get(A.M9),
                    { identity: a } = e.get(F)
                  null != t &&
                    null != a &&
                    (t.getLayer(w, { disableExposureLog: !1 }).get("variant", "control"), e.set(M, a))
                })(J)
            }),
            ($[11] = K),
            ($[12] = ev),
            ($[13] = J),
            ($[14] = el),
            ($[15] = u))
          : (u = $[15]),
        $[16] !== et.accountId ||
        $[17] !== et.userId ||
        $[18] !== K ||
        $[19] !== es ||
        $[20] !== ev ||
        $[21] !== J ||
        $[22] !== el
          ? ((d = [J, es, et.accountId, et.userId, K, ev, el]),
            ($[16] = et.accountId),
            ($[17] = et.userId),
            ($[18] = K),
            ($[19] = es),
            ($[20] = ev),
            ($[21] = J),
            ($[22] = el),
            ($[23] = d))
          : (d = $[23]),
        (0, o.useEffect)(u, d),
        $[24] !== ef
          ? ((m = () => {
              if (null == ef) return
              let e = setTimeout(() => ec(Date.now()), Math.max(0, ef + 6048e5 - Date.now()))
              return () => clearTimeout(e)
            }),
            (h = [ef]),
            ($[24] = ef),
            ($[25] = m),
            ($[26] = h))
          : ((m = $[25]), (h = $[26])),
        (0, o.useEffect)(m, h),
        $[27] !== eo || $[28] !== J || $[29] !== t || $[30] !== ei
          ? ((y = () => {
              null != ei && "full" !== t && null != eo && J.set(G, null)
            }),
            ($[27] = eo),
            ($[28] = J),
            ($[29] = t),
            ($[30] = ei),
            ($[31] = y))
          : (y = $[31]),
        $[32] !== eo || $[33] !== J || $[34] !== t || $[35] !== ei
          ? ((x = [J, ei, t, eo]), ($[32] = eo), ($[33] = J), ($[34] = t), ($[35] = ei), ($[36] = x))
          : (x = $[36]),
        (0, o.useEffect)(y, x),
        $[37] !== J || $[38] !== ei || $[39] !== em
          ? ((N = () => {
              null == em
                ? (eg.current = null)
                : null != ei &&
                  eg.current !== em &&
                  ((eg.current = em),
                  (0, b.yy)(J, s.ix, { ...(0, E.e)(ei), surface: "library", source: "library_banner" }))
            }),
            (j = [J, ei, em]),
            ($[37] = J),
            ($[38] = ei),
            ($[39] = em),
            ($[40] = j),
            ($[41] = N))
          : ((j = $[40]), (N = $[41])),
        (0, o.useEffect)(N, j),
        null == ei || (null == em && !ep))
      )
        return null
      ;($[42] !== ei ? ((S = (0, E.e)(ei)), ($[42] = ei), ($[43] = S)) : (S = $[43]),
        $[44] !== S
          ? ((P = { ...S, surface: "library", source: "library_banner" }), ($[44] = S), ($[45] = P))
          : (P = $[45]))
      let ex = P
      $[46] !== J || $[47] !== t
        ? ((C = () => {
            let e = Date.now()
            ;(J.set("full" === t ? G : H, e), ec(e))
          }),
          ($[46] = J),
          ($[47] = t),
          ($[48] = C))
        : (C = $[48])
      let eb = C
      $[49] !== ex || $[50] !== X || $[51] !== J || $[52] !== em
        ? ((U = (e) => {
            ;(null != em && (0, b.yy)(J, s.jt, { ...ex, cta: "CHATGPT_FILE_LIBRARY_STORAGE_CTA_MANAGE_STORAGE" }),
              (0, b.yy)(J, s.Rf, ex),
              X(e))
          }),
          ($[49] = ex),
          ($[50] = X),
          ($[51] = J),
          ($[52] = em),
          ($[53] = U))
        : (U = $[53])
      let eI = U
      $[54] !== eI ? ((k = () => eI("/settings/storage")), ($[54] = eI), ($[55] = k)) : (k = $[55])
      let eA = k
      $[56] !== ey || $[57] !== ex || $[58] !== ee || $[59] !== J || $[60] !== ei || $[61] !== em
        ? ((O = ey
            ? () => {
                ;(null != em &&
                  (0, b.yy)(J, s.jt, {
                    ...ex,
                    cta: "CHATGPT_FILE_LIBRARY_STORAGE_CTA_UPGRADE",
                    openModalLocation: "library_storage_limit_banner",
                  }),
                  ee({
                    currentPlan: (0, p.m6)(ei.plan_type)?.pricePlan ?? null,
                    source: "library_storage_banner",
                    chatGptContext: { openModalLocation: "library_storage_limit_banner" },
                  }))
              }
            : void 0),
          ($[56] = ey),
          ($[57] = ex),
          ($[58] = ee),
          ($[59] = J),
          ($[60] = ei),
          ($[61] = em),
          ($[62] = O))
        : (O = $[62])
      let ej = O,
        eE = null != em && !e_
      $[63] !== eb ||
      $[64] !== eA ||
      $[65] !== ej ||
      $[66] !== e_ ||
      $[67] !== ep ||
      $[68] !== t ||
      $[69] !== ei ||
      $[70] !== em
        ? ((B =
            ep || (e_ && null != em)
              ? (0, l.jsx)(Y, {
                  usage: ei,
                  state: t ?? "healthy",
                  onDismiss: ep ? void 0 : eb,
                  onManage: eA,
                  onUpgrade: ej,
                })
              : null),
          ($[63] = eb),
          ($[64] = eA),
          ($[65] = ej),
          ($[66] = e_),
          ($[67] = ep),
          ($[68] = t),
          ($[69] = ei),
          ($[70] = em),
          ($[71] = B))
        : (B = $[71])
      let eT = B
      if (W) {
        let e, t
        return (
          $[72] !== eI || $[73] !== eb || $[74] !== ej || $[75] !== eE || $[76] !== ei || $[77] !== em
            ? ((e = eE
                ? (0, l.jsx)(D, {
                    state: em,
                    remainingBytes: ei.remaining_bytes,
                    allowedBytes: ei.allowed_bytes,
                    onDismiss: eb,
                    manageStorage: eI,
                    onUpgrade: ej,
                  })
                : null),
              ($[72] = eI),
              ($[73] = eb),
              ($[74] = ej),
              ($[75] = eE),
              ($[76] = ei),
              ($[77] = em),
              ($[78] = e))
            : (e = $[78]),
          $[79] !== eT || $[80] !== e
            ? ((t = (0, l.jsxs)("div", { className: "flex shrink-0 flex-col gap-3 pb-panel", children: [eT, e] })),
              ($[79] = eT),
              ($[80] = e),
              ($[81] = t))
            : (t = $[81]),
          t
        )
      }
      return (
        $[82] !== eT
          ? ((V = null != eT ? (0, l.jsx)("div", { className: "px-12 pt-panel", children: eT }) : null),
            ($[82] = eT),
            ($[83] = V))
          : (V = $[83]),
        $[84] !== eb || $[85] !== eA || $[86] !== ej || $[87] !== Z || $[88] !== eE || $[89] !== em
          ? ((q = eE
              ? (0, l.jsx)(Q, {
                  basePath: Z?.startsWith("/library") ? "/library" : "/space",
                  state: em,
                  onDismiss: eb,
                  onManage: eA,
                  onUpgrade: ej,
                })
              : null),
            ($[84] = eb),
            ($[85] = eA),
            ($[86] = ej),
            ($[87] = Z),
            ($[88] = eE),
            ($[89] = em),
            ($[90] = q))
          : (q = $[90]),
        $[91] !== V || $[92] !== q
          ? ((z = (0, l.jsxs)(l.Fragment, { children: [V, q] })), ($[91] = V), ($[92] = q), ($[93] = z))
          : (z = $[93]),
        z
      )
    }
    function Q(e) {
      let t,
        a,
        s,
        i,
        o,
        c,
        g,
        f,
        v,
        p = (0, r.c)(24),
        { basePath: _, state: b, onDismiss: I, onManage: A, onUpgrade: j } = e,
        E = (0, x.mz)(_ ?? "/space"),
        T = (0, u.A)()
      p[0] !== T || p[1] !== E
        ? ((t = E
            ? T.formatMessage({
                id: "library.storageBanner.dismiss.storage.space",
                defaultMessage: "Dismiss storage warning",
              })
            : T.formatMessage({
                id: "library.storageBanner.dismiss.storage.library",
                defaultMessage: "Dismiss Storage warning",
              })),
          (p[0] = T),
          (p[1] = E),
          (p[2] = t))
        : (t = p[2])
      let N = t
      if ("full" === b && j) {
        let e
        ;(p[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)(d.A, {
              id: "library.storageBanner.full.upgrade.storage",
              defaultMessage:
                "<emphasis>Your storage is full.</emphasis> New files can't be added until you free up space or upgrade for more storage.",
              values: { emphasis: K },
            })),
            (p[3] = e))
          : (e = p[3]),
          (a = e))
      } else if ("full" === b) {
        let e
        ;(p[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)(d.A, {
              id: "library.storageBanner.full.manage.storage",
              defaultMessage: "<emphasis>Your storage is full.</emphasis> Free up space to keep adding files.",
              values: { emphasis: $ },
            })),
            (p[4] = e))
          : (e = p[4]),
          (a = e))
      } else if (j) {
        let e
        ;(p[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)(d.A, {
              id: "library.storageBanner.almostFull.upgrade.storage",
              defaultMessage:
                "<emphasis>Your storage is almost full.</emphasis> Manage your storage space or upgrade for more.",
              values: { emphasis: z },
            })),
            (p[5] = e))
          : (e = p[5]),
          (a = e))
      } else {
        let e
        ;(p[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)(d.A, {
              id: "library.storageBanner.almostFull.manage.storage",
              defaultMessage: "<emphasis>Your storage is almost full.</emphasis> Manage your storage space.",
              values: { emphasis: q },
            })),
            (p[6] = e))
          : (e = p[6]),
          (a = e))
      }
      return (
        p[7] === Symbol.for("react.memo_cache_sentinel") ? ((s = (0, l.jsx)(y.zOs, {})), (p[7] = s)) : (s = p[7]),
        p[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, l.jsx)(d.A, { id: "library.storageBanner.manage", defaultMessage: "Manage" })), (p[8] = i))
          : (i = p[8]),
        p[9] !== j
          ? ((o = j ? (0, l.jsx)(d.A, { id: "library.storageBanner.upgrade", defaultMessage: "Upgrade" }) : void 0),
            (p[9] = j),
            (p[10] = o))
          : (o = p[10]),
        p[11] === Symbol.for("react.memo_cache_sentinel") ? ((c = (0, l.jsx)(y.pgK, {})), (p[11] = c)) : (c = p[11]),
        p[12] !== N || p[13] !== I
          ? ((g = (0, l.jsx)(h.$, {
              color: "ghostActive",
              size: "iconCircle",
              onClick: I,
              "aria-label": N,
              children: c,
            })),
            (p[12] = N),
            (p[13] = I),
            (p[14] = g))
          : (g = p[14]),
        p[15] !== N || p[16] !== g
          ? ((f = (0, l.jsx)(n.m, { content: N, children: g })), (p[15] = N), (p[16] = g), (p[17] = f))
          : (f = p[17]),
        p[18] !== a || p[19] !== A || p[20] !== j || p[21] !== o || p[22] !== f
          ? ((v = (0, l.jsx)(m.l, {
              variant: "pageNotice",
              icon: s,
              content: a,
              primaryCtaText: i,
              primaryCtaColor: "outlineSurface",
              onPrimaryCtaClick: A,
              secondaryCtaText: o,
              secondaryCtaColor: "upgrade",
              onSecondaryCtaClick: j,
              trailingAction: f,
            })),
            (p[18] = a),
            (p[19] = A),
            (p[20] = j),
            (p[21] = o),
            (p[22] = f),
            (p[23] = v))
          : (v = p[23]),
        v
      )
    }
    function q(e) {
      return (0, l.jsx)("strong", { className: "font-medium", children: e })
    }
    function z(e) {
      return (0, l.jsx)("strong", { className: "font-medium", children: e })
    }
    function $(e) {
      return (0, l.jsx)("strong", { className: "font-medium", children: e })
    }
    function K(e) {
      return (0, l.jsx)("strong", { className: "font-medium", children: e })
    }
  },
  pzCo(e, t, a) {
    let l,
      r = new Map(),
      s = new WeakMap(),
      n = !1
    function i() {
      for (let [e, t] of r) if (!s.has(t)) return e
    }
    function o() {
      if (null != l || "hidden" === document.visibilityState || null == i()) return
      let e = requestAnimationFrame(() => {
        if (l !== e || ((l = void 0), "hidden" === document.visibilityState)) return
        let t = i()
        ;(null != t && (r.delete(t), t()), o(), d())
      })
      l = e
    }
    function u() {
      if ("hidden" === document.visibilityState) {
        null != l && (cancelAnimationFrame(l), (l = void 0))
        return
      }
      o()
    }
    function d() {
      !(r.size > 0) &&
        (null != l && (cancelAnimationFrame(l), (l = void 0)),
        n && (document.removeEventListener("visibilitychange", u), (n = !1)))
    }
    a.d(
      t,
      {},
      {
        $: function (e, t) {
          return (
            r.set(t, e.node),
            n || (document.addEventListener("visibilitychange", u), (n = !0)),
            o(),
            () => {
              ;(r.delete(t), d())
            }
          )
        },
        S: function (e) {
          let t = e.node
          return (
            s.set(t, (s.get(t) ?? 0) + 1),
            null != l && null == i() && (cancelAnimationFrame(l), (l = void 0)),
            () => {
              let e = s.get(t) ?? 0
              e > 1 ? s.set(t, e - 1) : (s.delete(t), o())
            }
          )
        },
      },
    )
  },
  sg90(e, t, a) {
    var l = a("fo2r"),
      r = a("jU86"),
      s = a("e1xH")
    let n = (0, l.un)(r.Qy, ({ get: e, scope: t }) => {
      if (!t.value.deleted || e(r.nt) || t.value.search.trim() || t.value.categories.length || t.value.sources.length)
        return !1
      let a = e(s.GU)
      if ("enabled" !== a) return "disabled" === a && e(r.YV)
      if (e(r.RK)) return !1
      let l = e(r.i3)
      return !l.isPending && !l.isFetching && !l.isError && !l.hasNextPage && e(r.PP)?.length === 0
    })
    a.d(t, {}, { Q: n })
  },
  yA5D(e, t, a) {
    var l = a("fo2r"),
      r = a("tSEg")
    let s = (0, l.vP)(r.GD, () => new Set()),
      n = (0, l.un)(r.GD, ({ get: e }) => e(s).size > 0)
    a.d(t, {}, { K: s, a: n })
  },
  nTbM(e, t, a) {
    var l = a("alUj"),
      r = a("niyd"),
      s = a("fo2r"),
      n = a("AApV"),
      i = a("tSEg"),
      o = a("yA5D")
    let u = (0, n.createContext)(void 0)
    a.d(
      t,
      {},
      {
        F: function (e) {
          let t,
            a = (0, r.c)(3),
            { children: n, isActive: o } = e,
            d = (0, s.gh)(i.GD),
            c = !!o && d
          return (
            a[0] !== n || a[1] !== c
              ? ((t = (0, l.jsx)(u, { value: c, children: n })), (a[0] = n), (a[1] = c), (a[2] = t))
              : (t = a[2]),
            t
          )
        },
        o: function (e) {
          let t,
            a,
            s,
            i,
            d = (0, r.c)(8),
            { children: c } = e,
            g = (0, n.useContext)(u)
          ;(d[0] !== g
            ? ((t = () => {
                if (!g) return
                let e = Symbol()
                return (
                  g.set(o.K, (t) => new Set([...t, e])),
                  () => {
                    g.set(o.K, (t) => {
                      if (!t.has(e)) return t
                      let a = new Set(t)
                      return (a.delete(e), a)
                    })
                  }
                )
              }),
              (a = [g]),
              (d[0] = g),
              (d[1] = t),
              (d[2] = a))
            : ((t = d[1]), (a = d[2])),
            (0, n.useLayoutEffect)(t, a))
          let f = !1 !== g
          return (
            d[3] !== c || d[4] !== f ? ((s = c(f)), (d[3] = c), (d[4] = f), (d[5] = s)) : (s = d[5]),
            d[6] !== s ? ((i = (0, l.jsx)(l.Fragment, { children: s })), (d[6] = s), (d[7] = i)) : (i = d[7]),
            i
          )
        },
      },
    )
  },
  ARVD(e, t, a) {
    a.d(
      t,
      {},
      {
        z: function (e, t) {
          if (!Number.isFinite(e) || e <= 0)
            return t.formatNumber(0, { style: "unit", unit: "byte", unitDisplay: "long" })
          if (e < 1024) return t.formatNumber(e, { style: "unit", unit: "byte", unitDisplay: "long" })
          let a = ["kilobyte", "megabyte", "gigabyte", "terabyte"],
            l = e / 1024,
            r = 0
          for (; l >= 1024 && r < a.length - 1;) ((l /= 1024), (r += 1))
          return t.formatNumber(l, { maximumFractionDigits: 1, style: "unit", unit: a[r], unitDisplay: "short" })
        },
      },
    )
  },
  ddyq(e, t, a) {
    var l = a("gUEK")
    a.d(
      t,
      {},
      {
        t: function (e) {
          return (t, a) =>
            a.replace(
              /translate([XY])\((-?[\d.]+(?:e[+-]?\d+)?)px\)/g,
              (t, a, r) => `translate${a}(${(0, l.K)(Number(r), e)}px)`,
            )
        },
      },
    )
  },
  TtsH(e, t, a) {
    let l = (0, a("xvF4").a)({
      name: "arrow-down-md-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 4.141846, y: 3.475098, width: 7.716309, height: 8.945801 },
        visualBounds: { x: 4.141846, y: 3.475098, width: 7.716309, height: 8.945801 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 4.141846, y: 3.475098, width: 7.716309, height: 8.945801 },
        center: { x: 8.000001, y: 7.947999 },
        insets: { top: 3.475098, right: 4.141845, bottom: 3.579101, left: 4.141846 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8.000001, y: 7.947999 }, foreground: { x: 8.000001, y: 7.947999 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8 3.475c0.2875 0 0.525 0.2375 0.525 0.525v6.725l2.4375-2.425c0.2-0.2125 0.5375-0.2125 0.7375 0 0.2125 0.2 0.2125 0.5375 0 0.7375l-3.15 3.1625c-0.3 0.3-0.8 0.3-1.1 0l-3.15-3.1625c-0.2125-0.2-0.2125-0.5375 0-0.7375 0.2-0.2125 0.5375-0.2125 0.7375 0l2.4375 2.4375v-6.7375c0-0.2875 0.2375-0.525 0.525-0.525z" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { I: l })
  },
  ZW8g(e, t, a) {
    let l = (0, a("xvF4").a)({
      name: "gauge-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.001709, y: 1.834961, width: 17.999023, height: 15.352051 },
        visualBounds: { x: 1.001709, y: 1.834961, width: 17.999023, height: 15.352051 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.001709, y: 1.834961, width: 17.999023, height: 15.352051 },
        center: { x: 10.001221, y: 9.510987 },
        insets: { top: 1.834961, right: 0.999268, bottom: 2.812988, left: 1.001709 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 10.001221, y: 9.510987 },
          foreground: { x: 10.001221, y: 9.510987 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10 1.82813c0.9375 0 1.85938 0.15625 2.71875 0.42187 0.34375 0.10938 0.53125 0.48438 0.42188 0.82813-0.10938 0.35937-0.48438 0.54687-0.82813 0.4375-0.73437-0.23438-1.5-0.34375-2.3125-0.34375-4.23437 0-7.67187 3.42187-7.67187 7.65625 0 2.03125 0.78125 3.875 2.0625 5.23437 0.25 0.28125 0.23437 0.6875-0.03125 0.9375-0.26563 0.26563-0.6875 0.25-0.9375-0.03125-1.5-1.59375-2.42188-3.76562-2.42188-6.14062 0-4.96875 4.03125-9 9-9z" fill="currentColor"/> <path d="M17.78125 7.75c0.34375-0.10937 0.71875 0.09375 0.82813 0.4375 0.25 0.84375 0.39062 1.73438 0.39062 2.64063 0 2.375-0.92187 4.54687-2.42187 6.15625-0.25 0.26562-0.67188 0.28125-0.9375 0.01562-0.26563-0.25-0.28125-0.65625-0.03125-0.9375 1.28125-1.35937 2.0625-3.20312 2.0625-5.23437 0-0.78125-0.125-1.53125-0.34375-2.25-0.09375-0.34375 0.09375-0.71875 0.45312-0.82813z" fill="currentColor"/> <path d="M14.82813 5.09375c0.26562-0.25 0.67187-0.25 0.9375 0 0.26562 0.26563 0.26562 0.6875 0 0.9375l-3.53125 3.54688c0.20312 0.375 0.32812 0.79687 0.32812 1.25 0 1.42187-1.14062 2.5625-2.5625 2.5625-1.40625 0-2.5625-1.14063-2.5625-2.5625 0-1.40625 1.15625-2.54688 2.5625-2.54688 0.46875 0 0.92188 0.125 1.29688 0.34375l3.53125-3.53125zM10 9.60938c-0.67187 0-1.23437 0.54687-1.23437 1.21875 0 0.6875 0.5625 1.23437 1.23437 1.23437 0.6875 0 1.23438-0.54687 1.23438-1.23437 0-0.67188-0.54688-1.21875-1.23438-1.21875z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { i: l })
  },
}
//# sourceMappingURL=16841.2705c4f154.js.map
