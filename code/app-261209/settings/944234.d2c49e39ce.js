export const __rspack_esm_ids = [944234]
export const __webpack_modules__ = {
  VSiS(e, t, i) {
    let n = {
      volume_discount_v1: {
        presentation: "base",
        additionalDiscountPercent: null,
        tiers: [
          { minimum_quantity: 2500, percent_off: 10 },
          { minimum_quantity: 5e3, percent_off: 20 },
          { minimum_quantity: 25e3, percent_off: 30 },
        ],
      },
      volume_discount_with_auto_reload_incentive_v1: {
        presentation: "boost",
        additionalDiscountPercent: 10,
        tiers: [
          { minimum_quantity: 1, percent_off: 10 },
          { minimum_quantity: 2500, percent_off: 20 },
          { minimum_quantity: 5e3, percent_off: 30 },
          { minimum_quantity: 25e3, percent_off: 40 },
        ],
      },
    }
    function r(e) {
      return "volume_discount_v1" === e || "volume_discount_with_auto_reload_incentive_v1" === e
    }
    function s(e, t) {
      return e.reduce((e, i) => (t >= i.minimum_quantity ? Math.max(e, i.percent_off) : e), 0)
    }
    i.d(
      t,
      {},
      {
        ZT: function ({ tiers: e, reloadAmount: t }) {
          let i = Number.parseInt(t.trim(), 10)
          if (!Number.isFinite(i) || i <= 0) return null
          let n = s(e, i)
          return n > 0 ? n : null
        },
        Zu: r,
        _3: function ({ isEnabled: e, offer: t, policy: i }) {
          var a
          if (e) {
            let e = r(i) ? n[i] : void 0
            return null == e ? { kind: "legacy" } : { kind: "active", ...e }
          }
          if (t?.auto_reload == null) return { kind: "legacy" }
          let o = [
            ...new Set([
              1,
              ...(a = t).one_time.tiers.map((e) => e.minimum_quantity),
              ...(a.auto_reload?.tiers.map((e) => e.minimum_quantity) ?? []),
            ]),
          ].reduce((e, t) => {
            let i = s(a.auto_reload?.tiers ?? [], t) - s(a.one_time.tiers, t)
            return i > 0 ? Math.max(e ?? 0, i) : e
          }, null)
          return {
            kind: "available",
            presentation: null == o ? "base" : "boost",
            additionalDiscountPercent: o,
            tiers: t.auto_reload.tiers,
            offer: t,
          }
        },
      },
    )
  },
  am1R(e, t, i) {
    function n(e, t, i) {
      let n = Math.min(...(t?.one_time.tiers.map((e) => e.minimum_quantity) ?? []))
      return Number.isFinite(n) ? Math.min(n > i ? e : Math.max(e, n), i) : e
    }
    i.d(
      t,
      {},
      {
        CH: function ({
          usageRequestId: e,
          accountId: t,
          quantity: i,
          discountOfferId: n,
          entryPoint: r,
          checkoutUiMode: s,
          billingDetails: a,
          cancelUrl: o,
        }) {
          return {
            checkout_ui_mode: null != n ? "custom" : s,
            entry_point: r,
            credit_purchase_data: {
              account_id: t,
              usage_request_id: e,
              quantity: i,
              unit: "credit",
              discount_offer_id: n,
            },
            billing_details: a,
            cancel_url: o,
          }
        },
        DT: function ({
          defaultQuantity: e,
          presetQuantities: t,
          minimumCreditQuantity: i,
          maximumCreditQuantity: n,
          creditQuantityStep: r,
        }) {
          let s = (e) => "number" == typeof e && Number.isSafeInteger(e) && e >= i && e <= n && e % r == 0,
            a = t.length > 0 && t.every(s) && new Set(t).size === t.length ? t : null
          return {
            defaultCreditQuantity: s(e) && (0 === t.length || a?.includes(e)) ? e : null,
            presetCreditQuantities: a,
          }
        },
        Uv: function ({
          quantity: e,
          offer: t,
          maximumCreditQuantity: i,
          experimentDefaultQuantity: r,
          clampToDiscountTier: s = !0,
        }) {
          return r ?? (s ? n(e, t, i) : Math.min(e, i))
        },
        ah: function ({
          audience: e,
          defaultQuantity: t = "personal" === e ? 1e3 : 2500,
          minimumCreditQuantity: i,
          maximumCreditQuantity: r,
          creditQuantityStep: s,
          presetCreditQuantities: a,
          offer: o = null,
          experimentDefaultQuantity: l = null,
        }) {
          let c = (e) => Number.isSafeInteger(e) && e >= i && e <= r && e % s == 0
          if (null != l && c(l)) return l
          let d = c(t) ? t : (a.find(c) ?? null)
          return null == d ? null : n(d, o, r)
        },
        bh: "show_discounted_auto_reload_preset_price",
        qK: function (e, t = 1) {
          let i = "string" == typeof e && /^\d+$/.test(e) ? Number(e) : e
          return Math.floor(("number" == typeof i && Number.isSafeInteger(i) && i > 0 ? i : 25e4) / t) * t
        },
        tW: "show_discounted_credit_preset_price",
        uh: function (e, t) {
          if ("workspace" === e) return "1243009938"
          switch (t) {
            case "plus":
              return "2997627062"
            case "prolite":
              return "1513915455"
            case "pro":
              return "1759265809"
            case "promax":
              return "3096878003"
            default:
              return null
          }
        },
        vx: {
          creditQuantityStep: 250,
          minimumChargeMinorUnits: 1e3,
          presetCreditQuantities: [500, 1e3, 1500, 2500, 5e3, 1e4],
        },
      },
    )
  },
  nhAI(e, t, i) {
    function n(e, t) {
      if (!Number.isSafeInteger(t) || t < 0) return null
      let i = /^(\d+)(?:\.(\d+))?(?:e([+-]?\d+))?$/.exec(e.toString())
      if (null == i) return null
      let n = (i[2]?.length ?? 0) - Number(i[3] ?? 0),
        r = BigInt(i[1] + (i[2] ?? ""))
      return r <= 0n
        ? null
        : { numerator: r * 10n ** BigInt(Math.max(t - n, 0)), denominator: 10n ** BigInt(Math.max(n - t, 0)) }
    }
    i.d(
      t,
      {},
      {
        Ff: function ({ amountPerCredit: e, creditQuantity: t, minorUnitExponent: i }) {
          return Math.round(t * e * Math.pow(10, i))
        },
        Tt: function ({ minimumCreditPurchaseQuantity: e, presetCreditQuantities: t }) {
          let i = t[0]
          if (null == i || e <= i) return t
          let n = t.filter((t) => t >= e)
          return n[0] === e ? n : [e, ...n]
        },
        Yw: function (e, t, i) {
          let n = String(e ?? "").trim()
          if (!n || n.length > 80) return null
          let r = /^([+-]?)(\d*)(?:\.(\d*))?(?:[eE]([+-]?\d+))?$/.exec(n)
          if (!r || (!r[2] && !r[3])) return null
          let [, s, a = "", o = "", l = "0"] = r,
            c = a + o
          if ("-" === s && /[1-9]/.test(c)) return i
          let d = a.length + Number(l)
          if (d > 80) return null
          let u = d <= 0 ? 0n : BigInt(c.slice(0, d).padEnd(d, "0"))
          return u < t ? i - u : 0n
        },
        di: function (e, t) {
          return e - Math.round((e * t) / 100)
        },
        mZ: function ({
          amountPerCredit: e,
          creditQuantityStep: t,
          minimumChargeMinorUnits: i,
          minimumCreditPurchaseQuantityFloor: n,
          minorUnitExponent: r,
        }) {
          var s
          return null == e || null == r || e <= 0
            ? Math.max(t, n ?? 0)
            : Math.max(t, Math.ceil(Math.ceil(i / (e * Math.pow(10, r))) / (s = t)) * s, n ?? 0)
        },
        o8: function (e, t) {
          let i = Number.parseInt(t, 10)
          return Number.isSafeInteger(i) && i > 0
            ? Math.max(
                0,
                (function (...[e, t]) {
                  return "number" == typeof e && "number" == typeof t ? e - t : BigInt(e) - BigInt(t)
                })(e, i),
              )
            : e
        },
        tG: function ({ maximumCreditQuantity: e, amountPerCredit: t, minorUnitExponent: i, roundsCredits: r }) {
          if (!Number.isSafeInteger(e) || e < 0) return null
          let s = n(t, i)
          if (null == s) return null
          if (r) {
            let n = 2n * s.denominator,
              r = Number(((2n * BigInt(e) + 1n) * s.numerator - 1n) / n)
            if (!Number.isSafeInteger(r)) return null
            let a = 10 ** i,
              o = (e) => Math.round(e / a / t)
            return (
              o(r) > e ? (r -= 1) : Number.isSafeInteger(r + 1) && o(r + 1) <= e && (r += 1),
              { amountMinorUnits: r, creditQuantity: o(r) }
            )
          }
          let a = s.numerator,
            o = s.denominator
          for (; 0n !== o;) [a, o] = [o, a % o]
          let l = s.denominator / a,
            c = (BigInt(e) / l) * l,
            d = Number((c * s.numerator) / s.denominator)
          return Number.isSafeInteger(d) ? { amountMinorUnits: d, creditQuantity: Number(c) } : null
        },
        v7: function ({ amountPerCredit: e, amountMinorUnits: t, minorUnitExponent: i }) {
          var r
          let s
          if (t < 0n) return null
          let a = n(e, i)
          return null == a ||
            (s = (t * (r = a).denominator + r.numerator - 1n) / r.numerator) > BigInt(Number.MAX_SAFE_INTEGER)
            ? null
            : Number(s)
        },
      },
    )
  },
  T5JX(e, t, i) {
    let n
    i("X1mr")
    var r = i("lXEa"),
      s = i("Cq5Q")
    let a = "[1,null]",
      o = null,
      l = Promise.resolve(),
      c = new Map(),
      d = new Map()
    async function u(e, t, i) {
      let s,
        l = performance.now(),
        c = t && (i?.includeSessionObserver ?? "checkout_session_approval" === e),
        d = {},
        u = !1,
        p = "error",
        y = g(async () => {
          if (u) return d
          let i = await h(t).catch(() => null)
          if (u) return d
          if (c && null != i) {
            await f(i, "chatgpt_checkout", () => u)
            let e = n
            if ((!u && e?.needsInit && null != e.signal && !e.signal.aborted && (await v(i, e).catch(() => void 0)), u))
              return d
            null != e && (e.needsInit = !0)
            let t = await i?.sessionObserverToken?.("chatgpt_checkout").catch(() => null)
            ;((n = void 0), t && (d["OpenAI-Sentinel-SO-Token"] = t))
          }
          if (u) return d
          if (null != i)
            try {
              if (
                (await f(i, e, () => u),
                u ||
                  ((d[r.UP.sentinelToken] = await i.token(e)),
                  (p = d[r.UP.sentinelToken] ? "ready" : "error"),
                  n?.flow === e && (n.needsInit = !1),
                  u))
              )
                return d
              d[r.UP.timing] = (await i.timing?.()) ?? a
            } catch {
              d[r.UP.sentinelToken] || Object.assign(d, m(e))
            }
          return (
            t &&
              !u &&
              null != o &&
              !o.aborted &&
              null != i &&
              (await f(i, "chatgpt_checkout", () => u), u || null == n || (await v(i, n).catch(() => void 0))),
            d
          )
        })
      try {
        let n = await Promise.race([
          y,
          new Promise((t) => {
            s = setTimeout(() => {
              ;((u = !0),
                t({
                  ...m(e),
                  ...d,
                  ...(c && !d["OpenAI-Sentinel-SO-Token"]
                    ? { "OpenAI-Sentinel-SO-Token": JSON.stringify({ e: "client_timeout" }) }
                    : {}),
                }))
            }, i?.timeoutMs ?? 5e3)
          }),
        ])
        if (i?.onComplete != null) {
          let e = u
          if (u) {
            let t = () => {
              e = !1
            }
            y.then(t, t)
          }
          i.onComplete({
            ...(u ? { isStillPending: () => e } : {}),
            outcome: u ? "timeout" : p,
            durationMs: performance.now() - l,
          })
        }
        return t ? { [r.UP.sentinelToken]: JSON.stringify({ e: "k9d4s6v3b2" }), [r.UP.timing]: a, ...n } : n
      } finally {
        clearTimeout(s)
      }
    }
    function g(e) {
      let t = l.then(e)
      return (
        (l = t.then(
          () => void 0,
          () => void 0,
        )),
        t
      )
    }
    function p(e, t, i) {
      if (t.aborted) return
      let r = { flow: e, signal: t, needsInit: !0 }
      ;(c.set(e, r),
        g(async () => {
          if (t.aborted) return
          let n = await h(i)
          !t.aborted && (await f(n, e, () => t.aborted), t.aborted || (await v(n, r)))
        }).catch(() => void 0),
        t.addEventListener(
          "abort",
          () => {
            ;(c.get(e) === r && c.delete(e),
              g(async () => {
                n === r && ((n = void 0), await window.SentinelSDK?.sessionObserverToken?.(e))
              }).catch(() => void 0))
          },
          { once: !0 },
        ))
    }
    async function f(e, t, i) {
      if (i()) return
      let r = c.get(t)
      if (n?.flow === t && (null == r || n === r)) return
      let s = n
      ;((n = void 0),
        s?.signal != null && (await e.sessionObserverToken?.(s.flow).catch(() => null)),
        i() || (n = c.get(t) ?? { flow: t, needsInit: !0 }))
    }
    async function v(e, t) {
      t.needsInit = !0
      let i = await e.init?.(t.flow)
      t.needsInit = "string" == typeof i
    }
    function m(e) {
      try {
        let t = window.SentinelSDK?.requirementsToken?.(e)
        if ("string" != typeof t || !t) return {}
        return { [r.UP.sentinelToken]: JSON.stringify({ e: "k9d4s6v3b2", c: t }), [r.UP.timing]: a }
      } catch {
        return {}
      }
    }
    function h(e) {
      return e && o?.aborted === !1
        ? (0, s.V)(void 0)
        : Promise.reject(Error("Sentinel action is unavailable on this host"))
    }
    i.d(
      t,
      {},
      {
        S7: function (e, t) {
          "inline" === t &&
            ((o = e),
            p("chatgpt_checkout", e, !0),
            e.addEventListener(
              "abort",
              () => {
                o === e && (o = null)
              },
              { once: !0 },
            ))
        },
        Xn: async function (e, t) {
          return u(e, !0, t)
        },
        gL: function (e) {
          let t = d.get(e) ?? { users: 0, controller: new AbortController() }
          return (
            d.has(e) || (d.set(e, t), p(e, t.controller.signal, !1)),
            t.users++,
            () => {
              0 == --t.users && (t.controller.abort(), d.delete(e))
            }
          )
        },
        wl: async function (e, t) {
          return u(e, !1, t)
        },
      },
    )
  },
  Cq5Q(e, t, i) {
    let n
    i.d(
      t,
      {},
      {
        V: function (e) {
          return null != window.SentinelSDK
            ? Promise.resolve(window.SentinelSDK)
            : (null == n &&
                (n = new Promise((t, i) => {
                  let n = document.createElement("script")
                  ;((n.async = !0),
                    (n.defer = !0),
                    (n.src = "https://chatgpt.com/backend-api/sentinel/sdk.js"),
                    e && (n.nonce = e),
                    n.addEventListener("load", () => {
                      null == window.SentinelSDK ? i(Error("Sentinel SDK did not initialize")) : t(window.SentinelSDK)
                    }),
                    n.addEventListener("error", () => i(Error("Sentinel SDK failed to load"))),
                    document.head.append(n))
                }).finally(() => {
                  n = void 0
                })),
              n)
        },
      },
    )
  },
  eTaF(e, t, i) {
    i.d(t, { ReviewUpsellSetup: () => eh })
    var n = i("alUj"),
      r = i("niyd"),
      s = i("xvF4")
    let a = (0, s.a)({
      name: "chevron-right-md-light-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 9.25, y: 5.25, width: 7.292725, height: 13.5 },
        visualBounds: { x: 9.25, y: 5.25, width: 7.292725, height: 13.5 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 9.25, y: 5.25, width: 7.292725, height: 13.5 },
        center: { x: 12.896363, y: 12 },
        insets: { top: 5.25, right: 7.457275, bottom: 5.25, left: 9.25 },
        anchors: { frame: { x: 12, y: 12 }, ink: { x: 12.896363, y: 12 }, foreground: { x: 12.896363, y: 12 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M9.46875 17.475c-0.3 0.28125-0.3 0.76875 0 1.05 0.3 0.3 0.76875 0.3 1.06875 0l5.64375-5.64375c0.4875-0.4875 0.4875-1.275 0-1.7625l-5.64375-5.64375c-0.3-0.3-0.76875-0.3-1.06875 0-0.3 0.28125-0.3 0.76875 0 1.05l5.475 5.475-5.475 5.475z" fill="currentColor"/>',
      ],
    })
    var o = i("fo2r"),
      l = i("tUUe"),
      c = i("AApV"),
      d = i("Uokk"),
      u = i("To5n"),
      g = i("Rvvc"),
      p = i("SPnB"),
      f = i("OFP1"),
      v = i("HOLv"),
      m = i("uMwG"),
      h = i("Vujf"),
      y = i("ElQ7"),
      w = i("ygO2"),
      b = i("fUne"),
      x = i("mUDD"),
      _ = i("SGsN"),
      k = i("F0xz"),
      M = i("OWtl"),
      j = i("u5Xi"),
      S = i("AWNZ"),
      A = i("ZEx5"),
      R = i("SAl8"),
      C = i("Nwp9")
    let N = (0, o.T1)(M.u, (e) => (0, C.m3)(`review-upsell-dismissed:${e}`, { code: !1, security: !1 })),
      I = (0, s.a)({
        name: "agent-regular-32",
        canvas: {
          width: 32,
          height: 32,
          viewBox: "0 0 32 32",
          frame: { x: 0, y: 0, width: 32, height: 32 },
          inkBounds: { x: 0.785686, y: 2.044922, width: 30.428631, height: 27.910156 },
          visualBounds: { x: 0.785686, y: 2.044922, width: 30.428631, height: 27.910156 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 0.785686, y: 2.044922, width: 30.428631, height: 27.910156 },
          center: { x: 16.000002, y: 16 },
          insets: { top: 2.044922, right: 0.785683, bottom: 2.044922, left: 0.785686 },
          anchors: { frame: { x: 16, y: 16 }, ink: { x: 16.000002, y: 16 }, foreground: { x: 16.000002, y: 16 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M17.15 21.075v-2.15c0-0.9 0.7-1.6 1.6-1.6 0.875 0 1.6 0.7 1.6 1.6v2.15c0 0.9-0.725 1.6-1.6 1.6-0.9 0-1.6-0.7-1.6-1.6z" fill="currentColor"/> <path d="M11.5 21.075v-2.15c0-0.9 0.725-1.6 1.6-1.6 0.9 0 1.625 0.7 1.625 1.6v2.15c-0.025 0.9-0.725 1.6-1.625 1.6-0.875 0-1.6-0.7-1.6-1.6z" fill="currentColor"/> <path d="M25.675 19c-0.025-1.15-0.1-2.275-0.325-3.475-0.175-1.1-1.075-1.975-2.275-2.15-2.475-0.4-4.55-0.575-7.075-0.575-2.525 0-4.6 0.175-7.075 0.575-1.2 0.175-2.1 1.05-2.3 2.15-0.25 1.6-0.3 3.075-0.3 4.6l0 1.15c0.025 1.125 0.1 2.25 0.3 3.475 0.2 1.075 1.1 1.95 2.3 2.125 2.475 0.4 4.55 0.575 7.075 0.575 2.525 0 4.6-0.175 7.075-0.575 1.2-0.175 2.1-1.05 2.275-2.125 0.275-1.625 0.325-3.1 0.325-4.625l0-1.125zM28.175 21.325c-0.025 1.2-0.125 2.475-0.35 3.825-0.375 2.25-2.2 3.85-4.35 4.2-2.6 0.425-4.8 0.6-7.475 0.6-2.675 0-4.875-0.175-7.475-0.6-2.15-0.35-3.975-1.95-4.35-4.2-0.225-1.35-0.325-2.625-0.35-3.825l0-1.2c0-1.575 0.05-3.2 0.35-5.025 0.375-2.25 2.2-3.85 4.35-4.2 2.6-0.4 4.8-0.6 7.475-0.6 2.675 0 4.875 0.2 7.475 0.6 2.15 0.35 3.975 1.95 4.35 4.2 0.3 1.825 0.35 3.45 0.35 5.025l0 1.2z" fill="currentColor"/> <path d="M14.75 10.875v-2.275c0-0.7 0.55-1.25 1.25-1.25 0.7 0 1.25 0.55 1.25 1.25v2.275c0 0.7-0.55 1.25-1.25 1.25-0.7 0-1.25-0.55-1.25-1.25z" fill="currentColor"/> <path d="M17.25 5.8c0-0.7-0.55-1.25-1.25-1.25-0.7 0-1.25 0.55-1.25 1.25 0 0.675 0.55 1.225 1.25 1.225 0.7 0 1.25-0.55 1.25-1.225zM19.75 5.8c0 2.05-1.675 3.725-3.75 3.725-2.075 0-3.75-1.675-3.75-3.725 0-2.075 1.675-3.75 3.75-3.75 2.075 0 3.75 1.675 3.75 3.75z" fill="currentColor"/> <path d="M29.7 16.325c0.7-0.075 1.3 0.425 1.375 1.125 0.175 1.925 0.175 3 0 4.875-0.075 0.675-0.675 1.175-1.375 1.125-0.675-0.075-1.175-0.7-1.125-1.375 0.175-1.7 0.175-2.625 0-4.4-0.05-0.675 0.45-1.3 1.125-1.35z" fill="currentColor"/> <path d="M2.3 16.325c-0.7-0.075-1.3 0.425-1.375 1.125-0.175 1.925-0.175 3 0 4.875 0.075 0.675 0.675 1.175 1.375 1.125 0.675-0.075 1.175-0.7 1.125-1.375-0.175-1.7-0.175-2.625 0-4.4 0.05-0.675-0.45-1.3-1.125-1.35z" fill="currentColor"/>',
        ],
      })
    var P = i("YbE8"),
      T = "surface-XpHgLD",
      E = "title-O_xZAr",
      q = "description-MPxg3x"
    function U(e) {
      let t,
        i,
        s,
        a,
        o = (0, r.c)(11),
        { kind: l } = e
      return (
        o[0] !== l
          ? ((t = (0, n.jsx)("div", {
              className: "icon-MHF9tU",
              children: "security" === l ? (0, n.jsx)(v.I, { asset: P.q }) : (0, n.jsx)(v.I, { asset: I }),
            })),
            (o[0] = l),
            (o[1] = t))
          : (t = o[1]),
        o[2] !== l
          ? ((i = (0, n.jsx)("div", {
              className: E,
              children: (0, n.jsx)(b.L3, {
                className: "text-heading-lg leading-7 font-semibold",
                children: (0, n.jsx)(d.A, {
                  id: "codeReview.setup.dialog.title",
                  defaultMessage: "{kind, select, code {Review agent} other {Security review}}",
                  values: { kind: l },
                }),
              }),
            })),
            (o[2] = l),
            (o[3] = i))
          : (i = o[3]),
        o[4] !== l
          ? ((s = (0, n.jsx)("div", {
              className: q,
              children: (0, n.jsx)(b.rr, {
                children: (0, n.jsx)(d.A, {
                  id: "codeReview.setup.dialog.description",
                  defaultMessage:
                    "{kind, select, code {Scan PRs for bugs and vulnerabilities} other {Scan PRs for security vulnerabilities}}",
                  values: { kind: l },
                }),
              }),
            })),
            (o[4] = l),
            (o[5] = s))
          : (s = o[5]),
        o[6] !== l || o[7] !== t || o[8] !== i || o[9] !== s
          ? ((a = (0, n.jsxs)("div", {
              className: T,
              "data-variant": "header",
              "data-artwork": l,
              children: [t, i, s],
            })),
            (o[6] = l),
            (o[7] = t),
            (o[8] = i),
            (o[9] = s),
            (o[10] = a))
          : (a = o[10]),
        a
      )
    }
    var O = i("TDVu"),
      D = i("on57"),
      G = i("VsZQ"),
      L = i("NXhR"),
      F = i("wZQ4"),
      z = i("evwP"),
      $ = i("okCa"),
      B = i("RNul"),
      W = i("GEsy")
    function K(e, t) {
      return (
        "never_review" !== e.global_review_preference &&
        ("review_everyone" === e.global_review_preference ||
          "team" === e.review_preference ||
          (null == t ? null : "always" === t))
      )
    }
    function V(e, t, i, n) {
      if ("repository_admin_required" === e.edit_blocked_reason) return "admin"
      if ("repository_write_access_required" === e.edit_blocked_reason) return "write"
      if (null !== e.edit_blocked_reason || e.repository.archived) return "unavailable"
      if (e.funding_authorization_required) return "funding"
      let r = K(e, t?.code_review_preference)
      if ("code" === i && !n) return null == r ? "preferences" : r ? "enabled" : null
      if (null == e.security_review) return "unavailable"
      let s = K(e.security_review, null == t ? void 0 : (t.security_review?.preference ?? "repo_default"))
      return null == s || ("code" === i && null == r)
        ? "preferences"
        : "code" === i
          ? r && s
            ? "enabled"
            : null
          : s
            ? "enabled"
            : null == r
              ? "preferences"
              : r
                ? null
                : "code_required"
    }
    function H(e, t) {
      return "all" === t
        ? "review_everyone" === e.global_review_preference
        : "review_if_enabled" === e.global_review_preference && "team" === e.review_preference
    }
    function Q(e) {
      let t,
        i = (0, r.c)(3),
        { completed: s, total: a } = e
      return (
        i[0] !== s || i[1] !== a
          ? ((t = (0, n.jsx)(d.A, {
              id: "codeReview.setup.repositoryProgress",
              defaultMessage:
                "{completed, number} of {total, plural, one {# repository processed} other {# repositories processed}}",
              values: { completed: s, total: a },
            })),
            (i[0] = s),
            (i[1] = a),
            (i[2] = t))
          : (t = i[2]),
        t
      )
    }
    function Z(e) {
      let t,
        i,
        s,
        a,
        l,
        u,
        g,
        p,
        f,
        y,
        b,
        _,
        k,
        M,
        j,
        S,
        R,
        C,
        N,
        I,
        P,
        T,
        E = (0, r.c)(110),
        {
          provider: q,
          connectorId: U,
          kind: K,
          selected: H,
          disabled: Z,
          progress: ee,
          onChange: et,
          requireSecurity: ei,
        } = e,
        en = void 0 !== ei && ei,
        er = (0, G.A)(),
        { data: es, isPending: ea } = (0, m.wJ)(),
        eo = (0, c.useId)(),
        [el, ec] = (0, c.useState)(""),
        ed = (0, W.o)(el, 200),
        eu = (0, c.useRef)(null)
      E[0] !== U || E[1] !== ed || E[2] !== q
        ? ((t = { provider: q, connectorId: U, search: ed }), (E[0] = U), (E[1] = ed), (E[2] = q), (E[3] = t))
        : (t = E[3])
      let {
        data: eg,
        isLoading: ep,
        isFetching: ef,
        isError: ev,
        isFetchNextPageError: em,
        isFetchingNextPage: eh,
        hasNextPage: ey,
        fetchNextPage: ew,
        refetch: eb,
      } = (0, o._U)(h.jm, t)
      if (
        E[4] !== eg?.pages ||
        E[5] !== eg?.pages.flatMap ||
        E[6] !== ed ||
        E[7] !== Z ||
        E[8] !== eo ||
        E[9] !== er ||
        E[10] !== K ||
        E[11] !== et ||
        E[12] !== es ||
        E[13] !== ea ||
        E[14] !== ee ||
        E[15] !== en ||
        E[16] !== el ||
        E[17] !== H
      ) {
        let e,
          t,
          r,
          o,
          c,
          m,
          h,
          w,
          M,
          j = eg?.pages.flatMap(J) ?? []
        if (((l = j), 0 === ed.trim().length)) {
          let e = new Set(j.map(Y))
          l = [...H.filter((t) => !e.has(t.repository.id)), ...j]
        }
        E[30] !== H.length
          ? ((e = (0, n.jsx)(d.A, {
              id: "codeReview.setup.selectedRepositoryCount",
              defaultMessage: "{count, plural, one {# repository selected} other {# repositories selected}}",
              values: { count: H.length },
            })),
            (E[30] = H.length),
            (E[31] = e))
          : (e = E[31])
        let S = e
        ;((a = x.RW),
          E[32] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, n.jsx)("span", {
                children: (0, n.jsx)(d.A, {
                  id: "codeReview.setup.repositories",
                  defaultMessage: "Review repositories",
                }),
              })),
              (E[32] = t))
            : (t = E[32]),
          E[33] !== S
            ? ((r = (0, n.jsx)("span", {
                className: "invisible col-start-1 row-start-1",
                "aria-hidden": !0,
                children: S,
              })),
              (E[33] = S),
              (E[34] = r))
            : (r = E[34]),
          E[35] !== H.length
            ? ((o = (0, n.jsx)("span", {
                className: "invisible col-start-1 row-start-1",
                "aria-hidden": !0,
                children: (0, n.jsx)(Q, { completed: H.length, total: H.length }),
              })),
              (E[35] = H.length),
              (E[36] = o))
            : (o = E[36]),
          E[37] !== ee || E[38] !== S
            ? ((c = (0, n.jsx)("span", {
                className: "col-start-1 row-start-1",
                role: "status",
                children: null != ee ? (0, n.jsx)(Q, { ...ee }) : S,
              })),
              (E[37] = ee),
              (E[38] = S),
              (E[39] = c))
            : (c = E[39]),
          E[40] !== r || E[41] !== o || E[42] !== c
            ? ((u = (0, n.jsxs)("div", {
                className: "flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 select-none",
                children: [
                  t,
                  (0, n.jsxs)("div", {
                    className: "grid max-w-full text-end text-sm text-secondary tabular-nums",
                    children: [r, o, c],
                  }),
                ],
              })),
              (E[40] = r),
              (E[41] = o),
              (E[42] = c),
              (E[43] = u))
            : (u = E[43]),
          (s = A.t),
          (_ = "outlined"),
          (k = !1),
          (i = x.RW),
          (y = "p-3"),
          E[44] === Symbol.for("react.memo_cache_sentinel")
            ? ((m = (e) => {
                ;(ec(e), eu.current?.scrollTo({ top: 0 }))
              }),
              (E[44] = m))
            : (m = E[44]),
          E[45] !== er
            ? ((h = er.formatMessage({ id: "codeReview.setup.search.label", defaultMessage: "Search repositories" })),
              (E[45] = er),
              (E[46] = h))
            : (h = E[46]),
          E[47] !== er
            ? ((w = er.formatMessage({ id: "codeReview.setup.search.placeholder", defaultMessage: "Search" })),
              (E[47] = er),
              (E[48] = w))
            : (w = E[48]),
          E[49] !== Z || E[50] !== eo || E[51] !== el || E[52] !== h || E[53] !== w
            ? ((b = (0, n.jsx)($.s, {
                id: eo,
                variant: "catalog-compact",
                autoFocus: !0,
                disabled: Z,
                searchQuery: el,
                onKeyDown: X,
                onSearchQueryChange: m,
                label: h,
                placeholder: w,
              })),
              (E[49] = Z),
              (E[50] = eo),
              (E[51] = el),
              (E[52] = h),
              (E[53] = w),
              (E[54] = b))
            : (b = E[54]),
          (g = eu),
          (p = "flex h-60 shrink-0 flex-col overflow-y-auto"),
          E[55] !== ed ||
          E[56] !== Z ||
          E[57] !== eo ||
          E[58] !== K ||
          E[59] !== et ||
          E[60] !== es ||
          E[61] !== ea ||
          E[62] !== en ||
          E[63] !== el ||
          E[64] !== H
            ? ((M = (e) => {
                let t = V(e, es, K, en),
                  i = H.some((t) => t.repository.id === e.repository.id)
                return (0, n.jsxs)(
                  "label",
                  {
                    className: (0, D.A)(
                      "flex shrink-0 items-center gap-3 rounded-lg px-3 py-2 select-none",
                      null == t ? "cursor-interaction hover:bg-secondary-ghost-hover" : "text-secondary",
                    ),
                    htmlFor: `${eo}-${e.repository.id}`,
                    children: [
                      (0, n.jsx)("span", {
                        className: "relative flex",
                        children: (0, n.jsx)(L.S, {
                          id: `${eo}-${e.repository.id}`,
                          variant: "secondary",
                          checked: i,
                          "aria-describedby": null == t ? void 0 : `${eo}-${e.repository.id}-status`,
                          disabled: Z || el !== ed || (null != t && !i),
                          onCheckedChange: (t) => {
                            et(t ? [...H, e] : H.filter((t) => t.repository.id !== e.repository.id))
                          },
                        }),
                      }),
                      (0, n.jsxs)("span", {
                        className: "min-w-0 flex-1 truncate",
                        children: [
                          (0, n.jsx)("span", {
                            className: "text-secondary",
                            children: e.repository.repository_full_name.slice(
                              0,
                              e.repository.repository_full_name.lastIndexOf("/") + 1,
                            ),
                          }),
                          e.repository.repository_full_name.slice(
                            e.repository.repository_full_name.lastIndexOf("/") + 1,
                          ),
                        ],
                      }),
                      null != t &&
                        (0, n.jsxs)("span", {
                          id: `${eo}-${e.repository.id}-status`,
                          className: "flex shrink-0 items-center gap-1 text-sm text-secondary",
                          children: [
                            "enabled" === t && (0, n.jsx)(v.I, { asset: O.G }),
                            (0, n.jsx)(d.A, {
                              id: "codeReview.setup.repository.status",
                              defaultMessage:
                                "{status, select, enabled {Enabled} admin {Admin access required} write {Write access required} funding {Funding approval required} loading {Loading settings\u2026} code_required {Enable code review first} other {Unavailable}}",
                              values: { status: "preferences" === t && ea ? "loading" : t },
                            }),
                          ],
                        }),
                    ],
                  },
                  e.repository.id,
                )
              }),
              (E[55] = ed),
              (E[56] = Z),
              (E[57] = eo),
              (E[58] = K),
              (E[59] = et),
              (E[60] = es),
              (E[61] = ea),
              (E[62] = en),
              (E[63] = el),
              (E[64] = H),
              (E[65] = M))
            : (M = E[65]),
          (f = l.map(M)),
          (E[4] = eg?.pages),
          (E[5] = eg?.pages.flatMap),
          (E[6] = ed),
          (E[7] = Z),
          (E[8] = eo),
          (E[9] = er),
          (E[10] = K),
          (E[11] = et),
          (E[12] = es),
          (E[13] = ea),
          (E[14] = ee),
          (E[15] = en),
          (E[16] = el),
          (E[17] = H),
          (E[18] = i),
          (E[19] = s),
          (E[20] = a),
          (E[21] = l),
          (E[22] = u),
          (E[23] = g),
          (E[24] = p),
          (E[25] = f),
          (E[26] = y),
          (E[27] = b),
          (E[28] = _),
          (E[29] = k))
      } else
        ((i = E[18]),
          (s = E[19]),
          (a = E[20]),
          (l = E[21]),
          (u = E[22]),
          (g = E[23]),
          (p = E[24]),
          (f = E[25]),
          (y = E[26]),
          (b = E[27]),
          (_ = E[28]),
          (k = E[29]))
      ;(E[66] !== ed ||
      E[67] !== Z ||
      E[68] !== ew ||
      E[69] !== ev ||
      E[70] !== em ||
      E[71] !== ef ||
      E[72] !== eb ||
      E[73] !== el
        ? ((M =
            ev &&
            (0, n.jsx)(w.$, {
              color: "secondary",
              disabled: Z || ef || el !== ed,
              onClick: () => {
                em ? ew() : eb()
              },
              children: (0, n.jsx)(d.A, {
                id: "codeReview.setup.search.retry",
                defaultMessage: "Couldn\u2019t load repositories \u2014 retry",
              }),
            })),
          (E[66] = ed),
          (E[67] = Z),
          (E[68] = ew),
          (E[69] = ev),
          (E[70] = em),
          (E[71] = ef),
          (E[72] = eb),
          (E[73] = el),
          (E[74] = M))
        : (M = E[74]),
        E[75] !== ep
          ? ((j =
              ep &&
              (0, n.jsx)(z.W, {
                className: "min-h-9 flex-1",
                children: (0, n.jsxs)("span", {
                  role: "status",
                  children: [
                    (0, n.jsx)(B.y, { className: "icon-xs" }),
                    (0, n.jsx)("span", {
                      className: "sr-only",
                      children: (0, n.jsx)(d.A, {
                        id: "codeReview.setup.search.loading",
                        defaultMessage: "Loading repositories\u2026",
                      }),
                    }),
                  ],
                }),
              })),
            (E[75] = ep),
            (E[76] = j))
          : (j = E[76]),
        E[77] !== ey || E[78] !== ev || E[79] !== ef || E[80] !== l
          ? ((S =
              !ev &&
              !ef &&
              !ey &&
              0 === l.length &&
              (0, n.jsx)(z.W, {
                className: "flex-1",
                children: (0, n.jsx)(d.A, {
                  id: "codeReview.setup.search.empty",
                  defaultMessage: "No repositories found",
                }),
              })),
            (E[77] = ey),
            (E[78] = ev),
            (E[79] = ef),
            (E[80] = l),
            (E[81] = S))
          : (S = E[81]))
      let ex = ey && !ev && !ef && !Z && el === ed
      return (
        E[82] !== ew ? ((R = () => void ew()), (E[82] = ew), (E[83] = R)) : (R = E[83]),
        E[84] !== eh || E[85] !== ex || E[86] !== R
          ? ((C = (0, n.jsx)(F.D, { rootRef: eu, hasNextPage: ex, isFetchingNextPage: eh, onLoadNextPage: R })),
            (E[84] = eh),
            (E[85] = ex),
            (E[86] = R),
            (E[87] = C))
          : (C = E[87]),
        E[88] !== M || E[89] !== j || E[90] !== S || E[91] !== C || E[92] !== g || E[93] !== p || E[94] !== f
          ? ((N = (0, n.jsxs)("div", { ref: g, className: p, children: [f, M, j, S, C] })),
            (E[88] = M),
            (E[89] = j),
            (E[90] = S),
            (E[91] = C),
            (E[92] = g),
            (E[93] = p),
            (E[94] = f),
            (E[95] = N))
          : (N = E[95]),
        E[96] !== i || E[97] !== N || E[98] !== y || E[99] !== b
          ? ((I = (0, n.jsxs)(i, { className: y, children: [b, N] })),
            (E[96] = i),
            (E[97] = N),
            (E[98] = y),
            (E[99] = b),
            (E[100] = I))
          : (I = E[100]),
        E[101] !== s || E[102] !== I || E[103] !== _ || E[104] !== k
          ? ((P = (0, n.jsx)(s, { variant: _, dividers: k, children: I })),
            (E[101] = s),
            (E[102] = I),
            (E[103] = _),
            (E[104] = k),
            (E[105] = P))
          : (P = E[105]),
        E[106] !== a || E[107] !== u || E[108] !== P
          ? ((T = (0, n.jsxs)(a, { children: [u, P] })), (E[106] = a), (E[107] = u), (E[108] = P), (E[109] = T))
          : (T = E[109]),
        T
      )
    }
    function X(e) {
      "Enter" === e.key && e.preventDefault()
    }
    function Y(e) {
      return e.repository.id
    }
    function J(e) {
      return e.repo_review_settings
    }
    function ee(e) {
      let t,
        i,
        s,
        a,
        o,
        l,
        c,
        u,
        g,
        p,
        f,
        v,
        m,
        h,
        y = (0, r.c)(40),
        { results: b, options: _, saving: k, completed: M, onRetry: j, onSettings: S } = e,
        R = void 0 === M ? 0 : M
      y[0] !== b
        ? ((i = b.filter(en)),
          (t = b.length - i.length),
          (s = i.some(ei)),
          (y[0] = b),
          (y[1] = t),
          (y[2] = i),
          (y[3] = s))
        : ((t = y[1]), (i = y[2]), (s = y[3]))
      let C = s,
        N = "code" === _.kind && _.security ? "both" : _.kind
      return (
        y[4] !== R || y[5] !== i || y[6] !== k
          ? ((a = k && (0, n.jsx)(Q, { completed: R, total: i.length })),
            (y[4] = R),
            (y[5] = i),
            (y[6] = k),
            (y[7] = a))
          : (a = y[7]),
        y[8] !== t || y[9] !== N || y[10] !== k
          ? ((o =
              !k &&
              0 === t &&
              (0, n.jsx)(d.A, {
                id: "codeReview.setup.result.failed.title",
                defaultMessage:
                  "{review, select, security {Couldn\u2019t enable security review} code {Couldn\u2019t enable code review} other {Couldn\u2019t enable code and security review}}",
                values: { review: N },
              })),
            (y[8] = t),
            (y[9] = N),
            (y[10] = k),
            (y[11] = o))
          : (o = y[11]),
        y[12] !== t || y[13] !== b.length || y[14] !== k
          ? ((l =
              !k &&
              t > 0 &&
              (0, n.jsx)(d.A, {
                id: "codeReview.setup.result.count",
                defaultMessage: "Enabled for {enabled, number} of {total, number} repositories",
                values: { enabled: t, total: b.length },
              })),
            (y[12] = t),
            (y[13] = b.length),
            (y[14] = k),
            (y[15] = l))
          : (l = y[15]),
        y[16] !== a || y[17] !== o || y[18] !== l
          ? ((c = (0, n.jsxs)("span", { role: "status", children: [a, o, l] })),
            (y[16] = a),
            (y[17] = o),
            (y[18] = l),
            (y[19] = c))
          : (c = y[19]),
        y[20] !== C
          ? ((u = C
              ? (0, n.jsx)(d.A, {
                  id: "codeReview.setup.result.accountChanged",
                  defaultMessage: "Your account changed; reopen setup to continue",
                })
              : void 0),
            (y[20] = C),
            (y[21] = u))
          : (u = y[21]),
        y[22] !== c || y[23] !== u
          ? ((g = (0, n.jsx)(x.c7, {
              titleSize: "base",
              subtitleSize: "sm",
              subtitleTone: "secondary",
              title: c,
              subtitle: u,
            })),
            (y[22] = c),
            (y[23] = u),
            (y[24] = g))
          : (g = y[24]),
        y[25] !== b ? ((p = b.map(et)), (y[25] = b), (y[26] = p)) : (p = y[26]),
        y[27] !== p
          ? ((f = (0, n.jsx)("div", {
              className: "max-h-60 overflow-y-auto",
              children: (0, n.jsx)(A.t, { variant: "outlined", children: p }),
            })),
            (y[27] = p),
            (y[28] = f))
          : (f = y[28]),
        y[29] !== f || y[30] !== g
          ? ((v = (0, n.jsx)(x.OO, { children: (0, n.jsxs)(x.RW, { children: [g, f] }) })),
            (y[29] = f),
            (y[30] = g),
            (y[31] = v))
          : (v = y[31]),
        y[32] !== t || y[33] !== j || y[34] !== S || y[35] !== k
          ? ((m = (0, n.jsx)(x.Es, {
              children: (e) =>
                (0, n.jsxs)(n.Fragment, {
                  children: [
                    t > 0
                      ? (0, n.jsx)(w.$, {
                          size: e,
                          color: "tinted",
                          radius: "full",
                          disabled: k,
                          onClick: S,
                          children: (0, n.jsx)(d.A, {
                            id: "codeReview.setup.settings",
                            defaultMessage: "Review settings",
                          }),
                        })
                      : null,
                    (0, n.jsx)(w.$, {
                      size: e,
                      color: "primary",
                      radius: "full",
                      disabled: k,
                      loading: k,
                      onClick: j,
                      children: (0, n.jsx)(d.A, {
                        id: "codeReview.setup.result.retry",
                        defaultMessage: "{all, select, yes {Retry all} other {Retry failed}}",
                        values: { all: 0 === t ? "yes" : "no" },
                      }),
                    }),
                  ],
                }),
            })),
            (y[32] = t),
            (y[33] = j),
            (y[34] = S),
            (y[35] = k),
            (y[36] = m))
          : (m = y[36]),
        y[37] !== v || y[38] !== m
          ? ((h = (0, n.jsxs)(n.Fragment, { children: [v, m] })), (y[37] = v), (y[38] = m), (y[39] = h))
          : (h = y[39]),
        h
      )
    }
    function et(e) {
      return (0, n.jsx)(
        S.ic,
        {
          size: "compact",
          label: e.repository.repository.repository_full_name,
          description:
            "failed" === e.status && "account" !== e.reason
              ? (e.errorMessage ??
                (0, n.jsx)(d.A, {
                  id: "codeReview.setup.result.repositoryError",
                  defaultMessage:
                    "{reason, select, permission {You don\u2019t have permission to configure reviews} funding {Authorize review funding in settings} conflict {Review settings changed. Try again} other {Couldn\u2019t save review settings. Try again}}",
                  values: { reason: e.reason ?? "save" },
                }))
              : void 0,
          controlSizing: "content",
          control:
            "enabled" === e.status
              ? (0, n.jsxs)("span", {
                  className: "flex items-center gap-2 text-success select-none",
                  children: [
                    (0, n.jsx)(v.I, { asset: O.G }),
                    (0, n.jsx)(d.A, { id: "codeReview.setup.result.enabled", defaultMessage: "Enabled" }),
                  ],
                })
              : (0, n.jsx)("span", {
                  className: "text-danger select-none",
                  children: (0, n.jsx)(d.A, { id: "codeReview.setup.result.failed", defaultMessage: "Failed" }),
                }),
        },
        e.repository.repository.id,
      )
    }
    function ei(e) {
      return "account" === e.reason
    }
    function en(e) {
      return "failed" === e.status
    }
    var er = i("LH8k"),
      es = i("kK7d"),
      ea = i("eShZ")
    function eo(e) {
      let t,
        i,
        s,
        a,
        l,
        u,
        g,
        f,
        v,
        m,
        h,
        C,
        I,
        P,
        T,
        E = (0, r.c)(63),
        { initialRepository: q, kind: O, provider: D, connectorId: G, identity: L, onClose: F, onSettings: z } = e,
        $ = (0, o.gh)(M.u),
        { trackCodeReviewInteraction: B } = (0, y.uM)()
      E[0] !== q ? ((t = [q]), (E[0] = q), (E[1] = t)) : (t = E[1])
      let [W, V] = (0, c.useState)(t),
        Q = "security" === O
      E[2] !== O || E[3] !== Q
        ? ((i = { kind: O, scope: "all", security: Q, codeTrigger: "pr_open", securityTrigger: "code_review" }),
          (E[2] = O),
          (E[3] = Q),
          (E[4] = i))
        : (i = E[4])
      let [X, Y] = (0, c.useState)(i),
        [J, et] = (0, c.useState)(null),
        [ei, en] = (0, c.useState)(null),
        eo = null != ei
      E[5] === Symbol.for("react.memo_cache_sentinel")
        ? ((s = (0, n.jsx)(d.A, { id: "codeReview.setup.enable", defaultMessage: "Enable" })), (E[5] = s))
        : (s = E[5])
      let eh = s
      E[6] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = (0, n.jsx)(d.A, { id: "codeReview.setup.enabling", defaultMessage: "Enabling" })), (E[6] = a))
        : (a = E[6])
      let ey = a
      E[7] !== W ? ((l = W.length > 0 && W.every(em)), (E[7] = W), (E[8] = l)) : (l = E[8])
      let ew = l,
        eb = X.security && ew
      E[9] !== X || E[10] !== eb ? ((u = { ...X, security: eb }), (E[9] = X), (E[10] = eb), (E[11] = u)) : (u = E[11])
      let ex = u
      E[12] !== ex ||
      E[13] !== L ||
      E[14] !== F ||
      E[15] !== z ||
      E[16] !== D ||
      E[17] !== W ||
      E[18] !== J ||
      E[19] !== eo ||
      E[20] !== $ ||
      E[21] !== B
        ? ((g = async function () {
            if (eo || 0 === W.length) return
            let e = performance.now()
            B(null == J ? "review_upsell_setup_enable_clicked" : "review_upsell_setup_retry_clicked")
            let t = null == J ? W : J.filter(ev).map(ef)
            en({ completed: 0, total: t.length })
            let i = await (async function (e, t, i, n, r, s) {
                let a,
                  o = () =>
                    e.get(p.chatGptAuthenticatedUserId$) === n.userId &&
                    e.get(p.chatGptAuthenticatedAccountId$) === n.accountId,
                  l = [],
                  c = 0
                for (let e = 0; e < t.length; e += 4) {
                  let n = await Promise.all(
                    t.slice(e, e + 4).map(async (e) => {
                      let t = await (async function (e) {
                        if (!o()) return { repository: e, status: "failed", reason: "account" }
                        try {
                          let t,
                            n,
                            s,
                            l = await es.CodexRequest.safeGet("/wham/settings/code_review/{repo_id}", {
                              parameters: { path: { repo_id: e.repository.id } },
                            })
                          if (!o()) return { repository: e, status: "failed", reason: "account" }
                          if (null !== l.edit_blocked_reason)
                            return { repository: e, status: "failed", reason: "permission" }
                          if (l.funding_authorization_required)
                            return { repository: e, status: "failed", reason: "funding" }
                          if (
                            ((n = H(l, i.scope)),
                            (s = null != l.security_review && H(l.security_review, i.scope)),
                            ("code" !== i.kind || n) && (!("security" === i.kind || i.security) || s))
                          )
                            return { repository: l, status: "enabled" }
                          if (
                            "code" === i.kind &&
                            !i.security &&
                            null != l.security_review &&
                            null == K(l.security_review) &&
                            ((a = a ?? es.CodexRequest.safeGet("/wham/settings/user")), (t = await a), !o())
                          )
                            return { repository: e, status: "failed", reason: "account" }
                          let c = (function (e, t) {
                              let i = "all" === t.scope ? "review_everyone" : "review_if_enabled",
                                n = {
                                  repository: e.repository.id,
                                  review_preference: e.review_preference,
                                  funding_generation: e.funding_generation,
                                }
                              if (
                                ("code" !== t.kind ||
                                  H(e, t.scope) ||
                                  ((n.global_review_preference = i),
                                  (n.review_preference = "team"),
                                  t.codeTrigger !== e.code_review_trigger_policy &&
                                    (n.code_review_trigger_policy = t.codeTrigger)),
                                ("security" === t.kind || t.security) &&
                                  (null == e.security_review || !H(e.security_review, t.scope)))
                              ) {
                                ;((n.security_review = { global_review_preference: i }),
                                  e.security_review?.review_preference !== "team" &&
                                    (n.security_review.review_preference = "team"))
                                let r = "code" === t.kind ? "code_review" : t.securityTrigger
                                ;(r !== e.security_review?.trigger_policy && (n.security_review.trigger_policy = r),
                                  e.security_review?.severity_threshold == null &&
                                    (n.security_review.severity_threshold = "high"))
                              }
                              return n
                            })(l, i),
                            d = await es.CodexRequest.safePatch("/wham/settings/code_review", {
                              expectedErrorStatuses: [400, 403, 409],
                              requestBody: { repo_review_settings: [c] },
                            })
                          if (!o()) return { repository: e, status: "failed", reason: "account" }
                          let u = d.repo_review_settings.find((e) => e.repository === c.repository)
                          if (
                            null == u ||
                            u.review_preference !== c.review_preference ||
                            (null != c.global_review_preference &&
                              u.global_review_preference !== c.global_review_preference) ||
                            (null != c.security_review &&
                              u.security_review?.global_review_preference !==
                                c.security_review.global_review_preference) ||
                            (c.security_review?.review_preference != null &&
                              u.security_review?.review_preference !== c.security_review.review_preference)
                          )
                            return { repository: e, status: "failed", reason: "save" }
                          if (null != c.global_review_preference) {
                            let e = K({ ...l.security_review, ...u.security_review }, t?.security_review?.preference)
                            r(
                              !0 === e
                                ? "review_upsell_setup_code_with_security_repository_enabled"
                                : "review_upsell_setup_code_without_security_repository_enabled",
                            )
                          }
                          return (
                            null != c.security_review && r("review_upsell_setup_security_repository_enabled"),
                            { repository: l, status: "enabled" }
                          )
                        } catch (n) {
                          let t = "save"
                          o()
                            ? n instanceof ea.FetchError && 403 === n.status
                              ? (t = "permission")
                              : n instanceof ea.FetchError && 409 === n.status && (t = "conflict")
                            : (t = "account")
                          let i = { repository: e, status: "failed", reason: t }
                          if ("account" !== t && n instanceof ea.FetchError && n.status >= 400 && n.status < 500) {
                            let e = (0, er.d)(n)?.message.trim()
                            e && (i.errorMessage = e)
                          }
                          return i
                        }
                      })(e)
                      return ((c += 1), s?.(c), t)
                    }),
                  )
                  l.push(...n)
                }
                return (e.queryClient.invalidateQueries({ queryKey: ["repository-review-settings"] }), l)
              })($, t, ex, L, B, (e) => en({ completed: e, total: t.length })).finally(() => en(null)),
              r = new Map(i.map(ep)),
              s = (J ?? i).map((e) => r.get(e.repository.repository.id) ?? e),
              a = i.filter(eg).length,
              o = "partial_failure"
            if (
              (a === i.length ? (o = "success") : 0 === a && (o = "failure"),
              $.get(p.chatGptAuthenticatedUserId$) === L.userId &&
                $.get(p.chatGptAuthenticatedAccountId$) === L.accountId &&
                (0, R.X)($, {
                  type: "upsell_setup_completed",
                  provider: D,
                  durationMs: performance.now() - e,
                  repositoryCount: t.length,
                  reviewType: "code" === ex.kind && ex.security ? "code_and_security" : ex.kind,
                  outcome: o,
                  attempt: null == J ? "enable" : "retry",
                }),
              s.every(eu))
            ) {
              let e = "code" === ex.kind && ex.security ? "both" : ex.kind
              ;($.get(_.Id).success(
                (0, n.jsx)(d.A, {
                  id: "codeReview.setup.success.toastWithCount",
                  defaultMessage:
                    "{review, select, security {Security review enabled} code {Code review enabled} other {Code and security review enabled}} for {count, plural, one {# repository} other {# repositories}}",
                  values: { review: e, count: s.length },
                }),
                {
                  variant: "successNeutral",
                  actionPlacement: "inline",
                  primaryAction: {
                    label: (0, n.jsx)(d.A, { id: "codeReview.setup.settings", defaultMessage: "Review settings" }),
                    onClick: z,
                  },
                },
              ),
                F())
              return
            }
            et(s)
          }),
          (E[12] = ex),
          (E[13] = L),
          (E[14] = F),
          (E[15] = z),
          (E[16] = D),
          (E[17] = W),
          (E[18] = J),
          (E[19] = eo),
          (E[20] = $),
          (E[21] = B),
          (E[22] = g))
        : (g = E[22])
      let e_ = g,
        ek = !eo
      return (
        E[23] !== F || E[24] !== eo
          ? ((f = (e) => {
              e || eo || F()
            }),
            (E[23] = F),
            (E[24] = eo),
            (E[25] = f))
          : (f = E[25]),
        E[26] !== e_
          ? ((v = (e) => {
              ;(e.preventDefault(), e_())
            }),
            (E[26] = e_),
            (E[27] = v))
          : (v = E[27]),
        E[28] !== O ? ((m = (0, n.jsx)(U, { kind: O })), (E[28] = O), (E[29] = m)) : (m = E[29]),
        E[30] !== G ||
        E[31] !== L ||
        E[32] !== O ||
        E[33] !== F ||
        E[34] !== X ||
        E[35] !== ei ||
        E[36] !== D ||
        E[37] !== W ||
        E[38] !== J ||
        E[39] !== eo ||
        E[40] !== $ ||
        E[41] !== ew ||
        E[42] !== B
          ? ((h =
              null == J &&
              (0, n.jsxs)(n.Fragment, {
                children: [
                  (0, n.jsx)(x.OO, {
                    children: (0, n.jsx)(Z, {
                      provider: D,
                      connectorId: G,
                      kind: O,
                      requireSecurity: X.security,
                      selected: W,
                      disabled: eo,
                      progress: ei,
                      onChange: V,
                    }),
                  }),
                  (0, n.jsx)(x.OO, {
                    children: (0, n.jsxs)(A.t, {
                      variant: "outlined",
                      dividers: !1,
                      children: [
                        (0, n.jsx)(S.ic, {
                          size: "compact",
                          label: (0, n.jsx)(d.A, {
                            id: "settings.codeReview.repository.scope",
                            defaultMessage: "Review",
                          }),
                          control: (e) =>
                            (0, n.jsx)(j.wW, {
                              ...e,
                              value: X.scope,
                              options: ["all", "team"],
                              disabled: eo,
                              onChange: (e) => Y({ ...X, scope: e }),
                              renderLabel: ed,
                            }),
                        }),
                        (0, n.jsx)(S.ic, {
                          size: "compact",
                          label: (0, n.jsx)(d.A, { id: "codeReview.setup.when", defaultMessage: "When to run" }),
                          control: (e) =>
                            "code" === O
                              ? (0, n.jsx)(j.wW, {
                                  ...e,
                                  value: X.codeTrigger,
                                  options: ["pr_open", "every_push"],
                                  disabled: eo,
                                  onChange: (e) => Y({ ...X, codeTrigger: e }),
                                  renderLabel: ec,
                                })
                              : (0, n.jsx)(j.wW, {
                                  ...e,
                                  value: X.securityTrigger,
                                  options: ["code_review", "pr_open", "every_push"],
                                  disabled: eo,
                                  onChange: (e) => Y({ ...X, securityTrigger: e }),
                                  renderLabel: el,
                                }),
                        }),
                        "code" === O && ew
                          ? (0, n.jsx)(S.ic, {
                              size: "compact",
                              label: (0, n.jsx)(d.A, {
                                id: "codeReview.setup.security",
                                defaultMessage: "Security review",
                              }),
                              description: (0, n.jsx)(d.A, {
                                id: "codeReview.setup.security.description",
                                defaultMessage: "Run additional review to detect security vulnerabilities",
                              }),
                              control: (e) =>
                                (0, n.jsx)(k.l, {
                                  ...e,
                                  checked: X.security,
                                  disabled: eo,
                                  onChange: (e) => Y({ ...X, security: e }),
                                }),
                            })
                          : null,
                      ],
                    }),
                  }),
                  (0, n.jsxs)(x.Es, {
                    expandSingleButton: !1,
                    children: [
                      (0, n.jsx)(w.$, {
                        className: "flex-1",
                        size: "formAction",
                        color: "outlineSurface",
                        radius: "full",
                        type: "button",
                        disabled: eo,
                        onClick: () => {
                          ;($.set($.get(N, L.userId), (e) => ({ ...e, [O]: !0 })),
                            B(
                              "code" === O
                                ? "review_upsell_setup_code_dismissed"
                                : "review_upsell_setup_security_dismissed",
                            ),
                            F())
                        },
                        children: (0, n.jsx)(d.A, {
                          id: "codeReview.setup.dismissUpsell",
                          defaultMessage: "Don\u2019t show again",
                        }),
                      }),
                      (0, n.jsx)(w.$, {
                        className: "flex-1",
                        size: "formAction",
                        color: "primary",
                        radius: "full",
                        type: "submit",
                        loading: eo,
                        disabled: eo || 0 === W.length,
                        disabledAppearance: eo ? "unchanged" : "dimmed",
                        sizingLabels: [eh, ey],
                        children: eo ? ey : eh,
                      }),
                    ],
                  }),
                ],
              })),
            (E[30] = G),
            (E[31] = L),
            (E[32] = O),
            (E[33] = F),
            (E[34] = X),
            (E[35] = ei),
            (E[36] = D),
            (E[37] = W),
            (E[38] = J),
            (E[39] = eo),
            (E[40] = $),
            (E[41] = ew),
            (E[42] = B),
            (E[43] = h))
          : (h = E[43]),
        E[44] !== ex || E[45] !== z || E[46] !== ei?.completed || E[47] !== J || E[48] !== eo || E[49] !== e_
          ? ((C =
              null != J &&
              (0, n.jsx)(ee, {
                results: J,
                options: ex,
                saving: eo,
                completed: ei?.completed ?? 0,
                onRetry: () => void e_(),
                onSettings: z,
              })),
            (E[44] = ex),
            (E[45] = z),
            (E[46] = ei?.completed),
            (E[47] = J),
            (E[48] = eo),
            (E[49] = e_),
            (E[50] = C))
          : (C = E[50]),
        E[51] !== h || E[52] !== C
          ? ((I = (0, n.jsxs)(x.R4, { children: [h, C] })), (E[51] = h), (E[52] = C), (E[53] = I))
          : (I = E[53]),
        E[54] !== v || E[55] !== m || E[56] !== I
          ? ((P = (0, n.jsxs)(x.R4, {
              variant: "chatgpt",
              size: "viewport",
              as: "form",
              onSubmit: v,
              children: [m, I],
            })),
            (E[54] = v),
            (E[55] = m),
            (E[56] = I),
            (E[57] = P))
          : (P = E[57]),
        E[58] !== eo || E[59] !== ek || E[60] !== f || E[61] !== P
          ? ((T = (0, n.jsx)(b.lG, {
              open: !0,
              size: "beacon",
              variant: "promotional",
              showDialogClose: ek,
              shouldIgnoreClickOutside: eo,
              onOpenChange: f,
              children: P,
            })),
            (E[58] = eo),
            (E[59] = ek),
            (E[60] = f),
            (E[61] = P),
            (E[62] = T))
          : (T = E[62]),
        T
      )
    }
    function el(e) {
      return "code_review" === e
        ? (0, n.jsx)(d.A, { id: "codeReview.setup.whenCodeReviewRuns", defaultMessage: "When code review runs" })
        : (0, n.jsx)(j.dN, { value: e })
    }
    function ec(e) {
      return (0, n.jsx)(j.dN, { value: e })
    }
    function ed(e) {
      return (0, n.jsx)(d.A, {
        id: "codeReview.setup.scope.option",
        defaultMessage: "{scope, select, all {All PRs} other {Team PRs}}",
        values: { scope: e },
      })
    }
    function eu(e) {
      return "enabled" === e.status
    }
    function eg(e) {
      return "enabled" === e.status
    }
    function ep(e) {
      return [e.repository.repository.id, e]
    }
    function ef(e) {
      return e.repository
    }
    function ev(e) {
      return "failed" === e.status
    }
    function em(e) {
      return null != e.security_review
    }
    function eh(e) {
      let t,
        i,
        s = (0, r.c)(7),
        { request: a } = e,
        l = (0, o.Ul)(f.xm),
        c = (0, o.Ul)(p.chatGptAuthenticatedUserId$),
        d = (0, o.Ul)(p.chatGptAuthenticatedAccountId$)
      if ("allowed" !== l.status || null == c || null == d) return null
      let u = `${c}:${d}`
      return (
        s[0] !== d || s[1] !== c ? ((t = { userId: c, accountId: d }), (s[0] = d), (s[1] = c), (s[2] = t)) : (t = s[2]),
        s[3] !== a || s[4] !== u || s[5] !== t
          ? ((i = (0, n.jsx)(ey, { request: a, identity: t }, u)), (s[3] = a), (s[4] = u), (s[5] = t), (s[6] = i))
          : (i = s[6]),
        i
      )
    }
    function ey(e) {
      let t,
        i,
        s,
        p,
        f,
        w,
        b,
        x,
        _ = (0, r.c)(24),
        { request: k, identity: M } = e,
        j = (0, u.Zp)(),
        { data: S } = (0, m.wJ)(),
        A = (0, o._U)(N, M.userId),
        { trackCodeReviewInteraction: R } = (0, y.uM)()
      _[0] !== k.account ? ((t = (0, l.u)(k.account)), (_[0] = k.account), (_[1] = t)) : (t = _[1])
      let C = t,
        I = `${k.pullRequest.owner}/${k.pullRequest.repository}`
      "connectorId" in k.account
        ? (i = k.account.connectorId)
        : null == (i = k.account.connection?.connectorId ?? null) && "github.com" === k.account.hostname && (i = g.qD)
      let P = i ?? ""
      _[2] !== C || _[3] !== I || _[4] !== P
        ? ((s = { provider: C, connectorId: P, search: I }), (_[2] = C), (_[3] = I), (_[4] = P), (_[5] = s))
        : (s = _[5])
      let U = null != i
      _[6] !== U ? ((p = { enabled: U }), (_[6] = U), (_[7] = p)) : (p = _[7])
      let { data: O, isError: D, isFetching: G } = (0, o._U)(h.BX, s, p),
        L = O?.repo_review_settings.find((e) => e.repository.repository_full_name.toLowerCase() === I.toLowerCase()),
        [F, z] = (0, c.useState)(null),
        $ =
          null == i || null == L || D || G
            ? null
            : null == (x = V(L, S, "code", !1))
              ? "code"
              : "enabled" !== x
                ? null
                : null == V(L, S, "security", !0)
                  ? "security"
                  : null
      return (
        _[8] !== L || _[9] !== A || _[10] !== $ || _[11] !== z || _[12] !== R
          ? ((f =
              null == $ || null == L || A[$]
                ? null
                : (0, n.jsxs)("button", {
                    className: T,
                    "data-variant": "banner",
                    "data-artwork": $,
                    type: "button",
                    onClick: () => {
                      ;(R("review_setup_upsell_opened"), z({ repository: L, kind: $ }))
                    },
                    children: [
                      (0, n.jsxs)("span", {
                        className: "copy-mtj0R8",
                        children: [
                          (0, n.jsx)("span", {
                            className: E,
                            children: (0, n.jsx)(d.A, {
                              id: "codeReview.setup.banner.title",
                              defaultMessage:
                                "{kind, select, code {Set up Code Review Agent} other {Set up Security Review}}",
                              values: { kind: $ },
                            }),
                          }),
                          (0, n.jsx)("span", {
                            className: q,
                            children: (0, n.jsx)(d.A, {
                              id: "codeReview.setup.banner.description",
                              defaultMessage:
                                "{kind, select, code {Scan PRs for bugs and vulnerabilities} other {Scan PRs for security vulnerabilities}}",
                              values: { kind: $ },
                            }),
                          }),
                        ],
                      }),
                      (0, n.jsx)(v.I, { asset: a, className: "shrink-0" }),
                    ],
                  })),
            (_[8] = L),
            (_[9] = A),
            (_[10] = $),
            (_[11] = z),
            (_[12] = R),
            (_[13] = f))
          : (f = _[13]),
        _[14] !== i || _[15] !== M || _[16] !== j || _[17] !== C || _[18] !== z || _[19] !== F
          ? ((w =
              null != F
                ? (0, n.jsx)(eo, {
                    initialRepository: F.repository,
                    kind: F.kind,
                    provider: C,
                    connectorId: i ?? "",
                    identity: M,
                    onClose: () => z(null),
                    onSettings: () => {
                      ;(z(null), j("/settings/code-review?tab=cloud"))
                    },
                  })
                : null),
            (_[14] = i),
            (_[15] = M),
            (_[16] = j),
            (_[17] = C),
            (_[18] = z),
            (_[19] = F),
            (_[20] = w))
          : (w = _[20]),
        _[21] !== f || _[22] !== w
          ? ((b = (0, n.jsxs)(n.Fragment, { children: [f, w] })), (_[21] = f), (_[22] = w), (_[23] = b))
          : (b = _[23]),
        b
      )
    }
  },
  WrZv(e, t, i) {
    var n = i("H5Qk")
    let r = { tab: "code-navigation" },
      s = (0, n.YK)({
        tab: { id: "settings.codeNavigation.title", defaultMessage: "Code Navigation" },
        enable: { id: "settings.codeNavigation.enable", defaultMessage: "Enable code navigation" },
        description: {
          id: "settings.codeNavigation.description",
          defaultMessage: "Use language servers to find definitions and references in your projects",
        },
      }),
      a = (0, n.YK)({
        java: { id: "settings.codeNavigation.language.java", defaultMessage: "Java" },
        javascript: { id: "settings.codeNavigation.language.javascript", defaultMessage: "JavaScript" },
        kotlin: { id: "settings.codeNavigation.language.kotlin", defaultMessage: "Kotlin" },
        latex: { id: "settings.codeNavigation.language.latex", defaultMessage: "LaTeX" },
        python: { id: "settings.codeNavigation.language.python", defaultMessage: "Python" },
        rust: { id: "settings.codeNavigation.language.rust", defaultMessage: "Rust" },
        swift: { id: "settings.codeNavigation.language.swift", defaultMessage: "Swift" },
        typescript: { id: "settings.codeNavigation.language.typescript", defaultMessage: "TypeScript" },
      }),
      o = { section: "code-review", id: "code-navigation", searchParams: r, title: s.tab },
      l = {
        section: "code-review",
        id: "code-navigation-enabled",
        searchParams: r,
        title: s.enable,
        description: s.description,
      },
      c = Object.entries(a).map(([e, t]) => ({
        languageId: e,
        entry: { section: "code-review", id: `code-navigation-language-${e}`, searchParams: r, title: t },
      }))
    i.d(t, {}, { Qh: c, dP: o, f_: l })
  },
  RRpo(e, t, i) {
    let n = (0, i("H5Qk").YK)({
      creatorMicro: { id: "codexMicro.deviceName.creatorMicro", defaultMessage: "Creator Micro" },
    })
    i.d(t, {}, { b: n })
  },
  wZQ4(e, t, i) {
    var n = i("alUj"),
      r = i("niyd"),
      s = i("AApV"),
      a = i("RNul")
    function o(e) {
      return e.isIntersecting
    }
    i.d(
      t,
      {},
      {
        D: function (e) {
          let t,
            i,
            l,
            c,
            d,
            u = (0, r.c)(21),
            {
              loadingPlaceholder: g,
              hasNextPage: p,
              isFetchingNextPage: f,
              showLoadingIndicator: v,
              onLoadNextPage: m,
              rootMargin: h,
              rootRef: y,
            } = e,
            w = void 0 === v ? f : v,
            b = (0, s.useRef)(null)
          u[0] !== p || u[1] !== f || u[2] !== m
            ? ((t = () => {
                p && !f && m()
              }),
              (u[0] = p),
              (u[1] = f),
              (u[2] = m),
              (u[3] = t))
            : (t = u[3])
          let x = (0, s.useEffectEvent)(t)
          if (
            (u[4] !== p || u[5] !== f || u[6] !== x || u[7] !== h || u[8] !== y
              ? ((i = () => {
                  let e = b.current
                  if (null == e || !p || f) return
                  if ("u" < typeof IntersectionObserver) return void x()
                  let t = new IntersectionObserver(
                    (e) => {
                      e.some(o) && (t.disconnect(), x())
                    },
                    { root: y?.current, rootMargin: h },
                  )
                  return (
                    t.observe(e),
                    () => {
                      t.disconnect()
                    }
                  )
                }),
                (u[4] = p),
                (u[5] = f),
                (u[6] = x),
                (u[7] = h),
                (u[8] = y),
                (u[9] = i))
              : (i = u[9]),
            u[10] !== p || u[11] !== f || u[12] !== h || u[13] !== y
              ? ((l = [p, f, h, y]), (u[10] = p), (u[11] = f), (u[12] = h), (u[13] = y), (u[14] = l))
              : (l = u[14]),
            (0, s.useEffect)(i, l),
            !p && !f)
          )
            return null
          if (!w) {
            let e
            return (
              u[15] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, n.jsx)("div", { ref: b, className: "min-h-px w-full" })), (u[15] = e))
                : (e = u[15]),
              e
            )
          }
          if (void 0 !== g) {
            let e,
              t = !f
            return (
              u[16] !== g || u[17] !== t
                ? ((e = (0, n.jsx)("div", { ref: b, "aria-hidden": t, className: "min-h-px w-full", children: g })),
                  (u[16] = g),
                  (u[17] = t),
                  (u[18] = e))
                : (e = u[18]),
              e
            )
          }
          u[19] === Symbol.for("react.memo_cache_sentinel")
            ? ((c = (0, n.jsx)("div", {
                ref: b,
                className: "flex w-full justify-center py-3",
                children: (0, n.jsx)(a.y, { className: "icon-xs text-secondary" }),
              })),
              (u[19] = c))
            : (c = u[19])
          let _ = c
          return (
            u[20] === Symbol.for("react.memo_cache_sentinel")
              ? ((d = (0, n.jsxs)(n.Fragment, { children: [null, (0, n.jsx)(n.Fragment, { children: _ })] })),
                (u[20] = d))
              : (d = u[20]),
            d
          )
        },
      },
    )
  },
  uSFS(e, t, i) {
    var n = i("fo2r"),
      r = i("H5Qk"),
      s = i("SPnB"),
      a = i("OAko"),
      o = i("smwl"),
      l = i("WXto"),
      c = i("NLdj"),
      d = i("OWtl"),
      u = i("OMIV"),
      g = i("O666"),
      p = i("UR81")
    let f = (0, r.YK)({
        manageHelp: {
          id: "settings.usage.credit.balance.autoReloadLabel.help",
          defaultMessage: "Automatically buy more credits when your balance drops below the minimum you set",
        },
        manage: { id: "settings.usage.credit.balance.autoReloadLabel", defaultMessage: "Automatic reload" },
        disable: { id: "settings.usage.credit.balance.automaticReload", defaultMessage: "Automatic reload" },
      }),
      v = { section: "usage", id: "usage-automatic-reload" },
      m = { ...v, title: f.manage, description: f.manageHelp },
      h = { ...v, title: f.disable },
      y = "702739930",
      w = (0, n.vU)(d.u, (e) => (0, o.Vc)(e)),
      b = (0, n.vU)(d.u, (e) => (0, o.bB)({ ...e, authMethod: "chatgpt" })),
      x = (0, n.un)(d.u, ({ get: e }) => {
        let { authMethod: t, authLoading: i, userId: n, authenticatedAccountId: r } = e(s.PO)
        if ("chatgpt" !== t || i || null == n || null == r) return null
        let o = (0, a.F7)(e(a.LI).data)
        if (o?.id !== r) return null
        let c = o.plan_type
        if ((0, p.Hw)(c)) return null
        let d = "personal" === o.structure,
          g = e(u.RS),
          { hasPlanCreditAccess: f } = (0, l.MQ)({ authMethod: t, plan: c, statsigClient: g ? null : e(u.M9) }),
          v = (0, l.E2)({ identityReady: !0, isStatsigLoading: g, isCurrentPersonalAccount: d, hasPlanCreditAccess: f })
            ? e(l.fQ, { accountId: r, userId: n }, { enabled: !1 }).data
            : null
        return {
          accountId: r,
          userId: n,
          canManageCreditSettings: f || v?.metadata?.enrollment_step === "enrolled",
          isCurrentPersonalAccount: d,
        }
      }),
      _ = (0, n.un)(d.u, ({ get: e }) => {
        let t = e(x)
        if (null == t) return null
        let { accountId: i, userId: n, canManageCreditSettings: r, isCurrentPersonalAccount: s } = t
        if (!r) {
          if (!s) return null
          let { data: t } = e(b, { accountId: i, userId: n, includePaymentMethod: !1 }, { enabled: !1 })
          return t?.isEnabled ? h : null
        }
        let { data: a } = e(w, i, { enabled: !1 }),
          o = (a?.payment_methods.length ?? 0) > 0,
          l =
            k({ canManageCreditSettings: r, hasPaymentMethodsInventory: null != a, hasSavedPaymentMethod: o }) &&
            e(g.H$, { layer: y, parameter: "enabled", disableExposureLog: !0 }),
          c = { canManageCreditSettings: r, canAddFirstPaymentMethod: l, hasSavedPaymentMethod: o },
          d = M(c) ? e(b, { accountId: i, userId: n, includePaymentMethod: !0 }, { enabled: !1 }).data : void 0
        return null != d && j(c, d) ? m : null
      })
    function k({ canManageCreditSettings: e, hasPaymentMethodsInventory: t, hasSavedPaymentMethod: i }) {
      return !1
    }
    function M({ canManageCreditSettings: e, canAddFirstPaymentMethod: t, hasSavedPaymentMethod: i }) {
      return e && !0
    }
    function j({ canManageCreditSettings: e, canAddFirstPaymentMethod: t, hasSavedPaymentMethod: i }, n) {
      return e && (i || t || (n?.isEnabled === !0 && (0, c.Zu)(n.autoReloadCreditDiscountPolicy)))
    }
    i.d(t, {}, { Cn: x, Ql: m, _K: j, bF: M, lb: _, pZ: h, pl: y, wO: k })
  },
  WXto(e, t, i) {
    var n = i("niyd"),
      r = i("fo2r"),
      s = i("AApV"),
      a = i("h6fL"),
      o = i("YitN"),
      l = i("Kwur"),
      c = i("OAko"),
      d = i("laUo"),
      u = i("smwl"),
      g = i("jdiu"),
      p = i("eFxf"),
      f = i("OWtl"),
      v = i("hZax"),
      m = i("UR81"),
      h = i("LjYy")
    let y = "3909937021",
      w = "1014047933",
      b = (0, r.vU)(f.u, (e) => ({
        queryKey: ["usage-limits-page-configs", e],
        queryFn: ({ signal: e }) => l.Request.safeGet("/pageConfigs/usage_limits", { signal: e }),
        staleTime: 3e4,
      })),
      x = (0, r.vU)(f.u, ({ accountId: e, userId: t }) => ({
        queryKey: ["student-codex-credit-enrollment", e, t],
        queryFn: ({ signal: e }) =>
          l.Request.safePost("/students/refresh_enrollment_status", {
            requestBody: { campaign_id: "student_codex_credits" },
            signal: e,
          }),
        staleTime: 6e4,
        retry: !1,
      }))
    function _({ authMethod: e, plan: t, statsigClient: i }) {
      let n = "chatgpt" === e && j(t) && null != i && (0, p.fV)(i, t)
      return { hasPlanCreditAccess: "chatgpt" === e && ((0, d.IH)(t) || n), isFreeOrGoCreditPurchaseEnabled: n }
    }
    function k({ identityReady: e, isStatsigLoading: t, isCurrentPersonalAccount: i, hasPlanCreditAccess: n }) {
      return !1
    }
    function M({
      authMethod: e,
      hasCreditBalance: t = !1,
      hasEnabledAutoReload: i = !1,
      isPersonalAccount: n = !1,
      plan: r,
      isFreeOrGoCreditPurchaseEnabled: s = !1,
      hasStudentCreditAccess: a = !1,
      isEnterpriseUsageSettingsEnabled: o = !1,
      isConsumerUsageAnalyticsEnabled: l = !1,
      isBusinessUsageDashboardEnabled: c = !1,
      canPurchaseBusinessCredits: u = !1,
      isBusinessWorkspaceOwner: g = !1,
    }) {
      let p = "chatgpt" === e,
        f = p && j(r) && s,
        v = p && ((0, d.IH)(r) || f || (n && a)),
        h = j(r),
        y = (0, m.uz)(r),
        w = v || (p && (0, m.Hw)(r) && (u || g)) || (p && ((h && t) || (n && i)))
      return {
        canManageCreditSettings: v,
        canViewCreditSettings: w,
        isUsageSettingsVisible:
          w || (p && h) || (p && (h || (0, m.Hw)(r)) && l) || (p && (0, m.Hw)(r) && c) || (p && y && o),
      }
    }
    function j(e) {
      return e === h.x.FREE || e === h.x.GO
    }
    i.d(
      t,
      {},
      {
        AH: function (e, t) {
          let i,
            l,
            d,
            p,
            f,
            h,
            S,
            A,
            R = (0, n.c)(27),
            { accountId: C, userId: N, authMethod: I, isLoading: P } = (0, a.As)(),
            T = (0, r.Ul)(null),
            E = "chatgpt" === I,
            q = (0, v.AS)(),
            U = (0, v.Zj)(y),
            O = (0, v.DR)(y),
            D = (0, v.XR)(),
            { data: G, isLoading: L, hasEverErrored: F } = (0, c.YL)(),
            { data: z, isLoading: $ } = (0, o.Us)(),
            B =
              E &&
              G?.id === C &&
              G?.structure === "workspace" &&
              "account-owner" === G.account_user_role &&
              (0, m.Hw)(G.plan_type),
            W = E && !D && (0, g.b0)({ accountId: C, currentAccount: G, statsigClient: q }),
            K = G?.plan_type ?? (!L || F ? z?.plan : void 0)
          R[0] !== E || R[1] !== K ? ((i = E && (0, m.Hw)(K)), (R[0] = E), (R[1] = K), (R[2] = i)) : (i = R[2])
          let V = i,
            H = (0, v.Zj)(!!V && w),
            Q = (0, v.DR)(V ? w : y)
          R[3] !== K ? ((l = j(K)), (R[3] = K), (R[4] = l)) : (l = R[4])
          let Z = l
          R[5] !== K ? ((d = (0, m.uz)(K)), (R[5] = K), (R[6] = d)) : (d = R[6])
          let X = d,
            { hasPlanCreditAccess: Y, isFreeOrGoCreditPurchaseEnabled: J } = _({
              authMethod: I,
              plan: K,
              statsigClient: D ? null : q,
            }),
            ee = G?.structure === "personal" && G.id === C
          !1 !== R[7] ? ((p = { enabled: !1 }), (R[7] = !1), (R[8] = p)) : (p = R[8])
          let { data: et, isLoading: ei } = (0, r._U)(b, C ?? null, p),
            en = k({
              identityReady: E && !P && null != N,
              isStatsigLoading: D,
              isCurrentPersonalAccount: ee,
              hasPlanCreditAccess: Y,
            }),
            er = en && "usage" === t,
            es = C ?? null,
            ea = N ?? null
          R[9] !== es || R[10] !== ea
            ? ((f = { accountId: es, userId: ea }), (R[9] = es), (R[10] = ea), (R[11] = f))
            : (f = R[11])
          let { data: eo, isPending: el } = (0, r._U)(x, f, { enabled: er }),
            ec = en && eo?.metadata?.enrollment_step === "enrolled",
            ed = Y || ec,
            eu = E && ee && !ed
          R[12] !== eu ? ((h = { enabled: eu }), (R[12] = eu), (R[13] = h)) : (h = R[13])
          let { data: eg, isLoading: ep } = (0, u.q7)(h),
            [ef, ev] = (0, s.useState)(null),
            em = eu && eg?.isEnabled === !0,
            eh = "usage" === t && eu && (em || ef === C) ? C : null
          ef !== eh && ev(eh)
          let ey = em || null != eh,
            ew = E && X && U,
            eb = E && !D && !("isNoop" in q),
            ex = V && !D && H,
            e_ = E && L && !F,
            ek = E && Z && D,
            eM = E && X && (D || O)
          R[14] !== E || R[15] !== Z || R[16] !== D || R[17] !== K
            ? ((S = E && (Z || (0, m.Hw)(K)) && D), (R[14] = E), (R[15] = Z), (R[16] = D), (R[17] = K), (R[18] = S))
            : (S = R[18])
          let ej = S,
            eS = V && (D || Q),
            eA = M({
              authMethod: I,
              hasCreditBalance: void 0 !== e && e,
              hasEnabledAutoReload: ey,
              isPersonalAccount: ee,
              plan: K,
              isFreeOrGoCreditPurchaseEnabled: J,
              hasStudentCreditAccess: ec,
              isEnterpriseUsageSettingsEnabled: ew,
              isConsumerUsageAnalyticsEnabled: eb,
              isBusinessUsageDashboardEnabled: ex,
              canPurchaseBusinessCredits: W,
              isBusinessWorkspaceOwner: B,
            }),
            eR = !0 === T || eA.isUsageSettingsVisible || !1,
            eC = ey ? eg : void 0,
            eN = P || (E && $) || e_ || ek || eM || ej || eS || (er && el) || (eu && ep && !eR)
          return (
            R[19] !== W || R[20] !== B || R[21] !== eR || R[22] !== K || R[23] !== eC || R[24] !== eN || R[25] !== eA
              ? ((A = {
                  autoReloadSettings: eC,
                  ...eA,
                  canPurchaseBusinessCredits: W,
                  isBusinessWorkspaceOwner: B,
                  isUsageSettingsVisible: eR,
                  isUsageSettingsAccessLoading: eN,
                  plan: K,
                }),
                (R[19] = W),
                (R[20] = B),
                (R[21] = eR),
                (R[22] = K),
                (R[23] = eC),
                (R[24] = eN),
                (R[25] = eA),
                (R[26] = A))
              : (A = R[26]),
            A
          )
        },
        E2: k,
        M7: j,
        MQ: _,
        fQ: x,
        jJ: M,
        t$: b,
      },
    )
  },
  Cm1Y(e, t, i) {
    var n = i("niyd"),
      r = i("OAko"),
      s = i("CSxw"),
      a = i("TL6G"),
      o = i("hZax"),
      l = i("vV6o")
    function c(e, t, i) {
      let r,
        s = (0, n.c)(5),
        a = void 0 === t ? "use_embedded_checkout" : t,
        l = void 0 !== i && i,
        c = (0, o.AS)()
      return (
        s[0] !== e || s[1] !== a || s[2] !== l || s[3] !== c
          ? ((r = (t) => d({ ...t, accountId: e, layerParameter: a, skipExperimentGate: l, statsigClient: c })),
            (s[0] = e),
            (s[1] = a),
            (s[2] = l),
            (s[3] = c),
            (s[4] = r))
          : (r = s[4]),
        r
      )
    }
    function d({
      accountId: e,
      currentPlan: t,
      getUrl: i,
      layerParameter: n = "use_embedded_checkout",
      skipExperimentGate: r = !1,
      state: c,
      statsigClient: u,
    }) {
      if ((0, s.$t)() || (!r && !(0, o.XM)(u, "1112993408").get(n, !1))) return !1
      let g = new URL(i())
      return (
        g.searchParams.set("source", "codex_app_embedded"),
        a.O1.dispatchHostMessage({
          type: "navigate-to-route",
          path: (0, l.Nn)({ accountId: e, currentPlan: t, url: g.toString() }),
          replace: !0,
          state: c,
        }),
        !0
      )
    }
    i.d(
      t,
      {},
      {
        Bl: d,
        ai: c,
        b6: function () {
          let { data: e } = (0, r.YL)()
          return c(e?.structure === "personal" ? "personal" : e?.id)
        },
      },
    )
  },
  NLdj(e, t, i) {
    var n = i("VSiS"),
      r = i("z1BV")
    function s({ serverState: e, discountExperience: t, maximumQuantity: i = r.X6 }) {
      if ("legacy" === t.kind) return (0, r.OD)(e)
      let n = (0, r.sA)(e.rechargeThreshold ?? "") || String(125),
        a = (0, r.sA)(e.rechargeTarget ?? "")
      if (a.length > 0) return a
      if ("active" === t.kind) return (0, r.OD)(e)
      let o = Number.parseInt(n, 10),
        l = t.tiers
          .filter((e) => e.minimum_quantity > 1 && (!Number.isFinite(o) || o + e.minimum_quantity <= i))
          .reduce((e, t) => (null == e ? t.minimum_quantity : Math.min(e, t.minimum_quantity)), null)
      return null != l && Number.isFinite(o) ? String(o + l) : (0, r.OD)(e)
    }
    function a({ discountOffer: e, isEnablingAutoReload: t, payload: i }) {
      return t && e?.auto_reload != null ? { ...i, enroll_in_auto_reload_discount: !0 } : i
    }
    i.d(
      t,
      { Ij: () => s, KM: () => a, ZT: () => n.ZT, Zu: () => n.Zu, _3: () => n._3 },
      {
        vI: function ({ autoTopUpSettings: e, hasPaymentMethod: t, isManageAutoReload: i }) {
          return !t && (!i || null != e) && !(e?.isEnabled === !0 && (0, n.Zu)(e.autoReloadCreditDiscountPolicy))
        },
      },
    )
  },
  jdiu(e, t, i) {
    var n = i("am1R"),
      r = i("fo2r"),
      s = i("meUz"),
      a = i("CSxw"),
      o = i("aTcy"),
      l = i("Ot7V"),
      c = i("SGsN"),
      d = i("Cm1Y"),
      u = i("DAA7"),
      g = i("svjy"),
      p = i("OWtl"),
      f = i("hZax"),
      v = i("kK7d"),
      m = i("UR81"),
      h = i("z1BV"),
      y = i("eFxf")
    let w = (0, r.aP)(p.u, ({ scope: e }) => ({
        mutationKey: ["business-credit-checkout"],
        mutationFn: async (e) => {
          if (!x(e)) return null
          let { offer: t } = await v.CodexRequest.safeGet("/subscriptions/credits/discount-offer", {
              signal: AbortSignal.timeout(2e3),
            }),
            i = Math.floor((0, h.cu)(e.statsigClient.getDynamicConfig(h.WU).value) / h.TR) * h.TR
          if (i < h.TR) throw Error("Credit purchase quantity is unavailable")
          let r = (0, n.ah)({
            audience: "workspace",
            minimumCreditQuantity: h.TR,
            maximumCreditQuantity: i,
            creditQuantityStep: h.TR,
            presetCreditQuantities: [i],
            offer: t,
          })
          if (null == r) throw Error("Credit purchase quantity is unavailable")
          return v.CodexRequest.safePost("/payments/checkout", {
            additionalHeaders: { "x-credit-checkout-request-intent": "foreground" },
            requestBody: {
              checkout_source: "codex_app_embedded",
              ...(0, n.CH)({
                accountId: e.accountId,
                quantity: r,
                discountOfferId: t?.offer_id,
                checkoutUiMode: null != t || (0, y.c3)(e.statsigClient, "workspace") ? "custom" : "redirect",
                entryPoint: "credit_purchase_modal",
                billingDetails: void 0,
                cancelUrl: `${s.WaA}?source=codex_app_embedded`,
              }),
            },
          })
        },
        onSuccess: (e, t) => {
          null != e &&
            x(t) &&
            ("tag" in e && "custom_checkout_session" === e.tag
              ? (0, d.Bl)({
                  accountId: t.accountId,
                  getUrl: () => new URL(`/checkout/${e.processor_entity}/${e.checkout_session_id}`, s.WaA).toString(),
                  layerParameter: "use_embedded_credit_checkout",
                  skipExperimentGate: !0,
                  statsigClient: t.statsigClient,
                })
              : null != e.url && (0, l.E0)({ href: e.url, initiator: "open_in_browser_bridge" }))
        },
        onError: () => {
          e.get(c.Id).danger(
            e
              .get(g.g)
              .formatMessage({
                id: "codex.businessCreditCheckout.failed",
                defaultMessage: "Could not open checkout. Try again",
                description:
                  "Error toast when a Business workspace owner's Buy credits action cannot prepare checkout in Codex. No purchase has been made and the owner can retry.",
              }),
            { errorAnalytics: { toastId: "codex.businessCreditCheckout.failed" } },
          )
        },
      })),
      b = (0, r.un)(p.u, ({ get: e }) => e(w).isPending)
    function x({ accountId: e, currentAccount: t, statsigClient: i }) {
      return (
        null != e &&
        t?.id === e &&
        "workspace" === t.structure &&
        "account-owner" === t.account_user_role &&
        (0, m.Hw)(t.plan_type) &&
        !(0, a.$t)() &&
        i.getContext().user.customIDs?.workspace_id === e &&
        (0, f.XM)(i, "4062279831").get("enable_embedded_credit_checkout", !1)
      )
    }
    i.d(
      t,
      {},
      {
        b0: x,
        jc: b,
        nZ: function ({ scope: e, event: t, navigateToPurchase: i, ...n }) {
          if (!(null != n.accountId && i("https://chatgpt.com/pricing/credits?audience=workspace", t))) {
            if (null != n.accountId && x(n)) {
              t?.preventDefault()
              let i = e.get(w)
              i.isPending || i.mutateAsync({ ...n, accountId: n.accountId }).catch(() => void 0)
              return
            }
            ;(0, y.Zq)(t)
          }
        },
        qe: async function ({ scope: e, event: t, userEmail: i, ...n }) {
          let r = o.DH
          if (null != n.accountId && n.currentAccount?.id === n.accountId && (0, m.Hw)(n.currentAccount.plan_type)) {
            let e = new URL(o.SL)
            ;(e.searchParams.set("workspace_id", n.accountId), i && e.searchParams.set("search", i), (r = e.toString()))
          }
          let s = (0, u.lU)(e, r, n.accountId)
          null != s && t.preventDefault()
          let a = null == s ? null : await s
          null != a
            ? (0, l.PQ)({ event: t, href: a, initiator: "open_in_browser_bridge", openTarget: "external-browser" })
            : x(n) &&
                (0, d.Bl)({
                  accountId: n.currentAccount?.id,
                  getUrl: () => r,
                  skipExperimentGate: !0,
                  statsigClient: n.statsigClient,
                })
              ? t.preventDefault()
              : (0, l.PQ)({ event: t, href: r, initiator: "open_in_browser_bridge" })
        },
      },
    )
  },
  z1BV(e, t, i) {
    var n = i("am1R"),
      r = i("nhAI")
    let s = [500, 1e3, 2e3],
      a = n.vx.creditQuantityStep,
      o = "credit_purchase_quantity_max"
    function l(e) {
      let t = p(e)
      switch (t.kind) {
        case "missing":
          return "missing"
        case "invalid":
          return "not-whole-number"
        case "valid":
          return t.value < 125 ? "below-minimum" : null
      }
    }
    function c({ minimumBalance: e, targetBalance: t, maximumQuantity: i = 25e4, persistedTargetBalance: n = null }) {
      let r = l(t)
      if (null != r) return r
      let s = p(e),
        a = p(t),
        o = p(n ?? "")
      return "valid" === a.kind && a.value > i && ("valid" !== o.kind || a.value !== o.value)
        ? "above-maximum"
        : "valid" === s.kind && "valid" === a.kind && a.value - s.value < 125
          ? "target-balance-below-minimum"
          : null
    }
    function d(e) {
      return (0, r.mZ)({
        amountPerCredit: e?.amountPerCredit ?? null,
        minorUnitExponent: e?.minorUnitExponent ?? null,
        ...n.vx,
      })
    }
    function u({ monthlyLimit: e, targetBalance: t }) {
      let i = p(e),
        n = p(t)
      switch (i.kind) {
        case "missing":
          return null
        case "invalid":
          return "not-whole-number"
        case "valid":
          if ("valid" === n.kind && i.value < n.value) return "monthly-limit-below-target"
          return null
      }
    }
    function g(e) {
      return e?.trim() ?? ""
    }
    function p(e) {
      let t = g(e)
      return 0 === t.length
        ? { kind: "missing" }
        : /^\d+$/.test(t)
          ? { kind: "valid", value: Number.parseInt(t, 10) }
          : { kind: "invalid" }
    }
    i.d(
      t,
      {},
      {
        DH: l,
        E: function ({
          minimumBalance: e,
          targetBalance: t,
          monthlyLimit: i,
          maximumQuantity: n = 25e4,
          persistedTargetBalance: r = null,
        }) {
          if (
            null != l(e) ||
            null != c({ minimumBalance: e, targetBalance: t, maximumQuantity: n, persistedTargetBalance: r }) ||
            null != u({ monthlyLimit: i, targetBalance: t })
          )
            return null
          let s = Number.parseInt(g(e), 10),
            a = Number.parseInt(g(t), 10),
            o = g(i)
          return {
            recharge_threshold: String(s),
            recharge_target: String(a),
            recharge_monthly_limit: o.length > 0 ? o : null,
          }
        },
        Eb: function (e, t) {
          let i = e.formatToParts(123456789.1),
            n = i.filter((e) => "integer" === e.type)
          return {
            currencySymbol: i.find((e) => "currency" === e.type)?.value,
            decimalSeparator:
              i.find((e) => "decimal" === e.type)?.value ??
              t.formatToParts(1.1).find((e) => "decimal" === e.type)?.value ??
              ".",
            groupSeparator: i.find((e) => "group" === e.type)?.value,
            primaryGroupSize: Array.from(n.at(-1)?.value ?? "").length,
            secondaryGroupSize: Array.from(n.at(-2)?.value ?? "").length,
            digitMap: new Map(Array.from({ length: 10 }, (e, i) => [t.format(i), String(i)])),
          }
        },
        OD: function (e) {
          if (!e.isEnabled) return String(s[0])
          let t = p(e.rechargeTarget ?? "")
          return "valid" !== t.kind ? String(s[0]) : String(t.value)
        },
        TR: a,
        VN: function (e) {
          return e.isEnabled && null != e.rechargeMonthlyLimit ? g(e.rechargeMonthlyLimit) : ""
        },
        WU: "2414703414",
        X6: 25e4,
        XD: u,
        Yc: d,
        cu: function (e) {
          let t = null != e && o in e ? e[o] : void 0
          return (0, n.qK)(t)
        },
        e1: function ({ value: e, pricingInfo: t }) {
          let i = p(e)
          switch (i.kind) {
            case "missing":
              return "missing"
            case "invalid":
              return "not-whole-number"
            case "valid":
              if (i.value < d(t)) return "below-minimum"
              return i.value % a == 0 ? null : "invalid-increment"
          }
        },
        e9: function ({ payload: e, serverState: t }) {
          let i = {}
          return (
            e.recharge_threshold !== t.rechargeThreshold && (i.recharge_threshold = e.recharge_threshold),
            e.recharge_target !== t.rechargeTarget && (i.recharge_target = e.recharge_target),
            void 0 !== e.recharge_monthly_limit &&
              e.recharge_monthly_limit !== t.rechargeMonthlyLimit &&
              (i.recharge_monthly_limit = e.recharge_monthly_limit),
            void 0 !== e.payment_method_id && (i.payment_method_id = e.payment_method_id),
            i
          )
        },
        eV: function ({ isEnabled: e, serverState: t, savePayload: i }) {
          return e
            ? null == i
              ? null
              : t.isEnabled
                ? i.recharge_threshold !== t.rechargeThreshold ||
                  i.recharge_target !== t.rechargeTarget ||
                  i.recharge_monthly_limit !== t.rechargeMonthlyLimit
                  ? "update"
                  : null
                : "enable"
            : t.isEnabled
              ? "disable"
              : null
        },
        ep: c,
        et: s,
        gp: function ({ value: e, pricingInfo: t, format: i }) {
          let { currencySymbol: n, decimalSeparator: r, digitMap: s, groupSeparator: a } = i,
            [o = "", l = "", ...c] = Array.from(
              (null == n ? e : e.replace(n, "")).replace(/\p{Bidi_Control}/gu, "").trim(),
              (e) => s.get(e) ?? e,
            )
              .join("")
              .split(r)
          if (c.length > 0 || !/^\d*$/.test(l)) return null
          let d = null == a ? [o] : o.split("" === a.trim() ? /[ \u00a0\u202f]/u : a)
          if (d.length > 1) {
            let { primaryGroupSize: e, secondaryGroupSize: t } = i,
              [n = ""] = d
            if (0 === n.length || n.length > t || d.at(-1)?.length !== e || d.slice(1, -1).some((e) => e.length !== t))
              return null
          }
          let u = d.join("")
          if (!/^\d*$/.test(u)) return null
          let g = Number.parseFloat(u + "." + l)
          return null == t || t.amountPerCredit <= 0 || !Number.isFinite(g) || g <= 0 ? null : g / t.amountPerCredit
        },
        k0: function (e) {
          if (null == e) return null
          let t = Math.round(e)
          return 1e-6 >= Math.abs(e - t) ? String(t) : null
        },
        ph: function (e) {
          if (!e.isEnabled) return String(125)
          let t = p(e.rechargeThreshold ?? "")
          return "valid" !== t.kind ? String(125) : String(t.value)
        },
        sA: g,
      },
    )
  },
  eFxf(e, t, i) {
    i.d(t, {
      ZK: () => v,
      CM: () => p,
      ZL: () => f,
      Ih: () => m,
      Gl: () => g,
      c3: () => h,
      fV: () => y,
      uS: () => w,
      FF: () => b,
      Zq: () => _,
      tU: () => x,
    })
    var n = i("mBJV"),
      r = i("iRMi"),
      s = i("aTcy"),
      a = i("Ot7V"),
      o = i("yGJW"),
      l = i("hZax"),
      c = i("ilGw"),
      d = i("LjYy"),
      u = i("meUz")
    function g(e, { autoTopUpEnabled: t, source: i } = {}) {
      let n = new URL((0, c.E)(`${u.WaA}/purchase/credits`))
      return (
        n.searchParams.set("quantity", e),
        "unknown" === n.searchParams.get("source") && n.searchParams.set("source", "codex"),
        null != i && n.searchParams.set("source", i),
        !1 === t && n.searchParams.set("auto_top_up_enabled", "false"),
        n.toString()
      )
    }
    let p = {
        personal: { checkout: "2336405413", paypal: "2336405413" },
        workspace: { checkout: "3431030460", paypal: "2924753366" },
      },
      f = "3291298264",
      v = "allow_free_users_to_use_credits"
    function m(e) {
      h(e, "workspace")
    }
    function h(e, t) {
      return (0, l.XM)(e, p[t].checkout, { disableExposureLog: !1 }).get("is_custom_checkout_enabled", !1)
    }
    function y(e, t) {
      return (t === d.x.FREE || t === d.x.GO) && !0 === (0, l.XM)(e, f, { disableExposureLog: !0 }).get(v, !1)
    }
    function w(e, { audience: t, checkoutKind: i, entryPoint: n }) {
      ;(0, o.yy)(e, r.CodexCreditPurchaseButtonClicked, { audience: t, checkoutKind: i, entryPoint: n })
    }
    function b(e) {
      w(e, { audience: "personal", checkoutKind: "standalone_credit", entryPoint: "credit_reload_dialog" })
      try {
        ;(0, o.yy)(e, n.tzi, {
          checkoutKind: "standalone_credit",
          entryPoint: "credit_reload_dialog",
          checkoutOriginProductExperience: "codex",
          checkoutOriginDeliverySurface: void 0,
        })
      } catch {}
    }
    function x(e, t) {
      k(e, t)
    }
    function _(e) {
      k(s.pL, e)
    }
    function k(e, t) {
      null != t
        ? (0, a.PQ)({ event: t, href: (0, c.E)(e), initiator: "open_in_browser_bridge" })
        : (0, a.E0)({ href: (0, c.E)(e), initiator: "open_in_browser_bridge" })
    }
  },
  S5NB(e, t, i) {
    let n = (0, i("H5Qk").YK)({
      title: { id: "restricted.cloudComputer.title", defaultMessage: "Cloud computer" },
      cookies: { id: "restricted.cloudComputer.cookies", defaultMessage: "ChatGPT Work cookies" },
      cookiesDescription: {
        id: "restricted.cloudComputer.cookies.description",
        defaultMessage: "Remove cookies saved by ChatGPT Work",
      },
      approvalsDescription: {
        id: "restricted.cloudComputer.approvals.description",
        defaultMessage: "Choose whether ChatGPT Work asks before opening websites. Applies only to ChatGPT Work.",
      },
      approvals: { id: "restricted.cloudComputer.approvals", defaultMessage: "ChatGPT Work website approvals" },
    })
    i.d(t, {}, { P: n })
  },
  Sptq(e, t, i) {
    var n = i("fo2r"),
      r = i("OFP1"),
      s = i("S7UE"),
      a = i("KH2l"),
      o = i("aeqi"),
      l = i("GaA7"),
      c = i("OWtl")
    let d = (0, n.i1)(c.u, (e, { get: t }) => {
        let i = t(r.xm),
          n = t(a.Ot) ? t(s.u) : null,
          c = l.appServices?.lsp != null && t(o.P7)
        return {
          navigation: { visible: !0 === c, pending: "panel" === e && null == c },
          cloud: { visible: "allowed" === i.status, pending: "loading" === i.status, error: "error" === i.status },
          app: { visible: n?.status === "allowed", pending: n?.status === "loading", error: n?.status === "error" },
        }
      }),
      u = (0, n.un)(c.u, ({ get: e }) => e(d, "panel")),
      g = (0, n.un)(c.u, ({ get: e }) => e(d, "search"))
    i.d(t, {}, { T: u, z: g })
  },
  uMwG(e, t, i) {
    var n = i("niyd"),
      r = i("V6y6"),
      s = i("wBBm"),
      a = i("fo2r"),
      o = i("jwbD"),
      l = i("SPnB"),
      c = i("CWeU"),
      d = i("OFP1"),
      u = i("h6fL"),
      g = i("GaA7"),
      p = i("OWtl"),
      f = i("OMIV"),
      v = i("rvFo"),
      m = i("kK7d")
    let h = (0, a.un)(p.u, ({ get: e }) => {
      let { authMethod: t, authLoading: i } = e(c.PO),
        n = (0, o.TE)(t),
        r = e(f.JW, "2826489636"),
        s = (i || n) && e(f.JW, "1168186395") && e(f.JW, "3816307151"),
        a = s ? e(d.L5) : null,
        l = s && (void 0 === a ? void 0 : (a?.cloudAccess ?? !0))
      return { cloudInstructionsEnabled: l, unifiedInstructions: r || l }
    })
    function y(e) {
      return ["cloud-user-preferences", e]
    }
    function w(e) {
      return (0, a.Ul)(l.o8)
    }
    let b = (0, a.vU)(p.u, (e) => ({
        queryKey: y(e),
        queryFn: ({ signal: e }) => m.CodexRequest.safeGet("/wham/settings/user", { signal: e }),
        enabled: null != e,
        retry: !1,
        staleTime: v.D.FIVE_MINUTES,
      })),
      x = (0, a.vU)(p.u, ({ accountId: e, userId: t }) => ({
        queryKey: ["cloud-preferences-config", e, t],
        queryFn: () => m.CodexRequest.safeGet("/wham/settings/configs/user-preferences"),
        enabled: null != e && null != t,
        retry: !1,
        staleTime: v.D.FIVE_MINUTES,
      }))
    i.d(
      t,
      {},
      {
        $g: x,
        Gn: h,
        If: w,
        Zl: function () {
          let e,
            t = (0, n.c)(3),
            { accountId: i, userId: r } = (0, u.As)()
          return (
            t[0] !== i || t[1] !== r
              ? ((e = { accountId: i, userId: r }), (t[0] = i), (t[1] = r), (t[2] = e))
              : (e = t[2]),
            (0, a._U)(x, e)
          )
        },
        ky: b,
        sN: function () {
          let e,
            t,
            i,
            a,
            o,
            l = (0, n.c)(13),
            { accountId: c, userId: d } = (0, u.As)(),
            p = w(d),
            f = (0, r.jE)()
          return (
            l[0] !== c || l[1] !== p
              ? ((e = ["update-cloud-user-preferences", c, p]),
                (t = (e) => {
                  if (null == c || null == p) throw Error("Sign in to update preferences")
                  return m.CodexRequest.safePatch("/wham/settings/user", {
                    expectedIdentity: { accountId: c, userId: p },
                    requestBody: e,
                  })
                }),
                (l[0] = c),
                (l[1] = p),
                (l[2] = e),
                (l[3] = t))
              : ((e = l[2]), (t = l[3])),
            l[4] !== p ? ((i = () => ({ queryKey: y(p) })), (l[4] = p), (l[5] = i)) : (i = l[5]),
            l[6] !== f
              ? ((a = async (e, t, i) => {
                  null != i &&
                    ((void 0 !== t.custom_instructions ||
                      void 0 !== t.communication_guide ||
                      void 0 !== t.communication_guide_enabled) &&
                      (await (g.appServices?.queryCache ?? g.appServices?.clientCoordination)?.invalidateQueryCache({
                        queryKey: [...i.queryKey],
                      })),
                    f.setQueryData(i.queryKey, e))
                }),
                (l[6] = f),
                (l[7] = a))
              : (a = l[7]),
            l[8] !== e || l[9] !== t || l[10] !== i || l[11] !== a
              ? ((o = { mutationKey: e, mutationFn: t, onMutate: i, onSuccess: a }),
                (l[8] = e),
                (l[9] = t),
                (l[10] = i),
                (l[11] = a),
                (l[12] = o))
              : (o = l[12]),
            (0, s.n)(o)
          )
        },
        wJ: function () {
          let { userId: e } = (0, u.As)(),
            t = w(e)
          return (0, a._U)(b, t)
        },
      },
    )
  },
  VbfX(e, t, i) {
    var n = i("fo2r"),
      r = i("H5Qk"),
      s = i("SPnB"),
      a = i("KH2l"),
      o = i("hXam"),
      l = i("WrZv"),
      c = i("Htvp"),
      d = i("uSFS"),
      u = i("OWtl"),
      g = i("Sptq"),
      p = i("DDOY"),
      f = i("jBHQ"),
      v = i("O666"),
      m = i("uMwG")
    let h = "579168209",
      y = ["pr_open", "every_push", "smart_detect"],
      w = ["critical", "high", "medium", "low"],
      b = { section: "code-review", searchParams: { tab: "cloud" } },
      x = { section: "code-review", searchParams: { tab: "app" } },
      _ = (0, r.YK)({
        automatic: { id: "settings.codeReview.personal.autoReview.label", defaultMessage: "Automatic review" },
        automaticDescription: {
          id: "settings.codeReview.personal.autoReview.description",
          defaultMessage:
            "If a repository\u2019s review setting differs from your personal preference, the repository setting takes priority",
        },
        trigger: { id: "settings.codeReview.personal.trigger.label", defaultMessage: "Review trigger" },
        triggerDescription: {
          id: "settings.codeReview.personal.trigger.description",
          defaultMessage: "Choose when ChatGPT should review your pull requests",
        },
        exhaustive: { id: "settings.codeReview.personal.exhaustive.label", defaultMessage: "Exhaustive code review" },
        exhaustiveDescription: {
          id: "settings.codeReview.personal.exhaustive.description",
          defaultMessage: "Keep looking for findings until ChatGPT stops finding new issues",
        },
        credits: { id: "settings.codeReview.personal.credits.label", defaultMessage: "Use credits for reviews" },
        creditsDescription: {
          id: "settings.codeReview.personal.credits.description",
          defaultMessage: "Allow credits to be consumed for reviews after rate limits",
        },
        automaticSecurity: {
          id: "settings.codeReview.security.autoReview.label",
          defaultMessage: "Automatic security review",
        },
        automaticSecurityDescription: {
          id: "settings.codeReview.security.autoReview.description",
          defaultMessage:
            "If a repository\u2019s review setting differs from your personal preference, the repository setting takes priority",
        },
        securityTrigger: {
          id: "settings.codeReview.security.trigger.label",
          defaultMessage: "Security review trigger",
        },
        securityTriggerDescription: {
          id: "settings.codeReview.security.trigger.description",
          defaultMessage: "Choose when Codex should review your pull requests for security",
        },
        automaticSeverity: {
          id: "settings.codeReview.security.autoSeverity.label",
          defaultMessage: "Minimum automatic review reporting severity",
        },
        automaticSeverityDescription: {
          id: "settings.codeReview.security.autoSeverity.description",
          defaultMessage: "Choose the lowest severity reported for automated reviews",
        },
        manualSeverity: {
          id: "settings.codeReview.security.manualSeverity.label",
          defaultMessage: "Minimum manual review reporting severity",
        },
        manualSeverityDescription: {
          id: "settings.codeReview.security.manualSeverity.description",
          defaultMessage: "Choose the lowest severity reported for reviews requested with @codex",
        },
        securityCredits: {
          id: "settings.codeReview.security.credits.label",
          defaultMessage: "Use credits for security reviews",
        },
        triggerOption: {
          id: "settings.codeReview.repository.trigger.option",
          defaultMessage:
            "{value, select, personal {Follow personal preferences} pr_open {On PR open} every_push {On every push} smart_detect {Smart detect (Experimental)} code_review {Whenever code review runs} other {Unknown}}",
        },
        severityOption: {
          id: "settings.codeReview.repository.severity.option.v2",
          defaultMessage:
            "{value, select, critical {Critical} high {High} medium {Medium} low {Low} inherit {Use repository setting} other {Unknown}}",
        },
        linkTarget: { id: "settings.codeReview.githubLinks.label", defaultMessage: "Open review links in" },
        copyLinkTarget: {
          id: "settings.codeReview.copyLinkTarget.label",
          defaultMessage: "Copy links from Code Review as",
        },
        provider: { id: "settings.codeReview.provider.label", defaultMessage: "Review provider" },
        github: { id: "settings.codeReview.provider.github", defaultMessage: "GitHub" },
        gitlab: { id: "settings.codeReview.provider.gitlab", defaultMessage: "GitLab" },
        codeReviewTab: { id: "settings.codeReview.githubLinks.codeReviewTab", defaultMessage: "Code Review Tab" },
        browserSettings: {
          id: "settings.codeReview.reviewLinks.followBrowserSettings",
          defaultMessage: "Follow Browser Settings",
        },
        inAppCodeReview: { id: "settings.codeReview.reviewLinks.codeReview", defaultMessage: "Code Review" },
        providerWebsite: { id: "settings.codeReview.reviewLinks.providerWebsite", defaultMessage: "Provider website" },
      }),
      k = (0, r.YK)({
        chatgpt: { id: "settings.codeReview.copyLinkTarget.chatgpt", defaultMessage: "ChatGPT link" },
        provider: { id: "settings.codeReview.copyLinkTarget.provider", defaultMessage: "Provider link" },
      })
    function M() {
      return { "code-review-tab": _.codeReviewTab, github: _.browserSettings }
    }
    let j = {
        automatic: { ...b, id: "automatic-code-review", title: _.automatic, description: _.automaticDescription },
        trigger: {
          ...b,
          id: "code-review-trigger",
          title: _.trigger,
          description: _.triggerDescription,
          options: y.map((e) => ({ ..._.triggerOption, values: { value: e } })),
        },
        exhaustive: { ...b, id: "exhaustive-code-review", title: _.exhaustive, description: _.exhaustiveDescription },
        credits: { ...b, id: "code-review-credits", title: _.credits, description: _.creditsDescription },
        automaticSecurity: {
          ...b,
          id: "automatic-security-review",
          title: _.automaticSecurity,
          description: _.automaticSecurityDescription,
        },
        securityTrigger: {
          ...b,
          id: "security-review-trigger",
          title: _.securityTrigger,
          description: _.securityTriggerDescription,
        },
        automaticSeverity: {
          ...b,
          id: "automatic-security-severity",
          title: _.automaticSeverity,
          description: _.automaticSeverityDescription,
          options: w.map((e) => ({ ..._.severityOption, values: { value: e } })),
        },
        manualSeverity: {
          ...b,
          id: "manual-security-severity",
          title: _.manualSeverity,
          description: _.manualSeverityDescription,
          options: w.map((e) => ({ ..._.severityOption, values: { value: e } })),
        },
        securityCredits: {
          ...b,
          id: "security-review-credits",
          title: _.securityCredits,
          description: (0, r.zR)({
            id: "settings.codeReview.security.credits.description",
            defaultMessage:
              "Security reviews use this account's shared Codex allowance. Turn this on to use credits after that allowance runs out. This also applies to 'Review Everyone' security reviews you've enabled. <link>View usage</link>.",
          }),
          descriptionSearchValues: { link: p.hr },
        },
        linkTarget: { ...x, id: "code-review-link-target", title: _.linkTarget },
        collapseTestFiles: {
          ...x,
          id: "code-review-collapse-test-files",
          title: c.p,
          description: (0, r.zR)({
            id: "settings.codeReview.collapseTestFiles.description",
            defaultMessage: "Turn off to see test diffs expanded when you open a review",
          }),
        },
        copyLinkTarget: {
          ...x,
          id: "code-review-copy-link-target",
          title: _.copyLinkTarget,
          options: Object.values(k),
        },
        provider: { ...x, id: "code-review-provider", title: _.provider },
        instructions: { ...x, id: "personal-code-review-instructions", title: o._.title },
      },
      S = (0, n.un)(u.u, ({ get: e }) => {
        let t = e(g.z),
          i = []
        if ((t.navigation.visible && i.push(l.dP, l.f_, ...l.Qh.map(({ entry: e }) => e)), t.app.visible)) {
          let t = e(v.H$, { layer: "2115119119", parameter: "enabled", disableExposureLog: !0 })
          ;(i.push({ ...j.linkTarget, options: Object.values(M()) }),
            e(f.P, a.m6) && i.push(j.copyLinkTarget),
            i.push(j.collapseTestFiles, { ...j.provider, options: A(t).map((e) => _[e]) }, j.instructions))
        }
        if (!t.cloud.visible) return i
        let { userId: n, authenticatedAccountId: r, authLoading: o } = e(s.PO),
          c = e(s.o8)
        if (o || null == c) return i
        let u = e(m.ky, c, { enabled: !1 }).data
        if (null == u) return i
        i.push(j.automatic, j.trigger, j.exhaustive)
        let p = e(d.Cn)?.canManageCreditSettings === !0
        if ((p && i.push(j.credits), null == u.security_review)) return i
        let y = u.security_review.trigger_policy ?? "code_review"
        i.push(
          j.automaticSecurity,
          { ...j.securityTrigger, options: R(e(f.P, h), y).map((e) => ({ ..._.triggerOption, values: { value: e } })) },
          j.automaticSeverity,
          j.manualSeverity,
        )
        let w = e(m.$g, { accountId: r, userId: n }, { enabled: !1 }).data
        return (
          C(p, w?.security_review_credits_available, u.allow_credits_for_security_reviews) && i.push(j.securityCredits),
          i
        )
      })
    function A(e) {
      return e ? ["github", "gitlab"] : ["github"]
    }
    function R(e, t) {
      return e || "smart_detect" === t
        ? ["pr_open", "every_push", "smart_detect", "code_review"]
        : ["pr_open", "every_push", "code_review"]
    }
    function C(e, t, i) {
      return e && null != i && (!0 === t || !0 === i)
    }
    i.d(t, {}, { Cx: h, Eh: R, Jd: y, Mv: j, OL: k, a6: M, cH: S, e8: C, fG: A, fz: w, gt: _ })
  },
  u5Xi(e, t, i) {
    var n = i("alUj"),
      r = i("niyd"),
      s = i("AApV"),
      a = i("Uokk"),
      o = i("MrQ5"),
      l = i("F0xz"),
      c = i("pO0d"),
      d = i("BSnr"),
      u = i("AWNZ"),
      g = i("QyE3"),
      p = i("ZEx5"),
      f = i("VbfX")
    function v(e) {
      let t,
        i,
        s,
        a,
        o,
        l = (0, r.c)(10)
      return (
        l[0] !== e
          ? (({ label: i, description: t, ...s } = e), (l[0] = e), (l[1] = t), (l[2] = i), (l[3] = s))
          : ((t = l[1]), (i = l[2]), (s = l[3])),
        l[4] !== s ? ((a = (e) => (0, n.jsx)(m, { ...s, ...e })), (l[4] = s), (l[5] = a)) : (a = l[5]),
        l[6] !== t || l[7] !== i || l[8] !== a
          ? ((o = (0, n.jsx)(u.ic, { label: i, description: t, control: a })),
            (l[6] = t),
            (l[7] = i),
            (l[8] = a),
            (l[9] = o))
          : (o = l[9]),
        o
      )
    }
    function m(e) {
      let t,
        i,
        a,
        l,
        c,
        d,
        u,
        p,
        f,
        v,
        m,
        y,
        w,
        b,
        x = (0, r.c)(40)
      x[0] !== e
        ? (({ value: u, options: l, disabled: i, onChange: a, renderLabel: d, renderDescription: c, ...t } = e),
          (x[0] = e),
          (x[1] = t),
          (x[2] = i),
          (x[3] = a),
          (x[4] = l),
          (x[5] = c),
          (x[6] = d),
          (x[7] = u))
        : ((t = x[1]), (i = x[2]), (a = x[3]), (l = x[4]), (c = x[5]), (d = x[6]), (u = x[7]))
      let _ = (0, s.useId)(),
        k = null == c ? void 0 : "panelWide",
        M = null == t["aria-labelledby"] ? void 0 : `${t["aria-labelledby"]} ${_}`
      if (
        (x[8] !== t || x[9] !== _
          ? ((p = null == t["aria-label"] ? t["aria-describedby"] : [t["aria-describedby"], _].filter(h).join(" ")),
            (x[8] = t),
            (x[9] = _),
            (x[10] = p))
          : (p = x[10]),
        x[11] !== d || x[12] !== u ? ((f = d(u)), (x[11] = d), (x[12] = u), (x[13] = f)) : (f = x[13]),
        x[14] !== f || x[15] !== _
          ? ((v = (0, n.jsx)("span", { id: _, children: f })), (x[14] = f), (x[15] = _), (x[16] = v))
          : (v = x[16]),
        x[17] !== t || x[18] !== i || x[19] !== M || x[20] !== p || x[21] !== v
          ? ((m = (0, n.jsx)(g.vg, { ...t, "aria-labelledby": M, "aria-describedby": p, disabled: i, children: v })),
            (x[17] = t),
            (x[18] = i),
            (x[19] = M),
            (x[20] = p),
            (x[21] = v),
            (x[22] = m))
          : (m = x[22]),
        x[23] !== a || x[24] !== l || x[25] !== c || x[26] !== d)
      ) {
        let e
        ;(x[28] !== a || x[29] !== c || x[30] !== d
          ? ((e = (e) =>
              (0, n.jsx)(o.ms.RadioItem, { value: e, onSelect: () => a(e), SubText: c?.(e), children: d(e) }, e)),
            (x[28] = a),
            (x[29] = c),
            (x[30] = d),
            (x[31] = e))
          : (e = x[31]),
          (y = l.map(e)),
          (x[23] = a),
          (x[24] = l),
          (x[25] = c),
          (x[26] = d),
          (x[27] = y))
      } else y = x[27]
      return (
        x[32] !== y || x[33] !== u
          ? ((w = (0, n.jsx)(o.ms.RadioGroup, { value: u, children: y })), (x[32] = y), (x[33] = u), (x[34] = w))
          : (w = x[34]),
        x[35] !== i || x[36] !== k || x[37] !== m || x[38] !== w
          ? ((b = (0, n.jsx)(o.Ab, { contentWidth: k, disabled: i, triggerButton: m, children: w })),
            (x[35] = i),
            (x[36] = k),
            (x[37] = m),
            (x[38] = w),
            (x[39] = b))
          : (b = x[39]),
        b
      )
    }
    function h(e) {
      return null != e
    }
    function y(e) {
      return (0, n.jsx)(a.A, {
        id: "settings.codeReview.repository.scope.option",
        defaultMessage: "{scope, select, everyone {All PRs} team {Team PRs} other {Follow personal preferences}}",
        values: { scope: e },
      })
    }
    i.d(
      t,
      {},
      {
        CA: function (e) {
          let t,
            i,
            s,
            a,
            o,
            l = (0, r.c)(10)
          return (
            l[0] !== e
              ? (({ entry: i, anchored: t, ...s } = e), (l[0] = e), (l[1] = t), (l[2] = i), (l[3] = s))
              : ((t = l[1]), (i = l[2]), (s = l[3])),
            l[4] !== s ? ((a = (e) => (0, n.jsx)(m, { ...s, ...e })), (l[4] = s), (l[5] = a)) : (a = l[5]),
            l[6] !== t || l[7] !== i || l[8] !== a
              ? ((o = (0, n.jsx)(c.GC, { entry: i, anchored: t, control: a })),
                (l[6] = t),
                (l[7] = i),
                (l[8] = a),
                (l[9] = o))
              : (o = l[9]),
            o
          )
        },
        Qt: function (e) {
          let t,
            i = (0, r.c)(2),
            { value: s } = e
          return (
            i[0] !== s
              ? ((t = (0, n.jsx)(a.A, { ...f.gt.severityOption, values: { value: s } })), (i[0] = s), (i[1] = t))
              : (t = i[1]),
            t
          )
        },
        SA: function (e) {
          let t,
            i,
            s,
            o,
            c,
            g,
            f,
            m,
            h = (0, r.c)(26),
            { title: w, children: b, security: x, preferences: _, disabled: k, onUpdate: M } = e,
            j = "never_review" !== _.global_review_preference,
            S = "team" === _.review_preference ? "team" : "personal"
          ;("review_everyone" === _.global_review_preference && (S = "everyone"),
            h[0] !== w ? ((t = (0, n.jsx)(d.X.Header, { title: w })), (h[0] = w), (h[1] = t)) : (t = h[1]))
          let A = String(void 0 !== x && x)
          ;(h[2] !== A
            ? ((i = (0, n.jsx)(a.A, {
                id: "settings.codeReview.repository.automatic",
                defaultMessage: "{security, select, true {Auto security review} other {Automatic review}}",
                values: { security: A },
              })),
              (h[2] = A),
              (h[3] = i))
            : (i = h[3]),
            h[4] !== j
              ? ((s = j
                  ? void 0
                  : (0, n.jsx)(a.A, {
                      id: "settings.codeReview.repository.manualReviewNotice",
                      defaultMessage: "You can still request a review with @codex",
                    })),
                (h[4] = j),
                (h[5] = s))
              : (s = h[5]),
            h[6] !== k || h[7] !== j || h[8] !== M
              ? ((o = (e) =>
                  (0, n.jsx)(l.l, {
                    ...e,
                    checked: j,
                    disabled: k,
                    onChange: (e) => M({ global_review_preference: e ? "review_if_enabled" : "never_review" }),
                  })),
                (h[6] = k),
                (h[7] = j),
                (h[8] = M),
                (h[9] = o))
              : (o = h[9]),
            h[10] !== i || h[11] !== s || h[12] !== o
              ? ((c = (0, n.jsx)(u.ic, { label: i, description: s, control: o })),
                (h[10] = i),
                (h[11] = s),
                (h[12] = o),
                (h[13] = c))
              : (c = h[13]),
            h[14] !== k || h[15] !== j || h[16] !== M || h[17] !== S
              ? ((g = j
                  ? (0, n.jsx)(v, {
                      label: (0, n.jsx)(a.A, { id: "settings.codeReview.repository.scope", defaultMessage: "Review" }),
                      value: S,
                      options: ["everyone", "team", "personal"],
                      disabled: k,
                      onChange: (e) =>
                        M({
                          global_review_preference: "everyone" === e ? "review_everyone" : "review_if_enabled",
                          review_preference: "personal" === e ? "never" : "team",
                        }),
                      renderLabel: y,
                    })
                  : null),
                (h[14] = k),
                (h[15] = j),
                (h[16] = M),
                (h[17] = S),
                (h[18] = g))
              : (g = h[18]))
          let R = j ? b : null
          return (
            h[19] !== c || h[20] !== g || h[21] !== R
              ? ((f = (0, n.jsx)(d.X.Content, { children: (0, n.jsxs)(p.t, { children: [c, g, R] }) })),
                (h[19] = c),
                (h[20] = g),
                (h[21] = R),
                (h[22] = f))
              : (f = h[22]),
            h[23] !== f || h[24] !== t
              ? ((m = (0, n.jsxs)(d.X, { children: [t, f] })), (h[23] = f), (h[24] = t), (h[25] = m))
              : (m = h[25]),
            m
          )
        },
        _P: v,
        dN: function (e) {
          let t,
            i = (0, r.c)(2),
            { value: s } = e
          return (
            i[0] !== s
              ? ((t = (0, n.jsx)(a.A, { ...f.gt.triggerOption, values: { value: s } })), (i[0] = s), (i[1] = t))
              : (t = i[1]),
            t
          )
        },
        wW: m,
      },
    )
  },
  Vujf(e, t, i) {
    var n = i("fo2r"),
      r = i("SUID"),
      s = i("uc7r"),
      a = i("SPnB"),
      o = i("OWtl"),
      l = i("rvFo"),
      c = i("kK7d"),
      d = i("VDGE")
    let u = (0, n.vU)(o.u, (e, { get: t, scope: i }) => {
        let n = t(a.chatGptAuthenticatedAccountId$),
          o = t(a.chatGptAuthenticatedUserId$)
        return {
          queryKey: ["repository-review-connectors", n, o, e],
          enabled: !!n && !!o,
          queryFn: async ({ client: t, signal: l }) => {
            let c = (await (0, r.g)({ provider: e, applyEligibilityFilter: !0 })).filter(
              (e) => "DISABLED_BY_ADMIN" !== e.status && e.labels?.admin_only_connector !== "true",
            )
            if (0 === c.length) return []
            l.throwIfAborted()
            let d = await t.fetchQuery({ ...(0, s.dZ)({ accountId: n, userId: o, productSku: "CODEX" }), staleTime: 0 })
            if (
              (l.throwIfAborted(),
              i.get(a.chatGptAuthenticatedAccountId$) !== n || i.get(a.chatGptAuthenticatedUserId$) !== o)
            )
              throw Error("Account changed while loading repository connections")
            let u = new Set(d.map((e) => e.connector_id))
            return c.filter((e) => u.has(e.id))
          },
          retry: !1,
          refetchOnMount: !0,
          refetchOnWindowFocus: !0,
          staleTime: l.D.FIVE_MINUTES,
        }
      }),
      g = (0, n.vU)(o.u, (e, { get: t }) => ({
        queryKey: ["repository-review-settings", t(a.chatGptAuthenticatedAccountId$), "list", e],
        queryFn: () => m(e),
        retry: !1,
        refetchOnMount: !0,
        staleTime: l.D.FIVE_MINUTES,
      })),
      p = (0, n.N3)(o.u, (e, { get: t }) => ({
        queryKey: ["repository-review-settings", t(a.chatGptAuthenticatedAccountId$), "infinite-list", e],
        initialPageParam: null,
        queryFn: ({ pageParam: t }) => m({ ...e, nextToken: t }),
        getNextPageParam: (e) => e.next_token ?? null,
        retry: !1,
        refetchOnMount: !0,
        staleTime: l.D.FIVE_MINUTES,
      })),
      f = (0, n.vU)(o.u, (e, { get: t }) => ({
        queryKey: ["repository-review-settings", t(a.chatGptAuthenticatedAccountId$), "detail", e],
        queryFn: () =>
          c.CodexRequest.safeGet("/wham/settings/code_review/{repo_id}", { parameters: { path: { repo_id: e } } }),
        retry: !1,
        refetchOnMount: !0,
        staleTime: l.D.FIVE_MINUTES,
      })),
      v = (0, n.c4)(o.u, (e, { scope: t }) => ({
        mutationFn: (e) =>
          c.CodexRequest.safePatch("/wham/settings/code_review", {
            expectedErrorStatuses: [400, 403, 409],
            requestBody: { repo_review_settings: [e] },
          }),
        onSuccess: async () => {
          await t.queryClient.invalidateQueries({ queryKey: ["repository-review-settings"] })
        },
        onError: async (i) => {
          d.fk.hasStatus(i, 409) && (await t.query.invalidate(f, e))
        },
      }))
    async function m(e) {
      let t = e.search.trim()
      if (0 === t.length && "gitlab" === e.provider)
        return c.CodexRequest.safeGet("/wham/settings/code_review", {
          parameters: {
            query: { provider: e.provider, next_token: e.nextToken, connector_id: e.connectorId, per_page: 8 },
          },
        })
      let i = Number(e.nextToken ?? 1),
        n = (function (e, t) {
          let i = e,
            n = /^https?:\/\//i.test(i),
            r = i.replace(/^www\./i, "")
          if (n || r.toLowerCase().startsWith("gitlab" === t ? "gitlab.com/" : "github.com/")) {
            let e = URL.parse(n ? i : `https://${r}`)
            if (null == e) return null
            i = e.pathname
          }
          "github" === t && (i = i.toLowerCase())
          let s = (i = i.replace(/\.git$/, "")).split("/").filter(Boolean)
          if ("gitlab" === t) {
            let e = s.findIndex((e, t) => t >= 2 && "-" === e)
            ;-1 !== e && (s = s.slice(0, e))
          }
          return s.length < 2 ? null : "gitlab" === t ? s.join("/") : s.slice(0, 2).join("/")
        })(t, e.provider)
      if (1 === i && null != n)
        try {
          let t = await c.CodexRequest.safeGet("/wham/settings/code_review/{repo_id}", {
            expectedErrorStatuses: [400, 403, 404],
            parameters: { path: { repo_id: `${e.provider}-${n}` }, query: { connector_id: e.connectorId } },
          })
          return { repo_review_settings: t.repository.archived ? [] : [t], next_token: null }
        } catch (e) {
          if (!d.fk.hasStatus(e, 400, 403, 404)) throw e
        }
      let r = await c.CodexRequest.safeGet("/wham/settings/code_review_search", {
        parameters: {
          query: {
            query: "github" === e.provider ? `${t} archived:false`.trim() : t,
            limit: 8,
            page: i,
            provider: e.provider,
            connector_id: e.connectorId,
          },
        },
      })
      return {
        ...r,
        next_token: r.repo_review_settings.length < 8 || ("github" === e.provider && i >= 125) ? null : String(i + 1),
      }
    }
    i.d(t, {}, { BX: g, Hm: u, _E: f, jm: p, uH: v })
  },
  pO0d(e, t, i) {
    var n = i("alUj"),
      r = i("niyd"),
      s = i("VsZQ"),
      a = i("Uokk"),
      o = i("AWNZ"),
      l = i("DDOY")
    function c(e, t) {
      return void 0 !== t || null == e.description ? t : (0, n.jsx)(d, { title: e.description })
    }
    function d(e) {
      let t,
        i = (0, r.c)(2),
        { title: s } = e
      return (
        i[0] !== s
          ? ((t =
              "localizedText" in s ? (0, n.jsx)(n.Fragment, { children: s.localizedText }) : (0, n.jsx)(a.A, { ...s })),
            (i[0] = s),
            (i[1] = t))
          : (t = i[1]),
        t
      )
    }
    i.d(
      t,
      {},
      {
        Ct: d,
        GC: function (e) {
          let t,
            i,
            s,
            a,
            l,
            u,
            g,
            p,
            f,
            v = (0, r.c)(19)
          v[0] !== e
            ? (({ entry: i, anchored: l, description: t, renderLabel: a, ...s } = e),
              (v[0] = e),
              (v[1] = t),
              (v[2] = i),
              (v[3] = s),
              (v[4] = a),
              (v[5] = l))
            : ((t = v[1]), (i = v[2]), (s = v[3]), (a = v[4]), (l = v[5]))
          let m = void 0 === l || l
          v[6] !== i.title ? ((u = (0, n.jsx)(d, { title: i.title })), (v[6] = i.title), (v[7] = u)) : (u = v[7])
          let h = u,
            y = m ? i.id : void 0
          return (
            v[8] !== h || v[9] !== a ? ((g = null == a ? h : a(h)), (v[8] = h), (v[9] = a), (v[10] = g)) : (g = v[10]),
            v[11] !== t || v[12] !== i ? ((p = c(i, t)), (v[11] = t), (v[12] = i), (v[13] = p)) : (p = v[13]),
            v[14] !== s || v[15] !== y || v[16] !== g || v[17] !== p
              ? ((f = (0, n.jsx)(o.ic, { ...s, searchAnchor: y, label: g, description: p })),
                (v[14] = s),
                (v[15] = y),
                (v[16] = g),
                (v[17] = p),
                (v[18] = f))
              : (f = v[18]),
            f
          )
        },
        ek: function (e) {
          let t,
            i,
            a = (0, r.c)(8),
            { entry: o, anchored: c, className: d, children: u } = e,
            g = void 0 === c || c,
            p = (0, s.A)()
          return (
            a[0] !== g || a[1] !== o || a[2] !== p
              ? ((t = g && {
                  id: o.id,
                  "data-settings-search-entry": o.id,
                  tabIndex: -1,
                  role: "group",
                  "aria-label": (0, l.hz)(p, o.title),
                }),
                (a[0] = g),
                (a[1] = o),
                (a[2] = p),
                (a[3] = t))
              : (t = a[3]),
            a[4] !== u || a[5] !== d || a[6] !== t
              ? ((i = (0, n.jsx)("div", { ...t, className: d, children: u })),
                (a[4] = u),
                (a[5] = d),
                (a[6] = t),
                (a[7] = i))
              : (i = a[7]),
            i
          )
        },
        iu: function (e) {
          let t,
            i,
            s,
            a = (0, r.c)(6)
          return (
            a[0] !== e ? (({ action: t, ...i } = e), (a[0] = e), (a[1] = t), (a[2] = i)) : ((t = a[1]), (i = a[2])),
            a[3] !== t || a[4] !== i
              ? ((s = (0, n.jsx)(o.ic, { ...i, control: t })), (a[3] = t), (a[4] = i), (a[5] = s))
              : (s = a[5]),
            s
          )
        },
        kk: function (e) {
          let t,
            i,
            s,
            a,
            l,
            u,
            g,
            p,
            f,
            v = (0, r.c)(19)
          v[0] !== e
            ? (({ entry: i, anchored: l, description: t, renderLabel: a, ...s } = e),
              (v[0] = e),
              (v[1] = t),
              (v[2] = i),
              (v[3] = s),
              (v[4] = a),
              (v[5] = l))
            : ((t = v[1]), (i = v[2]), (s = v[3]), (a = v[4]), (l = v[5]))
          let m = void 0 === l || l
          v[6] !== i.title ? ((u = (0, n.jsx)(d, { title: i.title })), (v[6] = i.title), (v[7] = u)) : (u = v[7])
          let h = u,
            y = m ? i.id : void 0
          return (
            v[8] !== h || v[9] !== a ? ((g = null == a ? h : a(h)), (v[8] = h), (v[9] = a), (v[10] = g)) : (g = v[10]),
            v[11] !== t || v[12] !== i ? ((p = c(i, t)), (v[11] = t), (v[12] = i), (v[13] = p)) : (p = v[13]),
            v[14] !== s || v[15] !== y || v[16] !== g || v[17] !== p
              ? ((f = (0, n.jsx)(o.kG, { ...s, searchAnchor: y, label: g, description: p })),
                (v[14] = s),
                (v[15] = y),
                (v[16] = g),
                (v[17] = p),
                (v[18] = f))
              : (f = v[18]),
            f
          )
        },
      },
    )
  },
  BSnr(e, t, i) {
    i.d(t, { X: () => a })
    var n = i("alUj"),
      r = i("niyd"),
      s = i("on57")
    let a = Object.assign(
      function (e) {
        let t,
          i,
          a = (0, r.c)(6),
          { children: o, id: l, className: c } = e
        return (
          a[0] !== c ? ((t = (0, s.A)("flex flex-col", c)), (a[0] = c), (a[1] = t)) : (t = a[1]),
          a[2] !== o || a[3] !== l || a[4] !== t
            ? ((i = (0, n.jsx)("section", { id: l, className: t, children: o })),
              (a[2] = o),
              (a[3] = l),
              (a[4] = t),
              (a[5] = i))
            : (i = a[5]),
          i
        )
      },
      {
        Header: function (e) {
          let t,
            i,
            a,
            o,
            l,
            c,
            d,
            u = (0, r.c)(36),
            {
              title: g,
              subtitle: p,
              actions: f,
              actionsAlignment: v,
              className: m,
              size: h,
              showDivider: y,
              titleGap: w,
              spacing: b,
              subtitlePlacement: x,
              subtitleWrap: _,
            } = e,
            k = void 0 === h ? "default" : h,
            M = void 0 === b ? "default" : b,
            j = void 0 === x ? "below-title" : x,
            S = void 0 === _ ? "balance" : _,
            A = null != g,
            R = null != p,
            C = null != f,
            N = "compact" === k
          u[0] !== N || u[1] !== k || u[2] !== p || u[3] !== j || u[4] !== S
            ? ((t = p
                ? (0, n.jsx)("div", {
                    className: (0, s.A)(
                      "font-normal text-secondary group-data-[density=compact]/settings:text-wrap",
                      "balance" === S ? "text-balance" : "text-wrap",
                      N && "text-xs leading-4",
                      "overview" === k && "text-settings-overview-subtitle",
                      !N && "overview" !== k && "text-sm leading-[18px]",
                      "below-header" === j && "w-full",
                    ),
                    children: p,
                  })
                : null),
              (u[0] = N),
              (u[1] = k),
              (u[2] = p),
              (u[3] = j),
              (u[4] = S),
              (u[5] = t))
            : (t = u[5])
          let I = t
          if (!A && !R && !C) {
            let e
            return (
              u[6] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, n.jsx)(n.Fragment, {})), (u[6] = e))
                : (e = u[6]),
              e
            )
          }
          let P =
              A &&
              (void 0 === y || y) &&
              "overview" !== k &&
              "[[data-settings-panel]_&]:border-b [[data-settings-panel]_&]:border-default",
            T = "below-header" === j ? "flex-wrap gap-x-4 gap-y-0.5" : "gap-4",
            E = R && "compact" === M && "pb-2",
            q = R && "compact" !== M && "pb-3",
            U = !R && "overview" === k && "items-center pb-3"
          u[7] !== m ||
          u[8] !== R ||
          u[9] !== N ||
          u[10] !== k ||
          u[11] !== M ||
          u[12] !== E ||
          u[13] !== q ||
          u[14] !== U ||
          u[15] !== P ||
          u[16] !== T
            ? ((i = (0, s.A)(
                "flex justify-between group-data-[density=compact]/settings:min-h-0 group-data-[density=compact]/settings:pb-3",
                P,
                T,
                E,
                q,
                U,
                !R &&
                  "overview" !== k &&
                  (0, s.A)("items-center pb-1.5", "compact" === M ? "min-h-8" : "min-h-toolbar"),
                R && N && "items-center",
                R && !N && "items-start",
                m,
              )),
              (u[7] = m),
              (u[8] = R),
              (u[9] = N),
              (u[10] = k),
              (u[11] = M),
              (u[12] = E),
              (u[13] = q),
              (u[14] = U),
              (u[15] = P),
              (u[16] = T),
              (u[17] = i))
            : (i = u[17])
          let O =
            "none" === (void 0 === w ? "default" : w)
              ? "gap-0"
              : "gap-0.5 group-data-[density=compact]/settings:gap-0.75"
          ;(u[18] !== O ? ((a = (0, s.A)("flex min-w-0 flex-1 flex-col", O)), (u[18] = O), (u[19] = a)) : (a = u[19]),
            u[20] !== R || u[21] !== k || u[22] !== g
              ? ((o = g
                  ? (0, n.jsx)("div", {
                      className: (0, s.A)(
                        "text-default group-data-[density=compact]/settings:text-lg group-data-[density=compact]/settings:leading-5",
                        "overview" === k ? "text-settings-overview-title font-settings-overview" : "font-medium",
                        "compact" === k && "text-sm leading-[18px]",
                        ("large" === k || ("default" === k && R)) && "text-lg",
                        ("base" === k || ("default" === k && !R)) && "text-base",
                      ),
                      children: g,
                    })
                  : null),
                (u[20] = R),
                (u[21] = k),
                (u[22] = g),
                (u[23] = o))
              : (o = u[23]))
          let D = "below-title" === j ? I : null
          ;(u[24] !== a || u[25] !== o || u[26] !== D
            ? ((l = (0, n.jsxs)("div", { className: a, children: [o, D] })),
              (u[24] = a),
              (u[25] = o),
              (u[26] = D),
              (u[27] = l))
            : (l = u[27]),
            u[28] !== f || u[29] !== v
              ? ((c = f
                  ? (0, n.jsx)("div", {
                      className: (0, s.A)("flex items-center gap-2", "end" === v && "self-end"),
                      children: f,
                    })
                  : null),
                (u[28] = f),
                (u[29] = v),
                (u[30] = c))
              : (c = u[30]))
          let G = "below-header" === j ? I : null
          return (
            u[31] !== i || u[32] !== l || u[33] !== c || u[34] !== G
              ? ((d = (0, n.jsxs)("div", { className: i, children: [l, c, G] })),
                (u[31] = i),
                (u[32] = l),
                (u[33] = c),
                (u[34] = G),
                (u[35] = d))
              : (d = u[35]),
            d
          )
        },
        Content: function (e) {
          let t,
            i,
            a = (0, r.c)(5),
            { children: o, className: l } = e
          return (
            a[0] !== l ? ((t = (0, s.A)("flex flex-col gap-1.5", l)), (a[0] = l), (a[1] = t)) : (t = a[1]),
            a[2] !== o || a[3] !== t
              ? ((i = (0, n.jsx)("div", { className: t, children: o })), (a[2] = o), (a[3] = t), (a[4] = i))
              : (i = a[4]),
            i
          )
        },
        Footer: function (e) {
          let t,
            i,
            a = (0, r.c)(6),
            { children: o, className: l, variant: c } = e,
            d =
              "action" === (void 0 === c ? "description" : c)
                ? "pt-4 text-sm leading-5"
                : "px-4 pt-1.5 text-xs leading-4"
          return (
            a[0] !== l || a[1] !== d
              ? ((t = (0, s.A)("text-balance text-secondary", d, l)), (a[0] = l), (a[1] = d), (a[2] = t))
              : (t = a[2]),
            a[3] !== o || a[4] !== t
              ? ((i = (0, n.jsx)("div", { className: t, children: o })), (a[3] = o), (a[4] = t), (a[5] = i))
              : (i = a[5]),
            i
          )
        },
      },
    )
  },
  Y6nA(e, t, i) {
    i.d(t, { G: () => g })
    var n = i("Vw6J"),
      r = i("H5Qk"),
      s = i("EZRW")
    let a = (0, r.YK)({ title: { id: "settings.nav.rosalind", defaultMessage: "GPT-Rosalind" } })
    var o = i("S5NB"),
      l = i("uxIz"),
      c = i("qaaZ")
    let d = (0, r.zR)({ id: "settings.nav.general-settings", defaultMessage: "General" }),
      u = (0, r.YK)({
        accessibility: { id: "settings.nav.accessibility", defaultMessage: "Accessibility" },
        "native-companion": d,
        family: d,
        billing: { id: "settings.nav.billing", defaultMessage: "Billing" },
        agreements: { id: "workspaceAgreements.title", defaultMessage: "Agreements" },
        age: { id: "settings.chatGpt.age.title", defaultMessage: "Age" },
        account: { id: "settings.nav.account", defaultMessage: "Account" },
        "parental-controls": { id: "settings.nav.parental-controls", defaultMessage: "Parental controls" },
        "trusted-contact": { id: "settingsModal.trustedContacts.sectionTitle", defaultMessage: "Trusted contact" },
        safety: { id: "settings.nav.safetyAndWellbeing", defaultMessage: "Safety & wellbeing" },
        "time-management": { id: "settings.nav.time-management", defaultMessage: "Time management" },
        appearance: { id: "settings.nav.appearance", defaultMessage: "Appearance" },
        voice: { id: "settings.nav.voice", defaultMessage: "Voice" },
        storage: { id: "settings.nav.storage", defaultMessage: "ChatGPT storage" },
        deviceStorage: { id: "settings.nav.deviceStorage", defaultMessage: "Device storage" },
        pets: { id: "settings.nav.miniAndPets", defaultMessage: "Mini & Pets" },
        chatGptPets: { id: "settings.nav.pets.v2", defaultMessage: "Pets" },
        "general-settings": d,
        notifications: { id: "settings.nav.notifications", defaultMessage: "Notifications" },
        import: { id: "settings.nav.import.v2", defaultMessage: "Import" },
        profile: { id: "settings.nav.profile", defaultMessage: "Profile" },
        security: { id: "settings.nav.security", defaultMessage: "Security" },
        "keyboard-shortcuts": { id: "settings.nav.keyboard-shortcuts", defaultMessage: "Keyboard shortcuts" },
        "codex-micro": { id: "settings.nav.codex-micro", defaultMessage: "Codex Micro" },
        appshots: { id: "settings.nav.appshots", defaultMessage: "Appshots" },
        agent: { id: "settings.nav.agent", defaultMessage: "Configuration" },
        "work-settings": { id: "settings.nav.workPreferences", defaultMessage: "Work preferences" },
        "git-settings": { id: "settings.nav.git-settings", defaultMessage: "Git" },
        "ads-controls": { id: "settings.nav.ads-controls", defaultMessage: "Ads controls" },
        "archived-chats": { id: "settings.nav.archived-chats", defaultMessage: "Archived chats" },
        "data-controls": { id: "settings.nav.chatGptDataControls", defaultMessage: "Data controls" },
        chatGptSecurity: { id: "settings.nav.chatGptSecurity", defaultMessage: "Security and login" },
        chatGptKeyboard: { id: "settings.nav.chatGptKeyboard", defaultMessage: "Keyboard" },
        chatGptInternalSettings: { id: "settings.nav.chatGptInternalSettings", defaultMessage: "Employee Only" },
        "code-review": { id: "settings.nav.codeReview", defaultMessage: "Code Review" },
        "usage-code-review": { id: "settings.nav.codeReviewAnalytics", defaultMessage: "Code review analytics" },
        "codex-cloud": { id: "settings.nav.codexCloud", defaultMessage: "Codex Cloud" },
        personalization: { id: "settings.nav.personalization", defaultMessage: "Personalization" },
        chronicle: { id: "settings.nav.chronicle", defaultMessage: "Computer history" },
        usage: { id: "settings.nav.usage", defaultMessage: "Usage & billing" },
        enterpriseUsage: { id: "settings.nav.enterpriseUsage", defaultMessage: "Usage" },
        analytics: { id: "settings.nav.analytics", defaultMessage: "Analytics" },
        "consumer-view": { id: "settings.nav.consumerView", defaultMessage: "Consumer analytics (internal)" },
        debug: { id: "settings.nav.debug", defaultMessage: "Debug" },
        "computer-use": { id: "settings.nav.computer-use", defaultMessage: "Computer use" },
        "browser-use": { id: "settings.nav.browser-use", defaultMessage: "Browser" },
        extension: { id: "settings.nav.namedBrowserExtension", defaultMessage: "{browserName} extension" },
        browserExtension: { id: "settings.nav.browser-extension", defaultMessage: "Browser extension" },
        "local-environments": { id: "settings.nav.local-environments", defaultMessage: "Environments" },
        worktrees: { id: "settings.nav.worktrees.v2", defaultMessage: "Worktrees" },
        "mcp-settings": { id: "settings.nav.mcp-settings", defaultMessage: "MCP servers" },
        gateways: { id: "settings.nav.gateways", defaultMessage: "Model Providers" },
        "hooks-settings": { id: "settings.nav.hooks-settings", defaultMessage: "Hooks" },
        connections: { id: "settings.nav.connections", defaultMessage: "Connections" },
        "plugins-settings": { id: "settings.nav.plugins-settings", defaultMessage: "Plugins" },
        "file-type-handlers": { id: "settings.nav.viewers", defaultMessage: "Viewers" },
        "skills-settings": { id: "settings.nav.skills-settings", defaultMessage: "Skills" },
      })
    function g(e, t = !1, i = !1) {
      if ("storage" === e) return u.deviceStorage
      if ("rosalind" === e) return a.title
      if ("extension" === e) {
        let e = (0, s.e)()
        return null != e ? { ...u.extension, values: { browserName: n.Yp[e].shortDisplayName } } : u.browserExtension
      }
      if ("usage" === e && t) return u.enterpriseUsage
      if ("passwords" === e) return l.N.title
      if ("cloud-computer" === e) return o.P.title
      if ("teams" === e) return c.T.title
      if (i) {
        if ("usage" === e) return u.enterpriseUsage
        if ("debug" === e) return u.chatGptInternalSettings
        if ("keyboard-shortcuts" === e) return u.chatGptKeyboard
        if ("security" === e) return u.chatGptSecurity
      }
      return u[e]
    }
  },
  bZug(e, t, i) {
    i.d(
      t,
      {},
      {
        r: "flex flex-col [&>*:not(:last-child)]:relative [&>*:not(:last-child)]:after:pointer-events-none [&>*:not(:last-child)]:after:absolute [&>*:not(:last-child)]:after:inset-x-4 [&>*:not(:last-child)]:after:bottom-0 [&>*:not(:last-child)]:after:h-px [&>*:not(:last-child)]:after:bg-border [&>*:not(:last-child)]:after:content-['']",
        s: "flex flex-col [&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:border-border",
      },
    )
  },
  AWNZ(e, t, i) {
    var n = i("alUj"),
      r = i("niyd"),
      s = i("on57"),
      a = i("AApV"),
      o = i("To5n"),
      l = i("bVeK")
    let c = { start: "items-start", center: "items-center" },
      d = {
        default: "text-sm",
        nested: "text-sm",
        stacked: "text-sm",
        featured: "text-base [[data-settings-standard-rows]_&]:text-sm",
        recommendation: "text-[13px] leading-[18.571429px]",
      },
      u = {
        default: { padding: "py-3", gap: "gap-6" },
        large: { padding: "py-4", gap: "gap-6" },
        nested: { padding: "min-h-10 py-0.5", gap: "gap-3" },
      },
      g = {
        compact: {
          regular: "gap-4 py-2",
          featured:
            "gap-6 min-h-11 py-2 [[data-settings-standard-rows]_&]:min-h-0 [[data-settings-standard-rows]_&]:gap-4",
        },
        default: { regular: "gap-6 py-3", featured: "gap-6 py-4 [[data-settings-standard-rows]_&]:py-3" },
      }
    function p(e) {
      return e.preventDefault()
    }
    function f(e) {
      let t,
        i,
        a,
        o,
        l,
        u,
        g,
        p,
        f = (0, r.c)(27),
        {
          label: v,
          labelId: m,
          labelSizing: h,
          description: y,
          descriptionId: w,
          icon: b,
          labelWeight: x,
          variant: _,
          verticalAlignment: k,
        } = e,
        M = c[k],
        j = "grow" === (void 0 === h ? "grow" : h) && "flex-1"
      ;(f[0] !== M || f[1] !== j
        ? ((t = (0, s.A)("flex min-w-0 gap-3", M, j)), (f[0] = M), (f[1] = j), (f[2] = t))
        : (t = f[2]),
        f[3] !== b
          ? ((i = null != b ? (0, n.jsx)("span", { className: "flex shrink-0", children: b }) : null),
            (f[3] = b),
            (f[4] = i))
          : (i = f[4]))
      let S =
          y &&
          "recommendation" !== _ &&
          "[[data-settings-panel]_&]:not-in-data-[typography=overview]:gap-1 [[data-settings-panel]_&]:not-in-data-[typography=overview]:py-0.5",
        A = d[_]
      f[5] !== S || f[6] !== A
        ? ((a = (0, s.A)(
            "flex min-w-0 flex-1 flex-col gap-0.5 group-data-[density=compact]/settings:leading-4.5",
            S,
            A,
          )),
          (f[5] = S),
          (f[6] = A),
          (f[7] = a))
        : (a = f[7])
      let R = ("medium" === x || (null == x && "nested" !== _)) && "font-medium",
        C = null == x && "nested" === _ && y && "[[data-settings-panel]_&]:font-medium"
      return (
        f[8] !== C || f[9] !== R
          ? ((o = (0, s.A)(
              "min-w-0 break-words text-default",
              R,
              C,
              "group-data-[typography=overview]/settings-surface:text-settings-overview-label group-data-[typography=overview]/settings-surface:font-settings-overview",
            )),
            (f[8] = C),
            (f[9] = R),
            (f[10] = o))
          : (o = f[10]),
        f[11] !== v || f[12] !== m || f[13] !== o
          ? ((l = (0, n.jsx)("div", { id: m, className: o, children: v })),
            (f[11] = v),
            (f[12] = m),
            (f[13] = o),
            (f[14] = l))
          : (l = f[14]),
        f[15] !== y || f[16] !== w || f[17] !== _
          ? ((u = y
              ? (0, n.jsx)("div", {
                  id: w,
                  className: (0, s.A)(
                    "min-w-0 text-xs leading-4 text-wrap break-words text-secondary group-data-[typography=overview]/settings-surface:font-normal",
                    "recommendation" !== _ &&
                      "[[data-settings-panel]_&]:font-normal [[data-settings-panel]_&]:not-in-data-[typography=overview]:[font-size:inherit] [[data-settings-panel]_&]:not-in-data-[typography=overview]:[line-height:inherit]",
                  ),
                  children: y,
                })
              : null),
            (f[15] = y),
            (f[16] = w),
            (f[17] = _),
            (f[18] = u))
          : (u = f[18]),
        f[19] !== l || f[20] !== u || f[21] !== a
          ? ((g = (0, n.jsxs)("div", { className: a, children: [l, u] })),
            (f[19] = l),
            (f[20] = u),
            (f[21] = a),
            (f[22] = g))
          : (g = f[22]),
        f[23] !== g || f[24] !== t || f[25] !== i
          ? ((p = (0, n.jsxs)("div", { className: t, children: [i, g] })),
            (f[23] = g),
            (f[24] = t),
            (f[25] = i),
            (f[26] = p))
          : (p = f[26]),
        p
      )
    }
    i.d(
      t,
      {},
      {
        $5: function (e) {
          let t,
            i,
            a,
            o,
            l,
            c,
            d = (0, r.c)(18),
            { children: u, compactLabelInset: g, label: p, valueAlignment: f, variant: v } = e,
            m = void 0 === g || g,
            h = void 0 === f ? "start" : f,
            y = void 0 === v ? "default" : v,
            w =
              "compact" === y
                ? "h-[1.875rem] w-full grid-cols-[auto_minmax(0,1fr)] gap-x-6 overflow-x-hidden rounded-lg text-base leading-[18px] text-default electron:opacity-75"
                : "min-h-14 gap-1 py-2 ps-[var(--settings-line-item-inset,--spacing(4))] pe-4 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-[var(--settings-line-item-gap,--spacing(6))]"
          return (
            d[0] !== w ? ((t = (0, s.A)("grid items-center", w)), (d[0] = w), (d[1] = t)) : (t = d[1]),
            d[2] !== m || d[3] !== y
              ? ((i = (0, s.A)(
                  "min-w-0",
                  "compact" === y
                    ? (0, s.A)("flex items-center pe-2 text-start", m && "ps-1")
                    : "text-sm text-secondary",
                )),
                (d[2] = m),
                (d[3] = y),
                (d[4] = i))
              : (i = d[4]),
            d[5] !== p || d[6] !== i
              ? ((a = (0, n.jsx)("div", { className: i, children: p })), (d[5] = p), (d[6] = i), (d[7] = a))
              : (a = d[7]),
            d[8] !== h || d[9] !== y
              ? ((o = (0, s.A)(
                  "min-w-0",
                  "compact" === y
                    ? "flex items-center justify-end justify-self-stretch overflow-hidden"
                    : (0, s.A)("break-words whitespace-normal text-sm text-default", "end" === h && "text-end"),
                )),
                (d[8] = h),
                (d[9] = y),
                (d[10] = o))
              : (o = d[10]),
            d[11] !== u || d[12] !== o
              ? ((l = (0, n.jsx)("div", { className: o, children: u })), (d[11] = u), (d[12] = o), (d[13] = l))
              : (l = d[13]),
            d[14] !== t || d[15] !== a || d[16] !== l
              ? ((c = (0, n.jsxs)("div", { className: t, children: [a, l] })),
                (d[14] = t),
                (d[15] = a),
                (d[16] = l),
                (d[17] = c))
              : (c = d[17]),
            c
          )
        },
        ic: function (e) {
          let t,
            i,
            o,
            l,
            d = (0, r.c)(39),
            {
              label: u,
              labelSizing: p,
              labelWeight: v,
              layout: m,
              description: h,
              control: y,
              controlSizing: w,
              icon: b,
              className: x,
              id: _,
              inset: k,
              ref: M,
              size: j,
              searchAnchor: S,
              variant: A,
              verticalAlignment: R,
            } = e,
            C = void 0 === p ? "grow" : p,
            N = void 0 === m ? "default" : m,
            I = void 0 === w ? "minimum" : w,
            P = void 0 === k || k,
            T = void 0 === j ? "default" : j,
            E = void 0 === A ? "default" : A,
            q = void 0 === R ? "center" : R,
            U = (0, a.useId)(),
            O = "split" === N && "default" === E,
            D = "default" === N && ("default" === E || "featured" === E || "recommendation" === E),
            G = null != u || null != h || null != b,
            L = "function" == typeof y,
            F = L && null != u ? `${U}-label` : void 0,
            z = L && h ? `${U}-description` : void 0,
            $ = S ?? _,
            B = null == S ? void 0 : -1,
            W = P && !O && "px-[var(--settings-row-padding-inline,--spacing(4))]",
            K =
              P &&
              "nested" === E &&
              "group-data-[density=form]/settings:px-[var(--settings-row-padding-inline,--spacing(5))]",
            V =
              "stacked" === E &&
              "flex flex-col items-stretch gap-1 py-3 group-data-[density=compact]/settings:gap-0.5 group-data-[density=compact]/settings:py-2.5 group-data-[density=compact]/settings:first:pt-3.5 group-data-[density=compact]/settings:last:pb-4",
            H =
              "nested" === E &&
              "flex min-h-10 justify-between gap-3 py-2 max-sm:min-h-0 max-sm:flex-col max-sm:items-stretch group-data-[density=form]/settings:min-h-12 sm:group-data-[density=form]/settings:py-0",
            Q = "stacked" !== E && c[q],
            Z = O && "grid grid-cols-1 gap-2 px-0 py-4 sm:grid-cols-3"
          return (
            d[0] !== x ||
            d[1] !== D ||
            d[2] !== T ||
            d[3] !== W ||
            d[4] !== K ||
            d[5] !== V ||
            d[6] !== H ||
            d[7] !== Q ||
            d[8] !== Z ||
            d[9] !== E
              ? ((t = (0, s.A)(
                  "@container/settings-row",
                  W,
                  K,
                  V,
                  H,
                  Q,
                  Z,
                  D && ["flex justify-between", "featured" === E ? g[T].featured : g[T].regular],
                  "recommendation" === E && "dark:bg-secondary-ghost-hover",
                  x,
                )),
                (d[0] = x),
                (d[1] = D),
                (d[2] = T),
                (d[3] = W),
                (d[4] = K),
                (d[5] = V),
                (d[6] = H),
                (d[7] = Q),
                (d[8] = Z),
                (d[9] = E),
                (d[10] = t))
              : (t = d[10]),
            d[11] !== h ||
            d[12] !== z ||
            d[13] !== G ||
            d[14] !== b ||
            d[15] !== u ||
            d[16] !== F ||
            d[17] !== C ||
            d[18] !== v ||
            d[19] !== E ||
            d[20] !== q
              ? ((i = G
                  ? (0, n.jsx)(f, {
                      label: u,
                      labelId: F,
                      labelSizing: C,
                      labelWeight: v,
                      description: h,
                      descriptionId: z,
                      icon: b,
                      variant: E,
                      verticalAlignment: q,
                    })
                  : null),
                (d[11] = h),
                (d[12] = z),
                (d[13] = G),
                (d[14] = b),
                (d[15] = u),
                (d[16] = F),
                (d[17] = C),
                (d[18] = v),
                (d[19] = E),
                (d[20] = q),
                (d[21] = i))
              : (i = d[21]),
            d[22] !== y ||
            d[23] !== I ||
            d[24] !== z ||
            d[25] !== L ||
            d[26] !== D ||
            d[27] !== F ||
            d[28] !== O ||
            d[29] !== E
              ? ((o =
                  null != y && !1 !== y
                    ? (0, n.jsx)("div", {
                        className: (0, s.A)(
                          "stacked" === E && "w-full",
                          "nested" === E && "flex min-w-0 flex-1 items-center justify-end max-sm:justify-stretch",
                          O &&
                            (0, s.A)(
                              "flex min-w-0 max-w-full items-center justify-end gap-2",
                              "sm:col-span-2",
                              "grow" === I && "w-full",
                            ),
                          D &&
                            (0, s.A)(
                              "flex max-w-full items-center justify-end gap-2",
                              "grow" === I ? "min-w-0 flex-1" : "shrink-0",
                              "minimum" === I &&
                                "min-w-[min(--spacing(40),40cqw)] empty:min-w-0 group-data-[typography=overview]/settings-surface:min-w-0",
                            ),
                        ),
                        children: L ? y({ "aria-labelledby": F, "aria-describedby": z }) : y,
                      })
                    : null),
                (d[22] = y),
                (d[23] = I),
                (d[24] = z),
                (d[25] = L),
                (d[26] = D),
                (d[27] = F),
                (d[28] = O),
                (d[29] = E),
                (d[30] = o))
              : (o = d[30]),
            d[31] !== M || d[32] !== S || d[33] !== t || d[34] !== i || d[35] !== o || d[36] !== $ || d[37] !== B
              ? ((l = (0, n.jsxs)("div", {
                  ref: M,
                  id: $,
                  "data-settings-search-entry": S,
                  tabIndex: B,
                  className: t,
                  children: [i, o],
                })),
                (d[31] = M),
                (d[32] = S),
                (d[33] = t),
                (d[34] = i),
                (d[35] = o),
                (d[36] = $),
                (d[37] = B),
                (d[38] = l))
              : (l = d[38]),
            l
          )
        },
        jj: function (e) {
          let t,
            i = (0, r.c)(2),
            { children: s } = e
          return (
            i[0] !== s
              ? ((t = (0, n.jsx)("span", { className: "text-xs text-secondary", children: s })), (i[0] = s), (i[1] = t))
              : (t = i[1]),
            t
          )
        },
        kG: function (e) {
          let t,
            i,
            a,
            l,
            c,
            d,
            g,
            v,
            m,
            h,
            y,
            w,
            b,
            x,
            _,
            k,
            M,
            j,
            S,
            A,
            R,
            C,
            N,
            I,
            P,
            T,
            E = (0, r.c)(64)
          E[0] !== e
            ? (({
                actions: t,
                actionsPlacement: w,
                ariaControls: i,
                ariaExpanded: a,
                ariaLabel: l,
                className: c,
                description: d,
                disabled: g,
                edgeRounding: b,
                highlightOnFocus: x,
                icon: v,
                label: h,
                searchAnchor: y,
                size: _,
                trailing: j,
                variant: k,
                wrapActions: M,
                ...m
              } = e),
              (E[0] = e),
              (E[1] = t),
              (E[2] = i),
              (E[3] = a),
              (E[4] = l),
              (E[5] = c),
              (E[6] = d),
              (E[7] = g),
              (E[8] = v),
              (E[9] = m),
              (E[10] = h),
              (E[11] = y),
              (E[12] = w),
              (E[13] = b),
              (E[14] = x),
              (E[15] = _),
              (E[16] = k),
              (E[17] = M),
              (E[18] = j))
            : ((t = E[1]),
              (i = E[2]),
              (a = E[3]),
              (l = E[4]),
              (c = E[5]),
              (d = E[6]),
              (g = E[7]),
              (v = E[8]),
              (m = E[9]),
              (h = E[10]),
              (y = E[11]),
              (w = E[12]),
              (b = E[13]),
              (x = E[14]),
              (_ = E[15]),
              (k = E[16]),
              (M = E[17]),
              (j = E[18]))
          let q = void 0 === b ? "row" : b,
            U = void 0 === x || x,
            O = void 0 === _ ? "default" : _,
            D = void 0 === k ? "default" : k,
            G = "recommendation" === D,
            L = !g && U,
            F = !g && null != t,
            z = "before-trailing" === (void 0 === w ? "end" : w) && F && null != j,
            $ = void 0 !== M && M && F && !z,
            B = u["nested" === D ? "nested" : O],
            W = $ && "basis-64",
            K = z ? "col-span-full row-start-1 grid grid-cols-subgrid" : "flex"
          E[19] !== c || E[20] !== z || E[21] !== B || E[22] !== W || E[23] !== K || E[24] !== D
            ? ((S = (0, s.A)(
                "min-w-0 flex-1 cursor-interaction items-center rounded-[inherit] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring disabled:cursor-default disabled:opacity-60",
                W,
                K,
                "empty" === D
                  ? "flex-col justify-center gap-4 px-6 py-10 text-center text-base text-tertiary select-none"
                  : (0, s.A)(
                      "px-[var(--settings-row-padding-inline,--spacing(4))] text-start",
                      B.padding,
                      z ? "gap-2" : B.gap,
                    ),
                c,
              )),
              (E[19] = c),
              (E[20] = z),
              (E[21] = B),
              (E[22] = W),
              (E[23] = K),
              (E[24] = D),
              (E[25] = S))
            : (S = E[25])
          let V = S
          ;(E[26] !== d || E[27] !== v || E[28] !== h || E[29] !== D
            ? ((A =
                "empty" === D
                  ? (0, n.jsxs)(n.Fragment, { children: [v, h] })
                  : (0, n.jsx)(f, { label: h, description: d, icon: v, variant: D, verticalAlignment: "center" })),
              (E[26] = d),
              (E[27] = v),
              (E[28] = h),
              (E[29] = D),
              (E[30] = A))
            : (A = E[30]),
            E[31] !== j
              ? ((R =
                  null != j
                    ? (0, n.jsx)("div", { className: "col-start-3 flex shrink-0 items-center gap-2", children: j })
                    : null),
                (E[31] = j),
                (E[32] = R))
              : (R = E[32]),
            E[33] !== A || E[34] !== R
              ? ((C = (0, n.jsxs)(n.Fragment, { children: [A, R] })), (E[33] = A), (E[34] = R), (E[35] = C))
              : (C = E[35]))
          let H = C,
            Q = null == y ? void 0 : -1,
            Z = z ? "grid grid-cols-[minmax(0,1fr)_auto_auto] gap-x-2" : "flex",
            X = "row" === q,
            Y = !g,
            J = !g && G,
            ee = L && G
          return (
            E[36] !== $ ||
            E[37] !== L ||
            E[38] !== G ||
            E[39] !== Z ||
            E[40] !== X ||
            E[41] !== Y ||
            E[42] !== J ||
            E[43] !== ee
              ? ((N = (0, s.A)("group w-full items-center", Z, {
                  "flex-wrap": $,
                  "first:rounded-t-2xl last:rounded-b-2xl": X,
                  "dark:bg-secondary-ghost-hover": G,
                  "hover:bg-secondary-ghost-hover": Y,
                  "focus-within:bg-secondary-ghost-hover": L,
                  "dark:hover:bg-background-secondary-soft-alpha": J,
                  "dark:focus-within:bg-background-secondary-soft-alpha": ee,
                })),
                (E[36] = $),
                (E[37] = L),
                (E[38] = G),
                (E[39] = Z),
                (E[40] = X),
                (E[41] = Y),
                (E[42] = J),
                (E[43] = ee),
                (E[44] = N))
              : (N = E[44]),
            E[45] !== i || E[46] !== a || E[47] !== l || E[48] !== H || E[49] !== g || E[50] !== m || E[51] !== V
              ? ((I =
                  null != m.to
                    ? (0, n.jsx)(o.N_, {
                        ...m,
                        className: V,
                        "aria-controls": i,
                        "aria-expanded": a,
                        "aria-label": l,
                        "aria-disabled": g || void 0,
                        tabIndex: g ? -1 : void 0,
                        onClick: g ? p : m.onClick,
                        children: H,
                      })
                    : (0, n.jsx)("button", {
                        ...m,
                        className: V,
                        "aria-controls": i,
                        "aria-expanded": a,
                        "aria-label": l,
                        disabled: g,
                        type: "button",
                        children: H,
                      })),
                (E[45] = i),
                (E[46] = a),
                (E[47] = l),
                (E[48] = H),
                (E[49] = g),
                (E[50] = m),
                (E[51] = V),
                (E[52] = I))
              : (I = E[52]),
            E[53] !== t || E[54] !== $ || E[55] !== z || E[56] !== F
              ? ((P = F
                  ? (0, n.jsx)("div", {
                      className: (0, s.A)(
                        "flex shrink-0 items-center gap-1",
                        $ && "ms-auto max-w-full py-2",
                        z ? "relative col-start-2 row-start-1" : "pe-[var(--settings-row-padding-inline,--spacing(4))]",
                      ),
                      children: t,
                    })
                  : null),
                (E[53] = t),
                (E[54] = $),
                (E[55] = z),
                (E[56] = F),
                (E[57] = P))
              : (P = E[57]),
            E[58] !== y || E[59] !== Q || E[60] !== N || E[61] !== I || E[62] !== P
              ? ((T = (0, n.jsxs)("div", {
                  id: y,
                  "data-settings-search-entry": y,
                  tabIndex: Q,
                  className: N,
                  children: [I, P],
                })),
                (E[58] = y),
                (E[59] = Q),
                (E[60] = N),
                (E[61] = I),
                (E[62] = P),
                (E[63] = T))
              : (T = E[63]),
            T
          )
        },
        kf: function (e) {
          let t,
            i = (0, r.c)(2),
            { children: s } = e
          return (
            i[0] !== s
              ? ((t = (0, n.jsx)("span", { className: "text-tertiary", children: s })), (i[0] = s), (i[1] = t))
              : (t = i[1]),
            t
          )
        },
        lu: function (e) {
          let t,
            i,
            a,
            o,
            c,
            d,
            u,
            g,
            p,
            f,
            v = (0, r.c)(43),
            {
              id: m,
              ariaLabel: h,
              autoFocus: y,
              checked: w,
              description: b,
              highlightSelected: x,
              indicator: _,
              label: k,
              name: M,
              onChange: j,
              onClick: S,
              value: A,
              variant: R,
            } = e,
            C = void 0 === x || x,
            N = void 0 === _ ? "radio" : _,
            I = void 0 === R ? "default" : R
          ;(v[0] !== w || v[1] !== b || v[2] !== C || v[3] !== N || v[4] !== I
            ? ((t = (0, s.A)(
                "relative flex has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-[-2px] has-[:focus-visible]:outline-ring",
                "default" === I && [
                  "gap-3 px-[var(--settings-row-padding-inline,--spacing(4))] py-3 hover:bg-secondary-ghost-hover",
                  null != b ? "min-h-16 items-start" : "items-center",
                  { "bg-background-neutral-soft-alpha": w && C && "radio" === N },
                ],
                {
                  "items-center gap-4 px-4 py-4 hover:bg-secondary-ghost-hover": "form" === I,
                  "items-center gap-2": "inline" === I,
                  "after:ms-7": "checkmark" === N,
                },
              )),
              (v[0] = w),
              (v[1] = b),
              (v[2] = C),
              (v[3] = N),
              (v[4] = I),
              (v[5] = t))
            : (t = v[5]),
            v[6] !== h || v[7] !== m
              ? ((i = (0, n.jsx)("label", {
                  className: "absolute inset-0 cursor-interaction",
                  "aria-label": h,
                  htmlFor: m,
                })),
                (v[6] = h),
                (v[7] = m),
                (v[8] = i))
              : (i = v[8]),
            v[9] !== N || v[10] !== I
              ? ((a = (0, s.A)(
                  "z-10 cursor-interaction",
                  "checkmark" === N
                    ? "absolute inset-0 size-full opacity-0"
                    : (0, s.A)(
                        "relative shrink-0 appearance-auto accent-current",
                        "default" === I ? "mt-1 size-4" : "size-5",
                      ),
                )),
                (v[9] = N),
                (v[10] = I),
                (v[11] = a))
              : (a = v[11]))
          let P = null != b ? `${m}-description` : void 0
          ;(v[12] !== h ||
          v[13] !== y ||
          v[14] !== w ||
          v[15] !== m ||
          v[16] !== M ||
          v[17] !== j ||
          v[18] !== S ||
          v[19] !== a ||
          v[20] !== P ||
          v[21] !== A
            ? ((o = (0, n.jsx)("input", {
                id: m,
                className: a,
                "aria-label": h,
                "aria-describedby": P,
                autoFocus: y,
                type: "radio",
                name: M,
                value: A,
                checked: w,
                onChange: j,
                onClick: S,
              })),
              (v[12] = h),
              (v[13] = y),
              (v[14] = w),
              (v[15] = m),
              (v[16] = M),
              (v[17] = j),
              (v[18] = S),
              (v[19] = a),
              (v[20] = P),
              (v[21] = A),
              (v[22] = o))
            : (o = v[22]),
            v[23] !== w || v[24] !== N
              ? ((c = "checkmark" === N ? (0, n.jsx)(l.ALZ, { className: (0, s.A)(!w && "invisible") }) : null),
                (v[23] = w),
                (v[24] = N),
                (v[25] = c))
              : (c = v[25]))
          let T = "default" === I ? "text-sm font-medium" : "text-base"
          return (
            v[26] !== T ? ((d = (0, s.A)("text-default", T)), (v[26] = T), (v[27] = d)) : (d = v[27]),
            v[28] !== k || v[29] !== d
              ? ((u = (0, n.jsx)("span", { className: d, children: k })), (v[28] = k), (v[29] = d), (v[30] = u))
              : (u = v[30]),
            v[31] !== b || v[32] !== m
              ? ((g =
                  null != b
                    ? (0, n.jsx)("span", {
                        id: `${m}-description`,
                        className: "text-sm leading-5 text-secondary",
                        children: b,
                      })
                    : null),
                (v[31] = b),
                (v[32] = m),
                (v[33] = g))
              : (g = v[33]),
            v[34] !== u || v[35] !== g
              ? ((p = (0, n.jsxs)("span", {
                  className: "pointer-events-none relative flex min-w-0 flex-col gap-0.5",
                  children: [u, g],
                })),
                (v[34] = u),
                (v[35] = g),
                (v[36] = p))
              : (p = v[36]),
            v[37] !== p || v[38] !== t || v[39] !== i || v[40] !== o || v[41] !== c
              ? ((f = (0, n.jsxs)("div", { className: t, children: [i, o, c, p] })),
                (v[37] = p),
                (v[38] = t),
                (v[39] = i),
                (v[40] = o),
                (v[41] = c),
                (v[42] = f))
              : (f = v[42]),
            f
          )
        },
      },
    )
  },
  DDOY(e, t, i) {
    var n = i("To5n"),
      r = i("iiZm")
    function s(e, t, i) {
      return "localizedText" in t ? t.localizedText : e.formatMessage(t, i ?? t.values)
    }
    function a(e) {
      let t = (0, r.WE)(e.replaceAll("\u2013", "-"))
      return (e) => t(e.replaceAll("\u2013", "-"))
    }
    i.d(
      t,
      {},
      {
        Xl: function (e, t, i) {
          let r = (0, n.Rr)(e),
            s = new URLSearchParams(r.search)
          for (let [e, t] of Object.entries(i ?? {})) s.set(e, t)
          return (0, n.AO)({ ...r, search: s.toString(), hash: t })
        },
        aM: a,
        hr: function (e) {
          return e.join("")
        },
        hz: s,
        s9: function (e, t, i) {
          let n = i.trim()
          if (0 === n.length) return []
          let r = a(n),
            o = n.toLocaleLowerCase(t.locale)
          return e
            .flatMap((e) => {
              let i = s(t, e.title),
                n = r(i),
                a =
                  null != e.description &&
                  s(t, e.description, e.descriptionSearchValues).toLocaleLowerCase(t.locale).includes(o),
                l = [...(e.options ?? []), ...(e.keywords ?? [])].some((e) => r(s(t, e)) > 0)
              return 0 !== n || a || l
                ? [
                    {
                      id: e.id,
                      label: i,
                      score: n,
                      sectionSlug: e.section,
                      ...(null != e.path && { path: e.path }),
                      searchParams: e.searchParams,
                    },
                  ]
                : []
            })
            .sort((e, t) => t.score - e.score)
            .map(({ score: e, ...t }) => t)
        },
      },
    )
  },
  QyE3(e, t, i) {
    var n = i("alUj"),
      r = i("niyd"),
      s = i("on57"),
      a = i("H5Qk"),
      o = i("Uokk"),
      l = i("RRpo"),
      c = i("ygO2"),
      d = i("PTWq"),
      u = i("Y6nA")
    let g = (0, a.YK)({
      appshots: { id: "settings.section.appshots", defaultMessage: "Appshots" },
      import: { id: "settings.section.import.v2", defaultMessage: "Import" },
      security: { id: "settings.section.security", defaultMessage: "Security and login" },
      "keyboard-shortcuts": { id: "settings.section.keyboard-shortcuts", defaultMessage: "Keyboard shortcuts" },
      "codex-micro": { id: "settings.section.codex-micro", defaultMessage: "Codex Micro" },
      "usage-code-review": { id: "settings.section.codeReview", defaultMessage: "Code review" },
      chronicle: { id: "settings.section.chronicle", defaultMessage: "Computer history" },
      usage: { id: "settings.section.usage", defaultMessage: "Usage & billing" },
      analytics: { id: "settings.section.analytics", defaultMessage: "Analytics" },
      "consumer-view": { id: "settings.section.consumerView", defaultMessage: "Consumer analytics (internal)" },
      debug: { id: "settings.section.debug", defaultMessage: "Debug" },
      "computer-use": { id: "computerUse.label", defaultMessage: "Computer use" },
      worktrees: { id: "settings.section.worktrees.v2", defaultMessage: "Worktrees" },
      gateways: { id: "settings.gateways.title", defaultMessage: "Model Providers & Gateways" },
      "hooks-settings": { id: "settings.section.hooks-settings", defaultMessage: "Hooks" },
      connections: { id: "settings.section.connections", defaultMessage: "Connections" },
      "plugins-settings": { id: "settings.section.plugins-settings", defaultMessage: "Plugins" },
    })
    i.d(
      t,
      {},
      {
        gl: function (e) {
          let t,
            i,
            s = (0, r.c)(7),
            { codexMicroDeviceModel: a, showChatGptDataControlsLabel: c, showUsageOnlyLabel: d, slug: g } = e,
            p = void 0 !== c && c,
            f = void 0 !== d && d
          if ("codex-micro" === g && "creator-micro-v2" === (void 0 === a ? null : a)) {
            let e
            return (
              s[0] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, n.jsx)(o.A, { ...l.b.creatorMicro })), (s[0] = e))
                : (e = s[0]),
              e
            )
          }
          return (
            s[1] !== p || s[2] !== f || s[3] !== g
              ? ((t = (0, u.G)(g, f, p)), (s[1] = p), (s[2] = f), (s[3] = g), (s[4] = t))
              : (t = s[4]),
            s[5] !== t ? ((i = (0, n.jsx)(o.A, { ...t })), (s[5] = t), (s[6] = i)) : (i = s[6]),
            i
          )
        },
        s: function (e) {
          let t,
            i,
            s = (0, r.c)(8),
            { showChatGptDataControlsLabel: a, slug: l } = e
          if (
            void 0 !== a &&
            a &&
            ["browser-use", "data-controls", "debug", "keyboard-shortcuts", "security", "usage"].includes(l)
          ) {
            let e, t
            return (
              s[0] !== l ? ((e = (0, u.G)(l, !1, !0)), (s[0] = l), (s[1] = e)) : (e = s[1]),
              s[2] !== e ? ((t = (0, n.jsx)(o.A, { ...e })), (s[2] = e), (s[3] = t)) : (t = s[3]),
              t
            )
          }
          return (
            s[4] !== l ? ((t = g[l] ?? (0, u.G)(l)), (s[4] = l), (s[5] = t)) : (t = s[5]),
            s[6] !== t ? ((i = (0, n.jsx)(o.A, { ...t })), (s[6] = t), (s[7] = i)) : (i = s[7]),
            i
          )
        },
        vg: function (e) {
          let t,
            i,
            a,
            o,
            l,
            u,
            g,
            p,
            f,
            v,
            m,
            h,
            y,
            w,
            b = (0, r.c)(29)
          b[0] !== e
            ? (({
                children: i,
                className: a,
                contentClassName: o,
                chevronClassName: t,
                leadingVisual: l,
                color: g,
                size: p,
                ...u
              } = e),
              (b[0] = e),
              (b[1] = t),
              (b[2] = i),
              (b[3] = a),
              (b[4] = o),
              (b[5] = l),
              (b[6] = u),
              (b[7] = g),
              (b[8] = p))
            : ((t = b[1]), (i = b[2]), (a = b[3]), (o = b[4]), (l = b[5]), (u = b[6]), (g = b[7]), (p = b[8]))
          let x = void 0 === g ? "outline" : g,
            _ = void 0 === p ? "toolbar" : p,
            k =
              "toolbar" === _ &&
              (null != l ? "pe-3 ps-[calc((var(--spacing-token-button-composer)-var(--spacing)*5)/2-1px)]" : "px-3")
          return (
            b[9] !== a || b[10] !== k
              ? ((f = (0, s.A)("max-w-full justify-between", k, a)), (b[9] = a), (b[10] = k), (b[11] = f))
              : (f = b[11]),
            b[12] !== o
              ? ((v = (0, s.A)("flex min-w-0 flex-1 items-center gap-1.5", o)), (b[12] = o), (b[13] = v))
              : (v = b[13]),
            b[14] !== i || b[15] !== l || b[16] !== v
              ? ((m = (0, n.jsxs)("span", { className: v, children: [l, i] })),
                (b[14] = i),
                (b[15] = l),
                (b[16] = v),
                (b[17] = m))
              : (m = b[17]),
            b[18] !== t
              ? ((h = (0, s.A)("icon-2xs shrink-0 text-tertiary", t)), (b[18] = t), (b[19] = h))
              : (h = b[19]),
            b[20] !== h ? ((y = (0, n.jsx)(d.A, { className: h })), (b[20] = h), (b[21] = y)) : (y = b[21]),
            b[22] !== x || b[23] !== u || b[24] !== _ || b[25] !== f || b[26] !== m || b[27] !== y
              ? ((w = (0, n.jsxs)(c.$, { color: x, size: _, className: f, ...u, children: [m, y] })),
                (b[22] = x),
                (b[23] = u),
                (b[24] = _),
                (b[25] = f),
                (b[26] = m),
                (b[27] = y),
                (b[28] = w))
              : (w = b[28]),
            w
          )
        },
      },
    )
  },
  ZEx5(e, t, i) {
    i.d(t, { t: () => o })
    var n = i("alUj"),
      r = i("niyd"),
      s = i("on57"),
      a = i("bZug")
    function o(e) {
      let t,
        i,
        o,
        l = (0, r.c)(18),
        {
          children: c,
          className: d,
          contentOverflow: u,
          extendPanelRows: g,
          dividers: p,
          variant: f,
          decoration: v,
        } = e,
        m = void 0 !== g && g,
        h = void 0 === p || p,
        y = void 0 === f ? "default" : f,
        w = "overview" === y || "overviewRecommendation" === y,
        b = "default" === y || "boxed" === y,
        x = "flat" === y || "rows" === y ? a.s : a.r,
        _ = w ? "overview" : void 0
      return (
        l[0] !== d ||
        l[1] !== u ||
        l[2] !== v ||
        l[3] !== h ||
        l[4] !== m ||
        l[5] !== b ||
        l[6] !== w ||
        l[7] !== x ||
        l[8] !== y
          ? ((t = (0, s.A)(
              h ? x : "flex flex-col",
              "[--settings-row-padding-inline:initial]",
              (w || "recommendation" === y) && "rounded-[20px]",
              !w && "recommendation" !== y && "flat" !== y && "rows" !== y && "outlinedLarge" !== y && "rounded-2xl",
              "outlinedLarge" === y && "rounded-[30px] border border-default bg-transparent",
              "daybreak" === v && "daybreak-VsXdEH",
              "visible" === u ? "overflow-visible" : "overflow-hidden",
              b &&
                "border border-default [--settings-surface-background:initial] group-data-[density=compact]/settings:border-0 group-data-[density=compact]/settings:ring-1 group-data-[density=compact]/settings:ring-inset group-data-[density=compact]/settings:ring-border",
              "default" === y && [
                "[[data-settings-panel]_&]:rounded-none [[data-settings-panel]_&]:border-0 [[data-settings-panel]_&]:ring-0 [[data-settings-panel]_&]:[--settings-surface-background:transparent]",
                m
                  ? "[[data-settings-panel]_&]:-mx-4 [[data-settings-panel]_&>*]:rounded-xl"
                  : "[[data-settings-panel]_&]:[--settings-row-padding-inline:0px]",
                null == u && "[[data-settings-panel]_&]:overflow-visible",
                !m && h && "[[data-settings-panel]_&>*:not(:last-child)]:after:inset-x-0",
              ],
              w && [
                "group/settings-surface ring-1 ring-inset ring-border/80",
                h &&
                  "[&>*:not(:last-child)]:after:origin-bottom [&>*:not(:last-child)]:after:scale-y-50 [&>*:not(:last-child)]:after:opacity-80",
              ],
              "overview" === y && "bg-surface-card",
              "overviewRecommendation" === y &&
                "light:bg-[var(--color-background-security-recommendation,var(--color-surface-secondary))] dark:bg-transparent",
              "metered" === y && "ring-1 ring-inset ring-border-subtle",
              "secondary" === y && "bg-surface-secondary/92",
              "muted" === y && "bg-(--color-background-neutral-soft-alpha)/50 dark:bg-background-neutral-soft-alpha",
              "form" === y &&
                "border border-subtle bg-surface dark:bg-surface-secondary/92 group-data-[density=form]/settings:border-default group-data-[density=form]/settings:bg-transparent dark:group-data-[density=form]/settings:bg-transparent group-data-[density=form]/settings:[&>*:not(:last-child)]:after:inset-x-5 group-data-[density=form]/settings:[&>*:not(:last-child)]:after:h-px group-data-[density=form]/settings:[&>*:not(:last-child)]:after:bg-border-subtle",
              "outlined" === y && "border border-subtle bg-transparent",
              "flat" === y &&
                "relative bg-transparent before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-border before:content-[''] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-border after:content-['']",
              "input" === y && "border border-primary-outline bg-primary-soft",
              "recommendation" === y && "border border-default bg-secondary-soft dark:bg-transparent",
              d,
            )),
            (l[0] = d),
            (l[1] = u),
            (l[2] = v),
            (l[3] = h),
            (l[4] = m),
            (l[5] = b),
            (l[6] = w),
            (l[7] = x),
            (l[8] = y),
            (l[9] = t))
          : (t = l[9]),
        l[10] !== b || l[11] !== y
          ? ((i =
              b || "metered" === y
                ? {
                    backgroundColor: b
                      ? "var(--settings-surface-background, var(--color-background-panel, var(--color-background-neutral-soft-alpha)))"
                      : "var(--color-background-panel, var(--color-background-neutral-soft-alpha))",
                  }
                : void 0),
            (l[10] = b),
            (l[11] = y),
            (l[12] = i))
          : (i = l[12]),
        l[13] !== c || l[14] !== _ || l[15] !== t || l[16] !== i
          ? ((o = (0, n.jsx)("div", { "data-typography": _, className: t, style: i, children: c })),
            (l[13] = c),
            (l[14] = _),
            (l[15] = t),
            (l[16] = i),
            (l[17] = o))
          : (o = l[17]),
        o
      )
    }
  },
  YbE8(e, t, i) {
    let n = (0, i("xvF4").a)({
      name: "shield-checkmark-regular-32",
      canvas: {
        width: 32,
        height: 32,
        viewBox: "0 0 32 32",
        frame: { x: 0, y: 0, width: 32, height: 32 },
        inkBounds: { x: 4.087402, y: 2.083984, width: 23.814453, height: 28.453125 },
        visualBounds: { x: 4.087402, y: 2.083984, width: 23.814453, height: 28.453125 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 4.087402, y: 2.083984, width: 23.814453, height: 28.453125 },
        center: { x: 15.994629, y: 16.310547 },
        insets: { top: 2.083984, right: 4.098145, bottom: 1.462891, left: 4.087402 },
        anchors: {
          frame: { x: 16, y: 16 },
          ink: { x: 15.994629, y: 16.310547 },
          foreground: { x: 15.994629, y: 16.310547 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M19.725 11.25c0.4-0.575 1.175-0.725 1.75-0.35 0.575 0.4 0.725 1.175 0.35 1.75l-5.6 8.35c-0.55 0.8-1.7 0.875-2.35 0.175l-3.075-3.275c-0.45-0.5-0.425-1.3 0.075-1.775 0.5-0.475 1.3-0.425 1.775 0.075l2.2 2.35 4.875-7.3z" fill="currentColor"/> <path d="M14.3 2.45c1.075-0.475 2.325-0.475 3.4 0l7.65 3.35c1.55 0.675 2.55 2.2 2.55 3.875v7.375c0 3.675-1.275 6.525-3.35 8.725-2.05 2.15-4.8 3.625-7.675 4.625l-0.025 0c-0.55 0.2-1.15 0.175-1.7-0.025 0 0-0.025 0-0.025 0-2.875-1-5.625-2.45-7.675-4.6-2.075-2.2-3.375-5.05-3.375-8.725v-7.375c0-1.675 1-3.2 2.55-3.875l7.675-3.35zM16.7 4.725c-0.45-0.2-0.95-0.2-1.4 0l-7.675 3.35c-0.625 0.275-1.05 0.925-1.05 1.6v7.375c0 3.025 1.05 5.275 2.7 7 1.575 1.65 3.725 2.9 6.2 3.8l0.5 0.175 0.025 0c0.025 0.025 0.025 0.025 0.05 0 2.675-0.925 5-2.2 6.675-3.975 1.65-1.725 2.675-3.975 2.675-7v-7.375c0-0.7-0.4-1.325-1.05-1.6l-7.65-3.35z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    i.d(t, {}, { q: n })
  },
}
//# sourceMappingURL=944234.d2c49e39ce.js.map
