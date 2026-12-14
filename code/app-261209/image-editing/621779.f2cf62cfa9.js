export const __rspack_esm_ids = [621779]
export const __webpack_modules__ = {
  EGAi(e, t, i) {
    i.d(t, { ImagesDiscover: () => k })
    var n = i("alUj"),
      r = i("niyd")
    let l = { $type: "protobuf_analytics_events.v1.ImagegenFeedAction" }
    var s = i("fo2r"),
      a = i("AApV"),
      o = i("yGJW"),
      d = i("OWtl"),
      c = i("GEsy"),
      u = i("HVBu"),
      E = i.n(u)
    let m = {
        closed: "IMAGEGEN_FEED_ITEM_DETAIL_VIEW_EXIT_REASON_CLOSED",
        remix: "IMAGEGEN_FEED_ITEM_DETAIL_VIEW_EXIT_REASON_REMIX",
        use_style: "IMAGEGEN_FEED_ITEM_DETAIL_VIEW_EXIT_REASON_USE_STYLE",
      },
      _ = {
        edit: "IMAGEGEN_FEED_ACTION_TARGET_EDIT_THIS_IMAGE",
        use_style: "IMAGEGEN_FEED_ACTION_TARGET_CREATE_IN_THIS_STYLE",
        use_photo: "IMAGEGEN_FEED_ACTION_TARGET_USE_PHOTO",
      }
    function g(e, t) {
      ;(0, o.yy)(e, l, { ...t, kind: "IMAGEGEN_FEED_ACTION_KIND_LIKE" })
    }
    function f(e, t, i, n) {
      let r,
        l = !1
      function s(a = !1) {
        let o = l && t() && !a
        if (o && null == r) ((r = performance.now()), n?.())
        else if (!o && null != r) {
          let t = performance.now() - r
          ;((r = void 0), t > 0 && i(t, "hidden" === e.ownerDocument.visibilityState, a))
        }
      }
      let a = I(e, (e) => {
        ;((l = e), s())
      })
      return {
        refresh: () => s(),
        dispose: () => {
          ;(s(!0), a())
        },
      }
    }
    function I(e, t) {
      let i,
        n = e.ownerDocument
      function r(l = !1) {
        let s =
          !l &&
          "visible" === n.visibilityState &&
          e.isConnected &&
          null == e.closest('[hidden], [inert], [aria-hidden="true"]') &&
          e.checkVisibility?.({ visibilityProperty: !0 }) !== !1
        s !== i && ((i = s), t(s))
      }
      let l = () => r(),
        s = () => r(!0),
        a = new MutationObserver(l)
      for (let t = e; null != t; t = t.parentElement)
        a.observe(t, { attributes: !0, attributeFilter: ["hidden", "inert", "aria-hidden", "style"] })
      return (
        n.addEventListener("visibilitychange", l),
        n.defaultView?.addEventListener("pagehide", s),
        n.defaultView?.addEventListener("pageshow", l),
        l(),
        () => {
          ;(a.disconnect(),
            n.removeEventListener("visibilitychange", l),
            n.defaultView?.removeEventListener("pagehide", s),
            n.defaultView?.removeEventListener("pageshow", l))
        }
      )
    }
    var y = i("GwJg"),
      v = i("on57"),
      h = i("Uokk"),
      A = i("VsZQ"),
      p = i("ygO2"),
      x = i("bVeK"),
      N = i("wZQ4"),
      b = i("FrrB"),
      T = i("Ouzf"),
      M = i("uBVS"),
      G = i("rYZV"),
      D = i("CdBx"),
      S = i("nAzY"),
      j = i("z58d")
    function L(e) {
      let t,
        i,
        l,
        s,
        o,
        d,
        c,
        u,
        E,
        m,
        _ = (0, r.c)(57),
        {
          Masonry: g,
          favorites: f,
          containerRef: I,
          hidden: y,
          hiddenImageIds: v,
          previewOpen: A,
          searching: x,
          items: M,
          isPending: G,
          isError: D,
          onRetry: S,
          hasNextPage: L,
          isFetchingNextPage: F,
          isFetchNextPageError: k,
          onLoadNextPage: R,
          onAttach: P,
          onLike: V,
          onSelect: K,
          promptGroups: W,
          disabled: U,
          trackImpressions: Y,
          onBeforeSelectPrompt: H,
          onAttachPrompt: X,
          onSelectPrompt: q,
          templateCatalogPending: z,
          onRetryTemplateCatalog: B,
        } = e,
        Q = void 0 !== y && y,
        $ = void 0 !== x && x,
        J = void 0 !== U && U,
        [Z] = (0, a.useState)(G),
        ee = !Q && !(void 0 !== A && A)
      if (
        _[0] !== Z ||
        _[1] !== J ||
        _[2] !== f ||
        _[3] !== Q ||
        _[4] !== v ||
        _[5] !== M ||
        _[6] !== P ||
        _[7] !== X ||
        _[8] !== H ||
        _[9] !== V ||
        _[10] !== K ||
        _[11] !== q ||
        _[12] !== W ||
        _[13] !== Y
      ) {
        let e = M?.flatMap((e, t) => {
          if ("template_entry" === e.item_type) {
            let i = W?.find(
              (t) => (null == t.kind || "prompt_collection" === t.kind) && t.items?.some((t) => t.id === e.id),
            )
            if (null == i) return [null]
            let r = "image_card" === i.presentation || "portrait" === i.presentation
            return [
              {
                id: `template_entry:${e.id}`,
                content: (0, n.jsx)(T.z, {
                  disabled: J,
                  item: e,
                  group: i,
                  loadingPlaceholder: "static",
                  showHoverTitle: r,
                  preserveAspectRatio: r,
                  masonryCropIndex: r ? t : void 0,
                  visible: !Q,
                  surface: "images",
                  trackImpressions: Y,
                  onBeforeSelect: H,
                  onAttach: null == X ? void 0 : (t) => X(e, t),
                  onSelect: (t) => q(e, i, t),
                }),
              },
            ]
          }
          return v?.has(e.id)
            ? []
            : [
                {
                  id: `index_entry:${e.id}`,
                  content: (0, n.jsx)(C, {
                    animateThumbnail: Z,
                    disabled: J,
                    item: e,
                    index: t,
                    favorites: f,
                    onAttach: null == P ? void 0 : () => P(e),
                    onLike: null == V ? void 0 : () => V(e, t),
                    onSelect: (i) => K?.(e, i, t),
                  }),
                },
              ]
        })
        ;((t = e?.some(w) ?? !1),
          (i = e?.filter(O)),
          (_[0] = Z),
          (_[1] = J),
          (_[2] = f),
          (_[3] = Q),
          (_[4] = v),
          (_[5] = M),
          (_[6] = P),
          (_[7] = X),
          (_[8] = H),
          (_[9] = V),
          (_[10] = K),
          (_[11] = q),
          (_[12] = W),
          (_[13] = Y),
          (_[14] = t),
          (_[15] = i))
      } else ((t = _[14]), (i = _[15]))
      let et = i,
        ei = t && z,
        en = t && !z
      return (
        _[16] === Symbol.for("react.memo_cache_sentinel") ? ((l = null), (_[16] = l)) : (l = _[16]),
        _[17] !== g || _[18] !== G || _[19] !== ei
          ? ((s = G || ei ? (0, n.jsx)(j.F, { Masonry: g }) : null),
            (_[17] = g),
            (_[18] = G),
            (_[19] = ei),
            (_[20] = s))
          : (s = _[20]),
        _[21] !== B || _[22] !== en
          ? ((o = en
              ? (0, n.jsxs)("div", {
                  role: "alert",
                  className: "flex flex-wrap items-center gap-2 text-sm text-secondary",
                  children: [
                    (0, n.jsx)(h.A, {
                      id: "images.catalog.loadError",
                      defaultMessage: "Some image prompts couldn't be loaded",
                    }),
                    (0, n.jsx)(p.$, {
                      color: "secondary",
                      onClick: B,
                      children: (0, n.jsx)(h.A, { id: "images.catalog.retry", defaultMessage: "Retry" }),
                    }),
                  ],
                })
              : null),
            (_[21] = B),
            (_[22] = en),
            (_[23] = o))
          : (o = _[23]),
        _[24] !== D || _[25] !== k || _[26] !== S
          ? ((d =
              D && !k
                ? (0, n.jsxs)("div", {
                    role: "alert",
                    className: "flex flex-wrap items-center gap-2 text-sm text-secondary",
                    children: [
                      (0, n.jsx)(h.A, { id: "images.discover.loadError", defaultMessage: "Images couldn't be loaded" }),
                      (0, n.jsx)(p.$, {
                        color: "secondary",
                        onClick: S,
                        children: (0, n.jsx)(h.A, { id: "images.discover.retry", defaultMessage: "Retry" }),
                      }),
                    ],
                  })
                : null),
            (_[24] = D),
            (_[25] = k),
            (_[26] = S),
            (_[27] = d))
          : (d = _[27]),
        _[28] !== L ||
        _[29] !== D ||
        _[30] !== F ||
        _[31] !== G ||
        _[32] !== ei ||
        _[33] !== $ ||
        _[34] !== en ||
        _[35] !== et?.length
          ? ((c =
              et?.length !== 0 || G || ei || en || D || L || F
                ? null
                : (0, n.jsx)(b.A, {
                    title: $
                      ? (0, n.jsx)(h.A, { id: "images.discover.searchEmpty", defaultMessage: "No matching images" })
                      : (0, n.jsx)(h.A, {
                          id: "images.discover.empty",
                          defaultMessage: "More inspiration is on the way",
                        }),
                    description: $
                      ? (0, n.jsx)(h.A, {
                          id: "images.discover.searchEmptyDescription",
                          defaultMessage: "Try another keyword",
                        })
                      : (0, n.jsx)(h.A, {
                          id: "images.discover.emptyDescription",
                          defaultMessage: "Check back soon or create an image from your own idea",
                        }),
                  })),
            (_[28] = L),
            (_[29] = D),
            (_[30] = F),
            (_[31] = G),
            (_[32] = ei),
            (_[33] = $),
            (_[34] = en),
            (_[35] = et?.length),
            (_[36] = c))
          : (c = _[36]),
        _[37] !== g || _[38] !== et
          ? ((u = null != et && et.length > 0 ? (0, n.jsx)(g, { items: et }) : null),
            (_[37] = g),
            (_[38] = et),
            (_[39] = u))
          : (u = _[39]),
        _[40] !== L || _[41] !== D || _[42] !== k || _[43] !== F || _[44] !== G || _[45] !== R || _[46] !== ee
          ? ((E = k
              ? (0, n.jsxs)("div", {
                  className: "flex flex-col items-center gap-3",
                  children: [
                    (0, n.jsx)("div", {
                      role: "alert",
                      className: "text-sm text-secondary",
                      children: (0, n.jsx)(h.A, {
                        id: "images.discover.loadMoreError",
                        defaultMessage: "More images couldn't be loaded",
                      }),
                    }),
                    (0, n.jsx)(p.$, {
                      color: "secondary",
                      loading: F,
                      onClick: R,
                      children: (0, n.jsx)(h.A, { id: "images.discover.retryMore", defaultMessage: "Retry" }),
                    }),
                  ],
                })
              : (0, n.jsx)(N.D, { hasNextPage: ee && L && !G && !D, isFetchingNextPage: ee && F, onLoadNextPage: R })),
            (_[40] = L),
            (_[41] = D),
            (_[42] = k),
            (_[43] = F),
            (_[44] = G),
            (_[45] = R),
            (_[46] = ee),
            (_[47] = E))
          : (E = _[47]),
        _[48] !== I ||
        _[49] !== G ||
        _[50] !== c ||
        _[51] !== u ||
        _[52] !== E ||
        _[53] !== s ||
        _[54] !== o ||
        _[55] !== d
          ? ((m = (0, n.jsxs)("div", {
              ref: I,
              className: "flex min-w-0 flex-col gap-8",
              "aria-busy": G,
              children: [l, s, o, d, c, u, E],
            })),
            (_[48] = I),
            (_[49] = G),
            (_[50] = c),
            (_[51] = u),
            (_[52] = E),
            (_[53] = s),
            (_[54] = o),
            (_[55] = d),
            (_[56] = m))
          : (m = _[56]),
        m
      )
    }
    function O(e) {
      return null != e
    }
    function w(e) {
      return null == e
    }
    function C(e) {
      let t,
        i,
        l,
        s,
        o,
        d,
        c,
        u,
        E,
        m,
        _,
        g,
        f = (0, r.c)(37),
        { animateThumbnail: I, disabled: y, item: h, index: p, favorites: x, onAttach: N, onLike: b, onSelect: T } = e,
        M = (0, A.A)(),
        j = (0, a.useRef)(null),
        [L, O] = (0, a.useState)(!1),
        w =
          null != h.width && null != h.height && h.width > 0 && h.height > 0 ? h.width / h.height : S.y[p % S.y.length]
      f[0] !== M || f[1] !== h.subject || f[2] !== h.title
        ? ((t = (i = h.title?.trim() || h.subject?.trim())
            ? M.formatMessage({ id: "images.discover.tryImage", defaultMessage: "Try it: {title}" }, { title: i })
            : M.formatMessage({ id: "images.discover.tryUntitledImage", defaultMessage: "Try this image" })),
          (f[0] = M),
          (f[1] = h.subject),
          (f[2] = h.title),
          (f[3] = t),
          (f[4] = i))
        : ((t = f[3]), (i = f[4]))
      let C = t
      return (
        f[5] !== x ? ((l = null == x ? void 0 : () => O(!0)), (f[5] = x), (f[6] = l)) : (l = f[6]),
        f[7] !== x ? ((s = null == x ? void 0 : () => O(!0)), (f[7] = x), (f[8] = s)) : (s = f[8]),
        f[9] !== w ? ((o = { aspectRatio: w }), (f[9] = w), (f[10] = o)) : (o = f[10]),
        f[11] !== T ? ((d = () => T(j.current)), (f[11] = T), (f[12] = d)) : (d = f[12]),
        f[13] !== I || f[14] !== p || f[15] !== h
          ? ((c = (0, n.jsx)(F, { animateThumbnail: I, item: h, index: p, ref: j })),
            (f[13] = I),
            (f[14] = p),
            (f[15] = h),
            (f[16] = c))
          : (c = f[16]),
        f[17] !== C || f[18] !== o || f[19] !== d || f[20] !== c
          ? ((u = (0, n.jsx)("button", {
              type: "button",
              className:
                "relative flex w-full cursor-interaction flex-col overflow-hidden rounded-2xl bg-surface-secondary text-start outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring",
              style: o,
              "aria-label": C,
              onClick: d,
              children: c,
            })),
            (f[17] = C),
            (f[18] = o),
            (f[19] = d),
            (f[20] = c),
            (f[21] = u))
          : (u = f[21]),
        f[22] === Symbol.for("react.memo_cache_sentinel")
          ? ((E = (0, n.jsx)("div", {
              "aria-hidden": !0,
              className:
                "pointer-events-none absolute inset-0 rounded-2xl bg-media-background/20 opacity-0 group-hover/use:opacity-100",
            })),
            (f[22] = E))
          : (E = f[22]),
        f[23] !== y || f[24] !== x || f[25] !== h || f[26] !== L || f[27] !== N || f[28] !== b || f[29] !== i
          ? ((m =
              y || (null == N && null == x)
                ? null
                : (0, n.jsxs)("div", {
                    className: (0, v.A)(
                      "pointer-events-none absolute end-1 z-10 flex items-center",
                      null == N ? "bottom-1" : "top-1",
                    ),
                    children: [
                      null != N ? (0, n.jsx)(G.L, { revealOnCardFocus: !1, title: i, onAttach: N }) : null,
                      null != x
                        ? (0, n.jsx)(D.C, { favorites: x, item: h, loadStatus: L, onLike: b, overlay: !0 })
                        : null,
                    ],
                  })),
            (f[23] = y),
            (f[24] = x),
            (f[25] = h),
            (f[26] = L),
            (f[27] = N),
            (f[28] = b),
            (f[29] = i),
            (f[30] = m))
          : (m = f[30]),
        f[31] === Symbol.for("react.memo_cache_sentinel") ? ((_ = null), (f[31] = _)) : (_ = f[31]),
        f[32] !== l || f[33] !== s || f[34] !== u || f[35] !== m
          ? ((g = (0, n.jsxs)("div", {
              className: "group/use relative",
              onPointerEnter: l,
              onFocus: s,
              children: [u, E, m, _],
            })),
            (f[32] = l),
            (f[33] = s),
            (f[34] = u),
            (f[35] = m),
            (f[36] = g))
          : (g = f[36]),
        g
      )
    }
    function F(e) {
      let t,
        i = (0, r.c)(7),
        { animateThumbnail: l, item: s, index: o, ref: d } = e,
        [c, u] = (0, a.useState)(null),
        [E, m] = (0, a.useState)(null),
        _ = s.thumbnail_url,
        g = (_ && _ !== c && _ !== E ? _ : null) ?? (s.image_url === E ? null : s.image_url)
      return (
        i[0] !== l || i[1] !== g || i[2] !== o || i[3] !== s.id || i[4] !== s.image_url || i[5] !== d
          ? ((t =
              null != g
                ? (0, n.jsx)(
                    M.N,
                    {
                      "data-feed-image-id": s.id,
                      "data-feed-item-index": o,
                      reveal: l ? "ready" : void 0,
                      loadingPlaceholder: "static",
                      ref: d,
                      src: g,
                      alt: "",
                      className:
                        "h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover/use:scale-102",
                      loading: "lazy",
                      decoding: "async",
                      draggable: !1,
                      onError: () => {
                        g === s.image_url ? m(g) : u(g)
                      },
                    },
                    g,
                  )
                : (0, n.jsx)("div", {
                    className: "flex h-full w-full items-center justify-center text-tertiary",
                    children: (0, n.jsx)(x.pYT, {}),
                  })),
            (i[0] = l),
            (i[1] = g),
            (i[2] = o),
            (i[3] = s.id),
            (i[4] = s.image_url),
            (i[5] = d),
            (i[6] = t))
          : (t = i[6]),
        t
      )
    }
    function k(e) {
      let t,
        i,
        l = (0, r.c)(11),
        s = (0, c.o)(e.searchQuery, 300),
        a = "" === e.searchQuery ? "" : s
      l[0] !== e.categoryId || l[1] !== a
        ? ((t = JSON.stringify([a, e.categoryId])), (l[0] = e.categoryId), (l[1] = a), (l[2] = t))
        : (t = l[2])
      let o = a !== e.searchQuery
      return (
        l[3] !== e || l[4] !== a || l[5] !== t || l[6] !== o
          ? ((i = (0, n.jsx)(R, { ...e, query: a, changingQuery: o }, t)),
            (l[3] = e),
            (l[4] = a),
            (l[5] = t),
            (l[6] = o),
            (l[7] = i))
          : (i = l[7]),
        i
      )
    }
    function R(e) {
      let t,
        i,
        c,
        u,
        v,
        h,
        A,
        p,
        x,
        N,
        b,
        T,
        M,
        G = (0, r.c)(72),
        {
          Masonry: D,
          favorites: S,
          hidden: j,
          hiddenImageIds: O,
          previewOpen: w,
          onAttach: C,
          onSelect: F,
          promptGroups: k,
          disabled: R,
          trackImpressions: P,
          onBeforeSelectPrompt: V,
          onAttachPrompt: K,
          onSelectPrompt: W,
          templateCatalogPending: U,
          onRetryTemplateCatalog: Y,
          searchQuery: H,
          categoryId: X,
          query: q,
          changingQuery: z,
        } = e,
        B = (0, s.gh)(d.u),
        Q = (0, s.Ul)(null),
        $ = (0, a.useRef)(null),
        J = (0, a.useRef)(!1)
      G[0] !== X || G[1] !== q
        ? ((t = () => {
            let e = "IMAGEGEN_FEED_TYPE_DISCOVER"
            return (
              "" !== q ? (e = "IMAGEGEN_FEED_TYPE_SEARCH") : null != X && (e = "IMAGEGEN_FEED_TYPE_CATEGORY"),
              { feedSessionId: crypto.randomUUID(), feedType: e, categoryId: X }
            )
          }),
          (G[0] = X),
          (G[1] = q),
          (G[2] = t))
        : (t = G[2])
      let [Z] = (0, a.useState)(t),
        ee = "" === q ? X : void 0,
        et = "" === q ? void 0 : Z.feedSessionId
      G[3] !== q || G[4] !== ee || G[5] !== et || G[6] !== Q
        ? ((i = { query: q, thresholdOverride: Q, categoryId: ee, searchSessionId: et }),
          (G[3] = q),
          (G[4] = ee),
          (G[5] = et),
          (G[6] = Q),
          (G[7] = i))
        : (i = G[7])
      let ei = (0, s.uO)(y.u, i),
        en = !j && !z
      G[8] !== en ? ((c = { enabled: en }), (G[8] = en), (G[9] = c)) : (c = G[9])
      let {
        data: er,
        isPending: el,
        isError: es,
        refetch: ea,
        hasNextPage: eo,
        isFetching: ed,
        isFetchingNextPage: ec,
        isFetchNextPageError: eu,
        fetchNextPage: eE,
      } = (0, s.Ul)(ei, c)
      ;(G[10] !== z || G[11] !== ei || G[12] !== j || G[13] !== B
        ? ((u = () => {
            ;(j || z) && B.query.cancel(ei)
          }),
          (v = [B, j, z, ei]),
          (G[10] = z),
          (G[11] = ei),
          (G[12] = j),
          (G[13] = B),
          (G[14] = u),
          (G[15] = v))
        : ((u = G[14]), (v = G[15])),
        (0, a.useEffect)(u, v),
        G[16] !== z || G[17] !== Z || G[18] !== j || G[19] !== w || G[20] !== B
          ? ((A = () => {
              if (!j && !z && !w && null != $.current)
                return (function (e, t, i) {
                  let n = new Map(),
                    r = !1
                  function s(t) {
                    let i = n.get(t)
                    if (null == i) return
                    let s = performance.now(),
                      a = r && t.complete && t.naturalWidth > 0 && i.ratio > 0
                    if (a || null == i.startedAt) a && null == i.startedAt && (i.startedAt = s)
                    else {
                      let t = s - i.startedAt
                      ;((i.startedAt = void 0),
                        t > 0 &&
                          (0, o.yy)(e, l, {
                            ...i.context,
                            kind: "IMAGEGEN_FEED_ACTION_KIND_FEED_ITEM_DWELL",
                            durationMs: t,
                          }))
                    }
                    let d = a && i.ratio >= 0.75
                    ;(d &&
                      !i.impressed &&
                      (0, o.yy)(e, l, { ...i.context, kind: "IMAGEGEN_FEED_ACTION_KIND_IMPRESSION" }),
                      (i.impressed = d))
                  }
                  let a = new IntersectionObserver(
                    (e) => {
                      for (let t of e) {
                        let e = t.target
                        if (!(e instanceof HTMLImageElement)) continue
                        let i = n.get(e)
                        null != i && ((i.ratio = t.isIntersecting ? t.intersectionRatio : 0), s(e))
                      }
                    },
                    { threshold: [0, Number.EPSILON, 0.75] },
                  )
                  function d() {
                    for (let [e, i] of n) t.contains(e) || ((i.ratio = 0), s(e), a.unobserve(e), n.delete(e))
                    for (let e of t.querySelectorAll("img[data-feed-image-id]")) {
                      let t = e.dataset.feedImageId
                      null != t &&
                        !n.has(e) &&
                        (n.set(e, {
                          context: { ...i, imageId: t, itemIndex: Number(e.dataset.feedItemIndex) },
                          ratio: 0,
                          impressed: !1,
                        }),
                        r && a.observe(e))
                    }
                  }
                  let c = new MutationObserver(d)
                  ;(c.observe(t, { childList: !0, subtree: !0 }), d())
                  let u = I(t, (e) => {
                      for (let [t, i] of ((r = e), a.disconnect(), n)) ((i.ratio = 0), s(t), r && a.observe(t))
                    }),
                    E = (e) => {
                      e.target instanceof HTMLImageElement && s(e.target)
                    }
                  return (
                    t.addEventListener("load", E, !0),
                    () => {
                      ;((r = !1),
                        n.forEach((e, t) => s(t)),
                        a.disconnect(),
                        c.disconnect(),
                        u(),
                        t.removeEventListener("load", E, !0))
                    }
                  )
                })(B, $.current, Z)
            }),
            (h = [B, Z, j, z, w]),
            (G[16] = z),
            (G[17] = Z),
            (G[18] = j),
            (G[19] = w),
            (G[20] = B),
            (G[21] = h),
            (G[22] = A))
          : ((h = G[21]), (A = G[22])),
        (0, a.useEffect)(A, h))
      let em = "" !== H,
        e_ = z ? void 0 : er?.items
      G[23] !== z || G[24] !== er?.debug
        ? ((p = z ? [] : er?.debug), (G[23] = z), (G[24] = er?.debug), (G[25] = p))
        : (p = G[25])
      let eg = el || z,
        ef = !z && es
      G[26] !== ea ? ((x = () => void ea()), (G[26] = ea), (G[27] = x)) : (x = G[27])
      let eI = !z && eo && !ed,
        ey = !z && ec,
        ev = !z && eu
      return (
        G[28] !== z ||
        G[29] !== Z ||
        G[30] !== er ||
        G[31] !== ei ||
        G[32] !== eE ||
        G[33] !== eo ||
        G[34] !== j ||
        G[35] !== ed ||
        G[36] !== B
          ? ((N = () => {
              if (!j && !z && eo && !ed && !J.current) {
                J.current = !0
                let e = B.query.getData(ei)?.pages.length ?? 0,
                  t = er?.items.length ?? 0
                eE({ cancelRefetch: !1 })
                  .then((i) => {
                    let n = B.query.getData(ei)?.pages.length ?? 0
                    i.isSuccess &&
                      null != i.data &&
                      n > e &&
                      (0, o.yy)(B, l, {
                        ...Z,
                        kind: "IMAGEGEN_FEED_ACTION_KIND_PAGINATION",
                        pageIndex: n - 1,
                        itemsAddedCount: i.data.items.length - t,
                      })
                  })
                  .finally(() => {
                    J.current = !1
                  })
              }
            }),
            (G[28] = z),
            (G[29] = Z),
            (G[30] = er),
            (G[31] = ei),
            (G[32] = eE),
            (G[33] = eo),
            (G[34] = j),
            (G[35] = ed),
            (G[36] = B),
            (G[37] = N))
          : (N = G[37]),
        G[38] !== Z || G[39] !== B
          ? ((b = (e, t) => g(B, { ...Z, imageId: e.id, itemIndex: t })), (G[38] = Z), (G[39] = B), (G[40] = b))
          : (b = G[40]),
        G[41] !== Z || G[42] !== F || G[43] !== B
          ? ((T = (e, t, i) => {
              var n
              let r
              return F(
                e,
                t,
                ((n = { ...Z, imageId: e.id, itemIndex: i }),
                (0, o.yy)(B, l, { ...n, kind: "IMAGEGEN_FEED_ACTION_KIND_CLICK" }),
                (r = E()(() => (0, o.yy)(B, l, { ...n, kind: "IMAGEGEN_FEED_ACTION_KIND_INTERSTITIAL_VIEW" }))),
                {
                  observeDetails: (e, t) => {
                    let { refresh: i, dispose: s } = f(
                        e,
                        () => {
                          let t = e.querySelector("img:not([hidden])")
                          return null != t && t.complete && t.naturalWidth > 0
                        },
                        (e, i, r) => {
                          let s = t(),
                            a = null != s ? m[s] : void 0
                          ;(i
                            ? (a = "IMAGEGEN_FEED_ITEM_DETAIL_VIEW_EXIT_REASON_PAGE_UNFOCUSED")
                            : null == a && r && (a = "IMAGEGEN_FEED_ITEM_DETAIL_VIEW_EXIT_REASON_NAVIGATION"),
                            (0, o.yy)(B, l, {
                              ...n,
                              kind: "IMAGEGEN_FEED_ACTION_KIND_FEED_PAGE_DWELL",
                              durationMs: e,
                              detailExitReason: a,
                            }))
                        },
                        r,
                      ),
                      a = new MutationObserver(i)
                    return (
                      a.observe(e, { subtree: !0, childList: !0, attributes: !0, attributeFilter: ["hidden"] }),
                      e.addEventListener("load", i, !0),
                      e.addEventListener("error", i, !0),
                      () => {
                        ;(a.disconnect(),
                          e.removeEventListener("load", i, !0),
                          e.removeEventListener("error", i, !0),
                          s())
                      }
                    )
                  },
                  like: () => g(B, n),
                  ctaClick: (e) => {
                    ;((0, o.yy)(B, l, { ...n, kind: "IMAGEGEN_FEED_ACTION_KIND_CTA_CLICK", target: _[e] }),
                      "edit" === e && (0, o.yy)(B, l, { ...n, kind: "IMAGEGEN_FEED_ACTION_KIND_REMIX" }))
                  },
                  observeRemix: (e) =>
                    f(
                      e,
                      () => !0,
                      (e) => {
                        ;(0, o.yy)(B, l, { ...n, kind: "IMAGEGEN_FEED_ACTION_KIND_REMIX_PAGE_DWELL", durationMs: e })
                      },
                    ).dispose,
                }),
              )
            }),
            (G[41] = Z),
            (G[42] = F),
            (G[43] = B),
            (G[44] = T))
          : (T = G[44]),
        G[45] !== D ||
        G[46] !== R ||
        G[47] !== S ||
        G[48] !== j ||
        G[49] !== O ||
        G[50] !== C ||
        G[51] !== K ||
        G[52] !== V ||
        G[53] !== Y ||
        G[54] !== W ||
        G[55] !== w ||
        G[56] !== k ||
        G[57] !== em ||
        G[58] !== e_ ||
        G[59] !== p ||
        G[60] !== eg ||
        G[61] !== ef ||
        G[62] !== x ||
        G[63] !== eI ||
        G[64] !== ey ||
        G[65] !== ev ||
        G[66] !== N ||
        G[67] !== b ||
        G[68] !== T ||
        G[69] !== U ||
        G[70] !== P
          ? ((M = (0, n.jsx)(L, {
              Masonry: D,
              favorites: S,
              containerRef: $,
              hidden: j,
              hiddenImageIds: O,
              previewOpen: w,
              searching: em,
              items: e_,
              debug: p,
              isPending: eg,
              isError: ef,
              onRetry: x,
              promptGroups: k,
              disabled: R,
              trackImpressions: P,
              onBeforeSelectPrompt: V,
              onAttachPrompt: K,
              onSelectPrompt: W,
              templateCatalogPending: U,
              onRetryTemplateCatalog: Y,
              hasNextPage: eI,
              isFetchingNextPage: ey,
              isFetchNextPageError: ev,
              onLoadNextPage: N,
              onAttach: C,
              onLike: b,
              onSelect: T,
            })),
            (G[45] = D),
            (G[46] = R),
            (G[47] = S),
            (G[48] = j),
            (G[49] = O),
            (G[50] = C),
            (G[51] = K),
            (G[52] = V),
            (G[53] = Y),
            (G[54] = W),
            (G[55] = w),
            (G[56] = k),
            (G[57] = em),
            (G[58] = e_),
            (G[59] = p),
            (G[60] = eg),
            (G[61] = ef),
            (G[62] = x),
            (G[63] = eI),
            (G[64] = ey),
            (G[65] = ev),
            (G[66] = N),
            (G[67] = b),
            (G[68] = T),
            (G[69] = U),
            (G[70] = P),
            (G[71] = M))
          : (M = G[71]),
        M
      )
    }
  },
  GEsy(e, t, i) {
    var n = i("niyd"),
      r = i("AApV")
    i.d(
      t,
      {},
      {
        o: function (e, t) {
          let i,
            l,
            s = (0, n.c)(4),
            [a, o] = (0, r.useState)(e)
          return (
            s[0] !== t || s[1] !== e
              ? ((i = () => {
                  let i = window.setTimeout(() => o(e), t)
                  return () => window.clearTimeout(i)
                }),
                (l = [e, t]),
                (s[0] = t),
                (s[1] = e),
                (s[2] = i),
                (s[3] = l))
              : ((i = s[2]), (l = s[3])),
            (0, r.useEffect)(i, l),
            a
          )
        },
      },
    )
  },
}
//# sourceMappingURL=621779.f2cf62cfa9.js.map
