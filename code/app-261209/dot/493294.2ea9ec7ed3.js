export const __rspack_esm_ids = [493294]
export const __webpack_modules__ = {
  uoUU(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      i = n("RqCy"),
      l = n("JyQW"),
      o = n("fo2r"),
      s = n("PGrW"),
      c = n("AApV"),
      d = n("VsZQ"),
      u = n("Uokk"),
      p = n("To5n"),
      h = n("ASxG"),
      f = n("hOO0"),
      g = n("gBBO"),
      m = n("ygO2"),
      I = n("fUne"),
      y = n("mUDD"),
      _ = n("bVeK"),
      v = n("E6P3"),
      x = n("TjnS"),
      b = n("QWKd"),
      A = n("E1jd"),
      w = n("NnK8"),
      j = n("df05"),
      q = n("cuPz"),
      k = n("OWtl"),
      S = n("AWNZ"),
      D = n("BCL9"),
      C = n("gFPA")
    let P = h.Ikc({
      accountId: h.YjP(),
      userId: h.YjP(),
      dotId: h.YjP(),
      pluginIds: h.YOg(h.YjP()),
      returningFromAuth: h.zMY().optional(),
    })
    function M(e) {
      let t,
        n,
        i,
        s,
        h,
        g,
        x,
        A,
        k,
        D,
        C,
        P,
        M,
        O = (0, r.c)(68),
        { target: U, pluginIds: T, returningFromAuth: $ } = e,
        L = (0, d.A)(),
        G = (0, p.zy)(),
        F = (0, p.Zp)(),
        z = (0, o._U)(q.N6, U)
      ;(O[0] !== z.data?.installedIds
        ? ((t = z.data?.installedIds ?? []), (O[0] = z.data?.installedIds), (O[1] = t))
        : (t = O[1]),
        O[2] !== T || O[3] !== t ? ((n = new Set([...T, ...t])), (O[2] = T), (O[3] = t), (O[4] = n)) : (n = O[4]),
        O[5] !== n ? ((i = [...n]), (O[5] = n), (O[6] = i)) : (i = O[6]))
      let B = i
      O[7] !== B || O[8] !== z.data || O[9] !== U
        ? ((s = z.data && B.length ? { target: U, pluginIds: B } : void 0),
          (O[7] = B),
          (O[8] = z.data),
          (O[9] = U),
          (O[10] = s))
        : (s = O[10])
      let W = (0, o._U)(q.t_, s),
        K = B.length > 0
      O[11] !== K ? ((h = { enabled: K }), (O[11] = K), (O[12] = h)) : (h = O[12])
      let Y = (0, o._U)(j.Jb, U, h),
        Q = (0, o.Ul)(w.X),
        H = (0, c.useRef)(null),
        [V, Z] = (0, c.useState)(null),
        [X, J] = (0, c.useState)(!1),
        ee = W?.data,
        et = z.data,
        en =
          null != z.error ||
          W?.error != null ||
          (B.length > 0 &&
            (null != Y.error || (null != et && (!et.directConnectionsAvailable || null == et.workspaceConnections))))
      if (
        (O[13] !== et?.connections.connectorIds
          ? ((g = Array.from(et?.connections.connectorIds ?? [], f.$)),
            (O[13] = et?.connections.connectorIds),
            (O[14] = g))
          : (g = O[14]),
        O[15] !== et?.connections.items || O[16] !== et?.connections.items.filter || O[17] !== Y.data || O[18] !== g)
      ) {
        let e
        for (let t of ((x = new Set(g)),
        (k = new Set(et?.connections.items.filter(N).map(E))),
        (A = new Set()),
        O[22] !== Y.data ? ((e = Y.data ?? []), (O[22] = Y.data), (O[23] = e)) : (e = O[23]),
        e)) {
          if (null == t.capability) continue
          let e = (0, f.$)(t.connectorId)
          t.canUpdate ? x.add(e) : t.canDisconnect ? k.add(e) : A.add(e)
        }
        ;((O[15] = et?.connections.items),
          (O[16] = et?.connections.items.filter),
          (O[17] = Y.data),
          (O[18] = g),
          (O[19] = x),
          (O[20] = A),
          (O[21] = k))
      } else ((x = O[19]), (A = O[20]), (k = O[21]))
      O[24] !== L
        ? ((D = L.formatMessage({
            id: "sharedDot.creation.workspaceInstalledPlugin",
            defaultMessage: "Installed by your workspace",
          })),
          (O[24] = L),
          (O[25] = D))
        : (D = O[25])
      let ea = D
      O[26] !== et || O[27] !== Y
        ? ((C = et && (0, j.n_)(et.connections, Y.data)), (O[26] = et), (O[27] = Y), (O[28] = C))
        : (C = O[28])
      let er = C
      if (
        O[29] !== B ||
        O[30] !== x ||
        O[31] !== er ||
        O[32] !== ee ||
        O[33] !== Q ||
        O[34] !== z ||
        O[35] !== L ||
        O[36] !== et ||
        O[37] !== G.hash ||
        O[38] !== G.pathname ||
        O[39] !== G.search ||
        O[40] !== G.state ||
        O[41] !== F ||
        O[42] !== A ||
        O[43] !== T ||
        O[44] !== W ||
        O[45] !== $ ||
        O[46] !== V ||
        O[47] !== Y ||
        O[48] !== X ||
        O[49] !== U ||
        O[50] !== en ||
        O[51] !== k ||
        O[52] !== ea
      ) {
        M = Symbol.for("react.early_return_sentinel")
        e: {
          let e,
            t,
            n,
            r = Array.from(ee?.listings ?? []).flatMap((e) => {
              let [t, n] = e
              if (et && er && (0, q.n8)(n, et.workspaceInstalledIds, er.items, t)) return []
              let a = [...(n.connectorId ? [n.connectorId] : []), ...(0, q.LD)(n, (e) => x.has((0, f.$)(e)), Q)]
              if (
                a.every((e) => Q.has((0, f.$)(e))) ||
                (!n.connectorId && !et?.installedIds.has(t) && !et?.installedIds.has(n.id))
              )
                return []
              let r = a.filter((e) => !x.has((0, f.$)(e)))
              return [
                {
                  plugin: n,
                  connected: 0 === r.length,
                  hasUnverifiedShare: r.some((e) => A.has((0, f.$)(e))),
                  nextApp: r.find((e) => !Q.has((0, f.$)(e)) && !k.has((0, f.$)(e))),
                },
              ]
            }),
            i = r.find((e) => {
              let { plugin: t, nextApp: n } = e
              return null != V && t.id === V.pluginId && n === V.appId
            })
          O[55] !== G.state
            ? ((e = { ...G.state, orbitCreatedDotPluginSetup: void 0 }), (O[55] = G.state), (O[56] = e))
            : (e = O[56])
          let o = e
          O[57] !== G.hash || O[58] !== G.pathname || O[59] !== G.search
            ? ((t = { pathname: G.pathname, search: G.search, hash: G.hash }),
              (O[57] = G.hash),
              (O[58] = G.pathname),
              (O[59] = G.search),
              (O[60] = t))
            : (t = O[60])
          let s = t
          O[61] !== F || O[62] !== o || O[63] !== s
            ? ((n = function () {
                F(s, { replace: !0, state: o })
              }),
              (O[61] = F),
              (O[62] = o),
              (O[63] = s),
              (O[64] = n))
            : (n = O[64])
          let c = n,
            d = null != et && (0 === B.length || (null != ee && null != Y.data))
          if (!en && !d) {
            M = null
            break e
          }
          if (!en && (0 === r.length || (!X && !$ && r.every(R)))) {
            let e
            ;(O[65] !== o || O[66] !== s
              ? ((e = (0, a.jsx)(p.C5, { to: s, replace: !0, state: o })), (O[65] = o), (O[66] = s), (O[67] = e))
              : (e = O[67]),
              (M = e))
            break e
          }
          let h = en ? void 0 : i?.nextApp
          P = (0, a.jsx)(I.lG, {
            open: !0,
            onOpenChange: (e) => {
              e || (null != h ? (H.current ? H.current.dismiss() : Z(null)) : c())
            },
            widthHint: 480,
            autoFocusCloseButton: !0,
            children:
              null != h
                ? (0, a.jsx)(
                    b.i,
                    { ref: H, target: U, connectorId: h, creationPluginIds: T, onClose: () => Z(null) },
                    h,
                  )
                : (0, a.jsxs)(y.R4, {
                    size: "viewport",
                    children: [
                      (0, a.jsx)(y.OO, {
                        children: (0, a.jsx)(y.c7, {
                          title: (0, a.jsx)(I.L3, {
                            children: (0, a.jsx)(u.A, {
                              id: "sharedDot.creation.connectPlugins",
                              defaultMessage: "Connect your plugins",
                            }),
                          }),
                          subtitle: (0, a.jsx)(u.A, {
                            id: "sharedDot.creation.connectPluginsDescription",
                            defaultMessage: "Choose a plugin to connect it to your {dot}",
                            values: { dot: "dot" },
                          }),
                        }),
                      }),
                      (0, a.jsx)(y.OO, {
                        children: en
                          ? (0, a.jsx)(m.$, {
                              color: "ghost",
                              onClick: () => {
                                ;(W ? W.retry() : z.refetch(), Y.refetch())
                              },
                              children: (0, a.jsx)(u.A, {
                                id: "sharedDot.profile.connectionsLoadError",
                                defaultMessage: "Couldn\u2019t load connected accounts. Retry",
                              }),
                            })
                          : r.map((e) => {
                              let t,
                                { plugin: n, connected: r, nextApp: i, hasUnverifiedShare: o } = e
                              return (
                                (t = r
                                  ? (0, a.jsxs)("span", {
                                      role: "status",
                                      className: "flex items-center gap-1 text-sm",
                                      children: [
                                        (0, a.jsx)(_.ALZ, {}),
                                        (0, a.jsx)(u.A, {
                                          id: "sharedDot.creation.pluginConnected",
                                          defaultMessage: "Connected",
                                        }),
                                      ],
                                    })
                                  : null == i
                                    ? (0, a.jsx)(u.A, {
                                        id: "sharedDot.creation.pluginUnavailable",
                                        defaultMessage: "Couldn\u2019t verify connection",
                                      })
                                    : (0, a.jsx)(m.$, {
                                        color: "secondary",
                                        size: "toolbar",
                                        "aria-label": L.formatMessage(
                                          {
                                            id: "sharedDot.creation.connectNamedPlugin",
                                            defaultMessage: "Connect {pluginName}",
                                          },
                                          { pluginName: n.displayName },
                                        ),
                                        onClick: () => {
                                          ;(J(!0), Z({ pluginId: n.id, appId: i }))
                                        },
                                        children: (0, a.jsx)(u.A, {
                                          id: "sharedDot.creation.connectPlugin",
                                          defaultMessage: "Connect",
                                        }),
                                      })),
                                (0, a.jsx)(
                                  S.ic,
                                  {
                                    label: (0, a.jsxs)("span", {
                                      className: "flex min-w-0 items-center gap-1",
                                      children: [
                                        (0, a.jsx)("span", { className: "truncate", children: n.displayName }),
                                        et?.workspaceInstalledIds?.has(n.id) &&
                                          (0, a.jsx)(l.m, {
                                            content: ea,
                                            children: (0, a.jsx)("button", {
                                              type: "button",
                                              "aria-label": ea,
                                              className: "shrink-0 text-secondary",
                                              children: (0, a.jsx)(_.MEe, {}),
                                            }),
                                          }),
                                      ],
                                    }),
                                    description:
                                      o &&
                                      (0, a.jsx)(u.A, {
                                        id: "sharedDot.creation.connectionSharedBySomeoneElse",
                                        defaultMessage: "Someone shared a connection with this {dot}",
                                        values: { dot: "dot" },
                                      }),
                                    icon: n.logoPath
                                      ? (0, a.jsx)(v.R, {
                                          className: "size-5",
                                          alt: "",
                                          src: n.logoPath,
                                          fallback: (0, a.jsx)(_.wdY, {}),
                                        })
                                      : (0, a.jsx)(_.wdY, {}),
                                    control: t,
                                  },
                                  n.id,
                                )
                              )
                            }),
                      }),
                      (0, a.jsx)(y.Es, {
                        children: (0, a.jsx)(m.$, {
                          color: "primary",
                          onClick: c,
                          children: (0, a.jsx)(u.A, {
                            id: "sharedDot.creation.finishPluginSetup",
                            defaultMessage: "Done",
                          }),
                        }),
                      }),
                    ],
                  }),
          })
        }
        ;((O[29] = B),
          (O[30] = x),
          (O[31] = er),
          (O[32] = ee),
          (O[33] = Q),
          (O[34] = z),
          (O[35] = L),
          (O[36] = et),
          (O[37] = G.hash),
          (O[38] = G.pathname),
          (O[39] = G.search),
          (O[40] = G.state),
          (O[41] = F),
          (O[42] = A),
          (O[43] = T),
          (O[44] = W),
          (O[45] = $),
          (O[46] = V),
          (O[47] = Y),
          (O[48] = X),
          (O[49] = U),
          (O[50] = en),
          (O[51] = k),
          (O[52] = ea),
          (O[53] = P),
          (O[54] = M))
      } else ((P = O[53]), (M = O[54]))
      return M !== Symbol.for("react.early_return_sentinel") ? M : P
    }
    function R(e) {
      return e.connected
    }
    function E(e) {
      return (0, f.$)(e.connectorId)
    }
    function N(e) {
      return "direct" === e.source
    }
    n.d(
      t,
      {},
      {
        CreatedDotPluginSetup: function (e) {
          let t,
            n,
            l = (0, r.c)(20),
            { profile: c } = e,
            d = (0, i.gh)(k.u),
            u = (0, p.zy)(),
            h = (0, o.Ul)(D.ME),
            f = (0, s.L7)((0, i.WT)(C.T, c.id))
          if (null == h || !(0, x.bH)(c) || null == c.service_account_account_user_id) return null
          l[0] !== h.accountId || l[1] !== c.id || l[2] !== c.service_account_account_user_id
            ? ((t = { accountId: h.accountId, dotId: c.id, serviceAccountId: c.service_account_account_user_id }),
              (l[0] = h.accountId),
              (l[1] = c.id),
              (l[2] = c.service_account_account_user_id),
              (l[3] = t))
            : (t = l[3])
          let m = t
          if (
            l[4] !== h ||
            l[5] !== u.state?.orbitCreatedDotPluginSetup ||
            l[6] !== c.id ||
            l[7] !== c.service_account_account_user_id ||
            l[8] !== m
          ) {
            n = Symbol.for("react.early_return_sentinel")
            e: {
              let e = P.safeParse(u.state?.orbitCreatedDotPluginSetup).data
              if (null != e && (0, g.s)(e, h) && e.dotId === c.id) {
                n = (0, a.jsx)(
                  M,
                  { target: m, pluginIds: e.pluginIds, returningFromAuth: !0 === e.returningFromAuth },
                  JSON.stringify([e.accountId, e.userId, e.dotId, c.service_account_account_user_id]),
                )
                break e
              }
            }
            ;((l[4] = h),
              (l[5] = u.state?.orbitCreatedDotPluginSetup),
              (l[6] = c.id),
              (l[7] = c.service_account_account_user_id),
              (l[8] = m),
              (l[9] = n))
          } else n = l[9]
          if (n !== Symbol.for("react.early_return_sentinel")) return n
          if (f?.[0] != null) {
            let e,
              t,
              n = f[0]
            return (
              l[10] !== f || l[11] !== h || l[12] !== c.id || l[13] !== d
                ? ((e = () => (0, C.N)(d, h, c.id, f.slice(1))),
                  (l[10] = f),
                  (l[11] = h),
                  (l[12] = c.id),
                  (l[13] = d),
                  (l[14] = e))
                : (e = l[14]),
              l[15] !== n.displayName || l[16] !== n.id || l[17] !== e || l[18] !== m
                ? ((t = (0, a.jsx)(A.Pe, { target: m, pluginId: n.id, pluginName: n.displayName, onClose: e }, n.id)),
                  (l[15] = n.displayName),
                  (l[16] = n.id),
                  (l[17] = e),
                  (l[18] = m),
                  (l[19] = t))
                : (t = l[19]),
              t
            )
          }
          return null
        },
      },
    )
  },
  QoeD(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      i = n("RqCy"),
      l = n("PGrW"),
      o = n("AApV"),
      s = n("ho10"),
      c = n("VsZQ"),
      d = n("Uokk"),
      u = n("SPnB"),
      p = n("MM0V"),
      h = n("ygO2"),
      f = n("fUne"),
      g = n("mUDD"),
      m = n("zLIa"),
      I = n("OWtl"),
      y = n("odCE"),
      _ = n("VDGE"),
      v = n("gczs"),
      x = n("LBQ7"),
      b = n("nhrr")
    function A(e) {
      let t,
        n,
        u,
        x,
        A,
        j,
        q,
        k,
        S,
        D,
        C,
        P,
        M,
        R,
        E,
        N = (0, r.c)(118),
        { target: O, pluginId: U, pluginName: T, picker: $, onBack: L, onSavingChange: G, userId: F } = e,
        z = (0, i.gh)(I.u),
        B = (0, c.A)(),
        W = (0, o.useId)(),
        K = (0, l.L7)((0, i.WT)(v.jO, O.accountId)),
        Y = null != $
      N[0] !== U || N[1] !== Y || N[2] !== O.accountId || N[3] !== O.serviceAccountId || N[4] !== F
        ? ((t = {
            accountId: O.accountId,
            dotServiceAccountId: O.serviceAccountId,
            userId: F,
            pluginId: U,
            useFreshCache: Y,
          }),
          (N[0] = U),
          (N[1] = Y),
          (N[2] = O.accountId),
          (N[3] = O.serviceAccountId),
          (N[4] = F),
          (N[5] = t))
        : (t = N[5])
      let { data: Q, isStale: H, isFetchedAfterMount: V, error: Z, refetch: X, isFetching: J } = (0, i.S2)(v.XR, t),
        [ee, et] = (0, o.useState)(),
        [en, ea] = (0, o.useState)("editing"),
        er = (0, o.useRef)(null)
      !ee && Q && !Z && (V || ($ && !H)) && et(w(Q, O.serviceAccountId))
      let ei = "saving" === en,
        el = (K || !1) && null != ee && "saved" !== en
      N[6] !== ee || N[7] !== el || N[8] !== ei || N[9] !== en
        ? ((n = el && !ei && "conflict" !== en && "" !== ee.reason.trim()),
          (N[6] = ee),
          (N[7] = el),
          (N[8] = ei),
          (N[9] = en),
          (N[10] = n))
        : (n = N[10])
      let eo = n
      N[11] !== eo || N[12] !== ee || N[13] !== G || N[14] !== U || N[15] !== z || N[16] !== O || N[17] !== F
        ? ((u = function (e) {
            ;(e.preventDefault(),
              e.stopPropagation(),
              eo &&
                F &&
                ((er.current = er.current ?? crypto.randomUUID()),
                G?.(!0),
                ea("saving"),
                (0, v.DT)(z, {
                  target: O,
                  pluginId: U,
                  userId: F,
                  pending: ee.pending,
                  reason: ee.reason,
                  audience: ee.audience,
                  idempotencyKey: er.current,
                })
                  .then((e) => ea(e ? "saved" : "conflict"))
                  .catch((e) => ea(e instanceof _.fk && 409 === e.status ? "conflict" : "error"))
                  .finally(() => G?.(!1))))
          }),
          (N[11] = eo),
          (N[12] = ee),
          (N[13] = G),
          (N[14] = U),
          (N[15] = z),
          (N[16] = O),
          (N[17] = F),
          (N[18] = u))
        : (u = N[18])
      let es = u
      N[19] !== X || N[20] !== O.serviceAccountId
        ? ((x = async function () {
            let e = await X()
            e.isSuccess && (et(w(e.data, O.serviceAccountId)), (er.current = null), ea("editing"))
          }),
          (N[19] = X),
          (N[20] = O.serviceAccountId),
          (N[21] = x))
        : (x = N[21])
      let ec = x
      if (K)
        if (ee)
          if ("saved" === en) {
            let e,
              t = ee.pending ? "update" : "send"
            ;(N[27] !== t
              ? ((e = (0, a.jsx)(p.l, {
                  type: "success",
                  role: "status",
                  content: (0, a.jsx)(d.A, {
                    id: "sharedDot.connectionRequest.saved",
                    defaultMessage:
                      "{action, select, update {Your request has been updated} other {Request sent to your workspace admins}}",
                    values: { action: t },
                  }),
                })),
                (N[27] = t),
                (N[28] = e))
              : (e = N[28]),
              (A = e))
          } else {
            let e, t, n, r, i, l, o, s, c, u, h
            ;(N[29] !== ee.original || N[30] !== ee.pending
              ? ((e =
                  ee.original &&
                  (0, a.jsx)(p.l, {
                    content: (0, a.jsx)(d.A, {
                      id: "sharedDot.connectionRequest.previous",
                      defaultMessage:
                        "{state, select, pending {You already have a pending request for this connection. You can update it below} fulfilled {Your previous request was fulfilled. You can request another connection below} other {Your previous request was closed. You can request another connection below}}",
                      values: { state: ee.pending ? "pending" : ee.original.resolution },
                    }),
                  })),
                (N[29] = ee.original),
                (N[30] = ee.pending),
                (N[31] = e))
              : (e = N[31]),
              N[32] !== ee.original
                ? ((t =
                    ee.original?.closing_note &&
                    (0, a.jsx)("p", {
                      className: "text-sm whitespace-pre-wrap select-text",
                      children: ee.original.closing_note,
                    })),
                  (N[32] = ee.original),
                  (N[33] = t))
                : (t = N[33]))
            let f = $ ? "picker" : "dialog"
            N[34] !== f
              ? ((n = (0, a.jsx)(d.A, {
                  id: "sharedDot.connectionRequest.reason",
                  defaultMessage:
                    "{view, select, picker {What access does this {dot} need?} other {Why do you need this connection?}}",
                  values: { view: f, dot: "dot" },
                })),
                (N[34] = f),
                (N[35] = n))
              : (n = N[35])
            let g = !$
            ;(N[36] !== B || N[37] !== $
              ? ((r = $
                  ? void 0
                  : B.formatMessage({ id: "sharedDot.connectionRequest.placeholder", defaultMessage: "Add a reason" })),
                (N[36] = B),
                (N[37] = $),
                (N[38] = r))
              : (r = N[38]),
              N[39] !== ee
                ? ((i = (e) => et({ ...ee, reason: e.target.value })), (N[39] = ee), (N[40] = i))
                : (i = N[40]),
              N[41] !== ee.reason || N[42] !== ei || N[43] !== g || N[44] !== r || N[45] !== i
                ? ((l = (0, a.jsx)(m.TM, {
                    autoFocus: g,
                    required: !0,
                    rows: 4,
                    maxLength: 4e3,
                    disabled: ei,
                    value: ee.reason,
                    placeholder: r,
                    onChange: i,
                  })),
                  (N[41] = ee.reason),
                  (N[42] = ei),
                  (N[43] = g),
                  (N[44] = r),
                  (N[45] = i),
                  (N[46] = l))
                : (l = N[46]),
              N[47] !== l || N[48] !== n
                ? ((o = (0, a.jsxs)("label", {
                    className: "flex flex-col gap-2 text-sm font-medium text-default",
                    children: [n, l],
                  })),
                  (N[47] = l),
                  (N[48] = n),
                  (N[49] = o))
                : (o = N[49]),
              N[50] !== ee || N[51] !== ei || N[52] !== O.accountId
                ? ((s =
                    ee.audience &&
                    (0, a.jsx)(
                      b.f,
                      {
                        accountId: O.accountId,
                        disabled: ei,
                        value: ee.audience,
                        onChange: (e) => et({ ...ee, audience: e }),
                      },
                      ee.original?.revision,
                    )),
                  (N[50] = ee),
                  (N[51] = ei),
                  (N[52] = O.accountId),
                  (N[53] = s))
                : (s = N[53]),
              N[54] !== J || N[55] !== ec || N[56] !== en
                ? ((c =
                    "conflict" === en &&
                    (0, a.jsx)(p.l, {
                      type: "error",
                      role: "alert",
                      content: (0, a.jsx)(d.A, {
                        id: "sharedDot.connectionRequest.conflict",
                        defaultMessage:
                          "This request changed while you were editing. Reloading will discard your edits.",
                      }),
                      primaryCtaText: (0, a.jsx)(d.A, {
                        id: "sharedDot.connectionRequest.reload",
                        defaultMessage: "Reload request",
                      }),
                      isPrimaryCtaDisabled: J,
                      onPrimaryCtaClick: () => void ec(),
                    })),
                  (N[54] = J),
                  (N[55] = ec),
                  (N[56] = en),
                  (N[57] = c))
                : (c = N[57]),
              N[58] !== en
                ? ((u =
                    "error" === en &&
                    (0, a.jsx)(p.l, {
                      type: "error",
                      role: "alert",
                      content: (0, a.jsx)(d.A, {
                        id: "sharedDot.connectionRequest.error",
                        defaultMessage: "Couldn't save your request. Please try again",
                      }),
                    })),
                  (N[58] = en),
                  (N[59] = u))
                : (u = N[59]),
              N[60] !== o || N[61] !== s || N[62] !== c || N[63] !== u || N[64] !== e || N[65] !== t
                ? ((h = (0, a.jsxs)(a.Fragment, { children: [e, t, o, s, c, u] })),
                  (N[60] = o),
                  (N[61] = s),
                  (N[62] = c),
                  (N[63] = u),
                  (N[64] = e),
                  (N[65] = t),
                  (N[66] = h))
                : (h = N[66]),
              (A = h))
          }
        else {
          let e
          ;(N[23] !== Z || N[24] !== J || N[25] !== X
            ? ((e = Z
                ? (0, a.jsx)(p.l, {
                    type: "error",
                    role: "alert",
                    content: (0, a.jsx)(d.A, {
                      id: "sharedDot.workspaceDraft.loadError",
                      defaultMessage: "Couldn\u2019t load your request",
                    }),
                    primaryCtaText: (0, a.jsx)(d.A, { id: "sharedDot.workspaceDraft.retry", defaultMessage: "Retry" }),
                    isPrimaryCtaDisabled: J,
                    onPrimaryCtaClick: () => void X(),
                  })
                : (0, a.jsx)(y.j, {})),
              (N[23] = Z),
              (N[24] = J),
              (N[25] = X),
              (N[26] = e))
            : (e = N[26]),
            (A = e))
        }
      else {
        let e
        ;(N[22] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(d.A, {
              id: "sharedDot.workspaceDraft.unavailable",
              defaultMessage: "Workspace connection requests are unavailable.",
            })),
            (N[22] = e))
          : (e = N[22]),
          (A = e))
      }
      let ed = $ ? "back" : "cancel",
        eu = $ ? "outline" : "secondary",
        ep = $ ? "catalogAction" : void 0,
        eh = "saved" === en ? "done" : ed
      ;(N[67] !== eh
        ? ((j = (0, a.jsx)(d.A, {
            id: "sharedDot.connectionRequest.back",
            defaultMessage: "{action, select, done {Done} back {Back} other {Cancel}}",
            values: { action: eh },
          })),
          (N[67] = eh),
          (N[68] = j))
        : (j = N[68]),
        N[69] !== L || N[70] !== ei || N[71] !== eu || N[72] !== ep || N[73] !== j
          ? ((q = (0, a.jsx)(h.$, { type: "button", disabled: ei, onClick: L, color: eu, size: ep, children: j })),
            (N[69] = L),
            (N[70] = ei),
            (N[71] = eu),
            (N[72] = ep),
            (N[73] = j),
            (N[74] = q))
          : (q = N[74]),
        N[75] !== eo || N[76] !== ee || N[77] !== el || N[78] !== W || N[79] !== $ || N[80] !== ei
          ? ((k =
              el &&
              (0, a.jsx)(h.$, {
                type: "submit",
                form: W,
                color: "primary",
                disabled: !eo,
                loading: ei,
                size: $ ? "catalogAction" : void 0,
                className: $ ? "flex-1 justify-center" : void 0,
                children: $
                  ? (0, a.jsx)(d.A, {
                      id: "sharedDot.connectionRequest.pickerSubmit",
                      defaultMessage: "{action, select, update {Update request} other {Send request}}",
                      values: { action: ee.pending ? "update" : "send" },
                    })
                  : (0, a.jsx)(d.A, {
                      id: "sharedDot.connectionRequest.dialogSubmit",
                      defaultMessage: "{action, select, update {Save changes} other {Send}}",
                      values: { action: ee.pending ? "update" : "send" },
                    }),
              })),
            (N[75] = eo),
            (N[76] = ee),
            (N[77] = el),
            (N[78] = W),
            (N[79] = $),
            (N[80] = ei),
            (N[81] = k))
          : (k = N[81]),
        N[82] !== q || N[83] !== k
          ? ((S = (0, a.jsxs)(a.Fragment, { children: [q, k] })), (N[82] = q), (N[83] = k), (N[84] = S))
          : (S = N[84]))
      let ef = S,
        eg = String(!!$?.dotName),
        em = $?.dotName ?? ""
      N[85] !== T || N[86] !== eg || N[87] !== em
        ? ((D = (0, a.jsx)(d.A, {
            id: "sharedDot.connectionRequest.description",
            defaultMessage:
              "Ask a workspace admin to set up a {pluginName} connection for {hasDotName, select, true {{dotName}} other {this {dot}}}",
            values: { pluginName: T, hasDotName: eg, dotName: em, dot: "dot" },
          })),
          (N[85] = T),
          (N[86] = eg),
          (N[87] = em),
          (N[88] = D))
        : (D = N[88])
      let eI = D
      if ($) {
        let e, t, n, r, i, l
        N[89] !== ef
          ? ((e = (0, a.jsx)("div", {
              className: "-mx-5 flex items-center gap-3 border-t border-subtle px-5 pt-3",
              children: ef,
            })),
            (N[89] = ef),
            (N[90] = e))
          : (e = N[90])
        let o = e
        return (
          N[91] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, a.jsx)("h3", {
                className: "text-base font-medium text-default",
                "data-connection-request-heading": !0,
                tabIndex: -1,
                children: (0, a.jsx)(d.A, {
                  id: "sharedDot.connectionRequest.title",
                  defaultMessage: "Request a connection",
                }),
              })),
              (N[91] = t))
            : (t = N[91]),
          N[92] !== eI
            ? ((n = (0, a.jsxs)("div", {
                children: [t, (0, a.jsx)("p", { className: "mt-1 text-sm text-secondary", children: eI })],
              })),
              (N[92] = eI),
              (N[93] = n))
            : (n = N[93]),
          N[94] !== A || N[95] !== W || N[96] !== es || N[97] !== n
            ? ((r = (0, a.jsxs)("form", { id: W, onSubmit: es, className: "flex flex-col gap-4", children: [n, A] })),
              (N[94] = A),
              (N[95] = W),
              (N[96] = es),
              (N[97] = n),
              (N[98] = r))
            : (r = N[98]),
          N[99] !== o || N[100] !== $.footer
            ? ((i = $.footer ? (0, s.createPortal)(o, $.footer) : o), (N[99] = o), (N[100] = $.footer), (N[101] = i))
            : (i = N[101]),
          N[102] !== r || N[103] !== i
            ? ((l = (0, a.jsxs)(a.Fragment, { children: [r, i] })), (N[102] = r), (N[103] = i), (N[104] = l))
            : (l = N[104]),
          l
        )
      }
      return (
        N[105] === Symbol.for("react.memo_cache_sentinel")
          ? ((C = (0, a.jsx)(f.L3, {
              children: (0, a.jsx)(d.A, {
                id: "sharedDot.connectionRequest.dialogTitle",
                defaultMessage: "Request workspace connection",
              }),
            })),
            (N[105] = C))
          : (C = N[105]),
        N[106] !== eI
          ? ((P = (0, a.jsx)(g.OO, {
              children: (0, a.jsx)(g.c7, {
                titleSize: "base",
                subtitleSize: "sm",
                title: C,
                subtitle: (0, a.jsx)(f.rr, { children: eI }),
              }),
            })),
            (N[106] = eI),
            (N[107] = P))
          : (P = N[107]),
        N[108] !== A
          ? ((M = (0, a.jsx)(g.OO, { children: (0, a.jsx)("div", { className: "flex flex-col gap-4", children: A }) })),
            (N[108] = A),
            (N[109] = M))
          : (M = N[109]),
        N[110] !== ef
          ? ((R = (0, a.jsx)(g.OO, { children: (0, a.jsx)(g.Es, { children: ef }) })), (N[110] = ef), (N[111] = R))
          : (R = N[111]),
        N[112] !== W || N[113] !== es || N[114] !== P || N[115] !== M || N[116] !== R
          ? ((E = (0, a.jsxs)(g.R4, { as: "form", id: W, size: "viewport", onSubmit: es, children: [P, M, R] })),
            (N[112] = W),
            (N[113] = es),
            (N[114] = P),
            (N[115] = M),
            (N[116] = R),
            (N[117] = E))
          : (E = N[117]),
        E
      )
    }
    function w(e, t) {
      let n = e.request,
        a = n?.status === "open" ? n : null
      return { original: n, pending: a, reason: a?.reason ?? "", audience: (0, x.mc)(a, t, e.requested_people_enabled) }
    }
    n.d(
      t,
      {},
      {
        f: function (e) {
          let t,
            n,
            o = (0, r.c)(10),
            s = (0, l.L7)((0, i.yv)(u.o8)),
            { accountId: c, dotId: d, serviceAccountId: p } = e.target
          return (
            o[0] !== c || o[1] !== d || o[2] !== e.pluginId || o[3] !== p || o[4] !== s
              ? ((t = JSON.stringify([c, s, d, p, e.pluginId])),
                (o[0] = c),
                (o[1] = d),
                (o[2] = e.pluginId),
                (o[3] = p),
                (o[4] = s),
                (o[5] = t))
              : (t = o[5]),
            o[6] !== e || o[7] !== t || o[8] !== s
              ? ((n = (0, a.jsx)(A, { ...e, userId: s }, t)), (o[6] = e), (o[7] = t), (o[8] = s), (o[9] = n))
              : (n = o[9]),
            n
          )
        },
      },
    )
  },
  gczs(e, t, n) {
    var a = n("RqCy"),
      r = n("SPnB"),
      i = n("Kwur"),
      l = n("LBQ7"),
      o = n("liTb"),
      s = n("OWtl"),
      c = n("OMIV"),
      d = n("rvFo")
    let u = (0, a.Q8)(s.u, (e, t, { get: n }) =>
      e.derived$(null, () => {
        let e = n(r.PO)
        return (
          n(c.JW, "853110088") &&
          "allowed" === n(r.m0).status &&
          !e.accountLoading &&
          "workspace" === e.accountStructure &&
          e.accountId === t &&
          n(r.chatGptAuthenticatedAccountId$) === t &&
          null != n(r.o8) &&
          n(c.JW, "971852422") &&
          n(c.JW, "2653599419")
        )
      }),
    )
    function p(e, { accountId: t, userId: n }) {
      if (null == n || e.get(r.o8) !== n || !e.get(u, t))
        throw Error("Authenticated request identity changed or is unavailable")
      return n
    }
    function h(e) {
      if (!e.dotServiceAccountId) throw Error("A Dot service account is required")
      return {
        request_type: "workspace_connection",
        target_id: e.pluginId,
        dot_service_account_id: e.dotServiceAccountId,
      }
    }
    let f = (0, a.vU)(s.u, (e, { get: t, scope: n }) => ({
      enabled: t(u, e.accountId) && null != e.userId && t(r.o8) === e.userId,
      queryKey: ["dot-workspace-connection-request", e.accountId, e.pluginId, e.userId, e.dotServiceAccountId],
      queryFn: async ({ signal: t }) => {
        let a = () => p(n, e),
          r = await i.Request.safePost("/admin-requests", {
            additionalHeaders: { "x-openai-use-sheep": "1" },
            expectedIdentity: { accountId: e.accountId, userId: a() },
            requestBody: { request: { operation: "get_latest", subject: h(e) } },
            signal: t,
            retry: !1,
            assertRequestCurrent: a,
          })
        return (t.throwIfAborted(), a(), r)
      },
      refetchOnMount: !!e.useFreshCache || "always",
      refetchOnWindowFocus: "always",
      retry: !1,
      staleTime: d.D.ONE_MINUTE,
    }))
    n.d(
      t,
      {},
      {
        DT: async function (e, t) {
          let { target: n, pluginId: a, userId: r, pending: s, audience: c } = t,
            d = { accountId: n.accountId, dotServiceAccountId: n.serviceAccountId, pluginId: a, userId: r },
            u = () => {
              ;(t.assertCurrent?.(), p(e, d))
            },
            g = h(d),
            m = t.reason.trim(),
            I = (0, l.p6)(c, s)
          u()
          let y = await i.Request.safePost("/admin-requests", {
            additionalHeaders: { "x-openai-use-sheep": "1" },
            expectedIdentity: { accountId: n.accountId, userId: r },
            assertRequestCurrent: u,
            retry: !1,
            requestBody: {
              request: s
                ? { operation: "update", request_id: s.id, revision: s.revision, reason: m, ...I }
                : {
                    operation: "create",
                    subject: g,
                    idempotency_key: t.idempotencyKey,
                    origin_url: `https://chatgpt.com${(0, o.xP)(n.dotId)}`,
                    reason: m,
                    ...I,
                  },
            },
          })
          if ((u(), !y.request)) throw Error("Request response is missing")
          return (await e.query.cancel(f, d), u(), e.query.setData(f, d, y), (0, l.Qz)(y.request, m, c))
        },
        Es: p,
        XR: f,
        jO: u,
      },
    )
  },
  nhrr(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      i = n("RqCy"),
      l = n("PGrW"),
      o = n("AApV"),
      s = n("VsZQ"),
      c = n("Uokk"),
      d = n("SPnB"),
      u = n("ygO2"),
      p = n("bVeK"),
      h = n("NRR1"),
      f = n("rTPf"),
      g = n("OWtl"),
      m = n("Z1L7"),
      I = n("ENs9"),
      y = n("wuZu"),
      _ = n("IZAr")
    let v = (0, i.Q8)(g.u, (e, t, { get: n }) =>
      e.derived$(null, () => t.map(({ id: e, label: t }) => t ?? n(f.xW, e))),
    )
    function x(e) {
      return { ...(0, m.xP)(e), id: e.account_user_id }
    }
    function b(e) {
      let { id: t } = e
      return t
    }
    n.d(
      t,
      {},
      {
        f: function (e) {
          let t,
            n,
            g,
            m,
            A,
            w,
            j,
            q,
            k,
            S,
            D,
            C,
            P,
            M = (0, r.c)(52),
            { accountId: R, value: E, onChange: N, disabled: O } = e,
            U = (0, s.A)(),
            [T, $] = (0, o.useState)(E.length > 0),
            [L, G] = (0, o.useState)(""),
            F = (0, l.L7)((0, i.yv)(d.Kw)),
            z = (0, l.L7)((0, i.yv)(d.o8)),
            B = (0, l.L7)((0, i.yv)(h.DO)) === R,
            W = E.length >= 20
          M[0] !== B || M[1] !== W || M[2] !== O || M[3] !== L
            ? ((t = !B || W || O ? "" : L.trim()), (M[0] = B), (M[1] = W), (M[2] = O), (M[3] = L), (M[4] = t))
            : (t = M[4])
          let { data: K, isEnabled: Y, isError: Q } = (0, i.S2)(f.DC, t)
          M[5] !== B || M[6] !== E ? ((n = B ? E : []), (M[5] = B), (M[6] = E), (M[7] = n)) : (n = M[7])
          let H = (0, l.L7)((0, i.WT)(v, n))
          if (!T) {
            let e, t, n, r
            return (
              M[8] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = () => $(!0)),
                  (t = (0, a.jsx)(p.D_h, {})),
                  (n = (0, a.jsx)(c.A, {
                    id: "sharedDot.connectionRequest.addAudience",
                    defaultMessage: "Add people",
                  })),
                  (M[8] = e),
                  (M[9] = t),
                  (M[10] = n))
                : ((e = M[8]), (t = M[9]), (n = M[10])),
              M[11] !== O
                ? ((r = (0, a.jsxs)(u.$, {
                    type: "button",
                    color: "ghostSecondary",
                    className: "self-start",
                    disabled: O,
                    onClick: e,
                    children: [t, n],
                  })),
                  (M[11] = O),
                  (M[12] = r))
                : (r = M[12]),
              r
            )
          }
          M[13] !== U
            ? ((g = U.formatMessage({
                id: "sharedDot.connectionRequest.people",
                defaultMessage: "Who else might need access?",
              })),
              (M[13] = U),
              (M[14] = g))
            : (g = M[14])
          let V = g
          M[15] !== E ? ((m = new Set(E.map(b))), (M[15] = E), (M[16] = m)) : (m = M[16])
          let Z = m,
            X = !B || !Y || Q
          M[17] !== F || M[18] !== K || M[19] !== z || M[20] !== Z || M[21] !== X
            ? ((A = X
                ? []
                : K?.filter((e) => e.id !== z && e.account_user_id !== F && !Z.has(e.account_user_id)).map(x)),
              (M[17] = F),
              (M[18] = K),
              (M[19] = z),
              (M[20] = Z),
              (M[21] = X),
              (M[22] = A))
            : (A = M[22])
          let J = A,
            ee = X ? "error" : "empty"
          ;(M[23] !== V
            ? ((w = (0, a.jsx)("span", { className: "font-medium text-default", children: V })),
              (M[23] = V),
              (M[24] = w))
            : (w = M[24]),
            M[25] !== U
              ? ((j = U.formatMessage({
                  id: "sharedDot.connectionRequest.peoplePlaceholder",
                  defaultMessage: "Search by name or email",
                })),
                (M[25] = U),
                (M[26] = j))
              : (j = M[26]))
          let et = W ? "limit" : ee
          return (
            M[27] !== et
              ? ((q = (0, a.jsx)(c.A, {
                  id: "sharedDot.connectionRequest.searchStatus",
                  defaultMessage:
                    "{status, select, limit {You can add up to {limit} people.} error {Couldn\u2019t search workspace members.} other {No matching workspace members}}",
                  values: { status: et, limit: 20 },
                })),
                (M[27] = et),
                (M[28] = q))
              : (q = M[28]),
            M[29] !== N || M[30] !== E
              ? ((k = (e) => {
                  let { id: t, label: n } = e
                  return N([...E, { id: t, label: n }])
                }),
                (M[29] = N),
                (M[30] = E),
                (M[31] = k))
              : (k = M[31]),
            M[32] !== O || M[33] !== J || M[34] !== V || M[35] !== L || M[36] !== k || M[37] !== j || M[38] !== q
              ? ((S = (0, a.jsx)(I.X, {
                  ariaLabel: V,
                  disabled: O,
                  loadingSize: "compact",
                  query: L,
                  onQueryChange: G,
                  placeholder: j,
                  options: J,
                  emptyMessage: q,
                  onSelectOption: k,
                })),
                (M[32] = O),
                (M[33] = J),
                (M[34] = V),
                (M[35] = L),
                (M[36] = k),
                (M[37] = j),
                (M[38] = q),
                (M[39] = S))
              : (S = M[39]),
            M[40] !== O || M[41] !== U || M[42] !== H || M[43] !== N || M[44] !== V || M[45] !== E
              ? ((D =
                  E.length > 0 &&
                  (0, a.jsx)(_.p, {
                    variant: "selection",
                    title: V,
                    children: E.map((e, t) => {
                      let { id: n, label: r } = e,
                        i =
                          H[t] ??
                          r ??
                          U.formatMessage(
                            { id: "sharedDot.connectionRequest.unavailablePerson", defaultMessage: "Member {number}" },
                            { number: t + 1 },
                          )
                      return (0, a.jsx)(
                        y.h,
                        {
                          size: "compact",
                          label: i,
                          colorKey: n,
                          trailingContent: (0, a.jsx)(u.$, {
                            type: "button",
                            color: "ghostSecondary",
                            size: "icon",
                            disabled: O,
                            "aria-label": U.formatMessage(
                              { id: "sharedDot.connectionRequest.removePerson", defaultMessage: "Remove {name}" },
                              { name: i },
                            ),
                            onClick: () => N(E.filter((e) => e.id !== n)),
                            children: (0, a.jsx)(p.Gmf, {}),
                          }),
                        },
                        n,
                      )
                    }),
                  })),
                (M[40] = O),
                (M[41] = U),
                (M[42] = H),
                (M[43] = N),
                (M[44] = V),
                (M[45] = E),
                (M[46] = D))
              : (D = M[46]),
            M[47] === Symbol.for("react.memo_cache_sentinel")
              ? ((C = (0, a.jsx)("p", {
                  className: "text-secondary",
                  children: (0, a.jsx)(c.A, {
                    id: "sharedDot.connectionRequest.audienceHelp",
                    defaultMessage: "You\u2019re already included. Admins decide who gets access.",
                  }),
                })),
                (M[47] = C))
              : (C = M[47]),
            M[48] !== S || M[49] !== D || M[50] !== w
              ? ((P = (0, a.jsxs)("div", { className: "flex min-w-0 flex-col gap-2 text-sm", children: [w, S, D, C] })),
                (M[48] = S),
                (M[49] = D),
                (M[50] = w),
                (M[51] = P))
              : (P = M[51]),
            P
          )
        },
      },
    )
  },
  LBQ7(e, t, n) {
    var a = n("SZCv"),
      r = n.n(a)
    function i(e, t) {
      if (null == e) return null
      let n = e.map(({ id: e }) => e)
      return r()(n, t?.requested_account_user_ids ?? []) ? null : { requested_account_user_ids: n }
    }
    n.d(
      t,
      {},
      {
        Qz: function (e, t, n) {
          return "open" === e.status && e.reason === t && null == i(n, e)
        },
        mc: function (e, t, n) {
          return t && !0 === n ? (e?.requested_account_user_ids ?? []).map((e) => ({ id: e })) : null
        },
        p6: i,
      },
    )
  },
  QWKd(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      i = n("fo2r"),
      l = n("meUz"),
      o = n("To5n"),
      s = n("JAom"),
      c = n("OiCI"),
      d = n("SPnB"),
      u = n("UERl"),
      p = n("cuPz"),
      h = n("OWtl"),
      f = n("ecE5"),
      g = n("ml8p")
    n.d(
      t,
      {},
      {
        i: function (e) {
          let t,
            n,
            m,
            I,
            y,
            _,
            v,
            x,
            b,
            A = (0, r.c)(44),
            {
              target: w,
              connectorId: j,
              onConnected: q,
              oauthReturnState: k,
              creationPluginIds: S,
              chatSetup: D,
              ref: C,
              onClose: P,
            } = e,
            M = (0, i.gh)(h.u),
            R = (0, i.Ul)(d.chatGptAuthenticatedUserId$),
            E = (0, i.Ul)(p.oY),
            N = (0, o.zy)(),
            { markAppConnectOAuthPending: O } = (0, s.ZN)(),
            { accountId: U, dotId: T, serviceAccountId: $ } = w
          if (null == $ || null == R || null == E) return null
          A[0] !== U || A[1] !== E || A[2] !== M || A[3] !== w || A[4] !== R
            ? ((t = () =>
                M.get(d.chatGptAuthenticatedAccountId$) === U &&
                M.get(c.tT) === U &&
                M.get(d.chatGptAuthenticatedUserId$) === R &&
                M.get(p.oY) === E &&
                (0, g.oo)(M, w)),
              (A[0] = U),
              (A[1] = E),
              (A[2] = M),
              (A[3] = w),
              (A[4] = R),
              (A[5] = t))
            : (t = A[5])
          let L = t,
            G = null != S
          return (
            A[6] !== j
              ? ((n = { connectorId: j, productSku: "CODEX", oauthReferrer: "dot_shared_connections" }),
                (A[6] = j),
                (A[7] = n))
              : (n = A[7]),
            A[8] !== U || A[9] !== E
              ? ((m = { accountId: U, userId: E }), (A[8] = U), (A[9] = E), (A[10] = m))
              : (m = A[10]),
            A[11] !== L ? ((I = () => Promise.resolve(L())), (A[11] = L), (A[12] = I)) : (I = A[12]),
            A[13] !== L || A[14] !== q || A[15] !== M.query || A[16] !== w
              ? ((y = async () => {
                  ;(await M.query.invalidate(p.N6, w), L() && (await q?.()))
                }),
                (A[13] = L),
                (A[14] = q),
                (A[15] = M.query),
                (A[16] = w),
                (A[17] = y))
              : (y = A[17]),
            A[18] !== U ||
            A[19] !== D ||
            A[20] !== S ||
            A[21] !== T ||
            A[22] !== N.pathname ||
            A[23] !== N.search ||
            A[24] !== O ||
            A[25] !== k?.failureState ||
            A[26] !== k?.successState ||
            A[27] !== $ ||
            A[28] !== R
              ? ((_ = (e) => {
                  let t = { accountId: U, userId: R, dotId: T },
                    n = {
                      [null == S ? "orbitSharedDotPluginSetup" : "orbitCreatedDotPluginSetup"]:
                        null == S ? t : { ...t, pluginIds: S, returningFromAuth: !0 },
                    }
                  O({
                    ...e,
                    hostId: l.iwv,
                    returnTo: N.pathname + N.search,
                    resumeTarget: {
                      kind: "service-account",
                      accountId: U,
                      serviceAccountId: $,
                      ...(D?.reference && {
                        sharedDotConnectionSetup: {
                          userId: R,
                          dotId: T,
                          reference: D.reference,
                          pluginId: D.pluginId,
                          action: D.action,
                        },
                      }),
                      locationState:
                        null != D
                          ? void 0
                          : { successState: { ...k?.successState, ...n }, failureState: { ...k?.failureState, ...n } },
                    },
                  })
                }),
                (A[18] = U),
                (A[19] = D),
                (A[20] = S),
                (A[21] = T),
                (A[22] = N.pathname),
                (A[23] = N.search),
                (A[24] = O),
                (A[25] = k?.failureState),
                (A[26] = k?.successState),
                (A[27] = $),
                (A[28] = R),
                (A[29] = _))
              : (_ = A[29]),
            A[30] !== P
              ? ((v = (e) => {
                  e || P()
                }),
                (A[30] = P),
                (A[31] = v))
              : (v = A[31]),
            A[32] === Symbol.for("react.memo_cache_sentinel") ? ((x = (0, a.jsx)(u.Y, {})), (A[32] = x)) : (x = A[32]),
            A[33] !== j ||
            A[34] !== C ||
            A[35] !== $ ||
            A[36] !== G ||
            A[37] !== n ||
            A[38] !== m ||
            A[39] !== I ||
            A[40] !== y ||
            A[41] !== _ ||
            A[42] !== v
              ? ((b = (0, a.jsx)(f.Z, {
                  ref: C,
                  embedded: G,
                  app: null,
                  connectorId: j,
                  appConnectOptions: n,
                  allowBrowserFallback: !1,
                  expectedIdentity: m,
                  hostId: l.iwv,
                  serviceAccountId: $,
                  postConnectSource: null,
                  beforeConnect: I,
                  onConnected: y,
                  waitForConnectedHandler: !0,
                  onOAuthStarted: _,
                  onOpenChange: v,
                  connectionDisclosure: x,
                })),
                (A[33] = j),
                (A[34] = C),
                (A[35] = $),
                (A[36] = G),
                (A[37] = n),
                (A[38] = m),
                (A[39] = I),
                (A[40] = y),
                (A[41] = _),
                (A[42] = v),
                (A[43] = b))
              : (b = A[43]),
            b
          )
        },
      },
    )
  },
  ml8p(e, t, n) {
    var a = n("SPnB"),
      r = n("SGsN"),
      i = n("svjy"),
      l = n("TjnS"),
      o = n("TYK1"),
      s = n("cuPz")
    function c(e, t) {
      let n = e.query.getData(o.jC, t.dotId)
      return null != n && n.service_account_account_user_id === t.serviceAccountId && (0, l.bH)(n)
    }
    n.d(
      t,
      {},
      {
        eT: async function (e, t, n, l, o) {
          let c = () =>
            e.get(a.chatGptAuthenticatedUserId$) === l && e.get(a.chatGptAuthenticatedAccountId$) === t.accountId
          if (null != n.id && null != l && c())
            try {
              ;(o?.(), await (0, s.At)(e, { ...t, pluginId: n.id }))
            } catch {
              c() &&
                e
                  .get(r.Id)
                  .danger(
                    e
                      .get(i.g)
                      .formatMessage(
                        {
                          id: "sharedDot.profile.removePluginError",
                          defaultMessage: "Couldn\u2019t remove {pluginName}",
                          description: "Error shown when removing a named plugin from a shared dot fails",
                        },
                        { pluginName: n.displayName },
                      ),
                    { errorAnalytics: { toastId: "sharedDot.profile.removePluginError" } },
                  )
            }
        },
        oo: c,
        ye: function (e, t) {
          if (!c(e, t)) throw new DOMException("Dot access changed", "AbortError")
        },
      },
    )
  },
  UERl(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      i = n("Uokk"),
      l = n("MM0V"),
      o = n("bVeK")
    n.d(
      t,
      {},
      {
        Y: function (e) {
          let t,
            n = (0, r.c)(2),
            { multipleAccounts: s } = e,
            c = void 0 !== s && s
          return (
            n[0] !== c
              ? ((t = (0, a.jsx)(l.l, {
                  type: "warning",
                  variant: "callout",
                  layout: "verticalIcon",
                  Icon: o.Ko7,
                  role: "alert",
                  content: c
                    ? (0, a.jsx)(i.A, {
                        id: "sharedDot.creation.multipleConnectionDisclosure",
                        defaultMessage: "Anyone this {dot} is shared with can ask it to use these connected accounts",
                        values: { dot: "dot" },
                      })
                    : (0, a.jsx)(i.A, {
                        id: "sharedDot.profile.pluginConnectionDisclosure",
                        defaultMessage: "Anyone this {dot} is shared with can ask it to use this connected account",
                        values: { dot: "dot" },
                      }),
                })),
                (n[0] = c),
                (n[1] = t))
              : (t = n[1]),
            t
          )
        },
      },
    )
  },
  E1jd(e, t, n) {
    n.d(t, { np: () => C, Y2: () => D, Pe: () => P })
    var a = n("alUj"),
      r = n("niyd"),
      i = n("RqCy"),
      l = n("fkqc"),
      o = n("dacT")
    let s = (0, n("xvF4").a)({
      name: "dot-blossie-regular-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 0.916992, y: 0.916992, width: 14.166199, height: 14.166016 },
        visualBounds: { x: 0.916992, y: 0.916992, width: 14.166199, height: 14.166016 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 0.916992, y: 0.916992, width: 14.166199, height: 14.166016 },
        center: { x: 8.000092, y: 8 },
        insets: { top: 0.916992, right: 0.916809, bottom: 0.916992, left: 0.916992 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8.000092, y: 8 }, foreground: { x: 8.000092, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M5.7375 6.1c0.5375 0 1.05 0.1875 1.4375 0.5375 0.175 0.15 0.25 0.35 0.25 0.5625 0 0.4125-0.325 0.75-0.75 0.75-0.175 0-0.35-0.0625-0.4875-0.1875-0.1125-0.1-0.275-0.1625-0.45-0.1625-0.0375 0-0.075 0-0.125 0.0125-0.225 0.0375-0.4 0.175-0.4875 0.3375-0.1375 0.25-0.3875 0.3875-0.6625 0.3875-0.4125 0-0.75-0.3375-0.75-0.75 0-0.125 0.0375-0.25 0.1-0.3625 0.3875-0.7 1.1375-1.125 1.925-1.125z" fill="currentColor"/> <path d="M10.0625 5.1375c0.5375 0 1.05 0.1875 1.4375 0.5375 0.1625 0.1375 0.25 0.35 0.25 0.5625 0 0.4125-0.3375 0.75-0.75 0.75-0.175 0-0.35-0.0625-0.4875-0.1875-0.1125-0.1-0.275-0.1625-0.45-0.1625-0.0375 0-0.0875 0-0.125 0.0125-0.225 0.0375-0.4 0.175-0.4875 0.3375-0.1375 0.25-0.3875 0.3875-0.6625 0.3875-0.4125 0-0.75-0.3375-0.75-0.75 0-0.125 0.0375-0.25 0.1-0.3625 0.375-0.7 1.1375-1.125 1.925-1.125z" fill="currentColor"/> <path d="M7.125 0.9125c0.9 0 1.7 0.35 2.3625 0.925 0.225-0.05 0.4625-0.0625 0.7125-0.0625 1.0375 0 2.125 0.375 2.8875 1.1375 0.7625 0.7625 1.1375 1.75 1.1375 2.75 0 0.225-0.025 0.4625-0.0625 0.6875 0.5875 0.6875 0.925 1.575 0.925 2.5 0 1.65-1.0375 3.1-2.575 3.6625-0.5625 1.5375-2.0125 2.575-3.6625 2.575-0.925 0-1.8125-0.3375-2.5-0.925-0.225 0.0375-0.4625 0.0625-0.6875 0.0625-2.15 0-3.8875-1.7375-3.8875-3.8875 0-0.2375 0.0125-0.4625 0.0625-0.6875-0.5875-0.6875-0.925-1.575-0.925-2.5 0-1.65 1.0375-3.1 2.575-3.6625 0.55-1.525 2.0125-2.575 3.6375-2.575zM7.125 2.4125c-0.2 0-0.3875 0.0375-0.6 0.0875-0.875 0.2375-1.5125 0.925-1.7125 1.7625l-0.1 0.45-0.45 0.1c-1.0875 0.2625-1.85 1.225-1.85 2.3375 0 0.6625 0.2875 1.2875 0.75 1.7375l0.3375 0.3125c-0.125 0.4125-0.225 0.7125-0.225 1.1375 0 1.3125 1.0625 2.3875 2.3875 2.3875 0.425 0 0.725-0.1 1.1375-0.225l0.3125 0.325c0.45 0.475 1.075 0.7625 1.7375 0.7625 0.2125 0 0.4125-0.025 0.625-0.0875 0.875-0.2375 1.5125-0.925 1.7125-1.7625l0.1-0.45 0.45-0.1c1.0875-0.2625 1.85-1.225 1.85-2.3375 0-0.6625-0.2875-1.2875-0.7625-1.7375l-0.325-0.3125c0.125-0.4125 0.225-0.7125 0.225-1.1375 0-0.6125-0.2375-1.225-0.7-1.6875-0.4625-0.4625-1.1625-0.7-1.8375-0.7-0.4375 0-0.7125 0.1-1.15 0.225l-0.325-0.3375c-0.4625-0.475-0.9875-0.75-1.5875-0.75z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var c = n("fo2r"),
      d = n("PGrW"),
      u = n("AApV"),
      p = n("H5Qk"),
      h = n("VsZQ"),
      f = n("Uokk"),
      g = n("ygO2"),
      m = n("fUne"),
      I = n("MrQ5"),
      y = n("Ot7V"),
      _ = n("bVeK"),
      v = n("SGsN"),
      x = n("QoeD"),
      b = n("gczs"),
      A = n("KOIp"),
      w = n("zlpj"),
      j = n("mYWF"),
      q = n("OWtl"),
      k = n("BSnr")
    let S = (0, p.YK)({
      workspace: { id: "sharedDot.connections.workspace", defaultMessage: "Workspace connections" },
      personal: { id: "sharedDot.connections.personal", defaultMessage: "Personal connections" },
      request: { id: "sharedDot.connections.request", defaultMessage: "Request" },
      add: { id: "sharedDot.connections.add", defaultMessage: "Add" },
      requestLabel: { id: "sharedDot.connections.requestLabel", defaultMessage: "Request workspace connection" },
      addLabel: { id: "sharedDot.connections.addLabel", defaultMessage: "Add personal connection" },
    })
    function D(e) {
      let t,
        n,
        o,
        s,
        p,
        m,
        I,
        _,
        x,
        D,
        C,
        M,
        R,
        E = (0, r.c)(58),
        {
          accountId: N,
          target: O,
          source: U,
          plugin: T,
          disabled: $,
          onRefresh: L,
          onDraftRequest: G,
          children: F,
        } = e,
        z = (0, c.gh)(q.u),
        B = (0, h.A)(),
        [W, K] = (0, u.useState)(!1),
        [Y, Q] = (0, u.useState)(!1),
        [H, V] = (0, u.useState)(null),
        Z = "workspace" === U,
        X = (0, d.No)((0, i.WT)(Z ? b.jO : null, N))
      E[0] !== Z ? ((t = (e) => (Z ? (0, A.aU)(e) : null != e.connectorId)), (E[0] = Z), (E[1] = t)) : (t = E[1])
      let J = t
      E[2] !== J || E[3] !== G || E[4] !== T || E[5] !== X || E[6] !== O?.serviceAccountId || E[7] !== Z
        ? ((n = (!Z || (X && (O?.serviceAccountId != null || null != G))) && (null == T || J(T))),
          (E[2] = J),
          (E[3] = G),
          (E[4] = T),
          (E[5] = X),
          (E[6] = O?.serviceAccountId),
          (E[7] = Z),
          (E[8] = n))
        : (n = E[8])
      let ee = n
      E[9] !== N || E[10] !== ee || E[11] !== T || E[12] !== O || E[13] !== Z
        ? ((o =
            Z && ee && O?.serviceAccountId != null && T?.id != null
              ? { accountId: N, dotServiceAccountId: O.serviceAccountId, pluginId: T.id }
              : null),
          (E[9] = N),
          (E[10] = ee),
          (E[11] = T),
          (E[12] = O),
          (E[13] = Z),
          (E[14] = o))
        : (o = E[14])
      let et = (0, c._U)(A._d, o)
      E[15] !== et || E[16] !== B || E[17] !== Z
        ? ((s = et ? B.formatMessage(A.nX) : B.formatMessage(Z ? S.requestLabel : S.addLabel)),
          (E[15] = et),
          (E[16] = B),
          (E[17] = Z),
          (E[18] = s))
        : (s = E[18])
      let en = s
      E[19] !== B || E[20] !== G || E[21] !== z || E[22] !== Z
        ? ((p = async function (e) {
            if (Z) null != G && (0, A.aU)(e) ? G(e) : V(e)
            else if (null != e.connectorId) {
              try {
                let t = await (0, j.Hd)(z, { appId: e.connectorId, appName: e.displayName, pluginId: e.id })
                if (
                  (t.searchParams.set("no_universal_links", "1"),
                  (0, y.E0)({
                    href: t.href,
                    disposition: "new-tab",
                    openTarget: "external-browser",
                    openAsWebsite: !0,
                    initiator: "open_in_browser_bridge",
                  }))
                )
                  return void Q(!0)
              } catch {}
              z.get(v.Id).warning(
                B.formatMessage({
                  id: "sharedDot.connections.settingsError",
                  defaultMessage: "Couldn\u2019t open account settings. Try again.",
                }),
              )
            }
          }),
          (E[19] = B),
          (E[20] = G),
          (E[21] = z),
          (E[22] = Z),
          (E[23] = p))
        : (p = E[23])
      let ea = p
      E[24] !== et || E[25] !== Z
        ? ((m = et ? (0, a.jsx)(f.A, { ...A.nX }) : (0, a.jsx)(f.A, { ...(Z ? S.request : S.add) })),
          (E[24] = et),
          (E[25] = Z),
          (E[26] = m))
        : (m = E[26])
      let er = m,
        ei = null
      if (ee) {
        let e
        ;(E[27] !== N ||
        E[28] !== er ||
        E[29] !== W ||
        E[30] !== ea ||
        E[31] !== $ ||
        E[32] !== J ||
        E[33] !== en ||
        E[34] !== T
          ? ((e =
              null != T
                ? (0, a.jsx)(g.$, {
                    type: "button",
                    size: "toolbar",
                    color: "ghost",
                    disabled: $,
                    "aria-label": en,
                    onClick: () => void ea(T),
                    children: er,
                  })
                : (0, a.jsx)(w.F, {
                    open: W,
                    onOpenChange: K,
                    accountId: N,
                    include: J,
                    label: en,
                    triggerButton: (0, a.jsx)(l.$, {
                      color: "secondary",
                      variant: "ghost",
                      size: "xs",
                      opticallyAlign: "end",
                      disabled: $,
                      "aria-label": en,
                      children: er,
                    }),
                    onSelect: (e) => {
                      ;(K(!1), ea(e))
                    },
                  })),
            (E[27] = N),
            (E[28] = er),
            (E[29] = W),
            (E[30] = ea),
            (E[31] = $),
            (E[32] = J),
            (E[33] = en),
            (E[34] = T),
            (E[35] = e))
          : (e = E[35]),
          (ei = e))
      }
      let el = S[U]
      return (
        E[36] !== el ? ((I = (0, a.jsx)(f.A, { ...el })), (E[36] = el), (E[37] = I)) : (I = E[37]),
        E[38] !== $ || E[39] !== L || E[40] !== Y
          ? ((_ =
              Y &&
              null != L &&
              (0, a.jsx)(g.$, {
                type: "button",
                size: "toolbar",
                color: "ghost",
                disabled: $,
                onClick: L,
                children: (0, a.jsx)(f.A, { id: "sharedDot.connections.refresh", defaultMessage: "Refresh" }),
              })),
            (E[38] = $),
            (E[39] = L),
            (E[40] = Y),
            (E[41] = _))
          : (_ = E[41]),
        E[42] !== ei || E[43] !== _
          ? ((x = (0, a.jsxs)(a.Fragment, { children: [_, ei] })), (E[42] = ei), (E[43] = _), (E[44] = x))
          : (x = E[44]),
        E[45] !== x || E[46] !== I
          ? ((D = (0, a.jsx)(k.X.Header, { size: "compact", spacing: "compact", title: I, actions: x })),
            (E[45] = x),
            (E[46] = I),
            (E[47] = D))
          : (D = E[47]),
        E[48] !== F ? ((C = (0, a.jsx)(k.X.Content, { children: F })), (E[48] = F), (E[49] = C)) : (C = E[49]),
        E[50] !== H || E[51] !== X || E[52] !== O
          ? ((M =
              H?.id != null &&
              X &&
              O?.serviceAccountId != null &&
              (0, a.jsx)(P, {
                target: { ...O, serviceAccountId: O.serviceAccountId },
                pluginId: H.id,
                pluginName: H.displayName,
                onClose: () => V(null),
              })),
            (E[50] = H),
            (E[51] = X),
            (E[52] = O),
            (E[53] = M))
          : (M = E[53]),
        E[54] !== D || E[55] !== C || E[56] !== M
          ? ((R = (0, a.jsxs)(k.X, { children: [D, C, M] })), (E[54] = D), (E[55] = C), (E[56] = M), (E[57] = R))
          : (R = E[57]),
        R
      )
    }
    function C(e) {
      let t,
        n,
        l,
        c,
        p,
        m,
        y,
        v,
        x,
        w = (0, r.c)(29),
        {
          accountId: j,
          hasPendingRequest: q,
          plugin: k,
          onConnect: S,
          onOpenRequest: D,
          triggerRef: C,
          disabled: P,
        } = e,
        M = (0, h.A)(),
        R = (0, d.L7)((0, i.WT)(b.jO, j)),
        E = (0, u.useRef)(!1),
        N = R && (0, A.aU)(k) ? k : null,
        O = null != N && null != D
      if (null == S && !O) return null
      ;(w[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (e) => {
            E.current && ((E.current = !1), e.preventDefault())
          }),
          (w[0] = t))
        : (t = w[0]),
        w[1] !== M
          ? ((n = M.formatMessage({
              id: "sharedDot.connections.availableActions",
              defaultMessage: "Connection actions",
            })),
            (w[1] = M),
            (w[2] = n))
          : (n = w[2]),
        w[3] === Symbol.for("react.memo_cache_sentinel") ? ((l = (0, a.jsx)(_.xFs, {})), (w[3] = l)) : (l = w[3]),
        w[4] !== P || w[5] !== n || w[6] !== C
          ? ((c = (0, a.jsx)(g.$, {
              ref: C,
              type: "button",
              size: "iconCircle",
              color: "ghostSecondary",
              disabled: P,
              "aria-label": n,
              children: l,
            })),
            (w[4] = P),
            (w[5] = n),
            (w[6] = C),
            (w[7] = c))
          : (c = w[7]),
        w[8] !== S
          ? ((p =
              null != S &&
              (0, a.jsx)(I.ms.Item, {
                leftIconAsset: s,
                onSelect: () => {
                  ;((E.current = !0), S())
                },
                children: (0, a.jsx)(f.A, {
                  id: "sharedDot.connections.availableActions.connect",
                  defaultMessage: "Connect an account",
                }),
              })),
            (w[8] = S),
            (w[9] = p))
          : (p = w[9]),
        w[10] !== O || w[11] !== q || w[12] !== D || w[13] !== N
          ? ((m =
              O &&
              (0, a.jsx)(I.ms.Item, {
                leftIconAsset: o.i,
                onSelect: () => {
                  ;((E.current = !0), D(N))
                },
                children: q
                  ? (0, a.jsx)(f.A, { ...A.nX })
                  : (0, a.jsx)(f.A, {
                      id: "sharedDot.connections.availableActions.request",
                      defaultMessage: "Request a connection",
                    }),
              })),
            (w[10] = O),
            (w[11] = q),
            (w[12] = D),
            (w[13] = N),
            (w[14] = m))
          : (m = w[14]),
        w[15] !== P || w[16] !== c || w[17] !== p || w[18] !== m
          ? ((y = (0, a.jsxs)(I.Ab, {
              align: "end",
              disabled: P,
              onCloseAutoFocus: t,
              triggerButton: c,
              children: [p, m],
            })),
            (w[15] = P),
            (w[16] = c),
            (w[17] = p),
            (w[18] = m),
            (w[19] = y))
          : (y = w[19]))
      let U = y
      return (
        w[20] !== O || w[21] !== P || w[22] !== q || w[23] !== D || w[24] !== N
          ? ((v =
              O &&
              q &&
              (0, a.jsx)(g.$, {
                type: "button",
                size: "toolbar",
                color: "ghost",
                disabled: P,
                onClick: () => D(N),
                children: (0, a.jsx)(f.A, { ...A.nX }),
              })),
            (w[20] = O),
            (w[21] = P),
            (w[22] = q),
            (w[23] = D),
            (w[24] = N),
            (w[25] = v))
          : (v = w[25]),
        w[26] !== U || w[27] !== v
          ? ((x = (0, a.jsxs)(a.Fragment, { children: [v, U] })), (w[26] = U), (w[27] = v), (w[28] = x))
          : (x = w[28]),
        x
      )
    }
    function P(e) {
      let t,
        n,
        i,
        l,
        o = (0, r.c)(17),
        { target: s, pluginId: d, pluginName: p, onClose: h } = e,
        f = (0, c.gh)(q.u),
        [g, I] = (0, u.useState)(!1)
      o[0] !== h || o[1] !== d || o[2] !== g || o[3] !== f || o[4] !== s
        ? ((t = function () {
            g || ((0, A.g7)(f, s, d), h())
          }),
          (o[0] = h),
          (o[1] = d),
          (o[2] = g),
          (o[3] = f),
          (o[4] = s),
          (o[5] = t))
        : (t = o[5])
      let y = t,
        _ = !g
      return (
        o[6] !== y
          ? ((n = (e) => {
              e || y()
            }),
            (o[6] = y),
            (o[7] = n))
          : (n = o[7]),
        o[8] !== y || o[9] !== d || o[10] !== p || o[11] !== s
          ? ((i = (0, a.jsx)(x.f, { target: s, pluginId: d, pluginName: p, onSavingChange: I, onBack: y })),
            (o[8] = y),
            (o[9] = d),
            (o[10] = p),
            (o[11] = s),
            (o[12] = i))
          : (i = o[12]),
        o[13] !== _ || o[14] !== n || o[15] !== i
          ? ((l = (0, a.jsx)(m.lG, { open: !0, widthHint: 480, showDialogClose: _, onOpenChange: n, children: i })),
            (o[13] = _),
            (o[14] = n),
            (o[15] = i),
            (o[16] = l))
          : (l = o[16]),
        l
      )
    }
  },
  KOIp(e, t, n) {
    var a = n("fo2r"),
      r = n("H5Qk"),
      i = n("OH43"),
      l = n("SPnB"),
      o = n("Kwur"),
      s = n("gczs"),
      c = n("OWtl"),
      d = n("rvFo")
    let u = (0, a.vU)(c.u, ({ accountId: e, dotId: t }, { get: n, scope: a }) => {
        let r = { accountId: e, userId: n(l.o8) }
        return {
          queryKey: ["pending-dot-plugin-ids", e, r.userId, t],
          queryFn: async ({ signal: n }) => {
            let i = (0, s.Es)(a, r),
              l = await o.Request.safePost("/admin-requests", {
                additionalHeaders: { "x-openai-use-sheep": "1" },
                expectedIdentity: { accountId: e, userId: i },
                requestBody: { request: { operation: "list_pending_plugins_for_dot", dot_id: t } },
                signal: n,
                retry: !1,
                assertRequestCurrent: () => (0, s.Es)(a, r),
              })
            return (n.throwIfAborted(), (0, s.Es)(a, r), l.pending_plugin_ids ?? null)
          },
          retry: !1,
          refetchOnMount: "always",
          staleTime: d.D.ONE_MINUTE,
        }
      }),
      p = (0, r.zR)({ id: "sharedDot.connections.editPendingRequest", defaultMessage: "Edit pending request" }),
      h = (0, a.i1)(c.u, (e, { get: t }) => {
        if (!e || !t(s.jO, e.accountId)) return !1
        let { data: n } = t(s.XR, { ...e, userId: t(l.o8), useFreshCache: !0 })
        return n?.request?.status === "open"
      }),
      f = (0, a.bD)(c.u, (e) => new Set(), void 0, { autoDispose: d.D.ONE_MINUTE }),
      g = (0, a.i1)(c.u, (e, { get: t }) => {
        if (e?.serviceAccountId == null || !t(s.jO, e.accountId)) return new Set()
        let n = t(u, e),
          a = new Set(n.data),
          r = t(l.o8)
        for (let i of t(f, { target: e, userId: r })) {
          let l = t(
              s.XR,
              { accountId: e.accountId, dotServiceAccountId: e.serviceAccountId, userId: r, pluginId: i },
              { enabled: !1 },
            ),
            o = null != n.data && n.dataUpdatedAt >= l.dataUpdatedAt + d.D.ONE_MINUTE
          l.data?.request?.status !== "open" || o || a.add(i)
        }
        return a
      })
    function m(e) {
      return null != e && (0, i.Y)(e.replace(/^plugin_/, ""))
    }
    n.d(
      t,
      {},
      {
        _d: h,
        _t: m,
        aU: function (e) {
          return null != e.id && null != e.connectorId && ![e.id, e.connectorId, e.connectionAppId].some(m)
        },
        g7: function (e, t, n) {
          let a = e.get(l.o8)
          e.set(f, { target: t, userId: a }, (e) => new Set(e).add(n))
        },
        nX: p,
        tf: g,
      },
    )
  },
  zlpj(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      i = n("fo2r"),
      l = n("AApV"),
      o = n("VsZQ"),
      s = n("Uokk"),
      c = n("ZZgR"),
      d = n("MrQ5"),
      u = n("bVeK"),
      p = n("E6P3"),
      h = n("RNul"),
      f = n("BiHj"),
      g = n("cuPz"),
      m = n("GEsy")
    n.d(
      t,
      {},
      {
        F: function (e) {
          let t,
            n,
            I,
            y,
            _,
            v,
            x,
            b,
            A,
            w,
            j,
            q,
            k,
            S,
            D,
            C,
            P,
            M,
            R,
            E,
            N = (0, r.c)(72),
            {
              accountId: O,
              open: U,
              onOpenChange: T,
              label: $,
              modal: L,
              triggerButton: G,
              include: F,
              onSelect: z,
              installingId: B,
              children: W,
            } = e,
            K = (0, o.A)(),
            [Y, Q] = (0, l.useState)("")
          N[0] !== Y ? ((t = Y.trim()), (N[0] = Y), (N[1] = t)) : (t = N[1])
          let H = (0, m.o)(t, 200)
          ;(N[2] !== O || N[3] !== H
            ? ((n = { accountId: O, query: H }), (N[2] = O), (N[3] = H), (N[4] = n))
            : (n = N[4]),
            N[5] !== U ? ((I = { enabled: U }), (N[5] = U), (N[6] = I)) : (I = N[6]))
          let {
            data: V,
            error: Z,
            fetchNextPage: X,
            hasNextPage: J,
            isFetchingNextPage: ee,
            isLoading: et,
            refetch: en,
          } = (0, i._U)(g.px, n, I)
          return (
            N[7] !== W ||
            N[8] !== V ||
            N[9] !== Z ||
            N[10] !== F ||
            N[11] !== B ||
            N[12] !== K ||
            N[13] !== et ||
            N[14] !== $ ||
            N[15] !== L ||
            N[16] !== T ||
            N[17] !== z ||
            N[18] !== U ||
            N[19] !== en ||
            N[20] !== Y ||
            N[21] !== G
              ? ((_ = V?.filter(F)),
                (y = f.i),
                (q = U),
                N[36] !== T
                  ? ((k = (e) => {
                      ;(e && Q(""), T(e))
                    }),
                    (N[36] = T),
                    (N[37] = k))
                  : (k = N[37]),
                (S = $),
                (D = L),
                (C = Y),
                (P = Q),
                N[38] !== K
                  ? ((v = K.formatMessage({
                      id: "sharedDot.profile.pluginSearchPlaceholder",
                      defaultMessage: "Search plugins\u2026",
                    })),
                    (N[38] = K),
                    (N[39] = v))
                  : (v = N[39]),
                (x = G),
                (b = W),
                N[40] !== Z || N[41] !== en
                  ? ((A =
                      null != Z
                        ? (0, a.jsx)(c.G.Action, {
                            onClick: () => void en(),
                            children: (0, a.jsx)(s.A, {
                              id: "sharedDot.profile.pluginCatalogRetryAction",
                              defaultMessage: "Couldn\u2019t load plugins. Retry",
                            }),
                          })
                        : null),
                    (N[40] = Z),
                    (N[41] = en),
                    (N[42] = A))
                  : (A = N[42]),
                N[43] !== et
                  ? ((w = et
                      ? (0, a.jsx)(d.ms.Message, { compact: !0, role: "status", children: (0, a.jsx)(h.y, {}) })
                      : null),
                    (N[43] = et),
                    (N[44] = w))
                  : (w = N[44]),
                (j = _?.map((e) =>
                  (0, a.jsx)(
                    c.G.Item,
                    {
                      value: e.id,
                      disabled: null != B,
                      icon:
                        null == e.logoPath
                          ? (0, a.jsx)(u.Dli, {})
                          : (0, a.jsx)(p.R, {
                              className: "size-full",
                              alt: "",
                              src: e.logoPath,
                              fallback: (0, a.jsx)(u.Dli, {}),
                            }),
                      rightIcon: B === e.id ? (0, a.jsx)(h.y, {}) : (0, a.jsx)(u.xFs, {}),
                      onSelect: () => z(e),
                      children: e.displayName,
                    },
                    e.id,
                  ),
                )),
                (N[7] = W),
                (N[8] = V),
                (N[9] = Z),
                (N[10] = F),
                (N[11] = B),
                (N[12] = K),
                (N[13] = et),
                (N[14] = $),
                (N[15] = L),
                (N[16] = T),
                (N[17] = z),
                (N[18] = U),
                (N[19] = en),
                (N[20] = Y),
                (N[21] = G),
                (N[22] = y),
                (N[23] = _),
                (N[24] = v),
                (N[25] = x),
                (N[26] = b),
                (N[27] = A),
                (N[28] = w),
                (N[29] = j),
                (N[30] = q),
                (N[31] = k),
                (N[32] = S),
                (N[33] = D),
                (N[34] = C),
                (N[35] = P))
              : ((y = N[22]),
                (_ = N[23]),
                (v = N[24]),
                (x = N[25]),
                (b = N[26]),
                (A = N[27]),
                (w = N[28]),
                (j = N[29]),
                (q = N[30]),
                (k = N[31]),
                (S = N[32]),
                (D = N[33]),
                (C = N[34]),
                (P = N[35])),
            N[45] !== _?.length || N[46] !== Z || N[47] !== J || N[48] !== et
              ? ((M =
                  et || null != Z || J || _?.length !== 0
                    ? null
                    : (0, a.jsx)(d.ms.Message, {
                        compact: !0,
                        role: "status",
                        children: (0, a.jsx)(s.A, {
                          id: "sharedDot.profile.pluginCatalogEmpty",
                          defaultMessage: "No plugins found",
                        }),
                      })),
                (N[45] = _?.length),
                (N[46] = Z),
                (N[47] = J),
                (N[48] = et),
                (N[49] = M))
              : (M = N[49]),
            N[50] !== Z || N[51] !== X || N[52] !== J || N[53] !== B || N[54] !== ee
              ? ((R =
                  J && null == Z
                    ? (0, a.jsx)(c.G.Item, {
                        value: "load-more",
                        disabled: ee || null != B,
                        onSelect: () => void X(),
                        children: (0, a.jsx)(s.A, {
                          id: "sharedDot.profile.pluginCatalogMore",
                          defaultMessage: "Load more",
                        }),
                      })
                    : null),
                (N[50] = Z),
                (N[51] = X),
                (N[52] = J),
                (N[53] = B),
                (N[54] = ee),
                (N[55] = R))
              : (R = N[55]),
            N[56] !== y ||
            N[57] !== v ||
            N[58] !== x ||
            N[59] !== b ||
            N[60] !== A ||
            N[61] !== w ||
            N[62] !== j ||
            N[63] !== M ||
            N[64] !== R ||
            N[65] !== q ||
            N[66] !== k ||
            N[67] !== S ||
            N[68] !== D ||
            N[69] !== C ||
            N[70] !== P
              ? ((E = (0, a.jsxs)(y, {
                  open: q,
                  onOpenChange: k,
                  label: S,
                  modal: D,
                  search: C,
                  onSearchChange: P,
                  searchPlaceholder: v,
                  triggerButton: x,
                  children: [b, A, w, j, M, R],
                })),
                (N[56] = y),
                (N[57] = v),
                (N[58] = x),
                (N[59] = b),
                (N[60] = A),
                (N[61] = w),
                (N[62] = j),
                (N[63] = M),
                (N[64] = R),
                (N[65] = q),
                (N[66] = k),
                (N[67] = S),
                (N[68] = D),
                (N[69] = C),
                (N[70] = P),
                (N[71] = E))
              : (E = N[71]),
            E
          )
        },
      },
    )
  },
  rTPf(e, t, n) {
    var a = n("CpsU"),
      r = n.n(a),
      i = n("fo2r"),
      l = n("meUz"),
      o = n("SPnB"),
      s = n("Kwur"),
      c = n("hlkZ"),
      d = n("AOG7"),
      u = n("OWtl"),
      p = n("Wuyk"),
      h = n("rvFo")
    let f = (0, i.T1)(u.u, ({ accountId: e, userId: t, namesOnly: n = !1 }, { scope: a }) => {
        let i = null
        return (o, d) => {
          d.throwIfAborted()
          let u = (0, l.udX)()
          if (i?.account?.signal.aborted || null == i) {
            let l = { lookups: [{ accountUserId: o, signal: d, result: u }] }
            i = l
            let p = (0, c.hI)(a, e, t)
            ;((l.account = p),
              setTimeout(() => {
                i === l && (i = null)
                let t = l.lookups.filter((e) => !e.signal.aborted || (e.result.reject(e.signal.reason), !1))
                Promise.all(
                  r()(t, 50).map(async (t) => {
                    try {
                      p.signal.throwIfAborted()
                      let a = await s.Request.safeGet("/spaces/people", {
                        parameters: {
                          query: {
                            account_id: e,
                            ...(n ? { names_only: !0 } : { include_profile_details: !0 }),
                            account_user_ids: t.map((e) => e.accountUserId),
                            limit: t.length,
                          },
                        },
                        signal: p.signal,
                      })
                      for (let e of (p.signal.throwIfAborted(), t))
                        e.result.resolve(a.items.find((t) => t.account_user_id === e.accountUserId) ?? null)
                    } catch (e) {
                      for (let n of t) n.result.reject(e)
                    }
                  }),
                ).finally(p.stop)
              }, 0))
          } else i.lookups.push({ accountUserId: o, signal: d, result: u })
          return u.promise
        }
      }),
      g = (0, i.vU)(u.u, (e, { get: t }) => {
        let n = t(c.DO),
          a = t(o.chatGptAuthenticatedUserId$),
          r = t(o.kf),
          i = null == n ? null : t(f, { accountId: n, userId: a })
        return {
          enabled: null != n && null != a && "loaded" === r.status && "workspace" === r.structure,
          queryKey: ["space-person", n, a, e],
          staleTime: 3e5,
          retry: p.kh,
          refetchOnMount: !0,
          queryFn: async ({ signal: t }) => {
            if (null == i) throw Error("account id is required")
            let n = await i(e, t)
            return (t.throwIfAborted(), n)
          },
        }
      }),
      m = (0, i.vU)(u.u, (e, { get: t }) => {
        let n = t(c.DO),
          a = t(o.chatGptAuthenticatedUserId$),
          r = t(o.kf),
          i =
            "loaded" === r.status
              ? "workspace" === r.structure
              : "workspace" === r.structureAtLogin && n === t(o.chatGptAuthenticatedAccountId$)
        return {
          enabled: null != n && null != a && i,
          queryKey: ["space-person-name", n, a, e],
          staleTime: 3e5,
          retry: !1,
          queryFn: async ({ signal: r }) => {
            if (null == n) return null
            let i = t(f, { accountId: n, userId: a, namesOnly: !0 }),
              l = await i(e, r)
            return (r.throwIfAborted(), l?.name?.trim() || null)
          },
        }
      }),
      I = (0, i.i1)(u.u, (e, { get: t }) => {
        if (null == e) return null
        let n = t(g, e, { enabled: !1 }).data?.name?.trim()
        if (n) return n
        let a = t(m, e)
        return a.isError ? t(g, e).data?.name?.trim() || null : (a.data ?? null)
      }),
      y = (0, i.vU)(u.u, (e, { get: t, scope: n }) => {
        let a = t(c.DO),
          r = t(o.chatGptAuthenticatedUserId$)
        return {
          enabled: null != a && a === t(o.Ys) && e.length > 0,
          queryKey: ["space-people", a, r, e],
          staleTime: h.D.THIRTY_SECONDS,
          gcTime: h.D.ONE_MINUTE,
          retry: p.kh,
          refetchOnMount: !0,
          queryFn: async ({ signal: t }) => {
            if (
              (await new Promise((e, n) => {
                let a = () => {
                    ;(clearTimeout(r), n(new DOMException("Aborted", "AbortError")))
                  },
                  r = setTimeout(() => {
                    ;(t.removeEventListener("abort", a), e())
                  }, 150)
                ;(t.addEventListener("abort", a, { once: !0 }), t.aborted && a())
              }),
              null == a)
            )
              throw Error("account id is required")
            let i = (0, c.hI)(n, a, r),
              l = AbortSignal.any([t, i.signal])
            try {
              l.throwIfAborted()
              let t = await (0, d.We)(a, e, l)
              for (let e of (l.throwIfAborted(), t)) {
                let t = n.query.snapshot(g, e.account_user_id),
                  a = t.getData(),
                  r = e.profile_username === a?.profile_username,
                  i = {
                    ...a,
                    ...e,
                    name: e.name ?? a?.name ?? null,
                    profile_username: r ? a?.profile_username : null,
                    profile_url: r ? a?.profile_url : null,
                  }
                ;((i.avatar_url = i.avatar_url ?? a?.avatar_url),
                  t.setData(i, { updatedAt: r ? (n.queryClient.getQueryState(t.queryKey)?.dataUpdatedAt ?? 0) : 0 }))
              }
              return t.map((e) => ({ ...e, name: e.name ?? null }))
            } finally {
              i.stop()
            }
          },
        }
      }),
      _ = (0, i.i1)(u.u, (e, { get: t }) => (null == e || null == t(c.DO) ? null : (t(g, e).data?.avatar_url ?? null))),
      v = (0, i.i1)(u.u, (e, { get: t }) => (null == e ? null : t(g, e).data?.name?.trim() || null))
    n.d(t, {}, { DC: y, Ks: g, ik: v, tg: _, xW: I })
  },
  BiHj(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      i = n("ZZgR")
    n.d(
      t,
      {},
      {
        i: function (e) {
          let t,
            n,
            l,
            o,
            s = (0, r.c)(18),
            {
              children: c,
              label: d,
              modal: u,
              onOpenChange: p,
              onSearchChange: h,
              open: f,
              portalContainer: g,
              search: m,
              searchPlaceholder: I,
              triggerButton: y,
            } = e,
            _ = u ? "sticky top-0 z-10 bg-surface-elevated-secondary" : void 0
          return (
            s[0] !== h || s[1] !== m || s[2] !== I || s[3] !== _
              ? ((t = (0, a.jsx)(i.G.Input, { className: _, placeholder: I, value: m, onValueChange: h })),
                (s[0] = h),
                (s[1] = m),
                (s[2] = I),
                (s[3] = _),
                (s[4] = t))
              : (t = s[4]),
            s[5] !== c ? ((n = (0, a.jsx)(i.G.List, { children: c })), (s[5] = c), (s[6] = n)) : (n = s[6]),
            s[7] !== d || s[8] !== t || s[9] !== n
              ? ((l = (0, a.jsxs)(i.G.Root, { label: d, children: [t, n] })),
                (s[7] = d),
                (s[8] = t),
                (s[9] = n),
                (s[10] = l))
              : (l = s[10]),
            s[11] !== u || s[12] !== p || s[13] !== f || s[14] !== g || s[15] !== l || s[16] !== y
              ? ((o = (0, a.jsx)(i.A, {
                  modal: u,
                  open: f,
                  onOpenChange: p,
                  align: "end",
                  contentWidth: "panelWide",
                  contentMaxHeight: "list",
                  portalContainer: g,
                  triggerButton: y,
                  children: l,
                })),
                (s[11] = u),
                (s[12] = p),
                (s[13] = f),
                (s[14] = g),
                (s[15] = l),
                (s[16] = y),
                (s[17] = o))
              : (o = s[17]),
            o
          )
        },
      },
    )
  },
  WT8y(e, t, n) {
    var a = n("oo2L")
    n.d(
      t,
      {},
      {
        Q: function (e, t) {
          let n = new URL(`/plugins/${encodeURIComponent(e)}`, "https://chatgpt.com")
          return (
            n.searchParams.set("no_universal_links", "1"),
            1 === t && (n.hash = `settings/Plugins/${encodeURIComponent(e)}?product-sku=CODEX`),
            n.toString()
          )
        },
        x: function ({ appId: e, installUrl: t, remotePluginId: n }) {
          let r = new URL(
            null == n ? "/plugins" : `/plugins/${encodeURIComponent(n)}`,
            t?.trim() || "https://chatgpt.com",
          )
          return (
            r.searchParams.set("no_universal_links", "1"),
            (r.hash =
              null == n
                ? `settings/Connectors?${new URLSearchParams({ connector: e, "product-sku": (0, a.MR)(), referrer: "codex" })}`
                : `settings/Plugins/${encodeURIComponent(n)}?product-sku=CODEX`),
            r.toString()
          )
        },
      },
    )
  },
  mYWF(e, t, n) {
    var a = n("meUz"),
      r = n("oo2L"),
      i = n("hOO0"),
      l = n("ReGc"),
      o = n("WT8y")
    async function s(e, { appId: t, appName: n }) {
      let o = await e.query.getOrFetch(l.a)
      return new URL(
        (0, r.Cj)({ id: (0, i.$)(t), name: n, installUrl: new URL(o.chatGptDesktopAuthOrigin ?? a.WaA).origin }),
      )
    }
    n.d(t, { Hd: () => s, Y2: () => o.x, x1: () => o.Q })
  },
  NnK8(e, t, n) {
    var a = n("fo2r"),
      r = n("hOO0"),
      i = n("IVVU"),
      l = n("OWtl")
    let o = (0, a.un)(l.u, ({ get: e }) => new Set(e(i.Lq).hiddenPluginIds)),
      s = (0, a.un)(l.u, ({ get: e }) => new Set(Array.from(e(o), r.$)))
    n.d(t, {}, { I: o, X: s })
  },
  gG2L(e, t, n) {
    var a = n("Kwur")
    n.d(
      t,
      {},
      {
        V: function (e, t) {
          return a.Request.safeGet("/ps/v2/service_accounts/{account_user_id}/workspace_connections", {
            ...t,
            parameters: {
              path: { account_user_id: encodeURIComponent(e.serviceAccountId) },
              query: { team_id: e.teamId, include_dot_audience_access: e.includeDotAudienceAccess },
            },
          })
        },
        m: function (e, t, n, r) {
          return a.Request.safePatch("/ps/v2/service_accounts/{account_user_id}/workspace_connections/{link_id}", {
            ...r,
            parameters: {
              path: { account_user_id: encodeURIComponent(e.serviceAccountId), link_id: encodeURIComponent(t) },
              query: { team_id: e.teamId },
            },
            requestBody: { enabled: n, return_updated_link_only: e.returnUpdatedLinkOnly },
          })
        },
      },
    )
  },
  df05(e, t, n) {
    var a = n("kjzf"),
      r = n("i5ac"),
      i = n.n(r),
      l = n("fo2r"),
      o = n("OiCI"),
      s = n("SPnB"),
      c = n("Kwur"),
      d = n("TjnS"),
      u = n("TYK1"),
      p = n("OWtl"),
      h = n("rvFo"),
      f = n("bJEQ")
    let g = "/ps/v2/service_accounts/{service_account_user_id}/link_shares/{link_id}",
      m = (0, l.i1)(p.u, (e, { get: t }) => {
        let n = t(s.kf)
        return I(t(u.jC, e, { enabled: !1 }).data, n)
      })
    function I(e, t) {
      return (
        "loaded" === t.status &&
        "workspace" === t.structure &&
        e?.scope === "shared" &&
        !0 === e.is_managed_dot &&
        (!0 === e.is_primary || !0 === e.is_test_primary)
      )
    }
    let y = (0, l.i1)(p.u, (e, { get: t }) => {
      if (t(s.chatGptAuthenticatedAccountId$) !== e.accountId || t(o.tT) !== e.accountId) return null
      let n = t(u.jC, e.dotId, { enabled: !1 }).data
      return n?.scope !== "shared" ||
        (null != e.serviceAccountId && e.serviceAccountId !== n.service_account_account_user_id)
        ? null
        : t(m, e.dotId)
          ? null != e.serviceAccountId && !0 === n.created_by_me && (0, d.bH)(n)
            ? n
            : null
          : t(d.Te)
            ? n
            : null
    })
    function _(e, t) {
      return ["shared-dot-link-shares", e, t]
    }
    let v = (0, l.vU)(p.u, (e, { get: t }) => {
      let n = t(s.chatGptAuthenticatedUserId$),
        r = t(y, e),
        i = r?.service_account_account_user_id,
        l = null != r && (0, d.bH)(r)
      return {
        queryKey: [..._(e.accountId, n), e.dotId, i, l],
        queryFn:
          null == n || null == i
            ? a.hT
            : async ({ signal: t }) => {
                let { links: a } = await c.Request.safeGet(
                  "/ps/v2/service_accounts/{service_account_user_id}/link_shares",
                  {
                    parameters: {
                      path: { service_account_user_id: encodeURIComponent(i) },
                      query: { include_reauth_required: !0 },
                    },
                    additionalHeaders: { "ChatGPT-Account-ID": e.accountId },
                    expectedIdentity: { accountId: e.accountId, userId: n },
                    signal: (0, f.w)(t),
                  },
                )
                return a
                  .filter((e) => !e.link_sharing_blocked || null == e.capability || e.can_disconnect)
                  .map((e) => {
                    let t = {
                      linkId: e.link_id,
                      connectorId: e.connector_id,
                      displayName: e.connector_name,
                      accountLabel: e.account_label,
                      linkSharingBlocked: e.link_sharing_blocked,
                      requiresReauth: e.requires_reauth,
                    }
                    return null == e.capability
                      ? { ...t, capability: null }
                      : {
                          ...t,
                          source: "shared",
                          capability: e.capability,
                          sharerEmail: e.sharer_email,
                          canUpdate: e.can_update,
                          canDisconnect: e.can_disconnect,
                        }
                  })
              },
        staleTime: h.D.ONE_MINUTE,
        retry: !1,
      }
    })
    function x(e) {
      return !e.requiresReauth && !e.linkSharingBlocked && (null == e.capability || (e.canUpdate && e.canDisconnect))
    }
    function b(e) {
      return e.canUpdate || !e.canDisconnect
    }
    async function A(e, t, n, a, r, i = "blocking") {
      let l = e.get(y, t)?.service_account_account_user_id
      if (null == l) throw Error("Link sharing is unavailable")
      let o = e.query.snapshot(v, t)
      await o.cancel()
      let u = !1,
        p = !1
      try {
        for (let { linkId: p, capability: h } of n) {
          let f = () => {
            let n = e.get(y, t)
            if (
              e.get(s.chatGptAuthenticatedUserId$) !== a ||
              n?.service_account_account_user_id !== l ||
              (null != h && !(0, d.bH)(n))
            )
              throw new DOMException("Link sharing target changed", "AbortError")
          }
          f()
          let m = "background" === i && 1 === n.length ? o.getData()?.find((e) => e.linkId === p) : void 0,
            I = {
              parameters: { path: { service_account_user_id: encodeURIComponent(l), link_id: encodeURIComponent(p) } },
              additionalHeaders: { "ChatGPT-Account-ID": t.accountId },
              expectedIdentity: { accountId: t.accountId, userId: a },
              assertRequestCurrent: f,
              retry: "never",
            },
            _ = await (null == h
              ? c.Request.safeDelete(g, I)
              : c.Request.safePut(g, { ...I, requestBody: { capability: h } }))
          if (null != m && _?.success) {
            f()
            let { data: n, error: a } = e.get(v, t, { enabled: !1 })
            if (null == a && n?.includes(m) && x(m)) {
              let e = (function (e, t) {
                if (null == t) {
                  let { linkId: n, connectorId: a, displayName: r, accountLabel: i } = e
                  return { linkId: n, connectorId: a, displayName: r, accountLabel: i, capability: t }
                }
                return {
                  ...e,
                  capability: t,
                  source: "shared",
                  canUpdate: !0,
                  canDisconnect: !0,
                  sharerEmail: null == e.capability ? null : e.sharerEmail,
                }
              })(m, h)
              ;(o.setData(n.map((t) => (t === m ? e : t))), (u = !0))
            }
          }
          r?.(p)
        }
        p = !0
      } finally {
        let e = o.invalidate().catch((e) => {
          if (p && !u) throw e
        })
        u || (await e)
      }
    }
    n.d(
      t,
      {},
      {
        G4: b,
        Gq: async function (e, t, n) {
          let a = { queryKey: _(t, n) }
          ;(await e.queryClient.cancelQueries(a), await e.queryClient.invalidateQueries(a))
        },
        JO: async function (e, t, n, a, r) {
          if (!n.canUpdate) throw Error("Link sharing cannot be updated")
          await A(e, t, [{ linkId: n.linkId, capability: a }], r)
        },
        Jb: v,
        QL: x,
        QY: m,
        VE: A,
        X0: function (e, t, n, a, r) {
          return A(e, t, [{ linkId: n, capability: a }], r)
        },
        kY: I,
        n_: function (e, t) {
          let n = t?.filter((e) => null != e.capability)
          return null == n || 0 === n.length
            ? e
            : {
                ...e,
                items: i()([...n, ...e.items], "linkId"),
                connectorIds: new Set([...e.connectorIds, ...n.filter(b).map((e) => e.connectorId)]),
              }
        },
        s9: async function (e, t, n, a) {
          if (!n.canDisconnect) throw Error("Link sharing cannot be disconnected")
          await A(e, t, [{ linkId: n.linkId, capability: null }], a)
        },
      },
    )
  },
  cuPz(e, t, n) {
    var a = n("kjzf"),
      r = n("ianF"),
      i = n("i5ac"),
      l = n.n(i),
      o = n("fo2r"),
      s = n("oo2L"),
      c = n("hOO0"),
      d = n("OiCI"),
      u = n("SPnB"),
      p = n("Kwur"),
      h = n("Io1r"),
      f = n("Zpwo"),
      g = n("IVVU"),
      m = n("WzdM"),
      I = n("OWtl"),
      y = n("rvFo"),
      _ = n("eShZ"),
      v = n("NnK8"),
      x = n("EEop"),
      b = n("aFrt"),
      A = n("bJEQ"),
      w = n("gG2L"),
      j = n("df05"),
      q = n("liQw"),
      k = n("Epxj")
    let S = (0, o.un)(I.u, ({ get: e }) => e(u.o8) ?? e(u.chatGptAuthenticatedUserId$)),
      D = [
        { scope: "GLOBAL", pageToken: null },
        { scope: "WORKSPACE", pageToken: null },
      ],
      C = (0, o.vU)(I.u, ({ target: e, pluginId: t, connectorId: n }, { get: r, scope: i }) => {
        let l = r(S),
          { accountId: o, serviceAccountId: s } = e
        return {
          enabled: "" !== n && r(u.chatGptAuthenticatedAccountId$) === o && r(d.tT) === o,
          queryKey: ["shared-dot-direct-setup", e, t, n, l],
          retry: !1,
          staleTime: y.D.ONE_MINUTE,
          queryFn:
            null == l || null == s
              ? a.hT
              : async ({ signal: e }) => {
                  let a = (e) => (0, c.$)(e) === (0, c.$)(n),
                    r = async (r) => {
                      let c = await p.Request.safePost("/ps/plugins/search", {
                        requestBody: {
                          q: "",
                          plugin_ids: [t],
                          limit: 1,
                          auth_capability: r,
                          auth_capability_app_id: n,
                          identity_id: s,
                        },
                        additionalHeaders: { ...(0, m.Ac)("codex"), "ChatGPT-Account-ID": o },
                        expectedIdentity: { accountId: o, userId: l },
                        signal: (0, A.w)(e),
                      })
                      ;(e.throwIfAborted(), Z(i, o, l))
                      let d = c.plugins.find((e) => e.id === t)
                      if (null != d)
                        return (
                          "ENABLED" === d.status &&
                          "NOT_AVAILABLE" !== d.installation_policy &&
                          !d.is_template &&
                          "USER" !== d.scope &&
                          null != d.connector_id &&
                          a(d.connector_id) &&
                          !d.release.app_templates?.length &&
                          G({ servicePlugin: d }).every(a) &&
                          Object.values(d.release.app_manifest?.apps ?? {}).every((e) => a(e.id))
                        )
                      if (null == c.auth_capability_connector_ids)
                        throw Error("Missing service-account setup capabilities")
                      return c.auth_capability_connector_ids.some(a) || void 0
                    }
                  return (await r("user")) ?? (await r("none")) ?? !1
                },
        }
      }),
      P = (0, o.vU)(I.u, (e) => ({ ...(0, s.rJ)(e, { productSku: "CODEX" }), select: (t) => (0, c.aW)(e, t) })),
      M = (0, o.bD)(I.u, (e) => new Map()),
      R = (0, o.vU)(I.u, (e, { get: t, scope: n }) => {
        let r = t(j.QY, e.dotId),
          i = t(S),
          l = [
            "service-account-plugins",
            e.accountId,
            e.serviceAccountId,
            "shared-dot",
            i,
            e.dotId,
            ...(r ? ["owner-shared"] : []),
          ],
          o = t(M, l)
        return {
          enabled: t(u.chatGptAuthenticatedAccountId$) === e.accountId && t(d.tT) === e.accountId,
          queryKey: l,
          select: (e) => (0 === o.size ? e : { ...H(e, o.keys()), removingIds: new Set([...o.keys(), ...o.values()]) }),
          queryFn:
            null == i
              ? a.hT
              : async ({ signal: t }) => {
                  let [{ items: a, uninstallable_plugin_ids: l }, o, s] = await Promise.all([
                    p.Request.safeGet("/tbo/{tbo_id}/plugins/installed", {
                      parameters: { path: { tbo_id: encodeURIComponent(e.dotId) } },
                      additionalHeaders: { "ChatGPT-Account-ID": e.accountId },
                      expectedIdentity: { accountId: e.accountId, userId: i },
                      signal: (0, A.w)(t),
                    }),
                    (async function (e, t, n, a) {
                      var r, i
                      if (null == e.serviceAccountId) return
                      if (n) return { items: [], connectorIds: new Set() }
                      let { links: l } = await ((r = e.serviceAccountId),
                        (i = {
                          additionalHeaders: { ...(0, m.Ac)("codex"), "ChatGPT-Account-ID": e.accountId },
                          expectedIdentity: { accountId: e.accountId, userId: t },
                          signal: (0, A.w)(a),
                        }),
                        p.Request.safePost("/aip/connectors/service_accounts/links/list", {
                          ...i,
                          requestBody: { service_account_account_user_id: r },
                        })),
                        o = new Set(l.filter((e) => !e.unavailable_reason && (0, c.r)(e, e.connector_id)))
                      return {
                        connectorIds: new Set(Array.from(o, (e) => e.connector_id)),
                        items: l
                          .filter(({ id: e, visibility: t }) => "HIDDEN" !== t && !e.startsWith("implicit_link::"))
                          .map((e) => ({
                            source: "direct",
                            isReady: o.has(e),
                            linkId: e.id,
                            connectorId: e.connector_id,
                            displayName: e.connector_name ?? e.connector_id,
                            accountLabel: (0, f.nA)(e) ?? e.name,
                            removable: !0 !== e.is_read_only,
                          })),
                      }
                    })(e, i, r, t).catch(X),
                    r || null == e.serviceAccountId
                      ? Promise.resolve([])
                      : (0, w.V)(
                          { serviceAccountId: e.serviceAccountId, includeDotAudienceAccess: !0 },
                          {
                            additionalHeaders: { ...(0, m.Ac)("codex"), "ChatGPT-Account-ID": e.accountId },
                            expectedIdentity: { accountId: e.accountId, userId: i },
                            signal: (0, A.w)(t),
                          },
                        )
                          .then(q.dH)
                          .catch(X),
                  ])
                  ;(t.throwIfAborted(), Z(n, e.accountId, i))
                  let d = new Set(a.filter(({ enabled: e }) => e).map(({ id: e }) => e)),
                    u = new Set(d)
                  for (let e of s ?? []) e.enabled && null != e.pluginId && u.add(e.pluginId)
                  let h = null == l ? void 0 : new Set(l),
                    g = 0 === u.size ? void 0 : await n.query.getOrFetch(x.hq, [...u]).catch(X)
                  return (
                    t.throwIfAborted(),
                    Z(n, e.accountId, i),
                    (function ({
                      activePluginIds: e,
                      installedIds: t,
                      workspaceInstalledIds: n,
                      uninstallableIds: a,
                      directConnections: r,
                      workspaceConnections: i,
                      metadata: l,
                    }) {
                      let o = i?.filter((e) => e.enabled) ?? [],
                        s = [...e].flatMap((e) => {
                          let t = l?.get(e),
                            a = n.has(e)
                          return null == t
                            ? []
                            : [
                                {
                                  ...(0, b.w8)({ ...t, plugin: { ...t.plugin, enabled: !0, installed: !0 } }),
                                  id: e,
                                  installationPolicy: a ? "INSTALLED_BY_DEFAULT" : "AVAILABLE",
                                  origin: a || t.ownership?.scope === "WORKSPACE" ? "workspace" : void 0,
                                  connectorId: t.servicePlugin?.connector_id ?? void 0,
                                  requiredAppIds: Y(t.servicePlugin),
                                  remotePluginId: e,
                                  scope: t.ownership?.scope,
                                  source: "plugin-service",
                                },
                              ]
                        })
                      return {
                        workspaceInstalledIds: n,
                        dotInstalledIds: t,
                        installedIds: new Set([...t, ...s.map(({ id: e }) => e)]),
                        listings: s,
                        uninstallableIds: a,
                        connections: {
                          directConnectorIds: r?.connectorIds,
                          connectorIds: new Set([...(r?.connectorIds ?? []), ...o.map(({ connectorId: e }) => e)]),
                          items: [
                            ...(r?.items ?? []),
                            ...o.map((e) => ({
                              source: "workspace",
                              linkId: e.linkId,
                              connectorId: e.connectorId,
                              canonicalPluginId: e.pluginId ?? void 0,
                              displayName: e.connectorName,
                              accountLabel: e.ownerName || e.name,
                              removable: e.canManage,
                            })),
                          ],
                        },
                        directConnectionsAvailable: null != r,
                        workspaceConnections: i,
                      }
                    })({
                      activePluginIds: u,
                      installedIds: d,
                      workspaceInstalledIds: new Set(a.filter((e) => e.is_installed_by_default).map(({ id: e }) => e)),
                      uninstallableIds: h,
                      directConnections: o,
                      workspaceConnections: s,
                      metadata: g,
                    })
                  )
                },
          retry: !1,
          refetchOnMount: e.refetchOnMount ?? !1,
          staleTime: y.D.ONE_MINUTE,
        }
      }),
      E = (0, o.i1)(I.u, ({ target: e, pluginIds: t, includeLinkShares: n }, { get: a }) => {
        if (null == a(S) || a(u.chatGptAuthenticatedAccountId$) !== e.accountId || a(d.tT) !== e.accountId) return
        if (0 === t.length) return new Set()
        let { data: r, error: i } = a(R, e),
          { data: l, error: o } = a(x.hq, t)
        if (null == r || null != i || null == l || null != o) return
        let s = n || a(j.QY, e.dotId) || a(h.Ju) ? a(j.Jb, e) : void 0,
          p = new Set(Array.from((0, j.n_)(r.connections, s?.error == null ? s?.data : void 0).connectorIds, c.$)),
          f = (e) => p.has((0, c.$)(e))
        return new Set(
          t.filter((e) => {
            let t = l.get(e),
              n = t?.servicePlugin
            if (null == t || null == n || "AVAILABLE" !== t.plugin.availability) return !1
            let a = n.connector_id
            return (
              (!!r.installedIds.has(e) || (null != a && !!f(a))) &&
              K({ connectorId: a ?? void 0, installedPlugin: t, requiredAppIds: Y(n) }, f)
            )
          }),
        )
      }),
      N = (0, o.N3)(I.u, ({ accountId: e, query: t, catalogScope: n }, { get: r }) => {
        let i = r(v.I),
          o = r(S),
          s = ["plugins", "shared-dot-catalog", e, o, t]
        return {
          enabled: r(u.chatGptAuthenticatedAccountId$) === e && r(d.tT) === e,
          queryKey: null == n ? s : [...s, n],
          initialPageParam: null == n ? D : [{ scope: n, pageToken: null }],
          getNextPageParam: ({ nextCursors: e }, t, n, a) => {
            let r = e.filter(
              ({ scope: e, pageToken: t }) =>
                null != t && "" !== t.trim() && !a.some((n) => n.some((n) => n.scope === e && n.pageToken === t)),
            )
            return r.length > 0 ? r : void 0
          },
          queryFn:
            null == o
              ? a.hT
              : async ({ pageParam: n, signal: a }) => {
                  let r = await Promise.all(
                    n.map(async ({ scope: n, pageToken: r }) => {
                      let i = await p.Request.safeGet("/ps/plugins/search", {
                        parameters: { query: { q: t, scope: n, limit: 50, pageToken: r ?? void 0 } },
                        additionalHeaders: { ...(0, m.Ac)("codex"), "ChatGPT-Account-ID": e },
                        expectedIdentity: { accountId: e, userId: o },
                        signal: (0, A.w)(a),
                      })
                      return {
                        listings: i.plugins.map((e) => T(e)),
                        nextCursor:
                          null == i.pagination.next_page_token
                            ? null
                            : { scope: n, pageToken: i.pagination.next_page_token },
                      }
                    }),
                  )
                  return {
                    listings: r.flatMap(({ listings: e }) => e),
                    nextCursors: r.flatMap(({ nextCursor: e }) => (null == e ? [] : [e])),
                  }
                },
          select: (e) =>
            l()(
              e.pages.flatMap(({ listings: e }) => e),
              "id",
            ).filter((e) => Q(e, i)),
          retry: !1,
          staleTime: y.D.ONE_MINUTE,
        }
      }),
      O = (0, o.i1)(
        I.u,
        (e, { get: t }) => {
          if (e.ownerInstalledOnly) {
            let n = t(k.qF, { accountId: e.accountId, hostId: k.h4, roots: void 0 }),
              a = t(v.I)
            return {
              data: n.data?.flatMap((e) => {
                if (!e.plugin.enabled || null == e.servicePlugin) return []
                let t = T(e.servicePlugin)
                return Q(t, a) ? [t] : []
              }),
              isEnabled: n.isEnabled,
              isLoading: n.isLoading,
              isLoadingInitialResults: n.isLoading,
              isFetching: n.isFetching,
              isFetchingNextPage: !1,
              hasNextPage: !1,
              fetchNextPage: () => Promise.resolve(),
              error: n.error,
              isFetchNextPageError: !1,
              retry: () => n.refetch({ cancelRefetch: !1 }),
            }
          }
          let n = D.map(({ scope: n }) => t(N, { ...e, catalogScope: n })),
            a = n.filter(({ error: e }) => null != e),
            r = n.filter(({ hasNextPage: e, error: t }) => e && null == t),
            i = n.some(({ data: e }) => null != e),
            l = n.some(({ isLoading: e }) => e)
          return {
            data: i ? n.flatMap(({ data: e }) => e ?? []) : void 0,
            isEnabled: n.every(({ isEnabled: e }) => e),
            isLoading: !i && l,
            isLoadingInitialResults: l,
            isFetching: n.some(({ isFetching: e }) => e),
            isFetchingNextPage: (i && l) || n.some(({ isFetchingNextPage: e }) => e),
            hasNextPage: r.length > 0,
            fetchNextPage: () => Promise.all(r.map((e) => e.fetchNextPage({ cancelRefetch: !1 }))),
            error: a[0]?.error,
            isFetchNextPageError: a.length > 0 && a.every((e) => e.isFetchNextPageError),
            retry: () =>
              Promise.all(
                a.map((e) =>
                  e.isFetchNextPageError ? e.fetchNextPage({ cancelRefetch: !1 }) : e.refetch({ cancelRefetch: !1 }),
                ),
              ),
          }
        },
        { autoDispose: !0 },
      ),
      U = (0, o.i1)(I.u, (e, { get: t }) => {
        if (
          null == e ||
          null == t(S) ||
          t(u.chatGptAuthenticatedAccountId$) !== e.target.accountId ||
          t(d.tT) !== e.target.accountId
        )
          return
        let n = t(R, e.target),
          a = t(x.hq, e.pluginIds),
          r = t(v.I),
          i = new Map()
        for (let [e, t] of a.data ?? []) {
          let { servicePlugin: n } = t
          if (null == n) continue
          let a = T(n, t)
          Q(a, r) && i.set(e, a)
        }
        let l = n.error ?? a.error
        return {
          data: null != n.data && null != a.data ? { inventory: n.data, listings: i } : void 0,
          error: l,
          isFetching: n.isFetching || a.isFetching,
          retry: async () => {
            await Promise.all([n.refetch({ cancelRefetch: !1 }), a.refetch({ cancelRefetch: !1 })])
          },
        }
      })
    function T(e, t = null) {
      return { ...(0, b.uq)(e, t), servicePlugin: e, discoverability: e.discoverability, requiredAppIds: Y(e) }
    }
    function $(e) {
      return [e.canonical_connector_id, ...(e.materialized_app_ids ?? [])].filter((e) => null != e)
    }
    function L(e, t, { collapseTemplateAliases: n = !1 } = {}) {
      let a = e.installedPlugin,
        r = e.servicePlugin ?? a?.servicePlugin,
        i = r?.release.app_templates ?? [],
        o = new Set(i.flatMap((e) => (e.instances ?? []).filter((e) => "USER" === e.scope).map((e) => (0, c.$)(e.id)))),
        s = (e) => null != e && !o.has((0, c.$)(e)),
        d = null == t ? void 0 : new Set(i.flatMap((e) => [e.template_id, ...(n ? $(e) : [])]).map(c.$)),
        u =
          null == t
            ? [
                ...(e.requiredAppIds ?? []),
                ...(r?.release.app_ids ?? a?.appIds ?? []),
                r?.canonical_app_id ?? a?.canonicalAppId,
              ]
            : [...t.values()].filter((e) => !d?.has((0, c.$)(e))),
        p = l()(u.filter(s), c.$).map((e) => [e])
      for (let e of i) {
        let n = $(e).filter(s)
        ;(null == t || [e.template_id, ...n].some((e) => t.has((0, c.$)(e)))) &&
          (n.length > 0 || !e.instances?.some((e) => "USER" === e.scope)) &&
          p.push(n)
      }
      return p
    }
    function G(e, t = () => !1, n) {
      return F(L(e), t, n)
    }
    function F(e, t, n) {
      let a = (e) => !n?.has((0, c.$)(e))
      return l()(
        e.flatMap((e) => {
          let n = e.find(t) ?? e.find(a)
          return null != n && a(n) ? [n] : []
        }),
        c.$,
      )
    }
    function z(e, t) {
      if (null != e.id && "shared" !== t.source && null != t.canonicalPluginId)
        return t.canonicalPluginId === e.id || t.canonicalPluginId === e.installedPlugin?.servicePlugin?.id
      let n = (0, c.$)(t.connectorId),
        a = (e) => (0, c.$)(e) === n
      return (null != e.connectorId && a(e.connectorId)) || G(e, a).some(a)
    }
    function B(e, t = "picker") {
      let n = "picker" === t,
        a = e.installedPlugin,
        r = n ? (e.servicePlugin ?? a?.servicePlugin) : a?.servicePlugin,
        i = r?.release.app_manifest?.apps,
        l = Object.values(i ?? {}),
        o = new Map(),
        s = (e) => {
          let t = (0, c.$)(e)
          o.has(t) || o.set(t, e)
        }
      ;(null == i ? (e.requiredAppIds ?? []) : l.filter((e) => !0 === e.required).map((e) => e.id)).forEach(s)
      let d = r?.release.app_templates ?? [],
        u = new Set(l.filter((e) => !1 === e.required || !0 === e.optional).map((e) => (0, c.$)(e.id)))
      for (let t of n
        ? [r?.canonical_app_id ?? a?.canonicalAppId ?? e.connectorId]
        : [r?.canonical_app_id, e.connectorId]) {
        if (null == t) continue
        let e = (0, c.$)(t)
        if (!n) {
          let n = d.find((e) => e.template_id === t)
          !u.has(e) &&
            (null == n ||
              (n.materialized_app_ids?.length && !n.materialized_app_ids.some((e) => u.has((0, c.$)(e))))) &&
            s(t)
          continue
        }
        let a = d.find((t) => [t.template_id, ...$(t)].some((t) => (0, c.$)(t) === e)),
          r = null == a ? [e] : [a.template_id, ...$(a)].map(c.$)
        ;(r.some((e) => o.has(e)) || !r.some((e) => u.has(e))) && s(t)
      }
      if ("required_app_unavailable" === e.disabledReason)
        for (let e of d)
          e.materialized_app_ids?.length ||
            u.has((0, c.$)(e.template_id)) ||
            (n && $(e).some((e) => u.has((0, c.$)(e)))) ||
            s(e.template_id)
      return L(e, o, { collapseTemplateAliases: n })
    }
    function W(e, t) {
      return 0 === e.length || e.some((e) => !t?.has((0, c.$)(e)))
    }
    function K(e, t, n) {
      let { connectorId: a } = e,
        r = (e) => n?.has((0, c.$)(e)) === !0
      return (null == a || r(a) || t(a)) && L(e).every((e) => e.some(t) || (e.length > 0 && e.every(r)))
    }
    function Y(e) {
      let t = e?.release,
        n = t?.app_manifest?.apps
      if (null == n) return []
      let a = new Set(
        (t?.app_templates ?? []).flatMap((e) => [
          e.template_id,
          ...(e.instances ?? []).filter((e) => "USER" === e.scope).map((e) => (0, c.$)(e.id)),
        ]),
      )
      return l()(
        Object.values(n)
          .filter((e) => !0 === e.required && !a.has((0, c.$)(e.id)))
          .map((e) => e.id),
        c.$,
      )
    }
    function Q(e, t) {
      return (
        ("GLOBAL" === e.scope || "WORKSPACE" === e.scope) &&
        !(0, g.Dl)(e, t) &&
        !e.isTemplate &&
        "DISABLED_BY_ADMIN" !== e.status &&
        "NOT_AVAILABLE" !== e.installationPolicy
      )
    }
    function H(e, t) {
      let n = new Set(e.dotInstalledIds),
        a = new Set(e.installedIds),
        r = e.uninstallableIds && new Set(e.uninstallableIds)
      for (let i of t)
        !e.workspaceInstalledIds.has(i) &&
          (n.delete(i), r?.delete(i), e.workspaceConnections?.some((e) => e.enabled && e.pluginId === i) || a.delete(i))
      return {
        ...e,
        dotInstalledIds: n,
        installedIds: a,
        uninstallableIds: r,
        listings: e.listings.filter(({ id: e }) => a.has(e)),
      }
    }
    async function V(e, { pluginId: t, ...n }, a, r) {
      let i = e.get(S)
      if (null == i) throw Error("A signed-in account is required to manage plugins")
      let l = () => {
        ;(r?.(), Z(e, n.accountId, i))
      }
      return (
        l(),
        await e.query.cancel(R, n),
        p.Request.safePost(
          "install" === a ? "/tbo/{tbo_id}/plugins/{plugin_id}/install" : "/tbo/{tbo_id}/plugins/{plugin_id}/uninstall",
          {
            parameters: { path: { tbo_id: encodeURIComponent(n.dotId), plugin_id: encodeURIComponent(t) } },
            additionalHeaders: { "ChatGPT-Account-ID": n.accountId },
            expectedIdentity: { accountId: n.accountId, userId: i },
            assertRequestCurrent: l,
            retry: "never",
          },
        )
      )
    }
    function Z(e, t, n, a = e.get(S)) {
      if (e.get(u.chatGptAuthenticatedAccountId$) !== t || e.get(d.tT) !== t || a !== n)
        throw new DOMException("Plugin account changed", "AbortError")
    }
    function X(e) {
      if (
        e instanceof r.cc ||
        (e instanceof Error && "AbortError" === e.name) ||
        (e instanceof _.FetchError && (499 === e.status || "account_changed" === e.errorCode))
      )
        throw e
    }
    n.d(
      t,
      {},
      {
        $Q: E,
        At: async function (e, { pluginId: t, ...n }) {
          let a = e.query.snapshot(R, n),
            r = a.getData(),
            { queryKey: i } = a
          if (
            !r?.dotInstalledIds.has(t) ||
            !r.uninstallableIds?.has(t) ||
            r.workspaceInstalledIds.has(t) ||
            e.get(M, i).has(t)
          )
            return
          let l = r.listings.find(({ id: e }) => e === t)
          e.set(M, i, (e) => new Map(e).set(t, l?.installedPlugin?.servicePlugin?.id ?? t))
          try {
            let r = await V(e, { ...n, pluginId: t }, "uninstall"),
              l = e.queryClient.getQueryState(i)
            r.enabled || l?.status !== "success" || a.setData((e) => e && H(e, [t]), { updatedAt: l.dataUpdatedAt })
          } finally {
            ;(e.set(M, i, (e) => {
              let n = new Map(e)
              return (n.delete(t), n)
            }),
              a.invalidate())
          }
        },
        C2: O,
        D1: P,
        GV: function (e, t = () => !1, n) {
          return F(B(e), t, n)
        },
        J1: C,
        LD: G,
        Lb: function (e, t, n, a) {
          return (
            !(t.some(({ connectorId: e }) => n(e)) || (null != e.connectorId && n(e.connectorId)) || G(e, n).some(n)) &&
            (e.installedPlugin?.servicePlugin?.release.app_manifest?.apps == null
              ? !K(e, n, a)
              : B(e, "profile").some((e) => W(e, a)))
          )
        },
        N6: R,
        Ns: function (e, t, n) {
          let a = new Set(Array.from(t, c.$)),
            r = 0,
            i = 0
          for (let t of B(e)) W(t, n) && ((i += 1), t.some((e) => a.has((0, c.$)(e))) && (r += 1))
          return { connected: r, required: i }
        },
        Vt: async function (e, { pluginId: t, ...n }, a) {
          let r = e.query.snapshot(R, n),
            i = e.get(M, r.queryKey)
          if (i.has(t) || [...i.values()].includes(t)) throw Error("Plugin removal is still pending")
          ;(await V(e, { ...n, pluginId: t }, "install", a), await r.invalidate())
        },
        Yz: z,
        _f: async function (e, t, n, a, r, i) {
          let l = e.get(S)
          if (null == l || null == t.serviceAccountId)
            throw Error("A signed-in account and Dot service account are required")
          let o = () => {
            ;(Z(e, t.accountId, l), r())
          }
          ;(o(), await e.query.cancel(R, t))
          let s = !1
          try {
            ;(await (0, w.m)({ serviceAccountId: t.serviceAccountId, returnUpdatedLinkOnly: !0 }, n, a, {
              additionalHeaders: { ...(0, m.Ac)("codex"), "ChatGPT-Account-ID": t.accountId },
              expectedIdentity: { accountId: t.accountId, userId: l },
              assertRequestCurrent: o,
              retry: "never",
            }),
              (s = !0),
              i?.())
          } finally {
            await e.query.invalidate(R, t).catch((e) => {
              if (s) throw e
            })
          }
        },
        el: function (e) {
          switch (e.source) {
            case "direct":
              return !0 === e.isReady
            case "shared":
              return (0, j.G4)(e)
            case "workspace":
              return !0
          }
        },
        i9: function (e, t, n) {
          return B(e).every((e) => !W(e, n) || e.some(t))
        },
        n8: function (e, t, n, a = e.id) {
          if (
            (!t.has(a) && !t.has(e.id) && !t.has(e.installedPlugin?.servicePlugin?.id ?? e.id)) ||
            n.some((t) => z(e, t))
          )
            return !1
          let r = new Set(n.map(({ connectorId: e }) => (0, c.$)(e))),
            i = (e) => r.has((0, c.$)(e))
          return !G(e, i).some(i)
        },
        oY: S,
        px: N,
        t_: U,
        ye: async function (e, t, n, a) {
          if (null == t.serviceAccountId) throw Error("A Dot service account is required")
          let r = () => Z(e, t.accountId, a, e.get(u.chatGptAuthenticatedUserId$))
          ;(r(),
            await e.query.cancel(R, t),
            await p.Request.safeDelete("/aip/connectors/service_accounts/links/{link_id}", {
              parameters: { path: { link_id: encodeURIComponent(n.linkId) } },
              additionalHeaders: { ...(0, m.Ac)("codex"), "ChatGPT-Account-ID": t.accountId },
              expectedIdentity: { accountId: t.accountId, userId: a },
              assertRequestCurrent: r,
              retry: "never",
            }),
            await e.query.invalidate(R, t))
        },
        zO: K,
      },
    )
  },
  liQw(e, t, n) {
    var a = n("hOO0")
    function r(e, t, n) {
      let r = null == n ? void 0 : (0, a.$)(n)
      return e.filter((e) =>
        null != e.pluginId && null != t ? e.pluginId === t : null != r && (0, a.$)(e.connectorId) === r,
      )
    }
    n.d(
      t,
      {},
      {
        BO: function (e, t, n) {
          return r(e, t, n).filter((e) => e.canManage && !e.enabled)
        },
        _J: r,
        dH: function (e) {
          return e.available
            ? e.links.map((e) => ({
                linkId: e.link_id,
                name: e.name,
                description: e.description?.trim() || void 0,
                ownerName: e.owner_profile_name?.trim(),
                connectorId: e.connector_id,
                connectorName: e.connector_name,
                pluginId: e.canonical_plugin_id ?? null,
                enabled: e.enabled,
                canManage: !0 === e.can_manage,
                audienceDenied: "denied" === e.dot_audience_access,
              }))
            : []
        },
      },
    )
  },
  AOG7(e, t, n) {
    var a = n("niyd"),
      r = n("Qj3r"),
      i = n("jwbD"),
      l = n("h6fL"),
      o = n("rvFo"),
      s = n("kK7d"),
      c = n("GEsy"),
      d = n("eShZ")
    async function u(e, t, n, { includeProfilePhotos: a = !1, includeTotal: r, limit: i = 10 } = {}) {
      return (
        await s.CodexRequest.safeGet("/accounts/{account_id}/users", {
          parameters: {
            path: { account_id: e },
            query: { limit: i, offset: 0, query: t, include_profile_photos: a, include_total: r },
          },
          signal: n,
        })
      ).items
    }
    n.d(
      t,
      {},
      {
        AB: u,
        C4: async function (e, t, n) {
          let a = t.trim().toLowerCase(),
            r = await u(e, a, n)
          return r.find((e) => e.email?.trim().toLowerCase() === a)?.account_user_id
        },
        Nc: function (e, t) {
          let n,
            d,
            u,
            p,
            h,
            f,
            g,
            m = (0, a.c)(23)
          m[0] !== t ? ((n = void 0 === t ? {} : t), (m[0] = t), (m[1] = n)) : (n = m[1])
          let { includeMemberCounts: I } = n,
            y = void 0 !== I && I,
            { accountId: _, authMethod: v } = (0, l.As)()
          m[2] !== e ? ((d = e.trim()), (m[2] = e), (m[3] = d)) : (d = m[3])
          let x = d,
            b = (0, c.o)(x, 150)
          return (
            m[4] !== y ? ((u = y ? ["member-counts"] : []), (m[4] = y), (m[5] = u)) : (u = m[5]),
            m[6] !== _ || m[7] !== x || m[8] !== u
              ? ((p = ["workspace-groups", _, x, ...u]), (m[6] = _), (m[7] = x), (m[8] = u), (m[9] = p))
              : (p = m[9]),
            m[10] !== _ || m[11] !== v || m[12] !== b || m[13] !== x
              ? ((h = (0, i.TE)(v) && null != _ && x.length > 0 && x === b),
                (m[10] = _),
                (m[11] = v),
                (m[12] = b),
                (m[13] = x),
                (m[14] = h))
              : (h = m[14]),
            m[15] !== _ || m[16] !== y || m[17] !== x
              ? ((f = async (e) => {
                  let { signal: t } = e
                  if (null == _) throw Error("account id is required")
                  return (
                    await s.CodexRequest.safeGet("/accounts/{account_id}/groups", {
                      parameters: {
                        path: { account_id: _ },
                        query: { limit: 10, offset: 0, query: x, include_member_counts: y, include_total: !1 },
                      },
                      signal: AbortSignal.any([t, AbortSignal.timeout(15e3)]),
                    })
                  ).items
                }),
                (m[15] = _),
                (m[16] = y),
                (m[17] = x),
                (m[18] = f))
              : (f = m[18]),
            m[19] !== p || m[20] !== h || m[21] !== f
              ? ((g = {
                  queryKey: p,
                  enabled: h,
                  networkMode: "always",
                  refetchOnReconnect: !0,
                  retry: !1,
                  queryFn: f,
                  staleTime: o.D.ONE_MINUTE,
                }),
                (m[19] = p),
                (m[20] = h),
                (m[21] = f),
                (m[22] = g))
              : (g = m[22]),
            (0, r.I)(g)
          )
        },
        Nv: function (e, t) {
          let n,
            s,
            d,
            p,
            h,
            f,
            g,
            m = (0, a.c)(23)
          m[0] !== t ? ((n = void 0 === t ? {} : t), (m[0] = t), (m[1] = n)) : (n = m[1])
          let { includeProfilePhotos: I } = n,
            y = void 0 !== I && I,
            { accountId: _, authMethod: v } = (0, l.As)()
          m[2] !== e ? ((s = e.trim()), (m[2] = e), (m[3] = s)) : (s = m[3])
          let x = s,
            b = (0, c.o)(x, 150)
          return (
            m[4] !== y ? ((d = y ? ["profile-photos"] : []), (m[4] = y), (m[5] = d)) : (d = m[5]),
            m[6] !== _ || m[7] !== x || m[8] !== d
              ? ((p = ["workspace-users", _, x, ...d]), (m[6] = _), (m[7] = x), (m[8] = d), (m[9] = p))
              : (p = m[9]),
            m[10] !== _ || m[11] !== v || m[12] !== b || m[13] !== x
              ? ((h = (0, i.TE)(v) && null != _ && x.length > 0 && x === b),
                (m[10] = _),
                (m[11] = v),
                (m[12] = b),
                (m[13] = x),
                (m[14] = h))
              : (h = m[14]),
            m[15] !== _ || m[16] !== y || m[17] !== x
              ? ((f = (e) => {
                  let { signal: t } = e
                  if (null == _) throw Error("account id is required")
                  return u(_, x, AbortSignal.any([t, AbortSignal.timeout(15e3)]), { includeProfilePhotos: y })
                }),
                (m[15] = _),
                (m[16] = y),
                (m[17] = x),
                (m[18] = f))
              : (f = m[18]),
            m[19] !== p || m[20] !== h || m[21] !== f
              ? ((g = {
                  queryKey: p,
                  enabled: h,
                  networkMode: "always",
                  refetchOnReconnect: !0,
                  retry: !1,
                  queryFn: f,
                  staleTime: o.D.ONE_MINUTE,
                }),
                (m[19] = p),
                (m[20] = h),
                (m[21] = f),
                (m[22] = g))
              : (g = m[22]),
            (0, r.I)(g)
          )
        },
        We: async function (e, t, n) {
          try {
            return (
              await s.CodexRequest.safeGet("/spaces/people", {
                parameters: { query: { account_id: e, query: t, limit: 10, offset: 0 } },
                signal: n,
              })
            ).items
          } catch (e) {
            if (!(e instanceof d.FetchError && 404 === e.status)) throw e
          }
          return u(e, t, n)
        },
      },
    )
  },
  BSnr(e, t, n) {
    n.d(t, { X: () => l })
    var a = n("alUj"),
      r = n("niyd"),
      i = n("on57")
    let l = Object.assign(
      function (e) {
        let t,
          n,
          l = (0, r.c)(6),
          { children: o, id: s, className: c } = e
        return (
          l[0] !== c ? ((t = (0, i.A)("flex flex-col", c)), (l[0] = c), (l[1] = t)) : (t = l[1]),
          l[2] !== o || l[3] !== s || l[4] !== t
            ? ((n = (0, a.jsx)("section", { id: s, className: t, children: o })),
              (l[2] = o),
              (l[3] = s),
              (l[4] = t),
              (l[5] = n))
            : (n = l[5]),
          n
        )
      },
      {
        Header: function (e) {
          let t,
            n,
            l,
            o,
            s,
            c,
            d,
            u = (0, r.c)(36),
            {
              title: p,
              subtitle: h,
              actions: f,
              actionsAlignment: g,
              className: m,
              size: I,
              showDivider: y,
              titleGap: _,
              spacing: v,
              subtitlePlacement: x,
              subtitleWrap: b,
            } = e,
            A = void 0 === I ? "default" : I,
            w = void 0 === v ? "default" : v,
            j = void 0 === x ? "below-title" : x,
            q = void 0 === b ? "balance" : b,
            k = null != p,
            S = null != h,
            D = null != f,
            C = "compact" === A
          u[0] !== C || u[1] !== A || u[2] !== h || u[3] !== j || u[4] !== q
            ? ((t = h
                ? (0, a.jsx)("div", {
                    className: (0, i.A)(
                      "font-normal text-secondary group-data-[density=compact]/settings:text-wrap",
                      "balance" === q ? "text-balance" : "text-wrap",
                      C && "text-xs leading-4",
                      "overview" === A && "text-settings-overview-subtitle",
                      !C && "overview" !== A && "text-sm leading-[18px]",
                      "below-header" === j && "w-full",
                    ),
                    children: h,
                  })
                : null),
              (u[0] = C),
              (u[1] = A),
              (u[2] = h),
              (u[3] = j),
              (u[4] = q),
              (u[5] = t))
            : (t = u[5])
          let P = t
          if (!k && !S && !D) {
            let e
            return (
              u[6] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, a.jsx)(a.Fragment, {})), (u[6] = e))
                : (e = u[6]),
              e
            )
          }
          let M =
              k &&
              (void 0 === y || y) &&
              "overview" !== A &&
              "[[data-settings-panel]_&]:border-b [[data-settings-panel]_&]:border-default",
            R = "below-header" === j ? "flex-wrap gap-x-4 gap-y-0.5" : "gap-4",
            E = S && "compact" === w && "pb-2",
            N = S && "compact" !== w && "pb-3",
            O = !S && "overview" === A && "items-center pb-3"
          u[7] !== m ||
          u[8] !== S ||
          u[9] !== C ||
          u[10] !== A ||
          u[11] !== w ||
          u[12] !== E ||
          u[13] !== N ||
          u[14] !== O ||
          u[15] !== M ||
          u[16] !== R
            ? ((n = (0, i.A)(
                "flex justify-between group-data-[density=compact]/settings:min-h-0 group-data-[density=compact]/settings:pb-3",
                M,
                R,
                E,
                N,
                O,
                !S &&
                  "overview" !== A &&
                  (0, i.A)("items-center pb-1.5", "compact" === w ? "min-h-8" : "min-h-toolbar"),
                S && C && "items-center",
                S && !C && "items-start",
                m,
              )),
              (u[7] = m),
              (u[8] = S),
              (u[9] = C),
              (u[10] = A),
              (u[11] = w),
              (u[12] = E),
              (u[13] = N),
              (u[14] = O),
              (u[15] = M),
              (u[16] = R),
              (u[17] = n))
            : (n = u[17])
          let U =
            "none" === (void 0 === _ ? "default" : _)
              ? "gap-0"
              : "gap-0.5 group-data-[density=compact]/settings:gap-0.75"
          ;(u[18] !== U ? ((l = (0, i.A)("flex min-w-0 flex-1 flex-col", U)), (u[18] = U), (u[19] = l)) : (l = u[19]),
            u[20] !== S || u[21] !== A || u[22] !== p
              ? ((o = p
                  ? (0, a.jsx)("div", {
                      className: (0, i.A)(
                        "text-default group-data-[density=compact]/settings:text-lg group-data-[density=compact]/settings:leading-5",
                        "overview" === A ? "text-settings-overview-title font-settings-overview" : "font-medium",
                        "compact" === A && "text-sm leading-[18px]",
                        ("large" === A || ("default" === A && S)) && "text-lg",
                        ("base" === A || ("default" === A && !S)) && "text-base",
                      ),
                      children: p,
                    })
                  : null),
                (u[20] = S),
                (u[21] = A),
                (u[22] = p),
                (u[23] = o))
              : (o = u[23]))
          let T = "below-title" === j ? P : null
          ;(u[24] !== l || u[25] !== o || u[26] !== T
            ? ((s = (0, a.jsxs)("div", { className: l, children: [o, T] })),
              (u[24] = l),
              (u[25] = o),
              (u[26] = T),
              (u[27] = s))
            : (s = u[27]),
            u[28] !== f || u[29] !== g
              ? ((c = f
                  ? (0, a.jsx)("div", {
                      className: (0, i.A)("flex items-center gap-2", "end" === g && "self-end"),
                      children: f,
                    })
                  : null),
                (u[28] = f),
                (u[29] = g),
                (u[30] = c))
              : (c = u[30]))
          let $ = "below-header" === j ? P : null
          return (
            u[31] !== n || u[32] !== s || u[33] !== c || u[34] !== $
              ? ((d = (0, a.jsxs)("div", { className: n, children: [s, c, $] })),
                (u[31] = n),
                (u[32] = s),
                (u[33] = c),
                (u[34] = $),
                (u[35] = d))
              : (d = u[35]),
            d
          )
        },
        Content: function (e) {
          let t,
            n,
            l = (0, r.c)(5),
            { children: o, className: s } = e
          return (
            l[0] !== s ? ((t = (0, i.A)("flex flex-col gap-1.5", s)), (l[0] = s), (l[1] = t)) : (t = l[1]),
            l[2] !== o || l[3] !== t
              ? ((n = (0, a.jsx)("div", { className: t, children: o })), (l[2] = o), (l[3] = t), (l[4] = n))
              : (n = l[4]),
            n
          )
        },
        Footer: function (e) {
          let t,
            n,
            l = (0, r.c)(6),
            { children: o, className: s, variant: c } = e,
            d =
              "action" === (void 0 === c ? "description" : c)
                ? "pt-4 text-sm leading-5"
                : "px-4 pt-1.5 text-xs leading-4"
          return (
            l[0] !== s || l[1] !== d
              ? ((t = (0, i.A)("text-balance text-secondary", d, s)), (l[0] = s), (l[1] = d), (l[2] = t))
              : (t = l[2]),
            l[3] !== o || l[4] !== t
              ? ((n = (0, a.jsx)("div", { className: t, children: o })), (l[3] = o), (l[4] = t), (l[5] = n))
              : (n = l[5]),
            n
          )
        },
      },
    )
  },
  Z1L7(e, t, n) {
    function a(e) {
      return e.name ?? e.email ?? e.id
    }
    n.d(
      t,
      {},
      {
        $4: a,
        BM: function ({
          currentAccountUserId: e,
          existingAccountUserIds: t,
          selectedAccountUserIds: n,
          workspaceUsers: a,
        }) {
          let r = new Set(t),
            i = new Set(n)
          return a?.filter((t) => t.account_user_id !== e && !r.has(t.account_user_id) && !i.has(t.account_user_id))
        },
        xP: function (e) {
          return {
            chipLabel: e.email ?? void 0,
            colorKey: e.account_user_id,
            id: `user:${e.account_user_id}`,
            label: a(e),
            secondaryLabel: e.email ?? void 0,
          }
        },
      },
    )
  },
  GEsy(e, t, n) {
    var a = n("niyd"),
      r = n("AApV")
    n.d(
      t,
      {},
      {
        o: function (e, t) {
          let n,
            i,
            l = (0, a.c)(4),
            [o, s] = (0, r.useState)(e)
          return (
            l[0] !== t || l[1] !== e
              ? ((n = () => {
                  let n = window.setTimeout(() => s(e), t)
                  return () => window.clearTimeout(n)
                }),
                (i = [e, t]),
                (l[0] = t),
                (l[1] = e),
                (l[2] = n),
                (l[3] = i))
              : ((n = l[2]), (i = l[3])),
            (0, r.useEffect)(n, i),
            o
          )
        },
      },
    )
  },
}
//# sourceMappingURL=493294.2ea9ec7ed3.js.map
