export const __rspack_esm_ids = [252537]
export const __webpack_modules__ = {
  c2F9(e, t, a) {
    let n = { STANDARD: "default", PREMIUM: "prolite" },
      r = { standardSeats: 5, premiumSeats: 0 },
      o = (e, t) => {
        let a = e.filter((e) => e.recurring?.interval != null),
          r = a.flatMap((e) => {
            if (null == e.id) return []
            let a = t?.[e.id]?.seat_type
            return a !== n.STANDARD && a !== n.PREMIUM ? [] : [{ lineItem: e, seatType: a }]
          }),
          o = r.length > 0,
          s = o || 1 !== a.length ? void 0 : a[0],
          l = r[0]?.lineItem ?? s
        if (!l?.recurring?.interval) return
        let c = r.filter(({ seatType: e }) => e === n.STANDARD),
          i = r.filter(({ seatType: e }) => e === n.PREMIUM),
          u = (e) => e.reduce((e, { lineItem: t }) => e + (t.quantity ?? 0), 0),
          d = (e) => e.reduce((e, { lineItem: t }) => e + t.subtotal.minorUnitsAmount, 0),
          h = o ? u(c) : (s?.quantity ?? 0),
          p = u(i),
          m = o ? d(c) : (s?.subtotal.minorUnitsAmount ?? 0),
          f = d(i)
        return {
          interval: "month" === l.recurring.interval ? "month" : "year",
          quantity: h + p,
          standardQuantity: h,
          premiumQuantity: p,
          standardAmountMinorUnits: m,
          premiumAmountMinorUnits: f,
          isMapped: o,
        }
      }
    function s({ configuredDefaultSeats: e, fallbackDefaultSeats: t, maxSeats: a, minimumSeats: n }) {
      return Math.max(n, Math.min(a, c(e) ?? t))
    }
    function l({ configuredSeatQuantities: e, maxSeats: t, minimumSeats: a }) {
      let n = c(null != e && "object" == typeof e && "default" in e ? e.default : void 0) ?? r.standardSeats,
        o = c(null != e && "object" == typeof e && "prolite" in e ? e.prolite : void 0) ?? r.premiumSeats,
        s = n + o
      return n < 0 || o < 0 || s < a || s > t ? { ...r } : { standardSeats: n, premiumSeats: o }
    }
    function c(e) {
      let t = "string" == typeof e && "" !== e.trim() ? Number(e) : e
      return "number" == typeof t && Number.isSafeInteger(t) ? t : null
    }
    a.d(
      t,
      {},
      {
        A9: () => 2,
        E2: function (e) {
          let t = "string" == typeof e ? new URLSearchParams(e) : e,
            a = t.get("promoCode")?.trim() || null,
            n = (null == a && t.get("promo_campaign")?.trim()) || null,
            r = t.get("price_interval") ?? t.get("selectedPlan") ?? (null != n ? "month" : "year")
          return {
            ...(function (e) {
              let t = e.get("seat_offer"),
                a = e.get("numSeats") ?? ""
              if (null == t) {
                let e = Number.parseInt(a, 10)
                return { requestedSeatQuantity: Number.isSafeInteger(e) && e > 0 ? e : null }
              }
              let n = /^[a-z0-9][a-z0-9_-]{0,63}$/.test(t) ? t : void 0,
                r = Number(a)
              return { seatOffer: n, requestedSeatQuantity: /^\d+$/.test(a) && r >= (n ? 1 : 2) && r <= 200 ? r : null }
            })(t),
            promoCode: a,
            promoCampaign: n,
            priceInterval: "month" === r ? "month" : "year",
          }
        },
        J4: "business_seat_offer_unavailable",
        NO: () => 5,
        QU: function (e, t) {
          if (null == t) return
          let a = 0
          for (let r of e) {
            if ("initial_invoice" === r.lineRole || !r.recurring?.interval) continue
            let e = r.id ? t[r.id]?.seat_type : void 0,
              o = r.quantity
            if ((e !== n.STANDARD && e !== n.PREMIUM) || null == o || !Number.isSafeInteger(o) || o < 0) return
            a += o
          }
          return a > 0 && a <= 0x7fffffff ? a : void 0
        },
        SE: "https://openai.com/contact-sales/?utm_medium=product&utm_source=website&utm_campaign=PLG-Business-201-seats",
        YL: s,
        YO: n,
        Yj: function (e, t) {
          let a = new URLSearchParams(e)
          return (
            a.delete("seat_offer"),
            1 === t && a.delete("numSeats"),
            a.size > 0 ? `/buy-business?${a.toString()}` : "/buy-business"
          )
        },
        ZQ: function (e, t) {
          let a = 0,
            r = 0
          for (let o of e) {
            if (null == o.recurring || ("lineRole" in o && "initial_invoice" === o.lineRole)) continue
            let e = null == o.id ? void 0 : t?.[o.id]?.seat_type,
              s = o.quantity
            if (
              null == o.recurring.interval ||
              (e !== n.STANDARD && e !== n.PREMIUM) ||
              null == s ||
              !Number.isSafeInteger(s) ||
              s < 0
            )
              return null
            ;((a += s), e === n.PREMIUM && (r += s))
          }
          return a > 0 && Number.isSafeInteger(a) ? r : null
        },
        bY: "https://openai.com/contact-sales/?utm_medium=product&utm_source=website&utm_campaign=PLG-Business-999-seats",
        bz: function ({ minimumSeats: e, maxSeats: t, getConfiguredSeatQuantities: a }) {
          if (e > 2 || t < 5) return !1
          let { standardSeats: n, premiumSeats: r } = l({ configuredSeatQuantities: a(), minimumSeats: e, maxSeats: t })
          return 5 === n && 0 === r
        },
        c8: function (e) {
          if (null != e.info_by_stripe_line_item_id) return e.info_by_stripe_line_item_id
          if (
            "open_ai" !== e.checkout_provider ||
            ("chatgptteamplan" !== e.plan_name && "self_serve_business_prolite" !== e.plan_name)
          )
            return null
          let t = e.checkout_state
          if (null == t || !Array.isArray(t.lineItems)) return null
          let a = {}
          for (let e of t.lineItems)
            "object" == typeof e &&
              null != e &&
              "id" in e &&
              "string" == typeof e.id &&
              "seatType" in e &&
              (e.seatType === n.STANDARD || e.seatType === n.PREMIUM) &&
              "initial_invoice" !== e.lineRole &&
              null != e.recurring &&
              (a[e.id] = { seat_type: e.seatType })
          return Object.keys(a).length > 0 ? a : null
        },
        eB: function ({ isFreeTrial: e, isStandardBusinessCheckout: t, serverEnabled: a, isEnabledForCheckout: n }) {
          return !e && t && ("true" === a || (null == a && n()))
        },
        et: function ({ input: e, metadata: t, eligibleCampaign: a }) {
          return null != e.promoCode && t?.plan_name === "chatgptteamplan"
            ? { promo_code: e.promoCode }
            : null == e.promoCode && null != a && "month" === e.priceInterval
              ? { promo_campaign: { promo_campaign_id: a, is_coupon_from_query_param: !0 } }
              : {}
        },
        hD: function (
          e,
          { checkoutUiMode: t, isPremiumSeatsEnabled: a, getConfiguredDefaultSeats: r, getConfiguredSeatQuantities: o },
        ) {
          let c = e.team_plan_data,
            i = "string" == typeof e.promo_campaign ? e.promo_campaign : e.promo_campaign?.promo_campaign_id
          if (
            "custom" !== t ||
            "chatgptteamplan" !== e.plan_name ||
            c?.price_interval !== "month" ||
            null != c.existing_workspace_id ||
            null != c.seat_quantities ||
            null == c.seat_quantity ||
            "team-1-month-free" === i ||
            !a() ||
            (5 !== c.seat_quantity &&
              c.seat_quantity !==
                s({ configuredDefaultSeats: r(), fallbackDefaultSeats: 5, maxSeats: 200, minimumSeats: 2 }))
          )
            return c
          let { standardSeats: u, premiumSeats: d } = l({
              configuredSeatQuantities: o(),
              maxSeats: 200,
              minimumSeats: 2,
            }),
            h = 5 === u && 0 === d ? c.seat_quantity : u
          return {
            ...c,
            seat_quantity: h + d,
            seat_quantities: [
              { seat_type: n.STANDARD, quantity: h },
              { seat_type: n.PREMIUM, quantity: d },
            ],
          }
        },
        hc: function ({ currentPlan: e, nextPlan: t, hasFreeTrialPromo: a, hideSeatPickerLayerEnabled: n }) {
          return n && a && "year" === e && "month" === t
        },
        n8: o,
        uW: function ({
          standardQuantity: e,
          premiumQuantity: t,
          minimumSeats: a,
          maximumSeats: n,
          assignedStandardMinimum: r = 0,
          assignedPremiumMinimum: o = 0,
        }) {
          let s = Math.max(r, a - t, 0),
            l = Math.max(o, a - e, 0)
          return {
            standardMinimum: s,
            premiumMinimum: l,
            standardMaximum: Math.max(s, n - t),
            premiumMaximum: Math.max(l, n - e),
          }
        },
        uZ: function ({ isFreeWorkspace: e, workspaceMemberCount: t, minimumSeats: a = 0 }) {
          let n = e && null != t && t > 0 ? t : void 0
          return { minimumSeats: Math.max(n ?? 2, a), defaultSeats: Math.max(n ?? 5, a) }
        },
        y: function ({ businessSeatLineItems: e, lineItems: t, subtotalMinorUnits: a }) {
          if (null == e || 0 === t.length) return null
          let n = o(t, e)
          if (
            null == n ||
            !n.isMapped ||
            n.quantity <= 0 ||
            n.standardAmountMinorUnits + n.premiumAmountMinorUnits !== a
          )
            return null
          let r = []
          return (
            n.standardQuantity > 0 &&
              r.push({ amountMinorUnits: n.standardAmountMinorUnits, quantity: n.standardQuantity, type: "standard" }),
            n.premiumQuantity > 0 &&
              r.push({ amountMinorUnits: n.premiumAmountMinorUnits, quantity: n.premiumQuantity, type: "premium" }),
            r.length > 0 ? r : null
          )
        },
        z7: ["us", "eu", "jp", "ca", "kr", "au", "sg", "in", "ae", "gb"],
      },
    )
  },
  GBSr(e, t, a) {
    a.d(t, { WorkspaceRecoveryGate: () => eY })
    var n = a("alUj"),
      r = a("niyd"),
      o = a("fo2r"),
      s = a("meUz"),
      l = a("To5n"),
      c = a("GLfw"),
      i = a("YitN"),
      u = a("Ot7V"),
      d = a("vV6o"),
      h = a("GaA7"),
      p = a("OWtl"),
      m = a("kfGJ"),
      f = a("hZax"),
      g = a("a6Zv"),
      x = a("c2F9"),
      y = a("Kwur"),
      w = a("dMvT"),
      v = a("UR81")
    function _(e) {
      let t = e?.account
      return t?.structure === "workspace" &&
        !0 === t.is_deactivated &&
        "account-owner" === t.account_user_role &&
        (0, v.Hw)(t.plan_type) &&
        !0 === t.eligible_for_reactivation &&
        e?.can_access_with_session !== !1
        ? e?.entitlement.has_active_subscription === !0
          ? "customer_portal"
          : "checkout"
        : null
    }
    let k = { $type: "protobuf_analytics_events.v1.ChatgptBusinessBillingActiveWorkspaceRecovered" }
    var b = a("Qj3r"),
      j = a("grs9"),
      M = a("LjYy"),
      A = a("jwbD"),
      I = a("AApV"),
      C = a("Uokk"),
      R = a("CLax"),
      S = a("SPnB"),
      N = a("h6fL"),
      L = a("d8A0"),
      E = a("zOE4"),
      P = a("yGJW"),
      q = a("kK7d"),
      T = a("VDGE"),
      W = a("D11z"),
      z = a("LhhH"),
      D = a("ygO2"),
      U = a("fUne"),
      B = a("mUDD"),
      G = a("MrQ5"),
      O = a("HOLv"),
      V = a("bVeK"),
      Y = a("zkPp"),
      F = a("RNul"),
      H = a("IO5C"),
      Q = a("RXHq"),
      $ = a("LDmY"),
      K = a("jzZi"),
      Z = a("on57"),
      X = a("H5Qk"),
      J = a("VsZQ"),
      ee = a("MM0V"),
      et = a("uhyx"),
      ea = a("ibLK")
    function en(e, t) {
      return e + Math.random() * (t - e)
    }
    function er(e, t, a) {
      return Math.min(Math.max(e, t), a)
    }
    var eo = "handle-f67LtL",
      es = "label-XuVSU2"
    let el = -(3 * Math.PI) / 4,
      ec = -Math.PI / 4
    function ei(e) {
      let t = er((e.labelAngle - el) / (ec - el), 0, 1),
        a = t * t * (3 - 2 * t),
        n = 22.5 + (6.6 - e.labelWidth - 22.5) * a,
        r = 19.5 + a + 10 * Math.sin(Math.PI * t) ** 2
      ;((e.label.style.transform = `translate(${n}px, ${r}px)`),
        e.pointer.style.setProperty("--angle", `${e.angle + Math.PI / 2}rad`))
    }
    function eu({ handle: e, home: t, position: a }) {
      e.style.transform = `translate3d(${a.x - t.x}px, ${a.y - t.y}px, 0)`
    }
    var ed = (e) =>
      (0, n.jsx)("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 30.1669 30.6539",
        fill: "currentColor",
        ...e,
        children: (0, n.jsx)("path", {
          stroke: "white",
          strokeWidth: 2.8,
          strokeLinejoin: "round",
          paintOrder: "stroke",
          d: "M12.9062 4.85638C13.2746 4.092 13.4588 3.70981 13.6402 3.5084C14.4072 2.65663 15.7597 2.65663 16.5267 3.5084C16.7081 3.70981 16.8923 4.092 17.2607 4.85637L23.5985 18.0063C24.1142 19.0762 24.3721 19.6112 24.4109 19.9096C24.5778 21.1902 23.4208 22.256 22.1313 22.0096C21.8308 21.9521 21.3043 21.6647 20.2513 21.0897L16.2534 18.9069C16.0261 18.7828 15.9125 18.7207 15.7989 18.6761C15.3396 18.4956 14.8273 18.4956 14.368 18.6761C14.2544 18.7207 14.1407 18.7828 13.9134 18.9069L9.91558 21.0897C8.86258 21.6647 8.33607 21.9521 8.03558 22.0096C6.74612 22.256 5.58913 21.1902 5.75595 19.9096C5.79483 19.6112 6.05267 19.0762 6.56834 18.0063L12.9062 4.85638Z",
        }),
      })
    function eh(e) {
      return (
        document.addEventListener("visibilitychange", e),
        () => document.removeEventListener("visibilitychange", e)
      )
    }
    function ep() {
      return !document.hidden
    }
    function em(e) {
      let t,
        a,
        o,
        l,
        c,
        i,
        u,
        d,
        h = (0, r.c)(29),
        { accountId: p, userId: m } = e,
        f = (0, J.A)(),
        g = (0, ea.U)("(min-width: 48rem)"),
        x = (0, I.useSyncExternalStore)(eh, ep, eg)
      h[0] !== p || h[1] !== m
        ? ((t = ["workspace-recovery", "member-names", m, p]), (h[0] = p), (h[1] = m), (h[2] = t))
        : (t = h[2])
      let w = g && x && null != m && null != p
      ;(h[3] !== p
        ? ((a = (e) => {
            let { signal: t } = e
            if (null == p) throw Error("Missing recovery workspace")
            return y.Request.safeGet("/accounts/{account_id}/reactivation/member_names", {
              parameters: { path: { account_id: p } },
              additionalHeaders: { "ChatGPT-Account-ID": p, [s.zBc]: p },
              signal: t,
            })
          }),
          (h[3] = p),
          (h[4] = a))
        : (a = h[4]),
        h[5] !== t || h[6] !== w || h[7] !== a
          ? ((o = { queryKey: t, enabled: w, queryFn: a, staleTime: 1 / 0, gcTime: 6e4, retry: !1 }),
            (h[5] = t),
            (h[6] = w),
            (h[7] = a),
            (h[8] = o))
          : (o = h[8]))
      let { data: v } = (0, b.I)(o),
        _ = (0, I.useRef)(null),
        k = (0, ea.U)("(prefers-reduced-motion: reduce)")
      if (
        (h[9] !== v?.length || h[10] !== k || h[11] !== x || h[12] !== g
          ? ((l = () => {
              if (_.current && v?.length && g && x && !k)
                return (function (e) {
                  let t = []
                  for (let [a, n] of e.querySelectorAll(`.${eo}`).entries()) {
                    let e = n.querySelector(`.${es}`),
                      r = n.querySelector("svg")
                    if (!e || !r) continue
                    let o = 0 === a ? ec : el
                    t.push({
                      handle: n,
                      label: e,
                      pointer: r,
                      angle: o,
                      targetAngle: o,
                      labelAngle: o,
                      heading: o,
                      angularVelocity: 0,
                      labelVelocity: 0,
                      home: { x: 0, y: 0 },
                      position: { x: 0, y: 0 },
                      bounds: { minX: 0, maxX: 0, minY: 0, maxY: 0 },
                      labelWidth: 0,
                      segments: [],
                      paceScale: en(0.9, 1.1),
                      restScale: en(0.85, 1.25),
                      waitUntil: 0,
                    })
                  }
                  let a = window.matchMedia("(hover: hover) and (pointer: fine)"),
                    n = { width: 0, height: 0 },
                    r = e.matches(":hover"),
                    o = !1,
                    s = 0,
                    l = 0,
                    c = 0
                  function i() {
                    ;(window.cancelAnimationFrame(s), window.clearTimeout(l), (s = l = c = 0))
                  }
                  function u(e) {
                    if (((s = 0), document.hidden)) return
                    let a = c ? er((e - c) / 1e3, 0.001, 0.05) : 1 / 60
                    c = e
                    let r = !1
                    for (let s of t)
                      (o &&
                        (function (e, t, a) {
                          if (!e.segments.length) {
                            if (a < e.waitUntil) return
                            e.segments = (function (e, t, a) {
                              let n = 2 + Math.floor(en(0, 4)),
                                r = [e.position],
                                o = [],
                                s = e.heading,
                                l = en(90, 180) * e.paceScale
                              for (let a = 0; a < n; a++) {
                                let c = r[a],
                                  i = a > 0 && a >= n - 2 && 0.42 > Math.random(),
                                  u = (function (e, { width: t, height: a }, n, r, o) {
                                    let { bounds: s, home: l } = e,
                                      c = Math.max(24, Math.min(0.3 * t, 0.24 * a, 190)),
                                      i = Math.min(12, (s.maxX - s.minX) / 4),
                                      u = Math.min(12, (s.maxY - s.minY) / 4),
                                      d = Math.hypot(n.x - l.x, n.y - l.y) > 0.32 * Math.min(t, a),
                                      h = n
                                    for (let e = 0; e < 10; e++) {
                                      let t,
                                        a = Math.random()
                                      t = o
                                        ? en(6, 20)
                                        : a < 0.2
                                          ? en(14, 34)
                                          : a < 0.72
                                            ? en(35, Math.min(90, c))
                                            : en(Math.min(85, c), c)
                                      let l = r + en(-0.85, 0.85)
                                      if (
                                        ((e > 4 || (d && 0.55 > Math.random())) &&
                                          (l =
                                            Math.atan2((s.minY + s.maxY) / 2 - n.y, (s.minX + s.maxX) / 2 - n.x) +
                                            en(-0.9, 0.9)),
                                        Math.hypot(
                                          (h = {
                                            x: er(n.x + Math.cos(l) * t, s.minX + i, s.maxX - i),
                                            y: er(n.y + Math.sin(l) * t, s.minY + u, s.maxY - u),
                                          }).x - n.x,
                                          h.y - n.y,
                                        ) > (o ? 4 : 10))
                                      )
                                        break
                                    }
                                    return h
                                  })(e, t, c, s, i),
                                  d = Math.hypot(u.x - c.x, u.y - c.y)
                                ;((s = Math.atan2(u.y - c.y, u.x - c.x)),
                                  (l = er(l * en(0.82, 1.18), 75, 205)),
                                  o.push(er((d / (l * (i ? 0.55 : 1))) * 1e3, 170, 1280)),
                                  r.push(u))
                              }
                              let c = r.map((t, a) =>
                                  0 === a || a === n
                                    ? { x: 0, y: 0 }
                                    : (function (e, t, a, n, r, o) {
                                        let s = Math.max(0.001, Math.hypot(t.x - e.x, t.y - e.y)),
                                          l = Math.max(0.001, Math.hypot(a.x - t.x, a.y - t.y)),
                                          c = (t.x - e.x) / s,
                                          i = (t.y - e.y) / s,
                                          u = (a.x - t.x) / l,
                                          d = (a.y - t.y) / l,
                                          h = c + u,
                                          p = i + d,
                                          m = Math.hypot(h, p)
                                        m < 0.01 && ((h = -i), (p = c), (m = 1))
                                        let f = Math.sqrt(Math.max(0, (1 + c * u + i * d) / 2)),
                                          g = Math.min(s / n, l / r) * en(0.85, 1.15) * Math.max(0.3, f),
                                          x = { x: (h / m) * g, y: (p / m) * g },
                                          y = 1
                                        for (let e of [-n / 3, r / 3])
                                          for (let [a, n, r] of [
                                            [x.x * e, o.minX - t.x, o.maxX - t.x],
                                            [x.y * e, o.minY - t.y, o.maxY - t.y],
                                          ])
                                            (a > 0 && (y = Math.min(y, r / a)), a < 0 && (y = Math.min(y, n / a)))
                                        return { x: x.x * y, y: x.y * y }
                                      })(r[a - 1], t, r[a + 1], o[a - 1], o[a], e.bounds),
                                ),
                                i = a
                              return o.map((e, t) => {
                                let a = r[t],
                                  n = r[t + 1],
                                  o = {
                                    from: a,
                                    to: n,
                                    start: i,
                                    duration: e,
                                    control1: { x: a.x + (c[t].x * e) / 3, y: a.y + (c[t].y * e) / 3 },
                                    control2: { x: n.x - (c[t + 1].x * e) / 3, y: n.y - (c[t + 1].y * e) / 3 },
                                  }
                                return ((i += e), o)
                              })
                            })(e, t, a)
                          }
                          for (; e.segments.length > 1 && a >= e.segments[1].start;) e.segments.shift()
                          let {
                            position: n,
                            tangent: r,
                            done: o,
                          } = (function (e, t) {
                            let { from: a, to: n, control1: r, control2: o } = e,
                              s = er((t - e.start) / e.duration, 0, 1),
                              l = 1 - s
                            return {
                              position: {
                                x: l ** 3 * a.x + 3 * l * l * s * r.x + 3 * l * s * s * o.x + s ** 3 * n.x,
                                y: l ** 3 * a.y + 3 * l * l * s * r.y + 3 * l * s * s * o.y + s ** 3 * n.y,
                              },
                              tangent: {
                                x: 3 * l * l * (r.x - a.x) + 6 * l * s * (o.x - r.x) + 3 * s * s * (n.x - o.x),
                                y: 3 * l * l * (r.y - a.y) + 6 * l * s * (o.y - r.y) + 3 * s * s * (n.y - o.y),
                              },
                              done: 1 === s,
                            }
                          })(e.segments[0], a)
                          e.position = n
                          let s = Math.hypot(r.x, r.y)
                          if (
                            (s > 0.01 &&
                              ((e.heading = Math.atan2(r.y, r.x)),
                              Math.abs(r.x / s) > 0.18 && (e.targetAngle = r.x > 0 ? ec : el)),
                            eu(e),
                            o)
                          ) {
                            e.segments = []
                            let t = Math.random()
                            e.waitUntil =
                              a + (t < 0.3 ? en(180, 450) : t < 0.75 ? en(650, 1800) : en(3e3, 6500)) * e.restScale
                          }
                        })(s, n, e),
                        ((function (e, t) {
                          if (
                            e.angle === e.targetAngle &&
                            e.labelAngle === e.angle &&
                            0 === e.angularVelocity &&
                            0 === e.labelVelocity
                          )
                            return !1
                          let a = Math.ceil(t / 0.008),
                            n = t / a
                          for (let t = 0; t < a; t++) {
                            ;((e.angularVelocity += ((e.targetAngle - e.angle) * 440 - 42 * e.angularVelocity) * n),
                              (e.angularVelocity = er(e.angularVelocity, -9, 9)))
                            let t = e.angle + e.angularVelocity * n
                            ;((e.angle = er(t, el, ec)),
                              e.angle !== t && (e.angularVelocity = 0),
                              (e.labelVelocity += ((e.angle - e.labelAngle) * 550 - 46 * e.labelVelocity) * n),
                              (e.labelAngle += e.labelVelocity * n))
                          }
                          let r = Math.abs(e.targetAngle - e.angle) > 5e-4 || Math.abs(e.angularVelocity) > 0.002,
                            o = Math.abs(e.angle - e.labelAngle) > 5e-4 || Math.abs(e.labelVelocity) > 0.002
                          return (
                            !r &&
                              ((e.angle = e.targetAngle),
                              (e.angularVelocity = 0),
                              o || ((e.labelAngle = e.angle), (e.labelVelocity = 0))),
                            ei(e),
                            r || o
                          )
                        })(s, a) ||
                          s.segments.length) &&
                          (r = !0))
                    if (r) s = window.requestAnimationFrame(u)
                    else if (o) {
                      c = 0
                      let a = Math.min(...t.map((e) => e.waitUntil))
                      l = window.setTimeout(
                        () => {
                          s = window.requestAnimationFrame(u)
                        },
                        Math.max(1, a - e),
                      )
                    }
                  }
                  function d() {
                    let l =
                      n.width > 0 &&
                      n.height > 0 &&
                      t.length > 0 &&
                      !document.hidden &&
                      (e.matches(":focus-visible") || (a.matches && r))
                    if (l === o) return
                    ;(i(), (o = l))
                    let c = l ? Math.floor(Math.random() * t.length) : -1,
                      d = performance.now()
                    for (let [e, a] of t.entries())
                      if (((a.segments = []), l)) {
                        let t = e === c ? en(120, 350) : en(1200, 3800)
                        a.waitUntil = Math.max(a.waitUntil, d + t * a.restScale)
                      }
                    document.hidden || (s = window.requestAnimationFrame(u))
                  }
                  function h() {
                    let a = e.clientWidth,
                      r = e.clientHeight,
                      s = a !== n.width || r !== n.height
                    if (!a || !r) {
                      ;((n = { width: a, height: r }), d())
                      return
                    }
                    for (let e of (s && (i(), (o = !1)), t)) {
                      let t = getComputedStyle(e.handle),
                        o = { x: parseFloat(t.left), y: parseFloat(t.top) },
                        { width: l, height: c } = e.label.getBoundingClientRect(),
                        i = 8 - Math.min(-2, 6.6 - l - 8),
                        u = Math.max(i, a - 8 - Math.max(29, 22.5 + l + 8)),
                        d = Math.max(10, r - 8 - Math.max(29, 20.5 + c + 10)),
                        h = n.width ? (e.position.x * a) / n.width : o.x,
                        p = n.height ? (e.position.y * r) / n.height : o.y
                      ;((e.position = { x: er(h, i, u), y: er(p, 10, d) }),
                        (s || l > e.labelWidth) && (e.segments = []),
                        (e.bounds = { minX: i, maxX: u, minY: 10, maxY: d }),
                        (e.labelWidth = l),
                        (e.home = o),
                        eu(e),
                        ei(e))
                    }
                    ;((n = { width: a, height: r }), d())
                  }
                  let p = new ResizeObserver(h)
                  for (let a of (p.observe(e), t)) p.observe(a.label)
                  function m(e) {
                    ;((r = "touch" !== e.pointerType), d())
                  }
                  function f() {
                    ;((r = !1), d())
                  }
                  ;(e.addEventListener("pointerenter", m), e.addEventListener("pointerleave", f))
                  let g = ["focus", "blur", "pointerdown", "keydown"]
                  for (let t of g) e.addEventListener(t, d)
                  return (
                    a.addEventListener("change", d),
                    h(),
                    () => {
                      for (let t of (i(),
                      p.disconnect(),
                      e.removeEventListener("pointerenter", m),
                      e.removeEventListener("pointerleave", f),
                      a.removeEventListener("change", d),
                      g))
                        e.removeEventListener(t, d)
                      for (let { handle: e, pointer: a, label: n } of t)
                        (e.style.removeProperty("transform"),
                          a.style.removeProperty("--angle"),
                          n.style.removeProperty("transform"))
                    }
                  )
                })(_.current)
            }),
            (h[9] = v?.length),
            (h[10] = k),
            (h[11] = x),
            (h[12] = g),
            (h[13] = l))
          : (l = h[13]),
        h[14] !== v || h[15] !== k || h[16] !== x || h[17] !== g
          ? ((c = [g, x, v, k]), (h[14] = v), (h[15] = k), (h[16] = x), (h[17] = g), (h[18] = c))
          : (c = h[18]),
        (0, I.useEffect)(l, c),
        !g)
      )
        return null
      let j = v?.length ? 0 : void 0
      return (
        h[19] !== v || h[20] !== f
          ? ((i = v?.length
              ? f.formatMessage(
                  {
                    id: "workspaceRecovery.deactivated.teamPhotoWithNames",
                    defaultMessage: "A team working together around a table, with cursors for {names}",
                  },
                  { names: f.formatList(v) },
                )
              : f.formatMessage({
                  id: "workspaceRecovery.deactivated.teamPhoto",
                  defaultMessage: "A team working together around a table",
                })),
            (h[19] = v),
            (h[20] = f),
            (h[21] = i))
          : (i = h[21]),
        h[22] !== v || h[23] !== x
          ? ((u = x && v?.slice(0, 3).map(ef)), (h[22] = v), (h[23] = x), (h[24] = u))
          : (u = h[24]),
        h[25] !== j || h[26] !== i || h[27] !== u
          ? ((d = (0, n.jsx)("div", {
              ref: _,
              className: "canvas-ZNr9nq",
              role: "img",
              tabIndex: j,
              "aria-label": i,
              children: u,
            })),
            (h[25] = j),
            (h[26] = i),
            (h[27] = u),
            (h[28] = d))
          : (d = h[28]),
        d
      )
    }
    function ef(e, t) {
      return (0, n.jsxs)(
        "div",
        {
          "aria-hidden": "true",
          className: eo,
          children: [
            (0, n.jsx)(ed, { className: "pointer-NuxuE9" }),
            (0, n.jsx)("bdi", { className: es, children: e }),
          ],
        },
        t,
      )
    }
    function eg() {
      return !1
    }
    var ex = a("vvrk"),
      ey = a("ZEx5"),
      ew = a("s9Qj")
    function ev(e) {
      let t,
        a,
        o,
        s,
        l,
        c,
        i,
        u,
        d,
        h,
        p = (0, r.c)(71),
        {
          selectableWorkspaces: m,
          workspaces: f,
          authenticationWorkspace: g,
          userLabel: x,
          pending: y,
          error: w,
          onBack: v,
          onAuthenticate: _,
          onChooseWorkspace: k,
          onSelectWorkspace: b,
        } = e,
        j = (0, J.A)(),
        M = null != v || m.length > 0,
        A = "authenticate" === w
      p[0] !== k || p[1] !== y || p[2] !== M
        ? ((t =
            null == k
              ? null
              : (0, n.jsx)(D.$, {
                  color: M ? "outlineGhost" : "primary",
                  disabled: null != y,
                  loading: "choose-workspace" === y,
                  radius: "full",
                  size: "dialog",
                  type: "button",
                  onClick: k,
                  children: (0, n.jsx)(C.A, { id: "workspaceRecovery.logOut", defaultMessage: "Log out" }),
                })),
          (p[0] = k),
          (p[1] = y),
          (p[2] = M),
          (p[3] = t))
        : (t = p[3])
      let I = t
      p[4] !== w || p[5] !== A
        ? ((a =
            null == w || A
              ? null
              : (0, n.jsxs)(n.Fragment, {
                  children: [
                    "switch-workspace" === w &&
                      (0, n.jsx)(C.A, {
                        id: "workspaceRecovery.switchError",
                        defaultMessage: "We couldn\u2019t switch workspaces. Please try again.",
                      }),
                    "other" === w &&
                      (0, n.jsx)(C.A, {
                        id: "workspaceRecovery.error",
                        defaultMessage: "We couldn\u2019t complete that request",
                      }),
                  ],
                })),
          (p[4] = w),
          (p[5] = A),
          (p[6] = a))
        : (a = p[6])
      let R = a
      if (M) {
        let e, t, a, r, o, s, l, c, i, u, d
        p[7] === Symbol.for("react.memo_cache_sentinel") ? ((e = { onEscapeKeyDown: e_ }), (p[7] = e)) : (e = p[7])
        let h = null != y
        if (
          (p[8] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, n.jsx)(U.L3, {
                children: (0, n.jsx)(C.A, {
                  id: "workspaceRecovery.launchWorkspace",
                  defaultMessage: "Launch a workspace",
                }),
              })),
              (p[8] = t))
            : (t = p[8]),
          p[9] !== x || p[10] !== f.length
            ? ((a = (0, n.jsx)(U.rr, {
                children:
                  null != x
                    ? (0, n.jsx)(C.A, {
                        id: "workspaceRecovery.workspaceCount",
                        defaultMessage: "{email} has access to {count, plural, one {# workspace} other {# workspaces}}",
                        values: { email: x, count: f.length },
                      })
                    : (0, n.jsx)(C.A, {
                        id: "workspaceRecovery.selectWorkspace",
                        defaultMessage: "Select a workspace to continue",
                      }),
              })),
              (p[9] = x),
              (p[10] = f.length),
              (p[11] = a))
            : (a = p[11]),
          p[12] !== R
            ? ((r =
                null != R &&
                (0, n.jsx)("div", {
                  className: "w-full",
                  children: (0, n.jsx)(ee.l, { variant: "errorNotice", content: R }),
                })),
              (p[12] = R),
              (p[13] = r))
            : (r = p[13]),
          p[14] !== j || p[15] !== b || p[16] !== y || p[17] !== m || p[18] !== f)
        ) {
          let e
          ;(p[20] !== j || p[21] !== b || p[22] !== y || p[23] !== m
            ? ((e = (e) => {
                let t = m.some((t) => t.account.account_id === e.account.account_id)
                return (0, n.jsx)(
                  ew._,
                  {
                    name:
                      e.account.name ||
                      j.formatMessage({
                        id: "workspaceRecovery.unnamedWorkspace",
                        defaultMessage: "Unnamed workspace",
                      }),
                    imageUrl: e.account.profile_picture_url ?? null,
                    personal: "personal" === e.account.structure,
                    description: t
                      ? null
                      : (0, n.jsx)(C.A, {
                          id: "workspaceRecovery.pickerUnavailable",
                          defaultMessage: "Unavailable with this sign-in",
                        }),
                    action: (0, n.jsx)(D.$, {
                      color: "outlineGhost",
                      disabled: !t || null != y,
                      loading: y === e.account.account_id,
                      radius: "full",
                      size: "dialog",
                      type: "button",
                      onClick: () => b(e),
                      children: (0, n.jsx)(C.A, { id: "workspaceRecovery.openWorkspace", defaultMessage: "Open" }),
                    }),
                  },
                  e.account.account_id,
                )
              }),
              (p[20] = j),
              (p[21] = b),
              (p[22] = y),
              (p[23] = m),
              (p[24] = e))
            : (e = p[24]),
            (o = f.map(e)),
            (p[14] = j),
            (p[15] = b),
            (p[16] = y),
            (p[17] = m),
            (p[18] = f),
            (p[19] = o))
        } else o = p[19]
        return (
          p[25] !== o
            ? ((s = (0, n.jsx)("div", {
                className: "w-full",
                role: "list",
                children: (0, n.jsx)(ey.t, { children: o }),
              })),
              (p[25] = o),
              (p[26] = s))
            : (s = p[26]),
          p[27] !== a || p[28] !== r || p[29] !== s
            ? ((l = (0, n.jsxs)(ex.ST, { title: t, subtitle: a, children: [r, s] })),
              (p[27] = a),
              (p[28] = r),
              (p[29] = s),
              (p[30] = l))
            : (l = p[30]),
          p[31] !== v || p[32] !== y
            ? ((c =
                null != v &&
                (0, n.jsx)(D.$, {
                  color: "outlineGhost",
                  disabled: null != y,
                  radius: "full",
                  size: "dialog",
                  onClick: v,
                  children: (0, n.jsx)(C.A, { id: "workspaceRecovery.deactivated.pickerBack", defaultMessage: "Back" }),
                })),
              (p[31] = v),
              (p[32] = y),
              (p[33] = c))
            : (c = p[33]),
          p[34] !== I || p[35] !== c
            ? ((i = (0, n.jsxs)("div", { className: "flex justify-center gap-2", children: [c, I] })),
              (p[34] = I),
              (p[35] = c),
              (p[36] = i))
            : (i = p[36]),
          p[37] !== l || p[38] !== i
            ? ((u = (0, n.jsx)("div", {
                className: "flex w-full flex-col items-center gap-6 px-6 py-10 md:px-12 md:py-20",
                children: (0, n.jsxs)("div", { className: "flex w-full max-w-md flex-col gap-6", children: [l, i] }),
              })),
              (p[37] = l),
              (p[38] = i),
              (p[39] = u))
            : (u = p[39]),
          p[40] !== u || p[41] !== h
            ? ((d = (0, n.jsx)(U.lG, {
                open: !0,
                showDialogClose: !1,
                shouldIgnoreClickOutside: !0,
                unstyledContent: !0,
                viewportSized: !0,
                contentClassName: "h-full w-full bg-surface text-default",
                contentProps: e,
                children: (0, n.jsx)("div", {
                  className: "flex h-full flex-col overflow-y-auto select-none",
                  ref: H.sW,
                  "aria-busy": h,
                  children: u,
                }),
              })),
              (p[40] = u),
              (p[41] = h),
              (p[42] = d))
            : (d = p[42]),
          d
        )
      }
      let S = A ? "compact" : "xxwide",
        N = null != y
      return (
        p[43] !== _ || p[44] !== y
          ? ((o = (e) => {
              ;(e.preventDefault(), null == y && _?.())
            }),
            (p[43] = _),
            (p[44] = y),
            (p[45] = o))
          : (o = p[45]),
        p[46] !== g?.sso_connection_name || p[47] !== _ || p[48] !== A
          ? ((s = A
              ? (0, n.jsxs)(n.Fragment, {
                  children: [
                    (0, n.jsx)(U.L3, {
                      className: "text-lg font-normal",
                      children: (0, n.jsx)(C.A, { id: "workspaceRecovery.signInErrorTitle", defaultMessage: "Oops!" }),
                    }),
                    (0, n.jsx)(U.rr, {
                      role: "alert",
                      children: (0, n.jsx)(C.A, {
                        id: "workspaceRecovery.signInError",
                        defaultMessage: "We couldn\u2019t sign you in. Please try again.",
                      }),
                    }),
                  ],
                })
              : (0, n.jsxs)(n.Fragment, {
                  children: [
                    (0, n.jsxs)(U.L3, {
                      className: "flex items-center gap-2 text-lg font-normal",
                      children: [
                        (0, n.jsx)(V.esp, {}),
                        (0, n.jsx)(C.A, {
                          id: "workspaceRecovery.authenticationTitle",
                          defaultMessage: "No Accessible Workspaces",
                        }),
                      ],
                    }),
                    (0, n.jsx)(U.rr, {
                      children: (0, n.jsx)(C.A, {
                        id: "workspaceRecovery.authenticationRequired",
                        defaultMessage:
                          "It looks like you're currently unable to access any of your accounts. Try waiting a minute and logging in again.",
                      }),
                    }),
                    null != _
                      ? (0, n.jsx)("p", {
                          children: g?.sso_connection_name
                            ? (0, n.jsx)(C.A, {
                                id: "workspaceRecovery.ssoSuggestion",
                                defaultMessage: "Logging in with SSO may fix these issues",
                              })
                            : (0, n.jsx)(C.A, {
                                id: "workspaceRecovery.noSsoSuggestion",
                                defaultMessage: "Logging in without SSO may fix these issues",
                              }),
                        })
                      : null,
                  ],
                })),
            (p[46] = g?.sso_connection_name),
            (p[47] = _),
            (p[48] = A),
            (p[49] = s))
          : (s = p[49]),
        p[50] !== R
          ? ((l = null != R && (0, n.jsx)("p", { className: "text-sm text-secondary", role: "alert", children: R })),
            (p[50] = R),
            (p[51] = l))
          : (l = p[51]),
        p[52] !== s || p[53] !== l
          ? ((c = (0, n.jsxs)("div", { className: "flex flex-col gap-6", children: [s, l] })),
            (p[52] = s),
            (p[53] = l),
            (p[54] = c))
          : (c = p[54]),
        p[55] !== g?.sso_connection_name || p[56] !== _ || p[57] !== y || p[58] !== A
          ? ((i =
              null != _
                ? (0, n.jsx)(D.$, {
                    color: "primary",
                    disabled: null != y,
                    loading: "authenticate" === y,
                    radius: "full",
                    size: "dialog",
                    type: "submit",
                    children: A
                      ? (0, n.jsx)(C.A, { id: "workspaceRecovery.retrySignIn", defaultMessage: "Try again" })
                      : (0, n.jsx)(n.Fragment, {
                          children: g?.sso_connection_name
                            ? (0, n.jsx)(C.A, {
                                id: "workspaceRecovery.logInWithSso",
                                defaultMessage: "Log in with SSO",
                              })
                            : (0, n.jsx)(C.A, { id: "workspaceRecovery.logIn", defaultMessage: "Log in" }),
                        }),
                  })
                : null),
            (p[55] = g?.sso_connection_name),
            (p[56] = _),
            (p[57] = y),
            (p[58] = A),
            (p[59] = i))
          : (i = p[59]),
        p[60] !== I || p[61] !== i
          ? ((u = (0, n.jsxs)(B.Es, { expandSingleButton: !1, children: [i, I] })),
            (p[60] = I),
            (p[61] = i),
            (p[62] = u))
          : (u = p[62]),
        p[63] !== u || p[64] !== N || p[65] !== o || p[66] !== c
          ? ((d = (0, n.jsxs)(B.R4, {
              as: "form",
              className: "select-none",
              size: "viewport",
              ref: H.sW,
              "aria-busy": N,
              onSubmit: o,
              children: [c, u],
            })),
            (p[63] = u),
            (p[64] = N),
            (p[65] = o),
            (p[66] = c),
            (p[67] = d))
          : (d = p[67]),
        p[68] !== d || p[69] !== S
          ? ((h = (0, n.jsx)(U.lG, {
              open: !0,
              showDialogClose: !1,
              shouldIgnoreClickOutside: !0,
              size: S,
              variant: "chatgpt",
              children: d,
            })),
            (p[68] = d),
            (p[69] = S),
            (p[70] = h))
          : (h = p[70]),
        h
      )
    }
    function e_(e) {
      return e.preventDefault()
    }
    let ek = (0, X.YK)({
      member: {
        id: "workspaceRecovery.deactivated.memberHeading",
        defaultMessage: "Ask your workspace owner to bring your team back to ChatGPT",
      },
      owner: { id: "workspaceRecovery.deactivated.bringTeamBack", defaultMessage: "Bring your team back to ChatGPT" },
      deactivated: { id: "workspaceRecovery.title", defaultMessage: "Your workspace has been deactivated" },
    })
    function eb(e) {
      let t,
        a,
        o,
        s,
        l,
        c,
        i,
        u,
        d,
        h,
        p,
        m,
        f,
        g,
        x,
        y,
        w,
        k,
        b,
        j,
        M,
        A,
        R,
        S,
        N,
        L,
        E,
        P,
        q,
        T,
        W,
        z,
        B,
        G,
        O,
        V,
        Y,
        F,
        H,
        Q,
        $,
        K,
        X,
        ea,
        en = (0, r.c)(133),
        {
          activeWorkspaces: er,
          error: eo,
          onChooseWorkspace: es,
          recoveryWorkspaces: el,
          onPersonal: ec,
          onRecover: ei,
          onSelectWorkspace: eu,
          pending: ed,
          workspace: eh,
        } = e,
        ep = (0, J.A)(),
        ef = (0, I.useRef)(null),
        [eg, ex] = (0, I.useState)(!1)
      en[0] !== eh ? ((t = _(eh)), (en[0] = eh), (en[1] = t)) : (t = en[1])
      let ey = null != t
      en[2] !== er ? ((a = er.find(eM)), (en[2] = er), (en[3] = a)) : (a = en[3])
      let ew = a,
        e_ = eh?.account.account_user_role
      if (
        en[4] !== er ||
        en[5] !== ey ||
        en[6] !== ep ||
        en[7] !== es ||
        en[8] !== e ||
        en[9] !== el ||
        en[10] !== e_ ||
        en[11] !== eg ||
        en[12] !== eh
      ) {
        M = Symbol.for("react.early_return_sentinel")
        e: {
          let t, a, r, _, I
          ;((c =
            eh?.account.eligible_for_reactivation === !0 &&
            (0, v.Hw)(eh.account.plan_type) &&
            null != e_ &&
            "account-owner" !== e_),
            (u = ey ? ek.owner : ek.deactivated),
            (l = (d = ey || c) ? "dialog" : "formAction"),
            en[39] !== er || en[40] !== el
              ? ((t = [...er, ...el]), (en[39] = er), (en[40] = el), (en[41] = t))
              : (t = en[41]),
            en[42] !== t || en[43] !== eh
              ? ((a = t.filter((e) => e.account.account_id !== eh?.account.account_id)),
                (en[42] = t),
                (en[43] = eh),
                (en[44] = a))
              : (a = en[44]))
          let q = a
          if (
            (en[45] !== es || en[46] !== q.length
              ? ((r = q.length > 0 ? () => ex(!0) : es), (en[45] = es), (en[46] = q.length), (en[47] = r))
              : (r = en[47]),
            (i = r),
            eg && q.length > 0)
          ) {
            let t, a
            ;(en[48] === Symbol.for("react.memo_cache_sentinel") ? ((t = () => ex(!1)), (en[48] = t)) : (t = en[48]),
              en[49] !== e || en[50] !== q
                ? ((a = (0, n.jsx)(ev, { ...e, selectableWorkspaces: q, onBack: t })),
                  (en[49] = e),
                  (en[50] = q),
                  (en[51] = a))
                : (a = en[51]),
              (M = a))
            break e
          }
          ;((s = U.lG),
            (f = !0),
            (g = !1),
            (x = !0),
            (y = !0),
            (w = !0),
            (k = "recoverySurface-KEtIJ3"),
            en[52] === Symbol.for("react.memo_cache_sentinel")
              ? ((b = {
                  onEscapeKeyDown: ej,
                  onOpenAutoFocus: (e) => {
                    ;(e.preventDefault(), ef.current?.focus())
                  },
                }),
                (en[52] = b))
              : (b = en[52]),
            (p = (0, Z.A)("grid h-full overflow-y-auto", d && "md:grid-cols-2")),
            (m = "modal-deactivated-workspace"),
            (P =
              "relative flex min-w-0 flex-col px-6 py-[max(64px,calc(56px+env(safe-area-inset-top)),calc(24px+env(safe-area-inset-bottom)))] max-[374px]:px-5 md:px-8 md:py-24"),
            en[53] !== ep
              ? ((_ = ep.formatMessage({ id: "workspaceRecovery.deactivated.wordmark", defaultMessage: "ChatGPT" })),
                (en[53] = ep),
                (en[54] = _))
              : (_ = en[54]),
            en[55] === Symbol.for("react.memo_cache_sentinel")
              ? ((I = (0, Z.A)("wordmark-gdGmJk", "absolute start-6 h-[14px] w-20 max-[374px]:start-5")), (en[55] = I))
              : (I = en[55]),
            en[56] !== _
              ? ((h = (0, n.jsx)(et.A, { "aria-label": _, className: I })), (en[56] = _), (en[57] = h))
              : (h = en[57]))
          let T = c ? "mt-8 mb-auto md:my-auto" : "my-auto"
          ;(en[58] !== T
            ? ((E = (0, Z.A)("mx-auto flex w-full max-w-[402px] flex-col gap-6 md:max-w-[450px]", T)),
              (en[58] = T),
              (en[59] = E))
            : (E = en[59]),
            (N = "flex flex-col gap-2"),
            (L = d
              ? (0, n.jsx)(U.rr, {
                  className: "text-[16px] leading-[26px] tracking-[-0.32px] wrap-break-word text-tertiary",
                  children: eh?.account.name
                    ? (0, n.jsx)(C.A, {
                        id: "workspaceRecovery.deactivated.namedStatus",
                        defaultMessage: "Your {workspaceName} workspace is deactivated",
                        values: { workspaceName: eh.account.name },
                      })
                    : (0, n.jsx)(C.A, {
                        id: "workspaceRecovery.deactivated.status",
                        defaultMessage: "Your workspace is deactivated",
                      }),
                })
              : (0, n.jsx)(U.rr, {
                  className: "sr-only",
                  children: (0, n.jsx)(C.A, {
                    id: "workspaceRecovery.description",
                    defaultMessage: "Choose how to continue after this workspace was deactivated",
                  }),
                })),
            (o = U.L3),
            (S = !0),
            (j = ef),
            (A = -1),
            (R = (0, Z.A)(
              "text-[28px] leading-[34px] font-normal tracking-[0.39px] wrap-break-word outline-none",
              c && "memberHeading-SaOrrB",
              !d && "text-center",
            )))
        }
        ;((en[4] = er),
          (en[5] = ey),
          (en[6] = ep),
          (en[7] = es),
          (en[8] = e),
          (en[9] = el),
          (en[10] = e_),
          (en[11] = eg),
          (en[12] = eh),
          (en[13] = o),
          (en[14] = s),
          (en[15] = l),
          (en[16] = c),
          (en[17] = i),
          (en[18] = u),
          (en[19] = d),
          (en[20] = h),
          (en[21] = p),
          (en[22] = m),
          (en[23] = f),
          (en[24] = g),
          (en[25] = x),
          (en[26] = y),
          (en[27] = w),
          (en[28] = k),
          (en[29] = b),
          (en[30] = j),
          (en[31] = M),
          (en[32] = A),
          (en[33] = R),
          (en[34] = S),
          (en[35] = N),
          (en[36] = L),
          (en[37] = E),
          (en[38] = P))
      } else
        ((o = en[13]),
          (s = en[14]),
          (l = en[15]),
          (c = en[16]),
          (i = en[17]),
          (u = en[18]),
          (d = en[19]),
          (h = en[20]),
          (p = en[21]),
          (m = en[22]),
          (f = en[23]),
          (g = en[24]),
          (x = en[25]),
          (y = en[26]),
          (w = en[27]),
          (k = en[28]),
          (b = en[29]),
          (j = en[30]),
          (M = en[31]),
          (A = en[32]),
          (R = en[33]),
          (S = en[34]),
          (N = en[35]),
          (L = en[36]),
          (E = en[37]),
          (P = en[38]))
      if (M !== Symbol.for("react.early_return_sentinel")) return M
      ;(en[60] !== c || en[61] !== u || en[62] !== d || en[63] !== eh
        ? ((q =
            !d && eh?.account.name
              ? (0, n.jsx)(C.A, {
                  id: "workspaceRecovery.deactivated.namedHeading",
                  defaultMessage: "Your {workspaceName} workspace has been deactivated",
                  values: { workspaceName: eh.account.name },
                })
              : (0, n.jsx)(C.A, { ...(c ? ek.member : u) })),
          (en[60] = c),
          (en[61] = u),
          (en[62] = d),
          (en[63] = eh),
          (en[64] = q))
        : (q = en[64]),
        en[65] !== j || en[66] !== q || en[67] !== A || en[68] !== R
          ? ((T = (0, n.jsx)("h1", { ref: j, tabIndex: A, className: R, children: q })),
            (en[65] = j),
            (en[66] = q),
            (en[67] = A),
            (en[68] = R),
            (en[69] = T))
          : (T = en[69]),
        en[70] !== o || en[71] !== T || en[72] !== S
          ? ((W = (0, n.jsx)(o, { asChild: S, children: T })), (en[70] = o), (en[71] = T), (en[72] = S), (en[73] = W))
          : (W = en[73]),
        en[74] !== W || en[75] !== N || en[76] !== L
          ? ((z = (0, n.jsxs)("div", { className: N, children: [L, W] })),
            (en[74] = W),
            (en[75] = N),
            (en[76] = L),
            (en[77] = z))
          : (z = en[77]),
        en[78] !== d ? ((B = d && (0, n.jsx)(eI, {})), (en[78] = d), (en[79] = B)) : (B = en[79]))
      let eb = !d && "items-center"
      en[80] !== eb ? ((G = (0, Z.A)("flex w-full flex-col gap-3", eb)), (en[80] = eb), (en[81] = G)) : (G = en[81])
      let eA = e.loading || null != ed
      return (
        en[82] !== eo
          ? ((O =
              null != eo &&
              (0, n.jsx)(ee.l, {
                variant: "errorNotice",
                content: (0, n.jsx)(C.A, {
                  id: "workspaceRecovery.error",
                  defaultMessage: "We couldn\u2019t complete that request",
                }),
              })),
            (en[82] = eo),
            (en[83] = O))
          : (O = en[83]),
        en[84] !== ey || en[85] !== ei || en[86] !== ed
          ? ((V =
              ey &&
              (0, n.jsx)(D.$, {
                color: "primary",
                disabled: null != ed,
                loading: "recover" === ed,
                className: "min-h-[42px] max-w-full justify-center text-[14px] leading-5 tracking-[-0.15px]",
                radius: "full",
                size: "dialog",
                onClick: ei,
                children: (0, n.jsx)(C.A, {
                  id: "workspaceRecovery.deactivated.reactivate",
                  defaultMessage: "Reactivate your workspace",
                }),
              })),
            (en[84] = ey),
            (en[85] = ei),
            (en[86] = ed),
            (en[87] = V))
          : (V = en[87]),
        en[88] !== l || en[89] !== ec || en[90] !== eu || en[91] !== ed || en[92] !== ew
          ? ((Y =
              (null != ew || null != ec) &&
              (0, n.jsx)(D.$, {
                color: "outlineGhost",
                disabled: null != ed,
                loading: "personal" === ed || (null != ew && ed === ew.account.account_id),
                className: "min-h-[42px] max-w-full justify-center text-[14px] leading-5 tracking-[-0.15px]",
                radius: "full",
                size: l,
                onClick: () => (ew ? eu(ew) : ec?.()),
                children:
                  null == ew
                    ? (0, n.jsx)(C.A, {
                        id: "workspaceRecovery.createPersonal",
                        defaultMessage: "Create a personal workspace",
                      })
                    : (0, n.jsx)(C.A, {
                        id: "workspaceRecovery.deactivated.switchPersonal",
                        defaultMessage: "Switch to personal account",
                      }),
              })),
            (en[88] = l),
            (en[89] = ec),
            (en[90] = eu),
            (en[91] = ed),
            (en[92] = ew),
            (en[93] = Y))
          : (Y = en[93]),
        en[94] !== l || en[95] !== i || en[96] !== ed
          ? ((F =
              null != i &&
              (0, n.jsx)(D.$, {
                color: "outlineGhost",
                disabled: null != ed,
                loading: "choose-workspace" === ed,
                className: "min-h-[42px] max-w-full justify-center text-[14px] leading-5 tracking-[-0.15px]",
                radius: "full",
                size: l,
                onClick: i,
                children: (0, n.jsx)(C.A, {
                  id: "workspaceRecovery.deactivated.anotherAccount",
                  defaultMessage: "Log in to another account",
                }),
              })),
            (en[94] = l),
            (en[95] = i),
            (en[96] = ed),
            (en[97] = F))
          : (F = en[97]),
        en[98] !== G || en[99] !== eA || en[100] !== O || en[101] !== V || en[102] !== Y || en[103] !== F
          ? ((H = (0, n.jsxs)("div", { className: G, "aria-busy": eA, children: [O, V, Y, F] })),
            (en[98] = G),
            (en[99] = eA),
            (en[100] = O),
            (en[101] = V),
            (en[102] = Y),
            (en[103] = F),
            (en[104] = H))
          : (H = en[104]),
        en[105] !== z || en[106] !== B || en[107] !== H || en[108] !== E
          ? ((Q = (0, n.jsxs)("div", { className: E, children: [z, B, H] })),
            (en[105] = z),
            (en[106] = B),
            (en[107] = H),
            (en[108] = E),
            (en[109] = Q))
          : (Q = en[109]),
        en[110] !== h || en[111] !== Q || en[112] !== P
          ? (($ = (0, n.jsxs)("div", { className: P, children: [h, Q] })),
            (en[110] = h),
            (en[111] = Q),
            (en[112] = P),
            (en[113] = $))
          : ($ = en[113]),
        en[114] !== e.userId || en[115] !== d || en[116] !== eh
          ? ((K =
              d &&
              (0, n.jsx)(em, {
                userId: e.userId,
                accountId:
                  eh?.account.is_deactivated && !1 !== eh.can_access_with_session ? eh.account.account_id : null,
              })),
            (en[114] = e.userId),
            (en[115] = d),
            (en[116] = eh),
            (en[117] = K))
          : (K = en[117]),
        en[118] !== p || en[119] !== m || en[120] !== $ || en[121] !== K
          ? ((X = (0, n.jsxs)("div", { className: p, "data-testid": m, children: [$, K] })),
            (en[118] = p),
            (en[119] = m),
            (en[120] = $),
            (en[121] = K),
            (en[122] = X))
          : (X = en[122]),
        en[123] !== s ||
        en[124] !== f ||
        en[125] !== g ||
        en[126] !== x ||
        en[127] !== y ||
        en[128] !== w ||
        en[129] !== k ||
        en[130] !== b ||
        en[131] !== X
          ? ((ea = (0, n.jsx)(s, {
              open: f,
              showDialogClose: g,
              shouldIgnoreClickOutside: x,
              unstyledContent: y,
              viewportSized: w,
              contentClassName: k,
              contentProps: b,
              children: X,
            })),
            (en[123] = s),
            (en[124] = f),
            (en[125] = g),
            (en[126] = x),
            (en[127] = y),
            (en[128] = w),
            (en[129] = k),
            (en[130] = b),
            (en[131] = X),
            (en[132] = ea))
          : (ea = en[132]),
        ea
      )
    }
    function ej(e) {
      return e.preventDefault()
    }
    function eM(e) {
      return "personal" === e.account.structure
    }
    let eA = [
      {
        icon: (0, n.jsx)(O.I, { asset: Q.D }),
        message: (0, X.zR)({
          id: "workspaceRecovery.deactivated.restoreWork",
          defaultMessage: "Restore past chats and continue building with Codex",
        }),
      },
      {
        icon: (0, n.jsx)(O.I, { asset: $.g }),
        message: (0, X.zR)({
          id: "workspaceRecovery.deactivated.handOffToAgents",
          defaultMessage: "Hand off work to always-on agents for Premium seats",
        }),
      },
      {
        icon: (0, n.jsx)(
          (e) =>
            (0, n.jsx)("svg", {
              xmlns: "http://www.w3.org/2000/svg",
              width: 20,
              height: 20,
              viewBox: "0 0 20 20",
              ...e,
              children: (0, n.jsx)("path", {
                fill: "currentColor",
                fillRule: "evenodd",
                d: "M10.0173 1.41848C10.2718 1.41848 10.5305 1.45142 10.788 1.52039L16.3769 3.01844C17.705 3.37449 18.5805 4.57602 18.5805 5.88869C18.5805 6.14341 18.5475 6.40232 18.4785 6.66004L16.6552 13.4677C16.3138 14.7418 15.1951 15.596 13.9472 15.6649C13.7579 16.9022 12.7476 17.8975 11.4453 18.0116L5.12593 18.5643C5.04364 18.5715 4.96187 18.5751 4.88078 18.5751C3.4553 18.5751 2.24177 17.4848 2.11519 16.038L1.43941 8.31434C1.43223 8.23212 1.42871 8.15044 1.42871 8.06943C1.42871 6.64401 2.51913 5.43032 3.96578 5.30359L6.7607 5.05848L7.14644 3.62293C7.50263 2.2948 8.70444 1.41848 10.0173 1.41848ZM2.75902 8.07127C2.75902 8.11355 2.76086 8.15619 2.76461 8.1991L3.44039 15.9218C3.50639 16.6762 4.13896 17.2447 4.88229 17.2447C4.92444 17.2447 4.96694 17.2429 5.00972 17.2391L11.33 16.6864C12.0842 16.6201 12.653 15.9877 12.653 15.2446C12.653 15.2024 12.6512 15.1599 12.6474 15.1171L12.2265 10.3114L10.2666 10.4833C10.1974 10.4893 10.1287 10.4923 10.0605 10.4923C8.86489 10.4923 7.84667 9.57849 7.74019 8.36512L7.5605 6.3241L4.08199 6.62879C3.32759 6.69487 2.75902 7.32792 2.75902 8.07127ZM10.0175 2.74928C9.29189 2.74928 8.62748 3.23362 8.43062 3.96766L8.17086 4.93543L8.71089 4.88856C8.79169 4.8815 8.87244 4.878 8.95292 4.878C9.60386 4.878 10.2377 5.1066 10.7402 5.5282L12.4521 6.96473C13.0167 7.43855 13.3703 8.11814 13.4345 8.85242L13.914 14.3358C14.5881 14.2819 15.1854 13.8122 15.3701 13.1229L17.1943 6.31531C17.2324 6.17305 17.2505 6.03013 17.2505 5.88951C17.2505 5.16381 16.7663 4.49934 16.0322 4.30262L10.4433 2.80555C10.3011 2.76747 10.1582 2.74928 10.0175 2.74928ZM8.88668 6.21082L9.06539 8.24891C9.11117 8.77014 9.5483 9.16294 10.0619 9.16294L12.1103 8.98719L12.1093 8.96863C12.0758 8.58576 11.891 8.23135 11.5966 7.98426L9.88472 6.54774C9.62276 6.32792 9.29248 6.2093 8.95313 6.2093C8.93101 6.2093 8.90885 6.20981 8.88668 6.21082Z",
              }),
            }),
          {},
        ),
        message: (0, X.zR)({
          id: "workspaceRecovery.deactivated.collaborateInChatGPTSpace",
          defaultMessage: "Collaborate with your team and agents in ChatGPT Space",
        }),
      },
      {
        icon: (0, n.jsx)(O.I, { asset: K.p }),
        message: (0, X.zR)({
          id: "workspaceRecovery.deactivated.businessData",
          defaultMessage: "Business data isn't used for training by default",
        }),
      },
    ]
    function eI() {
      let e,
        t = (0, r.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)("ul", {
              className: "flex flex-col gap-3 text-[16px] leading-[26px] tracking-[-0.32px] text-secondary md:gap-4",
              children: eA.map(eC),
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    function eC(e) {
      let { icon: t, message: a } = e
      return (0, n.jsxs)(
        "li",
        {
          className: "flex items-start gap-3 py-0.5",
          children: [
            (0, n.jsx)("span", {
              "aria-hidden": "true",
              className: "flex h-[26px] w-5 shrink-0 items-center justify-center",
              children: t,
            }),
            (0, n.jsx)(C.A, { ...a }),
          ],
        },
        a.id,
      )
    }
    function eR(e) {
      let t,
        a,
        o,
        s,
        l = (0, r.c)(15),
        c = (0, f.Ou)("891114417")
      if (e.requiresAuthentication) {
        let t
        return (
          l[0] !== e
            ? ((t = (0, n.jsx)(ev, { ...e, selectableWorkspaces: e.activeWorkspaces })), (l[0] = e), (l[1] = t))
            : (t = l[1]),
          t
        )
      }
      if (e.isDeactivated && c.get("recovery_screen_enabled", !1)) {
        let t,
          a = e.workspace?.account.account_id
        return (
          l[2] !== e || l[3] !== a
            ? ((t = (0, n.jsx)(eb, { ...e }, a)), (l[2] = e), (l[3] = a), (l[4] = t))
            : (t = l[4]),
          t
        )
      }
      return (
        l[5] !== e.isDeactivated
          ? ((t = (0, n.jsx)(U.L3, {
              className: "text-lg font-normal",
              children: (0, n.jsx)(eN, { isDeactivated: e.isDeactivated }),
            })),
            (l[5] = e.isDeactivated),
            (l[6] = t))
          : (t = l[6]),
        l[7] !== e.isDeactivated
          ? ((a = (0, n.jsx)(U.rr, {
              className: "sr-only",
              children: e.isDeactivated
                ? (0, n.jsx)(C.A, {
                    id: "workspaceRecovery.description",
                    defaultMessage: "Choose how to continue after this workspace was deactivated",
                  })
                : (0, n.jsx)(C.A, {
                    id: "workspaceRecovery.checkingDescription",
                    defaultMessage: "Your workspace must be checked before you can continue",
                  }),
            })),
            (l[7] = e.isDeactivated),
            (l[8] = a))
          : (a = l[8]),
        l[9] !== e ? ((o = (0, n.jsx)(eS, { ...e })), (l[9] = e), (l[10] = o)) : (o = l[10]),
        l[11] !== t || l[12] !== a || l[13] !== o
          ? ((s = (0, n.jsx)(U.lG, {
              open: !0,
              showDialogClose: !1,
              shouldIgnoreClickOutside: !0,
              size: "compact",
              variant: "chatgpt",
              children: (0, n.jsxs)(B.R4, {
                ref: H.sW,
                className: "gap-4 p-4 select-none",
                "data-testid": "modal-deactivated-workspace",
                size: "viewport",
                variant: "chatgpt",
                children: [t, a, o],
              }),
            })),
            (l[11] = t),
            (l[12] = a),
            (l[13] = o),
            (l[14] = s))
          : (s = l[14]),
        s
      )
    }
    function eS(e) {
      let t,
        a,
        o,
        s,
        l,
        c,
        i,
        u,
        d,
        h = (0, r.c)(43),
        {
          activeWorkspaces: p,
          recoveryWorkspaces: m,
          accountId: f,
          error: g,
          isDeactivated: x,
          loading: y,
          onChooseWorkspace: w,
          onPersonal: v,
          onRecover: k,
          onSelectWorkspace: b,
          pending: j,
          userId: M,
          userLabel: A,
          workspace: I,
        } = e
      h[0] !== I ? ((t = _(I)), (h[0] = I), (h[1] = t)) : (t = h[1])
      let R = t,
        S = y || null != j
      return (
        h[2] !== p.length || h[3] !== x || h[4] !== v || h[5] !== j
          ? ((a = (e) => {
              ;(e.preventDefault(), x && 0 === p.length && null == j && v?.())
            }),
            (h[2] = p.length),
            (h[3] = x),
            (h[4] = v),
            (h[5] = j),
            (h[6] = a))
          : (a = h[6]),
        h[7] !== f ||
        h[8] !== R ||
        h[9] !== x ||
        h[10] !== k ||
        h[11] !== b ||
        h[12] !== j ||
        h[13] !== m ||
        h[14] !== M ||
        h[15] !== I
          ? ((o = x
              ? (0, n.jsxs)(n.Fragment, {
                  children: [
                    null != I &&
                      (m.some((e) => e.account.account_id !== I.account.account_id)
                        ? (0, n.jsx)(G.Ab, {
                            disabled: null != j,
                            surface: "chatgpt",
                            triggerButton: (0, n.jsxs)(D.$, {
                              color: "ghost",
                              size: "dialog",
                              disabled: null != j,
                              children: [
                                (0, n.jsx)(eq, { workspace: I }),
                                (0, n.jsx)("span", {
                                  className: "truncate",
                                  children: (0, n.jsx)(eP, { workspace: I }),
                                }),
                                (0, n.jsx)(V.Aq_, {}),
                              ],
                            }),
                            children: m.map((e) =>
                              (0, n.jsx)(
                                G.ms.Item,
                                {
                                  disabled: null != j || e.account.account_id === I.account.account_id,
                                  onSelect: () => b(e),
                                  children: (0, n.jsx)(eP, { workspace: e }),
                                },
                                e.account.account_id,
                              ),
                            ),
                          })
                        : (0, n.jsxs)("div", {
                            className: "flex items-center gap-2 text-base",
                            children: [
                              (0, n.jsx)(eq, { workspace: I }),
                              (0, n.jsx)("span", { className: "truncate", children: (0, n.jsx)(eP, { workspace: I }) }),
                            ],
                          })),
                    (0, n.jsxs)("ul", {
                      className: "flex list-disc flex-col gap-1 ps-5 text-sm",
                      children: [
                        (0, n.jsx)("li", {
                          children: (0, n.jsx)(C.A, {
                            id: "workspaceRecovery.historyUnavailable",
                            defaultMessage: "Your chat history and settings will not be available",
                          }),
                        }),
                        (0, n.jsx)("li", {
                          children: (0, n.jsx)(C.A, {
                            id: "workspaceRecovery.otherWorkspaces",
                            defaultMessage:
                              "You will still be able to use ChatGPT with the other workspaces associated with this email address",
                          }),
                        }),
                      ],
                    }),
                    null != R
                      ? (0, n.jsxs)("div", {
                          className: "flex flex-col gap-2",
                          children: [
                            (0, n.jsx)("p", {
                              className: "text-sm",
                              children: (0, n.jsx)(eL, { accountId: f, action: R, userId: M }),
                            }),
                            (0, n.jsx)(D.$, {
                              className: "w-full justify-center",
                              color: "outlineGhost",
                              disabled: null != j,
                              loading: "recover" === j,
                              radius: "full",
                              size: "dialog",
                              onClick: k,
                              children:
                                "customer_portal" === R
                                  ? (0, n.jsx)(C.A, {
                                      id: "workspaceRecovery.manageSubscription",
                                      defaultMessage: "Manage subscription",
                                    })
                                  : (0, n.jsx)(C.A, {
                                      id: "workspaceRecovery.purchaseSubscriptionButton",
                                      defaultMessage: "Purchase subscription",
                                    }),
                            }),
                          ],
                        })
                      : null,
                  ],
                })
              : null),
            (h[7] = f),
            (h[8] = R),
            (h[9] = x),
            (h[10] = k),
            (h[11] = b),
            (h[12] = j),
            (h[13] = m),
            (h[14] = M),
            (h[15] = I),
            (h[16] = o))
          : (o = h[16]),
        h[17] !== g
          ? ((s = g
              ? (0, n.jsx)("p", {
                  className: "text-sm text-secondary",
                  role: "alert",
                  children: (0, n.jsx)(C.A, {
                    id: "workspaceRecovery.error",
                    defaultMessage: "We couldn\u2019t complete that request",
                  }),
                })
              : null),
            (h[17] = g),
            (h[18] = s))
          : (s = h[18]),
        h[19] !== x
          ? ((l = x ? (0, n.jsx)("hr", { className: "border-default" }) : null), (h[19] = x), (h[20] = l))
          : (l = h[20]),
        h[21] !== p || h[22] !== b || h[23] !== j
          ? ((c =
              p.length > 0
                ? (0, n.jsxs)("section", {
                    "aria-labelledby": "workspace-recovery-select-workspace",
                    className: "flex flex-col gap-2",
                    children: [
                      (0, n.jsx)("h3", {
                        className: "text-base font-normal",
                        id: "workspace-recovery-select-workspace",
                        children: (0, n.jsx)(C.A, {
                          id: "workspaceRecovery.selectWorkspace",
                          defaultMessage: "Select a workspace to continue",
                        }),
                      }),
                      (0, n.jsx)("div", {
                        className: "flex w-full flex-col gap-2",
                        children: p.map((e) => {
                          let t = e.account.account_id
                          return (0, n.jsx)(
                            Y.fy,
                            {
                              density: "compact",
                              icon:
                                "personal" === e.account.structure
                                  ? (0, n.jsx)(V.CHX, {})
                                  : (0, n.jsx)(eq, { workspace: e }),
                              isDisabled: null != j,
                              isSelected: !1,
                              rightText: j === t ? (0, n.jsx)(F.y, {}) : (0, n.jsx)(V.uM3, {}),
                              title:
                                "personal" === e.account.structure
                                  ? (0, n.jsx)(C.A, {
                                      id: "workspaceRecovery.personalAccount",
                                      defaultMessage: "Personal account",
                                    })
                                  : (0, n.jsx)(eP, { workspace: e }),
                              onSelect: () => b(e),
                            },
                            t,
                          )
                        }),
                      }),
                    ],
                  })
                : null),
            (h[21] = p),
            (h[22] = b),
            (h[23] = j),
            (h[24] = c))
          : (c = h[24]),
        h[25] !== p.length || h[26] !== x || h[27] !== v || h[28] !== j || h[29] !== A
          ? ((i =
              x && 0 === p.length && null != v
                ? (0, n.jsxs)("section", {
                    className: "flex flex-col gap-6 text-sm",
                    children: [
                      (0, n.jsxs)("div", {
                        className: "flex flex-col gap-2",
                        children: [
                          (0, n.jsx)("h3", {
                            className: "text-base font-normal",
                            children: (0, n.jsx)(C.A, {
                              id: "workspaceRecovery.createPersonalTitle",
                              defaultMessage: "Create a personal workspace to continue",
                            }),
                          }),
                          (0, n.jsx)(C.A, {
                            id: "workspaceRecovery.createPersonalExplanation",
                            defaultMessage:
                              "Because your workspace has been deactivated, you need to create a personal workspace to continue using ChatGPT",
                          }),
                        ],
                      }),
                      (0, n.jsxs)("div", {
                        className: "flex items-center justify-between gap-4",
                        children: [
                          (0, n.jsx)("span", {
                            className: "min-w-0 truncate",
                            children:
                              A ??
                              (0, n.jsx)(C.A, {
                                id: "workspaceRecovery.personalAccountFallback",
                                defaultMessage: "Personal account",
                              }),
                          }),
                          (0, n.jsx)(D.$, {
                            color: "primary",
                            disabled: null != j,
                            loading: "personal" === j,
                            radius: "full",
                            size: "dialog",
                            type: "submit",
                            children: (0, n.jsx)(C.A, {
                              id: "workspaceRecovery.createPersonal",
                              defaultMessage: "Create a personal workspace",
                            }),
                          }),
                        ],
                      }),
                    ],
                  })
                : null),
            (h[25] = p.length),
            (h[26] = x),
            (h[27] = v),
            (h[28] = j),
            (h[29] = A),
            (h[30] = i))
          : (i = h[30]),
        h[31] !== w || h[32] !== j
          ? ((u =
              null != w
                ? (0, n.jsx)(Y.fy, {
                    density: "compact",
                    icon: (0, n.jsx)(O.I, { className: "rtl:-scale-x-100", asset: W.o }),
                    isDisabled: null != j,
                    isSelected: !1,
                    rightText: "choose-workspace" === j ? (0, n.jsx)(F.y, {}) : (0, n.jsx)(V.uM3, {}),
                    title: (0, n.jsx)(C.A, {
                      id: "workspaceRecovery.signInToAnotherWorkspace",
                      defaultMessage: "Sign in to another workspace",
                    }),
                    onSelect: w,
                  })
                : null),
            (h[31] = w),
            (h[32] = j),
            (h[33] = u))
          : (u = h[33]),
        h[34] !== S ||
        h[35] !== a ||
        h[36] !== o ||
        h[37] !== s ||
        h[38] !== l ||
        h[39] !== c ||
        h[40] !== i ||
        h[41] !== u
          ? ((d = (0, n.jsxs)("form", {
              "aria-busy": S,
              className: "flex w-full flex-col gap-4 text-start select-none",
              onSubmit: a,
              children: [o, s, l, c, i, u],
            })),
            (h[34] = S),
            (h[35] = a),
            (h[36] = o),
            (h[37] = s),
            (h[38] = l),
            (h[39] = c),
            (h[40] = i),
            (h[41] = u),
            (h[42] = d))
          : (d = h[42]),
        d
      )
    }
    function eN(e) {
      let t,
        a = (0, r.c)(2),
        { isDeactivated: o } = e
      return (
        a[0] !== o
          ? ((t = o
              ? (0, n.jsx)(C.A, {
                  id: "workspaceRecovery.title",
                  defaultMessage: "Your workspace has been deactivated",
                })
              : (0, n.jsx)(C.A, { id: "workspaceRecovery.unavailableTitle", defaultMessage: "Workspace unavailable" })),
            (a[0] = o),
            (a[1] = t))
          : (t = a[1]),
        t
      )
    }
    function eL(e) {
      let t,
        a,
        o,
        s,
        l = (0, r.c)(14),
        { action: c, accountId: i, userId: u } = e,
        d = "customer_portal" === c && null != i
      ;(l[0] !== i
        ? ((t = (e) => {
            let { signal: t } = e
            return q.CodexRequest.safeGet("/subscriptions/deactivated_workspace_invoice_context", {
              parameters: { query: { account_id: i ?? "" } },
              signal: t,
            })
          }),
          (l[0] = i),
          (l[1] = t))
        : (t = l[1]),
        l[2] !== i || l[3] !== u
          ? ((a = ["workspace-recovery", "invoice-context", u, i]), (l[2] = i), (l[3] = u), (l[4] = a))
          : (a = l[4]),
        l[5] !== d || l[6] !== t || l[7] !== a
          ? ((o = { enabled: d, queryFn: t, queryKey: a, refetchOnWindowFocus: !1, retry: !1, staleTime: 0 }),
            (l[5] = d),
            (l[6] = t),
            (l[7] = a),
            (l[8] = o))
          : (o = l[8]))
      let { data: h } = (0, b.I)(o)
      if ("checkout" === c) {
        let e
        return (
          l[9] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(C.A, {
                id: "workspaceRecovery.purchaseSubscription",
                defaultMessage: "Purchase a new subscription to reactivate your workspace",
              })),
              (l[9] = e))
            : (e = l[9]),
          e
        )
      }
      if (h?.available && "renewal" === h.invoice_kind) {
        let e
        return (
          l[10] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(C.A, {
                id: "workspaceRecovery.renewalPayment",
                defaultMessage:
                  "Payment failed when we tried to renew your subscription. Resolve the outstanding payment to reactivate your workspace.",
              })),
              (l[10] = e))
            : (e = l[10]),
          e
        )
      }
      if (h?.available && "true_up" === h.invoice_kind) {
        let e
        return (
          l[11] !== h.additional_paid_seats
            ? ((e = (0, n.jsx)(C.A, {
                id: "workspaceRecovery.seatIncreasePayment",
                defaultMessage:
                  "{additionalPaidSeats, plural, one {<b># seat</b> was} other {<b># seats</b> were}} recently added to your organization, and payment failed when we tried to charge you. Resolve the outstanding payment to reactivate your workspace.",
                values: { additionalPaidSeats: h.additional_paid_seats, b: eE },
              })),
              (l[11] = h.additional_paid_seats),
              (l[12] = e))
            : (e = l[12]),
          e
        )
      }
      return (
        l[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, n.jsx)(C.A, {
              id: "workspaceRecovery.outstandingPayment",
              defaultMessage: "Resolve the outstanding payment to reactivate your workspace",
            })),
            (l[13] = s))
          : (s = l[13]),
        s
      )
    }
    function eE(e) {
      return (0, n.jsx)("strong", { children: e })
    }
    function eP(e) {
      let t,
        a = (0, r.c)(2),
        { workspace: o } = e
      return (
        a[0] !== o.account.name
          ? ((t =
              o.account.name ||
              (0, n.jsx)(C.A, { id: "workspaceRecovery.unnamedWorkspace", defaultMessage: "Unnamed workspace" })),
            (a[0] = o.account.name),
            (a[1] = t))
          : (t = a[1]),
        t
      )
    }
    function eq(e) {
      let t,
        a = (0, r.c)(3),
        { workspace: o } = e,
        s = o.account.name ?? null,
        l = o.account.profile_picture_url ?? null
      return (
        a[0] !== s || a[1] !== l
          ? ((t = (0, n.jsx)(z.e, { alt: "", name: s, src: l })), (a[0] = s), (a[1] = l), (a[2] = t))
          : (t = a[2]),
        t
      )
    }
    var eT = a("vTAO"),
      eW = a("NWpa"),
      ez = a("o6kC")
    function eD(e) {
      let t,
        a,
        s,
        c,
        i,
        u,
        d,
        h,
        m,
        f,
        g,
        x,
        y,
        w,
        M,
        W,
        z,
        D,
        U,
        B,
        G,
        O,
        V,
        Y,
        F,
        H,
        Q,
        $,
        K,
        Z = (0, r.c)(137),
        { actions: X, automaticRecovery: J, children: ee } = e,
        et = (0, o.gh)(p.u),
        ea = (0, N.As)(),
        en = (0, l.zy)()
      Z[0] !== en.pathname
        ? ((t =
            en.pathname.startsWith("/checkout/") ||
            "/payments/success" === en.pathname ||
            "/payments/success-team" === en.pathname ||
            "/onboarding/owner" === en.pathname),
          (Z[0] = en.pathname),
          (Z[1] = t))
        : (t = Z[1])
      let er = t,
        eo = (0, o.Ul)(eW._),
        es = eo?.userId === ea.userId ? eo : null,
        el = es?.accountId ?? ea.accountId
      Z[2] === Symbol.for("react.memo_cache_sentinel") ? ((a = { enabled: !1 }), (Z[2] = a)) : (a = Z[2])
      let { error: ec } = (0, o._U)(L.t, ea.accountId, a)
      Z[3] !== ea.accountId || Z[4] !== ec
        ? ((s = (0, L.W)(ec, ea.accountId)), (Z[3] = ea.accountId), (Z[4] = ec), (Z[5] = s))
        : (s = Z[5])
      let ei = s
      Z[6] !== ea.authMethod || Z[7] !== ea.userId || Z[8] !== el
        ? ((c = (0, A.TE)(ea.authMethod) && null != ea.userId && null != el),
          (Z[6] = ea.authMethod),
          (Z[7] = ea.userId),
          (Z[8] = el),
          (Z[9] = c))
        : (c = Z[9])
      let eu = c,
        ed = eu && !er
      ;(Z[10] !== X || Z[11] !== ea.accountId || Z[12] !== ea.userId || Z[13] !== et || Z[14] !== el
        ? ((i = async (e) => {
            let t,
              a,
              { signal: n } = e
            try {
              t = X.beginAccountCheck?.(ea.accountId, ea.userId, n)
            } catch {}
            let r = null != el && el === et.get(R.PO) && ea.userId === et.get(S.o8)
            try {
              ;((a = r
                ? await et.queryClient.fetchQuery({ ...et.query.getOptions(R._k, el), staleTime: 0 })
                : await q.CodexRequest.safeGet("/accounts/check/{version}", {
                    parameters: { path: { version: "v4-2023-04-27" } },
                    signal: n,
                  })),
                n.throwIfAborted())
            } catch (e) {
              try {
                t?.(e)
              } catch {}
              throw e
            }
            try {
              t?.()
            } catch {}
            if (null != el && null != ea.userId) {
              let e = await X.isCurrentAccount(el, ea.userId)
              ;(n.throwIfAborted(), e && !r && et.queryClient.setQueryData((0, R.kJ)(el, ea.userId), a))
              let t = a.accounts[el],
                o = et.get(eW._)
              t?.account.is_deactivated === !0 && el === ea.accountId
                ? et.set(eW._, { accountId: el, userId: ea.userId })
                : t?.account.is_deactivated === !1 &&
                  o?.accountId === el &&
                  o.userId === ea.userId &&
                  (e &&
                    "workspace" === t.account.structure &&
                    (0, v.Hw)(t.account.plan_type) &&
                    !1 !== t.can_access_with_session &&
                    (0, ez.L)(et, el),
                  et.set(eW._, null),
                  et.queryClient.invalidateQueries({ queryKey: ["accounts", "check"] }))
            }
            return a
          }),
          (Z[10] = X),
          (Z[11] = ea.accountId),
          (Z[12] = ea.userId),
          (Z[13] = et),
          (Z[14] = el),
          (Z[15] = i))
        : (i = Z[15]),
        Z[16] !== ea.userId || Z[17] !== el
          ? ((u = ["workspace-recovery", "accounts-check", ea.userId, el]),
            (Z[16] = ea.userId),
            (Z[17] = el),
            (Z[18] = u))
          : (u = Z[18]),
        Z[19] !== ed || Z[20] !== i || Z[21] !== u
          ? ((d = {
              enabled: ed,
              queryFn: i,
              queryKey: u,
              refetchOnMount: "always",
              refetchOnWindowFocus: !1,
              retry: !1,
              staleTime: 0,
            }),
            (Z[19] = ed),
            (Z[20] = i),
            (Z[21] = u),
            (Z[22] = d))
          : (d = Z[22]))
      let { data: eh, error: ep, isFetching: em, isFetchedAfterMount: ef, refetch: eg } = (0, b.I)(d),
        ex = null == el ? void 0 : eh?.accounts[el],
        ey = ea.accountId === el && ex?.account.is_deactivated === !0,
        ew = null != X.authenticateWorkspace && ex?.can_access_with_session === !1,
        ev = ef && null == ep && null != ex,
        e_ = null != J || null != es || (ei && el === ea.accountId) || (null != el && (!ev || ey || ew))
      Z[23] !== ex ? ((h = _(ex)), (Z[23] = ex), (Z[24] = h)) : (h = Z[24])
      let ek = h,
        [eb, ej] = (0, I.useState)(null),
        [eM, eA] = (0, I.useState)(null),
        eI = (0, I.useRef)(null),
        eC = (0, I.useRef)(null),
        [eS, eN] = (0, I.useState)(null)
      Z[25] !== J || Z[26] !== e_ || Z[27] !== er || Z[28] !== eb || Z[29] !== eg
        ? ((m = () => {
            e_ && null == eb && null == J && !er && eg()
          }),
          (Z[25] = J),
          (Z[26] = e_),
          (Z[27] = er),
          (Z[28] = eb),
          (Z[29] = eg),
          (Z[30] = m))
        : (m = Z[30])
      let eL = (0, I.useEffectEvent)(m)
      Z[31] === Symbol.for("react.memo_cache_sentinel")
        ? ((f = async (e, t, a) => {
            let n = void 0 === a ? "other" : a
            if (null != eI.current) return
            let r = new AbortController()
            ;((eI.current = r),
              ej({ controller: r, id: e }),
              eA((e) => ("authenticate" === e && "authenticate" === n ? e : null)))
            try {
              ;(await t(r.signal), r.signal.aborted || eA(null))
            } catch {
              r.signal.aborted || eA(n)
            }
            eI.current === r && ((eI.current = null), ej(null))
          }),
          (Z[31] = f))
        : (f = Z[31])
      let eE = f
      Z[32] !== ek || Z[33] !== X || Z[34] !== ea.userId || Z[35] !== eg || Z[36] !== et || Z[37] !== el || Z[38] !== ex
        ? ((g = () => {
            eE("recover", async (e) => {
              let t = ea.userId
              if (null == el || null == ex || null == ek) return
              if (null == t || !(await X.isCurrentAccount(el, t)))
                throw Error("Authenticated workspace changed during recovery")
              if ((e.throwIfAborted(), "customer_portal" === ek)) {
                let t = await q.CodexRequest.safeGet("/payments/customer_portal", {
                  parameters: { query: { account_id: el } },
                  signal: e,
                })
                ;(e.throwIfAborted(), X.openCustomerPortal(t.url))
                return
              }
              let a = async () => {
                  let a = await eg()
                  if ((e.throwIfAborted(), !(await X.isCurrentAccount(el, t))))
                    throw Error("Authenticated workspace changed during recovery")
                  if ((e.throwIfAborted(), a.isError)) return ex
                  let n = a.data?.accounts[el]
                  if (
                    n?.account.structure !== "workspace" ||
                    "account-owner" !== n.account.account_user_role ||
                    !(0, v.Hw)(n.account.plan_type) ||
                    !1 === n.can_access_with_session
                  )
                    throw Error("Unable to verify the reactivation workspace")
                  return (e.throwIfAborted(), n)
                },
                n = await a()
              if (!1 === n.account.is_deactivated)
                return void (0, P.yy)(et, k, {
                  stage: "CHATGPT_BUSINESS_BILLING_ACTIVE_WORKSPACE_RECOVERY_STAGE_PREFLIGHT",
                })
              try {
                await X.openCheckout(n, e, { userId: t, isCurrent: () => X.isCurrentAccount(el, t) })
              } catch (e) {
                if (
                  e instanceof T.fk &&
                  400 === e.status &&
                  "workspace_reactivation_not_allowed" === e.errorCode &&
                  !1 === (await a()).account.is_deactivated
                )
                  return void (0, P.yy)(et, k, {
                    stage: "CHATGPT_BUSINESS_BILLING_ACTIVE_WORKSPACE_RECOVERY_STAGE_CHECKOUT_REJECTION",
                  })
                throw e
              }
            })
          }),
          (Z[32] = ek),
          (Z[33] = X),
          (Z[34] = ea.userId),
          (Z[35] = eg),
          (Z[36] = et),
          (Z[37] = el),
          (Z[38] = ex),
          (Z[39] = g))
        : (g = Z[39])
      let eP = g,
        eq = null == J ? null : en.key
      Z[40] !== ek ||
      Z[41] !== X ||
      Z[42] !== ea.accountId ||
      Z[43] !== ea.userId ||
      Z[44] !== J ||
      Z[45] !== eq ||
      Z[46] !== eh ||
      Z[47] !== ep ||
      Z[48] !== eP ||
      Z[49] !== eu ||
      Z[50] !== el ||
      Z[51] !== ex
        ? ((x = (e) => {
            null == J ||
              null == eq ||
              eC.current === eq ||
              (async () => {
                let t = J.accountId
                if (null != t && t !== ea.accountId && null != J.switchToTarget) {
                  let a = eh?.accounts[t]
                  return (
                    !!(
                      eu &&
                      null == ep &&
                      a?.account.account_id === t &&
                      null != _(a) &&
                      (await J.switchToTarget(a, e))
                    ) && "switching"
                  )
                }
                return (
                  null != J.accountId &&
                  J.accountId === ea.accountId &&
                  null != el &&
                  el === ea.accountId &&
                  ex?.account.account_id === el &&
                  null != ea.userId &&
                  X.isCurrentAccount(el, ea.userId)
                )
              })()
                .catch(eV)
                .then((t) => {
                  !e.aborted &&
                    "switching" !== t &&
                    ((eC.current = eq), J.consume(t), t && null == ep && null != ek && eP())
                })
          }),
          (Z[40] = ek),
          (Z[41] = X),
          (Z[42] = ea.accountId),
          (Z[43] = ea.userId),
          (Z[44] = J),
          (Z[45] = eq),
          (Z[46] = eh),
          (Z[47] = ep),
          (Z[48] = eP),
          (Z[49] = eu),
          (Z[50] = el),
          (Z[51] = ex),
          (Z[52] = x))
        : (x = Z[52])
      let eD = (0, I.useEffectEvent)(x)
      if (
        (Z[53] !== eD || Z[54] !== eq || Z[55] !== ef || Z[56] !== em || Z[57] !== eu
          ? ((y = () => {
              if (null != eq && (!eu || (ef && !em))) {
                let e = new AbortController()
                return (eD(e.signal), () => e.abort())
              }
            }),
            (Z[53] = eD),
            (Z[54] = eq),
            (Z[55] = ef),
            (Z[56] = em),
            (Z[57] = eu),
            (Z[58] = y))
          : (y = Z[58]),
        Z[59] !== eq || Z[60] !== ef || Z[61] !== em || Z[62] !== eu
          ? ((w = [eq, ef, em, eu]), (Z[59] = eq), (Z[60] = ef), (Z[61] = em), (Z[62] = eu), (Z[63] = w))
          : (w = Z[63]),
        (0, I.useEffect)(y, w),
        Z[64] !== e_ || Z[65] !== eL
          ? ((M = () => {
              if (!e_) return
              let e = j.m.subscribe((e) => {
                  e && eL()
                }),
                t = (e) => {
                  e.persisted && eL()
                }
              return (
                window.addEventListener("pageshow", t),
                () => {
                  ;(e(), window.removeEventListener("pageshow", t))
                }
              )
            }),
            (Z[64] = e_),
            (Z[65] = eL),
            (Z[66] = M))
          : (M = Z[66]),
        Z[67] !== e_ ? ((W = [e_]), (Z[67] = e_), (Z[68] = W)) : (W = Z[68]),
        (0, I.useEffect)(M, W),
        Z[69] === Symbol.for("react.memo_cache_sentinel")
          ? ((z = () => () => eI.current?.abort()), (D = []), (Z[69] = z), (Z[70] = D))
          : ((z = Z[69]), (D = Z[70])),
        (0, I.useEffect)(z, D),
        !e_)
      ) {
        let e
        return (
          Z[71] !== ee || Z[72] !== en.pathname
            ? ((e =
                en.pathname === eT.oM
                  ? (0, n.jsx)(l.C5, { replace: !0, to: "/" })
                  : (0, n.jsx)(n.Fragment, { children: ee })),
              (Z[71] = ee),
              (Z[72] = en.pathname),
              (Z[73] = e))
            : (e = Z[73]),
          e
        )
      }
      if (en.pathname !== eT.oM && !er) {
        let e
        return (
          Z[74] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(l.C5, { replace: !0, to: eT.oM })), (Z[74] = e))
            : (e = Z[74]),
          e
        )
      }
      if (er) {
        let e
        return (
          Z[75] !== ee ? ((e = (0, n.jsx)(n.Fragment, { children: ee })), (Z[75] = ee), (Z[76] = e)) : (e = Z[76]),
          e
        )
      }
      if (!ef || null != J) {
        let e, t
        return (
          Z[77] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(E.LoadingPage, { debugName: "workspace-recovery" })), (Z[77] = e))
            : (e = Z[77]),
          Z[78] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, n.jsxs)(n.Fragment, {
                children: [
                  e,
                  (0, n.jsx)("span", {
                    className: "sr-only select-none",
                    role: "status",
                    children: (0, n.jsx)(C.A, {
                      id: "workspaceRecovery.checkingTitle",
                      defaultMessage: "Checking workspace\u2026",
                    }),
                  }),
                ],
              })),
              (Z[78] = t))
            : (t = Z[78]),
          t
        )
      }
      if (
        Z[79] !== X.switchWorkspace ||
        Z[80] !== ea.accountId ||
        Z[81] !== eh ||
        Z[82] !== ep ||
        Z[83] !== ei ||
        Z[84] !== ex
      ) {
        let e
        ;((V =
          null == X.switchWorkspace || null != ep
            ? []
            : eh?.account_ordering.flatMap((e) => {
                let t = eh.accounts[e]
                return null == t ? [] : [t]
              })),
          Z[90] !== ea.accountId || Z[91] !== ei
            ? ((e = (e) =>
                null != e.account.account_id &&
                (!ei || e.account.account_id !== ea.accountId) &&
                !0 !== e.account.is_deactivated &&
                !1 !== e.can_access_with_session),
              (Z[90] = ea.accountId),
              (Z[91] = ei),
              (Z[92] = e))
            : (e = Z[92]),
          (U = (V ?? []).filter(e)),
          (G = (V ?? []).filter(eO)),
          (B = 0 === U.length && !(V ?? []).some(eG)),
          (O = V?.find(eB) ?? ex),
          (Z[79] = X.switchWorkspace),
          (Z[80] = ea.accountId),
          (Z[81] = eh),
          (Z[82] = ep),
          (Z[83] = ei),
          (Z[84] = ex),
          (Z[85] = U),
          (Z[86] = B),
          (Z[87] = G),
          (Z[88] = O),
          (Z[89] = V))
      } else ((U = Z[85]), (B = Z[86]), (G = Z[87]), (O = Z[88]), (V = Z[89]))
      let eY = O
      Z[93] !== V ? ((Y = V ?? []), (Z[93] = V), (Z[94] = Y)) : (Y = Z[94])
      let eF = null != es || ex?.account.is_deactivated === !0
      Z[95] !== X || Z[96] !== ea.userId || Z[97] !== eY || Z[98] !== ew || Z[99] !== el
        ? ((F =
            ew && null != eY && null != X.authenticateWorkspace
              ? () => {
                  eE(
                    "authenticate",
                    async (e) => {
                      if (null == el || null == ea.userId || !(await X.isCurrentAccount(el, ea.userId)))
                        throw Error("Authenticated workspace changed during recovery")
                      ;(e.throwIfAborted(), await X.authenticateWorkspace?.(eY, e))
                    },
                    "authenticate",
                  )
                }
              : void 0),
          (Z[95] = X),
          (Z[96] = ea.userId),
          (Z[97] = eY),
          (Z[98] = ew),
          (Z[99] = el),
          (Z[100] = F))
        : (F = Z[100])
      let eH = eb?.id ?? null
      return (
        Z[101] !== X || Z[102] !== ew || Z[103] !== es || Z[104] !== ex
          ? ((H =
              null == X.chooseWorkspace
                ? void 0
                : () => {
                    eE("choose-workspace", async () => {
                      ew
                        ? await X.chooseWorkspace?.("session-access")
                        : await X.chooseWorkspace?.(
                            null != es || ex?.account.is_deactivated === !0 ? "deactivated" : "unavailable",
                          )
                    })
                  }),
            (Z[101] = X),
            (Z[102] = ew),
            (Z[103] = es),
            (Z[104] = ex),
            (Z[105] = H))
          : (H = Z[105]),
        Z[106] !== X ||
        Z[107] !== B ||
        Z[108] !== eS ||
        Z[109] !== eh ||
        Z[110] !== ep ||
        Z[111] !== eg ||
        Z[112] !== et
          ? ((Q =
              null != X.switchWorkspace && null != eh && null == ep && B
                ? () => {
                    eE("personal", async (e) => {
                      let t = await eg()
                      if ((e.throwIfAborted(), t.isError)) throw t.error
                      let a = t.data?.account_ordering.map((e) => t.data.accounts[e]).find(eU),
                        n =
                          eS ??
                          a?.account.account_id ??
                          (await q.CodexRequest.safePost("/accounts/personal", { signal: e })).id
                      ;(eN(n), e.throwIfAborted())
                      let r = await eg()
                      if ((e.throwIfAborted(), r.isError)) throw r.error
                      let o = r.data?.accounts[n]
                      if (null == o || !(await X.switchWorkspace?.(o, e)))
                        throw Error("Personal workspace switch did not complete")
                      ;(e.throwIfAborted(), et.set(eW._, null))
                    })
                  }
                : void 0),
            (Z[106] = X),
            (Z[107] = B),
            (Z[108] = eS),
            (Z[109] = eh),
            (Z[110] = ep),
            (Z[111] = eg),
            (Z[112] = et),
            (Z[113] = Q))
          : (Q = Z[113]),
        Z[114] !== X || Z[115] !== ea.userId || Z[116] !== et
          ? (($ = (e) => {
              let t = e.account.account_id
              null != t &&
                eE(
                  t,
                  async (a) => {
                    if (!(await X.switchWorkspace?.(e, a))) throw Error("Workspace switch did not complete")
                    ;(a.throwIfAborted(),
                      et.set(
                        eW._,
                        !0 === e.account.is_deactivated && null != ea.userId
                          ? { accountId: t, userId: ea.userId }
                          : null,
                      ))
                  },
                  "switch-workspace",
                )
            }),
            (Z[114] = X),
            (Z[115] = ea.userId),
            (Z[116] = et),
            (Z[117] = $))
          : ($ = Z[117]),
        Z[118] !== eM ||
        Z[119] !== U ||
        Z[120] !== ea.email ||
        Z[121] !== ea.userId ||
        Z[122] !== eY ||
        Z[123] !== eP ||
        Z[124] !== em ||
        Z[125] !== G ||
        Z[126] !== ew ||
        Z[127] !== Y ||
        Z[128] !== eF ||
        Z[129] !== F ||
        Z[130] !== eH ||
        Z[131] !== H ||
        Z[132] !== Q ||
        Z[133] !== $ ||
        Z[134] !== el ||
        Z[135] !== ex
          ? ((K = (0, n.jsx)(eR, {
              accountId: el,
              activeWorkspaces: U,
              workspaces: Y,
              recoveryWorkspaces: G,
              error: eM,
              isDeactivated: eF,
              requiresAuthentication: ew,
              onAuthenticate: F,
              loading: em,
              pending: eH,
              userId: ea.userId,
              userLabel: ea.email,
              workspace: ex,
              authenticationWorkspace: eY,
              onChooseWorkspace: H,
              onPersonal: Q,
              onRecover: eP,
              onSelectWorkspace: $,
            })),
            (Z[118] = eM),
            (Z[119] = U),
            (Z[120] = ea.email),
            (Z[121] = ea.userId),
            (Z[122] = eY),
            (Z[123] = eP),
            (Z[124] = em),
            (Z[125] = G),
            (Z[126] = ew),
            (Z[127] = Y),
            (Z[128] = eF),
            (Z[129] = F),
            (Z[130] = eH),
            (Z[131] = H),
            (Z[132] = Q),
            (Z[133] = $),
            (Z[134] = el),
            (Z[135] = ex),
            (Z[136] = K))
          : (K = Z[136]),
        K
      )
    }
    function eU(e) {
      return e?.account.structure === "personal"
    }
    function eB(e) {
      return (
        null != e.account.account_id &&
        !0 !== e.account.is_deactivated &&
        !1 === e.can_access_with_session &&
        e.sso_connection_name
      )
    }
    function eG(e) {
      let { account: t } = e
      return (
        "personal" === t.structure ||
        ("workspace" === t.structure && t.plan_type === M.x.DEPRECATED_ENTERPRISE && !0 !== t.is_deactivated)
      )
    }
    function eO(e) {
      return null != e.account.account_id && null != _(e)
    }
    function eV() {
      return !1
    }
    function eY(e) {
      let t,
        a,
        v,
        k,
        b,
        j = (0, r.c)(15),
        { children: M } = e,
        A = (0, o.gh)(p.u),
        { refetch: I } = (0, i.Us)(),
        C = (0, l.Zp)(),
        R = (0, g.Y)(),
        S = (0, f.AS)()
      return (
        j[0] !== C || j[1] !== A
          ? ((t = async () => {
              ;(await (0, c.ls)(A, m.fI).logout(), await C("/login?workspaceRecovery=true", { replace: !0 }))
            }),
            (j[0] = C),
            (j[1] = A),
            (j[2] = t))
          : (t = j[2]),
        j[3] !== I
          ? ((a = async (e, t) => {
              let a = await I()
              return !a.isError && a.data?.accountId === e && a.data.userId === t
            }),
            (j[3] = I),
            (j[4] = a))
          : (a = j[4]),
        j[5] !== R || j[6] !== S
          ? ((v = async (e, t, a) => {
              let n = await h.appServices.appInfo.get()
              t.throwIfAborted()
              let r = n.chatGptDesktopAuthOrigin ?? s.WaA,
                o = await (async function ({
                  workspace: e,
                  statsig: t,
                  cancelUrl: a,
                  appearance: n,
                  signal: r,
                  owner: o,
                  emailParams: l,
                }) {
                  let c = e.account.account_id
                  if (null == c || "checkout" !== _(e))
                    throw Error("Workspace is not eligible for reactivation checkout")
                  let i = await (0, w.M)({
                    accountId: c,
                    appearance: n,
                    cancelUrl: a,
                    expectedIdentity: { accountId: c, userId: o.userId },
                    purchaseAttemptId: crypto.randomUUID(),
                    signal: r,
                    requestBody: y.Request.safeGet("/accounts/{account_id}/users/seat_type_counts", {
                      parameters: { path: { account_id: c }, query: { for_reactivation_checkout: !0 } },
                      additionalHeaders: { "ChatGPT-Account-ID": c, [s.zBc]: c },
                      signal: r,
                    }).then((a) => {
                      let n = a.seat_type_counts?.default ?? 0,
                        r = a.seat_type_counts?.prolite ?? 0,
                        o = n + r,
                        s = Number(l?.get("numSeats")),
                        i =
                          Number.isSafeInteger(s) && s > 0
                            ? Math.min(s, a.maximum_seats ?? 200)
                            : o || (a.reactivation_minimum_seats ?? (0, x.NO)()),
                        u = Math.max(a.reactivation_minimum_seats ?? (0, x.A9)(), o, i)
                      return (
                        t.getLayer("3744667010").get("refresh_enabled", !1),
                        {
                          entry_point: "team_workspace_purchase_modal",
                          supports_saved_payment_link: !0,
                          plan_name: "chatgptteamplan",
                          checkout_ui_mode: "custom",
                          team_plan_data: {
                            workspace_name: e.account.name ?? "",
                            existing_workspace_id: c,
                            checkout_action: "reactivate",
                            price_interval: l?.get("selectedPlan") === "year" ? "year" : "month",
                            seat_quantity: u,
                            seat_quantities:
                              r > 0
                                ? [
                                    { seat_type: "default", quantity: u - r },
                                    { seat_type: "prolite", quantity: r },
                                  ]
                                : void 0,
                          },
                          billing_details: { currency: e.entitlement.billing_currency ?? "USD" },
                        }
                      )
                    }),
                  })
                  if ((r.throwIfAborted(), !(await o.isCurrent())))
                    throw Error("Authenticated workspace changed during recovery")
                  return (r.throwIfAborted(), i)
                })({
                  workspace: e,
                  owner: a,
                  statsig: S,
                  signal: t,
                  cancelUrl: new URL("/", r).href,
                  appearance: R ? "dark" : "light",
                })
              if ((t.throwIfAborted(), "tag" in o && "custom_checkout_session" === o.tag))
                (0, u.E0)({
                  href: new URL((0, d.L7)(o), r).href,
                  initiator: "open_in_browser_bridge",
                  openTarget: "external-browser",
                })
              else if (null != o.url)
                (0, u.E0)({ href: o.url, initiator: "open_in_browser_bridge", openTarget: "external-browser" })
              else throw Error("Workspace checkout did not return a destination")
            }),
            (j[5] = R),
            (j[6] = S),
            (j[7] = v))
          : (v = j[7]),
        j[8] !== t || j[9] !== a || j[10] !== v
          ? ((k = { chooseWorkspace: t, isCurrentAccount: a, openCheckout: v, openCustomerPortal: eF }),
            (j[8] = t),
            (j[9] = a),
            (j[10] = v),
            (j[11] = k))
          : (k = j[11]),
        j[12] !== M || j[13] !== k
          ? ((b = (0, n.jsx)(eD, { actions: k, children: M })), (j[12] = M), (j[13] = k), (j[14] = b))
          : (b = j[14]),
        b
      )
    }
    function eF(e) {
      ;(0, u.E0)({ href: e, initiator: "open_in_browser_bridge", openTarget: "external-browser" })
    }
  },
  o6kC(e, t, a) {
    var n = a("OFP1")
    a.d(
      t,
      {},
      {
        L: function (e, t) {
          return e.queryClient.resetQueries({ queryKey: e.query.getOptions(n.Jk, t).queryKey, exact: !0 })
        },
      },
    )
  },
  dMvT(e, t, a) {
    var n = a("NwSQ"),
      r = a("meUz"),
      o = a("T5JX"),
      s = a("Kwur"),
      l = a("ilGw")
    a.d(
      t,
      {},
      {
        M: async function ({
          accountId: e,
          requestBody: t,
          appearance: a,
          cancelUrl: c,
          purchaseAttemptId: i,
          isSitesPurchase: u,
          signal: d,
          expectedIdentity: h,
          assertCurrent: p,
          isExpectedError: m,
        }) {
          ;(d.throwIfAborted(), p?.())
          let f = new URLSearchParams(window.location.search),
            g = (0, l.f)(f),
            [x, y] = await Promise.all([t, (0, o.Xn)("chatgpt_checkout")])
          ;(d.throwIfAborted(), p?.())
          let w = x.checkout_source ?? ("unknown" === g ? null : g),
            v = await s.Request.safePost("/payments/checkout", {
              additionalHeaders: { ...y, "ChatGPT-Account-ID": e, [r.zBc]: e },
              signal: d,
              expectedIdentity: h,
              assertRequestCurrent: p,
              isExpectedError: m,
              requestBody: { ...x, checkout_source: w, checkout_appearance: a, cancel_url: c, purchase_attempt_id: i },
            })
          return (
            d.throwIfAborted(),
            p?.(),
            "checkout_session_id" in v && (0, n.FU)(v.checkout_session_id, w, f.get("checkout_from"), x, u),
            v
          )
        },
      },
    )
  },
  r7VZ(e, t, a) {
    a.d(t, { l: () => d })
    var n = a("alUj"),
      r = a("niyd"),
      o = a("xvF4")
    let s = (0, o.a)({
        name: "diamond-sparkle-fill-regular-16",
        canvas: {
          width: 16,
          height: 16,
          viewBox: "0 0 16 16",
          frame: { x: 0, y: 0, width: 16, height: 16 },
          inkBounds: { x: 0.507324, y: 1.916992, width: 14.984863, height: 12.557617 },
          visualBounds: { x: 0.507324, y: 1.916992, width: 14.984863, height: 12.557617 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 0.507324, y: 1.916992, width: 14.984863, height: 12.557617 },
          center: { x: 7.999756, y: 8.195801 },
          insets: { top: 1.916992, right: 0.507813, bottom: 1.525391, left: 0.507324 },
          anchors: {
            frame: { x: 8, y: 8 },
            ink: { x: 7.999756, y: 8.195801 },
            foreground: { x: 7.999756, y: 8.195801 },
          },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M10.475 1.9125c0.525 0 1.0375 0.2 1.4125 0.5625l2.9375 2.7c0.8625 0.8 0.9 2.1625 0.0625 3l-5.8875 5.8875c-0.55 0.55-1.45 0.55-2 0l-5.8875-5.8875c-0.8375-0.8375-0.8-2.2 0.0625-3l2.9375-2.7c0.375-0.3625 0.8875-0.5625 1.4125-0.5625h4.95zM6.325 4.4125c-0.15 0-0.2875 0.125-0.3125 0.275-0.1125 1-0.675 1.55-1.6625 1.6625-0.15 0.025-0.275 0.1625-0.275 0.3125 0 0.1625 0.125 0.3 0.275 0.3125 0.975 0.1125 1.575 0.675 1.6625 1.6625 0.0125 0.1625 0.15 0.2875 0.3125 0.2875 0.1625 0 0.3-0.125 0.3125-0.2875 0.0875-0.975 0.6875-1.575 1.6625-1.65 0.1625-0.025 0.2875-0.15 0.2875-0.3125 0-0.175-0.125-0.3-0.2875-0.325-0.9875-0.0875-1.55-0.675-1.6625-1.6625-0.0125-0.15-0.15-0.275-0.3125-0.275z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
        ],
      }),
      l = (0, o.a)({
        name: "diamond-sparkle-fill-regular-32",
        canvas: {
          width: 32,
          height: 32,
          viewBox: "0 0 32 32",
          frame: { x: 0, y: 0, width: 32, height: 32 },
          inkBounds: { x: 1.265137, y: 4.083984, width: 29.469971, height: 24.614258 },
          visualBounds: { x: 1.265137, y: 4.083984, width: 29.469971, height: 24.614258 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 1.265137, y: 4.083984, width: 29.469971, height: 24.614258 },
          center: { x: 16.000123, y: 16.391113 },
          insets: { top: 4.083984, right: 1.264892, bottom: 3.301758, left: 1.265137 },
          anchors: {
            frame: { x: 16, y: 16 },
            ink: { x: 16.000123, y: 16.391113 },
            foreground: { x: 16.000123, y: 16.391113 },
          },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M20.95 4.075c1 0 1.95 0.375 2.675 1.05l5.85 5.4c1.625 1.525 1.675 4.075 0.125 5.65l-11.775 11.775c-1 1-2.65 1-3.65 0l-11.775-11.775c-1.55-1.575-1.5-4.125 0.125-5.65l5.85-5.4c0.725-0.675 1.675-1.05 2.675-1.05h9.9zM12.65 8.825c-0.3 0-0.575 0.25-0.625 0.55-0.225 2-1.35 3.1-3.325 3.325-0.3 0.05-0.55 0.325-0.55 0.625 0 0.325 0.25 0.6 0.55 0.625 1.95 0.225 3.15 1.35 3.325 3.325 0.025 0.325 0.3 0.575 0.625 0.575 0.325 0 0.6-0.25 0.625-0.575 0.175-1.95 1.375-3.15 3.325-3.3 0.325-0.05 0.575-0.3 0.575-0.625 0-0.35-0.25-0.6-0.575-0.65-1.975-0.175-3.1-1.35-3.325-3.325-0.025-0.3-0.3-0.55-0.625-0.55z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
        ],
      })
    var c = a("on57"),
      i = a("HOLv")
    let u = new Map([
      ["response", "size-5"],
      ["sm", "size-6"],
      ["picker", "size-12"],
    ])
    function d(e) {
      let t,
        a,
        o,
        d = (0, r.c)(7),
        { size: h } = e
      d[0] !== h
        ? ((t = (0, c.A)(
            "flex shrink-0 items-center justify-center rounded-full bg-purple text-avatar-foreground",
            u.get(h),
          )),
          (d[0] = h),
          (d[1] = t))
        : (t = d[1])
      let p = "picker" === h ? l : s
      return (
        d[2] !== p ? ((a = (0, n.jsx)(i.I, { asset: p })), (d[2] = p), (d[3] = a)) : (a = d[3]),
        d[4] !== t || d[5] !== a
          ? ((o = (0, n.jsx)("span", { className: t, children: a })), (d[4] = t), (d[5] = a), (d[6] = o))
          : (o = d[6]),
        o
      )
    }
  },
  s9Qj(e, t, a) {
    var n = a("alUj"),
      r = a("niyd"),
      o = a("LhhH"),
      s = a("AWNZ"),
      l = a("r7VZ")
    a.d(
      t,
      {},
      {
        _: function (e) {
          let t,
            a,
            c,
            i = (0, r.c)(15),
            { name: u, imageUrl: d, description: h, personal: p, openRow: m, action: f } = e,
            g = void 0 !== m && m,
            x = !g,
            y = g ? "content" : "minimum",
            w = g ? "row" : "sm"
          return (
            i[0] !== g || i[1] !== p
              ? ((t = p || g ? void 0 : (0, n.jsx)(l.l, { size: "sm" })), (i[0] = g), (i[1] = p), (i[2] = t))
              : (t = i[2]),
            i[3] !== d || i[4] !== u || i[5] !== w || i[6] !== t
              ? ((a = (0, n.jsx)(o.e, { alt: "", size: w, fallback: t, name: u, src: d })),
                (i[3] = d),
                (i[4] = u),
                (i[5] = w),
                (i[6] = t),
                (i[7] = a))
              : (a = i[7]),
            i[8] !== f || i[9] !== h || i[10] !== u || i[11] !== x || i[12] !== y || i[13] !== a
              ? ((c = (0, n.jsx)("div", {
                  role: "listitem",
                  children: (0, n.jsx)(s.ic, {
                    variant: "featured",
                    inset: x,
                    controlSizing: y,
                    icon: a,
                    label: u,
                    description: h,
                    control: f,
                  }),
                })),
                (i[8] = f),
                (i[9] = h),
                (i[10] = u),
                (i[11] = x),
                (i[12] = y),
                (i[13] = a),
                (i[14] = c))
              : (c = i[14]),
            c
          )
        },
      },
    )
  },
  RXHq(e, t, a) {
    let n = (0, a("xvF4").a)({
      name: "chat-bubbles-on-bubble-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 0.700439, y: 1.497803, width: 18.599609, height: 17.004883 },
        visualBounds: { x: 0.700439, y: 1.497803, width: 18.599609, height: 17.004883 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 0.700439, y: 1.497803, width: 18.599609, height: 17.004883 },
        center: { x: 10.000244, y: 10.000245 },
        insets: { top: 1.497803, right: 0.699952, bottom: 1.497314, left: 0.700439 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 10.000244, y: 10.000245 },
          foreground: { x: 10.000244, y: 10.000245 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M13.03125 1.5c3.42188 0 6.26563 2.64063 6.26563 5.96875 0 1.17188-0.35938 2.26563-0.96875 3.1875l0.48437 1.57813 0.01563 0.01562 0 0.03125c0.125 0.59375-0.40625 1.10938-1 0.96875l-0.01563 0-0.03125 0-1.71875-0.57812c-0.85937 0.45312-1.84375 0.71875-2.875 0.75-0.45312 2.90625-3.09375 5.07812-6.21875 5.07812-1.09375 0-2.125-0.26562-3.03125-0.75l-1.71875 0.5625-0.03125 0.01563-0.01562 0c-0.59375 0.14062-1.125-0.375-1-0.96875l0.01562-0.03125 0-0.01563 0.48438-1.57812c-0.60938-0.92188-0.96875-2.01563-0.96875-3.20313 0-3.26562 2.75-5.875 6.10937-5.95312 0.45313-2.90625 3.09375-5.07813 6.21875-5.07813zM6.96875 7.90625c-2.76562 0-4.9375 2.10938-4.9375 4.625 0 0.95313 0.29688 1.84375 0.82813 2.57813 0.15625 0.21875 0.21875 0.5 0.15625 0.78125l0 0.03125-0.01563 0.01562-0.25 0.8125 0.9375-0.3125 0.03125 0 0.03125-0.01562c0.20313-0.04688 0.42188-0.03125 0.625 0.0625l0.07813 0.03125 0.28125 0.15625c0.67187 0.3125 1.4375 0.5 2.23437 0.5 2.78125 0 4.95313-2.10938 4.95313-4.64063 0-2.51562-2.17188-4.625-4.95313-4.625zM13.03125 2.82813c-2.48437 0-4.48437 1.6875-4.875 3.84375 2.71875 0.5 4.85938 2.6875 5.07813 5.42187 0.73437-0.03125 1.42187-0.20312 2.03125-0.5l0.28125-0.14062 0.07812-0.04688c0.20313-0.07812 0.42188-0.10937 0.64063-0.0625l0.01562 0.01563 0.03125 0 0.9375 0.3125-0.25-0.79688-0.01562-0.03125 0-0.03125c-0.0625-0.28125 0-0.5625 0.15625-0.78125 0.53125-0.73437 0.82812-1.625 0.82812-2.5625 0-2.53125-2.17187-4.64062-4.9375-4.64062z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { D: n })
  },
  LDmY(e, t, a) {
    let n = (0, a("xvF4").a)({
      name: "dot-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.325195, y: 1.327148, width: 17.345703, height: 17.345703 },
        visualBounds: { x: 1.325195, y: 1.327148, width: 17.345703, height: 17.345703 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 1.325195, y: 1.327148, width: 17.345703, height: 17.345703 },
        center: { x: 9.998047, y: 10 },
        insets: { top: 1.327148, right: 1.329102, bottom: 1.327149, left: 1.325195 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 9.998047, y: 10 }, foreground: { x: 9.998047, y: 10 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10 5.73438c2.35938 0 4.26563 1.90625 4.26563 4.26562 0 2.35938-1.90625 4.26563-4.26563 4.26563-2.35937 0-4.26562-1.90625-4.26562-4.26563 0-2.35937 1.90625-4.26562 4.26562-4.26562zM10 7.0625c-1.625 0-2.9375 1.3125-2.9375 2.9375 0 1.625 1.3125 2.9375 2.9375 2.9375 1.625 0 2.9375-1.3125 2.9375-2.9375 0-1.625-1.3125-2.9375-2.9375-2.9375z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M10 1.32813c4.78125 0 8.67188 3.875 8.67188 8.67187 0 4.79688-3.89063 8.67188-8.67188 8.67188-4.79687 0-8.67187-3.875-8.67187-8.67188 0-4.79687 3.875-8.67187 8.67187-8.67187zM10 2.65625c-4.0625 0-7.34375 3.28125-7.34375 7.34375 0 4.0625 3.28125 7.34375 7.34375 7.34375 4.04688 0 7.34375-3.28125 7.34375-7.34375 0-4.0625-3.29687-7.34375-7.34375-7.34375z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { g: n })
  },
  jzZi(e, t, a) {
    let n = (0, a("xvF4").a)({
      name: "shield-lock-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 2.674072, y: 1.214844, width: 14.651367, height: 17.570313 },
        visualBounds: { x: 2.674072, y: 1.214844, width: 14.651367, height: 17.570313 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.674072, y: 1.214844, width: 14.651367, height: 17.570313 },
        center: { x: 9.999756, y: 10 },
        insets: { top: 1.214844, right: 2.674561, bottom: 1.214843, left: 2.674072 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 9.999756, y: 10 }, foreground: { x: 9.999756, y: 10 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10 5.34375c1.46875 0 2.65625 1.1875 2.65625 2.65625v0.1875c0.70313 0.28125 1.20313 0.95313 1.20313 1.76563v2.3125c0 1.04687-0.85938 1.89062-1.90625 1.89062h-3.90625c-1.04688 0-1.90625-0.84375-1.90625-1.89062v-2.3125c0-0.8125 0.5-1.48438 1.20312-1.76563v-0.1875c0-1.46875 1.1875-2.65625 2.65625-2.65625zM8.04688 9.375c-0.3125 0-0.5625 0.25-0.5625 0.57813v2.3125c0 0.3125 0.25 0.5625 0.5625 0.5625h3.90625c0.3125 0 0.5625-0.25 0.5625-0.5625v-2.3125c0-0.32813-0.25-0.57813-0.5625-0.57813h-3.90625zM10 6.67188c-0.73437 0-1.32812 0.59375-1.32812 1.32812v0.04688h2.65625v-0.04688c0-0.73437-0.59375-1.32812-1.32813-1.32812z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M9.0625 1.40625c0.59375-0.25 1.28125-0.25 1.875 0l4.98438 2.1875c0.85937 0.375 1.40625 1.20313 1.40625 2.14063v4.75c0 2.25-0.79688 4.01562-2.0625 5.35937-1.26563 1.32813-2.96875 2.23438-4.75 2.85938l-0.01563 0c-0.32812 0.10937-0.67187 0.10937-1-0.01563-1.79687-0.60937-3.48437-1.51562-4.75-2.84375-1.28125-1.34375-2.07812-3.10937-2.07812-5.35937v-4.75c0-0.92188 0.54687-1.76563 1.40625-2.14063l4.98437-2.1875zM10.40625 2.625c-0.26562-0.10937-0.54687-0.10937-0.8125 0l-4.98437 2.1875c-0.375 0.15625-0.60938 0.51563-0.60938 0.92188v4.75c0 1.90625 0.67188 3.34375 1.71875 4.4375 1.0625 1.125 2.54688 1.9375 4.23438 2.51562l0.01562 0c0.03125 0.01563 0.0625 0.01563 0.10938 0.01563 1.67187-0.59375 3.15625-1.40625 4.21875-2.53125 1.04687-1.09375 1.70312-2.53125 1.70312-4.4375v-4.75c0-0.40625-0.23437-0.76563-0.60937-0.92188l-4.98438-2.1875z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { p: n })
  },
}
//# sourceMappingURL=252537.db57a83787.js.map
