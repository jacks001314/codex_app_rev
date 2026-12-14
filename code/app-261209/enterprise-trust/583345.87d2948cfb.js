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
export const __rspack_esm_ids = [583345]
export const __webpack_modules__ = {
  TYje(e, t, n) {
    n.d(t, { KP: () => x, fz: () => D, _A: () => N })
    var r = n("W9Ad"),
      i = n("EhMv"),
      l = n("FqTd")
    let s = ["enabled", "managedAllowedDomainsOnly", "allowLocalBinding", "allowUpstreamProxy"]
    function a(e) {
      return null !== e.allowedDomains || null !== e.deniedDomains || Object.keys(e.domains ?? {}).length > 0
    }
    function o(e) {
      if (e.domains) return new Map(Object.entries(e.domains))
      let t = new Map()
      for (let n of e.allowedDomains ?? []) t.set(n, "allow")
      for (let n of e.deniedDomains ?? []) t.set(n, "deny")
      return t
    }
    function d(e, t) {
      return (0, l.WX)([e], { allowGlobalWildcard: "allow" === t })?.patterns[0]?.canonicalPattern.replace(
        /^\?\*\./u,
        "*.",
      )
    }
    function c(e, t) {
      let n = d(e, t)
      if (!n) throw Error("Invalid network domain")
      if (!n.includes(":")) return n
      try {
        return new URL(`http://[${n}]/`).hostname
      } catch {
        return n
      }
    }
    function u(e, t) {
      let n = (e) => new Set([...o(e)].map(([e, t]) => t + ":" + (d(e, t) ?? e))),
        r = n(e),
        i = n(t)
      return (
        (!!r.size || (null === e.domains) == (null === t.domains)) &&
        (!e.allowedDomains ||
          !t.allowedDomains ||
          (0 === e.allowedDomains.length) == (0 === t.allowedDomains.length)) &&
        p(r, i)
      )
    }
    function m(e, t, n) {
      if (!e || !t) return e === t
      let r = (e) => new Set(e.map((e) => d(e, n) ?? e))
      return p(r(e), r(t))
    }
    function p(e, t) {
      return e.size === t.size && [...e].every((e) => t.has(e))
    }
    function f(e) {
      let t = e.filter(a),
        n = t.findLast((e) => null !== e.allowedDomains),
        r = t.findLast((e) => null !== e.deniedDomains)
      if (!t.some((e) => e.domains))
        return {
          domains: !n && !r && e.some((e) => e.domains) ? {} : null,
          allowedDomains: n?.allowedDomains ?? null,
          deniedDomains: r?.deniedDomains ?? null,
        }
      if (1 === t.length && t[0]) return { domains: t[0].domains, allowedDomains: null, deniedDomains: null }
      let i = n?.allowedDomains?.length === 0 ? t.indexOf(n) : -1,
        l = new Map()
      for (let [e, s] of t.entries()) {
        let t = o({
            domains: s.domains,
            allowedDomains: s === n ? s.allowedDomains : null,
            deniedDomains: s === r ? s.deniedDomains : null,
          }),
          a = new Map()
        for (let [n, r] of t) {
          let t = c(n, r)
          if ("allow" === r && e < i) continue
          let l = a.get(t) ?? new Map()
          ;(l.set(n, r), a.set(t, l))
        }
        for (let [e, t] of a) {
          let n = l.get(e) ?? {
            active: new Map(),
            published: new Map(),
            keyedDenials: new Set(),
            listDenials: new Set(),
          }
          if (s.domains) for (let [e, r] of t) "deny" === r ? n.keyedDenials.add(e) : n.keyedDenials.delete(e)
          else {
            for (let [e, r] of (n.keyedDenials.clear(), t)) "deny" === r && n.listDenials.add(e)
            for (let e of n.listDenials) t.set(e, "deny")
          }
          for (let [e, r] of t) n.published.set(e, r)
          ;([...t.values()].includes("deny")
            ? (n.active = new Map(n.published))
            : e.startsWith("[") && ![...n.active.values()].includes("deny")
              ? (n.active = new Map([...n.active, ...t]))
              : (n.active = t),
            l.set(e, n))
        }
      }
      let s = new Map()
      for (let e of l.values()) {
        for (let [t, n] of e.active) s.set(t, n)
        for (let t of e.keyedDenials) s.set(t, "deny")
      }
      return { domains: Object.fromEntries(s), allowedDomains: null, deniedDomains: null }
    }
    function h(e, t) {
      return {
        allowBrowserAndComputerUse: j(e.allow_browser_and_computer_use, S),
        browserUse: j(e.browser_use, (e) => {
          var n, r
          let l
          return (
            (n = e),
            (r = t),
            (l = y(n)),
            {
              extension: r ? j(l.extension, (e) => ({ requestHeaders: j(y(e).request_headers, i.L) })) : null,
              allowWebmcp: j(l.allow_webmcp, S),
              allowHistoryAccess: j(l.allow_history_access, S),
              disableAutoReview: j(l.disable_auto_review, S),
              allowGlobalPersistentApproval: j(l.allow_global_persistent_approval, S),
              defaultOriginPolicy: j(l.default_origin_policy, v),
              origins: j(l.origins, (e) => w(e, v)),
            }
          )
        }),
        featureRequirements: j(e.features, (e) => w(e, S)),
      }
    }
    function v(e) {
      let t = y(e)
      return {
        access: j(t.access, M),
        downloads: j(t.downloads, M),
        uploads: j(t.uploads, M),
        fullCdpAccess: j(t.full_cdp_access, M),
        autoReview: j(t.auto_review, M),
        persistentApproval: j(t.persistent_approval, S),
        accessApprovalLifetime: j(t.access_approval_lifetime, g),
      }
    }
    function g(e) {
      return ("turn" !== e && "thread" !== e && _(), e)
    }
    function x(e, t) {
      let n = new Map(Object.entries(e))
      for (let [e, r] of Object.entries(t)) {
        let t = n.get(e)
        n.set(e, b(t) && b(r) ? x(t, r) : r)
      }
      return Object.fromEntries(n)
    }
    function b(e) {
      if (null === e || "object" != typeof e) return !1
      let t = Object.getPrototypeOf(e)
      return t === Object.prototype || null === t
    }
    function y(e) {
      return (b(e) || _(), e)
    }
    function j(e, t) {
      return void 0 === e ? null : t(e)
    }
    function w(e, t) {
      return Object.fromEntries(Object.entries(y(e)).map(([e, n]) => [e, t(n)]))
    }
    function S(e) {
      return ("boolean" != typeof e && _(), e)
    }
    function k(e) {
      return ("string" != typeof e && _(), e)
    }
    function A(e) {
      return (Array.isArray(e) || _(), e.map(k))
    }
    function M(e) {
      return ("allow" !== e && "deny" !== e && _(), e)
    }
    function _() {
      throw Error("Cloud requirements bundle is invalid.")
    }
    var C = n("OeLR")
    let N = n("ASxG").IeY(b)
    function D(e) {
      let t = (function (e, t) {
        try {
          let n = y(e).requirements_toml
          if (null == n) return null
          let i = y(n).enterprise_managed
          if (null == i || (Array.isArray(i) || _(), 0 === i.length)) return null
          let l = [],
            d = {}
          for (let e of i.toReversed()) {
            let n = (0, r.qg)(k(y(e).contents), { integersAsBigInt: !0 }),
              i = (function (e) {
                let t = {}
                for (let n of (void 0 !== e.browser_use && (t.browser_use = e.browser_use),
                void 0 !== e.allow_browser_and_computer_use &&
                  (t.allow_browser_and_computer_use = e.allow_browser_and_computer_use),
                ["features", "feature_requirements"])) {
                  if (void 0 === e[n]) continue
                  let r = y(e[n])
                  ;(Object.hasOwn(r, "runtime_agent_instances") &&
                    (delete r.runtime_agent_instances, 0 === Object.keys(r).length)) ||
                    (void 0 !== t.features && _(), (t.features = r))
                }
                return t
              })(n)
            ;(h(i, "extension" === t),
              (d = x(d, i)),
              l.push(
                (function (e, t) {
                  void 0 !== e.network_proxy && void 0 !== e.experimental_network && _()
                  let n = j(j(e.permissions, y)?.network, y)
                  function r(e) {
                    let n = y(e),
                      r = j(n.domains, (e) => w(e, M)),
                      i = j(n.allowed_domains, A),
                      l = j(n.denied_domains, A)
                    return (
                      r && (i || l) && _(),
                      {
                        enabled: j(n.enabled, S),
                        managedAllowedDomainsOnly: j(n.managed_allowed_domains_only, S),
                        allowLocalBinding: t ? j(n.allow_local_binding, S) : null,
                        allowUpstreamProxy: t ? j(n.allow_upstream_proxy, S) : null,
                        domains: r,
                        allowedDomains: i,
                        deniedDomains: l,
                      }
                    )
                  }
                  return (
                    n &&
                      (!Object.keys(n).length ||
                        ["description", "extends", "workspace_roots", "filesystem", "network"].some((e) =>
                          Object.hasOwn(n, e),
                        )) &&
                      _(),
                    { legacy: j(e.network_proxy ?? e.experimental_network, r), nested: n && r(n) }
                  )
                })(n, "settings" === t),
              ))
          }
          return {
            ...h(d, "extension" === t),
            network: (function (e) {
              let t = [],
                n = [],
                r = !1,
                i = {
                  enabled: null,
                  managedAllowedDomainsOnly: null,
                  allowLocalBinding: null,
                  allowUpstreamProxy: null,
                }
              for (let { legacy: l, nested: o } of e) {
                let e = l ?? o
                if (e) {
                  if (l && o) {
                    if (!u(l, o)) throw Error("Conflicting network requirements")
                    r ||=
                      !m(l.allowedDomains, o.allowedDomains, "allow") || !m(l.deniedDomains, o.deniedDomains, "deny")
                  }
                  for (let t of s) {
                    if (l && o && l[t] !== o[t]) throw Error("Conflicting network settings")
                    i[t] = e[t] ?? i[t]
                  }
                  ;(t.push(a(e) ? e : (o ?? e)), n.push(o ?? e))
                }
              }
              if (!t.length) return null
              let l = f(t)
              if (t.length > 1 && e.some((e) => e.legacy) && e.some((e) => e.nested)) {
                for (let [e, t] of o(l)) c(e, t)
                if (t.filter(a).length > 1 && e.some((e) => e.legacy && e.nested) && (r || !u(l, f(n))))
                  throw Error("Conflicting inherited network rules")
              }
              return { ...i, ...l }
            })(l),
          }
        } catch {
          return _()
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
              ...C.Ar,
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
  dCDC(e, t, n) {
    var r = n("kjzf"),
      i = n("fo2r"),
      l = n("OWtl"),
      s = n("Iufc")
    let a = (0, i.vU)(l.u, (e) => ({
      queryKey: ["diff-context-parser", e],
      queryFn: null == e ? r.hT : () => (0, s.il)(e),
      staleTime: 1 / 0,
    }))
    n.d(
      t,
      {},
      {
        F: a,
        p: function (e, t) {
          let n = (0, i.vP)(l.u, "idle"),
            r = 0
          function s(t) {
            e.get(n) !== t && e.set(n, t)
          }
          return {
            file: t,
            status$: n,
            track: function (e) {
              if (null != e)
                return async (t) => {
                  let n = ++r,
                    i = (e) => {
                      n === r && s(e)
                    }
                  s("idle")
                  let l = setTimeout(() => i("loading"), 500)
                  try {
                    let n = await e(t)
                    return (i("idle"), n)
                  } catch (e) {
                    throw (i("error"), e)
                  } finally {
                    clearTimeout(l)
                  }
                }
            },
          }
        },
      },
    )
  },
  zQp6(e, t, n) {
    var r = n("alUj"),
      i = n("niyd"),
      l = n("Qm87"),
      s = n("fo2r"),
      a = n("AApV"),
      o = n("F5N3"),
      d = n("TwSq"),
      c = n("Ovip"),
      u = n("NxNN"),
      m = n("uNhY"),
      p = n("tSEg"),
      f = n("dCDC"),
      h = n("f7eq"),
      v = n("O4M4")
    n("XAgL")
    var g = n("Iufc")
    let x = new WeakMap(),
      b = (0, s.i1)(p.GD, (e, { get: t }) => {
        if (!t(u.MN)) return !1
        let n = t(d.jO)?.location
        return n?.domain !== "diff" || n.path !== e || "path" === n.hunkId
      })
    function y(e) {
      return (e.hunkSeparators ?? "line-info") !== "line-info" || e.expandUnchanged || null != e.loadDiffFiles
        ? void 0
        : (0, g.tK)(e.fileDiff)
    }
    function j(e) {
      let t,
        n,
        l,
        a,
        o,
        d = (0, i.c)(20),
        c = (0, s._U)(b, e.reviewPath)
      d[0] !== e ? ((t = y(e)), (d[0] = e), (d[1] = t)) : (t = d[1])
      let u = t
      d[2] !== u || d[3] !== c || d[4] !== e.fileDiff
        ? ((n =
            u ??
            (c && !e.fileDiff.isPartial && "new" !== e.fileDiff.type && "deleted" !== e.fileDiff.type
              ? (0, g.$h)(e.fileDiff)
              : void 0)),
          (d[2] = u),
          (d[3] = c),
          (d[4] = e.fileDiff),
          (d[5] = n))
        : (n = d[5])
      let m = n,
        { data: p } = (0, s._U)(f.F, m)
      d[6] !== u || d[7] !== p || d[8] !== e.fileDiff
        ? ((l = null == u ? e.fileDiff : (0, v.r)(e.fileDiff, p, x)),
          (d[6] = u),
          (d[7] = p),
          (d[8] = e.fileDiff),
          (d[9] = l))
        : (l = d[9])
      let j = l
      d[10] !== j || d[11] !== c || d[12] !== m || d[13] !== p || d[14] !== e.lineAnnotations
        ? ((a = c ? (0, h.R)(j, p, m, e.lineAnnotations) : j),
          (d[10] = j),
          (d[11] = c),
          (d[12] = m),
          (d[13] = p),
          (d[14] = e.lineAnnotations),
          (d[15] = a))
        : (a = d[15])
      let w = a,
        S = j !== e.fileDiff ? 3 : void 0
      return (
        d[16] !== w || d[17] !== e || d[18] !== S
          ? ((o = (0, r.jsx)(k, { ...e, fileDiff: w, collapsedContextThreshold: S })),
            (d[16] = w),
            (d[17] = e),
            (d[18] = S),
            (d[19] = o))
          : (o = d[19]),
        o
      )
    }
    function w(e) {
      let t,
        n,
        l = (0, i.c)(5)
      l[0] !== e ? ((t = y(e)), (l[0] = e), (l[1] = t)) : (t = l[1])
      let s = t
      return (
        l[2] !== s || l[3] !== e
          ? ((n = null == s ? (0, r.jsx)(k, { ...e }) : (0, r.jsx)(S, { ...e, language: s })),
            (l[2] = s),
            (l[3] = e),
            (l[4] = n))
          : (n = l[4]),
        n
      )
    }
    function S(e) {
      let t,
        n,
        l,
        a,
        o = (0, i.c)(10)
      o[0] !== e ? (({ language: t, ...n } = e), (o[0] = e), (o[1] = t), (o[2] = n)) : ((t = o[1]), (n = o[2]))
      let { data: d } = (0, s._U)(f.F, t)
      o[3] !== d || o[4] !== n.fileDiff
        ? ((l = (0, v.r)(n.fileDiff, d)), (o[3] = d), (o[4] = n.fileDiff), (o[5] = l))
        : (l = o[5])
      let c = l,
        u = c !== n.fileDiff ? 3 : void 0
      return (
        o[6] !== c || o[7] !== n || o[8] !== u
          ? ((a = (0, r.jsx)(k, { ...n, fileDiff: c, collapsedContextThreshold: u })),
            (o[6] = c),
            (o[7] = n),
            (o[8] = u),
            (o[9] = a))
          : (a = o[9]),
        a
      )
    }
    function k(e) {
      let t,
        n,
        s,
        d,
        u,
        p,
        f,
        h,
        v,
        g,
        x,
        b,
        y,
        j,
        w,
        S,
        k,
        A,
        M,
        _,
        C,
        N,
        D,
        P,
        E,
        I,
        L = (0, i.c)(53)
      if (L[0] !== e) {
        let {
          alignCommentGutter: r,
          className: i,
          fileDiff: l,
          diffIndicators: a,
          hunkSeparators: o,
          reviewPath: c,
          lineAnnotations: m,
          lineDiffType: _,
          metrics: C,
          onGutterUtilityClick: N,
          onPostRender: D,
          onPostRenderInstance: P,
          renderAnnotation: E,
          selectedLines: I,
          overflow: O,
          theme: U,
          themeType: T,
          useReviewLineInfoSeparators: R,
          collapsedContextThreshold: z,
          ...H
        } = e
        ;((y = r),
          (t = i),
          (s = l),
          (j = a),
          (w = o),
          (d = m),
          (u = _),
          (p = C),
          (f = N),
          (h = D),
          (v = P),
          (g = E),
          (b = I),
          (S = O),
          (M = U),
          (k = T),
          (A = R),
          (n = z),
          (x = H),
          (L[0] = e),
          (L[1] = t),
          (L[2] = n),
          (L[3] = s),
          (L[4] = d),
          (L[5] = u),
          (L[6] = p),
          (L[7] = f),
          (L[8] = h),
          (L[9] = v),
          (L[10] = g),
          (L[11] = x),
          (L[12] = b),
          (L[13] = y),
          (L[14] = j),
          (L[15] = w),
          (L[16] = S),
          (L[17] = k),
          (L[18] = A),
          (L[19] = M))
      } else
        ((t = L[1]),
          (n = L[2]),
          (s = L[3]),
          (d = L[4]),
          (u = L[5]),
          (p = L[6]),
          (f = L[7]),
          (h = L[8]),
          (v = L[9]),
          (g = L[10]),
          (x = L[11]),
          (b = L[12]),
          (y = L[13]),
          (j = L[14]),
          (w = L[15]),
          (S = L[16]),
          (k = L[17]),
          (A = L[18]),
          (M = L[19]))
      let O = void 0 !== y && y,
        U = void 0 === j ? "bars" : j,
        T = void 0 === w ? "line-info" : w,
        R = void 0 === S ? "scroll" : S,
        z = void 0 === k ? "system" : k,
        H = void 0 !== A && A,
        $ = (0, a.useContext)(o.$w)
      ;(L[20] !== $ ? ((_ = null == $ ? void 0 : (e) => (0, o.UO)($, e)), (L[20] = $), (L[21] = _)) : (_ = L[21]),
        L[22] === Symbol.for("react.memo_cache_sentinel") ? ((C = (0, m.S)()), (L[22] = C)) : (C = L[22]))
      let V = null != f
      return (
        L[23] !== h || L[24] !== v
          ? ((N = (e, t, n) => {
              ;(v?.(e, t, n), "unmount" !== n && h?.(e))
            }),
            (L[23] = h),
            (L[24] = v),
            (L[25] = N))
          : (N = L[25]),
        L[26] !== O || L[27] !== H
          ? ((D = (0, c.M)({
              alignCommentGutter: O,
              includeDiffHeader: !0,
              includeSimpleLineSeparators: !0,
              rootSelector: ":is([data-diff], [data-file])",
              surface: "var(--codex-diffs-surface)",
              useReviewLineInfoSeparators: H,
            })),
            (L[26] = O),
            (L[27] = H),
            (L[28] = D))
          : (D = L[28]),
        L[29] !== n ||
        L[30] !== U ||
        L[31] !== T ||
        L[32] !== u ||
        L[33] !== f ||
        L[34] !== R ||
        L[35] !== x ||
        L[36] !== N ||
        L[37] !== D ||
        L[38] !== V ||
        L[39] !== M ||
        L[40] !== z
          ? ((P = {
              overflow: R,
              hunkSeparators: T,
              collapsedContextThreshold: n,
              themeType: z,
              theme: M,
              preferredHighlighter: C,
              disableFileHeader: !0,
              diffIndicators: U,
              enableGutterUtility: V,
              lineDiffType: u,
              onGutterUtilityClick: f,
              onPostRender: N,
              unsafeCSS: D,
              ...x,
            }),
            (L[29] = n),
            (L[30] = U),
            (L[31] = T),
            (L[32] = u),
            (L[33] = f),
            (L[34] = R),
            (L[35] = x),
            (L[36] = N),
            (L[37] = D),
            (L[38] = V),
            (L[39] = M),
            (L[40] = z),
            (L[41] = P))
          : (P = L[41]),
        L[42] !== s || L[43] !== d || L[44] !== p || L[45] !== g || L[46] !== b || L[47] !== P || L[48] !== _
          ? ((E = (0, r.jsx)(l.Q, {
              deferCleanup: _,
              fileDiff: s,
              lineAnnotations: d,
              metrics: p,
              renderAnnotation: g,
              selectedLines: b,
              options: P,
            })),
            (L[42] = s),
            (L[43] = d),
            (L[44] = p),
            (L[45] = g),
            (L[46] = b),
            (L[47] = P),
            (L[48] = _),
            (L[49] = E))
          : (E = L[49]),
        L[50] !== t || L[51] !== E
          ? ((I = (0, r.jsx)("div", { className: t, children: E })), (L[50] = t), (L[51] = E), (L[52] = I))
          : (I = L[52]),
        I
      )
    }
    n.d(
      t,
      {},
      {
        FileDiffPresentation: function (e) {
          let t,
            n = (0, i.c)(2)
          return (
            n[0] !== e
              ? ((t =
                  null == e.reviewPath ? (0, r.jsx)(w, { ...e }) : (0, r.jsx)(j, { ...e, reviewPath: e.reviewPath })),
                (n[0] = e),
                (n[1] = t))
              : (t = n[1]),
            t
          )
        },
      },
    )
  },
  kPrN(e, t, n) {
    var r = n("alUj"),
      i = n("niyd"),
      l = n("XxGr"),
      s = n("meUz"),
      a = n("AApV"),
      o = n("zQp6"),
      d = n("eLzw"),
      c = n("Qx4B"),
      u = n("tgV8"),
      m = n("RxZZ"),
      p = n("kkEw"),
      f = n("dDkj"),
      h = n("a6Zv")
    function v(e) {
      let t,
        n,
        r = (0, i.c)(4),
        { lineDiffType: s } = e,
        o = (0, l.iy)()
      return (
        r[0] !== s || r[1] !== o
          ? ((t = () => {
              if (null == o) return
              let e = o.getDiffRenderOptions()
              e.lineDiffType !== s && o.setRenderOptions({ ...e, lineDiffType: s })
            }),
            (n = [s, o]),
            (r[0] = s),
            (r[1] = o),
            (r[2] = t),
            (r[3] = n))
          : ((t = r[2]), (n = r[3])),
        (0, a.useEffect)(t, n),
        null
      )
    }
    ;(n("wIFP"),
      n.d(
        t,
        {},
        {
          FileDiff: function (e) {
            let t,
              n,
              l,
              a,
              g,
              x,
              b,
              y,
              j,
              w,
              S,
              k,
              A,
              M,
              _,
              C,
              N,
              D = (0, i.c)(45)
            D[0] !== e
              ? (({ alignCommentGutter: a, lineDiffType: t, onPostRenderInstance: n, ...l } = e),
                (D[0] = e),
                (D[1] = t),
                (D[2] = n),
                (D[3] = l),
                (D[4] = a))
              : ((t = D[1]), (n = D[2]), (l = D[3]), (a = D[4]))
            let P = void 0 !== a && a,
              E = (0, f.P)(),
              I = (0, f._)(E),
              L = (0, m.iK)(s.oKj.lightCodeThemeId),
              O = (0, m.iK)(s.oKj.darkCodeThemeId),
              U = (0, m.iK)(s.oKj.diffMarkerStyle)
            ;(0, h.Y)()
            let T = "symbols" === U
            D[5] !== I || D[6] !== O || D[7] !== L
              ? ((g = "light" === I ? (0, p.oW)(L, "light") : (0, p.oW)(O, "dark")),
                (D[5] = I),
                (D[6] = O),
                (D[7] = L),
                (D[8] = g))
              : (g = D[8])
            let R = g
            if (D[9] !== P || D[10] !== R || D[11] !== t || D[12] !== n || D[13] !== l || D[14] !== T) {
              let e
              ;((0, p.aD)(void 0),
                D[25] !== l.fileDiff ? ((e = (0, c._K)(l.fileDiff)), (D[25] = l.fileDiff), (D[26] = e)) : (e = D[26]))
              let i = e
              ;((b = d.U),
                D[27] !== t
                  ? ((y = null == t ? null : (0, r.jsx)(v, { lineDiffType: t })), (D[27] = t), (D[28] = y))
                  : (y = D[28]),
                (x = o.FileDiffPresentation),
                (j = l),
                (w = i),
                (S = P),
                (k = T ? "classic" : "bars"),
                (A = t),
                D[29] !== n
                  ? ((M = (e, t, r) => {
                      ;((0, u.O8)(e, t), n?.(e, t, r))
                    }),
                    (D[29] = n),
                    (D[30] = M))
                  : (M = D[30]),
                (_ = R.name),
                (D[9] = P),
                (D[10] = R),
                (D[11] = t),
                (D[12] = n),
                (D[13] = l),
                (D[14] = T),
                (D[15] = x),
                (D[16] = b),
                (D[17] = y),
                (D[18] = j),
                (D[19] = w),
                (D[20] = S),
                (D[21] = k),
                (D[22] = A),
                (D[23] = M),
                (D[24] = _))
            } else
              ((x = D[15]),
                (b = D[16]),
                (y = D[17]),
                (j = D[18]),
                (w = D[19]),
                (S = D[20]),
                (k = D[21]),
                (A = D[22]),
                (M = D[23]),
                (_ = D[24]))
            return (
              D[31] !== x ||
              D[32] !== I ||
              D[33] !== j ||
              D[34] !== w ||
              D[35] !== S ||
              D[36] !== k ||
              D[37] !== A ||
              D[38] !== M ||
              D[39] !== _
                ? ((C = (0, r.jsx)(x, {
                    ...j,
                    fileDiff: w,
                    alignCommentGutter: S,
                    diffIndicators: k,
                    lineDiffType: A,
                    onPostRenderInstance: M,
                    theme: _,
                    themeType: I,
                  })),
                  (D[31] = x),
                  (D[32] = I),
                  (D[33] = j),
                  (D[34] = w),
                  (D[35] = S),
                  (D[36] = k),
                  (D[37] = A),
                  (D[38] = M),
                  (D[39] = _),
                  (D[40] = C))
                : (C = D[40]),
              D[41] !== b || D[42] !== y || D[43] !== C
                ? ((N = (0, r.jsxs)(b, { children: [y, C] })), (D[41] = b), (D[42] = y), (D[43] = C), (D[44] = N))
                : (N = D[44]),
              N
            )
          },
        },
      ))
  },
  eLzw(e, t, n) {
    var r = n("alUj"),
      i = n("niyd"),
      l = n("XxGr"),
      s = n("AApV")
    let a = (0, n("CSxw").$t)(),
      o = (0, s.lazy)(async () => ({ default: (await n.e(955608).then(() => n("S2lH"))).PierreHighlightProvider }))
    n.d(
      t,
      {},
      {
        U: function (e) {
          let t,
            n = (0, i.c)(3),
            { children: d } = e,
            c = (0, l.iy)()
          return a
            ? d
            : (n[0] !== d || n[1] !== c
                ? ((t =
                    null == c
                      ? (0, r.jsx)(s.Suspense, { fallback: null, children: (0, r.jsx)(o, { children: d }) })
                      : d),
                  (n[0] = d),
                  (n[1] = c),
                  (n[2] = t))
                : (t = n[2]),
              t)
        },
      },
    )
  },
  Iufc(e, t, n) {
    let r = new Map([
      ["ts", "typescript"],
      ["mts", "typescript"],
      ["cts", "typescript"],
      ["tsx", "tsx"],
      ["js", "javascript"],
      ["jsx", "javascript"],
      ["mjs", "javascript"],
      ["cjs", "javascript"],
      ["py", "python"],
      ["pyi", "python"],
      ["rs", "rust"],
      ["go", "go"],
      ["java", "java"],
    ])
    function i(e) {
      let { name: t } = e
      return r.get(t.slice(t.lastIndexOf(".") + 1).toLowerCase())
    }
    n.d(
      t,
      {},
      {
        $h: i,
        il: async function (e) {
          switch (e) {
            case "javascript":
            case "typescript":
            case "tsx": {
              let { parser: t } = await Promise.all([n.e(652500), n.e(877652)]).then(() => n("a6Ic"))
              return t.configure({ dialect: { typescript: "ts", tsx: "ts jsx", javascript: "jsx" }[e] })
            }
            case "python":
              return (await Promise.all([n.e(652500), n.e(255674)]).then(() => n("sDAw"))).parser
            case "rust":
              return (await Promise.all([n.e(652500), n.e(644049)]).then(() => n("YrxW"))).parser
            case "go":
              return (await Promise.all([n.e(652500), n.e(715154)]).then(() => n("UOgE"))).parser
            case "java":
              return (await Promise.all([n.e(652500), n.e(652809)]).then(() => n("fD4l"))).parser
          }
        },
        tK: function (e) {
          let t = e.hunks.at(-1)
          if (!(
            e.isPartial ||
            null == t ||
            "new" === e.type ||
            "deleted" === e.type ||
            (t.additionLineIndex + t.additionCount === e.additionLines.length &&
              e.hunks.every((e) => 0 === e.collapsedBefore))
          ))
            return i(e)
        },
      },
    )
  },
  O4M4(e, t, n) {
    var r = n("hTLy"),
      i = n.n(r),
      l = n("R9dK"),
      s = n.n(l)
    let a = new Set([
        "Body",
        "Block",
        "ClassBody",
        "EnumBody",
        "ConstructorBody",
        "InterfaceBody",
        "AnnotationTypeBody",
        "ModuleBody",
        "DeclarationList",
        "FieldDeclarationList",
        "OrderedFieldDeclarationList",
        "EnumVariantList",
        "MatchBlock",
        "FieldInitializerList",
        "StructBody",
        "SwitchBlock",
        "SelectBlock",
        "LiteralValue",
      ]),
      o = new Set([
        "ObjectExpression",
        "ArrayExpression",
        "ArrayInitializer",
        "TypeLiteral",
        "DictionaryExpression",
        "SetExpression",
        "TupleExpression",
        "ArrowFunction",
        "ParenthesizedExpression",
        "JSXElement",
      ])
    function d(e) {
      return `${e}:structural-context`
    }
    function c(e, t, n) {
      let r = "additions" === t ? "additionLines" : "deletionLines",
        l = new Set()
      if (e.hunks.every((e) => 0 === e[r])) return l
      let d = e[r],
        c = [0]
      for (let e of d) c.push(c[c.length - 1] + e.length)
      if (c[c.length - 1] > 1e6) return l
      let u = [],
        m = []
      for (let n of e.hunks)
        for (let e of n.hunkContent) {
          if ("change" !== e.type || 0 === e[t]) continue
          let n = "additions" === t ? e.additionLineIndex : e.deletionLineIndex
          ;(u.push(c[n]), m.push(c[n + e[t]]))
        }
      return (
        n.parse(d.join("")).iterate({
          enter({ node: e }) {
            let t = i()(m, e.from + 1)
            if (t === m.length || u[t] >= e.to) return !1
            if (!a.has(e.name) && !o.has(e.name)) return
            let n = "ArrowFunction" === e.name ? e.getChild("Arrow") : e.firstChild,
              r = e.lastChild
            if (null == n || null == r || n.type.isError || r.type.isError) return
            let d = e.from
            if (a.has(e.name)) {
              let t = e.parent
              d = null == t || a.has(t.name) ? e.from : t.from
              for (let t = e.prevSibling; null != t; t = t.prevSibling)
                if ("Body" === t.name || "Block" === t.name) {
                  d = t.nextSibling?.from ?? e.from
                  break
                }
            }
            let p = s()(c, d) - 1,
              f = s()(c, n.to - 1) - 1
            if (p !== s()(c, e.to - 1) - 1) {
              l.add(p)
              for (let e = Math.max(p + 1, f - 8 + 2); e <= f; e += 1) l.add(e)
            }
          },
        }),
        l
      )
    }
    n.d(
      t,
      {},
      {
        A: d,
        r: function (e, t, n) {
          let r
          if (null == t) return e
          let { additionLines: i, deletionLines: l } = e,
            s = n?.get(e.hunks)
          return (
            s?.parser === t && s.additionLines === i && s.deletionLines === l
              ? (r = s.hunks)
              : ((r = (function (e, t) {
                  let n = c(e, "additions", t),
                    r = c(e, "deletions", t)
                  if (0 === n.size && 0 === r.size) return e.hunks
                  let i = [],
                    l = 0,
                    s = 0,
                    a = 0,
                    o = 0
                  for (let t = 0; t <= e.hunks.length; t += 1) {
                    let d = e.hunks[t],
                      c = d?.collapsedBefore ?? e.additionLines.length - l,
                      u = 0
                    for (let t = 0; t < c; t += 1) {
                      if (!n.has(l + t) && !r.has(s + t)) continue
                      let d = t
                      for (; t + 1 < c && (n.has(l + t + 1) || r.has(s + t + 1));) t += 1
                      let m = t - d + 1,
                        p = l + d,
                        f = s + d
                      ;(i.push({
                        collapsedBefore: d - u,
                        additionStart: p + 1,
                        deletionStart: f + 1,
                        additionLineIndex: p,
                        deletionLineIndex: f,
                        additionCount: m,
                        deletionCount: m,
                        additionLines: 0,
                        deletionLines: 0,
                        hunkContent: [{ type: "context", lines: m, additionLineIndex: p, deletionLineIndex: f }],
                        splitLineStart: a + d,
                        unifiedLineStart: o + d,
                        splitLineCount: m,
                        unifiedLineCount: m,
                        noEOFCRAdditions: p + m === e.additionLines.length && !e.additionLines.at(-1)?.endsWith("\n"),
                        noEOFCRDeletions: f + m === e.deletionLines.length && !e.deletionLines.at(-1)?.endsWith("\n"),
                      }),
                        (u = t + 1))
                    }
                    null != d &&
                      (i.push(0 === u ? d : { ...d, collapsedBefore: c - u }),
                      (l = d.additionLineIndex + d.additionCount),
                      (s = d.deletionLineIndex + d.deletionCount),
                      (a = d.splitLineStart + d.splitLineCount),
                      (o = d.unifiedLineStart + d.unifiedLineCount))
                  }
                  return i.length === e.hunks.length ? e.hunks : i
                })(e, t)),
                n?.set(e.hunks, { parser: t, additionLines: i, deletionLines: l, hunks: r })),
            r === e.hunks ? e : { ...e, hunks: r, cacheKey: d(e.cacheKey ?? e.name) }
          )
        },
      },
    )
  },
  tgV8(e, t, n) {
    var r = n("Mv7H"),
      i = n("ObQn")
    let l = new WeakMap()
    function s(e) {
      let t = e?.querySelector(i.mZ)
      return null == t ? void 0 : l.get(t)
    }
    n.d(
      t,
      {},
      {
        KO: function (e, t, n) {
          let r = s(e),
            i = r?.getLinePosition(t, n)
          if (r?.top != null && null != i) return { height: i.height, top: r.top + i.top }
        },
        O8: function (e, t) {
          t instanceof r.V && l.set(e, t)
        },
        RN: function (e, t) {
          let n = l.get(e)
          if (n?.top == null || t <= n.top) return 0
          let r = n.getNumericScrollAnchor(t - n.top),
            i = r?.top ?? n.height
          return n.reconcileHeights() ? ((r ? n.getLinePosition(r.lineNumber, r.side)?.top : n.height) ?? i) - i : 0
        },
        kQ: function (e, t) {
          s(e)?.setSelectedLines(t, { notify: !0 })
        },
        pm: s,
      },
    )
  },
  Laxs(e, t, n) {
    var r = n("alUj"),
      i = n("niyd"),
      l = n("fo2r"),
      s = n("AApV"),
      a = n("VsZQ"),
      o = n("Uokk"),
      d = n("ygO2"),
      c = n("SGsN"),
      u = n("Yewb"),
      m = n("OWtl"),
      p = n("rLsS"),
      f = n("xXs9"),
      h = n("fUey")
    function v() {
      return { status: "unavailable" }
    }
    n.d(
      t,
      {},
      {
        z: function (e) {
          let t,
            n,
            g,
            x,
            b,
            y = (0, i.c)(21),
            { connectorId: j, disabled: w, reconnect: S, compact: k } = e,
            A = void 0 !== k && k,
            M = (0, l.gh)(m.u)
          y[0] !== j ? ((t = (0, h.Pt)(j)), (y[0] = j), (y[1] = t)) : (t = y[1])
          let _ = t,
            C = (0, a.A)(),
            { status: N } = (0, u.XY)(),
            [D, P] = (0, s.useState)(!1),
            E = D || null != N,
            I = A ? "ghostActive" : "accent",
            L = w || E,
            O = A ? "menuRow" : "dialog"
          return (
            y[2] !== j || y[3] !== C || y[4] !== _ || y[5] !== M
              ? ((n = () => {
                  ;(P(!0),
                    (0, p.X_)(M, j, { allowGitLab: !0 })
                      .catch(v)
                      .then((e) => {
                        if ("unavailable" === e.status)
                          return void M.get(c.Id).danger(
                            C.formatMessage(
                              {
                                id: "environmentSetup.repositoryPicker.connectProvider.unavailable",
                                defaultMessage: "{provider} could not be loaded. Try again",
                              },
                              { provider: _ },
                            ),
                            {
                              errorAnalytics: {
                                toastId: "environmentSetup.repositoryPicker.connectGithub.unavailable",
                              },
                            },
                          )
                      })
                      .finally(() => {
                        P(!1)
                      }))
                }),
                (y[2] = j),
                (y[3] = C),
                (y[4] = _),
                (y[5] = M),
                (y[6] = n))
              : (n = y[6]),
            y[7] !== A || y[8] !== j
              ? ((g = A ? (0, r.jsx)(f.R, { connectorId: j, compact: !0 }) : null), (y[7] = A), (y[8] = j), (y[9] = g))
              : (g = y[9]),
            y[10] !== _ || y[11] !== S
              ? ((x = S
                  ? (0, r.jsx)(o.A, {
                      id: "restricted.environmentSetup.repositoryPicker.reconnectAction.provider",
                      defaultMessage: "Reconnect {provider}",
                      values: { provider: _ },
                    })
                  : (0, r.jsx)(o.A, {
                      id: "restricted.environmentSetup.repositoryPicker.connectAction.provider",
                      defaultMessage: "Connect {provider}",
                      values: { provider: _ },
                    })),
                (y[10] = _),
                (y[11] = S),
                (y[12] = x))
              : (x = y[12]),
            y[13] !== E || y[14] !== I || y[15] !== L || y[16] !== O || y[17] !== n || y[18] !== g || y[19] !== x
              ? ((b = (0, r.jsxs)(d.$, {
                  "aria-busy": E,
                  color: I,
                  disabled: L,
                  loading: E,
                  size: O,
                  onClick: n,
                  children: [g, x],
                })),
                (y[13] = E),
                (y[14] = I),
                (y[15] = L),
                (y[16] = O),
                (y[17] = n),
                (y[18] = g),
                (y[19] = x),
                (y[20] = b))
              : (b = y[20]),
            b
          )
        },
      },
    )
  },
  Jd1d(e, t, n) {
    var r = n("alUj"),
      i = n("niyd"),
      l = n("Uokk"),
      s = n("ygO2"),
      a = n("FrrB"),
      o = n("Laxs"),
      d = n("xXs9"),
      c = n("fUey")
    function u() {
      return (0, r.jsx)("br", {})
    }
    n.d(
      t,
      {},
      {
        P: function (e) {
          let t,
            n,
            m,
            p,
            f,
            h = (0, i.c)(23),
            {
              connectorId: v,
              connectionIcon: g,
              connectionMessage: x,
              connectionAction: b,
              disabled: y,
              reconnect: j,
              status: w,
              onRetry: S,
            } = e
          h[0] !== v ? ((t = (0, c.Pt)(v)), (h[0] = v), (h[1] = t)) : (t = h[1])
          let k = t
          if ("error" === w) {
            let e, t, i
            ;(h[2] !== k
              ? ((e = (0, r.jsx)(l.A, {
                  id: "restricted.environmentSetup.repositoryPicker.connectionError.provider",
                  defaultMessage: "{provider} connections couldn\u2019t load",
                  values: { provider: k },
                })),
                (h[2] = k),
                (h[3] = e))
              : (e = h[3]),
              (n = e),
              h[4] === Symbol.for("react.memo_cache_sentinel")
                ? ((t = (0, r.jsx)(l.A, {
                    id: "restricted.environmentSetup.repositoryPicker.retryConnection",
                    defaultMessage: "Try again",
                  })),
                  (h[4] = t))
                : (t = h[4]),
              h[5] !== y || h[6] !== S
                ? ((i = (0, r.jsx)(s.$, { color: "accent", disabled: y, onClick: S, size: "dialog", children: t })),
                  (h[5] = y),
                  (h[6] = S),
                  (h[7] = i))
                : (i = h[7]),
              (m = i))
          } else if ("disabled" === w) {
            let e
            ;(h[8] !== k
              ? ((e = (0, r.jsx)(l.A, {
                  id: "restricted.environmentSetup.repositoryPicker.blockedGuidance.provider",
                  defaultMessage:
                    "{provider} isn\u2019t enabled in this workspace<br></br>Ask a workspace admin to enable the {provider} plugin",
                  values: { provider: k, br: u },
                })),
                (h[8] = k),
                (h[9] = e))
              : (e = h[9]),
              (n = e))
          } else {
            let e
            ;((n = x),
              h[10] !== b || h[11] !== v || h[12] !== y || h[13] !== j
                ? ((e = b ?? (0, r.jsx)(o.z, { connectorId: v, disabled: y, reconnect: j })),
                  (h[10] = b),
                  (h[11] = v),
                  (h[12] = y),
                  (h[13] = j),
                  (h[14] = e))
                : (e = h[14]),
              (m = e))
          }
          return (
            h[15] !== g || h[16] !== v || h[17] !== w
              ? ((p = "connect" === w ? (g ?? (0, r.jsx)(d.R, { connectorId: v })) : void 0),
                (h[15] = g),
                (h[16] = v),
                (h[17] = w),
                (h[18] = p))
              : (p = h[18]),
            h[19] !== m || h[20] !== n || h[21] !== p
              ? ((f = (0, r.jsx)(a.A, {
                  className: "flex-1 select-none",
                  title: null,
                  description: n,
                  actions: m,
                  illustration: p,
                  illustrationSize: "icon",
                })),
                (h[19] = m),
                (h[20] = n),
                (h[21] = p),
                (h[22] = f))
              : (f = h[22]),
            f
          )
        },
      },
    )
  },
  xXs9(e, t, n) {
    n.d(t, { R: () => m })
    var r = n("alUj"),
      i = n("niyd")
    let l = (0, n("xvF4").a)({
      name: "github-logo-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.333252, y: 1.300293, width: 13.333252, height: 13.004395 },
        visualBounds: { x: 1.333252, y: 1.300293, width: 13.333252, height: 13.004395 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 1.333252, y: 1.300293, width: 13.333252, height: 13.004395 },
        center: { x: 7.999878, y: 7.802491 },
        insets: { top: 1.300293, right: 1.333496, bottom: 1.695312, left: 1.333252 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.999878, y: 7.802491 }, foreground: { x: 7.999878, y: 7.802491 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8 1.3c3.6875 0 6.6625 2.9875 6.6625 6.6625 0 1.4-0.4375 2.7625-1.25 3.9-0.8125 1.1375-1.9625 1.9875-3.2875 2.425-0.3375 0.075-0.4625-0.1375-0.4625-0.3125 0-0.225 0.0125-0.9375 0.0125-1.8375 0-0.625-0.2125-1.025-0.45-1.225 1.4875-0.175 3.0375-0.7375 3.0375-3.3 0-0.725-0.25-1.325-0.675-1.7875 0.0625-0.1625 0.3-0.85-0.075-1.7625 0 0-0.55-0.1875-1.825 0.675-0.5375-0.15-1.1-0.225-1.675-0.225-0.5625 0-1.125 0.075-1.6625 0.225-1.275-0.85-1.8375-0.675-1.8375-0.675-0.3625 0.9125-0.125 1.6-0.0625 1.7625-0.425 0.4625-0.6875 1.0625-0.6875 1.7875 0 2.55 1.55 3.125 3.0375 3.3-0.1875 0.1625-0.3625 0.45-0.425 0.8875-0.3875 0.175-1.3375 0.4625-1.9375-0.55-0.125-0.2-0.5-0.6875-1.025-0.6875-0.5625 0.0125-0.225 0.325 0 0.45 0.2875 0.15 0.6125 0.75 0.6875 0.9375 0.1375 0.375 0.5625 1.0875 2.2375 0.7875 0 0.55 0.0125 1.075 0.0125 1.2375 0 0.175-0.125 0.375-0.4625 0.3125-1.325-0.4375-2.475-1.2875-3.3-2.425-0.8125-1.1375-1.25-2.5-1.25-3.9 0-3.675 2.975-6.6625 6.6625-6.6625z" fill="currentColor"/>',
      ],
    })
    var s = n("on57"),
      a = n("HOLv"),
      o = n("qQgp"),
      d = n("KoNM"),
      c = n("fUey")
    let u = { [c.Lw.GitHub]: o.A, [c.Lw.GitLab]: d.A }
    function m(e) {
      let t,
        n,
        o = (0, i.c)(10),
        { connectorId: d, compact: m, className: p } = e,
        f = void 0 !== m && m,
        h = (0, c.Pt)(d)
      if (f && h === c.Lw.GitHub) {
        let e, t
        return (
          o[0] !== p ? ((e = (0, s.A)("shrink-0", p)), (o[0] = p), (o[1] = e)) : (e = o[1]),
          o[2] !== e
            ? ((t = (0, r.jsx)(a.I, { asset: l, alignment: "composite", className: e })), (o[2] = e), (o[3] = t))
            : (t = o[3]),
          t
        )
      }
      let v = u[h]
      return (
        o[4] !== p || o[5] !== f
          ? ((t = f ? (0, s.A)("icon-xs shrink-0", p) : p), (o[4] = p), (o[5] = f), (o[6] = t))
          : (t = o[6]),
        o[7] !== v || o[8] !== t
          ? ((n = (0, r.jsx)(v, { className: t })), (o[7] = v), (o[8] = t), (o[9] = n))
          : (n = o[9]),
        n
      )
    }
  },
  BExl(e, t, n) {
    n.d(t, { CloudEnvironmentRepositoryPicker: () => F })
    var r = n("alUj"),
      i = n("niyd"),
      l = n("on57"),
      s = n("i5ac"),
      a = n.n(s),
      o = n("fo2r"),
      d = n("AApV"),
      c = n("VsZQ"),
      u = n("Uokk"),
      m = n("Rvvc"),
      p = n("ygO2"),
      f = n("NXhR"),
      h = n("mUDD"),
      v = n("Ot7V"),
      g = n("evwP"),
      x = n("FrrB"),
      b = n("okCa"),
      y = n("RNul"),
      j = n("mYWF"),
      w = n("OWtl"),
      S = n("S5Ho"),
      k = n("LH8k"),
      A = n("GEsy"),
      M = n("VPEh"),
      _ = n("Jd1d"),
      C = n("rLsS"),
      N = n("fUey"),
      D = n("HFi9"),
      P = n.n(D),
      E = n("H5Qk"),
      I = n("MrQ5"),
      L = n("bVeK"),
      O = n("X3K1"),
      U = n("xXs9")
    let T = (0, E.zR)({
      id: "environmentSetup.repositoryPicker.connection.manageProviderConnections",
      defaultMessage: "Manage {provider} connections",
    })
    function R(e) {
      let t,
        n,
        s,
        a,
        d,
        f,
        h,
        g,
        x,
        b,
        y,
        j,
        k,
        A,
        M,
        _ = (0, i.c)(57),
        {
          connector: D,
          connectors: E,
          disabled: R,
          headerAlignment: V,
          configureInAccountMenu: F,
          browsing: q,
          connectorsPending: K,
          getConfigureHref: B,
          onChange: W,
        } = e,
        Z = (0, o.gh)(w.u),
        Q = (0, c.A)()
      _[0] !== D ? ((t = D ?? {}), (_[0] = D), (_[1] = t)) : (t = _[1])
      let { id: G, linkId: Y, link: X, accountLabel: J } = t,
        ee = G ?? m.qD,
        et = (0, N.Pt)(ee),
        en = "github" === N.Gq[et].accountHandleSource && null == Y
      _[2] !== D ? ((n = (0, C.jh)(D)), (_[2] = D), (_[3] = n)) : (n = _[3])
      let er = "connected" === n.status
      _[4] !== ee || _[5] !== Y
        ? ((s = { connectorId: ee, linkId: Y }), (_[4] = ee), (_[5] = Y), (_[6] = s))
        : (s = _[6])
      let ei = en && !R && er
      _[7] !== ei ? ((a = { enabled: ei }), (_[7] = ei), (_[8] = a)) : (a = _[8])
      let { data: el, isError: es, isPending: ea } = (0, o._U)(S.cd, s, a)
      _[9] !== el || _[10] !== X?.owner_profile?.nickname || _[11] !== en
        ? ((d = en ? el : X?.owner_profile?.nickname?.trim()),
          (_[9] = el),
          (_[10] = X?.owner_profile?.nickname),
          (_[11] = en),
          (_[12] = d))
        : (d = _[12])
      let eo = d,
        ed = q && (!en || !es) && !!eo,
        ec = K || (q && en && ea)
      _[13] !== q || _[14] !== ee || _[15] !== E || _[16] !== R || _[17] !== B || _[18] !== Q || _[19] !== Z
        ? ((f = Object.entries(P()(E, $))),
          (h = E.length > 1 || q),
          (g = q
            ? f.map((e) => {
                let [t, n] = e,
                  i =
                    n.find((e) => {
                      let { id: t } = e
                      return t === ee
                    }) ?? n[0]
                if (null == i) return null
                let l = B(i.id)
                return (0, r.jsx)(
                  I.ms.Item,
                  {
                    disabled: R,
                    href: l,
                    leftIcon: (0, r.jsx)(U.R, { connectorId: i.id, compact: !0 }),
                    "aria-label": Q.formatMessage(T, { provider: t }),
                    onClick: (e) => {
                      ;((0, v.PQ)({
                        event: e,
                        href: l,
                        initiator: "open_in_browser_bridge",
                        openTarget: "external-browser",
                      }),
                        (0, C.pI)(Z, "none"))
                    },
                    children: f.length > 1 ? t : (0, r.jsx)(u.A, { ...T, values: { provider: t } }),
                  },
                  t,
                )
              })
            : null),
          (_[13] = q),
          (_[14] = ee),
          (_[15] = E),
          (_[16] = R),
          (_[17] = B),
          (_[18] = Q),
          (_[19] = Z),
          (_[20] = f),
          (_[21] = h),
          (_[22] = g))
        : ((f = _[20]), (h = _[21]), (g = _[22]))
      let eu = g,
        em = ed
          ? {
              describedBy: "cloud-environment-repo-account",
              role: "group",
              label: Q.formatMessage(
                {
                  id: "restricted.environmentSetup.repositoryPicker.connection.browsingAs.provider",
                  defaultMessage: "Browsing {provider} as @{handle}",
                },
                { provider: et, handle: eo },
              ),
              content: (0, r.jsx)("span", { className: "truncate", children: eo }),
            }
          : {
              describedBy: void 0,
              role: void 0,
              label: void 0,
              content: ec
                ? (0, r.jsx)(O.X, { as: "span", className: "w-64 max-w-full", size: "sm" })
                : (0, r.jsx)("span", { className: "truncate", children: J ?? et }),
            }
      ;(_[23] !== ee
        ? ((x = (0, r.jsx)(U.R, { connectorId: ee, compact: !0 })), (_[23] = ee), (_[24] = x))
        : (x = _[24]),
        _[25] !== em.content || _[26] !== em.label || _[27] !== em.role
          ? ((b = (0, r.jsx)("span", {
              id: "cloud-environment-repo-account",
              className: "flex h-5 min-w-0 items-center",
              role: em.role,
              "aria-label": em.label,
              children: em.content,
            })),
            (_[25] = em.content),
            (_[26] = em.label),
            (_[27] = em.role),
            (_[28] = b))
          : (b = _[28]),
        _[29] !== h ? ((y = h ? (0, r.jsx)(L.Aq_, {}) : null), (_[29] = h), (_[30] = y)) : (y = _[30]),
        _[31] !== y || _[32] !== x || _[33] !== b
          ? ((j = (0, r.jsxs)(r.Fragment, { children: [x, b, y] })), (_[31] = y), (_[32] = x), (_[33] = b), (_[34] = j))
          : (j = _[34]))
      let ep = j,
        ef = "start" === V ? "justify-start" : "justify-center"
      return (
        _[35] !== ef
          ? ((k = (0, l.A)("flex min-h-7 max-w-full min-w-0 items-center gap-2 text-sm text-secondary", ef)),
            (_[35] = ef),
            (_[36] = k))
          : (k = _[36]),
        _[37] !== em.describedBy ||
        _[38] !== J ||
        _[39] !== q ||
        _[40] !== F ||
        _[41] !== ep ||
        _[42] !== ee ||
        _[43] !== E ||
        _[44] !== R ||
        _[45] !== V ||
        _[46] !== Q ||
        _[47] !== Y ||
        _[48] !== eu ||
        _[49] !== W ||
        _[50] !== et ||
        _[51] !== f ||
        _[52] !== h
          ? ((A = h
              ? (0, r.jsxs)(I.Ab, {
                  align: "end",
                  contentMaxHeight: "list",
                  contentWidth: "menu",
                  disabled: R,
                  triggerButton: (0, r.jsx)(p.$, {
                    className: (0, l.A)("max-w-full", "start" === V && !F && "-ms-2"),
                    allowShrink: !0,
                    "aria-describedby": em.describedBy,
                    "aria-label": Q.formatMessage(
                      {
                        id: "restricted.environmentSetup.repositoryPicker.connection.selectionLabel.provider",
                        defaultMessage: "{provider} connection: {connection}",
                      },
                      { provider: et, connection: J ?? "" },
                    ),
                    color: "ghostSecondary",
                    disabled: R,
                    size: "settingsAction",
                    radius: "full",
                    children: ep,
                  }),
                  children: [
                    (0, r.jsxs)(I.ms.Group, {
                      children: [
                        (0, r.jsx)(I.ms.SectionLabel, {
                          children: (0, r.jsx)(u.A, {
                            id: "environmentSetup.repositoryPicker.connection.selectConnection",
                            defaultMessage: "Select connection",
                          }),
                        }),
                        E.map((e) =>
                          (0, r.jsx)(
                            I.ms.Item,
                            {
                              leftIcon: (0, r.jsx)(U.R, { connectorId: e.id, compact: !0 }),
                              RightIcon: e.id === ee && e.linkId === Y ? L.ALZ : void 0,
                              onSelect: () => W(e),
                              children:
                                e.accountLabel !== e.name
                                  ? (0, r.jsx)("span", {
                                      className: "flex min-w-0 items-center gap-2",
                                      children: (0, r.jsx)(u.A, {
                                        id: "environmentSetup.repositoryPicker.connection.accountAndProvider",
                                        defaultMessage:
                                          "<account>{accountName}</account> <provider>{providerName}</provider>",
                                        values: {
                                          accountName: e.accountLabel,
                                          providerName: e.name,
                                          account: H,
                                          provider: z,
                                        },
                                      }),
                                    })
                                  : e.accountLabel,
                            },
                            `${e.id}:${e.linkId ?? ""}`,
                          ),
                        ),
                      ],
                    }),
                    q
                      ? (0, r.jsx)(I.ms.Group, {
                          children:
                            f.length > 1
                              ? (0, r.jsx)(I.ms.SubmenuItem, {
                                  trigger: (0, r.jsx)(I.ms.Item, {
                                    disabled: R,
                                    children: (0, r.jsx)(u.A, {
                                      id: "environmentSetup.repositoryPicker.connection.manageConnections",
                                      defaultMessage: "Manage connections",
                                    }),
                                  }),
                                  children: eu,
                                })
                              : eu,
                        })
                      : null,
                  ],
                })
              : (0, r.jsx)("div", {
                  className: (0, l.A)(
                    "flex min-w-0 items-center gap-1 text-base text-secondary",
                    "start" === V && "-ms-1",
                  ),
                  children: ep,
                })),
            (_[37] = em.describedBy),
            (_[38] = J),
            (_[39] = q),
            (_[40] = F),
            (_[41] = ep),
            (_[42] = ee),
            (_[43] = E),
            (_[44] = R),
            (_[45] = V),
            (_[46] = Q),
            (_[47] = Y),
            (_[48] = eu),
            (_[49] = W),
            (_[50] = et),
            (_[51] = f),
            (_[52] = h),
            (_[53] = A))
          : (A = _[53]),
        _[54] !== k || _[55] !== A
          ? ((M = (0, r.jsx)("div", { className: k, children: A })), (_[54] = k), (_[55] = A), (_[56] = M))
          : (M = _[56]),
        M
      )
    }
    function z(e) {
      return (0, r.jsx)("span", { className: "truncate text-tertiary", children: e }, "provider")
    }
    function H(e) {
      return (0, r.jsx)("span", { className: "truncate", children: e }, "account")
    }
    function $(e) {
      let { id: t } = e
      return (0, N.Pt)(t)
    }
    function V(e) {
      let t,
        n,
        l,
        s,
        f,
        h,
        g,
        x,
        b,
        y,
        j,
        k,
        A,
        M,
        _,
        N,
        D,
        P,
        E,
        O,
        U,
        T = (0, i.c)(76),
        { connectorId: R, disabled: z, installation: H, linkId: $, onChange: V } = e,
        F = (0, o.gh)(w.u),
        q = (0, c.A)(),
        [K, B] = (0, d.useState)(!1)
      T[0] !== R || T[1] !== $ ? ((t = { connectorId: R, linkId: $ }), (T[0] = R), (T[1] = $), (T[2] = t)) : (t = T[2])
      let W = !z
      T[3] !== W ? ((n = { enabled: W }), (T[3] = W), (T[4] = n)) : (n = T[4])
      let { data: Z, isError: Q, isPending: G, refetch: Y } = (0, o._U)(S.ky, t, n)
      if (
        T[5] !== R ||
        T[6] !== Z?.app_installation_url ||
        T[7] !== Z?.memberships ||
        T[8] !== Z?.other ||
        T[9] !== z ||
        T[10] !== H ||
        T[11] !== q ||
        T[12] !== V ||
        T[13] !== K
      ) {
        let e, t, n, i, o, d, c, v
        ;(T[25] !== Z?.memberships ? ((e = Z?.memberships ?? []), (T[25] = Z?.memberships), (T[26] = e)) : (e = T[26]),
          T[27] !== Z?.other ? ((t = Z?.other ?? []), (T[27] = Z?.other), (T[28] = t)) : (t = T[28]))
        let w = a()([...e, ...t], "id")
        ;((s = Z?.app_installation_url ?? (R === m.qD ? m.rh : null)),
          T[29] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, r.jsx)(u.A, {
                id: "restricted.environmentSetup.repositoryPicker.organization.all",
                defaultMessage: "All",
              })),
              (T[29] = n))
            : (n = T[29]))
        let S = n
        ;((l = I.Ab),
          (x = "end"),
          (b = "list"),
          (y = "menu"),
          (j = z),
          (k = K),
          (A = B),
          T[30] !== H || T[31] !== q
            ? ((i =
                null == H
                  ? q.formatMessage({
                      id: "restricted.environmentSetup.repositoryPicker.organization.allSelectionLabel",
                      defaultMessage: "GitHub account: All repositories",
                    })
                  : q.formatMessage(
                      {
                        id: "restricted.environmentSetup.repositoryPicker.organization.selectedAccountLabel",
                        defaultMessage: "GitHub account: {account}",
                      },
                      { account: H.account_login },
                    )),
              (T[30] = H),
              (T[31] = q),
              (T[32] = i))
            : (i = T[32]))
        let M = H?.account_login ?? S
        ;(T[33] !== M
          ? ((o = (0, r.jsx)("span", { className: "truncate", children: M })), (T[33] = M), (T[34] = o))
          : (o = T[34]),
          T[35] === Symbol.for("react.memo_cache_sentinel") ? ((d = (0, r.jsx)(L.Aq_, {})), (T[35] = d)) : (d = T[35]),
          T[36] !== z || T[37] !== i || T[38] !== o
            ? ((f = (0, r.jsxs)(p.$, {
                className: "max-w-full",
                allowShrink: !0,
                "aria-label": i,
                color: "ghostSecondary",
                disabled: z,
                size: "settingsAction",
                radius: "full",
                children: [o, d],
              })),
              (T[36] = z),
              (T[37] = i),
              (T[38] = o),
              (T[39] = f))
            : (f = T[39]))
        let _ = null == H ? L.ALZ : void 0
        ;(T[40] !== V ? ((c = () => V(null)), (T[40] = V), (T[41] = c)) : (c = T[41]),
          T[42] !== _ || T[43] !== c
            ? ((h = (0, r.jsx)(I.ms.Item, { RightIcon: _, onSelect: c, children: S })),
              (T[42] = _),
              (T[43] = c),
              (T[44] = h))
            : (h = T[44]),
          T[45] !== H?.id || T[46] !== V
            ? ((v = (e) =>
                (0, r.jsx)(
                  I.ms.Item,
                  { RightIcon: e.id === H?.id ? L.ALZ : void 0, onSelect: () => V(e), children: e.account_login },
                  e.id,
                )),
              (T[45] = H?.id),
              (T[46] = V),
              (T[47] = v))
            : (v = T[47]),
          (g = w.map(v)),
          (T[5] = R),
          (T[6] = Z?.app_installation_url),
          (T[7] = Z?.memberships),
          (T[8] = Z?.other),
          (T[9] = z),
          (T[10] = H),
          (T[11] = q),
          (T[12] = V),
          (T[13] = K),
          (T[14] = l),
          (T[15] = s),
          (T[16] = f),
          (T[17] = h),
          (T[18] = g),
          (T[19] = x),
          (T[20] = b),
          (T[21] = y),
          (T[22] = j),
          (T[23] = k),
          (T[24] = A))
      } else
        ((l = T[14]),
          (s = T[15]),
          (f = T[16]),
          (h = T[17]),
          (g = T[18]),
          (x = T[19]),
          (b = T[20]),
          (y = T[21]),
          (j = T[22]),
          (k = T[23]),
          (A = T[24]))
      ;(T[48] !== G
        ? ((M = G
            ? (0, r.jsx)(I.ms.Message, {
                compact: !0,
                children: (0, r.jsx)(u.A, {
                  id: "restricted.environmentSetup.repositoryPicker.organization.loading",
                  defaultMessage: "Loading organizations\u2026",
                }),
              })
            : null),
          (T[48] = G),
          (T[49] = M))
        : (M = T[49]),
        T[50] !== Q || T[51] !== Y
          ? ((_ = Q
              ? (0, r.jsx)(I.ms.Item, {
                  onSelect: () => void Y(),
                  children: (0, r.jsx)(u.A, {
                    id: "restricted.environmentSetup.repositoryPicker.organization.retry",
                    defaultMessage: "Retry loading organizations",
                  }),
                })
              : null),
            (T[50] = Q),
            (T[51] = Y),
            (T[52] = _))
          : (_ = T[52]),
        T[53] === Symbol.for("react.memo_cache_sentinel")
          ? ((N = (0, r.jsx)(I.ms.Separator, {})), (T[53] = N))
          : (N = T[53]),
        T[54] === Symbol.for("react.memo_cache_sentinel") ? ((D = (0, r.jsx)(L.xFs, {})), (T[54] = D)) : (D = T[54]))
      let X = null == s
      return (
        T[55] !== s || T[56] !== F
          ? ((P = (e) => {
              null != s &&
                (B(!1),
                (0, v.PQ)({ event: e, href: s, initiator: "open_in_browser_bridge", openTarget: "external-browser" }),
                (0, C.pI)(F, "none"))
            }),
            (T[55] = s),
            (T[56] = F),
            (T[57] = P))
          : (P = T[57]),
        T[58] === Symbol.for("react.memo_cache_sentinel")
          ? ((E = (0, r.jsx)(u.A, {
              id: "restricted.environmentSetup.repositoryPicker.connection.connectOrganization",
              defaultMessage: "Connect GitHub org",
            })),
            (T[58] = E))
          : (E = T[58]),
        T[59] !== X || T[60] !== P
          ? ((O = (0, r.jsx)(I.ms.Item, { leftIcon: D, disabled: X, onClick: P, children: E })),
            (T[59] = X),
            (T[60] = P),
            (T[61] = O))
          : (O = T[61]),
        T[62] !== l ||
        T[63] !== f ||
        T[64] !== h ||
        T[65] !== g ||
        T[66] !== M ||
        T[67] !== _ ||
        T[68] !== O ||
        T[69] !== x ||
        T[70] !== b ||
        T[71] !== y ||
        T[72] !== j ||
        T[73] !== k ||
        T[74] !== A
          ? ((U = (0, r.jsxs)(l, {
              align: x,
              contentMaxHeight: b,
              contentWidth: y,
              disabled: j,
              open: k,
              onOpenChange: A,
              triggerButton: f,
              children: [h, g, M, _, N, O],
            })),
            (T[62] = l),
            (T[63] = f),
            (T[64] = h),
            (T[65] = g),
            (T[66] = M),
            (T[67] = _),
            (T[68] = O),
            (T[69] = x),
            (T[70] = b),
            (T[71] = y),
            (T[72] = j),
            (T[73] = k),
            (T[74] = A),
            (T[75] = U))
          : (U = T[75]),
        U
      )
    }
    function F(e) {
      let t,
        n,
        s,
        D,
        P,
        E,
        I,
        L,
        O,
        U,
        T,
        z,
        H = (0, i.c)(157),
        {
          disabled: $,
          allowedProviders: F,
          selectedRepositoryIds: W,
          header: Z,
          headerAlignment: Q,
          configureInAccountMenu: G,
          onChange: Y,
          preferredConnectorId: X,
          selectionMode: J,
          maxRepositories: ee,
        } = e,
        et = void 0 === Q ? "center" : Q,
        en = void 0 !== G && G,
        er = void 0 === J ? "multiple" : J,
        ei = (0, o.gh)(w.u),
        el = (0, c.A)(),
        es = null != ee && W.length >= ee,
        [ea, eo] = (0, d.useState)(""),
        ed = (0, d.useRef)(null),
        [ec, eu] = (0, d.useState)(),
        [em, ep] = (0, d.useState)(null),
        [ef, eh] = (0, d.useState)(null)
      H[0] !== ea ? ((t = ea.trim()), (H[0] = ea), (H[1] = t)) : (t = H[1])
      let ev = t,
        eg = (0, A.o)(ev, 200),
        ex = eg !== ev,
        eb = "" !== ev || ex
      H[2] !== F ? ((n = { surface: "picker", allowedProviders: F }), (H[2] = F), (H[3] = n)) : (n = H[3])
      let { data: ey, hasDiscoveryError: ej, isError: ew, isPending: eS, refetch: ek } = (0, o._U)(M.G, n)
      H[4] !== ey || H[5] !== X || H[6] !== em
        ? ((s =
            ey?.find((e) => {
              let { id: t, linkId: n } = e
              return t === em?.connectorId && (null == em.linkId || n === em.linkId)
            }) ??
            ey?.find((e) => e.id === X && "connected" === (0, C.jh)(e).status) ??
            ey?.find(B) ??
            ey?.find(K) ??
            ey?.[0]),
          (H[4] = ey),
          (H[5] = X),
          (H[6] = em),
          (H[7] = s))
        : (s = H[7])
      let eA = s,
        eM = eA?.id ?? m.qD
      H[8] !== eM ? ((D = (0, N.Pt)(eM)), (H[8] = eM), (H[9] = D)) : (D = H[9])
      let e_ = D,
        { missingLinkError: eC, repositoryBrowseMode: eN } = N.Gq[e_],
        eD = "github-installations" === eN,
        eP = eA?.linkId
      H[10] !== eA ? ((P = (0, C.jh)(eA)), (H[10] = eA), (H[11] = P)) : (P = H[11])
      let { status: eE, reconnect: eI } = P
      H[12] !== eM || H[13] !== ey || H[14] !== eP
        ? ((E = ey?.some((e) => e.id === eM && null != e.linkId && e.linkId !== eP)),
          (H[12] = eM),
          (H[13] = ey),
          (H[14] = eP),
          (H[15] = E))
        : (E = H[15])
      let eL = E,
        eO = (ew && !ey?.length) || "error" === eE,
        eU = "connected" === eE
      H[16] !== eM || H[17] !== eP
        ? ((I = { connectorId: eM, linkId: eP, poll: !0 }), (H[16] = eM), (H[17] = eP), (H[18] = I))
        : (I = H[18])
      let eT = eD && !$ && eU
      H[19] !== eT ? ((L = { enabled: eT }), (H[19] = eT), (H[20] = L)) : (L = H[20])
      let { data: eR } = (0, o._U)(S.ky, I, L)
      ;(H[21] !== eM || H[22] !== eR || H[23] !== eP || H[24] !== ef
        ? ((O = ef?.installation ?? null),
          null != ef &&
            (ef.connectorId !== eM || ef.linkId !== eP
              ? (O = null)
              : null != eR &&
                (O =
                  [...eR.memberships, ...eR.other].find((e) => {
                    let { id: t } = e
                    return t === ef.installation.id
                  }) ?? null),
            null == O && eh(null)),
          (H[21] = eM),
          (H[22] = eR),
          (H[23] = eP),
          (H[24] = ef),
          (H[25] = O))
        : (O = H[25]),
        H[26] !== eM || H[27] !== eg || H[28] !== O || H[29] !== eP
          ? ((U = { connectorId: eM, linkId: eP, installation: O, query: eg, poll: !0 }),
            (H[26] = eM),
            (H[27] = eg),
            (H[28] = O),
            (H[29] = eP),
            (H[30] = U))
          : (U = H[30]))
      let ez = !$ && !eO && eU
      H[31] !== ez ? ((T = { enabled: ez }), (H[31] = ez), (H[32] = T)) : (T = H[32])
      let {
        data: eH,
        error: e$,
        fetchNextPage: eV,
        hasNextPage: eF,
        isError: eq,
        isFetching: eK,
        isFetchingNextPage: eB,
        isFetchNextPageError: eW,
        isPending: eZ,
        refetch: eQ,
      } = (0, o._U)(S.go, U, T)
      if (
        H[33] !== F ||
        H[34] !== en ||
        H[35] !== eU ||
        H[36] !== eO ||
        H[37] !== eA ||
        H[38] !== eM ||
        H[39] !== ey ||
        H[40] !== ew ||
        H[41] !== eS ||
        H[42] !== eg ||
        H[43] !== $ ||
        H[44] !== ej ||
        H[45] !== eV ||
        H[46] !== eL ||
        H[47] !== eF ||
        H[48] !== Z ||
        H[49] !== et ||
        H[50] !== O ||
        H[51] !== eR?.app_installation_url ||
        H[52] !== el ||
        H[53] !== ex ||
        H[54] !== eb ||
        H[55] !== eP ||
        H[56] !== eC ||
        H[57] !== eW ||
        H[58] !== eB ||
        H[59] !== Y ||
        H[60] !== e_ ||
        H[61] !== ea ||
        H[62] !== eI ||
        H[63] !== ek ||
        H[64] !== eQ ||
        H[65] !== e$ ||
        H[66] !== eq ||
        H[67] !== eK ||
        H[68] !== eZ ||
        H[69] !== eH ||
        H[70] !== ei ||
        H[71] !== ec ||
        H[72] !== W ||
        H[73] !== es ||
        H[74] !== er ||
        H[75] !== eE ||
        H[76] !== eD
      ) {
        let e,
          t,
          n,
          i,
          s,
          o,
          d,
          c,
          w,
          S,
          A,
          M,
          D,
          P,
          E,
          I,
          L,
          U,
          T = null == eH ? void 0 : a()(eH.pages.flatMap(q), "id"),
          K = T?.length,
          B = eb || eZ ? ec : void 0
        H[78] !== F || H[79] !== eA || H[80] !== ew || H[81] !== eS || H[82] !== $ || H[83] !== ek
          ? ((e =
              null == eA && F && !F.includes(N.Lw.GitHub)
                ? (0, r.jsxs)(g.W, {
                    layout: "settings-row",
                    children: [
                      eS && (0, r.jsx)(y.y, {}),
                      !eS &&
                        ew &&
                        (0, r.jsx)(p.$, {
                          color: "accent",
                          disabled: $,
                          onClick: () => void ek(),
                          size: "dialog",
                          children: (0, r.jsx)(u.A, {
                            id: "restricted.environmentSetup.repositoryPicker.retryConnection",
                            defaultMessage: "Try again",
                          }),
                        }),
                      !eS &&
                        !ew &&
                        (0, r.jsx)(u.A, {
                          id: "environmentSetup.repositoryPicker.noAvailableConnections",
                          defaultMessage: "No repository connections available",
                        }),
                    ],
                  })
                : null),
            (H[78] = F),
            (H[79] = eA),
            (H[80] = ew),
            (H[81] = eS),
            (H[82] = $),
            (H[83] = ek),
            (H[84] = e))
          : (e = H[84])
        let Q = e
        H[85] !== eC || H[86] !== e$
          ? ((t = e$ instanceof Error && (0, k.d)(e$)?.type === eC), (H[85] = eC), (H[86] = e$), (H[87] = t))
          : (t = H[87])
        let G = t,
          X = eI || G,
          J = eU && !G && !eO
        H[88] !== eM
          ? ((n = (0, j.Y2)({ appId: eM, installUrl: null, remotePluginId: null })), (H[88] = eM), (H[89] = n))
          : (n = H[89])
        let ee = n
        H[90] !== ee || H[91] !== ei
          ? ((i = (e) => {
              ;((0, v.PQ)({ event: e, href: ee, initiator: "open_in_browser_bridge", openTarget: "external-browser" }),
                (0, C.pI)(ei, "none"))
            }),
            (H[90] = ee),
            (H[91] = ei),
            (H[92] = i))
          : (i = H[92])
        let em = i
        ;(H[93] !== e_
          ? ((s = (0, r.jsx)(u.A, {
              id: "restricted.environmentSetup.repositoryPicker.openSettings.provider",
              defaultMessage: "Open {provider} settings",
              values: { provider: e_ },
            })),
            (H[93] = e_),
            (H[94] = s))
          : (s = H[94]),
          H[95] !== $ || H[96] !== em || H[97] !== s
            ? ((o = (0, r.jsx)(p.$, { color: "accent", disabled: $, onClick: em, size: "dialog", children: s })),
              (H[95] = $),
              (H[96] = em),
              (H[97] = s),
              (H[98] = o))
            : (o = H[98]))
        let ef = o,
          ev = null,
          eN = eO ? "error" : eE,
          eT = !eS && !J
        H[99] !== eT ||
        H[100] !== eO ||
        H[101] !== eM ||
        H[102] !== ef ||
        H[103] !== $ ||
        H[104] !== eN ||
        H[105] !== eL ||
        H[106] !== eP ||
        H[107] !== X ||
        H[108] !== e_ ||
        H[109] !== ek ||
        H[110] !== eE
          ? ((c =
              eO || "disabled" === eE || eT
                ? (0, r.jsx)(_.P, {
                    connectorId: eM,
                    connectionMessage: X
                      ? (0, r.jsx)(u.A, {
                          id: "restricted.environmentSetup.repositoryPicker.reconnect.provider",
                          defaultMessage: "Reconnect {provider} to load your repositories",
                          values: { provider: e_ },
                        })
                      : (0, r.jsx)(u.A, {
                          id: "restricted.environmentSetup.repositoryPicker.connect.provider",
                          defaultMessage: "Connect {provider} to see your repositories",
                          values: { provider: e_ },
                        }),
                    connectionAction: null != eP && eL && X ? ef : void 0,
                    disabled: $,
                    reconnect: X,
                    status: "connected" === eN ? "connect" : eN,
                    onRetry: () => void ek(),
                  })
                : null),
            (H[99] = eT),
            (H[100] = eO),
            (H[101] = eM),
            (H[102] = ef),
            (H[103] = $),
            (H[104] = eN),
            (H[105] = eL),
            (H[106] = eP),
            (H[107] = X),
            (H[108] = e_),
            (H[109] = ek),
            (H[110] = eE),
            (H[111] = c))
          : (c = H[111])
        let ez = c
        if (!eq || K || eb) {
          if (!eb && null == O && 0 === K) {
            let e
            ;(H[119] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, r.jsx)(u.A, {
                  id: "restricted.environmentSetup.repositoryPicker.noAccess",
                  defaultMessage: "No repositories are available to this connection",
                })),
                (H[119] = e))
              : (e = H[119]),
              (ev = e),
              (d = ef))
          }
        } else {
          let e, t, n, i
          ;(H[112] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, r.jsx)(u.A, {
                id: "restricted.environmentSetup.repositoryPicker.loadError",
                defaultMessage: "Repositories couldn\u2019t load",
              })),
              (H[112] = e))
            : (e = H[112]),
            (ev = e),
            H[113] !== eQ ? ((t = () => void eQ()), (H[113] = eQ), (H[114] = t)) : (t = H[114]),
            H[115] === Symbol.for("react.memo_cache_sentinel")
              ? ((n = (0, r.jsx)(u.A, {
                  id: "restricted.environmentSetup.repositoryPicker.retryRepositories",
                  defaultMessage: "Try again",
                })),
                (H[115] = n))
              : (n = H[115]),
            H[116] !== $ || H[117] !== t
              ? ((i = (0, r.jsx)(p.$, { color: "accent", disabled: $, onClick: t, size: "dialog", children: n })),
                (H[116] = $),
                (H[117] = t),
                (H[118] = i))
              : (i = H[118]),
            (d = i))
        }
        H[120] !== ez || H[121] !== d || H[122] !== ev
          ? ((w =
              ez ??
              (null != ev
                ? (0, r.jsx)(x.A, { className: "flex-1 select-none", title: null, description: ev, actions: d })
                : null)),
            (H[120] = ez),
            (H[121] = d),
            (H[122] = ev),
            (H[123] = w))
          : (w = H[123])
        let eG = w,
          eY = eq && !eW,
          eX = !ex && !eY && (eF || eW)
        H[124] === Symbol.for("react.memo_cache_sentinel")
          ? ((S = (0, r.jsx)(u.A, {
              id: "restricted.environmentSetup.repositoryPicker.repositories.retry",
              defaultMessage: "Retry loading repositories",
            })),
            (H[124] = S))
          : (S = H[124])
        let eJ = S
        if (eB) {
          let e
          ;(H[125] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, r.jsx)(u.A, {
                id: "restricted.environmentSetup.repositoryPicker.repositories.loadingMore",
                defaultMessage: "Loading more\u2026",
              })),
              (H[125] = e))
            : (e = H[125]),
            (A = e))
        } else if (eW) A = eJ
        else {
          let e
          ;(H[126] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, r.jsx)(u.A, {
                id: "restricted.environmentSetup.repositoryPicker.repositories.loadMore",
                defaultMessage: "Load more repositories",
              })),
              (H[126] = e))
            : (e = H[126]),
            (A = e))
        }
        H[127] !== el
          ? ((M = el.formatMessage({
              id: "restricted.environmentSetup.repositoryPicker.search",
              defaultMessage: "Search repositories",
            })),
            (H[127] = el),
            (H[128] = M))
          : (M = H[128])
        let e0 = M
        H[129] !== eM || H[130] !== O || H[131] !== eR?.app_installation_url
          ? ((D = (e) =>
              (e === eM ? (O?.html_url ?? eR?.app_installation_url) : void 0) ??
              (e === m.qD ? m.rh : (0, j.Y2)({ appId: e, installUrl: null, remotePluginId: null }))),
            (H[129] = eM),
            (H[130] = O),
            (H[131] = eR?.app_installation_url),
            (H[132] = D))
          : (D = H[132])
        let e1 = D
        H[133] !== J ||
        H[134] !== en ||
        H[135] !== eA ||
        H[136] !== eM ||
        H[137] !== ey ||
        H[138] !== eS ||
        H[139] !== $ ||
        H[140] !== e1 ||
        H[141] !== et ||
        H[142] !== eP ||
        H[143] !== Q
          ? ((P =
              null == Q
                ? (0, r.jsx)(R, {
                    connector: eA,
                    connectors: ey,
                    disabled: $,
                    headerAlignment: et,
                    configureInAccountMenu: en,
                    browsing: J,
                    connectorsPending: eS,
                    getConfigureHref: e1,
                    onChange: (e) => {
                      ;(ep({ connectorId: e.id, linkId: e.linkId }), (e.id !== eM || e.linkId !== eP) && eh(null))
                    },
                  })
                : null),
            (H[133] = J),
            (H[134] = en),
            (H[135] = eA),
            (H[136] = eM),
            (H[137] = ey),
            (H[138] = eS),
            (H[139] = $),
            (H[140] = e1),
            (H[141] = et),
            (H[142] = eP),
            (H[143] = Q),
            (H[144] = P))
          : (P = H[144])
        let e2 = P,
          e3 = en && "multiple" === er,
          e5 = (0, l.A)("gap-3 px-3 text-base", e3 ? "py-1.5 leading-5" : "py-1")
        H[145] !== B
          ? ((E = null == B ? { row: "settings-row" } : { row: "default", height: "h-full" }),
            (H[145] = B),
            (H[146] = E))
          : (E = H[146])
        let e4 = E,
          e6 = "start" === et ? "gap-3" : "gap-4"
        ;(H[147] !== e6 ? ((I = (0, l.A)("flex min-h-0 flex-col", e6)), (H[147] = e6), (H[148] = I)) : (I = H[148]),
          H[149] !== en || H[150] !== e2 || H[151] !== Z || H[152] !== et
            ? ((L =
                "start" === et
                  ? (0, r.jsx)(h.c7, {
                      className: "shrink-0 select-none",
                      title: Z,
                      subtitle: en ? void 0 : e2,
                      subtitleTone: "secondary",
                    })
                  : (0, r.jsxs)("div", {
                      className: "flex flex-col items-center gap-2 text-center select-none",
                      children: [Z, !en && e2],
                    })),
              (H[149] = en),
              (H[150] = e2),
              (H[151] = Z),
              (H[152] = et),
              (H[153] = L))
            : (L = H[153]),
          H[154] !== en || H[155] !== e2
            ? ((U =
                en && null != e2
                  ? (0, r.jsxs)("div", {
                      className: "flex min-w-0 items-center justify-between gap-4",
                      children: [
                        (0, r.jsx)("span", {
                          className: "shrink-0 text-base font-medium",
                          children: (0, r.jsx)(u.A, {
                            id: "environmentSetup.repositoryPicker.connectedAsLabel",
                            defaultMessage: "Connected as",
                          }),
                        }),
                        e2,
                      ],
                    })
                  : null),
              (H[154] = en),
              (H[155] = e2),
              (H[156] = U))
            : (U = H[156]),
          (z = (0, r.jsxs)("div", {
            className: I,
            children: [
              L,
              U,
              Q ??
                (0, r.jsxs)("div", {
                  className: "flex min-h-0 flex-1 flex-col gap-2",
                  children: [
                    (0, r.jsxs)("div", {
                      className: "flex min-w-0 items-center justify-between gap-4",
                      children: [
                        (0, r.jsx)("span", {
                          className: "min-w-0 truncate text-base font-medium select-none",
                          children:
                            "single" === er
                              ? (0, r.jsx)(u.A, {
                                  id: "environmentSetup.repositoryPicker.single.label",
                                  defaultMessage: "Select a repository",
                                })
                              : (0, r.jsx)(u.A, {
                                  id: "restricted.environmentSetup.create.repositories.label",
                                  defaultMessage: "Select repositories",
                                }),
                        }),
                        eD && !eT
                          ? (0, r.jsx)("div", {
                              className: "max-w-1/2 min-w-0",
                              children: (0, r.jsx)(V, {
                                connectorId: eM,
                                disabled: $ || eS,
                                installation: O,
                                linkId: eP,
                                onChange: (e) =>
                                  eh(null == e ? null : { connectorId: eM, linkId: eP, installation: e }),
                              }),
                            })
                          : null,
                      ],
                    }),
                    null == ez && (null == ev || J)
                      ? (0, r.jsx)(b.s, {
                          id: "cloud-environment-repository-search",
                          className: "min-w-0 shrink-0",
                          autoFocus: !0,
                          variant: "toolbar",
                          label: e0,
                          onSearchQueryChange: (e) => {
                            ;(eb || "" === e.trim() || eu(ed.current?.offsetHeight || void 0), eo(e))
                          },
                          placeholder: el.formatMessage({
                            id: "restricted.environmentSetup.repositoryPicker.search.placeholder",
                            defaultMessage: "Search",
                          }),
                          searchQuery: ea,
                        })
                      : null,
                    ej && !eO
                      ? (0, r.jsx)(p.$, {
                          color: "ghostActive",
                          disabled: $,
                          onClick: () => void ek(),
                          children: (0, r.jsx)(u.A, {
                            id: "environmentSetup.repositoryPicker.connections.retry",
                            defaultMessage: "Retry loading repository connections",
                          }),
                        })
                      : null,
                    eG ??
                      (0, r.jsxs)("div", {
                        ref: ed,
                        className: "max-h-64 min-h-0 overflow-y-auto select-none",
                        style: { height: B },
                        children: [
                          ex || eZ
                            ? (0, r.jsxs)("div", {
                                className: (0, l.A)("flex items-center text-secondary", e5),
                                role: "status",
                                children: [
                                  (0, r.jsx)(y.y, { className: "icon-xs", containerClassName: "min-w-4 shrink-0" }),
                                  (0, r.jsx)("span", {
                                    className: "truncate",
                                    children: (0, r.jsx)(u.A, {
                                      id: "restricted.environmentSetup.repositoryPicker.repositories.loading",
                                      defaultMessage: "Loading repositories\u2026",
                                    }),
                                  }),
                                ],
                              })
                            : null,
                          !ex && eY
                            ? (0, r.jsx)(p.$, {
                                color: "ghostActive",
                                disabled: $,
                                onClick: () => void eQ(),
                                children: eJ,
                              })
                            : null,
                          ex || eq || 0 !== K
                            ? null
                            : (0, r.jsx)(g.W, {
                                layout: e4.row,
                                className: e4.height,
                                children:
                                  "" !== eg
                                    ? (0, r.jsx)(u.A, {
                                        id: "restricted.environmentSetup.repositoryPicker.noMatches",
                                        defaultMessage: "No repositories match \u201C{query}\u201D",
                                        values: { query: eg },
                                      })
                                    : (0, r.jsx)(u.A, {
                                        id: "restricted.environmentSetup.repositoryPicker.repositories.empty",
                                        defaultMessage: "No repositories found",
                                      }),
                              }),
                          ex
                            ? null
                            : T?.map((e) => {
                                let t = W.includes(e.id),
                                  n = { linkId: eP, connectorId: (0, N.Ip)(e.id, eM), repository: e },
                                  i = e.repository_full_name.lastIndexOf("/") + 1,
                                  s = (0, r.jsxs)("span", {
                                    className: (0, l.A)("truncate", e3 && "-translate-y-px"),
                                    children: [
                                      (0, r.jsx)("span", {
                                        className: "text-secondary",
                                        children: e.repository_full_name.slice(0, i),
                                      }),
                                      e.repository_full_name.slice(i),
                                    ],
                                  })
                                return "single" === er
                                  ? (0, r.jsx)(
                                      p.$,
                                      {
                                        className: (0, l.A)(
                                          "w-full rounded-lg text-start hover:bg-secondary-ghost-hover",
                                          e5,
                                        ),
                                        disabled: $,
                                        unstyled: !0,
                                        onClick: () => Y(n, !0),
                                        type: "button",
                                        children: s,
                                      },
                                      e.id,
                                    )
                                  : (0, r.jsxs)(
                                      "label",
                                      {
                                        className: (0, l.A)("flex cursor-interaction items-center select-none", e5),
                                        htmlFor: `cloud-environment-repository-${e.id}`,
                                        children: [
                                          (0, r.jsx)("span", {
                                            className: "relative flex",
                                            children: (0, r.jsx)(f.S, {
                                              variant: "secondary",
                                              checked: t,
                                              disabled: $ || (!t && (es || !e.default_branch)),
                                              id: `cloud-environment-repository-${e.id}`,
                                              onCheckedChange: (e) => {
                                                Y(n, !0 === e)
                                              },
                                            }),
                                          }),
                                          s,
                                          !e.default_branch &&
                                            (0, r.jsx)("span", {
                                              className: "text-secondary",
                                              children: (0, r.jsx)(u.A, {
                                                id: "environmentSetup.repositoryPicker.noDefaultBranch",
                                                defaultMessage: "No default branch",
                                              }),
                                            }),
                                        ],
                                      },
                                      e.id,
                                    )
                              }),
                          eX
                            ? (0, r.jsx)(g.W, {
                                layout: "settings-row",
                                children: (0, r.jsx)(p.$, {
                                  color: "secondary",
                                  disabled: $ || eK,
                                  loading: eB,
                                  size: "dialog",
                                  onClick: () => void eV(),
                                  children: A,
                                }),
                              })
                            : null,
                        ],
                      }),
                  ],
                }),
            ],
          })),
          (H[33] = F),
          (H[34] = en),
          (H[35] = eU),
          (H[36] = eO),
          (H[37] = eA),
          (H[38] = eM),
          (H[39] = ey),
          (H[40] = ew),
          (H[41] = eS),
          (H[42] = eg),
          (H[43] = $),
          (H[44] = ej),
          (H[45] = eV),
          (H[46] = eL),
          (H[47] = eF),
          (H[48] = Z),
          (H[49] = et),
          (H[50] = O),
          (H[51] = eR?.app_installation_url),
          (H[52] = el),
          (H[53] = ex),
          (H[54] = eb),
          (H[55] = eP),
          (H[56] = eC),
          (H[57] = eW),
          (H[58] = eB),
          (H[59] = Y),
          (H[60] = e_),
          (H[61] = ea),
          (H[62] = eI),
          (H[63] = ek),
          (H[64] = eQ),
          (H[65] = e$),
          (H[66] = eq),
          (H[67] = eK),
          (H[68] = eZ),
          (H[69] = eH),
          (H[70] = ei),
          (H[71] = ec),
          (H[72] = W),
          (H[73] = es),
          (H[74] = er),
          (H[75] = eE),
          (H[76] = eD),
          (H[77] = z))
      } else z = H[77]
      return z
    }
    function q(e) {
      return e.repositories
    }
    function K(e) {
      let { status: t } = e
      return "DISABLED_BY_ADMIN" !== t
    }
    function B(e) {
      return "connected" === (0, C.jh)(e).status
    }
  },
  NxjN(e, t, n) {
    var r = n("alUj"),
      i = n("niyd"),
      l = n("JyQW"),
      s = n("AApV"),
      a = n("ygO2")
    n.d(
      t,
      {},
      {
        F: function (e) {
          let t,
            n,
            o,
            d,
            c,
            u,
            m,
            p,
            f,
            h = (0, i.c)(23)
          h[0] !== e
            ? (({ id: n, tooltipContent: d, size: o, ...t } = e),
              (h[0] = e),
              (h[1] = t),
              (h[2] = n),
              (h[3] = o),
              (h[4] = d))
            : ((t = h[1]), (n = h[2]), (o = h[3]), (d = h[4]))
          let v = void 0 === o ? "compact" : o,
            g = (0, s.useId)(),
            x = n ?? g,
            b = (0, s.useId)(),
            y = t.disabled || t.loading,
            j = y && null != d
          h[5] !== d || h[6] !== b
            ? ((c = null == d ? null : (0, r.jsx)("span", { id: b, children: d })), (h[5] = d), (h[6] = b), (h[7] = c))
            : (c = h[7])
          let w = j || void 0
          h[8] !== j || h[9] !== x
            ? ((u = j && { "aria-labelledby": x, role: "group", tabIndex: 0 }), (h[8] = j), (h[9] = x), (h[10] = u))
            : (u = h[10])
          let S = y || null == d ? void 0 : b
          return (
            h[11] !== x || h[12] !== t || h[13] !== v || h[14] !== S
              ? ((m = (0, r.jsx)(a.$, { id: x, "aria-describedby": S, size: v, ...t })),
                (h[11] = x),
                (h[12] = t),
                (h[13] = v),
                (h[14] = S),
                (h[15] = m))
              : (m = h[15]),
            h[16] !== w || h[17] !== u || h[18] !== m
              ? ((p = (0, r.jsx)("span", {
                  className:
                    "inline-flex max-w-full min-w-0 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
                  "aria-disabled": w,
                  ...u,
                  children: m,
                })),
                (h[16] = w),
                (h[17] = u),
                (h[18] = m),
                (h[19] = p))
              : (p = h[19]),
            h[20] !== c || h[21] !== p
              ? ((f = (0, r.jsx)(l.m, { content: c, children: p })), (h[20] = c), (h[21] = p), (h[22] = f))
              : (f = h[22]),
            f
          )
        },
      },
    )
  },
  teEn(e, t, n) {
    var r = n("alUj"),
      i = n("niyd"),
      l = n("on57"),
      s = n("AApV"),
      a = n("VsZQ"),
      o = n("Uokk"),
      d = n("H5Qk"),
      c = n("ygO2"),
      u = n("fUne"),
      m = n("mUDD"),
      p = n("bVeK"),
      f = n("AWNZ"),
      h = n("NxjN"),
      v = n("J0Wh"),
      g = n("wU6J"),
      x = n("K489")
    let b = (0, d.YK)({
      editLabel: {
        id: "restricted.environmentSetup.network.domain.edit",
        defaultMessage: "Edit additional allowed domains ({count, plural, one {# domain} other {# domains}})",
      },
      title: {
        id: "restricted.environmentSetup.configuration.network.domains",
        defaultMessage: "Additional allowed domains",
      },
    })
    n.d(
      t,
      {},
      {
        y: function (e) {
          let t,
            n,
            d,
            y,
            j,
            w,
            S,
            k,
            A,
            M,
            _,
            C,
            N,
            D,
            P,
            E = (0, i.c)(44),
            { disabled: I, disabledTooltip: L, domains: O, onChange: U, issues: T } = e
          E[0] !== T ? ((t = void 0 === T ? [] : T), (E[0] = T), (E[1] = t)) : (t = E[1])
          let R = t,
            z = (0, a.A)(),
            [H, $] = (0, s.useState)(null)
          E[2] !== H
            ? ((n = null == H ? null : (0, g.k9)(H.domains, [H.value], "network")), (E[2] = H), (E[3] = n))
            : (n = E[3])
          let V = n,
            F = V?.rejected.length === 0
          I && null != H && $(null)
          let q = R.length > 0,
            K = I && "opacity-50"
          ;(E[4] !== K ? ((d = (0, l.A)("select-none", K)), (E[4] = K), (E[5] = d)) : (d = E[5]),
            E[6] === Symbol.for("react.memo_cache_sentinel")
              ? ((y = (0, r.jsx)("span", {
                  className: "shrink-0 select-none",
                  children: (0, r.jsx)(o.A, { ...b.title }),
                })),
                (E[6] = y))
              : (y = E[6]),
            E[7] !== O[0] || E[8] !== O.length
              ? ((j = (0, r.jsxs)("div", {
                  className: "flex min-w-0 items-center justify-between gap-3",
                  children: [
                    y,
                    (0, r.jsx)("span", {
                      className: "truncate text-secondary",
                      children:
                        O.length > 0
                          ? (0, r.jsx)(o.A, {
                              id: "restricted.environmentSetup.network.domain.summary",
                              defaultMessage:
                                "{count, plural, =1 {{firstDomain}} one {# domain \xb7 {firstDomain}} other {# domains \xb7 {firstDomain}}}",
                              values: { count: O.length, firstDomain: O[0] },
                            })
                          : (0, r.jsx)(o.A, {
                              id: "restricted.environmentSetup.network.domain.empty",
                              defaultMessage: "No additional domains",
                            }),
                    }),
                  ],
                })),
                (E[7] = O[0]),
                (E[8] = O.length),
                (E[9] = j))
              : (j = E[9]),
            E[10] !== O.length || E[11] !== z
              ? ((w = z.formatMessage(b.editLabel, { count: O.length })), (E[10] = O.length), (E[11] = z), (E[12] = w))
              : (w = E[12]))
          let B = I ? L : null
          return (
            E[13] !== O ? ((S = () => $({ domains: [...O], value: "" })), (E[13] = O), (E[14] = S)) : (S = E[14]),
            E[15] === Symbol.for("react.memo_cache_sentinel")
              ? ((k = (0, r.jsx)(p.Npl, {})), (E[15] = k))
              : (k = E[15]),
            E[16] !== I || E[17] !== B || E[18] !== S || E[19] !== w
              ? ((A = (0, r.jsx)(h.F, {
                  "aria-label": w,
                  color: "ghost",
                  disabled: I,
                  disabledAppearance: "unchanged",
                  tooltipContent: B,
                  size: "icon",
                  onClick: S,
                  children: k,
                })),
                (E[16] = I),
                (E[17] = B),
                (E[18] = S),
                (E[19] = w),
                (E[20] = A))
              : (A = E[20]),
            E[21] !== I || E[22] !== R[0]
              ? ((M = !I && null != R[0] && (0, r.jsx)(x.o, { issue: R[0] })), (E[21] = I), (E[22] = R[0]), (E[23] = M))
              : (M = E[23]),
            E[24] !== A || E[25] !== M
              ? ((_ = (0, r.jsxs)(r.Fragment, { children: [A, M] })), (E[24] = A), (E[25] = M), (E[26] = _))
              : (_ = E[26]),
            E[27] !== _ || E[28] !== d || E[29] !== j
              ? ((C = (0, r.jsx)(f.ic, {
                  className: d,
                  controlSizing: "content",
                  variant: "featured",
                  size: "compact",
                  label: j,
                  control: _,
                })),
                (E[27] = _),
                (E[28] = d),
                (E[29] = j),
                (E[30] = C))
              : (C = E[30]),
            E[31] !== C || E[32] !== q
              ? ((N = (0, r.jsx)("div", { "data-environment-invalid": q, children: C })),
                (E[31] = C),
                (E[32] = q),
                (E[33] = N))
              : (N = E[33]),
            E[34] !== F || E[35] !== I || E[36] !== H || E[37] !== R.length || E[38] !== U || E[39] !== V
              ? ((D =
                  null == H || I
                    ? null
                    : (0, r.jsx)(u.lG, {
                        open: !0,
                        size: "wide",
                        onOpenChange: (e) => !e && $(null),
                        children: (0, r.jsxs)(m.R4, {
                          as: "form",
                          size: "viewport",
                          onSubmit: (e) => {
                            ;(e.preventDefault(), e.stopPropagation(), F && (U(V.entries), $(null)))
                          },
                          children: [
                            (0, r.jsx)(m.OO, {
                              children: (0, r.jsx)(m.c7, {
                                title: (0, r.jsx)(u.L3, { children: (0, r.jsx)(o.A, { ...b.title }) }),
                              }),
                            }),
                            (0, r.jsx)(m.OO, {
                              children: (0, r.jsx)(v.Y, {
                                disabled: I,
                                domains: H.domains,
                                showErrors: R.length > 0,
                                value: H.value,
                                onChange: (e) => $((t) => (null == t ? null : { ...t, domains: e })),
                                onInputChange: (e) => $((t) => (null == t ? null : { ...t, value: e })),
                              }),
                            }),
                            (0, r.jsx)(m.OO, {
                              children: (0, r.jsxs)(m.Es, {
                                children: [
                                  (0, r.jsx)(c.$, {
                                    color: "secondary",
                                    onClick: () => $(null),
                                    children: (0, r.jsx)(o.A, {
                                      id: "restricted.environmentSetup.configuration.dialog.cancel",
                                      defaultMessage: "Cancel",
                                    }),
                                  }),
                                  (0, r.jsx)(c.$, {
                                    color: "primary",
                                    disabled: !F,
                                    type: "submit",
                                    children: (0, r.jsx)(o.A, {
                                      id: "restricted.environmentSetup.configuration.dialog.save",
                                      defaultMessage: "Save",
                                    }),
                                  }),
                                ],
                              }),
                            }),
                          ],
                        }),
                      })),
                (E[34] = F),
                (E[35] = I),
                (E[36] = H),
                (E[37] = R.length),
                (E[38] = U),
                (E[39] = V),
                (E[40] = D))
              : (D = E[40]),
            E[41] !== N || E[42] !== D
              ? ((P = (0, r.jsxs)(r.Fragment, { children: [N, D] })), (E[41] = N), (E[42] = D), (E[43] = P))
              : (P = E[43]),
            P
          )
        },
      },
    )
  },
  J0Wh(e, t, n) {
    var r = n("alUj"),
      i = n("niyd"),
      l = n("on57"),
      s = n("VsZQ"),
      a = n("Uokk"),
      o = n("H5Qk"),
      d = n("wU6J"),
      c = n("yvV6"),
      u = n("K489")
    let m = (0, o.YK)({
      duplicate: {
        id: "restricted.environmentSetup.network.domain.duplicate",
        defaultMessage: "This domain is already allowed",
      },
      ipv4: {
        id: "restricted.environmentSetup.network.domain.ipv4",
        defaultMessage: "Use a full IPv4 address, such as 192.0.2.1",
      },
      long: {
        id: "restricted.environmentSetup.network.domain.long",
        defaultMessage: "Hosts must be at most 253 characters, with labels at most 63 characters",
      },
      url: {
        id: "restricted.environmentSetup.network.domain.url",
        defaultMessage: "Enter a host without a URL, path, or port",
      },
      invalid: {
        id: "restricted.environmentSetup.network.domain.invalid",
        defaultMessage: "Enter a host such as example.com or *.example.com",
      },
      wildcard: {
        id: "environmentSetup.secret.domain.wildcard",
        defaultMessage: "Wildcards are not supported for secrets; enter an exact host",
      },
    })
    n.d(
      t,
      {},
      {
        Y: function (e) {
          let t,
            n,
            o,
            p,
            f,
            h,
            v,
            g = (0, i.c)(42),
            {
              disabled: x,
              domains: b,
              value: y,
              onChange: j,
              onInputChange: w,
              showErrors: S,
              purpose: k,
              readOnly: A,
            } = e,
            M = void 0 !== S && S,
            _ = void 0 === k ? "network" : k,
            C = void 0 !== A && A,
            N = (0, s.A)()
          g[0] !== x || g[1] !== b || g[2] !== N || g[3] !== j || g[4] !== _ || g[5] !== C || g[6] !== M
            ? ((n = { purpose: _ }),
              (t = b.map((e, t) =>
                (0, r.jsx)(
                  c.b,
                  {
                    value: e,
                    removeLabel: N.formatMessage(
                      { id: "restricted.environmentSetup.network.domain.remove", defaultMessage: "Remove {domain}" },
                      { domain: e },
                    ),
                    disabled: x,
                    onRemove: C ? void 0 : () => j(b.filter((e, n) => n !== t)),
                    children:
                      M && (!e.trim() || null != (0, d.rL)(e, "secret" === _ ? b.slice(0, t) : [], n))
                        ? (0, r.jsx)(u.o, { issue: { field: `network-${t}`, code: "domains" } })
                        : null,
                  },
                  `${e}-${t}`,
                ),
              )),
              (g[0] = x),
              (g[1] = b),
              (g[2] = N),
              (g[3] = j),
              (g[4] = _),
              (g[5] = C),
              (g[6] = M),
              (g[7] = t),
              (g[8] = n))
            : ((t = g[7]), (n = g[8]))
          let D = t
          if (C) {
            let e,
              t,
              n,
              i = "secret" === _ ? "max-h-24" : "h-24"
            return (
              g[9] !== i
                ? ((e = (0, l.A)("flex w-full min-w-0 flex-wrap content-start gap-1 overflow-y-auto", i)),
                  (g[9] = i),
                  (g[10] = e))
                : (e = g[10]),
              g[11] !== D || g[12] !== b.length
                ? ((t =
                    b.length > 0
                      ? D
                      : (0, r.jsx)("p", {
                          className: "text-xs text-secondary select-none",
                          children: (0, r.jsx)(a.A, {
                            id: "restricted.environmentSetup.network.domain.emptyList",
                            defaultMessage: "No domains added yet",
                          }),
                        })),
                  (g[11] = D),
                  (g[12] = b.length),
                  (g[13] = t))
                : (t = g[13]),
              g[14] !== e || g[15] !== t
                ? ((n = (0, r.jsx)("div", { className: e, children: t })), (g[14] = e), (g[15] = t), (g[16] = n))
                : (n = g[16]),
              n
            )
          }
          return (
            g[17] !== b || g[18] !== _
              ? ((o = (e) => (0, d.k9)(b, e, _)), (g[17] = b), (g[18] = _), (g[19] = o))
              : (o = g[19]),
            g[20] !== b || g[21] !== _ || g[22] !== n
              ? ((p = (e) => {
                  let t = (0, d.rL)(e, b, n)
                  return "secret" === _ && "invalid" === t
                    ? (0, r.jsx)(a.A, {
                        id: "environmentSetup.secret.domain.invalid",
                        defaultMessage: "Enter an exact host, such as api.example.com",
                      })
                    : null == t
                      ? null
                      : (0, r.jsx)(a.A, { ...m[t] })
                }),
                (g[20] = b),
                (g[21] = _),
                (g[22] = n),
                (g[23] = p))
              : (p = g[23]),
            g[24] !== N || g[25] !== _
              ? ((f =
                  "secret" === _
                    ? N.formatMessage({
                        id: "environmentSetup.secret.domain.input",
                        defaultMessage: "Allowed secret domains",
                      })
                    : N.formatMessage({
                        id: "restricted.environmentSetup.sidePanel.network.domains",
                        defaultMessage: "Additional allowed domains",
                      })),
                (g[24] = N),
                (g[25] = _),
                (g[26] = f))
              : (f = g[26]),
            g[27] !== N || g[28] !== _
              ? ((h =
                  "secret" === _
                    ? N.formatMessage({
                        id: "environmentSetup.secret.domain.placeholder",
                        defaultMessage: "api.example.com",
                      })
                    : N.formatMessage({
                        id: "restricted.environmentSetup.network.domain.placeholder",
                        defaultMessage: "example.com or *.example.com",
                      })),
                (g[27] = N),
                (g[28] = _),
                (g[29] = h))
              : (h = g[29]),
            g[30] !== x ||
            g[31] !== D ||
            g[32] !== b ||
            g[33] !== j ||
            g[34] !== w ||
            g[35] !== _ ||
            g[36] !== o ||
            g[37] !== p ||
            g[38] !== f ||
            g[39] !== h ||
            g[40] !== y
              ? ((v = (0, r.jsx)(c.G, {
                  entries: b,
                  value: y,
                  onChange: j,
                  onInputChange: w,
                  disabled: x,
                  purpose: _,
                  parseEntries: o,
                  errorFor: p,
                  label: f,
                  placeholder: h,
                  children: D,
                })),
                (g[30] = x),
                (g[31] = D),
                (g[32] = b),
                (g[33] = j),
                (g[34] = w),
                (g[35] = _),
                (g[36] = o),
                (g[37] = p),
                (g[38] = f),
                (g[39] = h),
                (g[40] = y),
                (g[41] = v))
              : (v = g[41]),
            v
          )
        },
      },
    )
  },
  BPZJ(e, t, n) {
    n.d(t, { b: () => g })
    var r = n("alUj"),
      i = n("niyd"),
      l = n("AApV"),
      s = n("ho10"),
      a = n("Uokk"),
      o = n("ygO2"),
      d = n("fUne"),
      c = n("mUDD"),
      u = n("ZRUt"),
      m = n("qoby"),
      p = n("pKvz"),
      f = n("WGE9"),
      h = n("EkMM")
    n("PFi3")
    var v = n("ECQF")
    function g(e) {
      let t,
        n,
        g,
        b,
        y,
        j,
        w,
        S,
        k,
        A,
        M,
        _,
        C,
        N,
        D,
        P,
        E,
        I,
        L,
        O,
        U,
        T,
        R,
        z,
        H,
        $,
        V,
        F,
        q,
        K = (0, i.c)(80),
        {
          hasConflict: B,
          initialSecrets: W,
          requireValues: Z,
          configuration: Q,
          runningThread: G,
          onClose: Y,
          onLocalSave: X,
        } = e,
        J = void 0 === Z || Z,
        ee = void 0 === Q ? null : Q,
        et = void 0 !== G && G
      K[0] !== W
        ? ((t = () => (W.length > 0 ? W : [{ id: 0, name: "", value: "", source: "environment" }])),
          (K[0] = W),
          (K[1] = t))
        : (t = K[1])
      let [en, er] = (0, l.useState)(t),
        [ei, el] = (0, l.useState)(null)
      K[2] !== en ? ((n = Math.max(-1, ...en.map(x))), (K[2] = en), (K[3] = n)) : (n = K[3])
      let es = (0, l.useRef)(n + 1),
        [ea, eo] = (0, l.useState)(!1),
        [ed, ec] = (0, l.useState)(!1)
      if (
        K[4] !== ee ||
        K[5] !== B ||
        K[6] !== ea ||
        K[7] !== W ||
        K[8] !== ei ||
        K[9] !== Y ||
        K[10] !== X ||
        K[11] !== J ||
        K[12] !== et ||
        K[13] !== en ||
        K[14] !== ed
      ) {
        let e, t, n
        ;(K[30] !== W
          ? ((e = (e) =>
              W.some((t) => {
                let { id: n } = t
                return n === e.id
              }) ||
              e.name.length > 0 ||
              e.value.length > 0 ||
              (e.injectionTarget?.domain?.length ?? 0) > 0 ||
              "user_provided" === e.source),
            (K[30] = W),
            (K[31] = e))
          : (e = K[31]),
          (j = en.filter(e)),
          K[32] !== J || K[33] !== en
            ? ((t = (e) =>
                (0, f.E)(
                  e,
                  en.some((t) => t.id !== e.id && t.name === e.name),
                  J,
                )),
              (K[32] = J),
              (K[33] = en),
              (K[34] = t))
            : (t = K[34]))
        let i = j.flatMap(t)
        K[35] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, r.jsx)(a.A, {
              id: "restricted.environmentSetup.batchSecrets.title",
              defaultMessage: "Manage secrets",
            })),
            (K[35] = n))
          : (n = K[35])
        let l = n
        ;((y = d.lG),
          (M = !0),
          (_ = "xxwide"),
          K[36] !== Y
            ? ((C = (e) => {
                e || Y()
              }),
              (K[36] = Y),
              (K[37] = C))
            : (C = K[37]),
          (b = c.R4),
          (P = "form"),
          (E = !et),
          (w = "max-h-[calc(100dvh/var(--codex-window-zoom)-2rem)] overflow-hidden"),
          (S = (e) => {
            ;(e.preventDefault(),
              e.stopPropagation(),
              (0, s.flushSync)(() => ec(!0)),
              (0, p.yk)(e.currentTarget),
              B || ea || 0 !== i.length || (X(j), Y()))
          }),
          K[38] === Symbol.for("react.memo_cache_sentinel")
            ? ((k = (0, r.jsx)(d.L3, { className: "sr-only", children: l })), (K[38] = k))
            : (k = K[38]),
          K[39] === Symbol.for("react.memo_cache_sentinel")
            ? ((A = (0, r.jsx)(c.OO, { className: "shrink-0", children: (0, r.jsx)(c.c7, { title: l }) })), (K[39] = A))
            : (A = K[39]),
          (g = c.OO),
          (N = "min-h-0 gap-4 overflow-y-auto"),
          (D =
            en.length > 0
              ? (0, r.jsx)("div", {
                  className: "flex flex-col gap-3",
                  children: en.map((e) =>
                    (0, r.jsx)(
                      h.s,
                      {
                        keyInputRef: ei?.id === e.id ? ei.ref : void 0,
                        configuration: ee,
                        runningThread: et,
                        secret: e,
                        readOnly: e.requested || e.injectionTarget?.type === "http_header",
                        issues: ed
                          ? i.filter((t) => {
                              let { field: n } = t
                              return n?.startsWith(`secret-${e.id}-`)
                            })
                          : [],
                        onChange: (e) => er(en.map((t) => (t.id === e.id ? e : t))),
                        onDelete: () =>
                          er(
                            en.filter((t) => {
                              let { id: n } = t
                              return n !== e.id
                            }),
                          ),
                      },
                      e.id,
                    ),
                  ),
                })
              : null),
          (K[4] = ee),
          (K[5] = B),
          (K[6] = ea),
          (K[7] = W),
          (K[8] = ei),
          (K[9] = Y),
          (K[10] = X),
          (K[11] = J),
          (K[12] = et),
          (K[13] = en),
          (K[14] = ed),
          (K[15] = g),
          (K[16] = b),
          (K[17] = y),
          (K[18] = j),
          (K[19] = w),
          (K[20] = S),
          (K[21] = k),
          (K[22] = A),
          (K[23] = M),
          (K[24] = _),
          (K[25] = C),
          (K[26] = N),
          (K[27] = D),
          (K[28] = P),
          (K[29] = E))
      } else
        ((g = K[15]),
          (b = K[16]),
          (y = K[17]),
          (j = K[18]),
          (w = K[19]),
          (S = K[20]),
          (k = K[21]),
          (A = K[22]),
          (M = K[23]),
          (_ = K[24]),
          (C = K[25]),
          (N = K[26]),
          (D = K[27]),
          (P = K[28]),
          (E = K[29]))
      ;(K[40] !== j
        ? ((I = (e, t) => {
            es.current = es.current + 1
            let n = es.current
            ;(er([
              ...j,
              {
                id: n,
                name: e,
                value: "",
                source: "environment",
                injectionTarget: { type: "environment_variable", name: e },
              },
            ]),
              el({ id: n, ref: t }))
          }),
          (K[40] = j),
          (K[41] = I))
        : (I = K[41]),
        K[42] !== j
          ? ((L = (e) => {
              let t = (function (e, t) {
                let n = (0, v.d)(
                  t,
                  128,
                  e.filter((t, n) => e.some((e, r) => n !== r && e.name === t.name)).map(({ name: e }) => e),
                  e.map(({ name: e }) => e),
                )
                if (!n.ok) return n
                let { entries: r } = n,
                  i = Math.max(-1, ...e.map(({ id: e }) => e)) + 1,
                  l = e.map((e) => {
                    let t = r.get(e.name)
                    return (r.delete(e.name), void 0 === t ? e : { ...e, value: t })
                  })
                for (let [e, t] of r)
                  l.push({
                    id: i++,
                    name: e,
                    value: t,
                    source: "environment",
                    injectionTarget: { type: "environment_variable", name: e },
                  })
                return { ok: !0, secrets: l }
              })(j, e)
              return (
                t.ok &&
                  (el(null),
                  er(
                    t.secrets.map((e, t) =>
                      t < j.length ? e : ((es.current = es.current + 1), { ...e, id: es.current }),
                    ),
                  )),
                t
              )
            }),
            (K[42] = j),
            (K[43] = L))
          : (L = K[43]),
        K[44] !== I || K[45] !== L
          ? ((O = (0, r.jsx)(m.Y, { onAddKey: I, onPendingChange: eo, onImport: L })),
            (K[44] = I),
            (K[45] = L),
            (K[46] = O))
          : (O = K[46]),
        K[47] !== B ? ((U = B ? (0, r.jsx)(u.A, {}) : null), (K[47] = B), (K[48] = U)) : (U = K[48]),
        K[49] !== g || K[50] !== O || K[51] !== U || K[52] !== N || K[53] !== D
          ? ((T = (0, r.jsxs)(g, { className: N, children: [D, O, U] })),
            (K[49] = g),
            (K[50] = O),
            (K[51] = U),
            (K[52] = N),
            (K[53] = D),
            (K[54] = T))
          : (T = K[54]),
        K[55] === Symbol.for("react.memo_cache_sentinel")
          ? ((R = (0, r.jsx)(a.A, { id: "restricted.environmentSetup.batchSecrets.cancel", defaultMessage: "Cancel" })),
            (K[55] = R))
          : (R = K[55]),
        K[56] !== Y
          ? ((z = (0, r.jsx)(o.$, { className: "me-auto", color: "secondary", onClick: Y, children: R })),
            (K[56] = Y),
            (K[57] = z))
          : (z = K[57]))
      let eu = B || ea
      return (
        K[58] === Symbol.for("react.memo_cache_sentinel")
          ? ((H = (0, r.jsx)(a.A, { id: "restricted.environmentSetup.batchSecrets.save", defaultMessage: "Save" })),
            (K[58] = H))
          : (H = K[58]),
        K[59] !== eu
          ? (($ = (0, r.jsx)(o.$, { color: "primary", disabled: eu, type: "submit", children: H })),
            (K[59] = eu),
            (K[60] = $))
          : ($ = K[60]),
        K[61] !== z || K[62] !== $
          ? ((V = (0, r.jsx)(c.OO, { className: "shrink-0", children: (0, r.jsxs)(c.Es, { children: [z, $] }) })),
            (K[61] = z),
            (K[62] = $),
            (K[63] = V))
          : (V = K[63]),
        K[64] !== b ||
        K[65] !== w ||
        K[66] !== S ||
        K[67] !== k ||
        K[68] !== A ||
        K[69] !== T ||
        K[70] !== V ||
        K[71] !== P ||
        K[72] !== E
          ? ((F = (0, r.jsxs)(b, { as: P, noValidate: E, className: w, onSubmit: S, children: [k, A, T, V] })),
            (K[64] = b),
            (K[65] = w),
            (K[66] = S),
            (K[67] = k),
            (K[68] = A),
            (K[69] = T),
            (K[70] = V),
            (K[71] = P),
            (K[72] = E),
            (K[73] = F))
          : (F = K[73]),
        K[74] !== y || K[75] !== M || K[76] !== _ || K[77] !== C || K[78] !== F
          ? ((q = (0, r.jsx)(y, { open: M, size: _, onOpenChange: C, children: F })),
            (K[74] = y),
            (K[75] = M),
            (K[76] = _),
            (K[77] = C),
            (K[78] = F),
            (K[79] = q))
          : (q = K[79]),
        q
      )
    }
    function x(e) {
      let { id: t } = e
      return t
    }
  },
  SbKN(e, t, n) {
    var r = n("alUj"),
      i = n("niyd"),
      l = n("JyQW"),
      s = n("hdtQ"),
      a = n("on57"),
      o = n("VsZQ"),
      d = n("Uokk"),
      c = n("ygO2"),
      u = n("HOLv"),
      m = n("bVeK"),
      p = n("BSnr"),
      f = n("AWNZ"),
      h = n("ZEx5"),
      v = n("NxjN"),
      g = n("jf0i"),
      x = n("K489")
    function b(e) {
      return (0, r.jsx)(x.o, { issue: e }, e.field)
    }
    function y(e) {
      return e.injectionTarget?.name ?? e.name
    }
    n.d(
      t,
      {},
      {
        m: function (e) {
          let t,
            n,
            x,
            j,
            w,
            S,
            k,
            A,
            M,
            _ = (0, i.c)(29),
            { secrets: C, conflictRows: N, issues: D, isReadOnly: P, readOnlyTooltip: E, showHeading: I, onEdit: L } = e
          _[0] !== D ? ((t = void 0 === D ? [] : D), (_[0] = D), (_[1] = t)) : (t = _[1])
          let O = t,
            U = void 0 === I || I,
            T = (0, o.A)(),
            R = P ? E : null
          return (
            _[2] !== T
              ? ((n = T.formatMessage({
                  id: "environmentSetup.secrets.manageLabel",
                  defaultMessage: "Manage secrets",
                })),
                (_[2] = T),
                (_[3] = n))
              : (n = _[3]),
            _[4] === Symbol.for("react.memo_cache_sentinel")
              ? ((x = (0, r.jsx)(d.A, { id: "environmentSetup.secrets.manage", defaultMessage: "Manage" })), (_[4] = x))
              : (x = _[4]),
            _[5] !== P || _[6] !== L || _[7] !== R || _[8] !== n
              ? ((j = (0, r.jsx)(v.F, {
                  tooltipContent: R,
                  "aria-label": n,
                  color: "secondary",
                  disabled: P,
                  size: "settingsAction",
                  onClick: L,
                  children: x,
                })),
                (_[5] = P),
                (_[6] = L),
                (_[7] = R),
                (_[8] = n),
                (_[9] = j))
              : (j = _[9]),
            _[10] !== T || _[11] !== U
              ? ((w = U
                  ? (0, r.jsxs)("div", {
                      className: "flex items-center gap-1",
                      children: [
                        (0, r.jsx)(d.A, {
                          id: "environmentSetup.networkSecrets.title",
                          defaultMessage: "HTTP secrets",
                        }),
                        (0, r.jsx)(l.m, {
                          content: (0, r.jsx)(d.A, {
                            id: "restricted.environmentSetup.sidePanel.secrets.tooltip",
                            defaultMessage:
                              "Secrets stay outside the environment. Code receives a placeholder that is replaced only in HTTP and HTTPS requests to allowed domains. Those domains also need network access.",
                          }),
                          children: (0, r.jsx)(c.$, {
                            "aria-label": T.formatMessage({
                              id: "restricted.environmentSetup.sidePanel.secrets.tooltip.label",
                              defaultMessage: "About HTTP secrets",
                            }),
                            color: "ghostSecondary",
                            size: "inline",
                            type: "button",
                            children: (0, r.jsx)(u.I, { asset: s.c }),
                          }),
                        }),
                      ],
                    })
                  : null),
                (_[10] = T),
                (_[11] = U),
                (_[12] = w))
              : (w = _[12]),
            _[13] !== j || _[14] !== w
              ? ((S = (0, r.jsx)(p.X.Header, {
                  className: "select-none",
                  actions: j,
                  size: "base",
                  spacing: "compact",
                  title: w,
                })),
                (_[13] = j),
                (_[14] = w),
                (_[15] = S))
              : (S = _[15]),
            _[16] !== N || _[17] !== T || _[18] !== P || _[19] !== O || _[20] !== L || _[21] !== E || _[22] !== C
              ? ((k =
                  0 !== C.length || N?.size
                    ? (0, g.i)(
                        C,
                        y,
                        (e) => {
                          let t = O.filter((t) => {
                              let { field: n } = t
                              return n?.startsWith(`secret-${e.id}-`)
                            }),
                            n =
                              !0 === e.isMissing &&
                              "user_provided" !== e.source &&
                              null == e.serverId &&
                              0 === e.value.length,
                            i = (0, r.jsx)("span", {
                              "aria-hidden": "true",
                              children: (0, r.jsx)(d.A, {
                                id: "environmentSetup.secret.mask",
                                defaultMessage: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
                              }),
                            })
                          return (
                            n
                              ? (i = (0, r.jsx)(d.A, {
                                  id: "restricted.environmentSetup.configuration.secret.missing",
                                  defaultMessage: "Missing",
                                }))
                              : "user_provided" === e.source
                                ? (i = (0, r.jsx)(d.A, {
                                    id: "restricted.environmentSetup.configuration.secret.source.userProvided",
                                    defaultMessage: "User-provided",
                                  }))
                                : 0 !== e.value.length ||
                                  null != e.serverId ||
                                  (P && "environment" === e.source) ||
                                  (i = (0, r.jsx)(d.A, {
                                    id: "restricted.environmentSetup.configuration.secret.noValue",
                                    defaultMessage: "No value",
                                  })),
                            (0, r.jsx)(
                              f.ic,
                              {
                                className: "select-none",
                                controlSizing: "content",
                                variant: "featured",
                                size: "compact",
                                control: (e) =>
                                  (0, r.jsxs)(r.Fragment, {
                                    children: [
                                      (0, r.jsx)("span", {
                                        className: (0, a.A)(
                                          "text-base select-none",
                                          n ? "text-danger" : "text-secondary",
                                        ),
                                        children: i,
                                      }),
                                      (0, r.jsx)(v.F, {
                                        tooltipContent: P ? E : null,
                                        "aria-describedby": e["aria-describedby"],
                                        "data-environment-invalid": t.length > 0,
                                        "aria-label": T.formatMessage({
                                          id: "restricted.environmentSetup.configuration.secret.edit",
                                          defaultMessage: "Edit secret",
                                        }),
                                        color: "ghost",
                                        size: "icon",
                                        disabled: P,
                                        onClick: L,
                                        children: (0, r.jsx)(m.Npl, {}),
                                      }),
                                    ],
                                  }),
                                icon: (0, r.jsx)(m.iNn, {}),
                                label: (0, r.jsx)("span", {
                                  className: "block truncate",
                                  children: e.injectionTarget?.name ?? e.name,
                                }),
                                description:
                                  0 === t.length
                                    ? void 0
                                    : (0, r.jsx)("div", { className: "flex flex-col gap-1", children: t.map(b) }),
                              },
                              e.id,
                            )
                          )
                        },
                        N,
                      )
                    : (0, r.jsx)(f.ic, {
                        className: "select-none",
                        controlSizing: "content",
                        variant: "featured",
                        size: "compact",
                        control: null,
                        icon: (0, r.jsx)(m.iNn, { className: "text-secondary" }),
                        label: (0, r.jsx)(d.A, {
                          id: "restricted.environmentSetup.configuration.secret.empty",
                          defaultMessage: "No HTTP secrets added",
                        }),
                      })),
                (_[16] = N),
                (_[17] = T),
                (_[18] = P),
                (_[19] = O),
                (_[20] = L),
                (_[21] = E),
                (_[22] = C),
                (_[23] = k))
              : (k = _[23]),
            _[24] !== k
              ? ((A = (0, r.jsx)(p.X.Content, { children: (0, r.jsx)(h.t, { children: k }) })),
                (_[24] = k),
                (_[25] = A))
              : (A = _[25]),
            _[26] !== A || _[27] !== S
              ? ((M = (0, r.jsxs)("section", {
                  className: "flex flex-col",
                  "data-environment-section": "secrets",
                  children: [S, A],
                })),
                (_[26] = A),
                (_[27] = S),
                (_[28] = M))
              : (M = _[28]),
            M
          )
        },
      },
    )
  },
  SXhj(e, t, n) {
    var r = n("H5Qk")
    let i = (0, r.zR)({ id: "environmentSetup.description.label", defaultMessage: "Description" }),
      l = (0, r.YK)({
        variables: { id: "restricted.environmentSetup.changes.variables", defaultMessage: "Environment variables" },
        tcpAccess: { id: "environmentSetup.changes.tcpAccess", defaultMessage: "TCP access" },
        connections: {
          id: "restricted.environmentSetup.changes.connections",
          defaultMessage: "Outbound identity connections",
        },
        name: { id: "restricted.environmentSetup.changes.name", defaultMessage: "Environment name" },
        scripts: { id: "restricted.environmentSetup.changes.scripts", defaultMessage: "Scripts" },
        network: { id: "restricted.environmentSetup.changes.network", defaultMessage: "Internet access" },
        repositories: { id: "restricted.environmentSetup.changes.repositories", defaultMessage: "Repositories" },
        secrets: { id: "restricted.environmentSetup.changes.secrets", defaultMessage: "Secrets" },
        privacy: { id: "restricted.environmentSetup.changes.privacy", defaultMessage: "Privacy" },
      })
    n.d(t, {}, { S: i, b: l })
  },
  JiLO(e, t, n) {
    var r = n("alUj"),
      i = n("niyd"),
      l = n("JyQW"),
      s = n("on57")
    n.d(
      t,
      {},
      {
        V: function (e) {
          let t,
            n,
            a,
            o,
            d = (0, i.c)(14),
            { children: c, reason: u, label: m, className: p } = e,
            f = u ?? "",
            h = null != u && void 0
          d[0] !== p
            ? ((t = (0, s.A)(
                "inline-flex rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
                p,
              )),
              (d[0] = p),
              (d[1] = t))
            : (t = d[1])
          let v = null != u || void 0
          return (
            d[2] !== m || d[3] !== u
              ? ((n = null != u && { "aria-label": m, role: "group", tabIndex: 0 }), (d[2] = m), (d[3] = u), (d[4] = n))
              : (n = d[4]),
            d[5] !== c || d[6] !== t || d[7] !== v || d[8] !== n
              ? ((a = (0, r.jsx)("div", { className: t, "aria-disabled": v, ...n, children: c })),
                (d[5] = c),
                (d[6] = t),
                (d[7] = v),
                (d[8] = n),
                (d[9] = a))
              : (a = d[9]),
            d[10] !== f || d[11] !== h || d[12] !== a
              ? ((o = (0, r.jsx)(l.m, { content: f, forceOpen: h, children: a })),
                (d[10] = f),
                (d[11] = h),
                (d[12] = a),
                (d[13] = o))
              : (o = d[13]),
            o
          )
        },
      },
    )
  },
  ZRUt(e, t, n) {
    var r = n("alUj"),
      i = n("niyd"),
      l = n("Uokk")
    n.d(
      t,
      {},
      {
        A: function () {
          let e,
            t = (0, i.c)(1)
          return (
            t[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, r.jsx)("p", {
                  className: "text-sm text-danger select-none",
                  role: "alert",
                  children: (0, r.jsx)(l.A, {
                    id: "restricted.environmentSetup.batchSecrets.conflict",
                    defaultMessage:
                      "This environment changed elsewhere. Close and reopen the editor to load the latest version, then re-enter your edits",
                  }),
                })),
                (t[0] = e))
              : (e = t[0]),
            e
          )
        },
      },
    )
  },
  rQvE(e, t, n) {
    n.d(
      t,
      {},
      {
        p: function (e, t) {
          return (
            e?.id !== t?.id ||
            e?.version_id !== t?.version_id ||
            e?.draft?.id !== t?.draft?.id ||
            e?.draft?.revision !== t?.draft?.revision
          )
        },
      },
    )
  },
  qoby(e, t, n) {
    var r = n("alUj"),
      i = n("niyd"),
      l = n("AApV"),
      s = n("VsZQ"),
      a = n("Uokk"),
      o = n("zLIa")
    n.d(
      t,
      {},
      {
        Y: function (e) {
          let t,
            n,
            d,
            c,
            u,
            m,
            p,
            f,
            h,
            v,
            g,
            x,
            b,
            y,
            j,
            w,
            S = (0, i.c)(44),
            { ref: k, onAddKey: A, onImport: M, onPendingChange: _ } = e,
            C = (0, s.A)(),
            N = (0, l.useId)(),
            [D, P] = (0, l.useState)(""),
            [E, I] = (0, l.useState)(null),
            L = (0, l.useRef)(!1),
            O = (0, l.useRef)(null)
          S[0] !== M || S[1] !== _
            ? ((t = function (e) {
                let t = M(e)
                ;(I(t), P(t.ok ? "" : e), _(!t.ok && e.trim().length > 0))
              }),
              (S[0] = M),
              (S[1] = _),
              (S[2] = t))
            : (t = S[2])
          let U = t
          S[3] !== U || S[4] !== D
            ? ((n = function (e) {
                let t = O.current
                null != t && (U(D.slice(0, t.selectionStart) + e + D.slice(t.selectionEnd)), t.focus())
              }),
              (S[3] = U),
              (S[4] = D),
              (S[5] = n))
            : (n = S[5])
          let T = n
          ;(S[6] !== T ? ((d = () => ({ importText: T })), (S[6] = T), (S[7] = d)) : (d = S[7]),
            (0, l.useImperativeHandle)(k, d),
            S[8] !== A || S[9] !== _
              ? ((c = function (e) {
                  let { value: t, selectionStart: n, selectionEnd: r, selectionDirection: i } = e
                  ;(P(t),
                    I(null),
                    _(t.trim().length > 0),
                    L.current ||
                      !t ||
                      /[=\r\n]/.test(t) ||
                      (A(t, (e) => {
                        ;(e?.focus(), e?.setSelectionRange(n, r, i))
                      }),
                      P(""),
                      _(!1)))
                }),
                (S[8] = A),
                (S[9] = _),
                (S[10] = c))
              : (c = S[10]))
          let R = c
          S[11] !== C
            ? ((u = C.formatMessage({
                id: "environmentSetup.entries.input",
                defaultMessage: "Paste .env or type a key",
              })),
              (S[11] = C),
              (S[12] = u))
            : (u = S[12])
          let z = E?.ok === !1,
            H = E?.ok === !1 ? N : void 0
          return (
            S[13] !== C
              ? ((m = C.formatMessage({
                  id: "environmentSetup.entries.placeholder",
                  defaultMessage: "Paste your .env or type a key",
                })),
                (S[13] = C),
                (S[14] = m))
              : (m = S[14]),
            S[15] !== R ? ((p = (e) => R(e.currentTarget)), (S[15] = R), (S[16] = p)) : (p = S[16]),
            S[17] === Symbol.for("react.memo_cache_sentinel")
              ? ((f = () => {
                  L.current = !0
                }),
                (S[17] = f))
              : (f = S[17]),
            S[18] !== R
              ? ((h = (e) => {
                  ;((L.current = !1), R(e.currentTarget))
                }),
                (S[18] = R),
                (S[19] = h))
              : (h = S[19]),
            S[20] !== U || S[21] !== D
              ? ((v = (e) => {
                  "Enter" !== e.key ||
                    e.shiftKey ||
                    e.nativeEvent.isComposing ||
                    (e.preventDefault(), e.stopPropagation(), U(D))
                }),
                (S[20] = U),
                (S[21] = D),
                (S[22] = v))
              : (v = S[22]),
            S[23] !== T
              ? ((g = (e) => {
                  let t = e.clipboardData.getData("text/plain")
                  ;(t.includes("=") || t.includes("\n")) && (e.preventDefault(), T(t))
                }),
                (S[23] = T),
                (S[24] = g))
              : (g = S[24]),
            S[25] !== h ||
            S[26] !== v ||
            S[27] !== g ||
            S[28] !== u ||
            S[29] !== z ||
            S[30] !== H ||
            S[31] !== m ||
            S[32] !== p ||
            S[33] !== D
              ? ((x = (0, r.jsx)(o.TM, {
                  ref: O,
                  "aria-label": u,
                  "aria-invalid": z,
                  "aria-describedby": H,
                  autoComplete: "off",
                  autoFocus: !0,
                  focusIndicator: "border",
                  spellCheck: !1,
                  placeholder: m,
                  rows: 1,
                  value: D,
                  variant: "compact",
                  onChange: p,
                  onCompositionStart: f,
                  onCompositionEnd: h,
                  onKeyDown: v,
                  onPaste: g,
                })),
                (S[25] = h),
                (S[26] = v),
                (S[27] = g),
                (S[28] = u),
                (S[29] = z),
                (S[30] = H),
                (S[31] = m),
                (S[32] = p),
                (S[33] = D),
                (S[34] = x))
              : (x = S[34]),
            S[35] === Symbol.for("react.memo_cache_sentinel")
              ? ((b = (0, r.jsx)("div", { className: "w-8 shrink-0", "aria-hidden": !0 })), (S[35] = b))
              : (b = S[35]),
            S[36] !== x
              ? ((y = (0, r.jsxs)("div", { className: "flex gap-2", children: [x, b] })), (S[36] = x), (S[37] = y))
              : (y = S[37]),
            S[38] !== E || S[39] !== N
              ? ((j =
                  E?.ok === !1
                    ? (0, r.jsx)("p", {
                        id: N,
                        className: "text-sm text-danger",
                        role: "alert",
                        children: (0, r.jsx)(a.A, {
                          id: "environmentSetup.entries.invalid",
                          defaultMessage: "Line {line} is invalid or repeats an unavailable key; nothing was imported",
                          values: { line: E.line },
                        }),
                      })
                    : null),
                (S[38] = E),
                (S[39] = N),
                (S[40] = j))
              : (j = S[40]),
            S[41] !== y || S[42] !== j
              ? ((w = (0, r.jsxs)("div", { className: "flex flex-col gap-2", children: [y, j] })),
                (S[41] = y),
                (S[42] = j),
                (S[43] = w))
              : (w = S[43]),
            w
          )
        },
      },
    )
  },
  ECQF(e, t, n) {
    n.d(
      t,
      {},
      {
        d: function (e, t, n = [], r = []) {
          let i = e.trim(),
            l = /^[A-Za-z_][A-Za-z0-9_]*$/.test(i)
          if (l && (r.includes(i) || n.includes(i))) return { ok: !1, reason: "duplicate", line: 1 }
          let s = (l ? `${i}=` : e).split(/\r?\n/),
            a = new Map()
          for (let e = 0; e < s.length; e++) {
            let r = s[e].trim(),
              i = e + 1
            if ("" === r || r.startsWith("#") || r.startsWith(";")) continue
            let l = /^(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=(.*)$/.exec(r)
            if (null == l || l[1].length > t) return { ok: !1, reason: "malformed", line: i }
            let o = l[1]
            if (a.has(o) || n.includes(o)) return { ok: !1, reason: "duplicate", line: i }
            let d = l[2].trim(),
              c = d[0]
            if ('"' === c || "'" === c) {
              let t = 1
              for (; ; t++) {
                if (t >= d.length) {
                  if (++e >= s.length) return { ok: !1, reason: "malformed", line: i }
                  d += `
${s[e]}`
                }
                if ("\\" === d[t] && '"' === c) t++
                else if (d[t] === c) break
              }
              if (!/^\s*(?:#|$)/.test(d.slice(t + 1))) return { ok: !1, reason: "malformed", line: i }
              d = d.slice(1, t)
            } else d = d.replace(/\s#.*$/, "").trimEnd()
            a.set(o, d)
          }
          return { ok: !0, entries: a }
        },
      },
    )
  },
  KdHD(e, t, n) {
    var r = n("alUj"),
      i = n("niyd"),
      l = n("AApV"),
      s = n("VsZQ"),
      a = n("ygO2"),
      o = n("bVeK"),
      d = n("zLIa"),
      c = n("W857"),
      u = n("MVTZ"),
      m = n("JZp5"),
      p = n("iN9g")
    n.d(
      t,
      {},
      {
        b: function (e) {
          let t,
            n,
            f,
            h,
            v,
            g,
            x,
            b,
            y,
            j,
            w,
            S,
            k,
            A,
            M,
            _ = (0, i.c)(55),
            {
              keyInputRef: C,
              variable: N,
              keyError: D,
              valueError: P,
              configuration: E,
              disabled: I,
              runningThread: L,
              onChange: O,
              onDelete: U,
            } = e,
            T = void 0 !== L && L,
            R = (0, s.A)(),
            z = (0, l.useId)(),
            H = (void 0 !== I && I) || (T && null == E),
            $ = N.source ?? "environment"
          ;(_[0] !== O || _[1] !== N
            ? ((t = (e) =>
                O({
                  ...N,
                  source: e,
                  optional: "user_provided" === e,
                  value: "",
                  serverId: void 0,
                  origin: void 0,
                  personalSecret: void 0,
                  error: void 0,
                })),
              (_[0] = O),
              (_[1] = N),
              (_[2] = t))
            : (t = _[2]),
            _[3] !== H || _[4] !== $ || _[5] !== t || _[6] !== N.name
              ? ((n = (0, r.jsx)(u.w, { attached: !0, disabled: H, name: N.name, source: $, onChange: t })),
                (_[3] = H),
                (_[4] = $),
                (_[5] = t),
                (_[6] = N.name),
                (_[7] = n))
              : (n = _[7]))
          let V = n,
            F = N.name
          ;(_[8] !== R
            ? ((f = R.formatMessage({
                id: "environmentSetup.variables.editor.namePlaceholder",
                defaultMessage: "Key",
              })),
              (_[8] = R),
              (_[9] = f))
            : (f = _[9]),
            _[10] !== R
              ? ((h = R.formatMessage({
                  id: "environmentSetup.variables.editor.nameInput",
                  defaultMessage: "Variable key",
                })),
                (_[10] = R),
                (_[11] = h))
              : (h = _[11]))
          let q = null != D,
            K = null == D ? void 0 : `${z}-key`
          return (
            _[12] !== O || _[13] !== N
              ? ((v = (e) =>
                  O({
                    ...N,
                    name: e.target.value,
                    serverId: "user_provided" === N.source ? void 0 : N.serverId,
                    personalSecret: void 0,
                  })),
                (_[12] = O),
                (_[13] = N),
                (_[14] = v))
              : (v = _[14]),
            _[15] !== C || _[16] !== q || _[17] !== K || _[18] !== v || _[19] !== f || _[20] !== h || _[21] !== N.name
              ? ((g = (0, r.jsx)("div", {
                  className: "min-w-0 flex-1 basis-32",
                  children: (0, r.jsx)(d.pd, {
                    ref: C,
                    variant: "segmented",
                    placeholder: f,
                    "aria-label": h,
                    "aria-invalid": q,
                    "aria-describedby": K,
                    autoComplete: "off",
                    maxLength: 256,
                    value: N.name,
                    onChange: v,
                  }),
                })),
                (_[15] = C),
                (_[16] = q),
                (_[17] = K),
                (_[18] = v),
                (_[19] = f),
                (_[20] = h),
                (_[21] = N.name),
                (_[22] = g))
              : (g = _[22]),
            _[23] !== E ||
            _[24] !== z ||
            _[25] !== R ||
            _[26] !== O ||
            _[27] !== T ||
            _[28] !== V ||
            _[29] !== P ||
            _[30] !== N
              ? ((x = (0, r.jsx)("div", {
                  className: "min-w-0 flex-2 basis-64",
                  children:
                    "user_provided" === N.source
                      ? (0, r.jsx)(c.u, {
                          id: `${z}-value-input`,
                          scopeControl: V,
                          ariaLabel: R.formatMessage(
                            {
                              id: "restricted.environmentSetup.variables.batch.value",
                              defaultMessage: "Value for {name}",
                            },
                            { name: N.name },
                          ),
                          requireValue: T,
                          saved: null != N.personalSecret || (T && null != N.serverId),
                          configuration: E,
                          namespace: "not_sensitive",
                          name: N.name,
                          value: N.value,
                          invalid: null != P,
                          describedBy: null == P ? void 0 : `${z}-value`,
                          onChange: (e) => O({ ...N, value: e }),
                        })
                      : (0, r.jsx)(p.p, {
                          id: `${z}-value-input`,
                          scopeControl: V,
                          ariaLabel: R.formatMessage(
                            {
                              id: "restricted.environmentSetup.variables.batch.value",
                              defaultMessage: "Value for {name}",
                            },
                            { name: N.name },
                          ),
                          hasSavedValue: null != N.serverId,
                          value: N.value,
                          ariaInvalid: null != P,
                          ariaDescribedBy: null == P ? void 0 : `${z}-value`,
                          onChange: (e) => O({ ...N, value: e }),
                        }),
                })),
                (_[23] = E),
                (_[24] = z),
                (_[25] = R),
                (_[26] = O),
                (_[27] = T),
                (_[28] = V),
                (_[29] = P),
                (_[30] = N),
                (_[31] = x))
              : (x = _[31]),
            _[32] !== g || _[33] !== x
              ? ((b = (0, r.jsxs)("div", {
                  className: "flex min-w-0 flex-1 flex-wrap items-start gap-2",
                  children: [g, x],
                })),
                (_[32] = g),
                (_[33] = x),
                (_[34] = b))
              : (b = _[34]),
            _[35] !== R
              ? ((y = R.formatMessage({
                  id: "restricted.environmentSetup.variables.delete",
                  defaultMessage: "Delete variable",
                })),
                (_[35] = R),
                (_[36] = y))
              : (y = _[36]),
            _[37] === Symbol.for("react.memo_cache_sentinel")
              ? ((j = (0, r.jsx)(o.cSG, {})), (_[37] = j))
              : (j = _[37]),
            _[38] !== U || _[39] !== y
              ? ((w = (0, r.jsx)("div", {
                  className: "flex h-10 w-8 shrink-0 items-center justify-center",
                  children: (0, r.jsx)(a.$, { "aria-label": y, color: "ghost", size: "icon", onClick: U, children: j }),
                })),
                (_[38] = U),
                (_[39] = y),
                (_[40] = w))
              : (w = _[40]),
            _[41] !== b || _[42] !== w
              ? ((S = (0, r.jsxs)("div", { className: "flex min-w-0 items-start gap-2", children: [b, w] })),
                (_[41] = b),
                (_[42] = w),
                (_[43] = S))
              : (S = _[43]),
            _[44] !== z || _[45] !== D
              ? ((k =
                  null == D
                    ? null
                    : (0, r.jsx)("p", {
                        id: `${z}-key`,
                        className: "text-sm text-danger",
                        role: "alert",
                        children: (0, r.jsx)(m.P, { error: D }),
                      })),
                (_[44] = z),
                (_[45] = D),
                (_[46] = k))
              : (k = _[46]),
            _[47] !== z || _[48] !== P
              ? ((A =
                  null == P
                    ? null
                    : (0, r.jsx)("p", {
                        id: `${z}-value`,
                        className: "text-sm text-danger",
                        role: "alert",
                        children: (0, r.jsx)(m.P, { error: P }),
                      })),
                (_[47] = z),
                (_[48] = P),
                (_[49] = A))
              : (A = _[49]),
            _[50] !== S || _[51] !== k || _[52] !== A || _[53] !== N.name
              ? ((M = (0, r.jsxs)("div", {
                  className: "flex min-w-0 flex-col gap-2",
                  "aria-label": F,
                  role: "group",
                  children: [S, k, A],
                })),
                (_[50] = S),
                (_[51] = k),
                (_[52] = A),
                (_[53] = N.name),
                (_[54] = M))
              : (M = _[54]),
            M
          )
        },
      },
    )
  },
  vw1I(e, t, n) {
    n.d(t, { W: () => z })
    var r = n("alUj"),
      i = n("niyd"),
      l = n("on57"),
      s = n("fo2r"),
      a = n("AApV"),
      o = n("VsZQ"),
      d = n("Uokk"),
      c = n("SPnB"),
      u = n("bVeK"),
      m = n("BSnr"),
      p = n("AWNZ"),
      f = n("ZEx5"),
      h = n("NxjN"),
      v = n("rQvE"),
      g = n("jf0i"),
      x = n("K489"),
      b = n("NySd"),
      y = n("ygO2"),
      j = n("PD37"),
      w = n("fUne"),
      S = n("mUDD"),
      k = n("kFKz"),
      A = n("ZRUt"),
      M = n("qoby"),
      _ = n("ECQF"),
      C = n("KdHD"),
      N = n("zft3")
    function D(e) {
      let t,
        n,
        l,
        s,
        o,
        c,
        u,
        m,
        p,
        f,
        h,
        v,
        g,
        x,
        D,
        R,
        z,
        H,
        $,
        V,
        F,
        q,
        K,
        B,
        W,
        Z,
        Q,
        G,
        Y,
        X,
        J = (0, i.c)(86),
        {
          initialVariables: ee,
          unavailableNames: et,
          hasConflict: en,
          configuration: er,
          runningThread: ei,
          onClose: el,
          onSave: es,
        } = e,
        ea = void 0 !== en && en,
        eo = void 0 === er ? null : er,
        ed = void 0 !== ei && ei
      J[0] !== ee
        ? ((t = () => (ee.length > 0 ? ee.map(T) : [{ id: 0, variable: { name: "", value: "", optional: !1 } }])),
          (J[0] = ee),
          (J[1] = t))
        : (t = J[1])
      let [ec, eu] = (0, a.useState)(t),
        [em, ep] = (0, a.useState)(null),
        [ef, eh] = (0, a.useState)(!1),
        [ev, eg] = (0, a.useState)(!1),
        ex = (0, a.useRef)(null),
        eb = (0, a.useRef)(0),
        ey = (0, a.useRef)(0),
        [ej, ew] = (0, a.useState)(!1),
        [eS, ek] = (0, a.useState)(!1),
        [eA, eM] = (0, a.useState)(null)
      if (J[2] !== ee || J[3] !== ec || J[4] !== et) {
        let e, t
        ;(J[9] !== ee.length
          ? ((e = (e) => {
              let { id: t, variable: n } = e
              return t < ee.length || n.name.length > 0 || n.value.length > 0 || "user_provided" === n.source
            }),
            (J[9] = ee.length),
            (J[10] = e))
          : (e = J[10]),
          (o = (n = ec.filter(e)).map(U)),
          J[11] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, r.jsx)(d.A, {
                id: "restricted.environmentSetup.variables.batch.title",
                defaultMessage: "Manage environment variables",
              })),
              (J[11] = t))
            : (t = J[11]),
          (s = t),
          (l = new Map(
            n.map((e, t) => {
              let { id: n, variable: r } = e
              return [
                n,
                {
                  key: (0, N.Ow)(r.name, [...et, ...o.filter((e, n) => n !== t).map(O)]),
                  value: ee.includes(r) ? null : (0, N.Ym)(r.value, null != r.serverId, "user_provided" === r.source),
                },
              ]
            }),
          )),
          (J[2] = ee),
          (J[3] = ec),
          (J[4] = et),
          (J[5] = n),
          (J[6] = l),
          (J[7] = s),
          (J[8] = o))
      } else ((n = J[5]), (l = J[6]), (s = J[7]), (o = J[8]))
      let e_ = l
      J[12] !== ea
        ? ((c = function (e) {
            ;(0, b.aA)(e.dataTransfer) &&
              (e.preventDefault(),
              e.stopPropagation(),
              (e.dataTransfer.dropEffect = ea ? "none" : "copy"),
              "dragenter" === e.type && (eb.current = eb.current + 1),
              ew(!ea))
          }),
          (J[12] = ea),
          (J[13] = c))
        : (c = J[13])
      let eC = c
      J[14] !== ea
        ? ((u = async function (e) {
            if (!(0, b.aA)(e.dataTransfer)) return
            ;(e.preventDefault(), e.stopPropagation(), (eb.current = 0), ew(!1))
            let t = (ey.current = ey.current + 1)
            if ((ek(!1), ea)) return
            let n = (0, k.p)(e.dataTransfer)
            if (1 !== n.length || n[0].isDirectory || !/^(?:\.env(?:\..+)?|.+\.env)$/i.test(n[0].file.name))
              return void eM("unsupported")
            let r = e.currentTarget
            ;(eM(null), ek(!0))
            let i = await n[0].file.text().catch(L)
            if (r.isConnected && ey.current === t) {
              if ((ek(!1), null == i)) return void eM("read")
              ex.current?.importText(i)
            }
          }),
          (J[14] = ea),
          (J[15] = u))
        : (u = J[15])
      let eN = u
      ;(J[16] === Symbol.for("react.memo_cache_sentinel")
        ? ((m = (e) => {
            ;(0, b.aA)(e.dataTransfer) &&
              (e.stopPropagation(),
              (eb.current = Math.max(0, eb.current - 1)),
              (0 === eb.current || (e.relatedTarget instanceof Node && !e.currentTarget.contains(e.relatedTarget))) &&
                ((eb.current = 0), ew(!1)))
          }),
          (J[16] = m))
        : (m = J[16]),
        J[17] !== eN ? ((p = (e) => void eN(e)), (J[17] = eN), (J[18] = p)) : (p = J[18]),
        J[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = () => {
              ;((eb.current = 0), ew(!1))
            }),
            (J[19] = f))
          : (f = J[19]),
        J[20] !== eC || J[21] !== p
          ? ((h = { onDragEnter: eC, onDragOver: eC, onDragLeave: m, onDrop: p, onDragEnd: f }),
            (J[20] = eC),
            (J[21] = p),
            (J[22] = h))
          : (h = J[22]),
        J[23] !== el
          ? ((v = (e) => {
              e || el()
            }),
            (J[23] = el),
            (J[24] = v))
          : (v = J[24]))
      let eD = !ed
      ;(J[25] !== e_ || J[26] !== ea || J[27] !== ef || J[28] !== eS || J[29] !== es || J[30] !== o
        ? ((g = (e) => {
            ;(e.preventDefault(), e.stopPropagation(), eg(!0), !ea && !eS && !ef && [...e_.values()].every(I) && es(o))
          }),
          (J[25] = e_),
          (J[26] = ea),
          (J[27] = ef),
          (J[28] = eS),
          (J[29] = es),
          (J[30] = o),
          (J[31] = g))
        : (g = J[31]),
        J[32] !== s
          ? ((x = (0, r.jsx)(w.L3, { className: "sr-only", children: s })), (J[32] = s), (J[33] = x))
          : (x = J[33]),
        J[34] !== s
          ? ((D = (0, r.jsx)(S.OO, { className: "shrink-0", children: (0, r.jsx)(S.c7, { title: s }) })),
            (J[34] = s),
            (J[35] = D))
          : (D = J[35]),
        J[36] !== eo || J[37] !== e_ || J[38] !== em || J[39] !== ec || J[40] !== ed || J[41] !== ev
          ? ((R =
              ec.length > 0
                ? (0, r.jsx)("div", {
                    className: "flex flex-col gap-3",
                    children: ec.map((e) => {
                      let { id: t, variable: n } = e
                      return (0, r.jsx)(
                        C.b,
                        {
                          runningThread: ed,
                          keyInputRef: em?.id === t ? em.ref : void 0,
                          configuration: eo,
                          variable: n,
                          keyError: ev ? (e_.get(t)?.key ?? null) : null,
                          valueError: ev ? (e_.get(t)?.value ?? null) : null,
                          onChange: (e) => eu(ec.map((n) => (n.id === t ? { id: t, variable: e } : n))),
                          onDelete: () => eu(ec.filter((e) => e.id !== t)),
                        },
                        t,
                      )
                    }),
                  })
                : null),
            (J[36] = eo),
            (J[37] = e_),
            (J[38] = em),
            (J[39] = ec),
            (J[40] = ed),
            (J[41] = ev),
            (J[42] = R))
          : (R = J[42]),
        J[43] !== n || J[44] !== ec
          ? ((z = (e, t) => {
              let r = Math.max(-1, ...ec.map(E)) + 1
              ;(eu([...n, { id: r, variable: { name: e, value: "", optional: !1 } }]), ep({ id: r, ref: t }))
            }),
            (J[43] = n),
            (J[44] = ec),
            (J[45] = z))
          : (z = J[45]),
        J[46] !== n || J[47] !== ec || J[48] !== et || J[49] !== o
          ? ((H = (e) => {
              eM(null)
              let t = (function (e, t, n) {
                let r = (0, _.d)(
                  t,
                  256,
                  [...n, ...e.filter((t, n) => e.some((e, r) => n !== r && e.name === t.name)).map(({ name: e }) => e)],
                  e.map(({ name: e }) => e),
                )
                if (!r.ok) return r
                let { entries: i } = r,
                  l = e.map((e) => {
                    let t = i.get(e.name)
                    return (i.delete(e.name), void 0 === t ? e : { ...e, value: t })
                  })
                for (let [e, t] of i) l.push({ name: e, value: t, optional: !1 })
                return { ok: !0, variables: l }
              })(o, e, et)
              if (t.ok) {
                ep(null)
                let e = Math.max(-1, ...ec.map(P)) + 1
                eu(t.variables.map((t, r) => ({ id: n[r]?.id ?? e + r, variable: t })))
              }
              return t
            }),
            (J[46] = n),
            (J[47] = ec),
            (J[48] = et),
            (J[49] = o),
            (J[50] = H))
          : (H = J[50]),
        J[51] !== z || J[52] !== H
          ? (($ = (0, r.jsx)(M.Y, { ref: ex, onAddKey: z, onPendingChange: eh, onImport: H })),
            (J[51] = z),
            (J[52] = H),
            (J[53] = $))
          : ($ = J[53]),
        J[54] !== eA
          ? ((V =
              null != eA
                ? (0, r.jsx)("p", {
                    className: "text-sm text-danger",
                    role: "alert",
                    children:
                      "unsupported" === eA
                        ? (0, r.jsx)(d.A, {
                            id: "environmentSetup.variables.fileDrop.unsupported",
                            defaultMessage: "Drop one .env file at a time",
                          })
                        : (0, r.jsx)(d.A, {
                            id: "environmentSetup.variables.fileDrop.readFailed",
                            defaultMessage: "Could not read this file. Try again or paste its contents",
                          }),
                  })
                : null),
            (J[54] = eA),
            (J[55] = V))
          : (V = J[55]),
        J[56] !== ea ? ((F = ea ? (0, r.jsx)(A.A, {}) : null), (J[56] = ea), (J[57] = F)) : (F = J[57]),
        J[58] !== R || J[59] !== $ || J[60] !== V || J[61] !== F
          ? ((q = (0, r.jsxs)(S.OO, { className: "min-h-0 gap-4 overflow-y-auto", children: [R, $, V, F] })),
            (J[58] = R),
            (J[59] = $),
            (J[60] = V),
            (J[61] = F),
            (J[62] = q))
          : (q = J[62]),
        J[63] === Symbol.for("react.memo_cache_sentinel")
          ? ((K = (0, r.jsx)(d.A, {
              id: "restricted.environmentSetup.variables.batch.cancel",
              defaultMessage: "Cancel",
            })),
            (J[63] = K))
          : (K = J[63]),
        J[64] !== el
          ? ((B = (0, r.jsx)(y.$, { className: "me-auto", color: "secondary", onClick: el, children: K })),
            (J[64] = el),
            (J[65] = B))
          : (B = J[65]))
      let eP = ea || ef || eS
      return (
        J[66] === Symbol.for("react.memo_cache_sentinel")
          ? ((W = (0, r.jsx)(d.A, { id: "restricted.environmentSetup.variables.save", defaultMessage: "Save" })),
            (J[66] = W))
          : (W = J[66]),
        J[67] !== eP
          ? ((Z = (0, r.jsx)(y.$, { color: "primary", disabled: eP, type: "submit", children: W })),
            (J[67] = eP),
            (J[68] = Z))
          : (Z = J[68]),
        J[69] !== B || J[70] !== Z
          ? ((Q = (0, r.jsx)(S.OO, { className: "shrink-0", children: (0, r.jsxs)(S.Es, { children: [B, Z] }) })),
            (J[69] = B),
            (J[70] = Z),
            (J[71] = Q))
          : (Q = J[71]),
        J[72] !== eD || J[73] !== g || J[74] !== x || J[75] !== D || J[76] !== q || J[77] !== Q
          ? ((G = (0, r.jsxs)(S.R4, {
              as: "form",
              noValidate: eD,
              className: "max-h-[calc(100dvh/var(--codex-window-zoom)-2rem)] overflow-hidden",
              onSubmit: g,
              children: [x, D, q, Q],
            })),
            (J[72] = eD),
            (J[73] = g),
            (J[74] = x),
            (J[75] = D),
            (J[76] = q),
            (J[77] = Q),
            (J[78] = G))
          : (G = J[78]),
        J[79] !== ej
          ? ((Y = ej
              ? (0, r.jsx)(j.D, {
                  tone: "neutral",
                  inert: !0,
                  children: (0, r.jsx)(d.A, {
                    id: "environmentSetup.variables.fileDrop.prompt",
                    defaultMessage: "Drop .env to import variables",
                  }),
                })
              : null),
            (J[79] = ej),
            (J[80] = Y))
          : (Y = J[80]),
        J[81] !== h || J[82] !== v || J[83] !== G || J[84] !== Y
          ? ((X = (0, r.jsxs)(w.lG, { open: !0, size: "xxwide", contentProps: h, onOpenChange: v, children: [G, Y] })),
            (J[81] = h),
            (J[82] = v),
            (J[83] = G),
            (J[84] = Y),
            (J[85] = X))
          : (X = J[85]),
        X
      )
    }
    function P(e) {
      let { id: t } = e
      return t
    }
    function E(e) {
      return e.id
    }
    function I(e) {
      let { key: t, value: n } = e
      return null == t && null == n
    }
    function L() {
      return null
    }
    function O(e) {
      let { name: t } = e
      return t
    }
    function U(e) {
      let { variable: t } = e
      return t
    }
    function T(e, t) {
      return { id: t, variable: e }
    }
    var R = n("Q00z")
    function z(e) {
      let t,
        n,
        l,
        s,
        c,
        x,
        b,
        y,
        j,
        w,
        S = (0, i.c)(36),
        {
          config: k,
          configuration: A,
          variables: M,
          conflictRows: _,
          issues: C,
          unavailableNames: N,
          isReadOnly: P,
          readOnlyTooltip: E,
          onChange: I,
          showHeading: L,
          runningThread: O,
        } = e,
        U = void 0 === L || L,
        T = void 0 !== O && O,
        R = (0, o.A)(),
        [z, F] = (0, a.useState)(null)
      ;(P && null != z && F(null),
        S[0] !== R
          ? ((t = R.formatMessage({
              id: "environmentSetup.variables.manageLabel",
              defaultMessage: "Manage environment variables",
            })),
            (S[0] = R),
            (S[1] = t))
          : (t = S[1]))
      let q = P ? E : null
      return (
        S[2] !== k || S[3] !== M
          ? ((n = () => F({ config: k, variables: M })), (S[2] = k), (S[3] = M), (S[4] = n))
          : (n = S[4]),
        S[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, r.jsx)(d.A, { id: "environmentSetup.variables.manage", defaultMessage: "Manage" })), (S[5] = l))
          : (l = S[5]),
        S[6] !== P || S[7] !== t || S[8] !== q || S[9] !== n
          ? ((s = (0, r.jsx)(h.F, {
              "aria-label": t,
              color: "secondary",
              disabled: P,
              tooltipContent: q,
              size: "settingsAction",
              onClick: n,
              children: l,
            })),
            (S[6] = P),
            (S[7] = t),
            (S[8] = q),
            (S[9] = n),
            (S[10] = s))
          : (s = S[10]),
        S[11] !== U
          ? ((c = U
              ? (0, r.jsx)(d.A, {
                  id: "restricted.environmentSetup.variables.title",
                  defaultMessage: "Environment variables",
                })
              : null),
            (S[11] = U),
            (S[12] = c))
          : (c = S[12]),
        S[13] !== s || S[14] !== c
          ? ((x = (0, r.jsx)(m.X.Header, { actions: s, size: "base", spacing: "compact", title: c })),
            (S[13] = s),
            (S[14] = c),
            (S[15] = x))
          : (x = S[15]),
        S[16] !== k || S[17] !== _ || S[18] !== P || S[19] !== C || S[20] !== E || S[21] !== M
          ? ((b =
              0 !== M.length || _?.size
                ? (0, g.i)(
                    M,
                    $,
                    (e) =>
                      (0, r.jsx)(
                        V,
                        {
                          variable: e,
                          issue: C.find((t) => {
                            let { field: n } = t
                            return n === `variable-${e.name}`
                          }),
                          isReadOnly: P,
                          readOnlyTooltip: E,
                          onEdit: () => F({ config: k, variables: M }),
                        },
                        e.name,
                      ),
                    _,
                  )
                : (0, r.jsx)(p.ic, {
                    variant: "featured",
                    size: "compact",
                    control: null,
                    icon: (0, r.jsx)(u.iNn, { className: "text-secondary" }),
                    label: (0, r.jsx)(d.A, {
                      id: "restricted.environmentSetup.variables.empty",
                      defaultMessage: "No environment variables added",
                    }),
                  })),
            (S[16] = k),
            (S[17] = _),
            (S[18] = P),
            (S[19] = C),
            (S[20] = E),
            (S[21] = M),
            (S[22] = b))
          : (b = S[22]),
        S[23] !== b
          ? ((y = (0, r.jsx)(m.X.Content, { children: (0, r.jsx)(f.t, { children: b }) })), (S[23] = b), (S[24] = y))
          : (y = S[24]),
        S[25] !== k || S[26] !== A || S[27] !== z || S[28] !== I || S[29] !== T || S[30] !== N
          ? ((j =
              null == z
                ? null
                : (0, r.jsx)(D, {
                    runningThread: T,
                    configuration: A,
                    initialVariables: z.variables,
                    unavailableNames: N,
                    hasConflict: (0, v.p)(k, z.config),
                    onClose: () => F(null),
                    onSave: (e) => {
                      ;(I(
                        e,
                        z.variables
                          .filter((t) => {
                            let { name: n } = t
                            return !e.some((e) => e.name === n)
                          })
                          .map(H),
                      ),
                        F(null))
                    },
                  })),
            (S[25] = k),
            (S[26] = A),
            (S[27] = z),
            (S[28] = I),
            (S[29] = T),
            (S[30] = N),
            (S[31] = j))
          : (j = S[31]),
        S[32] !== y || S[33] !== j || S[34] !== x
          ? ((w = (0, r.jsxs)("section", {
              className: "flex flex-col",
              "data-environment-section": "variables",
              children: [x, y, j],
            })),
            (S[32] = y),
            (S[33] = j),
            (S[34] = x),
            (S[35] = w))
          : (w = S[35]),
        w
      )
    }
    function H(e) {
      let { name: t } = e
      return t
    }
    function $(e) {
      return e.name
    }
    function V(e) {
      let t,
        n,
        a,
        m,
        f,
        v,
        g,
        b = (0, i.c)(28),
        { variable: y, issue: j, isReadOnly: w, readOnlyTooltip: S, onEdit: k } = e,
        A = (0, o.A)(),
        M = (0, s.Ul)(c.chatGptAuthenticatedAccountId$),
        _ = (0, s.Ul)(c.chatGptAuthenticatedUserId$),
        C = y.serverId ?? ""
      b[0] !== M || b[1] !== C || b[2] !== _
        ? ((t = { accountId: M, userId: _, id: C }), (b[0] = M), (b[1] = C), (b[2] = _), (b[3] = t))
        : (t = b[3])
      let N = (0, s._U)(R.du, t),
        D = "user_provided" !== y.source && null == y.serverId && !y.value && !N && null == y.error
      return (
        b[4] !== D || b[5] !== N || b[6] !== y.error || b[7] !== y.source || b[8] !== y.value
          ? ((n = (0, r.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
            })),
            "user_provided" === y.source
              ? (n = (0, r.jsx)(d.A, {
                  id: "restricted.environmentSetup.variables.source.userProvided",
                  defaultMessage: "User-provided",
                }))
              : y.value || N || null == y.error
                ? D &&
                  (n = (0, r.jsx)(d.A, {
                    id: "restricted.environmentSetup.variables.missing",
                    defaultMessage: "Missing",
                  }))
                : (n = (0, r.jsx)(d.A, {
                    id: "restricted.environmentSetup.variables.unavailable",
                    defaultMessage: "Unavailable",
                  })),
            (b[4] = D),
            (b[5] = N),
            (b[6] = y.error),
            (b[7] = y.source),
            (b[8] = y.value),
            (b[9] = n))
          : (n = b[9]),
        b[10] === Symbol.for("react.memo_cache_sentinel") ? ((a = (0, r.jsx)(u.iNn, {})), (b[10] = a)) : (a = b[10]),
        b[11] !== y.name
          ? ((m = (0, r.jsx)("span", { className: "block truncate", children: y.name })), (b[11] = y.name), (b[12] = m))
          : (m = b[12]),
        b[13] !== j
          ? ((f = null == j ? void 0 : (0, r.jsx)(x.o, { issue: j })), (b[13] = j), (b[14] = f))
          : (f = b[14]),
        b[15] !== A ||
        b[16] !== D ||
        b[17] !== w ||
        b[18] !== j ||
        b[19] !== k ||
        b[20] !== S ||
        b[21] !== n ||
        b[22] !== y.name
          ? ((v = (e) =>
              (0, r.jsxs)(r.Fragment, {
                children: [
                  (0, r.jsx)("span", {
                    className: (0, l.A)("text-base select-none", D ? "text-danger" : "text-secondary"),
                    children: n,
                  }),
                  (0, r.jsx)(h.F, {
                    "aria-describedby": e["aria-describedby"],
                    "data-environment-invalid": null != j,
                    "aria-label": A.formatMessage(
                      { id: "restricted.environmentSetup.variables.edit", defaultMessage: "Edit {name}" },
                      { name: y.name },
                    ),
                    color: "ghost",
                    disabled: w,
                    tooltipContent: w ? S : null,
                    size: "icon",
                    onClick: k,
                    children: (0, r.jsx)(u.Npl, {}),
                  }),
                ],
              })),
            (b[15] = A),
            (b[16] = D),
            (b[17] = w),
            (b[18] = j),
            (b[19] = k),
            (b[20] = S),
            (b[21] = n),
            (b[22] = y.name),
            (b[23] = v))
          : (v = b[23]),
        b[24] !== m || b[25] !== f || b[26] !== v
          ? ((g = (0, r.jsx)(p.ic, {
              variant: "featured",
              size: "compact",
              icon: a,
              label: m,
              description: f,
              control: v,
            })),
            (b[24] = m),
            (b[25] = f),
            (b[26] = v),
            (b[27] = g))
          : (g = b[27]),
        g
      )
    }
  },
  JZp5(e, t, n) {
    var r = n("alUj"),
      i = n("niyd"),
      l = n("H5Qk"),
      s = n("Uokk")
    let a = (0, l.YK)({
      "missing-key": { id: "restricted.environmentSetup.variables.missingKey", defaultMessage: "Enter a key" },
      "invalid-key": {
        id: "restricted.environmentSetup.variables.invalidKey",
        defaultMessage:
          "Start the key with a letter or underscore, then use only letters, numbers or underscores (up to 256 characters)",
      },
      "reserved-key": {
        id: "restricted.environmentSetup.variables.reservedKey",
        defaultMessage: "This key is reserved by the platform. Choose a different key",
      },
      duplicate: {
        id: "restricted.environmentSetup.variables.duplicate",
        defaultMessage: "This key is already used by another variable or proxy secret",
      },
      "missing-value": {
        id: "restricted.environmentSetup.variables.missingValue",
        defaultMessage: "Enter a value; leave it blank only to keep an existing saved value",
      },
      "invalid-value": {
        id: "restricted.environmentSetup.variables.invalidValue",
        defaultMessage: "Remove null characters from the value",
      },
    })
    n.d(
      t,
      {},
      {
        P: function (e) {
          let t,
            n = (0, i.c)(2),
            { error: l } = e,
            o = a[l]
          return (n[0] !== o ? ((t = (0, r.jsx)(s.A, { ...o })), (n[0] = o), (n[1] = t)) : (t = n[1]), t)
        },
        Z: function (e) {
          let t,
            n = (0, i.c)(2),
            { name: l } = e
          return (
            n[0] !== l
              ? ((t = (0, r.jsx)(s.A, {
                  id: "restricted.environmentSetup.variables.invalidSavedKey",
                  defaultMessage:
                    "Couldn\u2019t save environment variable \u201C{name}\u201D. Choose a valid, non-reserved key that isn\u2019t used by another variable or proxy secret",
                  values: { name: l },
                })),
                (n[0] = l),
                (n[1] = t))
              : (t = n[1]),
            t
          )
        },
      },
    )
  },
  iN9g(e, t, n) {
    var r = n("alUj"),
      i = n("niyd"),
      l = n("AApV"),
      s = n("VsZQ"),
      a = n("zLIa")
    n.d(
      t,
      {},
      {
        p: function (e) {
          let t,
            n,
            o,
            d,
            c,
            u,
            m = (0, i.c)(30),
            {
              id: p,
              ariaLabel: f,
              ariaInvalid: h,
              ariaDescribedBy: v,
              onFocus: g,
              onBlur: x,
              hasSavedValue: b,
              optional: y,
              required: j,
              value: w,
              onChange: S,
              scopeControl: k,
            } = e,
            A = void 0 !== j && j,
            M = (0, s.A)(),
            [_, C] = (0, l.useState)(!1)
          m[0] !== w ? ((t = w.includes("\n")), (m[0] = w), (m[1] = t)) : (t = m[1])
          let [N, D] = (0, l.useState)(t)
          ;(!N && w.includes("\n") && D(!0),
            m[2] !== M
              ? ((n = M.formatMessage({ id: "environmentSetup.variables.valuePlaceholder", defaultMessage: "Value" })),
                (m[2] = M),
                (m[3] = n))
              : (n = m[3]))
          let P = n
          if (b) {
            let e
            ;(m[4] !== _ || m[5] !== M
              ? ((e = _
                  ? M.formatMessage({
                      id: "restricted.environmentSetup.variables.keepValue",
                      defaultMessage: "Leave blank to keep saved value",
                    })
                  : "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"),
                (m[4] = _),
                (m[5] = M),
                (m[6] = e))
              : (e = m[6]),
              (P = e))
          } else if (void 0 !== y && y) {
            let e
            ;(m[7] !== M
              ? ((e = M.formatMessage({
                  id: "environmentSetup.secret.optionalValue",
                  defaultMessage: "Your value (optional)",
                })),
                (m[7] = M),
                (m[8] = e))
              : (e = m[8]),
              (P = e))
          }
          ;(m[9] !== g
            ? ((o = () => {
                ;(C(!0), g?.())
              }),
              (m[9] = g),
              (m[10] = o))
            : (o = m[10]),
            m[11] !== x
              ? ((d = () => {
                  ;(C(!1), x?.())
                }),
                (m[11] = x),
                (m[12] = d))
              : (d = m[12]),
            m[13] !== v ||
            m[14] !== h ||
            m[15] !== f ||
            m[16] !== p ||
            m[17] !== P ||
            m[18] !== A ||
            m[19] !== o ||
            m[20] !== d ||
            m[21] !== w
              ? ((c = {
                  id: p,
                  "aria-label": f,
                  "aria-invalid": h,
                  "aria-describedby": v,
                  required: A,
                  autoComplete: "off",
                  spellCheck: !1,
                  value: w,
                  placeholder: P,
                  onFocus: o,
                  onBlur: d,
                }),
                (m[13] = v),
                (m[14] = h),
                (m[15] = f),
                (m[16] = p),
                (m[17] = P),
                (m[18] = A),
                (m[19] = o),
                (m[20] = d),
                (m[21] = w),
                (m[22] = c))
              : (c = m[22]))
          let E = c
          return (
            m[23] !== _ || m[24] !== N || m[25] !== S || m[26] !== E || m[27] !== k || m[28] !== w
              ? ((u = N
                  ? (0, r.jsx)(a.TM, {
                      ...E,
                      autoFocus: _,
                      rows: 3,
                      variant: "segmented",
                      trailingControl: k,
                      onChange: (e) => S(e.target.value),
                    })
                  : (0, r.jsx)(a.pd, {
                      ...E,
                      variant: "segmented",
                      trailingControl: k,
                      onChange: (e) => S(e.target.value),
                      onPaste: (e) => {
                        let t = e.clipboardData.getData("text/plain")
                        if (t.includes("\n")) {
                          e.preventDefault()
                          let n = e.currentTarget
                          S(w.slice(0, n.selectionStart ?? 0) + t + w.slice(n.selectionEnd ?? w.length))
                        }
                      },
                    })),
                (m[23] = _),
                (m[24] = N),
                (m[25] = S),
                (m[26] = E),
                (m[27] = k),
                (m[28] = w),
                (m[29] = u))
              : (u = m[29]),
            u
          )
        },
      },
    )
  },
  jmoh(e, t, n) {
    var r = n("alUj"),
      i = n("niyd"),
      l = n("fo2r"),
      s = n("VrVA"),
      a = n("AApV"),
      o = n("VsZQ"),
      d = n("Uokk"),
      c = n("ygO2"),
      u = n("fUne"),
      m = n("mUDD"),
      p = n("bVeK"),
      f = n("F0xz"),
      h = n("AWNZ"),
      v = n("ZEx5"),
      g = n("yvV6"),
      x = n("WeBv"),
      b = n("ZEpF")
    function y(e) {
      let t,
        n,
        l,
        b,
        y,
        j,
        w,
        S,
        k,
        A,
        M = (0, i.c)(46),
        { httpEnabled: _, sshEnabled: C, disabled: N, portals: D, running: P, onChange: E } = e,
        I = (0, o.A)(),
        [L, O] = (0, a.useState)(null),
        [U, T] = (0, a.useState)("")
      M[0] !== P
        ? ((t = function (e) {
            return !0 === P && (22 === e || 8082 === e)
          }),
          (M[0] = P),
          (M[1] = t))
        : (t = M[1])
      let R = t
      M[2] !== D?.ssh || M[3] !== P
        ? ((n = function (e) {
            let t = Number(e)
            return !(P && 8082 === t) && /^\d+$/.test(e) && s.ss.safeParse({ ssh: D?.ssh, http_ports: [t] }).success
              ? t
              : null
          }),
          (M[2] = D?.ssh),
          (M[3] = P),
          (M[4] = n))
        : (n = M[4])
      let z = n
      M[5] !== L || M[6] !== z
        ? ((l = function (e) {
            return (0, x.U)(L ?? [], e, z)
          }),
          (M[5] = L),
          (M[6] = z),
          (M[7] = l))
        : (l = M[7])
      let H = l
      if (M[8] !== H || M[9] !== D || M[10] !== P || M[11] !== U) {
        let { entries: e, rejected: t } = H([U])
        ;((b = t),
          (y = (P ? s.$b : s.ss).safeParse({ ...D, http_ports: e })),
          (M[8] = H),
          (M[9] = D),
          (M[10] = P),
          (M[11] = U),
          (M[12] = b),
          (M[13] = y))
      } else ((b = M[12]), (y = M[13]))
      let $ = y,
        V = $.success && 0 === b.length
      return (
        M[14] !== N || M[15] !== I || M[16] !== E || M[17] !== D || M[18] !== P || M[19] !== C
          ? ((j =
              C &&
              (0, r.jsx)(h.ic, {
                className: "select-none",
                controlSizing: "content",
                variant: "featured",
                size: "compact",
                label: (0, r.jsx)(d.A, { id: "environmentSetup.ssh.title", defaultMessage: "SSH access" }),
                description: P
                  ? (0, r.jsx)(d.A, {
                      id: "threadEnvironment.portals.live",
                      defaultMessage: "Connect from a terminal or editor. Existing access can continue with SSH off.",
                    })
                  : (0, r.jsx)(d.A, {
                      id: "environmentSetup.ssh.description",
                      defaultMessage: "Connect from a terminal or editor. Changes apply to new runtimes.",
                    }),
                control: (0, r.jsx)(f.l, {
                  ariaLabel: I.formatMessage({ id: "environmentSetup.ssh.title", defaultMessage: "SSH access" }),
                  checked: D?.ssh === !0,
                  disabled: N || (!0 === P && D?.http_ports?.includes(22) === !0),
                  onChange: (e) => E({ ...D, ssh: e }),
                }),
              })),
            (M[14] = N),
            (M[15] = I),
            (M[16] = E),
            (M[17] = D),
            (M[18] = P),
            (M[19] = C),
            (M[20] = j))
          : (j = M[20]),
        M[21] !== N || M[22] !== _ || M[23] !== I || M[24] !== D
          ? ((w =
              _ &&
              (0, r.jsx)(h.ic, {
                controlSizing: "content",
                variant: "featured",
                size: "compact",
                label: (0, r.jsx)(d.A, { id: "environmentSetup.httpPortals.title", defaultMessage: "HTTP Previews" }),
                control: (0, r.jsx)(c.$, {
                  "aria-label": I.formatMessage({
                    id: "environmentSetup.httpPortals.edit",
                    defaultMessage: "Edit HTTP Preview ports",
                  }),
                  color: "ghost",
                  size: "icon",
                  disabled: N,
                  onClick: () => {
                    ;(O(D?.http_ports ?? []), T(""))
                  },
                  children: (0, r.jsx)(p.Npl, {}),
                }),
                description: D?.http_ports?.length
                  ? D.http_ports.join(", ")
                  : (0, r.jsx)(d.A, { id: "environmentSetup.httpPortals.empty", defaultMessage: "No HTTP ports" }),
              })),
            (M[21] = N),
            (M[22] = _),
            (M[23] = I),
            (M[24] = D),
            (M[25] = w))
          : (w = M[25]),
        M[26] !== j || M[27] !== w
          ? ((S = (0, r.jsxs)(v.t, { className: "shrink-0", children: [j, w] })), (M[26] = j), (M[27] = w), (M[28] = S))
          : (S = M[28]),
        M[29] !== V ||
        M[30] !== N ||
        M[31] !== L ||
        M[32] !== _ ||
        M[33] !== I ||
        M[34] !== R ||
        M[35] !== E ||
        M[36] !== z ||
        M[37] !== H ||
        M[38] !== $.data ||
        M[39] !== $.success ||
        M[40] !== P ||
        M[41] !== U
          ? ((k =
              _ && null != L && !N
                ? (0, r.jsx)(u.lG, {
                    open: !0,
                    onOpenChange: (e) => !e && O(null),
                    children: (0, r.jsxs)(m.R4, {
                      as: "form",
                      onSubmit: (e) => {
                        ;(e.preventDefault(), e.stopPropagation(), V && (E($.data), O(null)))
                      },
                      children: [
                        (0, r.jsx)(m.OO, {
                          children: (0, r.jsx)(m.c7, {
                            title: (0, r.jsx)(u.L3, {
                              children: (0, r.jsx)(d.A, {
                                id: "environmentSetup.httpPortals.edit",
                                defaultMessage: "Edit HTTP Preview ports",
                              }),
                            }),
                          }),
                        }),
                        (0, r.jsxs)(m.OO, {
                          children: [
                            (0, r.jsx)("p", {
                              children: P
                                ? (0, r.jsx)(d.A, {
                                    id: "threadEnvironment.httpPortals.description",
                                    defaultMessage:
                                      "Add a port to enable its preview. Remove it to block new requests to the preview URL.",
                                  })
                                : (0, r.jsx)(d.A, {
                                    id: "environmentSetup.httpPortals.accessHelp",
                                    defaultMessage:
                                      "Only you can access these HTTP Previews. Changes apply to new runtimes.",
                                  }),
                            }),
                            (0, r.jsx)(g.G, {
                              entries: L,
                              value: U,
                              onChange: (e) => {
                                L.every((t) => !R(t) || e.includes(t)) && O(e)
                              },
                              onInputChange: T,
                              parseEntries: H,
                              errorFor: (e) => {
                                if (22 === Number(e) && /^\d+$/.test(e))
                                  return (0, r.jsx)(d.A, {
                                    id: "environmentSetup.httpPortals.sshPort",
                                    defaultMessage: "Port 22 is reserved for SSH",
                                  })
                                if (P && /^\d+$/.test(e) && 8082 === Number(e))
                                  return (0, r.jsx)(d.A, {
                                    id: "threadEnvironment.httpPortals.desktopPort",
                                    defaultMessage: "Port 8082 is reserved for remote desktop",
                                  })
                                let t = z(e)
                                return null == t
                                  ? (0, r.jsx)(d.A, {
                                      id: "environmentSetup.httpPortals.invalidPort",
                                      defaultMessage: "Enter a whole-number port from 1 to 65535",
                                    })
                                  : L.includes(t)
                                    ? (0, r.jsx)(d.A, {
                                        id: "environmentSetup.httpPortals.duplicate",
                                        defaultMessage: "This port has already been added",
                                      })
                                    : null
                              },
                              label: I.formatMessage({
                                id: "environmentSetup.httpPortals.ports",
                                defaultMessage: "HTTP ports",
                              }),
                              placeholder: I.formatMessage({
                                id: "environmentSetup.httpPortals.placeholder",
                                defaultMessage: "Add a port",
                              }),
                              children: L.map((e) =>
                                (0, r.jsx)(
                                  g.b,
                                  {
                                    value: e,
                                    disabled: R(e),
                                    removeLabel: I.formatMessage(
                                      { id: "environmentSetup.httpPortals.remove", defaultMessage: "Remove {port}" },
                                      { port: String(e) },
                                    ),
                                    onRemove: () => O(L.filter((t) => t !== e)),
                                  },
                                  e,
                                ),
                              ),
                            }),
                            $.success
                              ? null
                              : (0, r.jsx)("p", {
                                  className: "text-sm text-danger",
                                  role: "alert",
                                  children: (0, r.jsx)(d.A, {
                                    id: "environmentSetup.httpPortals.invalid",
                                    defaultMessage:
                                      "Use unique whole-number ports from 1 to 65535 and leave port 22 for SSH",
                                  }),
                                }),
                          ],
                        }),
                        (0, r.jsx)(m.OO, {
                          children: (0, r.jsxs)(m.Es, {
                            children: [
                              (0, r.jsx)(c.$, {
                                color: "secondary",
                                onClick: () => O(null),
                                children: (0, r.jsx)(d.A, {
                                  id: "environmentSetup.httpPortals.cancel",
                                  defaultMessage: "Cancel",
                                }),
                              }),
                              (0, r.jsx)(c.$, {
                                color: "primary",
                                type: "submit",
                                disabled: !V,
                                children: (0, r.jsx)(d.A, {
                                  id: "environmentSetup.httpPortals.apply",
                                  defaultMessage: "Apply",
                                }),
                              }),
                            ],
                          }),
                        }),
                      ],
                    }),
                  })
                : null),
            (M[29] = V),
            (M[30] = N),
            (M[31] = L),
            (M[32] = _),
            (M[33] = I),
            (M[34] = R),
            (M[35] = E),
            (M[36] = z),
            (M[37] = H),
            (M[38] = $.data),
            (M[39] = $.success),
            (M[40] = P),
            (M[41] = U),
            (M[42] = k))
          : (k = M[42]),
        M[43] !== S || M[44] !== k
          ? ((A = (0, r.jsxs)(r.Fragment, { children: [S, k] })), (M[43] = S), (M[44] = k), (M[45] = A))
          : (A = M[45]),
        A
      )
    }
    n.d(
      t,
      {},
      {
        y: function (e) {
          let t,
            n = (0, i.c)(4),
            s = (0, l.Ul)(b.H),
            a = (0, l.Ul)(b.F)
          return (
            n[0] !== s || n[1] !== e || n[2] !== a
              ? ((t =
                  s || a
                    ? (0, r.jsx)(y, { httpEnabled: s, sshEnabled: a, ...e }, e.disabled ? "readonly" : "editable")
                    : null),
                (n[0] = s),
                (n[1] = e),
                (n[2] = a),
                (n[3] = t))
              : (t = n[3]),
            t
          )
        },
      },
    )
  },
  pqcU(e, t, n) {
    n.d(t, { u: () => b })
    var r = n("alUj"),
      i = n("niyd"),
      l = n("fo2r"),
      s = n("Uokk"),
      a = n("ZtSy"),
      o = n("kjzf"),
      d = n("SZCv"),
      c = n.n(d),
      u = n("SPnB")
    n("X1mr")
    var m = n("ReGc"),
      p = n("OWtl"),
      f = n("rvFo"),
      h = n("kK7d"),
      v = n("TYje")
    let g = (0, l.un)(
        p.u,
        ({ get: e }) => {
          let t = e(u.PO)
          return t.authLoading ||
            "chatgpt" !== t.authMethod ||
            null == t.authenticatedAccountId ||
            null == t.authenticatedUserId
            ? null
            : { accountId: t.authenticatedAccountId, requestUserId: t.authenticatedUserId, userId: t.userId }
        },
        { isEqual: c() },
      ),
      x = (0, l.RD)(p.u, ({ get: e, scope: t }) => {
        let n = e(g)
        return {
          queryKey: ["cloud-environment-network-policy", n?.accountId, n?.requestUserId],
          queryFn:
            null == n
              ? o.hT
              : async ({ signal: e }) => {
                  var r, i
                  let l = { accountId: n.accountId, userId: n.requestUserId },
                    s = await Promise.all(
                      ["linux", "mac_os", "windows"].map(async (t) =>
                        (function (e) {
                          try {
                            let t = e.environment
                            if (null == t) return !1
                            if ("cloud" !== t.target.environment_type) return
                            let n = (0, v.fz)(t).requirements?.network
                            if (null == n) return !1
                            let r =
                                null == n.domains
                                  ? n.allowedDomains
                                  : Object.entries(n.domains)
                                      .filter(([, e]) => "allow" === e)
                                      .map(([e]) => e),
                              i =
                                null == n.domains
                                  ? (n.deniedDomains?.length ?? 0) > 0
                                  : Object.values(n.domains).includes("deny")
                            return (
                              !1 === n.enabled ||
                              !1 === n.allowUpstreamProxy ||
                              !1 === n.allowLocalBinding ||
                              i ||
                              (!0 === n.managedAllowedDomainsOnly && !r?.some((e) => "*" === e.trim()))
                            )
                          } catch {
                            return
                          }
                        })(
                          await h.CodexRequest.safeGet("/wham/config/agent-bundle", {
                            parameters: { query: { environment_type: "cloud", environment_os: t } },
                            expectedIdentity: l,
                            signal: e,
                            retry: !1,
                          }),
                        ),
                      ),
                    )
                  if (!s.every((e) => !0 === e))
                    return { restricted: !s.every((e) => !1 === e) && void 0, settingsUrl: null }
                  let a = await h.CodexRequest.safeGet("/wham/config/agent-enterprise-managed", {
                      expectedIdentity: l,
                      signal: e,
                      retry: !1,
                    }).then(
                      (e) => !0 === e.delivery_enabled && e.capabilities?.can_view !== !1,
                      () => !1,
                    ),
                    o = null
                  return (
                    a &&
                      (o = await t.query.fetch(m.a).then(
                        (e) => null != e.chatGptDesktopAuthOrigin,
                        () => null,
                      )),
                    {
                      restricted: !0,
                      settingsUrl:
                        null == o
                          ? null
                          : ((r = n.accountId),
                            (i = o),
                            new URL(
                              `/workspace/${encodeURIComponent(r)}/agent-security?redirectfrom=chatgpt`,
                              i ? "https://admin.api.openai.org" : "https://admin.openai.com",
                            ).href),
                    }
                  )
                },
          staleTime: f.D.ONE_MINUTE,
          gcTime: 0,
          refetchOnMount: "always",
          refetchOnWindowFocus: "always",
          refetchInterval: f.D.ONE_MINUTE,
          retry: !1,
        }
      })
    function b(e) {
      let t,
        n = (0, i.c)(2),
        { configuration: o } = e,
        d = (0, l.Ul)(g),
        { data: c, isPending: u, isError: m, isPaused: p } = (0, l.Ul)(x)
      if (null == d || o.accountId !== d.accountId || o.userId !== d.userId || u || m || p || c?.restricted !== !0)
        return null
      let { settingsUrl: f } = c
      return (
        n[0] !== f
          ? ((t = (0, r.jsx)("p", {
              className: "text-sm text-secondary select-none",
              children:
                null != f
                  ? (0, r.jsx)(s.A, {
                      id: "environmentSetup.networkPolicy.withSettings",
                      defaultMessage:
                        "Your organization's <settings>Agent Security settings</settings> define network access restrictions which apply to this environment.",
                      values: {
                        settings: (e) =>
                          (0, r.jsx)(a.G, {
                            appearance: "accent",
                            href: f,
                            initiator: "external_link",
                            underline: "hover",
                            children: e,
                          }),
                      },
                    })
                  : (0, r.jsx)(s.A, {
                      id: "environmentSetup.networkPolicy.contactAdmin",
                      defaultMessage:
                        "Your organization's Agent Security settings define network access restrictions which apply to this environment. Contact an admin for details.",
                    }),
            })),
            (n[0] = f),
            (n[1] = t))
          : (t = n[1]),
        t
      )
    }
  },
  yvV6(e, t, n) {
    var r = n("alUj"),
      i = n("niyd"),
      l = n("AApV"),
      s = n("Uokk"),
      a = n("TjgH"),
      o = n("bVeK"),
      d = n("zLIa")
    n.d(
      t,
      {},
      {
        G: function (e) {
          let t,
            n,
            a,
            o,
            c,
            u,
            m,
            p,
            f,
            h,
            v,
            g,
            x,
            b = (0, i.c)(50),
            {
              entries: y,
              value: j,
              onChange: w,
              onInputChange: S,
              parseEntries: k,
              errorFor: A,
              label: M,
              placeholder: _,
              disabled: C,
              purpose: N,
              children: D,
            } = e,
            P = void 0 !== C && C,
            E = void 0 === N ? "network" : N,
            I = (0, l.useId)(),
            [L, O] = (0, l.useState)(!1),
            U = (0, l.useRef)(null),
            T = (0, l.useRef)(y.length)
          b[0] !== A || b[1] !== L || b[2] !== E || b[3] !== j
            ? ((t = ("secret" === E || L) && j.trim() ? A(j.split(",")[0]?.trim() ?? "") : null),
              (b[0] = A),
              (b[1] = L),
              (b[2] = E),
              (b[3] = j),
              (b[4] = t))
            : (t = b[4])
          let R = t
          ;(b[5] !== y.length
            ? ((n = () => {
                ;(y.length > T.current && U.current?.scrollIntoView({ block: "nearest" }), (T.current = y.length))
              }),
              (a = [y.length]),
              (b[5] = y.length),
              (b[6] = n),
              (b[7] = a))
            : ((n = b[6]), (a = b[7])),
            (0, l.useLayoutEffect)(n, a),
            b[8] !== y.length || b[9] !== w || b[10] !== S || b[11] !== k
              ? ((o = function (e, t) {
                  let n = e.split(/[,\r\n]/),
                    r = t ? n.pop() : void 0,
                    { entries: i, rejected: l } = k(n)
                  ;(i.length !== y.length && w(i), S([...l, r?.trim()].filter(Boolean).join(", ")), O(l.length > 0))
                }),
                (b[8] = y.length),
                (b[9] = w),
                (b[10] = S),
                (b[11] = k),
                (b[12] = o))
              : (o = b[12]))
          let z = o
          b[13] !== D ? ((c = (0, r.jsx)(r.Fragment, { children: D })), (b[13] = D), (b[14] = c)) : (c = b[14])
          let H = null != R
          ;(b[15] !== j ? ((u = () => O(j.trim().length > 0)), (b[15] = j), (b[16] = u)) : (u = b[16]),
            b[17] !== z || b[18] !== S
              ? ((m = (e) => {
                  let t = e.currentTarget.value
                  t.includes(",") ? z(t, !0) : (S(t), O(!1))
                }),
                (b[17] = z),
                (b[18] = S),
                (b[19] = m))
              : (m = b[19]),
            b[20] !== z || b[21] !== y || b[22] !== w || b[23] !== E || b[24] !== j
              ? ((p = (e) => {
                  !e.nativeEvent.isComposing &&
                    ("Enter" === e.key || "," === e.key
                      ? (e.preventDefault(), j.trim() && z(j, !1))
                      : "network" === E && "Backspace" === e.key && !j && y.length > 0 && w(y.slice(0, -1)))
                }),
                (b[20] = z),
                (b[21] = y),
                (b[22] = w),
                (b[23] = E),
                (b[24] = j),
                (b[25] = p))
              : (p = b[25]),
            b[26] !== z
              ? ((f = (e) => {
                  let t = e.clipboardData.getData("text")
                  if (!/[,\r\n]/.test(t)) return
                  e.preventDefault()
                  let n = e.currentTarget,
                    r = n.selectionStart ?? n.value.length,
                    i = n.selectionEnd ?? r
                  z(n.value.slice(0, r) + t + n.value.slice(i), !1)
                }),
                (b[26] = z),
                (b[27] = f))
              : (f = b[27]),
            b[28] !== P ||
            b[29] !== I ||
            b[30] !== M ||
            b[31] !== _ ||
            b[32] !== m ||
            b[33] !== p ||
            b[34] !== f ||
            b[35] !== c ||
            b[36] !== H ||
            b[37] !== u ||
            b[38] !== j
              ? ((h = (0, r.jsx)(d.pd, {
                  ref: U,
                  leadingControl: c,
                  variant: "tags",
                  "aria-label": M,
                  "aria-describedby": I,
                  "aria-invalid": H,
                  autoFocus: !0,
                  disabled: P,
                  placeholder: _,
                  value: j,
                  onBlur: u,
                  onChange: m,
                  onKeyDown: p,
                  onPaste: f,
                })),
                (b[28] = P),
                (b[29] = I),
                (b[30] = M),
                (b[31] = _),
                (b[32] = m),
                (b[33] = p),
                (b[34] = f),
                (b[35] = c),
                (b[36] = H),
                (b[37] = u),
                (b[38] = j),
                (b[39] = h))
              : (h = b[39]))
          let $ = null == R ? "text-xs text-secondary select-none" : "text-xs text-danger select-none",
            V = null == R ? void 0 : "alert"
          return (
            b[40] !== R
              ? ((v =
                  R ??
                  (0, r.jsx)(s.A, {
                    id: "environmentSetup.networkEntries.help",
                    defaultMessage: "Press Enter between entries, or paste a comma- or line-separated list",
                  })),
                (b[40] = R),
                (b[41] = v))
              : (v = b[41]),
            b[42] !== I || b[43] !== $ || b[44] !== V || b[45] !== v
              ? ((g = (0, r.jsx)("p", { id: I, className: $, role: V, children: v })),
                (b[42] = I),
                (b[43] = $),
                (b[44] = V),
                (b[45] = v),
                (b[46] = g))
              : (g = b[46]),
            b[47] !== h || b[48] !== g
              ? ((x = (0, r.jsxs)("div", {
                  className: "flex w-full min-w-0 flex-col gap-1.5 [&>div]:gap-x-2",
                  children: [h, g],
                })),
                (b[47] = h),
                (b[48] = g),
                (b[49] = x))
              : (x = b[49]),
            x
          )
        },
        b: function (e) {
          let t,
            n,
            l,
            s = (0, i.c)(10),
            { value: d, removeLabel: c, disabled: u, onRemove: m, children: p } = e,
            f = String(d)
          return (
            s[0] !== f
              ? ((t = (0, r.jsx)("span", { className: "min-w-0 truncate", title: f, children: f })),
                (s[0] = f),
                (s[1] = t))
              : (t = s[1]),
            s[2] !== u || s[3] !== m || s[4] !== c
              ? ((n =
                  null != m &&
                  (0, r.jsx)("button", {
                    type: "button",
                    "aria-label": c,
                    className:
                      "cursor-interaction rounded-sm text-secondary hover:text-default focus-visible:outline-2 focus-visible:outline-ring",
                    disabled: u,
                    onClick: m,
                    children: (0, r.jsx)(o.Gmf, {}),
                  })),
                (s[2] = u),
                (s[3] = m),
                (s[4] = c),
                (s[5] = n))
              : (n = s[5]),
            s[6] !== p || s[7] !== t || s[8] !== n
              ? ((l = (0, r.jsxs)(a.E, { className: "max-w-full gap-1", variant: "outline", children: [t, p, n] })),
                (s[6] = p),
                (s[7] = t),
                (s[8] = n),
                (s[9] = l))
              : (l = s[9]),
            l
          )
        },
      },
    )
  },
  W857(e, t, n) {
    var r = n("alUj"),
      i = n("niyd"),
      l = n("fo2r"),
      s = n("Uokk"),
      a = n("H5Qk"),
      o = n("ygO2"),
      d = n("iN9g"),
      c = n("st5O"),
      u = n("Qm3F")
    let m = (0, a.YK)({
      unavailable: {
        id: "environmentSetup.review.secret.unavailable",
        defaultMessage: "Saved value status unavailable",
      },
      ambiguous: { id: "environmentSetup.review.secret.ambiguous", defaultMessage: "Multiple personal values match" },
      retry: { id: "environmentSetup.review.secret.retry", defaultMessage: "Retry checking personal values" },
    })
    n.d(
      t,
      {},
      {
        u: function (e) {
          let t,
            n,
            a,
            p,
            f,
            h,
            v,
            g = (0, i.c)(27),
            {
              id: x,
              configuration: b,
              namespace: y,
              name: j,
              value: w,
              saved: S,
              requireValue: k,
              ariaLabel: A,
              invalid: M,
              describedBy: _,
              onChange: C,
              scopeControl: N,
            } = e,
            D = void 0 !== k && k
          g[0] !== b || g[1] !== y
            ? ((t = { configuration: b, namespace: y }), (g[0] = b), (g[1] = y), (g[2] = t))
            : (t = g[2])
          let { data: P, isError: E, refetch: I } = (0, l._U)(c.Fz, t)
          g[3] !== b || g[4] !== P || g[5] !== j
            ? ((n = null == P || null == b ? void 0 : (0, c.op)(P, j, b.configId)),
              (g[3] = b),
              (g[4] = P),
              (g[5] = j),
              (g[6] = n))
            : (n = g[6])
          let L = n,
            O = (void 0 !== S && S) || (null != L && "ambiguous" !== L)
          return (
            0 === w.length && !O && ("ambiguous" === L ? (a = m.ambiguous) : E && (a = m.unavailable)),
            g[7] !== A ||
            g[8] !== _ ||
            g[9] !== O ||
            g[10] !== x ||
            g[11] !== M ||
            g[12] !== y ||
            g[13] !== C ||
            g[14] !== D ||
            g[15] !== N ||
            g[16] !== w
              ? ((p =
                  "sensitive" === y
                    ? (0, r.jsx)(u.n, {
                        id: x,
                        value: w,
                        personal: !D,
                        required: D && !O,
                        saved: O,
                        ariaLabel: A,
                        invalid: M,
                        describedBy: _,
                        onChange: C,
                        scopeControl: N,
                      })
                    : (0, r.jsx)(d.p, {
                        id: x,
                        value: w,
                        optional: !D,
                        required: D && !O,
                        hasSavedValue: O,
                        ariaLabel: A,
                        ariaInvalid: M,
                        ariaDescribedBy: _,
                        onChange: C,
                        scopeControl: N,
                      })),
                (g[7] = A),
                (g[8] = _),
                (g[9] = O),
                (g[10] = x),
                (g[11] = M),
                (g[12] = y),
                (g[13] = C),
                (g[14] = D),
                (g[15] = N),
                (g[16] = w),
                (g[17] = p))
              : (p = g[17]),
            g[18] !== a
              ? ((f =
                  null != a
                    ? (0, r.jsx)("div", {
                        className: "text-xs text-secondary select-none",
                        role: "status",
                        children: (0, r.jsx)(s.A, { ...a }),
                      })
                    : null),
                (g[18] = a),
                (g[19] = f))
              : (f = g[19]),
            g[20] !== E || g[21] !== I
              ? ((h = E
                  ? (0, r.jsx)(o.$, {
                      color: "ghost",
                      size: "compact",
                      onClick: () => void I(),
                      children: (0, r.jsx)(s.A, { ...m.retry }),
                    })
                  : null),
                (g[20] = E),
                (g[21] = I),
                (g[22] = h))
              : (h = g[22]),
            g[23] !== p || g[24] !== f || g[25] !== h
              ? ((v = (0, r.jsxs)("div", { className: "flex min-w-0 flex-col gap-1", children: [p, f, h] })),
                (g[23] = p),
                (g[24] = f),
                (g[25] = h),
                (g[26] = v))
              : (v = g[26]),
            v
          )
        },
      },
    )
  },
  jf0i(e, t, n) {
    n.d(t, { R: () => m, i: () => p })
    var r = n("alUj"),
      i = n("niyd"),
      l = n("Uokk"),
      s = n("bVeK"),
      a = n("AWNZ"),
      o = n("MVTZ")
    let d =
      /^((?:.*? \xb7 )?(\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022|User-provided value|No value)), (required|optional)(?= \xb7 |$)/
    function c(e) {
      let t,
        n,
        c,
        m,
        p,
        f,
        h,
        v,
        g,
        x,
        b,
        y,
        j,
        w,
        S,
        k,
        A,
        M,
        _,
        C,
        N,
        D,
        P = (0, i.c)(64),
        { bindingName: E, bindingRow: I, conflict: L } = e,
        { environmentValue: O, configValue: U } = L
      P[0] !== E || P[1] !== O ? ((t = E && O?.match(d)), (P[0] = E), (P[1] = O), (P[2] = t)) : (t = P[2])
      let T = t
      P[3] !== E || P[4] !== U ? ((n = E && U?.match(d)), (P[3] = E), (P[4] = U), (P[5] = n)) : (n = P[5])
      let R = n,
        z = T?.[2],
        H = R?.[2],
        $ = null != z && null != H && z !== H
      if (null != E && (z !== H || T?.[3] === R?.[3])) {
        let e, t
        ;(P[6] !== O ? ((e = O?.replace(d, "$1")), (P[6] = O), (P[7] = e)) : (e = P[7]),
          (O = e),
          P[8] !== U ? ((t = U?.replace(d, "$1")), (P[8] = U), (P[9] = t)) : (t = P[9]),
          (U = t))
      }
      if (P[10] !== U || P[11] !== L.setting || P[12] !== O || P[13] !== z) {
        let e,
          [t, n, i] = O?.split(" \xb7 Allowed domains: ") ?? []
        ;((f = n),
          P[19] !== U ? ((e = U?.split(" \xb7 Allowed domains: ") ?? []), (P[19] = U), (P[20] = e)) : (e = P[20]))
        let [l, s, a] = e
        if (
          ((m = s),
          (c =
            L.setting.startsWith("Secret \xb7 ") &&
            null != f &&
            null != m &&
            null == i &&
            null == a &&
            t === l &&
            f !== m),
          (h = "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" === z && O === z),
          (p = null),
          c)
        )
          p = u(t, z)
        else if (h) {
          let e
          ;(P[21] !== z
            ? ((e = (0, r.jsx)("span", { "aria-hidden": "true", children: z })), (P[21] = z), (P[22] = e))
            : (e = P[22]),
            (p = e))
        }
        ;((P[10] = U),
          (P[11] = L.setting),
          (P[12] = O),
          (P[13] = z),
          (P[14] = c),
          (P[15] = m),
          (P[16] = p),
          (P[17] = f),
          (P[18] = h))
      } else ((c = P[14]), (m = P[15]), (p = P[16]), (f = P[17]), (h = P[18]))
      let V = L.setting
      if (c) {
        let e
        ;(P[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, r.jsx)(l.A, { id: "threadEnvironment.conflictDomains", defaultMessage: "Allowed domains" })),
            (P[23] = e))
          : (e = P[23]),
          (V = e))
      } else if (null != E) {
        let e
        ;(P[24] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, r.jsx)(l.A, { id: "threadEnvironment.conflictValue", defaultMessage: "Value" })), (P[24] = e))
          : (e = P[24]),
          (V = e))
      }
      P[25] === Symbol.for("react.memo_cache_sentinel")
        ? ((v = (0, r.jsx)(l.A, { id: "threadEnvironment.conflictRemoved", defaultMessage: "Removed" })), (P[25] = v))
        : (v = P[25])
      let F = v
      P[26] !== O || P[27] !== $ || P[28] !== h || P[29] !== z
        ? ((g = h ? (0, r.jsx)(o.W, { source: "environment", showLabel: !0 }) : u(O ?? F, z, $)),
          (P[26] = O),
          (P[27] = $),
          (P[28] = h),
          (P[29] = z),
          (P[30] = g))
        : (g = P[30])
      let q = g,
        K = E ?? L.setting
      ;(P[31] !== E || P[32] !== I || P[33] !== p || P[34] !== h
        ? ((x =
            h && null != I
              ? I
              : null != E &&
                (0, r.jsx)(a.ic, {
                  variant: "featured",
                  size: "compact",
                  controlSizing: "content",
                  icon: (0, r.jsx)(s.iNn, { className: "text-secondary" }),
                  label: (0, r.jsx)("span", { className: "wrap-anywhere", children: E }),
                  control:
                    null != p
                      ? (0, r.jsx)("span", {
                          className: "text-base wrap-anywhere text-secondary select-none",
                          children: p,
                        })
                      : null,
                })),
          (P[31] = E),
          (P[32] = I),
          (P[33] = p),
          (P[34] = h),
          (P[35] = x))
        : (x = P[35]),
        P[36] === Symbol.for("react.memo_cache_sentinel")
          ? ((b = (0, r.jsx)(s.Ko7, { "aria-hidden": !0, className: "shrink-0 text-danger" })), (P[36] = b))
          : (b = P[36]),
        P[37] !== V
          ? ((y = (0, r.jsxs)("span", {
              className: "flex min-w-0 items-center gap-2 font-medium wrap-anywhere",
              children: [b, V],
            })),
            (P[37] = V),
            (P[38] = y))
          : (y = P[38]),
        P[39] === Symbol.for("react.memo_cache_sentinel")
          ? ((j = (0, r.jsx)("span", {
              className: "text-sm font-medium text-danger",
              children: (0, r.jsx)(l.A, { id: "threadEnvironment.conflictLabel", defaultMessage: "Conflict" }),
            })),
            (P[39] = j))
          : (j = P[39]),
        P[40] !== y
          ? ((w = (0, r.jsxs)("div", { className: "flex items-baseline justify-between gap-2", children: [y, j] })),
            (P[40] = y),
            (P[41] = w))
          : (w = P[41]),
        P[42] === Symbol.for("react.memo_cache_sentinel")
          ? ((S = (0, r.jsx)("dt", {
              className: "text-secondary",
              children: (0, r.jsx)(l.A, { id: "threadEnvironment.conflictThread", defaultMessage: "This thread" }),
            })),
            (P[42] = S))
          : (S = P[42]))
      let B = c ? f : q
      return (
        P[43] !== B
          ? ((k = (0, r.jsx)("dd", { className: "wrap-anywhere whitespace-pre-wrap", children: B })),
            (P[43] = B),
            (P[44] = k))
          : (k = P[44]),
        P[45] === Symbol.for("react.memo_cache_sentinel")
          ? ((A = (0, r.jsx)("dt", {
              className: "text-secondary",
              children: (0, r.jsx)(l.A, {
                id: "threadEnvironment.conflictEnvironmentConfig",
                defaultMessage: "Environment config",
              }),
            })),
            (P[45] = A))
          : (A = P[45]),
        P[46] !== c || P[47] !== m || P[48] !== H || P[49] !== U || P[50] !== $
          ? ((M = c ? m : u(U ?? F, H, $)),
            (P[46] = c),
            (P[47] = m),
            (P[48] = H),
            (P[49] = U),
            (P[50] = $),
            (P[51] = M))
          : (M = P[51]),
        P[52] !== M
          ? ((_ = (0, r.jsx)("dd", { className: "wrap-anywhere whitespace-pre-wrap", children: M })),
            (P[52] = M),
            (P[53] = _))
          : (_ = P[53]),
        P[54] !== k || P[55] !== _
          ? ((C = (0, r.jsxs)("dl", {
              className: "mt-2 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-sm",
              children: [S, k, A, _],
            })),
            (P[54] = k),
            (P[55] = _),
            (P[56] = C))
          : (C = P[56]),
        P[57] !== w || P[58] !== C
          ? ((N = (0, r.jsxs)("div", {
              className: "border-s-2 border-danger-outline bg-text-danger/8 px-4 py-3",
              children: [w, C],
            })),
            (P[57] = w),
            (P[58] = C),
            (P[59] = N))
          : (N = P[59]),
        P[60] !== N || P[61] !== K || P[62] !== x
          ? ((D = (0, r.jsxs)("div", { role: "group", "aria-label": K, children: [x, N] })),
            (P[60] = N),
            (P[61] = K),
            (P[62] = x),
            (P[63] = D))
          : (D = P[63]),
        D
      )
    }
    function u(e, t, n = !1) {
      return "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" !== t && "User-provided value" !== t
        ? e
        : "User-provided value" === e
          ? (0, r.jsx)(o.W, { source: "user_provided", showLabel: !0 })
          : (0, r.jsxs)("span", {
              className: "inline-flex items-center gap-1.5",
              children: [
                (0, r.jsx)(o.W, {
                  source: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" === t ? "environment" : "user_provided",
                  showLabel: n,
                }),
                e,
              ],
            })
    }
    function m(e) {
      let t = new Map(),
        n = new Map(),
        i = [],
        l = new Map([
          ["Environment variable", t],
          ["Secret", n],
        ])
      for (let t of e?.conflicts ?? []) {
        let [e, ...n] = t.setting.split(" \xb7 "),
          s = n.join(" \xb7 "),
          a = l.get(e)
        a && s ? a.set(s, t) : i.push((0, r.jsx)(c, { conflict: t }, t.setting))
      }
      return { variables: t, secrets: n, other: i }
    }
    function p(e, t, n, i) {
      if (!i?.size) return e.map(n)
      let l = new Map(i),
        s = e.map((e) => {
          let s = t(e)
          l.delete(s)
          let a = i.get(s),
            o = n(e)
          return a ? (0, r.jsx)(c, { bindingName: s, conflict: a, bindingRow: o }, s) : o
        })
      for (let [e, t] of l) s.push((0, r.jsx)(c, { bindingName: e, conflict: t }, e))
      return s
    }
  },
  CFI7(e, t, n) {
    var r = n("alUj"),
      i = n("niyd"),
      l = n("JyQW"),
      s = n("hdtQ"),
      a = n("on57"),
      o = n("AApV"),
      d = n("VsZQ"),
      c = n("Uokk"),
      u = n("ygO2"),
      m = n("ZtSy"),
      p = n("Ot7V"),
      f = n("HOLv"),
      h = n("bVeK"),
      v = n("nzx4"),
      g = n("F0xz"),
      x = n("BSnr"),
      b = n("AWNZ"),
      y = n("ZEx5"),
      j = n("teEn"),
      w = n("JiLO")
    function S(e) {
      let { field: t } = e
      return t?.startsWith("network-")
    }
    function k(e) {
      ;(0, p.PQ)({
        event: e,
        href: "https://learn.chatgpt.com/docs/environments/cloud-environments#connect-to-services",
        initiator: "external_link",
      })
    }
    n.d(
      t,
      {},
      {
        _: function (e) {
          let t,
            n,
            p,
            A,
            M,
            _,
            C,
            N,
            D,
            P,
            E,
            I,
            L,
            O,
            U,
            T,
            R,
            z,
            H,
            $,
            V,
            F,
            q,
            K,
            B,
            W,
            Z,
            Q,
            G,
            Y,
            X,
            J,
            ee,
            et,
            en = (0, i.c)(95),
            {
              draft: er,
              onDraftChange: ei,
              isReadOnly: el,
              readOnlyTooltip: es,
              issues: ea,
              packageManagersDescription: eo,
              packageManagersTooltip: ed,
              help: ec,
              allInternetDescription: eu,
              previousRestrictedAccess: em,
              notice: ep,
              children: ef,
            } = e
          en[0] !== ea ? ((t = void 0 === ea ? [] : ea), (en[0] = ea), (en[1] = t)) : (t = en[1])
          let eh = t,
            ev = (0, d.A)()
          en[2] !== ev
            ? ((n = ev.formatMessage({
                id: "restricted.environmentSetup.configuration.network.toggle",
                defaultMessage: "Enable all public internet access",
              })),
              (en[2] = ev),
              (en[3] = n))
            : (n = en[3])
          let eg = n,
            ex = !0 === er.networkEnabled && "all" === er.networkPreset,
            [eb, ey] = (0, o.useState)(null),
            ej = em ?? eb
          en[4] !== er.networkDomains || en[5] !== ex || en[6] !== ej?.domains
            ? ((p = (ex ? ej?.domains : null) ?? er.networkDomains ?? []),
              (en[4] = er.networkDomains),
              (en[5] = ex),
              (en[6] = ej?.domains),
              (en[7] = p))
            : (p = en[7])
          let ew = p,
            eS = ex ? (ej?.packageManagers ?? !1) : !0 === er.networkEnabled && "none" !== er.networkPreset
          en[8] !== ev
            ? ((A = ev.formatMessage({
                id: "environmentSetup.configuration.network.packageManagers",
                defaultMessage: "Enable package manager domains",
              })),
              (en[8] = ev),
              (en[9] = A))
            : (A = en[9])
          let ek = A
          en[10] !== ev
            ? ((M = ev.formatMessage({
                id: "threadEnvironment.network.aboutPolicy",
                defaultMessage: "About network access",
              })),
              (en[10] = ev),
              (en[11] = M))
            : (M = en[11])
          let eA = M
          ;(en[12] !== ev
            ? ((_ = ev.formatMessage({
                id: "environmentSetup.configuration.network.docsLabel",
                defaultMessage: "Cloud environment networking docs",
              })),
              (en[12] = ev),
              (en[13] = _))
            : (_ = en[13]),
            en[14] === Symbol.for("react.memo_cache_sentinel")
              ? ((C = (0, r.jsx)(h.Xkx, {})),
                (N = (0, r.jsx)(c.A, { id: "environmentSetup.configuration.network.docs", defaultMessage: "Docs" })),
                (en[14] = C),
                (en[15] = N))
              : ((C = en[14]), (N = en[15])),
            en[16] !== _
              ? ((D = (0, r.jsxs)(m.G, {
                  className: "inline-flex items-center gap-1 text-sm",
                  "aria-label": _,
                  appearance: "secondary",
                  href: "https://learn.chatgpt.com/docs/environments/cloud-environments#connect-to-services",
                  initiator: "external_link",
                  underline: "hover",
                  children: [C, N],
                })),
                (en[16] = _),
                (en[17] = D))
              : (D = en[17]))
          let eM = D
          ;(en[18] !== eM || en[19] !== ec || en[20] !== eA
            ? ((P =
                null == ec
                  ? eM
                  : (0, r.jsxs)(v.AM, {
                      children: [
                        (0, r.jsx)(l.m, {
                          content: eA,
                          children: (0, r.jsx)(v.Wv, {
                            asChild: !0,
                            children: (0, r.jsx)(u.$, {
                              color: "ghostSecondary",
                              size: "icon",
                              "aria-label": eA,
                              children: (0, r.jsx)(h.ehD, {}),
                            }),
                          }),
                        }),
                        (0, r.jsx)(v.hl, {
                          "aria-label": eA,
                          align: "end",
                          variant: "menu",
                          children: (0, r.jsxs)("div", {
                            className: "flex flex-col items-start gap-2 p-2 text-sm text-secondary",
                            children: [ec, eM],
                          }),
                        }),
                      ],
                    })),
              (en[18] = eM),
              (en[19] = ec),
              (en[20] = eA),
              (en[21] = P))
            : (P = en[21]),
            en[22] === Symbol.for("react.memo_cache_sentinel")
              ? ((E = (0, r.jsx)(c.A, {
                  id: "restricted.environmentSetup.configuration.network.title",
                  defaultMessage: "Public internet access",
                })),
                (en[22] = E))
              : (E = en[22]),
            en[23] !== P
              ? ((I = (0, r.jsx)(x.X.Header, {
                  className: "select-none",
                  size: "base",
                  spacing: "compact",
                  actions: P,
                  title: E,
                })),
                (en[23] = P),
                (en[24] = I))
              : (I = en[24]))
          let e_ = el ? es : null
          ;(en[25] !== ew || en[26] !== ei || en[27] !== eS
            ? ((L = (e) => {
                e && ey({ packageManagers: eS, domains: ew })
                let t = eS ? "package_managers" : "none"
                ei({ networkEnabled: e || eS || ew.length > 0, networkPreset: e ? "all" : t, networkDomains: ew })
              }),
              (en[25] = ew),
              (en[26] = ei),
              (en[27] = eS),
              (en[28] = L))
            : (L = en[28]),
            en[29] !== el || en[30] !== eg || en[31] !== ex || en[32] !== L
              ? ((O = (0, r.jsx)(g.l, { ariaLabel: eg, checked: ex, disabled: el, onChange: L })),
                (en[29] = el),
                (en[30] = eg),
                (en[31] = ex),
                (en[32] = L),
                (en[33] = O))
              : (O = en[33]),
            en[34] !== eg || en[35] !== e_ || en[36] !== O
              ? ((U = (0, r.jsx)(w.V, { label: eg, reason: e_, children: O })),
                (en[34] = eg),
                (en[35] = e_),
                (en[36] = O),
                (en[37] = U))
              : (U = en[37]),
            en[38] === Symbol.for("react.memo_cache_sentinel")
              ? ((T = (0, r.jsx)(c.A, {
                  id: "restricted.environmentSetup.configuration.network.label",
                  defaultMessage: "Enable all public internet access",
                })),
                (en[38] = T))
              : (T = en[38]),
            en[39] !== eu || en[40] !== U
              ? ((R = (0, r.jsx)(b.ic, {
                  description: eu,
                  className: "select-none",
                  controlSizing: "content",
                  variant: "featured",
                  size: "compact",
                  control: U,
                  label: T,
                })),
                (en[39] = eu),
                (en[40] = U),
                (en[41] = R))
              : (R = en[41]))
          let eC = ex && "opacity-50"
          en[42] !== eC ? ((z = (0, a.A)("select-none", eC)), (en[42] = eC), (en[43] = z)) : (z = en[43])
          let eN = el ? es : null,
            eD = ex || eS,
            eP = ex ? "disabled:opacity-100" : void 0,
            eE = el || ex
          ;(en[44] !== ew || en[45] !== ei
            ? ((H = (e) => {
                ei({ networkEnabled: e || ew.length > 0, networkPreset: e ? "package_managers" : "none" })
              }),
              (en[44] = ew),
              (en[45] = ei),
              (en[46] = H))
            : (H = en[46]),
            en[47] !== ek || en[48] !== eD || en[49] !== eP || en[50] !== eE || en[51] !== H
              ? (($ = (0, r.jsx)(g.l, { ariaLabel: ek, checked: eD, className: eP, disabled: eE, onChange: H })),
                (en[47] = ek),
                (en[48] = eD),
                (en[49] = eP),
                (en[50] = eE),
                (en[51] = H),
                (en[52] = $))
              : ($ = en[52]),
            en[53] !== ek || en[54] !== eN || en[55] !== $
              ? ((V = (0, r.jsx)(w.V, { label: ek, reason: eN, children: $ })),
                (en[53] = ek),
                (en[54] = eN),
                (en[55] = $),
                (en[56] = V))
              : (V = en[56]),
            en[57] === Symbol.for("react.memo_cache_sentinel")
              ? ((F = (0, r.jsx)(c.A, {
                  id: "environmentSetup.configuration.network.packageManagers",
                  defaultMessage: "Enable package manager domains",
                })),
                (en[57] = F))
              : (F = en[57]),
            en[58] !== ed
              ? ((q =
                  ed ??
                  (0, r.jsx)(c.A, {
                    id: "environmentSetup.configuration.network.presets.tooltip",
                    defaultMessage: "View domain presets",
                  })),
                (en[58] = ed),
                (en[59] = q))
              : (q = en[59]),
            en[60] !== ev
              ? ((K = ev.formatMessage({
                  id: "environmentSetup.configuration.network.presets.about",
                  defaultMessage: "About allowed domain presets",
                })),
                (en[60] = ev),
                (en[61] = K))
              : (K = en[61]),
            en[62] === Symbol.for("react.memo_cache_sentinel")
              ? ((B = (0, r.jsx)(f.I, { asset: s.c })), (en[62] = B))
              : (B = en[62]),
            en[63] !== K
              ? ((W = (0, r.jsx)(u.$, {
                  "aria-label": K,
                  color: "ghostSecondary",
                  size: "inline",
                  type: "button",
                  onClick: k,
                  children: B,
                })),
                (en[63] = K),
                (en[64] = W))
              : (W = en[64]),
            en[65] !== q || en[66] !== W
              ? ((Z = (0, r.jsxs)("span", {
                  className: "flex items-center gap-1",
                  children: [F, (0, r.jsx)(l.m, { content: q, children: W })],
                })),
                (en[65] = q),
                (en[66] = W),
                (en[67] = Z))
              : (Z = en[67]),
            en[68] !== eo || en[69] !== z || en[70] !== V || en[71] !== Z
              ? ((Q = (0, r.jsx)(b.ic, {
                  description: eo,
                  className: z,
                  controlSizing: "content",
                  variant: "featured",
                  size: "compact",
                  control: V,
                  label: Z,
                })),
                (en[68] = eo),
                (en[69] = z),
                (en[70] = V),
                (en[71] = Z),
                (en[72] = Q))
              : (Q = en[72]))
          let eI = el || ex,
            eL = el ? es : void 0
          return (
            en[73] !== eh ? ((G = eh.filter(S)), (en[73] = eh), (en[74] = G)) : (G = en[74]),
            en[75] !== ei || en[76] !== eS
              ? ((Y = (e) =>
                  ei({
                    networkDomains: e,
                    networkEnabled: eS || e.length > 0,
                    networkPreset: eS ? "package_managers" : "none",
                  })),
                (en[75] = ei),
                (en[76] = eS),
                (en[77] = Y))
              : (Y = en[77]),
            en[78] !== ew || en[79] !== eI || en[80] !== eL || en[81] !== G || en[82] !== Y
              ? ((X = (0, r.jsx)(j.y, { disabled: eI, disabledTooltip: eL, domains: ew, issues: G, onChange: Y })),
                (en[78] = ew),
                (en[79] = eI),
                (en[80] = eL),
                (en[81] = G),
                (en[82] = Y),
                (en[83] = X))
              : (X = en[83]),
            en[84] !== ef || en[85] !== R || en[86] !== Q || en[87] !== X
              ? ((J = (0, r.jsxs)(y.t, { children: [R, Q, X, ef] })),
                (en[84] = ef),
                (en[85] = R),
                (en[86] = Q),
                (en[87] = X),
                (en[88] = J))
              : (J = en[88]),
            en[89] !== ep || en[90] !== J
              ? ((ee = (0, r.jsxs)(x.X.Content, { children: [ep, J] })), (en[89] = ep), (en[90] = J), (en[91] = ee))
              : (ee = en[91]),
            en[92] !== I || en[93] !== ee
              ? ((et = (0, r.jsxs)("section", {
                  className: "flex flex-col",
                  "data-environment-section": "network",
                  children: [I, ee],
                })),
                (en[92] = I),
                (en[93] = ee),
                (en[94] = et))
              : (et = en[94]),
            et
          )
        },
      },
    )
  },
  KEmQ(e, t, n) {
    n.d(t, { j: () => k, G: () => S })
    var r = n("alUj"),
      i = n("niyd"),
      l = n("JyQW"),
      s = n("AApV"),
      a = n("VsZQ"),
      o = n("Uokk"),
      d = n("bVeK"),
      c = n("BSnr"),
      u = n("AWNZ"),
      m = n("ZEx5"),
      p = n("xXs9"),
      f = n("fUey"),
      h = n("NxjN"),
      v = n("ygO2"),
      g = n("fUne"),
      x = n("mUDD"),
      b = n("BExl"),
      y = n("ZRUt"),
      j = n("K489")
    function w(e) {
      let t,
        n,
        l,
        a,
        d,
        c,
        u,
        m,
        p,
        f,
        h,
        w,
        S,
        k = (0, i.c)(42),
        { initialRepositoryIds: A, initialSelections: M, hasConflict: _, onClose: C, onSave: N } = e,
        [D, P] = (0, s.useState)(A),
        [E, I] = (0, s.useState)(M)
      k[0] !== A || k[1] !== D
        ? ((t = D.length !== A.length || D.some((e) => !A.includes(e))), (k[0] = A), (k[1] = D), (k[2] = t))
        : (t = k[2])
      let L = t
      if (k[3] !== A || k[4] !== D || k[5] !== E) {
        let e
        ;(k[7] !== A || k[8] !== E
          ? ((e = (e) =>
              !A.includes(e) &&
              !E.find((t) => {
                let { repository: n } = t
                return n.id === e
              })?.repository.default_branch),
            (k[7] = A),
            (k[8] = E),
            (k[9] = e))
          : (e = k[9]),
          (n = D.some(e)),
          (k[3] = A),
          (k[4] = D),
          (k[5] = E),
          (k[6] = n))
      } else n = k[6]
      let O = n,
        U = !_ && !O && L && D.length <= 16
      ;(k[10] !== C
        ? ((l = (e) => {
            e || C()
          }),
          (k[10] = C),
          (k[11] = l))
        : (l = k[11]),
        k[12] !== U || k[13] !== C || k[14] !== N || k[15] !== D || k[16] !== E
          ? ((a = (e) => {
              if ((e.preventDefault(), e.stopPropagation(), !U)) return
              let t = E.filter((e) => {
                let { repository: t } = e
                return D.includes(t.id)
              })
              ;(N(D, t), C())
            }),
            (k[12] = U),
            (k[13] = C),
            (k[14] = N),
            (k[15] = D),
            (k[16] = E),
            (k[17] = a))
          : (a = k[17]),
        k[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, r.jsx)(g.L3, {
              children: (0, r.jsx)(o.A, {
                id: "environmentSetup.repositories.addTitle",
                defaultMessage: "Add git repository",
              }),
            })),
            (k[18] = d))
          : (d = k[18]),
        k[19] !== D || k[20] !== E
          ? ((c = (e, t) => {
              let n = e.repository.id
              ;(P(t ? [...D, n] : D.filter((e) => e !== n)),
                I([
                  ...E.filter((e) => {
                    let { repository: t } = e
                    return t.id !== n
                  }),
                  ...(t ? [e] : []),
                ]))
            }),
            (k[19] = D),
            (k[20] = E),
            (k[21] = c))
          : (c = k[21]),
        k[22] !== _ || k[23] !== D || k[24] !== c
          ? ((u = (0, r.jsx)(b.CloudEnvironmentRepositoryPicker, {
              disabled: _,
              headerAlignment: "start",
              configureInAccountMenu: !0,
              selectedRepositoryIds: D,
              maxRepositories: 16,
              header: d,
              onChange: c,
            })),
            (k[22] = _),
            (k[23] = D),
            (k[24] = c),
            (k[25] = u))
          : (u = k[25]),
        k[26] !== _ ? ((m = _ ? (0, r.jsx)(y.A, {}) : null), (k[26] = _), (k[27] = m)) : (m = k[27]),
        k[28] !== O
          ? ((p = O ? (0, r.jsx)(j.o, { issue: { code: "repository" } }) : null), (k[28] = O), (k[29] = p))
          : (p = k[29]))
      let T = !U
      return (
        k[30] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, r.jsx)(o.A, { id: "environmentSetup.repositories.setUp", defaultMessage: "Save" })), (k[30] = f))
          : (f = k[30]),
        k[31] !== T
          ? ((h = (0, r.jsx)(x.Es, {
              children: (0, r.jsx)(v.$, { color: "primary", size: "dialog", type: "submit", disabled: T, children: f }),
            })),
            (k[31] = T),
            (k[32] = h))
          : (h = k[32]),
        k[33] !== h || k[34] !== a || k[35] !== u || k[36] !== m || k[37] !== p
          ? ((w = (0, r.jsxs)(x.R4, { as: "form", size: "viewport", onSubmit: a, children: [u, m, p, h] })),
            (k[33] = h),
            (k[34] = a),
            (k[35] = u),
            (k[36] = m),
            (k[37] = p),
            (k[38] = w))
          : (w = k[38]),
        k[39] !== w || k[40] !== l
          ? ((S = (0, r.jsx)(g.lG, {
              open: !0,
              size: "compact",
              dialogCloseClassName: "top-5.5!",
              onOpenChange: l,
              children: w,
            })),
            (k[39] = w),
            (k[40] = l),
            (k[41] = S))
          : (S = k[41]),
        S
      )
    }
    function S(e) {
      let t,
        n,
        l,
        s,
        a,
        o = (0, i.c)(22),
        {
          config: d,
          isReadOnly: c,
          readOnlyTooltip: u,
          onChange: m,
          configuration: p,
          draft: f,
          panelState: h,
          issues: v,
          showHeading: g,
        } = e,
        x = void 0 === c || c
      o[0] !== v ? ((t = void 0 === v ? [] : v), (o[0] = v), (o[1] = t)) : (t = o[1])
      let b = t,
        y = void 0 === g || g,
        j = f.repositories,
        w = (d?.draft ?? d)?.repositories
      return (
        o[2] !== h?.repositorySelections
          ? ((n = h?.repositorySelections ?? []), (o[2] = h?.repositorySelections), (o[3] = n))
          : (n = o[3]),
        o[4] !== p?.repositoryNamesById
          ? ((l = p?.repositoryNamesById ?? {}), (o[4] = p?.repositoryNamesById), (o[5] = l))
          : (l = o[5]),
        o[6] !== d?.draft?.id || o[7] !== d?.draft?.revision || o[8] !== d?.id || o[9] !== d?.version_id
          ? ((s = JSON.stringify([d?.id, d?.version_id, d?.draft?.id, d?.draft?.revision])),
            (o[6] = d?.draft?.id),
            (o[7] = d?.draft?.revision),
            (o[8] = d?.id),
            (o[9] = d?.version_id),
            (o[10] = s))
          : (s = o[10]),
        o[11] !== f.repositories ||
        o[12] !== x ||
        o[13] !== b ||
        o[14] !== m ||
        o[15] !== u ||
        o[16] !== y ||
        o[17] !== w ||
        o[18] !== n ||
        o[19] !== l ||
        o[20] !== s
          ? ((a = (0, r.jsx)(k, {
              repositoryIds: j,
              savedRepositories: w,
              selections: n,
              repositoryNames: l,
              revision: s,
              isReadOnly: x,
              readOnlyTooltip: u,
              onChange: m,
              issues: b,
              showHeading: y,
            })),
            (o[11] = f.repositories),
            (o[12] = x),
            (o[13] = b),
            (o[14] = m),
            (o[15] = u),
            (o[16] = y),
            (o[17] = w),
            (o[18] = n),
            (o[19] = l),
            (o[20] = s),
            (o[21] = a))
          : (a = o[21]),
        a
      )
    }
    function k(e) {
      let t,
        n,
        v,
        g,
        x,
        b,
        y,
        S,
        k,
        M = (0, i.c)(49),
        {
          repositoryIds: _,
          savedRepositories: C,
          selections: N,
          repositoryNames: D,
          revision: P,
          isReadOnly: E,
          readOnlyTooltip: I,
          onChange: L,
          issues: O,
          showHeading: U,
        } = e
      M[0] !== O ? ((t = void 0 === O ? [] : O), (M[0] = O), (M[1] = t)) : (t = M[1])
      let T = t,
        R = void 0 === U || U,
        z = (0, a.A)(),
        [H, $] = (0, s.useState)(null)
      if (
        (E && null != H && $(null),
        M[2] !== z || M[3] !== E || M[4] !== L || M[5] !== I || M[6] !== _ || M[7] !== P || M[8] !== N
          ? ((n =
              null == L
                ? void 0
                : (0, r.jsx)(h.F, {
                    "aria-label": z.formatMessage({
                      id: "environmentSetup.repositories.addLabel",
                      defaultMessage: "Manage repositories",
                    }),
                    type: "button",
                    "aria-haspopup": "dialog",
                    color: "secondary",
                    size: "settingsAction",
                    disabled: E,
                    tooltipContent: E ? I : null,
                    onClick: () => $({ revision: P, repositoryIds: _, selections: N }),
                    children: (0, r.jsx)(o.A, { id: "environmentSetup.repositories.add", defaultMessage: "Manage" }),
                  })),
            (M[2] = z),
            (M[3] = E),
            (M[4] = L),
            (M[5] = I),
            (M[6] = _),
            (M[7] = P),
            (M[8] = N),
            (M[9] = n))
          : (n = M[9]),
        M[10] !== R
          ? ((v = R
              ? (0, r.jsx)(o.A, {
                  id: "restricted.environmentSetup.sidePanel.repositories",
                  defaultMessage: "Repositories",
                })
              : null),
            (M[10] = R),
            (M[11] = v))
          : (v = M[11]),
        M[12] !== n || M[13] !== v
          ? ((g = (0, r.jsx)(c.X.Header, {
              className: "select-none",
              actions: n,
              size: "base",
              spacing: "compact",
              title: v,
            })),
            (M[12] = n),
            (M[13] = v),
            (M[14] = g))
          : (g = M[14]),
        M[15] !== _ ? ((x = 0 === _.length ? [""] : _), (M[15] = _), (M[16] = x)) : (x = M[16]),
        M[17] !== z ||
          M[18] !== E ||
          M[19] !== T ||
          M[20] !== L ||
          M[21] !== I ||
          M[22] !== _ ||
          M[23] !== D ||
          M[24] !== C ||
          M[25] !== N ||
          M[26] !== x)
      ) {
        let e
        ;(M[28] !== z ||
        M[29] !== E ||
        M[30] !== T ||
        M[31] !== L ||
        M[32] !== I ||
        M[33] !== _ ||
        M[34] !== D ||
        M[35] !== C ||
        M[36] !== N
          ? ((e = (e, t) => {
              let n = N.find((t) => {
                  let { repository: n } = t
                  return n.id === e
                })?.repository,
                i = D[e] ?? n?.repository_full_name ?? e,
                s =
                  C?.find((t) => {
                    let { repository_id: n } = t
                    return n === e
                  })?.ref ?? n?.default_branch,
                a = s ? (0, r.jsx)(A, { gitRef: s }) : void 0,
                c = Math.max(0, i.lastIndexOf("/"))
              return (0, r.jsx)(
                u.ic,
                {
                  className: "select-none",
                  variant: "featured",
                  controlSizing: "content",
                  control:
                    "" === e || null == L
                      ? null
                      : (0, r.jsx)(h.F, {
                          type: "button",
                          color: "ghostSecondary",
                          size: "iconSm",
                          disabled: E,
                          tooltipContent: E ? I : null,
                          "aria-label": z.formatMessage(
                            { id: "environmentSetup.repositories.removeLabel", defaultMessage: "Remove {repository}" },
                            { repository: i },
                          ),
                          onClick: () =>
                            L(
                              _.filter((t) => t !== e),
                              N.filter((t) => {
                                let { repository: n } = t
                                return n.id !== e
                              }),
                            ),
                          children: (0, r.jsx)(d.cSG, {}),
                        }),
                  size: "compact",
                  description:
                    null ==
                    T.find((e) => {
                      let { field: n } = e
                      return n === `repository-${t}`
                    })
                      ? a
                      : (0, r.jsx)("span", {
                          tabIndex: -1,
                          "data-environment-invalid": "true",
                          children: (0, r.jsx)(j.o, { issue: { field: `repository-${t}`, code: "repository" } }),
                        }),
                  icon:
                    "" === e
                      ? (0, r.jsx)(d.uH1, {})
                      : (0, r.jsx)(p.R, { connectorId: (0, f.ns)(e).connectorId, className: "icon-xs" }),
                  label: i
                    ? (0, r.jsx)(l.m, {
                        content: i,
                        preventDismissOnFastClick: !0,
                        children: (0, r.jsx)(l.m.TriggerDecorator, {
                          children: (0, r.jsxs)("span", {
                            "aria-label": i,
                            className: "flex max-w-full min-w-0 text-start",
                            children: [
                              (0, r.jsx)("span", { className: "min-w-0 truncate", children: i.slice(0, c) }),
                              (0, r.jsx)("span", { className: "max-w-full shrink-0 truncate", children: i.slice(c) }),
                            ],
                          }),
                        }),
                      })
                    : (0, r.jsx)(o.A, {
                        id: "restricted.environmentSetup.configuration.repository.empty",
                        defaultMessage: "No repository selected",
                      }),
                },
                t,
              )
            }),
            (M[28] = z),
            (M[29] = E),
            (M[30] = T),
            (M[31] = L),
            (M[32] = I),
            (M[33] = _),
            (M[34] = D),
            (M[35] = C),
            (M[36] = N),
            (M[37] = e))
          : (e = M[37]),
          (b = x.map(e)),
          (M[17] = z),
          (M[18] = E),
          (M[19] = T),
          (M[20] = L),
          (M[21] = I),
          (M[22] = _),
          (M[23] = D),
          (M[24] = C),
          (M[25] = N),
          (M[26] = x),
          (M[27] = b))
      } else b = M[27]
      return (
        M[38] !== b
          ? ((y = (0, r.jsx)(c.X.Content, { children: (0, r.jsx)(m.t, { children: b }) })), (M[38] = b), (M[39] = y))
          : (y = M[39]),
        M[40] !== H || M[41] !== E || M[42] !== L || M[43] !== P
          ? ((S =
              null == H || E || null == L
                ? null
                : (0, r.jsx)(w, {
                    initialRepositoryIds: H.repositoryIds,
                    initialSelections: H.selections,
                    hasConflict: P !== H.revision,
                    onClose: () => $(null),
                    onSave: L,
                  })),
            (M[40] = H),
            (M[41] = E),
            (M[42] = L),
            (M[43] = P),
            (M[44] = S))
          : (S = M[44]),
        M[45] !== S || M[46] !== g || M[47] !== y
          ? ((k = (0, r.jsxs)(c.X, { children: [g, y, S] })), (M[45] = S), (M[46] = g), (M[47] = y), (M[48] = k))
          : (k = M[48]),
        k
      )
    }
    function A(e) {
      let t,
        n,
        s,
        a,
        d,
        c = (0, i.c)(12),
        { gitRef: u } = e
      if (!/^[a-f0-9]{40}$/i.test(u)) {
        let e
        return (
          c[0] !== u
            ? ((e = (0, r.jsx)("span", { className: "block truncate select-text", title: u, children: u })),
              (c[0] = u),
              (c[1] = e))
            : (e = c[1]),
          e
        )
      }
      return (
        c[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, r.jsx)(o.A, {
              id: "environmentSetup.repositories.pinExplanation",
              defaultMessage: "Refreshes keep this commit",
            })),
            (c[2] = t))
          : (t = c[2]),
        c[3] !== u
          ? ((n = (0, r.jsxs)("div", {
              className: "flex flex-col gap-1",
              children: [t, (0, r.jsx)("span", { className: "font-mono break-all", children: u })],
            })),
            (c[3] = u),
            (c[4] = n))
          : (n = c[4]),
        c[5] !== u ? ((s = u.slice(0, 8)), (c[5] = u), (c[6] = s)) : (s = c[6]),
        c[7] !== s
          ? ((a = (0, r.jsx)(l.m.TriggerDecorator, {
              children: (0, r.jsx)("span", {
                className: "items-baseline gap-1",
                children: (0, r.jsx)(o.A, {
                  id: "environmentSetup.repositories.pinnedCommit",
                  defaultMessage: "Pinned to <commit>{sha}</commit>",
                  values: { sha: s, commit: M },
                }),
              }),
            })),
            (c[7] = s),
            (c[8] = a))
          : (a = c[8]),
        c[9] !== n || c[10] !== a
          ? ((d = (0, r.jsx)(l.m, { content: n, children: a })), (c[9] = n), (c[10] = a), (c[11] = d))
          : (d = c[11]),
        d
      )
    }
    function M(e) {
      return (0, r.jsx)("span", { className: "font-mono select-text", children: e })
    }
  },
  K489(e, t, n) {
    var r = n("alUj"),
      i = n("niyd"),
      l = n("JyQW"),
      s = n("hdtQ"),
      a = n("on57"),
      o = n("AApV"),
      d = n("VsZQ"),
      c = n("Uokk"),
      u = n("H5Qk"),
      m = n("HOLv"),
      p = n("nzx4")
    function f(e) {
      let t,
        n,
        a,
        u,
        f,
        h,
        v,
        g,
        x,
        y,
        j,
        w,
        S,
        k,
        A,
        M,
        _ = (0, i.c)(45),
        { id: C, issue: N } = e,
        D = (0, d.A)(),
        P = (0, o.useId)(),
        E = (0, o.useId)(),
        [I, L] = (0, o.useState)(!1),
        O = b[`${N.code}Label`],
        U = b[`${N.code}Help`],
        T = `${P}-summary`
      ;(_[0] !== O ? ((t = (0, r.jsx)(c.A, { ...O })), (_[0] = O), (_[1] = t)) : (t = _[1]),
        _[2] !== T || _[3] !== t
          ? ((n = (0, r.jsx)("span", { id: T, className: "select-none", children: t })),
            (_[2] = T),
            (_[3] = t),
            (_[4] = n))
          : (n = _[4]),
        _[5] !== U ? ((a = (0, r.jsx)(c.A, { ...U })), (_[5] = U), (_[6] = a)) : (a = _[6]),
        _[7] !== D ? ((u = D.formatMessage(b.details)), (_[7] = D), (_[8] = u)) : (u = _[8]))
      let R = `${P}-summary`
      return (
        _[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, r.jsx)(m.I, { asset: s.c })), (_[9] = f))
          : (f = _[9]),
        _[10] !== u || _[11] !== R
          ? ((h = (0, r.jsx)(p.Wv, {
              asChild: !0,
              children: (0, r.jsx)("button", {
                "aria-label": u,
                "aria-describedby": R,
                className:
                  "inline-flex cursor-interaction rounded-sm focus-visible:outline-2 focus-visible:outline-ring",
                type: "button",
                children: f,
              }),
            })),
            (_[10] = u),
            (_[11] = R),
            (_[12] = h))
          : (h = _[12]),
        _[13] !== I || _[14] !== a || _[15] !== h
          ? ((v = (0, r.jsx)(l.m, { disabled: I, content: a, children: h })),
            (_[13] = I),
            (_[14] = a),
            (_[15] = h),
            (_[16] = v))
          : (v = _[16]),
        _[17] !== O ? ((g = (0, r.jsx)(c.A, { ...O })), (_[17] = O), (_[18] = g)) : (g = _[18]),
        _[19] !== g || _[20] !== P
          ? ((x = (0, r.jsx)(p.eO, { id: P, children: g })), (_[19] = g), (_[20] = P), (_[21] = x))
          : (x = _[21]),
        _[22] !== U ? ((y = (0, r.jsx)(c.A, { ...U })), (_[22] = U), (_[23] = y)) : (y = _[23]),
        _[24] !== E || _[25] !== y
          ? ((j = (0, r.jsx)("p", { id: E, children: y })), (_[24] = E), (_[25] = y), (_[26] = j))
          : (j = _[26]),
        _[27] !== N.valuesSaved
          ? ((w = N.valuesSaved ? (0, r.jsx)("p", { children: (0, r.jsx)(c.A, { ...b.valuesSaved }) }) : null),
            (_[27] = N.valuesSaved),
            (_[28] = w))
          : (w = _[28]),
        _[29] !== x || _[30] !== j || _[31] !== w
          ? ((S = (0, r.jsxs)("div", {
              className: "flex flex-col gap-3 p-2 text-sm select-text",
              children: [x, j, w],
            })),
            (_[29] = x),
            (_[30] = j),
            (_[31] = w),
            (_[32] = S))
          : (S = _[32]),
        _[33] !== E || _[34] !== S || _[35] !== P
          ? ((k = (0, r.jsx)(p.hl, {
              "aria-labelledby": P,
              "aria-describedby": E,
              size: "large",
              variant: "menu",
              children: S,
            })),
            (_[33] = E),
            (_[34] = S),
            (_[35] = P),
            (_[36] = k))
          : (k = _[36]),
        _[37] !== I || _[38] !== k || _[39] !== v
          ? ((A = (0, r.jsxs)(p.AM, { open: I, onOpenChange: L, children: [v, k] })),
            (_[37] = I),
            (_[38] = k),
            (_[39] = v),
            (_[40] = A))
          : (A = _[40]),
        _[41] !== C || _[42] !== A || _[43] !== n
          ? ((M = (0, r.jsxs)("span", {
              id: C,
              className: "inline-flex items-center gap-1 text-xs text-danger",
              children: [n, A],
            })),
            (_[41] = C),
            (_[42] = A),
            (_[43] = n),
            (_[44] = M))
          : (M = _[44]),
        M
      )
    }
    function h(e) {
      let { valuesSaved: t } = e
      return t
    }
    function v(e) {
      let { field: t } = e
      return null == t
    }
    function g(e) {
      let { field: t } = e
      return null != t
    }
    function x(e) {
      let { code: t } = e
      return [
        "name",
        "repository",
        "key",
        "duplicate",
        "reserved",
        "domains",
        "tcp-access",
        "value",
        "connection",
      ].includes(t)
    }
    let b = (0, u.YK)({
      "runtime-rejectedLabel": {
        id: "environmentSetup.saveErrors.runtimeRejected.label",
        defaultMessage: "Draft saved, update rejected",
      },
      "runtime-rejectedHelp": {
        id: "environmentSetup.saveErrors.runtimeRejected.help",
        defaultMessage:
          "Your draft was saved, but the build environment rejected the update. Reload the draft before retrying",
      },
      "runtime-unconfirmedLabel": {
        id: "environmentSetup.saveErrors.runtimeUnconfirmed.label",
        defaultMessage: "Draft saved, update unconfirmed",
      },
      "runtime-unconfirmedHelp": {
        id: "environmentSetup.saveErrors.runtimeUnconfirmed.help",
        defaultMessage:
          "Your draft was saved, but we couldn\u2019t confirm the build environment was updated. Reload the draft before retrying",
      },
      "repository-threadLabel": {
        id: "environmentSetup.saveErrors.repositoryThread.label",
        defaultMessage: "Open the environment\u2019s setup chat",
      },
      "repository-threadHelp": {
        id: "environmentSetup.saveErrors.repositoryThread.help",
        defaultMessage:
          "Open this environment\u2019s setup chat and save the repository changes there so they can be applied to its workspace",
      },
      "tcp-accessLabel": {
        id: "environmentSetup.saveErrors.tcpAccess.label",
        defaultMessage: "Check TCP destinations",
      },
      "tcp-accessHelp": {
        id: "environmentSetup.saveErrors.tcpAccess.help",
        defaultMessage: "Enter valid private IPv4 CIDRs or hostnames in TCP destinations",
      },
      "tcp-unavailableLabel": {
        id: "environmentSetup.saveErrors.tcpUnavailable.label",
        defaultMessage: "TCP access unavailable",
      },
      "tcp-unavailableHelp": {
        id: "environmentSetup.saveErrors.tcpUnavailable.help",
        defaultMessage: "Refresh TCP support and check the VPN configuration, or clear all TCP grants before saving",
      },
      "too-largeLabel": { id: "environmentSetup.saveErrors.tooLarge.label", defaultMessage: "Configuration too large" },
      "too-largeHelp": {
        id: "environmentSetup.saveErrors.tooLarge.help",
        defaultMessage: "Reduce the domain list, scripts, or other settings, then save again",
      },
      nameLabel: { id: "restricted.environmentSetup.saveErrors.name.label", defaultMessage: "Name required" },
      repositoryLabel: {
        id: "restricted.environmentSetup.saveErrors.repository.label",
        defaultMessage: "Check repository",
      },
      keyLabel: { id: "restricted.environmentSetup.saveErrors.key.label", defaultMessage: "Invalid key" },
      duplicateLabel: { id: "restricted.environmentSetup.saveErrors.duplicate.label", defaultMessage: "Duplicate key" },
      reservedLabel: { id: "restricted.environmentSetup.saveErrors.reserved.label", defaultMessage: "Reserved key" },
      "reserved-targetLabel": {
        id: "restricted.environmentSetup.saveErrors.reservedTarget.label",
        defaultMessage: "Reserved key",
      },
      domainsLabel: { id: "restricted.environmentSetup.saveErrors.domains.label", defaultMessage: "Check domains" },
      valueLabel: { id: "restricted.environmentSetup.saveErrors.value.label", defaultMessage: "Value required" },
      connectionLabel: {
        id: "restricted.environmentSetup.saveErrors.connection.label",
        defaultMessage: "Check connection",
      },
      "save-valueLabel": {
        id: "restricted.environmentSetup.saveErrors.saveValue.label",
        defaultMessage: "Couldn\u2019t save value",
      },
      unconfirmedLabel: {
        id: "restricted.environmentSetup.saveErrors.unconfirmed.label",
        defaultMessage: "Save unconfirmed",
      },
      conflictLabel: {
        id: "restricted.environmentSetup.saveErrors.conflict.label",
        defaultMessage: "Environment changed",
      },
      authenticationLabel: {
        id: "restricted.environmentSetup.saveErrors.authentication.label",
        defaultMessage: "Check sign-in",
      },
      permissionLabel: {
        id: "restricted.environmentSetup.saveErrors.permission.label",
        defaultMessage: "Permission denied",
      },
      "not-foundLabel": {
        id: "restricted.environmentSetup.saveErrors.notFound.label",
        defaultMessage: "No longer available",
      },
      unavailableLabel: {
        id: "restricted.environmentSetup.saveErrors.unavailable.label",
        defaultMessage: "Save unconfirmed",
      },
      requestLabel: {
        id: "restricted.environmentSetup.saveErrors.request.label",
        defaultMessage: "Couldn\u2019t save environment",
      },
      nameHelp: {
        id: "restricted.environmentSetup.saveErrors.name.help",
        defaultMessage: "Enter a name for this environment",
      },
      repositoryHelp: {
        id: "restricted.environmentSetup.saveErrors.repository.help",
        defaultMessage: "Select a repository with an available default branch before saving",
      },
      keyHelp: {
        id: "restricted.environmentSetup.saveErrors.key.help",
        defaultMessage:
          "Use a letter or underscore first, followed by letters, digits, or underscores, without surrounding spaces",
      },
      duplicateHelp: {
        id: "restricted.environmentSetup.saveErrors.duplicate.help",
        defaultMessage: "Each secret must have a unique key; rename this secret or remove the duplicate",
      },
      reservedHelp: {
        id: "restricted.environmentSetup.saveErrors.reserved.help",
        defaultMessage:
          "This key is reserved for platform configuration; rename or remove this proxy secret before saving",
      },
      "reserved-targetHelp": {
        id: "restricted.environmentSetup.saveErrors.reservedTarget.help",
        defaultMessage:
          "One or more proxy secrets use a key reserved for platform configuration. Rename or remove those secrets before saving; your edits are still here.",
      },
      domainsHelp: {
        id: "restricted.environmentSetup.saveErrors.domains.help",
        defaultMessage:
          "Use hostnames without URLs, paths, or ports; each proxy secret needs at least one exact hostname",
      },
      valueHelp: {
        id: "restricted.environmentSetup.saveErrors.value.help",
        defaultMessage: "Enter a value for this required secret before continuing the review",
      },
      connectionHelp: {
        id: "restricted.environmentSetup.saveErrors.connection.help",
        defaultMessage:
          "Use unique connections and aliases, with at most 16 attachments; aliases start with an uppercase letter followed by up to 63 uppercase letters, digits, or underscores",
      },
      "save-valueHelp": {
        id: "restricted.environmentSetup.saveErrors.saveValue.help",
        defaultMessage: "The service couldn\u2019t save this value; your edits are still here, so try saving again",
      },
      unconfirmedHelp: {
        id: "restricted.environmentSetup.saveErrors.unconfirmed.manualRetryHelp",
        defaultMessage:
          "The service didn\u2019t confirm whether this value was saved. Your input is still here. Saving again may create another stored value.",
      },
      conflictHelp: {
        id: "restricted.environmentSetup.saveErrors.conflict.help",
        defaultMessage:
          "This environment changed elsewhere. Your edits are still here; review the refreshed configuration before saving again.",
      },
      authenticationHelp: {
        id: "restricted.environmentSetup.saveErrors.authentication.help",
        defaultMessage: "Sign in to the account and workspace where you started setup, then try saving again",
      },
      permissionHelp: {
        id: "restricted.environmentSetup.saveErrors.permission.help",
        defaultMessage:
          "You don\u2019t have permission to save these changes; check your account and environment access",
      },
      "not-foundHelp": {
        id: "restricted.environmentSetup.saveErrors.notFound.help",
        defaultMessage:
          "The environment or a referenced resource is no longer available; reload it to check its current state",
      },
      unavailableHelp: {
        id: "restricted.environmentSetup.saveErrors.unavailable.help",
        defaultMessage:
          "The service didn\u2019t return a confirmed result. Your edits are still here; reload the environment to check whether it saved before trying again.",
      },
      requestHelp: {
        id: "restricted.environmentSetup.saveErrors.request.explanation",
        defaultMessage:
          "The service rejected this save without identifying a field. Your edits are still here. Try saving again.",
      },
      details: { id: "restricted.environmentSetup.saveErrors.details.button", defaultMessage: "Error details" },
      valuesSaved: {
        id: "restricted.environmentSetup.saveErrors.valuesSaved.help",
        defaultMessage:
          "Some values were already saved and will be reused on retry; updates to existing values already affect other bindings that use them",
      },
    })
    n.d(
      t,
      {},
      {
        B: function (e) {
          let t,
            n,
            l,
            s,
            o,
            d,
            u,
            m,
            p = (0, i.c)(26),
            { issues: y, announce: j, inBanner: w } = e,
            S = void 0 !== w && w
          if (0 === y.length) return null
          p[0] !== y ? ((t = y.filter(x)), (p[0] = y), (p[1] = t)) : (t = p[1])
          let k = t
          p[2] !== y ? ((n = y.filter(g)), (p[2] = y), (p[3] = n)) : (n = p[3])
          let A = n,
            M = !S && "text-xs"
          p[4] !== M
            ? ((l = (0, a.A)("flex min-w-0 flex-1 flex-col gap-1 text-danger select-none", M)), (p[4] = M), (p[5] = l))
            : (l = p[5])
          let _ = void 0 === j || j ? "alert" : void 0
          if (
            (p[6] !== k.length
              ? ((s =
                  k.length > 0
                    ? (0, r.jsx)(c.A, {
                        id: "restricted.environmentSetup.saveErrors.summary.invalid",
                        defaultMessage: "Fix {count, plural, one {# error} other {# errors}} to save",
                        values: { count: k.length },
                      })
                    : null),
                (p[6] = k.length),
                (p[7] = s))
              : (s = p[7]),
            p[8] !== A || p[9] !== k.length
              ? ((o =
                  0 === k.length && A.length > 0
                    ? (0, r.jsx)(c.A, {
                        id: "restricted.environmentSetup.saveErrors.summary.values",
                        defaultMessage: "Check {count, plural, one {# value save} other {# value saves}}",
                        values: { count: A.length },
                      })
                    : null),
                (p[8] = A),
                (p[9] = k.length),
                (p[10] = o))
              : (o = p[10]),
            p[11] !== S || p[12] !== y)
          ) {
            let e
            ;(p[14] !== S
              ? ((e = (e, t) =>
                  S
                    ? (0, r.jsx)(
                        "p",
                        { className: "select-text", children: (0, r.jsx)(c.A, { ...b[`${e.code}Help`] }) },
                        t,
                      )
                    : (0, r.jsx)(f, { issue: e }, t)),
                (p[14] = S),
                (p[15] = e))
              : (e = p[15]),
              (d = y.filter(v).map(e)),
              (p[11] = S),
              (p[12] = y),
              (p[13] = d))
          } else d = p[13]
          return (
            p[16] !== S || p[17] !== y
              ? ((u =
                  S && y.some(h)
                    ? (0, r.jsx)("p", { className: "select-text", children: (0, r.jsx)(c.A, { ...b.valuesSaved }) })
                    : null),
                (p[16] = S),
                (p[17] = y),
                (p[18] = u))
              : (u = p[18]),
            p[19] !== d || p[20] !== u || p[21] !== l || p[22] !== _ || p[23] !== s || p[24] !== o
              ? ((m = (0, r.jsxs)("div", { className: l, role: _, children: [s, o, d, u] })),
                (p[19] = d),
                (p[20] = u),
                (p[21] = l),
                (p[22] = _),
                (p[23] = s),
                (p[24] = o),
                (p[25] = m))
              : (m = p[25]),
            m
          )
        },
        o: f,
      },
    )
  },
  n0dE(e, t, n) {
    n.d(t, { m: () => L })
    var r = n("alUj"),
      i = n("niyd"),
      l = n("Cj8G"),
      s = n("on57"),
      a = n("AApV"),
      o = n("VsZQ"),
      d = n("Uokk"),
      c = n("H5Qk"),
      u = n("ygO2"),
      m = n("fUne"),
      p = n("mUDD"),
      f = n("bVeK"),
      h = n("X3K1"),
      v = n("kPrN"),
      g = n("qE8B"),
      x = n("BSnr"),
      b = n("AWNZ"),
      y = n("ZEx5"),
      j = n("NxjN"),
      w = n("cWpX"),
      S = n("XS7q"),
      k = n("UdoL"),
      A = n("meUz"),
      M = n("Ovip"),
      _ = n("uNhY"),
      C = n("RxZZ"),
      N = n("kkEw"),
      D = n("dDkj")
    function P(e) {
      let t,
        n,
        l,
        s,
        o,
        d,
        c,
        u,
        m = (0, i.c)(20),
        { label: p, language: f, value: h, onChange: v } = e
      m[0] !== p || m[1] !== f || m[2] !== h
        ? ((t = () => ({ name: p, lang: f, contents: h })), (m[0] = p), (m[1] = f), (m[2] = h), (m[3] = t))
        : (t = m[3])
      let [g] = (0, a.useState)(t),
        x = (0, D.P)(),
        b = (0, D._)(x),
        y = (0, C.iK)(A.oKj.lightCodeThemeId),
        j = (0, C.iK)(A.oKj.darkCodeThemeId)
      m[4] !== b || m[5] !== j || m[6] !== y
        ? ((n = "light" === b ? (0, N.oW)(y, "light") : (0, N.oW)(j, "dark")),
          (m[4] = b),
          (m[5] = j),
          (m[6] = y),
          (m[7] = n))
        : (n = m[7])
      let w = n
      ;(m[8] === Symbol.for("react.memo_cache_sentinel") ? ((l = { onAttach: E }), (m[8] = l)) : (l = m[8]),
        m[9] === Symbol.for("react.memo_cache_sentinel") ? ((s = (0, _.S)()), (m[9] = s)) : (s = m[9]))
      let P = w.name
      return (
        m[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, M.M)({
              includeDiffHeader: !1,
              includeSimpleLineSeparators: !1,
              rootSelector: "[data-file]",
              surface: "var(--color-surface)",
            })),
            (m[10] = o))
          : (o = m[10]),
        m[11] !== b || m[12] !== w.name
          ? ((d = {
              preferredHighlighter: s,
              disableFileHeader: !0,
              overflow: "wrap",
              theme: P,
              themeType: b,
              useTokenTransformer: !0,
              unsafeCSS: `${o}
              [data-file], [data-code] {
                min-height: inherit;
              }
              [data-code] {
                align-content: start;
              }
              [data-file] {
                /* Align the editor's caret and selection overlays to code rows. */
                --diffs-line-height: round(nearest, calc(var(--diffs-font-size, 12px) * 1.8), 1px);
                line-height: var(--diffs-line-height);
              }
            `,
            }),
            (m[11] = b),
            (m[12] = w.name),
            (m[13] = d))
          : (d = m[13]),
        m[14] !== v ? ((c = (e) => v(e.file.contents)), (m[14] = v), (m[15] = c)) : (c = m[15]),
        m[16] !== g || m[17] !== d || m[18] !== c
          ? ((u = (0, r.jsx)("div", {
              className: "max-h-96 overflow-y-auto",
              children: (0, r.jsx)(S.eo, {
                createEditor: I,
                children: (0, r.jsx)(k.Z, {
                  className:
                    "min-h-40 [--diffs-dark:currentColor] [--diffs-editor-selection-bg:var(--color-background-text-selection)] [--diffs-light:currentColor] [--diffs-min-number-column-width:1ch]",
                  disableWorkerPool: !0,
                  edit: !0,
                  editorOptions: l,
                  file: g,
                  options: d,
                  onEditChange: c,
                }),
              }),
            })),
            (m[16] = g),
            (m[17] = d),
            (m[18] = c),
            (m[19] = u))
          : (u = m[19]),
        u
      )
    }
    function E(e) {
      return e.focus({ lineNumber: 1 })
    }
    function I(e, t, n) {
      return new w.K(e, t, n)
    }
    function L(e) {
      let t,
        n,
        l,
        c,
        u,
        m,
        p = (0, i.c)(20),
        { baseline: h, draft: v, isReadOnly: g, readOnlyTooltip: w, showHeading: S, onDraftChange: k } = e,
        A = void 0 === S || S,
        M = (0, o.A)(),
        [_, C] = (0, a.useState)(null)
      return (
        g && null != _ && C(null),
        p[0] !== A
          ? ((t =
              A &&
              (0, r.jsx)(x.X.Header, {
                className: "select-none",
                size: "base",
                spacing: "compact",
                title: (0, r.jsx)(d.A, { ...R.scripts }),
              })),
            (p[0] = A),
            (p[1] = t))
          : (t = p[1]),
        p[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = ["setupScript", "startSkill"]), (p[2] = n))
          : (n = p[2]),
        p[3] !== v || p[4] !== M || p[5] !== g || p[6] !== w
          ? ((l = (0, r.jsx)(x.X.Content, {
              children: (0, r.jsx)(y.t, {
                children: n.map((e) =>
                  (0, r.jsx)(
                    b.ic,
                    {
                      className: "select-none",
                      controlSizing: "content",
                      variant: "featured",
                      size: "compact",
                      label: (0, r.jsxs)("div", {
                        className: "flex min-w-0 items-center justify-between gap-3",
                        children: [
                          (0, r.jsx)("span", {
                            className: "shrink-0 select-none",
                            children: (0, r.jsx)(d.A, { ...R[e] }),
                          }),
                          (0, r.jsx)("span", {
                            className: (0, s.A)("truncate text-secondary", v[e] && "font-mono"),
                            children: v[e] || (0, r.jsx)(d.A, { ...R.empty }),
                          }),
                        ],
                      }),
                      control: (0, r.jsx)(j.F, {
                        "aria-label": M.formatMessage(R[e]),
                        color: "ghost",
                        disabled: g,
                        tooltipContent: g ? w : null,
                        size: "icon",
                        onClick: () => C(e),
                        children: (0, r.jsx)(f.Npl, {}),
                      }),
                    },
                    e,
                  ),
                ),
              }),
            })),
            (p[3] = v),
            (p[4] = M),
            (p[5] = g),
            (p[6] = w),
            (p[7] = l))
          : (l = p[7]),
        p[8] !== t || p[9] !== l
          ? ((c = (0, r.jsxs)(x.X, { children: [t, l] })), (p[8] = t), (p[9] = l), (p[10] = c))
          : (c = p[10]),
        p[11] !== h || p[12] !== v || p[13] !== _ || p[14] !== g || p[15] !== k
          ? ((u =
              null == _ || g
                ? null
                : (0, r.jsx)(O, {
                    field: _,
                    baseline: null == h ? void 0 : (h["setupScript" === _ ? "install_script" : "start_skill"] ?? ""),
                    value: v[_] ?? "",
                    onClose: () => C(null),
                    onSave: (e) => {
                      ;(k({ [_]: e }), C(null))
                    },
                  })),
            (p[11] = h),
            (p[12] = v),
            (p[13] = _),
            (p[14] = g),
            (p[15] = k),
            (p[16] = u))
          : (u = p[16]),
        p[17] !== c || p[18] !== u
          ? ((m = (0, r.jsxs)(r.Fragment, { children: [c, u] })), (p[17] = c), (p[18] = u), (p[19] = m))
          : (m = p[19]),
        m
      )
    }
    function O(e) {
      let t,
        n,
        l,
        s,
        c,
        f,
        h,
        v,
        g,
        x,
        b,
        y = (0, i.c)(33),
        { field: j, baseline: w, value: S, onClose: k, onSave: A } = e,
        M = (0, o.A)(),
        [_, C] = (0, a.useState)(),
        [N, D] = (0, a.useState)(null == w || w === S),
        E = _ ?? S,
        I = null != w && w !== E,
        L = N || !I,
        O = "setupScript" === j ? "install.sh" : "SKILL.md"
      ;(y[0] !== k ? ((t = (e) => !e && k()), (y[0] = k), (y[1] = t)) : (t = y[1]),
        y[2] !== A || y[3] !== E
          ? ((n = (e) => {
              ;(e.preventDefault(), e.stopPropagation(), A(E))
            }),
            (y[2] = A),
            (y[3] = E),
            (y[4] = n))
          : (n = y[4]))
      let z = R[j]
      return (
        y[5] !== z
          ? ((l = (0, r.jsx)(p.OO, {
              children: (0, r.jsx)(p.c7, { title: (0, r.jsx)(m.L3, { children: (0, r.jsx)(d.A, { ...z }) }) }),
            })),
            (y[5] = z),
            (y[6] = l))
          : (l = y[6]),
        y[7] !== w || y[8] !== j || y[9] !== O || y[10] !== M || y[11] !== E || y[12] !== L || y[13] !== S
          ? ((s = (0, r.jsx)(p.OO, {
              children: (0, r.jsx)("div", {
                className: "overflow-hidden border border-subtle",
                children: L
                  ? (0, r.jsx)(
                      P,
                      {
                        label: M.formatMessage(R[j]),
                        language: "setupScript" === j ? "bash" : "markdown",
                        value: E,
                        onChange: C,
                      },
                      S,
                    )
                  : (0, r.jsx)(T, { baseline: w ?? "", filename: O, proposed: E }),
              }),
            })),
            (y[7] = w),
            (y[8] = j),
            (y[9] = O),
            (y[10] = M),
            (y[11] = E),
            (y[12] = L),
            (y[13] = S),
            (y[14] = s))
          : (s = y[14]),
        y[15] !== I || y[16] !== L
          ? ((c =
              I &&
              (0, r.jsx)(u.$, {
                color: "secondary",
                onClick: () => D(!L),
                children: L
                  ? (0, r.jsx)(d.A, { id: "environmentSetup.script.reviewChanges", defaultMessage: "Review changes" })
                  : (0, r.jsx)(d.A, { id: "environmentSetup.script.edit", defaultMessage: "Edit" }),
              })),
            (y[15] = I),
            (y[16] = L),
            (y[17] = c))
          : (c = y[17]),
        y[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, r.jsx)(d.A, {
              id: "restricted.environmentSetup.configuration.dialog.cancel",
              defaultMessage: "Cancel",
            })),
            (y[18] = f))
          : (f = y[18]),
        y[19] !== k
          ? ((h = (0, r.jsx)(u.$, { color: "secondary", onClick: k, children: f })), (y[19] = k), (y[20] = h))
          : (h = y[20]),
        y[21] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, r.jsx)(u.$, {
              color: "primary",
              type: "submit",
              children: (0, r.jsx)(d.A, {
                id: "restricted.environmentSetup.configuration.dialog.save",
                defaultMessage: "Save",
              }),
            })),
            (y[21] = v))
          : (v = y[21]),
        y[22] !== c || y[23] !== h
          ? ((g = (0, r.jsx)(p.OO, { children: (0, r.jsxs)(p.Es, { children: [c, h, v] }) })),
            (y[22] = c),
            (y[23] = h),
            (y[24] = g))
          : (g = y[24]),
        y[25] !== g || y[26] !== n || y[27] !== l || y[28] !== s
          ? ((x = (0, r.jsxs)(p.R4, {
              as: "form",
              size: "viewport",
              onKeyDownCapture: U,
              onSubmit: n,
              children: [l, s, g],
            })),
            (y[25] = g),
            (y[26] = n),
            (y[27] = l),
            (y[28] = s),
            (y[29] = x))
          : (x = y[29]),
        y[30] !== t || y[31] !== x
          ? ((b = (0, r.jsx)(m.lG, { open: !0, size: "xxwide", onOpenChange: t, children: x })),
            (y[30] = t),
            (y[31] = x),
            (y[32] = b))
          : (b = y[32]),
        b
      )
    }
    function U(e) {
      ;(0, g.I)(e) && (e.preventDefault(), e.stopPropagation(), e.currentTarget.requestSubmit())
    }
    function T(e) {
      let t,
        n,
        o,
        c,
        u,
        m,
        p = (0, i.c)(17),
        { baseline: f, filename: g, proposed: x } = e,
        [b, y] = (0, a.useState)(!1)
      p[0] !== f || p[1] !== g || p[2] !== x
        ? ((t = (0, l.$)({ name: g, contents: f }, { name: g, contents: x })),
          (p[0] = f),
          (p[1] = g),
          (p[2] = x),
          (p[3] = t))
        : (t = p[3])
      let j = t,
        w = !b,
        S = b ? "relative" : "absolute inset-x-0 top-0"
      return (
        p[4] !== S
          ? ((n = (0, s.A)(
              "overflow-clip [contain:content] [--codex-diffs-surface:var(--color-surface)] [--diffs-min-number-column-width:1ch]",
              S,
            )),
            (p[4] = S),
            (p[5] = n))
          : (n = p[5]),
        p[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (e) => {
              e.shadowRoot?.querySelector("[data-line], [data-error-wrapper]") && y(!0)
            }),
            (p[6] = o))
          : (o = p[6]),
        p[7] !== j || p[8] !== n
          ? ((c = (0, r.jsx)(v.FileDiff, {
              className: n,
              diffStyle: "unified",
              expandUnchanged: !0,
              fileDiff: j,
              hunkSeparators: "simple",
              overflow: "wrap",
              onPostRender: o,
            })),
            (p[7] = j),
            (p[8] = n),
            (p[9] = c))
          : (c = p[9]),
        p[10] !== j || p[11] !== b
          ? ((u =
              !b &&
              (0, r.jsxs)("div", {
                className: "relative bg-surface px-3 pt-2 pb-3 text-sm",
                role: "status",
                children: [
                  (0, r.jsx)("span", {
                    className: "sr-only",
                    children: (0, r.jsx)(d.A, { id: "codex.review.diff.loading", defaultMessage: "Loading diff" }),
                  }),
                  (0, r.jsx)(h.P, { lines: Math.min(j.unifiedLineCount, 12), minWidth: 42, maxWidth: 96 }),
                ],
              })),
            (p[10] = j),
            (p[11] = b),
            (p[12] = u))
          : (u = p[12]),
        p[13] !== w || p[14] !== c || p[15] !== u
          ? ((m = (0, r.jsxs)("div", {
              className: "relative max-h-96 overflow-y-auto",
              "aria-busy": w,
              children: [c, u],
            })),
            (p[13] = w),
            (p[14] = c),
            (p[15] = u),
            (p[16] = m))
          : (m = p[16]),
        m
      )
    }
    n("XAgL")
    let R = (0, c.YK)({
      scripts: { id: "restricted.environmentSetup.configuration.scripts.title", defaultMessage: "Scripts" },
      setupScript: {
        id: "restricted.environmentSetup.configuration.installScript.title",
        defaultMessage: "Install script",
      },
      startSkill: { id: "restricted.environmentSetup.configuration.startSkill.title", defaultMessage: "Start skill" },
      empty: { id: "restricted.environmentSetup.configuration.script.empty", defaultMessage: "Not set" },
    })
  },
  Qm3F(e, t, n) {
    var r = n("alUj"),
      i = n("niyd"),
      l = n("JyQW"),
      s = n("AApV"),
      a = n("ho10"),
      o = n("VsZQ"),
      d = n("ygO2"),
      c = n("bVeK"),
      u = n("zLIa")
    function m(e) {
      return e.preventDefault()
    }
    n.d(
      t,
      {},
      {
        n: function (e) {
          let t,
            n,
            p,
            f,
            h,
            v,
            g,
            x,
            b,
            y,
            j,
            w = (0, i.c)(41),
            {
              id: S,
              value: k,
              personal: A,
              required: M,
              onChange: _,
              ariaLabel: C,
              invalid: N,
              describedBy: D,
              saved: P,
              scopeControl: E,
            } = e,
            I = void 0 !== M && M,
            L = (0, o.A)(),
            O = (0, s.useRef)(null),
            [U, T] = (0, s.useState)(!1),
            [R, z] = (0, s.useState)(!1)
          w[0] !== L
            ? ((t = L.formatMessage({ id: "environmentSetup.secret.valuePlaceholder", defaultMessage: "Value" })),
              (w[0] = L),
              (w[1] = t))
            : (t = w[1])
          let H = t
          if (void 0 !== P && P) {
            let e
            ;(w[2] !== R || w[3] !== L
              ? ((e = R
                  ? L.formatMessage({
                      id: "restricted.environmentSetup.secret.keepValue",
                      defaultMessage: "Leave blank to keep saved value",
                    })
                  : "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"),
                (w[2] = R),
                (w[3] = L),
                (w[4] = e))
              : (e = w[4]),
              (H = e))
          } else if (void 0 !== A && A) {
            let e
            ;(w[5] !== L
              ? ((e = L.formatMessage({
                  id: "environmentSetup.secret.optionalValue",
                  defaultMessage: "Your value (optional)",
                })),
                (w[5] = L),
                (w[6] = e))
              : (e = w[6]),
              (H = e))
          }
          w[7] !== L || w[8] !== U
            ? ((n = U
                ? L.formatMessage({
                    id: "restricted.environmentSetup.configuration.secret.dialog.hide",
                    defaultMessage: "Hide secret value",
                  })
                : L.formatMessage({
                    id: "restricted.environmentSetup.configuration.secret.dialog.reveal",
                    defaultMessage: "Reveal secret value",
                  })),
              (w[7] = L),
              (w[8] = U),
              (w[9] = n))
            : (n = w[9])
          let $ = n,
            V = 0 === k.length
          ;(w[10] !== U
            ? ((p = () => {
                let e = O.current,
                  t = e?.selectionStart ?? null,
                  n = e?.selectionEnd ?? null
                ;((0, a.flushSync)(() => T(!U)), e?.getBoundingClientRect(), e?.setSelectionRange(t, n))
              }),
              (w[10] = U),
              (w[11] = p))
            : (p = w[11]),
            w[12] === Symbol.for("react.memo_cache_sentinel")
              ? ((f = (0, r.jsx)(c.X9D, {})), (w[12] = f))
              : (f = w[12]),
            w[13] !== S || w[14] !== V || w[15] !== p || w[16] !== $
              ? ((h = (0, r.jsx)(d.$, {
                  "aria-label": $,
                  "aria-controls": S,
                  color: "ghost",
                  disabled: V,
                  size: "inputIcon",
                  onMouseDown: m,
                  onClick: p,
                  children: f,
                })),
                (w[13] = S),
                (w[14] = V),
                (w[15] = p),
                (w[16] = $),
                (w[17] = h))
              : (h = w[17]),
            w[18] !== h || w[19] !== $
              ? ((v = (0, r.jsx)(l.m, { content: $, children: h })), (w[18] = h), (w[19] = $), (w[20] = v))
              : (v = w[20]))
          let F = v
          w[21] !== C || w[22] !== L
            ? ((g =
                C ??
                L.formatMessage({
                  id: "restricted.environmentSetup.input.secret.value",
                  defaultMessage: "Secret value",
                })),
              (w[21] = C),
              (w[22] = L),
              (w[23] = g))
            : (g = w[23])
          let q = U ? "text" : "password",
            K = null == E ? "default" : "segmented",
            B = null == E ? void 0 : F,
            W = E ?? F
          return (
            w[24] === Symbol.for("react.memo_cache_sentinel")
              ? ((x = () => z(!0)), (b = () => z(!1)), (w[24] = x), (w[25] = b))
              : ((x = w[24]), (b = w[25])),
            w[26] !== _ ? ((y = (e) => _(e.target.value)), (w[26] = _), (w[27] = y)) : (y = w[27]),
            w[28] !== D ||
            w[29] !== S ||
            w[30] !== N ||
            w[31] !== H ||
            w[32] !== I ||
            w[33] !== g ||
            w[34] !== q ||
            w[35] !== K ||
            w[36] !== B ||
            w[37] !== W ||
            w[38] !== y ||
            w[39] !== k
              ? ((j = (0, r.jsx)(u.pd, {
                  id: S,
                  ref: O,
                  required: I,
                  "aria-invalid": N,
                  "aria-describedby": D,
                  "data-environment-invalid": N,
                  "aria-label": g,
                  autoComplete: "new-password",
                  placeholder: H,
                  type: q,
                  value: k,
                  variant: K,
                  trailingInlineControl: B,
                  trailingControl: W,
                  onFocus: x,
                  onBlur: b,
                  onChange: y,
                })),
                (w[28] = D),
                (w[29] = S),
                (w[30] = N),
                (w[31] = H),
                (w[32] = I),
                (w[33] = g),
                (w[34] = q),
                (w[35] = K),
                (w[36] = B),
                (w[37] = W),
                (w[38] = y),
                (w[39] = k),
                (w[40] = j))
              : (j = w[40]),
            j
          )
        },
      },
    )
  },
  EkMM(e, t, n) {
    n.d(t, { s: () => S })
    var r = n("alUj"),
      i = n("niyd"),
      l = n("JyQW")
    n("PFi3")
    var s = n("AApV"),
      a = n("VsZQ"),
      o = n("ygO2"),
      d = n("bVeK"),
      c = n("zLIa"),
      u = n("ILsY"),
      m = n("W857"),
      p = n("K489"),
      f = n("Qm3F"),
      h = n("Uokk"),
      v = n("nzx4"),
      g = n("J0Wh"),
      x = n("wU6J")
    function b(e) {
      let t,
        n,
        l,
        c,
        u,
        m,
        p,
        f,
        b,
        w,
        S,
        k,
        A,
        M,
        _,
        C,
        N,
        D,
        P,
        E,
        I = (0, i.c)(55),
        { name: L, value: O, disabled: U, readOnly: T, invalid: R, describedBy: z, onChange: H } = e,
        $ = (0, a.A)(),
        V = (0, s.useId)(),
        [F, q] = (0, s.useState)(null)
      ;(U && null != F && q(null),
        I[0] !== O ? ((t = O.split(",").map(j).filter(y)), (I[0] = O), (I[1] = t)) : (t = I[1]))
      let K = t
      I[2] !== F
        ? ((l =
            null != (n = null == F ? null : (0, x.k9)(F.domains, [F.input], "secret")) &&
            n.entries.length > 0 &&
            0 === n.rejected.length &&
            n.entries.every((e, t) => null == (0, x.rL)(e, n.entries.slice(0, t), { purpose: "secret" }))),
          (I[2] = F),
          (I[3] = n),
          (I[4] = l))
        : ((n = I[3]), (l = I[4]))
      let B = l,
        W = null != F && !U
      ;(I[5] !== U || I[6] !== K
        ? ((c = (e) => {
            q(e && !U ? { domains: K, input: "" } : null)
          }),
          (I[5] = U),
          (I[6] = K),
          (I[7] = c))
        : (c = I[7]),
        I[8] !== $ || I[9] !== L
          ? ((u = $.formatMessage(
              { id: "environmentSetup.review.secret.domainsForSecret", defaultMessage: "Allowed domains for {name}" },
              { name: L },
            )),
            (I[8] = $),
            (I[9] = L),
            (I[10] = u))
          : (u = I[10]),
        I[11] !== K.length
          ? ((m = (0, r.jsx)(h.A, {
              id: "environmentSetup.review.secret.domainCount",
              defaultMessage: "{count, plural, =0 {No domains} one {# domain} other {# domains}}",
              values: { count: K.length },
            })),
            (I[11] = K.length),
            (I[12] = m))
          : (m = I[12]),
        I[13] === Symbol.for("react.memo_cache_sentinel") ? ((p = (0, r.jsx)(d.Aq_, {})), (I[13] = p)) : (p = I[13]),
        I[14] !== z || I[15] !== U || I[16] !== R || I[17] !== u || I[18] !== m
          ? ((f = (0, r.jsx)(v.Wv, {
              asChild: !0,
              children: (0, r.jsxs)(o.$, {
                className: "w-full justify-between",
                "aria-label": u,
                "aria-invalid": R,
                "aria-describedby": z,
                "data-environment-invalid": R,
                color: "outline",
                size: "inputControl",
                disabled: U,
                children: [m, p],
              }),
            })),
            (I[14] = z),
            (I[15] = U),
            (I[16] = R),
            (I[17] = u),
            (I[18] = m),
            (I[19] = f))
          : (f = I[19]),
        I[20] === Symbol.for("react.memo_cache_sentinel")
          ? ((b = (0, r.jsx)(h.A, { id: "environmentSetup.review.secret.domains", defaultMessage: "Allowed domains" })),
            (I[20] = b))
          : (b = I[20]),
        I[21] !== V ? ((w = (0, r.jsx)(v.eO, { id: V, children: b })), (I[21] = V), (I[22] = w)) : (w = I[22]),
        I[23] !== U || I[24] !== F || I[25] !== T
          ? ((S =
              null != F &&
              (0, r.jsx)(g.Y, {
                purpose: "secret",
                disabled: U,
                readOnly: T,
                showErrors: !0,
                domains: F.domains,
                value: F.input,
                onChange: (e) => q({ ...F, domains: e }),
                onInputChange: (e) => q((t) => (null == t ? null : { ...t, input: e })),
              })),
            (I[23] = U),
            (I[24] = F),
            (I[25] = T),
            (I[26] = S))
          : (S = I[26]),
        I[27] === Symbol.for("react.memo_cache_sentinel")
          ? ((k = (0, r.jsx)("p", {
              className: "text-secondary",
              children: (0, r.jsx)(h.A, {
                id: "environmentSetup.review.secret.domainsHelp",
                defaultMessage: "Add at least one exact hostname that can receive this secret",
              }),
            })),
            (I[27] = k))
          : (k = I[27]),
        I[28] !== T
          ? ((A =
              !T &&
              (0, r.jsx)(o.$, {
                color: "secondary",
                size: "compact",
                onClick: () => q(null),
                children: (0, r.jsx)(h.A, { id: "environmentSetup.secret.domainsCancel", defaultMessage: "Cancel" }),
              })),
            (I[28] = T),
            (I[29] = A))
          : (A = I[29]))
      let Z = !T && !B
      return (
        I[30] !== B || I[31] !== U || I[32] !== H || I[33] !== n || I[34] !== T
          ? ((M = () => {
              ;(T || U || !B || H(n.entries.join(", ")), q(null))
            }),
            (I[30] = B),
            (I[31] = U),
            (I[32] = H),
            (I[33] = n),
            (I[34] = T),
            (I[35] = M))
          : (M = I[35]),
        I[36] === Symbol.for("react.memo_cache_sentinel")
          ? ((_ = (0, r.jsx)(h.A, { id: "environmentSetup.secret.domainsDone", defaultMessage: "Done" })), (I[36] = _))
          : (_ = I[36]),
        I[37] !== Z || I[38] !== M
          ? ((C = (0, r.jsx)(o.$, { color: "primary", size: "compact", disabled: Z, onClick: M, children: _ })),
            (I[37] = Z),
            (I[38] = M),
            (I[39] = C))
          : (C = I[39]),
        I[40] !== A || I[41] !== C
          ? ((N = (0, r.jsxs)("div", { className: "flex justify-end gap-2", children: [A, C] })),
            (I[40] = A),
            (I[41] = C),
            (I[42] = N))
          : (N = I[42]),
        I[43] !== w || I[44] !== S || I[45] !== N
          ? ((D = (0, r.jsxs)("div", { className: "flex flex-col gap-3 p-2 text-sm", children: [w, S, k, N] })),
            (I[43] = w),
            (I[44] = S),
            (I[45] = N),
            (I[46] = D))
          : (D = I[46]),
        I[47] !== D || I[48] !== V
          ? ((P = (0, r.jsx)(v.hl, { size: "large", variant: "menu", "aria-labelledby": V, children: D })),
            (I[47] = D),
            (I[48] = V),
            (I[49] = P))
          : (P = I[49]),
        I[50] !== P || I[51] !== W || I[52] !== c || I[53] !== f
          ? ((E = (0, r.jsxs)(v.AM, { open: W, onOpenChange: c, children: [f, P] })),
            (I[50] = P),
            (I[51] = W),
            (I[52] = c),
            (I[53] = f),
            (I[54] = E))
          : (E = I[54]),
        E
      )
    }
    function y(e) {
      return e.length > 0
    }
    function j(e) {
      return e.trim()
    }
    var w = n("MVTZ")
    function S(e) {
      let t,
        n,
        h,
        v,
        g,
        x,
        y,
        j,
        S,
        k,
        A,
        M,
        _,
        C,
        N,
        D,
        P,
        E,
        I,
        L,
        O,
        U = (0, i.c)(89),
        {
          keyInputRef: T,
          secret: R,
          issues: z,
          configuration: H,
          onChange: $,
          onDelete: V,
          readOnly: F,
          disabled: q,
          runningThread: K,
        } = e,
        B = void 0 !== F && F,
        W = void 0 !== q && q,
        Z = void 0 !== K && K,
        Q = (0, a.A)(),
        G = (0, s.useId)()
      if (U[0] !== R) {
        let e = (0, u.oj)(R)
        ;((t =
          R.injectionTarget ??
          ("environment_variable" in e
            ? {
                type: "environment_variable",
                name: e.environment_variable,
                domain: e.allowed_domains?.join(", ") ?? "",
              }
            : {
                type: "http_header",
                name: e.http_header.header_name,
                domain: e.http_header.allowed_domains.join(", "),
              })),
          (U[0] = R),
          (U[1] = t))
      } else t = U[1]
      let Y = t
      if (U[2] !== z || U[3] !== R.id) {
        let e
        ;(U[5] !== R.id
          ? ((e = (e) => {
              let { field: t } = e
              return t === `secret-${R.id}-key`
            }),
            (U[5] = R.id),
            (U[6] = e))
          : (e = U[6]),
          (n = z.find(e)),
          (U[2] = z),
          (U[3] = R.id),
          (U[4] = n))
      } else n = U[4]
      let X = n
      if (U[7] !== z || U[8] !== R.id) {
        let e
        ;(U[10] !== R.id
          ? ((e = (e) => {
              let { field: t } = e
              return t === `secret-${R.id}-value`
            }),
            (U[10] = R.id),
            (U[11] = e))
          : (e = U[11]),
          (h = z.find(e)),
          (U[7] = z),
          (U[8] = R.id),
          (U[9] = h))
      } else h = U[9]
      let J = h
      if (U[12] !== z || U[13] !== R.id) {
        let e
        ;(U[15] !== R.id
          ? ((e = (e) => {
              let { field: t } = e
              return t === `secret-${R.id}-domains`
            }),
            (U[15] = R.id),
            (U[16] = e))
          : (e = U[16]),
          (v = z.find(e)),
          (U[12] = z),
          (U[13] = R.id),
          (U[14] = v))
      } else v = U[14]
      let ee = v
      U[17] !== Q || U[18] !== R.source
        ? ((g =
            "user_provided" === R.source
              ? Q.formatMessage({
                  id: "restricted.environmentSetup.secret.removeRequirement",
                  defaultMessage: "Remove requirement",
                })
              : Q.formatMessage({
                  id: "restricted.environmentSetup.input.secret.delete",
                  defaultMessage: "Delete secret",
                })),
          (U[17] = Q),
          (U[18] = R.source),
          (U[19] = g))
        : (g = U[19])
      let et = g,
        en = R.source ?? "environment",
        er = W || B || (Z && null == H)
      ;(U[20] !== $ || U[21] !== R
        ? ((x = (e) =>
            $({
              ...R,
              source: e,
              optional: "user_provided" === e,
              value: "",
              serverId: void 0,
              origin: void 0,
              personalSecret: void 0,
              isMissing: "environment" === e,
            })),
          (U[20] = $),
          (U[21] = R),
          (U[22] = x))
        : (x = U[22]),
        U[23] !== er || U[24] !== x || U[25] !== en || U[26] !== Y.name
          ? ((y = (0, r.jsx)(w.w, { attached: !0, name: Y.name, source: en, disabled: er, onChange: x })),
            (U[23] = er),
            (U[24] = x),
            (U[25] = en),
            (U[26] = Y.name),
            (U[27] = y))
          : (y = U[27]))
      let ei = y,
        el = Y.name || R.name
      ;(U[28] !== Q
        ? ((j = Q.formatMessage({
            id: "restricted.environmentSetup.input.secret.name.placeholder",
            defaultMessage: "Key",
          })),
          (U[28] = Q),
          (U[29] = j))
        : (j = U[29]),
        U[30] !== Q
          ? ((S = Q.formatMessage({
              id: "restricted.environmentSetup.input.secret.key",
              defaultMessage: "Secret key",
            })),
            (U[30] = Q),
            (U[31] = S))
          : (S = U[31]))
      let es = null != X,
        ea = null == X ? void 0 : `${G}-key`,
        eo = null != X
      ;(U[32] !== $ || U[33] !== R || U[34] !== Y
        ? ((k = (e) =>
            $({
              ...R,
              name: e.target.value,
              serverId: "user_provided" === R.source ? void 0 : R.serverId,
              personalSecret: void 0,
              target: void 0,
              injectionTarget: { ...Y, name: e.target.value },
            })),
          (U[32] = $),
          (U[33] = R),
          (U[34] = Y),
          (U[35] = k))
        : (k = U[35]),
        U[36] !== T ||
        U[37] !== B ||
        U[38] !== j ||
        U[39] !== S ||
        U[40] !== es ||
        U[41] !== ea ||
        U[42] !== eo ||
        U[43] !== k ||
        U[44] !== Y.name
          ? ((A = (0, r.jsx)("div", {
              className: "min-w-0 flex-1 basis-32",
              children: (0, r.jsx)(c.pd, {
                ref: T,
                placeholder: j,
                "aria-label": S,
                "aria-invalid": es,
                "aria-describedby": ea,
                "data-environment-invalid": eo,
                autoComplete: "off",
                maxLength: 128,
                readOnly: B,
                value: Y.name,
                variant: "segmented",
                onChange: k,
              }),
            })),
            (U[36] = T),
            (U[37] = B),
            (U[38] = j),
            (U[39] = S),
            (U[40] = es),
            (U[41] = ea),
            (U[42] = eo),
            (U[43] = k),
            (U[44] = Y.name),
            (U[45] = A))
          : (A = U[45]),
        U[46] !== H ||
        U[47] !== G ||
        U[48] !== Q ||
        U[49] !== $ ||
        U[50] !== Z ||
        U[51] !== ei ||
        U[52] !== R ||
        U[53] !== Y.name ||
        U[54] !== J
          ? ((M = (0, r.jsx)("div", {
              className: "min-w-0 flex-2 basis-64",
              children:
                "user_provided" === R.source
                  ? (0, r.jsx)(
                      m.u,
                      {
                        id: `${G}-value-input`,
                        scopeControl: ei,
                        ariaLabel: Q.formatMessage(
                          { id: "restricted.environmentSetup.batchSecrets.value", defaultMessage: "Value for {name}" },
                          { name: Y.name },
                        ),
                        value: R.value,
                        configuration: H,
                        namespace: "sensitive",
                        name: Y.name,
                        requireValue: Z,
                        saved: null != R.personalSecret || (Z && null != R.serverId),
                        invalid: null != J,
                        describedBy: null == J ? void 0 : `${G}-value`,
                        onChange: (e) => $({ ...R, value: e }),
                      },
                      R.source,
                    )
                  : (0, r.jsx)(
                      f.n,
                      {
                        id: `${G}-value-input`,
                        scopeControl: ei,
                        ariaLabel: Q.formatMessage(
                          { id: "restricted.environmentSetup.batchSecrets.value", defaultMessage: "Value for {name}" },
                          { name: Y.name },
                        ),
                        value: R.value,
                        saved: null != R.serverId && !R.isMissing,
                        invalid: null != J,
                        describedBy: null == J ? void 0 : `${G}-value`,
                        onChange: (e) => $({ ...R, value: e }),
                      },
                      R.source,
                    ),
            })),
            (U[46] = H),
            (U[47] = G),
            (U[48] = Q),
            (U[49] = $),
            (U[50] = Z),
            (U[51] = ei),
            (U[52] = R),
            (U[53] = Y.name),
            (U[54] = J),
            (U[55] = M))
          : (M = U[55]))
      let ed = Y.domain ?? "",
        ec = B && ("environment_variable" !== Y.type || !R.requested),
        eu = null != ee,
        em = null == ee ? void 0 : `${G}-domains`
      return (
        U[56] !== $ || U[57] !== R || U[58] !== Y
          ? ((_ = (e) => $({ ...R, target: void 0, injectionTarget: { ...Y, domain: e } })),
            (U[56] = $),
            (U[57] = R),
            (U[58] = Y),
            (U[59] = _))
          : (_ = U[59]),
        U[60] !== W || U[61] !== ed || U[62] !== ec || U[63] !== eu || U[64] !== em || U[65] !== _ || U[66] !== Y.name
          ? ((C = (0, r.jsx)("div", {
              className: "w-36 shrink-0",
              children: (0, r.jsx)(b, {
                name: Y.name,
                value: ed,
                disabled: W,
                readOnly: ec,
                invalid: eu,
                describedBy: em,
                onChange: _,
              }),
            })),
            (U[60] = W),
            (U[61] = ed),
            (U[62] = ec),
            (U[63] = eu),
            (U[64] = em),
            (U[65] = _),
            (U[66] = Y.name),
            (U[67] = C))
          : (C = U[67]),
        U[68] !== A || U[69] !== M || U[70] !== C
          ? ((N = (0, r.jsxs)("div", {
              className: "flex min-w-0 flex-1 flex-wrap items-start gap-2",
              children: [A, M, C],
            })),
            (U[68] = A),
            (U[69] = M),
            (U[70] = C),
            (U[71] = N))
          : (N = U[71]),
        U[72] === Symbol.for("react.memo_cache_sentinel") ? ((D = (0, r.jsx)(d.cSG, {})), (U[72] = D)) : (D = U[72]),
        U[73] !== V || U[74] !== et
          ? ((P = (0, r.jsx)(o.$, { "aria-label": et, color: "ghost", size: "icon", onClick: V, children: D })),
            (U[73] = V),
            (U[74] = et),
            (U[75] = P))
          : (P = U[75]),
        U[76] !== et || U[77] !== P
          ? ((E = (0, r.jsx)("div", {
              className: "flex h-10 w-8 shrink-0 items-center justify-center",
              children: (0, r.jsx)(l.m, { content: et, children: P }),
            })),
            (U[76] = et),
            (U[77] = P),
            (U[78] = E))
          : (E = U[78]),
        U[79] !== N || U[80] !== E
          ? ((I = (0, r.jsxs)("div", { className: "flex min-w-0 items-start gap-2", children: [N, E] })),
            (U[79] = N),
            (U[80] = E),
            (U[81] = I))
          : (I = U[81]),
        U[82] !== G || U[83] !== z
          ? ((L =
              z.length > 0
                ? (0, r.jsx)("div", {
                    className: "flex flex-col gap-2",
                    children: z.map((e) =>
                      (0, r.jsx)(p.o, { id: `${G}-${e.field?.split("-").at(-1)}`, issue: e }, e.field),
                    ),
                  })
                : null),
            (U[82] = G),
            (U[83] = z),
            (U[84] = L))
          : (L = U[84]),
        U[85] !== el || U[86] !== I || U[87] !== L
          ? ((O = (0, r.jsxs)("div", {
              className: "flex min-w-0 flex-col gap-2",
              "aria-label": el,
              role: "group",
              children: [I, L],
            })),
            (U[85] = el),
            (U[86] = I),
            (U[87] = L),
            (U[88] = O))
          : (O = U[88]),
        O
      )
    }
  },
  MVTZ(e, t, n) {
    var r = n("alUj"),
      i = n("niyd"),
      l = n("G6xx"),
      s = n("cFNI"),
      a = n("VsZQ"),
      o = n("Uokk"),
      d = n("ygO2"),
      c = n("MrQ5"),
      u = n("HOLv"),
      m = n("bVeK")
    let p = { environment: l.P, user_provided: s.x }
    n.d(
      t,
      {},
      {
        W: function (e) {
          let t,
            n,
            l,
            s = (0, i.c)(10),
            { source: o, showLabel: d } = e,
            c = (0, a.A)(),
            m = "user_provided" === o
          s[0] !== c || s[1] !== m
            ? ((t = m
                ? c.formatMessage({ id: "environmentSetup.review.secret.personal", defaultMessage: "Personal" })
                : c.formatMessage({ id: "environmentSetup.review.secret.environment", defaultMessage: "Environment" })),
              (s[0] = c),
              (s[1] = m),
              (s[2] = t))
            : (t = s[2])
          let f = t,
            h = p[o]
          s[3] !== f || s[4] !== h
            ? ((n = (0, r.jsx)(u.I, { asset: h, label: f })), (s[3] = f), (s[4] = h), (s[5] = n))
            : (n = s[5])
          let v = void 0 !== d && d ? f : null
          return (
            s[6] !== f || s[7] !== n || s[8] !== v
              ? ((l = (0, r.jsxs)("span", {
                  title: f,
                  className: "inline-flex shrink-0 items-center gap-1.5",
                  children: [n, v],
                })),
                (s[6] = f),
                (s[7] = n),
                (s[8] = v),
                (s[9] = l))
              : (l = s[9]),
            l
          )
        },
        w: function (e) {
          let t,
            n,
            l,
            s,
            f,
            h,
            v,
            g,
            x,
            b,
            y,
            j,
            w,
            S,
            k,
            A,
            M,
            _ = (0, i.c)(38),
            { name: C, source: N, disabled: D, attached: P, onChange: E } = e,
            I = void 0 !== P && P,
            L = (0, a.A)(),
            O = I ? "ghostActive" : "outline",
            U = I ? "inputSelect" : "settingsSelect"
          return (
            _[0] !== L || _[1] !== C
              ? ((t = L.formatMessage(
                  { id: "environmentSetup.review.secret.scope", defaultMessage: "Scope for {name}" },
                  { name: C },
                )),
                (_[0] = L),
                (_[1] = C),
                (_[2] = t))
              : (t = _[2]),
            _[3] !== N
              ? ((n =
                  "user_provided" === N
                    ? (0, r.jsx)(o.A, { id: "environmentSetup.review.secret.personal", defaultMessage: "Personal" })
                    : (0, r.jsx)(o.A, {
                        id: "environmentSetup.review.secret.environment",
                        defaultMessage: "Environment",
                      })),
                (_[3] = N),
                (_[4] = n))
              : (n = _[4]),
            _[5] === Symbol.for("react.memo_cache_sentinel") ? ((l = (0, r.jsx)(m.Aq_, {})), (_[5] = l)) : (l = _[5]),
            _[6] !== D || _[7] !== O || _[8] !== U || _[9] !== t || _[10] !== n
              ? ((s = (0, r.jsxs)(d.$, {
                  className: "w-36 justify-between",
                  color: O,
                  size: U,
                  disabled: D,
                  "aria-label": t,
                  children: [n, l],
                })),
                (_[6] = D),
                (_[7] = O),
                (_[8] = U),
                (_[9] = t),
                (_[10] = n),
                (_[11] = s))
              : (s = _[11]),
            _[12] === Symbol.for("react.memo_cache_sentinel")
              ? ((f = (0, r.jsx)(c.ms.SectionLabel, {
                  children: (0, r.jsx)(o.A, { id: "environmentSetup.secret.typeOfKey", defaultMessage: "Type of key" }),
                })),
                (_[12] = f))
              : (f = _[12]),
            _[13] === Symbol.for("react.memo_cache_sentinel")
              ? ((h = (0, r.jsx)(u.I, { asset: p.environment, className: "shrink-0" })), (_[13] = h))
              : (h = _[13]),
            _[14] !== E || _[15] !== N
              ? ((v = () => "environment" !== N && E("environment")), (_[14] = E), (_[15] = N), (_[16] = v))
              : (v = _[16]),
            _[17] === Symbol.for("react.memo_cache_sentinel")
              ? ((g = (0, r.jsx)(o.A, {
                  id: "environmentSetup.review.secret.environmentHelp",
                  defaultMessage: "All users of this environment can use this value",
                })),
                (x = (0, r.jsx)(o.A, {
                  id: "environmentSetup.review.secret.environment",
                  defaultMessage: "Environment",
                })),
                (_[17] = g),
                (_[18] = x))
              : ((g = _[17]), (x = _[18])),
            _[19] !== D || _[20] !== v
              ? ((b = (0, r.jsx)(c.ms.RadioItem, {
                  variant: "descriptive",
                  disabled: D,
                  icon: h,
                  value: "environment",
                  onSelect: v,
                  SubText: g,
                  children: x,
                })),
                (_[19] = D),
                (_[20] = v),
                (_[21] = b))
              : (b = _[21]),
            _[22] === Symbol.for("react.memo_cache_sentinel")
              ? ((y = (0, r.jsx)(u.I, { asset: p.user_provided, className: "shrink-0" })), (_[22] = y))
              : (y = _[22]),
            _[23] !== E || _[24] !== N
              ? ((j = () => "user_provided" !== N && E("user_provided")), (_[23] = E), (_[24] = N), (_[25] = j))
              : (j = _[25]),
            _[26] === Symbol.for("react.memo_cache_sentinel")
              ? ((w = (0, r.jsx)(o.A, {
                  id: "environmentSetup.review.secret.personalHelp",
                  defaultMessage: "Each user can add their own key",
                })),
                (S = (0, r.jsx)(o.A, { id: "environmentSetup.review.secret.personal", defaultMessage: "Personal" })),
                (_[26] = w),
                (_[27] = S))
              : ((w = _[26]), (S = _[27])),
            _[28] !== D || _[29] !== j
              ? ((k = (0, r.jsx)(c.ms.RadioItem, {
                  variant: "descriptive",
                  disabled: D,
                  icon: y,
                  value: "user_provided",
                  onSelect: j,
                  SubText: w,
                  children: S,
                })),
                (_[28] = D),
                (_[29] = j),
                (_[30] = k))
              : (k = _[30]),
            _[31] !== N || _[32] !== b || _[33] !== k
              ? ((A = (0, r.jsxs)(c.ms.RadioGroup, { value: N, children: [b, k] })),
                (_[31] = N),
                (_[32] = b),
                (_[33] = k),
                (_[34] = A))
              : (A = _[34]),
            _[35] !== A || _[36] !== s
              ? ((M = (0, r.jsxs)(c.Ab, { contentWidth: "panel", triggerButton: s, children: [f, A] })),
                (_[35] = A),
                (_[36] = s),
                (_[37] = M))
              : (M = _[37]),
            M
          )
        },
      },
    )
  },
  qE8B(e, t, n) {
    function r(e) {
      return "Enter" === e.key && (e.metaKey || e.ctrlKey)
    }
    n.d(
      t,
      {},
      {
        I: r,
        V: function (e) {
          r(e) && (e.preventDefault(), e.currentTarget.form?.requestSubmit())
        },
      },
    )
  },
  WT8y(e, t, n) {
    var r = n("oo2L")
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
          let i = new URL(
            null == n ? "/plugins" : `/plugins/${encodeURIComponent(n)}`,
            t?.trim() || "https://chatgpt.com",
          )
          return (
            i.searchParams.set("no_universal_links", "1"),
            (i.hash =
              null == n
                ? `settings/Connectors?${new URLSearchParams({ connector: e, "product-sku": (0, r.MR)(), referrer: "codex" })}`
                : `settings/Plugins/${encodeURIComponent(n)}?product-sku=CODEX`),
            i.toString()
          )
        },
      },
    )
  },
  mYWF(e, t, n) {
    var r = n("meUz"),
      i = n("oo2L"),
      l = n("hOO0"),
      s = n("ReGc"),
      a = n("WT8y")
    async function o(e, { appId: t, appName: n }) {
      let a = await e.query.getOrFetch(s.a)
      return new URL(
        (0, i.Cj)({ id: (0, l.$)(t), name: n, installUrl: new URL(a.chatGptDesktopAuthOrigin ?? r.WaA).origin }),
      )
    }
    n.d(t, { Hd: () => o, Y2: () => a.x, x1: () => a.Q })
  },
  BSnr(e, t, n) {
    n.d(t, { X: () => s })
    var r = n("alUj"),
      i = n("niyd"),
      l = n("on57")
    let s = Object.assign(
      function (e) {
        let t,
          n,
          s = (0, i.c)(6),
          { children: a, id: o, className: d } = e
        return (
          s[0] !== d ? ((t = (0, l.A)("flex flex-col", d)), (s[0] = d), (s[1] = t)) : (t = s[1]),
          s[2] !== a || s[3] !== o || s[4] !== t
            ? ((n = (0, r.jsx)("section", { id: o, className: t, children: a })),
              (s[2] = a),
              (s[3] = o),
              (s[4] = t),
              (s[5] = n))
            : (n = s[5]),
          n
        )
      },
      {
        Header: function (e) {
          let t,
            n,
            s,
            a,
            o,
            d,
            c,
            u = (0, i.c)(36),
            {
              title: m,
              subtitle: p,
              actions: f,
              actionsAlignment: h,
              className: v,
              size: g,
              showDivider: x,
              titleGap: b,
              spacing: y,
              subtitlePlacement: j,
              subtitleWrap: w,
            } = e,
            S = void 0 === g ? "default" : g,
            k = void 0 === y ? "default" : y,
            A = void 0 === j ? "below-title" : j,
            M = void 0 === w ? "balance" : w,
            _ = null != m,
            C = null != p,
            N = null != f,
            D = "compact" === S
          u[0] !== D || u[1] !== S || u[2] !== p || u[3] !== A || u[4] !== M
            ? ((t = p
                ? (0, r.jsx)("div", {
                    className: (0, l.A)(
                      "font-normal text-secondary group-data-[density=compact]/settings:text-wrap",
                      "balance" === M ? "text-balance" : "text-wrap",
                      D && "text-xs leading-4",
                      "overview" === S && "text-settings-overview-subtitle",
                      !D && "overview" !== S && "text-sm leading-[18px]",
                      "below-header" === A && "w-full",
                    ),
                    children: p,
                  })
                : null),
              (u[0] = D),
              (u[1] = S),
              (u[2] = p),
              (u[3] = A),
              (u[4] = M),
              (u[5] = t))
            : (t = u[5])
          let P = t
          if (!_ && !C && !N) {
            let e
            return (
              u[6] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, r.jsx)(r.Fragment, {})), (u[6] = e))
                : (e = u[6]),
              e
            )
          }
          let E =
              _ &&
              (void 0 === x || x) &&
              "overview" !== S &&
              "[[data-settings-panel]_&]:border-b [[data-settings-panel]_&]:border-default",
            I = "below-header" === A ? "flex-wrap gap-x-4 gap-y-0.5" : "gap-4",
            L = C && "compact" === k && "pb-2",
            O = C && "compact" !== k && "pb-3",
            U = !C && "overview" === S && "items-center pb-3"
          u[7] !== v ||
          u[8] !== C ||
          u[9] !== D ||
          u[10] !== S ||
          u[11] !== k ||
          u[12] !== L ||
          u[13] !== O ||
          u[14] !== U ||
          u[15] !== E ||
          u[16] !== I
            ? ((n = (0, l.A)(
                "flex justify-between group-data-[density=compact]/settings:min-h-0 group-data-[density=compact]/settings:pb-3",
                E,
                I,
                L,
                O,
                U,
                !C &&
                  "overview" !== S &&
                  (0, l.A)("items-center pb-1.5", "compact" === k ? "min-h-8" : "min-h-toolbar"),
                C && D && "items-center",
                C && !D && "items-start",
                v,
              )),
              (u[7] = v),
              (u[8] = C),
              (u[9] = D),
              (u[10] = S),
              (u[11] = k),
              (u[12] = L),
              (u[13] = O),
              (u[14] = U),
              (u[15] = E),
              (u[16] = I),
              (u[17] = n))
            : (n = u[17])
          let T =
            "none" === (void 0 === b ? "default" : b)
              ? "gap-0"
              : "gap-0.5 group-data-[density=compact]/settings:gap-0.75"
          ;(u[18] !== T ? ((s = (0, l.A)("flex min-w-0 flex-1 flex-col", T)), (u[18] = T), (u[19] = s)) : (s = u[19]),
            u[20] !== C || u[21] !== S || u[22] !== m
              ? ((a = m
                  ? (0, r.jsx)("div", {
                      className: (0, l.A)(
                        "text-default group-data-[density=compact]/settings:text-lg group-data-[density=compact]/settings:leading-5",
                        "overview" === S ? "text-settings-overview-title font-settings-overview" : "font-medium",
                        "compact" === S && "text-sm leading-[18px]",
                        ("large" === S || ("default" === S && C)) && "text-lg",
                        ("base" === S || ("default" === S && !C)) && "text-base",
                      ),
                      children: m,
                    })
                  : null),
                (u[20] = C),
                (u[21] = S),
                (u[22] = m),
                (u[23] = a))
              : (a = u[23]))
          let R = "below-title" === A ? P : null
          ;(u[24] !== s || u[25] !== a || u[26] !== R
            ? ((o = (0, r.jsxs)("div", { className: s, children: [a, R] })),
              (u[24] = s),
              (u[25] = a),
              (u[26] = R),
              (u[27] = o))
            : (o = u[27]),
            u[28] !== f || u[29] !== h
              ? ((d = f
                  ? (0, r.jsx)("div", {
                      className: (0, l.A)("flex items-center gap-2", "end" === h && "self-end"),
                      children: f,
                    })
                  : null),
                (u[28] = f),
                (u[29] = h),
                (u[30] = d))
              : (d = u[30]))
          let z = "below-header" === A ? P : null
          return (
            u[31] !== n || u[32] !== o || u[33] !== d || u[34] !== z
              ? ((c = (0, r.jsxs)("div", { className: n, children: [o, d, z] })),
                (u[31] = n),
                (u[32] = o),
                (u[33] = d),
                (u[34] = z),
                (u[35] = c))
              : (c = u[35]),
            c
          )
        },
        Content: function (e) {
          let t,
            n,
            s = (0, i.c)(5),
            { children: a, className: o } = e
          return (
            s[0] !== o ? ((t = (0, l.A)("flex flex-col gap-1.5", o)), (s[0] = o), (s[1] = t)) : (t = s[1]),
            s[2] !== a || s[3] !== t
              ? ((n = (0, r.jsx)("div", { className: t, children: a })), (s[2] = a), (s[3] = t), (s[4] = n))
              : (n = s[4]),
            n
          )
        },
        Footer: function (e) {
          let t,
            n,
            s = (0, i.c)(6),
            { children: a, className: o, variant: d } = e,
            c =
              "action" === (void 0 === d ? "description" : d)
                ? "pt-4 text-sm leading-5"
                : "px-4 pt-1.5 text-xs leading-4"
          return (
            s[0] !== o || s[1] !== c
              ? ((t = (0, l.A)("text-balance text-secondary", c, o)), (s[0] = o), (s[1] = c), (s[2] = t))
              : (t = s[2]),
            s[3] !== a || s[4] !== t
              ? ((n = (0, r.jsx)("div", { className: t, children: a })), (s[3] = a), (s[4] = t), (s[5] = n))
              : (n = s[5]),
            n
          )
        },
      },
    )
  },
  Qm87(e, t, n) {
    n.d(t, { Q: () => _ })
    var r = n("ObQn"),
      i = n("EZOS"),
      l = n("m1kg"),
      s = n("pewT"),
      a = n("QAUP"),
      o = n("F8sL"),
      d = n("jrNS"),
      c = n("Cj8G"),
      u = n("FD46"),
      m = n("Mv7H"),
      p = n("ZpUu"),
      f = n("XS7q"),
      h = n("wj86"),
      v = n("XxGr"),
      g = n("NoFj"),
      x = n("QgHN"),
      b = n("tLJH"),
      y = n("yAPY"),
      j = n("AApV")
    let w = "u" < typeof window ? j.useEffect : j.useLayoutEffect
    function S(e, t, n) {
      return (0, a.t)(e ?? void 0, n.oldFile ?? void 0) && (0, a.t)(t ?? void 0, n.newFile ?? void 0)
    }
    function k(e, t, n) {
      return {
        fileDiff: n?.fileDiff != null && (0, d.m)(e, n.fileDiff.stale) ? n.fileDiff.installed : e,
        lineAnnotations: n?.annotations != null && t === n.annotations.stale ? n.annotations.installed : t,
      }
    }
    function A({
      options: e,
      controlledSelection: t,
      hasCustomHeader: n,
      hasGutterRenderUtility: r,
      onEditChange: i,
      onEditComplete: l,
    }) {
      return {
        ...e,
        controlledSelection: t,
        renderCustomHeader: n ? h.Zk : e?.renderCustomHeader,
        renderGutterUtility: r ? h.Zk : e?.renderGutterUtility,
        onEditChange: i,
        onEditComplete: l,
      }
    }
    var M = n("alUj")
    function _({
      fileDiff: e,
      options: t,
      editorOptions: n,
      editStateKey: a,
      metrics: h,
      deferCleanup: C,
      lineAnnotations: N,
      selectedLines: D,
      className: P,
      style: E,
      prerenderedHTML: I,
      renderAnnotation: L,
      renderCustomHeader: O,
      renderHeaderPrefix: U,
      renderHeaderFilenameSuffix: T,
      renderHeaderMetadata: R,
      renderGutterUtility: z,
      disableWorkerPool: H = !1,
      edit: $ = !1,
      onEditChange: V,
      onEditComplete: F,
    }) {
      let {
          ref: q,
          getHoveredLine: K,
          getAnnotationSlotName: B,
          fileDiff: W,
          lineAnnotations: Z,
        } = (function ({
          fileDiff: e,
          oldFile: t,
          newFile: n,
          options: i,
          editorOptions: l,
          editStateKey: a,
          lineAnnotations: h,
          selectedLines: M,
          prerenderedHTML: _,
          metrics: C,
          deferCleanup: N,
          hasGutterRenderUtility: D,
          hasCustomHeader: P,
          disableWorkerPool: E,
          edit: I,
          onEditChange: L,
          onEditComplete: O,
        }) {
          let U = (0, g.Te)(),
            T = void 0 !== M,
            R = (0, j.useContext)(v.Al),
            z = (0, f.Bi)(),
            H = (0, p.K)((e) => L?.(e)),
            $ = null != L ? H : void 0,
            V = (0, j.useRef)(null),
            F = (0, p.K)((r) => {
              let i = O?.(r) ?? "reject"
              return (
                "accept" === i &&
                  (V.current = {
                    fileDiff: { installed: r.fileDiff, stale: r.originalFileDiff },
                    filePair:
                      null == e
                        ? {
                            fileDiff: r.fileDiff,
                            installed: { oldFile: r.oldFile, newFile: r.newFile },
                            stale: { oldFile: t ?? null, newFile: n ?? null },
                          }
                        : null,
                    annotations: { installed: r.lineAnnotations, stale: r.originalLineAnnotations },
                  }),
                i
              )
            }),
            q = null != O ? F : void 0,
            K = (function ({ acceptedCache: e, fileDiff: t, newFile: n, oldFile: r, parseDiffOptions: i }) {
              return (0, j.useMemo)(() => {
                if (null != t) return t
                let { current: l } = e,
                  s = l?.filePair
                if (null != l && null != s) {
                  if (S(r, n, s.stale) || S(r, n, s.installed)) return s.fileDiff
                  l.filePair = null
                }
                return (0, c.$)(r ?? null, n ?? null, i)
              }, [e, t, r, n, i])
            })({ acceptedCache: V, fileDiff: e, newFile: n, oldFile: t, parseDiffOptions: i?.parseDiffOptions }),
            B = (0, j.useRef)(null),
            W = (0, j.useRef)(null),
            Z = (0, j.useRef)(null),
            Q = (0, b.C)(),
            G = k(K, h, V.current),
            Y = (0, y.J)(B, G) ?? { fileDiff: K, lineAnnotations: h ?? r.iG },
            X = (0, x.m)(),
            J = (0, p.K)(() => {
              if (null == z) throw Error("FileDiff: EditContext is not attached")
              return z("file-diff", l ?? {}, a)
            }),
            ee = (0, p.K)((e) => {
              if ((Z.current?.(), (Z.current = null), null != e)) {
                let t = W.current
                if (null != B.current) {
                  if (t?.fileContainer === e && t.simpleVirtualizer === U && t.poolManager === R)
                    return void B.current.resume()
                  ;(B.current.cleanUp(), X.forget())
                }
                ;((W.current = { fileContainer: e, simpleVirtualizer: U, poolManager: R }),
                  null != U
                    ? (B.current = new m.V(
                        A({
                          controlledSelection: T,
                          hasCustomHeader: P,
                          hasGutterRenderUtility: D,
                          onEditChange: $,
                          onEditComplete: q,
                          options: i,
                        }),
                        U,
                        C,
                        !E ? R : void 0,
                        Q,
                      ))
                    : (B.current = new u.Q(
                        A({
                          controlledSelection: T,
                          hasCustomHeader: P,
                          hasGutterRenderUtility: D,
                          onEditChange: $,
                          onEditComplete: q,
                          options: i,
                        }),
                        !E ? R : void 0,
                        Q,
                      )),
                  B.current.hydrate({ fileDiff: K, fileContainer: e, lineAnnotations: h, prerenderedHTML: _ }))
              } else {
                if (null == B.current)
                  throw Error("useFileDiffInstance: A FileDiff instance should exist when unmounting")
                let e = B.current,
                  t = () => {
                    ;(e.cleanUp(), (B.current = null), (W.current = null), X.forget())
                  }
                null == N || I || X.isAttached() ? t() : (e.suspend(), (Z.current = N(t)))
              }
            })
          w(() => {
            let { current: e } = B
            if (null == e) return
            let t = A({
                controlledSelection: T,
                hasCustomHeader: P,
                hasGutterRenderUtility: D,
                onEditChange: $,
                onEditComplete: q,
                options: i,
              }),
              n = !(0, s.l)(e.options, t)
            ;(e.setOptions(t), I || X.detach())
            let r = (function (e, t, n) {
              let { current: r } = n,
                i = k(e, t, r)
              return (
                null == r ||
                  (null == r.fileDiff || (0, d.m)(e, r.fileDiff.stale) || (r.fileDiff = null),
                  t !== r.annotations?.stale && (r.annotations = null),
                  null == r.fileDiff && null == r.annotations && null == r.filePair && (n.current = null)),
                i
              )
            })(K, h, V)
            if (
              (e.render({ forceRender: n, fileDiff: r.fileDiff, lineAnnotations: r.lineAnnotations }),
              void 0 !== M && e.setSelectedLines(M),
              I)
            ) {
              if (null == z) throw Error("FileDiff: EditContext is not attached")
              X.attachWhenReady(
                e,
                () =>
                  (function (e, t) {
                    let n = t()
                    try {
                      return n.edit(e)
                    } catch (e) {
                      throw (n.cleanUp(), e)
                    }
                  })(e, J),
                Q,
              )
            }
          })
          let et = (0, j.useCallback)(() => B.current?.getHoveredLine(), []),
            en = (0, j.useCallback)((e) => B.current?.getAnnotationSlotName(e) ?? (0, o.V)(e), [])
          return { ...Y, ref: ee, getHoveredLine: et, getAnnotationSlotName: en }
        })({
          fileDiff: e,
          options: t,
          editorOptions: n,
          editStateKey: a,
          metrics: h,
          deferCleanup: C,
          lineAnnotations: N,
          selectedLines: D,
          prerenderedHTML: I,
          hasGutterRenderUtility: null != z,
          hasCustomHeader: null != O,
          disableWorkerPool: H,
          edit: $,
          onEditChange: V,
          onEditComplete: F,
        }),
        Q = (0, i.z)({
          fileDiff: W,
          renderCustomHeader: O,
          renderHeaderPrefix: U,
          renderHeaderFilenameSuffix: T,
          renderHeaderMetadata: R,
          renderAnnotation: L,
          renderGutterUtility: z,
          lineAnnotations: Z,
          getHoveredLine: K,
          getAnnotationSlotName: B,
        })
      return (0, M.jsx)(r.mZ, { ref: q, className: P, style: E, children: (0, l.$)(Q, I) })
    }
  },
  EZOS(e, t, n) {
    n.d(t, { z: () => a })
    var r = n("ObQn"),
      i = n("F8sL"),
      l = n("wj86"),
      s = n("alUj")
    function a({
      fileDiff: e,
      actions: t,
      renderCustomHeader: n,
      renderHeaderPrefix: o,
      renderHeaderFilenameSuffix: d,
      renderHeaderMetadata: c,
      renderAnnotation: u,
      renderGutterUtility: m,
      renderMergeConflictUtility: p,
      lineAnnotations: f,
      getHoveredLine: h,
      getInstance: v,
      getAnnotationSlotName: g = i.V,
    }) {
      let x = n?.(e),
        b = o?.(e),
        y = d?.(e),
        j = c?.(e)
      return (0, s.jsxs)(s.Fragment, {
        children: [
          null != x
            ? (0, s.jsx)("div", { slot: r.fv, children: x })
            : (0, s.jsxs)(s.Fragment, {
                children: [
                  null != b && (0, s.jsx)("div", { slot: "header-prefix", children: b }),
                  null != y && (0, s.jsx)("div", { slot: "header-filename-suffix", children: y }),
                  null != j && (0, s.jsx)("div", { slot: "header-metadata", children: j }),
                ],
              }),
          null != u && f?.map((t, n) => (0, s.jsx)("div", { slot: g(t), children: u(t, e) }, n)),
          null != t &&
            null != p &&
            null != v &&
            t.map((t) => {
              var n
              let r
              if (null == t) return
              let i =
                null !=
                (r = (function (e, t) {
                  let n = t.hunks[e.hunkIndex]
                  if (null != n)
                    return {
                      hunkIndex: e.hunkIndex,
                      lineIndex: (function (e, t) {
                        let n = e.unifiedLineStart
                        for (let r = 0; r < t; r++) {
                          let t = e.hunkContent[r]
                          n += "context" === t.type ? t.lines : t.deletions + t.additions
                        }
                        return n
                      })(n, e.startContentIndex),
                    }
                })((n = t), e))
                  ? (function ({ hunkIndex: e, lineIndex: t, conflictIndex: n }) {
                      return `merge-conflict-action-${e}-${t}-${n}`
                    })({ hunkIndex: r.hunkIndex, lineIndex: r.lineIndex, conflictIndex: n.conflictIndex })
                  : void 0
              return (0, s.jsx)("div", { slot: i, style: l.rS, children: p(t, v) }, i)
            }),
          null != m && (0, s.jsx)("div", { slot: "gutter-utility-slot", style: l.C0, children: m(h) }),
        ],
      })
    }
  },
  W9Ad(e, t, n) {
    n.d(t, { qg: () => v })
    let r = /^(\d{4}-\d{2}-\d{2})?[T ]?(?:(\d{2}):\d{2}(?::\d{2}(?:\.\d+)?)?)?(Z|[-+]\d{2}:\d{2})?$/i
    class i extends Date {
      #e = !1
      #t = !1
      #n = null
      constructor(e) {
        let t = !0,
          n = !0,
          i = "Z"
        if ("string" == typeof e) {
          let l = e.match(r)
          l
            ? (l[1] || ((t = !1), (e = `0000-01-01T${e}`)),
              (n = !!l[2]) && " " === e[10] && (e = e.replace(" ", "T")),
              l[2] && +l[2] > 23 ? (e = "") : ((i = l[3] || null), (e = e.toUpperCase()), !i && n && (e += "Z")))
            : (e = "")
        }
        ;(super(e), isNaN(this.getTime()) || ((this.#e = t), (this.#t = n), (this.#n = i)))
      }
      isDateTime() {
        return this.#e && this.#t
      }
      isLocal() {
        return !this.#e || !this.#t || !this.#n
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
        if (null === this.#n) return e.slice(0, -1)
        if ("Z" === this.#n) return e
        let t = 60 * this.#n.slice(1, 3) + +this.#n.slice(4, 6)
        return (
          (t = "-" === this.#n[0] ? t : -t),
          new Date(this.getTime() - 6e4 * t).toISOString().slice(0, -1) + this.#n
        )
      }
      static wrapAsOffsetDateTime(e, t = "Z") {
        let n = new i(e)
        return ((n.#n = t), n)
      }
      static wrapAsLocalDateTime(e) {
        let t = new i(e)
        return ((t.#n = null), t)
      }
      static wrapAsLocalDate(e) {
        let t = new i(e)
        return ((t.#t = !1), (t.#n = null), t)
      }
      static wrapAsLocalTime(e) {
        let t = new i(e)
        return ((t.#e = !1), (t.#n = null), t)
      }
    }
    class l extends Error {
      options
      line
      column
      codeblock
      constructor(e, t) {
        var n, r
        let i,
          [l, s] = ((n = t.toml), (r = t.ptr), [(i = n.slice(0, r).split(/\r\n|\n|\r/g)).length, i.pop().length + 1]),
          a = (function (e, t, n) {
            let r = e.split(/\r\n|\n|\r/g),
              i = "",
              l = (0 | Math.log10(t + 1)) + 1
            for (let e = t - 1; e <= t + 1; e++) {
              let s = r[e - 1]
              s &&
                ((i += e.toString().padEnd(l, " ")),
                (i += ":  "),
                (i += s),
                (i += "\n"),
                e === t && ((i += " ".repeat(l + n + 2)), (i += "^\n")))
            }
            return i
          })(t.toml, l, s)
        ;(super(
          `Invalid TOML document: ${e}

${a}`,
          t,
        ),
          (this.options = t),
          (this.line = l),
          (this.column = s),
          (this.codeblock = a))
      }
    }
    function s(e, t = 0) {
      let n = e.indexOf("\n", t)
      return (13 === e.charCodeAt(n - 1) && n--, n)
    }
    function a(e) {
      for (; e.p < e.s.length; e.p++) {
        let t = e.s.charCodeAt(e.p)
        if (10 === t) break
        if (13 === t && 10 === e.s.charCodeAt(e.p + 1)) {
          e.p++
          break
        }
        if ((t < 32 && 9 !== t) || 127 === t)
          throw new l("control characters are not allowed in comments", { toml: e.s, ptr: e.p })
      }
    }
    function o(e, t, n) {
      let r
      for (;;) {
        for (
          ;
          32 === (r = e.s.charCodeAt(e.p)) ||
          9 === r ||
          (!t && (10 === r || (13 === r && 10 === e.s.charCodeAt(e.p + 1))));
        )
          e.p++
        if (n || 35 !== r) break
        a(e)
      }
    }
    let d = /^((0x[0-9a-fA-F](_?[0-9a-fA-F])*)|(([+-]|0[ob])?\d(_?\d)*))$/,
      c = /^[+-]?\d(_?\d)*(\.\d(_?\d)*)?([eE][+-]?\d(_?\d)*)?$/,
      u = /^[+-]?0[0-9_]/
    function m(e) {
      let t = e.p,
        n = e.s.charCodeAt(e.p++),
        r = n,
        i = 39 === n,
        s = n === e.s.charCodeAt(e.p) && n === e.s.charCodeAt(e.p + 1)
      s && (10 === (n = e.s.charCodeAt((e.p += 2))) ? e.p++ : 13 === n && 10 === e.s.charCodeAt(e.p + 1) && (e.p += 2))
      let a = "",
        o = e.p,
        d = 0
      for (; e.p < e.s.length; e.p++)
        if (((n = e.s.charCodeAt(e.p)), s && (10 === n || (13 === n && 10 === e.s.charCodeAt(e.p + 1))))) d = d && 3
        else if ((n < 32 && 9 !== n) || 127 === n)
          throw new l("control characters are not allowed in strings", { toml: e.s, ptr: e.p })
        else if ((!d || 3 === d) && n === r && (!s || (e.s.charCodeAt(e.p + 1) === r && e.s.charCodeAt(e.p + 2) === r)))
          return (
            s && (e.s.charCodeAt(e.p + 3) === r && e.p++, e.s.charCodeAt(e.p + 3) === r && e.p++),
            d || (a += e.s.slice(o, e.p)),
            (e.p += s ? 3 : 1),
            a
          )
        else if (d) {
          if (1 === d)
            if (120 === n || 117 === n || 85 === n) {
              let t = 0,
                r = 120 === n ? 2 : 117 === n ? 4 : 8
              for (let n = 0; n < r; n++, e.p++) {
                let n = e.s.charCodeAt(e.p + 1),
                  r =
                    n >= 48 && n <= 57
                      ? n - 48
                      : n >= 65 && n <= 70
                        ? n - 65 + 10
                        : n >= 97 && n <= 102
                          ? n - 97 + 10
                          : -1
                if (r < 0) throw new l("invalid non-hex character in unicode escape", { toml: e.s, ptr: e.p + 1 })
                t = (t << 4) | r
              }
              if (t < 0 || t > 1114111 || (t >= 55296 && t <= 57343))
                throw new l("invalid unicode escape", { toml: e.s, ptr: e.p })
              ;((a += String.fromCodePoint(t)), (o = e.p + 1), (d = 0))
            } else if (32 === n || 9 === n) d = 2
            else {
              if (98 === n) a += "\b"
              else if (116 === n) a += "	"
              else if (110 === n) a += "\n"
              else if (102 === n) a += "\f"
              else if (114 === n) a += "\r"
              else if (101 === n) a += "\x1b"
              else if (34 === n) a += '"'
              else if (92 === n) a += "\\"
              else throw new l("unrecognized escape sequence", { toml: e.s, ptr: e.p })
              ;((o = e.p + 1), (d = 0))
            }
          else if (32 !== n && 9 !== n) {
            if (2 === d)
              throw new l("invalid escape: only line-ending whitespace may be escaped", { toml: e.s, ptr: o })
            ;((d = +(!i && 92 === n)), (o = e.p))
          }
        } else i || 92 !== n || ((a += e.s.slice(o, (o = e.p))), (d = 1))
      throw new l("unfinished string", { toml: e.s, ptr: t })
    }
    let p = /^[a-zA-Z0-9-_]+[ \t]*$/
    function f(e, t = "=") {
      let n = e.p,
        r = n - 1,
        i = [],
        a = e.s.indexOf(t, n)
      if (a < 0) throw new l("incomplete key-value: cannot find end of key", { toml: e.s, ptr: n })
      do {
        let o = e.s.charCodeAt((e.p = ++r))
        if (32 !== o && 9 !== o)
          if (34 === o || 39 === o) {
            if (o === e.s.charCodeAt(e.p + 1) && o === e.s.charCodeAt(e.p + 2))
              throw new l("multiline strings are not allowed in keys", { toml: e.s, ptr: e.p })
            let d = m(e)
            r = e.s.indexOf(".", e.p)
            let c = e.s.slice(e.p, r < 0 || r > a ? a : r),
              u = s(c)
            if (u > -1) throw new l("newlines are not allowed in keys", { toml: e.s, ptr: u })
            if (c.trimStart()) throw new l("found extra tokens after the string part", { toml: e.s, ptr: e.p })
            if (a < e.p && (a = e.s.indexOf(t, e.p)) < 0)
              throw new l("incomplete key-value: cannot find end of key", { toml: e.s, ptr: n })
            i.push(d)
          } else {
            r = e.s.indexOf(".", e.p)
            let t = e.s.slice(e.p, r < 0 || r > a ? a : r)
            if (!p.test(t))
              throw new l("only letter, numbers, dashes and underscores are allowed in keys", { toml: e.s, ptr: e.p })
            i.push(t.trimEnd())
          }
      } while (r + 1 && r < a)
      return ((e.p = a + 1), o(e, !0, !0), i)
    }
    function h(e, t, n, r) {
      let i,
        l,
        s = t,
        a = n,
        o = !1
      for (let t = 0; t < e.length; t++) {
        if (t) {
          if (((s = o ? s[i] : (s[i] = {})), (a = (l = a[i]).c), 0 === r && (1 === l.t || 2 === l.t))) return null
          if (2 === l.t) {
            let e = s.length - 1
            ;((s = s[e]), (a = a[e].c))
          }
        }
        if ((o = Object.hasOwn(s, (i = e[t]))) && a[i]?.t === 0 && a[i]?.d) return null
        o ||
          ("__proto__" === i &&
            (Object.defineProperty(s, i, { enumerable: !0, configurable: !0, writable: !0 }),
            Object.defineProperty(a, i, { enumerable: !0, configurable: !0, writable: !0 })),
          (a[i] = { t: t < e.length - 1 && 2 === r ? 3 : r, d: !1, i: 0, c: {} }))
      }
      if (
        ((l = a[i]).t !== r && (1 !== r || 3 !== l.t)) ||
        (2 === r &&
          (l.d || ((l.d = !0), (s[i] = [])), s[i].push((s = {})), (l.c[l.i++] = l = { t: 1, d: !1, i: 0, c: {} })),
        l.d)
      )
        return null
      if (((l.d = !0), 1 === r)) s = o ? s[i] : (s[i] = {})
      else if (0 === r && o) return null
      return [i, s, l.c]
    }
    function v(e, { maxDepth: t = 1e3, integersAsBigInt: n } = {}) {
      let r,
        p = { s: e, p: 0, d: t },
        g = {},
        x = {},
        b = g,
        y = x
      for (o(p); p.p < e.length;) {
        if (91 === e.charCodeAt(p.p)) {
          let t = 91 === e.charCodeAt(++p.p)
          r = p.p += +t
          let n = f(p, "]")
          if (t) {
            if (93 !== e.charCodeAt(p.p - 1))
              throw new l("expected end of table declaration", { toml: e, ptr: p.p - 1 })
            p.p++
          }
          let i = h(n, g, x, t ? 2 : 1)
          if (!i) throw new l("trying to redefine an already defined table or value", { toml: e, ptr: r })
          ;((y = i[2]), (b = i[1]))
        } else {
          r = p.p
          let t = h(f(p), b, y, 0)
          if (!t) throw new l("trying to redefine an already defined table or value", { toml: e, ptr: r })
          t[1][t[0]] = (function e(t, n, r) {
            let p = t.p,
              h = t.s.charCodeAt(p)
            if (91 === h || 123 === h) {
              if (!t.d--)
                throw new l("document contains excessively nested structures. aborting.", { toml: t.s, ptr: p })
              let n =
                91 === h
                  ? (function (t, n) {
                      let r,
                        i = []
                      for (t.p++; t.p < t.s.length;) {
                        if ((o(t), 93 === (r = t.s.charCodeAt(t.p)))) return (t.p++, i)
                        if ((i.push(e(t, 93, n)), o(t), 93 === (r = t.s.charCodeAt(t.p++)))) return i
                        if (44 !== r) throw new l("expected comma or end of structure", { toml: t.s, ptr: t.p - 1 })
                      }
                      throw new l("unfinished array encountered", { toml: t.s, ptr: t.p })
                    })(t, r)
                  : (function (t, n) {
                      let r,
                        i = {},
                        s = new Set()
                      for (t.p++; t.p < t.s.length;) {
                        let a
                        if ((o(t), 125 === (r = t.s.charCodeAt(t.p)))) return (t.p++, i)
                        let d = i,
                          c = !1,
                          u = t.p,
                          m = f(t)
                        for (let e = 0; e < m.length; e++) {
                          if (
                            (e && (d = c ? d[a] : (d[a] = {})),
                            (c = Object.hasOwn(d, (a = m[e]))) && ("object" != typeof d[a] || s.has(d[a])))
                          )
                            throw new l("trying to redefine an already defined value", { toml: t.s, ptr: u })
                          c ||
                            "__proto__" !== a ||
                            Object.defineProperty(d, a, { enumerable: !0, configurable: !0, writable: !0 })
                        }
                        if (c) throw new l("trying to redefine an already defined value", { toml: t.s, ptr: t.p })
                        let p = e(t, 125, n)
                        if ((s.add((d[a] = p)), o(t), 125 === (r = t.s.charCodeAt(t.p++)))) return i
                        if (44 !== r) throw new l("expected comma or end of structure", { toml: t.s, ptr: t.p - 1 })
                      }
                      throw new l("unfinished table encountered", { toml: t.s, ptr: t.p })
                    })(t, r)
              return (t.d++, n)
            }
            if (34 === h || 39 === h) return m(t)
            if (116 === h) {
              if (114 !== t.s.charCodeAt(++t.p) || 117 !== t.s.charCodeAt(++t.p) || 101 !== t.s.charCodeAt(++t.p))
                throw new l("invalid value", { toml: t.s, ptr: p })
              return (t.p++, !0)
            }
            if (102 === h) {
              if (
                97 !== t.s.charCodeAt(++t.p) ||
                108 !== t.s.charCodeAt(++t.p) ||
                115 !== t.s.charCodeAt(++t.p) ||
                101 !== t.s.charCodeAt(++t.p)
              )
                throw new l("invalid value", { toml: t.s, ptr: p })
              return (t.p++, !1)
            }
            return (function (e, t, n) {
              var r
              let o,
                m,
                p = e.p,
                f = { toml: e.s, ptr: p }
              !(function (e, t) {
                let n = e.p
                if (!t) {
                  ;((n = s(e.s, n)), (e.p = n < 0 ? e.s.length : n))
                  return
                }
                for (; e.p < e.s.length; e.p++) {
                  let n = e.s.charCodeAt(e.p)
                  if (35 === n) a(e)
                  else if (n === t || 44 === n) return
                }
                throw new l("cannot find end of structure", { toml: e.s, ptr: n })
              })(e, n)
              let h =
                ((r = e.p),
                (m = (o = e.s.slice(p, r)).indexOf("#")) > 0 && (a({ s: o, p: m, d: 0 }), (o = o.slice(0, m))),
                o.trimEnd())
              if (!h) throw new l("incomplete declaration: value expected", f)
              if ("-inf" === h) return -1 / 0
              if ("inf" === h || "+inf" === h) return 1 / 0
              if ("nan" === h || "+nan" === h || "-nan" === h) return 0 / 0
              if ("-0" === h) return t ? 0n : 0
              let v = d.test(h)
              if (v || c.test(h)) {
                if (u.test(h)) throw new l("leading zeroes are not allowed", f)
                let e = +(h = h.replace(/_/g, ""))
                if (isNaN(e)) throw new l("invalid number", f)
                if (v) {
                  if ((v = !Number.isSafeInteger(e)) && !t)
                    throw new l("integer value cannot be represented losslessly", f)
                  ;(v || !0 === t) && (e = BigInt(h))
                }
                return e
              }
              let g = new i(h)
              if (!g.isValid()) throw new l("invalid value", f)
              return g
            })(t, r, n)
          })(p, void 0, n)
        }
        if ((o(p, !0), p.p < e.length && 10 !== (r = e.charCodeAt(p.p)) && 13 !== r))
          throw new l("each key-value declaration must be followed by an end-of-line", { toml: e, ptr: p.p })
        o(p)
      }
      return g
    }
  },
}
//# sourceMappingURL=583345.87d2948cfb.js.map
