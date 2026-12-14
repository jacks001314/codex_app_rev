export const __rspack_esm_ids = [229152]
export const __webpack_modules__ = {
  Ej63(e, t, a) {
    var n = a("PDmn"),
      i = a("aNqo"),
      s = a("z3qy"),
      l = a("LHXK"),
      r = a("ebkk"),
      o = a("ZjWu"),
      c = a("BxNC"),
      u = a("fpBz"),
      d = a("zA06"),
      g = a("SfGW"),
      p = a("HoL2"),
      m = a("u3zx"),
      h = a("yBGk"),
      f = a("hjqf"),
      x = a("OO9V"),
      y = a("PfGU"),
      b = a("mMqk"),
      v = a("dryU"),
      P = a("FcFy"),
      _ = a("LRDm"),
      A = a("uQv6"),
      w = a("atKN"),
      M = a("SyWe"),
      j = a("sXJL"),
      C = a("pAxm"),
      k = a("pEz9"),
      S = a("apEx"),
      I = a("Tg0M"),
      E = a("Q7bZ"),
      R = a("wsfm"),
      O = a("NCPN"),
      T = a("gKlW"),
      N = a("saPI")
    let L = {
        addSources: i.A,
        arrowsClockwiseRotateBadgeSparkle: o.A,
        brain: u.A,
        brainPlus: u.A,
        brainPro: u.A,
        briefcase: d.A,
        chat: g.A,
        chats: s.A,
        checkmark: p.A,
        codex: m.A,
        currencyDollar: h.A,
        desktopBadge: x.A,
        dots: b.A,
        fileDocument: v.A,
        finance: P.A,
        folderOpenThin: _.A,
        group: l.A,
        identity: A.A,
        images: M.A,
        imagesPro: w.A,
        invoice: j.A,
        megaphoneSkinny: k.A,
        shieldLockThin: S.A,
        sparklePlus: r.A,
        telescopePro: n.s,
        upgradePlan: E.A,
        userVoice: R.A,
        voice: O.A,
        workWithApps: T.A,
      },
      F = { ...L, sparklePlus: o.A },
      U = {
        brainPro: c.A,
        currencyDollar: f.A,
        desktopBadge: y.A,
        dots: b.A,
        group: l.A,
        invoice: C.A,
        shieldLockThin: I.A,
        workWithApps: N.A,
      }
    a.d(t, {}, { P8: U, tt: F, uW: L })
  },
  RRpo(e, t, a) {
    let n = (0, a("H5Qk").YK)({
      creatorMicro: { id: "codexMicro.deviceName.creatorMicro", defaultMessage: "Creator Micro" },
    })
    a.d(t, {}, { b: n })
  },
  IL1g(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      s = a("AApV"),
      l = a("VsZQ"),
      r = a("ZtSy")
    let o = [
      { label: "OpenAI OpCo, LLC", emphasize: !0 },
      { label: "\uB300\uD45C\uC790: Sam Altman" },
      { label: "\uC8FC\uC18C: 1455 3rd Street, San Francisco, CA 94158" },
      { label: "\uC804\uD654: 02-735-2109" },
      { label: "https://help.openai.com/ko-kr", href: "https://help.openai.com/ko-kr" },
      { label: "816-80-03326", prefix: "\uC0AC\uC5C5\uC790\uB4F1\uB85D\uBC88\uD638: ", emphasize: !0 },
      { label: "\uD1B5\uC2E0\uD310\uB9E4\uC5C5\uC2E0\uACE0\uBC88\uD638: 2026-\uACF5\uC815-0022" },
      { label: "\uC774\uC6A9 \uC57D\uAD00", href: "https://openai.com/ko-KR/policies/row-terms-of-use/" },
      {
        label: "\uAC1C\uC778\uC815\uBCF4 \uCC98\uB9AC\uBC29\uCE68",
        href: "https://openai.com/ko-KR/policies/kr-privacy-policy/",
      },
      { label: "\uD638\uC2A4\uD305 \uC11C\uBE44\uC2A4 \uC81C\uACF5: Microsoft Azure" },
      {
        label: "\uC0AC\uC5C5\uC790 \uCD94\uAC00 \uC815\uBCF4",
        href: "https://www.ftc.go.kr/selectBizOvrCommPop.do?apvPermMgtNo=2026%EA%B3%B5%EC%A0%950022",
        emphasize: !0,
      },
    ]
    function c(e) {
      let t,
        a,
        l = (0, i.c)(4),
        { inDialog: c } = e,
        u = void 0 !== c && c
      return (
        l[0] !== u
          ? ((t = o.map((e, t) => {
              let a = e.emphasize ? (0, n.jsx)("strong", { children: e.label }) : e.label
              return (0, n.jsxs)(
                s.Fragment,
                {
                  children: [
                    t > 0 && (0, n.jsx)("span", { "aria-hidden": "true", children: "|" }),
                    e.href
                      ? (0, n.jsx)(r.G, {
                          href: e.href,
                          initiator: "open_in_browser_bridge",
                          openTarget: u ? "external-browser" : void 0,
                          underline: "always",
                          children: a,
                        })
                      : (0, n.jsxs)("span", { children: [e.prefix, a] }),
                  ],
                },
                e.label,
              )
            })),
            (l[0] = u),
            (l[1] = t))
          : (t = l[1]),
        l[2] !== t
          ? ((a = (0, n.jsx)("div", {
              className:
                "flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-xs text-secondary select-text",
              children: t,
            })),
            (l[2] = t),
            (l[3] = a))
          : (a = l[3]),
        a
      )
    }
    a.d(
      t,
      {},
      {
        e: c,
        w: function (e) {
          let t,
            a,
            s,
            r = (0, i.c)(5),
            { inDialog: o } = e,
            u = void 0 !== o && o,
            d = (0, l.A)()
          return "ko" !== new Intl.Locale(d.locale).language
            ? null
            : (r[0] !== u ? ((t = (0, n.jsx)(c, { inDialog: u })), (r[0] = u), (r[1] = t)) : (t = r[1]),
              r[2] === Symbol.for("react.memo_cache_sentinel")
                ? ((a = (0, n.jsx)("p", {
                    children:
                      "\uADC0\uD558\uAC00 19\uC138 \uBBF8\uB9CC\uC758 \uC774\uC6A9\uC790\uB85C\uC11C \uADC0\uD558\uC758 \uBC95\uC815\uB300\uB9AC\uC778\uC774 \uBCF8 \uACC4\uC57D\uC5D0 \uB3D9\uC758\uD558\uC9C0 \uC54A\uC740 \uACBD\uC6B0, \uADC0\uD558 \uB610\uB294 \uADC0\uD558\uC758 \uBC95\uC815\uB300\uB9AC\uC778\uC740 \uACC4\uC57D\uC744 \uCDE8\uC18C\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
                  })),
                  (r[2] = a))
                : (a = r[2]),
              r[3] !== t
                ? ((s = (0, n.jsxs)("div", {
                    className: "flex flex-col items-center gap-2 text-center text-xs text-secondary select-text",
                    children: [t, a],
                  })),
                  (r[3] = t),
                  (r[4] = s))
                : (s = r[4]),
              s)
        },
      },
    )
  },
  lrkx(e, t, a) {
    a.d(
      t,
      {},
      {
        u: function (e) {
          let t = e?.eligible_promo_campaigns?.team
          return t?.id === "team-1-month-free" && "chatgptteamplan" === t.metadata.plan_name
        },
      },
    )
  },
  hSj8(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      s = a("zUFB"),
      l = a("Uokk"),
      r = a("HOLv")
    a.d(
      t,
      {},
      {
        F: function (e) {
          let t,
            a,
            o = (0, i.c)(5),
            { variant: c, premiumSeats: u } = e
          if ("card" === c) {
            let e
            return (
              o[0] !== u
                ? ((e = u
                    ? (0, n.jsx)(l.A, {
                        id: "pricing.business.holidayOffer.proliteForehead",
                        defaultMessage: "Fast mode at no extra cost through Dec 31",
                      })
                    : (0, n.jsx)(l.A, {
                        id: "pricing.business.holidayOffer.forehead",
                        defaultMessage: "Fast mode at no extra cost through Dec 31",
                      })),
                  (o[0] = u),
                  (o[1] = e))
                : (e = o[1]),
              e
            )
          }
          return (
            o[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, n.jsx)(r.I, { asset: s.g, className: "shrink-0" })), (o[2] = t))
              : (t = o[2]),
            o[3] !== u
              ? ((a = (0, n.jsxs)("aside", {
                  className:
                    "flex items-center gap-3 rounded-2xl bg-info-soft p-4 text-sm leading-5 text-info scheme-light",
                  children: [
                    t,
                    (0, n.jsx)("div", {
                      className: "flex min-w-0 flex-1 flex-col gap-1.5 break-words",
                      children: (0, n.jsx)("div", {
                        className: "text-info",
                        children: u
                          ? (0, n.jsx)(l.A, {
                              id: "pricing.business.holidayOffer.proliteCheckout",
                              defaultMessage: "Use Fast mode at no extra cost through Dec 31.",
                            })
                          : (0, n.jsx)(l.A, {
                              id: "pricing.business.holidayOffer.checkout",
                              defaultMessage: "Use Fast mode at no extra cost through Dec 31.",
                            }),
                      }),
                    }),
                  ],
                })),
                (o[3] = u),
                (o[4] = a))
              : (a = o[4]),
            a
          )
        },
      },
    )
  },
  tvzX(e, t, a) {
    var n = a("erf4"),
      i = a("Ej63"),
      s = a("MYHa"),
      l = a("H5Qk"),
      r = a("bVeK"),
      o = a("O4RV")
    function c(e) {
      return e.filter(({ label: e }) => e.id !== u.dotsPremium.id)
    }
    let u = (0, l.YK)({
        dotsEarlyAccess: {
          id: "pricing.business.feature.dots.earlyAccess",
          defaultMessage: "Early access to dots, your always-on agents",
        },
        sharedTasks: {
          id: "pricing.businessBenefits.sharedTasks",
          defaultMessage: "Shared tasks \u2013 so your team can do more by delegating busy work",
        },
        dotsPremium: {
          id: "pricing.businessBenefits.dotsPremium.literal",
          defaultMessage: "Dots, your always-on agents built to handle everything (Available on Premium)",
        },
        spaceCollaboration: {
          id: "pricing.businessBenefits.spaceCollaboration",
          defaultMessage: "ChatGPT Space to collaborate with your team and AI",
        },
        spaceDocumentation: {
          id: "pricing.businessBenefits.spaceDocumentation",
          defaultMessage: "ChatGPT Space to organize projects and files you build with AI",
        },
        dataPrivacy: {
          id: "pricing.businessBenefits.dataPrivacy",
          defaultMessage: "No model training on your business data by default",
        },
      }),
      d = { label: u.dotsEarlyAccess, icon: (0, o.bU)(s.r) }
    a.d(
      t,
      {},
      {
        WH: c,
        YF: function (e) {
          if ("collaboration" === e || "productivity" === e)
            return [
              {
                label: "collaboration" === e ? u.sharedTasks : u.dotsPremium,
                icon: "collaboration" === e ? r.kus : i.P8.dots,
              },
              { label: "collaboration" === e ? u.spaceCollaboration : u.spaceDocumentation, icon: r.qU7 },
              ...(0, n.s)(i.P8)
                .filter(({ label: e }) => e.id !== n.a.featureWorkspaceAgents.id)
                .map((e) => (e.label.id === n.a.featureNoTrainingByDefault.id ? { ...e, label: u.dataPrivacy } : e)),
            ]
        },
        gC: function (e, t = d.label) {
          return [{ ...d, label: t }, ...c(e)]
        },
        yW: d,
      },
    )
  },
  VScK(e, t, a) {
    var n = a("Qiwg")
    a.d(
      t,
      {},
      {
        _: function (e, t, a, i, s = !1) {
          if (
            null == e ||
            null == t ||
            null == a ||
            e.account.account_id !== t ||
            e.account.account_owner_id !== a ||
            (e.account.account_user_role ?? "account-owner") !== "account-owner" ||
            (e.account.structure ?? "personal") !== "personal" ||
            e.account.is_deactivated ||
            !1 === e.can_access_with_session
          )
            return null
          let { entitlement: l, last_active_subscription: r } = e,
            o = l.subscription_id,
            c = Date.parse(l.expires_at ?? "")
          if (
            !o ||
            "chatgptplus_no_payment_trial" !== l.subscription_plan ||
            !0 === l.is_active_subscription_gratis ||
            r.subscription_id !== o ||
            "chatgpt_no_payment_trial" !== r.purchase_origin_platform ||
            !0 === r.will_renew ||
            null != l.renews_at ||
            !Number.isFinite(c)
          )
            return null
          let u =
              "plus" === e.account.plan_type &&
              !0 === l.has_active_subscription &&
              c > i &&
              (null == l.trial ||
                (l.trial.is_trialing && (null == l.trial.trial_ends_at || Date.parse(l.trial.trial_ends_at) === c))),
            d =
              (e.account.plan_type ?? "free") === "free" &&
              !0 !== l.has_active_subscription &&
              l.trial?.is_trialing !== !0 &&
              c <= i
          if (!u && !d) return null
          let g = (0, n.tg)({ eligibleOffers: e.eligible_offers, planName: "chatgptplusplan" })
          return {
            kind: u ? "active" : "ended",
            accountId: t,
            userId: a,
            subscriptionId: o,
            expiresAt: c,
            durationDays: l.trial?.duration_days ?? null,
            presentationEnabled: s,
            canUpgradePlus:
              !e.features?.includes("disable_plus_upgrade_ui") ||
              !0 === l.has_active_subscription ||
              !0 === e.account.has_previously_paid_subscription,
            canPurchasePlus: g,
            canExtend: g && e.eligible_promo_campaigns?.plus?.id === "plus-1-month-free",
          }
        },
      },
    )
  },
  UZNF(e, t, a) {
    var n = a("fo2r"),
      i = a("SPnB"),
      s = a("YJm0"),
      l = a("OWtl"),
      r = a("O666"),
      o = a("VScK")
    let c = (0, n.un)(l.u, ({ get: e }) => {
        let t = e(i.chatGptAuthenticatedAccountId$),
          { data: a, isError: n } = e(s.f, t)
        return n || null == a
          ? void 0
          : a.account_ordering?.map((e) => a.accounts[e]).find((e) => e?.account.account_id === t)
      }),
      u = (0, n.vP)(l.u, null),
      d = (0, n.SZ)(
        l.u,
        () => Date.now(),
        ({ get: e, set: t, scope: a }) => {
          let n,
            l = e(i.chatGptAuthenticatedAccountId$),
            r = e(i.o8),
            { data: o, isFetching: c } = e(s.f, l),
            d = o?.account_ordering?.map((e) => o.accounts[e]).find((e) => e?.account.account_id === l),
            g = Date.parse(d?.entitlement.expires_at ?? ""),
            p = JSON.stringify([r, l, d?.entitlement.subscription_id, g]),
            m = () => {
              let e = Date.now()
              if (
                (t(e),
                null != l &&
                  d?.entitlement.subscription_plan === "chatgptplus_no_payment_trial" &&
                  !0 === d.entitlement.has_active_subscription &&
                  Number.isFinite(g))
              ) {
                if (g <= e) {
                  c || a.get(u) === p || (a.set(u, p), a.query.invalidate(s.f, l))
                  return
                }
                n = setTimeout(m, Math.min(6e4, g - e))
              }
            }
          return (m(), () => clearTimeout(n))
        },
      ),
      g = { layer: "3081805378", parameter: "no_payment_plus_trial_web_enabled" },
      p = (0, n.un)(l.u, ({ get: e }) => e(r.H$, { ...g, disableExposureLog: !0 })),
      m = (0, n.un)(l.u, ({ get: e }) => {
        let t = (0, o._)(e(c), e(i.chatGptAuthenticatedAccountId$), e(i.o8), e(d))
        return null == t ? null : { ...t, presentationEnabled: e(p) }
      }),
      h = (0, n.un)(l.u, ({ get: e }) => e(m)),
      f = (0, n.un)(l.u, ({ get: e }) => !1)
    a.d(t, {}, { aW: h, hx: d, qM: f, s5: m })
  },
  Bj0d(e, t, a) {
    var n = a("aXWg")
    a.d(t, { C: () => n.s })
  },
  y0jS(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      s = a("fkqc"),
      l = a("v1Sj"),
      r = a("VsZQ"),
      o = a("HOLv"),
      c = a("bVeK"),
      u = a("ZWS5")
    a.d(
      t,
      {},
      {
        d: function (e) {
          let t,
            a,
            d,
            g,
            p,
            m = (0, i.c)(15),
            { onClick: h, safeAreaRight: f, compact: x, inlineIcon: y } = e,
            b = void 0 !== x && x,
            v = void 0 !== y && y,
            P = (0, r.A)()
          m[0] !== P
            ? ((t = P.formatMessage({ id: "pricing.comparison.close", defaultMessage: "Close pricing" })),
              (m[0] = P),
              (m[1] = t))
            : (t = m[1])
          let _ = t
          m[2] !== v
            ? ((a = v ? (0, n.jsx)(o.I, { asset: (0, u.TE)(l.J) }) : (0, n.jsx)(c.pgK, {})), (m[2] = v), (m[3] = a))
            : (a = m[3])
          let A = a
          m[4] !== f ? ((d = { marginInlineEnd: f }), (m[4] = f), (m[5] = d)) : (d = m[5])
          let w = b ? "md" : "xl",
            M = b ? "sm" : "lg"
          return (
            m[6] !== A || m[7] !== _ || m[8] !== h || m[9] !== w || m[10] !== M
              ? ((g = (0, n.jsx)(s.$, {
                  color: "secondary",
                  variant: "ghost",
                  pill: !1,
                  size: w,
                  iconSize: M,
                  uniform: !0,
                  className: "[--button-ring-offset:0px]",
                  "aria-label": _,
                  onClick: h,
                  children: A,
                })),
                (m[6] = A),
                (m[7] = _),
                (m[8] = h),
                (m[9] = w),
                (m[10] = M),
                (m[11] = g))
              : (g = m[11]),
            m[12] !== d || m[13] !== g
              ? ((p = (0, n.jsx)("div", {
                  className: "flex items-start justify-end md:absolute md:end-6 md:top-6",
                  style: d,
                  children: g,
                })),
                (m[12] = d),
                (m[13] = g),
                (m[14] = p))
              : (p = m[14]),
            p
          )
        },
      },
    )
  },
  AfVr(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      s = a("on57"),
      l = a("Uokk"),
      r = a("y0jS"),
      o = a("hXxx")
    function c(e) {
      return (0, n.jsxs)(
        "div",
        {
          className: "min-h-[684px] rounded-3xl border border-default bg-surface-card p-6",
          children: [
            (0, n.jsx)("div", { className: "h-2 w-2/5 rounded-full bg-text/10" }),
            (0, n.jsx)("div", { className: "mt-6 h-2 w-4/5 rounded-full bg-text/5" }),
            (0, n.jsx)("div", { className: "mt-3 h-2 w-2/3 rounded-full bg-text/5" }),
          ],
        },
        e,
      )
    }
    a.d(
      t,
      {},
      {
        C: function (e) {
          let t,
            a,
            u,
            d,
            g,
            p,
            m,
            h,
            f = (0, i.c)(16),
            { onClose: x, cardsOnly: y } = e,
            b = void 0 !== y && y,
            v = b && "invisible"
          ;(f[0] !== v
            ? ((t = (0, s.A)(
                "relative grid grid-cols-[1fr_auto_1fr] items-center px-6 pt-16 pb-10 md:pt-18 md:pb-8",
                v,
              )),
              (f[0] = v),
              (f[1] = t))
            : (t = f[1]),
            f[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((a = (0, n.jsx)("div", {
                  "aria-hidden": "true",
                  className: "col-start-2 text-center text-heading-app leading-[34px] font-semibold tracking-[0.36px]",
                  children: (0, n.jsx)(l.A, { ...o.V }),
                })),
                (f[2] = a))
              : (a = f[2]),
            f[3] !== b || f[4] !== x
              ? ((u = b || null == x ? null : (0, n.jsx)(r.d, { onClick: x, inlineIcon: !0 })),
                (f[3] = b),
                (f[4] = x),
                (f[5] = u))
              : (u = f[5]),
            f[6] !== t || f[7] !== u
              ? ((d = (0, n.jsxs)("header", { className: t, children: [a, u] })), (f[6] = t), (f[7] = u), (f[8] = d))
              : (d = f[8]))
          let P = b ? "sr-only" : void 0
          return (
            f[9] === Symbol.for("react.memo_cache_sentinel")
              ? ((g = (0, n.jsx)(l.A, { id: "pricing.comparison.loading", defaultMessage: "Loading plans\u2026" })),
                (f[9] = g))
              : (g = f[9]),
            f[10] !== P
              ? ((p = (0, n.jsx)("div", {
                  role: "status",
                  className:
                    "mb-10 flex h-11 items-center justify-center px-4 text-center text-sm text-secondary select-none",
                  children: (0, n.jsx)("span", { className: P, children: g }),
                })),
                (f[10] = P),
                (f[11] = p))
              : (p = f[11]),
            f[12] === Symbol.for("react.memo_cache_sentinel")
              ? ((m = (0, n.jsx)("div", {
                  "aria-hidden": "true",
                  className:
                    "grid grid-cols-[minmax(0,25rem)] justify-center gap-6 px-4 min-[52rem]:grid-cols-[repeat(2,minmax(0,25rem))]",
                  children: [0, 1].map(c),
                })),
                (f[12] = m))
              : (m = f[12]),
            f[13] !== d || f[14] !== p
              ? ((h = (0, n.jsxs)("main", {
                  className: "h-full overflow-y-auto bg-surface-secondary",
                  children: [d, p, m],
                })),
                (f[13] = d),
                (f[14] = p),
                (f[15] = h))
              : (h = f[15]),
            h
          )
        },
      },
    )
  },
  hrwi(e, t, a) {
    function n(e) {
      switch (e) {
        case "free":
        case "go":
        case "plus":
        case "pro":
          return e
        case "prolite":
        case "promax":
          return "pro"
        default:
          return null
      }
    }
    a.d(t, { BP: () => o, Rx: () => d, r0: () => u, tL: () => g, $b: () => r })
    var i = a("vAZv"),
      s = a("LjYy"),
      l = a("laUo")
    function r({ currentPlan: e, targetPlan: t, campaignId: a, eligiblePlusCampaignId: n }) {
      return a === i.Ho && e === s.x.GO && t === s.x.PLUS && n === i.Ho
    }
    function o(e) {
      return null != e && "value" in e.discount ? e.discount.currency_code : void 0
    }
    function c(e, t) {
      let a = []
      return (
        e === s.x.FREE && a.push({ action: "current", highlighted: !1, id: "free", targetPlan: s.x.FREE }),
        a.push(
          { action: (0, l.aL)({ currentPlan: e, targetPlan: s.x.GO }), highlighted: !1, id: "go", targetPlan: s.x.GO },
          {
            action: (0, l.aL)({ currentPlan: e, targetPlan: s.x.PLUS }),
            highlighted: e === s.x.FREE || e === s.x.GO,
            id: "plus",
            targetPlan: s.x.PLUS,
          },
          {
            action: (0, l.aL)({ currentPlan: e, targetPlan: t }),
            highlighted: e === s.x.PLUS,
            id: "pro",
            targetPlan: t,
          },
        ),
        a
      )
    }
    function u(e, t) {
      return t && e !== s.x.PRO && e !== s.x.PROLITE ? s.x.PROLITE : s.x.PRO
    }
    function d({
      currentPlan: e,
      personalPlan: t,
      proPlan: a,
      tab: i,
      hasNoPaymentTrial: l,
      hasDefaultProPlan: r,
      showGo: o,
      explicitOfferPlan: u,
      offeredProPlan: g,
      offers: p,
      highlightPlan: m,
      columnsPerRow: h,
      expanded: f,
      personalizedCards: x,
      showProPlan: y = !1,
    }) {
      if (
        null != x &&
        e === s.x.FREE &&
        t === s.x.FREE &&
        "personal" === i &&
        !f &&
        !l &&
        !r &&
        null == u &&
        null == g &&
        0 === Object.keys(p ?? {}).length
      ) {
        let e = x.map((e) => ("pro" === e.id ? { ...e, targetPlan: a } : e))
        return { personalCards: e, columns: e, focused: !0, focusedNoPaymentTrial: !1 }
      }
      let b = o || e === s.x.GO || u === s.x.GO,
        v = []
      if (null != t)
        if ("business" === i) {
          let e = (function (e) {
            let t
            switch (e) {
              case s.x.FREE:
                t = "free"
                break
              case s.x.GO:
                t = "go"
                break
              case s.x.PLUS:
                t = "plus"
                break
              case s.x.PROMAX:
              case s.x.PROLITE:
              case s.x.PRO:
                t = "pro"
            }
            return { action: "current", highlighted: !1, id: t, targetPlan: e }
          })(t)
          e?.id === "pro" ? (v = c(t, a).filter((e) => "pro" === e.id)) : null != e && (v = [e])
        } else v = c(t, a).filter((e) => "go" !== e.id || b)
      let P = e === s.x.PROLITE || e === s.x.PRO || e === s.x.PROMAX,
        _ = v.find((e) => e.id === m)?.id ?? (!l && (P || e === s.x.PLUS) ? "pro" : "plus"),
        A = v.find((e) => e.targetPlan === u)?.id ?? _,
        w = l && "personal" === i && !f && "plus" === A && !r,
        M =
          null == t || "personal" !== i
            ? null
            : (function ({
                currentPlan: e,
                highlightedPlan: t,
                hasPaidSubscription: a,
                isGoEnabled: i,
                columnsPerRow: s,
                expanded: l,
                alwaysVisiblePlans: r = [],
              }) {
                let o = n(e),
                  c = null == t ? null : n(t),
                  u = [...(a ? [] : ["free"]), ...(i || "go" === o ? ["go"] : []), "plus", "pro"],
                  d = u.filter((e) => e === o || e === c || r.includes(e)),
                  g = l || 0 === d.length ? u : d,
                  p = g.length < u.length
                return {
                  plans: (function ({
                    plans: e,
                    currentPlan: t,
                    highlightedPlan: a,
                    columnsPerRow: n,
                    hasHiddenPlans: i = !1,
                  }) {
                    if (!i && ("all" === n || e.length <= n)) return [...e]
                    let s = [...new Set([...(1 === n ? [a, t] : [t]), ...e])].filter((t) => null != t && e.includes(t))
                    if (1 !== n && null != a && s.includes(a)) {
                      let e = "all" === n ? s.length : Math.min(n, s.length)
                      ;(s.splice(s.indexOf(a), 1), s.splice(e - 1, 0, a))
                    }
                    return s
                  })({ plans: g, currentPlan: o, highlightedPlan: c, columnsPerRow: s, hasHiddenPlans: p }),
                  hasHiddenPlans: p,
                }
              })({
                currentPlan: t,
                highlightedPlan: A,
                hasPaidSubscription: t !== s.x.FREE,
                isGoEnabled: b,
                columnsPerRow: h,
                expanded: f,
                alwaysVisiblePlans: v
                  .filter(
                    (e) =>
                      e.id === _ ||
                      p?.[e.targetPlan] != null ||
                      e.targetPlan === u ||
                      ("pro" === e.id && y) ||
                      ("pro" === e.id && null != g),
                  )
                  .map((e) => e.id),
              })
      if (
        (null != M &&
          (v = M.plans.flatMap((e) => v.filter((t) => t.id === e)).map((e) => ({ ...e, highlighted: e.id === A }))),
        y && !f && (v = [...v.filter((e) => "pro" !== e.id), ...v.filter((e) => "pro" === e.id)]),
        "personal" === i && e === s.x.GO)
      ) {
        let e = v.find((e) => "go" === e.id)
        null != e && (v = [e, ...v.filter((e) => "go" !== e.id)])
      }
      let j = [...(e === s.x.FREE_WORKSPACE ? [{ id: "free_workspace" }] : []), ...v]
      return (
        "business" === i && (1 === h ? j.unshift({ id: "team" }) : j.push({ id: "team" })),
        { personalCards: v, columns: j, focused: M?.hasHiddenPlans === !0, focusedNoPaymentTrial: w }
      )
    }
    function g(e, t, a = "year") {
      switch (t) {
        case s.x.GO:
        case s.x.FREE:
        case s.x.PLUS:
        case s.x.PROMAX:
        case s.x.PROLITE:
        case s.x.PRO:
          let n = (0, l.m6)(e)
          return null == n ? null : (0, l.II)({ currentPlan: n.pricePlan, targetPlan: t })
        case s.x.SELF_SERVE_BUSINESS:
          let i = new URL(l.oc)
          return (i.searchParams.set("price_interval", a), i.href)
        case s.x.SELF_SERVE_BUSINESS_USAGE_BASED:
          return l.m5
      }
    }
  },
  Yrys(e, t, a) {
    a.d(t, { PricingPlanComparison: () => ti })
    var n = a("alUj"),
      i = a("niyd"),
      s = a("c2F9"),
      l = a("erf4"),
      r = a("czQq"),
      o = a("Hsmf"),
      c = a("Y0ov"),
      u = a("YT3Z"),
      d = a("O3Pw"),
      g = a("WwSS"),
      p = a("f5qZ"),
      m = a("XIZT"),
      h = a("EamN"),
      f = a("Qiwg"),
      x = a("Ej63"),
      y = a("fkqc"),
      b = a("on57")
    function v(e) {
      let t,
        a,
        s,
        l,
        r,
        o = (0, i.c)(10)
      return (
        o[0] !== e
          ? (({ children: a, className: s, ...t } = e), (o[0] = e), (o[1] = t), (o[2] = a), (o[3] = s))
          : ((t = o[1]), (a = o[2]), (s = o[3])),
        o[4] !== s ? ((l = (0, b.A)(["button-r3dQ7s", s])), (o[4] = s), (o[5] = l)) : (l = o[5]),
        o[6] !== t || o[7] !== a || o[8] !== l
          ? ((r = (0, n.jsx)(y.$, {
              ...t,
              className: l,
              color: "primary",
              variant: "outline",
              size: "3xl",
              block: !0,
              pill: !0,
              type: "button",
              disabled: !0,
              disabledTone: "relaxed",
              "aria-disabled": !0,
              tabIndex: -1,
              children: a,
            })),
            (o[6] = t),
            (o[7] = a),
            (o[8] = l),
            (o[9] = r))
          : (r = o[9]),
        r
      )
    }
    var P = a("AlhA"),
      _ = a("H5Qk")
    let A = (0, _.YK)({
      planSummary: { id: "FreeWorkspaceColumn.planSummary", defaultMessage: "A secure way to try ChatGPT at work" },
      currentPlanCta: { id: "FreeWorkspaceColumn.currentPlanCta", defaultMessage: "Your current plan" },
      limitedModelAccess: {
        id: "FreeWorkspaceColumn.limitedModelAccess",
        defaultMessage: "Limited access to our best model for work",
      },
      privacyBuiltIn: {
        id: "FreeWorkspaceColumn.privacyBuiltIn",
        defaultMessage: "Privacy built in; data never used for training",
      },
      limitedVideoAndImages: {
        id: "FreeWorkspaceColumn.limitedVideoAndImages",
        defaultMessage: "Limited video and image creation",
      },
      teamTools: { id: "FreeWorkspaceColumn.teamTools", defaultMessage: "Tools for teams like projects & custom GPTs" },
      unlimitedCollaboratorInvites: {
        id: "FreeWorkspaceColumn.unlimitedCollaboratorInvites",
        defaultMessage: "Unlimited collaborator invites",
      },
      businessIntegrations: {
        id: "FreeWorkspaceColumn.businessIntegrations",
        defaultMessage: "Integration with select business apps",
      },
    })
    var w = a("xUJc"),
      M = a("vAZv"),
      j = a("vKRq"),
      C = a("PzR8"),
      k = a("AApV"),
      S = (e) =>
        (0, n.jsx)("svg", {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, n.jsx)("path", {
            d: "M11.183 2.51499C11.1148 1.91366 10.6064 1.45912 10.0013 1.4585C9.39609 1.45788 8.88675 1.91138 8.81741 2.51257C8.38448 6.26606 6.26594 8.3846 2.51245 8.81753C1.91126 8.88687 1.45776 9.39621 1.45837 10.0014C1.45899 10.6066 1.91354 11.115 2.51486 11.1831C6.21512 11.6022 8.48056 13.7003 8.81424 17.4567C8.86884 18.0714 9.38421 18.5425 10.0014 18.5418C10.6186 18.5411 11.1329 18.0689 11.1861 17.454C11.5066 13.7508 13.7506 11.5068 17.4539 11.1862C18.0688 11.133 18.541 10.6187 18.5417 10.0015C18.5424 9.38433 18.0713 8.86897 17.4566 8.81436C13.7002 8.48068 11.6021 6.21524 11.183 2.51499Z",
            fill: "currentColor",
          }),
        }),
      I = a("fOoD"),
      E = a("RqCy"),
      R = a("mBJV")
    let O = { $type: "protobuf_analytics_events.v1.ChatgptPricingPlanCardViewed" }
    var T = a("xvF4")
    let N = (0, T.a)({
      name: "bolt-on-bolt-regular-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 0.13063, y: 1.046875, width: 19.84935, height: 17.66333 },
        visualBounds: { x: 0.13063, y: 1.046875, width: 19.84935, height: 17.66333 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 0.13063, y: 1.046875, width: 19.84935, height: 17.66333 },
        center: { x: 10.055305, y: 9.87854 },
        insets: { top: 1.046875, right: 0.02002, bottom: 1.289795, left: 0.13063 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 10.055305, y: 9.87854 },
          foreground: { x: 10.055305, y: 9.87854 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M12.89063 1.39063c0.98437-0.875 2.5625 0.03125 2.25 1.35937l-0.95313 3.90625h4.42188c1.15625 0 1.79687 1.35938 1.04687 2.25l-7.70312 9.15625c-0.3125 0.375-0.875 0.42188-1.23438 0.10938-0.375-0.3125-0.42187-0.85938-0.10937-1.23438l7.1875-8.53125h-2.53125c-0.03125 0.25-0.14063 0.48438-0.32813 0.70313l-7.65625 9.10937c-0.9375 1.10938-2.73437 0.20313-2.39062-1.21875l0.89062-3.65625h-4.14062c-1.28125 0-1.96875-1.48437-1.15625-2.46875l7.65625-9.09375 0.09375-0.09375c0.95312-0.95312 2.625-0.0625 2.29687 1.3125l-0.89062 3.65625h2.75l0.75-3.125c-0.29688 0.125-0.65625 0.0625-0.90625-0.17187-0.35938-0.32813-0.35938-0.89063-0.03125-1.23438l0.59375-0.64062 0.09375-0.09375zM2.17188 11.59375h5.82812l-1.03125 4.28125 6.28125-7.46875h-5.82812l1.03125-4.28125-6.28125 7.46875z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var L = a("qXUA"),
      F = a("fo2r"),
      U = a("PGrW"),
      D = a("VsZQ"),
      B = a("Uokk"),
      G = a("mtSb"),
      W = a("ZZ6D"),
      z = a("CLax"),
      K = a("SPnB"),
      V = a("h6fL"),
      Z = a("fzVa"),
      q = a("IL1g"),
      H = a("ygO2"),
      Y = a("ZtSy"),
      X = a("HOLv"),
      Q = a("bVeK"),
      $ = a("xY7X"),
      J = a("ibLK"),
      ee = a("T1PX"),
      et = a("wgP2"),
      ea = a("yGJW"),
      en = a("OWtl"),
      ei = a("hZax"),
      es = a("LjYy"),
      el = a("UR81"),
      er = a("hSj8"),
      eo = a("lrkx"),
      ec = a("tvzX"),
      eu = a("ASxG"),
      ed = a("kK7d")
    let eg = eu.k5n(["churned_pro_control", "churned_pro_default", "churned_pro_rejoin"]),
      ep = eu.Ikc({ prior_tier: eu.k5n([es.x.PROLITE, es.x.PRO, es.x.PROMAX]).nullish() }),
      em = (0, F.vU)(en.u, (e) => ({
        queryKey: ["churned-pro-pricing-eligibility", e],
        enabled: null != e,
        gcTime: 0,
        staleTime: 0,
        retry: !1,
        networkMode: "always",
        refetchOnWindowFocus: !1,
        queryFn: async ({ signal: t }) => {
          if (null == e) return null
          let a = await ed.Kd.safeGet("/pricing/churned_pro_eligibility", {
            expectedIdentity: { accountId: e.accountId, userId: e.userId },
            authRecovery: "passive",
            signal: AbortSignal.any([t, AbortSignal.timeout(900)]),
            retry: !1,
            cache: "no-store",
          })
          return ep.safeParse(a).data?.prior_tier ?? null
        },
      }))
    var eh = a("fEjy"),
      ef = a("laUo"),
      ex = a("UZNF")
    function ey(e) {
      let t,
        a = (0, i.c)(3),
        { trial: s, debug_now: l } = e,
        r = (0, F.Ul)(s.canExtend || null != l ? null : ex.hx),
        o = s.canExtend ? null : (l ?? r)
      if (null == o) {
        let e
        return (
          a[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(B.A, {
                id: "AccountPaymentModal.noPaymentTrialExtensionTitle",
                defaultMessage: "Get 30 more days of Plus, free",
              })),
              (a[0] = e))
            : (e = a[0]),
          e
        )
      }
      let c = Math.ceil((s.expiresAt - o) / 864e5)
      return (
        a[1] !== c
          ? ((t =
              c <= 1
                ? (0, n.jsx)(B.A, {
                    id: "AccountPaymentModal.noPaymentTrialEndsTodayTitle",
                    defaultMessage: "Your trial ends today.<br></br>Keep access to ChatGPT Plus.",
                    values: { br: ev },
                  })
                : (0, n.jsx)(B.A, {
                    id: "AccountPaymentModal.noPaymentTrialEndingTitle",
                    defaultMessage: "Your trial is ending in {days} days.<br></br>Keep access to ChatGPT Plus.",
                    values: { days: c, br: eb },
                  })),
            (a[1] = c),
            (a[2] = t))
          : (t = a[2]),
        t
      )
    }
    function eb() {
      return (0, n.jsx)("br", {})
    }
    function ev() {
      return (0, n.jsx)("br", {})
    }
    function eP(e) {
      let t,
        a = (0, i.c)(2),
        { trial: s } = e
      return (
        a[0] !== s.canExtend
          ? ((t = s.canExtend
              ? (0, n.jsx)(B.A, { id: "AccountPaymentModal.extendNoPaymentTrial", defaultMessage: "Extend free trial" })
              : (0, n.jsx)(B.A, {
                  id: "AccountPaymentModal.upgradeNoPaymentTrial",
                  defaultMessage: "Upgrade to Plus",
                })),
            (a[0] = s.canExtend),
            (a[1] = t))
          : (t = a[1]),
        t
      )
    }
    var e_ = a("Bj0d"),
      eA = a("PXhB")
    function ew(e) {
      let t,
        a,
        s,
        l,
        r,
        o,
        c,
        u,
        d = (0, i.c)(25),
        { value: g, amount: p, tabular: m, reducedMotion: h } = e,
        f = void 0 === m || m,
        { locale: x } = (0, D.A)()
      if (d[0] !== x) {
        let e = new Intl.NumberFormat(x, { useGrouping: !1 })
        ;((t = Array.from({ length: 10 }, (t, a) => e.format(a))), (d[0] = x), (d[1] = t))
      } else t = d[1]
      let y = t
      if (d[2] !== p || d[3] !== y || d[4] !== x || d[5] !== h || d[6] !== f || d[7] !== g) {
        let e = Array.from(g),
          t = new Set(new Intl.NumberFormat(x).formatToParts(12345.6).filter(ej).map(eM)),
          i = []
        for (let [a, n] of e.entries()) {
          let s = i.at(-1),
            l = y.includes(n) || (s?.numeric === !0 && t.has(n) && y.includes(e[a + 1] ?? ""))
          s?.numeric === l ? (s.text = s.text + n) : i.push({ numeric: l, text: n })
        }
        let c = e.filter((e) => y.includes(e)).length,
          u = f ? "tabular-nums" : "proportional-nums"
        ;(d[13] !== u ? ((r = (0, b.A)("inline-grid align-bottom", u)), (d[13] = u), (d[14] = r)) : (r = d[14]),
          d[15] !== g
            ? ((o = (0, n.jsx)("span", { className: "sr-only", children: g })), (d[15] = g), (d[16] = o))
            : (o = d[16]),
          (a = "whitespace-pre"),
          (s = "true"),
          (l = i.map((e, t) =>
            e.numeric
              ? (0, n.jsx)(
                  "span",
                  {
                    dir: "ltr",
                    className: "inline-flex",
                    children: Array.from(e.text).map((e) => {
                      let t = y.indexOf(e)
                      return t < 0
                        ? e
                        : ((c -= 1),
                          (0, n.jsx)(
                            eC,
                            { digit: t, digits: y, instant: h || null == p, tabular: f },
                            `${y.join("")}-${c}`,
                          ))
                    }),
                  },
                  t,
                )
              : e.text,
          )),
          (d[2] = p),
          (d[3] = y),
          (d[4] = x),
          (d[5] = h),
          (d[6] = f),
          (d[7] = g),
          (d[8] = a),
          (d[9] = s),
          (d[10] = l),
          (d[11] = r),
          (d[12] = o))
      } else ((a = d[8]), (s = d[9]), (l = d[10]), (r = d[11]), (o = d[12]))
      return (
        d[17] !== a || d[18] !== s || d[19] !== l
          ? ((c = (0, n.jsx)("span", { className: a, "aria-hidden": s, children: l })),
            (d[17] = a),
            (d[18] = s),
            (d[19] = l),
            (d[20] = c))
          : (c = d[20]),
        d[21] !== r || d[22] !== o || d[23] !== c
          ? ((u = (0, n.jsxs)("span", { className: r, children: [o, c] })),
            (d[21] = r),
            (d[22] = o),
            (d[23] = c),
            (d[24] = u))
          : (u = d[24]),
        u
      )
    }
    function eM(e) {
      return e.value
    }
    function ej(e) {
      return "group" === e.type || "decimal" === e.type
    }
    function eC(e) {
      let t,
        a,
        s,
        l,
        r,
        o,
        c,
        u = (0, i.c)(16),
        { digit: d, digits: g, instant: p, tabular: m } = e,
        h = (0, k.useRef)(null),
        f = (0, k.useRef)(null)
      ;(u[0] !== d || u[1] !== p
        ? ((t = () => {
            let e = f.current,
              t = p || null == e ? 0 : 400 + 24 * Math.min(Math.abs(d - e), 4)
            ;(h.current?.style.setProperty("--roll-duration", `${t}ms`),
              h.current?.style.setProperty("--digit", `${d}`),
              (f.current = d))
          }),
          (a = [d, p]),
          (u[0] = d),
          (u[1] = p),
          (u[2] = t),
          (u[3] = a))
        : ((t = u[2]), (a = u[3])),
        (0, k.useLayoutEffect)(t, a))
      let x = !m && "proportionalDigit-Drs53a"
      u[4] !== x ? ((s = (0, b.A)("digit-a5cpBH", x)), (u[4] = x), (u[5] = s)) : (s = u[5])
      let y = g[d]
      return (
        u[6] !== y
          ? ((l = (0, n.jsx)("span", { className: "digitWidth-JzGGLG", children: y })), (u[6] = y), (u[7] = l))
          : (l = u[7]),
        u[8] !== g ? ((r = g.map(ek)), (u[8] = g), (u[9] = r)) : (r = u[9]),
        u[10] !== r
          ? ((o = (0, n.jsx)("span", { ref: h, className: "track-yhF9zX", children: r })), (u[10] = r), (u[11] = o))
          : (o = u[11]),
        u[12] !== s || u[13] !== l || u[14] !== o
          ? ((c = (0, n.jsxs)("span", { className: s, children: [l, o] })),
            (u[12] = s),
            (u[13] = l),
            (u[14] = o),
            (u[15] = c))
          : (c = u[15]),
        c
      )
    }
    function ek(e) {
      return (0, n.jsx)("span", { children: e }, e)
    }
    var eS = a("y0jS"),
      eI = a("HqZu")
    function eE(e) {
      let t,
        a,
        s,
        l,
        r,
        o,
        c,
        u,
        d,
        g,
        p,
        m,
        h,
        f,
        x,
        y,
        b,
        v,
        P = (0, i.c)(72),
        { value: _, onChange: A, label: w, modal: M, controls: j } = e,
        C = void 0 !== M && M,
        { Popup: S, Root: I, Trigger: E, Input: R, List: O, Item: T } = j,
        N = (0, D.A)(),
        [L, F] = (0, k.useState)(!1),
        [U, B] = (0, k.useState)("")
      P[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (e) => {
            ;(F(e), e || B(""))
          }),
          (P[0] = t))
        : (t = P[0])
      let G = t
      P[1] !== N || P[2] !== w
        ? ((a = w ?? N.formatMessage({ id: "pricing.countrySelector.label", defaultMessage: "Country or region" })),
          (P[1] = N),
          (P[2] = w),
          (P[3] = a))
        : (a = P[3])
      let W = a
      if (
        P[4] !== R ||
        P[5] !== T ||
        P[6] !== O ||
        P[7] !== S ||
        P[8] !== I ||
        P[9] !== E ||
        P[10] !== N ||
        P[11] !== W ||
        P[12] !== C ||
        P[13] !== A ||
        P[14] !== L ||
        P[15] !== U ||
        P[16] !== _
      ) {
        let e, t, a, i, x, y
        ;(P[29] !== N
          ? ((e = (e) => ({ code: e, label: N.formatDisplayName(e, { type: "region" }) ?? e })),
            (P[29] = N),
            (P[30] = e))
          : (e = P[30]),
          P[31] !== N.locale || P[32] !== U
            ? ((t = (e) => {
                let { code: t, label: a } = e
                return `${t} ${a}`.toLocaleLowerCase(N.locale).includes(U.trim().toLocaleLowerCase(N.locale))
              }),
              (P[31] = N.locale),
              (P[32] = U),
              (P[33] = t))
            : (t = P[33]),
          P[34] !== N.locale
            ? ((a = (e, t) => e.label.localeCompare(t.label, N.locale)), (P[34] = N.locale), (P[35] = a))
            : (a = P[35]))
        let b = eI.qo.map(e).filter(t).sort(a)
        ;((r = S),
          (f = L),
          (o = G),
          (c = C),
          (u = "menuWide"),
          P[36] !== N || P[37] !== _
            ? ((i = N.formatDisplayName(_, { type: "region" })), (P[36] = N), (P[37] = _), (P[38] = i))
            : (i = P[38]),
          P[39] !== E || P[40] !== W || P[41] !== i
            ? ((d = (0, n.jsx)(E, { "aria-label": W, children: i })),
              (P[39] = E),
              (P[40] = W),
              (P[41] = i),
              (P[42] = d))
            : (d = P[42]),
          (l = I),
          (m = W),
          P[43] !== N
            ? ((x = N.formatMessage({ id: "pricing.countrySelector.search", defaultMessage: "Search countries" })),
              (P[43] = N),
              (P[44] = x))
            : (x = P[44]),
          P[45] !== R || P[46] !== U || P[47] !== x
            ? ((h = (0, n.jsx)(R, { value: U, onValueChange: B, placeholder: x })),
              (P[45] = R),
              (P[46] = U),
              (P[47] = x),
              (P[48] = h))
            : (h = P[48]),
          (p = "max-h-64 overflow-y-auto"),
          (s = O),
          P[49] !== T || P[50] !== A || P[51] !== _
            ? ((y = (e) => {
                let { code: t, label: a } = e
                return (0, n.jsx)(
                  T,
                  {
                    value: t,
                    onSelect: () => {
                      ;(t !== _ && A(t), G(!1))
                    },
                    children: a,
                  },
                  t,
                )
              }),
              (P[49] = T),
              (P[50] = A),
              (P[51] = _),
              (P[52] = y))
            : (y = P[52]),
          (g = b.map(y)),
          (P[4] = R),
          (P[5] = T),
          (P[6] = O),
          (P[7] = S),
          (P[8] = I),
          (P[9] = E),
          (P[10] = N),
          (P[11] = W),
          (P[12] = C),
          (P[13] = A),
          (P[14] = L),
          (P[15] = U),
          (P[16] = _),
          (P[17] = s),
          (P[18] = l),
          (P[19] = r),
          (P[20] = o),
          (P[21] = c),
          (P[22] = u),
          (P[23] = d),
          (P[24] = g),
          (P[25] = p),
          (P[26] = m),
          (P[27] = h),
          (P[28] = f))
      } else
        ((s = P[17]),
          (l = P[18]),
          (r = P[19]),
          (o = P[20]),
          (c = P[21]),
          (u = P[22]),
          (d = P[23]),
          (g = P[24]),
          (p = P[25]),
          (m = P[26]),
          (h = P[27]),
          (f = P[28]))
      return (
        P[53] !== s || P[54] !== g
          ? ((x = (0, n.jsx)(s, { children: g })), (P[53] = s), (P[54] = g), (P[55] = x))
          : (x = P[55]),
        P[56] !== x || P[57] !== p
          ? ((y = (0, n.jsx)("div", { className: p, children: x })), (P[56] = x), (P[57] = p), (P[58] = y))
          : (y = P[58]),
        P[59] !== l || P[60] !== y || P[61] !== m || P[62] !== h
          ? ((b = (0, n.jsxs)(l, { label: m, children: [h, y] })),
            (P[59] = l),
            (P[60] = y),
            (P[61] = m),
            (P[62] = h),
            (P[63] = b))
          : (b = P[63]),
        P[64] !== r || P[65] !== o || P[66] !== c || P[67] !== u || P[68] !== d || P[69] !== b || P[70] !== f
          ? ((v = (0, n.jsx)(r, {
              open: f,
              onOpenChange: o,
              modal: c,
              contentWidth: u,
              triggerButton: d,
              children: b,
            })),
            (P[64] = r),
            (P[65] = o),
            (P[66] = c),
            (P[67] = u),
            (P[68] = d),
            (P[69] = b),
            (P[70] = f),
            (P[71] = v))
          : (v = P[71]),
        v
      )
    }
    var eR = a("ZZgR"),
      eO = a("QyE3")
    let eT = {
      Popup: eR.A,
      Root: eR.G.Root,
      Trigger: function (e) {
        let t,
          a = (0, i.c)(2)
        return (
          a[0] !== e
            ? ((t = (0, n.jsx)(eO.vg, { ...e, color: "outlineSurfaceRaised" })), (a[0] = e), (a[1] = t))
            : (t = a[1]),
          t
        )
      },
      Input: eR.G.Input,
      List: eR.G.List,
      Item: eR.G.Item,
    }
    function eN(e) {
      let t,
        a,
        s,
        l,
        r = (0, i.c)(9)
      r[0] !== e ? (({ className: t, ...a } = e), (r[0] = e), (r[1] = t), (r[2] = a)) : ((t = r[1]), (a = r[2]))
      let o = (0, ei.Ou)("3573128711")
      r[3] !== o ? ((s = o.get("enabled", !1)), (r[3] = o), (r[4] = s)) : (s = r[4])
      let c = s
      return (
        r[5] !== t || r[6] !== c || r[7] !== a
          ? ((l = c ? null : (0, n.jsx)("div", { className: t, children: (0, n.jsx)(eE, { ...a, controls: eT }) })),
            (r[5] = t),
            (r[6] = c),
            (r[7] = a),
            (r[8] = l))
          : (l = r[8]),
        l
      )
    }
    var eL = a("AfVr"),
      eF = a("hrwi"),
      eU = a("hXxx"),
      eD = a("cntB")
    function eB(e) {
      let t,
        a,
        s,
        l,
        r,
        o,
        c,
        u = (0, i.c)(23),
        { debugEnabled: d, visible: g, userId: p } = e,
        m = (0, k.useRef)(null),
        h = (0, eD.W)(m),
        f = (0, F.Ul)(e_.C),
        x = (0, J.U)("(prefers-reduced-motion: reduce), (forced-colors: active)"),
        y = g && f && h && !x,
        { client: v, getLayer: P, isLoading: _ } = (0, ei.cn)()
      u[0] !== v || u[1] !== d || u[2] !== P || u[3] !== _ || u[4] !== y || u[5] !== p
        ? ((t =
            y && null == d && !_ && null != p && v.getContext().user.userID === p
              ? P(eh.aS, { disableExposureLog: !0 })
              : null),
          (a = d ?? t?.get("enable_plus_shimmer", !1) ?? !1),
          (u[0] = v),
          (u[1] = d),
          (u[2] = P),
          (u[3] = _),
          (u[4] = y),
          (u[5] = p),
          (u[6] = t),
          (u[7] = a))
        : ((t = u[6]), (a = u[7]))
      let A = a,
        w = (0, k.useRef)(null)
      ;(u[8] !== v || u[9] !== A || u[10] !== P || u[11] !== t || u[12] !== p
        ? ((s = () => {
            if (null == t || "visible" !== document.visibilityState || v.getContext().user.userID !== p) return
            let e = JSON.stringify([p, t.ruleID, t.groupName, A])
            if (w.current === e) return
            let a = P(eh.aS, { disableExposureLog: !0 })
            a.ruleID === t.ruleID &&
              a.groupName === t.groupName &&
              a.get("enable_plus_shimmer", !1) === A &&
              (P(eh.aS).get("enable_plus_shimmer", !1), (w.current = e))
          }),
          (l = [v, A, P, t, p]),
          (u[8] = v),
          (u[9] = A),
          (u[10] = P),
          (u[11] = t),
          (u[12] = p),
          (u[13] = s),
          (u[14] = l))
        : ((s = u[13]), (l = u[14])),
        (0, k.useEffect)(s, l))
      let M = A && !x && "glow-YGQinO"
      return (
        u[15] !== M ? ((r = (0, b.A)("frame-hNsSuF", M)), (u[15] = M), (u[16] = r)) : (r = u[16]),
        u[17] !== A || u[18] !== y
          ? ((o = A && y && (0, n.jsx)("span", { className: "sweep-La5YwG" })), (u[17] = A), (u[18] = y), (u[19] = o))
          : (o = u[19]),
        u[20] !== r || u[21] !== o
          ? ((c = (0, n.jsx)("span", {
              "aria-hidden": "true",
              "data-pricing-plus-shimmer": "",
              ref: m,
              className: r,
              children: o,
            })),
            (u[20] = r),
            (u[21] = o),
            (u[22] = c))
          : (c = u[22]),
        c
      )
    }
    let eG = (0, _.YK)({
        personalized: { id: "pricing.comparison.plus.tagline.personalized", defaultMessage: "Personalized AI" },
        personal: { id: "pricing.comparison.plus.tagline.personal", defaultMessage: "Your personal AI" },
        lifeAndWork: { id: "pricing.comparison.plus.tagline.lifeAndWork", defaultMessage: "Built for life and work." },
        tasks: { id: "pricing.comparison.plus.tagline.tasks", defaultMessage: "Hand off tasks and get things done." },
        proactive: {
          id: "pricing.comparison.plus.tagline.proactive",
          defaultMessage: "Proactive help that builds on past chats.",
        },
      }),
      eW = new Map([
        ["variant_1", { headline: eG.personalized, summary: eG.lifeAndWork }],
        ["variant_2", { headline: eG.personal, summary: eG.tasks }],
        ["variant_3", { headline: eG.personal, summary: eG.proactive }],
      ])
    var ez = a("L1kM"),
      eK = a("pNGi")
    let eV = (0, _.YK)({
        freeChat: { id: "pricing.verbCopy.freeChat", defaultMessage: "Send unlimited text-only messages" },
        freeImages: { id: "pricing.verbCopy.freeImages", defaultMessage: "Try image creation" },
        freeAds: { id: "pricing.verbCopy.freeAds", defaultMessage: "Keep free access with ads" },
        goChat: { id: "pricing.verbCopy.goChat", defaultMessage: "Send more messages with attachments" },
        goVoice: { id: "pricing.verbCopy.goVoice", defaultMessage: "Spend more time chatting by voice" },
        goAds: { id: "pricing.verbCopy.goAds", defaultMessage: "Keep low-cost access with ads" },
        plusMemory: { id: "pricing.verbCopy.plusMemory", defaultMessage: "Save more memories and 20 GB of files" },
        proModel: { id: "pricing.verbCopy.proModel", defaultMessage: "Tackle your hardest tasks with Astra Pro" },
        proMemory: { id: "pricing.verbCopy.proMemory", defaultMessage: "Save the most memories and 100 GB of files" },
        proImages: { id: "pricing.verbCopy.proImages", defaultMessage: "Create images faster" },
        limitedMemoryAndStorage: {
          id: "pricing.verbCopy.limitedMemoryAndStorage",
          defaultMessage: "Save files and recall details, with limits",
        },
        limitedVoice: { id: "pricing.verbCopy.limitedVoice", defaultMessage: "Talk with ChatGPT, with limits" },
        moreMemoryAndStorage: {
          id: "pricing.verbCopy.moreMemoryAndStorage",
          defaultMessage: "Save more files and remember more details",
        },
        advancedModels: {
          id: "pricing.verbCopy.advancedModels",
          defaultMessage: "Tackle complex projects with advanced models",
        },
        higherQualityImages: {
          id: "pricing.verbCopy.higherQualityImages",
          defaultMessage: "Create more images, with higher quality",
        },
        actions: { id: "pricing.verbCopy.actions", defaultMessage: "Delegate work across your apps and files" },
        coding: { id: "pricing.verbCopy.coding", defaultMessage: "Automate coding tasks with Codex" },
        financeAndAnalysis: {
          id: "pricing.verbCopy.financeAndAnalysis",
          defaultMessage: "Understand your spending and investments",
        },
        noAds: { id: "pricing.verbCopy.noAds", defaultMessage: "Use ChatGPT without ads" },
        dot: { id: "pricing.verbCopy.dot", defaultMessage: "Hand off work to your always-on dot" },
        moreUsage: { id: "pricing.verbCopy.moreUsage", defaultMessage: "Run more Codex tasks and agent workflows" },
        moreImages: { id: "pricing.verbCopy.moreImages", defaultMessage: "Create more images" },
        projects: { id: "pricing.verbCopy.projects", defaultMessage: "Keep more files and chats together in projects" },
        earlyAccess: { id: "pricing.verbCopy.earlyAccess", defaultMessage: "Try new tools and models early" },
      }),
      eZ = new Map([
        [d.op.freeLimitedChat.id, eV.freeChat],
        [d.op.freeLimitedImages.id, eV.freeImages],
        [d.op.goExpandedChat.id, eV.goChat],
        [d.op.goExpandedVoice.id, eV.goVoice],
        [d.op.plusMemoryAndStorage.id, eV.plusMemory],
        [d.op.proFrontierModel.id, eV.proModel],
        [d.We.frontierModels.id, eV.proModel],
        [d.op.proMemoryAndStorage.id, eV.proMemory],
        [d.We.memoryAndStorage.id, eV.proMemory],
        [d.op.limitedMemoryAndStorage.id, eV.limitedMemoryAndStorage],
        [d.op.freeLimitedVoice.id, eV.limitedVoice],
        [d.op.goIncreasedMemoryAndStorage.id, eV.moreMemoryAndStorage],
        [d.op.plusAdvancedIntelligence.id, eV.advancedModels],
        [d.op.plusHigherQualityImages.id, eV.higherQualityImages],
        [d.op.plusWorkAgent.id, eV.actions],
        [d.op.plusCodex.id, eV.coding],
        [d.op.plusFinanceAndAnalysis.id, eV.financeAndAnalysis],
        [d.op.noAds.id, eV.noAds],
        [d.We.assistant.id, eV.dot],
        [d.We.standardUsage.id, eV.moreUsage],
        [d.We.summaryUsage.id, eV.moreUsage],
        [d.op.goExpandedImages.id, eV.moreImages],
        [d.op.plusProjects.id, eV.projects],
        [d.op.proEarlyAccess.id, eV.earlyAccess],
        [d.We.earlyAccess.id, eV.earlyAccess],
      ])
    function eq(e, t, a) {
      if (t && e.id === d.op.adSupported.id) {
        if ("free" === a) return eV.freeAds
        if ("go" === a) return eV.goAds
      }
      return t && null != e.id ? (eZ.get(e.id) ?? e) : e
    }
    let eH = eV.proImages,
      eY = (0, T.a)({
        name: "brain-extra-high-regular-20",
        canvas: {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          frame: { x: 0, y: 0, width: 20, height: 20 },
          inkBounds: { x: 1.625, y: 1.625, width: 16.749023, height: 16.75 },
          visualBounds: { x: 1.625, y: 1.625, width: 16.749023, height: 16.75 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 1.625, y: 1.625, width: 16.749023, height: 16.75 },
          center: { x: 9.999512, y: 10 },
          insets: { top: 1.625, right: 1.625977, bottom: 1.625, left: 1.625 },
          anchors: { frame: { x: 10, y: 10 }, ink: { x: 9.999512, y: 10 }, foreground: { x: 9.999512, y: 10 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M12.5 1.625c0.8125-0.01562 1.64063 0.25 2.29688 0.79688 0.53125 0.45312 0.89062 1.0625 1.03125 1.8125 2.32812 0.79687 3.25 3.70312 1.9375 5.71875 0.42187 0.64062 0.625 1.39062 0.60937 2.14062 0 0.01563 0 0.03125 0 0.0625 0 0.46875-0.10937 0.9375-0.29687 1.34375-0.3125 0.78125-0.89063 1.48438-1.70313 1.90625-0.51562 1.70313-1.92187 2.8125-3.4375 2.95313-0.8125 0.07812-1.65625-0.125-2.35937-0.6875-0.20313-0.15625-0.40625-0.35938-0.57813-0.57813-0.17187 0.21875-0.375 0.42188-0.57812 0.57813-0.70313 0.5625-1.54688 0.76562-2.35938 0.6875-1.51562-0.14063-2.92187-1.25-3.4375-2.95313-1.25-0.65625-1.95312-1.9375-2-3.25 0-0.03125 0-0.04687 0-0.07812 0-0.07813 0-0.15625 0-0.21875 0.03125-0.67188 0.23438-1.32813 0.60938-1.90625-1.3125-2.01563-0.39063-4.92188 1.9375-5.71875 0.14062-0.75 0.5-1.35938 1.03125-1.8125 0.65625-0.54688 1.48437-0.8125 2.29687-0.79688 0.8125 0.01563 1.64063 0.28125 2.29688 0.84375 0.0625 0.0625 0.14062 0.14063 0.20312 0.20313 0.0625-0.0625 0.14063-0.14063 0.20313-0.20313 0.65625-0.5625 1.48437-0.82812 2.29687-0.84375zM7.48438 3.375c-0.45313 0-0.85938 0.14063-1.14063 0.375-0.28125 0.23438-0.48437 0.59375-0.48437 1.15625 0 0.46875-0.34375 0.82813-0.76563 0.90625-1.375 0.20313-2.07812 1.76563-1.53125 2.95313 0.5625-0.3125 1.1875-0.48438 1.85938-0.48438 0.48437 0 0.875 0.39063 0.875 0.875 0 0.48438-0.39063 0.875-0.875 0.875-1.125 0-2.03125 0.89063-2.04688 2.01563 0.01563 0.78125 0.45313 1.5625 1.23438 1.89062 0.3125 0.14063 0.5625 0.42188 0.64062 0.76563 0.26563 1.17187 1.15625 1.84375 1.98438 1.92187 0.39062 0.03125 0.78125-0.07812 1.09375-0.32812 0.3125-0.23438 0.625-0.67188 0.79687-1.39063v-1.29687c-0.35937 0.15625-0.75 0.25-1.17187 0.25-0.96875 0-1.82813-0.48438-2.35938-1.20313-0.28125-0.39062-0.20312-0.9375 0.1875-1.21875 0.39063-0.29687 0.9375-0.20312 1.21875 0.1875 0.21875 0.29688 0.5625 0.48438 0.95313 0.48438 0.64062 0 1.15625-0.51563 1.17187-1.15625v-2.29688c-0.01562-0.625-0.53125-1.14062-1.17187-1.14062-0.26563 0-0.5 0.07812-0.70313 0.23437-0.375 0.28125-0.9375 0.20313-1.21875-0.1875-0.28125-0.39062-0.20312-0.9375 0.1875-1.23437 0.48438-0.34375 1.07813-0.5625 1.73438-0.5625 0.42187 0 0.8125 0.09375 1.17187 0.25v-1.04688c0-0.5625-0.21875-0.9375-0.48437-1.1875-0.29688-0.25-0.71875-0.40625-1.15625-0.40625zM12.51563 3.375c-0.4375 0-0.85938 0.15625-1.15625 0.40625-0.23438 0.21875-0.4375 0.53125-0.46875 0.98438l-0.01563 0.20312v3.28125c0.35938-0.15625 0.75-0.25 1.17188-0.25 0.96875 0 1.82812 0.48438 2.35937 1.20313 0.28125 0.39062 0.20313 0.9375-0.1875 1.21875-0.39062 0.29687-0.9375 0.20312-1.21875-0.1875-0.21875-0.29688-0.5625-0.48438-0.95312-0.48438-0.64063 0-1.17188 0.53125-1.17188 1.17188 0 0 0 0 0 0.01562 0 0 0 0.01563 0 0.03125v3.9375c0.17188 0.71875 0.48438 1.15625 0.79688 1.39063 0.3125 0.25 0.70312 0.35937 1.09375 0.32812 0.65625-0.0625 1.34375-0.5 1.73437-1.25-1.53125-0.26562-2.70312-1.60937-2.70312-3.21875 0-0.48437 0.39062-0.875 0.875-0.875 0.48437 0 0.875 0.39063 0.875 0.875 0 0.84375 0.6875 1.53125 1.54687 1.53125 0.60938 0 1.125-0.35937 1.375-0.875 0.28125-0.70312 0.1875-1.53125-0.34375-2.14062-0.35937-0.42188-0.35937-1.04688 0-1.45313 0.85938-0.98437 0.53125-2.5-0.48437-3.14062-0.3125 0.73437-0.875 1.32812-1.57813 1.6875-0.4375 0.21875-0.95312 0.04687-1.17187-0.39063-0.21875-0.4375-0.04688-0.95312 0.39062-1.17187 0.48438-0.25 0.8125-0.73438 0.85938-1.29688 0-0.5625-0.20313-0.92187-0.48438-1.15625-0.28125-0.23437-0.6875-0.375-1.14062-0.375z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
        ],
      }),
      eX = (0, T.a)({
        name: "brain-high-regular-20",
        canvas: {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          frame: { x: 0, y: 0, width: 20, height: 20 },
          inkBounds: { x: 1.625, y: 1.625, width: 16.765625, height: 16.75 },
          visualBounds: { x: 1.625, y: 1.625, width: 16.765625, height: 16.75 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 1.625, y: 1.625, width: 16.765625, height: 16.75 },
          center: { x: 10.007813, y: 10 },
          insets: { top: 1.625, right: 1.609375, bottom: 1.625, left: 1.625 },
          anchors: { frame: { x: 10, y: 10 }, ink: { x: 10.007813, y: 10 }, foreground: { x: 10.007813, y: 10 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M12.5 1.625c0.8125-0.01562 1.64063 0.25 2.29688 0.79688 0.53125 0.45312 0.89062 1.0625 1.03125 1.8125 2.32812 0.79687 3.25 3.70312 1.9375 5.71875 0.39062 0.57812 0.57812 1.25 0.60937 1.92187 0 0.0625 0.01563 0.125 0.01563 0.1875 0 0.42188-0.07813 0.82813-0.21875 1.20313-0.29688 0.89062-0.90625 1.67187-1.79688 2.14062-0.51562 1.70313-1.92187 2.8125-3.4375 2.95313-0.8125 0.07812-1.65625-0.125-2.35937-0.6875-0.20313-0.15625-0.40625-0.35938-0.57813-0.57813-0.17187 0.21875-0.375 0.42188-0.57812 0.57813-0.70313 0.5625-1.54688 0.76562-2.35938 0.6875-1.51562-0.14063-2.92187-1.25-3.4375-2.95313-1.25-0.65625-1.95312-1.9375-2-3.25 0-0.03125 0-0.04687 0-0.07812 0-0.07813 0-0.15625 0-0.21875 0.03125-0.67188 0.23438-1.32813 0.60938-1.90625-1.3125-2.01563-0.39063-4.92188 1.9375-5.71875 0.14062-0.75 0.5-1.35938 1.03125-1.8125 0.65625-0.54688 1.48437-0.8125 2.29687-0.79688 0.8125 0.01563 1.64063 0.28125 2.29688 0.84375 0.0625 0.0625 0.14062 0.14063 0.20312 0.20313 0.0625-0.0625 0.14063-0.14063 0.20313-0.20313 0.65625-0.5625 1.48437-0.82812 2.29687-0.84375zM7.48438 3.375c-0.45313 0-0.85938 0.14063-1.14063 0.375-0.28125 0.23438-0.48437 0.59375-0.48437 1.15625 0 0.46875-0.34375 0.82813-0.76563 0.90625-1.375 0.20313-2.07812 1.76563-1.53125 2.95313 0.5625-0.3125 1.1875-0.48438 1.85938-0.48438 0.48437 0 0.875 0.39063 0.875 0.875 0 0.48438-0.39063 0.875-0.875 0.875-1.125 0-2.03125 0.89063-2.04688 2.01563 0.01563 0.78125 0.45313 1.5625 1.23438 1.89062 0.3125 0.14063 0.5625 0.42188 0.64062 0.76563 0.26563 1.17187 1.15625 1.84375 1.98438 1.92187 0.39062 0.03125 0.78125-0.07812 1.09375-0.32812 0.3125-0.23438 0.625-0.67188 0.79687-1.39063v-1.29687c-0.35937 0.15625-0.75 0.25-1.17187 0.25-0.96875 0-1.82813-0.48438-2.35938-1.20313-0.28125-0.39062-0.20312-0.9375 0.1875-1.21875 0.39063-0.29687 0.9375-0.20312 1.21875 0.1875 0.21875 0.29688 0.5625 0.48438 0.95313 0.48438 0.64062 0 1.15625-0.51563 1.17187-1.15625v-2.26563c0-0.64062-0.53125-1.17187-1.17187-1.17187-0.48438 0-0.875-0.39063-0.875-0.875 0-0.48438 0.39062-0.875 0.875-0.875 0.42187 0 0.8125 0.09375 1.17187 0.25v-1.04688c0-0.5625-0.21875-0.9375-0.48437-1.1875-0.29688-0.25-0.71875-0.40625-1.15625-0.40625zM12.51563 3.375c-0.4375 0-0.85938 0.15625-1.15625 0.40625-0.23438 0.21875-0.4375 0.53125-0.46875 0.98438l-0.01563 0.20312v3.28125c0.35938-0.15625 0.75-0.25 1.17188-0.25 0.96875 0 1.82812 0.48438 2.35937 1.20313 0.28125 0.39062 0.20313 0.9375-0.1875 1.21875-0.39062 0.29687-0.9375 0.20312-1.21875-0.1875-0.21875-0.29688-0.5625-0.48438-0.95312-0.48438-0.64063 0-1.17188 0.53125-1.17188 1.17188 0 0 0 0 0 0.01562 0 0 0 0.01563 0 0.03125v3.9375c0.17188 0.71875 0.48438 1.15625 0.79688 1.39063 0.3125 0.25 0.70312 0.35937 1.09375 0.32812 0.64062-0.0625 1.34375-0.48437 1.73437-1.23437-0.65625-0.09375-1.25-0.39063-1.71875-0.79688-0.35937-0.32812-0.39062-0.875-0.07812-1.23437 0.32812-0.375 0.875-0.40625 1.23437-0.07813 0.29688 0.25 0.67188 0.40625 1.07813 0.40625 0.6875 0 1.26562-0.42187 1.5-1.01562 0.21875-0.67188 0.10937-1.4375-0.39063-2-0.35937-0.42188-0.35937-1.04688 0-1.45313 0.85938-0.98437 0.53125-2.5-0.48437-3.14062-0.3125 0.73437-0.875 1.32812-1.57813 1.6875-0.4375 0.21875-0.95312 0.04687-1.17187-0.39063-0.21875-0.4375-0.04688-0.95312 0.39062-1.17187 0.48438-0.25 0.8125-0.73438 0.85938-1.29688 0-0.5625-0.20313-0.92187-0.48438-1.15625-0.28125-0.23437-0.6875-0.375-1.14062-0.375z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
        ],
      })
    var eQ = a("tYqy"),
      e$ = a("hk7Y"),
      eJ = a("zq35"),
      e0 = a("O4RV")
    let e1 = (0, e0.bU)(e$.v),
      e2 = (0, e0.bU)(eQ.n),
      e5 = (0, e0.bU)(eX),
      e3 = (0, e0.bU)(eY),
      e8 = (0, e0.bU)(eJ.$),
      e7 = new Map([
        [d.op.limitedMemoryAndStorage.id, e2],
        [d.op.goIncreasedMemoryAndStorage.id, e2],
        [d.op.plusMemoryAndStorage.id, e5],
        [d.op.proMemoryAndStorage.id, e3],
        [d.We.memoryAndStorage.id, e3],
        [d.op.goExpandedImages.id, e8],
        [d.op.plusHigherQualityImages.id, e1],
      ])
    var e6 = a("ORtI"),
      e4 = a("FuzG")
    let e9 = "https://help.openai.com/collections/3943089-billing",
      te = "Dots",
      tt = (0, _.YK)({
        benefit: {
          id: "pricing.comparison.dots.proactiveAssistant.brandName",
          defaultMessage: "{dots}, your proactive assistant",
        },
      }),
      ta = (0, _.YK)({
        footer: {
          id: "pricing.comparison.adsHelp",
          defaultMessage: "This plan may include ads. <link>Learn more</link>",
        },
        inline: { id: "pricing.comparison.inlineGoAdsHelp", defaultMessage: "Ad supported <link>Learn more</link>" },
        inlineVerb: {
          id: "pricing.comparison.inlineGoAdsVerbHelp",
          defaultMessage: "Keep low-cost access with ads <link>Learn more</link>",
        },
      })
    function tn(e) {
      let t,
        a = (0, i.c)(3),
        { icon: s, highlighted: l } = e,
        r = void 0 !== l && l ? "var(--icon-accent)" : "var(--text-tertiary)"
      return (
        a[0] !== s || a[1] !== r
          ? ((t = (0, n.jsx)(s, { "aria-hidden": "true", className: "size-5 shrink-0", color: r })),
            (a[0] = s),
            (a[1] = r),
            (a[2] = t))
          : (t = a[2]),
        t
      )
    }
    function ti(e) {
      let t,
        a,
        l,
        r,
        o,
        c,
        u,
        d,
        g,
        p,
        m,
        h,
        f,
        x,
        y = (0, i.c)(60)
      y[0] !== e
        ? (({ pricingLayout: a, presentation: t, excludePricingExperiments: r, ...l } = e),
          (y[0] = e),
          (y[1] = t),
          (y[2] = a),
          (y[3] = l),
          (y[4] = r))
        : ((t = y[1]), (a = y[2]), (l = y[3]), (r = y[4]))
      let b = void 0 !== r && r,
        { accountId: v, userId: P } = (0, V.As)(),
        _ = (0, F.Ul)(K.o8),
        A = (0, F.Ul)(et.xS),
        { client: w, getLayer: M, isLoading: j } = (0, ei.cn)(),
        { userID: C } = (0, ei.cB)(),
        k = null != v && t?.accountId === v && null != P && !j && C === P,
        S = (0, F.Ul)(e_.C) && (null == t || (t.accountId === v && t.visible)),
        I = !b && !1,
        R = I && l.currentPlan === es.x.FREE && void 0 !== a,
        O = (0, ei.Zj)("3600660324"),
        T = (0, ei.Zj)("2238071649"),
        N = null != v
      y[5] !== N ? ((o = { enabled: N }), (y[5] = N), (y[6] = o)) : (o = y[6])
      let { data: L, isSuccess: D } = (0, F._U)(z.sE, v, o)
      y[7] === Symbol.for("react.memo_cache_sentinel") ? ((c = { disableExposureLog: !0 }), (y[7] = c)) : (c = y[7])
      let B = (0, ei.Ou)("3950229590", c)
      y[8] !== l.offers ? ((u = Object.keys(l.offers ?? {})), (y[8] = l.offers), (y[9] = u)) : (u = y[9])
      let G = u.length > 0
      if (y[10] !== b || y[11] !== M || y[12] !== G) {
        let e = b ? null : M("3768341700", { disableExposureLog: !G })
        ;((d = G ? (e?.get("plus_free_trial_cta_copy_variant", "control") ?? "control") : "control"),
          (y[10] = b),
          (y[11] = M),
          (y[12] = G),
          (y[13] = d))
      } else d = y[13]
      let W = d,
        Z = (0, U.L7)((0, E.WT)(eK.Yt, v ?? "")),
        q = null == v ? void 0 : L?.accounts[v],
        H =
          q?.entitlement.has_active_subscription === !0 &&
          "chatgpt_no_payment_trial" === q.last_active_subscription.purchase_origin_platform,
        Y = R && null != l.pricingInfo ? a : null,
        X = !b && k && t?.eligibleForDowngradeCopy === !0,
        Q = I && t?.eligibleForCancelAnytime === !0,
        $ = I && t?.eligibleForShowProPlan === !0
      y[14] !== q || y[15] !== I || y[16] !== t?.eligibleForChurnedProPricing
        ? ((g =
            I &&
            t?.eligibleForChurnedProPricing === !0 &&
            (function (e) {
              if (null == e) return !1
              let { entitlement: t, last_active_subscription: a } = e
              return (
                "personal" === e.account.structure &&
                e.account.plan_type === es.x.FREE &&
                !0 === e.account.has_previously_paid_subscription &&
                !0 !== e.account.is_deactivated &&
                !0 !== e.account.is_trial &&
                !1 !== e.can_access_with_session &&
                !1 === t.has_active_subscription &&
                !0 !== t.is_delinquent &&
                null == t.trial &&
                null == t.scheduled_plan_change &&
                !1 === a.will_renew &&
                null != a.subscription_id &&
                !Object.values(e.eligible_promo_campaigns ?? {}).some((e) => e?.id) &&
                ["chatgptpro", "chatgptproplan", "chatgptprolite", "chatgptpromax"].includes(t.subscription_plan ?? "")
              )
            })(q)),
          (y[14] = q),
          (y[15] = I),
          (y[16] = t?.eligibleForChurnedProPricing),
          (y[17] = g))
        : (g = y[17])
      let J = I && t?.eligibleForGoIncrementality === !0,
        ee = I ? t?.onPresented : void 0,
        ea = I ? t?.onDefaultTabPresented : void 0
      ;(y[18] !== q?.account.structure || y[19] !== w
        ? ((p = () => {
            if (
              q?.account.structure !== "personal" ||
              !(0, s.bz)({
                minimumSeats: (0, s.A9)(),
                maxSeats: 200,
                getConfiguredSeatQuantities: () =>
                  w.getLayer("1945869247", { disableExposureLog: !0 }).get("default_seat_quantities", void 0),
              })
            )
              return
            let e = w.getLayer(eh.j9, { disableExposureLog: !0 }).get("default_billing_interval", void 0)
            return "month" === e || "year" === e ? e : void 0
          }),
          (y[18] = q?.account.structure),
          (y[19] = w),
          (y[20] = p))
        : (p = y[20]),
        y[21] !== B ? ((m = B.get("enabled_custom_checkout_for_team", !0)), (y[21] = B), (y[22] = m)) : (m = y[22]))
      let en = null != q
      ;(y[23] !== q || y[24] !== v || y[25] !== D || y[26] !== L || y[27] !== _ || y[28] !== P
        ? ((h =
            D && null != v && null != P && _ === P && L?.account_ordering.includes(v) && q?.account.account_id === v
              ? (0, eo.u)(q)
              : null),
          (y[23] = q),
          (y[24] = v),
          (y[25] = D),
          (y[26] = L),
          (y[27] = _),
          (y[28] = P),
          (y[29] = h))
        : (h = y[29]),
        y[30] !== q || y[31] !== Z ? ((f = (0, eK.c3)(q, Z)), (y[30] = q), (y[31] = Z), (y[32] = f)) : (f = y[32]))
      let el = q?.eligible_offers,
        er = q?.entitlement.has_active_subscription === !0 || q?.account.has_previously_paid_subscription === !0
      return (
        y[33] !== I ||
        y[34] !== A ||
        y[35] !== S ||
        y[36] !== b ||
        y[37] !== W ||
        y[38] !== H ||
        y[39] !== R ||
        y[40] !== l ||
        y[41] !== k ||
        y[42] !== O ||
        y[43] !== T ||
        y[44] !== $ ||
        y[45] !== g ||
        y[46] !== J ||
        y[47] !== ee ||
        y[48] !== ea ||
        y[49] !== p ||
        y[50] !== m ||
        y[51] !== en ||
        y[52] !== h ||
        y[53] !== f ||
        y[54] !== el ||
        y[55] !== er ||
        y[56] !== Y ||
        y[57] !== X ||
        y[58] !== Q
          ? ((x = (0, n.jsx)(ts, {
              ...l,
              businessStandardDotsAvailable: A,
              personalizedPresentation: Y,
              personalizedPricingTreatment: R,
              browserPresentation: I,
              disclosuresEligible: I,
              readyForPresentation: k,
              downgradeCopyEligible: X,
              cancelAnytimeEligible: Q,
              showProPlanEligible: $,
              churnedProPricingCandidate: g,
              goIncrementalityEligible: J,
              comparisonVisible: S,
              onPresented: ee,
              onDefaultTabPresented: ea,
              getDefaultBusinessBillingPeriod: p,
              excludePricingExperiments: b,
              freeTrialCtaVariant: W,
              showGo: O,
              showProlite: T,
              showPremiumSeats: m,
              isNoPaymentTrial: H,
              isAccountResolved: en,
              isBusinessTrialEligible: h,
              scheduledPlanChange: f,
              eligibleOffers: el,
              showBillingHelp: er,
            })),
            (y[33] = I),
            (y[34] = A),
            (y[35] = S),
            (y[36] = b),
            (y[37] = W),
            (y[38] = H),
            (y[39] = R),
            (y[40] = l),
            (y[41] = k),
            (y[42] = O),
            (y[43] = T),
            (y[44] = $),
            (y[45] = g),
            (y[46] = J),
            (y[47] = ee),
            (y[48] = ea),
            (y[49] = p),
            (y[50] = m),
            (y[51] = en),
            (y[52] = h),
            (y[53] = f),
            (y[54] = el),
            (y[55] = er),
            (y[56] = Y),
            (y[57] = X),
            (y[58] = Q),
            (y[59] = x))
          : (x = y[59]),
        x
      )
    }
    function ts(e) {
      let t,
        a,
        s,
        u,
        h,
        y,
        b,
        _,
        E,
        T,
        U,
        z,
        K,
        et,
        eo,
        eu,
        ed,
        ep,
        ex,
        eb,
        ev,
        e_,
        eM,
        ej,
        eC,
        ek,
        eI,
        eE,
        eR,
        eO,
        eT,
        eD,
        eG,
        eK,
        eV,
        eZ,
        eY,
        eX,
        eQ,
        e$,
        eJ,
        e0,
        e2,
        e5,
        e3,
        e8,
        ti,
        ts,
        tj,
        tC,
        tk,
        tS,
        tN = (0, i.c)(214),
        {
          excludePricingExperiments: tL,
          cancelAnytimeEligible: tF,
          downgradeCopyEligible: tU,
          showProPlanEligible: tD,
          churnedProPricingCandidate: tB,
          debug_churnedProPricing: tG,
          debug_showProPlanVariant: tW,
          goIncrementalityEligible: tz,
          debug_goIncrementalityVariant: tK,
          debug_simplifyDisclosures: tV,
          disclosuresEligible: tZ,
          debug_cancelAnytimePlacement: tq,
          readyForPresentation: tH,
          debug_pro200Ultrafast: tY,
          debug_plusTagline: tX,
          debug_verbCopyEnabled: tQ,
          immediatePresentation: t$,
          browserPresentation: tJ,
          comparisonVisible: t0,
          onPresented: t1,
          onDefaultTabPresented: t2,
          currentPlan: t5,
          onTabChange: t3,
          noPaymentTrial: t8,
          debug_noPaymentTrialNow: t7,
          isNoPaymentTrial: t6,
          isAccountResolved: t4,
          isBusinessTrialEligible: t9,
          isTrialAcquisition: ae,
          scheduledPlanChange: at,
          eligibleOffers: aa,
          defaultTab: an,
          highlightPlan: ai,
          defaultProPlan: as,
          proReviewPlan: al,
          defaultBillingPeriod: ar,
          getDefaultBusinessBillingPeriod: ao,
          loadingTargetPlan: ac,
          pricingInfo: au,
          countrySelector: ad,
          pricingUnavailable: ag,
          businessPricingUnavailable: ap,
          disabled: am,
          blockedUpgradeAction: ah,
          isSubscriptionScheduleLoading: af,
          showBusinessUpgrade: ax,
          onRetryPricing: ay,
          onBack: ab,
          onCtaClick: av,
          onRenewCurrentPlan: aP,
          onOpenExistingWorkspace: a_,
          showGo: aA,
          showProlite: aw,
          showPremiumSeats: aM,
          businessStandardDotsAvailable: aj,
          showStaticRejoinPlusCta: aC,
          showRejoinProCta: ak,
          showGoRejoinPlus: aS,
          freeTrialCtaVariant: aI,
          debug_businessBenefitsVariant: aE,
          debug_businessHolidayOffer: aR,
          debug_compactMobileTypography: aO,
          debug_showPlusCardShimmer: aT,
          showBillingHelp: aN,
          modal: aL,
          offers: aF,
          francePlusPricing: aU,
          explicitOfferPlan: aD,
          daysUntilPlanRenews: aB,
          goPlanChangeDate: aG,
          pricingSessionId: aW,
          paidPlanCtaMessage: az,
          forceAllPlans: aK,
          initiallyExpandPersonalPlans: aV,
          personalizedPresentation: aZ,
          personalizedPricingTreatment: aq,
        } = e,
        aH = void 0 !== tL && tL,
        aY = void 0 !== tB && tB,
        aX = void 0 !== tH && tH,
        aQ = void 0 !== tJ && tJ,
        a$ = void 0 === t0 || t0,
        aJ = void 0 !== t6 && t6,
        a0 = void 0 === t4 || t4,
        a1 = void 0 !== t9 && t9,
        a2 = void 0 === ae ? aJ : ae,
        a5 = void 0 === ac ? null : ac,
        a3 = void 0 !== ag && ag,
        a8 = void 0 !== ap && ap,
        a7 = void 0 !== am && am,
        a6 = void 0 !== af && af,
        a4 = void 0 !== ax && ax,
        a9 = void 0 === aA || aA,
        ne = void 0 !== aw && aw,
        nt = void 0 !== aM && aM,
        na = void 0 !== aC && aC,
        nn = void 0 !== ak && ak,
        ni = void 0 !== aS && aS,
        ns = void 0 === aI ? "control" : aI,
        nl = void 0 !== aN && aN,
        nr = void 0 !== aL && aL,
        no = void 0 !== aK && aK,
        nc = void 0 !== aV && aV,
        nu = void 0 !== aq && aq,
        nd = (0, F.gh)(en.u),
        ng = (0, V.As)(),
        [np] = (0, k.useState)(aZ),
        nm = (0, D.A)()
      tN[0] !== nm.locale ? ((t = new Intl.Locale(nm.locale)), (tN[0] = nm.locale), (tN[1] = t)) : (t = tN[1])
      let nh = "ko" === t.language,
        nf = (0, W.a)(),
        [nx, ny] = (0, k.useState)(null),
        [nb, nv] = (0, k.useState)(null),
        nP = t5 === es.x.FREE_WORKSPACE,
        n_ = (0, ef.m6)(t5)?.pricePlan
      tN[2] !== aF || tN[3] !== as
        ? ((a = null == as ? [es.x.PROLITE, es.x.PRO, es.x.PROMAX].find((e) => aF?.[e] != null) : void 0),
          (tN[2] = aF),
          (tN[3] = as),
          (tN[4] = a))
        : (a = tN[4])
      let nA = a,
        nw = aD === es.x.PROLITE || aD === es.x.PRO || aD === es.x.PROMAX ? aD : nA,
        nM = a0 && null != n_ && (!aJ || (0, f.tg)({ eligibleOffers: aa, planName: "chatgptpromax" })),
        nj = null == nw && nM,
        nC = as !== es.x.PROMAX || (nj && au?.monthlyAmounts.promax != null) ? as : void 0,
        nk = null != n_,
        nS = (0, ef.m6)(at?.plan_type),
        nI =
          !aJ && null != n_ && null != nS && "downgrade" === (0, ef.aL)({ currentPlan: n_, targetPlan: nS.pricePlan })
      tN[5] !== t5 ? ((s = (0, el.Hw)(t5)), (tN[5] = t5), (tN[6] = s)) : (s = tN[6])
      let nE = s,
        nR = null == n_ ? "business" : (nx ?? an ?? "personal"),
        nO = null == al ? null : (nb ?? al)
      tN[7] !== aa
        ? ((u = function (e) {
            return (0, f.tg)({ eligibleOffers: aa, planName: (0, e4.K)(e) })
          }),
          (tN[7] = aa),
          (tN[8] = u))
        : (u = tN[8])
      let nT = u
      tN[9] !== nT || tN[10] !== au || tN[11] !== nO || tN[12] !== nR
        ? ((h = (function ({ tab: e, reviewedProPlan: t, pricingInfo: a, canPurchaseReviewedProPlan: n }) {
            return "personal" === e && null != t && ((null != a && null == a.monthlyAmounts[t]) || !n(t))
          })({ tab: nR, reviewedProPlan: nO, pricingInfo: au, canPurchaseReviewedProPlan: nT })),
          (tN[9] = nT),
          (tN[10] = au),
          (tN[11] = nO),
          (tN[12] = nR),
          (tN[13] = h))
        : (h = tN[13])
      let nN = h,
        nL = a3 || (a8 && "business" === nR),
        { client: nF, getFeatureGate: nU, getLayer: nD, isLoading: nB } = (0, ei.cn)(),
        { userID: nG } = (0, ei.cB)(),
        nW = (0, ei.Zj)(eh.oW),
        nz = (0, F.Ul)(nW ? Z.HD : null),
        nK =
          nz?.isSuccess === !0 &&
          !nz.isFetching &&
          ("over_18" === nz.data.age_status || "unsure" === nz.data.age_status),
        nV = (0, ei.Zj)(nK && eh.hj),
        nZ = (0, ee.I)(),
        nq = a0 && !nL && !nZ && (aT ?? aQ),
        nH = (0, J.U)("(width < 52rem)"),
        nY = (0, J.U)("(width < 48rem)"),
        nX = (0, J.U)("(width >= 90rem)"),
        [nQ, n$] = (0, k.useState)(nc && "personal" === nR),
        [nJ, n0] = (0, k.useState)(!1),
        [n1, n2] = (0, k.useState)(0),
        n5 = (0, k.useRef)(null),
        n3 = (0, k.useRef)(!1),
        n8 = (0, k.useRef)(an ?? "personal"),
        n7 = (0, k.useRef)(null)
      ;(tN[14] !== a$ || tN[15] !== nQ
        ? ((y = () => {
            if (!nQ) return
            let e = n7.current
            ;((n7.current = null), a$ && e?.())
          }),
          (b = [a$, nQ]),
          (tN[14] = a$),
          (tN[15] = nQ),
          (tN[16] = y),
          (tN[17] = b))
        : ((y = tN[16]), (b = tN[17])),
        (0, k.useLayoutEffect)(y, b))
      let n6 = aF?.[es.x.PLUS],
        n4 = aU?.campaignId,
        n9 = aU?.onPriceRendered,
        ie = au?.monthlyAmounts[es.x.PLUS]
      ;(tN[18] !== ie || tN[19] !== n4 || tN[20] !== n9 || tN[21] !== nL || tN[22] !== nR
        ? ((_ = () => {
            null == n4 || "personal" !== nR || null == ie || nL || n9?.()
          }),
          (E = [ie, n4, n9, nL, nR]),
          (tN[18] = ie),
          (tN[19] = n4),
          (tN[20] = n9),
          (tN[21] = nL),
          (tN[22] = nR),
          (tN[23] = _),
          (tN[24] = E))
        : ((_ = tN[23]), (E = tN[24])),
        (0, k.useEffect)(_, E))
      let it = (0, M.w5)(n6?.metadata),
        ia = nM || nw === es.x.PROMAX || nO === es.x.PROMAX
      ia || nb !== es.x.PROMAX || nv(null)
      let ii =
          t5 === es.x.FREE || null != n_ || ne || nw === es.x.PROLITE || nC === es.x.PROLITE || nb === es.x.PROLITE,
        is = (function ({ presentation: e, pricingInfo: t, showGo: a, showProlite: n }) {
          if (
            null == e ||
            null == t ||
            e.targets[0] === e.targets[1] ||
            e.targets.every((e) => e === es.x.PROLITE || e === es.x.PRO)
          )
            return null
          for (let i of e.targets) {
            if (i === es.x.FREE) continue
            let e = t.monthlyAmounts[i]
            if ((i === es.x.GO && !a) || (i === es.x.PROLITE && !n) || null == e || !Number.isFinite(e) || e <= 0)
              return null
          }
          return e.targets.map((t) => ({
            action: t === es.x.FREE ? "current" : "upgrade",
            highlighted: t === e.selectedTarget,
            id: t === es.x.PROLITE ? "pro" : t,
            targetPlan: t,
          }))
        })({ presentation: np, pricingInfo: nL ? null : au, showGo: a9, showProlite: ne }),
        il = is?.find(t_)?.targetPlan
      tN[25] !== t5 || tN[26] !== ii
        ? ((T = (0, eF.r0)(t5, ii)), (tN[25] = t5), (tN[26] = ii), (tN[27] = T))
        : (T = tN[27])
      let ir = T
      ;(t5 === es.x.PROLITE && au?.monthlyAmounts.pro == null
        ? (ir = es.x.PROLITE)
        : t5 === es.x.PROMAX || (ia && t5 === es.x.PRO && au?.monthlyAmounts.promax != null)
          ? (ir = es.x.PROMAX)
          : t5 === es.x.FREE &&
            null == t8 &&
            null == aD &&
            0 === Object.keys(aF ?? {}).length &&
            (il === es.x.PROLITE || il === es.x.PRO) &&
            (ir = il),
        "business" === nR && (t5 === es.x.PROLITE || t5 === es.x.PRO || t5 === es.x.PROMAX) && (ir = t5))
      let io = nb ?? al ?? nw ?? nC ?? ir,
        ic = null != ng.userId && !nB && nG === ng.userId,
        iu = null != al || ia || io !== es.x.PROMAX ? io : (0, eF.r0)(t5, ii),
        id =
          ((void 0 !== tD && tD) || null != tW) &&
          (t5 === es.x.FREE || t5 === es.x.GO) &&
          "personal" === nR &&
          a0 &&
          !aJ &&
          null == t8 &&
          !a7 &&
          !nL &&
          ah?.scope !== "upgrades_and_promotions" &&
          !no &&
          !nu &&
          null == as &&
          null == al &&
          (null == ai || "plus" === ai) &&
          null == aD &&
          0 === Object.keys(aF ?? {}).length &&
          au?.monthlyAmounts.plus != null &&
          null != au.monthlyAmounts[iu]
      if (tN[28] !== id || tN[29] !== tW || tN[30] !== nD || tN[31] !== ic) {
        var ig
        ;((U = id && ic && null == tW ? nD(eh.Tf, { disableExposureLog: !0 }) : null),
          (z = id ? (tW ?? U?.get("variant", "control") ?? "control") : "control"),
          (ig = U?.get("churned_pro_variant", "off")),
          (K = eg.safeParse(ig).data),
          (tN[28] = id),
          (tN[29] = tW),
          (tN[30] = nD),
          (tN[31] = ic),
          (tN[32] = U),
          (tN[33] = z),
          (tN[34] = K))
      } else ((U = tN[32]), (z = tN[33]), (K = tN[34]))
      let ip = K
      tN[35] !== ah?.scope ||
      tN[36] !== id ||
      tN[37] !== aY ||
      tN[38] !== t5 ||
      tN[39] !== tG ||
      tN[40] !== a7 ||
      tN[41] !== aD ||
      tN[42] !== no ||
      tN[43] !== ai ||
      tN[44] !== a0 ||
      tN[45] !== aJ ||
      tN[46] !== t8 ||
      tN[47] !== aF ||
      tN[48] !== nu ||
      tN[49] !== au ||
      tN[50] !== nL ||
      tN[51] !== al ||
      tN[52] !== as ||
      tN[53] !== nR
        ? ((et =
            (aY || null != tG) &&
            (id || null != tG) &&
            t5 === es.x.FREE &&
            "personal" === nR &&
            a0 &&
            !aJ &&
            null == t8 &&
            !a7 &&
            !nL &&
            !no &&
            !nu &&
            ah?.scope !== "upgrades_and_promotions" &&
            null == as &&
            null == al &&
            null == ai &&
            null == aD &&
            0 === Object.keys(aF ?? {}).length &&
            au?.monthlyAmounts.plus != null),
          (tN[35] = ah?.scope),
          (tN[36] = id),
          (tN[37] = aY),
          (tN[38] = t5),
          (tN[39] = tG),
          (tN[40] = a7),
          (tN[41] = aD),
          (tN[42] = no),
          (tN[43] = ai),
          (tN[44] = a0),
          (tN[45] = aJ),
          (tN[46] = t8),
          (tN[47] = aF),
          (tN[48] = nu),
          (tN[49] = au),
          (tN[50] = nL),
          (tN[51] = al),
          (tN[52] = as),
          (tN[53] = nR),
          (tN[54] = et))
        : (et = tN[54])
      let im = et
      tN[55] !== ng.accountId ||
      tN[56] !== ng.userId ||
      tN[57] !== ip ||
      tN[58] !== tG ||
      tN[59] !== ic ||
      tN[60] !== im ||
      tN[61] !== U?.ruleID
        ? ((eo =
            im && null != ip && ic && null == tG && null != ng.accountId && null != ng.userId
              ? { accountId: ng.accountId, userId: ng.userId, variant: ip, ruleID: U?.ruleID ?? null }
              : null),
          (tN[55] = ng.accountId),
          (tN[56] = ng.userId),
          (tN[57] = ip),
          (tN[58] = tG),
          (tN[59] = ic),
          (tN[60] = im),
          (tN[61] = U?.ruleID),
          (tN[62] = eo))
        : (eo = tN[62])
      let ih = eo,
        ix = null != ih,
        iy = ih?.variant === "churned_pro_control" ? null : ih,
        ib = (0, F._U)(em, iy),
        iv = null != iy && !ib.isFetchedAfterMount && !ib.isError,
        iP = a$ && !iv,
        i_ = iP && (null != aT || aQ),
        iA = tG?.tier ?? (null == iy || iv || ib.isError ? null : ib.data),
        iw =
          im && null != iA && au?.monthlyAmounts[iA] != null && (iA !== es.x.PROMAX || ia)
            ? (tG?.variant ?? ip)
            : void 0,
        iM = "churned_pro_default" === iw || "churned_pro_rejoin" === iw,
        ij = iM ? (nb ?? iA ?? iu) : iu,
        iC = "recommended" === z || "no_recommendation" === z,
        [ik, iS] = (0, k.useState)(null),
        iI = aF?.[es.x.SELF_SERVE_BUSINESS]
      tN[63] !== iI || tN[64] !== ar || tN[65] !== ao || tN[66] !== au || tN[67] !== nt
        ? ((eu = () => {
            if (null == ar && nt && null == iI) {
              let e = ao?.()
              if (null != e && au?.businessAmounts.standard[e] != null) return e
            }
            return ar ?? "year"
          }),
          (tN[63] = iI),
          (tN[64] = ar),
          (tN[65] = ao),
          (tN[66] = au),
          (tN[67] = nt),
          (tN[68] = eu))
        : (eu = tN[68])
      let iE = eu
      tN[69] !== ar || tN[70] !== iE || tN[71] !== ik || tN[72] !== nR
        ? ((ed = () => ik ?? ("business" === nR ? iE() : (ar ?? "year"))),
          (tN[69] = ar),
          (tN[70] = iE),
          (tN[71] = ik),
          (tN[72] = nR),
          (tN[73] = ed))
        : (ed = tN[73])
      let iR = ed(),
        iO = null != iI && (0, I._l)(iI.metadata.discount) ? iI.metadata.discount.application.billing_period : "month",
        iT = null == iO || iR === iO ? iI : void 0,
        iN = iT?.campaignId === "team-1-month-free",
        iL =
          !iN &&
          null != iT &&
          !(0, I._l)(iT.metadata.discount) &&
          (!("value" in iT.metadata.discount) || iT.metadata.discount.currency_code === au?.businessCurrencyCode),
        iF =
          !iN && null != iT && (0, I._l)(iT.metadata.discount)
            ? {
                standard: (0, I.Jw)(iT.metadata.discount, "chatgptteamplan"),
                premium: (0, I.Jw)(iT.metadata.discount, "self_serve_business_prolite"),
              }
            : null,
        iU =
          ((void 0 !== tz && tz) || null != tK) &&
          t5 === es.x.FREE &&
          "business" !== an &&
          "personal" === nR &&
          (null == ai || "plus" === ai || "go" === ai) &&
          null == as &&
          a9 &&
          a0 &&
          !a7 &&
          !nL &&
          !a2 &&
          null == t8 &&
          null == aD &&
          0 === Object.keys(aF ?? {}).length &&
          !na &&
          !no &&
          !nc &&
          (null == is || nQ) &&
          au?.monthlyAmounts.go != null &&
          null != au.monthlyAmounts.plus
      if (tN[74] !== iU || tN[75] !== iP || tN[76] !== tK || tN[77] !== nD || tN[78] !== ic) {
        let e =
          iU && null == tK && ic
            ? nD(eh.mu, { disableExposureLog: !iP || globalThis.document?.visibilityState !== "visible" })
            : null
        ;((ep =
          iU &&
          (null != tK
            ? "hide_go" === tK
            : e?.get("web_default_boundary_test_enabled", !1) === !0 && e.get("web_hide_go", !1))),
          (tN[74] = iU),
          (tN[75] = iP),
          (tN[76] = tK),
          (tN[77] = nD),
          (tN[78] = ic),
          (tN[79] = ep))
      } else ep = tN[79]
      let iD = ep,
        iB = ai
      iM ? (iB = "pro") : iU && "promote_go" === tK && (iB = "go")
      let iG = 2
      nH ? (iG = 1) : nX && (iG = "all")
      let {
          personalCards: iW,
          columns: iz,
          focused: iK,
          focusedNoPaymentTrial: iV,
        } = (0, eF.Rx)({
          currentPlan: t5,
          personalPlan: n_,
          proPlan: ij,
          tab: nR,
          hasNoPaymentTrial: null != t8,
          hasDefaultProPlan: null != nC || null != al,
          showGo: a9 && !iD,
          explicitOfferPlan: aD,
          offeredProPlan: nw,
          offers: aF,
          highlightPlan: iB,
          columnsPerRow: iG,
          expanded: nQ || no,
          personalizedCards: is,
          showProPlan: iC,
        }),
        iZ = iz.some(tP),
        iq = (0, k.useEffectEvent)(() => {
          n3.current ||
            ((n3.current = !0),
            (0, ea.yy)(nd, O, {
              selectedPlan: "team",
              exposureSource: nJ ? "see_all_plans" : "initial",
              highlightedPlan: iB,
              initialTab: n8.current,
              selectedTab: nR,
              pricingPageContextType: "none",
              viewMode: iK ? "focused" : "all_plans",
            }))
        })
      ;((0, k.useEffect)(() => {
        if (!iZ || a7 || null != a5 || n3.current || "u" < typeof IntersectionObserver) return
        let e = n5.current?.querySelector('[data-pricing-plan-type="team"]')
        if (null == e) return
        let t = !0,
          a = new IntersectionObserver(
            (e) => {
              t && e.some(tv) && (iq(), a.disconnect())
            },
            { threshold: 0.5 },
          )
        return (
          a.observe(e),
          () => {
            ;((t = !1), a.disconnect())
          }
        )
      }, [a7, iZ, a5, nR]),
        tN[80] !== a7 || tN[81] !== nI || tN[82] !== a5 || tN[83] !== au
          ? ((ex = function (e, t) {
              return (
                a7 ||
                null != a5 ||
                (nI && "downgrade" === e.action) ||
                (au?.monthlyAmounts[e.targetPlan] == null && !(void 0 !== t && t))
              )
            }),
            (tN[80] = a7),
            (tN[81] = nI),
            (tN[82] = a5),
            (tN[83] = au),
            (tN[84] = ex))
          : (ex = tN[84]))
      let iH = ex,
        iY =
          void 0 !== tU && tU && "personal" === nR && au?.personalBillingDetails != null
            ? iW.filter((e) => "downgrade" === e.action && !iH(e) && aF?.[e.targetPlan] == null)
            : [],
        iX = iY.length > 0 ? nD(eh.Yi, { disableExposureLog: !0 }) : null,
        iQ = iX?.get("cta_copy", "existing") ?? "existing",
        i$ = (0, k.useId)(),
        iJ =
          ((void 0 !== tF && tF) || null != tq) &&
          iP &&
          t5 === es.x.FREE &&
          "personal" === nR &&
          a0 &&
          !a7 &&
          !nL &&
          null == a5 &&
          !a6 &&
          null == t8 &&
          null == ah &&
          (au?.personalBillingDetails != null || null != tq)
            ? iW.filter((e) => {
                let { action: t, targetPlan: a } = e,
                  n = aF?.[a]
                return (
                  "upgrade" === t &&
                  au?.monthlyAmounts[a] != null &&
                  null != n &&
                  (0, M.w5)(n.metadata) &&
                  null != (0, f.dn)(n.metadata) &&
                  !tA(n.metadata) &&
                  !0 !== n.metadata.no_auto_renewal_at_discount_end &&
                  (n.metadata.schedule?.start_after_num_periods ?? 0) <= 0 &&
                  !(0, f.CJ)({ promoCode: n.promoCode, referralCode: n.referralCode, promoMetadata: n.metadata })
                )
              })
            : [],
        i0 = iJ.length > 0 && ic && null == tq ? nD(eh.Wd, { disableExposureLog: !0 }) : null,
        i1 = tq ?? i0?.get("copy_placement", "none") ?? "none",
        i2 = "trial_below_cta" === i1,
        i5 = nt && iz.some(tb),
        i3 = i5 && au?.businessAmounts.premium[iR] != null,
        i8 = t5 === es.x.FREE ? "free" : "paid",
        i7 = (function (e, { proTierDesign: t } = {}) {
          return {
            free: {
              planName: t ? g.cU.free : d.DZ.freePlanName,
              headline: d.DZ.freeHeadline,
              summary: d.Kc.freeSummary,
              featureSections: [
                {
                  label: t ? void 0 : d.op.startWithTheBasics,
                  advertisedFeatures: [
                    { label: d.op.freeLimitedChat, icon: e.chat, categories: ["usage_messages"] },
                    { label: d.op.freeLimitedImages, icon: e.image, categories: ["images_video"] },
                    { label: d.op.limitedMemoryAndStorage, icon: e.brain, categories: ["memory", "uploads_storage"] },
                    { label: d.op.freeLimitedVoice, icon: e.voice, categories: ["voice"] },
                    { label: d.op.adSupported, icon: e.megaphoneSkinny },
                  ],
                },
              ],
            },
            go: {
              planName: t ? g.cU.go : d.DZ.goPlanName,
              headline: d.op.goHeadline,
              summary: d.op.goSummary,
              featureSections: [
                {
                  advertisedFeatures: [
                    { label: d.op.goExpandedChat, icon: e.chats, categories: ["usage_messages"] },
                    { label: d.op.goExpandedImages, icon: e.image, categories: ["images_video"] },
                    {
                      label: d.op.goIncreasedMemoryAndStorage,
                      icon: e.brain,
                      categories: ["memory", "uploads_storage"],
                    },
                    { label: d.op.goExpandedVoice, icon: e.userVoice, categories: ["voice"] },
                    { label: d.op.adSupported, icon: e.megaphoneSkinny },
                  ],
                },
              ],
            },
            plus: {
              planName: t ? g.cU.plus : d.DZ.plusPlanName,
              headline: d.DZ.plusHeadline,
              summary: d.op.plusSummary,
              badgeLabel: d.DZ.plusBadge,
              featureSections: [
                {
                  advertisedFeatures: [
                    {
                      label: d.op.plusAdvancedIntelligence,
                      icon: e.telescopePlus,
                      categories: ["advanced_intelligence"],
                    },
                    { label: d.op.plusHigherQualityImages, icon: e.images, categories: ["images_video"] },
                    {
                      label: d.op.plusWorkAgent,
                      icon: e.workAgent,
                      categories: ["agents_research", "apps_integrations"],
                    },
                    { label: d.op.plusCodex, icon: e.codex, categories: ["codex"] },
                    { label: d.op.plusMemoryAndStorage, icon: e.brainPlus, categories: ["memory", "uploads_storage"] },
                    { label: d.op.plusProjects, icon: e.briefcase, categories: ["projects_gpts"] },
                    { label: d.op.plusFinanceAndAnalysis, icon: e.finance, categories: ["finance_analysis"] },
                    { label: d.op.noAds, icon: e.checkmark },
                  ],
                },
              ],
            },
            pro: {
              planName: t ? g.cU.pro : d.DZ.proPlanName,
              headline: d.DZ.proHeadline,
              summary: d.op.proSummary,
              featureSections: [
                {
                  advertisedFeatures: [
                    { label: d.op.proFrontierModel, icon: e.telescopePro, categories: ["advanced_intelligence"] },
                    { label: d.eY.proCodex, icon: e.codex, categories: ["codex"] },
                    { label: d.op.proMemoryAndStorage, icon: e.brainPro, categories: ["memory", "uploads_storage"] },
                    { label: d.op.proPlusUsage, icon: e.sparklePlus, categories: ["usage_messages"] },
                    {
                      label: d.op.proEarlyAccess,
                      icon: e.arrowsClockwiseRotateBadgeSparkle,
                      categories: ["advanced_intelligence"],
                    },
                    { label: d.op.noAds, icon: e.checkmark },
                  ],
                },
              ],
            },
            team: {
              planName: t ? g.cU.team : d.DZ.standaloneBusinessPlanName,
              headline: d.op.businessHeadline,
              summary: d.Kc.businessSummary,
              badgeLabel: d.DZ.businessBadge,
              featureSections: [
                {
                  advertisedFeatures: [
                    { label: d.eY.businessWorkspaceSecurity, icon: e.shieldLockThin, categories: ["workspace_admin"] },
                    {
                      label: d.op.businessCompanyKnowledge,
                      icon: e.brainPro,
                      categories: ["agents_research", "apps_integrations"],
                    },
                    { label: d.op.businessConnections, icon: e.workWithApps, categories: ["apps_integrations"] },
                    {
                      label: d.op.businessAccessAcrossApps,
                      icon: e.telescopePlus,
                      categories: ["advanced_intelligence"],
                    },
                    {
                      label: d.op.businessAiForWorkflows,
                      icon: e.fileDocument,
                      categories: ["advanced_intelligence", "finance_analysis"],
                    },
                    { label: d.eY.businessWorkAgent, icon: e.briefcase, categories: ["agents_research"] },
                    { label: d.op.businessCentralizedBilling, icon: e.invoice, categories: ["workspace_admin"] },
                    {
                      label: d.op.businessUsageAnalytics,
                      icon: e.currencyDollar,
                      categories: ["workspace_admin", "usage_messages"],
                    },
                    { label: d.op.businessNoTraining, icon: e.desktopBadge, categories: ["workspace_admin"] },
                  ],
                },
              ],
            },
          }
        })(
          { ...x.uW, image: Q.ldW, telescopePlus: Q.Nb7, workAgent: Q.YUZ },
          { audience: nR, proTierDesign: nk ? i8 : void 0 },
        ),
        i6 = i7.team.summary
      i5 && (i6 = l.a.priceFirstDescription)
      let i4 =
          nY &&
          a0 &&
          !nL &&
          iz.some((e) =>
            "team" === e.id
              ? au?.businessAmounts.standard[iR] != null
              : "free_workspace" !== e.id && e.targetPlan !== es.x.FREE && au?.monthlyAmounts[e.targetPlan] != null,
          ) &&
          (aO ??
            (!aH &&
              null != ng.userId &&
              !nB &&
              nF.getContext().user.userID === ng.userId &&
              nD(eh.U9).get("use_compact_mobile_typography", !1))),
        i9 = i5 ? (0, l.s)(x.uW) : i7.team.featureSections[0].advertisedFeatures
      if (i3) {
        let e
        tN[85] !== ng.userId || tN[86] !== aE || tN[87] !== aH || tN[88] !== nD
          ? ((e = aE ?? (aH || null == ng.userId ? "control" : nD(eh.nF).get("variant", "control"))),
            (tN[85] = ng.userId),
            (tN[86] = aE),
            (tN[87] = aH),
            (tN[88] = nD),
            (tN[89] = e))
          : (e = tN[89])
        let t = e
        i9 = (0, ec.YF)(t) ?? i9
      }
      let se = i9
      nK ? void 0 !== aj && aj && (se = (0, ec.gC)(i9)) : (se = (0, ec.WH)(i9))
      let st = nK ? (0, ec.gC)(i9, tt.benefit) : se,
        sa = !aH && "personal" === nR && a0 && !nL,
        sn = sa && iz.some(ty),
        si = aX && sn && iP ? nD(eh.mo, { disableExposureLog: !0 }) : null,
        ss = sn && (tY ?? si?.get("show_ultrafast", !1) ?? !1),
        sl =
          sa &&
          !a7 &&
          iz.some((e) => "plus" === e.id && "upgrade" === e.action && au?.monthlyAmounts[e.targetPlan] != null),
        sr = aQ && sl ? nD(eh.np, { disableExposureLog: !0 }) : null,
        so = tX ?? sr?.get("variant", "control") ?? "control",
        sc = sl ? eW.get(so) : void 0,
        su =
          sa &&
          (aX || null != tQ) &&
          iz.some((e) => {
            if ("free_workspace" === e.id) return !1
            let t = "team" === e.id ? st : i7[e.id].featureSections[0].advertisedFeatures
            return (
              null != ("team" === e.id ? au?.businessAmounts.standard[iR] : au?.monthlyAmounts[e.targetPlan]) &&
              t.some(tx)
            )
          }),
        sd = su && ic && null == tQ ? nD(eh.JL, { disableExposureLog: !0 }) : null,
        sg = su && (tQ ?? sd?.get("use_verb_phrases", !1) ?? !1),
        sp = nr && iK && null != is && "personal" === nR && !iz.some(tf),
        sm =
          sp &&
          iz.some((e) => "pro" === e.id && aF?.[e.targetPlan] == null && au?.monthlyAmounts[e.targetPlan] != null),
        sh = d.op.adSupported.id,
        sf = sg ? ta.inlineVerb : ta.inline,
        sx =
          iz.some(th) &&
          au?.monthlyAmounts.go != null &&
          aF?.[es.x.GO] == null &&
          ("en" === new Intl.Locale(nm.locale).language || !!nm.messages[sf.id]?.length) &&
          i7.go.featureSections[0].advertisedFeatures.some((e) => {
            let { label: t } = e
            return t.id === sh
          }),
        sy = t5 === es.x.FREE && "personal" === nR && a0 && !a7 && !nL && (sm || sx),
        sb = sy && void 0 !== tZ && tZ && ic && null == tV ? nD(eh.Po, { disableExposureLog: !0 }) : null,
        sv = sy && (tV ?? sb?.get("simplify_disclosures", !1)) === !0,
        sP = sv && sx
      ;(tN[90] !== ng.userId ||
      tN[91] !== a$ ||
      tN[92] !== nD ||
      tN[93] !== ix ||
      tN[94] !== a6 ||
      tN[95] !== a5 ||
      tN[96] !== nF
        ? ((eb = () => {
            ix &&
              a$ &&
              null == a5 &&
              !a6 &&
              "visible" === document.visibilityState &&
              nF.getContext().user.userID === ng.userId &&
              nD(eh.Tf).get("churned_pro_variant", "off")
          }),
          (ev = [ng.userId, a$, nD, ix, a6, a5, nF]),
          (tN[90] = ng.userId),
          (tN[91] = a$),
          (tN[92] = nD),
          (tN[93] = ix),
          (tN[94] = a6),
          (tN[95] = a5),
          (tN[96] = nF),
          (tN[97] = eb),
          (tN[98] = ev))
        : ((eb = tN[97]), (ev = tN[98])),
        (0, k.useEffect)(eb, ev),
        (0, k.useEffect)(() => {
          if (
            iP &&
            "visible" === document.visibilityState &&
            null != ng.userId &&
            nF.getContext().user.userID === ng.userId
          )
            for (let [e, t, a, n, i] of [
              [eh.Yi, iX, "cta_copy", iQ, "existing"],
              [eh.Po, sb, "simplify_disclosures", sv, !1],
              [eh.mo, si, "show_ultrafast", ss, !1],
              [eh.np, sr, "variant", so, "control"],
              [eh.JL, sd, "use_verb_phrases", sg, !1],
              [eh.Wd, i2 || "trial_control" === i1 ? i0 : null, "copy_placement", i1, "none"],
              [eh.Tf, null != a5 || a6 || null != ip ? null : U, "variant", z, "control"],
            ]) {
              if (null == t) continue
              let s = nD(e, { disableExposureLog: !0 })
              s.ruleID === t.ruleID && s.groupName === t.groupName && s.get(a, i) === n && nD(e).get(a, i)
            }
        }, [ng.userId, i0, i1, iP, ip, iQ, iX, sb, sv, nD, a6, a5, i2, U, z, sr, so, si, ss, sd, sg, nF]),
        tN[99] !== nm || tN[100] !== au
          ? ((e_ = (e, t) => {
              let a = void 0 !== t && t
              return null == au
                ? null
                : (0, eA.U)({
                    intl: nm,
                    amount: e ?? null,
                    currencyCode: a ? au.businessCurrencyCode : au.currencyCode,
                    minorUnitExponent: a ? au.businessMinorUnitExponent : au.minorUnitExponent,
                  })
            }),
            (tN[99] = nm),
            (tN[100] = au),
            (tN[101] = e_))
          : (e_ = tN[101]))
      let s_ = e_
      tN[102] !== nr
        ? ((eM = (e, t) =>
            (0, n.jsx)(
              Y.G,
              {
                appearance: "secondary",
                href: e,
                initiator: "open_in_browser_bridge",
                openTarget: nr ? "external-browser" : void 0,
                children: t,
              },
              e,
            )),
          (tN[102] = nr),
          (tN[103] = eM))
        : (eM = tN[103])
      let sA = eM,
        sw = sv && sm ? null : (0, n.jsx)("p", { children: (0, n.jsx)(B.A, { ...d.DZ.freeUsageDisclaimer }) })
      ;(tN[104] !== sA
        ? ((ej = (0, n.jsx)(B.A, {
            id: "pricing.comparison.billingHelp",
            defaultMessage: "Have an existing plan? <link>See billing help</link>",
            values: { link: (e) => sA(e9, e) },
          })),
          (tN[104] = sA),
          (tN[105] = ej))
        : (ej = tN[105]),
        tN[106] !== sw || tN[107] !== ej
          ? ((eC = (0, n.jsxs)(n.Fragment, { children: [sw, ej] })), (tN[106] = sw), (tN[107] = ej), (tN[108] = eC))
          : (eC = tN[108]))
      let sM = eC,
        sj = sP ? sf : ta.footer
      ;(tN[109] !== sA
        ? ((ek = { link: (e) => sA("https://help.openai.com/articles/20001047", e) }), (tN[109] = sA), (tN[110] = ek))
        : (ek = tN[110]),
        tN[111] !== sj || tN[112] !== ek
          ? ((eI = (0, n.jsx)(B.A, { ...sj, values: ek })), (tN[111] = sj), (tN[112] = ek), (tN[113] = eI))
          : (eI = tN[113]))
      let sC = eI,
        sk = iF?.standard?.shared && au && (0, j.K)(nm, iF.standard.shared, au, iR),
        sS = au?.businessAmounts.standard[iR],
        sI = t5 === es.x.PROLITE && !1 === a1,
        sE = !aH && a0 && (t5 !== es.x.PROLITE || null != a1) && !nL && iZ && (null != sS || i3),
        sR = sE && iP && aQ && ic && null == aR ? nU(eh.t, { disableExposureLog: !0 }) : null,
        [sO, sT] = (0, k.useState)(null),
        sN = sR?.value,
        sL = sR?.ruleID,
        sF = sE && (aR ?? sN ?? !1)
      ;(tN[114] !== ng.userId ||
      tN[115] !== sL ||
      tN[116] !== sN ||
      tN[117] !== nU ||
      tN[118] !== sO ||
      tN[119] !== a4 ||
      tN[120] !== nF
        ? ((eE = () => {
            if (null == sN || "u" < typeof IntersectionObserver) return
            let e = a4 ? sO : n5.current?.querySelector('[data-pricing-plan-type="team"]')
            if (null == e) return
            let t = !0,
              a = new IntersectionObserver(
                (e) => {
                  if (
                    !t ||
                    "visible" !== document.visibilityState ||
                    null == ng.userId ||
                    nF.getContext().user.userID !== ng.userId ||
                    !e.some(tm)
                  )
                    return
                  let n = nU(eh.t, { disableExposureLog: !0 })
                  n.value === sN && n.ruleID === sL && ((t = !1), nU(eh.t), a.disconnect())
                },
                { threshold: 0.5 },
              )
            return (
              a.observe(e),
              () => {
                ;((t = !1), a.disconnect())
              }
            )
          }),
          (tN[114] = ng.userId),
          (tN[115] = sL),
          (tN[116] = sN),
          (tN[117] = nU),
          (tN[118] = sO),
          (tN[119] = a4),
          (tN[120] = nF),
          (tN[121] = eE))
        : (eE = tN[121]),
        tN[122] !== ng.userId ||
        tN[123] !== sL ||
        tN[124] !== sN ||
        tN[125] !== nU ||
        tN[126] !== sO ||
        tN[127] !== a4 ||
        tN[128] !== nF ||
        tN[129] !== nR
          ? ((eR = [ng.userId, sN, sL, a4, sO, nU, nF, nR]),
            (tN[122] = ng.userId),
            (tN[123] = sL),
            (tN[124] = sN),
            (tN[125] = nU),
            (tN[126] = sO),
            (tN[127] = a4),
            (tN[128] = nF),
            (tN[129] = nR),
            (tN[130] = eR))
          : (eR = tN[130]),
        (0, k.useEffect)(eE, eR))
      let sU = a7 || null != a5 || null == sS
      tN[131] !== t1 ? ((eO = () => t1?.()), (tN[131] = t1), (tN[132] = eO)) : (eO = tN[132])
      let sD = (0, k.useEffectEvent)(eO),
        sB = iP && !a3 && !a8 && !a7 && null == a5,
        sG = null != t1 && sB && null != sS
      ;(tN[133] !== sG || tN[134] !== sD
        ? ((eT = () => {
            sG && "visible" === document.visibilityState && sD()
          }),
          (tN[133] = sG),
          (tN[134] = sD),
          (tN[135] = eT))
        : (eT = tN[135]),
        tN[136] !== sG ? ((eD = [sG]), (tN[136] = sG), (tN[137] = eD)) : (eD = tN[137]),
        (0, k.useEffect)(eT, eD),
        tN[138] !== t2 ? ((eG = () => t2?.()), (tN[138] = t2), (tN[139] = eG)) : (eG = tN[139]))
      let sW = (0, k.useEffectEvent)(eG),
        sz = null != t2 && iP
      ;(tN[140] !== sz || tN[141] !== sW
        ? ((eK = () => {
            sz && "visible" === document.visibilityState && sW()
          }),
          (tN[140] = sz),
          (tN[141] = sW),
          (tN[142] = eK))
        : (eK = tN[142]),
        tN[143] !== sz ? ((eV = [sz]), (tN[143] = sz), (tN[144] = eV)) : (eV = tN[144]),
        (0, k.useEffect)(eK, eV))
      let sK = sS
      null != sS && iN && "month" === iR
        ? (sK = 0)
        : null == sS || iF?.standard == null || iF.standard.shared
          ? null != sS && iL && (sK = (0, f.ME)(sS, iT.metadata))
          : (sK = (0, I.MG)(sS, iF.standard))
      let sV = s_(sS, !0),
        sZ = s_(sK, !0),
        sq = null != sS && iL ? s_(Math.max(0, (0, I.MG)(sS, iT.metadata.discount)), !0) : null,
        sH =
          iT?.metadata.duration != null && iL && null != sV && null != sq
            ? (0, M.ZI)({
                intl: nm,
                planName: "business",
                promoMetadata: iT.metadata,
                promoCampaignId: iT.campaignId,
                formattedCost: sV.formatted,
                formattedDiscountedCost: sq.formatted,
                qualifyStandardSeatRenewal: i5 && (iT.metadata.schedule?.start_after_num_periods ?? 0) === 0,
              })
            : null,
        sY =
          iT?.metadata.duration != null && iL
            ? (sH?.scheduledCostDuration ?? (0, M.Gm)(nm, iT.metadata.duration))
            : void 0
      tN[145] !== iT || tN[146] !== nE || tN[147] !== iN || tN[148] !== az
        ? ((eZ = (0, n.jsx)(B.A, { id: "pricing.comparison.upgradeBusiness", defaultMessage: "Upgrade to Business" })),
          null != az && (eZ = (0, n.jsx)(B.A, { ...az })),
          nE
            ? (eZ = (0, n.jsx)(B.A, { ...d.DZ.teamPlanCreate }))
            : null != iT &&
              (eZ = (0, n.jsx)(B.A, {
                ...(!iN &&
                "percentage" in iT.metadata.discount &&
                100 === iT.metadata.discount.percentage &&
                (iT.metadata.schedule?.start_after_num_periods ?? 0) === 0
                  ? w.W.claimFreeOffer
                  : w.W.claimSpecialOffer),
              })),
          (tN[145] = iT),
          (tN[146] = nE),
          (tN[147] = iN),
          (tN[148] = az),
          (tN[149] = eZ))
        : (eZ = tN[149])
      let sX = (e) => av("upgrade", es.x.SELF_SERVE_BUSINESS, e, iR, se.map(tp)),
        sQ = sF ? (0, n.jsx)(er.F, { variant: "card", premiumSeats: sI }) : void 0
      tN[150] === Symbol.for("react.memo_cache_sentinel")
        ? ((eY = (0, n.jsx)(B.A, { ...((0, $.F)()?.summary ?? w.W.businessIntroductoryOffer) })), (tN[150] = eY))
        : (eY = tN[150])
      let s$ = eY,
        sJ =
          null != sH || iT?.campaignId === "team-1-month-free"
            ? (0, n.jsxs)(n.Fragment, {
                children: [
                  null != sH
                    ? (0, n.jsx)(B.A, {
                        ...sH.disclaimer,
                        values: { article: (e) => sA("https://openai.com/policies/services-agreement", e) },
                      })
                    : null,
                  iN
                    ? (0, n.jsx)(B.A, {
                        ...((0, $.F)()?.terms ?? w.W.businessIntroductoryOfferTerms),
                        values: { article: (e) => sA("https://openai.com/policies/services-agreement", e) },
                      })
                    : null,
                  " ",
                ],
              })
            : null
      ;(tN[151] !== sA
        ? ((eX = (0, n.jsx)(B.A, {
            ...r._.premiumSeatPricingDisclaimer,
            values: {
              link: (e) =>
                sA(
                  "https://help.openai.com/articles/8792828-what-is-chatgpt-team",
                  (0, n.jsxs)(n.Fragment, {
                    children: [
                      (0, n.jsx)("span", { "aria-hidden": "true", children: e }),
                      (0, n.jsx)("span", {
                        className: "sr-only",
                        children: (0, n.jsx)(B.A, { ...r._.businessHelpLinkLabel }),
                      }),
                    ],
                  }),
                ),
            },
          })),
          (tN[151] = sA),
          (tN[152] = eX))
        : (eX = tN[152]),
        tN[153] !== sJ || tN[154] !== eX
          ? ((eQ = (0, n.jsxs)("p", { className: "text-xs", children: [sJ, eX] })),
            (tN[153] = sJ),
            (tN[154] = eX),
            (tN[155] = eQ))
          : (eQ = tN[155]))
      let s0 = eQ
      if (a4 && ab) {
        let e, t
        return (
          tN[156] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(eL.C, { cardsOnly: !0 })), (tN[156] = e))
            : (e = tN[156]),
          tN[157] !== eZ || tN[158] !== iN
            ? ((t = iN ? { summary: s$, cta: eZ } : void 0), (tN[157] = eZ), (tN[158] = iN), (tN[159] = t))
            : (t = tN[159]),
          (0, n.jsx)(k.Suspense, {
            fallback: e,
            children: (0, n.jsx)(tT, {
              onClose: ab,
              onUpgrade: sX,
              disabled: sU,
              disclosures: s0,
              offerRef: sT,
              holidayOffer: sQ,
              trial: t,
            }),
          })
        )
      }
      tN[160] === Symbol.for("react.memo_cache_sentinel")
        ? ((e$ = (0, n.jsx)(B.A, { tagName: "span", ...eU.V })), (tN[160] = e$))
        : (e$ = tN[160])
      let s1 = e$,
        s2 = iW.some(tg),
        s5 = null == aD && it && s2
      if (null != t8) {
        let e
        ;(tN[161] !== t7 || tN[162] !== t8
          ? ((e = (0, n.jsx)(ey, { trial: t8, debug_now: t7 })), (tN[161] = t7), (tN[162] = t8), (tN[163] = e))
          : (e = tN[163]),
          (s1 = e))
      } else if ("personal" === nR && s5) {
        let e
        ;(tN[164] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(B.A, { tagName: "span", ...d.DZ.plusFreeTrialModalTitle })), (tN[164] = e))
          : (e = tN[164]),
          (s1 = e))
      }
      if (iv && a$) {
        let e
        return (
          tN[165] !== ab ? ((e = (0, n.jsx)(eL.C, { onClose: ab })), (tN[165] = ab), (tN[166] = e)) : (e = tN[166]),
          e
        )
      }
      return (
        tN[167] === Symbol.for("react.memo_cache_sentinel") ? ((eJ = { ref: n5 }), (tN[167] = eJ)) : (eJ = tN[167]),
        tN[168] !== t$ || tN[169] !== ab || tN[170] !== nf
          ? ((e0 =
              null == ab
                ? null
                : (0, n.jsx)(eS.d, { onClick: ab, safeAreaRight: nf.right, compact: !0, inlineIcon: t$ })),
            (tN[168] = t$),
            (tN[169] = ab),
            (tN[170] = nf),
            (tN[171] = e0))
          : (e0 = tN[171]),
        tN[172] !== e0 || tN[173] !== s1
          ? ((e2 = (0, n.jsx)(m.Dy, { className: "draggable", title: s1, closeButton: e0 })),
            (tN[172] = e0),
            (tN[173] = s1),
            (tN[174] = e2))
          : (e2 = tN[174]),
        tN[175] !== ay || tN[176] !== nL
          ? ((e5 = nL
              ? (0, n.jsxs)("div", {
                  className: "flex items-center gap-3 text-sm text-secondary",
                  role: "status",
                  children: [
                    (0, n.jsx)(B.A, {
                      id: "pricing.comparison.unavailable",
                      defaultMessage: "We couldn\u2019t load prices",
                    }),
                    (0, n.jsx)(H.$, {
                      onClick: ay,
                      color: "outline",
                      size: "dialog",
                      children: (0, n.jsx)(B.A, { id: "pricing.comparison.retry", defaultMessage: "Try again" }),
                    }),
                  ],
                })
              : null),
            (tN[175] = ay),
            (tN[176] = nL),
            (tN[177] = e5))
          : (e5 = tN[177]),
        tN[178] !== e5
          ? ((e3 = (0, n.jsx)(n.Fragment, { children: e5 })), (tN[178] = e5), (tN[179] = e3))
          : (e3 = tN[179]),
        tN[180] !== ng.accountId ||
        tN[181] !== ng.computeResidency ||
        tN[182] !== nk ||
        tN[183] !== nm ||
        tN[184] !== t3 ||
        tN[185] !== aW ||
        tN[186] !== nZ ||
        tN[187] !== nd ||
        tN[188] !== nR
          ? ((e8 = nk
              ? (0, n.jsx)(m.BR, {
                  reducedMotion: nZ,
                  value: nR,
                  onChange: (e) => {
                    ;(e !== nR && (n$(!1), n0(!1), (n7.current = null), n2(td)),
                      ny(e),
                      t3?.(e),
                      (0, ea.yy)(nd, R.AuP, {
                        ...(0, G.o)(
                          new URLSearchParams(window.location.search).get("referrer") ?? document.referrer,
                          ng.accountId,
                          ng.computeResidency,
                        ),
                        selectedTab: e,
                        previousTab: nR,
                        availableTabs: ["personal", "business"],
                        ...(null == aW ? {} : { pricingSessionId: aW }),
                      }))
                  },
                  ariaLabel: nm.formatMessage({ id: "pricing.comparison.audience", defaultMessage: "Plan type" }),
                  leftItem: {
                    value: "personal",
                    label: (0, n.jsx)(B.A, {
                      id: "settings.usage.pricingPlanPage.personalTab",
                      defaultMessage: "Personal",
                    }),
                  },
                  rightItem: {
                    value: "business",
                    label: (0, n.jsx)(B.A, {
                      id: "settings.usage.pricingPlanPage.businessTab",
                      defaultMessage: "Business",
                    }),
                  },
                })
              : null),
            (tN[180] = ng.accountId),
            (tN[181] = ng.computeResidency),
            (tN[182] = nk),
            (tN[183] = nm),
            (tN[184] = t3),
            (tN[185] = aW),
            (tN[186] = nZ),
            (tN[187] = nd),
            (tN[188] = nR),
            (tN[189] = e8))
          : (e8 = tN[189]),
        tN[190] !== sM || tN[191] !== sp
          ? ((ti = sp ? (0, n.jsx)("div", { className: "text-xs", children: sM }) : null),
            (tN[190] = sM),
            (tN[191] = sp),
            (tN[192] = ti))
          : (ti = tN[192]),
        tN[193] !== nh || tN[194] !== nr
          ? ((ts = nh ? (0, n.jsx)(q.w, { inDialog: nr }) : null), (tN[193] = nh), (tN[194] = nr), (tN[195] = ts))
          : (ts = tN[195]),
        tN[196] !== ti || tN[197] !== ts
          ? ((tj = (0, n.jsxs)(n.Fragment, { children: [ti, ts] })), (tN[196] = ti), (tN[197] = ts), (tN[198] = tj))
          : (tj = tN[198]),
        tN[199] !== nr || tN[200] !== nR
          ? ((tC =
              "business" === nR
                ? (0, n.jsx)(m.rP, {
                    renderLink: (e) =>
                      (0, n.jsx)(
                        Y.G,
                        {
                          className: "mx-1 font-medium",
                          appearance: "secondary",
                          href: "https://openai.com/chatgpt/enterprise/",
                          initiator: "open_in_browser_bridge",
                          openTarget: nr ? "external-browser" : void 0,
                          children: e,
                        },
                        "enterprise",
                      ),
                  })
                : null),
            (tN[199] = nr),
            (tN[200] = nR),
            (tN[201] = tC))
          : (tC = tN[201]),
        tN[202] !== tj || tN[203] !== tC
          ? ((tk = { legal: tj, enterprise: tC }), (tN[202] = tj), (tN[203] = tC), (tN[204] = tk))
          : (tk = tN[204]),
        tN[205] !== ad ||
        tN[206] !== t5 ||
        tN[207] !== nP ||
        tN[208] !== nE ||
        tN[209] !== aJ ||
        tN[210] !== nr ||
        tN[211] !== n_ ||
        tN[212] !== nR
          ? ((tS =
              null != ad && (t5 === es.x.FREE || nP || aJ || nE || (null != n_ && "business" === nR))
                ? (0, n.jsx)(eN, { ...ad, modal: nr, className: "countryDock-f4BPqa" })
                : null),
            (tN[205] = ad),
            (tN[206] = t5),
            (tN[207] = nP),
            (tN[208] = nE),
            (tN[209] = aJ),
            (tN[210] = nr),
            (tN[211] = n_),
            (tN[212] = nR),
            (tN[213] = tS))
          : (tS = tN[213]),
        (0, n.jsxs)(p.Dp, {
          as: "main",
          className: "page-F1Na4G",
          children: [
            (0, n.jsx)(p.a$, {
              className: "scrollArea-wGWYkx",
              compactMobileTypography: i4,
              contentProps: eJ,
              header: e2,
              introduction: e3,
              audienceSelector: e8,
              grid: {
                columnCount: iz.length,
                audience: nR,
                viewChangeCycle: n1,
                reducedMotion: nZ || (!0 === t$ && 0 === n1),
              },
              afterPlans: iK
                ? (0, n.jsx)("div", {
                    className: "mt-6 flex justify-center md:mt-8",
                    children: (0, n.jsx)(p.Vw, {
                      onClick: (e) => {
                        ;((n7.current = (0, p.Kq)(n5.current, e)), n$(!0), n0(!0), n2(tu))
                      },
                    }),
                  })
                : null,
              footer: tk,
              children: iz.map((e) => {
                var t, a, i, s
                if ("free_workspace" === e.id)
                  return (0, n.jsx)(
                    tw,
                    {
                      reducedMotion: nZ,
                      planId: "free_workspace",
                      highlighted: !1,
                      children: (0, n.jsx)(c.BZ, {
                        type: "standard",
                        actionsBeforePrice: !0,
                        plan: {
                          id: "free_workspace",
                          lookupType: es.x.FREE_WORKSPACE,
                          name: (0, n.jsx)(B.A, {
                            id: "pricing.comparison.freeWorkspace",
                            defaultMessage: "Free workspace",
                          }),
                          summary: (0, n.jsx)(B.A, { ...A.planSummary }),
                        },
                        price: {
                          content: (0, n.jsx)(tM, { reducedMotion: nZ, amount: s_(au?.monthlyAmounts.free, !0) }),
                        },
                        actions: (0, n.jsx)(v, { children: (0, n.jsx)(B.A, { ...A.currentPlanCta }) }),
                        features: (0, n.jsx)(P.wi, {
                          redesigned: !0,
                          children: ((t = x.uW),
                          [
                            { label: A.limitedModelAccess, icon: t.upgradePlan, categories: ["advanced_intelligence"] },
                            { label: A.privacyBuiltIn, icon: t.identity, categories: ["workspace_admin"] },
                            { label: A.limitedVideoAndImages, icon: t.imagesPro, categories: ["images_video"] },
                            { label: A.teamTools, icon: t.folderOpenThin, categories: ["projects_gpts"] },
                            { label: A.unlimitedCollaboratorInvites, icon: t.group, categories: ["workspace_admin"] },
                            { label: A.businessIntegrations, icon: t.addSources, categories: ["apps_integrations"] },
                          ]).map(tc),
                        }),
                      }),
                    },
                    "free_workspace",
                  )
                let u =
                  nV && ("plus" === e.id || "pro" === e.id || "team" === e.id)
                    ? (0, n.jsx)("span", {
                        className: "block text-xs",
                        children: (0, n.jsx)(B.A, {
                          id: "pricing.comparison.dots.extendedUsageNote.brandName",
                          defaultMessage: "{dots} have extended usage for a limited time.",
                          values: { dots: te },
                        }),
                      })
                    : null
                if ("team" === e.id) {
                  let e
                  return (
                    (e = iN ? s$ : (sH?.summary ?? iT?.metadata.summary ?? (0, n.jsx)(B.A, { ...i6 }))),
                    (0, n.jsxs)(
                      tw,
                      {
                        planId: "team",
                        reducedMotion: nZ,
                        highlighted: !0,
                        forehead: sQ,
                        children: [
                          (0, n.jsx)(c.BZ, {
                            type: "highlight",
                            actionsBeforePrice: !0,
                            plan: {
                              id: "team",
                              lookupType: "team",
                              name: (0, n.jsx)(B.A, { ...i7.team.planName }),
                              headline: (0, n.jsx)(B.A, { ...i7.team.headline }),
                              summary: e,
                              badge:
                                null == iT || iN
                                  ? null
                                  : (0, n.jsx)(c.fX, {
                                      metadata: iT.metadata,
                                      clockIcon: (0, n.jsx)(X.I, { asset: L.G }),
                                    }),
                              accessory: (0, n.jsx)(m.fI, {
                                reducedMotion: nZ,
                                fitLabels: !0,
                                shouldToggleSelected: !0,
                                className: "ms-auto shrink-0",
                                value: iR,
                                onChange: (e) => {
                                  null == a5 && iS(e)
                                },
                                ariaLabel: nm.formatMessage({
                                  id: "pricing.comparison.billingPeriod",
                                  defaultMessage: "Billing period",
                                }),
                                items: [
                                  {
                                    value: "year",
                                    label: (0, n.jsx)(B.A, {
                                      id: "pricing.comparison.annual",
                                      defaultMessage: "Annual",
                                    }),
                                  },
                                  {
                                    value: "month",
                                    label: (0, n.jsx)(B.A, {
                                      id: "pricing.comparison.monthly",
                                      defaultMessage: "Monthly",
                                    }),
                                  },
                                ],
                              }),
                            },
                            price: {
                              content: i3
                                ? (0, n.jsx)(o.p, {
                                    showBillingCadence: !0,
                                    seats: ["standard", "premium"].map((e) => {
                                      let t = au?.businessAmounts[e],
                                        a = t?.[iR],
                                        i = iF?.[e],
                                        s = "standard" === e ? sK : a
                                      "premium" !== e || null == a || null == i || i.shared || (s = (0, I.MG)(a, i))
                                      let o = s_(s, !0),
                                        c =
                                          null != iI &&
                                          "year" === iR &&
                                          t?.month != null &&
                                          null != t.year &&
                                          t.month > t.year
                                            ? s_(t.month, !0)?.formatted
                                            : void 0
                                      null != a && null != s && s < a && (c = s_(a, !0)?.formatted)
                                      let u = "standard" === e ? sY : void 0
                                      return (
                                        i?.shared
                                          ? (u = sk?.[e])
                                          : null != i &&
                                            null != a &&
                                            null != au &&
                                            (u = (0, M.nA)(nm, i, {
                                              monthlySeatPrice: a,
                                              currency: au.businessCurrencyCode,
                                              billingPeriod: iR,
                                            })),
                                        {
                                          id: e,
                                          label: (0, n.jsx)(B.A, {
                                            ...("standard" === e ? r._.standardSeatLabel : r._.premiumSeatLabel),
                                          }),
                                          originalPrice: c,
                                          promotionDuration: u,
                                          price:
                                            null == o
                                              ? (0, n.jsx)(tM, { reducedMotion: nZ, amount: null })
                                              : (0, n.jsx)(B.A, {
                                                  ...r._.seatPricePerMonth,
                                                  values: {
                                                    price: (0, n.jsx)(
                                                      ew,
                                                      { reducedMotion: nZ, value: o.formatted, amount: s, tabular: !1 },
                                                      `price-${nm.locale}-${au?.businessCurrencyCode}`,
                                                    ),
                                                    period: to,
                                                  },
                                                }),
                                          description: (0, n.jsx)(B.A, {
                                            ...("standard" === e
                                              ? l.a.standardSeatDescription
                                              : l.a.premiumSeatDescription),
                                          }),
                                        }
                                      )
                                    }),
                                  })
                                : (0, n.jsxs)(n.Fragment, {
                                    children: [
                                      iN && null != sS && null != sK && sK < sS
                                        ? (0, n.jsx)(tM, { reducedMotion: nZ, amount: sV, strikethrough: !0 })
                                        : null,
                                      (0, n.jsx)(
                                        tM,
                                        { reducedMotion: nZ, amount: sZ, numericAmount: sK, business: !0 },
                                        `${nm.locale}-${au?.businessCurrencyCode}`,
                                      ),
                                    ],
                                  }),
                              subtitle: iF?.standard?.shared
                                ? sk && (0, n.jsx)(e6.y, { terms: sk, showSeatRates: !i3 })
                                : !i3 &&
                                  (iF?.standard != null && null != sS && null != au
                                    ? (0, M.nA)(nm, iF.standard, {
                                        monthlySeatPrice: sS,
                                        currency: au.businessCurrencyCode,
                                        billingPeriod: iR,
                                      })
                                    : sY),
                            },
                            actions: (0, n.jsxs)("div", {
                              className: "flex flex-col gap-2",
                              children: [
                                nE && null != a_
                                  ? (0, n.jsx)(H.$, {
                                      className: "w-full justify-center",
                                      color: "accent",
                                      size: "beaconAction",
                                      radius: "full",
                                      disabled: null != a5,
                                      onClick: a_,
                                      children: (0, n.jsx)(B.A, { ...d.DZ.goToExistingWorkspace }),
                                    })
                                  : null,
                                (0, n.jsxs)(H.$, {
                                  className: "w-full justify-center",
                                  color: nE ? "secondary" : "accent",
                                  size: "beaconAction",
                                  radius: "full",
                                  disabled: sU,
                                  loading: a5 === es.x.SELF_SERVE_BUSINESS,
                                  onClick: sX,
                                  children: [
                                    nE ? null : (0, n.jsx)(S, { className: "size-4", "aria-hidden": "true" }),
                                    eZ,
                                  ],
                                }),
                              ],
                            }),
                            features: (0, n.jsx)(P.wi, {
                              redesigned: !0,
                              children: st.map((e) => {
                                let { icon: t, label: a } = e
                                return (0, n.jsx)(
                                  P.PX,
                                  {
                                    redesigned: !0,
                                    icon: (0, n.jsx)(tn, { icon: t, highlighted: !0 }),
                                    label: (0, n.jsx)(B.A, { ...eq(a, sg), values: tE(a) }),
                                  },
                                  a.id,
                                )
                              }),
                            }),
                            footer: (0, n.jsxs)(n.Fragment, { children: [s0, u] }),
                          }),
                          nq && !sU && (0, n.jsx)(eB, { debugEnabled: aT, userId: ng.userId, visible: i_ }),
                        ],
                      },
                      "team",
                    )
                  )
                }
                let p = (function ({
                    intl: e,
                    isProliteEnabled: t,
                    proReviewPlan: a,
                    canPurchaseReviewedProPlan: n,
                    pricingInfo: i,
                    loadingTargetPlan: s,
                    showProMaxToggle: l,
                  }) {
                    return [
                      {
                        value: es.x.PROLITE,
                        label: e.formatMessage(d.We.standard),
                        disabled:
                          !t || (null != a && !n(es.x.PROLITE)) || i?.monthlyAmounts.prolite == null || null != s,
                      },
                      {
                        value: es.x.PRO,
                        label: e.formatMessage(d.We.more),
                        disabled: (null != a && !n(es.x.PRO)) || i?.monthlyAmounts.pro == null || null != s,
                      },
                      ...(l
                        ? [
                            {
                              value: es.x.PROMAX,
                              label: e.formatMessage(d.We.max),
                              disabled: i?.monthlyAmounts.promax == null || (null != a && !n(es.x.PROMAX)) || null != s,
                            },
                          ]
                        : []),
                    ]
                  })({
                    intl: nm,
                    isProliteEnabled: ii,
                    proReviewPlan: al,
                    canPurchaseReviewedProPlan: nT,
                    pricingInfo: au,
                    loadingTargetPlan: a5,
                    showProMaxToggle: ia,
                  }),
                  h =
                    i2 &&
                    iJ.some((t) => {
                      let { targetPlan: a } = t
                      return a === e.targetPlan
                    })
                      ? `${i$}-${e.targetPlan}`
                      : void 0,
                  y = ni && "personal" === nR ? "plus" === e.id : e.highlighted,
                  { planName: b, featureSections: _ } = i7[e.id],
                  { headline: j, summary: k } = "plus" === e.id && null != sc ? sc : i7[e.id],
                  E =
                    e.targetPlan === es.x.PROLITE || e.targetPlan === es.x.PRO || e.targetPlan === es.x.PROMAX
                      ? {
                          advertisedFeatures:
                            ((a = { ...x.tt, dots: ec.yW.icon }),
                            (i = e.targetPlan),
                            (s =
                              !aH && "personal" === nR && nD("2468235248").get("show_faster_image_generation", !1)
                                ? x.tt.images
                                : void 0),
                            [
                              {
                                label: d.We.frontierModels,
                                icon: a.telescopePro,
                                categories: ["advanced_intelligence"],
                              },
                              ...(nK ? [{ label: d.We.assistant, icon: a.dots, categories: ["agents_research"] }] : []),
                              ...(null == s
                                ? []
                                : [{ label: d.We.fasterImageCreation, icon: s, categories: ["images_video"] }]),
                              {
                                label:
                                  "promax" === i
                                    ? d.We.maxUsage
                                    : "pro" === i
                                      ? d.We.moreUsage
                                      : "prolite" === i
                                        ? d.We.standardUsage
                                        : d.We.summaryUsage,
                                icon: a.codex,
                                categories: ["codex", "agents_research"],
                              },
                              {
                                label: d.We.memoryAndStorage,
                                icon: a.brainPro,
                                categories: ["memory", "uploads_storage"],
                              },
                              { label: d.We.earlyAccess, icon: a.sparklePlus },
                              { label: d.op.noAds, icon: a.checkmark },
                            ]),
                        }
                      : _[0],
                  O = (function (e, t, a) {
                    if (!t) return e
                    let n = e.map((e) => ({ ...e, icon: (e.label.id && e7.get(e.label.id)) || e.icon }))
                    if ("pro" === a && !n.some(({ categories: e }) => e?.includes("images_video"))) {
                      let e = n.findIndex(({ categories: e }) => e?.includes("codex"))
                      e >= 0 && n.splice(e, 0, { label: eH, icon: e1, categories: ["images_video"] })
                    }
                    return n
                  })(E.advertisedFeatures, sg, e.id),
                  T =
                    nK && "plus" === e.id
                      ? [
                          ...O.slice(0, 1),
                          { label: tt.benefit, icon: ec.yW.icon, categories: ["agents_research"] },
                          ...O.slice(1),
                        ]
                      : O,
                  F = aF?.[e.targetPlan],
                  U = F?.metadata.promo_campaign_id === M.hY,
                  D = a2 && "plus" === e.id,
                  G = !!aU?.campaignId && F?.promoCode === aU.campaignId,
                  W = nI && "downgrade" === e.action,
                  K = F?.metadata ?? null,
                  V =
                    "current" === e.action &&
                    ((!aJ && K?.plan_type_change === "equal") ||
                      (aJ &&
                        e.targetPlan !== es.x.FREE &&
                        (0, f.tg)({ eligibleOffers: aa, planName: (0, e4.K)(e.targetPlan) }) &&
                        (a2 || (e.targetPlan === aD && K?.plan_type_change === "equal")))),
                  Z = y && "plus" === e.id && "no_recommendation" !== z,
                  q = au?.monthlyAmounts[e.targetPlan],
                  Q =
                    null == au
                      ? void 0
                      : {
                          price: au.taxConfig?.[e.targetPlan]?.month,
                          taxPercent: au.taxConfig?.tax_percent,
                          minorUnitExponent: au.minorUnitExponent,
                        },
                  $ = "current" === e.action && !V && null != aP,
                  J = "current" === e.action ? V : null != K,
                  ee = (0, f.CJ)({ promoCode: F?.promoCode, referralCode: F?.referralCode, promoMetadata: K }),
                  et = !aJ && !ee && ("upgrade" === e.action || J),
                  en = et && (ah?.scope === "upgrades_and_promotions" || J) ? ah?.onClick : void 0,
                  ei = et && a6,
                  el = iH(e, ee) || ("pro" === e.id && nN) || ei || ("current" === e.action && !V && !$),
                  er = e.targetPlan === es.x.PROMAX || (e.targetPlan === es.x.PRO && ss),
                  eo = y && !el && null == en && nq,
                  eu = null != K && null != q ? (0, f.ME)(q, K, Q) : q,
                  ed =
                    null != K && null != q && null != au
                      ? (0, M.ZI)({
                          intl: nm,
                          planName: e.targetPlan,
                          promoMetadata: K,
                          promoCampaignId: F?.campaignId,
                          daysUntilPlanRenews: aB,
                          planRenewsAt: e.targetPlan === es.x.GO ? (aG ?? void 0) : void 0,
                          formattedCost: nm.formatNumber(q, {
                            style: "currency",
                            currency: au.currencyCode,
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 2,
                          }),
                          formattedDiscountedCost: nm.formatNumber(Math.max(0, (0, I.M3)(q, K.discount, Q)), {
                            style: "currency",
                            currency: au.currencyCode,
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 2,
                          }),
                        })
                      : null,
                  eg = y ? "accent" : "primary"
                ;(nk && "downgrade" === e.action && (eg = "primary"),
                  "current" !== e.action || V || (eg = "outlineGhost"))
                let ep = null != t8 && "plus" === e.id && ("upgrade" === e.action || ("current" === e.action && a2)),
                  em = "current" === e.action && !V && !$ && !ep,
                  eh = (0, n.jsx)(tI, {
                    card: e,
                    isDowngradeBlockedBySchedule: W,
                    downgradeCopy: iY.includes(e) ? iQ : "existing",
                    paidPlanCtaMessage: az,
                    currentPlanActionable: V,
                    showRejoinPlus: na || ni,
                    showRejoinPro: nn && t5 === es.x.PLUS && !aJ,
                    showChurnedProRejoin: "churned_pro_rejoin" === iw && "pro" === e.id && e.targetPlan === iA,
                    offer: K,
                    freeTrialCtaVariant: ns,
                  })
                $
                  ? (eh = (0, n.jsx)(B.A, {
                      id: "pricingPlanPage.renewCurrentPlan",
                      defaultMessage: "Renew subscription",
                    }))
                  : ep
                    ? (eh = (0, n.jsx)(eP, { trial: t8 }))
                    : G &&
                      "plus" === e.id &&
                      "upgrade" === e.action &&
                      (eh = (0, n.jsx)(B.A, {
                        id: "pricing.comparison.upgradePlus",
                        defaultMessage: "Upgrade to Plus",
                      }))
                let ef = (0, n.jsx)(B.A, { ...(!nk ? b : g.cU[e.id]) })
                return (
                  D && (ef = (0, n.jsx)(B.A, { id: "pricing.comparison.plusTrial", defaultMessage: "Plus trial" })),
                  (0, n.jsxs)(
                    tw,
                    {
                      reducedMotion: nZ,
                      planId: e.id,
                      highlighted: y,
                      children: [
                        (0, n.jsx)(c.BZ, {
                          type: y ? "highlight" : "standard",
                          actionsBeforePrice: nk,
                          plan: {
                            id: e.id,
                            lookupType: e.targetPlan,
                            name: ef,
                            headline: (0, n.jsx)(B.A, { ...j }),
                            summary: (0, n.jsx)(B.A, { ...k }),
                            accessory:
                              "pro" === e.id
                                ? (0, n.jsx)("div", {
                                    className: "max-w-full min-w-0 shrink-0",
                                    children: (0, n.jsx)(m.fI, {
                                      reducedMotion: nZ,
                                      value: ij,
                                      onChange: (e) => {
                                        null == a5 &&
                                          e !== ij &&
                                          ((0, ea.yy)(nd, R.AuP, {
                                            previousTab: ij,
                                            selectedTab: e,
                                            availableTabs: p.map(tr),
                                            pricingSessionId: aW,
                                          }),
                                          nv(e))
                                      },
                                      ariaLabel: nm.formatMessage({
                                        id: "pricing.comparison.proUsage",
                                        defaultMessage: "Pro usage",
                                      }),
                                      items: p,
                                    }),
                                  })
                                : null,
                            badge: G
                              ? null != q &&
                                (0, n.jsx)(c.KD, {
                                  hasIcon: !0,
                                  children: (0, n.jsxs)("span", {
                                    className: "inline-flex items-center gap-1",
                                    children: [
                                      (0, n.jsx)(X.I, { asset: L.G }),
                                      (0, n.jsx)(B.A, { ...w.W.limitedTime }),
                                    ],
                                  }),
                                })
                              : (0, n.jsxs)(n.Fragment, {
                                  children: [
                                    D
                                      ? (0, n.jsx)(c.KD, {
                                          children: (0, n.jsx)(B.A, {
                                            id: "pricing.comparison.currentTrial",
                                            defaultMessage: "Current trial",
                                          }),
                                        })
                                      : null,
                                    D || null == K || U || (iV && "plus" === e.id)
                                      ? null
                                      : (0, n.jsx)(c.fX, { metadata: K, clockIcon: (0, n.jsx)(X.I, { asset: L.G }) }),
                                    !D && (null == K || (iV && "plus" === e.id)) && Z
                                      ? (0, n.jsx)(c.KD, { children: (0, n.jsx)(B.A, { ...d.DZ.plusBadge }) })
                                      : null,
                                  ],
                                }),
                          },
                          price: {
                            content: (0, n.jsxs)(n.Fragment, {
                              children: [
                                !G && null != eu && null != q && eu < q
                                  ? (0, n.jsx)(tM, { reducedMotion: nZ, amount: s_(q), strikethrough: !0 })
                                  : null,
                                (0, n.jsx)(tM, {
                                  reducedMotion: nZ,
                                  amount: s_(eu),
                                  numericAmount: "pro" === e.id ? eu : void 0,
                                  taxInformation: (0, n.jsx)(C.O, {
                                    config: au?.taxConfig,
                                    price: au?.taxConfig?.[e.targetPlan]?.month,
                                    amount: eu,
                                  }),
                                }),
                              ],
                            }),
                          },
                          actions: (0, n.jsxs)(n.Fragment, {
                            children: [
                              em
                                ? (0, n.jsx)(v, { children: eh })
                                : (0, n.jsxs)(H.$, {
                                    className: "w-full justify-center",
                                    color: eg,
                                    "aria-describedby": h,
                                    size: "beaconAction",
                                    radius: "full",
                                    disabled: el,
                                    loading: ei || a5 === e.targetPlan,
                                    onClick: (t) => {
                                      ;(et && "upgrade" === e.action && !J && ah?.onOrdinaryUpgradeAttempt?.(),
                                        $
                                          ? aP()
                                          : null != en
                                            ? en("current" === e.action ? "upgrade" : e.action, e.targetPlan)
                                            : ("current" !== e.action || V) &&
                                              av(
                                                "current" === e.action ? "upgrade" : e.action,
                                                e.targetPlan,
                                                t,
                                                iR,
                                                E.advertisedFeatures.map(tl),
                                              ))
                                    },
                                    children: [
                                      y && ((null != t8 && V) || (nk ? "upgrade" === e.action : "current" !== e.action))
                                        ? (0, n.jsx)(S, { className: "size-4", "aria-hidden": "true" })
                                        : null,
                                      eh,
                                    ],
                                  }),
                              "pro" === e.id && nN && !a3
                                ? (0, n.jsxs)("div", {
                                    className: "flex flex-col gap-2 text-sm text-secondary",
                                    role: "status",
                                    children: [
                                      (0, n.jsx)(B.A, {
                                        id: "pricing.comparison.proOptionUnavailable",
                                        defaultMessage: "This Pro option is currently unavailable",
                                      }),
                                      null != ay
                                        ? (0, n.jsx)(H.$, {
                                            onClick: ay,
                                            color: "outline",
                                            size: "dialog",
                                            children: (0, n.jsx)(B.A, {
                                              id: "pricing.comparison.retry",
                                              defaultMessage: "Try again",
                                            }),
                                          })
                                        : null,
                                    ],
                                  })
                                : null,
                              null != h &&
                                (0, n.jsx)("p", {
                                  id: h,
                                  className: "mt-2 text-center text-xs text-secondary",
                                  children: (0, n.jsx)(B.A, {
                                    id: "pricing.comparison.cancelAnytime",
                                    defaultMessage: "No commitment. Cancel anytime.",
                                  }),
                                }),
                            ],
                          }),
                          features: (0, n.jsx)("div", {
                            "data-pro-ultrafast": er,
                            "data-reduced-motion": nZ,
                            children: (0, n.jsxs)(P.wi, {
                              className: "pro" === e.id ? "proFeatureList-qMR7OV" : void 0,
                              redesigned: !0,
                              label:
                                null == E.label || (iV && "plus" === e.id) ? void 0 : (0, n.jsx)(B.A, { ...E.label }),
                              children: [
                                "pro" === e.id
                                  ? (0, n.jsx)(P.PX, {
                                      className: "ultrafastFeature-C1N_Ch",
                                      position: "absolute",
                                      ariaHidden: !er,
                                      redesigned: !0,
                                      icon: (0, n.jsx)(X.I, {
                                        asset: N,
                                        className: y ? "shrink-0 text-(--icon-accent)" : "shrink-0 text-tertiary",
                                      }),
                                      label: (0, n.jsx)(B.A, { ...d.We.ultrafastSpeed }),
                                    })
                                  : null,
                                T.map((t) => {
                                  var a
                                  let i,
                                    { icon: s, label: l, categories: r } = t,
                                    o = l.id
                                  return (
                                    l.id === d.We.assistant.id
                                      ? (i = (0, n.jsx)(B.A, {
                                          id: "pricing.comparison.dots.proBenefit.brandName",
                                          defaultMessage: "{dots} that can take on more",
                                          values: { dots: te },
                                        }))
                                      : "pro" === e.id && ((a = l), tR.some((e) => e.id === a.id))
                                        ? ((o = "pro-usage"), (i = (0, n.jsx)(tO, { message: l, useVerbCopy: sg })))
                                        : (i =
                                            sP && "go" === e.id && l.id === sh
                                              ? sC
                                              : (0, n.jsx)(B.A, { ...eq(l, sg, e.id), values: tE(l) })),
                                    "pro" === e.id && r?.includes("images_video") && (o = "pro-image-speed"),
                                    (0, n.jsx)(
                                      P.PX,
                                      { redesigned: !0, icon: (0, n.jsx)(tn, { icon: s, highlighted: y }), label: i },
                                      o,
                                    )
                                  )
                                }),
                              ],
                            }),
                          }),
                          footer:
                            ("plus" === e.id && null == ed && null == u) || ("go" === e.id && sP)
                              ? null
                              : (0, n.jsxs)("div", {
                                  className: "relative mt-3 flex flex-col text-xs",
                                  children: [
                                    null != ed
                                      ? (0, n.jsx)("div", {
                                          children: (0, n.jsx)(ez.z, { disclaimer: ed.disclaimer, modal: nr }),
                                        })
                                      : null,
                                    null == ed && "go" === e.id ? (0, n.jsx)("div", { children: sC }) : null,
                                    "pro" === e.id && (null == ed || U)
                                      ? (0, n.jsx)(B.A, {
                                          ...d.We.disclaimer,
                                          values: {
                                            lineBreak: " ",
                                            link: (e) =>
                                              sA("https://help.openai.com/articles/9793128-what-is-chatgpt-pro", e),
                                          },
                                        })
                                      : null,
                                    "free" === e.id ? (0, n.jsx)("div", { children: sM }) : null,
                                    "pro" === e.id && nl
                                      ? (0, n.jsx)(Y.G, {
                                          className: "font-medium",
                                          appearance: "secondary",
                                          href: e9,
                                          initiator: "open_in_browser_bridge",
                                          openTarget: nr ? "external-browser" : void 0,
                                          children: (0, n.jsx)(B.A, { ...d.DZ.billingHelp }),
                                        })
                                      : null,
                                    u,
                                  ],
                                }),
                        }),
                        eo && (0, n.jsx)(eB, { debugEnabled: aT, userId: ng.userId, visible: i_ }),
                      ],
                    },
                    e.id,
                  )
                )
              }),
            }),
            tS,
          ],
        })
      )
    }
    function tl(e) {
      let { label: t } = e
      return t
    }
    function tr(e) {
      let { value: t } = e
      return t
    }
    function to(e) {
      return (0, n.jsx)(o.e, { children: e }, "period")
    }
    function tc(e) {
      let { icon: t, label: a } = e
      return (0, n.jsx)(
        P.PX,
        { redesigned: !0, icon: (0, n.jsx)(tn, { icon: t }), label: (0, n.jsx)(B.A, { ...a }) },
        a.id,
      )
    }
    function tu(e) {
      return e + 1
    }
    function td(e) {
      return e + 1
    }
    function tg(e) {
      return "plus" === e.id
    }
    function tp(e) {
      let { label: t } = e
      return t
    }
    function tm(e) {
      return e.isIntersecting && e.intersectionRatio >= 0.5
    }
    function th(e) {
      return "go" === e.id
    }
    function tf(e) {
      return "free" === e.id
    }
    function tx(e) {
      let { label: t } = e
      return eq(t, !0) !== t
    }
    function ty(e) {
      return "targetPlan" in e && e.targetPlan === es.x.PRO
    }
    function tb(e) {
      return "team" === e.id
    }
    function tv(e) {
      return e.isIntersecting && e.intersectionRatio >= 0.5
    }
    function tP(e) {
      return "team" === e.id
    }
    function t_(e) {
      return "pro" === e.id
    }
    function tA(e) {
      return e?.plan_type_change === "equal" || e?.plan_type_change === "downgrade"
    }
    function tw(e) {
      let t,
        a,
        s = (0, i.c)(8),
        { reducedMotion: l, planId: r, children: o, highlighted: c, forehead: d } = e,
        g = c ? "highlight" : "standard",
        p = l ? "transition-none" : void 0
      return (
        s[0] !== o || s[1] !== d || s[2] !== g || s[3] !== p
          ? ((t = (0, n.jsx)(u.u, { type: g, className: p, forehead: d, children: o })),
            (s[0] = o),
            (s[1] = d),
            (s[2] = g),
            (s[3] = p),
            (s[4] = t))
          : (t = s[4]),
        s[5] !== r || s[6] !== t
          ? ((a = (0, n.jsx)(u.i, { planId: r, children: t })), (s[5] = r), (s[6] = t), (s[7] = a))
          : (a = s[7]),
        a
      )
    }
    function tM(e) {
      let t,
        a,
        s,
        l,
        o,
        c,
        u,
        d = (0, i.c)(27),
        { reducedMotion: g, amount: p, numericAmount: m, taxInformation: f, business: x, strikethrough: y } = e,
        v = void 0 !== x && x,
        P = void 0 !== y && y
      if (null == p) {
        let e,
          t,
          a = !g && "animate-pulse"
        return (
          d[0] !== a ? ((e = (0, b.A)("h-6 w-20 rounded bg-text/10", a)), (d[0] = a), (d[1] = e)) : (e = d[1]),
          d[2] !== e ? ((t = (0, n.jsx)("span", { className: e })), (d[2] = e), (d[3] = t)) : (t = d[3]),
          t
        )
      }
      d[4] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, n.jsx)(h.q, {})), (d[4] = t)) : (t = d[4])
      let _ = t
      if (v) {
        let e
        ;(d[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(B.A, { ...r._.businessChatGptAndCodexPriceFrequency })), (d[5] = e))
          : (e = d[5]),
          (_ = e))
      }
      d[6] !== p.parts ? ((a = p.parts.filter(tS).map(tk).join("")), (d[6] = p.parts), (d[7] = a)) : (a = d[7])
      let A = a,
        w = p.formatted
      return (
        d[8] !== p.parts ? ((s = p.parts.filter(tC).map(tj).join("")), (d[8] = p.parts), (d[9] = s)) : (s = d[9]),
        d[10] !== v || d[11] !== A || d[12] !== m || d[13] !== g
          ? ((l = v || null != m ? (0, n.jsx)(ew, { reducedMotion: g, value: A, amount: m, tabular: !v }) : A),
            (d[10] = v),
            (d[11] = A),
            (d[12] = m),
            (d[13] = g),
            (d[14] = l))
          : (l = d[14]),
        d[15] !== p.formatted || d[16] !== P || d[17] !== s || d[18] !== l
          ? ((o = (0, n.jsx)(h.D5, { strikethrough: P, screenReaderText: w, currency: s, amount: l })),
            (d[15] = p.formatted),
            (d[16] = P),
            (d[17] = s),
            (d[18] = l),
            (d[19] = o))
          : (o = d[19]),
        d[20] !== _ || d[21] !== P || d[22] !== f
          ? ((c = P
              ? null
              : (0, n.jsxs)(h.sV, {
                  children: [_, null != f ? (0, n.jsxs)(n.Fragment, { children: [" ", f] }) : null],
                })),
            (d[20] = _),
            (d[21] = P),
            (d[22] = f),
            (d[23] = c))
          : (c = d[23]),
        d[24] !== o || d[25] !== c
          ? ((u = (0, n.jsxs)(n.Fragment, { children: [o, c] })), (d[24] = o), (d[25] = c), (d[26] = u))
          : (u = d[26]),
        u
      )
    }
    function tj(e) {
      return e.value
    }
    function tC(e) {
      return "currency" === e.type
    }
    function tk(e) {
      return e.value
    }
    function tS(e) {
      return "currency" !== e.type
    }
    function tI(e) {
      let t,
        a = (0, i.c)(23),
        {
          card: s,
          downgradeCopy: l,
          isDowngradeBlockedBySchedule: r,
          paidPlanCtaMessage: o,
          currentPlanActionable: c,
          showRejoinPlus: u,
          showRejoinPro: g,
          showChurnedProRejoin: p,
          offer: m,
          freeTrialCtaVariant: h,
        } = e
      if (r) {
        let e
        return (
          a[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(B.A, { ...d.DZ.planChangeScheduled })), (a[0] = e))
            : (e = a[0]),
          e
        )
      }
      if ("current" === s.action && !c) {
        let e
        return (
          a[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(B.A, { id: "pricing.comparison.current", defaultMessage: "Your current plan" })),
              (a[1] = e))
            : (e = a[1]),
          e
        )
      }
      if (tA(m)) {
        let e
        return (
          a[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(B.A, { ...w.W.applyToSubscription })), (a[2] = e))
            : (e = a[2]),
          e
        )
      }
      if ("downgrade" === s.action) {
        let e
        if ("switch" === l && "pro" === s.id) {
          let e
          return (
            a[3] !== s.targetPlan
              ? ((e = (0, n.jsx)(B.A, {
                  id: "pricing.comparison.switchToPaidPlan",
                  defaultMessage: "Switch to {targetPlan, select, prolite {Pro 100} pro {Pro 200} other {Pro}}",
                  values: { targetPlan: s.targetPlan },
                })),
                (a[3] = s.targetPlan),
                (a[4] = e))
              : (e = a[4]),
            e
          )
        }
        if ("downgrade" === l) {
          let e
          return (
            a[5] !== s.targetPlan
              ? ((e = (0, n.jsx)(B.A, {
                  id: "pricing.comparison.downgradeToPlan",
                  defaultMessage:
                    "Downgrade to {targetPlan, select, go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} other {Pro}}",
                  values: { targetPlan: s.targetPlan },
                })),
                (a[5] = s.targetPlan),
                (a[6] = e))
              : (e = a[6]),
            e
          )
        }
        if ("go" === s.id) {
          let e
          return (
            a[7] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, n.jsx)(B.A, { ...d.DZ.goDowngrade })), (a[7] = e))
              : (e = a[7]),
            e
          )
        }
        if ("plus" === s.id) {
          let e
          return (
            a[8] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, n.jsx)(B.A, { ...d.DZ.plusDowngrade })), (a[8] = e))
              : (e = a[8]),
            e
          )
        }
        return (
          a[9] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(B.A, { id: "pricing.comparison.downgrade", defaultMessage: "Downgrade plan" })),
              (a[9] = e))
            : (e = a[9]),
          e
        )
      }
      if (null != m) {
        let e, t
        return (
          a[10] !== s.id || a[11] !== h || a[12] !== m
            ? ((e = (0, M.w5)(m) ? (0, M._$)("plus" === s.id, h) : w.W.claimSpecialOffer),
              (a[10] = s.id),
              (a[11] = h),
              (a[12] = m),
              (a[13] = e))
            : (e = a[13]),
          a[14] !== e ? ((t = (0, n.jsx)(B.A, { ...e })), (a[14] = e), (a[15] = t)) : (t = a[15]),
          t
        )
      }
      if ("plus" === s.id && u) {
        let e
        return (
          a[16] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(B.A, { ...d.i$.rejoinPlus })), (a[16] = e))
            : (e = a[16]),
          e
        )
      }
      if ("upgrade" === s.action && (p || (g && s.targetPlan === es.x.PRO))) {
        let e
        return (
          a[17] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(B.A, { id: "pricing.comparison.rejoinPro", defaultMessage: "Rejoin Pro" })), (a[17] = e))
            : (e = a[17]),
          e
        )
      }
      if (null != o && "upgrade" === s.action && "free" !== s.id) {
        let e
        return (a[18] !== o ? ((e = (0, n.jsx)(B.A, { ...o })), (a[18] = o), (a[19] = e)) : (e = a[19]), e)
      }
      if ("go" === s.id) {
        let e
        return (
          a[20] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(B.A, { id: "pricing.comparison.upgradeGo", defaultMessage: "Upgrade to Go" })),
              (a[20] = e))
            : (e = a[20]),
          e
        )
      }
      if ("plus" === s.id) {
        let e
        return (
          a[21] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(B.A, { id: "pricing.comparison.upgradePlus", defaultMessage: "Upgrade to Plus" })),
              (a[21] = e))
            : (e = a[21]),
          e
        )
      }
      return (
        a[22] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, n.jsx)(B.A, { id: "pricing.comparison.upgradePro", defaultMessage: "Upgrade to Pro" })),
            (a[22] = t))
          : (t = a[22]),
        t
      )
    }
    function tE(e) {
      return e.id === tt.benefit.id ? { dots: te } : void 0
    }
    let tR = [d.We.standardUsage, d.We.moreUsage, d.We.maxUsage]
    function tO(e) {
      let t,
        a,
        s = (0, i.c)(5),
        { message: l, useVerbCopy: r } = e
      return (
        s[0] !== l || s[1] !== r
          ? ((t = tR.map((e) =>
              (0, n.jsx)(
                "span",
                {
                  className: "featureCopyVariant-PGLI4N",
                  "aria-hidden": e.id !== l.id,
                  style: { visibility: e.id === l.id ? "visible" : "hidden" },
                  children: (0, n.jsx)(B.A, { ...eq(e, r) }),
                },
                e.id,
              ),
            )),
            (s[0] = l),
            (s[1] = r),
            (s[2] = t))
          : (t = s[2]),
        s[3] !== t
          ? ((a = (0, n.jsx)("span", { className: "featureCopy-BGG0zf", children: t })), (s[3] = t), (s[4] = a))
          : (a = s[4]),
        a
      )
    }
    let tT = (0, k.lazy)(async () => ({
      default: (await Promise.all([a.e(910996), a.e(88303), a.e(709139)]).then(() => a("dCuz"))).BusinessUpgradeModal,
    }))
  },
  hXxx(e, t, a) {
    var n = a("H5Qk")
    let i = (0, n.zR)({ id: "pricing.comparison.title", defaultMessage: "Upgrade your plan" }),
      s = (0, n.YK)({
        free: { id: "pricingPlanConstants.free.name", defaultMessage: "Free" },
        plus: { id: "pricingPlanConstants.plus.name", defaultMessage: "Plus" },
        go: { id: "pricingPlanConstants.go.name", defaultMessage: "Go" },
        team: { id: "pricingPlanConstants.teams.teamPlanName", defaultMessage: "Business" },
        pro: { id: "pricingPlanConstants.pro.name", defaultMessage: "Pro" },
      })
    a.d(t, {}, { V: i, c: s })
  },
  L1kM(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      s = a("Uokk"),
      l = a("ZtSy")
    a.d(
      t,
      {},
      {
        z: function (e) {
          let t,
            a,
            r = (0, i.c)(6),
            { disclaimer: o, modal: c } = e
          return (
            r[0] !== o || r[1] !== c
              ? ((t = {
                  article: (e) =>
                    (0, n.jsx)(
                      l.G,
                      {
                        className: "font-medium",
                        appearance: "secondary",
                        href: o.article,
                        initiator: "open_in_browser_bridge",
                        openTarget: c ? "external-browser" : void 0,
                        children: e,
                      },
                      "article",
                    ),
                }),
                (r[0] = o),
                (r[1] = c),
                (r[2] = t))
              : (t = r[2]),
            r[3] !== o || r[4] !== t
              ? ((a = (0, n.jsx)(s.A, { ...o, values: t })), (r[3] = o), (r[4] = t), (r[5] = a))
              : (a = r[5]),
            a
          )
        },
      },
    )
  },
  pNGi(e, t, a) {
    var n = a("XyTt"),
      i = a("RqCy"),
      s = a("CLax"),
      l = a("smwl"),
      r = a("OWtl"),
      o = a("LH8k"),
      c = a("eShZ"),
      u = a("laUo"),
      d = a("FuzG")
    let g = (0, i.OP)(r.u, (e, t) => e.signal$(null, null))
    a.d(
      t,
      {},
      {
        Yt: g,
        c3: function (e, t) {
          let a = e?.entitlement.scheduled_plan_change
          if (
            t?.schedule == null ||
            t.from !== e?.account.plan_type ||
            t.schedule.plan_type !== a?.plan_type ||
            t.schedule.changes_at !== a?.changes_at
          )
            return a
        },
        dd: function (e, t, a) {
          let n = e.query.getData(s.sE, t)?.accounts[t]
          ;(e
            .resolve(g, t)
            .set({ upgrade: a, from: n?.account.plan_type, schedule: n?.entitlement.scheduled_plan_change }),
            e.queryClient.removeQueries({ queryKey: (0, l.zJ)(t) }))
        },
        ub: async function (e, t, a, n, i, r) {
          let { accountId: o } = t,
            [c, u] = await Promise.all([
              e.queryClient.fetchQuery({ ...e.query.getOptions(s.sE, o), staleTime: 0 }),
              e.queryClient.fetchQuery((0, l.Ie)(o, n)),
            ])
          if (!r() || e.get(g, o) !== i) return "unavailable"
          let p = c?.accounts[o]?.account.plan_type,
            m = u?.plan_type
          return null == p || null == m
            ? "unavailable"
            : p !== a || m !== a
              ? (await e.queryClient.invalidateQueries({ queryKey: ["accounts", "check"] }),
                (m === i.upgrade && (p === i.upgrade || p === i.from)) || (p === i.upgrade && m === i.from))
                ? (0, d.J)(t.updatedPlan) === i.upgrade && null == t.promoCampaign && null == t.promoCode
                  ? "already-upgraded"
                  : "reselect"
                : "unavailable"
              : (await e.queryClient.fetchQuery({ ...(0, l.vt)(t), staleTime: 0 }), r() && e.get(g, o) === i)
                ? (e.resolve(g, o).set(null), "confirmed")
                : "unavailable"
        },
        yB: async function (e, t, { currentPlan: a, userId: i, trigger: r }) {
          try {
            return await e.queryClient.fetchQuery((0, l.vt)(t))
          } catch (p) {
            if (
              !(p instanceof c.FetchError) ||
              400 !== p.status ||
              (0, o.d)(p)?.message !== "Unsupported subscription processor" ||
              "upgrade" !== (0, u.aL)({ currentPlan: a, targetPlan: (0, d.J)(t.updatedPlan) })
            )
              throw p
            let l = await (0, n.gI)().catch(() => null),
              g = e.query.getData(s.sE, t.accountId)?.accounts[t.accountId]
            if (null == g || l?.getSubscriptionManagementSource(g) !== "app_store") throw p
            return {
              account: g,
              userId: i,
              managementSource: "app_store",
              returnFocusTo: r instanceof HTMLElement ? r : void 0,
            }
          }
        },
      },
    )
  },
  FuzG(e, t, a) {
    var n = a("LjYy")
    a.d(
      t,
      {},
      {
        J: function (e) {
          switch (e) {
            case "chatgptgoplan":
              return n.x.GO
            case "chatgptplusplan":
              return n.x.PLUS
            case "chatgptprolite":
              return n.x.PROLITE
            case "chatgptpro":
              return n.x.PRO
            case "chatgptpromax":
              return n.x.PROMAX
          }
        },
        K: function (e) {
          switch (e) {
            case n.x.GO:
              return "chatgptgoplan"
            case n.x.PLUS:
              return "chatgptplusplan"
            case n.x.PROLITE:
              return "chatgptprolite"
            case n.x.PRO:
              return "chatgptpro"
            case n.x.PROMAX:
              return "chatgptpromax"
          }
        },
      },
    )
  },
  XyTt(e, t, a) {
    async function n() {
      return (
        await Promise.all([
          a.e(967847),
          a.e(661727),
          a.e(822815),
          a.e(426774),
          a.e(9712),
          a.e(36498),
          a.e(260379),
          a.e(660103),
          a.e(549259),
          a.e(337938),
          a.e(47586),
          a.e(68822),
          a.e(165222),
          a.e(318619),
        ]).then(() => a("XP0n"))
      ).CreditPurchasePage
    }
    a.d(
      t,
      {},
      {
        At: async function () {
          return (await Promise.all([a.e(426774), a.e(58911)]).then(() => a("ZaEi"))).openRenewalHeaderAction
        },
        Bh: async function () {
          return (await Promise.all([a.e(819786), a.e(156201), a.e(458458)]).then(() => a("sZbR")))
            .SubscriptionPaymentRecoveryEntrypoint
        },
        Bs: async function () {
          return (
            await Promise.all([
              a.e(673156),
              a.e(967847),
              a.e(661727),
              a.e(822815),
              a.e(426774),
              a.e(9712),
              a.e(36498),
              a.e(260379),
              a.e(660103),
              a.e(549259),
              a.e(337938),
              a.e(47586),
              a.e(68822),
              a.e(165222),
              a.e(279068),
              a.e(276844),
              a.e(260496),
              a.e(45606),
              a.e(274388),
            ]).then(() => a("mAkj"))
          ).PurchasePage
        },
        Ci: async function () {
          return (await Promise.all([a.e(156201), a.e(486447)]).then(() => a("FKCB"))).openBeaconSubscriptionRenewal
        },
        Eq: async function () {
          return (
            await Promise.all([
              a.e(673156),
              a.e(967847),
              a.e(661727),
              a.e(836862),
              a.e(260379),
              a.e(660103),
              a.e(549259),
              a.e(337938),
              a.e(701470),
              a.e(441492),
            ]).then(() => a("dLJT"))
          ).OfferPage
        },
        F1: async function () {
          return (await a.e(93371).then(() => a("rEO6"))).BusinessSeatPaymentMethodPicker
        },
        GK: async function () {
          return (await Promise.all([a.e(426774), a.e(296753), a.e(659258)]).then(() => a("evRn")))
            .BillingInformationDialog
        },
        Gi: async function () {
          let [e, t] = await Promise.all([
            Promise.all([a.e(822815), a.e(426774), a.e(9712), a.e(36498), a.e(393623), a.e(22739)]).then(() =>
              a("Rh1G"),
            ),
            a.e(451779).then(() => a("c6ZW")),
          ])
          return {
            DelinquentUpgradeDialog: e.DelinquentUpgradeDialog,
            prepareDelinquentUpgrade: t.prepareDelinquentUpgrade,
          }
        },
        Hm: async function () {
          return (
            await Promise.all([
              a.e(822815),
              a.e(426774),
              a.e(9712),
              a.e(36498),
              a.e(393623),
              a.e(332236),
              a.e(823593),
            ]).then(() => a("IpWz"))
          ).GoRetentionOffer
        },
        Hu: async function () {
          return (
            await Promise.all([
              a.e(967847),
              a.e(661727),
              a.e(260379),
              a.e(660103),
              a.e(549259),
              a.e(337938),
              a.e(156201),
              a.e(749940),
              a.e(276844),
              a.e(875677),
              a.e(788687),
              a.e(62625),
              a.e(147443),
            ]).then(() => a("I2pU"))
          ).CheckoutSuccessPage
        },
        KP: async function () {
          return (
            await Promise.all([
              a.e(967847),
              a.e(661727),
              a.e(822815),
              a.e(9712),
              a.e(36498),
              a.e(260379),
              a.e(660103),
              a.e(549259),
              a.e(337938),
              a.e(47586),
              a.e(68822),
              a.e(319627),
            ]).then(() => a("Xcog"))
          ).CheckoutPage
        },
        Mv: function () {
          return Promise.all([a.e(426774), a.e(330897)]).then(() => a("JeFr"))
        },
        Nb: async function () {
          return (await Promise.all([a.e(822815), a.e(9712), a.e(36498), a.e(953121)]).then(() => a("kv3R")))
            .AddPaymentMethodDialog
        },
        Pv: async function () {
          return (await Promise.all([a.e(156201), a.e(947479)]).then(() => a("XLOU"))).SubscriptionPaymentAnnouncement
        },
        QA: async function (e = !1) {
          let t = Promise.all([
              a.e(673156),
              a.e(967847),
              a.e(661727),
              a.e(9712),
              a.e(260379),
              a.e(660103),
              a.e(549259),
              a.e(337938),
              a.e(279068),
              a.e(276844),
              a.e(45606),
              a.e(71604),
            ]).then(() => a("TufJ")),
            i = Promise.all([t, n()]).then(([e]) => e)
          return (await (e ? Promise.race([t, i]) : i)).PricingCheckoutPreparation
        },
        S4: async function () {
          return (await Promise.all([a.e(819786), a.e(156201), a.e(458458)]).then(() => a("sZbR")))
            .SubscriptionPaymentRecoveryHeader
        },
        St: async function () {
          return (
            await Promise.all([
              a.e(673156),
              a.e(967847),
              a.e(661727),
              a.e(822815),
              a.e(836862),
              a.e(9712),
              a.e(36498),
              a.e(260379),
              a.e(660103),
              a.e(549259),
              a.e(337938),
              a.e(47586),
              a.e(68822),
              a.e(260496),
              a.e(921581),
            ]).then(() => a("wAmY"))
          ).PaypalPurchasePage
        },
        VC: async function () {
          return (
            await Promise.all([a.e(822815), a.e(426774), a.e(9712), a.e(36498), a.e(393623), a.e(172301)]).then(() =>
              a("jn0n"),
            )
          ).PricingSubscriptionUpdateDialog
        },
        _n: async function () {
          return (await Promise.all([a.e(576073), a.e(844063)]).then(() => a("aK3F"))).AutoTopOffPaymentMethodField
        },
        am: async function () {
          return (
            await Promise.all([
              a.e(673156),
              a.e(822815),
              a.e(836862),
              a.e(9712),
              a.e(36498),
              a.e(260496),
              a.e(580414),
            ]).then(() => a("Ba0x"))
          ).SubscriptionManagementPage
        },
        c3: async function () {
          return (
            await Promise.all([
              a.e(967847),
              a.e(661727),
              a.e(260379),
              a.e(660103),
              a.e(549259),
              a.e(337938),
              a.e(876151),
            ]).then(() => a("QKNm"))
          ).ResetPurchasePage
        },
        d3: async function () {
          return (await a.e(684372).then(() => a("jCCd"))).SubscriptionPlatformDialog
        },
        gI: async function () {
          return Promise.all([a.e(426774), a.e(894119)]).then(() => a("AZCS"))
        },
        hu: async function () {
          return (await Promise.all([a.e(426774), a.e(482985), a.e(756451)]).then(() => a("xaC3"))).PlanDowngradeDialog
        },
        loadBillingBeaconAction: async function () {
          return (await Promise.all([a.e(156201), a.e(486447)]).then(() => a("FKCB"))).openBillingBeaconAction
        },
        nw: async function () {
          return (await Promise.all([a.e(673156), a.e(836862), a.e(553876), a.e(149163)]).then(() => a("vPrB")))
            .GiftCardRedemptionPage
        },
        q4: n,
        sY: async function (e, t, n) {
          let { stripeClientQueryOptions: i } = await a.e(295114).then(() => a("iLQO")),
            { stripe: s } = await e.fetchQuery(i(t, n))
          return s
        },
        t: async function () {
          return (
            await Promise.all([
              a.e(967847),
              a.e(661727),
              a.e(822815),
              a.e(9712),
              a.e(36498),
              a.e(260379),
              a.e(660103),
              a.e(549259),
              a.e(337938),
              a.e(47586),
              a.e(68822),
              a.e(31064),
            ]).then(() => a("tZuK"))
          ).CreateWorkspacePage
        },
        vc: async function () {
          return (await Promise.all([a.e(156201), a.e(947479)]).then(() => a("XLOU"))).PersonalPaymentRecoverySource
        },
        xk: async function () {
          return (
            await Promise.all([
              a.e(819786),
              a.e(822815),
              a.e(426774),
              a.e(9712),
              a.e(36498),
              a.e(47586),
              a.e(816482),
              a.e(296753),
              a.e(775803),
            ]).then(() => a("MkSs"))
          ).ConsumerBillingSettings
        },
        xn: async function () {
          return (
            await Promise.all([a.e(967847), a.e(661727), a.e(260379), a.e(660103), a.e(549259), a.e(175482)]).then(() =>
              a("sK2C"),
            )
          ).CheckoutVerifyPage
        },
      },
    )
  },
  wgP2(e, t, a) {
    var n = a("fo2r"),
      i = a("CLax"),
      s = a("SPnB"),
      l = a("ReGc"),
      r = a("OWtl"),
      o = a("OMIV")
    let c = (0, n.un)(r.u, ({ get: e }) => {
        let t = e(s.chatGptAuthenticatedAccountId$),
          { data: a, status: n, isFetching: r } = e(i.sE, t)
        return !1 !== e(l.$) || null == t || "success" !== n || a?.accounts[t]?.account.tbo_config?.plan_eligible !== !1
          ? "hidden"
          : r
            ? "checking"
            : "ineligible"
      }),
      u = (0, n.un)(r.u, ({ get: e }) => {
        if ("hidden" === e(c)) return !1
        let t = e(s.chatGptAuthenticatedAccountId$)
        return null != t && e(i.sE, t).data?.accounts[t]?.account.structure === "personal" && e(o.JW, "3407065614")
      }),
      d = (0, n.un)(r.u, ({ get: e }) => {
        let t = e(s.PO),
          { accountId: a } = t
        if (
          t.authLoading ||
          t.accountLoading ||
          "chatgpt" !== t.authMethod ||
          null == t.authenticatedUserId ||
          null == a ||
          a !== t.authenticatedAccountId
        )
          return !1
        let { data: n, isSuccess: l } = e(i.sE, a)
        return l && n?.accounts[a]?.account.tbo_config?.plan_eligible === !0
      })
    a.d(t, {}, { Pt: u, ot: c, xS: d })
  },
  S5NB(e, t, a) {
    let n = (0, a("H5Qk").YK)({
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
    a.d(t, {}, { P: n })
  },
  uxIz(e, t, a) {
    let n = (0, a("H5Qk").YK)({
      title: { id: "restricted.passwords.title", defaultMessage: "Passwords" },
      search: { id: "restricted.passwords.search", defaultMessage: "Search passwords" },
    })
    a.d(t, {}, { $: "1675852838", N: n })
  },
  Y6nA(e, t, a) {
    a.d(t, { G: () => g })
    var n = a("Vw6J"),
      i = a("H5Qk"),
      s = a("EZRW")
    let l = (0, i.YK)({ title: { id: "settings.nav.rosalind", defaultMessage: "GPT-Rosalind" } })
    var r = a("S5NB"),
      o = a("uxIz"),
      c = a("qaaZ")
    let u = (0, i.zR)({ id: "settings.nav.general-settings", defaultMessage: "General" }),
      d = (0, i.YK)({
        accessibility: { id: "settings.nav.accessibility", defaultMessage: "Accessibility" },
        "native-companion": u,
        family: u,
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
        "general-settings": u,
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
    function g(e, t = !1, a = !1) {
      if ("storage" === e) return d.deviceStorage
      if ("rosalind" === e) return l.title
      if ("extension" === e) {
        let e = (0, s.e)()
        return null != e ? { ...d.extension, values: { browserName: n.Yp[e].shortDisplayName } } : d.browserExtension
      }
      if ("usage" === e && t) return d.enterpriseUsage
      if ("passwords" === e) return o.N.title
      if ("cloud-computer" === e) return r.P.title
      if ("teams" === e) return c.T.title
      if (a) {
        if ("usage" === e) return d.enterpriseUsage
        if ("debug" === e) return d.chatGptInternalSettings
        if ("keyboard-shortcuts" === e) return d.chatGptKeyboard
        if ("security" === e) return d.chatGptSecurity
      }
      return d[e]
    }
  },
  QyE3(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      s = a("on57"),
      l = a("H5Qk"),
      r = a("Uokk"),
      o = a("RRpo"),
      c = a("ygO2"),
      u = a("PTWq"),
      d = a("Y6nA")
    let g = (0, l.YK)({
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
    a.d(
      t,
      {},
      {
        gl: function (e) {
          let t,
            a,
            s = (0, i.c)(7),
            { codexMicroDeviceModel: l, showChatGptDataControlsLabel: c, showUsageOnlyLabel: u, slug: g } = e,
            p = void 0 !== c && c,
            m = void 0 !== u && u
          if ("codex-micro" === g && "creator-micro-v2" === (void 0 === l ? null : l)) {
            let e
            return (
              s[0] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, n.jsx)(r.A, { ...o.b.creatorMicro })), (s[0] = e))
                : (e = s[0]),
              e
            )
          }
          return (
            s[1] !== p || s[2] !== m || s[3] !== g
              ? ((t = (0, d.G)(g, m, p)), (s[1] = p), (s[2] = m), (s[3] = g), (s[4] = t))
              : (t = s[4]),
            s[5] !== t ? ((a = (0, n.jsx)(r.A, { ...t })), (s[5] = t), (s[6] = a)) : (a = s[6]),
            a
          )
        },
        s: function (e) {
          let t,
            a,
            s = (0, i.c)(8),
            { showChatGptDataControlsLabel: l, slug: o } = e
          if (
            void 0 !== l &&
            l &&
            ["browser-use", "data-controls", "debug", "keyboard-shortcuts", "security", "usage"].includes(o)
          ) {
            let e, t
            return (
              s[0] !== o ? ((e = (0, d.G)(o, !1, !0)), (s[0] = o), (s[1] = e)) : (e = s[1]),
              s[2] !== e ? ((t = (0, n.jsx)(r.A, { ...e })), (s[2] = e), (s[3] = t)) : (t = s[3]),
              t
            )
          }
          return (
            s[4] !== o ? ((t = g[o] ?? (0, d.G)(o)), (s[4] = o), (s[5] = t)) : (t = s[5]),
            s[6] !== t ? ((a = (0, n.jsx)(r.A, { ...t })), (s[6] = t), (s[7] = a)) : (a = s[7]),
            a
          )
        },
        vg: function (e) {
          let t,
            a,
            l,
            r,
            o,
            d,
            g,
            p,
            m,
            h,
            f,
            x,
            y,
            b,
            v = (0, i.c)(29)
          v[0] !== e
            ? (({
                children: a,
                className: l,
                contentClassName: r,
                chevronClassName: t,
                leadingVisual: o,
                color: g,
                size: p,
                ...d
              } = e),
              (v[0] = e),
              (v[1] = t),
              (v[2] = a),
              (v[3] = l),
              (v[4] = r),
              (v[5] = o),
              (v[6] = d),
              (v[7] = g),
              (v[8] = p))
            : ((t = v[1]), (a = v[2]), (l = v[3]), (r = v[4]), (o = v[5]), (d = v[6]), (g = v[7]), (p = v[8]))
          let P = void 0 === g ? "outline" : g,
            _ = void 0 === p ? "toolbar" : p,
            A =
              "toolbar" === _ &&
              (null != o ? "pe-3 ps-[calc((var(--spacing-token-button-composer)-var(--spacing)*5)/2-1px)]" : "px-3")
          return (
            v[9] !== l || v[10] !== A
              ? ((m = (0, s.A)("max-w-full justify-between", A, l)), (v[9] = l), (v[10] = A), (v[11] = m))
              : (m = v[11]),
            v[12] !== r
              ? ((h = (0, s.A)("flex min-w-0 flex-1 items-center gap-1.5", r)), (v[12] = r), (v[13] = h))
              : (h = v[13]),
            v[14] !== a || v[15] !== o || v[16] !== h
              ? ((f = (0, n.jsxs)("span", { className: h, children: [o, a] })),
                (v[14] = a),
                (v[15] = o),
                (v[16] = h),
                (v[17] = f))
              : (f = v[17]),
            v[18] !== t
              ? ((x = (0, s.A)("icon-2xs shrink-0 text-tertiary", t)), (v[18] = t), (v[19] = x))
              : (x = v[19]),
            v[20] !== x ? ((y = (0, n.jsx)(u.A, { className: x })), (v[20] = x), (v[21] = y)) : (y = v[21]),
            v[22] !== P || v[23] !== d || v[24] !== _ || v[25] !== m || v[26] !== f || v[27] !== y
              ? ((b = (0, n.jsxs)(c.$, { color: P, size: _, className: m, ...d, children: [f, y] })),
                (v[22] = P),
                (v[23] = d),
                (v[24] = _),
                (v[25] = m),
                (v[26] = f),
                (v[27] = y),
                (v[28] = b))
              : (b = v[28]),
            b
          )
        },
      },
    )
  },
  tYqy(e, t, a) {
    let n = (0, a("xvF4").a)({
      name: "brain-low-regular-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.625, y: 1.625, width: 16.765625, height: 16.75 },
        visualBounds: { x: 1.625, y: 1.625, width: 16.765625, height: 16.75 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.625, y: 1.625, width: 16.765625, height: 16.75 },
        center: { x: 10.007813, y: 10 },
        insets: { top: 1.625, right: 1.609375, bottom: 1.625, left: 1.625 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 10.007813, y: 10 }, foreground: { x: 10.007813, y: 10 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M12.5 1.625c0.8125-0.01562 1.64063 0.25 2.29688 0.79688 0.53125 0.45312 0.89062 1.0625 1.03125 1.8125 2.32812 0.79687 3.25 3.70312 1.9375 5.71875 0.39062 0.57812 0.57812 1.25 0.60937 1.92187 0 0.0625 0.01563 0.125 0.01563 0.1875 0 0.42188-0.07813 0.82813-0.21875 1.20313-0.29688 0.89062-0.90625 1.67187-1.79688 2.14062-0.51562 1.70313-1.92187 2.8125-3.4375 2.95313-0.8125 0.07812-1.65625-0.125-2.35937-0.6875-0.20313-0.15625-0.40625-0.35938-0.57813-0.57813-0.17187 0.21875-0.375 0.42188-0.57812 0.57813-0.70313 0.5625-1.54688 0.76562-2.35938 0.6875-1.51562-0.14063-2.92187-1.25-3.4375-2.95313-1.25-0.65625-1.95312-1.9375-2-3.25 0-0.03125 0-0.04687 0-0.07812 0-0.07813 0-0.15625 0-0.21875 0.03125-0.67188 0.23438-1.32813 0.60938-1.90625-1.3125-2.01563-0.39063-4.92188 1.9375-5.71875 0.14062-0.75 0.5-1.35938 1.03125-1.8125 0.65625-0.54688 1.48437-0.8125 2.29687-0.79688 0.8125 0.01563 1.64063 0.28125 2.29688 0.84375 0.0625 0.0625 0.14062 0.14063 0.20312 0.20313 0.0625-0.0625 0.14063-0.14063 0.20313-0.20313 0.65625-0.5625 1.48437-0.82812 2.29687-0.84375zM7.48438 3.375c-0.45313 0-0.85938 0.14063-1.14063 0.375-0.28125 0.23438-0.48437 0.59375-0.48437 1.15625 0 0.46875-0.34375 0.82813-0.76563 0.90625-1.375 0.20313-2.07812 1.76563-1.53125 2.95313 0.5625-0.3125 1.1875-0.48438 1.85938-0.48438 0.48437 0 0.875 0.39063 0.875 0.875 0 0.48438-0.39063 0.875-0.875 0.875-1.125 0-2.03125 0.89063-2.04688 2.01563 0.01563 0.78125 0.45313 1.5625 1.23438 1.89062 0.3125 0.14063 0.5625 0.42188 0.64062 0.76563 0.26563 1.17187 1.15625 1.84375 1.98438 1.92187 0.39062 0.03125 0.78125-0.07812 1.09375-0.32812 0.3125-0.23438 0.625-0.67188 0.79687-1.39063v-9.9375c0-0.5625-0.21875-0.9375-0.48437-1.1875-0.29688-0.25-0.71875-0.40625-1.15625-0.40625zM12.51563 3.375c-0.4375 0-0.85938 0.15625-1.15625 0.40625-0.23438 0.21875-0.4375 0.53125-0.46875 0.98438l-0.01563 0.20312v9.9375c0.17188 0.71875 0.48438 1.15625 0.79688 1.39063 0.3125 0.25 0.70312 0.35937 1.09375 0.32812 0.64062-0.0625 1.34375-0.48437 1.73437-1.23437-0.65625-0.09375-1.25-0.39063-1.71875-0.79688-0.35937-0.32812-0.39062-0.875-0.07812-1.23437 0.32812-0.375 0.875-0.40625 1.23437-0.07813 0.29688 0.25 0.67188 0.40625 1.07813 0.40625 0.6875 0 1.26562-0.42187 1.5-1.01562 0.21875-0.67188 0.10937-1.4375-0.39063-2-0.35937-0.42188-0.35937-1.04688 0-1.45313 0.85938-0.98437 0.53125-2.5-0.48437-3.14062-0.3125 0.73437-0.875 1.32812-1.57813 1.6875-0.4375 0.21875-0.95312 0.04687-1.17187-0.39063-0.21875-0.4375-0.04688-0.95312 0.39062-1.17187 0.48438-0.25 0.8125-0.73438 0.85938-1.29688 0-0.5625-0.20313-0.92187-0.48438-1.15625-0.28125-0.23437-0.6875-0.375-1.14062-0.375z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { n: n })
  },
  qXUA(e, t, a) {
    let n = (0, a("xvF4").a)({
      name: "clock-light-12",
      canvas: {
        width: 12,
        height: 12,
        viewBox: "0 0 12 12",
        frame: { x: 0, y: 0, width: 12, height: 12 },
        inkBounds: { x: 1.099609, y: 1.099609, width: 9.800781, height: 9.800781 },
        visualBounds: { x: 1.099609, y: 1.099609, width: 9.800781, height: 9.800781 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 1.099609, y: 1.099609, width: 9.800781, height: 9.800781 },
        center: { x: 6, y: 6 },
        insets: { top: 1.099609, right: 1.09961, bottom: 1.09961, left: 1.099609 },
        anchors: { frame: { x: 6, y: 6 }, ink: { x: 6, y: 6 }, foreground: { x: 6, y: 6 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M6 3.103125c0.225 0 0.403125 0.178125 0.403125 0.39375v2.4c0 0.16875-0.075 0.3375-0.196875 0.459375l-1.171875 1.18125c-0.075 0.075-0.178125 0.1125-0.28125 0.1125-0.225 0-0.403125-0.178125-0.403125-0.403125 0-0.103125 0.0375-0.20625 0.1125-0.28125l1.134375-1.134375v-2.334375c0-0.215625 0.178125-0.39375 0.403125-0.39375z" fill="currentColor"/> <path d="M6 1.096875c2.709375 0 4.903125 2.19375 4.903125 4.903125 0 2.709375-2.19375 4.903125-4.903125 4.903125-2.709375 0-4.903125-2.19375-4.903125-4.903125 0-2.709375 2.19375-4.903125 4.903125-4.903125zM6 1.903125c-2.26875 0-4.096875 1.828125-4.096875 4.096875 0 2.26875 1.828125 4.096875 4.096875 4.096875 2.26875 0 4.096875-1.828125 4.096875-4.096875 0-2.26875-1.828125-4.096875-4.096875-4.096875z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { G: n })
  },
  MYHa(e, t, a) {
    let n = (0, a("xvF4").a)({
      name: "dot-blossie-regular-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.208984, y: 1.208984, width: 17.582825, height: 17.583008 },
        visualBounds: { x: 1.208984, y: 1.208984, width: 17.582825, height: 17.583008 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.208984, y: 1.208984, width: 17.582825, height: 17.583008 },
        center: { x: 10.000397, y: 10.000488 },
        insets: { top: 1.208984, right: 1.208191, bottom: 1.208008, left: 1.208984 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 10.000397, y: 10.000488 },
          foreground: { x: 10.000397, y: 10.000488 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M7.17188 7.6875c0.65625 0 1.28125 0.23438 1.76562 0.65625 0.1875 0.17188 0.29688 0.40625 0.29688 0.65625 0 0.48438-0.40625 0.875-0.875 0.875-0.21875 0-0.42188-0.07812-0.59375-0.21875-0.14063-0.14062-0.35938-0.21875-0.59375-0.21875-0.04688 0-0.10938 0-0.17188 0.01563-0.29687 0.04687-0.53125 0.23437-0.64062 0.45312-0.15625 0.28125-0.46875 0.45313-0.76563 0.45313-0.48437 0-0.875-0.39063-0.875-0.875 0-0.14063 0.03125-0.28125 0.09375-0.42188 0.46875-0.85937 1.39063-1.375 2.35938-1.375z" fill="currentColor"/> <path d="M12.57813 6.48438c0.65625 0 1.28125 0.23437 1.75 0.65625 0.20312 0.17187 0.29687 0.40625 0.29687 0.65625 0 0.48437-0.39062 0.875-0.875 0.875-0.20312 0-0.40625-0.07813-0.57812-0.21875-0.14063-0.14063-0.35938-0.21875-0.59375-0.21875-0.04688 0-0.10938 0-0.17188 0.01562-0.29687 0.04688-0.53125 0.23438-0.64062 0.45313-0.17188 0.28125-0.46875 0.45312-0.78125 0.45312-0.48438 0-0.875-0.39062-0.875-0.875 0-0.14062 0.04687-0.29687 0.10937-0.42187 0.46875-0.85938 1.39063-1.375 2.35938-1.375z" fill="currentColor"/> <path d="M8.90625 1.20313c1.10938 0 2.10938 0.4375 2.9375 1.15625 0.29688-0.04688 0.59375-0.07813 0.90625-0.07813 1.28125 0 2.625 0.45313 3.5625 1.40625 0.9375 0.9375 1.40625 2.15625 1.40625 3.39063 0 0.29687-0.03125 0.57812-0.07812 0.875 0.73437 0.85937 1.15625 1.95312 1.15625 3.10937 0 2.04688-1.28125 3.84375-3.20313 4.53125-0.6875 1.92188-2.48437 3.20313-4.53125 3.20313-1.15625 0-2.25-0.42188-3.10937-1.15625-0.29688 0.04687-0.57813 0.07812-0.875 0.07812-2.65625 0-4.79688-2.14062-4.79688-4.79687 0-0.29688 0.03125-0.59375 0.07813-0.875-0.73438-0.85938-1.15625-1.95313-1.15625-3.10938 0-2.04687 1.28125-3.84375 3.20312-4.53125 0.51563-1.4375 1.70313-2.60937 3.28125-3.03125 0.42188-0.10937 0.82813-0.17187 1.21875-0.17187zM8.90625 2.95313c-0.25 0-0.5 0.04687-0.76562 0.10937-1.125 0.29688-1.92188 1.1875-2.1875 2.25l-0.125 0.51563-0.51563 0.125c-1.375 0.32812-2.35937 1.5625-2.35937 2.98437 0 0.84375 0.35937 1.64063 0.96875 2.21875l0.39062 0.375c-0.15625 0.5-0.28125 0.85938-0.28125 1.39063 0 1.6875 1.35938 3.04687 3.04688 3.04687 0.53125 0 0.89062-0.125 1.39062-0.28125l0.375 0.39063c0.57813 0.60937 1.375 0.96875 2.21875 0.96875 0.26563 0 0.53125-0.03125 0.79688-0.10938 1.125-0.29687 1.92187-1.1875 2.1875-2.25l0.125-0.51562 0.51562-0.125c1.375-0.32813 2.35938-1.5625 2.35938-2.98438 0-0.84375-0.35938-1.64062-0.96875-2.21875l-0.39063-0.375c0.15625-0.5 0.28125-0.85937 0.28125-1.39062 0-0.78125-0.29687-1.5625-0.89062-2.15625-0.59375-0.59375-1.48438-0.89063-2.34375-0.89063-0.54688 0-0.89063 0.125-1.42188 0.28125l-0.375-0.39062c-0.57812-0.625-1.26562-0.96875-2.03125-0.96875z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { r: n })
  },
  hk7Y(e, t, a) {
    let n = (0, a("xvF4").a)({
      name: "photo-on-tilted-square-regular-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.120945, y: 1.509766, width: 18.173988, height: 17.34082 },
        visualBounds: { x: 1.120945, y: 1.509766, width: 18.173988, height: 17.34082 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.120945, y: 1.509766, width: 18.173988, height: 17.34082 },
        center: { x: 10.207939, y: 10.180176 },
        insets: { top: 1.509766, right: 0.705067, bottom: 1.149414, left: 1.120945 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 10.207939, y: 10.180176 },
          foreground: { x: 10.207939, y: 10.180176 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M11.10938 10c0 0.9375-0.76563 1.70313-1.70313 1.70313-0.95312 0-1.71875-0.76563-1.71875-1.70313 0-0.9375 0.76563-1.70312 1.71875-1.70312 0.9375 0 1.70313 0.76562 1.70313 1.70312z" fill="currentColor"/> <path d="M3.75 12.875c0.98438-1.29687 2.84375-1.5625 4.14063-0.57812l5.15625 3.89062-0.51563 0.70313-0.53125 0.6875-5.15625-3.875c-0.53125-0.40625-1.29687-0.29688-1.70312 0.23437l-1.67188 2.21875-1.39062-1.0625 1.67187-2.21875z" fill="currentColor"/> <path d="M11.875 8.46875c-0.10937-0.79687-0.84375-1.34375-1.64062-1.23437l-6.10938 0.85937c-0.79687 0.10938-1.34375 0.84375-1.23437 1.64063l0.85937 6.10937c0.10938 0.79688 0.84375 1.35938 1.64063 1.23438l6.10937-0.84375c0.79688-0.125 1.34375-0.85938 1.23438-1.65625l-0.85938-6.10938zM14.46875 14.34375c0.25 1.75-0.96875 3.375-2.73437 3.60938l-6.09375 0.85937c-1.76563 0.25-3.39063-0.96875-3.625-2.71875l-0.85938-6.10937c-0.25-1.75 0.96875-3.375 2.73438-3.625l6.09375-0.85938c1.76562-0.25 3.375 0.96875 3.625 2.73438l0.85937 6.10937z" fill="currentColor"/> <path d="M16.67188 11.89063l0.85937-6.10938c0.10938-0.79687-0.4375-1.53125-1.23437-1.65625l-6.10938-0.84375c-0.79687-0.125-1.54687 0.4375-1.65625 1.23438l-0.375 2.6875-1.73437-0.23438 0.375-2.70312c0.25-1.75 1.875-2.96875 3.625-2.71875l6.10937 0.85937c1.75 0.23438 2.98438 1.85938 2.73438 3.60938l-0.85938 6.10937c-0.25 1.76563-1.875 2.98438-3.625 2.73438l-1.95312-0.28125 0.23437-1.71875 1.96875 0.26562c0.79688 0.10938 1.53125-0.4375 1.64063-1.23437z" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { v: n })
  },
  zUFB(e, t, a) {
    let n = (0, a("xvF4").a)({
      name: "tag-fill-regular-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.633057, y: 1.625, width: 16.697601, height: 16.697266 },
        visualBounds: { x: 1.633057, y: 1.625, width: 16.697601, height: 16.697266 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.633057, y: 1.625, width: 16.697601, height: 16.697266 },
        center: { x: 9.981858, y: 9.973633 },
        insets: { top: 1.625, right: 1.669342, bottom: 1.677734, left: 1.633057 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 9.981858, y: 9.973633 },
          foreground: { x: 9.981858, y: 9.973633 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M14.21875 1.625c0.29688 0 0.59375 0 0.875 0.0625 0.25 0.0625 0.5 0.15625 0.71875 0.29688 0.25 0.15625 0.4375 0.35937 0.65625 0.57812l0.9375 0.92188c0.20313 0.21875 0.40625 0.42187 0.5625 0.65625 0.14063 0.21875 0.25 0.46875 0.29688 0.73437 0.0625 0.26563 0.0625 0.5625 0.0625 0.85938v3.29687c0 0.35938-0.01563 0.65625-0.07813 0.95313-0.09375 0.35937-0.23437 0.71875-0.4375 1.03125-0.15625 0.25-0.35937 0.46875-0.60937 0.73437l-4.60938 4.59375c-0.45312 0.45313-0.82812 0.84375-1.15625 1.125-0.32812 0.28125-0.67187 0.51563-1.09375 0.67188-0.70312 0.25-1.48437 0.25-2.20312 0-0.42188-0.15625-0.76563-0.39063-1.09375-0.67188-0.32813-0.28125-0.70313-0.67187-1.15625-1.125l-2.28125-2.26562c-0.45313-0.46875-0.82813-0.84375-1.10938-1.17188-0.29687-0.32812-0.53125-0.67187-0.67187-1.07812-0.26563-0.71875-0.26563-1.5 0-2.21875 0.14062-0.40625 0.375-0.75 0.67187-1.09375 0.28125-0.32813 0.65625-0.70313 1.10938-1.15625l4.34375-4.34375c0.375-0.375 0.65625-0.67188 0.98437-0.875 0.32813-0.20313 0.67188-0.34375 1.04688-0.4375 0.39062-0.07813 0.78125-0.07813 1.3125-0.07813h2.92187zM13.29688 4.92188c-0.96875 0-1.75 0.78125-1.75 1.73437 0 0.96875 0.78125 1.75 1.75 1.75 0.95312 0 1.73437-0.78125 1.73437-1.75 0-0.95312-0.78125-1.73437-1.73437-1.73437z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { g: n })
  },
  XghT(e, t, a) {
    var n = a("DNn3")
    let i = { some: 0, all: 1 }
    a.d(
      t,
      {},
      {
        l: function (e, t, { root: a, margin: s, amount: l = "some" } = {}) {
          let r = (0, n.K)(e),
            o = new WeakMap(),
            c = new IntersectionObserver(
              (e) => {
                e.forEach((e) => {
                  let a = o.get(e.target)
                  if (!!a !== e.isIntersecting)
                    if (e.isIntersecting) {
                      let a = t(e.target, e)
                      "function" == typeof a ? o.set(e.target, a) : c.unobserve(e.target)
                    } else "function" == typeof a && (a(e), o.delete(e.target))
                })
              },
              { root: a, rootMargin: s, threshold: "number" == typeof l ? l : i[l] },
            )
          return (r.forEach((e) => c.observe(e)), () => c.disconnect())
        },
      },
    )
  },
  cntB(e, t, a) {
    var n = a("AApV"),
      i = a("XghT")
    a.d(
      t,
      {},
      {
        W: function (e, { root: t, margin: a, amount: s, once: l = !1, initial: r = !1 } = {}) {
          let [o, c] = (0, n.useState)(r)
          return (
            (0, n.useEffect)(() => {
              if (!e.current || (l && o)) return
              let n = { root: (t && t.current) || void 0, margin: a, amount: s }
              return (0, i.l)(e.current, () => (c(!0), l ? void 0 : () => c(!1)), n)
            }, [t, e, a, l, s]),
            o
          )
        },
      },
    )
  },
}
//# sourceMappingURL=229152.ee22684667.js.map
