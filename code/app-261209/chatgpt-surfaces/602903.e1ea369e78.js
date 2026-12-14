export const __rspack_esm_ids = [602903]
export const __webpack_modules__ = {
  iytD(e, t, s) {
    s.d(t, { NativeInstructorWorkspace: () => ec, NativeOfferingSpaces: () => ed })
    var a = s("alUj"),
      r = s("niyd"),
      i = s("V6y6"),
      o = s("fo2r"),
      l = s("SPnB"),
      n = s("Kwur"),
      c = s("NRR1"),
      d = s("e1xH"),
      u = s("Msxw"),
      h = s("BkKO"),
      m = s("OWtl"),
      f = s("AApV"),
      x = s("Uokk"),
      g = s("VsZQ"),
      p = s("CWeU"),
      y = s("ygO2"),
      b = s("fUne"),
      j = s("mUDD"),
      v = s("bVeK"),
      w = s("hlkZ"),
      _ = s("eShZ"),
      A = s("wdsN"),
      S = s("FrXt"),
      k = s("Fpq9"),
      M = s("oX1z"),
      F = s("Atsr")
    let N = ["students", "instructors", "everyone"]
    function P(e) {
      let t,
        s,
        i,
        l,
        c,
        d,
        u,
        h,
        m,
        g,
        b,
        j,
        v,
        w,
        N = (0, r.c)(61),
        { identity: P, offeringId: D, ownerPending: z, Source: T } = e,
        [E, q] = (0, f.useState)(""),
        [O, U] = (0, f.useState)(!1),
        $ = (0, f.useDeferredValue)(E)
      N[0] !== P.accountId || N[1] !== D
        ? ((t = { workspace_id: P.accountId, offering_id: D }), (N[0] = P.accountId), (N[1] = D), (N[2] = t))
        : (t = N[2])
      let G = t
      N[3] !== P.accountId ? ((s = { account_id: P.accountId }), (N[3] = P.accountId), (N[4] = s)) : (s = N[4])
      let R = s,
        L = (0, o.Ul)(p.EE)
      N[5] !== P || N[6] !== D || N[7] !== L
        ? ((i = { identity: P, offeringId: D, generation: L }), (N[5] = P), (N[6] = D), (N[7] = L), (N[8] = i))
        : (i = N[8])
      let Z = (0, o._U)(A.SX, i),
        K = Z.data?.pages.flatMap(I) ?? [],
        V = Z.data?.pages[0]?.workspace_generation,
        Q = (0, f.useRef)(null),
        [W, H] = (0, f.useState)(null),
        J = K.find((e) => e.id === W) ?? K[0],
        [X, Y] = (0, f.useState)(!1),
        ee = (0, f.useRef)(!1),
        [et, es] = (0, f.useState)(null),
        [ea, er] = (0, f.useState)(null),
        ei = (0, f.useRef)(null)
      N[9] === Symbol.for("react.memo_cache_sentinel")
        ? ((l = function (e) {
            return (
              ei.current?.signature !== e && (ei.current = { signature: e, key: crypto.randomUUID() }),
              ei.current.key
            )
          }),
          (N[9] = l))
        : (l = N[9])
      let eo = l
      N[10] !== Z
        ? ((c = async function (e) {
            ee.current ||
              ((ee.current = !0),
              Y(!0),
              er(null),
              es(null),
              await Promise.resolve()
                .then(e)
                .catch(async (e) => {
                  ;(er(e), _.FetchError.hasStatus(e, 409) && (await Z.refetch()))
                })
                .finally(() => {
                  ;((ee.current = !1), Y(!1))
                }))
          }),
          (N[10] = Z),
          (N[11] = c))
        : (c = N[11])
      let el = c
      if (
        (N[12] !== ea
          ? ((d = M.P.saveError),
            _.FetchError.hasStatus(ea, 409) && (d = M.P.stale),
            _.FetchError.hasStatus(ea, 403) && (d = M.P.setsDenied),
            (N[12] = ea),
            (N[13] = d))
          : (d = N[13]),
        X
          ? (u = M.P.working)
          : "saved" === et
            ? (u = M.P.materialSaved)
            : "removedSpace" === et && (u = F.D.removedSpace),
        Z.isPending)
      ) {
        let e
        ;(N[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)("p", { role: "status", children: (0, a.jsx)(x.A, { ...M.P.setsLoading }) })), (N[14] = e))
          : (e = N[14]),
          (h = e))
      } else if (void 0 !== z && z && _.FetchError.hasStatus(Z.error, 403)) {
        let e
        ;(N[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)("p", { role: "status", children: (0, a.jsx)(x.A, { ...M.P.sourcesOwnerPending }) })),
            (N[15] = e))
          : (e = N[15]),
          (h = e))
      } else if (Z.isError || null == V || Z.data?.pages.some((e) => e.workspace_generation !== V)) {
        let e,
          t,
          s,
          r,
          i,
          o = _.FetchError.hasStatus(Z.error, 403) ? M.P.setsDenied : M.P.setsUnavailable
        ;(N[16] !== o
          ? ((e = (0, a.jsx)("p", { children: (0, a.jsx)(x.A, { ...o }) })), (N[16] = o), (N[17] = e))
          : (e = N[17]),
          N[18] !== Z ? ((t = () => void Z.refetch()), (N[18] = Z), (N[19] = t)) : (t = N[19]),
          N[20] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = (0, a.jsx)(x.A, { ...M.P.retry })), (N[20] = s))
            : (s = N[20]),
          N[21] !== t
            ? ((r = (0, a.jsx)(y.$, {
                type: "button",
                size: "formAction",
                radius: "full",
                className: "mt-3",
                color: "outlineSurface",
                onClick: t,
                children: s,
              })),
              (N[21] = t),
              (N[22] = r))
            : (r = N[22]),
          N[23] !== r || N[24] !== e
            ? ((i = (0, a.jsxs)("div", { role: "alert", children: [e, r] })), (N[23] = r), (N[24] = e), (N[25] = i))
            : (i = N[25]),
          (h = i))
      } else if (null == J) {
        let e, t, s, r
        ;(N[26] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)("p", { children: (0, a.jsx)(x.A, { ...M.P.noSets }) })), (N[26] = e))
          : (e = N[26]),
          N[27] !== el || N[28] !== R || N[29] !== V || N[30] !== P || N[31] !== Z || N[32] !== G
            ? ((t = () =>
                void el(async () => {
                  ;(H(
                    (
                      await n.Request.safeRequest("post", A.UF, {
                        parameters: { path: G, query: R },
                        requestBody: { expected_revision: 0, workspace_generation: V, operation_id: eo("create") },
                        ...(0, S.J)(P),
                      })
                    ).content_set.content_set_id,
                  ),
                    await Z.refetch(),
                    Q.current?.focus())
                })),
              (N[27] = el),
              (N[28] = R),
              (N[29] = V),
              (N[30] = P),
              (N[31] = Z),
              (N[32] = G),
              (N[33] = t))
            : (t = N[33]),
          N[34] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = (0, a.jsx)(x.A, { ...M.P.createSet })), (N[34] = s))
            : (s = N[34]),
          N[35] !== t || N[36] !== X
            ? ((r = (0, a.jsxs)(a.Fragment, {
                children: [
                  e,
                  (0, a.jsx)("div", {
                    children: (0, a.jsx)(y.$, {
                      type: "button",
                      color: "outlineSurface",
                      size: "formAction",
                      radius: "full",
                      disabled: X,
                      onClick: t,
                      children: s,
                    }),
                  }),
                ],
              })),
              (N[35] = t),
              (N[36] = X),
              (N[37] = r))
            : (r = N[37]),
          (h = r))
      } else {
        let e,
          t,
          s =
            K.length > 1 &&
            (0, a.jsxs)("div", {
              children: [
                (0, a.jsx)("label", {
                  htmlFor: "connected-set",
                  className: "mb-2 block",
                  children: (0, a.jsx)(x.A, { ...M.P.set }),
                }),
                (0, a.jsx)("select", {
                  id: "connected-set",
                  value: J.id,
                  className: k.N_,
                  onChange: (e) => {
                    ;(H(e.target.value), es(null), er(null))
                  },
                  children: K.map(C),
                }),
              ],
            }),
          r = (e) =>
            (0, a.jsx)(
              B,
              {
                directory: e,
                adding: O,
                onOpenChange: U,
                errorMessage: null != ea ? d : void 0,
                search: (0, a.jsxs)("label", {
                  className: "grid max-w-xl gap-2 text-sm font-medium",
                  children: [
                    (0, a.jsx)(x.A, { ...F.D.materialSearch }),
                    (0, a.jsx)("input", {
                      type: "search",
                      className: k.N_,
                      value: E,
                      onChange: (e) => q(e.target.value),
                    }),
                  ],
                }),
                working: X,
                entries: J.spaces,
                saveAudience: async (e, t) => {
                  ;(await n.Request.safeRequest(
                    "post",
                    "/classroom/workspaces/{workspace_id}/instructor/offerings/{offering_id}/content-sets/{set_id}/page-hierarchies",
                    {
                      parameters: { path: { ...G, set_id: J.id }, query: R },
                      requestBody: {
                        root_page_id: e,
                        audience: t,
                        expected_revision: J.revision,
                        workspace_generation: V,
                        operation_id: eo(`material:${J.id}:${J.revision}:${e}:${t}`),
                      },
                      ...(0, S.J)(P),
                    },
                  ),
                    await Z.refetch(),
                    U(!1),
                    q(""),
                    es("saved"),
                    Q.current?.focus())
                },
                remove: async (e, t) => {
                  ;(await n.Request.safeRequest(
                    "post",
                    "/classroom/workspaces/{workspace_id}/instructor/offerings/{offering_id}/content-sets/{set_id}/materials/{entry_id}/remove",
                    {
                      parameters: { query: R, path: { ...G, set_id: J.id, entry_id: e } },
                      requestBody: {
                        root_page_id: t,
                        expected_revision: J.revision,
                        workspace_generation: V,
                        operation_id: eo(`remove:${e}:${J.revision}`),
                      },
                      ...(0, S.J)(P),
                    },
                  ),
                    await Z.refetch(),
                    es("removedSpace"),
                    Q.current?.focus())
                },
                act: el,
              },
              `${J.id}:${J.revision}`,
            )
        ;(N[38] !== T || N[39] !== $ || N[40] !== r
          ? ((e = (0, a.jsx)(T, { query: $, children: r })), (N[38] = T), (N[39] = $), (N[40] = r), (N[41] = e))
          : (e = N[41]),
          N[42] !== e || N[43] !== s
            ? ((t = (0, a.jsxs)(a.Fragment, { children: [s, e] })), (N[42] = e), (N[43] = s), (N[44] = t))
            : (t = N[44]),
          (h = t))
      }
      return (
        N[45] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, a.jsx)("h2", {
              ref: Q,
              tabIndex: -1,
              id: "connected-spaces",
              className: "text-xl font-semibold",
              children: (0, a.jsx)(x.A, { ...F.D.spaces }),
            })),
            (N[45] = m))
          : (m = N[45]),
        N[46] !== Z
          ? ((g =
              Z.hasNextPage &&
              (0, a.jsx)("div", {
                children: (0, a.jsx)(y.$, {
                  type: "button",
                  size: "formAction",
                  radius: "full",
                  color: "outlineSurface",
                  disabled: Z.isFetchingNextPage,
                  onClick: () => void Z.fetchNextPage(),
                  children: (0, a.jsx)(x.A, { ...M.P.more }),
                }),
              })),
            (N[46] = Z),
            (N[47] = g))
          : (g = N[47]),
        N[48] !== O || N[49] !== ea || N[50] !== d
          ? ((b = null != ea && !O && (0, a.jsx)("p", { role: "alert", children: (0, a.jsx)(x.A, { ...d }) })),
            (N[48] = O),
            (N[49] = ea),
            (N[50] = d),
            (N[51] = b))
          : (b = N[51]),
        N[52] !== u ? ((j = null != u && (0, a.jsx)(x.A, { ...u })), (N[52] = u), (N[53] = j)) : (j = N[53]),
        N[54] !== j
          ? ((v = (0, a.jsx)("p", { role: "status", className: "empty:hidden", children: j })),
            (N[54] = j),
            (N[55] = v))
          : (v = N[55]),
        N[56] !== h || N[57] !== b || N[58] !== v || N[59] !== g
          ? ((w = (0, a.jsxs)("section", {
              "aria-labelledby": "connected-spaces",
              className: "flex flex-col gap-4",
              children: [m, h, g, b, v],
            })),
            (N[56] = h),
            (N[57] = b),
            (N[58] = v),
            (N[59] = g),
            (N[60] = w))
          : (w = N[60]),
        w
      )
    }
    function C(e, t) {
      return (0, a.jsx)(
        "option",
        { value: e.id, children: (0, a.jsx)(x.A, { ...M.P.setNumber, values: { number: t + 1 } }) },
        e.id,
      )
    }
    function I(e) {
      return e.sets
    }
    let D = (0, o.i1)(
      m.u,
      (e, { get: t }) =>
        new Map(
          e.map((e) => {
            let s = t(w.VB, e).data?.metadata.title
            return [e, "" === s ? e : s]
          }),
        ),
    )
    function B(e) {
      let t,
        s,
        i,
        l,
        n,
        c,
        d,
        u,
        h,
        m,
        p,
        w,
        _,
        A,
        S,
        N,
        P,
        C,
        I = (0, r.c)(94),
        {
          directory: B,
          adding: q,
          onOpenChange: O,
          errorMessage: U,
          search: $,
          working: G,
          entries: R,
          saveAudience: L,
          remove: Z,
          act: K,
        } = e,
        V = (0, g.A)(),
        [Q, W] = (0, f.useState)(""),
        [H, J] = (0, f.useState)("students"),
        X = B.spaces
      if (I[0] !== X || I[1] !== Q) {
        let e
        ;(I[3] !== Q ? ((e = (e) => e.rootPageId === Q), (I[3] = Q), (I[4] = e)) : (e = I[4]),
          (t = X.find(e)),
          (I[0] = X),
          (I[1] = Q),
          (I[2] = t))
      } else t = I[2]
      let Y = t
      if (I[5] !== R || I[6] !== Q) {
        let e
        ;(I[8] !== Q ? ((e = (e) => e.root_page_id === Q), (I[8] = Q), (I[9] = e)) : (e = I[9]),
          (s = R.some(e)),
          (I[5] = R),
          (I[6] = Q),
          (I[7] = s))
      } else s = I[7]
      let ee = s
      if (I[10] !== X || I[11] !== B.titles) {
        for (let e of ((i = new Map(B.titles)), X)) i.set(e.rootPageId, e.title)
        ;((I[10] = X), (I[11] = B.titles), (I[12] = i))
      } else i = I[12]
      I[13] !== B.status || I[14] !== B.titles || I[15] !== R || I[16] !== i
        ? ((l = null == B.titles || "loading" === B.status ? [] : R.map(T).filter((e) => !i.has(e))),
          (I[13] = B.status),
          (I[14] = B.titles),
          (I[15] = R),
          (I[16] = i),
          (I[17] = l))
        : (l = I[17])
      let et = l,
        es = (0, o._U)(D, et)
      if ("loading" === B.status && 0 === X.length) {
        let e
        ;(I[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)("p", { role: "status", children: (0, a.jsx)(x.A, { ...F.D.spacesLoading }) })),
            (I[18] = e))
          : (e = I[18]),
          (n = e))
      } else if (0 === X.length) {
        let e
        ;(I[19] !== B.status
          ? ((e = "error" === B.status ? null : (0, a.jsx)("p", { children: (0, a.jsx)(x.A, { ...F.D.noAvailable }) })),
            (I[19] = B.status),
            (I[20] = e))
          : (e = I[20]),
          (n = e))
      } else {
        let e, t, s, r, i, o, l, c, d, u, h, m
        ;(I[21] !== K || I[22] !== H || I[23] !== ee || I[24] !== L || I[25] !== Y || I[26] !== G
          ? ((e = (e) => {
              ;(e.preventDefault(), null == Y || G || ee || K(() => L(Y.rootPageId, H)))
            }),
            (I[21] = K),
            (I[22] = H),
            (I[23] = ee),
            (I[24] = L),
            (I[25] = Y),
            (I[26] = G),
            (I[27] = e))
          : (e = I[27]),
          I[28] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, a.jsx)("label", {
                htmlFor: "connected-space",
                children: (0, a.jsx)(x.A, { ...F.D.chooseSpace }),
              })),
              (I[28] = t))
            : (t = I[28]),
          I[29] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = (e) => W(e.target.value)), (I[29] = s))
            : (s = I[29]),
          I[30] === Symbol.for("react.memo_cache_sentinel")
            ? ((r = (0, a.jsx)("option", { value: "", children: (0, a.jsx)(x.A, { ...F.D.chooseSpace }) })),
              (I[30] = r))
            : (r = I[30]),
          I[31] !== X ? ((i = X.map(z)), (I[31] = X), (I[32] = i)) : (i = I[32]),
          I[33] !== Q || I[34] !== i || I[35] !== G
            ? ((o = (0, a.jsxs)("select", {
                id: "connected-space",
                className: k.N_,
                required: !0,
                disabled: G,
                value: Q,
                onChange: s,
                children: [r, i],
              })),
              (I[33] = Q),
              (I[34] = i),
              (I[35] = G),
              (I[36] = o))
            : (o = I[36]),
          I[37] === Symbol.for("react.memo_cache_sentinel")
            ? ((l = (0, a.jsx)("label", {
                htmlFor: "connected-audience",
                children: (0, a.jsx)(x.A, { ...F.D.audience }),
              })),
              (I[37] = l))
            : (l = I[37]),
          I[38] !== H || I[39] !== G
            ? ((c = (0, a.jsx)(E, { id: "connected-audience", disabled: G, audience: H, onChange: J })),
              (I[38] = H),
              (I[39] = G),
              (I[40] = c))
            : (c = I[40]),
          I[41] !== ee
            ? ((d = ee && (0, a.jsx)("p", { role: "status", children: (0, a.jsx)(x.A, { ...F.D.duplicate }) })),
              (I[41] = ee),
              (I[42] = d))
            : (d = I[42]))
        let f = null == Y || ee,
          g = G || void 0
        ;(I[43] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, a.jsx)(x.A, { ...F.D.attachButton })), (I[43] = u))
          : (u = I[43]),
          I[44] !== f || I[45] !== g
            ? ((h = (0, a.jsx)("div", {
                children: (0, a.jsx)(y.$, {
                  type: "submit",
                  size: "formAction",
                  radius: "full",
                  color: "primary",
                  disabled: f,
                  "aria-disabled": g,
                  children: u,
                }),
              })),
              (I[44] = f),
              (I[45] = g),
              (I[46] = h))
            : (h = I[46]),
          I[47] !== c || I[48] !== d || I[49] !== h || I[50] !== e || I[51] !== o || I[52] !== G
            ? ((m = (0, a.jsxs)("form", {
                "aria-busy": G,
                className: "flex max-w-xl flex-col gap-3",
                onSubmit: e,
                children: [t, o, l, c, d, h],
              })),
              (I[47] = c),
              (I[48] = d),
              (I[49] = h),
              (I[50] = e),
              (I[51] = o),
              (I[52] = G),
              (I[53] = m))
            : (m = I[53]),
          (n = m))
      }
      return (
        I[54] !== O ? ((c = () => O(!0)), (I[54] = O), (I[55] = c)) : (c = I[55]),
        I[56] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, a.jsx)(v.D_h, {})), (u = (0, a.jsx)(x.A, { ...F.D.addSource })), (I[56] = d), (I[57] = u))
          : ((d = I[56]), (u = I[57])),
        I[58] !== c
          ? ((h = (0, a.jsx)("div", {
              className: "flex justify-end",
              children: (0, a.jsxs)(y.$, {
                size: "formAction",
                radius: "full",
                color: "primary",
                "aria-haspopup": "dialog",
                onClick: c,
                children: [d, u],
              }),
            })),
            (I[58] = c),
            (I[59] = h))
          : (h = I[59]),
        I[60] !== K ||
        I[61] !== B.status ||
        I[62] !== R ||
        I[63] !== V ||
        I[64] !== es ||
        I[65] !== Z ||
        I[66] !== L ||
        I[67] !== i ||
        I[68] !== G
          ? ((m =
              "loading" !== B.status &&
              (0 === R.length
                ? "ready" === B.status && (0, a.jsx)("p", { children: (0, a.jsx)(x.A, { ...F.D.noSpaces }) })
                : (0, a.jsx)("ul", {
                    className: "divide-y divide-border-subtle border-y border-subtle",
                    children: R.map((e, t) => {
                      let s =
                        i.get(e.root_page_id) ??
                        es.get(e.root_page_id) ??
                        V.formatMessage(M.P.unavailableSpace, { number: t + 1 })
                      return (0, a.jsxs)(
                        "li",
                        {
                          className:
                            "grid min-h-14 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 py-2 sm:grid-cols-[auto_minmax(0,1fr)_10rem_auto]",
                          children: [
                            (0, a.jsx)(v.o_G, { "aria-hidden": "true", className: "shrink-0 text-secondary" }),
                            (0, a.jsx)("div", {
                              className: "min-w-0 flex-1",
                              children: (0, a.jsx)("bdi", {
                                className: "block font-medium wrap-anywhere",
                                children: s,
                              }),
                            }),
                            (0, a.jsx)("div", {
                              className: "col-start-2 row-start-2 sm:col-start-auto sm:row-start-auto",
                              children: (0, a.jsx)(E, {
                                label: V.formatMessage(F.D.materialAudience, { title: s }),
                                audience: e.audience,
                                disabled: G,
                                onChange: (t) => void K(() => L(e.root_page_id, t)),
                              }),
                            }),
                            (0, a.jsx)(y.$, {
                              type: "button",
                              className: "col-start-3 row-start-1 sm:col-start-auto sm:row-start-auto",
                              color: "ghostActive",
                              size: "formAction",
                              radius: "full",
                              disabled: G,
                              "aria-label": V.formatMessage(M.P.removeSpace, { space: s, audience: e.audience }),
                              onClick: () => void K(() => Z(e.id, e.root_page_id)),
                              children: (0, a.jsx)(x.A, { ...F.D.remove }),
                            }),
                          ],
                        },
                        e.id,
                      )
                    }),
                  }))),
            (I[60] = K),
            (I[61] = B.status),
            (I[62] = R),
            (I[63] = V),
            (I[64] = es),
            (I[65] = Z),
            (I[66] = L),
            (I[67] = i),
            (I[68] = G),
            (I[69] = m))
          : (m = I[69]),
        I[70] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = { "aria-describedby": void 0 }), (I[70] = p))
          : (p = I[70]),
        I[71] === Symbol.for("react.memo_cache_sentinel")
          ? ((w = (0, a.jsx)(j.c7, { title: (0, a.jsx)(b.L3, { children: (0, a.jsx)(x.A, { ...F.D.addSource }) }) })),
            (I[71] = w))
          : (w = I[71]),
        I[72] !== U
          ? ((_ = U && (0, a.jsx)("p", { role: "alert", children: (0, a.jsx)(x.A, { ...U }) })),
            (I[72] = U),
            (I[73] = _))
          : (_ = I[73]),
        I[74] !== B.retry || I[75] !== B.status
          ? ((A =
              "error" === B.status &&
              (0, a.jsxs)("div", {
                role: "alert",
                children: [
                  (0, a.jsx)(x.A, { ...F.D.materialsLoadError }),
                  null != B.retry &&
                    (0, a.jsx)(y.$, {
                      type: "button",
                      size: "formAction",
                      radius: "full",
                      color: "outlineSurface",
                      onClick: B.retry,
                      children: (0, a.jsx)(x.A, { ...M.P.retry }),
                    }),
                ],
              })),
            (I[74] = B.retry),
            (I[75] = B.status),
            (I[76] = A))
          : (A = I[76]),
        I[77] !== B.loadMore || I[78] !== B.loadMoreFailed
          ? ((S =
              B.loadMore &&
              (0, a.jsx)(y.$, {
                type: "button",
                size: "secondaryAction",
                color: "outlineSurface",
                onClick: B.loadMore,
                children: (0, a.jsx)(x.A, { ...(B.loadMoreFailed ? M.P.retry : M.P.more) }),
              })),
            (I[77] = B.loadMore),
            (I[78] = B.loadMoreFailed),
            (I[79] = S))
          : (S = I[79]),
        I[80] !== n || I[81] !== $ || I[82] !== _ || I[83] !== A || I[84] !== S
          ? ((N = (0, a.jsx)(j.R4, { children: (0, a.jsxs)(j.OO, { children: [w, $, _, A, n, S] }) })),
            (I[80] = n),
            (I[81] = $),
            (I[82] = _),
            (I[83] = A),
            (I[84] = S),
            (I[85] = N))
          : (N = I[85]),
        I[86] !== q || I[87] !== O || I[88] !== N
          ? ((P = (0, a.jsx)(b.lG, {
              open: q,
              onOpenChange: O,
              variant: "chatgpt",
              size: "xwide",
              contentProps: p,
              children: N,
            })),
            (I[86] = q),
            (I[87] = O),
            (I[88] = N),
            (I[89] = P))
          : (P = I[89]),
        I[90] !== P || I[91] !== h || I[92] !== m
          ? ((C = (0, a.jsxs)(a.Fragment, { children: [h, m, P] })), (I[90] = P), (I[91] = h), (I[92] = m), (I[93] = C))
          : (C = I[93]),
        C
      )
    }
    function z(e) {
      return (0, a.jsx)("option", { value: e.rootPageId, dir: "auto", children: e.title }, e.rootPageId)
    }
    function T(e) {
      return e.root_page_id
    }
    function E(e) {
      let t,
        s,
        i,
        o = (0, r.c)(11),
        { id: l, label: n, audience: c, disabled: d, onChange: u } = e,
        h = (0, g.A)()
      return (
        o[0] !== u
          ? ((t = (e) => {
              let t = N.find((t) => t === e.target.value)
              null != t && u(t)
            }),
            (o[0] = u),
            (o[1] = t))
          : (t = o[1]),
        o[2] !== h
          ? ((s = N.map((e) =>
              (0, a.jsx)("option", { value: e, children: h.formatMessage(M.P.audienceLabel, { audience: e }) }, e),
            )),
            (o[2] = h),
            (o[3] = s))
          : (s = o[3]),
        o[4] !== c || o[5] !== d || o[6] !== l || o[7] !== n || o[8] !== t || o[9] !== s
          ? ((i = (0, a.jsx)("select", {
              id: l,
              "aria-label": n,
              className: k.N_,
              disabled: d,
              value: c,
              onChange: t,
              children: s,
            })),
            (o[4] = c),
            (o[5] = d),
            (o[6] = l),
            (o[7] = n),
            (o[8] = t),
            (o[9] = s),
            (o[10] = i))
          : (i = o[10]),
        i
      )
    }
    var q = s("To5n"),
      O = s("i5ac"),
      U = s.n(O)
    let $ = (0, o.N3)(m.u, ({ identity: e, generation: t }) => ({
      queryKey: ["classroom-instructor-catalog", e.accountId, e.userId, t],
      initialPageParam: null,
      getNextPageParam: (e) => e.next_cursor ?? void 0,
      queryFn: async ({ pageParam: t, signal: a }) => {
        let { Request: r } = await Promise.resolve().then(() => s("Kwur"))
        return r.safeRequest("get", "/classroom/workspaces/{workspace_id}/instructor/catalog", {
          parameters: { path: { workspace_id: e.accountId }, query: { account_id: e.accountId, cursor: t ?? void 0 } },
          ...(0, S.J)(e),
          signal: a,
        })
      },
      staleTime: 0,
      gcTime: 0,
      retry: !1,
    }))
    function G(e, { courseId: t, offeringId: s }) {
      let a = U()(
          e.flatMap((e) => e.courses),
          (e) => e.id,
        ),
        r = e.flatMap((e) => e.offerings),
        i = a.find((e) => e.id === t),
        o = i ? r.filter((e) => e.course_id === i.id) : [],
        l = s ? o.find((e) => e.id === s) : (o.find((e) => e.first) ?? (e.at(-1)?.next_cursor ? void 0 : o[0]))
      return { courses: a, offerings: r, course: i, selected: o, offering: l }
    }
    let R = (0, o.vU)(m.u, ({ identity: e, generation: t, courseId: s, offeringId: a }, { get: r, scope: i }) => {
      let o = { identity: e, generation: t },
        l = r($, o),
        n = { courseId: s, offeringId: a },
        c = (e) => (null != s && null == G(e, n).offering ? e.at(-1)?.next_cursor : null)
      return {
        queryKey: ["classroom-instructor-catalog-route", e.accountId, e.userId, t, s, a],
        enabled: !l.isError && null != c(l.data?.pages ?? []),
        queryFn: async ({ signal: e }) => {
          let t = i.get($, o),
            s = new Set(),
            a = c(t.data?.pages ?? [])
          for (; null != a;) {
            if ((e.throwIfAborted(), s.has(a))) throw Error("Instructor catalog returned a repeated cursor")
            ;(s.add(a),
              (t = await t.fetchNextPage({ cancelRefetch: !1, throwOnError: !0 })),
              (a = c(t.data?.pages ?? [])))
          }
          return !0
        },
        retry: !1,
        gcTime: 0,
      }
    })
    var L = s("MrQ5"),
      Z = s("v2mk"),
      K = s("hDOn"),
      V = s("naqL"),
      Q = s("IKMj"),
      W = s("px6t"),
      H = s("FCy8"),
      J = s("sSeK")
    let X = [
      ["all", V.u.all],
      ["shared", V.u.shared],
      ["yours", V.u.yours],
    ]
    function Y(e) {
      let t,
        s,
        i,
        o,
        l,
        n,
        c,
        d,
        u,
        h,
        m,
        f,
        p,
        b,
        j,
        w,
        _,
        A,
        S,
        k,
        N,
        C,
        I,
        D,
        B,
        z = (0, r.c)(82),
        { course: T, offering: E, offerings: O, session: U, base: $, Source: G, loadMore: R, loadingMore: Y } = e,
        es = (0, g.A)(),
        ea = (0, q.Zp)(),
        [er, ei] = (0, q.ok)()
      if (z[0] !== er) {
        let e = er.get("view")
        ;((t = (0, Z.E)(e, "sources", "people") ? e : "tools"), (z[0] = er), (z[1] = t))
      } else t = z[1]
      let eo = t
      if (z[2] !== er) {
        let e = er.get("collection")
        ;((s = (0, Z.E)(e, "yours", "shared") ? e : "all"), (z[2] = er), (z[3] = s))
      } else s = z[3]
      let el = s
      z[4] !== er || z[5] !== ei
        ? ((i = function (e, t) {
            let s = new URLSearchParams(er)
            ;((0, Z.E)(t, "all", "tools") ? s.delete(e) : s.set(e, t), ei(s, { preventScrollReset: !0 }))
          }),
          (z[4] = er),
          (z[5] = ei),
          (z[6] = i))
        : (i = z[6])
      let en = i,
        ec = "pending_native_owner" === E.governance,
        ed = T.title,
        eu = E.title
      ;(z[7] !== es ? ((o = es.formatMessage(V.u.actions)), (z[7] = es), (z[8] = o)) : (o = z[8]),
        z[9] === Symbol.for("react.memo_cache_sentinel") ? ((l = (0, a.jsx)(v.e4G, {})), (z[9] = l)) : (l = z[9]),
        z[10] !== o
          ? ((n = (0, a.jsx)(y.$, {
              color: "ghostActive",
              size: "catalogAction",
              uniform: !0,
              "aria-label": o,
              children: l,
            })),
            (z[10] = o),
            (z[11] = n))
          : (n = z[11]),
        z[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, a.jsx)(L.ms.SectionLabel, { children: (0, a.jsx)(x.A, { ...F.D.offering }) })), (z[12] = c))
          : (c = z[12]))
      let eh = E.id
      return (
        z[13] !== T.id || z[14] !== ea
          ? ((d = (e) => void ea(`/classes/${T.id}/offerings/${e}`)), (z[13] = T.id), (z[14] = ea), (z[15] = d))
          : (d = z[15]),
        z[16] !== O ? ((u = O.map(et)), (z[16] = O), (z[17] = u)) : (u = z[17]),
        z[18] !== E.id || z[19] !== d || z[20] !== u
          ? ((h = (0, a.jsx)(L.ms.RadioGroup, { value: eh, onValueChange: d, children: u })),
            (z[18] = E.id),
            (z[19] = d),
            (z[20] = u),
            (z[21] = h))
          : (h = z[21]),
        z[22] !== R || z[23] !== Y
          ? ((m =
              R &&
              (0, a.jsx)(L.ms.Item, {
                disabled: Y,
                onSelect: (e) => {
                  ;(e.preventDefault(), R())
                },
                children: (0, a.jsx)(x.A, { ...M.P.more }),
              })),
            (z[22] = R),
            (z[23] = Y),
            (z[24] = m))
          : (m = z[24]),
        z[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, a.jsx)(L.ms.Separator, {})), (z[25] = f))
          : (f = z[25]),
        z[26] !== $ || z[27] !== ea
          ? ((p = () => void ea(`${$}/new-offering`)), (z[26] = $), (z[27] = ea), (z[28] = p))
          : (p = z[28]),
        z[29] === Symbol.for("react.memo_cache_sentinel")
          ? ((b = (0, a.jsx)(x.A, { ...F.D.newOffering })), (z[29] = b))
          : (b = z[29]),
        z[30] !== p
          ? ((j = (0, a.jsx)(L.ms.Item, { onSelect: p, children: b })), (z[30] = p), (z[31] = j))
          : (j = z[31]),
        z[32] !== h || z[33] !== m || z[34] !== j || z[35] !== n
          ? ((w = (0, a.jsxs)(L.Ab, { align: "end", triggerButton: n, children: [c, h, m, f, j] })),
            (z[32] = h),
            (z[33] = m),
            (z[34] = j),
            (z[35] = n),
            (z[36] = w))
          : (w = z[36]),
        z[37] !== T.title || z[38] !== E.title || z[39] !== w
          ? ((_ = (0, a.jsx)(K.i, { title: ed, subtitle: eu, actions: w })),
            (z[37] = T.title),
            (z[38] = E.title),
            (z[39] = w),
            (z[40] = _))
          : (_ = z[40]),
        z[41] === Symbol.for("react.memo_cache_sentinel")
          ? ((A = ["tools", "sources", "people"]), (z[41] = A))
          : (A = z[41]),
        z[42] !== en ? ((S = (e) => en("view", e)), (z[42] = en), (z[43] = S)) : (S = z[43]),
        z[44] !== $ ||
        z[45] !== el ||
        z[46] !== T.title ||
        z[47] !== es ||
        z[48] !== ec ||
        z[49] !== E.id ||
        z[50] !== en ||
        z[51] !== U ||
        z[52] !== eo
          ? ((k =
              "tools" === eo &&
              (0, a.jsxs)("div", {
                className: "flex items-center gap-2",
                children: [
                  (0, a.jsx)(L.Ab, {
                    align: "end",
                    triggerButton: (0, a.jsx)(y.$, {
                      uniform: !0,
                      size: "catalogAction",
                      radius: "full",
                      color: "ghostActive",
                      "aria-label": es.formatMessage(V.u.filters),
                      children: (0, a.jsx)(v.FuZ, {}),
                    }),
                    children: (0, a.jsx)(L.ms.RadioGroup, {
                      value: el,
                      onValueChange: (e) => en("collection", e),
                      children: X.map(ee),
                    }),
                  }),
                  (0, a.jsx)(
                    H.CreateTutorButton,
                    { disabled: ec, session: U, offeringId: E.id, courseName: T.title, backTo: $ },
                    E.id,
                  ),
                ],
              })),
            (z[44] = $),
            (z[45] = el),
            (z[46] = T.title),
            (z[47] = es),
            (z[48] = ec),
            (z[49] = E.id),
            (z[50] = en),
            (z[51] = U),
            (z[52] = eo),
            (z[53] = k))
          : (k = z[53]),
        z[54] !== $ ||
        z[55] !== el ||
        z[56] !== T.title ||
        z[57] !== ec ||
        z[58] !== E.id ||
        z[59] !== U ||
        z[60] !== eo
          ? ((N =
              "tools" === eo &&
              (0, a.jsx)(
                W.OfferingTutors,
                {
                  session: U,
                  offeringId: E.id,
                  backTo: $,
                  courseName: T.title,
                  ownerPending: ec,
                  collection: el,
                  searchable: "yours" === el,
                },
                E.id,
              )),
            (z[54] = $),
            (z[55] = el),
            (z[56] = T.title),
            (z[57] = ec),
            (z[58] = E.id),
            (z[59] = U),
            (z[60] = eo),
            (z[61] = N))
          : (N = z[61]),
        z[62] !== G || z[63] !== ec || z[64] !== E.id || z[65] !== U || z[66] !== eo
          ? ((C =
              "sources" === eo &&
              (0, a.jsx)(P, { identity: U.identity, offeringId: E.id, ownerPending: ec, Source: G }, E.id)),
            (z[62] = G),
            (z[63] = ec),
            (z[64] = E.id),
            (z[65] = U),
            (z[66] = eo),
            (z[67] = C))
          : (C = z[67]),
        z[68] !== E.offering_receipt || z[69] !== U || z[70] !== eo
          ? ((I = "people" === eo && (0, a.jsx)(J.w, { session: U, receipt: E.offering_receipt })),
            (z[68] = E.offering_receipt),
            (z[69] = U),
            (z[70] = eo),
            (z[71] = I))
          : (I = z[71]),
        z[72] !== S || z[73] !== k || z[74] !== N || z[75] !== C || z[76] !== I || z[77] !== eo
          ? ((D = (0, a.jsxs)(Q.X, { items: A, active: eo, onSelect: S, actions: k, children: [N, C, I] })),
            (z[72] = S),
            (z[73] = k),
            (z[74] = N),
            (z[75] = C),
            (z[76] = I),
            (z[77] = eo),
            (z[78] = D))
          : (D = z[78]),
        z[79] !== _ || z[80] !== D
          ? ((B = (0, a.jsxs)("div", { className: "@container/class min-w-0", children: [_, D] })),
            (z[79] = _),
            (z[80] = D),
            (z[81] = B))
          : (B = z[81]),
        B
      )
    }
    function ee(e) {
      let [t, s] = e
      return (0, a.jsx)(L.ms.RadioItem, { value: t, children: (0, a.jsx)(x.A, { ...s }) }, t)
    }
    function et(e) {
      return (0, a.jsx)(L.ms.RadioItem, { value: e.id, children: (0, a.jsx)("bdi", { children: e.title }) }, e.id)
    }
    var es = s("Exwo")
    function ea(e) {
      let t,
        s,
        i,
        o,
        l,
        n = (0, r.c)(10),
        { courses: c } = e
      return (
        n[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)(k.DZ, { children: (0, a.jsx)(x.A, { ...F.D.classes }) })), (n[0] = t))
          : (t = n[0]),
        n[1] !== c.length
          ? ((s =
              c.length > 0 &&
              (0, a.jsx)(k.t5, { to: "/classes/new", primary: !0, children: (0, a.jsx)(x.A, { ...F.D.createClass }) })),
            (n[1] = c.length),
            (n[2] = s))
          : (s = n[2]),
        n[3] !== s
          ? ((i = (0, a.jsxs)("div", {
              className: "flex flex-wrap items-center justify-between gap-4",
              children: [t, s],
            })),
            (n[3] = s),
            (n[4] = i))
          : (i = n[4]),
        n[5] !== c
          ? ((o =
              0 === c.length
                ? (0, a.jsxs)("section", {
                    className:
                      "flex flex-col items-start gap-4 rounded-2xl border border-subtle bg-surface-secondary p-6 sm:p-9",
                    children: [
                      (0, a.jsx)(k.Qy, {}),
                      (0, a.jsx)("h2", {
                        className: "text-xl font-semibold",
                        children: (0, a.jsx)(x.A, { ...F.D.firstTitle }),
                      }),
                      (0, a.jsx)("p", { className: "max-w-prose", children: (0, a.jsx)(x.A, { ...F.D.firstDetail }) }),
                      (0, a.jsx)(k.t5, {
                        to: "/classes/new",
                        primary: !0,
                        children: (0, a.jsx)(x.A, { ...F.D.createClass }),
                      }),
                    ],
                  })
                : (0, a.jsx)(es.F, { courses: c.map(er) })),
            (n[5] = c),
            (n[6] = o))
          : (o = n[6]),
        n[7] !== i || n[8] !== o
          ? ((l = (0, a.jsxs)(a.Fragment, { children: [i, o] })), (n[7] = i), (n[8] = o), (n[9] = l))
          : (l = n[9]),
        l
      )
    }
    function er(e) {
      return {
        key: e.id,
        to: `/classes/${e.id}`,
        title: e.title,
        detail: (0, a.jsx)(x.A, { ...F.D.offeringCount, values: { count: e.offeringCount } }),
      }
    }
    function ei(e) {
      return e instanceof _.FetchError ? e.status : void 0
    }
    function eo(e) {
      let t,
        s,
        i = (0, r.c)(3),
        { onClick: o } = e
      return (
        i[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)(x.A, { ...M.P.retry })), (i[0] = t))
          : (t = i[0]),
        i[1] !== o
          ? ((s = (0, a.jsx)(y.$, {
              type: "button",
              color: "outlineSurface",
              size: "formAction",
              radius: "full",
              onClick: o,
              children: t,
            })),
            (i[1] = o),
            (i[2] = s))
          : (s = i[2]),
        s
      )
    }
    function el(e) {
      let t,
        s,
        i,
        l,
        n,
        c = (0, r.c)(59),
        { accountId: d, userId: u, Source: h } = e
      c[0] !== d || c[1] !== u ? ((t = { accountId: d, userId: u }), (c[0] = d), (c[1] = u), (c[2] = t)) : (t = c[2])
      let m = t,
        { pathname: f } = (0, q.zy)(),
        g = (0, o.Ul)(p.EE)
      c[3] !== m || c[4] !== g ? ((s = { identity: m, generation: g }), (c[3] = m), (c[4] = g), (c[5] = s)) : (s = c[5])
      let b = s,
        j = (0, o._U)($, b),
        v = j.data?.pages ?? [],
        w = null == (0, q.B6)("/classes/instructor", f) ? (0, q.B6)("/classes/:courseId/*", f) : null,
        _ = (0, q.B6)("/classes/:courseId/offerings/:offeringId/*", f),
        A = { courseId: "/classes/new" === f ? void 0 : w?.params.courseId, offeringId: _?.params.offeringId },
        { courses: S, offerings: N, course: P, selected: C, offering: I } = G(v, A),
        { error: D, isError: B, refetch: z } = (0, o._U)(R, { ...b, ...A }),
        T = null != A.courseId && j.hasNextPage && null == I,
        E = null == P ? "/classes/instructor" : `/classes/${P.id}`,
        O = null == I ? E : `${E}/offerings/${I.id}`,
        U = v[0]?.workspace_generation
      c[6] !== j
        ? ((i =
            j.hasNextPage &&
            (0, a.jsx)(y.$, {
              type: "button",
              color: "outlineSurface",
              size: "formAction",
              radius: "full",
              disabled: j.isFetchingNextPage,
              onClick: () => void j.fetchNextPage(),
              children: (0, a.jsx)(x.A, { ...M.P.more }),
            })),
          (c[6] = j),
          (c[7] = i))
        : (i = c[7])
      let L = i
      if (j.isPending || (!j.isError && !B && T)) {
        let e, t
        ;(c[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(k.DZ, { children: (0, a.jsx)(x.A, { ...F.D.classes }) })), (c[8] = e))
          : (e = c[8]),
          c[9] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, a.jsxs)(a.Fragment, {
                children: [e, (0, a.jsx)("p", { role: "status", children: (0, a.jsx)(x.A, { ...M.P.loading }) })],
              })),
              (c[9] = t))
            : (t = c[9]),
          (l = t))
      } else if (j.isError || B || null == U || v.some((e) => e.workspace_generation !== U)) {
        let e, t, s, r
        c[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(k.DZ, { children: (0, a.jsx)(x.A, { ...F.D.classes }) })), (c[10] = e))
          : (e = c[10])
        let i = 403 === ei(D ?? j.error) ? M.P.denied : M.P.unavailable
        ;(c[11] !== i
          ? ((t = (0, a.jsx)("p", { role: "alert", children: (0, a.jsx)(x.A, { ...i }) })), (c[11] = i), (c[12] = t))
          : (t = c[12]),
          c[13] !== j || c[14] !== z || c[15] !== B
            ? ((s = (0, a.jsx)("div", { children: (0, a.jsx)(eo, { onClick: () => void (B ? z() : j.refetch()) }) })),
              (c[13] = j),
              (c[14] = z),
              (c[15] = B),
              (c[16] = s))
            : (s = c[16]),
          c[17] !== t || c[18] !== s
            ? ((r = (0, a.jsxs)(a.Fragment, { children: [e, t, s] })), (c[17] = t), (c[18] = s), (c[19] = r))
            : (r = c[19]),
          (l = r))
      } else if ("/classes/new" === f) {
        let e
        ;(c[20] !== j ? ((e = () => j.refetch()), (c[20] = j), (c[21] = e)) : (e = c[21]),
          (l = (0, a.jsx)(en, { identity: m, generation: U, refresh: e })))
      } else if (null == w) {
        let e,
          t =
            S.length > 0 || !j.hasNextPage
              ? (0, a.jsx)(ea, {
                  courses: S.map((e) => ({
                    id: e.id,
                    title: e.title,
                    offeringCount: N.filter((t) => t.course_id === e.id).length,
                  })),
                })
              : (0, a.jsx)(k.DZ, { children: (0, a.jsx)(x.A, { ...F.D.classes }) })
        ;(c[22] !== L || c[23] !== t
          ? ((e = (0, a.jsxs)(a.Fragment, { children: [t, L] })), (c[22] = L), (c[23] = t), (c[24] = e))
          : (e = c[24]),
          (l = e))
      } else if (null == P || (null != _ && null == I)) {
        let e, t, s, r
        ;(c[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(k.DZ, { children: (0, a.jsx)(x.A, { ...F.D.classes }) })), (c[25] = e))
          : (e = c[25]),
          c[26] !== L
            ? ((t = L || (0, a.jsx)("p", { role: "status", children: (0, a.jsx)(x.A, { ...F.D.missing }) })),
              (c[26] = L),
              (c[27] = t))
            : (t = c[27]),
          c[28] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = (0, a.jsx)(k.t5, { to: "/classes/instructor", children: (0, a.jsx)(x.A, { ...F.D.classes }) })),
              (c[28] = s))
            : (s = c[28]),
          c[29] !== t
            ? ((r = (0, a.jsxs)(a.Fragment, { children: [e, t, s] })), (c[29] = t), (c[30] = r))
            : (r = c[30]),
          (l = r))
      } else if (_?.params["*"] === "new-offering") {
        let e, t
        ;(c[31] !== j ? ((e = () => j.refetch()), (c[31] = j), (c[32] = e)) : (e = c[32]),
          c[33] !== P || c[34] !== U || c[35] !== m || c[36] !== e
            ? ((t = (0, a.jsx)(en, { identity: m, generation: U, course: P, refresh: e })),
              (c[33] = P),
              (c[34] = U),
              (c[35] = m),
              (c[36] = e),
              (c[37] = t))
            : (t = c[37]),
          (l = t))
      } else if (null == I) {
        let e, t
        c[38] !== P
          ? ((e = (0, a.jsx)(k.DZ, { children: (0, a.jsx)("bdi", { children: P.title }) })), (c[38] = P), (c[39] = e))
          : (e = c[39])
        let s = j.hasNextPage
          ? L
          : (0, a.jsxs)(a.Fragment, {
              children: [
                (0, a.jsx)("p", { role: "status", children: (0, a.jsx)(x.A, { ...M.P.setup }) }),
                (0, a.jsx)(en, { identity: m, generation: U, course: P, first: !0, refresh: () => j.refetch() }),
              ],
            })
        ;(c[40] !== e || c[41] !== s
          ? ((t = (0, a.jsxs)(a.Fragment, { children: [e, s] })), (c[40] = e), (c[41] = s), (c[42] = t))
          : (t = c[42]),
          (l = t))
      } else {
        let e, t
        ;(c[43] !== j
          ? ((e = j.hasNextPage ? () => void j.fetchNextPage() : void 0), (c[43] = j), (c[44] = e))
          : (e = c[44]),
          c[45] !== h ||
          c[46] !== O ||
          c[47] !== j.isFetchingNextPage ||
          c[48] !== P ||
          c[49] !== I ||
          c[50] !== C ||
          c[51] !== b ||
          c[52] !== e
            ? ((t = (0, a.jsx)(
                Y,
                {
                  course: P,
                  offering: I,
                  offerings: C,
                  session: b,
                  base: O,
                  Source: h,
                  loadMore: e,
                  loadingMore: j.isFetchingNextPage,
                },
                I.id,
              )),
              (c[45] = h),
              (c[46] = O),
              (c[47] = j.isFetchingNextPage),
              (c[48] = P),
              (c[49] = I),
              (c[50] = C),
              (c[51] = b),
              (c[52] = e),
              (c[53] = t))
            : (t = c[53]),
          (l = t))
      }
      let Z = P?.title
      return (
        c[54] !== l || c[55] !== E || c[56] !== f || c[57] !== Z
          ? ((n = (0, a.jsx)(k.lr, { name: Z, backTo: E, children: l }, f)),
            (c[54] = l),
            (c[55] = E),
            (c[56] = f),
            (c[57] = Z),
            (c[58] = n))
          : (n = c[58]),
        n
      )
    }
    function en(e) {
      let t,
        s,
        i,
        o,
        l,
        c,
        d,
        u,
        h,
        m,
        g,
        p,
        v,
        w,
        _,
        A = (0, r.c)(50),
        { identity: N, generation: P, course: C, first: I, refresh: D } = e,
        B = void 0 !== I && I,
        z = (0, q.Zp)(),
        [T, E] = (0, f.useState)(""),
        O = (0, f.useRef)(null),
        [U, $] = (0, f.useState)(!1),
        G = (0, f.useRef)(!1),
        [R, L] = (0, f.useState)(null)
      A[0] !== C || A[1] !== B || A[2] !== P || A[3] !== N || A[4] !== z || A[5] !== D || A[6] !== T
        ? ((t = async function (e) {
            let t = B && null != C ? C.title : T.trim()
            if (!t || G.current) return
            ;((G.current = !0),
              $(!0),
              L(null),
              O.current?.title !== t && (O.current = { title: t, key: crypto.randomUUID() }))
            let s = { title: t, workspace_generation: P, operation_id: O.current.key }
            try {
              let t = await (async function (e, t, s, a) {
                  let r =
                      t ??
                      (await n.Request.safeRequest("post", "/classroom/workspaces/{workspace_id}/instructor/courses", {
                        parameters: { path: { workspace_id: e.accountId }, query: { account_id: e.accountId } },
                        requestBody: a,
                        ...(0, S.J)(e),
                      })),
                    i = `/classes/${r.id}`
                  try {
                    let o = await n.Request.safeRequest("post", "/classroom/workspaces/{workspace_id}/offerings", {
                      parameters: { query: { account_id: e.accountId }, path: { workspace_id: e.accountId } },
                      requestBody: { ...a, course_receipt: r.creation_receipt, first: s || null == t },
                      ...(0, S.J)(e),
                    })
                    i += `/offerings/${o.id}`
                  } catch (e) {
                    if (null != t) throw e
                  }
                  return i
                })(N, C, B, s),
                a = e.isConnected ? z(t) : void 0
              await Promise.all([D(), a])
            } catch (t) {
              e.isConnected && L(t)
            }
            ;((G.current = !1), e.isConnected && $(!1))
          }),
          (A[0] = C),
          (A[1] = B),
          (A[2] = P),
          (A[3] = N),
          (A[4] = z),
          (A[5] = D),
          (A[6] = T),
          (A[7] = t))
        : (t = A[7])
      let Z = t,
        K = null == C ? F.D.create : F.D.saveOffering
      ;(B && (K = M.P.first), U && (K = M.P.working))
      let V = M.P.saveError
      ;(409 === ei(R) && (V = M.P.stale),
        403 === ei(R) && (V = M.P.denied),
        A[8] !== Z
          ? ((s = (e) => {
              ;(e.preventDefault(), Z(e.currentTarget))
            }),
            (A[8] = Z),
            (A[9] = s))
          : (s = A[9]),
        A[10] !== C || A[11] !== B || A[12] !== T
          ? ((i =
              !B &&
              (0, a.jsxs)("div", {
                children: [
                  (0, a.jsx)("label", {
                    className: "mb-2 block font-medium",
                    htmlFor: "instructor-name",
                    children: (0, a.jsx)(x.A, { ...(null == C ? F.D.className : F.D.offeringName) }),
                  }),
                  (0, a.jsx)("input", {
                    id: "instructor-name",
                    name: "name",
                    required: !0,
                    maxLength: 128,
                    dir: "auto",
                    className: k.N_,
                    value: T,
                    onChange: (e) => E(e.target.value),
                  }),
                ],
              })),
            (A[10] = C),
            (A[11] = B),
            (A[12] = T),
            (A[13] = i))
          : (i = A[13]),
        A[14] !== R || A[15] !== V
          ? ((o = null != R && (0, a.jsx)("p", { role: "alert", children: (0, a.jsx)(x.A, { ...V }) })),
            (A[14] = R),
            (A[15] = V),
            (A[16] = o))
          : (o = A[16]),
        A[17] !== B || A[18] !== U || A[19] !== T
          ? ((l = U || (!B && !T.trim())), (A[17] = B), (A[18] = U), (A[19] = T), (A[20] = l))
          : (l = A[20]),
        A[21] !== K ? ((c = (0, a.jsx)(x.A, { ...K })), (A[21] = K), (A[22] = c)) : (c = A[22]),
        A[23] !== l || A[24] !== c
          ? ((d = (0, a.jsx)(y.$, {
              type: "submit",
              color: "primary",
              size: "formAction",
              radius: "full",
              disabled: l,
              children: c,
            })),
            (A[23] = l),
            (A[24] = c),
            (A[25] = d))
          : (d = A[25]),
        A[26] !== C || A[27] !== B
          ? ((u =
              !B &&
              (0, a.jsx)(k.t5, {
                to: null == C ? "/classes/instructor" : `/classes/${C.id}`,
                children: (0, a.jsx)(x.A, { ...F.D.cancel }),
              })),
            (A[26] = C),
            (A[27] = B),
            (A[28] = u))
          : (u = A[28]),
        A[29] !== d || A[30] !== u
          ? ((h = (0, a.jsxs)("div", { className: "flex flex-wrap gap-3", children: [d, u] })),
            (A[29] = d),
            (A[30] = u),
            (A[31] = h))
          : (h = A[31]),
        A[32] !== U || A[33] !== h || A[34] !== s || A[35] !== i || A[36] !== o
          ? ((m = (0, a.jsxs)("form", {
              className: "flex max-w-xl flex-col gap-4",
              "aria-busy": U,
              onSubmit: s,
              children: [i, o, h],
            })),
            (A[32] = U),
            (A[33] = h),
            (A[34] = s),
            (A[35] = i),
            (A[36] = o),
            (A[37] = m))
          : (m = A[37]))
      let Q = m
      if (B) return Q
      ;(A[38] !== C || A[39] !== z
        ? ((g = (e) => {
            e || z(null == C ? "/classes/instructor" : `/classes/${C.id}`)
          }),
          (A[38] = C),
          (A[39] = z),
          (A[40] = g))
        : (g = A[40]),
        A[41] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = { "aria-describedby": void 0 }), (A[41] = p))
          : (p = A[41]))
      let W = null == C ? F.D.createClass : F.D.newOffering
      return (
        A[42] !== W
          ? ((v = (0, a.jsx)(j.c7, { title: (0, a.jsx)(b.L3, { children: (0, a.jsx)(x.A, { ...W }) }) })),
            (A[42] = W),
            (A[43] = v))
          : (v = A[43]),
        A[44] !== Q || A[45] !== v
          ? ((w = (0, a.jsx)(j.R4, { children: (0, a.jsxs)(j.OO, { children: [v, Q] }) })),
            (A[44] = Q),
            (A[45] = v),
            (A[46] = w))
          : (w = A[46]),
        A[47] !== g || A[48] !== w
          ? ((_ = (0, a.jsx)(b.lG, {
              open: !0,
              onOpenChange: g,
              variant: "chatgpt",
              size: "xwide",
              contentProps: p,
              children: w,
            })),
            (A[47] = g),
            (A[48] = w),
            (A[49] = _))
          : (_ = A[49]),
        _
      )
    }
    function ec(e) {
      let t,
        s = (0, r.c)(3),
        { accountId: i, userId: o } = e
      return (
        s[0] !== i || s[1] !== o
          ? ((t = (0, a.jsx)(el, { accountId: i, userId: o, Source: eh })), (s[0] = i), (s[1] = o), (s[2] = t))
          : (t = s[2]),
        t
      )
    }
    function ed(e) {
      let t,
        s = (0, r.c)(3),
        { identity: i, offeringId: o } = e
      return (
        s[0] !== i || s[1] !== o
          ? ((t = (0, a.jsx)(P, { identity: i, offeringId: o, Source: eh })), (s[0] = i), (s[1] = o), (s[2] = t))
          : (t = s[2]),
        t
      )
    }
    let eu = (0, o.N3)(m.u, ({ accountId: e, userId: t, term: s }) => ({
      queryKey: ["classroom-attachable-pages", e, t, s],
      enabled: null != e && null != t,
      initialPageParam: null,
      getNextPageParam: (e) => e.next_cursor ?? void 0,
      queryFn: ({ pageParam: a, signal: r }) => {
        if (!e || !t) throw Error("A signed-in Pages workspace is required")
        return n.Request.safeGet("/pages", {
          expectedIdentity: { accountId: e, userId: t },
          additionalHeaders: { "ChatGPT-Account-ID": e },
          parameters: { query: { surface: "library", query: s || void 0, cursor: a ?? void 0, limit: 35 } },
          signal: r,
          cache: "no-store",
        })
      },
      gcTime: 0,
      retry: !1,
    }))
    function eh(e) {
      let t,
        s,
        n,
        m,
        f,
        x,
        g,
        p,
        y,
        b = (0, r.c)(49),
        { children: j, query: v } = e,
        w = void 0 === v ? "" : v,
        _ = (0, i.jE)(),
        A = (0, o.Ul)(l.chatGptAuthenticatedAccountId$),
        S = (0, o.Ul)(c.DO),
        k = (0, o.Ul)(d.pagesEnabled$),
        M = null != A && A === S && k,
        F = (0, o.Ul)(!!M && u.Sc),
        N = M && !0 !== F
      b[0] !== N ? ((t = { enabled: N }), (b[0] = N), (b[1] = t)) : (t = b[1])
      let { isLoading: P, isError: C, refetch: I } = (0, o.Ul)(u.Zp, t),
        D = M && !0 === F,
        B = (0, o.Ul)(l.o8)
      ;(b[2] !== w ? ((s = w.trim()), (b[2] = w), (b[3] = s)) : (s = b[3]),
        b[4] !== A || b[5] !== s || b[6] !== B
          ? ((n = { accountId: A, userId: B, term: s }), (b[4] = A), (b[5] = s), (b[6] = B), (b[7] = n))
          : (n = b[7]),
        b[8] !== D ? ((m = { enabled: D }), (b[8] = D), (b[9] = m)) : (m = b[9]))
      let z = (0, o._U)(eu, n, m)
      b[10] !== D ? ((f = { enabled: D }), (b[10] = D), (b[11] = f)) : (f = b[11])
      let { data: T, isLoading: E, isError: q, refetch: O } = (0, o.Ul)(h.spacesQuery$, f)
      if (M && !0 !== F && C) {
        let e, t
        if (b[12] !== j || b[13] !== I) {
          let t
          ;(b[15] !== I ? ((t = () => void I()), (b[15] = I), (b[16] = t)) : (t = b[16]),
            (e = j({ status: "error", spaces: [], retry: t })),
            (b[12] = j),
            (b[13] = I),
            (b[14] = e))
        } else e = b[14]
        return (
          b[17] !== e ? ((t = (0, a.jsx)(a.Fragment, { children: e })), (b[17] = e), (b[18] = t)) : (t = b[18]),
          t
        )
      }
      if (!D) {
        let e,
          t,
          s = M && P ? "loading" : "ready"
        return (
          b[19] !== j || b[20] !== s
            ? ((e = j({ status: s, spaces: [] })), (b[19] = j), (b[20] = s), (b[21] = e))
            : (e = b[21]),
          b[22] !== e ? ((t = (0, a.jsx)(a.Fragment, { children: e })), (b[22] = e), (b[23] = t)) : (t = b[23]),
          t
        )
      }
      let U = z.isError && !z.isFetchNextPageError
      b[24] !== q || b[25] !== z || b[26] !== U || b[27] !== O
        ? ((x =
            q || U
              ? () => {
                  ;(q && O(), U && z.refetch())
                }
              : void 0),
          (b[24] = q),
          (b[25] = z),
          (b[26] = U),
          (b[27] = O),
          (b[28] = x))
        : (x = b[28])
      let $ = x,
        G = E || z.isLoading ? "loading" : "ready"
      if (
        (b[29] !== T?.items ? ((g = T?.items ?? []), (b[29] = T?.items), (b[30] = g)) : (g = b[30]),
        b[31] !== A ||
          b[32] !== j ||
          b[33] !== G ||
          b[34] !== z ||
          b[35] !== w ||
          b[36] !== _ ||
          b[37] !== $ ||
          b[38] !== g ||
          b[39] !== B)
      ) {
        let e,
          t,
          s,
          a = g.filter(eb),
          r = new Set(a.map(ey)),
          i = (e) =>
            "page" === e.document_type &&
            "tutor" !== e.namespace &&
            !e.deleted_at &&
            e.owner_workspace_id === A &&
            !r.has(e.page_id),
          o = new Map(a.map(ep))
        if (w.trim())
          for (let [, e] of _.getQueriesData({ queryKey: ["classroom-attachable-pages", A, B] }))
            for (let t of e?.pages.flatMap(eg) ?? []) i(t) && o.set(t.page_id, t.title || t.page_id)
        ;(b[41] !== w
          ? ((e = (e) => e.name.toLocaleLowerCase().includes(w.trim().toLocaleLowerCase())), (b[41] = w), (b[42] = e))
          : (e = b[42]),
          b[43] !== z.data?.pages ? ((t = z.data?.pages ?? []), (b[43] = z.data?.pages), (b[44] = t)) : (t = b[44]),
          b[45] !== z
            ? ((s = z.hasNextPage && !z.isFetchingNextPage ? () => void z.fetchNextPage() : void 0),
              (b[45] = z),
              (b[46] = s))
            : (s = b[46]),
          (p = j({
            status: null != $ ? "error" : G,
            retry: $,
            spaces: [...a.filter(e).map(ex), ...t.flatMap(ef).filter(i).map(em)],
            titles: o,
            loadMoreFailed: z.isFetchNextPageError,
            loadMore: s,
          })),
          (b[31] = A),
          (b[32] = j),
          (b[33] = G),
          (b[34] = z),
          (b[35] = w),
          (b[36] = _),
          (b[37] = $),
          (b[38] = g),
          (b[39] = B),
          (b[40] = p))
      } else p = b[40]
      return (b[47] !== p ? ((y = (0, a.jsx)(a.Fragment, { children: p })), (b[47] = p), (b[48] = y)) : (y = b[48]), y)
    }
    function em(e) {
      return { rootPageId: e.page_id, title: e.title || e.page_id }
    }
    function ef(e) {
      return e.items
    }
    function ex(e) {
      return { rootPageId: e.root_page_id, title: e.name.trim() || e.id }
    }
    function eg(e) {
      return e.items
    }
    function ep(e) {
      return [e.root_page_id, e.name]
    }
    function ey(e) {
      return e.root_page_id
    }
    function eb(e) {
      return null == e.deleted_at
    }
  },
  px6t(e, t, s) {
    s.d(t, { OfferingTutors: () => E })
    var a = s("alUj"),
      r = s("niyd"),
      i = s("qShj"),
      o = s("Ev29"),
      l = s("xvF4")
    let n = (0, l.a)({
        name: "multicolor-chat-bubble-on-chat-bubble-dark-32",
        canvas: {
          width: 32,
          height: 32,
          viewBox: "0 0 32 32",
          frame: { x: 0, y: 0, width: 32, height: 32 },
          inkBounds: { x: 1.933594, y: 3.599609, width: 28.066147, height: 24.800293 },
          visualBounds: { x: 1.933594, y: 3.599609, width: 28.066147, height: 24.800293 },
        },
        paint: {
          kind: "multicolor",
          layers: [
            {
              role: "fixed",
              color: "#A25BFF",
              bounds: { x: 11.316406, y: 3.599609, width: 18.683334, height: 17.733398 },
              wideGamut: "color(display-p3 0.6353 0.3569 1.0000)",
            },
            {
              role: "fixed",
              color: "#BD8BFF",
              bounds: { x: 1.933594, y: 10.666504, width: 18.683334, height: 17.733398 },
              wideGamut: "color(display-p3 0.7412 0.5451 1.0000)",
            },
          ],
        },
        optical: {
          shape: "non-circular",
          bounds: { x: 1.933594, y: 3.599609, width: 28.066147, height: 24.800293 },
          center: { x: 15.966668, y: 15.999756 },
          insets: { top: 3.599609, right: 2.000259, bottom: 3.600098, left: 1.933594 },
          anchors: { frame: { x: 16, y: 16 }, ink: { x: 15.966668, y: 15.999756 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M20.66667 21.33333c-1.71667 0-3.28334-0.38333-4.71667-1.16666-1.41667-0.78334-2.55-1.86667-3.38333-3.21667-0.83334-1.35-1.25-2.85-1.25-4.48333 0-1.63334 0.41666-3.13334 1.25-4.48334 0.83333-1.35 1.96666-2.41666 3.38333-3.2 1.43333-0.78333 3-1.18333 4.71667-1.18333 1.71666 0 3.28333 0.4 4.7 1.18333 1.43333 0.78334 2.56666 1.85 3.38333 3.2 0.83333 1.35 1.25 2.85 1.25 4.48334 0 1.65-0.45 3.2-1.33333 4.61666l0.6 2.4c0.06666 0.28334 0.05 0.55-0.03334 0.81667-0.08333 0.26667-0.26666 0.48333-0.51666 0.63333-0.25 0.15-0.56667 0.18334-0.98334 0.13334l-3.23333-0.48334c-1.18333 0.5-2.46667 0.75-3.83333 0.75z" fill="#A25BFF"/> <path d="M11.26667 28.4c-1.36667 0-2.65-0.25-3.83334-0.75l-3.23333 0.48333c-0.41667 0.05-0.75 0.01667-1-0.13333-0.25-0.15-0.41667-0.36667-0.5-0.63333-0.08333-0.26667-0.1-0.53334-0.03333-0.81667l0.6-2.4c-0.88334-1.41667-1.33334-2.96667-1.33334-4.61667 0-1.63333 0.41667-3.13333 1.23334-4.48333 0.83333-1.35 1.96666-2.41667 3.38333-3.2 1.43333-0.78333 3-1.18333 4.71667-1.18333 1.71666 0 3.28333 0.4 4.7 1.18333 1.43333 0.78333 2.56666 1.85 3.4 3.2 0.83333 1.35 1.25 2.85 1.25 4.48333 0 1.63334-0.41667 3.13334-1.25 4.48334-0.83334 1.35-1.96667 2.43333-3.4 3.21666-1.41667 0.78334-2.98334 1.16667-4.7 1.16667z" fill="#BD8BFF"/>',
        ],
      }),
      c = (0, l.a)({
        name: "multicolor-chat-bubble-on-chat-bubble-light-32",
        canvas: {
          width: 32,
          height: 32,
          viewBox: "0 0 32 32",
          frame: { x: 0, y: 0, width: 32, height: 32 },
          inkBounds: { x: 1.933266, y: 3.599609, width: 28.066734, height: 24.800293 },
          visualBounds: { x: 1.933266, y: 3.599609, width: 28.066734, height: 24.800293 },
        },
        paint: {
          kind: "multicolor",
          layers: [
            {
              role: "fixed",
              color: "#A25BFF",
              bounds: { x: 11.316734, y: 3.599609, width: 18.683266, height: 17.733398 },
              wideGamut: "color(display-p3 0.6353 0.3569 1.0000)",
            },
            {
              role: "fixed",
              color: "#CC9CFE",
              bounds: { x: 1.933266, y: 10.666504, width: 18.683403, height: 17.733398 },
              wideGamut: "color(display-p3 0.8000 0.6118 0.9961)",
            },
          ],
        },
        optical: {
          shape: "non-circular",
          bounds: { x: 1.933266, y: 3.599609, width: 28.066734, height: 24.800293 },
          center: { x: 15.966633, y: 15.999756 },
          insets: { top: 3.599609, right: 2, bottom: 3.600098, left: 1.933266 },
          anchors: { frame: { x: 16, y: 16 }, ink: { x: 15.966633, y: 15.999756 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M20.66667 21.33333c-1.71667 0-3.28334-0.38333-4.71667-1.16666-1.41667-0.78334-2.55-1.86667-3.38333-3.21667-0.83334-1.35-1.25-2.85-1.25-4.48333 0-1.63334 0.41666-3.13334 1.25-4.48334 0.83333-1.35 1.96666-2.41666 3.38333-3.2 1.43333-0.78333 3-1.18333 4.71667-1.18333 1.71666 0 3.28333 0.4 4.7 1.18333 1.43333 0.78334 2.56666 1.85 3.38333 3.2 0.83333 1.35 1.25 2.85 1.25 4.48334 0 1.65-0.45 3.2-1.33333 4.61666l0.6 2.4c0.06666 0.28334 0.05 0.55-0.03334 0.81667-0.08333 0.26667-0.26666 0.48333-0.51666 0.63333-0.25 0.15-0.56667 0.18334-0.98334 0.13334l-3.23333-0.48334c-1.18333 0.5-2.46667 0.75-3.83333 0.75z" fill="#A25BFF"/> <path d="M11.26667 28.4c-1.36667 0-2.65-0.25-3.83334-0.75l-3.23333 0.48333c-0.41667 0.05-0.75 0.01667-1-0.13333-0.25-0.15-0.41667-0.36667-0.5-0.63333-0.08333-0.26667-0.1-0.53334-0.03333-0.81667l0.6-2.4c-0.88334-1.41667-1.33334-2.96667-1.33334-4.61667 0-1.63333 0.41667-3.13333 1.23334-4.48333 0.83333-1.35 1.96666-2.41667 3.38333-3.2 1.43333-0.78333 3-1.18333 4.71667-1.18333 1.71666 0 3.28333 0.4 4.7 1.18333 1.43333 0.78333 2.56666 1.85 3.4 3.2 0.83333 1.35 1.25 2.85 1.25 4.48333 0 1.63334-0.41667 3.13334-1.25 4.48334-0.83334 1.35-1.96667 2.43333-3.4 3.21666-1.41667 0.78334-2.98334 1.16667-4.7 1.16667z" fill="#CC9CFE"/>',
        ],
      }),
      d = (0, l.a)({
        name: "multicolor-wavelength-dark-32",
        canvas: {
          width: 32,
          height: 32,
          viewBox: "0 0 32 32",
          frame: { x: 0, y: 0, width: 32, height: 32 },
          inkBounds: { x: 4, y: 4.237793, width: 24, height: 24 },
          visualBounds: { x: 4, y: 4.237793, width: 24, height: 24 },
        },
        paint: {
          kind: "multicolor",
          layers: [
            {
              role: "fixed",
              color: "#173C94",
              bounds: { x: 25.333328, y: 12.237793, width: 2.666672, height: 8 },
              wideGamut: "color(display-p3 0.0913 0.2336 0.5792)",
            },
            {
              role: "fixed",
              color: "#2A5CDA",
              bounds: { x: 20, y: 6.904297, width: 2.666672, height: 18.666504 },
              wideGamut: "color(display-p3 0.1647 0.3608 0.8549)",
            },
            {
              role: "fixed",
              color: "#3566F0",
              bounds: { x: 14.666664, y: 9.570801, width: 2.666664, height: 13.333496 },
              wideGamut: "color(display-p3 0.2078 0.4000 0.9412)",
            },
            {
              role: "fixed",
              color: "#6491F4",
              bounds: { x: 9.333336, y: 4.237793, width: 2.666664, height: 24 },
              wideGamut: "color(display-p3 0.3922 0.5686 0.9569)",
            },
            {
              role: "fixed",
              color: "#84A6F7",
              bounds: { x: 4, y: 12.237793, width: 2.666664, height: 8 },
              wideGamut: "color(display-p3 0.5176 0.6510 0.9686)",
            },
          ],
        },
        optical: {
          shape: "non-circular",
          bounds: { x: 4, y: 4.237793, width: 24, height: 24 },
          center: { x: 16, y: 16.237793 },
          insets: { top: 4.237793, right: 4, bottom: 3.762207, left: 4 },
          anchors: { frame: { x: 16, y: 16 }, ink: { x: 16, y: 16.237793 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M26.66667 12.23333c0.73333 0 1.33333 0.6 1.33333 1.33334v5.33333c0 0.73333-0.6 1.33333-1.33333 1.33333-0.73334 0-1.33334-0.6-1.33334-1.33333v-5.33333c0-0.73334 0.6-1.33334 1.33334-1.33334z" fill="#173C94"/> <path d="M21.33333 6.9c0.73334 0 1.33334 0.6 1.33334 1.33333v16c0 0.73334-0.6 1.33334-1.33334 1.33334-0.73333 0-1.33333-0.6-1.33333-1.33334v-16c0-0.73333 0.6-1.33333 1.33333-1.33333z" fill="#2A5CDA"/> <path d="M16 9.56667c0.73333 0 1.33333 0.6 1.33333 1.33333v10.66667c0 0.73333-0.6 1.33333-1.33333 1.33333-0.73333 0-1.33333-0.6-1.33333-1.33333v-10.66667c0-0.73333 0.6-1.33333 1.33333-1.33333z" fill="#3566F0"/> <path d="M10.66667 4.23333c0.73333 0 1.33333 0.6 1.33333 1.33334v21.33333c0 0.73333-0.6 1.33333-1.33333 1.33333-0.73334 0-1.33334-0.6-1.33334-1.33333v-21.33333c0-0.73334 0.6-1.33334 1.33334-1.33334z" fill="#6491F4"/> <path d="M5.33333 12.23333c0.73334 0 1.33334 0.6 1.33334 1.33334v5.33333c0 0.73333-0.6 1.33333-1.33334 1.33333-0.73333 0-1.33333-0.6-1.33333-1.33333v-5.33333c0-0.73334 0.6-1.33334 1.33333-1.33334z" fill="#84A6F7"/>',
        ],
      }),
      u = (0, l.a)({
        name: "multicolor-wavelength-light-32",
        canvas: {
          width: 32,
          height: 32,
          viewBox: "0 0 32 32",
          frame: { x: 0, y: 0, width: 32, height: 32 },
          inkBounds: { x: 4, y: 4.237793, width: 24, height: 24 },
          visualBounds: { x: 4, y: 4.237793, width: 24, height: 24 },
        },
        paint: {
          kind: "multicolor",
          layers: [
            {
              role: "fixed",
              color: "#0B235D",
              bounds: { x: 25.333328, y: 12.237793, width: 2.666672, height: 8 },
              wideGamut: "color(display-p3 0.0431 0.1373 0.3647)",
            },
            {
              role: "fixed",
              color: "#234FC9",
              bounds: { x: 20, y: 6.904297, width: 2.666672, height: 18.666504 },
              wideGamut: "color(display-p3 0.1373 0.3098 0.7882)",
            },
            {
              role: "fixed",
              color: "#3566F0",
              bounds: { x: 14.666664, y: 9.570801, width: 2.666664, height: 13.333496 },
              wideGamut: "color(display-p3 0.2078 0.4000 0.9412)",
            },
            {
              role: "fixed",
              color: "#8295F5",
              bounds: { x: 9.333336, y: 4.237793, width: 2.666664, height: 24 },
              wideGamut: "color(display-p3 0.5098 0.5843 0.9608)",
            },
            {
              role: "fixed",
              color: "#A4B6F9",
              bounds: { x: 4, y: 12.237793, width: 2.666664, height: 8 },
              wideGamut: "color(display-p3 0.6431 0.7137 0.9765)",
            },
          ],
        },
        optical: {
          shape: "non-circular",
          bounds: { x: 4, y: 4.237793, width: 24, height: 24 },
          center: { x: 16, y: 16.237793 },
          insets: { top: 4.237793, right: 4, bottom: 3.762207, left: 4 },
          anchors: { frame: { x: 16, y: 16 }, ink: { x: 16, y: 16.237793 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M26.66667 12.23333c0.73333 0 1.33333 0.6 1.33333 1.33334v5.33333c0 0.73333-0.6 1.33333-1.33333 1.33333-0.73334 0-1.33334-0.6-1.33334-1.33333v-5.33333c0-0.73334 0.6-1.33334 1.33334-1.33334z" fill="#0B235D"/> <path d="M21.33333 6.9c0.73334 0 1.33334 0.6 1.33334 1.33333v16c0 0.73334-0.6 1.33334-1.33334 1.33334-0.73333 0-1.33333-0.6-1.33333-1.33334v-16c0-0.73333 0.6-1.33333 1.33333-1.33333z" fill="#234FC9"/> <path d="M16 9.56667c0.73333 0 1.33333 0.6 1.33333 1.33333v10.66667c0 0.73333-0.6 1.33333-1.33333 1.33333-0.73333 0-1.33333-0.6-1.33333-1.33333v-10.66667c0-0.73333 0.6-1.33333 1.33333-1.33333z" fill="#3566F0"/> <path d="M10.66667 4.23333c0.73333 0 1.33333 0.6 1.33333 1.33334v21.33333c0 0.73333-0.6 1.33333-1.33333 1.33333-0.73334 0-1.33334-0.6-1.33334-1.33333v-21.33333c0-0.73334 0.6-1.33334 1.33334-1.33334z" fill="#8295F5"/> <path d="M5.33333 12.23333c0.73334 0 1.33334 0.6 1.33334 1.33334v5.33333c0 0.73333-0.6 1.33333-1.33334 1.33333-0.73333 0-1.33333-0.6-1.33333-1.33333v-5.33333c0-0.73334 0.6-1.33334 1.33333-1.33334z" fill="#A4B6F9"/>',
        ],
      })
    var h = s("fo2r"),
      m = s("AApV"),
      f = s("VsZQ"),
      x = s("Uokk"),
      g = s("TjgH"),
      p = s("ygO2"),
      y = s("FkTw"),
      b = s("HOLv"),
      j = s("okCa"),
      v = s("eShZ"),
      w = s("naqL"),
      _ = s("MGB1"),
      A = s("wdsN"),
      S = s("FCy8"),
      k = s("soGC"),
      M = s("To5n"),
      F = s("MrQ5"),
      N = s("bVeK"),
      P = s("m2t2"),
      C = s("OWtl"),
      I = s("mKXP"),
      D = s("Ww07")
    function B({ session: e, pageId: t, title: s, backTo: a, offeringId: r, contentSetId: i, courseName: o }, l) {
      return {
        to: `/classes/tutors/${encodeURIComponent(t)}/author`,
        state: {
          classroomReturnTo: a,
          classroomOfferingId: r,
          classroomContentSetId: i,
          classroomCourseName: o,
          classroomTutorHint: (0, D.mf)(e, t, s),
          classroomStudioView: l,
        },
      }
    }
    function z(e) {
      let t,
        s,
        i,
        o,
        l = (0, r.c)(9),
        n = (0, f.A)()
      return (
        l[0] !== e ? ((t = B(e, "author")), (l[0] = e), (l[1] = t)) : (t = l[1]),
        l[2] !== n || l[3] !== e.title
          ? ((s = n.formatMessage(
              { id: "classroom.studio.editNamed", defaultMessage: "Edit tool {title}" },
              { title: e.title },
            )),
            (l[2] = n),
            (l[3] = e.title),
            (l[4] = s))
          : (s = l[4]),
        l[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, a.jsx)(x.A, { id: "classroom.studio.editTool", defaultMessage: "Edit tool" })), (l[5] = i))
          : (i = l[5]),
        l[6] !== t || l[7] !== s
          ? ((o = (0, a.jsx)(p.z, {
              color: "outlineSurface",
              radius: "full",
              size: "dialog",
              ...t,
              "aria-label": s,
              onFocus: D.z4,
              onPointerEnter: D.z4,
              children: i,
            })),
            (l[6] = t),
            (l[7] = s),
            (l[8] = o))
          : (o = l[8]),
        o
      )
    }
    function T(e) {
      let t,
        s,
        i,
        o,
        l,
        n,
        c,
        d,
        u,
        m,
        g,
        y,
        b = (0, r.c)(27),
        { canAssign: j, ...v } = e,
        w = (0, h.gh)(C.u),
        _ = (0, f.A)(),
        A = (0, M.Zp)(),
        S = function (e) {
          let { to: t, state: s } = B(v, e)
          A(t, { state: s })
        },
        D = F.Ab,
        z = p.$,
        T = _.formatMessage(
          { id: "classroom.studio.toolOptions", defaultMessage: "Options for {title}" },
          { title: v.title },
        )
      return (
        b[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, a.jsx)(N.e4G, {})), (b[0] = t)) : (t = b[0]),
        b[1] !== z || b[2] !== T
          ? ((s = (0, a.jsx)(z, {
              uniform: !0,
              size: "catalogAction",
              color: "ghostActive",
              "aria-label": T,
              children: t,
            })),
            (b[1] = z),
            (b[2] = T),
            (b[3] = s))
          : (s = b[3]),
        b[4] !== S ? ((i = () => S("preview")), (b[4] = S), (b[5] = i)) : (i = b[5]),
        b[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, a.jsx)(N.X9D, {})), (o = (0, a.jsx)(x.A, { ...I.l.preview })), (b[6] = o), (b[7] = l))
          : ((o = b[6]), (l = b[7])),
        b[8] !== i
          ? ((n = (0, a.jsxs)(F.ms.Item, { onSelect: i, children: [l, o] })), (b[8] = i), (b[9] = n))
          : (n = b[9]),
        b[10] !== j || b[11] !== S
          ? ((c =
              j &&
              (0, a.jsxs)(F.ms.Item, {
                onSelect: () => S("share"),
                children: [(0, a.jsx)(N.T7p, {}), (0, a.jsx)(x.A, { ...I.l.share })],
              })),
            (b[10] = j),
            (b[11] = S),
            (b[12] = c))
          : (c = b[12]),
        b[13] !== A || b[14] !== w || b[15] !== v.pageId
          ? ((d = () => void (0, P.J1)(w, v.pageId, { navigate: A, to: `/space/${encodeURIComponent(v.pageId)}` })),
            (b[13] = A),
            (b[14] = w),
            (b[15] = v.pageId),
            (b[16] = d))
          : (d = b[16]),
        b[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, a.jsx)(N.Npl, {})), (m = (0, a.jsx)(x.A, { ...k.D.openSpaces })), (b[17] = u), (b[18] = m))
          : ((u = b[17]), (m = b[18])),
        b[19] !== d
          ? ((g = (0, a.jsxs)(F.ms.Item, { onSelect: d, children: [u, m] })), (b[19] = d), (b[20] = g))
          : (g = b[20]),
        b[21] !== D || b[22] !== n || b[23] !== c || b[24] !== g || b[25] !== s
          ? ((y = (0, a.jsxs)(D, { align: "end", triggerButton: s, children: [n, c, g] })),
            (b[21] = D),
            (b[22] = n),
            (b[23] = c),
            (b[24] = g),
            (b[25] = s),
            (b[26] = y))
          : (y = b[26]),
        y
      )
    }
    function E(e) {
      let t,
        s,
        i,
        o,
        l,
        n,
        c,
        d,
        u,
        b = (0, r.c)(35),
        { session: M, offeringId: F, backTo: N, courseName: P, ownerPending: C, collection: I, searchable: D } = e,
        B = void 0 !== C && C,
        E = void 0 === I ? "all" : I,
        $ = void 0 !== D && D,
        G = (0, f.A)()
      b[0] !== F || b[1] !== M ? ((t = { ...M, offeringId: F }), (b[0] = F), (b[1] = M), (b[2] = t)) : (t = b[2])
      let R = (0, h._U)(A.SX, t)
      b[3] !== B || b[4] !== R.error
        ? ((s = B && v.FetchError.hasStatus(R.error, 403)), (b[3] = B), (b[4] = R.error), (b[5] = s))
        : (s = b[5])
      let L = s,
        V = (0, m.useId)(),
        [Q, W] = (0, m.useState)(""),
        H = $ ? Q.trim().toLocaleLowerCase() : "",
        J = R.data?.pages.flatMap(Z) ?? [],
        X = J.flatMap(U),
        Y = (0, h._U)(A.AN, { ...M, pageIds: [...new Set(X.filter(O).map(q))].toSorted() })
      ;(b[6] !== E
        ? ((i = (e) => "all" === E || ("yours" === E ? e.draft : e.assigned)), (b[6] = E), (b[7] = i))
        : (i = b[7]),
        b[8] !== G || b[9] !== Y
          ? ((o = (e) => ({
              ...e,
              title:
                (e.draft && (Y.data?.[e.pageId] ?? e.draft.title)) ||
                e.assigned?.title ||
                G.formatMessage(k.D.untitled),
            })),
            (b[8] = G),
            (b[9] = Y),
            (b[10] = o))
          : (o = b[10]))
      let ee = X.filter(i)
          .map(o)
          .filter((e) => e.title.toLocaleLowerCase().includes(H) || e.assigned?.title?.toLocaleLowerCase().includes(H)),
        et =
          $ &&
          (X.length > 0 || Q.length > 0) &&
          (0, a.jsx)(j.s, {
            id: V,
            label: G.formatMessage(k.D.searchTitles),
            placeholder: G.formatMessage(k.D.searchTitles),
            variant: "catalog",
            searchQuery: Q,
            onSearchQueryChange: W,
          })
      b[11] !== R.isPending
        ? ((l = R.isPending && (0, a.jsx)(_.Dx, { label: (0, a.jsx)(x.A, { ...k.D.loading }) })),
          (b[11] = R.isPending),
          (b[12] = l))
        : (l = b[12])
      let es =
        ee.length > 0 &&
        (0, a.jsx)(_.lb, {
          children: ee.map((e) => {
            let { title: t, pageId: s, setId: r, setNumber: i, assigned: o, draft: l } = e,
              n = { session: M, pageId: s, title: t, offeringId: F, contentSetId: r, backTo: N, courseName: P }
            return (0, a.jsx)(
              _.Np,
              {
                title: t,
                badge: (0, a.jsx)(g.E, {
                  variant: o ? "success" : "outlinePill",
                  children: o ? (0, a.jsx)(x.A, { ...w.u.assigned }) : (0, a.jsx)(x.A, { ...w.u.instructorsOnly }),
                }),
                menu: (0, a.jsx)(T, { ...n, canAssign: !!l }),
                detail:
                  (J.length > 1 || (o?.title && o.title !== t)) &&
                  (0, a.jsxs)(a.Fragment, {
                    children: [
                      J.length > 1 &&
                        (0, a.jsx)("span", {
                          className: "block",
                          children: (0, a.jsx)(x.A, { ...k.D.setIndex, values: { n: i } }),
                        }),
                      o?.title &&
                        o.title !== t &&
                        (0, a.jsx)(x.A, {
                          id: "classroom.home.assignedTitle",
                          defaultMessage: "Students see \u201C{title}\u201D",
                          values: { title: (0, a.jsx)("bdi", { children: o.title }) },
                        }),
                    ],
                  }),
                action: (0, a.jsx)(z, { ...n }),
              },
              JSON.stringify([r, s]),
            )
          }),
        })
      return (
        b[13] !== N ||
        b[14] !== X ||
        b[15] !== P ||
        b[16] !== F ||
        b[17] !== B ||
        b[18] !== R.hasNextPage ||
        b[19] !== R.isSuccess ||
        b[20] !== M ||
        b[21] !== ee
          ? ((n =
              R.isSuccess &&
              !R.hasNextPage &&
              !ee.length &&
              (0 === X.length
                ? (0, a.jsx)(y.i, {
                    className: "min-h-82",
                    width: "wide",
                    icon: (0, a.jsx)(K, {}),
                    title: (0, a.jsx)("h2", {
                      className: "text-base font-semibold",
                      children: (0, a.jsx)(x.A, {
                        id: "classroom.home.firstTool",
                        defaultMessage: "Create your first tool",
                      }),
                    }),
                    description: (0, a.jsx)("p", {
                      className: "mx-auto max-w-88",
                      children: (0, a.jsx)(x.A, {
                        id: "classroom.home.firstToolDescription",
                        defaultMessage:
                          "Build a tutor or learning activity to help students practice and explore course concepts.",
                      }),
                    }),
                    actions: (0, a.jsx)(S.CreateTutorButton, {
                      session: M,
                      offeringId: F,
                      backTo: N,
                      courseName: P,
                      disabled: B,
                    }),
                  })
                : (0, a.jsx)(y.i, {
                    title: (0, a.jsx)(x.A, { id: "classroom.home.noMatches", defaultMessage: "No matching tools" }),
                  }))),
            (b[13] = N),
            (b[14] = X),
            (b[15] = P),
            (b[16] = F),
            (b[17] = B),
            (b[18] = R.hasNextPage),
            (b[19] = R.isSuccess),
            (b[20] = M),
            (b[21] = ee),
            (b[22] = n))
          : (n = b[22]),
        b[23] !== L || b[24] !== R
          ? ((c =
              R.isError &&
              (0, a.jsxs)("div", {
                className: "flex flex-wrap items-center gap-3",
                role: L ? "status" : "alert",
                children: [
                  (0, a.jsx)("p", {
                    className: "max-w-prose text-sm leading-6 text-secondary",
                    children: (0, a.jsx)(x.A, { ...(L ? w.u.pendingTools : w.u.sharedUnavailable) }),
                  }),
                  !L &&
                    (0, a.jsx)(p.$, {
                      color: "outlineSurface",
                      radius: "full",
                      size: "formAction",
                      disabled: R.isFetching,
                      onClick: () => void (R.isFetchNextPageError ? R.fetchNextPage() : R.refetch()),
                      children: (0, a.jsx)(x.A, { ...k.D.retryLoad }),
                    }),
                ],
              })),
            (b[23] = L),
            (b[24] = R),
            (b[25] = c))
          : (c = b[25]),
        b[26] !== R
          ? ((d =
              R.hasNextPage &&
              !R.isFetchNextPageError &&
              (0, a.jsx)("div", {
                children: (0, a.jsx)(p.$, {
                  size: "formAction",
                  radius: "full",
                  color: "outlineSurface",
                  disabled: R.isFetching,
                  onClick: () => void R.fetchNextPage(),
                  children: (0, a.jsx)(x.A, { ...k.D.more }),
                }),
              })),
            (b[26] = R),
            (b[27] = d))
          : (d = b[27]),
        b[28] !== l || b[29] !== es || b[30] !== n || b[31] !== c || b[32] !== d || b[33] !== et
          ? ((u = (0, a.jsxs)("div", { className: "grid gap-4", children: [et, l, es, n, c, d] })),
            (b[28] = l),
            (b[29] = es),
            (b[30] = n),
            (b[31] = c),
            (b[32] = d),
            (b[33] = et),
            (b[34] = u))
          : (u = b[34]),
        u
      )
    }
    function q(e) {
      return e.pageId
    }
    function O(e) {
      return e.draft
    }
    function U(e, t) {
      let s = (0, A.hv)(e),
        a = new Map(s.filter(L).map(R)),
        r = new Map(s.filter(G).map($))
      return [...new Set([...r.keys(), ...a.keys()])].map((s) => ({
        pageId: s,
        setId: e.id,
        setNumber: t + 1,
        draft: a.get(s),
        assigned: r.get(s),
      }))
    }
    function $(e) {
      return [e.page_id, e]
    }
    function G(e) {
      return "students" === e.audience && null != e.checkpoint_id
    }
    function R(e) {
      return [e.page_id, e]
    }
    function L(e) {
      return "instructors" === e.audience && "editor" === e.role
    }
    function Z(e) {
      return e.sets
    }
    function K() {
      let e,
        t,
        s,
        l = (0, r.c)(3)
      return (
        l[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsxs)("span", {
              className:
                "grid size-12 place-items-center rounded-xl border border-default bg-surface-card shadow-card translate-y-1 -rotate-10",
              children: [
                (0, a.jsx)(b.I, { asset: o.B, className: "dark:hidden" }),
                (0, a.jsx)(b.I, { asset: i.H, className: "hidden dark:block" }),
              ],
            })),
            (l[0] = e))
          : (e = l[0]),
        l[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsxs)("span", {
              className:
                "grid size-12 place-items-center rounded-xl border border-default bg-surface-card shadow-card relative",
              children: [
                (0, a.jsx)(b.I, { asset: c, className: "dark:hidden" }),
                (0, a.jsx)(b.I, { asset: n, className: "hidden dark:block" }),
              ],
            })),
            (l[1] = t))
          : (t = l[1]),
        l[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, a.jsxs)("div", {
              "aria-hidden": "true",
              dir: "ltr",
              className: "flex h-15 -space-x-1",
              children: [
                e,
                t,
                (0, a.jsxs)("span", {
                  className:
                    "grid size-12 place-items-center rounded-xl border border-default bg-surface-card shadow-card translate-y-1.5 rotate-10",
                  children: [
                    (0, a.jsx)(b.I, { asset: u, className: "dark:hidden" }),
                    (0, a.jsx)(b.I, { asset: d, className: "hidden dark:block" }),
                  ],
                }),
              ],
            })),
            (l[2] = s))
          : (s = l[2]),
        s
      )
    }
  },
  FCy8(e, t, s) {
    s.d(t, { CreateTutorButton: () => k })
    var a = s("alUj"),
      r = s("niyd"),
      i = s("xvF4")
    let o = (0, i.a)({
        name: "circle-grid-2x2-connect-regular-24",
        canvas: {
          width: 24,
          height: 24,
          viewBox: "0 0 24 24",
          frame: { x: 0, y: 0, width: 24, height: 24 },
          inkBounds: { x: 2.75, y: 2.75, width: 18.5, height: 18.49707 },
          visualBounds: { x: 2.75, y: 2.75, width: 18.5, height: 18.49707 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 2.75, y: 2.75, width: 18.5, height: 18.49707 },
          center: { x: 12, y: 11.998535 },
          insets: { top: 2.75, right: 2.75, bottom: 2.75293, left: 2.75 },
          anchors: { frame: { x: 12, y: 12 }, ink: { x: 12, y: 11.998535 }, foreground: { x: 12, y: 11.998535 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M17.00625 2.75625c2.34375 0 4.2375 1.89375 4.2375 4.2375 0 2.3625-1.89375 4.25625-4.2375 4.25625-0.825 0-1.575-0.225-2.2125-0.61875l-4.1625 4.14375c0.39375 0.65625 0.61875 1.40625 0.61875 2.23125 0 2.34375-1.89375 4.2375-4.25625 4.2375-2.34375 0-4.2375-1.89375-4.2375-4.2375 0-2.3625 1.89375-4.25625 4.2375-4.25625 0.825 0 1.575 0.225 2.2125 0.61875l4.1625-4.1625c-0.39375-0.6375-0.61875-1.3875-0.61875-2.2125 0-2.34375 1.89375-4.2375 4.25625-4.2375zM6.99375 14.75625c-1.2375 0-2.25 0.99375-2.25 2.25 0 1.2375 1.0125 2.25 2.25 2.25 1.25625 0 2.25-1.0125 2.25-2.25 0-1.25625-0.99375-2.25-2.25-2.25zM17.00625 4.74375c-1.25625 0-2.25 1.0125-2.25 2.25 0 1.25625 0.99375 2.25 2.25 2.25 1.2375 0 2.25-0.99375 2.25-2.25 0-1.2375-1.0125-2.25-2.25-2.25z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M17.00625 12.75c2.34375 0 4.2375 1.89375 4.2375 4.25625 0 2.34375-1.89375 4.2375-4.2375 4.2375-2.3625 0-4.25625-1.89375-4.25625-4.2375 0-2.3625 1.89375-4.25625 4.25625-4.25625zM17.00625 14.75625c-1.25625 0-2.25 0.99375-2.25 2.25 0 1.2375 0.99375 2.25 2.25 2.25 1.2375 0 2.25-1.0125 2.25-2.25 0-1.25625-1.0125-2.25-2.25-2.25z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M6.99375 2.75625c2.3625 0 4.25625 1.89375 4.25625 4.2375 0 2.3625-1.89375 4.25625-4.25625 4.25625-2.34375 0-4.2375-1.89375-4.2375-4.25625 0-2.34375 1.89375-4.2375 4.2375-4.2375zM6.99375 4.74375c-1.2375 0-2.25 1.0125-2.25 2.25 0 1.25625 1.0125 2.25 2.25 2.25 1.25625 0 2.25-0.99375 2.25-2.25 0-1.2375-0.99375-2.25-2.25-2.25z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
        ],
      }),
      l = (0, i.a)({
        name: "multicolor-chat-bubble-on-chat-bubble-dark-24",
        canvas: {
          width: 24,
          height: 24,
          viewBox: "0 0 24 24",
          frame: { x: 0, y: 0, width: 24, height: 24 },
          inkBounds: { x: 1.450199, y: 2.699707, width: 21.049603, height: 18.600098 },
          visualBounds: { x: 1.450199, y: 2.699707, width: 21.049603, height: 18.600098 },
        },
        paint: {
          kind: "multicolor",
          layers: [
            {
              role: "fixed",
              color: "#A25BFF",
              bounds: { x: 8.487301, y: 2.699707, width: 14.012501, height: 13.300293 },
              wideGamut: "color(display-p3 0.6353 0.3569 1.0000)",
            },
            {
              role: "fixed",
              color: "#BD8BFF",
              bounds: { x: 1.450199, y: 8, width: 14.012501, height: 13.299805 },
              wideGamut: "color(display-p3 0.7412 0.5451 1.0000)",
            },
          ],
        },
        optical: {
          shape: "non-circular",
          bounds: { x: 1.450199, y: 2.699707, width: 21.049603, height: 18.600098 },
          center: { x: 11.975001, y: 11.999756 },
          insets: { top: 2.699707, right: 1.500198, bottom: 2.700195, left: 1.450199 },
          anchors: { frame: { x: 12, y: 12 }, ink: { x: 11.975001, y: 11.999756 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M15.5 16c-1.2875 0-2.4625-0.2875-3.5375-0.875-1.0625-0.5875-1.9125-1.4-2.5375-2.4125-0.625-1.0125-0.9375-2.1375-0.9375-3.3625 0-1.225 0.3125-2.35 0.9375-3.3625 0.625-1.0125 1.475-1.8125 2.5375-2.4 1.075-0.5875 2.25-0.8875 3.5375-0.8875 1.2875 0 2.4625 0.3 3.525 0.8875 1.075 0.5875 1.925 1.3875 2.5375 2.4 0.625 1.0125 0.9375 2.1375 0.9375 3.3625 0 1.2375-0.3375 2.4-1 3.4625l0.45 1.8c0.05 0.2125 0.0375 0.4125-0.025 0.6125-0.0625 0.2-0.2 0.3625-0.3875 0.475-0.1875 0.1125-0.425 0.1375-0.7375 0.1l-2.425-0.3625c-0.8875 0.375-1.85 0.5625-2.875 0.5625z" fill="#A25BFF"/> <path d="M8.45 21.3c-1.025 0-1.9875-0.1875-2.875-0.5625l-2.425 0.3625c-0.3125 0.0375-0.5625 0.0125-0.75-0.1-0.1875-0.1125-0.3125-0.275-0.375-0.475-0.0625-0.2-0.075-0.4-0.025-0.6125l0.45-1.8c-0.6625-1.0625-1-2.225-1-3.4625 0-1.225 0.3125-2.35 0.925-3.3625 0.625-1.0125 1.475-1.8125 2.5375-2.4 1.075-0.5875 2.25-0.8875 3.5375-0.8875 1.2875 0 2.4625 0.3 3.525 0.8875 1.075 0.5875 1.925 1.3875 2.55 2.4 0.625 1.0125 0.9375 2.1375 0.9375 3.3625 0 1.225-0.3125 2.35-0.9375 3.3625-0.625 1.0125-1.475 1.825-2.55 2.4125-1.0625 0.5875-2.2375 0.875-3.525 0.875z" fill="#BD8BFF"/>',
        ],
      }),
      n = (0, i.a)({
        name: "multicolor-chat-bubble-on-chat-bubble-light-24",
        canvas: {
          width: 24,
          height: 24,
          viewBox: "0 0 24 24",
          frame: { x: 0, y: 0, width: 24, height: 24 },
          inkBounds: { x: 1.449951, y: 2.699707, width: 21.050049, height: 18.600098 },
          visualBounds: { x: 1.449951, y: 2.699707, width: 21.050049, height: 18.600098 },
        },
        paint: {
          kind: "multicolor",
          layers: [
            {
              role: "fixed",
              color: "#A25BFF",
              bounds: { x: 8.487549, y: 2.699707, width: 14.012451, height: 13.300293 },
              wideGamut: "color(display-p3 0.6353 0.3569 1.0000)",
            },
            {
              role: "fixed",
              color: "#CC9CFE",
              bounds: { x: 1.449951, y: 8, width: 14.01255, height: 13.299805 },
              wideGamut: "color(display-p3 0.8000 0.6118 0.9961)",
            },
          ],
        },
        optical: {
          shape: "non-circular",
          bounds: { x: 1.449951, y: 2.699707, width: 21.050049, height: 18.600098 },
          center: { x: 11.974976, y: 11.999756 },
          insets: { top: 2.699707, right: 1.5, bottom: 2.700195, left: 1.449951 },
          anchors: { frame: { x: 12, y: 12 }, ink: { x: 11.974976, y: 11.999756 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M15.5 16c-1.2875 0-2.4625-0.2875-3.5375-0.875-1.0625-0.5875-1.9125-1.4-2.5375-2.4125-0.625-1.0125-0.9375-2.1375-0.9375-3.3625 0-1.225 0.3125-2.35 0.9375-3.3625 0.625-1.0125 1.475-1.8125 2.5375-2.4 1.075-0.5875 2.25-0.8875 3.5375-0.8875 1.2875 0 2.4625 0.3 3.525 0.8875 1.075 0.5875 1.925 1.3875 2.5375 2.4 0.625 1.0125 0.9375 2.1375 0.9375 3.3625 0 1.2375-0.3375 2.4-1 3.4625l0.45 1.8c0.05 0.2125 0.0375 0.4125-0.025 0.6125-0.0625 0.2-0.2 0.3625-0.3875 0.475-0.1875 0.1125-0.425 0.1375-0.7375 0.1l-2.425-0.3625c-0.8875 0.375-1.85 0.5625-2.875 0.5625z" fill="#A25BFF"/> <path d="M8.45 21.3c-1.025 0-1.9875-0.1875-2.875-0.5625l-2.425 0.3625c-0.3125 0.0375-0.5625 0.0125-0.75-0.1-0.1875-0.1125-0.3125-0.275-0.375-0.475-0.0625-0.2-0.075-0.4-0.025-0.6125l0.45-1.8c-0.6625-1.0625-1-2.225-1-3.4625 0-1.225 0.3125-2.35 0.925-3.3625 0.625-1.0125 1.475-1.8125 2.5375-2.4 1.075-0.5875 2.25-0.8875 3.5375-0.8875 1.2875 0 2.4625 0.3 3.525 0.8875 1.075 0.5875 1.925 1.3875 2.55 2.4 0.625 1.0125 0.9375 2.1375 0.9375 3.3625 0 1.225-0.3125 2.35-0.9375 3.3625-0.625 1.0125-1.475 1.825-2.55 2.4125-1.0625 0.5875-2.2375 0.875-3.525 0.875z" fill="#CC9CFE"/>',
        ],
      }),
      c = (0, i.a)({
        name: "page-text-badge-plus-light-20",
        canvas: {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          frame: { x: 0, y: 0, width: 20, height: 20 },
          inkBounds: { x: 3.084961, y: 2.251709, width: 14.913086, height: 16.977539 },
          visualBounds: { x: 3.084961, y: 2.251709, width: 14.913086, height: 16.977539 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 3.084961, y: 2.251709, width: 14.913086, height: 16.977539 },
          center: { x: 10.541504, y: 10.740479 },
          insets: { top: 2.251709, right: 2.001953, bottom: 0.770752, left: 3.084961 },
          anchors: {
            frame: { x: 10, y: 10 },
            ink: { x: 10.541504, y: 10.740479 },
            foreground: { x: 10.541504, y: 10.740479 },
          },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M14.82813 12.90625c0.375 0 0.67187 0.29688 0.67187 0.65625v1.84375h1.82813c0.375 0 0.67187 0.29688 0.67187 0.65625 0 0.375-0.29687 0.67188-0.67187 0.67188h-1.82813v1.82812c0 0.375-0.29687 0.67188-0.67187 0.67188-0.35938 0-0.65625-0.29688-0.65625-0.67188v-1.82812h-1.84375c-0.35938 0-0.65625-0.29688-0.65625-0.67188 0-0.35937 0.29687-0.65625 0.65625-0.65625h1.84375v-1.84375c0-0.35937 0.29687-0.65625 0.65625-0.65625z" fill="currentColor"/> <path d="M13.92188 2.25c1.65625 0 3 1.34375 3 3v4.78125c0 0.35938-0.29688 0.65625-0.67188 0.65625-0.375 0-0.67187-0.29687-0.67187-0.65625v-4.78125c0-0.92187-0.73438-1.67187-1.65625-1.67187h-7.84375c-0.92188 0-1.65625 0.75-1.65625 1.67187v9.5c0 0.92188 0.73437 1.67188 1.65625 1.67188h2.67187c0.375 0 0.67188 0.29687 0.67188 0.65625 0 0.375-0.29688 0.67187-0.67188 0.67187h-2.67187c-1.65625 0-3-1.34375-3-3v-9.5c0-1.65625 1.34375-3 3-3h7.84375z" fill="currentColor"/> <path d="M10.82813 11c0.375 0 0.67187 0.29688 0.67187 0.67188 0 0.35937-0.29687 0.65625-0.67187 0.65625h-3.32813c-0.375 0-0.67187-0.29688-0.67187-0.65625 0-0.375 0.29687-0.67188 0.67187-0.67188h3.32813z" fill="currentColor"/> <path d="M12.5 7.67188c0.375 0 0.67188 0.29687 0.67188 0.65625 0 0.375-0.29688 0.67187-0.67188 0.67187h-5c-0.35937 0-0.67187-0.29687-0.67187-0.67187 0-0.35938 0.29687-0.65625 0.67187-0.65625h5z" fill="currentColor"/>',
        ],
      })
    var d = s("yPYT"),
      u = s("WqPn"),
      h = s("fo2r"),
      m = s("AApV"),
      f = s("VsZQ"),
      x = s("Uokk"),
      g = s("To5n"),
      p = s("ygO2"),
      y = s("fUne"),
      b = s("mUDD"),
      j = s("HOLv"),
      v = s("bVeK"),
      w = s("soGC"),
      _ = s("mKXP"),
      A = s("FIQs")
    let S =
      "flex min-h-26 min-w-0 cursor-interaction flex-col items-center justify-center gap-3 rounded-xl border border-default bg-text/4 p-4 text-center text-sm hover:bg-secondary-ghost-hover"
    function k(e) {
      let t,
        s,
        i,
        o,
        l,
        n,
        k,
        F,
        N,
        P,
        C,
        I,
        D,
        B,
        z,
        T,
        E,
        q,
        O,
        U,
        $,
        G,
        R,
        L = (0, r.c)(48),
        { session: Z, backTo: K, offeringId: V, courseName: Q, disabled: W } = e,
        H = (0, g.Zp)(),
        { identity: J } = Z,
        X = (0, f.A)(),
        Y = (0, h.Ul)(A.Q),
        [ee, et] = (0, m.useState)(!1),
        es = (0, m.useRef)(null),
        ea = (0, m.useRef)(null),
        [er, ei] = (0, m.useState)(!1)
      L[0] !== K || L[1] !== Q || L[2] !== J || L[3] !== X || L[4] !== H || L[5] !== V
        ? ((t = function (e, t, s) {
            H("/classes/tools/new", {
              state: {
                ...J,
                offeringId: V,
                courseName: Q,
                backTo: K,
                title: t || X.formatMessage(w.D.untitledTutor),
                instructions: e,
                templateId: void 0 === s ? null : s,
              },
            })
          }),
          (L[0] = K),
          (L[1] = Q),
          (L[2] = J),
          (L[3] = X),
          (L[4] = H),
          (L[5] = V),
          (L[6] = t))
        : (t = L[6])
      let eo = t
      L[7] !== eo
        ? ((s = async function (e) {
            let t = e.files?.[0]
            if (!t) return
            let s = await (async function (e) {
              if (!/\.(txt|md|markdown)$/iu.test(e.name) || e.size > 96e3) return null
              try {
                let t = new TextDecoder("utf-8", { fatal: !0 }).decode(await e.arrayBuffer()).trim()
                return t && !t.includes("\0") && t.length <= 24e3 ? t : null
              } catch {
                return null
              }
            })(t)
            if (ea.current === e && e.files?.[0] === t) {
              if (null == s) {
                ;(ei(!0), (e.value = ""))
                return
              }
              eo(
                s,
                t.name
                  .replace(/\.[^.]+$/u, "")
                  .trim()
                  .slice(0, 120),
              )
            }
          }),
          (L[7] = eo),
          (L[8] = s))
        : (s = L[8])
      let el = s
      return (
        L[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = () => {
              ;(ei(!1), et(!0))
            }),
            (o = (0, a.jsx)(x.A, { ..._.l.create })),
            (L[9] = i),
            (L[10] = o))
          : ((i = L[9]), (o = L[10])),
        L[11] !== W
          ? ((l = (0, a.jsx)(p.$, {
              ref: es,
              disabled: W,
              size: "dialog",
              radius: "full",
              color: "primary",
              "aria-haspopup": "dialog",
              onClick: i,
              children: o,
            })),
            (L[11] = W),
            (L[12] = l))
          : (l = L[12]),
        L[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = {
              "aria-describedby": void 0,
              onCloseAutoFocus: (e) => {
                ;(e.preventDefault(), es.current?.focus())
              },
            }),
            (L[13] = n))
          : (n = L[13]),
        L[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((k = (0, a.jsx)(b.c7, {
              titleSize: "base",
              title: (0, a.jsxs)(y.L3, {
                className: "flex items-center gap-2",
                children: [(0, a.jsx)(j.I, { asset: u.O }), (0, a.jsx)(x.A, { ..._.l.newTool })],
              }),
            })),
            (L[14] = k))
          : (k = L[14]),
        L[15] !== eo || L[16] !== X
          ? ((F = () => eo(X.formatMessage(w.D.starterBehavior))), (L[15] = eo), (L[16] = X), (L[17] = F))
          : (F = L[17]),
        L[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((P = (0, a.jsx)(v.Juk, {})), (N = (0, a.jsx)(x.A, { ..._.l.fromScratch })), (L[18] = N), (L[19] = P))
          : ((N = L[18]), (P = L[19])),
        L[20] !== F
          ? ((C = (0, a.jsxs)("button", { type: "button", className: S, onClick: F, children: [P, N] })),
            (L[20] = F),
            (L[21] = C))
          : (C = L[21]),
        L[22] === Symbol.for("react.memo_cache_sentinel")
          ? ((I = () => ea.current?.click()),
            (D = (0, a.jsx)(j.I, { asset: c })),
            (B = (0, a.jsx)(x.A, { id: "classroom.studio.fromFile", defaultMessage: "Create from a file" })),
            (L[22] = I),
            (L[23] = D),
            (L[24] = B))
          : ((I = L[22]), (D = L[23]), (B = L[24])),
        L[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((z = (0, a.jsxs)("button", {
              type: "button",
              className: S,
              onClick: I,
              children: [
                D,
                (0, a.jsxs)("span", {
                  children: [
                    B,
                    (0, a.jsx)("span", {
                      className: "block text-xs text-secondary",
                      children: (0, a.jsx)(x.A, {
                        id: "classroom.studio.fileTypes",
                        defaultMessage: "Text or Markdown",
                      }),
                    }),
                  ],
                }),
              ],
            })),
            (L[25] = z))
          : (z = L[25]),
        L[26] !== el
          ? ((T = (0, a.jsx)("input", {
              ref: ea,
              hidden: !0,
              type: "file",
              accept: ".txt,.md,.markdown",
              onChange: (e) => void el(e.currentTarget),
            })),
            (L[26] = el),
            (L[27] = T))
          : (T = L[27]),
        L[28] !== C || L[29] !== T
          ? ((E = (0, a.jsxs)("div", { className: "grid grid-cols-2 gap-4", children: [C, z, T] })),
            (L[28] = C),
            (L[29] = T),
            (L[30] = E))
          : (E = L[30]),
        L[31] !== er
          ? ((q =
              er &&
              (0, a.jsx)("p", {
                role: "alert",
                className: "text-sm text-danger",
                children: (0, a.jsx)(x.A, {
                  id: "classroom.studio.fileError",
                  defaultMessage: "Choose a UTF-8 text or Markdown file with 1 to 24,000 characters",
                }),
              })),
            (L[31] = er),
            (L[32] = q))
          : (q = L[32]),
        L[33] !== E || L[34] !== q
          ? ((O = (0, a.jsxs)(b.OO, { className: "gap-4", children: [k, E, q] })),
            (L[33] = E),
            (L[34] = q),
            (L[35] = O))
          : (O = L[35]),
        L[36] !== eo || L[37] !== Y
          ? ((U =
              Y.length > 0 &&
              (0, a.jsxs)(b.OO, {
                spacing: "large",
                className: "mt-5 gap-4",
                children: [
                  (0, a.jsxs)("h2", {
                    className: "flex items-center gap-2 text-base font-semibold",
                    children: [
                      (0, a.jsx)(j.I, { asset: d.A }),
                      (0, a.jsx)(x.A, {
                        id: "classroom.studio.startWithTemplate",
                        defaultMessage: "Start with a template",
                      }),
                    ],
                  }),
                  (0, a.jsx)("div", {
                    className: "grid grid-cols-2 gap-4 sm:grid-cols-3",
                    children: Y.map((e) =>
                      (0, a.jsxs)(
                        "button",
                        {
                          type: "button",
                          title: e.entry?.description,
                          className:
                            "group flex min-w-0 cursor-interaction flex-col gap-3 rounded-xl text-center text-sm",
                          onClick: () => eo(e.prompt, e.defaultName, e.id),
                          children: [
                            (0, a.jsx)(M, { templateId: e.id }),
                            (0, a.jsx)("bdi", { className: "w-full wrap-anywhere", children: e.title }),
                          ],
                        },
                        e.id,
                      ),
                    ),
                  }),
                ],
              })),
            (L[36] = eo),
            (L[37] = Y),
            (L[38] = U))
          : (U = L[38]),
        L[39] !== O || L[40] !== U
          ? (($ = (0, a.jsxs)(b.R4, { children: [O, U] })), (L[39] = O), (L[40] = U), (L[41] = $))
          : ($ = L[41]),
        L[42] !== ee || L[43] !== $
          ? ((G = (0, a.jsx)(y.lG, {
              open: ee,
              onOpenChange: et,
              variant: "chatgpt",
              size: "xxwide",
              backdrop: "soft",
              contentProps: n,
              children: $,
            })),
            (L[42] = ee),
            (L[43] = $),
            (L[44] = G))
          : (G = L[44]),
        L[45] !== G || L[46] !== l
          ? ((R = (0, a.jsxs)(a.Fragment, { children: [l, G] })), (L[45] = G), (L[46] = l), (L[47] = R))
          : (R = L[47]),
        R
      )
    }
    function M(e) {
      let t,
        s,
        i,
        c,
        d,
        u = (0, r.c)(7),
        { templateId: h } = e,
        m = "connect-the-concepts" === h
      return (
        u[0] !== m
          ? ((t = m
              ? (0, a.jsx)(j.I, { asset: o, className: "text-chart-blue" })
              : (0, a.jsxs)(a.Fragment, {
                  children: [
                    (0, a.jsx)(j.I, { asset: n, className: "dark:hidden" }),
                    (0, a.jsx)(j.I, { asset: l, className: "hidden dark:block" }),
                  ],
                })),
            (u[0] = m),
            (u[1] = t))
          : (t = u[1]),
        u[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, a.jsx)("span", { className: "mt-3 h-2 w-1/2 rounded-full bg-text/5 dark:bg-text/10" })),
            (i = (0, a.jsx)("span", { className: "mt-2 h-1.25 rounded-full bg-text/5 dark:bg-text/10" })),
            (c = (0, a.jsx)("span", { className: "me-2 mt-0.5 h-1.25 rounded-full bg-text/5 dark:bg-text/10" })),
            (u[2] = s),
            (u[3] = i),
            (u[4] = c))
          : ((s = u[2]), (i = u[3]), (c = u[4])),
        u[5] !== t
          ? ((d = (0, a.jsx)("span", {
              "aria-hidden": "true",
              className:
                "flex h-27.5 w-full justify-center overflow-hidden rounded-xl border border-subtle bg-text/4 pt-4.5 group-hover:border-strong",
              children: (0, a.jsxs)("span", {
                className:
                  "flex h-30 w-4/5 flex-col rounded-lg border border-default bg-surface-card px-3 pt-5.5 shadow-card sm:w-2/3 sm:px-5",
                children: [t, s, i, c],
              }),
            })),
            (u[5] = t),
            (u[6] = d))
          : (d = u[6]),
        d
      )
    }
  },
  mKXP(e, t, s) {
    let a = (0, s("H5Qk").YK)({
      apps: { id: "classroom.studio.apps", defaultMessage: "Apps" },
      selectedApp: { id: "classroom.studio.selectedApp", defaultMessage: "Apps: {name}" },
      removeApp: { id: "classroom.studio.removeApp", defaultMessage: "Remove {name}" },
      retryApps: { id: "classroom.studio.retryApps", defaultMessage: "Couldn\u2019t load apps. Try again" },
      loadingApps: { id: "classroom.studio.loadingApps", defaultMessage: "Loading apps\u2026" },
      noApps: { id: "classroom.studio.noApps", defaultMessage: "No connected apps available here" },
      studioTitle: { id: "classroom.studio.title", defaultMessage: "Tutor studio" },
      renameTutor: { id: "classroom.studio.renameTutor", defaultMessage: "Rename {title}" },
      nameSaveFailed: {
        id: "classroom.studio.nameSaveFailed",
        defaultMessage: "The name couldn\u2019t be saved. Try again.",
      },
      openingTutor: { id: "classroom.studio.openingTutor", defaultMessage: "Opening tutor\u2026" },
      create: { id: "classroom.studio.create", defaultMessage: "Create tool" },
      fromScratch: { id: "classroom.studio.fromScratch", defaultMessage: "Start from scratch" },
      creation: { id: "classroom.studio.creation", defaultMessage: "Tool creation" },
      onlyYou: { id: "classroom.studio.onlyYou", defaultMessage: "Private chat" },
      settings: { id: "classroom.studio.settings", defaultMessage: "Settings" },
      closeSettings: { id: "classroom.studio.closeSettings", defaultMessage: "Close settings" },
      draftHint: {
        id: "classroom.studio.draftHint",
        defaultMessage: "Changes stay in your draft until you share it with your course.",
      },
      sources: { id: "classroom.studio.sources", defaultMessage: "Sources" },
      sourceHelp: {
        id: "classroom.studio.sourceHelp",
        defaultMessage:
          "Choose Pages attached to this course for students or everyone. The tutor uses the current contents of each Page you add.",
      },
      loadingSources: { id: "classroom.studio.loadingSources", defaultMessage: "Loading course Pages\u2026" },
      courseSourcesUnavailable: {
        id: "classroom.studio.courseSourcesUnavailable",
        defaultMessage: "The course\u2019s source list couldn\u2019t load.",
      },
      share: { id: "classroom.studio.share", defaultMessage: "Share" },
      newTool: { id: "classroom.studio.newTool", defaultMessage: "New tool" },
      toolInstructions: { id: "classroom.studio.toolInstructions", defaultMessage: "Tool instructions" },
      welcome: { id: "classroom.studio.welcome", defaultMessage: "What should we build?" },
      subtitle: { id: "classroom.studio.subtitle", defaultMessage: "Describe what you want students to do." },
      classSubtitle: {
        id: "classroom.studio.classSubtitle",
        defaultMessage: "Describe what you want students to do in {course}.",
      },
      preview: { id: "classroom.studio.preview", defaultMessage: "Student preview" },
      backToCreating: { id: "classroom.studio.backToCreating", defaultMessage: "Back to creating" },
      newPreview: { id: "classroom.studio.newPreview", defaultMessage: "Start a new preview" },
      starting: { id: "classroom.studio.starting", defaultMessage: "Starting your conversation\u2026" },
    })
    s.d(t, {}, { l: a })
  },
  Ww07(e, t, s) {
    var a = s("To5n")
    let r = (0, s("v4LA").e)(async () => (await s.e(156014).then(() => s("UDaZ"))).TutorEditorView)
    s.d(
      t,
      {},
      {
        k8: function (e, t, s) {
          if ("object" == typeof e && null != e && s)
            return e.pageId === s &&
              e.accountId === t.identity.accountId &&
              e.userId === t.identity.userId &&
              e.generation === t.generation &&
              "string" == typeof e.title &&
              e.title.trim()
              ? e.title
              : void 0
        },
        mf: function ({ identity: e, generation: t }, s, a) {
          return { ...e, generation: t, pageId: s, title: a }
        },
        ms: r,
        qq: function (e) {
          return "/space" === e ||
            ("string" == typeof e &&
              (null != (0, a.B6)("/classes/:courseId/offerings/:offeringId", e) ||
                null != (0, a.B6)("/classes/offerings/:offeringReceipt", e)))
            ? e
            : "/classes/instructor"
        },
        z4: function () {
          r.prefetch().catch(() => void 0)
        },
      },
    )
  },
  FIQs(e, t, s) {
    var a = s("fo2r"),
      r = s("ASxG"),
      i = s("OWtl"),
      o = s("J9bg")
    let l = r.YjP().trim().min(1).max(120),
      n = r.Ikc({ heading: r.YjP().trim().min(1).max(120), description: r.YjP().trim().min(1).max(360) }),
      c = (0, a.un)(i.u, ({ get: e }) =>
        (function (e) {
          if (!Array.isArray(e)) return []
          let t = [],
            s = new Set()
          for (let a of e) {
            if (!a || "object" != typeof a) continue
            let { id: e, title: r, prompt: i } = a
            if (
              "string" == typeof e &&
              e.trim() &&
              !s.has(e) &&
              "string" == typeof r &&
              r.trim() &&
              "string" == typeof i &&
              i.trim() &&
              i.length <= 24e3
            ) {
              let o = n.safeParse(a.entry),
                c = l.safeParse(a.defaultName),
                d = c.success ? c : l.safeParse(r)
              ;(t.push({
                id: e,
                title: r,
                defaultName: d.success ? d.data : void 0,
                prompt: i,
                entry: o.success ? o.data : void 0,
              }),
                s.add(e))
            }
          }
          return t
        })(e(o.S, "1076025832")?.value.templates),
      )
    s.d(
      t,
      {},
      {
        Q: c,
        l: function (e, t, s) {
          let a = e.find((e) => e.id === t)
          if (a) return a
          let r = e.filter((e) => e.prompt === s)
          return 1 === r.length ? r[0] : void 0
        },
      },
    )
  },
  J9bg(e, t, s) {
    var a = s("kjzf"),
      r = s("fo2r"),
      i = s("OWtl"),
      o = s("EWIu"),
      l = s("JYRT"),
      n = s("OMIV")
    let c = (0, r.vU)(i.u, (e, { get: t }) => {
        let s = t(n.M9),
          r = t(l.X, e)
        return {
          queryKey: ["deferred-statsig-config", e, s?.getContext().user, r?.__evaluation],
          queryFn: null == s ? a.hT : () => (0, o.d1)(s, e),
          staleTime: 1 / 0,
          retry: 2,
          refetchOnMount: !0,
          refetchOnWindowFocus: !0,
          refetchOnReconnect: !0,
        }
      }),
      d = (0, r.i1)(i.u, (e, { get: t }) => {
        let s = t(n.M9),
          a = t(l.X, e)
        if (!(0, o.tA)(s, e)) return { config: a, isLoading: !1 }
        let { data: r, isLoading: i } = t(c, e)
        return { config: r, isLoading: i }
      }),
      u = (0, r.i1)(i.u, (e, { get: t }) => t(d, e).config)
    s.d(t, {}, { S: u, b: d })
  },
  EWIu(e, t, s) {
    s.d(
      t,
      {},
      {
        Ex: function (e, t) {},
        d1: async function (e, t) {
          return e.getDynamicConfig(t)
        },
        tA: function (e, t) {
          return !1
        },
      },
    )
  },
  qShj(e, t, s) {
    let a = (0, s("xvF4").a)({
      name: "multicolor-book-open-dark-32",
      canvas: {
        width: 32,
        height: 32,
        viewBox: "0 0 32 32",
        frame: { x: 0, y: 0, width: 32, height: 32 },
        inkBounds: { x: 1.333374, y: 4.015625, width: 29.333374, height: 23.934204 },
        visualBounds: { x: 1.333374, y: 4.015625, width: 29.333374, height: 23.934204 },
      },
      paint: {
        kind: "multicolor",
        layers: [
          {
            role: "fixed",
            color: "#F07C2B",
            bounds: { x: 1.333374, y: 5.085815, width: 29.333374, height: 22.864014 },
            wideGamut: "color(display-p3 0.9412 0.4863 0.1686)",
          },
          {
            role: "fixed",
            color: "#F1E4CC",
            bounds: { x: 4.09375, y: 4.015625, width: 11.911377, height: 20.994751 },
            wideGamut: "color(display-p3 0.9451 0.8941 0.8000)",
          },
          {
            role: "fixed",
            color: "#FFF4E1",
            bounds: { x: 16.005127, y: 4.015625, width: 11.911377, height: 20.994751 },
            wideGamut: "color(display-p3 1.0000 0.9569 0.8824)",
          },
        ],
      },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.333374, y: 4.015625, width: 29.333374, height: 23.934204 },
        center: { x: 16.000061, y: 15.982727 },
        insets: { top: 4.015625, right: 1.333252, bottom: 4.050171, left: 1.333374 },
        anchors: { frame: { x: 16, y: 16 }, ink: { x: 16.000061, y: 15.982727 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M16 27.95c-0.41667 0-0.86667-0.11667-1.33333-0.38333-3.25-1.81667-7.15-2.21667-10.4-1.5-1.86667 0.41666-2.93334-0.21667-2.93334-2.13334v-15.38333c0-1.21667 0.58334-2.26667 2-2.76667 4.16667-1.45 9.61667-0.58333 12.66667 2.06667 3.05-2.65 8.5-3.51667 12.66667-2.06667 1.41666 0.5 2 1.55 2 2.76667v15.38333c0 1.91667-1.06667 2.55-2.93334 2.13334-3.25-0.71667-7.15-0.31667-10.4 1.5-0.46666 0.26666-0.91666 0.38333-1.33333 0.38333z" fill="#F07C2B"/> <path d="M4.51667 4.53333c3.93333-1.38333 9.41666 0.1 11.48333 3.31667v17.16667c-3.21667-2.06667-7.48333-2.5-11.9-1.76667v-18.11667c0-0.26666 0.15-0.5 0.41667-0.6z" fill="#F1E4CC"/> <path d="M27.5 4.53333c-3.95-1.38333-9.41667 0.1-11.5 3.31667v17.16667c3.23333-2.06667 7.5-2.5 11.91667-1.76667v-18.11667c0-0.26666-0.16667-0.5-0.41667-0.6z" fill="#FFF4E1"/>',
      ],
    })
    s.d(t, {}, { H: a })
  },
  Ev29(e, t, s) {
    let a = (0, s("xvF4").a)({
      name: "multicolor-book-open-light-32",
      canvas: {
        width: 32,
        height: 32,
        viewBox: "0 0 32 32",
        frame: { x: 0, y: 0, width: 32, height: 32 },
        inkBounds: { x: 1.333374, y: 4.015625, width: 29.333374, height: 23.934204 },
        visualBounds: { x: 1.333374, y: 4.015625, width: 29.333374, height: 23.934204 },
      },
      paint: {
        kind: "multicolor",
        layers: [
          {
            role: "fixed",
            color: "#D9691E",
            bounds: { x: 1.333374, y: 5.085815, width: 29.333374, height: 22.864014 },
            wideGamut: "color(display-p3 0.8510 0.4118 0.1176)",
          },
          {
            role: "fixed",
            color: "#F1E4CC",
            bounds: { x: 4.09375, y: 4.015625, width: 11.911377, height: 20.994751 },
            wideGamut: "color(display-p3 0.9461 0.8931 0.8015)",
          },
          {
            role: "fixed",
            color: "#FFF4E1",
            bounds: { x: 16.005127, y: 4.015625, width: 11.911377, height: 20.994751 },
            wideGamut: "color(display-p3 1.0000 0.9569 0.8824)",
          },
        ],
      },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.333374, y: 4.015625, width: 29.333374, height: 23.934204 },
        center: { x: 16.000061, y: 15.982727 },
        insets: { top: 4.015625, right: 1.333252, bottom: 4.050171, left: 1.333374 },
        anchors: { frame: { x: 16, y: 16 }, ink: { x: 16.000061, y: 15.982727 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M16 27.95c-0.41667 0-0.86667-0.11667-1.33333-0.38333-3.25-1.81667-7.15-2.21667-10.4-1.5-1.86667 0.41666-2.93334-0.21667-2.93334-2.13334v-15.38333c0-1.21667 0.58334-2.26667 2-2.76667 4.16667-1.45 9.61667-0.58333 12.66667 2.06667 3.05-2.65 8.5-3.51667 12.66667-2.06667 1.41666 0.5 2 1.55 2 2.76667v15.38333c0 1.91667-1.06667 2.55-2.93334 2.13334-3.25-0.71667-7.15-0.31667-10.4 1.5-0.46666 0.26666-0.91666 0.38333-1.33333 0.38333z" fill="#D9691E"/> <path d="M4.51667 4.53333c3.93333-1.38333 9.41666 0.1 11.48333 3.31667v17.16667c-3.21667-2.06667-7.48333-2.5-11.9-1.76667v-18.11667c0-0.26666 0.15-0.5 0.41667-0.6z" fill="#F1E4CC"/> <path d="M27.5 4.53333c-3.95-1.38333-9.41667 0.1-11.5 3.31667v17.16667c3.23333-2.06667 7.5-2.5 11.91667-1.76667v-18.11667c0-0.26666-0.16667-0.5-0.41667-0.6z" fill="#FFF4E1"/>',
      ],
    })
    s.d(t, {}, { B: a })
  },
  WqPn(e, t, s) {
    let a = (0, s("xvF4").a)({
      name: "toolbox-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 2.668213, y: 1.835938, width: 14.663086, height: 16.330078 },
        visualBounds: { x: 2.668213, y: 1.835938, width: 14.663086, height: 16.330078 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.668213, y: 1.835938, width: 14.663086, height: 16.330078 },
        center: { x: 9.999756, y: 10.000977 },
        insets: { top: 1.835938, right: 2.668701, bottom: 1.833984, left: 2.668213 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 9.999756, y: 10.000977 },
          foreground: { x: 9.999756, y: 10.000977 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M11.25 11.42188c0.375 0 0.67188 0.29687 0.67188 0.65625 0 0.375-0.29688 0.67187-0.67188 0.67187h-2.5c-0.35937 0-0.67187-0.29687-0.67187-0.67187 0-0.35938 0.3125-0.65625 0.67187-0.65625h2.5z" fill="currentColor"/> <path d="M6.0625 2.85938c0.35938-1.10938 1.79688-1.39063 2.5625-0.5l1.23438 1.45312c0.03125 0.04688 0.07812 0.0625 0.125 0.0625l1.375 0.01563 0.0625-0.14063c0.14062-0.29687 0.25-0.53125 0.35937-0.73437 0.10938-0.20313 0.23438-0.39063 0.40625-0.5625 0.40625-0.39063 0.95313-0.60938 1.51563-0.60938 0.23437 0 0.46875 0.04688 0.6875 0.125 0.20312 0.07813 0.45312 0.17188 0.75 0.29688 0.32812 0.125 0.60937 0.23437 0.82812 0.34375 0.21875 0.10937 0.42188 0.21875 0.60938 0.40625 0.4375 0.42187 0.67187 1.01562 0.64062 1.625 0 0.25-0.07812 0.48437-0.15625 0.71875-0.09375 0.21875-0.21875 0.48437-0.35937 0.8125l-1.10938 2.39062c0.1875 0.03125 0.375 0.07813 0.5625 0.17188 0.40625 0.21875 0.73438 0.54687 0.9375 0.95312 0.14063 0.26563 0.1875 0.54688 0.21875 0.84375 0.01563 0.28125 0.01563 0.625 0.01563 1.03125v2.20313c0 0.64062 0 1.17187-0.03125 1.59375-0.03125 0.42187-0.10938 0.8125-0.29688 1.17187-0.28125 0.5625-0.73437 1.01563-1.3125 1.3125-0.35937 0.17188-0.73437 0.25-1.17187 0.28125-0.42188 0.04688-0.9375 0.04688-1.57813 0.04688h-5.875c-0.64062 0-1.15625 0-1.57812-0.04688-0.4375-0.03125-0.82813-0.10937-1.17188-0.28125-0.57812-0.29687-1.03125-0.75-1.3125-1.3125-0.1875-0.35937-0.26562-0.75-0.29687-1.17187-0.03125-0.42188-0.03125-0.95313-0.03125-1.59375v-2.20313c0-0.40625 0-0.75 0.01562-1.03125 0.03125-0.29687 0.07813-0.57812 0.21875-0.84375 0.20313-0.40625 0.53125-0.73437 0.9375-0.95312 0.0625-0.03125 0.125-0.04688 0.1875-0.07813l-0.75-0.5625c-0.9375-0.6875-0.76562-2.14062 0.3125-2.59375l1.76563-0.71875c0.04687-0.01562 0.07812-0.0625 0.09375-0.10937l0.60937-1.8125zM5.73438 9.82813c-0.4375 0-0.71875 0-0.9375 0.03125-0.20313 0.01562-0.29688 0.03125-0.34375 0.0625-0.15625 0.07812-0.28125 0.20312-0.35938 0.375-0.03125 0.04687-0.0625 0.125-0.07812 0.34375-0.01563 0.21875-0.01563 0.5-0.01563 0.92187v2.20313c0 0.67187 0 1.125 0.03125 1.48437 0.03125 0.34375 0.07813 0.53125 0.15625 0.67188 0.15625 0.3125 0.40625 0.57812 0.71875 0.73437 0.14063 0.0625 0.32813 0.125 0.6875 0.15625 0.34375 0.01563 0.8125 0.03125 1.46875 0.03125h5.875c0.65625 0 1.125-0.01562 1.46875-0.03125 0.35938-0.03125 0.54688-0.09375 0.6875-0.15625 0.3125-0.15625 0.5625-0.42187 0.71875-0.73437 0.07813-0.14063 0.125-0.32813 0.15625-0.67188 0.03125-0.35937 0.03125-0.8125 0.03125-1.48437v-2.20313c0-0.42187 0-0.70312-0.01562-0.92187-0.01563-0.21875-0.04688-0.29688-0.07813-0.34375-0.07812-0.17188-0.20312-0.29688-0.35937-0.375-0.04688-0.03125-0.14063-0.04688-0.34375-0.0625-0.21875-0.03125-0.5-0.03125-0.9375-0.03125h-8.53125zM7.60938 3.21875c-0.07813-0.09375-0.25-0.0625-0.28125 0.0625l-0.60938 1.8125c-0.14062 0.42188-0.45312 0.75-0.84375 0.90625l-1.76562 0.73438c-0.125 0.04687-0.14063 0.21875-0.04688 0.29687l1.54688 1.125c0.125 0.09375 0.23437 0.21875 0.32812 0.34375h5l-0.0625-0.15625c-0.125-0.42187-0.07812-0.875 0.15625-1.23437l1-1.625c0.07813-0.125-0.01562-0.26563-0.14062-0.26563l-1.90625-0.01562c-0.4375 0-0.85938-0.1875-1.14063-0.51563l-1.23437-1.46875zM13.70313 3.17188c-0.23438 0-0.4375 0.07812-0.59375 0.23437-0.03125 0.03125-0.07813 0.09375-0.15625 0.23438-0.0625 0.125-0.14063 0.28125-0.23438 0.5 0.625 0.42187 0.89063 1.29687 0.45313 2.03125l-1 1.625c-0.03125 0.04687-0.03125 0.09375-0.03125 0.14062l0.1875 0.5625h1.82812l1.34375-2.89062c0.14063-0.32813 0.25-0.54688 0.3125-0.73438 0.0625-0.15625 0.07813-0.25 0.07813-0.28125 0.01562-0.23437-0.07813-0.46875-0.25-0.625-0.03125-0.04687-0.09375-0.09375-0.25-0.17187-0.17188-0.07813-0.39063-0.17188-0.73438-0.29688-0.3125-0.125-0.51562-0.21875-0.6875-0.26562-0.15625-0.04688-0.23437-0.0625-0.26562-0.0625z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    s.d(t, {}, { O: a })
  },
}
//# sourceMappingURL=602903.e1ea369e78.js.map
