export const __rspack_esm_ids = [567689]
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
    function r(e) {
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
        Zu: r,
        _3: function ({ isEnabled: e, offer: t, policy: i }) {
          var a
          if (e) {
            let e = r(i) ? s[i] : void 0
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
            let i = n(a.auto_reload?.tiers ?? [], t) - n(a.one_time.tiers, t)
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
  dvDp(e, t, i) {
    var s = i("rxoR"),
      r = i("RxZZ"),
      n = i("OMIV")
    i.d(
      t,
      {},
      {
        $: function (e) {
          let t = (0, s.V)().githubLinkTarget
          return (0, r.g4)(e, t) ?? (e(n.JW, "2247892263") ? "code-review-tab" : (0, r.CN)(e, t))
        },
      },
    )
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
    let r = { tab: "code-navigation" },
      n = (0, s.YK)({
        tab: { id: "settings.codeNavigation.title", defaultMessage: "Code Navigation" },
        enable: { id: "settings.codeNavigation.enable", defaultMessage: "Enable code navigation" },
        description: {
          id: "settings.codeNavigation.description",
          defaultMessage: "Use language servers to find definitions and references in your projects",
        },
      }),
      a = (0, s.YK)({
        java: { id: "settings.codeNavigation.language.java", defaultMessage: "Java" },
        javascript: { id: "settings.codeNavigation.language.javascript", defaultMessage: "JavaScript" },
        kotlin: { id: "settings.codeNavigation.language.kotlin", defaultMessage: "Kotlin" },
        latex: { id: "settings.codeNavigation.language.latex", defaultMessage: "LaTeX" },
        python: { id: "settings.codeNavigation.language.python", defaultMessage: "Python" },
        rust: { id: "settings.codeNavigation.language.rust", defaultMessage: "Rust" },
        swift: { id: "settings.codeNavigation.language.swift", defaultMessage: "Swift" },
        typescript: { id: "settings.codeNavigation.language.typescript", defaultMessage: "TypeScript" },
      }),
      o = { section: "code-review", id: "code-navigation", searchParams: r, title: n.tab },
      l = {
        section: "code-review",
        id: "code-navigation-enabled",
        searchParams: r,
        title: n.enable,
        description: n.description,
      },
      d = Object.entries(a).map(([e, t]) => ({
        languageId: e,
        entry: { section: "code-review", id: `code-navigation-language-${e}`, searchParams: r, title: t },
      }))
    i.d(t, {}, { Qh: d, dP: o, f_: l })
  },
  B02U(e, t, i) {
    i.d(t, { CodeReviewAppSettings: () => tm })
    var s = i("alUj"),
      r = i("niyd"),
      n = i("wBBm"),
      a = i("fo2r"),
      o = i("rxoR"),
      l = i("VsZQ"),
      d = i("Uokk"),
      c = i("KH2l"),
      u = i("dvDp"),
      g = i("hXam"),
      v = i("rOQy"),
      p = i("Htvp"),
      m = i("Bt0y"),
      h = i("SGsN"),
      f = i("F0xz"),
      y = i("GaA7"),
      x = i("OWtl"),
      b = i("RxZZ"),
      w = i("AA2f"),
      _ = i("VbfX"),
      j = i("AApV"),
      C = i("To5n"),
      M = i("pO0d"),
      A = i("WrZv")
    function S() {
      let e,
        t = (0, r.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(M.Ct, { title: A.dP.title })), (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    var R = i("ygO2"),
      N = i("evwP"),
      k = i("PkPj"),
      I = i("BrP7"),
      T = i("WXto"),
      P = i("Sptq"),
      E = i("jxU8"),
      U = i("BSnr"),
      L = i("odCE"),
      F = i("AWNZ"),
      O = i("QyE3"),
      q = i("ZEx5"),
      z = i("uMwG"),
      $ = i("u5Xi"),
      D = i("bVeK"),
      G = i("okCa"),
      B = i("GEsy"),
      H = i("Vujf")
    function V(e) {
      let t,
        i,
        n,
        o,
        c,
        u,
        g,
        v,
        p,
        m,
        h,
        f,
        y,
        x = (0, r.c)(58),
        { provider: b, onProviderChange: w, onSelectRepository: _ } = e,
        C = (0, l.A)(),
        [M, A] = (0, j.useState)("")
      x[0] !== M ? ((t = M.trim()), (x[0] = M), (x[1] = t)) : (t = x[1])
      let S = (0, B.o)(t, 200),
        { data: k, isPending: I, isError: T, refetch: P } = (0, z.wJ)(),
        { data: E, isPending: O, isError: D, refetch: V } = (0, a._U)(H.Hm, b),
        [Z, Q] = (0, j.useState)(null),
        Y = "github" === b ? k?.preferred_github_connector_id : k?.preferred_gitlab_connector_id,
        J = "github" === b ? "GitHub" : "GitLab"
      x[2] !== E || x[3] !== Y || x[4] !== Z
        ? ((i = E?.find((e) => e.id === Z) ?? E?.find((e) => e.id === Y) ?? E?.[0]),
          (x[2] = E),
          (x[3] = Y),
          (x[4] = Z),
          (x[5] = i))
        : (i = x[5])
      let ee = i
      if (O || I) {
        let e
        ;(x[6] !== J
          ? ((e = (0, s.jsx)(L.j, {
              children: (0, s.jsx)(d.A, {
                id: "settings.codeReview.repositories.connections.loading.v2",
                defaultMessage: "Loading {provider} connections\u2026",
                values: { provider: J },
              }),
            })),
            (x[6] = J),
            (x[7] = e))
          : (e = x[7]),
          (n = e))
      } else if (D || T) {
        let e, t, i, r, a
        ;(x[8] !== J
          ? ((e = (0, s.jsx)(d.A, {
              id: "settings.codeReview.repositories.connections.error.v2",
              defaultMessage: "Unable to load {provider} connections",
              values: { provider: J },
            })),
            (x[8] = J),
            (x[9] = e))
          : (e = x[9]),
          x[10] !== V || x[11] !== P
            ? ((t = () => {
                ;(V(), P())
              }),
              (x[10] = V),
              (x[11] = P),
              (x[12] = t))
            : (t = x[12]),
          x[13] === Symbol.for("react.memo_cache_sentinel")
            ? ((i = (0, s.jsx)(d.A, {
                id: "settings.codeReview.repositories.connections.retry",
                defaultMessage: "Retry",
              })),
              (x[13] = i))
            : (i = x[13]),
          x[14] !== t
            ? ((r = (0, s.jsx)(R.$, { color: "secondary", size: "toolbar", onClick: t, children: i })),
              (x[14] = t),
              (x[15] = r))
            : (r = x[15]),
          x[16] !== e || x[17] !== r
            ? ((a = (0, s.jsx)(q.t, { children: (0, s.jsx)(F.ic, { label: e, control: r }) })),
              (x[16] = e),
              (x[17] = r),
              (x[18] = a))
            : (a = x[18]),
          (n = a))
      } else if (null == ee) {
        let e
        ;(x[19] !== J
          ? ((e = (0, s.jsx)(N.W, {
              layout: "settings-row",
              children: (0, s.jsx)(d.A, {
                id: "settings.codeReview.repositories.connections.empty.v2",
                defaultMessage: "Connect a {provider} account to configure repository reviews",
                values: { provider: J },
              }),
            })),
            (x[19] = J),
            (x[20] = e))
          : (e = x[20]),
          (n = e))
      } else {
        let e, t, i
        x[21] !== ee.id || x[22] !== E || x[23] !== J
          ? ((e =
              null != E && E.length > 1
                ? (0, s.jsx)(q.t, {
                    children: (0, s.jsx)($._P, {
                      label: (0, s.jsx)(d.A, {
                        id: "settings.codeReview.repositories.connection.v2",
                        defaultMessage: "{provider} connection",
                        values: { provider: J },
                      }),
                      value: ee.id,
                      options: E.map(W),
                      disabled: !1,
                      onChange: Q,
                      renderLabel: (e) => E.find((t) => t.id === e)?.name,
                    }),
                  })
                : null),
            (x[21] = ee.id),
            (x[22] = E),
            (x[23] = J),
            (x[24] = e))
          : (e = x[24])
        let r = `${ee.id}:${S}`
        ;(x[25] !== ee.id || x[26] !== S || x[27] !== _ || x[28] !== b || x[29] !== r
          ? ((t = (0, s.jsx)(K, { provider: b, connectorId: ee.id, search: S, onSelectRepository: _ }, r)),
            (x[25] = ee.id),
            (x[26] = S),
            (x[27] = _),
            (x[28] = b),
            (x[29] = r),
            (x[30] = t))
          : (t = x[30]),
          x[31] !== e || x[32] !== t
            ? ((i = (0, s.jsxs)(s.Fragment, { children: [e, t] })), (x[31] = e), (x[32] = t), (x[33] = i))
            : (i = x[33]),
          (n = i))
      }
      return (
        x[34] !== C
          ? ((o = C.formatMessage({ id: "settings.codeReview.repositories.provider", defaultMessage: "Git provider" })),
            (x[34] = C),
            (x[35] = o))
          : (o = x[35]),
        x[36] === Symbol.for("react.memo_cache_sentinel") ? ((c = ["github", "gitlab"]), (x[36] = c)) : (c = x[36]),
        x[37] !== w || x[38] !== b || x[39] !== o
          ? ((u = (0, s.jsx)($.wW, {
              "aria-label": o,
              value: b,
              options: c,
              disabled: !1,
              onChange: w,
              renderLabel: X,
            })),
            (x[37] = w),
            (x[38] = b),
            (x[39] = o),
            (x[40] = u))
          : (u = x[40]),
        x[41] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, s.jsx)(d.A, { id: "settings.codeReview.repositories.title", defaultMessage: "Repositories" })),
            (x[41] = g))
          : (g = x[41]),
        x[42] !== u ? ((v = (0, s.jsx)(U.X.Header, { actions: u, title: g })), (x[42] = u), (x[43] = v)) : (v = x[43]),
        x[44] !== C
          ? ((p = C.formatMessage({
              id: "settings.codeReview.repositories.search.label",
              defaultMessage: "Search repositories",
            })),
            (x[44] = C),
            (x[45] = p))
          : (p = x[45]),
        x[46] !== C
          ? ((m = C.formatMessage({
              id: "settings.codeReview.repositories.search.placeholder",
              defaultMessage: "Search repositories",
            })),
            (x[46] = C),
            (x[47] = m))
          : (m = x[47]),
        x[48] !== M || x[49] !== p || x[50] !== m
          ? ((h = (0, s.jsx)(G.s, {
              id: "code-review-repository-search",
              inputRole: "searchbox",
              label: p,
              placeholder: m,
              maxLength: 256,
              searchQuery: M,
              onSearchQueryChange: A,
            })),
            (x[48] = M),
            (x[49] = p),
            (x[50] = m),
            (x[51] = h))
          : (h = x[51]),
        x[52] !== n || x[53] !== h
          ? ((f = (0, s.jsxs)(U.X.Content, { className: "pt-1.5", children: [h, n] })),
            (x[52] = n),
            (x[53] = h),
            (x[54] = f))
          : (f = x[54]),
        x[55] !== f || x[56] !== v
          ? ((y = (0, s.jsxs)(U.X, { children: [v, f] })), (x[55] = f), (x[56] = v), (x[57] = y))
          : (y = x[57]),
        y
      )
    }
    function X(e) {
      return "github" === e ? "GitHub" : "GitLab"
    }
    function W(e) {
      return e.id
    }
    function K(e) {
      let t,
        i,
        n,
        o,
        l,
        c,
        u,
        g = (0, r.c)(33),
        { provider: v, connectorId: p, search: m, onSelectRepository: h } = e
      g[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = [null]), (g[0] = t)) : (t = g[0])
      let [f, y] = (0, j.useState)(t)
      ;(g[1] !== f ? ((i = f.at(-1)), (g[1] = f), (g[2] = i)) : (i = g[2]),
        g[3] !== p || g[4] !== v || g[5] !== m || g[6] !== i
          ? ((n = { provider: v, connectorId: p, search: m, nextToken: i }),
            (g[3] = p),
            (g[4] = v),
            (g[5] = m),
            (g[6] = i),
            (g[7] = n))
          : (n = g[7]))
      let { data: x, isError: b, isPending: w, isFetching: _, refetch: C } = (0, a._U)(H.BX, n)
      if (w) {
        let e
        ;(g[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(L.j, {
              children: (0, s.jsx)(d.A, {
                id: "settings.codeReview.repositories.loading",
                defaultMessage: "Loading repositories\u2026",
              }),
            })),
            (g[8] = e))
          : (e = g[8]),
          (o = e))
      } else if (b || null == x) {
        let e, t, i, r
        ;(g[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(d.A, {
              id: "settings.codeReview.repositories.error",
              defaultMessage: "Unable to load repositories",
            })),
            (g[9] = e))
          : (e = g[9]),
          g[10] !== C ? ((t = () => void C()), (g[10] = C), (g[11] = t)) : (t = g[11]),
          g[12] === Symbol.for("react.memo_cache_sentinel")
            ? ((i = (0, s.jsx)(d.A, { id: "settings.codeReview.repositories.retry", defaultMessage: "Retry" })),
              (g[12] = i))
            : (i = g[12]),
          g[13] !== t
            ? ((r = (0, s.jsx)(q.t, {
                children: (0, s.jsx)(F.ic, {
                  label: e,
                  control: (0, s.jsx)(R.$, { color: "secondary", size: "toolbar", onClick: t, children: i }),
                }),
              })),
              (g[13] = t),
              (g[14] = r))
            : (r = g[14]),
          (o = r))
      } else {
        let e, t
        ;(g[15] !== x.repo_review_settings || g[16] !== h
          ? ((e =
              0 === x.repo_review_settings.length
                ? (0, s.jsx)(N.W, {
                    layout: "settings-row",
                    children: (0, s.jsx)(d.A, {
                      id: "settings.codeReview.repositories.empty",
                      defaultMessage: "No repositories found",
                    }),
                  })
                : x.repo_review_settings.map((e) => {
                    var t
                    return (0, s.jsx)(
                      F.kG,
                      {
                        label: e.repository.repository_full_name,
                        description: (0, s.jsx)(d.A, {
                          id: "settings.codeReview.repositories.status",
                          defaultMessage:
                            "Automatic code review: {policy, select, off {Off} all {All PRs} team {Team PRs} other {Follow personal preferences}}",
                          values: {
                            policy:
                              "never_review" === (t = e).global_review_preference
                                ? "off"
                                : "review_everyone" === t.global_review_preference
                                  ? "all"
                                  : "team" === t.review_preference
                                    ? "team"
                                    : "personal",
                          },
                        }),
                        edgeRounding: "surface",
                        trailing: (0, s.jsx)(D.uM3, { className: "text-secondary" }),
                        onClick: () => h(e.repository.id),
                      },
                      e.repository.id,
                    )
                  })),
            (g[15] = x.repo_review_settings),
            (g[16] = h),
            (g[17] = e))
          : (e = g[17]),
          g[18] !== e ? ((t = (0, s.jsx)(q.t, { children: e })), (g[18] = e), (g[19] = t)) : (t = g[19]),
          (o = t))
      }
      return (
        g[20] !== b || g[21] !== w || g[22] !== f || g[23] !== v
          ? ((l =
              b || w || "github" !== v || 125 !== Number(f.at(-1))
                ? null
                : (0, s.jsx)(N.W, {
                    layout: "settings-row",
                    children: (0, s.jsx)(d.A, {
                      id: "settings.codeReview.repositories.searchLimit",
                      defaultMessage: "Search by repository name to narrow these results",
                    }),
                  })),
            (g[20] = b),
            (g[21] = w),
            (g[22] = f),
            (g[23] = v),
            (g[24] = l))
          : (l = g[24]),
        g[25] !== x?.next_token || g[26] !== _ || g[27] !== f.length
          ? ((c =
              f.length > 1 || x?.next_token != null
                ? (0, s.jsxs)("div", {
                    className: "flex items-center justify-end gap-2",
                    children: [
                      (0, s.jsx)(R.$, {
                        color: "secondary",
                        size: "toolbar",
                        disabled: 1 === f.length || _,
                        onClick: () => y(Z),
                        children: (0, s.jsx)(d.A, {
                          id: "settings.codeReview.repositories.previous",
                          defaultMessage: "Previous",
                        }),
                      }),
                      (0, s.jsx)(R.$, {
                        color: "secondary",
                        size: "toolbar",
                        disabled: x?.next_token == null || _,
                        onClick: () => {
                          let e = x?.next_token
                          null != e && y((t) => [...t, e])
                        },
                        children: (0, s.jsx)(d.A, {
                          id: "settings.codeReview.repositories.next",
                          defaultMessage: "Next",
                        }),
                      }),
                    ],
                  })
                : null),
            (g[25] = x?.next_token),
            (g[26] = _),
            (g[27] = f.length),
            (g[28] = c))
          : (c = g[28]),
        g[29] !== o || g[30] !== l || g[31] !== c
          ? ((u = (0, s.jsxs)(s.Fragment, { children: [o, l, c] })), (g[29] = o), (g[30] = l), (g[31] = c), (g[32] = u))
          : (u = g[32]),
        u
      )
    }
    function Z(e) {
      return e.slice(0, -1)
    }
    var Q = i("bB1q"),
      Y = i("OAko"),
      J = i("MM0V"),
      ee = i("HOLv"),
      et = i("VDGE"),
      ei = i("ZtSy")
    let es = [
      {
        fileName: "AGENTS.md",
        label: (0, s.jsx)(d.A, {
          id: "settings.codeReview.repository.instructions.fileName",
          defaultMessage: "AGENTS.md",
        }),
        description: (0, s.jsx)(d.A, {
          id: "settings.codeReview.repository.instructions.description",
          defaultMessage: "Add review guidelines to AGENTS.md in this repository",
        }),
      },
      {
        fileName: "SECURITY.md",
        label: (0, s.jsx)(d.A, {
          id: "settings.codeReview.repository.instructions.securityFileName",
          defaultMessage: "SECURITY.md",
        }),
        description: (0, s.jsx)(d.A, {
          id: "settings.codeReview.repository.instructions.securityDescription",
          defaultMessage: "Add security review guidelines to SECURITY.md in this repository",
        }),
      },
    ]
    function er(e) {
      let t,
        i,
        n,
        a = (0, r.c)(6),
        { repository: o } = e,
        c = (0, l.A)()
      return (
        a[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsx)(U.X.Header, {
              title: (0, s.jsx)(d.A, {
                id: "settings.codeReview.repository.instructions.title",
                defaultMessage: "Review instructions",
              }),
            })),
            (a[0] = t))
          : (t = a[0]),
        a[1] !== c || a[2] !== o
          ? ((i = es.map((e) => {
              let { fileName: t, label: i, description: r } = e,
                n = (function (e, t) {
                  let i = URL.parse(e.clone_url)
                  if (null == i || !["https:", "http:"].includes(i.protocol) || !e.default_branch) return null
                  let s = new URL(i.origin),
                    r = e.id.startsWith("gitlab-") ? "-/blob" : "blob"
                  return (
                    (s.pathname = `${i.pathname.replace(/\.git$/, "")}/${r}/${encodeURIComponent(e.default_branch)}/${t}`),
                    s.href
                  )
                })(o, t)
              return (0, s.jsx)(
                F.ic,
                {
                  icon: (0, s.jsx)(D.Z1A, {}),
                  label: i,
                  description: r,
                  control:
                    null != n
                      ? (0, s.jsx)(ei.G, {
                          className: "text-sm",
                          appearance: "primary",
                          "aria-label": c.formatMessage(
                            {
                              id: "settings.codeReview.repository.instructions.openFileLabel",
                              defaultMessage: "Open file {fileName}",
                            },
                            { fileName: t },
                          ),
                          href: n,
                          initiator: "external_link",
                          children: (0, s.jsx)(d.A, {
                            id: "settings.codeReview.repository.instructions.open",
                            defaultMessage: "Open file",
                          }),
                        })
                      : null,
                },
                t,
              )
            })),
            (a[1] = c),
            (a[2] = o),
            (a[3] = i))
          : (i = a[3]),
        a[4] !== i
          ? ((n = (0, s.jsxs)(U.X, {
              children: [t, (0, s.jsx)(U.X.Content, { children: (0, s.jsx)(q.t, { children: i }) })],
            })),
            (a[4] = i),
            (a[5] = n))
          : (n = a[5]),
        n
      )
    }
    var en = i("zLIa"),
      ea = i("hZax")
    let eo = ["critical", "high", "medium", "low"],
      el = ["inherit", ...eo]
    function ed(e) {
      let t,
        i,
        n,
        a,
        o,
        l,
        c,
        u,
        g,
        v,
        p,
        m,
        h,
        y,
        x,
        b,
        w,
        _,
        C,
        M,
        A,
        S,
        N,
        k,
        I,
        T,
        P = (0, r.c)(82),
        { repository: E, preferences: U, disabled: L, onUpdate: O } = e,
        q = (0, ea.Zj)("579168209"),
        z = (0, ea.Zj)("1394080568"),
        [D, G] = (0, j.useState)(!1),
        B = U.trigger_policy ?? "code_review",
        H = U.threat_model_source ?? "repository_file",
        V = U.severity_threshold ?? "high",
        X = U.blocking_severity_threshold ?? "critical",
        W = eo.indexOf(V) >= eo.indexOf(X),
        K = !L && !!E.permissions?.admin
      P[0] !== z || P[1] !== E
        ? ((t = z && !E.id.startsWith("gitlab-")), (P[0] = z), (P[1] = E), (P[2] = t))
        : (t = P[2])
      let Z = t
      ;(P[3] === Symbol.for("react.memo_cache_sentinel")
        ? ((i = (0, s.jsx)(d.A, {
            id: "settings.codeReview.repository.securityTitle",
            defaultMessage: "Review security vulnerabilities",
          })),
          (P[3] = i))
        : (i = P[3]),
        P[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, s.jsx)(d.A, { id: "settings.codeReview.repository.securityTrigger", defaultMessage: "Trigger" })),
            (P[4] = n))
          : (n = P[4]),
        P[5] !== q || P[6] !== B
          ? ((a =
              q || "smart_detect" === B
                ? ["pr_open", "every_push", "smart_detect", "code_review"]
                : ["pr_open", "every_push", "code_review"]),
            (P[5] = q),
            (P[6] = B),
            (P[7] = a))
          : (a = P[7]),
        P[8] !== O ? ((o = (e) => O({ trigger_policy: e })), (P[8] = O), (P[9] = o)) : (o = P[9]),
        P[10] !== L || P[11] !== a || P[12] !== o || P[13] !== B
          ? ((l = (0, s.jsx)($._P, { label: n, value: B, options: a, disabled: L, renderLabel: ep, onChange: o })),
            (P[10] = L),
            (P[11] = a),
            (P[12] = o),
            (P[13] = B),
            (P[14] = l))
          : (l = P[14]),
        P[15] !== L ||
        P[16] !== O ||
        P[17] !== U.codex_security_scan_configuration_id ||
        P[18] !== U.threat_model_source ||
        P[19] !== H
          ? ((c =
              U.codex_security_scan_configuration_id || "codex_security" === U.threat_model_source
                ? (0, s.jsx)($._P, {
                    label: (0, s.jsx)(d.A, {
                      id: "settings.codeReview.repository.threatSource",
                      defaultMessage: "Threat model source",
                    }),
                    value: H,
                    options: U.codex_security_scan_configuration_id
                      ? ["codex_security", "repository_file"]
                      : ["repository_file"],
                    disabled: L,
                    onChange: (e) => O({ threat_model_source: e }),
                    renderLabel: ev,
                  })
                : null),
            (P[15] = L),
            (P[16] = O),
            (P[17] = U.codex_security_scan_configuration_id),
            (P[18] = U.threat_model_source),
            (P[19] = H),
            (P[20] = c))
          : (c = P[20]),
        P[21] !== L || P[22] !== O || P[23] !== U.threat_model_file_path || P[24] !== H
          ? ((u =
              "repository_file" === H
                ? (0, s.jsx)(F.ic, {
                    variant: "stacked",
                    label: (0, s.jsx)(d.A, {
                      id: "settings.codeReview.repository.threatPath",
                      defaultMessage: "Path to threat model file in this repository",
                    }),
                    description: (0, s.jsx)(d.A, {
                      id: "settings.codeReview.repository.threatPath.description",
                      defaultMessage:
                        "File path is relative to the repository root. If not specified, Codex generates a threat model for every review.",
                    }),
                    control: (e) =>
                      (0, s.jsx)(
                        ef,
                        {
                          ...e,
                          kind: "threat-model",
                          savedPath: U.threat_model_file_path ?? "",
                          disabled: L,
                          onSave: (e) =>
                            O({ threat_model_source: "repository_file", threat_model_file_path: e || null }),
                        },
                        U.threat_model_file_path ?? "",
                      ),
                  })
                : null),
            (P[21] = L),
            (P[22] = O),
            (P[23] = U.threat_model_file_path),
            (P[24] = H),
            (P[25] = u))
          : (u = P[25]),
        P[26] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, s.jsx)(d.A, {
              id: "settings.codeReview.repository.autoSeverity",
              defaultMessage: "Minimum auto review reporting severity",
            })),
            (g = (0, s.jsx)(d.A, {
              id: "settings.codeReview.repository.autoSeverity.description",
              defaultMessage: "Choose the lowest severity Codex should report for automated reviews",
            })),
            (P[26] = g),
            (P[27] = v))
          : ((g = P[26]), (v = P[27])),
        P[28] !== X || P[29] !== U.merge_gate_enabled
          ? ((p = U.merge_gate_enabled ? eo.slice(eo.indexOf(X)) : eo),
            (P[28] = X),
            (P[29] = U.merge_gate_enabled),
            (P[30] = p))
          : (p = P[30]),
        P[31] !== O ? ((m = (e) => O({ severity_threshold: e })), (P[31] = O), (P[32] = m)) : (m = P[32]),
        P[33] !== L || P[34] !== V || P[35] !== p || P[36] !== m
          ? ((h = (0, s.jsx)($._P, {
              label: v,
              description: g,
              value: V,
              options: p,
              disabled: L,
              renderLabel: eg,
              onChange: m,
            })),
            (P[33] = L),
            (P[34] = V),
            (P[35] = p),
            (P[36] = m),
            (P[37] = h))
          : (h = P[37]),
        P[38] === Symbol.for("react.memo_cache_sentinel")
          ? ((y = (0, s.jsx)(d.A, {
              id: "settings.codeReview.repository.manualSeverity",
              defaultMessage: "Minimum manual review reporting severity",
            })),
            (x = (0, s.jsx)(d.A, {
              id: "settings.codeReview.repository.manualSeverity.description",
              defaultMessage: "Choose the lowest severity Codex should report for reviews requested with @codex",
            })),
            (P[38] = y),
            (P[39] = x))
          : ((y = P[38]), (x = P[39])))
      let Q = U.manual_severity_threshold ?? "medium"
      ;(P[40] !== O ? ((b = (e) => O({ manual_severity_threshold: e })), (P[40] = O), (P[41] = b)) : (b = P[41]),
        P[42] !== L || P[43] !== Q || P[44] !== b
          ? ((w = (0, s.jsx)($._P, {
              label: y,
              description: x,
              value: Q,
              options: eo,
              disabled: L,
              renderLabel: eu,
              onChange: b,
            })),
            (P[42] = L),
            (P[43] = Q),
            (P[44] = b),
            (P[45] = w))
          : (w = P[45]),
        P[46] !== X ||
        P[47] !== K ||
        P[48] !== W ||
        P[49] !== O ||
        P[50] !== U.merge_gate_enabled ||
        P[51] !== V ||
        P[52] !== Z
          ? ((_ = Z
              ? (0, s.jsxs)(s.Fragment, {
                  children: [
                    (0, s.jsx)(J.l, {
                      variant: "settings",
                      content: (0, s.jsx)(d.A, {
                        id: "settings.codeReview.repository.mergeAdmin",
                        defaultMessage:
                          "Only GitHub repository admins can change merge protection and blocking severity",
                      }),
                    }),
                    (0, s.jsx)(F.ic, {
                      label: (0, s.jsx)(d.A, {
                        id: "settings.codeReview.repository.mergeProtection",
                        defaultMessage: "Merge protection",
                      }),
                      description: W
                        ? (0, s.jsx)(d.A, {
                            id: "settings.codeReview.repository.mergeProtection.description",
                            defaultMessage:
                              "Publish a GitHub check that fails when Security Review reports a finding at or above the blocking severity. To block merges, also require this check in GitHub.",
                          })
                        : (0, s.jsx)(d.A, {
                            id: "settings.codeReview.repository.mergeProtection.reportingRequired",
                            defaultMessage:
                              "Choose a blocking severity at least as high as the automatic reporting severity to enable merge protection",
                          }),
                      control: (e) =>
                        (0, s.jsx)(f.l, {
                          ...e,
                          checked: U.merge_gate_enabled ?? !1,
                          disabled: !K || (!U.merge_gate_enabled && !W),
                          onChange: (e) => O({ merge_gate_enabled: e }),
                        }),
                    }),
                    (0, s.jsx)($._P, {
                      label: (0, s.jsx)(d.A, {
                        id: "settings.codeReview.repository.blockingSeverity",
                        defaultMessage: "Blocking severity",
                      }),
                      description: (0, s.jsx)(d.A, {
                        id: "settings.codeReview.repository.blockingSeverity.description",
                        defaultMessage:
                          "Choose the lowest finding severity that should fail the Security Review GitHub check",
                      }),
                      value: X,
                      options: eo.slice(0, eo.indexOf(V) + 1),
                      disabled: !K,
                      renderLabel: ec,
                      onChange: (e) => O({ blocking_severity_threshold: e }),
                    }),
                  ],
                })
              : null),
            (P[46] = X),
            (P[47] = K),
            (P[48] = W),
            (P[49] = O),
            (P[50] = U.merge_gate_enabled),
            (P[51] = V),
            (P[52] = Z),
            (P[53] = _))
          : (_ = P[53]),
        P[54] === Symbol.for("react.memo_cache_sentinel")
          ? ((C = (0, s.jsx)(d.A, {
              id: "settings.codeReview.repository.pathRules",
              defaultMessage: "Path-based reporting severity override",
            })),
            (M = (0, s.jsx)(d.A, {
              id: "settings.codeReview.repository.pathRules.description",
              defaultMessage: "Override reporting severity for specific repository paths",
            })),
            (P[54] = C),
            (P[55] = M))
          : ((C = P[54]), (M = P[55])))
      let Y = L || D
      return (
        P[56] === Symbol.for("react.memo_cache_sentinel")
          ? ((A = () => G(!0)),
            (S = (0, s.jsx)(d.A, {
              id: "settings.codeReview.repository.addPath",
              defaultMessage: "Add path override",
            })),
            (P[56] = A),
            (P[57] = S))
          : ((A = P[56]), (S = P[57])),
        P[58] !== Y
          ? ((N = (0, s.jsx)(F.ic, {
              label: C,
              description: M,
              control: (0, s.jsx)(R.$, { color: "secondary", size: "toolbar", disabled: Y, onClick: A, children: S }),
            })),
            (P[58] = Y),
            (P[59] = N))
          : (N = P[59]),
        P[60] !== L || P[61] !== O || P[62] !== U.path_rules
          ? ((k = U.path_rules?.map((e, t) =>
              (0, s.jsx)(
                em,
                {
                  rule: e,
                  disabled: L,
                  onUpdate: (e) => O({ path_rules: U.path_rules?.map((i, s) => (s === t ? e : i)) }),
                  onRemove: () => O({ path_rules: U.path_rules?.filter((e, i) => i !== t) }),
                },
                `${t}-${e.path_prefix}`,
              ),
            )),
            (P[60] = L),
            (P[61] = O),
            (P[62] = U.path_rules),
            (P[63] = k))
          : (k = P[63]),
        P[64] !== D || P[65] !== L || P[66] !== O || P[67] !== U.path_rules
          ? ((I = D
              ? (0, s.jsx)(F.ic, {
                  description: (0, s.jsx)(d.A, {
                    id: "settings.codeReview.pathPrefix.help",
                    defaultMessage: "Apply this rule to paths that start with this prefix",
                  }),
                  variant: "stacked",
                  label: (0, s.jsx)(d.A, {
                    id: "settings.codeReview.repository.newPath",
                    defaultMessage: "Repository path prefix",
                  }),
                  control: (e) =>
                    (0, s.jsx)(ef, {
                      ...e,
                      kind: "override",
                      savedPath: "",
                      disabled: L,
                      onCancel: () => G(!1),
                      onSave: (e) =>
                        O(
                          {
                            path_rules: [
                              ...(U.path_rules ?? []),
                              { path_prefix: e, auto_severity_threshold: null, manual_severity_threshold: null },
                            ],
                          },
                          () => G(!1),
                        ),
                    }),
                })
              : null),
            (P[64] = D),
            (P[65] = L),
            (P[66] = O),
            (P[67] = U.path_rules),
            (P[68] = I))
          : (I = P[68]),
        P[69] !== L ||
        P[70] !== O ||
        P[71] !== U ||
        P[72] !== h ||
        P[73] !== w ||
        P[74] !== _ ||
        P[75] !== N ||
        P[76] !== k ||
        P[77] !== I ||
        P[78] !== l ||
        P[79] !== c ||
        P[80] !== u
          ? ((T = (0, s.jsxs)($.SA, {
              security: !0,
              preferences: U,
              disabled: L,
              onUpdate: O,
              title: i,
              children: [l, c, u, h, w, _, N, k, I],
            })),
            (P[69] = L),
            (P[70] = O),
            (P[71] = U),
            (P[72] = h),
            (P[73] = w),
            (P[74] = _),
            (P[75] = N),
            (P[76] = k),
            (P[77] = I),
            (P[78] = l),
            (P[79] = c),
            (P[80] = u),
            (P[81] = T))
          : (T = P[81]),
        T
      )
    }
    function ec(e) {
      return (0, s.jsx)($.Qt, { value: e })
    }
    function eu(e) {
      return (0, s.jsx)($.Qt, { value: e })
    }
    function eg(e) {
      return (0, s.jsx)($.Qt, { value: e })
    }
    function ev(e) {
      return (0, s.jsx)(d.A, {
        id: "settings.codeReview.repository.threatSource.option",
        defaultMessage: "{value, select, codex_security {Codex Security} other {Repository file}}",
        values: { value: e },
      })
    }
    function ep(e) {
      return (0, s.jsx)($.dN, { value: e })
    }
    function em(e) {
      let t,
        i,
        n,
        a,
        o,
        c,
        u = (0, r.c)(17),
        { rule: g, disabled: v, onUpdate: p, onRemove: m } = e,
        h = (0, l.A)()
      return (
        u[0] !== g.path_prefix
          ? ((t = (0, s.jsx)("span", { className: "font-mono select-text", children: g.path_prefix })),
            (u[0] = g.path_prefix),
            (u[1] = t))
          : (t = u[1]),
        u[2] !== v || u[3] !== h || u[4] !== p || u[5] !== g
          ? ((i = ["auto_severity_threshold", "manual_severity_threshold"].map((e) =>
              (0, s.jsxs)(
                j.Fragment,
                {
                  children: [
                    (0, s.jsx)("span", {
                      className: "text-sm text-secondary",
                      children: (0, s.jsx)(d.A, {
                        id: "settings.codeReview.repository.pathRule.label",
                        defaultMessage: "{field, select, auto_severity_threshold {Automatic} other {Manual}}",
                        values: { field: e },
                      }),
                    }),
                    (0, s.jsx)($.wW, {
                      "aria-label": h.formatMessage(
                        {
                          id: "settings.codeReview.repository.pathRule.severity",
                          defaultMessage:
                            "{field, select, auto_severity_threshold {Automatic} other {Manual}} review severity for {path}",
                        },
                        { field: e, path: g.path_prefix },
                      ),
                      value: g[e] ?? "inherit",
                      options: el,
                      disabled: v,
                      renderLabel: eh,
                      onChange: (t) => p({ ...g, [e]: "inherit" === t ? null : t }),
                    }),
                  ],
                },
                e,
              ),
            )),
            (u[2] = v),
            (u[3] = h),
            (u[4] = p),
            (u[5] = g),
            (u[6] = i))
          : (i = u[6]),
        u[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, s.jsx)(d.A, { id: "settings.codeReview.repository.removePath", defaultMessage: "Remove" })),
            (u[7] = n))
          : (n = u[7]),
        u[8] !== v || u[9] !== m
          ? ((a = (0, s.jsx)(R.$, { color: "ghost", size: "toolbar", disabled: v, onClick: m, children: n })),
            (u[8] = v),
            (u[9] = m),
            (u[10] = a))
          : (a = u[10]),
        u[11] !== i || u[12] !== a
          ? ((o = (0, s.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [i, a] })),
            (u[11] = i),
            (u[12] = a),
            (u[13] = o))
          : (o = u[13]),
        u[14] !== t || u[15] !== o
          ? ((c = (0, s.jsx)(F.ic, { label: t, variant: "stacked", control: o })),
            (u[14] = t),
            (u[15] = o),
            (u[16] = c))
          : (c = u[16]),
        c
      )
    }
    function eh(e) {
      return (0, s.jsx)($.Qt, { value: e })
    }
    function ef(e) {
      let t,
        i,
        n,
        a,
        o,
        c,
        u,
        g,
        v,
        p,
        m,
        h,
        f,
        y = (0, r.c)(35)
      y[0] !== e
        ? (({ kind: n, savedPath: c, disabled: i, onSave: o, onCancel: a, ...t } = e),
          (y[0] = e),
          (y[1] = t),
          (y[2] = i),
          (y[3] = n),
          (y[4] = a),
          (y[5] = o),
          (y[6] = c))
        : ((t = y[1]), (i = y[2]), (n = y[3]), (a = y[4]), (o = y[5]), (c = y[6]))
      let x = (0, l.A)(),
        [b, w] = (0, j.useState)(c),
        _ = "override" === n
      y[7] !== b ? ((u = b.trim()), (y[7] = b), (y[8] = u)) : (u = y[8])
      let C = u !== c
      return (
        y[9] !== C || y[10] !== i || y[11] !== o || y[12] !== b
          ? ((g = (e) => {
              ;(e.preventDefault(), !i && C && o(b.trim()))
            }),
            (y[9] = C),
            (y[10] = i),
            (y[11] = o),
            (y[12] = b),
            (y[13] = g))
          : (g = y[13]),
        y[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (e) => w(e.currentTarget.value)), (y[14] = v))
          : (v = y[14]),
        y[15] !== _ || y[16] !== x
          ? ((p = _
              ? x.formatMessage({ id: "settings.codeReview.repository.newPath.placeholder", defaultMessage: "src/" })
              : x.formatMessage({
                  id: "settings.codeReview.repository.threatPath.placeholder",
                  defaultMessage: "docs/threat-model.md",
                })),
            (y[15] = _),
            (y[16] = x),
            (y[17] = p))
          : (p = y[17]),
        y[18] !== _ || y[19] !== t || y[20] !== i || y[21] !== n || y[22] !== b || y[23] !== p
          ? ((m = (0, s.jsx)(en.pd, {
              ...t,
              name: n,
              value: b,
              onChange: v,
              disabled: i,
              autoFocus: _,
              placeholder: p,
            })),
            (y[18] = _),
            (y[19] = t),
            (y[20] = i),
            (y[21] = n),
            (y[22] = b),
            (y[23] = p),
            (y[24] = m))
          : (m = y[24]),
        y[25] !== _ || y[26] !== C || y[27] !== i || y[28] !== a || y[29] !== c
          ? ((h =
              _ || C
                ? (0, s.jsxs)(s.Fragment, {
                    children: [
                      (0, s.jsx)(R.$, {
                        type: "submit",
                        color: "primary",
                        size: "toolbar",
                        disabled: i || !C,
                        children: (0, s.jsx)(d.A, {
                          id: "settings.codeReview.repository.savePathEdit",
                          defaultMessage: "{adding, select, true {Add} other {Save}}",
                          values: { adding: String(_) },
                        }),
                      }),
                      (0, s.jsx)(R.$, {
                        color: "ghost",
                        size: "toolbar",
                        disabled: i,
                        onClick: () => {
                          ;(w(c), a?.())
                        },
                        children: (0, s.jsx)(d.A, {
                          id: "settings.codeReview.repository.cancelPathEdit",
                          defaultMessage: "Cancel",
                        }),
                      }),
                    ],
                  })
                : null),
            (y[25] = _),
            (y[26] = C),
            (y[27] = i),
            (y[28] = a),
            (y[29] = c),
            (y[30] = h))
          : (h = y[30]),
        y[31] !== g || y[32] !== m || y[33] !== h
          ? ((f = (0, s.jsxs)("form", { className: "flex items-center gap-2", onSubmit: g, children: [m, h] })),
            (y[31] = g),
            (y[32] = m),
            (y[33] = h),
            (y[34] = f))
          : (f = y[34]),
        f
      )
    }
    function ey(e) {
      let t,
        i,
        n,
        o,
        l,
        c,
        u,
        g,
        v,
        p = (0, r.c)(29),
        { repositoryId: m, onBack: h } = e,
        { data: f, isError: y, isFetching: x, refetch: b } = (0, a._U)(H._E, m),
        { isPending: w, error: _, mutate: j } = (0, a._U)(H.uH, m),
        C = f?.edit_blocked_reason === null,
        M = w || x || y || !C,
        A = _ instanceof et.fk ? String(_.status) : "save"
      ;("409" === A && f?.funding_authorization_required && (A = "funding"),
        y && (A = "load"),
        p[0] !== j || p[1] !== f || p[2] !== m
          ? ((t = (e, t) => {
              null != f &&
                j(
                  {
                    repository: m,
                    review_preference: f.review_preference,
                    funding_generation: f.funding_generation,
                    ...e,
                  },
                  { onSuccess: t },
                )
            }),
            (p[0] = j),
            (p[1] = f),
            (p[2] = m),
            (p[3] = t))
          : (t = p[3]))
      let S = t,
        N = f?.repository.repository_full_name
      return (
        p[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, s.jsx)(D.z_d, {})),
            (n = (0, s.jsx)(d.A, { id: "settings.codeReview.repository.back", defaultMessage: "Code review" })),
            (p[4] = i),
            (p[5] = n))
          : ((i = p[4]), (n = p[5])),
        p[6] !== h
          ? ((o = (0, s.jsxs)(R.$, { color: "ghost", size: "toolbar", onClick: h, children: [i, n] })),
            (p[6] = h),
            (p[7] = o))
          : (o = p[7]),
        p[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, s.jsx)(d.A, {
              id: "settings.codeReview.repository.subtitle",
              defaultMessage: "Manage how Codex reviews this repository",
            })),
            (p[8] = l))
          : (l = p[8]),
        p[9] !== _ || p[10] !== A || p[11] !== y || p[12] !== b
          ? ((c =
              y || null != _
                ? (0, s.jsx)(J.l, {
                    type: "error",
                    variant: "settings",
                    role: "alert",
                    content: (0, s.jsx)(d.A, {
                      id: "settings.codeReview.repository.error",
                      defaultMessage:
                        "{kind, select, load {Unable to load repository settings. Try again. If this continues, check that the correct GitHub or GitLab account is connected and ChatGPT has access to this repository. You may need to reconnect your account.} funding {Workspace funding was removed. Reviews for all PRs require it to be reconnected.} 403 {You do not have permission to change these repository settings} 409 {Repository settings changed. Review the current settings and try again.} other {Unable to save repository settings. Try again.}}",
                      values: { kind: A },
                    }),
                    primaryCtaText:
                      "funding" !== A
                        ? (0, s.jsx)(d.A, {
                            id: "settings.codeReview.repository.retryAction",
                            defaultMessage: "{kind, select, load {Retry} other {Refresh}}",
                            values: { kind: A },
                          })
                        : void 0,
                    onPrimaryCtaClick: () => void b(),
                  })
                : null),
            (p[9] = _),
            (p[10] = A),
            (p[11] = y),
            (p[12] = b),
            (p[13] = c))
          : (c = p[13]),
        p[14] !== y || p[15] !== f
          ? ((u =
              null != f || y
                ? null
                : (0, s.jsx)(L.j, {
                    children: (0, s.jsx)(d.A, {
                      id: "settings.codeReview.repository.loading",
                      defaultMessage: "Loading repository settings\u2026",
                    }),
                  })),
            (p[14] = y),
            (p[15] = f),
            (p[16] = u))
          : (u = p[16]),
        p[17] !== C || p[18] !== M || p[19] !== f || p[20] !== S
          ? ((g =
              null != f
                ? (0, s.jsxs)(s.Fragment, {
                    children: [
                      (0, s.jsx)(J.l, {
                        variant: "settings",
                        layout: "verticalIcon",
                        icon: (0, s.jsx)(ee.I, { asset: Q.Z }),
                        title: (0, s.jsx)(d.A, {
                          id: "settings.codeReview.repository.sharedSettingsTitle",
                          defaultMessage: "Shared repository settings",
                        }),
                        content: (0, s.jsx)(d.A, {
                          id: "settings.codeReview.repository.sharedSettingsNotice",
                          defaultMessage:
                            "{reason, select, allowed {These shared settings control reviews for this repository} repository_admin_required {Only repository admins can change these shared review settings} repository_write_access_required {You need repository admin or push access to change these shared review settings} other {You don't have permission to change these shared review settings}}",
                          values: { reason: C ? "allowed" : f.edit_blocked_reason },
                        }),
                      }),
                      f.funding_authorization_required
                        ? (0, s.jsx)(ex, { disabled: M, onAllow: () => S({ authorize_funding: !0 }) })
                        : null,
                      (0, s.jsx)(eb, { repository: f, disabled: M, onUpdate: S }),
                      null != f.security_review
                        ? (0, s.jsx)(ed, {
                            repository: f.repository,
                            preferences: f.security_review,
                            disabled: M,
                            onUpdate: (e, t) => S({ security_review: e }, t),
                          })
                        : null,
                      (0, s.jsx)(er, { repository: f.repository }),
                    ],
                  })
                : null),
            (p[17] = C),
            (p[18] = M),
            (p[19] = f),
            (p[20] = S),
            (p[21] = g))
          : (g = p[21]),
        p[22] !== w || p[23] !== N || p[24] !== o || p[25] !== c || p[26] !== u || p[27] !== g
          ? ((v = (0, s.jsxs)(E.P, {
              className: "select-none",
              "aria-busy": w,
              title: N,
              backSlot: o,
              subtitle: l,
              children: [c, u, g],
            })),
            (p[22] = w),
            (p[23] = N),
            (p[24] = o),
            (p[25] = c),
            (p[26] = u),
            (p[27] = g),
            (p[28] = v))
          : (v = p[28]),
        v
      )
    }
    function ex(e) {
      let t,
        i,
        n,
        a,
        o = (0, r.c)(8),
        { disabled: l, onAllow: c } = e
      o[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { preview: !1 }), (o[0] = t)) : (t = o[0])
      let { data: u } = (0, Y.YL)(void 0, t)
      ;(o[1] !== u
        ? ((i =
            null == u
              ? (0, s.jsx)(d.A, {
                  id: "settings.codeReview.repository.funding",
                  defaultMessage:
                    "Workspace funding was removed from this repository. Reconnect funding to run automatic reviews.",
                })
              : (0, s.jsx)(d.A, {
                  id: "settings.codeReview.repository.allowFunding",
                  defaultMessage:
                    "Allow {account} to fund automatic reviews for this repository? Review preferences will stay the same.",
                  values: { account: u.name },
                })),
          (o[1] = u),
          (o[2] = i))
        : (i = o[2]),
        o[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, s.jsx)(d.A, {
              id: "settings.codeReview.repository.allowFundingAction",
              defaultMessage: "Allow funding",
            })),
            (o[3] = n))
          : (n = o[3]))
      let g = l || null == u
      return (
        o[4] !== c || o[5] !== i || o[6] !== g
          ? ((a = (0, s.jsx)(J.l, {
              variant: "settings",
              content: i,
              primaryCtaText: n,
              isPrimaryCtaDisabled: g,
              onPrimaryCtaClick: c,
            })),
            (o[4] = c),
            (o[5] = i),
            (o[6] = g),
            (o[7] = a))
          : (a = o[7]),
        a
      )
    }
    function eb(e) {
      let t,
        i,
        n,
        a,
        o,
        l,
        c,
        u,
        g,
        v,
        p = (0, r.c)(23),
        { repository: m, disabled: h, onUpdate: f } = e,
        y = null == m.exhaustive_code_review ? "personal" : "off"
      ;(!0 === m.exhaustive_code_review && (y = "on"),
        p[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsx)(d.A, { id: "settings.codeReview.repository.codeTitle", defaultMessage: "Review code" })),
            (p[0] = t))
          : (t = p[0]),
        p[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, s.jsx)(d.A, { id: "settings.codeReview.repository.codeTrigger", defaultMessage: "Trigger" })),
            (p[1] = i))
          : (i = p[1]))
      let x = m.code_review_trigger_policy ?? "personal"
      return (
        p[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = ["personal", "pr_open", "every_push", "smart_detect"]), (p[2] = n))
          : (n = p[2]),
        p[3] !== f
          ? ((a = (e) => f({ code_review_trigger_policy: "personal" === e ? null : e })), (p[3] = f), (p[4] = a))
          : (a = p[4]),
        p[5] !== h || p[6] !== x || p[7] !== a
          ? ((o = (0, s.jsx)($._P, { label: i, value: x, options: n, renderLabel: e_, disabled: h, onChange: a })),
            (p[5] = h),
            (p[6] = x),
            (p[7] = a),
            (p[8] = o))
          : (o = p[8]),
        p[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, s.jsx)(d.A, {
              id: "settings.codeReview.repository.exhaustive",
              defaultMessage: "Exhaustive review",
            })),
            (p[9] = l))
          : (l = p[9]),
        p[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = ["personal", "on", "off"]), (p[10] = c))
          : (c = p[10]),
        p[11] !== f
          ? ((u = (e) => f({ exhaustive_code_review: "personal" === e ? null : "on" === e })), (p[11] = f), (p[12] = u))
          : (u = p[12]),
        p[13] !== h || p[14] !== y || p[15] !== u
          ? ((g = (0, s.jsx)($._P, { label: l, value: y, options: c, disabled: h, onChange: u, renderLabel: ew })),
            (p[13] = h),
            (p[14] = y),
            (p[15] = u),
            (p[16] = g))
          : (g = p[16]),
        p[17] !== h || p[18] !== f || p[19] !== m || p[20] !== g || p[21] !== o
          ? ((v = (0, s.jsxs)($.SA, { preferences: m, disabled: h, onUpdate: f, title: t, children: [o, g] })),
            (p[17] = h),
            (p[18] = f),
            (p[19] = m),
            (p[20] = g),
            (p[21] = o),
            (p[22] = v))
          : (v = p[22]),
        v
      )
    }
    function ew(e) {
      return (0, s.jsx)(d.A, {
        id: "settings.codeReview.repository.exhaustive.option",
        defaultMessage: "{value, select, personal {Follow personal preferences} on {On} other {Off}}",
        values: { value: e },
      })
    }
    function e_(e) {
      return (0, s.jsx)($.dN, { value: e })
    }
    function ej(e) {
      let t,
        i,
        n,
        a,
        o,
        l,
        c,
        u,
        g,
        v,
        p,
        m = (0, r.c)(39),
        { disabled: h, preferences: y, allowCreditsForSecurityReviews: x, onUpdate: b } = e,
        w = (0, ea.Zj)(_.Cx),
        { data: j } = (0, z.Zl)(),
        { canManageCreditSettings: C } = (0, T.AH)(),
        A = y.trigger_policy ?? "code_review"
      ;(m[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, s.jsx)(U.X.Header, {
            title: (0, s.jsx)(d.A, {
              id: "settings.codeReview.security.title",
              defaultMessage: "Personal security review preferences",
            }),
          })),
          (m[0] = t))
        : (t = m[0]),
        m[1] !== h || m[2] !== b || m[3] !== y.preference
          ? ((i = (0, s.jsx)(M.GC, {
              entry: _.Mv.automaticSecurity,
              control: (e) =>
                (0, s.jsx)(f.l, {
                  ...e,
                  checked: "always" === y.preference,
                  disabled: h,
                  onChange: (e) => {
                    b({ security_review: { preference: e ? "always" : "repo_default" } })
                  },
                }),
            })),
            (m[1] = h),
            (m[2] = b),
            (m[3] = y.preference),
            (m[4] = i))
          : (i = m[4]),
        m[5] !== w || m[6] !== A ? ((n = (0, _.Eh)(w, A)), (m[5] = w), (m[6] = A), (m[7] = n)) : (n = m[7]),
        m[8] !== b ? ((a = (e) => b({ security_review: { trigger_policy: e } })), (m[8] = b), (m[9] = a)) : (a = m[9]),
        m[10] !== h || m[11] !== n || m[12] !== a || m[13] !== A
          ? ((o = (0, s.jsx)($.CA, {
              entry: _.Mv.securityTrigger,
              anchored: !0,
              value: A,
              options: n,
              disabled: h,
              onChange: a,
              renderLabel: eR,
              renderDescription: eS,
            })),
            (m[10] = h),
            (m[11] = n),
            (m[12] = a),
            (m[13] = A),
            (m[14] = o))
          : (o = m[14]))
      let S = y.severity_threshold ?? "high"
      ;(m[15] !== b
        ? ((l = (e) => b({ security_review: { severity_threshold: e } })), (m[15] = b), (m[16] = l))
        : (l = m[16]),
        m[17] !== h || m[18] !== S || m[19] !== l
          ? ((c = (0, s.jsx)($.CA, {
              entry: _.Mv.automaticSeverity,
              anchored: !0,
              disabled: h,
              value: S,
              options: _.fz,
              onChange: l,
              renderLabel: eA,
            })),
            (m[17] = h),
            (m[18] = S),
            (m[19] = l),
            (m[20] = c))
          : (c = m[20]))
      let R = y.manual_severity_threshold ?? "medium"
      return (
        m[21] !== b
          ? ((u = (e) => b({ security_review: { manual_severity_threshold: e } })), (m[21] = b), (m[22] = u))
          : (u = m[22]),
        m[23] !== h || m[24] !== u || m[25] !== R
          ? ((g = (0, s.jsx)($.CA, {
              entry: _.Mv.manualSeverity,
              anchored: !0,
              disabled: h,
              value: R,
              options: _.fz,
              onChange: u,
              renderLabel: eM,
            })),
            (m[23] = h),
            (m[24] = u),
            (m[25] = R),
            (m[26] = g))
          : (g = m[26]),
        m[27] !== x || m[28] !== C || m[29] !== h || m[30] !== b || m[31] !== j?.security_review_credits_available
          ? ((v = (0, _.e8)(C, j?.security_review_credits_available, x)
              ? (0, s.jsx)(M.GC, {
                  entry: _.Mv.securityCredits,
                  description: (0, s.jsx)(d.A, { ..._.Mv.securityCredits.description, values: { link: eC } }),
                  control: (e) =>
                    (0, s.jsx)(f.l, {
                      ...e,
                      checked: !0 === x,
                      disabled: h,
                      onChange: (e) => b({ allow_credits_for_security_reviews: e }),
                    }),
                })
              : null),
            (m[27] = x),
            (m[28] = C),
            (m[29] = h),
            (m[30] = b),
            (m[31] = j?.security_review_credits_available),
            (m[32] = v))
          : (v = m[32]),
        m[33] !== g || m[34] !== v || m[35] !== i || m[36] !== o || m[37] !== c
          ? ((p = (0, s.jsxs)(U.X, {
              children: [t, (0, s.jsx)(U.X.Content, { children: (0, s.jsxs)(q.t, { children: [i, o, c, g, v] }) })],
            })),
            (m[33] = g),
            (m[34] = v),
            (m[35] = i),
            (m[36] = o),
            (m[37] = c),
            (m[38] = p))
          : (p = m[38]),
        p
      )
    }
    function eC(e) {
      return (0, s.jsx)(C.N_, {
        className: "cursor-interaction text-link-primary! hover:underline",
        to: "/settings/usage",
        children: e,
      })
    }
    function eM(e) {
      return (0, s.jsx)($.Qt, { value: e })
    }
    function eA(e) {
      return (0, s.jsx)($.Qt, { value: e })
    }
    function eS(e) {
      return (0, s.jsx)(d.A, {
        id: "settings.codeReview.security.trigger.option.description",
        defaultMessage:
          "{policy, select, pr_open {Review when a pull request is opened.} every_push {Review again whenever new commits are pushed after the initial review.} smart_detect {Codex decides whether to review again based on changes since the last completed security review. Experimental and may change.} code_review {Review whenever Codex runs a code review.} other {}}",
        values: { policy: e },
      })
    }
    function eR(e) {
      return (0, s.jsx)($.dN, { value: e })
    }
    function eN(e) {
      let t,
        i,
        n,
        o,
        l,
        c,
        u,
        g,
        v,
        p,
        m,
        h,
        f,
        y,
        x,
        b,
        w,
        _,
        M,
        A,
        R,
        T = (0, r.c)(63),
        { appPreferences: U, codeNavigation: L, provider: F } = e,
        { repositoryId: q } = (0, C.g)(),
        z = (0, C.Zp)(),
        { search: $ } = (0, C.zy)(),
        [D, G] = (0, C.ok)()
      T[0] !== D ? ((t = D.get("provider")), (T[0] = D), (T[1] = t)) : (t = T[1])
      let B = t,
        H = "github" === B || "gitlab" === B ? B : void 0 === F ? "github" : F,
        X = (0, a.Ul)(P.T),
        W = (0, j.useId)()
      if (null != q && X.cloud.visible) {
        let e, t
        return (
          T[2] !== z || T[3] !== $
            ? ((e = () => void z({ pathname: "/settings/code-review", search: $ })), (T[2] = z), (T[3] = $), (T[4] = e))
            : (e = T[4]),
          T[5] !== q || T[6] !== e
            ? ((t = (0, s.jsx)(ey, { repositoryId: q, onBack: e }, q)), (T[5] = q), (T[6] = e), (T[7] = t))
            : (t = T[7]),
          t
        )
      }
      let K = `${W}-app`
      ;(T[8] === Symbol.for("react.memo_cache_sentinel")
        ? ((i = (0, s.jsx)(d.A, { id: "settings.codeReview.privateTab", defaultMessage: "Preferences" })), (T[8] = i))
        : (i = T[8]),
        T[9] !== X.app.visible || T[10] !== U || T[11] !== K
          ? ((n = { key: "app", visible: X.app.visible, panelId: K, name: i, content: U }),
            (T[9] = X.app.visible),
            (T[10] = U),
            (T[11] = K),
            (T[12] = n))
          : (n = T[12]))
      let Z = `${W}-cloud`
      ;(T[13] === Symbol.for("react.memo_cache_sentinel")
        ? ((o = (0, s.jsx)(d.A, { id: "settings.codeReview.cloudTab", defaultMessage: "Review agent" })), (T[13] = o))
        : (o = T[13]),
        T[14] !== G
          ? ((l = (e) => {
              G((t) => (t.set("provider", e), t))
            }),
            (T[14] = G),
            (T[15] = l))
          : (l = T[15]),
        T[16] !== z || T[17] !== $
          ? ((c = (e) =>
              void z({ pathname: `/settings/code-review/repositories/${encodeURIComponent(e)}`, search: $ })),
            (T[16] = z),
            (T[17] = $),
            (T[18] = c))
          : (c = T[18]),
        T[19] !== H || T[20] !== l || T[21] !== c
          ? ((u = (0, s.jsx)(V, { provider: H, onProviderChange: l, onSelectRepository: c }, H)),
            (T[19] = H),
            (T[20] = l),
            (T[21] = c),
            (T[22] = u))
          : (u = T[22]),
        T[23] === Symbol.for("react.memo_cache_sentinel") ? ((g = (0, s.jsx)(eT, {})), (T[23] = g)) : (g = T[23]),
        T[24] !== u ? ((v = (0, s.jsxs)(s.Fragment, { children: [u, g] })), (T[24] = u), (T[25] = v)) : (v = T[25]),
        T[26] !== X.cloud.visible || T[27] !== v || T[28] !== Z
          ? ((p = { key: "cloud", visible: X.cloud.visible, panelId: Z, name: o, content: v }),
            (T[26] = X.cloud.visible),
            (T[27] = v),
            (T[28] = Z),
            (T[29] = p))
          : (p = T[29]))
      let Q = `${W}-code-navigation`
      ;(T[30] === Symbol.for("react.memo_cache_sentinel") ? ((m = (0, s.jsx)(S, {})), (T[30] = m)) : (m = T[30]),
        T[31] !== X.navigation.visible || T[32] !== L || T[33] !== Q
          ? ((h = { key: "code-navigation", visible: X.navigation.visible, panelId: Q, name: m, content: L }),
            (T[31] = X.navigation.visible),
            (T[32] = L),
            (T[33] = Q),
            (T[34] = h))
          : (h = T[34]),
        T[35] !== p || T[36] !== h || T[37] !== n
          ? ((f = [n, p, h].filter(eI)), (T[35] = p), (T[36] = h), (T[37] = n), (T[38] = f))
          : (f = T[38]))
      let Y = f
      T[39] !== D ? ((y = D.get("tab")), (T[39] = D), (T[40] = y)) : (y = T[40])
      let J = y
      T[41] !== J || T[42] !== Y
        ? ((x = Y.find((e) => e.key === J) ?? Y.find(ek) ?? Y[0]), (T[41] = J), (T[42] = Y), (T[43] = x))
        : (x = T[43])
      let ee = x,
        et = Y.length > 1
      return (
        T[44] === Symbol.for("react.memo_cache_sentinel")
          ? ((b = (0, s.jsx)(d.A, {
              id: "settings.overview.code-review",
              defaultMessage: "Choose how Codex reviews changes in your repositories",
            })),
            (T[44] = b))
          : (b = T[44]),
        T[45] === Symbol.for("react.memo_cache_sentinel")
          ? ((w = (0, s.jsx)(O.s, { slug: "code-review" })), (T[45] = w))
          : (w = T[45]),
        T[46] !== ee || T[47] !== G || T[48] !== et || T[49] !== Y
          ? ((_ =
              et && null != ee
                ? (0, s.jsx)(k.J1, {
                    className: "-top-(--padding-panel) -mt-(--padding-panel) pt-panel",
                    fadeSize: "compact",
                    children: (0, s.jsx)(I.t, {
                      variant: "settings",
                      scrollable: !0,
                      ariaLabel: "Code Review",
                      selectedKey: ee.key,
                      onSelect: (e) => {
                        e !== ee.key && G((t) => (t.set("tab", e), t))
                      },
                      tabs: Y,
                    }),
                  })
                : null),
            (T[46] = ee),
            (T[47] = G),
            (T[48] = et),
            (T[49] = Y),
            (T[50] = _))
          : (_ = T[50]),
        T[51] !== X.app.error || T[52] !== X.cloud.error || T[53] !== ee
          ? ((M =
              null == ee && (X.app.error || X.cloud.error)
                ? (0, s.jsx)(N.W, {
                    layout: "settings-row",
                    children: (0, s.jsx)(d.A, {
                      id: "settings.codeReview.access.error",
                      defaultMessage: "Unable to load review access. Try again in a moment.",
                    }),
                  })
                : null),
            (T[51] = X.app.error),
            (T[52] = X.cloud.error),
            (T[53] = ee),
            (T[54] = M))
          : (M = T[54]),
        T[55] !== ee || T[56] !== et || T[57] !== Y
          ? ((A = Y.map((e) =>
              (0, s.jsx)(
                "div",
                {
                  id: e.panelId,
                  role: et ? "tabpanel" : void 0,
                  "aria-labelledby": et ? `${e.panelId}-tab` : void 0,
                  hidden: e !== ee,
                  className: "flex flex-col gap-[var(--settings-section-gap,--spacing(10))]",
                  children: e === ee ? e.content : null,
                },
                e.key,
              ),
            )),
            (T[55] = ee),
            (T[56] = et),
            (T[57] = Y),
            (T[58] = A))
          : (A = T[58]),
        T[59] !== _ || T[60] !== M || T[61] !== A
          ? ((R = (0, s.jsx)(E.P, {
              overview: b,
              className: "select-none",
              title: w,
              children: (0, s.jsxs)("div", { className: "flex flex-col gap-4", children: [_, M, A] }),
            })),
            (T[59] = _),
            (T[60] = M),
            (T[61] = A),
            (T[62] = R))
          : (R = T[62]),
        R
      )
    }
    function ek(e) {
      return "cloud" === e.key
    }
    function eI(e) {
      return e.visible
    }
    function eT() {
      let e,
        t,
        i,
        n,
        o,
        c,
        u,
        g,
        v,
        p,
        m = (0, r.c)(44),
        y = (0, a.gh)(x.u),
        b = (0, l.A)(),
        { data: w, isError: j, refetch: C } = (0, z.wJ)(),
        { mutate: A, isPending: S } = (0, z.sN)(),
        { canManageCreditSettings: N } = (0, T.AH)()
      m[0] !== b || m[1] !== A || m[2] !== y
        ? ((e = (e) => {
            A(e, {
              onError: () => {
                y.get(h.Id).danger(
                  b.formatMessage({
                    id: "settings.codeReview.save.error",
                    defaultMessage: "Unable to save code review settings",
                  }),
                  { errorAnalytics: { toastId: "settings.codeReview.save.error" } },
                )
              },
            })
          }),
          (m[0] = b),
          (m[1] = A),
          (m[2] = y),
          (m[3] = e))
        : (e = m[3])
      let k = e
      if (null == w) {
        let e
        if (j) {
          let e, t, i, r
          return (
            m[4] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, s.jsx)(d.A, {
                  id: "settings.codeReview.error",
                  defaultMessage: "Unable to load code review settings",
                })),
                (m[4] = e))
              : (e = m[4]),
            m[5] !== C ? ((t = () => void C()), (m[5] = C), (m[6] = t)) : (t = m[6]),
            m[7] === Symbol.for("react.memo_cache_sentinel")
              ? ((i = (0, s.jsx)(d.A, { id: "settings.codeReview.retry", defaultMessage: "Retry" })), (m[7] = i))
              : (i = m[7]),
            m[8] !== t
              ? ((r = (0, s.jsx)(U.X, {
                  children: (0, s.jsx)(U.X.Content, {
                    children: (0, s.jsx)(q.t, {
                      children: (0, s.jsx)(F.ic, {
                        label: e,
                        control: (0, s.jsx)(R.$, { color: "secondary", size: "toolbar", onClick: t, children: i }),
                      }),
                    }),
                  }),
                })),
                (m[8] = t),
                (m[9] = r))
              : (r = m[9]),
            r
          )
        }
        return (
          m[10] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(L.j, {
                children: (0, s.jsx)(d.A, {
                  id: "settings.codeReview.loading",
                  defaultMessage: "Loading code review settings\u2026",
                }),
              })),
              (m[10] = e))
            : (e = m[10]),
          e
        )
      }
      let I = w.code_review_trigger_policy ?? "pr_open"
      return (
        m[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsx)(U.X.Header, {
              title: (0, s.jsx)(d.A, {
                id: "settings.codeReview.personal.title",
                defaultMessage: "Personal preferences",
              }),
            })),
            (m[11] = t))
          : (t = m[11]),
        m[12] !== k || m[13] !== S || m[14] !== w.code_review_preference
          ? ((i = (0, s.jsx)(M.GC, {
              entry: _.Mv.automatic,
              control: (e) =>
                (0, s.jsx)(f.l, {
                  ...e,
                  checked: "always" === w.code_review_preference,
                  disabled: S,
                  onChange: (e) => {
                    k({ code_review_preference: e ? "always" : "repo_default" })
                  },
                }),
            })),
            (m[12] = k),
            (m[13] = S),
            (m[14] = w.code_review_preference),
            (m[15] = i))
          : (i = m[15]),
        m[16] !== k ? ((n = (e) => k({ code_review_trigger_policy: e })), (m[16] = k), (m[17] = n)) : (n = m[17]),
        m[18] !== S || m[19] !== n || m[20] !== I
          ? ((o = (0, s.jsx)($.CA, {
              entry: _.Mv.trigger,
              anchored: !0,
              value: I,
              options: _.Jd,
              disabled: S,
              onChange: n,
              renderLabel: eP,
            })),
            (m[18] = S),
            (m[19] = n),
            (m[20] = I),
            (m[21] = o))
          : (o = m[21]),
        m[22] !== k || m[23] !== S || m[24] !== w.exhaustive_code_review
          ? ((c = (0, s.jsx)(M.GC, {
              entry: _.Mv.exhaustive,
              control: (e) =>
                (0, s.jsx)(f.l, {
                  ...e,
                  checked: w.exhaustive_code_review,
                  disabled: S,
                  onChange: (e) => {
                    k({ exhaustive_code_review: e })
                  },
                }),
            })),
            (m[22] = k),
            (m[23] = S),
            (m[24] = w.exhaustive_code_review),
            (m[25] = c))
          : (c = m[25]),
        m[26] !== N || m[27] !== k || m[28] !== S || m[29] !== w.allow_credits_for_code_reviews
          ? ((u = N
              ? (0, s.jsx)(M.GC, {
                  entry: _.Mv.credits,
                  control: (e) =>
                    (0, s.jsx)(f.l, {
                      ...e,
                      checked: w.allow_credits_for_code_reviews,
                      disabled: S,
                      onChange: (e) => {
                        k({ allow_credits_for_code_reviews: e })
                      },
                    }),
                })
              : null),
            (m[26] = N),
            (m[27] = k),
            (m[28] = S),
            (m[29] = w.allow_credits_for_code_reviews),
            (m[30] = u))
          : (u = m[30]),
        m[31] !== i || m[32] !== o || m[33] !== c || m[34] !== u
          ? ((g = (0, s.jsxs)(U.X, {
              children: [t, (0, s.jsx)(U.X.Content, { children: (0, s.jsxs)(q.t, { children: [i, o, c, u] }) })],
            })),
            (m[31] = i),
            (m[32] = o),
            (m[33] = c),
            (m[34] = u),
            (m[35] = g))
          : (g = m[35]),
        m[36] !== k || m[37] !== S || m[38] !== w.allow_credits_for_security_reviews || m[39] !== w.security_review
          ? ((v =
              null != w.security_review
                ? (0, s.jsx)(ej, {
                    disabled: S,
                    preferences: w.security_review,
                    allowCreditsForSecurityReviews: w.allow_credits_for_security_reviews,
                    onUpdate: k,
                  })
                : null),
            (m[36] = k),
            (m[37] = S),
            (m[38] = w.allow_credits_for_security_reviews),
            (m[39] = w.security_review),
            (m[40] = v))
          : (v = m[40]),
        m[41] !== g || m[42] !== v
          ? ((p = (0, s.jsxs)(s.Fragment, { children: [g, v] })), (m[41] = g), (m[42] = v), (m[43] = p))
          : (p = m[43]),
        p
      )
    }
    function eP(e) {
      return (0, s.jsx)($.dN, { value: e })
    }
    var eE = i("meUz"),
      eU = i("E44Z"),
      eL = i("XsHM"),
      eF = i("q77y"),
      eO = i("ndjw"),
      eq = i("kfGJ")
    let ez = (0, i("H5Qk").zR)({
      id: "settings.codeNavigation.saveError",
      defaultMessage: "Couldn\u2019t save your Code Navigation setting",
    })
    var e$ = i("iNGw"),
      eD = i.n(e$),
      eG = i("I7Ou"),
      eB = i("ARVD")
    let eH = (0, a.RD)(x.u, () => ({
      queryKey: ["installed-language-servers"],
      queryFn: ({ signal: e }) => (0, eF.P)(eK().listInstalledServers(), e),
      networkMode: "always",
      refetchOnMount: !0,
      staleTime: 0,
    }))
    function eV() {
      let e,
        t,
        i,
        o,
        c,
        u,
        g,
        v,
        p,
        m = (0, r.c)(34),
        h = (0, a.gh)(x.u),
        f = (0, l.A)(),
        { data: y, isPending: b, isError: w, refetch: _ } = (0, a.Ul)(eH)
      m[0] !== h
        ? ((e = {
            mutationFn: eW,
            networkMode: "always",
            onSuccess: async (e) => {
              ;("removed" === e || "cleanup-pending" === e) && (await h.query.invalidate(eH))
            },
          }),
          (m[0] = h),
          (m[1] = e))
        : (e = m[1])
      let j = (0, n.n)(e)
      if (m[2] !== f || m[3] !== w || m[4] !== b || m[5] !== _ || m[6] !== j || m[7] !== y) {
        let e = y?.map((e) => {
            var t
            return {
              server: e,
              name: ((t = e.version), /^v?\d+(?:[.+-]|$)/i.test(t))
                ? f.formatMessage(
                    { id: "settings.codeNavigation.installedRuntimeVersion", defaultMessage: "{runtime}@{version}" },
                    { runtime: e.languageId, version: e.version },
                  )
                : e.version,
              folder: e.key.replace(/([a-f0-9]{8})[a-f0-9]{56}$/u, "$1\u2026"),
            }
          }),
          r = eD()(e, "name"),
          n = eD()(e, "folder")
        ;(m[12] !== b
          ? ((t =
              b &&
              (0, s.jsx)(eG.u, {
                children: (0, s.jsx)(d.A, {
                  id: "settings.codeNavigation.loadingServers",
                  defaultMessage: "Loading installed servers\u2026",
                }),
              })),
            (m[12] = b),
            (m[13] = t))
          : (t = m[13]),
          m[14] !== w || m[15] !== _
            ? ((i =
                w &&
                (0, s.jsx)(M.iu, {
                  label: (0, s.jsx)(d.A, {
                    id: "settings.codeNavigation.listError",
                    defaultMessage: "Couldn\u2019t load installed servers",
                  }),
                  action: (0, s.jsx)(R.$, {
                    color: "secondary",
                    size: "compact",
                    onClick: () => void _(),
                    children: (0, s.jsx)(d.A, { id: "settings.codeNavigation.retry", defaultMessage: "Try again" }),
                  }),
                })),
              (m[14] = w),
              (m[15] = _),
              (m[16] = i))
            : (i = m[16]),
          m[17] !== y?.length
            ? ((o =
                y?.length === 0 &&
                (0, s.jsx)(N.W, {
                  layout: "settings-row",
                  children: (0, s.jsx)(d.A, {
                    id: "settings.codeNavigation.noServers",
                    defaultMessage: "No language servers installed",
                  }),
                })),
              (m[17] = y?.length),
              (m[18] = o))
            : (o = m[18]),
          (c = e?.map((e) => {
            let { server: t, name: i, folder: a } = e,
              o =
                (r[i] ?? 0) > 1
                  ? f.formatMessage(
                      { id: "settings.codeNavigation.installedServerFolder", defaultMessage: "{server} ({folder})" },
                      { server: i, folder: (n[a] ?? 0) > 1 ? t.key : a },
                    )
                  : i
            return (0, s.jsx)(
              M.iu,
              {
                label: o,
                description: null == t.downloadSizeBytes ? null : (0, eB.z)(t.downloadSizeBytes, f),
                action: (0, s.jsx)(R.$, {
                  "aria-label": f.formatMessage(
                    { id: "settings.codeNavigation.deleteServer", defaultMessage: "Delete {server}" },
                    { server: o },
                  ),
                  color: "ghost",
                  size: "icon",
                  disabled: j.isPending || !t.canRemove,
                  onClick: () => j.mutate(t.key),
                  children: (0, s.jsx)(D.cSG, {}),
                }),
              },
              t.key,
            )
          })),
          (m[2] = f),
          (m[3] = w),
          (m[4] = b),
          (m[5] = _),
          (m[6] = j),
          (m[7] = y),
          (m[8] = t),
          (m[9] = i),
          (m[10] = o),
          (m[11] = c))
      } else ((t = m[8]), (i = m[9]), (o = m[10]), (c = m[11]))
      return (
        m[19] !== y
          ? ((u =
              null != y &&
              y.length > 0 &&
              (0, s.jsx)(U.X.Footer, {
                children: y.some(eX)
                  ? (0, s.jsx)(d.A, {
                      id: "settings.codeNavigation.linkedServerCache",
                      defaultMessage: "Servers in a linked cache folder can\u2019t be deleted from Settings.",
                    })
                  : (0, s.jsx)(d.A, {
                      id: "settings.codeNavigation.deleteServerHelp",
                      defaultMessage: "Before deleting a server, close any older Codex app that uses it",
                    }),
              })),
            (m[19] = y),
            (m[20] = u))
          : (u = m[20]),
        m[21] !== j.data
          ? ((g =
              "cleanup-pending" === j.data &&
              (0, s.jsx)("div", {
                role: "status",
                children: (0, s.jsx)(N.W, {
                  layout: "settings-row",
                  children: (0, s.jsx)(d.A, {
                    id: "settings.codeNavigation.serverCleanupPending",
                    defaultMessage:
                      "Server removed. Codex will retry deleting any remaining files when you reopen Settings.",
                  }),
                }),
              })),
            (m[21] = j.data),
            (m[22] = g))
          : (g = m[22]),
        m[23] !== j.data || m[24] !== j.isError
          ? ((v =
              (j.isError || "failed" === j.data || "in-use" === j.data) &&
              (0, s.jsx)("div", {
                role: "alert",
                children: (0, s.jsx)(N.W, {
                  layout: "settings-row",
                  children:
                    "in-use" === j.data
                      ? (0, s.jsx)(d.A, {
                          id: "settings.codeNavigation.serverInUse",
                          defaultMessage: "Pause Code Navigation before deleting a server that\u2019s in use",
                        })
                      : (0, s.jsx)(d.A, {
                          id: "settings.codeNavigation.deleteFailed",
                          defaultMessage: "Couldn\u2019t delete the language server. Try again.",
                        }),
                }),
              })),
            (m[23] = j.data),
            (m[24] = j.isError),
            (m[25] = v))
          : (v = m[25]),
        m[26] !== t || m[27] !== i || m[28] !== o || m[29] !== c || m[30] !== u || m[31] !== g || m[32] !== v
          ? ((p = (0, s.jsxs)(s.Fragment, { children: [t, i, o, c, u, g, v] })),
            (m[26] = t),
            (m[27] = i),
            (m[28] = o),
            (m[29] = c),
            (m[30] = u),
            (m[31] = g),
            (m[32] = v),
            (m[33] = p))
          : (p = m[33]),
        p
      )
    }
    function eX(e) {
      return !e.canRemove
    }
    function eW(e) {
      return (0, eF.P)(eK().removeInstalledServer(e))
    }
    function eK() {
      if (null == y.appServices.lsp) throw Error("Code Navigation is unavailable")
      return y.appServices.lsp
    }
    function eZ(e) {
      let t,
        i,
        o,
        c,
        u,
        g,
        v,
        p,
        m,
        y,
        w,
        _,
        j = (0, r.c)(32),
        { service: C } = e,
        S = (0, a.gh)(x.u),
        R = (0, l.A)(),
        N = (0, b.iK)(eE.$Mt.enabled),
        k = (0, a.Ul)(b.dW),
        I = (0, b.iK)(eE.$Mt.pausedLanguages)
      ;(j[0] !== S || j[1] !== C
        ? ((t = (e) => {
            let [t, i] = e
            return "global" === t ? (0, b.gc)(S, eE.$Mt.enabled, i) : (0, eF.P)(C.setEnabled(t, i))
          }),
          (j[0] = S),
          (j[1] = C),
          (j[2] = t))
        : (t = j[2]),
        j[3] !== R || j[4] !== S
          ? ((i = () =>
              S.get(h.Id).danger(R.formatMessage(ez), {
                errorAnalytics: { toastId: "settings.codeNavigation.saveError" },
              })),
            (j[3] = R),
            (j[4] = S),
            (j[5] = i))
          : (i = j[5]),
        j[6] !== t || j[7] !== i
          ? ((o = { mutationFn: t, networkMode: "always", onError: i }), (j[6] = t), (j[7] = i), (j[8] = o))
          : (o = j[8]))
      let { mutate: T, isPending: P } = (0, n.n)(o),
        E = !k || P
      ;(j[9] !== E || j[10] !== N || j[11] !== T
        ? ((c = (0, s.jsx)(q.t, {
            children: (0, s.jsx)(M.GC, {
              entry: A.f_,
              control: (e) => (0, s.jsx)(f.l, { ...e, checked: N, disabled: E, onChange: (e) => T(["global", e]) }),
            }),
          })),
          (j[9] = E),
          (j[10] = N),
          (j[11] = T),
          (j[12] = c))
        : (c = j[12]),
        j[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, s.jsx)(d.A, { id: "settings.codeNavigation.projects", defaultMessage: "Projects" })), (j[13] = u))
          : (u = j[13]))
      let U = E || !N
      return (
        j[14] !== T ? ((g = (e, t) => T([{ type: "project", key: e }, t])), (j[14] = T), (j[15] = g)) : (g = j[15]),
        j[16] !== U || j[17] !== g
          ? ((v = (0, s.jsx)(e0, { label: u, children: (0, s.jsx)(eQ, { disabled: U, onChange: g }) })),
            (j[16] = U),
            (j[17] = g),
            (j[18] = v))
          : (v = j[18]),
        j[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, s.jsx)(d.A, { id: "settings.codeNavigation.languages", defaultMessage: "Languages" })),
            (j[19] = p))
          : (p = j[19]),
        j[20] !== E || j[21] !== N || j[22] !== T || j[23] !== I
          ? ((m = A.Qh.map((e) => {
              let { languageId: t, entry: i } = e
              return (0, s.jsx)(
                M.GC,
                {
                  entry: i,
                  control: (e) =>
                    (0, s.jsx)(f.l, {
                      ...e,
                      checked: !I?.includes(t),
                      disabled: E || !N,
                      onChange: (e) => T([{ type: "language", languageId: t }, e]),
                    }),
                },
                t,
              )
            })),
            (j[20] = E),
            (j[21] = N),
            (j[22] = T),
            (j[23] = I),
            (j[24] = m))
          : (m = j[24]),
        j[25] !== m ? ((y = (0, s.jsx)(e0, { label: p, children: m })), (j[25] = m), (j[26] = y)) : (y = j[26]),
        j[27] === Symbol.for("react.memo_cache_sentinel")
          ? ((w = (0, s.jsx)(e0, {
              label: (0, s.jsx)(d.A, { id: "settings.codeNavigation.servers", defaultMessage: "Installed servers" }),
              children: (0, s.jsx)(eV, {}),
            })),
            (j[27] = w))
          : (w = j[27]),
        j[28] !== y || j[29] !== c || j[30] !== v
          ? ((_ = (0, s.jsxs)(M.ek, { className: "flex flex-col gap-[inherit]", entry: A.dP, children: [c, v, y, w] })),
            (j[28] = y),
            (j[29] = c),
            (j[30] = v),
            (j[31] = _))
          : (_ = j[31]),
        _
      )
    }
    function eQ(e) {
      let t,
        i,
        n,
        o,
        l = (0, r.c)(20),
        { disabled: c, onChange: u } = e,
        g = (0, b.iK)(eE.$Mt.pausedProjects),
        v = [...(0, eL.kz)((0, a.Ul)(eO.Gv)), ...(0, eL.Rn)((0, a.Ul)(eO.n8), (0, a.Ul)(eO.Qh))],
        p = Map,
        m = v.map(eY)
      if (l[0] !== g || l[1] !== p || l[2] !== m) {
        let e
        for (let i of ((t = new p(m)), l[4] !== g ? ((e = g ?? []), (l[4] = g), (l[5] = e)) : (e = l[5]), e))
          if (!t.has(i)) {
            let [e, s, r] = i.split("\0")
            t.set(i, { label: r ?? s ?? i, description: e === eq.fI ? void 0 : e })
          }
        ;((l[0] = g), (l[1] = p), (l[2] = m), (l[3] = t))
      } else t = l[3]
      if (
        (l[6] !== t.size
          ? ((i =
              0 === t.size &&
              (0, s.jsx)(M.iu, {
                label: (0, s.jsx)(d.A, {
                  id: "settings.codeNavigation.noProjects",
                  defaultMessage: "No saved projects",
                }),
              })),
            (l[6] = t.size),
            (l[7] = i))
          : (i = l[7]),
        l[8] !== c || l[9] !== u || l[10] !== g || l[11] !== t)
      ) {
        let e
        ;(l[13] !== c || l[14] !== u || l[15] !== g
          ? ((e = (e) => {
              let [t, i] = e
              return (0, s.jsx)(
                eJ,
                {
                  label: i.label,
                  description: i.description,
                  checked: !g?.includes(t),
                  disabled: c,
                  onChange: (e) => u(t, e),
                },
                t,
              )
            }),
            (l[13] = c),
            (l[14] = u),
            (l[15] = g),
            (l[16] = e))
          : (e = l[16]),
          (n = Array.from(t, e)),
          (l[8] = c),
          (l[9] = u),
          (l[10] = g),
          (l[11] = t),
          (l[12] = n))
      } else n = l[12]
      return (
        l[17] !== i || l[18] !== n
          ? ((o = (0, s.jsxs)(s.Fragment, { children: [i, n] })), (l[17] = i), (l[18] = n), (l[19] = o))
          : (o = l[19]),
        o
      )
    }
    function eY(e) {
      return [
        (0, eE.Sik)(e.hostId ?? eq.fI, e.path ?? "", (0, eE.Np8)(e.projectId)),
        { label: e.label, description: (0, eU.$)(e) },
      ]
    }
    function eJ(e) {
      let t,
        i,
        n,
        a,
        o,
        l = (0, r.c)(10)
      return (
        l[0] !== e
          ? (({ label: i, description: t, ...n } = e), (l[0] = e), (l[1] = t), (l[2] = i), (l[3] = n))
          : ((t = l[1]), (i = l[2]), (n = l[3])),
        l[4] !== n ? ((a = (e) => (0, s.jsx)(f.l, { ...e, ...n })), (l[4] = n), (l[5] = a)) : (a = l[5]),
        l[6] !== t || l[7] !== i || l[8] !== a
          ? ((o = (0, s.jsx)(F.ic, { label: i, description: t, control: a })),
            (l[6] = t),
            (l[7] = i),
            (l[8] = a),
            (l[9] = o))
          : (o = l[9]),
        o
      )
    }
    function e0(e) {
      let t,
        i,
        n,
        a = (0, r.c)(7),
        { label: o, children: l } = e
      return (
        a[0] !== o
          ? ((t = (0, s.jsx)(U.X.Header, { size: "large", title: (0, s.jsx)("h2", { children: o }) })),
            (a[0] = o),
            (a[1] = t))
          : (t = a[1]),
        a[2] !== l ? ((i = (0, s.jsx)(q.t, { children: l })), (a[2] = l), (a[3] = i)) : (i = a[3]),
        a[4] !== t || a[5] !== i
          ? ((n = (0, s.jsxs)(U.X, { children: [t, i] })), (a[4] = t), (a[5] = i), (a[6] = n))
          : (n = a[6]),
        n
      )
    }
    var e1 = i("nwY3"),
      e2 = i("Rvvc"),
      e3 = i("Ot7V"),
      e5 = i("aQvR"),
      e4 = i("S5Ho")
    function e8() {
      let e,
        t,
        i,
        n,
        l,
        c,
        u,
        g = (0, r.c)(17)
      g[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, o.V)()), (g[0] = e)) : (e = g[0])
      let v = (0, b.iK)(e.githubConnection),
        p = null == v || v.connectorId === e2.qD,
        m = v?.connectorId ?? e2.qD,
        h = v?.accountLinkId
      g[1] !== m || g[2] !== h ? ((t = { connectorId: m, linkId: h }), (g[1] = m), (g[2] = h), (g[3] = t)) : (t = g[3])
      let f = !p
      g[4] !== f ? ((i = { enabled: f }), (g[4] = f), (g[5] = i)) : (i = g[5])
      let { data: y, isPending: x, isFetching: w, refetch: _ } = (0, a._U)(e4.ky, t, i),
        j = p ? e2.rh : y?.app_installation_url
      return (
        g[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, s.jsx)(d.A, {
              id: "settings.codeReview.githubRepositoryAccess.label",
              defaultMessage: "Repository access",
            })),
            (g[6] = n))
          : (n = g[6]),
        g[7] !== j || g[8] !== x
          ? ((l =
              null != j || x
                ? void 0
                : (0, s.jsx)(d.A, {
                    id: "settings.codeReview.githubRepositoryAccess.error",
                    defaultMessage: "Unable to load GitHub repository settings",
                  })),
            (g[7] = j),
            (g[8] = x),
            (g[9] = l))
          : (l = g[9]),
        g[10] !== j || g[11] !== w || g[12] !== _
          ? ((c =
              null != j
                ? (0, s.jsxs)(R.z, {
                    color: "outline",
                    href: j,
                    target: "_blank",
                    rel: "noreferrer",
                    onClick: (e) => {
                      ;(0, e3.PQ)({
                        event: e,
                        href: j,
                        initiator: "open_in_browser_bridge",
                        openTarget: "external-browser",
                      })
                    },
                    children: [
                      (0, s.jsx)(d.A, {
                        id: "settings.codeReview.githubRepositoryAccess.manage",
                        defaultMessage: "Manage on GitHub",
                      }),
                      (0, s.jsx)(e5.g, { size: 16, href: j, openTarget: "external-browser" }),
                    ],
                  })
                : (0, s.jsx)(R.$, {
                    color: "outline",
                    loading: w,
                    onClick: () => void _(),
                    children: (0, s.jsx)(d.A, {
                      id: "settings.codeReview.githubRepositoryAccess.retry",
                      defaultMessage: "Try again",
                    }),
                  })),
            (g[10] = j),
            (g[11] = w),
            (g[12] = _),
            (g[13] = c))
          : (c = g[13]),
        g[14] !== l || g[15] !== c
          ? ((u = (0, s.jsx)(F.ic, { className: "select-none", label: n, description: l, control: c })),
            (g[14] = l),
            (g[15] = c),
            (g[16] = u))
          : (u = g[16]),
        u
      )
    }
    var e6 = i("MrQ5")
    function e7(e) {
      let t,
        i,
        n,
        o,
        c,
        u = (0, r.c)(23),
        { provider: g, defaultHostname: v, options: p, selectedKey: m, isLoading: f, isError: y, onSelect: b } = e,
        w = (0, a.gh)(x.u),
        _ = (0, l.A)(),
        [C, M] = (0, j.useState)(!1)
      if (u[0] !== p || u[1] !== m) {
        let e
        ;(u[3] !== m ? ((e = (e) => e.key === m), (u[3] = m), (u[4] = e)) : (e = u[4]),
          (t = p.find(e)),
          (u[0] = p),
          (u[1] = m),
          (u[2] = t))
      } else t = u[2]
      let A = t,
        S = f || C
      return (
        u[5] !== g
          ? ((i = (0, s.jsx)(d.A, {
              id: "settings.codeReview.instance.label",
              defaultMessage: "{provider} instance",
              values: { provider: g },
            })),
            (u[5] = g),
            (u[6] = i))
          : (i = u[6]),
        u[7] !== v || u[8] !== y || u[9] !== g
          ? ((n = y
              ? (0, s.jsx)(d.A, {
                  id: "settings.codeReview.instance.loadError",
                  defaultMessage: "Unable to load connected {provider} instances",
                  values: { provider: g },
                })
              : (0, s.jsx)(d.A, {
                  id: "settings.codeReview.instance.description",
                  defaultMessage: "Choose {hostname} or a connected instance",
                  values: { hostname: v },
                })),
            (u[7] = v),
            (u[8] = y),
            (u[9] = g),
            (u[10] = n))
          : (n = u[10]),
        u[11] !== S || u[12] !== _ || u[13] !== b || u[14] !== p || u[15] !== g || u[16] !== w || u[17] !== A
          ? ((o = (e) =>
              (0, s.jsx)(e6.Ab, {
                disabled: S,
                triggerButton: (0, s.jsx)(O.vg, {
                  ...e,
                  disabled: S,
                  children:
                    null == A
                      ? (0, s.jsx)(d.A, {
                          id: "settings.codeReview.instance.unavailable",
                          defaultMessage: "Selected connection unavailable",
                        })
                      : (0, s.jsx)(e9, { hostname: A.hostname, name: A.name }),
                }),
                children: p.map((e) =>
                  (0, s.jsx)(
                    e6.ms.Item,
                    {
                      onSelect: () => {
                        ;(M(!0),
                          b(e.value)
                            .catch(() => {
                              w.get(h.Id).danger(
                                _.formatMessage(
                                  {
                                    id: "settings.codeReview.instance.saveError",
                                    defaultMessage: "Unable to save {provider} instance",
                                  },
                                  { provider: g },
                                ),
                                { errorAnalytics: { toastId: "settings.codeReview.instance.saveError" } },
                              )
                            })
                            .finally(() => M(!1)))
                      },
                      children: (0, s.jsx)(e9, { hostname: e.hostname, name: e.name }),
                    },
                    e.key,
                  ),
                ),
              })),
            (u[11] = S),
            (u[12] = _),
            (u[13] = b),
            (u[14] = p),
            (u[15] = g),
            (u[16] = w),
            (u[17] = A),
            (u[18] = o))
          : (o = u[18]),
        u[19] !== i || u[20] !== n || u[21] !== o
          ? ((c = (0, s.jsx)(F.ic, { label: i, description: n, control: o })),
            (u[19] = i),
            (u[20] = n),
            (u[21] = o),
            (u[22] = c))
          : (c = u[22]),
        c
      )
    }
    function e9(e) {
      let t,
        i = (0, r.c)(3),
        { hostname: n, name: a } = e
      return (
        i[0] !== n || i[1] !== a
          ? ((t = a
              ? (0, s.jsx)(d.A, {
                  id: "settings.codeReview.instance.option",
                  defaultMessage: "{hostname} \u2014 {name}",
                  values: { hostname: n, name: a },
                })
              : (0, s.jsx)(s.Fragment, { children: n })),
            (i[0] = n),
            (i[1] = a),
            (i[2] = t))
          : (t = i[2]),
        t
      )
    }
    function te() {
      let e,
        t,
        i,
        n,
        l,
        d,
        c,
        u = (0, r.c)(16),
        g = (0, a.gh)(x.u)
      u[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, o.V)()), (u[0] = e)) : (e = u[0])
      let v = e.githubConnection,
        p = (0, b.iK)(v),
        m = (0, b.xV)(),
        { data: h, isPending: f, isError: y } = (0, a.Ul)(e1.Py)
      u[1] !== p ? ((t = ti(p)), (u[1] = p), (u[2] = t)) : (t = u[2])
      let w = m || f
      return (
        u[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = { key: "github.com", hostname: "github.com", name: "", value: null }), (u[3] = i))
          : (i = u[3]),
        u[4] !== h ? ((n = h ?? []), (u[4] = h), (u[5] = n)) : (n = u[5]),
        u[6] !== n ? ((l = [i, ...n.map(tt)]), (u[6] = n), (u[7] = l)) : (l = u[7]),
        u[8] !== g ? ((d = (e) => (0, b.gc)(g, v, e)), (u[8] = g), (u[9] = d)) : (d = u[9]),
        u[10] !== y || u[11] !== t || u[12] !== w || u[13] !== l || u[14] !== d
          ? ((c = (0, s.jsx)(e7, {
              provider: "GitHub",
              defaultHostname: "github.com",
              selectedKey: t,
              isLoading: w,
              isError: y,
              options: l,
              onSelect: d,
            })),
            (u[10] = y),
            (u[11] = t),
            (u[12] = w),
            (u[13] = l),
            (u[14] = d),
            (u[15] = c))
          : (c = u[15]),
        c
      )
    }
    function tt(e) {
      let t = { hostname: e.hostname, ...e.connection }
      return { key: ti(t), hostname: e.hostname, name: e.name, value: t }
    }
    function ti(e) {
      return null == e ? "github.com" : JSON.stringify([e.hostname, e.connectorId, e.accountLinkId])
    }
    var ts = i("Qj3r"),
      tr = i("temr"),
      tn = i("h6fL"),
      ta = i("h4qV")
    function to(e) {
      return { key: e.connectorId, hostname: e.hostname, name: e.name, value: e.connectorId }
    }
    let tl = {
      github: function () {
        let e,
          t = (0, r.c)(1)
        return (
          t[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(te, {}), (0, s.jsx)(e8, {})] })), (t[0] = e))
            : (e = t[0]),
          e
        )
      },
      gitlab: function () {
        let e,
          t,
          i,
          n,
          l,
          d,
          c,
          u = (0, r.c)(17),
          g = (0, a.gh)(x.u),
          { accountId: v, userId: p } = (0, tn.As)()
        u[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, o.V)()), (u[0] = e)) : (e = u[0])
        let m = e.gitlabConnectorId,
          h = (0, b.iK)(m) ?? tr.MF,
          f = (0, b.xV)()
        u[1] !== v || u[2] !== p
          ? ((t = (0, ta.Kv)({ accountId: v, userId: p })), (u[1] = v), (u[2] = p), (u[3] = t))
          : (t = u[3])
        let { data: y, isPending: w, isError: _ } = (0, ts.I)(t),
          j = f || w
        return (
          u[4] === Symbol.for("react.memo_cache_sentinel")
            ? ((i = { key: tr.MF, hostname: "gitlab.com", name: "", value: null }), (u[4] = i))
            : (i = u[4]),
          u[5] !== y ? ((n = y ?? []), (u[5] = y), (u[6] = n)) : (n = u[6]),
          u[7] !== n ? ((l = [i, ...n.map(to)]), (u[7] = n), (u[8] = l)) : (l = u[8]),
          u[9] !== g ? ((d = (e) => (0, b.gc)(g, m, e)), (u[9] = g), (u[10] = d)) : (d = u[10]),
          u[11] !== _ || u[12] !== h || u[13] !== j || u[14] !== l || u[15] !== d
            ? ((c = (0, s.jsx)(e7, {
                provider: "GitLab",
                defaultHostname: "gitlab.com",
                selectedKey: h,
                isLoading: j,
                isError: _,
                options: l,
                onSelect: d,
              })),
              (u[11] = _),
              (u[12] = h),
              (u[13] = j),
              (u[14] = l),
              (u[15] = d),
              (u[16] = c))
            : (c = u[16]),
          c
        )
      },
    }
    function td() {
      let e,
        t = (0, r.c)(2),
        i = tl[(0, a.Ul)(v.XC)]
      return (t[0] !== i ? ((e = null == i ? null : (0, s.jsx)(i, {})), (t[0] = i), (t[1] = e)) : (e = t[1]), e)
    }
    var tc = i("i6yo")
    function tu() {
      let e,
        t,
        i,
        o,
        d,
        c,
        u = (0, r.c)(18),
        g = (0, a.gh)(x.u),
        p = (0, l.A)(),
        m = (0, a.Ul)(v.XC),
        f = (0, a.Ul)(tc.l),
        y = (0, b.xV)()
      ;(u[0] !== g ? ((e = (e) => (0, v.vC)(g, e)), (u[0] = g), (u[1] = e)) : (e = u[1]),
        u[2] !== p || u[3] !== g
          ? ((t = () => {
              g.get(h.Id).danger(
                p.formatMessage({
                  id: "settings.codeReview.provider.saveError",
                  defaultMessage: "Unable to save review provider",
                }),
                { errorAnalytics: { toastId: "settings.codeReview.provider.saveError" } },
              )
            }),
            (u[2] = p),
            (u[3] = g),
            (u[4] = t))
          : (t = u[4]),
        u[5] !== e || u[6] !== t
          ? ((i = { mutationFn: e, networkMode: "always", onError: t }), (u[5] = e), (u[6] = t), (u[7] = i))
          : (i = u[7]))
      let { mutate: w, isPending: j } = (0, n.n)(i)
      u[8] !== f ? ((o = (0, _.fG)(f)), (u[8] = f), (u[9] = o)) : (o = u[9])
      let C = y || j
      return (
        u[10] !== w || u[11] !== m
          ? ((d = (e) => {
              e !== m && w(e)
            }),
            (u[10] = w),
            (u[11] = m),
            (u[12] = d))
          : (d = u[12]),
        u[13] !== m || u[14] !== o || u[15] !== C || u[16] !== d
          ? ((c = (0, s.jsx)($.CA, {
              entry: _.Mv.provider,
              anchored: !0,
              value: m,
              options: o,
              disabled: C,
              renderLabel: tg,
              onChange: d,
            })),
            (u[13] = m),
            (u[14] = o),
            (u[15] = C),
            (u[16] = d),
            (u[17] = c))
          : (c = u[17]),
        c
      )
    }
    function tg(e) {
      return (0, s.jsx)(d.A, { ..._.gt[e] })
    }
    let tv = (0, o.V)(),
      tp = (0, a.un)(x.u, ({ get: e }) => (0, u.$)(e))
    function tm() {
      let e,
        t,
        i,
        n = (0, r.c)(4),
        a = (0, b.iK)(tv.gitHostingProvider)
      return (
        n[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(th, {})),
            (t = y.appServices?.lsp && (0, s.jsx)(eZ, { service: y.appServices.lsp })),
            (n[0] = e),
            (n[1] = t))
          : ((e = n[0]), (t = n[1])),
        n[2] !== a
          ? ((i = (0, s.jsx)(eN, { provider: a, appPreferences: e, codeNavigation: t })), (n[2] = a), (n[3] = i))
          : (i = n[3]),
        i
      )
    }
    function th() {
      let e,
        t,
        i,
        o,
        u,
        y,
        j,
        C,
        A,
        S,
        R,
        N,
        k,
        I,
        T,
        P,
        E,
        L,
        F,
        O,
        z,
        D,
        G,
        B = (0, r.c)(52),
        H = (0, a.gh)(x.u),
        V = (0, l.A)()
      B[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, _.a6)()), (B[0] = e)) : (e = B[0])
      let X = e,
        W = (0, a.Ul)(tp),
        K = (0, a.Ul)(c.fs),
        Z = (0, b.iK)(tv.copyLinkTarget),
        Q = (0, a.Ul)(p.X),
        Y = (0, a.Ul)(v.XC),
        J = (0, a.Ul)(b.dW)
      B[1] !== Y ? ((t = { page: "settings", provider: Y, surface: "settings" }), (B[1] = Y), (B[2] = t)) : (t = B[2])
      let ee = (0, m.C)(t, J)
      B[3] !== V || B[4] !== H
        ? ((i = () => {
            H.get(h.Id).danger(
              V.formatMessage({
                id: "settings.codeReview.linkPreference.saveError",
                defaultMessage: "Unable to save review link preference",
              }),
              { errorAnalytics: { toastId: "settings.codeReview.linkPreference.saveError" } },
            )
          }),
          (B[3] = V),
          (B[4] = H),
          (B[5] = i))
        : (i = B[5])
      let et = i
      ;(B[6] !== H ? ((o = (e) => (0, b.gc)(H, tv.githubLinkTarget, e)), (B[6] = H), (B[7] = o)) : (o = B[7]),
        B[8] !== et || B[9] !== o
          ? ((u = { mutationFn: o, networkMode: "always", onError: et }), (B[8] = et), (B[9] = o), (B[10] = u))
          : (u = B[10]))
      let ei = (0, n.n)(u)
      ;(B[11] !== H ? ((y = (e) => (0, b.gc)(H, tv.copyLinkTarget, e)), (B[11] = H), (B[12] = y)) : (y = B[12]),
        B[13] !== et || B[14] !== y
          ? ((j = { mutationFn: y, networkMode: "always", onError: et }), (B[13] = et), (B[14] = y), (B[15] = j))
          : (j = B[15]))
      let es = (0, n.n)(j)
      return (
        B[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((C = (0, s.jsx)(U.X.Header, {
              title: (0, s.jsx)(d.A, {
                id: "settings.codeReview.appPreferences.title",
                defaultMessage: "App preferences",
              }),
            })),
            (B[16] = C))
          : (C = B[16]),
        B[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((A = ["code-review-tab", "github"]), (B[17] = A))
          : (A = B[17]),
        B[18] !== ei ? ((S = (e) => ei.mutate(e)), (B[18] = ei), (B[19] = S)) : (S = B[19]),
        B[20] === Symbol.for("react.memo_cache_sentinel")
          ? ((R = (e) => (0, s.jsx)(d.A, { ...X[e] })), (B[20] = R))
          : (R = B[20]),
        B[21] !== S || B[22] !== W || B[23] !== ei.isPending
          ? ((N = (0, s.jsx)($.CA, {
              entry: _.Mv.linkTarget,
              anchored: !0,
              value: W,
              options: A,
              disabled: ei.isPending,
              onChange: S,
              renderLabel: R,
            })),
            (B[21] = S),
            (B[22] = W),
            (B[23] = ei.isPending),
            (B[24] = N))
          : (N = B[24]),
        B[25] !== Z || B[26] !== J || B[27] !== K || B[28] !== es
          ? ((k =
              K &&
              (0, s.jsx)($.CA, {
                entry: _.Mv.copyLinkTarget,
                anchored: !0,
                value: Z,
                options: tv.copyLinkTarget.schema.options,
                disabled: !J || es.isPending,
                onChange: (e) => es.mutate(e),
                renderLabel: tf,
              })),
            (B[25] = Z),
            (B[26] = J),
            (B[27] = K),
            (B[28] = es),
            (B[29] = k))
          : (k = B[29]),
        B[30] !== Q || B[31] !== H
          ? ((I = (0, s.jsx)(M.GC, {
              entry: _.Mv.collapseTestFiles,
              control: (e) => (0, s.jsx)(f.l, { ...e, checked: Q, onChange: (e) => H.set(p.X, e) }),
            })),
            (B[30] = Q),
            (B[31] = H),
            (B[32] = I))
          : (I = B[32]),
        B[33] === Symbol.for("react.memo_cache_sentinel")
          ? ((T = (0, s.jsx)(tu, {})), (P = (0, s.jsx)(td, {})), (B[33] = T), (B[34] = P))
          : ((T = B[33]), (P = B[34])),
        B[35] !== N || B[36] !== k || B[37] !== I
          ? ((E = (0, s.jsxs)(U.X, {
              children: [C, (0, s.jsx)(U.X.Content, { children: (0, s.jsxs)(q.t, { children: [N, k, I, T, P] }) })],
            })),
            (B[35] = N),
            (B[36] = k),
            (B[37] = I),
            (B[38] = E))
          : (E = B[38]),
        B[39] !== V ? ((L = V.formatMessage(g._.title)), (B[39] = V), (B[40] = L)) : (L = B[40]),
        B[41] !== V ? ((F = V.formatMessage(g._.placeholder)), (B[41] = V), (B[42] = F)) : (F = B[42]),
        B[43] === Symbol.for("react.memo_cache_sentinel")
          ? ((O = (0, s.jsx)(M.Ct, { title: _.Mv.instructions.title })), (B[43] = O))
          : (O = B[43]),
        B[44] === Symbol.for("react.memo_cache_sentinel")
          ? ((z = (0, s.jsx)(d.A, { ...g._.description })), (B[44] = z))
          : (z = B[44]),
        B[45] !== L || B[46] !== F
          ? ((D = (0, s.jsx)(M.ek, {
              entry: _.Mv.instructions,
              children: (0, s.jsx)(w.v, {
                ariaLabel: L,
                placeholder: F,
                rows: 10,
                setting: tv.localReviewInstructions,
                title: O,
                titleSize: "base",
                subtitle: z,
              }),
            })),
            (B[45] = L),
            (B[46] = F),
            (B[47] = D))
          : (D = B[47]),
        B[48] !== ee || B[49] !== E || B[50] !== D
          ? ((G = (0, s.jsxs)("div", { className: "contents", ...ee, children: [E, D] })),
            (B[48] = ee),
            (B[49] = E),
            (B[50] = D),
            (B[51] = G))
          : (G = B[51]),
        G
      )
    }
    function tf(e) {
      return (0, s.jsx)(d.A, { ..._.OL[e] })
    }
  },
  Htvp(e, t, i) {
    var s = i("H5Qk")
    let r = (0, i("Nwp9").m3)("code-review-collapse-test-files-by-default", !0),
      n = (0, s.zR)({ id: "codeReview.collapseTestFilesByDefault", defaultMessage: "Collapse test files by default" })
    i.d(t, {}, { X: r, p: n })
  },
  Bt0y(e, t, i) {
    i.d(t, { C: () => c })
    var s = i("niyd"),
      r = i("fo2r"),
      n = i("AApV"),
      a = i("RU3e"),
      o = i("OWtl")
    class l {
      emit
      context = null
      visitId = null
      focused = !1
      lastInput = 0
      sampledAt = 0
      activeTimeMs = 0
      constructor(e) {
        this.emit = e
      }
      update(e, t, i) {
        this.accrue(i)
        let s =
          e?.surface !== this.context?.surface ||
          e?.page !== this.context?.page ||
          e?.provider !== this.context?.provider
        ;((s || !t) && this.flush(i),
          null == e
            ? ((this.visitId = null), (this.activeTimeMs = 0))
            : (null == this.visitId &&
                ((this.visitId = crypto.randomUUID()),
                this.emit({ type: "viewed", ...e, visitId: this.visitId }),
                (this.lastInput = i)),
              s && this.emit({ type: "interaction", ...e, action: "page_viewed" }),
              t && !this.focused && (this.lastInput = i)),
          (this.context = e),
          (this.focused = t && null != e),
          (this.sampledAt = i))
      }
      input(e) {
        ;(this.accrue(e), this.focused && (this.lastInput = e))
      }
      flush(e) {
        this.accrue(e)
        let t = Math.floor(this.activeTimeMs)
        null != this.context &&
          null != this.visitId &&
          t > 0 &&
          (this.emit({ type: "engagement", ...this.context, visitId: this.visitId, activeTimeMs: t }),
          (this.activeTimeMs -= t))
      }
      accrue(e) {
        ;(this.focused &&
          null != this.context &&
          (this.activeTimeMs += Math.max(0, Math.min(e, this.lastInput + 6e4) - this.sampledAt)),
          (this.sampledAt = e))
      }
    }
    var d = i("SAl8")
    function c(e, t) {
      let i,
        c,
        u,
        g,
        v,
        p,
        m,
        h = (0, s.c)(25),
        { page: f, provider: y, surface: x } = e,
        b = (0, r.gh)(o.u)
      h[0] !== b ? ((i = () => new l((e) => (0, d.X)(b, e))), (h[0] = b), (h[1] = i)) : (i = h[1])
      let [w] = (0, n.useState)(i),
        _ = (0, n.useRef)(!1)
      h[2] !== f || h[3] !== y || h[4] !== b || h[5] !== x || h[6] !== w
        ? ((c = () => {
            if (!_.current) return !1
            let e = document.hidden ? null : { page: f, provider: y, surface: x },
              t = !0 === b.get(a.$O)
            return (w.update(e, t, performance.now()), null != e && t)
          }),
          (h[2] = f),
          (h[3] = y),
          (h[4] = b),
          (h[5] = x),
          (h[6] = w),
          (h[7] = c))
        : (c = h[7])
      let j = (0, n.useEffectEvent)(c),
        C = (void 0 === t || t) && null != y
      if (
        (h[8] !== b || h[9] !== w || h[10] !== j || h[11] !== C
          ? ((u = () => {
              let e
              if (!C) return
              let t = () => {
                  void 0 !== e && (window.clearInterval(e), (e = void 0))
                },
                i = () => {
                  j() ? void 0 === e && (e = window.setInterval(() => w.flush(performance.now()), 3e4)) : t()
                },
                s = b.watch((e) => {
                  let { get: t } = e
                  ;(t(a.$O), i())
                }),
                r = !1
              queueMicrotask(() => {
                r || ((_.current = !0), i())
              })
              let n = () => {
                ;(w.update(null, !1, performance.now()), t())
              }
              return (
                window.addEventListener("pagehide", n),
                window.addEventListener("pageshow", i),
                document.addEventListener("visibilitychange", i),
                () => {
                  ;((r = !0),
                    (_.current = !1),
                    s(),
                    n(),
                    window.removeEventListener("pagehide", n),
                    window.removeEventListener("pageshow", i),
                    document.removeEventListener("visibilitychange", i))
                }
              )
            }),
            (h[8] = b),
            (h[9] = w),
            (h[10] = j),
            (h[11] = C),
            (h[12] = u))
          : (u = h[12]),
        h[13] !== b || h[14] !== w || h[15] !== C
          ? ((g = [C, b, w]), (h[13] = b), (h[14] = w), (h[15] = C), (h[16] = g))
          : (g = h[16]),
        (0, n.useEffect)(u, g),
        h[17] !== j
          ? ((v = () => {
              j()
            }),
            (h[17] = j),
            (h[18] = v))
          : (v = h[18]),
        h[19] !== f || h[20] !== y || h[21] !== x
          ? ((p = [f, y, x]), (h[19] = f), (h[20] = y), (h[21] = x), (h[22] = p))
          : (p = h[22]),
        (0, n.useEffect)(v, p),
        h[23] !== w)
      ) {
        let e = (e) => {
          e.nativeEvent.isTrusted && w.input(performance.now())
        }
        ;((m = { onPointerDownCapture: e, onPointerMoveCapture: e, onWheelCapture: e, onKeyDownCapture: e }),
          (h[23] = w),
          (h[24] = m))
      } else m = h[24]
      return m
    }
  },
  BrP7(e, t, i) {
    i.d(t, { t: () => M })
    var s = i("alUj"),
      r = i("niyd"),
      n = i("s3Uq"),
      a = i("on57"),
      o = i("HgnK"),
      l = i("nucZ"),
      d = i("AApV"),
      c = i("UxN3"),
      u = i("L8Yo"),
      g = i("Fx3v"),
      v = i("hZax"),
      p = i("v2mk"),
      m = i("ygO2")
    let h = {
      medium: { icon: "size-9", caption: "w-9" },
      large: { icon: "size-10", caption: "w-10" },
      xl: { icon: "size-12", caption: "w-12" },
    }
    function f(e) {
      let t,
        i,
        n,
        o,
        l,
        d,
        c,
        u,
        g,
        v,
        p,
        f,
        y = (0, r.c)(26)
      y[0] !== e
        ? (({ children: t, icon: i, size: o, surface: l, labelVisibility: d, ...n } = e),
          (y[0] = e),
          (y[1] = t),
          (y[2] = i),
          (y[3] = n),
          (y[4] = o),
          (y[5] = l),
          (y[6] = d))
        : ((t = y[1]), (i = y[2]), (n = y[3]), (o = y[4]), (l = y[5]), (d = y[6]))
      let x = void 0 === l ? "elevated" : l,
        b = void 0 === d ? "visible" : d,
        w = "large" === o && "visible" === b && "pb-1.5"
      y[7] !== w ? ((c = (0, a.A)("group/labeled-icon flex-col gap-1.5", w)), (y[7] = w), (y[8] = c)) : (c = y[8])
      let _ = "elevated" === x ? "border shadow-xs" : "border-hairline",
        j = h[o]
      ;(y[9] !== _ || y[10] !== j.icon
        ? ((u = (0, a.A)(
            "flex items-center justify-center rounded-full border-default bg-surface text-default group-not-aria-selected/labeled-icon:group-not-disabled/labeled-icon:group-not-aria-disabled/labeled-icon:group-hover/labeled-icon:bg-secondary-ghost-hover group-focus-visible/labeled-icon:ring-2 group-focus-visible/labeled-icon:ring-ring group-aria-selected/labeled-icon:border-transparent group-aria-selected/labeled-icon:bg-accent-solid group-aria-selected/labeled-icon:text-accent-solid",
            _,
            j.icon,
          )),
          (y[9] = _),
          (y[10] = j.icon),
          (y[11] = u))
        : (u = y[11]),
        y[12] !== i || y[13] !== u
          ? ((g = (0, s.jsx)("span", { className: u, children: i })), (y[12] = i), (y[13] = u), (y[14] = g))
          : (g = y[14]))
      let C = "hidden" === b ? "sr-only" : "text-center text-sm leading-4 whitespace-normal",
        M = "visible" === b && h[o].caption
      return (
        y[15] !== M || y[16] !== C ? ((v = (0, a.A)(C, M)), (y[15] = M), (y[16] = C), (y[17] = v)) : (v = y[17]),
        y[18] !== t || y[19] !== v
          ? ((p = (0, s.jsx)("span", { className: v, children: t })), (y[18] = t), (y[19] = v), (y[20] = p))
          : (p = y[20]),
        y[21] !== n || y[22] !== p || y[23] !== c || y[24] !== g
          ? ((f = (0, s.jsxs)(m.$, {
              ...n,
              className: c,
              color: "ghostTertiary",
              size: "inline",
              focusRing: "none",
              children: [g, p],
            })),
            (y[21] = n),
            (y[22] = p),
            (y[23] = c),
            (y[24] = g),
            (y[25] = f))
          : (f = y[25]),
        f
      )
    }
    let y = "flex min-w-0 gap-1.5 rounded-md py-1 font-medium",
      x = {
        closeButtonClassName: "flex h-7 w-5 items-center justify-center",
        itemClassName: "shrink-0",
        listClassName: "flex min-w-0 items-center gap-0.5",
        segmentedEdges: !1,
        selectedClassName: "bg-surface-secondary text-default",
        selectionIndicator: null,
        tabButtonClassName: `${y} px-2`,
        unselectedTextClassName: "text-secondary",
        unselectedClassName: "hover:bg-surface-secondary",
      },
      b = "flex min-w-0 gap-1.5 rounded-full ring-inset",
      w = {
        ...x,
        listClassName: "-ms-3 flex min-w-0 items-center gap-1",
        selectedClassName: "bg-text/5 text-default",
        tabButtonClassName: `${b} min-h-9 px-3 leading-5 font-normal`,
        unselectedClassName: "hover:bg-secondary-ghost-hover",
      },
      _ = {
        ...x,
        listClassName: "flex min-w-0 items-center",
        selectedClassName: "bg-secondary-ghost-hover text-default font-medium",
        tabButtonClassName: "flex min-w-0 rounded-full px-4 py-2.25 leading-5 ring-inset",
        unselectedClassName: "font-normal hover:bg-secondary-ghost-hover hover:text-default",
      },
      j = {
        ...x,
        listClassName: "flex min-w-0 items-center gap-1",
        selectedClassName: "bg-secondary-ghost-hover text-default",
        tabButtonClassName: "flex h-9 min-w-0 rounded-full border border-transparent py-0 font-medium ring-inset",
        unselectedClassName: "hover:bg-background-secondary-ghost-hover/50 hover:text-default",
      },
      C = {
        text: {
          ...x,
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
        toolbar: x,
        settings: { ...x, tabButtonClassName: `${y} button-toolbar` },
        search: {
          ...x,
          textSizeClassName: "text-base",
          listClassName: "flex min-w-0 items-center gap-px",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
          tabButtonClassName:
            "flex h-8 min-w-0 gap-1.5 rounded-[calc(var(--radius-2xl)-var(--spacing)-1px)] px-3 font-medium",
        },
        inset: {
          ...x,
          listClassName:
            "inline-flex min-w-0 max-w-full items-center gap-0.5 rounded-[10px] bg-surface-secondary/92 p-0.5",
        },
        page: {
          ...x,
          listClassName: "-ms-2 flex min-w-0 items-center gap-2",
          tabButtonClassName: `${x.tabButtonClassName} ring-inset`,
        },
        pill: {
          ...x,
          listClassName: "flex min-w-0 items-center gap-1",
          selectedClassName: "bg-text/5 text-default ring-1 ring-border-strong",
          tabButtonClassName:
            "flex min-w-0 gap-1.5 rounded-full border border-transparent px-4 py-2 font-medium ring-inset",
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        choice: { ...x, listClassName: "flex min-w-0 flex-wrap items-center gap-2" },
        filter: w,
        searchFilter: {
          ...w,
          tabButtonClassName: `${b} min-h-9 px-3 leading-[18px] font-normal tracking-[-0.08px]`,
          textSizeClassName: "text-[13px]",
        },
        globalSearchFilter: { ...j, tabButtonClassName: `${j.tabButtonClassName} px-4` },
        sectionFilter: {
          ...w,
          listClassName: "flex max-w-full min-w-0 flex-wrap items-center gap-2",
          tabButtonClassName: `${b} min-h-9 px-4 py-2 font-medium @lg:min-h-9.5 @lg:py-2.25`,
          textSizeClassName: "text-[0.9375rem]/5 @lg:text-[0.875rem]/5",
        },
        compactFilter: {
          ...w,
          listClassName: "flex min-w-0 items-center gap-1",
          tabButtonClassName: `${b} min-h-8 px-3 py-1.5 font-medium`,
          textSizeClassName: "text-[0.875rem]/5",
        },
        editor: {
          ...x,
          listClassName: "-ms-3 flex min-w-0 items-center gap-1 md:ms-0 md:gap-0",
          selectedClassName: "bg-text/5 text-default",
          tabButtonClassName:
            "flex min-h-9 min-w-0 gap-1.5 rounded-full px-3 leading-5 font-normal ring-inset md:min-h-9.5 md:px-4",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        browse: j,
        directory: {
          ...x,
          listClassName: "flex min-w-0 max-w-full items-center gap-0 p-px",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          tabButtonClassName:
            "flex h-9 min-w-0 rounded-full border border-transparent px-4 py-0 text-sm leading-5 font-medium ring-inset",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        segmentedPill: _,
        segmentedPillMuted: {
          ..._,
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "font-normal hover:bg-secondary-ghost-hover hover:text-default dark:text-text/50",
        },
        compactSegmentedPill: {
          ..._,
          listClassName: "flex min-w-0 items-center gap-1 px-0.5",
          tabButtonClassName: "flex h-8 min-w-0 rounded-full px-3 leading-5 ring-inset",
          textSizeClassName: "text-base",
          unselectedClassName: "font-medium hover:bg-secondary-ghost-hover hover:text-default",
          unselectedTextClassName: "text-tertiary",
        },
        profile: {
          ...x,
          itemClassName: "flex-1",
          listClassName: "flex min-w-0 items-center",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          tabButtonClassName:
            "flex h-9 w-full min-w-0 justify-center rounded-full border border-transparent px-3 py-0 font-medium",
          unselectedClassName: "hover:text-default",
        },
        icon: { ...x, listClassName: "flex max-w-full min-w-0 flex-wrap items-start justify-center gap-x-8 gap-y-2" },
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
    function M(e) {
      let t,
        i,
        o,
        l = (0, r.c)(45),
        {
          tabs: h,
          selectedKey: y,
          onSelect: x,
          onTabClick: b,
          onTabHover: w,
          onTabLeave: _,
          className: j,
          fill: M,
          scrollable: R,
          tabListRef: N,
          variant: k,
          ariaLabel: I,
          ariaLabelledBy: T,
          activationMode: P,
          animateSelection: E,
          dividerBefore: U,
        } = e,
        L = void 0 !== M && M,
        F = void 0 !== R && R,
        O = void 0 === k ? "segmented" : k,
        q = void 0 === P ? "automatic" : P,
        z = void 0 !== E && E,
        $ = (0, d.useId)(),
        D = C[O]
      l[0] !== O ? ((t = (0, p.E)(O, "inset", "choice")), (l[0] = O), (l[1] = t)) : (t = l[1])
      let G = t,
        B = (0, v.Zj)(!G && "icon" !== O && "text-secondary" === D.unselectedTextClassName && "2200939124")
      l[2] !== z || l[3] !== O
        ? ((i = z && (0, p.E)(O, "segmentedPill", "segmentedPillMuted")), (l[2] = z), (l[3] = O), (l[4] = i))
        : (i = l[4])
      let H = i,
        V = H ? "text-default font-medium" : D.selectedClassName
      if (
        l[5] !== q ||
        l[6] !== H ||
        l[7] !== I ||
        l[8] !== T ||
        l[9] !== j ||
        l[10] !== U ||
        l[11] !== L ||
        l[12] !== x ||
        l[13] !== b ||
        l[14] !== w ||
        l[15] !== _ ||
        l[16] !== D.closeButtonClassName ||
        l[17] !== D.itemClassName ||
        l[18] !== D.listClassName ||
        l[19] !== D.segmentedEdges ||
        l[20] !== D.selectionIndicator ||
        l[21] !== D.tabButtonClassName ||
        l[22] !== D.textSizeClassName ||
        l[23] !== D.unselectedClassName ||
        l[24] !== D.unselectedTextClassName ||
        l[25] !== F ||
        l[26] !== V ||
        l[27] !== y ||
        l[28] !== $ ||
        l[29] !== N ||
        l[30] !== h ||
        l[31] !== B ||
        l[32] !== G ||
        l[33] !== O
      ) {
        let e,
          t,
          i = (0, a.A)(B ? "text-tertiary" : D.unselectedTextClassName, D.unselectedClassName),
          r = G ? m.$ : "button"
        ;(l[35] !== j || l[36] !== L || l[37] !== D.listClassName || l[38] !== F
          ? ((e = (0, a.A)(D.listClassName, { "w-full": L, "hide-scrollbar overflow-x-auto overflow-y-hidden": F }, j)),
            (l[35] = j),
            (l[36] = L),
            (l[37] = D.listClassName),
            (l[38] = F),
            (l[39] = e))
          : (e = l[39]),
          l[40] !== q || l[41] !== x || l[42] !== F || l[43] !== h
            ? ((t = (e) => {
                let t
                if ((0, g.r)(e) || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return
                let i = Array.from(e.currentTarget.querySelectorAll('[role="tab"]')),
                  s = i.findIndex((t) => t === e.target)
                if (s < 0 || 0 === i.length) return
                ;(e.preventDefault(), e.stopPropagation())
                let r = "rtl" === getComputedStyle(e.currentTarget).direction
                ;((t =
                  "Home" === e.key
                    ? 0
                    : "End" === e.key
                      ? i.length - 1
                      : (s + (e.key === (r ? "ArrowLeft" : "ArrowRight") ? 1 : -1) + i.length) % i.length),
                  i[t]?.focus(),
                  F && i[t]?.scrollIntoView({ block: "nearest", inline: "nearest" }))
                let n = h[t]
                null != n && "automatic" === q && x(n.key, e.timeStamp)
              }),
              (l[40] = q),
              (l[41] = x),
              (l[42] = F),
              (l[43] = h),
              (l[44] = t))
            : (t = l[44]),
          (o = (0, s.jsx)("div", {
            ref: N,
            role: "tablist",
            tabIndex: -1,
            "aria-label": I,
            "aria-labelledby": T,
            className: e,
            onWheel: F ? A : void 0,
            onKeyDown: t,
            children: h.map((e, t) => {
              let o,
                l,
                d = e.key === y,
                g = d ? V : i,
                v = 0 === t,
                p = t === h.length - 1,
                m = {
                  id: null == e.panelId ? void 0 : `${e.panelId}-tab`,
                  type: "button",
                  role: "tab",
                  "aria-controls": e.panelId,
                  "aria-label": e.ariaLabel,
                  "aria-selected": d,
                  tabIndex: d || (null == y && v) ? 0 : -1,
                  onPointerEnter: null == w ? void 0 : () => w(e.key),
                  onPointerLeave: _,
                  onClick: (t) => {
                    ;((d && "manual" !== q) || x(e.key, t.timeStamp), b?.(e.key))
                  },
                }
              return (
                "inset" === O
                  ? ((o = d ? "segmentedInsetSelected" : "ghost"), (l = "compact"))
                  : "choice" === O && ((o = d ? "choiceSelected" : "outlineGhost"), (l = "dialogAction")),
                (0, s.jsxs)(
                  "div",
                  {
                    className: (0, a.A)("relative flex min-w-0 items-center", D.itemClassName, {
                      "flex-1": L,
                      "group/tab": null != e.onClose,
                    }),
                    children: [
                      v || e.key !== U
                        ? null
                        : (0, s.jsx)("span", { "aria-hidden": !0, className: "mx-2 h-4 w-px shrink-0 bg-border" }),
                      "icon" === O
                        ? (0, s.jsx)(f, { ...m, icon: e.icon, size: "large", children: e.name })
                        : (0, s.jsxs)(r, {
                            ...m,
                            className: (0, a.A)(
                              { "min-w-0 flex-1 justify-center": L, "relative isolate": H },
                              !G && [
                                "cursor-interaction items-center select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
                                D.textSizeClassName ?? "text-sm",
                                D.tabButtonClassName,
                                "browse" === O && (e.iconOnly && !L ? "w-9 justify-center" : "px-4"),
                                F && "ring-inset",
                                D.segmentedEdges && v && "rounded-l-md",
                                D.segmentedEdges && p && "rounded-r-md",
                                "browse" === O && e.highlighted
                                  ? ["bg-yellow/15 text-yellow light:text-default", d && "ring-1 ring-border-strong"]
                                  : g,
                              ],
                            ),
                            color: o,
                            radius: "choice" === O ? "full" : void 0,
                            size: l,
                            children: [
                              H && d ? (0, s.jsx)(S, { layoutId: $ }) : null,
                              null != e.icon
                                ? (0, s.jsx)("span", {
                                    "aria-hidden": "true",
                                    className: "icon-xs flex shrink-0 items-center justify-center",
                                    children: e.icon,
                                  })
                                : null,
                              e.iconOnly || L
                                ? (0, s.jsx)("span", {
                                    className: e.iconOnly ? "sr-only" : "truncate",
                                    children: e.name,
                                  })
                                : e.name,
                            ],
                          }),
                      "underline" === D.selectionIndicator && d
                        ? (0, s.jsx)("div", { className: "absolute inset-x-0 bottom-[-1px] h-px bg-neutral-solid" })
                        : null,
                      null != e.onClose
                        ? (0, s.jsx)("button", {
                            type: "button",
                            "aria-label": e.closeLabel,
                            className: (0, a.A)(
                              "cursor-interaction text-tertiary hover:text-default",
                              D.closeButtonClassName,
                            ),
                            onClick: e.onClose,
                            children: (0, s.jsx)(c.bF, {
                              "aria-hidden": !1,
                              asset16: n.Q,
                              legacyIcon: u.A,
                              legacyClassName: "icon-2xs",
                            }),
                          })
                        : null,
                      D.segmentedEdges && !p
                        ? (0, s.jsx)("div", { className: "h-full w-px self-stretch bg-border" })
                        : null,
                    ],
                  },
                  e.key,
                )
              )
            }),
          })),
          (l[5] = q),
          (l[6] = H),
          (l[7] = I),
          (l[8] = T),
          (l[9] = j),
          (l[10] = U),
          (l[11] = L),
          (l[12] = x),
          (l[13] = b),
          (l[14] = w),
          (l[15] = _),
          (l[16] = D.closeButtonClassName),
          (l[17] = D.itemClassName),
          (l[18] = D.listClassName),
          (l[19] = D.segmentedEdges),
          (l[20] = D.selectionIndicator),
          (l[21] = D.tabButtonClassName),
          (l[22] = D.textSizeClassName),
          (l[23] = D.unselectedClassName),
          (l[24] = D.unselectedTextClassName),
          (l[25] = F),
          (l[26] = V),
          (l[27] = y),
          (l[28] = $),
          (l[29] = N),
          (l[30] = h),
          (l[31] = B),
          (l[32] = G),
          (l[33] = O),
          (l[34] = o))
      } else o = l[34]
      return o
    }
    function A(e) {
      let t = e.deltaX || e.deltaY
      0 !== t && (e.currentTarget.scrollLeft = e.currentTarget.scrollLeft + t)
    }
    function S(e) {
      let t,
        i,
        n = (0, r.c)(5),
        { layoutId: a } = e,
        d = 0.25 * !(0, o.I)()
      return (
        n[0] !== d ? ((t = { type: "spring", duration: d, bounce: 0 }), (n[0] = d), (n[1] = t)) : (t = n[1]),
        n[2] !== a || n[3] !== t
          ? ((i = (0, s.jsx)(l.P.span, {
              "aria-hidden": !0,
              layoutId: a,
              initial: !1,
              className: "absolute inset-0 -z-10 rounded-full bg-secondary-ghost-hover",
              transition: t,
            })),
            (n[2] = a),
            (n[3] = t),
            (n[4] = i))
          : (i = n[4]),
        i
      )
    }
  },
  uSFS(e, t, i) {
    var s = i("fo2r"),
      r = i("H5Qk"),
      n = i("SPnB"),
      a = i("OAko"),
      o = i("smwl"),
      l = i("WXto"),
      d = i("NLdj"),
      c = i("OWtl"),
      u = i("OMIV"),
      g = i("O666"),
      v = i("UR81")
    let p = (0, r.YK)({
        manageHelp: {
          id: "settings.usage.credit.balance.autoReloadLabel.help",
          defaultMessage: "Automatically buy more credits when your balance drops below the minimum you set",
        },
        manage: { id: "settings.usage.credit.balance.autoReloadLabel", defaultMessage: "Automatic reload" },
        disable: { id: "settings.usage.credit.balance.automaticReload", defaultMessage: "Automatic reload" },
      }),
      m = { section: "usage", id: "usage-automatic-reload" },
      h = { ...m, title: p.manage, description: p.manageHelp },
      f = { ...m, title: p.disable },
      y = "702739930",
      x = (0, s.vU)(c.u, (e) => (0, o.Vc)(e)),
      b = (0, s.vU)(c.u, (e) => (0, o.bB)({ ...e, authMethod: "chatgpt" })),
      w = (0, s.un)(c.u, ({ get: e }) => {
        let { authMethod: t, authLoading: i, userId: s, authenticatedAccountId: r } = e(n.PO)
        if ("chatgpt" !== t || i || null == s || null == r) return null
        let o = (0, a.F7)(e(a.LI).data)
        if (o?.id !== r) return null
        let d = o.plan_type
        if ((0, v.Hw)(d)) return null
        let c = "personal" === o.structure,
          g = e(u.RS),
          { hasPlanCreditAccess: p } = (0, l.MQ)({ authMethod: t, plan: d, statsigClient: g ? null : e(u.M9) }),
          m = (0, l.E2)({ identityReady: !0, isStatsigLoading: g, isCurrentPersonalAccount: c, hasPlanCreditAccess: p })
            ? e(l.fQ, { accountId: r, userId: s }, { enabled: !1 }).data
            : null
        return {
          accountId: r,
          userId: s,
          canManageCreditSettings: p || m?.metadata?.enrollment_step === "enrolled",
          isCurrentPersonalAccount: c,
        }
      }),
      _ = (0, s.un)(c.u, ({ get: e }) => {
        let t = e(w)
        if (null == t) return null
        let { accountId: i, userId: s, canManageCreditSettings: r, isCurrentPersonalAccount: n } = t
        if (!r) {
          if (!n) return null
          let { data: t } = e(b, { accountId: i, userId: s, includePaymentMethod: !1 }, { enabled: !1 })
          return t?.isEnabled ? f : null
        }
        let { data: a } = e(x, i, { enabled: !1 }),
          o = (a?.payment_methods.length ?? 0) > 0,
          l =
            j({ canManageCreditSettings: r, hasPaymentMethodsInventory: null != a, hasSavedPaymentMethod: o }) &&
            e(g.H$, { layer: y, parameter: "enabled", disableExposureLog: !0 }),
          d = { canManageCreditSettings: r, canAddFirstPaymentMethod: l, hasSavedPaymentMethod: o },
          c = C(d) ? e(b, { accountId: i, userId: s, includePaymentMethod: !0 }, { enabled: !1 }).data : void 0
        return null != c && M(d, c) ? h : null
      })
    function j({ canManageCreditSettings: e, hasPaymentMethodsInventory: t, hasSavedPaymentMethod: i }) {
      return !1
    }
    function C({ canManageCreditSettings: e, canAddFirstPaymentMethod: t, hasSavedPaymentMethod: i }) {
      return e && !0
    }
    function M({ canManageCreditSettings: e, canAddFirstPaymentMethod: t, hasSavedPaymentMethod: i }, s) {
      return e && (i || t || (s?.isEnabled === !0 && (0, d.Zu)(s.autoReloadCreditDiscountPolicy)))
    }
    i.d(t, {}, { Cn: w, Ql: h, _K: M, bF: C, lb: _, pZ: f, pl: y, wO: j })
  },
  WXto(e, t, i) {
    var s = i("niyd"),
      r = i("fo2r"),
      n = i("AApV"),
      a = i("h6fL"),
      o = i("YitN"),
      l = i("Kwur"),
      d = i("OAko"),
      c = i("laUo"),
      u = i("smwl"),
      g = i("jdiu"),
      v = i("eFxf"),
      p = i("OWtl"),
      m = i("hZax"),
      h = i("UR81"),
      f = i("LjYy")
    let y = "3909937021",
      x = "1014047933",
      b = (0, r.vU)(p.u, (e) => ({
        queryKey: ["usage-limits-page-configs", e],
        queryFn: ({ signal: e }) => l.Request.safeGet("/pageConfigs/usage_limits", { signal: e }),
        staleTime: 3e4,
      })),
      w = (0, r.vU)(p.u, ({ accountId: e, userId: t }) => ({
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
      let s = "chatgpt" === e && M(t) && null != i && (0, v.fV)(i, t)
      return { hasPlanCreditAccess: "chatgpt" === e && ((0, c.IH)(t) || s), isFreeOrGoCreditPurchaseEnabled: s }
    }
    function j({ identityReady: e, isStatsigLoading: t, isCurrentPersonalAccount: i, hasPlanCreditAccess: s }) {
      return !1
    }
    function C({
      authMethod: e,
      hasCreditBalance: t = !1,
      hasEnabledAutoReload: i = !1,
      isPersonalAccount: s = !1,
      plan: r,
      isFreeOrGoCreditPurchaseEnabled: n = !1,
      hasStudentCreditAccess: a = !1,
      isEnterpriseUsageSettingsEnabled: o = !1,
      isConsumerUsageAnalyticsEnabled: l = !1,
      isBusinessUsageDashboardEnabled: d = !1,
      canPurchaseBusinessCredits: u = !1,
      isBusinessWorkspaceOwner: g = !1,
    }) {
      let v = "chatgpt" === e,
        p = v && M(r) && n,
        m = v && ((0, c.IH)(r) || p || (s && a)),
        f = M(r),
        y = (0, h.uz)(r),
        x = m || (v && (0, h.Hw)(r) && (u || g)) || (v && ((f && t) || (s && i)))
      return {
        canManageCreditSettings: m,
        canViewCreditSettings: x,
        isUsageSettingsVisible:
          x || (v && f) || (v && (f || (0, h.Hw)(r)) && l) || (v && (0, h.Hw)(r) && d) || (v && y && o),
      }
    }
    function M(e) {
      return e === f.x.FREE || e === f.x.GO
    }
    i.d(
      t,
      {},
      {
        AH: function (e, t) {
          let i,
            l,
            c,
            v,
            p,
            f,
            A,
            S,
            R = (0, s.c)(27),
            { accountId: N, userId: k, authMethod: I, isLoading: T } = (0, a.As)(),
            P = (0, r.Ul)(null),
            E = "chatgpt" === I,
            U = (0, m.AS)(),
            L = (0, m.Zj)(y),
            F = (0, m.DR)(y),
            O = (0, m.XR)(),
            { data: q, isLoading: z, hasEverErrored: $ } = (0, d.YL)(),
            { data: D, isLoading: G } = (0, o.Us)(),
            B =
              E &&
              q?.id === N &&
              q?.structure === "workspace" &&
              "account-owner" === q.account_user_role &&
              (0, h.Hw)(q.plan_type),
            H = E && !O && (0, g.b0)({ accountId: N, currentAccount: q, statsigClient: U }),
            V = q?.plan_type ?? (!z || $ ? D?.plan : void 0)
          R[0] !== E || R[1] !== V ? ((i = E && (0, h.Hw)(V)), (R[0] = E), (R[1] = V), (R[2] = i)) : (i = R[2])
          let X = i,
            W = (0, m.Zj)(!!X && x),
            K = (0, m.DR)(X ? x : y)
          R[3] !== V ? ((l = M(V)), (R[3] = V), (R[4] = l)) : (l = R[4])
          let Z = l
          R[5] !== V ? ((c = (0, h.uz)(V)), (R[5] = V), (R[6] = c)) : (c = R[6])
          let Q = c,
            { hasPlanCreditAccess: Y, isFreeOrGoCreditPurchaseEnabled: J } = _({
              authMethod: I,
              plan: V,
              statsigClient: O ? null : U,
            }),
            ee = q?.structure === "personal" && q.id === N
          !1 !== R[7] ? ((v = { enabled: !1 }), (R[7] = !1), (R[8] = v)) : (v = R[8])
          let { data: et, isLoading: ei } = (0, r._U)(b, N ?? null, v),
            es = j({
              identityReady: E && !T && null != k,
              isStatsigLoading: O,
              isCurrentPersonalAccount: ee,
              hasPlanCreditAccess: Y,
            }),
            er = es && "usage" === t,
            en = N ?? null,
            ea = k ?? null
          R[9] !== en || R[10] !== ea
            ? ((p = { accountId: en, userId: ea }), (R[9] = en), (R[10] = ea), (R[11] = p))
            : (p = R[11])
          let { data: eo, isPending: el } = (0, r._U)(w, p, { enabled: er }),
            ed = es && eo?.metadata?.enrollment_step === "enrolled",
            ec = Y || ed,
            eu = E && ee && !ec
          R[12] !== eu ? ((f = { enabled: eu }), (R[12] = eu), (R[13] = f)) : (f = R[13])
          let { data: eg, isLoading: ev } = (0, u.q7)(f),
            [ep, em] = (0, n.useState)(null),
            eh = eu && eg?.isEnabled === !0,
            ef = "usage" === t && eu && (eh || ep === N) ? N : null
          ep !== ef && em(ef)
          let ey = eh || null != ef,
            ex = E && Q && L,
            eb = E && !O && !("isNoop" in U),
            ew = X && !O && W,
            e_ = E && z && !$,
            ej = E && Z && O,
            eC = E && Q && (O || F)
          R[14] !== E || R[15] !== Z || R[16] !== O || R[17] !== V
            ? ((A = E && (Z || (0, h.Hw)(V)) && O), (R[14] = E), (R[15] = Z), (R[16] = O), (R[17] = V), (R[18] = A))
            : (A = R[18])
          let eM = A,
            eA = X && (O || K),
            eS = C({
              authMethod: I,
              hasCreditBalance: void 0 !== e && e,
              hasEnabledAutoReload: ey,
              isPersonalAccount: ee,
              plan: V,
              isFreeOrGoCreditPurchaseEnabled: J,
              hasStudentCreditAccess: ed,
              isEnterpriseUsageSettingsEnabled: ex,
              isConsumerUsageAnalyticsEnabled: eb,
              isBusinessUsageDashboardEnabled: ew,
              canPurchaseBusinessCredits: H,
              isBusinessWorkspaceOwner: B,
            }),
            eR = !0 === P || eS.isUsageSettingsVisible || !1,
            eN = ey ? eg : void 0,
            ek = T || (E && G) || e_ || ej || eC || eM || eA || (er && el) || (eu && ev && !eR)
          return (
            R[19] !== H || R[20] !== B || R[21] !== eR || R[22] !== V || R[23] !== eN || R[24] !== ek || R[25] !== eS
              ? ((S = {
                  autoReloadSettings: eN,
                  ...eS,
                  canPurchaseBusinessCredits: H,
                  isBusinessWorkspaceOwner: B,
                  isUsageSettingsVisible: eR,
                  isUsageSettingsAccessLoading: ek,
                  plan: V,
                }),
                (R[19] = H),
                (R[20] = B),
                (R[21] = eR),
                (R[22] = V),
                (R[23] = eN),
                (R[24] = ek),
                (R[25] = eS),
                (R[26] = S))
              : (S = R[26]),
            S
          )
        },
        E2: j,
        M7: M,
        MQ: _,
        fQ: w,
        jJ: C,
        t$: b,
      },
    )
  },
  NLdj(e, t, i) {
    var s = i("VSiS"),
      r = i("z1BV")
    function n({ serverState: e, discountExperience: t, maximumQuantity: i = r.X6 }) {
      if ("legacy" === t.kind) return (0, r.OD)(e)
      let s = (0, r.sA)(e.rechargeThreshold ?? "") || String(125),
        a = (0, r.sA)(e.rechargeTarget ?? "")
      if (a.length > 0) return a
      if ("active" === t.kind) return (0, r.OD)(e)
      let o = Number.parseInt(s, 10),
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
      { Ij: () => n, KM: () => a, ZT: () => s.ZT, Zu: () => s.Zu, _3: () => s._3 },
      {
        vI: function ({ autoTopUpSettings: e, hasPaymentMethod: t, isManageAutoReload: i }) {
          return !t && (!i || null != e) && !(e?.isEnabled === !0 && (0, s.Zu)(e.autoReloadCreditDiscountPolicy))
        },
      },
    )
  },
  Sptq(e, t, i) {
    var s = i("fo2r"),
      r = i("OFP1"),
      n = i("S7UE"),
      a = i("KH2l"),
      o = i("aeqi"),
      l = i("GaA7"),
      d = i("OWtl")
    let c = (0, s.i1)(d.u, (e, { get: t }) => {
        let i = t(r.xm),
          s = t(a.Ot) ? t(n.u) : null,
          d = l.appServices?.lsp != null && t(o.P7)
        return {
          navigation: { visible: !0 === d, pending: "panel" === e && null == d },
          cloud: { visible: "allowed" === i.status, pending: "loading" === i.status, error: "error" === i.status },
          app: { visible: s?.status === "allowed", pending: s?.status === "loading", error: s?.status === "error" },
        }
      }),
      u = (0, s.un)(d.u, ({ get: e }) => e(c, "panel")),
      g = (0, s.un)(d.u, ({ get: e }) => e(c, "search"))
    i.d(t, {}, { T: u, z: g })
  },
  AA2f(e, t, i) {
    i.d(t, { v: () => b })
    var s = i("alUj"),
      r = i("niyd"),
      n = i("fo2r"),
      a = i("OWtl"),
      o = i("RxZZ"),
      l = i("TDVu"),
      d = i("VsZQ"),
      c = i("Uokk"),
      u = i("ygO2"),
      g = i("UxN3"),
      v = i("zLIa"),
      p = i("SGsN"),
      m = i("QVSm"),
      h = i("BSnr"),
      f = i("C0kh")
    function y(e) {
      let t,
        i,
        o,
        l,
        c,
        u,
        g,
        v,
        m = (0, r.c)(18)
      m[0] !== e
        ? (({ onSaved: t, savedValue: l, save: i, saveScope: o, ...c } = e),
          (m[0] = e),
          (m[1] = t),
          (m[2] = i),
          (m[3] = o),
          (m[4] = l),
          (m[5] = c))
        : ((t = m[1]), (i = m[2]), (o = m[3]), (l = m[4]), (c = m[5]))
      let h = (0, n.gh)(a.u),
        y = (0, d.A)()
      return (
        m[6] !== y || m[7] !== h
          ? ((u = () => {
              h.get(p.Id).danger(
                y.formatMessage({
                  id: "settings.git.instructions.autoSave.error",
                  defaultMessage: "Failed to save instructions",
                }),
                { errorAnalytics: { toastId: "settings.git.instructions.autoSave.error" } },
              )
            }),
            (m[6] = y),
            (m[7] = h),
            (m[8] = u))
          : (u = m[8]),
        m[9] !== c ? ((g = (e) => (0, s.jsx)(x, { ...c, ...e })), (m[9] = c), (m[10] = g)) : (g = m[10]),
        m[11] !== t || m[12] !== i || m[13] !== o || m[14] !== l || m[15] !== u || m[16] !== g
          ? ((v = (0, s.jsx)(f.F, {
              autosave: !0,
              savedValue: l,
              save: i,
              saveScope: o,
              onSaved: t,
              onError: u,
              children: g,
            })),
            (m[11] = t),
            (m[12] = i),
            (m[13] = o),
            (m[14] = l),
            (m[15] = u),
            (m[16] = g),
            (m[17] = v))
          : (v = m[17]),
        v
      )
    }
    function x(e) {
      let t,
        i,
        n,
        a,
        o = (0, r.c)(22),
        {
          actionState: d,
          ariaLabel: p,
          currentValue: f,
          onChange: y,
          onSave: x,
          placeholder: b,
          rows: w,
          subtitle: _,
          title: j,
          titleSize: C,
        } = e,
        M = void 0 === w ? 6 : w,
        A = null
      if ("dirty" === d || "saving" === d) {
        let e,
          t,
          i = "saving" === d,
          r = "saving" === d
        ;(o[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(c.A, { id: "settings.git.instructions.autoSave.save", defaultMessage: "Save" })),
            (o[0] = e))
          : (e = o[0]),
          o[1] !== x || o[2] !== i || o[3] !== r
            ? ((t = (0, s.jsx)(u.$, {
                color: "secondary",
                disabled: i,
                loading: r,
                onClick: x,
                size: "toolbar",
                children: e,
              })),
              (o[1] = x),
              (o[2] = i),
              (o[3] = r),
              (o[4] = t))
            : (t = o[4]),
          (A = t))
      } else if ("saved" === d) {
        let e
        ;(o[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsxs)("span", {
              className: "flex items-center gap-2 text-xs text-secondary",
              "aria-live": "polite",
              children: [
                (0, s.jsx)(g.bF, { "aria-hidden": !1, legacyIcon: m.A, asset16: l.G, legacyClassName: "icon-2xs" }),
                (0, s.jsx)(c.A, { id: "settings.git.instructions.autoSave.saved", defaultMessage: "Saved" }),
              ],
            })),
            (o[5] = e))
          : (e = o[5]),
          (A = e))
      }
      return (
        o[6] !== A || o[7] !== _ || o[8] !== j || o[9] !== C
          ? ((t = (0, s.jsx)(h.X.Header, { showDivider: !1, size: C, title: j, subtitle: _, actions: A })),
            (o[6] = A),
            (o[7] = _),
            (o[8] = j),
            (o[9] = C),
            (o[10] = t))
          : (t = o[10]),
        o[11] !== y
          ? ((i = (e) => {
              y(e.target.value)
            }),
            (o[11] = y),
            (o[12] = i))
          : (i = o[12]),
        o[13] !== p || o[14] !== f || o[15] !== b || o[16] !== M || o[17] !== i
          ? ((n = (0, s.jsx)(h.X.Content, {
              children: (0, s.jsx)(v.TM, { value: f, onChange: i, placeholder: b, "aria-label": p, rows: M }),
            })),
            (o[13] = p),
            (o[14] = f),
            (o[15] = b),
            (o[16] = M),
            (o[17] = i),
            (o[18] = n))
          : (n = o[18]),
        o[19] !== t || o[20] !== n
          ? ((a = (0, s.jsxs)(h.X, { children: [t, n] })), (o[19] = t), (o[20] = n), (o[21] = a))
          : (a = o[21]),
        a
      )
    }
    function b(e) {
      let t,
        i,
        l,
        d,
        c = (0, r.c)(11)
      c[0] !== e ? (({ setting: i, ...t } = e), (c[0] = e), (c[1] = t), (c[2] = i)) : ((t = c[1]), (i = c[2]))
      let u = (0, n.gh)(a.u),
        g = (0, o.iK)(i)
      return (
        c[3] !== u || c[4] !== i ? ((l = (e) => (0, o.gc)(u, i, e)), (c[3] = u), (c[4] = i), (c[5] = l)) : (l = c[5]),
        c[6] !== t || c[7] !== g || c[8] !== i.key || c[9] !== l
          ? ((d = (0, s.jsx)(y, { ...t, savedValue: g, save: l, saveScope: i.key })),
            (c[6] = t),
            (c[7] = g),
            (c[8] = i.key),
            (c[9] = l),
            (c[10] = d))
          : (d = c[10]),
        d
      )
    }
  },
  uMwG(e, t, i) {
    var s = i("niyd"),
      r = i("V6y6"),
      n = i("wBBm"),
      a = i("fo2r"),
      o = i("jwbD"),
      l = i("SPnB"),
      d = i("CWeU"),
      c = i("OFP1"),
      u = i("h6fL"),
      g = i("GaA7"),
      v = i("OWtl"),
      p = i("OMIV"),
      m = i("rvFo"),
      h = i("kK7d")
    let f = (0, a.un)(v.u, ({ get: e }) => {
      let { authMethod: t, authLoading: i } = e(d.PO),
        s = (0, o.TE)(t),
        r = e(p.JW, "2826489636"),
        n = (i || s) && e(p.JW, "1168186395") && e(p.JW, "3816307151"),
        a = n ? e(c.L5) : null,
        l = n && (void 0 === a ? void 0 : (a?.cloudAccess ?? !0))
      return { cloudInstructionsEnabled: l, unifiedInstructions: r || l }
    })
    function y(e) {
      return ["cloud-user-preferences", e]
    }
    function x(e) {
      return (0, a.Ul)(l.o8)
    }
    let b = (0, a.vU)(v.u, (e) => ({
        queryKey: y(e),
        queryFn: ({ signal: e }) => h.CodexRequest.safeGet("/wham/settings/user", { signal: e }),
        enabled: null != e,
        retry: !1,
        staleTime: m.D.FIVE_MINUTES,
      })),
      w = (0, a.vU)(v.u, ({ accountId: e, userId: t }) => ({
        queryKey: ["cloud-preferences-config", e, t],
        queryFn: () => h.CodexRequest.safeGet("/wham/settings/configs/user-preferences"),
        enabled: null != e && null != t,
        retry: !1,
        staleTime: m.D.FIVE_MINUTES,
      }))
    i.d(
      t,
      {},
      {
        $g: w,
        Gn: f,
        If: x,
        Zl: function () {
          let e,
            t = (0, s.c)(3),
            { accountId: i, userId: r } = (0, u.As)()
          return (
            t[0] !== i || t[1] !== r
              ? ((e = { accountId: i, userId: r }), (t[0] = i), (t[1] = r), (t[2] = e))
              : (e = t[2]),
            (0, a._U)(w, e)
          )
        },
        ky: b,
        sN: function () {
          let e,
            t,
            i,
            a,
            o,
            l = (0, s.c)(13),
            { accountId: d, userId: c } = (0, u.As)(),
            v = x(c),
            p = (0, r.jE)()
          return (
            l[0] !== d || l[1] !== v
              ? ((e = ["update-cloud-user-preferences", d, v]),
                (t = (e) => {
                  if (null == d || null == v) throw Error("Sign in to update preferences")
                  return h.CodexRequest.safePatch("/wham/settings/user", {
                    expectedIdentity: { accountId: d, userId: v },
                    requestBody: e,
                  })
                }),
                (l[0] = d),
                (l[1] = v),
                (l[2] = e),
                (l[3] = t))
              : ((e = l[2]), (t = l[3])),
            l[4] !== v ? ((i = () => ({ queryKey: y(v) })), (l[4] = v), (l[5] = i)) : (i = l[5]),
            l[6] !== p
              ? ((a = async (e, t, i) => {
                  null != i &&
                    ((void 0 !== t.custom_instructions ||
                      void 0 !== t.communication_guide ||
                      void 0 !== t.communication_guide_enabled) &&
                      (await (g.appServices?.queryCache ?? g.appServices?.clientCoordination)?.invalidateQueryCache({
                        queryKey: [...i.queryKey],
                      })),
                    p.setQueryData(i.queryKey, e))
                }),
                (l[6] = p),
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
            (0, n.n)(o)
          )
        },
        wJ: function () {
          let { userId: e } = (0, u.As)(),
            t = x(e)
          return (0, a._U)(b, t)
        },
      },
    )
  },
  VbfX(e, t, i) {
    var s = i("fo2r"),
      r = i("H5Qk"),
      n = i("SPnB"),
      a = i("KH2l"),
      o = i("hXam"),
      l = i("WrZv"),
      d = i("Htvp"),
      c = i("uSFS"),
      u = i("OWtl"),
      g = i("Sptq"),
      v = i("DDOY"),
      p = i("jBHQ"),
      m = i("O666"),
      h = i("uMwG")
    let f = "579168209",
      y = ["pr_open", "every_push", "smart_detect"],
      x = ["critical", "high", "medium", "low"],
      b = { section: "code-review", searchParams: { tab: "cloud" } },
      w = { section: "code-review", searchParams: { tab: "app" } },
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
      j = (0, r.YK)({
        chatgpt: { id: "settings.codeReview.copyLinkTarget.chatgpt", defaultMessage: "ChatGPT link" },
        provider: { id: "settings.codeReview.copyLinkTarget.provider", defaultMessage: "Provider link" },
      })
    function C() {
      return { "code-review-tab": _.codeReviewTab, github: _.browserSettings }
    }
    let M = {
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
          options: x.map((e) => ({ ..._.severityOption, values: { value: e } })),
        },
        manualSeverity: {
          ...b,
          id: "manual-security-severity",
          title: _.manualSeverity,
          description: _.manualSeverityDescription,
          options: x.map((e) => ({ ..._.severityOption, values: { value: e } })),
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
          descriptionSearchValues: { link: v.hr },
        },
        linkTarget: { ...w, id: "code-review-link-target", title: _.linkTarget },
        collapseTestFiles: {
          ...w,
          id: "code-review-collapse-test-files",
          title: d.p,
          description: (0, r.zR)({
            id: "settings.codeReview.collapseTestFiles.description",
            defaultMessage: "Turn off to see test diffs expanded when you open a review",
          }),
        },
        copyLinkTarget: {
          ...w,
          id: "code-review-copy-link-target",
          title: _.copyLinkTarget,
          options: Object.values(j),
        },
        provider: { ...w, id: "code-review-provider", title: _.provider },
        instructions: { ...w, id: "personal-code-review-instructions", title: o._.title },
      },
      A = (0, s.un)(u.u, ({ get: e }) => {
        let t = e(g.z),
          i = []
        if ((t.navigation.visible && i.push(l.dP, l.f_, ...l.Qh.map(({ entry: e }) => e)), t.app.visible)) {
          let t = e(m.H$, { layer: "2115119119", parameter: "enabled", disableExposureLog: !0 })
          ;(i.push({ ...M.linkTarget, options: Object.values(C()) }),
            e(p.P, a.m6) && i.push(M.copyLinkTarget),
            i.push(M.collapseTestFiles, { ...M.provider, options: S(t).map((e) => _[e]) }, M.instructions))
        }
        if (!t.cloud.visible) return i
        let { userId: s, authenticatedAccountId: r, authLoading: o } = e(n.PO),
          d = e(n.o8)
        if (o || null == d) return i
        let u = e(h.ky, d, { enabled: !1 }).data
        if (null == u) return i
        i.push(M.automatic, M.trigger, M.exhaustive)
        let v = e(c.Cn)?.canManageCreditSettings === !0
        if ((v && i.push(M.credits), null == u.security_review)) return i
        let y = u.security_review.trigger_policy ?? "code_review"
        i.push(
          M.automaticSecurity,
          { ...M.securityTrigger, options: R(e(p.P, f), y).map((e) => ({ ..._.triggerOption, values: { value: e } })) },
          M.automaticSeverity,
          M.manualSeverity,
        )
        let x = e(h.$g, { accountId: r, userId: s }, { enabled: !1 }).data
        return (
          N(v, x?.security_review_credits_available, u.allow_credits_for_security_reviews) && i.push(M.securityCredits),
          i
        )
      })
    function S(e) {
      return e ? ["github", "gitlab"] : ["github"]
    }
    function R(e, t) {
      return e || "smart_detect" === t
        ? ["pr_open", "every_push", "smart_detect", "code_review"]
        : ["pr_open", "every_push", "code_review"]
    }
    function N(e, t, i) {
      return e && null != i && (!0 === t || !0 === i)
    }
    i.d(t, {}, { Cx: f, Eh: R, Jd: y, Mv: M, OL: j, a6: C, cH: A, e8: N, fG: S, fz: x, gt: _ })
  },
  u5Xi(e, t, i) {
    var s = i("alUj"),
      r = i("niyd"),
      n = i("AApV"),
      a = i("Uokk"),
      o = i("MrQ5"),
      l = i("F0xz"),
      d = i("pO0d"),
      c = i("BSnr"),
      u = i("AWNZ"),
      g = i("QyE3"),
      v = i("ZEx5"),
      p = i("VbfX")
    function m(e) {
      let t,
        i,
        n,
        a,
        o,
        l = (0, r.c)(10)
      return (
        l[0] !== e
          ? (({ label: i, description: t, ...n } = e), (l[0] = e), (l[1] = t), (l[2] = i), (l[3] = n))
          : ((t = l[1]), (i = l[2]), (n = l[3])),
        l[4] !== n ? ((a = (e) => (0, s.jsx)(h, { ...n, ...e })), (l[4] = n), (l[5] = a)) : (a = l[5]),
        l[6] !== t || l[7] !== i || l[8] !== a
          ? ((o = (0, s.jsx)(u.ic, { label: i, description: t, control: a })),
            (l[6] = t),
            (l[7] = i),
            (l[8] = a),
            (l[9] = o))
          : (o = l[9]),
        o
      )
    }
    function h(e) {
      let t,
        i,
        a,
        l,
        d,
        c,
        u,
        v,
        p,
        m,
        h,
        y,
        x,
        b,
        w = (0, r.c)(40)
      w[0] !== e
        ? (({ value: u, options: l, disabled: i, onChange: a, renderLabel: c, renderDescription: d, ...t } = e),
          (w[0] = e),
          (w[1] = t),
          (w[2] = i),
          (w[3] = a),
          (w[4] = l),
          (w[5] = d),
          (w[6] = c),
          (w[7] = u))
        : ((t = w[1]), (i = w[2]), (a = w[3]), (l = w[4]), (d = w[5]), (c = w[6]), (u = w[7]))
      let _ = (0, n.useId)(),
        j = null == d ? void 0 : "panelWide",
        C = null == t["aria-labelledby"] ? void 0 : `${t["aria-labelledby"]} ${_}`
      if (
        (w[8] !== t || w[9] !== _
          ? ((v = null == t["aria-label"] ? t["aria-describedby"] : [t["aria-describedby"], _].filter(f).join(" ")),
            (w[8] = t),
            (w[9] = _),
            (w[10] = v))
          : (v = w[10]),
        w[11] !== c || w[12] !== u ? ((p = c(u)), (w[11] = c), (w[12] = u), (w[13] = p)) : (p = w[13]),
        w[14] !== p || w[15] !== _
          ? ((m = (0, s.jsx)("span", { id: _, children: p })), (w[14] = p), (w[15] = _), (w[16] = m))
          : (m = w[16]),
        w[17] !== t || w[18] !== i || w[19] !== C || w[20] !== v || w[21] !== m
          ? ((h = (0, s.jsx)(g.vg, { ...t, "aria-labelledby": C, "aria-describedby": v, disabled: i, children: m })),
            (w[17] = t),
            (w[18] = i),
            (w[19] = C),
            (w[20] = v),
            (w[21] = m),
            (w[22] = h))
          : (h = w[22]),
        w[23] !== a || w[24] !== l || w[25] !== d || w[26] !== c)
      ) {
        let e
        ;(w[28] !== a || w[29] !== d || w[30] !== c
          ? ((e = (e) =>
              (0, s.jsx)(o.ms.RadioItem, { value: e, onSelect: () => a(e), SubText: d?.(e), children: c(e) }, e)),
            (w[28] = a),
            (w[29] = d),
            (w[30] = c),
            (w[31] = e))
          : (e = w[31]),
          (y = l.map(e)),
          (w[23] = a),
          (w[24] = l),
          (w[25] = d),
          (w[26] = c),
          (w[27] = y))
      } else y = w[27]
      return (
        w[32] !== y || w[33] !== u
          ? ((x = (0, s.jsx)(o.ms.RadioGroup, { value: u, children: y })), (w[32] = y), (w[33] = u), (w[34] = x))
          : (x = w[34]),
        w[35] !== i || w[36] !== j || w[37] !== h || w[38] !== x
          ? ((b = (0, s.jsx)(o.Ab, { contentWidth: j, disabled: i, triggerButton: h, children: x })),
            (w[35] = i),
            (w[36] = j),
            (w[37] = h),
            (w[38] = x),
            (w[39] = b))
          : (b = w[39]),
        b
      )
    }
    function f(e) {
      return null != e
    }
    function y(e) {
      return (0, s.jsx)(a.A, {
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
            n,
            a,
            o,
            l = (0, r.c)(10)
          return (
            l[0] !== e
              ? (({ entry: i, anchored: t, ...n } = e), (l[0] = e), (l[1] = t), (l[2] = i), (l[3] = n))
              : ((t = l[1]), (i = l[2]), (n = l[3])),
            l[4] !== n ? ((a = (e) => (0, s.jsx)(h, { ...n, ...e })), (l[4] = n), (l[5] = a)) : (a = l[5]),
            l[6] !== t || l[7] !== i || l[8] !== a
              ? ((o = (0, s.jsx)(d.GC, { entry: i, anchored: t, control: a })),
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
            { value: n } = e
          return (
            i[0] !== n
              ? ((t = (0, s.jsx)(a.A, { ...p.gt.severityOption, values: { value: n } })), (i[0] = n), (i[1] = t))
              : (t = i[1]),
            t
          )
        },
        SA: function (e) {
          let t,
            i,
            n,
            o,
            d,
            g,
            p,
            h,
            f = (0, r.c)(26),
            { title: x, children: b, security: w, preferences: _, disabled: j, onUpdate: C } = e,
            M = "never_review" !== _.global_review_preference,
            A = "team" === _.review_preference ? "team" : "personal"
          ;("review_everyone" === _.global_review_preference && (A = "everyone"),
            f[0] !== x ? ((t = (0, s.jsx)(c.X.Header, { title: x })), (f[0] = x), (f[1] = t)) : (t = f[1]))
          let S = String(void 0 !== w && w)
          ;(f[2] !== S
            ? ((i = (0, s.jsx)(a.A, {
                id: "settings.codeReview.repository.automatic",
                defaultMessage: "{security, select, true {Auto security review} other {Automatic review}}",
                values: { security: S },
              })),
              (f[2] = S),
              (f[3] = i))
            : (i = f[3]),
            f[4] !== M
              ? ((n = M
                  ? void 0
                  : (0, s.jsx)(a.A, {
                      id: "settings.codeReview.repository.manualReviewNotice",
                      defaultMessage: "You can still request a review with @codex",
                    })),
                (f[4] = M),
                (f[5] = n))
              : (n = f[5]),
            f[6] !== j || f[7] !== M || f[8] !== C
              ? ((o = (e) =>
                  (0, s.jsx)(l.l, {
                    ...e,
                    checked: M,
                    disabled: j,
                    onChange: (e) => C({ global_review_preference: e ? "review_if_enabled" : "never_review" }),
                  })),
                (f[6] = j),
                (f[7] = M),
                (f[8] = C),
                (f[9] = o))
              : (o = f[9]),
            f[10] !== i || f[11] !== n || f[12] !== o
              ? ((d = (0, s.jsx)(u.ic, { label: i, description: n, control: o })),
                (f[10] = i),
                (f[11] = n),
                (f[12] = o),
                (f[13] = d))
              : (d = f[13]),
            f[14] !== j || f[15] !== M || f[16] !== C || f[17] !== A
              ? ((g = M
                  ? (0, s.jsx)(m, {
                      label: (0, s.jsx)(a.A, { id: "settings.codeReview.repository.scope", defaultMessage: "Review" }),
                      value: A,
                      options: ["everyone", "team", "personal"],
                      disabled: j,
                      onChange: (e) =>
                        C({
                          global_review_preference: "everyone" === e ? "review_everyone" : "review_if_enabled",
                          review_preference: "personal" === e ? "never" : "team",
                        }),
                      renderLabel: y,
                    })
                  : null),
                (f[14] = j),
                (f[15] = M),
                (f[16] = C),
                (f[17] = A),
                (f[18] = g))
              : (g = f[18]))
          let R = M ? b : null
          return (
            f[19] !== d || f[20] !== g || f[21] !== R
              ? ((p = (0, s.jsx)(c.X.Content, { children: (0, s.jsxs)(v.t, { children: [d, g, R] }) })),
                (f[19] = d),
                (f[20] = g),
                (f[21] = R),
                (f[22] = p))
              : (p = f[22]),
            f[23] !== p || f[24] !== t
              ? ((h = (0, s.jsxs)(c.X, { children: [t, p] })), (f[23] = p), (f[24] = t), (f[25] = h))
              : (h = f[25]),
            h
          )
        },
        _P: m,
        dN: function (e) {
          let t,
            i = (0, r.c)(2),
            { value: n } = e
          return (
            i[0] !== n
              ? ((t = (0, s.jsx)(a.A, { ...p.gt.triggerOption, values: { value: n } })), (i[0] = n), (i[1] = t))
              : (t = i[1]),
            t
          )
        },
        wW: h,
      },
    )
  },
  Vujf(e, t, i) {
    var s = i("fo2r"),
      r = i("SUID"),
      n = i("uc7r"),
      a = i("SPnB"),
      o = i("OWtl"),
      l = i("rvFo"),
      d = i("kK7d"),
      c = i("VDGE")
    let u = (0, s.vU)(o.u, (e, { get: t, scope: i }) => {
        let s = t(a.chatGptAuthenticatedAccountId$),
          o = t(a.chatGptAuthenticatedUserId$)
        return {
          queryKey: ["repository-review-connectors", s, o, e],
          enabled: !!s && !!o,
          queryFn: async ({ client: t, signal: l }) => {
            let d = (await (0, r.g)({ provider: e, applyEligibilityFilter: !0 })).filter(
              (e) => "DISABLED_BY_ADMIN" !== e.status && e.labels?.admin_only_connector !== "true",
            )
            if (0 === d.length) return []
            l.throwIfAborted()
            let c = await t.fetchQuery({ ...(0, n.dZ)({ accountId: s, userId: o, productSku: "CODEX" }), staleTime: 0 })
            if (
              (l.throwIfAborted(),
              i.get(a.chatGptAuthenticatedAccountId$) !== s || i.get(a.chatGptAuthenticatedUserId$) !== o)
            )
              throw Error("Account changed while loading repository connections")
            let u = new Set(c.map((e) => e.connector_id))
            return d.filter((e) => u.has(e.id))
          },
          retry: !1,
          refetchOnMount: !0,
          refetchOnWindowFocus: !0,
          staleTime: l.D.FIVE_MINUTES,
        }
      }),
      g = (0, s.vU)(o.u, (e, { get: t }) => ({
        queryKey: ["repository-review-settings", t(a.chatGptAuthenticatedAccountId$), "list", e],
        queryFn: () => h(e),
        retry: !1,
        refetchOnMount: !0,
        staleTime: l.D.FIVE_MINUTES,
      })),
      v = (0, s.N3)(o.u, (e, { get: t }) => ({
        queryKey: ["repository-review-settings", t(a.chatGptAuthenticatedAccountId$), "infinite-list", e],
        initialPageParam: null,
        queryFn: ({ pageParam: t }) => h({ ...e, nextToken: t }),
        getNextPageParam: (e) => e.next_token ?? null,
        retry: !1,
        refetchOnMount: !0,
        staleTime: l.D.FIVE_MINUTES,
      })),
      p = (0, s.vU)(o.u, (e, { get: t }) => ({
        queryKey: ["repository-review-settings", t(a.chatGptAuthenticatedAccountId$), "detail", e],
        queryFn: () =>
          d.CodexRequest.safeGet("/wham/settings/code_review/{repo_id}", { parameters: { path: { repo_id: e } } }),
        retry: !1,
        refetchOnMount: !0,
        staleTime: l.D.FIVE_MINUTES,
      })),
      m = (0, s.c4)(o.u, (e, { scope: t }) => ({
        mutationFn: (e) =>
          d.CodexRequest.safePatch("/wham/settings/code_review", {
            expectedErrorStatuses: [400, 403, 409],
            requestBody: { repo_review_settings: [e] },
          }),
        onSuccess: async () => {
          await t.queryClient.invalidateQueries({ queryKey: ["repository-review-settings"] })
        },
        onError: async (i) => {
          c.fk.hasStatus(i, 409) && (await t.query.invalidate(p, e))
        },
      }))
    async function h(e) {
      let t = e.search.trim()
      if (0 === t.length && "gitlab" === e.provider)
        return d.CodexRequest.safeGet("/wham/settings/code_review", {
          parameters: {
            query: { provider: e.provider, next_token: e.nextToken, connector_id: e.connectorId, per_page: 8 },
          },
        })
      let i = Number(e.nextToken ?? 1),
        s = (function (e, t) {
          let i = e,
            s = /^https?:\/\//i.test(i),
            r = i.replace(/^www\./i, "")
          if (s || r.toLowerCase().startsWith("gitlab" === t ? "gitlab.com/" : "github.com/")) {
            let e = URL.parse(s ? i : `https://${r}`)
            if (null == e) return null
            i = e.pathname
          }
          "github" === t && (i = i.toLowerCase())
          let n = (i = i.replace(/\.git$/, "")).split("/").filter(Boolean)
          if ("gitlab" === t) {
            let e = n.findIndex((e, t) => t >= 2 && "-" === e)
            ;-1 !== e && (n = n.slice(0, e))
          }
          return n.length < 2 ? null : "gitlab" === t ? n.join("/") : n.slice(0, 2).join("/")
        })(t, e.provider)
      if (1 === i && null != s)
        try {
          let t = await d.CodexRequest.safeGet("/wham/settings/code_review/{repo_id}", {
            expectedErrorStatuses: [400, 403, 404],
            parameters: { path: { repo_id: `${e.provider}-${s}` }, query: { connector_id: e.connectorId } },
          })
          return { repo_review_settings: t.repository.archived ? [] : [t], next_token: null }
        } catch (e) {
          if (!c.fk.hasStatus(e, 400, 403, 404)) throw e
        }
      let r = await d.CodexRequest.safeGet("/wham/settings/code_review_search", {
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
    i.d(t, {}, { BX: g, Hm: u, _E: p, jm: v, uH: m })
  },
  C0kh(e, t, i) {
    i.d(t, { F: () => v })
    var s = i("alUj"),
      r = i("niyd"),
      n = i("fo2r"),
      a = i("AApV"),
      o = i("tO3J"),
      l = i("meUz"),
      d = i("OWtl")
    let c = (0, n.T1)(d.u, (e, { signal: t }) => {
        let i,
          s = t(null)
        return {
          text$: s,
          enqueue: function (e, t) {
            let r = i
            async function n() {
              let r = !1
              try {
                ;(await t.save(e.value), (r = !0), t.onSaved?.(e.value))
              } catch {
                t.onError()
              } finally {
                i === e && ((i = void 0), s.set(r ? null : { value: e.value, failed: !0 }))
              }
              return r
            }
            ;((i = e),
              s.set({ value: e.value, failed: !1 }),
              e.result.resolve(null == r ? n() : r.result.promise.then(n, n)))
          },
          getPending: () => i,
        }
      }),
      u = (0, n.T1)(
        d.u,
        ({ saveScope: e }, { get: t, signal: i }) => {
          let s,
            r = t(c, e),
            n = r.text$,
            a = i(null),
            o = i("idle")
          return {
            instanceKey: crypto.randomUUID(),
            draft$: a,
            status$: o,
            submitted$: n,
            change: function (e, t) {
              let i = r.getPending()?.value
              ;(n.get()?.failed && n.set(null),
                a.set(e === t && null == i ? null : { value: e, revertsPendingSave: e === t && e !== i }),
                "saving" !== o.get() && o.set("idle"))
            },
            flush: async function (e, t, i) {
              let d = a.get(),
                c = g(d, n.get(), e)
              if (null == c) return (a.set(null), r.getPending()?.result.promise ?? !0)
              if (null == d && !i) return !1
              let u = { value: c, result: (0, l.udX)() }
              ;((s = u), a.set(null), o.set("saving"), r.enqueue(u, t))
              let v = await u.result.promise
              return (s === u && ((s = void 0), o.set(v && null == a.get() ? "saved" : "idle")), v)
            },
          }
        },
        { autoDispose: !0 },
      )
    function g(e, t, i) {
      return t?.failed
        ? (e?.value ?? t.value)
        : null == e
          ? null
          : (null == t ? e.revertsPendingSave || e.value !== i : e.value !== t.value)
            ? e.value
            : null
    }
    function v(e) {
      let t,
        i,
        o = (0, r.c)(6),
        l = (0, a.useId)()
      o[0] !== l || o[1] !== e.saveScope
        ? ((t = { fieldId: l, saveScope: e.saveScope }), (o[0] = l), (o[1] = e.saveScope), (o[2] = t))
        : (t = o[2])
      let d = (0, n.uO)(u, t)
      return (
        o[3] !== d || o[4] !== e
          ? ((i = (0, s.jsx)(p, { editor: d, ...e }, d.instanceKey)), (o[3] = d), (o[4] = e), (o[5] = i))
          : (i = o[5]),
        i
      )
    }
    function p(e) {
      let t,
        i,
        s,
        l,
        d,
        c,
        u,
        v,
        p = (0, r.c)(25),
        { editor: m, savedValue: h, autosave: f, children: y, ...x } = e,
        b = void 0 !== f && f,
        w = (0, n.Ul)(m.draft$),
        _ = (0, n.Ul)(m.status$),
        j = (0, n.Ul)(m.submitted$)
      p[0] !== w || p[1] !== h || p[2] !== j
        ? ((t = g(w, j, h)), (p[0] = w), (p[1] = h), (p[2] = j), (p[3] = t))
        : (t = p[3])
      let C = null != t,
        M = () => {
          m.flush(h, x, !0)
        },
        A = (0, a.useEffectEvent)(() => {
          m.flush(h, x, !1)
        })
      return (
        p[4] !== A ? ((i = () => () => A()), (p[4] = A), (p[5] = i)) : (i = p[5]),
        p[6] === Symbol.for("react.memo_cache_sentinel") ? ((s = []), (p[6] = s)) : (s = p[6]),
        (0, a.useEffect)(i, s),
        p[7] !== b || p[8] !== A || p[9] !== w
          ? ((l = () => {
              if (!b || null == w) return
              let e = window.setTimeout(() => A(), 3e3)
              return () => window.clearTimeout(e)
            }),
            (p[7] = b),
            (p[8] = A),
            (p[9] = w),
            (p[10] = l))
          : (l = p[10]),
        p[11] !== b || p[12] !== w ? ((d = [b, w]), (p[11] = b), (p[12] = w), (p[13] = d)) : (d = p[13]),
        (0, a.useEffect)(l, d),
        p[14] !== b || p[15] !== m.status$ || p[16] !== _
          ? ((c = () => {
              if (!b || "saved" !== _) return
              let e = window.setTimeout(() => m.status$.set("idle"), 3e3)
              return () => window.clearTimeout(e)
            }),
            (p[14] = b),
            (p[15] = m.status$),
            (p[16] = _),
            (p[17] = c))
          : (c = p[17]),
        p[18] !== b || p[19] !== m || p[20] !== _
          ? ((u = [b, _, m]), (p[18] = b), (p[19] = m), (p[20] = _), (p[21] = u))
          : (u = p[21]),
        (0, a.useEffect)(c, u),
        (0, o.EE)({
          accelerator: "CmdOrCtrl+S",
          enabled: C && "saving" !== _,
          onKeyDown: (e) => {
            ;(e.preventDefault(), M())
          },
        }),
        p[22] !== m || p[23] !== h ? ((v = (e) => m.change(e, h)), (p[22] = m), (p[23] = h), (p[24] = v)) : (v = p[24]),
        y({
          currentValue: w?.value ?? j?.value ?? h,
          actionState: C && "saving" !== _ ? "dirty" : _,
          onChange: v,
          onSave: M,
        })
      )
    }
  },
  pO0d(e, t, i) {
    var s = i("alUj"),
      r = i("niyd"),
      n = i("VsZQ"),
      a = i("Uokk"),
      o = i("AWNZ"),
      l = i("DDOY")
    function d(e, t) {
      return void 0 !== t || null == e.description ? t : (0, s.jsx)(c, { title: e.description })
    }
    function c(e) {
      let t,
        i = (0, r.c)(2),
        { title: n } = e
      return (
        i[0] !== n
          ? ((t =
              "localizedText" in n ? (0, s.jsx)(s.Fragment, { children: n.localizedText }) : (0, s.jsx)(a.A, { ...n })),
            (i[0] = n),
            (i[1] = t))
          : (t = i[1]),
        t
      )
    }
    i.d(
      t,
      {},
      {
        Ct: c,
        GC: function (e) {
          let t,
            i,
            n,
            a,
            l,
            u,
            g,
            v,
            p,
            m = (0, r.c)(19)
          m[0] !== e
            ? (({ entry: i, anchored: l, description: t, renderLabel: a, ...n } = e),
              (m[0] = e),
              (m[1] = t),
              (m[2] = i),
              (m[3] = n),
              (m[4] = a),
              (m[5] = l))
            : ((t = m[1]), (i = m[2]), (n = m[3]), (a = m[4]), (l = m[5]))
          let h = void 0 === l || l
          m[6] !== i.title ? ((u = (0, s.jsx)(c, { title: i.title })), (m[6] = i.title), (m[7] = u)) : (u = m[7])
          let f = u,
            y = h ? i.id : void 0
          return (
            m[8] !== f || m[9] !== a ? ((g = null == a ? f : a(f)), (m[8] = f), (m[9] = a), (m[10] = g)) : (g = m[10]),
            m[11] !== t || m[12] !== i ? ((v = d(i, t)), (m[11] = t), (m[12] = i), (m[13] = v)) : (v = m[13]),
            m[14] !== n || m[15] !== y || m[16] !== g || m[17] !== v
              ? ((p = (0, s.jsx)(o.ic, { ...n, searchAnchor: y, label: g, description: v })),
                (m[14] = n),
                (m[15] = y),
                (m[16] = g),
                (m[17] = v),
                (m[18] = p))
              : (p = m[18]),
            p
          )
        },
        ek: function (e) {
          let t,
            i,
            a = (0, r.c)(8),
            { entry: o, anchored: d, className: c, children: u } = e,
            g = void 0 === d || d,
            v = (0, n.A)()
          return (
            a[0] !== g || a[1] !== o || a[2] !== v
              ? ((t = g && {
                  id: o.id,
                  "data-settings-search-entry": o.id,
                  tabIndex: -1,
                  role: "group",
                  "aria-label": (0, l.hz)(v, o.title),
                }),
                (a[0] = g),
                (a[1] = o),
                (a[2] = v),
                (a[3] = t))
              : (t = a[3]),
            a[4] !== u || a[5] !== c || a[6] !== t
              ? ((i = (0, s.jsx)("div", { ...t, className: c, children: u })),
                (a[4] = u),
                (a[5] = c),
                (a[6] = t),
                (a[7] = i))
              : (i = a[7]),
            i
          )
        },
        iu: function (e) {
          let t,
            i,
            n,
            a = (0, r.c)(6)
          return (
            a[0] !== e ? (({ action: t, ...i } = e), (a[0] = e), (a[1] = t), (a[2] = i)) : ((t = a[1]), (i = a[2])),
            a[3] !== t || a[4] !== i
              ? ((n = (0, s.jsx)(o.ic, { ...i, control: t })), (a[3] = t), (a[4] = i), (a[5] = n))
              : (n = a[5]),
            n
          )
        },
        kk: function (e) {
          let t,
            i,
            n,
            a,
            l,
            u,
            g,
            v,
            p,
            m = (0, r.c)(19)
          m[0] !== e
            ? (({ entry: i, anchored: l, description: t, renderLabel: a, ...n } = e),
              (m[0] = e),
              (m[1] = t),
              (m[2] = i),
              (m[3] = n),
              (m[4] = a),
              (m[5] = l))
            : ((t = m[1]), (i = m[2]), (n = m[3]), (a = m[4]), (l = m[5]))
          let h = void 0 === l || l
          m[6] !== i.title ? ((u = (0, s.jsx)(c, { title: i.title })), (m[6] = i.title), (m[7] = u)) : (u = m[7])
          let f = u,
            y = h ? i.id : void 0
          return (
            m[8] !== f || m[9] !== a ? ((g = null == a ? f : a(f)), (m[8] = f), (m[9] = a), (m[10] = g)) : (g = m[10]),
            m[11] !== t || m[12] !== i ? ((v = d(i, t)), (m[11] = t), (m[12] = i), (m[13] = v)) : (v = m[13]),
            m[14] !== n || m[15] !== y || m[16] !== g || m[17] !== v
              ? ((p = (0, s.jsx)(o.kG, { ...n, searchAnchor: y, label: g, description: v })),
                (m[14] = n),
                (m[15] = y),
                (m[16] = g),
                (m[17] = v),
                (m[18] = p))
              : (p = m[18]),
            p
          )
        },
      },
    )
  },
  BSnr(e, t, i) {
    i.d(t, { X: () => a })
    var s = i("alUj"),
      r = i("niyd"),
      n = i("on57")
    let a = Object.assign(
      function (e) {
        let t,
          i,
          a = (0, r.c)(6),
          { children: o, id: l, className: d } = e
        return (
          a[0] !== d ? ((t = (0, n.A)("flex flex-col", d)), (a[0] = d), (a[1] = t)) : (t = a[1]),
          a[2] !== o || a[3] !== l || a[4] !== t
            ? ((i = (0, s.jsx)("section", { id: l, className: t, children: o })),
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
            d,
            c,
            u = (0, r.c)(36),
            {
              title: g,
              subtitle: v,
              actions: p,
              actionsAlignment: m,
              className: h,
              size: f,
              showDivider: y,
              titleGap: x,
              spacing: b,
              subtitlePlacement: w,
              subtitleWrap: _,
            } = e,
            j = void 0 === f ? "default" : f,
            C = void 0 === b ? "default" : b,
            M = void 0 === w ? "below-title" : w,
            A = void 0 === _ ? "balance" : _,
            S = null != g,
            R = null != v,
            N = null != p,
            k = "compact" === j
          u[0] !== k || u[1] !== j || u[2] !== v || u[3] !== M || u[4] !== A
            ? ((t = v
                ? (0, s.jsx)("div", {
                    className: (0, n.A)(
                      "font-normal text-secondary group-data-[density=compact]/settings:text-wrap",
                      "balance" === A ? "text-balance" : "text-wrap",
                      k && "text-xs leading-4",
                      "overview" === j && "text-settings-overview-subtitle",
                      !k && "overview" !== j && "text-sm leading-[18px]",
                      "below-header" === M && "w-full",
                    ),
                    children: v,
                  })
                : null),
              (u[0] = k),
              (u[1] = j),
              (u[2] = v),
              (u[3] = M),
              (u[4] = A),
              (u[5] = t))
            : (t = u[5])
          let I = t
          if (!S && !R && !N) {
            let e
            return (
              u[6] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, s.jsx)(s.Fragment, {})), (u[6] = e))
                : (e = u[6]),
              e
            )
          }
          let T =
              S &&
              (void 0 === y || y) &&
              "overview" !== j &&
              "[[data-settings-panel]_&]:border-b [[data-settings-panel]_&]:border-default",
            P = "below-header" === M ? "flex-wrap gap-x-4 gap-y-0.5" : "gap-4",
            E = R && "compact" === C && "pb-2",
            U = R && "compact" !== C && "pb-3",
            L = !R && "overview" === j && "items-center pb-3"
          u[7] !== h ||
          u[8] !== R ||
          u[9] !== k ||
          u[10] !== j ||
          u[11] !== C ||
          u[12] !== E ||
          u[13] !== U ||
          u[14] !== L ||
          u[15] !== T ||
          u[16] !== P
            ? ((i = (0, n.A)(
                "flex justify-between group-data-[density=compact]/settings:min-h-0 group-data-[density=compact]/settings:pb-3",
                T,
                P,
                E,
                U,
                L,
                !R &&
                  "overview" !== j &&
                  (0, n.A)("items-center pb-1.5", "compact" === C ? "min-h-8" : "min-h-toolbar"),
                R && k && "items-center",
                R && !k && "items-start",
                h,
              )),
              (u[7] = h),
              (u[8] = R),
              (u[9] = k),
              (u[10] = j),
              (u[11] = C),
              (u[12] = E),
              (u[13] = U),
              (u[14] = L),
              (u[15] = T),
              (u[16] = P),
              (u[17] = i))
            : (i = u[17])
          let F =
            "none" === (void 0 === x ? "default" : x)
              ? "gap-0"
              : "gap-0.5 group-data-[density=compact]/settings:gap-0.75"
          ;(u[18] !== F ? ((a = (0, n.A)("flex min-w-0 flex-1 flex-col", F)), (u[18] = F), (u[19] = a)) : (a = u[19]),
            u[20] !== R || u[21] !== j || u[22] !== g
              ? ((o = g
                  ? (0, s.jsx)("div", {
                      className: (0, n.A)(
                        "text-default group-data-[density=compact]/settings:text-lg group-data-[density=compact]/settings:leading-5",
                        "overview" === j ? "text-settings-overview-title font-settings-overview" : "font-medium",
                        "compact" === j && "text-sm leading-[18px]",
                        ("large" === j || ("default" === j && R)) && "text-lg",
                        ("base" === j || ("default" === j && !R)) && "text-base",
                      ),
                      children: g,
                    })
                  : null),
                (u[20] = R),
                (u[21] = j),
                (u[22] = g),
                (u[23] = o))
              : (o = u[23]))
          let O = "below-title" === M ? I : null
          ;(u[24] !== a || u[25] !== o || u[26] !== O
            ? ((l = (0, s.jsxs)("div", { className: a, children: [o, O] })),
              (u[24] = a),
              (u[25] = o),
              (u[26] = O),
              (u[27] = l))
            : (l = u[27]),
            u[28] !== p || u[29] !== m
              ? ((d = p
                  ? (0, s.jsx)("div", {
                      className: (0, n.A)("flex items-center gap-2", "end" === m && "self-end"),
                      children: p,
                    })
                  : null),
                (u[28] = p),
                (u[29] = m),
                (u[30] = d))
              : (d = u[30]))
          let q = "below-header" === M ? I : null
          return (
            u[31] !== i || u[32] !== l || u[33] !== d || u[34] !== q
              ? ((c = (0, s.jsxs)("div", { className: i, children: [l, d, q] })),
                (u[31] = i),
                (u[32] = l),
                (u[33] = d),
                (u[34] = q),
                (u[35] = c))
              : (c = u[35]),
            c
          )
        },
        Content: function (e) {
          let t,
            i,
            a = (0, r.c)(5),
            { children: o, className: l } = e
          return (
            a[0] !== l ? ((t = (0, n.A)("flex flex-col gap-1.5", l)), (a[0] = l), (a[1] = t)) : (t = a[1]),
            a[2] !== o || a[3] !== t
              ? ((i = (0, s.jsx)("div", { className: t, children: o })), (a[2] = o), (a[3] = t), (a[4] = i))
              : (i = a[4]),
            i
          )
        },
        Footer: function (e) {
          let t,
            i,
            a = (0, r.c)(6),
            { children: o, className: l, variant: d } = e,
            c =
              "action" === (void 0 === d ? "description" : d)
                ? "pt-4 text-sm leading-5"
                : "px-4 pt-1.5 text-xs leading-4"
          return (
            a[0] !== l || a[1] !== c
              ? ((t = (0, n.A)("text-balance text-secondary", c, l)), (a[0] = l), (a[1] = c), (a[2] = t))
              : (t = a[2]),
            a[3] !== o || a[4] !== t
              ? ((i = (0, s.jsx)("div", { className: t, children: o })), (a[3] = o), (a[4] = t), (a[5] = i))
              : (i = a[5]),
            i
          )
        },
      },
    )
  },
  I7Ou(e, t, i) {
    var s = i("alUj"),
      r = i("niyd"),
      n = i("RNul"),
      a = i("AWNZ")
    i.d(
      t,
      {},
      {
        u: function (e) {
          let t,
            i,
            o = (0, r.c)(3),
            { children: l } = e
          return (
            o[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, s.jsx)(n.y, { className: "icon-xs shrink-0 text-secondary" })), (o[0] = t))
              : (t = o[0]),
            o[1] !== l
              ? ((i = (0, s.jsx)("div", {
                  role: "status",
                  children: (0, s.jsx)(a.ic, {
                    label: (0, s.jsxs)("span", {
                      className: "flex items-center gap-2 font-normal text-secondary",
                      children: [t, (0, s.jsx)("span", { className: "text-balance", children: l })],
                    }),
                    control: null,
                  }),
                })),
                (o[1] = l),
                (o[2] = i))
              : (i = o[2]),
            i
          )
        },
      },
    )
  },
  DDOY(e, t, i) {
    var s = i("To5n"),
      r = i("iiZm")
    function n(e, t, i) {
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
          let r = (0, s.Rr)(e),
            n = new URLSearchParams(r.search)
          for (let [e, t] of Object.entries(i ?? {})) n.set(e, t)
          return (0, s.AO)({ ...r, search: n.toString(), hash: t })
        },
        aM: a,
        hr: function (e) {
          return e.join("")
        },
        hz: n,
        s9: function (e, t, i) {
          let s = i.trim()
          if (0 === s.length) return []
          let r = a(s),
            o = s.toLocaleLowerCase(t.locale)
          return e
            .flatMap((e) => {
              let i = n(t, e.title),
                s = r(i),
                a =
                  null != e.description &&
                  n(t, e.description, e.descriptionSearchValues).toLocaleLowerCase(t.locale).includes(o),
                l = [...(e.options ?? []), ...(e.keywords ?? [])].some((e) => r(n(t, e)) > 0)
              return 0 !== s || a || l
                ? [
                    {
                      id: e.id,
                      label: i,
                      score: s,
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
  ARVD(e, t, i) {
    i.d(
      t,
      {},
      {
        z: function (e, t) {
          if (!Number.isFinite(e) || e <= 0)
            return t.formatNumber(0, { style: "unit", unit: "byte", unitDisplay: "long" })
          if (e < 1024) return t.formatNumber(e, { style: "unit", unit: "byte", unitDisplay: "long" })
          let i = ["kilobyte", "megabyte", "gigabyte", "terabyte"],
            s = e / 1024,
            r = 0
          for (; s >= 1024 && r < i.length - 1;) ((s /= 1024), (r += 1))
          return t.formatNumber(s, { maximumFractionDigits: 1, style: "unit", unit: i[r], unitDisplay: "short" })
        },
      },
    )
  },
  GEsy(e, t, i) {
    var s = i("niyd"),
      r = i("AApV")
    i.d(
      t,
      {},
      {
        o: function (e, t) {
          let i,
            n,
            a = (0, s.c)(4),
            [o, l] = (0, r.useState)(e)
          return (
            a[0] !== t || a[1] !== e
              ? ((i = () => {
                  let i = window.setTimeout(() => l(e), t)
                  return () => window.clearTimeout(i)
                }),
                (n = [e, t]),
                (a[0] = t),
                (a[1] = e),
                (a[2] = i),
                (a[3] = n))
              : ((i = a[2]), (n = a[3])),
            (0, r.useEffect)(i, n),
            o
          )
        },
      },
    )
  },
  bB1q(e, t, i) {
    let s = (0, i("xvF4").a)({
      name: "person-group-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 0.203003, y: 4.21582, width: 19.587036, height: 11.835449 },
        visualBounds: { x: 0.203003, y: 4.21582, width: 19.587036, height: 11.835449 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 0.203003, y: 4.21582, width: 19.587036, height: 11.835449 },
        center: { x: 9.996521, y: 10.133545 },
        insets: { top: 4.21582, right: 0.209961, bottom: 3.948731, left: 0.203003 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 9.996521, y: 10.133545 },
          foreground: { x: 9.996521, y: 10.133545 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10 10.8125c2.59375 0 4.71875 1.98438 4.9375 4.51563 0.03125 0.35937-0.25 0.6875-0.60937 0.71875-0.35938 0.03125-0.6875-0.23438-0.71875-0.60938-0.15625-1.84375-1.71875-3.29687-3.60938-3.29687-1.89062 0-3.45312 1.45312-3.60937 3.29687-0.03125 0.375-0.35938 0.64063-0.71875 0.60938-0.375-0.03125-0.64063-0.35938-0.60938-0.71875 0.21875-2.53125 2.34375-4.51563 4.9375-4.51563z" fill="currentColor"/> <path d="M4.14063 11.07813c0.375-0.01563 0.6875 0.26562 0.71875 0.625 0.01562 0.375-0.26563 0.6875-0.625 0.71875-1.4375 0.07812-2.57813 1.21875-2.70313 2.64062-0.03125 0.35938-0.35937 0.64063-0.71875 0.60938-0.375-0.04688-0.64062-0.35938-0.60937-0.73438 0.1875-2.0625 1.85937-3.71875 3.9375-3.85937z" fill="currentColor"/> <path d="M15.84375 11.07813c2.09375 0.14062 3.76563 1.79687 3.9375 3.85937 0.03125 0.375-0.23437 0.6875-0.59375 0.73438-0.375 0.03125-0.6875-0.25-0.71875-0.60938-0.125-1.42187-1.28125-2.54687-2.70312-2.64062-0.375-0.03125-0.65625-0.34375-0.625-0.71875 0.01562-0.35938 0.34375-0.64063 0.70312-0.625z" fill="currentColor"/> <path d="M3.34375 5.5c1.28125 0 2.32813 1.04688 2.32813 2.32813 0 1.29687-1.04688 2.34375-2.32813 2.34375-1.29687 0-2.34375-1.04688-2.34375-2.34375 0-1.28125 1.04688-2.32813 2.34375-2.32813zM3.34375 6.82813c-0.5625 0-1 0.45312-1 1 0 0.5625 0.4375 1 1 1 0.54688 0 1-0.4375 1-1 0-0.54688-0.45312-1-1-1z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M16.65625 5.5c1.28125 0 2.32813 1.04688 2.32813 2.32813 0 1.29687-1.04688 2.34375-2.32813 2.34375-1.28125 0-2.32812-1.04688-2.32812-2.34375 0-1.28125 1.04687-2.32813 2.32812-2.32813zM16.65625 6.82813c-0.54687 0-1 0.45312-1 1 0 0.5625 0.45313 1 1 1 0.54688 0 1-0.4375 1-1 0-0.54688-0.45312-1-1-1z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M10 4.21875c1.59375 0 2.875 1.28125 2.875 2.875 0 1.59375-1.28125 2.875-2.875 2.875-1.59375 0-2.875-1.28125-2.875-2.875 0-1.59375 1.28125-2.875 2.875-2.875zM10 5.54688c-0.85937 0-1.54687 0.6875-1.54687 1.54687 0 0.85938 0.6875 1.54688 1.54687 1.54688 0.85938 0 1.54688-0.6875 1.54688-1.54688 0-0.85937-0.6875-1.54687-1.54688-1.54687z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    i.d(t, {}, { Z: s })
  },
}
//# sourceMappingURL=567689.6e923c9519.js.map
