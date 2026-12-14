export const __rspack_esm_ids = [96707]
export const __webpack_modules__ = {
  sb2P(e, t, n) {
    var i = n("RqCy"),
      a = n("fo2r"),
      l = n("CWeU"),
      s = n("PkIZ"),
      o = n("OWtl")
    let r = { status: "pending" },
      c = (0, a.vP)(o.u, () => new Map()),
      u = (0, i.Q8)(
        o.u,
        (e, t, { get: n }) =>
          e.derived$(null, () => {
            let e = n(c).get(t)
            return (
              e?.accountingOmitted === !0 ||
              e?.state.status === "suppressed" ||
              (e?.state.status === "pending" && !0 === e.state.suppressOnSelection)
            )
          }),
        { autoDispose: !0 },
      ),
      d = [
        "chat_work_merge_intro_home_modal",
        "chat_work_merge_intro_modal",
        "chat_work_merge_intro_beta_home_modal",
        "chat_work_merge_intro_beta_work_modal",
      ],
      p = (0, a.vP)(o.u, () => new Set()),
      m = (0, a.i1)(
        o.u,
        (e, { get: t }) => {
          let n = t(c).get(e)
          return n?.accountingMembership != null && n.accountingMembership !== t(l.EE)
            ? { status: "unsupported", beaconId: s.Z }
            : (n?.state ?? r)
        },
        { autoDispose: 6e4 },
      )
    function h(e, t, n) {
      return n === s.Z ? JSON.stringify([t, n, e.get(l.EE)]) : t + ":session:" + n
    }
    n.d(
      t,
      {},
      {
        Br: function (e, t) {
          e.set(c, (e) => {
            let n = e.get(t)
            return null == n || !0 === n.accountingOmitted ? e : new Map(e).set(t, { ...n, accountingOmitted: !0 })
          })
        },
        D5: m,
        EZ: function ({ accountId: e, locale: t, navigationKey: n, pathname: i, product: a }) {
          return JSON.stringify([e, t, a, i, n])
        },
        QO: function ({ windowType: e, accountId: t, currentAccountId: n, statsigAccountId: i, userId: a }) {
          return "browser" === e ? (t ?? null) : (t ?? n ?? i ?? a ?? null)
        },
        U$: class {
          scope
          constructor(e) {
            this.scope = e
          }
          touchHomeVisit(e) {
            this.setHomeVisit(e, this.getHomeVisit(e))
          }
          getHomeVisit(e) {
            return this.scope.get(m, e.visitKey)
          }
          canQueryHomeBeacon(e) {
            let t = this.getHomeVisit(e)
            return "pending" === t.status && null == t.heldBeacon
          }
          applyHomeQueryResult(e, t) {
            var n, i
            let a = this.getHomeVisit(e)
            return (
              (n = e),
              (i = t),
              n.accountId === i.accountId &&
                n.locale === i.locale &&
                n.pathname === i.pathname &&
                n.product === i.product &&
                n.visitKey === i.visitKey &&
                "pending" === a.status &&
                (null == t.beacon || this.isHomeBeaconDismissed(e.accountId, t.beacon.beacon_id)
                  ? (this.setHomeVisit(e, { status: "empty" }), !0)
                  : !0 === a.suppressOnSelection
                    ? (this.setHomeVisit(e, { status: "suppressed", beaconId: t.beacon.beacon_id }), !0)
                    : t.holdSelection
                      ? (null == a.heldBeacon && this.setHomeVisit(e, { ...a, heldBeacon: t.beacon }), !1)
                      : (this.setHomeVisit(e, {
                          status: "selected",
                          beacon: t.beacon,
                          chatAppConnectVisit: a.chatAppConnectVisit,
                        }),
                        !0))
            )
          }
          getSelectedHomeBeacon(e) {
            let t = this.getHomeVisit(e)
            return "selected" === t.status ? t.beacon : null
          }
          deferChatAppConnectSuppression(e, t) {
            let n = this.getHomeVisit(e)
            ;("pending" === n.status || "selected" === n.status) &&
              null == n.chatAppConnectVisit &&
              this.setHomeVisit(e, { ...n, chatAppConnectVisit: t })
          }
          requestHomeBeaconSuppression(e) {
            let t = this.getHomeVisit(e)
            return "pending" === t.status
              ? !0 !== t.suppressOnSelection &&
                  (this.setHomeVisit(e, { status: "pending", suppressOnSelection: !0 }), !0)
              : "selected" === t.status && this.terminateHomeBeacon(e, t.beacon.beacon_id, "suppressed")
          }
          terminateHomeBeacon(e, t, n) {
            let i = this.getHomeVisit(e)
            return (
              "selected" === i.status &&
              i.beacon.beacon_id === t &&
              (this.setHomeVisit(e, { status: n, beaconId: t }), !0)
            )
          }
          terminateSelectedHomeBeacons(e, t, n) {
            this.scope.set(c, (i) => {
              let a = new Map(i),
                l = !1
              for (let [s, o] of i)
                o.identity.accountId === e &&
                  "selected" === o.state.status &&
                  t.includes(o.state.beacon.beacon_id) &&
                  (a.set(s, { ...o, state: { status: n, beaconId: o.state.beacon.beacon_id } }), (l = !0))
              return l ? a : i
            })
          }
          isHomeBeaconDismissed(e, t) {
            return this.scope.get(p).has(h(this.scope, e, t))
          }
          dismissHomeBeacon(e, t) {
            return !this.isHomeBeaconDismissed(e, t) && (this.acknowledgeHomeBeacon(e, t, "dismissed"), !0)
          }
          consumeHomeBeacon(e, t) {
            t === s.Z
              ? this.terminateSelectedHomeBeacons(e, [t], "consumed")
              : this.acknowledgeHomeBeacon(e, t, "consumed")
          }
          suppressUnsupportedHomeBeacon(e, t) {
            this.terminateSelectedHomeBeacons(e, [t], "unsupported")
          }
          setHomeVisit(e, t) {
            let n =
              ("selected" === t.status && t.beacon.beacon_id === s.Z) ||
              ("pending" === t.status && t.heldBeacon?.beacon_id === s.Z)
                ? this.scope.get(l.EE)
                : void 0
            this.scope.set(c, (i) => {
              let a = new Map(i)
              for (
                a.delete(e.visitKey),
                  a.set(e.visitKey, {
                    identity: e,
                    state: t,
                    accountingMembership: n,
                    accountingOmitted: i.get(e.visitKey)?.accountingOmitted,
                  });
                a.size > 20;
              ) {
                let e = a.keys().next().value
                if (null == e) break
                a.delete(e)
              }
              return a
            })
          }
          acknowledgeHomeBeacon(e, t, n) {
            let i = d.includes(t) ? d : [t]
            ;(this.scope.set(p, (t) => {
              let n = new Set(t)
              for (let t of i) n.add(h(this.scope, e, t))
              return n.size === t.size ? t : n
            }),
              this.terminateSelectedHomeBeacons(e, i, n))
          }
        },
        eE: u,
        qO: function ({ auth: e, locale: t, location: n, product: i }) {
          return null
        },
      },
    )
  },
  b1qU(e, t, n) {
    var i = n("fo2r"),
      a = n("Sd8U")
    let l = "pending-home-input",
      s = (0, i.vP)(a.PR, !1)
    n.d(
      t,
      {},
      {
        by: l,
        rs: function () {
          let e = document.getElementById(l)
          return e instanceof HTMLTextAreaElement ? e : null
        },
        v_: s,
      },
    )
  },
  ksAc(e, t, n) {
    var i = n("iRMi"),
      a = n("yGJW"),
      l = n("F6Qh")
    n.d(
      t,
      {},
      {
        p: function (e, t) {
          let n = [t.screen, t.event, t.action, t.provider, t.task, "outcome" === t.event ? t.result : void 0]
            .filter(Boolean)
            .join("_")
          try {
            ;(0, a.yy)(e, i.CodexMcpExtensionAction, {
              feature: "accounting_setup",
              pluginId: l._5,
              source: t.source,
              action: n,
            })
          } catch {}
        },
      },
    )
  },
  aTST(e, t, n) {
    ;(n.r(t), n.d(t, { AccountingSetupDialog: () => ep }))
    var i = n("alUj"),
      a = n("niyd"),
      l = n("RqCy"),
      s = n("PGrW"),
      o = n("AApV"),
      r = n("OWtl"),
      c = n("ksAc")
    let u = new Map([
      ["quickbooks", "quickbooks"],
      ["quickbooks online", "quickbooks"],
      ["intuit quickbooks", "quickbooks"],
      ["intuit quickbooks online", "quickbooks"],
      ["xero", "xero"],
      ["netsuite", "netsuite"],
      ["oracle netsuite", "netsuite"],
    ])
    function d(e) {
      return u.get(e.trim().toLowerCase()) ?? "other"
    }
    var p = n("HvFE"),
      m = n("Haiv"),
      h = n("OFP1"),
      g = n("iLYI"),
      f = n("xCqv"),
      x = n("I1cu"),
      b = n("b1qU"),
      y = n("td7D"),
      k = n("oArc"),
      v = n("yWTM"),
      _ = n("Q8aV"),
      S = n("Sd8U"),
      j = n("tSEg"),
      w = n("V3rO"),
      E = n("H7Ld"),
      P = n("zyWd"),
      I = n("ZrPI")
    function* C(e, t) {
      let n = e.node.retainedScopeEntries.get(t)
      for (let i of n?.keys() ?? []) {
        let n = (0, p.ZY)(e, t, i)
        null != n && (yield n)
      }
    }
    var M = n("IGIE"),
      A = n("kFtG"),
      N = n("VsZQ"),
      R = n("Uokk"),
      D = n("ygO2"),
      O = n("fUne"),
      L = n("bVeK"),
      B = n("a6Zv"),
      U = n("H5Qk")
    let H = (0, U.YK)({
        reconcile: { id: "plugins.accountingSetup.firstTask", defaultMessage: "Reconcile a statement" },
        reconcileHelp: {
          id: "plugins.accountingSetup.next",
          defaultMessage: "Find transactions that don\u2019t match your books.",
        },
        payables: { id: "plugins.accountingSetup.payables", defaultMessage: "Review payables" },
        payablesHelp: {
          id: "plugins.accountingSetup.payablesHelp",
          defaultMessage: "Find unpaid invoices and suggest account codes.",
        },
        variance: { id: "plugins.accountingSetup.variance", defaultMessage: "Explain a variance" },
        varianceHelp: {
          id: "plugins.accountingSetup.varianceHelp",
          defaultMessage: "See which transactions explain a change in spending.",
        },
      }),
      V = [
        { id: "reconcile", Icon: L._NU, title: H.reconcile, help: H.reconcileHelp },
        { id: "payables", Icon: L.hdW, title: H.payables, help: H.payablesHelp },
        { id: "variance", Icon: L.Xvv, title: H.variance, help: H.varianceHelp },
      ]
    var $ = n("on57")
    function z(e, t, n) {
      return e.formatDate(Date.UTC(t.getFullYear(), t.getMonth() - n, 1), {
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      })
    }
    var G = n("mUDD"),
      F = n.p + "assets/564416800101.svg"
    let W = {
      quickbooks: (0, i.jsxs)(i.Fragment, {
        children: [
          (0, i.jsx)("circle", { cx: "24", cy: "24", r: "24", fill: "#2ca01c" }),
          (0, i.jsx)("path", {
            d: "M21 36V16h-5a8 8 0 1 0 0 16h1M27 12v20h5a8 8 0 1 0 0-16h-1",
            fill: "none",
            stroke: "white",
            strokeWidth: "3.5",
          }),
        ],
      }),
      netsuite: (0, i.jsxs)(i.Fragment, {
        children: [
          (0, i.jsx)("rect", { width: "48", height: "48", rx: "9", fill: "#163850" }),
          (0, i.jsx)("path", { d: "M9 35V10h8l13 17V10h9v27h-9L17 20v15Z", fill: "white" }),
          (0, i.jsx)("path", { d: "M30 10h9v27l-9-10Z", fill: "#81acc4" }),
        ],
      }),
    }
    function q(e) {
      let t,
        n = (0, a.c)(4),
        { provider: l } = e
      if ("xero" === l) {
        let e
        return (
          n[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)("img", { src: F, width: 31, height: 31, alt: "" })), (n[0] = e))
            : (e = n[0]),
          e
        )
      }
      if ("quickbooks" === l || "netsuite" === l) {
        let e,
          t = W[l]
        return (
          n[1] !== t
            ? ((e = (0, i.jsx)("svg", { width: 31, height: 31, viewBox: "0 0 48 48", children: t })),
              (n[1] = t),
              (n[2] = e))
            : (e = n[2]),
          e
        )
      }
      return (
        n[3] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, i.jsx)(L.ZDh, {})), (n[3] = t)) : (t = n[3]),
        t
      )
    }
    function T() {
      let e,
        t = (0, a.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)("svg", {
              width: 34,
              height: 34,
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: 1.7,
              children: (0, i.jsx)("path", {
                d: "M6 3h12a1 1 0 0 1 1 1v13H6a2 2 0 0 0 0 4h13M4 19V5a2 2 0 0 1 2-2m11 14v4M8 8h7m-7 4h4",
              }),
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    let Z = (0, U.YK)({
        statement: { id: "plugins.accountingSetup.illustration.statement", defaultMessage: "Bank statement" },
        deposit: { id: "plugins.accountingSetup.illustration.deposit", defaultMessage: "Deposit" },
        entries: { id: "plugins.accountingSetup.illustration.entries", defaultMessage: "Book entries" },
        payments: { id: "plugins.accountingSetup.illustration.payments", defaultMessage: "Payments" },
        fees: { id: "plugins.accountingSetup.illustration.fees", defaultMessage: "Fees" },
        invoice: { id: "plugins.accountingSetup.illustration.invoice", defaultMessage: "Vendor invoice" },
        due: { id: "plugins.accountingSetup.illustration.due", defaultMessage: "Total due" },
        payables: { id: "plugins.accountingSetup.illustration.payables", defaultMessage: "Payables" },
        rent: { id: "plugins.accountingSetup.illustration.rent", defaultMessage: "Office rent" },
        supplies: { id: "plugins.accountingSetup.illustration.supplies", defaultMessage: "Supplies" },
        freight: { id: "plugins.accountingSetup.illustration.freight", defaultMessage: "Freight" },
        travel: { id: "plugins.accountingSetup.illustration.travel", defaultMessage: "Travel expenses" },
        current: { id: "plugins.accountingSetup.illustration.current", defaultMessage: "Last month" },
        prior: { id: "plugins.accountingSetup.illustration.prior", defaultMessage: "Month before" },
        rail: { id: "plugins.accountingSetup.illustration.rail", defaultMessage: "Rail" },
        flights: { id: "plugins.accountingSetup.illustration.flights", defaultMessage: "Flights" },
        hotels: { id: "plugins.accountingSetup.illustration.hotels", defaultMessage: "Hotels" },
      }),
      X = {
        reconcile: {
          title: Z.statement,
          detail: Z.deposit,
          amount: 1240,
          comparison: Z.entries,
          other: 1240,
          rows: [Z.payments, Z.deposit, Z.fees],
        },
        payables: {
          title: Z.invoice,
          detail: Z.due,
          amount: 865,
          comparison: Z.payables,
          other: 865,
          rows: [Z.rent, Z.supplies, Z.freight],
        },
        variance: {
          title: Z.travel,
          detail: Z.current,
          amount: 3450,
          comparison: Z.prior,
          other: 2850,
          rows: [Z.rail, Z.flights, Z.hotels],
        },
      }
    function K(e) {
      let t,
        n,
        l,
        s,
        r,
        c,
        u,
        d,
        p,
        m,
        h,
        g,
        f,
        x,
        b,
        y,
        k,
        v,
        _,
        S = (0, a.c)(68),
        { task: j } = e,
        w = (0, o.useId)()
      S[0] !== w ? ((t = (e) => `url(#${w}${e})`), (S[0] = w), (S[1] = t)) : (t = S[1])
      let E = t
      if (S[2] !== w || S[3] !== j || S[4] !== E) {
        let e, t, a, o, p, m, h, g, f, x, b, y, k, v, _, P, I, C, M
        S[12] !== j ? ((e = (e) => e.id === j), (S[12] = j), (S[13] = e)) : (e = S[13])
        let A = V.findIndex(e)
        ;((r = "papers-_Iw0zN"), (c = "true"), (u = "0 0 330 326"))
        let N = w + "paper"
        ;(S[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, i.jsx)("stop", { stopColor: "#fff" })),
            (a = (0, i.jsx)("stop", { offset: "1", stopColor: "#fffcf4" })),
            (S[14] = t),
            (S[15] = a))
          : ((t = S[14]), (a = S[15])),
          S[16] !== N
            ? ((o = (0, i.jsxs)("linearGradient", { id: N, x2: ".32", y2: "1", children: [t, a] })),
              (S[16] = N),
              (S[17] = o))
            : (o = S[17]))
        let R = w + "clip"
        ;(S[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, i.jsx)("stop", { stopColor: "#6c7390" })),
            (m = (0, i.jsx)("stop", { offset: ".18", stopColor: "#f6fcff" })),
            (h = (0, i.jsx)("stop", { offset: ".52", stopColor: "#8b90a0" })),
            (g = (0, i.jsx)("stop", { offset: ".7", stopColor: "#fff" })),
            (f = (0, i.jsx)("stop", { offset: "1", stopColor: "#67617e" })),
            (S[18] = p),
            (S[19] = m),
            (S[20] = h),
            (S[21] = g),
            (S[22] = f))
          : ((p = S[18]), (m = S[19]), (h = S[20]), (g = S[21]), (f = S[22])),
          S[23] !== R
            ? ((x = (0, i.jsxs)("linearGradient", { id: R, x2: "1", y2: ".2", children: [p, m, h, g, f] })),
              (S[23] = R),
              (S[24] = x))
            : (x = S[24]))
        let D = w + "wood"
        ;(S[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((b = (0, i.jsx)("stop", { stopColor: "#bd7245" })),
            (y = (0, i.jsx)("stop", { offset: ".5", stopColor: "#ffe0ad" })),
            (k = (0, i.jsx)("stop", { offset: "1", stopColor: "#e7ad71" })),
            (S[25] = b),
            (S[26] = y),
            (S[27] = k))
          : ((b = S[25]), (y = S[26]), (k = S[27])),
          S[28] !== D
            ? ((v = (0, i.jsxs)("linearGradient", { id: D, x2: "1", y2: "0", children: [b, y, k] })),
              (S[28] = D),
              (S[29] = v))
            : (v = S[29]))
        let O = w + "sh"
        ;(S[30] === Symbol.for("react.memo_cache_sentinel")
          ? ((_ = (0, i.jsx)("feDropShadow", {
              dx: "0",
              dy: "2",
              stdDeviation: "1.2",
              floodColor: "#16183a",
              floodOpacity: ".18",
            })),
            (P = (0, i.jsx)("feDropShadow", {
              dx: "2",
              dy: "9",
              stdDeviation: "8",
              floodColor: "#313568",
              floodOpacity: ".22",
            })),
            (S[30] = _),
            (S[31] = P))
          : ((_ = S[30]), (P = S[31])),
          S[32] !== O
            ? ((I = (0, i.jsxs)("filter", {
                id: O,
                x: "-60%",
                y: "-60%",
                width: "240%",
                height: "250%",
                children: [_, P],
              })),
              (S[32] = O),
              (S[33] = I))
            : (I = S[33]))
        let L = w + "ps"
        ;(S[34] === Symbol.for("react.memo_cache_sentinel")
          ? ((C = (0, i.jsx)("feDropShadow", {
              dx: "-3",
              dy: "5",
              stdDeviation: "3",
              floodColor: "#2a2245",
              floodOpacity: ".36",
            })),
            (S[34] = C))
          : (C = S[34]),
          S[35] !== L
            ? ((M = (0, i.jsx)("filter", { id: L, x: "-300%", y: "-40%", width: "700%", height: "190%", children: C })),
              (S[35] = L),
              (S[36] = M))
            : (M = S[36]),
          S[37] !== o || S[38] !== x || S[39] !== v || S[40] !== I || S[41] !== M
            ? ((d = (0, i.jsxs)("defs", { children: [o, x, v, I, M] })),
              (S[37] = o),
              (S[38] = x),
              (S[39] = v),
              (S[40] = I),
              (S[41] = M),
              (S[42] = d))
            : (d = S[42]),
          (n = "Georgia,serif"),
          (l = "#202844"),
          (s = V.map((e, t) => {
            var n, a
            let { id: l } = e
            return (0, i.jsx)(
              "g",
              {
                className: "paperStack-fmNoXk",
                "data-position": (n = t) === (a = A) ? "current" : n < a ? "previous" : "next",
                children: (0, i.jsx)(Q, { sample: X[l], url: E }),
              },
              l,
            )
          })),
          (S[2] = w),
          (S[3] = j),
          (S[4] = E),
          (S[5] = n),
          (S[6] = l),
          (S[7] = s),
          (S[8] = r),
          (S[9] = c),
          (S[10] = u),
          (S[11] = d))
      } else ((n = S[5]), (l = S[6]), (s = S[7]), (r = S[8]), (c = S[9]), (u = S[10]), (d = S[11]))
      let P = E("ps")
      S[43] === Symbol.for("react.memo_cache_sentinel")
        ? ((p = (0, i.jsx)("rect", { x: "0", y: "0", width: "15", height: "23", rx: "5", fill: "#f68e86" })),
          (S[43] = p))
        : (p = S[43])
      let I = E("wood")
      ;(S[44] !== I
        ? ((m = (0, i.jsx)("path", { d: "M0 13h15v137l-7.5 32L0 150Z", fill: I })), (S[44] = I), (S[45] = m))
        : (m = S[45]),
        S[46] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = (0, i.jsx)("path", { d: "M0 23h15v129l-4-3-4 3-4-3-3 3Z", fill: "#ffbd32" })),
            (g = (0, i.jsx)("path", { d: "M0 24h4v125l-4 3Z", fill: "#d77b16" })),
            (f = (0, i.jsx)("path", { d: "M10 24h5v128l-5-3Z", fill: "#ffdb62" })),
            (x = (0, i.jsx)("path", { d: "M5.2 172h4.6l-2.3 10Z", fill: "#22263d" })),
            (S[46] = h),
            (S[47] = g),
            (S[48] = f),
            (S[49] = x))
          : ((h = S[46]), (g = S[47]), (f = S[48]), (x = S[49])))
      let C = E("clip")
      return (
        S[50] !== C
          ? ((b = (0, i.jsx)("path", { d: "M0 13h15v15H0Z", fill: C })), (S[50] = C), (S[51] = b))
          : (b = S[51]),
        S[52] === Symbol.for("react.memo_cache_sentinel")
          ? ((y = (0, i.jsx)("path", { d: "M0 15h15m-15 2h15m-15 7h15m-15 2h15", stroke: "#484661", opacity: ".48" })),
            (S[52] = y))
          : (y = S[52]),
        S[53] !== m || S[54] !== b || S[55] !== P
          ? ((k = (0, i.jsxs)("g", {
              transform: "translate(264 24) rotate(37)",
              filter: P,
              children: [p, m, h, g, f, x, b, y],
            })),
            (S[53] = m),
            (S[54] = b),
            (S[55] = P),
            (S[56] = k))
          : (k = S[56]),
        S[57] !== n || S[58] !== k || S[59] !== l || S[60] !== s
          ? ((v = (0, i.jsxs)("g", { fontFamily: n, fill: l, children: [s, k] })),
            (S[57] = n),
            (S[58] = k),
            (S[59] = l),
            (S[60] = s),
            (S[61] = v))
          : (v = S[61]),
        S[62] !== v || S[63] !== r || S[64] !== c || S[65] !== u || S[66] !== d
          ? ((_ = (0, i.jsxs)("svg", { className: r, "aria-hidden": c, viewBox: u, children: [d, v] })),
            (S[62] = v),
            (S[63] = r),
            (S[64] = c),
            (S[65] = u),
            (S[66] = d),
            (S[67] = _))
          : (_ = S[67]),
        _
      )
    }
    function Y(e) {
      let t,
        n = (0, a.c)(2),
        { value: l } = e
      return (
        n[0] !== l
          ? ((t = (0, i.jsx)(U.Gr, { value: l, style: "currency", currency: "USD", currencyDisplay: "narrowSymbol" })),
            (n[0] = l),
            (n[1] = t))
          : (t = n[1]),
        t
      )
    }
    function Q(e) {
      let t,
        n,
        l,
        s,
        o,
        r,
        c,
        u,
        d,
        p,
        m,
        h,
        g,
        f,
        x,
        b,
        y,
        k,
        v,
        _,
        S,
        j,
        w,
        E,
        P,
        I,
        C,
        M,
        A,
        N,
        D,
        O,
        L = (0, a.c)(60),
        { sample: B, url: U } = e
      return (
        L[0] !== U ? ((t = U("sh")), (L[0] = U), (L[1] = t)) : (t = L[1]),
        L[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, i.jsx)("rect", { x: "48", y: "43", width: "170", height: "214", rx: "4", fill: "#b1b9e6" })),
            (l = (0, i.jsx)("rect", { x: "47", y: "40", width: "170", height: "214", rx: "4", fill: "#eeeefa" })),
            (L[2] = n),
            (L[3] = l))
          : ((n = L[2]), (l = L[3])),
        L[4] !== U ? ((s = U("paper")), (L[4] = U), (L[5] = s)) : (s = L[5]),
        L[6] !== s
          ? ((o = (0, i.jsx)("rect", { x: "46", y: "37", width: "170", height: "214", rx: "4", fill: s })),
            (L[6] = s),
            (L[7] = o))
          : (o = L[7]),
        L[8] !== B.title
          ? ((r = (0, i.jsx)("text", { x: "62", y: "72", fontSize: "17", children: (0, i.jsx)(R.A, { ...B.title }) })),
            (L[8] = B.title),
            (L[9] = r))
          : (r = L[9]),
        L[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, i.jsx)("path", { d: "M62 84h137", stroke: "#394259" })),
            (u = (0, i.jsx)("path", {
              d: "M62 99h67m-67 8h39m-39 77h106m-106 9h82m-82 9h100m-100 24h43",
              stroke: "#d5d5db",
              strokeWidth: "3",
              strokeLinecap: "round",
            })),
            (d = (0, i.jsx)("path", { d: "M59 137l79-2 1 18-79 1Z", fill: "#fff08c" })),
            (L[10] = c),
            (L[11] = u),
            (L[12] = d))
          : ((c = L[10]), (u = L[11]), (d = L[12])),
        L[13] !== B.detail
          ? ((p = (0, i.jsx)("text", {
              x: "62",
              y: "129",
              fontFamily: "Arial",
              fontSize: "9",
              children: (0, i.jsx)(R.A, { ...B.detail }),
            })),
            (L[13] = B.detail),
            (L[14] = p))
          : (p = L[14]),
        L[15] !== B.amount
          ? ((m = (0, i.jsx)("text", {
              x: "62",
              y: "150",
              fontSize: "16",
              children: (0, i.jsx)(Y, { value: B.amount }),
            })),
            (L[15] = B.amount),
            (L[16] = m))
          : (m = L[16]),
        L[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = (0, i.jsx)("path", {
              d: "M61 161c17-6 51-7 72-5",
              stroke: "#3254c5",
              strokeWidth: "1.7",
              fill: "none",
            })),
            (L[17] = h))
          : (h = L[17]),
        L[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, i.jsx)("path", {
              d: "M18 27V-6a10 10 0 0 0-20 0v43a7.3 7.3 0 0 0 14.6 0V-3",
              stroke: "#565a72",
              opacity: ".33",
              strokeWidth: "4.8",
              transform: "translate(1 2)",
            })),
            (L[18] = g))
          : (g = L[18]),
        L[19] !== U ? ((f = U("clip")), (L[19] = U), (L[20] = f)) : (f = L[20]),
        L[21] !== f
          ? ((x = (0, i.jsxs)("g", {
              transform: "translate(159 37) rotate(8)",
              fill: "none",
              strokeLinecap: "round",
              children: [
                g,
                (0, i.jsx)("path", {
                  d: "M18 27V-6a10 10 0 0 0-20 0v43a7.3 7.3 0 0 0 14.6 0V-3",
                  stroke: f,
                  strokeWidth: "3.6",
                }),
              ],
            })),
            (L[21] = f),
            (L[22] = x))
          : (x = L[22]),
        L[23] !== t || L[24] !== p || L[25] !== m || L[26] !== x || L[27] !== o || L[28] !== r
          ? ((b = (0, i.jsxs)("g", {
              transform: "rotate(-12 128 142)",
              filter: t,
              children: [n, l, o, r, c, u, d, p, m, h, x],
            })),
            (L[23] = t),
            (L[24] = p),
            (L[25] = m),
            (L[26] = x),
            (L[27] = o),
            (L[28] = r),
            (L[29] = b))
          : (b = L[29]),
        L[30] !== U ? ((y = U("sh")), (L[30] = U), (L[31] = y)) : (y = L[31]),
        L[32] === Symbol.for("react.memo_cache_sentinel")
          ? ((k = (0, i.jsx)("rect", { x: "120", y: "115", width: "158", height: "172", rx: "4", fill: "#989fca" })),
            (L[32] = k))
          : (k = L[32]),
        L[33] !== U ? ((v = U("paper")), (L[33] = U), (L[34] = v)) : (v = L[34]),
        L[35] !== v
          ? ((_ = (0, i.jsx)("rect", { x: "120", y: "112", width: "158", height: "172", rx: "4", fill: v })),
            (L[35] = v),
            (L[36] = _))
          : (_ = L[36]),
        L[37] !== B.comparison
          ? ((S = (0, i.jsx)("text", {
              x: "134",
              y: "150",
              fontSize: "17",
              children: (0, i.jsx)(R.A, { ...B.comparison }),
            })),
            (L[37] = B.comparison),
            (L[38] = S))
          : (S = L[38]),
        L[39] === Symbol.for("react.memo_cache_sentinel")
          ? ((j = (0, i.jsx)("path", { d: "M132 162h133", stroke: "#27354e" })),
            (w = (0, i.jsx)("path", {
              d: "M132 182h133m-133 21h133m-133 21h133m-133 21h133M192 163v82",
              stroke: "#d2d4e0",
              strokeWidth: ".8",
            })),
            (L[39] = j),
            (L[40] = w))
          : ((j = L[39]), (w = L[40])),
        L[41] !== B.rows ? ((E = B.rows.map(J)), (L[41] = B.rows), (L[42] = E)) : (E = L[42]),
        L[43] !== E
          ? ((P = (0, i.jsx)("g", { fontFamily: "Arial", fontSize: "9", children: E })), (L[43] = E), (L[44] = P))
          : (P = L[44]),
        L[45] === Symbol.for("react.memo_cache_sentinel")
          ? ((I = (0, i.jsx)("path", {
              d: "M210 173h47m-41 42h41m-35 20h35m-123 28h39",
              stroke: "#cbcbd5",
              strokeWidth: "3.5",
              strokeLinecap: "round",
            })),
            (C = (0, i.jsx)("path", { d: "m195 185 67-2 1 18-68 1Z", fill: "#ffef80" })),
            (L[45] = I),
            (L[46] = C))
          : ((I = L[45]), (C = L[46])),
        L[47] !== B.other
          ? ((M = (0, i.jsx)("text", {
              x: "260",
              y: "198",
              textAnchor: "end",
              fontSize: "14",
              children: (0, i.jsx)(Y, { value: B.other }),
            })),
            (L[47] = B.other),
            (L[48] = M))
          : (M = L[48]),
        L[49] === Symbol.for("react.memo_cache_sentinel")
          ? ((A = (0, i.jsx)("path", {
              d: "M246 179c-24-3-59 0-60 13-1 16 65 19 81 6 11-10-9-18-29-19",
              fill: "none",
              stroke: "#2146bf",
              strokeWidth: "2.2",
              strokeLinecap: "round",
            })),
            (N = (0, i.jsx)("path", {
              d: "m203 257 5 6q7-12 16-18m3 17q11-4 22-4",
              fill: "none",
              stroke: "#315ac4",
              strokeWidth: "2",
              strokeLinecap: "round",
            })),
            (L[49] = A),
            (L[50] = N))
          : ((A = L[49]), (N = L[50])),
        L[51] !== y || L[52] !== _ || L[53] !== S || L[54] !== P || L[55] !== M
          ? ((D = (0, i.jsxs)("g", {
              transform: "rotate(9 205 202)",
              filter: y,
              children: [k, _, S, j, w, P, I, C, M, A, N],
            })),
            (L[51] = y),
            (L[52] = _),
            (L[53] = S),
            (L[54] = P),
            (L[55] = M),
            (L[56] = D))
          : (D = L[56]),
        L[57] !== b || L[58] !== D
          ? ((O = (0, i.jsxs)(i.Fragment, { children: [b, D] })), (L[57] = b), (L[58] = D), (L[59] = O))
          : (O = L[59]),
        O
      )
    }
    function J(e, t) {
      return (0, i.jsx)("text", { x: "135", y: 176 + 21 * t, children: (0, i.jsx)(R.A, { ...e }) }, e.id)
    }
    function ee(e) {
      let t,
        n,
        l,
        s,
        o,
        r,
        c,
        u,
        d,
        p,
        m,
        h,
        g,
        f = (0, a.c)(34),
        { task: x, children: b, footer: y, onSubmit: k } = e
      ;(f[0] !== k
        ? ((t = (e) => {
            ;(e.preventDefault(), k())
          }),
          (f[0] = k),
          (f[1] = t))
        : (t = f[1]),
        f[2] !== x
          ? ((n = x
              ? (0, i.jsx)("div", {
                  className: (0, $.A)("header-QvQzVU", "shrink-0 overflow-hidden"),
                  children: (0, i.jsx)("div", {
                    "aria-hidden": "true",
                    dir: "ltr",
                    className: "illustration-dsUSpE",
                    children: (0, i.jsx)(K, { task: x }),
                  }),
                })
              : (0, i.jsx)("div", { className: (0, $.A)("booksBar-WrbEuW", "shrink-0 border-b") })),
            (f[2] = x),
            (f[3] = n))
          : (n = f[3]))
      let v = x ? "tasks-ncwPbN" : "books-r2cFZ9"
      f[4] !== x
        ? ((l =
            !x &&
            (0, i.jsx)("div", { "aria-hidden": "true", className: "bookIcon-ElPQP5", children: (0, i.jsx)(T, {}) })),
          (f[4] = x),
          (f[5] = l))
        : (l = f[5])
      let _ = x ? "items-center text-center" : "text-start"
      ;(f[6] !== _ ? ((s = (0, $.A)("heading-J6TNaL", "flex flex-col", _)), (f[6] = _), (f[7] = s)) : (s = f[7]),
        f[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, $.A)("title-HVtqQV", "text-balance")), (f[8] = o))
          : (o = f[8]),
        f[9] !== x
          ? ((r = (0, i.jsx)(O.L3, {
              className: o,
              children: x
                ? (0, i.jsx)(R.A, {
                    id: "plugins.accountingSetup.tasks",
                    defaultMessage: "What would you like to work on?",
                  })
                : (0, i.jsx)(R.A, {
                    id: "plugins.accountingSetup.whichBooks",
                    defaultMessage: "Which app do you use to keep your books?",
                  }),
            })),
            (f[9] = x),
            (f[10] = r))
          : (r = f[10]))
      let S = x ? "max-w-97.5 leading-5 text-pretty text-secondary" : "bookDescription-oRTAh1"
      return (
        f[11] !== S ? ((c = (0, $.A)("text-base font-normal", S)), (f[11] = S), (f[12] = c)) : (c = f[12]),
        f[13] !== x
          ? ((u = x
              ? (0, i.jsx)(R.A, {
                  id: "plugins.accountingSetup.tasksHelp",
                  defaultMessage: "Pick a starting point or write your own request.",
                })
              : (0, i.jsx)(R.A, {
                  id: "plugins.accountingSetup.booksIntro",
                  defaultMessage: "Choose an app or continue without connecting.",
                })),
            (f[13] = x),
            (f[14] = u))
          : (u = f[14]),
        f[15] !== c || f[16] !== u
          ? ((d = (0, i.jsx)(O.rr, { className: c, children: u })), (f[15] = c), (f[16] = u), (f[17] = d))
          : (d = f[17]),
        f[18] !== d || f[19] !== s || f[20] !== r
          ? ((p = (0, i.jsxs)("div", { className: s, children: [r, d] })),
            (f[18] = d),
            (f[19] = s),
            (f[20] = r),
            (f[21] = p))
          : (p = f[21]),
        f[22] !== b || f[23] !== p || f[24] !== v || f[25] !== l
          ? ((m = (0, i.jsx)("div", {
              className: "min-h-0 flex-1 scroll-py-3 overflow-y-auto",
              children: (0, i.jsxs)("div", { className: v, children: [l, p, b] }),
            })),
            (f[22] = b),
            (f[23] = p),
            (f[24] = v),
            (f[25] = l),
            (f[26] = m))
          : (m = f[26]),
        f[27] !== y
          ? ((h = y && (0, i.jsx)("div", { className: "footer-DR1hNo", children: y })), (f[27] = y), (f[28] = h))
          : (h = f[28]),
        f[29] !== t || f[30] !== m || f[31] !== h || f[32] !== n
          ? ((g = (0, i.jsxs)(G.R4, {
              as: "form",
              variant: "chatgpt",
              size: "full",
              className: "pane-zRI1Qo",
              onSubmit: t,
              children: [n, m, h],
            })),
            (f[29] = t),
            (f[30] = m),
            (f[31] = h),
            (f[32] = n),
            (f[33] = g))
          : (g = f[33]),
        g
      )
    }
    let et = (0, $.A)(
        "relative flex w-full min-w-0 items-center gap-3.25 rounded-[15px] border px-3 py-3 text-start text-default",
        "[@container_accounting-pane_(min-height:600px)_and_(max-height:653px)]:py-3.75",
        "[@container_accounting-pane_(max-height:599px)]:gap-2.5 [@container_accounting-pane_(max-height:599px)]:px-2.75 [@container_accounting-pane_(max-height:599px)]:py-2",
        "@max-[370px]/accounting-pane:gap-2.25 @max-[370px]/accounting-pane:px-2",
      ),
      en = "block text-[15px] leading-[1.3] font-semibold tracking-[-0.01em] @max-[370px]/accounting-pane:text-[14px]",
      ei = "flex size-5.5 shrink-0 items-center justify-center @max-[370px]/accounting-pane:w-4.5"
    function ea(e) {
      let t,
        n,
        l,
        s,
        r,
        c,
        u,
        d,
        p,
        m,
        h,
        g,
        f,
        x,
        b,
        y,
        k,
        v,
        _,
        S,
        j = (0, a.c)(54),
        { report: w, selected: E, setSelected: P, onDraft: I, onClose: C, connectedBook: M, busy: A, feedback: O } = e,
        B = (0, o.useId)(),
        U = (0, N.A)()
      ;(j[0] !== C || j[1] !== w
        ? ((t = () => {
            ;(w({ event: "click", screen: "tasks", action: "skip" }), C())
          }),
          (j[0] = C),
          (j[1] = w),
          (j[2] = t))
        : (t = j[2]),
        j[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, i.jsx)(R.A, { id: "plugins.accountingSetup.skip", defaultMessage: "Skip" })), (j[3] = n))
          : (n = j[3]),
        j[4] !== A || j[5] !== t
          ? ((l = (0, i.jsx)(D.$, {
              color: "ghostSubtle",
              radius: "full",
              size: "dialog",
              className:
                "min-h-9.25! text-[14px]! text-secondary! @max-[410px]/accounting-pane:px-2.5 @max-[346px]/accounting-pane:px-1.5",
              disabled: A,
              onClick: t,
              children: n,
            })),
            (j[4] = A),
            (j[5] = t),
            (j[6] = l))
          : (l = j[6]),
        j[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, i.jsx)(R.A, { id: "plugins.accountingSetup.draft", defaultMessage: "Draft a request" })),
            (j[7] = s))
          : (s = j[7]),
        j[8] !== A
          ? ((r = (0, i.jsx)(D.$, {
              className:
                "ms-auto max-w-full min-w-[43%] text-[14px]! font-semibold! whitespace-normal! @max-[410px]/accounting-pane:min-w-0 @max-[410px]/accounting-pane:px-2.5 @max-[410px]/accounting-pane:text-[13px]! @max-[346px]/accounting-pane:px-2",
              color: "chatgptPrimary",
              radius: "full",
              size: "detailAction",
              disabled: A,
              type: "submit",
              children: s,
            })),
            (j[8] = A),
            (j[9] = r))
          : (r = j[9]),
        j[10] !== l || j[11] !== r
          ? ((c = (0, i.jsxs)("div", {
              className: "flex flex-wrap items-center justify-between gap-3 @max-[410px]/accounting-pane:gap-1.25",
              children: [l, r],
            })),
            (j[10] = l),
            (j[11] = r),
            (j[12] = c))
          : (c = j[12]))
      let H = c,
        G = E.id
      ;(j[13] !== O || j[14] !== H
        ? ((u = (0, i.jsxs)(i.Fragment, { children: [O, H] })), (j[13] = O), (j[14] = H), (j[15] = u))
        : (u = j[15]),
        j[16] !== A || j[17] !== M || j[18] !== U || j[19] !== I || j[20] !== w || j[21] !== E.id
          ? ((d = () => {
              if (A) return
              let e = { screen: "tasks", task: E.id }
              ;(w({ event: "click", action: "draft", ...e }),
                I(
                  (function (e, t, n) {
                    if ("payables" === t)
                      return e.formatMessage({
                        id: "plugins.accountingSetup.payablesDraft",
                        defaultMessage:
                          "Can you help me review my unpaid bills? Show me what\u2019s due, flag possible duplicates, and suggest an account code for each bill.",
                      })
                    let i = n?.name,
                      a = new Date(),
                      l = { hasApp: i ? "yes" : "no", app: i, month: z(e, a, 1) }
                    return "variance" === t
                      ? e.formatMessage(
                          {
                            id: "plugins.accountingSetup.compareMonthlyExpensesDraft",
                            defaultMessage:
                              "{hasApp, select, yes {Compare my expenses in {app}} other {Compare the expenses in my books}} for {month} and {previousMonth}. Which categories changed the most? Show me the amounts and what you can tell from the records.",
                          },
                          { ...l, previousMonth: z(e, a, 2) },
                        )
                      : e.formatMessage(
                          {
                            id: "plugins.accountingSetup.reconcileStatementByName",
                            defaultMessage:
                              "Reconcile my {month} bank statement with {hasApp, select, yes {{app}} other {my books}} and show me what doesn\u2019t match. If several statements match, let me choose by account name.",
                          },
                          l,
                        )
                  })(U, E.id, M),
                  e,
                ))
            }),
            (j[16] = A),
            (j[17] = M),
            (j[18] = U),
            (j[19] = I),
            (j[20] = w),
            (j[21] = E.id),
            (j[22] = d))
          : (d = j[22]),
        j[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, i.jsx)("legend", {
              className: "sr-only",
              children: (0, i.jsx)(R.A, {
                id: "plugins.accountingSetup.taskChoice",
                defaultMessage: "Choose a first task",
              }),
            })),
            (j[23] = p))
          : (p = j[23]),
        j[24] !== A || j[25] !== B || j[26] !== w || j[27] !== E.id || j[28] !== P
          ? ((m = V.map((e) => {
              let t = E.id === e.id,
                n = B + e.id
              return (0, i.jsxs)(
                "label",
                {
                  className: (0, $.A)(
                    et,
                    A ? "cursor-default opacity-40" : "cursor-interaction hover:bg-secondary-ghost-hover",
                    t ? "border-text/80 bg-surface-secondary inset-ring-[0.4px] inset-ring-text/80" : "border-default",
                  ),
                  children: [
                    (0, i.jsx)("span", { className: ei, children: (0, i.jsx)(e.Icon, {}) }),
                    (0, i.jsxs)("span", {
                      className:
                        "flex min-w-0 flex-1 flex-col gap-0.75 break-words [@container_accounting-pane_(max-height:599px)]:gap-0.5",
                      children: [
                        (0, i.jsx)("span", { id: n, className: en, children: (0, i.jsx)(R.A, { ...e.title }) }),
                        (0, i.jsx)("span", {
                          id: n + "-help",
                          className:
                            "text-[13px] leading-[1.42] font-[400] text-secondary @max-[370px]/accounting-pane:text-[12.5px] [@container_accounting-pane_(max-height:599px)]:text-[12.5px] [@container_accounting-pane_(max-height:599px)]:leading-[1.32]",
                          children: (0, i.jsx)(R.A, { ...e.help }),
                        }),
                      ],
                    }),
                    (0, i.jsx)("input", {
                      type: "radio",
                      name: B,
                      value: e.id,
                      checked: t,
                      "aria-labelledby": n,
                      "aria-describedby": n + "-help",
                      className:
                        "absolute inset-0 size-full cursor-interaction appearance-none rounded-[inherit] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-default forced-colors:static forced-colors:size-5 forced-colors:appearance-auto",
                      onClick: () => w({ event: "click", screen: "tasks", action: "select_task", task: e.id }),
                      onChange: () => P(e),
                    }),
                    (0, i.jsx)("span", {
                      "aria-hidden": "true",
                      className: (0, $.A)(
                        "grid size-4.75 shrink-0 place-items-center rounded-full border forced-colors:hidden",
                        t ? "border-text bg-text text-surface" : "border-text/30 dark:border-text/50",
                      ),
                      children: t && (0, i.jsx)(L.ALZ, {}),
                    }),
                  ],
                },
                e.id,
              )
            })),
            (j[24] = A),
            (j[25] = B),
            (j[26] = w),
            (j[27] = E.id),
            (j[28] = P),
            (j[29] = m))
          : (m = j[29]),
        j[30] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = (0, $.A)(
              et,
              "min-h-12 border-default whitespace-normal! not-disabled:hover:bg-secondary-ghost-hover @max-[410px]/accounting-pane:min-h-10.5 [@container_accounting-pane_(max-height:599px)]:min-h-9.75",
            )),
            (j[30] = h))
          : (h = j[30]))
      let F = B + "-other"
      ;(j[31] !== I || j[32] !== w
        ? ((g = () => {
            let e = { screen: "tasks", task: "other" }
            ;(w({ event: "click", action: "other", ...e }), I("", e))
          }),
          (j[31] = I),
          (j[32] = w),
          (j[33] = g))
        : (g = j[33]),
        j[34] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, i.jsx)("span", { className: ei, children: (0, i.jsx)(L.VhP, {}) })),
            (x = (0, i.jsx)("span", {
              className: (0, $.A)(en, "min-w-0 flex-1 break-words"),
              children: (0, i.jsx)(R.A, { id: "plugins.accountingSetup.other", defaultMessage: "Something else" }),
            })),
            (b = (0, i.jsx)(L.Btk, { className: "rtl:rotate-180" })),
            (j[34] = f),
            (j[35] = x),
            (j[36] = b))
          : ((f = j[34]), (x = j[35]), (b = j[36])),
        j[37] !== A || j[38] !== F || j[39] !== g
          ? ((y = (0, i.jsxs)(D.$, {
              unstyled: !0,
              className: h,
              disabled: A,
              "aria-describedby": F,
              onClick: g,
              children: [f, x, b],
            })),
            (j[37] = A),
            (j[38] = F),
            (j[39] = g),
            (j[40] = y))
          : (y = j[40]))
      let W = B + "-other"
      return (
        j[41] === Symbol.for("react.memo_cache_sentinel")
          ? ((k = (0, i.jsx)(R.A, {
              id: "plugins.accountingSetup.otherHelp",
              defaultMessage: "Open an editable Accounting chat.",
            })),
            (j[41] = k))
          : (k = j[41]),
        j[42] !== W
          ? ((v = (0, i.jsx)("span", { className: "sr-only", id: W, children: k })), (j[42] = W), (j[43] = v))
          : (v = j[43]),
        j[44] !== A || j[45] !== m || j[46] !== y || j[47] !== v
          ? ((_ = (0, i.jsxs)("fieldset", {
              disabled: A,
              className: "flex min-w-0 flex-col gap-2.25 [@container_accounting-pane_(max-height:599px)]:gap-1.5",
              children: [p, m, y, v],
            })),
            (j[44] = A),
            (j[45] = m),
            (j[46] = y),
            (j[47] = v),
            (j[48] = _))
          : (_ = j[48]),
        j[49] !== E.id || j[50] !== _ || j[51] !== u || j[52] !== d
          ? ((S = (0, i.jsx)(ee, { task: G, footer: u, onSubmit: d, children: _ })),
            (j[49] = E.id),
            (j[50] = _),
            (j[51] = u),
            (j[52] = d),
            (j[53] = S))
          : (S = j[53]),
        S
      )
    }
    var el = n("E6P3"),
      es = n("RNul")
    let eo = { screen: "books" }
    function er(e) {
      let t,
        n,
        l,
        s,
        r,
        c,
        u,
        p,
        m,
        h,
        g,
        f,
        x,
        b,
        y,
        k,
        v,
        _ = (0, a.c)(56),
        {
          books: S,
          loading: j,
          selectedBook: w,
          onSelect: E,
          busy: P,
          report: I,
          onConnect: C,
          onDraft: M,
          onSkipBooks: A,
          canRemindLater: O,
          onClose: U,
          feedback: H,
        } = e,
        V = (0, o.useId)(),
        z = (0, N.A)(),
        G = (0, B.Y)()
      _[0] !== S || _[1] !== P || _[2] !== j || _[3] !== w
        ? ((n = j
            ? void 0
            : S.find((e) => {
                let { id: t } = e
                return t === w
              })),
          (t = !P && (null == w || null != n)),
          (l = null == n ? eo : { ...eo, provider: d(n.name) }),
          (_[0] = S),
          (_[1] = P),
          (_[2] = j),
          (_[3] = w),
          (_[4] = t),
          (_[5] = n),
          (_[6] = l))
        : ((t = _[4]), (n = _[5]), (l = _[6]))
      let F = l
      ;(_[7] !== t || _[8] !== F || _[9] !== C || _[10] !== A || _[11] !== I || _[12] !== n
        ? ((s = () => {
            t && (I({ event: "click", action: "continue", ...F }), n ? C(n.id, F) : A())
          }),
          (_[7] = t),
          (_[8] = F),
          (_[9] = C),
          (_[10] = A),
          (_[11] = I),
          (_[12] = n),
          (_[13] = s))
        : (s = _[13]),
        _[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, i.jsx)("legend", {
              className: "sr-only",
              children: (0, i.jsx)(R.A, { id: "plugins.accountingSetup.booksApps", defaultMessage: "Accounting apps" }),
            })),
            (_[14] = r))
          : (r = _[14]),
        _[15] !== S || _[16] !== G || _[17] !== j || _[18] !== V || _[19] !== E || _[20] !== I || _[21] !== w
          ? ((c = j
              ? (0, i.jsxs)("div", {
                  role: "status",
                  className: "flex items-center gap-2 text-sm text-secondary",
                  children: [
                    (0, i.jsx)(es.y, { className: "icon-sm" }),
                    (0, i.jsx)(R.A, {
                      id: "plugins.accountingSetup.loading",
                      defaultMessage: "Checking your connections\u2026",
                    }),
                  ],
                })
              : S.map((e, t) => {
                  let n = d(e.name),
                    a = G ? (e.iconDarkUrl ?? e.iconUrl) : (e.iconUrl ?? e.iconDarkUrl),
                    l = (0, i.jsx)(q, { provider: n }),
                    s = w === e.id,
                    o = V + t
                  return (0, i.jsxs)(
                    "label",
                    {
                      className: (0, $.A)("book-XSt5zY", s && "selected-oQkgAw"),
                      children: [
                        (0, i.jsx)("span", {
                          "aria-hidden": "true",
                          className: "shrink-0",
                          children: a
                            ? (0, i.jsx)(el.R, { src: a, alt: "", className: "logo-sgYJjk", fallback: l })
                            : l,
                        }),
                        (0, i.jsxs)("span", {
                          className: "copy-uJqpn2",
                          children: [
                            (0, i.jsx)("strong", { id: o, children: e.name }),
                            (0, i.jsx)("small", { id: o + "-description", children: (0, i.jsx)(ec, { provider: n }) }),
                          ],
                        }),
                        (0, i.jsx)("input", {
                          type: "radio",
                          name: V,
                          checked: s,
                          "aria-labelledby": o,
                          "aria-describedby": o + "-description",
                          onClick: () => {
                            I({ event: "click", action: "select_book", ...eo, provider: n })
                          },
                          onChange: () => E(e.id),
                        }),
                      ],
                    },
                    e.id,
                  )
                })),
            (_[15] = S),
            (_[16] = G),
            (_[17] = j),
            (_[18] = V),
            (_[19] = E),
            (_[20] = I),
            (_[21] = w),
            (_[22] = c))
          : (c = _[22]),
        _[23] !== P || _[24] !== c
          ? ((u = (0, i.jsxs)("fieldset", { disabled: P, className: "books-NX7sK7", children: [r, c] })),
            (_[23] = P),
            (_[24] = c),
            (_[25] = u))
          : (u = _[25]),
        _[26] !== F || _[27] !== z || _[28] !== M || _[29] !== I || _[30] !== n?.name
          ? ((p = () => {
              var e
              ;(I({ event: "click", action: "chat_about_this", ...F }),
                M(
                  ((e = n?.name),
                  z.formatMessage(
                    {
                      id: "plugins.accountingSetup.verifyBooksDraft",
                      defaultMessage:
                        "I want to work with invoices. What options do I have for connecting {hasApp, select, yes {{app}} other {my books}} here? Walk me through the next step and how to check that it worked.",
                    },
                    { hasApp: e ? "yes" : "no", app: e },
                  )),
                  F,
                ))
            }),
            (_[26] = F),
            (_[27] = z),
            (_[28] = M),
            (_[29] = I),
            (_[30] = n?.name),
            (_[31] = p))
          : (p = _[31]),
        _[32] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, i.jsx)(L.VhP, {})),
            (h = (0, i.jsx)(R.A, { id: "plugins.accountingSetup.chat", defaultMessage: "Chat about this" })),
            (_[32] = m),
            (_[33] = h))
          : ((m = _[32]), (h = _[33])),
        _[34] !== P || _[35] !== p
          ? ((g = (0, i.jsxs)(D.$, {
              color: "outlineGhost",
              radius: "full",
              size: "dialogAction",
              className: "gap-1.5 whitespace-normal",
              disabled: P,
              onClick: p,
              children: [m, h],
            })),
            (_[34] = P),
            (_[35] = p),
            (_[36] = g))
          : (g = _[36]))
      let W = !t
      return (
        _[37] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, i.jsx)(R.A, { id: "plugins.accountingSetup.booksContinue", defaultMessage: "Continue" })),
            (_[37] = f))
          : (f = _[37]),
        _[38] !== W
          ? ((x = (0, i.jsx)(D.$, {
              color: "chatgptPrimary",
              radius: "full",
              size: "entityAction",
              className: "whitespace-normal",
              type: "submit",
              disabled: W,
              children: f,
            })),
            (_[38] = W),
            (_[39] = x))
          : (x = _[39]),
        _[40] !== P || _[41] !== O || _[42] !== U || _[43] !== I
          ? ((b =
              O &&
              (0, i.jsx)(D.$, {
                unstyled: !0,
                className: "py-1 text-sm text-secondary hover:underline",
                disabled: P,
                onClick: () => {
                  ;(I({ event: "click", screen: "books", action: "remind_later" }), U())
                },
                children: (0, i.jsx)(R.A, {
                  id: "plugins.accountingSetup.remindLater",
                  defaultMessage: "Remind me later",
                }),
              })),
            (_[40] = P),
            (_[41] = O),
            (_[42] = U),
            (_[43] = I),
            (_[44] = b))
          : (b = _[44]),
        _[45] !== x || _[46] !== b
          ? ((y = (0, i.jsxs)("div", { className: "ms-auto flex flex-col items-center gap-2", children: [x, b] })),
            (_[45] = x),
            (_[46] = b),
            (_[47] = y))
          : (y = _[47]),
        _[48] !== y || _[49] !== g
          ? ((k = (0, i.jsxs)("div", { className: "bookActions-NBYpo3", children: [g, y] })),
            (_[48] = y),
            (_[49] = g),
            (_[50] = k))
          : (k = _[50]),
        _[51] !== H || _[52] !== k || _[53] !== s || _[54] !== u
          ? ((v = (0, i.jsxs)(ee, { onSubmit: s, children: [u, H, k] })),
            (_[51] = H),
            (_[52] = k),
            (_[53] = s),
            (_[54] = u),
            (_[55] = v))
          : (v = _[55]),
        v
      )
    }
    function ec(e) {
      let t,
        n = (0, a.c)(4),
        { provider: l } = e
      if ("quickbooks" === l) {
        let e
        return (
          n[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(R.A, {
                id: "plugins.accountingSetup.booksQuickBooks",
                defaultMessage: "Invoices, payments, and balances",
              })),
              (n[0] = e))
            : (e = n[0]),
          e
        )
      }
      if ("netsuite" === l) {
        let e
        return (
          n[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(R.A, {
                id: "plugins.accountingSetup.booksNetSuite",
                defaultMessage: "Transactions and account balances",
              })),
              (n[1] = e))
            : (e = n[1]),
          e
        )
      }
      if ("xero" === l) {
        let e
        return (
          n[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(R.A, {
                id: "plugins.accountingSetup.booksXero",
                defaultMessage: "Bank transactions and invoices",
              })),
              (n[2] = e))
            : (e = n[2]),
          e
        )
      }
      return (
        n[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, i.jsx)(R.A, {
              id: "plugins.accountingSetup.booksOther",
              defaultMessage: "Review what this app can share before connecting",
            })),
            (n[3] = t))
          : (t = n[3]),
        t
      )
    }
    let eu = { color: "mediaSolid", size: "icon", uniform: !0, radius: "full", className: "size-8.5" }
    function ed(e) {
      let t,
        n,
        l,
        s,
        r,
        c,
        u,
        d,
        p,
        m,
        h,
        g,
        f,
        x = (0, a.c)(56),
        {
          books: b,
          connectedBook: y,
          showTasks: k,
          onSkipBooks: v,
          onBack: _,
          onClose: S,
          onConnect: j,
          onDraft: w,
          report: E,
          suspended: P,
          onPresented: I,
          busy: C,
          loading: M,
          error: A,
          onRetry: U,
          canRemindLater: H,
        } = e,
        $ = void 0 !== P && P,
        z = void 0 !== C && C,
        G = void 0 !== M && M,
        F = void 0 !== A && A,
        W = void 0 !== H && H,
        q = (0, N.A)(),
        T = (0, B.Y)(),
        Z = k ? "tasks" : "books",
        [X, K] = (0, o.useState)(),
        [Y, Q] = (0, o.useState)(V["0"]),
        J = (0, o.useRef)("close"),
        ee = (0, o.useRef)(null)
      if (
        (x[0] !== I || x[1] !== E || x[2] !== Z || x[3] !== $
          ? ((t = () => {
              if ($) {
                ee.current = null
                return
              }
              if (ee.current === Z) return
              ee.current = null
              let e = () => {
                "hidden" !== document.visibilityState &&
                  ee.current !== Z &&
                  ((ee.current = Z), I?.(), E({ event: "view", screen: Z }))
              }
              return "hidden" !== document.visibilityState
                ? void e()
                : (document.addEventListener("visibilitychange", e),
                  () => document.removeEventListener("visibilitychange", e))
            }),
            (n = [Z, E, $, I]),
            (x[0] = I),
            (x[1] = E),
            (x[2] = Z),
            (x[3] = $),
            (x[4] = t),
            (x[5] = n))
          : ((t = x[4]), (n = x[5])),
        (0, o.useEffect)(t, n),
        $)
      )
        return null
      x[6] !== z || x[7] !== F || x[8] !== U || x[9] !== E || x[10] !== Z
        ? ((l =
            F &&
            (0, i.jsxs)("div", {
              role: "alert",
              className: "mb-3 flex items-center justify-between gap-3 text-sm",
              children: [
                "occupied" === F
                  ? (0, i.jsx)(R.A, {
                      id: "plugins.accountingSetup.existingDraft",
                      defaultMessage: "You already have a draft. Finish or save it, then come back to start a new one.",
                    })
                  : (0, i.jsx)(R.A, {
                      id: "plugins.accountingSetup.actionError",
                      defaultMessage: "Something went wrong. Please try again.",
                    }),
                !0 === F &&
                  U &&
                  (0, i.jsx)(D.$, {
                    color: "secondary",
                    disabled: z,
                    onClick: () => {
                      ;(E({ event: "click", screen: Z, action: "retry" }), U())
                    },
                    children: (0, i.jsx)(R.A, { id: "plugins.accountingSetup.retry", defaultMessage: "Try again" }),
                  }),
              ],
            })),
          (x[6] = z),
          (x[7] = F),
          (x[8] = U),
          (x[9] = E),
          (x[10] = Z),
          (x[11] = l))
        : (l = x[11])
      let et = l
      x[12] !== z || x[13] !== et || x[14] !== S || x[15] !== w || x[16] !== E
        ? ((s = { report: E, onDraft: w, onClose: S, busy: z, feedback: et }),
          (x[12] = z),
          (x[13] = et),
          (x[14] = S),
          (x[15] = w),
          (x[16] = E),
          (x[17] = s))
        : (s = x[17])
      let en = s,
        ei = T ? "opaque" : "beacon"
      ;(x[18] === Symbol.for("react.memo_cache_sentinel")
        ? ((r = {
            style: { height: "min(684px, 92dvh, calc((100dvh - 2rem) / var(--codex-window-zoom, 1)))" },
            onEscapeKeyDown: () => {
              J.current = "escape"
            },
            onPointerDownOutside: (e) => {
              e.target instanceof Element && e.target.closest("[data-sonner-toast]")
                ? e.preventDefault()
                : (J.current = "backdrop")
            },
          }),
          (x[18] = r))
        : (r = x[18]),
        x[19] !== S || x[20] !== E || x[21] !== Z
          ? ((c = (e) => {
              e || (E({ event: "click", screen: Z, action: J.current }), S())
            }),
            (x[19] = S),
            (x[20] = E),
            (x[21] = Z),
            (x[22] = c))
          : (c = x[22]),
        x[23] !== X ||
        x[24] !== b ||
        x[25] !== W ||
        x[26] !== en ||
        x[27] !== y ||
        x[28] !== G ||
        x[29] !== j ||
        x[30] !== v ||
        x[31] !== k ||
        x[32] !== Y
          ? ((u = k
              ? (0, i.jsx)(ea, { ...en, selected: Y, setSelected: Q, connectedBook: y })
              : (0, i.jsx)(er, {
                  ...en,
                  books: b,
                  loading: G,
                  selectedBook: X,
                  onSelect: K,
                  onConnect: j,
                  onSkipBooks: v,
                  canRemindLater: W,
                })),
            (x[23] = X),
            (x[24] = b),
            (x[25] = W),
            (x[26] = en),
            (x[27] = y),
            (x[28] = G),
            (x[29] = j),
            (x[30] = v),
            (x[31] = k),
            (x[32] = Y),
            (x[33] = u))
          : (u = x[33]),
        x[34] !== z || x[35] !== y || x[36] !== q || x[37] !== _ || x[38] !== E || x[39] !== Z || x[40] !== k
          ? ((d =
              k &&
              null == y &&
              _ &&
              (0, i.jsx)("div", {
                className: "absolute start-3 top-3",
                children: (0, i.jsx)(D.$, {
                  ...eu,
                  disabled: z,
                  "aria-label": q.formatMessage({ id: "plugins.accountingSetup.back", defaultMessage: "Back" }),
                  onClick: () => {
                    ;(E({ event: "click", screen: Z, action: "back" }), _())
                  },
                  children: (0, i.jsx)(L.mSV, { className: "rtl:rotate-180" }),
                }),
              })),
            (x[34] = z),
            (x[35] = y),
            (x[36] = q),
            (x[37] = _),
            (x[38] = E),
            (x[39] = Z),
            (x[40] = k),
            (x[41] = d))
          : (d = x[41]))
      let el = k ? "absolute end-3 top-3" : "absolute end-3 top-[7px]"
      return (
        x[42] !== q
          ? ((p = q.formatMessage({ id: "plugins.accountingSetup.close", defaultMessage: "Close dialog" })),
            (x[42] = q),
            (x[43] = p))
          : (p = x[43]),
        x[44] === Symbol.for("react.memo_cache_sentinel") ? ((m = (0, i.jsx)(L.pgK, {})), (x[44] = m)) : (m = x[44]),
        x[45] !== p
          ? ((h = (0, i.jsx)(O.HM, {
              asChild: !0,
              children: (0, i.jsx)(D.$, { ...eu, "aria-label": p, children: m }),
            })),
            (x[45] = p),
            (x[46] = h))
          : (h = x[46]),
        x[47] !== el || x[48] !== h
          ? ((g = (0, i.jsx)("div", { className: el, children: h })), (x[47] = el), (x[48] = h), (x[49] = g))
          : (g = x[49]),
        x[50] !== ei || x[51] !== c || x[52] !== u || x[53] !== d || x[54] !== g
          ? ((f = (0, i.jsxs)(O.lG, {
              open: !0,
              size: "setup",
              variant: ei,
              widthHint: 500,
              showDialogClose: !1,
              contentProps: r,
              onOpenChange: c,
              children: [u, d, g],
            })),
            (x[50] = ei),
            (x[51] = c),
            (x[52] = u),
            (x[53] = d),
            (x[54] = g),
            (x[55] = f))
          : (f = x[55]),
        f
      )
    }
    function ep(e) {
      let t,
        n,
        u,
        p,
        N,
        R,
        D,
        O,
        L,
        B,
        U,
        H,
        V,
        $ = (0, a.c)(56),
        { source: z, owner: G, installedAt: F, onPresented: W, onClose: q } = e,
        T = (0, l.gh)(r.u),
        Z = (0, s.L7)((0, l.yv)(I.YN)),
        X = (0, s.L7)((0, l.yv)(I.Mx)),
        K = (0, s.L7)((0, l.yv)(M.Df)),
        Y = (0, s.L7)((0, l.yv)(A.accountingBooks$)),
        [Q, J] = (0, o.useState)(Y)
      Y.isLoading || Y === Q || J(Y)
      let ee = Y.isLoading && !Q.isLoading && null == Q.error,
        { books: et, connectedBook: en, isLoading: ei, error: ea } = ee ? Q : Y,
        el = (0, o.useRef)(null),
        [es, eo] = (0, o.useState)(!1),
        [er, ec] = (0, o.useState)(!1)
      $[0] !== F || $[1] !== G || $[2] !== Z
        ? ((t = (0, I.YM)(Z, G, F)), ($[0] = F), ($[1] = G), ($[2] = Z), ($[3] = t))
        : (t = $[3])
      let eu = t
      if (
        ($[4] !== eu || $[5] !== q
          ? ((n = () => {
              eu || q()
            }),
            (u = [eu, q]),
            ($[4] = eu),
            ($[5] = q),
            ($[6] = n),
            ($[7] = u))
          : ((n = $[6]), (u = $[7])),
        (0, o.useEffect)(n, u),
        $[8] !== eu || $[9] !== Y.connectedBook || $[10] !== T || $[11] !== z
          ? ((p = () => {
              let e = Y.connectedBook
              eu &&
                null != e &&
                el.current === e.id &&
                ((el.current = null),
                (0, c.p)(T, {
                  source: z,
                  screen: "books",
                  event: "outcome",
                  action: "connect",
                  provider: d(e.name),
                  result: "success",
                }))
            }),
            (N = [eu, Y.connectedBook, T, z]),
            ($[8] = eu),
            ($[9] = Y.connectedBook),
            ($[10] = T),
            ($[11] = z),
            ($[12] = p),
            ($[13] = N))
          : ((p = $[12]), (N = $[13])),
        (0, o.useEffect)(p, N),
        !eu)
      )
        return null
      $[14] !== F || $[15] !== G || $[16] !== T
        ? ((R = () => (0, I.YM)(T.get(I.YN), G, F)), ($[14] = F), ($[15] = G), ($[16] = T), ($[17] = R))
        : (R = $[17])
      let ep = R
      $[18] !== T || $[19] !== z
        ? ((D = (e) => (0, c.p)(T, { source: z, ...e })), ($[18] = T), ($[19] = z), ($[20] = D))
        : (D = $[20])
      let em = D,
        eh = null == en && (ei || null != ea || et.length > 0),
        eg = es || !eh,
        ef = "install" === z && K && !eg && !ei && null == ea && et.length > 0,
        ex = !eg && ei,
        eb = er || (!eg && null != ea)
      return (
        $[21] !== ea || $[22] !== T || $[23] !== eg
          ? ((O = eg || null == ea ? void 0 : () => (0, A.retryAccountingBooks)(T)),
            ($[21] = ea),
            ($[22] = T),
            ($[23] = eg),
            ($[24] = O))
          : (O = $[24]),
        $[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((L = () => {
              ;(ec(!1), eo(!0))
            }),
            ($[25] = L))
          : (L = $[25]),
        $[26] !== eh || $[27] !== es
          ? ((B =
              es && eh
                ? () => {
                    ;(ec(!1), eo(!1))
                  }
                : void 0),
            ($[26] = eh),
            ($[27] = es),
            ($[28] = B))
          : (B = $[28]),
        $[29] !== ep || $[30] !== em || $[31] !== T
          ? ((U = (e, t) => {
              if (!ep()) return
              ;(ec(!1), (el.current = e))
              let n = (e) => {
                ep() &&
                  (em({ ...t, event: "outcome", action: "installer", result: e }),
                  "blocked" === e && ((el.current = null), ec(!0)))
              }
              try {
                ;(0, A.connectAccountingBook)(T, e, {
                  onSuccess: () => n("success"),
                  onCancel: () => n("cancelled"),
                  onError: () => n("failure"),
                }) || n("blocked")
              } catch {
                n("blocked")
              }
            }),
            ($[29] = ep),
            ($[30] = em),
            ($[31] = T),
            ($[32] = U))
          : (U = $[32]),
        $[33] !== ep || $[34] !== F || $[35] !== q || $[36] !== G || $[37] !== em || $[38] !== T
          ? ((H = (e, t) => {
              if (!ep()) return
              let n = (function (e, t, n, i) {
                let a = e.get(I.An)
                if (
                  !(0, P.jX)(e.get(P.Vm), t) ||
                  a?.plugin.installedAt !== n ||
                  "allowed" !== e.get(h.lN).status ||
                  (0, y.M1)(i)
                )
                  return "blocked"
                if (
                  (function (e) {
                    let t = (0, v.w9)({ entrypoint: "home" }),
                      n = e.get(w.RH, t)
                    if ((0, x.lD)(e, t) || null != (0, k.kk)(e, n)) return !0
                    for (let a of C(e, w.l7))
                      if (a.value.clientThreadId === n) {
                        for (let e of C(a, j.GD))
                          if ("home" === e.value.routeKind)
                            for (let n of C(e, S.PR)) {
                              var i
                              if (
                                (0, S.eL)(n.value) === t &&
                                ((i = n),
                                (0, x.rD)(i) ||
                                  i.get(b.v_) ||
                                  i.get(x.$F) ||
                                  i.get(x.Fq) ||
                                  null != i.get(f.g0) ||
                                  i.get(g.Tc, i.get(g.homeConversationId$)))
                              )
                                return !0
                            }
                      }
                    return !1
                  })(e)
                )
                  return "occupied"
                let l = !1
                try {
                  ;(0, _.startNewConversation)(e, {
                    ...(0, E.D3)({ plugin: a, pluginDisplayName: (0, m.V)(a), defaultPrompt: i }),
                    freshDraft: !0,
                    preferWorkMode: !0,
                    selectChat: !0,
                    cloudEnvironmentSelection: "preserve",
                    prefillPromptOnlyIfEmpty: !0,
                    onFreshChatDraftCreated: () => {
                      l = !0
                    },
                  })
                } catch {
                  return "failure"
                }
                return l ? "success" : "blocked"
              })(T, G, F, e)
              ;(em({ ...t, event: "outcome", action: "draft", result: "occupied" === n ? "blocked" : n }),
                "success" === n ? q() : ec("occupied" !== n || "occupied"))
            }),
            ($[33] = ep),
            ($[34] = F),
            ($[35] = q),
            ($[36] = G),
            ($[37] = em),
            ($[38] = T),
            ($[39] = H))
          : (H = $[39]),
        $[40] !== et ||
        $[41] !== en ||
        $[42] !== X ||
        $[43] !== q ||
        $[44] !== W ||
        $[45] !== ee ||
        $[46] !== em ||
        $[47] !== eg ||
        $[48] !== eb ||
        $[49] !== O ||
        $[50] !== B ||
        $[51] !== U ||
        $[52] !== H ||
        $[53] !== ef ||
        $[54] !== ex
          ? ((V = (0, i.jsx)(ed, {
              canRemindLater: ef,
              books: et,
              connectedBook: en,
              busy: ee,
              suspended: X,
              onPresented: W,
              showTasks: eg,
              loading: ex,
              error: eb,
              onRetry: O,
              onClose: q,
              onSkipBooks: L,
              onBack: B,
              report: em,
              onConnect: U,
              onDraft: H,
            })),
            ($[40] = et),
            ($[41] = en),
            ($[42] = X),
            ($[43] = q),
            ($[44] = W),
            ($[45] = ee),
            ($[46] = em),
            ($[47] = eg),
            ($[48] = eb),
            ($[49] = O),
            ($[50] = B),
            ($[51] = U),
            ($[52] = H),
            ($[53] = ef),
            ($[54] = ex),
            ($[55] = V))
          : (V = $[55]),
        V
      )
    }
  },
  PkIZ(e, t, n) {
    n.d(t, {}, { W: "accounting_books_available", Z: "accounting_setup_work_home_takeover" })
  },
  IGIE(e, t, n) {
    var i = n("RqCy"),
      a = n("auml"),
      l = n("sb2P"),
      s = n("nlNF"),
      o = n("OWtl"),
      r = n("Nwp9"),
      c = n("pyOZ"),
      u = n("rvFo"),
      d = n("wLje"),
      p = n("PkIZ"),
      m = n("plSN"),
      h = n("zyWd"),
      g = n("ZrPI")
    let f = (0, r.m3)("accounting-books-dismissed-by-membership", {}),
      x = (0, i.Ee)(o.u, (e, { get: t }) =>
        e.derived$(null, () => {
          let e = t(h.Vm)
          return null != e && t(d.kI) && "host" === t(c.gS) && !t(f)[e.key]
        }),
      ),
      b = (0, i.Es)(
        o.u,
        (e) => {
          let t = e.signal$(null, a.t.isOnline(), {
            watched: () => (t.set(a.t.isOnline()), a.t.subscribe((e) => t.set(e))),
          })
          return t
        },
        { refreshOnRead: !0 },
      ),
      y = (0, i.Ee)(o.u, (e, { get: t }) => e.derived$(null, () => (t(s.Jw), Date.now()))),
      k = (0, i.RD)(o.u, () => ({
        queryKey: ["accounting-home-books-reader"],
        queryFn: () => n.e(501191).then(() => n("kFtG")),
        staleTime: u.D.INFINITE,
        gcTime: 1 / 0,
        retry: !1,
        retryOnMount: !0,
      })),
      v = (0, i.Ee)(o.u, (e, { get: t }) =>
        e.derived$(null, () => {
          let e = t(h.Vm)
          if (null == e || !t(d.Ee) || !t(b)) return "unavailable"
          let n = t(y),
            i = t(g.An)?.plugin.installedAt
          if (null == i || n / 1e3 - i < 172800 || t(g.Mx)) return "unavailable"
          let a = t(c.gS)
          if (null == a) return "checking"
          if ("host" !== a || t(f)[e.key]) return "unavailable"
          let l = t(k)
          if (null == l.data) return l.isPending ? "checking" : "unavailable"
          let { books: s, connectedBook: o, isLoading: r, error: u } = t(l.data.accountingBooks$)
          return null != o || null != u ? "unavailable" : r ? "checking" : s.length > 0 ? "eligible" : "unavailable"
        }),
      ),
      _ = (0, i.Es)(o.u, (e) => e.signal$(null, null)),
      S = (0, i.Es)(o.u, (e) => e.signal$(null, null)),
      j = (0, i.Q8)(
        o.u,
        (e, { accountId: t, visitKey: n }, { get: i }) =>
          e.derived$(null, () => {
            if (null != t && t !== i(h.Vm)?.accountId) return "unavailable"
            if (null != n && i(l.eE, n)) return (i(g.An), "unavailable")
            let e = i(v)
            if ("checking" !== e) return e
            let a = i(S)
            return null != a && a.visit === i(s.Jw) && (0, h.jX)(i(h.Vm), a.owner) ? "eligible" : "checking"
          }),
        { autoDispose: !0 },
      )
    n.d(
      t,
      {},
      {
        Df: x,
        I3: function (e) {
          let t = e.get(h.Vm)
          if (null == t || (0, h.jX)(e.get(_), t)) return
          e.set(_, t)
          let n = () => e.set(_, (e) => (e === t ? null : e)),
            i = window.setTimeout(n, 3e4)
          e.when(
            ({ get: e }) => e(_) !== t || !(0, h.jX)(e(h.Vm), t) || "host" !== e(c.gS) || "checking" !== e(v),
          ).finally(() => {
            ;(window.clearTimeout(i), n())
          })
        },
        WU: j,
        dZ: async function (e, t, n) {
          let i = { owner: t, visit: e.get(s.Jw) }
          if ("eligible" !== e.get(v)) return !1
          e.set(S, i)
          try {
            return (
              e.get(k).data?.refreshStaleAccountingBooks(e),
              await (0, m.D)(e, "home", t, n, ({ get: e }) =>
                e(S) === i && e(s.Jw) === i.visit && (0, h.jX)(e(h.Vm), t) ? e(v) : "unavailable",
              )
            )
          } finally {
            e.set(S, (e) => (e === i ? null : e))
          }
        },
        j_: function (e, t) {
          e.set(f, (e) => ({ ...e, [t.key]: !0 }))
        },
        xo: function (e, t) {
          return "eligible" === e ? { ...t, client_capabilities: [...(t?.client_capabilities ?? []), p.W] } : t
        },
      },
    )
  },
  kFtG(e, t, n) {
    n.r(t)
    var i = n("RqCy"),
      a = n("SZCv"),
      l = n.n(a),
      s = n("nuXe"),
      o = n.n(s),
      r = n("i5ac"),
      c = n.n(r),
      u = n("meUz"),
      d = n("Haiv"),
      p = n("ASxG"),
      m = n("hOO0"),
      h = n("pDRe"),
      g = n("uc7r"),
      f = n("OiCI"),
      x = n("SPnB"),
      b = n("OWtl"),
      y = n("JYRT"),
      k = n("OMIV"),
      v = n("SaEY"),
      _ = n("loz7"),
      S = n("H0Gm"),
      j = n("Yewb"),
      w = n("jEyg"),
      E = n("R4kT"),
      P = n("WzdM"),
      I = n("Y6Vd"),
      C = n("NnK8"),
      M = n("EEop"),
      A = n("Epxj"),
      N = n("F6Qh"),
      R = n("zyWd")
    let D = { books: [], isLoading: !1, error: null },
      O = A.h4,
      L = p.Ikc({ books: p.YOg(p.L5J()) }),
      B = (0, i.vU)(b.u, h.ps),
      U = (0, i.Ee)(b.u, (e, { get: t }) =>
        e.derived$(null, () =>
          (function (e) {
            let t = e(R.Vm),
              n = e(x.PO).authenticatedUserId
            if (!t || !n || e(f.tT) !== t.accountId) return { state: D }
            let i = e(k.M9)
            if (e(k.RS) || !i) return { state: { ...D, isLoading: !0 } }
            let a = L.safeParse(e(y.X, N.fI)?.value)
            if (!a.success || !(0, R.s7)(e, i)) return { state: D }
            let l = o()(
              a.data.books.filter((e) => "string" == typeof e && (0, u.Uap)(e)).map((e) => e.replace(/^plugins~/, "")),
            ).slice(0, 50)
            if (!l.length) return { state: D }
            let s = t.accountId,
              r = e(I.mB, {
                identity: { accountId: s, userId: n },
                ids: l,
                productContext: V(),
                surface: "plugin_details",
              }),
              p = e(A.qF, { accountId: s, hostId: O, roots: void 0 })
            if (!z(r)) return G(r)
            if (!z(p)) return G(p)
            let h = new Map(p.data.map((e) => [e.plugin.remotePluginId, e])),
              b = new Set(),
              v = []
            for (let t of l) {
              var _
              let n = (0, M.Zb)(r.data, t),
                i = h.get(t),
                a = i ?? n?.listing
              if (
                !a ||
                [(_ = n?.listing ?? a).plugin.name, (0, d.V)(_)].some((e) => /^bill(?:[. -]?com)?$/i.test(e.trim()))
              )
                continue
              let l = n?.listing.appIds?.length ? n.listing : a,
                o = (0, w.HD)({ appIds: c()(l.appIds ?? [], m.$), canonicalAppId: l.canonicalAppId })
              if (!o || (b.add(o), !n || !$(n.listing, s) || (i && !$(i, s)))) continue
              let u = (function (e, t, { listing: n, apps: i }, a, l) {
                let s = e(C.I),
                  o = a.plugin.id
                if (o !== n.plugin.id || s.has(t) || s.has(o) || (0, j.uy)(e(S.wJ), { hostId: O, pluginId: o }))
                  return null
                let r = (0, m.$)(l)
                return e(C.X).has(r) || !a.appIds?.some((e) => (0, m.$)(e) === r)
                  ? null
                  : (i.find((e) => (0, m.$)(e.id) === r) ?? null)
              })(e, t, n, a, o)
              if (u) {
                let { listing: e } = n,
                  i = (0, d.V)(e).trim() || e.plugin.name
                v.push({
                  plugin: a,
                  app: u.name === u.id ? { ...u, name: i } : u,
                  provider: { id: t, name: i, iconUrl: e.logoPath ?? e.composerIconPath, iconDarkUrl: e.logoDarkPath },
                })
              }
            }
            return v.length
              ? (function (e, t, n, i, a) {
                  let l = { accountId: t, userId: n, productSku: P.rf[V()] },
                    s = { ...l, appIds: i, accountOwnerId: null, enabled: !0 },
                    o = e(B, s),
                    r = (e) => {
                      ;(e.queryClient.invalidateQueries({ queryKey: (0, g.Ob)(l), refetchType: "none" }),
                        e.queryClient.invalidateQueries({ queryKey: e.query.getOptions(B, s).queryKey, exact: !0 }))
                    }
                  if (!z(o)) return G(o)
                  let c = o.data.some((e) => e.connected),
                    u = new Map(o.data.map((e) => [(0, m.$)(e.id), e])),
                    d = []
                  for (let e of a) {
                    let t = u.get((0, m.$)(e.app.id))
                    if (t?.available && "ENABLED" === t.status && null == t.disabled_reason) {
                      if (t.connected && t.ready) return { state: { ...D, connectedBook: e.provider }, refresh: r }
                      !c && !1 === t.connected && t.can_install && d.push(e)
                    }
                  }
                  let p = d.map(({ provider: e }) => e)
                  return { state: { ...D, books: p }, choices: d, recheck: o.refetch, refresh: r }
                })(e, s, n, [...b].sort(), v)
              : { state: D }
          })(t),
        ),
      ),
      H = (0, i.Ee)(b.u, (e, { get: t }) => e.derived$(null, () => t(U).state, { equals: l() }))
    function V() {
      return "codex"
    }
    function $(e, t) {
      let n = e.ownership,
        i = e.plugin
      return (
        "AVAILABLE" === i.availability &&
        ((n?.scope === "GLOBAL" && "PRIVATE" !== e.discoverability) ||
          (n?.scope === "WORKSPACE" && n.workspaceId === t)) &&
        !e.isTemplate &&
        !(0, E.b)(O, e.requiresLocalExecutor) &&
        null == (0, v.jX)(i) &&
        "NOT_AVAILABLE" !== i.installPolicy &&
        null == i.disabledReason &&
        (!i.installed || i.enabled)
      )
    }
    function z(e) {
      return e.isSuccess && !e.isPlaceholderData && "idle" === e.fetchStatus
    }
    function G(e) {
      return {
        state: { ...D, isLoading: null == e.error || e.isFetching, error: e.error },
        refresh: () => {
          e.refetch()
        },
      }
    }
    n.d(
      t,
      {},
      {
        accountingBooks$: H,
        connectAccountingBook: function (
          e,
          t,
          { onSuccess: n, onCancel: i, onError: a, installAttemptId: l = crypto.randomUUID() } = {},
        ) {
          let s = e.get(R.Vm),
            { choices: o, refresh: r } = e.get(U),
            c = o?.find(({ provider: e }) => e.id === t)
          if (!s || !c || "closed" !== e.get(_.Tx).kind) return !1
          let { plugin: u, app: d } = c,
            p = u.plugin.installed,
            m = (t) => {
              ;(0, R.jX)(e.get(R.Vm), s) && (r?.(e), t?.())
            },
            h = (0, j.installPlugin)(
              e,
              u,
              {
                hostId: O,
                installAttemptId: l,
                productContext: V(),
                requestedConnectorId: d.id,
                requiresAppSetup: !0,
                suppressSuccessToast: !0,
                onSuccess: () => m(n),
                onCancel: () => m(i),
                onError: (e) => m(() => a?.(e)),
              },
              p ? "details" : "install",
            )
          return h && p
            ? (0, _.WM)(e, {
                hostId: O,
                plugin: u,
                apps: [d],
                browserExtensions: [],
                connectingAppId: d.id,
                installedInThisFlow: !1,
              })
            : h
        },
        refreshStaleAccountingBooks: function (e) {
          e.get(U).recheck?.({ cancelRefetch: !1 })
        },
        retryAccountingBooks: function (e) {
          e.get(U).refresh?.(e)
        },
      },
    )
  },
  SaEY(e, t, n) {
    var i = n("niyd"),
      a = n("Qj3r"),
      l = n("aIId"),
      s = n("fo2r"),
      o = n("oo2L"),
      r = n("S7fj"),
      c = n("hOO0"),
      u = n("BQbE"),
      d = n("pDRe"),
      p = n("OiCI"),
      m = n("SPnB"),
      h = n("EEop"),
      g = n("sFqu"),
      f = n("WzdM")
    let x = "DISABLED_BY_ADMIN"
    function b(e) {
      return e?.availability === "DISABLED_BY_ADMIN"
    }
    function y(e) {
      return b(e)
        ? "disabled-by-admin"
        : e?.installPolicy !== "NOT_AVAILABLE" || e.installed
          ? null
          : "installation-unavailable"
    }
    function k(e) {
      return null != e.error
    }
    function v(e) {
      return e.isPending
    }
    function _(e) {
      return e.length > 0
    }
    function S(e) {
      return e.id
    }
    n.d(
      t,
      {},
      {
        Ei: b,
        Ov: function (e) {
          var t, n, b, j
          let w,
            E,
            P,
            I,
            C,
            M = (0, i.c)(17),
            {
              enabled: A,
              hostId: N,
              pluginApps: R,
              pluginSummary: D,
              marketplacePath: O,
              pluginName: L,
              remoteMarketplaceName: B,
              productContext: U,
              appConnectOptions: H,
            } = e,
            V = void 0 === A || A
          M[0] !== N ? ((E = (0, r.N)(N)), (M[0] = N), (M[1] = E)) : (E = M[1])
          let $ = E,
            z = (0, s.Ul)(p.vh),
            G = (0, s.Ul)(m.chatGptAuthenticatedUserId$),
            F = V && null == R && (null != O || null != B) && null != L,
            W = O ?? null,
            q = L ?? null,
            T = B ?? null
          M[2] !== N || M[3] !== U || M[4] !== F || M[5] !== W || M[6] !== q || M[7] !== T
            ? ((P = {
                hostId: N,
                productContext: U,
                marketplacePath: W,
                pluginName: q,
                remoteMarketplaceName: T,
                enabled: F,
              }),
              (M[2] = N),
              (M[3] = U),
              (M[4] = F),
              (M[5] = W),
              (M[6] = q),
              (M[7] = T),
              (M[8] = P))
            : (P = M[8])
          let { isLoading: Z, plugin: X } = (0, h.MI)(P)
          M[9] !== V || M[10] !== X?.apps || M[11] !== R
            ? ((I = V ? (R ?? X?.apps ?? []) : []), (M[9] = V), (M[10] = X?.apps), (M[11] = R), (M[12] = I))
            : (I = M[12])
          let K = I,
            Y = D ?? X?.summary,
            Q = Y?.source.type === "remote",
            J = Array.from(new Set(K.map(S).filter(_))),
            {
              data: ee,
              isLoading: et,
              error: en,
            } = (0, u.KA)({ appIds: J, enabled: !$ && null == U && J.length > 0, hostId: N }),
            {
              data: ei,
              isPending: ea,
              error: el,
            } = (0, a.I)(
              (0, d.ps)({
                userId: G,
                accountId: z,
                appIds: J,
                productSku: null == U ? void 0 : f.rf[U],
                enabled: $ && V,
              }),
            ),
            es = (0, l.E)({
              queries: ($ ? [] : J).map((e) =>
                (0, o.rJ)(e, { productSku: (0, g.W)(e, { productContext: U, appConnectOptions: H }).productSku }),
              ),
            }),
            eo = (F && Z) || ($ ? J.length > 0 && ea : null == U && et) || es.some(v),
            er = {},
            ec = []
          for (let [e, i] of J.entries()) {
            let a
            if ($)
              a = (function (e, t) {
                if (null == t) return null
                let n = t.find((t) => (0, c.$)(t.id) === (0, c.$)(e))
                return n?.status === x || n?.disabled_reason === "disabled_by_admin"
                  ? "disabled-by-admin"
                  : null != n && n.available && (n.installed || n.can_install)
                    ? null
                    : "connector-unavailable"
              })(i, ei)
            else {
              let l = null == U && !et && null == en && !ee?.some((e) => e.id === i)
              ;((t = es[e]),
                (n = l),
                (a =
                  t?.data?.status === x
                    ? "disabled-by-admin"
                    : n || (null != t && !t.isPending && null == t.error && null == t.data)
                      ? "connector-unavailable"
                      : null))
            }
            ;((er[i] = a), ec.push(a))
          }
          return (
            M[13] !== en || M[14] !== es || M[15] !== el
              ? ((C = null != en || null != el || es.some(k)), (M[13] = en), (M[14] = es), (M[15] = el), (M[16] = C))
              : (C = M[16]),
            {
              blockedReasonsByConnectorId: er,
              hasConnectorAvailabilityError: C,
              isConnectorAvailabilityLoading: eo,
              isLoading: !Q && eo,
              blockedReason:
                ((b = Y),
                (j = ec),
                null != (w = y(b)) || b?.source.type === "remote"
                  ? w
                  : 0 === j.length || j.includes(null)
                    ? null
                    : j.every((e) => "disabled-by-admin" === e)
                      ? "disabled-by-admin"
                      : "connector-unavailable"),
            }
          )
        },
        jX: y,
      },
    )
  },
  jEyg(e, t, n) {
    var i = n("iRMi"),
      a = n("meUz"),
      l = n("ASxG"),
      s = n("hOO0"),
      o = n("YWcr"),
      r = n("xWQV"),
      c = n("k7G6"),
      u = n("CV1W"),
      d = n("G5p6"),
      p = n("ueue")
    let m = l.Ikc({
        navigationStartedAtMs: l.aig().nonnegative().optional(),
        referrer: l.KCZ([
          l.euz(i.CodexPluginPageReferrer.CODEX_PLUGIN_PAGE_REFERRER_UNSPECIFIED),
          l.euz(i.CodexPluginPageReferrer.CODEX_PLUGIN_PAGE_REFERRER_DIRECTORY),
          l.euz(i.CodexPluginPageReferrer.CODEX_PLUGIN_PAGE_REFERRER_CATEGORY),
          l.euz(i.CodexPluginPageReferrer.CODEX_PLUGIN_PAGE_REFERRER_WORKSPACE),
          l.euz(i.CodexPluginPageReferrer.CODEX_PLUGIN_PAGE_REFERRER_PERSONAL),
          l.euz(i.CodexPluginPageReferrer.CODEX_PLUGIN_PAGE_REFERRER_SEARCH),
          l.euz(i.CodexPluginPageReferrer.CODEX_PLUGIN_PAGE_REFERRER_DEEP_LINK),
        ]),
        source: l.KCZ([
          l.euz(i.CodexPluginSource.CODEX_PLUGIN_SOURCE_CURATED),
          l.euz(i.CodexPluginSource.CODEX_PLUGIN_SOURCE_WORKSPACE),
          l.euz(i.CodexPluginSource.CODEX_PLUGIN_SOURCE_PERSONAL),
          l.euz(i.CodexPluginSource.CODEX_PLUGIN_SOURCE_OTHER),
        ]),
      }),
      h = l
        .Ikc({
          openInstallModal: l.euz(!0).optional(),
          pluginDisplayName: l.YjP().trim().min(1).optional(),
          pluginProductEventContext: m.optional(),
          suggestedPluginConnect: l
            .Ikc({ accountId: l.YjP().min(1), userId: l.YjP().min(1), chatgpt: r.nE.optional() })
            .optional(),
        })
        .loose()
    function g(e, t) {
      return (0, c.Ct)({
        breadcrumb: t?.breadcrumb,
        browseSearch: t?.browseSearch,
        hostId: t?.hostId,
        pluginId: e.plugin.id,
        ...(0, p.R9)(e),
      })
    }
    function f(e, t) {
      return "remote" === e.source.type && ("local" === t || t === a.iwv) ? e.remotePluginId : null
    }
    function x(e) {
      if (null == e || "object" != typeof e) return null
      let t = Reflect.get(e, "pluginDetailDeepLinkMode")
      return "share" === t || "view" === t ? t : null
    }
    n.d(
      t,
      {},
      {
        $W: function (e, t) {
          let n = f(e.plugin, t)
          if (null != n) return (0, u.i4)(n)
          let i = g(e, { hostId: t })
          return (0, u.i4)("hosts", t, "plugins", e.plugin.id) + new URL(i, "https://chatgpt.com").search
        },
        CL: g,
        F8: function ({ hasHandledNavigation: e, isInstallBlocked: t, isPluginInstalled: n, shouldOpenInstall: i }) {
          return i && !e && (n || !t)
        },
        HD: function ({ appIds: e, canonicalAppId: t }) {
          return (
            (null == t ? null : e.find((e) => (0, s.$)(e) === (0, s.$)(t))) ?? (1 === e.length ? (e[0] ?? null) : null)
          )
        },
        HF: function (e) {
          let t = h.safeParse(e)
          return t.success && !0 === t.data.openInstallModal
        },
        Nj: function ({
          hostId: e,
          requestedPluginId: t,
          explicitMarketplacePath: n,
          explicitPluginName: i,
          explicitRemoteMarketplaceName: l,
          routeParams: s,
        }) {
          if ((0, d.I)(e))
            return { directMarketplacePath: null, directPluginName: i ?? t, directRemoteMarketplaceName: a.vT_ }
          let o = null != n || null != l
          return {
            directMarketplacePath: o ? (n ?? null) : (s?.marketplacePath ?? null),
            directPluginName: i ?? s?.pluginName ?? null,
            directRemoteMarketplaceName: o ? (l ?? null) : (s?.remoteMarketplaceName ?? null),
          }
        },
        Ql: x,
        Vt: function (e, t) {
          let n = { pluginProductEventContext: e }
          return (null != t && (n.pluginDisplayName = t), n)
        },
        av: function (e) {
          let t = h.safeParse(e)
          return t.success ? (t.data.suggestedPluginConnect ?? null) : null
        },
        d3: function (e) {
          let t = h.safeParse(e)
          return t.success ? (t.data.pluginDisplayName ?? null) : null
        },
        eU: function (e) {
          let t = new URLSearchParams(e)
          return t.has("install") ? { prompt: t.get("prompt")?.replace(/\r\n/g, "\n").trim() || null } : null
        },
        jP: function (e, t) {
          let n = (0, o.e3)(e)
          if (null == n) return null
          let i = t?.remotePluginId != null && (0, a.Uap)(t.remotePluginId) ? t.remotePluginId : null
          return (null == i && (0, a.Uap)(n) && (i = n), t?.requireRemotePluginId && null == i)
            ? null
            : (0, c.Ct)({ hostId: t?.hostId, pluginId: i ?? n })
        },
        qP: f,
        tK: function (e, t) {
          return (0, c.Ct)({ breadcrumb: "settings", hostId: t?.hostId, pluginId: e.plugin.id, ...(0, p.R9)(e) })
        },
        uG: function (e) {
          let t = new URLSearchParams(e),
            n = t.get("marketplacePath")?.trim(),
            i = t.get("remoteMarketplaceName")?.trim(),
            a = t.get("pluginName")?.trim(),
            l = t.get("hostId")?.trim() || null,
            s = !!n || !!i
          return (n && i) || (s && !a) || (!s && a)
            ? null
            : { marketplacePath: n || null, pluginName: a || null, remoteMarketplaceName: i || null, hostId: l }
        },
        vF: function ({ allowUniqueNameFallback: e = !1, plugins: t, requestedPluginId: n }) {
          if ((0, a.Uap)(n)) {
            let e = t.find((e) => {
              var t, i
              return (
                (t = e),
                (i = n),
                "local" === t.plugin.source.type &&
                  t.plugin.shareContext?.remotePluginId != null &&
                  (0, a.P3S)(t.plugin.shareContext.remotePluginId, i)
              )
            })
            if (null != e) return e
          }
          let i =
            t.find((e) => {
              var t, i
              return (
                (t = e),
                (i = n),
                (0, a.Uap)(i)
                  ? "remote" === t.plugin.source.type &&
                    null != t.plugin.remotePluginId &&
                    (0, a.P3S)(t.plugin.remotePluginId, i)
                  : t.plugin.id === i
              )
            }) ?? null
          if (null != i) return i
          if (!e || (0, a.Uap)(n)) return null
          let l = n.lastIndexOf("@"),
            s = l > 0 ? n.slice(0, l) : n,
            o = t.filter((e) => e.plugin.name === s)
          return 1 === o.length ? o[0] : null
        },
        xP: function (e, t = !1) {
          let n = h.safeParse(e)
          return (
            (n.success ? n.data.pluginProductEventContext : void 0) ?? {
              referrer:
                null != x(e) || t
                  ? i.CodexPluginPageReferrer.CODEX_PLUGIN_PAGE_REFERRER_DEEP_LINK
                  : i.CodexPluginPageReferrer.CODEX_PLUGIN_PAGE_REFERRER_UNSPECIFIED,
              source: i.CodexPluginSource.CODEX_PLUGIN_SOURCE_OTHER,
            }
          )
        },
        y4: function (e) {
          return `/codex/open-app?target=plugin&plugin_id=${encodeURIComponent(e)}`
        },
      },
    )
  },
  k7G6(e, t, n) {
    var i = n("meUz")
    function a(e) {
      return l({ pluginId: e, pluginName: e, remoteMarketplaceName: i.vT_, hostId: i.iwv })
    }
    function l(e) {
      return (0, i.Ctf)(e)
    }
    ;(n("Ot7V"),
      n("G5p6"),
      n.d(
        t,
        {},
        {
          Ct: l,
          Uz: function (e, t, n) {
            t(a(e), n)
          },
          l$: a,
        },
      ))
  },
  R4kT(e, t, n) {
    var i = n("G5p6")
    n.d(
      t,
      {},
      {
        b: function (e, t) {
          return (0, i.I)(e) && !0 === t
        },
      },
    )
  },
  H7Ld(e, t, n) {
    var i = n("YWcr"),
      a = n("rS3J"),
      l = n("tQpF")
    function s({ defaultPrompt: e, pluginDisplayName: t, pluginId: n }) {
      let l = `[@${t}](${(0, a.b4)((0, i.vt)(n))})`
      return `${l} ${e?.trim() ?? ""}`
    }
    function o(e, t) {
      let n = (0, i.kI)(e)
      return n ? { path: t, iconSmall: n } : void 0
    }
    n.d(
      t,
      {},
      {
        D3: function ({ defaultPrompt: e, plugin: t, pluginDisplayName: n }) {
          let a = t.plugin.id
          return {
            prefillPrompt: s({ defaultPrompt: e, pluginDisplayName: n, pluginId: a }),
            prefillPluginMentionIcon: o(t, (0, i.vt)(a)),
          }
        },
        Dy: function (e) {
          return e?.map((e) => e.trim()).find((e) => e.length > 0) ?? null
        },
        KH: s,
        h0: "deep-research-workflow@openai-curated-remote",
        zg: function (e, t, n = "") {
          let i = (0, l.Pr)(t),
            s = (0, a.xR)(`@${e.name ?? t.displayName}`, i)
          return {
            activeProject: null,
            codexAppMode: "chat",
            prefillPrompt: `${s} ${n}`,
            prefillPluginMentionIcon: o(t, i),
            startInSidebar: !0,
          }
        },
      },
    )
  },
  NnK8(e, t, n) {
    var i = n("fo2r"),
      a = n("hOO0"),
      l = n("IVVU"),
      s = n("OWtl")
    let o = (0, i.un)(s.u, ({ get: e }) => new Set(e(l.Lq).hiddenPluginIds)),
      r = (0, i.un)(s.u, ({ get: e }) => new Set(Array.from(e(o), a.$)))
    n.d(t, {}, { I: o, X: r })
  },
  CV1W(e, t, n) {
    var i = n("i5ac"),
      a = n.n(i),
      l = n("hOO0")
    function s(e) {
      let t = e.release.app_templates
      return [
        ...a()([...(e.release.app_ids ?? []), ...(t?.flatMap((e) => e.materialized_app_ids ?? []) ?? [])], l.$).map(
          (e) => ({
            id: e,
            template: t?.find((t) => t.materialized_app_ids?.some((t) => (0, l.$)(t) === (0, l.$)(e))),
          }),
        ),
        ...(t?.filter((e) => !e.materialized_app_ids?.length).map((e) => ({ id: null, template: e })) ?? []),
      ]
    }
    n.d(
      t,
      {},
      {
        D5: function (e) {
          return s(e).some(
            ({ id: e, template: t }) => null != e || (null != t && null == t.reason && null == t.instances),
          )
        },
        Ok: function (e, t) {
          let n = s(e),
            [i] = n
          if (1 !== n.length || i?.id == null) return null
          let a = (0, l.$)(i.id)
          if (null != e.canonical_app_id) return (0, l.$)(e.canonical_app_id) === a ? i.id : null
          let o = t.find((e) => null != e.canonical_app_id && (0, l.$)(e.canonical_app_id) === a)?.id
          return null == i.template && (null == o || o === e.id) ? i.id : null
        },
        fD: function ({ appId: e, links: t, preferredLinkId: n }) {
          let i = t?.filter((t) => (0, l.$)(t.connector_id) === (0, l.$)(e)),
            a = i?.filter(l.EB)
          return { accounts: a, hasSystemLinks: i?.length !== a?.length, selectedLink: (0, l.Ke)(a, n) }
        },
        i4: function (...e) {
          return ["/settings/plugins-settings", ...e.map(encodeURIComponent)].join("/")
        },
        k0: function (e, t) {
          return t?.release.display_name ?? e.release.display_name
        },
        pS: s,
      },
    )
  },
}
//# sourceMappingURL=96707.ddb245f1d4.js.map
