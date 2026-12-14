export const __rspack_esm_ids = [911531]
export const __webpack_modules__ = {
  aqNX(e, t, a) {
    var s = a("E8Sp"),
      l = a("SPnB"),
      n = a("OFP1"),
      i = a("kYSX"),
      r = a("vfJL"),
      o = a("JVTP"),
      d = a("LLIt"),
      c = a("lTvi"),
      u = a("p4N2"),
      m = a("TFzY"),
      g = a("Lb53"),
      f = a("sMGP"),
      h = a("qJjJ"),
      p = a("T8X0"),
      x = a("nlNF"),
      b = a("Q3tq"),
      y = a("nVns")
    function N(e, t) {
      let a,
        s = e.get(f.av, { enabled: !1 }).data
      if (t.conversationDetailsTarget.isTemporaryChat || null == s || !e.get(n.rM) || e.get(h.vf)) return
      if ("tpp" === t.conversationOrigin) a = e.get(o.ek, t).selectedModel
      else if (t.useMergedPicker) {
        let t = e.get(c.KL, { enabled: !1 }).data
        a = t && v(e, t)
      } else a = e.get(h.hf).selection
      if (null == a || !s.serviceTiersByModelSlug?.[a.slug]?.some((e) => "fast" === e.id)) return
      let l = (0, y.Rg)((0, g.hw)(e, t.conversationId, "tpp", a.slug))
      return null == l ? void 0 : { capability: l, model: a }
    }
    function v(e, t) {
      let { selection: a, hasExplicitThinkingEffort: s } = e.get(h.gu),
        l = (e) => {
          let a = t.modelConfigBySlug?.[e]
          return a?.isWorkModeModel === !0 && !0 !== a.disabledByAdmin
        },
        n = t.versionOptions ?? [],
        i = new Set([
          ...(t.disabledVersionSlugs ?? []),
          ...n.flatMap((e) => [...e.slugs, ...e.options.map((e) => e.slug)]),
        ]),
        r = (t.sliderSettings ?? [])
          .map(({ modelSlug: e, thinkingEffort: t }) => ({ slug: e, thinkingEffort: t, versionId: null }))
          .filter((e) => l(e.slug) && !i.has(e.slug) && (0, m.un)(t, e)?.isAvailable !== !1),
        o = new Set(r.map((e) => e.slug)),
        c = t.options.filter((e) => !i.has(e.slug) && (null != e.thinkingEffort || !o.has(e.slug))),
        u = [...n.filter((e) => !1 !== e.enabled), { id: null, options: c }].flatMap(({ id: e, options: t }) =>
          t.filter((e) => l(e.slug) && !1 !== e.isAvailable).map((t) => (0, m.e5)(t, e)),
        )
      u.push(...r)
      let g = e.get(b.pN),
        f = (e) => null == e || g.has(d.QW[e]),
        p = u.filter((e) => f(e.thinkingEffort)),
        x = (0, m.ay)(t)
      for (let e of [a, x]) {
        if (null == e || !l(e.slug)) continue
        let n = e.thinkingEffort ?? t.defaultThinkingEffortByModelSlug?.[e.slug] ?? null,
          r = null != e.thinkingEffort && (e === x || (e === a && s))
        if (p.length > 0 && !f(n) && !r) continue
        let d = u.filter((t) => t.slug === e.slug && t.thinkingEffort === n),
          c = d.find((t) => t.versionId === e.versionId) ?? d[0]
        if (null != c) return c
        if (!i.has(e.slug) && !o.has(e.slug)) {
          let a = (0, m.un)(t, e)
          if (null != a && !1 !== a.isAvailable) return (0, m.e5)(a, null)
        }
      }
      let y = p.length > 0 ? p : u
      return y.find((e) => e.slug === a.slug) ?? y.find((e) => e.slug === t.defaultModelSlug) ?? y[0]
    }
    a.d(
      t,
      {},
      {
        V1: async function (e, t) {
          let a = N(e, t)
          if (null == a) return !1
          let s = (0, g.lE)(e, t.conversationId, "fast")
          return (
            "tpp" !== t.conversationOrigin &&
              (t.useMergedPicker && (0, u.zh)(e, t.conversationId, a.model), (0, p.Rm)(e, "work")),
            await s,
            !0
          )
        },
        fy: v,
        pb: function (e, t, a) {
          let s = t && N(e, t)
          if (!s) return a
          let l = s.capability === y.sB ? (0, r.sR)(e) : void 0
          return [...(a ?? []), s.capability, ...(l ? [l] : [])]
        },
        zi: async function (e, t) {
          if (!e.get(i.LY)) return {}
          let a = e.get(l.chatGptAuthenticatedAccountId$),
            n = e.get(l.chatGptAuthenticatedUserId$),
            r = e.get(s.gM).pathname,
            o = e.get(x.Jw)
          if (null == a || null == n) return null
          try {
            if (
              (await Promise.all([e.query.getOrFetch(c.KL), e.query.getOrFetch(f.av), (0, h.NT)(e)]),
              t?.() === !1 ||
                e.get(s.gM).pathname !== r ||
                e.get(x.Jw) !== o ||
                e.get(l.chatGptAuthenticatedAccountId$) !== a ||
                e.get(l.chatGptAuthenticatedUserId$) !== n ||
                !(0, p.sG)(e) ||
                !e.get(i.LY))
            )
              return null
            let d = e.get(c.KL).data,
              u = d && v(e, d)
            return null == u ? null : { model: u }
          } catch {
            return null
          }
        },
      },
    )
  },
  nVns(e, t, a) {
    var s = a("l2g8")
    let l = "work_fast_mode_selected",
      n = "work_fast_mode_selectable"
    a.d(
      t,
      {},
      {
        G2: "work_home_enable_fast_mode",
        Rg: function (e) {
          return (0, s.Qw)(e) ? l : null == e || "standard" === e || "default" === e ? n : void 0
        },
        p4: l,
        sB: n,
      },
    )
  },
  BrP7(e, t, a) {
    a.d(t, { t: () => A })
    var s = a("alUj"),
      l = a("niyd"),
      n = a("s3Uq"),
      i = a("on57"),
      r = a("HgnK"),
      o = a("nucZ"),
      d = a("AApV"),
      c = a("UxN3"),
      u = a("L8Yo"),
      m = a("Fx3v"),
      g = a("hZax"),
      f = a("v2mk"),
      h = a("ygO2")
    let p = {
      medium: { icon: "size-9", caption: "w-9" },
      large: { icon: "size-10", caption: "w-10" },
      xl: { icon: "size-12", caption: "w-12" },
    }
    function x(e) {
      let t,
        a,
        n,
        r,
        o,
        d,
        c,
        u,
        m,
        g,
        f,
        x,
        b = (0, l.c)(26)
      b[0] !== e
        ? (({ children: t, icon: a, size: r, surface: o, labelVisibility: d, ...n } = e),
          (b[0] = e),
          (b[1] = t),
          (b[2] = a),
          (b[3] = n),
          (b[4] = r),
          (b[5] = o),
          (b[6] = d))
        : ((t = b[1]), (a = b[2]), (n = b[3]), (r = b[4]), (o = b[5]), (d = b[6]))
      let y = void 0 === o ? "elevated" : o,
        N = void 0 === d ? "visible" : d,
        v = "large" === r && "visible" === N && "pb-1.5"
      b[7] !== v ? ((c = (0, i.A)("group/labeled-icon flex-col gap-1.5", v)), (b[7] = v), (b[8] = c)) : (c = b[8])
      let C = "elevated" === y ? "border shadow-xs" : "border-hairline",
        w = p[r]
      ;(b[9] !== C || b[10] !== w.icon
        ? ((u = (0, i.A)(
            "flex items-center justify-center rounded-full border-default bg-surface text-default group-not-aria-selected/labeled-icon:group-not-disabled/labeled-icon:group-not-aria-disabled/labeled-icon:group-hover/labeled-icon:bg-secondary-ghost-hover group-focus-visible/labeled-icon:ring-2 group-focus-visible/labeled-icon:ring-ring group-aria-selected/labeled-icon:border-transparent group-aria-selected/labeled-icon:bg-accent-solid group-aria-selected/labeled-icon:text-accent-solid",
            C,
            w.icon,
          )),
          (b[9] = C),
          (b[10] = w.icon),
          (b[11] = u))
        : (u = b[11]),
        b[12] !== a || b[13] !== u
          ? ((m = (0, s.jsx)("span", { className: u, children: a })), (b[12] = a), (b[13] = u), (b[14] = m))
          : (m = b[14]))
      let j = "hidden" === N ? "sr-only" : "text-center text-sm leading-4 whitespace-normal",
        A = "visible" === N && p[r].caption
      return (
        b[15] !== A || b[16] !== j ? ((g = (0, i.A)(j, A)), (b[15] = A), (b[16] = j), (b[17] = g)) : (g = b[17]),
        b[18] !== t || b[19] !== g
          ? ((f = (0, s.jsx)("span", { className: g, children: t })), (b[18] = t), (b[19] = g), (b[20] = f))
          : (f = b[20]),
        b[21] !== n || b[22] !== f || b[23] !== c || b[24] !== m
          ? ((x = (0, s.jsxs)(h.$, {
              ...n,
              className: c,
              color: "ghostTertiary",
              size: "inline",
              focusRing: "none",
              children: [m, f],
            })),
            (b[21] = n),
            (b[22] = f),
            (b[23] = c),
            (b[24] = m),
            (b[25] = x))
          : (x = b[25]),
        x
      )
    }
    let b = "flex min-w-0 gap-1.5 rounded-md py-1 font-medium",
      y = {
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
      N = "flex min-w-0 gap-1.5 rounded-full ring-inset",
      v = {
        ...y,
        listClassName: "-ms-3 flex min-w-0 items-center gap-1",
        selectedClassName: "bg-text/5 text-default",
        tabButtonClassName: `${N} min-h-9 px-3 leading-5 font-normal`,
        unselectedClassName: "hover:bg-secondary-ghost-hover",
      },
      C = {
        ...y,
        listClassName: "flex min-w-0 items-center",
        selectedClassName: "bg-secondary-ghost-hover text-default font-medium",
        tabButtonClassName: "flex min-w-0 rounded-full px-4 py-2.25 leading-5 ring-inset",
        unselectedClassName: "font-normal hover:bg-secondary-ghost-hover hover:text-default",
      },
      w = {
        ...y,
        listClassName: "flex min-w-0 items-center gap-1",
        selectedClassName: "bg-secondary-ghost-hover text-default",
        tabButtonClassName: "flex h-9 min-w-0 rounded-full border border-transparent py-0 font-medium ring-inset",
        unselectedClassName: "hover:bg-background-secondary-ghost-hover/50 hover:text-default",
      },
      j = {
        text: {
          ...y,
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
        toolbar: y,
        settings: { ...y, tabButtonClassName: `${b} button-toolbar` },
        search: {
          ...y,
          textSizeClassName: "text-base",
          listClassName: "flex min-w-0 items-center gap-px",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
          tabButtonClassName:
            "flex h-8 min-w-0 gap-1.5 rounded-[calc(var(--radius-2xl)-var(--spacing)-1px)] px-3 font-medium",
        },
        inset: {
          ...y,
          listClassName:
            "inline-flex min-w-0 max-w-full items-center gap-0.5 rounded-[10px] bg-surface-secondary/92 p-0.5",
        },
        page: {
          ...y,
          listClassName: "-ms-2 flex min-w-0 items-center gap-2",
          tabButtonClassName: `${y.tabButtonClassName} ring-inset`,
        },
        pill: {
          ...y,
          listClassName: "flex min-w-0 items-center gap-1",
          selectedClassName: "bg-text/5 text-default ring-1 ring-border-strong",
          tabButtonClassName:
            "flex min-w-0 gap-1.5 rounded-full border border-transparent px-4 py-2 font-medium ring-inset",
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        choice: { ...y, listClassName: "flex min-w-0 flex-wrap items-center gap-2" },
        filter: v,
        searchFilter: {
          ...v,
          tabButtonClassName: `${N} min-h-9 px-3 leading-[18px] font-normal tracking-[-0.08px]`,
          textSizeClassName: "text-[13px]",
        },
        globalSearchFilter: { ...w, tabButtonClassName: `${w.tabButtonClassName} px-4` },
        sectionFilter: {
          ...v,
          listClassName: "flex max-w-full min-w-0 flex-wrap items-center gap-2",
          tabButtonClassName: `${N} min-h-9 px-4 py-2 font-medium @lg:min-h-9.5 @lg:py-2.25`,
          textSizeClassName: "text-[0.9375rem]/5 @lg:text-[0.875rem]/5",
        },
        compactFilter: {
          ...v,
          listClassName: "flex min-w-0 items-center gap-1",
          tabButtonClassName: `${N} min-h-8 px-3 py-1.5 font-medium`,
          textSizeClassName: "text-[0.875rem]/5",
        },
        editor: {
          ...y,
          listClassName: "-ms-3 flex min-w-0 items-center gap-1 md:ms-0 md:gap-0",
          selectedClassName: "bg-text/5 text-default",
          tabButtonClassName:
            "flex min-h-9 min-w-0 gap-1.5 rounded-full px-3 leading-5 font-normal ring-inset md:min-h-9.5 md:px-4",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        browse: w,
        directory: {
          ...y,
          listClassName: "flex min-w-0 max-w-full items-center gap-0 p-px",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          tabButtonClassName:
            "flex h-9 min-w-0 rounded-full border border-transparent px-4 py-0 text-sm leading-5 font-medium ring-inset",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        segmentedPill: C,
        segmentedPillMuted: {
          ...C,
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "font-normal hover:bg-secondary-ghost-hover hover:text-default dark:text-text/50",
        },
        compactSegmentedPill: {
          ...C,
          listClassName: "flex min-w-0 items-center gap-1 px-0.5",
          tabButtonClassName: "flex h-8 min-w-0 rounded-full px-3 leading-5 ring-inset",
          textSizeClassName: "text-base",
          unselectedClassName: "font-medium hover:bg-secondary-ghost-hover hover:text-default",
          unselectedTextClassName: "text-tertiary",
        },
        profile: {
          ...y,
          itemClassName: "flex-1",
          listClassName: "flex min-w-0 items-center",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          tabButtonClassName:
            "flex h-9 w-full min-w-0 justify-center rounded-full border border-transparent px-3 py-0 font-medium",
          unselectedClassName: "hover:text-default",
        },
        icon: { ...y, listClassName: "flex max-w-full min-w-0 flex-wrap items-start justify-center gap-x-8 gap-y-2" },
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
    function A(e) {
      let t,
        a,
        r,
        o = (0, l.c)(45),
        {
          tabs: p,
          selectedKey: b,
          onSelect: y,
          onTabClick: N,
          onTabHover: v,
          onTabLeave: C,
          className: w,
          fill: A,
          scrollable: _,
          tabListRef: S,
          variant: H,
          ariaLabel: I,
          ariaLabelledBy: T,
          activationMode: B,
          animateSelection: P,
          dividerBefore: z,
        } = e,
        L = void 0 !== A && A,
        E = void 0 !== _ && _,
        R = void 0 === H ? "segmented" : H,
        F = void 0 === B ? "automatic" : B,
        O = void 0 !== P && P,
        V = (0, d.useId)(),
        Y = j[R]
      o[0] !== R ? ((t = (0, f.E)(R, "inset", "choice")), (o[0] = R), (o[1] = t)) : (t = o[1])
      let $ = t,
        U = (0, g.Zj)(!$ && "icon" !== R && "text-secondary" === Y.unselectedTextClassName && "2200939124")
      o[2] !== O || o[3] !== R
        ? ((a = O && (0, f.E)(R, "segmentedPill", "segmentedPillMuted")), (o[2] = O), (o[3] = R), (o[4] = a))
        : (a = o[4])
      let D = a,
        G = D ? "text-default font-medium" : Y.selectedClassName
      if (
        o[5] !== F ||
        o[6] !== D ||
        o[7] !== I ||
        o[8] !== T ||
        o[9] !== w ||
        o[10] !== z ||
        o[11] !== L ||
        o[12] !== y ||
        o[13] !== N ||
        o[14] !== v ||
        o[15] !== C ||
        o[16] !== Y.closeButtonClassName ||
        o[17] !== Y.itemClassName ||
        o[18] !== Y.listClassName ||
        o[19] !== Y.segmentedEdges ||
        o[20] !== Y.selectionIndicator ||
        o[21] !== Y.tabButtonClassName ||
        o[22] !== Y.textSizeClassName ||
        o[23] !== Y.unselectedClassName ||
        o[24] !== Y.unselectedTextClassName ||
        o[25] !== E ||
        o[26] !== G ||
        o[27] !== b ||
        o[28] !== V ||
        o[29] !== S ||
        o[30] !== p ||
        o[31] !== U ||
        o[32] !== $ ||
        o[33] !== R
      ) {
        let e,
          t,
          a = (0, i.A)(U ? "text-tertiary" : Y.unselectedTextClassName, Y.unselectedClassName),
          l = $ ? h.$ : "button"
        ;(o[35] !== w || o[36] !== L || o[37] !== Y.listClassName || o[38] !== E
          ? ((e = (0, i.A)(Y.listClassName, { "w-full": L, "hide-scrollbar overflow-x-auto overflow-y-hidden": E }, w)),
            (o[35] = w),
            (o[36] = L),
            (o[37] = Y.listClassName),
            (o[38] = E),
            (o[39] = e))
          : (e = o[39]),
          o[40] !== F || o[41] !== y || o[42] !== E || o[43] !== p
            ? ((t = (e) => {
                let t
                if ((0, m.r)(e) || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return
                let a = Array.from(e.currentTarget.querySelectorAll('[role="tab"]')),
                  s = a.findIndex((t) => t === e.target)
                if (s < 0 || 0 === a.length) return
                ;(e.preventDefault(), e.stopPropagation())
                let l = "rtl" === getComputedStyle(e.currentTarget).direction
                ;((t =
                  "Home" === e.key
                    ? 0
                    : "End" === e.key
                      ? a.length - 1
                      : (s + (e.key === (l ? "ArrowLeft" : "ArrowRight") ? 1 : -1) + a.length) % a.length),
                  a[t]?.focus(),
                  E && a[t]?.scrollIntoView({ block: "nearest", inline: "nearest" }))
                let n = p[t]
                null != n && "automatic" === F && y(n.key, e.timeStamp)
              }),
              (o[40] = F),
              (o[41] = y),
              (o[42] = E),
              (o[43] = p),
              (o[44] = t))
            : (t = o[44]),
          (r = (0, s.jsx)("div", {
            ref: S,
            role: "tablist",
            tabIndex: -1,
            "aria-label": I,
            "aria-labelledby": T,
            className: e,
            onWheel: E ? M : void 0,
            onKeyDown: t,
            children: p.map((e, t) => {
              let r,
                o,
                d = e.key === b,
                m = d ? G : a,
                g = 0 === t,
                f = t === p.length - 1,
                h = {
                  id: null == e.panelId ? void 0 : `${e.panelId}-tab`,
                  type: "button",
                  role: "tab",
                  "aria-controls": e.panelId,
                  "aria-label": e.ariaLabel,
                  "aria-selected": d,
                  tabIndex: d || (null == b && g) ? 0 : -1,
                  onPointerEnter: null == v ? void 0 : () => v(e.key),
                  onPointerLeave: C,
                  onClick: (t) => {
                    ;((d && "manual" !== F) || y(e.key, t.timeStamp), N?.(e.key))
                  },
                }
              return (
                "inset" === R
                  ? ((r = d ? "segmentedInsetSelected" : "ghost"), (o = "compact"))
                  : "choice" === R && ((r = d ? "choiceSelected" : "outlineGhost"), (o = "dialogAction")),
                (0, s.jsxs)(
                  "div",
                  {
                    className: (0, i.A)("relative flex min-w-0 items-center", Y.itemClassName, {
                      "flex-1": L,
                      "group/tab": null != e.onClose,
                    }),
                    children: [
                      g || e.key !== z
                        ? null
                        : (0, s.jsx)("span", { "aria-hidden": !0, className: "mx-2 h-4 w-px shrink-0 bg-border" }),
                      "icon" === R
                        ? (0, s.jsx)(x, { ...h, icon: e.icon, size: "large", children: e.name })
                        : (0, s.jsxs)(l, {
                            ...h,
                            className: (0, i.A)(
                              { "min-w-0 flex-1 justify-center": L, "relative isolate": D },
                              !$ && [
                                "cursor-interaction items-center select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
                                Y.textSizeClassName ?? "text-sm",
                                Y.tabButtonClassName,
                                "browse" === R && (e.iconOnly && !L ? "w-9 justify-center" : "px-4"),
                                E && "ring-inset",
                                Y.segmentedEdges && g && "rounded-l-md",
                                Y.segmentedEdges && f && "rounded-r-md",
                                "browse" === R && e.highlighted
                                  ? ["bg-yellow/15 text-yellow light:text-default", d && "ring-1 ring-border-strong"]
                                  : m,
                              ],
                            ),
                            color: r,
                            radius: "choice" === R ? "full" : void 0,
                            size: o,
                            children: [
                              D && d ? (0, s.jsx)(k, { layoutId: V }) : null,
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
                      "underline" === Y.selectionIndicator && d
                        ? (0, s.jsx)("div", { className: "absolute inset-x-0 bottom-[-1px] h-px bg-neutral-solid" })
                        : null,
                      null != e.onClose
                        ? (0, s.jsx)("button", {
                            type: "button",
                            "aria-label": e.closeLabel,
                            className: (0, i.A)(
                              "cursor-interaction text-tertiary hover:text-default",
                              Y.closeButtonClassName,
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
                      Y.segmentedEdges && !f
                        ? (0, s.jsx)("div", { className: "h-full w-px self-stretch bg-border" })
                        : null,
                    ],
                  },
                  e.key,
                )
              )
            }),
          })),
          (o[5] = F),
          (o[6] = D),
          (o[7] = I),
          (o[8] = T),
          (o[9] = w),
          (o[10] = z),
          (o[11] = L),
          (o[12] = y),
          (o[13] = N),
          (o[14] = v),
          (o[15] = C),
          (o[16] = Y.closeButtonClassName),
          (o[17] = Y.itemClassName),
          (o[18] = Y.listClassName),
          (o[19] = Y.segmentedEdges),
          (o[20] = Y.selectionIndicator),
          (o[21] = Y.tabButtonClassName),
          (o[22] = Y.textSizeClassName),
          (o[23] = Y.unselectedClassName),
          (o[24] = Y.unselectedTextClassName),
          (o[25] = E),
          (o[26] = G),
          (o[27] = b),
          (o[28] = V),
          (o[29] = S),
          (o[30] = p),
          (o[31] = U),
          (o[32] = $),
          (o[33] = R),
          (o[34] = r))
      } else r = o[34]
      return r
    }
    function M(e) {
      let t = e.deltaX || e.deltaY
      0 !== t && (e.currentTarget.scrollLeft = e.currentTarget.scrollLeft + t)
    }
    function k(e) {
      let t,
        a,
        n = (0, l.c)(5),
        { layoutId: i } = e,
        d = 0.25 * !(0, r.I)()
      return (
        n[0] !== d ? ((t = { type: "spring", duration: d, bounce: 0 }), (n[0] = d), (n[1] = t)) : (t = n[1]),
        n[2] !== i || n[3] !== t
          ? ((a = (0, s.jsx)(o.P.span, {
              "aria-hidden": !0,
              layoutId: i,
              initial: !1,
              className: "absolute inset-0 -z-10 rounded-full bg-secondary-ghost-hover",
              transition: t,
            })),
            (n[2] = i),
            (n[3] = t),
            (n[4] = a))
          : (a = n[4]),
        a
      )
    }
  },
  lwky(e, t, a) {
    a.d(t, { LearningHubPage: () => D })
    var s = a("alUj"),
      l = a("niyd"),
      n = a("iRMi"),
      i = a("fo2r"),
      r = a("AApV"),
      o = a("VsZQ"),
      d = a("Uokk"),
      c = a("To5n"),
      u = a("h6fL"),
      m = a("Q8aV"),
      g = a("yGJW"),
      f = a("OWtl"),
      h = a("hZax"),
      p = a("xsLm"),
      x = a("RTv1"),
      b = a("fkqc"),
      y = a("xvF4")
    let N = (0, y.a)({
        name: "chat-bubble-regular-16",
        canvas: {
          width: 16,
          height: 16,
          viewBox: "0 0 16 16",
          frame: { x: 0, y: 0, width: 16, height: 16 },
          inkBounds: { x: 1.25, y: 1.583374, width: 13.5, height: 12.833008 },
          visualBounds: { x: 1.25, y: 1.583374, width: 13.5, height: 12.833008 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 1.25, y: 1.583374, width: 13.5, height: 12.833008 },
          center: { x: 8, y: 7.999878 },
          insets: { top: 1.583374, right: 1.25, bottom: 1.583618, left: 1.25 },
          anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 7.999878 }, foreground: { x: 8, y: 7.999878 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M13.25 8c0-2.675-2.3125-4.9125-5.25-4.9125-2.9375 0-5.25 2.2375-5.25 4.9125 0 1.0625 0.425 1.7625 1 2.9125 0.1 0.1875 0.125 0.3875 0.075 0.5875l-0.1875 0.8375 0.9375-0.25 0.15-0.025c0.1 0 0.2 0 0.3 0.0375l0.15 0.05 0.3625 0.1625c0.8375 0.375 1.6 0.6 2.4625 0.6 2.9375 0 5.25-2.2375 5.25-4.9125zM14.75 8c0 3.5875-3.0625 6.4125-6.75 6.4125-1.2375 0-2.275-0.35-3.2625-0.8125l-1.6875 0.4375c-0.65 0.1625-1.2375-0.4-1.0875-1.05l0.35-1.5875c-0.5-0.975-1.0625-1.9875-1.0625-3.4 0-3.5875 3.0625-6.4125 6.75-6.4125 3.6875 0 6.75 2.825 6.75 6.4125z" fill="currentColor"/>',
        ],
      }),
      v = (0, y.a)({
        name: "chevron-right-sm-regular-16",
        canvas: {
          width: 16,
          height: 16,
          viewBox: "0 0 16 16",
          frame: { x: 0, y: 0, width: 16, height: 16 },
          inkBounds: { x: 5.916748, y: 4.583496, width: 4.028076, height: 6.833008 },
          visualBounds: { x: 5.916748, y: 4.583496, width: 4.028076, height: 6.833008 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 5.916748, y: 4.583496, width: 4.028076, height: 6.833008 },
          center: { x: 7.930786, y: 8 },
          insets: { top: 4.583496, right: 6.055176, bottom: 4.583496, left: 5.916748 },
          anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.930786, y: 8 }, foreground: { x: 7.930786, y: 8 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M6.1375 10.1375c-0.3 0.2875-0.3 0.7625 0 1.0625 0.2875 0.2875 0.7625 0.2875 1.0625 0l2.425-2.4375c0.425-0.425 0.425-1.1 0-1.525l-2.425-2.4375c-0.3-0.2875-0.775-0.2875-1.0625 0-0.3 0.3-0.3 0.775 0 1.0625l2.1375 2.1375-2.1375 2.1375z" fill="currentColor"/>',
        ],
      })
    var C = a("H5Qk"),
      w = a("W1Np"),
      j = a("LhhH"),
      A = a("HOLv"),
      M = a("BrP7"),
      k = a("aMde"),
      _ = a("xYXw")
    let S = (0, C.YK)({
        tryInChat: { id: "learningHub.cards.tryInChat", defaultMessage: "Try in chat" },
        createAProject: { id: "learningHub.cards.createAProject", defaultMessage: "Create a project" },
        reviewReminder: { id: "learningHub.cards.reviewReminder", defaultMessage: "Review reminder" },
        reviewSchedule: { id: "learningHub.cards.reviewSchedule", defaultMessage: "Review schedule" },
        openPersonalization: { id: "learningHub.cards.openPersonalization", defaultMessage: "Open personalization" },
        openNotificationSettings: {
          id: "learningHub.cards.openNotificationSettings",
          defaultMessage: "Open notification settings",
        },
        tryVoiceMode: { id: "learningHub.cards.tryVoiceMode", defaultMessage: "Try voice mode" },
        buildTheSkillInChat: { id: "learningHub.cards.buildTheSkillInChat", defaultMessage: "Build the skill in chat" },
        useMemory: { id: "learningHub.cards.useMemory", defaultMessage: "Use memory" },
        attachAFile: { id: "learningHub.cards.attachAFile", defaultMessage: "Attach a file" },
        setAReminder: { id: "learningHub.cards.setAReminder", defaultMessage: "Set a reminder" },
        scheduleASkill: { id: "learningHub.cards.scheduleASkill", defaultMessage: "Schedule a skill" },
        createASkill: { id: "learningHub.cards.createASkill", defaultMessage: "Create a skill" },
        dictateAMessage: { id: "learningHub.cards.dictateAMessage", defaultMessage: "Dictate a message" },
        connectYourApps: { id: "learningHub.cards.connectYourApps", defaultMessage: "Connect your apps" },
        connectACalendar: { id: "learningHub.cards.connectACalendar", defaultMessage: "Connect a calendar" },
        connectEmail: { id: "learningHub.cards.connectEmail", defaultMessage: "Connect email" },
        editAConnectedFile: { id: "learningHub.cards.editAConnectedFile", defaultMessage: "Edit a connected file" },
        turnOnNotifications: { id: "learningHub.cards.turnOnNotifications", defaultMessage: "Turn on notifications" },
        setYourPreferences: { id: "learningHub.cards.setYourPreferences", defaultMessage: "Set your preferences" },
        findAPastChat: { id: "learningHub.cards.findAPastChat", defaultMessage: "Find a past chat" },
        searchTheWeb: { id: "learningHub.cards.searchTheWeb", defaultMessage: "Search the web" },
        createADocument: { id: "learningHub.cards.createADocument", defaultMessage: "Create a document" },
        makeAPresentation: { id: "learningHub.cards.makeAPresentation", defaultMessage: "Make a presentation" },
        attachAScreenshot: { id: "learningHub.cards.attachAScreenshot", defaultMessage: "Attach a screenshot" },
        attachAPhoto: { id: "learningHub.cards.attachAPhoto", defaultMessage: "Attach a photo" },
        buildASpreadsheet: { id: "learningHub.cards.buildASpreadsheet", defaultMessage: "Build a spreadsheet" },
        visualizeAnIdea: { id: "learningHub.cards.visualizeAnIdea", defaultMessage: "Visualize an idea" },
      }),
      H = { label: S.tryInChat },
      I = {
        project: { label: S.createAProject },
        schedule_reminder: { label: S.reviewReminder },
        schedule_skill: { label: S.reviewSchedule },
        preferences: { label: S.openPersonalization, destination: k.c.preferences },
        notifications: { label: S.openNotificationSettings, destination: k.c.notifications },
        voice: { label: S.tryVoiceMode, destination: "/voice" },
        save_skill: { label: S.buildTheSkillInChat },
      },
      T = {
        project: S.createAProject,
        memory: S.useMemory,
        attach_file: S.attachAFile,
        voice: S.tryVoiceMode,
        schedule_reminder: S.setAReminder,
        schedule_skill: S.scheduleASkill,
        save_skill: S.createASkill,
        dictation: S.dictateAMessage,
        connect_plugins: S.connectYourApps,
        connect_calendar: S.connectACalendar,
        connect_email: S.connectEmail,
        edit_connected_files: S.editAConnectedFile,
        notifications: S.turnOnNotifications,
        preferences: S.setYourPreferences,
        past_chats: S.findAPastChat,
        search: S.searchTheWeb,
        document: S.createADocument,
        deck: S.makeAPresentation,
        screenshot: S.attachAScreenshot,
        photo: S.attachAPhoto,
        spreadsheet: S.buildASpreadsheet,
        visualize: S.visualizeAnIdea,
      }
    function B(e) {
      let t,
        a = (0, l.c)(22),
        {
          tips: n,
          headline: i,
          catalog: c,
          standalone: u,
          tipsLoading: m,
          headlineLoading: g,
          emptyReason: f,
          onRetryTips: h,
          profileLabel: p,
          activitySummary: x,
        } = e,
        y = void 0 !== u && u,
        N = void 0 !== m && m,
        C = void 0 !== g && g,
        w = (0, o.A)(),
        [j, k] = (0, r.useState)("for-you"),
        _ = (0, r.useId)()
      if (
        a[0] !== x ||
        a[1] !== c ||
        a[2] !== f ||
        a[3] !== i ||
        a[4] !== C ||
        a[5] !== w ||
        a[6] !== h ||
        a[7] !== _ ||
        a[8] !== p ||
        a[9] !== y ||
        a[10] !== j ||
        a[11] !== n ||
        a[12] !== N
      ) {
        let e, l, r
        a[14] !== c ? ((e = c ?? {}), (a[14] = c), (a[15] = e)) : (e = a[15])
        let o = Object.entries(e),
          u = y || null != c,
          m = y || null != i || C,
          g = y || null != n || N || null != f
        a[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = function () {
              k("all")
            }),
            (a[16] = l))
          : (l = a[16])
        let S = l
        ;(a[17] !== u || a[18] !== w || a[19] !== _ || a[20] !== j
          ? ((r = u
              ? (0, s.jsxs)("header", {
                  children: [
                    (0, s.jsx)("h1", {
                      className: "mb-4 text-heading-lg leading-tight font-semibold tracking-tight",
                      children: (0, s.jsx)(d.A, { id: "learningHub.cards.tips", defaultMessage: "Tips" }),
                    }),
                    (0, s.jsx)(M.t, {
                      ariaLabel: w.formatMessage({ id: "learningHub.cards.views", defaultMessage: "Tips views" }),
                      variant: "sectionFilter",
                      tabs: [
                        {
                          key: "for-you",
                          name: w.formatMessage({ id: "learningHub.cards.forYou", defaultMessage: "For you" }),
                          panelId: _ + "-for-you",
                        },
                        {
                          key: "all",
                          name: w.formatMessage({ id: "learningHub.cards.all", defaultMessage: "All tips" }),
                          panelId: _ + "-all",
                        },
                      ],
                      selectedKey: j,
                      onSelect: k,
                    }),
                  ],
                })
              : null),
            (a[17] = u),
            (a[18] = w),
            (a[19] = _),
            (a[20] = j),
            (a[21] = r))
          : (r = a[21]),
          (t = (0, s.jsxs)("div", {
            className: "@container mx-auto w-full max-w-3xl text-default",
            children: [
              r,
              "for-you" === j
                ? (0, s.jsxs)("div", {
                    id: _ + "-for-you",
                    role: u ? "tabpanel" : void 0,
                    "aria-labelledby": u ? _ + "-for-you-tab" : void 0,
                    children: [
                      m
                        ? (0, s.jsx)(z, {
                            headline: i,
                            loading: C,
                            badge: p ?? w.formatMessage({ id: "learningHub.cards.forYou", defaultMessage: "For you" }),
                            summary:
                              x ??
                              w.formatMessage({
                                id: "learningHub.cards.activity",
                                defaultMessage: "Based on your activity in this workspace.",
                              }),
                          })
                        : null,
                      g
                        ? (0, s.jsxs)("section", {
                            "aria-label": w.formatMessage({
                              id: "learningHub.cards.nextLabel",
                              defaultMessage: "What to try next",
                            }),
                            className: m ? "border-t border-default pt-8 sm:pt-10" : "pt-7",
                            children: [
                              (0, s.jsx)("h2", {
                                className: "mb-6 text-sm leading-5 font-medium text-secondary",
                                children: (0, s.jsx)(d.A, {
                                  id: "learningHub.cards.next",
                                  defaultMessage: "What to try next",
                                }),
                              }),
                              n && n.length > 0 ? (0, s.jsx)(R, { tips: n }) : null,
                              N && !n?.length ? (0, s.jsx)(L, {}) : null,
                              N || n?.length
                                ? null
                                : (0, s.jsxs)("div", {
                                    className: "space-y-3 pb-3",
                                    role: "status",
                                    children: [
                                      (0, s.jsx)("p", {
                                        className: "text-base text-secondary",
                                        children:
                                          f ??
                                          w.formatMessage({
                                            id: "learningHub.cards.empty",
                                            defaultMessage: "No personalized tips were selected this time.",
                                          }),
                                      }),
                                      h
                                        ? (0, s.jsx)(b.$, {
                                            color: "secondary",
                                            variant: "outline",
                                            size: "xl",
                                            pill: !0,
                                            onClick: h,
                                            children: (0, s.jsx)(d.A, {
                                              id: "learningHub.cards.retry",
                                              defaultMessage: "Try again",
                                            }),
                                          })
                                        : null,
                                    ],
                                  }),
                              o.length > 0
                                ? (0, s.jsx)("div", {
                                    className: "mt-8 flex justify-center",
                                    children: (0, s.jsxs)(b.$, {
                                      color: "primary",
                                      variant: "ghost",
                                      size: "lg",
                                      pill: !0,
                                      onClick: S,
                                      children: [
                                        (0, s.jsx)(d.A, {
                                          id: "learningHub.cards.viewAll",
                                          defaultMessage: "View all tips <count>\xb7 {total}</count>",
                                          values: { total: o.length, count: P },
                                        }),
                                        (0, s.jsx)(A.I, {
                                          asset: v,
                                          "aria-hidden": "true",
                                          className: "size-4 text-tertiary",
                                        }),
                                      ],
                                    }),
                                  })
                                : null,
                            ],
                          })
                        : null,
                    ],
                  })
                : (0, s.jsxs)("section", {
                    id: _ + "-all",
                    role: "tabpanel",
                    "aria-labelledby": _ + "-all-tab",
                    className: "pt-9",
                    children: [
                      (0, s.jsx)("h2", {
                        className: "mb-6 text-sm leading-5 font-medium text-secondary",
                        children: (0, s.jsx)(d.A, {
                          id: "learningHub.cards.available",
                          defaultMessage: "Available in this workspace",
                        }),
                      }),
                      o.length > 0
                        ? (0, s.jsx)(R, {
                            tips: o.map((e) => {
                              let [t, a] = e,
                                s = ""
                              return (
                                "string" == typeof a
                                  ? (s = w.formatMessage(
                                      {
                                        id: "learningHub.cards.prompt",
                                        defaultMessage: "Help me try this in ChatGPT. {description}",
                                      },
                                      { description: a },
                                    ))
                                  : "prompt" === a.type && (s = a.base_prompt),
                                {
                                  tip_id: t,
                                  title: Object.hasOwn(T, t) ? w.formatMessage(T[t]) : t.replaceAll("_", " "),
                                  short_description: "string" == typeof a ? a : a.recommendation_instructions,
                                  prompt: s,
                                }
                              )
                            }),
                          })
                        : (0, s.jsx)("p", {
                            role: "status",
                            className: "text-secondary",
                            children: N
                              ? w.formatMessage({
                                  id: "learningHub.cards.loadingCatalog",
                                  defaultMessage: "Loading your tip catalog\u2026",
                                })
                              : w.formatMessage({
                                  id: "learningHub.cards.emptyCatalog",
                                  defaultMessage: "No catalog was returned for this workspace.",
                                }),
                          }),
                    ],
                  }),
            ],
          })),
          (a[0] = x),
          (a[1] = c),
          (a[2] = f),
          (a[3] = i),
          (a[4] = C),
          (a[5] = w),
          (a[6] = h),
          (a[7] = _),
          (a[8] = p),
          (a[9] = y),
          (a[10] = j),
          (a[11] = n),
          (a[12] = N),
          (a[13] = t))
      } else t = a[13]
      return t
    }
    function P(e) {
      return (0, s.jsx)("span", { className: "font-normal text-tertiary", children: e })
    }
    function z(e) {
      let t,
        a,
        n,
        i,
        r,
        c,
        m,
        g,
        f,
        h = (0, l.c)(23),
        { headline: p, badge: b, summary: y, loading: N } = e,
        v = (0, o.A)(),
        { nameAtLogin: C, profilePictureUrlAtLogin: w } = (0, u.As)()
      ;(h[0] !== v
        ? ((t = v.formatMessage({ id: "learningHub.cards.profile", defaultMessage: "Your tips profile" })),
          (h[0] = v),
          (h[1] = t))
        : (t = h[1]),
        h[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, s.jsx)("div", { "aria-hidden": "true", className: "ring-adsEPD" })),
            (n = (0, s.jsx)("span", { className: "pointer-_vAfz7", "aria-hidden": "true" })),
            (h[2] = a),
            (h[3] = n))
          : ((a = h[2]), (n = h[3])))
      let A = C ?? null,
        M = w ?? null
      return (
        h[4] !== A || h[5] !== M
          ? ((i = (0, s.jsx)("div", {
              className: "absolute inset-x-2 top-2 aspect-square",
              children: (0, s.jsx)(j.e, { size: "fill", name: A, src: M, alt: "" }),
            })),
            (h[4] = A),
            (h[5] = M),
            (h[6] = i))
          : (i = h[6]),
        h[7] !== b
          ? ((r = (0, s.jsx)("div", {
              className: "absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap",
              children: (0, s.jsx)(x.E, {
                variant: "solid",
                size: "lg",
                pill: !0,
                className: "bg-neutral-solid! text-neutral-solid!",
                children: b,
              }),
            })),
            (h[7] = b),
            (h[8] = r))
          : (r = h[8]),
        h[9] !== i || h[10] !== r
          ? ((c = (0, s.jsxs)("div", {
              className: "relative grid h-30 w-28 place-items-center",
              children: [a, n, i, r],
            })),
            (h[9] = i),
            (h[10] = r),
            (h[11] = c))
          : (c = h[11]),
        h[12] !== p || h[13] !== v || h[14] !== N
          ? ((m =
              N && !p
                ? (0, s.jsx)("p", {
                    role: "status",
                    className: "mt-7 text-base text-secondary motion-safe:animate-pulse",
                    children: (0, s.jsx)(d.A, {
                      id: "learningHub.cards.preparing",
                      defaultMessage: "Preparing your headline\u2026",
                    }),
                  })
                : (0, s.jsx)("h2", {
                    className: "mt-7 max-w-lg text-heading-lg leading-8 font-medium tracking-tight text-balance",
                    children:
                      p ??
                      v.formatMessage({
                        id: "learningHub.cards.defaultHeadline",
                        defaultMessage: "Discover what to try next in ChatGPT.",
                      }),
                  })),
            (h[12] = p),
            (h[13] = v),
            (h[14] = N),
            (h[15] = m))
          : (m = h[15]),
        h[16] !== y
          ? ((g = (0, s.jsx)("p", { className: "mt-5 text-sm leading-5 text-secondary", children: y })),
            (h[16] = y),
            (h[17] = g))
          : (g = h[17]),
        h[18] !== t || h[19] !== g || h[20] !== c || h[21] !== m
          ? ((f = (0, s.jsxs)("section", {
              "aria-label": t,
              className: "flex flex-col items-center px-2 pt-7 pb-9 text-center sm:pt-8 sm:pb-10",
              children: [c, m, g],
            })),
            (h[18] = t),
            (h[19] = g),
            (h[20] = c),
            (h[21] = m),
            (h[22] = f))
          : (f = h[22]),
        f
      )
    }
    function L() {
      let e,
        t,
        a = (0, l.c)(2)
      return (
        a[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)("span", {
              className: "sr-only",
              children: (0, s.jsx)(d.A, {
                id: "learningHub.cards.finding",
                defaultMessage: "Finding personalized tips\u2026",
              }),
            })),
            (a[0] = e))
          : (e = a[0]),
        a[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsxs)("div", {
              role: "status",
              children: [
                e,
                (0, s.jsx)("div", {
                  "aria-hidden": "true",
                  className: "grid gap-8 motion-safe:animate-pulse @xl:grid-cols-2",
                  children: [0, 1, 2, 3].map(E),
                }),
              ],
            })),
            (a[1] = t))
          : (t = a[1]),
        t
      )
    }
    function E(e) {
      return (0, s.jsxs)(
        "div",
        {
          className: "flex gap-4",
          children: [
            (0, s.jsx)("span", { className: "size-11 shrink-0 self-start rounded-xl bg-surface-secondary" }),
            (0, s.jsxs)("div", {
              className: "flex-1 space-y-3 pt-1",
              children: [
                (0, s.jsx)("div", { className: "h-3 w-3/4 rounded bg-surface-secondary" }),
                (0, s.jsx)("div", { className: "h-3 w-full rounded bg-surface-secondary" }),
                (0, s.jsx)("div", { className: "h-7 w-24 rounded-full bg-surface-secondary" }),
              ],
            }),
          ],
        },
        e,
      )
    }
    function R(e) {
      let t,
        a,
        n = (0, l.c)(13),
        { tips: r } = e,
        d = (0, i.gh)(f.u),
        u = (0, o.A)(),
        g = (0, c.Zp)(),
        h = (0, m.p8)()
      if (n[0] !== u || n[1] !== g || n[2] !== d || n[3] !== h || n[4] !== r) {
        let e
        ;(n[6] !== u || n[7] !== g || n[8] !== d || n[9] !== h
          ? ((e = (e) => {
              let t = e.onSelect ? (0, k.B)(e.tip_id, e.prompt) : null,
                a = Object.hasOwn(I, e.tip_id) ? I[e.tip_id] : H,
                l = a.label
              return (
                t?.kind === "coachmark"
                  ? (l = T[t.tip] ?? a.label)
                  : e.prompt && (a.destination || "project" === e.tip_id) && (l = S.tryInChat),
                (0, s.jsx)(
                  "li",
                  {
                    ref: e.impressionRef,
                    children: (0, s.jsxs)("article", {
                      className: "flex h-full items-start gap-4",
                      children: [
                        (0, s.jsx)("span", {
                          "aria-hidden": "true",
                          className:
                            "flex size-11 shrink-0 items-center justify-center rounded-xl bg-surface-secondary",
                          children: (0, s.jsx)(_.V, { tipId: e.tip_id, size: 28 }),
                        }),
                        (0, s.jsxs)("div", {
                          className: "flex min-w-0 flex-1 flex-col items-start self-stretch",
                          children: [
                            (0, s.jsx)("h3", { className: "text-sm leading-5 font-medium", children: e.title }),
                            (0, s.jsx)("p", {
                              className: "mt-1 text-sm leading-5 text-secondary",
                              children: e.short_description,
                            }),
                            (0, s.jsx)(F, { tip: e }),
                            (0, s.jsxs)("div", {
                              className: "mt-auto grid w-full grid-cols-[auto_minmax(0,1fr)] pt-3",
                              children: [
                                e.feedback,
                                (0, s.jsx)(b.$, {
                                  className: "col-start-2 row-start-1 justify-self-start",
                                  color: "primary",
                                  variant: "outline",
                                  size: "xl",
                                  pill: !0,
                                  disabled: null != e.onSelect && null == t,
                                  onClick: () => {
                                    ;(e.onSelect?.(t),
                                      t ||
                                        (e.prompt || "project" !== e.tip_id
                                          ? !e.prompt && a.destination
                                            ? g(a.destination)
                                            : h({
                                                activeProject: null,
                                                freshDraft: !0,
                                                prefillPrompt: e.prompt,
                                                prefillPromptFormat: "plain",
                                                selectChat: !0,
                                              })
                                          : (0, w.N)(d, g)))
                                  },
                                  children: e.experiment?.cta_label ?? u.formatMessage(l),
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  },
                  e.tip_id,
                )
              )
            }),
            (n[6] = u),
            (n[7] = g),
            (n[8] = d),
            (n[9] = h),
            (n[10] = e))
          : (e = n[10]),
          (t = r.map(e)),
          (n[0] = u),
          (n[1] = g),
          (n[2] = d),
          (n[3] = h),
          (n[4] = r),
          (n[5] = t))
      } else t = n[5]
      return (
        n[11] !== t
          ? ((a = (0, s.jsx)("ul", { className: "grid grid-cols-1 gap-8 @xl:grid-cols-2", children: t })),
            (n[11] = t),
            (n[12] = a))
          : (a = n[12]),
        a
      )
    }
    function F(e) {
      let t,
        a,
        n,
        i,
        r,
        u,
        m = (0, l.c)(16),
        { tip: g } = e,
        f = (0, o.A)(),
        h = g.metadata?.sources
      if (!h?.length) return null
      let p = h.find(O)?.title
      m[0] !== p || m[1] !== h.length
        ? ((t = p
            ? (0, s.jsx)(d.A, {
                id: "learningHub.cards.fromNamedChats",
                defaultMessage: "From {title}{more, plural, =0 {} one { and # more} other { and # more}}",
                values: { title: p, more: h.length - 1 },
              })
            : (0, s.jsx)(d.A, {
                id: "learningHub.cards.fromCount",
                defaultMessage: "From {count, plural, one {# chat} other {# chats}}",
                values: { count: h.length },
              })),
          (m[0] = p),
          (m[1] = h.length),
          (m[2] = t))
        : (t = m[2])
      let x = t
      if (
        (m[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, s.jsx)(A.I, { asset: N, className: "size-4 shrink-0", "aria-hidden": "true" })), (m[3] = a))
          : (a = m[3]),
        m[4] !== x
          ? ((n = (0, s.jsxs)("summary", {
              className: "flex cursor-interaction list-none items-center gap-2",
              children: [a, (0, s.jsx)("span", { children: x })],
            })),
            (m[4] = x),
            (m[5] = n))
          : (n = m[5]),
        m[6] !== f || m[7] !== h)
      ) {
        let e
        ;(m[9] !== f
          ? ((e = (e, t) =>
              (0, s.jsx)(
                "li",
                {
                  children: (0, s.jsx)(c.N_, {
                    className: "underline",
                    to: `/c/${encodeURIComponent(e.id)}`,
                    children:
                      e.title ||
                      f.formatMessage(
                        { id: "learningHub.cards.chatFallback", defaultMessage: "Chat {number}" },
                        { number: t + 1 },
                      ),
                  }),
                },
                e.id,
              )),
            (m[9] = f),
            (m[10] = e))
          : (e = m[10]),
          (i = h.map(e)),
          (m[6] = f),
          (m[7] = h),
          (m[8] = i))
      } else i = m[8]
      return (
        m[11] !== i
          ? ((r = (0, s.jsx)("ul", { className: "mt-1 space-y-1 ps-6", children: i })), (m[11] = i), (m[12] = r))
          : (r = m[12]),
        m[13] !== n || m[14] !== r
          ? ((u = (0, s.jsxs)("details", { className: "mt-1.5 text-xs leading-4.5 text-tertiary", children: [n, r] })),
            (m[13] = n),
            (m[14] = r),
            (m[15] = u))
          : (u = m[15]),
        u
      )
    }
    function O(e) {
      return e.title
    }
    var V = a("pAsz"),
      Y = a("R3je"),
      $ = a("IXld"),
      U = a("eulS")
    function D() {
      let e,
        t = (0, l.c)(5),
        { accountId: a, userId: n, authMethod: i, isLoading: r } = (0, u.As)(),
        o = (0, h.Zj)("1345687949"),
        d = (0, h.DR)("1345687949")
      if (r || d) return null
      if (!o || "chatgpt" !== i || !a || !n) {
        let e
        return (
          t[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(c.C5, { to: "/", replace: !0 })), (t[0] = e))
            : (e = t[0]),
          e
        )
      }
      let m = a + ":" + n
      return (
        t[1] !== a || t[2] !== m || t[3] !== n
          ? ((e = (0, s.jsx)(G, { accountId: a, userId: n }, m)), (t[1] = a), (t[2] = m), (t[3] = n), (t[4] = e))
          : (e = t[4]),
        e
      )
    }
    function G(e) {
      let t,
        a,
        u,
        h,
        x,
        b,
        y = (0, l.c)(18),
        { accountId: N, userId: v } = e,
        C = (0, i.gh)(f.u),
        w = (0, c.Zp)(),
        j = (0, m.p8)(),
        A = (0, o.A)(),
        M = (0, r.useRef)(new Set())
      y[0] !== N || y[1] !== v
        ? ((t = { owner: { accountId: N, userId: v }, surface: "page" }), (y[0] = N), (y[1] = v), (y[2] = t))
        : (t = y[2])
      let { tips: k, isPending: _, isError: S, refetch: H } = (0, i._U)(V._v, t),
        I = k?.map((e, t) => {
          let a = (0, $.C)(e, t, n.CodexLearningHubSurface.CODEX_LEARNING_HUB_SURFACE_LEVEL_UP)
          return {
            impressionRef: (t) => {
              if (null != t)
                return C.watch((s) => {
                  let { get: l } = s
                  if (!M.current.has(e.id) && "allowed" === l(g.YV).getAnalyticsAdmission())
                    return (0, p.q)(
                      t,
                      () => (
                        M.current.add(e.id),
                        (0, g.yy)(C, n.CodexLearningHubTipInteraction, {
                          ...a,
                          action: n.CodexLearningHubTipAction.CODEX_LEARNING_HUB_TIP_ACTION_SHOWN,
                        }),
                        !0
                      ),
                    )
                })
            },
            onSelect: (t) => {
              if (null != t) {
                if (
                  ((0, g.yy)(C, n.CodexLearningHubTipInteraction, {
                    ...a,
                    action: n.CodexLearningHubTipAction.CODEX_LEARNING_HUB_TIP_ACTION_SELECTED,
                  }),
                  "coachmark" === t.kind)
                )
                  return void j({
                    activeProject: null,
                    codexAppMode: "work",
                    learningHubCoachmark: { accountId: N, userId: v, cardId: e.id, tip: t.tip, analytics: a },
                  })
                ;((0, V.gc)(C, { accountId: N, userId: v, cardId: e.id }),
                  "prompt" === t.kind ? (0, Y.M)(C, N, v, t.prompt) : "settings" === t.kind && w(t.destination))
              }
            },
            feedback: (0, s.jsx)(U.N, { accountId: N, userId: v, cardId: e.id, surface: "level_up" }, e.id),
            tip_id: e.tip_id ?? e.id,
            title: e.title,
            short_description: e.description ?? "",
            prompt: e.prompt,
          }
        })
      return (
        y[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, s.jsx)("h1", {
              className: "mx-auto mb-6 w-full max-w-3xl text-heading-lg font-semibold",
              children: (0, s.jsx)(d.A, { id: "learningHub.title", defaultMessage: "Level Up" }),
            })),
            (y[3] = a))
          : (a = y[3]),
        y[4] !== S || y[5] !== I ? ((u = S ? [] : I), (y[4] = S), (y[5] = I), (y[6] = u)) : (u = y[6]),
        y[7] !== A || y[8] !== S
          ? ((h = S
              ? A.formatMessage({ id: "learningHub.error", defaultMessage: "Your tips couldn\u2019t be loaded." })
              : A.formatMessage({ id: "learningHub.noCurrentTips", defaultMessage: "No tips to show right now" })),
            (y[7] = A),
            (y[8] = S),
            (y[9] = h))
          : (h = y[9]),
        y[10] !== S || y[11] !== H
          ? ((x = S
              ? () => {
                  H()
                }
              : void 0),
            (y[10] = S),
            (y[11] = H),
            (y[12] = x))
          : (x = y[12]),
        y[13] !== _ || y[14] !== u || y[15] !== h || y[16] !== x
          ? ((b = (0, s.jsxs)("main", {
              className: "h-full min-h-0 overflow-y-auto px-5 py-10 text-default",
              children: [a, (0, s.jsx)(B, { tips: u, tipsLoading: _, emptyReason: h, onRetryTips: x })],
            })),
            (y[13] = _),
            (y[14] = u),
            (y[15] = h),
            (y[16] = x),
            (y[17] = b))
          : (b = y[17]),
        b
      )
    }
  },
}
//# sourceMappingURL=911531.89a22948aa.js.map
