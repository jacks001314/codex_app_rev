export const __rspack_esm_ids = [52873]
export const __webpack_modules__ = {
  piij(e, t, a) {
    e.exports = a.p + "assets/space-recovery.105d9c61fe.png"
  },
  wbH5(e, t, a) {
    a.d(t, { ShoppingForYouPage: () => tr })
    var s = a("alUj"),
      r = a("niyd"),
      n = a("fo2r"),
      l = a("AApV"),
      i = a("Uokk"),
      o = a("VsZQ"),
      c = a("To5n"),
      d = a("ASxG"),
      u = a("ygO2"),
      f = a("Bbed"),
      g = a("YhpF"),
      p = a("PkPj"),
      m = a("BrP7"),
      h = a("v2mk"),
      x = a("IxWh"),
      y = a("MrQ5"),
      _ = a("bVeK"),
      v = a("OWtl"),
      b = a("eGPX"),
      j = a("H5Qk")
    let w = ["tech", "home", "style", "beauty", "outdoors", "gifts"],
      k = {
        continue_shopping: "intent",
        upcoming: "intent",
        favorite_brands: "preference",
        ownership_complements: "ownership",
      },
      N = { intent: 0, preference: 1, ownership: 2, exploration: 3 }
    function S(e) {
      return "deal" in e && Number.isFinite(e.deal.sale_price) && !(e.deal.sale_price <= 0) && e.deal.currency.trim()
        ? { amount: e.deal.sale_price, currency: e.deal.currency }
        : null
    }
    function M({
      items: e,
      page: t,
      category: a,
      subcategory: s,
      sort: r = "recommended",
      additionalCategoryItems: n = [],
    }) {
      let l = new Set(),
        i = []
      for (let t of e) l.has(t.id) || (l.add(t.id), i.push(t))
      let o = i.filter((e) => null == a || e.category === a),
        c = [
          ...new Set(
            [...o, ...n.filter((e) => e.category === a)].flatMap((e) => (null == e.subcategory ? [] : [e.subcategory])),
          ),
        ],
        d = null != s && c.includes(s) ? s : void 0,
        u = C(o.filter((e) => null == d || e.subcategory === d)),
        f = new Set(
          u.flatMap((e) => {
            let t = S(e)
            return t ? [t.currency] : []
          }),
        ),
        g = 1 === f.size && u.every(S) ? ([...f][0] ?? null) : null
      "recommended" !== r &&
        null != g &&
        u.sort((e, t) => {
          let a = S(e),
            s = S(t)
          return a ? (s ? ("price_asc" === r ? a.amount - s.amount : s.amount - a.amount) : -1) : +!!s
        })
      let p = (t?.shopping_profile ?? []).flatMap((e, t) => {
        if (null == e.collection_kind || !e.topic.trim() || k[e.collection_kind] !== e.kind) return []
        let a = o.filter((e) => Number.isInteger(e.profile_bucket_index) && e.profile_bucket_index === t)
        return a.length
          ? [{ index: t, topic: e.topic, kind: e.kind, collectionKind: e.collection_kind, products: C(a) }]
          : []
      })
      return (
        p.sort((e, t) => N[e.kind] - N[t.kind]),
        {
          products: C(i),
          filteredProducts: u,
          collections: p,
          subcategories: c,
          effectiveSubcategory: d,
          priceSortCurrency: g,
        }
      )
    }
    function C(e) {
      let t = [...e],
        a = [],
        s = new Map(),
        r = (e) => {
          let t = e.product.semantic_id
          return t ? [2, 1].map((e) => `${t.model_version}:${e}:${t.codes.slice(0, e).join(".")}`) : []
        }
      for (; t.length;) {
        let e = 0
        if (t[0]?.product.semantic_id)
          for (let a = 1; a < Math.min(10, t.length); a++) {
            let n = t[a],
              l = t[e]
            if (!n?.product.semantic_id || !l) continue
            let [i = 0, o = 0] = r(n).map((e) => s.get(e) ?? 0),
              [c = 0, d = 0] = r(l).map((e) => s.get(e) ?? 0)
            ;(i < c || (i === c && o < d)) && (e = a)
          }
        let [n] = t.splice(e, 1)
        if (n) for (let e of (a.push(n), r(n))) s.set(e, (s.get(e) ?? 0) + 1)
      }
      return a
    }
    var A = a("whGw"),
      P = a("SPnB"),
      T = a("DixB"),
      I = a("TjgH"),
      E = a("ZtSy"),
      Y = a("RjIR"),
      F = a("zSQm"),
      R = a("hZax"),
      D = a("RcOP"),
      U = a("SxYm")
    function G(e) {
      if (!e) return null
      try {
        let t = new URL(e)
        return !["https:", "http:"].includes(t.protocol) || t.username || t.password ? null : t.href
      } catch {
        return null
      }
    }
    function L(e) {
      let t,
        a,
        l,
        c,
        d,
        u,
        f,
        g,
        p,
        m,
        h,
        x,
        y,
        _,
        v,
        b,
        j = (0, r.c)(51),
        { item: w } = e,
        k = (0, o.A)(),
        N = (0, A.b$)({ type: "products", products: [w.product] })[0],
        S = (0, n.Ul)(Y._),
        M = (0, n.Ul)(P.chatGptAuthenticatedAccountId$),
        C = (0, n.Ul)(P.chatGptAuthenticatedUserId$),
        F = (0, R.Fj)("2347841422")
      if (!N) return null
      let L = "assumed_deal" in w ? w.assumed_deal : null,
        O = "deal" in w ? w.deal : null,
        B = O ?? L,
        q = G(N.url),
        z = N.image_urls?.flatMap($) ?? [],
        V = (0, T.S)(N, void 0),
        K = U.x,
        H = JSON.stringify([N.id, z[0]])
      ;(j[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = { citationType: "product", surface: "block" }), (j[0] = t))
        : (t = j[0]),
        j[1] !== K || j[2] !== z || j[3] !== N || j[4] !== H
          ? ((a = (0, s.jsx)(K, { product: N, images: z, imageAnalytics: t }, H)),
            (j[1] = K),
            (j[2] = z),
            (j[3] = N),
            (j[4] = H),
            (j[5] = a))
          : (a = j[5]),
        j[6] !== N.title
          ? ((l = (0, s.jsx)("h3", { className: "line-clamp-2 text-sm font-medium text-default", children: N.title })),
            (j[6] = N.title),
            (j[7] = l))
          : (l = j[7]),
        j[8] !== N.merchants
          ? ((c = (0, s.jsx)("p", { className: "text-sm text-secondary", children: N.merchants })),
            (j[8] = N.merchants),
            (j[9] = c))
          : (c = j[9]),
        j[10] !== w.reason
          ? ((d = w.reason ? (0, s.jsx)("p", { className: "text-sm text-secondary", children: w.reason }) : null),
            (j[10] = w.reason),
            (j[11] = d))
          : (d = j[11]),
        j[12] !== B || j[13] !== k || j[14] !== N.price
          ? ((u = B ? k.formatNumber(B.sale_price, { style: "currency", currency: B.currency }) : N.price),
            (j[12] = B),
            (j[13] = k),
            (j[14] = N.price),
            (j[15] = u))
          : (u = j[15]),
        j[16] !== u
          ? ((f = (0, s.jsx)("span", { className: "font-semibold", children: u })), (j[16] = u), (j[17] = f))
          : (f = j[17]),
        j[18] !== B || j[19] !== k
          ? ((g = B
              ? (0, s.jsx)("s", {
                  className: "text-secondary",
                  children: k.formatNumber(B.original_price, { style: "currency", currency: B.currency }),
                })
              : null),
            (j[18] = B),
            (j[19] = k),
            (j[20] = g))
          : (g = j[20]),
        j[21] !== f || j[22] !== g
          ? ((p = (0, s.jsxs)("div", { className: "flex flex-wrap items-baseline gap-2 text-sm", children: [f, g] })),
            (j[21] = f),
            (j[22] = g),
            (j[23] = p))
          : (p = j[23]),
        j[24] !== O
          ? ((m = O
              ? (0, s.jsx)(I.E, {
                  variant: "success",
                  children:
                    O.discount_percent > 0 && O.discount_percent < 1
                      ? (0, s.jsx)(i.A, { id: "shopping.forYou.discountUnderOnePercent", defaultMessage: "<1% off" })
                      : (0, s.jsx)(i.A, {
                          id: "shopping.forYou.discount",
                          defaultMessage: "{discount}% off",
                          values: { discount: Math.floor(O.discount_percent) },
                        }),
                })
              : null),
            (j[24] = O),
            (j[25] = m))
          : (m = j[25]),
        j[26] !== L
          ? ((h = L
              ? (0, s.jsxs)(s.Fragment, {
                  children: [
                    (0, s.jsx)(I.E, {
                      variant: "warning",
                      children: (0, s.jsx)(i.A, {
                        id: "shopping.forYou.assumed",
                        defaultMessage: "USD assumed \xb7 Not verified",
                      }),
                    }),
                    (0, s.jsx)("span", {
                      className: "text-xs text-secondary",
                      children: (0, s.jsx)(i.A, {
                        id: "shopping.forYou.assumedDiscount",
                        defaultMessage: "{discount}% off if USD",
                        values: { discount: Math.floor(L.discount_percent) },
                      }),
                    }),
                  ],
                })
              : null),
            (j[26] = L),
            (j[27] = h))
          : (h = j[27]),
        j[28] !== p || j[29] !== m || j[30] !== h || j[31] !== l || j[32] !== c || j[33] !== d
          ? ((x = (0, s.jsxs)("div", { className: "flex min-w-0 flex-col gap-1 px-1", children: [l, c, d, p, m, h] })),
            (j[28] = p),
            (j[29] = m),
            (j[30] = h),
            (j[31] = l),
            (j[32] = c),
            (j[33] = d),
            (j[34] = x))
          : (x = j[34]),
        j[35] !== x || j[36] !== a
          ? ((y = (0, s.jsxs)(s.Fragment, { children: [a, x] })), (j[35] = x), (j[36] = a), (j[37] = y))
          : (y = j[37]))
      let W = y
      return (
        j[38] !== W || j[39] !== q
          ? ((_ = q
              ? (0, s.jsx)(E.G, {
                  className: "flex w-full min-w-0 flex-col gap-2 rounded-xl pb-2 text-start",
                  appearance: "inherit",
                  underline: "none",
                  href: q,
                  initiator: "markdown_link_click",
                  children: W,
                })
              : (0, s.jsx)("div", {
                  className: "flex w-full min-w-0 flex-col gap-2 rounded-xl pb-2 text-start",
                  children: W,
                })),
            (j[38] = W),
            (j[39] = q),
            (j[40] = _))
          : (_ = j[40]),
        j[41] !== M || j[42] !== L || j[43] !== F || j[44] !== S || j[45] !== V || j[46] !== C
          ? ((v =
              !L && S && M && C && V && F.get("enabled_entity_categories", []).includes("product_rationale_and_reviews")
                ? (0, s.jsx)(D.ProductFavoriteAction, {
                    className: "absolute end-2 top-2",
                    accountId: M,
                    userId: C,
                    conversationId: void 0,
                    messageId: void 0,
                    request: V,
                    surface: "product_card",
                  })
                : null),
            (j[41] = M),
            (j[42] = L),
            (j[43] = F),
            (j[44] = S),
            (j[45] = V),
            (j[46] = C),
            (j[47] = v))
          : (v = j[47]),
        j[48] !== _ || j[49] !== v
          ? ((b = (0, s.jsxs)("article", { className: "relative flex min-w-0 flex-col gap-2", children: [_, v] })),
            (j[48] = _),
            (j[49] = v),
            (j[50] = b))
          : (b = j[50]),
        b
      )
    }
    function $(e) {
      let t = (0, F.ex)(e)
      return t ? [t] : []
    }
    var O = a("CWeU"),
      B = a("Kwur"),
      q = a("tSEg"),
      z = a("eShZ")
    let V = { "target.com": "Target", "walmart.com": "Walmart", "bestbuy.com": "Best Buy" },
      K = ["most_drop", "target.com", "walmart.com", "bestbuy.com"],
      H = d.Ikc({ data: d.YjP().min(1), version: d.YjP().min(1) }),
      W = (0, n.T1)(
        q.GD,
        (e, { signal: t, scope: a }) => {
          let s = e.category,
            r = !0,
            n = new Map(),
            l = t(Q(), {
              onMount: (e) => {
                ;((r = !1), e(Q()))
                let t = !1,
                  s = a.watch(({ get: a }) => {
                    i(a(O.PO)) ? t || ((t = !0), c()) : ((t = !1), o(), e(Q()))
                  })
                return () => {
                  ;((r = !0), s(), o(), e(Q()))
                }
              },
            })
          function i(t = a.get(O.PO)) {
            return (
              !r &&
              null != s &&
              !t.authLoading &&
              "chatgpt" === t.authMethod &&
              !0 === t.hasChatGptToken &&
              t.authenticatedAccountId === e.accountId &&
              t.authenticatedUserId === e.userId
            )
          }
          function o() {
            for (let e of n.values()) e.abort()
            n.clear()
          }
          async function c(t, r = !1) {
            let d = t ?? "all"
            if (null == s || !i() || n.has("all") || n.has(d)) return
            let u = t ? [t] : K,
              f = new AbortController()
            ;(n.set(d, f),
              a.set(l, (e) => {
                let t = { ...e }
                for (let e of u) t[e] = { data: null, loading: !0, error: !1 }
                return t
              }))
            let g = () => {
              if (!i() || f.signal.aborted) throw new DOMException("The shopping category changed", "AbortError")
            }
            try {
              let n = await B.Request.safeGet("/shopping/category-deals", {
                parameters: { query: { category: s, section: t, refresh: r } },
                additionalHeaders: { "ChatGPT-Account-ID": e.accountId },
                expectedIdentity: { accountId: e.accountId, userId: e.userId },
                assertRequestCurrent: g,
                signal: f.signal,
              })
              if ((g(), n.category !== s)) throw Error("Shopping category response mismatch")
              a.set(l, (e) => {
                let t = { ...e }
                for (let e of u) {
                  let a = "most_drop" === e ? n.most_drop : n.merchant_sections?.find((t) => t.domain === e),
                    r =
                      a?.items?.filter(
                        (e) =>
                          e.category === s &&
                          e.deal?.currency === "USD" &&
                          Number.isFinite(e.deal.original_price) &&
                          Number.isFinite(e.deal.sale_price) &&
                          Number.isFinite(e.deal.discount_percent) &&
                          e.deal.discount_percent > 0 &&
                          e.deal.sale_price > 0 &&
                          e.deal.sale_price < e.deal.original_price &&
                          H.safeParse(e.product.product_lookup_key).success,
                      ) ?? [],
                    l = null == a || "unavailable" === a.status || ("ready" === a.status && 0 === r.length)
                  t[e] = { data: l || null == a ? null : { ...a, items: r }, loading: !1, error: l }
                }
                return t
              })
            } catch (t) {
              if (!i() || f.signal.aborted) return
              let e = t instanceof z.FetchError && [401, 403].includes(t.status)
              ;(e && o(),
                a.set(l, (t) => {
                  let a = { ...t }
                  for (let t of e ? K : u) a[t] = { data: null, loading: !1, error: !0 }
                  return a
                }))
            } finally {
              n.get(d) === f && n.delete(d)
            }
          }
          return {
            state$: l,
            retry: (e) => c(e, !0),
            refresh: () => (o(), c(void 0, !0)),
            cancel: () => {
              ;(o(),
                i() &&
                  a.set(l, (e) => {
                    let t = { ...e }
                    for (let a of K) e[a].loading && (t[a] = { data: null, loading: !1, error: !1, cancelled: !0 })
                    return t
                  }))
            },
          }
        },
        { autoDispose: !0 },
      )
    function Q() {
      return {
        most_drop: { data: null, loading: !1, error: !1 },
        "target.com": { data: null, loading: !1, error: !1 },
        "walmart.com": { data: null, loading: !1, error: !1 },
        "bestbuy.com": { data: null, loading: !1, error: !1 },
      }
    }
    function Z(e) {
      let t,
        a,
        n,
        o,
        c,
        d,
        u,
        f,
        g,
        p,
        h,
        x,
        y,
        _,
        v,
        b,
        j,
        w,
        k,
        N = (0, r.c)(46),
        { state: S, subcategory: M, onRetry: A } = e,
        P = (0, l.useId)(),
        T = (0, l.useId)(),
        [I, E] = (0, l.useState)("percent")
      if (N[0] !== I || N[1] !== S.most_drop || N[2] !== M) {
        let e
        ;(N[4] !== I
          ? ((e = (e, t) => ("percent" === I ? t.deal.discount_percent - e.deal.discount_percent : ee(t) - ee(e))),
            (N[4] = I),
            (N[5] = e))
          : (e = N[5]),
          (t = X(S.most_drop, M).toSorted(e)),
          (N[0] = I),
          (N[1] = S.most_drop),
          (N[2] = M),
          (N[3] = t))
      } else t = N[3]
      let Y = t
      ;(N[6] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = (0, s.jsx)(i.A, { id: "shopping.categoryDeals.mostDrop", defaultMessage: "Most drop" })), (N[6] = a))
        : (a = N[6]),
        N[7] !== P
          ? ((n = (0, s.jsx)("h2", { id: P, className: "heading-md", children: a })), (N[7] = P), (N[8] = n))
          : (n = N[8]),
        N[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = {
              key: "percent",
              name: (0, s.jsx)(i.A, { id: "shopping.categoryDeals.percent", defaultMessage: "Highest % off" }),
            }),
            (N[9] = o))
          : (o = N[9]),
        N[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = [
              o,
              {
                key: "amount",
                name: (0, s.jsx)(i.A, { id: "shopping.categoryDeals.amount", defaultMessage: "Most dollars off" }),
              },
            ]),
            (N[10] = c))
          : (c = N[10]),
        N[11] !== I
          ? ((d = (0, s.jsx)(m.t, { variant: "filter", selectedKey: I, onSelect: E, tabs: c })),
            (N[11] = I),
            (N[12] = d))
          : (d = N[12]),
        N[13] !== n || N[14] !== d
          ? ((u = (0, s.jsxs)("div", {
              className: "flex flex-wrap items-center justify-between gap-3",
              children: [n, d],
            })),
            (N[13] = n),
            (N[14] = d),
            (N[15] = u))
          : (u = N[15]),
        N[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, s.jsx)("p", {
              className: "text-sm text-secondary",
              children: (0, s.jsx)(i.A, {
                id: "shopping.categoryDeals.savingsFound",
                defaultMessage: "Deals with the biggest savings we found",
              }),
            })),
            (N[16] = f))
          : (f = N[16]))
      let F = `${S.most_drop.data?.snapshot_id}:${M}:${I}`
      return (
        N[17] !== A ? ((g = () => A("most_drop")), (N[17] = A), (N[18] = g)) : (g = N[18]),
        N[19] !== Y || N[20] !== S.most_drop || N[21] !== g || N[22] !== F
          ? ((p = (0, s.jsx)(J, { state: S.most_drop, items: Y, showSavings: !0, onRetry: g }, F)),
            (N[19] = Y),
            (N[20] = S.most_drop),
            (N[21] = g),
            (N[22] = F),
            (N[23] = p))
          : (p = N[23]),
        N[24] !== P || N[25] !== p || N[26] !== u
          ? ((h = (0, s.jsxs)("section", {
              className: "flex min-w-0 flex-col gap-4",
              "aria-labelledby": P,
              children: [u, f, p],
            })),
            (N[24] = P),
            (N[25] = p),
            (N[26] = u),
            (N[27] = h))
          : (h = N[27]),
        N[28] === Symbol.for("react.memo_cache_sentinel")
          ? ((x = (0, s.jsx)(i.A, { id: "shopping.categoryDeals.siteWide", defaultMessage: "Site-wide deals" })),
            (N[28] = x))
          : (x = N[28]),
        N[29] !== T
          ? ((y = (0, s.jsx)("h2", { id: T, className: "heading-md", children: x })), (N[29] = T), (N[30] = y))
          : (y = N[30]),
        N[31] === Symbol.for("react.memo_cache_sentinel")
          ? ((_ = (0, s.jsx)("p", {
              className: "text-sm text-secondary",
              children: (0, s.jsx)(i.A, {
                id: "shopping.categoryDeals.merchantDescription",
                defaultMessage: "Deals in this category from these stores",
              }),
            })),
            (N[31] = _))
          : (_ = N[31]),
        N[32] !== y
          ? ((v = (0, s.jsxs)("div", { className: "flex flex-col gap-1", children: [y, _] })), (N[32] = y), (N[33] = v))
          : (v = N[33]),
        N[34] === Symbol.for("react.memo_cache_sentinel")
          ? ((b = ["target.com", "walmart.com", "bestbuy.com"]), (N[34] = b))
          : (b = N[34]),
        N[35] !== A || N[36] !== S || N[37] !== M
          ? ((j = b.map((e) =>
              (0, s.jsxs)(
                "section",
                {
                  className: "flex min-w-0 flex-col gap-4",
                  "aria-label": V[e],
                  children: [
                    (0, s.jsx)("h3", { className: "heading-sm", children: V[e] }),
                    (0, s.jsx)(
                      J,
                      { state: S[e], items: C(X(S[e], M)), onRetry: () => A(e) },
                      `${S[e].data?.snapshot_id}:${M}`,
                    ),
                  ],
                },
                e,
              ),
            )),
            (N[35] = A),
            (N[36] = S),
            (N[37] = M),
            (N[38] = j))
          : (j = N[38]),
        N[39] !== T || N[40] !== v || N[41] !== j
          ? ((w = (0, s.jsxs)("section", {
              className: "flex min-w-0 flex-col gap-6",
              "aria-labelledby": T,
              children: [v, j],
            })),
            (N[39] = T),
            (N[40] = v),
            (N[41] = j),
            (N[42] = w))
          : (w = N[42]),
        N[43] !== h || N[44] !== w
          ? ((k = (0, s.jsxs)(s.Fragment, { children: [h, w] })), (N[43] = h), (N[44] = w), (N[45] = k))
          : (k = N[45]),
        k
      )
    }
    function J(e) {
      let t,
        a,
        n,
        o,
        c = (0, r.c)(27),
        { state: d, items: f, showSavings: g, onRetry: p } = e,
        m = void 0 !== g && g,
        [h, x] = (0, l.useState)(5)
      if (d.loading || (!d.data && !d.error && !d.cancelled)) {
        let e
        return (
          c[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)("p", {
                role: "status",
                className: "text-sm text-secondary",
                children: (0, s.jsx)(i.A, {
                  id: "shopping.categoryDeals.loading",
                  defaultMessage: "Loading deals\u2026",
                }),
              })),
              (c[0] = e))
            : (e = c[0]),
          e
        )
      }
      if (d.error || d.cancelled) {
        let e,
          t,
          a,
          r,
          n,
          l = d.cancelled ? "status" : "alert"
        return (
          c[1] !== d.cancelled
            ? ((e = d.cancelled
                ? (0, s.jsx)(i.A, { id: "shopping.categoryDeals.stopped", defaultMessage: "Stopped loading deals" })
                : (0, s.jsx)(i.A, {
                    id: "shopping.categoryDeals.failed",
                    defaultMessage: "These deals couldn't be loaded",
                  })),
              (c[1] = d.cancelled),
              (c[2] = e))
            : (e = c[2]),
          c[3] !== l || c[4] !== e
            ? ((t = (0, s.jsx)("p", { role: l, className: "text-sm text-secondary", children: e })),
              (c[3] = l),
              (c[4] = e),
              (c[5] = t))
            : (t = c[5]),
          c[6] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, s.jsx)(i.A, { id: "shopping.categoryDeals.retry", defaultMessage: "Retry deals" })), (c[6] = a))
            : (a = c[6]),
          c[7] !== p
            ? ((r = (0, s.jsx)(u.$, { color: "secondary", onClick: p, children: a })), (c[7] = p), (c[8] = r))
            : (r = c[8]),
          c[9] !== t || c[10] !== r
            ? ((n = (0, s.jsxs)("div", { className: "flex flex-col items-start gap-3", children: [t, r] })),
              (c[9] = t),
              (c[10] = r),
              (c[11] = n))
            : (n = c[11]),
          n
        )
      }
      if (0 === f.length) {
        let e
        return (
          c[12] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)("p", {
                role: "status",
                className: "text-sm text-secondary",
                children: (0, s.jsx)(i.A, {
                  id: "shopping.categoryDeals.empty",
                  defaultMessage: "No matching deals found",
                }),
              })),
              (c[12] = e))
            : (e = c[12]),
          e
        )
      }
      if (c[13] !== f || c[14] !== m || c[15] !== h) {
        let e
        ;(c[17] !== m
          ? ((e = (e) => {
              var t
              return (0, s.jsxs)(
                "div",
                {
                  className: "flex min-w-0 flex-col gap-2",
                  children: [
                    (0, s.jsx)(L, { item: e }),
                    m
                      ? (0, s.jsx)("p", {
                          className: "px-1 text-sm text-secondary",
                          children:
                            ee((t = e)) >= 0.01 - Number.EPSILON * t.deal.original_price
                              ? (0, s.jsx)(i.A, {
                                  id: "shopping.categoryDeals.dollarsSaved",
                                  defaultMessage: "{amount} off",
                                  values: {
                                    amount: (0, s.jsx)(
                                      j.Gr,
                                      { value: ee(e), style: "currency", currency: "USD" },
                                      "amount",
                                    ),
                                  },
                                })
                              : (0, s.jsx)(i.A, {
                                  id: "shopping.categoryDeals.fractionalSavings",
                                  defaultMessage: "Less than {amount} off",
                                  values: {
                                    amount: (0, s.jsx)(
                                      j.Gr,
                                      { value: 0.01, style: "currency", currency: "USD" },
                                      "amount",
                                    ),
                                  },
                                }),
                        })
                      : null,
                  ],
                },
                e.id,
              )
            }),
            (c[17] = m),
            (c[18] = e))
          : (e = c[18]),
          (t = f.slice(0, h).map(e)),
          (c[13] = f),
          (c[14] = m),
          (c[15] = h),
          (c[16] = t))
      } else t = c[16]
      return (
        c[19] !== t
          ? ((a = (0, s.jsx)("div", {
              className: "grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5",
              children: t,
            })),
            (c[19] = t),
            (c[20] = a))
          : (a = c[20]),
        c[21] !== f.length || c[22] !== h
          ? ((n =
              h < f.length
                ? (0, s.jsx)(u.$, {
                    color: "secondary",
                    className: "self-center",
                    onClick: () => x(h + 5),
                    children: (0, s.jsx)(i.A, {
                      id: "shopping.categoryDeals.showMore",
                      defaultMessage: "Show more deals",
                    }),
                  })
                : null),
            (c[21] = f.length),
            (c[22] = h),
            (c[23] = n))
          : (n = c[23]),
        c[24] !== a || c[25] !== n
          ? ((o = (0, s.jsxs)(s.Fragment, { children: [a, n] })), (c[24] = a), (c[25] = n), (c[26] = o))
          : (o = c[26]),
        o
      )
    }
    function X(e, t) {
      return e.data?.status === "ready" ? (e.data.items ?? []).filter((e) => null == t || e.subcategory === t) : []
    }
    function ee(e) {
      return e.deal.original_price - e.deal.sale_price
    }
    let et = (0, j.YK)({
        tech: { id: "shopping.for_you.discovery.category.tech", defaultMessage: "Tech" },
        home: { id: "shopping.for_you.discovery.category.home", defaultMessage: "Home" },
        style: { id: "shopping.for_you.discovery.category.style", defaultMessage: "Style" },
        beauty: { id: "shopping.for_you.discovery.category.beauty", defaultMessage: "Beauty" },
        outdoors: { id: "shopping.for_you.discovery.category.outdoors", defaultMessage: "Outdoors" },
        gifts: { id: "shopping.for_you.discovery.category.gifts", defaultMessage: "Gifts" },
      }),
      ea = (0, j.YK)({
        audio: { id: "shopping.for_you.discovery.subcategory.audio", defaultMessage: "Audio" },
        computing: { id: "shopping.for_you.discovery.subcategory.computing", defaultMessage: "Computing" },
        mobile: { id: "shopping.for_you.discovery.subcategory.mobile", defaultMessage: "Mobile" },
        wearables: { id: "shopping.for_you.discovery.subcategory.wearables", defaultMessage: "Wearables" },
        kitchen: { id: "shopping.for_you.discovery.subcategory.kitchen", defaultMessage: "Kitchen" },
        lighting: { id: "shopping.for_you.discovery.subcategory.lighting", defaultMessage: "Lighting" },
        furniture: { id: "shopping.for_you.discovery.subcategory.furniture", defaultMessage: "Furniture" },
        decor: { id: "shopping.for_you.discovery.subcategory.decor", defaultMessage: "Decor" },
        organization: { id: "shopping.for_you.discovery.subcategory.organization", defaultMessage: "Organization" },
        clothing: { id: "shopping.for_you.discovery.subcategory.clothing", defaultMessage: "Clothing" },
        shoes: { id: "shopping.for_you.discovery.subcategory.shoes", defaultMessage: "Shoes" },
        bags: { id: "shopping.for_you.discovery.subcategory.bags", defaultMessage: "Bags" },
        accessories: { id: "shopping.for_you.discovery.subcategory.accessories", defaultMessage: "Accessories" },
        skincare: { id: "shopping.for_you.discovery.subcategory.skincare", defaultMessage: "Skincare" },
        makeup: { id: "shopping.for_you.discovery.subcategory.makeup", defaultMessage: "Makeup" },
        haircare: { id: "shopping.for_you.discovery.subcategory.haircare", defaultMessage: "Haircare" },
        fragrance: { id: "shopping.for_you.discovery.subcategory.fragrance", defaultMessage: "Fragrance" },
        camping: { id: "shopping.for_you.discovery.subcategory.camping", defaultMessage: "Camping" },
        hiking: { id: "shopping.for_you.discovery.subcategory.hiking", defaultMessage: "Hiking" },
        fitness: { id: "shopping.for_you.discovery.subcategory.fitness", defaultMessage: "Fitness" },
        cycling: { id: "shopping.for_you.discovery.subcategory.cycling", defaultMessage: "Cycling" },
        toys: { id: "shopping.for_you.discovery.subcategory.toys", defaultMessage: "Toys" },
        games: { id: "shopping.for_you.discovery.subcategory.games", defaultMessage: "Games" },
        crafts: { id: "shopping.for_you.discovery.subcategory.crafts", defaultMessage: "Crafts" },
      }),
      es = (0, j.YK)({
        continue_shopping: {
          id: "shopping.for_you.discovery.collection.continue_shopping",
          defaultMessage: "Continue shopping",
        },
        upcoming: { id: "shopping.for_you.discovery.collection.upcoming", defaultMessage: "For what's coming up" },
        favorite_brands: {
          id: "shopping.for_you.discovery.collection.favorite_brands",
          defaultMessage: "From brands you like",
        },
        ownership_complements: {
          id: "shopping.for_you.discovery.collection.ownership_complements",
          defaultMessage: "For things you own",
        },
      }),
      er = (0, j.YK)({
        recommended: { id: "shopping.for_you.discovery.sort.recommended", defaultMessage: "Recommended" },
        price_asc: { id: "shopping.for_you.discovery.sort.price_asc", defaultMessage: "Price: low to high" },
        price_desc: { id: "shopping.for_you.discovery.sort.price_desc", defaultMessage: "Price: high to low" },
      })
    function en(e) {
      return (
        e?.dream_inputs?.some(
          (e) =>
            null != e.task_id &&
            ("shopping_profile_v1_retrieval" === e.source || "shopping_profile_v1_ranking" === e.source),
        ) ?? !1
      )
    }
    function el(e) {
      let t,
        a,
        n,
        c,
        d,
        f,
        g,
        p,
        h,
        x,
        _,
        v,
        b,
        j = (0, r.c)(53),
        { state: w, category: k, connectionCard: N, onLoadMore: S, categoryDeals: C } = e,
        A = (0, o.A)(),
        P = (0, l.useId)(),
        T = (0, l.useId)(),
        [I, E] = (0, l.useState)(),
        [Y, F] = (0, l.useState)("recommended"),
        [R, D] = (0, l.useState)(),
        [U, G] = (0, l.useState)(15),
        [L, $] = (0, l.useState)(15)
      if (
        (j[0] !== w.page?.recommendations
          ? ((t = w.page?.recommendations ?? []), (j[0] = w.page?.recommendations), (j[1] = t))
          : (t = j[1]),
        j[2] !== k ||
          j[3] !== C ||
          j[4] !== N ||
          j[5] !== A ||
          j[6] !== T ||
          j[7] !== R ||
          j[8] !== Y ||
          j[9] !== w.cancelled ||
          j[10] !== w.items ||
          j[11] !== w.loading ||
          j[12] !== w.page ||
          j[13] !== w.pageError ||
          j[14] !== I ||
          j[15] !== t ||
          j[16] !== P ||
          j[17] !== U ||
          j[18] !== L)
      ) {
        let e,
          r,
          l,
          o = [...w.items, ...t, ...(C ? Object.values(C.state).flatMap(eg) : [])]
        ;((a = M({ items: w.items, page: w.page, category: k, subcategory: I, sort: Y, additionalCategoryItems: o })),
          j[28] !== w.page?.recommendations
            ? ((e = w.page?.recommendations ?? []), (j[28] = w.page?.recommendations), (j[29] = e))
            : (e = j[29]))
        let _ = M({
          items: e,
          page: w.page,
          category: k,
          subcategory: a.effectiveSubcategory,
          additionalCategoryItems: o,
        }).filteredProducts
        j[30] !== R
          ? ((r = (e) =>
              null != R && e.index === R.index && e.topic === R.topic && e.collectionKind === R.collectionKind),
            (j[30] = R),
            (j[31] = r))
          : (r = j[31])
        let v = a.collections.find(r),
          b = !k && !v,
          S = b ? a.products.slice(0, 8) : [],
          O = new Set(S.map(ef)),
          B = v ? new Set(v.products.map(eu)) : null,
          q = a.filteredProducts.filter((e) => (!B || B.has(e.id)) && (!b || !O.has(e.id))),
          z = w.page?.gmail_state === "connected" || en(w.page),
          V = z && !w.loading && !w.pageError && !w.cancelled,
          K = null != k && a.products.length > 0 && a.products.every(ed)
        j[32] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = () => {
              ;(E(void 0), F("recommended"), G(15), $(15))
            }),
            (j[32] = l))
          : (l = j[32])
        let H = l
        ;((c = "flex min-w-0 flex-col gap-8"),
          (d = (n = k && !v)
            ? (0, s.jsx)("div", {
                className: "flex flex-wrap items-center justify-between gap-3",
                children: (0, s.jsx)(m.t, {
                  variant: "filter",
                  scrollable: !0,
                  selectedKey: a.effectiveSubcategory ?? "all",
                  onSelect: (e) => {
                    ;(E("all" === e ? void 0 : e), G(15), $(15))
                  },
                  tabs: [
                    { key: "all", name: (0, s.jsx)(i.A, { id: "shopping.forYou.all", defaultMessage: "All" }) },
                    ...a.subcategories.map(ec),
                  ],
                }),
              })
            : null),
          (f =
            !v && (_.length > 0 || V)
              ? (0, s.jsxs)("section", {
                  className: "flex flex-col gap-4",
                  "aria-labelledby": T,
                  children: [
                    (0, s.jsx)("h2", {
                      id: T,
                      className: "heading-md",
                      children: (0, s.jsx)(i.A, {
                        id: "shopping.forYou.recommendedProducts",
                        defaultMessage: "Recommended products",
                      }),
                    }),
                    (0, s.jsx)(ep, { products: _.slice(0, L) }),
                    0 === _.length
                      ? (0, s.jsx)("p", {
                          role: "status",
                          className: "text-sm text-secondary",
                          children: (0, s.jsx)(i.A, {
                            id: "shopping.forYou.noRecommendedProducts",
                            defaultMessage: "No matching product recommendations yet",
                          }),
                        })
                      : null,
                    L < _.length
                      ? (0, s.jsx)(u.$, {
                          color: "secondary",
                          className: "self-center",
                          onClick: () => $(L + 15),
                          children: (0, s.jsx)(i.A, {
                            id: "shopping.forYou.moreProducts",
                            defaultMessage: "Show more products",
                          }),
                        })
                      : null,
                  ],
                })
              : null),
          (g = S.length > 0 ? (0, s.jsx)(eh, { products: S }) : null),
          (p = v
            ? null
            : (0, s.jsxs)("div", {
                className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
                children: [
                  b || 0 === a.products.length ? N : null,
                  a.collections.slice(0, b ? 2 : 3).map((e) =>
                    (0, s.jsxs)(
                      "section",
                      {
                        className: "flex min-w-0 flex-col gap-3 rounded-xl border border-default p-4",
                        children: [
                          (0, s.jsx)("p", {
                            className: "text-sm text-secondary",
                            children: (0, s.jsx)(i.A, { ...es[e.collectionKind] }),
                          }),
                          (0, s.jsx)("h2", { className: "heading-md", children: e.topic }),
                          (0, s.jsx)("div", {
                            className: "grid grid-cols-2 gap-3",
                            children: e.products.slice(0, b ? 4 : 2).map(eo),
                          }),
                          (0, s.jsx)(u.$, {
                            color: "secondary",
                            onClick: () => {
                              ;(H(), D(e))
                            },
                            children: (0, s.jsx)(i.A, {
                              id: "shopping.forYou.openCollection",
                              defaultMessage: "View collection",
                            }),
                          }),
                        ],
                      },
                      e.index,
                    ),
                  ),
                ],
              })),
          (h = b ? a.collections.slice(2).map(ei) : null),
          (x =
            q.length > 0 || k || v || (z && 0 === a.products.length)
              ? (0, s.jsxs)("section", {
                  className: "flex flex-col gap-4",
                  "aria-labelledby": P,
                  children: [
                    v
                      ? (0, s.jsx)(u.$, {
                          color: "ghost",
                          className: "self-start",
                          onClick: () => {
                            ;(H(), D(void 0))
                          },
                          children: (0, s.jsx)(i.A, {
                            id: "shopping.forYou.backCollections",
                            defaultMessage: "Back to collections",
                          }),
                        })
                      : null,
                    (0, s.jsxs)("div", {
                      className: "flex flex-wrap items-center justify-between gap-3",
                      children: [
                        (0, s.jsxs)("h2", {
                          id: P,
                          className: "heading-md",
                          children: [
                            v?.topic,
                            !v && k
                              ? (0, s.jsx)(i.A, {
                                  id: "shopping.forYou.recommendedCategoryDeals",
                                  defaultMessage: "Recommended deals",
                                })
                              : null,
                            v || k
                              ? null
                              : (0, s.jsx)(i.A, {
                                  id: "shopping.forYou.moreToDiscover",
                                  defaultMessage: "More deals to discover",
                                }),
                          ],
                        }),
                        n
                          ? (0, s.jsx)(y.Ab, {
                              triggerButton: (0, s.jsx)(u.$, {
                                color: "secondary",
                                "aria-label": A.formatMessage({
                                  id: "shopping.forYou.sort",
                                  defaultMessage: "Sort deals",
                                }),
                                children: (0, s.jsx)(i.A, { ...er[a.priceSortCurrency ? Y : "recommended"] }),
                              }),
                              children: ["recommended", "price_asc", "price_desc"].map((e) =>
                                (0, s.jsx)(
                                  y.ms.Item,
                                  {
                                    disabled: "recommended" !== e && !a.priceSortCurrency,
                                    onSelect: () => F(e),
                                    children: (0, s.jsx)(i.A, { ...er[e] }),
                                  },
                                  e,
                                ),
                              ),
                            })
                          : null,
                      ],
                    }),
                    (0, s.jsx)(ep, { products: q.slice(0, U) }),
                    0 === q.length && V
                      ? (0, s.jsx)("p", {
                          role: "status",
                          className: "text-sm text-secondary",
                          children: K
                            ? (0, s.jsx)(i.A, {
                                id: "shopping.forYou.noCategories",
                                defaultMessage:
                                  "Category filters aren't available for these results yet. Try refreshing your recommendations",
                              })
                            : (0, s.jsx)(i.A, {
                                id: "shopping.forYou.noMatches",
                                defaultMessage: "No matching products in these results yet",
                              }),
                        })
                      : null,
                    U < q.length
                      ? (0, s.jsx)(u.$, {
                          color: "secondary",
                          className: "self-center",
                          onClick: () => G(U + 15),
                          children: (0, s.jsx)(i.A, {
                            id: "shopping.forYou.moreFinds",
                            defaultMessage: "Show more finds",
                          }),
                        })
                      : null,
                  ],
                })
              : null),
          (j[2] = k),
          (j[3] = C),
          (j[4] = N),
          (j[5] = A),
          (j[6] = T),
          (j[7] = R),
          (j[8] = Y),
          (j[9] = w.cancelled),
          (j[10] = w.items),
          (j[11] = w.loading),
          (j[12] = w.page),
          (j[13] = w.pageError),
          (j[14] = I),
          (j[15] = t),
          (j[16] = P),
          (j[17] = U),
          (j[18] = L),
          (j[19] = a),
          (j[20] = n),
          (j[21] = c),
          (j[22] = d),
          (j[23] = f),
          (j[24] = g),
          (j[25] = p),
          (j[26] = h),
          (j[27] = x))
      } else
        ((a = j[19]),
          (n = j[20]),
          (c = j[21]),
          (d = j[22]),
          (f = j[23]),
          (g = j[24]),
          (p = j[25]),
          (h = j[26]),
          (x = j[27]))
      return (
        j[33] !== S ||
        j[34] !== w.loading ||
        j[35] !== w.loadingMore ||
        j[36] !== w.page?.next_cursor ||
        j[37] !== w.refreshingGmail
          ? ((_ = w.page?.next_cursor
              ? (0, s.jsx)(u.$, {
                  color: "secondary",
                  className: "self-center",
                  disabled: w.loading || w.loadingMore || w.refreshingGmail,
                  onClick: S,
                  children: (0, s.jsx)(i.A, { id: "shopping.forYou.moreDeals", defaultMessage: "Show more deals" }),
                })
              : null),
            (j[33] = S),
            (j[34] = w.loading),
            (j[35] = w.loadingMore),
            (j[36] = w.page?.next_cursor),
            (j[37] = w.refreshingGmail),
            (j[38] = _))
          : (_ = j[38]),
        j[39] !== C || j[40] !== a || j[41] !== n
          ? ((v =
              n && C
                ? (0, s.jsx)(Z, { state: C.state, subcategory: a.effectiveSubcategory, onRetry: C.onRetry })
                : null),
            (j[39] = C),
            (j[40] = a),
            (j[41] = n),
            (j[42] = v))
          : (v = j[42]),
        j[43] !== v ||
        j[44] !== c ||
        j[45] !== d ||
        j[46] !== f ||
        j[47] !== g ||
        j[48] !== p ||
        j[49] !== h ||
        j[50] !== x ||
        j[51] !== _
          ? ((b = (0, s.jsxs)("div", { className: c, children: [d, f, g, p, h, x, _, v] })),
            (j[43] = v),
            (j[44] = c),
            (j[45] = d),
            (j[46] = f),
            (j[47] = g),
            (j[48] = p),
            (j[49] = h),
            (j[50] = x),
            (j[51] = _),
            (j[52] = b))
          : (b = j[52]),
        b
      )
    }
    function ei(e) {
      return (0, s.jsxs)(
        "section",
        {
          className: "flex flex-col gap-4",
          children: [
            (0, s.jsxs)("div", {
              children: [
                (0, s.jsx)("h2", { className: "heading-md", children: e.topic }),
                (0, s.jsx)("p", {
                  className: "text-sm text-secondary",
                  children: (0, s.jsx)(i.A, { ...es[e.collectionKind] }),
                }),
              ],
            }),
            (0, s.jsx)(ep, { products: e.products }),
          ],
        },
        e.index,
      )
    }
    function eo(e) {
      return (0, s.jsx)(L, { item: e }, e.id)
    }
    function ec(e) {
      return { key: e, name: (0, s.jsx)(i.A, { ...ea[e] }) }
    }
    function ed(e) {
      return null == e.category
    }
    function eu(e) {
      return e.id
    }
    function ef(e) {
      return e.id
    }
    function eg(e) {
      return e.data?.status === "ready" ? (e.data.items ?? []) : []
    }
    function ep(e) {
      let t,
        a,
        n = (0, r.c)(4),
        { products: l } = e
      return (
        n[0] !== l ? ((t = l.map(em)), (n[0] = l), (n[1] = t)) : (t = n[1]),
        n[2] !== t
          ? ((a = (0, s.jsx)("div", {
              className: "grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5",
              children: t,
            })),
            (n[2] = t),
            (n[3] = a))
          : (a = n[3]),
        a
      )
    }
    function em(e) {
      return (0, s.jsx)(L, { item: e }, e.id)
    }
    function eh(e) {
      let t,
        a,
        c,
        d,
        f,
        g,
        p,
        m,
        h,
        y,
        j,
        w,
        k,
        N,
        S,
        M,
        C = (0, r.c)(35),
        { products: A } = e,
        P = (0, n.gh)(v.u),
        T = (0, o.A)(),
        I = (0, l.useRef)(null),
        E = (0, l.useId)()
      C[0] !== P
        ? ((t = (e) => {
            let t = I.current
            if (!t) return
            let a = "rtl" === getComputedStyle(t).direction ? "rtl" : "ltr"
            t.scrollTo({ left: (0, x.z)(t, e, a), behavior: P.get(b.x) ? "instant" : "smooth" })
          }),
          (C[0] = P),
          (C[1] = t))
        : (t = C[1])
      let Y = t
      return (
        C[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, s.jsx)(i.A, { id: "shopping.forYou.worthALook", defaultMessage: "Recommended deals" })),
            (C[2] = a))
          : (a = C[2]),
        C[3] !== E
          ? ((c = (0, s.jsx)("h2", { id: E, className: "heading-md", children: a })), (C[3] = E), (C[4] = c))
          : (c = C[4]),
        C[5] !== T
          ? ((d = T.formatMessage({ id: "shopping.forYou.previousDeals", defaultMessage: "Previous deals" })),
            (C[5] = T),
            (C[6] = d))
          : (d = C[6]),
        C[7] !== Y ? ((f = () => Y(-1)), (C[7] = Y), (C[8] = f)) : (f = C[8]),
        C[9] === Symbol.for("react.memo_cache_sentinel") ? ((g = (0, s.jsx)(_.z_d, {})), (C[9] = g)) : (g = C[9]),
        C[10] !== d || C[11] !== f
          ? ((p = (0, s.jsx)(u.$, {
              color: "secondary",
              radius: "full",
              uniform: !0,
              "aria-label": d,
              onClick: f,
              children: g,
            })),
            (C[10] = d),
            (C[11] = f),
            (C[12] = p))
          : (p = C[12]),
        C[13] !== T
          ? ((m = T.formatMessage({ id: "shopping.forYou.nextDeals", defaultMessage: "Next deals" })),
            (C[13] = T),
            (C[14] = m))
          : (m = C[14]),
        C[15] !== Y ? ((h = () => Y(1)), (C[15] = Y), (C[16] = h)) : (h = C[16]),
        C[17] === Symbol.for("react.memo_cache_sentinel") ? ((y = (0, s.jsx)(_.uM3, {})), (C[17] = y)) : (y = C[17]),
        C[18] !== m || C[19] !== h
          ? ((j = (0, s.jsx)(u.$, {
              color: "secondary",
              radius: "full",
              uniform: !0,
              "aria-label": m,
              onClick: h,
              children: y,
            })),
            (C[18] = m),
            (C[19] = h),
            (C[20] = j))
          : (j = C[20]),
        C[21] !== j || C[22] !== p
          ? ((w = (0, s.jsxs)("div", { className: "flex gap-2", children: [p, j] })),
            (C[21] = j),
            (C[22] = p),
            (C[23] = w))
          : (w = C[23]),
        C[24] !== w || C[25] !== c
          ? ((k = (0, s.jsxs)("div", { className: "flex items-center justify-between gap-3", children: [c, w] })),
            (C[24] = w),
            (C[25] = c),
            (C[26] = k))
          : (k = C[26]),
        C[27] !== A ? ((N = A.map(ex)), (C[27] = A), (C[28] = N)) : (N = C[28]),
        C[29] !== N
          ? ((S = (0, s.jsx)("div", {
              ref: I,
              className: "relative flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-2",
              children: N,
            })),
            (C[29] = N),
            (C[30] = S))
          : (S = C[30]),
        C[31] !== k || C[32] !== S || C[33] !== E
          ? ((M = (0, s.jsxs)("section", {
              className: "flex min-w-0 flex-col gap-4",
              "aria-labelledby": E,
              children: [k, S],
            })),
            (C[31] = k),
            (C[32] = S),
            (C[33] = E),
            (C[34] = M))
          : (M = C[34]),
        M
      )
    }
    function ex(e) {
      return (0, s.jsx)(
        "div",
        {
          className: "min-w-0 shrink-0 basis-40 snap-start sm:basis-48 xl:basis-56",
          children: (0, s.jsx)(L, { item: e }),
        },
        e.id,
      )
    }
    var ey = a("CMv2"),
      e_ = a("meUz"),
      ev = a("yxN2"),
      eb = a("ecE5")
    function ej(e) {
      let t,
        a,
        n,
        l,
        i,
        o = (0, r.c)(16),
        { connectorId: c, open: d, onOpenChange: u, onConnected: f } = e
      o[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { hostId: e_.iwv }), (o[0] = t)) : (t = o[0])
      let { handleAppConnectOAuthStarted: g, handleAppConnected: p } = (0, ev.t)(t)
      o[1] !== c
        ? ((a = { connectorId: c, redirectAfter: "/shopping", oauthReferrer: "shopping_gmail" }),
          (o[1] = c),
          (o[2] = a))
        : (a = o[2])
      let m = a,
        h = d ? c : void 0
      return (
        o[3] !== m || o[4] !== g
          ? ((n = (e) => {
              g({ ...e, appConnectOptions: m })
            }),
            (o[3] = m),
            (o[4] = g),
            (o[5] = n))
          : (n = o[5]),
        o[6] !== c || o[7] !== p || o[8] !== f
          ? ((l = async () => {
              ;(p(c), await f())
            }),
            (o[6] = c),
            (o[7] = p),
            (o[8] = f),
            (o[9] = l))
          : (l = o[9]),
        o[10] !== m || o[11] !== u || o[12] !== h || o[13] !== n || o[14] !== l
          ? ((i = (0, s.jsx)(eb.Z, {
              isAppInstall: !0,
              app: null,
              connectorId: h,
              appConnectOptions: m,
              hostId: e_.iwv,
              postConnectSource: null,
              waitForConnectedHandler: !0,
              getOAuthResumeContext: ew,
              onOAuthStarted: n,
              onConnected: l,
              onOpenChange: u,
            })),
            (o[10] = m),
            (o[11] = u),
            (o[12] = h),
            (o[13] = n),
            (o[14] = l),
            (o[15] = i))
          : (i = o[15]),
        i
      )
    }
    function ew() {
      return { returnTo: "/shopping" }
    }
    var ek = a("OiCI"),
      eN = a("ygu7"),
      eS = a("CV1W")
    function eM(e) {
      let t,
        a,
        o,
        d,
        f,
        g,
        p,
        m = (0, r.c)(23),
        { status: h, onConnected: x } = e,
        y = (0, n.gh)(v.u),
        _ = (0, c.Zp)(),
        [b, j] = (0, l.useState)(!1),
        [w, k] = (0, l.useState)("idle")
      if ("disconnected" !== h && "reconnect_required" !== h) return null
      let N = "reconnect_required" === h
      m[0] !== _ || m[1] !== y
        ? ((t = async () => {
            let e = y.get(ek.tT),
              t = y.get(O.PO).authenticatedUserId
            if (null != e && null != t) {
              k("loading")
              try {
                let a = await (0, eN.NG)(y, ey.$G)
                if (y.get(ek.tT) !== e || y.get(O.PO).authenticatedUserId !== t) return void k("idle")
                if (null == a) return void k("failed")
                ;(await _((0, eS.i4)(a, "apps", ey.$G)), k("idle"))
              } catch {
                k("failed")
              }
            }
          }),
          (m[0] = _),
          (m[1] = y),
          (m[2] = t))
        : (t = m[2])
      let S = t,
        M = b || "loading" === w,
        C = "loading" === w,
        A = N ? void 0 : "dialog"
      return (
        m[3] !== S || m[4] !== N
          ? ((a = () => {
              N ? S() : j(!0)
            }),
            (m[3] = S),
            (m[4] = N),
            (m[5] = a))
          : (a = m[5]),
        m[6] !== N
          ? ((o = N
              ? (0, s.jsx)(i.A, {
                  id: "shopping.forYou.manageGmailConnection",
                  defaultMessage: "Manage Gmail connection",
                })
              : (0, s.jsx)(i.A, { id: "shopping.forYou.connectGmail", defaultMessage: "Connect Gmail" })),
            (m[6] = N),
            (m[7] = o))
          : (o = m[7]),
        m[8] !== M || m[9] !== C || m[10] !== A || m[11] !== a || m[12] !== o
          ? ((d = (0, s.jsx)(u.$, {
              color: "secondary",
              disabled: M,
              loading: C,
              "aria-haspopup": A,
              onClick: a,
              children: o,
            })),
            (m[8] = M),
            (m[9] = C),
            (m[10] = A),
            (m[11] = a),
            (m[12] = o),
            (m[13] = d))
          : (d = m[13]),
        m[14] !== w
          ? ((f =
              "failed" === w
                ? (0, s.jsx)("p", {
                    role: "alert",
                    children: (0, s.jsx)(i.A, {
                      id: "shopping.forYou.gmailSettingsFailed",
                      defaultMessage: "Couldn\u2019t open Gmail settings. Try again",
                    }),
                  })
                : null),
            (m[14] = w),
            (m[15] = f))
          : (f = m[15]),
        m[16] !== x || m[17] !== b
          ? ((g = (0, s.jsx)(ej, { connectorId: ey.$G, open: b, onOpenChange: j, onConnected: x })),
            (m[16] = x),
            (m[17] = b),
            (m[18] = g))
          : (g = m[18]),
        m[19] !== d || m[20] !== f || m[21] !== g
          ? ((p = (0, s.jsxs)(s.Fragment, { children: [d, f, g] })), (m[19] = d), (m[20] = f), (m[21] = g), (m[22] = p))
          : (p = m[22]),
        p
      )
    }
    function eC(e) {
      let t,
        a,
        n,
        l = (0, r.c)(37),
        { state: c, onLoad: d, onCheck: f, onCancel: g, onOpenEmail: p } = e,
        m = (0, o.A)(),
        h = c.page?.gmail_state ?? c.entryStatus
      if (c.page?.gmail_state === "connected") {
        let e, a, r, n
        ;(l[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)("h2", {
              className: "heading-md",
              children: (0, s.jsx)(i.A, { id: "shopping.forYou.emailCardTitle", defaultMessage: "Your email offers" }),
            })),
            (l[0] = e))
          : (e = l[0]),
          l[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, s.jsx)("p", {
                className: "text-sm text-secondary",
                children: (0, s.jsx)(i.A, {
                  id: "shopping.forYou.emailCardDescription",
                  defaultMessage: "Explore offers from your connected Gmail",
                }),
              })),
              (l[1] = a))
            : (a = l[1]),
          l[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((r = (0, s.jsx)(i.A, { id: "shopping.forYou.openEmail", defaultMessage: "View email offers" })),
              (l[2] = r))
            : (r = l[2]),
          l[3] !== p
            ? ((n = (0, s.jsxs)(s.Fragment, {
                children: [e, a, (0, s.jsx)(u.$, { color: "secondary", onClick: p, children: r })],
              })),
              (l[3] = p),
              (l[4] = n))
            : (n = l[4]),
          (t = n))
      } else if (c.loading || c.refreshingGmail) {
        let e, a, r
        ;(l[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)("p", {
              role: "status",
              children: (0, s.jsx)(i.A, {
                id: "shopping.forYou.loading",
                defaultMessage: "Loading your recommendations\u2026",
              }),
            })),
            (l[5] = e))
          : (e = l[5]),
          l[6] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, s.jsx)(i.A, { id: "shopping.forYou.stop", defaultMessage: "Stop" })), (l[6] = a))
            : (a = l[6]),
          l[7] !== g
            ? ((r = (0, s.jsxs)(s.Fragment, {
                children: [e, (0, s.jsx)(u.$, { color: "secondary", onClick: g, children: a })],
              })),
              (l[7] = g),
              (l[8] = r))
            : (r = l[8]),
          (t = r))
      } else if ("checking" === h) {
        let e
        ;(l[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)("p", {
              role: "status",
              children: (0, s.jsx)(i.A, {
                id: "shopping.forYou.checking",
                defaultMessage: "Checking your Gmail connection\u2026",
              }),
            })),
            (l[9] = e))
          : (e = l[9]),
          (t = e))
      } else if ("connected" === h) {
        let e, a, r, n, o, f, g
        ;(l[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)("h2", {
              className: "heading-md",
              children: (0, s.jsx)(i.A, { id: "shopping.forYou.readyTitle", defaultMessage: "Find deals for you" }),
            })),
            (l[10] = e))
          : (e = l[10]),
          l[11] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, s.jsx)("p", {
                className: "text-sm text-secondary",
                children: (0, s.jsx)(i.A, {
                  id: "shopping.forYou.readyDescription",
                  defaultMessage:
                    "Gmail is connected. Find deals and picks inspired by your purchases and favorite brands",
                }),
              })),
              (l[11] = a))
            : (a = l[11]),
          l[12] !== c.pageError
            ? ((r = c.pageError
                ? (0, s.jsx)("p", {
                    role: "alert",
                    className: "text-sm text-secondary",
                    children: (0, s.jsx)(i.A, {
                      id: "shopping.forYou.failed",
                      defaultMessage: "We couldn't load these deals. Please try again",
                    }),
                  })
                : null),
              (l[12] = c.pageError),
              (l[13] = r))
            : (r = l[13]),
          l[14] !== c.cancelled
            ? ((n = c.cancelled
                ? (0, s.jsx)("p", {
                    role: "status",
                    children: (0, s.jsx)(i.A, { id: "shopping.forYou.stopped", defaultMessage: "Stopped" }),
                  })
                : null),
              (l[14] = c.cancelled),
              (l[15] = n))
            : (n = l[15]),
          l[16] === Symbol.for("react.memo_cache_sentinel")
            ? ((o = (0, s.jsx)(i.A, { id: "shopping.forYou.load", defaultMessage: "Load recommendations" })),
              (l[16] = o))
            : (o = l[16]),
          l[17] !== d
            ? ((f = (0, s.jsx)(u.$, { color: "primary", onClick: d, children: o })), (l[17] = d), (l[18] = f))
            : (f = l[18]),
          l[19] !== r || l[20] !== n || l[21] !== f
            ? ((g = (0, s.jsxs)(s.Fragment, { children: [e, a, r, n, f] })),
              (l[19] = r),
              (l[20] = n),
              (l[21] = f),
              (l[22] = g))
            : (g = l[22]),
          (t = g))
      } else if ("disconnected" === h || "reconnect_required" === h) {
        let e, a, r
        ;(l[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)("h2", {
              className: "heading-md",
              children: (0, s.jsx)(i.A, { id: "shopping.forYou.connectTitle", defaultMessage: "Connect Gmail" }),
            })),
            (l[23] = e))
          : (e = l[23]),
          l[24] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, s.jsx)("p", {
                className: "text-sm text-secondary",
                children: (0, s.jsx)(i.A, {
                  id: "shopping.forYou.connectDescription",
                  defaultMessage: "Connect Gmail for deals and picks inspired by your purchases and favorite brands",
                }),
              })),
              (l[24] = a))
            : (a = l[24]),
          l[25] !== f || l[26] !== h
            ? ((r = (0, s.jsxs)(s.Fragment, { children: [e, a, (0, s.jsx)(eM, { status: h, onConnected: f })] })),
              (l[25] = f),
              (l[26] = h),
              (l[27] = r))
            : (r = l[27]),
          (t = r))
      } else {
        let e, a, r
        ;(l[28] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)("p", {
              role: "alert",
              children: (0, s.jsx)(i.A, {
                id: "shopping.forYou.checkFailed",
                defaultMessage: "We couldn't check your Gmail connection. Please try again",
              }),
            })),
            (l[28] = e))
          : (e = l[28]),
          l[29] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, s.jsx)(i.A, { id: "shopping.forYou.retry", defaultMessage: "Try again" })), (l[29] = a))
            : (a = l[29]),
          l[30] !== f
            ? ((r = (0, s.jsxs)(s.Fragment, {
                children: [e, (0, s.jsx)(u.$, { color: "secondary", onClick: f, children: a })],
              })),
              (l[30] = f),
              (l[31] = r))
            : (r = l[31]),
          (t = r))
      }
      return (
        l[32] !== m
          ? ((a = m.formatMessage({ id: "shopping.forYou.gmailRegion", defaultMessage: "Gmail" })),
            (l[32] = m),
            (l[33] = a))
          : (a = l[33]),
        l[34] !== t || l[35] !== a
          ? ((n = (0, s.jsx)("section", {
              className: "flex min-w-0 flex-col items-start gap-4 rounded-xl border border-default p-4",
              "aria-label": a,
              children: t,
            })),
            (l[34] = t),
            (l[35] = a),
            (l[36] = n))
          : (n = l[36]),
        n
      )
    }
    var eA = a("i5ac"),
      eP = a.n(eA),
      eT = a("Nwp9")
    let eI = d.Ikc({ id: d.YjP().min(1), received_at: d.YjP(), expires_at: d.YjP().nullish(), saved_at: d.aig() }),
      eE = d.YOg(eI),
      eY = (0, eT.Kn)(({ accountId: e, userId: t }) => `shopping-for-you-email:${JSON.stringify([e, t])}`, void 0),
      eF = (0, n.T1)(q.GD, (e, { scope: t, derived: a }) => {
        let s = a((t, { scope: a }) => {
          let s = eE.safeParse(a.get(eY, e))
          if (!s.success) return []
          let r = Date.now()
          return s.data
            .filter(
              (e) => e.saved_at <= r && r - e.saved_at < 2592e6 && (!e.expires_at || Date.parse(e.expires_at) > r),
            )
            .slice(0, 50)
        })
        return {
          references$: s,
          toggle(a) {
            let r = t.get(s),
              n = r.find((e) => e.id === a.id || e.id === a.source_id)
            t.set(
              eY,
              e,
              n
                ? r.filter((e) => e.id !== n.id)
                : [
                    { id: a.id, received_at: a.received_at, expires_at: a.expires_at, saved_at: Date.now() },
                    ...r,
                  ].slice(0, 50),
            )
          },
          remove(a) {
            t.set(
              eY,
              e,
              t.get(s).filter((e) => e.id !== a),
            )
          },
        }
      })
    function eR(e, t) {
      e.set(eY, t, [])
    }
    let eD = d.Ikc({ data: d.YjP().min(1), version: d.YjP().min(1) }),
      eU = d.Ikc({ detail: d.euz("for_you_updating") }),
      eG = (0, n.T1)(
        q.GD,
        (e, { signal: t, scope: a }) => {
          let s = !0,
            r = null,
            n = null,
            l = null,
            i = null,
            o = !1,
            c = null,
            d = [],
            u = t(eL(), {
              onMount: (t) => {
                ;((s = !1), t(eL()))
                let r = !1,
                  n = a.watch(({ get: a }) => {
                    let s = a(O.PO)
                    s.authLoading ||
                    "chatgpt" !== s.authMethod ||
                    !s.hasChatGptToken ||
                    s.authenticatedAccountId !== e.accountId ||
                    s.authenticatedUserId !== e.userId
                      ? ((r = !1), _(), t(eL()))
                      : r || ((r = !0), v())
                  })
                return () => {
                  ;((s = !0), n(), _(), t(eL()))
                }
              },
            }),
            f = { "ChatGPT-Account-ID": e.accountId },
            g = { accountId: e.accountId, userId: e.userId }
          function p() {
            let t = a.get(O.PO)
            return (
              !s &&
              !t.authLoading &&
              "chatgpt" === t.authMethod &&
              !0 === t.hasChatGptToken &&
              t.authenticatedAccountId === e.accountId &&
              t.authenticatedUserId === e.userId
            )
          }
          function m(e) {
            p() && a.set(u, (t) => ({ ...t, ...e }))
          }
          function h(e) {
            if (e.signal.aborted || !p()) throw new DOMException("The shopping account changed", "AbortError")
          }
          function x(e) {
            return p() && n === e
          }
          function y() {
            ;(r?.abort(), (r = null), n?.abort(), l?.abort(), (n = null), (l = null), (c = null))
          }
          function _() {
            ;(i?.abort(), (i = null), y(), (d = []), (o = !1))
          }
          async function v() {
            if (!p()) return
            r?.abort()
            let t = new AbortController()
            ;((r = t), m({ entryStatus: "checking" }))
            try {
              let s = await B.Request.safeGet("/shopping/for-you/gmail", {
                additionalHeaders: f,
                expectedIdentity: g,
                assertRequestCurrent: () => h(t),
                signal: t.signal,
              })
              if (!p() || r !== t) return
              if ("disconnected" === s.gmail_state || "reconnect_required" === s.gmail_state) {
                ;(_(), eR(a, e), m({ ...eL(), entryStatus: s.gmail_state }))
                return
              }
              m({ entryStatus: s.gmail_state ?? "unavailable" })
            } catch (e) {
              p() && r === t && !t.signal.aborted && (b(e), m({ entryStatus: "unavailable" }))
            } finally {
              r === t && (r = null)
            }
          }
          function b(t) {
            return (
              !!z.FetchError.hasStatus(t, 401, 403, 404, 409) &&
              (_(), eR(a, e), m({ ...eL(), entryStatus: "unavailable", pageError: !0 }), !0)
            )
          }
          function j() {
            return {
              excluded_product_ids: [...new Set(d.map((e) => e.productId))].join(","),
              excluded_offer_ids: [...new Set(d.map((e) => e.offerId))].join(","),
            }
          }
          function w(e) {
            for (let t of e) {
              let e = t.deal.offer_id
              !t.id ||
                t.id.length > 256 ||
                t.id.includes(",") ||
                !e ||
                e.length > 512 ||
                e.includes(",") ||
                (d = d.filter((a) => a.productId !== t.id || a.offerId !== e)).push({ productId: t.id, offerId: e })
            }
            for (; d.length > 0;) {
              let e = j()
              if (d.length <= 90 && e.excluded_product_ids.length + e.excluded_offer_ids.length <= 16384) break
              d.shift()
            }
          }
          async function k(t = !0, s = !1, y, v) {
            if (!p() || a.get(u).selectingProfile) return
            ;(i?.abort(),
              (i = null),
              r?.abort(),
              (r = null),
              t && (o = !1),
              (c = { refresh: s, preference: y, taskId: v }),
              n?.abort())
            let M = new AbortController()
            ;((n = M),
              m({
                loading: !0,
                loadingMore: !1,
                pageError: !1,
                cancelled: !1,
                loadingProfileTasks: !1,
                profileTaskError: null,
              }))
            try {
              let t = null
              if (!a.get(u).profileTasksUnavailable) {
                let e = await N(M)
                ;(h(M), e && (t = a.get(u).profileTasks))
              }
              let r = v ?? (t?.selected_task_id == null ? t?.tasks[0]?.task_id : void 0)
              if (null != r) {
                ;(l?.abort(), (l = null), m({ selectingProfile: !0, refreshingGmail: !1 }))
                try {
                  let e = await B.Request.safePost("/shopping/for-you/profile-selection", {
                    requestBody: { task_id: r },
                    additionalHeaders: f,
                    expectedIdentity: g,
                    assertRequestCurrent: () => h(M),
                    signal: M.signal,
                  })
                  ;(h(M),
                    (d = []),
                    m({
                      profileTasks: { tasks: t?.tasks ?? [], selected_task_id: e.task_id },
                      page: null,
                      items: [],
                      selectingProfile: !1,
                    }),
                    (c = { refresh: !0, preference: y }))
                } catch (e) {
                  if (x(M) && !M.signal.aborted) {
                    let t = z.FetchError.hasStatus(e, 422)
                    ;((c = null),
                      m({
                        profileTaskError: t ? "not_applied" : "selection",
                        loading: !1,
                        selectingProfile: !1,
                        profileTasks: null,
                        page: null,
                        items: [],
                      }))
                  }
                  return
                }
              }
              let n = await eq(
                () =>
                  void 0 !== y
                    ? B.Request.safePost("/shopping/for-you", {
                        requestBody: {
                          refresh: !0,
                          preference: y,
                          excluded_product_ids: [...new Set(d.map((e) => e.productId))],
                          excluded_offer_ids: [...new Set(d.map((e) => e.offerId))],
                        },
                        additionalHeaders: f,
                        expectedIdentity: g,
                        assertRequestCurrent: () => h(M),
                        signal: M.signal,
                      })
                    : B.Request.safeGet("/shopping/for-you", {
                        parameters: s || null != r ? { query: { refresh: !0, ...j() } } : void 0,
                        additionalHeaders: f,
                        expectedIdentity: g,
                        assertRequestCurrent: () => h(M),
                        signal: M.signal,
                      }),
                M.signal,
              )
              if (!x(M)) return
              if (!en(n) && ("disconnected" === n.gmail_state || "reconnect_required" === n.gmail_state)) {
                ;(_(), eR(a, e), m({ ...eL(), entryStatus: n.gmail_state }))
                return
              }
              "connected" !== n.gmail_state && eR(a, e)
              let i = r ?? t?.selected_task_id,
                p = n.dream_inputs?.filter(
                  (e) => "shopping_profile_v1_retrieval" === e.source || "shopping_profile_v1_ranking" === e.source,
                )
              if (i && n.snapshot_id && (!p?.length || p.some((e) => e.task_id !== i))) {
                ;((c = null), m({ page: null, items: [], loading: !1, profileTaskError: "not_applied" }))
                return
              }
              ;(!n.needs_gmail_refresh || eO(n)) && (c = null)
              let b = a.get(u).page
              null != c &&
                "connected" === n.gmail_state &&
                n.needs_gmail_refresh &&
                !n.snapshot_id &&
                b?.gmail_state === "connected" &&
                b.snapshot_id &&
                (n = { ...b, needs_gmail_refresh: !0 })
              let k = (n = eB(n)).items ?? []
              ;(w(k),
                m({
                  page: n,
                  items: k,
                  loading: !1,
                  recommendationsUpdated: !1,
                  entryStatus: n.gmail_state ?? "unavailable",
                }),
                "connected" === n.gmail_state && n.needs_gmail_refresh && !o && S())
            } catch (e) {
              !x(M) || M.signal.aborted || b(e) || m({ loading: !1, pageError: !0 })
            } finally {
              n === M && ((n = null), m({ selectingProfile: !1 }))
            }
          }
          async function N(e) {
            m({ loadingProfileTasks: !0 })
            try {
              let t = await B.Request.safeGet("/shopping/for-you/profile-tasks", {
                additionalHeaders: f,
                expectedIdentity: g,
                assertRequestCurrent: () => h(e),
                signal: e.signal,
              })
              return (h(e), m({ profileTasks: t, profileTasksUnavailable: !1, profileTaskError: null }), !0)
            } catch (t) {
              if ((h(e), z.FetchError.hasStatus(t, 403, 404)))
                return (m({ profileTasks: null, profileTasksUnavailable: !0, profileTaskError: null }), !1)
              if (
                (m({ profileTasks: null, profileTaskError: "list" }),
                t instanceof z.FetchError && (429 === t.status || t.status >= 500))
              )
                return !1
              throw t
            } finally {
              e.signal.aborted || m({ loadingProfileTasks: !1 })
            }
          }
          async function S() {
            if (!p() || l || a.get(u).selectingProfile) return
            ;(n?.abort(), (n = null), (o = !0))
            let t = new AbortController()
            ;((l = t), m({ refreshingGmail: !0, loading: !1, loadingMore: !1, gmailError: !1, cancelled: !1 }))
            try {
              let s = await eq(
                () =>
                  B.Request.safePost("/shopping/for-you/gmail-refresh", {
                    additionalHeaders: f,
                    expectedIdentity: g,
                    assertRequestCurrent: () => h(t),
                    signal: t.signal,
                  }),
                t.signal,
              )
              if (!p() || l !== t) return
              let r = a.get(u)
              if (((l = null), "unavailable" === s.gmail_state || null == s.gmail_state))
                return void m({ refreshingGmail: !1, gmailError: !0, entryStatus: "unavailable" })
              if ("connected" !== s.gmail_state) {
                ;(_(),
                  eR(a, e),
                  m({ ...eL(), entryStatus: s.gmail_state ?? "unavailable", page: { gmail_state: s.gmail_state } }),
                  en(r.page) && (await k(!1)))
                return
              }
              ;(m({
                refreshingGmail: !1,
                entryStatus: s.gmail_state,
                page: {
                  ...r.page,
                  gmail_state: s.gmail_state,
                  email_offers: s.email_offers,
                  email_offers_status: s.email_offers_status,
                  shopping_signals_status: s.shopping_signals_status,
                  refreshed_at: s.refreshed_at,
                  needs_gmail_refresh: !1,
                },
              }),
                null == c || (!c.refresh && (r.items.length || e$(r.page)))
                  ? s.updated && eO(r.page) && m({ recommendationsUpdated: !0 })
                  : await k(!1, c.refresh, c.preference, c.taskId))
            } catch (e) {
              !p() || l !== t || t.signal.aborted || b(e) || m({ gmailError: !0 })
            } finally {
              l === t && ((l = null), m({ refreshingGmail: !1 }))
            }
          }
          return {
            state$: u,
            checkGmail: v,
            loadFirst: k,
            loadMore: async function () {
              if (!p()) return
              let t = a.get(u)
              if (!t.page?.snapshot_id || !t.page.next_cursor || t.loading || t.loadingMore) return
              let s = new AbortController()
              ;((n = s), m({ loadingMore: !0, pageError: !1, cancelled: !1 }))
              try {
                let r = await eq(
                    () =>
                      B.Request.safeGet("/shopping/for-you", {
                        parameters: { query: { cursor: t.page?.next_cursor } },
                        additionalHeaders: f,
                        expectedIdentity: g,
                        assertRequestCurrent: () => h(s),
                        signal: s.signal,
                      }),
                    s.signal,
                  ),
                  n = a.get(u).page
                if (!x(s) || null == n || n.snapshot_id !== t.page.snapshot_id) return
                if (!en(r) && ("disconnected" === r.gmail_state || "reconnect_required" === r.gmail_state)) {
                  ;(_(), eR(a, e), m({ ...eL(), entryStatus: r.gmail_state }))
                  return
                }
                if (t.page.snapshot_id !== r.snapshot_id)
                  return void m({ loadingMore: !1, pageError: !0, recommendationsUpdated: !0 })
                let l = eB({
                    ...r,
                    items: eP()([...(t.page.items ?? []), ...(r.items ?? [])], "id"),
                    email_offers: n.email_offers,
                    email_offers_status: n.email_offers_status,
                    shopping_signals_status: n.shopping_signals_status,
                    refreshed_at: n.refreshed_at,
                    needs_gmail_refresh: n.needs_gmail_refresh,
                  }),
                  i = l.items ?? []
                ;(w(i), m({ page: l, items: i, loadingMore: !1 }))
              } catch (e) {
                !x(s) || s.signal.aborted || b(e) || m({ loadingMore: !1, pageError: !0 })
              } finally {
                n === s && (n = null)
              }
            },
            refreshGmail: S,
            loadProfileTasks: async function () {
              if (!p() || a.get(u).loading || a.get(u).selectingProfile) return
              i?.abort()
              let e = new AbortController()
              i = e
              try {
                await N(e)
              } catch (t) {
                !e.signal.aborted && p() && b(t)
              } finally {
                i === e && (i = null)
              }
            },
            selectProfileTask: (e, t) => k(!0, !0, t?.trim(), e),
            refresh: (e) => k(!0, !0, e?.trim()),
            cancel: () => {
              let e = a.get(u).selectingProfile
              ;(y(),
                m({
                  loading: !1,
                  loadingMore: !1,
                  refreshingGmail: !1,
                  cancelled: !0,
                  loadingProfileTasks: !1,
                  selectingProfile: !1,
                  ...(e ? { profileTasks: null, page: null, items: [], profileTaskError: "selection" } : {}),
                }))
            },
          }
        },
        { autoDispose: !0 },
      )
    function eL() {
      return {
        entryStatus: "checking",
        page: null,
        items: [],
        loading: !1,
        loadingMore: !1,
        refreshingGmail: !1,
        pageError: !1,
        gmailError: !1,
        recommendationsUpdated: !1,
        cancelled: !1,
        profileTasks: null,
        loadingProfileTasks: !1,
        profileTasksUnavailable: !1,
        selectingProfile: !1,
        profileTaskError: null,
      }
    }
    function e$(e) {
      return !!(e?.recommendations?.length || e?.currency_assumed_items?.length)
    }
    function eO(e) {
      return null != e && !!(e.snapshot_id || e.planned_queries?.length || e.items?.length || e$(e))
    }
    function eB(e) {
      return {
        ...e,
        items: e.items?.filter((e) => eD.safeParse(e.product.product_lookup_key).success),
        recommendations: e.recommendations?.filter((e) => eD.safeParse(e.product.product_lookup_key).success),
        currency_assumed_items: e.currency_assumed_items?.filter(
          (e) => eD.safeParse(e.product.product_lookup_key).success,
        ),
      }
    }
    async function eq(e, t) {
      for (; !t.aborted;)
        try {
          return await e()
        } catch (e) {
          if (
            !(function (e) {
              if (!z.FetchError.hasStatus(e, 429)) return !1
              if (null != e.errorCode) return "for_you_updating" === e.errorCode
              try {
                return eU.safeParse(JSON.parse(e.message)).success
              } catch {
                return !1
              }
            })(e)
          )
            throw e
          await new Promise((e, a) => {
            let s = () => {
                ;(clearTimeout(r), a(new DOMException("The shopping request was cancelled", "AbortError")))
              },
              r = setTimeout(() => {
                ;(t.removeEventListener("abort", s), e())
              }, 5e3)
            ;(t.addEventListener("abort", s, { once: !0 }), t.aborted && s())
          })
        }
      throw t.reason
    }
    var ez = a("uuN8"),
      eV = a("okCa"),
      eK = a("sMz9")
    function eH(e) {
      let t,
        a,
        n,
        c,
        d,
        f,
        g,
        p,
        h,
        x,
        y,
        _ = (0, r.c)(69),
        {
          offers: v,
          unavailable: b,
          updatedAt: j,
          busy: w,
          error: k,
          savedIds: N,
          onToggleSaved: S,
          onRefresh: M,
          onStop: C,
        } = e,
        A = (0, o.A)(),
        [P, T] = (0, l.useState)(""),
        [I, E] = (0, l.useState)("all")
      if (
        _[0] !== w ||
        _[1] !== I ||
        _[2] !== k ||
        _[3] !== A ||
        _[4] !== v ||
        _[5] !== M ||
        _[6] !== C ||
        _[7] !== S ||
        _[8] !== P ||
        _[9] !== N ||
        _[10] !== b ||
        _[11] !== j
      ) {
        let e, r, l, o, x, y, Y, F, R
        ;(_[21] !== I || _[22] !== P
          ? ((e = (e) =>
              ("all" === I || e.category === I) &&
              `${e.title} ${e.merchant} ${e.category}`.toLocaleLowerCase().includes(P.trim().toLocaleLowerCase())),
            (_[21] = I),
            (_[22] = P),
            (_[23] = e))
          : (e = _[23]),
          (t = v.filter(e)),
          (a = "flex flex-col gap-6"),
          (n = "shopping-email-title"),
          _[24] === Symbol.for("react.memo_cache_sentinel")
            ? ((r = (0, s.jsx)("h2", {
                id: "shopping-email-title",
                className: "heading-md",
                children: (0, s.jsx)(i.A, {
                  id: "shopping.forYou.email.title",
                  defaultMessage: "Deals from your inbox",
                }),
              })),
              (_[24] = r))
            : (r = _[24]),
          _[25] === Symbol.for("react.memo_cache_sentinel")
            ? ((l = (0, s.jsxs)("div", {
                className: "flex flex-col gap-2",
                children: [
                  r,
                  (0, s.jsx)("p", {
                    className: "text-sm text-secondary",
                    children: (0, s.jsx)(i.A, {
                      id: "shopping.forYou.email.description",
                      defaultMessage: "Promotions from your recent emails. Offers are not verified",
                    }),
                  }),
                ],
              })),
              (_[25] = l))
            : (l = _[25]),
          _[26] !== A || _[27] !== j
            ? ((o = j
                ? (0, s.jsx)("span", {
                    className: "text-sm text-secondary",
                    children: (0, s.jsx)(i.A, {
                      id: "shopping.forYou.email.updated",
                      defaultMessage: "Updated {time}",
                      values: { time: A.formatTime(j) },
                    }),
                  })
                : null),
              (_[26] = A),
              (_[27] = j),
              (_[28] = o))
            : (o = _[28]),
          _[29] !== o
            ? ((c = (0, s.jsxs)("div", {
                className: "flex flex-wrap items-start justify-between gap-4",
                children: [l, o],
              })),
              (_[29] = o),
              (_[30] = c))
            : (c = _[30]),
          _[31] !== w || _[32] !== M || _[33] !== C
            ? ((x = w
                ? (0, s.jsx)(u.$, {
                    color: "secondary",
                    onClick: C,
                    children: (0, s.jsx)(i.A, { id: "shopping.forYou.stop", defaultMessage: "Stop" }),
                  })
                : (0, s.jsx)(u.$, {
                    color: "secondary",
                    onClick: M,
                    children: (0, s.jsx)(i.A, {
                      id: "shopping.forYou.email.find",
                      defaultMessage: "Find email offers",
                    }),
                  })),
              (_[31] = w),
              (_[32] = M),
              (_[33] = C),
              (_[34] = x))
            : (x = _[34]),
          _[35] !== w
            ? ((y = w
                ? (0, s.jsx)("p", {
                    role: "status",
                    className: "text-sm text-secondary",
                    children: (0, s.jsx)(i.A, {
                      id: "shopping.forYou.email.loading",
                      defaultMessage: "Finding email offers\u2026",
                    }),
                  })
                : null),
              (_[35] = w),
              (_[36] = y))
            : (y = _[36]),
          _[37] !== x || _[38] !== y
            ? ((d = (0, s.jsxs)("div", { className: "flex flex-wrap items-center gap-3", children: [x, y] })),
              (_[37] = x),
              (_[38] = y),
              (_[39] = d))
            : (d = _[39]),
          _[40] !== k || _[41] !== b
            ? ((f =
                k || b
                  ? (0, s.jsx)("p", {
                      role: "alert",
                      className: "text-sm text-secondary",
                      children: (0, s.jsx)(i.A, {
                        id: "shopping.forYou.email.failed",
                        defaultMessage: "Email offers couldn't be loaded. Try again",
                      }),
                    })
                  : null),
              (_[40] = k),
              (_[41] = b),
              (_[42] = f))
            : (f = _[42]),
          _[43] !== A
            ? ((Y = A.formatMessage({
                id: "shopping.forYou.email.searchLabel",
                defaultMessage: "Search email offers",
              })),
              (_[43] = A),
              (_[44] = Y))
            : (Y = _[44]),
          _[45] !== A
            ? ((F = A.formatMessage({
                id: "shopping.forYou.email.searchPlaceholder",
                defaultMessage: "Search offers or brands",
              })),
              (_[45] = A),
              (_[46] = F))
            : (F = _[46]),
          _[47] !== P || _[48] !== Y || _[49] !== F
            ? ((g = (0, s.jsx)(eV.s, {
                id: "shopping-email-search",
                label: Y,
                placeholder: F,
                searchQuery: P,
                onSearchQueryChange: T,
                autoFocus: !1,
              })),
              (_[47] = P),
              (_[48] = Y),
              (_[49] = F),
              (_[50] = g))
            : (g = _[50]),
          _[51] === Symbol.for("react.memo_cache_sentinel")
            ? ((R = Object.entries(eJ).map(eW)), (_[51] = R))
            : (R = _[51]),
          _[52] !== I
            ? ((p = (0, s.jsx)(m.t, { variant: "filter", scrollable: !0, selectedKey: I, onSelect: E, tabs: R })),
              (_[52] = I),
              (_[53] = p))
            : (p = _[53]),
          (h =
            t.length > 0
              ? (0, s.jsx)("div", {
                  className: "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3",
                  children: t.map((e) =>
                    (0, s.jsx)(
                      eQ,
                      { offer: e, saved: N.has(e.id) || N.has(e.source_id), onToggleSaved: () => S(e) },
                      e.id,
                    ),
                  ),
                })
              : null),
          (_[0] = w),
          (_[1] = I),
          (_[2] = k),
          (_[3] = A),
          (_[4] = v),
          (_[5] = M),
          (_[6] = C),
          (_[7] = S),
          (_[8] = P),
          (_[9] = N),
          (_[10] = b),
          (_[11] = j),
          (_[12] = t),
          (_[13] = a),
          (_[14] = n),
          (_[15] = c),
          (_[16] = d),
          (_[17] = f),
          (_[18] = g),
          (_[19] = p),
          (_[20] = h))
      } else
        ((t = _[12]),
          (a = _[13]),
          (n = _[14]),
          (c = _[15]),
          (d = _[16]),
          (f = _[17]),
          (g = _[18]),
          (p = _[19]),
          (h = _[20]))
      return (
        _[54] !== w || _[55] !== k || _[56] !== t.length || _[57] !== b
          ? ((x =
              0 !== t.length || w || k || b
                ? null
                : (0, s.jsx)("p", {
                    className: "text-sm text-secondary",
                    children: (0, s.jsx)(i.A, {
                      id: "shopping.forYou.email.empty",
                      defaultMessage: "No email offers match right now",
                    }),
                  })),
            (_[54] = w),
            (_[55] = k),
            (_[56] = t.length),
            (_[57] = b),
            (_[58] = x))
          : (x = _[58]),
        _[59] !== a ||
        _[60] !== n ||
        _[61] !== c ||
        _[62] !== d ||
        _[63] !== f ||
        _[64] !== g ||
        _[65] !== p ||
        _[66] !== h ||
        _[67] !== x
          ? ((y = (0, s.jsxs)("section", { className: a, "aria-labelledby": n, children: [c, d, f, g, p, h, x] })),
            (_[59] = a),
            (_[60] = n),
            (_[61] = c),
            (_[62] = d),
            (_[63] = f),
            (_[64] = g),
            (_[65] = p),
            (_[66] = h),
            (_[67] = x),
            (_[68] = y))
          : (y = _[68]),
        y
      )
    }
    function eW(e) {
      let [t, a] = e
      return { key: t, name: (0, s.jsx)(i.A, { ...a }) }
    }
    function eQ(e) {
      let t,
        a,
        n,
        c,
        d,
        f,
        g,
        p,
        m,
        h,
        x,
        y,
        _,
        v,
        b,
        j,
        w,
        k = (0, r.c)(44),
        { offer: N, saved: S, onToggleSaved: M } = e,
        C = (0, o.A)(),
        [A, P] = (0, l.useState)(!1),
        T = N.offer_url && N.image?.source_id === N.source_id ? N.image : null
      k[0] !== N.offer_url ? ((t = G(N.offer_url)), (k[0] = N.offer_url), (k[1] = t)) : (t = k[1])
      let Y = t
      k[2] !== N.source_url ? ((a = G(N.source_url)), (k[2] = N.source_url), (k[3] = a)) : (a = k[3])
      let F = a
      return (
        k[4] !== N.merchant
          ? ((n = (0, s.jsx)("p", { className: "text-xs text-secondary", children: N.merchant })),
            (k[4] = N.merchant),
            (k[5] = n))
          : (n = k[5]),
        k[6] !== N.title
          ? ((c = (0, s.jsx)("h3", { className: "text-base font-semibold wrap-anywhere", children: N.title })),
            (k[6] = N.title),
            (k[7] = c))
          : (c = k[7]),
        k[8] !== n || k[9] !== c
          ? ((d = (0, s.jsxs)("div", { className: "flex min-w-0 flex-col gap-1", children: [n, c] })),
            (k[8] = n),
            (k[9] = c),
            (k[10] = d))
          : (d = k[10]),
        k[11] !== S
          ? ((f = S
              ? (0, s.jsx)(i.A, { id: "shopping.forYou.email.unsave", defaultMessage: "Remove" })
              : (0, s.jsx)(i.A, { id: "shopping.forYou.email.save", defaultMessage: "Save" })),
            (k[11] = S),
            (k[12] = f))
          : (f = k[12]),
        k[13] !== M || k[14] !== S || k[15] !== f
          ? ((g = (0, s.jsx)(u.$, {
              color: "secondary",
              size: "actionSm",
              "aria-pressed": S,
              onClick: M,
              children: f,
            })),
            (k[13] = M),
            (k[14] = S),
            (k[15] = f),
            (k[16] = g))
          : (g = k[16]),
        k[17] !== d || k[18] !== g
          ? ((p = (0, s.jsxs)("div", { className: "flex items-start justify-between gap-3", children: [d, g] })),
            (k[17] = d),
            (k[18] = g),
            (k[19] = p))
          : (p = k[19]),
        k[20] !== T
          ? ((m = T ? (0, s.jsx)(eZ, { image: T }, `${T.source_id}:${T.url}`) : null), (k[20] = T), (k[21] = m))
          : (m = k[21]),
        k[22] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = (0, s.jsx)(I.E, {
              variant: "warning",
              children: (0, s.jsx)(i.A, {
                id: "shopping.forYou.email.unverified",
                defaultMessage: "Not verified \xb7 Email source",
              }),
            })),
            (k[22] = h))
          : (h = k[22]),
        k[23] !== C || k[24] !== N.expires_at
          ? ((x = N.expires_at
              ? (0, s.jsx)("p", {
                  className: "text-xs text-secondary",
                  children: (0, s.jsx)(i.A, {
                    id: "shopping.forYou.email.expires",
                    defaultMessage: "Email says offer ends {date}",
                    values: { date: C.formatDate(N.expires_at, { month: "short", day: "numeric" }) },
                  }),
                })
              : null),
            (k[23] = C),
            (k[24] = N.expires_at),
            (k[25] = x))
          : (x = k[25]),
        k[26] !== F
          ? ((y = F
              ? (0, s.jsx)(E.G, {
                  href: F,
                  initiator: "markdown_link_click",
                  appearance: "secondary",
                  children: (0, s.jsx)(i.A, { id: "shopping.forYou.email.source", defaultMessage: "From your email" }),
                })
              : null),
            (k[26] = F),
            (k[27] = y))
          : (y = k[27]),
        k[28] !== C || k[29] !== N.coupon_code
          ? ((_ = N.coupon_code
              ? (0, s.jsxs)("div", {
                  className: "flex min-w-0 items-center justify-between gap-2",
                  children: [
                    (0, s.jsx)("code", { className: "min-w-0 text-sm break-all select-text", children: N.coupon_code }),
                    (0, s.jsx)(ez.i, {
                      ariaLabel: C.formatMessage({
                        id: "shopping.forYou.email.copy",
                        defaultMessage: "Copy coupon code",
                      }),
                      onCopy: async () => {
                        let e = await (0, eK.lW)(N.coupon_code ?? "")
                        return (P(!e), e)
                      },
                    }),
                  ],
                })
              : null),
            (k[28] = C),
            (k[29] = N.coupon_code),
            (k[30] = _))
          : (_ = k[30]),
        k[31] !== A
          ? ((v = A
              ? (0, s.jsx)("p", {
                  role: "alert",
                  className: "text-xs text-secondary",
                  children: (0, s.jsx)(i.A, {
                    id: "shopping.forYou.email.copyError",
                    defaultMessage: "Couldn't copy the code. Try again",
                  }),
                })
              : null),
            (k[31] = A),
            (k[32] = v))
          : (v = k[32]),
        k[33] !== Y
          ? ((b = Y
              ? (0, s.jsx)(E.G, {
                  href: Y,
                  initiator: "markdown_link_click",
                  appearance: "button",
                  children: (0, s.jsx)(i.A, { id: "shopping.forYou.email.view", defaultMessage: "View offer" }),
                })
              : null),
            (k[33] = Y),
            (k[34] = b))
          : (b = k[34]),
        k[35] === Symbol.for("react.memo_cache_sentinel")
          ? ((j = (0, s.jsx)("p", {
              className: "text-xs text-secondary",
              children: (0, s.jsx)(i.A, {
                id: "shopping.forYou.email.terms",
                defaultMessage: "Advertised in email. Terms and eligibility apply",
              }),
            })),
            (k[35] = j))
          : (j = k[35]),
        k[36] !== x || k[37] !== y || k[38] !== _ || k[39] !== v || k[40] !== b || k[41] !== p || k[42] !== m
          ? ((w = (0, s.jsxs)("article", {
              className: "flex min-w-0 flex-col gap-4 rounded-xl border border-default p-4",
              children: [p, m, h, x, y, _, v, b, j],
            })),
            (k[36] = x),
            (k[37] = y),
            (k[38] = _),
            (k[39] = v),
            (k[40] = b),
            (k[41] = p),
            (k[42] = m),
            (k[43] = w))
          : (w = k[43]),
        w
      )
    }
    function eZ(e) {
      let t,
        a,
        n,
        c = (0, r.c)(8),
        { image: d } = e,
        f = (0, o.A)(),
        [g, p] = (0, l.useState)("idle")
      c[0] !== d.url
        ? ((a = G(d.url)), (t = a?.startsWith("https:")), (c[0] = d.url), (c[1] = t), (c[2] = a))
        : ((t = c[1]), (a = c[2]))
      let m = t
      return (
        c[3] !== m || c[4] !== f || c[5] !== g || c[6] !== a
          ? ((n = (0, s.jsx)("div", {
              className:
                "flex aspect-square w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-xl bg-artifact-photo-paper",
              children:
                "requested" === g && m
                  ? (0, s.jsx)("img", {
                      src: a ?? void 0,
                      alt: f.formatMessage({
                        id: "shopping.forYou.email.image",
                        defaultMessage: "Promotional email image",
                      }),
                      referrerPolicy: "no-referrer",
                      className: "block h-full w-full object-contain",
                      onError: () => p("failed"),
                    })
                  : (0, s.jsxs)(s.Fragment, {
                      children: [
                        (0, s.jsx)("p", {
                          className: "text-xs text-secondary",
                          children:
                            "failed" !== g && m
                              ? (0, s.jsx)(i.A, {
                                  id: "shopping.forYou.email.imageConsent",
                                  defaultMessage: "Remote email image",
                                })
                              : (0, s.jsx)(i.A, {
                                  id: "shopping.forYou.email.imageUnavailable",
                                  defaultMessage: "Image unavailable",
                                }),
                        }),
                        m
                          ? (0, s.jsx)(u.$, {
                              color: "secondary",
                              size: "actionSm",
                              onClick: () => p("requested"),
                              children: (0, s.jsx)(i.A, {
                                id: "shopping.forYou.email.loadImage",
                                defaultMessage: "Load images",
                              }),
                            })
                          : null,
                      ],
                    }),
            })),
            (c[3] = m),
            (c[4] = f),
            (c[5] = g),
            (c[6] = a),
            (c[7] = n))
          : (n = c[7]),
        n
      )
    }
    let eJ = (0, j.YK)({
      all: { id: "shopping.forYou.email.category.all", defaultMessage: "All" },
      clothing: { id: "shopping.forYou.email.category.clothing", defaultMessage: "Clothing" },
      shoes: { id: "shopping.forYou.email.category.shoes", defaultMessage: "Shoes" },
      home: { id: "shopping.forYou.email.category.home", defaultMessage: "Home" },
      tech: { id: "shopping.forYou.email.category.tech", defaultMessage: "Tech" },
    })
    var eX = a("jU86"),
      e0 = a("ahQQ"),
      e1 = a("XQDZ"),
      e2 = a("FFnF")
    let e5 = (0, eX.ER)("/library", "?tab=favorites")
    function e3(e) {
      let t,
        a,
        l,
        i,
        o = (0, r.c)(7),
        { accountId: c, userId: d } = e,
        u = (0, n.Ul)(P.PO),
        f = (0, n.Ul)(Y._),
        g = (0, R.Fj)("2347841422")
      return !u.authLoading &&
        "chatgpt" === u.authMethod &&
        u.hasChatGptToken &&
        u.authenticatedAccountId === c &&
        u.authenticatedUserId === d &&
        null != u.userId &&
        f &&
        g.get("enabled_entity_categories", []).includes("product_rationale_and_reviews")
        ? (o[0] !== c || o[1] !== u.userId
            ? ((t = { accountId: c, userId: u.userId }), (o[0] = c), (o[1] = u.userId), (o[2] = t))
            : (t = o[2]),
          o[3] === Symbol.for("react.memo_cache_sentinel") ? ((a = { embedded: !0 }), (o[3] = a)) : (a = o[3]),
          o[4] === Symbol.for("react.memo_cache_sentinel")
            ? ((l = (0, s.jsx)(n.Ui, {
                scope: e0.vn,
                value: a,
                children: (0, s.jsx)(n.Ui, { scope: e0.Qy, value: e5, children: (0, s.jsx)(e4, {}) }),
              })),
              (o[4] = l))
            : (l = o[4]),
          o[5] !== t
            ? ((i = (0, s.jsx)(n.Ui, { scope: e0.oD, value: t, children: l })), (o[5] = t), (o[6] = i))
            : (i = o[6]),
          i)
        : null
    }
    function e4() {
      let e,
        t,
        a,
        l,
        o,
        c,
        d,
        f,
        g,
        p = (0, r.c)(28),
        m = (0, n.Ul)(eX.i3),
        h = (0, n.Ul)(eX.AH)
      return (
        p[0] !== h || p[1] !== m
          ? ((e = h?.filter(e6)),
            (t = "flex flex-col gap-4"),
            p[8] === Symbol.for("react.memo_cache_sentinel")
              ? ((a = (0, s.jsx)("h2", {
                  className: "heading-md",
                  children: (0, s.jsx)(i.A, { id: "shopping.forYou.savedProducts", defaultMessage: "Saved products" }),
                })),
                (p[8] = a))
              : (a = p[8]),
            p[9] !== m.isPending
              ? ((l = m.isPending
                  ? (0, s.jsx)("p", {
                      className: "text-sm text-secondary",
                      role: "status",
                      children: (0, s.jsx)(i.A, {
                        id: "shopping.forYou.loadingSavedProducts",
                        defaultMessage: "Loading saved products\u2026",
                      }),
                    })
                  : null),
                (p[9] = m.isPending),
                (p[10] = l))
              : (l = p[10]),
            p[11] !== m
              ? ((o = m.isError
                  ? (0, s.jsxs)("div", {
                      className: "flex flex-wrap items-center gap-2",
                      role: "alert",
                      children: [
                        (0, s.jsx)("p", {
                          className: "text-sm text-secondary",
                          children: (0, s.jsx)(i.A, {
                            id: "shopping.forYou.savedProductsFailed",
                            defaultMessage: "Couldn't load saved products",
                          }),
                        }),
                        (0, s.jsx)(u.$, {
                          color: "secondary",
                          onClick: () => void m.refetch(),
                          children: (0, s.jsx)(i.A, {
                            id: "shopping.forYou.retrySavedProducts",
                            defaultMessage: "Try again",
                          }),
                        }),
                      ],
                    })
                  : null),
                (p[11] = m),
                (p[12] = o))
              : (o = p[12]),
            (c = e?.length
              ? (0, s.jsx)("div", {
                  className: "grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4",
                  children: e.map(e7),
                })
              : null),
            (p[0] = h),
            (p[1] = m),
            (p[2] = e),
            (p[3] = t),
            (p[4] = a),
            (p[5] = l),
            (p[6] = o),
            (p[7] = c))
          : ((e = p[2]), (t = p[3]), (a = p[4]), (l = p[5]), (o = p[6]), (c = p[7])),
        p[13] !== e?.length || p[14] !== m.hasNextPage || p[15] !== m.isError || p[16] !== m.isPending
          ? ((d =
              e?.length || m.isPending || m.isError || m.hasNextPage
                ? null
                : (0, s.jsx)("p", {
                    className: "text-sm text-secondary",
                    children: (0, s.jsx)(i.A, {
                      id: "shopping.forYou.noSavedProducts",
                      defaultMessage: "Save products to find them here",
                    }),
                  })),
            (p[13] = e?.length),
            (p[14] = m.hasNextPage),
            (p[15] = m.isError),
            (p[16] = m.isPending),
            (p[17] = d))
          : (d = p[17]),
        p[18] !== m
          ? ((f = m.hasNextPage
              ? (0, s.jsx)(u.$, {
                  color: "secondary",
                  className: "self-start",
                  disabled: m.isFetching,
                  loading: m.isFetchingNextPage,
                  onClick: () => void m.fetchNextPage({ cancelRefetch: !1 }),
                  children: (0, s.jsx)(i.A, {
                    id: "shopping.forYou.moreSavedProducts",
                    defaultMessage: "Load more saved products",
                  }),
                })
              : null),
            (p[18] = m),
            (p[19] = f))
          : (f = p[19]),
        p[20] !== t || p[21] !== a || p[22] !== l || p[23] !== o || p[24] !== c || p[25] !== d || p[26] !== f
          ? ((g = (0, s.jsxs)("section", { className: t, children: [a, l, o, c, d, f] })),
            (p[20] = t),
            (p[21] = a),
            (p[22] = l),
            (p[23] = o),
            (p[24] = c),
            (p[25] = d),
            (p[26] = f),
            (p[27] = g))
          : (g = p[27]),
        g
      )
    }
    function e7(e) {
      return (0, s.jsx)(e8, { entry: e }, e.node.id)
    }
    function e6(e) {
      return e.node.saved_entity?.saved_target.sidebar_params.category === "product_rationale_and_reviews"
    }
    function e8(e) {
      let t,
        a,
        l,
        i = (0, r.c)(11),
        { entry: o } = e,
        c = (0, n.gh)(q.GD),
        d = (0, n.gh)(e0.oD),
        u = o.node.saved_entity,
        f = d.value.userId
      return null == u || null == f
        ? null
        : (i[0] !== u || i[1] !== c
            ? ((t = (e) => {
                let t = e?.currentTarget,
                  a = c.get(P.PO)
                ;(0, e2.K)(c, u, "grid", () => {
                  let e = c.get(P.PO)
                  return (
                    t instanceof Node &&
                    t.isConnected &&
                    !e.authLoading &&
                    "chatgpt" === e.authMethod &&
                    !0 === e.hasChatGptToken &&
                    e.authenticatedAccountId === a.authenticatedAccountId &&
                    e.authenticatedUserId === a.authenticatedUserId
                  )
                })
              }),
              (i[0] = u),
              (i[1] = c),
              (i[2] = t))
            : (t = i[2]),
          i[3] !== d.value.accountId || i[4] !== u || i[5] !== f
            ? ((a = [
                {
                  key: "favorite",
                  render: () =>
                    (0, s.jsx)(D.ProductFavoriteAction, {
                      accountId: d.value.accountId,
                      userId: f,
                      conversationId: void 0,
                      messageId: void 0,
                      request: { saved_target: u.saved_target, display_data: u.display_data, origin: u.origin },
                      surface: "product_card",
                    }),
                },
              ]),
              (i[3] = d.value.accountId),
              (i[4] = u),
              (i[5] = f),
              (i[6] = a))
            : (a = i[6]),
          i[7] !== o || i[8] !== t || i[9] !== a
            ? ((l = (0, s.jsx)(e1.H$, { entry: o, onOpen: t, actions: a })),
              (i[7] = o),
              (i[8] = t),
              (i[9] = a),
              (i[10] = l))
            : (l = i[10]),
          l)
    }
    var e9 = a("ZZgR")
    function te(e) {
      let t,
        a,
        n,
        c,
        d,
        f,
        g,
        p,
        m,
        h,
        x,
        y,
        _,
        v,
        b,
        j,
        w,
        k,
        N,
        S,
        M,
        C,
        A,
        P,
        T,
        I,
        E,
        Y,
        F = (0, r.c)(100),
        { state: R, onLoad: D, onSelect: U } = e,
        G = (0, o.A)(),
        [L, $] = (0, l.useState)(!1),
        [O, B] = (0, l.useState)("")
      F[0] !== R.profileTasks?.tasks
        ? ((t = R.profileTasks?.tasks ?? []), (F[0] = R.profileTasks?.tasks), (F[1] = t))
        : (t = F[1])
      let q = t
      if (
        F[2] !== G ||
        F[3] !== D ||
        F[4] !== U ||
        F[5] !== L ||
        F[6] !== O ||
        F[7] !== R.loading ||
        F[8] !== R.loadingMore ||
        F[9] !== R.loadingProfileTasks ||
        F[10] !== R.page ||
        F[11] !== R.profileTasks ||
        F[12] !== R.profileTasksUnavailable ||
        F[13] !== R.refreshingGmail ||
        F[14] !== R.selectingProfile ||
        F[15] !== q
      ) {
        x = Symbol.for("react.early_return_sentinel")
        e: {
          let e, t, r, l, o
          F[34] !== O
            ? ((e = (e) => `${e.task_id} ${e.schema_version}`.toLowerCase().includes(O.trim().toLowerCase())),
              (F[34] = O),
              (F[35] = e))
            : (e = F[35])
          let S = q.filter(e)
          if (R.profileTasksUnavailable) {
            x = null
            break e
          }
          let M = R.loading || R.loadingMore || R.refreshingGmail || R.selectingProfile
          ;(F[36] !== R.page || F[37] !== R.profileTasks?.selected_task_id
            ? ((t = R.page?.snapshot_id ? R.page.dream_inputs?.find(tt)?.task_id : R.profileTasks?.selected_task_id),
              (F[36] = R.page),
              (F[37] = R.profileTasks?.selected_task_id),
              (F[38] = t))
            : (t = F[38]),
            (d = t),
            (h = "flex flex-col items-start gap-2"),
            (c = e9.A),
            (k = L),
            F[39] !== D
              ? ((N = (e) => {
                  ;($(e), e && (B(""), D()))
                }),
                (F[39] = D),
                (F[40] = N))
              : (N = F[40]),
            (f = M),
            (g = "panelWide"),
            (p = "max-w-[calc(100vw-2rem)]"),
            F[41] === Symbol.for("react.memo_cache_sentinel")
              ? ((r = (0, s.jsx)(i.A, { id: "shopping.profileTasks.label", defaultMessage: "Shopping Profile task" })),
                (F[41] = r))
              : (r = F[41]),
            F[42] !== d
              ? ((l = d ? (0, s.jsx)("span", { className: "font-mono", children: d.slice(0, 8) }) : null),
                (F[42] = d),
                (F[43] = l))
              : (l = F[43]),
            F[44] !== M || F[45] !== l
              ? ((m = (0, s.jsxs)(u.$, { color: "secondary", disabled: M, children: [r, l] })),
                (F[44] = M),
                (F[45] = l),
                (F[46] = m))
              : (m = F[46]),
            (n = e9.G.Root),
            F[47] !== G
              ? ((j = G.formatMessage({
                  id: "shopping.profileTasks.listLabel",
                  defaultMessage: "Recent Shopping Profile tasks",
                })),
                (F[47] = G),
                (F[48] = j))
              : (j = F[48]),
            F[49] !== G
              ? ((o = G.formatMessage({
                  id: "shopping.profileTasks.search",
                  defaultMessage: "Search task ID or schema version",
                })),
                (F[49] = G),
                (F[50] = o))
              : (o = F[50]),
            F[51] !== O || F[52] !== o
              ? ((w = (0, s.jsx)(e9.G.Input, { value: O, onValueChange: B, placeholder: o })),
                (F[51] = O),
                (F[52] = o),
                (F[53] = w))
              : (w = F[53]),
            (a = e9.G.List),
            F[54] !== R.loadingProfileTasks
              ? ((y = R.loadingProfileTasks
                  ? (0, s.jsx)("p", {
                      className: "px-3 py-2 text-sm text-secondary",
                      role: "status",
                      children: (0, s.jsx)(i.A, {
                        id: "shopping.profileTasks.loading",
                        defaultMessage: "Loading tasks\u2026",
                      }),
                    })
                  : null),
                (F[54] = R.loadingProfileTasks),
                (F[55] = y))
              : (y = F[55]),
            F[56] !== R.loadingProfileTasks || F[57] !== R.profileTasks
              ? ((_ =
                  R.loadingProfileTasks || R.profileTasks?.tasks.length !== 0
                    ? null
                    : (0, s.jsx)("p", {
                        className: "px-3 py-2 text-sm text-secondary",
                        children: (0, s.jsx)(i.A, {
                          id: "shopping.profileTasks.empty",
                          defaultMessage: "No saved Shopping Profile outputs found in recent history",
                        }),
                      })),
                (F[56] = R.loadingProfileTasks),
                (F[57] = R.profileTasks),
                (F[58] = _))
              : (_ = F[58]),
            (v =
              !R.loadingProfileTasks && q.length > 0 && 0 === S.length
                ? (0, s.jsx)("p", {
                    className: "px-3 py-2 text-sm text-secondary",
                    role: "status",
                    children: (0, s.jsx)(i.A, {
                      id: "shopping.profileTasks.noMatches",
                      defaultMessage: "No matching tasks",
                    }),
                  })
                : null),
            (b = R.loadingProfileTasks
              ? null
              : S.map((e) =>
                  (0, s.jsx)(
                    e9.G.Item,
                    {
                      value: `${e.task_id} ${e.schema_version}`,
                      checked: e.task_id === d,
                      onSelect: () => {
                        ;($(!1), U(e.task_id))
                      },
                      children: (0, s.jsxs)("div", {
                        className: "flex min-w-0 flex-col gap-1 whitespace-normal",
                        children: [
                          (0, s.jsxs)("span", {
                            children: [
                              G.formatDate(e.created_at, { dateStyle: "medium", timeStyle: "short" }),
                              e.task_id === q[0]?.task_id
                                ? (0, s.jsxs)(s.Fragment, {
                                    children: [
                                      " ",
                                      (0, s.jsx)(i.A, { id: "shopping.profileTasks.latest", defaultMessage: "Latest" }),
                                    ],
                                  })
                                : null,
                            ],
                          }),
                          (0, s.jsx)("span", {
                            className: "text-xs text-secondary",
                            children: (0, s.jsx)(i.A, {
                              id: "shopping.profileTasks.signalCount",
                              defaultMessage: "{schema} \xb7 {count, plural, one {# signal} other {# signals}}",
                              values: { schema: e.schema_version, count: e.signal_count },
                            }),
                          }),
                          (0, s.jsx)("span", {
                            className: "font-mono text-xs break-all text-secondary",
                            children: e.task_id,
                          }),
                        ],
                      }),
                    },
                    e.task_id,
                  ),
                )))
        }
        ;((F[2] = G),
          (F[3] = D),
          (F[4] = U),
          (F[5] = L),
          (F[6] = O),
          (F[7] = R.loading),
          (F[8] = R.loadingMore),
          (F[9] = R.loadingProfileTasks),
          (F[10] = R.page),
          (F[11] = R.profileTasks),
          (F[12] = R.profileTasksUnavailable),
          (F[13] = R.refreshingGmail),
          (F[14] = R.selectingProfile),
          (F[15] = q),
          (F[16] = a),
          (F[17] = n),
          (F[18] = c),
          (F[19] = d),
          (F[20] = f),
          (F[21] = g),
          (F[22] = p),
          (F[23] = m),
          (F[24] = h),
          (F[25] = x),
          (F[26] = y),
          (F[27] = _),
          (F[28] = v),
          (F[29] = b),
          (F[30] = j),
          (F[31] = w),
          (F[32] = k),
          (F[33] = N))
      } else
        ((a = F[16]),
          (n = F[17]),
          (c = F[18]),
          (d = F[19]),
          (f = F[20]),
          (g = F[21]),
          (p = F[22]),
          (m = F[23]),
          (h = F[24]),
          (x = F[25]),
          (y = F[26]),
          (_ = F[27]),
          (v = F[28]),
          (b = F[29]),
          (j = F[30]),
          (w = F[31]),
          (k = F[32]),
          (N = F[33]))
      return x !== Symbol.for("react.early_return_sentinel")
        ? x
        : (F[59] !== a || F[60] !== y || F[61] !== _ || F[62] !== v || F[63] !== b
            ? ((S = (0, s.jsxs)(a, { children: [y, _, v, b] })),
              (F[59] = a),
              (F[60] = y),
              (F[61] = _),
              (F[62] = v),
              (F[63] = b),
              (F[64] = S))
            : (S = F[64]),
          F[65] !== n || F[66] !== S || F[67] !== j || F[68] !== w
            ? ((M = (0, s.jsxs)(n, { label: j, children: [w, S] })),
              (F[65] = n),
              (F[66] = S),
              (F[67] = j),
              (F[68] = w),
              (F[69] = M))
            : (M = F[69]),
          F[70] !== c ||
          F[71] !== f ||
          F[72] !== g ||
          F[73] !== p ||
          F[74] !== m ||
          F[75] !== M ||
          F[76] !== k ||
          F[77] !== N
            ? ((C = (0, s.jsx)(c, {
                open: k,
                onOpenChange: N,
                disabled: f,
                contentWidth: g,
                contentClassName: p,
                triggerButton: m,
                children: M,
              })),
              (F[70] = c),
              (F[71] = f),
              (F[72] = g),
              (F[73] = p),
              (F[74] = m),
              (F[75] = M),
              (F[76] = k),
              (F[77] = N),
              (F[78] = C))
            : (C = F[78]),
          F[79] !== R.selectingProfile
            ? ((A = R.selectingProfile
                ? (0, s.jsx)(i.A, {
                    id: "shopping.profileTasks.applying",
                    defaultMessage: "Checking task access\u2026",
                  })
                : null),
              (F[79] = R.selectingProfile),
              (F[80] = A))
            : (A = F[80]),
          F[81] !== d || F[82] !== R.loading || F[83] !== R.selectingProfile
            ? ((P =
                !R.selectingProfile && R.loading && d
                  ? (0, s.jsx)(i.A, {
                      id: "shopping.profileTasks.refreshing",
                      defaultMessage: "Loading recommendations and Profile for this task\u2026",
                    })
                  : null),
              (F[81] = d),
              (F[82] = R.loading),
              (F[83] = R.selectingProfile),
              (F[84] = P))
            : (P = F[84]),
          F[85] !== d || F[86] !== R.loading || F[87] !== R.selectingProfile
            ? ((T =
                R.selectingProfile || (R.loading && d)
                  ? null
                  : (0, s.jsx)(i.A, {
                      id: "shopping.profileTasks.help",
                      defaultMessage:
                        "Choose a saved profile to reload recommendations and Profile. Shadow tasks are supported. Your first load uses the latest task; later loads keep your selection.",
                    })),
              (F[85] = d),
              (F[86] = R.loading),
              (F[87] = R.selectingProfile),
              (F[88] = T))
            : (T = F[88]),
          F[89] !== A || F[90] !== P || F[91] !== T
            ? ((I = (0, s.jsxs)("p", { className: "text-sm text-secondary", role: "status", children: [A, P, T] })),
              (F[89] = A),
              (F[90] = P),
              (F[91] = T),
              (F[92] = I))
            : (I = F[92]),
          F[93] !== R.profileTaskError
            ? ((E = R.profileTaskError
                ? (0, s.jsxs)("p", {
                    role: "alert",
                    className: "text-sm text-secondary",
                    children: [
                      "list" === R.profileTaskError
                        ? (0, s.jsx)(i.A, {
                            id: "shopping.profileTasks.listError",
                            defaultMessage: "Tasks couldn't be loaded. Open the picker to retry.",
                          })
                        : null,
                      "not_applied" === R.profileTaskError
                        ? (0, s.jsx)(i.A, {
                            id: "shopping.profileTasks.notApplied",
                            defaultMessage: "This task couldn't be used for the feed. Choose another saved profile.",
                          })
                        : null,
                      "selection" === R.profileTaskError
                        ? (0, s.jsx)(i.A, {
                            id: "shopping.profileTasks.selectionError",
                            defaultMessage: "The selection couldn't be confirmed. Reopen the picker and try again.",
                          })
                        : null,
                    ],
                  })
                : null),
              (F[93] = R.profileTaskError),
              (F[94] = E))
            : (E = F[94]),
          F[95] !== h || F[96] !== C || F[97] !== I || F[98] !== E
            ? ((Y = (0, s.jsxs)("div", { className: h, children: [C, I, E] })),
              (F[95] = h),
              (F[96] = C),
              (F[97] = I),
              (F[98] = E),
              (F[99] = Y))
            : (Y = F[99]),
          Y)
    }
    function tt(e) {
      return null != e.task_id
    }
    let ta = d.k5n(["for-you", "email", "saved", "profile", ...w]).catch("for-you"),
      ts = (0, f._)(async () => (await a.e(398257).then(() => a("Atcs"))).ShoppingProfilePanel, {
        fallback: (0, s.jsx)("p", {
          role: "status",
          className: "text-sm text-secondary",
          children: (0, s.jsx)(i.A, {
            id: "shopping.profile.loading",
            defaultMessage: "Loading your shopper profile\u2026",
          }),
        }),
        errorFallback: (0, s.jsx)("p", {
          role: "alert",
          className: "text-sm text-secondary",
          children: (0, s.jsx)(i.A, {
            id: "shopping.profile.loadError",
            defaultMessage: "Your shopper profile couldn't be loaded. Please try again",
          }),
        }),
      })
    function tr(e) {
      let t,
        a,
        d,
        f,
        x,
        y,
        _,
        v,
        b,
        j,
        k,
        N,
        S,
        M,
        C,
        A,
        P,
        T,
        I,
        E,
        Y,
        F,
        R,
        D,
        U,
        G,
        L,
        $ = (0, r.c)(123),
        { accountId: O, userId: B } = e,
        q = (0, o.A)(),
        [z, V] = (0, c.ok)()
      $[0] !== O || $[1] !== B ? ((t = { accountId: O, userId: B }), ($[0] = O), ($[1] = B), ($[2] = t)) : (t = $[2])
      let K = (0, n.uO)(eG, t),
        H = (0, n.Ul)(K.state$)
      $[3] !== O || $[4] !== B ? ((a = { accountId: O, userId: B }), ($[3] = O), ($[4] = B), ($[5] = a)) : (a = $[5])
      let Q = (0, n.uO)(eF, a),
        Z = (0, n.Ul)(Q.references$),
        J = ta.parse(z.get("tab")),
        X = w.find((e) => e === J)
      $[6] !== O || $[7] !== X || $[8] !== B
        ? ((d = { accountId: O, userId: B, category: X }), ($[6] = O), ($[7] = X), ($[8] = B), ($[9] = d))
        : (d = $[9])
      let ee = (0, n.uO)(W, d),
        et = (0, n.Ul)(X ? ee.state$ : null)
      $[10] !== V
        ? ((f = (e) => {
            V((t) => {
              let a = new URLSearchParams(t)
              return ("for-you" === e ? a.delete("tab") : a.set("tab", e), a)
            })
          }),
          ($[10] = V),
          ($[11] = f))
        : (f = $[11])
      let ea = f,
        [es, er] = (0, l.useState)(null),
        [ei, eo] = (0, l.useState)(!1),
        ec = H.page,
        ed = es ?? ec?.preference ?? "",
        eu = ec?.gmail_state === "connected"
      $[12] !== eu || $[13] !== ec ? ((x = eu || en(ec)), ($[12] = eu), ($[13] = ec), ($[14] = x)) : (x = $[14])
      let ef = x,
        eg = H.loading || H.loadingMore || H.refreshingGmail || H.selectingProfile
      $[15] !== et || $[16] !== eg
        ? ((y = eg || (null != et && Object.values(et).some(to))), ($[15] = et), ($[16] = eg), ($[17] = y))
        : (y = $[17])
      let ep = y,
        em = !(0, h.E)(J, "email", "saved", "profile")
      $[18] !== eu || $[19] !== ec
        ? ((_ = eu ? (ec.email_offers ?? []) : []), ($[18] = eu), ($[19] = ec), ($[20] = _))
        : (_ = $[20])
      let eh = _
      $[21] !== Z ? ((v = new Set(Z.map(ti))), ($[21] = Z), ($[22] = v)) : (v = $[22])
      let ex = v
      $[23] !== Q || $[24] !== eo
        ? ((b = (e) => {
            try {
              ;(Q.toggle(e), eo(!1))
            } catch {
              eo(!0)
            }
          }),
          ($[23] = Q),
          ($[24] = eo),
          ($[25] = b))
        : (b = $[25])
      let ey = b
      $[26] !== ef || $[27] !== ee || $[28] !== X || $[29] !== K || $[30] !== ed
        ? ((j = () => {
            ;(ef && K.refresh(ed), X && ee.refresh())
          }),
          ($[26] = ef),
          ($[27] = ee),
          ($[28] = X),
          ($[29] = K),
          ($[30] = ed),
          ($[31] = j))
        : (j = $[31])
      let e_ = j
      $[32] !== ee || $[33] !== K || $[34] !== eg
        ? ((k = () => {
            ;(eg && K.cancel(), ee.cancel())
          }),
          ($[32] = ee),
          ($[33] = K),
          ($[34] = eg),
          ($[35] = k))
        : (k = $[35])
      let ev = k
      ;($[36] !== K || $[37] !== ed
        ? ((N = () => void (ed.trim() ? K.refresh(ed) : K.loadFirst())), ($[36] = K), ($[37] = ed), ($[38] = N))
        : (N = $[38]),
        $[39] !== K ? ((S = () => void K.checkGmail()), ($[39] = K), ($[40] = S)) : (S = $[40]),
        $[41] !== ea ? ((M = () => ea("email")), ($[41] = ea), ($[42] = M)) : (M = $[42]),
        $[43] !== ev || $[44] !== H || $[45] !== N || $[46] !== S || $[47] !== M
          ? ((C = (0, s.jsx)(eC, { state: H, onLoad: N, onCheck: S, onCancel: ev, onOpenEmail: M })),
            ($[43] = ev),
            ($[44] = H),
            ($[45] = N),
            ($[46] = S),
            ($[47] = M),
            ($[48] = C))
          : (C = $[48]))
      let eb = C
      return (
        $[49] === Symbol.for("react.memo_cache_sentinel")
          ? ((A = (0, s.jsx)(i.A, { id: "shopping.forYou.title", defaultMessage: "Shopping" })), ($[49] = A))
          : (A = $[49]),
        $[50] === Symbol.for("react.memo_cache_sentinel")
          ? ((P = [
              { key: "for-you", name: (0, s.jsx)(i.A, { id: "shopping.forYou.tab", defaultMessage: "For you" }) },
              ...w.map(tl),
              {
                key: "email",
                name: (0, s.jsx)(i.A, { id: "shopping.forYou.emailTab", defaultMessage: "Email offers" }),
              },
              { key: "saved", name: (0, s.jsx)(i.A, { id: "shopping.forYou.savedTab", defaultMessage: "Saved" }) },
              {
                key: "profile",
                highlighted: !0,
                name: (0, s.jsx)(i.A, { id: "shopping.profile.tab", defaultMessage: "Profile" }),
              },
            ]),
            ($[50] = P))
          : (P = $[50]),
        $[51] !== ea || $[52] !== J
          ? ((T = (0, s.jsx)(p.uC, {
              inset: !1,
              children: (0, s.jsx)(m.t, { variant: "browse", scrollable: !0, selectedKey: J, onSelect: ea, tabs: P }),
            })),
            ($[51] = ea),
            ($[52] = J),
            ($[53] = T))
          : (T = $[53]),
        $[54] !== em || $[55] !== ep || $[56] !== ef || $[57] !== q || $[58] !== ed || $[59] !== e_ || $[60] !== er
          ? ((I = em
              ? {
                  id: "shopping-for-you-preference",
                  autoFocus: !1,
                  maxLength: 2e3,
                  searchQuery: ed,
                  onSearchQueryChange: er,
                  label: q.formatMessage({
                    id: "shopping.forYou.preferenceLabel",
                    defaultMessage: "Shopping preference",
                  }),
                  placeholder: q.formatMessage({
                    id: "shopping.forYou.preferencePlaceholder",
                    defaultMessage: "What are you shopping for?",
                  }),
                  onKeyDown: (e) => {
                    "Enter" === e.key && !ep && ef && (e.preventDefault(), e_())
                  },
                  trailingControl: (0, s.jsx)(u.$, {
                    color: "primary",
                    disabled: ep || !ef,
                    onClick: e_,
                    children: (0, s.jsx)(i.A, { id: "shopping.forYou.search", defaultMessage: "Search deals" }),
                  }),
                }
              : void 0),
            ($[54] = em),
            ($[55] = ep),
            ($[56] = ef),
            ($[57] = q),
            ($[58] = ed),
            ($[59] = e_),
            ($[60] = er),
            ($[61] = I))
          : (I = $[61]),
        $[62] !== K || $[63] !== ec?.preference || $[64] !== es || $[65] !== H || $[66] !== J
          ? ((E =
              (0, h.E)(J, "for-you", "profile") &&
              (0, s.jsx)(te, {
                state: H,
                onLoad: () => void K.loadProfileTasks(),
                onSelect: (e) => void K.selectProfileTask(e, es ?? ec?.preference ?? void 0),
              })),
            ($[62] = K),
            ($[63] = ec?.preference),
            ($[64] = es),
            ($[65] = H),
            ($[66] = J),
            ($[67] = E))
          : (E = $[67]),
        $[68] !== O || $[69] !== ec || $[70] !== ea || $[71] !== B || $[72] !== J
          ? ((Y =
              "profile" === J
                ? (0, s.jsx)(
                    ts,
                    { page: ec, onShowForYou: () => ea("for-you") },
                    `${O}:${B}:${ec?.snapshot_id ?? "entry"}`,
                  )
                : null),
            ($[68] = O),
            ($[69] = ec),
            ($[70] = ea),
            ($[71] = B),
            ($[72] = J),
            ($[73] = Y))
          : (Y = $[73]),
        $[74] !== ei
          ? ((F = ei
              ? (0, s.jsx)("p", {
                  role: "alert",
                  className: "text-sm text-secondary",
                  children: (0, s.jsx)(i.A, {
                    id: "shopping.forYou.saveError",
                    defaultMessage: "Your saved items couldn't be updated on this device",
                  }),
                })
              : null),
            ($[74] = ei),
            ($[75] = F))
          : (F = $[75]),
        $[76] !== em ||
        $[77] !== ep ||
        $[78] !== ef ||
        $[79] !== ev ||
        $[80] !== ee ||
        $[81] !== et ||
        $[82] !== X ||
        $[83] !== eb ||
        $[84] !== K ||
        $[85] !== ec ||
        $[86] !== e_ ||
        $[87] !== H ||
        $[88] !== J
          ? ((R =
              em &&
              (0, s.jsxs)(s.Fragment, {
                children: [
                  ef || X
                    ? (0, s.jsxs)("div", {
                        className: "flex flex-wrap items-center gap-3",
                        children: [
                          (0, s.jsx)(u.$, {
                            color: "secondary",
                            disabled: ep,
                            onClick: e_,
                            children: (0, s.jsx)(i.A, {
                              id: "shopping.forYou.refresh",
                              defaultMessage: "Refresh deals",
                            }),
                          }),
                          H.recommendationsUpdated
                            ? (0, s.jsx)(u.$, {
                                color: "secondary",
                                disabled: ep,
                                onClick: e_,
                                children: (0, s.jsx)(i.A, {
                                  id: "shopping.forYou.updated",
                                  defaultMessage: "Show updated deals",
                                }),
                              })
                            : null,
                          ep
                            ? (0, s.jsx)(u.$, {
                                color: "secondary",
                                onClick: ev,
                                children: (0, s.jsx)(i.A, { id: "shopping.forYou.stop", defaultMessage: "Stop" }),
                              })
                            : null,
                          H.loading || H.loadingMore
                            ? (0, s.jsx)("p", {
                                role: "status",
                                className: "text-sm text-secondary",
                                children: (0, s.jsx)(i.A, {
                                  id: "shopping.forYou.loading",
                                  defaultMessage: "Loading your recommendations\u2026",
                                }),
                              })
                            : null,
                          H.refreshingGmail
                            ? (0, s.jsx)("p", {
                                role: "status",
                                className: "text-sm text-secondary",
                                children: (0, s.jsx)(i.A, {
                                  id: "shopping.forYou.email.loading",
                                  defaultMessage: "Finding email offers\u2026",
                                }),
                              })
                            : null,
                          H.pageError
                            ? (0, s.jsx)("p", {
                                role: "alert",
                                className: "text-sm text-secondary",
                                children: (0, s.jsx)(i.A, {
                                  id: "shopping.forYou.failed",
                                  defaultMessage: "We couldn't load these deals. Please try again",
                                }),
                              })
                            : null,
                          H.gmailError
                            ? (0, s.jsxs)(s.Fragment, {
                                children: [
                                  (0, s.jsx)("p", {
                                    role: "alert",
                                    className: "text-sm text-secondary",
                                    children: (0, s.jsx)(i.A, {
                                      id: "shopping.forYou.gmailFailed",
                                      defaultMessage: "Gmail could not be updated. Please try again",
                                    }),
                                  }),
                                  (0, s.jsx)(u.$, {
                                    color: "secondary",
                                    disabled: H.refreshingGmail,
                                    onClick: () => void K.refreshGmail(),
                                    children: (0, s.jsx)(i.A, {
                                      id: "shopping.forYou.gmailRetry",
                                      defaultMessage: "Retry Gmail",
                                    }),
                                  }),
                                ],
                              })
                            : null,
                          H.cancelled
                            ? (0, s.jsx)("p", {
                                role: "status",
                                className: "text-sm text-secondary",
                                children: (0, s.jsx)(i.A, { id: "shopping.forYou.stopped", defaultMessage: "Stopped" }),
                              })
                            : null,
                        ],
                      })
                    : null,
                  (0, s.jsx)(
                    el,
                    {
                      state: H,
                      category: X,
                      connectionCard: eb,
                      onLoadMore: () => void K.loadMore(),
                      categoryDeals: et ? { state: et, onRetry: (e) => void ee.retry(e) } : void 0,
                    },
                    `${J}:${ec?.snapshot_id ?? "entry"}`,
                  ),
                  ef && ec && "for-you" === J && (ec.shopping_profile?.length ?? 0) > 0
                    ? (0, s.jsxs)("details", {
                        className: "text-sm text-secondary",
                        children: [
                          (0, s.jsx)("summary", {
                            className: "cursor-interaction select-none",
                            children: (0, s.jsx)(i.A, {
                              id: "shopping.forYou.profile",
                              defaultMessage: "How we picked these",
                            }),
                          }),
                          (0, s.jsx)("p", {
                            children: (0, s.jsx)(i.A, {
                              id: "shopping.forYou.inferred",
                              defaultMessage:
                                "Inferred from available context. Exploration topics are suggestions, not confirmed interests",
                            }),
                          }),
                          (0, s.jsx)("ul", {
                            className: "list-inside list-disc",
                            children: ec.shopping_profile?.map(tn),
                          }),
                        ],
                      })
                    : null,
                ],
              })),
            ($[76] = em),
            ($[77] = ep),
            ($[78] = ef),
            ($[79] = ev),
            ($[80] = ee),
            ($[81] = et),
            ($[82] = X),
            ($[83] = eb),
            ($[84] = K),
            ($[85] = ec),
            ($[86] = e_),
            ($[87] = H),
            ($[88] = J),
            ($[89] = R))
          : (R = $[89]),
        $[90] !== eu ||
        $[91] !== eb ||
        $[92] !== K ||
        $[93] !== eh ||
        $[94] !== ec ||
        $[95] !== ex ||
        $[96] !== H.gmailError ||
        $[97] !== H.refreshingGmail ||
        $[98] !== H.selectingProfile ||
        $[99] !== ey ||
        $[100] !== J
          ? ((D =
              "email" === J &&
              (eu
                ? (0, s.jsx)(eH, {
                    offers: eh,
                    unavailable: "unavailable" === ec.email_offers_status,
                    updatedAt: ec.refreshed_at,
                    busy: H.refreshingGmail || H.selectingProfile,
                    error: H.gmailError,
                    savedIds: ex,
                    onToggleSaved: ey,
                    onRefresh: () => void K.refreshGmail(),
                    onStop: K.cancel,
                  })
                : eb)),
            ($[90] = eu),
            ($[91] = eb),
            ($[92] = K),
            ($[93] = eh),
            ($[94] = ec),
            ($[95] = ex),
            ($[96] = H.gmailError),
            ($[97] = H.refreshingGmail),
            ($[98] = H.selectingProfile),
            ($[99] = ey),
            ($[100] = J),
            ($[101] = D))
          : (D = $[101]),
        $[102] !== O ||
        $[103] !== eh ||
        $[104] !== Z ||
        $[105] !== Q ||
        $[106] !== eo ||
        $[107] !== ea ||
        $[108] !== ey ||
        $[109] !== B ||
        $[110] !== J
          ? ((U =
              "saved" === J &&
              (0, s.jsxs)(s.Fragment, {
                children: [
                  (0, s.jsx)(e3, { accountId: O, userId: B }),
                  Z.length > 0
                    ? (0, s.jsxs)("section", {
                        className: "flex flex-col gap-4",
                        children: [
                          (0, s.jsx)("h2", {
                            className: "heading-md",
                            children: (0, s.jsx)(i.A, {
                              id: "shopping.forYou.savedEmailTitle",
                              defaultMessage: "Saved email offers",
                            }),
                          }),
                          (0, s.jsx)("p", {
                            className: "text-sm text-secondary",
                            children: (0, s.jsx)(i.A, {
                              id: "shopping.forYou.savedEmailRetention",
                              defaultMessage: "Email offer references are saved on this device for 30 days",
                            }),
                          }),
                          (0, s.jsx)("div", {
                            className: "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3",
                            children: Z.map((e) => {
                              let t = eh.find((t) => t.id === e.id || t.source_id === e.id)
                              return t
                                ? (0, s.jsx)(eQ, { offer: t, saved: !0, onToggleSaved: () => ey(t) }, e.id)
                                : (0, s.jsxs)(
                                    "article",
                                    {
                                      className: "flex min-w-0 flex-col gap-4 rounded-xl border border-default p-4",
                                      children: [
                                        (0, s.jsx)("p", {
                                          children: (0, s.jsx)(i.A, {
                                            id: "shopping.forYou.savedEmailPlaceholder",
                                            defaultMessage: "Refresh Gmail to view this saved offer",
                                          }),
                                        }),
                                        (0, s.jsx)(u.$, {
                                          color: "secondary",
                                          onClick: () => ea("email"),
                                          children: (0, s.jsx)(i.A, {
                                            id: "shopping.forYou.openEmail",
                                            defaultMessage: "View email offers",
                                          }),
                                        }),
                                        (0, s.jsx)(u.$, {
                                          color: "ghost",
                                          onClick: () => {
                                            try {
                                              ;(Q.remove(e.id), eo(!1))
                                            } catch {
                                              eo(!0)
                                            }
                                          },
                                          children: (0, s.jsx)(i.A, {
                                            id: "shopping.forYou.email.unsave",
                                            defaultMessage: "Remove",
                                          }),
                                        }),
                                      ],
                                    },
                                    e.id,
                                  )
                            }),
                          }),
                        ],
                      })
                    : null,
                ],
              })),
            ($[102] = O),
            ($[103] = eh),
            ($[104] = Z),
            ($[105] = Q),
            ($[106] = eo),
            ($[107] = ea),
            ($[108] = ey),
            ($[109] = B),
            ($[110] = J),
            ($[111] = U))
          : (U = $[111]),
        $[112] !== E || $[113] !== Y || $[114] !== F || $[115] !== R || $[116] !== D || $[117] !== U
          ? ((G = (0, s.jsxs)("div", { className: "flex min-w-0 flex-col gap-6", children: [E, Y, F, R, D, U] })),
            ($[112] = E),
            ($[113] = Y),
            ($[114] = F),
            ($[115] = R),
            ($[116] = D),
            ($[117] = U),
            ($[118] = G))
          : (G = $[118]),
        $[119] !== T || $[120] !== I || $[121] !== G
          ? ((L = (0, s.jsx)(g.d, { contentWidth: "extraWide", title: A, controls: T, search: I, children: G })),
            ($[119] = T),
            ($[120] = I),
            ($[121] = G),
            ($[122] = L))
          : (L = $[122]),
        L
      )
    }
    function tn(e, t) {
      return (0, s.jsx)("li", { children: e.topic }, t)
    }
    function tl(e) {
      return { key: e, name: (0, s.jsx)(i.A, { ...et[e] }) }
    }
    function ti(e) {
      return e.id
    }
    function to(e) {
      return e.loading
    }
  },
  L6k2(e, t, a) {
    let s = [137, 80, 78, 71, 13, 10, 26, 10],
      r = "OpenAI-Presentation"
    function n(e) {
      if (null == e || "object" != typeof e) return
      let { slideCount: t, backgroundColor: a } = e
      if ("number" == typeof t && Number.isSafeInteger(t) && !(t < 1))
        return {
          slideCount: t,
          ...("string" == typeof a &&
          a.length <= 96 &&
          /^(?:#[\da-f]{3}(?:[\da-f]{3})?|rgba?\(\s*(?:\d+(?:\.\d+)?\s*,\s*){2}\d+(?:\.\d+)?(?:\s*,\s*(?:\d+(?:\.\d+)?|\.\d+))?\s*\))$/i.test(
            a,
          )
            ? { backgroundColor: a }
            : {}),
        }
    }
    a.d(
      t,
      {},
      {
        dA: n,
        q$: function (e) {
          var t
          if (
            !(
              (t = e).length >= 33 &&
              s.every((e, a) => t[a] === e) &&
              13 === new DataView(t.buffer, t.byteOffset).getUint32(8) &&
              73 === t[12] &&
              72 === t[13] &&
              68 === t[14] &&
              82 === t[15]
            ) ||
            e.length < 45
          )
            return
          let a = Math.min(e.length, 301),
            l = new DataView(e.buffer, e.byteOffset, a),
            i = 45 + l.getUint32(33)
          if (
            0x74455874 !== l.getUint32(37) ||
            i > a ||
            (function (e) {
              let t = 0xffffffff
              for (let a of e) {
                t ^= a
                for (let e = 0; e < 8; e++) t = (t >>> 1) ^ (1 & t ? 0xedb88320 : 0)
              }
              return (0xffffffff ^ t) >>> 0
            })(e.subarray(37, i - 4)) !== l.getUint32(i - 4)
          )
            return
          let o = new TextDecoder().decode(e.subarray(41, i - 4))
          if (o.startsWith(`${r}\0`))
            try {
              return n(JSON.parse(o.slice(r.length + 1)))
            } catch {
              return
            }
        },
      },
    )
  },
  zHQF(e, t, a) {
    var s = a("alUj"),
      r = a("niyd"),
      n = a("fo2r"),
      l = a("Uokk"),
      i = a("ygO2"),
      o = a("OWtl"),
      c = a("KV28")
    function d() {
      let e,
        t = (0, r.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(l.A, {
              id: "chatgpt.ads.business_agent.organic.unavailable",
              defaultMessage: "This client or account can\u2019t open this business chat",
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    a.d(
      t,
      {},
      {
        F: d,
        S: function (e) {
          let t,
            a,
            u,
            f,
            g = (0, r.c)(7),
            p = (0, n.gh)(o.u)
          return (
            g[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, s.jsx)(d, {})), (g[0] = t)) : (t = g[0]),
            g[1] !== e || g[2] !== p
              ? ((a =
                  "retry" in e
                    ? e.retry
                    : () => {
                        p.query.invalidate(c.Dg, e.target)
                      }),
                (g[1] = e),
                (g[2] = p),
                (g[3] = a))
              : (a = g[3]),
            g[4] === Symbol.for("react.memo_cache_sentinel")
              ? ((u = (0, s.jsx)(l.A, {
                  id: "chatgpt.entity.businessProfile.chatInit.retry",
                  defaultMessage: "Try again",
                })),
                (g[4] = u))
              : (u = g[4]),
            g[5] !== a
              ? ((f = (0, s.jsxs)("div", {
                  role: "alert",
                  className: "flex items-center justify-center gap-2 text-sm",
                  children: [t, (0, s.jsx)(i.$, { color: "secondary", onClick: a, children: u })],
                })),
                (g[5] = a),
                (g[6] = f))
              : (f = g[6]),
            f
          )
        },
      },
    )
  },
  sWz1(e, t, a) {
    var s = a("fo2r"),
      r = a("OWtl"),
      n = a("g2p6")
    let l = (0, s.bD)(r.u, (e) => null),
      i = (0, s.i1)(r.u, (e, { get: t }) => {
        let a = t(l, e)
        return a?.accountId === t(n.Sk) && a?.isCurrent?.(t) !== !1 ? a : null
      })
    a.d(
      t,
      {},
      {
        G: function (e, t, a) {
          e.set(l, t, a)
        },
        X: i,
      },
    )
  },
  IDHB(e, t, a) {
    var s = a("ASxG"),
      r = a("Kktf")
    let n = s.Ikc({
      branching_from_conversation_id: s.YjP().min(1),
      branching_from_conversation_owner: s.YjP().nullish(),
    })
    a.d(
      t,
      {},
      {
        i: function (e, t, a) {
          let s
          if (
            null == t ||
            ("sandbox" !== a.type && "download-url" !== a.type) ||
            null == a.messageId ||
            null == a.sandboxPath ||
            null != a.sandboxSource
          )
            return a
          let l = e.get(r.N4, t)
          if (l?.kind === "conversation" || l?.kind === "post") return a
          let i = e.get(r.zn, t)
          if (l?.kind === "project")
            return { ...a, sandboxSource: { conversationId: l.id, gizmoId: i, ownerUserId: l.ownerUserId } }
          let o = e.get(r.Jv, t),
            c = e.get(r.Od, t),
            d = new Set()
          for (; null != c && !d.has(c);) {
            let e = o?.[c]
            if (null == e) break
            d.add(c)
            let t = n.safeParse(e.message?.metadata)
            if (
              (t.success &&
                (s = {
                  conversationId: t.data.branching_from_conversation_id,
                  gizmoId: i,
                  ownerUserId: t.data.branching_from_conversation_owner,
                }),
              e.id === a.messageId || e.message?.id === a.messageId)
            )
              return null == s ? a : { ...a, sandboxSource: s }
            c = e.parent ?? null
          }
          return a
        },
      },
    )
  },
  rWfF(e, t, a) {
    var s = a("alUj"),
      r = a("niyd"),
      n = a("fo2r"),
      l = a("AApV"),
      i = a("OWtl"),
      o = a("Zr0J"),
      c = a("TUMj"),
      d = a("VBQw")
    a.d(
      t,
      {},
      {
        u: function (e) {
          let t,
            a,
            u,
            f,
            g,
            p,
            m,
            h,
            x,
            y,
            _,
            v,
            b,
            j,
            w,
            k,
            N,
            S,
            M = (0, r.c)(46)
          M[0] !== e
            ? (({
                product: m,
                reference: x,
                imageAnalytics: a,
                hasFallbackImage: t,
                loadTimeoutMs: u,
                onLoad: p,
                onError: g,
                src: y,
                alt: _,
                loading: f,
                ...h
              } = e),
              (M[0] = e),
              (M[1] = t),
              (M[2] = a),
              (M[3] = u),
              (M[4] = f),
              (M[5] = g),
              (M[6] = p),
              (M[7] = m),
              (M[8] = h),
              (M[9] = x),
              (M[10] = y),
              (M[11] = _))
            : ((t = M[1]),
              (a = M[2]),
              (u = M[3]),
              (f = M[4]),
              (g = M[5]),
              (p = M[6]),
              (m = M[7]),
              (h = M[8]),
              (x = M[9]),
              (y = M[10]),
              (_ = M[11]))
          let C = void 0 === _ ? "" : _,
            A = (0, n.gh)(i.u),
            P = (0, c.Rn)(),
            T = (0, l.useRef)(null),
            I = (0, l.useRef)(null),
            E = (0, l.useRef)(void 0),
            Y = (0, l.useRef)(void 0)
          M[12] !== a || M[13] !== m || M[14] !== x || M[15] !== A || M[16] !== y || M[17] !== P
            ? ((v = () => ({
                ...a,
                isShoppingResearch:
                  x?.type === "product" && "block" !== a.surface ? (0, o.Cw)(A, P, x) : a.isShoppingResearch,
                product: m,
                productId: m.id ?? "",
                imageUrl: y,
                isVirtualTryOnImage: m.shopping_vto?.generated_images?.some((e) => e.vto_image_url === y),
              })),
              (M[12] = a),
              (M[13] = m),
              (M[14] = x),
              (M[15] = A),
              (M[16] = y),
              (M[17] = P),
              (M[18] = v))
            : (v = M[18])
          let F = v
          M[19] !== F || M[20] !== A
            ? ((b = () => (0, d.QN)(A, F())), (M[19] = F), (M[20] = A), (M[21] = b))
            : (b = M[21])
          let R = (0, l.useEffectEvent)(b)
          return (
            M[22] !== u || M[23] !== f || M[24] !== R
              ? ((j = () => {
                  if (null == u || I.current === T.current) return
                  let e = !1,
                    t = () => {
                      e || I.current === T.current || ((e = !0), (E.current = setTimeout(() => R(), u)))
                    }
                  return (
                    "lazy" === f && null != T.current && "u" > typeof IntersectionObserver
                      ? ((Y.current = new IntersectionObserver((e) => {
                          let [a] = e
                          a.isIntersecting && (Y.current?.disconnect(), t())
                        })),
                        Y.current.observe(T.current))
                      : t(),
                    () => {
                      ;(clearTimeout(E.current), Y.current?.disconnect())
                    }
                  )
                }),
                (M[22] = u),
                (M[23] = f),
                (M[24] = R),
                (M[25] = j))
              : (j = M[25]),
            M[26] !== u || M[27] !== f || M[28] !== y
              ? ((w = [y, u, f]), (M[26] = u), (M[27] = f), (M[28] = y), (M[29] = w))
              : (w = M[29]),
            (0, l.useEffect)(j, w),
            M[30] !== F || M[31] !== p || M[32] !== A
              ? ((k = (e) => {
                  ;((I.current = e.currentTarget),
                    clearTimeout(E.current),
                    Y.current?.disconnect(),
                    (0, d.kE)(A, F()),
                    p?.(e))
                }),
                (M[30] = F),
                (M[31] = p),
                (M[32] = A),
                (M[33] = k))
              : (k = M[33]),
            M[34] !== F || M[35] !== t || M[36] !== g || M[37] !== A
              ? ((N = (e) => {
                  ;((I.current = e.currentTarget), clearTimeout(E.current), Y.current?.disconnect())
                  let a = (function (e) {
                    try {
                      if ("u" < typeof performance || "function" != typeof performance.getEntriesByName) return
                      for (let t of performance.getEntriesByName(e.currentSrc || e.src, "resource").toReversed())
                        if ("resource" === t.entryType && "responseStatus" in t && "number" == typeof t.responseStatus)
                          return t.responseStatus
                    } catch {}
                  })(e.currentTarget)
                  ;(t
                    ? (0, d.kE)(A, { ...F(), imageFetchResponseStatus: a })
                    : (0, d.ZA)(A, F(), e, { imageFetchResponseStatus: a }),
                    g?.(e))
                }),
                (M[34] = F),
                (M[35] = t),
                (M[36] = g),
                (M[37] = A),
                (M[38] = N))
              : (N = M[38]),
            M[39] !== C || M[40] !== f || M[41] !== h || M[42] !== y || M[43] !== k || M[44] !== N
              ? ((S = (0, s.jsx)("img", { ref: T, ...h, alt: C, src: y, loading: f, onLoad: k, onError: N }, y)),
                (M[39] = C),
                (M[40] = f),
                (M[41] = h),
                (M[42] = y),
                (M[43] = k),
                (M[44] = N),
                (M[45] = S))
              : (S = M[45]),
            S
          )
        },
      },
    )
  },
  VBQw(e, t, a) {
    var s = a("ASxG"),
      r = a("PFjh"),
      n = a("OMIV")
    let l = "product_image.render_opportunity",
      i = new WeakMap()
    function o(e) {
      let t = i.get(e.node)
      return (null == t && ((t = { attempts: new Set(), failures: new Set() }), i.set(e.node, t)), t)
    }
    function c({ product: e, productId: t, citationType: a, surface: s }) {
      return JSON.stringify([t || (e.product_lookup_key?.data ? e.product_lookup_key : e.url || e.title), a, s])
    }
    function d(
      e,
      {
        product: t,
        productId: a,
        imageUrl: r,
        citationType: l,
        surface: i,
        isShoppingResearch: o,
        isVirtualTryOnImage: c = !1,
      },
    ) {
      let f = (function (e) {
          if (!e) return ""
          try {
            return new URL(e).hostname
          } catch {
            return ""
          }
        })(r),
        g = "images.openai.com" === f,
        p = g
          ? (function (e) {
              if (!e) return ""
              try {
                let { pathname: t } = new URL(e),
                  a = t.split("/").filter(Boolean),
                  s = []
                for (let e of a) {
                  if (e.length > 16 || s.length >= 2) break
                  s.push(e)
                }
                if (0 === s.length) return ""
                return s.join("/") + (s.length > 1 ? "/" : "")
              } catch {
                return ""
              }
            })(r)
          : "",
        m = e.get(n.M9)?.getContext().user,
        h = m?.country,
        x = (function () {
          let e = {}
          if ("u" < typeof navigator) return e
          if (
            ("boolean" == typeof navigator.onLine && (e.client_online = navigator.onLine),
            !("connection" in navigator) || !navigator.connection)
          )
            return e
          let { connection: t } = navigator
          "string" == typeof t.effectiveType &&
            t.effectiveType.length > 0 &&
            (e.client_effective_connection_type = t.effectiveType)
          let a = u(t.rtt)
          void 0 !== a && (e.client_rtt_ms = a)
          let s = u(t.downlink)
          return (
            void 0 !== s && (e.client_downlink_mbps = s),
            "boolean" == typeof t.saveData && (e.client_save_data = t.saveData),
            e
          )
        })(),
        y = (function (e) {
          let t = { image_resource_timing_available: !1 }
          if (!e || "u" < typeof performance || "function" != typeof performance.getEntriesByName) return t
          try {
            var a
            let s = (function (e) {
              let t = performance.getEntriesByName(e, "resource")
              for (let e = t.length - 1; e >= 0; e -= 1) {
                var a
                let s = t[e]
                if (((a = s), "resource" === a.entryType)) return s
              }
            })(e)
            if (!s) return t
            t.image_resource_timing_available = !0
            let r = u(s.responseStatus)
            void 0 !== r &&
              ((t.image_resource_response_status = r),
              (a = r),
              (t.image_resource_status_bucket =
                0 === a ? "no_http_response" : a >= 100 && a < 600 ? `${Math.floor(a / 100)}xx` : "unknown"))
            let n = u(s.duration)
            void 0 !== n && (t.image_resource_duration_ms = n)
            let l = u(s.responseStart)
            void 0 !== l && (t.image_resource_response_start_ms = l)
            let i = u(s.responseEnd)
            void 0 !== i && (t.image_resource_response_end_ms = i)
            let o = u(s.transferSize)
            void 0 !== o && (t.image_resource_transfer_size_bytes = o)
            let c = u(s.encodedBodySize)
            void 0 !== c && (t.image_resource_encoded_body_size_bytes = c)
            let d = u(s.decodedBodySize)
            ;(void 0 !== d && (t.image_resource_decoded_body_size_bytes = d),
              s.nextHopProtocol && (t.image_resource_next_hop_protocol = s.nextHopProtocol))
          } catch {}
          return t
        })(r)
      return {
        product_id: a,
        citation_type: l,
        surface: i,
        image_url: c || ("" !== r && !/^https?:\/\//i.test(r)) ? void 0 : r,
        tags: c ? ["vto_image"] : void 0,
        image_url_hostname: f,
        from_oai_images: g,
        is_authenticated: m?.custom?.auth_status == null ? void 0 : "logged_in" === m.custom.auth_status,
        ...x,
        ...y,
        oai_img_path_prefix: p || void 0,
        has_showcase_metadata: !!t.showcase_metadata,
        provider: s.YOg(s.YjP()).safeParse(t.providers).data?.[0] ?? t.provider,
        user_country: h,
        is_shopping_research: o,
      }
    }
    function u(e) {
      return "number" == typeof e && Number.isFinite(e) ? e : void 0
    }
    function f(e) {
      return void 0 === e ? "unknown" : e ? "true" : "false"
    }
    function g(e, t, a, s) {
      var n, l
      let i
      e.get(r.T$).count("shopping", t, {
        citation_type: a.citation_type,
        surface: a.surface,
        reason: s,
        product_provider: a.provider ?? "unknown",
        has_showcase_metadata: f(a.has_showcase_metadata),
        from_oai_images: f(a.from_oai_images),
        image_origin: (n = a).image_url
          ? n.from_oai_images
            ? "oai_images"
            : n.image_url_hostname
              ? "external"
              : "invalid_url"
          : "missing_url",
        oai_img_path_prefix:
          ((l = a.oai_img_path_prefix), (i = l?.split("/").filter(Boolean).join("_")) && i.length > 0 ? i : "none"),
        image_resource_timing_available: f(a.image_resource_timing_available),
        image_resource_response_status: a.image_resource_response_status?.toString() ?? "unknown",
        image_resource_status_bucket: a.image_resource_status_bucket ?? "unknown",
        client_online: f(a.client_online),
        client_effective_connection_type: a.client_effective_connection_type ?? "unknown",
        client_save_data: f(a.client_save_data),
        user_country: a.user_country ?? "unknown",
        is_authenticated: f(a.is_authenticated),
        is_shopping_research: f(a.is_shopping_research),
      })
    }
    function p(e, t) {
      let { reason: a } = t,
        s = c(t)
      if (o(e).failures.has(s)) return
      o(e).failures.add(s)
      let r = d(e, t)
      ;(x("shopping.product_image.not_rendered", {
        ...r,
        reason: a,
        ...("load_error" === a
          ? { error_stack_trace: t.isVirtualTryOnImage ? "Virtual try-on image failed to load" : t.errorStackTrace }
          : {}),
      }),
        g(e, "product_image.not_rendered", r, a),
        "missing_url" === a && g(e, l, r, a))
    }
    function m(e, t) {
      let { imageFetchResponseStatus: a } = t,
        s = c(t)
      if (o(e).attempts.has(s)) return
      o(e).attempts.add(s)
      let r = d(e, t)
      ;(x("shopping.product_image.load_attempt", { ...r, image_fetch_response_status: a }), g(e, l, r, "load_attempt"))
    }
    function h(e) {
      return e.length > 2e3 ? e.slice(0, 2e3) + "\u2026" : e
    }
    function x(e, t) {
      let a = {}
      for (let [e, s] of Object.entries(t)) void 0 !== s && (a[e] = s)
    }
    a.d(
      t,
      {},
      {
        QN: function (e, t) {
          ;(m(e, t), p(e, { ...t, reason: "load_timeout" }))
        },
        ZA: function (e, t, a, s) {
          ;(m(e, { ...t, imageFetchResponseStatus: s?.imageFetchResponseStatus }),
            p(e, {
              ...t,
              reason: "load_error",
              errorStackTrace: (function e(t) {
                let a
                if (t instanceof Error) {
                  let e = t.name || "Error",
                    a = t.message.trim(),
                    s = a ? `${e}: ${a}` : e
                  return h(t.stack?.trim() || s)
                }
                return "string" == typeof t && t
                  ? h(t)
                  : ((a = Error("Product image load error")),
                    "function" == typeof Error.captureStackTrace && Error.captureStackTrace(a, e),
                    h(a.stack?.trim() || a.message))
              })(a),
            }))
        },
        b2: p,
        kE: m,
      },
    )
  },
  DC2G(e, t, a) {
    var s = a("alUj"),
      r = a("niyd"),
      n = a("c5Pt"),
      l = a("myM7"),
      i = a("HOLv")
    a.d(
      t,
      {},
      {
        Y: function (e) {
          let t,
            a,
            o = (0, r.c)(5),
            { alt: c, compact: d } = e,
            u = void 0 !== d && d ? n.v : l.U
          return (
            o[0] !== u ? ((t = (0, s.jsx)(i.I, { asset: u })), (o[0] = u), (o[1] = t)) : (t = o[1]),
            o[2] !== c || o[3] !== t
              ? ((a = (0, s.jsx)("div", {
                  "data-theme": "light",
                  className: "absolute inset-0 flex items-center justify-center text-tertiary",
                  role: "img",
                  "aria-label": c,
                  children: t,
                })),
                (o[2] = c),
                (o[3] = t),
                (o[4] = a))
              : (a = o[4]),
            a
          )
        },
      },
    )
  },
  DixB(e, t, a) {
    a.d(
      t,
      {},
      {
        S: function (e, t) {
          let a = e.id?.trim(),
            s = e.title.trim()
          return a && s && null != e.url && null != e.query && null != e.provider
            ? {
                saved_target: {
                  identity: { namespace: "product", key: a },
                  sidebar_params: {
                    name: s,
                    category: "product_rationale_and_reviews",
                    multi_message_mode: !0,
                    extra_params: {
                      product_lookup_key: e.product_lookup_key ?? void 0,
                      rewritten_queries: t?.length ? t : void 0,
                      saved_product_shell: { id: a, url: e.url, query: e.query, provider: e.provider },
                    },
                  },
                },
                display_data: { name: s, image_url: e.image_urls?.[0] ?? null },
              }
            : null
        },
      },
    )
  },
  IxWh(e, t, a) {
    var s = a("Vzyk"),
      r = a.n(s)
    function n(e, t = "ltr") {
      let a = Math.max(0, e.scrollWidth - e.clientWidth)
      if ("rtl" === t) return { maximum: 0, minimum: -a }
      let s = e.firstElementChild,
        r = Math.min(a, s instanceof HTMLElement ? Math.max(0, l(e, s, t)) : 0)
      return { maximum: a, minimum: r }
    }
    function l(e, t, a) {
      return "rtl" === a
        ? t.offsetLeft - e.offsetLeft + t.offsetWidth - e.clientWidth + i(e, a)
        : t.offsetLeft - e.offsetLeft - i(e, a)
    }
    function i(e, t) {
      let a = Number.parseFloat(
        "rtl" === t ? getComputedStyle(e).scrollPaddingRight : getComputedStyle(e).scrollPaddingLeft,
      )
      return Number.isNaN(a) ? 0 : a
    }
    a.d(
      t,
      {},
      {
        b: n,
        z: function (e, t, a = "ltr") {
          let { maximum: s, minimum: o } = n(e, a),
            c = "rtl" === a ? -t : t,
            d = r()(e.scrollLeft + c * (e.clientWidth - i(e, a)), o, s),
            u = e.children
          for (let n = 1 === t ? 0 : u.length - 1; n >= 0 && n < u.length; n += t) {
            let t = u.item(n)
            if (!(t instanceof HTMLElement)) continue
            let i = r()(l(e, t, a), o, s)
            if ((1 === c && i >= d - 1) || (-1 === c && i <= d + 1)) return i
          }
          return 1 === c ? s : o
        },
      },
    )
  },
  BrP7(e, t, a) {
    a.d(t, { t: () => N })
    var s = a("alUj"),
      r = a("niyd"),
      n = a("s3Uq"),
      l = a("on57"),
      i = a("HgnK"),
      o = a("nucZ"),
      c = a("AApV"),
      d = a("UxN3"),
      u = a("L8Yo"),
      f = a("Fx3v"),
      g = a("hZax"),
      p = a("v2mk"),
      m = a("ygO2")
    let h = {
      medium: { icon: "size-9", caption: "w-9" },
      large: { icon: "size-10", caption: "w-10" },
      xl: { icon: "size-12", caption: "w-12" },
    }
    function x(e) {
      let t,
        a,
        n,
        i,
        o,
        c,
        d,
        u,
        f,
        g,
        p,
        x,
        y = (0, r.c)(26)
      y[0] !== e
        ? (({ children: t, icon: a, size: i, surface: o, labelVisibility: c, ...n } = e),
          (y[0] = e),
          (y[1] = t),
          (y[2] = a),
          (y[3] = n),
          (y[4] = i),
          (y[5] = o),
          (y[6] = c))
        : ((t = y[1]), (a = y[2]), (n = y[3]), (i = y[4]), (o = y[5]), (c = y[6]))
      let _ = void 0 === o ? "elevated" : o,
        v = void 0 === c ? "visible" : c,
        b = "large" === i && "visible" === v && "pb-1.5"
      y[7] !== b ? ((d = (0, l.A)("group/labeled-icon flex-col gap-1.5", b)), (y[7] = b), (y[8] = d)) : (d = y[8])
      let j = "elevated" === _ ? "border shadow-xs" : "border-hairline",
        w = h[i]
      ;(y[9] !== j || y[10] !== w.icon
        ? ((u = (0, l.A)(
            "flex items-center justify-center rounded-full border-default bg-surface text-default group-not-aria-selected/labeled-icon:group-not-disabled/labeled-icon:group-not-aria-disabled/labeled-icon:group-hover/labeled-icon:bg-secondary-ghost-hover group-focus-visible/labeled-icon:ring-2 group-focus-visible/labeled-icon:ring-ring group-aria-selected/labeled-icon:border-transparent group-aria-selected/labeled-icon:bg-accent-solid group-aria-selected/labeled-icon:text-accent-solid",
            j,
            w.icon,
          )),
          (y[9] = j),
          (y[10] = w.icon),
          (y[11] = u))
        : (u = y[11]),
        y[12] !== a || y[13] !== u
          ? ((f = (0, s.jsx)("span", { className: u, children: a })), (y[12] = a), (y[13] = u), (y[14] = f))
          : (f = y[14]))
      let k = "hidden" === v ? "sr-only" : "text-center text-sm leading-4 whitespace-normal",
        N = "visible" === v && h[i].caption
      return (
        y[15] !== N || y[16] !== k ? ((g = (0, l.A)(k, N)), (y[15] = N), (y[16] = k), (y[17] = g)) : (g = y[17]),
        y[18] !== t || y[19] !== g
          ? ((p = (0, s.jsx)("span", { className: g, children: t })), (y[18] = t), (y[19] = g), (y[20] = p))
          : (p = y[20]),
        y[21] !== n || y[22] !== p || y[23] !== d || y[24] !== f
          ? ((x = (0, s.jsxs)(m.$, {
              ...n,
              className: d,
              color: "ghostTertiary",
              size: "inline",
              focusRing: "none",
              children: [f, p],
            })),
            (y[21] = n),
            (y[22] = p),
            (y[23] = d),
            (y[24] = f),
            (y[25] = x))
          : (x = y[25]),
        x
      )
    }
    let y = "flex min-w-0 gap-1.5 rounded-md py-1 font-medium",
      _ = {
        closeButtonClassName: "flex h-7 w-5 items-center justify-center",
        itemClassName: "shrink-0",
        listClassName: "flex min-w-0 items-center gap-0.5",
        segmentedEdges: !1,
        selectedClassName: "bg-surface-secondary text-default",
        selectionIndicator: null,
        tabButtonClassName: `${y} px-2`,
        unselectedTextClassName: "text-secondary",
        unselectedClassName: "hover:bg-surface-secondary",
      },
      v = "flex min-w-0 gap-1.5 rounded-full ring-inset",
      b = {
        ..._,
        listClassName: "-ms-3 flex min-w-0 items-center gap-1",
        selectedClassName: "bg-text/5 text-default",
        tabButtonClassName: `${v} min-h-9 px-3 leading-5 font-normal`,
        unselectedClassName: "hover:bg-secondary-ghost-hover",
      },
      j = {
        ..._,
        listClassName: "flex min-w-0 items-center",
        selectedClassName: "bg-secondary-ghost-hover text-default font-medium",
        tabButtonClassName: "flex min-w-0 rounded-full px-4 py-2.25 leading-5 ring-inset",
        unselectedClassName: "font-normal hover:bg-secondary-ghost-hover hover:text-default",
      },
      w = {
        ..._,
        listClassName: "flex min-w-0 items-center gap-1",
        selectedClassName: "bg-secondary-ghost-hover text-default",
        tabButtonClassName: "flex h-9 min-w-0 rounded-full border border-transparent py-0 font-medium ring-inset",
        unselectedClassName: "hover:bg-background-secondary-ghost-hover/50 hover:text-default",
      },
      k = {
        text: {
          ..._,
          listClassName: "flex min-w-0 items-center justify-center gap-5",
          tabButtonClassName: "flex min-h-9 min-w-0 items-center font-medium",
          selectedClassName: "text-default font-semibold",
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "hover:text-default",
        },
        segmented: {
          closeButtonClassName: "px-1",
          itemClassName: "flex-1",
          listClassName: "border-default flex items-center rounded-lg border",
          segmentedEdges: !0,
          selectedClassName: "bg-text-emphasis/25 text-default",
          selectionIndicator: null,
          tabButtonClassName: "relative flex-1 rounded-none px-4 py-1.5 font-medium",
          unselectedTextClassName: "text-secondary",
          unselectedClassName: "hover:bg-text-emphasis/5",
        },
        toolbar: _,
        settings: { ..._, tabButtonClassName: `${y} button-toolbar` },
        search: {
          ..._,
          textSizeClassName: "text-base",
          listClassName: "flex min-w-0 items-center gap-px",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
          tabButtonClassName:
            "flex h-8 min-w-0 gap-1.5 rounded-[calc(var(--radius-2xl)-var(--spacing)-1px)] px-3 font-medium",
        },
        inset: {
          ..._,
          listClassName:
            "inline-flex min-w-0 max-w-full items-center gap-0.5 rounded-[10px] bg-surface-secondary/92 p-0.5",
        },
        page: {
          ..._,
          listClassName: "-ms-2 flex min-w-0 items-center gap-2",
          tabButtonClassName: `${_.tabButtonClassName} ring-inset`,
        },
        pill: {
          ..._,
          listClassName: "flex min-w-0 items-center gap-1",
          selectedClassName: "bg-text/5 text-default ring-1 ring-border-strong",
          tabButtonClassName:
            "flex min-w-0 gap-1.5 rounded-full border border-transparent px-4 py-2 font-medium ring-inset",
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        choice: { ..._, listClassName: "flex min-w-0 flex-wrap items-center gap-2" },
        filter: b,
        searchFilter: {
          ...b,
          tabButtonClassName: `${v} min-h-9 px-3 leading-[18px] font-normal tracking-[-0.08px]`,
          textSizeClassName: "text-[13px]",
        },
        globalSearchFilter: { ...w, tabButtonClassName: `${w.tabButtonClassName} px-4` },
        sectionFilter: {
          ...b,
          listClassName: "flex max-w-full min-w-0 flex-wrap items-center gap-2",
          tabButtonClassName: `${v} min-h-9 px-4 py-2 font-medium @lg:min-h-9.5 @lg:py-2.25`,
          textSizeClassName: "text-[0.9375rem]/5 @lg:text-[0.875rem]/5",
        },
        compactFilter: {
          ...b,
          listClassName: "flex min-w-0 items-center gap-1",
          tabButtonClassName: `${v} min-h-8 px-3 py-1.5 font-medium`,
          textSizeClassName: "text-[0.875rem]/5",
        },
        editor: {
          ..._,
          listClassName: "-ms-3 flex min-w-0 items-center gap-1 md:ms-0 md:gap-0",
          selectedClassName: "bg-text/5 text-default",
          tabButtonClassName:
            "flex min-h-9 min-w-0 gap-1.5 rounded-full px-3 leading-5 font-normal ring-inset md:min-h-9.5 md:px-4",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        browse: w,
        directory: {
          ..._,
          listClassName: "flex min-w-0 max-w-full items-center gap-0 p-px",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          tabButtonClassName:
            "flex h-9 min-w-0 rounded-full border border-transparent px-4 py-0 text-sm leading-5 font-medium ring-inset",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        segmentedPill: j,
        segmentedPillMuted: {
          ...j,
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "font-normal hover:bg-secondary-ghost-hover hover:text-default dark:text-text/50",
        },
        compactSegmentedPill: {
          ...j,
          listClassName: "flex min-w-0 items-center gap-1 px-0.5",
          tabButtonClassName: "flex h-8 min-w-0 rounded-full px-3 leading-5 ring-inset",
          textSizeClassName: "text-base",
          unselectedClassName: "font-medium hover:bg-secondary-ghost-hover hover:text-default",
          unselectedTextClassName: "text-tertiary",
        },
        profile: {
          ..._,
          itemClassName: "flex-1",
          listClassName: "flex min-w-0 items-center",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          tabButtonClassName:
            "flex h-9 w-full min-w-0 justify-center rounded-full border border-transparent px-3 py-0 font-medium",
          unselectedClassName: "hover:text-default",
        },
        icon: { ..._, listClassName: "flex max-w-full min-w-0 flex-wrap items-start justify-center gap-x-8 gap-y-2" },
        underline: {
          closeButtonClassName: "px-1",
          itemClassName: "shrink-0 pb-2",
          listClassName: "border-default flex min-w-0 items-start gap-8 border-b",
          segmentedEdges: !1,
          selectedClassName: "text-default",
          selectionIndicator: "underline",
          tabButtonClassName: "flex min-w-0 gap-1.5 font-medium",
          unselectedTextClassName: "text-secondary",
          unselectedClassName: "hover:text-default",
        },
      }
    function N(e) {
      let t,
        a,
        i,
        o = (0, r.c)(45),
        {
          tabs: h,
          selectedKey: y,
          onSelect: _,
          onTabClick: v,
          onTabHover: b,
          onTabLeave: j,
          className: w,
          fill: N,
          scrollable: C,
          tabListRef: A,
          variant: P,
          ariaLabel: T,
          ariaLabelledBy: I,
          activationMode: E,
          animateSelection: Y,
          dividerBefore: F,
        } = e,
        R = void 0 !== N && N,
        D = void 0 !== C && C,
        U = void 0 === P ? "segmented" : P,
        G = void 0 === E ? "automatic" : E,
        L = void 0 !== Y && Y,
        $ = (0, c.useId)(),
        O = k[U]
      o[0] !== U ? ((t = (0, p.E)(U, "inset", "choice")), (o[0] = U), (o[1] = t)) : (t = o[1])
      let B = t,
        q = (0, g.Zj)(!B && "icon" !== U && "text-secondary" === O.unselectedTextClassName && "2200939124")
      o[2] !== L || o[3] !== U
        ? ((a = L && (0, p.E)(U, "segmentedPill", "segmentedPillMuted")), (o[2] = L), (o[3] = U), (o[4] = a))
        : (a = o[4])
      let z = a,
        V = z ? "text-default font-medium" : O.selectedClassName
      if (
        o[5] !== G ||
        o[6] !== z ||
        o[7] !== T ||
        o[8] !== I ||
        o[9] !== w ||
        o[10] !== F ||
        o[11] !== R ||
        o[12] !== _ ||
        o[13] !== v ||
        o[14] !== b ||
        o[15] !== j ||
        o[16] !== O.closeButtonClassName ||
        o[17] !== O.itemClassName ||
        o[18] !== O.listClassName ||
        o[19] !== O.segmentedEdges ||
        o[20] !== O.selectionIndicator ||
        o[21] !== O.tabButtonClassName ||
        o[22] !== O.textSizeClassName ||
        o[23] !== O.unselectedClassName ||
        o[24] !== O.unselectedTextClassName ||
        o[25] !== D ||
        o[26] !== V ||
        o[27] !== y ||
        o[28] !== $ ||
        o[29] !== A ||
        o[30] !== h ||
        o[31] !== q ||
        o[32] !== B ||
        o[33] !== U
      ) {
        let e,
          t,
          a = (0, l.A)(q ? "text-tertiary" : O.unselectedTextClassName, O.unselectedClassName),
          r = B ? m.$ : "button"
        ;(o[35] !== w || o[36] !== R || o[37] !== O.listClassName || o[38] !== D
          ? ((e = (0, l.A)(O.listClassName, { "w-full": R, "hide-scrollbar overflow-x-auto overflow-y-hidden": D }, w)),
            (o[35] = w),
            (o[36] = R),
            (o[37] = O.listClassName),
            (o[38] = D),
            (o[39] = e))
          : (e = o[39]),
          o[40] !== G || o[41] !== _ || o[42] !== D || o[43] !== h
            ? ((t = (e) => {
                let t
                if ((0, f.r)(e) || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return
                let a = Array.from(e.currentTarget.querySelectorAll('[role="tab"]')),
                  s = a.findIndex((t) => t === e.target)
                if (s < 0 || 0 === a.length) return
                ;(e.preventDefault(), e.stopPropagation())
                let r = "rtl" === getComputedStyle(e.currentTarget).direction
                ;((t =
                  "Home" === e.key
                    ? 0
                    : "End" === e.key
                      ? a.length - 1
                      : (s + (e.key === (r ? "ArrowLeft" : "ArrowRight") ? 1 : -1) + a.length) % a.length),
                  a[t]?.focus(),
                  D && a[t]?.scrollIntoView({ block: "nearest", inline: "nearest" }))
                let n = h[t]
                null != n && "automatic" === G && _(n.key, e.timeStamp)
              }),
              (o[40] = G),
              (o[41] = _),
              (o[42] = D),
              (o[43] = h),
              (o[44] = t))
            : (t = o[44]),
          (i = (0, s.jsx)("div", {
            ref: A,
            role: "tablist",
            tabIndex: -1,
            "aria-label": T,
            "aria-labelledby": I,
            className: e,
            onWheel: D ? S : void 0,
            onKeyDown: t,
            children: h.map((e, t) => {
              let i,
                o,
                c = e.key === y,
                f = c ? V : a,
                g = 0 === t,
                p = t === h.length - 1,
                m = {
                  id: null == e.panelId ? void 0 : `${e.panelId}-tab`,
                  type: "button",
                  role: "tab",
                  "aria-controls": e.panelId,
                  "aria-label": e.ariaLabel,
                  "aria-selected": c,
                  tabIndex: c || (null == y && g) ? 0 : -1,
                  onPointerEnter: null == b ? void 0 : () => b(e.key),
                  onPointerLeave: j,
                  onClick: (t) => {
                    ;((c && "manual" !== G) || _(e.key, t.timeStamp), v?.(e.key))
                  },
                }
              return (
                "inset" === U
                  ? ((i = c ? "segmentedInsetSelected" : "ghost"), (o = "compact"))
                  : "choice" === U && ((i = c ? "choiceSelected" : "outlineGhost"), (o = "dialogAction")),
                (0, s.jsxs)(
                  "div",
                  {
                    className: (0, l.A)("relative flex min-w-0 items-center", O.itemClassName, {
                      "flex-1": R,
                      "group/tab": null != e.onClose,
                    }),
                    children: [
                      g || e.key !== F
                        ? null
                        : (0, s.jsx)("span", { "aria-hidden": !0, className: "mx-2 h-4 w-px shrink-0 bg-border" }),
                      "icon" === U
                        ? (0, s.jsx)(x, { ...m, icon: e.icon, size: "large", children: e.name })
                        : (0, s.jsxs)(r, {
                            ...m,
                            className: (0, l.A)(
                              { "min-w-0 flex-1 justify-center": R, "relative isolate": z },
                              !B && [
                                "cursor-interaction items-center select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
                                O.textSizeClassName ?? "text-sm",
                                O.tabButtonClassName,
                                "browse" === U && (e.iconOnly && !R ? "w-9 justify-center" : "px-4"),
                                D && "ring-inset",
                                O.segmentedEdges && g && "rounded-l-md",
                                O.segmentedEdges && p && "rounded-r-md",
                                "browse" === U && e.highlighted
                                  ? ["bg-yellow/15 text-yellow light:text-default", c && "ring-1 ring-border-strong"]
                                  : f,
                              ],
                            ),
                            color: i,
                            radius: "choice" === U ? "full" : void 0,
                            size: o,
                            children: [
                              z && c ? (0, s.jsx)(M, { layoutId: $ }) : null,
                              null != e.icon
                                ? (0, s.jsx)("span", {
                                    "aria-hidden": "true",
                                    className: "icon-xs flex shrink-0 items-center justify-center",
                                    children: e.icon,
                                  })
                                : null,
                              e.iconOnly || R
                                ? (0, s.jsx)("span", {
                                    className: e.iconOnly ? "sr-only" : "truncate",
                                    children: e.name,
                                  })
                                : e.name,
                            ],
                          }),
                      "underline" === O.selectionIndicator && c
                        ? (0, s.jsx)("div", { className: "absolute inset-x-0 bottom-[-1px] h-px bg-neutral-solid" })
                        : null,
                      null != e.onClose
                        ? (0, s.jsx)("button", {
                            type: "button",
                            "aria-label": e.closeLabel,
                            className: (0, l.A)(
                              "cursor-interaction text-tertiary hover:text-default",
                              O.closeButtonClassName,
                            ),
                            onClick: e.onClose,
                            children: (0, s.jsx)(d.bF, {
                              "aria-hidden": !1,
                              asset16: n.Q,
                              legacyIcon: u.A,
                              legacyClassName: "icon-2xs",
                            }),
                          })
                        : null,
                      O.segmentedEdges && !p
                        ? (0, s.jsx)("div", { className: "h-full w-px self-stretch bg-border" })
                        : null,
                    ],
                  },
                  e.key,
                )
              )
            }),
          })),
          (o[5] = G),
          (o[6] = z),
          (o[7] = T),
          (o[8] = I),
          (o[9] = w),
          (o[10] = F),
          (o[11] = R),
          (o[12] = _),
          (o[13] = v),
          (o[14] = b),
          (o[15] = j),
          (o[16] = O.closeButtonClassName),
          (o[17] = O.itemClassName),
          (o[18] = O.listClassName),
          (o[19] = O.segmentedEdges),
          (o[20] = O.selectionIndicator),
          (o[21] = O.tabButtonClassName),
          (o[22] = O.textSizeClassName),
          (o[23] = O.unselectedClassName),
          (o[24] = O.unselectedTextClassName),
          (o[25] = D),
          (o[26] = V),
          (o[27] = y),
          (o[28] = $),
          (o[29] = A),
          (o[30] = h),
          (o[31] = q),
          (o[32] = B),
          (o[33] = U),
          (o[34] = i))
      } else i = o[34]
      return i
    }
    function S(e) {
      let t = e.deltaX || e.deltaY
      0 !== t && (e.currentTarget.scrollLeft = e.currentTarget.scrollLeft + t)
    }
    function M(e) {
      let t,
        a,
        n = (0, r.c)(5),
        { layoutId: l } = e,
        c = 0.25 * !(0, i.I)()
      return (
        n[0] !== c ? ((t = { type: "spring", duration: c, bounce: 0 }), (n[0] = c), (n[1] = t)) : (t = n[1]),
        n[2] !== l || n[3] !== t
          ? ((a = (0, s.jsx)(o.P.span, {
              "aria-hidden": !0,
              layoutId: l,
              initial: !1,
              className: "absolute inset-0 -z-10 rounded-full bg-secondary-ghost-hover",
              transition: t,
            })),
            (n[2] = l),
            (n[3] = t),
            (n[4] = a))
          : (a = n[4]),
        a
      )
    }
  },
  nUGc(e, t, a) {
    let s = (0, a("AApV").createContext)(null)
    a.d(t, {}, { K: s })
  },
  r21w(e, t, a) {
    a.d(t, { a: () => l })
    var s = a("alUj"),
      r = a("niyd"),
      n = a("on57")
    function l(e) {
      let t,
        a,
        l,
        i,
        o = (0, r.c)(8)
      return (
        o[0] !== e ? (({ className: t, ...a } = e), (o[0] = e), (o[1] = t), (o[2] = a)) : ((t = o[1]), (a = o[2])),
        o[3] !== t ? ((l = (0, n.A)("Placeholder-M5Cmfu", t)), (o[3] = t), (o[4] = l)) : (l = o[4]),
        o[5] !== a || o[6] !== l
          ? ((i = (0, s.jsx)("div", { className: l, ...a })), (o[5] = a), (o[6] = l), (o[7] = i))
          : (i = o[7]),
        i
      )
    }
  },
  SUhA(e, t, a) {
    var s = a("niyd"),
      r = a("V6y6"),
      n = a("fo2r"),
      l = a("AApV"),
      i = a("Biv6"),
      o = a("CBsD"),
      c = a("kfGJ"),
      d = a("gTKF"),
      u = a("zHp1"),
      f = a("YeiR")
    a.d(
      t,
      {},
      {
        D: function (e) {
          let t,
            a,
            g,
            p,
            m,
            h,
            x,
            y,
            _ = (0, s.c)(38),
            { src: v, conversationId: b, hostId: j, imageAssetResolver: w, shouldLoadFileDataUrl: k } = e,
            N = (0, r.jE)(),
            S = (0, n._U)(i.Qk, b),
            M = j ?? S ?? c.fI,
            C = (0, c.Qz)(M)
          _[0] !== b
            ? ((t = null == b ? null : { kind: "app-server", conversationId: b }), (_[0] = b), (_[1] = t))
            : (t = _[1])
          let A = (0, n._U)(d.threadExecutorTargetByThread$, t),
            P = A?.hostId === M ? A.environmentId : void 0,
            [T, I] = (0, l.useState)(null)
          _[2] !== v ? ((a = v.trim()), (_[2] = v), (_[3] = a)) : (a = _[3])
          let E = a.length > 0,
            Y = E && (0, u.fi)(v) ? v : "",
            {
              dataUrl: F,
              src: R,
              isLoading: D,
              isError: U,
              loadSource: G,
              loadTiming: L,
              imageCacheHit: $,
              isShowingCachedImage: O,
              imageCheck: B,
              refetch: q,
              deleted: z,
            } = (0, u.vM)(Y, w)
          _[4] !== E || _[5] !== C.id || _[6] !== C.kind || _[7] !== M || _[8] !== v
            ? ((g = E ? (0, o.IY)(v) : null),
              (p = "local" === C.kind && C.id === M && null != g ? (0, f.B)(g) : null),
              (_[4] = E),
              (_[5] = C.id),
              (_[6] = C.kind),
              (_[7] = M),
              (_[8] = v),
              (_[9] = g),
              (_[10] = p))
            : ((g = _[9]), (p = _[10]))
          let V = p,
            K = T?.src === v && T.environmentId === P ? T : null,
            H = K?.dataUrl ?? null,
            W = E ? (R ?? V ?? (null != g || Y ? H : v)) : null
          ;(_[11] !== g ||
          _[12] !== b ||
          _[13] !== V ||
          _[14] !== P ||
          _[15] !== M ||
          _[16] !== N ||
          _[17] !== k ||
          _[18] !== v
            ? ((m = () => {
                if (null == g || (null != V && !k)) return
                let e = !1
                return (
                  I({ src: v, dataUrl: null, environmentId: P, isLoading: !0 }),
                  (0, o.fB)(g, M, N, void 0, b, P).then((t) => {
                    e || I({ src: v, dataUrl: t, environmentId: P, isLoading: !1 })
                  }),
                  () => {
                    e = !0
                  }
                )
              }),
              (h = [g, b, V, P, M, N, k, v]),
              (_[11] = g),
              (_[12] = b),
              (_[13] = V),
              (_[14] = P),
              (_[15] = M),
              (_[16] = N),
              (_[17] = k),
              (_[18] = v),
              (_[19] = m),
              (_[20] = h))
            : ((m = _[19]), (h = _[20])),
            (0, l.useEffect)(m, h),
            _[21] !== F || _[22] !== H || _[23] !== v
              ? ((x = F ?? H ?? (v.startsWith("data:image/") ? v : null)),
                (_[21] = F),
                (_[22] = H),
                (_[23] = v),
                (_[24] = x))
              : (x = _[24]))
          let Q = F ?? H ?? W,
            Z = D || (null != g && null == V && (null == K || K.isLoading)),
            J = !!Y && U
          return (
            _[25] !== z ||
            _[26] !== $ ||
            _[27] !== B ||
            _[28] !== O ||
            _[29] !== G ||
            _[30] !== L ||
            _[31] !== W ||
            _[32] !== q ||
            _[33] !== x ||
            _[34] !== Q ||
            _[35] !== Z ||
            _[36] !== J
              ? ((y = {
                  dataUrl: x,
                  previewSrc: W,
                  downloadSrc: Q,
                  isLoading: Z,
                  isError: J,
                  loadSource: G,
                  loadTiming: L,
                  imageCacheHit: $,
                  isShowingCachedImage: O,
                  imageCheck: B,
                  refetch: q,
                  deleted: z,
                }),
                (_[25] = z),
                (_[26] = $),
                (_[27] = B),
                (_[28] = O),
                (_[29] = G),
                (_[30] = L),
                (_[31] = W),
                (_[32] = q),
                (_[33] = x),
                (_[34] = Q),
                (_[35] = Z),
                (_[36] = J),
                (_[37] = y))
              : (y = _[37]),
            y
          )
        },
      },
    )
  },
  IZUf(e, t, a) {
    var s = a("fo2r"),
      r = a("Kwur"),
      n = a("jU86")
    let l = (0, s.RD)(n.oD, ({ scope: e }) => ({
      queryKey: ["library-api", e.value.accountId, e.value.userId, "favorite-folders"],
      staleTime: 3e4,
      queryFn: async ({ signal: t }) =>
        (
          await r.Request.safeGet("/files/library/nodes", {
            additionalHeaders: { "ChatGPT-Account-ID": e.value.accountId },
            parameters: {
              query: { parent_directory_id: null, cursor: null, include_files: !1, hydrate_folder_thumbnails: !0 },
            },
            signal: t,
          })
        ).items
          .filter(
            (e) =>
              "directory" === e.kind &&
              !0 !== e.is_root &&
              null == e.direct_share_id &&
              null == e.shared_by &&
              "shared" !== e.access_kind &&
              "mounted" !== e.access_kind &&
              !e.id.startsWith("library:") &&
              !e.id.startsWith("external-") &&
              e.name.trim().length > 0,
          )
          .sort((e, t) => e.name.localeCompare(t.name)),
    }))
    a.d(
      t,
      {},
      {
        F: async function (e, t, a) {
          ;(await r.Request.safePatch("/files/library/files/{library_file_id}/move", {
            additionalHeaders: { "ChatGPT-Account-ID": e.value.accountId },
            parameters: { path: { library_file_id: t } },
            requestBody: { directory_id: a },
          }),
            await e.queryClient.invalidateQueries({ queryKey: ["library-api", e.value.accountId, e.value.userId] }))
        },
        Y: l,
      },
    )
  },
  FFnF(e, t, a) {
    a.d(t, { K: () => h })
    var s = a("EA6X"),
      r = a("MVHH")
    ;(a("E8Sp"), a("SPnB"))
    var n = a("OOaz"),
      l = a("TJEh"),
      i = a("tZxZ"),
      o = a("SGsN"),
      c = a("svjy"),
      d = a("yGJW")
    a("kfGJ")
    var u = a("OMIV"),
      f = a("whGw"),
      g = a("ASxG"),
      p = a("v2mk")
    let m = g.Ikc({
      id: g.YjP(),
      url: g.YjP(),
      query: g.YjP(),
      provider: g.YjP(),
      image_urls: g
        .YOg(g.YjP().min(1))
        .optional()
        .catch(void 0),
    })
    async function h(e, t, a, h) {
      let { sidebar_params: x, identity: y } = t.saved_target,
        _ = "generic_entity"
      ;((0, l.PN)(x.category)
        ? (_ = "local_business")
        : "product" === x.category || "product_rationale_and_reviews" === x.category
          ? (_ = "product")
          : "image" === x.category && (_ = "image"),
        (0, d.yy)(e, s.HR, {
          actionType: "CHATGPT_ENGAGEMENT_ACTION_TYPE_CLICKED",
          surfaceLocation: s.Rc.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_LIBRARY,
          entityAffordance: s.YY.CHATGPT_ENTITY_AFFORDANCE_SAVED_ENTITY_LIBRARY_ITEM,
          entityId: y?.key,
          entityCategory: _,
          contentReferenceType: "entity",
        }),
        (0, d.yy)(e, r.aF, {
          eventType: "CHATGPT_WEB_SAVED_ENTITIES_INTERACTION_EVENT_TYPE_LIBRARY_ITEM_CLICKED",
          entityKind: _,
          surface: "grid" === a ? "library_grid" : "library_list",
        }))
      let v = e.get(c.g)
      if (!e.get(u.M9)?.getDynamicConfig("2347841422").get("enabled_entity_categories", []).includes(x.category))
        return void e
          .get(o.Id)
          .danger(
            v.formatMessage({
              id: "library.savedEntity.unsupportedCategory",
              defaultMessage: "We do not support saving this entity category yet",
              description: "Error when a saved Library item has an entity category that cannot be opened",
            }),
            { errorAnalytics: { toastId: "library.savedEntity.unsupportedCategory" } },
          )
      let b = (0, n.co)()
      ;("product_rationale_and_reviews" === x.category &&
        (function (e) {
          let t = e.saved_target.sidebar_params.extra_params,
            a = m.safeParse(t?.saved_product_shell)
          if (!a.success) return
          let s = a.data.image_urls
          s?.length || (s = e.display_data.image_url ? [e.display_data.image_url] : void 0)
          let [r] = (0, f.b$)({
            type: "product",
            product: {
              ...a.data,
              title: e.display_data.name,
              image_urls: s,
              product_lookup_key: t?.product_lookup_key,
            },
          })
          if (null == r) return
          let n = t?.rewritten_queries,
            l = Array.isArray(n) ? n.filter((e) => "string" == typeof e && e.length > 0) : void 0
          ;(({
            ...r,
            0: (function (e) {
              if (!(0, p.E)(e?.version, "0", "1") || !e.data) return e
              try {
                let t = g.g1P(g.YjP(), g.L5J()).safeParse(JSON.parse(e.data))
                if (!t.success) return e
                return {
                  ...e,
                  data: JSON.stringify({
                    ...t.data,
                    known_ids: t.data.all_ids ?? t.data.known_ids,
                    metadata_sources: null,
                    included_image_hashes: [],
                    variant_sources:
                      null != e.variant_options_query && Object.keys(e.variant_options_query).length > 0
                        ? t.data.variant_sources
                        : null,
                  }),
                }
              } catch {
                return e
              }
            })(r.product_lookup_key),
          }),
            l?.length)
        })(t),
        await (0, i.openChatGptEntitySidePanel)(e, {
          libraryOrigin: t.origin,
          savedEntityTarget: t.saved_target,
          category: x.category,
          extraParams: x.extra_params,
          locale: v.locale,
          messageId: "client-created-root",
          query: x.name,
          shouldBlockExternalEgress: !1,
          sourceConversationId: b,
          businessPreview: (0, l.PN)(x.category)
            ? { name: t.display_data.name, image_url: t.display_data.image_url }
            : void 0,
        }))
    }
  },
  DIdv(e, t, a) {
    var s = a("w7Qu"),
      r = a("bWX0"),
      n = a("v2mk"),
      l = a("PABA")
    let i = /^external-gdrive:file:([A-Za-z0-9_-]+)$/u,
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
      c = new Set([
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
      d = new Map([
        ["application/x-ipynb+json", "ipynb"],
        ["application/vnd.ms-excel.sheet.macroenabled.12", "xlsx"],
        ...l.f.map(({ officeMimeType: e, importKind: t }) => [e, t]),
        ["text/csv", "csv"],
        ["text/tab-separated-values", "tsv"],
      ])
    function u(e) {
      let t = f(e)
      if (null != t) {
        let e = d.get(t)
        if (null != e) return e
      }
      let a = (null == e.file_extension ? null : (0, s.Yg)(`file.${e.file_extension}`)) ?? (0, s.Yg)(e.file_name)
      return (0, n.E)(a, "pdf", "tex") ? null : a
    }
    function f(e) {
      return e.mime_type?.split(";")[0]?.trim().toLowerCase() || null
    }
    a.d(
      t,
      {},
      {
        CR: function (e, { canStreamVideo: t = !1 } = {}) {
          var a, s, l, i
          let d, g, p
          if ("deep_research_report" === e.library_artifact_type) return "deep-research"
          let m = e.file_extension ? `${e.file_name}.${e.file_extension}` : e.file_name
          if (t && ("video" === e.library_file_category || f(e)?.startsWith("video/") || /\.(?:mp4|webm)$/iu.test(m)))
            return "video"
          if (((d = f((a = e))), "image" === a.library_file_category || d?.startsWith("image/") === !0)) return "image"
          if (
            ((g = f((s = e))), "pdf" === s.library_file_category || "application/pdf" === g || (0, r.ZH)(s.file_name))
          )
            return "pdf"
          if (null != u(e)) return "artifact"
          if ((0, r.e$)(m) || "text/markdown" === f(e)) return "markdown"
          let h = (0, r.Zo)(m)
          return (0, n.E)(h, "html", "htm") || "text/html" === f(e)
            ? "html"
            : ((l = e),
                (i = h),
                (p = f(l)),
                "text" === l.library_file_category ||
                  p?.startsWith("text/") === !0 ||
                  (null != p && c.has(p)) ||
                  (null != i && o.has(i)))
              ? "text"
              : "unsupported"
        },
        FE: u,
        ZB: function (e, t) {
          let a = (0, r.Zo)(e),
            s = (0, n.E)(a, "json", "py") ? a : t.file_extension?.replace(/^\./u, "").toLowerCase(),
            l = f(t)
          return "json" === s || (0, n.E)(l, "application/json", "application/ld+json")
            ? "json"
            : "py" === s || (0, n.E)(l, "text/x-python", "text/x-script.python")
              ? "python"
              : null
        },
        gv: function ({ fileId: e, mimeType: t, sourceUrl: a }) {
          let s = i.exec(e)?.[1],
            r = (0, l.C)(t)?.path
          if (null == s || null == r) return null
          let n = `https://docs.google.com/${r}/d/${s}/preview`
          if (null == a) return n
          if (!URL.canParse(a)) return null
          let o = new URL(a),
            c = o.searchParams.get("resourcekey")
          return null == c
            ? n
            : "https://docs.google.com" !== o.origin && "https://drive.google.com" !== o.origin
              ? null
              : `${n}?${new URLSearchParams({ resourcekey: c })}`
        },
      },
    )
  },
  HBVP(e, t, a) {
    var s = a("meUz"),
      r = a("Kwur"),
      n = a("WLtw"),
      l = a("zHp1"),
      i = a("rvFo"),
      o = a("LhrG"),
      c = a("UxLW"),
      d = a("vvmK")
    function u({
      accountId: e,
      userId: t,
      file: a,
      browserLibraryFileId: l = a.id,
      currentVersion: i,
      thumbnailSize: o,
      modifiedAt: c,
      useDownloadUrlAsImageSrc: f = !1,
    }) {
      let g = f && null != l && (0, s.PKK)(l) ? l : a.file_id
      return {
        cacheKey: [
          "library-file-preview-image",
          {
            accountId: e ?? null,
            userId: t ?? null,
            fileId: g,
            browserLibraryFileId: l ?? null,
            currentVersion: i ?? 0,
            ...(null != o && { thumbnailSize: o }),
            modifiedAt: i ? null : (c ?? null),
            useDownloadUrlAsImageSrc: f,
          },
        ],
        useDownloadUrlAsImageSrc: f,
        omitRasterDataUrl: f,
        resolveAsset: async () => {
          let s =
            null != o && null != l
              ? await (async function (e, t, a, s) {
                  let l = { library_file_id: e },
                    i = {
                      expectedIdentity: null != a && null != s ? { accountId: a, userId: s } : void 0,
                      additionalHeaders: null != a ? { "ChatGPT-Account-ID": a } : void 0,
                      retry: "never",
                    },
                    o = r.Request.safeGet("/files/library/files/{library_file_id}/content_url", {
                      ...i,
                      parameters: { path: l },
                    })
                  o.catch(() => void 0)
                  let { thumbnail_url: c } = await r.Request.safeGet(
                    "/files/library/files/{library_file_id}/thumbnail_url",
                    { ...i, parameters: { path: l, query: { size: t, generate_if_missing: !1 } } },
                  )
                  return (0, n.LX)({ download_url: c ?? (await o).content_url })
                })(l, o, e, t)
              : await (0, d.n$)({ ...a, file_id: g }, { browserLibraryFileId: l, showInline: !0 })
          return null != s.libraryFileState
            ? { kind: "trashed", libraryFileId: s.libraryFileState.libraryFileId }
            : {
                kind: "available",
                ...s,
                requestHeaders:
                  null == s.requestHeaders || null == e
                    ? s.requestHeaders
                    : { ...s.requestHeaders, "ChatGPT-Account-ID": e },
              }
        },
      }
    }
    a.d(
      t,
      {},
      {
        L: u,
        g: async function (e, t, a, s, r) {
          if (s.aborted || !r() || null != (0, c.AG)(t)) return
          let { accountId: n, userId: d, requestUserId: f } = a,
            g = await e.fetchQuery({
              queryKey: ["library-api", n, d, "file", t],
              queryFn: () => (0, o.F)(t, n, s),
              staleTime: i.D.FIVE_MINUTES,
              gcTime: i.D.FIVE_MINUTES,
              retry: !1,
            })
          if (
            s.aborted ||
            !r() ||
            !(g.mime_type?.startsWith("image/") || "image" === g.library_file_category) ||
            null != (0, c.AG)(g.id)
          )
            return
          let p = "current_version_number" in g ? g.current_version_number : void 0,
            m = g.file_upload_time ?? null,
            h = {
              id: g.id,
              file_id: "file_name" in g ? (g.file_id ?? g.id) : g.id,
              file_name: "file_name" in g ? g.file_name : g.name,
              gizmo_id: g.gizmo_id,
              mime_type: g.mime_type,
            }
          await (0, l.r1)(
            e,
            g.id,
            u({
              accountId: n,
              userId: f,
              file: h,
              browserLibraryFileId: g.id,
              currentVersion: p,
              modifiedAt: m,
              useDownloadUrlAsImageSrc: !0,
            }),
            s,
            r,
          )
        },
      },
    )
  },
  iIHp(e, t, a) {
    var s = a("niyd"),
      r = a("AApV")
    class n {
      errors
      pendingRequest = null
      listeners = new Set()
      constructor(e) {
        this.errors = e
      }
      getSnapshot = () => (null == this.pendingRequest ? null : this.pendingRequest.confirmation)
      subscribe = (e) => (
        this.listeners.add(e),
        () => {
          ;(this.listeners.delete(e), 0 === this.listeners.size && this.cancel())
        }
      )
      request = (e) =>
        null != this.pendingRequest
          ? Promise.reject(this.errors.createAlreadyPendingError())
          : new Promise((t, a) => {
              ;((this.pendingRequest = { confirmation: e, reject: a, resolve: t }), this.notify())
            })
      confirm = (e) => {
        this.takePendingRequest()?.resolve(e)
      }
      cancel = () => {
        this.takePendingRequest()?.reject(this.errors.createCanceledError())
      }
      notify() {
        for (let e of this.listeners) e()
      }
      takePendingRequest() {
        let e = this.pendingRequest
        return ((this.pendingRequest = null), null != e && this.notify(), e)
      }
    }
    a.d(
      t,
      {},
      {
        i: function (e) {
          let t,
            a,
            l = (0, s.c)(7)
          l[0] !== e ? ((t = () => new n(e)), (l[0] = e), (l[1] = t)) : (t = l[1])
          let [i] = (0, r.useState)(t),
            o = (0, r.useSyncExternalStore)(i.subscribe, i.getSnapshot, i.getSnapshot)
          return (
            l[2] !== o || l[3] !== i.cancel || l[4] !== i.confirm || l[5] !== i.request
              ? ((a = { cancel: i.cancel, confirmation: o, confirm: i.confirm, request: i.request }),
                (l[2] = o),
                (l[3] = i.cancel),
                (l[4] = i.confirm),
                (l[5] = i.request),
                (l[6] = a))
              : (a = l[6]),
            a
          )
        },
      },
    )
  },
  v7ut(e, t, a) {
    var s = a("alUj"),
      r = a("niyd"),
      n = a("AApV"),
      l = a("VsZQ"),
      i = a("Uokk"),
      o = a("hL9c"),
      c = a("osar"),
      d = a("OVyJ"),
      u = a("W2tE"),
      f = a("v5fl"),
      g = a("ygO2"),
      p = a("fUne"),
      m = a("mUDD"),
      h = a("zLIa"),
      x = a("sF0J"),
      y = a("E1V6")
    function _(e) {
      let t,
        a,
        o,
        _,
        k,
        N,
        S,
        M = (0, r.c)(31),
        { canConfirm: C, context: A, description: P, imageUrls: T, onCancel: I, onConfirm: E, prompt: Y, title: F } = e,
        R = void 0 === C || C,
        D = (0, l.A)()
      M[0] !== Y
        ? ((t = () => {
            let e = (0, d.zI)(Y, {
              defaultTextKind: "prompt",
              enableFileMentions: !1,
              enableSkillMentions: !1,
              enableSlashCommands: !1,
              enterBehavior: "newline",
            })
            return { controller: e, destroy: () => e.destroy() }
          }),
          (M[0] = Y),
          (M[1] = t))
        : (t = M[1])
      let [U] = (0, n.useState)(t),
        { controller: G, destroy: L } = U
      ;(0, y.f)(L, G)
      let $ = (0, f.lD)(G, b, "document"),
        [O, B] = (0, n.useState)(A)
      M[2] !== A ? ((a = w(A)), (M[2] = A), (M[3] = a)) : (a = M[3])
      let q = a,
        [z, V] = (0, n.useState)(q),
        [K, H] = (0, n.useState)("prompt")
      M[4] !== z
        ? ((o = (function (e) {
            try {
              return (0, x.PC)(JSON.parse(e))
            } catch {
              return
            }
          })(z)),
          (M[4] = z),
          (M[5] = o))
        : (o = M[5])
      let W = o
      M[6] !== R || M[7] !== O || M[8] !== G || M[9] !== E
        ? ((_ = () => {
            let e = G.getText().trim()
            R && e.length > 0 && E((0, x.qY)({ context: O, prompt: e }))
          }),
          (M[6] = R),
          (M[7] = O),
          (M[8] = G),
          (M[9] = E),
          (M[10] = _))
        : (_ = M[10])
      let Q = _
      return (
        M[11] !== I
          ? ((k = (e) => {
              e || I()
            }),
            (M[11] = I),
            (M[12] = k))
          : (k = M[12]),
        M[13] !== R ||
        M[14] !== Q ||
        M[15] !== O ||
        M[16] !== z ||
        M[17] !== G ||
        M[18] !== P ||
        M[19] !== $ ||
        M[20] !== T ||
        M[21] !== q ||
        M[22] !== D ||
        M[23] !== I ||
        M[24] !== W ||
        M[25] !== F ||
        M[26] !== K
          ? ((N =
              "prompt" === K
                ? (0, s.jsxs)(m.R4, {
                    className: "gap-4",
                    as: "form",
                    onSubmit: (e) => {
                      ;(e.preventDefault(), Q())
                    },
                    children: [
                      (0, s.jsx)(j, { description: P, title: F }),
                      (0, s.jsx)(c.r, {
                        paddingVariant: "inset",
                        children: (0, s.jsx)(c.r.Body, {
                          children: (0, s.jsx)(u.k, {
                            ariaLabel: D.formatMessage({
                              id: "codex.mcpTool.confirmFollowUp.promptAriaLabel",
                              defaultMessage: "Prompt",
                            }),
                            composerController: G,
                            linkOpenTarget: "external-browser",
                            minHeight: "1lh",
                            placeholder: "",
                            onSubmit: Q,
                          }),
                        }),
                      }),
                      null != T && T.length > 0
                        ? (0, s.jsx)("div", { className: "flex flex-wrap gap-2", children: T.map(v) })
                        : null,
                      null != O
                        ? (0, s.jsx)("button", {
                            className:
                              "w-fit cursor-interaction border-0 bg-transparent p-0 text-sm text-link-primary underline-offset-2 hover:underline",
                            type: "button",
                            onClick: () => {
                              ;(V(w(O)), H("widget-state"))
                            },
                            children: (0, s.jsx)(i.A, {
                              id: "codex.mcpTool.confirmFollowUp.viewWidgetState",
                              defaultMessage: "View widget state",
                            }),
                          })
                        : null,
                      (0, s.jsxs)(m.Es, {
                        className: "justify-start gap-2",
                        children: [
                          (0, s.jsx)("div", { className: "flex-1" }),
                          (0, s.jsx)(g.$, {
                            className: "ms-auto",
                            color: "secondary",
                            type: "button",
                            onClick: I,
                            children: (0, s.jsx)(i.A, {
                              id: "codex.mcpTool.confirmFollowUp.cancel",
                              defaultMessage: "Cancel",
                            }),
                          }),
                          (0, s.jsx)(g.$, {
                            disabled: !R || !$,
                            type: "submit",
                            children: (0, s.jsx)(i.A, {
                              id: "codex.mcpTool.confirmFollowUp.confirm",
                              defaultMessage: "Send",
                            }),
                          }),
                        ],
                      }),
                    ],
                  })
                : (0, s.jsxs)(m.R4, {
                    className: "gap-4",
                    children: [
                      (0, s.jsx)(m.c7, {
                        title: (0, s.jsx)(p.L3, {
                          children: (0, s.jsx)(i.A, {
                            id: "codex.mcpTool.confirmFollowUp.widgetStateTitle",
                            defaultMessage: "Widget state",
                          }),
                        }),
                        subtitle: (0, s.jsx)(p.rr, {
                          className: "text-secondary",
                          children: (0, s.jsx)(i.A, {
                            id: "codex.mcpTool.confirmFollowUp.widgetStateDescription",
                            defaultMessage:
                              "This JSON will be included with the prompt. Editing it won't change the widget.",
                          }),
                        }),
                      }),
                      (0, s.jsx)(h.TM, {
                        variant: "code",
                        rows: 10,
                        "aria-invalid": null == W,
                        "aria-label": D.formatMessage({
                          id: "codex.mcpTool.confirmFollowUp.widgetStateAriaLabel",
                          defaultMessage: "Widget state JSON",
                        }),
                        autoFocus: !0,
                        spellCheck: !1,
                        value: z,
                        onChange: (e) => {
                          V(e.target.value)
                        },
                      }),
                      null == W
                        ? (0, s.jsx)("p", {
                            className: "text-sm text-danger",
                            role: "alert",
                            children: (0, s.jsx)(i.A, {
                              id: "codex.mcpTool.confirmFollowUp.invalidWidgetState",
                              defaultMessage: "Enter a valid JSON object under 32 KB",
                            }),
                          })
                        : null,
                      (0, s.jsxs)(m.Es, {
                        className: "justify-start gap-2",
                        children: [
                          (0, s.jsx)(g.$, {
                            color: "ghost",
                            disabled: z === q,
                            type: "button",
                            onClick: () => {
                              V(q)
                            },
                            children: (0, s.jsx)(i.A, {
                              id: "codex.mcpTool.confirmFollowUp.resetWidgetState",
                              defaultMessage: "Reset",
                            }),
                          }),
                          (0, s.jsx)("div", { className: "flex-1" }),
                          (0, s.jsx)(g.$, {
                            color: "secondary",
                            type: "button",
                            onClick: () => {
                              ;(V(w(O)), H("prompt"))
                            },
                            children: (0, s.jsx)(i.A, {
                              id: "codex.mcpTool.confirmFollowUp.backToPrompt",
                              defaultMessage: "Back",
                            }),
                          }),
                          (0, s.jsx)(g.$, {
                            disabled: null == W,
                            type: "button",
                            onClick: () => {
                              null != W && (B(W), H("prompt"))
                            },
                            children: (0, s.jsx)(i.A, {
                              id: "codex.mcpTool.confirmFollowUp.applyWidgetState",
                              defaultMessage: "Apply",
                            }),
                          }),
                        ],
                      }),
                    ],
                  })),
            (M[13] = R),
            (M[14] = Q),
            (M[15] = O),
            (M[16] = z),
            (M[17] = G),
            (M[18] = P),
            (M[19] = $),
            (M[20] = T),
            (M[21] = q),
            (M[22] = D),
            (M[23] = I),
            (M[24] = W),
            (M[25] = F),
            (M[26] = K),
            (M[27] = N))
          : (N = M[27]),
        M[28] !== k || M[29] !== N
          ? ((S = (0, s.jsx)(p.lG, { open: !0, onOpenChange: k, size: "wide", children: N })),
            (M[28] = k),
            (M[29] = N),
            (M[30] = S))
          : (S = M[30]),
        S
      )
    }
    function v(e, t) {
      return (0, s.jsx)(o.x, { src: e }, t)
    }
    function b(e) {
      return e.getText().trim().length > 0
    }
    function j(e) {
      let t,
        a,
        n,
        l,
        o,
        c = (0, r.c)(11),
        { description: d, title: u } = e
      return (
        c[0] !== u
          ? ((t =
              u ?? (0, s.jsx)(i.A, { id: "codex.mcpTool.confirmFollowUp.title", defaultMessage: "Send follow-up?" })),
            (c[0] = u),
            (c[1] = t))
          : (t = c[1]),
        c[2] !== t ? ((a = (0, s.jsx)(p.L3, { children: t })), (c[2] = t), (c[3] = a)) : (a = c[3]),
        c[4] !== d
          ? ((n =
              d ??
              (0, s.jsx)(i.A, {
                id: "codex.mcpTool.confirmFollowUp.description",
                defaultMessage: "An app wants to send this prompt",
              })),
            (c[4] = d),
            (c[5] = n))
          : (n = c[5]),
        c[6] !== n
          ? ((l = (0, s.jsx)(p.rr, { className: "text-secondary", children: n })), (c[6] = n), (c[7] = l))
          : (l = c[7]),
        c[8] !== a || c[9] !== l
          ? ((o = (0, s.jsx)(m.c7, { title: a, subtitle: l })), (c[8] = a), (c[9] = l), (c[10] = o))
          : (o = c[10]),
        o
      )
    }
    function w(e) {
      return null == e ? "" : (0, x.pc)(e)
    }
    a.d(
      t,
      {},
      {
        McpAppFollowUpConfirmationDialog: function (e) {
          let t,
            a = (0, r.c)(2),
            { confirmation: n } = e
          return null == n
            ? null
            : (a[0] !== n ? ((t = (0, s.jsx)(_, { ...n })), (a[0] = n), (a[1] = t)) : (t = a[1]), t)
        },
      },
    )
  },
  sF0J(e, t, a) {
    var s = a("SKgO"),
      r = a("ASxG"),
      n = a("sS8e")
    let l = r
      .Ikc({
        context: s.B7.optional(),
        isVisible: r.zMY().optional(),
        prompt: r.YjP().trim().min(1),
        title: r.YjP().trim().min(1).max(250).optional(),
      })
      .strip()
    a.d(
      t,
      { Bt: () => 32768, PC: () => s.PC, pc: () => s.pc },
      {
        qY: function (e) {
          let { context: t, prompt: a } = e
          return null == t
            ? a
            : `${a}

Current widget context (JSON):
${(0, s.pc)(t)}`
        },
        tu: function (e) {
          let t = l.safeParse(e)
          if (!t.success) throw (0, n.zF)("Invalid follow-up message", -32602)
          return t.data
        },
      },
    )
  },
  Yshm(e, t, a) {
    var s = a("ASxG")
    let r = s.YjP().regex(/^[A-Za-z0-9_-]{1,128}$/),
      n = s
        .Ikc({ connectedPluginIds: s.YOg(s.YjP()).optional(), declinedPluginIds: s.YOg(s.YjP()).optional() })
        .catchall(s.Pq9()),
      l = s.Ikc({ pluginId: s.YjP().min(1), suggestionId: r.optional() }),
      i = s.Ikc({
        type: s.euz("event"),
        label: s.euz("chatgpt_plugin_management_suggestion_impression"),
        payload: s.Ikc({
          remote_plugin_id: s.YjP().min(1).max(256),
          plugin_ids: s
            .YOg(s.YjP().min(1).max(256))
            .min(1)
            .max(10)
            .optional()
            .catch(void 0),
          suggestion_id: r,
        }),
      }),
      o = i.extend({
        label: s.euz("chatgpt_plugin_management_suggestion_shown"),
        payload: i.shape.payload.extend({
          suggestion_id: r.optional(),
          plugin_ids: s.YOg(s.YjP().min(1).max(256)).min(1).max(10),
        }),
      }),
      c = s.gMt("label", [i, o]),
      d = s.Ikc({
        kind: s.euz("plugin_suggestions"),
        version: s.euz(1),
        suggestions: s.YOg(s.Ikc({ plugin_id: s.YjP().min(1), display_name: s.YjP().min(1) })),
      }),
      u = s.Ikc({
        "openai/plugin_suggestion_id": r.optional(),
        "openai/plugin_suggestion_connector_ids": s
          .g1P(s.YjP(), s.YjP().min(1))
          .optional()
          .catch(void 0),
      })
    a.d(t, {}, { H2: u, Jq: d, Jt: l, Yn: n, gt: c })
  },
  LGZt(e, t, a) {
    var s = a("meUz")
    a.d(
      t,
      {},
      {
        A: function (e, t, a = (0, s.t$5)(t)) {
          let r = document.createElement(e)
          if (r instanceof HTMLIFrameElement)
            (r.setAttribute("sandbox", "allow-scripts allow-same-origin"),
              r.setAttribute("referrerpolicy", "no-referrer"))
          else {
            let e = document.createElement("style")
            ;((e.textContent = "iframe { border-radius: inherit; }"), r.shadowRoot?.append(e))
          }
          return (r.setAttribute("partition", a), r)
        },
      },
    )
  },
  RcOP(e, t, a) {
    var s = a("alUj"),
      r = a("niyd"),
      n = a("fo2r"),
      l = a("To5n"),
      i = a("FtQW"),
      o = a("jU86"),
      c = a("wHLp")
    a.d(
      t,
      {},
      {
        ProductFavoriteAction: function (e) {
          let t,
            a,
            d,
            u,
            f,
            g = (0, r.c)(18),
            {
              className: p,
              visibility: m,
              accountId: h,
              userId: x,
              conversationId: y,
              messageId: _,
              request: v,
              surface: b,
            } = e,
            j = (0, l.Zp)()
          ;(g[0] !== h || g[1] !== x
            ? ((t = { accountId: h, userId: x }), (g[0] = h), (g[1] = x), (g[2] = t))
            : (t = g[2]),
            g[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((a = { product_card: "product-card", image_tile: "media-overlay", product_sidebar: "entity-header" }),
                (g[3] = a))
              : (a = g[3]))
          let w = a[b]
          return (
            g[4] !== j
              ? ((d = (e) => {
                  j((0, c.h)(null == e ? "/library?tab=favorites" : `/library/d/${encodeURIComponent(e)}`, "banner"))
                }),
                (g[4] = j),
                (g[5] = d))
              : (d = g[5]),
            g[6] !== p ||
            g[7] !== y ||
            g[8] !== _ ||
            g[9] !== v ||
            g[10] !== b ||
            g[11] !== w ||
            g[12] !== d ||
            g[13] !== m
              ? ((u = (0, s.jsx)(i.g, {
                  className: p,
                  visibility: m,
                  appearance: w,
                  conversationId: y,
                  messageId: _,
                  request: v,
                  surface: b,
                  onOpenLibrary: d,
                })),
                (g[6] = p),
                (g[7] = y),
                (g[8] = _),
                (g[9] = v),
                (g[10] = b),
                (g[11] = w),
                (g[12] = d),
                (g[13] = m),
                (g[14] = u))
              : (u = g[14]),
            g[15] !== t || g[16] !== u
              ? ((f = (0, s.jsx)(n.Ui, { scope: o.oD, value: t, children: u })), (g[15] = t), (g[16] = u), (g[17] = f))
              : (f = g[17]),
            f
          )
        },
      },
    )
  },
  SxYm(e, t, a) {
    var s = a("alUj"),
      r = a("niyd"),
      n = a("fo2r"),
      l = a("AApV"),
      i = a("rWfF"),
      o = a("VBQw"),
      c = a("DC2G"),
      d = a("OWtl")
    function u(e) {
      return "" !== e.trim()
    }
    a.d(
      t,
      {},
      {
        x: function (e) {
          let t,
            a,
            f,
            g,
            p,
            m,
            h,
            x = (0, r.c)(23),
            { product: y, images: _, imageAnalytics: v } = e,
            b = (0, n.gh)(d.u),
            [j, w] = (0, l.useState)(0)
          ;(x[0] !== _ ? ((t = new Set(_.filter(u))), (x[0] = _), (x[1] = t)) : (t = x[1]),
            x[2] !== t ? ((a = [...t]), (x[2] = t), (x[3] = a)) : (a = x[3]))
          let k = a,
            N = k[j],
            S = 0 === k.length
          x[4] !== v || x[5] !== y || x[6] !== b
            ? ((f = () => {
                ;(0, o.b2)(b, { product: y, productId: y.id ?? "", imageUrl: "", ...v, reason: "missing_url" })
              }),
              (x[4] = v),
              (x[5] = y),
              (x[6] = b),
              (x[7] = f))
            : (f = x[7])
          let M = (0, l.useEffectEvent)(f)
          ;(x[8] !== M || x[9] !== S
            ? ((g = () => {
                S && M()
              }),
              (x[8] = M),
              (x[9] = S),
              (x[10] = g))
            : (g = x[10]),
            x[11] !== S || x[12] !== y.id ? ((p = [S, y.id]), (x[11] = S), (x[12] = y.id), (x[13] = p)) : (p = x[13]),
            (0, l.useEffect)(g, p))
          let C = "browse" === v.surface || void 0
          return (
            x[14] !== N || x[15] !== v || x[16] !== j || x[17] !== k.length || x[18] !== y
              ? ((m = N
                  ? (0, s.jsx)(
                      i.u,
                      {
                        src: N,
                        product: y,
                        imageAnalytics: v,
                        hasFallbackImage: j + 1 < k.length,
                        loadTimeoutMs: 8e3,
                        alt: y.title,
                        loading: "lazy",
                        draggable: !1,
                        className: "m-0 block h-full w-full object-contain mix-blend-darken select-none",
                        onError: () => w(j + 1),
                      },
                      N,
                    )
                  : (0, s.jsx)(c.Y, { alt: y.title })),
                (x[14] = N),
                (x[15] = v),
                (x[16] = j),
                (x[17] = k.length),
                (x[18] = y),
                (x[19] = m))
              : (m = x[19]),
            x[20] !== C || x[21] !== m
              ? ((h = (0, s.jsx)("div", {
                  className: "relative isolate aspect-square w-full overflow-hidden rounded-xl bg-artifact-photo-paper",
                  "data-shopping-browse-product-image": C,
                  children: m,
                })),
                (x[20] = C),
                (x[21] = m),
                (x[22] = h))
              : (h = x[22]),
            h
          )
        },
      },
    )
  },
  iFvi(e, t, a) {
    let s = (0, a("xvF4").a)({
      name: "flashcards-landscape-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.026367, y: 1.326172, width: 17.891602, height: 17.405273 },
        visualBounds: { x: 1.026367, y: 1.326172, width: 17.891602, height: 17.405273 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.026367, y: 1.326172, width: 17.891602, height: 17.405273 },
        center: { x: 9.972168, y: 10.028809 },
        insets: { top: 1.326172, right: 1.082031, bottom: 1.268555, left: 1.026367 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 9.972168, y: 10.028809 },
          foreground: { x: 9.972168, y: 10.028809 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M5.26563 3.4375c0.25-1.40625 1.60937-2.3125 3.01562-2.07812l8.46875 1.5c1.40625 0.25 2.375 1.5625 2.125 2.98437l-1.21875 6.92188c-0.1875 1.03125-0.95312 1.79687-1.90625 2.03125 0.07813 1.34375-0.90625 2.51562-2.25 2.70312l-8.53125 1.20313c-1.40625 0.20312-2.73437-0.75-2.9375-2.17188l-0.98437-6.96875c-0.1875-1.42187 0.82812-2.70312 2.23437-2.90625l1.4375-0.20312 0.54688-3.01563zM11.98438 6.78125l-8.51563 1.20313c-0.71875 0.09375-1.1875 0.73437-1.09375 1.39062l0.96875 6.96875c0.09375 0.65625 0.73438 1.14063 1.4375 1.04688l8.53125-1.20313c0.71875-0.09375 1.1875-0.73437 1.09375-1.39062l-0.98437-6.96875c-0.07813-0.67188-0.71875-1.15625-1.4375-1.04688zM8.04688 2.67188c-0.71875-0.125-1.35938 0.34375-1.48438 1v0l-0.46875 2.59375 5.71875-0.79688c1.40625-0.20312 2.73438 0.75 2.9375 2.17188l0.8125 5.82812c0.40625-0.15625 0.70313-0.5 0.78125-0.92187l1.23438-6.9375c0.10937-0.65625-0.34375-1.3125-1.0625-1.4375l-8.46875-1.5z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { H: s })
  },
  KMsU(e, t, a) {
    let s = (0, a("xvF4").a)({
      name: "folder-person-2-light-32",
      canvas: {
        width: 32,
        height: 32,
        viewBox: "0 0 32 32",
        frame: { x: 0, y: 0, width: 32, height: 32 },
        inkBounds: { x: 3.099609, y: 4.432617, width: 25.800781, height: 23.133789 },
        visualBounds: { x: 3.099609, y: 4.432617, width: 25.800781, height: 23.133789 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 3.099609, y: 4.432617, width: 25.800781, height: 23.133789 },
        center: { x: 16, y: 15.999512 },
        insets: { top: 4.432617, right: 3.09961, bottom: 4.433594, left: 3.099609 },
        anchors: { frame: { x: 16, y: 16 }, ink: { x: 16, y: 15.999512 }, foreground: { x: 16, y: 15.999512 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M13.25 17.95c2.3 0 4.25 1.55 4.85 3.675 0.025 0.15 0.075 0.3 0.075 0.475 0 0.075 0 0.125-0.025 0.2-0.05 0.2-0.2 0.4-0.375 0.5-0.125 0.075-0.25 0.1-0.35 0.125-0.1 0-0.225 0-0.325 0l-7.7 0c-0.1 0-0.225 0-0.3 0-0.125-0.025-0.25-0.05-0.375-0.125-0.25-0.15-0.4-0.425-0.4-0.7 0-0.175 0.05-0.325 0.075-0.475 0.6-2.125 2.55-3.675 4.85-3.675z" fill="currentColor"/> <path d="M19.45 17.75c1.925 0 3.575 1.25 4.125 3 0.05 0.15 0.1 0.325 0.1 0.5 0 0.05 0 0.125-0.025 0.2-0.025 0.1-0.075 0.2-0.15 0.275-0.25 0.35-0.525 0.35-0.925 0.35l-3.3 0c-0.025-0.375-0.125-0.675-0.15-0.75-0.325-1.175-1-2.2-1.875-2.975 0.625-0.375 1.4-0.6 2.2-0.6z" fill="currentColor"/> <path d="M13.25 10.975c1.525 0 2.775 1.25 2.775 2.775 0 1.525-1.25 2.775-2.775 2.775-1.525 0-2.775-1.25-2.775-2.775 0-1.525 1.25-2.775 2.775-2.775z" fill="currentColor"/> <path d="M19.525 11.6c1.325 0 2.375 1.05 2.375 2.375 0 1.3-1.05 2.35-2.375 2.35-1.3 0-2.35-1.05-2.35-2.35 0-1.325 1.05-2.375 2.35-2.375z" fill="currentColor"/> <path d="M11.2 4.425c0.7 0 1.375 0.225 1.975 0.6l2.65 1.775c0.3 0.2 0.625 0.3 0.975 0.3h7.725c2.425 0 4.375 1.95 4.375 4.375v11.45c0 2.575-2.075 4.65-4.625 4.65h-16.55c-2.55 0-4.625-2.075-4.625-4.65v-13.85c0-2.575 2.075-4.65 4.625-4.65h3.475zM7.725 6.225c-1.55 0-2.825 1.275-2.825 2.85v13.85c0 1.575 1.275 2.85 2.825 2.85h16.55c1.55 0 2.825-1.275 2.825-2.85v-11.45c0-1.425-1.15-2.575-2.575-2.575h-7.725c-0.7 0-1.375-0.2-1.975-0.6l-2.65-1.775c-0.3-0.2-0.625-0.3-0.975-0.3h-3.475z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { D: s })
  },
  c5Pt(e, t, a) {
    let s = (0, a("xvF4").a)({
      name: "photo-light-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 2.25, y: 3.25, width: 19.5, height: 17.5 },
        visualBounds: { x: 2.25, y: 3.25, width: 19.5, height: 17.5 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.25, y: 3.25, width: 19.5, height: 17.5 },
        center: { x: 12, y: 12 },
        insets: { top: 3.25, right: 2.25, bottom: 3.25, left: 2.25 },
        anchors: { frame: { x: 12, y: 12 }, ink: { x: 12, y: 12 }, foreground: { x: 12, y: 12 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M15.05625 6.65625c1.6875 0 3.05625 1.36875 3.05625 3.0375 0 1.6875-1.36875 3.05625-3.05625 3.05625-1.66875 0-3.0375-1.36875-3.0375-3.05625 0-1.66875 1.36875-3.0375 3.0375-3.0375zM15.05625 8.15625c-0.84375 0-1.5375 0.69375-1.5375 1.5375 0 0.8625 0.69375 1.55625 1.5375 1.55625 0.8625 0 1.55625-0.69375 1.55625-1.55625 0-0.84375-0.69375-1.5375-1.55625-1.5375z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M18.20625 3.24375c1.95 0 3.54375 1.59375 3.54375 3.5625v10.3875c0 1.96875-1.59375 3.5625-3.54375 3.5625h-12.4125c-1.95 0-3.54375-1.59375-3.54375-3.5625v-10.3875c0-1.96875 1.59375-3.5625 3.54375-3.5625h12.4125zM3.75 14.15625l1.36875-1.36875c0.6375-0.6375 1.4625-0.95625 2.2875-0.95625 0.84375 0 1.66875 0.31875 2.30625 0.95625l6.45 6.46875h2.04375c1.125 0 2.04375-0.91875 2.04375-2.0625v-10.3875c0-1.14375-0.91875-2.0625-2.04375-2.0625h-12.4125c-1.125 0-2.04375 0.91875-2.04375 2.0625v7.35zM7.40625 13.33125c-0.45 0-0.9 0.1875-1.2375 0.525l-2.3625 2.3625-0.05625-0.075v1.05c0 1.14375 0.91875 2.0625 2.04375 2.0625h8.25l-5.4-5.4c-0.3375-0.3375-0.7875-0.525-1.2375-0.525z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { v: s })
  },
  Snxv(e, t, a) {
    a.d(t, { Q6: () => R, bL: () => C, zi: () => O, CC: () => Y })
    var s = a("AApV"),
      r = a("duD4"),
      n = a("kUVq"),
      l = a("JIN0"),
      i = a("MX4S"),
      o = a("qAKv"),
      c = a("oo8q")
    function d(e) {
      let t = s.useRef({ value: e, previous: e })
      return s.useMemo(
        () => (
          t.current.value !== e && ((t.current.previous = t.current.value), (t.current.value = e)),
          t.current.previous
        ),
        [e],
      )
    }
    ;(0, Object.defineProperty)(d, "name", { value: "usePrevious", configurable: !0 })
    var u = a("CrIL"),
      f = a("JEaY"),
      g = a("amC3"),
      p = a("alUj"),
      m = Object.defineProperty,
      h = (e, t) => m(e, "name", { value: t, configurable: !0 }),
      x = ["PageUp", "PageDown"],
      y = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"],
      _ = {
        "from-left": ["Home", "PageDown", "ArrowDown", "ArrowLeft"],
        "from-right": ["Home", "PageDown", "ArrowDown", "ArrowRight"],
        "from-bottom": ["Home", "PageDown", "ArrowDown", "ArrowLeft"],
        "from-top": ["Home", "PageDown", "ArrowUp", "ArrowLeft"],
      },
      v = "Slider",
      [b, j, w] = (0, g.N)(v),
      [k, N] = (0, i.A)(v, [w]),
      [S, M] = k(v),
      C = s.forwardRef(
        h(function (e, t) {
          let {
              name: a,
              min: i = 0,
              max: c = 100,
              step: d = 1,
              orientation: u = "horizontal",
              disabled: f = !1,
              minStepsBetweenThumbs: g = 0,
              defaultValue: m = [i],
              value: _,
              onValueChange: v = h(() => {}, "onValueChange"),
              onValueCommit: j = h(() => {}, "onValueCommit"),
              inverted: w = !1,
              form: k,
              ...N
            } = e,
            M = s.useRef(new Set()),
            C = s.useRef(0),
            A = s.useRef(!1),
            P = "horizontal" === u,
            [E, Y] = s.useState(null),
            F = (0, l.s)(t, Y),
            [R = [], D] = (0, o.i)({
              prop: _,
              defaultProp: m,
              onChange: h((e) => {
                let t = [...M.current]
                ;(t[C.current]?.focus({ preventScroll: !0, focusVisible: A.current }), (A.current = !1), v(e))
              }, "onChange"),
            }),
            U = s.useRef(R),
            G = s.useRef(R)
          function L(e) {
            let t = K(R, e)
            B(e, t)
          }
          function $(e) {
            B(e, C.current)
          }
          function O() {
            String(R) !== String(U.current) && j(R)
          }
          function B(e, t, { commit: a } = { commit: !1 }) {
            let s = J(d),
              n = X(Math.round((e - i) / d) * d + i, s),
              l = (0, r.q)(n, [i, c])
            D((e = []) => {
              let s = q(e, l, t)
              if (!Q(s, g * d)) return e
              {
                C.current = s.indexOf(l)
                let t = String(s) !== String(e)
                return (t && a && j(s), t ? s : e)
              }
            })
          }
          return (
            s.useEffect(() => {
              let e = k ? E?.ownerDocument.getElementById(k) : E?.closest("form")
              if (e instanceof HTMLFormElement) {
                let t = h(() => D(G.current), "reset")
                return (e.addEventListener("reset", t), () => e.removeEventListener("reset", t))
              }
            }, [E, k, D]),
            h(L, "handleSlideStart"),
            h($, "handleSlideMove"),
            h(O, "handleSlideEnd"),
            h(B, "updateValues"),
            (0, p.jsx)(S, {
              scope: e.__scopeSlider,
              name: a,
              disabled: f,
              min: i,
              max: c,
              valueIndexToChangeRef: C,
              thumbs: M.current,
              values: R,
              orientation: u,
              form: k,
              children: (0, p.jsx)(b.Provider, {
                scope: e.__scopeSlider,
                children: (0, p.jsx)(b.Slot, {
                  scope: e.__scopeSlider,
                  children: (0, p.jsx)(P ? T : I, {
                    "aria-disabled": f,
                    "data-disabled": f ? "" : void 0,
                    ...N,
                    ref: F,
                    onPointerDown: (0, n.mK)(N.onPointerDown, () => {
                      f || ((U.current = R), (A.current = !1))
                    }),
                    min: i,
                    max: c,
                    inverted: w,
                    onSlideStart: f ? void 0 : L,
                    onSlideMove: f ? void 0 : $,
                    onSlideEnd: f ? void 0 : O,
                    onHomeKeyDown: () => {
                      f || ((A.current = !0), B(i, 0, { commit: !0 }))
                    },
                    onEndKeyDown: () => {
                      f || ((A.current = !0), B(c, R.length - 1, { commit: !0 }))
                    },
                    onStepKeyDown: ({ event: e, direction: t }) => {
                      if (!f) {
                        A.current = !0
                        let a = x.includes(e.key) || (e.shiftKey && y.includes(e.key)),
                          s = C.current
                        B(ee(R[s], { min: i, step: d, direction: t, multiplier: a ? 10 : 1 }), s, { commit: !0 })
                      }
                    },
                  }),
                }),
              }),
            })
          )
        }, "Slider"),
      ),
      [A, P] = k(v, { startEdge: "left", endEdge: "right", size: "width", direction: 1 }),
      T = s.forwardRef(
        h(function (e, t) {
          let {
              min: a,
              max: r,
              dir: n,
              inverted: i,
              onSlideStart: o,
              onSlideMove: d,
              onSlideEnd: u,
              onStepKeyDown: f,
              ...g
            } = e,
            [m, x] = s.useState(null),
            y = (0, l.s)(t, x),
            v = s.useRef(void 0),
            b = (0, c.useDirection)(n),
            j = "ltr" === b,
            w = (j && !i) || (!j && i)
          function k(e) {
            let t = v.current || m.getBoundingClientRect(),
              s = Z([0, t.width], w ? [a, r] : [r, a])
            return ((v.current = t), s(e - t.left))
          }
          return (
            h(k, "getValueFromPointer"),
            (0, p.jsx)(A, {
              scope: e.__scopeSlider,
              startEdge: w ? "left" : "right",
              endEdge: w ? "right" : "left",
              direction: w ? 1 : -1,
              size: "width",
              children: (0, p.jsx)(E, {
                dir: b,
                "data-orientation": "horizontal",
                ...g,
                ref: y,
                style: { ...g.style, "--radix-slider-thumb-transform": "translateX(-50%)" },
                onSlideStart: (e) => {
                  let t = k(e.clientX)
                  o?.(t)
                },
                onSlideMove: (e) => {
                  let t = k(e.clientX)
                  d?.(t)
                },
                onSlideEnd: () => {
                  ;((v.current = void 0), u?.())
                },
                onStepKeyDown: (e) => {
                  let t = _[w ? "from-left" : "from-right"].includes(e.key)
                  f?.({ event: e, direction: t ? -1 : 1 })
                },
              }),
            })
          )
        }, "SliderHorizontal"),
      ),
      I = s.forwardRef(
        h(function (e, t) {
          let {
              min: a,
              max: r,
              inverted: n,
              onSlideStart: i,
              onSlideMove: o,
              onSlideEnd: c,
              onStepKeyDown: d,
              ...u
            } = e,
            f = s.useRef(null),
            g = (0, l.s)(t, f),
            m = s.useRef(void 0),
            x = !n
          function y(e) {
            let t = m.current || f.current.getBoundingClientRect(),
              s = Z([0, t.height], x ? [r, a] : [a, r])
            return ((m.current = t), s(e - t.top))
          }
          return (
            h(y, "getValueFromPointer"),
            (0, p.jsx)(A, {
              scope: e.__scopeSlider,
              startEdge: x ? "bottom" : "top",
              endEdge: x ? "top" : "bottom",
              size: "height",
              direction: x ? 1 : -1,
              children: (0, p.jsx)(E, {
                "data-orientation": "vertical",
                ...u,
                ref: g,
                style: { ...u.style, "--radix-slider-thumb-transform": "translateY(50%)" },
                onSlideStart: (e) => {
                  let t = y(e.clientY)
                  i?.(t)
                },
                onSlideMove: (e) => {
                  let t = y(e.clientY)
                  o?.(t)
                },
                onSlideEnd: () => {
                  ;((m.current = void 0), c?.())
                },
                onStepKeyDown: (e) => {
                  let t = _[x ? "from-bottom" : "from-top"].includes(e.key)
                  d?.({ event: e, direction: t ? -1 : 1 })
                },
              }),
            })
          )
        }, "SliderVertical"),
      ),
      E = s.forwardRef(
        h(function (e, t) {
          let {
              __scopeSlider: a,
              onSlideStart: s,
              onSlideMove: r,
              onSlideEnd: l,
              onHomeKeyDown: i,
              onEndKeyDown: o,
              onStepKeyDown: c,
              ...d
            } = e,
            u = M(v, a)
          return (0, p.jsx)(f.sG.span, {
            ...d,
            ref: t,
            onKeyDown: (0, n.mK)(e.onKeyDown, (e) => {
              "Home" === e.key
                ? (i(e), e.preventDefault())
                : "End" === e.key
                  ? (o(e), e.preventDefault())
                  : x.concat(y).includes(e.key) && (c(e), e.preventDefault())
            }),
            onPointerDown: (0, n.mK)(e.onPointerDown, (e) => {
              let t = e.target
              ;(t.setPointerCapture(e.pointerId),
                e.preventDefault(),
                u.thumbs.has(t) ? t.focus({ preventScroll: !0, focusVisible: !1 }) : s(e))
            }),
            onPointerMove: (0, n.mK)(e.onPointerMove, (e) => {
              e.target.hasPointerCapture(e.pointerId) && r(e)
            }),
            onPointerUp: (0, n.mK)(e.onPointerUp, (e) => {
              let t = e.target
              t.hasPointerCapture(e.pointerId) && (t.releasePointerCapture(e.pointerId), l(e))
            }),
          })
        }, "SliderImpl"),
      ),
      Y = s.forwardRef(
        h(function (e, t) {
          let { __scopeSlider: a, ...s } = e,
            r = M("SliderTrack", a)
          return (0, p.jsx)(f.sG.span, {
            "data-disabled": r.disabled ? "" : void 0,
            "data-orientation": r.orientation,
            ...s,
            ref: t,
          })
        }, "SliderTrack"),
      ),
      F = "SliderRange",
      R = s.forwardRef(
        h(function (e, t) {
          let { __scopeSlider: a, ...r } = e,
            n = M(F, a),
            i = P(F, a),
            o = s.useRef(null),
            c = (0, l.s)(t, o),
            d = n.values.length,
            u = n.values.map((e) => z(e, n.min, n.max)),
            g = d > 1 ? Math.min(...u) : 0,
            m = 100 - Math.max(...u)
          return (0, p.jsx)(f.sG.span, {
            "data-orientation": n.orientation,
            "data-disabled": n.disabled ? "" : void 0,
            ...r,
            ref: c,
            style: { ...e.style, [i.startEdge]: g + "%", [i.endEdge]: m + "%" },
          })
        }, "SliderRange"),
      ),
      [D, U] = k("SliderThumb")
    function G(e) {
      let { __scopeSlider: t, name: a, children: r, internal_do_not_use_render: n } = e,
        l = M("SliderThumbProvider", t),
        i = j(t),
        [o, c] = s.useState(null),
        d = s.useMemo(() => (o ? i().findIndex((e) => e.ref.current === o) : -1), [i, o]),
        f = (0, u.X)(o),
        g = !o || !!l.form || !!o.closest("form"),
        m = l.values[d],
        h = a ?? (l.name ? l.name + (l.values.length > 1 ? "[]" : "") : void 0),
        x = void 0 === m ? 0 : z(m, l.min, l.max)
      s.useEffect(() => {
        if (o)
          return (
            l.thumbs.add(o),
            () => {
              l.thumbs.delete(o)
            }
          )
      }, [o, l.thumbs])
      let y = {
        value: m,
        name: h,
        form: l.form,
        isFormControl: g,
        index: d,
        thumb: o,
        onThumbChange: c,
        percent: x,
        size: f,
      }
      return (0, p.jsx)(D, { scope: t, ...y, children: et(n) ? n(y) : r })
    }
    h(G, "SliderThumbProvider")
    var L = "SliderThumbTrigger",
      $ = s.forwardRef(
        h(function (e, t) {
          let { __scopeSlider: a, ...s } = e,
            r = M(L, a),
            i = P(L, a),
            { index: o, value: c, percent: d, size: u, onThumbChange: g } = U(L, a),
            m = (0, l.s)(t, g),
            h = V(o, r.values.length),
            x = u?.[i.size],
            y = x ? H(x, d, i.direction) : 0
          return (0, p.jsx)("span", {
            style: {
              transform: "var(--radix-slider-thumb-transform)",
              position: "absolute",
              [i.startEdge]: `calc(${d}% + ${y}px)`,
            },
            children: (0, p.jsx)(b.ItemSlot, {
              scope: a,
              children: (0, p.jsx)(f.sG.span, {
                role: "slider",
                "aria-label": e["aria-label"] || h,
                "aria-valuemin": r.min,
                "aria-valuenow": c,
                "aria-valuemax": r.max,
                "aria-orientation": r.orientation,
                "data-orientation": r.orientation,
                "data-disabled": r.disabled ? "" : void 0,
                tabIndex: r.disabled ? void 0 : 0,
                ...s,
                ref: m,
                style: void 0 === c ? { display: "none" } : e.style,
                onFocus: (0, n.mK)(e.onFocus, () => {
                  r.valueIndexToChangeRef.current = o
                }),
              }),
            }),
          })
        }, "SliderThumbTrigger"),
      ),
      O = s.forwardRef(
        h(function (e, t) {
          let { __scopeSlider: a, name: s, ...r } = e
          return (0, p.jsx)(G, {
            __scopeSlider: a,
            name: s,
            internal_do_not_use_render: ({ index: e, isFormControl: s }) =>
              (0, p.jsxs)(p.Fragment, {
                children: [
                  (0, p.jsx)($, { ...r, ref: t, __scopeSlider: a }),
                  s ? (0, p.jsx)(B, { __scopeSlider: a }, e) : null,
                ],
              }),
          })
        }, "SliderThumb"),
      ),
      B = s.forwardRef(
        h(function ({ __scopeSlider: e, ...t }, a) {
          let { value: r, name: n, form: i } = U("SliderBubbleInput", e),
            o = s.useRef(null),
            c = (0, l.s)(o, a),
            u = d(r)
          return (
            s.useEffect(() => {
              let e = o.current
              if (!e) return
              let t = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set
              if (u !== r && t) {
                let a = new Event("input", { bubbles: !0 })
                ;(t.call(e, r), e.dispatchEvent(a))
              }
            }, [u, r]),
            (0, p.jsx)(f.sG.input, { style: { display: "none" }, name: n, form: i, ...t, ref: c, defaultValue: r })
          )
        }, "SliderBubbleInput"),
      )
    function q(e = [], t, a) {
      let s = [...e]
      return ((s[a] = t), s.sort((e, t) => e - t))
    }
    function z(e, t, a) {
      return (0, r.q)((100 / (a - t)) * (e - t), [0, 100])
    }
    function V(e, t) {
      return t > 2 ? `Value ${e + 1} of ${t}` : 2 === t ? ["Minimum", "Maximum"][e] : void 0
    }
    function K(e, t) {
      if (1 === e.length) return 0
      let a = e.map((e) => Math.abs(e - t)),
        s = Math.min(...a)
      return a.indexOf(s)
    }
    function H(e, t, a) {
      let s = e / 2,
        r = Z([0, 50], [0, s])
      return (s - r(t) * a) * a
    }
    function W(e) {
      return e.slice(0, -1).map((t, a) => e[a + 1] - t)
    }
    function Q(e, t) {
      return !(t > 0) || Math.min(...W(e)) >= t
    }
    function Z(e, t) {
      return (a) => {
        if (e[0] === e[1] || t[0] === t[1]) return t[0]
        let s = (t[1] - t[0]) / (e[1] - e[0])
        return t[0] + s * (a - e[0])
      }
    }
    function J(e) {
      if (!Number.isFinite(e)) return 0
      let t = e.toString()
      if (t.includes("e")) {
        let [e, a] = t.split("e"),
          s = e.split(".")[1] || "",
          r = Number(a)
        return Math.max(0, s.length - r)
      }
      let a = t.split(".")[1]
      return a ? a.length : 0
    }
    function X(e, t) {
      let a = Math.pow(10, t)
      return Math.round(e * a) / a
    }
    function ee(e, { min: t, step: a, direction: s, multiplier: r }) {
      let n,
        l = J(a),
        i = (e - t) / a,
        o = Math.round(i)
      return ((n = X(o * a + t, l) === X(e, l) ? o + r * s : s > 0 ? Math.ceil(i) : Math.floor(i)), X(n * a + t, l))
    }
    function et(e) {
      return "function" == typeof e
    }
    ;(h(q, "getNextSortedValues"),
      h(z, "convertValueToPercentage"),
      h(V, "getLabel"),
      h(K, "getClosestValueIndex"),
      h(H, "getThumbInBoundsOffset"),
      h(W, "getStepsBetweenValues"),
      h(Q, "hasMinStepsBetweenValues"),
      h(Z, "linearScale"),
      h(J, "getDecimalCount"),
      h(X, "roundValue"),
      h(ee, "getNextStepValue"),
      h(et, "isFunction"))
  },
}
//# sourceMappingURL=52873.637e971e89.js.map
