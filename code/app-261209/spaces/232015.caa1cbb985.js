export const __rspack_esm_ids = [232015]
export const __webpack_modules__ = {
  joXJ(e, t, a) {
    var n = a("alUj")
    ;(a("AApV"),
      (t.A = (e) =>
        (0, n.jsx)("svg", {
          width: 716,
          height: 716,
          viewBox: "149 149 418 418",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, n.jsx)("path", {
            d: "M508.749 317.399C516.777 287.314 508.991 253.884 485.389 230.282C461.788 206.681 428.36 198.895 398.273 206.923C376.231 184.928 343.39 174.956 311.148 183.596C278.906 192.234 255.45 217.292 247.36 247.361C217.291 255.451 192.233 278.91 183.595 311.149C174.957 343.391 184.927 376.232 206.924 398.274C198.896 428.359 206.683 461.789 230.284 485.391C253.885 508.992 287.313 516.779 317.401 508.75C339.442 530.745 372.286 540.717 404.525 532.079C436.767 523.441 460.223 498.384 468.313 468.315C498.383 460.224 523.44 436.766 532.078 404.526C540.716 372.285 530.747 339.443 508.749 317.402V317.399ZM470.899 244.776C486.892 260.77 493.488 282.601 490.687 303.412L415.577 260.046C412.411 258.218 408.509 258.218 405.345 260.046L317.401 310.82V277.526C317.401 275.191 318.652 273.005 320.676 271.837L387.644 233.174C414.178 218.353 448.346 222.223 470.901 244.776H470.899ZM357.837 311.144L398.275 334.491V381.185L357.837 404.532L317.398 381.185V334.491L357.837 311.144ZM264.776 269.693C265.207 239.305 285.644 211.649 316.453 203.393C338.3 197.54 360.505 202.744 377.127 215.573L302.014 258.937C298.848 260.764 296.898 264.144 296.898 267.798V369.346L268.065 352.699C266.043 351.531 264.776 349.353 264.776 347.017V269.691V269.693ZM203.391 316.454C209.244 294.608 224.854 277.978 244.276 269.999V356.73C244.276 360.384 246.226 363.763 249.392 365.591L337.337 416.365L308.503 433.013C306.481 434.181 303.961 434.188 301.939 433.02L234.971 394.357C208.868 378.789 195.138 347.261 203.391 316.454ZM244.775 470.9C228.781 454.906 222.186 433.075 224.986 412.264L300.096 455.63C303.263 457.457 307.164 457.457 310.328 455.63L398.273 404.856V438.149C398.273 440.485 397.022 442.671 394.997 443.839L328.029 482.502C301.495 497.322 267.327 493.452 244.772 470.9H244.775ZM450.897 445.982C450.466 476.371 430.029 504.027 399.22 512.283C377.373 518.136 355.168 512.932 338.547 500.102L413.659 456.738C416.826 454.911 418.775 451.532 418.775 447.877V346.329L447.609 362.977C449.631 364.145 450.897 366.323 450.897 368.659V445.985V445.982ZM512.282 399.221C506.429 421.068 490.819 437.697 471.397 445.676V358.946C471.397 355.292 469.448 351.912 466.281 350.085L378.336 299.311L407.17 282.663C409.192 281.495 411.712 281.487 413.734 282.655L480.702 321.318C506.805 336.887 520.536 368.415 512.282 399.221Z",
            fill: "currentColor",
          }),
        })))
  },
  IDma(e, t, a) {
    var n = a("SPnB")
    a.d(
      t,
      {},
      {
        t: function (e, t, a) {
          let r = e.get(n.PO)
          return (
            "chatgpt" === r.authMethod &&
            !r.authLoading &&
            !r.accountLoading &&
            r.accountId === t &&
            r.authenticatedAccountId === t &&
            r.userId === a
          )
        },
      },
    )
  },
  Eso4(e, t, a) {
    a.d(
      t,
      {},
      {
        Ee: [],
        p: function (e, t) {
          return t.some((t) => t.beaconId === e.beacon_id && t.containerId === e.ui_info.container_id)
        },
      },
    )
  },
  prHy(e, t, a) {
    var n = a("ASxG"),
      r = a("s4w7"),
      i = a("h6ff"),
      l = a("Eso4")
    let o = n.YjP().refine((e) => e.trim().length > 0, "Home tooltip title must not be blank"),
      s = n
        .YjP()
        .nullable()
        .optional()
        .transform((e) => e ?? null),
      c = {
        action_items: n.YOg(n.ZmZ()).length(0),
        beacon_name: n.YjP(),
        show_timing: n.k5n(["immediate", "wait_until_conversation_refresh"]).optional().default("immediate"),
        type: n.euz("beacon_ui_response"),
      },
      d = n.KCZ([
        n
          .Ikc({
            ...c,
            beacon_id: n.euz("voice_mode_tooltip"),
            ui_info: n
              .Ikc({
                subtitle: s,
                target: n.euz("composer-voice-button"),
                title: o,
                type: n.euz("beacon_tooltip_info"),
              })
              .loose(),
          })
          .loose(),
        n
          .Ikc({
            ...c,
            beacon_id: n.euz("tpp_nux_tooltip"),
            ui_info: n
              .Ikc({
                subtitle: s,
                target: n.euz("tpp-surface-mode-toggle"),
                title: o,
                type: n.euz("beacon_tooltip_info"),
              })
              .loose(),
          })
          .loose(),
      ]),
      u = n.KCZ([d, r.E2]),
      p = n.KCZ([i.Bw, u])
    a.d(
      t,
      {},
      {
        Bw: p,
        Yw: function (e, t) {
          let a = p.safeParse(e)
          if (a.success) return a.data
          let n = i.th.safeParse(e)
          return n.success && (0, l.p)(n.data, t) ? n.data : null
        },
        xU: function (e) {
          return u.safeParse(e).success
        },
      },
    )
  },
  aoML(e, t, a) {
    var n = a("fo2r"),
      r = a("To5n"),
      i = a("aTcy"),
      l = a("G4Vg"),
      o = a("laUo"),
      s = a("DVML"),
      c = a("AleY"),
      d = a("vV6o"),
      u = a("OWtl"),
      p = a("hZax"),
      m = a("OMIV"),
      f = a("LjYy")
    let h = "1648954249",
      x = "?cta_tab=business",
      g = (0, n.SZ)(
        u.u,
        ({ get: e }) => {
          let t = e(m.M9)
          return null == t ? null : (0, p.XM)(t, h)
        },
        ({ get: e, set: t }) => {
          let a = e(m.M9)
          if (null == a) return
          let n = () => {
            t((0, p.XM)(a, h))
          }
          return (
            a.on("values_updated", n),
            () => {
              a.off("values_updated", n)
            }
          )
        },
      )
    function b(e, t) {
      let a,
        n,
        r = e.action_v2
      if (
        "get_go" !== r.action_enum &&
        "get_plus" !== r.action_enum &&
        "get_pro" !== r.action_enum &&
        "get_team" !== r.action_enum
      )
        return null
      switch (r.action_enum) {
        case "get_go":
          a = (n = r.promo_campaign_id) ? i.Wf : i.pz
          break
        case "get_plus":
          ;((n = r.promo_campaign_id), (a = "direct" === r.checkout_mode ? o.aW : (0, i.LO)(f.x.PLUS)))
          break
        case "get_pro":
          if (null != r.pro_offer) return null
          a = (0, i.LO)(f.x.PRO)
          break
        case "get_team": {
          if ("direct" === r.checkout_mode) {
            a = o.oc
            break
          }
          let e = new URL(i.Wf)
          ;((e.search = x), (a = e.href))
        }
      }
      if (!n && !t) return a
      let l = new URL(a)
      return (a !== o.aW && (0, c.s)(l, t), n && l.searchParams.set("promo_campaign", n), l.href)
    }
    a.d(
      t,
      {},
      {
        BV: function (e, t, a) {
          return null != b(e)
        },
        DJ: function (e) {
          return e.accountLoading ||
            e.authLoading ||
            "chatgpt" !== e.authMethod ||
            !0 !== e.supportedSurface ||
            null == e.accountId ||
            e.accountId !== e.authenticatedAccountId
            ? null
            : e.accountId
        },
        Ng: function (e, t) {
          let a = b(e)
          if (null == a || null == t.upgradeAccountId || null == t.currentPath || t.isCurrentPresentation?.() === !1)
            return !1
          let n = new URL(t.currentPath, "https://chatgpt.com"),
            i = new URL(a),
            c =
              null == t.appBaseUrl
                ? null
                : (function (
                    e,
                    {
                      accountId: t,
                      appBaseUrl: a,
                      currentPath: n,
                      eventMetadata: i,
                      rejoinPro: c,
                      goRejoinPlusTreatment: u,
                    },
                  ) {
                    let p,
                      m = e.action_v2,
                      h = "pricing",
                      g = "",
                      b = null
                    switch (m.action_enum) {
                      case "get_go":
                        ;((b = m.promo_campaign_id ?? null), (p = f.x.GO))
                        break
                      case "get_plus":
                        ;((b = m.promo_campaign_id ?? null),
                          (p = f.x.PLUS),
                          "direct" === m.checkout_mode && null == u && ((h = "direct"), (g = (0, d.lH)(o.aW, a) ?? "")))
                        break
                      case "get_pro":
                        if (null != m.pro_offer) return null
                        p = f.x.PRO
                        break
                      case "open_plan_pricing":
                        p = { go: f.x.GO, plus: f.x.PLUS, promax: f.x.PROMAX, team: f.x.SELF_SERVE_BUSINESS }[
                          m.plan_sku
                        ]
                        break
                      case "get_team":
                        if ("direct" === m.checkout_mode) {
                          let e = (0, d.lH)(o.oc, a)
                          return null == e ? null : { href: e }
                        }
                        p = f.x.SELF_SERVE_BUSINESS
                        break
                      default:
                        return null
                    }
                    if (p === f.x.SELF_SERVE_BUSINESS) return { href: (0, r.AO)((0, s.sh)({ search: x })) }
                    if ("direct" === h && 0 === g.length) return null
                    let _ = (0, l.lh)(n),
                      y = (0, l.l$)(_),
                      w = y === i?.conversationId ? y : null,
                      v = {
                        accountId: t,
                        checkoutMode: h,
                        promoCampaignId: b,
                        returnPath: null == w ? "/" : (_ ?? "/"),
                        sourceThreadId: w,
                        targetPlan: p,
                        upsellContextId: m.upsell_context_id ?? null,
                      },
                      C = (0, l.QN)(
                        "pricing" === h ? (0, r.AO)((0, s.sh)({ pathname: (0, r.Rr)(v.returnPath).pathname })) : g,
                        v,
                      ),
                      N
                    if (null != N) {
                      let e = new URL(C, a)
                      ;(e.searchParams.set("cta_tab", "personal"),
                        e.searchParams.set("highlight_plan", "pro"),
                        e.searchParams.set("pro_variant", "2x"),
                        (C = (0, r.AO)(e)))
                    }
                    return null == (0, l.xk)(new URL(C, "https://chatgpt.com").search)
                      ? null
                      : { href: C, intent: v, ...(null == N ? {} : { rejoinPro: N }) }
                  })(e, {
                    accountId: t.upgradeAccountId,
                    appBaseUrl: t.appBaseUrl,
                    currentPath: t.currentPath,
                    eventMetadata: t.eventMetadata,
                  })
          if (null == c || c.intent?.checkoutMode === "direct") return !1
          if (null == c.intent) return (t.navigate(c.href), !0)
          let u = c.intent.targetPlan === f.x.SELF_SERVE_BUSINESS
          ;(i.searchParams.set("cta_tab", u ? "business" : "personal"),
            i.searchParams.set("highlight_plan", c.intent.targetPlan))
          let p = `${n.pathname}${n.search}${n.hash}`
          for (let [e, t] of i.searchParams) n.searchParams.set(e, t)
          return (
            t.navigate((0, r.AO)((0, s.sh)({ pathname: n.pathname, search: n.search })), {
              defaultTab: u ? "business" : "personal",
              returnPath: p,
              source: "conversation_followup_shelf_link",
            }),
            !0
          )
        },
        Pg: function (e, t) {
          let a =
            "string" == typeof t
              ? t
              : (function (e) {
                  switch (e.ui_info.type) {
                    case "beacon_banner_info":
                      return `beacon-banner-${e.beacon_id}`
                    case "beacon_conversation_inline_info":
                      return `beacon-conversation-inline-${e.beacon_id}`
                    case "beacon_homepage_takeover_info":
                      return `beacon-homepage-takeover-${e.beacon_id}`
                    case "beacon_modal_info":
                      return `beacon-modal-${e.beacon_id}`
                    case "beacon_bottom_sheet_info":
                    case "beacon_container_info":
                    case "beacon_multi_page_modal_info":
                    case "beacon_tooltip_info":
                      return null
                  }
                })(t)
          if (
            null == e ||
            ("LocalOverride" !== e.details.reason && e.details.reason?.endsWith(":Recognized") !== !0) ||
            null == a
          )
            return !1
          if (!e.get("suppress_upsell", !1)) return !0
          let n = e.get("allowed_frontend_entry_point_locations_for_upsell_suppression", [])
          return Array.isArray(n) && n.every((e) => "string" == typeof e) && n.includes(a)
        },
        kG: b,
        wj: g,
      },
    )
  },
  aqNX(e, t, a) {
    var n = a("E8Sp"),
      r = a("SPnB"),
      i = a("OFP1"),
      l = a("kYSX"),
      o = a("vfJL"),
      s = a("JVTP"),
      c = a("LLIt"),
      d = a("lTvi"),
      u = a("p4N2"),
      p = a("TFzY"),
      m = a("Lb53"),
      f = a("sMGP"),
      h = a("qJjJ"),
      x = a("T8X0"),
      g = a("nlNF"),
      b = a("Q3tq"),
      _ = a("nVns")
    function y(e, t) {
      let a,
        n = e.get(f.av, { enabled: !1 }).data
      if (t.conversationDetailsTarget.isTemporaryChat || null == n || !e.get(i.rM) || e.get(h.vf)) return
      if ("tpp" === t.conversationOrigin) a = e.get(s.ek, t).selectedModel
      else if (t.useMergedPicker) {
        let t = e.get(d.KL, { enabled: !1 }).data
        a = t && w(e, t)
      } else a = e.get(h.hf).selection
      if (null == a || !n.serviceTiersByModelSlug?.[a.slug]?.some((e) => "fast" === e.id)) return
      let r = (0, _.Rg)((0, m.hw)(e, t.conversationId, "tpp", a.slug))
      return null == r ? void 0 : { capability: r, model: a }
    }
    function w(e, t) {
      let { selection: a, hasExplicitThinkingEffort: n } = e.get(h.gu),
        r = (e) => {
          let a = t.modelConfigBySlug?.[e]
          return a?.isWorkModeModel === !0 && !0 !== a.disabledByAdmin
        },
        i = t.versionOptions ?? [],
        l = new Set([
          ...(t.disabledVersionSlugs ?? []),
          ...i.flatMap((e) => [...e.slugs, ...e.options.map((e) => e.slug)]),
        ]),
        o = (t.sliderSettings ?? [])
          .map(({ modelSlug: e, thinkingEffort: t }) => ({ slug: e, thinkingEffort: t, versionId: null }))
          .filter((e) => r(e.slug) && !l.has(e.slug) && (0, p.un)(t, e)?.isAvailable !== !1),
        s = new Set(o.map((e) => e.slug)),
        d = t.options.filter((e) => !l.has(e.slug) && (null != e.thinkingEffort || !s.has(e.slug))),
        u = [...i.filter((e) => !1 !== e.enabled), { id: null, options: d }].flatMap(({ id: e, options: t }) =>
          t.filter((e) => r(e.slug) && !1 !== e.isAvailable).map((t) => (0, p.e5)(t, e)),
        )
      u.push(...o)
      let m = e.get(b.pN),
        f = (e) => null == e || m.has(c.QW[e]),
        x = u.filter((e) => f(e.thinkingEffort)),
        g = (0, p.ay)(t)
      for (let e of [a, g]) {
        if (null == e || !r(e.slug)) continue
        let i = e.thinkingEffort ?? t.defaultThinkingEffortByModelSlug?.[e.slug] ?? null,
          o = null != e.thinkingEffort && (e === g || (e === a && n))
        if (x.length > 0 && !f(i) && !o) continue
        let c = u.filter((t) => t.slug === e.slug && t.thinkingEffort === i),
          d = c.find((t) => t.versionId === e.versionId) ?? c[0]
        if (null != d) return d
        if (!l.has(e.slug) && !s.has(e.slug)) {
          let a = (0, p.un)(t, e)
          if (null != a && !1 !== a.isAvailable) return (0, p.e5)(a, null)
        }
      }
      let _ = x.length > 0 ? x : u
      return _.find((e) => e.slug === a.slug) ?? _.find((e) => e.slug === t.defaultModelSlug) ?? _[0]
    }
    a.d(
      t,
      {},
      {
        V1: async function (e, t) {
          let a = y(e, t)
          if (null == a) return !1
          let n = (0, m.lE)(e, t.conversationId, "fast")
          return (
            "tpp" !== t.conversationOrigin &&
              (t.useMergedPicker && (0, u.zh)(e, t.conversationId, a.model), (0, x.Rm)(e, "work")),
            await n,
            !0
          )
        },
        fy: w,
        pb: function (e, t, a) {
          let n = t && y(e, t)
          if (!n) return a
          let r = n.capability === _.sB ? (0, o.sR)(e) : void 0
          return [...(a ?? []), n.capability, ...(r ? [r] : [])]
        },
        zi: async function (e, t) {
          if (!e.get(l.LY)) return {}
          let a = e.get(r.chatGptAuthenticatedAccountId$),
            i = e.get(r.chatGptAuthenticatedUserId$),
            o = e.get(n.gM).pathname,
            s = e.get(g.Jw)
          if (null == a || null == i) return null
          try {
            if (
              (await Promise.all([e.query.getOrFetch(d.KL), e.query.getOrFetch(f.av), (0, h.NT)(e)]),
              t?.() === !1 ||
                e.get(n.gM).pathname !== o ||
                e.get(g.Jw) !== s ||
                e.get(r.chatGptAuthenticatedAccountId$) !== a ||
                e.get(r.chatGptAuthenticatedUserId$) !== i ||
                !(0, x.sG)(e) ||
                !e.get(l.LY))
            )
              return null
            let c = e.get(d.KL).data,
              u = c && w(e, c)
            return null == u ? null : { model: u }
          } catch {
            return null
          }
        },
      },
    )
  },
  nVns(e, t, a) {
    var n = a("l2g8")
    let r = "work_fast_mode_selected",
      i = "work_fast_mode_selectable"
    a.d(
      t,
      {},
      {
        G2: "work_home_enable_fast_mode",
        Rg: function (e) {
          return (0, n.Qw)(e) ? r : null == e || "standard" === e || "default" === e ? i : void 0
        },
        p4: r,
        sB: i,
      },
    )
  },
  VKqT(e, t, a) {
    var n = a("alUj"),
      r = a("niyd"),
      i = a("on57"),
      l = a("ygO2"),
      o = a("kPwM")
    a.d(
      t,
      {},
      {
        f: function (e) {
          let t,
            a,
            s,
            c,
            d,
            u,
            p = (0, r.c)(15)
          p[0] !== e
            ? (({ appearance: t, className: a, uniform: c, ...s } = e),
              (p[0] = e),
              (p[1] = t),
              (p[2] = a),
              (p[3] = s),
              (p[4] = c))
            : ((t = p[1]), (a = p[2]), (s = p[3]), (c = p[4]))
          let m = "accent" === t ? "upgrade" : s.color
          p[5] !== t || p[6] !== a || p[7] !== c
            ? ((d = (0, i.A)(
                null != t && [
                  "gap-1 rounded-full",
                  "dismiss" === t || c ? o.A.dismissButton : o.A.action,
                  "primary" === t && o.A.primary,
                  "secondary" === t && o.A.secondary,
                ],
                a,
              )),
              (p[5] = t),
              (p[6] = a),
              (p[7] = c),
              (p[8] = d))
            : (d = p[8])
          let f = null != t && "accent" !== t
          return (
            p[9] !== s || p[10] !== m || p[11] !== d || p[12] !== f || p[13] !== c
              ? ((u = (0, n.jsx)(l.$, { ...s, color: m, className: d, unstyled: f, uniform: c })),
                (p[9] = s),
                (p[10] = m),
                (p[11] = d),
                (p[12] = f),
                (p[13] = c),
                (p[14] = u))
              : (u = p[14]),
            u
          )
        },
      },
    )
  },
  BrP7(e, t, a) {
    a.d(t, { t: () => k })
    var n = a("alUj"),
      r = a("niyd"),
      i = a("s3Uq"),
      l = a("on57"),
      o = a("HgnK"),
      s = a("nucZ"),
      c = a("AApV"),
      d = a("UxN3"),
      u = a("L8Yo"),
      p = a("Fx3v"),
      m = a("hZax"),
      f = a("v2mk"),
      h = a("ygO2")
    let x = {
      medium: { icon: "size-9", caption: "w-9" },
      large: { icon: "size-10", caption: "w-10" },
      xl: { icon: "size-12", caption: "w-12" },
    }
    function g(e) {
      let t,
        a,
        i,
        o,
        s,
        c,
        d,
        u,
        p,
        m,
        f,
        g,
        b = (0, r.c)(26)
      b[0] !== e
        ? (({ children: t, icon: a, size: o, surface: s, labelVisibility: c, ...i } = e),
          (b[0] = e),
          (b[1] = t),
          (b[2] = a),
          (b[3] = i),
          (b[4] = o),
          (b[5] = s),
          (b[6] = c))
        : ((t = b[1]), (a = b[2]), (i = b[3]), (o = b[4]), (s = b[5]), (c = b[6]))
      let _ = void 0 === s ? "elevated" : s,
        y = void 0 === c ? "visible" : c,
        w = "large" === o && "visible" === y && "pb-1.5"
      b[7] !== w ? ((d = (0, l.A)("group/labeled-icon flex-col gap-1.5", w)), (b[7] = w), (b[8] = d)) : (d = b[8])
      let v = "elevated" === _ ? "border shadow-xs" : "border-hairline",
        C = x[o]
      ;(b[9] !== v || b[10] !== C.icon
        ? ((u = (0, l.A)(
            "flex items-center justify-center rounded-full border-default bg-surface text-default group-not-aria-selected/labeled-icon:group-not-disabled/labeled-icon:group-not-aria-disabled/labeled-icon:group-hover/labeled-icon:bg-secondary-ghost-hover group-focus-visible/labeled-icon:ring-2 group-focus-visible/labeled-icon:ring-ring group-aria-selected/labeled-icon:border-transparent group-aria-selected/labeled-icon:bg-accent-solid group-aria-selected/labeled-icon:text-accent-solid",
            v,
            C.icon,
          )),
          (b[9] = v),
          (b[10] = C.icon),
          (b[11] = u))
        : (u = b[11]),
        b[12] !== a || b[13] !== u
          ? ((p = (0, n.jsx)("span", { className: u, children: a })), (b[12] = a), (b[13] = u), (b[14] = p))
          : (p = b[14]))
      let N = "hidden" === y ? "sr-only" : "text-center text-sm leading-4 whitespace-normal",
        k = "visible" === y && x[o].caption
      return (
        b[15] !== k || b[16] !== N ? ((m = (0, l.A)(N, k)), (b[15] = k), (b[16] = N), (b[17] = m)) : (m = b[17]),
        b[18] !== t || b[19] !== m
          ? ((f = (0, n.jsx)("span", { className: m, children: t })), (b[18] = t), (b[19] = m), (b[20] = f))
          : (f = b[20]),
        b[21] !== i || b[22] !== f || b[23] !== d || b[24] !== p
          ? ((g = (0, n.jsxs)(h.$, {
              ...i,
              className: d,
              color: "ghostTertiary",
              size: "inline",
              focusRing: "none",
              children: [p, f],
            })),
            (b[21] = i),
            (b[22] = f),
            (b[23] = d),
            (b[24] = p),
            (b[25] = g))
          : (g = b[25]),
        g
      )
    }
    let b = "flex min-w-0 gap-1.5 rounded-md py-1 font-medium",
      _ = {
        closeButtonClassName: "flex h-7 w-5 items-center justify-center",
        itemClassName: "shrink-0",
        listClassName: "flex min-w-0 items-center gap-0.5",
        segmentedEdges: !1,
        selectedClassName: "bg-surface-secondary text-default",
        selectionIndicator: null,
        tabButtonClassName: `${b} px-2`,
        unselectedTextClassName: "text-secondary",
        unselectedClassName: "hover:bg-surface-secondary",
      },
      y = "flex min-w-0 gap-1.5 rounded-full ring-inset",
      w = {
        ..._,
        listClassName: "-ms-3 flex min-w-0 items-center gap-1",
        selectedClassName: "bg-text/5 text-default",
        tabButtonClassName: `${y} min-h-9 px-3 leading-5 font-normal`,
        unselectedClassName: "hover:bg-secondary-ghost-hover",
      },
      v = {
        ..._,
        listClassName: "flex min-w-0 items-center",
        selectedClassName: "bg-secondary-ghost-hover text-default font-medium",
        tabButtonClassName: "flex min-w-0 rounded-full px-4 py-2.25 leading-5 ring-inset",
        unselectedClassName: "font-normal hover:bg-secondary-ghost-hover hover:text-default",
      },
      C = {
        ..._,
        listClassName: "flex min-w-0 items-center gap-1",
        selectedClassName: "bg-secondary-ghost-hover text-default",
        tabButtonClassName: "flex h-9 min-w-0 rounded-full border border-transparent py-0 font-medium ring-inset",
        unselectedClassName: "hover:bg-background-secondary-ghost-hover/50 hover:text-default",
      },
      N = {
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
        settings: { ..._, tabButtonClassName: `${b} button-toolbar` },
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
        filter: w,
        searchFilter: {
          ...w,
          tabButtonClassName: `${y} min-h-9 px-3 leading-[18px] font-normal tracking-[-0.08px]`,
          textSizeClassName: "text-[13px]",
        },
        globalSearchFilter: { ...C, tabButtonClassName: `${C.tabButtonClassName} px-4` },
        sectionFilter: {
          ...w,
          listClassName: "flex max-w-full min-w-0 flex-wrap items-center gap-2",
          tabButtonClassName: `${y} min-h-9 px-4 py-2 font-medium @lg:min-h-9.5 @lg:py-2.25`,
          textSizeClassName: "text-[0.9375rem]/5 @lg:text-[0.875rem]/5",
        },
        compactFilter: {
          ...w,
          listClassName: "flex min-w-0 items-center gap-1",
          tabButtonClassName: `${y} min-h-8 px-3 py-1.5 font-medium`,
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
        browse: C,
        directory: {
          ..._,
          listClassName: "flex min-w-0 max-w-full items-center gap-0 p-px",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          tabButtonClassName:
            "flex h-9 min-w-0 rounded-full border border-transparent px-4 py-0 text-sm leading-5 font-medium ring-inset",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        segmentedPill: v,
        segmentedPillMuted: {
          ...v,
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "font-normal hover:bg-secondary-ghost-hover hover:text-default dark:text-text/50",
        },
        compactSegmentedPill: {
          ...v,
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
    function k(e) {
      let t,
        a,
        o,
        s = (0, r.c)(45),
        {
          tabs: x,
          selectedKey: b,
          onSelect: _,
          onTabClick: y,
          onTabHover: w,
          onTabLeave: v,
          className: C,
          fill: k,
          scrollable: M,
          tabListRef: A,
          variant: I,
          ariaLabel: E,
          ariaLabelledBy: L,
          activationMode: P,
          animateSelection: z,
          dividerBefore: O,
        } = e,
        T = void 0 !== k && k,
        R = void 0 !== M && M,
        B = void 0 === I ? "segmented" : I,
        D = void 0 === P ? "automatic" : P,
        U = void 0 !== z && z,
        V = (0, c.useId)(),
        q = N[B]
      s[0] !== B ? ((t = (0, f.E)(B, "inset", "choice")), (s[0] = B), (s[1] = t)) : (t = s[1])
      let F = t,
        G = (0, m.Zj)(!F && "icon" !== B && "text-secondary" === q.unselectedTextClassName && "2200939124")
      s[2] !== U || s[3] !== B
        ? ((a = U && (0, f.E)(B, "segmentedPill", "segmentedPillMuted")), (s[2] = U), (s[3] = B), (s[4] = a))
        : (a = s[4])
      let Y = a,
        W = Y ? "text-default font-medium" : q.selectedClassName
      if (
        s[5] !== D ||
        s[6] !== Y ||
        s[7] !== E ||
        s[8] !== L ||
        s[9] !== C ||
        s[10] !== O ||
        s[11] !== T ||
        s[12] !== _ ||
        s[13] !== y ||
        s[14] !== w ||
        s[15] !== v ||
        s[16] !== q.closeButtonClassName ||
        s[17] !== q.itemClassName ||
        s[18] !== q.listClassName ||
        s[19] !== q.segmentedEdges ||
        s[20] !== q.selectionIndicator ||
        s[21] !== q.tabButtonClassName ||
        s[22] !== q.textSizeClassName ||
        s[23] !== q.unselectedClassName ||
        s[24] !== q.unselectedTextClassName ||
        s[25] !== R ||
        s[26] !== W ||
        s[27] !== b ||
        s[28] !== V ||
        s[29] !== A ||
        s[30] !== x ||
        s[31] !== G ||
        s[32] !== F ||
        s[33] !== B
      ) {
        let e,
          t,
          a = (0, l.A)(G ? "text-tertiary" : q.unselectedTextClassName, q.unselectedClassName),
          r = F ? h.$ : "button"
        ;(s[35] !== C || s[36] !== T || s[37] !== q.listClassName || s[38] !== R
          ? ((e = (0, l.A)(q.listClassName, { "w-full": T, "hide-scrollbar overflow-x-auto overflow-y-hidden": R }, C)),
            (s[35] = C),
            (s[36] = T),
            (s[37] = q.listClassName),
            (s[38] = R),
            (s[39] = e))
          : (e = s[39]),
          s[40] !== D || s[41] !== _ || s[42] !== R || s[43] !== x
            ? ((t = (e) => {
                let t
                if ((0, p.r)(e) || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return
                let a = Array.from(e.currentTarget.querySelectorAll('[role="tab"]')),
                  n = a.findIndex((t) => t === e.target)
                if (n < 0 || 0 === a.length) return
                ;(e.preventDefault(), e.stopPropagation())
                let r = "rtl" === getComputedStyle(e.currentTarget).direction
                ;((t =
                  "Home" === e.key
                    ? 0
                    : "End" === e.key
                      ? a.length - 1
                      : (n + (e.key === (r ? "ArrowLeft" : "ArrowRight") ? 1 : -1) + a.length) % a.length),
                  a[t]?.focus(),
                  R && a[t]?.scrollIntoView({ block: "nearest", inline: "nearest" }))
                let i = x[t]
                null != i && "automatic" === D && _(i.key, e.timeStamp)
              }),
              (s[40] = D),
              (s[41] = _),
              (s[42] = R),
              (s[43] = x),
              (s[44] = t))
            : (t = s[44]),
          (o = (0, n.jsx)("div", {
            ref: A,
            role: "tablist",
            tabIndex: -1,
            "aria-label": E,
            "aria-labelledby": L,
            className: e,
            onWheel: R ? S : void 0,
            onKeyDown: t,
            children: x.map((e, t) => {
              let o,
                s,
                c = e.key === b,
                p = c ? W : a,
                m = 0 === t,
                f = t === x.length - 1,
                h = {
                  id: null == e.panelId ? void 0 : `${e.panelId}-tab`,
                  type: "button",
                  role: "tab",
                  "aria-controls": e.panelId,
                  "aria-label": e.ariaLabel,
                  "aria-selected": c,
                  tabIndex: c || (null == b && m) ? 0 : -1,
                  onPointerEnter: null == w ? void 0 : () => w(e.key),
                  onPointerLeave: v,
                  onClick: (t) => {
                    ;((c && "manual" !== D) || _(e.key, t.timeStamp), y?.(e.key))
                  },
                }
              return (
                "inset" === B
                  ? ((o = c ? "segmentedInsetSelected" : "ghost"), (s = "compact"))
                  : "choice" === B && ((o = c ? "choiceSelected" : "outlineGhost"), (s = "dialogAction")),
                (0, n.jsxs)(
                  "div",
                  {
                    className: (0, l.A)("relative flex min-w-0 items-center", q.itemClassName, {
                      "flex-1": T,
                      "group/tab": null != e.onClose,
                    }),
                    children: [
                      m || e.key !== O
                        ? null
                        : (0, n.jsx)("span", { "aria-hidden": !0, className: "mx-2 h-4 w-px shrink-0 bg-border" }),
                      "icon" === B
                        ? (0, n.jsx)(g, { ...h, icon: e.icon, size: "large", children: e.name })
                        : (0, n.jsxs)(r, {
                            ...h,
                            className: (0, l.A)(
                              { "min-w-0 flex-1 justify-center": T, "relative isolate": Y },
                              !F && [
                                "cursor-interaction items-center select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
                                q.textSizeClassName ?? "text-sm",
                                q.tabButtonClassName,
                                "browse" === B && (e.iconOnly && !T ? "w-9 justify-center" : "px-4"),
                                R && "ring-inset",
                                q.segmentedEdges && m && "rounded-l-md",
                                q.segmentedEdges && f && "rounded-r-md",
                                "browse" === B && e.highlighted
                                  ? ["bg-yellow/15 text-yellow light:text-default", c && "ring-1 ring-border-strong"]
                                  : p,
                              ],
                            ),
                            color: o,
                            radius: "choice" === B ? "full" : void 0,
                            size: s,
                            children: [
                              Y && c ? (0, n.jsx)(j, { layoutId: V }) : null,
                              null != e.icon
                                ? (0, n.jsx)("span", {
                                    "aria-hidden": "true",
                                    className: "icon-xs flex shrink-0 items-center justify-center",
                                    children: e.icon,
                                  })
                                : null,
                              e.iconOnly || T
                                ? (0, n.jsx)("span", {
                                    className: e.iconOnly ? "sr-only" : "truncate",
                                    children: e.name,
                                  })
                                : e.name,
                            ],
                          }),
                      "underline" === q.selectionIndicator && c
                        ? (0, n.jsx)("div", { className: "absolute inset-x-0 bottom-[-1px] h-px bg-neutral-solid" })
                        : null,
                      null != e.onClose
                        ? (0, n.jsx)("button", {
                            type: "button",
                            "aria-label": e.closeLabel,
                            className: (0, l.A)(
                              "cursor-interaction text-tertiary hover:text-default",
                              q.closeButtonClassName,
                            ),
                            onClick: e.onClose,
                            children: (0, n.jsx)(d.bF, {
                              "aria-hidden": !1,
                              asset16: i.Q,
                              legacyIcon: u.A,
                              legacyClassName: "icon-2xs",
                            }),
                          })
                        : null,
                      q.segmentedEdges && !f
                        ? (0, n.jsx)("div", { className: "h-full w-px self-stretch bg-border" })
                        : null,
                    ],
                  },
                  e.key,
                )
              )
            }),
          })),
          (s[5] = D),
          (s[6] = Y),
          (s[7] = E),
          (s[8] = L),
          (s[9] = C),
          (s[10] = O),
          (s[11] = T),
          (s[12] = _),
          (s[13] = y),
          (s[14] = w),
          (s[15] = v),
          (s[16] = q.closeButtonClassName),
          (s[17] = q.itemClassName),
          (s[18] = q.listClassName),
          (s[19] = q.segmentedEdges),
          (s[20] = q.selectionIndicator),
          (s[21] = q.tabButtonClassName),
          (s[22] = q.textSizeClassName),
          (s[23] = q.unselectedClassName),
          (s[24] = q.unselectedTextClassName),
          (s[25] = R),
          (s[26] = W),
          (s[27] = b),
          (s[28] = V),
          (s[29] = A),
          (s[30] = x),
          (s[31] = G),
          (s[32] = F),
          (s[33] = B),
          (s[34] = o))
      } else o = s[34]
      return o
    }
    function S(e) {
      let t = e.deltaX || e.deltaY
      0 !== t && (e.currentTarget.scrollLeft = e.currentTarget.scrollLeft + t)
    }
    function j(e) {
      let t,
        a,
        i = (0, r.c)(5),
        { layoutId: l } = e,
        c = 0.25 * !(0, o.I)()
      return (
        i[0] !== c ? ((t = { type: "spring", duration: c, bounce: 0 }), (i[0] = c), (i[1] = t)) : (t = i[1]),
        i[2] !== l || i[3] !== t
          ? ((a = (0, n.jsx)(s.P.span, {
              "aria-hidden": !0,
              layoutId: l,
              initial: !1,
              className: "absolute inset-0 -z-10 rounded-full bg-secondary-ghost-hover",
              transition: t,
            })),
            (i[2] = l),
            (i[3] = t),
            (i[4] = a))
          : (a = i[4]),
        a
      )
    }
  },
  Nu9C(e, t, a) {
    a.d(
      t,
      {},
      {
        X: async function () {
          return (await a.e(538169).then(() => a("OXUS"))).PepperOnboardingAnnouncementHost
        },
        j: async function () {
          return (await a.e(26187).then(() => a("mimB"))).PepperOnboardingBeaconModal
        },
      },
    )
  },
  oQVA(e, t, a) {
    var n = a("alUj"),
      r = a("niyd"),
      i = a("fo2r"),
      l = a("AApV"),
      o = a("aXWg")
    a.d(
      t,
      {},
      {
        w: function (e) {
          let t,
            a,
            s,
            c,
            d,
            u,
            p,
            m,
            f,
            h,
            x,
            g,
            b,
            _,
            y = (0, r.c)(29)
          y[0] !== e
            ? (({ as: d, keyframes: a, duration: t, delay: u, playing: s, disabled: p, easing: m, ...c } = e),
              (y[0] = e),
              (y[1] = t),
              (y[2] = a),
              (y[3] = s),
              (y[4] = c),
              (y[5] = d),
              (y[6] = u),
              (y[7] = p),
              (y[8] = m))
            : ((t = y[1]), (a = y[2]), (s = y[3]), (c = y[4]), (d = y[5]), (u = y[6]), (p = y[7]), (m = y[8]))
          let w = void 0 === d ? "div" : d,
            v = void 0 === u ? 0 : u,
            C = void 0 !== p && p,
            N = void 0 === m ? "ease-in-out" : m,
            k = (0, i.Ul)(!!s && !C && o.s),
            S = (0, l.useRef)(null),
            j = (0, l.useRef)(null)
          return (
            y[9] !== v || y[10] !== C || y[11] !== t || y[12] !== N || y[13] !== a
              ? ((f = () => {
                  if (C || null == S.current) return
                  let e = S.current.animate(
                    a.map((e) => ({ ...e, easing: N })),
                    { duration: t, delay: v, iterations: 1 / 0 },
                  )
                  return (
                    e.pause(),
                    (j.current = e),
                    () => {
                      ;(e.cancel(), (j.current = null))
                    }
                  )
                }),
                (h = [a, t, v, C, N]),
                (y[9] = v),
                (y[10] = C),
                (y[11] = t),
                (y[12] = N),
                (y[13] = a),
                (y[14] = f),
                (y[15] = h))
              : ((f = y[14]), (h = y[15])),
            (0, l.useLayoutEffect)(f, h),
            y[16] !== k
              ? ((x = () => {
                  k ? j.current?.play() : j.current?.pause()
                }),
                (y[16] = k),
                (y[17] = x))
              : (x = y[17]),
            y[18] !== v || y[19] !== C || y[20] !== t || y[21] !== N || y[22] !== a || y[23] !== k
              ? ((g = [k, a, t, v, C, N]),
                (y[18] = v),
                (y[19] = C),
                (y[20] = t),
                (y[21] = N),
                (y[22] = a),
                (y[23] = k),
                (y[24] = g))
              : (g = y[24]),
            (0, l.useLayoutEffect)(x, g),
            y[25] === Symbol.for("react.memo_cache_sentinel")
              ? ((b = (e) => {
                  S.current = e
                }),
                (y[25] = b))
              : (b = y[25]),
            y[26] !== w || y[27] !== c
              ? ((_ = (0, n.jsx)(w, { ...c, ref: b })), (y[26] = w), (y[27] = c), (y[28] = _))
              : (_ = y[28]),
            _
          )
        },
      },
    )
  },
  kv6U(e, t, a) {
    a.d(t, { TZ: () => x, k2: () => p, ZK: () => u, eJ: () => m, eA: () => f, kM: () => h, sm: () => d })
    var n = a.p + "assets/banner.ed79c039c2.png",
      r = a.p + "assets/ceramics-hero.b982f09bd1.webp",
      i = a.p + "assets/desk-lamp-drawing.01806449aa.webp",
      l = a.p + "assets/intelligence-age.1c6792247f.png",
      o = a.p + "assets/ridge-mug.4275e4e5a6.webp",
      s = a.p + "assets/river-pitcher.11f3b2ddb3.webp",
      c = a.p + "assets/stone-bowl.b70a5c51d5.webp"
    let d = n,
      u = r,
      p = i,
      m = l,
      f = o,
      h = s,
      x = c
  },
  I8SU(e, t, a) {
    var n = a("fo2r"),
      r = a("meUz"),
      i = a("ASxG"),
      l = a("SkLA"),
      o = a("SPnB"),
      s = a("g2p6"),
      c = a("xjn7"),
      d = a("e1xH"),
      u = a("OWtl"),
      p = a("WFY2"),
      m = a("kpIY"),
      f = a("NRR1"),
      h = a("v5SL")
    let x = i.Ikc({ [l.iI]: i.YjP() }),
      g = (0, n.bD)(u.u, (e) => !1),
      b = (0, n.bD)(u.u, (e) => !1),
      _ = (0, n.un)(u.u, ({ get: e }) => {
        let t = e(l.Df)
        return null != t && t.accountId === e(f.DO) ? t : null
      }),
      y = (0, n.un)(u.u, ({ get: e }) => {
        let t = e(_)
        return e(d.pagesEnabled$) && null != t && !e(h.i2, t.key) && (e(l.f_, t.key) || e(b, t.key) || !1 === e(l.aJ))
      })
    async function w(e) {
      let t = e.get(_)
      if (!e.get(d.pagesEnabled$) || null == t || e.get(h.i2, t.key) || !0 !== e.get(l.zw)[t.key] || e.get(g, t.key))
        return
      let n = new AbortController(),
        i = e.watch(({ get: e }) => {
          ;(e(_)?.key !== t.key || e(f.DO) !== t.accountId) && n.abort()
        }),
        o = e.query.snapshot(s.s6)
      e.set(g, t.key, !0)
      try {
        let { Request: e } = await Promise.resolve().then(() => a("Kwur"))
        n.signal.throwIfAborted()
        let i = await e.safePost("/settings/announcement_viewed", {
          expectedIdentity: { accountId: t.accountId, userId: t.userId },
          additionalHeaders: { "ChatGPT-Account-ID": t.accountId, [r.zBc]: t.accountId },
          parameters: { query: { announcement_id: l.iI } },
          signal: n.signal,
        })
        n.signal.throwIfAborted()
        let s = x.safeParse(i)
        if (!s.success) return
        ;((0, m.EG)(l.Ew, { entries: { [t.key]: { value: s.data[l.iI] } } }),
          await o.cancel(),
          o.setData((e) =>
            null == e ? e : { ...e, seenAnnouncements: { ...e.seenAnnouncements, [l.iI]: s.data[l.iI] } },
          ),
          null != o.getData() || n.signal.aborted || (await o.invalidate()))
      } catch {
        n.signal.aborted || p.v.warning("Failed to sync Space introduction viewed state")
      } finally {
        ;(i(), e.set(g, t.key, !1))
      }
    }
    a.d(
      t,
      {},
      {
        Tj: function (e, t) {
          let a = e.get(_)
          if (!(a?.key !== t || e.get(h.i2, t))) {
            if ((e.set(b, t, !1), !0 !== e.get(l.aJ))) {
              let n = (0, c.XS)({ accountId: a.accountId, userId: e.get(o.chatGptAuthenticatedUserId$) })
              ;(null != n && (0, c.pV)(e, n, { viewMode: "list" }),
                (0, m.EG)(l.Ew, { entries: { [t]: { value: !0 } } }))
            }
            w(e)
          }
        },
        kx: y,
        spaceIntroductionIdentity$: _,
        syncSpaceIntroductionSeen: w,
        vV: b,
      },
    )
  },
  HoEE(e, t, a) {
    a.d(t, { SpaceOnboarding: () => eL })
    var n = a("alUj"),
      r = a("niyd"),
      i = a("fo2r"),
      l = a("AApV"),
      o = a("To5n"),
      s = a("SkLA"),
      c = a("jU86"),
      d = a("QoH2"),
      u = a("nlNF"),
      p = a("OWtl"),
      m = a("e1xH"),
      f = a("DV75"),
      h = a("QBk8"),
      x = a("yGJW"),
      g = a("I8SU"),
      b = a("OM8g"),
      _ = a("on57"),
      y = a("nucZ"),
      w = a("VsZQ"),
      v = a("Uokk"),
      C = a("Q2Qp"),
      N = a("WSFD"),
      k = a("wD9O"),
      S = a("ygO2"),
      j = a("fUne"),
      M = a("T1PX"),
      A = a("yC2B"),
      I = a("cGnG"),
      E = a("d1ji")
    a("V8uZ")
    var L = a("xs0G"),
      P = a("IWSp")
    function z(e) {
      let t = e.querySelector("[data-pointer-badge]")
      if (t?.dataset.pointerClientX == null || null == t.dataset.pointerClientY) return
      t.hidden = !1
      let a = e.getBoundingClientRect(),
        n = Number(t.dataset.pointerClientX),
        r = Number(t.dataset.pointerClientY)
      if (n < a.left || n >= a.right || r < a.top || r >= a.bottom) return void O(t)
      let i = Math.max(4, Math.min(e.clientWidth - t.offsetWidth - 4, ((n - a.left) * e.clientWidth) / a.width + 12)),
        l = Math.max(4, Math.min(e.clientHeight - t.offsetHeight - 4, ((r - a.top) * e.clientHeight) / a.height + 18))
      t.style.transform = `translate(${i}px, ${l}px)`
    }
    function O(e) {
      ;((e.hidden = !0), delete e.dataset.pointerClientX, delete e.dataset.pointerClientY)
    }
    let T = [
      [
        ["text", "pitch-title"],
        ["color", "pitch-paper"],
        ["text", "pitch-subtitle"],
        ["text", "pitch-tagline"],
      ],
      [
        ["text", "article-title"],
        ["image", "article-image"],
        ["text", "article-intro"],
      ],
      [
        ["products", "product-0"],
        ["text", "shop-name"],
        ["color", "shop-backdrop"],
        ["products", "product-2"],
      ],
      [
        ["text", "blueprint-width"],
        ["text", "blueprint-height"],
        ["text", "blueprint-name"],
      ],
    ]
    function R(e, t) {
      let a = e.querySelector(t)
      if (null == a) throw Error("Missing Space animation element: " + t)
      return a
    }
    function B(e, t, a) {
      e.style.getPropertyValue(t) !== a && e.style.setProperty(t, a)
    }
    function D(e) {
      return e * e * (3 - 2 * e)
    }
    function U(e) {
      return e >= 1 ? 1 : 1 - Math.exp(-8 * e) * (Math.cos(12 * e) + (2 / 3) * Math.sin(12 * e))
    }
    function V(e) {
      let t,
        a,
        i,
        o,
        s,
        c,
        d,
        u,
        p,
        m,
        f,
        h,
        x,
        g,
        b,
        y,
        C,
        N,
        k,
        S = (0, r.c)(38),
        { moving: j, reduceMotion: M, warping: A } = e,
        { locale: I } = (0, w.A)(),
        E = (0, l.useRef)(null),
        z = (0, l.useRef)(null)
      ;(S[0] !== I
        ? ((t = () => {
            let e = E.current,
              t = e?.parentElement
            if (null == e || null == t) return
            let a = (function (e, t, a) {
              let n = R(e, "[data-work-samples]"),
                r = Array.from(n.querySelectorAll("[data-work-sample]")).map((e) => ({
                  element: e,
                  document: R(e, "[data-artwork-document]"),
                  corners: Array.from(e.querySelectorAll("[data-corner-probe]")),
                  geometry: { tl: { x: 0, y: 0 }, tr: { x: 0, y: 0 }, bl: { x: 0, y: 0 }, center: { x: 0, y: 0 } },
                })),
                i = new Map(Array.from(n.querySelectorAll("[data-editable]")).map((e) => [e.dataset.editable, e])),
                l = new Map(
                  Array.from(i.values()).map((e) => [e, e.querySelector("[data-editable-copy]")?.textContent ?? ""]),
                ),
                o = Array.from(t.querySelectorAll("[data-collaborator]")).map((e, t) => ({
                  element: e,
                  color: 0 === t ? "#60b4ff" : getComputedStyle(e).getPropertyValue("--cursor-color").trim(),
                  asset: 4 === t ? 1 : t % 4,
                  slot: +(4 === t),
                  phase: 1.7 * t,
                  x: 0,
                  y: 0,
                  width: 0,
                  height: 0,
                  offset: { x: 0, y: 0 },
                  trip: null,
                  job: null,
                  painted: null,
                  destination: null,
                  placement: 0,
                  nudge: null,
                  nudgeIndex: 0,
                  nextNudge: 1.5 + ((1.7 * t) % 2.3),
                })),
                s = new Intl.Segmenter(a, { granularity: "grapheme" }),
                c = new Map(),
                d = [0, 0, 0, 0],
                u = o.slice(0, 4),
                p = [],
                m = 0,
                f = 5.8,
                h = 4,
                x = 0,
                g = 0,
                b = 0,
                _ = !1,
                y = e.getBoundingClientRect()
              function w(e) {
                let t = i.get(e)
                if (null == t) throw Error("Missing Space artwork field: " + e)
                return t
              }
              function v(e) {
                let t = C(e)
                return { x: t.x + t.width, y: t.y + t.height }
              }
              function C(e) {
                let t = e.getBoundingClientRect(),
                  a = g / (y.width || 1),
                  n = b / (y.height || 1)
                return { x: (t.left - y.left) * a, y: (t.top - y.top) * n, width: t.width * a, height: t.height * n }
              }
              function N() {
                for (let t of ((y = e.getBoundingClientRect()), r)) {
                  let [e, a, n] = t.corners.map(v)
                  t.geometry = { tl: e, tr: a, bl: n, center: { x: (a.x + n.x) / 2, y: (a.y + n.y) / 2 } }
                }
              }
              function k(e) {
                if (null != e.job) {
                  let t = v(e.job.pin)
                  if (e.job.text) {
                    let a = R(e.job.element, "[data-editable-copy]").getClientRects(),
                      n = a[a.length - 1]
                    null != n &&
                      (t = {
                        x: ((n.right - y.left) * g) / (y.width || 1),
                        y: ((n.bottom - y.top) * b) / (y.height || 1),
                      })
                  }
                  if (e.job.paletteReady && null != e.job.palette) {
                    let a = R(e.job.palette, "i:nth-child(2)").getBoundingClientRect()
                    t = {
                      x: ((a.left + a.width / 2 - y.left) * g) / (y.width || 1),
                      y: ((a.top + a.height / 2 - y.top) * b) / (y.height || 1),
                    }
                  }
                  return t
                }
                let { tl: t, tr: a, bl: n, center: i } = r[e.asset].geometry,
                  [l, o] = [
                    [1, 1],
                    [0, 0],
                    [0, 1],
                    [1, 0],
                    [1, 0.5],
                  ][e.slot],
                  s = t.x + (a.x - t.x) * l + (n.x - t.x) * o,
                  c = t.y + (a.y - t.y) * l + (n.y - t.y) * o,
                  d = i.x - s,
                  u = i.y - c,
                  p = Math.hypot(d, u) || 1
                return { x: s + (d / p) * 13 + e.offset.x, y: c + (u / p) * 13 + e.offset.y }
              }
              function S(e, t) {
                let a = k(e),
                  n = e.painted ?? e
                ;((e.destination = null),
                  (e.trip = {
                    start: m,
                    x: n.x,
                    y: n.y,
                    duration: t ?? 0.38 + Math.min(0.62, Math.hypot(a.x - n.x, a.y - n.y) / 1700),
                  }))
              }
              function j(e, t) {
                return e === o[0] || 1 === t || o.every((a) => a === e || a === o[0] || a.asset !== t)
              }
              function M(e, t, a) {
                let n = o.filter((a) => a !== e && a.asset === t).map((e) => e.slot)
                ;((e.asset = t), (e.slot = [0, 1, 2, 3, 4].find((e) => !n.includes(e)) ?? 0), S(e, a))
              }
              function A(e) {
                ;((e.selected = !0),
                  (e.element.dataset.editing = "true"),
                  e.text && (e.element.dataset.selected = "true"))
              }
              function I(e, t, a = !1) {
                let n,
                  i = T[e],
                  [o, m] = i[d[e]++ % i.length],
                  f = w(m),
                  h = r[e],
                  x = c.get(m) ?? 0
                c.set(m, x + 1)
                let g = 1,
                  b = null
                switch (o) {
                  case "text": {
                    let e = R(f, "[data-editable-copy]"),
                      t = (x % 2 == 0 ? f.dataset.revision : l.get(f)) ?? "",
                      a = Array.from(s.segment(t), (e) => e.segment)
                    g = a.length > 40 ? 4.3 : a.length > 20 ? 3.5 : a.length > 12 ? 2.9 : 2.1
                    let r = 0,
                      i = a.map((e, t) => {
                        let a = 0.72 + ((7 * t) % 5) * 0.11
                        return (/\s/u.test(e) ? (a = 1.65) : /[.,]/u.test(e) && (a = 2.8), (r += a))
                      })
                    n = (t) => {
                      var n, l
                      let o,
                        s = 1 === t ? a.length : i.filter((e) => e / r <= t).length
                      ;((n = e),
                        (l = a.slice(0, s).join("")),
                        (o = n.firstChild) instanceof Text && null == o.nextSibling
                          ? o.data !== l && (o.data = l)
                          : n.textContent !== l && (n.textContent = l))
                    }
                    break
                  }
                  case "color": {
                    let t = f.style.getPropertyValue("--paper-color") || (0 === e ? "#ff5b35" : "#bfb8dc"),
                      a = 0 === e ? ["#ff784f", "#ff5b35"][x % 2] : ["#d9cfbd", "#bfb8dc"][x % 2]
                    ;((b = R(h.document, "[data-palette]")),
                      delete b.dataset.picked,
                      delete b.dataset.pressed,
                      Array.from(b.querySelectorAll("i")).forEach((e, n) => B(e, "--swatch", [t, a, "#cfc4f4"][n])),
                      (g = 0.8),
                      (n = (e) => {
                        B(
                          f,
                          "--paper-color",
                          "#" +
                            [1, 3, 5]
                              .map((n) => {
                                var r, i
                                return Math.round(
                                  ((r = parseInt(t.slice(n, n + 2), 16)),
                                  (i = parseInt(a.slice(n, n + 2), 16)),
                                  r + (i - r) * D(e)),
                                )
                                  .toString(16)
                                  .padStart(2, "0")
                              })
                              .join(""),
                        )
                      }))
                    break
                  }
                  case "products": {
                    let e = [0, 1, 2].map((e) => w("product-" + e)),
                      t = e.map((e, t) => {
                        let a = e.style.translate
                        return "" === a ? 128 * t : parseFloat(a)
                      }),
                      a = Number(m.slice(-1)),
                      r = [0, 1, 2].sort((e, a) => t[e] - t[a]),
                      i = r.indexOf(a)
                    ;(r.splice(i, 1), r.splice(2 * (0 === i), 0, a))
                    let l = e.map((e, t) => 128 * r.indexOf(t))
                    ;((g = 1.65),
                      (n = (a) =>
                        e.forEach((e, n) => {
                          var r, i
                          return B(e, "translate", ((r = t[n]), (i = l[n]), r + (i - r) * U(a) + "px"))
                        })))
                    break
                  }
                  case "image": {
                    let e = R(f, "[data-artwork-image]"),
                      t = parseFloat(e.style.scale) || 1,
                      a = t > 1 ? 1 : 1.08
                    n = (n) => {
                      var r
                      B(e, "scale", String((r = t) + (a - r) * U(n)))
                    }
                  }
                }
                let _ = {
                  asset: e,
                  person: t,
                  element: f,
                  pin: R(f, "[data-edit-pin]"),
                  palette: b,
                  paletteReady: !1,
                  caret: f.querySelector("[data-artwork-caret]"),
                  age: 0,
                  duration: g,
                  selected: !1,
                  text: "text" === o,
                  apply: n,
                }
                ;(p.push(_),
                  (u[e] = t),
                  (t.asset = e),
                  (t.slot = 0),
                  (t.job = _),
                  (t.offset = { x: 0, y: 0 }),
                  (t.nudge = null),
                  (t.element.dataset.editing = "true"),
                  (f.dataset.editTarget = "true"),
                  f.style.setProperty("--editor", t.color),
                  S(t),
                  a && ((t.trip = null), (_.age = 0.24), A(_)))
              }
              function E(e, t = !0) {
                ;(e.apply(1),
                  delete e.element.dataset.editing,
                  delete e.element.dataset.editTarget,
                  delete e.element.dataset.selected,
                  delete e.element.dataset.typing,
                  null != e.palette &&
                    (delete e.palette.dataset.open, delete e.palette.dataset.picked, delete e.palette.dataset.pressed),
                  p.splice(p.indexOf(e), 1))
                let a = e.person
                ;((a.job = null), (a.element.dataset.editing = "false"), t && M(a, a.asset, 0.48))
              }
              function L(e = !1) {
                for (; p.length > 0;) E(p[0])
                if (e) {
                  for (let e of o) ((e.trip = null), (e.nudge = null), (e.offset = { x: 0, y: 0 }))
                  z()
                }
              }
              function P() {
                for (let t of ((g = e.clientWidth),
                (b = e.clientHeight),
                (n.inert = _ = g > 0 && (g <= 540 || b <= 460)),
                o))
                  ((t.width = t.element.offsetWidth), (t.height = t.element.offsetHeight))
                for (let e of r) {
                  let t =
                    (e.element.clientWidth / Number(e.document.dataset.documentWidth)) *
                    (parseFloat(getComputedStyle(R(e.element, "[data-drift]")).scale) || 1)
                  ;(B(e.document, "--selection-stroke", 1.15 / Math.max(0.1, t) + "px"),
                    B(e.document, "--handle-size", 4 / Math.max(0.1, t) + "px"))
                }
                _ ? L(!0) : z()
              }
              function z() {
                ;(N(), O(0, !0))
              }
              function O(e, t = !1) {
                let a = p.flatMap((e) => [
                    C(e.element),
                    ...(e.paletteReady && null != e.palette ? [C(e.palette)] : []),
                  ]),
                  n = o.map((e) => ({ x: e.x, y: e.y, width: e.width, height: e.height })),
                  r = o.map(k)
                o.forEach((i, l) => {
                  var o, s, c, d, u, p, f, h, x, _
                  let y = r[l],
                    w = (function ({
                      x: e,
                      y: t,
                      width: a,
                      height: n,
                      viewportWidth: r,
                      viewportHeight: i,
                      obstacles: l,
                      protectedRegions: o = [],
                      preferred: s,
                    }) {
                      let c = (e, t, r) =>
                          Math.max(0, Math.min(e + a, r.x + r.width) - Math.max(e, r.x)) *
                          Math.max(0, Math.min(t + n, r.y + r.height) - Math.max(t, r.y)),
                        d = [
                          [1, 1],
                          [-1, 1],
                          [1, -1],
                          [-1, -1],
                        ].map(([s, d], u) => {
                          let p = e + (s > 0 ? 8 : -a - 8),
                            m = t + (d > 0 ? 8 : -n - 8)
                          for (let e of o) {
                            if (0 === c(p, m, e)) continue
                            let t = s > 0 ? e.x + e.width + 8 : e.x - a - 8,
                              r = d > 0 ? e.y + e.height + 8 : e.y - n - 8
                            Math.abs(t - p) < Math.abs(r - m) ? (p = t) : (m = r)
                          }
                          return {
                            x: (p = Math.max(4, Math.min(r - a - 4, p))),
                            y: (m = Math.max(4, Math.min(i - n - 4, m))),
                            index: u,
                            protectedOverlap: o.reduce((e, t) => e + c(p, m, t), 0),
                            score:
                              0.15 * l.reduce((e, t) => e + c(p, m, t), 0) +
                              Math.hypot(p + (s > 0 ? 0 : a) - e, m + (d > 0 ? 0 : n) - t),
                          }
                        }),
                        u = d[s] ?? d[0]
                      for (let e of d)
                        (e.protectedOverlap < u.protectedOverlap - 1 ||
                          (e.protectedOverlap <= u.protectedOverlap && e.score + 80 < u.score)) &&
                          (u = e)
                      return { x: u.x, y: u.y, index: u.index }
                    })({
                      ...y,
                      width: i.width,
                      height: i.height,
                      viewportWidth: g,
                      viewportHeight: b,
                      obstacles: n.slice(0, l),
                      protectedRegions: a,
                      preferred: i.placement,
                    })
                  i.placement = w.index
                  let v = 1 - Math.exp(-e / 0.09)
                  if (
                    (null == i.destination || t
                      ? (i.destination = w)
                      : (i.destination = {
                          x: ((o = i.destination.x), (s = w.x), o + (s - o) * v),
                          y: ((c = i.destination.y), (d = w.y), c + (d - c) * v),
                        }),
                    null == i.painted || t)
                  )
                    ((i.x = w.x), (i.y = w.y))
                  else if (null != i.trip) {
                    let e = Math.min(1, Math.max(0, (m - i.trip.start) / i.trip.duration)),
                      t = e ** 3 * (e * (6 * e - 15) + 10)
                    ;((u = i.trip.x),
                      (p = i.destination.x),
                      (i.x = u + (p - u) * t),
                      (f = i.trip.y),
                      (h = i.destination.y),
                      (i.y = f + (h - f) * t),
                      1 === e && ((i.trip = null), (i.nextNudge = m + 1.2 + (i.phase % 1.5))))
                  } else {
                    ;((x = i.x), (i.x = x + (w.x - x) * v), (_ = i.y), (i.y = _ + (w.y - _) * v))
                  }
                  i.painted = { x: i.x, y: i.y }
                  let C = (function (e, t, a = "top-left") {
                    let n = t.x - e.x - e.width / 2,
                      r = t.y - e.y - e.height / 2,
                      i = 6 > Math.abs(n) ? a.endsWith("right") : n > 0,
                      l = 6 > Math.abs(r) ? a.startsWith("bottom") : r > 0
                    return `${l ? "bottom" : "top"}-${i ? "right" : "left"}`
                  })({ ...i.painted, width: i.width, height: i.height }, y, i.element.dataset.pointerCorner)
                  ;(i.element.dataset.pointerCorner !== C &&
                    ((i.element.dataset.pointerCorner = C),
                    i.element.style.setProperty(
                      "--cursor-label-radius",
                      {
                        "top-left": "0 9px 9px 9px",
                        "top-right": "9px 0 9px 9px",
                        "bottom-left": "9px 9px 9px 0",
                        "bottom-right": "9px 9px 0 9px",
                      }[C] ?? "0 9px 9px 9px",
                    )),
                    B(i.element, "transform", `translate3d(${i.x}px, ${i.y}px, 0px)`))
                  let N = String(i.asset)
                  i.element.dataset.asset !== N && (i.element.dataset.asset = N)
                  let k = String(null != i.trip)
                  i.element.dataset.traveling !== k && (i.element.dataset.traveling = k)
                })
              }
              P()
              let V = new ResizeObserver(P)
              return (
                V.observe(e),
                r.forEach((e) => V.observe(e.element)),
                o.forEach((e) => V.observe(e.element)),
                {
                  tick: function (e) {
                    let t = Math.min(0.1, Math.max(0, e))
                    if (((m += t), N(), _)) L()
                    else {
                      if (0 === p.length) {
                        for (let e of o) e === o[0] || u.includes(e) || 1 === e.asset || M(e, 1)
                        r.forEach((e, t) => I(t, u[t], !0))
                      }
                      for (let e of p)
                        if (null == e.person.trip && "true" !== r[e.asset].element.dataset.dragging) {
                          if (
                            ((e.age += t),
                            e.age >= 0.22 && !e.selected && A(e),
                            null != e.palette && !e.paletteReady && e.age > 0.35)
                          ) {
                            if (p.some((t) => t !== e && (!t.selected || null != t.person.trip || t.paletteReady))) {
                              e.age = 0.35
                              continue
                            }
                            ;((e.palette.dataset.open = "true"), (e.paletteReady = !0), S(e.person))
                            continue
                          }
                          if (null != e.palette && e.paletteReady && e.age >= 0.48) {
                            "true" !== e.palette.dataset.picked && (e.palette.dataset.picked = "true")
                            let t = String(e.age < 0.64)
                            e.palette.dataset.pressed !== t && (e.palette.dataset.pressed = t)
                          }
                          if (e.age >= 0.7) {
                            if (
                              (e.text &&
                                "true" !== e.element.dataset.typing &&
                                (delete e.element.dataset.selected, (e.element.dataset.typing = "true")),
                              null != e.caret)
                            ) {
                              let t = (e.age - 0.7) % 1 < 0.49 ? "1" : "0"
                              e.caret.style.opacity !== t && (e.caret.style.opacity = t)
                            }
                            e.apply(Math.min(1, (e.age - 0.7) / e.duration))
                          }
                        }
                      let e = p.find(
                        (e) =>
                          e.age > 0.7 + e.duration + 0.35 &&
                          null == e.person.trip &&
                          "true" !== r[e.asset].element.dataset.dragging &&
                          p.every(
                            (t) =>
                              t === e ||
                              (t.selected && null == t.person.trip && "true" !== r[t.asset].element.dataset.dragging),
                          ),
                      )
                      if (null != e) {
                        let t = m >= f ? o.find((t) => null == t.job && null == t.trip && j(t, e.asset)) : null,
                          a = t ?? e.person
                        ;(E(e, null != t), null != t && (f = m + 5.8), I(e.asset, a))
                      }
                    }
                    if (_ && m > h) {
                      let [e, t] = [
                          [0, 1],
                          [1, 3],
                          [2, 3],
                          [3, 2],
                          [3, 1],
                          [1, 0],
                        ][x % 6],
                        a = o.find((a) => a.asset === e && null == a.trip && j(a, t))
                      ;(null != a && M(a, t), x++, (h = m + 6.5))
                    }
                    for (let e of o)
                      if (null == e.job && null == e.trip) {
                        if (m > e.nextNudge && null == e.nudge) {
                          let t = e.phase + 2.4 * ++e.nudgeIndex
                          ;((e.nudge = {
                            start: m,
                            ...e.offset,
                            toX: 3 * Math.sin(t),
                            toY: 2 * Math.cos(0.8 * t),
                            duration: 0.24 + (e.nudgeIndex % 3) * 0.04,
                          }),
                            (e.nextNudge = m + 2.2 + ((e.phase + e.nudgeIndex) % 1.8)))
                        }
                        if (null != e.nudge) {
                          var a, n, i, l
                          let t = e.nudge,
                            r = Math.min(1, (m - t.start) / t.duration)
                          ;((e.offset = {
                            x: ((a = t.x), (n = t.toX), a + (n - a) * D(r)),
                            y: ((i = t.y), (l = t.toY), i + (l - i) * D(r)),
                          }),
                            1 === r && (e.nudge = null))
                        }
                      }
                    O(t)
                  },
                  position: z,
                  finishEdits: L,
                  dispose: () => {
                    ;(V.disconnect(), L(), (n.inert = !1))
                  },
                }
              )
            })(t, e, I)
            return (
              (z.current = a),
              () => {
                ;(a.dispose(), (z.current = null))
              }
            )
          }),
          (a = [I]),
          (S[0] = I),
          (S[1] = t),
          (S[2] = a))
        : ((t = S[1]), (a = S[2])),
        (0, l.useLayoutEffect)(t, a),
        S[3] !== j
          ? ((i = () => {
              let e = z.current,
                t = E.current?.parentElement
              if (null == e || null == t) return
              if (!j) {
                let a = () => e.position(),
                  n = () => {
                    L.Gt.postRender(a)
                  }
                return (
                  t.addEventListener("pointermove", n),
                  t.addEventListener("pointerup", n),
                  t.addEventListener("keydown", n),
                  t.addEventListener("click", n),
                  () => {
                    ;(t.removeEventListener("pointermove", n),
                      t.removeEventListener("pointerup", n),
                      t.removeEventListener("keydown", n),
                      t.removeEventListener("click", n),
                      (0, L.WG)(a))
                  }
                )
              }
              let a = (t) => {
                let { delta: a } = t
                e.tick(a / 1e3)
              }
              return (L.Gt.postRender(a, !0), () => (0, L.WG)(a))
            }),
            (S[3] = j),
            (S[4] = i))
          : (i = S[4]),
        S[5] !== I || S[6] !== j ? ((o = [j, I]), (S[5] = I), (S[6] = j), (S[7] = o)) : (o = S[7]),
        (0, l.useEffect)(i, o),
        S[8] !== M
          ? ((s = () => {
              M && z.current?.finishEdits(!0)
            }),
            (S[8] = M),
            (S[9] = s))
          : (s = S[9]),
        S[10] !== I || S[11] !== M ? ((c = [M, I]), (S[10] = I), (S[11] = M), (S[12] = c)) : (c = S[12]),
        (0, l.useEffect)(s, c))
      let O = A && "opacity-0"
      return (
        S[13] !== O
          ? ((d = (0, _.A)("pointer-events-none absolute inset-0 size-full z-7 [transition:opacity_300ms_ease]", O)),
            (S[13] = O),
            (S[14] = d))
          : (d = S[14]),
        S[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, n.jsx)(P.A, { className: "size-[18px]" })),
            (u = (0, n.jsx)(v.A, { id: "space.introduction.collaborator.chatgpt", defaultMessage: "ChatGPT" })),
            (S[15] = u),
            (S[16] = p))
          : ((u = S[15]), (p = S[16])),
        S[17] !== j
          ? ((m = (0, n.jsxs)(q, { color: "white", moving: j, darkText: !0, raised: !0, children: [p, u] })),
            (S[17] = j),
            (S[18] = m))
          : (m = S[18]),
        S[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, n.jsx)(v.A, { id: "space.introduction.collaborator.henry", defaultMessage: "Henry Caldwell" })),
            (S[19] = f))
          : (f = S[19]),
        S[20] !== j
          ? ((h = (0, n.jsx)(q, { color: "purple", moving: j, children: f })), (S[20] = j), (S[21] = h))
          : (h = S[21]),
        S[22] === Symbol.for("react.memo_cache_sentinel")
          ? ((x = (0, n.jsx)(v.A, { id: "space.introduction.collaborator.eric", defaultMessage: "Eric Thompson" })),
            (S[22] = x))
          : (x = S[22]),
        S[23] !== j
          ? ((g = (0, n.jsx)(q, { color: "green", moving: j, children: x })), (S[23] = j), (S[24] = g))
          : (g = S[24]),
        S[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((b = (0, n.jsx)(v.A, { id: "space.introduction.collaborator.jasmine", defaultMessage: "Jasmine Liu" })),
            (S[25] = b))
          : (b = S[25]),
        S[26] !== j
          ? ((y = (0, n.jsx)(q, { color: "yellow", moving: j, darkText: !0, children: b })), (S[26] = j), (S[27] = y))
          : (y = S[27]),
        S[28] === Symbol.for("react.memo_cache_sentinel")
          ? ((C = (0, n.jsx)(v.A, { id: "space.introduction.collaborator.maya", defaultMessage: "Maya Patel" })),
            (S[28] = C))
          : (C = S[28]),
        S[29] !== j
          ? ((N = (0, n.jsx)(q, { color: "blue", moving: j, darkText: !0, children: C })), (S[29] = j), (S[30] = N))
          : (N = S[30]),
        S[31] !== m || S[32] !== h || S[33] !== g || S[34] !== y || S[35] !== N || S[36] !== d
          ? ((k = (0, n.jsxs)("div", { ref: E, className: d, "aria-hidden": !0, children: [m, h, g, y, N] })),
            (S[31] = m),
            (S[32] = h),
            (S[33] = g),
            (S[34] = y),
            (S[35] = N),
            (S[36] = d),
            (S[37] = k))
          : (k = S[37]),
        k
      )
    }
    function q(e) {
      let t,
        a,
        i,
        l = (0, r.c)(14),
        { children: o, color: s, moving: c, darkText: d, raised: u } = e,
        p = "white" === s && "[--cursor-color:var(--white)]",
        m = "purple" === s && "[--cursor-color:var(--brand-purple-400)]",
        f = "green" === s && "[--cursor-color:var(--brand-green-400)]",
        h = "yellow" === s && "[--cursor-color:var(--brand-yellow-400)]",
        x = "blue" === s && "[--cursor-color:#00b1ff]"
      return (
        l[0] !== p || l[1] !== m || l[2] !== f || l[3] !== h || l[4] !== x
          ? ((t = (0, _.A)("absolute left-0 top-0 will-change-transform", p, m, f, h, x)),
            (l[0] = p),
            (l[1] = m),
            (l[2] = f),
            (l[3] = h),
            (l[4] = x),
            (l[5] = t))
          : (t = l[5]),
        l[6] !== o || l[7] !== d || l[8] !== c || l[9] !== u
          ? ((a = (0, n.jsx)(F, { moving: c, darkText: d, raised: u, children: o })),
            (l[6] = o),
            (l[7] = d),
            (l[8] = c),
            (l[9] = u),
            (l[10] = a))
          : (a = l[10]),
        l[11] !== t || l[12] !== a
          ? ((i = (0, n.jsx)("span", { className: t, "data-collaborator": !0, children: a })),
            (l[11] = t),
            (l[12] = a),
            (l[13] = i))
          : (i = l[13]),
        i
      )
    }
    function F(e) {
      let t,
        a,
        i = (0, r.c)(7),
        { children: l, moving: o, darkText: s, raised: c } = e,
        d = void 0 !== o && o && "[transition:border-radius_120ms_ease]",
        u = void 0 !== s && s ? "text-[var(--gray-fixed-1000)]" : "text-[var(--white)]",
        p = void 0 !== c && c ? "shadow-[0_2px_8px_#0004,0_0_0_1px_#0000000d]" : "shadow-[0_2px_6px_#00000012]"
      return (
        i[0] !== d || i[1] !== u || i[2] !== p
          ? ((t = (0, _.A)(
              "flex items-center gap-[6px] px-[10px] py-[6px] rounded-[var(--cursor-label-radius,0_9px_9px_9px)] bg-[var(--cursor-color)] [font-family:Arial,sans-serif] text-[16px] font-medium leading-[20px] tracking-[-0.5px] whitespace-nowrap",
              "[@container_space-introduction_(max-width:760px)]:text-[13px] [@container_space-introduction_(max-width:760px)]:leading-[18px] [@container_space-introduction_(max-width:760px)]:px-[8px] [@container_space-introduction_(max-width:760px)]:py-[3px] [@container_space-introduction_(max-width:540px)_or_(max-height:460px)]:text-[13px]",
              d,
              u,
              p,
            )),
            (i[0] = d),
            (i[1] = u),
            (i[2] = p),
            (i[3] = t))
          : (t = i[3]),
        i[4] !== l || i[5] !== t
          ? ((a = (0, n.jsx)("span", { className: t, children: l })), (i[4] = l), (i[5] = t), (i[6] = a))
          : (a = i[6]),
        a
      )
    }
    let G = ["#f5f6fb", "#7ab1fe", "#6dcbf4", "#fa994c", "#f87915"]
    function Y(e) {
      let t,
        a,
        i,
        o,
        s = (0, r.c)(10),
        { moving: c, warping: d, initialDetail: u } = e,
        p = void 0 === u ? "full" : u,
        m = (0, l.useRef)(null),
        f = (0, l.useRef)(null)
      s[0] !== d ? ((t = () => d), (s[0] = d), (s[1] = t)) : (t = s[1])
      let h = (0, l.useEffectEvent)(t)
      return (
        s[2] !== p || s[3] !== h || s[4] !== c
          ? ((a = () => {
              let e = m.current,
                t = e?.getContext("2d"),
                a = e?.parentElement
              if (!e || !t || !a) return
              let n = f.current ?? {
                width: 0,
                height: 0,
                stars: [],
                time: 0,
                parallaxX: 0,
                parallaxY: 0,
                warpStart: null,
                reducedDetailAt: null,
                faintOpacity: 1,
              }
              f.current = n
              let r = G.map(W),
                i = { x: 0, y: 0, active: !1, down: !1 },
                l = 0,
                o = 0,
                s = 0,
                d = 0,
                u = 0,
                x = 42,
                g = () => ((x = (16807 * x) % 0x7fffffff) - 1) / 0x7ffffffe,
                b = () => {
                  let e = 0.45 + 2.8 * g(),
                    t = (g() - 0.5) * n.width * e * 1.06,
                    a = (g() - 0.5) * n.height * e * 1.06,
                    r = g(),
                    i = g(),
                    l = 0.3 + 0.48 * g()
                  r >= 0.992 ? (l = 1.9 + 0.8 * g()) : r >= 0.88 && (l = 0.85 + 0.7 * g())
                  let o = r < 0.88 ? 0.15 + 0.35 * g() : 0.4 + 0.5 * g(),
                    s = g() * Math.PI * 2
                  return {
                    x: t,
                    y: a,
                    z: e,
                    size: l,
                    alpha: o,
                    brightness: o,
                    color: [0.52, 0.7, 0.85, 0.93, 1].findIndex((e) => i < e),
                    phase: s,
                    sinPhase: Math.sin(s),
                    cosPhase: Math.cos(s),
                    rate: 0.3 + 0.65 * g(),
                    vx: (g() - 0.5) * 1.6,
                    vy: (g() - 0.5) * 1.3,
                    ox: 0,
                    oy: 0,
                    screenX: t / e + n.width / 2,
                    screenY: a / e + n.height / 2,
                  }
                },
                _ = (a) => {
                  let { width: p, height: m } = n,
                    f = 0 === o ? 0 : a - o,
                    x = Math.min(f / 1e3, 0.04)
                  if (((o = a), h() && null == n.warpStart)) {
                    for (let e of n.stars)
                      ((e.x = (e.screenX - p / 2) * e.z), (e.y = (e.screenY - m / 2) * e.z), (e.ox = 0), (e.oy = 0))
                    ;((n.warpStart = a), (x = 0))
                  }
                  c && (n.time = n.time + x)
                  let b = null == n.warpStart ? null : (a - n.warpStart) / 1e3
                  if (c && null == b && !document.hidden) {
                    if (null == n.reducedDetailAt) {
                      let e = Math.min(f, 100)
                      ;((d += e),
                        f > Math.max(34, 1.5 * s) && (u += e),
                        d >= 1e3 && (u >= 0.25 * d && (n.reducedDetailAt = a), (d = 0), (u = 0)))
                    }
                    null != n.reducedDetailAt && (n.faintOpacity = Math.max(0, 1 - (a - n.reducedDetailAt) / 600))
                  }
                  let y = Math.min(window.devicePixelRatio, null == n.reducedDetailAt ? 2 : 1),
                    w = Math.round(p * y),
                    v = Math.round(m * y)
                  ;((e.width !== w || e.height !== v) && ((e.width = w), (e.height = v)),
                    t.setTransform(y, 0, 0, y, 0, 0))
                  let C = null == b ? 0 : Math.min(1, b / 1.5),
                    N = 0.006 + 6.2 * Math.pow(C, 2.5),
                    k = i.active && null == b ? (i.x / p - 0.5) * 12 : 0,
                    S = i.active && null == b ? (i.y / m - 0.5) * 12 : 0,
                    j = 1 - Math.exp(-(2 * x))
                  ;((n.parallaxX = n.parallaxX + (k - n.parallaxX) * j),
                    (n.parallaxY = n.parallaxY + (S - n.parallaxY) * j))
                  let M = Math.sin(0.19 * n.time),
                    A = Math.cos(0.19 * n.time),
                    I = Math.sin(0.14 * n.time),
                    E = Math.cos(0.14 * n.time),
                    L = 1 - Math.exp(-(7 * x)),
                    P = 1 - Math.exp(-(2.8 * x))
                  ;(t.clearRect(0, 0, p, m), (t.lineCap = "round"))
                  let z = null
                  for (let e of n.stars) {
                    let a = e.size <= 0.84 && e.alpha < 0.35 ? n.faintOpacity : 1
                    if (0 === a) continue
                    c &&
                      x > 0 &&
                      ((e.z = e.z - x * N),
                      null == b && ((e.x = e.x + e.vx * x), (e.y = e.y + e.vy * x)),
                      e.z < 0.12 &&
                        ((e.z = 3.15),
                        (e.x = (g() - 0.5) * p * (null == b ? 3.3 : 1.45)),
                        (e.y = (g() - 0.5) * m * (null == b ? 3.3 : 1.45)),
                        (e.ox = 0),
                        (e.oy = 0)))
                    let l = e.x / e.z + p / 2,
                      o = e.y / e.z + m / 2,
                      s = 0
                    if (null == b) {
                      ;((l += n.parallaxX / e.z + (M * e.cosPhase + A * e.sinPhase) * 3),
                        (o += n.parallaxY / e.z + (E * e.cosPhase - I * e.sinPhase) * 2),
                        (l < -40 || l > p + 40 || o < -40 || o > m + 40) &&
                          ((e.x = (g() - 0.5) * p * e.z),
                          (e.y = (g() - 0.5) * m * e.z),
                          (l = e.x / e.z + p / 2),
                          (o = e.y / e.z + m / 2)))
                      let t = 0,
                        a = 0
                      if (i.active && c) {
                        let e = l - i.x,
                          n = o - i.y,
                          r = e * e + n * n
                        if (r < 36100 && r > 1e-4) {
                          let l = Math.sqrt(r),
                            o = 1 - l / 190,
                            c = o * o * 54 * (i.down ? 1.8 : 1)
                          ;((t = (e / l) * c), (a = (n / l) * c), (s = 0.28 * o))
                        }
                      }
                      let r = t || a ? L : P
                      ;((e.ox = e.ox + (t - e.ox) * r), (e.oy = e.oy + (a - e.oy) * r), (l += e.ox), (o += e.oy))
                    }
                    if (((e.screenX = l), (e.screenY = o), l < -140 || l > p + 140 || o < -140 || o > m + 140)) continue
                    if (null == b) {
                      let t = 0.78 + 0.22 * Math.sin(n.time * e.rate + e.phase)
                      e.brightness = Math.min(1, e.alpha * t + s)
                    }
                    t.globalAlpha =
                      a *
                      (null == b
                        ? e.brightness
                        : Math.min(1, e.brightness + (e.alpha - e.brightness) * Math.min(1, b / 0.3) + 0.3 * C))
                    let d = Math.min(e.size * (0.66 + 0.6 / e.z), 5)
                    if (null != b && b > 0.12) {
                      let a = e.z / (e.z + Math.min(0.5, 0.046 * N))
                      ;((t.strokeStyle = G[e.color]),
                        (t.lineWidth = Math.min(2, 0.7 * d)),
                        t.beginPath(),
                        t.moveTo(p / 2 + (l - p / 2) * a, m / 2 + (o - m / 2) * a),
                        t.lineTo(l, o),
                        t.stroke())
                    }
                    if (e.size > 0.84) {
                      let a = 9 * d
                      t.drawImage(r[e.color], l - a / 2, o - a / 2, a, a)
                    } else {
                      let a = G[e.color]
                      ;(z !== a && ((t.fillStyle = a), (z = a)), t.fillRect(l, o, d, d))
                    }
                  }
                  ;((t.globalAlpha = 1),
                    c &&
                      !document.hidden &&
                      (l =
                        0 === s
                          ? requestAnimationFrame((e) => {
                              let t = e,
                                a = 0,
                                n = (e) => {
                                  let r = e - t
                                  ;((s = 0 === a ? r : Math.min(s, r)),
                                    (t = e),
                                    (a += 1) < 3
                                      ? (l = requestAnimationFrame(n))
                                      : ((o = 0), (l = requestAnimationFrame(_))))
                                }
                              l = requestAnimationFrame(n)
                            })
                          : requestAnimationFrame(_)))
                },
                y = () => {
                  let t = e.clientWidth,
                    a = e.clientHeight
                  if (0 !== t && 0 !== a) {
                    if (t !== n.width || a !== n.height) {
                      let e = 0 === n.width && 0 === n.height && "reduced" === p
                      ;((n.width = t),
                        (n.height = a),
                        (n.reducedDetailAt = e ? -600 : null),
                        (n.faintOpacity = +!e),
                        (d = 0),
                        (u = 0),
                        (x = 42),
                        (n.stars = Array.from({ length: Math.min(11e3, Math.max(1e3, Math.round((t * a) / 190))) }, b)))
                    }
                    ;(cancelAnimationFrame(l), (o = 0), (s = 0), _(performance.now()))
                  }
                },
                w = (e) => {
                  if (!c || h() || "touch" === e.pointerType) return
                  let t = a.getBoundingClientRect()
                  ;((i.x = ((e.clientX - t.left) / t.width) * n.width),
                    (i.y = ((e.clientY - t.top) / t.height) * n.height),
                    (i.active = !0))
                },
                v = (e) => {
                  ;(w(e), (i.down = !0))
                },
                C = () => {
                  i.down = !1
                },
                N = () => {
                  ;((i.active = !1), (i.down = !1))
                },
                k = new ResizeObserver(y)
              return (
                k.observe(e),
                a.addEventListener("pointermove", w, { capture: !0, passive: !0 }),
                a.addEventListener("pointerdown", v, { capture: !0, passive: !0 }),
                a.addEventListener("pointerleave", N),
                a.addEventListener("pointercancel", N),
                window.addEventListener("pointerup", C),
                window.addEventListener("blur", N),
                y(),
                () => {
                  ;(k.disconnect(),
                    cancelAnimationFrame(l),
                    a.removeEventListener("pointermove", w, !0),
                    a.removeEventListener("pointerdown", v, !0),
                    a.removeEventListener("pointerleave", N),
                    a.removeEventListener("pointercancel", N),
                    window.removeEventListener("pointerup", C),
                    window.removeEventListener("blur", N))
                }
              )
            }),
            (s[2] = p),
            (s[3] = h),
            (s[4] = c),
            (s[5] = a))
          : (a = s[5]),
        s[6] !== p || s[7] !== c ? ((i = [c, p]), (s[6] = p), (s[7] = c), (s[8] = i)) : (i = s[8]),
        (0, l.useEffect)(a, i),
        s[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, n.jsx)("canvas", {
              ref: m,
              className: "pointer-events-none absolute inset-0 size-full",
              "aria-hidden": !0,
            })),
            (s[9] = o))
          : (o = s[9]),
        o
      )
    }
    function W(e) {
      let t = document.createElement("canvas")
      ;((t.width = 64), (t.height = 64))
      let a = t.getContext("2d")
      if (a) {
        let t = a.createRadialGradient(32, 32, 0, 32, 32, 32)
        ;(t.addColorStop(0, "#ffffff"),
          t.addColorStop(0.045, "#ffffff"),
          t.addColorStop(0.1, e + "e8"),
          t.addColorStop(0.22, e + "66"),
          t.addColorStop(0.45, e + "20"),
          t.addColorStop(1, e + "00"),
          (a.fillStyle = t),
          a.fillRect(0, 0, 64, 64))
      }
      return t
    }
    var X = a("kCJ5"),
      H = a("LQE8"),
      $ = a("oQVA"),
      Z = a("kv6U")
    function K(e) {
      let t,
        a,
        i,
        o = (0, r.c)(16),
        { className: s, src: c, kind: d } = e,
        [u, p] = (0, l.useState)(null),
        m = u?.src === c ? u.status : null,
        f = "hero" === d && "h-[182px] object-[50%_58%]",
        h = ("mug" === d || "bowl" === d || "pitcher" === d) && "h-[77px]",
        x = ("landscape" === d || "lamp" === d) && "h-full",
        g = "landscape" === d && "scale-100"
      return (
        o[0] !== s || o[1] !== d || o[2] !== m || o[3] !== f || o[4] !== h || o[5] !== x || o[6] !== g
          ? ((t = (0, _.A)(
              "block w-full object-cover",
              f,
              h,
              x,
              g,
              "loaded" !== m &&
                {
                  landscape: "bg-[#e6e5e5]",
                  hero: "bg-[#944126]",
                  mug: "bg-[#f2cb85]",
                  bowl: "bg-[#90b8dc]",
                  pitcher: "bg-[#e26741]",
                  lamp: "bg-[#4c76b5]",
                }[d],
              s,
            )),
            (o[0] = s),
            (o[1] = d),
            (o[2] = m),
            (o[3] = f),
            (o[4] = h),
            (o[5] = x),
            (o[6] = g),
            (o[7] = t))
          : (t = o[7]),
        o[8] !== d || o[9] !== c || o[10] !== m
          ? ((a =
              "" !== c &&
              "failed" !== m &&
              (0, n.jsx)("img", {
                className: (0, _.A)("block size-full object-cover object-[inherit]", "landscape" === d && "scale-100"),
                src: c,
                alt: "",
                draggable: !1,
                onLoad: () => p({ src: c, status: "loaded" }),
                onError: () => p({ src: c, status: "failed" }),
              })),
            (o[8] = d),
            (o[9] = c),
            (o[10] = m),
            (o[11] = a))
          : (a = o[11]),
        o[12] !== d || o[13] !== t || o[14] !== a
          ? ((i = (0, n.jsx)("span", {
              className: t,
              "data-artwork-image": !0,
              "data-image-kind": d,
              "aria-hidden": !0,
              children: a,
            })),
            (o[12] = d),
            (o[13] = t),
            (o[14] = a),
            (o[15] = i))
          : (i = o[15]),
        i
      )
    }
    let J = { pitch: [754, 447], resume: [1200, 1594], pottery: [686, 432], blueprint: [500, 658] }
    function Q(e) {
      let t,
        a,
        i,
        l,
        o,
        s,
        c,
        d,
        u = (0, r.c)(28),
        { kind: p, moving: m } = e,
        { locale: f } = (0, w.A)(),
        [h, x] = J[p],
        g = `0 0 ${h} ${x}`,
        b =
          "resume" === p
            ? 'bg-[#fff] p-[128px_100px_0] [font-family:"OpenAI_Sans",_Arial,_sans-serif] text-[40.92px] leading-[61.6px] text-[#111]'
            : "[font-family:Arial,Helvetica,sans-serif] leading-[1.35]",
        y =
          "blueprint" === p
            ? "bg-[#063084] [background-image:linear-gradient(#4c76b51a_1px,_transparent_1px),_linear-gradient(90deg,_#4c76b51a_1px,_transparent_1px)] [background-size:18.18193px_18.11427px] [background-position:11.894px_1.862px] text-[#e8effa]"
            : "text-[#111]"
      return (
        u[0] !== b || u[1] !== y
          ? ((t = (0, _.A)(
              "relative w-full h-full overflow-hidden font-normal text-left [--selection-stroke:3px] [--handle-size:10px] [--editor:#60b4ff]",
              b,
              y,
            )),
            (u[0] = b),
            (u[1] = y),
            (u[2] = t))
          : (t = u[2]),
        u[3] !== p ? ((a = "pitch" === p && (0, n.jsx)(ea, {})), (u[3] = p), (u[4] = a)) : (a = u[4]),
        u[5] !== p ? ((i = "resume" === p && (0, n.jsx)(en, {})), (u[5] = p), (u[6] = i)) : (i = u[6]),
        u[7] !== p ? ((l = "pottery" === p && (0, n.jsx)(er, {})), (u[7] = p), (u[8] = l)) : (l = u[8]),
        u[9] !== p ? ((o = "blueprint" === p && (0, n.jsx)(ei, {})), (u[9] = p), (u[10] = o)) : (o = u[10]),
        u[11] !== t || u[12] !== a || u[13] !== i || u[14] !== l || u[15] !== o || u[16] !== h
          ? ((s = (0, n.jsxs)("div", {
              className: t,
              "data-artwork-document": !0,
              "data-document-width": h,
              children: [a, i, l, o],
            })),
            (u[11] = t),
            (u[12] = a),
            (u[13] = i),
            (u[14] = l),
            (u[15] = o),
            (u[16] = h),
            (u[17] = s))
          : (s = u[17]),
        u[18] !== x || u[19] !== f || u[20] !== s || u[21] !== h
          ? ((c = (0, n.jsx)("foreignObject", { width: h, height: x, children: s }, f)),
            (u[18] = x),
            (u[19] = f),
            (u[20] = s),
            (u[21] = h),
            (u[22] = c))
          : (c = u[22]),
        u[23] !== p || u[24] !== m || u[25] !== g || u[26] !== c
          ? ((d = (0, n.jsx)("svg", {
              className: "pointer-events-none block h-full w-full",
              viewBox: g,
              "aria-hidden": !0,
              "data-kind": p,
              "data-moving": m,
              children: c,
            })),
            (u[23] = p),
            (u[24] = m),
            (u[25] = g),
            (u[26] = c),
            (u[27] = d))
          : (d = u[27]),
        d
      )
    }
    function ee(e) {
      let t,
        a,
        i,
        l,
        o,
        s = (0, r.c)(15),
        { field: c, className: d, revision: u, children: p, background: m } = e,
        f = void 0 !== m && m,
        h =
          !f &&
          'after:[content:""] after:absolute after:inset-0 after:[border:var(--selection-stroke)_solid_var(--editor)] after:opacity-0 after:[transition:opacity_140ms_ease] after:pointer-events-none after:z-[9] data-[editing=true]:after:opacity-100 motion-reduce:after:transition-none'
      return (
        s[0] !== d || s[1] !== h
          ? ((t = (0, _.A)("group/artwork-field", h, d)), (s[0] = d), (s[1] = h), (s[2] = t))
          : (t = s[2]),
        s[3] !== p || s[4] !== u
          ? ((a =
              null == u
                ? p
                : (0, n.jsxs)(n.Fragment, {
                    children: [
                      (0, n.jsx)("span", {
                        "data-editable-copy": !0,
                        className:
                          "group-data-[selected=true]/artwork-field:bg-[color-mix(in_srgb,var(--editor)_38%,transparent)] group-data-[selected=true]/artwork-field:shadow-[0_0_0_2px_color-mix(in_srgb,var(--editor)_38%,transparent)]",
                        children: p,
                      }),
                      (0, n.jsx)(el, {}),
                    ],
                  })),
            (s[3] = p),
            (s[4] = u),
            (s[5] = a))
          : (a = s[5]),
        s[6] !== f
          ? ((i =
              !f &&
              (0, n.jsxs)("span", {
                className:
                  "pointer-events-none absolute inset-0 z-[10] opacity-0 [transition:opacity_140ms_ease] group-data-[editing=true]/artwork-field:opacity-100 motion-reduce:transition-none",
                children: [
                  (0, n.jsx)("i", {
                    className:
                      "absolute top-0 left-0 h-[var(--handle-size)] w-[var(--handle-size)] [transform:translate(-50%,_-50%)] bg-[#fff] [border:var(--selection-stroke)_solid_var(--editor)]",
                  }),
                  (0, n.jsx)("i", {
                    className:
                      "absolute top-0 left-full h-[var(--handle-size)] w-[var(--handle-size)] [transform:translate(-50%,_-50%)] bg-[#fff] [border:var(--selection-stroke)_solid_var(--editor)]",
                  }),
                  (0, n.jsx)("i", {
                    className:
                      "absolute top-full left-0 h-[var(--handle-size)] w-[var(--handle-size)] [transform:translate(-50%,_-50%)] bg-[#fff] [border:var(--selection-stroke)_solid_var(--editor)]",
                  }),
                  (0, n.jsx)("i", {
                    className:
                      "absolute top-full left-full h-[var(--handle-size)] w-[var(--handle-size)] [transform:translate(-50%,_-50%)] bg-[#fff] [border:var(--selection-stroke)_solid_var(--editor)]",
                  }),
                ],
              })),
            (s[6] = f),
            (s[7] = i))
          : (i = s[7]),
        s[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, n.jsx)("span", { className: "absolute right-0 bottom-0 h-0 w-0", "data-edit-pin": !0 })),
            (s[8] = l))
          : (l = s[8]),
        s[9] !== c || s[10] !== u || s[11] !== t || s[12] !== a || s[13] !== i
          ? ((o = (0, n.jsxs)("span", { className: t, "data-editable": c, "data-revision": u, children: [a, i, l] })),
            (s[9] = c),
            (s[10] = u),
            (s[11] = t),
            (s[12] = a),
            (s[13] = i),
            (s[14] = o))
          : (o = s[14]),
        o
      )
    }
    function et(e) {
      let t,
        a,
        i,
        l,
        o,
        s = (0, r.c)(7),
        { pottery: c } = e,
        d = void 0 !== c && c ? "top-[58px] right-[15px]" : "top-[28px] right-[38px]"
      return (
        s[0] !== d
          ? ((t = (0, _.A)(
              "absolute flex items-center gap-[13px] p-[15px_19px] rounded-[16px] bg-[#fff] opacity-0 [transform:translateY(6px)_scale(0.96)] [transform-origin:100%_0] [transition:opacity_150ms_ease,_transform_240ms_cubic-bezier(0.16,_1,_0.3,_1)] z-[20] group/artwork-palette data-[open=true]:opacity-100 data-[open=true]:[transform:none] motion-reduce:transition-none",
              d,
            )),
            (s[0] = d),
            (s[1] = t))
          : (t = s[1]),
        s[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, n.jsx)("i", {
              className:
                "h-[32px] w-[32px] rounded-[50%] [background:var(--swatch,_#ffe614)] [border:1px_solid_#0002] [transition:transform_120ms_ease] group-not-data-[picked=true]/artwork-palette:[outline:3px_solid_#252525] group-not-data-[picked=true]/artwork-palette:outline-offset-4 motion-reduce:transition-none",
            })),
            (i = (0, n.jsx)("i", {
              className:
                "h-[32px] w-[32px] rounded-[50%] [background:var(--swatch,#ffd2c1)] [border:1px_solid_#0002] [transition:transform_120ms_ease] group-data-[picked=true]/artwork-palette:[outline:3px_solid_#252525] group-data-[picked=true]/artwork-palette:outline-offset-4 group-data-[pressed=true]/artwork-palette:[transform:scale(0.86)] motion-reduce:transition-none",
            })),
            (l = (0, n.jsx)("i", {
              className:
                "h-[32px] w-[32px] rounded-[50%] [background:var(--swatch,#cfc4f4)] [border:1px_solid_#0002] [transition:transform_120ms_ease] motion-reduce:transition-none",
            })),
            (s[2] = a),
            (s[3] = i),
            (s[4] = l))
          : ((a = s[2]), (i = s[3]), (l = s[4])),
        s[5] !== t
          ? ((o = (0, n.jsxs)("span", { className: t, "data-palette": !0, children: [a, i, l] })),
            (s[5] = t),
            (s[6] = o))
          : (o = s[6]),
        o
      )
    }
    function ea() {
      let e,
        t,
        a,
        i,
        l,
        o,
        s,
        c,
        d,
        u,
        p,
        m,
        f = (0, r.c)(21),
        h = (0, w.A)()
      return (
        f[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(ee, {
              field: "pitch-paper",
              background: !0,
              className: "absolute inset-0 [background:var(--paper-color,_#ff5b35)]",
            })),
            (f[0] = e))
          : (e = f[0]),
        f[1] !== h
          ? ((t = h.formatMessage({ id: "space.introduction.art.pitchRevision", defaultMessage: "Studio\nNotes" })),
            (f[1] = h),
            (f[2] = t))
          : (t = f[2]),
        f[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, n.jsx)(v.A, { id: "space.introduction.art.pitchTitle", defaultMessage: "Field\nNotes" })),
            (f[3] = a))
          : (a = f[3]),
        f[4] !== t
          ? ((i = (0, n.jsx)(ee, {
              field: "pitch-title",
              className:
                "absolute top-[122px] left-[22px] h-[242px] w-[430px] text-left text-[142px] leading-[118px] tracking-[-1.5px] whitespace-pre-wrap [--editor:#60b4ff]",
              revision: t,
              children: a,
            })),
            (f[4] = t),
            (f[5] = i))
          : (i = f[5]),
        f[6] !== h
          ? ((l = h.formatMessage({
              id: "space.introduction.art.pitchSubtitleRevision",
              defaultMessage: "A fresh perspective",
            })),
            (f[6] = h),
            (f[7] = l))
          : (l = f[7]),
        f[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, n.jsx)(v.A, { id: "space.introduction.art.pitchSubtitle", defaultMessage: "A new perspective" })),
            (f[8] = o))
          : (o = f[8]),
        f[9] !== l
          ? ((s = (0, n.jsx)(ee, {
              field: "pitch-subtitle",
              className:
                "absolute right-[18px] bottom-[32px] h-[28px] w-[210px] text-right text-[20px] leading-[28px] whitespace-nowrap",
              revision: l,
              children: o,
            })),
            (f[9] = l),
            (f[10] = s))
          : (s = f[10]),
        f[11] !== h
          ? ((c = h.formatMessage({ id: "space.introduction.art.pitchTaglineRevision", defaultMessage: "2027" })),
            (f[11] = h),
            (f[12] = c))
          : (c = f[12]),
        f[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, n.jsx)(v.A, { id: "space.introduction.art.pitchTagline", defaultMessage: "2026" })), (f[13] = d))
          : (d = f[13]),
        f[14] !== c
          ? ((u = (0, n.jsx)(ee, {
              field: "pitch-tagline",
              className:
                "absolute top-[33px] left-[35px] h-[37px] w-[96px] rounded-[22px] bg-[#f5f4ef] text-center text-[20px] leading-[34px] whitespace-nowrap [border:1.5px_solid_#111]",
              revision: c,
              children: d,
            })),
            (f[14] = c),
            (f[15] = u))
          : (u = f[15]),
        f[16] === Symbol.for("react.memo_cache_sentinel") ? ((p = (0, n.jsx)(et, {})), (f[16] = p)) : (p = f[16]),
        f[17] !== i || f[18] !== s || f[19] !== u
          ? ((m = (0, n.jsxs)(n.Fragment, { children: [e, i, s, u, p] })),
            (f[17] = i),
            (f[18] = s),
            (f[19] = u),
            (f[20] = m))
          : (m = f[20]),
        m
      )
    }
    function en() {
      let e,
        t,
        a,
        i,
        l,
        o,
        s,
        c,
        d,
        u,
        p,
        m = (0, r.c)(17),
        f = (0, w.A)()
      return (
        m[0] !== f
          ? ((e = f.formatMessage({
              id: "space.introduction.art.articleTitleRevision",
              defaultMessage: "The Intelligence Era",
            })),
            (m[0] = f),
            (m[1] = e))
          : (e = m[1]),
        m[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, n.jsx)(v.A, {
              id: "space.introduction.art.articleTitle",
              defaultMessage: "The Intelligence Age",
            })),
            (m[2] = t))
          : (t = m[2]),
        m[3] !== e
          ? ((a = (0, n.jsx)(ee, {
              field: "article-title",
              className: "relative block min-h-[116px] text-[96px] leading-[116px] font-bold tracking-[0]",
              revision: e,
              children: t,
            })),
            (m[3] = e),
            (m[4] = a))
          : (a = m[4]),
        m[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, n.jsx)("span", {
              className: "mt-[8px] block text-[48px] leading-[58px] tracking-[-0.8px] text-[#707070]",
              children: (0, n.jsx)(v.A, {
                id: "space.introduction.art.articleDate",
                defaultMessage: "September 23, 2024",
              }),
            })),
            (m[5] = i))
          : (i = m[5]),
        m[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, n.jsx)(ee, {
              field: "article-image",
              className: "relative mt-[42px] block h-[350px]",
              children: (0, n.jsx)("span", {
                className: "block h-full overflow-hidden rounded-[12px]",
                children: (0, n.jsx)(K, { src: Z.eJ, kind: "landscape" }),
              }),
            })),
            (m[6] = l))
          : (l = m[6]),
        m[7] !== f
          ? ((o = f.formatMessage({
              id: "space.introduction.art.articleIntroRevision",
              defaultMessage:
                "Over the next couple of decades, we will be able to do things that would have seemed like magic to our grandparents.",
            })),
            (m[7] = f),
            (m[8] = o))
          : (o = m[8]),
        m[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, n.jsx)(v.A, {
              id: "space.introduction.art.articleIntro",
              defaultMessage:
                "In the next couple of decades, we will be able to do things that would have seemed like magic to our grandparents.",
            })),
            (m[9] = s))
          : (s = m[9]),
        m[10] !== o
          ? ((c = (0, n.jsx)(ee, {
              field: "article-intro",
              className: "relative mt-[48px] block min-h-[112px]",
              revision: o,
              children: s,
            })),
            (m[10] = o),
            (m[11] = c))
          : (c = m[11]),
        m[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, n.jsx)("span", {
              className: "mt-[28px] block",
              children: (0, n.jsx)(v.A, {
                id: "space.introduction.art.articleAcceleration",
                defaultMessage:
                  "This phenomenon is not new, but it will be newly accelerated. People have become dramatically more capable over time; we can already accomplish things now that our predecessors would have believed to be impossible.",
              }),
            })),
            (m[12] = d))
          : (d = m[12]),
        m[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, n.jsx)("span", {
              className: "mt-[28px] block",
              children: (0, n.jsx)(v.A, {
                id: "space.introduction.art.articleProgress",
                defaultMessage:
                  "We are more capable not because of genetic change, but because we benefit from the infrastructure of society being way smarter and more capable than any one of us; in an important sense, society itself is a form of advanced intelligence. Our grandparents \u2013 and the generations that came before them \u2013 built and achieved great things. They contributed to the scaffolding of human progress that we all benefit from. AI will give people tools to solve hard problems and help us add new struts to that scaffolding that we could not have figured out on our own. The story of progress will continue, and our children will be able to do things we can\u2019t.",
              }),
            })),
            (m[13] = u))
          : (u = m[13]),
        m[14] !== a || m[15] !== c
          ? ((p = (0, n.jsxs)(n.Fragment, { children: [a, i, l, c, d, u] })), (m[14] = a), (m[15] = c), (m[16] = p))
          : (p = m[16]),
        p
      )
    }
    function er() {
      let e,
        t,
        a,
        i,
        l,
        o,
        s,
        c,
        d,
        u,
        p,
        m,
        f = (0, r.c)(16),
        h = (0, w.A)()
      return (
        f[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(ee, {
              field: "shop-backdrop",
              background: !0,
              className: "absolute [inset:50px_0_0] [background:var(--paper-color,_#bfb8dc)]",
            })),
            (f[0] = e))
          : (e = f[0]),
        f[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, n.jsxs)("span", {
              className: "absolute [inset:0_0_auto] flex h-[50px] items-center gap-[10px] bg-[#f4f2f8] p-[0_22px]",
              children: [
                (0, n.jsx)("i", { className: "h-[17px] w-[17px] rounded-[50%] bg-[#ee6864]" }),
                (0, n.jsx)("i", { className: "h-[17px] w-[17px] rounded-[50%] bg-[#f7cb4e]" }),
                (0, n.jsx)("i", { className: "h-[17px] w-[17px] rounded-[50%] bg-[#62c76a]" }),
              ],
            })),
            (f[1] = t))
          : (t = f[1]),
        f[2] !== h
          ? ((a = h.formatMessage({ id: "space.introduction.art.storeRevision", defaultMessage: "KILN STUDIO" })),
            (f[2] = h),
            (f[3] = a))
          : (a = f[3]),
        f[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, n.jsx)(v.A, { id: "space.introduction.art.store", defaultMessage: "R&D KILN" })), (f[4] = i))
          : (i = f[4]),
        f[5] !== a
          ? ((l = (0, n.jsx)("span", {
              className:
                "flex h-[29px] items-center p-[0_12px] [font-family:Georgia,_serif] text-[20px] tracking-[0.2px]",
              children: (0, n.jsx)(ee, {
                field: "shop-name",
                className: "relative min-h-[25px] whitespace-nowrap",
                revision: a,
                children: i,
              }),
            })),
            (f[5] = a),
            (f[6] = l))
          : (l = f[6]),
        f[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, n.jsx)(K, { src: Z.ZK, kind: "hero" })), (f[7] = o))
          : (o = f[7]),
        f[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, n.jsxs)(ee, {
              field: "product-0",
              className:
                "absolute top-0 left-0 h-[96px] w-[124px] [translate:0px] bg-[#f7f3ea] [font-family:Georgia,_serif] text-[12px] leading-[16px] data-[editing=true]:z-4 data-[editing=true]:shadow-[0_10px_20px_#4e3a1c25]",
              children: [
                (0, n.jsx)(K, { src: Z.eA, kind: "mug" }),
                (0, n.jsx)(v.A, { id: "space.introduction.art.mug", defaultMessage: "Ridge Mug" }),
              ],
            })),
            (f[8] = s))
          : (s = f[8]),
        f[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, n.jsxs)(ee, {
              field: "product-1",
              className:
                "absolute top-0 left-0 h-[96px] w-[124px] [translate:128px] bg-[#f7f3ea] [font-family:Georgia,_serif] text-[12px] leading-[16px] data-[editing=true]:z-4 data-[editing=true]:shadow-[0_10px_20px_#4e3a1c25]",
              children: [
                (0, n.jsx)(K, { src: Z.TZ, kind: "bowl" }),
                (0, n.jsx)(v.A, { id: "space.introduction.art.bowl", defaultMessage: "Stone Bowl" }),
              ],
            })),
            (f[9] = c))
          : (c = f[9]),
        f[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, n.jsxs)("span", {
              className: "absolute top-[223px] left-[13px] h-[96px] w-[380px]",
              children: [
                s,
                c,
                (0, n.jsxs)(ee, {
                  field: "product-2",
                  className:
                    "absolute top-0 left-0 h-[96px] w-[124px] [translate:256px] bg-[#f7f3ea] [font-family:Georgia,_serif] text-[12px] leading-[16px] data-[editing=true]:z-4 data-[editing=true]:shadow-[0_10px_20px_#4e3a1c25]",
                  children: [
                    (0, n.jsx)(K, { src: Z.kM, kind: "pitcher" }),
                    (0, n.jsx)(v.A, { id: "space.introduction.art.pitcher", defaultMessage: "River Pitcher" }),
                  ],
                }),
              ],
            })),
            (f[10] = d))
          : (d = f[10]),
        f[11] !== l
          ? ((u = (0, n.jsxs)("span", {
              className: "absolute top-[76px] left-[140px] h-[331px] w-[406px] bg-[#f7f3ea]",
              children: [l, o, d],
            })),
            (f[11] = l),
            (f[12] = u))
          : (u = f[12]),
        f[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, n.jsx)(et, { pottery: !0 })), (f[13] = p))
          : (p = f[13]),
        f[14] !== u
          ? ((m = (0, n.jsxs)(n.Fragment, { children: [e, t, u, p] })), (f[14] = u), (f[15] = m))
          : (m = f[15]),
        m
      )
    }
    function ei() {
      let e,
        t,
        a,
        i,
        l,
        o,
        s,
        c,
        d,
        u,
        p,
        m,
        f,
        h = (0, r.c)(22),
        x = (0, w.A)()
      return (
        h[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(ee, { field: "blueprint-paper", background: !0, className: "absolute inset-0" })),
            (h[0] = e))
          : (e = h[0]),
        h[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, n.jsx)("span", {
              className: "absolute top-[96px] left-[138px] h-[445px] w-[302px]",
              children: (0, n.jsx)(K, { src: Z.k2, kind: "lamp" }),
            })),
            (h[1] = t))
          : (t = h[1]),
        h[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, n.jsxs)("svg", {
              className: "absolute inset-0 h-[658px] w-[500px] fill-none stroke-[#b6cbe8] [stroke-width:1]",
              viewBox: "0 0 500 658",
              children: [
                (0, n.jsx)("path", { d: "M215 73H412 M94 152V333 M94 365V533" }),
                (0, n.jsx)("path", {
                  className: "stroke-[#a1badb] [stroke-dasharray:3_3]",
                  d: "M215 74V96 M412 74V96 M90 151H138 M95 533H138",
                }),
                (0, n.jsx)("path", {
                  className: "fill-[#b6cbe8] stroke-none",
                  d: "M215 73L223 69V77Z M413 73L405 69V77Z M94 151L98 159H90Z M94 534L98 526H90Z",
                }),
              ],
            })),
            (h[2] = a))
          : (a = h[2]),
        h[3] !== x
          ? ((i = x.formatMessage({ id: "space.introduction.art.lampWidthRevision", defaultMessage: "200 mm" })),
            (h[3] = x),
            (h[4] = i))
          : (i = h[4]),
        h[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, n.jsx)(v.A, { id: "space.introduction.art.lampWidth", defaultMessage: "180 mm" })), (h[5] = l))
          : (l = h[5]),
        h[6] !== i
          ? ((o = (0, n.jsx)(ee, {
              field: "blueprint-width",
              className:
                "absolute top-[53px] left-[285px] h-[19px] w-[65px] text-center text-[14px] leading-[16.1px] font-normal whitespace-nowrap",
              revision: i,
              children: l,
            })),
            (h[6] = i),
            (h[7] = o))
          : (o = h[7]),
        h[8] !== x
          ? ((s = x.formatMessage({ id: "space.introduction.art.lampHeightRevision", defaultMessage: "440 mm" })),
            (h[8] = x),
            (h[9] = s))
          : (s = h[9]),
        h[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, n.jsx)(v.A, { id: "space.introduction.art.lampHeight", defaultMessage: "420 mm" })), (h[10] = c))
          : (c = h[10]),
        h[11] !== s
          ? ((d = (0, n.jsx)(ee, {
              field: "blueprint-height",
              className:
                "absolute top-[341px] left-[61px] h-[20px] w-[58px] text-center text-[14px] leading-[16.1px] font-normal whitespace-nowrap",
              revision: s,
              children: c,
            })),
            (h[11] = s),
            (h[12] = d))
          : (d = h[12]),
        h[13] !== x
          ? ((u = x.formatMessage({ id: "space.introduction.art.lampTitleRevision", defaultMessage: "TASK LAMP" })),
            (h[13] = x),
            (h[14] = u))
          : (u = h[14]),
        h[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, n.jsx)(v.A, { id: "space.introduction.art.lampTitle", defaultMessage: "DESK LAMP" })),
            (h[15] = p))
          : (p = h[15]),
        h[16] !== u
          ? ((m = (0, n.jsx)(ee, {
              field: "blueprint-name",
              className:
                "absolute top-[615px] left-[27px] h-[20px] w-[160px] text-[12px] leading-[13.8px] font-normal tracking-[3px] whitespace-nowrap",
              revision: u,
              children: p,
            })),
            (h[16] = u),
            (h[17] = m))
          : (m = h[17]),
        h[18] !== m || h[19] !== o || h[20] !== d
          ? ((f = (0, n.jsxs)(n.Fragment, { children: [e, t, a, o, d, m] })),
            (h[18] = m),
            (h[19] = o),
            (h[20] = d),
            (h[21] = f))
          : (f = h[21]),
        f
      )
    }
    function el() {
      let e,
        t = (0, r.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)("i", {
              "data-artwork-caret": !0,
              className:
                "mr-[calc(-1*var(--selection-stroke))] hidden h-[1em] w-0 align-[-0.1em] [border-left:calc(var(--selection-stroke)*1.5)_solid_var(--editor)] group-data-[typing=true]/artwork-field:inline-block",
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    let eo = [
        { transform: "translate(0, 0) rotate(-1deg)" },
        { transform: "translate(5px, -15px) rotate(1.2deg)" },
        { transform: "translate(0, 0) rotate(-1deg)" },
      ],
      es = { pitch: 0, resume: -4e3, pottery: -8e3, blueprint: -6e3 }
    function ec(e) {
      let t,
        a,
        i,
        o,
        s,
        c,
        d,
        u,
        p,
        m,
        f,
        h,
        x,
        g,
        b,
        w,
        v,
        C,
        N,
        S,
        j,
        M,
        A = (0, r.c)(81),
        { kind: I, label: E, helpId: L, moving: P, warping: z } = e,
        O = (0, k.dz)(),
        T = (0, X.d)(0),
        R = (0, X.d)(0),
        B = (0, X.d)(0),
        [D, U] = (0, l.useState)(!1)
      A[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = []), (A[0] = t)) : (t = A[0])
      let V = (0, l.useRef)(t),
        q = (0, l.useRef)(null)
      ;(A[1] !== P
        ? ((a = () => {
            for (let e of V.current) P && "paused" === e.state ? e.play() : P || "running" !== e.state || e.pause()
          }),
          (i = [P]),
          (A[1] = P),
          (A[2] = a),
          (A[3] = i))
        : ((a = A[2]), (i = A[3])),
        (0, l.useEffect)(a, i),
        A[4] !== B || A[5] !== T || A[6] !== R
          ? ((o = () => () => {
              ;(T.stop(), R.stop(), B.stop())
            }),
            (s = [T, R, B]),
            (A[4] = B),
            (A[5] = T),
            (A[6] = R),
            (A[7] = o),
            (A[8] = s))
          : ((o = A[7]), (s = A[8])),
        (0, l.useEffect)(o, s),
        A[9] !== P || A[10] !== B || A[11] !== T || A[12] !== R
          ? ((c = function (e, t) {
              let a = void 0 === e ? 0 : e,
                n = void 0 === t ? 0 : t
              if (((V.current = []), !P)) {
                ;(T.set(0), R.set(0), B.set(0))
                return
              }
              let r = { type: "spring", stiffness: 6.76, damping: 3.432, restDelta: 0.4, restSpeed: 2 },
                i = Math.hypot(a, n),
                l = i > 1200 ? 1200 / i : 1
              V.current = [
                (0, H.i)(T, 0, { ...r, velocity: a * l }),
                (0, H.i)(R, 0, { ...r, velocity: n * l }),
                (0, H.i)(B, 0, r),
              ]
            }),
            (A[9] = P),
            (A[10] = B),
            (A[11] = T),
            (A[12] = R),
            (A[13] = c))
          : (c = A[13]))
      let F = c,
        G =
          "pitch" === I &&
          "[--cursor-color:#fff] [--left:calc(50%_-_min(38.455cqw,_553.752px))] [--top:calc(50%_-_min(37.928cqh,_341.352px))] [--width:11.5814%] [--max-width:166.772px] [--aspect:754_/_447] [--rotation:-3deg] [--out-x:-45cqw] [--out-y:-40cqh] [@container_space-introduction_(width>540px)_and_(max-width:760px)]:[--width:23%] [@container_space-introduction_(width>540px)_and_(max-width:760px)_and_(height>500px)]:[--left:10%] [@container_space-introduction_(width>540px)_and_(max-width:760px)]:[--top:14%] [@container_space-introduction_(max-width:540px)]:[--width:30%] [@container_space-introduction_(max-width:540px)_and_(height>500px)]:[--left:9%] [@container_space-introduction_(max-width:540px)]:[--top:15%] [@container_space-introduction_(max-height:500px)]:[--left:calc(50%-min(46cqw,662.4px))]",
        Y =
          "resume" === I &&
          "[--cursor-color:#e8b5fb] [--left:calc(50%_+_min(28.136cqw,_405.158px))] [--top:calc(50%_-_min(35.326cqh,_317.934px))] [--width:7.4373%] [--max-width:107.097px] [--aspect:1200_/_1594] [--rotation:4deg] [--out-x:45cqw] [--out-y:-40cqh] [@container_space-introduction_(width>540px)_and_(max-width:760px)]:[--width:15%] [@container_space-introduction_(width>540px)_and_(max-width:760px)_and_(height>500px)]:[--left:72%] [@container_space-introduction_(width>540px)_and_(max-width:760px)]:[--top:11%] [@container_space-introduction_(max-width:540px)]:[--width:21%] [@container_space-introduction_(max-width:540px)_and_(height>500px)]:[--left:69%] [@container_space-introduction_(max-width:540px)]:[--top:12%] [@container_space-introduction_(max-height:500px)]:[--left:calc(50%+min(34cqw,489.6px))]",
        W =
          "pottery" === I &&
          "[--cursor-color:#00e5b3] [--left:calc(50%_-_min(34.037cqw,_490.133px))] [--top:calc(50%_+_min(18.176cqh,_163.584px))] [--width:10.5546%] [--max-width:151.986px] [--aspect:171.598_/_108.067] [--rotation:4deg] [--out-x:-45cqw] [--out-y:40cqh] [@container_space-introduction_(width>540px)_and_(max-width:760px)]:[--width:22%] [@container_space-introduction_(width>540px)_and_(max-width:760px)_and_(height>500px)]:[--left:13%] [@container_space-introduction_(width>540px)_and_(max-width:760px)]:[--top:70%] [@container_space-introduction_(max-width:540px)]:[--width:28%] [@container_space-introduction_(max-width:540px)_and_(height>500px)]:[--left:12%] [@container_space-introduction_(max-width:540px)]:[--top:73%] [@container_space-introduction_(max-height:500px)]:[--left:calc(50%-min(46cqw,662.4px))]",
        Z =
          "blueprint" === I &&
          "[--cursor-color:#ffcc53] [--left:calc(50%_+_min(28.2595cqw,_406.937px))] [--top:calc(50%_+_min(13.4228cqh,_120.805px))] [--width:7.7065%] [--aspect:500_/_658] [--rotation:12deg] [--out-x:45cqw] [--out-y:40cqh] [--max-width:110.974px] [@container_space-introduction_(width>540px)_and_(max-width:760px)]:[--width:16%] [@container_space-introduction_(width>540px)_and_(max-width:760px)_and_(height>500px)]:[--left:70%] [@container_space-introduction_(width>540px)_and_(max-width:760px)]:[--top:69%] [@container_space-introduction_(max-width:540px)]:[--width:22%] [@container_space-introduction_(max-width:540px)_and_(height>500px)]:[--left:66%] [@container_space-introduction_(max-width:540px)]:[--top:70%] [@container_space-introduction_(max-height:500px)]:[--left:calc(50%+min(34cqw,489.6px))]",
        K = D && "z-6",
        J = z && "opacity-0 [transform:translate(var(--out-x),var(--out-y))_rotate(calc(var(--rotation)*3))_scale(1.6)]"
      ;(A[14] !== Z || A[15] !== K || A[16] !== J || A[17] !== G || A[18] !== Y || A[19] !== W
        ? ((d = (0, _.A)(
            "absolute w-[var(--width)] [max-width:var(--max-width)] left-[var(--left)] top-[var(--top)] [aspect-ratio:var(--aspect)] [transition:transform_1.1s_cubic-bezier(0.55,_0.02,_0.95,_0.7),_opacity_0.55s_0.15s] [@container_space-introduction_(max-height:500px)]:max-w-[min(12%,var(--max-width))]",
            G,
            Y,
            W,
            Z,
            K,
            J,
          )),
          (A[14] = Z),
          (A[15] = K),
          (A[16] = J),
          (A[17] = G),
          (A[18] = Y),
          (A[19] = W),
          (A[20] = d))
        : (d = A[20]),
        A[21] !== B || A[22] !== T || A[23] !== R
          ? ((u = { x: T, y: R, rotate: B }), (A[21] = B), (A[22] = T), (A[23] = R), (A[24] = u))
          : (u = A[24]))
      let ee = es[I],
        et = P && !D
      ;(A[25] !== B || A[26] !== T || A[27] !== R
        ? ((p = (e) => {
            e.isPrimary &&
              0 === e.button &&
              null == q.current &&
              (e.preventDefault(),
              e.stopPropagation(),
              e.currentTarget.focus({ preventScroll: !0 }),
              T.stop(),
              R.stop(),
              B.stop(),
              (V.current = []),
              e.currentTarget.setPointerCapture(e.pointerId),
              (q.current = {
                pointerId: e.pointerId,
                startX: e.clientX,
                startY: e.clientY,
                originX: T.get(),
                originY: R.get(),
                samples: [{ x: e.clientX, y: e.clientY, time: e.timeStamp }],
              }),
              U(!0))
          }),
          (A[25] = B),
          (A[26] = T),
          (A[27] = R),
          (A[28] = p))
        : (p = A[28]),
        A[29] !== P || A[30] !== B || A[31] !== O || A[32] !== T || A[33] !== R
          ? ((m = (e) => {
              let t = q.current
              if (null != t && t.pointerId === e.pointerId) {
                for (
                  e.preventDefault(),
                    e.stopPropagation(),
                    t.samples.push({ x: e.clientX, y: e.clientY, time: e.timeStamp });
                  t.samples.length > 2 && t.samples[1].time < e.timeStamp - 80;
                )
                  t.samples.shift()
                if ((T.set(t.originX + (e.clientX - t.startX) / O), R.set(t.originY + (e.clientY - t.startY) / O), P)) {
                  let a = t.samples[0],
                    n = Math.max(
                      -10,
                      Math.min(10, 0.008 * (((e.clientX - a.x) / O / Math.max(16, e.timeStamp - a.time)) * 1e3)),
                    )
                  B.set(B.get() + (n - B.get()) * 0.25)
                }
              }
            }),
            (A[29] = P),
            (A[30] = B),
            (A[31] = O),
            (A[32] = T),
            (A[33] = R),
            (A[34] = m))
          : (m = A[34]),
        A[35] !== P || A[36] !== F || A[37] !== O
          ? ((f = (e) => {
              let t = q.current
              if (null != t && t.pointerId === e.pointerId)
                if (((q.current = null), U(!1), e.currentTarget.releasePointerCapture(e.pointerId), P)) {
                  let a = t.samples[0],
                    n = t.samples[t.samples.length - 1],
                    r = Math.max(16, n.time - a.time) / 1e3,
                    i = Math.exp(-Math.max(0, e.timeStamp - n.time - 35) / 50)
                  F(((n.x - a.x) / O / r) * i, ((n.y - a.y) / O / r) * i)
                } else F()
            }),
            (A[35] = P),
            (A[36] = F),
            (A[37] = O),
            (A[38] = f))
          : (f = A[38]),
        A[39] !== F
          ? ((h = () => {
              null != q.current && ((q.current = null), U(!1), F())
            }),
            (A[39] = F),
            (A[40] = h))
          : (h = A[40]),
        A[41] !== P || A[42] !== F || A[43] !== T || A[44] !== R
          ? ((x = (e) => {
              0 === e.detail && (P ? F(580, -500) : (T.set(24), R.set(-24)))
            }),
            (A[41] = P),
            (A[42] = F),
            (A[43] = T),
            (A[44] = R),
            (A[45] = x))
          : (x = A[45]),
        A[46] !== P || A[47] !== F || A[48] !== B || A[49] !== T || A[50] !== R
          ? ((g = (e) => {
              let t = { ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -24], ArrowDown: [0, 24] }
              if ("Home" === e.key)
                (e.preventDefault(), T.stop(), R.stop(), B.stop(), (V.current = []), T.set(0), R.set(0), B.set(0))
              else if (null != t[e.key]) {
                e.preventDefault()
                let [a, n] = t[e.key]
                P ? F(12 * a, 12 * n) : (T.set(a), R.set(n))
              }
            }),
            (A[46] = P),
            (A[47] = F),
            (A[48] = B),
            (A[49] = T),
            (A[50] = R),
            (A[51] = g))
          : (g = A[51]))
      let ea = P && !D && !z
      return (
        A[52] !== I || A[53] !== ea
          ? ((b = (0, n.jsx)("span", {
              className: "relative block size-full overflow-hidden rounded-[inherit] bg-[#fdfdfb]",
              children: (0, n.jsx)(Q, { kind: I, moving: ea }),
            })),
            (A[52] = I),
            (A[53] = ea),
            (A[54] = b))
          : (b = A[54]),
        A[55] !== L ||
        A[56] !== E ||
        A[57] !== p ||
        A[58] !== m ||
        A[59] !== f ||
        A[60] !== h ||
        A[61] !== x ||
        A[62] !== g ||
        A[63] !== b ||
        A[64] !== z
          ? ((w = (0, n.jsx)("button", {
              className:
                "[pointer-events:auto] block size-full [cursor:inherit] [touch-action:none] rounded-[4.5px] p-[0] [outline:none] [background:transparent] [border:0]",
              type: "button",
              "aria-label": E,
              "aria-describedby": L,
              disabled: z,
              onPointerDown: p,
              onPointerMove: m,
              onPointerUp: f,
              onLostPointerCapture: h,
              onClick: x,
              onKeyDown: g,
              children: b,
            })),
            (A[55] = L),
            (A[56] = E),
            (A[57] = p),
            (A[58] = m),
            (A[59] = f),
            (A[60] = h),
            (A[61] = x),
            (A[62] = g),
            (A[63] = b),
            (A[64] = z),
            (A[65] = w))
          : (w = A[65]),
        A[66] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, n.jsx)("span", {
              className: "absolute top-0 left-0 size-0",
              "data-corner-probe": "top-left",
              "aria-hidden": !0,
            })),
            (C = (0, n.jsx)("span", {
              className: "absolute top-0 left-full size-0",
              "data-corner-probe": "top-right",
              "aria-hidden": !0,
            })),
            (N = (0, n.jsx)("span", {
              className: "absolute top-full left-0 size-0",
              "data-corner-probe": "bottom-left",
              "aria-hidden": !0,
            })),
            (A[66] = v),
            (A[67] = C),
            (A[68] = N))
          : ((v = A[66]), (C = A[67]), (N = A[68])),
        A[69] !== ee || A[70] !== et || A[71] !== w
          ? ((S = (0, n.jsxs)($.w, {
              keyframes: eo,
              duration: 13e3,
              delay: ee,
              playing: et,
              className:
                "relative block size-full scale-[1.5] [rotate:var(--rotation)] [@container_space-introduction_(max-width:760px)]:scale-[1.25]",
              "data-drift": !0,
              children: [w, v, C, N],
            })),
            (A[69] = ee),
            (A[70] = et),
            (A[71] = w),
            (A[72] = S))
          : (S = A[72]),
        A[73] !== u || A[74] !== S
          ? ((j = (0, n.jsx)(y.P.div, { className: "block size-full", "data-drag-offset": !0, style: u, children: S })),
            (A[73] = u),
            (A[74] = S),
            (A[75] = j))
          : (j = A[75]),
        A[76] !== D || A[77] !== I || A[78] !== d || A[79] !== j
          ? ((M = (0, n.jsx)("div", {
              className: d,
              "data-work-sample": !0,
              "data-kind": I,
              "data-dragging": D,
              children: j,
            })),
            (A[76] = D),
            (A[77] = I),
            (A[78] = d),
            (A[79] = j),
            (A[80] = M))
          : (M = A[80]),
        M
      )
    }
    function ed(e) {
      let t,
        a,
        o,
        s,
        c,
        d,
        u,
        p,
        f,
        h,
        x,
        g,
        L,
        P,
        T,
        R,
        B,
        D,
        U,
        q,
        G,
        W,
        X,
        H,
        $,
        Z,
        K,
        J,
        Q,
        ee,
        et,
        ea,
        en,
        er,
        ei,
        el,
        eo,
        es,
        ed,
        ef,
        eh,
        ex,
        eg,
        eb,
        e_,
        ey,
        ew,
        ev,
        eC,
        eN,
        ek,
        eS = (0, r.c)(136),
        { onDismiss: ej, onShown: eM, onContinue: eA, initialStarDetail: eI } = e,
        eE = (0, w.A)(),
        eL = (0, l.useContext)(C.Hi),
        eP = (0, l.useContext)(C.Kf),
        ez = (0, i.Ul)(m.Vy)
      eS[0] !== eE.locale ? ((t = (0, A.b)(eE.locale)), (eS[0] = eE.locale), (eS[1] = t)) : (t = eS[1])
      let eO = t,
        eT = (0, i.Ul)(E.Jy) ?? 0,
        eR = (0, k.dz)(),
        [eB, eD] = (0, l.useState)(),
        eU = "ltr" === eO ? eB?.left : eB?.right,
        eV = ez && "number" == typeof eU && eU > 0,
        eq = (0, M.I)(),
        [eF, eG] = (0, l.useState)(eq),
        [eY, eW] = (0, l.useState)(null),
        eX = null != eY,
        eH = "warp" === eY,
        e$ = (0, l.useRef)(null),
        eZ = (0, l.useRef)(null),
        eK = (0, l.useRef)(!1),
        eJ = (0, l.useRef)(null),
        eQ = (0, l.useId)()
      eS[2] !== eM
        ? ((a = () => {
            null != eZ.current && em() && !eK.current && ((eK.current = !0), eM?.())
          }),
          (eS[2] = eM),
          (eS[3] = a))
        : (a = eS[3])
      let e0 = a
      eS[4] !== e0
        ? ((o = (e) => {
            var t
            return (
              (t = () => {
                ;(e(), e0())
              }),
              document.addEventListener("visibilitychange", t),
              () => document.removeEventListener("visibilitychange", t)
            )
          }),
          (eS[4] = e0),
          (eS[5] = o))
        : (o = eS[5])
      let e1 = o,
        e2 = (0, l.useSyncExternalStore)(e1, em, ep),
        e4 = !eq && e2
      ;(eS[6] !== eV || eS[7] !== ez || eS[8] !== eL || eS[9] !== eP
        ? ((s = () => {
            let e = eP.current
            if (null == e || null == eL) return
            let t = eV ? "#app-shell-sidebar" : "[data-app-navigation-rail]",
              a = ez ? `${t}, [data-app-shell-sidebar-trigger], [data-app-shell-sidebar-history]` : t
            return (0, b.KI)(Array.from(e.querySelectorAll(a)), e)
          }),
          (c = [eV, ez, eP, eL]),
          (eS[6] = eV),
          (eS[7] = ez),
          (eS[8] = eL),
          (eS[9] = eP),
          (eS[10] = s),
          (eS[11] = c))
        : ((s = eS[10]), (c = eS[11])),
        (0, l.useLayoutEffect)(s, c),
        eS[12] !== eF || eS[13] !== eX || eS[14] !== eL
          ? ((d = () => {
              if (null == eL || !eF || eX) return
              let e = eL.style.contentVisibility
              return (
                eL.style.setProperty("content-visibility", "hidden"),
                () => {
                  eL.style.setProperty("content-visibility", e)
                }
              )
            }),
            (u = [eL, eF, eX]),
            (eS[12] = eF),
            (eS[13] = eX),
            (eS[14] = eL),
            (eS[15] = d),
            (eS[16] = u))
          : ((d = eS[15]), (u = eS[16])),
        (0, l.useLayoutEffect)(d, u),
        eS[17] !== eO || eS[18] !== ez || eS[19] !== eL || eS[20] !== eT || eS[21] !== eR
          ? ((p = () => {
              if (null == eL) return
              let e = () => {
                  let e = eL.getBoundingClientRect(),
                    t = Math.max(0, e.left / eR),
                    a = Math.max(0, (window.innerWidth - e.right) / eR),
                    n = ez && "ltr" === eO ? t : Math.min(t, eT),
                    r = ez && "rtl" === eO ? a : Math.min(a, eT),
                    i = e.top / eR,
                    l = e.height / eR,
                    o = n > 0 || r > 0 || i > 0 || e.bottom < window.innerHeight,
                    s = 0,
                    c = 0
                  if (ez) ((s = (0, N.a_)(eL, e).radii.join(" ")), (c = void 0))
                  else if (o) {
                    let e = getComputedStyle(eL)
                    ;((s = "var(--app-shell-window-radius, var(--radius-xl-base))"),
                      (c =
                        "none" === e.clipPath
                          ? e.borderEndEndRadius
                          : e.getPropertyValue("--app-shell-main-surface-clip-end-radius")))
                  }
                  eD((e) =>
                    e?.left === n &&
                    e.right === r &&
                    e.top === i &&
                    e.height === l &&
                    e.borderRadius === s &&
                    e.borderEndEndRadius === c
                      ? e
                      : {
                          left: n,
                          right: r,
                          top: i,
                          height: l,
                          width: "auto",
                          borderRadius: s,
                          ...(null != c && { borderEndEndRadius: c }),
                        },
                  )
                },
                t = new ResizeObserver(e)
              return (
                t.observe(eL),
                window.addEventListener("resize", e),
                e(),
                () => {
                  ;(t.disconnect(), window.removeEventListener("resize", e))
                }
              )
            }),
            (f = [eO, ez, eL, eT, eR]),
            (eS[17] = eO),
            (eS[18] = ez),
            (eS[19] = eL),
            (eS[20] = eT),
            (eS[21] = eR),
            (eS[22] = p),
            (eS[23] = f))
          : ((p = eS[22]), (f = eS[23])),
        (0, l.useLayoutEffect)(p, f),
        eS[24] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = () => {
              let e = eJ.current?.parentElement,
                t = () => {
                  null != e && z(e)
                },
                a = () => {
                  null != eJ.current && O(eJ.current)
                },
                n = new ResizeObserver(t)
              return (
                null != e && n.observe(e),
                window.addEventListener("blur", a),
                window.addEventListener("resize", t),
                document.addEventListener("visibilitychange", a),
                () => {
                  ;(n.disconnect(),
                    window.removeEventListener("blur", a),
                    window.removeEventListener("resize", t),
                    document.removeEventListener("visibilitychange", a))
                }
              )
            }),
            (x = []),
            (eS[24] = h),
            (eS[25] = x))
          : ((h = eS[24]), (x = eS[25])),
        (0, l.useEffect)(h, x))
      let e3 = !eX && "bg-black"
      ;(eS[26] !== e3
        ? ((g = (0, _.A)("inset-0 h-full w-full [clip-path:border-box]", e3)), (eS[26] = e3), (eS[27] = g))
        : (g = eS[27]),
        eS[28] !== eX || eS[29] !== ej
          ? ((L = (e) => {
              e || ej(eX ? "continue" : "dismiss")
            }),
            (eS[28] = eX),
            (eS[29] = ej),
            (eS[30] = L))
          : (L = eS[30]),
        eS[31] !== e0
          ? ((P = (e) => {
              ;((e$.current = document.activeElement instanceof HTMLElement ? document.activeElement : null),
                e.preventDefault(),
                eZ.current?.focus(),
                e0())
            }),
            (eS[31] = e0),
            (eS[32] = P))
          : (P = eS[32]),
        eS[33] === Symbol.for("react.memo_cache_sentinel")
          ? ((T = (e) => {
              ;(e.preventDefault(), document.activeElement === document.body && e$.current?.focus())
            }),
            (eS[33] = T))
          : (T = eS[33]),
        eS[34] !== eB || eS[35] !== P
          ? ((R = { style: eB, onInteractOutside: eu, onOpenAutoFocus: P, onCloseAutoFocus: T }),
            (eS[34] = eB),
            (eS[35] = P),
            (eS[36] = R))
          : (R = eS[36]),
        eS[37] === Symbol.for("react.memo_cache_sentinel")
          ? ((B = (0, _.A)(
              "select-none",
              "relative w-full h-full overflow-hidden [isolation:isolate] [--cursor-interaction:default] [cursor:default] bg-[#000] text-[#fefefd] [container:space-introduction_/size]",
            )),
            (eS[37] = B))
          : (B = eS[37]),
        eS[38] !== eX
          ? ((D = (e) => {
              let t = eJ.current
              if (null != t) {
                if (eX || "touch" === e.pointerType) return void O(t)
                ;((t.dataset.pointerClientX = String(e.clientX)),
                  (t.dataset.pointerClientY = String(e.clientY)),
                  z(e.currentTarget))
              }
            }),
            (eS[38] = eX),
            (eS[39] = D))
          : (D = eS[39]),
        eS[40] === Symbol.for("react.memo_cache_sentinel")
          ? ((U = (e) => {
              "touch" === e.pointerType && null != eJ.current && O(eJ.current)
            }),
            (q = () => {
              null != eJ.current && O(eJ.current)
            }),
            (G = () => {
              null != eJ.current && O(eJ.current)
            }),
            (eS[40] = U),
            (eS[41] = q),
            (eS[42] = G))
          : ((U = eS[40]), (q = eS[41]), (G = eS[42])),
        eS[43] !== eq ? ((W = !eq && { opacity: 0 }), (eS[43] = eq), (eS[44] = W)) : (W = eS[44]))
      let e5 = +!eX
      eS[45] !== e5 ? ((X = { opacity: e5 }), (eS[45] = e5), (eS[46] = X)) : (X = eS[46])
      let e6 = "fade" === eY ? 0.3 : 0.7,
        e7 = 1.65 * !!eH
      ;(eS[47] !== e6 || eS[48] !== e7
        ? ((H = { duration: e6, delay: e7 }), (eS[47] = e6), (eS[48] = e7), (eS[49] = H))
        : (H = eS[49]),
        eS[50] !== eX || eS[51] !== ej
          ? (($ = () => {
              eX ? ej("continue") : eG(!0)
            }),
            (eS[50] = eX),
            (eS[51] = ej),
            (eS[52] = $))
          : ($ = eS[52]),
        eS[53] !== eI || eS[54] !== e4 || eS[55] !== eH
          ? ((Z = (0, n.jsx)(Y, { moving: e4, warping: eH, initialDetail: eI })),
            (eS[53] = eI),
            (eS[54] = e4),
            (eS[55] = eH),
            (eS[56] = Z))
          : (Z = eS[56]),
        eS[57] === Symbol.for("react.memo_cache_sentinel")
          ? ((K = (0, n.jsx)("div", {
              className:
                "pointer-events-none absolute inset-0 size-full [background:radial-gradient(ellipse_at_center,_transparent_36%,_#0002_100%)]",
              "aria-hidden": !0,
            })),
            (eS[57] = K))
          : (K = eS[57]))
      let e8 = eH
        ? "opacity-0 blur-[7px] [transform:translate(-50%,-50%)_scale(0.94)]"
        : "[transform:translate(-50%,-50%)]"
      ;(eS[58] !== e8
        ? ((J = (0, _.A)(
            "absolute left-[50%] top-[50%] z-[3] w-[min(840px,_90%)] text-center pointer-events-none [transition:opacity_0.4s_ease-in,_filter_0.4s_ease-in,_transform_0.4s_ease-in] [@container_space-introduction_(max-height:500px)]:w-[min(360px,64%)]",
            e8,
          )),
          (eS[58] = e8),
          (eS[59] = J))
        : (J = eS[59]),
        eS[60] === Symbol.for("react.memo_cache_sentinel")
          ? ((Q = (0, n.jsx)(j.L3, {
              className:
                "[margin:0_0_6px] text-[44px] leading-[52px] [font-weight:var(--font-text-md-weight)] tracking-[var(--font-heading-2xl-tracking)]",
              children: (0, n.jsx)(v.A, {
                id: "space.introduction.brandedTitle",
                defaultMessage: "Welcome to {productName}",
                values: { productName: I.Fm },
              }),
            })),
            (eS[60] = Q))
          : (Q = eS[60]),
        eS[61] === Symbol.for("react.memo_cache_sentinel")
          ? ((ee = (0, n.jsx)(j.rr, {
              className:
                "[margin:0_auto] [max-width:530px] leading-[var(--font-text-md-line-height)] [font-weight:var(--font-text-md-weight)] tracking-[var(--font-text-md-tracking)] [text-wrap:balance] text-[var(--font-text-md-size)] [@container_space-introduction_(max-width:760px)]:px-3",
              children: (0, n.jsx)(v.A, {
                id: "space.introduction.description",
                defaultMessage:
                  "Collaborate with your team and ChatGPT on documents, presentations, and files all in one place",
              }),
            })),
            (eS[61] = ee))
          : (ee = eS[61]),
        eS[62] !== e4 || eS[63] !== eA
          ? ((et = () => {
              ;(null != eJ.current && O(eJ.current), eA?.(), eW(e4 ? "warp" : "fade"))
            }),
            (eS[62] = e4),
            (eS[63] = eA),
            (eS[64] = et))
          : (et = eS[64]),
        eS[65] === Symbol.for("react.memo_cache_sentinel")
          ? ((ea = (0, n.jsx)(v.A, { id: "space.introduction.continue", defaultMessage: "Continue to Space" })),
            (eS[65] = ea))
          : (ea = eS[65]),
        eS[66] !== eX || eS[67] !== et
          ? ((en = (0, n.jsx)("div", {
              className:
                "[pointer-events:auto] mt-[36px] [display:inline-flex] hover:[transform:scale(1.05)] [@container_space-introduction_(max-height:500px)]:mt-5 [@container_space-introduction_(max-width:540px)_and_(height>500px)]:mt-7",
              children: (0, n.jsx)(S.$, {
                ref: eZ,
                color: "mediaSolid",
                size: "large",
                disabled: eX,
                onClick: et,
                children: ea,
              }),
            })),
            (eS[66] = eX),
            (eS[67] = et),
            (eS[68] = en))
          : (en = eS[68]),
        eS[69] !== J || eS[70] !== en
          ? ((er = (0, n.jsxs)("div", { className: J, children: [Q, ee, en] })),
            (eS[69] = J),
            (eS[70] = en),
            (eS[71] = er))
          : (er = eS[71]),
        eS[72] === Symbol.for("react.memo_cache_sentinel")
          ? ((ei = (0, n.jsx)(v.A, {
              id: "space.introduction.dragHelp",
              defaultMessage:
                "Drag and release to move this sample. Use arrow keys to nudge, Enter to toss, or Home to return",
            })),
            (eS[72] = ei))
          : (ei = eS[72]),
        eS[73] !== eQ
          ? ((el = (0, n.jsx)("p", { id: eQ, className: "sr-only", children: ei })), (eS[73] = eQ), (eS[74] = el))
          : (el = eS[74]),
        eS[75] !== eE
          ? ((eo = eE.formatMessage({ id: "space.introduction.dragPitch", defaultMessage: "Drag Field Notes" })),
            (eS[75] = eE),
            (eS[76] = eo))
          : (eo = eS[76]),
        eS[77] !== eQ || eS[78] !== e4 || eS[79] !== eo || eS[80] !== eH
          ? ((es = (0, n.jsx)(ec, { kind: "pitch", label: eo, helpId: eQ, moving: e4, warping: eH })),
            (eS[77] = eQ),
            (eS[78] = e4),
            (eS[79] = eo),
            (eS[80] = eH),
            (eS[81] = es))
          : (es = eS[81]),
        eS[82] !== eE
          ? ((ed = eE.formatMessage({ id: "space.introduction.dragArticle", defaultMessage: "Drag article" })),
            (eS[82] = eE),
            (eS[83] = ed))
          : (ed = eS[83]),
        eS[84] !== eQ || eS[85] !== e4 || eS[86] !== ed || eS[87] !== eH
          ? ((ef = (0, n.jsx)(ec, { kind: "resume", label: ed, helpId: eQ, moving: e4, warping: eH })),
            (eS[84] = eQ),
            (eS[85] = e4),
            (eS[86] = ed),
            (eS[87] = eH),
            (eS[88] = ef))
          : (ef = eS[88]),
        eS[89] !== eE
          ? ((eh = eE.formatMessage({ id: "space.introduction.dragPottery", defaultMessage: "Drag pottery website" })),
            (eS[89] = eE),
            (eS[90] = eh))
          : (eh = eS[90]),
        eS[91] !== eQ || eS[92] !== e4 || eS[93] !== eh || eS[94] !== eH
          ? ((ex = (0, n.jsx)(ec, { kind: "pottery", label: eh, helpId: eQ, moving: e4, warping: eH })),
            (eS[91] = eQ),
            (eS[92] = e4),
            (eS[93] = eh),
            (eS[94] = eH),
            (eS[95] = ex))
          : (ex = eS[95]),
        eS[96] !== eE
          ? ((eg = eE.formatMessage({
              id: "space.introduction.dragBlueprint",
              defaultMessage: "Drag desk lamp blueprint",
            })),
            (eS[96] = eE),
            (eS[97] = eg))
          : (eg = eS[97]),
        eS[98] !== eQ || eS[99] !== e4 || eS[100] !== eg || eS[101] !== eH
          ? ((eb = (0, n.jsx)(ec, { kind: "blueprint", label: eg, helpId: eQ, moving: e4, warping: eH })),
            (eS[98] = eQ),
            (eS[99] = e4),
            (eS[100] = eg),
            (eS[101] = eH),
            (eS[102] = eb))
          : (eb = eS[102]),
        eS[103] !== es || eS[104] !== ef || eS[105] !== ex || eS[106] !== eb
          ? ((e_ = (0, n.jsxs)("div", {
              className:
                "pointer-events-none absolute inset-0 z-4 size-full [@container_space-introduction_(max-width:540px)_or_(max-height:460px)]:invisible [@container_space-introduction_(max-width:540px)_or_(max-height:460px)]:opacity-0",
              "data-work-samples": !0,
              children: [es, ef, ex, eb],
            })),
            (eS[103] = es),
            (eS[104] = ef),
            (eS[105] = ex),
            (eS[106] = eb),
            (eS[107] = e_))
          : (e_ = eS[107]))
      let e9 = e4 && !eX
      eS[108] !== eq || eS[109] !== e9 || eS[110] !== eH
        ? ((ey = (0, n.jsx)(V, { moving: e9, reduceMotion: eq, warping: eH })),
          (eS[108] = eq),
          (eS[109] = e9),
          (eS[110] = eH),
          (eS[111] = ey))
        : (ey = eS[111])
      let te = eH && "opacity-0"
      return (
        eS[112] !== te
          ? ((ew = (0, _.A)("absolute left-0 top-0 z-[8] [--cursor-color:var(--white)] pointer-events-none", te)),
            (eS[112] = te),
            (eS[113] = ew))
          : (ew = eS[113]),
        eS[114] === Symbol.for("react.memo_cache_sentinel")
          ? ((ev = (0, n.jsx)(F, {
              darkText: !0,
              raised: !0,
              children: (0, n.jsx)(v.A, { id: "space.introduction.you", defaultMessage: "You" }),
            })),
            (eS[114] = ev))
          : (ev = eS[114]),
        eS[115] !== ew
          ? ((eC = (0, n.jsx)("span", {
              ref: eJ,
              className: ew,
              "data-pointer-badge": !0,
              hidden: !0,
              "aria-hidden": !0,
              children: ev,
            })),
            (eS[115] = ew),
            (eS[116] = eC))
          : (eC = eS[116]),
        eS[117] !== e4 ||
        eS[118] !== D ||
        eS[119] !== W ||
        eS[120] !== X ||
        eS[121] !== H ||
        eS[122] !== $ ||
        eS[123] !== Z ||
        eS[124] !== er ||
        eS[125] !== el ||
        eS[126] !== e_ ||
        eS[127] !== ey ||
        eS[128] !== eC ||
        eS[129] !== eH
          ? ((eN = (0, n.jsxs)(y.P.div, {
              className: B,
              "data-motion": e4,
              "data-warping": eH,
              onPointerMoveCapture: D,
              onPointerDownCapture: U,
              onPointerCancelCapture: q,
              onPointerLeave: G,
              initial: W,
              animate: X,
              transition: H,
              onAnimationComplete: $,
              children: [Z, K, er, el, e_, ey, eC],
            })),
            (eS[117] = e4),
            (eS[118] = D),
            (eS[119] = W),
            (eS[120] = X),
            (eS[121] = H),
            (eS[122] = $),
            (eS[123] = Z),
            (eS[124] = er),
            (eS[125] = el),
            (eS[126] = e_),
            (eS[127] = ey),
            (eS[128] = eC),
            (eS[129] = eH),
            (eS[130] = eN))
          : (eN = eS[130]),
        eS[131] !== g || eS[132] !== L || eS[133] !== R || eS[134] !== eN
          ? ((ek = (0, n.jsx)(j.lG, {
              open: !0,
              modal: !1,
              unstyledContent: !0,
              viewportSized: !0,
              variant: "onboarding",
              contentPosition: "anchored",
              contentClassName: g,
              showDialogClose: !1,
              onOpenChange: L,
              contentProps: R,
              children: eN,
            })),
            (eS[131] = g),
            (eS[132] = L),
            (eS[133] = R),
            (eS[134] = eN),
            (eS[135] = ek))
          : (ek = eS[135]),
        ek
      )
    }
    function eu(e) {
      e.preventDefault()
    }
    function ep() {
      return !0
    }
    function em() {
      return !document.hidden
    }
    function ef() {
      let e,
        t = (0, r.c)(2),
        a = (0, i.Ul)(g.spaceIntroductionIdentity$)
      return (
        t[0] !== a
          ? ((e = null != a ? (0, n.jsx)(eh, { identityKey: a.key }, a.key) : null), (t[0] = a), (t[1] = e))
          : (e = t[1]),
        e
      )
    }
    function eh(e) {
      let t,
        a,
        o,
        c = (0, r.c)(8),
        { identityKey: d } = e,
        u = (0, i.gh)(p.u),
        m = (0, i.Ul)(g.kx)
      return (
        c[0] !== d || c[1] !== u
          ? ((t = () => {
              let e = () => {
                ;(0, g.syncSpaceIntroductionSeen)(u)
              }
              return (
                window.addEventListener("focus", e),
                () => {
                  ;(window.removeEventListener("focus", e), u.set(s.f_, d, !1))
                }
              )
            }),
            (a = [u, d]),
            (c[0] = d),
            (c[1] = u),
            (c[2] = t),
            (c[3] = a))
          : ((t = c[2]), (a = c[3])),
        (0, l.useEffect)(t, a),
        c[4] !== d || c[5] !== m || c[6] !== u
          ? ((o = m
              ? (0, n.jsx)(ed, {
                  onShown: () => {
                    ;((0, x.yy)(u, h.CodexSpacesOnboarding, {
                      action: h.CodexSpacesOnboardingAction.CODEX_SPACES_ONBOARDING_ACTION_INTRODUCTION_SHOWN,
                    }),
                      u.set(s.f_, d, !0),
                      (0, g.Tj)(u, d))
                  },
                  onContinue: () => {
                    ;(0, x.yy)(u, h.CodexSpacesOnboarding, {
                      action: h.CodexSpacesOnboardingAction.CODEX_SPACES_ONBOARDING_ACTION_INTRODUCTION_CONTINUED,
                    })
                  },
                  onDismiss: (e) => {
                    ;("dismiss" === e &&
                      (0, x.yy)(u, h.CodexSpacesOnboarding, {
                        action: h.CodexSpacesOnboardingAction.CODEX_SPACES_ONBOARDING_ACTION_INTRODUCTION_DISMISSED,
                      }),
                      u.set(g.vV, d, !1),
                      u.set(s.f_, d, !1))
                  },
                })
              : null),
            (c[4] = d),
            (c[5] = m),
            (c[6] = u),
            (c[7] = o))
          : (o = c[7]),
        o
      )
    }
    var ex = a("hlVK"),
      eg = a("prHy"),
      eb = a("ZTe1"),
      e_ = a("oHzU"),
      ey = a("Kwur"),
      ew = a("TNWb"),
      ev = a("X6Vn"),
      eC = a("OMIV"),
      eN = a("Nwp9"),
      ek = a("QPNv")
    let eS = (0, eN.m3)("space-slides-introduction-dismissed-v1", {})
    function ej() {
      return (
        null !=
        document.querySelector(
          `:is(${ew.sC}, [role="dialog"][data-state="open"]:not([aria-modal="false"])):not(.beacon-modal-space_slides_introduction)`,
        )
      )
    }
    let eM = (0, i.vU)(p.u, ({ accountId: e, identityKey: t, userId: a, locale: n }, { get: r }) => ({
      queryKey: ["space-slides-introduction", t, n],
      enabled: !r(eS)[t] && r(eC.JW, "183803860"),
      staleTime: 0,
      retry: !1,
      refetchOnMount: "always",
      refetchOnWindowFocus: !1,
      queryFn: async ({ signal: t }) => {
        let n = window.electronBridge?.desktopUserAgent,
          r = await ey.Request.safeGet("/beacons_v2", {
            signal: t,
            expectedIdentity: { accountId: e, userId: a },
            additionalHeaders: {
              "Cache-Control": "no-store",
              "x-openai-use-sheep": "1",
              ...(null == n ? {} : { "User-Agent": n }),
            },
            parameters: { query: { surface: ["space-modal"] } },
          }),
          i = (0, eg.Yw)(r.surfaces["space-modal"], [])
        return null != i && (0, e_.cI)(i) && "space_slides_introduction" === i.beacon_id ? i : null
      },
    }))
    function eA(e) {
      let t,
        a,
        o,
        s,
        c,
        d,
        u = (0, r.c)(27),
        { identityKey: m, accountId: f, userId: g } = e,
        b = (0, i.gh)(p.u),
        { locale: _ } = (0, w.A)(),
        y = (0, i._U)(eC.JW, "183803860"),
        [v, C] = (0, l.useState)(null),
        N = (0, ev.Rv)(),
        k = (0, l.useSyncExternalStore)(ew.tb, ej, eI),
        S = (0, i.Ul)(eS)[m]
      u[0] !== f || u[1] !== m || u[2] !== _ || u[3] !== g
        ? ((t = { identityKey: m, accountId: f, userId: g, locale: _ }),
          (u[0] = f),
          (u[1] = m),
          (u[2] = _),
          (u[3] = g),
          (u[4] = t))
        : (t = u[4])
      let { data: j, isFetching: M, isError: A } = (0, i._U)(eM, t),
        I = (0, l.useRef)(!1)
      if (!y) return null
      if (null != v) {
        let e, t
        return (
          u[5] === Symbol.for("react.memo_cache_sentinel") ? ((e = () => C(null)), (u[5] = e)) : (e = u[5]),
          u[6] !== v
            ? ((t = (0, n.jsx)(ek.SpaceTemplateGalleryDialog, {
                openedAt: v,
                initialGroupId: "presentation",
                onClose: e,
              })),
              (u[6] = v),
              (u[7] = t))
            : (t = u[7]),
          t
        )
      }
      if (S || M || A || null == j || N || k) return null
      u[8] !== m || u[9] !== b
        ? ((a = () => {
            b.set(eS, (e) => ({ ...e, [m]: !0 }))
          }),
          (u[8] = m),
          (u[9] = b),
          (u[10] = a))
        : (a = u[10])
      let E = a
      return (
        u[11] !== b
          ? ((o = (e) =>
              "create_slide" === e.id
                ? () => (
                    C(performance.now()),
                    (0, x.yy)(b, h.CodexSpacesTemplateGallery, {
                      action: h.CodexSpacesTemplateGalleryAction.CODEX_SPACES_TEMPLATE_GALLERY_ACTION_OPEN_REQUESTED,
                    }),
                    !0
                  )
                : void 0),
            (u[11] = b),
            (u[12] = o))
          : (o = u[12]),
        u[13] !== f || u[14] !== j
          ? ((s = () => {
              I.current || ((I.current = !0), (0, ex.Zy)({ beacon: j, accountId: f, eventType: "view" }))
            }),
            (u[13] = f),
            (u[14] = j),
            (u[15] = s))
          : (s = u[15]),
        u[16] !== f || u[17] !== j || u[18] !== E
          ? ((c = () => {
              ;(E(), (0, ex.Zy)({ beacon: j, accountId: f, eventType: "dismiss" }))
            }),
            (u[16] = f),
            (u[17] = j),
            (u[18] = E),
            (u[19] = c))
          : (c = u[19]),
        u[20] !== f || u[21] !== j || u[22] !== E || u[23] !== o || u[24] !== s || u[25] !== c
          ? ((d = (0, n.jsx)(eb.o, {
              beacon: j,
              eventAccountId: f,
              getActionOverride: o,
              onOpen: s,
              onDismiss: c,
              onResolve: E,
            })),
            (u[20] = f),
            (u[21] = j),
            (u[22] = E),
            (u[23] = o),
            (u[24] = s),
            (u[25] = c),
            (u[26] = d))
          : (d = u[26]),
        d
      )
    }
    function eI() {
      return !1
    }
    let eE = (0, i.RD)(p.u, ({ scope: e }) => ({
      queryFn: async () => (await (0, f.r)(e), !0),
      queryKey: ["space-onboarding-entry"],
      refetchOnMount: "always",
      refetchOnWindowFocus: !1,
      retry: !1,
      staleTime: 0,
    }))
    function eL(e) {
      let t,
        a = (0, r.c)(7),
        { deferIntroduction: l } = void 0 === e ? {} : e,
        c = (0, i.Ul)(m.pagesEnabled$),
        d = (0, i.Ul)(g.kx),
        p = (0, i.Ul)(s.aJ),
        f = (0, i.Ul)(g.spaceIntroductionIdentity$),
        h = (0, o.zy)(),
        x = (0, i.Ul)(u.x2)
      ;(0, i.Ul)(c ? eE : null)
      let b = null != (0, o.B6)("/space", h.pathname) || null != (0, o.B6)("/spaces/:spaceId", h.pathname)
      if (
        !c ||
        (void 0 !== l && l) ||
        null == f ||
        null == p ||
        null == x ||
        (!d && !b) ||
        (!x.state?.showSpaceIntroduction && (!p || !b)) ||
        x.pathname !== h.pathname ||
        x.search !== h.search
      )
        return null
      if (d && ("/space" !== h.pathname || "?tab=suggested" !== h.search)) {
        let e
        return (
          a[0] !== h.state
            ? ((e = (0, n.jsx)(o.C5, { to: "/space?tab=suggested", state: h.state, replace: !0 })),
              (a[0] = h.state),
              (a[1] = e))
            : (e = a[1]),
          e
        )
      }
      return (
        a[2] !== f.accountId || a[3] !== f.key || a[4] !== f.userId || a[5] !== p
          ? ((t = (0, n.jsx)(eP, { accountId: f.accountId, userId: f.userId, identityKey: f.key, seen: p }, f.key)),
            (a[2] = f.accountId),
            (a[3] = f.key),
            (a[4] = f.userId),
            (a[5] = p),
            (a[6] = t))
          : (t = a[6]),
        t
      )
    }
    function eP(e) {
      let t,
        a,
        s,
        p,
        m,
        f,
        h = (0, r.c)(21),
        { accountId: x, userId: b, identityKey: _, seen: y } = e,
        [w] = (0, l.useState)(y),
        v = (0, i.Ul)(g.kx),
        C = (0, i.Ul)(u.x2),
        N = (0, i.Ul)(d.Hb)
      if (null == C) return null
      h[0] !== C.pathname || h[1] !== C.search
        ? ((t = (0, c.ER)(C.pathname, C.search, "/space")), (h[0] = C.pathname), (h[1] = C.search), (h[2] = t))
        : (t = h[2])
      let k = t
      h[3] !== C.search ? ((a = new URLSearchParams(C.search).get("view")), (h[3] = C.search), (h[4] = a)) : (a = h[4])
      let S = a
      h[5] !== k || h[6] !== C.pathname || h[7] !== C.state?.libraryPreview || h[8] !== N || h[9] !== S
        ? ((s =
            null != (0, o.B6)("/space", C.pathname) &&
            "suggested" === k.tab &&
            !k.deleted &&
            !k.search &&
            (null == S || "slide" === S) &&
            C.state?.libraryPreview == null &&
            null == N),
          (h[5] = k),
          (h[6] = C.pathname),
          (h[7] = C.state?.libraryPreview),
          (h[8] = N),
          (h[9] = S),
          (h[10] = s))
        : (s = h[10])
      let j = s
      return (
        h[11] === Symbol.for("react.memo_cache_sentinel") ? ((p = (0, n.jsx)(ef, {})), (h[11] = p)) : (p = h[11]),
        h[12] !== x || h[13] !== _ || h[14] !== j || h[15] !== v || h[16] !== w || h[17] !== b
          ? ((m = w && !v && j ? (0, n.jsx)(eA, { accountId: x, userId: b, identityKey: _ }) : null),
            (h[12] = x),
            (h[13] = _),
            (h[14] = j),
            (h[15] = v),
            (h[16] = w),
            (h[17] = b),
            (h[18] = m))
          : (m = h[18]),
        h[19] !== m ? ((f = (0, n.jsxs)(n.Fragment, { children: [p, m] })), (h[19] = m), (h[20] = f)) : (f = h[20]),
        f
      )
    }
  },
  GCni(e, t, a) {
    var n = a("g2p6"),
      r = a("WFY2"),
      i = a("pTJN")
    let l = "oai/apps/hasCompletedProvisionedDotOnboarding"
    function o(e, t, a) {
      return JSON.stringify([e, t, a])
    }
    a.d(
      t,
      {},
      {
        CB: function (e, t, { accountId: a, userId: s, requestUserId: c }) {
          e.query.getData(n.s6)?.seenAnnouncements?.[l] == null &&
            ((0, i.h0)(e, o(a, s, t), (e) => ({ ...e, step: "complete" })),
            e.queryClient
              .getMutationCache()
              .build(e.queryClient, {
                mutationFn: async () => {
                  if (!(await (0, n.hs)(e, a, l, { userId: c }))) throw Error("Dot onboarding completion was not saved")
                },
                retry: (e, t) => "AbortError" !== t.name && e < 3,
              })
              .execute(void 0)
              .catch((e) => {
                "AbortError" !== e.name &&
                  r.v.warning("Could not save Dot onboarding completion", { safe: {}, sensitive: { error: e } })
              }))
        },
        iG: l,
        sN: o,
      },
    )
  },
}
//# sourceMappingURL=232015.caa1cbb985.js.map
