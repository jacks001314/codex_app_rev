export const __rspack_esm_ids = [156233]
export const __webpack_modules__ = {
  xcgE(e, l, t) {
    var s = t("meUz"),
      i = t("H5Qk"),
      n = t("H7Ld")
    let a = (0, i.zR)({ id: "settings.chronicle.history.pluginDisplayName", defaultMessage: "Computer History" }),
      r = (0, i.YK)({
        todayTasksPrompt: {
          id: "settings.chronicle.history.todayTasksPrompt",
          defaultMessage: "Give me a list of tasks I\u2019ve worked on today and their status",
        },
        standupPrompt: {
          id: "settings.chronicle.history.standupPrompt",
          defaultMessage: "Prepare a summary of what I did yesterday for standup",
        },
        findDocumentPrompt: {
          id: "settings.chronicle.history.findDocumentPrompt",
          defaultMessage: "Where can I find the proposal document I was looking for earlier today?",
        },
        followUpsPrompt: {
          id: "settings.chronicle.history.followUpsPrompt",
          defaultMessage: "Who contacted me today that I need to follow up with?",
        },
        roastBehaviorPrompt: {
          id: "settings.chronicle.history.roastBehaviorPrompt",
          defaultMessage: "Roast my computer behavior",
        },
        distractionsPrompt: {
          id: "settings.chronicle.history.distractionsPrompt",
          defaultMessage: "How often do I get distracted, and what usually pulls me off task?",
        },
        dailyFeedbackPrompt: {
          id: "settings.chronicle.history.dailyFeedbackPrompt",
          defaultMessage: "Give me feedback on how I operate day to day",
        },
        writingStylePrompt: {
          id: "settings.chronicle.history.writingStylePrompt",
          defaultMessage:
            "Analyse the writing samples you have from me and describe my writing style with examples and guidelines",
        },
        writingStyleSkillPrompt: {
          id: "settings.chronicle.history.writingStyleSkillPrompt",
          defaultMessage: "Create a reusable skill that writes like me",
        },
        keyboardShortcutsPrompt: {
          id: "settings.chronicle.history.keyboardShortcutsPrompt",
          defaultMessage: "What keyboard shortcuts do I use most? And which should I be using more?",
        },
        aiOpportunitiesPrompt: {
          id: "settings.chronicle.history.aiOpportunitiesPrompt",
          defaultMessage: "Where am I being ineffective, and what should I be using AI for instead?",
        },
        commonPhrasePrompt: {
          id: "settings.chronicle.history.commonPhrasePrompt",
          defaultMessage: "What is my most commonly used phrase?",
        },
        focusPatternsPrompt: {
          id: "settings.chronicle.history.focusPatternsPrompt",
          defaultMessage:
            "How do I split my time between focused work, switching tabs, and returning to unfinished tasks?",
        },
        resumeWorkPrompt: {
          id: "settings.chronicle.history.resumeWorkPrompt",
          defaultMessage: "What was I working on before my last break?",
        },
      })
    t.d(
      l,
      {},
      {
        bk: a,
        c5: function ({ intl: e, memoryFilePath: l, suggestion: t }) {
          return (0, n.KH)({
            defaultPrompt:
              "skill" === t.type
                ? e.formatMessage(
                    {
                      id: "settings.chronicle.history.createNamedSuggestedSkillPrompt",
                      defaultMessage:
                        'Create a new "{name}" skill based on the description below. Consult the memory at {memoryFilePath} and the events.jsonl files cited there to understand the recorded workflow and my actions.{paragraphBreak}"{request}"',
                    },
                    { name: t.name, request: t.description, memoryFilePath: l, paragraphBreak: "\n\n" },
                  )
                : e.formatMessage(
                    {
                      id: "settings.chronicle.history.createNamedSuggestedAutomationPrompt",
                      defaultMessage:
                        'Create a new "{name}" automation based on the description below. Consult the memory at {memoryFilePath} and the events.jsonl files cited there to understand the recorded workflow and my actions.{paragraphBreak}"{request}"{paragraphBreak}Use my local timezone and a new chat for scheduled runs.',
                    },
                    { name: t.name, request: t.description, memoryFilePath: l, paragraphBreak: "\n\n" },
                  ),
            pluginDisplayName: e.formatMessage(a),
            pluginId: `${s.IW7}@${s.MY3}`,
          })
        },
        wg: function (e) {
          let l = Object.values(r),
            t = l[Math.floor(Math.random() * l.length)]
          if (null != t)
            return (0, n.KH)({
              defaultPrompt: e.formatMessage(t),
              pluginDisplayName: e.formatMessage(a),
              pluginId: `${s.IW7}@${s.MY3}`,
            })
        },
      },
    )
  },
  poBj(e, l, t) {
    var s = t("alUj"),
      i = t("niyd"),
      n = t("YhWD"),
      a = t("s3Uq"),
      r = t("AApV"),
      o = t("ygO2"),
      d = t("MrQ5"),
      c = t("f38C"),
      u = t("QVSm"),
      m = t("ABMA")
    t.d(
      l,
      {},
      {
        I: function (e) {
          let l,
            t,
            h,
            g = (0, i.c)(21),
            {
              disableMenuLabel: f,
              enableButtonLabel: p,
              enabledStatusAriaLabel: k,
              isEnabled: x,
              isUninstalling: y,
              isUpdating: j,
              menuLabel: b,
              onDisable: S,
              onEnable: v,
              onUninstall: I,
              uninstallMenuLabel: M,
            } = e,
            [w, A] = (0, r.useState)(!1),
            P = (0, r.useRef)(!1),
            C = null != I || (x && null != S)
          return (
            g[0] !== f ||
            g[1] !== k ||
            g[2] !== C ||
            g[3] !== x ||
            g[4] !== w ||
            g[5] !== y ||
            g[6] !== b ||
            g[7] !== S ||
            g[8] !== I ||
            g[9] !== M
              ? ((l = C
                  ? (0, s.jsx)("div", {
                      className: w
                        ? "visible opacity-100"
                        : "opacity-0 group-focus-within:opacity-100 group-hover:opacity-100",
                      children: (0, s.jsxs)(d.Ab, {
                        align: "end",
                        contentWidth: "icon",
                        open: w,
                        onOpenChange: A,
                        triggerButton: (0, s.jsx)(c.p, {
                          label: b ?? k,
                          className: w ? "opacity-100" : "opacity-50 hover:opacity-100 focus-visible:opacity-100",
                          iconSize: "lg",
                          size: "xs",
                        }),
                        children: [
                          x && S
                            ? (0, s.jsx)(d.ms.Item, {
                                leftIconAsset: a.Q,
                                onPointerUp: () => {
                                  ;((P.current = !0),
                                    queueMicrotask(() => {
                                      P.current = !1
                                    }))
                                },
                                onClick: (e) => {
                                  S(e, 0 === e.detail && !P.current)
                                },
                                children: f,
                              })
                            : null,
                          null != I
                            ? (0, s.jsx)(d.ms.Item, {
                                leftIconAsset: n.g,
                                disabled: y,
                                onSelect: I,
                                tone: "danger",
                                children: M,
                              })
                            : null,
                        ],
                      }),
                    })
                  : null),
                (g[0] = f),
                (g[1] = k),
                (g[2] = C),
                (g[3] = x),
                (g[4] = w),
                (g[5] = y),
                (g[6] = b),
                (g[7] = S),
                (g[8] = I),
                (g[9] = M),
                (g[10] = l))
              : (l = g[10]),
            g[11] !== p || g[12] !== k || g[13] !== x || g[14] !== y || g[15] !== j || g[16] !== v
              ? ((t =
                  !x && v
                    ? (0, s.jsx)(o.$, {
                        color: "outline",
                        size: "toolbar",
                        disabled: j || y,
                        onClick: (e) => {
                          ;(e.stopPropagation(), v())
                        },
                        children: p,
                      })
                    : x
                      ? (0, s.jsx)(m.y, { ariaLabel: k, icon: (0, s.jsx)(u.A, { className: "icon-sm opacity-60" }) })
                      : (0, s.jsx)("span", { "aria-hidden": !0, className: "h-7 w-7 shrink-0" })),
                (g[11] = p),
                (g[12] = k),
                (g[13] = x),
                (g[14] = y),
                (g[15] = j),
                (g[16] = v),
                (g[17] = t))
              : (t = g[17]),
            g[18] !== l || g[19] !== t
              ? ((h = (0, s.jsxs)("div", { className: "flex items-center gap-2", children: [l, t] })),
                (g[18] = l),
                (g[19] = t),
                (g[20] = h))
              : (h = g[20]),
            h
          )
        },
      },
    )
  },
  bXA4(e, l, t) {
    var s = t("fo2r"),
      i = t("H5Qk"),
      n = t("rO8L"),
      a = t("Gg2s"),
      r = t("OWtl")
    t("G5p6")
    let o = {
        section: "plugins-settings",
        id: "browse-plugin-directory",
        title: (0, i.zR)({
          id: "settings.section.plugins-settings.browseDirectory",
          defaultMessage: "Browse directory",
        }),
      },
      d = {
        section: "skills-settings",
        id: "create-skill",
        title: (0, i.zR)({ id: "skills.page.createSkill", defaultMessage: "New skill" }),
      },
      c = (0, s.un)(r.u, ({ get: e }) => {
        let l = e(a.u9, "local", { enabled: !1 }).data
        return null == l || (0, n.W)(l) ? [] : [d]
      })
    t.d(l, {}, { AI: c, Am: d, k1: o })
  },
  pO0d(e, l, t) {
    var s = t("alUj"),
      i = t("niyd"),
      n = t("VsZQ"),
      a = t("Uokk"),
      r = t("AWNZ"),
      o = t("DDOY")
    function d(e, l) {
      return void 0 !== l || null == e.description ? l : (0, s.jsx)(c, { title: e.description })
    }
    function c(e) {
      let l,
        t = (0, i.c)(2),
        { title: n } = e
      return (
        t[0] !== n
          ? ((l =
              "localizedText" in n ? (0, s.jsx)(s.Fragment, { children: n.localizedText }) : (0, s.jsx)(a.A, { ...n })),
            (t[0] = n),
            (t[1] = l))
          : (l = t[1]),
        l
      )
    }
    t.d(
      l,
      {},
      {
        Ct: c,
        GC: function (e) {
          let l,
            t,
            n,
            a,
            o,
            u,
            m,
            h,
            g,
            f = (0, i.c)(19)
          f[0] !== e
            ? (({ entry: t, anchored: o, description: l, renderLabel: a, ...n } = e),
              (f[0] = e),
              (f[1] = l),
              (f[2] = t),
              (f[3] = n),
              (f[4] = a),
              (f[5] = o))
            : ((l = f[1]), (t = f[2]), (n = f[3]), (a = f[4]), (o = f[5]))
          let p = void 0 === o || o
          f[6] !== t.title ? ((u = (0, s.jsx)(c, { title: t.title })), (f[6] = t.title), (f[7] = u)) : (u = f[7])
          let k = u,
            x = p ? t.id : void 0
          return (
            f[8] !== k || f[9] !== a ? ((m = null == a ? k : a(k)), (f[8] = k), (f[9] = a), (f[10] = m)) : (m = f[10]),
            f[11] !== l || f[12] !== t ? ((h = d(t, l)), (f[11] = l), (f[12] = t), (f[13] = h)) : (h = f[13]),
            f[14] !== n || f[15] !== x || f[16] !== m || f[17] !== h
              ? ((g = (0, s.jsx)(r.ic, { ...n, searchAnchor: x, label: m, description: h })),
                (f[14] = n),
                (f[15] = x),
                (f[16] = m),
                (f[17] = h),
                (f[18] = g))
              : (g = f[18]),
            g
          )
        },
        ek: function (e) {
          let l,
            t,
            a = (0, i.c)(8),
            { entry: r, anchored: d, className: c, children: u } = e,
            m = void 0 === d || d,
            h = (0, n.A)()
          return (
            a[0] !== m || a[1] !== r || a[2] !== h
              ? ((l = m && {
                  id: r.id,
                  "data-settings-search-entry": r.id,
                  tabIndex: -1,
                  role: "group",
                  "aria-label": (0, o.hz)(h, r.title),
                }),
                (a[0] = m),
                (a[1] = r),
                (a[2] = h),
                (a[3] = l))
              : (l = a[3]),
            a[4] !== u || a[5] !== c || a[6] !== l
              ? ((t = (0, s.jsx)("div", { ...l, className: c, children: u })),
                (a[4] = u),
                (a[5] = c),
                (a[6] = l),
                (a[7] = t))
              : (t = a[7]),
            t
          )
        },
        iu: function (e) {
          let l,
            t,
            n,
            a = (0, i.c)(6)
          return (
            a[0] !== e ? (({ action: l, ...t } = e), (a[0] = e), (a[1] = l), (a[2] = t)) : ((l = a[1]), (t = a[2])),
            a[3] !== l || a[4] !== t
              ? ((n = (0, s.jsx)(r.ic, { ...t, control: l })), (a[3] = l), (a[4] = t), (a[5] = n))
              : (n = a[5]),
            n
          )
        },
        kk: function (e) {
          let l,
            t,
            n,
            a,
            o,
            u,
            m,
            h,
            g,
            f = (0, i.c)(19)
          f[0] !== e
            ? (({ entry: t, anchored: o, description: l, renderLabel: a, ...n } = e),
              (f[0] = e),
              (f[1] = l),
              (f[2] = t),
              (f[3] = n),
              (f[4] = a),
              (f[5] = o))
            : ((l = f[1]), (t = f[2]), (n = f[3]), (a = f[4]), (o = f[5]))
          let p = void 0 === o || o
          f[6] !== t.title ? ((u = (0, s.jsx)(c, { title: t.title })), (f[6] = t.title), (f[7] = u)) : (u = f[7])
          let k = u,
            x = p ? t.id : void 0
          return (
            f[8] !== k || f[9] !== a ? ((m = null == a ? k : a(k)), (f[8] = k), (f[9] = a), (f[10] = m)) : (m = f[10]),
            f[11] !== l || f[12] !== t ? ((h = d(t, l)), (f[11] = l), (f[12] = t), (f[13] = h)) : (h = f[13]),
            f[14] !== n || f[15] !== x || f[16] !== m || f[17] !== h
              ? ((g = (0, s.jsx)(r.kG, { ...n, searchAnchor: x, label: m, description: h })),
                (f[14] = n),
                (f[15] = x),
                (f[16] = m),
                (f[17] = h),
                (f[18] = g))
              : (g = f[18]),
            g
          )
        },
      },
    )
  },
  DDOY(e, l, t) {
    var s = t("To5n"),
      i = t("iiZm")
    function n(e, l, t) {
      return "localizedText" in l ? l.localizedText : e.formatMessage(l, t ?? l.values)
    }
    function a(e) {
      let l = (0, i.WE)(e.replaceAll("\u2013", "-"))
      return (e) => l(e.replaceAll("\u2013", "-"))
    }
    t.d(
      l,
      {},
      {
        Xl: function (e, l, t) {
          let i = (0, s.Rr)(e),
            n = new URLSearchParams(i.search)
          for (let [e, l] of Object.entries(t ?? {})) n.set(e, l)
          return (0, s.AO)({ ...i, search: n.toString(), hash: l })
        },
        aM: a,
        hr: function (e) {
          return e.join("")
        },
        hz: n,
        s9: function (e, l, t) {
          let s = t.trim()
          if (0 === s.length) return []
          let i = a(s),
            r = s.toLocaleLowerCase(l.locale)
          return e
            .flatMap((e) => {
              let t = n(l, e.title),
                s = i(t),
                a =
                  null != e.description &&
                  n(l, e.description, e.descriptionSearchValues).toLocaleLowerCase(l.locale).includes(r),
                o = [...(e.options ?? []), ...(e.keywords ?? [])].some((e) => i(n(l, e)) > 0)
              return 0 !== s || a || o
                ? [
                    {
                      id: e.id,
                      label: t,
                      score: s,
                      sectionSlug: e.section,
                      ...(null != e.path && { path: e.path }),
                      searchParams: e.searchParams,
                    },
                  ]
                : []
            })
            .sort((e, l) => l.score - e.score)
            .map(({ score: e, ...l }) => l)
        },
      },
    )
  },
  ABMA(e, l, t) {
    var s = t("alUj"),
      i = t("niyd")
    t.d(
      l,
      {},
      {
        y: function (e) {
          let l,
            t = (0, i.c)(3),
            { ariaLabel: n, icon: a } = e
          return (
            t[0] !== n || t[1] !== a
              ? ((l = (0, s.jsx)("span", {
                  role: "img",
                  "aria-label": n,
                  className: "flex h-7 w-7 items-center justify-center rounded-md text-codex-description",
                  children: a,
                })),
                (t[0] = n),
                (t[1] = a),
                (t[2] = l))
              : (l = t[2]),
            l
          )
        },
      },
    )
  },
  kEV3(e, l, t) {
    var s = t("H5Qk")
    let i = (0, s.YK)({
        system: { id: "skills.scope.system", defaultMessage: "System" },
        repo: { id: "skills.scope.repo", defaultMessage: "Repo" },
        user: { id: "skills.scope.user", defaultMessage: "User" },
        admin: { id: "skills.scope.admin", defaultMessage: "Admin" },
      }),
      n = (0, s.YK)({
        system: { id: "skills.scope.builtIn", defaultMessage: "System" },
        repo: { id: "skills.scope.team", defaultMessage: "Team" },
        user: { id: "skills.scope.personal", defaultMessage: "Personal" },
        admin: { id: "skills.scope.adminInstalled", defaultMessage: "Admin installed" },
      })
    function a({ scope: e, intl: l, repoLabel: t, adminLabel: s }) {
      if ("repo" === e) return t ?? l.formatMessage(n.repo)
      if ("admin" === e) return s ?? l.formatMessage(n.admin)
      let r = n[e]
      return r ? l.formatMessage(r) : l.formatMessage(i[e])
    }
    function r({ skillPath: e, roots: l, fallbackLabel: t }) {
      let s,
        i,
        n = l.reduce((l, t) => (e.startsWith(t) && (!l || t.length > l.length) ? t : l), null)
      if (!n) return t
      let a =
        -1 === (i = Math.max((s = n.replace(/[\\/]+$/, "")).lastIndexOf("/"), s.lastIndexOf("\\"))) ? s : s.slice(i + 1)
      return a.length > 0 ? a : t
    }
    t.d(
      l,
      {},
      {
        IG: function ({ skill: e, roots: l, intl: t, fallbackRepoLabel: s, adminLabel: i }) {
          return a({
            scope: e.scope,
            intl: t,
            repoLabel: r({ skillPath: e.path, roots: l, fallbackLabel: s ?? a({ scope: "repo", intl: t }) }),
            adminLabel: i,
          })
        },
        V_: a,
        _i: r,
      },
    )
  },
  njDi(e, l, t) {
    var s = t("sLlu"),
      i = t("t4SC")
    t.d(
      l,
      {},
      {
        j: async function (e) {
          await Promise.all(
            [["skills"], i.w5, ["artifact-template-skill-manifests"], ["artifact-template-skill-creation-times"]].map(
              (l) => (0, s.y)(e, l),
            ),
          )
        },
      },
    )
  },
  mIfQ(e, l, t) {
    var s = t("alUj"),
      i = t("niyd"),
      n = t("on57"),
      a = t("AApV"),
      r = t("Uokk")
    t.d(
      l,
      {},
      {
        Q: function (e) {
          let l,
            t,
            n,
            r = (0, i.c)(13),
            { children: o, items: d, renderExpandRow: c, visibleItemLimit: u } = e,
            [m, h] = (0, a.useState)(!1),
            g = m ? d.length : u
          return (
            r[0] !== o || r[1] !== d || r[2] !== g
              ? ((l = o(d.slice(0, g))), (r[0] = o), (r[1] = d), (r[2] = g), (r[3] = l))
              : (l = r[3]),
            r[4] !== m || r[5] !== d || r[6] !== c || r[7] !== g || r[8] !== u
              ? ((t = d.length > u ? c({ hiddenItems: d.slice(g), isExpanded: m, onToggle: () => h(!m) }) : null),
                (r[4] = m),
                (r[5] = d),
                (r[6] = c),
                (r[7] = g),
                (r[8] = u),
                (r[9] = t))
              : (t = r[9]),
            r[10] !== l || r[11] !== t
              ? ((n = (0, s.jsxs)(s.Fragment, { children: [l, t] })), (r[10] = l), (r[11] = t), (r[12] = n))
              : (n = r[12]),
            n
          )
        },
        s: function (e) {
          let l,
            t,
            a,
            o = (0, i.c)(10),
            { children: d, className: c, isExpanded: u, onClick: m } = e
          return (
            o[0] !== c
              ? ((l = (0, n.A)(
                  "flex min-h-[var(--height-token-row)] w-full cursor-interaction items-center rounded-[var(--radius-token-row)] px-[var(--padding-row-x)] py-[var(--padding-row-y)] text-start text-sm leading-relaxed font-normal text-codex-description outline-hidden hover:text-default focus-visible:text-default",
                  c,
                )),
                (o[0] = c),
                (o[1] = l))
              : (l = o[1]),
            o[2] !== d || o[3] !== u
              ? ((t = u ? (0, s.jsx)(r.A, { id: "skills.appsPage.section.showLess", defaultMessage: "Show less" }) : d),
                (o[2] = d),
                (o[3] = u),
                (o[4] = t))
              : (t = o[4]),
            o[5] !== u || o[6] !== m || o[7] !== l || o[8] !== t
              ? ((a = (0, s.jsx)("button", {
                  className: l,
                  type: "button",
                  "aria-expanded": u,
                  onClick: m,
                  children: t,
                })),
                (o[5] = u),
                (o[6] = m),
                (o[7] = l),
                (o[8] = t),
                (o[9] = a))
              : (a = o[9]),
            a
          )
        },
      },
    )
  },
  fQ1s(e, l, t) {
    var s = t("niyd"),
      i = t("fo2r"),
      n = t("To5n"),
      a = t("OiCI"),
      r = t("rO8L"),
      o = t("G5p6"),
      d = t("oom3")
    t.d(
      l,
      {},
      {
        x: function () {
          let e,
            l,
            t,
            c = (0, s.c)(7),
            u = (0, n.zy)()
          c[0] !== u.search || c[1] !== u.state
            ? ((e = (0, d.qC)(u.state, u.search).initialHostId ?? "local"),
              (l = (0, o.I)(e)),
              (c[0] = u.search),
              (c[1] = u.state),
              (c[2] = e),
              (c[3] = l))
            : ((e = c[2]), (l = c[3]))
          let m = l,
            h = (0, i.Ul)(a.vh),
            g = !m
          c[4] !== e || c[5] !== g ? ((t = { enabled: g, hostId: e }), (c[4] = e), (c[5] = g), (c[6] = t)) : (t = c[6])
          let f = (0, r.J)(t)
          return m ? null != h : f
        },
      },
    )
  },
  Ekos(e, l, t) {
    var s = t("alUj"),
      i = t("niyd"),
      n = t("JyQW"),
      a = t("nGRg"),
      r = t("zKw6"),
      o = t.n(r),
      d = t("HJEB"),
      c = t("H5Qk"),
      u = t("VsZQ"),
      m = t("Uokk"),
      h = t("ygO2"),
      g = t("HOLv"),
      f = t("poBj"),
      p = t("axh8"),
      k = t("n4fT"),
      x = t("hobO"),
      y = t("vOoA")
    let j = (0, c.YK)({
      installSkill: { id: "skills.recommended.connectSkill", defaultMessage: "Install skill" },
      installed: { id: "skills.recommended.installed", defaultMessage: "Installed" },
    })
    function b(e) {
      let l,
        t,
        n,
        r,
        o = (0, i.c)(13),
        { canInstall: d, installing: c, isInstalled: u, onInstall: f, skill: p } = e,
        k = u || !d || c
      return (
        o[0] !== f || o[1] !== p
          ? ((l = (e) => {
              ;(e.stopPropagation(), f(p, null))
            }),
            (o[0] = f),
            (o[1] = p),
            (o[2] = l))
          : (l = o[2]),
        o[3] !== k
          ? ((t = k ? null : (0, s.jsx)(g.I, { "aria-hidden": !1, asset: a.f })), (o[3] = k), (o[4] = t))
          : (t = o[4]),
        o[5] !== u
          ? ((n = u
              ? (0, s.jsx)(m.A, { ...j.installed })
              : (0, s.jsx)(m.A, { id: "skills.recommended.install", defaultMessage: "Install skill" })),
            (o[5] = u),
            (o[6] = n))
          : (n = o[6]),
        o[7] !== c || o[8] !== k || o[9] !== l || o[10] !== t || o[11] !== n
          ? ((r = (0, s.jsx)("div", {
              className: "flex w-full justify-end",
              children: (0, s.jsxs)(h.$, {
                color: "primary",
                size: "toolbar",
                disabled: k,
                loading: c,
                onClick: l,
                children: [t, n],
              }),
            })),
            (o[7] = c),
            (o[8] = k),
            (o[9] = l),
            (o[10] = t),
            (o[11] = n),
            (o[12] = r))
          : (r = o[12]),
        r
      )
    }
    function S(e) {
      let l,
        t,
        n,
        a,
        r = (0, i.c)(16),
        { skill: o, size: d, basePath: c } = e,
        u = void 0 === d ? "small" : d,
        m = !!o.iconLarge
      if (
        ("small" === u ? (l = 24) : m || (l = 20),
        r[0] !== c ||
          r[1] !== l ||
          r[2] !== m ||
          r[3] !== u ||
          r[4] !== o.description ||
          r[5] !== o.iconLarge ||
          r[6] !== o.iconSmall ||
          r[7] !== o.name)
      ) {
        let e,
          s = (0, p.h)(null, {
            size: u,
            fallbackSize: l,
            fallbackClassName: "text-secondary",
            iconSmall: o.iconSmall,
            iconLarge: o.iconLarge,
            basePath: c,
            alt: o.name,
            fallbackName: o.name,
            fallbackDescription: o.description,
          })
        r[10] !== m || r[11] !== u
          ? ((e = (0, y.a)({ size: u, hasLargeIcon: m, largeFallbackClassName: "h-5 w-5" })),
            (r[10] = m),
            (r[11] = u),
            (r[12] = e))
          : (e = r[12])
        let i = `${e} text-secondary`
        ;((t = s),
          (n = (0, p.d8)(s, i, "text-secondary")),
          (r[0] = c),
          (r[1] = l),
          (r[2] = m),
          (r[3] = u),
          (r[4] = o.description),
          (r[5] = o.iconLarge),
          (r[6] = o.iconSmall),
          (r[7] = o.name),
          (r[8] = t),
          (r[9] = n))
      } else ((t = r[8]), (n = r[9]))
      return (
        r[13] !== t || r[14] !== n
          ? ((a = (0, s.jsx)(t, { ...n })), (r[13] = t), (r[14] = n), (r[15] = a))
          : (a = r[15]),
        a
      )
    }
    t.d(
      l,
      {},
      {
        D: function (e) {
          let l,
            t,
            a,
            r,
            c,
            g,
            p,
            y,
            v = (0, i.c)(37),
            {
              skill: I,
              canInstall: M,
              hostId: w,
              isHighlighted: A,
              isInstalled: P,
              isInstalling: C,
              repoRoot: N,
              onInstall: _,
            } = e,
            L = void 0 !== A && A,
            U = (0, u.A)(),
            E = I.shortDescription && I.shortDescription.length > 0 ? I.shortDescription : I.description
          v[0] !== N || v[1] !== I.repoPath
            ? ((l = (function ({ repoRoot: e, repoPath: l }) {
                if (!e) return null
                let t = l.split("/").join(o().sep),
                  s = o().join(e, t)
                return s.toLowerCase().endsWith(".md") ? s : o().join(s, "SKILL.md")
              })({ repoRoot: N, repoPath: I.repoPath })),
              (v[0] = N),
              (v[1] = I.repoPath),
              (v[2] = l))
            : (l = v[2])
          let R = l
          v[3] !== I.name ? ((t = (0, d.l)(I.name)), (v[3] = I.name), (v[4] = t)) : (t = v[4])
          let D = t,
            F = I.iconLarge ? "large" : "small"
          v[5] !== I || v[6] !== R || v[7] !== F
            ? ((a = (0, s.jsx)(S, { skill: I, size: F, basePath: R })), (v[5] = I), (v[6] = R), (v[7] = F), (v[8] = a))
            : (a = v[8])
          let T = a,
            O = P || !M || C
          v[9] !== U || v[10] !== O || v[11] !== P || v[12] !== C || v[13] !== _ || v[14] !== I
            ? ((r = P
                ? (0, s.jsx)(f.I, {
                    enabledStatusAriaLabel: U.formatMessage(j.installed),
                    isEnabled: !0,
                    isUninstalling: !1,
                    isUpdating: !1,
                  })
                : (0, s.jsx)(n.m, {
                    content: (0, s.jsx)(m.A, { ...j.installSkill }),
                    children: (0, s.jsx)(h.$, {
                      "aria-label": U.formatMessage(j.installSkill),
                      color: "secondary",
                      size: "composer",
                      disabled: O,
                      loading: C,
                      onClick: (e) => {
                        ;(e.stopPropagation(), O || _(I, null))
                      },
                      children: (0, s.jsx)(m.A, { ...j.installSkill }),
                    }),
                  })),
              (v[9] = U),
              (v[10] = O),
              (v[11] = P),
              (v[12] = C),
              (v[13] = _),
              (v[14] = I),
              (v[15] = r))
            : (r = v[15])
          let B = r
          return (
            v[16] !== D ? ((c = (0, s.jsx)(x.Rv, { kind: "Skill", title: D })), (v[16] = D), (v[17] = c)) : (c = v[17]),
            v[18] !== D || v[19] !== w || v[20] !== R
              ? ((g = (e) => {
                  let { isOpen: l } = e
                  return (0, s.jsx)(x.FG, { hostId: w, isOpen: l, skillPath: R, titleText: D })
                }),
                (v[18] = D),
                (v[19] = w),
                (v[20] = R),
                (v[21] = g))
              : (g = v[21]),
            v[22] !== M || v[23] !== P || v[24] !== C || v[25] !== _ || v[26] !== I
              ? ((p = (0, s.jsx)(b, { canInstall: M, installing: C, isInstalled: P, onInstall: _, skill: I })),
                (v[22] = M),
                (v[23] = P),
                (v[24] = C),
                (v[25] = _),
                (v[26] = I),
                (v[27] = p))
              : (p = v[27]),
            v[28] !== B ||
            v[29] !== E ||
            v[30] !== D ||
            v[31] !== L ||
            v[32] !== T ||
            v[33] !== c ||
            v[34] !== g ||
            v[35] !== p
              ? ((y = (0, s.jsx)(k.C, {
                  cardIcon: T,
                  cardTitle: D,
                  cardDescription: E,
                  cardActions: B,
                  isHighlighted: L,
                  modalTitle: c,
                  modalTitleText: D,
                  modalDescription: E,
                  modalBody: g,
                  modalFooter: p,
                })),
                (v[28] = B),
                (v[29] = E),
                (v[30] = D),
                (v[31] = L),
                (v[32] = T),
                (v[33] = c),
                (v[34] = g),
                (v[35] = p),
                (v[36] = y))
              : (y = v[36]),
            y
          )
        },
      },
    )
  },
  UmGt(e, l, t) {
    var s = t("ASxG"),
      i = t("OMIV")
    let n = s.YjP().refine((e) => e.trim().length > 0),
      a = s.Ikc({ skill_markdown_by_id: s.g1P(s.YjP(), s.L5J()).optional() }).catch({ skill_markdown_by_id: {} })
    t.d(
      l,
      {},
      {
        Uu: async function (e, l) {
          var t
          return (
            (t = (function (e) {
              let l = {}
              for (let [t, s] of Object.entries(a.parse(e).skill_markdown_by_id ?? {})) {
                let e = n.safeParse(s)
                e.success && (l[t] = e.data)
              }
              return l
            })(e.get(i.M9)?.getDynamicConfig("1852350085").value)),
            t[l]
          )
        },
      },
    )
  },
  t4SC(e, l, t) {
    var s = t("fo2r"),
      i = t("GaA7"),
      n = t("q77y"),
      a = t("OWtl"),
      r = t("rvFo")
    let o = ["recommendedSkills", "list"],
      d = (0, s.vU)(a.u, (e) => ({
        queryKey: [...o, e],
        enabled: i.appServices?.recommendedSkills != null,
        staleTime: r.D.FIVE_MINUTES,
        refetchOnMount: !0,
        queryFn: ({ signal: l }) => (0, n.P)(c().list({ hostId: e, refresh: !1 }), l),
      }))
    function c() {
      let e = i.appServices?.recommendedSkills
      if (null == e) throw Error("Recommended skills are not supported by this host")
      return e
    }
    t.d(
      l,
      {},
      {
        _R: function (e) {
          return (0, n.P)(c().remove(e))
        },
        ev: d,
        kL: function (e) {
          return (0, n.P)(c().install(e))
        },
        q_: function (e) {
          return (0, n.P)(c().list(e))
        },
        w5: o,
      },
    )
  },
  rJVD(e, l, t) {
    t.d(l, { A: () => V })
    var s = t("alUj"),
      i = t("niyd"),
      n = t("iRMi"),
      a = t("JyQW"),
      r = t("FpYB"),
      o = t("fo2r"),
      d = t("H5Qk"),
      c = t("VsZQ"),
      u = t("Uokk"),
      m = t("YWcr"),
      h = t("TjgH"),
      g = t("ygO2"),
      f = t("MrQ5"),
      p = t("HOLv"),
      k = t("f38C"),
      x = t("SGsN"),
      y = t("F0xz"),
      j = t("B09n"),
      b = t("wwME"),
      S = t("Q8aV"),
      v = t("poBj"),
      I = t("yGJW"),
      M = t("gBBC"),
      w = t("OWtl"),
      A = t("tSEg"),
      P = t("ndjw"),
      C = t("kfGJ"),
      N = t("MQKw"),
      _ = t("axh8"),
      L = t("n4fT"),
      U = t("hobO"),
      E = t("hbRe"),
      R = t("Umiv"),
      D = t("sMz9"),
      F = t("vOoA"),
      T = t("wBBm"),
      O = t("AApV"),
      B = t("Dgwo"),
      H = t("ugfi"),
      z = t("PmQd"),
      Q = t("WFY2"),
      W = t("t4SC")
    let G = (0, d.YK)({
      disableSkill: { id: "skills.card.disableSkill", defaultMessage: "Disable skill" },
      enableSkill: { id: "skills.card.enableSkill", defaultMessage: "Enable skill" },
      enabledStatus: { id: "skills.card.enabledStatus", defaultMessage: "Skill enabled" },
      enableButton: { id: "skills.card.enableButton", defaultMessage: "Enable" },
    })
    function V(e) {
      let l,
        t,
        d,
        _,
        R,
        D,
        F,
        V,
        J,
        Z,
        X,
        ee,
        el,
        et,
        es = (0, i.c)(95),
        {
          cardRef: ei,
          actionLabel: en,
          cardIcon: ea,
          cardIconContainer: er,
          cardIconContainerVariant: eo,
          cardDescriptionPlacement: ed,
          cardTitle: ec,
          hostId: eu,
          hideCardActions: em,
          canPreview: eh,
          isHighlighted: eg,
          presentation: ef,
          skill: ep,
          displayName: ek,
          installedStateAction: ex,
          modalIconShape: ey,
          showModalUninstall: ej,
          toggleOnly: eb,
          scopeBadges: eS,
          onSkillsUpdated: ev,
        } = e,
        eI = void 0 === er || er,
        eM = void 0 !== em && em,
        ew = void 0 === eh || eh,
        eA = void 0 !== eg && eg,
        eP = void 0 === ex ? "check" : ex,
        eC = void 0 === ej || ej,
        eN = void 0 !== eb && eb,
        e_ = (0, o.gh)(w.u),
        eL = (0, o.gh)(A.GD),
        { platform: eU } = (0, b.V)(),
        eE = (0, c.A)(),
        eR = (0, S.p8)(),
        eD = "local" !== (0, C.Qz)(eu).kind,
        eF = ek ?? ep.name
      es[0] !== eF || es[1] !== eu || es[2] !== ev || es[3] !== ep
        ? ((l = { hostId: eu, skill: ep, displayLabel: eF, onSkillsUpdated: ev }),
          (es[0] = eF),
          (es[1] = eu),
          (es[2] = ev),
          (es[3] = ep),
          (es[4] = l))
        : (l = es[4])
      let {
        enabled: eT,
        isUpdating: eO,
        isRemoving: eB,
        setEnabled: eH,
        uninstall: ez,
      } = (function (e) {
        let l,
          t,
          n,
          a,
          r,
          d,
          m,
          h,
          g,
          f,
          p,
          k = (0, i.c)(42),
          { hostId: y, skill: j, displayLabel: b, onSkillsUpdated: S } = e,
          v = (0, o.gh)(w.u),
          I = (0, c.A)(),
          [M, A] = (0, O.useState)(null)
        ;(k[0] !== S || k[1] !== v
          ? ((l = (e) => {
              ;(S?.(e?.success === !0), v.queryClient.invalidateQueries({ queryKey: W.w5 }))
            }),
            (k[0] = S),
            (k[1] = v),
            (k[2] = l))
          : (l = k[2]),
          k[3] !== b || k[4] !== I || k[5] !== v
            ? ((t = (e) => {
                let { success: l } = e
                l
                  ? v
                      .get(x.Id)
                      .success(
                        (0, s.jsx)(u.A, {
                          id: "skills.card.removeSuccess",
                          defaultMessage: "{skillName} skill uninstalled",
                          values: { skillName: (0, s.jsx)("span", { className: "font-medium", children: b }) },
                        }),
                      )
                  : v
                      .get(x.Id)
                      .danger(
                        I.formatMessage({
                          id: "skills.card.removeFailed",
                          defaultMessage: "Failed to uninstall skill",
                        }),
                        { errorAnalytics: { toastId: "skills.card.removeFailed" } },
                      )
              }),
              (k[3] = b),
              (k[4] = I),
              (k[5] = v),
              (k[6] = t))
            : (t = k[6]),
          k[7] !== I || k[8] !== v
            ? ((n = () => {
                v.get(x.Id).danger(
                  I.formatMessage({ id: "skills.card.removeFailed", defaultMessage: "Failed to uninstall skill" }),
                  { errorAnalytics: { toastId: "skills.card.removeFailed" } },
                )
              }),
              (k[7] = I),
              (k[8] = v),
              (k[9] = n))
            : (n = k[9]),
          k[10] !== l || k[11] !== t || k[12] !== n
            ? ((a = { mutationFn: W._R, networkMode: "always", onSettled: l, onSuccess: t, onError: n }),
              (k[10] = l),
              (k[11] = t),
              (k[12] = n),
              (k[13] = a))
            : (a = k[13]))
        let P = (0, T.n)(a)
        ;(k[14] !== y || k[15] !== I || k[16] !== v || k[17] !== j
          ? ((r = async (e) => {
              let { enabled: l } = e,
                t = (0, E.HS)(j) ? j.pluginId : null
              ;((null == t || l) &&
                (await (0, B.V)(v, y).sendRequest(
                  "skills/config/write",
                  j.name.includes(":") ? { name: j.name, enabled: l } : { path: j.path, enabled: l },
                )),
                null != t && (await (0, H.og)(v, I, y, t, l), await (0, z.A)(v.queryClient, { hostId: y })))
            }),
            (k[14] = y),
            (k[15] = I),
            (k[16] = v),
            (k[17] = j),
            (k[18] = r))
          : (r = k[18]),
          k[19] !== b || k[20] !== S || k[21] !== v
            ? ((d = (e, l) => {
                let { enabled: t, restoreKeyboardFocus: i } = l
                S?.(!0, i)
                let n = t
                  ? (0, s.jsx)(u.A, {
                      id: "skills.card.enableSuccess",
                      defaultMessage: "{skillName} skill enabled",
                      values: { skillName: (0, s.jsx)("span", { className: "font-medium", children: b }) },
                    })
                  : (0, s.jsx)(u.A, {
                      id: "skills.card.disableSuccess",
                      defaultMessage: "{skillName} skill disabled",
                      values: { skillName: (0, s.jsx)("span", { className: "font-medium", children: b }) },
                    })
                v.get(x.Id).success(n)
              }),
              (k[19] = b),
              (k[20] = S),
              (k[21] = v),
              (k[22] = d))
            : (d = k[22]),
          k[23] !== I || k[24] !== v
            ? ((m = (e) => {
                ;(A(null),
                  Q.v.error("Failed to update skill enabled state", { safe: {}, sensitive: { error: e } }),
                  v
                    .get(x.Id)
                    .danger(
                      I.formatMessage({
                        id: "skills.card.toggleEnabledError",
                        defaultMessage: "Failed to update skill",
                      }),
                      { errorAnalytics: { toastId: "skills.card.toggleEnabledError" } },
                    ))
              }),
              (k[23] = I),
              (k[24] = v),
              (k[25] = m))
            : (m = k[25]),
          k[26] !== r || k[27] !== d || k[28] !== m
            ? ((h = { mutationFn: r, onSuccess: d, onError: m }), (k[26] = r), (k[27] = d), (k[28] = m), (k[29] = h))
            : (h = k[29]))
        let C = (0, T.n)(h),
          N = null != M && (C.isPending || j.enabled !== M) ? M : j.enabled,
          _ = P.isPending && P.variables?.skillPath === j.path
        return (
          k[30] !== C
            ? ((g = (e, l) => {
                ;(A(e), C.mutate({ enabled: e, restoreKeyboardFocus: l }))
              }),
              (k[30] = C),
              (k[31] = g))
            : (g = k[31]),
          k[32] !== y || k[33] !== P || k[34] !== j
            ? ((f = () => {
                P.mutate({ hostId: y, skillPath: j.path })
              }),
              (k[32] = y),
              (k[33] = P),
              (k[34] = j),
              (k[35] = f))
            : (f = k[35]),
          k[36] !== N || k[37] !== g || k[38] !== f || k[39] !== _ || k[40] !== C.isPending
            ? ((p = { enabled: N, isUpdating: C.isPending, isRemoving: _, setEnabled: g, uninstall: f }),
              (k[36] = N),
              (k[37] = g),
              (k[38] = f),
              (k[39] = _),
              (k[40] = C.isPending),
              (k[41] = p))
            : (p = k[41]),
          p
        )
      })(l)
      es[5] !== ep ? ((t = (0, N.a)(ep)), (es[5] = ep), (es[6] = t)) : (t = es[6])
      let eQ = t
      ;(es[7] !== eT
        ? ((d = eT
            ? null
            : (0, s.jsx)(h.E, {
                variant: "outline",
                children: (0, s.jsx)(u.A, { id: "skills.card.disabledBadge", defaultMessage: "Disabled" }),
              })),
          (es[7] = eT),
          (es[8] = d))
        : (d = es[8]),
        es[9] !== eF || es[10] !== d
          ? ((_ = (0, s.jsx)(U.Rv, { kind: "Skill", title: eF, badge: d })), (es[9] = eF), (es[10] = d), (es[11] = _))
          : (_ = es[11]))
      let eW = _
      es[12] !== ea || es[13] !== ep
        ? ((R = void 0 === ea ? (0, s.jsx)(Y, { skill: ep, size: ep.interface?.iconLarge ? "large" : "small" }) : ea),
          (es[12] = ea),
          (es[13] = ep),
          (es[14] = R))
        : (R = es[14])
      let eG = R,
        eV = !eD && "admin" !== ep.scope && null == ep.pluginId,
        eq = !eT
      es[15] !== eu || es[16] !== eL || es[17] !== ep.path
        ? ((D = () => {
            ;(0, j.openWorkspaceFile)({ scope: eL, path: ep.path, cwd: null, hostId: eu, openInSidePanel: !0 })
          }),
          (es[15] = eu),
          (es[16] = eL),
          (es[17] = ep.path),
          (es[18] = D))
        : (D = es[18])
      let eK = D
      es[19] !== e_ || es[20] !== ep || es[21] !== eR
        ? ((F = () => {
            ;((0, I.yy)(e_, n.CodexSkillTryClicked, {}),
              eR({
                activeProject: (0, M.QO)(e_.get(P.Gt)),
                prefillPrompt: (0, E.Od)(ep),
                prefillPromptOnlyIfEmpty: !0,
                skillMentionForExistingDraft: (0, m.qP)(ep),
                startInSidebar: !0,
              }))
          }),
          (es[19] = e_),
          (es[20] = ep),
          (es[21] = eR),
          (es[22] = F))
        : (F = es[22])
      let e$ = F,
        eY = eT ? G.disableSkill : G.enableSkill
      es[23] !== eT ||
      es[24] !== eK ||
      es[25] !== eM ||
      es[26] !== eu ||
      es[27] !== eE ||
      es[28] !== eD ||
      es[29] !== eO ||
      es[30] !== eY ||
      es[31] !== eU ||
      es[32] !== eL ||
      es[33] !== eH ||
      es[34] !== ep.path
        ? ((V = (e) => {
            let { closePreview: l } = e
            return (0, s.jsxs)("div", {
              className: "flex items-center gap-2",
              children: [
                !eM &&
                  (0, s.jsx)(a.m, {
                    content: (0, s.jsx)(u.A, { ...eY }),
                    children: (0, s.jsx)("div", {
                      className: "flex items-center",
                      children: (0, s.jsx)(y.l, {
                        className: "h-token-button-composer",
                        checked: eT,
                        disabled: eO,
                        ariaLabel: eE.formatMessage(eY),
                        onChange: eH,
                      }),
                    }),
                  }),
                (0, s.jsxs)(f.Ab, {
                  align: "end",
                  contentWidth: "icon",
                  triggerButton: (0, s.jsx)(k.p, {
                    pill: !0,
                    label: eE.formatMessage({ id: "skills.card.moreActions", defaultMessage: "More actions" }),
                  }),
                  children: [
                    (0, s.jsx)(f.ms.Item, {
                      disabled: eD,
                      onSelect: () => {
                        ;(eK(), l())
                      },
                      children: (0, s.jsx)(u.A, { id: "skills.card.open", defaultMessage: "Open" }),
                    }),
                    (0, s.jsxs)(f.ms.Item, {
                      disabled: eD,
                      onSelect: () => {
                        ;(0, j.openWorkspaceFile)({
                          scope: eL,
                          path: ep.path,
                          cwd: null,
                          hostId: eu,
                          target: "fileManager",
                        })
                      },
                      children: [
                        "macOS" === eU &&
                          (0, s.jsx)(u.A, { id: "skills.card.revealInFinder", defaultMessage: "Reveal in Finder" }),
                        "windows" === eU &&
                          (0, s.jsx)(u.A, {
                            id: "skills.card.revealInFileExplorer",
                            defaultMessage: "Reveal in File Explorer",
                          }),
                        "linux" === eU &&
                          (0, s.jsx)(u.A, {
                            id: "skills.card.revealInFileManager",
                            defaultMessage: "Reveal in File Manager",
                          }),
                      ],
                    }),
                    (0, s.jsx)($, { hostId: eu, path: ep.path }),
                  ],
                }),
              ],
            })
          }),
          (es[23] = eT),
          (es[24] = eK),
          (es[25] = eM),
          (es[26] = eu),
          (es[27] = eE),
          (es[28] = eD),
          (es[29] = eO),
          (es[30] = eY),
          (es[31] = eU),
          (es[32] = eL),
          (es[33] = eH),
          (es[34] = ep.path),
          (es[35] = V))
        : (V = es[35])
      let eJ = V,
        eZ = eT ? G.disableSkill : G.enableSkill
      es[36] !== eT || es[37] !== eH
        ? ((J = eT
            ? (e, l) => {
                ;(e.stopPropagation(), eH(!1, l))
              }
            : void 0),
          (es[36] = eT),
          (es[37] = eH),
          (es[38] = J))
        : (J = es[38])
      let eX = J
      es[39] !== eq || es[40] !== eH
        ? ((Z = eq ? () => eH(!0) : void 0), (es[39] = eq), (es[40] = eH), (es[41] = Z))
        : (Z = es[41])
      let e0 = Z,
        e1 = eV ? ez : void 0
      es[42] !== en ||
      es[43] !== ew ||
      es[44] !== eT ||
      es[45] !== eX ||
      es[46] !== e0 ||
      es[47] !== eK ||
      es[48] !== e1 ||
      es[49] !== eM ||
      es[50] !== eP ||
      es[51] !== eE ||
      es[52] !== eD ||
      es[53] !== eB ||
      es[54] !== eO ||
      es[55] !== ef ||
      es[56] !== eH ||
      es[57] !== eZ ||
      es[58] !== eN
        ? ((X = eM
            ? void 0
            : "toggle" === eP
              ? (e) =>
                  (0, s.jsxs)("div", {
                    className: "flex items-center gap-2",
                    children: [
                      en ? (0, s.jsx)("div", { className: "text-sm text-secondary", children: en }) : null,
                      eN || !ew
                        ? null
                        : (0, s.jsx)("div", {
                            className: "invisible opacity-0 group-hover:visible group-hover:opacity-100",
                            children: (0, s.jsxs)(f.Ab, {
                              align: "end",
                              contentWidth: "icon",
                              triggerButton: (0, s.jsx)(k.p, {
                                pill: !0,
                                label: eE.formatMessage({
                                  id: "skills.card.moreActions",
                                  defaultMessage: "More actions",
                                }),
                              }),
                              children: [
                                (0, s.jsx)(f.ms.Item, {
                                  disabled: eD,
                                  onClick: K,
                                  onSelect: eK,
                                  children: (0, s.jsx)(u.A, { id: "skills.card.open", defaultMessage: "Open" }),
                                }),
                                (0, s.jsx)(f.ms.Item, {
                                  onSelect: e,
                                  children: (0, s.jsx)(u.A, { id: "skills.card.details", defaultMessage: "Details" }),
                                }),
                              ],
                            }),
                          }),
                      (0, s.jsx)(a.m, {
                        content: (0, s.jsx)(u.A, { ...eZ }),
                        children: (0, s.jsx)(y.l, {
                          checked: eT,
                          disabled: eO,
                          size: eN && "settings" !== ef ? "sm" : "default",
                          ariaLabel: eE.formatMessage(eZ),
                          onClick: q,
                          onChange: eH,
                        }),
                      }),
                    ],
                  })
              : "menu" === eP
                ? (0, s.jsx)(v.I, {
                    disableMenuLabel: (0, s.jsx)(u.A, { id: "skills.card.disableMenuItem", defaultMessage: "Disable" }),
                    enableButtonLabel: (0, s.jsx)(u.A, { ...G.enableButton }),
                    enabledStatusAriaLabel: eE.formatMessage(G.enabledStatus),
                    isEnabled: eT,
                    isUninstalling: eB,
                    isUpdating: eO,
                    menuLabel: eE.formatMessage({ id: "skills.card.actionsMenu", defaultMessage: "Skill actions" }),
                    onDisable: eX,
                    onEnable: e0,
                    onUninstall: e1,
                    uninstallMenuLabel: (0, s.jsx)(u.A, {
                      id: "skills.card.uninstallMenuItem",
                      defaultMessage: "Uninstall",
                    }),
                  })
                : (0, s.jsx)(v.I, {
                    enabledStatusAriaLabel: eE.formatMessage(G.enabledStatus),
                    isEnabled: eT,
                    isUninstalling: eB,
                    isUpdating: eO,
                  })),
          (es[42] = en),
          (es[43] = ew),
          (es[44] = eT),
          (es[45] = eX),
          (es[46] = e0),
          (es[47] = eK),
          (es[48] = e1),
          (es[49] = eM),
          (es[50] = eP),
          (es[51] = eE),
          (es[52] = eD),
          (es[53] = eB),
          (es[54] = eO),
          (es[55] = ef),
          (es[56] = eH),
          (es[57] = eZ),
          (es[58] = eN),
          (es[59] = X))
        : (X = es[59])
      let e2 = X,
        e3 = ec ?? eF,
        e5 = "settings" === ef ? ep.description : eQ
      return (
        es[60] !== eF || es[61] !== eu || es[62] !== ef || es[63] !== ep.path
          ? ((ee = (e) => {
              let { isOpen: l } = e
              return (0, s.jsx)(U.FG, {
                hostId: eu,
                isOpen: l,
                skillPath: ep.path,
                titleText: eF,
                presentation: "settings" === ef ? "contents" : "preview",
              })
            }),
            (es[60] = eF),
            (es[61] = eu),
            (es[62] = ef),
            (es[63] = ep.path),
            (es[64] = ee))
          : (ee = es[64]),
        es[65] !== eV ||
        es[66] !== eT ||
        es[67] !== e$ ||
        es[68] !== eB ||
        es[69] !== eO ||
        es[70] !== eC ||
        es[71] !== ez
          ? ((el = (e) => {
              let { closePreview: l } = e
              return (0, s.jsxs)(s.Fragment, {
                children: [
                  eV && eC
                    ? (0, s.jsx)(g.$, {
                        className: "me-auto",
                        radius: "full",
                        color: "danger",
                        size: "toolbar",
                        disabled: eB,
                        onClick: () => {
                          ;(ez(), l())
                        },
                        children: (0, s.jsx)(u.A, { id: "skills.card.uninstall", defaultMessage: "Uninstall" }),
                      })
                    : null,
                  (0, s.jsxs)(g.$, {
                    radius: "full",
                    color: "primary",
                    size: "toolbar",
                    disabled: !eT || eO,
                    onClick: e$,
                    children: [
                      (0, s.jsx)(p.I, { "aria-hidden": !1, asset: r.Z }),
                      (0, s.jsx)(u.A, { id: "skills.card.try", defaultMessage: "Try now" }),
                    ],
                  }),
                ],
              })
            }),
            (es[65] = eV),
            (es[66] = eT),
            (es[67] = e$),
            (es[68] = eB),
            (es[69] = eO),
            (es[70] = eC),
            (es[71] = ez),
            (es[72] = el))
          : (el = es[72]),
        es[73] !== e2 ||
        es[74] !== ew ||
        es[75] !== ed ||
        es[76] !== eI ||
        es[77] !== eo ||
        es[78] !== ei ||
        es[79] !== eQ ||
        es[80] !== eF ||
        es[81] !== eq ||
        es[82] !== eA ||
        es[83] !== eJ ||
        es[84] !== ey ||
        es[85] !== ef ||
        es[86] !== eS ||
        es[87] !== ep.name ||
        es[88] !== eG ||
        es[89] !== e3 ||
        es[90] !== e5 ||
        es[91] !== ee ||
        es[92] !== el ||
        es[93] !== eW
          ? ((et = (0, s.jsx)(L.C, {
              cardRef: ei,
              canPreview: ew,
              cardIcon: eG,
              cardIconContainer: eI,
              cardIconContainerVariant: eo,
              cardTitle: e3,
              cardDescription: eQ,
              cardDescriptionPlacement: ed,
              cardBadges: eS,
              cardActions: e2,
              isHighlighted: eA,
              isContentDimmed: eq,
              presentation: ef,
              modalIconShape: ey,
              modalTitle: eW,
              modalTitleText: eF,
              modalName: ep.name,
              modalHeaderActions: eJ,
              modalDescription: e5,
              modalBody: ee,
              modalFooter: el,
            })),
            (es[73] = e2),
            (es[74] = ew),
            (es[75] = ed),
            (es[76] = eI),
            (es[77] = eo),
            (es[78] = ei),
            (es[79] = eQ),
            (es[80] = eF),
            (es[81] = eq),
            (es[82] = eA),
            (es[83] = eJ),
            (es[84] = ey),
            (es[85] = ef),
            (es[86] = eS),
            (es[87] = ep.name),
            (es[88] = eG),
            (es[89] = e3),
            (es[90] = e5),
            (es[91] = ee),
            (es[92] = el),
            (es[93] = eW),
            (es[94] = et))
          : (et = es[94]),
        et
      )
    }
    function q(e) {
      e.stopPropagation()
    }
    function K(e) {
      return e.stopPropagation()
    }
    function $(e) {
      let l,
        t,
        n,
        a,
        r = (0, i.c)(10),
        { hostId: d, path: c } = e,
        m = (0, o.gh)(w.u)
      r[0] !== d || r[1] !== c ? ((l = { hostId: d, path: c }), (r[0] = d), (r[1] = c), (r[2] = l)) : (l = r[2])
      let { contents: h, error: g } = (0, R.q)(l),
        p = void 0 === h || null != g
      return (
        r[3] !== h || r[4] !== m
          ? ((t = () => {
              void 0 !== h &&
                (0, D.lW)(h).then((e) => {
                  e &&
                    m
                      .get(x.Id)
                      .success(
                        (0, s.jsx)(u.A, { id: "skills.card.copiedSkillMarkdown", defaultMessage: "Copied SKILL.md" }),
                      )
                })
            }),
            (r[3] = h),
            (r[4] = m),
            (r[5] = t))
          : (t = r[5]),
        r[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, s.jsx)(u.A, { id: "skills.card.copySkillMarkdown", defaultMessage: "Copy Markdown" })),
            (r[6] = n))
          : (n = r[6]),
        r[7] !== p || r[8] !== t
          ? ((a = (0, s.jsx)(f.ms.Item, { disabled: p, onSelect: t, children: n })), (r[7] = p), (r[8] = t), (r[9] = a))
          : (a = r[9]),
        a
      )
    }
    function Y(e) {
      let l,
        t,
        n,
        a,
        r = (0, i.c)(12),
        { skill: o, size: d } = e,
        c = void 0 === d ? "small" : d,
        u = !!o.interface?.iconLarge
      if (("small" === c ? (l = 24) : u || (l = 20), r[0] !== l || r[1] !== u || r[2] !== c || r[3] !== o)) {
        let e,
          s = (0, _.h)(o, { size: c, fallbackSize: l, fallbackClassName: "text-secondary" })
        r[6] !== u || r[7] !== c
          ? ((e = (0, F.a)({ size: c, hasLargeIcon: u, largeFallbackClassName: "h-5 w-5" })),
            (r[6] = u),
            (r[7] = c),
            (r[8] = e))
          : (e = r[8])
        let i = `${e} text-secondary`
        ;((t = s),
          (n = (0, _.d8)(s, i, "text-secondary")),
          (r[0] = l),
          (r[1] = u),
          (r[2] = c),
          (r[3] = o),
          (r[4] = t),
          (r[5] = n))
      } else ((t = r[4]), (n = r[5]))
      return (
        r[9] !== t || r[10] !== n ? ((a = (0, s.jsx)(t, { ...n })), (r[9] = t), (r[10] = n), (r[11] = a)) : (a = r[11]),
        a
      )
    }
  },
  n4fT(e, l, t) {
    var s = t("alUj"),
      i = t("niyd"),
      n = t("on57"),
      a = t("AApV"),
      r = t("To5n"),
      o = t("aEel"),
      d = t("bVeK"),
      c = t("AWNZ"),
      u = t("NDgp"),
      m = t("TZ2Y"),
      h = t("hobO")
    t.d(
      l,
      {},
      {
        C: function (e) {
          let l,
            t,
            g,
            f,
            p,
            k,
            x,
            y,
            j,
            b,
            S,
            v = (0, i.c)(55),
            {
              cardRef: I,
              cardIcon: M,
              cardIconContainer: w,
              cardIconContainerVariant: A,
              cardTitle: P,
              cardDescription: C,
              cardDescriptionPlacement: N,
              cardBadges: _,
              cardActions: L,
              canPreview: U,
              isHighlighted: E,
              isContentDimmed: R,
              presentation: D,
              modalIconShape: F,
              modalTitle: T,
              modalTitleText: O,
              modalName: B,
              modalHeaderActions: H,
              modalDescription: z,
              modalBody: Q,
              modalFooter: W,
            } = e,
            G = void 0 === U || U,
            { pluginId: V } = (0, r.g)(),
            [q, K] = (0, a.useState)(!1)
          v[0] !== G ? ((l = () => K(G)), (v[0] = G), (v[1] = l)) : (l = v[1])
          let $ = l
          v[2] === Symbol.for("react.memo_cache_sentinel") ? ((t = () => K(!1)), (v[2] = t)) : (t = v[2])
          let Y = t
          v[3] !== L || v[4] !== $
            ? ((g = "function" == typeof L ? L($) : L), (v[3] = L), (v[4] = $), (v[5] = g))
            : (g = v[5])
          let J = g
          v[6] !== C || v[7] !== P
            ? ((f = { label: P, description: C }), (v[6] = C), (v[7] = P), (v[8] = f))
            : (f = v[8])
          let Z = f
          if ("settings" === D && !G) {
            let e
            return (
              v[9] !== J || v[10] !== Z
                ? ((e = (0, s.jsx)(c.ic, { ...Z, control: J })), (v[9] = J), (v[10] = Z), (v[11] = e))
                : (e = v[11]),
              e
            )
          }
          let X = G && q,
            ee = M ?? null
          ;(v[12] !== H ? ((p = H?.({ closePreview: Y })), (v[12] = H), (v[13] = p)) : (p = v[13]),
            v[14] !== W
              ? ((k = "function" == typeof W ? W({ closePreview: Y }) : W), (v[14] = W), (v[15] = k))
              : (k = v[15]),
            v[16] !== X || v[17] !== Q
              ? ((x = "function" == typeof Q ? Q({ isOpen: X }) : Q), (v[16] = X), (v[17] = Q), (v[18] = x))
              : (x = v[18]),
            v[19] !== X || v[20] !== z || v[21] !== T || v[22] !== ee || v[23] !== p || v[24] !== k || v[25] !== x
              ? ((y = {
                  icon: ee,
                  title: T,
                  description: z,
                  isOpen: X,
                  onOpenChange: K,
                  headerActions: p,
                  footer: k,
                  children: x,
                }),
                (v[19] = X),
                (v[20] = z),
                (v[21] = T),
                (v[22] = ee),
                (v[23] = p),
                (v[24] = k),
                (v[25] = x),
                (v[26] = y))
              : (y = v[26]))
          let el = y
          return (
            v[27] !== J ||
            v[28] !== G ||
            v[29] !== L ||
            v[30] !== _ ||
            v[31] !== C ||
            v[32] !== N ||
            v[33] !== M ||
            v[34] !== w ||
            v[35] !== A ||
            v[36] !== I ||
            v[37] !== P ||
            v[38] !== R ||
            v[39] !== E ||
            v[40] !== $ ||
            v[41] !== D ||
            v[42] !== Z
              ? ((j =
                  "settings" === D
                    ? (0, s.jsx)(c.kG, {
                        edgeRounding: "surface",
                        ...Z,
                        trailing: (0, s.jsx)(d.uM3, {}),
                        actionsPlacement: "before-trailing",
                        actions: J,
                        onClick: $,
                      })
                    : (0, s.jsx)(o.D, {
                        ref: I,
                        className: (0, n.A)(
                          "justify-center text-base select-none",
                          "card" === D ? "p-4" : "border-none",
                          null != L && "group",
                        ),
                        contentClassName: (0, n.A)(R && "opacity-60"),
                        icon: M,
                        iconContainer: w,
                        iconContainerVariant: A,
                        title: P,
                        description: C,
                        descriptionClassName: "line-clamp-1 text-codex-description",
                        descriptionPlacement: N,
                        badges: _,
                        isHighlighted: E,
                        presentation: D,
                        actions: J,
                        actionsPlacement: "center",
                        onClick: G ? $ : void 0,
                      })),
                (v[27] = J),
                (v[28] = G),
                (v[29] = L),
                (v[30] = _),
                (v[31] = C),
                (v[32] = N),
                (v[33] = M),
                (v[34] = w),
                (v[35] = A),
                (v[36] = I),
                (v[37] = P),
                (v[38] = R),
                (v[39] = E),
                (v[40] = $),
                (v[41] = D),
                (v[42] = Z),
                (v[43] = j))
              : (j = v[43]),
            v[44] !== F || v[45] !== B || v[46] !== el || v[47] !== T || v[48] !== O || v[49] !== V || v[50] !== D
              ? ((b =
                  "settings" === D
                    ? (0, s.jsx)(m.P, { ...el, name: B, title: O ?? T })
                    : (0, s.jsx)(h.d5, {
                        ...el,
                        onFocus: (e) => {
                          let { currentTarget: l } = e
                          null != V && null != B && u.I.set(l, Y)
                        },
                        iconShape: F,
                        titleText: O,
                      })),
                (v[44] = F),
                (v[45] = B),
                (v[46] = el),
                (v[47] = T),
                (v[48] = O),
                (v[49] = V),
                (v[50] = D),
                (v[51] = b))
              : (b = v[51]),
            v[52] !== j || v[53] !== b
              ? ((S = (0, s.jsxs)(s.Fragment, { children: [j, b] })), (v[52] = j), (v[53] = b), (v[54] = S))
              : (S = v[54]),
            S
          )
        },
      },
    )
  },
  r3GD(e, l, t) {
    t.d(l, { SkillsPage: () => ec })
    var s = t("alUj"),
      i = t("niyd"),
      n = t("SIRb"),
      a = t("iRMi"),
      r = t("PQcP"),
      o = t("nGRg"),
      d = t("fo2r"),
      c = t("AApV"),
      u = t("VsZQ"),
      m = t("Uokk"),
      h = t("To5n"),
      g = t("oYYx"),
      f = t("OAko"),
      p = t("bq7F"),
      k = t("aTcy"),
      x = t("ygO2"),
      y = t("HOLv"),
      j = t("FrrB"),
      b = t("BB37"),
      S = t("okCa"),
      v = t("Q8aV"),
      I = t("v4LA"),
      M = t("DNvf"),
      w = t("yGJW"),
      A = t("B81s"),
      P = t("kx7U"),
      C = t("OWtl"),
      N = t("bXA4"),
      _ = t("pO0d"),
      L = t("IXY8"),
      U = t("odCE"),
      E = t("kfGJ"),
      R = t("khOd"),
      D = t("kEV3"),
      F = t("MQKw"),
      T = t("xAYF"),
      O = t("f22a"),
      B = t("oom3"),
      H = t("Ekos"),
      z = t("rJVD"),
      Q = t("hbRe"),
      W = t("XvU9"),
      G = t("NVRI"),
      V = t("kpIY")
    function q() {}
    var K = t("FgWs"),
      $ = t("fQ1s"),
      Y = t("g5cM"),
      J = t("on57"),
      Z = t("YhpF"),
      X = t("GKsW"),
      ee = t("tO3J"),
      el = t("xhdJ"),
      et = t("pasN"),
      es = t("wCJm"),
      ei = t("funJ")
    function en(e) {
      let l,
        t,
        n,
        a,
        r,
        o,
        g,
        f,
        k,
        x,
        y,
        j,
        S,
        v,
        I,
        M,
        w,
        A,
        P,
        N,
        _,
        L = (0, i.c)(59),
        { hostId: U, browseTabs: F } = e,
        H = (0, d.gh)(C.u),
        z = (0, d.Ul)(R.GB),
        Q = (0, u.A)(),
        G = (0, h.zy)(),
        V = (0, d.Ul)(et.lP)
      L[0] !== G.state ? ((l = (0, B.qC)(G.state)), (L[0] = G.state), (L[1] = l)) : (l = L[1])
      let q = l
      L[2] !== G.search || L[3] !== q
        ? ((t = (0, B.a5)(G.search) ?? q.initialSearchQuery ?? ""), (L[2] = G.search), (L[3] = q), (L[4] = t))
        : (t = L[4])
      let [K, $] = (0, c.useState)(t),
        [Y, en] = (0, c.useState)(0),
        [ec, eu] = (0, c.useState)(null),
        em = (0, c.useRef)(null),
        eh = (0, c.useRef)(null),
        eg = U === E.fI
      L[5] !== eg ? ((n = { enabled: eg }), (L[5] = eg), (L[6] = n)) : (n = L[6])
      let ef = (0, d.Ul)(p.$g, n),
        {
          forceReloadSkills: ep,
          installedSkillMatchKeys: ek,
          isLoading: ex,
          markSkillsUpdated: ey,
          skills: ej,
          workspaceRoots: eb,
        } = (0, W.Cy)(U, "standalone"),
        { canInstallRecommendedSkills: eS, defaultRecommendedRepoRoot: ev } = (0, W.p1)(U),
        { errorMessage: eI, isLoading: eM, repoRoot: ew, skills: eA } = (0, W.Jc)(ev, U, eS)
      ;(L[7] !== G.key || L[8] !== H
        ? ((a = () => {
            H.set(T.yb, G.key, !0)
          }),
          (L[7] = G.key),
          (L[8] = H),
          (L[9] = a))
        : (a = L[9]),
        L[10] !== ep || L[11] !== U || L[12] !== a
          ? ((r = { forceReloadSkills: ep, hostId: U, onInstalled: a }),
            (L[10] = ep),
            (L[11] = U),
            (L[12] = a),
            (L[13] = r))
          : (r = L[13]))
      let {
        clearInstalledRecommendedSkills: eP,
        installRecommendedSkill: eC,
        installedRecommendedSkillIds: eN,
        installingSkillId: e_,
      } = (0, W.zS)(r)
      L[14] !== Q ? ((o = (0, B.NP)(Q, "skills")), (L[14] = Q), (L[15] = o)) : (o = L[15])
      let eL = o,
        eU = K.trim().toLowerCase(),
        eE = eU.length > 0,
        eR = (0, O.sq)({ skills: ej, query: eU }),
        eD = (0, O.TI)({ query: eU, suggestions: U === E.fI ? ef : null }),
        eF = eE ? (0, O.Pg)({ skills: eA, query: eU }) : (0, O.NZ)(eA),
        eT = (0, O.EH)({ installedRecommendedSkillIds: eN, installedSkillMatchKeys: ek, skills: eF }),
        eO = (0, O.Qd)({ installedSkills: eR, recommendedSkills: eT }),
        eB = eE
          ? []
          : (function ({ intl: e, roots: l, skillEntries: t }) {
              let s = new Map()
              for (let i of t) {
                let t = (0, D.IG)({ skill: i.skill, roots: l, intl: e }),
                  n = s.get(t)
                if (null == n) {
                  s.set(t, { id: `skills-installed-${t}`, title: t, skillEntries: [i] })
                  continue
                }
                n.skillEntries.push(i)
              }
              return Array.from(s.values())
            })({ intl: Q, roots: eb, skillEntries: eO }),
        eH = eE ? [...eD.map(ed), ...eO.map(eo), ...eT.map(er)] : [],
        ez = 0 === eH.length ? null : Math.min(Y, eH.length - 1),
        eQ = null == ez ? null : (eH[ez] ?? null),
        eW = ex || eO.length > 0,
        eG = eM || null != eI || eT.length > 0
      L[16] !== eW || L[17] !== Q
        ? ((g = eW
            ? {
                id: "skills-installed",
                title: Q.formatMessage({ id: "skills.appsPage.section.installedSkills", defaultMessage: "My Skills" }),
              }
            : null),
          (L[16] = eW),
          (L[17] = Q),
          (L[18] = g))
        : (g = L[18])
      let eV = g,
        eq = eG
          ? {
              id: "skills-recommended",
              title: Q.formatMessage({
                id: "skills.appsPage.section.recommendedSkills",
                defaultMessage: "Recommended",
              }),
            }
          : null,
        eK = [...eB.map(ea), ...(null != eq ? [eq] : [])],
        e$ = eK.some((e) => e.id === ec) ? ec : (eK[0]?.id ?? null)
      L[19] === Symbol.for("react.memo_cache_sentinel")
        ? ((f = (e) => {
            ;($(e), en(0))
          }),
          (L[19] = f))
        : (f = L[19])
      let eY = f
      L[20] === Symbol.for("react.memo_cache_sentinel")
        ? ((k = () => {
            window.requestAnimationFrame(() => {
              eh.current?.querySelector("[data-search-result-active='true']")?.scrollIntoView({ block: "nearest" })
            })
          }),
          (L[20] = k))
        : (k = L[20])
      let eJ = k,
        eZ = (e) => {
          if (eE && 0 !== eH.length) {
            if ("ArrowDown" === e.key) {
              ;(e.preventDefault(), en(Math.min((ez ?? 0) + 1, eH.length - 1)), eJ())
              return
            }
            if ("ArrowUp" === e.key) {
              ;(e.preventDefault(), en(Math.max((ez ?? 0) - 1, 0)), eJ())
              return
            }
            if ("Enter" === e.key) {
              let l = eh.current?.querySelector("[data-search-result-active='true']")
              l instanceof HTMLElement && (e.preventDefault(), l.click())
            }
          }
        }
      ;(L[21] === Symbol.for("react.memo_cache_sentinel")
        ? ((x = {
            accelerator: "CmdOrCtrl+F",
            enabled: !0,
            capture: !1,
            ignoreWithin: "input, textarea, select, [contenteditable]:not([contenteditable=false])",
            onKeyDown(e) {
              null != em.current && (e.preventDefault(), em.current.focus())
            },
          }),
          (L[21] = x))
        : (x = L[21]),
        (0, ee.EE)(x),
        L[22] !== V
          ? ((y =
              "codex" === V
                ? (0, s.jsx)(m.A, {
                    id: "skills.appsPage.browseIntro.codexSkillsSubtitle",
                    defaultMessage: "Extend Codex with task-specific skills",
                  })
                : (0, s.jsx)(m.A, {
                    id: "skills.appsPage.browseIntro.skillsSubtitle",
                    defaultMessage: "Extend ChatGPT with task-specific skills",
                  })),
            (L[22] = V),
            (L[23] = y))
          : (y = L[23]))
      let eX = y,
        e0 = b.P
      ;(L[24] !== Q
        ? ((j = Q.formatMessage({ id: "skills.appsPage.browseIntro.skillsTitle", defaultMessage: "Skills" })),
          (L[24] = Q),
          (L[25] = j))
        : (j = L[25]),
        L[26] !== j ? ((S = (0, s.jsx)(X.Q, { title: j })), (L[26] = j), (L[27] = S)) : (S = L[27]))
      let e1 = Z.l,
        e2 = z ? "pt-2" : void 0
      L[28] === Symbol.for("react.memo_cache_sentinel")
        ? ((v = (0, s.jsx)(el.E, { browseTab: "skills" })), (L[28] = v))
        : (v = L[28])
      let e3 = eE ? void 0 : F
      ;(L[29] !== z || L[30] !== U
        ? ((I = z ? void 0 : (0, s.jsx)(es.d, { browseTab: "skills", hostId: U })),
          (L[29] = z),
          (L[30] = U),
          (L[31] = I))
        : (I = L[31]),
        L[32] !== F
          ? ((M =
              null != F
                ? (0, s.jsx)(m.A, { id: "skills.appsPage.browseIntro.title", defaultMessage: "Plugins" })
                : (0, s.jsx)(m.A, { id: "skills.appsPage.browseIntro.skillsTitle", defaultMessage: "Skills" })),
            (L[32] = F),
            (L[33] = M))
          : (M = L[33]))
      let e5 = null == F ? eX : void 0
      L[34] !== eZ || L[35] !== K || L[36] !== eL.searchLabel || L[37] !== eL.searchPlaceholder
        ? ((w = {
            id: "plugins-page-search",
            inputRef: em,
            label: eL.searchLabel,
            onKeyDown: eZ,
            onSearchQueryChange: eY,
            placeholder: eL.searchPlaceholder,
            searchQuery: K,
          }),
          (L[34] = eZ),
          (L[35] = K),
          (L[36] = eL.searchLabel),
          (L[37] = eL.searchPlaceholder),
          (L[38] = w))
        : (w = L[38])
      let e4 = !eE && "flex-1"
      L[39] !== e4 ? ((A = (0, J.A)("flex min-h-0 flex-col", e4)), (L[39] = e4), (L[40] = A)) : (A = L[40])
      let e7 =
        !eE || eH.length > 0
          ? (0, s.jsx)(ei.Z, {
              canInstallRecommendedSkills: eS,
              errorMessage: eI,
              hostId: U,
              highlightedInstalledSkillPath: eQ?.startsWith("installed-skill:") ? eQ.slice(16) : null,
              highlightedRecommendedSkillId: eQ?.startsWith("recommended-skill:") ? eQ.slice(18) : null,
              highlightedSuggestedSkillId: eQ?.startsWith("suggested-skill:") ? eQ.slice(16) : null,
              installedSkillGroups: eB,
              installedStateAction: "check",
              installedSection: eV,
              installedRecommendedSkillIds: eN,
              installedSkills: eO,
              installedSkillsForRecommendedActions: ej,
              installingSkillId: e_,
              isLoadingInstalledSkills: ex,
              isLoadingRecommendedSkills: eM,
              onInstallRecommendedSkill: eC,
              onInstalledRecommendedSkillUpdated: () => {
                ;(eP(), ey())
              },
              onSelectSection: eu,
              onSkillsUpdated: ey,
              recommendedRepoRoot: ew,
              recommendedSection: eq,
              recommendedSkills: eT,
              roots: eb,
              selectedSectionId: e$,
              suggestedSkills: eD,
              searchResultsTitle: eE
                ? (0, s.jsx)(m.A, { id: "skills.appsPage.skillsFilter.all", defaultMessage: "Skills" })
                : void 0,
            })
          : (0, s.jsx)("div", {
              className: "text-base text-secondary",
              children: (0, s.jsx)(m.A, { id: "skills.appsPage.empty.skills", defaultMessage: "No skills found" }),
            })
      return (
        L[41] !== A || L[42] !== e7
          ? ((P = (0, s.jsx)("div", { className: A, children: e7 })), (L[41] = A), (L[42] = e7), (L[43] = P))
          : (P = L[43]),
        L[44] !== e1 ||
        L[45] !== z ||
        L[46] !== e2 ||
        L[47] !== v ||
        L[48] !== e3 ||
        L[49] !== I ||
        L[50] !== M ||
        L[51] !== e5 ||
        L[52] !== w ||
        L[53] !== P
          ? ((N = (0, s.jsx)(e1, {
              contentClassName: e2,
              wrapActionsAtNarrowWidth: z,
              headerAction: v,
              navigation: e3,
              pageActions: I,
              scrollContainerRef: eh,
              title: M,
              subtitle: e5,
              search: w,
              children: P,
            })),
            (L[44] = e1),
            (L[45] = z),
            (L[46] = e2),
            (L[47] = v),
            (L[48] = e3),
            (L[49] = I),
            (L[50] = M),
            (L[51] = e5),
            (L[52] = w),
            (L[53] = P),
            (L[54] = N))
          : (N = L[54]),
        L[55] !== e0 || L[56] !== S || L[57] !== N
          ? ((_ = (0, s.jsxs)(e0, { className: "flex h-full w-full flex-1 flex-col gap-8", children: [S, N] })),
            (L[55] = e0),
            (L[56] = S),
            (L[57] = N),
            (L[58] = _))
          : (_ = L[58]),
        _
      )
    }
    function ea(e) {
      return { id: e.id, title: e.title }
    }
    function er(e) {
      return `recommended-skill:${e.id}`
    }
    function eo(e) {
      let { skill: l } = e
      return `installed-skill:${l.path}`
    }
    function ed(e) {
      return `suggested-skill:${e.id}`
    }
    function ec() {
      let e,
        l = (0, i.c)(1)
      return (
        l[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsxs)(s.Fragment, {
              children: [null, (0, s.jsx)(s.Fragment, { children: (0, s.jsx)(eu, {}) })],
            })),
            (l[0] = e))
          : (e = l[0]),
        e
      )
    }
    function eu() {
      let e,
        l,
        t = (0, i.c)(5),
        n = (0, h.zy)(),
        a = (0, $.x)()
      t[0] !== n.search ? ((e = (0, B.a5)(n.search)), (t[0] = n.search), (t[1] = e)) : (e = t[1])
      let r = e
      if (a) {
        let e
        return (
          t[2] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, s.jsx)(em, {})), (t[2] = e)) : (e = t[2]),
          e
        )
      }
      return (t[3] !== r ? ((l = (0, s.jsx)(eg, { initialSearchQuery: r })), (t[3] = r), (t[4] = l)) : (l = t[4]), l)
    }
    function em() {
      let e,
        l,
        t,
        n,
        a,
        r,
        o,
        c,
        u = (0, i.c)(31),
        m = (0, d.gh)(C.u),
        f = (0, d.Ul)(R.GB),
        p = (0, h.zy)()
      u[0] !== p.search || u[1] !== p.state
        ? ((e = (0, B.qC)(p.state, p.search)), (u[0] = p.search), (u[1] = p.state), (u[2] = e))
        : (e = u[2])
      let k = e,
        x = (0, d._U)(T.Mi, p.key),
        y = null == x && "skills" === k.initialTab ? "skills" : "plugins"
      u[3] !== y || u[4] !== p.key
        ? ((l = { historyKey: p.key, initialTab: y }), (u[3] = y), (u[4] = p.key), (u[5] = l))
        : (l = u[5])
      let j = (0, d._U)(T._r, l),
        b = x?.selectedHostId ?? k.initialHostId ?? E.fI
      u[6] !== b || u[7] !== p.key
        ? ((t = { historyKey: p.key, initialHostId: b }), (u[6] = b), (u[7] = p.key), (u[8] = t))
        : (t = u[8])
      let S = (0, d._U)(T.ff, t),
        v = (0, d.Ul)(P.u8) ?? [],
        I = (0, g.g)(v),
        w = (0, d.Ul)(A.$D)
      u[9] !== I || u[10] !== w || u[11] !== S
        ? ((n = (0, T.GB)(S, I, w)), (u[9] = I), (u[10] = w), (u[11] = S), (u[12] = n))
        : (n = u[12])
      let N = n,
        _ = "/skills" === p.pathname ? "skills" : "plugins",
        L = f ? _ : j
      u[13] !== L || u[14] !== f || u[15] !== y || u[16] !== p.key || u[17] !== m || u[18] !== N
        ? ((a = f
            ? void 0
            : (0, s.jsx)(Y.C, {
                currentBrowseTab: L,
                hostId: N,
                onBrowseTabSelect: (e) => {
                  m.set(T._r, { historyKey: p.key, initialTab: y }, e)
                },
              })),
          (u[13] = L),
          (u[14] = f),
          (u[15] = y),
          (u[16] = p.key),
          (u[17] = m),
          (u[18] = N),
          (u[19] = a))
        : (a = u[19])
      let U = a
      return (
        u[20] !== L || u[21] !== N
          ? ((r = "skills" === L && N === E.fI ? (0, s.jsx)(eh, {}) : null), (u[20] = L), (u[21] = N), (u[22] = r))
          : (r = u[22]),
        u[23] !== L || u[24] !== U || u[25] !== N
          ? ((o = "skills" === L ? (0, s.jsx)(en, { hostId: N, browseTabs: U }) : (0, s.jsx)(M.p, { browseTabs: U })),
            (u[23] = L),
            (u[24] = U),
            (u[25] = N),
            (u[26] = o))
          : (o = u[26]),
        u[27] !== N || u[28] !== r || u[29] !== o
          ? ((c = (0, s.jsxs)("div", { className: "flex h-full min-h-0 flex-col", children: [r, o] }, N)),
            (u[27] = N),
            (u[28] = r),
            (u[29] = o),
            (u[30] = c))
          : (c = u[30]),
        c
      )
    }
    function eh() {
      return (0, d.Ul)(p.tr)
    }
    function eg(e) {
      let l,
        t,
        n,
        p,
        k,
        j,
        I,
        M,
        U,
        R,
        O,
        B,
        H,
        z,
        $,
        Y,
        J,
        Z,
        X,
        ee,
        el,
        et,
        es,
        ei,
        en,
        ea,
        er,
        eo,
        ed,
        ec,
        eu,
        em,
        eh,
        eg,
        ek,
        ej = (0, i.c)(102),
        { initialSearchQuery: eS } = e,
        ev = (0, d.gh)(C.u),
        eI = "/settings/skills-settings" === (0, h.zy)().pathname,
        eM = (0, u.A)(),
        { data: ew } = (0, f.YL)(),
        eA = (0, v.p8)(),
        eP = (0, d.Ul)(P.u8),
        eC = (0, g.g)(eP),
        [eN, e_] = (0, c.useState)(E.fI),
        eL = (0, d.Ul)(A.$D)
      ej[0] !== eC || ej[1] !== eL || ej[2] !== eN
        ? ((l = (0, T.GB)(eN, eC, eL)), (ej[0] = eC), (ej[1] = eL), (ej[2] = eN), (ej[3] = l))
        : (l = ej[3])
      let eU = l,
        [eE, eR] = (0, c.useState)(null),
        [eD, eF] = (0, c.useState)(null)
      ej[4] !== eD || ej[5] !== eE
        ? ((t = { container: eE, target: eD }), (ej[4] = eD), (ej[5] = eE), (ej[6] = t))
        : (t = ej[6])
      let eT = (function (e) {
          let l,
            t,
            s = (0, i.c)(6),
            { container: n, target: a } = e
          s[0] !== n || s[1] !== a
            ? ((l = (e) => {
                if (!n || !a) return q
                let l = () => {
                  e()
                }
                n.addEventListener("scroll", l, { passive: !0 })
                let t = "u" < typeof ResizeObserver ? null : new ResizeObserver(l)
                return (
                  t && (t.observe(n), t.observe(a)),
                  () => {
                    ;(n.removeEventListener("scroll", l), t && t.disconnect())
                  }
                )
              }),
              (s[0] = n),
              (s[1] = a),
              (s[2] = l))
            : (l = s[2])
          let r = l
          s[3] !== n || s[4] !== a
            ? ((t = () => {
                if (!n || !a) return !0
                let e = n.getBoundingClientRect(),
                  l = a.getBoundingClientRect()
                return l.bottom > e.top && l.top < e.bottom
              }),
              (s[3] = n),
              (s[4] = a),
              (s[5] = t))
            : (t = s[5])
          let o = t
          return (0, c.useSyncExternalStore)(r, o, o)
        })(t),
        [eO, eB] = (0, c.useState)(void 0 === eS ? "" : eS),
        [eH, ez] = (0, c.useState)(!1),
        eQ = (0, d.Ul)(K.HL) ?? (0, V.TB)(K.e2, !1),
        {
          forceReloadSkills: eW,
          installedSkillMatchKeys: eG,
          isFetching: eV,
          isLoading: eq,
          markSkillsUpdated: eK,
          skills: e$,
          workspaceRoots: eY,
        } = (0, W.Cy)(eU, "standalone"),
        { canInstallRecommendedSkills: eJ, defaultRecommendedRepoRoot: eZ, skillCreatorPath: eX } = (0, W.p1)(eU),
        { errorMessage: e0, isLoading: e1, refresh: e2, repoRoot: e3, skills: e5 } = (0, W.Jc)(eZ, eU, eJ)
      ;(ej[7] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = () => {
            ez(!0)
          }),
          (ej[7] = n))
        : (n = ej[7]),
        ej[8] !== eW || ej[9] !== eU
          ? ((p = { forceReloadSkills: eW, hostId: eU, onInstalled: n }), (ej[8] = eW), (ej[9] = eU), (ej[10] = p))
          : (p = ej[10]))
      let { installRecommendedSkill: e4, installingSkillId: e7 } = (0, W.zS)(p)
      ej[11] !== eM ? ((k = (0, D.V_)({ scope: "repo", intl: eM })), (ej[11] = eM), (ej[12] = k)) : (k = ej[12])
      let e8 = k,
        e6 = ew?.name ?? void 0
      ej[13] !== eM || ej[14] !== e6
        ? ((j = (0, D.V_)({ scope: "admin", intl: eM, adminLabel: e6 })), (ej[13] = eM), (ej[14] = e6), (ej[15] = j))
        : (j = ej[15])
      let e9 = j
      ej[16] !== eM || ej[17] !== e9 || ej[18] !== e8 || ej[19] !== eY
        ? ((I = (e) => {
            let { scope: l, skillPath: t } = e
            return (0, D.V_)({
              scope: l,
              intl: eM,
              repoLabel: (0, D._i)({ skillPath: t, roots: eY, fallbackLabel: e8 }),
              adminLabel: e9,
            })
          }),
          (ej[16] = eM),
          (ej[17] = e9),
          (ej[18] = e8),
          (ej[19] = eY),
          (ej[20] = I))
        : (I = ej[20])
      let le = I
      if (ej[21] !== eO || ej[22] !== e$) {
        let e = eO.trim().toLowerCase()
        ;((M = e$.filter((l) => {
          let { skill: t } = l
          if (0 === e.length) return !0
          let s = (0, F.a)(t).toLowerCase(),
            i = (0, Q.nf)(t).toLowerCase()
          return t.name.toLowerCase().includes(e) || i.includes(e) || s.includes(e)
        })),
          (ej[21] = eO),
          (ej[22] = e$),
          (ej[23] = M))
      } else M = ej[23]
      let ll = M
      ej[24] !== eK || ej[25] !== e2
        ? ((U = async () => {
            ;(eK(), await e2(), ez(!1))
          }),
          (ej[24] = eK),
          (ej[25] = e2),
          (ej[26] = U))
        : (U = ej[26])
      let lt = U
      ;(ej[27] === Symbol.for("react.memo_cache_sentinel") ? ((R = []), (ej[27] = R)) : (R = ej[27]),
        (0, c.useEffect)(ep, R),
        ej[28] !== eT
          ? ((O = eT ? null : (0, s.jsx)(m.A, { id: "skills.page.heading", defaultMessage: "Skills" })),
            (ej[28] = eT),
            (ej[29] = O))
          : (O = ej[29]),
        ej[30] !== eC || ej[31] !== eL || ej[32] !== eU
          ? ((B =
              null != eC && eC.length > 0
                ? (0, s.jsx)(L.r, {
                    connectedRemoteConnections: eC,
                    includeLocalHost: eL,
                    onSelectHost: e_,
                    selectedHostId: eU,
                  })
                : null),
            (ej[30] = eC),
            (ej[31] = eL),
            (ej[32] = eU),
            (ej[33] = B))
          : (B = ej[33]))
      let ls = eH ? "secondary" : "ghost"
      ej[34] !== lt
        ? ((H = () => {
            lt()
          }),
          (ej[34] = lt),
          (ej[35] = H))
        : (H = ej[35])
      let li = eq || eV
      ;(ej[36] === Symbol.for("react.memo_cache_sentinel")
        ? ((z = (0, s.jsx)(y.I, { "aria-hidden": !1, asset: r.S })), (ej[36] = z))
        : (z = ej[36]),
        ej[37] !== eH
          ? (($ = (0, s.jsx)("span", {
              className: "hidden lg:inline",
              children: eH
                ? (0, s.jsx)(m.A, {
                    id: "skills.page.refreshSkillsToUseNew",
                    defaultMessage: "Refresh to use new skill(s)",
                  })
                : (0, s.jsx)(m.A, { id: "skills.page.refreshSkills", defaultMessage: "Refresh" }),
            })),
            (ej[37] = eH),
            (ej[38] = $))
          : ($ = ej[38]),
        ej[39] !== ls || ej[40] !== H || ej[41] !== li || ej[42] !== $
          ? ((Y = (0, s.jsxs)(x.$, { color: ls, size: "toolbar", onClick: H, disabled: li, children: [z, $] })),
            (ej[39] = ls),
            (ej[40] = H),
            (ej[41] = li),
            (ej[42] = $),
            (ej[43] = Y))
          : (Y = ej[43]),
        ej[44] !== eM
          ? ((J = eM.formatMessage({ id: "skills.page.search.label", defaultMessage: "Search skills" })),
            (ej[44] = eM),
            (ej[45] = J))
          : (J = ej[45]),
        ej[46] !== eM
          ? ((Z = eM.formatMessage({ id: "skills.page.search", defaultMessage: "Search skills" })),
            (ej[46] = eM),
            (ej[47] = Z))
          : (Z = ej[47]),
        ej[48] !== eO || ej[49] !== J || ej[50] !== Z
          ? ((X = (0, s.jsx)("div", {
              className: "hidden min-w-[160px] flex-1 lg:flex lg:w-[220px] lg:flex-none",
              children: (0, s.jsx)(S.s, {
                id: "skills-search",
                autoFocus: !0,
                label: J,
                placeholder: Z,
                searchQuery: eO,
                onSearchQueryChange: eB,
              }),
            })),
            (ej[48] = eO),
            (ej[49] = J),
            (ej[50] = Z),
            (ej[51] = X))
          : (X = ej[51]),
        ej[52] !== eQ || ej[53] !== ev || ej[54] !== eX || ej[55] !== eA
          ? ((ee = () => {
              if (!eX) return
              ;(0, w.yy)(ev, a.CodexSkillNewClicked, {})
              let e = (0, K.Px)({ creatorPath: eX, includeStarterPrompt: !eQ, kind: "skill" })
              ;(eQ || ev.set(K.HL, !0), eA({ prefillPrompt: e, startInSidebar: !0 }))
            }),
            (ej[52] = eQ),
            (ej[53] = ev),
            (ej[54] = eX),
            (ej[55] = eA),
            (ej[56] = ee))
          : (ee = ej[56]))
      let ln = !eX
      return (
        ej[57] === Symbol.for("react.memo_cache_sentinel")
          ? ((el = (0, s.jsx)(y.I, { "aria-hidden": !1, asset: o.f })),
            (et = (0, s.jsx)(_.Ct, { title: N.Am.title })),
            (ej[57] = el),
            (ej[58] = et))
          : ((el = ej[57]), (et = ej[58])),
        ej[59] !== ee || ej[60] !== ln
          ? ((es = (0, s.jsxs)(x.$, {
              color: "primary",
              size: "toolbar",
              onClick: ee,
              disabled: ln,
              children: [el, et],
            })),
            (ej[59] = ee),
            (ej[60] = ln),
            (ej[61] = es))
          : (es = ej[61]),
        ej[62] !== eI || ej[63] !== es
          ? ((ei = (0, s.jsx)(_.ek, { entry: N.Am, anchored: eI, children: es })),
            (ej[62] = eI),
            (ej[63] = es),
            (ej[64] = ei))
          : (ei = ej[64]),
        ej[65] !== B || ej[66] !== Y || ej[67] !== X || ej[68] !== ei
          ? ((en = (0, s.jsxs)("div", { className: "flex flex-nowrap items-center gap-1.5", children: [B, Y, X, ei] })),
            (ej[65] = B),
            (ej[66] = Y),
            (ej[67] = X),
            (ej[68] = ei),
            (ej[69] = en))
          : (en = ej[69]),
        ej[70] !== O || ej[71] !== en
          ? ((ea = (0, s.jsx)(G.J, { start: O, trailing: en })), (ej[70] = O), (ej[71] = en), (ej[72] = ea))
          : (ea = ej[72]),
        ej[73] === Symbol.for("react.memo_cache_sentinel")
          ? ((er = (e) => {
              eR(e)
            }),
            (ej[73] = er))
          : (er = ej[73]),
        ej[74] === Symbol.for("react.memo_cache_sentinel")
          ? ((eo = (e) => {
              eF(e)
            }),
            (ej[74] = eo))
          : (eo = ej[74]),
        ej[75] === Symbol.for("react.memo_cache_sentinel")
          ? ((ed = (0, s.jsx)("div", {
              className: "heading-xl font-normal text-default",
              children: (0, s.jsx)(m.A, { id: "skills.page.heading", defaultMessage: "Skills" }),
            })),
            (ej[75] = ed))
          : (ed = ej[75]),
        ej[76] === Symbol.for("react.memo_cache_sentinel")
          ? ((ec = (0, s.jsx)("div", {
              className: "flex items-end justify-between gap-4",
              children: (0, s.jsxs)("div", {
                className: "flex flex-col gap-1",
                ref: eo,
                children: [
                  ed,
                  (0, s.jsx)("div", {
                    className: "text-lg font-normal text-codex-description",
                    children: (0, s.jsx)(m.A, {
                      id: "skills.page.subheading",
                      defaultMessage: "Add reusable workflows with Skills. <link>Learn more</link>",
                      values: { link: ef },
                    }),
                  }),
                ],
              }),
            })),
            (ej[76] = ec))
          : (ec = ej[76]),
        ej[77] === Symbol.for("react.memo_cache_sentinel")
          ? ((eu = (0, s.jsx)(m.A, { id: "skills.section.installed", defaultMessage: "Installed" })), (ej[77] = eu))
          : (eu = ej[77]),
        ej[78] !== ll || ej[79] !== le || ej[80] !== eq || ej[81] !== eK || ej[82] !== eU || ej[83] !== e$.length
          ? ((em = (0, s.jsx)(ex, {
              title: eu,
              children: (0, s.jsx)(ey, {
                hostId: eU,
                isLoading: eq,
                uniqueSkillCount: e$.length,
                filteredSkills: ll,
                getScopeBadgeLabel: le,
                onSkillsUpdated: eK,
              }),
            })),
            (ej[78] = ll),
            (ej[79] = le),
            (ej[80] = eq),
            (ej[81] = eK),
            (ej[82] = eU),
            (ej[83] = e$.length),
            (ej[84] = em))
          : (em = ej[84]),
        ej[85] !== eJ ||
        ej[86] !== e4 ||
        ej[87] !== eG ||
        ej[88] !== e7 ||
        ej[89] !== e1 ||
        ej[90] !== e3 ||
        ej[91] !== e5 ||
        ej[92] !== e0 ||
        ej[93] !== eO ||
        ej[94] !== eU
          ? ((eh = eJ
              ? (0, s.jsx)(ex, {
                  title: (0, s.jsx)(m.A, { id: "skills.section.recommended", defaultMessage: "Recommended" }),
                  children: (0, s.jsx)(eb, {
                    hostId: eU,
                    isLoading: e1,
                    errorMessage: e0,
                    skills: e5,
                    searchQuery: eO,
                    repoRoot: e3,
                    onInstall: e4,
                    installedSkillMatchKeys: eG,
                    installingSkillId: e7,
                  }),
                })
              : null),
            (ej[85] = eJ),
            (ej[86] = e4),
            (ej[87] = eG),
            (ej[88] = e7),
            (ej[89] = e1),
            (ej[90] = e3),
            (ej[91] = e5),
            (ej[92] = e0),
            (ej[93] = eO),
            (ej[94] = eU),
            (ej[95] = eh))
          : (eh = ej[95]),
        ej[96] !== em || ej[97] !== eh
          ? ((eg = (0, s.jsx)("div", {
              className: "flex-1 overflow-y-auto p-panel",
              ref: er,
              children: (0, s.jsxs)(b.P, {
                className:
                  "mx-auto flex min-h-full w-full max-w-[var(--thread-content-max-width)] flex-1 flex-col gap-8",
                children: [
                  ec,
                  (0, s.jsx)("div", {
                    className: "flex min-h-0 w-full flex-1",
                    children: (0, s.jsxs)("div", {
                      className: "flex min-h-0 flex-1 flex-col gap-9 pb-10",
                      children: [em, eh],
                    }),
                  }),
                ],
              }),
            })),
            (ej[96] = em),
            (ej[97] = eh),
            (ej[98] = eg))
          : (eg = ej[98]),
        ej[99] !== ea || ej[100] !== eg
          ? ((ek = (0, s.jsxs)("div", { className: "me-4 flex h-full flex-col text-base", children: [ea, eg] })),
            (ej[99] = ea),
            (ej[100] = eg),
            (ej[101] = ek))
          : (ek = ej[101]),
        ek
      )
    }
    function ef(e) {
      return (0, s.jsx)("a", {
        href: k.T7,
        target: "_blank",
        rel: "noopener noreferrer",
        className: "text-link-primary!",
        children: e,
      })
    }
    function ep() {
      return ((document.documentElement.dataset.hideHeaderDivider = "true"), ek)
    }
    function ek() {
      delete document.documentElement.dataset.hideHeaderDivider
    }
    function ex(e) {
      let l,
        t,
        n = (0, i.c)(5),
        { title: a, children: r } = e
      return (
        n[0] !== a
          ? ((l = (0, s.jsx)("div", {
              className: "ps-2 pe-0.5 text-base font-medium text-default opacity-75",
              children: a,
            })),
            (n[0] = a),
            (n[1] = l))
          : (l = n[1]),
        n[2] !== r || n[3] !== l
          ? ((t = (0, s.jsxs)("section", { className: "flex flex-col gap-4", children: [l, r] })),
            (n[2] = r),
            (n[3] = l),
            (n[4] = t))
          : (t = n[4]),
        t
      )
    }
    function ey(e) {
      let l,
        t,
        n = (0, i.c)(14),
        {
          hostId: a,
          isLoading: r,
          uniqueSkillCount: o,
          filteredSkills: d,
          getScopeBadgeLabel: c,
          onSkillsUpdated: u,
        } = e
      if (r) {
        let e
        return (
          n[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, s.jsx)(eS, {})), (n[0] = e)) : (e = n[0]),
          e
        )
      }
      if (0 === o || 0 === d.length) {
        let e,
          l = 0 !== o
        return (n[1] !== l ? ((e = (0, s.jsx)(ev, { filtered: l })), (n[1] = l), (n[2] = e)) : (e = n[2]), e)
      }
      if (n[3] !== d || n[4] !== c || n[5] !== a || n[6] !== u) {
        let e
        ;(n[8] !== c || n[9] !== a || n[10] !== u
          ? ((e = (e) => {
              let { skill: l } = e,
                t =
                  "repo" === l.scope
                    ? [(0, s.jsx)(ej, { label: c({ scope: "repo", skillPath: l.path }) }, `${l.path}-repo`)]
                    : []
              return (0, s.jsx)(
                z.A,
                { skill: l, displayName: (0, Q.nf)(l), hostId: a, scopeBadges: t, onSkillsUpdated: u },
                null == l.pluginId ? l.path : l.name,
              )
            }),
            (n[8] = c),
            (n[9] = a),
            (n[10] = u),
            (n[11] = e))
          : (e = n[11]),
          (l = d.map(e)),
          (n[3] = d),
          (n[4] = c),
          (n[5] = a),
          (n[6] = u),
          (n[7] = l))
      } else l = n[7]
      return (n[12] !== l ? ((t = (0, s.jsx)(b.I, { children: l })), (n[12] = l), (n[13] = t)) : (t = n[13]), t)
    }
    function ej(e) {
      let l,
        t = (0, i.c)(2),
        { label: n } = e
      return (
        t[0] !== n
          ? ((l = (0, s.jsx)("span", { className: "text-codex-description", children: n })), (t[0] = n), (t[1] = l))
          : (l = t[1]),
        l
      )
    }
    function eb(e) {
      let l,
        t,
        n,
        a,
        r = (0, i.c)(26),
        {
          hostId: o,
          isLoading: d,
          errorMessage: c,
          skills: u,
          searchQuery: h,
          repoRoot: g,
          onInstall: f,
          installedSkillMatchKeys: p,
          installingSkillId: k,
        } = e
      if (d) {
        let e
        return (
          r[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, s.jsx)(eS, {})), (r[0] = e)) : (e = r[0]),
          e
        )
      }
      if (c) {
        let e, l
        return (
          r[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(m.A, {
                id: "skills.recommended.error",
                defaultMessage: "Unable to load recommended skills",
              })),
              (r[1] = e))
            : (e = r[1]),
          r[2] !== c
            ? ((l = (0, s.jsx)("div", {
                className: "flex min-h-0 flex-1 items-center justify-center",
                children: (0, s.jsx)(j.A, { title: e, description: c }),
              })),
              (r[2] = c),
              (r[3] = l))
            : (l = r[3]),
          l
        )
      }
      if (r[4] !== o || r[5] !== p || r[6] !== k || r[7] !== f || r[8] !== g || r[9] !== h || r[10] !== u) {
        n = Symbol.for("react.early_return_sentinel")
        e: {
          let e, i
          r[14] !== p
            ? ((e = (e) => !(0, O.b9)({ installedSkillMatchKeys: p, skill: e })), (r[14] = p), (r[15] = e))
            : (e = r[15])
          let a = u.filter(e),
            d = h.trim().toLowerCase(),
            c = d ? (0, O.Pg)({ skills: a, query: d }) : a
          if (0 === c.length) {
            let e,
              l = a.length > 0
            ;(r[16] !== l ? ((e = (0, s.jsx)(ev, { filtered: l })), (r[16] = l), (r[17] = e)) : (e = r[17]), (n = e))
            break e
          }
          ;((l = b.I),
            r[18] !== o || r[19] !== k || r[20] !== f || r[21] !== g
              ? ((i = (e) =>
                  (0, s.jsx)(
                    H.D,
                    {
                      skill: e,
                      canInstall: !0,
                      hostId: o,
                      isInstalled: !1,
                      isInstalling: k === e.id,
                      repoRoot: g,
                      onInstall: f,
                    },
                    e.id,
                  )),
                (r[18] = o),
                (r[19] = k),
                (r[20] = f),
                (r[21] = g),
                (r[22] = i))
              : (i = r[22]),
            (t = c.map(i)))
        }
        ;((r[4] = o),
          (r[5] = p),
          (r[6] = k),
          (r[7] = f),
          (r[8] = g),
          (r[9] = h),
          (r[10] = u),
          (r[11] = l),
          (r[12] = t),
          (r[13] = n))
      } else ((l = r[11]), (t = r[12]), (n = r[13]))
      return n !== Symbol.for("react.early_return_sentinel")
        ? n
        : (r[23] !== l || r[24] !== t
            ? ((a = (0, s.jsx)(l, { children: t })), (r[23] = l), (r[24] = t), (r[25] = a))
            : (a = r[25]),
          a)
    }
    function eS() {
      let e,
        l = (0, i.c)(1)
      return (
        l[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)("div", {
              className: "flex min-h-0 flex-1 items-center justify-center",
              children: (0, s.jsx)(U.j, {
                children: (0, s.jsx)(m.A, { id: "skills.page.loading", defaultMessage: "Loading skills\u2026" }),
              }),
            })),
            (l[0] = e))
          : (e = l[0]),
        e
      )
    }
    function ev(e) {
      let l,
        t = (0, i.c)(2),
        { filtered: n } = e
      if (!n) {
        let e
        return (
          t[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)("div", {
                className: "flex min-h-0 flex-1 items-center justify-center",
                children: (0, s.jsx)(j.A, {
                  title: (0, s.jsx)(m.A, { id: "skills.page.empty", defaultMessage: "No skills found" }),
                }),
              })),
              (t[0] = e))
            : (e = t[0]),
          e
        )
      }
      return (
        t[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, s.jsx)("div", {
              className: "flex min-h-0 flex-1 items-center justify-center",
              children: (0, s.jsx)(j.A, {
                title: (0, s.jsx)(m.A, {
                  id: "skills.page.filteredEmpty",
                  defaultMessage: "No skills match your filters",
                }),
                description: (0, s.jsx)(m.A, {
                  id: "skills.page.filteredEmptyDescription",
                  defaultMessage: "Try adjusting your search or scope filters",
                }),
              }),
            })),
            (t[1] = l))
          : (l = t[1]),
        l
      )
    }
    ;(0, I.e)(n.iw)
  },
  funJ(e, l, t) {
    t.d(l, { j: () => F, Z: () => U })
    var s = t("alUj"),
      i = t("niyd"),
      n = t("fo2r"),
      a = t("AApV"),
      r = t("Uokk"),
      o = t("VsZQ"),
      d = t("bq7F"),
      c = t("FrrB"),
      u = t("BB37"),
      m = t("YXt9"),
      h = t("BrP7"),
      g = t("Kr4Q"),
      f = t("odCE"),
      p = t("khOd"),
      k = t("kEV3"),
      x = t("Ekos"),
      y = t("rJVD"),
      j = t("hbRe"),
      b = t("xcgE"),
      S = t("ygO2"),
      v = t("Q8aV"),
      I = t("axh8"),
      M = t("n4fT"),
      w = t("hobO")
    function A(e) {
      let l,
        t,
        n,
        d,
        c,
        u,
        m,
        h,
        g,
        f = (0, i.c)(25),
        { isHighlighted: p, suggestion: k } = e,
        x = void 0 !== p && p,
        y = (0, o.A)(),
        j = (0, v.p8)()
      f[0] !== y || f[1] !== j || f[2] !== k
        ? ((l = () => {
            j({ prefillPrompt: (0, b.c5)({ intl: y, memoryFilePath: k.memoryFilePath, suggestion: k }) })
          }),
          (f[0] = y),
          (f[1] = j),
          (f[2] = k),
          (f[3] = l))
        : (l = f[3])
      let A = l
      f[4] !== k.description || f[5] !== k.name
        ? ((t = (0, a.createElement)((0, I.h)(null, { fallbackDescription: k.description, fallbackName: k.name }), {
            className: "icon-sm",
          })),
          (f[4] = k.description),
          (f[5] = k.name),
          (f[6] = t))
        : (t = f[6])
      let P = t
      return (
        f[7] !== A
          ? ((n = (e) => {
              ;(e.stopPropagation(), A())
            }),
            (f[7] = A),
            (f[8] = n))
          : (n = f[8]),
        f[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, s.jsx)(r.A, {
              id: "skills.computerHistorySuggestions.createSkill",
              defaultMessage: "Create skill",
            })),
            (f[9] = d))
          : (d = f[9]),
        f[10] !== n
          ? ((c = (0, s.jsx)(S.$, { color: "secondary", size: "composer", onClick: n, children: d })),
            (f[10] = n),
            (f[11] = c))
          : (c = f[11]),
        f[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, s.jsx)(r.A, {
              id: "skills.computerHistorySuggestions.createSkill",
              defaultMessage: "Create skill",
            })),
            (f[12] = u))
          : (u = f[12]),
        f[13] !== A
          ? ((m = (0, s.jsx)("div", {
              className: "flex w-full justify-end",
              children: (0, s.jsx)(S.$, { color: "primary", size: "toolbar", onClick: A, children: u }),
            })),
            (f[13] = A),
            (f[14] = m))
          : (m = f[14]),
        f[15] !== k.name
          ? ((h = (0, s.jsx)(w.Rv, { kind: "Skill", title: k.name })), (f[15] = k.name), (f[16] = h))
          : (h = f[16]),
        f[17] !== x ||
        f[18] !== P ||
        f[19] !== k.description ||
        f[20] !== k.name ||
        f[21] !== c ||
        f[22] !== m ||
        f[23] !== h
          ? ((g = (0, s.jsx)(M.C, {
              cardActions: c,
              cardDescription: k.description,
              cardIcon: P,
              cardTitle: k.name,
              isHighlighted: x,
              modalBody: null,
              modalDescription: k.description,
              modalFooter: m,
              modalTitle: h,
              modalTitleText: k.name,
            })),
            (f[17] = x),
            (f[18] = P),
            (f[19] = k.description),
            (f[20] = k.name),
            (f[21] = c),
            (f[22] = m),
            (f[23] = h),
            (f[24] = g))
          : (g = f[24]),
        g
      )
    }
    var P = t("mIfQ"),
      C = t("f22a")
    let N = (0, s.jsx)("div", {
        className: "flex min-h-0 flex-1 items-center justify-center py-8",
        children: (0, s.jsx)(f.j, {
          children: (0, s.jsx)(r.A, { id: "skills.page.loading", defaultMessage: "Loading skills\u2026" }),
        }),
      }),
      _ = (0, s.jsx)(r.A, { id: "skills.appsPage.empty.skills", defaultMessage: "No skills found" }),
      L = (0, s.jsx)("div", {
        className: "flex min-h-0 flex-1 items-center justify-center py-8",
        children: (0, s.jsx)(c.A, { title: _ }),
      })
    function U(e) {
      let l,
        t,
        d,
        c,
        u,
        g,
        f,
        k,
        x,
        y,
        j,
        b,
        S,
        v = (0, i.c)(99),
        {
          canInstallRecommendedSkills: I,
          errorMessage: M,
          installedStateAction: w,
          installedSkillGroups: A,
          installedSkills: P,
          installedSkillsForRecommendedActions: _,
          installedRecommendedSkillIds: U,
          highlightedInstalledSkillPath: D,
          highlightedRecommendedSkillId: T,
          highlightedSuggestedSkillId: O,
          hostId: B,
          installingSkillId: H,
          isLoadingInstalledSkills: z,
          isLoadingRecommendedSkills: W,
          onInstallRecommendedSkill: G,
          onInstalledRecommendedSkillUpdated: V,
          onSelectSection: q,
          onSkillsUpdated: K,
          recommendedRepoRoot: $,
          recommendedSkills: Y,
          roots: J,
          selectedSectionId: Z,
          suggestedSkills: X,
          searchResultsTitle: ee,
          installedSection: el,
          recommendedSection: et,
        } = e,
        es = void 0 === w ? "check" : w,
        ei = (0, o.A)(),
        en = (0, n.Ul)(p.GB),
        ea = (0, a.useRef)(null)
      ;(v[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((l = () => {
            ea.current = null
          }),
          (v[0] = l))
        : (l = v[0]),
        (0, a.useLayoutEffect)(l),
        v[1] !== V
          ? ((t = (e) => {
              ;((ea.current = e ?? null), V())
            }),
            (v[1] = V),
            (v[2] = t))
          : (t = v[2]))
      let er = t
      v[3] === Symbol.for("react.memo_cache_sentinel")
        ? ((d = (e, l) => {
            ea.current === e &&
              ((ea.current = null), l.ownerDocument.activeElement === l.ownerDocument.body && l.focus())
          }),
          (v[3] = d))
        : (d = v[3])
      let eo = d
      if (v[4] !== U || v[5] !== _ || v[6] !== Y) {
        let e
        ;(v[8] !== U || v[9] !== _
          ? ((e = (e) => {
              let l = U.has(e.id)
              return {
                installedSkill: l ? (0, C.gQ)({ installedSkills: _, skill: e }) : null,
                isInstalled: l,
                skill: e,
              }
            }),
            (v[8] = U),
            (v[9] = _),
            (v[10] = e))
          : (e = v[10]),
          (c = Y.map(e)),
          (v[4] = U),
          (v[5] = _),
          (v[6] = Y),
          (v[7] = c))
      } else c = v[7]
      let ed = c,
        ec = null != el && (A.length > 0 || P.length > 0),
        eu = null != et && ed.length > 0
      if (!z && !W && null == M && !ec && !eu && 0 === X.length) return L
      let em = null != ee,
        eh = em ? void 0 : 6
      v[11] !== B || v[12] !== es || v[13] !== z || v[14] !== K || v[15] !== J || v[16] !== eh
        ? ((u = {
            hostId: B,
            installedStateAction: es,
            isLoading: z,
            maxVisibleSkills: eh,
            onCardMount: eo,
            onSkillsUpdated: K,
            roots: J,
          }),
          (v[11] = B),
          (v[12] = es),
          (v[13] = z),
          (v[14] = K),
          (v[15] = J),
          (v[16] = eh),
          (v[17] = u))
        : (u = v[17])
      let eg = u,
        ef = !em
      v[18] !== I ||
      v[19] !== M ||
      v[20] !== er ||
      v[21] !== T ||
      v[22] !== B ||
      v[23] !== H ||
      v[24] !== W ||
      v[25] !== em ||
      v[26] !== G ||
      v[27] !== $ ||
      v[28] !== ed ||
      v[29] !== J ||
      v[30] !== ef
        ? ((g = (0, s.jsx)(Q, {
            canInstall: I,
            errorMessage: M,
            highlightInstalledSkills: ef,
            hostId: B,
            highlightedSkillId: T,
            entries: ed,
            installingSkillId: H,
            isLoading: W,
            onInstall: G,
            onSkillsUpdated: er,
            repoRoot: $,
            roots: J,
            showAll: em,
          })),
          (v[18] = I),
          (v[19] = M),
          (v[20] = er),
          (v[21] = T),
          (v[22] = B),
          (v[23] = H),
          (v[24] = W),
          (v[25] = em),
          (v[26] = G),
          (v[27] = $),
          (v[28] = ed),
          (v[29] = J),
          (v[30] = ef),
          (v[31] = g))
        : (g = v[31])
      let ep = g
      if (em) {
        let e, l, t
        return (
          v[32] !== O || v[33] !== X
            ? ((e = (0, s.jsx)(R, { highlightedSuggestionId: O, suggestions: X })),
              (v[32] = O),
              (v[33] = X),
              (v[34] = e))
            : (e = v[34]),
          v[35] !== D || v[36] !== eg || v[37] !== P || v[38] !== ep || v[39] !== ed || v[40] !== ee
            ? ((l =
                P.length > 0 || ed.length > 0
                  ? (0, s.jsx)(m.L, {
                      count: P.length + ed.length,
                      id: "skills-search-results",
                      title: ee,
                      children: (0, s.jsxs)("div", {
                        className: "flex flex-col gap-3",
                        children: [
                          P.length > 0 ? (0, s.jsx)(F, { ...eg, highlightedSkillPath: D, skillEntries: P }) : null,
                          ed.length > 0 ? ep : null,
                        ],
                      }),
                    })
                  : null),
              (v[35] = D),
              (v[36] = eg),
              (v[37] = P),
              (v[38] = ep),
              (v[39] = ed),
              (v[40] = ee),
              (v[41] = l))
            : (l = v[41]),
          v[42] !== e || v[43] !== l
            ? ((t = (0, s.jsxs)("div", { className: "flex flex-1 flex-col gap-8 pb-panel", children: [e, l] })),
              (v[42] = e),
              (v[43] = l),
              (v[44] = t))
            : (t = v[44]),
          t
        )
      }
      if (!en) {
        let e, l, t, i
        v[45] !== O || v[46] !== X
          ? ((e = (0, s.jsx)(R, { highlightedSuggestionId: O, suggestions: X })), (v[45] = O), (v[46] = X), (v[47] = e))
          : (e = v[47])
        let n = z && 0 === A.length ? N : null
        if (v[48] !== eg || v[49] !== A) {
          let e
          ;(v[51] !== eg
            ? ((e = (e) =>
                (0, s.jsx)(
                  "div",
                  {
                    className: "-mx-2",
                    children: (0, s.jsx)(m.L, {
                      id: e.id,
                      title: e.title,
                      showDivider: !1,
                      children: (0, s.jsx)(F, { ...eg, skillEntries: e.skillEntries }),
                    }),
                  },
                  e.id,
                )),
              (v[51] = eg),
              (v[52] = e))
            : (e = v[52]),
            (l = A.map(e)),
            (v[48] = eg),
            (v[49] = A),
            (v[50] = l))
        } else l = v[50]
        return (
          v[53] !== ep || v[54] !== et
            ? ((t =
                null != et
                  ? (0, s.jsx)("div", {
                      className: "-mx-2",
                      children: (0, s.jsx)(m.L, { id: et.id, title: et.title, showDivider: !1, children: ep }),
                    })
                  : null),
              (v[53] = ep),
              (v[54] = et),
              (v[55] = t))
            : (t = v[55]),
          v[56] !== e || v[57] !== n || v[58] !== l || v[59] !== t
            ? ((i = (0, s.jsxs)("div", { className: "flex flex-1 flex-col gap-8 pb-panel", children: [e, n, l, t] })),
              (v[56] = e),
              (v[57] = n),
              (v[58] = l),
              (v[59] = t),
              (v[60] = i))
            : (i = v[60]),
          i
        )
      }
      if (
        v[61] !== O ||
        v[62] !== eg ||
        v[63] !== el ||
        v[64] !== A ||
        v[65] !== P ||
        v[66] !== ei ||
        v[67] !== q ||
        v[68] !== et ||
        v[69] !== Z ||
        v[70] !== X
      ) {
        let e,
          l = (function (e, l) {
            let t = []
            for (let l of e) t.push({ id: l.id, label: l.title })
            return (null != l && t.push({ id: l.id, label: l.title }), t)
          })(A, et)
        if (v[76] !== A || v[77] !== Z) {
          let l
          ;(v[79] !== Z ? ((l = (e) => e.id === Z), (v[79] = Z), (v[80] = l)) : (l = v[80]),
            (e = A.find(l)),
            (v[76] = A),
            (v[77] = Z),
            (v[78] = e))
        } else e = v[78]
        ;((f = e),
          (k = "flex flex-1 flex-col gap-8 pb-panel"),
          v[81] !== O || v[82] !== X
            ? ((x = (0, s.jsx)(R, { highlightedSuggestionId: O, suggestions: X })),
              (v[81] = O),
              (v[82] = X),
              (v[83] = x))
            : (x = v[83]),
          v[84] !== eg || v[85] !== el || v[86] !== P
            ? ((y =
                null != el
                  ? (0, s.jsx)("div", {
                      className: "-mx-2",
                      children: (0, s.jsx)(m.L, {
                        id: el.id,
                        title: (0, s.jsx)(r.A, {
                          id: "skills.appsPage.section.installedSkillsOverview",
                          defaultMessage: "Installed",
                        }),
                        children: (0, s.jsx)(F, { ...eg, skillEntries: P }),
                      }),
                    })
                  : null),
              (v[84] = eg),
              (v[85] = el),
              (v[86] = P),
              (v[87] = y))
            : (y = v[87]),
          (j =
            l.length > 0 && null != Z
              ? (0, s.jsx)(h.t, {
                  className: "mb-2",
                  variant: "browse",
                  scrollable: !0,
                  ariaLabel: ei.formatMessage({
                    id: "skills.appsPage.skillDirectoryTabs.ariaLabel",
                    defaultMessage: "Skill directory",
                  }),
                  tabs: l.map(E),
                  selectedKey: Z,
                  onSelect: q,
                })
              : null),
          (v[61] = O),
          (v[62] = eg),
          (v[63] = el),
          (v[64] = A),
          (v[65] = P),
          (v[66] = ei),
          (v[67] = q),
          (v[68] = et),
          (v[69] = Z),
          (v[70] = X),
          (v[71] = f),
          (v[72] = k),
          (v[73] = x),
          (v[74] = y),
          (v[75] = j))
      } else ((f = v[71]), (k = v[72]), (x = v[73]), (y = v[74]), (j = v[75]))
      v[88] !== D || v[89] !== eg || v[90] !== f
        ? ((b = null != f ? (0, s.jsx)(F, { ...eg, highlightedSkillPath: D, skillEntries: f.skillEntries }) : null),
          (v[88] = D),
          (v[89] = eg),
          (v[90] = f),
          (v[91] = b))
        : (b = v[91])
      let ek = et?.id === Z ? ep : null
      return (
        v[92] !== k || v[93] !== x || v[94] !== y || v[95] !== j || v[96] !== b || v[97] !== ek
          ? ((S = (0, s.jsxs)("div", { className: k, children: [x, y, j, b, ek] })),
            (v[92] = k),
            (v[93] = x),
            (v[94] = y),
            (v[95] = j),
            (v[96] = b),
            (v[97] = ek),
            (v[98] = S))
          : (S = v[98]),
        S
      )
    }
    function E(e) {
      let { id: l, label: t } = e
      return { key: l, name: t }
    }
    function R(e) {
      let l,
        t,
        o,
        c,
        h,
        g,
        f,
        p,
        k = (0, i.c)(24),
        { highlightedSuggestionId: x, suggestions: y } = e,
        { unreadSkillsSuggestions: j } = (0, n.Ul)(d.cx)
      k[0] !== j ? ((l = () => new Set(j.map(D))), (k[0] = j), (k[1] = l)) : (l = k[1])
      let [b] = (0, a.useState)(l)
      if (0 === y.length) return null
      if (k[2] !== b || k[3] !== y || k[4] !== j) {
        let e
        ;(k[6] !== b || k[7] !== j
          ? ((e = (e) => {
              let { id: l } = e
              return b.has(l) || j.some((e) => e.id === l)
            }),
            (k[6] = b),
            (k[7] = j),
            (k[8] = e))
          : (e = k[8]),
          (t = y.some(e)),
          (k[2] = b),
          (k[3] = y),
          (k[4] = j),
          (k[5] = t))
      } else t = k[5]
      let S = t
      if (
        (k[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, s.jsx)(r.A, {
              id: "skills.computerHistorySuggestions.sectionTitle",
              defaultMessage: "Based on your Computer History",
            })),
            (k[9] = o))
          : (o = k[9]),
        k[10] !== S
          ? ((c = S
              ? (0, s.jsx)("span", { "aria-hidden": !0, className: "ms-0.5 size-1.5 shrink-0 rounded-full bg-accent" })
              : null),
            (k[10] = S),
            (k[11] = c))
          : (c = k[11]),
        k[12] !== c ? ((h = (0, s.jsxs)(s.Fragment, { children: [o, c] })), (k[12] = c), (k[13] = h)) : (h = k[13]),
        k[14] !== x || k[15] !== y)
      ) {
        let e
        ;(k[17] !== x
          ? ((e = (e) => (0, s.jsx)(A, { isHighlighted: e.id === x, suggestion: e }, e.id)), (k[17] = x), (k[18] = e))
          : (e = k[18]),
          (g = y.map(e)),
          (k[14] = x),
          (k[15] = y),
          (k[16] = g))
      } else g = k[16]
      return (
        k[19] !== g ? ((f = (0, s.jsx)(u.I, { children: g })), (k[19] = g), (k[20] = f)) : (f = k[20]),
        k[21] !== h || k[22] !== f
          ? ((p = (0, s.jsx)(m.L, { id: "computer-history-suggested-skills", title: h, children: f })),
            (k[21] = h),
            (k[22] = f),
            (k[23] = p))
          : (p = k[23]),
        p
      )
    }
    function D(e) {
      let { id: l } = e
      return l
    }
    function F(e) {
      let l,
        t,
        n,
        a,
        r,
        o,
        d,
        c,
        u,
        m = (0, i.c)(23)
      m[0] !== e
        ? (({ gap: t, isLoading: n, maxVisibleSkills: a, skillEntries: r, useCompactEmptyState: o, ...l } = e),
          (m[0] = e),
          (m[1] = l),
          (m[2] = t),
          (m[3] = n),
          (m[4] = a),
          (m[5] = r),
          (m[6] = o))
        : ((l = m[1]), (t = m[2]), (n = m[3]), (a = m[4]), (r = m[5]), (o = m[6]))
      let h = void 0 !== o && o
      if (n) return N
      if (0 === r.length) {
        let e
        return (
          m[7] !== h
            ? ((e = h
                ? (0, s.jsx)("div", {
                    className: "flex min-h-0 flex-1 items-center justify-center py-8",
                    children: (0, s.jsx)("div", { className: "text-sm text-secondary", children: _ }),
                  })
                : L),
              (m[7] = h),
              (m[8] = e))
            : (e = m[8]),
          e
        )
      }
      m[9] !== a || m[10] !== r.length
        ? ((d = K({ itemCount: r.length, visibleItemLimit: a })), (m[9] = a), (m[10] = r.length), (m[11] = d))
        : (d = m[11])
      let g = d
      if (null == g) {
        let e,
          i = t ?? "default"
        return (
          m[12] !== l || m[13] !== r || m[14] !== i
            ? ((e = (0, s.jsx)(B, { ...l, gap: i, skillEntries: r })),
              (m[12] = l),
              (m[13] = r),
              (m[14] = i),
              (m[15] = e))
            : (e = m[15]),
          e
        )
      }
      return (
        m[16] !== l || m[17] !== t
          ? ((c = (e) => (0, s.jsx)(B, { ...l, gap: t ?? "compact", skillEntries: e })),
            (m[16] = l),
            (m[17] = t),
            (m[18] = c))
          : (c = m[18]),
        m[19] !== r || m[20] !== c || m[21] !== g
          ? ((u = (0, s.jsx)(P.Q, { items: r, visibleItemLimit: g, renderExpandRow: T, children: c })),
            (m[19] = r),
            (m[20] = c),
            (m[21] = g),
            (m[22] = u))
          : (u = m[22]),
        u
      )
    }
    function T(e) {
      let { hiddenItems: l, isExpanded: t, onToggle: i } = e
      return (0, s.jsx)(q, { isExpanded: t, skillNames: l.map(O), onClick: i })
    }
    function O(e) {
      let { skill: l } = e
      return (0, j.nf)(l)
    }
    function B(e) {
      let l,
        t,
        n = (0, i.c)(19),
        {
          gap: a,
          hostId: r,
          highlightedSkillPath: o,
          installedStateAction: d,
          isSingleColumn: c,
          roots: m,
          skillEntries: h,
          onCardMount: g,
          onSkillsUpdated: f,
        } = e,
        p = void 0 === a ? "default" : a,
        k = void 0 === d ? "check" : d,
        x = void 0 !== c && c
      if (n[0] !== o || n[1] !== r || n[2] !== k || n[3] !== g || n[4] !== f || n[5] !== m || n[6] !== h) {
        let e
        ;(n[8] !== o || n[9] !== r || n[10] !== k || n[11] !== g || n[12] !== f || n[13] !== m
          ? ((e = (e) => {
              let { skill: l } = e
              return (0, s.jsx)(
                H,
                {
                  installedStateAction: k,
                  hostId: r,
                  isHighlighted: o === l.path,
                  onCardMount: g,
                  onSkillsUpdated: f,
                  roots: m,
                  skill: l,
                },
                null == l.pluginId ? l.path : l.name,
              )
            }),
            (n[8] = o),
            (n[9] = r),
            (n[10] = k),
            (n[11] = g),
            (n[12] = f),
            (n[13] = m),
            (n[14] = e))
          : (e = n[14]),
          (l = h.map(e)),
          (n[0] = o),
          (n[1] = r),
          (n[2] = k),
          (n[3] = g),
          (n[4] = f),
          (n[5] = m),
          (n[6] = h),
          (n[7] = l))
      } else l = n[7]
      return (
        n[15] !== p || n[16] !== x || n[17] !== l
          ? ((t = (0, s.jsx)(u.I, { gap: p, isSingleColumn: x, children: l })),
            (n[15] = p),
            (n[16] = x),
            (n[17] = l),
            (n[18] = t))
          : (t = n[18]),
        t
      )
    }
    function H(e) {
      let l,
        t,
        n,
        r,
        d,
        c,
        u,
        m = (0, i.c)(28),
        {
          hostId: h,
          installedStateAction: g,
          isHighlighted: f,
          onCardMount: p,
          onSkillsUpdated: x,
          roots: b,
          skill: S,
        } = e,
        v = (0, o.A)(),
        I = (0, a.useRef)(null)
      m[0] !== g || m[1] !== v || m[2] !== b || m[3] !== S
        ? ((l = "toggle" === g ? (0, k.IG)({ skill: S, roots: b, intl: v }) : void 0),
          (m[0] = g),
          (m[1] = v),
          (m[2] = b),
          (m[3] = S),
          (m[4] = l))
        : (l = m[4])
      let M = l
      ;(m[5] !== g || m[6] !== p || m[7] !== S
        ? ((t = (e) => {
            ;((I.current = e), null != e && "menu" !== g && p?.(S.path, e))
          }),
          (m[5] = g),
          (m[6] = p),
          (m[7] = S),
          (m[8] = t))
        : (t = m[8]),
        m[9] !== g ? ((n = "toggle" === g ? (0, s.jsx)(z, {}) : void 0), (m[9] = g), (m[10] = n)) : (n = m[10]))
      let w = "toggle" !== g
      return (
        m[11] !== S ? ((r = (0, j.nf)(S)), (m[11] = S), (m[12] = r)) : (r = m[12]),
        m[13] !== x || m[14] !== S
          ? ((d = (e, l) => {
              let t = I.current
              if (l && null != t) {
                let l = t.ownerDocument.activeElement
                if (l === t.ownerDocument.body || t.contains(l)) return void x(e, S.path)
              }
              x(e)
            }),
            (m[13] = x),
            (m[14] = S),
            (m[15] = d))
          : (d = m[15]),
        m[16] === Symbol.for("react.memo_cache_sentinel") ? ((c = []), (m[16] = c)) : (c = m[16]),
        m[17] !== M ||
        m[18] !== h ||
        m[19] !== g ||
        m[20] !== f ||
        m[21] !== S ||
        m[22] !== t ||
        m[23] !== n ||
        m[24] !== w ||
        m[25] !== r ||
        m[26] !== d
          ? ((u = (0, s.jsx)(y.A, {
              cardRef: t,
              cardIcon: n,
              cardIconContainer: w,
              actionLabel: M,
              displayName: r,
              hostId: h,
              installedStateAction: g,
              isHighlighted: f,
              onSkillsUpdated: d,
              scopeBadges: c,
              skill: S,
            })),
            (m[17] = M),
            (m[18] = h),
            (m[19] = g),
            (m[20] = f),
            (m[21] = S),
            (m[22] = t),
            (m[23] = n),
            (m[24] = w),
            (m[25] = r),
            (m[26] = d),
            (m[27] = u))
          : (u = m[27]),
        u
      )
    }
    function z() {
      let e,
        l = (0, i.c)(1)
      return (
        l[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)("span", {
              className:
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-default text-secondary",
              children: (0, s.jsx)(g.A, { className: "icon-sm" }),
            })),
            (l[0] = e))
          : (e = l[0]),
        e
      )
    }
    function Q(e) {
      let l,
        t,
        n,
        a,
        o,
        d,
        u,
        m,
        h = (0, i.c)(20)
      h[0] !== e
        ? (({ entries: t, errorMessage: n, isLoading: a, showAll: o, ...l } = e),
          (h[0] = e),
          (h[1] = l),
          (h[2] = t),
          (h[3] = n),
          (h[4] = a),
          (h[5] = o))
        : ((l = h[1]), (t = h[2]), (n = h[3]), (a = h[4]), (o = h[5]))
      let g = void 0 !== o && o
      if (a) return N
      if (n) {
        let e, l
        return (
          h[6] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(r.A, {
                id: "skills.recommended.error",
                defaultMessage: "Unable to load recommended skills",
              })),
              (h[6] = e))
            : (e = h[6]),
          h[7] !== n
            ? ((l = (0, s.jsx)("div", {
                className: "flex min-h-0 flex-1 items-center justify-center py-8",
                children: (0, s.jsx)(c.A, { title: e, description: n }),
              })),
              (h[7] = n),
              (h[8] = l))
            : (l = h[8]),
          l
        )
      }
      if (0 === t.length) return L
      if (g) {
        let e
        return (
          h[9] !== l || h[10] !== t
            ? ((e = (0, s.jsx)(V, { ...l, entries: t })), (h[9] = l), (h[10] = t), (h[11] = e))
            : (e = h[11]),
          e
        )
      }
      return (
        h[12] !== t.length
          ? ((d = K({ itemCount: t.length, visibleItemLimit: 6 }) ?? t.length), (h[12] = t.length), (h[13] = d))
          : (d = h[13]),
        h[14] !== l ? ((u = (e) => (0, s.jsx)(V, { ...l, entries: e })), (h[14] = l), (h[15] = u)) : (u = h[15]),
        h[16] !== t || h[17] !== d || h[18] !== u
          ? ((m = (0, s.jsx)(P.Q, { items: t, visibleItemLimit: d, renderExpandRow: W, children: u })),
            (h[16] = t),
            (h[17] = d),
            (h[18] = u),
            (h[19] = m))
          : (m = h[19]),
        m
      )
    }
    function W(e) {
      let { hiddenItems: l, isExpanded: t, onToggle: i } = e
      return (0, s.jsx)(q, { isExpanded: t, skillNames: l.map(G), onClick: i })
    }
    function G(e) {
      let { skill: l } = e
      return l.name
    }
    function V(e) {
      let l,
        t,
        n = (0, i.c)(23),
        {
          canInstall: a,
          entries: r,
          highlightInstalledSkills: o,
          hostId: d,
          highlightedSkillId: c,
          installingSkillId: m,
          onInstall: h,
          onSkillsUpdated: g,
          repoRoot: f,
          roots: p,
        } = e
      if (
        n[0] !== a ||
        n[1] !== r ||
        n[2] !== o ||
        n[3] !== c ||
        n[4] !== d ||
        n[5] !== m ||
        n[6] !== h ||
        n[7] !== g ||
        n[8] !== f ||
        n[9] !== p
      ) {
        let e
        ;(n[11] !== a ||
        n[12] !== o ||
        n[13] !== c ||
        n[14] !== d ||
        n[15] !== m ||
        n[16] !== h ||
        n[17] !== g ||
        n[18] !== f ||
        n[19] !== p
          ? ((e = (e) => {
              let { installedSkill: l, isInstalled: t, skill: i } = e
              return null != l
                ? (0, s.jsx)(
                    H,
                    {
                      hostId: d,
                      installedStateAction: "menu",
                      isHighlighted: o || c === i.id,
                      onSkillsUpdated: (e, l) => {
                        e && g(l)
                      },
                      roots: p,
                      skill: l,
                    },
                    i.id,
                  )
                : (0, s.jsx)(
                    x.D,
                    {
                      canInstall: a,
                      hostId: d,
                      isHighlighted: t || c === i.id,
                      isInstalled: t,
                      isInstalling: m === i.id,
                      onInstall: h,
                      repoRoot: f,
                      skill: i,
                    },
                    i.id,
                  )
            }),
            (n[11] = a),
            (n[12] = o),
            (n[13] = c),
            (n[14] = d),
            (n[15] = m),
            (n[16] = h),
            (n[17] = g),
            (n[18] = f),
            (n[19] = p),
            (n[20] = e))
          : (e = n[20]),
          (l = r.map(e)),
          (n[0] = a),
          (n[1] = r),
          (n[2] = o),
          (n[3] = c),
          (n[4] = d),
          (n[5] = m),
          (n[6] = h),
          (n[7] = g),
          (n[8] = f),
          (n[9] = p),
          (n[10] = l))
      } else l = n[10]
      return (
        n[21] !== l ? ((t = (0, s.jsx)(u.I, { gap: "compact", children: l })), (n[21] = l), (n[22] = t)) : (t = n[22]),
        t
      )
    }
    function q(e) {
      let l,
        t,
        n,
        a = (0, i.c)(9),
        { isExpanded: o, skillNames: d, onClick: c } = e
      a[0] !== d ? ((l = d.slice(0, 2).join(", ")), (a[0] = d), (a[1] = l)) : (l = a[1])
      let u = Math.max(d.length - 2, 0)
      return (
        a[2] !== l || a[3] !== u
          ? ((t = (0, s.jsx)(r.A, {
              id: "skills.appsPage.section.seeAllSkillsDescription",
              defaultMessage: "See {skillNames}{remainingCount, plural, =0 {} one {, and # more} other {, and # more}}",
              values: { skillNames: l, remainingCount: u },
            })),
            (a[2] = l),
            (a[3] = u),
            (a[4] = t))
          : (t = a[4]),
        a[5] !== o || a[6] !== c || a[7] !== t
          ? ((n = (0, s.jsx)(P.s, { isExpanded: o, onClick: c, children: t })),
            (a[5] = o),
            (a[6] = c),
            (a[7] = t),
            (a[8] = n))
          : (n = a[8]),
        n
      )
    }
    function K({ itemCount: e, visibleItemLimit: l }) {
      return null != l && e - l >= 3 ? l : void 0
    }
  },
  XvU9(e, l, t) {
    t.d(l, { zS: () => E, Cy: () => L, Jc: () => U, p1: () => _ })
    var s = t("alUj"),
      i = t("niyd"),
      n = t("RqCy"),
      a = t("wBBm"),
      r = t("fo2r"),
      o = t("PGrW"),
      d = t("zKw6"),
      c = t.n(d),
      u = t("meUz"),
      m = t("AApV"),
      h = t("Uokk"),
      g = t("SGsN"),
      f = t("MI1z"),
      p = t("C0re"),
      k = t("EEop"),
      x = t("GaA7"),
      y = t("OWtl"),
      j = t("ndjw"),
      b = t("kfGJ"),
      S = t("njDi"),
      v = t("GkpV"),
      I = t("f22a"),
      M = t("oom3"),
      w = t("UmGt"),
      A = t("t4SC")
    function P(e, l) {
      let t = l.toLowerCase()
      return (
        e.find((e) => {
          let l = e.name.toLowerCase(),
            s = e.id.toLowerCase()
          return l === t || s === t
        }) ?? null
      )
    }
    var C = t("bPa2")
    let N = (0, n.Q8)(y.u, (e, l, { get: t }) =>
      e.derived$(null, () => {
        if ((0, p.hE)(l) || !t(v.g)) return
        let e = t(j.lE, { hostId: l }).data
        if (e?.codexHome != null)
          return t(k.Pc, {
            hostId: l,
            marketplacePath: (0, k.i9)(e.codexHome),
            pluginName: u.nSh,
            remoteMarketplaceName: null,
          }).data
      }),
    )
    function _(e) {
      let l,
        t,
        s = (0, i.c)(6),
        n = void 0 === e ? b.fI : e,
        a = (0, f.y)(n),
        r = x.appServices?.recommendedSkills != null && null != a
      s[0] !== a
        ? ((l = null == a ? null : c().join(a, "vendor_imports", "skills")), (s[0] = a), (s[1] = l))
        : (l = s[1])
      let o = null == a ? null : `${a}/skills/.system/skill-creator/SKILL.md`
      return (
        s[2] !== r || s[3] !== l || s[4] !== o
          ? ((t = { canInstallRecommendedSkills: r, defaultRecommendedRepoRoot: l, skillCreatorPath: o }),
            (s[2] = r),
            (s[3] = l),
            (s[4] = o),
            (s[5] = t))
          : (t = s[5]),
        t
      )
    }
    function L(e, l) {
      let t,
        s,
        a,
        d,
        c,
        u,
        m = (0, i.c)(23),
        h = void 0 === e ? b.fI : e,
        g = void 0 === l ? "all" : l,
        f = (0, r.gh)(y.u)
      m[0] !== h ? ((t = { hostId: h }), (m[0] = h), (m[1] = t)) : (t = m[1])
      let p = (0, r._U)(j.FM, t)
      m[2] !== p.data?.roots ? ((s = p.data?.roots ?? []), (m[2] = p.data?.roots), (m[3] = s)) : (s = m[3])
      let k = s,
        { skills: x, isFetching: v, isLoading: w, forceReload: A } = (0, C.a$)(k, h)
      m[4] !== A
        ? ((a = async () => {
            await A()
          }),
          (m[4] = A),
          (m[5] = a))
        : (a = m[5])
      let P = a,
        _ = (0, M.i6)(x),
        L = (0, o.No)((0, n.WT)("standalone" === g ? N : null, h)),
        U = (0, I.OP)(_),
        E = p.isFetching || v,
        R = p.isLoading || w
      return (
        m[6] !== P || m[7] !== f
          ? ((d = () => {
              ;((0, S.j)(f.queryClient), P())
            }),
            (m[6] = P),
            (m[7] = f),
            (m[8] = d))
          : (d = m[8]),
        m[9] !== _ || m[10] !== L || m[11] !== x || m[12] !== g
          ? ((c = "standalone" === g ? (0, I.cy)(x, L ?? void 0) : _),
            (m[9] = _),
            (m[10] = L),
            (m[11] = x),
            (m[12] = g),
            (m[13] = c))
          : (c = m[13]),
        m[14] !== P ||
        m[15] !== x ||
        m[16] !== U ||
        m[17] !== E ||
        m[18] !== R ||
        m[19] !== d ||
        m[20] !== c ||
        m[21] !== k
          ? ((u = {
              forceReloadSkills: P,
              installedSkillMatchKeys: U,
              installedSkillMetadata: x,
              isFetching: E,
              isLoading: R,
              markSkillsUpdated: d,
              skills: c,
              workspaceRoots: k,
            }),
            (m[14] = P),
            (m[15] = x),
            (m[16] = U),
            (m[17] = E),
            (m[18] = R),
            (m[19] = d),
            (m[20] = c),
            (m[21] = k),
            (m[22] = u))
          : (u = m[22]),
        u
      )
    }
    function U(e, l, t) {
      let s,
        n,
        a,
        o,
        d = (0, i.c)(15)
      d[0] !== l || d[1] !== t ? ((s = { hostId: l, loadOnMount: t }), (d[0] = l), (d[1] = t), (d[2] = s)) : (s = d[2])
      let {
          data: c,
          errorMessage: u,
          isLoading: m,
          refresh: h,
        } = (function (e) {
          let l,
            t,
            s,
            n,
            a,
            o = (0, i.c)(19),
            { hostId: d, loadOnMount: c } = e,
            u = void 0 === c || c,
            m = (0, r.gh)(y.u)
          o[0] !== u ? ((l = { enabled: u }), (o[0] = u), (o[1] = l)) : (l = o[1])
          let h = (0, r._U)(A.ev, d, l),
            g = h.data?.error ?? (h.error ? (h.error.message ?? h.error) : null)
          o[2] !== d || o[3] !== m
            ? ((t = async () => {
                let e = await (0, A.q_)({ hostId: d, refresh: !0 })
                m.query.setData(A.ev, d, e)
              }),
              (o[2] = d),
              (o[3] = m),
              (o[4] = t))
            : (t = o[4])
          let f = t
          o[5] !== d || o[6] !== h.data?.skills || o[7] !== m
            ? ((s = async (e) => {
                let l = P(h.data?.skills ?? [], e)
                if (l) return l
                let t = await (0, A.q_)({ hostId: d, refresh: !1 })
                return (m.query.setData(A.ev, d, t), P(t.skills, e))
              }),
              (o[5] = d),
              (o[6] = h.data?.skills),
              (o[7] = m),
              (o[8] = s))
            : (s = o[8])
          let p = s
          o[9] !== d || o[10] !== m
            ? ((n = async (e) => {
                let { skill: l, installRoot: t } = e
                return (0, A.kL)({
                  hostId: d,
                  skillId: l.id,
                  repoPath: l.repoPath,
                  installRoot: void 0 === t ? null : t,
                  skillStatsigOverride: await (0, w.Uu)(m, l.id),
                })
              }),
              (o[9] = d),
              (o[10] = m),
              (o[11] = n))
            : (n = o[11])
          let k = n
          return (
            o[12] !== p || o[13] !== g || o[14] !== k || o[15] !== h.data || o[16] !== h.isLoading || o[17] !== f
              ? ((a = {
                  data: h.data,
                  errorMessage: g,
                  isLoading: h.isLoading,
                  refresh: f,
                  ensureSkillByName: p,
                  installSkill: k,
                }),
                (o[12] = p),
                (o[13] = g),
                (o[14] = k),
                (o[15] = h.data),
                (o[16] = h.isLoading),
                (o[17] = f),
                (o[18] = a))
              : (a = o[18]),
            a
          )
        })(s),
        g = t ? u : null,
        f = t && m
      d[3] !== t || d[4] !== h
        ? ((n = async () => {
            t && (await h())
          }),
          (d[3] = t),
          (d[4] = h),
          (d[5] = n))
        : (n = d[5])
      let p = t ? (c?.repoRoot ?? e) : null
      return (
        d[6] !== c?.skills || d[7] !== t
          ? ((a = t ? (c?.skills ?? []) : []), (d[6] = c?.skills), (d[7] = t), (d[8] = a))
          : (a = d[8]),
        d[9] !== g || d[10] !== f || d[11] !== n || d[12] !== p || d[13] !== a
          ? ((o = { errorMessage: g, isLoading: f, refresh: n, repoRoot: p, skills: a }),
            (d[9] = g),
            (d[10] = f),
            (d[11] = n),
            (d[12] = p),
            (d[13] = a),
            (d[14] = o))
          : (o = d[14]),
        o
      )
    }
    function E(e) {
      let l,
        t,
        n,
        o,
        d,
        c,
        u,
        p = (0, i.c)(20),
        { forceReloadSkills: k, hostId: x, onInstalled: j } = e,
        b = (0, r.gh)(y.u),
        v = null != (0, f.y)(x),
        [I, M] = (0, m.useState)(null)
      p[0] === Symbol.for("react.memo_cache_sentinel") ? ((l = Symbol()), (p[0] = l)) : (l = p[0])
      let P = (0, m.useRef)(l)
      p[1] === Symbol.for("react.memo_cache_sentinel") ? ((t = {}), (p[1] = t)) : (t = p[1])
      let [C, N] = (0, m.useState)(t)
      p[2] !== b
        ? ((n = {
            mutationFn: async (e) => (0, A.kL)({ ...e, skillStatsigOverride: await (0, w.Uu)(b, e.skillId) }),
            networkMode: "always",
          }),
          (p[2] = b),
          (p[3] = n))
        : (n = p[3])
      let _ = (0, a.n)(n)
      ;(p[4] !== x
        ? ((o = () => {
            ;((P.current = Symbol()), M(null), N((e) => ({ ...e, [x]: [] })))
          }),
          (p[4] = x),
          (p[5] = o))
        : (o = p[5]),
        p[6] !== v || p[7] !== k || p[8] !== x || p[9] !== _ || p[10] !== j || p[11] !== b
          ? ((d = (e, l) => {
              if (!v) return
              let t = P.current
              ;(M(e.id),
                _.mutate(
                  { hostId: x, skillId: e.id, repoPath: e.repoPath, installRoot: l },
                  {
                    onSuccess: (l, i) => {
                      l.success &&
                        P.current === t &&
                        (N((e) => {
                          let l = e[i.hostId]
                          return l?.includes(i.skillId) ? e : { ...e, [i.hostId]: [...(l ?? []), i.skillId] }
                        }),
                        (0, S.j)(b.queryClient),
                        k(),
                        j?.(),
                        b
                          .get(g.Id)
                          .success(
                            (0, s.jsx)(h.A, {
                              id: "skills.recommended.installSuccess",
                              defaultMessage: "{skillName} skill installed",
                              values: { skillName: (0, s.jsx)("span", { className: "font-medium", children: e.name }) },
                            }),
                          ))
                    },
                    onSettled: () => {
                      P.current === t && M((l) => (l === e.id ? null : l))
                    },
                  },
                ))
            }),
            (p[6] = v),
            (p[7] = k),
            (p[8] = x),
            (p[9] = _),
            (p[10] = j),
            (p[11] = b),
            (p[12] = d))
          : (d = p[12]))
      let L = C[x]
      return (
        p[13] !== L ? ((c = new Set(L)), (p[13] = L), (p[14] = c)) : (c = p[14]),
        p[15] !== I || p[16] !== o || p[17] !== d || p[18] !== c
          ? ((u = {
              clearInstalledRecommendedSkills: o,
              installRecommendedSkill: d,
              installedRecommendedSkillIds: c,
              installingSkillId: I,
            }),
            (p[15] = I),
            (p[16] = o),
            (p[17] = d),
            (p[18] = c),
            (p[19] = u))
          : (u = p[19]),
        u
      )
    }
  },
  vOoA(e, l, t) {
    t.d(
      l,
      {},
      {
        a: function ({
          size: e,
          hasLargeIcon: l,
          smallClassName: t = "icon-md",
          largeFallbackClassName: s = "h-5 w-5",
        }) {
          return "large" === e ? (l ? "h-full w-full" : s) : t
        },
      },
    )
  },
  GEsy(e, l, t) {
    var s = t("niyd"),
      i = t("AApV")
    t.d(
      l,
      {},
      {
        o: function (e, l) {
          let t,
            n,
            a = (0, s.c)(4),
            [r, o] = (0, i.useState)(e)
          return (
            a[0] !== l || a[1] !== e
              ? ((t = () => {
                  let t = window.setTimeout(() => o(e), l)
                  return () => window.clearTimeout(t)
                }),
                (n = [e, l]),
                (a[0] = l),
                (a[1] = e),
                (a[2] = t),
                (a[3] = n))
              : ((t = a[2]), (n = a[3])),
            (0, i.useEffect)(t, n),
            r
          )
        },
      },
    )
  },
}
//# sourceMappingURL=156233.77033391ec.js.map
