export const __rspack_esm_ids = [653676]
export const __webpack_modules__ = {
  SVco(e, o, t) {
    let a = (0, t("H5Qk").YK)({
      black: { id: "codex.projectAppearance.color.option.black", defaultMessage: "Default" },
      blue: { id: "codex.projectAppearance.color.option.blue", defaultMessage: "Blue" },
      green: { id: "codex.projectAppearance.color.option.green", defaultMessage: "Green" },
      orange: { id: "codex.projectAppearance.color.option.orange", defaultMessage: "Orange" },
      pink: { id: "codex.projectAppearance.color.option.pink", defaultMessage: "Pink" },
      purple: { id: "codex.projectAppearance.color.option.purple", defaultMessage: "Purple" },
      red: { id: "codex.projectAppearance.color.option.red", defaultMessage: "Red" },
      yellow: { id: "codex.projectAppearance.color.option.yellow", defaultMessage: "Yellow" },
    })
    t.d(
      o,
      {},
      {
        E: function (e, o) {
          return e.formatMessage(a[o])
        },
        K: ["black", "red", "orange", "yellow", "green", "blue", "purple", "pink"],
      },
    )
  },
  tCUD(e, o, t) {
    t.d(o, { SymbolBrowser: () => er })
    var a = t("alUj"),
      i = t("niyd"),
      l = t("fo2r"),
      r = t("VsZQ"),
      n = t("OWtl"),
      c = t("on57"),
      s = t("AApV"),
      d = t("ho10"),
      u = t("Uokk"),
      g = t("ygO2"),
      p = t("HOLv"),
      m = t("bVeK"),
      h = t("W9jG"),
      f = t("R3ks"),
      y = t("hapj"),
      b = t("PxbF"),
      v = t("w7KC"),
      x = t("IoBG"),
      w = t("ymnE"),
      k = t("fqDt"),
      j = t("o7Wo"),
      M = t("H5Qk")
    let I = (0, M.YK)({
        choices: { id: "emoji.choices.heading", defaultMessage: "Emojis" },
        recent: { id: "emoji.category.recent", defaultMessage: "Recently used" },
        suggested: { id: "emoji.category.suggested", defaultMessage: "Suggested" },
        results: { id: "emoji.search.results", defaultMessage: "Search results" },
      }),
      A = [
        {
          id: "Smileys & Emotion",
          icon: f.U,
          label: (0, M.zR)({ id: "emoji.category.smileys", defaultMessage: "Smileys and emotion" }),
        },
        {
          id: "People & Body",
          icon: b.F,
          label: (0, M.zR)({ id: "emoji.category.people", defaultMessage: "People and body" }),
        },
        {
          id: "Animals & Nature",
          icon: w.m,
          label: (0, M.zR)({ id: "emoji.category.nature", defaultMessage: "Animals and nature" }),
        },
        {
          id: "Food & Drink",
          icon: j.W,
          label: (0, M.zR)({ id: "emoji.category.food", defaultMessage: "Food and drink" }),
        },
        {
          id: "Travel & Places",
          icon: h.S,
          label: (0, M.zR)({ id: "emoji.category.travel", defaultMessage: "Travel and places" }),
        },
        {
          id: "Activities",
          icon: k.y,
          label: (0, M.zR)({ id: "emoji.category.activities", defaultMessage: "Activities" }),
        },
        { id: "Objects", icon: x.F, label: (0, M.zR)({ id: "emoji.category.objects", defaultMessage: "Objects" }) },
        { id: "Symbols", icon: v._, label: (0, M.zR)({ id: "emoji.category.symbols", defaultMessage: "Symbols" }) },
        { id: "Flags", icon: y.U, label: (0, M.zR)({ id: "emoji.category.flags", defaultMessage: "Flags" }) },
      ]
    function C(e) {
      let o,
        t,
        l,
        n,
        c,
        s,
        d = (0, i.c)(18),
        { activeSectionId: u, suggestedLabel: h, onSelect: f } = e,
        y = (0, r.A)()
      if (
        (d[0] === Symbol.for("react.memo_cache_sentinel") ? ((o = (0, a.jsx)(m.QC9, {})), (d[0] = o)) : (o = d[0]),
        d[1] !== h ? ((t = { id: "suggested", icon: o, label: h }), (d[1] = h), (d[2] = t)) : (t = d[2]),
        d[3] !== y || d[4] !== t)
      ) {
        let e
        ;(d[6] !== y
          ? ((e = (e) => ({ id: e.id, icon: (0, a.jsx)(p.I, { asset: e.icon }), label: y.formatMessage(e.label) })),
            (d[6] = y),
            (d[7] = e))
          : (e = d[7]),
          (l = [t, ...A.map(e)]),
          (d[3] = y),
          (d[4] = t),
          (d[5] = l))
      } else l = d[5]
      let b = l
      d[8] !== y
        ? ((n = y.formatMessage({ id: "emoji.categories.label", defaultMessage: "Emoji categories" })),
          (d[8] = y),
          (d[9] = n))
        : (n = d[9])
      let v = null == f
      return (
        d[10] !== u || d[11] !== b || d[12] !== f
          ? ((c = b.map((e) =>
              (0, a.jsx)(
                g.$,
                {
                  color: u === e.id ? "secondary" : "ghost",
                  focusRing: "inset",
                  size: "compact",
                  uniform: !0,
                  radius: "full",
                  "aria-label": e.label,
                  "aria-current": u === e.id ? "true" : void 0,
                  onClick: () => f?.(e.id),
                  children: e.icon,
                },
                e.id,
              ),
            )),
            (d[10] = u),
            (d[11] = b),
            (d[12] = f),
            (d[13] = c))
          : (c = d[13]),
        d[14] !== n || d[15] !== v || d[16] !== c
          ? ((s = (0, a.jsx)("div", {
              className: "flex items-center justify-between gap-0.5",
              role: "group",
              "aria-label": n,
              inert: v,
              children: c,
            })),
            (d[14] = n),
            (d[15] = v),
            (d[16] = c),
            (d[17] = s))
          : (s = d[17]),
        s
      )
    }
    var z = t("HgLj"),
      S = t("Fx3v"),
      E = t("v2mk"),
      B = t("H2L8"),
      R = t("NSYJ"),
      P = t("cntB"),
      F = t("CoDS")
    function N(e) {
      let o,
        t,
        l,
        r,
        n,
        c = (0, i.c)(13),
        { url: d } = e,
        u = (0, s.useRef)(null)
      c[0] === Symbol.for("react.memo_cache_sentinel") ? ((o = { once: !0 }), (c[0] = o)) : (o = c[0])
      let g = (0, P.W)(u, o),
        [p, h] = (0, s.useState)("loading")
      return (
        c[1] !== p ? ((t = "loading" === p ? (0, a.jsx)(F.e, {}) : null), (c[1] = p), (c[2] = t)) : (t = c[2]),
        c[3] !== p
          ? ((l = "error" === p ? (0, a.jsx)(m.oJq, { className: "text-secondary" }) : null), (c[3] = p), (c[4] = l))
          : (l = c[4]),
        c[5] !== g || c[6] !== p || c[7] !== d
          ? ((r =
              g && "error" !== p
                ? (0, a.jsx)("img", {
                    ref: (e) => {
                      e?.complete && h(e.naturalWidth > 0 ? "loaded" : "error")
                    },
                    className: "size-6 object-contain",
                    alt: "",
                    draggable: !1,
                    hidden: "loading" === p,
                    src: d,
                    onLoad: () => h("loaded"),
                    onError: () => h("error"),
                  })
                : null),
            (c[5] = g),
            (c[6] = p),
            (c[7] = d),
            (c[8] = r))
          : (r = c[8]),
        c[9] !== t || c[10] !== l || c[11] !== r
          ? ((n = (0, a.jsxs)("span", {
              ref: u,
              className: "relative flex size-6 items-center justify-center",
              "data-symbol-glyph": "",
              "aria-hidden": !0,
              children: [t, l, r],
            })),
            (c[9] = t),
            (c[10] = l),
            (c[11] = r),
            (c[12] = n))
          : (n = c[12]),
        n
      )
    }
    function _(e) {
      let o,
        t,
        l,
        r,
        n = (0, i.c)(28),
        {
          id: c,
          autoFocus: s,
          compact: d,
          compactSize: u,
          disabled: g,
          focusedIndex: p,
          highlightFirstResult: m,
          onFocusChoice: h,
          onSelect: f,
          section: y,
          selectedValues: b,
          setSectionElement: v,
          showHeading: x,
          trackPointer: w,
        } = e,
        k = d ? Math.max(1, y.choices.length) : 8
      n[0] !== y.id || n[1] !== v ? ((o = (e) => v(y.id, e)), (n[0] = y.id), (n[1] = v), (n[2] = o)) : (o = n[2])
      let j = y.heading
      return (
        n[3] !== k || n[4] !== y.heading || n[5] !== x
          ? ((t = x
              ? (0, a.jsx)("div", {
                  role: "row",
                  children: (0, a.jsx)("div", {
                    className: "truncate text-xs font-medium text-secondary",
                    role: "columnheader",
                    "aria-colspan": k,
                    children: y.heading,
                  }),
                })
              : null),
            (n[3] = k),
            (n[4] = y.heading),
            (n[5] = x),
            (n[6] = t))
          : (t = n[6]),
        n[7] !== s ||
        n[8] !== k ||
        n[9] !== d ||
        n[10] !== u ||
        n[11] !== g ||
        n[12] !== p ||
        n[13] !== m ||
        n[14] !== c ||
        n[15] !== h ||
        n[16] !== f ||
        n[17] !== y.choices ||
        n[18] !== y.id ||
        n[19] !== y.renderChoice ||
        n[20] !== b ||
        n[21] !== w
          ? ((l = Array.from({ length: Math.ceil(y.choices.length / k) }, (e, o) =>
              (0, a.jsx)(
                L,
                {
                  id: c,
                  autoFocus: s,
                  compact: d,
                  compactSize: u,
                  columns: k,
                  choices: y.choices,
                  renderChoice: y.renderChoice,
                  disabled: g,
                  focusedColumn: Math.floor(p / k) === o ? p % k : -1,
                  highlightFirstResult: m && 0 === o,
                  rowIndex: o,
                  sectionId: y.id,
                  selectedValues: b,
                  trackPointer: w,
                  onFocusChoice: h,
                  onSelect: f,
                },
                y.choices[o * k]?.value,
              ),
            )),
            (n[7] = s),
            (n[8] = k),
            (n[9] = d),
            (n[10] = u),
            (n[11] = g),
            (n[12] = p),
            (n[13] = m),
            (n[14] = c),
            (n[15] = h),
            (n[16] = f),
            (n[17] = y.choices),
            (n[18] = y.id),
            (n[19] = y.renderChoice),
            (n[20] = b),
            (n[21] = w),
            (n[22] = l))
          : (l = n[22]),
        n[23] !== y.heading || n[24] !== o || n[25] !== t || n[26] !== l
          ? ((r = (0, a.jsxs)("div", {
              ref: o,
              className: "flex flex-col gap-1",
              role: "rowgroup",
              "aria-label": j,
              children: [t, l],
            })),
            (n[23] = y.heading),
            (n[24] = o),
            (n[25] = t),
            (n[26] = l),
            (n[27] = r))
          : (r = n[27]),
        r
      )
    }
    function L(e) {
      let o,
        t,
        l,
        r = (0, i.c)(39),
        {
          id: n,
          autoFocus: s,
          compact: d,
          compactSize: u,
          columns: p,
          choices: m,
          renderChoice: h,
          disabled: f,
          focusedColumn: y,
          highlightFirstResult: b,
          onFocusChoice: v,
          onSelect: x,
          rowIndex: w,
          sectionId: k,
          selectedValues: j,
          trackPointer: M,
        } = e
      if (
        (r[0] !== d || r[1] !== u
          ? ((o = (0, c.A)(
              d
                ? ["flex w-max", "small" === u ? "gap-1.5" : "gap-2.5"]
                : "grid grid-cols-8 gap-1 [contain-intrinsic-block-size:auto_calc(var(--spacing)*8)] [content-visibility:auto] focus-within:[content-visibility:visible]",
            )),
            (r[0] = d),
            (r[1] = u),
            (r[2] = o))
          : (o = r[2]),
        r[3] !== s ||
          r[4] !== m ||
          r[5] !== p ||
          r[6] !== d ||
          r[7] !== u ||
          r[8] !== f ||
          r[9] !== y ||
          r[10] !== b ||
          r[11] !== n ||
          r[12] !== v ||
          r[13] !== x ||
          r[14] !== h ||
          r[15] !== w ||
          r[16] !== k ||
          r[17] !== j ||
          r[18] !== M)
      ) {
        let e
        ;(r[20] !== s ||
        r[21] !== p ||
        r[22] !== d ||
        r[23] !== u ||
        r[24] !== f ||
        r[25] !== y ||
        r[26] !== b ||
        r[27] !== n ||
        r[28] !== v ||
        r[29] !== x ||
        r[30] !== h ||
        r[31] !== w ||
        r[32] !== k ||
        r[33] !== j ||
        r[34] !== M
          ? ((e = (e, o) => {
              let t = w * p + o,
                i = o === y,
                l = j?.includes(e.value)
              return (0, a.jsx)(
                "div",
                {
                  className: "flex justify-center",
                  role: "gridcell",
                  children: (0, a.jsxs)(g.$, {
                    id: `${n}-${t}`,
                    className: (0, c.A)(
                      "group/symbol relative",
                      d && [
                        "compactButton-xn8O7M",
                        "flex shrink-0 items-center justify-center rounded-full aria-pressed:bg-surface-tertiary",
                        "small" === u ? "size-9" : "size-11",
                      ],
                    ),
                    unstyled: d,
                    color: l ? "secondary" : "ghostMuted",
                    radius: "large",
                    size: "iconCircle",
                    "aria-label": e.metadata.label,
                    "aria-pressed": l,
                    "aria-disabled": d ? f : void 0,
                    autoFocus: s && i,
                    disabled: d ? void 0 : f,
                    tabIndex: i ? 0 : -1,
                    onFocus: () => v(k, t),
                    onPointerMove: () => {
                      M && v(k, t)
                    },
                    onClick: (o) => {
                      f ||
                        x(
                          e,
                          d
                            ? (o.currentTarget.querySelector("[data-symbol-glyph]") ?? o.currentTarget)
                            : o.currentTarget,
                        )
                    },
                    children: [
                      (0, a.jsx)("span", {
                        className: (0, c.A)(
                          "pointer-events-none absolute inset-0 bg-secondary-ghost-hover opacity-0 group-focus-visible/symbol:opacity-100 group-active/symbol:opacity-100 pointer-fine:group-hover/symbol:opacity-100",
                          d ? "rounded-full" : "rounded-lg",
                          (M ? i : b && 0 === o) && "group-not-focus-within/symbol-grid:opacity-100",
                        ),
                        "aria-hidden": !0,
                      }),
                      null == h ? (0, a.jsx)(T, { choice: e, compact: d, compactSize: u }) : h(e),
                    ],
                  }),
                },
                e.value,
              )
            }),
            (r[20] = s),
            (r[21] = p),
            (r[22] = d),
            (r[23] = u),
            (r[24] = f),
            (r[25] = y),
            (r[26] = b),
            (r[27] = n),
            (r[28] = v),
            (r[29] = x),
            (r[30] = h),
            (r[31] = w),
            (r[32] = k),
            (r[33] = j),
            (r[34] = M),
            (r[35] = e))
          : (e = r[35]),
          (t = m.slice(w * p, (w + 1) * p).map(e)),
          (r[3] = s),
          (r[4] = m),
          (r[5] = p),
          (r[6] = d),
          (r[7] = u),
          (r[8] = f),
          (r[9] = y),
          (r[10] = b),
          (r[11] = n),
          (r[12] = v),
          (r[13] = x),
          (r[14] = h),
          (r[15] = w),
          (r[16] = k),
          (r[17] = j),
          (r[18] = M),
          (r[19] = t))
      } else t = r[19]
      return (
        r[36] !== o || r[37] !== t
          ? ((l = (0, a.jsx)("div", { className: o, role: "row", children: t })), (r[36] = o), (r[37] = t), (r[38] = l))
          : (l = r[38]),
        l
      )
    }
    function T(e) {
      let o,
        t = (0, i.c)(14),
        { choice: l, compact: r, compactSize: n } = e
      if ("emoji" === l.kind) {
        let e,
          o,
          i,
          s = r && "small" === n ? "text-[20px]" : "text-[24px]"
        return (
          t[0] !== r || t[1] !== n
            ? ((e = r && [
                "compactEmoji-eE9h7V",
                "flex items-center justify-center",
                "small" === n ? "size-5" : "size-6",
              ]),
              (t[0] = r),
              (t[1] = n),
              (t[2] = e))
            : (e = t[2]),
          t[3] !== s || t[4] !== e
            ? ((o = (0, c.A)(s, "relative leading-none", e)), (t[3] = s), (t[4] = e), (t[5] = o))
            : (o = t[5]),
          t[6] !== l.value || t[7] !== o
            ? ((i = (0, a.jsx)("span", {
                className: o,
                "data-symbol-glyph": "",
                "aria-hidden": !0,
                children: l.value,
              })),
              (t[6] = l.value),
              (t[7] = o),
              (t[8] = i))
            : (i = t[8]),
          i
        )
      }
      if ("teamIcon" === l.kind) {
        let e
        return (
          t[9] !== l.metadata.url
            ? ((e = (0, a.jsx)(N, { url: l.metadata.url }, l.metadata.url)), (t[9] = l.metadata.url), (t[10] = e))
            : (e = t[10]),
          e
        )
      }
      let s = B.Fi[l.metadata.color ?? "black"]
      return (
        t[11] !== l.value || t[12] !== s.accentClassName
          ? ((o = (0, a.jsx)("span", {
              className: "relative",
              "data-symbol-glyph": "",
              "aria-hidden": !0,
              children: (0, a.jsx)(R.x, { className: s.accentClassName, icon: l.value, size: 20 }),
            })),
            (t[11] = l.value),
            (t[12] = s.accentClassName),
            (t[13] = o))
          : (o = t[13]),
        o
      )
    }
    function D(e) {
      let o,
        t,
        l,
        n,
        c,
        d,
        u,
        g,
        p,
        m,
        h,
        f = (0, i.c)(69),
        {
          id: y,
          autoFocus: b,
          compact: v,
          compactSize: x,
          disabled: w,
          keyboardTarget: k,
          kind: j,
          selectedValues: M,
          sections: I,
          showHeadings: A,
          setSectionElement: C,
          focusedSectionId: z,
          focusedIndex: B,
          onFocusChoice: R,
          highlightFirstResult: P,
          onSelect: F,
          onReturnToSearch: N,
        } = e,
        L = void 0 !== b && b,
        T = void 0 !== v && v,
        D = void 0 === x ? "large" : x,
        V = void 0 !== w && w,
        O = void 0 === A || A,
        U = (0, r.A)(),
        W = (0, s.useRef)(null)
      if (f[0] !== z || f[1] !== I) {
        let e
        ;(f[3] !== z ? ((e = (e) => e.id === z), (f[3] = z), (f[4] = e)) : (e = f[4]),
          (o = I.findIndex(e)),
          (f[0] = z),
          (f[1] = I),
          (f[2] = o))
      } else o = f[2]
      let $ = o,
        q = I[$]?.choices[B] == null ? void 0 : `${y}-${$}-${B}`
      f[5] !== T || f[6] !== V || f[7] !== q || f[8] !== R || f[9] !== N || f[10] !== I
        ? ((t = (e, o) => {
            let t = W.current
            if (null == t || V || e.defaultPrevented || e.isComposing || 229 === e.keyCode || (0, S.r)(e)) return
            let a = Array.from(t.querySelectorAll("button")),
              i = a.findIndex((t) => (o ? t.id === q : t === e.target))
            if (i < 0) return
            let l = (e) => {
                if (null != e)
                  if (o) {
                    let o = a.indexOf(e),
                      t = 0
                    for (let e of I) {
                      if (o < t + e.choices.length) {
                        R(e.id, o - t)
                        break
                      }
                      t += e.choices.length
                    }
                    e.scrollIntoView({ block: "nearest" })
                  } else e.focus()
              },
              r = () => {
                ;(e.preventDefault(), o && e.stopPropagation())
              }
            if (o && (0, E.E)(e.key, "Enter", "Tab")) {
              ;(r(), a[i].click())
              return
            }
            let n = "rtl" === getComputedStyle(t).direction,
              c = i
            if ((0, E.E)(e.key, "ArrowDown", "ArrowUp")) {
              let o = Array.from(t.querySelectorAll('[role="row"]'), H).filter(K),
                n = o.findIndex((e) => e.includes(a[i])),
                c = o[n].indexOf(a[i])
              if ((r(), "ArrowUp" === e.key && 0 === n)) return void N()
              let s = o[Math.max(0, Math.min(o.length - 1, n + ("ArrowDown" === e.key ? 1 : -1)))]
              return void l(s[Math.min(c, s.length - 1)])
            }
            if ("ArrowRight" === e.key) c += n ? -1 : 1
            else if ("ArrowLeft" === e.key) c += n ? 1 : -1
            else if ("Home" === e.key) c = 0
            else {
              if ("End" !== e.key) return
              c = a.length - 1
            }
            ;(r(), l(a[T ? (c + a.length) % a.length : Math.max(0, Math.min(a.length - 1, c))]))
          }),
          (f[5] = T),
          (f[6] = V),
          (f[7] = q),
          (f[8] = R),
          (f[9] = N),
          (f[10] = I),
          (f[11] = t))
        : (t = f[11])
      let G = t
      f[12] !== G
        ? ((l = (e) => {
            G(e, !0)
          }),
          (f[12] = G),
          (f[13] = l))
        : (l = f[13])
      let Q = (0, s.useEffectEvent)(l)
      if (
        (f[14] !== Q || f[15] !== y || f[16] !== k
          ? ((n = () => {
              if (null == k) return
              let e = (e) => Q(e),
                o = new Map(
                  ["aria-autocomplete", "aria-controls", "aria-haspopup", "aria-activedescendant"].map((e) => [
                    e,
                    k.getAttribute(e),
                  ]),
                )
              return (
                k.addEventListener("keydown", e, !0),
                k.setAttribute("aria-autocomplete", "list"),
                k.setAttribute("aria-controls", y),
                k.setAttribute("aria-haspopup", "grid"),
                () => {
                  for (let [t, a] of (k.removeEventListener("keydown", e, !0), o))
                    null == a ? k.removeAttribute(t) : k.setAttribute(t, a)
                }
              )
            }),
            (f[14] = Q),
            (f[15] = y),
            (f[16] = k),
            (f[17] = n))
          : (n = f[17]),
        f[18] !== y || f[19] !== k ? ((c = [y, k]), (f[18] = y), (f[19] = k), (f[20] = c)) : (c = f[20]),
        (0, s.useEffect)(n, c),
        f[21] !== q || f[22] !== k
          ? ((d = () => {
              null == q ? k?.removeAttribute("aria-activedescendant") : k?.setAttribute("aria-activedescendant", q)
            }),
            (u = [q, k]),
            (f[21] = q),
            (f[22] = k),
            (f[23] = d),
            (f[24] = u))
          : ((d = f[23]), (u = f[24])),
        (0, s.useEffect)(d, u),
        "emoji" === j)
      ) {
        let e
        ;(f[25] !== U
          ? ((e = U.formatMessage({ id: "emoji.grid.label", defaultMessage: "Emojis" })), (f[25] = U), (f[26] = e))
          : (e = f[26]),
          (g = e))
      } else if ("teamIcon" === j) {
        let e
        ;(f[27] !== U
          ? ((e = U.formatMessage({ id: "symbolPicker.teamIconGrid.label", defaultMessage: "Team icons" })),
            (f[27] = U),
            (f[28] = e))
          : (e = f[28]),
          (g = e))
      } else {
        let e
        ;(f[29] !== U
          ? ((e = U.formatMessage({ id: "symbolPicker.iconGrid.label", defaultMessage: "Icons" })),
            (f[29] = U),
            (f[30] = e))
          : (e = f[30]),
          (g = e))
      }
      let Y = g
      if (
        (f[31] !== G ? ((p = (e) => G(e.nativeEvent, !1)), (f[31] = G), (f[32] = p)) : (p = f[32]),
        f[33] !== L ||
          f[34] !== T ||
          f[35] !== D ||
          f[36] !== V ||
          f[37] !== B ||
          f[38] !== z ||
          f[39] !== P ||
          f[40] !== y ||
          f[41] !== k ||
          f[42] !== R ||
          f[43] !== F ||
          f[44] !== I ||
          f[45] !== M ||
          f[46] !== C ||
          f[47] !== O)
      ) {
        let e
        ;(f[49] !== L ||
        f[50] !== T ||
        f[51] !== D ||
        f[52] !== V ||
        f[53] !== B ||
        f[54] !== z ||
        f[55] !== P ||
        f[56] !== y ||
        f[57] !== k ||
        f[58] !== R ||
        f[59] !== F ||
        f[60] !== M ||
        f[61] !== C ||
        f[62] !== O
          ? ((e = (e, o) =>
              (0, a.jsx)(
                _,
                {
                  id: `${y}-${o}`,
                  autoFocus: L,
                  compact: T,
                  compactSize: D,
                  disabled: V,
                  section: e,
                  selectedValues: M,
                  showHeading: O,
                  setSectionElement: C,
                  focusedIndex: e.id === z ? B : -1,
                  highlightFirstResult: P && 0 === o,
                  trackPointer: null != k,
                  onFocusChoice: R,
                  onSelect: F,
                },
                e.id,
              )),
            (f[49] = L),
            (f[50] = T),
            (f[51] = D),
            (f[52] = V),
            (f[53] = B),
            (f[54] = z),
            (f[55] = P),
            (f[56] = y),
            (f[57] = k),
            (f[58] = R),
            (f[59] = F),
            (f[60] = M),
            (f[61] = C),
            (f[62] = O),
            (f[63] = e))
          : (e = f[63]),
          (m = I.map(e)),
          (f[33] = L),
          (f[34] = T),
          (f[35] = D),
          (f[36] = V),
          (f[37] = B),
          (f[38] = z),
          (f[39] = P),
          (f[40] = y),
          (f[41] = k),
          (f[42] = R),
          (f[43] = F),
          (f[44] = I),
          (f[45] = M),
          (f[46] = C),
          (f[47] = O),
          (f[48] = m))
      } else m = f[48]
      return (
        f[64] !== y || f[65] !== g || f[66] !== p || f[67] !== m
          ? ((h = (0, a.jsx)("div", {
              id: y,
              ref: W,
              className: "group/symbol-grid flex flex-col gap-2",
              role: "grid",
              tabIndex: -1,
              "aria-label": Y,
              onKeyDown: p,
              children: m,
            })),
            (f[64] = y),
            (f[65] = g),
            (f[66] = p),
            (f[67] = m),
            (f[68] = h))
          : (h = f[68]),
        h
      )
    }
    function K(e) {
      return e.length > 0
    }
    function H(e) {
      return Array.from(e.querySelectorAll("button"))
    }
    var V = t("uS25"),
      O = t("punB"),
      U = t("v0Bz"),
      W = t("bIvi")
    function $() {}
    function q(e) {
      let o,
        t,
        l,
        r,
        n,
        g,
        p,
        m,
        h,
        f,
        y,
        b,
        v,
        x,
        w,
        k,
        j,
        M,
        I,
        A,
        S,
        E,
        B,
        R,
        P,
        F,
        N,
        _,
        L,
        T,
        K,
        H,
        q,
        Q,
        Y,
        Z,
        J,
        X,
        ee = (0, i.c)(138)
      ee[0] !== e
        ? (({
            sections: g,
            choices: o,
            sectionIds: n,
            selectedValues: p,
            suggestedLabel: h,
            onSelectSymbol: l,
            autoFocus: f,
            deferEmojiCatalog: y,
            disabled: b,
            inputRef: t,
            layout: v,
            compactSize: x,
            showHeadings: m,
            showSearch: w,
            ...r
          } = e),
          (ee[0] = e),
          (ee[1] = o),
          (ee[2] = t),
          (ee[3] = l),
          (ee[4] = r),
          (ee[5] = n),
          (ee[6] = g),
          (ee[7] = p),
          (ee[8] = m),
          (ee[9] = h),
          (ee[10] = f),
          (ee[11] = y),
          (ee[12] = b),
          (ee[13] = v),
          (ee[14] = x),
          (ee[15] = w))
        : ((o = ee[1]),
          (t = ee[2]),
          (l = ee[3]),
          (r = ee[4]),
          (n = ee[5]),
          (g = ee[6]),
          (p = ee[7]),
          (m = ee[8]),
          (h = ee[9]),
          (f = ee[10]),
          (y = ee[11]),
          (b = ee[12]),
          (v = ee[13]),
          (x = ee[14]),
          (w = ee[15]))
      let eo = void 0 === f || f,
        et = void 0 !== y && y,
        ea = void 0 !== b && b,
        ei = void 0 === v ? "grid" : v,
        el = void 0 === x ? "large" : x,
        er = void 0 === w || w,
        {
          availableHeight: en,
          capabilities: ec,
          footer: es,
          keyboardTarget: ed,
          kind: eu,
          onClear: eg,
          onKindChange: ep,
          onQueryChange: em,
          onReturnToSearch: eh,
          query: ef,
          inputValue: ey,
        } = r,
        eb = void 0 === ey ? ef : ey,
        ev = (0, s.useRef)(null),
        [ex, ew] = (0, s.useState)(null),
        ek = (0, s.useId)(),
        ej = `${eu}:${ef}`
      ee[16] !== ef ? ((k = ef.trim()), (ee[16] = ef), (ee[17] = k)) : (k = ee[17])
      let eM = k.length > 0,
        [eI, eA] = (0, s.useState)(!1),
        eC = (0, s.useDeferredValue)(!0, !et),
        ez = !eC && !eI && "emoji" === eu && !eM && ec.emoji?.allowedEmojis == null
      ee[18] !== ez || ee[19] !== g
        ? ((j = ez ? g.slice(0, 2).map(G) : g), (ee[18] = ez), (ee[19] = g), (ee[20] = j))
        : (j = ee[20])
      let eS = j,
        [eE, eB] = (0, s.useState)(null)
      ee[21] !== eE || ee[22] !== ej || ee[23] !== n
        ? ((M = eE?.resultsKey === ej && n.includes(eE.sectionId) ? eE : null),
          (ee[21] = eE),
          (ee[22] = ej),
          (ee[23] = n),
          (ee[24] = M))
        : (M = ee[24])
      let eR = M
      ;(eE !== eR && eB(null),
        ee[25] !== g || ee[26] !== p
          ? ((I = g.find((e) => e.choices.some((e) => p?.includes(e.value))) ?? g[0]),
            (ee[25] = g),
            (ee[26] = p),
            (ee[27] = I))
          : (I = ee[27]))
      let eP = I
      ee[28] !== ej
        ? ((A = (e, o, t) => {
            let a = void 0 === t ? ej : t
            eB((t) =>
              t?.resultsKey === a && t.sectionId === e && t.index === o ? t : { resultsKey: a, sectionId: e, index: o },
            )
          }),
          (ee[28] = ej),
          (ee[29] = A))
        : (A = ee[29])
      let eF = A
      ;(ee[30] !== ez || ee[31] !== n
        ? ((S = ez ? n.slice(0, 2) : n), (ee[30] = ez), (ee[31] = n), (ee[32] = S))
        : (S = ee[32]),
        ee[33] !== ex || ee[34] !== S
          ? ((E = { container: ex, sectionIds: S }), (ee[33] = ex), (ee[34] = S), (ee[35] = E))
          : (E = ee[35]))
      let {
        activeSectionId: eN,
        scrollToSection: e_,
        setSectionElement: eL,
      } = (function (e) {
        let o,
          t,
          a,
          l,
          r,
          n,
          c = (0, i.c)(14),
          { container: d, sectionIds: u } = e
        c[0] === Symbol.for("react.memo_cache_sentinel") ? ((o = {}), (c[0] = o)) : (o = c[0])
        let g = (0, s.useRef)(o)
        c[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (e, o) => {
              null == o ? delete g.current[e] : (g.current[e] = o)
            }),
            (c[1] = t))
          : (t = c[1])
        let p = t
        c[2] !== d || c[3] !== u[0]
          ? ((a = (e) => {
              let o = g.current[e]
              null != d &&
                null != o &&
                d.scrollTo({
                  top:
                    e === u[0]
                      ? 0
                      : d.scrollTop +
                        (o.getBoundingClientRect().top - d.getBoundingClientRect().top) / (d.currentCSSZoom || 1) -
                        (Number.parseFloat(getComputedStyle(d).scrollPaddingTop) || 0),
                  behavior: "instant",
                })
            }),
            (c[2] = d),
            (c[3] = u[0]),
            (c[4] = a))
          : (a = c[4])
        let m = (0, W.K)(a)
        c[5] !== d || c[6] !== u
          ? ((l = (e) => {
              if (null == d) return $
              d.addEventListener("scroll", e, { passive: !0 })
              let o = "u" < typeof ResizeObserver ? null : new ResizeObserver(e)
              if (null != o)
                for (let e of (o.observe(d), null != d.firstElementChild && o.observe(d.firstElementChild), u)) {
                  let t = g.current[e]
                  null != t && o.observe(t)
                }
              return () => {
                ;(d.removeEventListener("scroll", e), o?.disconnect())
              }
            }),
            (c[5] = d),
            (c[6] = u),
            (c[7] = l))
          : (l = c[7])
        let h = l
        c[8] !== d || c[9] !== u
          ? ((r = () => {
              if (0 === u.length) return null
              if (null == d || 0 === d.scrollTop) return u[0]
              let e =
                  d.getBoundingClientRect().top +
                  (Number.parseFloat(getComputedStyle(d).scrollPaddingTop) || 0) * (d.currentCSSZoom || 1),
                o = u[0]
              for (let t of u) {
                let a = g.current[t]
                if (null != a) {
                  if (a.getBoundingClientRect().top > e) break
                  o = t
                }
              }
              return o
            }),
            (c[8] = d),
            (c[9] = u),
            (c[10] = r))
          : (r = c[10])
        let f = r,
          y = (0, s.useSyncExternalStore)(h, f, f)
        return (
          c[11] !== m || c[12] !== y
            ? ((n = { activeSectionId: y, scrollToSection: m, setSectionElement: p }),
              (c[11] = m),
              (c[12] = y),
              (c[13] = n))
            : (n = c[13]),
          n
        )
      })(E)
      if ("emoji" === eu && ec.emoji?.allowedEmojis == null) {
        let e,
          o,
          t = eM ? null : eN
        ;(ee[36] !== eC || ee[37] !== ea || ee[38] !== eF || ee[39] !== em || ee[40] !== e_
          ? ((e = ea
              ? void 0
              : (e) => {
                  ;((0, d.flushSync)(() => {
                    ;(eC || eA(!0), em(""), eF(e, 0, "emoji:"))
                  }),
                    e_(e))
                }),
            (ee[36] = eC),
            (ee[37] = ea),
            (ee[38] = eF),
            (ee[39] = em),
            (ee[40] = e_),
            (ee[41] = e))
          : (e = ee[41]),
          ee[42] !== h || ee[43] !== t || ee[44] !== e
            ? ((o = (0, a.jsx)(C, { activeSectionId: t, suggestedLabel: h, onSelect: e })),
              (ee[42] = h),
              (ee[43] = t),
              (ee[44] = e),
              (ee[45] = o))
            : (o = ee[45]),
          (B = o))
      } else if ("icon" === eu && ec.icons?.onColorChange != null) {
        let e
        ;(ee[46] !== ec.icons.color || ee[47] !== ec.icons.onColorChange || ee[48] !== ea
          ? ((e = (0, a.jsx)(O.L, { color: ec.icons.color, disabled: ea, onColorChange: ec.icons.onColorChange })),
            (ee[46] = ec.icons.color),
            (ee[47] = ec.icons.onColorChange),
            (ee[48] = ea),
            (ee[49] = e))
          : (e = ee[49]),
          (B = e))
      }
      if (0 === o.length)
        if ("emoji" === eu) {
          let e
          ;(ee[50] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(u.A, { id: "emoji.search.empty", defaultMessage: "No matching emoji" })), (ee[50] = e))
            : (e = ee[50]),
            (R = e))
        } else if (ec.icons?.needsColor) {
          let e
          ;(ee[51] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(u.A, {
                id: "codex.space.page.symbol.replacementColor",
                defaultMessage: "Choose a color for your new Space icon",
              })),
              (ee[51] = e))
            : (e = ee[51]),
            (R = e))
        } else {
          let e
          ;(ee[52] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(u.A, { id: "symbolPicker.icons.empty", defaultMessage: "No matching icons" })),
              (ee[52] = e))
            : (e = ee[52]),
            (R = e))
        }
      let eT = r.embedded,
        eD = "sheet" === ei,
        eK = "teamIcon" !== eu,
        eH = "compact" === ei
      ;(ee[53] !== t ? ((P = (0, z.P)(ev, t)), (ee[53] = t), (ee[54] = P)) : (P = ee[54]),
        ee[55] !== eo ||
        ee[56] !== o[0] ||
        ee[57] !== ea ||
        ee[58] !== ek ||
        ee[59] !== eb ||
        ee[60] !== em ||
        ee[61] !== l ||
        ee[62] !== ex ||
        ee[63] !== er
          ? ((F = er
              ? {
                  autoFocus: eo,
                  disabled: ea,
                  "aria-controls": ek,
                  value: eb,
                  onChange: (e) => em(e.currentTarget.value),
                  onKeyDown: (e) => {
                    if (!e.nativeEvent.isComposing && 229 !== e.nativeEvent.keyCode) {
                      if ("ArrowDown" === e.key) (e.preventDefault(), ex?.querySelector("button")?.focus())
                      else if ("Enter" === e.key) {
                        e.preventDefault()
                        let t = o[0]
                        null != t && l(t)
                      }
                    }
                  },
                }
              : void 0),
            (ee[55] = eo),
            (ee[56] = o[0]),
            (ee[57] = ea),
            (ee[58] = ek),
            (ee[59] = eb),
            (ee[60] = em),
            (ee[61] = l),
            (ee[62] = ex),
            (ee[63] = er),
            (ee[64] = F))
          : (F = ee[64]),
        ee[65] !== ec ||
        ee[66] !== ea ||
        ee[67] !== eu ||
        ee[68] !== eg ||
        ee[69] !== ep ||
        ee[70] !== r.onBack ||
        ee[71] !== P ||
        ee[72] !== F
          ? ((N = (0, a.jsx)(V.A, {
              ref: P,
              onBack: r.onBack,
              capabilities: ec,
              disabled: ea,
              kind: eu,
              onClear: eg,
              onKindChange: ep,
              search: F,
            })),
            (ee[65] = ec),
            (ee[66] = ea),
            (ee[67] = eu),
            (ee[68] = eg),
            (ee[69] = ep),
            (ee[70] = r.onBack),
            (ee[71] = P),
            (ee[72] = F),
            (ee[73] = N))
          : (N = ee[73]),
        ee[74] !== ed
          ? ((_ =
              null == ed
                ? void 0
                : (e) => {
                    e.target !== ev.current && e.preventDefault()
                  }),
            (ee[74] = ed),
            (ee[75] = _))
          : (_ = ee[75]),
        ee[76] !== ea || ee[77] !== eb || ee[78] !== em || ee[79] !== er
          ? ((L = (e) => {
              !ea &&
                er &&
                !e.defaultPrevented &&
                !e.nativeEvent.isComposing &&
                229 !== e.nativeEvent.keyCode &&
                !e.altKey &&
                !e.ctrlKey &&
                !e.metaKey &&
                1 === e.key.length &&
                "" !== e.key.trim() &&
                e.target instanceof HTMLElement &&
                e.currentTarget.contains(e.target) &&
                null == e.target.closest("input, textarea, [contenteditable]") &&
                (e.preventDefault(), em(eb + e.key), ev.current?.focus())
            }),
            (ee[76] = ea),
            (ee[77] = eb),
            (ee[78] = em),
            (ee[79] = er),
            (ee[80] = L))
          : (L = ee[80]))
      let eV = B,
        eO = eM ? void 0 : es,
        eU = r.width
      ;(ee[81] !== ez
        ? ((T = ez
            ? (e) => {
                "End" === e.key && (0, d.flushSync)(() => eA(!0))
              }
            : void 0),
          (ee[81] = ez),
          (ee[82] = T))
        : (T = ee[82]),
        ee[83] !== el || ee[84] !== ei
          ? ((K = (0, c.A)(
              "flex select-none",
              "compact" === ei ? ["items-center", "small" === el ? "gap-1.5" : "gap-2.5"] : "flex-col gap-1",
            )),
            (ee[83] = el),
            (ee[84] = ei),
            (ee[85] = K))
          : (K = ee[85]),
        ee[86] !== o.length || ee[87] !== eu
          ? ((H =
              o.length > 0
                ? (0, a.jsx)("div", {
                    className: "sr-only",
                    role: "status",
                    "aria-atomic": "true",
                    children:
                      "emoji" === eu
                        ? (0, a.jsx)(u.A, {
                            id: "emoji.search.count",
                            defaultMessage: "{count, plural, one {# emoji} other {# emojis}}",
                            values: { count: o.length },
                          })
                        : (0, a.jsx)(u.A, {
                            id: "symbolPicker.icons.count",
                            defaultMessage: "{count, plural, one {# icon} other {# icons}}",
                            values: { count: o.length },
                          }),
                  })
                : null),
            (ee[86] = o.length),
            (ee[87] = eu),
            (ee[88] = H))
          : (H = ee[88]))
      let eW = "compact" !== ei && (m ?? ("icon" !== eu || eM)),
        e$ = eo && !er && null == ed,
        eq = "compact" === ei,
        eG = eR?.sectionId ?? eP?.id ?? ""
      return (
        ee[89] !== eR?.index || ee[90] !== eP || ee[91] !== p
          ? ((q = eR?.index ?? Math.max(0, eP?.choices.findIndex((e) => p?.includes(e.value)) ?? -1)),
            (ee[89] = eR?.index),
            (ee[90] = eP),
            (ee[91] = p),
            (ee[92] = q))
          : (q = ee[92]),
        ee[93] !== eh ? ((Q = eh ?? (() => ev.current?.focus())), (ee[93] = eh), (ee[94] = Q)) : (Q = ee[94]),
        ee[95] !== el ||
        ee[96] !== ea ||
        ee[97] !== eF ||
        ee[98] !== ek ||
        ee[99] !== eM ||
        ee[100] !== ed ||
        ee[101] !== eu ||
        ee[102] !== l ||
        ee[103] !== eS ||
        ee[104] !== p ||
        ee[105] !== eL ||
        ee[106] !== eW ||
        ee[107] !== e$ ||
        ee[108] !== eq ||
        ee[109] !== eG ||
        ee[110] !== q ||
        ee[111] !== Q
          ? ((Y = (0, a.jsx)(D, {
              id: ek,
              kind: eu,
              sections: eS,
              showHeadings: eW,
              autoFocus: e$,
              compact: eq,
              compactSize: el,
              disabled: ea,
              keyboardTarget: ed,
              selectedValues: p,
              setSectionElement: eL,
              focusedSectionId: eG,
              focusedIndex: q,
              onFocusChoice: eF,
              highlightFirstResult: eM,
              onSelect: l,
              onReturnToSearch: Q,
            })),
            (ee[95] = el),
            (ee[96] = ea),
            (ee[97] = eF),
            (ee[98] = ek),
            (ee[99] = eM),
            (ee[100] = ed),
            (ee[101] = eu),
            (ee[102] = l),
            (ee[103] = eS),
            (ee[104] = p),
            (ee[105] = eL),
            (ee[106] = eW),
            (ee[107] = e$),
            (ee[108] = eq),
            (ee[109] = eG),
            (ee[110] = q),
            (ee[111] = Q),
            (ee[112] = Y))
          : (Y = ee[112]),
        ee[113] !== R
          ? ((Z =
              null != R
                ? (0, a.jsx)("div", {
                    className: "py-4 text-center text-sm text-secondary",
                    role: "status",
                    children: R,
                  })
                : null),
            (ee[113] = R),
            (ee[114] = Z))
          : (Z = ee[114]),
        ee[115] !== r.trailing || ee[116] !== T || ee[117] !== K || ee[118] !== H || ee[119] !== Y || ee[120] !== Z
          ? ((J = (0, a.jsxs)("div", { onKeyDownCapture: T, className: K, children: [H, Y, r.trailing, Z] })),
            (ee[115] = r.trailing),
            (ee[116] = T),
            (ee[117] = K),
            (ee[118] = H),
            (ee[119] = Y),
            (ee[120] = Z),
            (ee[121] = J))
          : (J = ee[121]),
        ee[122] !== en ||
        ee[123] !== B ||
        ee[124] !== el ||
        ee[125] !== r.embedded ||
        ee[126] !== r.width ||
        ee[127] !== ej ||
        ee[128] !== er ||
        ee[129] !== eD ||
        ee[130] !== eK ||
        ee[131] !== eH ||
        ee[132] !== N ||
        ee[133] !== _ ||
        ee[134] !== L ||
        ee[135] !== eO ||
        ee[136] !== J
          ? ((X = (0, a.jsx)(U.Q, {
              embedded: eT,
              sheet: eD,
              availableHeight: en,
              collapseSearchOnScroll: eK,
              compact: eH,
              compactSize: el,
              hasSearch: er,
              header: N,
              onMouseDown: _,
              onKeyDown: L,
              categories: eV,
              resultsKey: ej,
              resultsRef: ew,
              footer: eO,
              width: eU,
              children: J,
            })),
            (ee[122] = en),
            (ee[123] = B),
            (ee[124] = el),
            (ee[125] = r.embedded),
            (ee[126] = r.width),
            (ee[127] = ej),
            (ee[128] = er),
            (ee[129] = eD),
            (ee[130] = eK),
            (ee[131] = eH),
            (ee[132] = N),
            (ee[133] = _),
            (ee[134] = L),
            (ee[135] = eO),
            (ee[136] = J),
            (ee[137] = X))
          : (X = ee[137]),
        X
      )
    }
    function G(e, o) {
      return 0 === o ? e : { ...e, choices: e.choices.slice(0, 64) }
    }
    let Q = (0, t("Nwp9").m3)("emoji-recent-v1", [])
    var Y = t("i5ac"),
      Z = t.n(Y),
      J = t("pTAT"),
      X = t("eErE")
    let ee = A.map((e) => ({
        id: e.id,
        heading: e.label,
        choices: (0, J.searchBrowserEmojis)("")
          .filter((o) => o.category === e.id)
          .map((e) => ea(e)),
      })),
      eo = (0, X.p)("", 1 / 0).flatMap(({ emoji: e }) => (0, J.getBrowserEmoji)(e) ?? [])
    function et(e, o) {
      return o.formatMessage(e.some((e) => null != (0, J.getBrowserEmoji)(e)) ? I.recent : I.suggested)
    }
    function ea(e, o) {
      return { kind: "emoji", value: e.emoji, metadata: { label: o?.(e.emoji) ?? e.name, categoryId: e.category } }
    }
    var ei = t("qlvd")
    let el = [
      {
        id: "people",
        label: (0, M.zR)({ id: "symbolPicker.teamIcons.category.people", defaultMessage: "People and work" }),
      },
      {
        id: "nature",
        label: (0, M.zR)({ id: "symbolPicker.teamIcons.category.nature", defaultMessage: "Animals and nature" }),
      },
      {
        id: "food",
        label: (0, M.zR)({ id: "symbolPicker.teamIcons.category.food", defaultMessage: "Food and drink" }),
      },
      {
        id: "travel",
        label: (0, M.zR)({ id: "symbolPicker.teamIcons.category.travel", defaultMessage: "Travel and places" }),
      },
      {
        id: "activities",
        label: (0, M.zR)({ id: "symbolPicker.teamIcons.category.activities", defaultMessage: "Activities" }),
      },
      {
        id: "technology",
        label: (0, M.zR)({
          id: "symbolPicker.teamIcons.category.technology",
          defaultMessage: "Technology and science",
        }),
      },
    ]
    function er(e) {
      let o,
        t,
        c,
        s,
        d,
        u,
        g,
        p,
        m = (0, i.c)(41),
        h = (0, l.gh)(n.u),
        { capabilities: f, disabled: y, kind: b, onSelect: v, query: x } = e,
        w = void 0 !== y && y,
        k = (0, r.A)(),
        j = (0, l.Ul)(Q)
      if (
        m[0] !== f.emoji ||
        m[1] !== f.icons ||
        m[2] !== f.teamIcons?.choices ||
        m[3] !== f.teamIcons?.selectedIcon ||
        m[4] !== k ||
        m[5] !== b ||
        m[6] !== x ||
        m[7] !== j
      ) {
        if ("emoji" === b && null != f.emoji)
          t = (function ({ capability: e, query: o, recentEmojis: t, intl: a }) {
            let { getEmojiLabel: i, renderSuggestedEmoji: l } = e,
              r = o.trim().length > 0
            if (null != e.allowedEmojis) {
              let t = new Set((0, J.searchBrowserEmojis)(o).map(({ emoji: e }) => e.replaceAll("\uFE0F", "")))
              return [
                {
                  id: "allowed",
                  heading: a.formatMessage(I.choices),
                  choices: e.allowedEmojis.flatMap((e) => {
                    let a = (0, J.getBrowserEmoji)(e),
                      l = a?.name ?? e
                    return !r || t.has(e.replaceAll("\uFE0F", "")) || l.includes(o.trim().toLowerCase())
                      ? [{ kind: "emoji", value: e, metadata: { label: i?.(e) ?? l, categoryId: a?.category } }]
                      : []
                  }),
                },
              ]
            }
            if (r)
              return [
                {
                  id: "results",
                  heading: a.formatMessage(I.results),
                  choices: (0, J.searchBrowserEmojis)(o).map((e) => ea(e, i)),
                },
              ]
            let n = t.flatMap((e) => (0, J.getBrowserEmoji)(e) ?? []),
              c = Z()(n.length > 0 ? n : eo, (e) => e.emoji).slice(0, 8)
            return [
              {
                id: "suggested",
                heading: et(null == e.suggestedEmojis ? t : [], a),
                choices:
                  null == e.suggestedEmojis
                    ? c.map((e) => ea(e, i))
                    : e.suggestedEmojis.map((e) => {
                        let o = (0, J.getBrowserEmoji)(e)
                        return {
                          kind: "emoji",
                          value: e,
                          metadata: { label: i?.(e) ?? o?.name ?? e, categoryId: o?.category },
                        }
                      }),
                renderChoice: null == l ? void 0 : (e) => l(e.value),
              },
              ...ee.map((e) => ({
                id: e.id,
                heading: a.formatMessage(e.heading),
                choices:
                  null == i
                    ? e.choices
                    : e.choices.map((e) => ({ ...e, metadata: { ...e.metadata, label: i(e.value) } })),
              })),
            ]
          })({ capability: f.emoji, query: x, recentEmojis: j, intl: k })
        else if ("teamIcon" === b) {
          let e
          ;(m[12] !== f.teamIcons?.choices
            ? ((e = f.teamIcons?.choices ?? []), (m[12] = f.teamIcons?.choices), (m[13] = e))
            : (e = m[13]),
            (t = (function ({ choices: e, query: o, intl: t }) {
              if (o.trim().length > 0) {
                let a = o
                  .trim()
                  .toLocaleLowerCase(t.locale)
                  .split(/[\s_-]+/)
                return [
                  {
                    id: "results",
                    heading: t.formatMessage({
                      id: "symbolPicker.teamIcons.search.results",
                      defaultMessage: "Search results",
                    }),
                    choices: e.filter((e) => {
                      let o = [e.value, e.metadata.label, ...e.metadata.keywords]
                        .join(" ")
                        .toLocaleLowerCase(t.locale)
                        .replace(/[_-]/g, " ")
                      return a.every((e) => o.includes(e))
                    }),
                  },
                ]
              }
              return el.flatMap((o) => {
                let a = e.filter((e) => e.metadata.categoryId === o.id)
                return 0 === a.length ? [] : [{ id: o.id, heading: t.formatMessage(o.label), choices: a }]
              })
            })({ choices: e, query: x, intl: k })))
        } else {
          let e, o
          ;(m[14] !== f.icons
            ? ((e = (e) => f.icons?.allowedIcons == null || f.icons.allowedIcons.includes(e.id)),
              (m[14] = f.icons),
              (m[15] = e))
            : (e = m[15]),
            m[16] !== f.icons?.color || m[17] !== k
              ? ((o = (e) => ({
                  kind: "icon",
                  value: e.id,
                  metadata: {
                    label: k.formatMessage(e.label),
                    categoryId: e.categoryId,
                    keywords: e.keywords,
                    color: f.icons?.color,
                  },
                })),
                (m[16] = f.icons?.color),
                (m[17] = k),
                (m[18] = o))
              : (o = m[18]),
            (t = [
              {
                id: "icons",
                heading: k.formatMessage({ id: "symbolPicker.icons.heading", defaultMessage: "Icons" }),
                choices: (0, ei.t)(x, k).filter(e).map(o),
              },
            ]))
        }
        if (((o = t.flatMap(ec)), "emoji" === b)) c = f.emoji?.selectedEmojis
        else if ("teamIcon" === b) {
          let e,
            o = f.teamIcons?.selectedIcon
          ;(m[19] !== o ? ((e = null == o ? void 0 : [o]), (m[19] = o), (m[20] = e)) : (e = m[20]), (c = e))
        } else if (f.icons?.selectedIcon != null) {
          let e
          ;(m[21] !== f.icons.selectedIcon
            ? ((e = [f.icons.selectedIcon]), (m[21] = f.icons.selectedIcon), (m[22] = e))
            : (e = m[22]),
            (c = e))
        }
        ;((s = t.map(en)),
          (m[0] = f.emoji),
          (m[1] = f.icons),
          (m[2] = f.teamIcons?.choices),
          (m[3] = f.teamIcons?.selectedIcon),
          (m[4] = k),
          (m[5] = b),
          (m[6] = x),
          (m[7] = j),
          (m[8] = o),
          (m[9] = t),
          (m[10] = c),
          (m[11] = s))
      } else ((o = m[8]), (t = m[9]), (c = m[10]), (s = m[11]))
      let M = s
      m[23] !== w || m[24] !== v || m[25] !== h
        ? ((d = (e, o) => {
            w ||
              ("emoji" === e.kind && h.set(Q, (o) => [e.value, ...o.filter((o) => o !== e.value)].slice(0, 16)),
              v({ ...e, source: o }))
          }),
          (m[23] = w),
          (m[24] = v),
          (m[25] = h),
          (m[26] = d))
        : (d = m[26])
      let A = d,
        C = t,
        z = c
      return (
        m[27] !== f.emoji?.suggestedEmojis || m[28] !== j
          ? ((u = f.emoji?.suggestedEmojis == null ? j : []),
            (m[27] = f.emoji?.suggestedEmojis),
            (m[28] = j),
            (m[29] = u))
          : (u = m[29]),
        m[30] !== k || m[31] !== u ? ((g = et(u, k)), (m[30] = k), (m[31] = u), (m[32] = g)) : (g = m[32]),
        m[33] !== o || m[34] !== e || m[35] !== M || m[36] !== t || m[37] !== A || m[38] !== c || m[39] !== g
          ? ((p = (0, a.jsx)(q, {
              ...e,
              sections: C,
              choices: o,
              sectionIds: M,
              selectedValues: z,
              suggestedLabel: g,
              onSelectSymbol: A,
            })),
            (m[33] = o),
            (m[34] = e),
            (m[35] = M),
            (m[36] = t),
            (m[37] = A),
            (m[38] = c),
            (m[39] = g),
            (m[40] = p))
          : (p = m[40]),
        p
      )
    }
    function en(e) {
      return e.id
    }
    function ec(e) {
      return e.choices
    }
  },
  qlvd(e, o, t) {
    t.d(o, { t: () => c })
    var a = t("meUz"),
      i = t("H5Qk")
    let l = (0, i.YK)({
      "bar-chart": { id: "codex.projectAppearance.icon.option.bar_chart", defaultMessage: "Bar Chart" },
      book: { id: "codex.projectAppearance.icon.option.book", defaultMessage: "Book" },
      brain: { id: "codex.projectAppearance.icon.option.brain", defaultMessage: "Brain" },
      "currency-dollar": {
        id: "codex.projectAppearance.icon.option.currency_dollar",
        defaultMessage: "Currency Dollar",
      },
      customize: { id: "codex.projectAppearance.icon.option.customize", defaultMessage: "Customize" },
      "desk-globe": { id: "codex.projectAppearance.icon.option.desk_globe", defaultMessage: "Globe Spin" },
      dumbbell: { id: "codex.projectAppearance.icon.option.dumbbell", defaultMessage: "Dumbbell" },
      edit: { id: "codex.projectAppearance.icon.option.edit", defaultMessage: "Pencil" },
      flask: { id: "codex.projectAppearance.icon.option.flask", defaultMessage: "Flask" },
      folder: { id: "codex.projectAppearance.icon.option.folder", defaultMessage: "Folder" },
      function: { id: "codex.projectAppearance.icon.option.function", defaultMessage: "Code Brackets" },
      globe: { id: "codex.projectAppearance.icon.option.globe", defaultMessage: "Globe" },
      "graduation-cap": { id: "codex.projectAppearance.icon.option.graduation_cap", defaultMessage: "Graduation Cap" },
      health: { id: "codex.projectAppearance.icon.option.health", defaultMessage: "Health" },
      heart: { id: "codex.projectAppearance.icon.option.heart", defaultMessage: "Heart" },
      kettlebell: { id: "codex.projectAppearance.icon.option.kettlebell", defaultMessage: "Kettlebell" },
      logs: { id: "codex.projectAppearance.icon.option.logs", defaultMessage: "Logs" },
      lotus: { id: "codex.projectAppearance.icon.option.lotus", defaultMessage: "Lotus" },
      music: { id: "codex.projectAppearance.icon.option.music", defaultMessage: "Music" },
      palette: { id: "codex.projectAppearance.icon.option.palette", defaultMessage: "Palette" },
      paw: { id: "codex.projectAppearance.icon.option.paw", defaultMessage: "Paw" },
      plane: { id: "codex.projectAppearance.icon.option.plane", defaultMessage: "Plane" },
      plant: { id: "codex.projectAppearance.icon.option.plant", defaultMessage: "Plant" },
      popcorn: { id: "codex.projectAppearance.icon.option.popcorn", defaultMessage: "Popcorn" },
      scale: { id: "codex.projectAppearance.icon.option.scale", defaultMessage: "Balancing Scale" },
      stethoscope: { id: "codex.projectAppearance.icon.option.stethoscope", defaultMessage: "Stethoscope" },
      suitcase: { id: "codex.projectAppearance.icon.option.suitcase", defaultMessage: "Suitcase" },
      terminal: { id: "codex.projectAppearance.icon.option.terminal", defaultMessage: "Terminal" },
      wrench: { id: "codex.projectAppearance.icon.option.wrench", defaultMessage: "Wrench" },
      writing: { id: "codex.projectAppearance.icon.option.writing", defaultMessage: "Writing" },
    })
    ;((0, i.zR)({ id: "symbolPicker.icons.category.work", defaultMessage: "Work" }),
      (0, i.zR)({ id: "symbolPicker.icons.category.learning", defaultMessage: "Learning" }),
      (0, i.zR)({ id: "symbolPicker.icons.category.creative", defaultMessage: "Creative" }),
      (0, i.zR)({ id: "symbolPicker.icons.category.wellbeing", defaultMessage: "Health and wellbeing" }),
      (0, i.zR)({ id: "symbolPicker.icons.category.travel", defaultMessage: "Travel and places" }),
      (0, i.zR)({ id: "symbolPicker.icons.category.nature", defaultMessage: "Nature" }))
    let r = {
        folder: { categoryId: "work", keywords: ["files", "documents", "organize", "project", "workspace"] },
        "currency-dollar": {
          categoryId: "work",
          keywords: ["money", "finance", "budget", "bank", "payment", "business"],
        },
        book: { categoryId: "learning", keywords: ["reading", "study", "education", "library", "literature"] },
        "graduation-cap": {
          categoryId: "learning",
          keywords: ["school", "university", "college", "education", "degree", "study"],
        },
        edit: { categoryId: "creative", keywords: ["pencil", "writing", "drawing", "draft", "notes"] },
        writing: { categoryId: "creative", keywords: ["pen", "author", "journal", "essay", "story", "draft"] },
        function: { categoryId: "work", keywords: ["developer", "code", "programming", "software", "math", "formula"] },
        terminal: { categoryId: "work", keywords: ["developer", "code", "command", "console", "shell", "computer"] },
        music: { categoryId: "creative", keywords: ["audio", "sound", "song", "playlist", "instrument"] },
        popcorn: { categoryId: "creative", keywords: ["movie", "film", "cinema", "entertainment", "snack"] },
        customize: { categoryId: "creative", keywords: ["design", "drawing", "art", "tools", "pens", "personalize"] },
        palette: { categoryId: "creative", keywords: ["paint", "color", "art", "design", "drawing"] },
        stethoscope: {
          categoryId: "wellbeing",
          keywords: ["doctor", "medical", "medicine", "hospital", "care", "health"],
        },
        health: { categoryId: "wellbeing", keywords: ["medical", "medicine", "emergency", "ambulance", "care"] },
        lotus: {
          categoryId: "wellbeing",
          keywords: ["meditation", "mindfulness", "yoga", "calm", "relax", "wellness"],
        },
        suitcase: { categoryId: "travel", keywords: ["vacation", "trip", "luggage", "packing", "holiday", "business"] },
        "bar-chart": {
          categoryId: "work",
          keywords: ["analytics", "data", "statistics", "report", "growth", "business"],
        },
        kettlebell: {
          categoryId: "wellbeing",
          keywords: ["fitness", "exercise", "gym", "workout", "strength", "weight"],
        },
        dumbbell: {
          categoryId: "wellbeing",
          keywords: ["fitness", "exercise", "gym", "workout", "strength", "weight"],
        },
        logs: { categoryId: "work", keywords: ["notebook", "journal", "records", "notes", "list", "tracking"] },
        scale: { categoryId: "work", keywords: ["law", "legal", "justice", "balance", "decision", "weight"] },
        "desk-globe": {
          categoryId: "travel",
          keywords: ["world", "earth", "geography", "map", "countries", "explore"],
        },
        plane: { categoryId: "travel", keywords: ["vacation", "flight", "airport", "trip", "holiday", "airplane"] },
        globe: { categoryId: "travel", keywords: ["world", "earth", "internet", "website", "global", "language"] },
        wrench: {
          categoryId: "work",
          keywords: ["tools", "repair", "build", "maintenance", "settings", "engineering"],
        },
        paw: { categoryId: "nature", keywords: ["pet", "animal", "dog", "cat", "wildlife"] },
        flask: { categoryId: "learning", keywords: ["science", "chemistry", "experiment", "laboratory", "research"] },
        brain: {
          categoryId: "learning",
          keywords: ["thinking", "idea", "knowledge", "intelligence", "psychology", "mind"],
        },
        heart: { categoryId: "wellbeing", keywords: ["love", "care", "favorite", "relationship", "emotion"] },
        plant: { categoryId: "nature", keywords: ["garden", "growth", "leaves", "environment", "ecology", "green"] },
      },
      n = a.K4r.map(function (e) {
        return { id: e, label: l[e], ...r[e] }
      })
    function c(e, o) {
      let t = s(e, o.locale)
      if (0 === t.length) return n
      let a = t.split(" ")
      return n
        .flatMap((e) => {
          let i = s(o.formatMessage(e.label), o.locale),
            l = s(e.id, o.locale)
          return a.every((o) => i.includes(o) || l.includes(o) || e.keywords.some((e) => e.includes(o)))
            ? [{ icon: e, score: +(i !== t && l !== t) }]
            : []
        })
        .sort((e, o) => e.score - o.score)
        .map(({ icon: e }) => e)
    }
    function s(e, o) {
      return e
        .trim()
        .toLocaleLowerCase(o)
        .replace(/[\s_-]+/g, " ")
    }
  },
  punB(e, o, t) {
    var a = t("alUj"),
      i = t("niyd"),
      l = t("on57"),
      r = t("VsZQ"),
      n = t("ygO2"),
      c = t("SVco"),
      s = t("H2L8")
    t.d(
      o,
      {},
      {
        L: function (e) {
          let o,
            t,
            d,
            u = (0, i.c)(13),
            {
              color: g,
              defaultSwatchColor: p,
              defaultSwatchLabel: m,
              disabled: h,
              groupAriaLabel: f,
              onColorChange: y,
            } = e,
            b = void 0 !== h && h,
            v = (0, r.A)()
          return (
            u[0] !== f || u[1] !== v
              ? ((o = f ?? v.formatMessage({ id: "symbolPicker.icons.colors", defaultMessage: "Icon colors" })),
                (u[0] = f),
                (u[1] = v),
                (u[2] = o))
              : (o = u[2]),
            u[3] !== g || u[4] !== p || u[5] !== m || u[6] !== b || u[7] !== v || u[8] !== y
              ? ((t = c.K.map((e) =>
                  (0, a.jsx)(
                    n.$,
                    {
                      color: g === e ? "secondary" : "ghost",
                      size: "iconCircle",
                      radius: "full",
                      disabled: b,
                      "aria-label":
                        "black" === e && null != m
                          ? m
                          : v.formatMessage(
                              {
                                id: "codex.projectAppearance.color.option.aria_label",
                                defaultMessage: "Use {colorName}",
                              },
                              { colorName: (0, c.E)(v, e) },
                            ),
                      "aria-pressed": g === e,
                      onClick: () => y(e),
                      children: (0, a.jsx)("span", {
                        className: (0, l.A)(
                          "size-6 rounded-full",
                          "black" === e && null != p ? void 0 : s.Fi[e].swatchClassName,
                        ),
                        style: "black" === e && null != p ? { backgroundColor: p } : void 0,
                        "aria-hidden": !0,
                      }),
                    },
                    e,
                  ),
                )),
                (u[3] = g),
                (u[4] = p),
                (u[5] = m),
                (u[6] = b),
                (u[7] = v),
                (u[8] = y),
                (u[9] = t))
              : (t = u[9]),
            u[10] !== o || u[11] !== t
              ? ((d = (0, a.jsx)("div", {
                  className: "flex items-center justify-between gap-1 select-none",
                  role: "group",
                  "aria-label": o,
                  children: t,
                })),
                (u[10] = o),
                (u[11] = t),
                (u[12] = d))
              : (d = u[12]),
            d
          )
        },
      },
    )
  },
  W9jG(e, o, t) {
    let a = (0, t("xvF4").a)({
      name: "car-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 0.808105, y: 2.474609, width: 14.732422, height: 11.050781 },
        visualBounds: { x: 0.808105, y: 2.474609, width: 14.732422, height: 11.050781 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 0.808105, y: 2.474609, width: 14.732422, height: 11.050781 },
        center: { x: 8.174316, y: 8 },
        insets: { top: 2.474609, right: 0.459473, bottom: 2.47461, left: 0.808105 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8.174316, y: 8 }, foreground: { x: 8.174316, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M9.3375 2.475c0.3625 0 0.7125 0.05 1.025 0.2125 0.25 0.125 0.4375 0.2875 0.6125 0.5l0.15 0.225 0.0125 0.0125 0 0.0125 1.65 2.975c0.0125 0.025 0.025 0.0375 0.0375 0.0625h0.2125c0.8 0 1.5125 0.5125 1.7625 1.2625l0.6375 1.8875c0.075 0.1875 0.1 0.3875 0.1 0.6v0.1125c0 1.025-0.825 1.85-1.85 1.85-0.3375 0.7875-1.1125 1.3375-2.025 1.3375-0.9 0-1.675-0.55-2.0125-1.3375h-3.3c-0.3375 0.7875-1.1125 1.3375-2.0125 1.3375-0.925 0-1.7125-0.5625-2.0375-1.375-0.85-0.1625-1.4875-0.9125-1.4875-1.8125v-2c0-0.975 0.75-1.775 1.7-1.85l0.925-2.575c0.15-0.4 0.3875-0.7625 0.75-1.0375 0.3625-0.2625 0.8-0.4 1.3125-0.4h3.8375zM4.3375 10.1875c-0.6375 0-1.15 0.5125-1.15 1.15 0 0.625 0.5125 1.1375 1.15 1.1375 0.625 0 1.1375-0.5125 1.1375-1.1375 0-0.6375-0.5125-1.15-1.1375-1.15zM11.6625 10.1875c-0.625 0-1.1375 0.5125-1.1375 1.15 0 0.625 0.5125 1.1375 1.1375 1.1375 0.6375 0 1.15-0.5125 1.15-1.1375 0-0.6375-0.5125-1.15-1.15-1.15zM2.6625 7.525c-0.4375 0-0.8 0.3625-0.8 0.8125v2c0 0.25 0.125 0.4875 0.3125 0.6375 0.175-1.0375 1.075-1.8375 2.1625-1.8375 1.1375 0 2.0875 0.8875 2.175 2h2.975c0.1-1.1125 1.0375-2 2.175-2 1.15 0 2.075 0.875 2.1875 1.9875 0.3625-0.075 0.6375-0.4 0.6375-0.7875v-0.1125c0-0.0875-0.0125-0.1875-0.0375-0.2625l-0.6375-1.8875c-0.1125-0.325-0.425-0.55-0.775-0.55h-10.375zM5.5 3.525c-0.3125 0-0.5375 0.0875-0.6875 0.2-0.1625 0.1125-0.2875 0.3-0.3875 0.55l-0.8 2.2h2.5375c-0.0125-0.05-0.025-0.0875-0.025-0.1375v-2.675c0-0.05 0.0125-0.0875 0.025-0.1375h-0.6625zM7.175 3.525c0.0125 0.05 0.0125 0.0875 0.0125 0.1375v2.675c0 0.05 0 0.0875-0.0125 0.1375h4.45l-1.4-2.5125c-0.1125-0.1875-0.225-0.2875-0.325-0.3375-0.125-0.0625-0.2875-0.1-0.5625-0.1h-2.1625z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    t.d(o, {}, { S: a })
  },
  R3ks(e, o, t) {
    let a = (0, t("xvF4").a)({
      name: "emoji-face-smile-mouth-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.474609, y: 1.474609, width: 13.050781, height: 13.050781 },
        visualBounds: { x: 1.474609, y: 1.474609, width: 13.050781, height: 13.050781 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 1.474609, y: 1.474609, width: 13.050781, height: 13.050781 },
        center: { x: 8, y: 8 },
        insets: { top: 1.474609, right: 1.47461, bottom: 1.47461, left: 1.474609 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 8 }, foreground: { x: 8, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10.25 9.7375c0.1875-0.2125 0.525-0.25 0.75-0.0625 0.2125 0.1875 0.25 0.5125 0.0625 0.7375-0.725 0.875-1.825 1.4375-3.0625 1.4375-1.2375 0-2.3375-0.5625-3.0625-1.4375-0.1875-0.225-0.15-0.55 0.0625-0.7375 0.225-0.1875 0.5625-0.15 0.75 0.0625 0.5375 0.65 1.3375 1.0625 2.25 1.0625 0.9125 0 1.7125-0.4125 2.25-1.0625z" fill="currentColor"/> <path d="M8 1.475c3.6 0 6.525 2.925 6.525 6.525 0 3.6-2.925 6.525-6.525 6.525-3.6 0-6.525-2.925-6.525-6.525 0-3.6 2.925-6.525 6.525-6.525zM8 2.525c-3.025 0-5.475 2.45-5.475 5.475 0 3.025 2.45 5.475 5.475 5.475 3.025 0 5.475-2.45 5.475-5.475 0-3.025-2.45-5.475-5.475-5.475z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    t.d(o, {}, { U: a })
  },
  IoBG(e, o, t) {
    let a = (0, t("xvF4").a)({
      name: "lightbulb-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 3.14209, y: 1.308594, width: 9.716797, height: 13.382813 },
        visualBounds: { x: 3.14209, y: 1.308594, width: 9.716797, height: 13.382813 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 3.14209, y: 1.308594, width: 9.716797, height: 13.382813 },
        center: { x: 8.000488, y: 8.000001 },
        insets: { top: 1.308594, right: 3.141113, bottom: 1.308593, left: 3.14209 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8.000488, y: 8.000001 }, foreground: { x: 8.000488, y: 8.000001 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8 1.3125c1.275 0 2.4875 0.4125 3.3875 1.2125 0.9125 0.8125 1.475 2 1.475 3.475 0 1.4875-0.5625 2.5-1.0875 3.325-0.2625 0.4125-0.4875 0.75-0.6625 1.0875-0.1625 0.325-0.25 0.6125-0.25 0.925v0.6625c0 0.8125-0.3125 1.5-0.85 1.975-0.525 0.475-1.2375 0.7125-2.0125 0.7125-0.775 0-1.4875-0.2375-2.0125-0.7125-0.5375-0.475-0.85-1.1625-0.85-1.975v-0.6625c0-0.3125-0.0875-0.6-0.25-0.925-0.175-0.3375-0.4-0.675-0.6625-1.0875-0.525-0.825-1.0875-1.8375-1.0875-3.325 0-1.475 0.5625-2.6625 1.475-3.475 0.9-0.8 2.1125-1.2125 3.3875-1.2125zM6.1875 11.6875v0.3125c0 0.525 0.2 0.925 0.5 1.1875 0.3 0.275 0.75 0.45 1.3125 0.45 0.5625 0 1.0125-0.175 1.3125-0.45 0.3-0.2625 0.5-0.6625 0.5-1.1875v-0.3125h-3.625zM8 2.3625c-1.0625 0-2.0125 0.3375-2.6875 0.95-0.675 0.6-1.125 1.5-1.125 2.6875 0 1.1875 0.4375 2 0.925 2.7625 0.2375 0.375 0.5125 0.775 0.7125 1.175 0.1125 0.225 0.2125 0.45 0.275 0.7h3.8c0.075-0.25 0.1625-0.475 0.275-0.7 0.2-0.4 0.475-0.8 0.7125-1.175 0.4875-0.7625 0.925-1.575 0.925-2.7625 0-1.1875-0.45-2.0875-1.125-2.6875-0.675-0.6125-1.625-0.95-2.6875-0.95z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    t.d(o, {}, { F: a })
  },
  fqDt(e, o, t) {
    let a = (0, t("xvF4").a)({
      name: "soccerball-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.462158, y: 1.474609, width: 13.050781, height: 13.050781 },
        visualBounds: { x: 1.462158, y: 1.474609, width: 13.050781, height: 13.050781 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 1.462158, y: 1.474609, width: 13.050781, height: 13.050781 },
        center: { x: 7.987549, y: 8 },
        insets: { top: 1.474609, right: 1.487061, bottom: 1.47461, left: 1.462158 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.987549, y: 8 }, foreground: { x: 7.987549, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M7.9875 1.475c3.6 0 6.525 2.925 6.525 6.525 0 3.6-2.925 6.525-6.525 6.525-3.6 0-6.525-2.925-6.525-6.525 0-0.2 0.0125-0.4 0.025-0.6 0.0125-0.4 0.075-0.825 0.2375-1.325 0.0625-0.2 0.1375-0.375 0.225-0.55 0.825-2.025 2.6625-3.55 4.875-3.95 0.3-0.0625 0.6375-0.1 1.025-0.1 0.025 0 0.0375 0 0.05 0 0.0375 0 0.0625 0 0.0875 0zM6.375 11.3375l0.675 2.05c0.3 0.0625 0.6125 0.0875 0.9375 0.0875 0.3125 0 0.6125-0.025 0.9125-0.075l0.6625-2.0625-0.575-0.7875h-2.025l-0.5875 0.7875zM2.5625 8.7c0.0875 0.7125 0.3125 1.3875 0.65 1.9875l2.3125 0.0375 0.5875-0.8-0.7375-2.1125-1.1125-0.3625-1.7 1.25zM10.675 7.75l-0.75 2.3 0.4875 0.675 2.35-0.0375c0.325-0.5875 0.55-1.2375 0.65-1.925l-1.8125-1.3125-0.925 0.3zM5.6 3.0625c-0.625 0.3125-1.1875 0.7375-1.6625 1.25l0.6625 2.1375 1.1 0.3625 1.75-1.275v-1.125l-1.85-1.35zM8.5 4.2375v1.3l1.775 1.2375 1-0.325 0.675-2.2125c-0.475-0.5125-1.0625-0.9375-1.7125-1.225l-1.7375 1.225z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    t.d(o, {}, { y: a })
  },
  o7Wo(e, o, t) {
    let a = (0, t("xvF4").a)({
      name: "wine-and-cloche-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 0.361694, y: 1.662109, width: 15.276367, height: 13.15918 },
        visualBounds: { x: 0.361694, y: 1.662109, width: 15.276367, height: 13.15918 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 0.361694, y: 1.662109, width: 15.276367, height: 13.15918 },
        center: { x: 7.999878, y: 8.241699 },
        insets: { top: 1.662109, right: 0.361939, bottom: 1.178711, left: 0.361694 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.999878, y: 8.241699 }, foreground: { x: 7.999878, y: 8.241699 } },
      },
      capabilities: ["icon"],
      body: [
        '<path fill-rule="evenodd" clip-rule="evenodd" d="M7.725 1.6625c0.2875 0 0.525 0.2375 0.525 0.525v0.95c1.975 0.1625 3.6875 1.225 4.75 2.7625 0.0375 0.05 0.0625 0.1 0.075 0.15h0.6875c0.325 0 0.6375 0.15 0.8375 0.425 0.6375 0.925 1.0375 1.975 1.0375 3.025 0 0.7375-0.2375 1.4875-0.7625 2.0625-0.4125 0.475-1.0125 0.8125-1.75 0.925v1.2875h1.1875c0.2875 0 0.525 0.225 0.525 0.525 0 0.2875-0.2375 0.525-0.525 0.525h-3.175c-0.2875 0-0.525-0.2375-0.525-0.525 0-0.3 0.2375-0.525 0.525-0.525h0.9375v-0.5625h-9.8625c-1.025 0-1.85-0.825-1.85-1.85 0-0.7 0.3875-1.3125 0.9625-1.625-0.0125-0.05-0.025-0.1-0.025-0.15 0-3.3875 2.6-6.175 5.9-6.45v-0.95c0-0.2875 0.2375-0.525 0.525-0.525zM2.2125 10.55c-0.4375 0-0.8 0.3625-0.8 0.8125 0 0.4375 0.3625 0.8 0.8 0.8h8.8875c-0.3-0.15-0.55-0.3625-0.7625-0.6-0.275-0.3-0.4625-0.6375-0.5875-1.0125h-7.5375zM11.4625 7.1c-0.5375 0.7875-0.8375 1.625-0.8375 2.4 0 0.5125 0.175 1 0.4875 1.3625 0.3125 0.35 0.8 0.6125 1.5 0.6125 0.6875 0 1.175-0.2625 1.4875-0.6125 0.3125-0.3625 0.4875-0.85 0.4875-1.3625 0-0.775-0.3-1.6125-0.8375-2.4h-2.2875zM7.725 4.175c-2.9375 0-5.325 2.375-5.375 5.325h7.225v0c0-1.05 0.4-2.1 1.05-3.025l0.075-0.1c0.1875-0.2125 0.4625-0.325 0.75-0.325h0.35c-0.9875-1.15-2.45-1.875-4.075-1.875z" fill="currentColor"/>',
      ],
    })
    t.d(o, {}, { W: a })
  },
}
//# sourceMappingURL=653676.e5827471f0.js.map
