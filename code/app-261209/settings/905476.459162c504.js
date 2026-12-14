/*!
 * Copyright (c) Squirrel Chat et al., All rights reserved.
 * SPDX-License-Identifier: BSD-3-Clause
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions are met:
 *
 * 1. Redistributions of source code must retain the above copyright notice, this
 *    list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright notice,
 *    this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holder nor the names of its contributors
 *    may be used to endorse or promote products derived from this software without
 *    specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND
 * ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
 * WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
 * DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
 * FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
 * DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
 * SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
 * CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
 * OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
 * OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
 */
export const __rspack_esm_ids = [905476]
export const __webpack_modules__ = {
  VSiS(e, t, i) {
    let s = {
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
    function a(e) {
      return "volume_discount_v1" === e || "volume_discount_with_auto_reload_incentive_v1" === e
    }
    function n(e, t) {
      return e.reduce((e, i) => (t >= i.minimum_quantity ? Math.max(e, i.percent_off) : e), 0)
    }
    i.d(
      t,
      {},
      {
        ZT: function ({ tiers: e, reloadAmount: t }) {
          let i = Number.parseInt(t.trim(), 10)
          if (!Number.isFinite(i) || i <= 0) return null
          let s = n(e, i)
          return s > 0 ? s : null
        },
        Zu: a,
        _3: function ({ isEnabled: e, offer: t, policy: i }) {
          var o
          if (e) {
            let e = a(i) ? s[i] : void 0
            return null == e ? { kind: "legacy" } : { kind: "active", ...e }
          }
          if (t?.auto_reload == null) return { kind: "legacy" }
          let r = [
            ...new Set([
              1,
              ...(o = t).one_time.tiers.map((e) => e.minimum_quantity),
              ...(o.auto_reload?.tiers.map((e) => e.minimum_quantity) ?? []),
            ]),
          ].reduce((e, t) => {
            let i = n(o.auto_reload?.tiers ?? [], t) - n(o.one_time.tiers, t)
            return i > 0 ? Math.max(e ?? 0, i) : e
          }, null)
          return {
            kind: "available",
            presentation: null == r ? "base" : "boost",
            additionalDiscountPercent: r,
            tiers: t.auto_reload.tiers,
            offer: t,
          }
        },
      },
    )
  },
  Zam4(e, t, i) {
    i.d(t, {
      oW: () => h,
      iz: () => g,
      aD: () => r,
      kb: () => o,
      RO: () => k,
      Yz: () => _,
      LH: () => v,
      dW: () => M,
      Bv: () => l,
      Lj: () => p,
      md: () => u,
      s$: () => d,
      YP: () => c,
    })
    var s = i("LZjH")
    let a = ["in_app_browser", "browser_use", "browser_use_external", "browser_use_full_cdp_access"],
      n = {
        download: "downloads",
        upload: "uploads",
        fullCdp: "fullCdpAccess",
        autoReview: "autoReview",
        persistentApproval: "persistentApproval",
      }
    function o(e) {
      let t = []
      for (let [i, a] of Object.entries(e?.browserUse?.origins ?? {})) {
        let e = (0, s.BAr)(i)
        null != e &&
          null != a &&
          Object.values(a).some((e) => null != e) &&
          t.push({ pattern: e.canonicalPattern, policy: a })
      }
      return t
    }
    function r(e) {
      let t = e?.network
      return (
        t?.domains == null
          ? [...(t?.allowedDomains ?? []).map((e) => [e, "allow"]), ...(t?.deniedDomains ?? []).map((e) => [e, "deny"])]
          : Object.entries(t.domains).flatMap(([e, t]) => (null == t ? [] : [[e, t]]))
      ).flatMap(([e, t]) => {
        let i = (0, s.EKV)(e)
        return null == i || 0 === i.canonicalPattern.length ? [] : [{ decision: t, pattern: i }]
      })
    }
    function l(e) {
      var t
      if (null == e) return !1
      let { browserUse: i, featureRequirements: s, network: n } = e
      return (
        null != e.allowBrowserAndComputerUse ||
        a.some((e) => s?.[e] != null) ||
        (null != (t = i) &&
          (null != t.allowHistoryAccess ||
            null != t.disableAutoReview ||
            null != t.allowGlobalPersistentApproval ||
            Object.values(t.defaultOriginPolicy ?? {}).some((e) => null != e))) ||
        o(e).length > 0 ||
        n?.enabled === !1 ||
        n?.managedAllowedDomainsOnly === !0 ||
        r(e).some(({ decision: e }) => "deny" === e)
      )
    }
    function d(e, t) {
      if (("history" !== t && e?.network?.enabled === !1) || !m(e)) return !1
      let i = e?.browserUse,
        s = i?.defaultOriginPolicy
      switch (t) {
        case "history":
          return i?.allowHistoryAccess !== !1
        case "origin":
          return e?.network?.managedAllowedDomainsOnly !== !0 && s?.access !== "deny"
        case "persistentApproval":
          return s?.persistentApproval !== !1
        case "upload":
        case "download":
        case "fullCdp":
        case "autoReview":
          return !f(e, t) && s?.[n[t]] !== "deny"
      }
    }
    function c(e) {
      return m(e) && e?.browserUse?.allowGlobalPersistentApproval !== !1
    }
    function u(e, t) {
      if (e?.allowBrowserAndComputerUse === !1) return !1
      let i = e?.featureRequirements
      switch (t) {
        case "iab":
          return i?.in_app_browser !== !1 && i?.browser_use !== !1
        case "extension":
          return i?.browser_use_external !== !1
        case "cdp":
        case void 0:
          return i?.browser_use !== !1
      }
    }
    function p(e, t, i) {
      if (!m(e) || f(e, i)) return !1
      let a = (0, s.gqQ)(t)
      return (
        null != a &&
        !!(function (e, t) {
          if (e?.network?.enabled === !1) return !1
          let i = !1
          for (let a of r(e))
            if ((0, s.Q8r)(a.pattern, t.hostname)) {
              if ("deny" === a.decision) return !1
              i = !0
            }
          return e?.network?.managedAllowedDomainsOnly !== !0 || i
        })(e, a) &&
        !!y(e, a, "access") &&
        ("origin" === i || y(e, a, n[i]))
      )
    }
    function g(e, t) {
      let i = (0, s.BAr)(e.pattern),
        a = (0, s.gqQ)(t)
      return null != i && null != a && (0, s.vsz)(i, a)
    }
    function h(e, t) {
      let i = (0, s.gqQ)(t)
      return null != i && (0, s.Q8r)(e.pattern, i.hostname)
    }
    function f(e, t) {
      switch (t) {
        case "fullCdp":
          return e?.featureRequirements?.browser_use_full_cdp_access === !1
        case "autoReview":
          return e?.browserUse?.disableAutoReview === !0
        case "origin":
        case "download":
        case "upload":
        case "persistentApproval":
          return !1
      }
    }
    function m(e) {
      return (
        e?.allowBrowserAndComputerUse !== !1 &&
        (e?.featureRequirements?.browser_use !== !1 || e?.featureRequirements?.browser_use_external !== !1)
      )
    }
    function y(e, t, i) {
      let a = o(e),
        n = new Map()
      for (let e of a) n.set(e.pattern, (n.get(e.pattern) ?? 0) + 1)
      let r = !1
      for (let e of a) {
        let a = (0, s.BAr)(e.pattern)
        if (null == a || !(0, s.vsz)(a, t)) continue
        let o = e.policy[i]
        if ("deny" === o || !1 === o) return !1
        ;("allow" === o || !0 === o) && 1 === n.get(e.pattern) && (r = !0)
      }
      if (r) return !0
      let l = e?.browserUse?.defaultOriginPolicy?.[i]
      return "deny" !== l && !1 !== l
    }
    var b = i("ASxG")
    let w = b.Ikc({
      network: b.Ikc({
        enabled: b.zMY().nullish().catch(null),
        domains: b.g1P(b.YjP(), b.L5J()).nullish().catch(null),
        denied_domains: b.YOg(b.YjP()).catch([]),
      }),
    })
    function v(e) {
      let t = e?.default_permissions,
        i = b.g1P(b.YjP(), b.L5J()).safeParse(e?.permissions)
      if ("string" != typeof t || !i.success) return null
      let s = w.safeParse(i.data[t.trim()])
      if (!s.success) return null
      let { network: a } = s.data
      return {
        enabled: a.enabled ?? null,
        allowedDomains: [],
        deniedDomains:
          null == a.domains
            ? a.denied_domains
            : Object.entries(a.domains).flatMap(([e, t]) => ("deny" === t ? [e] : [])),
        hardDenyAllowlistMisses: !1,
      }
    }
    function M(e, t) {
      switch (t) {
        case "origin":
          return e?.access
        case "download":
          return e?.downloads
        case "upload":
          return e?.uploads
        case "fullCdp":
          return e?.full_cdp_access
      }
    }
    function k(e) {
      switch (e.capability) {
        case "history":
          return { keyPath: "browser_use.allow_history_access", value: e.enabled, mergeStrategy: "upsert" }
        case "origin":
        case "download":
        case "upload":
        case "fullCdp":
          return {
            keyPath: `browser_use.default_origin_policy.${{ origin: "access", download: "downloads", upload: "uploads", fullCdp: "full_cdp_access" }[e.capability]}`,
            value: e.enabled ? "allow" : "deny",
            mergeStrategy: "upsert",
          }
      }
    }
    function _(e, t) {
      let i = (0, s.BAr)(t.origin)
      if (null == i) throw Error("Invalid Browser Use origin pattern")
      let a = Object.keys(e?.origins ?? {}).filter((e) => (0, s.BAr)(e)?.canonicalKey === i.canonicalKey),
        n = a[0] ?? i.canonicalPattern,
        o = `browser_use.origins.${JSON.stringify(n)}`
      if (null == t.policy)
        return (a.length > 0 ? a : [n]).map((e) => ({
          keyPath: `browser_use.origins.${JSON.stringify(e)}`,
          value: null,
          mergeStrategy: "replace",
        }))
      if (a.length > 1) {
        let i = { access: null, downloads: null, uploads: null, full_cdp_access: null }
        for (let t of ["access", "downloads", "uploads", "full_cdp_access"]) {
          let s = a.map((i) => e?.origins?.[i]?.[t])
          i[t] = s.includes("deny") ? "deny" : (e?.default_origin_policy?.[t] ?? null)
        }
        return [
          { keyPath: o, value: { ...i, ...t.policy }, mergeStrategy: "replace" },
          ...a
            .slice(1)
            .map((e) => ({
              keyPath: `browser_use.origins.${JSON.stringify(e)}`,
              value: null,
              mergeStrategy: "replace",
            })),
        ]
      }
      return Object.entries(t.policy).map(([e, t]) => ({
        keyPath: `${o}.${e}`,
        value: t,
        mergeStrategy: null == t ? "replace" : "upsert",
      }))
    }
  },
  W6hY(e, t, i) {
    var s = i("H5Qk")
    let a = {
      section: "accessibility",
      id: "appearance-focus-completed-responses",
      title: (0, s.zR)({
        id: "settings.appearance.focusCompletedResponses.label",
        defaultMessage: "Focus completed responses",
      }),
      description: (0, s.zR)({
        id: "settings.appearance.focusCompletedResponses.description",
        defaultMessage: "Move focus to the start of a response when it finishes while you\u2019re waiting in the chat",
      }),
    }
    i.d(t, {}, { C: a })
  },
  BVNB(e, t, i) {
    var s = i("H5Qk")
    function a() {
      return [
        {
          value: "system",
          label: (0, s.zR)({ id: "settings.accessibility.highContrast.system", defaultMessage: "System" }),
        },
        { value: !0, label: (0, s.zR)({ id: "settings.accessibility.highContrast.on", defaultMessage: "On" }) },
        { value: !1, label: (0, s.zR)({ id: "settings.accessibility.highContrast.off", defaultMessage: "Off" }) },
      ]
    }
    i.d(
      t,
      {},
      {
        V: a,
        m: function () {
          return {
            section: "accessibility",
            id: "accessibility-high-contrast",
            options: a().map(({ label: e }) => e),
            title: (0, s.zR)({ id: "settings.accessibility.highContrast.label", defaultMessage: "High contrast mode" }),
            description: (0, s.zR)({
              id: "settings.accessibility.highContrast.description",
              defaultMessage: "Make muted text, icons, and controls easier to see",
            }),
          }
        },
      },
    )
  },
  dyqL(e, t, i) {
    let s = (0, i("H5Qk").YK)({
      capture: {
        id: "settings.appshots.hero.title",
        defaultMessage: "Take an appshot to show ChatGPT your frontmost window",
      },
      destination: { id: "settings.appshots.destination.label", defaultMessage: "Appshot destination" },
      destinationDescription: {
        id: "settings.appshots.destination.description",
        defaultMessage: "Choose where appshots go when you use the hotkey",
      },
      automatic: { id: "settings.appshots.destination.automatic", defaultMessage: "Automatic" },
      currentChat: { id: "settings.appshots.destination.lastChat", defaultMessage: "Current chat" },
      newChat: { id: "settings.appshots.destination.newChat", defaultMessage: "New chat" },
      useMini: { id: "settings.appshots.alwaysSendToMini.label", defaultMessage: "Use Mini when visible" },
      useMiniDescription: {
        id: "settings.appshots.alwaysSendToMini.description",
        defaultMessage: "When Mini isn\u2019t visible, Appshots use your chosen destination",
      },
      hotkey: { id: "settings.appshotHotkey.label", defaultMessage: "Hotkey" },
      soundEffectHelp: { id: "settings.appshots.sound.help", defaultMessage: "Play a sound when a window is captured" },
      soundEffect: { id: "settings.appshots.soundEffect.label", defaultMessage: "Play sound effect" },
    })
    i.d(t, {}, { e: s })
  },
  pu3n(e, t, i) {
    var s = i("fo2r"),
      a = i("sT8g"),
      n = i("jEas"),
      o = i("wLMK"),
      r = i("XYHU"),
      l = i("OWtl"),
      d = i("OMIV"),
      c = i("dyqL")
    let u = {
        hotkey: { section: "appshots", id: "appshots-hotkey", title: c.e.hotkey },
        destination: {
          section: "appshots",
          id: "appshots-destination",
          title: c.e.destination,
          description: c.e.destinationDescription,
          options: [c.e.automatic, c.e.currentChat, c.e.newChat],
        },
        mini: { section: "appshots", id: "appshots-use-mini", title: c.e.useMini, description: c.e.useMiniDescription },
        sound: { section: "appshots", id: "appshots-sound", title: c.e.soundEffect, description: c.e.soundEffectHelp },
      },
      p = (0, s.un)(l.u, ({ get: e }) => !e(d.RS) && !e(o.V).isLoading && e(a.FM)),
      g = (0, s.un)(l.u, ({ get: e }) => "macOS" === e(r.IU) && e(d.JW, "1532120159")),
      h = (0, s.un)(l.u, ({ get: e }) => e(a.FM) && e(n.J).data?.supported !== !1),
      f = (0, s.un)(l.u, ({ get: e }) => {
        if (!e(p)) return []
        let { hotkey: t, destination: i, mini: s, sound: a } = u
        return [...(e(h) ? [t] : []), i, ...(e(g) ? [s] : []), a]
      })
    i.d(t, {}, { NT: u, Pe: g, Rc: f, aU: h, g4: p })
  },
  xYqX(e, t, i) {
    var s = i("H5Qk")
    let a = (0, s.zR)({ id: "settings.pets.custom.createV3Copy", defaultMessage: "Create V3 copy" }),
      n = {
        section: "pets",
        id: "pets-create-local",
        title: (0, s.zR)({ id: "settings.pets.custom.create.label", defaultMessage: "Create your own pet" }),
      }
    i.d(t, {}, { P: a, d: n })
  },
  tYRD(e, t, i) {
    let s = {
      section: "browser-use",
      id: "browser-bookmarks-bar",
      title: (0, i("H5Qk").zR)({ id: "browser.bookmarks.barSetting", defaultMessage: "Bookmarks bar" }),
    }
    i.d(t, {}, { G: s })
  },
  XIBM(e, t, i) {
    var s = i("fo2r"),
      a = i("OFP1"),
      n = i("B81s"),
      o = i("OWtl")
    i("G5p6")
    let r = (0, s.i1)(o.u, (e, { get: t }) => {
        let { authLoading: i, authMethod: s } = t(a.$S)
        if (i) return !1
        let o = { authMethod: s, hostId: "local" },
          { data: r, isError: l } = "search" === e ? t(n.b9, o, { enabled: !1 }) : t(n.b9, o)
        return !l && null != r && r.requirements?.inAppBrowser?.allowExternalBrowserSettingsImport !== !1
      }),
      l = (0, s.un)(o.u, ({ get: e }) => e(r, "panel")),
      d = (0, s.un)(o.u, ({ get: e }) => e(r, "search"))
    i.d(t, {}, { k: d, p: l })
  },
  GTpx(e, t, i) {
    var s = i("fo2r"),
      a = i("SPnB"),
      n = i("Kwur"),
      o = i("OWtl"),
      r = i("rvFo"),
      l = i("g2p6")
    let d = (0, s.RD)(o.u, ({ scope: e }) => {
      let t = e.get(l.Sk),
        i = e.get(a.chatGptAuthenticatedUserId$)
      return {
        enabled: e.get(a.f4) && null != t,
        queryKey: c({ accountId: t, userId: i }),
        queryFn: async ({ signal: s }) => {
          if (e.get(l.Sk) !== t || e.get(a.chatGptAuthenticatedUserId$) !== i)
            throw Error("Account changed before loading personalization")
          return n.Request.safeGet("/user_system_messages", { signal: s })
        },
        staleTime: r.D.ONE_MINUTE,
      }
    })
    function c({ accountId: e, userId: t }) {
      return ["chatgpt-user-context", e, t]
    }
    ;((0, s.aP)(o.u, ({ scope: e }) => ({
      mutationKey: ["update-chatgpt-user-context"],
      mutationFn: async (t) => {
        let i = e.get(l.Sk),
          s = e.get(a.chatGptAuthenticatedUserId$),
          o = e.query.snapshot(d)
        if ((await o.cancel(), e.get(l.Sk) !== i || e.get(a.chatGptAuthenticatedUserId$) !== s))
          throw Error("Account changed before saving personalization")
        let r = await n.Request.safePatch("/user_system_messages", { requestBody: t })
        o.setData(r)
      },
    })),
      i.d(t, {}, { Pm: c, gM: d }))
  },
  EmRE(e, t, i) {
    var s = i("fo2r")
    i("IdsJ")
    var a = i("OWtl"),
      n = i("OMIV"),
      o = i("O666")
    let r = (0, s.un)(
      a.u,
      ({ get: e }) =>
        !e(o.H$, { layer: "4107938382", parameter: "disable_precise_location" }) &&
        (e(n.JW, "1957563541") || e(o.H$, { layer: "4107938382", parameter: "enable_precise_location" })),
    )
    i.d(t, {}, { a: r })
  },
  TYje(e, t, i) {
    i.d(t, { KP: () => b, fz: () => R, _A: () => T })
    var s = i("W9Ad"),
      a = i("EhMv"),
      n = i("FqTd")
    let o = ["enabled", "managedAllowedDomainsOnly", "allowLocalBinding", "allowUpstreamProxy"]
    function r(e) {
      return null !== e.allowedDomains || null !== e.deniedDomains || Object.keys(e.domains ?? {}).length > 0
    }
    function l(e) {
      if (e.domains) return new Map(Object.entries(e.domains))
      let t = new Map()
      for (let i of e.allowedDomains ?? []) t.set(i, "allow")
      for (let i of e.deniedDomains ?? []) t.set(i, "deny")
      return t
    }
    function d(e, t) {
      return (0, n.WX)([e], { allowGlobalWildcard: "allow" === t })?.patterns[0]?.canonicalPattern.replace(
        /^\?\*\./u,
        "*.",
      )
    }
    function c(e, t) {
      let i = d(e, t)
      if (!i) throw Error("Invalid network domain")
      if (!i.includes(":")) return i
      try {
        return new URL(`http://[${i}]/`).hostname
      } catch {
        return i
      }
    }
    function u(e, t) {
      let i = (e) => new Set([...l(e)].map(([e, t]) => t + ":" + (d(e, t) ?? e))),
        s = i(e),
        a = i(t)
      return (
        (!!s.size || (null === e.domains) == (null === t.domains)) &&
        (!e.allowedDomains ||
          !t.allowedDomains ||
          (0 === e.allowedDomains.length) == (0 === t.allowedDomains.length)) &&
        g(s, a)
      )
    }
    function p(e, t, i) {
      if (!e || !t) return e === t
      let s = (e) => new Set(e.map((e) => d(e, i) ?? e))
      return g(s(e), s(t))
    }
    function g(e, t) {
      return e.size === t.size && [...e].every((e) => t.has(e))
    }
    function h(e) {
      let t = e.filter(r),
        i = t.findLast((e) => null !== e.allowedDomains),
        s = t.findLast((e) => null !== e.deniedDomains)
      if (!t.some((e) => e.domains))
        return {
          domains: !i && !s && e.some((e) => e.domains) ? {} : null,
          allowedDomains: i?.allowedDomains ?? null,
          deniedDomains: s?.deniedDomains ?? null,
        }
      if (1 === t.length && t[0]) return { domains: t[0].domains, allowedDomains: null, deniedDomains: null }
      let a = i?.allowedDomains?.length === 0 ? t.indexOf(i) : -1,
        n = new Map()
      for (let [e, o] of t.entries()) {
        let t = l({
            domains: o.domains,
            allowedDomains: o === i ? o.allowedDomains : null,
            deniedDomains: o === s ? o.deniedDomains : null,
          }),
          r = new Map()
        for (let [i, s] of t) {
          let t = c(i, s)
          if ("allow" === s && e < a) continue
          let n = r.get(t) ?? new Map()
          ;(n.set(i, s), r.set(t, n))
        }
        for (let [e, t] of r) {
          let i = n.get(e) ?? {
            active: new Map(),
            published: new Map(),
            keyedDenials: new Set(),
            listDenials: new Set(),
          }
          if (o.domains) for (let [e, s] of t) "deny" === s ? i.keyedDenials.add(e) : i.keyedDenials.delete(e)
          else {
            for (let [e, s] of (i.keyedDenials.clear(), t)) "deny" === s && i.listDenials.add(e)
            for (let e of i.listDenials) t.set(e, "deny")
          }
          for (let [e, s] of t) i.published.set(e, s)
          ;([...t.values()].includes("deny")
            ? (i.active = new Map(i.published))
            : e.startsWith("[") && ![...i.active.values()].includes("deny")
              ? (i.active = new Map([...i.active, ...t]))
              : (i.active = t),
            n.set(e, i))
        }
      }
      let o = new Map()
      for (let e of n.values()) {
        for (let [t, i] of e.active) o.set(t, i)
        for (let t of e.keyedDenials) o.set(t, "deny")
      }
      return { domains: Object.fromEntries(o), allowedDomains: null, deniedDomains: null }
    }
    function f(e, t) {
      return {
        allowBrowserAndComputerUse: M(e.allow_browser_and_computer_use, _),
        browserUse: M(e.browser_use, (e) => {
          var i, s
          let n
          return (
            (i = e),
            (s = t),
            (n = v(i)),
            {
              extension: s ? M(n.extension, (e) => ({ requestHeaders: M(v(e).request_headers, a.L) })) : null,
              allowWebmcp: M(n.allow_webmcp, _),
              allowHistoryAccess: M(n.allow_history_access, _),
              disableAutoReview: M(n.disable_auto_review, _),
              allowGlobalPersistentApproval: M(n.allow_global_persistent_approval, _),
              defaultOriginPolicy: M(n.default_origin_policy, m),
              origins: M(n.origins, (e) => k(e, m)),
            }
          )
        }),
        featureRequirements: M(e.features, (e) => k(e, _)),
      }
    }
    function m(e) {
      let t = v(e)
      return {
        access: M(t.access, P),
        downloads: M(t.downloads, P),
        uploads: M(t.uploads, P),
        fullCdpAccess: M(t.full_cdp_access, P),
        autoReview: M(t.auto_review, P),
        persistentApproval: M(t.persistent_approval, _),
        accessApprovalLifetime: M(t.access_approval_lifetime, y),
      }
    }
    function y(e) {
      return ("turn" !== e && "thread" !== e && A(), e)
    }
    function b(e, t) {
      let i = new Map(Object.entries(e))
      for (let [e, s] of Object.entries(t)) {
        let t = i.get(e)
        i.set(e, w(t) && w(s) ? b(t, s) : s)
      }
      return Object.fromEntries(i)
    }
    function w(e) {
      if (null === e || "object" != typeof e) return !1
      let t = Object.getPrototypeOf(e)
      return t === Object.prototype || null === t
    }
    function v(e) {
      return (w(e) || A(), e)
    }
    function M(e, t) {
      return void 0 === e ? null : t(e)
    }
    function k(e, t) {
      return Object.fromEntries(Object.entries(v(e)).map(([e, i]) => [e, t(i)]))
    }
    function _(e) {
      return ("boolean" != typeof e && A(), e)
    }
    function S(e) {
      return ("string" != typeof e && A(), e)
    }
    function C(e) {
      return (Array.isArray(e) || A(), e.map(S))
    }
    function P(e) {
      return ("allow" !== e && "deny" !== e && A(), e)
    }
    function A() {
      throw Error("Cloud requirements bundle is invalid.")
    }
    var D = i("OeLR")
    let T = i("ASxG").IeY(w)
    function R(e) {
      let t = (function (e, t) {
        try {
          let i = v(e).requirements_toml
          if (null == i) return null
          let a = v(i).enterprise_managed
          if (null == a || (Array.isArray(a) || A(), 0 === a.length)) return null
          let n = [],
            d = {}
          for (let e of a.toReversed()) {
            let i = (0, s.qg)(S(v(e).contents), { integersAsBigInt: !0 }),
              a = (function (e) {
                let t = {}
                for (let i of (void 0 !== e.browser_use && (t.browser_use = e.browser_use),
                void 0 !== e.allow_browser_and_computer_use &&
                  (t.allow_browser_and_computer_use = e.allow_browser_and_computer_use),
                ["features", "feature_requirements"])) {
                  if (void 0 === e[i]) continue
                  let s = v(e[i])
                  ;(Object.hasOwn(s, "runtime_agent_instances") &&
                    (delete s.runtime_agent_instances, 0 === Object.keys(s).length)) ||
                    (void 0 !== t.features && A(), (t.features = s))
                }
                return t
              })(i)
            ;(f(a, "extension" === t),
              (d = b(d, a)),
              n.push(
                (function (e, t) {
                  void 0 !== e.network_proxy && void 0 !== e.experimental_network && A()
                  let i = M(M(e.permissions, v)?.network, v)
                  function s(e) {
                    let i = v(e),
                      s = M(i.domains, (e) => k(e, P)),
                      a = M(i.allowed_domains, C),
                      n = M(i.denied_domains, C)
                    return (
                      s && (a || n) && A(),
                      {
                        enabled: M(i.enabled, _),
                        managedAllowedDomainsOnly: M(i.managed_allowed_domains_only, _),
                        allowLocalBinding: t ? M(i.allow_local_binding, _) : null,
                        allowUpstreamProxy: t ? M(i.allow_upstream_proxy, _) : null,
                        domains: s,
                        allowedDomains: a,
                        deniedDomains: n,
                      }
                    )
                  }
                  return (
                    i &&
                      (!Object.keys(i).length ||
                        ["description", "extends", "workspace_roots", "filesystem", "network"].some((e) =>
                          Object.hasOwn(i, e),
                        )) &&
                      A(),
                    { legacy: M(e.network_proxy ?? e.experimental_network, s), nested: i && s(i) }
                  )
                })(i, "settings" === t),
              ))
          }
          return {
            ...f(d, "extension" === t),
            network: (function (e) {
              let t = [],
                i = [],
                s = !1,
                a = {
                  enabled: null,
                  managedAllowedDomainsOnly: null,
                  allowLocalBinding: null,
                  allowUpstreamProxy: null,
                }
              for (let { legacy: n, nested: l } of e) {
                let e = n ?? l
                if (e) {
                  if (n && l) {
                    if (!u(n, l)) throw Error("Conflicting network requirements")
                    s ||=
                      !p(n.allowedDomains, l.allowedDomains, "allow") || !p(n.deniedDomains, l.deniedDomains, "deny")
                  }
                  for (let t of o) {
                    if (n && l && n[t] !== l[t]) throw Error("Conflicting network settings")
                    a[t] = e[t] ?? a[t]
                  }
                  ;(t.push(r(e) ? e : (l ?? e)), i.push(l ?? e))
                }
              }
              if (!t.length) return null
              let n = h(t)
              if (t.length > 1 && e.some((e) => e.legacy) && e.some((e) => e.nested)) {
                for (let [e, t] of l(n)) c(e, t)
                if (t.filter(r).length > 1 && e.some((e) => e.legacy && e.nested) && (s || !u(n, h(i))))
                  throw Error("Conflicting inherited network rules")
              }
              return { ...a, ...n }
            })(n),
          }
        } catch {
          return A()
        }
      })(e, "settings")
      return null == t
        ? { supportsIndependentSpeedModes: null, requirements: null }
        : {
            supportsIndependentSpeedModes: null,
            requirements: {
              modelProvider: null,
              modelProviders: null,
              allowedLoginMethods: null,
              cliAuthCredentialsStore: null,
              chatgptBaseUrl: null,
              additionalDeveloperInstructions: null,
              allowedApprovalPolicies: null,
              allowedApprovalsReviewers: null,
              allowedSandboxModes: null,
              allowedWindowsSandboxImplementations: null,
              allowedPermissionProfiles: null,
              defaultPermissions: null,
              allowedWebSearchModes: null,
              allowManagedHooksOnly: null,
              allowAppshots: null,
              allowRemoteControl: null,
              computerUse: null,
              inAppBrowser: null,
              hooks: null,
              enforceResidency: null,
              application: null,
              autoReview: null,
              models: null,
              sqliteHome: null,
              logDir: null,
              modelCatalogJson: null,
              checkForUpdateOnStartup: null,
              allowLoginShell: null,
              feedback: null,
              ...D.Ar,
              ...t,
              network:
                null == t.network
                  ? null
                  : {
                      httpPort: null,
                      socksPort: null,
                      dangerouslyAllowNonLoopbackProxy: null,
                      dangerouslyAllowAllUnixSockets: null,
                      reviewDomains: null,
                      unixSockets: null,
                      allowUnixSockets: null,
                      ...t.network,
                    },
            },
          }
    }
  },
  hXam(e, t, i) {
    let s = (0, i("H5Qk").YK)({
      title: { id: "settings.codeReview.localInstructions.title", defaultMessage: "Review instructions" },
      description: {
        id: "settings.codeReview.localInstructions.description",
        defaultMessage: "Added to reviews you start in Code Review, across all repositories",
      },
      placeholder: {
        id: "settings.codeReview.localInstructions.placeholder",
        defaultMessage:
          "For example: I care most about the data model. Tell me where we might be overcomplicating things.",
      },
    })
    i.d(t, {}, { _: s })
  },
  WrZv(e, t, i) {
    var s = i("H5Qk")
    let a = { tab: "code-navigation" },
      n = (0, s.YK)({
        tab: { id: "settings.codeNavigation.title", defaultMessage: "Code Navigation" },
        enable: { id: "settings.codeNavigation.enable", defaultMessage: "Enable code navigation" },
        description: {
          id: "settings.codeNavigation.description",
          defaultMessage: "Use language servers to find definitions and references in your projects",
        },
      }),
      o = (0, s.YK)({
        java: { id: "settings.codeNavigation.language.java", defaultMessage: "Java" },
        javascript: { id: "settings.codeNavigation.language.javascript", defaultMessage: "JavaScript" },
        kotlin: { id: "settings.codeNavigation.language.kotlin", defaultMessage: "Kotlin" },
        latex: { id: "settings.codeNavigation.language.latex", defaultMessage: "LaTeX" },
        python: { id: "settings.codeNavigation.language.python", defaultMessage: "Python" },
        rust: { id: "settings.codeNavigation.language.rust", defaultMessage: "Rust" },
        swift: { id: "settings.codeNavigation.language.swift", defaultMessage: "Swift" },
        typescript: { id: "settings.codeNavigation.language.typescript", defaultMessage: "TypeScript" },
      }),
      r = { section: "code-review", id: "code-navigation", searchParams: a, title: n.tab },
      l = {
        section: "code-review",
        id: "code-navigation-enabled",
        searchParams: a,
        title: n.enable,
        description: n.description,
      },
      d = Object.entries(o).map(([e, t]) => ({
        languageId: e,
        entry: { section: "code-review", id: `code-navigation-language-${e}`, searchParams: a, title: t },
      }))
    i.d(t, {}, { Qh: d, dP: r, f_: l })
  },
  Htvp(e, t, i) {
    var s = i("H5Qk")
    let a = (0, i("Nwp9").m3)("code-review-collapse-test-files-by-default", !0),
      n = (0, s.zR)({ id: "codeReview.collapseTestFilesByDefault", defaultMessage: "Collapse test files by default" })
    i.d(t, {}, { X: a, p: n })
  },
  S4Sk(e, t, i) {
    let s = (0, i("H5Qk").YK)({
      options: { id: "settings.codexMicro.options", defaultMessage: "Options" },
      agentKeys: { id: "settings.codexMicro.agentKeys.label", defaultMessage: "Agent keys" },
      singleTapAgentKeys: {
        id: "settings.codexMicro.agentKeys.singleTap.label",
        defaultMessage: "Focus ChatGPT with a single tap",
      },
      singleTapAgentKeysDescription: {
        id: "settings.codexMicro.agentKeys.singleTap.description",
        defaultMessage: "Open the assigned chat and focus the ChatGPT window with a single tap instead of a double tap",
      },
      customChats: { id: "settings.codexMicro.agentKeys.customChats", defaultMessage: "Custom assignments" },
      customChatsDescription: {
        id: "settings.codexMicro.agentKeys.customChatsDescription",
        defaultMessage: "Choose a chat, shortcut, keycap, or skill for each key",
      },
      connection: { id: "settings.codexMicro.connection.label", defaultMessage: "Connection" },
      connectionControlUnavailable: {
        id: "settings.codexMicro.connection.controlUnavailable",
        defaultMessage: "Connected with limited functionality",
      },
      connectionControlUnavailableDescription: {
        id: "settings.codexMicro.connection.controlUnavailableDescriptionByDevice",
        defaultMessage:
          "{deviceName} input remains available, but lighting and battery updates are temporarily unavailable",
      },
      connectionFailed: { id: "settings.codexMicro.connection.connectionFailed", defaultMessage: "Connection failed" },
      connectionFailedDescription: {
        id: "settings.codexMicro.connection.connectionFailedDescriptionByDevice",
        defaultMessage:
          "ChatGPT found your {deviceName} but couldn't connect. ChatGPT is reconnecting automatically. If the problem continues, reconnect it and check whether a keyboard remapper or security tool is blocking access.",
      },
      connectionProblem: { id: "settings.codexMicro.connection.problem", defaultMessage: "Connection problem" },
      connectionProblemDescription: {
        id: "settings.codexMicro.connection.problemDescriptionByDevice",
        defaultMessage:
          "ChatGPT couldn't communicate with your {deviceName}. ChatGPT is reconnecting automatically. If the problem continues, reconnect it and try again.",
      },
      discoveryFailed: { id: "settings.codexMicro.connection.discoveryFailed", defaultMessage: "Discovery failed" },
      discoveryFailedDescription: {
        id: "settings.codexMicro.connection.discoveryFailedDescriptionByDevice",
        defaultMessage:
          "ChatGPT couldn't check for your {deviceName}. ChatGPT will try again automatically. If the problem continues, reconnect the device or restart ChatGPT.",
      },
      transportUnavailable: {
        id: "settings.codexMicro.connection.transportUnavailable",
        defaultMessage: "Connection interrupted",
      },
      transportUnavailableDescription: {
        id: "settings.codexMicro.connection.transportUnavailableDescriptionByDevice",
        defaultMessage:
          "ChatGPT lost communication with your {deviceName} and is reconnecting automatically. If your computer still shows the device and the problem continues, a keyboard remapper or security tool may be blocking access. Check that tool's device rules, reconnect {deviceName}, or contact IT if it is managed.",
      },
      inputMonitoring: { id: "settings.codexMicro.inputMonitoring.label", defaultMessage: "Input Monitoring" },
      microphoneKey: { id: "settings.codexMicro.microphoneKey.label", defaultMessage: "Microphone key" },
      microphoneKeyDescription: {
        id: "settings.codexMicro.microphoneKey.description",
        defaultMessage: "Choose how the microphone key works",
      },
      separateMicrophoneKeys: {
        id: "settings.codexMicro.microphoneKey.split.label",
        defaultMessage: "Use separate microphone keys",
      },
      separateMicrophoneKeysDescription: {
        id: "settings.codexMicro.microphoneKey.split.description",
        defaultMessage: "Map the two switches beneath the wide key separately",
      },
      microphoneKeyPushToTalk: { id: "settings.codexMicro.microphoneKey.pushToTalk", defaultMessage: "Push to talk" },
      microphoneKeyPushToTalkDescription: {
        id: "settings.codexMicro.microphoneKey.pushToTalkDescription",
        defaultMessage: "Hold to dictate or double-tap to keep recording",
      },
      microphoneKeyVoiceChat: { id: "settings.codexMicro.microphoneKey.voiceChat", defaultMessage: "Voice Chat" },
      microphoneKeyVoiceChatDescription: {
        id: "settings.codexMicro.microphoneKey.voiceChatDescription",
        defaultMessage: "Tap to start a Voice Chat or toggle your microphone, then hold to end",
      },
      microphoneKeyStartVoiceChat: {
        id: "settings.codexMicro.microphoneKey.startVoiceChat",
        defaultMessage: "Start a Voice Chat",
      },
      keyboardLayout: { id: "settings.codexMicro.keyboardLayout.title", defaultMessage: "Layout" },
      knob: { id: "settings.codexMicro.knob.label", defaultMessage: "Knob" },
      knobDescription: {
        id: "settings.codexMicro.knob.description",
        defaultMessage: "Choose what turning the knob controls",
      },
      knobCustom: { id: "settings.codexMicro.knob.custom", defaultMessage: "Custom assignments" },
      knobCustomDescription: {
        id: "settings.codexMicro.knob.customDescription",
        defaultMessage: "Choose an action for each turn, click, and long press",
      },
      knobComposerNavigation: {
        id: "settings.codexMicro.knob.composerNavigation",
        defaultMessage: "Composer navigation",
      },
      knobComposerNavigationDescription: {
        id: "settings.codexMicro.knob.composerNavigationDescription",
        defaultMessage: "Move through composer controls and options",
      },
      knobComposerNavigationTurnRight: {
        id: "settings.codexMicro.knob.composerNavigationTurnRight",
        defaultMessage: "Move to the previous control or option",
      },
      knobComposerNavigationTurnLeft: {
        id: "settings.codexMicro.knob.composerNavigationTurnLeft",
        defaultMessage: "Move to the next control or option",
      },
      knobComposerNavigationClick: {
        id: "settings.codexMicro.knob.composerNavigationClick",
        defaultMessage: "Open or select the highlighted control",
      },
      knobReasoning: { id: "settings.codexMicro.knob.reasoning", defaultMessage: "Reasoning only" },
      knobReasoningDescription: {
        id: "settings.codexMicro.knob.reasoningDescription",
        defaultMessage: "Open and adjust reasoning effort",
      },
      knobReasoningTurnRight: {
        id: "settings.codexMicro.knob.reasoningTurnRight",
        defaultMessage: "Decrease reasoning effort",
      },
      knobReasoningTurnLeft: {
        id: "settings.codexMicro.knob.reasoningTurnLeft",
        defaultMessage: "Increase reasoning effort",
      },
      knobReasoningClick: {
        id: "settings.codexMicro.knob.reasoningClick",
        defaultMessage: "Open the slider or advanced options",
      },
      knobConversationScroll: {
        id: "settings.codexMicro.knob.conversationScroll",
        defaultMessage: "Conversation scrolling",
      },
      knobConversationScrollDescription: {
        id: "settings.codexMicro.knob.conversationScrollDescription",
        defaultMessage: "Scroll through the active conversation",
      },
      knobConversationScrollTurnRight: {
        id: "settings.codexMicro.knob.conversationScrollTurnRight",
        defaultMessage: "Scroll up the conversation",
      },
      knobConversationScrollTurnLeft: {
        id: "settings.codexMicro.knob.conversationScrollTurnLeft",
        defaultMessage: "Scroll down the conversation",
      },
      knobConversationScrollClick: {
        id: "settings.codexMicro.knob.conversationScrollClick",
        defaultMessage: "Jump to the latest message",
      },
      lightingBrightness: { id: "settings.codexMicro.lightingBrightness.label", defaultMessage: "Brightness" },
      lightingBrightnessDescription: {
        id: "settings.codexMicro.lightingBrightness.descriptionByDevice",
        defaultMessage: "Adjusts the brightness of all {deviceName} lighting",
      },
      lightsOffWhenLocked: {
        id: "settings.codexMicro.lightsOffWhenLocked.label",
        defaultMessage: "Turn off lights when Mac is locked",
      },
      lightsOffWhenLockedDescription: {
        id: "settings.codexMicro.lightsOffWhenLocked.description",
        defaultMessage: "Show current agent states again when you unlock your Mac.",
      },
      lightingAutoOff: { id: "settings.codexMicro.lightingAutoOff.label", defaultMessage: "Auto-dim" },
      lightingAutoOffDescription: {
        id: "settings.codexMicro.lightingAutoOff.descriptionByDevice",
        defaultMessage:
          "Turns lighting off after inactivity and back on when you use {deviceName} or an agent key changes color or state",
      },
      lightingAutoOffOff: { id: "settings.codexMicro.lightingAutoOff.off", defaultMessage: "Off" },
      lightingAutoOff30Seconds: {
        id: "settings.codexMicro.lightingAutoOff.thirtySeconds",
        defaultMessage: "30 seconds",
      },
      lightingAutoOff1Minute: { id: "settings.codexMicro.lightingAutoOff.oneMinute", defaultMessage: "1 minute" },
      lightingAutoOff3Minutes: { id: "settings.codexMicro.lightingAutoOff.threeMinutes", defaultMessage: "3 minutes" },
      lightingAutoOff10Minutes: { id: "settings.codexMicro.lightingAutoOff.tenMinutes", defaultMessage: "10 minutes" },
      lightingAutoOff30Minutes: {
        id: "settings.codexMicro.lightingAutoOff.thirtyMinutes",
        defaultMessage: "30 minutes",
      },
      lightingAutoOff1Hour: { id: "settings.codexMicro.lightingAutoOff.oneHour", defaultMessage: "1 hour" },
      pinnedChats: { id: "settings.codexMicro.agentKeys.pinnedChats", defaultMessage: "Pinned chats" },
      pinnedChatsDescription: {
        id: "settings.codexMicro.agentKeys.pinnedChatsDescription",
        defaultMessage: "First six chats in Pinned",
      },
      priorityChats: { id: "settings.codexMicro.agentKeys.priorityChats", defaultMessage: "Priority chats" },
      priorityChatsDescription: {
        id: "settings.codexMicro.agentKeys.priorityChatsDescription",
        defaultMessage: "Waiting, unread, and active chats first",
      },
      recentChats: { id: "settings.codexMicro.agentKeys.recentChats", defaultMessage: "Most recent chats" },
      recentChatsDescription: {
        id: "settings.codexMicro.agentKeys.recentChatsDescription",
        defaultMessage: "First six recently updated chats, pinned or unpinned",
      },
    })
    i.d(t, {}, { f: s })
  },
  A3or(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("wLMK"),
      o = i("l0pH"),
      r = i("GaA7"),
      l = i("OWtl"),
      d = i("S4Sk")
    let c = {
        connection: { section: "codex-micro", id: "micro-connection", title: d.f.connection },
        inputMonitoring: {
          section: "codex-micro",
          id: "micro-input-monitoring",
          title: d.f.inputMonitoring,
          description: (0, a.zR)({
            id: "settings.codexMicro.inputMonitoring.descriptionByDevice",
            defaultMessage: "Required for {deviceName} key presses on macOS",
          }),
          descriptionSearchValues: { deviceName: "" },
        },
        lightingBrightness: {
          section: "codex-micro",
          id: "micro-lighting-brightness",
          title: d.f.lightingBrightness,
          description: d.f.lightingBrightnessDescription,
          descriptionSearchValues: { deviceName: "" },
        },
        lightingAutoOff: {
          section: "codex-micro",
          id: "micro-lighting-auto-off",
          title: d.f.lightingAutoOff,
          description: d.f.lightingAutoOffDescription,
          descriptionSearchValues: { deviceName: "" },
        },
        lightsOffWhenLocked: {
          section: "codex-micro",
          id: "micro-lights-off-when-locked",
          title: d.f.lightsOffWhenLocked,
          description: d.f.lightsOffWhenLockedDescription,
        },
        agentKeys: {
          section: "codex-micro",
          id: "micro-agent-keys",
          title: d.f.agentKeys,
          description: (0, a.zR)({
            id: "settings.codexMicro.agentKeys.description",
            defaultMessage: "Choose what the six agent keys follow or trigger",
          }),
        },
        knob: { section: "codex-micro", id: "micro-knob", title: d.f.knob, description: d.f.knobDescription },
        separateMicrophoneKeys: {
          section: "codex-micro",
          id: "micro-separate-microphone-keys",
          title: d.f.separateMicrophoneKeys,
          description: d.f.separateMicrophoneKeysDescription,
        },
        singleTapAgentKeys: {
          section: "codex-micro",
          id: "micro-single-tap-agent-keys",
          title: d.f.singleTapAgentKeys,
          description: d.f.singleTapAgentKeysDescription,
        },
        microphoneKey: {
          section: "codex-micro",
          id: "micro-microphone-key",
          title: d.f.microphoneKey,
          description: d.f.microphoneKeyDescription,
        },
      },
      u = (0, s.un)(l.u, ({ get: e }) => {
        if (r.appServices?.codexMicro == null) return []
        let t = [
          c.connection,
          c.lightingBrightness,
          c.lightingAutoOff,
          c.agentKeys,
          c.knob,
          c.separateMicrophoneKeys,
          c.singleTapAgentKeys,
        ]
        return (
          e(n.V, { enabled: !1 }).data?.platform === "darwin" && t.push(c.inputMonitoring, c.lightsOffWhenLocked),
          e(o.x) && t.push(c.microphoneKey),
          t
        )
      })
    i.d(t, {}, { V: u, p: c })
  },
  eXbv(e, t, i) {
    i.d(t, {}, { D: "3026692602" })
  },
  Zkca(e, t, i) {
    var s = i("jDEJ"),
      a = i("DU0b"),
      n = i("tO3J"),
      o = i("NpKS"),
      r = i("MnjQ")
    function l(e) {
      return "string" == typeof e.key && "enter" === e.key.toLowerCase() && (0, n.eg)(e, "Enter")
    }
    function d(e, t) {
      return e.some((e) => (0, n.ho)(e, "Shift+Enter", t)) && !e.some((e) => (0, n.ho)(e, "Enter", t))
    }
    function c(e, t, i) {
      if (e.defaultPrevented || e.repeat || (0, a.z)(e) || !l(e)) return !1
      let s = e.target,
        n = t.view.dom
      return (
        s === n.ownerDocument.body ||
        (s instanceof HTMLElement &&
          s.matches("[data-dictation-recording-controls]") &&
          i?.contains(s) === !0 &&
          s.closest("[data-codex-composer-root]") === n.closest("[data-codex-composer-root]"))
      )
    }
    i.d(
      t,
      {},
      {
        A6: c,
        EQ: d,
        KZ: function (e, t) {
          if ("newline" === e || t?.length === 0) return
          let i = (0, o.dl)(e)
          return null == t ? i : [i, "CmdOrCtrl+Shift+Enter"].find((e) => !t.some((t) => (0, n.ho)(t, e, (0, s.Z)())))
        },
        b6: l,
        f7: function (e, t, i, s) {
          if (!c(e, t, i)) return !1
          let a = t.getEnterBehavior()
          return s(e) ?? ("enter" === a || ("cmdIfMultiline" === a && !(0, r.fg)(t.view.state.doc)))
        },
        kP: function (e, t) {
          return (
            0 !== t.length &&
            (!!t.some((t) => (0, n.eg)(e, t)) || (!((0, n.eg)(e, "Enter") && d(t, (0, s.Z)())) && void 0))
          )
        },
      },
    )
  },
  moNn(e, t, i) {
    var s = i("H5Qk")
    let a = (0, s.YK)({
        none: { id: "composer.mode.local.reasoning.none.label", defaultMessage: "None" },
        minimal: { id: "composer.mode.local.reasoning.minimal.label", defaultMessage: "Minimal" },
        low: { id: "composer.mode.local.reasoning.low.label.v2", defaultMessage: "Light" },
        medium: { id: "composer.mode.local.reasoning.medium.label", defaultMessage: "Medium" },
        high: { id: "composer.mode.local.reasoning.high.label", defaultMessage: "High" },
        xhigh: { id: "composer.mode.local.reasoning.xhigh.label", defaultMessage: "Extra High" },
        max: { id: "composer.mode.local.reasoning.max.label", defaultMessage: "Max" },
        ultra: { id: "composer.mode.local.reasoning.ultra.label", defaultMessage: "Ultra" },
        persistent: { id: "composer.mode.local.reasoning.persistent.label", defaultMessage: "Persistent" },
      }),
      n = {
        ...a,
        medium: (0, s.zR)({ id: "composer.modelPicker.work.reasoning.standard.label", defaultMessage: "Standard" }),
        high: (0, s.zR)({ id: "composer.modelPicker.work.reasoning.extended.label", defaultMessage: "Extended" }),
      },
      o = { ...a, ultra: (0, s.zR)({ id: "composer.mode.local.reasoning.pro.label", defaultMessage: "Pro" }) },
      r = { ...n, ultra: o.ultra }
    i.d(
      t,
      {},
      {
        $: function (e, t) {
          return "work-slider" === t ? (e ? r : n) : e ? o : a
        },
        h: a,
      },
    )
  },
  WtxH(e, t, i) {
    var s = i("RqCy"),
      a = i("OWtl"),
      n = i("jBHQ"),
      o = i("O666"),
      r = i("moNn")
    let l = (0, s.Ee)(a.u, (e, { get: t }) =>
        e.derived$(
          null,
          () =>
            t(n.P, "2498756587") && t(o.H$, { layer: "3040264819", parameter: "pro_effort", disableExposureLog: !0 }),
        ),
      ),
      d = (0, s.Q8)(a.u, (e, t, { get: i }) => e.derived$(null, () => (0, r.$)(i(l), t)))
    i.d(t, {}, { C: l, x: d })
  },
  jp9J(e, t, i) {
    var s = i("RqCy"),
      a = i("Dfxo"),
      n = i("OWtl"),
      o = i("O666")
    let r = (0, s.Q8)(n.u, (e, t, { get: i }) =>
      e.derived$(
        null,
        () =>
          i(a.ji)?.liveUi ??
          (i(a.F, t) &&
            (!t || i(o.H$, { layer: "3845962714", parameter: "chatgpt_web_native_streaming_dictation_ui_enabled" }))),
      ),
    )
    i.d(t, {}, { x: r })
  },
  mVYi(e, t, i) {
    var s = i("fo2r"),
      a = i("GaA7"),
      n = i("OWtl")
    let o = ["chronicle-history"],
      r = [...o, "suggestions"],
      l = [...o, "summary-intervals"],
      d = (0, s.RD)(n.u, () => ({
        enabled: a.appServices?.chronicle != null,
        queryKey: o,
        queryFn: () => {
          let e = a.appServices?.chronicle
          if (null == e) throw Error("Computer history is unavailable")
          return e.listHistory()
        },
        refetchOnMount: !0,
        refetchOnWindowFocus: !0,
        retry: !1,
        staleTime: 0,
      })),
      c = (0, s.RD)(n.u, () => ({
        enabled: a.appServices?.chronicle != null,
        queryKey: r,
        queryFn: () => {
          let e = a.appServices?.chronicle
          if (null == e) throw Error("Computer history is unavailable")
          return e.listHistorySuggestions()
        },
        refetchOnWindowFocus: !0,
        retry: !1,
        staleTime: 0,
      })),
      u = (0, s.RD)(n.u, () => ({
        enabled: a.appServices?.chronicle != null,
        queryKey: l,
        queryFn: () => {
          let e = a.appServices?.chronicle
          if (null == e) throw Error("Computer history is unavailable")
          return e.listHistorySummaryIntervals({ sinceMs: Date.now() - 6048e5 })
        },
        refetchOnWindowFocus: !0,
        retry: !1,
        staleTime: 0,
      }))
    i.d(t, {}, { II: o, aF: d, qC: u, rO: c })
  },
  Nyyv(e, t, i) {
    ;(i("ylgz"),
      i.d(
        t,
        {},
        {
          w: function () {
            return !1
          },
        },
      ))
  },
  SrY2(e, t, i) {
    i.d(t, { e: () => m })
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("SPnB"),
      o = i("GaA7"),
      r = i("OWtl"),
      l = i("hoSk"),
      d = i("OMIV"),
      c = i("jBHQ"),
      u = i("Nyyv"),
      p = i("Kwur")
    let g = (0, a.YK)({
        title: { id: "settings.general.messagePredictions.label", defaultMessage: "Show predictions" },
        description: {
          id: "settings.general.messagePredictions.description",
          defaultMessage: "Suggest your next message based on the conversation. Press Tab to accept it.",
        },
        mobileDescription: {
          id: "settings.general.messagePredictions.mobileDescription",
          defaultMessage: "Suggest your next message based on the conversation. Press Space to accept it.",
        },
        promptSuggestions: {
          id: "settings.general.messagePredictions.promptSuggestions",
          defaultMessage: "Prompt suggestions",
        },
        suggestedPrompts: {
          id: "settings.chatGpt.personalization.suggestedPrompts",
          defaultMessage: "Suggested prompts",
        },
        composerPredictions: {
          id: "settings.general.messagePredictions.composerPredictions",
          defaultMessage: "Composer predictions",
        },
      }),
      h = {
        section: "general-settings",
        id: "general-show-predictions",
        title: g.title,
        description: (0, u.w)() ? g.mobileDescription : g.description,
        keywords: [g.promptSuggestions, g.suggestedPrompts, g.composerPredictions, l.y.composerGroupTitle],
      },
      f = (0, s.RD)(r.u, ({ get: e, scope: t }) => {
        let i = e(n.chatGptAuthenticatedAccountId$),
          s = e(n.o8)
        return {
          queryKey: ["cumberbatch-availability", i, s],
          queryFn: async ({ signal: e }) => {
            var a
            return null != o.appServices.cumberbatch
              ? o.appServices.cumberbatch.isEnabledByRemoteConfig()
              : null != i &&
                  null != s &&
                  (
                    await ((a = { accountId: i, userId: s }),
                    t.queryClient.fetchQuery({
                      queryKey: ["cloud-composer-prediction-config", a.accountId, a.userId],
                      queryFn: () =>
                        p.Request.safeGet("/wham/predictions/config", {
                          parameters: { query: { surface: "cloud" } },
                          expectedIdentity: a,
                          signal: e,
                          retry: "never",
                          expectedErrorStatuses: [401, 403, 404, 429, 503],
                        }),
                      staleTime: 3e5,
                      retry: !1,
                    }))
                  ).is_enabled
          },
          staleTime: 0,
          gcTime: 0,
          retry: !1,
          networkMode: "always",
        }
      }),
      m = (0, s.i1)(r.u, (e, { get: t }) => {
        if (!t("search" === e ? c.P : d.JW, "4290031608")) return null
        let { data: i, isError: s } = t(f)
        return !0 !== i || s ? null : h
      })
  },
  SjnH(e, t, i) {
    var s = i("WFY2")
    function a(e) {
      let t = 0,
        i = 0,
        s = 0,
        a = 0,
        n = 0,
        o = 0,
        r = new Set()
      for (let l of e)
        (r.add(l.providerId),
          "claude-code" === l.providerId && (t += 1),
          "claude-cowork" === l.providerId && (i += 1),
          "cursor" === l.providerId && (s += 1),
          null == l.cwd || "" === l.cwd ? (a += 1) : (n += 1),
          "SESSIONS" === l.itemType && (o += l.details?.sessions.length ?? 0))
      return {
        claudeCodeItemCount: t,
        claudeCoworkItemCount: i,
        cursorItemCount: s,
        homeItemCount: a,
        itemCount: e.length,
        projectItemCount: n,
        providerIds: [...r].sort().join(","),
        selectedSessionCount: o,
        sessionCount: o,
      }
    }
    i.d(
      t,
      {},
      {
        H: function ({
          durationMs: e,
          error: t,
          failedStage: i,
          importAttemptId: n,
          importedSessionThreadCount: o,
          items: r,
          projectRootsReturnedCount: l,
          status: d,
          surface: c,
        }) {
          let u = {
            status: d,
            surface: c,
            durationMs: e,
            importAttemptId: n,
            importedSessionThreadCount: o,
            projectRootsReturnedCount: l,
            failedStage: i,
            failureKind:
              null == i
                ? void 0
                : (function (e) {
                    switch (e) {
                      case "import":
                        return "import_failed"
                      case "complete_import":
                        return "post_import_failed"
                      case "refetch_detected_items":
                        return "detect_failed"
                      case "invalidate_queries":
                        return "query_invalidation_failed"
                    }
                  })(i),
            ...a(r),
          }
          "success" === d
            ? s.v.info("external_agent_import_user_flow_finished", { safe: u })
            : s.v.warning("external_agent_import_user_flow_finished", { safe: u, sensitive: { error: t } })
        },
        s: function ({ importAttemptId: e, items: t, surface: i }) {
          s.v.info("external_agent_import_user_flow_started", { safe: { importAttemptId: e, surface: i, ...a(t) } })
        },
      },
    )
  },
  fk2y(e, t, i) {
    var s = i("meUz"),
      a = i("ZgQ4")
    let n = s.Hiz.syncItemTypes.schema.unwrap().options[1].keyof().options
    function o({ preferences: e, syncState: t, itemTypes: i }) {
      if (null != e && "all" !== e) return e
      let s = {}
      for (let a of i) "all" === e ? (s[a] = !0) : (s[a] = !1 !== l(t, a) && "original")
      return s
    }
    function r({ syncState: e, detectedItems: t, histories: i }) {
      if (null == e) return []
      let s = new Set()
      for (let i of t) e.providerIds.includes(i.providerId) && s.add(i.itemType)
      for (let t of i ?? [])
        if (e.providerIds.some((e) => e === t.providerId))
          for (let e of [...t.successes, ...t.failures]) s.add(e.itemType)
      let a = Object.keys(e.selection)
      return n.filter(
        (t) =>
          !!s.has(t) ||
          ("SESSIONS" === t
            ? null != e.selection.chats
            : a.some((i) =>
                e.providerIds.some((e) => i.startsWith(`${t}:${e}:`) || i.startsWith(`projects:${t}:${e}:`)),
              )),
      )
    }
    function l(e, t) {
      if (null == e) return !1
      if ("SESSIONS" === t) return e.selection.chats ?? !1
      let i = Object.entries(e.selection),
        s = i.filter(([i]) => e.providerIds.some((e) => i.startsWith(`${t}:${e}:`))),
        a = i.filter(([e]) => e.startsWith("projects:")),
        n = s.map(([, e]) => e)
      return (
        e.selection.projects &&
          (0 === a.length
            ? n.push(!0)
            : n.push(
                ...a.filter(([i]) => e.providerIds.some((e) => i.startsWith(`projects:${t}:${e}:`))).map(([, e]) => e),
              )),
        !!n.some((e) => e) && (!!n.every((e) => e) || "indeterminate")
      )
    }
    i.d(
      t,
      {},
      {
        Do: function ({ detectedItems: e, syncState: t }) {
          let i = (0, a.cN)({ detectedItems: e, providerIds: t.providerIds })
          if (null == i) return null
          let s = (0, a.w_)(i),
            n = (0, a.Li)({ model: i, selection: t.selection })
          return s.every((e) => !0 === t.selection[e.key]) && n.length === s.reduce((e, t) => e + t.items.length, 0)
            ? "all"
            : o({
                preferences: null,
                syncState: t,
                itemTypes: r({ syncState: t, detectedItems: e, histories: void 0 }),
              })
        },
        Lj: function ({ preferences: e, syncState: t, itemType: i, itemTypes: s }) {
          return "all" === e || (null == e || "original" === e[i] ? s.includes(i) && l(t, i) : (e[i] ?? !1))
        },
        Ww: o,
        lV: n,
        oN: r,
      },
    )
  },
  rxTW(e, t, i) {
    var s = i("niyd"),
      a = i("V6y6"),
      n = i("Qj3r"),
      o = i("wBBm"),
      r = i("fo2r"),
      l = i("OWtl"),
      d = i("ndjw"),
      c = i("kfGJ"),
      u = i("ZgQ4"),
      p = i("RIh2"),
      g = i("obo5"),
      h = i("N34f")
    let f = [],
      m = []
    function y(e) {
      return null != e.cwd && "" !== e.cwd
    }
    function b(e) {
      return null == e.cwd || "" === e.cwd
    }
    i.d(
      t,
      {},
      {
        e: function (e) {
          let t,
            i,
            w,
            v,
            M,
            k,
            _,
            S,
            C,
            P,
            A,
            D,
            T,
            R,
            I,
            z,
            x,
            O,
            G,
            E = (0, s.c)(78),
            {
              cacheDiscovery: U,
              detectedItems: H,
              enabled: F,
              hostId: q,
              providers: L,
              refetchOnWindowFocus: K,
              retry: j,
              sessionLimits: B,
              source: W,
              workspaceRoots: N,
            } = e,
            V = void 0 !== U && U,
            Y = void 0 === q ? c.fI : q,
            Q = void 0 === W ? "settings" : W,
            $ = (0, r.gh)(l.u),
            J = (0, r.Ul)(h.I),
            Z = (0, a.jE)()
          E[0] !== Y ? ((t = { hostId: Y }), (E[0] = Y), (E[1] = t)) : (t = E[1])
          let X = F && !J
          E[2] !== X ? ((i = { enabled: X }), (E[2] = X), (E[3] = i)) : (i = E[3])
          let { data: ee } = (0, r._U)(d.FM, t, i),
            et = ee?.roots
          if (E[4] !== V || E[5] !== Y || E[6] !== L || E[7] !== B || E[8] !== N) {
            let e = (0, p.EA)({ hostId: Y, providers: L, sessionLimits: B, workspaceRoots: N })
            ;((v = n.I),
              (w = V ? [...e, "cached"] : e),
              (E[4] = V),
              (E[5] = Y),
              (E[6] = L),
              (E[7] = B),
              (E[8] = N),
              (E[9] = w),
              (E[10] = v))
          } else ((w = E[9]), (v = E[10]))
          let ei = !!V || "always",
            es = !J && F && null == H,
            ea = !0 === K ? "always" : K
          ;(E[11] !== j ? ((M = null == j ? {} : { retry: j }), (E[11] = j), (E[12] = M)) : (M = E[12]),
            E[13] !== V || E[14] !== Y || E[15] !== J || E[16] !== L || E[17] !== B || E[18] !== N
              ? ((k = async () =>
                  J
                    ? { items: [], unsupportedProjects: [] }
                    : (0, p.Sq)({
                        cache: V,
                        hostId: Y,
                        includeHome: !0,
                        providers: L,
                        sessionLimits: B,
                        workspaceRoots: N,
                      })),
                (E[13] = V),
                (E[14] = Y),
                (E[15] = J),
                (E[16] = L),
                (E[17] = B),
                (E[18] = N),
                (E[19] = k))
              : (k = E[19]),
            E[20] !== es || E[21] !== ea || E[22] !== M || E[23] !== k || E[24] !== w || E[25] !== ei
              ? ((_ = {
                  queryKey: w,
                  staleTime: 6e4,
                  refetchOnMount: ei,
                  enabled: es,
                  refetchOnWindowFocus: ea,
                  ...M,
                  queryFn: k,
                }),
                (E[20] = es),
                (E[21] = ea),
                (E[22] = M),
                (E[23] = k),
                (E[24] = w),
                (E[25] = ei),
                (E[26] = _))
              : (_ = E[26]))
          let { data: en, isError: eo, isFetching: er, refetch: el } = v(_),
            ed = J ? f : (H ?? en?.items ?? f)
          E[27] !== ed || E[28] !== L
            ? ((S = ed.every((e) => L.includes(e.providerId)) ? ed : ed.filter((e) => L.includes(e.providerId))),
              (E[27] = ed),
              (E[28] = L),
              (E[29] = S))
            : (S = E[29])
          let ec = S,
            eu = !J && null == H,
            ep = eu ? (en?.unsupportedProjects ?? m) : m
          E[30] !== ec ? ((C = ec.filter(b)), (E[30] = ec), (E[31] = C)) : (C = E[31])
          let eg = C
          E[32] !== ec ? ((P = ec.filter(y)), (E[32] = ec), (E[33] = P)) : (P = E[33])
          let eh = P
          E[34] !== eg || E[35] !== eh
            ? ((A = (0, u.pH)({ homeItems: eg, projectItems: eh })), (E[34] = eg), (E[35] = eh), (E[36] = A))
            : (A = E[36])
          let ef = A
          E[37] !== et || E[38] !== ef
            ? ((D = null == ef ? [] : (0, u.w_)(ef, et)), (E[37] = et), (E[38] = ef), (E[39] = D))
            : (D = E[39])
          let em = D
          E[40] !== ef
            ? ((T = (e) => (null == ef ? [] : (0, u.Li)({ model: ef, selection: e }))), (E[40] = ef), (E[41] = T))
            : (T = E[41])
          let ey = T
          E[42] !== Y || E[43] !== L || E[44] !== $ || E[45] !== B || E[46] !== Q
            ? ((R = {
                mutationFn: (e) => {
                  let { importAttemptId: t, items: i } = e
                  return (0, p.gu)($, {
                    hostId: Y,
                    importAttemptId: t,
                    items: i.filter((e) => L.includes(e.providerId)),
                    sessionLimits: B,
                    source: Q,
                  })
                },
              }),
              (E[42] = Y),
              (E[43] = L),
              (E[44] = $),
              (E[45] = B),
              (E[46] = Q),
              (E[47] = R))
            : (R = E[47])
          let eb = (0, o.n)(R),
            ew = !J && F && null == H && er,
            ev = null != ef || ep.length > 0,
            eM = null != ef
          ;(E[48] !== ey || E[49] !== eb
            ? ((I = (e, t) => eb.mutateAsync({ importAttemptId: t, items: ey(e) })),
              (E[48] = ey),
              (E[49] = eb),
              (E[50] = I))
            : (I = E[50]),
            E[51] !== eb
              ? ((z = (e, t) => eb.mutateAsync({ importAttemptId: t, items: e })), (E[51] = eb), (E[52] = z))
              : (z = E[52]))
          let ek = ew && null == ef,
            e_ = eu && eo && null == ef,
            eS = eu && eo
          return (
            E[53] !== J || E[54] !== el
              ? ((x = async () => {
                  if (J) return f
                  let e = await el()
                  return e.data?.items ?? f
                }),
                (E[53] = J),
                (E[54] = el),
                (E[55] = x))
              : (x = E[55]),
            E[56] !== J || E[57] !== H || E[58] !== Z || E[59] !== el
              ? ((O = async () => {
                  if (J) return f
                  if (null != H) return H
                  ;(0, g.c)(Z)
                  let e = await el()
                  return e.data?.items ?? f
                }),
                (E[56] = J),
                (E[57] = H),
                (E[58] = Z),
                (E[59] = el),
                (E[60] = O))
              : (O = E[60]),
            E[61] !== em ||
            E[62] !== ec ||
            E[63] !== ew ||
            E[64] !== et ||
            E[65] !== ey ||
            E[66] !== eb.isPending ||
            E[67] !== ev ||
            E[68] !== eM ||
            E[69] !== I ||
            E[70] !== z ||
            E[71] !== ek ||
            E[72] !== e_ ||
            E[73] !== eS ||
            E[74] !== x ||
            E[75] !== O ||
            E[76] !== ep
              ? ((G = {
                  choices: em,
                  detectedItems: ec,
                  existingProjectRoots: et,
                  unsupportedProjects: ep,
                  getSelectedItems: ey,
                  hasDetectedItems: ev,
                  hasImportableItems: eM,
                  importSelected: I,
                  importItems: z,
                  isDetecting: ek,
                  isDetectionFetching: ew,
                  isDetectionError: e_,
                  hasDetectionRefreshError: eS,
                  isImporting: eb.isPending,
                  refetchDetectedItems: x,
                  refreshDetectedItemsAfterImport: O,
                }),
                (E[61] = em),
                (E[62] = ec),
                (E[63] = ew),
                (E[64] = et),
                (E[65] = ey),
                (E[66] = eb.isPending),
                (E[67] = ev),
                (E[68] = eM),
                (E[69] = I),
                (E[70] = z),
                (E[71] = ek),
                (E[72] = e_),
                (E[73] = eS),
                (E[74] = x),
                (E[75] = O),
                (E[76] = ep),
                (E[77] = G))
              : (G = E[77]),
            G
          )
        },
      },
    )
  },
  uSFS(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("SPnB"),
      o = i("OAko"),
      r = i("smwl"),
      l = i("WXto"),
      d = i("NLdj"),
      c = i("OWtl"),
      u = i("OMIV"),
      p = i("O666"),
      g = i("UR81")
    let h = (0, a.YK)({
        manageHelp: {
          id: "settings.usage.credit.balance.autoReloadLabel.help",
          defaultMessage: "Automatically buy more credits when your balance drops below the minimum you set",
        },
        manage: { id: "settings.usage.credit.balance.autoReloadLabel", defaultMessage: "Automatic reload" },
        disable: { id: "settings.usage.credit.balance.automaticReload", defaultMessage: "Automatic reload" },
      }),
      f = { section: "usage", id: "usage-automatic-reload" },
      m = { ...f, title: h.manage, description: h.manageHelp },
      y = { ...f, title: h.disable },
      b = "702739930",
      w = (0, s.vU)(c.u, (e) => (0, r.Vc)(e)),
      v = (0, s.vU)(c.u, (e) => (0, r.bB)({ ...e, authMethod: "chatgpt" })),
      M = (0, s.un)(c.u, ({ get: e }) => {
        let { authMethod: t, authLoading: i, userId: s, authenticatedAccountId: a } = e(n.PO)
        if ("chatgpt" !== t || i || null == s || null == a) return null
        let r = (0, o.F7)(e(o.LI).data)
        if (r?.id !== a) return null
        let d = r.plan_type
        if ((0, g.Hw)(d)) return null
        let c = "personal" === r.structure,
          p = e(u.RS),
          { hasPlanCreditAccess: h } = (0, l.MQ)({ authMethod: t, plan: d, statsigClient: p ? null : e(u.M9) }),
          f = (0, l.E2)({ identityReady: !0, isStatsigLoading: p, isCurrentPersonalAccount: c, hasPlanCreditAccess: h })
            ? e(l.fQ, { accountId: a, userId: s }, { enabled: !1 }).data
            : null
        return {
          accountId: a,
          userId: s,
          canManageCreditSettings: h || f?.metadata?.enrollment_step === "enrolled",
          isCurrentPersonalAccount: c,
        }
      }),
      k = (0, s.un)(c.u, ({ get: e }) => {
        let t = e(M)
        if (null == t) return null
        let { accountId: i, userId: s, canManageCreditSettings: a, isCurrentPersonalAccount: n } = t
        if (!a) {
          if (!n) return null
          let { data: t } = e(v, { accountId: i, userId: s, includePaymentMethod: !1 }, { enabled: !1 })
          return t?.isEnabled ? y : null
        }
        let { data: o } = e(w, i, { enabled: !1 }),
          r = (o?.payment_methods.length ?? 0) > 0,
          l =
            _({ canManageCreditSettings: a, hasPaymentMethodsInventory: null != o, hasSavedPaymentMethod: r }) &&
            e(p.H$, { layer: b, parameter: "enabled", disableExposureLog: !0 }),
          d = { canManageCreditSettings: a, canAddFirstPaymentMethod: l, hasSavedPaymentMethod: r },
          c = S(d) ? e(v, { accountId: i, userId: s, includePaymentMethod: !0 }, { enabled: !1 }).data : void 0
        return null != c && C(d, c) ? m : null
      })
    function _({ canManageCreditSettings: e, hasPaymentMethodsInventory: t, hasSavedPaymentMethod: i }) {
      return !1
    }
    function S({ canManageCreditSettings: e, canAddFirstPaymentMethod: t, hasSavedPaymentMethod: i }) {
      return e && !0
    }
    function C({ canManageCreditSettings: e, canAddFirstPaymentMethod: t, hasSavedPaymentMethod: i }, s) {
      return e && (i || t || (s?.isEnabled === !0 && (0, d.Zu)(s.autoReloadCreditDiscountPolicy)))
    }
    i.d(t, {}, { Cn: M, Ql: m, _K: C, bF: S, lb: k, pZ: y, pl: b, wO: _ })
  },
  p1QF(e, t, i) {
    var s = i("zoXj"),
      a = i("fo2r"),
      n = i("H5Qk"),
      o = i("SPnB"),
      r = i("g2p6"),
      l = i("OAko"),
      d = i("eFxf"),
      c = i("gPv1"),
      u = i("OWtl"),
      p = i("OMIV"),
      g = i("O666"),
      h = i("rvFo"),
      f = i("kK7d"),
      m = i("eShZ"),
      y = i("smwl"),
      b = i("WXto")
    let w = (0, n.YK)({
        title: {
          id: "settings.usage.credit.chatpass.title",
          defaultMessage: "Allow other apps to use credits after reaching your usage limit",
        },
        description: {
          id: "settings.usage.credit.chatpass.description",
          defaultMessage: "Applies to apps you\u2019ve allowed to use your ChatGPT plan.",
        },
      }),
      v = { section: "usage", id: "usage-chatpass-credit-preference", title: w.title, description: w.description },
      M = (0, a.vU)(u.u, S),
      k = (0, a.vU)(u.u, (e) => (0, y.bB)({ ...e, authMethod: "chatgpt" })),
      _ = (0, a.un)(u.u, ({ get: e }) => {
        let t = e(o.PO)
        if (t.authLoading || null == t.authenticatedAccountId || null == t.userId || !e(o.MS)) return !1
        let i = { accountId: t.authenticatedAccountId, userId: t.userId }
        {
          let s = (0, l.F7)(e(l.LI).data)
          if (s?.id !== i.accountId) return !1
          let a = s.plan_type ?? t.plan,
            n = (0, b.M7)(a) && !e(p.RS) && !0 === e(g.H$, { layer: d.ZL, parameter: d.ZK, disableExposureLog: !0 }),
            o = e(c.Ix).data?.credits?.balance != null,
            r = e(b.fQ, i, { enabled: !1 }).data
          if (
            !(0, b.jJ)({
              authMethod: t.authMethod,
              plan: a,
              isPersonalAccount: !0,
              isFreeOrGoCreditPurchaseEnabled: n,
              hasCreditBalance: o,
              hasStudentCreditAccess: r?.metadata?.enrollment_step === "enrolled",
            }).canViewCreditSettings &&
            e(k, i).data?.isEnabled !== !0
          )
            return !1
        }
        let s = e(M, i).data
        return null != s && s.items.length > 0 && null != e(r.s6).data
      })
    function S({ accountId: e, userId: t }) {
      return (0, s.j)({
        queryKey: ["usage-settings", "chatpass-apps", e, t],
        queryFn: async ({ signal: e }) => {
          try {
            return await f.CodexRequest.safeGet("/wham/usage/chatpass/apps", { signal: e })
          } catch (e) {
            if (e instanceof m.FetchError && (401 === e.status || 403 === e.status || 404 === e.status)) return null
            throw e
          }
        },
        staleTime: h.D.ONE_MINUTE,
        retry: !1,
      })
    }
    i.d(t, {}, { Bd: S, RX: _, qF: v })
  },
  RRNp(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("SPnB"),
      o = i("OAko"),
      r = i("OWtl"),
      l = i("UR81")
    let d = (0, a.YK)({
        assistant: {
          id: "settings.usage.resets.agentEnabled.label",
          defaultMessage: "Allow your assistant to use resets",
        },
        resets: { id: "settings.usage.resets.title", defaultMessage: "Usage limit resets" },
      }),
      c = {
        section: "usage",
        id: "usage-assistant-reset",
        title: d.assistant,
        description: (0, a.zR)({
          id: "settings.usage.resets.agentEnabled.description",
          defaultMessage:
            "Allow your assistant to use a reset only when you explicitly request it during a conversation and your current limit has 10% or less remaining. Resets are never used automatically.",
        }),
      },
      u = { section: "usage", id: "usage-limit-resets", title: d.resets },
      p = (0, s.un)(r.u, ({ get: e }) => {
        let t = e(n.PO)
        if (t.authLoading || null == t.authenticatedAccountId) return []
        let i = (0, o.F7)(e(o.LI).data)
        if (i?.id !== t.authenticatedAccountId && t.accountId !== t.authenticatedAccountId) return []
        let s = i?.id === t.authenticatedAccountId ? i.plan_type : t.plan
        return null == s || (0, l.uz)(s) ? [] : [u, c]
      })
    i.d(t, {}, { b: p, dR: c, oU: u })
  },
  NLdj(e, t, i) {
    var s = i("VSiS"),
      a = i("z1BV")
    function n({ serverState: e, discountExperience: t, maximumQuantity: i = a.X6 }) {
      if ("legacy" === t.kind) return (0, a.OD)(e)
      let s = (0, a.sA)(e.rechargeThreshold ?? "") || String(125),
        o = (0, a.sA)(e.rechargeTarget ?? "")
      if (o.length > 0) return o
      if ("active" === t.kind) return (0, a.OD)(e)
      let r = Number.parseInt(s, 10),
        l = t.tiers
          .filter((e) => e.minimum_quantity > 1 && (!Number.isFinite(r) || r + e.minimum_quantity <= i))
          .reduce((e, t) => (null == e ? t.minimum_quantity : Math.min(e, t.minimum_quantity)), null)
      return null != l && Number.isFinite(r) ? String(r + l) : (0, a.OD)(e)
    }
    function o({ discountOffer: e, isEnablingAutoReload: t, payload: i }) {
      return t && e?.auto_reload != null ? { ...i, enroll_in_auto_reload_discount: !0 } : i
    }
    i.d(
      t,
      { Ij: () => n, KM: () => o, ZT: () => s.ZT, Zu: () => s.Zu, _3: () => s._3 },
      {
        vI: function ({ autoTopUpSettings: e, hasPaymentMethod: t, isManageAutoReload: i }) {
          return !t && (!i || null != e) && !(e?.isEnabled === !0 && (0, s.Zu)(e.autoReloadCreditDiscountPolicy))
        },
      },
    )
  },
  NYUO(e, t, i) {
    var s = i("fo2r"),
      a = i("B81s"),
      n = i("xS4d"),
      o = i("uodG"),
      r = i("OWtl"),
      l = i("OMIV"),
      d = i("jBHQ")
    let c = (0, s.i1)(r.u, ({ hostId: e, consumer: t }, { get: i }) => {
        let s = "panel" === t ? l.JW : d.P
        if (
          !i(s, "2296472986") ||
          !(0, o.Z)({ remoteControlConnectionsState: i(n.h9), slingshotEnabled: i(s, "1042620455") })
        )
          return !1
        let r = "search" === t ? i(a.b9, { hostId: e }, { enabled: !1 }) : i(a.b9, { hostId: e })
        return ("panel" === t || r.isSuccess) && r.data?.requirements?.computerUse?.allowLockedComputerUse !== !1
      }),
      u = (0, s.i1)(r.u, (e, { get: t }) => t(c, { hostId: e, consumer: "panel" })),
      p = (0, s.i1)(r.u, (e, { get: t }) => t(c, { hostId: e, consumer: "search" }))
    i.d(t, {}, { I: u, i: p })
  },
  hGYH(e, t, i) {
    var s = i("H5Qk"),
      a = i("ZpGR")
    function n() {
      let e = [(0, s.zR)({ id: "settings.appearance.learningMode.label", defaultMessage: "Learning mode" })]
      return {
        speakReplies: {
          section: "accessibility",
          keywords: e,
          id: "appearance-learning-mode-speak-replies",
          title: (0, s.zR)({
            id: "settings.appearance.learningMode.speakReplies.label",
            defaultMessage: "Read replies aloud",
          }),
          description: (0, s.zR)({
            id: "settings.appearance.learningMode.speakReplies.description",
            defaultMessage: "Show playback controls and read replies after you type and send a message",
          }),
        },
        explainSelection: {
          section: "accessibility",
          keywords: e,
          id: "accessibility-explain-selection",
          title: (0, s.zR)({
            id: "settings.accessibility.explainSelection.label",
            defaultMessage: "Explain selected text",
          }),
          description: (0, s.zR)({
            id: "settings.accessibility.explainSelection.description",
            defaultMessage: "Select text in a reply to get an explanation or definition",
          }),
        },
        readingFocus: {
          section: "accessibility",
          keywords: [
            ...e,
            (0, s.zR)({ id: "settings.appearance.learningMode.readingGuide.label", defaultMessage: "Reading guide" }),
            (0, s.zR)({ id: "settings.accessibility.lineFocus.label", defaultMessage: "Line focus" }),
          ],
          id: "appearance-learning-mode-reading-guide",
          title: (0, s.zR)({ id: "settings.accessibility.readingFocus.label", defaultMessage: "Reading focus" }),
          description: (0, s.zR)({
            id: "settings.accessibility.readingFocus.description",
            defaultMessage:
              "Focus on one part of the conversation at a time. Short passages include up to two sentences. Long paragraphs are split into smaller parts.",
          }),
          options: o().map(({ label: e }) => e),
        },
        plainLanguageReplies: {
          section: "accessibility",
          keywords: e,
          id: "appearance-learning-mode-plain-language-replies",
          title: (0, s.zR)({
            id: "settings.appearance.learningMode.plainLanguage.label",
            defaultMessage: "Plain-language replies",
          }),
          description: (0, s.zR)({
            id: "settings.appearance.learningMode.plainLanguage.description",
            defaultMessage: "Use simpler wording, shorter paragraphs, and brief definitions in new replies",
          }),
        },
      }
    }
    function o() {
      return [
        { value: "off", label: (0, s.zR)({ id: "settings.accessibility.readingFocus.off", defaultMessage: "Off" }) },
        {
          value: "sentence",
          label: (0, s.zR)({ id: "settings.accessibility.readingFocus.sentence", defaultMessage: "Sentence" }),
        },
        {
          value: "short",
          label: (0, s.zR)({ id: "settings.accessibility.readingFocus.short", defaultMessage: "Short passage" }),
        },
        {
          value: "paragraph",
          label: (0, s.zR)({ id: "settings.accessibility.readingFocus.paragraph", defaultMessage: "Paragraph" }),
        },
      ]
    }
    i.d(
      t,
      {},
      {
        Ac: n,
        fq: function (e) {
          let t = n()
          return e(a.HJ).map((e) => t[e])
        },
        ve: o,
      },
    )
  },
  pCJ7(e, t, i) {
    i.d(
      t,
      {},
      {
        o: function () {
          return "0.177.0-alpha.2.1"
        },
      },
    )
  },
  bMLJ(e, t, i) {
    var s = i("H5Qk"),
      a = i("jE6S")
    let n = Object.entries(
        (0, s.YK)({
          internal_medicine: {
            id: "onboarding.health_department.internal_medicine",
            defaultMessage: "Internal Medicine",
          },
          family_medicine_primary_care: {
            id: "onboarding.health_department.family_medicine_primary_care",
            defaultMessage: "Family Medicine / Primary Care",
          },
          emergency_medicine: {
            id: "onboarding.health_department.emergency_medicine",
            defaultMessage: "Emergency Medicine",
          },
          pediatrics: { id: "onboarding.health_department.pediatrics", defaultMessage: "Pediatrics" },
          obstetrics_gynecology: {
            id: "onboarding.health_department.obstetrics_gynecology",
            defaultMessage: "Obstetrics & Gynecology",
          },
          general_surgery: { id: "onboarding.health_department.general_surgery", defaultMessage: "General Surgery" },
          orthopedic_surgery: {
            id: "onboarding.health_department.orthopedic_surgery",
            defaultMessage: "Orthopedic Surgery",
          },
          cardiology: { id: "onboarding.health_department.cardiology", defaultMessage: "Cardiology" },
          neurology: { id: "onboarding.health_department.neurology", defaultMessage: "Neurology" },
          psychiatry_behavioral_health: {
            id: "onboarding.health_department.psychiatry_behavioral_health",
            defaultMessage: "Psychiatry / Behavioral Health",
          },
          oncology_hematology: {
            id: "onboarding.health_department.oncology_hematology",
            defaultMessage: "Oncology / Hematology",
          },
          anesthesiology: { id: "onboarding.health_department.anesthesiology", defaultMessage: "Anesthesiology" },
          radiology_imaging: {
            id: "onboarding.health_department.radiology_imaging",
            defaultMessage: "Radiology / Imaging",
          },
          pathology_laboratory_medicine: {
            id: "onboarding.health_department.pathology_laboratory_medicine",
            defaultMessage: "Pathology / Laboratory Medicine",
          },
          critical_care: { id: "onboarding.health_department.critical_care", defaultMessage: "Critical Care" },
          emergency_department: {
            id: "onboarding.health_department.emergency_department",
            defaultMessage: "Emergency Department",
          },
          intensive_care_unit: {
            id: "onboarding.health_department.intensive_care_unit",
            defaultMessage: "Intensive Care Unit",
          },
          medical_surgical_unit: {
            id: "onboarding.health_department.medical_surgical_unit",
            defaultMessage: "Medical/Surgical Unit",
          },
          telemetry_step_down: {
            id: "onboarding.health_department.telemetry_step_down",
            defaultMessage: "Telemetry / Step-Down Unit",
          },
          operating_room: { id: "onboarding.health_department.operating_room", defaultMessage: "Operating Room" },
          post_anesthesia_care_unit: {
            id: "onboarding.health_department.post_anesthesia_care_unit",
            defaultMessage: "Post-Anesthesia Care Unit",
          },
          labor_delivery: { id: "onboarding.health_department.labor_delivery", defaultMessage: "Labor & Delivery" },
          neonatal_icu: { id: "onboarding.health_department.neonatal_icu", defaultMessage: "Neonatal ICU" },
          pediatric_unit: { id: "onboarding.health_department.pediatric_unit", defaultMessage: "Pediatric Unit" },
          oncology_unit: { id: "onboarding.health_department.oncology_unit", defaultMessage: "Oncology Unit" },
          psychiatric_unit: { id: "onboarding.health_department.psychiatric_unit", defaultMessage: "Psychiatric Unit" },
          ambulatory_outpatient_clinic: {
            id: "onboarding.health_department.ambulatory_outpatient_clinic",
            defaultMessage: "Ambulatory / Outpatient Clinic",
          },
          rehabilitation_unit: {
            id: "onboarding.health_department.rehabilitation_unit",
            defaultMessage: "Rehabilitation Unit",
          },
          primary_care_clinic: {
            id: "onboarding.health_department.primary_care_clinic",
            defaultMessage: "Primary Care Clinic",
          },
          hospitalist_service: {
            id: "onboarding.health_department.hospitalist_service",
            defaultMessage: "Internal Medicine / Hospitalist Service",
          },
          dermatology: { id: "onboarding.health_department.dermatology", defaultMessage: "Dermatology" },
          inpatient_pharmacy: {
            id: "onboarding.health_department.inpatient_pharmacy",
            defaultMessage: "Inpatient Pharmacy",
          },
          outpatient_pharmacy: {
            id: "onboarding.health_department.outpatient_pharmacy",
            defaultMessage: "Outpatient Pharmacy",
          },
          clinical_pharmacy: {
            id: "onboarding.health_department.clinical_pharmacy",
            defaultMessage: "Clinical Pharmacy",
          },
          emergency_department_pharmacy: {
            id: "onboarding.health_department.emergency_department_pharmacy",
            defaultMessage: "Emergency Department Pharmacy",
          },
          oncology_pharmacy: {
            id: "onboarding.health_department.oncology_pharmacy",
            defaultMessage: "Oncology Pharmacy",
          },
          pediatric_pharmacy: {
            id: "onboarding.health_department.pediatric_pharmacy",
            defaultMessage: "Pediatric Pharmacy",
          },
          critical_care_pharmacy: {
            id: "onboarding.health_department.critical_care_pharmacy",
            defaultMessage: "Critical Care Pharmacy",
          },
          pharmacy_informatics: {
            id: "onboarding.health_department.pharmacy_informatics",
            defaultMessage: "Pharmacy Informatics / Medication Safety",
          },
          research_pharmacy: {
            id: "onboarding.health_department.research_pharmacy",
            defaultMessage: "Research Pharmacy",
          },
          compounding_pharmacy: {
            id: "onboarding.health_department.compounding_pharmacy",
            defaultMessage: "Compounding Pharmacy",
          },
          laboratory_pathology: {
            id: "onboarding.health_department.laboratory_pathology",
            defaultMessage: "Laboratory / Pathology",
          },
          physical_therapy_rehabilitation: {
            id: "onboarding.health_department.physical_therapy_rehabilitation",
            defaultMessage: "Physical Therapy / Rehabilitation",
          },
          occupational_therapy: {
            id: "onboarding.health_department.occupational_therapy",
            defaultMessage: "Occupational Therapy",
          },
          speech_therapy: { id: "onboarding.health_department.speech_therapy", defaultMessage: "Speech Therapy" },
          respiratory_therapy: {
            id: "onboarding.health_department.respiratory_therapy",
            defaultMessage: "Respiratory Therapy",
          },
          nutrition_services: {
            id: "onboarding.health_department.nutrition_services",
            defaultMessage: "Dietary / Nutrition Services",
          },
          social_services_case_management: {
            id: "onboarding.health_department.social_services_case_management",
            defaultMessage: "Social Services / Case Management",
          },
          phlebotomy_unit: { id: "onboarding.health_department.phlebotomy_unit", defaultMessage: "Phlebotomy Unit" },
          cardiac_cath_endoscopy: {
            id: "onboarding.health_department.cardiac_cath_endoscopy",
            defaultMessage: "Cardiac Cath Lab / Endoscopy",
          },
          clinical_engineering: {
            id: "onboarding.health_department.clinical_engineering",
            defaultMessage: "Clinical Engineering",
          },
          executive_leadership: {
            id: "onboarding.health_department.executive_leadership",
            defaultMessage: "Executive Leadership / Administration",
          },
          operations_management: {
            id: "onboarding.health_department.operations_management",
            defaultMessage: "Operations Management",
          },
          finance_billing: { id: "onboarding.health_department.finance_billing", defaultMessage: "Finance / Billing" },
          human_resources: { id: "onboarding.health_department.human_resources", defaultMessage: "Human Resources" },
          quality_patient_safety: {
            id: "onboarding.health_department.quality_patient_safety",
            defaultMessage: "Quality Improvement / Patient Safety",
          },
          compliance_regulatory: {
            id: "onboarding.health_department.compliance_regulatory",
            defaultMessage: "Compliance / Regulatory Affairs",
          },
          health_information_management: {
            id: "onboarding.health_department.health_information_management",
            defaultMessage: "Health Information Management",
          },
          it_department: { id: "onboarding.health_department.it_department", defaultMessage: "IT Department" },
          facilities_support_services: {
            id: "onboarding.health_department.facilities_support_services",
            defaultMessage: "Facilities / Support Services",
          },
          supply_chain_procurement: {
            id: "onboarding.health_department.supply_chain_procurement",
            defaultMessage: "Supply Chain / Procurement",
          },
          patient_experience: {
            id: "onboarding.health_department.patient_experience",
            defaultMessage: "Patient Experience / Guest Services",
          },
          clinical_informatics: {
            id: "onboarding.health_department.clinical_informatics",
            defaultMessage: "Clinical Informatics",
          },
          data_analytics: {
            id: "onboarding.health_department.data_analytics",
            defaultMessage: "Data Analytics / Business Intelligence",
          },
          telehealth: { id: "onboarding.health_department.telehealth", defaultMessage: "Telehealth / Telemedicine" },
          cybersecurity: {
            id: "onboarding.health_department.cybersecurity",
            defaultMessage: "Cybersecurity / IT Security",
          },
          ehr_support: { id: "onboarding.health_department.ehr_support", defaultMessage: "EHR Support" },
          integration_team: {
            id: "onboarding.health_department.integration_team",
            defaultMessage: "Interface & Integration Team",
          },
          all_clinical_departments_support: {
            id: "onboarding.health_department.all_clinical_departments_support",
            defaultMessage: "All Clinical Departments Support",
          },
          clinical_research: {
            id: "onboarding.health_department.clinical_research",
            defaultMessage: "Clinical Research",
          },
          translational_research: {
            id: "onboarding.health_department.translational_research",
            defaultMessage: "Translational Research / Lab Research",
          },
          epidemiology_public_health: {
            id: "onboarding.health_department.epidemiology_public_health",
            defaultMessage: "Epidemiology / Public Health",
          },
          academic_department: {
            id: "onboarding.health_department.academic_department",
            defaultMessage: "Academic Department",
          },
          data_science_bioinformatics: {
            id: "onboarding.health_department.data_science_bioinformatics",
            defaultMessage: "Data Science / Bioinformatics",
          },
          pharmaceutical_research: {
            id: "onboarding.health_department.pharmaceutical_research",
            defaultMessage: "Pharmaceutical Research",
          },
          quality_outcomes_research: {
            id: "onboarding.health_department.quality_outcomes_research",
            defaultMessage: "Quality & Outcomes Research",
          },
          medical_education: {
            id: "onboarding.health_department.medical_education",
            defaultMessage: "Medical Education",
          },
          research_institute: {
            id: "onboarding.health_department.research_institute",
            defaultMessage: "Institute or Research Center",
          },
          subspecialty_fellowship: {
            id: "onboarding.health_department.subspecialty_fellowship",
            defaultMessage: "Subspecialty Fellowship",
          },
          allergy_immunology: {
            id: "onboarding.health_department.allergy_immunology",
            defaultMessage: "Allergy & Immunology",
          },
          endocrinology: { id: "onboarding.health_department.endocrinology", defaultMessage: "Endocrinology" },
          geriatric_medicine: {
            id: "onboarding.health_department.geriatric_medicine",
            defaultMessage: "Geriatric Medicine",
          },
          gastroenterology: { id: "onboarding.health_department.gastroenterology", defaultMessage: "Gastroenterology" },
          hematology: { id: "onboarding.health_department.hematology", defaultMessage: "Hematology" },
          infectious_disease: {
            id: "onboarding.health_department.infectious_disease",
            defaultMessage: "Infectious Disease",
          },
          interventional_radiology: {
            id: "onboarding.health_department.interventional_radiology",
            defaultMessage: "Interventional Radiology",
          },
          oral_maxillofacial_surgery: {
            id: "onboarding.health_department.oral_maxillofacial_surgery",
            defaultMessage: "Oral & Maxillofacial Surgery",
          },
          medical_genetics_genomics: {
            id: "onboarding.health_department.medical_genetics_genomics",
            defaultMessage: "Medical Genetics & Genomics",
          },
          nuclear_medicine: { id: "onboarding.health_department.nuclear_medicine", defaultMessage: "Nuclear Medicine" },
          nephrology: { id: "onboarding.health_department.nephrology", defaultMessage: "Nephrology" },
          neurosurgery: { id: "onboarding.health_department.neurosurgery", defaultMessage: "Neurosurgery" },
          occupational_environmental_medicine: {
            id: "onboarding.health_department.occupational_environmental_medicine",
            defaultMessage: "Occupational & Environmental Medicine",
          },
          osteopathic_neuromusculoskeletal_medicine: {
            id: "onboarding.health_department.osteopathic_neuromusculoskeletal_medicine",
            defaultMessage: "Osteopathic Neuromusculoskeletal Medicine",
          },
          ophthalmology: { id: "onboarding.health_department.ophthalmology", defaultMessage: "Ophthalmology" },
          otolaryngology: { id: "onboarding.health_department.otolaryngology", defaultMessage: "Otolaryngology (ENT)" },
          physical_medicine_rehabilitation: {
            id: "onboarding.health_department.physical_medicine_rehabilitation",
            defaultMessage: "Physical Medicine & Rehabilitation",
          },
          plastic_surgery: { id: "onboarding.health_department.plastic_surgery", defaultMessage: "Plastic Surgery" },
          pulmonology: { id: "onboarding.health_department.pulmonology", defaultMessage: "Pulmonology" },
          preventive_medicine: {
            id: "onboarding.health_department.preventive_medicine",
            defaultMessage: "Preventive Medicine",
          },
          rheumatology: { id: "onboarding.health_department.rheumatology", defaultMessage: "Rheumatology" },
          radiation_oncology: {
            id: "onboarding.health_department.radiation_oncology",
            defaultMessage: "Radiation Oncology",
          },
          thoracic_surgery: { id: "onboarding.health_department.thoracic_surgery", defaultMessage: "Thoracic Surgery" },
          urology: { id: "onboarding.health_department.urology", defaultMessage: "Urology" },
          vascular_surgery: { id: "onboarding.health_department.vascular_surgery", defaultMessage: "Vascular Surgery" },
          bedside_rn: {
            id: "onboarding.health_department.bedside_rn",
            defaultMessage: "Bedside RN (Med-Surg/ED/Peri-op)",
          },
          icu_rn: { id: "onboarding.health_department.icu_rn", defaultMessage: "ICU RN" },
          outpatient_clinic_rn: {
            id: "onboarding.health_department.outpatient_clinic_rn",
            defaultMessage: "Outpatient / Clinic RN",
          },
          nurse_manager_charge_nurse: {
            id: "onboarding.health_department.nurse_manager_charge_nurse",
            defaultMessage: "Nurse Manager / Charge Nurse",
          },
          clinical_nurse_specialist: {
            id: "onboarding.health_department.clinical_nurse_specialist",
            defaultMessage: "Clinical Nurse Specialist (CNS / APN)",
          },
          case_management_care_coordination: {
            id: "onboarding.health_department.case_management_care_coordination",
            defaultMessage: "Case Management / Care Coordination",
          },
          physical_therapist: {
            id: "onboarding.health_department.physical_therapist",
            defaultMessage: "Physical Therapist (PT)",
          },
          occupational_therapist: {
            id: "onboarding.health_department.occupational_therapist",
            defaultMessage: "Occupational Therapist (OT)",
          },
          speech_language_pathologist: {
            id: "onboarding.health_department.speech_language_pathologist",
            defaultMessage: "Speech-Language Pathologist (SLP)",
          },
          respiratory_therapist_role: {
            id: "onboarding.health_department.respiratory_therapist_role",
            defaultMessage: "Respiratory Therapist",
          },
          pharmacist_role: { id: "onboarding.health_department.pharmacist_role", defaultMessage: "Pharmacist" },
          psychologist: { id: "onboarding.health_department.psychologist", defaultMessage: "Psychologist" },
          dietitian: { id: "onboarding.health_department.dietitian", defaultMessage: "Dietitian" },
          social_worker: { id: "onboarding.health_department.social_worker", defaultMessage: "Social Worker" },
          medical_assistant: {
            id: "onboarding.health_department.medical_assistant",
            defaultMessage: "Medical Assistant",
          },
          imaging_radiology_tech: {
            id: "onboarding.health_department.imaging_radiology_tech",
            defaultMessage: "Imaging / Radiology Tech",
          },
          lab_path_tech: { id: "onboarding.health_department.lab_path_tech", defaultMessage: "Lab / Path Tech" },
          cardiac_neuro_tech: {
            id: "onboarding.health_department.cardiac_neuro_tech",
            defaultMessage: "Cardiac / Neuro Tech (EKG/EEG)",
          },
          undergraduate_student: {
            id: "onboarding.health_department.undergraduate_student",
            defaultMessage: "Undergraduate Student",
          },
          medical_student: { id: "onboarding.health_department.medical_student", defaultMessage: "Medical Student" },
          np_pa_student: { id: "onboarding.health_department.np_pa_student", defaultMessage: "NP / PA Student" },
          nursing_student: { id: "onboarding.health_department.nursing_student", defaultMessage: "Nursing Student" },
          allied_health_student: {
            id: "onboarding.health_department.allied_health_student",
            defaultMessage: "Allied Health Student (PT/OT/SLP)",
          },
          graduate_student: {
            id: "onboarding.health_department.graduate_student",
            defaultMessage: "Graduate Student (MPH/MS/PhD)",
          },
          unit_manager_department_admin: {
            id: "onboarding.health_department.unit_manager_department_admin",
            defaultMessage: "Unit Manager / Department Admin",
          },
          scheduling_front_desk: {
            id: "onboarding.health_department.scheduling_front_desk",
            defaultMessage: "Scheduling / Front Desk",
          },
          billing_finance_revenue_cycle: {
            id: "onboarding.health_department.billing_finance_revenue_cycle",
            defaultMessage: "Billing / Finance / Revenue Cycle",
          },
          it_informatics: { id: "onboarding.health_department.it_informatics", defaultMessage: "IT / Informatics" },
          hr: { id: "onboarding.health_department.hr", defaultMessage: "Human Resources (HR)" },
          support_guest_services: {
            id: "onboarding.health_department.support_guest_services",
            defaultMessage: "Support & Guest Services",
          },
          facilities_safety: {
            id: "onboarding.health_department.facilities_safety",
            defaultMessage: "Facilities & Safety",
          },
          leadership_executive: {
            id: "onboarding.health_department.leadership_executive",
            defaultMessage: "Leadership / Executive",
          },
          other_non_clinical_role: {
            id: "onboarding.health_department.other_non_clinical_role",
            defaultMessage: "Other Non-clinical Role",
          },
          principal_investigator_pi: {
            id: "onboarding.health_department.principal_investigator_pi",
            defaultMessage: "Principal Investigator (PI)",
          },
          study_coordinator: {
            id: "onboarding.health_department.study_coordinator",
            defaultMessage: "Study Coordinator",
          },
          clinical_research_nurse_crn: {
            id: "onboarding.health_department.clinical_research_nurse_crn",
            defaultMessage: "Clinical Research Nurse (CRN)",
          },
          data_manager: { id: "onboarding.health_department.data_manager", defaultMessage: "Data Manager" },
          regulatory_specialist: {
            id: "onboarding.health_department.regulatory_specialist",
            defaultMessage: "Regulatory Specialist",
          },
          biostatistician_data_scientist_analyst: {
            id: "onboarding.health_department.biostatistician_data_scientist_analyst",
            defaultMessage: "Biostatistician / Data Scientist / Analyst",
          },
          research_assistant_associate: {
            id: "onboarding.health_department.research_assistant_associate",
            defaultMessage: "Research Assistant / Associate",
          },
          other: { id: "onboarding.health_department.other", defaultMessage: "Other" },
        }),
      ).map(([e, t]) => ({ id: e, displayValue: t })),
      o = (0, s.YK)({
        physician: { id: "onboarding.health_role.physician", defaultMessage: "Physician" },
        np_pa: { id: "onboarding.health_role.np_pa", defaultMessage: "NP / PA" },
        registered_nurse: { id: "onboarding.health_role.registered_nurse", defaultMessage: "Registered Nurse" },
        allied_health_professional: {
          id: "onboarding.health_role.allied_health_professional",
          defaultMessage: "Allied Health Professional",
        },
        student: { id: "onboarding.health_role.student", defaultMessage: "Student" },
        admin_ops_non_clinical: {
          id: "onboarding.health_role.admin_ops_non_clinical",
          defaultMessage: "Administration / Operations / Non-clinical",
        },
        research: { id: "onboarding.health_role.research", defaultMessage: "Research" },
        other_clinical: { id: "onboarding.health_role.other_clinical", defaultMessage: "Other / Not Sure" },
      }),
      r = [
        { id: "physician", displayValue: o.physician },
        { id: "np_pa", displayValue: o.np_pa },
        { id: "registered_nurse", displayValue: o.registered_nurse },
        { id: "allied_health_professional", displayValue: o.allied_health_professional },
        { id: "student", displayValue: o.student },
        { id: "admin_ops_non_clinical", displayValue: o.admin_ops_non_clinical },
        { id: "research", displayValue: o.research },
        { id: "other_clinical", displayValue: o.other_clinical },
      ],
      l = {
        ...a.O,
        admin_ops_non_clinical: [
          "unit_manager_department_admin",
          "scheduling_front_desk",
          "billing_finance_revenue_cycle",
          "it_informatics",
          "quality_patient_safety",
          "hr",
          "support_guest_services",
          "facilities_safety",
          "leadership_executive",
          "other_non_clinical_role",
        ],
        research: [
          "principal_investigator_pi",
          "study_coordinator",
          "clinical_research_nurse_crn",
          "data_manager",
          "regulatory_specialist",
          "biostatistician_data_scientist_analyst",
          "research_assistant_associate",
        ],
      },
      d = (0, s.YK)({
        marketing: { id: "onboarding.departments.marketing", defaultMessage: "Marketing" },
        analytics: { id: "onboarding.departments.analytics", defaultMessage: "Data or Analytics" },
        product: { id: "onboarding.departments.product", defaultMessage: "Product Management" },
        comms: { id: "onboarding.departments.comms", defaultMessage: "Communications" },
        finance: { id: "onboarding.departments.finance", defaultMessage: "Finance or Accounting" },
        customer_experience: {
          id: "onboarding.departments.customer_experience",
          defaultMessage: "Customer Experience",
        },
        project_management: {
          id: "onboarding.departments.project_management",
          defaultMessage: "Project or Program Management",
        },
        engineering: { id: "onboarding.departments.engineering", defaultMessage: "Engineering" },
        education_professional: {
          id: "onboarding.departments.education_professional",
          defaultMessage: "Education Professional",
        },
        design: { id: "onboarding.departments.design", defaultMessage: "Design" },
        administrative: { id: "onboarding.departments.administrative", defaultMessage: "Administrative Assistant" },
        partnerships: { id: "onboarding.departments.partnerships", defaultMessage: "Partnerships" },
        it: { id: "onboarding.departments.it", defaultMessage: "Information Technology (IT)" },
        ops: { id: "onboarding.departments.ops", defaultMessage: "Operations" },
        human_resources: { id: "onboarding.departments.human_resources", defaultMessage: "Human Resources" },
        research: { id: "onboarding.departments.research", defaultMessage: "Research & Development" },
        sales: { id: "onboarding.departments.sales", defaultMessage: "Sales" },
        legal: { id: "onboarding.departments.legal", defaultMessage: "Legal" },
        healthcare: { id: "onboarding.departments.healthcare", defaultMessage: "Healthcare Professional" },
        other: { id: "onboarding.departments.other", defaultMessage: "Other" },
      }),
      c = [
        { id: "marketing", displayValue: d.marketing },
        { id: "analytics", displayValue: d.analytics },
        { id: "product", displayValue: d.product },
        { id: "comms", displayValue: d.comms },
        { id: "engineering", displayValue: d.engineering },
        { id: "education_professional", displayValue: d.education_professional },
        { id: "finance", displayValue: d.finance },
        { id: "customer_experience", displayValue: d.customer_experience },
        { id: "project_management", displayValue: d.project_management },
        { id: "design", displayValue: d.design },
        { id: "administrative", displayValue: d.administrative },
        { id: "it", displayValue: d.it },
        { id: "ops", displayValue: d.ops },
        { id: "human_resources", displayValue: d.human_resources },
        { id: "research", displayValue: d.research },
        { id: "sales", displayValue: d.sales },
        { id: "partnerships", displayValue: d.partnerships },
        { id: "legal", displayValue: d.legal },
        { id: "healthcare", displayValue: d.healthcare },
        { id: "other", displayValue: d.other },
      ],
      u = [
        {
          id: "pharmacy",
          displayValue: (0, s.zR)({ id: "onboarding.health_role.choice_pharmacy", defaultMessage: "Pharmacy" }),
        },
        {
          id: "behavioral_health",
          displayValue: (0, s.zR)({
            id: "onboarding.health_role.choice_behavioral_health",
            defaultMessage: "Behavioral health",
          }),
        },
        {
          id: "care_management_utilization_review",
          displayValue: (0, s.zR)({
            id: "onboarding.health_role.choice_care_management_utilization_review",
            defaultMessage: "Care management & utilization review",
          }),
        },
        {
          id: "revenue_cycle_billing_claims",
          displayValue: (0, s.zR)({
            id: "onboarding.health_role.choice_revenue_cycle_billing_claims",
            defaultMessage: "Revenue cycle, billing & claims",
          }),
        },
        {
          id: "quality_safety_regulatory",
          displayValue: (0, s.zR)({
            id: "onboarding.health_role.choice_quality_safety_regulatory",
            defaultMessage: "Quality, safety & regulatory",
          }),
        },
        {
          id: "technology_business_corporate",
          displayValue: (0, s.zR)({
            id: "onboarding.health_role.choice_technology_business_corporate",
            defaultMessage: "Technology, business & corporate functions",
          }),
        },
      ],
      p = [...r.slice(0, -1), ...u, ...r.slice(-1)]
    i.d(
      t,
      {},
      {
        $d: r,
        $f: p,
        Jj: o,
        P9: function (e) {
          let t = e?.trim()
          return t ? (p.find((e) => e.id === t)?.id ?? "other_clinical") : "physician"
        },
        _s: l,
        e1: c,
        jw: n,
      },
    )
  },
  p1ic(e, t, i) {
    var s = i("niyd"),
      a = i("V6y6"),
      n = i("fo2r"),
      o = i("meUz"),
      r = i("VsZQ"),
      l = i("Dgwo"),
      d = i("kEfE"),
      c = i("ZgQ4"),
      u = i("RIh2"),
      p = i("obo5"),
      g = i("zsK1"),
      h = i("SjnH"),
      f = i("j6in"),
      m = i("RBjS"),
      y = i("S1bN"),
      b = i("fk2y"),
      w = i("rxTW"),
      v = i("qj4H"),
      M = i("OWtl"),
      k = i("XkFA"),
      _ = i("RxZZ"),
      S = i("kfGJ"),
      C = i("RFDv"),
      P = i("c1Td"),
      A = i("bPa2"),
      D = i("hZax"),
      T = i("mq1u"),
      R = i("WFY2"),
      I = i("bnxy")
    let z = {
      AGENTS_MD: "instructions",
      CONFIG: "settings",
      COMMANDS: "commands",
      HOOKS: "hooks",
      MCP_SERVER_CONFIG: "settings",
      MEMORY: "instructions",
      PLUGINS: "plugins",
      SESSIONS: "projects",
      SKILLS: "skills",
      SUBAGENTS: "agents",
    }
    function x(e) {
      return f.t_.filter((t) => null != (0, c.cN)({ detectedItems: e, providerIds: [t] }))
    }
    function O(e) {
      return x(e).filter(
        (t) =>
          "claude-cowork" !== t ||
          e.some((e) => e.providerId === t && "SESSIONS" === e.itemType && (e.details?.sessions.length ?? 0) > 0),
      )
    }
    function G({ detectedItems: e, existingProjectRoots: t, intl: i, providerIds: s }) {
      var a, n, r, l, d, u, p, h
      let m,
        y,
        b,
        w,
        v,
        M,
        k,
        _,
        S,
        C,
        P,
        A,
        D = (0, c.cN)({ detectedItems: e, providerIds: s }),
        T = null == D ? [] : (0, c.w_)(D, t)
      return 0 === T.length
        ? null
        : ((a = i),
          (v = (n = T).filter((e) => "migrationItem" === e.kind)),
          (M = n.find((e) => "projects" === e.kind)),
          (k = n.find((e) => "chats" === e.kind)),
          (_ = M?.projectRoots.map(I.Q0) ?? []),
          (S =
            ((r = k),
            (l = M),
            (d = v),
            (m = r?.items ?? []),
            (y = [...(l?.items ?? []), ...m]),
            (b = new Set(l?.projectRoots)),
            f.t_.flatMap((e) => {
              let t = (0, o.jJJ)(y.filter((t) => t.providerId === e)).filter((e) => b.has(e)).length,
                i = m.filter((t) => t.providerId === e).reduce((e, t) => e + (t.details?.sessions.length ?? 0), 0),
                s = d.filter((t) => t.item.providerId === e).length
              return 0 === t && 0 === i && 0 === s
                ? []
                : [{ providerId: e, projectCount: t, recentChatCount: i, toolsAndSetupCount: s }]
            }))),
          (C =
            null == k
              ? void 0
              : ((u = a),
                (p = k),
                (w = ((h = u), [...new Set(p.items.map((e) => e.providerId))].map((e) => (0, g.du)(h, e)))),
                {
                  text: u.formatMessage(
                    {
                      id: "electron.onboarding.welcomeV2.externalAgentImport.recentChats.tooltip",
                      defaultMessage:
                        "{count, plural, one {# recent chat from {providers} will be imported} other {# recent chats from {providers} will be imported}}",
                    },
                    { count: p.count, providers: u.formatList(w, { type: "conjunction" }) },
                  ),
                })),
          (P = v.some(({ item: e }) => "claude-code" === e.providerId && null != e.syncedSkills)),
          (A = v.map((e) =>
            (function (e, t, i) {
              let { item: s } = t,
                a = (function (e) {
                  let { details: t } = e
                  if (null == t) return []
                  switch (e.itemType) {
                    case "SKILLS":
                      return t.skills.map((e) => `$${e.name}`)
                    case "PLUGINS":
                      return t.plugins.flatMap((e) => e.pluginNames)
                    case "MCP_SERVER_CONFIG":
                      return t.mcpServers.map((e) => e.name)
                    case "SUBAGENTS":
                      return t.subagents.map((e) => `$${e.name}`)
                    case "HOOKS":
                      return t.hooks.map((e) => e.name)
                    case "COMMANDS":
                      return t.commands.map((e) => e.name)
                    case "MEMORY":
                      return t.memory ?? []
                    case "AGENTS_MD":
                    case "CONFIG":
                    case "SESSIONS":
                      return []
                  }
                })(s)
              return {
                id: t.key,
                title: (function (e, t, i, s) {
                  if (
                    "providerId" in t &&
                    "claude-cowork" === t.providerId &&
                    (null == t.cwd || "" === t.cwd) &&
                    "CONFIG" === t.itemType
                  )
                    return "Tools & Setup"
                  if ("PLUGINS" === t.itemType && i > 0)
                    return e.formatMessage(
                      {
                        id: "electron.onboarding.welcomeV2.externalAgentImport.customize.pluginsWithCount",
                        defaultMessage: "Plugins ({count})",
                      },
                      { count: i },
                    )
                  if ("SKILLS" === t.itemType) {
                    if (s && "claude-code" === t.providerId)
                      return e.formatMessage(
                        null != t.syncedSkills
                          ? {
                              id: "externalAgentImport.syncedSkillsCount",
                              defaultMessage: "Cloud skills ({count})",
                              description: "Account-synced Claude Code skills to copy to the local skills directory",
                            }
                          : {
                              id: "externalAgentImport.localSkillsCount",
                              defaultMessage: "Local skills ({count})",
                              description: "Claude skills to copy locally",
                            },
                        { count: i },
                      )
                    if (i > 0)
                      return e.formatMessage(
                        {
                          id: "electron.onboarding.welcomeV2.externalAgentImport.customize.skillsWithCount",
                          defaultMessage: "Skills ({count})",
                        },
                        { count: i },
                      )
                  }
                  return "SUBAGENTS" === t.itemType && i > 0
                    ? e.formatMessage(
                        {
                          id: "electron.onboarding.welcomeV2.externalAgentImport.customize.agentsWithCount",
                          defaultMessage: "Agents ({count})",
                        },
                        { count: i },
                      )
                    : (0, g.al)(e, t)
                })(e, s, a.length, i),
                description: q(s.description),
                group: "toolsAndSetup",
                providerId: s.providerId,
                icon: z[s.itemType],
                ...(function (e, t, i) {
                  if (i.length > 0) return { tooltip: { text: H(e, i) } }
                  let s = (function (e, t) {
                    switch (t.itemType) {
                      case "AGENTS_MD":
                        if ("cursor" === t.providerId)
                          return e.formatMessage({
                            id: "electron.onboarding.welcomeV2.externalAgentImport.customize.cursorInstructionsTooltip",
                            defaultMessage: "Cursor rules will be imported as AGENTS.md",
                          })
                        return e.formatMessage({
                          id: "electron.onboarding.welcomeV2.externalAgentImport.customize.instructionsTooltip",
                          defaultMessage: "CLAUDE.md will be imported as AGENTS.md",
                        })
                      case "CONFIG":
                        if ("claude-cowork" === t.providerId) return q(t.description)
                        if ("cursor" === t.providerId)
                          return e.formatMessage({
                            id: "electron.onboarding.welcomeV2.externalAgentImport.customize.cursorSettingsTooltip",
                            defaultMessage: "Cursor settings will be imported as config.toml",
                          })
                        return e.formatMessage({
                          id: "electron.onboarding.welcomeV2.externalAgentImport.customize.settingsTooltip",
                          defaultMessage: "settings.json will be imported as config.toml",
                        })
                      case "SKILLS":
                        return e.formatMessage({
                          id: "electron.onboarding.welcomeV2.externalAgentImport.tooltip.skills",
                          defaultMessage: "skills",
                        })
                      case "PLUGINS":
                        return e.formatMessage({
                          id: "electron.onboarding.welcomeV2.externalAgentImport.tooltip.plugins",
                          defaultMessage: "plugins",
                        })
                      case "MCP_SERVER_CONFIG":
                        return e.formatMessage({
                          id: "electron.onboarding.welcomeV2.externalAgentImport.tooltip.mcpServers",
                          defaultMessage: "MCP servers",
                        })
                      case "SUBAGENTS":
                        return e.formatMessage({
                          id: "electron.onboarding.welcomeV2.externalAgentImport.tooltip.agents",
                          defaultMessage: "agents",
                        })
                      case "HOOKS":
                        return e.formatMessage({
                          id: "electron.onboarding.welcomeV2.externalAgentImport.tooltip.hooks",
                          defaultMessage: "hooks",
                        })
                      case "COMMANDS":
                        return e.formatMessage({
                          id: "electron.onboarding.welcomeV2.externalAgentImport.tooltip.commands",
                          defaultMessage: "commands",
                        })
                      case "MEMORY":
                        return e.formatMessage({
                          id: "electron.onboarding.welcomeV2.externalAgentImport.tooltip.memory",
                          defaultMessage: "memory",
                        })
                      case "SESSIONS":
                        return null
                    }
                  })(e, t)
                  return null == s ? {} : { tooltip: { text: s } }
                })(e, s, a),
              }
            })(a, e, P),
          )),
          null != M &&
            M.count > 0 &&
            A.push({
              id: M.key,
              title: a.formatMessage(
                {
                  id: "electron.onboarding.welcomeV2.externalAgentImport.customize.projects",
                  defaultMessage: "Projects ({count})",
                },
                { count: M.count },
              ),
              description: a.formatMessage({
                id: "electron.onboarding.welcomeV2.externalAgentImport.customize.projectsDescription",
                defaultMessage: "Work inside your existing projects",
              }),
              group: "projects",
              icon: "projects",
              ...(0 === _.length ? {} : { tooltip: { text: H(a, _) } }),
            }),
          null != k &&
            k.count > 0 &&
            A.push({
              id: k.key,
              title: a.formatMessage(
                {
                  id: "electron.onboarding.welcomeV2.externalAgentImport.customize.chats",
                  defaultMessage: "Chat sessions ({count})",
                },
                { count: k.count },
              ),
              description: a.formatMessage({
                id: "electron.onboarding.welcomeV2.externalAgentImport.customize.chatsDescription",
                defaultMessage: "Recent chats",
              }),
              group: "chats",
              icon: "chats",
              tooltip: C,
            }),
          {
            chatChoiceKey: k?.key ?? null,
            ...(0 === _.length ? {} : { projectTooltip: { text: H(a, _) } }),
            projectChoiceKey: M?.key ?? null,
            providerBreakdowns: S,
            recentChatTooltip: C,
            toolsAndSetupCount: v.length,
            projectCount: M?.count ?? 0,
            recentChatCount: k?.count ?? 0,
            customizeItems: A,
          })
    }
    function E({ detectedItems: e, providerIds: t, selection: i }) {
      return (0, c.Wk)({ detectedItems: e, providerIds: t, selection: i })
    }
    function U(e, t, i, s, a) {
      let n = t.providerBreakdowns?.find((t) => t.providerId === e),
        o = t.customizeItems.filter((t) => "toolsAndSetup" === t.group && t.providerId === e),
        r = n?.recentChatCount ?? 0,
        l = n?.projectCount ?? 0
      return {
        chatsCount: r,
        chatsSelected: a && r > 0,
        projectsCount: l,
        projectsSelected: s && l > 0,
        toolsAndSetupSelectedCount: o.filter((e) => i[e.id]).length,
        toolsAndSetupTotalCount: o.length,
      }
    }
    function H(e, t) {
      let i = t.slice(0, 6),
        s = t.length - i.length
      return s <= 0
        ? F(i)
        : e.formatMessage(
            {
              id: "electron.onboarding.welcomeV2.externalAgentImport.tooltip.itemListWithRemaining",
              defaultMessage: "{items}, and {remainingCount, plural, one {# more} other {# more}}",
            },
            { items: F(i), remainingCount: s },
          )
    }
    function F(e) {
      return e.join(", ")
    }
    function q(e) {
      var t
      return (
        (t = e
          .replace(/^Migrate [A-Za-z ]+ from (.+?) (?:to|into) (.+)$/, "$1 to $2")
          .replace(/^Migrate (.+?) (?:to|into) (.+)$/, "$1 to $2")
          .replace(/^Migrate [A-Za-z ]+ from (.+)$/, "$1")
          .replace(/^Migrate /, "")
          .replace(/\binto\b/g, "to")),
        (0, I.Fd)(
          t
            .replace(/\/(?:private\/)?var\/folders\/\S+?\/T\/codex-claude-import\/\.claude(?=\/|\s|$)/g, "~/.claude")
            .replace(/\/(?:private\/)?var\/folders\/\S+?\/T\/codex-claude-import\/\.codex(?=\/|\s|$)/g, "~/.codex")
            .replace(/\/(?:private\/)?var\/folders\/\S+?\/T\/codex-claude-import\/\.agents(?=\/|\s|$)/g, "~/.agents")
            .replace(/\/(?:private\/)?tmp\/codex-claude-import\/\.claude(?=\/|\s|$)/g, "~/.claude")
            .replace(/\/(?:private\/)?tmp\/codex-claude-import\/\.codex(?=\/|\s|$)/g, "~/.codex")
            .replace(/\/(?:private\/)?tmp\/codex-claude-import\/\.agents(?=\/|\s|$)/g, "~/.agents")
            .replace(/\/Users\/[^/\s]+\/\S+?\/\.stage\/home\/\.claude(?=\/|\s|$)/g, "~/.claude")
            .replace(/\/Users\/[^/\s]+\/\S+?\/\.stage\/codex-home(?=\/|\s|$)/g, "~/.codex")
            .replace(/\/Users\/[^/\s]+\/\S+?\/\.stage\/\.agents(?=\/|\s|$)/g, "~/.agents")
            .replace(/\/Users\/[^/\s]+\/\.claude(?=\/|\s|$)/g, "~/.claude")
            .replace(/\/Users\/[^/\s]+\/\.codex(?=\/|\s|$)/g, "~/.codex")
            .replace(/\/Users\/[^/\s]+\/\.agents(?=\/|\s|$)/g, "~/.agents")
            .replace(/\/Users\/[^/\s]+(?=\/|\s|$)/g, "~")
            .replace(/[A-Za-z]:\\Users\\[^\\]+\\\.claude(?=\\|\s|$)/g, "~/.claude")
            .replace(/[A-Za-z]:\\Users\\[^\\]+\\\.codex(?=\\|\s|$)/g, "~/.codex")
            .replace(/[A-Za-z]:\\Users\\[^\\]+\\\.agents(?=\\|\s|$)/g, "~/.agents")
            .replace(/[A-Za-z]:\\Users\\[^\\]+(?=\\|\s|$)/g, "~"),
        )
      )
    }
    i.d(
      t,
      {},
      {
        EJ: function (
          e,
          t,
          i = (function (e) {
            return e.providerBreakdowns?.map((e) => e.providerId) ?? []
          })(e),
        ) {
          var s, a, n, o
          let r = {
              agentsSelectedCount: 0,
              commandsSelectedCount: 0,
              hooksSelectedCount: 0,
              instructionsSelectedCount: 0,
              mcpServersSelectedCount: 0,
              pluginsSelectedCount: 0,
              settingsSelectedCount: 0,
              skillsSelectedCount: 0,
            },
            l = {
              AGENTS_MD: "instructionsSelectedCount",
              COMMANDS: "commandsSelectedCount",
              CONFIG: "settingsSelectedCount",
              HOOKS: "hooksSelectedCount",
              MCP_SERVER_CONFIG: "mcpServersSelectedCount",
              PLUGINS: "pluginsSelectedCount",
              SKILLS: "skillsSelectedCount",
              SUBAGENTS: "agentsSelectedCount",
            },
            d = 0,
            c = 0
          function u(e) {
            return null != e && (t[e] ?? !1)
          }
          e.customizeItems.forEach((e) => {
            let i = l[e.id.split(":")[0]]
            ;((d += 1), t[e.id] && ((c += 1), null != i && (r[i] += 1)))
          })
          let p = u(e.chatChoiceKey),
            g = u(e.projectChoiceKey),
            h =
              ((s = e),
              (a = t),
              (n = g),
              (o = p),
              (s.providerBreakdowns ?? []).flatMap((e) => {
                let t = U(e.providerId, s, a, n, o)
                return 0 !== t.toolsAndSetupSelectedCount || t.projectsSelected || t.chatsSelected ? [e.providerId] : []
              })),
            f = U("claude-code", e, t, g, p),
            m = U("claude-cowork", e, t, g, p)
          return {
            ...r,
            chatsCount: e.recentChatCount,
            chatsSelected: p,
            claudeCodeChatsCount: f.chatsCount,
            claudeCodeChatsSelected: f.chatsSelected,
            claudeCodeProjectsCount: f.projectsCount,
            claudeCodeProjectsSelected: f.projectsSelected,
            claudeCodeToolsAndSetupSelectedCount: f.toolsAndSetupSelectedCount,
            claudeCodeToolsAndSetupTotalCount: f.toolsAndSetupTotalCount,
            claudeCoworkChatsCount: m.chatsCount,
            claudeCoworkChatsSelected: m.chatsSelected,
            claudeCoworkProjectsCount: m.projectsCount,
            claudeCoworkProjectsSelected: m.projectsSelected,
            claudeCoworkToolsAndSetupSelectedCount: m.toolsAndSetupSelectedCount,
            claudeCoworkToolsAndSetupTotalCount: m.toolsAndSetupTotalCount,
            detectedProviderCount: i.length,
            detectedProviderIds: i.join(","),
            projectsCount: e.projectCount,
            projectsSelected: g,
            selectedProviderCount: h.length,
            selectedProviderIds: h.join(","),
            selectedItemsCount: c,
            totalItemsCount: d,
          }
        },
        O9: function (e) {
          return {
            ...Object.fromEntries(e.customizeItems.map((e) => [e.id, !0])),
            ...(null == e.projectChoiceKey ? {} : { [e.projectChoiceKey]: !0 }),
            ...(null == e.chatChoiceKey ? {} : { [e.chatChoiceKey]: !0 }),
          }
        },
        R: x,
        gp: G,
        u2: function (e) {
          let t,
            i,
            c,
            u,
            g,
            I,
            z,
            x = (0, s.c)(37),
            { enabled: U } = e,
            H = (0, n.gh)(M.u),
            F = (0, r.A)(),
            q = (0, a.jE)(),
            L = (0, D.Zj)(f.Pc)
          x[0] !== L ? ((t = (0, f.lM)(L)), (x[0] = L), (x[1] = t)) : (t = x[1])
          let K = t,
            j = (0, m.bG)()
          x[2] !== U || x[3] !== K || x[4] !== j
            ? ((i = { enabled: U, providers: K, sessionLimits: j, source: "first_time_onboarding" }),
              (x[2] = U),
              (x[3] = K),
              (x[4] = j),
              (x[5] = i))
            : (i = x[5])
          let {
            detectedItems: B,
            existingProjectRoots: W,
            hasImportableItems: N,
            importItems: V,
            isDetecting: Y,
            isImporting: Q,
            refetchDetectedItems: $,
            refreshDetectedItemsAfterImport: J,
          } = (0, w.e)(i)
          x[6] !== B ? ((c = O(B)), (x[6] = B), (x[7] = c)) : (c = x[7])
          let Z = c
          e: {
            let e
            if (!U) {
              u = null
              break e
            }
            ;(x[8] !== B || x[9] !== W || x[10] !== F || x[11] !== Z
              ? ((e = G({ existingProjectRoots: W, detectedItems: B, intl: F, providerIds: Z })),
                (x[8] = B),
                (x[9] = W),
                (x[10] = F),
                (x[11] = Z),
                (x[12] = e))
              : (e = x[12]),
              (u = e))
          }
          let X = u,
            ee = U && Y,
            et = U && Q,
            ei = U && null != X
          return (
            x[13] !== B || x[14] !== W || x[15] !== F
              ? ((g = (e) => G({ existingProjectRoots: W, detectedItems: B, intl: F, providerIds: e })),
                (x[13] = B),
                (x[14] = W),
                (x[15] = F),
                (x[16] = g))
              : (g = x[16]),
            x[17] !== B ||
            x[18] !== U ||
            x[19] !== W ||
            x[20] !== N ||
            x[21] !== V ||
            x[22] !== F ||
            x[23] !== q ||
            x[24] !== $ ||
            x[25] !== J ||
            x[26] !== H ||
            x[27] !== X
              ? ((I = async (e, t, i) => {
                  let s
                  if (!U || (null == t && !N)) return
                  let a = t ?? O(B),
                    n = (0, y.lV)(H)
                  if (null != n) {
                    try {
                      await (0, _.gc)(
                        H,
                        o.Hiz.syncItemTypes,
                        (0, b.Do)({ detectedItems: B, syncState: { version: 1, providerIds: a, selection: e } }),
                      )
                    } catch (e) {
                      throw ((0, y.Ze)(H, n), e)
                    }
                    ;((0, y.Y$)(H, { mode: "replace", providerIds: a, selection: e }),
                      (0, _.gc)(H, o.Hiz.syncEnabled, n))
                  }
                  let r = i?.redetectBeforeImport === !0 ? await $() : void 0,
                    c = r ?? B,
                    u = t ?? O(c),
                    g = null == t ? X : G({ existingProjectRoots: W, detectedItems: B, intl: F, providerIds: t }),
                    f = null == r ? g : G({ existingProjectRoots: W, detectedItems: c, intl: F, providerIds: u }),
                    m = E({ detectedItems: c, providerIds: u, selection: e }),
                    w = crypto.randomUUID(),
                    M = Date.now(),
                    D = "import",
                    I = 0
                  ;(0, h.s)({ importAttemptId: w, items: m, surface: "first_time_onboarding" })
                  let z =
                    (f?.chatChoiceKey != null && e[f.chatChoiceKey]) || (g?.chatChoiceKey != null && e[g.chatChoiceKey])
                  try {
                    D = "import"
                    let e = await V(m, w),
                      { importedProjectIds: t, importedSessionThreadIds: i, projectRoots: a } = e
                    ;((s = i.length),
                      (I = a.length),
                      (D = "invalidate_queries"),
                      await (0, p.$)(q),
                      (D = "complete_import"),
                      await (0, d.b)({
                        importedProjectIds: t,
                        onImportedProjectIdsReady: (e) => {
                          ;(0, C.Jv)(H, { importedProjectIds: e })
                        },
                        invalidateWorkspaceRootQueries: async () => {
                          await q.invalidateQueries({ queryKey: (0, v.O)() })
                        },
                        refreshRecentConversations: z
                          ? async () => {
                              await (0, l.V)(H, S.fI).refreshRecentConversations({ sortKey: T.s })
                            }
                          : void 0,
                      }),
                      (D = "refetch_detected_items"),
                      await J(),
                      (D = "invalidate_queries"))
                    try {
                      await (0, P.b)(H, S.fI, a, { forceReload: !0 })
                    } catch (e) {
                      R.v.warning("Failed to refresh skills after import", { safe: {}, sensitive: { error: e } })
                    }
                    return (
                      await Promise.all([
                        q.invalidateQueries({ queryKey: k.By }),
                        q.invalidateQueries({ queryKey: A.Gm }),
                      ]),
                      (0, h.H)({
                        durationMs: Date.now() - M,
                        importAttemptId: w,
                        importedSessionThreadCount: s,
                        items: m,
                        projectRootsReturnedCount: I,
                        status: "success",
                        surface: "first_time_onboarding",
                      }),
                      e
                    )
                  } catch (e) {
                    throw (
                      (0, h.H)({
                        durationMs: Date.now() - M,
                        error: e,
                        failedStage: D,
                        importAttemptId: w,
                        importedSessionThreadCount: s,
                        items: m,
                        projectRootsReturnedCount: I,
                        status: "failure",
                        surface: "first_time_onboarding",
                      }),
                      e
                    )
                  }
                }),
                (x[17] = B),
                (x[18] = U),
                (x[19] = W),
                (x[20] = N),
                (x[21] = V),
                (x[22] = F),
                (x[23] = q),
                (x[24] = $),
                (x[25] = J),
                (x[26] = H),
                (x[27] = X),
                (x[28] = I))
              : (I = x[28]),
            x[29] !== Z || x[30] !== X || x[31] !== I || x[32] !== ee || x[33] !== et || x[34] !== ei || x[35] !== g
              ? ((z = {
                  isLoading: ee,
                  isImporting: et,
                  providerIds: Z,
                  shouldShowImportStep: ei,
                  summary: X,
                  getSummaryForProviders: g,
                  importSelection: I,
                }),
                (x[29] = Z),
                (x[30] = X),
                (x[31] = I),
                (x[32] = ee),
                (x[33] = et),
                (x[34] = ei),
                (x[35] = g),
                (x[36] = z))
              : (z = x[36]),
            z
          )
        },
        v3: async function ({ providers: e, queryClient: t, sessionLimits: i }) {
          let s = (0, u.EA)({ hostId: S.fI, providers: e, sessionLimits: i })
          try {
            let a = await t.fetchQuery({
              queryKey: s,
              queryFn: () => (0, u.Sq)({ hostId: S.fI, includeHome: !0, providers: e, sessionLimits: i }),
              staleTime: 0,
            })
            return O(a.items)
          } catch (e) {
            return (
              R.v.warning("Onboarding agent migration detection failed", { safe: {}, sensitive: { error: e } }),
              null
            )
          }
        },
        wl: E,
      },
    )
  },
  Xy9z(e, t, i) {
    let s = (0, i("H5Qk").YK)({
      customer_support: {
        id: "workspaceOwnerOnboarding.role.customerSupport",
        defaultMessage: "Customer support & success",
      },
      it_security: { id: "workspaceOwnerOnboarding.role.itSecurity", defaultMessage: "IT & security" },
    })
    i.d(t, {}, { j: s })
  },
  nhJp(e, t, i) {
    var s = i("fo2r"),
      a = i("Kwur"),
      n = i("OWtl"),
      o = i("OMIV")
    let r = new TextEncoder(),
      l = (0, s.un)(n.u, ({ get: e }) => e(o.JW, "3742526475") && e(o.JW, "534586353"))
    function d(e, t) {
      if (e.dotId !== t) throw Error("Custom instructions response does not match the selected dot")
      return e
    }
    function c(e) {
      return {
        additionalHeaders: { "ChatGPT-Account-ID": e.accountId, "x-openai-use-sheep": "1" },
        expectedIdentity: e,
        expectedErrorStatuses: [403, 404, 409, 422, 503],
        retry: !1,
      }
    }
    i.d(
      t,
      {},
      {
        AK: function (e, t, i) {
          return a.Request.safeRequest("get", "/wham/user-rules", {
            ...c(e),
            parameters: { query: { kind: "custom_instructions", dotId: t } },
            signal: i,
          }).then((e) => d(e, t))
        },
        A_: async function (e, t) {
          let i = await a.Request.safeRequest("get", "/wham/user-rules", {
            ...c(e),
            parameters: { query: { kind: "custom_instructions", workspacePresenceOnly: !0 } },
            signal: t,
          })
          return "hasWorkspaceInstructions" in i && !0 === i.hasWorkspaceInstructions
        },
        Lx: function (e, t, i, s) {
          return a.Request.safeRequest("put", "/wham/user-rules", {
            ...c(e),
            assertRequestCurrent: s,
            requestBody: { kind: "custom_instructions", dotId: t, instructions: i.text, expectedRevision: i.revision },
          }).then((e) => d(e, t))
        },
        Up: function (e) {
          return r.encode(e).byteLength
        },
        tQ: l,
      },
    )
  },
  ZLUn(e, t, i) {
    var s = i("H5Qk")
    let a = {
      fullWidth: {
        section: "appearance",
        id: "appearance-pages-full-width",
        title: (0, s.zR)({ id: "codex.space.page.settings.fullWidth.label", defaultMessage: "Full width pages" }),
        description: (0, s.zR)({
          id: "codex.space.page.settings.fullWidth.description",
          defaultMessage: "Use the full page width, just for you",
        }),
      },
      smartPunctuation: {
        section: "appearance",
        id: "appearance-pages-smart-punctuation",
        title: (0, s.zR)({
          id: "settings.appearance.pages.smartPunctuation.label",
          defaultMessage: "Smart punctuation",
        }),
        description: (0, s.zR)({
          id: "settings.appearance.pages.smartPunctuation.description",
          defaultMessage: "Automatically format quotes, dashes, ellipses, arrows, and math symbols as you type",
        }),
      },
      fontSize: {
        section: "appearance",
        id: "appearance-pages-font-size",
        title: (0, s.zR)({ id: "settings.appearance.pages.fontSize.label", defaultMessage: "Content font size" }),
        description: (0, s.zR)({
          id: "settings.appearance.pages.fontSize.description",
          defaultMessage: "Adjust the base size used for pages",
        }),
      },
    }
    i.d(t, {}, { G: a })
  },
  jE6S(e, t, i) {
    let s = [
      "allergy_immunology",
      "anesthesiology",
      "cardiology",
      "critical_care",
      "dermatology",
      "emergency_medicine",
      "endocrinology",
      "family_medicine_primary_care",
      "geriatric_medicine",
      "gastroenterology",
      "general_surgery",
      "hematology",
      "infectious_disease",
      "internal_medicine",
      "interventional_radiology",
      "oral_maxillofacial_surgery",
      "medical_genetics_genomics",
      "oncology_hematology",
      "nuclear_medicine",
      "nephrology",
      "neurology",
      "neurosurgery",
      "obstetrics_gynecology",
      "occupational_environmental_medicine",
      "osteopathic_neuromusculoskeletal_medicine",
      "ophthalmology",
      "orthopedic_surgery",
      "otolaryngology",
      "pathology_laboratory_medicine",
      "pediatrics",
      "physical_medicine_rehabilitation",
      "plastic_surgery",
      "pulmonology",
      "preventive_medicine",
      "psychiatry_behavioral_health",
      "radiology_imaging",
      "rheumatology",
      "radiation_oncology",
      "thoracic_surgery",
      "urology",
      "vascular_surgery",
    ]
    i.d(
      t,
      {},
      {
        O: {
          physician: s,
          np_pa: s,
          registered_nurse: [
            "bedside_rn",
            "icu_rn",
            "outpatient_clinic_rn",
            "nurse_manager_charge_nurse",
            "clinical_nurse_specialist",
            "case_management_care_coordination",
          ],
          allied_health_professional: [
            "physical_therapist",
            "occupational_therapist",
            "speech_language_pathologist",
            "respiratory_therapist_role",
            "pharmacist_role",
            "psychologist",
            "dietitian",
            "social_worker",
            "medical_assistant",
            "imaging_radiology_tech",
            "lab_path_tech",
            "cardiac_neuro_tech",
          ],
          student: [
            "undergraduate_student",
            "medical_student",
            "np_pa_student",
            "nursing_student",
            "allied_health_student",
            "graduate_student",
          ],
        },
      },
    )
  },
  ku2f(e, t, i) {
    var s = i("fo2r"),
      a = i("Kwur"),
      n = i("g2p6"),
      o = i("sLlu"),
      r = i("OWtl"),
      l = i("PLHV"),
      d = i("qiXQ")
    let c = ["chatgpt-settings-voices"],
      u = (0, s.T1)(r.u, (e) => ({ pending: Promise.resolve() }))
    function p(e, t, i) {
      let s = e.get(u, t),
        r = s.pending.then(async () => {
          if (e.get(n.Sk) !== t) throw Error("Account changed before saving voice")
          let s = e.query.snapshot(n.s6)
          ;(await a.Request.safePatch("/settings/account_user_setting", {
            additionalHeaders: { "ChatGPT-Account-ID": t },
            parameters: { query: { feature: "voice_name", value: i } },
          }),
            s.setData((e) => (null == e ? e : { ...e, voiceName: i })),
            await Promise.all([s.invalidate(), (0, o.y)(e.queryClient, c)]))
        })
      return ((s.pending = r.catch(() => {})), r)
    }
    let g = (0, s.vU)(r.u, ({ spoken_language: e, voice_mode: t = "advanced" }, { get: i }) => {
      var s
      let o = null == (s = e ?? i(n.s6).data?.voiceMainLanguage) || "auto" === s ? (0, l.O9)() : s
      return {
        queryKey: [...c, i(n.Sk), t, o],
        queryFn: () =>
          a.Request.safeGet("/settings/voices", { parameters: { query: { spoken_language: o, voice_mode: t } } }),
        select: h,
        staleTime: 0,
        refetchOnMount: "always",
        retryOnMount: !0,
      }
    })
    function h(e) {
      return {
        ...e,
        voices: e.voices.map((e) => ({
          accent: e.accent,
          description: e.description ?? "",
          name: e.name ?? e.voice,
          orbTreatment: "advanced-blue",
          previewUrl: e.preview_url,
          slug: e.voice,
        })),
      }
    }
    i.d(
      t,
      {},
      {
        $g: function (e, t) {
          return t ? "wingman" : "standard" === e || "wingman" === e ? e : "advanced"
        },
        H$: async function (e, t, i) {
          if (null == i) throw Error("Account unavailable when saving voice")
          await p(e, i, (0, d.K)(t))
        },
        R1: p,
        chatGptVoicesQuery$: g,
        fv: c,
      },
    )
  },
  qiXQ(e, t, i) {
    let s = [
      { accountVoice: "fathom", realtimeVoice: "arbor" },
      { accountVoice: "glimmer", realtimeVoice: "sol" },
      { accountVoice: "orbit", realtimeVoice: "spruce" },
    ]
    function a(e) {
      return s.find((t) => t.accountVoice === e)?.realtimeVoice ?? e
    }
    i.d(
      t,
      {},
      {
        K: function (e) {
          return s.find(({ realtimeVoice: t }) => t === e)?.accountVoice ?? e
        },
        j: function (e, t) {
          let i = a(e),
            s = t.map((e) => ({ ...e, slug: a(e.slug) })),
            n = s.find((e) => e.slug === i) ?? s[0]
          if (null == n) throw Error("No compatible realtime voices are available")
          return { effectiveVoiceSlug: n.slug, voices: s }
        },
      },
    )
  },
  eLjp(e, t, i) {
    let s = [
      "auto",
      "en",
      "es",
      "pt",
      "fr",
      "de",
      "ja",
      "id",
      "ru",
      "it",
      "tr",
      "ar",
      "hi",
      "ko",
      "nl",
      "pl",
      "vi",
      "uk",
      "sv",
      "da",
      "nb",
      "no",
      "th",
      "ro",
      "ms",
      "bn",
      "mr",
      "ta",
      "te",
      "gu",
      "ur",
      "ml",
      "kn",
      "sw",
      "zh",
      "af",
      "hy",
      "az",
      "be",
      "bs",
      "bg",
      "ca",
      "hr",
      "cs",
      "et",
      "fi",
      "gl",
      "ka",
      "el",
      "he",
      "hu",
      "is",
      "kk",
      "lv",
      "lt",
      "mk",
      "mi",
      "ne",
      "fa",
      "sr",
      "sk",
      "sl",
      "tl",
      "cy",
      "amh",
      "mya",
      "yue",
      "fil",
      "gle",
      "mon",
      "som",
      "zh-cn",
      "zh-tw",
      "zh-hk",
    ]
    function a(e, t) {
      let i = {
        auto: e.formatMessage({ id: "settings.chatGpt.voice.language.auto", defaultMessage: "Auto-detect" }),
        yue: e.formatMessage({
          id: "settings.chatGpt.voice.language.cantonese",
          defaultMessage: "Cantonese (Traditional Chinese)",
        }),
        zh: e.formatMessage({ id: "settings.chatGpt.voice.language.mandarin", defaultMessage: "Mandarin Chinese" }),
        "zh-cn": e.formatMessage({
          id: "settings.chatGpt.voice.language.simplifiedChinese",
          defaultMessage: "Simplified Chinese",
        }),
        "zh-hk": e.formatMessage({
          id: "settings.chatGpt.voice.language.traditionalChineseHongKong",
          defaultMessage: "Traditional Chinese (Hong Kong)",
        }),
        "zh-tw": e.formatMessage({
          id: "settings.chatGpt.voice.language.traditionalChineseTaiwan",
          defaultMessage: "Traditional Chinese (Taiwan)",
        }),
      }
      return (e) => i[e] ?? t.of(e) ?? e
    }
    i.d(
      t,
      {},
      {
        $k: function (e, t, i = new Intl.DisplayNames([t.locale], { type: "language" })) {
          return a(t, i)(e)
        },
        Jn: s,
        Vj: function (e) {
          let t = new Intl.DisplayNames([e.locale], { type: "language" }),
            i = new Intl.Collator(e.locale, { sensitivity: "base" }),
            n = a(e, t),
            o = new Set()
          return s
            .flatMap((e) => {
              let t = n(e)
              return o.has(t) ? [] : (o.add(t), [{ label: t, value: e }])
            })
            .sort((e, t) => Number("auto" !== e.value) - Number("auto" !== t.value) || i.compare(e.label, t.label))
        },
      },
    )
  },
  mZzD(e, t, i) {
    var s = i("fo2r"),
      a = i("OWtl"),
      n = i("OMIV")
    let o = (0, s.un)(a.u, ({ get: e }) => {
      let t = e(n.JW, "2380644311"),
        i = e(n.JW, "1697652030")
      return t && !i
    })
    i.d(
      t,
      {},
      {
        m: o,
        p: function () {
          return (0, s.Ul)(o)
        },
      },
    )
  },
  lT8Y(e, t, i) {
    var s = i("H5Qk")
    let a = (0, s.zR)({ id: "codex.remoteHostColorPicker.title", defaultMessage: "Connection color" }),
      n = {
        keywords: [a],
        section: "connections",
        id: "connections-remotes",
        title: (0, s.zR)({ id: "settings.chatGpt.remotes.title", defaultMessage: "Remotes" }),
        description: (0, s.zR)({
          id: "settings.chatGpt.remotes.description",
          defaultMessage: "Connect your computers to ChatGPT and manage their connection status.",
        }),
      },
      o = {
        section: "connections",
        id: "chatgpt-remote-name-field",
        title: (0, s.zR)({ id: "settings.chatGpt.remotes.nameLabel", defaultMessage: "Remote name" }),
      },
      r = {
        section: "connections",
        id: "chatgpt-add-remote",
        title: (0, s.zR)({ id: "settings.chatGpt.remotes.add", defaultMessage: "Add remote" }),
      }
    i.d(t, {}, { Ef: n, Hk: r, Wn: a, ju: o })
  },
  jPTz(e, t, i) {
    let s = {
      "access-other-devices": "/settings/connections/devices",
      "control-this-mac": "/settings/connections/computer",
      remotes: "/settings/connections/remotes",
      ssh: "/settings/connections/ssh",
      wsl: "/settings/connections/wsl",
    }
    i.d(
      t,
      {},
      {
        A: function (e) {
          return s[e]
        },
      },
    )
  },
  kTQn(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("mUEW"),
      o = i("wLMK"),
      r = i("XYHU"),
      l = i("OWtl"),
      d = i("jBHQ"),
      c = i("xS4d"),
      u = i("h6i7"),
      p = i("lT8Y"),
      g = i("PIwo"),
      h = i("jPTz"),
      f = i("uodG")
    let m = (0, a.YK)({
        otherDevices: {
          id: "settings.remoteConnections.tabs.accessOtherDevices",
          defaultMessage: "Control other devices",
        },
        thisMac: { id: "settings.remoteConnections.tabs.controlThisMac", defaultMessage: "Control this Mac" },
        thisPc: { id: "settings.remoteConnections.tabs.controlThisMac.windows", defaultMessage: "Control this PC" },
        ssh: { id: "settings.remoteConnections.tabs.ssh", defaultMessage: "SSH" },
        wsl: { id: "settings.remoteConnections.tabs.wsl", defaultMessage: "WSL" },
        keepLiveMac: {
          id: "settings.remoteConnections.localHost.keepLive.label",
          defaultMessage: "Keep this Mac awake",
        },
        keepLivePc: {
          id: "settings.remoteConnections.localHost.keepLive.label.windows",
          defaultMessage: "Keep this PC awake",
        },
        keepLiveDescription: {
          id: "settings.remoteConnections.localHost.keepLive.description",
          defaultMessage: "Prevent sleep when computer is plugged in and remote access is enabled",
        },
        allowConnections: {
          id: "settings.remoteConnections.localHost.remoteControl.label.oneToOnePairing",
          defaultMessage: "Allow connections",
        },
        allowDiscovery: {
          id: "settings.remoteConnections.localHost.remoteControl.label",
          defaultMessage: "Allow this device to be discovered and controlled",
        },
        allowDiscoveryDescription: {
          id: "settings.remoteConnections.localHost.remoteControl.description",
          defaultMessage: "Authorized devices on your ChatGPT account can discover and control this device",
        },
      }),
      y = (0, s.i1)(l.u, (e, { get: t }) => {
        let i = (0, r.tR)(t(o.V, { enabled: !1 }).data?.platform),
          s = []
        if (e.includes("remotes")) {
          let e = (0, h.A)("remotes")
          s.push({ ...p.Ef, path: e }, { ...p.ju, path: e }, { ...p.Hk, path: e })
        }
        for (let a of e) {
          if ("access-other-devices" === a) {
            let e = t(c.h9)
            if (null == e || !(0, f.Z)({ remoteControlConnectionsState: e, slingshotEnabled: t(d.P, g.i2) })) continue
          }
          "remotes" !== a && "control-this-mac" !== a && s.push(b(a, i))
        }
        if (e.includes("control-this-mac")) {
          let e = t(u.n5, { enabled: !1 }).data?.mobileSetupCompleted
          ;(void 0 !== e && s.push(b("control-this-mac", i)), !0 === e && s.push(w(i), v(t(d.P, n.Qg))))
        }
        return s
      })
    function b(e, t) {
      let i = {
        "access-other-devices": m.otherDevices,
        "control-this-mac": "macOS" === t ? m.thisMac : m.thisPc,
        remotes: p.Ef.title,
        ssh: m.ssh,
        wsl: m.wsl,
      }
      return { section: "connections", path: (0, h.A)(e), id: `connections-${e}`, title: i[e] }
    }
    function w(e) {
      return {
        section: "connections",
        path: (0, h.A)("control-this-mac"),
        id: "connections-keep-computer-awake",
        title: "macOS" === e ? m.keepLiveMac : m.keepLivePc,
        description: m.keepLiveDescription,
      }
    }
    function v(e) {
      return {
        section: "connections",
        path: (0, h.A)("control-this-mac"),
        id: "connections-allow-device-connections",
        title: e ? m.allowConnections : m.allowDiscovery,
        description: e ? void 0 : m.allowDiscoveryDescription,
      }
    }
    i.d(t, {}, { CL: b, V4: y, XZ: v, Yi: w })
  },
  ly3T(e, t, i) {
    var s = i("niyd"),
      a = i("wBBm"),
      n = i("V6y6"),
      o = i("fo2r"),
      r = i("Zam4"),
      l = i("mdqK"),
      d = i("Dgwo"),
      c = i("B81s"),
      u = i("sLlu"),
      p = i("GaA7"),
      g = i("OWtl"),
      h = i("kfGJ"),
      f = i("WFY2"),
      m = i("rvFo")
    let y = ["browser-use-origin-state"],
      b = (0, o.RD)(g.u, () => ({
        queryKey: y,
        queryFn: () => R().read(),
        enabled: p.appServices?.browserUsePermissions != null,
        refetchOnMount: "always",
        staleTime: m.D.FIVE_SECONDS,
      })),
      w = (0, o.i1)(g.u, ({ hostId: e, consumer: t }, { get: i }) => {
        if (p.appServices?.browserUsePermissions == null) return "unsupported"
        let { data: s, isPending: a, isError: n } = "search" === t ? i(c.I2, e, { enabled: !1 }) : i(c.I2, e)
        return a
          ? "loading"
          : n || s?.configReadSucceeded !== !0
            ? "error"
            : Object.hasOwn(s.config, "browser_use")
              ? "supported"
              : "unsupported"
      }),
      v = (0, o.i1)(g.u, (e, { get: t }) => t(w, { hostId: e, consumer: "panel" })),
      M = (0, o.i1)(g.u, (e, { get: t }) => t(w, { hostId: e, consumer: "search" }))
    function k(e) {
      let t = p.appServices.browserUsePermissions
      if (null == t) throw Error("Browser Use permissions are not supported")
      return t.updateWebMcpEnabled(e)
    }
    function _(e) {
      return R().updateFullCdpAccessEnabled(e)
    }
    async function S(e) {
      try {
        let t = p.appServices?.browserPreferences
        if (null == t) throw Error("Browser preferences are not supported")
        await t.clearBrowsingData(e)
      } catch (e) {
        throw (f.v.error("Failed to clear browser browsing data", { safe: {}, sensitive: { error: e } }), e)
      }
    }
    function C(e) {
      f.v.error("Failed to update browser-use origin rules", { safe: {}, sensitive: { error: String(e) } })
    }
    function P(e) {
      return R().updateApprovalMode(e)
    }
    function A(e) {
      return R().updateChromeHistoryApprovalMode(e)
    }
    function D(e) {
      let t = p.appServices.browserUsePermissions
      if (null == t) throw Error("Browser Use permissions are not supported")
      return t.updateIabHistoryApprovalMode(e)
    }
    function T(e) {
      let { approvalMode: t, kind: i } = e
      return R().updateFileTransferApprovalMode(i, t)
    }
    function R() {
      let e = p.appServices.browserUsePermissions
      if (null == e) throw Error("Browser Use permissions are not supported")
      return e
    }
    i.d(
      t,
      {},
      {
        F1: v,
        Fy: function () {
          let e,
            t = (0, s.c)(2),
            i = (0, n.jE)()
          return (
            t[0] !== i
              ? ((e = {
                  mutationFn: T,
                  onSuccess: async () => {
                    await i.invalidateQueries({ queryKey: y })
                  },
                  onError: (e) => {
                    ;(f.v.error("Failed to update browser-use file transfer approval mode", {
                      safe: {},
                      sensitive: { error: e },
                    }),
                      i.invalidateQueries({ queryKey: y }))
                  },
                }),
                (t[0] = i),
                (t[1] = e))
              : (e = t[1]),
            (0, a.n)(e)
          )
        },
        Rg: b,
        Rn: async function (e, t, i, s) {
          if (i?.configReadSucceeded !== !0 || !Object.hasOwn(i.config, "browser_use"))
            throw Error("Browser Use user configuration is not supported")
          ;(await (0, d.V)(e, t).sendRequest("config/batchWrite", {
            edits: [(0, r.RO)(s)],
            filePath: i.configWriteTarget?.filePath ?? null,
            expectedVersion: null,
          }),
            await e.query.invalidate(c.I2, t))
        },
        YL: M,
        bU: S,
        e7: function () {
          let e,
            t = (0, s.c)(1)
          return (
            t[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = { mutationFn: S }), (t[0] = e)) : (e = t[0]),
            (0, a.n)(e)
          )
        },
        hY: function (e) {
          let t,
            i,
            n,
            r = (0, s.c)(9),
            { hostId: l } = e,
            c = (0, o.gh)(g.u),
            p = (0, u.B)()
          return (
            r[0] !== l || r[1] !== p || r[2] !== c
              ? ((t = async () => {
                  await Promise.all([p(y), (0, d.V)(c, l).clearPrewarmedThreads()])
                }),
                (r[0] = l),
                (r[1] = p),
                (r[2] = c),
                (r[3] = t))
              : (t = r[3]),
            r[4] !== p
              ? ((i = (e) => {
                  ;(f.v.error("Failed to update Browser Use full CDP access", {
                    safe: {},
                    sensitive: { error: String(e) },
                  }),
                    p(y))
                }),
                (r[4] = p),
                (r[5] = i))
              : (i = r[5]),
            r[6] !== t || r[7] !== i
              ? ((n = { mutationFn: _, onSuccess: t, onError: i }), (r[6] = t), (r[7] = i), (r[8] = n))
              : (n = r[8]),
            (0, a.n)(n)
          )
        },
        n7: function (e) {
          let t,
            i,
            f,
            m,
            b = (0, s.c)(12),
            w = void 0 === e ? h.fI : e,
            v = (0, o.gh)(g.u),
            M = (0, n.jE)(),
            k = (0, u.B)()
          return (
            b[0] !== w || b[1] !== M || b[2] !== v
              ? ((t = async (e) => {
                  let { updates: t, configUpdate: i } = e,
                    s = p.appServices.browserUsePermissions
                  if (null == s) throw Error("Browser Use site permissions are not supported")
                  let a = M.getQueryData([...c.Kj, w])
                  if (null != i) {
                    if (a?.readSucceeded !== !0 || !Object.hasOwn(a.response.config, "browser_use"))
                      throw Error("Browser Use user configuration is unavailable")
                    let e = (0, r.Yz)(a.response.config.browser_use, i)
                    if (e.length > 0) {
                      let i = (0, l.py)(a.response.layers),
                        n = null == i ? null : (0, l.rg)(i.name),
                        o = i?.config,
                        r = null == o || "object" != typeof o || Array.isArray(o) ? null : o.browser_use,
                        c = null == r || "object" != typeof r || Array.isArray(r) ? null : (r.origins ?? null),
                        u = null == i ? (a.response.config.browser_use?.origins ?? null) : c,
                        p = (0, d.V)(v, w),
                        g = await p.sendRequest("config/batchWrite", { edits: e, filePath: n, expectedVersion: null })
                      try {
                        return await s.updateOriginRules(t)
                      } catch (e) {
                        try {
                          await p.sendRequest("config/batchWrite", {
                            edits: [{ keyPath: "browser_use.origins", value: u, mergeStrategy: "replace" }],
                            filePath: n,
                            expectedVersion: g.version,
                          })
                        } catch (t) {
                          throw AggregateError([e, t], "Failed to restore Browser Use site permissions")
                        }
                        throw e
                      }
                    }
                  }
                  return s.updateOriginRules(t)
                }),
                (b[0] = w),
                (b[1] = M),
                (b[2] = v),
                (b[3] = t))
              : (t = b[3]),
            b[4] === Symbol.for("react.memo_cache_sentinel")
              ? ((i = { id: "browser-use-origin-rules" }), (b[4] = i))
              : (i = b[4]),
            b[5] !== w || b[6] !== k || b[7] !== M
              ? ((f = async (e, t, i) => {
                  let { configUpdate: s } = i
                  null != s ? await Promise.all([k(y), M.invalidateQueries({ queryKey: [...c.Kj, w] })]) : await k(y)
                }),
                (b[5] = w),
                (b[6] = k),
                (b[7] = M),
                (b[8] = f))
              : (f = b[8]),
            b[9] !== t || b[10] !== f
              ? ((m = { mutationFn: t, scope: i, onSettled: f, onError: C }), (b[9] = t), (b[10] = f), (b[11] = m))
              : (m = b[11]),
            (0, a.n)(m)
          )
        },
        pT: function () {
          let e,
            t = (0, s.c)(2),
            i = (0, u.B)()
          return (
            t[0] !== i
              ? ((e = {
                  mutationFn: k,
                  onSettled: async () => {
                    await i(y)
                  },
                }),
                (t[0] = i),
                (t[1] = e))
              : (e = t[1]),
            (0, a.n)(e)
          )
        },
        w7: function () {
          let e,
            t = (0, s.c)(2),
            i = (0, u.B)()
          return (
            t[0] !== i
              ? ((e = {
                  mutationFn: D,
                  onSuccess: async () => {
                    await i(y)
                  },
                  onError: (e) => {
                    ;(f.v.error("Failed to update IAB history approval mode", {
                      safe: {},
                      sensitive: { error: String(e) },
                    }),
                      i(y))
                  },
                }),
                (t[0] = i),
                (t[1] = e))
              : (e = t[1]),
            (0, a.n)(e)
          )
        },
        wL: function () {
          let e,
            t = (0, s.c)(2),
            i = (0, n.jE)()
          return (
            t[0] !== i
              ? ((e = {
                  mutationFn: P,
                  onSuccess: async () => {
                    await i.invalidateQueries({ queryKey: y })
                  },
                  onError: (e) => {
                    ;(f.v.error("Failed to update browser-use approval mode", { safe: {}, sensitive: { error: e } }),
                      i.invalidateQueries({ queryKey: y }))
                  },
                }),
                (t[0] = i),
                (t[1] = e))
              : (e = t[1]),
            (0, a.n)(e)
          )
        },
        yh: function () {
          let e,
            t = (0, s.c)(2),
            i = (0, n.jE)()
          return (
            t[0] !== i
              ? ((e = {
                  mutationFn: A,
                  onSuccess: async () => {
                    await i.invalidateQueries({ queryKey: y })
                  },
                  onError: (e) => {
                    ;(f.v.error("Failed to update browser-use history approval mode", {
                      safe: {},
                      sensitive: { error: e },
                    }),
                      i.invalidateQueries({ queryKey: y }))
                  },
                }),
                (t[0] = i),
                (t[1] = e))
              : (e = t[1]),
            (0, a.n)(e)
          )
        },
      },
    )
  },
  dWmd(e, t, i) {
    var s = i("fo2r"),
      a = i("GaA7"),
      n = i("q77y"),
      o = i("OWtl"),
      r = i("rvFo")
    let l = Promise.resolve(),
      d = (0, s.RD)(o.u, () => ({
        queryFn: ({ signal: e }) => (0, n.P)(a.appServices.computerUseSettings.getAppApprovals(), e),
        queryKey: ["computer-use-app-approvals"],
        refetchOnMount: "always",
        refetchOnWindowFocus: !0,
        staleTime: r.D.ONE_MINUTE,
      })),
      c = (0, s.RD)(o.u, () => ({
        queryFn: ({ signal: e }) => (0, n.P)(a.appServices.computerUseSettings.getMessagesReadDecisions(), e),
        queryKey: ["messages-read-decisions"],
        refetchOnMount: "always",
        refetchOnWindowFocus: !0,
        staleTime: r.D.ONE_MINUTE,
      })),
      u = (0, s.RD)(o.u, () => ({
        queryFn: ({ signal: e }) => (0, n.P)(a.appServices.computerUseSettings.getMessagesSendApprovals(), e),
        queryKey: ["messages-send-approvals"],
        refetchOnMount: "always",
        refetchOnWindowFocus: !0,
        staleTime: r.D.ONE_MINUTE,
      })),
      p = (0, s.RD)(o.u, () => ({
        queryFn: ({ signal: e }) => (0, n.P)(a.appServices.computerUseSettings.getSoundMode(), e),
        queryKey: ["computer-use-sound-mode"],
        refetchOnMount: "always",
        refetchOnWindowFocus: !0,
        staleTime: r.D.FIVE_SECONDS,
      })),
      g = (0, s.RD)(o.u, () => ({
        queryFn: ({ signal: e }) => (0, n.P)(a.appServices.computerUseSettings.getLockedUseState(), e),
        queryKey: ["locked-computer-use"],
        refetchOnMount: "always",
        refetchOnWindowFocus: !0,
        staleTime: r.D.FIVE_SECONDS,
      }))
    i.d(
      t,
      {},
      {
        Ks: c,
        Nu: async function (e, t, i) {
          return (0, n.P)(a.appServices.computerUseSettings.setMessagesReadDecision(e, t, i))
        },
        OJ: d,
        SW: async function (e) {
          return (0, n.P)(a.appServices.computerUseSettings.removeMessagesSendApproval(e))
        },
        WP: g,
        XF: p,
        Xo: async function (e) {
          return (0, n.P)(a.appServices.computerUseSettings.setMessagesReadAccessPolicy(e))
        },
        Y3: async function (e) {
          return (0, n.P)(a.appServices.computerUseSettings.setMessagesSendAllowAllChats(e))
        },
        Zw: async function (e) {
          return (0, n.P)(a.appServices.computerUseSettings.removeAppApproval(e))
        },
        _o: async function (e) {
          return (0, n.P)(a.appServices.computerUseSettings.setLockedUseEnabled(e))
        },
        rX: u,
        xx: async function (e) {
          return (0, n.P)(a.appServices.computerUseSettings.removeMessagesReadDecision(e))
        },
        yk: async function (e, t) {
          let i = l.then(() => (t.throwIfAborted(), (0, n.P)(a.appServices.computerUseSettings.searchMessagesChats(e))))
          l = i.then(
            () => void 0,
            () => void 0,
          )
          let s = await i
          return (t.throwIfAborted(), s)
        },
        zz: async function (e) {
          return (0, n.P)(a.appServices.computerUseSettings.setSoundMode(e))
        },
      },
    )
  },
  gXMe(e, t, i) {
    var s = i("RqCy"),
      a = i("ChYf"),
      n = i("OiCI"),
      o = i("SPnB"),
      r = i("OWtl"),
      l = i("O666")
    let d = (0, s.Ee)(r.u, (e, { get: t }) =>
      e.derived$(null, () => {
        if (
          !t(l.H$, { layer: "3845962714", parameter: "dictation_custom_dictionary_enabled", disableExposureLog: !0 }) ||
          !t(a.G, { name: "dictation.composer" }).isCapable
        )
          return null
        let e = t(n.Sk),
          i = t(o.chatGptAuthenticatedUserId$)
        return null == e || e !== t(o.chatGptAuthenticatedAccountId$) || null == i ? null : { accountId: e, userId: i }
      }),
    )
    i.d(t, {}, { $: d })
  },
  ZpNr(e, t, i) {
    var s = i("meUz"),
      a = i("mdqK"),
      n = i("ASxG"),
      o = i("Dgwo"),
      r = i("B81s"),
      l = i("vTR8")
    let d = n.Ikc({
      data: n.Ikc({ reason: n.k5n(["gcloudNotInstalled", "credentialFileInvalid", "authCommandFailed"]) }),
    })
    class c extends Error {
      reason
      constructor(e) {
        ;(super(e), (this.reason = e))
      }
    }
    async function u(e, t, i, s) {
      try {
        let a = void 0 === s ? await (0, r.dG)(e, e.queryClient, t) : s,
          n = await (0, o.V)(e, t).sendRequest("config/batchWrite", {
            edits: i,
            filePath: a?.filePath ?? null,
            expectedVersion: a?.expectedVersion ?? null,
            reloadUserConfig: !1,
          })
        if (null != n.overriddenMetadata) throw new c("managed")
      } catch (e) {
        if (e instanceof c) throw e
        throw new c("save")
      }
    }
    i.d(
      t,
      {},
      {
        Ix: async function (e, t, i, s, { response: a, requirements: n, authMode: o }) {
          let d = (0, l.Ay)(a, n, o),
            p = d.find((e) => e.id === i)
          if (null == p || p.managed || p.external) throw new c("managed")
          let g = []
          if ((n?.modelProvider ?? a.config.model_provider) === i) {
            if ((0, l.eL)(a, n)) throw new c("managed")
            if (null == s || s === i || ("openai" !== s && !d.some((e) => e.id === s))) throw new c("save")
            g.push({ keyPath: "model_provider", value: s, mergeStrategy: "replace" })
          }
          ;(g.push({ keyPath: (0, l.a2)(i), value: null, mergeStrategy: "replace" }),
            await u(e, t, g, (0, r.uy)(a.layers)))
        },
        QB: async function (e, t) {
          let i = (0, o.V)(e, t),
            [s, { requirements: a }, n] = await Promise.all([
              i.sendRequest("config/read", { includeLayers: !0, cwd: null }),
              i.sendRequest("configRequirements/read", void 0),
              i.getAuthMethod(),
            ])
          return { response: s, requirements: a, authMode: n }
        },
        S8: c,
        Wo: u,
        rr: async function (e, t) {
          try {
            return await (0, o.V)(e, t).sendRequest("account/bedrock/discover", {})
          } catch (e) {
            if ((0, s.Rg6)(e, "account/bedrock/discover")) return null
            throw e
          }
        },
        uL: async function (e, t, i, s, n, p) {
          let { response: g, authMode: h, requirements: f } = n,
            m = f?.modelProvider ?? g.config.model_provider ?? "openai",
            y =
              i ??
              ("custom" === s.type
                ? (0, l.BE)(
                    [...Object.keys((0, l.YV)(g.config.model_providers)), ...Object.keys((0, l.YV)(f?.modelProviders))],
                    s.name,
                  )
                : s.type),
            b = (0, o.V)(e, t)
          if ("gcp" === s.type) {
            let e = {
              projectId: s.gcp.projectId.trim(),
              location: s.gcp.location?.trim() || null,
              credentialFile: ("credentialFile" === s.auth && s.gcp.credentialFile?.trim()) || null,
            }
            if ("credentialFile" === s.auth && null == e.credentialFile) throw new c("credentialFileInvalid")
            if (p || "gcp" === m)
              try {
                await b.sendRequest("account/gcp/setup", e)
              } catch (t) {
                let e = d.safeParse(t)
                throw new c(e.success ? e.data.data.reason : "save")
              }
            else
              await b.sendRequest("modelProvider/config/write", {
                settings: { type: "gcp", providerId: "gcp", ...e, location: e.location ?? "global" },
              })
            return "gcp" === m
          }
          let w = (0, l.PT)(s.type) && ("apiKey" === s.auth || "accessKeys" === s.auth),
            v =
              (0, l.PT)(s.type) &&
              (p || m === y) &&
              "environment" === s.auth &&
              ("bedrockApiKey" === h || "bedrockAccessKeys" === h)
          if (w && !p) throw new c("save")
          ;(w || v) &&
            (await (async function (e, t) {
              let i = (0, o.V)(e, t),
                s = null
              do {
                let e = await i.sendRequest("thread/loaded/list", { cursor: s, limit: 100 })
                if (
                  (
                    await Promise.all(
                      e.data.map((e) => i.sendRequest("thread/read", { threadId: e, includeTurns: !1 })),
                    )
                  ).some(({ thread: e }) => "active" === e.status.type)
                )
                  throw new c("busy")
                s = e.nextCursor
              } while (null != s)
            })(e, t))
          let M = (0, l.Ic)(y, s)
          if (
            (!p || m === y || w || v || M.push({ keyPath: "model_provider", value: y, mergeStrategy: "replace" }),
            await u(e, t, M, (0, r.uy)(g.layers)),
            w)
          ) {
            "apiKey" === s.auth
              ? await b.sendRequest("account/login/start", {
                  type: "amazonBedrock",
                  apiKey: s.apiKey,
                  region: s.region.trim(),
                })
              : await b.sendRequest("account/login/start", {
                  type: "amazonBedrockAccessKeys",
                  accessKeyId: s.accessKeyId,
                  secretAccessKey: s.secretAccessKey,
                  sessionToken: s.sessionToken.trim() || null,
                  region: s.region.trim(),
                })
            let i = [...(0, l.Ic)(y, s), { keyPath: "model_provider", value: y, mergeStrategy: "replace" }]
            ;("amazon-bedrock" !== y &&
              i.push({
                keyPath: "model_providers.amazon-bedrock",
                value: (0, l.YV)((0, l.YV)((0, a.py)(g.layers)?.config).model_providers)["amazon-bedrock"] ?? null,
                mergeStrategy: "replace",
              }),
              await u(e, t, i))
          } else
            v &&
              (await b.sendRequest("account/logout", void 0),
              await u(e, t, [
                {
                  keyPath: "model_providers",
                  value: (0, l.YV)((0, a.py)(g.layers)?.config).model_providers ?? {},
                  mergeStrategy: "replace",
                },
                ...(0, l.Ic)(y, s),
                { keyPath: "model_provider", value: p ? y : g.config.model_provider, mergeStrategy: "replace" },
              ]))
          return w || v || m === y
        },
      },
    )
  },
  vcKR(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("OWtl"),
      o = i("ZpNr")
    let r = (0, s.vU)(n.u, (e, { scope: t }) => ({
        queryKey: ["config", "gateways", e],
        staleTime: 1e4,
        retry: !1,
        queryFn: () => (0, o.QB)(t, e),
      })),
      l = (0, a.YK)({
        openAI: { id: "settings.gateways.provider.openai", defaultMessage: "OpenAI" },
        gateways: { id: "settings.gateways.list.heading", defaultMessage: "Provider & Gateway" },
      }),
      d = {
        openAI: { section: "gateways", id: "openai-model-provider", title: l.openAI },
        gateways: { section: "gateways", id: "configured-model-gateways", title: l.gateways },
      },
      c = (0, s.i1)(n.u, (e, { get: t }) => (null == t(r, e, { enabled: !1 }).data ? [] : Object.values(d)))
    i.d(t, {}, { $g: d, fU: c, oj: r })
  },
  I2Kw(e, t, i) {
    var s = i("RqCy"),
      a = i("SPnB"),
      n = i("yGJW"),
      o = i("GaA7"),
      r = i("q77y"),
      l = i("OWtl"),
      d = i("Slyv"),
      c = i("ppOJ"),
      u = i("rvFo")
    i("mpID")
    let p = ["vscode", "global-dictation-hotkey-state"],
      g = (0, s.RD)(l.u, ({ get: e }) => {
        let t = e(a.PO),
          i = t.authenticatedAccountId,
          s = t.authenticatedUserId
        return {
          enabled: null != o.appServices.dictationHistory && null != i && null != s,
          queryFn: async () => {
            let e = await o.appServices.dictationHistory?.list()
            return null == e
              ? (e ?? null)
              : { items: e.items.filter((e) => e.ownerAccountId === i && e.ownerUserId === s) }
          },
          queryKey: ["dictation-history", i, s],
          refetchOnMount: "always",
          refetchOnWindowFocus: !0,
          staleTime: u.D.FIVE_SECONDS,
        }
      }),
      h = (0, s.RD)(l.u, () => ({
        queryKey: p,
        queryFn: async ({ signal: e }) => {
          let t = o.appServices.globalDictationHotkeys?.read()
          return null == t ? { supported: !1, configuredHotkey: null, configuredToggleHotkey: null } : (0, r.P)(t, e)
        },
        staleTime: u.D.FIVE_SECONDS,
      })),
      f = (0, s.RD)(l.u, () => ({
        queryKey: ["global-dictation-setup"],
        enabled: null != o.appServices.globalDictationSetup,
        queryFn: async () => (await o.appServices.globalDictationSetup?.getState()) ?? null,
        staleTime: 0,
        retry: !1,
        refetchOnWindowFocus: !0,
      }))
    i.d(
      t,
      {},
      {
        Am: async function (e, { id: t, durationMs: i }) {
          let s,
            a = o.appServices.dictationHistory
          if (null == a) throw Error("Dictation history is unavailable")
          let {
            audio: r,
            dictationSessionId: l,
            language: u,
            mimeType: p,
            productSurface: h,
            owner: f,
          } = await a.readAudio({ id: t })
          if (null == f) throw Error("Dictation recording owner is unavailable")
          let m = (0, c.M6)({
            dictationSessionId: l ?? t,
            isRetry: !0,
            productSurface: h,
            surface: "global" === h ? "global" : "composer",
          })
          try {
            let e = new Blob([r], { type: p })
            if (
              ((s = (await (0, d.$)(e, { durationMs: i, language: u, expectedIdentity: f })).text.trim()),
              0 === s.length)
            )
              throw Error("Dictation recording returned an empty transcript")
          } catch (e) {
            throw (m.performance.fail("transcription_failed"), e)
          }
          ;((0, c.bE)(e.get(n.YV), m, s),
            m.performance.end(),
            await a.setTranscript({ id: t, text: s }),
            await e.query.invalidate(g))
        },
        IQ: async function (e, t) {
          let i = o.appServices.dictationHistory
          null != i && (await i.delete({ id: t }), await e.query.invalidate(g))
        },
        N6: f,
        b8: async function (e) {
          if (null == o.appServices.globalDictationHotkeys)
            throw Error("Global dictation hotkeys are unavailable on this host")
          return (0, r.P)(o.appServices.globalDictationHotkeys.set(e))
        },
        hg: "global-dictation-hotkey",
        id: h,
        se: g,
        t6: async function (e) {
          await o.appServices.dictationHistory?.download({ id: e })
        },
        yI: function (e) {
          return e?.supported !== !1
        },
        zJ: async function (e) {
          let t = o.appServices.dictationHistory
          if (null == t) throw Error("Dictation history is unavailable")
          let { audio: i, mimeType: s } = await t.readAudio({ id: e })
          return new Blob([i], { type: s })
        },
      },
    )
  },
  jZio(e, t, i) {
    var s = i("fo2r"),
      a = i("SPnB"),
      n = i("OFP1"),
      o = i("OWtl"),
      r = i("RlnO")
    let l = (0, s.un)(o.u, ({ get: e }) => e(n.ph)),
      d = (0, s.un)(o.u, ({ get: e }) => (e(a.f4) ? e(r.t).status : "denied"))
    i.d(t, {}, { E: l, g: d })
  },
  LDf7(e, t, i) {
    var s = i("SPnB"),
      a = i("Kwur"),
      n = i("eShZ")
    function o(e, t) {
      return ["orbit-cloud-browser-cookies", e, t]
    }
    function r(e, t, i) {
      if (e.get(s.chatGptAuthenticatedAccountId$) !== t || e.get(s.o8) !== i)
        throw new DOMException("Account changed", "AbortError")
    }
    i.d(
      t,
      {},
      {
        WB: function (e) {
          return n.FetchError.hasStatus(e, 404) && "orbit_cookie_target_unavailable" === e.errorCode
        },
        eb: function (e, t, i) {
          let s = () => r(e, t, i)
          return {
            queryKey: o(t, i),
            enabled: null != t && null != i,
            queryFn: async ({ signal: e }) => {
              if (null == t || null == i) throw new DOMException("Account unavailable", "AbortError")
              let n = await a.Request.safeGet("/flora/browser/cookies", {
                parameters: { query: { surface: "Orbit" } },
                additionalHeaders: { "ChatGPT-Account-Id": t },
                expectedIdentity: { accountId: t, userId: i },
                expectedErrorStatuses: [403, 404, 409],
                assertRequestCurrent: s,
                signal: e,
                retry: !1,
              })
              if ((e.throwIfAborted(), s(), null == n.target)) throw Error("Cookie target missing")
              return n
            },
            staleTime: 0,
            gcTime: 0,
            retry: !1,
          }
        },
        l8: function (e, t, i, s, n) {
          let l = o(i, s),
            d = () => r(e, i, s)
          return {
            mutationFn: async () => {
              if ((await t.cancelQueries({ queryKey: l }), d(), null == n || null == i || null == s))
                throw new DOMException("Cookie target unavailable", "AbortError")
              await a.Request.safeDelete("/agent/browser_context", {
                parameters: { query: { surface: "Orbit", ...n } },
                additionalHeaders: { "ChatGPT-Account-Id": i },
                expectedIdentity: { accountId: i, userId: s },
                expectedErrorStatuses: [403, 404, 409],
                assertRequestCurrent: d,
                retry: !1,
              })
            },
            onSettled: () => t.invalidateQueries({ queryKey: l }),
            retry: !1,
          }
        },
      },
    )
  },
  RrU9(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("SPnB"),
      o = i("g2p6"),
      r = i("GaA7"),
      l = i("OWtl"),
      d = i("jBHQ"),
      c = i("uxIz"),
      u = i("v1ut"),
      p = i("xd6B")
    let g = (0, a.YK)({
        defaultManager: { id: "settings.passwords.default.label", defaultMessage: "Default password manager" },
        onePassword: { id: "settings.chatGpt.cloudBrowser.credentials.provider", defaultMessage: "1Password" },
      }),
      h = {
        defaultManager: { section: "passwords", id: "passwords-default-manager", title: g.defaultManager },
        onePassword: { section: "passwords", id: "passwords-one-password", title: g.onePassword },
      },
      f = { section: "passwords", id: "saved-password-search", title: c.N.title, keywords: [g.onePassword] },
      m = (0, s.un)(l.u, ({ get: e }) => {
        let t = []
        return (
          r.appServices?.passwordSync != null && e(d.P, "2736341695") && t.push(p.B),
          e(n.f4) &&
            null != e(o.Sk) &&
            e(d.P, c.$) &&
            ((0, u.hA)(e(u.yq, { enabled: !1 }).data)
              ? t.push(...Object.values(h))
              : (e(d.P, "2244853012") || e(d.P, "773593381")) && t.push(f)),
          t
        )
      })
    i.d(t, {}, { M5: f, bb: h, mQ: m })
  },
  xd6B(e, t, i) {
    let s = {
      section: "passwords",
      id: "passwords-native-sync",
      title: (0, i("H5Qk").zR)({ id: "settings.passwordSync.title", defaultMessage: "Password sync" }),
    }
    i.d(t, {}, { B: s })
  },
  FjAZ(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("SPnB"),
      o = i("OAko"),
      r = i("OWtl"),
      l = i("jBHQ"),
      d = i("nBky")
    let c = {
        section: "profile",
        id: "profile-edit",
        title: (0, a.zR)({ id: "profile.editProfileLabel", defaultMessage: "Edit profile" }),
      },
      u = (0, s.vU)(r.u, ({ accountId: e, userId: t }, { get: i }) => {
        let s = (0, o.F7)(i(o.LI, { enabled: !1 }).data)
        return (0, d.Pc)(e, t, void 0, !1, void 0, void 0, {
          includeSearchVisibility: s?.id === e && "personal" === s.structure,
          metadataOnly: i(l.P, "2399316437"),
        })
      }),
      p = (0, s.un)(r.u, ({ get: e }) => {
        let t = e(n.PO)
        if (t.authLoading || "chatgpt" !== t.authMethod || null == t.authenticatedAccountId || null == t.userId)
          return []
        let i = e(u, { accountId: t.authenticatedAccountId, userId: t.userId }, { enabled: !1 })
        return i.data?.is_self === !0 ? [c] : []
      })
    i.d(t, {}, { E: p, M: c })
  },
  xASy(e, t, i) {
    var s = i("mdqK"),
      a = i("XHhS"),
      n = i("AjxG")
    let o = [
        { value: "on-request", label: a.z.onRequest, description: n.i.onRequestDescription },
        { value: "never", label: a.z.never, description: n.i.neverDescription },
      ],
      r = [
        { value: "on-failure", label: a.z.onFailure },
        { value: "untrusted", label: a.z.untrusted },
      ],
      l = [
        { value: "read-only", label: a.z.readOnly, description: "Can read files, but cannot edit them" },
        {
          value: "workspace-write",
          label: a.z.workspaceWrite,
          description: "Can edit files, but only in this workspace",
        },
        { value: "danger-full-access", label: a.z.fullAccess, description: "Can edit files outside this workspace" },
      ],
      d = [
        { value: "disabled", label: a.z.webSearchDisabled, description: a.z.webSearchDisabledDescription },
        { value: "cached", label: a.z.webSearchCached, description: a.z.webSearchCachedDescription },
        { value: "indexed", label: a.z.webSearchIndexed, description: a.z.webSearchIndexedDescription },
        { value: "live", label: a.z.webSearchLive, description: a.z.webSearchLiveDescription },
      ],
      c = [
        { value: null, label: a.z.modelDefault, description: null },
        { value: "low", label: a.z.modelVerbosityLow, description: a.z.modelVerbosityLowDescription },
        { value: "medium", label: a.z.modelVerbosityMedium, description: a.z.modelVerbosityMediumDescription },
        { value: "high", label: a.z.modelVerbosityHigh, description: a.z.modelVerbosityHighDescription },
      ],
      u = [
        { value: "auto", label: a.z.reasoningSummaryAuto, description: a.z.reasoningSummaryAutoDescription },
        { value: "concise", label: a.z.reasoningSummaryConcise, description: a.z.reasoningSummaryConciseDescription },
        {
          value: "detailed",
          label: a.z.reasoningSummaryDetailed,
          description: a.z.reasoningSummaryDetailedDescription,
        },
        { value: "none", label: a.z.reasoningSummaryNone, description: a.z.reasoningSummaryNoneDescription },
      ]
    i.d(
      t,
      {},
      {
        $d: u,
        PU: o,
        f$: r,
        jp: c,
        n9: l,
        ov: function (e, t) {
          let i = (0, s.b6)({ allowedModes: e?.allowedWebSearchModes ?? null, appServerVersion: t })
          return {
            approvalOptions: o.filter(
              (t) => e?.allowedApprovalPolicies == null || e.allowedApprovalPolicies.includes(t.value),
            ),
            sandboxOptions: l.filter((t) => e?.allowedSandboxModes == null || e.allowedSandboxModes.includes(t.value)),
            webSearchOptions: d.filter((e) => i.includes(e.value)),
          }
        },
      },
    )
  },
  QMAr(e, t, i) {
    var s = i("fo2r"),
      a = i("mdqK"),
      n = i("H5Qk"),
      o = i("Biv6"),
      r = i("OFP1"),
      l = i("eXbv"),
      d = i("PfPw"),
      c = i("zEV5"),
      u = i("B81s"),
      p = i("uppa"),
      g = i("xS4d"),
      h = i("GaA7"),
      f = i("OWtl"),
      m = i("ndjw")
    i("G5p6")
    var y = i("kfGJ"),
      b = i("jBHQ"),
      w = i("v2mk"),
      v = i("pyOZ"),
      M = i("tzYO"),
      k = i("xASy"),
      _ = i("XHhS"),
      S = i("K9wN")
    let C = { section: "agent", searchParams: { mode: "codex", configScope: "user" } },
      P = {
        scope: {
          section: "agent",
          id: "agent-config-scope",
          title: (0, n.zR)({ id: "settings.agent.configuration.scope.label", defaultMessage: "Configuration scope" }),
          keywords: [_.z.agentConfig],
        },
        customPermissions: {
          ...C,
          id: "agent-custom-permissions",
          title: (0, n.zR)({
            id: "settings.agent.configuration.customPermissions.label",
            defaultMessage: "Show custom permission options",
          }),
          description: (0, n.zR)({
            id: "settings.agent.configuration.customPermissions.descriptionWithHost",
            defaultMessage:
              "Show advanced permission settings and add Custom to the permissions menu when available. Applies to {hostName} only.",
          }),
          descriptionSearchValues: { hostName: "" },
        },
        approval: {
          ...C,
          id: "agent-approval-policy",
          title: _.z.approvalPolicy,
          description: (0, n.zR)({
            id: "settings.agent.configuration.approval.definition",
            defaultMessage: "Choose when ChatGPT asks for approval",
          }),
        },
        sandbox: {
          ...C,
          id: "agent-sandbox",
          title: _.z.sandboxSettings,
          description: (0, n.zR)({
            id: "settings.agent.configuration.sandbox.definition",
            defaultMessage: "Choose how much ChatGPT can do when running commands",
          }),
        },
        network: {
          ...C,
          id: "agent-network-access",
          title: _.z.networkAccess,
          description: (0, n.zR)({
            id: "settings.agent.configuration.network.definition",
            defaultMessage: "Allow network access when the sandbox is set to workspace write",
          }),
        },
        webSearch: {
          ...C,
          id: "agent-web-search",
          title: _.z.webSearch,
          description: (0, n.zR)({
            id: "settings.agent.configuration.webSearch.definition",
            defaultMessage: "Choose how ChatGPT accesses the web",
          }),
        },
        modelVerbosity: {
          ...C,
          id: "agent-model-verbosity",
          title: _.z.modelVerbosity,
          options: k.jp.map(({ label: e }) => e),
          description: (0, n.zR)({
            id: "settings.agent.configuration.modelVerbosity.definition",
            defaultMessage: "Choose how much detail ChatGPT includes in responses",
          }),
        },
        modelPicker: {
          ...C,
          id: "agent-model-picker",
          title: (0, n.zR)({ id: "settings.agent.modelPicker", defaultMessage: "Models" }),
          description: (0, n.zR)({
            id: "settings.agent.modelPicker.description",
            defaultMessage: "Choose models for the composer on this device",
          }),
        },
        reasoningSummary: {
          ...C,
          id: "agent-reasoning-summary",
          title: _.z.reasoningSummary,
          options: k.$d.map(({ label: e }) => e),
          description: (0, n.zR)({
            id: "settings.agent.configuration.reasoningSummary.definition",
            defaultMessage: "Choose how ChatGPT summarizes its reasoning",
          }),
        },
        configToml: {
          section: "agent",
          id: "agent-config-toml",
          title: (0, n.zR)({ id: "settings.agent.configuration.configToml", defaultMessage: "config.toml" }),
          description: (0, n.zR)({
            id: "settings.agent.configuration.configToml.description",
            defaultMessage: "Edit your config to customize agent behavior",
          }),
        },
        openConfigToml: _.a,
        enableDependencies: {
          ...C,
          id: "agent-enable-dependencies",
          title: _.z.codexDependencies,
          description: (0, n.zR)({
            id: "settings.agent.dependencies.enabled.description",
            defaultMessage: "Allow ChatGPT to install and expose bundled Node.js and Python tools",
          }),
        },
        diagnoseDependencies: {
          ...C,
          id: "agent-diagnose-dependencies",
          title: _.z.diagnoseWorkspaceDependencies,
          description: (0, n.zR)({
            id: "settings.agent.dependencies.diagnose.description",
            defaultMessage: "Checks the current bundle and records diagnostic logs",
          }),
        },
        reinstallDependencies: {
          ...C,
          id: "agent-reinstall-dependencies",
          title: _.z.resetWorkspaceDependencies,
          description: (0, n.zR)({
            id: "settings.agent.dependencies.reset.description",
            defaultMessage: "Downloads a fresh bundle, installs it, and reloads tools",
          }),
        },
      },
      A = (0, s.i1)(f.u, (e, { get: t }) => {
        if (!t(c.Ax, e)) return "unavailable"
        if ("host" !== t(v.gS)) return "loading"
        let i = t(c.lt, e)
        return null == i ? "loading" : "hidden" === i ? "disabled" : "enabled"
      }),
      D = (0, s.i1)(f.u, (e, { get: t }) => {
        let i = t(r.Xr)
        if (!i && t(M.v8)) return []
        let s = i
          ? (function (e, t) {
              let i = e(A, t),
                s = (0, w.E)(i, "unavailable", "enabled"),
                n = e(u.b9, { hostId: t }, { enabled: !1 }),
                r = null == n.data ? null : (0, k.ov)(n.data.requirements, e(o.B0, t)),
                l = [
                  P.scope,
                  ...((0, w.E)(i, "enabled", "disabled") ? [P.customPermissions] : []),
                  ...(s
                    ? [
                        { ...P.approval, options: r?.approvalOptions.map(({ label: e }) => e) },
                        { ...P.sandbox, options: r?.sandboxOptions.map(({ label: e }) => e) },
                      ]
                    : []),
                  { ...P.webSearch, options: r?.webSearchOptions.map(({ label: e }) => e) },
                  P.modelVerbosity,
                  P.reasoningSummary,
                  P.openConfigToml,
                ]
              if (s) {
                let i = "local" === t ? e(m.pY) : null,
                  s = e(p.uV, { hostId: t, cwd: i }, { enabled: !1 }).data
                null != s && I(R((0, a.py)(s.layers)?.config ?? null), s.config.sandbox_mode) && l.push(P.network)
              }
              return l
            })(t, e)
          : []
        if (t(b.P, l.D)) {
          let i = t(d.mO)
          null != T(i?.id === e ? i : (0, y.vR)(e, [...(t(g.EP) ?? []), ...(t(g.K) ?? []), ...(t(g.Zr) ?? [])]), !0) &&
            s.push(P.enableDependencies, P.diagnoseDependencies, P.reinstallDependencies)
        }
        return [...s, ...t(S.Hb, e)]
      })
    function T(e, t) {
      return t && "local" === e.kind ? (h.appServices.primaryRuntime ?? null) : null
    }
    function R(e) {
      if (null == e || "object" != typeof e || Array.isArray(e)) return null
      let t = e.sandbox_mode
      return (0, w.E)(t, "read-only", "workspace-write", "danger-full-access") ? t : null
    }
    function I(e, t) {
      return (e ?? t) === "workspace-write"
    }
    i.d(t, {}, { Q5: I, h6: A, uf: D, uk: P, ul: R, wi: T })
  },
  XHhS(e, t, i) {
    var s = i("H5Qk")
    let a = (0, s.YK)({
        customConfig: { id: "settings.agent.customConfig.sectionTitle", defaultMessage: "Custom config.toml settings" },
        agentConfig: { id: "settings.agent.configuration.scope.sectionTitle", defaultMessage: "Agent config" },
        agentDefaults: { id: "settings.agent.agentDefaults.sectionTitle", defaultMessage: "Agent defaults" },
        projectConfig: { id: "settings.agent.configuration.scope.projectGroup", defaultMessage: "Project config" },
        globalConfig: { id: "settings.agent.configuration.scope.globalGroup", defaultMessage: "Global config" },
        userConfig: { id: "settings.agent.configuration.scope.user", defaultMessage: "User config" },
        adminConfig: { id: "settings.agent.configuration.scope.managed", defaultMessage: "Admin config" },
        managedConfigNoFile: {
          id: "settings.agent.configuration.scope.managedConfigNoFile",
          defaultMessage: "This configuration doesn\u2019t have a file to open",
        },
        approvalPolicy: { id: "settings.agent.configuration.approval.label", defaultMessage: "Approval policy" },
        untrusted: { id: "settings.agent.configuration.approval.option.untrusted", defaultMessage: "Untrusted" },
        onFailure: { id: "settings.agent.configuration.approval.option.onFailure", defaultMessage: "On failure" },
        onRequest: { id: "settings.agent.configuration.approval.option.onRequest", defaultMessage: "On request" },
        never: { id: "settings.agent.configuration.approval.option.never", defaultMessage: "Never ask for approval" },
        sandboxSettings: { id: "settings.agent.configuration.sandbox.label", defaultMessage: "Sandbox settings" },
        readOnly: { id: "settings.agent.configuration.sandbox.option.readOnly", defaultMessage: "Read only" },
        workspaceWrite: {
          id: "settings.agent.configuration.sandbox.option.workspaceWrite",
          defaultMessage: "Workspace write",
        },
        fullAccess: { id: "settings.agent.configuration.sandbox.option.fullAccess", defaultMessage: "Full access" },
        networkAccess: { id: "settings.agent.configuration.network.label", defaultMessage: "Allow network access" },
        webSearch: { id: "settings.agent.configuration.webSearch.label", defaultMessage: "Web search" },
        webSearchDisabled: { id: "settings.agent.configuration.webSearch.option.disabled", defaultMessage: "Disabled" },
        webSearchDisabledDescription: {
          id: "settings.agent.configuration.webSearch.option.disabled.description",
          defaultMessage: "Don't allow web search",
        },
        webSearchCached: { id: "settings.agent.configuration.webSearch.option.cached", defaultMessage: "Cached" },
        webSearchCachedDescription: {
          id: "settings.agent.configuration.webSearch.option.cached.description",
          defaultMessage: "Use OpenAI's maintained search index",
        },
        webSearchIndexed: { id: "settings.agent.configuration.webSearch.option.indexed", defaultMessage: "Indexed" },
        webSearchIndexedDescription: {
          id: "settings.agent.configuration.webSearch.option.indexed.description",
          defaultMessage: "Allow indexed external web access",
        },
        webSearchLive: { id: "settings.agent.configuration.webSearch.option.live", defaultMessage: "Live" },
        webSearchLiveDescription: {
          id: "settings.agent.configuration.webSearch.option.live.description",
          defaultMessage: "Allow unrestricted, current web access",
        },
        modelVerbosity: { id: "settings.agent.configuration.modelVerbosity.label", defaultMessage: "Output detail" },
        modelVerbosityLow: { id: "settings.agent.configuration.modelVerbosity.option.low", defaultMessage: "Low" },
        modelVerbosityLowDescription: {
          id: "settings.agent.configuration.modelVerbosity.option.low.description",
          defaultMessage: "Keep responses concise",
        },
        modelVerbosityMedium: {
          id: "settings.agent.configuration.modelVerbosity.option.medium",
          defaultMessage: "Medium",
        },
        modelVerbosityMediumDescription: {
          id: "settings.agent.configuration.modelVerbosity.option.medium.description",
          defaultMessage: "Balance detail and brevity",
        },
        modelVerbosityHigh: { id: "settings.agent.configuration.modelVerbosity.option.high", defaultMessage: "High" },
        modelVerbosityHighDescription: {
          id: "settings.agent.configuration.modelVerbosity.option.high.description",
          defaultMessage: "Include more detail in responses",
        },
        modelDefault: { id: "settings.agent.configuration.modelDefault", defaultMessage: "Model default" },
        reasoningSummary: {
          id: "settings.agent.configuration.reasoningSummary.label",
          defaultMessage: "Reasoning summary",
        },
        reasoningSummaryAuto: {
          id: "settings.agent.configuration.reasoningSummary.option.auto",
          defaultMessage: "Auto",
        },
        reasoningSummaryAutoDescription: {
          id: "settings.agent.configuration.reasoningSummary.option.auto.description",
          defaultMessage: "Let the model choose the summary detail",
        },
        reasoningSummaryConcise: {
          id: "settings.agent.configuration.reasoningSummary.option.concise",
          defaultMessage: "Concise",
        },
        reasoningSummaryConciseDescription: {
          id: "settings.agent.configuration.reasoningSummary.option.concise.description",
          defaultMessage: "Show a brief reasoning summary",
        },
        reasoningSummaryDetailed: {
          id: "settings.agent.configuration.reasoningSummary.option.detailed",
          defaultMessage: "Detailed",
        },
        reasoningSummaryDetailedDescription: {
          id: "settings.agent.configuration.reasoningSummary.option.detailed.description",
          defaultMessage: "Show a more detailed reasoning summary",
        },
        reasoningSummaryNone: {
          id: "settings.agent.configuration.reasoningSummary.option.none",
          defaultMessage: "None",
        },
        reasoningSummaryNoneDescription: {
          id: "settings.agent.configuration.reasoningSummary.option.none.description",
          defaultMessage: "Don't show reasoning summaries",
        },
        workspaceDependencies: { id: "settings.agent.dependencies.sectionTitle", defaultMessage: "Workspace tools" },
        currentDependencyVersion: {
          id: "settings.agent.dependencies.bundleVersion.label",
          defaultMessage: "Current version:",
        },
        codexDependencies: { id: "settings.agent.dependencies.enabled.label", defaultMessage: "Tools" },
        diagnoseWorkspaceDependencies: {
          id: "settings.agent.dependencies.diagnose.label",
          defaultMessage: "Check tools",
        },
        resetWorkspaceDependencies: {
          id: "settings.agent.dependencies.reset.label",
          defaultMessage: "Reinstall tools",
        },
        experimentalFeatures: {
          id: "settings.general.experimentalFeatures",
          defaultMessage: "Experimental features (Beta)",
        },
      }),
      n = (0, s.zR)({ id: "settings.agent.configuration.scope.open", defaultMessage: "Open config.toml" }),
      o = {
        section: "agent",
        id: "agent-open-config",
        searchParams: { mode: "codex", configScope: "user" },
        title: (0, s.zR)({ id: "settings.agent.configuration.scope.fileTitle", defaultMessage: "Configuration file" }),
        description: (0, s.zR)({
          id: "settings.agent.configuration.scope.fileDescription",
          defaultMessage: "View the config.toml file for the current selection",
        }),
        keywords: [n],
      }
    i.d(t, {}, { a: o, z: a })
  },
  Can8(e, t, i) {
    var s = i("fo2r"),
      a = i("meUz"),
      n = i("jwbD"),
      o = i("H5Qk"),
      r = i("CWeU"),
      l = i("YitN"),
      d = i("OWtl"),
      c = i("OMIV"),
      u = i("jBHQ")
    let p = {
        section: "general-settings",
        id: "general-homepage-suggestions",
        title: (0, o.zR)({
          id: "settings.agent.ambientSuggestions.groupTitle",
          defaultMessage: "Homepage suggestions",
        }),
        description: (0, o.zR)({
          id: "settings.agent.ambientSuggestions.rowLabel",
          defaultMessage: "On this computer, suggest work by searching project files and connected apps",
        }),
      },
      g = (0, s.i1)(d.u, (e, { get: t }) => {
        if (!t("search" === e ? u.P : c.JW, "2425897452")) return !1
        let { authMethod: i, email: s, plan: o } = t(r.PO),
          { data: d } = t(l.yK, { enabled: "panel" === e && (0, n.TE)(i) })
        return (0, a.ML4)({ authMethod: i, email: d?.email ?? s ?? null, plan: d?.plan ?? o })
      }),
      h = (0, s.un)(d.u, ({ get: e }) => e(g, "panel"))
    i.d(t, {}, { Fg: h, Ke: p, k6: g })
  },
  LEaj(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("wLMK"),
      o = i("XYHU"),
      r = i("e1xH"),
      l = i("ZLUn"),
      d = i("OWtl"),
      c = i("JJdv"),
      u = i("vpdO"),
      p = i("IKhT")
    let g = {
        mode: {
          section: "appearance",
          id: "appearance-mode",
          title: u.Y.mode,
          description: u.Y.modeDescription,
          options: [u.Y.themeSystem, u.Y.light, u.Y.dark],
        },
        separateModes: {
          section: "appearance",
          id: "appearance-separate-modes",
          title: u.Y.separateModes,
          description: u.Y.separateModesDescription,
        },
        pointerCursors: {
          section: "appearance",
          id: "appearance-pointer-cursors",
          title: u.Y.pointerCursors,
          description: (0, a.zR)({
            id: "settings.general.appearance.usePointerCursors.description",
            defaultMessage: "Change the cursor to a pointer when hovering over interactive elements",
          }),
        },
        spellCheck: {
          section: "appearance",
          id: "general-composer-spell-check",
          title: (0, a.zR)({ id: "settings.general.composer.spellCheck.label", defaultMessage: "Spell check" }),
          description: (0, a.zR)({
            id: "settings.general.composer.spellCheck.description",
            defaultMessage: "Underline misspelled words as you type",
          }),
        },
        diffMarkers: {
          section: "appearance",
          id: "appearance-diff-markers",
          title: u.Y.diffMarkers,
          options: [u.Y.color, u.Y.plusMinus],
          description: (0, a.zR)({
            id: "settings.general.appearance.diffMarkerStyle.description",
            defaultMessage: "Show changes using colors or +/\u2212 markers",
          }),
        },
        reducedMotion: {
          section: "appearance",
          id: "appearance-reduced-motion",
          title: u.Y.reduceMotion,
          options: [u.Y.reducedMotionSystem, u.Y.on, u.Y.off],
          description: (0, a.zR)({
            id: "settings.general.appearance.reducedMotion.description",
            defaultMessage: "Reduce animations or match your system",
          }),
        },
        uiFontSize: {
          section: "appearance",
          id: "appearance-ui-font-size",
          title: u.Y.uiFontSize,
          description: (0, a.zR)({
            id: "settings.appearance.uiFontSize.description",
            defaultMessage: "Adjust the base size used for ChatGPT",
          }),
        },
        codeFontSize: {
          section: "appearance",
          id: "appearance-code-font-size",
          title: u.Y.codeFontSize,
          description: (0, a.zR)({
            id: "settings.general.appearance.codeFontSize.row.description",
            defaultMessage: "Adjust the base size used for code across chats and diffs",
          }),
        },
        fontSmoothing: {
          section: "appearance",
          id: "appearance-font-smoothing",
          title: u.Y.fontSmoothing,
          description: (0, a.zR)({
            id: "settings.general.appearance.fontSmoothing.description",
            defaultMessage: "Use native macOS font anti-aliasing",
          }),
        },
        theme: { section: "appearance", id: "appearance-theme", title: u.Y.theme },
        accent: {
          section: "appearance",
          id: "appearance-accent-color",
          title: u.Y.chromeThemeAccent,
          description: u.Y.chromeThemeAccentDescription,
        },
        surface: {
          section: "appearance",
          id: "appearance-background-color",
          title: u.Y.chromeThemeBackground,
          description: u.Y.chromeThemeBackgroundDescription,
        },
        ink: {
          section: "appearance",
          id: "appearance-foreground-color",
          title: u.Y.chromeThemeForeground,
          description: u.Y.chromeThemeForegroundDescription,
        },
        contrast: {
          section: "appearance",
          id: "appearance-contrast",
          title: u.Y.chromeThemeContrast,
          description: u.Y.chromeThemeContrastDescription,
        },
        translucentSidebar: {
          section: "appearance",
          id: "appearance-translucent-sidebar",
          title: u.Y.chromeThemeTranslucentSidebar,
          description: u.Y.chromeThemeTranslucentSidebarDescription,
        },
        fontFamily: {
          section: "appearance",
          id: "appearance-font-family",
          title: u.Y.fontFamily,
          description: u.Y.fontFamilyDescription,
        },
        uiFontStyle: {
          section: "appearance",
          id: "appearance-ui-font-style",
          title: u.Y.uiFontStyle,
          description: u.Y.uiFontStyleDescription,
        },
        contentFont: {
          section: "appearance",
          id: "appearance-content-font",
          title: u.Y.contentFont,
          description: u.Y.contentFontDescription,
        },
        codeFont: {
          section: "appearance",
          id: "appearance-code-font",
          title: u.Y.chromeThemeCodeFont,
          description: u.Y.chromeThemeCodeFontDescription,
        },
        dockIcon: {
          section: "appearance",
          id: "appearance-dock-icon",
          title: u.Y.dockIcon,
          description: (0, a.zR)({
            id: "settings.general.appearance.dockIcon.row.description",
            defaultMessage: "Choose the icon the app will use in the dock",
          }),
        },
      },
      h = (0, s.un)(d.u, ({ get: e }) => "macOS" === e(o.IU)),
      f = (0, s.un)(d.u, ({ get: e }) => e(n.V).data?.isSystemBackdropSupported !== !1),
      m = (0, s.un)(d.u, ({ get: e }) => {
        let t = [g.codeFontSize]
        return (
          t.push(
            g.mode,
            g.separateModes,
            g.uiFontSize,
            g.reducedMotion,
            g.theme,
            g.accent,
            g.surface,
            g.ink,
            g.contrast,
          ),
          e(f) && t.push(g.translucentSidebar),
          t.push(g.pointerCursors, g.spellCheck, g.fontFamily, g.uiFontStyle, g.contentFont, g.codeFont),
          null != e(p.M) && t.push(g.dockIcon),
          e(h) && t.push(g.fontSmoothing),
          e(c.W) && t.push(g.diffMarkers),
          e(r.pagesEnabled$) && t.push(...Object.values(l.G)),
          t
        )
      })
    i.d(t, {}, { JF: h, L2: m, Zm: f, vx: g })
  },
  vpdO(e, t, i) {
    let s = (0, i("H5Qk").YK)({
      mode: { id: "settings.appearance.mode", defaultMessage: "Color mode" },
      modeDescription: {
        id: "settings.appearance.mode.help",
        defaultMessage: "Use light or dark colors, or follow your system setting",
      },
      separateModes: { id: "settings.appearance.separateModes", defaultMessage: "Separate light and dark modes" },
      separateModesDescription: {
        id: "settings.appearance.separateModes.description",
        defaultMessage: "Choose a theme, colors, and font for each",
      },
      dockIcon: { id: "settings.general.appearance.dockIcon.label", defaultMessage: "Dock icon" },
      theme: { id: "settings.general.appearance.theme", defaultMessage: "Theme" },
      light: { id: "settings.general.appearance.theme.light", defaultMessage: "Light" },
      dark: { id: "settings.general.appearance.theme.dark", defaultMessage: "Dark" },
      themeSystem: { id: "settings.general.appearance.theme.system", defaultMessage: "System" },
      chromeThemeAccent: { id: "settings.general.appearance.chromeTheme.accent.short", defaultMessage: "Accent" },
      chromeThemeAccentDescription: {
        id: "settings.appearance.accent.help",
        defaultMessage: "Set the color for highlights and selected controls",
      },
      chromeThemeBackground: {
        id: "settings.general.appearance.chromeTheme.surface.short",
        defaultMessage: "Background",
      },
      chromeThemeBackgroundDescription: {
        id: "settings.appearance.surface.help",
        defaultMessage: "Set the color behind app content",
      },
      chromeThemeForeground: { id: "settings.general.appearance.chromeTheme.ink.short", defaultMessage: "Foreground" },
      chromeThemeForegroundDescription: {
        id: "settings.appearance.ink.help",
        defaultMessage: "Choose the main text color",
      },
      chromeThemeContrast: { id: "settings.general.appearance.chromeTheme.contrast.short", defaultMessage: "Contrast" },
      chromeThemeContrastDescription: {
        id: "settings.appearance.contrast.help",
        defaultMessage: "Adjust how strongly text and controls stand out from the background",
      },
      chromeThemeTranslucentSidebar: {
        id: "settings.general.appearance.chromeTheme.translucentSidebar.short",
        defaultMessage: "Translucent sidebar",
      },
      chromeThemeTranslucentSidebarDescription: {
        id: "settings.appearance.sidebarTranslucency.help",
        defaultMessage: "Let the background show through the sidebar",
      },
      fontFamily: { id: "settings.appearance.fontFamily.short", defaultMessage: "Font" },
      fontFamilyDescription: {
        id: "settings.appearance.ui.help",
        defaultMessage: "Set the font for menus and controls",
      },
      uiFontStyle: { id: "settings.appearance.uiFontStyle.short", defaultMessage: "UI font style" },
      uiFontStyleDescription: {
        id: "settings.appearance.fontStyle.help",
        defaultMessage: "Adjust the weight and style of interface text",
      },
      contentFont: {
        id: "settings.general.appearance.chromeTheme.contentFontFamily.short",
        defaultMessage: "Content font",
      },
      contentFontDescription: {
        id: "settings.appearance.content.help",
        defaultMessage: "Set the font for chat messages and pages",
      },
      chromeThemeCodeFont: {
        id: "settings.general.appearance.chromeTheme.codeFontFamily.short",
        defaultMessage: "Code font",
      },
      chromeThemeCodeFontDescription: { id: "settings.appearance.code.help", defaultMessage: "Set the font for code" },
      chromeThemeSystemFont: { id: "settings.general.appearance.chromeTheme.systemFont", defaultMessage: "System" },
      chromeThemeRegularFontStyle: {
        id: "settings.general.appearance.chromeTheme.regularFontStyle",
        defaultMessage: "Regular",
      },
      pointerCursors: {
        id: "settings.general.appearance.usePointerCursors.label",
        defaultMessage: "Use pointer cursors",
      },
      diffMarkers: { id: "settings.general.appearance.diffMarkerStyle.label", defaultMessage: "Diff markers" },
      color: { id: "settings.general.appearance.diffMarkerStyle.color", defaultMessage: "Color" },
      plusMinus: { id: "settings.general.appearance.diffMarkerStyle.symbols", defaultMessage: "+/-" },
      reduceMotion: { id: "settings.general.appearance.reducedMotion.label", defaultMessage: "Reduce motion" },
      reducedMotionSystem: { id: "settings.general.appearance.reducedMotion.system", defaultMessage: "System" },
      on: { id: "settings.general.appearance.reducedMotion.on", defaultMessage: "On" },
      off: { id: "settings.general.appearance.reducedMotion.off", defaultMessage: "Off" },
      sansFontSizeLabel: { id: "settings.general.appearance.sansFontSize", defaultMessage: "Sans font size" },
      sansFontSizeUnits: { id: "settings.general.appearance.sansFontSize.units", defaultMessage: "px" },
      codeFontSizeLabel: { id: "settings.general.appearance.codeFontSize", defaultMessage: "Code font size" },
      codeFontSizeUnits: { id: "settings.general.appearance.codeFontSize.units", defaultMessage: "px" },
      uiFontSize: { id: "settings.general.appearance.sansFontSize.row", defaultMessage: "UI font size" },
      codeFontSize: { id: "settings.general.appearance.codeFontSize.row", defaultMessage: "Code font size" },
      fontSmoothing: { id: "settings.general.appearance.fontSmoothing.label", defaultMessage: "Font smoothing" },
    })
    i.d(t, {}, { Y: s })
  },
  AjxG(e, t, i) {
    let s = (0, i("H5Qk").YK)({
      onRequestDescription: {
        id: "settings.agent.configuration.approval.option.onRequest.description",
        defaultMessage: "Ask when escalation is requested",
      },
      neverDescription: {
        id: "settings.agent.configuration.approval.option.never.description",
        defaultMessage: "Blocked actions fail instead of requesting approval",
      },
    })
    i.d(t, {}, { i: s })
  },
  FZPY(e, t, i) {
    i.d(t, {}, { O: ["browser-cloud-requirements"], S: ["browser-settings"] })
  },
  Oduv(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("SPnB"),
      o = i("CWeU"),
      r = i("OWtl"),
      l = i("DDOY"),
      d = i("UwgY"),
      c = i("rvah")
    let u = {
        websitePermissions: { ...d.c.websitePermissions, section: "extension" },
        history: {
          section: "extension",
          id: "extension-history",
          title: (0, a.zR)({ id: "settings.chromeExtension.history", defaultMessage: "History" }),
          description: (0, a.zR)({
            id: "settings.chromeExtension.history.description",
            defaultMessage: "Allow ChatGPT to access your browsing history to answer questions or complete tasks",
          }),
        },
        siteTools: {
          section: "extension",
          id: "extension-site-tools",
          title: (0, a.zR)({ id: "settings.chromeExtension.siteTools", defaultMessage: "Use site tools by default" }),
          description: (0, a.zR)({
            id: "settings.chromeExtension.siteTools.description",
            defaultMessage:
              "Allow ChatGPT to use tools provided by websites, including WebMCP, unless you set a different permission for a site. <learnMore>Learn more</learnMore>",
          }),
          descriptionSearchValues: { learnMore: l.hr },
        },
        fullCdp: {
          section: "extension",
          id: "extension-full-cdp",
          title: (0, a.zR)({ id: "settings.chromeExtension.fullCdp", defaultMessage: "Enable full CDP access" }),
        },
      },
      p = (0, s.un)(r.u, ({ get: e }) => {
        let t = (0, c.J0)(e(o.PO)),
          i = e(n.kf)
        if (null == t || "loaded" !== i.status) return []
        let s = e(c.yR, t, { enabled: !1 }),
          a = e(c.lM, { identity: t, isPersonal: "personal" === i.structure }, { enabled: !1 })
        return s.isSuccess && a.isSuccess ? Object.values(u) : []
      })
    i.d(t, {}, { G: u, y: p })
  },
  rvah(e, t, i) {
    var s = i("kjzf"),
      a = i("fo2r"),
      n = i("TYje"),
      o = i("OWtl"),
      r = i("rvFo"),
      l = i("kK7d"),
      d = i("FZPY")
    function c({ userId: e, accountId: t }, i) {
      return {
        queryKey: [...d.S, e, t],
        queryFn:
          null == i
            ? s.hT
            : ({ signal: e }) =>
                l.CodexRequest.safeGet("/wham/browser/settings", { signal: e, expectedIdentity: i, retry: !1 }),
        staleTime: r.D.ONE_MINUTE,
        retry: !1,
      }
    }
    function u({ userId: e, accountId: t }, i, a) {
      return {
        queryKey: [...d.O, e, t],
        queryFn:
          null == i || null == a
            ? s.hT
            : async ({ signal: e }) =>
                a
                  ? { supportsIndependentSpeedModes: null, requirements: null }
                  : (0, n.fz)(
                      await l.CodexRequest.safeGet("/wham/config/bundle", {
                        signal: e,
                        expectedIdentity: i,
                        retry: !1,
                      }),
                    ),
        staleTime: r.D.FIVE_MINUTES,
        refetchInterval: r.D.FIVE_MINUTES,
        refetchIntervalInBackground: !0,
        refetchOnWindowFocus: "always",
        retry: !1,
      }
    }
    let p = (0, a.vU)(o.u, (e) => c(e, e)),
      g = (0, a.vU)(o.u, ({ identity: e, isPersonal: t }) => u(e, e, t))
    i.d(
      t,
      {},
      {
        J0: function ({
          authLoading: e,
          authMethod: t,
          accountId: i,
          userId: s,
          authenticatedAccountId: a,
          authenticatedUserId: n,
        }) {
          return e || "chatgpt" !== t || null == i || null == s || i !== a || s !== n
            ? null
            : { accountId: i, userId: s }
        },
        P6: c,
        lM: g,
        y5: u,
        yR: p,
      },
    )
  },
  wxq6(e, t, i) {
    let s = {
      section: "browser-use",
      id: "browser-import-profile",
      title: (0, i("H5Qk").zR)({ id: "settings.browserUse.profileImport.open", defaultMessage: "Import\u2026" }),
    }
    i.d(t, {}, { b: s })
  },
  PEAD(e, t, i) {
    var s = i("meUz"),
      a = i("H5Qk")
    let n = (0, a.YK)({
        camera: { id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.camera", defaultMessage: "Camera" },
        microphone: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.microphone",
          defaultMessage: "Microphone",
        },
        geolocation: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.location",
          defaultMessage: "Location",
        },
        clipboardWrite: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.clipboard",
          defaultMessage: "Clipboard",
        },
        localNetwork: { id: "mcpApp.permissions.localNetwork", defaultMessage: "Local network" },
        loopbackNetwork: { id: "mcpApp.permissions.loopbackNetwork", defaultMessage: "Apps on device" },
      }),
      o = (0, a.YK)({
        camera: n.camera,
        microphone: n.microphone,
        location: n.geolocation,
        clipboard: n.clipboardWrite,
        localNetwork: n.localNetwork,
        loopbackNetwork: n.loopbackNetwork,
        ads: { id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.ads", defaultMessage: "Intrusive ads" },
        automaticDownloads: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.automaticDownloads",
          defaultMessage: "Automatic downloads",
        },
        backgroundSync: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.backgroundSync",
          defaultMessage: "Background sync",
        },
        cookies: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.cookies",
          defaultMessage: "Third-party cookies",
        },
        federatedIdentityApi: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.embeddedContent",
          defaultMessage: "Embedded content",
        },
        images: { id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.images", defaultMessage: "Images" },
        javascript: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.javascript",
          defaultMessage: "JavaScript",
        },
        notifications: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.notifications",
          defaultMessage: "Notifications",
        },
        popups: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.popups",
          defaultMessage: "Pop-ups and redirects",
        },
        handlers: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.handlers",
          defaultMessage: "Protocol handlers",
        },
        protectedContent: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.protectedContent",
          defaultMessage: "Protected content IDs",
        },
        sound: { id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.sound", defaultMessage: "Sound" },
        usbDevices: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.usbDevices",
          defaultMessage: "USB devices",
        },
      })
    i.d(
      t,
      {},
      {
        V6: function () {
          return Object.entries(o).map(([e, t]) => ({
            section: "browser-use",
            id: `browser-site-${e.replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`)}`,
            path: `${s.zJM}/${e}`,
            title: t,
          }))
        },
        YJ: function (e) {
          let t = e
          return (
            "geolocation" === e ? (t = "location") : "embeddedContent" === e && (t = "federatedIdentityApi"),
            Object.entries(o).find(([e]) => e === t)?.[1] ?? null
          )
        },
        nk: n,
      },
    )
  },
  UwgY(e, t, i) {
    var s = i("H5Qk")
    let a = {
      history: {
        section: "browser-use",
        id: "browser-history-access",
        title: (0, s.zR)({ id: "settings.browserUse.historyApproval.label", defaultMessage: "History" }),
      },
      siteTools: {
        section: "browser-use",
        id: "browser-site-tools",
        title: (0, s.zR)({ id: "settings.browserUse.webMcp.label", defaultMessage: "Use site tools by default" }),
        description: (0, s.zR)({
          id: "settings.browserUse.webMcp.description",
          defaultMessage:
            "Allow ChatGPT to discover and call tools provided by websites, including WebMCP, unless you set a different permission for a site",
        }),
      },
      websitePermissions: {
        section: "browser-use",
        id: "browser-website-permissions",
        title: (0, s.zR)({
          id: "settings.browserUse.policy.agentPermissions.title",
          defaultMessage: "Website permissions",
        }),
      },
      fullCdp: {
        section: "browser-use",
        id: "browser-full-cdp",
        title: (0, s.zR)({ id: "settings.browserUse.fullCdp.label", defaultMessage: "Enable full CDP access" }),
      },
    }
    i.d(t, {}, { c: a })
  },
  I8JH(e, t, i) {
    var s = i("fo2r"),
      a = i("meUz"),
      n = i("Zam4"),
      o = i("H5Qk"),
      r = i("tYRD"),
      l = i("JnA6"),
      d = i("XIBM"),
      c = i("B81s"),
      u = i("GaA7"),
      p = i("OWtl"),
      g = i("ly3T"),
      h = i("jBHQ"),
      f = i("nug3"),
      m = i("wxq6"),
      y = i("PEAD"),
      b = i("UwgY"),
      w = i("e0GL")
    let v = {
        section: "browser-use",
        id: "browser-solve-captchas",
        title: (0, o.zR)({ id: "settings.browserUse.captcha.label", defaultMessage: "Solve CAPTCHAs" }),
        description: (0, o.zR)({
          id: "settings.browserUse.captcha.dotDescription",
          defaultMessage:
            "Allow your {dot} to solve future CAPTCHAs across websites for your tasks without asking each time",
        }),
        descriptionSearchValues: { dot: "dot" },
      },
      M = {
        web_url: (0, o.YK)({
          chatGpt: {
            id: "settings.general.openLinkInTargetPreference.inAppBrowser.chatGptLabel",
            defaultMessage: "ChatGPT",
          },
          codex: { id: "settings.general.openLinkInTargetPreference.inAppBrowser.label", defaultMessage: "Codex" },
          external: {
            id: "settings.general.openLinkInTargetPreference.externalBrowser.label",
            defaultMessage: "Default browser",
          },
        }),
        local_url: (0, o.YK)({
          chatGpt: {
            id: "settings.browserUse.localUrlOpenTarget.inAppBrowser.chatGptLabel",
            defaultMessage: "ChatGPT",
          },
          codex: { id: "settings.browserUse.localUrlOpenTarget.inAppBrowser.label", defaultMessage: "Codex" },
          external: {
            id: "settings.browserUse.localUrlOpenTarget.externalBrowser.label",
            defaultMessage: "Default browser",
          },
        }),
      }
    function k(e) {
      let t = M[e]
      return { "in-app-browser": t.chatGpt, "external-browser": t.external }
    }
    let _ = {
        bookmarks: {
          section: "browser-use",
          id: "browser-bookmarks",
          path: a.DOz,
          title: (0, o.zR)({ id: "settings.browserUse.bookmarks.label", defaultMessage: "Bookmarks" }),
        },
        contactInfo: {
          section: "browser-use",
          id: "browser-contact-info",
          path: a.vO_,
          title: (0, o.zR)({ id: "settings.browserUse.contactInfo.label", defaultMessage: "Contact info" }),
        },
        extensions: {
          section: "browser-use",
          id: "browser-extension-manager",
          path: a.kHz,
          title: (0, o.zR)({ id: "settings.browserUse.extensions.label", defaultMessage: "Extension manager" }),
        },
        history: {
          section: "browser-use",
          id: "browser-browsing-history",
          path: a.kSZ,
          title: (0, o.zR)({ id: "settings.browserUse.history.label", defaultMessage: "Browsing history" }),
        },
        passwordManager: {
          section: "browser-use",
          id: "browser-password-manager",
          path: a.xPC,
          title: (0, o.zR)({ id: "settings.browserUse.passwordManager.label", defaultMessage: "Password manager" }),
        },
        siteSettings: {
          section: "browser-use",
          id: "browser-site-settings",
          path: a.zJM,
          title: (0, o.zR)({ id: "settings.browserUse.siteSettings.label", defaultMessage: "Site settings" }),
        },
        downloadsLocation: {
          section: "browser-use",
          id: "browser-download-location",
          title: (0, o.zR)({
            id: "settings.browserUse.downloads.location.downloadLocation",
            defaultMessage: "Download location",
          }),
          keywords: [
            (0, o.zR)({ id: "settings.browserUse.downloads.location.label", defaultMessage: "Location" }),
            (0, o.zR)({
              id: "settings.browserUse.downloads.location.sectionAndLabel",
              defaultMessage: "Downloads location",
            }),
            (0, o.zR)({ id: "settings.browserUse.downloads.location.folder", defaultMessage: "Downloads folder" }),
          ],
          description: (0, o.zR)({
            id: "settings.browserUse.downloads.location.system",
            defaultMessage: "System Downloads folder",
          }),
        },
        downloadsPrompt: {
          section: "browser-use",
          id: "browser-prompt-for-download-location",
          title: (0, o.zR)({
            id: "settings.browserUse.downloads.prompt.label",
            defaultMessage: "Ask where to save downloads",
          }),
          description: (0, o.zR)({
            id: "settings.browserUse.downloads.prompt.description",
            defaultMessage: "Show a save dialog for downloads you start in the built-in browser",
          }),
        },
        downloadsHistory: {
          section: "browser-use",
          id: "browser-download-history",
          title: (0, o.zR)({ id: "settings.browserUse.downloads.history.label", defaultMessage: "Download history" }),
          description: (0, o.zR)({
            id: "settings.browserUse.downloads.history.description",
            defaultMessage: "View and manage files downloaded from the built-in browser",
          }),
        },
        annotationScreenshots: {
          section: "browser-use",
          id: "browser-annotation-screenshots",
          title: (0, o.zR)({
            id: "settings.browserUse.browser.annotationScreenshots.label",
            defaultMessage: "Annotation screenshots",
          }),
          description: (0, o.zR)({
            id: "settings.browserUse.browser.annotationScreenshots.description",
            defaultMessage: "Screenshots help ChatGPT better understand and address comments, but increase plan usage",
          }),
        },
        openLinks: {
          section: "browser-use",
          id: "browser-default-link-target",
          keywords: l.v.map(({ description: e }) => e),
          title: (0, o.zR)({
            id: "settings.general.openLinkInTargetPreference.label",
            defaultMessage: "Web URL and link open destination",
          }),
        },
        openLocalUrls: {
          section: "browser-use",
          id: "browser-local-url-target",
          title: (0, o.zR)({
            id: "settings.browserUse.localUrlOpenTarget.label",
            defaultMessage: "Local URL open destination",
          }),
          description: (0, o.zR)({
            id: "settings.browserUse.localUrlOpenTarget.description",
            defaultMessage: "Where local development sites open by default",
          }),
        },
        showFullUrl: {
          section: "browser-use",
          id: "browser-show-full-url",
          title: (0, o.zR)({ id: "settings.browserUse.showFullUrl.label", defaultMessage: "Show full URL" }),
          description: (0, o.zR)({
            id: "settings.browserUse.showFullUrl.description",
            defaultMessage: "Include the path, query, and fragment in the address bar",
          }),
        },
        browsingData: {
          section: "browser-use",
          id: "browser-browsing-data",
          title: (0, o.zR)({
            id: "settings.browserUse.browser.clearBrowsingData.label",
            defaultMessage: "Browsing data",
          }),
          description: (0, o.zR)({
            id: "settings.browserUse.browser.clearBrowsingData.description",
            defaultMessage: "Clear browsing history, site data, cache, and download history from the in-app browser",
          }),
        },
      },
      S = (0, s.i1)(p.u, ({ hostId: e, availability: t }, { get: i }) => {
        let s = [],
          a = i(f.P)
        null != a && "loading" !== a && s.push(v)
        let o = i(g.YL, e),
          l = "supported" === o || "unsupported" === o
        if (
          (i(w.H, { hostId: e, consumer: "search" }).enabled &&
            (s.push(
              { ..._.openLinks, options: Object.values(k("web_url")) },
              { ..._.openLocalUrls, options: Object.values(k("local_url")) },
              _.showFullUrl,
              _.browsingData,
              _.history,
              _.annotationScreenshots,
              _.passwordManager,
              _.contactInfo,
              _.extensions,
            ),
            u.appServices?.browserProfileImport != null && i(d.k) && s.push(m.b),
            l && s.push(_.siteSettings, ...(0, y.V6)()),
            i(h.P, "2457057938") && s.push(r.G, _.bookmarks),
            u.appServices?.downloads != null && s.push(_.downloadsLocation, _.downloadsPrompt, _.downloadsHistory)),
          !l)
        )
          return s
        let p = "supported" === o ? i(c.b9, { failClosed: !0, hostId: e }, { enabled: !1 }).data?.requirements : null
        return (
          (t?.inAppBrowserUse === !0 || t?.externalBrowserUse === !0 || (0, n.Bv)(p ?? null)) &&
            (t?.inAppBrowserUse === !0 &&
              (s.push(b.c.siteTools), "supported" === o && i(h.P, "4131705479") && s.push(b.c.history)),
            "supported" === o && s.push(b.c.websitePermissions),
            t?.isLocalHost === !0 && s.push(b.c.fullCdp)),
          s
        )
      })
    i.d(t, {}, { L7: v, Pl: k, aJ: _, gt: S })
  },
  e0GL(e, t, i) {
    var s = i("niyd"),
      a = i("fo2r"),
      n = i("Gg2s"),
      o = i("OWtl")
    let r = (0, a.i1)(o.u, ({ hostId: e, consumer: t }, { get: i }) => {
      let { data: s, isLoading: a } = "search" === t ? i(n.u9, e, { enabled: !1 }) : i(n.u9, e),
        o = "panel" === t || null != s,
        r = s?.find(({ name: e }) => "in_app_browser" === e)
      return { enabled: o && !a && (r?.enabled ?? !0), isLoading: a }
    })
    i.d(
      t,
      {},
      {
        H: r,
        h: function (e) {
          let t,
            i,
            n = (0, s.c)(4),
            { hostId: o } = e
          n[0] !== o ? ((t = { hostId: o, consumer: "panel" }), (n[0] = o), (n[1] = t)) : (t = n[1])
          let l = (0, a._U)(r, t)
          return (
            n[2] !== l
              ? ((i = {
                  bookmarks: l,
                  contactInfo: l,
                  downloads: l,
                  extensions: l,
                  history: l,
                  passwordManager: l,
                  siteSettings: l,
                }),
                (n[2] = l),
                (n[3] = i))
              : (i = n[3]),
            i
          )
        },
      },
    )
  },
  wInI(e, t, i) {
    var s = i("zoXj"),
      a = i("fo2r"),
      n = i("IPsH"),
      o = i("OWtl"),
      r = i("rvFo")
    function l({ accountId: e, userId: t }) {
      return (0, s.j)({
        queryKey: ["chatgpt-user-profile", e, t],
        enabled: null != e && null != t,
        staleTime: r.D.ONE_MINUTE,
        retry: !1,
        queryFn: ({ signal: t }) => (0, n.T)({ accountId: e, signal: t, expectedErrorStatuses: [403, 404] }),
      })
    }
    let d = (0, a.vU)(o.u, (e) => l(e))
    i.d(t, {}, { D: l, s: d })
  },
  Y1BI(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("CWeU"),
      o = i("OWtl"),
      r = i("wInI"),
      l = i("yBt8")
    let d = (0, a.YK)({
        nameHelp: { id: "settings.account.name.help", defaultMessage: "The name associated with your account" },
        usernameHelp: { id: "settings.account.username.help", defaultMessage: "Your unique handle on ChatGPT" },
        emailHelp: { id: "settings.account.email.help", defaultMessage: "The email address linked to your account" },
        planHelp: { id: "settings.account.plan.help", defaultMessage: "The plan for your current workspace" },
        deleteAccountHelp: {
          id: "settings.account.delete.help",
          defaultMessage: "Permanently delete your account and its data",
        },
        builderProfileHelp: {
          id: "settings.account.builderProfile.help",
          defaultMessage: "The display name on your GPT builder profile",
        },
        plan: { id: "settings.chatGpt.account.plan", defaultMessage: "Plan" },
        deleteAccount: { id: "settings.chatGpt.account.deletion.row.label", defaultMessage: "Delete account" },
        name: { id: "settings.chatGpt.account.name", defaultMessage: "Name" },
        builderProfile: { id: "settings.chatGpt.account.builderProfile", defaultMessage: "GPT builder profile" },
        username: { id: "settings.chatGpt.account.username", defaultMessage: "Username" },
        email: { id: "settings.chatGpt.account.email", defaultMessage: "Email" },
      }),
      c = {
        name: { section: "account", id: "account-name", title: d.name, description: d.nameHelp },
        username: { section: "account", id: "account-username", title: d.username, description: d.usernameHelp },
        email: { section: "account", id: "account-email", title: d.email, description: d.emailHelp },
        plan: { section: "account", id: "account-plan", title: d.plan, description: d.planHelp },
        deleteAccount: {
          section: "account",
          id: "account-delete",
          title: d.deleteAccount,
          description: d.deleteAccountHelp,
        },
        builderProfile: {
          section: "account",
          id: "account-builder-profile",
          title: d.builderProfile,
          description: d.builderProfileHelp,
        },
      },
      u = (0, s.un)(o.u, ({ get: e }) => {
        let t = e(n.PO)
        return (
          !t.authLoading &&
          !t.accountLoading &&
          null != t.authenticatedAccountId &&
          t.accountId === t.authenticatedAccountId &&
          "personal" === t.accountStructure
        )
      }),
      p = (0, s.un)(o.u, ({ get: e }) => {
        let t = [c.name, c.username, c.email, c.plan, ...e(l.fg)],
          i = e(n.PO),
          s = e(r.s, { accountId: i.authenticatedAccountId, userId: i.userId }, { enabled: !1 })
        return (s.data?.viewer_access.can_edit === !0 && t.push(c.builderProfile), e(u) && t.push(c.deleteAccount), t)
      })
    i.d(t, {}, { iE: c, r8: u, u: p })
  },
  bER6(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("g2p6"),
      o = i("OWtl"),
      r = i("OMIV"),
      l = i("jBHQ"),
      d = i("O666"),
      c = i("Qn5g")
    let u = (0, a.YK)({
        historyHelp: { id: "settings.ads.history.help", defaultMessage: "Review ads you\u2019ve seen or opened" },
        topicsHelp: { id: "settings.ads.topics.help", defaultMessage: "Review the topics used to personalize ads" },
        planHelp: { id: "settings.ads.plan.help", defaultMessage: "See plans that offer an ad-free experience" },
        history: { id: "settings.ads.historyLink", defaultMessage: "History" },
        topics: { id: "settings.ads.topicsLinkLabel", defaultMessage: "Topics" },
        delete: { id: "settings.ads.deleteDataLabel", defaultMessage: "Delete ads data" },
        personalize: { id: "settings.ads.personalize", defaultMessage: "Personalize ads" },
        plan: { id: "settings.ads.changePlanLabel", defaultMessage: "Change plan to go ad-free" },
        turnOn: { id: "settings.ads.turnOn", defaultMessage: "Turn on ads" },
      }),
      p = (0, a.zR)({
        id: "settings.ads.deleteDataDescriptionTopics",
        defaultMessage: "Clear all ads history and topics data. This won't affect your chats.",
      }),
      g = {
        history: {
          section: "data-controls",
          id: "ads-history",
          title: u.history,
          description: u.historyHelp,
          searchParams: { view: "ads" },
        },
        topics: {
          section: "data-controls",
          id: "ads-topics",
          title: u.topics,
          description: u.topicsHelp,
          searchParams: { view: "ads" },
        },
        delete: {
          section: "data-controls",
          id: "ads-delete-data",
          title: u.delete,
          searchParams: { view: "ads" },
          description: (0, a.zR)({
            id: "settings.ads.deleteDataDescriptionHistory",
            defaultMessage: "Delete your ad history associated with you. This won\u2019t delete or change your chats.",
          }),
          keywords: [p],
        },
        personalize: {
          section: "data-controls",
          id: "ads-personalize",
          title: u.personalize,
          searchParams: { view: "ads" },
          description: (0, a.zR)({
            id: "settings.ads.personalizeDescription",
            defaultMessage:
              "Allow ChatGPT to use your past chats, activity, and preferences to select ads. Ads may still be based on your current chat.",
          }),
        },
        plan: {
          section: "data-controls",
          id: "ads-plan",
          title: u.plan,
          description: u.planHelp,
          searchParams: { view: "ads" },
        },
        turnOn: { section: "data-controls", id: "ads-turn-on", title: u.turnOn, searchParams: { view: "ads" } },
      },
      h = (0, s.i1)(o.u, (e, { get: t }) => {
        let i = "search" === e ? t(n.s6, { enabled: !1 }).data : t(n.s6).data,
          s = "search" === e ? l.P : r.JW,
          a = t(s, "1613860123"),
          o = t(s, "1174206456"),
          c = t("search" === e ? d.md : d.$Q, "1648954249"),
          u =
            !o &&
            (c?.get("suppress_upsell", !1) !== !0 ||
              c
                .get("allowed_frontend_entry_point_locations_for_upsell_suppression", [])
                .includes("ads_controls_change_plan"))
        return {
          hasSettings: null != i,
          optOutEligible: a,
          optedOut: a && i?.freeAdsOptOut === !0,
          unavailable: i?.bazaarPersonalizationUnavailable === !0,
          showChangePlan: u,
        }
      }),
      f = (0, s.un)(o.u, ({ get: e }) => e(h, "panel")),
      m = (0, s.un)(o.u, ({ get: e }) => {
        if (!e(c.u)) return []
        let { hasSettings: t, optedOut: i, unavailable: s, showChangePlan: a } = e(h, "search")
        if (i) return [g.turnOn]
        let n = [g.history]
        return (t && (n.push(g.delete, g.personalize), s || n.push(g.topics), a && n.push(g.plan)), n)
      })
    i.d(t, {}, { N1: p, Um: f, Vb: g, rz: m })
  },
  yBt8(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("SPnB"),
      o = i("fzVa"),
      r = i("g2p6"),
      l = i("OWtl"),
      d = i("Y6nA"),
      c = i("DDOY"),
      u = i("OMIV"),
      p = i("jBHQ"),
      g = i("ZdF8"),
      h = i("isoQ")
    let f = (0, a.YK)({
        summaryHelp: {
          id: "settings.account.age.help",
          defaultMessage: "The age range used to apply account protections",
        },
        verification: { id: "settings.chatGpt.age.verification", defaultMessage: "Age verification" },
      }),
      m = { section: "account", id: "age", title: (0, d.G)("age"), description: f.summaryHelp },
      y = {
        section: "account",
        id: "account-age-verification",
        title: f.verification,
        description: (0, a.zR)({
          id: "settings.chatGpt.age.verificationExplanation",
          defaultMessage:
            "To help keep ChatGPT appropriate for everyone, some settings require age verification. <learnMore>Learn more</learnMore>",
        }),
        descriptionSearchValues: { learnMore: c.hr },
      },
      b = { section: "age", id: "age-verify", title: h.R.verify },
      w = (0, s.i1)(l.u, (e, { get: t }) => {
        let i = "search" === e ? p.P : u.JW
        if (
          !(t(i, "2444205802") || t(i, "408981619")) ||
          null == t(r.Sk) ||
          null == t(n.chatGptAuthenticatedUserId$) ||
          !t(n.MS)
        )
          return !1
        let s = "search" === e ? t(o.HD, { enabled: !1 }) : t(o.HD)
        return s.data?.show_age_verification_setting === !0
      }),
      v = (0, s.un)(l.u, ({ get: e }) => e(w, "panel")),
      M = (0, s.un)(l.u, ({ get: e }) => (e(o.LB) ? [m] : e(w, "search") ? [y] : [])),
      k = (0, s.un)(l.u, ({ get: e }) => {
        if (!e(g.s)) return []
        let t = (0, o.TU)(e(o.HD, { enabled: !1 }).data)
        return t?.ageGroup === "unsure" || (t?.ageGroup === "teen" && t.canVerifyAge) ? [b] : []
      })
    i.d(t, {}, { Pk: m, T: y, Ww: k, _f: v, fg: M, z3: b })
  },
  isoQ(e, t, i) {
    let s = (0, i("H5Qk").YK)({
      verify: { id: "settings.chatGpt.age.verify", defaultMessage: "Verify age" },
      retry: { id: "settings.chatGpt.age.retry", defaultMessage: "Retry" },
    })
    i.d(t, {}, { R: s })
  },
  ShXw(e, t, i) {
    var s = i("fo2r"),
      a = i("meUz"),
      n = i("H5Qk"),
      o = i("Kwur"),
      r = i("OWtl"),
      l = i("hyk4")
    let d = (0, n.YK)({
        serviceAgreementTitle: {
          id: "workspaceAgreements.serviceAgreementTitle",
          defaultMessage: "OpenAI Services Agreement",
        },
        serviceAgreementDescription: {
          id: "workspaceAgreements.serviceAgreementDescription",
          defaultMessage: "Review the current Services Agreement.",
        },
        baaTitle: { id: "workspaceAgreements.baaTitle", defaultMessage: "Business Associate Agreement (BAA)" },
        baaDescription: {
          id: "workspaceAgreements.baaDescription",
          defaultMessage: "Available for HIPAA-eligible workspaces.",
        },
        viewLink: { id: "workspaceAgreements.viewLink", defaultMessage: "View" },
        agreeButton: { id: "workspaceAgreements.agreeButton", defaultMessage: "Agree" },
        timestampLabel: { id: "workspaceAgreements.timestampLabel", defaultMessage: "BAA was agreed on" },
        notAvailable: { id: "workspaceAgreements.notAvailable", defaultMessage: "Not available" },
        baaUnsignedDisclaimer: {
          id: "workspaceAgreements.baaUnsignedDisclaimer",
          defaultMessage:
            "By clicking Agree, you agree to the <baaLink>Business Associate and Healthcare Addendum</baaLink>. You represent that you are a Covered Entity or Business Associate under HIPAA and have authority to enter into this agreement.",
        },
        baaSignedDisclaimer: {
          id: "workspaceAgreements.baaSignedDisclaimer",
          defaultMessage:
            "You agreed to the <baaLink>Business Associate and Healthcare Addendum</baaLink>. You represent that you are a Covered Entity or Business Associate under HIPAA and have authority to enter into this agreement.",
        },
        baaHipaaEligibleFeaturesHelp: {
          id: "workspaceAgreements.baaHipaaEligibleFeaturesHelp",
          defaultMessage:
            "For a list of HIPAA eligible products and functionality, refer to <helpCenterLink>this help center article</helpCenterLink>.",
        },
      }),
      c = {
        services: { section: "agreements", id: "agreements-services", title: d.serviceAgreementTitle },
        baa: { section: "agreements", id: "agreements-baa", title: d.baaTitle },
        timestamp: { section: "agreements", id: "agreements-baa-date", title: d.timestampLabel },
      },
      u = (0, s.vU)(r.u, (e) => ({
        queryKey: g(e),
        queryFn: ({ signal: t }) =>
          o.Request.safeGet("/accounts/{account_id}/metadata", {
            parameters: { path: { account_id: e } },
            additionalHeaders: { "ChatGPT-Account-ID": e, [a.zBc]: e },
            signal: t,
          }),
        staleTime: 0,
      })),
      p = (0, s.un)(r.u, ({ get: e }) => {
        let t = e(l.u)
        if ("allowed" !== t.status) return []
        let i = e(u, t.accountId)
        if (i.isPending || (i.isError && null == i.data)) return []
        let s = [c.services]
        return (t.isHipaaWorkspace && (s.push(c.baa), h(i.data) && s.push(c.timestamp)), s)
      })
    function g(e) {
      return ["account-agreements-metadata", e]
    }
    function h(e) {
      return e?.workspace_baa_metadata?.signed ?? !!e?.workspace_baa_metadata?.timestamp
    }
    i.d(t, {}, { KU: g, Rn: u, Sc: d, cR: p, dX: h, oL: c })
  },
  Zuxq(e, t, i) {
    i.d(t, { _V: () => f, at: () => g, GX: () => y, yv: () => b, S1: () => w })
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("SPnB"),
      o = i("Kwur"),
      r = i("nZBp"),
      l = i("OWtl"),
      d = i("S5NB")
    let c = (0, a.YK)({
      title: { id: "restricted.cloudComputer.orbitCookies.dot", defaultMessage: "Your dot's cookies" },
      description: {
        id: "restricted.cloudComputer.orbitCookies.description.dot",
        defaultMessage: "Remove cookies saved by your dot",
      },
    })
    var u = i("LDf7"),
      p = i("rvFo")
    let g = (0, s.vU)(l.u, (e) => ({
        queryKey: ["chatgpt-cloud-browser-config", e],
        enabled: null != e,
        queryFn: () => o.Request.safeGet("/flora/browser/config"),
        staleTime: p.D.ONE_MINUTE,
      })),
      h = (0, s.vU)(l.u, ({ accountId: e, userId: t }, { scope: i }) => (0, u.eb)(i, e, t)),
      f = (0, a.YK)({
        always_ask: { id: "settings.chatGpt.cloudBrowser.alwaysAsk", defaultMessage: "Always ask" },
        auto_approve: { id: "settings.chatGpt.cloudBrowser.autoApprove", defaultMessage: "Auto approve" },
        always_allow: { id: "settings.chatGpt.cloudBrowser.alwaysAllow", defaultMessage: "Always allow" },
      }),
      m = (0, a.YK)({
        sitePermissions: { id: "settings.chatGpt.cloudBrowser.sitePermissions", defaultMessage: "Website permissions" },
        sitePermissionsDescription: {
          id: "settings.chatGpt.cloudBrowser.sitePermissions.description",
          defaultMessage: "Add sites to override the default permission",
        },
        emailCodes: {
          id: "settings.chatGpt.cloudBrowser.emailVerificationCodes",
          defaultMessage: "Email verification codes",
        },
        emailCodesDescription: {
          id: "settings.chatGpt.cloudBrowser.emailVerificationCodes.description",
          defaultMessage:
            "Choose whether ChatGPT asks before filling verification codes from your connected email on any website",
        },
        passkeys: { id: "settings.chatGpt.cloudBrowser.passkeys.title", defaultMessage: "Passkeys" },
      }),
      y = {
        cookies: {
          section: "cloud-computer",
          id: "cloud-work-cookies",
          title: d.P.cookies,
          description: d.P.cookiesDescription,
        },
        orbitCookies: {
          section: "cloud-computer",
          id: "cloud-dot-cookies",
          title: c.title,
          description: c.description,
        },
        approvals: {
          section: "cloud-computer",
          id: "cloud-browser-approvals",
          title: d.P.approvals,
          description: d.P.approvalsDescription,
          options: Object.values(f),
        },
        sitePermissions: {
          section: "cloud-computer",
          id: "cloud-browser-site-permissions",
          title: m.sitePermissions,
          description: m.sitePermissionsDescription,
        },
        emailCodes: {
          section: "cloud-computer",
          id: "cloud-browser-email-codes",
          title: m.emailCodes,
          description: m.emailCodesDescription,
          options: [f.always_ask, f.always_allow],
        },
        passkeys: { section: "cloud-computer", id: "cloud-browser-passkeys", title: m.passkeys },
      },
      b = (0, s.un)(l.u, ({ get: e }) => {
        let t = e(n.Kw),
          i = e(g, t, { enabled: !1 }).data,
          s = [y.cookies, y.approvals, y.sitePermissions]
        if (e(r.aB)) s.push(y.orbitCookies)
        else {
          let t = e(n.chatGptAuthenticatedAccountId$),
            i = e(n.o8),
            a = e(h, { accountId: t, userId: i }, { enabled: !1 })
          w(a.isError, a.data?.hosts.length) && s.push(y.orbitCookies)
        }
        return (
          i?.email_otp_enabled === !0 && s.push(y.emailCodes),
          i?.webauthn_enabled === !0 && s.push(y.passkeys),
          s
        )
      })
    function w(e, t = 0) {
      return !e && t > 0
    }
  },
  Rf83(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("SPnB"),
      o = i("CWeU"),
      r = i("OFP1"),
      l = i("YJm0"),
      d = i("Qs18"),
      c = i("g2p6"),
      u = i("njS5"),
      p = i("EmRE"),
      g = i("OAko"),
      h = i("OWtl"),
      f = i("OMIV"),
      m = i("jBHQ"),
      y = i("UR81"),
      b = i("Qn5g"),
      w = i("bER6"),
      v = i("uvj6")
    let M = (0, a.YK)({
        workNetworkHelp: {
          id: "settings.dataControls.workNetwork.help",
          defaultMessage: "Allow ChatGPT Work to access the internet while running tasks",
        },
        workResetHelp: {
          id: "settings.dataControls.workReset.help",
          defaultMessage: "Delete files and other data in your Work environment to start fresh",
        },
        importConversationsHelp: {
          id: "settings.dataControls.import.help",
          defaultMessage: "Bring conversations from another service into ChatGPT",
        },
        sharedLinksHelp: {
          id: "settings.dataControls.sharedLinks.help",
          defaultMessage: "Review links you\u2019ve created to share chats",
        },
        informationSharingHelp: {
          id: "settings.dataControls.appSharing.help",
          defaultMessage: "Review which apps can receive your contact information",
        },
        archivedChatsHelp: {
          id: "settings.dataControls.archivedChats.help",
          defaultMessage: "Review or restore chats you\u2019ve archived",
        },
        archiveAllHelp: {
          id: "settings.dataControls.archiveAll.help",
          defaultMessage: "Move your chats to Archived chats so you can restore them later",
        },
        deleteAllHelp: {
          id: "settings.dataControls.deleteAll.help",
          defaultMessage: "Permanently delete all your chats",
        },
        exportDataHelp: {
          id: "settings.dataControls.export.help",
          defaultMessage: "Request a copy of your chat history and account data",
        },
        adsHelp: { id: "settings.dataControls.ads.help", defaultMessage: "Review your ad preferences and activity" },
        marketingHelp: {
          id: "settings.dataControls.marketing.help",
          defaultMessage: "Choose how your data can be used for marketing",
        },
        marketingMeasurement: {
          id: "settings.chatGpt.marketingPrivacy.measurement.label",
          defaultMessage: "Marketing measurement",
        },
        marketingPersonalization: {
          id: "settings.chatGpt.marketingPrivacy.personalization.label",
          defaultMessage: "Personalized marketing",
        },
        location: { id: "settings.chatGpt.dataControls.location", defaultMessage: "Location" },
        workNetwork: { id: "settings.chatGpt.dataControls.networkAccess", defaultMessage: "Work network access" },
        workReset: { id: "chatgpt.settings.data_controls.work_reset.row.label", defaultMessage: "Reset ChatGPT Work" },
        importConversations: {
          id: "settings.chatGpt.dataControls.import.label",
          defaultMessage: "Import conversations",
        },
        sharedLinks: { id: "settings.chatGpt.dataControls.sharedLinks", defaultMessage: "Shared links" },
        training: { id: "settings.chatGpt.dataControls.training", defaultMessage: "Improve the model for everyone" },
        informationSharing: {
          id: "settings.informationSharing.rowTitle",
          defaultMessage: "App access to contact information",
        },
        archivedChats: { id: "settings.chatGpt.dataControls.archivedChats", defaultMessage: "Archived chats" },
        archiveAll: { id: "settings.chatGpt.dataControls.archiveAll", defaultMessage: "Archive all chats" },
        deleteAll: { id: "settings.chatGpt.dataControls.deleteAll", defaultMessage: "Delete all chats" },
        exportData: { id: "settings.chatGpt.dataControls.export.label", defaultMessage: "Export data" },
        ads: { id: "settings.ads.settings.title", defaultMessage: "Ads controls" },
        marketing: { id: "settings.chatGpt.marketingPrivacy.title", defaultMessage: "Marketing privacy" },
      }),
      k = {
        marketingMeasurement: {
          section: "data-controls",
          id: "data-controls-marketing-measurement",
          title: M.marketingMeasurement,
          searchParams: { view: "marketing-privacy" },
          description: (0, a.zR)({
            id: "settings.chatGpt.marketingPrivacy.measurement.description",
            defaultMessage: "These cookies help us measure the effectiveness of our marketing campaigns.",
          }),
        },
        marketingPersonalization: {
          section: "data-controls",
          id: "data-controls-marketing-personalization",
          title: M.marketingPersonalization,
          searchParams: { view: "marketing-privacy" },
          description: (0, a.zR)({
            id: "settings.chatGpt.marketingPrivacy.personalization.description",
            defaultMessage:
              "This helps us personalize and measure OpenAI\u2019s own marketing on third-party platforms.",
          }),
        },
        location: { section: "data-controls", id: "data-controls-location", title: M.location },
        workNetwork: {
          section: "data-controls",
          id: "data-controls-work-network",
          title: M.workNetwork,
          description: M.workNetworkHelp,
        },
        workReset: {
          section: "data-controls",
          id: "data-controls-work-reset",
          title: M.workReset,
          description: M.workResetHelp,
        },
        importConversations: {
          section: "data-controls",
          id: "data-controls-import-conversations",
          title: M.importConversations,
          description: M.importConversationsHelp,
        },
        sharedLinks: {
          section: "data-controls",
          id: "data-controls-shared-links",
          title: M.sharedLinks,
          description: M.sharedLinksHelp,
        },
        training: { section: "data-controls", id: "data-controls-training", title: M.training },
        informationSharing: {
          section: "data-controls",
          id: "data-controls-information-sharing",
          title: M.informationSharing,
          description: M.informationSharingHelp,
        },
        archivedChats: {
          section: "data-controls",
          id: "data-controls-archived-chats",
          title: M.archivedChats,
          description: M.archivedChatsHelp,
        },
        archiveAll: {
          section: "data-controls",
          id: "data-controls-archive-all",
          title: M.archiveAll,
          description: M.archiveAllHelp,
        },
        deleteAll: {
          section: "data-controls",
          id: "data-controls-delete-all",
          title: M.deleteAll,
          description: M.deleteAllHelp,
        },
        exportData: {
          section: "data-controls",
          id: "data-controls-export",
          title: M.exportData,
          description: M.exportDataHelp,
        },
        ads: { section: "data-controls", id: "data-controls-ads", title: M.ads, description: M.adsHelp },
        marketing: {
          section: "data-controls",
          id: "data-controls-marketing",
          title: M.marketing,
          description: M.marketingHelp,
        },
      },
      _ = (0, s.i1)(h.u, (e, { get: t }) => {
        let i = "search" === e ? m.P : f.JW
        return {
          ads: t(b.u),
          importConversations: !1,
          workNetwork: !0,
          informationSharing: t(i, "1850361504"),
          marketing: t(i, "3157804138"),
        }
      }),
      S = (0, s.un)(h.u, ({ get: e }) => e(_, "panel")),
      C = (0, s.i1)(h.u, (e, { get: t }) => {
        let { authenticatedAccountId: i, userId: s, authLoading: a } = t(o.PO),
          n = "search" === e ? t(g.LI, { enabled: !1 }) : t(g.LI),
          d = (0, g.F7)(n.data)
        if (a || null == d || d.id !== i)
          return { sharedLinksAccountId: null, exportData: (!!a || !!n.isPending) && null }
        let c = "workspace" === d.structure,
          u =
            "quorum" !== d.plan_type &&
            (!c ||
              ("search" === e ? t(l.t, d.id, { enabled: !1 }) : t(l.t, d.id)).data?.features?.includes(
                "workspace_share_links",
              ) === !0),
          p = !1
        if (!n.isError && null != s) {
          if ("workspace" !== d.structure) p = !0
          else if ((0, y.V$)(d.plan_type)) {
            let i = "search" === e ? t(r.Jk, d.id, { enabled: !1 }) : t(r.Jk, d.id)
            p = i.isPending
              ? null
              : !i.isError && i.data?.permissions?.includes("chatgpt.workspace.feature.data-export.access") === !0
          }
        }
        return { sharedLinksAccountId: u ? d.id : null, exportData: p }
      }),
      P = (0, s.un)(h.u, ({ get: e }) => e(C, "panel")),
      A = (0, s.un)(h.u, ({ get: e }) => {
        let t = e(u.Je)
        if (null == t || e(c.Sk) !== t.accountId) return null
        let i = (0, g.F7)(e(g.LI).data)
        return i?.id === t.accountId && "personal" === i.structure ? t : null
      }),
      D = (0, s.i1)(h.u, (e, { get: t }) => {
        if (!t("search" === e ? m.P : f.JW, "1625797156")) return null
        let i = t(n.kf),
          s = t(n.chatGptAuthenticatedAccountId$),
          a = t(n.o8)
        if ("loaded" !== i.status || null == s || null == a) return null
        if ("personal" === i.structure) return { accountId: s, userId: a }
        if ("workspace" !== i.structure) return null
        let o = "search" === e ? t(l.t, s, { enabled: !1 }) : t(l.t, s)
        return o.data?.features?.includes("flora") === !0 ? { accountId: s, userId: a } : null
      }),
      T = (0, s.un)(h.u, ({ get: e }) => e(D, "panel")),
      R = (0, s.un)(h.u, ({ get: e }) => {
        if (null == e(c.Sk)) return []
        let t = [k.training, k.archivedChats, k.archiveAll, k.deleteAll],
          i = e(A)
        if (null != i) {
          let s = e(v.nL, i, { enabled: !1 })
          s.isSuccess && !s.isFetching && null != s.data && t.push(v.k5)
        }
        let s = e(C, "search")
        ;(null != s.sharedLinksAccountId && t.push(k.sharedLinks), s.exportData && t.push(k.exportData))
        let a = e(_, "search")
        return (
          a.ads && t.push(k.ads, ...e(w.rz)),
          a.informationSharing && t.push(k.informationSharing),
          a.workNetwork && t.push(k.workNetwork),
          a.importConversations && t.push(k.importConversations),
          e(p.a) && t.push(k.location),
          null != e(D, "search") && t.push(k.workReset),
          a.marketing &&
            (t.push(k.marketing),
            e(d.nk, { enabled: !1 }).isError || t.push(k.marketingMeasurement, k.marketingPersonalization)),
          t
        )
      })
    i.d(t, {}, { AW: k, Hu: P, Nz: T, cP: S, ec: A, zS: R })
  },
  uvj6(e, t, i) {
    var s = i("zoXj"),
      a = i("fo2r"),
      n = i("meUz"),
      o = i("H5Qk"),
      r = i("Kwur"),
      l = i("OWtl"),
      d = i("DDOY"),
      c = i("rvFo"),
      u = i("eShZ")
    let p = "/settings/daybreak_safety_training",
      g = {
        section: "data-controls",
        id: "data-controls-daybreak-safety-training",
        title: (0, o.zR)({
          id: "settings.chatGpt.dataControls.daybreakModelImprovement.title",
          defaultMessage: "Improve the model using Daybreak interactions",
        }),
        description: (0, o.zR)({
          id: "settings.chatGpt.dataControls.daybreakModelImprovement.description",
          defaultMessage:
            "Control if Daybreak interactions are used for improving our models for everyone. Interactions triggering our safety classifiers can be used for safety purposes including improving our models\u2019 safeguards even if this setting is disabled. <link>Learn more</link>.",
        }),
        descriptionSearchValues: { link: d.hr },
      },
      h = (0, a.vU)(l.u, f)
    function f(e) {
      return (0, s.j)({
        queryKey: ["daybreak-safety-training", e.accountId, e.userId],
        staleTime: c.D.ONE_MINUTE,
        refetchOnMount: "always",
        retryOnMount: !0,
        refetchOnWindowFocus: !0,
        queryFn: async ({ signal: t }) => {
          try {
            return await r.Request.safeGet(p, { ...m(e), signal: t })
          } catch (e) {
            if (u.FetchError.hasStatus(e, 404)) return null
            throw e
          }
        },
      })
    }
    function m(e) {
      return { expectedIdentity: e, additionalHeaders: { "ChatGPT-Account-ID": e.accountId, [n.zBc]: e.accountId } }
    }
    i.d(t, {}, { LX: m, cO: f, k5: g, nL: h, qk: p })
  },
  YMEO(e, t, i) {
    i.d(
      t,
      {},
      {
        C: function () {
          return "3466753652"
        },
      },
    )
  },
  MWSJ(e, t, i) {
    var s = i("fo2r"),
      a = i("Kwur"),
      n = i("OWtl"),
      o = i("rvFo"),
      r = i("PLHV"),
      l = i("r8sD")
    let d = (0, s.vU)(n.u, (e) => ({
        staleTime: o.D.SIX_HOURS,
        queryKey: ["chatgpt-personality-types", e],
        queryFn: ({ signal: t }) =>
          a.Request.safeGet("/personality_types", { signal: t, additionalHeaders: { [r.xU]: e } }),
      })),
      c = (0, s.vU)(n.u, (e) => ({
        staleTime: o.D.SIX_HOURS,
        queryKey: ["chatgpt-personality-traits", e],
        queryFn: async ({ signal: t }) =>
          (
            await a.Request.safeGet("/personality_trait_types", { signal: t, additionalHeaders: { [r.xU]: e } })
          ).trait_types.filter(({ deprecated: e }) => !e),
      }))
    i.d(
      t,
      {},
      {
        NU: function (e) {
          return { ...l.x$, options: e?.map(({ label: e }) => ({ localizedText: e })) }
        },
        VA: d,
        XA: c,
        j$: function (e) {
          return {
            section: "personalization",
            id: `personalization-trait-${encodeURIComponent(e.key)}`,
            title: { localizedText: e.label },
            description: l.sx.get(e.key),
            options: e.levels?.map(({ option_label: e }) => ({ localizedText: e })),
          }
        },
      },
    )
  },
  r8sD(e, t, i) {
    var s = i("H5Qk"),
      a = i("DDOY")
    let n = (0, s.YK)({
        bodyPhoto: {
          id: "chatgpt.settings.personalization.virtual_try_on.full_body_photo.row.label",
          defaultMessage: "Full-body reference photo",
        },
        bodyPhotoDescription: {
          id: "chatgpt.settings.personalization.virtual_try_on.full_body_photo.row.description",
          defaultMessage: "Used to show how clothing and accessories look on you",
        },
        facePhoto: { id: "settings.chatGpt.referencePhotos.face", defaultMessage: "Reference photo" },
        facePhotoDescription: {
          id: "settings.chatGpt.referencePhotos.face.description",
          defaultMessage: "This is the photo that ChatGPT refers to when you create an image of yourself",
        },
        customInstructionsHeading: {
          id: "settings.personalization.instructions.title",
          defaultMessage: "Custom instructions",
        },
        chatGptInstructions: { id: "settings.personalization.instructions.chatgpt", defaultMessage: "ChatGPT" },
        moreAboutYou: { id: "settings.chatGpt.personalization.moreAboutYou.label", defaultMessage: "More about you" },
        occupation: { id: "settings.chatGpt.personalization.occupation", defaultMessage: "Occupation" },
        nickname: { id: "settings.chatGpt.personalization.nickname", defaultMessage: "Nickname" },
        instructionsDisabled: {
          id: "settings.chatGpt.personalization.instructions.disabled",
          defaultMessage: "Custom instructions are off",
        },
        instructionsDisabledDescription: {
          id: "settings.chatGpt.personalization.instructions.disabled.description",
          defaultMessage: "Enable your saved instructions and personal details to use them in chats",
        },
        enableInstructions: {
          id: "settings.chatGpt.personalization.instructions.enable",
          defaultMessage: "Enable custom instructions",
        },
        instructionsText: {
          id: "settings.chatGpt.personalization.customInstructions",
          defaultMessage: "ChatGPT instructions",
        },
        writingStyle: { id: "writingStyle.settings.label", defaultMessage: "Reference my writing style" },
        writingStyleDescription: {
          id: "writingStyle.settings.description",
          defaultMessage: "Let ChatGPT use your chats, Library files, and connected apps to write in your style",
        },
        manageSavedMemories: {
          id: "settings.chatGpt.personalization.memory.saved.manage",
          defaultMessage: "Saved memories",
        },
        memorySummary: { id: "settings.chatGpt.personalization.memory.summary", defaultMessage: "Memory summary" },
        chatHistory: {
          id: "settings.chatGpt.personalization.memory.history.enabled",
          defaultMessage: "Reference chat history",
        },
        savedMemory: {
          id: "settings.chatGpt.personalization.memory.saved.enabled",
          defaultMessage: "Reference saved memories",
        },
        unifiedMemory: { id: "settings.chatGpt.personalization.memory.enabled", defaultMessage: "Enable memory" },
        visualAnswersHelp: {
          id: "settings.personalization.visualAnswers.help",
          defaultMessage: "Choose between standard replies and replies with more visual or interactive content",
        },
        visualAnswers: { id: "settings.chatGpt.personalization.visualAnswers.label", defaultMessage: "Visual answers" },
        imageGeneration: {
          id: "settings.chatGpt.personalization.imageGeneration.label",
          defaultMessage: "Image generation",
        },
        baseStyleHelp: {
          id: "settings.personalization.baseStyle.help",
          defaultMessage: "Choose the overall tone of replies",
        },
        baseStyle: { id: "settings.chatGpt.personalization.baseStyle", defaultMessage: "Base style and tone" },
        recordHistory: {
          id: "settings.chatGpt.personalization.recordMode.reference",
          defaultMessage: "Reference record history",
        },
        suggestedPrompts: {
          id: "settings.chatGpt.personalization.personalizedSuggestions",
          defaultMessage: "Personalized suggestions",
        },
        suggestedPromptsDescription: {
          id: "settings.chatGpt.personalization.suggestedPrompts.description",
          defaultMessage:
            "Let ChatGPT personalize suggestions across devices using chats, Pages, files, and connected apps you can access",
        },
        webSearch: { id: "settings.chatGpt.personalization.advanced.web", defaultMessage: "Web search" },
        webSearchDescription: {
          id: "settings.chatGpt.personalization.advanced.web.description",
          defaultMessage: "Let ChatGPT automatically search the web for answers",
        },
        voice: { id: "settings.chatGpt.personalization.advanced.voice", defaultMessage: "ChatGPT Voice" },
        voiceDescription: {
          id: "settings.chatGpt.personalization.advanced.voice.description",
          defaultMessage: "Enable Voice in ChatGPT",
        },
        space: { id: "settings.chatGpt.personalization.advanced.library.space", defaultMessage: "Space search" },
        spaceDescription: {
          id: "settings.chatGpt.personalization.advanced.library.description.space",
          defaultMessage: "Allow ChatGPT to automatically search Space files for answers",
        },
        library: { id: "settings.chatGpt.personalization.advanced.library", defaultMessage: "Library search" },
        libraryDescription: {
          id: "settings.chatGpt.personalization.advanced.library.description",
          defaultMessage: "Allow ChatGPT to automatically search Library files for answers",
        },
        connectors: { id: "settings.chatGpt.personalization.advanced.connectors", defaultMessage: "Connector search" },
        connectorsDescription: {
          id: "settings.chatGpt.personalization.advanced.connectors.description",
          defaultMessage: "Let ChatGPT automatically search connected sources for answers",
        },
        fastAnswers: { id: "settings.chatGpt.personalization.fastAnswers", defaultMessage: "Fast answers" },
        fastAnswersDescription: {
          id: "settings.chatGpt.personalization.fastAnswers.description",
          defaultMessage:
            "ChatGPT can sometimes use its general knowledge to give fast, in-depth answers. These aren\u2019t personalized and don\u2019t use your memory.",
        },
      }),
      o = new Map(
        Object.entries(
          (0, s.YK)({
            warm: {
              id: "settings.chatGpt.personalization.traits.warm.help",
              defaultMessage: "Choose how friendly replies sound",
            },
            enthusiastic: {
              id: "settings.chatGpt.personalization.traits.enthusiastic.help",
              defaultMessage: "Choose how upbeat replies sound",
            },
            emoji: {
              id: "settings.chatGpt.personalization.traits.emoji.help",
              defaultMessage: "Choose how often replies use emoji",
            },
            scannable: {
              id: "settings.chatGpt.personalization.traits.scannable.help",
              defaultMessage: "Choose how often replies use headings and lists",
            },
          }),
        ),
      ),
      r = (0, s.YK)({
        rich: { id: "settings.chatGpt.personalization.visualAnswers.option.default", defaultMessage: "Default" },
        standard: { id: "settings.chatGpt.personalization.visualAnswers.option.simple", defaultMessage: "Simple" },
      }),
      l = { section: "personalization", id: "personalization-unified-memory", title: n.unifiedMemory },
      d = {
        section: "personalization",
        id: "personalization-saved-memory",
        title: n.savedMemory,
        description: (0, s.zR)({
          id: "settings.chatGpt.personalization.memory.saved.enabled.description",
          defaultMessage: "Let ChatGPT save and use memories when responding",
        }),
      },
      c = (0, s.zR)({
        id: "settings.chatGpt.personalization.memory.history.enabled.recent.description",
        defaultMessage: "Let ChatGPT reference recent conversations when responding",
      }),
      u = {
        section: "personalization",
        id: "personalization-chat-history",
        title: n.chatHistory,
        description: (0, s.zR)({
          id: "settings.chatGpt.personalization.memory.history.enabled.all.description",
          defaultMessage: "Let ChatGPT reference all previous conversations when responding",
        }),
        keywords: [c],
      },
      p = {
        section: "personalization",
        id: "personalization-reference-photo",
        title: n.facePhoto,
        description: n.facePhotoDescription,
      },
      g = {
        section: "personalization",
        id: "personalization-full-body-reference-photo",
        title: n.bodyPhoto,
        description: n.bodyPhotoDescription,
      },
      h = {
        section: "personalization",
        id: "personalization-memory-summary",
        title: n.memorySummary,
        description: (0, s.zR)({
          id: "settings.chatGpt.personalization.memory.summary.description.instructionsAndMemories",
          defaultMessage:
            "View an overview of what ChatGPT has learned about you. Use <customInstructions>custom instructions</customInstructions> for information you\u2019d like it to always keep in mind. You can still manage your old <memories>saved memories</memories>.",
        }),
        descriptionSearchValues: { customInstructions: a.hr, memories: a.hr },
      },
      f = {
        section: "personalization",
        id: "personalization-manage-saved-memories",
        title: n.manageSavedMemories,
        description: (0, s.zR)({
          id: "settings.chatGpt.personalization.memory.saved.manage.description",
          defaultMessage: "View and manage details ChatGPT remembers about you",
        }),
      },
      m = {
        section: "personalization",
        id: "personalization-visual-answers",
        title: n.visualAnswers,
        description: n.visualAnswersHelp,
        options: Object.values(r),
      },
      y = {
        section: "personalization",
        id: "personalization-image-generation",
        title: n.imageGeneration,
        description: (0, s.zR)({
          id: "settings.chatGpt.personalization.imageGeneration.description",
          defaultMessage: "Enable image generation on ChatGPT",
        }),
      },
      b = n.customInstructionsHeading,
      w = {
        section: "personalization",
        id: "personalization-chatgpt-instructions",
        title: n.chatGptInstructions,
        keywords: [b],
      },
      v = {
        section: "personalization",
        id: "personalization-enable-chatgpt-instructions",
        title: n.instructionsDisabled,
        description: n.instructionsDisabledDescription,
        keywords: [n.enableInstructions],
        searchParams: { instructions: "chatgpt" },
      },
      M = n.enableInstructions,
      k = {
        instructionsText: {
          section: "personalization",
          id: "personalization-instructions-text",
          title: n.instructionsText,
          searchParams: { instructions: "chatgpt" },
        },
        nickname: {
          section: "personalization",
          id: "personalization-nickname",
          title: n.nickname,
          searchParams: { instructions: "nickname" },
        },
        occupation: {
          section: "personalization",
          id: "personalization-occupation",
          title: n.occupation,
          searchParams: { instructions: "chatgpt" },
        },
        moreAboutYou: {
          section: "personalization",
          id: "personalization-more-about-you",
          title: n.moreAboutYou,
          searchParams: { instructions: "chatgpt" },
        },
      },
      _ = {
        section: "personalization",
        id: "personalization-writing-style",
        title: n.writingStyle,
        description: n.writingStyleDescription,
      },
      S = {
        section: "personalization",
        id: "personalization-base-style",
        title: n.baseStyle,
        description: n.baseStyleHelp,
      },
      C = {
        section: "personalization",
        id: "personalization-suggested-prompts",
        title: n.suggestedPrompts,
        description: n.suggestedPromptsDescription,
      },
      P = {
        section: "personalization",
        id: "personalization-record-history",
        title: n.recordHistory,
        description: (0, s.zR)({
          id: "settings.chatGpt.personalization.recordMode.reference.description",
          defaultMessage:
            "Let ChatGPT reference all previous recording transcripts and notes when responding. <learn>Learn more</learn>",
        }),
        descriptionSearchValues: { learn: a.hr },
      },
      A = {
        section: "personalization",
        id: "personalization-fast-answers",
        title: n.fastAnswers,
        description: n.fastAnswersDescription,
      },
      D = {
        section: "personalization",
        id: "personalization-web-search",
        title: n.webSearch,
        description: n.webSearchDescription,
      },
      T = { section: "personalization", id: "personalization-voice", title: n.voice, description: n.voiceDescription },
      R = {
        section: "personalization",
        id: "personalization-library-search",
        title: n.library,
        description: n.libraryDescription,
      },
      I = { ...R, title: n.space, description: n.spaceDescription },
      z = {
        section: "personalization",
        id: "personalization-connectors",
        title: n.connectors,
        description: n.connectorsDescription,
      }
    i.d(
      t,
      {},
      {
        $p: function ({
          canManageMemories: e,
          hasUnifiedMemorySetting: t,
          hasLegacyMemorySetting: i,
          usesMemorySummary: s,
        }) {
          return { memorySummary: e && s ? h : null, manageSavedMemories: e && (i || (t && !s)) ? f : null }
        },
        AR: v,
        D: w,
        FK: function ({
          isFedramp: e,
          libraryAllowed: t,
          libraryGate: i,
          connectorGate: s,
          spaceEnabled: a,
          waitForEligibility: n,
        }) {
          return {
            webSearch: D,
            voice: !1 !== e && (n || null != e) ? null : T,
            library: i && (!0 === t || (!n && !1 !== t)) ? (a ? I : R) : null,
            connectors: s ? z : null,
          }
        },
        Hv: k,
        Jj: function ({ hasUnifiedMemorySetting: e, referenceHistoryAvailable: t }) {
          return { memory: e ? l : d, chatHistory: !e && t ? u : null }
        },
        K1: "2128165686",
        Ml: y,
        Mq: "573202630",
        Ny: "224248639",
        W_: m,
        Xo: M,
        Y4: A,
        Z: "890187595",
        dB: b,
        dF: "3017902351",
        fH: "2151067420",
        fx: C,
        hH: "798638120",
        kk: c,
        kn: function (e, t, i) {
          let s = t && i
          return { face: e || s ? p : null, body: s ? g : null }
        },
        s4: r,
        se: function (e, t) {
          return e && t
        },
        sx: o,
        wp: P,
        x$: S,
        yM: _,
        zy: "3466753652",
      },
    )
  },
  NE1W(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("SPnB"),
      o = i("g2p6"),
      r = i("OWtl"),
      l = i("bMLJ"),
      d = i("pdFc"),
      c = i("Xy9z"),
      u = i("LjYy"),
      p = i("UR81")
    let g = d.RH.filter((e) => "student" !== e).map((e) => ({ id: e, displayValue: d.h6[e] })),
      h = g.flatMap((e) =>
        "something_else" === e.id ? [...Object.entries(c.j).map(([e, t]) => ({ id: e, displayValue: t })), e] : [e],
      ),
      f = (0, a.YK)({
        student: { id: "settings.chatGpt.personalization.role.education.student", defaultMessage: "Student" },
        faculty_professor: {
          id: "settings.chatGpt.personalization.role.education.faculty",
          defaultMessage: "Faculty / Educator",
        },
        researcher: { id: "settings.chatGpt.personalization.role.education.researcher", defaultMessage: "Researcher" },
        academic_administrator: {
          id: "settings.chatGpt.personalization.role.education.administrator",
          defaultMessage: "Academic Administrator",
        },
        campus_staff: { id: "settings.chatGpt.personalization.role.education.staff", defaultMessage: "Campus Staff" },
        it_technology_leader: {
          id: "settings.chatGpt.personalization.role.education.technology",
          defaultMessage: "IT/Technology Leader",
        },
        other: { id: "settings.chatGpt.personalization.role.education.other", defaultMessage: "Other" },
      }),
      m = (0, a.YK)({
        teacher: { id: "settings.chatGpt.personalization.role.k12.teacher", defaultMessage: "Teacher" },
        administrator_district_leader: {
          id: "settings.chatGpt.personalization.role.k12.administrator",
          defaultMessage: "Administrator / District Leader",
        },
        it_staff: {
          id: "settings.chatGpt.personalization.role.k12.technology",
          defaultMessage: "IT / Technical Staff",
        },
        others: { id: "settings.chatGpt.personalization.role.k12.others", defaultMessage: "Others" },
      }),
      y = Object.entries(f).map(([e, t]) => ({ id: e, displayValue: t })),
      b = Object.entries(m).map(([e, t]) => ({ id: e, displayValue: t })),
      w = (0, a.zR)({ id: "settings.chatGpt.personalization.role.label", defaultMessage: "Role" })
    ;(0, s.un)(r.u, ({ get: e }) => {
      var t
      let i = e(o.Sk),
        s = e(n.chatGptAuthenticatedAccountId$),
        a = e(n.chatGptAuthenticatedUserId$),
        r = e(n.kf),
        d = e(n.m0)
      if (null == i || i !== s || null == a || r?.status !== "loaded" || "workspace" !== r.structure) return null
      let c =
        (t = null != d && "plan" in d ? d.plan : null) === u.x.K12
          ? b
          : (0, p.V$)(t)
            ? y
            : (0, p.vg)(t)
              ? l.$d
              : (0, p.Hw)(t)
                ? h
                : g
      return {
        accountId: i,
        userId: a,
        roleOptions: c,
        entry: {
          section: "personalization",
          id: "personalization-workspace-role",
          title: w,
          searchParams: { instructions: "chatgpt" },
          options: c.map(({ displayValue: e }) => e),
        },
      }
    })
  },
  CywN(e, t, i) {
    var s = i("fo2r"),
      a = i("CWeU"),
      n = i("OFP1"),
      o = i("mq2k"),
      r = i("OWtl")
    let l = (0, s.i1)(r.u, (e, { get: t }) => {
      let { authenticatedAccountId: i, userId: s } = t(a.PO)
      return null != i && null != s && "allowed" === t(n.lN).status && !0 === t(o.Y, e)
    })
    i.d(t, {}, { d: l })
  },
  U4Xt(e, t, i) {
    var s = i("H5Qk")
    let a = (0, s.YK)({
        title: { id: "settingsModal.accountPin.title", defaultMessage: "Account PIN" },
        rowDescription: {
          id: "settingsModal.accountPin.rowDescription.access",
          defaultMessage: "Control how you access your locked chats.",
        },
        createPinLabel: { id: "settingsModal.accountPin.createPin.label", defaultMessage: "Create account PIN" },
        createPinDescription: {
          id: "settingsModal.accountPin.createPin.description.new_messages",
          defaultMessage:
            "Create a PIN to lock and hide the chats you choose. Once locked, new messages in that chat won\u2019t contribute to memory.",
        },
        createPinButton: { id: "settingsModal.accountPin.createPin.button", defaultMessage: "Create a PIN" },
        changePinLabel: { id: "settingsModal.accountPin.changePin.label", defaultMessage: "Change PIN" },
        changePinButton: { id: "settingsModal.accountPin.changePin.button", defaultMessage: "Change" },
        resetPinLabel: { id: "settingsModal.accountPin.resetPin.label", defaultMessage: "Reset PIN" },
        resetPinDescription: {
          id: "settingsModal.accountPin.resetPin.description",
          defaultMessage: "Only reset your PIN if you forgot your current one.",
        },
        resetPinButton: { id: "settingsModal.accountPin.resetPin.button", defaultMessage: "Reset" },
      }),
      n = (0, s.YK)({
        ...a,
        unlockTitle: { id: "lockedChats.pin.title", defaultMessage: "Enter PIN" },
        currentPinTitle: { id: "settingsModal.accountPin.currentPin.title", defaultMessage: "Current PIN" },
        createNewPinTitle: { id: "settingsModal.accountPin.createNewPin.title", defaultMessage: "Create new PIN" },
        resetWarningTitle: { id: "settingsModal.accountPin.resetWarning.title", defaultMessage: "Reset your PIN?" },
        resetWarningDescription: {
          id: "settingsModal.accountPin.resetWarning.description",
          defaultMessage:
            "Resetting your PIN lets you create a new PIN, but deletes all content protected by your previous PIN.",
        },
        resetWarningConfirm: {
          id: "settingsModal.accountPin.resetWarning.confirm",
          defaultMessage: "Reset PIN & Delete",
        },
        currentPinInput: { id: "settings.chatGpt.security.accountPin.currentPinInput", defaultMessage: "Current PIN" },
        confirmPinInput: {
          id: "settings.chatGpt.security.accountPin.confirmPinInput",
          defaultMessage: "Confirm new PIN",
        },
        newPinInput: { id: "settings.chatGpt.security.accountPin.newPinInput", defaultMessage: "New PIN" },
        invalid: { id: "settings.chatGpt.security.accountPin.invalid", defaultMessage: "Enter a four-digit PIN" },
        mismatch: {
          id: "settings.chatGpt.security.accountPin.mismatch",
          defaultMessage: "Those PINs do not match. Try again.",
        },
        incorrect: {
          id: "settings.chatGpt.security.accountPin.incorrect",
          defaultMessage: "That PIN is incorrect. Try again.",
        },
        actionFailed: {
          id: "settings.chatGpt.security.accountPin.actionFailed",
          defaultMessage: "Locked chats are temporarily unavailable. Try again.",
        },
        createSubmit: { id: "settings.chatGpt.security.accountPin.createSubmit", defaultMessage: "Create PIN" },
        changeSubmit: { id: "settings.chatGpt.security.accountPin.changeSubmit", defaultMessage: "Change PIN" },
        continue: { id: "settings.chatGpt.security.accountPin.continue", defaultMessage: "Continue" },
      })
    i.d(t, {}, { L: n })
  },
  VWTw(e, t, i) {
    var s = i("H5Qk"),
      a = i("vw1R")
    let n = (0, s.YK)({
        advanced: {
          id: "settings.chatGpt.security.advancedProtection.title",
          defaultMessage: "Advanced account security",
        },
        cyber: { id: "settings.chatGpt.security.cyber.title", defaultMessage: "Daybreak" },
        recoveryKeys: {
          id: "settings.chatGpt.security.advancedProtection.recoveryKeys.title",
          defaultMessage: "Recovery keys",
        },
        disable: {
          id: "settings.chatGpt.security.advancedProtection.disable.title",
          defaultMessage: "Disable advanced account security",
        },
        yubikey: { id: "settings.chatGpt.security.passkeys.yubikey", defaultMessage: "Get a YubiKey bundle" },
      }),
      o = {
        advanced: {
          section: "security",
          id: "security-advanced-account-security",
          title: n.advanced,
          description: (0, s.zR)({
            id: "settings.chatGpt.security.advancedProtection.description",
            defaultMessage:
              "Use stronger sign-in protections and additional safeguards to help prevent unauthorized access to your account",
          }),
        },
        cyber: {
          section: "security",
          id: "security-daybreak",
          title: n.cyber,
          description: (0, s.zR)({
            id: "settings.chatGpt.security.cyber.description",
            defaultMessage: "Check your eligibility for Daybreak access",
          }),
        },
        recoveryKeys: {
          section: "security",
          id: "security-recovery-keys",
          title: n.recoveryKeys,
          searchParams: { view: "advanced-protection" },
          description: (0, s.zR)({
            id: "settings.chatGpt.security.advancedProtection.recoveryKeys.description",
            defaultMessage:
              "Recovery keys help you regain access to your account if you lose your sign-in methods. Keep them stored somewhere safe. If you lose your recovery keys or think someone else has them, you can replace them here. Replacing them will invalidate the old keys.",
          }),
        },
        disable: {
          section: "security",
          id: "security-disable-advanced-account-security",
          title: n.disable,
          searchParams: { view: "advanced-protection" },
          description: (0, s.zR)({
            id: "settings.chatGpt.security.advancedProtection.disable.description",
            defaultMessage:
              "This removes additional protections. Once disabled, you'll use standard sign-in and account recovery methods.",
          }),
        },
        yubikey: { section: "security", id: "security-yubikey", title: n.yubikey, searchParams: { view: "passkeys" } },
      }
    i.d(
      t,
      {},
      {
        Z9: o,
        dA: function (e, t) {
          return t && null != e && (!0 === e.aas_eligible || !0 === e.advanced_protection_mode_enabled)
        },
        p2: function (e, t) {
          return e && null != t && !(0, a.o)(t)
        },
      },
    )
  },
  pQJN(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("OAko"),
      o = i("OWtl"),
      r = i("JYRT")
    let l = (0, a.YK)({
        csp: { id: "settings.chatGpt.security.apps.enforceCsp.title", defaultMessage: "Enforce CSP for custom apps" },
        cspOverview: {
          id: "settings.chatGpt.security.apps.enforceCsp.overview.title",
          defaultMessage: "Enforce CSP in developer mode",
        },
        deviceCode: {
          id: "settings.chatGpt.security.deviceCode.codexAndOffice.label",
          defaultMessage: "Enable device code sign-in for Codex, Excel, PowerPoint, and Word",
        },
      }),
      d = {
        csp: { section: "security", id: "security-csp-for-custom-apps", title: l.csp },
        deviceCode: {
          section: "security",
          id: "security-device-code-sign-in",
          title: l.deviceCode,
          description: (0, a.zR)({
            id: "settings.chatGpt.security.deviceCode.codexAndOffice.description",
            defaultMessage:
              "Use device codes to sign in to Codex in remote or headless environments, or to ChatGPT in Excel, PowerPoint, and Word through your browser. Exercise caution, as device codes can be phished. Never share a device code.",
          }),
        },
      },
      c = { ...d.csp, title: l.cspOverview },
      u = (0, s.i1)(o.u, (e, { get: t }) => {
        let i = t(n.LI).data?.accounts?.find(({ id: t }) => t === e),
          s = t(r.X, "2562735250")
        return {
          csp: null != i && !i.is_fedramp_compliant_workspace && s?.get("enabled", !1) === !0,
          deviceCode: i?.structure === "personal",
        }
      })
    i.d(
      t,
      {},
      {
        JO: d,
        RS: function (e) {
          return e ? c : d.csp
        },
        qc: u,
      },
    )
  },
  tzt8(e, t, i) {
    let s = (0, i("H5Qk").YK)({
      title: { id: "chatgpt.settings.security.history.title", defaultMessage: "Security history" },
      description: {
        id: "chatgpt.settings.security.history.description",
        defaultMessage: "Review login activity and changes to your security settings.",
      },
    })
    i.d(t, {}, { d: s })
  },
  a7x6(e, t, i) {
    var s = i("gBBO"),
      a = i("rvFo"),
      n = i("eShZ"),
      o = i("FBm3"),
      r = i("AzPI")
    let l = ["chatgpt-security-history-availability"]
    function d(e) {
      return n.FetchError.hasStatus(e, 401, 403, 404)
    }
    function c(e, t, i, s) {
      ;(e.setQueryDefaults(l, { gcTime: 1 / 0 }), e.setQueryData(l, { accountId: t, userId: i, available: s }))
    }
    function u(e) {
      return (
        (e instanceof Error && "AbortError" === e.name) ||
        (e instanceof n.FetchError && (499 === e.status || "account_changed" === e.errorCode))
      )
    }
    function p(e, t, i) {
      return o.IN.safeGet("/accounts/user_events", { ...e, signal: i, parameters: { query: { limit: 20, cursor: t } } })
    }
    i.d(
      t,
      {},
      {
        P: function (e, t) {
          return {
            queryKey: ["chatgpt-security", e, "history", t],
            enabled: !!e.trim() && !!t?.trim(),
            queryFn: ({ client: i, pageParam: s, signal: a }) => {
              var l, u, g, h, f
              let m, y, b
              return (
                (l = i),
                (u = e),
                (g = t),
                (h = s),
                (f = a),
                (m = performance.now()),
                (y = null == h ? "initial" : "pagination"),
                (b = p((0, o.cQ)(u, g), h?.cursor, f))
                  .then(
                    (e) => {
                      let t = e.events.length > 0
                      ;(!f.aborted && (t || null == e.next_cursor) && c(l, u, g, t || h?.earlierPagesHaveEvents === !0),
                        (0, r.f)("security_history_request_completed", {
                          phase: y,
                          outcome: f.aborted ? "cancelled" : "success",
                          duration_ms: performance.now() - m,
                          event_count: e.events.length,
                          visible_event_count: e.events.length,
                          has_next_page: null != e.next_cursor,
                        }))
                    },
                    (e) => {
                      let t = {
                        phase: y,
                        outcome: f.aborted ? "cancelled" : "error",
                        duration_ms: performance.now() - m,
                      }
                      ;(e instanceof n.FetchError && null != e.responseStatus && (t.http_status = e.responseStatus),
                        !f.aborted && d(e) && c(l, u, g, !1),
                        (0, r.f)("security_history_request_completed", t))
                    },
                  )
                  .catch(() => {}),
                b
              )
            },
            initialPageParam: null,
            getNextPageParam: (e, t, i) =>
              null == e.next_cursor
                ? void 0
                : {
                    cursor: e.next_cursor,
                    earlierPagesHaveEvents: e.events.length > 0 || i?.earlierPagesHaveEvents === !0,
                  },
            maxPages: 5,
            gcTime: 0,
            refetchOnMount: "always",
            staleTime: a.D.ONE_MINUTE,
            retry: !1,
          }
        },
        SR: function (e, t) {
          return {
            queryKey: l,
            enabled: !1,
            gcTime: 1 / 0,
            select: (i) => (0, s.s)(i, { accountId: e, userId: t }) && i.available,
          }
        },
        _f: function (e, t, i) {
          let s = i ? 3 : 1
          return {
            queryKey: ["chatgpt-security", e, "history-overview", s, t],
            enabled: !!e.trim() && !!t?.trim(),
            queryFn: async ({ client: i, signal: a }) => {
              try {
                let l = await (async function (e, t, i, s) {
                  let a,
                    l = performance.now(),
                    c = { outcome: "scan_limit", request_count: 0 },
                    g = [],
                    h = new Set()
                  try {
                    let n = (0, o.cQ)(e, t)
                    for (let e = 0; e < 5; e += 1) {
                      c.request_count = e + 1
                      let t = await p(n, a, s)
                      if ((g.push(...t.events.slice(0, i - g.length)), g.length === i)) break
                      let o = t.next_cursor
                      if (null == o || h.has(o)) {
                        c.outcome = null == o ? "empty" : "repeated_cursor"
                        break
                      }
                      ;((a = o), h.add(a))
                    }
                    return (g.length > 0 && (c.outcome = "available"), g)
                  } catch (i) {
                    let e = i instanceof n.FetchError ? i : void 0
                    if (s.aborted || u(i)) throw ((c.outcome = "cancelled"), i)
                    if ((e?.responseStatus != null && (c.http_status = e.responseStatus), e?.status === 404))
                      return ((c.outcome = "error"), [])
                    let t = g.length > 0 && !d(i)
                    if (((c.outcome = t ? "partial" : "error"), t)) return g
                    throw i
                  } finally {
                    ;(0, r.f)("security_history_availability_checked", {
                      ...c,
                      outcome: s.aborted ? "cancelled" : c.outcome,
                      duration_ms: performance.now() - l,
                    })
                  }
                })(e, t, s, a)
                return (a.aborted || c(i, e, t, l.length > 0), l)
              } catch (s) {
                throw (a.aborted || u(s) || c(i, e, t, !1), s)
              }
            },
            gcTime: 0,
            refetchOnMount: "always",
            staleTime: a.D.ONE_MINUTE,
            retry: !1,
          }
        },
        r0: d,
      },
    )
  },
  AzPI(e, t, i) {
    i.d(t, {}, { U: function (e, t) {}, f: function (e, t = {}) {} })
  },
  c0c0(e, t, i) {
    let s = (0, i("H5Qk").YK)({
        totp: { id: "settings.chatGpt.security.authenticator", defaultMessage: "Authenticator app" },
        authenticatorDescription: {
          id: "settings.chatGpt.security.mfa.authenticatorDescription",
          defaultMessage: "Use one-time codes from an authenticator app",
        },
        push_auth: { id: "settings.chatGpt.security.mfa.push", defaultMessage: "Push notifications" },
        sms: { id: "settings.chatGpt.security.mfa.sms", defaultMessage: "Text message" },
        setupTotp: {
          id: "settings.chatGpt.security.mfa.overview.setup.authenticator",
          defaultMessage: "Use an authenticator code",
        },
        setupSms: { id: "settings.chatGpt.security.mfa.overview.setup.text", defaultMessage: "Add text message" },
        setupSmsDescription: {
          id: "settings.chatGpt.security.mfa.smsDescription",
          defaultMessage: "Get 6-digit verification codes by SMS or WhatsApp based on your country code",
        },
        group: { id: "settings.chatGpt.security.mfa.title", defaultMessage: "Multi-factor authentication (MFA)" },
      }),
      a = {
        totp: {
          section: "security",
          id: "security-authenticator",
          title: s.totp,
          description: s.authenticatorDescription,
        },
        push_auth: { section: "security", id: "security-push", title: s.push_auth },
        sms: { section: "security", id: "security-text-message", title: s.sms },
        group: { section: "security", id: "security-multi-factor-authentication", title: s.group },
      },
      n = {
        totp: { ...a.totp, title: s.setupTotp, keywords: [s.totp] },
        sms: { ...a.sms, title: s.setupSms, description: s.setupSmsDescription },
      }
    i.d(
      t,
      {},
      {
        _J: function (e, t, i) {
          let { totp: s, push_auth: o, sms: r } = e.factors,
            l = !t || !i,
            d = []
          if (l) {
            let e = s[0]?.id
            d.push({ factor: "totp", entry: t && void 0 === e ? n.totp : a.totp, id: e })
          }
          if (
            (!0 === e.show_push_auth && d.push({ factor: "push_auth", entry: a.push_auth, id: o?.id }),
            l && !0 === e.show_sms)
          ) {
            let e = r[0]?.id
            d.push({ factor: "sms", entry: t && void 0 === e ? n.sms : a.sms, id: e })
          }
          return d
        },
        a0: n,
        fZ: a,
      },
    )
  },
  h5qp(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("SPnB"),
      o = i("YJm0"),
      r = i("g2p6"),
      l = i("OAko"),
      d = i("OWtl"),
      c = i("jBHQ"),
      u = i("ncJQ"),
      p = i("U4Xt"),
      g = i("VWTw"),
      h = i("FBm3"),
      f = i("pQJN"),
      m = i("tzt8"),
      y = i("a7x6"),
      b = i("c0c0")
    let w = (0, a.YK)({
        passkeys: {
          id: "settings.chatGpt.security.loginMethods.passkeys.title",
          defaultMessage: "Passkeys and security keys",
        },
        password: { id: "settings.chatGpt.security.password.title", defaultMessage: "Password" },
        sessions: { id: "settings.chatGpt.security.activeSessions", defaultMessage: "Active sessions" },
        linkedApps: {
          id: "settings.chatGpt.security.linkedApps.signInWithChatGpt.title",
          defaultMessage: "Sign in with ChatGPT",
        },
        manageConnections: {
          id: "settings.chatGpt.security.linkedApps.manageConnections.label",
          defaultMessage: "Manage connections",
        },
      }),
      v = (0, a.YK)({
        label: { id: "settings.chatGpt.security.loginMethods.email.label", defaultMessage: "Email" },
        identifierDescription: {
          id: "settings.chatGpt.security.loginMethods.email.identifierDescription",
          defaultMessage: "Your email identifies your account",
        },
        loginDescription: {
          id: "settings.chatGpt.security.loginMethods.email.loginDescription",
          defaultMessage: "Log in with a code sent to your email",
        },
      }),
      M = (0, a.YK)({
        passkey: { id: "settings.chatGpt.security.loginMethods.passkeys.enroll", defaultMessage: "Add a passkey" },
        email: { id: "settings.chatGpt.security.loginMethods.email.add", defaultMessage: "Add email" },
        password: { id: "settings.chatGpt.security.loginMethods.password.addAction", defaultMessage: "Add password" },
      }),
      k = (0, a.YK)({
        linkedApps: {
          id: "settings.chatGpt.security.overview.linkedApps.title",
          defaultMessage: "Logging in to external apps",
        },
        sessions: { id: "settings.chatGpt.security.overview.sessions.title", defaultMessage: "Where you're logged in" },
      }),
      _ = {
        passkeys: {
          section: "security",
          id: "security-passkeys",
          title: w.passkeys,
          description: (0, a.zR)({
            id: "settings.chatGpt.security.passkeys.description",
            defaultMessage: "Use a phishing-resistant alternative to passwords",
          }),
        },
        password: {
          section: "security",
          id: "security-password",
          title: w.password,
          description: (0, a.zR)({
            id: "settings.chatGpt.security.password.description",
            defaultMessage: "Manage the password you use to log in",
          }),
        },
        email: {
          section: "security",
          id: "security-email",
          title: v.label,
          keywords: [v.identifierDescription, v.loginDescription],
        },
        sessions: {
          section: "security",
          id: "security-active-sessions",
          title: w.sessions,
          keywords: [k.sessions],
          description: (0, a.zR)({
            id: "settings.chatGpt.security.sessions.description",
            defaultMessage:
              "View all devices that have accessed your account. You can review active sessions, remove trusted devices, or use Log out all to end all sessions.",
          }),
        },
        linkedApps: {
          section: "security",
          id: "security-linked-apps",
          title: w.linkedApps,
          searchParams: { view: "linked-apps" },
          keywords: [k.linkedApps, w.manageConnections],
          description: (0, a.zR)({
            id: "settings.chatGpt.security.linkedApps.description",
            defaultMessage:
              "Review other apps and sites you\u2019ve signed in to with ChatGPT, and manage what they can access",
          }),
        },
        history: { section: "security", id: "security-history", title: m.d.title, description: m.d.description },
        accountPin: {
          section: "security",
          id: "security-account-pin",
          title: p.L.title,
          description: p.L.rowDescription,
        },
      },
      S = {
        passkeys: { ..._.passkeys, keywords: [M.passkey] },
        email: { ..._.email, title: M.email },
        password: { ..._.password, keywords: [M.password] },
      },
      C = { ..._.linkedApps, description: void 0, title: w.manageConnections },
      P = (0, s.vU)(d.u, (e, { get: t }) => (0, y.SR)(e, t(n.o8))),
      A = (0, s.vU)(d.u, ({ accountId: e, showPreview: t }, { get: i }) => (0, y._f)(e, i(n.o8), t)),
      D = (0, s.i1)(d.u, ({ accountId: e, search: t }, { get: i }) => {
        let s = t ? i(o.t, e, { enabled: !1 }).data : i(o.t, e).data
        return {
          accountPin: null != i(n.chatGptAuthenticatedUserId$) && i(c.P, "2726095122"),
          linkedApps: s?.account.is_fedramp_compliant_workspace === !1,
        }
      }),
      T = (0, s.vU)(d.u, (e) => (0, h.dI)(e).mfa),
      R = (0, s.vU)(d.u, (e) => (0, h.dI)(e).changePassword),
      I = (0, s.vU)(d.u, (e) => (0, h.dI)(e).addPassword),
      z = (0, s.vU)(d.u, (e) => (0, h.dI)(e).protection),
      x = (0, s.vU)(d.u, (e) => (0, h.dI)(e).cyber)
    function O(e, t) {
      return !0 === e ? "change" : !1 === e && !0 === t ? "add" : null
    }
    function G(e, t, i) {
      return e && (t || i)
    }
    let E = (0, s.un)(d.u, ({ get: e }) => {
      let t = e(r.Sk)
      if (null == t) return []
      let i = [_.sessions],
        s = e(c.P, "3325635058"),
        a = e(n.PO),
        d = e(u.wJ),
        p = null != d
      if (s && null != d) {
        let { email: t, canAdd: s } = e(u.DM, { ...d, search: !0 })
        t ? i.push(_.email) : s && i.push(S.email)
      }
      let h = e(T, t, { enabled: !1 }),
        m = e(o.t, t, { enabled: !1 }).data,
        y = e(z, t, { enabled: !1 })
      if (h.isSuccess && G(null != a.email, m?.features?.includes("mfa") === !0, !0 === h.data.mfa_enabled_v2)) {
        var w, v, M
        let e
        ;((!s || p) &&
          i.push(
            s && 0 === h.data.factors.passkeys.length && "function" == typeof PublicKeyCredential
              ? S.passkeys
              : _.passkeys,
          ),
          i.push(
            ...((w = h.data),
            (v = y.isSuccess ? y.data?.advanced_protection_mode_enabled !== !1 : void 0),
            (M = !s && null != m && !0 !== m.account.is_fedramp_compliant_workspace),
            (e = (0, b._J)(w, s, !1 !== v)),
            [b.fZ.group, ...e.flatMap(({ factor: e, entry: t }) => ("totp" === e && M ? [t, g.Z9.yubikey] : [t]))]),
          ))
      }
      let k = e(R, t, { enabled: !1 }),
        C = e(I, t, { enabled: !1 }),
        A = O(k.isSuccess ? !0 === k.data.eligible : void 0, C.isSuccess ? !0 === C.data.eligible : void 0)
      ;(!s || (p && y.isSuccess && !0 !== y.data.advanced_protection_mode_enabled)) &&
        null != A &&
        i.push(s && "add" === A ? S.password : _.password)
      let E = e(D, { accountId: t, search: !0 })
      ;(0, g.dA)(y.data, y.isSuccess) &&
        (i.push(g.Z9.advanced),
        y.data?.advanced_protection_mode_enabled === !0 && i.push(g.Z9.recoveryKeys, g.Z9.disable))
      let U = e(x, t, { enabled: !1 }).data,
        H = e(l.LI).data?.accounts?.find(({ id: e }) => e === t)?.plan_type
      ;(0, g.p2)(U?.tac1_enabled === !0, H) && i.push(g.Z9.cyber)
      let F = e(f.qc, t)
      ;(F.csp && i.push((0, f.RS)(e(c.P, "3325635058"))), F.deviceCode && i.push(f.JO.deviceCode))
      let q = e(P, t)
      return (
        q.isSuccess && q.data && i.push(_.history),
        E.accountPin && i.push(_.accountPin),
        E.linkedApps && i.push(_.linkedApps),
        i
      )
    })
    i.d(t, {}, { B4: _, It: M, J2: A, QM: v, bj: C, gE: O, kU: D, pY: k, uF: G, zo: E })
  },
  WOLr(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("g2p6"),
      o = i("OWtl"),
      r = i("Y6nA"),
      l = i("OMIV"),
      d = i("O666"),
      c = i("RlnO")
    let u = (0, a.YK)({
        rootHelp: {
          id: "settings.chatGpt.safety.timeManagementLink",
          defaultMessage: "View your schedule and change quiet hours",
        },
        quiet: { id: "settings.chatGpt.timeManagement.quietHours.title", defaultMessage: "Quiet hours" },
        study: { id: "settings.chatGpt.timeManagement.studyHours.title", defaultMessage: "Study hours" },
      }),
      p = {
        root: {
          section: "safety",
          id: "safety-time-management",
          title: (0, r.G)("time-management"),
          description: u.rootHelp,
        },
        quiet: {
          section: "safety",
          id: "safety-quiet-hours",
          title: u.quiet,
          searchParams: { view: "time-management" },
        },
        study: {
          section: "safety",
          id: "safety-study-hours",
          title: u.study,
          searchParams: { view: "time-management" },
        },
      },
      g = (0, s.un)(
        o.u,
        ({ get: e }) =>
          e(n.s6).data?.eligibleNowOrBefore === !0 &&
          e(d.$Q, "67629032")?.get("enable_chatgpt_time_management_settings", !1) === !0,
      ),
      h = (0, s.un)(o.u, ({ get: e }) => {
        if ("allowed" !== e(c.t).status || e(l.RS)) return []
        let t = e(n.s6, { enabled: !1 })
        return !t.isError &&
          t.data?.eligibleNowOrBefore === !0 &&
          e(d.H$, { layer: "67629032", parameter: "enable_chatgpt_time_management_settings", disableExposureLog: !0 })
          ? Object.values(p)
          : []
      })
    i.d(t, {}, { Jk: p, Se: g, nI: h })
  },
  SKDE(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("OWtl"),
      o = i("RlnO"),
      r = i("PVHB")
    let l = (0, a.YK)({
        add: { id: "settingsModal.trustedContacts.addTrustedContact", defaultMessage: "Add contact" },
        resend: { id: "settingsModal.trustedContacts.resendInvitation", defaultMessage: "Resend invitation" },
        cancel: { id: "settingsModal.trustedContacts.cancelInvitation", defaultMessage: "Cancel invitation" },
        remove: { id: "settingsModal.trustedContacts.removeTrustedContact", defaultMessage: "Remove contact" },
      }),
      d = {
        add: { section: "trusted-contact", id: "trusted-contact-add", title: l.add },
        resend: { section: "trusted-contact", id: "trusted-contact-resend", title: l.resend },
        cancel: { section: "trusted-contact", id: "trusted-contact-cancel", title: l.cancel },
        remove: { section: "trusted-contact", id: "trusted-contact-remove", title: l.remove },
      },
      c = (0, s.vU)(n.u, ({ accountId: e, userId: t }) => ({ ...(0, r.sL)(t, e).enabled, staleTime: 3e4 })),
      u = (0, s.vU)(n.u, ({ accountId: e, userId: t }) => ({ ...(0, r.sL)(t, e).list, staleTime: 3e4 })),
      p = (0, s.un)(n.u, ({ get: e }) => {
        let t = e(o.t)
        if ("allowed" !== t.status) return []
        let i = { accountId: t.accountId, userId: t.userId },
          s = e(c, i)
        if (!s.isSuccess || !0 !== s.data) return []
        let a = e(u, i, { enabled: !1 })
        if (!a.isSuccess) return []
        let n = a.data?.contacts[0]
        return null == n ? [d.add] : "pending" === n.status ? [d.resend, d.cancel] : [d.remove]
      })
    i.d(t, {}, { Kc: p, RQ: u, SN: c, qW: d })
  },
  TNdK(e, t, i) {
    var s = i("niyd"),
      a = i("V6y6"),
      n = i("wBBm"),
      o = i("fo2r"),
      r = i("meUz"),
      l = i("ASxG"),
      d = i("Dgwo"),
      c = i("Biv6"),
      u = i("B81s"),
      p = i("sLlu"),
      g = i("OWtl"),
      h = i("WFY2"),
      f = i("b6Vw")
    let m = (0, r.Bic)(f.c),
      y = l.g1P(l.YjP(), l.Pq9())
    function b(e, t) {
      var i, s, a
      let n
      return Object.assign(structuredClone(e), {
        features: {
          ...((i = e.features), (s = f.c), (a = t), { ...((n = y.safeParse(i)).success ? n.data : {}), [s]: a }),
        },
      })
    }
    i.d(
      t,
      {},
      {
        C: function () {
          let e,
            t,
            i,
            r,
            l,
            f,
            y = (0, s.c)(17),
            w = (0, o.gh)(g.u),
            v = (0, a.jE)(),
            M = (0, o.Ul)(c.Dc),
            { data: k } = (0, o._U)(u.I2, M),
            _ = (0, p.B)()
          y[0] !== M ? ((e = [...u.Kj, M]), (y[0] = M), (y[1] = e)) : (e = y[1])
          let S = e
          return (
            y[2] !== M || y[3] !== w || y[4] !== k?.configWriteTarget?.filePath
              ? ((t = (e) => {
                  let { enabled: t } = e
                  return (0, d.V)(w, M).sendRequest("config/batchWrite", {
                    edits: [{ keyPath: m, value: t, mergeStrategy: "upsert" }],
                    filePath: k?.configWriteTarget?.filePath ?? null,
                    expectedVersion: null,
                    reloadUserConfig: !0,
                  })
                }),
                (y[2] = M),
                (y[3] = w),
                (y[4] = k?.configWriteTarget?.filePath),
                (y[5] = t))
              : (t = y[5]),
            y[6] !== v || y[7] !== S
              ? ((i = async (e) => {
                  let { enabled: t } = e
                  await v.cancelQueries({ queryKey: S })
                  let i = v.getQueryData(S)
                  return (
                    v.setQueryData(S, (e) =>
                      null == e ? e : { ...e, response: { ...e.response, config: b(e.response.config, t) } },
                    ),
                    { previousUserConfig: i }
                  )
                }),
                (r = (e, t, i) => {
                  ;(h.v.error("Failed to update Chronicle config", { safe: { error: String(e) }, sensitive: {} }),
                    v.setQueryData(S, i?.previousUserConfig))
                }),
                (y[6] = v),
                (y[7] = S),
                (y[8] = i),
                (y[9] = r))
              : ((i = y[8]), (r = y[9])),
            y[10] !== _
              ? ((l = async () => {
                  await Promise.all([_(u.Kj), _(["user-saved-config"])])
                }),
                (y[10] = _),
                (y[11] = l))
              : (l = y[11]),
            y[12] !== t || y[13] !== i || y[14] !== r || y[15] !== l
              ? ((f = { mutationFn: t, onMutate: i, onError: r, onSettled: l }),
                (y[12] = t),
                (y[13] = i),
                (y[14] = r),
                (y[15] = l),
                (y[16] = f))
              : (f = y[16]),
            (0, n.n)(f)
          )
        },
        n: b,
      },
    )
  },
  HkFY(e, t, i) {
    var s = i("fo2r"),
      a = i("meUz"),
      n = i("BVdX"),
      o = i("TjCl"),
      r = i("yGJW"),
      l = i("B81s"),
      d = i("Gg2s"),
      c = i("OWtl"),
      u = i("g2LP"),
      p = i("b6Vw")
    let g = (0, s.i1)(c.u, (e, { get: t }) => t(l.I2, e).data?.configReadSucceeded === !0),
      h = (0, s.i1)(c.u, (e, { get: t }) => {
        let { data: i } = t(d.u9, e)
        return null != i && null != (0, o.N)(i)
      }),
      f = (0, s.i1)(c.u, (e, { get: t }) => {
        let { data: i } = t(l.I2, e),
          { data: s } = t(d.u9, e),
          a = null == s ? void 0 : (0, o.N)(s),
          r = (0, n.v)(i?.config)
        return i?.configReadSucceeded === !0 && a?.enabled === !0 && r.generateMemories && r.useMemories
      })
    i.d(
      t,
      {},
      {
        M4: f,
        Ur: async function ({ enableMemories: e, getChronicleState: t }) {
          await e()
          let i = await t().catch(() => null)
          return i?.enabled !== !0
            ? "enable_required"
            : "running" === i.recorderState || "paused" === i.recorderState || "starting" === i.activationState
              ? "already_active"
              : "retry_required"
        },
        Yu: async function (e, { hostId: t, setMemoryFeatureEnabled: i, writeMemoryConfig: s }) {
          let { data: c } = e.get(l.I2, t),
            { data: g } = e.get(d.u9, t),
            h = null == g ? void 0 : (0, o.N)(g)
          if (c?.configReadSucceeded !== !0 || null == h) throw Error("Memories prerequisites are unavailable")
          let f = c.config,
            m = (0, n.v)(f),
            y = !0 === h.enabled,
            b = y && m.generateMemories && m.useMemories
          if (
            !(await (async function ({
              memoryFeatureEnabled: e,
              generateMemoriesEnabled: t,
              useMemoriesEnabled: i,
              setMemoryFeatureEnabled: s,
              writeMemoryConfig: a,
            }) {
              let n = [],
                o = []
              ;(e || n.push(s()),
                t || o.push({ keyPath: "memories.generate_memories", value: !0 }),
                i || o.push({ keyPath: "memories.use_memories", value: !0 }),
                o.length > 0 && n.push(a(o)))
              let r = await Promise.all(n)
              if (r.some((e) => "okOverridden" === e.status)) throw Error("Memories settings are overridden")
              return r.length > 0
            })({
              memoryFeatureEnabled: y,
              generateMemoriesEnabled: m.generateMemories,
              useMemoriesEnabled: m.useMemories,
              setMemoryFeatureEnabled: i,
              writeMemoryConfig: s,
            }))
          )
            return
          let w = {
            chronicleResearchPreviewEnabled: !0 === (0, a.bzs)(f, p.c),
            chronicleResearchPreviewVisible: !1,
            isMemoryFeatureEnabled: y,
            memoryConfig: m,
          }
          ;(0, u.$_)({
            productLogger: e.get(r.YV),
            previousEnabled: b,
            selectedEnabled: !0,
            settingName: "memories",
            state: (0, u.OJ)(w, {
              isMemoryFeatureEnabled: !0,
              memoryConfigPatch: { generateMemories: !0, useMemories: !0 },
            }),
          })
        },
        ii: h,
        or: g,
      },
    )
  },
  tdod(e, t, i) {
    i.d(t, {
      Pp: () => w,
      f6: () => b,
      DM: () => y,
      C9: () => C,
      Ep: () => _,
      Jy: () => v,
      L_: () => k,
      B0: () => P,
      Qq: () => M,
      q$: () => S,
    })
    var s = i("fo2r"),
      a = i("SGsN"),
      n = i("svjy"),
      o = i("B81s"),
      r = i("sLlu"),
      l = i("GaA7"),
      d = i("OWtl"),
      c = i("TNdK"),
      u = i("mVYi")
    let p = ["chronicle-state"],
      g = ["chronicle-settings"],
      h = ["chronicle-applications"]
    var f = i("Q1jt")
    let m = { id: "chronicle-settings" },
      y = (0, s.RD)(d.u, () => ({
        enabled: null != l.appServices.chronicle,
        queryKey: p,
        queryFn: () => A().getState(),
        refetchOnMount: "always",
        refetchOnWindowFocus: !0,
        retry: !1,
        staleTime: 1e3,
      })),
      b = (0, s.RD)(d.u, () => ({
        enabled: null != l.appServices.chronicle,
        queryKey: g,
        queryFn: () => A().getSettings(),
        refetchOnMount: "always",
        retry: !1,
        staleTime: 0,
      })),
      w = (0, s.RD)(d.u, () => ({
        enabled: null != l.appServices.chronicle,
        queryKey: h,
        queryFn: () => A().listApplications(),
        retry: !1,
        staleTime: 1 / 0,
      })),
      v = (0, s.vU)(d.u, (e) => ({
        enabled: null != l.appServices.chronicle && e.length > 0,
        queryKey: [...h, "selected", e],
        queryFn: () => A().resolveApplications(e),
        retry: !1,
        staleTime: 1 / 0,
      })),
      M = (0, s.aP)(d.u, ({ scope: e }) => ({
        mutationKey: ["chronicle", "set-enabled"],
        mutationFn: ({ enabled: e }) => A().setEnabled(e),
        onSuccess: (t, { hostId: i }) => {
          ;(e.query.setData(y, t),
            e.query.setData(o.I2, i, (e) =>
              null == e ? e : { ...e, response: { ...e.response, config: (0, c.n)(e.response.config, t.enabled) } },
            ),
            Promise.all([
              (0, r.y)(e.queryClient, o.Kj),
              (0, r.y)(e.queryClient, ["user-saved-config"]),
              (0, r.y)(e.queryClient, p),
              e.queryClient.invalidateQueries({ queryKey: ["plugins"] }),
              e.queryClient.invalidateQueries({ queryKey: ["skills"] }),
              (0, r.y)(e.queryClient, g),
              (0, r.y)(e.queryClient, u.II),
            ]))
        },
      })),
      k = (0, s.aP)(d.u, ({ scope: e }) => ({
        mutationKey: ["chronicle", "retry-activation"],
        mutationFn: () => A().retryActivation(),
        onSuccess: async (t) => {
          ;(e.query.setData(y, t),
            await (0, r.y)(e.queryClient, p),
            t.enabled ||
              (await Promise.all([(0, r.y)(e.queryClient, o.Kj), (0, r.y)(e.queryClient, ["user-saved-config"])])))
        },
      })),
      _ = (0, s.aP)(d.u, ({ scope: e }) => ({
        mutationKey: ["chronicle", "pause-resume"],
        mutationFn: (e) => ("paused" === e ? A().resume() : A().pause()),
        onSuccess: async (t) => {
          ;(e.query.setData(y, t), await (0, r.y)(e.queryClient, p))
        },
      })),
      S = (0, s.aP)(d.u, ({ scope: e }) => ({
        mutationKey: ["chronicle", "update-application"],
        scope: m,
        mutationFn: async ({ application: e, observed: t }) => {
          let i = A(),
            s = await i.getSettings()
          return i.updateSettings((0, f.l9)(s, e.bundleIdentifier, t))
        },
        onSuccess: async (t) => {
          ;(e.query.setData(b, t), await (0, r.y)(e.queryClient, g))
        },
      })),
      C = (0, s.aP)(d.u, ({ scope: e }) => ({
        mutationKey: ["chronicle", "clear-history"],
        mutationFn: ({ interval: e, scope: t }) => A().clearHistory(t, e),
        onSuccess: async (t, { showSuccessToast: i = !0 }) => {
          ;(await (0, r.y)(e.queryClient, u.II),
            i &&
              e
                .get(a.Id)
                .success(
                  e
                    .get(n.g)
                    .formatMessage({
                      id: "settings.chronicle.history.clearSuccessToast",
                      defaultMessage: "History cleared \u2014 ChatGPT memory may take up to 6 hours to update",
                      description:
                        "Toast shown after clearing Computer history, explaining that previously consolidated ChatGPT memories can take up to six hours to update",
                    }),
                ))
        },
      })),
      P = (0, s.aP)(d.u, ({ scope: e }) => ({
        mutationKey: ["chronicle", "save-settings"],
        scope: m,
        mutationFn: async (e) => {
          let t = A(),
            i = await t.getSettings()
          return t.updateSettings((0, f.I)(i, e))
        },
        onSuccess: async (t) => {
          ;(e.query.setData(b, t), await (0, r.y)(e.queryClient, g))
        },
      }))
    function A() {
      let e = l.appServices.chronicle
      if (null == e) throw Error("Computer history is unavailable")
      return e
    }
  },
  Q1jt(e, t, i) {
    var s = i("v2mk")
    function a(e, t, i) {
      return n(i, e.observation.allowlist, e.observation.blocklist).flatMap((e) => {
        if (e.scope !== t) return []
        let i = "app" === t ? e.bundleID : e.urlDomain
        return null == i ? [] : [i]
      })
    }
    function n(e, t, i) {
      return "observe" === e ? i : t
    }
    function o(e, t) {
      return e.filter((e) => "app" !== e.scope || e.bundleID !== t)
    }
    i.d(
      t,
      {},
      {
        I: function (e, t) {
          let i = e.observation.allowlist.filter((e) => !(0, s.E)(e.scope, "app", "url")),
            a = e.observation.blocklist.filter((e) => !(0, s.E)(e.scope, "app", "url")),
            o = t.applicationBundleIdentifiers.map((e) => ({ scope: "app", bundleID: e, urlDomain: null })),
            r = t.urlDomains.map((e) => ({ scope: "url", bundleID: null, urlDomain: e }))
          return (
            n(t.defaultApplicationBehavior, i, a).push(...o),
            n(t.defaultURLBehavior, i, a).push(...r),
            {
              ...e,
              observation: {
                ...e.observation,
                defaultApplicationBehavior: t.defaultApplicationBehavior,
                defaultURLBehavior: t.defaultURLBehavior,
                allowlist: i,
                blocklist: a,
              },
            }
          )
        },
        bR: function (e) {
          return {
            defaultApplicationBehavior: e.observation.defaultApplicationBehavior,
            applicationBundleIdentifiers: a(e, "app", e.observation.defaultApplicationBehavior),
            defaultURLBehavior: e.observation.defaultURLBehavior,
            urlDomains: a(e, "url", e.observation.defaultURLBehavior),
          }
        },
        l9: function (e, t, i) {
          let s = { scope: "app", bundleID: t, urlDomain: null },
            a = o(e.observation.allowlist, t),
            n = o(e.observation.blocklist, t)
          return (
            "observe" === e.observation.defaultApplicationBehavior ? i || n.push(s) : i && a.push(s),
            { ...e, observation: { ...e.observation, allowlist: a, blocklist: n } }
          )
        },
        p2: function (e, t) {
          let i = e.observation,
            s = i.allowlist.some((e) => "app" === e.scope && e.bundleID === t),
            a = i.blocklist.some((e) => "app" === e.scope && e.bundleID === t)
          return "observe" === i.defaultApplicationBehavior ? !a : s
        },
      },
    )
  },
  b6Vw(e, t, i) {
    i.d(t, {}, { c: "chronicle" })
  },
  efYx(e, t, i) {
    var s = i("fo2r"),
      a = i("meUz"),
      n = i("H5Qk"),
      o = i("B81s"),
      r = i("GaA7"),
      l = i("OWtl"),
      d = i("HkFY"),
      c = i("tdod")
    let u = (0, n.YK)({
        enable: { id: "settings.chronicle.enable", defaultMessage: "Computer history" },
        permissions: { id: "settings.chronicle.permissions.title", defaultMessage: "Permissions" },
        indicatorHelp: {
          id: "settings.chronicle.indicator.help",
          defaultMessage: "See recording status in your menu bar",
        },
        indicator: { id: "settings.chronicle.showIndicatorInMenuBar", defaultMessage: "Show indicator in menu bar" },
      }),
      p = {
        enable: { section: "chronicle", id: "chronicle-enable", title: u.enable },
        permissions: { section: "chronicle", id: "chronicle-permissions", title: u.permissions },
        indicator: {
          section: "chronicle",
          id: "chronicle-indicator",
          title: u.indicator,
          description: u.indicatorHelp,
        },
      },
      g = (0, s.i1)(l.u, (e, { get: t }) => {
        let i = t(o.I2, e),
          s = !0 === (0, a.bzs)(i.data?.config, "chronicle"),
          n = t(c.DM, { enabled: s }),
          r = t(c.Qq),
          l = t(c.L_),
          u = r.isPending && r.variables?.enabled === !0,
          p = n.data ?? l.data ?? r.data,
          g = u || (p?.enabled ?? s),
          h = t(d.or, e),
          f = t(d.ii, e),
          m = h && f,
          y = t(d.M4, e)
        return {
          state: n.data,
          isChronicleConfigured: s,
          isUserConfigLoading: i.isLoading,
          isMemoryConfigConfirmed: h,
          isMemoryFeatureAvailable: f,
          memoriesEnabled: y,
          areMemoryPrerequisitesKnown: m,
          currentState: p,
          activationInProgress: u || l.isPending || p?.activationState === "starting",
          showComputerHistorySettings: g && (y || !m),
          isServiceUnavailable: n.isError || n.errorUpdatedAt > n.dataUpdatedAt,
        }
      }),
      h = (0, s.i1)(l.u, (e, { get: t }) => {
        if (null == r.appServices.chronicle) return []
        let i = t(g, e)
        return i.showComputerHistorySettings
          ? Object.values(p)
          : i.areMemoryPrerequisitesKnown && !i.isUserConfigLoading
            ? [p.enable]
            : []
      })
    i.d(t, {}, { AM: p, bI: g, eW: h })
  },
  fY3G(e, t, i) {
    var s = i("H5Qk")
    let a = {
      updates: {
        section: "general-settings",
        id: "classic-windows-updates",
        title: (0, s.zR)({ id: "settings.classicWindows.updates", defaultMessage: "Updates" }),
        description: (0, s.zR)({
          id: "settings.windows.updates.help",
          defaultMessage: "Check for a newer version of the desktop app",
        }),
      },
      launchAtLogin: {
        section: "general-settings",
        id: "classic-windows-launch-at-login",
        title: (0, s.zR)({ id: "settings.classicWindows.launchAtLogin", defaultMessage: "Launch at Login" }),
        description: (0, s.zR)({
          id: "settings.windows.launchAtLogin.help",
          defaultMessage: "Open the app when you sign in to Windows",
        }),
      },
      companionHotkey: {
        section: "general-settings",
        id: "classic-windows-companion-hotkey",
        title: (0, s.zR)({ id: "settings.classicWindows.companionHotkey", defaultMessage: "Companion window hotkey" }),
        description: (0, s.zR)({
          id: "settings.windows.companionShortcut.help",
          defaultMessage: "Choose the keys that open the companion window",
        }),
      },
    }
    i.d(t, {}, { _: a })
  },
  uMwG(e, t, i) {
    var s = i("niyd"),
      a = i("V6y6"),
      n = i("wBBm"),
      o = i("fo2r"),
      r = i("jwbD"),
      l = i("SPnB"),
      d = i("CWeU"),
      c = i("OFP1"),
      u = i("h6fL"),
      p = i("GaA7"),
      g = i("OWtl"),
      h = i("OMIV"),
      f = i("rvFo"),
      m = i("kK7d")
    let y = (0, o.un)(g.u, ({ get: e }) => {
      let { authMethod: t, authLoading: i } = e(d.PO),
        s = (0, r.TE)(t),
        a = e(h.JW, "2826489636"),
        n = (i || s) && e(h.JW, "1168186395") && e(h.JW, "3816307151"),
        o = n ? e(c.L5) : null,
        l = n && (void 0 === o ? void 0 : (o?.cloudAccess ?? !0))
      return { cloudInstructionsEnabled: l, unifiedInstructions: a || l }
    })
    function b(e) {
      return ["cloud-user-preferences", e]
    }
    function w(e) {
      return (0, o.Ul)(l.o8)
    }
    let v = (0, o.vU)(g.u, (e) => ({
        queryKey: b(e),
        queryFn: ({ signal: e }) => m.CodexRequest.safeGet("/wham/settings/user", { signal: e }),
        enabled: null != e,
        retry: !1,
        staleTime: f.D.FIVE_MINUTES,
      })),
      M = (0, o.vU)(g.u, ({ accountId: e, userId: t }) => ({
        queryKey: ["cloud-preferences-config", e, t],
        queryFn: () => m.CodexRequest.safeGet("/wham/settings/configs/user-preferences"),
        enabled: null != e && null != t,
        retry: !1,
        staleTime: f.D.FIVE_MINUTES,
      }))
    i.d(
      t,
      {},
      {
        $g: M,
        Gn: y,
        If: w,
        Zl: function () {
          let e,
            t = (0, s.c)(3),
            { accountId: i, userId: a } = (0, u.As)()
          return (
            t[0] !== i || t[1] !== a
              ? ((e = { accountId: i, userId: a }), (t[0] = i), (t[1] = a), (t[2] = e))
              : (e = t[2]),
            (0, o._U)(M, e)
          )
        },
        ky: v,
        sN: function () {
          let e,
            t,
            i,
            o,
            r,
            l = (0, s.c)(13),
            { accountId: d, userId: c } = (0, u.As)(),
            g = w(c),
            h = (0, a.jE)()
          return (
            l[0] !== d || l[1] !== g
              ? ((e = ["update-cloud-user-preferences", d, g]),
                (t = (e) => {
                  if (null == d || null == g) throw Error("Sign in to update preferences")
                  return m.CodexRequest.safePatch("/wham/settings/user", {
                    expectedIdentity: { accountId: d, userId: g },
                    requestBody: e,
                  })
                }),
                (l[0] = d),
                (l[1] = g),
                (l[2] = e),
                (l[3] = t))
              : ((e = l[2]), (t = l[3])),
            l[4] !== g ? ((i = () => ({ queryKey: b(g) })), (l[4] = g), (l[5] = i)) : (i = l[5]),
            l[6] !== h
              ? ((o = async (e, t, i) => {
                  null != i &&
                    ((void 0 !== t.custom_instructions ||
                      void 0 !== t.communication_guide ||
                      void 0 !== t.communication_guide_enabled) &&
                      (await (p.appServices?.queryCache ?? p.appServices?.clientCoordination)?.invalidateQueryCache({
                        queryKey: [...i.queryKey],
                      })),
                    h.setQueryData(i.queryKey, e))
                }),
                (l[6] = h),
                (l[7] = o))
              : (o = l[7]),
            l[8] !== e || l[9] !== t || l[10] !== i || l[11] !== o
              ? ((r = { mutationKey: e, mutationFn: t, onMutate: i, onSuccess: o }),
                (l[8] = e),
                (l[9] = t),
                (l[10] = i),
                (l[11] = o),
                (l[12] = r))
              : (r = l[12]),
            (0, n.n)(r)
          )
        },
        wJ: function () {
          let { userId: e } = (0, u.As)(),
            t = w(e)
          return (0, o._U)(v, t)
        },
      },
    )
  },
  VbfX(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("SPnB"),
      o = i("KH2l"),
      r = i("hXam"),
      l = i("WrZv"),
      d = i("Htvp"),
      c = i("uSFS"),
      u = i("OWtl"),
      p = i("Sptq"),
      g = i("DDOY"),
      h = i("jBHQ"),
      f = i("O666"),
      m = i("uMwG")
    let y = "579168209",
      b = ["pr_open", "every_push", "smart_detect"],
      w = ["critical", "high", "medium", "low"],
      v = { section: "code-review", searchParams: { tab: "cloud" } },
      M = { section: "code-review", searchParams: { tab: "app" } },
      k = (0, a.YK)({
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
      _ = (0, a.YK)({
        chatgpt: { id: "settings.codeReview.copyLinkTarget.chatgpt", defaultMessage: "ChatGPT link" },
        provider: { id: "settings.codeReview.copyLinkTarget.provider", defaultMessage: "Provider link" },
      })
    function S() {
      return { "code-review-tab": k.codeReviewTab, github: k.browserSettings }
    }
    let C = {
        automatic: { ...v, id: "automatic-code-review", title: k.automatic, description: k.automaticDescription },
        trigger: {
          ...v,
          id: "code-review-trigger",
          title: k.trigger,
          description: k.triggerDescription,
          options: b.map((e) => ({ ...k.triggerOption, values: { value: e } })),
        },
        exhaustive: { ...v, id: "exhaustive-code-review", title: k.exhaustive, description: k.exhaustiveDescription },
        credits: { ...v, id: "code-review-credits", title: k.credits, description: k.creditsDescription },
        automaticSecurity: {
          ...v,
          id: "automatic-security-review",
          title: k.automaticSecurity,
          description: k.automaticSecurityDescription,
        },
        securityTrigger: {
          ...v,
          id: "security-review-trigger",
          title: k.securityTrigger,
          description: k.securityTriggerDescription,
        },
        automaticSeverity: {
          ...v,
          id: "automatic-security-severity",
          title: k.automaticSeverity,
          description: k.automaticSeverityDescription,
          options: w.map((e) => ({ ...k.severityOption, values: { value: e } })),
        },
        manualSeverity: {
          ...v,
          id: "manual-security-severity",
          title: k.manualSeverity,
          description: k.manualSeverityDescription,
          options: w.map((e) => ({ ...k.severityOption, values: { value: e } })),
        },
        securityCredits: {
          ...v,
          id: "security-review-credits",
          title: k.securityCredits,
          description: (0, a.zR)({
            id: "settings.codeReview.security.credits.description",
            defaultMessage:
              "Security reviews use this account's shared Codex allowance. Turn this on to use credits after that allowance runs out. This also applies to 'Review Everyone' security reviews you've enabled. <link>View usage</link>.",
          }),
          descriptionSearchValues: { link: g.hr },
        },
        linkTarget: { ...M, id: "code-review-link-target", title: k.linkTarget },
        collapseTestFiles: {
          ...M,
          id: "code-review-collapse-test-files",
          title: d.p,
          description: (0, a.zR)({
            id: "settings.codeReview.collapseTestFiles.description",
            defaultMessage: "Turn off to see test diffs expanded when you open a review",
          }),
        },
        copyLinkTarget: {
          ...M,
          id: "code-review-copy-link-target",
          title: k.copyLinkTarget,
          options: Object.values(_),
        },
        provider: { ...M, id: "code-review-provider", title: k.provider },
        instructions: { ...M, id: "personal-code-review-instructions", title: r._.title },
      },
      P = (0, s.un)(u.u, ({ get: e }) => {
        let t = e(p.z),
          i = []
        if ((t.navigation.visible && i.push(l.dP, l.f_, ...l.Qh.map(({ entry: e }) => e)), t.app.visible)) {
          let t = e(f.H$, { layer: "2115119119", parameter: "enabled", disableExposureLog: !0 })
          ;(i.push({ ...C.linkTarget, options: Object.values(S()) }),
            e(h.P, o.m6) && i.push(C.copyLinkTarget),
            i.push(C.collapseTestFiles, { ...C.provider, options: A(t).map((e) => k[e]) }, C.instructions))
        }
        if (!t.cloud.visible) return i
        let { userId: s, authenticatedAccountId: a, authLoading: r } = e(n.PO),
          d = e(n.o8)
        if (r || null == d) return i
        let u = e(m.ky, d, { enabled: !1 }).data
        if (null == u) return i
        i.push(C.automatic, C.trigger, C.exhaustive)
        let g = e(c.Cn)?.canManageCreditSettings === !0
        if ((g && i.push(C.credits), null == u.security_review)) return i
        let b = u.security_review.trigger_policy ?? "code_review"
        i.push(
          C.automaticSecurity,
          { ...C.securityTrigger, options: D(e(h.P, y), b).map((e) => ({ ...k.triggerOption, values: { value: e } })) },
          C.automaticSeverity,
          C.manualSeverity,
        )
        let w = e(m.$g, { accountId: a, userId: s }, { enabled: !1 }).data
        return (
          T(g, w?.security_review_credits_available, u.allow_credits_for_security_reviews) && i.push(C.securityCredits),
          i
        )
      })
    function A(e) {
      return e ? ["github", "gitlab"] : ["github"]
    }
    function D(e, t) {
      return e || "smart_detect" === t
        ? ["pr_open", "every_push", "smart_detect", "code_review"]
        : ["pr_open", "every_push", "code_review"]
    }
    function T(e, t, i) {
      return e && null != i && (!0 === t || !0 === i)
    }
    i.d(t, {}, { Cx: y, Eh: D, Jd: b, Mv: C, OL: _, a6: S, cH: P, e8: T, fG: A, fz: w, gt: k })
  },
  FMyD(e, t, i) {
    i.d(t, { eu: () => w, FO: () => M, Bx: () => v })
    var s = i("fo2r"),
      a = i("H5Qk")
    i("ChYf")
    var n = i("SPnB"),
      o = i("OFP1"),
      r = i("svjy"),
      l = i("OWtl"),
      d = i("amW0"),
      c = i("q3j5"),
      u = i("TjnS"),
      p = i("imTH"),
      g = i("nhJp"),
      h = i("jiwy")
    let f = (0, s.un)(l.u, ({ get: e }) => {
      if (!e(g.tQ) || !e(h.VK)) return null
      let t = e(n.chatGptAuthenticatedAccountId$),
        i = e(n.chatGptAuthenticatedUserId$)
      if (null == t || null == i) return null
      let s = e(p.Tr)?.find((e) => e.is_primary)
      return s?.status === "active" && null != s.active_root_thread_id && (0, u.LZ)(s)
        ? {
            accountId: t,
            userId: i,
            dotId: s.id,
            name: (0, c.x)(s.display_name) ? e(r.g).formatMessage(d.z) : s.display_name,
          }
        : null
    })
    var m = i("uMwG"),
      y = i("pjIx")
    let b = {
        section: "personalization",
        id: "personalization-codex-instructions",
        title: y.i.codexInstructionsNavTitle,
        keywords: [y.i.customInstructions],
      },
      w = {
        "custom-instructions": b,
        "cloud-custom-instructions": b,
        "local-custom-instructions": {
          section: "personalization",
          id: "personalization-codex-local-instructions",
          title: y.i.localCustomInstructions,
        },
        "agents-md": { section: "personalization", id: "personalization-agents-md", title: y.i.agentsMd },
      },
      v = {
        section: "personalization",
        id: "personalization-dot-instructions",
        title: (0, a.zR)({
          id: "settings.personalization.instructions.dotSearchTitle",
          defaultMessage: "Dot custom instructions",
        }),
      },
      M = (0, s.i1)(l.u, (e, { get: t }) => {
        let { cloudInstructionsEnabled: i, unifiedInstructions: s } = t(m.Gn),
          a = t(f),
          r = i ? t(n.chatGptAuthenticatedAccountId$) : e,
          l = !1 === s,
          d = t(o.TV),
          c = !0 === i || t(o.ph)
        return {
          browserCodexAvailable: !1,
          cloudInstructionsEnabled: i,
          codexInstructionsAllowed: l ? d : void 0 !== i && null != r && c,
          dot: a,
          localInstructionsOnly: l,
          nativeInstructionsAllowed: d,
          unifiedInstructions: s,
        }
      })
  },
  EYQD(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("OWtl"),
      o = i("pjIx")
    ;(0, s.vP)(n.u, null)
    let r = {
      enable: {
        section: "personalization",
        id: "personalization-enable-codex-memories",
        title: o.i.enableMemories,
        keywords: [o.i.memory],
        description: (0, a.zR)({
          id: "settings.memory.enableMemoriesDescription.host",
          defaultMessage:
            "Create memories from chats on {hostName} and use them to personalize future chats on {hostName}",
        }),
        descriptionSearchValues: { hostName: "" },
      },
      toolAssisted: {
        section: "personalization",
        id: "personalization-tool-assisted-codex-memories",
        title: o.i.allowMemoryGenerationFromToolAssistedTasks,
        description: (0, a.zR)({
          id: "settings.memory.allowMemoryGenerationFromToolAssistedTasksDescription",
          defaultMessage: "Generate memories from chats that used MCP tools or web search",
        }),
      },
      reset: {
        section: "personalization",
        id: "personalization-reset-codex-memories",
        title: o.i.resetMemories,
        description: (0, a.zR)({
          id: "settings.memory.resetMemoriesDescription.host",
          defaultMessage: "Delete all Codex memories for {hostName}",
        }),
        descriptionSearchValues: { hostName: "" },
      },
    }
    i.d(
      t,
      {},
      {
        $d: r,
        q1: function ({ featuresFailed: e, featuresLoading: t, config: i, featureAvailable: s }) {
          return e || i?.configReadSucceeded === !1
            ? "failed"
            : t || null == i
              ? "loading"
              : s
                ? "ready"
                : "unavailable"
        },
      },
    )
  },
  qUZq(e, t, i) {
    var s = i("LZjH"),
      a = i("meUz"),
      n = i("RHhA")
    function o(e) {
      switch (e) {
        case "macOS":
        case "linux":
          return ["chrome"]
        case "windows":
          return ["chrome", "edge"]
      }
    }
    i.d(
      t,
      {},
      {
        BT: function (e, t) {
          let i = (0, n.t)(),
            s = [a.DVx.chrome]
          return (
            i === a.x1u.Dev
              ? s.unshift(a.DVx.chromeDev)
              : a.x1u.isInternal(i) && s.unshift(a.DVx.chromeInternal, a.DVx.chromeDev),
            t && (s = [a.DVx.browser]),
            s.map((t) => e.find(({ plugin: e }) => e.id === t)).find((e) => null != e) ?? null
          )
        },
        N8: function ({ isInstalled: e, isLoading: t, storeUrl: i }) {
          return t ? null : e ? "manage" : null == i ? null : "install"
        },
        ju: o,
        mV: function (e, t) {
          let i = o(t)
          return Object.keys(s.Ypn)
            .filter(s.rUV)
            .filter((t) => !i.includes(t) && e?.includes(t) === !0)
        },
      },
    )
  },
  WRcv(e, t, i) {
    i.d(t, { B: () => b, C: () => y })
    var s = i("fo2r"),
      a = i.p + "assets/microsoft-excel-large.b760a00d05.png",
      n = i.p + "assets/microsoft-powerpoint-large.58328e77d1.png",
      o = i.p + "assets/microsoft-word-large.62e4aa6518.png",
      r = i("wLMK"),
      l = i("XYHU"),
      d = i("BA9i"),
      c = i("Epxj"),
      u = i("ueue"),
      p = i("OWtl"),
      g = i("jBHQ"),
      h = i("m213"),
      f = i("tgIT")
    let m = [
      {
        description: f.m.microsoftExcelDescription,
        disableTooltip: f.m.microsoftExcelDisableTooltip,
        enableTooltip: f.m.microsoftExcelEnableTooltip,
        entry: { section: "computer-use", id: "microsoft-excel-document-control-app", title: f.m.microsoftExcel },
        icon: a,
        matchesPlugin: d.V0,
        toggleAriaLabel: f.m.microsoftExcelToggleAria,
      },
      {
        description: f.m.microsoftPowerPointDescription,
        disableTooltip: f.m.microsoftPowerPointDisableTooltip,
        enableTooltip: f.m.microsoftPowerPointEnableTooltip,
        entry: {
          section: "computer-use",
          id: "microsoft-powerpoint-document-control-app",
          title: f.m.microsoftPowerPoint,
        },
        icon: n,
        matchesPlugin: d.ho,
        requiresPowerPointGate: !0,
        toggleAriaLabel: f.m.microsoftPowerPointToggleAria,
      },
      {
        description: f.m.microsoftWordDescription,
        disableTooltip: f.m.microsoftWordDisableTooltip,
        enableTooltip: f.m.microsoftWordEnableTooltip,
        entry: { section: "computer-use", id: "microsoft-word-document-control-app", title: f.m.microsoftWord },
        icon: o,
        matchesPlugin: d._c,
        toggleAriaLabel: f.m.microsoftWordToggleAria,
      },
    ]
    function y({ aliasesEnabled: e, platform: t, plugins: i, powerPointEnabled: s }) {
      return e && ("macOS" === t || "windows" === t)
        ? m.flatMap((e) => {
            if (e.requiresPowerPointGate && !s) return []
            let t = i.find(e.matchesPlugin)
            return null == t ? [] : [{ ...e, plugin: t }]
          })
        : []
    }
    let b = (0, s.i1)(p.u, ({ hostId: e, computerUse: t, externalBrowserUse: i }, { get: s }) => {
      let a = s(g.P, d.J4)
      if (!a) return []
      let n = s(c.qF, { accountId: null, cacheOnly: !0, hostId: e, roots: [] }),
        o = s(u.WY, e)
      return n.isError || o.isError
        ? []
        : y({
            aliasesEnabled: a,
            platform: (0, l.tR)(s(r.V, { enabled: !1 }).data?.platform),
            plugins: (0, h.W)({
              installedPlugins: n.data,
              localPlugins: o.data,
              computerUse: t,
              externalBrowserUse: i,
              messages: !1,
            }),
            powerPointEnabled: s(g.P, d.tN),
          }).map(({ entry: e }) => e)
    })
  },
  m213(e, t, i) {
    var s = i("i5ac"),
      a = i.n(s),
      n = i("ueue"),
      o = i("RHhA")
    i.d(
      t,
      {},
      {
        W: function ({ installedPlugins: e, localPlugins: t, computerUse: i, externalBrowserUse: s, messages: r }) {
          return (0, n.PM)({
            plugins: (0, n.Qc)({
              buildFlavor: (0, o.t)(),
              plugins: a()([...(e ?? []), ...(t ?? [])], ({ plugin: e }) => e.id),
            }),
            isComputerUseAvailable: i,
            isExternalBrowserUseAvailable: s,
            isInAppBrowserUseAvailable: !1,
            isMessagesAvailable: r,
          })
        },
      },
    )
  },
  PmQt(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("NYUO"),
      o = i("wLMK"),
      r = i("OWtl"),
      l = i("dWmd"),
      d = i("DDOY"),
      c = i("tgIT"),
      u = i("PzrE")
    let p = [
        { value: "foregroundClicks", label: c.m.foregroundClickSounds },
        { value: "foregroundAndBackgroundClicks", label: c.m.foregroundAndBackgroundClickSounds },
        { value: "off", label: c.m.noClickSounds },
      ],
      g = { section: "computer-use", id: "computer-use-always-allowed-apps", title: c.m.alwaysAllowedApps },
      h = {
        section: "computer-use",
        id: "computer-use-locked-use",
        title: (0, a.zR)({ id: "settings.computerUse.backgroundAuth.label", defaultMessage: "Locked use" }),
        description: (0, a.zR)({
          id: "settings.computerUse.backgroundAuth.description",
          defaultMessage: "Let ChatGPT use your Mac when it's locked. <a>Learn more</a>",
        }),
        descriptionSearchValues: { a: d.hr },
      }
    function f(e) {
      let t = p.find((t) => t.value === e)
      return {
        section: "computer-use",
        id: "computer-use-sound-mode",
        title: t?.label ?? c.m.foregroundClickSounds,
        options: p.map(({ label: e }) => e),
      }
    }
    let m = (0, s.i1)(r.u, (e, { get: t }) => {
      let i = [g, ...t(u.V5, e)],
        s = t(l.XF, { enabled: !1 }).data
      return (
        null != s && i.push(f(s)),
        t(o.V, { enabled: !1 }).data?.platform === "darwin" &&
          t(n.i, e) &&
          t(l.WP, { enabled: !1 }).data?.enabled != null &&
          i.push(h),
        i
      )
    })
    i.d(t, {}, { FJ: h, JA: p, Re: m, cZ: f, vO: g })
  },
  tgIT(e, t, i) {
    let s = (0, i("H5Qk").YK)({
      control: { id: "settings.computerUse.install.title", defaultMessage: "Control" },
      computerUse: { id: "settings.computerUse.breadcrumb.computerUse", defaultMessage: "Computer use" },
      anyApp: { id: "settings.computerUse.anyApp.title", defaultMessage: "Any App" },
      safari: { id: "settings.computerUse.safari.pluginTitle", defaultMessage: "Safari" },
      messages: { id: "settings.computerUse.messages.pluginTitle", defaultMessage: "Messages" },
      manage: { id: "settings.computerUse.manage", defaultMessage: "Manage" },
      microsoftExcel: { id: "settings.computerUse.microsoftExcel.pluginTitle", defaultMessage: "Microsoft Excel" },
      microsoftExcelDescription: {
        id: "settings.computerUse.microsoftExcel.description",
        defaultMessage: "Let ChatGPT use Microsoft Excel add-in for additional control",
      },
      microsoftExcelToggleAria: {
        id: "settings.computerUse.microsoftExcel.appToggleAria",
        defaultMessage: "Toggle Microsoft Excel live control",
      },
      microsoftExcelDisableTooltip: {
        id: "settings.computerUse.microsoftExcel.disableToggleTooltip",
        defaultMessage: "Disable Microsoft Excel live control",
      },
      microsoftExcelEnableTooltip: {
        id: "settings.computerUse.microsoftExcel.enableToggleTooltip",
        defaultMessage: "Enable Microsoft Excel live control",
      },
      microsoftPowerPoint: {
        id: "settings.computerUse.microsoftPowerPoint.pluginTitle",
        defaultMessage: "Microsoft PowerPoint",
      },
      microsoftPowerPointDescription: {
        id: "settings.computerUse.microsoftPowerPoint.description",
        defaultMessage: "Let ChatGPT use Microsoft PowerPoint add-in for additional control",
      },
      microsoftPowerPointToggleAria: {
        id: "settings.computerUse.microsoftPowerPoint.appToggleAria",
        defaultMessage: "Toggle Microsoft PowerPoint live control",
      },
      microsoftPowerPointDisableTooltip: {
        id: "settings.computerUse.microsoftPowerPoint.disableToggleTooltip",
        defaultMessage: "Disable Microsoft PowerPoint live control",
      },
      microsoftPowerPointEnableTooltip: {
        id: "settings.computerUse.microsoftPowerPoint.enableToggleTooltip",
        defaultMessage: "Enable Microsoft PowerPoint live control",
      },
      microsoftWord: { id: "settings.computerUse.microsoftWord.pluginTitle", defaultMessage: "Microsoft Word" },
      microsoftWordDescription: {
        id: "settings.computerUse.microsoftWord.description",
        defaultMessage: "Let ChatGPT use Microsoft Word add-in for additional control",
      },
      microsoftWordToggleAria: {
        id: "settings.computerUse.microsoftWord.appToggleAria",
        defaultMessage: "Toggle Microsoft Word live control",
      },
      microsoftWordDisableTooltip: {
        id: "settings.computerUse.microsoftWord.disableToggleTooltip",
        defaultMessage: "Disable Microsoft Word live control",
      },
      microsoftWordEnableTooltip: {
        id: "settings.computerUse.microsoftWord.enableToggleTooltip",
        defaultMessage: "Enable Microsoft Word live control",
      },
      alwaysAllowedApps: { id: "settings.computerUse.allowedApps.title", defaultMessage: "Always-allowed apps" },
      foregroundClickSounds: {
        id: "settings.computerUse.sounds.foregroundClicks",
        defaultMessage: "Play sounds for foreground clicks",
      },
      foregroundAndBackgroundClickSounds: {
        id: "settings.computerUse.sounds.foregroundAndBackgroundClicks",
        defaultMessage: "Play sounds for foreground and background clicks",
      },
      noClickSounds: { id: "settings.computerUse.sounds.off", defaultMessage: "Don\u2019t play sounds" },
    })
    i.d(t, {}, { m: s })
  },
  T9TR(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("ASxG"),
      o = i("SPnB"),
      r = i("Kwur"),
      l = i("njS5"),
      d = i("OAko"),
      c = i("J7aR"),
      u = i("qcLg"),
      p = i("a6Ex"),
      g = i("pCJ7"),
      h = i("j44z"),
      f = i("OWtl"),
      m = i("kfGJ"),
      y = i("OMIV"),
      b = i("jBHQ"),
      w = i("rvFo")
    let v = (0, a.YK)({
        access: { id: "settings.general.daybreakAccess.groupTitle", defaultMessage: "Daybreak Access" },
        red: { id: "settings.general.daybreakAccess.red.label", defaultMessage: "Daybreak Red" },
        blue: { id: "settings.general.daybreakAccess.blue.label", defaultMessage: "Daybreak Blue" },
      }),
      M = n.Ikc({
        models: n.YOg(
          n.Ikc({ visibility: n.YjP(), available_access_programs: n.Ikc({ cyber: n.YOg(n.YjP()) }).nullish() }),
        ),
      }),
      k = (0, s.RD)(f.u, ({ get: e }) => {
        let t = e(l.Je)
        return {
          enabled: null != t,
          queryKey: ["daybreak-model-catalog", t?.accountId, t?.userId],
          staleTime: w.D.FIVE_MINUTES,
          refetchOnMount: "always",
          refetchOnWindowFocus: !0,
          retry: !1,
          queryFn: async ({ signal: e }) => {
            if (null == t) return null
            let i = await r.Request.safeGet("/wham/models", {
                parameters: { query: { client_version: (0, g.o)() } },
                additionalHeaders: { "ChatGPT-Account-ID": t.accountId },
                expectedIdentity: t,
                cache: "no-store",
                signal: e,
              }),
              s = M.parse(i)
                .models.filter((e) => "list" === e.visibility)
                .flatMap((e) => e.available_access_programs?.cyber ?? [])
            return s.includes("daybreak_red") ? "red" : s.includes("daybreak_blue") ? "blue" : null
          },
        }
      }),
      _ = (0, s.i1)(f.u, (e, { get: t }) => {
        let i = "search" === e ? b.P : y.JW
        if (!t(i, "803193619") || !t(i, "2334492480") || !t(i, "512083054") || null == t(l.Je)) return null
        let { data: s, isError: a } = "search" === e ? t(k, { enabled: !1 }) : t(k)
        return a ? null : (s ?? null)
      }),
      S = (0, s.RD)(f.u, ({ get: e }) => (0, p.ko)(e(p.Qc))),
      C = (0, s.i1)(f.u, (e, { get: t }) => {
        if (!t("search" === e ? b.P : y.JW, "2334492480")) return null
        if (t(u.FX, { hostId: m.fI, consumer: e })) {
          let i = t(o.PO),
            { data: s } = t(
              h.SV,
              {
                additionalAvailableModels: [],
                authMethod: i.authMethod,
                hostId: m.fI,
                includeUltraReasoningEffort: !0,
                teamCatalog: null,
              },
              { enabled: "panel" === e && !i.authLoading },
            )
          return (0, c.Bq)(s?.models)
        }
        let i = t(p.Qc),
          s = "search" === e ? t(d.LI, { enabled: !1 }) : t(d.LI),
          a = (0, d.F7)(s.data),
          { data: n } = "search" === e ? t(S, { enabled: !1 }) : t(p.wE)
        return null == n || null == i || a?.id !== i.accountId
          ? null
          : ((0, p.K0)(n, "personal" === a.structure ? "individual" : void 0) ?? null)
      }),
      P = (0, s.un)(f.u, ({ get: e }) => e(_, "panel")),
      A = (0, s.un)(f.u, ({ get: e }) => e(C, "panel"))
    i.d(
      t,
      {},
      {
        AB: function (e) {
          return { section: "general-settings", id: "general-daybreak-access", title: v[e], keywords: [v.access] }
        },
        GG: A,
        by: C,
        ce: v,
        fK: P,
      },
    )
  },
  iHN9(e, t, i) {
    var s = i("meUz"),
      a = i("H5Qk")
    i("jBHQ")
    let n = {
        section: "debug",
        id: "debug-chrome-pages",
        title: (0, a.zR)({ id: "settings.debug.chromePages.label", defaultMessage: "Enable Chrome debug pages" }),
      },
      o = [
        {
          settingKey: "disableScrollFadeMask",
          entry: {
            section: "debug",
            id: "debug-disable-scroll-fade-mask",
            title: (0, a.zR)({
              id: "settings.general.gpuTearingDebug.disableScrollFadeMask.label",
              defaultMessage: "Disable scroll fade mask",
            }),
            description: (0, a.zR)({
              id: "settings.general.gpuTearingDebug.disableScrollFadeMask.description",
              defaultMessage:
                "Removes scroll-edge fade masks entirely to isolate mask compositing as a tearing trigger",
            }),
          },
        },
        {
          settingKey: "disableScrollFadeMaskAnimation",
          entry: {
            section: "debug",
            id: "debug-disable-scroll-fade-mask-animation",
            title: (0, a.zR)({
              id: "settings.general.gpuTearingDebug.disableScrollFadeMaskAnimation.label",
              defaultMessage: "Disable scroll fade animation",
            }),
            description: (0, a.zR)({
              id: "settings.general.gpuTearingDebug.disableScrollFadeMaskAnimation.description",
              defaultMessage: "Keeps static fade masks but removes the scroll-linked animation timeline",
            }),
          },
        },
        {
          settingKey: "disableBackdropBlur",
          entry: {
            section: "debug",
            id: "debug-disable-backdrop-blur",
            title: (0, a.zR)({
              id: "settings.general.gpuTearingDebug.disableBackdropBlur.label",
              defaultMessage: "Disable backdrop blur",
            }),
            description: (0, a.zR)({
              id: "settings.general.gpuTearingDebug.disableBackdropBlur.description",
              defaultMessage: "Forces backdrop filters off across the web UI to reduce layered blur composition",
            }),
          },
        },
        {
          settingKey: "disableCssMotion",
          entry: {
            section: "debug",
            id: "debug-disable-css-motion",
            title: (0, a.zR)({
              id: "settings.general.gpuTearingDebug.disableCssMotion.label",
              defaultMessage: "Disable CSS motion",
            }),
            description: (0, a.zR)({
              id: "settings.general.gpuTearingDebug.disableCssMotion.description",
              defaultMessage: "Turns off CSS animations and transitions to isolate compositor animation work",
            }),
          },
        },
        {
          settingKey: "forceOpaqueRendererBackground",
          entry: {
            section: "debug",
            id: "debug-force-opaque-renderer-background",
            title: (0, a.zR)({
              id: "settings.general.gpuTearingDebug.forceOpaqueRendererBackground.label",
              defaultMessage: "Force opaque web background",
            }),
            description: (0, a.zR)({
              id: "settings.general.gpuTearingDebug.forceOpaqueRendererBackground.description",
              defaultMessage:
                "Paints the renderer root and body with opaque backgrounds to isolate transparent-window composition",
            }),
          },
        },
      ]
    i.d(
      t,
      {},
      {
        eD: function ({ get: e }) {
          let t,
            i = o.map(({ entry: e }) => e)
          s.x1u.allowDebugMenu("prod") && i.push(n)
          return (null != t && i.push(t), i)
        },
        eH: n,
        lA: o,
      },
    )
  },
  IKhT(e, t, i) {
    var s = i("fo2r"),
      a = i("meUz"),
      n = i("XYHU"),
      o = i("GaA7"),
      r = i("q77y"),
      l = i("OWtl"),
      d = i("rvFo")
    let c = (0, s.RD)(l.u, () => ({
        queryKey: ["dock-icon-previews"],
        queryFn: async () => {
          let e = o.appServices.appInfo.getDockIconPreviews?.()
          return null == e ? null : (0, r.P)(e)
        },
        networkMode: "always",
        staleTime: d.D.INFINITE,
        gcTime: 1 / 0,
      })),
      u = (0, s.un)(l.u, ({ get: e }) => {
        if ("prod" === a.x1u.Agent || "macOS" !== e(n.IU)) return null
        let { data: t, isPending: i } = e(c)
        return i ? void 0 : (t ?? null)
      })
    i.d(t, {}, { M: u })
  },
  M3Xs(e, t, i) {
    var s = i("RqCy"),
      a = i("H5Qk"),
      n = i("ASxG"),
      o = i("SPnB"),
      r = i("OAko"),
      l = i("OWtl"),
      d = i("kK7d")
    let c = {
        section: "general-settings",
        id: "email-with-chatgpt",
        title: (0, a.zR)({ id: "settings.general.finservEmail.title", defaultMessage: "Email with ChatGPT" }),
      },
      u = {
        ...c,
        description: (0, a.zR)({
          id: "settings.general.finservEmail.start",
          defaultMessage: "Send an email to email@chatgpt.com to get started.",
        }),
      },
      p = n.Ikc({
        status: n.k5n(["unavailable", "not_set_up", "enabled", "other_workspace"]),
        workspace_id: n.YjP().nullable(),
      }),
      g = (0, s.vU)(l.u, (e, { get: t }) => {
        let i = t(o.chatGptAuthenticatedAccountId$),
          s = t(o.chatGptAuthenticatedUserId$),
          a = t(r.LI, { enabled: !1 }).data,
          n = (0, r.F7)(a)
        return {
          queryKey: ["finserv-email-settings", s, i, e],
          enabled: !!(s && i && n?.id === i && "workspace" === n.structure.toLowerCase()),
          retry: !1,
          refetchOnMount: "always",
          queryFn: async ({ signal: t }) => {
            if (!i || !s || n?.id !== i) return null
            let o = { accountId: i, userId: s },
              r = p.parse(
                await d.Kd.safeRequest("get", "/finserv-email/settings", {
                  parameters: { query: { for_search: "search" === e } },
                  expectedIdentity: o,
                  signal: t,
                  cache: "no-store",
                  expectedErrorStatuses: [403, 409],
                }),
              )
            if ("unavailable" === r.status) return null
            let l = a?.accounts?.find((e) => e.id === r.workspace_id)
            return {
              identity: o,
              currentName: n.name,
              previousName: l?.name,
              entry: "not_set_up" === r.status ? u : c,
              ...r,
            }
          },
        }
      })
    i.d(
      t,
      {},
      {
        e: async function (e, t) {
          await d.Kd.safeRequest("post", "/finserv-email/settings", {
            requestBody: { workspace_id: e.accountId, previous_workspace_id: t },
            expectedIdentity: e,
            retry: "never",
            expectedErrorStatuses: [403, 409],
          })
        },
        h: g,
      },
    )
  },
  O1Cs(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("SPnB"),
      o = i("OFP1"),
      r = i("GaA7"),
      l = i("OWtl"),
      d = i("jBHQ")
    let c = { section: "codex-cloud", searchParams: { tab: "personal-vault" } },
      u = (0, a.YK)({
        create: { id: "settings.codexCloud.create", defaultMessage: "Create environment" },
        addProject: { id: "settings.localEnvironments.workspace.add", defaultMessage: "Add project" },
        vaultFilter: { id: "personalVault.filters", defaultMessage: "Vault entry type" },
        vaultImport: { id: "personalVault.importAction", defaultMessage: "Import" },
        vaultAdd: { id: "personalVault.addEntry", defaultMessage: "Add" },
        all: { id: "personalVault.filterAll", defaultMessage: "All types" },
        not_sensitive: { id: "personalVault.filterVariables", defaultMessage: "Environment Variables" },
        sensitive: { id: "personalVault.networkSecrets", defaultMessage: "Network secrets" },
      }),
      p = { all: u.all, not_sensitive: u.not_sensitive, sensitive: u.sensitive },
      g = {
        create: { section: "codex-cloud", id: "create-cloud-environment", title: u.create },
        addProject: { section: "local-environments", id: "local-environment-add-project", title: u.addProject },
        vaultFilter: { ...c, id: "vault-entry-type", title: u.vaultFilter, options: Object.values(p) },
        vaultImport: { ...c, id: "import-personal-vault", title: u.vaultImport, keywords: [u.not_sensitive] },
        vaultAdd: { ...c, id: "add-personal-vault-entry", title: u.vaultAdd, keywords: [u.not_sensitive, u.sensitive] },
      },
      h = (0, s.un)(l.u, ({ get: e }) => {
        if (!e(o.Py)) return []
        let t = [g.create]
        return (
          e(n.PO).authLoading ||
            null == e(n.chatGptAuthenticatedAccountId$) ||
            null == e(n.chatGptAuthenticatedUserId$) ||
            (t.push(g.vaultFilter, g.vaultAdd), r.appServices?.localPersonalSecrets != null && t.push(g.vaultImport)),
          t
        )
      }),
      f = (0, s.un)(l.u, ({ get: e }) =>
        e(d.P, "375130565") ? { ...g.addProject, section: "worktrees", searchParams: { tab: "environments" } } : null,
      )
    i.d(t, {}, { Sd: g, iJ: p, nZ: f, xz: h })
  },
  K9wN(e, t, i) {
    i.d(t, { J1: () => g, iV: () => b, Hb: () => y, Dd: () => v, WK: () => w, ts: () => m })
    var s = i("fo2r"),
      a = i("d5Fp"),
      n = i("H5Qk"),
      o = i("Gg2s"),
      r = i("OWtl"),
      l = i("jMec"),
      d = i("jBHQ"),
      c = i("meUz"),
      u = i("TjCl"),
      p = i("b6Vw")
    let g = "2106641128",
      h = { mode: "codex" },
      f = (0, n.YK)({
        requestUserInput: {
          id: "settings.general.experimentalFeatures.requestUserInput.label",
          defaultMessage: "Request user input",
        },
        requestUserInputDescription: {
          id: "settings.general.experimentalFeatures.requestUserInput.description",
          defaultMessage: "Allow Codex to ask questions outside Plan mode. Changes apply only to new chats",
        },
      }),
      m = {
        section: "agent",
        id: "agent-request-user-input",
        searchParams: h,
        title: f.requestUserInput,
        description: f.requestUserInputDescription,
      },
      y = (0, s.i1)(r.u, (e, { get: t }) => {
        if (!t(d.P, g)) return []
        let i = t(o.u9, e, { enabled: !1 })
        return [...(b(t(l.B), i.isPending) ? [m] : []), ...w(i.data ?? []).map(v)]
      })
    function b(e, t) {
      return !t && e?.[a.il] === !0
    }
    function w(e) {
      return e.filter(
        (e) =>
          "beta" === e.stage &&
          e.name !== u.j &&
          "multi_agent" !== e.name &&
          "plugins" !== e.name &&
          "plugin" !== e.name &&
          "remote_control" !== e.name &&
          !e.name.startsWith("realtime_") &&
          e.name !== p.c &&
          e.name !== c.R1o &&
          e.name !== a.il,
      )
    }
    function v(e) {
      return {
        section: "agent",
        id: `agent-beta-${e.name.replaceAll("_", "-")}`,
        searchParams: h,
        title: { localizedText: e.displayName ?? e.name },
      }
    }
  },
  nEhh(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("UglC"),
      o = i("OWtl"),
      r = i("zwDP"),
      l = i("Nwp9")
    let d = (0, a.YK)({
        files: { id: "settings.viewers.files", defaultMessage: "Files" },
        urls: { id: "settings.viewers.urls", defaultMessage: "URLs" },
      }),
      c = {
        files: { section: "file-type-handlers", id: "file-handlers-files", title: d.files },
        urls: { section: "file-type-handlers", id: "file-handlers-urls", title: d.urls },
      },
      u = (0, s.i1)(o.u, (e, { get: t }) => [
        ...(t(r.G, e).length > 0 ? [c.files] : []),
        ...(t(l.Ay, n.Qi).size > 0 ? [c.urls] : []),
      ])
    i.d(t, {}, { Z: c, h: u })
  },
  XADK(e, t, i) {
    i.d(t, { A: () => Q, Sg: () => Y, $j: () => K, o2: () => $, EV: () => V, Lv: () => j, J8: () => N, EW: () => L })
    var s = i("RqCy"),
      a = i("GJA8"),
      n = i.n(a),
      o = i("fo2r"),
      r = i("meUz"),
      l = i("H5Qk"),
      d = i("ChYf"),
      c = i("CTWI"),
      u = i("Biv6"),
      p = i("sG8D"),
      g = i("OFP1"),
      h = i("ky5d"),
      f = i("n5iL"),
      m = i("xUVi"),
      y = i("Zkca"),
      b = i("SrY2"),
      w = i("XYHU"),
      v = i("jDEJ"),
      M = i("GaA7"),
      k = i("OWtl"),
      _ = i("RxZZ"),
      S = i("DDOY"),
      C = i("lHFS"),
      P = i("OMIV"),
      A = i("jBHQ"),
      D = i("O666"),
      T = i("Can8")
    i("fY3G")
    var R = i("T9TR")
    let I = (0, l.YK)({
      fullView: { id: "settings.general.defaultWorkspaceFullView.label", defaultMessage: "Full view by default" },
      projectlessFolder: {
        id: "settings.general.projectlessChatFolder.label",
        defaultMessage: "Folder for chats outside projects",
      },
      autoArchive: { id: "settings.general.autoArchive.label", defaultMessage: "Automatically archive inactive chats" },
    })
    var z = i("M3Xs"),
      x = i("hoSk"),
      O = i("LZWL"),
      G = i("pIY4")
    i("kzsz")
    var E = i("s3A1")
    let U = (0, l.YK)({
        lastItem: { id: "settings.general.startScreen.lastItem", defaultMessage: "Last item" },
        newChat: { id: "settings.general.startScreen.chat", defaultMessage: "New chat" },
        yourDot: { id: "settings.general.startScreen.dot", defaultMessage: "Your {dot}" },
        composerTipsHelp: {
          id: "settings.composer.tips.help",
          defaultMessage: "Get tips about app features while you write",
        },
        composerTips: { id: "settings.general.educationalTips.label", defaultMessage: "Show educational tips" },
        idleUpdates: { id: "settings.general.autoInstallUpdates.label", defaultMessage: "Update app when idle" },
        idleUpdatesHelp: {
          id: "settings.general.autoInstallUpdates.description",
          defaultMessage: "Restarts the app to install updates when your computer is idle",
        },
        desktopBeta: { id: "settings.general.desktopAppBeta.label", defaultMessage: "Desktop app beta features" },
        updatesPolicy: { id: "settings.general.inAppUpdates.label", defaultMessage: "In-app updates" },
        launchAtLogin: { id: "settings.general.launchAtLogin", defaultMessage: "Launch at login" },
        higherIntelligence: { id: "settings.chatGpt.higherIntelligence", defaultMessage: "Higher intelligence" },
      }),
      H = (0, l.YK)({
        disabled: {
          id: "settings.keyboardShortcuts.send.disabledDescription",
          defaultMessage:
            "Enter shortcuts are off in ChatGPT and {dot} chats. Coding chats still use your saved preset. Choosing a preset or adding a custom Send shortcut enables the preset in all chats",
        },
        shiftEnter: {
          id: "settings.keyboardShortcuts.send.shiftEnter",
          defaultMessage: "Shift+Enter sends and Enter inserts a new line",
        },
        default: {
          id: "settings.general.enterBehavior.description.v2",
          defaultMessage: "Choose when Enter sends a prompt or inserts a new line",
        },
        multiline: {
          id: "settings.keyboardShortcuts.multilineSubmit",
          defaultMessage: "Use Enter to send a single line or {shortcut} to send a multiline message",
        },
      }),
      F = (0, l.YK)({
        enter: { id: "settings.general.enterBehavior.enter", defaultMessage: "Enter" },
        cmdIfMultiline: {
          id: "settings.general.enterBehavior.cmdIfMultiline",
          defaultMessage: "{modifierSymbol} + Enter for multiline prompts",
        },
        cmdAlways: {
          id: "settings.general.enterBehavior.cmdAlways",
          defaultMessage: "{modifierSymbol} + Enter always",
        },
      }),
      q = { enter: ["Enter"], cmdIfMultiline: ["Enter", "CmdOrCtrl+Enter"], cmdAlways: ["CmdOrCtrl+Enter"] },
      L = (0, l.zR)({ id: "settings.toys.groupTitle", defaultMessage: "Toys" }),
      K = {
        startScreen: {
          section: "general-settings",
          id: "general-start-screen",
          title: (0, l.zR)({ id: "settings.general.startScreen", defaultMessage: "Start screen" }),
          description: (0, l.zR)({
            id: "settings.general.startScreen.description",
            defaultMessage: "Choose what opens when you start the app",
          }),
        },
        confetti: {
          section: "general-settings",
          id: "general-confetti",
          title: (0, l.zR)({ id: "settings.toys.confetti.label", defaultMessage: "Confetti cannon" }),
          description: (0, l.zR)({
            id: "settings.toys.confetti.description",
            defaultMessage: "Let the assistant show confetti when you ask",
          }),
          keywords: [L],
        },
        audioVisualizer: {
          section: "general-settings",
          id: "general-audio-visualizer",
          title: (0, l.zR)({ id: "settings.toys.audioVisualizer.label", defaultMessage: "Audio visualizer" }),
          description: (0, l.zR)({
            id: "settings.toys.audioVisualizer.description",
            defaultMessage:
              "Animate conversation rails with system audio. Audio is processed on your device, never saved or uploaded.",
          }),
          keywords: [L],
        },
        defaultPermissions: {
          section: "general-settings",
          id: "general-default-permissions",
          title: x.y.defaultPermissions,
          keywords: [x.y.permissions],
          description: (0, l.zR)({
            id: "settings.agent.permissionsMode.default.description",
            defaultMessage:
              "By default, ChatGPT can read and edit files in its workspace. It can ask for additional access when needed",
          }),
        },
        fullAccess: {
          section: "general-settings",
          id: "general-full-access",
          title: x.y.fullAccess,
          keywords: [x.y.permissions],
          description: (0, l.zR)({
            id: "settings.agent.permissionsMode.fullAccess.description",
            defaultMessage:
              "When ChatGPT runs with full access, it can edit any file on your computer and run commands with network, without your approval. This significantly increases the risk of data loss, leaks, or unexpected behavior. <a>Learn more</a> about elevated risks.",
          }),
          descriptionSearchValues: { a: S.hr },
        },
        agentEnvironment: {
          section: "general-settings",
          id: "general-agent-environment",
          title: x.y.agentEnvironment,
          options: [x.y.windowsNative, x.y.windowsSubsystemForLinux],
        },
        enterBehavior: { section: "general-settings", id: "general-enter-behavior", title: x.y.enterBehavior },
        fullView: {
          section: "general-settings",
          id: "general-full-view",
          title: I.fullView,
          description: (0, l.zR)({
            id: "settings.general.defaultWorkspaceFullView.description",
            defaultMessage: "Open content tabs in full view in new chats",
          }),
        },
        projectlessFolder: {
          section: "general-settings",
          id: "general-projectless-chat-folder",
          title: I.projectlessFolder,
          description: (0, l.zR)({
            id: "settings.general.projectlessChatFolder.description",
            defaultMessage: "Choose where new chats outside projects store their files",
          }),
        },
        autoArchive: {
          section: "general-settings",
          id: "general-auto-archive",
          title: I.autoArchive,
          description: (0, l.zR)({
            id: "settings.general.autoArchive.description",
            defaultMessage: "Archive local chats after a period of inactivity",
          }),
        },
        composerTips: {
          section: "general-settings",
          id: "general-composer-tips",
          title: U.composerTips,
          description: U.composerTipsHelp,
        },
        licenses: {
          section: "general-settings",
          id: "general-open-source-licenses",
          title: x.y.openSourceLicenses,
          description: (0, l.zR)({
            id: "settings.openSourceLicenses.rowDescription",
            defaultMessage: "Third-party notices for bundled dependencies",
          }),
        },
        desktopBeta: {
          section: "general-settings",
          id: "general-desktop-beta",
          title: U.desktopBeta,
          description: (0, l.zR)({
            id: "settings.general.desktopAppBeta.description",
            defaultMessage: "Try new desktop features and receive early app updates",
          }),
        },
        idleUpdates: {
          section: "general-settings",
          id: "agent-automatic-idle-updates",
          title: U.idleUpdates,
          description: U.idleUpdatesHelp,
        },
        updatesPolicy: {
          section: "general-settings",
          id: "general-in-app-updates-policy",
          title: U.updatesPolicy,
          description: (0, l.zR)({
            id: "settings.general.inAppUpdates.description.managed",
            defaultMessage: "Your organization has turned off in-app updates",
          }),
        },
        plainText: {
          section: "general-settings",
          id: "general-plain-text-composer",
          title: x.y.plainTextComposer,
          description: (0, l.zR)({
            id: "settings.general.composer.plainTextMode.messageFormattingDescription",
            defaultMessage:
              "Keep code, Markdown, and links as literal text when writing messages and viewing your Codex prompts",
          }),
        },
        launchAtLogin: { section: "general-settings", id: "general-launch-at-login", title: U.launchAtLogin },
        menuBar: {
          section: "general-settings",
          id: "general-show-in-menu-bar",
          title: x.y.showInMenuBar,
          description: (0, l.zR)({
            id: "settings.general.macMenuBar.description",
            defaultMessage: "Keep {appName} in the macOS menu bar when the main window is closed",
          }),
          descriptionSearchValues: { appName: c.C },
        },
        fileOpenDestination: {
          section: "general-settings",
          id: "general-default-file-open-destination",
          title: x.y.defaultFileOpenDestination,
          description: (0, l.zR)({
            id: "settings.ide.defaultOpenTarget.description",
            defaultMessage: "Where files and folders open by default",
          }),
        },
        windowsTerminalShell: {
          section: "general-settings",
          id: "general-windows-terminal-shell",
          title: x.y.integratedTerminalShell,
          description: (0, l.zR)({
            id: "settings.openIn.integratedTerminalShell.description",
            defaultMessage: "Choose which shell opens in the integrated terminal.",
          }),
        },
        language: {
          section: "general-settings",
          id: "general-language",
          title: x.y.language,
          description: (0, l.zR)({
            id: "settings.ide.language.description",
            defaultMessage: "Choose the language for menus and controls",
          }),
        },
        followUp: {
          section: "general-settings",
          id: "general-follow-up-behavior",
          title: x.y.followUpBehavior,
          description: (0, l.zR)({
            id: "settings.general.followUpQueueMode.description",
            defaultMessage:
              "Queue follow-ups while {appName} runs or steer the current run. Press {invertFollowUpShortcutLabel} to do the opposite for one message",
          }),
          descriptionSearchValues: { appName: c.C, invertFollowUpShortcutLabel: "" },
        },
        contextUsage: {
          section: "general-settings",
          id: "general-context-window-usage",
          title: x.y.showContextWindowUsage,
          description: x.y.contextUsageDescription,
        },
        preventSleep: {
          section: "general-settings",
          id: "general-prevent-sleep",
          title: x.y.preventSleepWhileRunning,
          description: (0, l.zR)({
            id: "settings.general.power.preventSleepWhileRunning.description",
            defaultMessage: "Keep your computer awake while {appName} is running a task",
          }),
          descriptionSearchValues: { appName: c.C },
        },
        higherIntelligence: {
          section: "general-settings",
          id: "higher-intelligence",
          title: U.higherIntelligence,
          description: (0, l.zR)({
            id: "settings.chatGpt.higherIntelligence.description",
            defaultMessage:
              "ChatGPT can automatically use a higher intelligence setting when you ask a complex question.",
          }),
        },
      },
      j = { value: "chat", label: U.newChat },
      B = [{ value: "last", label: U.lastItem }, j],
      W = [...B, { value: "dot", label: { ...U.yourDot, values: { dot: "dot" } } }],
      N = (0, s.Ee)(k.u, (e, { get: t }) =>
        e.derived$(null, () => (t(d.G, { name: "orbit.navigation" }).isCapable ? W : B)),
      ),
      V = (0, o.un)(k.u, ({ get: e }) => e(D.$Q, "72216192")?.get("enable_i18n", !0) ?? !0),
      Y = (0, o.un)(k.u, ({ get: e }) => !e(P.JW, "1799487541")),
      Q = (0, s.Ee)(k.u, (e, { get: t }) =>
        e.derived$(null, () => {
          let e = t(w.IU),
            i = (0, _.CN)(t, r.Szl.composerEnterBehavior),
            s = (0, f.zV)(t(f.nH)),
            a = (0, y.EQ)(t(f.xP, "composer.submit"), "macOS" === e),
            o = H.default
          s ? (o = H.disabled) : a ? (o = H.shiftEnter) : "cmdIfMultiline" === i && (o = H.multiline)
          let l = { dot: "dot", shortcut: (0, v.X)("CmdOrCtrl+Enter", "macOS" === e, "linux" === e) },
            d = n()(F, (t) => ({ ...t, values: { modifierSymbol: (0, w.mj)(e) } })),
            c = q[i]
          return {
            behavior: i,
            disabled: s,
            labels: d,
            defaultShortcut: c[0],
            keys: c.filter((e) => "Enter" !== e || !a),
            entry: {
              ...K.enterBehavior,
              description: { ...o, values: l },
              descriptionSearchValues: l,
              options: r.CzD.map((e) => d[e]),
            },
          }
        }),
      ),
      $ = (0, o.un)(k.u, ({ get: e }) => {
        let t = [],
          i = e(w.IU),
          { entry: s } = e(Q)
        e(V) && t.push(K.language)
        let a = e(z.h, "search")
        null == a.data || a.isError || t.push(a.data.entry)
        {
          if (
            (t.push({ ...K.startScreen, options: e(N).map(({ label: e }) => e) }),
            t.push(K.plainText, s),
            e(A.P, m.y) && t.push(K.composerTips),
            e(d.G, { name: "toys", disableGateExposure: !0 }).isCapable &&
              (t.push(K.confetti), M.appServices?.systemAudioSpectrum != null && t.push(K.audioVisualizer)),
            "macOS" === i && t.push(K.menuBar),
            M.appServices?.windowsShell != null && t.push(K.launchAtLogin),
            e(h.H).isAvailable && t.push(K.desktopBeta),
            e(p.h0) && t.push(K.idleUpdates),
            e(p.uf) && t.push(K.updatesPolicy),
            !e(g.ph))
          )
            return t
          if ((t.push(K.licenses, K.fullView), e(g.TV))) {
            t.push(K.defaultPermissions, K.fullAccess)
            let i = e(R.by, "search")
            null != i && t.push((0, R.AB)(i))
          }
          let a = e(u.Dc)
          if ((null != e(G.z, a) && t.push(G.J), e(g.TV))) {
            t.push(K.fileOpenDestination, K.autoArchive)
            let s = e(C.G, "search")
            null != s && t.push(s)
            let n = e(b.e, "search")
            ;(null != n && t.push(n),
              e(T.k6, "search") && t.push(T.Ke),
              null != e(E.k, a) && t.push(E.g),
              null != e(O.J) && t.push(K.agentEnvironment),
              M.appServices?.projectlessWorkspace != null && t.push(K.projectlessFolder),
              "windows" === i ? t.push(K.windowsTerminalShell) : t.push(K.preventSleep))
          }
        }
        return (e(g.TV) && (e(Y) && t.push(K.contextUsage), t.push(K.followUp)), t)
      })
  },
  hoSk(e, t, i) {
    let s = (0, i("H5Qk").YK)({
      enterBehavior: { id: "settings.keyboardShortcuts.send.enterBehavior", defaultMessage: "Send message" },
      permissions: { id: "settings.agent.permissionsMode.groupTitle", defaultMessage: "Permissions" },
      defaultPermissions: { id: "settings.agent.permissionsMode.default.title", defaultMessage: "Default permissions" },
      fullAccess: { id: "settings.agent.permissionsMode.fullAccess.title", defaultMessage: "Full access" },
      defaultFileOpenDestination: {
        id: "settings.ide.defaultOpenTarget.label",
        defaultMessage: "Default file open destination",
      },
      integratedTerminalShell: {
        id: "settings.openIn.integratedTerminalShell.label",
        defaultMessage: "Integrated terminal shell",
      },
      agentEnvironment: { id: "settings.agentEnvironment.label", defaultMessage: "Agent environment" },
      windowsNative: { id: "settings.agentEnvironment.windowsNative", defaultMessage: "Windows native" },
      windowsSubsystemForLinux: { id: "settings.agentEnvironment.wsl", defaultMessage: "Windows Subsystem for Linux" },
      language: { id: "settings.ide.language.label", defaultMessage: "App language" },
      autoDetectLanguage: { id: "settings.ide.language.autoOption", defaultMessage: "Auto detect" },
      showInMenuBar: { id: "settings.general.macMenuBar.label", defaultMessage: "Show in menu bar" },
      preventSleepWhileRunning: {
        id: "settings.general.power.preventSleepWhileRunning.label",
        defaultMessage: "Prevent sleep while running",
      },
      followUpBehavior: { id: "settings.general.followUpQueueMode.label", defaultMessage: "Follow-up behavior" },
      showContextWindowUsage: {
        id: "settings.general.contextUsageIndicator.label",
        defaultMessage: "Show context usage",
      },
      contextUsageDescription: {
        id: "settings.composer.contextUsage.help",
        defaultMessage: "See how close the current chat is to its context limit",
      },
      composerGroupTitle: { id: "settings.general.composer.groupTitle", defaultMessage: "Composer" },
      plainTextComposer: { id: "settings.general.composer.plainTextMode.label", defaultMessage: "Plain text composer" },
      queue: { id: "settings.general.followUpQueueMode.queue", defaultMessage: "Queue" },
      steer: { id: "settings.general.followUpQueueMode.interrupt", defaultMessage: "Steer" },
      openSourceLicenses: { id: "settings.openSourceLicenses.rowLabel", defaultMessage: "Open source licenses" },
    })
    i.d(t, {}, { y: s })
  },
  qlyW(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("DJRx"),
      o = i("OWtl"),
      r = i("jBHQ"),
      l = i("TFKR"),
      d = i("kzsz")
    let c = {
        branchPrefix: {
          section: "git-settings",
          id: "git-branch-prefix",
          title: l.c.branchPrefix,
          description: (0, a.zR)({
            id: "settings.git.branchPrefix.description",
            defaultMessage: "Prefix used when ChatGPT creates new branches",
          }),
        },
        mergeMethod: {
          section: "git-settings",
          id: "git-merge-method",
          title: l.c.pullRequestMergeMethod,
          description: (0, a.zR)({
            id: "settings.git.pullRequestMergeMethod.description",
            defaultMessage: "Choose how ChatGPT merges pull requests",
          }),
          options: [l.c.merge, l.c.squash],
        },
        forcePush: {
          section: "git-settings",
          id: "git-force-push",
          title: l.c.alwaysForcePush,
          description: (0, a.zR)({
            id: "settings.git.forcePush.description",
            defaultMessage: "Use --force-with-lease when pushing from ChatGPT",
          }),
        },
        draftPullRequests: {
          section: "git-settings",
          id: "git-draft-pull-requests",
          title: l.c.createDraftPullRequests,
          description: (0, a.zR)({
            id: "settings.git.createDraftPullRequest.description",
            defaultMessage: "Use draft pull requests by default when creating PRs from ChatGPT",
          }),
        },
        commitInstructions: {
          section: "git-settings",
          id: "git-commit-instructions",
          title: l.c.commitInstructions,
          description: (0, a.zR)({
            id: "settings.git.commitInstructions.description",
            defaultMessage: "Added to commit message generation prompts",
          }),
        },
        pullRequestInstructions: {
          section: "git-settings",
          id: "git-pull-request-instructions",
          title: l.c.pullRequestInstructions,
          description: (0, a.zR)({
            id: "settings.git.prInstructions.description",
            defaultMessage: "Added to PR title/description generation prompts",
          }),
        },
      },
      u = (0, a.zR)({
        id: "settings.git.reviewMode.gitBasedReviewDescription",
        defaultMessage: "When off, the Changes panel shows only Last Turn and avoids background Git operations",
      }),
      p = {
        section: "git-settings",
        id: "git-review-mode",
        title: (0, a.zR)({ id: "settings.git.reviewMode.gitBasedReviewLabel", defaultMessage: "Git-based review" }),
        description: (0, a.zR)({
          id: "settings.git.reviewMode.gitBasedReviewChangesDescription",
          defaultMessage: "Turn off to avoid background Git operations in the Changes tab",
        }),
        keywords: [u],
      },
      g = (0, s.un)(o.u, ({ get: e }) => [...Object.values(c), d.$Z, ...(e(r.P, n.SX) ? [p] : [])])
    i.d(t, {}, { CX: c, Ms: g, Y3: p, _x: u })
  },
  TFKR(e, t, i) {
    let s = (0, i("H5Qk").YK)({
      branchPrefix: { id: "settings.git.branchPrefix.label", defaultMessage: "Branch prefix" },
      alwaysForcePush: { id: "settings.git.forcePush.label", defaultMessage: "Always force push" },
      createDraftPullRequests: {
        id: "settings.git.createDraftPullRequest.label",
        defaultMessage: "Create draft pull requests",
      },
      pullRequestMergeMethod: {
        id: "settings.git.pullRequestMergeMethod.label",
        defaultMessage: "Pull request merge method",
      },
      merge: { id: "settings.git.pullRequestMergeMethod.merge", defaultMessage: "Merge" },
      squash: { id: "settings.git.pullRequestMergeMethod.squash", defaultMessage: "Squash" },
      commitInstructions: { id: "settings.git.commitInstructions.label", defaultMessage: "Commit instructions" },
      pullRequestInstructions: { id: "settings.git.prInstructions.label", defaultMessage: "Pull request instructions" },
    })
    i.d(t, {}, { c: s })
  },
  vNmV(e, t, i) {
    let s = ["plugin", "user", "admin", "project", "sessionFlags", "unknown"],
      a = {
        plugin: "plugin",
        user: "user",
        system: "admin",
        mdm: "admin",
        cloudRequirements: "admin",
        cloudManagedConfig: "admin",
        legacyManagedConfigFile: "admin",
        legacyManagedConfigMdm: "admin",
        project: "project",
        sessionFlags: "sessionFlags",
        unknown: "unknown",
      },
      n = "__unknown__"
    function o(e, t, i) {
      let s = new Set([...t, ...e.toSorted((e, t) => e.localeCompare(t))])
      return (null != i && s.add(i), [...s])
    }
    function r(e) {
      return "untrusted" === e.trustStatus || "modified" === e.trustStatus
    }
    function l(e) {
      return a[e]
    }
    function d(e) {
      let t = e.hooks.filter((e) => "project" === l(e.source))
      return 0 === t.length ? null : { ...e, hooks: t }
    }
    function c(e, t) {
      let i = e.flatMap((e) => e.hooks.filter((e) => l(e.source) === t)),
        s = "unknown" === t ? e.filter(g) : []
      return 0 === i.length && 0 === s.length ? null : u(e, i, s)
    }
    function u(e, t, i = []) {
      let s = p(t),
        a = new Set(s.map((e) => e.key)),
        n = [...e.filter((e) => e.hooks.some((e) => a.has(e.key))), ...i]
      return {
        cwd: "",
        hooks: s,
        warnings: Array.from(new Set(n.flatMap((e) => e.warnings))),
        errors: (function (e) {
          let t = new Map()
          for (let i of e) t.set(`${i.path}:${i.message}`, i)
          return Array.from(t.values())
        })(n.flatMap((e) => e.errors)),
      }
    }
    function p(e) {
      let t = new Map()
      for (let i of e) t.has(i.key) || t.set(i.key, i)
      return Array.from(t.values())
    }
    function g(e) {
      return 0 === e.hooks.length && (e.warnings.length > 0 || e.errors.length > 0)
    }
    i.d(
      t,
      {},
      {
        Ab: function (e, t) {
          if (null == t) return []
          let i = new Set(t.hooks.map((e) => e.key))
          return p(
            e?.flatMap((e) =>
              e.hooks.filter((e) => "plugin" === e.source && e.pluginId === t.summary.id && i.has(e.key) && r(e)),
            ) ?? [],
          )
        },
        ED: function (e, t) {
          return e
            .filter((e) => e.eventName === t)
            .sort((e, t) => (e.displayOrder < t.displayOrder ? -1 : +(e.displayOrder > t.displayOrder)))
        },
        LX: function (e) {
          if (0 === e.length) return null
          let t = new Set(e.map(l))
          return 1 !== t.size ? null : (t.values().next().value ?? null)
        },
        ON: function (e) {
          return { issueCount: e.warnings.length + e.errors.length, needsReview: e.hooks.filter(r).length }
        },
        Pf: n,
        RS: function (e, t, i) {
          if (null == e || !e.summary.installed || 0 === e.hooks.length) return
          let s = o(t, i, null)
          return 0 === s.length ? void 0 : s
        },
        Y8: r,
        nh: function (e) {
          let t = []
          for (let i of s) {
            let s = (function (e, t) {
              switch (t) {
                case "project": {
                  let i = e.map(d).filter((e) => null != e)
                  if (0 === i.length) return null
                  return { id: t, projectEntries: i }
                }
                case "plugin": {
                  let i = c(e, t),
                    s = (function (e) {
                      let t = new Map()
                      for (let i of e)
                        for (let e of i.hooks) {
                          if ("plugin" !== l(e.source)) continue
                          let i = t.get(e.pluginId)
                          null == i ? t.set(e.pluginId, [e]) : i.push(e)
                        }
                      return Array.from(t.entries())
                        .sort(([e], [t]) => (null == e ? 1 : null == t ? -1 : e.localeCompare(t)))
                        .map(([t, i]) => ({ pluginId: t, entry: u(e, i) }))
                    })(e)
                  if (null == i || 0 === s.length) return null
                  return { id: t, entry: i, pluginEntries: s }
                }
                case "user":
                case "admin":
                case "sessionFlags":
                case "unknown": {
                  let i = c(e, t)
                  if (null == i) return null
                  return { id: t, entry: i }
                }
              }
            })(e, i)
            null != s && t.push(s)
          }
          return t
        },
        ni: o,
        p4: function (e, t) {
          if (null == t) return null
          let i = e.find((e) => e.id === t.source)
          return null == i
            ? null
            : "project" === t.source
              ? "project" !== i.id
                ? null
                : (i.projectEntries.find((e) => e.cwd === t.projectRoot) ?? null)
              : "plugin" === t.source
                ? "plugin" !== i.id
                  ? null
                  : void 0 === t.pluginId
                    ? i.entry
                    : (i.pluginEntries.find((e) => e.pluginId === t.pluginId)?.entry ?? null)
                : i.id !== t.source
                  ? null
                  : i.entry
        },
        rb: function (e) {
          return Array.from(new Set(e.map((e) => e.eventName)), (t) => ({
            eventName: t,
            needsReview: e.some((e) => e.eventName === t && r(e)),
          }))
        },
        vf: l,
        zC: function ({ pluginId: e, source: t, projectRoot: i, projectRoots: a }) {
          let o = s.find((e) => e === t)
          return "project" === o || null == t
            ? null != i && a?.includes(i) === !0
              ? { source: "project", projectRoot: i }
              : null
            : null == o
              ? null
              : "plugin" === o
                ? null == e
                  ? { source: "plugin" }
                  : e === n
                    ? { source: "plugin", pluginId: null }
                    : { source: "plugin", pluginId: e }
                : { source: o }
        },
      },
    )
  },
  FetT(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("OWtl"),
      o = i("ndjw")
    i("G5p6")
    var r = i("vNmV"),
      l = i("oiUH")
    let d = (0, a.YK)({
        config: { id: "settings.hooks.source.globalConfig", defaultMessage: "From Config" },
        plugins: { id: "settings.hooks.source.plugins", defaultMessage: "From Plugins" },
        projects: { id: "settings.hooks.source.projects", defaultMessage: "From Projects" },
        other: { id: "settings.hooks.source.otherSources", defaultMessage: "Other sources" },
      }),
      c = {
        config: { section: "hooks-settings", id: "hooks-from-config", title: d.config },
        plugins: { section: "hooks-settings", id: "hooks-from-plugins", title: d.plugins },
        projects: { section: "hooks-settings", id: "hooks-from-projects", title: d.projects },
        other: { section: "hooks-settings", id: "hooks-from-other-sources", title: d.other },
      },
      u = {
        user: c.config,
        admin: c.config,
        plugin: c.plugins,
        project: c.projects,
        sessionFlags: c.other,
        unknown: c.other,
      },
      p = (0, s.i1)(n.u, ({ hostId: e, projectRoot: t }, { get: i }) => {
        let s,
          { data: a, error: n, refetch: l } = i(o.FM, { hostId: e })
        if (null == a) return { error: n, retry: () => void l() }
        if ("local" === e) {
          if (null == (s = i(o.c_))) return {}
        } else {
          let t = i(o.lo)
          s = t?.hostId === e ? [t.remotePath] : []
        }
        let d = (0, r.ni)(a.roots, s, t)
        if (d.length > 0 || "local" !== e) return { roots: d, labels: a.labels }
        let { data: c, error: u, isEnabled: p, isPending: g, refetch: h } = i(o.Xi)
        return (p && g) || null != u ? { error: u, retry: () => void h() } : { roots: null == c ? [] : [c] }
      }),
      g = (0, s.i1)(n.u, (e, { get: t }) => {
        let { roots: i } = t(p, { hostId: e, projectRoot: null }, { enabled: !1 })
        if (!i?.length) return []
        let s = t(l.I4, { hostId: e, cwds: i }, { enabled: !1 })
        return null == s.data || null != s.error ? [] : [...new Set((0, r.nh)(s.data.data).map(({ id: e }) => u[e]))]
      })
    i.d(t, {}, { H5: g, Tl: c, sZ: p })
  },
  J2FN(e, t, i) {
    var s = i("fo2r"),
      a = i("meUz"),
      n = i("H5Qk"),
      o = i("CTWI"),
      r = i("oeej"),
      l = i("RIh2"),
      d = i("j6in"),
      c = i("RBjS"),
      u = i("N34f"),
      p = i("Wj2H"),
      g = i("S1bN"),
      h = i("svjy"),
      f = i("p1ic"),
      m = i("OWtl"),
      y = i("RxZZ")
    i("G5p6")
    var b = i("OMIV"),
      w = i("jBHQ"),
      v = i("Uwa4"),
      M = i("yi3U"),
      k = i("AmJx")
    let _ = (0, n.YK)({
        detectionTitle: {
          id: "settings.agent.importSettings.sectionTitle.v2",
          defaultMessage: "Import from another AI app",
        },
        detectionDescription: {
          id: "settings.agent.importSettings.sectionDescription",
          defaultMessage: "Detected setup that can be added to {appName}",
        },
        syncTitle: { id: "settings.import.autosync.title", defaultMessage: "Automatic sync" },
        syncLabel: { id: "settings.import.autosync.label", defaultMessage: "Keep imports in sync" },
        syncDescription: {
          id: "settings.import.autosync.description",
          defaultMessage: "Automatically sync new and updated content from connected sources",
        },
        syncPausedDescription: {
          id: "settings.import.autosync.paused",
          defaultMessage: "Sync paused. Your content selections are saved",
        },
      }),
      S = {
        detection: { section: "import", id: "import-from-another-app", title: _.detectionTitle },
        sync: { section: "import", id: "import-automatic-sync", title: _.syncLabel, keywords: [_.syncTitle] },
        syncContent: { section: "import", id: "import-sync-content", title: M.TO.content },
      },
      C = (0, s.un)(m.u, ({ get: e }) => e(b.JW, p.o)),
      P = (0, s.vU)(m.u, (e) => ({
        queryKey: (0, l.EA)(e),
        queryFn: () => (0, l.Sq)({ ...e, includeHome: !0 }),
        enabled: !1,
      })),
      A = (0, s.un)(m.u, ({ get: e }) => {
        let { sync: t, syncContent: i } = S,
          s = (function (e) {
            let t = (0, d.lM)(e(w.P, d.Pc))
            if (e(u.I)) return []
            let i = e(P, { hostId: "local", providers: t, sessionLimits: e(c.QK), workspaceRoots: e(k.n) }).data?.items
            return i?.filter(({ providerId: e }) => t.includes(e))
          })(e),
          n = (function (e) {
            let { detection: t } = S
            return (0, f.R)(e ?? []).length > 0
              ? { ...t, description: _.detectionDescription, descriptionSearchValues: { appName: o.C } }
              : t
          })(s)
        if (!e(w.P, p.o)) return [n]
        let l = (0, y.CN)(e, a.Hiz.syncEnabled),
          m = (function (e, t) {
            let i = (0, y.CN)(e, a.Hiz.syncItemTypes),
              s = e(g.wE),
              n = e(r.ej, "local", { enabled: !1 }).data,
              { summary: o, complete: l } = (0, v.C)(e(h.g), {
                preferences: i,
                syncState: s,
                detectedItems: t,
                histories: n,
              })
            return l ? { localizedText: o } : void 0
          })(e, s)
        return [n, { ...t, description: l ? _.syncDescription : _.syncPausedDescription }, { ...i, description: m }]
      })
    i.d(t, {}, { Hc: S, fj: _, n8: C, nl: A })
  },
  Uwa4(e, t, i) {
    var s = i("H5Qk"),
      a = i("fk2y"),
      n = i("yi3U")
    let o = (0, s.YK)({
      syncAfterImportDescription: {
        id: "settings.import.autosync.afterImport",
        defaultMessage: "Available after your first import",
      },
      syncAllCategoriesSummary: {
        id: "settings.import.autosync.allCategoriesSummary",
        defaultMessage: "All categories, including new ones",
      },
      noneSelected: { id: "settings.import.autosync.noneSelected", defaultMessage: "No content selected" },
      chatsOnly: { id: "settings.import.autosync.chatsOnly", defaultMessage: "Chats only" },
      selectedCount: { id: "settings.import.autosync.selectedCount", defaultMessage: "{count} categories selected" },
    })
    i.d(
      t,
      {},
      {
        C: function (e, { preferences: t, syncState: i, detectedItems: s, histories: r }) {
          let l = (0, a.oN)({ syncState: i, detectedItems: s ?? [], histories: r }),
            d =
              null != i &&
              i.providerIds.length > 0 &&
              (null == t || ("all" !== t && Object.values(t).includes("original")))
          return {
            itemTypes: l,
            summary: (function (e, { preferences: t, syncState: i, itemTypes: s }) {
              if (null == i || 0 === i.providerIds.length) return e.formatMessage(o.syncAfterImportDescription)
              if ("all" === t) return e.formatMessage(o.syncAllCategoriesSummary)
              let r = a.lV.filter((e) => !1 !== (0, a.Lj)({ preferences: t, syncState: i, itemType: e, itemTypes: s }))
              return 0 === r.length
                ? e.formatMessage(o.noneSelected)
                : 1 === r.length && "SESSIONS" === r[0]
                  ? e.formatMessage(o.chatsOnly)
                  : r.length > 3
                    ? e.formatMessage(o.selectedCount, { count: r.length })
                    : e.formatList(
                        r.map((t) => e.formatMessage(n.L_[t])),
                        { type: "conjunction" },
                      )
            })(e, { preferences: t, syncState: i, itemTypes: l }),
            complete: !d || (null != s && null != r),
          }
        },
      },
    )
  },
  yi3U(e, t, i) {
    var s = i("H5Qk")
    let a = (0, s.YK)({
        SESSIONS: { id: "settings.import.syncCategory.chats", defaultMessage: "Chats" },
        AGENTS_MD: { id: "settings.import.syncCategory.instructions", defaultMessage: "Instructions" },
        CONFIG: { id: "settings.import.syncCategory.settings", defaultMessage: "Settings" },
        SKILLS: { id: "settings.import.syncCategory.skills", defaultMessage: "Skills" },
        PLUGINS: { id: "settings.import.syncCategory.plugins", defaultMessage: "Plugins" },
        MCP_SERVER_CONFIG: { id: "settings.import.syncCategory.mcpServers", defaultMessage: "MCP servers" },
        SUBAGENTS: { id: "settings.import.syncCategory.agents", defaultMessage: "Agents" },
        HOOKS: { id: "settings.import.syncCategory.hooks", defaultMessage: "Hooks" },
        COMMANDS: { id: "settings.import.syncCategory.commands", defaultMessage: "Commands" },
        MEMORY: { id: "settings.import.syncCategory.memory", defaultMessage: "Memory" },
      }),
      n = (0, s.YK)({
        CONFIG: {
          id: "settings.import.autosync.settingsDescription",
          defaultMessage: "Cowork tools sync together with Settings",
        },
        PLUGINS: {
          id: "settings.import.autosync.pluginsDescription",
          defaultMessage: "Bundled skills and MCP servers sync with their plugin",
        },
        COMMANDS: { id: "settings.import.autosync.commandsDescription", defaultMessage: "Imported as skills" },
      }),
      o = (0, s.YK)({ content: { id: "settings.import.autosync.content", defaultMessage: "Content to sync" } })
    i.d(t, {}, { L_: a, TO: o, eS: n })
  },
  AmJx(e, t, i) {
    var s = i("fo2r"),
      a = i("OWtl"),
      n = i("ndjw")
    let o = (0, s.un)(a.u, ({ get: e }) => {
      if (null == e(n.c_)) return
      let t = e(n.Gt)
      return t?.type === "local" ? (e(n.Gv)[t.projectId]?.rootPaths ?? []) : []
    })
    i.d(t, {}, { n: o })
  },
  eFcQ(e, t, i) {
    let s = (0, i("H5Qk").YK)({
      title: {
        id: "settings.keyboardShortcuts.externalBrowserLinkShortcut.title",
        defaultMessage: "Open web link in default browser",
      },
      description: {
        id: "settings.keyboardShortcuts.externalBrowserLinkShortcut.description",
        defaultMessage: "Hold the assigned keys while clicking a web link to open it in your default system browser",
      },
      unassigned: {
        id: "settings.keyboardShortcuts.externalBrowserLinkShortcut.unassigned",
        defaultMessage: "Unassigned",
      },
      primary: {
        id: "settings.keyboardShortcuts.externalBrowserLinkShortcut.primary",
        defaultMessage: "{platform, select, macOS {\u2318+Click} other {Ctrl+Click}}",
      },
      alt: {
        id: "settings.keyboardShortcuts.externalBrowserLinkShortcut.alt",
        defaultMessage: "{platform, select, macOS {\u2325+Click} other {Alt+Click}}",
      },
      "primary-shift": {
        id: "settings.keyboardShortcuts.externalBrowserLinkShortcut.primaryShift",
        defaultMessage: "{platform, select, macOS {\u21E7\u2318+Click} other {Ctrl+Shift+Click}}",
      },
    })
    i.d(t, {}, { q: s })
  },
  GocZ(e, t, i) {
    i.d(t, { UP: () => O, GI: () => G, k8: () => E, Zd: () => x, C1: () => I, Jj: () => z })
    var s = i("RqCy"),
      a = i("AGyq"),
      n = i("fo2r"),
      o = i("meUz"),
      r = i("H5Qk"),
      l = i("n5iL"),
      d = i("JBg4"),
      c = i("vF5L"),
      u = i("XYHU"),
      p = i("svjy"),
      g = i("ChYf"),
      h = i("sSHx"),
      f = i("S99C"),
      m = i("Jue3"),
      y = i("avj8"),
      b = i("jiwy"),
      w = (i("l0pH"), i("aeqi")),
      v = i("GaA7"),
      M = i("OWtl"),
      k = i("pyyZ"),
      _ = i("yx3a"),
      S = i("OMIV"),
      C = i("v2mk")
    let P = a.zQ.filter((e) => (0, a.AK)(e) && "findInThread" !== e.id),
      A = (0, n.un)(M.u, ({ get: e }) => {
        let t = e(f.Wi)
        return P.filter((i) => {
          let { id: s } = i
          return (
            !!(0, a.mg)(i, t) &&
            ("openAvatarOverlay" === s
              ? e(k.Yz)
              : "toggleOmniDot" === s
                ? e(y.Su)
                : "personalitySettings" !== s &&
                  ((0, C.E)(s, "openSideChat", "focusSideChat", "toggleChatFocus")
                    ? t.codexLocal || (v.appServices?.commandKeybindings != null && e(S.JW, "2402779155"))
                    : (0, C.E)(s, "git.toggleBlame", "meetings.takeNotes", "toggleDebugModal")
                      ? (0, c.ZJ)(e(c.tu), s) > 0
                      : "composer.toggleDictation" === s ||
                        ((0, C.E)(s, "globalDictationHold", "globalDictationSingleTap")
                          ? null != e(m.i)
                          : (0, C.E)(s, "file.goToDefinition", "file.navigateBack", "file.navigateForward")
                            ? !0 === e(w.P7)
                            : (0, C.E)(s, "screenshotToCurrentChat", "screenshotToNewChat")
                              ? "macOS" === e(u.IU) && e(S.JW, "983842163")
                              : "spotlightSearch" === s
                                ? e(S.JW, "3009531526")
                                : "manageTasks" === s
                                  ? e(h.U).isCapable || e(g.G, { name: "automations.cloud" }).isCapable
                                  : (0, C.E)(s, "switchToMode1", "switchToMode2", "switchToMode3")
                                    ? e(f.em)[s]
                                    : "togglePriorityFilter" === s
                                      ? e(_.cw)
                                      : !(0, C.E)(s, "toggleNotch", "notchVoice") &&
                                        ((!(0, a.NL)(s) && "notchVoice" !== s) ||
                                          e(g.G, { name: "voice.shortcuts" }).isCapable ||
                                          ("realtimeVoice.toggleMicrophoneMute" === s && e(b.VK)) ||
                                          ("realtimeVoice" === s && (0, l.Dq)(s, e(l.nH), e(u.IU)).length > 0)))))
          )
        })
      })
    var D = i("RxZZ"),
      T = i("eFcQ")
    let R = (0, r.YK)({
        tabs: { id: "settings.keyboardShortcuts.numberGroups.tabs", defaultMessage: "Focus tab 1\u20139" },
        chats: { id: "settings.keyboardShortcuts.numberGroups.chats", defaultMessage: "Go to chat 1\u20139" },
        recentChats: {
          id: "settings.keyboardShortcuts.numberGroups.recentChats",
          defaultMessage: "Go to recent chat 1\u20136",
        },
      }),
      I = (0, r.YK)({
        tabs: {
          id: "settings.keyboardShortcuts.numberGroups.tabs.description",
          defaultMessage: "Switch tabs by position in the workspace",
        },
        chats: {
          id: "settings.keyboardShortcuts.numberGroups.chats.description",
          defaultMessage: "Open chats by position in the sidebar",
        },
        recentChats: {
          id: "settings.keyboardShortcuts.numberGroups.recentChats.description",
          defaultMessage: "Open chats by most recent activity",
        },
      })
    function z(e) {
      return {
        section: "keyboard-shortcuts",
        id: "tabs" === e ? "keyboard-shortcut-number-preference" : `keyboard-shortcut-number-${e}`,
        title: R[e],
        keywords: [I[e]],
      }
    }
    let x = (0, n.un)(M.u, ({ get: e }) => {
        let t = e(p.g)
        e(c.tu)
        let i = e(S.JW, "1532120159"),
          s = e(u.IU)
        return e(A).map((a) => {
          let n = (0, d.j)(a, t, void 0, i, s),
            o =
              "globalDictationHold" === a.id && null != e(l.M5, "globalDictationSingleTap")
                ? t.formatMessage({
                    id: "settings.keyboardShortcuts.dictation.holdWithTapShortcut",
                    defaultMessage: "Hold to dictate, release to finish.",
                  })
                : n.description
          return {
            command: a,
            title: n.title,
            entry: {
              section: "keyboard-shortcuts",
              id: `keyboard-shortcut-${a.id}`,
              description: o ? { localizedText: o } : void 0,
              title:
                "composer.submit" === a.id
                  ? (0, r.zR)({
                      id: "settings.keyboardShortcuts.send.customTitle",
                      defaultMessage: "Send message (custom)",
                    })
                  : { localizedText: n.title },
            },
          }
        })
      }),
      O = (0, s.Ee)(M.u, (e, { get: t }) => e.derived$(null, () => (0, D.CN)(t, o.U6S.externalBrowserLinkShortcut))),
      G = {
        section: "keyboard-shortcuts",
        id: "keyboard-shortcut-external-browser-link",
        title: T.q.title,
        description: T.q.description,
      },
      E = (0, n.un)(M.u, ({ get: e }) => {
        let t = e(l.nH)
        if (null == t) return []
        let i = e(x),
          s = i.map(({ entry: e }) => e)
        if (null != t.primaryNumberShortcutTarget) {
          let e = new Set(i.map(({ command: e }) => e.id))
          for (let { id: t, commandIds: i } of a.u_) i.some((t) => e.has(t)) && s.push(z(t))
        }
        if (null != e(O)) {
          let t = e(u.IU)
          s.push({ ...G, options: a.yI.map((e) => ({ ...T.q[e], values: { platform: t } })) })
        }
        return s
      })
  },
  LZWL(e, t, i) {
    var s = i("fo2r"),
      a = i("meUz"),
      n = i("xS4d"),
      o = i("OWtl"),
      r = i("RxZZ")
    let l = (0, s.un)(o.u, ({ get: e }) => ((0, r.g4)(e, a.Szl.runCodexInWsl) ? e(n.K) : void 0))
    i.d(t, {}, { J: l })
  },
  ZJfA(e, t, i) {
    var s = i("H5Qk")
    let a = {
      section: "mcp-settings",
      id: "mcp-server-manager",
      title: (0, i("Y6nA").G)("mcp-settings"),
      description: (0, s.zR)({
        id: "settings.section.mcp-settings.subtitle",
        defaultMessage: "Connect external tools and data sources",
      }),
    }
    i.d(t, {}, { $: a })
  },
  g2LP(e, t, i) {
    var s = i("li35"),
      a = i("n42v")
    function n({ productLogger: e, previousEnabled: t, selectedEnabled: i, settingName: a, state: o }) {
      e.logProductEvent(s.CodexMemorySettingToggled, { settingName: a, previousEnabled: t, selectedEnabled: i, ...o })
    }
    i.d(
      t,
      {},
      {
        $_: n,
        OJ: function (e, { chronicleResearchPreviewEnabled: t, isMemoryFeatureEnabled: i, memoryConfigPatch: s } = {}) {
          return (function ({
            chronicleResearchPreviewEnabled: e,
            chronicleResearchPreviewVisible: t,
            isMemoryFeatureEnabled: i,
            memoryConfig: s,
          }) {
            return {
              chronicleResearchPreviewEnabled: e,
              chronicleResearchPreviewVisible: t,
              ...(0, a.h)({ isMemoryFeatureEnabled: i, memoryConfig: s }),
              skipToolAssistedChatsEnabled: s.disableOnExternalContext,
            }
          })({
            chronicleResearchPreviewEnabled: t ?? e.chronicleResearchPreviewEnabled,
            chronicleResearchPreviewVisible: e.chronicleResearchPreviewVisible,
            isMemoryFeatureEnabled: i ?? e.isMemoryFeatureEnabled,
            memoryConfig: { ...e.memoryConfig, ...s },
          })
        },
        Pz: async function ({ productLogger: e, write: t, ...i }) {
          try {
            await t()
          } catch {
            return
          }
          n({ productLogger: e, ...i })
        },
        nx: async function ({
          productLogger: e,
          previousState: t,
          selectedEnabled: i,
          featureWrite: s,
          configWrite: a,
          chronicleDisable: o,
        }) {
          let [r, l, d] = await Promise.allSettled([s(), a(), o?.() ?? Promise.resolve()]),
            c = "fulfilled" === r.status ? i : t.memoryFeatureEnabled,
            u = "fulfilled" === l.status ? i : t.generateMemoriesEnabled,
            p = "fulfilled" === l.status ? i : t.useMemoriesEnabled,
            g = {
              ...t,
              chronicleResearchPreviewEnabled:
                (null == o || "fulfilled" !== d.status) && t.chronicleResearchPreviewEnabled,
              memoryFeatureEnabled: c,
              generateMemoriesEnabled: u,
              useMemoriesEnabled: p,
              memoriesEnabled: c && u && p,
            }
          g.memoriesEnabled !== t.memoriesEnabled &&
            n({
              productLogger: e,
              previousEnabled: t.memoriesEnabled,
              selectedEnabled: i,
              settingName: "memories",
              state: g,
            })
        },
      },
    )
  },
  PzrE(e, t, i) {
    var s = i("fo2r"),
      a = i("meUz"),
      n = i("H5Qk"),
      o = i("wLMK"),
      r = i("Epxj"),
      l = i("OWtl"),
      d = i("ndjw"),
      c = i("dWmd"),
      u = i("wRsh")
    i("G5p6")
    var p = i("jBHQ"),
      g = i("tgIT")
    let h = "/settings/computer-use/messages",
      f = {
        sendAccess: {
          section: "computer-use",
          path: h,
          id: "messages-send-access",
          title: (0, n.zR)({ id: "settings.computerUse.messages.sendAccess.title", defaultMessage: "Send access" }),
          keywords: [g.m.messages],
        },
        readAccess: {
          section: "computer-use",
          path: h,
          id: "messages-read-access",
          title: (0, n.zR)({ id: "settings.computerUse.messages.readAccess.title", defaultMessage: "Read access" }),
          keywords: [g.m.messages],
        },
        allowAll: {
          section: "computer-use",
          path: h,
          id: "messages-allow-all-sends",
          title: (0, n.zR)({
            id: "settings.computerUse.messages.sendAccess.allowAll",
            defaultMessage: "Always allow sending to all chats",
          }),
          description: (0, n.zR)({
            id: "settings.computerUse.messages.sendAccess.allowAllDescription",
            defaultMessage:
              "When on, ChatGPT can send to any chat without asking you to approve the message or its recipients",
          }),
        },
        readPolicy: {
          section: "computer-use",
          path: h,
          id: "messages-reading-behavior",
          title: (0, n.zR)({
            id: "settings.computerUse.messages.readAccess.policyLabel",
            defaultMessage: "Reading behavior",
          }),
        },
      },
      m = (0, s.i1)(l.u, (e, { get: t }) => {
        if ("local" !== e || t(o.V, { enabled: !1 }).data?.platform !== "darwin" || !t(p.P, "419294242")) return []
        let { data: i } = t(r.qF, { accountId: null, cacheOnly: !0, hostId: e, roots: [] }),
          s = t(d.d7, { hostId: e }, { enabled: !1 }).data?.homeDirectory,
          n = (0, u.N)(i ?? [], a.ovW, s)
        if (n?.plugin.installed !== !0) return []
        let l = [f.sendAccess, f.readAccess],
          g = t(c.rX, { enabled: !1 })
        g.isError || null == g.data || l.push(f.allowAll)
        let h = t(c.Ks, { enabled: !1 })
        return (h.isError || null == h.data || l.push(f.readPolicy), l)
      })
    i.d(t, {}, { L2: f, V5: m, by: h })
  },
  iV9M(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("wLMK"),
      o = i("GaA7"),
      r = i("OWtl"),
      l = i("jZio")
    let d = (0, a.YK)({
        turnCompletionNotifications: {
          id: "notifications.turnMode.label",
          defaultMessage: "Turn completion notifications",
        },
        permissionNotifications: {
          id: "notifications.permissions.label",
          defaultMessage: "Enable permission notifications",
        },
        questionNotifications: { id: "notifications.questions.label", defaultMessage: "Enable question notifications" },
        never: { id: "notifications.turnMode.off", defaultMessage: "Never" },
        onlyWhenUnfocused: { id: "notifications.turnMode.unfocused", defaultMessage: "Only when unfocused" },
        always: { id: "notifications.turnMode.always", defaultMessage: "Always" },
        turnModeDescription: {
          id: "notifications.turnMode.description",
          defaultMessage: "Set when ChatGPT alerts you that it's finished",
        },
        permissionsDescription: {
          id: "notifications.permissions.threadDescription",
          defaultMessage: "Show alerts when a thread needs your approval",
        },
        questionsDescription: {
          id: "notifications.questions.threadDescription",
          defaultMessage: "Show alerts when a thread asks a question",
        },
        dotDescription: {
          id: "notifications.dot.messagesAndRequestsDescription",
          defaultMessage: "Show alerts when a dot messages you or needs your input",
        },
        sound: { id: "notifications.sound.label", defaultMessage: "Notification sound" },
        soundDescription: {
          id: "notifications.sound.description",
          defaultMessage: "Sound for task completion, permission requests, and questions",
        },
        dot: { id: "notifications.dot.label", defaultMessage: "Enable dot notifications" },
        default: { id: "notifications.sound.default", defaultMessage: "Default" },
        classic: { id: "notifications.sound.classic", defaultMessage: "Classic" },
        none: { id: "notifications.sound.none", defaultMessage: "None" },
        basso: { id: "notifications.sound.basso", defaultMessage: "Basso" },
        glass: { id: "notifications.sound.glass", defaultMessage: "Glass" },
        ping: { id: "notifications.sound.ping", defaultMessage: "Ping" },
        pop: { id: "notifications.sound.pop", defaultMessage: "Pop" },
        purr: { id: "notifications.sound.purr", defaultMessage: "Purr" },
        tink: { id: "notifications.sound.tink", defaultMessage: "Tink" },
      }),
      c = [
        { value: "default", label: d.default },
        { value: "classic", label: d.classic },
        { value: "none", label: d.none },
        { value: "Basso", label: d.basso },
        { value: "Glass", label: d.glass },
        { value: "Ping", label: d.ping },
        { value: "Pop", label: d.pop },
        { value: "Purr", label: d.purr },
        { value: "Tink", label: d.tink },
      ],
      u = (0, s.un)(r.u, ({ get: e }) => (e(n.V).data?.platform === "darwin" ? c : c.slice(0, 3))),
      p = {
        turnMode: {
          section: "notifications",
          id: "notifications-turn-completion-notifications",
          title: d.turnCompletionNotifications,
          description: d.turnModeDescription,
          options: [d.never, d.onlyWhenUnfocused, d.always],
        },
        permissions: {
          section: "notifications",
          id: "notifications-permission-notifications",
          title: d.permissionNotifications,
          description: d.permissionsDescription,
        },
        questions: {
          section: "notifications",
          id: "notifications-question-notifications",
          title: d.questionNotifications,
          description: d.questionsDescription,
        },
        dot: {
          section: "notifications",
          id: "notifications-dot-notifications",
          title: d.dot,
          description: d.dotDescription,
        },
      },
      g = (0, s.un)(r.u, ({ get: e }) => ({
        section: "notifications",
        id: "notifications-notification-sound",
        title: d.sound,
        description: d.soundDescription,
        options: e(u).map(({ label: e }) => e),
      })),
      h = (0, s.un)(r.u, ({ get: e }) =>
        e(l.E) ? [...Object.values(p), ...(null == o.appServices.notifications ? [] : [e(g)])] : [],
      )
    i.d(t, {}, { C8: h, Zt: u, aS: d, cp: p, dT: g, p4: c })
  },
  mkPp(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("SPnB"),
      o = i("tvcH"),
      r = i("Kwur"),
      l = i("svjy"),
      d = i("OWtl"),
      c = i("rvFo"),
      u = i("PLHV"),
      p = i("jZio")
    let g = "chatgpt-notification-settings",
      h = {
        section: "notifications",
        id: "notifications-slack",
        title: (0, a.zR)({ id: "settings.notifications.slack.title", defaultMessage: "Slack notifications" }),
      }
    function f({ accountId: e, userId: t, locale: i }) {
      return [g, t, e, i]
    }
    let m = (0, s.vU)(d.u, (e) => ({
      queryKey: f(e),
      queryFn: ({ signal: t }) =>
        r.Request.safeGet("/notifications/settings", {
          additionalHeaders: { "ChatGPT-Account-ID": e.accountId ?? "", [u.xU]: e.locale },
          signal: t,
        }),
      enabled: null != e.accountId && null != e.userId,
      staleTime: c.D.ONE_MINUTE,
      refetchOnMount: !0,
    }))
    function y(e) {
      return {
        section: "notifications",
        id: `notifications-category-${encodeURIComponent(e.category)}`,
        title: { localizedText: e.name },
        options: e.options.map(({ name: e }) => ({ localizedText: e })),
      }
    }
    function b(e, t, i) {
      return ("email" !== e || t) && ("sms" !== e || i)
    }
    let w = (0, s.un)(d.u, ({ get: e }) => {
      if ("allowed" !== e(p.g)) return []
      let t = e(n.chatGptAuthenticatedAccountId$),
        i = e(n.chatGptAuthenticatedUserId$),
        s = e(m, { accountId: t, userId: i, locale: e(l.g).locale })
      if (s.isError || null == s.data) return []
      let a = s.data.settings.some(({ category: e }) => "teen_safety" === e)
          ? e(o.km, { accountId: t, userId: i })
          : null,
        r = a?.isError ? void 0 : a?.data,
        d = s.data.settings.map((e) => {
          if ("teen_safety" !== e.category) return y(e)
          let t = null == r ? [] : e.options.filter(({ channel: e }) => b(e, !!r.email, !!r.phone_number))
          return y({ ...e, options: t })
        })
      return (null != s.data.page_slack && d.unshift(h), d)
    })
    i.d(t, {}, { A8: g, LP: b, bg: w, q_: h, ux: f, yq: y, z_: m })
  },
  fSCS(e, t, i) {
    var s = i("AGyq"),
      a = i("fo2r"),
      n = i("meUz"),
      o = i("H5Qk"),
      r = i("OFP1"),
      l = i("SqlE"),
      d = i("l2C7"),
      c = i("xYqX")
    i("g2p6")
    var u = i("n5iL"),
      p = i("JBg4"),
      g = i("svjy"),
      h = i("OWtl"),
      f = i("pyyZ"),
      m = i("RxZZ"),
      y = i("OMIV"),
      b = i("jBHQ")
    let w = (0, o.YK)({
        createMini: { id: "settings.mini.pets.create.accessibleLabel", defaultMessage: "Create pet" },
        customFolder: { id: "settings.pets.custom.title", defaultMessage: "Custom pets" },
        size: { id: "settings.pets.size", defaultMessage: "Pet size" },
        pick: { id: "settings.pets.pickPet.title", defaultMessage: "Pick a pet" },
        collection: { id: "settings.mini.pets.title", defaultMessage: "My pets" },
        options: { id: "settings.chatGpt.personalization.pet.options", defaultMessage: "Pet options" },
        create: { id: "settings.chatGpt.personalization.pet.create", defaultMessage: "Create a pet with ChatGPT" },
        visibility: { id: "settings.pets.visibility", defaultMessage: "Visibility" },
        onDemand: { id: "settings.pets.visibility.onDemand", defaultMessage: "On demand" },
        alwaysVisible: { id: "settings.pets.visibility.alwaysVisible", defaultMessage: "Always visible" },
      }),
      v = {
        createMini: { section: "pets", id: "pets-create-mini", title: w.createMini },
        customFolder: { section: "pets", id: "pets-custom-folder", title: w.customFolder },
        size: {
          section: "pets",
          id: "pets-size",
          title: w.size,
          description: (0, o.zR)({
            id: "settings.pets.size.description",
            defaultMessage: "Adjust the size of your pet",
          }),
        },
        pick: {
          section: "pets",
          id: "pets-pick",
          title: w.pick,
          description: (0, o.zR)({
            id: "settings.pets.pickPet.miniDescription",
            defaultMessage: "Mini manages chats and surfaces what needs attention",
          }),
        },
        collection: { section: "pets", id: "pets-collection", title: w.collection },
        options: { section: "pets", id: "pets-options", title: w.options },
        create: {
          section: "pets",
          id: "pets-create",
          title: w.create,
          description: (0, o.zR)({
            id: "settings.chatGpt.personalization.pet.create.description",
            defaultMessage: "Describe what you want, and ChatGPT will make it for you",
          }),
        },
        visibility: {
          section: "pets",
          id: "pets-visibility",
          title: w.visibility,
          options: [w.onDemand, w.alwaysVisible],
          description: (0, o.zR)({
            id: "settings.pets.visibility.description",
            defaultMessage: "Choose whether your Mini stays on your desktop or appears on demand",
          }),
        },
      },
      M = (0, a.un)(h.u, ({ get: e }) => e(y.JW, "1532120159") || !(0, m.CN)(e, n.kWF.petVisible)),
      k = (0, a.un)(h.u, ({ get: e }) => !e(y.RS) && e(y.JW, "2635985366"))
    ;(0, a.un)(h.u, ({ get: e }) => {
      let t = e(r.lN)
      return "allowed" === t.status || ("denied" === t.status && "free-plan" === t.reason)
    })
    let _ = (0, a.un)(h.u, ({ get: e }) => {
        let t = (0, s.hF)("openAvatarOverlay"),
          i = e(u.nH)
        if (null == i || null == t || !(0, s.AK)(t)) return null
        let { title: a } = (0, p.j)(t, e(g.g), void 0, !0)
        return {
          command: t,
          keymapState: i,
          entry: { section: "pets", id: "pets-mini-shortcut", title: { localizedText: a } },
        }
      }),
      S = (0, a.un)(h.u, ({ get: e }) => {
        let t = e(f.bT) && e(b.P, "188145323") && !e(b.P, "1655510532"),
          i = e(d.IB, { enabled: t && !0 }).data
        return {
          canCopyLocalPet: t && (0, l.i0)(i?.avatars).some(({ copySourceDirectoryPath: e }) => null != e),
          hasCustomAvatarDirectory: i?.avatarDirectory != null,
        }
      }),
      C = (0, a.un)(h.u, ({ get: e }) => {
        let t = (0, m.CN)(e, n.kWF.petVisible),
          i = t && !e(b.P, "1532120159"),
          s = i ? v.pick : v.collection,
          a = e(f.bT),
          { canCopyLocalPet: o, hasCustomAvatarDirectory: r } = e(S),
          l = o ? { ...s, keywords: [c.P] } : s
        if (i) return [l, v.size, ...(a ? [c.d] : []), ...(r ? [v.customFolder] : [])]
        let d = [l]
        a && d.push(v.createMini)
        let u = e(_)
        return (
          null != u && d.push(u.entry),
          !e(y.RS) && e(b.P, "2635985366") && d.push(v.visibility),
          t && d.push(v.size),
          d
        )
      })
    i.d(t, {}, { Bc: v, Bp: M, HQ: w, fA: C, iI: _, lp: k })
  },
  bXA4(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("rO8L"),
      o = i("Gg2s"),
      r = i("OWtl")
    i("G5p6")
    let l = {
        section: "plugins-settings",
        id: "browse-plugin-directory",
        title: (0, a.zR)({
          id: "settings.section.plugins-settings.browseDirectory",
          defaultMessage: "Browse directory",
        }),
      },
      d = {
        section: "skills-settings",
        id: "create-skill",
        title: (0, a.zR)({ id: "skills.page.createSkill", defaultMessage: "New skill" }),
      },
      c = (0, s.un)(r.u, ({ get: e }) => {
        let t = e(o.u9, "local", { enabled: !1 }).data
        return null == t || (0, n.W)(t) ? [] : [d]
      })
    i.d(t, {}, { AI: c, Am: d, k1: l })
  },
  pIY4(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("Gg2s"),
      o = i("OWtl")
    let r = {
        section: "general-settings",
        id: "general-plugins",
        title: (0, a.zR)({ id: "settings.general.plugins.label", defaultMessage: "Plugins" }),
        description: (0, a.zR)({
          id: "settings.general.plugins.description",
          defaultMessage: "Allow ChatGPT to use installed plugins",
        }),
      },
      l = (0, s.i1)(o.u, (e, { get: t }) => {
        let i = t(n.u9, e).data
        return i?.some((e) => "apps" === e.name && e.enabled)
          ? { enabled: i.find((e) => "plugins" === e.name)?.enabled ?? !0 }
          : null
      })
    i.d(t, {}, { J: r, z: l })
  },
  SN7i(e, t, i) {
    var s = i("fo2r"),
      a = i("WPra"),
      n = i("H5Qk")
    i("ChYf")
    var o = i("Biv6"),
      r = i("w0gB"),
      l = i("CWeU"),
      d = i("OFP1"),
      c = i("LLIt"),
      u = i("sMGP"),
      p = i("moNn"),
      g = i("WtxH"),
      h = i("j44z"),
      f = i("OWtl"),
      m = i("kfGJ"),
      y = i("OMIV"),
      b = i("jBHQ")
    let w = (0, n.YK)({
        persistentTitle: { id: "composer.persistentTip.title", defaultMessage: "Persistent mode" },
        persistentDescription: {
          id: "settings.general.persistentMode.description",
          defaultMessage: "Keep working on long-running tasks. You may reach your usage limits sooner.",
        },
        label: {
          id: "settings.agent.modelFeatures.reasoningEfforts.label",
          defaultMessage: "Available reasoning levels",
        },
        description: {
          id: "settings.agent.modelFeatures.reasoningEfforts.description",
          defaultMessage: "Choose which reasoning levels appear in the model picker. Availability varies by model.",
        },
      }),
      v = (0, s.i1)(f.u, (e, { get: t }) => {
        let i
        if (!t(d.ph)) return { availableEfforts: [], ...M([]) }
        let s = t(o.Dc),
          n = t(d.Xr) && t("search" === e ? b.P : y.JW, "3693343337"),
          f = "allowed" === t(d.lN).status ? ("search" === e ? t(u.av, { enabled: !1 }) : t(u.av)).data : void 0
        if (n) {
          let n = s === m.fI ? t(l.PO) : null,
            o = null == n ? t(r.bV, s) : null,
            d = n?.authLoading ?? o?.isLoading ?? !0,
            c = n?.authMethod ?? o?.authMethod ?? null
          i = t(
            h.SV,
            {
              additionalAvailableModels: [],
              authMethod: c,
              enabledReasoningEfforts: a._.options,
              hostId: s,
              includeUltraReasoningEffort: !0,
              teamCatalog: null,
            },
            { enabled: "panel" === e && !d },
          ).data
        }
        let w = new Set(f ? (0, c.mP)(f) : [])
        if (n && i) for (let e of i.models) for (let t of e.supportedReasoningEfforts) w.add(t.reasoningEffort)
        let v = a._.options.filter((e) => w.has(e))
        return {
          availableEfforts: v,
          codingModel: n && i ? { hostId: s, listModelsData: i } : void 0,
          ...M(v, (0, p.$)(t(g.C), "default")),
        }
      })
    function M(e, t = (0, p.$)(!1, "default")) {
      let i = e.filter((e) => "persistent" !== e)
      return {
        dropdownEfforts: i,
        entry:
          0 === i.length
            ? null
            : {
                section: "general-settings",
                id: "general-available-reasoning-efforts",
                title: w.label,
                description: w.description,
                options: i.map((e) => t[e]),
              },
        persistentEntry: e.includes("persistent")
          ? {
              section: "general-settings",
              id: "general-persistent-mode",
              title: w.persistentTitle,
              description: w.persistentDescription,
            }
          : null,
      }
    }
    let k = (0, s.un)(f.u, ({ get: e }) => e(v, "panel"))
    i.d(t, {}, { mv: v, n7: k })
  },
  kzsz(e, t, i) {
    var s = i("H5Qk")
    let a = (0, s.YK)({
        reviewDelivery: { id: "settings.general.reviewDelivery.label", defaultMessage: "Review delivery" },
        inline: { id: "settings.general.reviewDelivery.inline", defaultMessage: "Inline" },
        detached: { id: "settings.general.reviewDelivery.detached", defaultMessage: "Detached" },
      }),
      n = {
        ...{
          section: "general-settings",
          id: "general-review-delivery",
          title: a.reviewDelivery,
          options: [a.inline, a.detached],
          description: (0, s.zR)({
            id: "settings.general.reviewDelivery.description",
            defaultMessage: "Start /review in the current chat when possible or launch a separate review chat",
          }),
        },
        section: "git-settings",
      }
    i.d(t, {}, { $Z: n, jl: a })
  },
  s3A1(e, t, i) {
    var s = i("fo2r"),
      a = i("H5Qk"),
      n = i("ASxG"),
      o = i("CTWI"),
      r = i("B81s"),
      l = i("Gg2s"),
      d = i("OWtl")
    let c = n.Ikc({ features: n.Ikc({ local_thread_store_compression: n.zMY().optional() }).nullish() }),
      u = {
        section: "general-settings",
        id: "general-rollout-compression",
        title: (0, a.zR)({
          id: "settings.general.rolloutCompression.label",
          defaultMessage: "Compress local chat history",
        }),
        description: (0, a.zR)({
          id: "settings.general.rolloutCompression.description",
          defaultMessage:
            "Save disk space by compressing older local chat history. Restart {appName} to apply changes.",
        }),
        descriptionSearchValues: { appName: o.C },
      },
      p = (0, s.i1)(d.u, (e, { get: t }) => {
        let i = t(l.u9, e).data?.find((e) => "local_thread_store_compression" === e.name),
          s = t(r.I2, e).data
        if (null == i || !s?.configReadSucceeded) return null
        let a = c.safeParse(s.config)
        return a.success ? { feature: i, enabled: a.data.features?.local_thread_store_compression } : null
      })
    i.d(t, {}, { g: u, k: p })
  },
  Txlw(e, t, i) {
    var s = i("fo2r"),
      a = i("eWgO"),
      n = i("H5Qk"),
      o = i("Biv6"),
      r = i("YWOa"),
      l = i("w0gB"),
      d = i("OFP1"),
      c = i("eLmE"),
      u = i("Yq5H"),
      p = i("an0a"),
      g = i("B81s"),
      h = i("j44z"),
      f = i("OWtl"),
      m = i("qixt")
    i("G5p6")
    var y = i("v2mk"),
      b = i("ER5p"),
      w = i("l2g8"),
      v = i("SGof"),
      M = i("tzYO")
    let k = (0, n.YK)({
        description: {
          id: "settings.agent.speed.description",
          defaultMessage: "Choose how quickly ChatGPT runs across chats, subagents, and compaction",
        },
        label: { id: "settings.agent.speed.label", defaultMessage: "Speed" },
      }),
      _ = { section: "general-settings", id: "general-speed", title: k.label, description: k.description },
      S = (0, s.un)(f.u, ({ get: e }) => {
        let { hostId: t, cwd: i } = e(p.XH, null),
          s = C(e, t),
          n = e(o.Dc),
          l = C(e, n)
        if (null == s || null == l) return null
        let d = e(g.b9, { hostId: n, authMethod: l }, { enabled: !1 }).data,
          f = e(g.b9, { hostId: t, authMethod: s }, { enabled: !1 }).data
        if (null == d || null == f) return null
        let y = e(
          h.SV,
          {
            hostId: t,
            authMethod: s,
            additionalAvailableModels: [],
            includeUltraReasoningEffort: !1,
            teamCatalog: null,
          },
          { enabled: !1 },
        ).data
        if (null == y) return null
        let k = (0, u.sm)(t, i, !1),
          S = e(m.e2) && null != e(M.Wo),
          P = S ? null : e(r.J, k, { enabled: !1 }).data,
          A = S ? e(M.Kx, { enabled: !1 }).data?.settings : null
        if (null == P && null == A) return null
        let D = S ? (0, v.D6)(A, y).model : (P?.model ?? null),
          T =
            "chatgpt" === s &&
            (k.hostId !== t || P?.model_provider == null || "openai" === P.model_provider) &&
            null != D &&
            y.models.every(({ model: e }) => e !== D),
          R =
            (S ? null : e(o.mb, k)?.model) ??
            (0, b.Zw)({
              userSavedModelString: T ? null : D,
              userSavedReasoningEffort: null,
              listModelsData: T ? { ...y, defaultModel: y.defaultModel ?? y.models[0] ?? null } : y,
            }).model,
          I = (0, b.bs)(y.models, e(c.qM, t) ? c.qz : R),
          z = (0, a.W6)(f),
          x = (0, a.W6)(d),
          O = (0, w.HN)(I).filter(({ value: e }) => (0, a.uw)(e, z))
        return null != x && O.length > 1
          ? { ..._, options: O.map(({ label: e }) => ("string" == typeof e ? { localizedText: e } : e)) }
          : null
      })
    function C(e, t) {
      let i = "local" === t ? e(d.$S) : e(l.bV, t)
      if (null == i || ("authLoading" in i ? i.authLoading : i.isLoading)) return null
      let { authMethod: s } = i
      return (0, y.E)(s, "chatgpt", "personalAccessToken", "amazonBedrock") ? s : null
    }
    i.d(t, {}, { K: S, w: _ })
  },
  wX1B(e, t, i) {
    var s = i("H5Qk"),
      a = i("GaA7")
    i("G5p6")
    let n = {
      cleanup: {
        section: "storage",
        id: "storage-clean-up-old-chats",
        title: (0, s.zR)({ id: "settings.storage.cleanup.title", defaultMessage: "Clean up old chats" }),
        description: (0, s.zR)({
          id: "settings.storage.cleanup.description",
          defaultMessage: "Review chats and their subagents before permanently deleting them",
        }),
      },
      worktrees: {
        section: "storage",
        id: "storage-manage-worktrees",
        title: (0, s.zR)({ id: "settings.storage.worktreeManagement", defaultMessage: "Manage worktrees" }),
        description: (0, s.zR)({
          id: "settings.storage.worktreeDescription",
          defaultMessage: "Review working copies and choose how many old worktrees to keep",
        }),
      },
      archivedChats: {
        section: "storage",
        id: "storage-archived-chats",
        title: (0, s.zR)({ id: "settings.storage.archiveManagement", defaultMessage: "Archived chats" }),
        description: (0, s.zR)({
          id: "settings.storage.archiveDescription",
          defaultMessage: "Restore or delete individual archived chats",
        }),
      },
    }
    function o(e) {
      return "local" === e ? a.appServices?.deviceStorage : void 0
    }
    i.d(
      t,
      {},
      {
        Xv: o,
        Yf: function (e) {
          return [...(null == o(e) ? [] : [n.cleanup]), n.worktrees, n.archivedChats]
        },
        wY: n,
      },
    )
  },
  tFUl(e, t, i) {
    i.d(t, {
      VM: () => B,
      E9: () => L,
      jI: () => K,
      kz: () => q,
      Z3: () => j,
      bc: () => E,
      WW: () => V,
      J6: () => W,
      BB: () => F,
      z5: () => Z,
    })
    var s = i("AGyq"),
      a = i("fo2r"),
      n = i("meUz"),
      o = i("H5Qk"),
      r = i("ChYf"),
      l = i("sT8g")
    i("Dfxo")
    var d = i("g2p6"),
      c = i("n5iL"),
      u = i("jp9J"),
      p = i("Jue3"),
      g = i("an0a"),
      h = i("XYHU"),
      f = i("svjy"),
      m = i("x7by"),
      y = i("ku2f"),
      b = i("eLjp"),
      w = i("mZzD"),
      v = i("l0pH"),
      M = i("GaA7"),
      k = i("OWtl"),
      _ = i("gXMe"),
      S = i("I2Kw"),
      C = i("RxZZ"),
      P = i("Odya"),
      A = i("OMIV"),
      D = i("jBHQ"),
      T = i("S9GT"),
      R = i("SPnB"),
      I = i("OFP1")
    let z = (0, a.un)(k.u, ({ get: e }) => {
      let t = e(A.JW, "1355972088"),
        i = e(R.kf),
        s = e(R.chatGptAuthenticatedAccountId$),
        a = t && "loaded" === i.status && "workspace" === i.structure && null != s ? e(I.Jk, s).data : void 0
      return !t || a?.permissions == null || a.permissions.includes("chatgpt.workspace.feature.voice.access")
    })
    i("zttH")
    var x = i("IWH4")
    let O = (0, o.YK)({
        instant: { id: "settings.chatGpt.voice.intelligence.instant", defaultMessage: "Instant" },
        medium: { id: "settings.chatGpt.voice.intelligence.medium", defaultMessage: "Medium" },
        high: { id: "settings.chatGpt.voice.intelligence.high", defaultMessage: "High" },
      }),
      G = (0, o.YK)({
        inChatGPT: { id: "settings.voice.dictation.inChatGPT", defaultMessage: "Dictation in ChatGPT" },
        global: { id: "settings.voice.dictation.global", defaultMessage: "Global dictation" },
        otherApps: { id: "settings.voice.dictation.otherApps", defaultMessage: "Dictate in other apps" },
        globalHelp: {
          id: "settings.voice.dictation.globalHelp",
          defaultMessage: "Hold to dictate in any app. Double-tap for hands-free",
        },
        globalTapHelp: {
          id: "settings.voice.dictation.globalTapHelp",
          defaultMessage: "Tap once to start, again to stop",
        },
        liveInChatGPT: {
          id: "settings.voice.dictation.liveInChatGPT",
          defaultMessage: "Always show live transcription in ChatGPT",
        },
        soundsInAllApps: {
          id: "settings.voice.dictation.soundsInAllApps",
          defaultMessage: "Play start and stop sounds in all apps",
        },
        singleTapDescription: {
          id: "settings.voice.dictation.singleTapHint",
          defaultMessage: "Press once to start, and again to finish",
        },
        holdToDictateDescription: {
          id: "settings.voice.dictation.doubleTapHint",
          defaultMessage: "Hold to dictate, or double-tap for hands-free",
        },
        accountDictationDescription: {
          id: "settings.chatGpt.dictation.description",
          defaultMessage: "Use dictation in the chat composer.",
        },
        intelligenceDescription: {
          id: "settings.voice.intelligence.help",
          defaultMessage: "Choose how much reasoning the voice model uses",
        },
        modelDescription: {
          id: "settings.voice.model.help",
          defaultMessage: "Choose which model to use for voice chat",
        },
        model: { id: "settings.chatGpt.voice.model", defaultMessage: "Model" },
        defaultModel: { id: "settings.chatGpt.voice.defaultModel", defaultMessage: "{model} (default)" },
        duplicateModelLabel: { id: "settings.chatGpt.voice.duplicateModelLabel", defaultMessage: "{model} ({slug})" },
        realtimeVoice: { id: "settings.general.realtimeVoice.voice.label", defaultMessage: "Voice" },
        screenContext: { id: "settings.general.realtimeVoiceScreenContext.label", defaultMessage: "Screen context" },
        realtimeHotkey: { id: "settings.general.realtimeVoiceHotkey.label", defaultMessage: "Voice chat hotkey" },
        intelligence: { id: "settings.chatGpt.voice.intelligence", defaultMessage: "Intelligence" },
        languageHelp: {
          id: "settings.voice.language.help",
          defaultMessage: "Choose the language you speak or let ChatGPT detect it",
        },
        language: { id: "settings.chatGpt.voice.language", defaultMessage: "Language" },
        liveTranscriptionHelp: {
          id: "settings.voice.alwaysShowLiveTranscription.help",
          defaultMessage: "Show the transcript from the start of dictation",
        },
        liveTranscription: {
          id: "settings.voice.alwaysShowLiveTranscription.label",
          defaultMessage: "Always show live transcription",
        },
        audioDevice: {
          id: "settings.chatGpt.voice.audioDevices.routeLabel",
          defaultMessage: "{kind, select, audioinput {Microphone} audiooutput {Speaker} other {Current device}}",
        },
        input: { id: "settings.chatGpt.voice.audioDevices.input.label", defaultMessage: "Input" },
        output: { id: "settings.chatGpt.voice.audioDevices.output.label", defaultMessage: "Output" },
        accountVoice: { id: "settings.chatGpt.voice.voice", defaultMessage: "Voice" },
        accountDictation: { id: "settings.chatGpt.dictation", defaultMessage: "Enable Dictation" },
        playbackDucking: {
          id: "settings.voice.dictationPlaybackDucking.label",
          defaultMessage: "Lower other app audio",
        },
        sounds: { id: "settings.voice.dictation.startStopSounds", defaultMessage: "Play start and stop sounds" },
        soundsKeyword: { id: "settings.voice.dictationSounds.label", defaultMessage: "Dictation sounds" },
        localDictionary: { id: "settings.general.dictationDictionary.label", defaultMessage: "Dictation dictionary" },
        voiceDictionary: {
          id: "speechSettings.content.customDictionary.page.title",
          defaultMessage: "Voice dictionary",
        },
        composerShortcut: { id: "settings.voice.dictation.inMessage", defaultMessage: "Dictate in ChatGPT" },
        holdToDictate: { id: "settings.voice.dictation.holdShortcut", defaultMessage: "Dictation shortcut" },
        singleTap: { id: "settings.voice.dictation.tapShortcut", defaultMessage: "Single-tap shortcut" },
      }),
      E = (0, o.zR)({
        id: "settings.voice.dictationPlaybackDucking.description",
        defaultMessage: "Lower the volume of other apps while dictating",
      }),
      U = { ...G.audioDevice, values: { kind: "audioinput" } },
      H = { ...G.audioDevice, values: { kind: "audiooutput" } },
      F = {
        model: { section: "voice", id: "voice-model", title: G.model, description: G.modelDescription },
        realtimeVoice: {
          section: "voice",
          id: "voice-realtime-voice",
          title: G.realtimeVoice,
          description: (0, o.zR)({
            id: "settings.general.realtimeVoice.voice.description",
            defaultMessage: "Choose the voice for new voice chats",
          }),
        },
        screenContext: {
          section: "voice",
          id: "voice-screen-context",
          title: G.screenContext,
          description: (0, o.zR)({
            id: "settings.general.realtimeVoiceScreenContext.description",
            defaultMessage:
              "Let ChatGPT see the app you\u2019re using when you refer to what\u2019s on screen. macOS asks for permission the first time ChatGPT needs access.",
          }),
        },
        realtimeHotkey: {
          section: "voice",
          id: "voice-realtime-hotkey",
          title: G.realtimeHotkey,
          description: (0, o.zR)({
            id: "settings.general.realtimeVoiceHotkey.description",
            defaultMessage: "Start voice chat from anywhere on desktop",
          }),
        },
        intelligence: {
          section: "voice",
          id: "voice-intelligence",
          title: G.intelligence,
          description: G.intelligenceDescription,
          options: Object.values(O),
        },
        language: { section: "voice", id: "voice-language", title: G.language, description: G.languageHelp },
        liveTranscription: {
          section: "voice",
          id: "voice-live-transcription",
          title: G.liveTranscription,
          description: G.liveTranscriptionHelp,
        },
        microphone: {
          section: "voice",
          id: "voice-microphone",
          title: U,
          description: (0, o.zR)({
            id: "settings.general.microphoneInput.description",
            defaultMessage: "Used for voice chat and dictation",
          }),
        },
        input: { section: "voice", id: "voice-audio-input", title: G.input, keywords: [U] },
        output: { section: "voice", id: "voice-audio-output", title: G.output, keywords: [H] },
        accountVoice: {
          section: "voice",
          id: "voice-account-voice",
          title: G.accountVoice,
          description: (0, o.zR)({
            id: "settings.chatGpt.voice.description",
            defaultMessage: "Choose the voice used for voice chat and read aloud",
          }),
        },
        accountDictation: {
          section: "voice",
          id: "voice-account-dictation",
          title: G.accountDictation,
          description: G.accountDictationDescription,
        },
        playbackDucking: {
          section: "voice",
          id: "voice-playback-ducking",
          title: G.playbackDucking,
          description: (0, o.zR)({
            id: "settings.voice.dictationPlaybackDucking.macDescription",
            defaultMessage: "Lower the volume of other apps while dictating, except on Bluetooth audio outputs",
          }),
          keywords: [E],
        },
        sounds: { section: "voice", id: "voice-dictation-sounds", title: G.sounds, keywords: [G.soundsKeyword] },
        localDictionary: {
          section: "voice",
          id: "voice-local-dictionary",
          title: G.localDictionary,
          description: (0, o.zR)({
            id: "settings.general.dictationDictionary.description",
            defaultMessage: "Words or phrases dictation should recognize",
          }),
        },
        voiceDictionary: {
          section: "voice",
          id: "voice-account-dictionary",
          title: G.voiceDictionary,
          description: (0, o.zR)({
            id: "settings.voice.dictionary.description",
            defaultMessage: "Words or phrases dictation should recognize",
          }),
        },
        composerShortcut: { section: "voice", id: "voice-composer-dictation-shortcut", title: G.composerShortcut },
        holdToDictate: { section: "voice", id: S.hg, title: G.holdToDictate, description: G.holdToDictateDescription },
        singleTap: {
          section: "voice",
          id: "voice-dictation-single-tap",
          title: G.singleTap,
          description: G.singleTapDescription,
        },
      },
      q = {
        composerShortcut: { ...F.composerShortcut, title: G.inChatGPT, keywords: [G.composerShortcut] },
        holdToDictate: {
          ...F.holdToDictate,
          title: G.global,
          description: G.globalHelp,
          keywords: [G.otherApps, G.holdToDictate],
        },
        singleTap: { ...F.singleTap, description: G.globalTapHelp, keywords: [G.global] },
        liveTranscription: { ...F.liveTranscription, title: G.liveInChatGPT, description: void 0 },
        sounds: { ...F.sounds, title: G.soundsInAllApps },
      },
      L = (0, a.un)(k.u, ({ get: e }) => {
        let t = e(r.G, { name: "dictation.composer" }).isCapable,
          i = e(r.G, { name: "dictation.global" }).isCapable,
          s = t || e(r.G, { name: "dictation.chatgpt" }).isCapable,
          a = e(p.i)
        return {
          global: i,
          shortcutScope: a,
          showComposerShortcut: s,
          enabled: i || s || null != a,
          liveTranscription: t && !0 === e(u.x, !1),
        }
      }),
      K = (0, a.un)(k.u, ({ get: e }) => e(A.JW, P.H_)),
      j = (0, a.un)(k.u, ({ get: e }) => {
        let t = e(C.yA, n.Szl.dictationDictionary)
        return Array.isArray(t) && t.length > 0 && (0, S.yI)(e(S.id).data)
      }),
      B = (0, a.un)(k.u, ({ get: e }) => {
        let t = (0, s.hF)("composer.toggleDictation"),
          i = e(c.nH)
        return null != t && (0, s.AK)(t) && null != i ? { command: t, keymapState: i } : null
      }),
      W = (0, a.un)(k.u, ({ get: e }) => ({
        ...F.language,
        options: (0, b.Vj)(e(f.g)).map(({ label: e, value: t }) => ({ localizedText: e, value: t })),
      })),
      N = (0, a.i1)(k.u, (e, { get: t }) => {
        let i = t(w.m) && t(v.x)
        if (!i || "macOS" !== t(h.IU)) return { available: i, screenContext: !1, wakeWord: !1 }
        let { hostId: s } = t(g.XH, void 0)
        return { available: i, screenContext: t(l.lN, s) && t(m.g_)?.dynamicTools.appshotsEnabled === !0, wakeWord: !1 }
      }),
      V = (0, a.un)(k.u, ({ get: e }) => e(N, "panel")),
      Y = (0, a.un)(k.u, ({ get: e }) => e(A.JW, "4029789265"))
    function Q(e, t, i, s) {
      return "" === i
        ? e.formatMessage(G.defaultModel, { model: t })
        : s
          ? e.formatMessage(G.duplicateModelLabel, { model: t, slug: i })
          : t
    }
    let $ = (0, a.i1)(k.u, (e, { get: t }) => {
      if (!("search" === e ? t(D.P, "4029789265") : t(Y)) || !t(T.b) || !t(z)) return null
      let i = "search" === e ? t(d.s6, { enabled: !1 }) : t(d.s6)
      if (i.data?.voiceEnabled === !1) return null
      let s = t(x.v)
      if (0 === s.length) return null
      let a = t(f.g),
        n = t(x.s).wingman_model_picker_default_display_name || "Live",
        o = s.map(({ slug: e, display_name: t }) => ({ slug: e, label: t || e }))
      return {
        ...F.model,
        options: [
          { localizedText: Q(a, n, "", !1) },
          ...o.map(({ slug: e, label: t }) => ({
            localizedText: Q(a, t, e, o.filter((e) => e.label === t).length > 1),
          })),
        ],
      }
    })
    ;(0, a.un)(k.u, ({ get: e }) => e($, "panel"))
    let J = (0, a.i1)(k.u, (e, { get: t }) => {
      let { data: i } = "search" === e ? t(d.s6, { enabled: !1 }) : t(d.s6)
      return "wingman" === (0, y.$g)(i?.voiceMode, t(T.b)) && !t("search" === e ? D.P : A.JW, "3012464398")
    })
    ;(0, a.un)(k.u, ({ get: e }) => e(J, "panel"))
    let Z = (0, a.un)(k.u, ({ get: e }) => {
      let t = [],
        i = null != e(_.$)
      i && t.push(F.voiceDictionary)
      let s = e(L),
        a = "os-global" === s.shortcutScope ? q : F
      ;(s.liveTranscription && t.push(a.liveTranscription),
        (s.enabled || e(r.G, { name: "voice.realtime" }).isCapable) && t.push(F.microphone))
      let n = e(N, "search")
      return (
        n.available &&
          (t.push(F.realtimeVoice),
          e(c.H0, { enabled: !1 }).data?.supported !== !1 && t.push(F.realtimeHotkey),
          n.screenContext && t.push(F.screenContext)),
        s.enabled && t.push(e(W)),
        s.showComposerShortcut && null != e(B) && t.push(a.composerShortcut),
        null != s.shortcutScope && t.push(a.holdToDictate, a.singleTap),
        s.enabled && M.appServices?.dictationPlayback != null && t.push(F.playbackDucking),
        s.enabled && e(D.P, P.H_) && t.push(a.sounds),
        !i && s.global && (0, S.yI)(e(S.id, { enabled: !1 }).data) && t.push(F.localDictionary),
        t
      )
    })
  },
  JRQt(e, t, i) {
    let s = (0, i("H5Qk").YK)({
      inherit: { id: "worktreePreference.inherit", defaultMessage: "Use default" },
      ask: { id: "worktreePreference.ask", defaultMessage: "Ask when needed" },
      always: { id: "worktreePreference.always", defaultMessage: "Always allow" },
      never: { id: "worktreePreference.never", defaultMessage: "Never create" },
      dirty: { id: "worktreePreference.dirty", defaultMessage: "Allow when checkout is dirty" },
    })
    i.d(t, {}, { B: s, u: ["ask", "always", "dirty", "never"] })
  },
  Ev8y(e, t, i) {
    var s = i("fo2r"),
      a = i("zKw6"),
      n = i.n(a),
      o = i("meUz"),
      r = i("H5Qk"),
      l = i("koMX"),
      d = i("r8w8"),
      c = i("XsHM"),
      u = i("OWtl"),
      p = i("RxZZ"),
      g = i("fHlE"),
      h = i("tCrR"),
      f = i("bnxy")
    let m = (0, r.YK)({
        saved: {
          id: "worktreePreference.repositoryRulesWithSavedCount",
          defaultMessage: "Repository rules \xb7 {count, plural, one {# saved} other {# saved}}",
        },
        empty: { id: "worktreePreference.repositoryRules", defaultMessage: "Repository rules" },
      }),
      y = (0, s.i1)(u.u, ({ hostId: e, savedOnly: t, readOnly: i }, { get: s }) => {
        let a = (0, p.CN)(s, o.PHv.repositoryPreferences),
          r = [
            ...new Set(
              (0, g.j)(t ? [] : s(h.bh), e)
                .flatMap((e) => ("local" === e.projectKind ? (0, c.l_)(e) : [e.path]))
                .filter((e) => e !== o.m20),
            ),
          ].sort((e, t) => e.localeCompare(t)),
          u = { params: { hostId: e, dirs: r }, source: "worktrees_settings_page" },
          m = i ? s(l.gitOriginsQuery$, u, { enabled: !1 }).data : s(l.gitOriginsQuery$, u).data
        return (function (e, t, i, s) {
          let a = new Map()
          for (let { hostId: t, commonDir: i, root: n, preference: o } of s)
            t === e &&
              a.set((0, f.XH)(i), {
                repository: { hostId: e, commonDir: i, root: n },
                basename: (0, f.Q0)(n),
                preference: o,
                cwd: null,
              })
          for (let s of (0, d.qw)({ origins: i, workspaceRoots: t })) {
            let t = (0, f.XH)(s.commonDir)
            if (a.has(t)) continue
            let i = (0, o.tIC)(s.commonDir) || (0, o.zjD)(s.commonDir) ? n().win32 : n().posix,
              r = ".git" === i.basename(s.commonDir) ? i.dirname(s.commonDir) : s.root
            a.set(t, {
              repository: { hostId: e, commonDir: s.commonDir, root: r },
              basename: (0, f.Q0)(r),
              preference: null,
              cwd: s.workspaceRoots[0] ?? s.root,
            })
          }
          return [...a.values()].sort(
            (e, t) => e.basename.localeCompare(t.basename) || e.repository.root.localeCompare(t.repository.root),
          )
        })(e, r, m?.origins ?? [], a ?? [])
      })
    i.d(
      t,
      {},
      {
        F: function (e) {
          let t = e.filter(({ preference: e }) => null != e).length
          return {
            section: "worktrees",
            id: "worktree-repository-rules",
            title: t > 0 ? { ...m.saved, values: { count: t } } : m.empty,
          }
        },
        J: y,
      },
    )
  },
  KLK7(e, t, i) {
    var s = i("fo2r"),
      a = i("meUz"),
      n = i("H5Qk"),
      o = i("WiNP"),
      r = i("OWtl"),
      l = i("jBHQ"),
      d = i("ZYQR"),
      c = i("JRQt"),
      u = i("Ev8y")
    let p = (0, n.YK)({
        root: { id: "settings.git.worktreeRoot.label", defaultMessage: "Worktree root" },
        refresh: { id: "settings.worktrees.upstreamRefresh.label", defaultMessage: "Fetch before creating worktrees" },
        refreshDescription: {
          id: "settings.worktrees.fetch.help",
          defaultMessage: "Check the remote for newer commits before creating a worktree",
        },
        cleanup: { id: "settings.worktrees.autoCleanup.label", defaultMessage: "Automatically delete old worktrees" },
        retain: { id: "settings.worktrees.keepCount.retainLabel", defaultMessage: "Worktrees to keep" },
        confirm: { id: "settings.worktrees.delete.askBeforeDeleting", defaultMessage: "Ask before deleting worktrees" },
        confirmDescription: {
          id: "settings.worktrees.delete.askBeforeDeleting.help",
          defaultMessage: "Applies to worktrees you delete yourself",
        },
        create: { id: "worktreePreference.creationLabel", defaultMessage: "Create worktrees for edits" },
      }),
      g = {
        root: {
          section: "worktrees",
          id: "worktree-root",
          title: p.root,
          description: (0, n.zR)({
            id: "settings.git.worktreeRoot.defaultLocationHint",
            defaultMessage: "Leave blank to use the default location",
          }),
        },
        refresh: {
          section: "worktrees",
          id: "worktree-upstream-refresh",
          title: p.refresh,
          description: p.refreshDescription,
        },
        cleanup: {
          section: "worktrees",
          id: "worktree-auto-cleanup",
          title: p.cleanup,
          description: (0, n.zR)({
            id: "settings.worktrees.autoCleanup.snapshot",
            defaultMessage: "Saves a recovery snapshot first",
          }),
        },
        retain: {
          section: "worktrees",
          id: "worktree-retention",
          title: p.retain,
          description: (0, n.zR)({
            id: "settings.worktrees.keepCount.totalLimitHint",
            defaultMessage:
              "Worktrees linked to a live chat count toward this limit, but Codex keeps them. Above the limit, Codex removes the oldest worktrees it can safely archive.",
          }),
        },
        confirm: {
          section: "worktrees",
          id: "worktree-confirm-deletion",
          title: p.confirm,
          description: p.confirmDescription,
        },
        create: {
          section: "worktrees",
          id: "worktree-creation-preference",
          title: p.create,
          options: c.u.map((e) => c.B[e]),
          description: (0, n.zR)({
            id: "worktreePreference.creationDefaultHelp",
            defaultMessage: "Codex can create a worktree as needed to keep its edits separate from yours.",
          }),
        },
      },
      h = (0, s.i1)(r.u, (e, { get: t }) => {
        if (null == (0, d.Oi)(t, e, !1)) return []
        let { create: i, ...s } = g,
          n = Object.values(s)
        if (t(o.r2, e)) {
          let s = t(l.P, a.ouF)
          s && n.push(i)
          let o = t(u.J, { hostId: e, savedOnly: !s, readOnly: !0 })
          o.length > 0 && n.push((0, u.F)(o))
        }
        return n
      })
    i.d(t, {}, { M: g, s: h })
  },
  wRsh(e, t, i) {
    var s = i("meUz"),
      a = i("oszP"),
      n = i("RHhA")
    i.d(
      t,
      {},
      {
        N: function (e, t, i) {
          let o = e.filter((e) => e.plugin.name === t || e.plugin.id.split("@")[0] === t),
            r = (0, s.v3D)((0, n.t)())
          return (
            (null == r ? void 0 : o.find((e) => e.marketplaceName === r)) ??
            o.find((e) => (0, s.foP)(e.marketplaceName)) ??
            o.find((e) => "openai-curated" === e.marketplaceName) ??
            o.find((e) => (0, a.W9)(i, e.marketplacePath)) ??
            null
          )
        },
      },
    )
  },
  IgyW(e, t, i) {
    ;(i.r(t), i.d(t, { settingsSearchCatalog$: () => eV }))
    var s = i("XyTt"),
      a = i("HjIY"),
      n = i("IM1j"),
      o = i("vGRm"),
      r = i("dMO9"),
      l = i.n(r),
      d = i("fo2r"),
      c = i("W6hY"),
      u = i("BVNB"),
      p = i("pu3n"),
      g = i("A3or"),
      h = i("uSFS"),
      f = i("p1QF"),
      m = i("RRNp"),
      y = i("hGYH"),
      b = i("ZpGR"),
      w = i("kTQn"),
      v = i("OWtl"),
      M = i("PFww"),
      k = i("Tu0K"),
      _ = i("wWjT"),
      S = i("tzYO"),
      C = i("vcKR"),
      P = i("RrU9"),
      A = i("FjAZ"),
      D = i("QMAr"),
      T = i("LEaj"),
      R = i("Oduv"),
      I = i("I8JH"),
      z = i("Y1BI"),
      x = i("yBt8"),
      O = i("ShXw"),
      G = i("Zuxq"),
      E = i("Rf83"),
      U = i("MU1f"),
      H = i("h5qp"),
      F = i("WOLr"),
      q = i("SKDE"),
      L = i("efYx"),
      K = i("VbfX"),
      j = i("LZjH"),
      B = i("usf5"),
      W = i("WXrt"),
      N = i("Epxj"),
      V = i("ly3T"),
      Y = i("KHWn"),
      Q = i("jBHQ"),
      $ = i("UwgY"),
      J = i("qUZq")
    let Z = (0, d.vU)(v.u, (e) => (0, W.Sr)({ browserFamily: e })),
      X = (0, d.i1)(v.u, ({ hostId: e, externalBrowserUse: t }, { get: i }) => {
        let s = i(V.YL, e)
        if ("supported" !== s && "unsupported" !== s) return []
        let a = i(Q.P, B.v),
          n = (a ? Object.keys(j.Ypn).filter(j.rUV) : ["chrome"]).find((e) => {
            let t = i(Z, e, { enabled: !1 })
            return t.data?.installedExtensionId != null || t.data?.detectionError != null || t.isError
          })
        if (null == n) {
          let { data: t } = i(N.qF, { accountId: null, cacheOnly: !0, hostId: e, roots: [] })
          ;(0, J.BT)(t ?? [], a)?.plugin.installed && (n = "chrome")
        }
        if (null == n) return []
        let o = [$.c.fullCdp]
        ;("supported" === s && o.push($.c.history, $.c.websitePermissions), t && o.push($.c.siteTools))
        let r = (0, Y.XX)(n)
        return o.map((e) => ({ ...e, section: "computer-use", path: r }))
      })
    var ee = i("WRcv"),
      et = i("PmQt"),
      ei = i("iHN9"),
      es = i("O1Cs"),
      ea = i("nEhh"),
      en = i("XADK"),
      eo = i("qlyW"),
      er = i("FetT"),
      el = i("J2FN"),
      ed = i("GocZ"),
      ec = i("ZJfA"),
      eu = i("iV9M"),
      ep = i("mkPp"),
      eg = i("SPnB"),
      eh = i("OFP1"),
      ef = i("YJm0"),
      em = i("RHat"),
      ey = i("GTpx"),
      eb = i("g2p6"),
      ew = i("TjCl"),
      ev = i("e1xH"),
      eM = i("B81s"),
      ek = i("Gg2s"),
      e_ = i("xS4d"),
      eS = i("uodG"),
      eC = i("O666"),
      eP = i("UgZO")
    i("fnPc")
    var eA = i("YMEO"),
      eD = i("MWSJ"),
      eT = i("r8sD")
    i("NE1W")
    var eR = i("CywN"),
      eI = i("uMwG"),
      ez = i("FMyD"),
      ex = i("EYQD")
    ;(i("CWeU"), i("OMIV"))
    let eO = (0, d.un)(v.u, ({ get: e }) => null),
      eG = (0, d.i1)(v.u, ({ locale: e, selectedHostId: t }, { get: i }) => {
        let s = i(eb.Sk),
          a = i(eg.m0),
          n = "allowed" === a.status ? i(eb.s6, { enabled: !1 }) : null,
          o = i(ef.t, s, { enabled: !1 }),
          r = null == s ? null : i(eh.Jk, s, { enabled: !1 }),
          l = i(eg.j0),
          d = n?.data,
          c = (0, em.uP)(a, d?.imageGenHoldoutActive),
          {
            browserCodexAvailable: u,
            codexInstructionsAllowed: p,
            dot: g,
            localInstructionsOnly: h,
            nativeInstructionsAllowed: f,
            unifiedInstructions: m,
          } = i(ez.FO, s)
        u &&
          i(Q.P, eT.zy) &&
          (0, eS.Z)({ remoteControlConnectionsState: i(e_.h9), slingshotEnabled: i(Q.P, "1042620455") })
        let y = null == t ? null : i(ek.u9, t, { enabled: !1 }),
          b = null == t ? null : i(eM.I2, t, { enabled: !1 }),
          w = y?.data,
          v =
            "ready" ===
            (0, ex.q1)({
              featuresFailed: null == w && y?.error != null,
              featuresLoading: y?.isLoading ?? !0,
              config: b?.data,
              featureAvailable: null != w && null != (0, ew.N)(w),
            }),
          M = i(eR.d, t),
          k = i(eO)
        null == k || i(eI.ky, k.requestUserId, { enabled: !1 }).data
        let _ = v ? Object.values(ex.$d) : []
        if (
          (M && _.push(eT.yM),
          p && _.push(h ? ez.eu["local-custom-instructions"] : ez.eu["custom-instructions"]),
          f && !0 === m && _.push(ez.eu["agents-md"]),
          null != g && _.push(ez.Bx),
          null == s || (c && _.push(eT.Ml), !(0, eT.se)("allowed" === a.status, i(Q.P, eT.zy))))
        )
          return _
        let S = i(ey.gM, { enabled: !1 })
        if (S.isError) return _
        let C = i(eC.H$, { layer: eT.dF, parameter: "web_file_library_enabled", disableExposureLog: !0 }),
          P = o?.data,
          A = P?.account,
          D = (0, eT.FK)({
            isFedramp: null == A ? void 0 : !0 === A.is_fedramp_compliant_workspace,
            libraryAllowed: null == d ? void 0 : !1 !== d.fileLibraryEnabledForRegistrationCountry,
            libraryGate: i(Q.P, eT.Ny) || C,
            connectorGate: i(Q.P, eT.hH),
            spaceEnabled: i(ev.pagesEnabled$),
            waitForEligibility: !0,
          }),
          T = d?.m3mEnabled != null,
          R = !o?.isError && P?.features?.includes("sunshine_available") === !0,
          I = null != d && !T && R,
          z = T || I,
          x = i(Q.P, (0, eA.C)()),
          O = (0, eT.$p)({
            canManageMemories: (0, eP.I)() ? R : x,
            hasUnifiedMemorySetting: T,
            hasLegacyMemorySetting: I,
            usesMemorySummary: x && T && d?.m3mOptedOut !== !0,
          }),
          G =
            n?.isError || r?.isError || l?.account_lookup_reason === "accounts_request_failed" || !z
              ? []
              : Object.values(
                  (0, eT.Jj)({
                    hasUnifiedMemorySetting: T,
                    referenceHistoryAvailable: d?.sunshineEnabled === !0 && null != d.moonshineEnabled,
                  }),
                ),
          E = (0, eT.kn)(
            i(Q.P, eT.fH),
            i(Q.P, eT.Mq),
            i(eC.H$, { layer: eT.K1, parameter: "vto_enabled", disableExposureLog: !0 }),
          ),
          { data: U } = i(eD.VA, e, { enabled: !1 }),
          { data: H } = i(eD.XA, e, { enabled: !1 })
        return [
          ..._,
          null,
          ...Object.values(E),
          ...G,
          ...Object.values(O),
          (0, eD.NU)(U),
          ...(H?.map(eD.j$) ?? []),
          eT.D,
          ...Object.values(eT.Hv),
          S.data?.enabled === !1 ? eT.AR : null,
          null,
          eT.Y4,
          eT.fx,
          eT.wp,
          i(Q.P, eT.Z) ? eT.W_ : null,
          ...Object.values(D),
        ].filter((e) => null != e)
      })
    var eE = i("fSCS"),
      eU = i("bXA4"),
      eH = i("SN7i"),
      eF = i("Txlw"),
      eq = i("wX1B"),
      eL = i("tFUl"),
      eK = i("KLK7")
    let ej = (0, d.RD)(v.u, () => ({
        queryKey: ["cme-account-settings-search-module"],
        queryFn: o.pE,
        staleTime: 1 / 0,
        gcTime: 1 / 0,
      })),
      eB = (0, d.RD)(v.u, () => ({
        queryKey: ["billing-settings-search-module"],
        queryFn: s.Mv,
        staleTime: 1 / 0,
        gcTime: 1 / 0,
      })),
      eW = (0, d.RD)(v.u, () => ({
        queryKey: ["parental-controls-settings-search-module"],
        queryFn: a.QK,
        staleTime: 1 / 0,
        gcTime: 1 / 0,
      }))
    ;(0, d.RD)(v.u, () => ({
      queryKey: ["personal-migration-settings-search-module"],
      queryFn: n.z$,
      staleTime: 1 / 0,
      gcTime: 1 / 0,
    }))
    let eN = {
        account: ({ get: e }) => {
          let t = e(ej).data
          return [...e(z.u), ...(null == t ? [] : e(t.cmeAccountSearchEntries$))]
        },
        "data-controls": ({ get: e }) => e(E.zS),
        "native-companion": ({ get: e }) => [],
        "archived-chats": () => [],
        "ads-controls": () => [],
        agent: ({ get: e, selectedHostId: t }) => {
          let i = e(D.uf, t),
            s = e(S.lQ) ? Object.values((0, k.g)(e(S.H3))) : []
          return [...i, ...s]
        },
        age: ({ get: e }) => e(x.Ww),
        agreements: ({ get: e }) => e(O.cR),
        analytics: () => [],
        appearance: ({ get: e }) => e(T.L2),
        accessibility: ({ get: e }) => [...(e(b.P5) ? [c.C] : []), ...(0, y.fq)(e), ...(e(b.kQ) ? [(0, u.m)()] : [])],
        appshots: ({ get: e }) => e(p.Rc),
        billing: ({ get: e }) => {
          let t = e(eB).data
          return null == t ? [] : e(t.billingSearchEntries$)
        },
        "browser-use": ({ get: e, availability: t, selectedHostId: i }) => e(I.gt, { hostId: i, availability: t }),
        "cloud-computer": ({ get: e }) => e(G.yv),
        chronicle: ({ get: e, selectedHostId: t }) => e(L.eW, t),
        "code-review": ({ get: e }) => e(K.cH),
        "codex-cloud": ({ get: e }) => e(es.xz),
        "codex-micro": ({ get: e }) => e(g.V),
        "computer-use": ({ get: e, availability: t, selectedHostId: i }) => [
          ...(t?.computerUse === !0 ? e(et.Re, i) : []),
          ...(t?.isLocalHost === !0 ? e(X, { hostId: i, externalBrowserUse: t.externalBrowserUse }) : []),
          ...(t?.plugins === !0
            ? e(ee.B, { hostId: i, computerUse: t.computerUse, externalBrowserUse: t.externalBrowserUse })
            : []),
        ],
        connections: ({ get: e, availability: t }) => e(w.V4, t?.connectionTabs ?? []),
        debug: ei.eD,
        "consumer-view": () => [],
        extension: ({ get: e }) => e(R.y),
        family: ({ get: e, locale: t }) => [],
        "file-type-handlers": ({ get: e, selectedHostId: t }) => e(ea.h, t),
        gateways: ({ get: e, selectedHostId: t }) => e(C.fU, t),
        "general-settings": ({ get: e }) => {
          let { entry: t, persistentEntry: i } = e(eH.mv, "search"),
            s = e(eF.K)
          return [...e(en.o2), ...l()([t, i, s])]
        },
        "git-settings": ({ get: e }) => e(eo.Ms),
        "hooks-settings": ({ get: e, selectedHostId: t }) => e(er.H5, t),
        import: ({ get: e }) => e(el.nl),
        "keyboard-shortcuts": ({ get: e }) => e(ed.k8),
        "local-environments": ({ get: e }) => (null == e(es.nZ) ? [es.Sd.addProject] : []),
        "mcp-settings": () => [ec.$],
        notifications: ({ get: e }) => [...e(eu.C8), ...e(ep.bg)],
        "parental-controls": ({ get: e }) => {
          let t = e(eW).data
          return null == t ? [] : e(t.parentalControlsSearchEntries$)
        },
        passwords: ({ get: e }) => e(P.mQ),
        personalization: ({ get: e, ...t }) => e(eG, t),
        pets: ({ get: e }) => e(eE.fA),
        "plugins-settings": () => [eU.k1],
        profile: ({ get: e }) => e(A.E),
        rosalind: () => [],
        safety: ({ get: e }) => [...(e(U.p) ? [U.M] : []), ...e(F.nI)],
        "time-management": () => [],
        security: ({ get: e }) => e(H.zo),
        storage: ({ selectedHostId: e }) => (0, eq.Yf)(e),
        "skills-settings": ({ get: e }) => e(eU.AI),
        teams: ({ get: e }) => e(M.BA),
        "trusted-contact": ({ get: e }) => e(q.Kc),
        usage: ({ get: e }) => {
          let t = e(h.lb)
          return [...e(m.b), ...(e(f.RX) ? [f.qF] : []), ...(null == t ? [] : [t])]
        },
        "usage-code-review": () => [],
        voice: ({ get: e }) => e(eL.z5),
        "work-settings": ({ get: e }) => e(_.xU),
        worktrees: ({ get: e, selectedHostId: t }) => {
          let i = e(es.nZ)
          return [...e(eK.s, t), ...(null == i ? [] : [i])]
        },
      },
      eV = (0, d.i1)(v.u, ({ sections: e, locale: t, availability: i, selectedHostId: s }, { get: a }) =>
        e.flatMap((e) => eN[e]({ get: a, locale: t, availability: i, selectedHostId: s })),
      )
  },
  lHFS(e, t, i) {
    var s = i("RqCy"),
      a = i("H5Qk"),
      n = i("SPnB"),
      o = i("GaA7"),
      r = i("OWtl"),
      l = i("r4QU"),
      d = i("OMIV"),
      c = i("jBHQ"),
      u = i("zcG5")
    let p = (0, s.Q8)(r.u, (e, t, { get: i }) =>
      e.derived$(null, () => {
        let e = "search" === t ? c.P : d.JW
        return o.appServices?.sidebarSectionPrediction && i(l.W) && i(n.o8) && i(e, u.KV)
          ? {
              section: "general-settings",
              id: "general-auto-organize-chats",
              title: (0, a.zR)({
                id: "sidebar.autoOrganizeChats.label",
                defaultMessage: "Automatically organize chats",
              }),
              description: (0, a.zR)({
                id: "sidebar.autoOrganizeChats.description",
                defaultMessage: "Move new chats into matching custom sections in the sidebar",
              }),
            }
          : null
      }),
    )
    i.d(t, {}, { G: p })
  },
  PFww(e, t, i) {
    var s = i("fo2r"),
      a = i("SPnB"),
      n = i("OWtl"),
      o = i("qaaZ"),
      r = i("nvO1")
    let l = { section: "teams", id: "create-team", title: o.T.create }
    function d(e, t) {
      return !(0, r.JD)(e) && (t || null == e)
    }
    let c = (0, s.un)(n.u, ({ get: e }) => {
      let t = e(a.PO),
        i = t.authenticatedAccountId
      if (t.authLoading || null == i) return []
      let { data: s, error: n } = e(r.IB, i)
      return d(n, null != s) ? [l] : []
    })
    i.d(t, {}, { BA: c, FE: d, g7: l })
  },
  S9GT(e, t, i) {
    var s = i("fo2r"),
      a = i("OWtl")
    i("OMIV")
    let n = (0, s.un)(a.u, ({ get: e }) => !1)
    i.d(t, {}, { b: n })
  },
  IWH4(e, t, i) {
    var s = i("fo2r"),
      a = i("ASxG"),
      n = i("OWtl"),
      o = i("JYRT")
    let r = a.Ikc({
        rollout_policy: a
          .k5n(["unavailable", "available_opt_in", "available_default"])
          .optional()
          .catch(void 0),
        rollout_version: a
          .aig()
          .optional()
          .catch(void 0),
        incall_voice_model_picker_available: a
          .zMY()
          .optional()
          .catch(void 0),
        wingman_model_picker_default_display_name: a
          .YjP()
          .optional()
          .catch(void 0),
        wingman_model_picker_alternative_options: a
          .YOg(a.Ikc({ display_name: a.YjP().optional(), slug: a.YjP() }))
          .optional()
          .catch(void 0),
        projects_enabled: a
          .zMY()
          .optional()
          .catch(void 0),
      }),
      l = (0, s.un)(n.u, ({ get: e }) => {
        let t = r.safeParse(e(o.X, "2688454279")?.value ?? {})
        return t.success ? t.data : {}
      }),
      d = (0, s.un)(n.u, ({ get: e }) => e(l).wingman_model_picker_alternative_options ?? [])
    i.d(t, {}, { s: l, v: d })
  },
  Jm9C(e, t, i) {
    var s = i("alUj"),
      a = i("Uokk"),
      n = i("XHhS"),
      o = i("AjxG")
    let r = [
      { value: "on-request", title: n.z.onRequest, description: (0, s.jsx)(a.A, { ...o.i.onRequestDescription }) },
      {
        value: "untrusted",
        title: n.z.untrusted,
        description: (0, s.jsx)(a.A, {
          id: "workPreferences.approval.untrusted.description",
          defaultMessage: "Ask before commands unless an explicit rule allows them",
        }),
      },
      { value: "never", title: n.z.never, description: (0, s.jsx)(a.A, { ...o.i.neverDescription }) },
    ].map((e) => ({ ...e, label: (0, s.jsx)(a.A, { ...e.title }) }))
    i.d(t, {}, { V: r })
  },
  Tu0K(e, t, i) {
    let s = (0, i("H5Qk").YK)({
      subagents: { id: "workPreferences.personalCloud.subagents", defaultMessage: "Concurrent subagents" },
      contextWindow: { id: "workPreferences.personalCloud.window", defaultMessage: "Model context window (tokens)" },
      compactLimit: {
        id: "workPreferences.personalCloud.compactLimit",
        defaultMessage: "Auto-compaction limit (tokens)",
      },
    })
    i.d(
      t,
      {},
      {
        g: function (e) {
          let t = { section: "agent", searchParams: { mode: "work" } }
          return {
            contextWindow: { ...t, id: "agent-cloud-context-window", title: s.contextWindow },
            compactLimit: { ...t, id: "agent-cloud-auto-compaction-limit", title: s.compactLimit },
            ...(e && { subagents: { ...t, id: "agent-cloud-concurrent-subagents", title: s.subagents } }),
          }
        },
      },
    )
  },
  wWjT(e, t, i) {
    var s = i("i5ac"),
      a = i.n(s),
      n = i("fo2r"),
      o = i("H5Qk"),
      r = i("kYSX"),
      l = i("LLIt"),
      d = i("lTvi"),
      c = i("sMGP"),
      u = i("moNn"),
      p = i("WtxH"),
      g = i("OWtl"),
      h = i("XHhS"),
      f = i("l2g8"),
      m = i("Jm9C"),
      y = i("tzYO")
    let b = (0, n.i1)(g.u, (e, { get: t }) => {
        let i = t(r.qf, "search" === e ? "none" : "automatic")
        return null == i ? void 0 : !i
      }),
      w = (0, o.YK)({
        model: { id: "workPreferences.model", defaultMessage: "Model" },
        reasoning: { id: "workPreferences.reasoning", defaultMessage: "Default reasoning effort" },
        approval: { id: "workPreferences.localApprovalPolicy", defaultMessage: "Approval policy" },
        approvalDescription: {
          id: "workPreferences.localApprovalPolicyDescription",
          defaultMessage: "Classic cloud chats only support \u201COn request\u201D",
        },
        speed: { id: "workPreferences.speed", defaultMessage: "Speed" },
        sandbox: { id: "workPreferences.sandbox", defaultMessage: "File access" },
        network: { id: "workPreferences.network", defaultMessage: "Network access" },
        search: { id: "workPreferences.search", defaultMessage: "Web search" },
        off: { id: "workPreferences.off", defaultMessage: "Off" },
        on: { id: "workPreferences.on", defaultMessage: "On" },
      }),
      v = [
        { value: "read-only", title: h.z.readOnly },
        { value: "workspace-write", title: h.z.workspaceWrite },
      ],
      M = [
        { value: !1, title: w.off },
        { value: !0, title: w.on },
      ],
      k = [
        { value: "disabled", title: w.off },
        { value: "cached", title: h.z.webSearchCached },
        { value: "live", title: h.z.webSearchLive },
      ],
      _ = {
        model: { section: "work-settings", id: "work-model", title: w.model },
        reasoning: { section: "work-settings", id: "work-reasoning", title: w.reasoning },
        approval: {
          section: "work-settings",
          id: "work-approval-policy",
          title: w.approval,
          description: w.approvalDescription,
          options: m.V.map(({ title: e }) => e),
        },
        speed: { section: "work-settings", id: "work-speed", title: w.speed },
        sandbox: {
          section: "work-settings",
          id: "work-file-access",
          title: w.sandbox,
          options: v.map(({ title: e }) => e),
        },
        network: {
          section: "work-settings",
          id: "work-network-access",
          title: w.network,
          options: M.map(({ title: e }) => e),
        },
        search: {
          section: "work-settings",
          id: "work-web-search",
          title: w.search,
          options: k.map(({ title: e }) => e),
        },
      },
      S = (0, n.un)(g.u, ({ get: e }) => {
        if (null == e(y.Wo)) return []
        let t = e(y.Kx, { enabled: !1 })
        if (t.isError && null == t.data) return []
        let i = e(b, "search"),
          s = (0, u.$)(e(p.C), "default"),
          a = [],
          n = C(i)
        if (null != n) {
          let o = A(e(n, { enabled: !1 }).data, t.data?.settings, !0 === i)
          ;(i &&
            a.push(
              {
                ..._.model,
                options: o.models.flatMap((e) => {
                  let t = P(e)
                  return "string" == typeof t ? [{ localizedText: t }] : []
                }),
              },
              { ..._.reasoning, options: o.thinkingEfforts.map(({ thinking_effort: e }) => s[l.QW[e]]) },
            ),
            a.push(_.approval, { ..._.speed, options: o.speeds.map(({ title: e }) => e) }))
        } else a.push(_.approval)
        return (a.push(_.sandbox, _.network, _.search), a)
      })
    function C(e) {
      return null == e ? null : e ? c.av : d.KL
    }
    function P(e) {
      return void 0 === e.modelTitle ? (e.selectedLabel ?? e.title) : e.modelTitle
    }
    function A(e, t, i) {
      let s = t?.model ?? e?.defaultModelSlug,
        n = i
          ? (0, f.Ej)(s, null == s ? void 0 : e?.serviceTiersByModelSlug?.[s])
          : (0, f.Ej)(void 0, Object.values(e?.serviceTiersByModelSlug ?? {}).flat())
      return {
        models: i
          ? a()(
              [
                ...(e?.options ?? []),
                ...(e?.versionOptions?.flatMap((e) => e.options) ?? []),
                ...(e?.internalOptions ?? []),
              ],
              (e) => e.slug,
            )
          : [],
        thinkingEfforts: i && null != s ? (e?.modelConfigBySlug?.[s]?.thinkingEfforts ?? []) : [],
        speeds: a()(
          n.flatMap((e) => {
            let t = null == e.value ? "standard" : e.iconKind
            return null == t ? [] : [{ value: t, title: f.sN[`${t}Label`] }]
          }),
          ({ value: e }) => e,
        ),
      }
    }
    i.d(t, {}, { GK: k, I: b, Jh: C, TK: A, ZB: P, j0: v, pR: _, xU: S, y4: M })
  },
  W9Ad(e, t, i) {
    i.d(t, { qg: () => m })
    let s = /^(\d{4}-\d{2}-\d{2})?[T ]?(?:(\d{2}):\d{2}(?::\d{2}(?:\.\d+)?)?)?(Z|[-+]\d{2}:\d{2})?$/i
    class a extends Date {
      #e = !1
      #t = !1
      #i = null
      constructor(e) {
        let t = !0,
          i = !0,
          a = "Z"
        if ("string" == typeof e) {
          let n = e.match(s)
          n
            ? (n[1] || ((t = !1), (e = `0000-01-01T${e}`)),
              (i = !!n[2]) && " " === e[10] && (e = e.replace(" ", "T")),
              n[2] && +n[2] > 23 ? (e = "") : ((a = n[3] || null), (e = e.toUpperCase()), !a && i && (e += "Z")))
            : (e = "")
        }
        ;(super(e), isNaN(this.getTime()) || ((this.#e = t), (this.#t = i), (this.#i = a)))
      }
      isDateTime() {
        return this.#e && this.#t
      }
      isLocal() {
        return !this.#e || !this.#t || !this.#i
      }
      isDate() {
        return this.#e && !this.#t
      }
      isTime() {
        return this.#t && !this.#e
      }
      isValid() {
        return this.#e || this.#t
      }
      toISOString() {
        let e = super.toISOString()
        if (this.isDate()) return e.slice(0, 10)
        if (this.isTime()) return e.slice(11, 23)
        if (null === this.#i) return e.slice(0, -1)
        if ("Z" === this.#i) return e
        let t = 60 * this.#i.slice(1, 3) + +this.#i.slice(4, 6)
        return (
          (t = "-" === this.#i[0] ? t : -t),
          new Date(this.getTime() - 6e4 * t).toISOString().slice(0, -1) + this.#i
        )
      }
      static wrapAsOffsetDateTime(e, t = "Z") {
        let i = new a(e)
        return ((i.#i = t), i)
      }
      static wrapAsLocalDateTime(e) {
        let t = new a(e)
        return ((t.#i = null), t)
      }
      static wrapAsLocalDate(e) {
        let t = new a(e)
        return ((t.#t = !1), (t.#i = null), t)
      }
      static wrapAsLocalTime(e) {
        let t = new a(e)
        return ((t.#e = !1), (t.#i = null), t)
      }
    }
    class n extends Error {
      options
      line
      column
      codeblock
      constructor(e, t) {
        var i, s
        let a,
          [n, o] = ((i = t.toml), (s = t.ptr), [(a = i.slice(0, s).split(/\r\n|\n|\r/g)).length, a.pop().length + 1]),
          r = (function (e, t, i) {
            let s = e.split(/\r\n|\n|\r/g),
              a = "",
              n = (0 | Math.log10(t + 1)) + 1
            for (let e = t - 1; e <= t + 1; e++) {
              let o = s[e - 1]
              o &&
                ((a += e.toString().padEnd(n, " ")),
                (a += ":  "),
                (a += o),
                (a += "\n"),
                e === t && ((a += " ".repeat(n + i + 2)), (a += "^\n")))
            }
            return a
          })(t.toml, n, o)
        ;(super(
          `Invalid TOML document: ${e}

${r}`,
          t,
        ),
          (this.options = t),
          (this.line = n),
          (this.column = o),
          (this.codeblock = r))
      }
    }
    function o(e, t = 0) {
      let i = e.indexOf("\n", t)
      return (13 === e.charCodeAt(i - 1) && i--, i)
    }
    function r(e) {
      for (; e.p < e.s.length; e.p++) {
        let t = e.s.charCodeAt(e.p)
        if (10 === t) break
        if (13 === t && 10 === e.s.charCodeAt(e.p + 1)) {
          e.p++
          break
        }
        if ((t < 32 && 9 !== t) || 127 === t)
          throw new n("control characters are not allowed in comments", { toml: e.s, ptr: e.p })
      }
    }
    function l(e, t, i) {
      let s
      for (;;) {
        for (
          ;
          32 === (s = e.s.charCodeAt(e.p)) ||
          9 === s ||
          (!t && (10 === s || (13 === s && 10 === e.s.charCodeAt(e.p + 1))));
        )
          e.p++
        if (i || 35 !== s) break
        r(e)
      }
    }
    let d = /^((0x[0-9a-fA-F](_?[0-9a-fA-F])*)|(([+-]|0[ob])?\d(_?\d)*))$/,
      c = /^[+-]?\d(_?\d)*(\.\d(_?\d)*)?([eE][+-]?\d(_?\d)*)?$/,
      u = /^[+-]?0[0-9_]/
    function p(e) {
      let t = e.p,
        i = e.s.charCodeAt(e.p++),
        s = i,
        a = 39 === i,
        o = i === e.s.charCodeAt(e.p) && i === e.s.charCodeAt(e.p + 1)
      o && (10 === (i = e.s.charCodeAt((e.p += 2))) ? e.p++ : 13 === i && 10 === e.s.charCodeAt(e.p + 1) && (e.p += 2))
      let r = "",
        l = e.p,
        d = 0
      for (; e.p < e.s.length; e.p++)
        if (((i = e.s.charCodeAt(e.p)), o && (10 === i || (13 === i && 10 === e.s.charCodeAt(e.p + 1))))) d = d && 3
        else if ((i < 32 && 9 !== i) || 127 === i)
          throw new n("control characters are not allowed in strings", { toml: e.s, ptr: e.p })
        else if ((!d || 3 === d) && i === s && (!o || (e.s.charCodeAt(e.p + 1) === s && e.s.charCodeAt(e.p + 2) === s)))
          return (
            o && (e.s.charCodeAt(e.p + 3) === s && e.p++, e.s.charCodeAt(e.p + 3) === s && e.p++),
            d || (r += e.s.slice(l, e.p)),
            (e.p += o ? 3 : 1),
            r
          )
        else if (d) {
          if (1 === d)
            if (120 === i || 117 === i || 85 === i) {
              let t = 0,
                s = 120 === i ? 2 : 117 === i ? 4 : 8
              for (let i = 0; i < s; i++, e.p++) {
                let i = e.s.charCodeAt(e.p + 1),
                  s =
                    i >= 48 && i <= 57
                      ? i - 48
                      : i >= 65 && i <= 70
                        ? i - 65 + 10
                        : i >= 97 && i <= 102
                          ? i - 97 + 10
                          : -1
                if (s < 0) throw new n("invalid non-hex character in unicode escape", { toml: e.s, ptr: e.p + 1 })
                t = (t << 4) | s
              }
              if (t < 0 || t > 1114111 || (t >= 55296 && t <= 57343))
                throw new n("invalid unicode escape", { toml: e.s, ptr: e.p })
              ;((r += String.fromCodePoint(t)), (l = e.p + 1), (d = 0))
            } else if (32 === i || 9 === i) d = 2
            else {
              if (98 === i) r += "\b"
              else if (116 === i) r += "	"
              else if (110 === i) r += "\n"
              else if (102 === i) r += "\f"
              else if (114 === i) r += "\r"
              else if (101 === i) r += "\x1b"
              else if (34 === i) r += '"'
              else if (92 === i) r += "\\"
              else throw new n("unrecognized escape sequence", { toml: e.s, ptr: e.p })
              ;((l = e.p + 1), (d = 0))
            }
          else if (32 !== i && 9 !== i) {
            if (2 === d)
              throw new n("invalid escape: only line-ending whitespace may be escaped", { toml: e.s, ptr: l })
            ;((d = +(!a && 92 === i)), (l = e.p))
          }
        } else a || 92 !== i || ((r += e.s.slice(l, (l = e.p))), (d = 1))
      throw new n("unfinished string", { toml: e.s, ptr: t })
    }
    let g = /^[a-zA-Z0-9-_]+[ \t]*$/
    function h(e, t = "=") {
      let i = e.p,
        s = i - 1,
        a = [],
        r = e.s.indexOf(t, i)
      if (r < 0) throw new n("incomplete key-value: cannot find end of key", { toml: e.s, ptr: i })
      do {
        let l = e.s.charCodeAt((e.p = ++s))
        if (32 !== l && 9 !== l)
          if (34 === l || 39 === l) {
            if (l === e.s.charCodeAt(e.p + 1) && l === e.s.charCodeAt(e.p + 2))
              throw new n("multiline strings are not allowed in keys", { toml: e.s, ptr: e.p })
            let d = p(e)
            s = e.s.indexOf(".", e.p)
            let c = e.s.slice(e.p, s < 0 || s > r ? r : s),
              u = o(c)
            if (u > -1) throw new n("newlines are not allowed in keys", { toml: e.s, ptr: u })
            if (c.trimStart()) throw new n("found extra tokens after the string part", { toml: e.s, ptr: e.p })
            if (r < e.p && (r = e.s.indexOf(t, e.p)) < 0)
              throw new n("incomplete key-value: cannot find end of key", { toml: e.s, ptr: i })
            a.push(d)
          } else {
            s = e.s.indexOf(".", e.p)
            let t = e.s.slice(e.p, s < 0 || s > r ? r : s)
            if (!g.test(t))
              throw new n("only letter, numbers, dashes and underscores are allowed in keys", { toml: e.s, ptr: e.p })
            a.push(t.trimEnd())
          }
      } while (s + 1 && s < r)
      return ((e.p = r + 1), l(e, !0, !0), a)
    }
    function f(e, t, i, s) {
      let a,
        n,
        o = t,
        r = i,
        l = !1
      for (let t = 0; t < e.length; t++) {
        if (t) {
          if (((o = l ? o[a] : (o[a] = {})), (r = (n = r[a]).c), 0 === s && (1 === n.t || 2 === n.t))) return null
          if (2 === n.t) {
            let e = o.length - 1
            ;((o = o[e]), (r = r[e].c))
          }
        }
        if ((l = Object.hasOwn(o, (a = e[t]))) && r[a]?.t === 0 && r[a]?.d) return null
        l ||
          ("__proto__" === a &&
            (Object.defineProperty(o, a, { enumerable: !0, configurable: !0, writable: !0 }),
            Object.defineProperty(r, a, { enumerable: !0, configurable: !0, writable: !0 })),
          (r[a] = { t: t < e.length - 1 && 2 === s ? 3 : s, d: !1, i: 0, c: {} }))
      }
      if (
        ((n = r[a]).t !== s && (1 !== s || 3 !== n.t)) ||
        (2 === s &&
          (n.d || ((n.d = !0), (o[a] = [])), o[a].push((o = {})), (n.c[n.i++] = n = { t: 1, d: !1, i: 0, c: {} })),
        n.d)
      )
        return null
      if (((n.d = !0), 1 === s)) o = l ? o[a] : (o[a] = {})
      else if (0 === s && l) return null
      return [a, o, n.c]
    }
    function m(e, { maxDepth: t = 1e3, integersAsBigInt: i } = {}) {
      let s,
        g = { s: e, p: 0, d: t },
        y = {},
        b = {},
        w = y,
        v = b
      for (l(g); g.p < e.length;) {
        if (91 === e.charCodeAt(g.p)) {
          let t = 91 === e.charCodeAt(++g.p)
          s = g.p += +t
          let i = h(g, "]")
          if (t) {
            if (93 !== e.charCodeAt(g.p - 1))
              throw new n("expected end of table declaration", { toml: e, ptr: g.p - 1 })
            g.p++
          }
          let a = f(i, y, b, t ? 2 : 1)
          if (!a) throw new n("trying to redefine an already defined table or value", { toml: e, ptr: s })
          ;((v = a[2]), (w = a[1]))
        } else {
          s = g.p
          let t = f(h(g), w, v, 0)
          if (!t) throw new n("trying to redefine an already defined table or value", { toml: e, ptr: s })
          t[1][t[0]] = (function e(t, i, s) {
            let g = t.p,
              f = t.s.charCodeAt(g)
            if (91 === f || 123 === f) {
              if (!t.d--)
                throw new n("document contains excessively nested structures. aborting.", { toml: t.s, ptr: g })
              let i =
                91 === f
                  ? (function (t, i) {
                      let s,
                        a = []
                      for (t.p++; t.p < t.s.length;) {
                        if ((l(t), 93 === (s = t.s.charCodeAt(t.p)))) return (t.p++, a)
                        if ((a.push(e(t, 93, i)), l(t), 93 === (s = t.s.charCodeAt(t.p++)))) return a
                        if (44 !== s) throw new n("expected comma or end of structure", { toml: t.s, ptr: t.p - 1 })
                      }
                      throw new n("unfinished array encountered", { toml: t.s, ptr: t.p })
                    })(t, s)
                  : (function (t, i) {
                      let s,
                        a = {},
                        o = new Set()
                      for (t.p++; t.p < t.s.length;) {
                        let r
                        if ((l(t), 125 === (s = t.s.charCodeAt(t.p)))) return (t.p++, a)
                        let d = a,
                          c = !1,
                          u = t.p,
                          p = h(t)
                        for (let e = 0; e < p.length; e++) {
                          if (
                            (e && (d = c ? d[r] : (d[r] = {})),
                            (c = Object.hasOwn(d, (r = p[e]))) && ("object" != typeof d[r] || o.has(d[r])))
                          )
                            throw new n("trying to redefine an already defined value", { toml: t.s, ptr: u })
                          c ||
                            "__proto__" !== r ||
                            Object.defineProperty(d, r, { enumerable: !0, configurable: !0, writable: !0 })
                        }
                        if (c) throw new n("trying to redefine an already defined value", { toml: t.s, ptr: t.p })
                        let g = e(t, 125, i)
                        if ((o.add((d[r] = g)), l(t), 125 === (s = t.s.charCodeAt(t.p++)))) return a
                        if (44 !== s) throw new n("expected comma or end of structure", { toml: t.s, ptr: t.p - 1 })
                      }
                      throw new n("unfinished table encountered", { toml: t.s, ptr: t.p })
                    })(t, s)
              return (t.d++, i)
            }
            if (34 === f || 39 === f) return p(t)
            if (116 === f) {
              if (114 !== t.s.charCodeAt(++t.p) || 117 !== t.s.charCodeAt(++t.p) || 101 !== t.s.charCodeAt(++t.p))
                throw new n("invalid value", { toml: t.s, ptr: g })
              return (t.p++, !0)
            }
            if (102 === f) {
              if (
                97 !== t.s.charCodeAt(++t.p) ||
                108 !== t.s.charCodeAt(++t.p) ||
                115 !== t.s.charCodeAt(++t.p) ||
                101 !== t.s.charCodeAt(++t.p)
              )
                throw new n("invalid value", { toml: t.s, ptr: g })
              return (t.p++, !1)
            }
            return (function (e, t, i) {
              var s
              let l,
                p,
                g = e.p,
                h = { toml: e.s, ptr: g }
              !(function (e, t) {
                let i = e.p
                if (!t) {
                  ;((i = o(e.s, i)), (e.p = i < 0 ? e.s.length : i))
                  return
                }
                for (; e.p < e.s.length; e.p++) {
                  let i = e.s.charCodeAt(e.p)
                  if (35 === i) r(e)
                  else if (i === t || 44 === i) return
                }
                throw new n("cannot find end of structure", { toml: e.s, ptr: i })
              })(e, i)
              let f =
                ((s = e.p),
                (p = (l = e.s.slice(g, s)).indexOf("#")) > 0 && (r({ s: l, p: p, d: 0 }), (l = l.slice(0, p))),
                l.trimEnd())
              if (!f) throw new n("incomplete declaration: value expected", h)
              if ("-inf" === f) return -1 / 0
              if ("inf" === f || "+inf" === f) return 1 / 0
              if ("nan" === f || "+nan" === f || "-nan" === f) return 0 / 0
              if ("-0" === f) return t ? 0n : 0
              let m = d.test(f)
              if (m || c.test(f)) {
                if (u.test(f)) throw new n("leading zeroes are not allowed", h)
                let e = +(f = f.replace(/_/g, ""))
                if (isNaN(e)) throw new n("invalid number", h)
                if (m) {
                  if ((m = !Number.isSafeInteger(e)) && !t)
                    throw new n("integer value cannot be represented losslessly", h)
                  ;(m || !0 === t) && (e = BigInt(f))
                }
                return e
              }
              let y = new a(f)
              if (!y.isValid()) throw new n("invalid value", h)
              return y
            })(t, s, i)
          })(g, void 0, i)
        }
        if ((l(g, !0), g.p < e.length && 10 !== (s = e.charCodeAt(g.p)) && 13 !== s))
          throw new n("each key-value declaration must be followed by an end-of-line", { toml: e, ptr: g.p })
        l(g)
      }
      return y
    }
  },
}
//# sourceMappingURL=905476.459162c504.js.map
