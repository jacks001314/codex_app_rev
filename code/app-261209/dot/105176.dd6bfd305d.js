export const __rspack_esm_ids = [105176]
export const __webpack_modules__ = {
  qqQg(e, t) {
    t.A = {
      compactSheet: "compactSheet-YRMtlr",
      settings: "settings-ACi4tI",
      apps: "apps-vlxLXi",
      settingsBody: "settingsBody-HBa3Li",
      settingsHeader: "settingsHeader-vDMMqq",
      settingsContent: "settingsContent-Hdba8z",
      settingsTitle: "settingsTitle-XHbODs",
      browseApps: "browseApps-HVmN6s",
      appGroup: "appGroup-upNOIK",
    }
  },
  LMw7(e, t, n) {
    var l = n("alUj"),
      a = n("niyd"),
      s = n("on57")
    n.d(
      t,
      {},
      {
        Q: function (e) {
          let t,
            n,
            o,
            r,
            i,
            c,
            d = (0, a.c)(12)
          d[0] !== e
            ? (({ children: t, className: n, tone: r, ...o } = e),
              (d[0] = e),
              (d[1] = t),
              (d[2] = n),
              (d[3] = o),
              (d[4] = r))
            : ((t = d[1]), (n = d[2]), (o = d[3]), (r = d[4]))
          let u = "danger" === (void 0 === r ? "secondary" : r) ? "text-chart-red" : "text-tertiary"
          return (
            d[5] !== n || d[6] !== u
              ? ((i = (0, s.A)(
                  "flex min-h-[var(--height-token-row)] items-center justify-center gap-2 py-row-y text-[length:var(--detail-row-font-size,var(--text-base))] leading-5",
                  u,
                  n,
                )),
                (d[5] = n),
                (d[6] = u),
                (d[7] = i))
              : (i = d[7]),
            d[8] !== t || d[9] !== o || d[10] !== i
              ? ((c = (0, l.jsx)("div", { className: i, ...o, children: t })),
                (d[8] = t),
                (d[9] = o),
                (d[10] = i),
                (d[11] = c))
              : (c = d[11]),
            c
          )
        },
      },
    )
  },
  MplM(e, t, n) {
    n.d(t, { i: () => p, X: () => u })
    var l = n("alUj"),
      a = n("niyd"),
      s = n("AApV"),
      o = n("Uokk"),
      r = n("ygO2"),
      i = n("bVeK"),
      c = n("v0Gf"),
      d = "list-cIVMJV"
    function u(e) {
      let t,
        n,
        s,
        u,
        p,
        m,
        g,
        h,
        f,
        x,
        y = (0, a.c)(28),
        {
          search: j,
          list: b,
          detail: v,
          actions: I,
          showDetail: k,
          onBack: _,
          pending: A,
          variant: w,
          detailKey: S,
          detailState: N,
        } = e,
        C = void 0 !== A && A,
        q = void 0 === w ? "apps" : w,
        D = k ? "detail" : "list"
      ;(y[0] !== j
        ? ((t = (0, l.jsx)("div", { className: "search-r6LVQ8", children: j })), (y[0] = j), (y[1] = t))
        : (t = y[1]),
        y[2] !== b || y[3] !== q
          ? ((n =
              "templates" === q
                ? (0, l.jsx)(c.Q, { className: "listRegion-C58MCc", fade: "none", scrollClassName: d, children: b })
                : (0, l.jsx)("div", { className: d, children: b })),
            (y[2] = b),
            (y[3] = q),
            (y[4] = n))
          : (n = y[4]),
        y[5] !== t || y[6] !== n
          ? ((s = (0, l.jsxs)("div", { className: "sidebar-n13_mX", children: [t, n] })),
            (y[5] = t),
            (y[6] = n),
            (y[7] = s))
          : (s = y[7]),
        y[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, l.jsx)(i.tOb, {})),
            (p = (0, l.jsx)(o.A, { id: "codex.splitPicker.back", defaultMessage: "Back" })),
            (y[8] = u),
            (y[9] = p))
          : ((u = y[8]), (p = y[9])),
        y[10] !== _ || y[11] !== C
          ? ((m = (0, l.jsx)("div", {
              className: "mobileBack-nHF0tE",
              children: (0, l.jsxs)(r.$, {
                color: "ghostSecondary",
                size: "catalogBack",
                disabled: C,
                onClick: _,
                children: [u, p],
              }),
            })),
            (y[10] = _),
            (y[11] = C),
            (y[12] = m))
          : (m = y[12]))
      let M = void 0 !== N && N ? "status" : void 0
      return (
        y[13] !== v || y[14] !== S || y[15] !== M
          ? ((g = (0, l.jsx)("div", { className: "detail-QxRILA", "data-state": M, children: v }, S)),
            (y[13] = v),
            (y[14] = S),
            (y[15] = M),
            (y[16] = g))
          : (g = y[16]),
        y[17] !== I
          ? ((h = null != I ? (0, l.jsx)("div", { className: "actions-cqYynd", children: I }) : null),
            (y[17] = I),
            (y[18] = h))
          : (h = y[18]),
        y[19] !== m || y[20] !== g || y[21] !== h
          ? ((f = (0, l.jsxs)("div", { className: "main-YdBAY6", children: [m, g, h] })),
            (y[19] = m),
            (y[20] = g),
            (y[21] = h),
            (y[22] = f))
          : (f = y[22]),
        y[23] !== f || y[24] !== D || y[25] !== s || y[26] !== q
          ? ((x = (0, l.jsxs)("div", {
              className: "layout-hCNKMN",
              "data-variant": q,
              "data-mobile-pane": D,
              children: [s, f],
            })),
            (y[23] = f),
            (y[24] = D),
            (y[25] = s),
            (y[26] = q),
            (y[27] = x))
          : (x = y[27]),
        x
      )
    }
    function p(e) {
      let t,
        n,
        o,
        r,
        i = (0, a.c)(17),
        { icon: c, children: d, selected: u, disabled: p, endAdornment: m, onSelect: g } = e,
        h = (0, s.useId)(),
        f = (0, s.useId)(),
        x = null == m ? void 0 : f
      return (
        i[0] !== c
          ? ((t = (0, l.jsx)("span", {
              className: "inline-flex size-5 shrink-0 items-center justify-center",
              "aria-hidden": "true",
              children: c,
            })),
            (i[0] = c),
            (i[1] = t))
          : (t = i[1]),
        i[2] !== d || i[3] !== h
          ? ((n = (0, l.jsx)("span", { id: h, className: "min-w-0 flex-1 truncate text-start", children: d })),
            (i[2] = d),
            (i[3] = h),
            (i[4] = n))
          : (n = i[4]),
        i[5] !== f || i[6] !== m
          ? ((o = null == m ? null : (0, l.jsx)("span", { id: f, children: m })), (i[5] = f), (i[6] = m), (i[7] = o))
          : (o = i[7]),
        i[8] !== p ||
        i[9] !== h ||
        i[10] !== g ||
        i[11] !== u ||
        i[12] !== x ||
        i[13] !== t ||
        i[14] !== n ||
        i[15] !== o
          ? ((r = (0, l.jsxs)("button", {
              type: "button",
              className: "item-bRDNsf",
              "aria-labelledby": h,
              "aria-describedby": x,
              "aria-pressed": u,
              disabled: p,
              onClick: g,
              children: [t, n, o],
            })),
            (i[8] = p),
            (i[9] = h),
            (i[10] = g),
            (i[11] = u),
            (i[12] = x),
            (i[13] = t),
            (i[14] = n),
            (i[15] = o),
            (i[16] = r))
          : (r = i[16]),
        r
      )
    }
  },
  QoeD(e, t, n) {
    var l = n("alUj"),
      a = n("niyd"),
      s = n("RqCy"),
      o = n("PGrW"),
      r = n("AApV"),
      i = n("ho10"),
      c = n("VsZQ"),
      d = n("Uokk"),
      u = n("SPnB"),
      p = n("MM0V"),
      m = n("ygO2"),
      g = n("fUne"),
      h = n("mUDD"),
      f = n("zLIa"),
      x = n("OWtl"),
      y = n("odCE"),
      j = n("VDGE"),
      b = n("gczs"),
      v = n("LBQ7"),
      I = n("nhrr")
    function k(e) {
      let t,
        n,
        u,
        v,
        k,
        A,
        w,
        S,
        N,
        C,
        q,
        D,
        M,
        P,
        R,
        O = (0, a.c)(118),
        { target: U, pluginId: T, pluginName: L, picker: E, onBack: z, onSavingChange: F, userId: $ } = e,
        B = (0, s.gh)(x.u),
        Q = (0, c.A)(),
        K = (0, r.useId)(),
        W = (0, o.L7)((0, s.WT)(b.jO, U.accountId)),
        G = null != E
      O[0] !== T || O[1] !== G || O[2] !== U.accountId || O[3] !== U.serviceAccountId || O[4] !== $
        ? ((t = {
            accountId: U.accountId,
            dotServiceAccountId: U.serviceAccountId,
            userId: $,
            pluginId: T,
            useFreshCache: G,
          }),
          (O[0] = T),
          (O[1] = G),
          (O[2] = U.accountId),
          (O[3] = U.serviceAccountId),
          (O[4] = $),
          (O[5] = t))
        : (t = O[5])
      let { data: Y, isStale: V, isFetchedAfterMount: X, error: H, refetch: Z, isFetching: J } = (0, s.S2)(b.XR, t),
        [ee, et] = (0, r.useState)(),
        [en, el] = (0, r.useState)("editing"),
        ea = (0, r.useRef)(null)
      !ee && Y && !H && (X || (E && !V)) && et(_(Y, U.serviceAccountId))
      let es = "saving" === en,
        eo = (W || !1) && null != ee && "saved" !== en
      O[6] !== ee || O[7] !== eo || O[8] !== es || O[9] !== en
        ? ((n = eo && !es && "conflict" !== en && "" !== ee.reason.trim()),
          (O[6] = ee),
          (O[7] = eo),
          (O[8] = es),
          (O[9] = en),
          (O[10] = n))
        : (n = O[10])
      let er = n
      O[11] !== er || O[12] !== ee || O[13] !== F || O[14] !== T || O[15] !== B || O[16] !== U || O[17] !== $
        ? ((u = function (e) {
            ;(e.preventDefault(),
              e.stopPropagation(),
              er &&
                $ &&
                ((ea.current = ea.current ?? crypto.randomUUID()),
                F?.(!0),
                el("saving"),
                (0, b.DT)(B, {
                  target: U,
                  pluginId: T,
                  userId: $,
                  pending: ee.pending,
                  reason: ee.reason,
                  audience: ee.audience,
                  idempotencyKey: ea.current,
                })
                  .then((e) => el(e ? "saved" : "conflict"))
                  .catch((e) => el(e instanceof j.fk && 409 === e.status ? "conflict" : "error"))
                  .finally(() => F?.(!1))))
          }),
          (O[11] = er),
          (O[12] = ee),
          (O[13] = F),
          (O[14] = T),
          (O[15] = B),
          (O[16] = U),
          (O[17] = $),
          (O[18] = u))
        : (u = O[18])
      let ei = u
      O[19] !== Z || O[20] !== U.serviceAccountId
        ? ((v = async function () {
            let e = await Z()
            e.isSuccess && (et(_(e.data, U.serviceAccountId)), (ea.current = null), el("editing"))
          }),
          (O[19] = Z),
          (O[20] = U.serviceAccountId),
          (O[21] = v))
        : (v = O[21])
      let ec = v
      if (W)
        if (ee)
          if ("saved" === en) {
            let e,
              t = ee.pending ? "update" : "send"
            ;(O[27] !== t
              ? ((e = (0, l.jsx)(p.l, {
                  type: "success",
                  role: "status",
                  content: (0, l.jsx)(d.A, {
                    id: "sharedDot.connectionRequest.saved",
                    defaultMessage:
                      "{action, select, update {Your request has been updated} other {Request sent to your workspace admins}}",
                    values: { action: t },
                  }),
                })),
                (O[27] = t),
                (O[28] = e))
              : (e = O[28]),
              (k = e))
          } else {
            let e, t, n, a, s, o, r, i, c, u, m
            ;(O[29] !== ee.original || O[30] !== ee.pending
              ? ((e =
                  ee.original &&
                  (0, l.jsx)(p.l, {
                    content: (0, l.jsx)(d.A, {
                      id: "sharedDot.connectionRequest.previous",
                      defaultMessage:
                        "{state, select, pending {You already have a pending request for this connection. You can update it below} fulfilled {Your previous request was fulfilled. You can request another connection below} other {Your previous request was closed. You can request another connection below}}",
                      values: { state: ee.pending ? "pending" : ee.original.resolution },
                    }),
                  })),
                (O[29] = ee.original),
                (O[30] = ee.pending),
                (O[31] = e))
              : (e = O[31]),
              O[32] !== ee.original
                ? ((t =
                    ee.original?.closing_note &&
                    (0, l.jsx)("p", {
                      className: "text-sm whitespace-pre-wrap select-text",
                      children: ee.original.closing_note,
                    })),
                  (O[32] = ee.original),
                  (O[33] = t))
                : (t = O[33]))
            let g = E ? "picker" : "dialog"
            O[34] !== g
              ? ((n = (0, l.jsx)(d.A, {
                  id: "sharedDot.connectionRequest.reason",
                  defaultMessage:
                    "{view, select, picker {What access does this {dot} need?} other {Why do you need this connection?}}",
                  values: { view: g, dot: "dot" },
                })),
                (O[34] = g),
                (O[35] = n))
              : (n = O[35])
            let h = !E
            ;(O[36] !== Q || O[37] !== E
              ? ((a = E
                  ? void 0
                  : Q.formatMessage({ id: "sharedDot.connectionRequest.placeholder", defaultMessage: "Add a reason" })),
                (O[36] = Q),
                (O[37] = E),
                (O[38] = a))
              : (a = O[38]),
              O[39] !== ee
                ? ((s = (e) => et({ ...ee, reason: e.target.value })), (O[39] = ee), (O[40] = s))
                : (s = O[40]),
              O[41] !== ee.reason || O[42] !== es || O[43] !== h || O[44] !== a || O[45] !== s
                ? ((o = (0, l.jsx)(f.TM, {
                    autoFocus: h,
                    required: !0,
                    rows: 4,
                    maxLength: 4e3,
                    disabled: es,
                    value: ee.reason,
                    placeholder: a,
                    onChange: s,
                  })),
                  (O[41] = ee.reason),
                  (O[42] = es),
                  (O[43] = h),
                  (O[44] = a),
                  (O[45] = s),
                  (O[46] = o))
                : (o = O[46]),
              O[47] !== o || O[48] !== n
                ? ((r = (0, l.jsxs)("label", {
                    className: "flex flex-col gap-2 text-sm font-medium text-default",
                    children: [n, o],
                  })),
                  (O[47] = o),
                  (O[48] = n),
                  (O[49] = r))
                : (r = O[49]),
              O[50] !== ee || O[51] !== es || O[52] !== U.accountId
                ? ((i =
                    ee.audience &&
                    (0, l.jsx)(
                      I.f,
                      {
                        accountId: U.accountId,
                        disabled: es,
                        value: ee.audience,
                        onChange: (e) => et({ ...ee, audience: e }),
                      },
                      ee.original?.revision,
                    )),
                  (O[50] = ee),
                  (O[51] = es),
                  (O[52] = U.accountId),
                  (O[53] = i))
                : (i = O[53]),
              O[54] !== J || O[55] !== ec || O[56] !== en
                ? ((c =
                    "conflict" === en &&
                    (0, l.jsx)(p.l, {
                      type: "error",
                      role: "alert",
                      content: (0, l.jsx)(d.A, {
                        id: "sharedDot.connectionRequest.conflict",
                        defaultMessage:
                          "This request changed while you were editing. Reloading will discard your edits.",
                      }),
                      primaryCtaText: (0, l.jsx)(d.A, {
                        id: "sharedDot.connectionRequest.reload",
                        defaultMessage: "Reload request",
                      }),
                      isPrimaryCtaDisabled: J,
                      onPrimaryCtaClick: () => void ec(),
                    })),
                  (O[54] = J),
                  (O[55] = ec),
                  (O[56] = en),
                  (O[57] = c))
                : (c = O[57]),
              O[58] !== en
                ? ((u =
                    "error" === en &&
                    (0, l.jsx)(p.l, {
                      type: "error",
                      role: "alert",
                      content: (0, l.jsx)(d.A, {
                        id: "sharedDot.connectionRequest.error",
                        defaultMessage: "Couldn't save your request. Please try again",
                      }),
                    })),
                  (O[58] = en),
                  (O[59] = u))
                : (u = O[59]),
              O[60] !== r || O[61] !== i || O[62] !== c || O[63] !== u || O[64] !== e || O[65] !== t
                ? ((m = (0, l.jsxs)(l.Fragment, { children: [e, t, r, i, c, u] })),
                  (O[60] = r),
                  (O[61] = i),
                  (O[62] = c),
                  (O[63] = u),
                  (O[64] = e),
                  (O[65] = t),
                  (O[66] = m))
                : (m = O[66]),
              (k = m))
          }
        else {
          let e
          ;(O[23] !== H || O[24] !== J || O[25] !== Z
            ? ((e = H
                ? (0, l.jsx)(p.l, {
                    type: "error",
                    role: "alert",
                    content: (0, l.jsx)(d.A, {
                      id: "sharedDot.workspaceDraft.loadError",
                      defaultMessage: "Couldn\u2019t load your request",
                    }),
                    primaryCtaText: (0, l.jsx)(d.A, { id: "sharedDot.workspaceDraft.retry", defaultMessage: "Retry" }),
                    isPrimaryCtaDisabled: J,
                    onPrimaryCtaClick: () => void Z(),
                  })
                : (0, l.jsx)(y.j, {})),
              (O[23] = H),
              (O[24] = J),
              (O[25] = Z),
              (O[26] = e))
            : (e = O[26]),
            (k = e))
        }
      else {
        let e
        ;(O[22] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)(d.A, {
              id: "sharedDot.workspaceDraft.unavailable",
              defaultMessage: "Workspace connection requests are unavailable.",
            })),
            (O[22] = e))
          : (e = O[22]),
          (k = e))
      }
      let ed = E ? "back" : "cancel",
        eu = E ? "outline" : "secondary",
        ep = E ? "catalogAction" : void 0,
        em = "saved" === en ? "done" : ed
      ;(O[67] !== em
        ? ((A = (0, l.jsx)(d.A, {
            id: "sharedDot.connectionRequest.back",
            defaultMessage: "{action, select, done {Done} back {Back} other {Cancel}}",
            values: { action: em },
          })),
          (O[67] = em),
          (O[68] = A))
        : (A = O[68]),
        O[69] !== z || O[70] !== es || O[71] !== eu || O[72] !== ep || O[73] !== A
          ? ((w = (0, l.jsx)(m.$, { type: "button", disabled: es, onClick: z, color: eu, size: ep, children: A })),
            (O[69] = z),
            (O[70] = es),
            (O[71] = eu),
            (O[72] = ep),
            (O[73] = A),
            (O[74] = w))
          : (w = O[74]),
        O[75] !== er || O[76] !== ee || O[77] !== eo || O[78] !== K || O[79] !== E || O[80] !== es
          ? ((S =
              eo &&
              (0, l.jsx)(m.$, {
                type: "submit",
                form: K,
                color: "primary",
                disabled: !er,
                loading: es,
                size: E ? "catalogAction" : void 0,
                className: E ? "flex-1 justify-center" : void 0,
                children: E
                  ? (0, l.jsx)(d.A, {
                      id: "sharedDot.connectionRequest.pickerSubmit",
                      defaultMessage: "{action, select, update {Update request} other {Send request}}",
                      values: { action: ee.pending ? "update" : "send" },
                    })
                  : (0, l.jsx)(d.A, {
                      id: "sharedDot.connectionRequest.dialogSubmit",
                      defaultMessage: "{action, select, update {Save changes} other {Send}}",
                      values: { action: ee.pending ? "update" : "send" },
                    }),
              })),
            (O[75] = er),
            (O[76] = ee),
            (O[77] = eo),
            (O[78] = K),
            (O[79] = E),
            (O[80] = es),
            (O[81] = S))
          : (S = O[81]),
        O[82] !== w || O[83] !== S
          ? ((N = (0, l.jsxs)(l.Fragment, { children: [w, S] })), (O[82] = w), (O[83] = S), (O[84] = N))
          : (N = O[84]))
      let eg = N,
        eh = String(!!E?.dotName),
        ef = E?.dotName ?? ""
      O[85] !== L || O[86] !== eh || O[87] !== ef
        ? ((C = (0, l.jsx)(d.A, {
            id: "sharedDot.connectionRequest.description",
            defaultMessage:
              "Ask a workspace admin to set up a {pluginName} connection for {hasDotName, select, true {{dotName}} other {this {dot}}}",
            values: { pluginName: L, hasDotName: eh, dotName: ef, dot: "dot" },
          })),
          (O[85] = L),
          (O[86] = eh),
          (O[87] = ef),
          (O[88] = C))
        : (C = O[88])
      let ex = C
      if (E) {
        let e, t, n, a, s, o
        O[89] !== eg
          ? ((e = (0, l.jsx)("div", {
              className: "-mx-5 flex items-center gap-3 border-t border-subtle px-5 pt-3",
              children: eg,
            })),
            (O[89] = eg),
            (O[90] = e))
          : (e = O[90])
        let r = e
        return (
          O[91] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, l.jsx)("h3", {
                className: "text-base font-medium text-default",
                "data-connection-request-heading": !0,
                tabIndex: -1,
                children: (0, l.jsx)(d.A, {
                  id: "sharedDot.connectionRequest.title",
                  defaultMessage: "Request a connection",
                }),
              })),
              (O[91] = t))
            : (t = O[91]),
          O[92] !== ex
            ? ((n = (0, l.jsxs)("div", {
                children: [t, (0, l.jsx)("p", { className: "mt-1 text-sm text-secondary", children: ex })],
              })),
              (O[92] = ex),
              (O[93] = n))
            : (n = O[93]),
          O[94] !== k || O[95] !== K || O[96] !== ei || O[97] !== n
            ? ((a = (0, l.jsxs)("form", { id: K, onSubmit: ei, className: "flex flex-col gap-4", children: [n, k] })),
              (O[94] = k),
              (O[95] = K),
              (O[96] = ei),
              (O[97] = n),
              (O[98] = a))
            : (a = O[98]),
          O[99] !== r || O[100] !== E.footer
            ? ((s = E.footer ? (0, i.createPortal)(r, E.footer) : r), (O[99] = r), (O[100] = E.footer), (O[101] = s))
            : (s = O[101]),
          O[102] !== a || O[103] !== s
            ? ((o = (0, l.jsxs)(l.Fragment, { children: [a, s] })), (O[102] = a), (O[103] = s), (O[104] = o))
            : (o = O[104]),
          o
        )
      }
      return (
        O[105] === Symbol.for("react.memo_cache_sentinel")
          ? ((q = (0, l.jsx)(g.L3, {
              children: (0, l.jsx)(d.A, {
                id: "sharedDot.connectionRequest.dialogTitle",
                defaultMessage: "Request workspace connection",
              }),
            })),
            (O[105] = q))
          : (q = O[105]),
        O[106] !== ex
          ? ((D = (0, l.jsx)(h.OO, {
              children: (0, l.jsx)(h.c7, {
                titleSize: "base",
                subtitleSize: "sm",
                title: q,
                subtitle: (0, l.jsx)(g.rr, { children: ex }),
              }),
            })),
            (O[106] = ex),
            (O[107] = D))
          : (D = O[107]),
        O[108] !== k
          ? ((M = (0, l.jsx)(h.OO, { children: (0, l.jsx)("div", { className: "flex flex-col gap-4", children: k }) })),
            (O[108] = k),
            (O[109] = M))
          : (M = O[109]),
        O[110] !== eg
          ? ((P = (0, l.jsx)(h.OO, { children: (0, l.jsx)(h.Es, { children: eg }) })), (O[110] = eg), (O[111] = P))
          : (P = O[111]),
        O[112] !== K || O[113] !== ei || O[114] !== D || O[115] !== M || O[116] !== P
          ? ((R = (0, l.jsxs)(h.R4, { as: "form", id: K, size: "viewport", onSubmit: ei, children: [D, M, P] })),
            (O[112] = K),
            (O[113] = ei),
            (O[114] = D),
            (O[115] = M),
            (O[116] = P),
            (O[117] = R))
          : (R = O[117]),
        R
      )
    }
    function _(e, t) {
      let n = e.request,
        l = n?.status === "open" ? n : null
      return { original: n, pending: l, reason: l?.reason ?? "", audience: (0, v.mc)(l, t, e.requested_people_enabled) }
    }
    n.d(
      t,
      {},
      {
        f: function (e) {
          let t,
            n,
            r = (0, a.c)(10),
            i = (0, o.L7)((0, s.yv)(u.o8)),
            { accountId: c, dotId: d, serviceAccountId: p } = e.target
          return (
            r[0] !== c || r[1] !== d || r[2] !== e.pluginId || r[3] !== p || r[4] !== i
              ? ((t = JSON.stringify([c, i, d, p, e.pluginId])),
                (r[0] = c),
                (r[1] = d),
                (r[2] = e.pluginId),
                (r[3] = p),
                (r[4] = i),
                (r[5] = t))
              : (t = r[5]),
            r[6] !== e || r[7] !== t || r[8] !== i
              ? ((n = (0, l.jsx)(k, { ...e, userId: i }, t)), (r[6] = e), (r[7] = t), (r[8] = i), (r[9] = n))
              : (n = r[9]),
            n
          )
        },
      },
    )
  },
  gczs(e, t, n) {
    var l = n("RqCy"),
      a = n("SPnB"),
      s = n("Kwur"),
      o = n("LBQ7"),
      r = n("liTb"),
      i = n("OWtl"),
      c = n("OMIV"),
      d = n("rvFo")
    let u = (0, l.Q8)(i.u, (e, t, { get: n }) =>
      e.derived$(null, () => {
        let e = n(a.PO)
        return (
          n(c.JW, "853110088") &&
          "allowed" === n(a.m0).status &&
          !e.accountLoading &&
          "workspace" === e.accountStructure &&
          e.accountId === t &&
          n(a.chatGptAuthenticatedAccountId$) === t &&
          null != n(a.o8) &&
          n(c.JW, "971852422") &&
          n(c.JW, "2653599419")
        )
      }),
    )
    function p(e, { accountId: t, userId: n }) {
      if (null == n || e.get(a.o8) !== n || !e.get(u, t))
        throw Error("Authenticated request identity changed or is unavailable")
      return n
    }
    function m(e) {
      if (!e.dotServiceAccountId) throw Error("A Dot service account is required")
      return {
        request_type: "workspace_connection",
        target_id: e.pluginId,
        dot_service_account_id: e.dotServiceAccountId,
      }
    }
    let g = (0, l.vU)(i.u, (e, { get: t, scope: n }) => ({
      enabled: t(u, e.accountId) && null != e.userId && t(a.o8) === e.userId,
      queryKey: ["dot-workspace-connection-request", e.accountId, e.pluginId, e.userId, e.dotServiceAccountId],
      queryFn: async ({ signal: t }) => {
        let l = () => p(n, e),
          a = await s.Request.safePost("/admin-requests", {
            additionalHeaders: { "x-openai-use-sheep": "1" },
            expectedIdentity: { accountId: e.accountId, userId: l() },
            requestBody: { request: { operation: "get_latest", subject: m(e) } },
            signal: t,
            retry: !1,
            assertRequestCurrent: l,
          })
        return (t.throwIfAborted(), l(), a)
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
          let { target: n, pluginId: l, userId: a, pending: i, audience: c } = t,
            d = { accountId: n.accountId, dotServiceAccountId: n.serviceAccountId, pluginId: l, userId: a },
            u = () => {
              ;(t.assertCurrent?.(), p(e, d))
            },
            h = m(d),
            f = t.reason.trim(),
            x = (0, o.p6)(c, i)
          u()
          let y = await s.Request.safePost("/admin-requests", {
            additionalHeaders: { "x-openai-use-sheep": "1" },
            expectedIdentity: { accountId: n.accountId, userId: a },
            assertRequestCurrent: u,
            retry: !1,
            requestBody: {
              request: i
                ? { operation: "update", request_id: i.id, revision: i.revision, reason: f, ...x }
                : {
                    operation: "create",
                    subject: h,
                    idempotency_key: t.idempotencyKey,
                    origin_url: `https://chatgpt.com${(0, r.xP)(n.dotId)}`,
                    reason: f,
                    ...x,
                  },
            },
          })
          if ((u(), !y.request)) throw Error("Request response is missing")
          return (await e.query.cancel(g, d), u(), e.query.setData(g, d, y), (0, o.Qz)(y.request, f, c))
        },
        Es: p,
        XR: g,
        jO: u,
      },
    )
  },
  nhrr(e, t, n) {
    var l = n("alUj"),
      a = n("niyd"),
      s = n("RqCy"),
      o = n("PGrW"),
      r = n("AApV"),
      i = n("VsZQ"),
      c = n("Uokk"),
      d = n("SPnB"),
      u = n("ygO2"),
      p = n("bVeK"),
      m = n("NRR1"),
      g = n("rTPf"),
      h = n("OWtl"),
      f = n("Z1L7"),
      x = n("ENs9"),
      y = n("wuZu"),
      j = n("IZAr")
    let b = (0, s.Q8)(h.u, (e, t, { get: n }) =>
      e.derived$(null, () => t.map(({ id: e, label: t }) => t ?? n(g.xW, e))),
    )
    function v(e) {
      return { ...(0, f.xP)(e), id: e.account_user_id }
    }
    function I(e) {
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
            h,
            f,
            k,
            _,
            A,
            w,
            S,
            N,
            C,
            q,
            D,
            M = (0, a.c)(52),
            { accountId: P, value: R, onChange: O, disabled: U } = e,
            T = (0, i.A)(),
            [L, E] = (0, r.useState)(R.length > 0),
            [z, F] = (0, r.useState)(""),
            $ = (0, o.L7)((0, s.yv)(d.Kw)),
            B = (0, o.L7)((0, s.yv)(d.o8)),
            Q = (0, o.L7)((0, s.yv)(m.DO)) === P,
            K = R.length >= 20
          M[0] !== Q || M[1] !== K || M[2] !== U || M[3] !== z
            ? ((t = !Q || K || U ? "" : z.trim()), (M[0] = Q), (M[1] = K), (M[2] = U), (M[3] = z), (M[4] = t))
            : (t = M[4])
          let { data: W, isEnabled: G, isError: Y } = (0, s.S2)(g.DC, t)
          M[5] !== Q || M[6] !== R ? ((n = Q ? R : []), (M[5] = Q), (M[6] = R), (M[7] = n)) : (n = M[7])
          let V = (0, o.L7)((0, s.WT)(b, n))
          if (!L) {
            let e, t, n, a
            return (
              M[8] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = () => E(!0)),
                  (t = (0, l.jsx)(p.D_h, {})),
                  (n = (0, l.jsx)(c.A, {
                    id: "sharedDot.connectionRequest.addAudience",
                    defaultMessage: "Add people",
                  })),
                  (M[8] = e),
                  (M[9] = t),
                  (M[10] = n))
                : ((e = M[8]), (t = M[9]), (n = M[10])),
              M[11] !== U
                ? ((a = (0, l.jsxs)(u.$, {
                    type: "button",
                    color: "ghostSecondary",
                    className: "self-start",
                    disabled: U,
                    onClick: e,
                    children: [t, n],
                  })),
                  (M[11] = U),
                  (M[12] = a))
                : (a = M[12]),
              a
            )
          }
          M[13] !== T
            ? ((h = T.formatMessage({
                id: "sharedDot.connectionRequest.people",
                defaultMessage: "Who else might need access?",
              })),
              (M[13] = T),
              (M[14] = h))
            : (h = M[14])
          let X = h
          M[15] !== R ? ((f = new Set(R.map(I))), (M[15] = R), (M[16] = f)) : (f = M[16])
          let H = f,
            Z = !Q || !G || Y
          M[17] !== $ || M[18] !== W || M[19] !== B || M[20] !== H || M[21] !== Z
            ? ((k = Z
                ? []
                : W?.filter((e) => e.id !== B && e.account_user_id !== $ && !H.has(e.account_user_id)).map(v)),
              (M[17] = $),
              (M[18] = W),
              (M[19] = B),
              (M[20] = H),
              (M[21] = Z),
              (M[22] = k))
            : (k = M[22])
          let J = k,
            ee = Z ? "error" : "empty"
          ;(M[23] !== X
            ? ((_ = (0, l.jsx)("span", { className: "font-medium text-default", children: X })),
              (M[23] = X),
              (M[24] = _))
            : (_ = M[24]),
            M[25] !== T
              ? ((A = T.formatMessage({
                  id: "sharedDot.connectionRequest.peoplePlaceholder",
                  defaultMessage: "Search by name or email",
                })),
                (M[25] = T),
                (M[26] = A))
              : (A = M[26]))
          let et = K ? "limit" : ee
          return (
            M[27] !== et
              ? ((w = (0, l.jsx)(c.A, {
                  id: "sharedDot.connectionRequest.searchStatus",
                  defaultMessage:
                    "{status, select, limit {You can add up to {limit} people.} error {Couldn\u2019t search workspace members.} other {No matching workspace members}}",
                  values: { status: et, limit: 20 },
                })),
                (M[27] = et),
                (M[28] = w))
              : (w = M[28]),
            M[29] !== O || M[30] !== R
              ? ((S = (e) => {
                  let { id: t, label: n } = e
                  return O([...R, { id: t, label: n }])
                }),
                (M[29] = O),
                (M[30] = R),
                (M[31] = S))
              : (S = M[31]),
            M[32] !== U || M[33] !== J || M[34] !== X || M[35] !== z || M[36] !== S || M[37] !== A || M[38] !== w
              ? ((N = (0, l.jsx)(x.X, {
                  ariaLabel: X,
                  disabled: U,
                  loadingSize: "compact",
                  query: z,
                  onQueryChange: F,
                  placeholder: A,
                  options: J,
                  emptyMessage: w,
                  onSelectOption: S,
                })),
                (M[32] = U),
                (M[33] = J),
                (M[34] = X),
                (M[35] = z),
                (M[36] = S),
                (M[37] = A),
                (M[38] = w),
                (M[39] = N))
              : (N = M[39]),
            M[40] !== U || M[41] !== T || M[42] !== V || M[43] !== O || M[44] !== X || M[45] !== R
              ? ((C =
                  R.length > 0 &&
                  (0, l.jsx)(j.p, {
                    variant: "selection",
                    title: X,
                    children: R.map((e, t) => {
                      let { id: n, label: a } = e,
                        s =
                          V[t] ??
                          a ??
                          T.formatMessage(
                            { id: "sharedDot.connectionRequest.unavailablePerson", defaultMessage: "Member {number}" },
                            { number: t + 1 },
                          )
                      return (0, l.jsx)(
                        y.h,
                        {
                          size: "compact",
                          label: s,
                          colorKey: n,
                          trailingContent: (0, l.jsx)(u.$, {
                            type: "button",
                            color: "ghostSecondary",
                            size: "icon",
                            disabled: U,
                            "aria-label": T.formatMessage(
                              { id: "sharedDot.connectionRequest.removePerson", defaultMessage: "Remove {name}" },
                              { name: s },
                            ),
                            onClick: () => O(R.filter((e) => e.id !== n)),
                            children: (0, l.jsx)(p.Gmf, {}),
                          }),
                        },
                        n,
                      )
                    }),
                  })),
                (M[40] = U),
                (M[41] = T),
                (M[42] = V),
                (M[43] = O),
                (M[44] = X),
                (M[45] = R),
                (M[46] = C))
              : (C = M[46]),
            M[47] === Symbol.for("react.memo_cache_sentinel")
              ? ((q = (0, l.jsx)("p", {
                  className: "text-secondary",
                  children: (0, l.jsx)(c.A, {
                    id: "sharedDot.connectionRequest.audienceHelp",
                    defaultMessage: "You\u2019re already included. Admins decide who gets access.",
                  }),
                })),
                (M[47] = q))
              : (q = M[47]),
            M[48] !== N || M[49] !== C || M[50] !== _
              ? ((D = (0, l.jsxs)("div", { className: "flex min-w-0 flex-col gap-2 text-sm", children: [_, N, C, q] })),
                (M[48] = N),
                (M[49] = C),
                (M[50] = _),
                (M[51] = D))
              : (D = M[51]),
            D
          )
        },
      },
    )
  },
  LBQ7(e, t, n) {
    var l = n("SZCv"),
      a = n.n(l)
    function s(e, t) {
      if (null == e) return null
      let n = e.map(({ id: e }) => e)
      return a()(n, t?.requested_account_user_ids ?? []) ? null : { requested_account_user_ids: n }
    }
    n.d(
      t,
      {},
      {
        Qz: function (e, t, n) {
          return "open" === e.status && e.reason === t && null == s(n, e)
        },
        mc: function (e, t, n) {
          return t && !0 === n ? (e?.requested_account_user_ids ?? []).map((e) => ({ id: e })) : null
        },
        p6: s,
      },
    )
  },
  sxce(e, t, n) {
    var l = n("alUj"),
      a = n("niyd"),
      s = n("VsZQ"),
      o = n("X3K1"),
      r = n("AWNZ"),
      i = n("ZEx5")
    function c(e) {
      return (0, l.jsx)(
        r.ic,
        {
          size: "compact",
          inset: !1,
          icon: (0, l.jsx)(o.X, { size: "custom", className: "size-8 rounded-full" }),
          label: (0, l.jsx)(o.X, { as: "span", size: "sm", className: "block", widthPercent: e }),
          description: (0, l.jsx)(o.X, { as: "span", size: "sm", className: "block", widthPercent: 38 }),
          controlSizing: "content",
          control: (0, l.jsx)(o.X, { size: "custom", className: "h-5 w-8 rounded-full" }),
        },
        e,
      )
    }
    n.d(
      t,
      {},
      {
        p: function () {
          let e,
            t,
            n,
            o = (0, a.c)(5),
            r = (0, s.A)()
          return (
            o[0] !== r
              ? ((e = r.formatMessage({ id: "sharedDot.connections.loading", defaultMessage: "Loading connections" })),
                (o[0] = r),
                (o[1] = e))
              : (e = o[1]),
            o[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, l.jsx)(i.t, { variant: "rows", children: [56, 68, 44].map(c) })), (o[2] = t))
              : (t = o[2]),
            o[3] !== e
              ? ((n = (0, l.jsx)("div", { role: "status", "aria-label": e, children: t })), (o[3] = e), (o[4] = n))
              : (n = o[4]),
            n
          )
        },
      },
    )
  },
  zdp0(e, t, n) {
    var l = n("u2dk")
    n.d(
      t,
      {},
      {
        p: function (e) {
          return e && null == (0, l.kk)(e) ? e : void 0
        },
      },
    )
  },
  hYFa(e, t, n) {
    var l = n("alUj"),
      a = n("niyd"),
      s = n("FvYa"),
      o = n("bVeK"),
      r = n("E6P3"),
      i = n("a6Zv"),
      c = n("zdp0")
    n.d(
      t,
      {},
      {
        z: function (e) {
          let t,
            n,
            d,
            u,
            p,
            m = (0, a.c)(15),
            { className: g, connectorId: h, name: f, logoUrl: x, logoDarkUrl: y } = e,
            j = (0, i.Y)()
          m[0] !== x ? ((t = (0, c.p)(x)), (m[0] = x), (m[1] = t)) : (t = m[1])
          let b = t
          m[2] !== y ? ((n = (0, c.p)(y)), (m[2] = y), (m[3] = n)) : (n = m[3])
          let v = n,
            I = j ? (v ?? b) : (b ?? v),
            k = null == h ? void 0 : f
          ;(m[4] === Symbol.for("react.memo_cache_sentinel") ? ((d = (0, l.jsx)(o.wdY, {})), (m[4] = d)) : (d = m[4]),
            m[5] !== g || m[6] !== h || m[7] !== y || m[8] !== x || m[9] !== k
              ? ((u = (0, l.jsx)(s.R, {
                  alt: "",
                  className: g,
                  connectorId: h,
                  knownAppId: k,
                  logoUrl: x,
                  logoDarkUrl: y,
                  loadRemote: !1,
                  fallback: d,
                })),
                (m[5] = g),
                (m[6] = h),
                (m[7] = y),
                (m[8] = x),
                (m[9] = k),
                (m[10] = u))
              : (u = m[10]))
          let _ = u
          return (
            m[11] !== g || m[12] !== _ || m[13] !== I
              ? ((p = null == I ? _ : (0, l.jsx)(r.R, { alt: "", className: g, src: I, fallback: _ })),
                (m[11] = g),
                (m[12] = _),
                (m[13] = I),
                (m[14] = p))
              : (p = m[14]),
            p
          )
        },
      },
    )
  },
  tqyy(e, t, n) {
    n.d(t, { SharedDotPluginPicker: () => eP, SharedDotPluginSetup: () => eJ })
    var l = n("alUj"),
      a = n("niyd"),
      s = n("RqCy"),
      o = n("eT32"),
      r = n("Dcal"),
      i = n("Jcrc"),
      c = n("yCfc"),
      d = n("Ab4H"),
      u = n("Qj3r"),
      p = n("wBBm"),
      m = n("on57"),
      g = n("nucZ"),
      h = n("pkoC"),
      f = n.n(h),
      x = n("fo2r"),
      y = n("PGrW"),
      j = n("AApV"),
      b = n("Uokk"),
      v = n("VsZQ"),
      I = n("H5Qk"),
      k = n("hOO0"),
      _ = n("SPnB"),
      A = n("TjgH"),
      w = n("ygO2"),
      S = n("FkTw"),
      N = n("LMw7"),
      C = n("fUne"),
      q = n("mUDD"),
      D = n("cZk2"),
      M = n("HOLv"),
      P = n("bVeK"),
      R = n("Bbed"),
      O = n("okCa"),
      U = n("X3K1"),
      T = n("RNul"),
      L = n("MplM"),
      E = n("ibLK"),
      z = n("T1PX"),
      F = n("TjnS"),
      $ = n("QoeD"),
      B = n("jiwy"),
      Q = n("KOIp"),
      K = n("ciq1"),
      W = n("LWGR"),
      G = n("Ky7P"),
      Y = n("fu3W"),
      V = n("PlnU"),
      X = n("YFAr"),
      H = n("zMIV"),
      Z = n.n(H),
      J = n("ho10"),
      ee = n("To5n"),
      et = n("Ot7V"),
      en = n("jTFC"),
      el = n("q3j5"),
      ea = n("CPf1"),
      es = n("W6eU"),
      eo = n("kvzF"),
      er = "reply-cu0UtU"
    function ei(e) {
      let t,
        n,
        s,
        o,
        r,
        i,
        c,
        d,
        p,
        m,
        g,
        h,
        f,
        y = (0, a.c)(75),
        { api: v, profile: I, footer: k, teams: A, fallback: S } = e,
        N = (0, j.useRef)(null),
        [C, q] = (0, j.useState)(!1)
      y[0] !== A ? ((t = A ?? {}), (y[0] = A), (y[1] = t)) : (t = y[1])
      let { agent_user_connected: D, agent_user_chat_url: M } = t,
        R = (0, ee.zy)(),
        O = (0, ee.Zp)(),
        U = (0, x.Ul)(_.chatGptAuthenticatedAccountId$),
        T = (0, x.Ul)(_.chatGptAuthenticatedUserId$)
      y[2] !== U || y[3] !== R.state || y[4] !== I.id || y[5] !== T
        ? ((n = (0, V.Dr)(R.state, I.id, U, T)), (y[2] = U), (y[3] = R.state), (y[4] = I.id), (y[5] = T), (y[6] = n))
        : (n = y[6])
      let L = n
      ;(y[7] !== v ? ((s = (0, Y.UG)(v, v.dotId)), (y[7] = v), (y[8] = s)) : (s = y[8]),
        y[9] !== D || y[10] !== L || y[11] !== C
          ? ((o = (e) => !D && !C && null == L && "provisioning" === e.state.data),
            (y[9] = D),
            (y[10] = L),
            (y[11] = C),
            (y[12] = o))
          : (o = y[12]),
        y[13] !== s || y[14] !== o
          ? ((r = { ...s, staleTime: 15e3, enabled: o }), (y[13] = s), (y[14] = o), (y[15] = r))
          : (r = y[15]))
      let { data: E, isError: z } = (0, u.I)(r),
        F = !z && "provisioning" === E
      y[16] === Symbol.for("react.memo_cache_sentinel")
        ? ((i = function (e) {
            ;(q(e), requestAnimationFrame(() => N.current?.focus({ preventScroll: !0 })))
          }),
          (y[16] = i))
        : (i = y[16])
      let $ = i
      y[17] !== R || y[18] !== O || y[19] !== L
        ? ((c = function () {
            ;($(!1), null != L && O(R, { replace: !0, state: Z()(R.state, "orbitTeamsSetup") }))
          }),
          (y[17] = R),
          (y[18] = O),
          (y[19] = L),
          (y[20] = c))
        : (c = y[20])
      let B = c
      y[21] !== I.display_name ? ((d = (0, el.x)(I.display_name)), (y[21] = I.display_name), (y[22] = d)) : (d = y[22])
      let Q = !d
      y[23] !== Q || y[24] !== I.display_name
        ? ((p = Q ? I.display_name.trim() : "Dot"), (y[23] = Q), (y[24] = I.display_name), (y[25] = p))
        : (p = y[25])
      let K = p
      if ((D && C && q(!1), D && null != L)) {
        let e, t
        return (
          y[26] !== R.state ? ((e = Z()(R.state, "orbitTeamsSetup")), (y[26] = R.state), (y[27] = e)) : (e = y[27]),
          y[28] !== R || y[29] !== e
            ? ((t = (0, l.jsx)(ee.C5, { to: R, replace: !0, state: e })), (y[28] = R), (y[29] = e), (y[30] = t))
            : (t = y[30]),
          t
        )
      }
      if (C || null != L) {
        let e, t, n, a, s, o, r
        ;(y[31] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)(P.tOb, {})),
            (t = (0, l.jsx)(b.A, { id: "orbit.teams.picker.back", defaultMessage: "Back to Teams" })),
            (y[31] = e),
            (y[32] = t))
          : ((e = y[31]), (t = y[32])),
          y[33] !== B
            ? ((n = (0, l.jsxs)(w.$, {
                ref: N,
                type: "button",
                color: "ghostSecondary",
                size: "catalogBack",
                className: "self-start",
                onClick: B,
                children: [e, t],
              })),
              (y[33] = B),
              (y[34] = n))
            : (n = y[34]),
          y[35] === Symbol.for("react.memo_cache_sentinel") ? ((a = (0, l.jsx)(ea.MV, {})), (y[35] = a)) : (a = y[35]))
        let i = L ?? void 0
        return (
          y[36] !== I || y[37] !== i
            ? ((s = { kind: "shared", dot: I, resume: i }), (y[36] = I), (y[37] = i), (y[38] = s))
            : (s = y[38]),
          y[39] !== B || y[40] !== s
            ? ((o = (0, l.jsx)(j.Suspense, {
                fallback: a,
                children: (0, l.jsx)(eo.E, { target: s, mode: "setup", onClose: B }),
              })),
              (y[39] = B),
              (y[40] = s),
              (y[41] = o))
            : (o = y[41]),
          y[42] !== n || y[43] !== o
            ? ((r = (0, l.jsxs)("div", { className: "flex flex-col gap-3", children: [n, o] })),
              (y[42] = n),
              (y[43] = o),
              (y[44] = r))
            : (r = y[44]),
          r
        )
      }
      if (null != S) return S
      let W = null
      if (D) {
        if (M) {
          let e, t, n
          ;(y[55] !== M
            ? ((e = (e) =>
                (0, et.PQ)({ event: e, href: M, initiator: "side_panel_menu", openTarget: "external-browser" })),
              (y[55] = M),
              (y[56] = e))
            : (e = y[56]),
            y[57] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, l.jsx)(b.A, { id: "orbit.teams.contact.open", defaultMessage: "Open in Teams" })),
                (y[57] = t))
              : (t = y[57]),
            y[58] !== M || y[59] !== e
              ? ((n = (0, l.jsx)(w.z, {
                  href: M,
                  color: "primary",
                  size: "catalogAction",
                  className: "w-full justify-center",
                  onClick: e,
                  children: t,
                })),
                (y[58] = M),
                (y[59] = e),
                (y[60] = n))
              : (n = y[60]),
            (W = n))
        }
      } else {
        let e, t, n
        ;(y[45] !== F ? ((e = F ? void 0 : () => $(!0)), (y[45] = F), (y[46] = e)) : (e = y[46]),
          y[47] !== F || y[48] !== Q || y[49] !== K
            ? ((t = F
                ? (0, l.jsx)(b.A, {
                    id: "restricted.aeon.teams.setup.installing",
                    defaultMessage: "Adding to Teams\u2026",
                  })
                : (0, l.jsx)("span", {
                    className: "inline-flex min-w-0 whitespace-pre",
                    children: (0, l.jsx)(b.A, {
                      id: "orbit.teams.picker.add",
                      defaultMessage: "{hasName, select, true {Add {name} to Teams} other {Add your {dot} to Teams}}",
                      values: {
                        hasName: Q,
                        dot: "dot",
                        name: (0, l.jsx)("bdi", { className: "truncate", children: K }, "name"),
                      },
                    }),
                  })),
              (y[47] = F),
              (y[48] = Q),
              (y[49] = K),
              (y[50] = t))
            : (t = y[50]),
          y[51] !== F || y[52] !== e || y[53] !== t
            ? ((n = (0, l.jsx)(w.$, {
                ref: N,
                type: "button",
                color: "primary",
                size: "catalogAction",
                className: "w-full justify-center",
                "aria-disabled": F,
                onClick: e,
                children: t,
              })),
              (y[51] = F),
              (y[52] = e),
              (y[53] = t),
              (y[54] = n))
            : (n = y[54]),
          (W = n))
      }
      return (
        y[61] !== D || y[62] !== Q || y[63] !== K
          ? ((m = (0, l.jsx)("p", {
              className: "text-lg leading-snug font-medium wrap-anywhere text-default",
              children: D
                ? (0, l.jsx)(b.A, {
                    id: "orbit.teams.picker.connected",
                    defaultMessage:
                      "{hasName, select, true {{name} is connected to Teams} other {Your {dot} is connected to Teams}}",
                    values: { hasName: Q, name: K, dot: "dot" },
                  })
                : (0, l.jsx)(b.A, {
                    id: "orbit.teams.picker.intro",
                    defaultMessage:
                      "{hasName, select, true {Chat with {name} in Teams} other {Chat with your {dot} in Teams}}",
                    values: { hasName: Q, name: K, dot: "dot" },
                  }),
            })),
            (y[61] = D),
            (y[62] = Q),
            (y[63] = K),
            (y[64] = m))
          : (m = y[64]),
        y[65] !== K || y[66] !== I
          ? ((g = (0, l.jsx)(ec, { profile: I, name: K })), (y[65] = K), (y[66] = I), (y[67] = g))
          : (g = y[67]),
        y[68] !== W || y[69] !== k
          ? ((h =
              null != k &&
              null != W &&
              (0, J.createPortal)(
                (0, l.jsx)("div", { className: "-mx-5 flex border-t border-subtle px-5 pt-3", children: W }),
                k,
              )),
            (y[68] = W),
            (y[69] = k),
            (y[70] = h))
          : (h = y[70]),
        y[71] !== m || y[72] !== g || y[73] !== h
          ? ((f = (0, l.jsxs)("div", { className: "flex flex-col gap-3", children: [m, g, h] })),
            (y[71] = m),
            (y[72] = g),
            (y[73] = h),
            (y[74] = f))
          : (f = y[74]),
        f
      )
    }
    function ec(e) {
      let t,
        n,
        s,
        o,
        r,
        i,
        c,
        d,
        u,
        p,
        m,
        g,
        h,
        f,
        x,
        y,
        j,
        v,
        k = (0, a.c)(31),
        { profile: _, name: A } = e
      k[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, l.jsx)(I.ib, { value: Date.UTC(2026, 0, 1, 9, 19), timeZone: "UTC" })), (k[0] = t))
        : (t = k[0])
      let w = t
      if (k[1] !== A) {
        let e
        ;(k[3] === Symbol.for("react.memo_cache_sentinel") ? ((e = /^@+/), (k[3] = e)) : (e = k[3]),
          (n = A.replace(e, "")),
          (k[1] = A),
          (k[2] = n))
      } else n = k[2]
      return (
        k[4] !== n
          ? ((s = (0, l.jsx)(b.A, {
              id: "orbit.teams.picker.mention",
              defaultMessage: "<mention>@{name}</mention> how\u2019s the TPS report coming along?",
              values: { name: n, mention: eu },
            })),
            (k[4] = n),
            (k[5] = s))
          : (s = k[5]),
        k[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, l.jsx)(P.TlE, { className: "sent-Rzm99w" })), (k[6] = o))
          : (o = k[6]),
        k[7] !== s
          ? ((r = (0, l.jsxs)("div", {
              className: "ms-5 me-5 flex flex-col items-end gap-0.5",
              children: [w, (0, l.jsxs)("div", { className: "question-wervz1", children: [s, o] })],
            })),
            (k[7] = s),
            (k[8] = r))
          : (r = k[8]),
        k[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, l.jsx)("div", {
              className: "divider-gn8oZV",
              children: (0, l.jsx)(b.A, { id: "orbit.teams.picker.replies", defaultMessage: "2 replies" }),
            })),
            (k[9] = i))
          : (i = k[9]),
        k[10] !== _
          ? ((c = (0, l.jsx)(en.QR, { className: "size-8 overflow-hidden rounded-full", profile: _ })),
            (k[10] = _),
            (k[11] = c))
          : (c = k[11]),
        k[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, l.jsx)(P.hEG, { className: "presence-VTu16b" })), (k[12] = d))
          : (d = k[12]),
        k[13] !== c
          ? ((u = (0, l.jsxs)("div", {
              className: "relative mt-5 size-8 shrink-0 rounded-full bg-surface-secondary",
              children: [c, d],
            })),
            (k[13] = c),
            (k[14] = u))
          : (u = k[14]),
        k[15] !== A
          ? ((p = (0, l.jsx)("bdi", { className: "truncate", children: A })), (k[15] = A), (k[16] = p))
          : (p = k[16]),
        k[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, l.jsx)("span", {
              className: "badge-Nzv04j",
              children: (0, l.jsx)(b.A, { id: "orbit.teams.picker.aiAgent", defaultMessage: "AI agent" }),
            })),
            (g = (0, l.jsx)("span", { className: "shrink-0", children: w })),
            (k[17] = m),
            (k[18] = g))
          : ((m = k[17]), (g = k[18])),
        k[19] !== p
          ? ((h = (0, l.jsxs)("div", { className: "flex w-full items-center gap-2", children: [p, m, g] })),
            (k[19] = p),
            (k[20] = h))
          : (h = k[20]),
        k[21] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, l.jsx)("div", {
              className: er,
              children: (0, l.jsx)(b.A, {
                id: "orbit.teams.picker.checking",
                defaultMessage: "I\u2019ll check the latest draft.",
              }),
            })),
            (k[21] = f))
          : (f = k[21]),
        k[22] === Symbol.for("react.memo_cache_sentinel")
          ? ((x = (0, l.jsxs)("div", {
              className: "flex max-w-full flex-col items-start gap-0.5",
              children: [
                f,
                (0, l.jsx)("div", {
                  className: er,
                  children: (0, l.jsx)(b.A, {
                    id: "orbit.teams.picker.status",
                    defaultMessage:
                      "It\u2019s <strong>on track</strong>. We\u2019re just waiting on the sales numbers.",
                    values: { strong: ed },
                  }),
                }),
              ],
            })),
            (k[22] = x))
          : (x = k[22]),
        k[23] !== h
          ? ((y = (0, l.jsxs)("div", {
              className: "flex min-w-0 flex-1 flex-col items-start gap-0.5",
              children: [h, x],
            })),
            (k[23] = h),
            (k[24] = y))
          : (y = k[24]),
        k[25] !== y || k[26] !== u
          ? ((j = (0, l.jsxs)("div", { className: "flex items-start gap-2", children: [u, y] })),
            (k[25] = y),
            (k[26] = u),
            (k[27] = j))
          : (j = k[27]),
        k[28] !== j || k[29] !== r
          ? ((v = (0, l.jsx)(es.jz, {
              children: (0, l.jsxs)("div", { "aria-hidden": !0, className: "thread-qaF764", children: [r, i, j] }),
            })),
            (k[28] = j),
            (k[29] = r),
            (k[30] = v))
          : (v = k[30]),
        v
      )
    }
    function ed(e) {
      return (0, l.jsx)("strong", { children: e }, "status")
    }
    function eu(e) {
      return (0, l.jsx)("bdi", { className: "mention-Uo9yDw", children: e }, "mention")
    }
    var ep = n("NnK8"),
      em = n("df05"),
      eg = n("cuPz"),
      eh = n("liQw"),
      ef = n("OWtl"),
      ex = n("AWNZ"),
      ey = n("ZEx5"),
      ej = n("OMIV"),
      eb = n("DV3c"),
      ev = n("GEsy"),
      eI = n("Sl7N"),
      ek = n("sxce"),
      e_ = n("hYFa"),
      eA = n("zdp0"),
      ew = n("wZQ4")
    function eS(e) {
      let t,
        n,
        s,
        o = (0, a.c)(11),
        { rootRef: r, hasNextPage: i, isFetching: c, isFetchingNextPage: d, loadingRows: u, onLoadNextPage: p } = e,
        [m, g] = (0, j.useState)(0)
      if (!i && !d) return null
      let h = i && !c
      return (
        o[0] !== p
          ? ((t = () => {
              let e = () => g(eN)
              p().then(e, e)
            }),
            (o[0] = p),
            (o[1] = t))
          : (t = o[1]),
        o[2] !== m || o[3] !== d || o[4] !== r || o[5] !== h || o[6] !== t
          ? ((n = (0, l.jsx)(
              ew.D,
              {
                rootRef: r,
                rootMargin: "0px 0px 120px",
                hasNextPage: h,
                isFetchingNextPage: d,
                loadingPlaceholder: null,
                onLoadNextPage: t,
              },
              m,
            )),
            (o[2] = m),
            (o[3] = d),
            (o[4] = r),
            (o[5] = h),
            (o[6] = t),
            (o[7] = n))
          : (n = o[7]),
        o[8] !== u || o[9] !== n
          ? ((s = (0, l.jsxs)(l.Fragment, { children: [n, u] })), (o[8] = u), (o[9] = n), (o[10] = s))
          : (s = o[10]),
        s
      )
    }
    function eN(e) {
      return e + 1
    }
    var eC = n("pLCN"),
      eq = n("qqQg")
    let eD = (0, R._)(
        async () =>
          (await Promise.all([n.e(219082), n.e(991905)]).then(() => n("RQls"))).SharedDotPluginConnectionPicker,
        {
          fallback: ({ plugin: e, onClose: t, presentation: n }) =>
            (0, l.jsx)(e0, { name: e.displayName, onClose: t, presentation: n }),
          errorFallback: ({ plugin: e, onClose: t, presentation: n }) =>
            (0, l.jsx)(e0, { name: e.displayName, onClose: t, status: "failed", presentation: n }),
        },
      ),
      eM = { connected: 0, workspace: 1, global: 2 }
    function eP(e) {
      let t,
        n,
        s,
        o,
        r,
        i,
        c,
        d,
        u = (0, a.c)(33),
        {
          target: p,
          inventory: g,
          inventoryError: h,
          onInventoryRetry: f,
          profile: x,
          connectionsLoaded: y,
          connectionsPending: v,
          headerButton: I,
          category: k,
          unconnectedDefaults: _,
          onClose: A,
          returnFocus: S,
          trigger: N,
        } = e,
        q = void 0 !== v && v,
        D = void 0 !== I && I,
        [M, R] = (0, j.useState)(!1),
        [O, U] = (0, j.useState)(!1),
        [T, L] = (0, j.useState)(!1),
        E = M || null != A,
        z = O || T
      u[0] !== A
        ? ((t = () => {
            ;(U(!1), L(!1), R(!1), A?.())
          }),
          (u[0] = A),
          (u[1] = t))
        : (t = u[1])
      let F = t
      u[2] !== D
        ? ((n = D
            ? (0, l.jsxs)(w.$, {
                color: "secondary",
                size: "toolbar",
                children: [(0, l.jsx)(P.xFs, {}), (0, l.jsx)(b.A, { ...e1.add })],
              })
            : (0, l.jsxs)(eb.x.ItemButton, {
                showChevron: !1,
                children: [
                  (0, l.jsx)(eb.x.ItemLeading, { variant: "intrinsic", children: (0, l.jsx)(P.xFs, {}) }),
                  (0, l.jsx)(eb.x.ItemLabel, { children: (0, l.jsx)(b.A, { ...e1.add }) }),
                ],
              })),
          (u[2] = D),
          (u[3] = n))
        : (n = u[3])
      let $ = n
      u[4] === Symbol.for("react.memo_cache_sentinel")
        ? ((s = (0, m.A)(eq.A.apps, eq.A.browseApps)), (u[4] = s))
        : (s = u[4])
      let B = !z
      ;(u[5] !== F || u[6] !== z
        ? ((o = (e) => {
            z || (e ? R(!0) : F())
          }),
          (u[5] = F),
          (u[6] = z),
          (u[7] = o))
        : (o = u[7]),
        u[8] !== S || u[9] !== N
          ? ((r = {
              "aria-describedby": void 0,
              onCloseAutoFocus: (e) => {
                null != S
                  ? (e.preventDefault(), S())
                  : N?.isConnected && (e.preventDefault(), N.focus({ preventScroll: !0 }))
              },
            }),
            (u[8] = S),
            (u[9] = N),
            (u[10] = r))
          : (r = u[10]))
      let Q = null == A ? $ : void 0
      return (
        u[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, l.jsx)(C.L3, {
              className: "sr-only",
              children: (0, l.jsx)(b.A, { id: "sharedDot.profile.pluginCatalogTitle", defaultMessage: "Plugins" }),
            })),
            (u[11] = i))
          : (i = u[11]),
        u[12] !== k ||
        u[13] !== F ||
        u[14] !== y ||
        u[15] !== q ||
        u[16] !== g ||
        u[17] !== h ||
        u[18] !== z ||
        u[19] !== f ||
        u[20] !== E ||
        u[21] !== x ||
        u[22] !== p ||
        u[23] !== _
          ? ((c =
              E &&
              (0, l.jsx)(eR, {
                target: p,
                inventory: g,
                inventoryError: h,
                onInventoryRetry: f,
                profile: x,
                category: k,
                connectionsLoaded: y,
                connectionsPending: q,
                unconnectedDefaults: _,
                saving: z,
                onSavingChange: U,
                onNestedDialogOpenChange: L,
                onClose: F,
              })),
            (u[12] = k),
            (u[13] = F),
            (u[14] = y),
            (u[15] = q),
            (u[16] = g),
            (u[17] = h),
            (u[18] = z),
            (u[19] = f),
            (u[20] = E),
            (u[21] = x),
            (u[22] = p),
            (u[23] = _),
            (u[24] = c))
          : (c = u[24]),
        u[25] !== z || u[26] !== E || u[27] !== c || u[28] !== B || u[29] !== o || u[30] !== r || u[31] !== Q
          ? ((d = (0, l.jsxs)(C.lG, {
              open: E,
              variant: "chatgpt",
              size: "responsiveSheet",
              unstyledContent: !0,
              contentClassName: s,
              showDialogClose: B,
              shouldIgnoreClickOutside: z,
              onOpenChange: o,
              contentProps: r,
              triggerContent: Q,
              children: [i, c],
            })),
            (u[25] = z),
            (u[26] = E),
            (u[27] = c),
            (u[28] = B),
            (u[29] = o),
            (u[30] = r),
            (u[31] = Q),
            (u[32] = d))
          : (d = u[32]),
        d
      )
    }
    function eR(e) {
      var t, n, o, i, c, p, h, I, A, N
      let C,
        q,
        D,
        R,
        U,
        T,
        H,
        Z,
        J,
        ee,
        et,
        en,
        el,
        ea,
        es,
        eo,
        er,
        ec,
        ed,
        eu,
        ex,
        ey,
        eb,
        ew,
        eN,
        eq,
        eP,
        eR = (0, a.c)(143),
        {
          target: eK,
          inventory: e1,
          inventoryError: e2,
          onInventoryRetry: e3,
          profile: e5,
          category: e4,
          connectionsLoaded: e6,
          connectionsPending: e7,
          unconnectedDefaults: e8,
          saving: e9,
          onSavingChange: te,
          onNestedDialogOpenChange: tt,
          onClose: tn,
        } = e,
        tl = (0, x.gh)(ef.u),
        ta = (0, v.A)(),
        ts = (0, j.useId)(),
        to = (0, z.I)(),
        tr = (0, E.U)("(max-width: 639px)"),
        ti = (0, j.useRef)(null),
        tc = (0, j.useRef)(null),
        td = (0, j.useRef)(null),
        tu = (0, j.useRef)(null),
        tp = (0, j.useRef)(null)
      eR[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((q = (e) => {
            ;((tu.current = e), (tp.current = e?.parentElement ?? null))
          }),
          (eR[0] = q))
        : (q = eR[0])
      let tm = q,
        tg = (0, x.Ul)(ep.X),
        th = (0, x.Ul)(B.Dj),
        tf = (0, x.Ul)(_.chatGptAuthenticatedAccountId$),
        tx = (0, x.Ul)(_.kf),
        ty = (0, x.Ul)(_.chatGptAuthenticatedUserId$),
        tj = (0, x.Ul)(eg.oY),
        tb = (0, x._U)(ej.JW, "496552014"),
        tv = (0, x._U)(em.QY, eK.dotId) || (tb && (0, em.kY)(e5, tx)),
        tI = null != eK.serviceAccountId && tf === eK.accountId && null != ty,
        tk = null != e5 && (0, F.bH)(e5) && (!tv || !0 === e5.created_by_me) && tI,
        t_ = tb && tv && tk,
        tA = (0, x._U)(Q.tf, tk ? eK : null),
        [tw, tS] = (0, j.useState)(""),
        [tN, tC] = (0, j.useState)(null),
        [tq, tD] = (0, j.useState)(null),
        [tM, tP] = (0, j.useState)(null),
        [tR, tO] = (0, j.useState)(null),
        [tU, tT] = (0, j.useState)(null),
        tL =
          null != tM &&
          (null == tR
            ? tq?.kind === "plugin" && tM.pluginId === tq.plugin.id
            : null == tM.pluginId && tM.connectorId === (0, k.$)(tR.id)),
        tE =
          null != tM &&
          tL &&
          tf === eK.accountId &&
          tM.userId === ty &&
          tM.target.accountId === eK.accountId &&
          tM.target.dotId === eK.dotId &&
          tM.target.serviceAccountId === eK.serviceAccountId
            ? tM
            : null
      eR[1] === Symbol.for("react.memo_cache_sentinel") ? ((D = { enabled: !1 }), (eR[1] = D)) : (D = eR[1])
      let tz = (0, x._U)(tk || tE?.change.source === "personal" ? em.Jb : null, eK, D)
      eR[2] === Symbol.for("react.memo_cache_sentinel") ? ((R = { enabled: !1 }), (eR[2] = R)) : (R = eR[2])
      let tF = (0, x._U)(tE?.change.source === "workspace" ? eg.N6 : null, eK, R)
      eR[3] !== tz ? ((U = tz ?? {}), (eR[3] = tz), (eR[4] = U)) : (U = eR[4])
      let { data: t$, error: tB, dataUpdatedAt: tQ, isLoading: tK } = U,
        tW = null == tB ? t$ : void 0
      if (tE?.refreshFrom != null) {
        let { change: e, refreshFrom: t } = tE
        ;("personal" === e.source
          ? null != tW && (tQ !== t || tW.some((t) => t.linkId === e.linkId && t.capability === e.capability))
          : tF?.error == null &&
            tF?.data?.workspaceConnections != null &&
            (tF.dataUpdatedAt !== t ||
              tF.data.workspaceConnections.some((t) => t.linkId === e.linkId && t.enabled === e.enabled))) &&
          (tE = null)
      }
      null != tM && null == tE && tP(null)
      let [tG, tY] = (0, j.useState)(null),
        [tV, tX] = (0, j.useState)(!1),
        [tH, tZ] = (0, j.useState)(null),
        [tJ, t0] = (0, j.useState)(null)
      eR[5] !== tw ? ((T = tw.trim()), (eR[5] = tw), (eR[6] = T)) : (T = eR[6])
      let t1 = T,
        t2 = (0, ev.o)(t1, 200),
        t3 = "" === t2,
        {
          data: t5,
          error: t4,
          fetchNextPage: t6,
          hasNextPage: t7,
          isFetching: t8,
          isEnabled: t9,
          isFetchNextPageError: ne,
          isFetchingNextPage: nt,
          isLoading: nn,
          isLoadingInitialResults: nl,
          retry: na,
        } = (0, x._U)(eg.C2, { accountId: eK.accountId, query: t2, ownerInstalledOnly: t_ }),
        ns = t5 ?? []
      eR[7] !== t5 ? ((H = new Set(t5?.map(ez))), (eR[7] = t5), (eR[8] = H)) : (H = eR[8])
      let no = H,
        nr = (e) => t_ && null != e && (null != t4 || !no.has(e)),
        ni = tq?.catalogId
      nr(ni) && (tD(null), tO(null), tT(null))
      let nc = tJ === t2,
        nd = null != t4 || nc,
        nu = null != e2 || nd,
        np = null == e1 || (tk && !0 === tK),
        nm = JSON.stringify([t2, tf, ty, tj, eK.accountId, eK.dotId, eK.serviceAccountId, tk, t_, e4]),
        ng = tN?.searchKey === nm
      eR[9] !== tN || eR[10] !== ng
        ? ((Z = ng ? tN.ids : new Set()), (eR[9] = tN), (eR[10] = ng), (eR[11] = Z))
        : (Z = eR[11])
      let nh = Z,
        nf = t3 && !ng,
        nx = !tv && tk && (null == e4 || "teamChat" === e4),
        ny = nx && th.isCapable,
        nj = new Map(),
        nb = t2.toLocaleLowerCase(ta.locale),
        nv = (e) => e.toLocaleLowerCase(ta.locale).includes(nb),
        nI = new Map()
      for (let e of (eR[12] !== e1?.listings
        ? ((J = e1?.listings ?? []), (eR[12] = e1?.listings), (eR[13] = J))
        : (J = eR[13]),
      eR[14] !== nr
        ? ((ee = (e) => !nr(e.installedPlugin?.servicePlugin?.id ?? e.id)), (eR[14] = nr), (eR[15] = ee))
        : (ee = eR[15]),
      J.filter(ee))) {
        let t = e.installedPlugin?.servicePlugin?.id ?? e.id
        !nI.has(t) && (nI.set(t, e), nv(e.displayName) && nj.set(t, e))
      }
      if (null != e1 || (t9 && tk && null == e2))
        for (let e of ns.filter((e) => !nr(e.id) && (!t_ || nv(e.displayName)))) {
          let t = e8.get(e.id),
            n = t ?? nI.get(e.id) ?? e
          if (!nj.has(e.id) && (eZ(n, tv) || (0, eI.hC)(e4, n.connectorId))) {
            if (!tv && eH(n)) {
              nj.set(e.id, n)
              continue
            }
            ;(null != t
              ? null != eK.serviceAccountId &&
                (null != n.connectorId ||
                  (0, eg.LD)(n, void 0, tg).length > 0 ||
                  (0, eh.BO)(e1?.workspaceConnections ?? [], n.id, n.connectorId).length > 0)
              : null == n.connectorId || (null != eK.serviceAccountId && e1?.directConnectionsAvailable !== !1)) &&
              nj.set(e.id, n)
          }
        }
      let nk = (function (e, t, n) {
          let l,
            o = (0, a.c)(5),
            r = (0, x.Ul)(_.chatGptAuthenticatedUserId$),
            i = (0, x._U)(ej.JW, "1329052020"),
            c = (0, y.L7)((0, s.yv)(X.IX))
          if (!e || !i || null == c || null == r || t?.scope !== "shared" || t.id !== n || (0, F.QU)(t)) return null
          let d = t.active_root_thread_id ?? n
          return (
            o[0] !== n || o[1] !== c || o[2] !== d || o[3] !== r
              ? ((l = (0, Y.zl)({ ...c, userId: r, dotId: n, threadId: d })),
                (o[0] = n),
                (o[1] = c),
                (o[2] = d),
                (o[3] = r),
                (o[4] = l))
              : (l = o[4]),
            l
          )
        })(ny && !tg.has(V.Ty), e5, eK.dotId),
        {
          entries: n_,
          hasSlackEntry: nA,
          hasTeamsEntry: nw,
        } = (function (e, t, n, l, a) {
          let s = [],
            o = !1,
            r = !1
          for (let i of e) {
            let e = t.get(i)
            null != e &&
              (!n && eH(e)
                ? a && !r && (s.push({ kind: "teams", catalogId: i, name: "Teams" }), (r = !0))
                : eZ(e, n)
                  ? l && !o && (s.push({ kind: "slack", catalogId: i, name: "Slack" }), (o = !0))
                  : s.push({ kind: "plugin", catalogId: i, name: e.displayName, plugin: e }))
          }
          return { entries: s, hasSlackEntry: o, hasTeamsEntry: r }
        })(new Set([...nh, ...ns.map(eE), ...nj.keys()]), nj, tv, ny, null != nk)
      eR[16] !== tW ? ((et = tW?.filter(eL) ?? []), (eR[16] = tW), (eR[17] = et)) : (et = eR[17])
      let nS = et
      if (nx && nS.length > 0) {
        let e = ta.formatMessage({ id: "sharedDot.profile.personalSlack", defaultMessage: "Personal Slack" })
        if (nv(e)) {
          let t = n_.findIndex(eT)
          n_.splice(t + 1, 0, { kind: "personalSlack", catalogId: "personal-slack", name: e })
        }
      }
      let nN = t1 !== t2 || (!nu && (nn || (0 === n_.length && (np || e7)))),
        nC = nw ? nk : null
      eR[18] !== nC ? ((en = (0, Y.Xr)(nC)), (eR[18] = nC), (eR[19] = en)) : (en = eR[19])
      let nq = (0, u.I)(en),
        nD = nq.data?.agent_user_connected === !0,
        nM = nA && (t3 ? t1 === t2 : !nN),
        {
          data: nP,
          error: nR,
          isFetching: nO,
          isLoading: nU,
          refetch: nT,
        } = (0, u.I)(
          (0, W.Rg)(tf, ty, nM ? eK.dotId : null, nM && null != tf && null != ty ? (0, K.lH)(tl, tf, ty) : void 0),
        ),
        nL = nN || (nf && (nl || (null == e2 && (np || e7 || nU)))),
        nE = nP?.status === "connected" && nP.available,
        nz = (function (e, t) {
          let n,
            { connectorIds: l, directConnectorIds: a, items: s } = e?.connections ?? {},
            o = eW(l),
            r = new Set(o),
            i = eW(a),
            c = null
          if (null != t) {
            t.connected ? r.add(t.connectorId) : r.delete(t.connectorId)
            let { change: e } = t
            switch (e.source) {
              case "workspace":
                c = e
                break
              case "personal":
                null == e.capability ? (n = e.linkId) : i.add(t.connectorId)
            }
          }
          let d = (s ?? []).filter(
            (e) =>
              r.has((0, k.$)(e.connectorId)) &&
              (0, eg.el)(e) &&
              ("workspace" !== e.source || e.linkId !== c?.linkId) &&
              ("shared" !== e.source || e.linkId !== n),
          )
          if (c?.enabled) {
            var u
            let t = e?.workspaceConnections?.find((e) => e.linkId === c.linkId)
            null != t &&
              d.push({
                source: "workspace",
                linkId: (u = t).linkId,
                connectorId: u.connectorId,
                canonicalPluginId: u.pluginId ?? void 0,
                displayName: u.connectorName,
                accountLabel: u.ownerName || u.name,
                removable: u.canManage,
              })
          }
          return {
            connectedAppIds: o,
            displayedAppIds: r,
            independentAppIds: i,
            ...(function (e) {
              let t = new Map(),
                n = new Set()
              for (let l of e) {
                let e = (0, k.$)(l.connectorId),
                  a = t.get(e) ?? []
                ;(a.push(l),
                  t.set(e, a),
                  "workspace" === l.source && null != l.canonicalPluginId && n.add(l.canonicalPluginId))
              }
              return { linksByApp: t, workspacePluginIds: n }
            })(d),
            projectedWorkspace: c,
            projectedPluginId: t?.pluginId,
          }
        })(e1, tE),
        { connectedAppIds: nF } = nz
      eR[20] !== e1
        ? ((el = (e) =>
            null != e1 &&
            (e1.installedIds.has(e.id) ||
              (null != e.connectorId &&
                e1.connections.items.some(
                  (t) => ("shared" !== t.source || !t.linkSharingBlocked) && (0, eg.Yz)(e, t),
                )))),
          (eR[20] = e1),
          (eR[21] = el))
        : (el = eR[21])
      let n$ = el,
        nB = n_.map((e) => {
          let t = nj.get(e.catalogId)?.scope === "WORKSPACE" ? "workspace" : "global"
          if ("plugin" !== e.kind) {
            let n = "personalSlack" === e.kind || ("slack" === e.kind ? nE : nD)
            return { entry: e, added: n, connected: 0, required: 0, section: n ? "connected" : t }
          }
          let {
              appIds: n,
              hasIndependentLink: l,
              workspaceLinkIsActive: a,
              workspaceChange: s,
            } = (function (e, t) {
              let { displayedAppIds: n, projectedWorkspace: l, projectedPluginId: a } = t
              if (null == e.connectorId) {
                let s = a === e.id ? l : null
                return {
                  appIds: n,
                  workspaceChange: s,
                  workspaceLinkIsActive: s?.enabled === !0 || t.workspacePluginIds.has(e.id),
                  hasIndependentLink: !1,
                }
              }
              let s = (0, k.$)(e.connectorId),
                o = t.linksByApp.get(s) ?? [],
                r = t.independentAppIds.has(s) || o.some((t) => (0, eg.Yz)(e, t)),
                i = n
              return (
                !r &&
                  o.some((e) => "workspace" === e.source && null != e.canonicalPluginId) &&
                  (i = new Set(n)).delete(s),
                { appIds: i, hasIndependentLink: r, workspaceLinkIsActive: !1, workspaceChange: null }
              )
            })(e.plugin, nz),
            o = (0, eg.Ns)(e.plugin, n, tg),
            r =
              a ||
              (null == s ? n$(e.plugin) : e1?.dotInstalledIds.has(e.plugin.id) === !0) ||
              (null != e.plugin.connectorId && o.connected > 0)
          return { entry: e, added: r, ...o, section: a || l || (r && o.connected >= o.required) ? "connected" : t }
        })
      if (nf && !nL && null != tW) {
        let e, t
        eR[22] !== tW ? ((e = new Set(tW.filter(em.QL).map(eU))), (eR[22] = tW), (eR[23] = e)) : (e = eR[23])
        let n = e
        eR[24] !== n
          ? ((t = (e) => {
              let { entry: t } = e
              if ("plugin" !== t.kind || "WORKSPACE" === t.plugin.scope) return !1
              let l = t.plugin.connectorId ?? t.plugin.connectionAppId ?? t.plugin.installedPlugin?.canonicalAppId
              return null != l && n.has((0, k.$)(l))
            }),
            (eR[24] = n),
            (eR[25] = t))
          : (t = eR[25])
        let [l, a] = f()(nB, t)
        nB = [...l, ...a]
      }
      !nL &&
        (nB.length !== nh.size ||
          nB.some((e) => {
            let { entry: t } = e
            return !nh.has(t.catalogId)
          })) &&
        tC({ searchKey: nm, ids: new Set(nB.map(eO)) })
      let nQ = t3
          ? ((t = nB),
            (n = ta.locale),
            (C = new Intl.Collator(n, { sensitivity: "base" })),
            t.toSorted((e, t) => {
              let n = eM[e.section] - eM[t.section]
              return 0 !== n || "global" === e.section ? n : C.compare(e.entry.name, t.entry.name)
            }))
          : f()(nB, (e) => {
              let { entry: t } = e
              return t.name.toLocaleLowerCase(ta.locale) === nb
            }).flat(),
        nK = e9 || null != tR || null != tU || nL,
        nW =
          ((o = nQ),
          (i = tq),
          (c = nK),
          (p = nL),
          c &&
          null != i &&
          (("slack" !== i.kind && "teams" !== i.kind) || (!p && o.some(({ entry: e }) => e.kind === i.kind)))
            ? i
            : p
              ? void 0
              : (o.find(({ entry: e }) => e.catalogId === i?.catalogId) ?? o[0])?.entry),
        nG = nW?.catalogId
      t3 && !nK && null != nW && ni !== nW.catalogId && tD(nW)
      let nY = null == tR ? null : tq,
        nV = nW?.kind === "slack",
        nX = nW?.kind === "plugin",
        nH = nX && null != e1,
        nZ = nX ? nW.plugin.id : null,
        nJ =
          null == nZ
            ? void 0
            : (e1?.listings.find((e) => {
                let { id: t } = e
                return t === nZ
              }) ?? e8.get(nZ)),
        n0 =
          nJ?.id === nZ && e1?.installedIds.has(nJ.id) && e1.directConnectionsAvailable && !e2 && tI
            ? (0, eg.GV)(nJ, (e) => nF.has((0, k.$)(e)), tg).map(k.$)
            : [],
        n1 = () => {
          requestAnimationFrame(() => tc.current?.focus({ preventScroll: !0 }))
        },
        n2 = () => {
          ;(tO(null), tP(null), tY("back"), n1())
        },
        n3 = () => {
          ;(tT(null), tY("back"), n1())
        },
        n5 =
          tv || null == eK.serviceAccountId
            ? void 0
            : (e) => {
                !e9 &&
                  nX &&
                  (tD(nW),
                  tT(e),
                  (0, Q.g7)(tl, eK, e.id),
                  tY("forward"),
                  tX(!0),
                  requestAnimationFrame(() => {
                    let e = ti.current?.querySelector("[data-connection-request-heading]")
                    ;(e ?? tc.current)?.focus({ preventScroll: !0 })
                  }))
              },
        n4 = nH && e1.dotInstalledIds.has(nW.plugin.id) && e1.workspaceInstalledIds.has(nW.plugin.id),
        n6 =
          null == tR &&
          nH &&
          (n4 ||
            (null == nW.plugin.connectorId &&
              (!e1.installedIds.has(nW.plugin.id) ||
                (e1.uninstallableIds?.has(nW.plugin.id) === !0 && !e1.workspaceInstalledIds.has(nW.plugin.id))))),
        n7 = () => {
          null != nW && nW.catalogId !== ni && tD(nW)
        }
      eR[26] !== ta
        ? ((ea = ta.formatMessage({
            id: "sharedDot.profile.pluginCatalogSearchLabel",
            defaultMessage: "Search plugins",
          })),
          (eR[26] = ta),
          (eR[27] = ea))
        : (ea = eR[27])
      let n8 = ea
      eR[28] !== tX
        ? ((es = (e) => {
            ;(tD(null), tO(null), tT(null), tP(null), tY(null), tX(!1), tS(e))
          }),
          (eR[28] = tX),
          (eR[29] = es))
        : (es = eR[29])
      let n9 = es,
        le = nB.length > 0 || null != nW,
        lt = null != t5 && !le && !nL && !nu && !e7 && !t8 && !t7
      eR[30] !== n9 || eR[31] !== tr || eR[32] !== t1 || eR[33] !== lt
        ? ((eo = lt
            ? (0, l.jsx)(S.i, {
                className: tr ? void 0 : "h-full",
                icon: (0, l.jsx)(M.I, { asset: r.H }),
                title: (0, l.jsx)("span", {
                  role: "status",
                  children: (0, l.jsx)(b.A, {
                    id: "sharedDot.profile.pluginCatalogNoMatches",
                    defaultMessage: "No plugins found",
                  }),
                }),
                actions:
                  "" !== t1
                    ? (0, l.jsx)(w.$, {
                        type: "button",
                        color: "secondary",
                        size: "toolbar",
                        onClick: () => {
                          ;(n9(""), td.current?.focus({ preventScroll: !0 }))
                        },
                        children: (0, l.jsx)(b.A, {
                          id: "sharedDot.profile.pluginCatalogClearSearch",
                          defaultMessage: "Clear search",
                        }),
                      })
                    : null,
              })
            : null),
          (eR[30] = n9),
          (eR[31] = tr),
          (eR[32] = t1),
          (eR[33] = lt),
          (eR[34] = eo))
        : (eo = eR[34])
      let ln = eo,
        ll = (!tr || tV) && nX && null != nW.plugin.connectorId && null == tR && null == tU,
        la = "workspace" === e2 && ll ? void 0 : e2,
        ls = null != la && null != e3,
        lo = null != t4 || ls,
        lr = nc || (null != la && e7) || (null != t4 && t8)
      eR[35] !== t4 || eR[36] !== e3 || eR[37] !== t2 || eR[38] !== na || eR[39] !== la
        ? ((er = () => {
            if ((null != la && e3?.(), null != t4)) {
              t0(t2)
              let e = () => {
                t0((e) => (e === t2 ? null : e))
              }
              na().then(e, e)
            }
          }),
          (eR[35] = t4),
          (eR[36] = e3),
          (eR[37] = t2),
          (eR[38] = na),
          (eR[39] = la),
          (eR[40] = er))
        : (er = eR[40])
      let li = er,
        lc = ne && null == la,
        ld = "workspace" === la && !nd,
        lu = !nL && (!tr || !tV) && ls && "visibility" !== la
      eR[41] !== lo ||
      eR[42] !== nd ||
      eR[43] !== le ||
      eR[44] !== tr ||
      eR[45] !== lc ||
      eR[46] !== ld ||
      eR[47] !== li ||
      eR[48] !== lr ||
      eR[49] !== e9 ||
      eR[50] !== la
        ? ((ec =
            null != la || nd
              ? (0, l.jsx)(e$, {
                  hasPartialResults: le,
                  isPaginationError: lc,
                  isWorkspaceOnlyError: ld,
                  isNarrowPicker: tr,
                  canRetry: lo && !e9,
                  loading: lr,
                  onRetry: li,
                })
              : null),
          (eR[41] = lo),
          (eR[42] = nd),
          (eR[43] = le),
          (eR[44] = tr),
          (eR[45] = lc),
          (eR[46] = ld),
          (eR[47] = li),
          (eR[48] = lr),
          (eR[49] = e9),
          (eR[50] = la),
          (eR[51] = ec))
        : (ec = eR[51])
      let lp = ec,
        lm = le ? lp : null,
        lg = le ? null : (lp ?? ln),
        lh = tr || nL ? null : lg,
        lf = !nL && !nc && (null == e2 || "workspace" === e2),
        lx = 0 === nB.length && !nu && (t7 || nt),
        ly = tR?.name ?? nW?.name,
        lj = null
      if (null != tU && null != eK.serviceAccountId) {
        let e, t
        eR[52] !== eK
          ? ((e = { ...eK, serviceAccountId: eK.serviceAccountId }), (eR[52] = eK), (eR[53] = e))
          : (e = eR[53])
        let n = e5?.display_name
        ;(eR[54] !== tH || eR[55] !== n
          ? ((t = { dotName: n, footer: tH }), (eR[54] = tH), (eR[55] = n), (eR[56] = t))
          : (t = eR[56]),
          (lj = (0, l.jsx)($.f, {
            target: e,
            picker: t,
            pluginId: tU.id,
            pluginName: tU.displayName,
            onBack: n3,
            onSavingChange: te,
          })))
      } else if (null != tR)
        lj = n0.includes((0, k.$)(tR.id))
          ? (0, l.jsx)(
              eD,
              {
                target: eK,
                plugin: { id: null, connectorId: tR.id, displayName: tR.name, logoPath: (0, eA.p)(tR.iconUrl) },
                presentation: "embedded",
                hasConnections: nF.has((0, k.$)(tR.id)),
                dotName: e5?.display_name,
                onClose: tn,
                onSavingChange: te,
                connectionProjection: tE,
                onConnectionProjectionChange: tP,
                onOpenRequest: n5,
                onNestedDialogOpenChange: tt,
              },
              tR.id,
            )
          : (0, l.jsx)(e0, { name: tR.name, onClose: tn, status: "unavailable", presentation: "embedded" })
      else if (nW?.kind === "personalSlack" && null != ty) {
        let e
        ;(eR[57] !== te || eR[58] !== nS || eR[59] !== eK || eR[60] !== ty
          ? ((e = (0, l.jsx)(eF, { target: eK, userId: ty, connections: nS, onSavingChange: te })),
            (eR[57] = te),
            (eR[58] = nS),
            (eR[59] = eK),
            (eR[60] = ty),
            (eR[61] = e))
          : (e = eR[61]),
          (lj = e))
      } else if (nW?.kind === "teams" && null != e5 && null != nk) {
        let e, t
        ;(eR[62] !== tH || eR[63] !== e5 || eR[64] !== nq || eR[65] !== nk
          ? ((h = e5),
            (I = nk),
            (A = nq),
            (N = tH),
            (t = null),
            null != A.error
              ? (t = (0, l.jsx)(eB, {
                  inline: !0,
                  message: (0, l.jsx)(b.A, {
                    id: "sharedDot.profile.pluginTeamsStatusLoadError",
                    defaultMessage: "Couldn\u2019t load Teams connection status",
                  }),
                  loading: A.isFetching,
                  onRetry: () => void A.refetch({ cancelRefetch: !1 }),
                  canRetry: !0,
                }))
              : (null == A.data || (A.isFetching && !A.data.agent_user_connected)) && (t = (0, l.jsx)(ek.p, {})),
            (e = (0, l.jsx)(ei, { api: I, profile: h, teams: A.data, fallback: t, footer: N }, h.id)),
            (eR[62] = tH),
            (eR[63] = e5),
            (eR[64] = nq),
            (eR[65] = nk),
            (eR[66] = e))
          : (e = eR[66]),
          (lj = e))
      } else if (null != nW && np) {
        let e
        ;(eR[67] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)(ek.p, {})), (eR[67] = e))
          : (e = eR[67]),
          (lj = e))
      } else if (nH)
        lj = (0, l.jsx)(
          eJ,
          {
            target: eK,
            selected: nW.plugin,
            inventory: e1,
            presentation: "embedded",
            footer: tH,
            onOpenRequiredApp: (e) =>
              null != nW &&
              null == tR &&
              !!n0.includes((0, k.$)(e.id)) &&
              (tD(nW), tO(e), tP(null), tY("forward"), tX(!0), n1(), !0),
            dotName: e5?.display_name,
            onClose: tn,
            connectionProjection: tE,
            onConnectionProjectionChange: tP,
            inventoryRetryInSidebar: lu,
            onOpenRequest: n5,
            onNestedDialogOpenChange: tt,
            onSavingChange: (e) => {
              ;(e && tD(nW), te(e))
            },
          },
          nW.plugin.id,
        )
      else if (nV && null != e5)
        if (nU) {
          let e
          ;(eR[68] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, l.jsx)(ek.p, {})), (eR[68] = e))
            : (e = eR[68]),
            (lj = e))
        } else if (null == nP && null != nR) {
          let e, t, n
          eR[69] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, l.jsx)(b.A, {
                id: "sharedDot.profile.pluginSlackStatusLoadError",
                defaultMessage: "Couldn\u2019t load Slack connection status",
              })),
              (eR[69] = e))
            : (e = eR[69])
          let a = !e9
          ;(eR[70] !== nT ? ((t = () => void nT({ cancelRefetch: !1 })), (eR[70] = nT), (eR[71] = t)) : (t = eR[71]),
            eR[72] !== nO || eR[73] !== a || eR[74] !== t
              ? ((n = (0, l.jsx)(eB, { inline: !0, message: e, canRetry: a, loading: nO, onRetry: t })),
                (eR[72] = nO),
                (eR[73] = a),
                (eR[74] = t),
                (eR[75] = n))
              : (n = eR[75]),
            (lj = n))
        } else {
          let e
          ;(eR[76] !== tH || eR[77] !== e5
            ? ((e = (0, l.jsx)(G.jM, { profile: e5, footer: tH })), (eR[76] = tH), (eR[77] = e5), (eR[78] = e))
            : (e = eR[78]),
            (lj = e))
        }
      let lb = null == tR ? nG : `app:${tR.id}`,
        lv = L.X,
        lI = !lt
      ;(eR[79] !== ta
        ? ((ed = ta.formatMessage({
            id: "sharedDot.profile.pluginCatalogSearchPlaceholder",
            defaultMessage: "Search plugins",
          })),
          (eR[79] = ta),
          (eR[80] = ed))
        : (ed = eR[80]),
        eR[81] !== n9 ||
        eR[82] !== e9 ||
        eR[83] !== tw ||
        eR[84] !== ts ||
        eR[85] !== n8 ||
        eR[86] !== lI ||
        eR[87] !== ed
          ? ((eu = (0, l.jsx)(O.s, {
              autoFocus: !0,
              disabled: e9,
              id: ts,
              inputRef: td,
              isClearable: lI,
              variant: "catalog-compact",
              label: n8,
              placeholder: ed,
              searchQuery: tw,
              onSearchQueryChange: n9,
            })),
            (eR[81] = n9),
            (eR[82] = e9),
            (eR[83] = tw),
            (eR[84] = ts),
            (eR[85] = n8),
            (eR[86] = lI),
            (eR[87] = ed),
            (eR[88] = eu))
          : (eu = eR[88]))
      let lk = nL
          ? (0, l.jsx)(eQ, {})
          : (0, l.jsxs)(l.Fragment, {
              children: [
                !lc && lm,
                (0, l.jsx)("div", {
                  ref: tm,
                  children: nQ.map((e, t) => {
                    let { entry: n, added: a, connected: s, required: o, section: r } = e
                    return (0, l.jsxs)(
                      j.Fragment,
                      {
                        children: [
                          t3 &&
                            nQ[t - 1]?.section !== r &&
                            (0, l.jsx)("h3", {
                              className:
                                "mb-1 flex min-h-(--height-token-row) items-center ps-(--padding-row-cell-x) pe-1.5 text-base leading-4.5 font-medium text-tertiary sidebar-navigation select-none not-first:mt-(--sidebar-section-gap)",
                              children: eG[r],
                            }),
                          (0, l.jsx)(L.i, {
                            icon: (0, l.jsx)(eX, { entry: n, className: "size-3.75" }),
                            selected: n.catalogId === nG,
                            disabled: e9,
                            endAdornment: (0, l.jsxs)("span", {
                              className: "flex items-center gap-1.5",
                              children: [
                                (0, l.jsx)(eY, { entry: n, requestedPluginIds: tA }),
                                null != e1 &&
                                  !np &&
                                  (0, l.jsx)(eV, {
                                    added: a,
                                    installedOnDot: "plugin" === n.kind && e1.dotInstalledIds.has(n.plugin.id),
                                    connected: s,
                                    required: o,
                                    connectionsLoaded: e6 ?? e1.directConnectionsAvailable,
                                  }),
                              ],
                            }),
                            onSelect: () => {
                              ;(tD(n), tO(null), tT(null), tP(null), tY(null), tX(!0), tr && n1())
                            },
                            children: n.name,
                          }),
                        ],
                      },
                      n.catalogId,
                    )
                  }),
                }),
                lc && lm,
                tr ? lg : null,
              ],
            }),
        l_ = lf && t7,
        lA = t8 || e9,
        lw = lf && nt
      ;(eR[89] !== lx ? ((ex = lx ? (0, l.jsx)(eQ, {}) : void 0), (eR[89] = lx), (eR[90] = ex)) : (ex = eR[90]),
        eR[91] !== t6 || eR[92] !== nm || eR[93] !== l_ || eR[94] !== lA || eR[95] !== lw || eR[96] !== ex
          ? ((ey = (0, l.jsx)(
              eS,
              {
                rootRef: tp,
                hasNextPage: l_,
                isFetching: lA,
                isFetchingNextPage: lw,
                onLoadNextPage: t6,
                loadingRows: ex,
              },
              nm,
            )),
            (eR[91] = t6),
            (eR[92] = nm),
            (eR[93] = l_),
            (eR[94] = lA),
            (eR[95] = lw),
            (eR[96] = ex),
            (eR[97] = ey))
          : (ey = eR[97]),
        eR[98] !== lk || eR[99] !== ey
          ? ((eb = (0, l.jsxs)(l.Fragment, { children: [lk, ey] })), (eR[98] = lk), (eR[99] = ey), (eR[100] = eb))
          : (eb = eR[100]),
        eR[101] !== tc ||
        eR[102] !== ly ||
        eR[103] !== ti ||
        eR[104] !== lh ||
        eR[105] !== n7 ||
        eR[106] !== tG ||
        eR[107] !== to ||
        eR[108] !== tU ||
        eR[109] !== tR ||
        eR[110] !== nY ||
        eR[111] !== n2 ||
        eR[112] !== e9 ||
        eR[113] !== nW ||
        eR[114] !== lj
          ? ((ew =
              null != nW && null != ly
                ? (0, l.jsxs)(g.P.div, {
                    ref: ti,
                    className: "flex flex-col gap-4",
                    initial: null != tG && !to && { x: "forward" === tG ? 24 : -24, opacity: 0 },
                    animate: { x: 0, opacity: 1 },
                    transition: { duration: 0.2 * !to, ease: "easeOut" },
                    onFocusCapture: n7,
                    onPointerDownCapture: n7,
                    children: [
                      null != nY &&
                        null == tU &&
                        (0, l.jsxs)(w.$, {
                          type: "button",
                          color: "ghostSecondary",
                          size: "catalogBack",
                          className: "hidden self-start min-[640px]:inline-flex",
                          disabled: e9,
                          onClick: n2,
                          children: [
                            (0, l.jsx)(P.tOb, {}),
                            (0, l.jsx)(b.A, {
                              id: "sharedDot.profile.requiredApp.back",
                              defaultMessage: "Back to {pluginName}",
                              values: { pluginName: nY.name },
                            }),
                          ],
                        }),
                      (0, l.jsx)(d.k2, {
                        asset: (0, l.jsx)("span", {
                          className:
                            "flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-default",
                          children:
                            null == tR
                              ? (0, l.jsx)(eX, { entry: nW, className: "size-6" })
                              : (0, l.jsx)(e_.z, {
                                  className: "size-6",
                                  connectorId: tR.id,
                                  name: tR.name,
                                  logoUrl: tR.iconUrl,
                                  logoDarkUrl: tR.iconUrlDark,
                                }),
                        }),
                        assetPlacement: "beside",
                        title: (0, l.jsx)("h2", {
                          ref: tc,
                          tabIndex: -1,
                          className: (0, m.A)(eC.A.heading, "text-default"),
                          children: ly,
                        }),
                      }),
                      null == tR &&
                        "plugin" === nW.kind &&
                        null == nW.plugin.connectorId &&
                        nW.plugin.description &&
                        (0, l.jsx)("p", { className: "text-sm text-secondary", children: nW.plugin.description }),
                      lj,
                    ],
                  })
                : lh),
            (eR[101] = tc),
            (eR[102] = ly),
            (eR[103] = ti),
            (eR[104] = lh),
            (eR[105] = n7),
            (eR[106] = tG),
            (eR[107] = to),
            (eR[108] = tU),
            (eR[109] = tR),
            (eR[110] = nY),
            (eR[111] = n2),
            (eR[112] = e9),
            (eR[113] = nW),
            (eR[114] = lj),
            (eR[115] = ew))
          : (ew = eR[115]))
      let lS = tV && null != nW,
        lN = null != lh,
        lC = null == tU ? lb : `request:${tU.id}`
      return (
        eR[116] !== tU || eR[117] !== nY || eR[118] !== n3 || eR[119] !== n2 || eR[120] !== tX
          ? ((eN = () => {
              null != tU
                ? n3()
                : null != nY
                  ? n2()
                  : (tX(!1),
                    requestAnimationFrame(() => {
                      let e = tu.current?.querySelector('button[aria-pressed="true"]')
                      ;(e ?? td.current)?.focus({ preventScroll: !0 })
                    }))
            }),
            (eR[116] = tU),
            (eR[117] = nY),
            (eR[118] = n3),
            (eR[119] = n2),
            (eR[120] = tX),
            (eR[121] = eN))
          : (eN = eR[121]),
        eR[122] !== tU ||
        eR[123] !== nW?.kind ||
        eR[124] !== tZ ||
        eR[125] !== n6 ||
        eR[126] !== nE ||
        eR[127] !== nP?.status ||
        eR[128] !== nV ||
        eR[129] !== nq.data ||
        eR[130] !== nD
          ? ((eq =
              null != tU ||
              n6 ||
              (nW?.kind === "teams" && null != nq.data && (!nD || nq.data.agent_user_chat_url)) ||
              (nV && (nE || nP?.status === "setup"))
                ? (0, l.jsx)("div", { ref: tZ })
                : null),
            (eR[122] = tU),
            (eR[123] = nW?.kind),
            (eR[124] = tZ),
            (eR[125] = n6),
            (eR[126] = nE),
            (eR[127] = nP?.status),
            (eR[128] = nV),
            (eR[129] = nq.data),
            (eR[130] = nD),
            (eR[131] = eq))
          : (eq = eR[131]),
        eR[132] !== lv ||
        eR[133] !== e9 ||
        eR[134] !== eu ||
        eR[135] !== eb ||
        eR[136] !== ew ||
        eR[137] !== lS ||
        eR[138] !== lN ||
        eR[139] !== lC ||
        eR[140] !== eN ||
        eR[141] !== eq
          ? ((eP = (0, l.jsx)(lv, {
              search: eu,
              list: eb,
              detail: ew,
              showDetail: lS,
              pending: e9,
              detailState: lN,
              detailKey: lC,
              onBack: eN,
              actions: eq,
            })),
            (eR[132] = lv),
            (eR[133] = e9),
            (eR[134] = eu),
            (eR[135] = eb),
            (eR[136] = ew),
            (eR[137] = lS),
            (eR[138] = lN),
            (eR[139] = lC),
            (eR[140] = eN),
            (eR[141] = eq),
            (eR[142] = eP))
          : (eP = eR[142]),
        eP
      )
    }
    function eO(e) {
      let { entry: t } = e
      return t.catalogId
    }
    function eU(e) {
      return (0, k.$)(e.connectorId)
    }
    function eT(e) {
      return "slack" === e.kind
    }
    function eL(e) {
      return null != e.capability && e.canDisconnect && (0, Q._t)(e.connectorId)
    }
    function eE(e) {
      let { id: t } = e
      return t
    }
    function ez(e) {
      let { id: t } = e
      return t
    }
    function eF(e) {
      let t,
        n,
        s,
        o,
        r,
        i,
        c,
        d,
        u,
        m = (0, a.c)(32),
        { target: g, userId: h, connections: f, onSavingChange: y } = e,
        j = (0, x.gh)(ef.u),
        I = (0, v.A)()
      ;(m[0] !== j ? ((t = (e) => (0, em.s9)(j, e.target, e.link, e.userId)), (m[0] = j), (m[1] = t)) : (t = m[1]),
        m[2] !== y
          ? ((n = () => y(!0)), (s = () => y(!1)), (m[2] = y), (m[3] = n), (m[4] = s))
          : ((n = m[3]), (s = m[4])),
        m[5] !== t || m[6] !== n || m[7] !== s
          ? ((o = { mutationFn: t, retry: !1, onMutate: n, onSettled: s }),
            (m[5] = t),
            (m[6] = n),
            (m[7] = s),
            (m[8] = o))
          : (o = m[8]))
      let { mutate: k, isPending: _, isError: A, variables: S } = (0, p.n)(o)
      if (
        (m[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, l.jsx)("p", {
              className: "text-sm text-secondary",
              children: (0, l.jsx)(b.A, {
                id: "sharedDot.profile.personalSlackDescription",
                defaultMessage: "Disconnecting removes this {dot}\u2019s access to your Slack account.",
                values: { dot: "dot" },
              }),
            })),
            (m[9] = r))
          : (r = m[9]),
        m[10] !== f || m[11] !== I || m[12] !== _ || m[13] !== k || m[14] !== g || m[15] !== h || m[16] !== S)
      ) {
        let e
        ;(m[18] !== I || m[19] !== _ || m[20] !== k || m[21] !== g || m[22] !== h || m[23] !== S
          ? ((e = (e) =>
              (0, l.jsx)(
                ex.ic,
                {
                  label: e.accountLabel,
                  control: (0, l.jsx)(w.$, {
                    color: "secondary",
                    size: "toolbar",
                    disabled: _,
                    loading: _ && S?.link.linkId === e.linkId,
                    "aria-label": I.formatMessage(
                      { id: "sharedDot.profile.disconnectPersonalSlackLabel", defaultMessage: "Disconnect {account}" },
                      { account: e.accountLabel },
                    ),
                    onClick: () => k({ target: g, link: e, userId: h }),
                    children: (0, l.jsx)(b.A, {
                      id: "sharedDot.profile.disconnectPersonalSlack",
                      defaultMessage: "Disconnect",
                    }),
                  }),
                },
                e.linkId,
              )),
            (m[18] = I),
            (m[19] = _),
            (m[20] = k),
            (m[21] = g),
            (m[22] = h),
            (m[23] = S),
            (m[24] = e))
          : (e = m[24]),
          (i = f.map(e)),
          (m[10] = f),
          (m[11] = I),
          (m[12] = _),
          (m[13] = k),
          (m[14] = g),
          (m[15] = h),
          (m[16] = S),
          (m[17] = i))
      } else i = m[17]
      return (
        m[25] !== i
          ? ((c = (0, l.jsx)(ey.t, { variant: "rows", children: i })), (m[25] = i), (m[26] = c))
          : (c = m[26]),
        m[27] !== A
          ? ((d =
              A &&
              (0, l.jsx)("p", {
                role: "alert",
                className: "text-sm text-danger",
                children: (0, l.jsx)(b.A, {
                  id: "sharedDot.profile.disconnectPersonalSlackError",
                  defaultMessage: "Couldn\u2019t disconnect the Slack account. Try again.",
                }),
              })),
            (m[27] = A),
            (m[28] = d))
          : (d = m[28]),
        m[29] !== c || m[30] !== d
          ? ((u = (0, l.jsxs)(l.Fragment, { children: [r, c, d] })), (m[29] = c), (m[30] = d), (m[31] = u))
          : (u = m[31]),
        u
      )
    }
    function e$(e) {
      let t,
        n,
        s = (0, a.c)(11),
        {
          hasPartialResults: o,
          isPaginationError: r,
          isWorkspaceOnlyError: i,
          isNarrowPicker: c,
          canRetry: d,
          loading: u,
          onRetry: p,
        } = e
      s[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, l.jsx)(b.A, {
            id: "sharedDot.profile.pluginCatalogLoadError",
            defaultMessage: "Couldn\u2019t load plugins",
          })),
          (s[0] = t))
        : (t = s[0])
      let m = t
      if (i) {
        let e
        ;(s[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)(b.A, {
              id: "sharedDot.profile.workspaceConnectionsLoadError",
              defaultMessage: "Couldn\u2019t load workspace connections",
            })),
            (s[1] = e))
          : (e = s[1]),
          (m = e))
      } else if (o) {
        let e
        ;(s[2] !== r
          ? ((e = r
              ? (0, l.jsx)(b.A, {
                  id: "sharedDot.profile.pluginCatalogNextPageError",
                  defaultMessage: "Couldn\u2019t load more plugins",
                })
              : (0, l.jsx)(b.A, {
                  id: "sharedDot.profile.pluginCatalogPartialError",
                  defaultMessage: "Couldn\u2019t load all plugins",
                })),
            (s[2] = r),
            (s[3] = e))
          : (e = s[3]),
          (m = e))
      }
      let g = !c
      return (
        s[4] !== d || s[5] !== o || s[6] !== u || s[7] !== m || s[8] !== p || s[9] !== g
          ? ((n = (0, l.jsx)(eB, { message: m, inline: o, fullHeight: g, canRetry: d, loading: u, onRetry: p })),
            (s[4] = d),
            (s[5] = o),
            (s[6] = u),
            (s[7] = m),
            (s[8] = p),
            (s[9] = g),
            (s[10] = n))
          : (n = s[10]),
        n
      )
    }
    function eB(e) {
      let t,
        n,
        s,
        o,
        r,
        i = (0, a.c)(17),
        { message: c, inline: d, fullHeight: u, canRetry: p, loading: m, onRetry: g } = e,
        h = !p
      ;(i[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, l.jsx)(b.A, { id: "sharedDot.profile.pluginPickerTryAgain", defaultMessage: "Try again" })),
          (i[0] = t))
        : (t = i[0]),
        i[1] !== m || i[2] !== g || i[3] !== h
          ? ((n = (0, l.jsx)(w.$, {
              type: "button",
              color: "secondary",
              size: "toolbar",
              disabled: h,
              loading: m,
              onClick: g,
              children: t,
            })),
            (i[1] = m),
            (i[2] = g),
            (i[3] = h),
            (i[4] = n))
          : (n = i[4]))
      let f = n
      if (d) {
        let e, t
        return (
          i[5] !== c ? ((e = (0, l.jsx)("span", { role: "alert", children: c })), (i[5] = c), (i[6] = e)) : (e = i[6]),
          i[7] !== f || i[8] !== e
            ? ((t = (0, l.jsxs)(N.Q, {
                className: "shrink-0 flex-col px-2 py-3 text-center text-sm",
                children: [e, f],
              })),
              (i[7] = f),
              (i[8] = e),
              (i[9] = t))
            : (t = i[9]),
          t
        )
      }
      let x = u ? "h-full" : void 0
      return (
        i[10] === Symbol.for("react.memo_cache_sentinel") ? ((s = (0, l.jsx)(P.dGN, {})), (i[10] = s)) : (s = i[10]),
        i[11] !== c
          ? ((o = (0, l.jsx)("h2", { children: (0, l.jsx)("span", { role: "alert", children: c }) })),
            (i[11] = c),
            (i[12] = o))
          : (o = i[12]),
        i[13] !== f || i[14] !== x || i[15] !== o
          ? ((r = (0, l.jsx)(S.i, { className: x, icon: s, title: o, actions: f })),
            (i[13] = f),
            (i[14] = x),
            (i[15] = o),
            (i[16] = r))
          : (r = i[16]),
        r
      )
    }
    function eQ() {
      let e,
        t = (0, a.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsxs)("div", {
              role: "status",
              children: [
                (0, l.jsx)("span", {
                  className: "sr-only",
                  children: (0, l.jsx)(b.A, {
                    id: "sharedDot.profile.pluginCatalogLoading",
                    defaultMessage: "Loading plugins",
                  }),
                }),
                [48, 36, 58, 43, 64, 51].map(eK),
              ],
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    function eK(e) {
      return (0, l.jsxs)(
        "div",
        {
          className: "flex min-h-9 items-center gap-2.5 px-2 py-1.5",
          "aria-hidden": !0,
          children: [
            (0, l.jsx)(U.X, { size: "custom", className: "size-5 shrink-0" }),
            (0, l.jsx)(U.X, { widthPercent: e }),
          ],
        },
        e,
      )
    }
    function eW(e) {
      return new Set(Array.from(e ?? [], k.$))
    }
    let eG = {
      connected: (0, l.jsx)(b.A, {
        id: "sharedDot.profile.pluginCatalog.section.connected",
        defaultMessage: "Connected",
      }),
      workspace: (0, l.jsx)(b.A, {
        id: "sharedDot.profile.pluginCatalog.section.workspace",
        defaultMessage: "Workspace plugins",
      }),
      global: (0, l.jsx)(b.A, {
        id: "sharedDot.profile.pluginCatalog.section.global",
        defaultMessage: "Global plugins",
      }),
    }
    function eY(e) {
      let t,
        n = (0, a.c)(1),
        { entry: s, requestedPluginIds: o } = e
      return "plugin" === s.kind && o.has(s.plugin.id)
        ? (n[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, l.jsx)(A.E, {
                variant: "warning",
                children: (0, l.jsx)(b.A, {
                  id: "sharedDot.profile.pluginCatalogRequested",
                  defaultMessage: "Requested",
                }),
              })),
              (n[0] = t))
            : (t = n[0]),
          t)
        : null
    }
    function eV(e) {
      let t,
        n = (0, a.c)(13),
        { added: s, installedOnDot: r, connected: i, required: c, connectionsLoaded: d } = e
      if (c > 0 && !d) return null
      if ((1 === c ? r : s || i > 0) && i < c) {
        let e, t, a
        return (
          n[0] !== i || n[1] !== c
            ? ((e = (0, l.jsx)("span", {
                "aria-hidden": !0,
                children: (0, l.jsx)(b.A, {
                  id: "sharedDot.profile.pluginCatalogConnectionCount",
                  defaultMessage: "({connected}/{required})",
                  values: { connected: i, required: c },
                }),
              })),
              (n[0] = i),
              (n[1] = c),
              (n[2] = e))
            : (e = n[2]),
          n[3] !== i || n[4] !== c
            ? ((t = (0, l.jsx)("span", {
                className: "sr-only",
                children: (0, l.jsx)(b.A, {
                  id: "sharedDot.profile.pluginCatalogConnectionProgress",
                  defaultMessage: "{connected} of {required} required apps connected",
                  values: { connected: i, required: c },
                }),
              })),
              (n[3] = i),
              (n[4] = c),
              (n[5] = t))
            : (t = n[5]),
          n[6] !== e || n[7] !== t
            ? ((a = (0, l.jsxs)(A.E, { variant: "warning", children: [e, t] })), (n[6] = e), (n[7] = t), (n[8] = a))
            : (a = n[8]),
          a
        )
      }
      return (
        n[9] !== s || n[10] !== i || n[11] !== c
          ? ((t =
              s && i >= c
                ? (0, l.jsxs)(l.Fragment, {
                    children: [
                      (0, l.jsx)(M.I, { asset: o.m, className: "text-blue", "aria-hidden": !0 }),
                      (0, l.jsx)("span", {
                        className: "sr-only",
                        children: (0, l.jsx)(b.A, {
                          id: "sharedDot.profile.pluginCatalogAdded",
                          defaultMessage: "Added",
                        }),
                      }),
                    ],
                  })
                : null),
            (n[9] = s),
            (n[10] = i),
            (n[11] = c),
            (n[12] = t))
          : (t = n[12]),
        t
      )
    }
    function eX(e) {
      let t,
        n = (0, a.c)(9),
        { entry: s, className: o } = e
      if ("plugin" !== s.kind) {
        let e,
          t = "teams" === s.kind ? i.f : c.Q
        return (
          n[0] !== o || n[1] !== t
            ? ((e = (0, l.jsx)(M.I, { asset: t, className: o })), (n[0] = o), (n[1] = t), (n[2] = e))
            : (e = n[2]),
          e
        )
      }
      let r = s.plugin.connectorId ?? s.plugin.connectionAppId
      return (
        n[3] !== o || n[4] !== s.name || n[5] !== s.plugin.logoDarkPath || n[6] !== s.plugin.logoPath || n[7] !== r
          ? ((t = (0, l.jsx)(e_.z, {
              className: o,
              connectorId: r,
              name: s.name,
              logoUrl: s.plugin.logoPath,
              logoDarkUrl: s.plugin.logoDarkPath,
            })),
            (n[3] = o),
            (n[4] = s.name),
            (n[5] = s.plugin.logoDarkPath),
            (n[6] = s.plugin.logoPath),
            (n[7] = r),
            (n[8] = t))
          : (t = n[8]),
        t
      )
    }
    function eH(e) {
      let t = e.connectorId ?? e.connectionAppId ?? e.installedPlugin?.canonicalAppId ?? e.id
      return (0, k.$)(t) === V.Ty
    }
    function eZ(e, t) {
      return !t && [e.id, e.connectorId, e.connectionAppId].some(Q._t)
    }
    function eJ(e) {
      let t,
        n,
        s,
        o,
        r,
        i,
        c = (0, a.c)(45),
        {
          target: d,
          selected: u,
          inventory: p,
          onConnected: m,
          oauthReturnState: g,
          chatSetup: h,
          onClose: f,
          onConnectionAdded: y,
          presentation: j,
          footer: b,
          onOpenRequiredApp: v,
          dotName: I,
          onSavingChange: _,
          connectionProjection: A,
          onConnectionProjectionChange: w,
          inventoryRetryInSidebar: S,
          onOpenRequest: N,
          onNestedDialogOpenChange: C,
        } = e,
        q = "pluginIds" in u
      c[0] !== u || c[1] !== q || c[2] !== d
        ? ((t = q ? { target: d, pluginIds: u.pluginIds } : void 0), (c[0] = u), (c[1] = q), (c[2] = d), (c[3] = t))
        : (t = c[3])
      let D = (0, x._U)(eg.t_, t),
        M = D?.data
      c[4] !== u || c[5] !== q || c[6] !== M
        ? ((n = q ? M?.listings.get(u.id) : u), (c[4] = u), (c[5] = q), (c[6] = M), (c[7] = n))
        : (n = c[7])
      let P = n,
        R = q ? M?.inventory : p,
        O = P?.connectorId != null && null == d.serviceAccountId
      if (null == P || null == R || O) {
        let e,
          t,
          n = D?.error != null,
          a = "loading"
        return (
          O ? (a = "unavailable") : D?.isFetching || (n ? (a = "failed") : null != M && (a = "unavailable")),
          c[8] !== n || c[9] !== D
            ? ((e = n
                ? () => {
                    D.retry()
                  }
                : void 0),
              (c[8] = n),
              (c[9] = D),
              (c[10] = e))
            : (e = c[10]),
          c[11] !== f || c[12] !== j || c[13] !== u.displayName || c[14] !== a || c[15] !== e
            ? ((t = (0, l.jsx)(e0, { name: u.displayName, onClose: f, status: a, presentation: j, retry: e })),
              (c[11] = f),
              (c[12] = j),
              (c[13] = u.displayName),
              (c[14] = a),
              (c[15] = e),
              (c[16] = t))
            : (t = c[16]),
          t
        )
      }
      c[17] !== P.connectorId
        ? ((s = null == P.connectorId ? void 0 : (0, k.$)(P.connectorId)), (c[17] = P.connectorId), (c[18] = s))
        : (s = c[18])
      let U = s
      return (
        c[19] !== R.installedIds || c[20] !== P.id
          ? ((o = R.installedIds.has(P.id)), (c[19] = R.installedIds), (c[20] = P.id), (c[21] = o))
          : (o = c[21]),
        c[22] !== U || c[23] !== R.connections
          ? ((r = null != U && [...R.connections.connectorIds].some((e) => (0, k.$)(e) === U)),
            (c[22] = U),
            (c[23] = R.connections),
            (c[24] = r))
          : (r = c[24]),
        c[25] !== h ||
        c[26] !== A ||
        c[27] !== I ||
        c[28] !== b ||
        c[29] !== S ||
        c[30] !== g ||
        c[31] !== f ||
        c[32] !== m ||
        c[33] !== y ||
        c[34] !== w ||
        c[35] !== C ||
        c[36] !== N ||
        c[37] !== v ||
        c[38] !== _ ||
        c[39] !== P ||
        c[40] !== j ||
        c[41] !== o ||
        c[42] !== r ||
        c[43] !== d
          ? ((i = (0, l.jsx)(eD, {
              target: d,
              plugin: P,
              installed: o,
              hasConnections: r,
              onConnected: m,
              oauthReturnState: g,
              chatSetup: h,
              onClose: f,
              onConnectionAdded: y,
              presentation: j,
              footer: b,
              onOpenRequiredApp: v,
              dotName: I,
              onSavingChange: _,
              connectionProjection: A,
              onConnectionProjectionChange: w,
              inventoryRetryInSidebar: S,
              onOpenRequest: N,
              onNestedDialogOpenChange: C,
            })),
            (c[25] = h),
            (c[26] = A),
            (c[27] = I),
            (c[28] = b),
            (c[29] = S),
            (c[30] = g),
            (c[31] = f),
            (c[32] = m),
            (c[33] = y),
            (c[34] = w),
            (c[35] = C),
            (c[36] = N),
            (c[37] = v),
            (c[38] = _),
            (c[39] = P),
            (c[40] = j),
            (c[41] = o),
            (c[42] = r),
            (c[43] = d),
            (c[44] = i))
          : (i = c[44]),
        i
      )
    }
    function e0(e) {
      let t,
        n,
        s,
        o,
        r,
        i,
        c,
        d,
        u,
        p,
        m = (0, a.c)(30),
        { name: g, onClose: h, status: f, retry: x, presentation: y } = e,
        j = void 0 === f ? "loading" : f
      if ("embedded" === y && "loading" === j) {
        let e
        return (
          m[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, l.jsx)(ek.p, {})), (m[0] = e)) : (e = m[0]),
          e
        )
      }
      m[1] !== g
        ? ((t = (0, l.jsx)(b.A, {
            id: "sharedDot.connections.pluginTitle",
            defaultMessage: "{pluginName} connections",
            values: { pluginName: g },
          })),
          (m[1] = g),
          (m[2] = t))
        : (t = m[2])
      let v = t
      ;(m[3] !== j ? ((n = "loading" === j && (0, l.jsx)(T.y, {})), (m[3] = j), (m[4] = n)) : (n = m[4]),
        m[5] !== j
          ? ((s =
              "unavailable" === j &&
              (0, l.jsx)(b.A, {
                id: "sharedDot.profile.pluginSetupUnavailable",
                defaultMessage: "This plugin is not available for this {dot}",
                values: { dot: "dot" },
              })),
            (m[5] = j),
            (m[6] = s))
          : (s = m[6]),
        m[7] !== j
          ? ((o =
              "failed" === j &&
              (0, l.jsx)(b.A, {
                id: "sharedDot.profile.pluginSetupLoadError",
                defaultMessage: "Couldn\u2019t load plugin setup",
              })),
            (m[7] = j),
            (m[8] = o))
          : (o = m[8]),
        m[9] !== x || m[10] !== j
          ? ((r =
              null != x &&
              "loading" !== j &&
              (0, l.jsx)(w.$, {
                color: "secondary",
                onClick: x,
                children: (0, l.jsx)(b.A, {
                  id: "sharedDot.profile.workspaceConnectionsRetry",
                  defaultMessage: "Retry",
                }),
              })),
            (m[9] = x),
            (m[10] = j),
            (m[11] = r))
          : (r = m[11]),
        m[12] !== n || m[13] !== s || m[14] !== o || m[15] !== r
          ? ((i = (0, l.jsxs)(l.Fragment, { children: [n, s, o, r] })),
            (m[12] = n),
            (m[13] = s),
            (m[14] = o),
            (m[15] = r),
            (m[16] = i))
          : (i = m[16]))
      let I = i
      if ("embedded" === y) {
        let e
        return (
          m[17] !== I
            ? ((e = (0, l.jsx)("div", {
                role: "status",
                className: "flex flex-col items-start gap-3 text-sm text-secondary",
                children: I,
              })),
              (m[17] = I),
              (m[18] = e))
            : (e = m[18]),
          e
        )
      }
      return (
        m[19] !== h
          ? ((c = (e) => {
              e || h()
            }),
            (m[19] = h),
            (m[20] = c))
          : (c = m[20]),
        m[21] !== v
          ? ((d = (0, l.jsx)(q.c7, { title: (0, l.jsx)(C.L3, { className: eC.A.heading, children: v }) })),
            (m[21] = v),
            (m[22] = d))
          : (d = m[22]),
        m[23] !== I || m[24] !== d
          ? ((u = (0, l.jsx)(q.R4, { children: (0, l.jsxs)(q.OO, { children: [d, I] }) })),
            (m[23] = I),
            (m[24] = d),
            (m[25] = u))
          : (u = m[25]),
        m[26] !== u || m[27] !== c || m[28] !== v
          ? ((p = (0, l.jsx)(D.k, { open: !0, title: v, onOpenChange: c, children: u })),
            (m[26] = u),
            (m[27] = c),
            (m[28] = v),
            (m[29] = p))
          : (p = m[29]),
        p
      )
    }
    let e1 = (0, I.YK)({ add: { id: "sharedDot.profile.addPlugin", defaultMessage: "Add plugin" } })
  },
  KOIp(e, t, n) {
    var l = n("fo2r"),
      a = n("H5Qk"),
      s = n("OH43"),
      o = n("SPnB"),
      r = n("Kwur"),
      i = n("gczs"),
      c = n("OWtl"),
      d = n("rvFo")
    let u = (0, l.vU)(c.u, ({ accountId: e, dotId: t }, { get: n, scope: l }) => {
        let a = { accountId: e, userId: n(o.o8) }
        return {
          queryKey: ["pending-dot-plugin-ids", e, a.userId, t],
          queryFn: async ({ signal: n }) => {
            let s = (0, i.Es)(l, a),
              o = await r.Request.safePost("/admin-requests", {
                additionalHeaders: { "x-openai-use-sheep": "1" },
                expectedIdentity: { accountId: e, userId: s },
                requestBody: { request: { operation: "list_pending_plugins_for_dot", dot_id: t } },
                signal: n,
                retry: !1,
                assertRequestCurrent: () => (0, i.Es)(l, a),
              })
            return (n.throwIfAborted(), (0, i.Es)(l, a), o.pending_plugin_ids ?? null)
          },
          retry: !1,
          refetchOnMount: "always",
          staleTime: d.D.ONE_MINUTE,
        }
      }),
      p = (0, a.zR)({ id: "sharedDot.connections.editPendingRequest", defaultMessage: "Edit pending request" }),
      m = (0, l.i1)(c.u, (e, { get: t }) => {
        if (!e || !t(i.jO, e.accountId)) return !1
        let { data: n } = t(i.XR, { ...e, userId: t(o.o8), useFreshCache: !0 })
        return n?.request?.status === "open"
      }),
      g = (0, l.bD)(c.u, (e) => new Set(), void 0, { autoDispose: d.D.ONE_MINUTE }),
      h = (0, l.i1)(c.u, (e, { get: t }) => {
        if (e?.serviceAccountId == null || !t(i.jO, e.accountId)) return new Set()
        let n = t(u, e),
          l = new Set(n.data),
          a = t(o.o8)
        for (let s of t(g, { target: e, userId: a })) {
          let o = t(
              i.XR,
              { accountId: e.accountId, dotServiceAccountId: e.serviceAccountId, userId: a, pluginId: s },
              { enabled: !1 },
            ),
            r = null != n.data && n.dataUpdatedAt >= o.dataUpdatedAt + d.D.ONE_MINUTE
          o.data?.request?.status !== "open" || r || l.add(s)
        }
        return l
      })
    function f(e) {
      return null != e && (0, s.Y)(e.replace(/^plugin_/, ""))
    }
    n.d(
      t,
      {},
      {
        _d: m,
        _t: f,
        aU: function (e) {
          return null != e.id && null != e.connectorId && ![e.id, e.connectorId, e.connectionAppId].some(f)
        },
        g7: function (e, t, n) {
          let l = e.get(o.o8)
          e.set(g, { target: t, userId: l }, (e) => new Set(e).add(n))
        },
        nX: p,
        tf: h,
      },
    )
  },
  rTPf(e, t, n) {
    var l = n("CpsU"),
      a = n.n(l),
      s = n("fo2r"),
      o = n("meUz"),
      r = n("SPnB"),
      i = n("Kwur"),
      c = n("hlkZ"),
      d = n("AOG7"),
      u = n("OWtl"),
      p = n("Wuyk"),
      m = n("rvFo")
    let g = (0, s.T1)(u.u, ({ accountId: e, userId: t, namesOnly: n = !1 }, { scope: l }) => {
        let s = null
        return (r, d) => {
          d.throwIfAborted()
          let u = (0, o.udX)()
          if (s?.account?.signal.aborted || null == s) {
            let o = { lookups: [{ accountUserId: r, signal: d, result: u }] }
            s = o
            let p = (0, c.hI)(l, e, t)
            ;((o.account = p),
              setTimeout(() => {
                s === o && (s = null)
                let t = o.lookups.filter((e) => !e.signal.aborted || (e.result.reject(e.signal.reason), !1))
                Promise.all(
                  a()(t, 50).map(async (t) => {
                    try {
                      p.signal.throwIfAborted()
                      let l = await i.Request.safeGet("/spaces/people", {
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
                        e.result.resolve(l.items.find((t) => t.account_user_id === e.accountUserId) ?? null)
                    } catch (e) {
                      for (let n of t) n.result.reject(e)
                    }
                  }),
                ).finally(p.stop)
              }, 0))
          } else s.lookups.push({ accountUserId: r, signal: d, result: u })
          return u.promise
        }
      }),
      h = (0, s.vU)(u.u, (e, { get: t }) => {
        let n = t(c.DO),
          l = t(r.chatGptAuthenticatedUserId$),
          a = t(r.kf),
          s = null == n ? null : t(g, { accountId: n, userId: l })
        return {
          enabled: null != n && null != l && "loaded" === a.status && "workspace" === a.structure,
          queryKey: ["space-person", n, l, e],
          staleTime: 3e5,
          retry: p.kh,
          refetchOnMount: !0,
          queryFn: async ({ signal: t }) => {
            if (null == s) throw Error("account id is required")
            let n = await s(e, t)
            return (t.throwIfAborted(), n)
          },
        }
      }),
      f = (0, s.vU)(u.u, (e, { get: t }) => {
        let n = t(c.DO),
          l = t(r.chatGptAuthenticatedUserId$),
          a = t(r.kf),
          s =
            "loaded" === a.status
              ? "workspace" === a.structure
              : "workspace" === a.structureAtLogin && n === t(r.chatGptAuthenticatedAccountId$)
        return {
          enabled: null != n && null != l && s,
          queryKey: ["space-person-name", n, l, e],
          staleTime: 3e5,
          retry: !1,
          queryFn: async ({ signal: a }) => {
            if (null == n) return null
            let s = t(g, { accountId: n, userId: l, namesOnly: !0 }),
              o = await s(e, a)
            return (a.throwIfAborted(), o?.name?.trim() || null)
          },
        }
      }),
      x = (0, s.i1)(u.u, (e, { get: t }) => {
        if (null == e) return null
        let n = t(h, e, { enabled: !1 }).data?.name?.trim()
        if (n) return n
        let l = t(f, e)
        return l.isError ? t(h, e).data?.name?.trim() || null : (l.data ?? null)
      }),
      y = (0, s.vU)(u.u, (e, { get: t, scope: n }) => {
        let l = t(c.DO),
          a = t(r.chatGptAuthenticatedUserId$)
        return {
          enabled: null != l && l === t(r.Ys) && e.length > 0,
          queryKey: ["space-people", l, a, e],
          staleTime: m.D.THIRTY_SECONDS,
          gcTime: m.D.ONE_MINUTE,
          retry: p.kh,
          refetchOnMount: !0,
          queryFn: async ({ signal: t }) => {
            if (
              (await new Promise((e, n) => {
                let l = () => {
                    ;(clearTimeout(a), n(new DOMException("Aborted", "AbortError")))
                  },
                  a = setTimeout(() => {
                    ;(t.removeEventListener("abort", l), e())
                  }, 150)
                ;(t.addEventListener("abort", l, { once: !0 }), t.aborted && l())
              }),
              null == l)
            )
              throw Error("account id is required")
            let s = (0, c.hI)(n, l, a),
              o = AbortSignal.any([t, s.signal])
            try {
              o.throwIfAborted()
              let t = await (0, d.We)(l, e, o)
              for (let e of (o.throwIfAborted(), t)) {
                let t = n.query.snapshot(h, e.account_user_id),
                  l = t.getData(),
                  a = e.profile_username === l?.profile_username,
                  s = {
                    ...l,
                    ...e,
                    name: e.name ?? l?.name ?? null,
                    profile_username: a ? l?.profile_username : null,
                    profile_url: a ? l?.profile_url : null,
                  }
                ;((s.avatar_url = s.avatar_url ?? l?.avatar_url),
                  t.setData(s, { updatedAt: a ? (n.queryClient.getQueryState(t.queryKey)?.dataUpdatedAt ?? 0) : 0 }))
              }
              return t.map((e) => ({ ...e, name: e.name ?? null }))
            } finally {
              s.stop()
            }
          },
        }
      }),
      j = (0, s.i1)(u.u, (e, { get: t }) => (null == e || null == t(c.DO) ? null : (t(h, e).data?.avatar_url ?? null))),
      b = (0, s.i1)(u.u, (e, { get: t }) => (null == e ? null : t(h, e).data?.name?.trim() || null))
    n.d(t, {}, { DC: y, Ks: h, ik: b, tg: j, xW: x })
  },
  AOG7(e, t, n) {
    var l = n("niyd"),
      a = n("Qj3r"),
      s = n("jwbD"),
      o = n("h6fL"),
      r = n("rvFo"),
      i = n("kK7d"),
      c = n("GEsy"),
      d = n("eShZ")
    async function u(e, t, n, { includeProfilePhotos: l = !1, includeTotal: a, limit: s = 10 } = {}) {
      return (
        await i.CodexRequest.safeGet("/accounts/{account_id}/users", {
          parameters: {
            path: { account_id: e },
            query: { limit: s, offset: 0, query: t, include_profile_photos: l, include_total: a },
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
          let l = t.trim().toLowerCase(),
            a = await u(e, l, n)
          return a.find((e) => e.email?.trim().toLowerCase() === l)?.account_user_id
        },
        Nc: function (e, t) {
          let n,
            d,
            u,
            p,
            m,
            g,
            h,
            f = (0, l.c)(23)
          f[0] !== t ? ((n = void 0 === t ? {} : t), (f[0] = t), (f[1] = n)) : (n = f[1])
          let { includeMemberCounts: x } = n,
            y = void 0 !== x && x,
            { accountId: j, authMethod: b } = (0, o.As)()
          f[2] !== e ? ((d = e.trim()), (f[2] = e), (f[3] = d)) : (d = f[3])
          let v = d,
            I = (0, c.o)(v, 150)
          return (
            f[4] !== y ? ((u = y ? ["member-counts"] : []), (f[4] = y), (f[5] = u)) : (u = f[5]),
            f[6] !== j || f[7] !== v || f[8] !== u
              ? ((p = ["workspace-groups", j, v, ...u]), (f[6] = j), (f[7] = v), (f[8] = u), (f[9] = p))
              : (p = f[9]),
            f[10] !== j || f[11] !== b || f[12] !== I || f[13] !== v
              ? ((m = (0, s.TE)(b) && null != j && v.length > 0 && v === I),
                (f[10] = j),
                (f[11] = b),
                (f[12] = I),
                (f[13] = v),
                (f[14] = m))
              : (m = f[14]),
            f[15] !== j || f[16] !== y || f[17] !== v
              ? ((g = async (e) => {
                  let { signal: t } = e
                  if (null == j) throw Error("account id is required")
                  return (
                    await i.CodexRequest.safeGet("/accounts/{account_id}/groups", {
                      parameters: {
                        path: { account_id: j },
                        query: { limit: 10, offset: 0, query: v, include_member_counts: y, include_total: !1 },
                      },
                      signal: AbortSignal.any([t, AbortSignal.timeout(15e3)]),
                    })
                  ).items
                }),
                (f[15] = j),
                (f[16] = y),
                (f[17] = v),
                (f[18] = g))
              : (g = f[18]),
            f[19] !== p || f[20] !== m || f[21] !== g
              ? ((h = {
                  queryKey: p,
                  enabled: m,
                  networkMode: "always",
                  refetchOnReconnect: !0,
                  retry: !1,
                  queryFn: g,
                  staleTime: r.D.ONE_MINUTE,
                }),
                (f[19] = p),
                (f[20] = m),
                (f[21] = g),
                (f[22] = h))
              : (h = f[22]),
            (0, a.I)(h)
          )
        },
        Nv: function (e, t) {
          let n,
            i,
            d,
            p,
            m,
            g,
            h,
            f = (0, l.c)(23)
          f[0] !== t ? ((n = void 0 === t ? {} : t), (f[0] = t), (f[1] = n)) : (n = f[1])
          let { includeProfilePhotos: x } = n,
            y = void 0 !== x && x,
            { accountId: j, authMethod: b } = (0, o.As)()
          f[2] !== e ? ((i = e.trim()), (f[2] = e), (f[3] = i)) : (i = f[3])
          let v = i,
            I = (0, c.o)(v, 150)
          return (
            f[4] !== y ? ((d = y ? ["profile-photos"] : []), (f[4] = y), (f[5] = d)) : (d = f[5]),
            f[6] !== j || f[7] !== v || f[8] !== d
              ? ((p = ["workspace-users", j, v, ...d]), (f[6] = j), (f[7] = v), (f[8] = d), (f[9] = p))
              : (p = f[9]),
            f[10] !== j || f[11] !== b || f[12] !== I || f[13] !== v
              ? ((m = (0, s.TE)(b) && null != j && v.length > 0 && v === I),
                (f[10] = j),
                (f[11] = b),
                (f[12] = I),
                (f[13] = v),
                (f[14] = m))
              : (m = f[14]),
            f[15] !== j || f[16] !== y || f[17] !== v
              ? ((g = (e) => {
                  let { signal: t } = e
                  if (null == j) throw Error("account id is required")
                  return u(j, v, AbortSignal.any([t, AbortSignal.timeout(15e3)]), { includeProfilePhotos: y })
                }),
                (f[15] = j),
                (f[16] = y),
                (f[17] = v),
                (f[18] = g))
              : (g = f[18]),
            f[19] !== p || f[20] !== m || f[21] !== g
              ? ((h = {
                  queryKey: p,
                  enabled: m,
                  networkMode: "always",
                  refetchOnReconnect: !0,
                  retry: !1,
                  queryFn: g,
                  staleTime: r.D.ONE_MINUTE,
                }),
                (f[19] = p),
                (f[20] = m),
                (f[21] = g),
                (f[22] = h))
              : (h = f[22]),
            (0, a.I)(h)
          )
        },
        We: async function (e, t, n) {
          try {
            return (
              await i.CodexRequest.safeGet("/spaces/people", {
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
  Z1L7(e, t, n) {
    function l(e) {
      return e.name ?? e.email ?? e.id
    }
    n.d(
      t,
      {},
      {
        $4: l,
        BM: function ({
          currentAccountUserId: e,
          existingAccountUserIds: t,
          selectedAccountUserIds: n,
          workspaceUsers: l,
        }) {
          let a = new Set(t),
            s = new Set(n)
          return l?.filter((t) => t.account_user_id !== e && !a.has(t.account_user_id) && !s.has(t.account_user_id))
        },
        xP: function (e) {
          return {
            chipLabel: e.email ?? void 0,
            colorKey: e.account_user_id,
            id: `user:${e.account_user_id}`,
            label: l(e),
            secondaryLabel: e.email ?? void 0,
          }
        },
      },
    )
  },
  eT32(e, t, n) {
    let l = (0, n("xvF4").a)({
      name: "checkmark-circle-fill-regular-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.25, y: 1.25, width: 13.5, height: 13.5 },
        visualBounds: { x: 1.25, y: 1.25, width: 13.5, height: 13.5 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 1.25, y: 1.25, width: 13.5, height: 13.5 },
        center: { x: 8, y: 8 },
        insets: { top: 1.25, right: 1.25, bottom: 1.25, left: 1.25 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 8 }, foreground: { x: 8, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path fill-rule="evenodd" clip-rule="evenodd" d="M8 1.25c3.725 0 6.75 3.025 6.75 6.75 0 3.725-3.025 6.75-6.75 6.75-3.725 0-6.75-3.025-6.75-6.75 0-3.725 3.025-6.75 6.75-6.75zM10.675 5.475c-0.3375-0.2375-0.8-0.1375-1.0375 0.2l-2.3625 3.525-0.9875-1.0625c-0.2875-0.3-0.7625-0.325-1.0625-0.0375-0.3 0.2875-0.325 0.7625-0.0375 1.0625l1.425 1.525c0.4375 0.4625 1.2 0.4125 1.5625-0.125l2.7125-4.05c0.225-0.3375 0.1375-0.8125-0.2125-1.0375z" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { m: l })
  },
}
//# sourceMappingURL=105176.dd6bfd305d.js.map
