export const __rspack_esm_ids = [823004]
export const __webpack_modules__ = {
  b5zp(e, n, l) {
    var t = l("alUj")
    ;(l("AApV"),
      (n.A = (e) =>
        (0, t.jsxs)("svg", {
          width: 18,
          height: 18,
          viewBox: "0 0 18 18",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: [
            (0, t.jsx)("path", {
              fillRule: "evenodd",
              clipRule: "evenodd",
              d: "M12.6673 9.45374C13.7358 9.45407 14.5577 10.3579 14.5579 11.4156V11.8239C15.1086 11.929 15.5247 12.4134 15.5247 12.9948V15.0504C15.5245 15.7084 14.9913 16.2418 14.3333 16.2418H11.0003C10.3423 16.2418 9.8081 15.7084 9.80789 15.0504V12.9948C9.80789 12.4134 10.2248 11.9291 10.7757 11.8239V11.4156C10.7759 10.3577 11.5984 9.45374 12.6673 9.45374ZM11.0003 12.8531C10.9221 12.8532 10.8587 12.9165 10.8587 12.9948V15.0504C10.8589 15.1285 10.9222 15.192 11.0003 15.192H14.3333C14.4114 15.192 14.4747 15.1285 14.4749 15.0504V12.9948C14.4749 12.9165 14.4115 12.8531 14.3333 12.8531H11.0003ZM12.6673 10.5045C12.2277 10.5045 11.8267 10.887 11.8264 11.4156V11.8024H13.5081V11.4156C13.5079 10.8873 13.1066 10.5049 12.6673 10.5045Z",
              fill: "currentColor",
            }),
            (0, t.jsx)("path", {
              d: "M8.2659 9.84534C8.55342 9.80818 8.81657 10.011 8.85379 10.2985C8.89088 10.5859 8.68813 10.8491 8.40067 10.8864C6.26147 11.1628 4.57997 12.9025 4.39188 15.068C4.36673 15.3568 4.11136 15.5706 3.82254 15.5455C3.53398 15.5202 3.32001 15.2658 3.345 14.9772C3.57594 12.3179 5.63935 10.1848 8.2659 9.84534Z",
              fill: "currentColor",
            }),
            (0, t.jsx)("path", {
              fillRule: "evenodd",
              clipRule: "evenodd",
              d: "M9.00028 2.31116C10.757 2.3113 12.1809 3.73602 12.1809 5.4928C12.1809 7.2495 10.757 8.67332 9.00028 8.67346C7.24346 8.67346 5.81872 7.24959 5.81863 5.4928C5.81863 3.73593 7.24341 2.31116 9.00028 2.31116ZM9.00028 3.36194C7.82331 3.36194 6.86942 4.31583 6.86942 5.4928C6.8695 6.66969 7.82336 7.62366 9.00028 7.62366C10.1771 7.62351 11.131 6.6696 11.1311 5.4928C11.1311 4.31592 10.1771 3.36208 9.00028 3.36194Z",
              fill: "currentColor",
            }),
          ],
        })))
  },
  m17G(e, n, l) {
    var t = l("alUj"),
      i = l("niyd"),
      s = l("Uokk"),
      a = l("ygO2"),
      r = l("Ot7V")
    function o(e) {
      return (0, t.jsxs)(
        "p",
        { children: [e.title && (0, t.jsxs)("strong", { children: [e.title, " "] }), c(e.description, "consent")] },
        `${e.id}-${e.description}`,
      )
    }
    function d(e) {
      let n,
        l,
        s = (0, i.c)(8),
        { children: a, href: o, onActivate: d, variant: c } = e,
        u =
          "consent" === (void 0 === c ? "consent" : c)
            ? "cursor-interaction font-semibold text-inherit! no-underline hover:underline focus-visible:underline"
            : "underline underline-offset-2"
      return (
        s[0] !== o || s[1] !== d
          ? ((n = (e) => {
              ;((0, r.PQ)({ event: e, href: o, initiator: "open_in_browser_bridge", openTarget: "external-browser" }),
                d?.())
            }),
            (s[0] = o),
            (s[1] = d),
            (s[2] = n))
          : (n = s[2]),
        s[3] !== a || s[4] !== o || s[5] !== u || s[6] !== n
          ? ((l = (0, t.jsx)("a", {
              className: u,
              href: o,
              target: "_blank",
              rel: "noreferrer",
              onClick: n,
              children: a,
            })),
            (s[3] = a),
            (s[4] = o),
            (s[5] = u),
            (s[6] = n),
            (s[7] = l))
          : (l = s[7]),
        l
      )
    }
    function c(e, n) {
      let l = [],
        i = 0
      for (let s of e.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)) {
        let [a, r, o] = s,
          { index: c } = s,
          u = o.trim()
        ;(l.push(e.slice(i, c), u ? (0, t.jsx)(d, { href: u, variant: n, children: r }, c) : r), (i = c + a.length))
      }
      return [...l, e.slice(i)]
    }
    l.d(
      n,
      {},
      {
        RZ: function (e) {
          let n,
            l,
            s = (0, i.c)(12),
            { blurbs: a, variant: r } = e
          if ("consent" === r) {
            let e, n
            return (
              s[0] !== a ? ((e = a.map(o)), (s[0] = a), (s[1] = e)) : (e = s[1]),
              s[2] !== e
                ? ((n = (0, t.jsx)("div", {
                    className: "flex flex-col gap-4 text-start text-xs leading-4 text-tertiary select-text",
                    children: e,
                  })),
                  (s[2] = e),
                  (s[3] = n))
                : (n = s[3]),
              n
            )
          }
          let d = "settings" === r,
            u = d ? "rounded-2xl border border-default px-4 py-2" : "text-sm text-secondary"
          if (s[4] !== a || s[5] !== d) {
            let e
            ;(s[7] !== d
              ? ((e = (e, n) =>
                  (0, t.jsxs)(
                    "div",
                    {
                      className: d
                        ? "flex flex-col gap-1 border-b border-default py-2.5 last:border-none"
                        : "flex flex-col gap-1 border-t border-default py-2.5 first:border-none first:pt-0 last:pb-0",
                      children: [
                        (0, t.jsx)("div", { className: "text-sm font-medium text-default", children: e.title }),
                        (0, t.jsx)("div", {
                          className: d ? "text-xs text-secondary" : void 0,
                          children: c(e.description, "standard"),
                        }),
                      ],
                    },
                    e.id ?? n,
                  )),
                (s[7] = d),
                (s[8] = e))
              : (e = s[8]),
              (n = a.map(e)),
              (s[4] = a),
              (s[5] = d),
              (s[6] = n))
          } else n = s[6]
          return (
            s[9] !== u || s[10] !== n
              ? ((l = (0, t.jsx)("div", { className: u, children: n })), (s[9] = u), (s[10] = n), (s[11] = l))
              : (l = s[11]),
            l
          )
        },
        _S: function (e) {
          let n,
            l,
            r = (0, i.c)(5),
            { disabled: o, onClick: d, size: c } = e,
            u = void 0 === c ? "large" : c
          return (
            r[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((n = (0, t.jsx)(s.A, { id: "apps.connect.consent.cancel", defaultMessage: "Cancel" })), (r[0] = n))
              : (n = r[0]),
            r[1] !== o || r[2] !== d || r[3] !== u
              ? ((l = (0, t.jsx)(a.$, {
                  className: "w-full justify-center",
                  type: "button",
                  color: "primary",
                  size: u,
                  disabled: o,
                  onClick: d,
                  children: n,
                })),
                (r[1] = o),
                (r[2] = d),
                (r[3] = u),
                (r[4] = l))
              : (l = r[4]),
            l
          )
        },
        bS: d,
      },
    )
  },
  rAOw(e, n, l) {
    var t = l("alUj"),
      i = l("niyd")
    l.d(
      n,
      {},
      {
        a: function () {
          let e,
            n = (0, i.c)(2)
          return (
            n[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, t.jsxs)(t.Fragment, {
                  children: [
                    (0, t.jsxs)(t.Fragment, {
                      children: [
                        (0, t.jsx)("img", {
                          alt: "",
                          "aria-hidden": !0,
                          className: "pointer-events-none absolute inset-x-0 top-0 h-auto w-full dark:hidden",
                          src: "https://persistent.oaistatic.com/codex-app-prod/oauth-bundle-desktop-light.webp",
                        }),
                        (0, t.jsx)("img", {
                          alt: "",
                          "aria-hidden": !0,
                          className: "pointer-events-none absolute inset-x-0 top-0 hidden h-auto w-full dark:block",
                          src: "https://persistent.oaistatic.com/codex-app-prod/oauth-bundle-desktop-dark.webp",
                        }),
                      ],
                    }),
                    null,
                  ],
                })),
                (n[1] = e))
              : (e = n[1]),
            e
          )
        },
      },
    )
  },
  aEel(e, n, l) {
    var t = l("alUj"),
      i = l("niyd"),
      s = l("JyQW"),
      a = l("on57"),
      r = l("AApV"),
      o = l("To5n"),
      d = l("TjgH")
    let c = { outline: "border border-default bg-transparent", filled: "bg-surface-secondary", plain: "" },
      u = {
        stacked: { gap: "", content: "flex-col", heading: "", description: "" },
        inline: {
          gap: "gap-2",
          content: "items-center gap-3",
          heading: "w-28 shrink-0 sm:w-48",
          description: "min-w-0 flex-1 truncate text-start",
        },
      }
    function p(e) {
      let n,
        l,
        a,
        r,
        o,
        d,
        c,
        u,
        p = (0, i.c)(18)
      ;(p[0] !== e
        ? (({ disabled: n, onClick: l, onKeyDown: a, tooltip: o, ...r } = e),
          (p[0] = e),
          (p[1] = n),
          (p[2] = l),
          (p[3] = a),
          (p[4] = r),
          (p[5] = o))
        : ((n = p[1]), (l = p[2]), (a = p[3]), (r = p[4]), (o = p[5])),
        p[6] !== n || p[7] !== l || p[8] !== a
          ? ((d = n ? {} : { onClick: l, onKeyDown: a }), (p[6] = n), (p[7] = l), (p[8] = a), (p[9] = d))
          : (d = p[9]))
      let g = d
      p[10] !== n || p[11] !== g || p[12] !== l || p[13] !== r
        ? ((c =
            null != l || n
              ? (0, t.jsx)("div", {
                  ...r,
                  "aria-disabled": n || void 0,
                  role: "button",
                  tabIndex: 0,
                  onClick: g.onClick,
                  onKeyDown: g.onKeyDown,
                })
              : (0, t.jsx)("div", { ...r, tabIndex: -1 })),
          (p[10] = n),
          (p[11] = g),
          (p[12] = l),
          (p[13] = r),
          (p[14] = c))
        : (c = p[14])
      let m = c
      return (
        p[15] !== m || p[16] !== o
          ? ((u = null == o ? m : (0, t.jsx)(s.m, { content: o, children: m })), (p[15] = m), (p[16] = o), (p[17] = u))
          : (u = p[17]),
        u
      )
    }
    function g(e) {
      let n,
        l,
        s,
        d,
        g,
        f,
        h,
        x,
        b,
        y,
        v,
        j,
        k,
        w,
        A,
        C,
        N,
        I,
        _,
        M,
        S,
        P = (0, i.c)(101),
        {
          ref: D,
          icon: U,
          title: T,
          description: E,
          contentClassName: O,
          descriptionClassName: R,
          descriptionPlacement: L,
          badges: F,
          actions: z,
          actionsPlacement: B,
          trailing: G,
          disabled: q,
          onClick: W,
          tooltip: V,
          to: H,
          linkState: Q,
          iconContainer: Y,
          iconContainerVariant: Z,
          iconPlacement: K,
          isHighlighted: $,
          presentation: J,
          className: X,
        } = e,
        ee = void 0 !== q && q,
        en = void 0 === Y || Y,
        el = void 0 === Z ? "filled" : Z,
        et = void 0 === K ? "outside" : K,
        ei = void 0 !== $ && $,
        es = void 0 === J ? "card" : J,
        ea = (0, r.useId)()
      P[0] !== W
        ? ((n = (e) => {
            W &&
              e.target === e.currentTarget &&
              ("Enter" === e.key || " " === e.key) &&
              (e.preventDefault(), e.currentTarget.click())
          }),
          (P[0] = W),
          (P[1] = n))
        : (n = P[1])
      let er = n,
        eo = "row" === es || "directory-row" === es,
        ed = "compact-row" === es,
        ec = (ed || "center" === (void 0 === B ? "top" : B)) && !!z,
        eu = u[void 0 === L ? "stacked" : L]
      if (
        P[2] !== z ||
        P[3] !== F ||
        P[4] !== X ||
        P[5] !== O ||
        P[6] !== E ||
        P[7] !== R ||
        P[8] !== ee ||
        P[9] !== er ||
        P[10] !== ec ||
        P[11] !== U ||
        P[12] !== en ||
        P[13] !== el ||
        P[14] !== et ||
        P[15] !== ed ||
        P[16] !== ei ||
        P[17] !== eo ||
        P[18] !== eu.content ||
        P[19] !== eu.description ||
        P[20] !== eu.gap ||
        P[21] !== eu.heading ||
        P[22] !== Q ||
        P[23] !== W ||
        P[24] !== es ||
        P[25] !== D ||
        P[26] !== T ||
        P[27] !== ea ||
        P[28] !== H ||
        P[29] !== V
      ) {
        let e,
          n,
          i,
          r = ed
            ? {
                gap: "gap-4",
                icon: "size-13 rounded-2xl",
                actions: "max-w-1/2",
                title: "min-w-0 text-lg leading-6 wrap-break-word",
                description: "truncate text-suggestion-description",
                clamp: "",
              }
            : {
                gap: "gap-3",
                icon: eo ? "size-9 rounded-lg" : "size-10 rounded-lg",
                actions: "",
                title: "truncate",
                description: "text-sm leading-relaxed",
                clamp: "line-clamp-3",
              },
          u = null != H && "pointer-events-auto relative z-10"
        s = z
          ? (0, t.jsx)("div", { className: (0, a.A)("flex shrink-0 items-center", r.actions, u), children: z })
          : null
        let I = null
        ;(U &&
          (I = en
            ? (0, t.jsx)("span", {
                className: (0, a.A)("flex shrink-0 items-center justify-center", r.icon, c[el]),
                children: ed
                  ? (0, t.jsx)("span", { className: "flex size-8 items-center justify-center", children: U })
                  : U,
              })
            : (0, t.jsx)("span", { className: "shrink-0", children: U })),
          P[46] !== er || P[47] !== W || P[48] !== H
            ? ((e = null == H ? { onClick: W, onKeyDown: er } : {}),
              (P[46] = er),
              (P[47] = W),
              (P[48] = H),
              (P[49] = e))
            : (e = P[49]))
        let _ = e
        ;((l = p),
          (y = D),
          (v = null == H && ee),
          (j = V),
          P[50] !== X || P[51] !== ei || P[52] !== eo || P[53] !== W || P[54] !== es || P[55] !== H
            ? ((k = (0, a.A)(
                "flex flex-col gap-2.5",
                null != H && "relative",
                {
                  catalog: "h-full min-h-40 rounded-2xl border border-default p-5 hover:bg-secondary-ghost-hover",
                  featured: "h-full rounded-xl bg-surface-secondary px-7 py-8 hover:bg-secondary-ghost-hover",
                  ranked: "min-h-24 rounded-xl px-3 py-4 hover:bg-secondary-ghost-hover",
                  related: "min-h-24 rounded-xl bg-surface px-3 py-4 hover:bg-secondary-ghost-hover",
                  row: "rounded-[var(--radius-token-row)]",
                  "compact-row": "min-h-14 w-full min-w-0 justify-center",
                  "directory-row": "rounded-2xl",
                  card: "border-border/40 rounded-2xl border p-2 hover:bg-text/5",
                }[es],
                eo &&
                  "min-h-[var(--height-token-row)] w-full min-w-0 justify-center px-[var(--padding-row-x)] py-[var(--padding-row-y)]",
                { "hover:bg-secondary-ghost-hover": eo && W, "bg-text/5": ei },
                W &&
                  "cursor-interaction outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset focus-visible:ring-offset-0",
                X,
              )),
              (P[50] = X),
              (P[51] = ei),
              (P[52] = eo),
              (P[53] = W),
              (P[54] = es),
              (P[55] = H),
              (P[56] = k))
            : (k = P[56]),
          (w = ei ? "true" : void 0),
          (A = _.onClick),
          (C = _.onKeyDown),
          P[57] !== ee || P[58] !== Q || P[59] !== W || P[60] !== ea || P[61] !== H
            ? ((N =
                null == H || ee
                  ? null
                  : (0, t.jsx)(o.N_, {
                      className:
                        "absolute inset-0 cursor-interaction rounded-[inherit] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0 focus-visible:ring-inset",
                      "aria-labelledby": ea,
                      to: H,
                      state: Q,
                      onClick: W,
                      onAuxClick: (e) => {
                        1 === e.button && W?.(e)
                      },
                    })),
              (P[57] = ee),
              (P[58] = Q),
              (P[59] = W),
              (P[60] = ea),
              (P[61] = H),
              (P[62] = N))
            : (N = P[62]),
          (x = (0, a.A)(
            "flex",
            r.gap,
            null != H && "pointer-events-none",
            "catalog" === es ? "items-start" : "items-center",
            eu.gap,
          )),
          (b = "outside" === et ? I : null),
          (h = (0, a.A)("flex min-w-0 flex-1", ec && ["items-center", r.gap])),
          P[63] !== O || P[64] !== eu.content
            ? ((d = (0, a.A)("flex min-w-0 flex-1 justify-center gap-0.5", eu.content, O)),
              (P[63] = O),
              (P[64] = eu.content),
              (P[65] = d))
            : (d = P[65]))
        let M = ec || "inline" === et ? null : "justify-between"
        P[66] !== eu.heading || P[67] !== M
          ? ((n = (0, a.A)("flex min-w-0 items-center gap-2", eu.heading, M)),
            (P[66] = eu.heading),
            (P[67] = M),
            (P[68] = n))
          : (n = P[68])
        let S = "inline" === et ? I : null
        P[69] !== u || P[70] !== F
          ? ((i = F?.length
              ? (0, t.jsx)("div", { className: (0, a.A)("flex shrink-0 items-center gap-1", u), children: F.map(m) })
              : null),
            (P[69] = u),
            (P[70] = F),
            (P[71] = i))
          : (i = P[71])
        let L = (0, t.jsxs)("div", {
            className: "flex min-w-0 items-center gap-2",
            children: [
              (0, t.jsx)("div", {
                id: ea,
                className: (0, a.A)(
                  "text-default",
                  r.title,
                  eo ? "text-[length:var(--detail-row-font-size,var(--text-base))]" : "font-medium",
                  "catalog" === es && "text-base font-semibold",
                ),
                children: T,
              }),
              i,
            ],
          }),
          B = ec ? null : s
        ;(P[72] !== n || P[73] !== S || P[74] !== L || P[75] !== B
          ? ((g = (0, t.jsxs)("div", { className: n, children: [S, L, B] })),
            (P[72] = n),
            (P[73] = S),
            (P[74] = L),
            (P[75] = B),
            (P[76] = g))
          : (g = P[76]),
          (f = E
            ? (0, t.jsx)("div", {
                className: (0, a.A)("text-secondary", r.description, eu.description, R ?? r.clamp),
                children: E,
              })
            : null),
          (P[2] = z),
          (P[3] = F),
          (P[4] = X),
          (P[5] = O),
          (P[6] = E),
          (P[7] = R),
          (P[8] = ee),
          (P[9] = er),
          (P[10] = ec),
          (P[11] = U),
          (P[12] = en),
          (P[13] = el),
          (P[14] = et),
          (P[15] = ed),
          (P[16] = ei),
          (P[17] = eo),
          (P[18] = eu.content),
          (P[19] = eu.description),
          (P[20] = eu.gap),
          (P[21] = eu.heading),
          (P[22] = Q),
          (P[23] = W),
          (P[24] = es),
          (P[25] = D),
          (P[26] = T),
          (P[27] = ea),
          (P[28] = H),
          (P[29] = V),
          (P[30] = l),
          (P[31] = s),
          (P[32] = d),
          (P[33] = g),
          (P[34] = f),
          (P[35] = h),
          (P[36] = x),
          (P[37] = b),
          (P[38] = y),
          (P[39] = v),
          (P[40] = j),
          (P[41] = k),
          (P[42] = w),
          (P[43] = A),
          (P[44] = C),
          (P[45] = N))
      } else
        ((l = P[30]),
          (s = P[31]),
          (d = P[32]),
          (g = P[33]),
          (f = P[34]),
          (h = P[35]),
          (x = P[36]),
          (b = P[37]),
          (y = P[38]),
          (v = P[39]),
          (j = P[40]),
          (k = P[41]),
          (w = P[42]),
          (A = P[43]),
          (C = P[44]),
          (N = P[45]))
      P[77] !== d || P[78] !== g || P[79] !== f
        ? ((I = (0, t.jsxs)("div", { className: d, children: [g, f] })),
          (P[77] = d),
          (P[78] = g),
          (P[79] = f),
          (P[80] = I))
        : (I = P[80])
      let ep = ec ? s : null
      return (
        P[81] !== h || P[82] !== I || P[83] !== ep
          ? ((_ = (0, t.jsxs)("div", { className: h, children: [I, ep] })),
            (P[81] = h),
            (P[82] = I),
            (P[83] = ep),
            (P[84] = _))
          : (_ = P[84]),
        P[85] !== x || P[86] !== b || P[87] !== _ || P[88] !== G
          ? ((M = (0, t.jsxs)("div", { className: x, children: [b, _, G] })),
            (P[85] = x),
            (P[86] = b),
            (P[87] = _),
            (P[88] = G),
            (P[89] = M))
          : (M = P[89]),
        P[90] !== l ||
        P[91] !== y ||
        P[92] !== v ||
        P[93] !== j ||
        P[94] !== k ||
        P[95] !== w ||
        P[96] !== A ||
        P[97] !== C ||
        P[98] !== N ||
        P[99] !== M
          ? ((S = (0, t.jsxs)(l, {
              ref: y,
              disabled: v,
              tooltip: j,
              className: k,
              "data-search-result-active": w,
              onClick: A,
              onKeyDown: C,
              children: [N, M],
            })),
            (P[90] = l),
            (P[91] = y),
            (P[92] = v),
            (P[93] = j),
            (P[94] = k),
            (P[95] = w),
            (P[96] = A),
            (P[97] = C),
            (P[98] = N),
            (P[99] = M),
            (P[100] = S))
          : (S = P[100]),
        S
      )
    }
    function m(e, n) {
      return "string" == typeof e
        ? (0, t.jsx)(d.E, { variant: "outline", children: e }, e)
        : (0, t.jsx)("span", { className: "flex items-center", children: e }, n)
    }
    l.d(
      n,
      {},
      {
        D: g,
        i: function (e) {
          let n,
            l,
            s,
            a,
            r,
            o,
            d = (0, i.c)(12)
          ;(d[0] !== e
            ? (({ icon: n, iconBadge: l, ...s } = e), (d[0] = e), (d[1] = n), (d[2] = l), (d[3] = s))
            : ((n = d[1]), (l = d[2]), (s = d[3])),
            d[4] !== n
              ? ((a = (0, t.jsx)("span", {
                  className:
                    "flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-default bg-surface",
                  children: n,
                })),
                (d[4] = n),
                (d[5] = a))
              : (a = d[5]))
          let c = a
          return (
            d[6] !== c || d[7] !== l
              ? ((r = l
                  ? (0, t.jsxs)("span", {
                      className: "relative flex",
                      children: [
                        c,
                        (0, t.jsx)("span", {
                          className: "absolute -right-1.5 -bottom-1.5 rounded-full bg-surface ring-1 ring-surface",
                          children: l,
                        }),
                      ],
                    })
                  : c),
                (d[6] = c),
                (d[7] = l),
                (d[8] = r))
              : (r = d[8]),
            d[9] !== s || d[10] !== r
              ? ((o = (0, t.jsx)(g, {
                  descriptionClassName: "line-clamp-1 text-codex-description",
                  ...s,
                  className: "group justify-center border-none text-base select-none",
                  actionsPlacement: "center",
                  iconContainer: !1,
                  icon: r,
                })),
                (d[9] = s),
                (d[10] = r),
                (d[11] = o))
              : (o = d[11]),
            o
          )
        },
      },
    )
  },
  NYUO(e, n, l) {
    var t = l("fo2r"),
      i = l("B81s"),
      s = l("xS4d"),
      a = l("uodG"),
      r = l("OWtl"),
      o = l("OMIV"),
      d = l("jBHQ")
    let c = (0, t.i1)(r.u, ({ hostId: e, consumer: n }, { get: l }) => {
        let t = "panel" === n ? o.JW : d.P
        if (
          !l(t, "2296472986") ||
          !(0, a.Z)({ remoteControlConnectionsState: l(s.h9), slingshotEnabled: l(t, "1042620455") })
        )
          return !1
        let r = "search" === n ? l(i.b9, { hostId: e }, { enabled: !1 }) : l(i.b9, { hostId: e })
        return ("panel" === n || r.isSuccess) && r.data?.requirements?.computerUse?.allowLockedComputerUse !== !1
      }),
      u = (0, t.i1)(r.u, (e, { get: n }) => n(c, { hostId: e, consumer: "panel" })),
      p = (0, t.i1)(r.u, (e, { get: n }) => n(c, { hostId: e, consumer: "search" }))
    l.d(n, {}, { I: u, i: p })
  },
  mwiM(e, n, l) {
    var t = l("alUj"),
      i = l("niyd"),
      s = l("on57"),
      a = l("H5Qk"),
      r = l("Uokk")
    let o = (0, a.YK)({
      installed: { id: "plugins.browserExtension.installed", defaultMessage: "Browser extension installed" },
      notInstalled: { id: "plugins.browserExtension.notInstalled", defaultMessage: "Browser extension not installed" },
      loading: {
        id: "plugins.browserExtension.loading",
        defaultMessage: "Use the browser extension for additional control",
      },
    })
    l.d(
      n,
      {},
      {
        y: function (e) {
          let n,
            l,
            a,
            d,
            c = (0, i.c)(11),
            { status: u } = e
          if (u.isLoading) {
            let e
            return (
              c[0] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, t.jsx)(r.A, { ...o.loading })), (c[0] = e))
                : (e = c[0]),
              e
            )
          }
          if (null != u.detectionError) {
            let e
            return (
              c[1] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, t.jsx)(r.A, {
                    id: "plugins.browserExtension.detectionError",
                    defaultMessage: "Unable to check browser extension",
                  })),
                  (c[1] = e))
                : (e = c[1]),
              e
            )
          }
          let p = u.isInstalled ? "bg-[var(--app-color-icon-success)]" : "bg-[var(--app-color-icon-error)]"
          return (
            c[2] !== p ? ((n = (0, s.A)("h-2 w-2 shrink-0 rounded-full", p)), (c[2] = p), (c[3] = n)) : (n = c[3]),
            c[4] !== n ? ((l = (0, t.jsx)("span", { className: n })), (c[4] = n), (c[5] = l)) : (l = c[5]),
            c[6] !== u.isInstalled
              ? ((a = (0, t.jsx)("span", {
                  className: "min-w-0 truncate",
                  children: u.isInstalled
                    ? (0, t.jsx)(r.A, { ...o.installed })
                    : (0, t.jsx)(r.A, { ...o.notInstalled }),
                })),
                (c[6] = u.isInstalled),
                (c[7] = a))
              : (a = c[7]),
            c[8] !== l || c[9] !== a
              ? ((d = (0, t.jsxs)("span", {
                  className: "inline-flex max-w-full items-center gap-2",
                  children: [l, a],
                })),
                (c[8] = l),
                (c[9] = a),
                (c[10] = d))
              : (d = c[10]),
            d
          )
        },
      },
    )
  },
  SJFU(e, n, l) {
    let t = (0, l("H5Qk").YK)({
        browserExtensionDescription: {
          id: "plugins.installModal.browserExtension.description",
          defaultMessage: "Install this extension to connect ChatGPT to your browser",
        },
        browserExtensionName: { id: "plugins.browserExtension.name", defaultMessage: "ChatGPT browser extension" },
        chromeBrowserExtensionDescription: {
          id: "plugins.installModal.codexChrome.description",
          defaultMessage: "Install this extension in Chrome to connect ChatGPT to your browser",
        },
        chromeBrowserExtensionName: {
          id: "plugins.browserExtension.chrome.name",
          defaultMessage: "ChatGPT for Chrome",
        },
        edgeBrowserExtensionName: { id: "plugins.browserExtension.edge.name", defaultMessage: "ChatGPT for Edge" },
        edgeBrowserExtensionDescription: {
          id: "plugins.installModal.edgeBrowserExtension.description",
          defaultMessage: "Install this extension in Edge to connect ChatGPT to your browser",
        },
      }),
      i = {
        chrome: { description: t.chromeBrowserExtensionDescription, name: t.chromeBrowserExtensionName },
        edge: { description: t.edgeBrowserExtensionDescription, name: t.edgeBrowserExtensionName },
      }
    l.d(
      n,
      {},
      {
        b: function (e) {
          return i[e]?.name ?? t.browserExtensionName
        },
        i: function (e) {
          return i[e]?.description ?? t.browserExtensionDescription
        },
      },
    )
  },
  Agyw(e, n, l) {
    var t = l("alUj"),
      i = l("niyd"),
      s = l("Uokk"),
      a = l("TjgH"),
      r = l("bVeK")
    l.d(
      n,
      {},
      {
        M: function (e) {
          let n,
            l,
            o,
            d = (0, i.c)(7),
            { ref: c, credits: u, showRequirements: p } = e,
            g = void 0 !== p && p
          return (
            d[0] === Symbol.for("react.memo_cache_sentinel") ? ((n = (0, t.jsx)(r.AgK, {})), (d[0] = n)) : (n = d[0]),
            d[1] !== u || d[2] !== g
              ? ((l = (0, t.jsxs)("span", {
                  className: "inline-flex items-center gap-2 whitespace-normal",
                  children: [
                    n,
                    g
                      ? (0, t.jsx)(s.A, {
                          id: "plugins.incentive.installAndUseRewardBadge",
                          defaultMessage:
                            "Get {credits, plural, one {# credit} other {# credits}} for installing and using",
                          values: { credits: u },
                        })
                      : (0, t.jsx)(s.A, {
                          id: "plugins.incentive.rewardBadge",
                          defaultMessage: "{credits, plural, one {# credit} other {# credits}}",
                          values: { credits: u },
                        }),
                  ],
                })),
                (d[1] = u),
                (d[2] = g),
                (d[3] = l))
              : (l = d[3]),
            d[4] !== c || d[5] !== l
              ? ((o = (0, t.jsx)(a.E, { ref: c, variant: "tip", children: l })), (d[4] = c), (d[5] = l), (d[6] = o))
              : (o = d[6]),
            o
          )
        },
      },
    )
  },
  MZlW(e, n, l) {
    let t = (0, l("H5Qk").YK)({
      changed: {
        id: "plugins.incentive.accountChanged",
        defaultMessage: "The account or workspace changed. Close this dialog and try again.",
      },
      unavailable: {
        id: "plugins.incentive.unavailable",
        defaultMessage: "This offer is not available. You can still install the plugin without a reward.",
      },
      retry: { id: "plugins.incentive.retry", defaultMessage: "Try again" },
      failed: {
        id: "plugins.incentive.enrollmentConfirmationUnavailable",
        defaultMessage:
          "We couldn\u2019t confirm the offer. Any accepted offer is still saved. Try again before continuing installation",
      },
      loading: { id: "plugins.incentive.loading", defaultMessage: "Checking offer\u2026" },
    })
    l.d(n, {}, { m: t })
  },
  a0a5(e, n, l) {
    var t = l("alUj"),
      i = l("niyd"),
      s = l("fo2r"),
      a = l("EAlS"),
      r = l("Uokk"),
      o = l("H5Qk"),
      d = l("Y2Gi"),
      c = l("IkoU")
    l.d(
      n,
      {},
      {
        k: function (e) {
          let n,
            l,
            u,
            p,
            g,
            m,
            f,
            h,
            x,
            b = (0, i.c)(31),
            { offer: y, pluginName: v, firstStep: j } = e,
            k = (0, s.Ul)(c.$g),
            w = y.campaign_id,
            A = y.claim_window_seconds
          b[0] !== A ? ((n = null == A ? null : { value: A, unit: "second" }), (b[0] = A), (b[1] = n)) : (n = b[1])
          let C = n
          if (null != C) {
            if (C.value >= 86400) {
              let e,
                n = C.value / 86400
              ;(b[2] !== n ? ((e = { value: n, unit: "day" }), (b[2] = n), (b[3] = e)) : (e = b[3]), (C = e))
            } else if (C.value >= 3600) {
              let e,
                n = C.value / 3600
              ;(b[4] !== n ? ((e = { value: n, unit: "hour" }), (b[4] = n), (b[5] = e)) : (e = b[5]), (C = e))
            } else if (C.value >= 60) {
              let e,
                n = C.value / 60
              ;(b[6] !== n ? ((e = { value: n, unit: "minute" }), (b[6] = n), (b[7] = e)) : (e = b[7]), (C = e))
            }
          }
          b[8] !== v
            ? ((l = (0, t.jsx)(r.A, {
                id: "plugins.incentive.chatGptOrCodex.consentStep",
                defaultMessage: "Use the {pluginName} plugin successfully in ChatGPT or Codex",
                values: { pluginName: v },
              })),
              (b[8] = v),
              (b[9] = l))
            : (l = b[9])
          let N = l
          if (w === a.Z8) {
            let e
            ;(b[10] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, t.jsx)(r.A, {
                  id: "plugins.incentive.realEstate.consent.firstUse",
                  defaultMessage:
                    "In Codex or ChatGPT Work, select an eligible Real Estate skill and send a prompt that uses it",
                })),
                (b[10] = e))
              : (e = b[10]),
              (N = e))
          }
          if (k) {
            let e
            ;(b[11] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, t.jsx)(r.A, {
                  id: "plugins.incentive.capcut.consent.limitsDisclosure",
                  defaultMessage:
                    "Credits go to your personal account. Limit one reward per person. Rewards are subject to availability, and accepting the offer does not reserve credits.",
                })),
                (b[11] = e))
              : (e = b[11]),
              (u = e))
          } else if (w === c.ZP) {
            let e
            ;(b[12] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, t.jsx)(r.A, {
                  id: "plugins.incentive.hubspot.consent.limitsDisclosure",
                  defaultMessage:
                    "Credits go to your workspace. Limit one reward per person across workspaces for this HubSpot promotion. Workspace limits and availability apply. Accepting an offer does not reserve credits.",
                })),
                (b[12] = e))
              : (e = b[12]),
              (u = e))
          } else if (null != (0, a.bO)(w)) {
            let e
            ;(b[13] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, t.jsx)(r.A, {
                  id: "plugins.incentive.paypal.consent.limitsDisclosure",
                  defaultMessage:
                    "Credits go to your workspace. Limit one reward per person across workspaces for this PayPal promotion. Workspace limits and availability apply. Accepting an offer does not reserve credits.",
                })),
                (b[13] = e))
              : (e = b[13]),
              (u = e))
          } else if (null != (0, a.qG)(w) || (0, d.rz)(w) || "campaign" === y.redemption_scope) {
            let e
            ;(b[14] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, t.jsx)(r.A, {
                  id: "plugins.incentive.oracle.consent.limitsDisclosure",
                  defaultMessage:
                    "Credits go to your workspace. Limit one reward per person across workspaces for this promotion. Workspace limits and availability apply. Accepting an offer does not reserve credits.",
                })),
                (b[14] = e))
              : (e = b[14]),
              (u = e))
          } else {
            let e
            ;(b[15] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, t.jsx)(r.A, {
                  id: "plugins.incentive.consent.sharedLimitsDisclosure",
                  defaultMessage:
                    "Credits go to your workspace. Limit one reward per person across participating plugins and workspaces. Shared workspace limits and availability apply. Accepting an offer does not reserve credits.",
                })),
                (b[15] = e))
              : (e = b[15]),
              (u = e))
          }
          return (
            b[16] !== j ? ((p = (0, t.jsx)("li", { children: j })), (b[16] = j), (b[17] = p)) : (p = b[17]),
            b[18] !== N ? ((g = (0, t.jsx)("li", { children: N })), (b[18] = N), (b[19] = g)) : (g = b[19]),
            b[20] !== p || b[21] !== g
              ? ((m = (0, t.jsxs)("ol", {
                  className: "flex list-decimal flex-col gap-3 ps-5 text-default",
                  children: [p, g],
                })),
                (b[20] = p),
                (b[21] = g),
                (b[22] = m))
              : (m = b[22]),
            b[23] !== u ? ((f = (0, t.jsx)("p", { children: u })), (b[23] = u), (b[24] = f)) : (f = b[24]),
            b[25] !== C
              ? ((h =
                  null != C
                    ? (0, t.jsx)("p", {
                        children: (0, t.jsx)(r.A, {
                          id: "plugins.incentive.consent.qualificationWindow",
                          defaultMessage:
                            "You\u2019ll have up to {duration} after accepting to meet the offer requirements",
                          values: { duration: (0, t.jsx)(o.Gr, { ...C, style: "unit", unitDisplay: "long" }) },
                        }),
                      })
                    : null),
                (b[25] = C),
                (b[26] = h))
              : (h = b[26]),
            b[27] !== m || b[28] !== f || b[29] !== h
              ? ((x = (0, t.jsxs)("div", {
                  id: "plugin-incentive-disclosure",
                  className: "flex flex-col gap-2 text-sm text-secondary",
                  children: [m, f, h],
                })),
                (b[27] = m),
                (b[28] = f),
                (b[29] = h),
                (b[30] = x))
              : (x = b[30]),
            x
          )
        },
      },
    )
  },
  oJQU(e, n, l) {
    var t = l("fo2r"),
      i = l("meUz")
    l("x1Sp")
    var s = l("CLax"),
      a = l("SPnB"),
      r = l("OFP1"),
      o = l("GaA7"),
      d = l("OWtl"),
      c = l("OMIV"),
      u = l("UR81"),
      p = l("IkoU"),
      g = l("q9zg")
    let m = (0, t.i1)(d.u, (e, { get: n }) => {
        if (o.appServices?.pluginIncentives == null) return { kind: "unavailable" }
        let l = n(a.PO)
        if (l.accountLoading || n(c.RS)) return { kind: "loading" }
        null != l.accountId && (0, u.Hw)(l.plan) && n(r.Jk, l.accountId)
        let t = n(p.n9)
        if ("retryable" === t.kind && t.needsAccountRefresh)
          return { kind: "retryable", refreshSettings: n(s.sE, t.identity.accountId, { enabled: !1 }).refetch }
        if ("eligible" !== t.kind) return t
        let i = t.campaigns.filter((n) => n.pluginId === e)
        return 0 === i.length && null != t.personalPreinstallWait ? t.personalPreinstallWait : { ...t, campaigns: i }
      }),
      f = (0, t.i1)(d.u, ({ pluginId: e, hostId: n }, { get: l }) => {
        let t = l(m, e)
        if ("eligible" !== t.kind) return t
        for (let e of t.campaigns) {
          let i = l(g.lR, { ...e, hostId: n })
          if (i.isPending || i.isFetching) return { kind: "loading" }
          if (i.isError) return { kind: "retryable", refreshSettings: i.refetch }
          if (i.data?.kind === "identity-changed") return { kind: "identity-changed" }
          if (i.data?.kind !== "offer") continue
          let { offer: s } = i.data
          if ("available" === (0, g.Es)(s) && s.remaining_redemptions > 0)
            return { kind: "offer", offer: s, identity: t.identity }
        }
        return t.personalPreinstallWait ?? { kind: "unavailable" }
      }),
      h = (0, t.bD)(d.u, (e) => ({ status: "idle" }), void 0, { autoDispose: !0 }),
      x = (0, t.i1)(
        d.u,
        ({ dialogId: e, pluginId: n, hostId: l, accountId: t }, { get: i }) => {
          let s = i(f, { pluginId: n, hostId: l }),
            { status: a, request: r } = i(h, e),
            o = "pending" === a
          if (
            "changed" === a ||
            "identity-changed" === s.kind ||
            ("offer" === s.kind && null != t && t !== s.identity.accountId) ||
            (null != r && !(0, p.KH)({ get: i }, r.identity))
          )
            return { isSubmitting: o, message: "changed" }
          if ("skipped" === a) return { isSubmitting: o }
          if ("retry" === a) return { isSubmitting: o, message: "failed", request: r }
          if ("unavailable" === a) return { isSubmitting: o, message: "unavailable", canSkip: !0 }
          if ("retryable" === s.kind)
            return o
              ? { isSubmitting: o, message: "loading" }
              : { isSubmitting: o, message: "failed", refresh: () => void s.refreshSettings?.(), canSkip: !0 }
          if ("loading" === s.kind) return { isSubmitting: o, message: "loading" }
          if ("offer" !== s.kind) return { isSubmitting: o }
          let { offer: d, identity: c } = s
          return { isSubmitting: o, offer: d, request: { campaignId: d.campaign_id, hostId: l, identity: c } }
        },
        { autoDispose: !0 },
      )
    l.d(
      n,
      {},
      {
        BJ: async function (e, n, l) {
          let { identity: t } = e.get(p.n9)
          if (null == t) return
          let s = (0, i.udX)(),
            a = setTimeout(() => s.resolve([]), 3e4),
            r = !1,
            o = e.watch((e) => {
              if (!(0, p.KH)(e, t)) return void s.resolve([])
              let l = e.get(m, n)
              "retryable" !== l.kind || r
                ? "loading" !== l.kind && "retryable" !== l.kind && s.resolve("eligible" === l.kind ? l.campaigns : [])
                : ((r = !0), l.refreshSettings?.())
            }),
            d = await s.promise
          if ((clearTimeout(a), o(), !(0, p.KH)(e, t))) return
          let c = e.get(p.n9)
          for (let t of ("eligible" === c.kind && c.receiptOnlyPluginIds?.includes(n) && e.get(g.rx).refetch(), d))
            e.get(g.yf)?.includes(t.campaignId) || (0, g.IL)(e, { ...t, hostId: l })
        },
        DK: x,
        XR: async function (e, n, l, t) {
          if (l.isSubmitting || e.get(x, n) !== l) return
          let { request: i } = l
          if (null == i) return void l.refresh?.()
          let { dialogId: s, pluginId: a } = n,
            r = "retry" === e.get(h, s).status
          e.set(h, s, { status: "pending", request: i })
          let d = await (async function (e, n, l, t) {
            let i = o.appServices.pluginIncentives,
              s = () => (0, p.KH)(e, l.identity)
            if (!i || !s()) return "changed"
            let a = t ? await i.read(l) : await (0, g.hx)(e, i, l)
            if (!s() || "identity-changed" === a.kind) return "changed"
            if ("retryable" === a.kind) return "retry"
            if ("offer" !== a.kind) return "unavailable"
            let { offer: r } = a
            if (r.campaign_id !== l.campaignId || r.plugin_id !== n) return "retry"
            let d = (0, g.EG)(r)
            if ("available" === d) {
              if (!t) return "retry"
              let { campaignId: i, hostId: s } = l
              return (
                e.query.setData(g.UB, { campaignId: i, hostId: s, pluginId: n }, a),
                r.remaining_redemptions > 0 ? "review" : "unavailable"
              )
            }
            return "expired" === d ? "unavailable" : (await (0, g.yL)(e, l.hostId, r, s)) ? "accepted" : "changed"
          })(e, a, i, r).catch(() => "retry")
          ;(e.set(h, s, { status: d, request: i }), "accepted" === d && (0, p.KH)(e, i.identity) && t())
        },
        ec: function (e, n) {
          e.get(x, n).canSkip && e.set(h, n.dialogId, { status: "skipped" })
        },
      },
    )
  },
  PWGb(e, n, l) {
    var t = l("alUj"),
      i = l("niyd"),
      s = l("FAPe"),
      a = l("Haiv"),
      r = l("FvYa"),
      o = l("HOLv"),
      d = l("IWSp")
    l.d(
      n,
      {},
      {
        S: function (e) {
          let n,
            l,
            c,
            u,
            p = (0, i.c)(7),
            { children: g, plugin: m } = e
          return (
            p[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((n = (0, t.jsx)("span", {
                  className:
                    "flex size-14 shrink-0 items-center justify-center rounded-xl bg-black text-white shadow-sm",
                  children: (0, t.jsx)(d.A, { className: "size-12" }),
                })),
                (p[0] = n))
              : (n = p[0]),
            p[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((l = (0, t.jsxs)("span", {
                  className: "flex items-center gap-1",
                  children: [
                    (0, t.jsx)("span", { className: "size-1.5 rounded-full bg-border" }),
                    (0, t.jsx)("span", { className: "size-1.5 rounded-full bg-border" }),
                    (0, t.jsx)("span", { className: "size-1.5 rounded-full bg-border" }),
                  ],
                })),
                (p[1] = l))
              : (l = p[1]),
            p[2] !== g || p[3] !== m
              ? ((c =
                  g ??
                  (0, t.jsx)(r.R, {
                    alt: (0, a.V)(m),
                    className: "size-full object-contain",
                    logoDarkUrl: m.logoDarkPath,
                    logoUrl: m.logoPath,
                    fallback: (0, t.jsx)(o.I, { className: "text-secondary", "aria-hidden": !1, asset: s.k }),
                  })),
                (p[2] = g),
                (p[3] = m),
                (p[4] = c))
              : (c = p[4]),
            p[5] !== c
              ? ((u = (0, t.jsxs)("div", {
                  className: "flex items-center gap-3",
                  children: [
                    n,
                    l,
                    (0, t.jsx)("span", {
                      className:
                        "flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-default shadow-sm",
                      children: c,
                    }),
                  ],
                })),
                (p[5] = c),
                (p[6] = u))
              : (u = p[6]),
            u
          )
        },
      },
    )
  },
  yHWn(e, n, l) {
    let t = (0, l("H5Qk").YK)({
      cardInstall: { id: "plugins.card.installAriaLabel", defaultMessage: "Install {pluginName}" },
      openPlugin: { id: "plugins.detail.openPlugin", defaultMessage: "Open plugin" },
      detailInstall: { id: "plugins.detail.install", defaultMessage: "Install plugin" },
      unavailable: { id: "plugins.install.unavailable", defaultMessage: "Unavailable" },
      unavailableExplanation: {
        id: "plugins.install.unavailableExplanation",
        defaultMessage: "This plugin isn't available to install for your account or device",
      },
    })
    l.d(n, {}, { H: t })
  },
  Ppul(e, n, l) {
    l.d(n, { _: () => eO })
    var t = l("alUj"),
      i = l("niyd"),
      s = l("JyQW")
    let a = (0, l("xvF4").a)({
      name: "web-browser-light-32",
      canvas: {
        width: 32,
        height: 32,
        viewBox: "0 0 32 32",
        frame: { x: 0, y: 0, width: 32, height: 32 },
        inkBounds: { x: 2.43335, y: 4.433594, width: 27.133789, height: 23.133789 },
        visualBounds: { x: 2.43335, y: 4.433594, width: 27.133789, height: 23.133789 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.43335, y: 4.433594, width: 27.133789, height: 23.133789 },
        center: { x: 16.000245, y: 16.000489 },
        insets: { top: 4.433594, right: 2.432861, bottom: 4.432617, left: 2.43335 },
        anchors: {
          frame: { x: 16, y: 16 },
          ink: { x: 16.000245, y: 16.000489 },
          foreground: { x: 16.000245, y: 16.000489 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M9.475 8.7c0.925 0 1.675 0.75 1.675 1.675 0 0.9-0.75 1.65-1.675 1.65-0.9 0-1.65-0.75-1.65-1.65 0-0.925 0.75-1.675 1.65-1.675z" fill="currentColor"/> <path d="M23.075 9.475c0.5 0 0.9 0.4 0.9 0.9 0 0.5-0.4 0.9-0.9 0.9h-9.325c-0.5 0-0.9-0.4-0.9-0.9 0-0.5 0.4-0.9 0.9-0.9h9.325z" fill="currentColor"/> <path d="M24.175 4.425c2.975 0 5.4 2.425 5.4 5.4v12.35c0 2.975-2.425 5.4-5.4 5.4h-16.35c-2.975 0-5.4-2.425-5.4-5.4v-12.35c0-2.975 2.425-5.4 5.4-5.4h16.35zM7.825 6.225c-1.975 0-3.6 1.625-3.6 3.6v12.35c0 1.975 1.625 3.6 3.6 3.6h16.35c1.975 0 3.6-1.625 3.6-3.6v-12.35c0-1.975-1.625-3.6-3.6-3.6h-16.35z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var r = l("Qj3r"),
      o = l("LZjH"),
      d = l("fo2r"),
      c = l("meUz"),
      u = l("HJEB"),
      p = l("D4ZO"),
      g = l("Haiv"),
      m = l("SqAt"),
      f = l("AApV"),
      h = l("VsZQ"),
      x = l("Uokk"),
      b = l("To5n"),
      y = l("oo2L"),
      v = l("m17G"),
      j = l("LQko"),
      k = l("hOO0"),
      w = l("oSZg"),
      A = l("FvYa"),
      C = l("aTcy"),
      N = l("TjgH"),
      I = l("ygO2"),
      _ = l("fUne"),
      M = l("mUDD"),
      S = l("Ot7V"),
      P = l("v0Gf"),
      D = l("SGsN"),
      U = l("F0xz"),
      T = l("NYUO"),
      E = l("wwME"),
      O = l("hrUf"),
      R = l("b5zp"),
      L = l("EEop"),
      F = l("GaA7"),
      z = l("OWtl"),
      B = l("ecE5"),
      G = l("bb3f"),
      q = l("hZax"),
      W = l("YCVA"),
      V = l("WXrt"),
      H = l("mwiM"),
      Q = l("joT6"),
      Y = l("SJFU"),
      Z = l("xWQV"),
      K = l("SaEY"),
      $ = l("ZtSy"),
      J = l("soaw"),
      X = l("Agyw"),
      ee = l("MZlW"),
      en = l("a0a5"),
      el = l("IkoU"),
      et = l("oJQU")
    function ei(e) {
      let n,
        l,
        s,
        a,
        r = (0, i.c)(51),
        { plugin: o, hostId: c, accountId: u, onInstall: m, children: h } = e,
        b = (0, d.gh)(z.u),
        y = (0, f.useId)()
      ;(r[0] !== o.plugin ? ((n = (0, p.hy)(o.plugin)), (r[0] = o.plugin), (r[1] = n)) : (n = r[1]),
        r[2] !== u || r[3] !== c || r[4] !== y || r[5] !== n
          ? ((l = { dialogId: y, pluginId: n, hostId: c, accountId: u }),
            (r[2] = u),
            (r[3] = c),
            (r[4] = y),
            (r[5] = n),
            (r[6] = l))
          : (l = r[6]))
      let v = l,
        j = (0, d._U)(et.DK, v),
        { isSubmitting: k, message: w, offer: A, canSkip: C } = j,
        N = (0, d.Ul)(el.$g),
        _ = (0, J.a)()
      r[7] !== j || r[8] !== v || r[9] !== _ || r[10] !== m || r[11] !== b
        ? ((s = function () {
            ;(0, et.XR)(b, v, j, () => {
              _() && m()
            })
          }),
          (r[7] = j),
          (r[8] = v),
          (r[9] = _),
          (r[10] = m),
          (r[11] = b),
          (r[12] = s))
        : (s = r[12])
      let M = s,
        S = null
      if (null != w) {
        let e,
          n,
          l,
          i,
          s,
          a = "loading" === w ? "status" : "alert",
          o = ee.m[w]
        ;(r[13] !== o ? ((e = (0, t.jsx)(x.A, { ...o })), (r[13] = o), (r[14] = e)) : (e = r[14]),
          r[15] !== a || r[16] !== e
            ? ((n = (0, t.jsx)("p", { role: a, children: e })), (r[15] = a), (r[16] = e), (r[17] = n))
            : (n = r[17]),
          r[18] !== w || r[19] !== M
            ? ((l =
                "failed" === w
                  ? (0, t.jsx)(I.$, {
                      type: "button",
                      color: "secondary",
                      onClick: M,
                      children: (0, t.jsx)(x.A, { ...ee.m.retry }),
                    })
                  : null),
              (r[18] = w),
              (r[19] = M),
              (r[20] = l))
            : (l = r[20]),
          r[21] !== C || r[22] !== v || r[23] !== b
            ? ((i = C
                ? (0, t.jsx)(I.$, {
                    type: "button",
                    color: "secondary",
                    onClick: () => (0, et.ec)(b, v),
                    children: (0, t.jsx)(x.A, {
                      id: "plugins.redirect.continueWithoutOffer",
                      defaultMessage: "Continue without offer",
                    }),
                  })
                : null),
              (r[21] = C),
              (r[22] = v),
              (r[23] = b),
              (r[24] = i))
            : (i = r[24]),
          r[25] !== i || r[26] !== n || r[27] !== l
            ? ((s = (0, t.jsxs)("div", { className: "flex flex-col gap-3 text-sm", children: [n, l, i] })),
              (r[25] = i),
              (r[26] = n),
              (r[27] = l),
              (r[28] = s))
            : (s = r[28]),
          (S = s))
      } else if (null != A) {
        let e, n, l, i, s, a
        r[29] !== o ? ((e = (0, g.V)(o)), (r[29] = o), (r[30] = e)) : (e = r[30])
        let d = e
        ;(r[31] !== A.reward_credits
          ? ((n = (0, t.jsx)("div", {
              className: "flex justify-center",
              children: (0, t.jsx)(X.M, { credits: A.reward_credits }),
            })),
            (r[31] = A.reward_credits),
            (r[32] = n))
          : (n = r[32]),
          r[33] !== d
            ? ((l = (0, t.jsx)(x.A, {
                id: "plugins.redirect.acceptByConnecting",
                defaultMessage: "By continuing, you accept this offer and install {pluginName}",
                values: { pluginName: d },
              })),
              (r[33] = d),
              (r[34] = l))
            : (l = r[34]),
          r[35] !== A || r[36] !== d || r[37] !== l
            ? ((i = (0, t.jsx)(en.k, { offer: A, pluginName: d, firstStep: l })),
              (r[35] = A),
              (r[36] = d),
              (r[37] = l),
              (r[38] = i))
            : (i = r[38]),
          r[39] !== N
            ? ((s = N
                ? null
                : (0, t.jsx)($.G, {
                    href: "https://help.openai.com/en/articles/20001514-chatgpt-business-plugin-credit-promotions",
                    initiator: "open_in_browser_bridge",
                    openTarget: "external-browser",
                    appearance: "secondary",
                    underline: "always",
                    children: (0, t.jsx)(x.A, {
                      id: "plugins.redirect.promotionTerms",
                      defaultMessage: "Promotion terms",
                    }),
                  })),
              (r[39] = N),
              (r[40] = s))
            : (s = r[40]),
          r[41] !== n || r[42] !== i || r[43] !== s
            ? ((a = (0, t.jsxs)("div", { className: "flex flex-col gap-3 text-sm", children: [n, i, s] })),
              (r[41] = n),
              (r[42] = i),
              (r[43] = s),
              (r[44] = a))
            : (a = r[44]),
          (S = a))
      }
      let P = null != w,
        D = A ? M : void 0
      return (
        r[45] !== h || r[46] !== S || r[47] !== k || r[48] !== P || r[49] !== D
          ? ((a = h({ content: S, blocked: P, isSubmitting: k, accept: D })),
            (r[45] = h),
            (r[46] = S),
            (r[47] = k),
            (r[48] = P),
            (r[49] = D),
            (r[50] = a))
          : (a = r[50]),
        a
      )
    }
    var es = l("bPLJ"),
      ea = l("jEyg"),
      er = l("UwQs"),
      eo = l("tlx5"),
      ed = l("v70x"),
      ec = l("H7Ld"),
      eu = l("ueue"),
      ep = l("sFqu"),
      eg = l("aVTW"),
      em = l("PWGb"),
      ef = l("yHWn"),
      eh = l("ASxG")
    let ex = eh.YjP().trim().min(1),
      eb = eh.OZ5().pipe(
        eh.YjP().refine((e) => {
          let n = new URL(e)
          return "https:" === n.protocol && !n.username && !n.password
        }),
      ),
      ey = eh
        .YOg(
          eh.KCZ([
            eh.YjP().min(1),
            eh.Ikc({ text: ex, url: eh.KCZ([eb, eh.k5n(["{termsOfServiceUrl}", "{privacyPolicyUrl}"])]) }),
          ]),
        )
        .min(1),
      ev = eh.Ikc({ icon: eh.k5n(["folder", "document"]).optional(), text: ex }),
      ej = eh.Ikc({ title: ex, description: eh.YOg(eh.KCZ([ey, ev])), connectLabel: ex, disclaimer: eh.YOg(ey).min(1) })
    var ek = l("mfKi"),
      ew = l("lmaZ"),
      eA = l("rAOw"),
      eC = l("OiCI"),
      eN = l("bVeK"),
      eI = l("IWSp"),
      e_ = l("a0aG")
    function eM(e) {
      let n,
        l,
        s,
        a,
        r,
        o,
        c,
        u,
        p = (0, i.c)(38),
        {
          content: m,
          promotion: h,
          installOptions: x,
          plugin: b,
          isInstalling: y,
          disabled: v,
          onInstall: j,
          onOpenChange: k,
        } = e,
        w = (0, d.gh)(z.u),
        C = v && !y
      p[0] !== x || p[1] !== b.plugin || p[2] !== w
        ? ((n = (e) => {
            ;(x?.hostedAccountId == null || x.hostedAccountId === w.get(eC.tT)) &&
              (0, ed.v6)(w, {
                ...e_.F.pluginRedirect,
                action: ek.CodexPluginActionType.CODEX_PLUGIN_ACTION_TYPE_INSTALL_CONSENT,
                result: e,
                plugin: b.plugin,
                installAttemptId: x?.installAttemptId,
              })
          }),
          (p[0] = x),
          (p[1] = b.plugin),
          (p[2] = w),
          (p[3] = n))
        : (n = p[3])
      let N = n
      p[4] !== v || p[5] !== y || p[6] !== N
        ? ((l = () => {
            v || y || N(ek.CodexPluginActionResult.CODEX_PLUGIN_ACTION_RESULT_INITIATED)
          }),
          (p[4] = v),
          (p[5] = y),
          (p[6] = N),
          (p[7] = l))
        : (l = p[7])
      let S = (0, f.useEffectEvent)(l)
      p[8] !== S
        ? ((s = () => {
            S()
          }),
          (p[8] = S),
          (p[9] = s))
        : (s = p[9])
      let P = x?.installAttemptId
      ;(p[10] !== v || p[11] !== y || p[12] !== b.plugin.id || p[13] !== P
        ? ((a = [v, y, P, b.plugin.id]), (p[10] = v), (p[11] = y), (p[12] = b.plugin.id), (p[13] = P), (p[14] = a))
        : (a = p[14]),
        (0, f.useEffect)(s, a),
        p[15] !== y || p[16] !== N || p[17] !== k
          ? ((r = (e) => {
              ;(e || y || N(ek.CodexPluginActionResult.CODEX_PLUGIN_ACTION_RESULT_CANCELLED), k(e))
            }),
            (p[15] = y),
            (p[16] = N),
            (p[17] = k),
            (p[18] = r))
          : (r = p[18]))
      let D = !y,
        U = h?.content ? "responsiveSheet" : "beacon"
      return (
        p[19] !== m || p[20] !== C
          ? ((o = C || 0 === m.description.length ? { "aria-describedby": void 0 } : void 0),
            (p[19] = m),
            (p[20] = C),
            (p[21] = o))
          : (o = p[21]),
        p[22] !== m ||
        p[23] !== v ||
        p[24] !== y ||
        p[25] !== C ||
        p[26] !== N ||
        p[27] !== j ||
        p[28] !== b ||
        p[29] !== h?.blocked ||
        p[30] !== h?.content
          ? ((c = C
              ? (0, t.jsx)(ew.$, {})
              : (0, t.jsxs)(M.R4, {
                  as: "form",
                  size: h?.content ? "viewport" : void 0,
                  variant: "chatgpt",
                  onSubmit: (e) => {
                    ;(e.preventDefault(),
                      h?.blocked || v || y || (N(ek.CodexPluginActionResult.CODEX_PLUGIN_ACTION_RESULT_SUCCESS), j()))
                  },
                  children: [
                    (0, t.jsx)(eA.a, {}),
                    (0, t.jsxs)("div", {
                      className: "relative flex flex-col gap-10 pt-16 pb-8",
                      children: [
                        (0, t.jsxs)("div", {
                          "aria-hidden": !0,
                          className: "flex items-center justify-center gap-3 select-none",
                          children: [
                            (0, t.jsx)("span", {
                              className:
                                "flex h-18 w-18 shrink-0 items-center justify-center rounded-2xl border border-default bg-surface text-default shadow-sm",
                              children: (0, t.jsx)(eI.A, { className: "h-12 w-12" }),
                            }),
                            (0, t.jsxs)("span", {
                              className: "flex gap-1",
                              children: [
                                (0, t.jsx)("span", { className: "size-1.5 rounded-full bg-text/30" }),
                                (0, t.jsx)("span", { className: "size-1.5 rounded-full bg-text/30" }),
                                (0, t.jsx)("span", { className: "size-1.5 rounded-full bg-text/30" }),
                              ],
                            }),
                            (0, t.jsx)("span", {
                              className:
                                "flex h-18 w-18 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-default bg-surface shadow-sm",
                              children: (0, t.jsx)(A.R, {
                                alt: (0, g.V)(b),
                                className: "size-full object-contain",
                                logoDarkUrl: b.logoDarkPath,
                                logoUrl: b.logoPath,
                                fallback: (0, t.jsx)(eN.wdY, { className: "text-secondary" }),
                              }),
                            }),
                          ],
                        }),
                        (0, t.jsxs)("div", {
                          className: "flex flex-col gap-6 px-8",
                          children: [
                            (0, t.jsxs)("div", {
                              className: "flex flex-col gap-2 text-center",
                              children: [
                                (0, t.jsx)(_.L3, {
                                  className: "heading-lg font-semibold select-none",
                                  children: m.title,
                                }),
                                m.description.length > 0
                                  ? (0, t.jsx)(_.rr, {
                                      asChild: !0,
                                      children: (0, t.jsx)("div", {
                                        className: "flex flex-col gap-2 text-lg leading-relaxed text-secondary",
                                        children: (0, t.jsx)(eP, { description: m.description }),
                                      }),
                                    })
                                  : null,
                              ],
                            }),
                            h?.content,
                            (0, t.jsx)(I.$, {
                              className: "w-full justify-center",
                              type: "submit",
                              color: "primary",
                              size: "beaconAction",
                              disabled: v || y || h?.blocked,
                              loading: y,
                              children: m.connectLabel,
                            }),
                            (0, t.jsx)("div", {
                              className: "text-center text-xs text-secondary",
                              children: m.disclaimer.map(eS),
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                })),
            (p[22] = m),
            (p[23] = v),
            (p[24] = y),
            (p[25] = C),
            (p[26] = N),
            (p[27] = j),
            (p[28] = b),
            (p[29] = h?.blocked),
            (p[30] = h?.content),
            (p[31] = c))
          : (c = p[31]),
        p[32] !== c || p[33] !== r || p[34] !== D || p[35] !== U || p[36] !== o
          ? ((u = (0, t.jsx)(_.lG, {
              autoFocusCloseButton: !0,
              open: !0,
              onOpenChange: r,
              shouldIgnoreClickOutside: !0,
              showDialogClose: D,
              variant: "beacon",
              size: U,
              dialogCloseClassName: "top-6 right-6",
              contentProps: o,
              children: c,
            })),
            (p[32] = c),
            (p[33] = r),
            (p[34] = D),
            (p[35] = U),
            (p[36] = o),
            (p[37] = u))
          : (u = p[37]),
        u
      )
    }
    function eS(e, n) {
      return (0, t.jsx)(eU, { paragraph: e }, n)
    }
    function eP(e) {
      let n,
        l,
        s = (0, i.c)(4),
        { description: a } = e
      return (
        s[0] !== a ? ((n = a.map(eD)), (s[0] = a), (s[1] = n)) : (n = s[1]),
        s[2] !== n ? ((l = (0, t.jsx)(t.Fragment, { children: n })), (s[2] = n), (s[3] = l)) : (l = s[3]),
        l
      )
    }
    function eD(e, n) {
      if (Array.isArray(e)) return (0, t.jsx)(eU, { paragraph: e }, n)
      let l = "folder" === e.icon ? eN.nex : eN.o_G
      return (0, t.jsxs)(
        "div",
        {
          className: "flex items-center gap-3 text-start",
          children: [null != e.icon ? (0, t.jsx)(l, {}) : null, (0, t.jsx)("span", { children: e.text })],
        },
        n,
      )
    }
    function eU(e) {
      let n,
        l,
        s = (0, i.c)(4),
        { paragraph: a } = e
      return (
        s[0] !== a ? ((n = a.map(eT)), (s[0] = a), (s[1] = n)) : (n = s[1]),
        s[2] !== n ? ((l = (0, t.jsx)("p", { children: n })), (s[2] = n), (s[3] = l)) : (l = s[3]),
        l
      )
    }
    function eT(e, n) {
      return "string" == typeof e
        ? e
        : (0, t.jsx)(
            $.G,
            {
              className: "font-semibold",
              appearance: "secondary",
              underline: "hover",
              href: e.url,
              initiator: "open_in_browser_bridge",
              openTarget: "external-browser",
              children: e.text,
            },
            n,
          )
    }
    let eE = "min(720px, calc(100vh - 2rem))"
    function eO(e) {
      let n,
        l = (0, i.c)(11),
        { session: s } = e
      if (e.isPluginRedirect && "details" === s.kind) {
        let n,
          i,
          a = e.installOptions?.installAttemptId ?? s.plugin.plugin.id,
          r = e.installOptions?.hostedAccountId
        return (
          l[0] !== e ? ((n = (n) => (0, t.jsx)(eR, { ...e, incentive: n })), (l[0] = e), (l[1] = n)) : (n = l[1]),
          l[2] !== e.hostId || l[3] !== e.onInstall || l[4] !== s.plugin || l[5] !== a || l[6] !== r || l[7] !== n
            ? ((i = (0, t.jsx)(
                ei,
                { plugin: s.plugin, hostId: e.hostId, accountId: r, onInstall: e.onInstall, children: n },
                a,
              )),
              (l[2] = e.hostId),
              (l[3] = e.onInstall),
              (l[4] = s.plugin),
              (l[5] = a),
              (l[6] = r),
              (l[7] = n),
              (l[8] = i))
            : (i = l[8]),
          i
        )
      }
      return (l[9] !== e ? ((n = (0, t.jsx)(eR, { ...e })), (l[9] = e), (l[10] = n)) : (n = l[10]), n)
    }
    function eR(e) {
      let n,
        l,
        a,
        o,
        c,
        u,
        w,
        A,
        C,
        N,
        S,
        D,
        U,
        O,
        F,
        G,
        W,
        V,
        H,
        Q,
        Y = (0, i.c)(194),
        {
          incentive: $,
          appConnectOptions: J,
          productContext: X,
          skipGoogleOAuthBundle: ee,
          hostId: en,
          beforeRequiredAppConnect: el,
          isInstalling: et,
          isPluginRedirect: ei,
          installOptions: es,
          onConnectRequiredApp: eo,
          onInstall: ec,
          onOpenChange: em,
          onRequiredAppConnectFailed: ex,
          onRequiredAppDismissed: ey,
          onOpenDirectory: ev,
          onRequiredAppConnected: ek,
          onRequiredAppConnectStarted: ew,
          onRequiredAppOAuthStarted: eA,
          onTryInChat: eC,
          onViewDetails: eN,
          session: eI,
        } = e,
        e_ = void 0 !== ei && ei,
        eS = (0, d.gh)(z.u),
        eP = (void 0 !== et && et) || $?.isSubmitting === !0,
        eD = $?.accept ?? ec,
        eU = (0, q.AS)(),
        eT = (0, h.A)(),
        [eO, eR] = (0, f.useState)(null),
        { platform: eq } = (0, E.V)(),
        eW = (0, b.zy)(),
        eH = (0, d._U)(T.I, en),
        eQ = "closed" === eI.kind ? null : eI.plugin
      Y[0] !== eI.kind || Y[1] !== eI.requiredApps
        ? ((n = "needsApps" === eI.kind ? eI.requiredApps.map(ez) : void 0),
          (Y[0] = eI.kind),
          (Y[1] = eI.requiredApps),
          (Y[2] = n))
        : (n = Y[2])
      let eY = n
      Y[3] !== J || Y[4] !== en || Y[5] !== X || Y[6] !== eY || Y[7] !== eI.kind || Y[8] !== eI.plugin
        ? ((l =
            "details" === eI.kind
              ? {
                  hostId: en,
                  ...(0, eu.R9)(eI.plugin),
                  productContext: X,
                  appConnectOptions: J,
                  pluginSummary: eI.plugin.plugin,
                }
              : { hostId: en, productContext: X, appConnectOptions: J, pluginApps: eY }),
          (Y[3] = J),
          (Y[4] = en),
          (Y[5] = X),
          (Y[6] = eY),
          (Y[7] = eI.kind),
          (Y[8] = eI.plugin),
          (Y[9] = l))
        : (l = Y[9])
      let {
          blockedReasonsByConnectorId: eZ,
          blockedReason: eK,
          hasConnectorAvailabilityError: e$,
          isConnectorAvailabilityLoading: eJ,
          isLoading: eX,
        } = (0, K.Ov)(l),
        e0 = null != eQ && (0, K.Ei)(eQ.plugin),
        e1 = "details" === eI.kind ? eK : null,
        e2 = "details" === eI.kind && eX,
        e5 = e0 ? "disabled-by-admin" : e1,
        e3 = null != e5,
        e7 = eQ?.marketplacePath ?? null
      Y[10] !== eQ ? ((a = null == eQ ? null : (0, m.JO)(eQ)), (Y[10] = eQ), (Y[11] = a)) : (a = Y[11])
      let e4 = eQ?.remoteMarketplaceName ?? null,
        e6 = null != eQ
      Y[12] !== en || Y[13] !== X || Y[14] !== e7 || Y[15] !== a || Y[16] !== e4 || Y[17] !== e6
        ? ((o = {
            hostId: en,
            productContext: X,
            marketplacePath: e7,
            pluginName: a,
            remoteMarketplaceName: e4,
            enabled: e6,
          }),
          (Y[12] = en),
          (Y[13] = X),
          (Y[14] = e7),
          (Y[15] = a),
          (Y[16] = e4),
          (Y[17] = e6),
          (Y[18] = o))
        : (o = Y[18])
      let { plugin: e8 } = (0, L.MI)(o),
        ne = e8?.apps
      if (
        Y[19] !== J ||
        Y[20] !== eZ ||
        Y[21] !== e$ ||
        Y[22] !== es?.requestedConnectorId ||
        Y[23] !== e8 ||
        Y[24] !== X ||
        Y[25] !== eI.kind ||
        Y[26] !== eI.plugin
      ) {
        let e = null == e8 ? null : (0, eg.WH)(e8, es?.requestedConnectorId, e$ ? null : eZ)
        ;((c =
          (w = "details" === eI.kind && "ON_INSTALL" === eI.plugin.plugin.authPolicy) &&
          e8?.summary.mustShowInstallationInterstitial !== !1 &&
          null != e &&
          "disabled-by-admin" !== eZ[e.id]),
          (u = (0, j.kp)(
            e?.id ?? "",
            (null == e ? void 0 : (0, ep.W)(e.id, { productContext: X, appConnectOptions: J }).productSku) ??
              (0, y.MR)(),
          )),
          (Y[19] = J),
          (Y[20] = eZ),
          (Y[21] = e$),
          (Y[22] = es?.requestedConnectorId),
          (Y[23] = e8),
          (Y[24] = X),
          (Y[25] = eI.kind),
          (Y[26] = eI.plugin),
          (Y[27] = c),
          (Y[28] = u),
          (Y[29] = w))
      } else ((c = Y[27]), (u = Y[28]), (w = Y[29]))
      let nn = u,
        nl = c && !eJ
      Y[30] !== nn || Y[31] !== nl
        ? ((A = { ...nn, staleTime: nn.staleTime, enabled: nl, select: eF }), (Y[30] = nn), (Y[31] = nl), (Y[32] = A))
        : (A = Y[32])
      let { data: nt, isLoading: ni } = (0, r.I)(A)
      Y[33] !== eP || Y[34] !== em
        ? ((C = (e) => {
            ;(e || !eP) && (e || eR(null), em(e))
          }),
          (Y[33] = eP),
          (Y[34] = em),
          (Y[35] = C))
        : (C = Y[35])
      let ns = C
      if ("closed" === eI.kind) return null
      if ("connectApp" === eI.kind) {
        let e,
          n,
          l,
          i,
          s,
          a,
          r,
          o,
          d,
          c,
          u,
          p,
          g = es?.postInstallPluginSuggestion?.kind !== "orbit"
        Y[36] !== en || Y[37] !== eI.app.appId || Y[38] !== eI.plugin
          ? ((e =
              null != eI.plugin.canonicalAppId && (0, k.$)(eI.plugin.canonicalAppId) === (0, k.$)(eI.app.appId)
                ? (0, ea.CL)(eI.plugin, { hostId: en })
                : void 0),
            (Y[36] = en),
            (Y[37] = eI.app.appId),
            (Y[38] = eI.plugin),
            (Y[39] = e))
          : (e = Y[39])
        let m = eI.oauthReferrer
        Y[40] !== J || Y[41] !== X || Y[42] !== eI.app.appId
          ? ((n = (0, ep.W)(eI.app.appId, { productContext: X, appConnectOptions: J })),
            (Y[40] = J),
            (Y[41] = X),
            (Y[42] = eI.app.appId),
            (Y[43] = n))
          : (n = Y[43])
        let f = es?.googleBundleDisclosureMarkdown
        Y[44] !== eI.app ? ((l = e9(eI.app)), (Y[44] = eI.app), (Y[45] = l)) : (l = Y[45])
        let h = eP || (!eI.closeOnOAuthStarted && "waitingForCallback" === eI.app.status)
        return (
          Y[46] !== ey || Y[47] !== eI.app.appId
            ? ((i = () => ey?.(eI.app.appId)), (Y[46] = ey), (Y[47] = eI.app.appId), (Y[48] = i))
            : (i = Y[48]),
          Y[49] !== es || Y[50] !== eS || Y[51] !== eI
            ? ((s = () => {
                ;(es?.onConnectionStage?.("consent_viewed"),
                  null != eI.chatgptAnalytics &&
                    null != eI.installAttemptId &&
                    (0, Z.R8)(eS, eI.chatgptAnalytics, {
                      connectorId: eI.app.appId,
                      installAttemptId: eI.installAttemptId,
                      suggestionId: eI.suggestionId,
                      pluginId:
                        "analyticsPluginId" in eI
                          ? eI.analyticsPluginId
                          : ((0, ed.pX)(eI.plugin.plugin) ?? eI.plugin.plugin.id),
                    }))
              }),
              (a = (e, n) => {
                "oauth" === e && es?.onConnectionStage?.("consent_accepted")
                let l = n ?? eI.installAttemptId
                null != eI.chatgptAnalytics &&
                  null != l &&
                  (0, Z.R8)(eS, eI.chatgptAnalytics, {
                    connectorId: eI.app.appId,
                    installAttemptId: l,
                    suggestionId: eI.suggestionId,
                    pluginId:
                      "analyticsPluginId" in eI
                        ? eI.analyticsPluginId
                        : ((0, ed.pX)(eI.plugin.plugin) ?? eI.plugin.plugin.id),
                    interstitialAction: e,
                  })
              }),
              (Y[49] = es),
              (Y[50] = eS),
              (Y[51] = eI),
              (Y[52] = s),
              (Y[53] = a))
            : ((s = Y[52]), (a = Y[53])),
          Y[54] !== ex || Y[55] !== eI.app.appId
            ? ((r = (e) => {
                ex?.(eI.app.appId, e)
              }),
              (Y[54] = ex),
              (Y[55] = eI.app.appId),
              (Y[56] = r))
            : (r = Y[56]),
          Y[57] !== ew || Y[58] !== eI.app.appId || Y[59] !== eI.chatgptAnalytics || Y[60] !== eI.closeOnOAuthStarted
            ? ((o = eI.closeOnOAuthStarted && null == eI.chatgptAnalytics ? void 0 : () => ew?.(eI.app.appId)),
              (Y[57] = ew),
              (Y[58] = eI.app.appId),
              (Y[59] = eI.chatgptAnalytics),
              (Y[60] = eI.closeOnOAuthStarted),
              (Y[61] = o))
            : (o = Y[61]),
          Y[62] !== ek || Y[63] !== eI.app.appId
            ? ((d = async (e) => {
                await ek(eI.app.appId, e)
              }),
              (Y[62] = ek),
              (Y[63] = eI.app.appId),
              (Y[64] = d))
            : (d = Y[64]),
          Y[65] !== es
            ? ((c = (e) =>
                es?.onConnectionStage?.("viewed" === e ? "permission_guide_viewed" : "permission_guide_accepted")),
              (Y[65] = es),
              (Y[66] = c))
            : (c = Y[66]),
          Y[67] !== es || Y[68] !== eA
            ? ((u = (e) => {
                ;(es?.onConnectionStage?.("oauth_started"), eA(e))
              }),
              (Y[67] = es),
              (Y[68] = eA),
              (Y[69] = u))
            : (u = Y[69]),
          Y[70] !== el ||
          Y[71] !== en ||
          Y[72] !== em ||
          Y[73] !== ev ||
          Y[74] !== eI.authTypeOverride ||
          Y[75] !== eI.closeOnOAuthStarted ||
          Y[76] !== eI.installAttemptId ||
          Y[77] !== eI.oauthReferrer ||
          Y[78] !== eI.postConnectSource ||
          Y[79] !== ee ||
          Y[80] !== g ||
          Y[81] !== e ||
          Y[82] !== n ||
          Y[83] !== f ||
          Y[84] !== l ||
          Y[85] !== h ||
          Y[86] !== i ||
          Y[87] !== s ||
          Y[88] !== a ||
          Y[89] !== r ||
          Y[90] !== o ||
          Y[91] !== d ||
          Y[92] !== c ||
          Y[93] !== u
            ? ((p = (0, t.jsx)(B.Z, {
                isAppInstall: g,
                appDetailsPath: e,
                oauthReferrer: m,
                appConnectOptions: n,
                skipGoogleOAuthBundle: ee,
                googleBundleDisclosureMarkdown: f,
                beforeConnect: el,
                app: l,
                authTypeOverride: eI.authTypeOverride,
                closeOnOAuthStarted: eI.closeOnOAuthStarted,
                installAttemptId: eI.installAttemptId,
                hostId: en,
                isCompletingConnection: h,
                onOpenChange: em,
                onOpenDirectory: ev,
                onUserDismissed: i,
                onConsentShown: s,
                onConsentAction: a,
                onConnectFailed: r,
                onConnectStarted: o,
                onConnected: d,
                onPermissionGuideStage: c,
                onOAuthStarted: u,
                postConnectSource: eI.postConnectSource,
                showConnectedToast: !1,
              })),
              (Y[70] = el),
              (Y[71] = en),
              (Y[72] = em),
              (Y[73] = ev),
              (Y[74] = eI.authTypeOverride),
              (Y[75] = eI.closeOnOAuthStarted),
              (Y[76] = eI.installAttemptId),
              (Y[77] = eI.oauthReferrer),
              (Y[78] = eI.postConnectSource),
              (Y[79] = ee),
              (Y[80] = g),
              (Y[81] = e),
              (Y[82] = n),
              (Y[83] = f),
              (Y[84] = l),
              (Y[85] = h),
              (Y[86] = i),
              (Y[87] = s),
              (Y[88] = a),
              (Y[89] = r),
              (Y[90] = o),
              (Y[91] = d),
              (Y[92] = c),
              (Y[93] = u),
              (Y[94] = p))
            : (p = Y[94]),
          p
        )
      }
      if ("installing" === eI.kind) return null
      let na = "needsApps" === eI.kind ? "needsApps" : "details",
        nr = eI.plugin
      Y[95] !== eH || Y[96] !== na || Y[97] !== eq || Y[98] !== nr.plugin.id
        ? ((N = "details" === na && "macOS" === eq && eH && (0, eu.DF)(nr.plugin.id)),
          (Y[95] = eH),
          (Y[96] = na),
          (Y[97] = eq),
          (Y[98] = nr.plugin.id),
          (Y[99] = N))
        : (N = Y[99])
      let no = N,
        nd = eO?.pluginId !== nr.plugin.id || eO.enabled,
        nc = (w && eJ) || (c && ni)
      Y[100] !== nt || Y[101] !== e3 || Y[102] !== c
        ? ((S = c && !e3 && null != nt && (0, j.MZ)(nt.blurbs) ? nt.blurbs : null),
          (Y[100] = nt),
          (Y[101] = e3),
          (Y[102] = c),
          (Y[103] = S))
        : (S = Y[103])
      let nu = S
      Y[104] !== eT ||
      Y[105] !== e3 ||
      Y[106] !== e_ ||
      Y[107] !== na ||
      Y[108] !== nr ||
      Y[109] !== no ||
      Y[110] !== eU
        ? ((D =
            "details" !== na || !e_ || e3 || no
              ? void 0
              : (function (e, n, l, t, i) {
                  let s = eh.Ikc({ plugins: eh.g1P(eh.YjP(), eh.L5J()), default: eh.L5J().optional() }).safeParse(e)
                  if (!s.success) return
                  let a = eh
                    .g1P(eh.YjP(), eh.L5J())
                    .safeParse(void 0 === s.data.plugins[n] ? s.data.default : s.data.plugins[n])
                  if (!a.success) return
                  let r = l.locale.toLowerCase(),
                    o = a.data[r] ?? a.data[r.split("-")[0]],
                    d = ej.safeParse(o)
                  if (d.success)
                    try {
                      var c, u, p, g
                      let e, n
                      return (
                        (c = d.data),
                        (u = l),
                        (p = t),
                        (g = i),
                        (e = (e) =>
                          u.formatters
                            .getMessageFormat(e, u.locale, void 0, { ignoreTag: !0 })
                            .formatToParts({ pluginName: p })
                            .map((e) => e.value)
                            .join("")),
                        (n = (n) =>
                          n.map((n) => {
                            let l
                            if ("string" == typeof n) return e(n)
                            let t = e(n.text)
                            switch (n.url) {
                              case "{termsOfServiceUrl}":
                                l = g?.termsOfServiceUrl
                                break
                              case "{privacyPolicyUrl}":
                                l = g?.privacyPolicyUrl
                                break
                              default:
                                l = n.url
                            }
                            let i = eb.safeParse(l)
                            return i.success ? { text: t, url: i.data } : t
                          })),
                        {
                          title: e(c.title),
                          connectLabel: e(c.connectLabel),
                          description: c.description.map((l) => (Array.isArray(l) ? n(l) : { ...l, text: e(l.text) })),
                          disclaimer: c.disclaimer.map(n),
                        }
                      )
                    } catch {
                      return
                    }
                })(
                  eU.getDynamicConfig("3808083031").value,
                  (0, p.hy)(nr.plugin),
                  eT,
                  (0, g.V)(nr),
                  nr.plugin.interface,
                )),
          (Y[104] = eT),
          (Y[105] = e3),
          (Y[106] = e_),
          (Y[107] = na),
          (Y[108] = nr),
          (Y[109] = no),
          (Y[110] = eU),
          (Y[111] = D))
        : (D = Y[111])
      let np = D
      if (null != np) {
        let e,
          n,
          l = e2 || nc
        return (
          Y[112] !== eD
            ? ((e = () => {
                eD()
              }),
              (Y[112] = eD),
              (Y[113] = e))
            : (e = Y[113]),
          Y[114] !== ns ||
          Y[115] !== $ ||
          Y[116] !== es ||
          Y[117] !== eP ||
          Y[118] !== nr ||
          Y[119] !== np ||
          Y[120] !== l ||
          Y[121] !== e
            ? ((n = (0, t.jsx)(eM, {
                content: np,
                promotion: $,
                installOptions: es,
                plugin: nr,
                disabled: l,
                isInstalling: eP,
                onInstall: e,
                onOpenChange: ns,
              })),
              (Y[114] = ns),
              (Y[115] = $),
              (Y[116] = es),
              (Y[117] = eP),
              (Y[118] = nr),
              (Y[119] = np),
              (Y[120] = l),
              (Y[121] = e),
              (Y[122] = n))
            : (n = Y[122]),
          n
        )
      }
      let ng = null
      if ("installation-unavailable" === e5) {
        let e
        ;(Y[123] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, t.jsx)(x.A, { ...ef.H.unavailableExplanation })), (Y[123] = e))
          : (e = Y[123]),
          (ng = e))
      } else if ("connector-unavailable" === e5) {
        let e
        ;(Y[124] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, t.jsx)(x.A, { id: "plugins.install.connectorUnavailable", defaultMessage: "App unavailable" })),
            (Y[124] = e))
          : (e = Y[124]),
          (ng = e))
      }
      if (eP) {
        let e, n
        ;(Y[125] !== nr ? ((e = (0, g.V)(nr)), (Y[125] = nr), (Y[126] = e)) : (e = Y[126]),
          Y[127] !== e
            ? ((n = (0, t.jsx)(x.A, {
                id: "plugins.installModal.installing",
                defaultMessage: "Installing {pluginName}",
                values: { pluginName: e },
              })),
              (Y[127] = e),
              (Y[128] = n))
            : (n = Y[128]),
          (U = n))
      } else if ("disabled-by-admin" === e5) {
        let e, n, l
        Y[129] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, t.jsx)(R.A, { className: "icon-sm" })), (Y[129] = e))
          : (e = Y[129])
        let i = e0 ? eQ?.plugin.disabledReason : null
        ;(Y[130] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, t.jsx)(x.A, { id: "plugins.detail.disabledByAdminButton", defaultMessage: "Disabled by admin" })),
            (Y[130] = n))
          : (n = Y[130]),
          Y[131] !== i
            ? ((l = (0, t.jsxs)(t.Fragment, { children: [e, (0, t.jsx)(er.z, { disabledReason: i, children: n })] })),
              (Y[131] = i),
              (Y[132] = l))
            : (l = Y[132]),
          (U = l))
      } else if ("installation-unavailable" === e5) {
        let e
        ;(Y[133] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, t.jsx)(x.A, { ...ef.H.unavailable })), (Y[133] = e))
          : (e = Y[133]),
          (U = e))
      } else {
        let e, n
        ;(Y[134] !== nr ? ((e = (0, g.V)(nr)), (Y[134] = nr), (Y[135] = e)) : (e = Y[135]),
          Y[136] !== e
            ? ((n = (0, t.jsx)(x.A, {
                id: "plugins.installModal.install",
                defaultMessage: "Install {pluginName}",
                values: { pluginName: e },
              })),
              (Y[136] = e),
              (Y[137] = n))
            : (n = Y[137]),
          (U = n))
      }
      let nm = !eP
      Y[138] === Symbol.for("react.memo_cache_sentinel")
        ? ((O = { "aria-describedby": void 0, style: { maxHeight: eE, width: 480 } }), (Y[138] = O))
        : (O = Y[138])
      let nf = "needsApps" === na ? "top-5 right-5 text-secondary" : void 0,
        nh = "needsApps" === na ? "gap-0 overflow-hidden p-0" : "gap-6 overflow-hidden px-6 pt-8 pb-6"
      return (
        Y[139] !== na
          ? ((F = "needsApps" === na ? { maxHeight: eE, padding: 0 } : { maxHeight: eE }), (Y[139] = na), (Y[140] = F))
          : (F = Y[140]),
        Y[141] !== na || Y[142] !== nr
          ? ((G = "details" === na ? (0, t.jsx)(eB, { plugin: nr }) : null), (Y[141] = na), (Y[142] = nr), (Y[143] = G))
          : (G = Y[143]),
        Y[144] !== eZ ||
        Y[145] !== nu ||
        Y[146] !== nt ||
        Y[147] !== ns ||
        Y[148] !== en ||
        Y[149] !== $?.content ||
        Y[150] !== nd ||
        Y[151] !== eX ||
        Y[152] !== nc ||
        Y[153] !== e3 ||
        Y[154] !== eW ||
        Y[155] !== eo ||
        Y[156] !== eC ||
        Y[157] !== eN ||
        Y[158] !== na ||
        Y[159] !== nr ||
        Y[160] !== e8 ||
        Y[161] !== ne ||
        Y[162] !== eI.kind ||
        Y[163] !== eI.requiredApps ||
        Y[164] !== eI.requiredBrowserExtensions ||
        Y[165] !== c ||
        Y[166] !== no
          ? ((W =
              "needsApps" === na
                ? (0, t.jsx)(eG, {
                    detailsTo: (0, ea.CL)(nr, {
                      hostId: en,
                      browseSearch: eW.search,
                      breadcrumb: eW.pathname.startsWith("/settings/") ? "settings" : void 0,
                    }),
                    appInstallBlockedReasonsById: eZ,
                    appOrder: ne?.map(eL),
                    isAppBlockedReasonLoading: eX,
                    onConnectRequiredApp: eo,
                    onOpenChange: ns,
                    onTryInChat: eC,
                    onViewDetails: eN,
                    plugin: nr,
                    requiredApps: "needsApps" === eI.kind ? eI.requiredApps : [],
                    requiredBrowserExtensions: "needsApps" === eI.kind ? eI.requiredBrowserExtensions : [],
                  })
                : "details" === na
                  ? (0, t.jsxs)(P.Q, {
                      className: "relative grid min-h-0 flex-1 overflow-hidden",
                      fadeClassName: "inset-x-0",
                      scrollClassName:
                        "min-h-0 overflow-y-auto [&:has([data-plugin-description-transitioning])]:[overflow-anchor:none] group-data-[can-scroll-down=true]:pb-7",
                      children: [
                        !e3 && $?.content,
                        null != nu
                          ? (0, t.jsx)(v.RZ, { blurbs: nu, variant: "consent" })
                          : (0, t.jsx)(eV, {
                              disclosureData: c ? nt : void 0,
                              hostId: en,
                              installLockedComputerUse: nd,
                              isLoadingDisclosureData: nc,
                              onInstallLockedComputerUseChange: (e) => {
                                eR({ enabled: e, pluginId: nr.plugin.id })
                              },
                              plugin: nr,
                              pluginDetail: e8,
                              shouldShowInstallDisclosure: c,
                              showLockedComputerUseInstall: no,
                            }),
                      ],
                    })
                  : null),
            (Y[144] = eZ),
            (Y[145] = nu),
            (Y[146] = nt),
            (Y[147] = ns),
            (Y[148] = en),
            (Y[149] = $?.content),
            (Y[150] = nd),
            (Y[151] = eX),
            (Y[152] = nc),
            (Y[153] = e3),
            (Y[154] = eW),
            (Y[155] = eo),
            (Y[156] = eC),
            (Y[157] = eN),
            (Y[158] = na),
            (Y[159] = nr),
            (Y[160] = e8),
            (Y[161] = ne),
            (Y[162] = eI.kind),
            (Y[163] = eI.requiredApps),
            (Y[164] = eI.requiredBrowserExtensions),
            (Y[165] = c),
            (Y[166] = no),
            (Y[167] = W))
          : (W = Y[167]),
        Y[168] !== nu ||
        Y[169] !== ns ||
        Y[170] !== $?.blocked ||
        Y[171] !== ng ||
        Y[172] !== U ||
        Y[173] !== nd ||
        Y[174] !== e2 ||
        Y[175] !== eP ||
        Y[176] !== nc ||
        Y[177] !== e3 ||
        Y[178] !== eD ||
        Y[179] !== na ||
        Y[180] !== no
          ? ((V =
              "details" === na
                ? (0, t.jsx)(s.m, {
                    content: ng,
                    disabled: null == ng,
                    children: (0, t.jsxs)("div", {
                      className: "flex w-full flex-col gap-2",
                      children: [
                        (0, t.jsx)(I.$, {
                          color: "primary",
                          size: "large",
                          className: "w-full justify-center",
                          disabled: $?.blocked || e3 || e2 || nc,
                          loading: eP,
                          onClick: () => {
                            eD(no ? nd : void 0)
                          },
                          children: U,
                        }),
                        null != nu ? (0, t.jsx)(v._S, { disabled: eP, onClick: () => ns(!1) }) : null,
                      ],
                    }),
                  })
                : null),
            (Y[168] = nu),
            (Y[169] = ns),
            (Y[170] = $?.blocked),
            (Y[171] = ng),
            (Y[172] = U),
            (Y[173] = nd),
            (Y[174] = e2),
            (Y[175] = eP),
            (Y[176] = nc),
            (Y[177] = e3),
            (Y[178] = eD),
            (Y[179] = na),
            (Y[180] = no),
            (Y[181] = V))
          : (V = Y[181]),
        Y[182] !== nh || Y[183] !== F || Y[184] !== G || Y[185] !== W || Y[186] !== V
          ? ((H = (0, t.jsxs)(M.R4, { className: nh, style: F, children: [G, W, V] })),
            (Y[182] = nh),
            (Y[183] = F),
            (Y[184] = G),
            (Y[185] = W),
            (Y[186] = V),
            (Y[187] = H))
          : (H = Y[187]),
        Y[188] !== ns || Y[189] !== eP || Y[190] !== nm || Y[191] !== nf || Y[192] !== H
          ? ((Q = (0, t.jsx)(_.lG, {
              open: !0,
              onOpenChange: ns,
              shouldIgnoreClickOutside: eP,
              showDialogClose: nm,
              size: "default",
              contentClassName: "h-fit max-w-[calc(100vw-2rem)] overflow-hidden",
              contentProps: O,
              dialogCloseClassName: nf,
              children: H,
            })),
            (Y[188] = ns),
            (Y[189] = eP),
            (Y[190] = nm),
            (Y[191] = nf),
            (Y[192] = H),
            (Y[193] = Q))
          : (Q = Y[193]),
        Q
      )
    }
    function eL(e) {
      return e.id
    }
    function eF(e) {
      return {
        blurbs: null == e.personalization_toggle_blurb ? e.blurbs : [e.personalization_toggle_blurb, ...e.blurbs],
      }
    }
    function ez(e) {
      return { category: null, description: e.description, id: e.appId, installUrl: e.installUrl, name: e.name }
    }
    function eB(e) {
      let n,
        l,
        s,
        a,
        r,
        o,
        d,
        c = (0, i.c)(16),
        { plugin: u } = e
      c[0] !== u.plugin.interface?.developerName
        ? ((n = u.plugin.interface?.developerName?.trim()), (c[0] = u.plugin.interface?.developerName), (c[1] = n))
        : (n = c[1])
      let p = n
      return (
        c[2] !== u ? ((l = (0, t.jsx)(em.S, { plugin: u })), (c[2] = u), (c[3] = l)) : (l = c[3]),
        c[4] !== u ? ((s = (0, g.V)(u)), (c[4] = u), (c[5] = s)) : (s = c[5]),
        c[6] !== s
          ? ((a = (0, t.jsx)(_.L3, {
              asChild: !0,
              children: (0, t.jsx)("div", {
                className: "heading-dialog font-semibold",
                children: (0, t.jsx)(x.A, {
                  id: "plugins.installModal.title",
                  defaultMessage: "Install {pluginName}",
                  values: { pluginName: s },
                }),
              }),
            })),
            (c[6] = s),
            (c[7] = a))
          : (a = c[7]),
        c[8] !== p
          ? ((r = p
              ? (0, t.jsx)("div", {
                  className: "text-sm text-secondary",
                  children: (0, t.jsx)(x.A, {
                    id: "plugins.installModal.developedBy",
                    defaultMessage: "Developed by {developerName}",
                    values: { developerName: p },
                  }),
                })
              : null),
            (c[8] = p),
            (c[9] = r))
          : (r = c[9]),
        c[10] !== a || c[11] !== r
          ? ((o = (0, t.jsxs)("div", { className: "flex flex-col items-center gap-1 text-center", children: [a, r] })),
            (c[10] = a),
            (c[11] = r),
            (c[12] = o))
          : (o = c[12]),
        c[13] !== l || c[14] !== o
          ? ((d = (0, t.jsxs)("div", { className: "flex flex-col items-center gap-4", children: [l, o] })),
            (c[13] = l),
            (c[14] = o),
            (c[15] = d))
          : (d = c[15]),
        d
      )
    }
    function eG(e) {
      let n,
        l,
        s,
        a,
        r,
        o,
        d = (0, i.c)(26),
        {
          detailsTo: u,
          appInstallBlockedReasonsById: p,
          appOrder: g,
          isAppBlockedReasonLoading: m,
          onConnectRequiredApp: f,
          onOpenChange: h,
          onTryInChat: x,
          onViewDetails: b,
          plugin: y,
          requiredApps: v,
          requiredBrowserExtensions: j,
        } = e,
        k = y.plugin.name === c.kJv && (0, c.foP)(y.marketplaceName) && 0 === v.length && 1 === j.length ? j[0] : void 0
      ;(d[0] !== k || d[1] !== y
        ? ((n = (0, t.jsx)(eq, { browserExtension: k, plugin: y })), (d[0] = k), (d[1] = y), (d[2] = n))
        : (n = d[2]),
        d[3] !== p || d[4] !== g || d[5] !== m || d[6] !== f || d[7] !== v
          ? ((l = (0, t.jsx)(e2, {
              appInstallBlockedReasonsById: p,
              appOrder: g,
              isAppBlockedReasonLoading: m,
              onConnectRequiredApp: f,
              requiredApps: v,
            })),
            (d[3] = p),
            (d[4] = g),
            (d[5] = m),
            (d[6] = f),
            (d[7] = v),
            (d[8] = l))
          : (l = d[8]))
      let w = null != k
      return (
        d[9] !== j || d[10] !== w
          ? ((s = (0, t.jsx)(e3, { requiredBrowserExtensions: j, showInstallationStatus: w })),
            (d[9] = j),
            (d[10] = w),
            (d[11] = s))
          : (s = d[11]),
        d[12] !== l || d[13] !== s
          ? ((a = (0, t.jsxs)(P.Q, {
              className: "relative grid min-h-0 flex-1 px-6",
              fadeClassName: "inset-x-6",
              scrollClassName: "min-h-0 overflow-y-auto group-data-[can-scroll-down=true]:pb-6",
              children: [l, s],
            })),
            (d[12] = l),
            (d[13] = s),
            (d[14] = a))
          : (a = d[14]),
        d[15] !== k || d[16] !== u || d[17] !== h || d[18] !== x || d[19] !== b || d[20] !== y
          ? ((r = (0, t.jsx)(eW, {
              detailsTo: u,
              browserExtension: k,
              onOpenChange: h,
              onTryInChat: x,
              onViewDetails: b,
              plugin: y,
            })),
            (d[15] = k),
            (d[16] = u),
            (d[17] = h),
            (d[18] = x),
            (d[19] = b),
            (d[20] = y),
            (d[21] = r))
          : (r = d[21]),
        d[22] !== n || d[23] !== a || d[24] !== r
          ? ((o = (0, t.jsxs)("div", { className: "flex max-h-full flex-col overflow-hidden", children: [n, a, r] })),
            (d[22] = n),
            (d[23] = a),
            (d[24] = r),
            (d[25] = o))
          : (o = d[25]),
        o
      )
    }
    function eq(e) {
      let n,
        l,
        s,
        a,
        r,
        d,
        c,
        u = (0, i.c)(16),
        { browserExtension: p, plugin: m } = e
      u[0] !== p || u[1] !== m
        ? ((n = null == p ? (0, g.V)(m) : o.Ypn[p.browserFamily].shortDisplayName), (u[0] = p), (u[1] = m), (u[2] = n))
        : (n = u[2])
      let f = n
      return (
        u[3] !== p
          ? ((l = null == p ? null : (0, t.jsx)(e4, { browserExtension: p, className: "size-full object-contain" })),
            (u[3] = p),
            (u[4] = l))
          : (l = u[4]),
        u[5] !== m || u[6] !== l
          ? ((s = (0, t.jsx)(em.S, { plugin: m, children: l })), (u[5] = m), (u[6] = l), (u[7] = s))
          : (s = u[7]),
        u[8] !== f
          ? ((a = (0, t.jsx)(_.L3, {
              asChild: !0,
              children: (0, t.jsx)("div", {
                className: "text-lg leading-6 font-semibold text-default",
                children: (0, t.jsx)(x.A, {
                  id: "plugins.installModal.needsApps.title",
                  defaultMessage: "Connect your apps to {pluginName}",
                  values: { pluginName: f },
                }),
              }),
            })),
            (u[8] = f),
            (u[9] = a))
          : (a = u[9]),
        u[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, t.jsx)("div", {
              className: "max-w-[432px] text-sm leading-5 text-secondary",
              children: (0, t.jsx)(x.A, {
                id: "plugins.installModal.needsApps.subtitle",
                defaultMessage: "Get more relevant help from the apps you already use. You can always do this later.",
              }),
            })),
            (u[10] = r))
          : (r = u[10]),
        u[11] !== a
          ? ((d = (0, t.jsxs)("div", { className: "flex flex-col items-center gap-1 text-center", children: [a, r] })),
            (u[11] = a),
            (u[12] = d))
          : (d = u[12]),
        u[13] !== s || u[14] !== d
          ? ((c = (0, t.jsxs)("div", {
              className: "flex shrink-0 flex-col items-center gap-4 px-6 pt-9 pb-4",
              children: [s, d],
            })),
            (u[13] = s),
            (u[14] = d),
            (u[15] = c))
          : (c = u[15]),
        c
      )
    }
    function eW(e) {
      let n,
        l,
        s,
        a,
        r = (0, i.c)(16),
        { detailsTo: d, browserExtension: c, onOpenChange: u, onTryInChat: p, onViewDetails: m, plugin: f } = e,
        h = (0, b.$P)(d),
        y = f.plugin.interface?.defaultPrompt
      r[0] !== y ? ((n = (0, ec.Dy)(y)), (r[0] = y), (r[1] = n)) : (n = r[1])
      let v = n
      return null == p && null == m
        ? null
        : (r[2] !== h || r[3] !== u || r[4] !== m || r[5] !== f
            ? ((l =
                null != m
                  ? (0, t.jsx)(I.z, {
                      href: h,
                      color: "outline",
                      size: "default",
                      className: "h-9 rounded-xl px-3 py-2 text-sm leading-5",
                      style: { borderRadius: 12 },
                      onClick: (e) =>
                        (0, eo.y)(e, () => {
                          ;(u(!1), m(f))
                        }),
                      children: (0, t.jsx)(x.A, {
                        id: "plugins.installModal.needsApps.viewDetails",
                        defaultMessage: "View details",
                      }),
                    })
                  : null),
              (r[2] = h),
              (r[3] = u),
              (r[4] = m),
              (r[5] = f),
              (r[6] = l))
            : (l = r[6]),
          r[7] !== c || r[8] !== v || r[9] !== u || r[10] !== p || r[11] !== f
            ? ((s =
                null != p
                  ? (0, t.jsxs)(I.$, {
                      color: "primary",
                      size: "default",
                      className: "h-9 rounded-xl px-3 py-2 text-sm leading-5",
                      style: { borderRadius: 12 },
                      onClick: () => {
                        ;(u(!1), p(f, v))
                      },
                      children: [
                        (0, t.jsx)(O.A, { className: "icon-sm" }),
                        (0, t.jsx)(x.A, {
                          id: "plugins.installModal.needsApps.tryInChat",
                          defaultMessage: "Try {pluginName} now",
                          values: { pluginName: null == c ? (0, g.V)(f) : o.Ypn[c.browserFamily].shortDisplayName },
                        }),
                      ],
                    })
                  : null),
              (r[7] = c),
              (r[8] = v),
              (r[9] = u),
              (r[10] = p),
              (r[11] = f),
              (r[12] = s))
            : (s = r[12]),
          r[13] !== l || r[14] !== s
            ? ((a = (0, t.jsxs)("div", {
                className:
                  "flex h-[84px] shrink-0 items-center justify-end gap-2 bg-surface-elevated-secondary px-6 py-6",
                children: [l, s],
              })),
              (r[13] = l),
              (r[14] = s),
              (r[15] = a))
            : (a = r[15]),
          a)
    }
    function eV(e) {
      let n,
        l,
        s,
        a,
        r,
        o,
        d,
        c,
        u,
        p = (0, i.c)(36),
        {
          disclosureData: g,
          hostId: m,
          installLockedComputerUse: f,
          isLoadingDisclosureData: h,
          onInstallLockedComputerUseChange: b,
          plugin: y,
          pluginDetail: v,
          shouldShowInstallDisclosure: j,
          showLockedComputerUseInstall: k,
        } = e
      p[0] !== y
        ? ((n = (function (e) {
            let n = e.plugin.interface?.longDescription?.trim()
            if (n) return n
            let l = e.plugin.interface?.shortDescription?.trim()
            if (l) return l
            let t = e.description?.trim()
            return t || null
          })(y)),
          (p[0] = y),
          (p[1] = n))
        : (n = p[1])
      let w = n
      p[2] !== y.plugin.interface?.capabilities
        ? ((l = y.plugin.interface?.capabilities ?? []), (p[2] = y.plugin.interface?.capabilities), (p[3] = l))
        : (l = p[3])
      let A = l,
        C = null != g && g.blurbs.length > 0,
        N = !j || !C
      return (
        p[4] !== y || p[5] !== N
          ? ((s = N ? (0, t.jsx)(ne, { plugin: y }) : null), (p[4] = y), (p[5] = N), (p[6] = s))
          : (s = p[6]),
        p[7] !== w || p[8] !== y.plugin.interface?.longDescription || p[9] !== N
          ? ((a =
              N && w
                ? (0, t.jsxs)(nl, {
                    children: [
                      (0, t.jsx)("div", {
                        className: "text-sm font-medium text-default",
                        children: (0, t.jsx)(x.A, { id: "plugins.installModal.about", defaultMessage: "About" }),
                      }),
                      y.plugin.interface?.longDescription?.trim()
                        ? (0, t.jsx)(es.W, { openTarget: "external-browser", children: w }, w)
                        : (0, t.jsx)("div", { className: "text-sm text-secondary", children: w }),
                    ],
                  })
                : null),
            (p[7] = w),
            (p[8] = y.plugin.interface?.longDescription),
            (p[9] = N),
            (p[10] = a))
          : (a = p[10]),
        p[11] !== m || p[12] !== y || p[13] !== v || p[14] !== N
          ? ((r = N && null != v ? (0, t.jsx)(eQ, { hostId: m, plugin: y, pluginDetail: v }) : null),
            (p[11] = m),
            (p[12] = y),
            (p[13] = v),
            (p[14] = N),
            (p[15] = r))
          : (r = p[15]),
        p[16] !== f || p[17] !== b || p[18] !== v || p[19] !== N || p[20] !== k
          ? ((o = N && null != v && k ? (0, t.jsx)(eJ, { enabled: f, onChange: b }) : null),
            (p[16] = f),
            (p[17] = b),
            (p[18] = v),
            (p[19] = N),
            (p[20] = k),
            (p[21] = o))
          : (o = p[21]),
        p[22] !== A || p[23] !== N
          ? ((d =
              N && A.length > 0
                ? (0, t.jsxs)(nl, {
                    children: [
                      (0, t.jsx)("div", {
                        className: "text-sm font-medium text-default",
                        children: (0, t.jsx)(x.A, {
                          id: "plugins.installModal.capabilities",
                          defaultMessage: "Capabilities",
                        }),
                      }),
                      (0, t.jsx)("div", { className: "flex flex-wrap gap-2", children: A.map(eH) }),
                    ],
                  })
                : null),
            (p[22] = A),
            (p[23] = N),
            (p[24] = d))
          : (d = p[24]),
        p[25] !== g || p[26] !== h || p[27] !== j
          ? ((c = j ? (0, t.jsx)(e1, { disclosureData: g, isLoadingDisclosureData: h }) : null),
            (p[25] = g),
            (p[26] = h),
            (p[27] = j),
            (p[28] = c))
          : (c = p[28]),
        p[29] !== s || p[30] !== a || p[31] !== r || p[32] !== o || p[33] !== d || p[34] !== c
          ? ((u = (0, t.jsxs)("div", {
              className: "rounded-2xl border border-default px-4 py-2",
              children: [s, a, r, o, d, c],
            })),
            (p[29] = s),
            (p[30] = a),
            (p[31] = r),
            (p[32] = o),
            (p[33] = d),
            (p[34] = c),
            (p[35] = u))
          : (u = p[35]),
        u
      )
    }
    function eH(e) {
      return (0, t.jsx)(N.E, { variant: "outline", children: e }, e)
    }
    function eQ(e) {
      let n,
        l,
        s,
        a,
        r,
        o,
        d,
        c,
        u = (0, i.c)(21),
        { hostId: p, plugin: g, pluginDetail: m } = e,
        f = (0, h.A)()
      u[0] !== p || u[1] !== g
        ? ((n = { enabled: !0, hostId: p, plugin: g }), (u[0] = p), (u[1] = g), (u[2] = n))
        : (n = u[2])
      let b = (0, Q.V)(n),
        y = m.apps
      if (u[3] !== b || u[4] !== f || u[5] !== m.apps || u[6] !== m.mcpServers || u[7] !== m.skills) {
        o = Symbol.for("react.early_return_sentinel")
        e: {
          let e = [
            {
              id: "apps",
              items: y.map(e$),
              title: (0, t.jsx)(x.A, { id: "plugins.installModal.includes.apps", defaultMessage: "Apps" }),
            },
            {
              id: "browserExtensions",
              items: (b ?? []).map((e) => f.formatMessage((0, Y.b)(e.browserFamily))),
              title: (0, t.jsx)(x.A, {
                id: "plugins.installModal.includes.browserExtensions",
                defaultMessage: "Browser extensions",
              }),
            },
            {
              id: "skills",
              items: m.skills.map(eK),
              title: (0, t.jsx)(x.A, { id: "plugins.installModal.includes.skills", defaultMessage: "Skills" }),
            },
            {
              id: "mcpServers",
              items: m.mcpServers,
              title: (0, t.jsx)(x.A, { id: "plugins.installModal.includes.mcpServers", defaultMessage: "MCP servers" }),
            },
          ].filter(eZ)
          if (0 === e.length) {
            o = null
            break e
          }
          ;((l = nl),
            u[13] === Symbol.for("react.memo_cache_sentinel")
              ? ((r = (0, t.jsx)("div", {
                  className: "text-sm font-medium text-default",
                  children: (0, t.jsx)(x.A, { id: "plugins.installModal.includes", defaultMessage: "Includes" }),
                })),
                (u[13] = r))
              : (r = u[13]),
            (s = "flex flex-col gap-3"),
            (a = e.map(eY)))
        }
        ;((u[3] = b),
          (u[4] = f),
          (u[5] = m.apps),
          (u[6] = m.mcpServers),
          (u[7] = m.skills),
          (u[8] = l),
          (u[9] = s),
          (u[10] = a),
          (u[11] = r),
          (u[12] = o))
      } else ((l = u[8]), (s = u[9]), (a = u[10]), (r = u[11]), (o = u[12]))
      return o !== Symbol.for("react.early_return_sentinel")
        ? o
        : (u[14] !== s || u[15] !== a
            ? ((d = (0, t.jsx)("div", { className: s, children: a })), (u[14] = s), (u[15] = a), (u[16] = d))
            : (d = u[16]),
          u[17] !== l || u[18] !== r || u[19] !== d
            ? ((c = (0, t.jsxs)(l, { children: [r, d] })), (u[17] = l), (u[18] = r), (u[19] = d), (u[20] = c))
            : (c = u[20]),
          c)
    }
    function eY(e) {
      return (0, t.jsxs)(
        "div",
        {
          className: "flex flex-col gap-2",
          children: [
            (0, t.jsx)("div", {
              className: "text-xs font-medium tracking-wide text-secondary uppercase",
              children: e.title,
            }),
            (0, t.jsx)("div", {
              className: "flex flex-wrap gap-2",
              children: e.items.map((n) => (0, t.jsx)(N.E, { variant: "outline", children: n }, `${e.id}-${n}`)),
            }),
          ],
        },
        e.id,
      )
    }
    function eZ(e) {
      return e.items.length > 0
    }
    function eK(e) {
      var n = e
      let l = n.interface?.displayName?.trim()
      if (l) return l
      let t = n.name.split(":").pop()
      return (0, u.l)(t || n.name)
    }
    function e$(e) {
      return e.name
    }
    function eJ(e) {
      let n,
        l,
        s,
        a,
        r = (0, i.c)(8),
        { enabled: o, onChange: d } = e,
        c = (0, h.A)()
      return (
        r[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, t.jsx)("div", {
              className: "text-sm font-medium text-default",
              children: (0, t.jsx)(x.A, {
                id: "plugins.installModal.lockedComputerUse.title",
                defaultMessage: "Locked Computer Use",
              }),
            })),
            (r[0] = n))
          : (n = r[0]),
        r[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, t.jsxs)("div", {
              className: "flex flex-col gap-1",
              children: [
                n,
                (0, t.jsx)("div", {
                  className: "text-sm text-secondary",
                  children: (0, t.jsx)(x.A, {
                    id: "plugins.installModal.lockedComputerUse.description",
                    defaultMessage: "Let ChatGPT use your Mac when it's locked. <a>Learn more</a>",
                    values: { a: eX },
                  }),
                }),
              ],
            })),
            (r[1] = l))
          : (l = r[1]),
        r[2] !== c
          ? ((s = c.formatMessage({
              id: "plugins.installModal.lockedComputerUse.toggle",
              defaultMessage: "Install Locked Computer Use",
            })),
            (r[2] = c),
            (r[3] = s))
          : (s = r[3]),
        r[4] !== o || r[5] !== d || r[6] !== s
          ? ((a = (0, t.jsx)(nl, {
              children: (0, t.jsxs)("div", {
                className: "flex items-center justify-between gap-4",
                children: [l, (0, t.jsx)(U.l, { checked: o, ariaLabel: s, onChange: d })],
              }),
            })),
            (r[4] = o),
            (r[5] = d),
            (r[6] = s),
            (r[7] = a))
          : (a = r[7]),
        a
      )
    }
    function eX(e) {
      return (0, t.jsx)("a", {
        className: "inline-flex text-link-primary!",
        href: C.DU,
        target: "_blank",
        rel: "noreferrer",
        onClick: e0,
        children: e,
      })
    }
    function e0(e) {
      ;(0, S.PQ)({ event: e, href: C.DU, initiator: "open_in_browser_bridge", openTarget: "external-browser" })
    }
    function e1(e) {
      let n,
        l = (0, i.c)(3),
        { disclosureData: s, isLoadingDisclosureData: a } = e
      if (a) {
        let e
        return (
          l[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, t.jsx)(nl, { children: (0, t.jsx)(e6, {}) })), (l[0] = e))
            : (e = l[0]),
          e
        )
      }
      return null == s || 0 === s.blurbs.length
        ? null
        : (l[1] !== s.blurbs
            ? ((n = (0, t.jsx)(nl, { children: (0, t.jsx)(v.RZ, { blurbs: s.blurbs, variant: "plugin" }) })),
              (l[1] = s.blurbs),
              (l[2] = n))
            : (n = l[2]),
          n)
    }
    function e2(e) {
      let n,
        l,
        s,
        a,
        r,
        o = (0, i.c)(23),
        {
          appInstallBlockedReasonsById: d,
          appOrder: c,
          isAppBlockedReasonLoading: u,
          onConnectRequiredApp: p,
          requiredApps: g,
        } = e,
        m = (0, h.A)()
      o[0] !== c ? ((n = new Map(c?.map(e5))), (o[0] = c), (o[1] = n)) : (n = o[1])
      let f = n
      if (o[2] !== d || o[3] !== f || o[4] !== m || o[5] !== u || o[6] !== p || o[7] !== g) {
        a = Symbol.for("react.early_return_sentinel")
        e: {
          let e, n, i
          o[11] !== d ? ((e = (e) => "disabled-by-admin" !== d[e.appId]), (o[11] = d), (o[12] = e)) : (e = o[12])
          let r = g.filter(e)
          if (
            (o[13] !== f
              ? ((n = (e, n) =>
                  (f.get(e.appId) ?? Number.MAX_SAFE_INTEGER) - (f.get(n.appId) ?? Number.MAX_SAFE_INTEGER)),
                (o[13] = f),
                (o[14] = n))
              : (n = o[14]),
            r.sort(n),
            0 === r.length)
          ) {
            a = null
            break e
          }
          ;((l = "flex flex-col"),
            o[15] !== d || o[16] !== m || o[17] !== u || o[18] !== p
              ? ((i = (e) => {
                  let n = d[e.appId]
                  return (0, t.jsx)(
                    G.S,
                    {
                      app: e9(e),
                      cardIconContainerVariant: "outline",
                      className: "min-h-[72px] px-0 py-3 hover:!bg-transparent",
                      installActionDisabled: u || null != n || "pending" !== e.status,
                      installActionLabel: (function (e, n) {
                        switch (e) {
                          case "connected":
                            return n.formatMessage({
                              id: "plugins.installModal.requiredApps.connected",
                              defaultMessage: "Connected",
                            })
                          case "launching":
                          case "waitingForCallback":
                            return n.formatMessage({
                              id: "plugins.installModal.requiredApps.connecting",
                              defaultMessage: "Opened link",
                            })
                          case "pending":
                            return n.formatMessage({
                              id: "plugins.installModal.requiredApps.connect",
                              defaultMessage: "Connect",
                            })
                        }
                      })(e.status, m),
                      isConnectingApp: "launching" === e.status || "waitingForCallback" === e.status,
                      updatingAppId: null,
                      onInstallApp: () => p(e.appId),
                    },
                    e.appId,
                  )
                }),
                (o[15] = d),
                (o[16] = m),
                (o[17] = u),
                (o[18] = p),
                (o[19] = i))
              : (i = o[19]),
            (s = r.map(i)))
        }
        ;((o[2] = d), (o[3] = f), (o[4] = m), (o[5] = u), (o[6] = p), (o[7] = g), (o[8] = l), (o[9] = s), (o[10] = a))
      } else ((l = o[8]), (s = o[9]), (a = o[10]))
      return a !== Symbol.for("react.early_return_sentinel")
        ? a
        : (o[20] !== l || o[21] !== s
            ? ((r = (0, t.jsx)("div", { className: l, children: s })), (o[20] = l), (o[21] = s), (o[22] = r))
            : (r = o[22]),
          r)
    }
    function e5(e, n) {
      return [e, n]
    }
    function e3(e) {
      let n,
        l,
        s,
        a,
        r = (0, i.c)(15),
        { requiredBrowserExtensions: o, showInstallationStatus: c } = e,
        u = (0, d.gh)(z.u),
        p = (0, h.A)()
      ;(r[0] !== o || r[1] !== c ? ((n = c ? o.map(e7) : []), (r[0] = o), (r[1] = c), (r[2] = n)) : (n = r[2]),
        r[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = { refetchOnWindowFocus: "always" }), (r[3] = l))
          : (l = r[3]))
      let g = (0, V.D6)(n, l)
      if (0 === o.length) return null
      if (r[4] !== g || r[5] !== p || r[6] !== o || r[7] !== u) {
        let e
        ;(r[9] !== g || r[10] !== p || r[11] !== u
          ? ((e = (e) => {
              let n = g.get(e.browserFamily)
              return (0, t.jsxs)(
                "div",
                {
                  className: "flex min-h-[72px] items-center justify-between gap-4 py-3",
                  children: [
                    (0, t.jsxs)("div", {
                      className: "flex min-w-0 flex-1 items-center gap-4",
                      children: [
                        (0, t.jsx)("span", {
                          className:
                            "flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-default bg-surface-secondary",
                          children: (0, t.jsx)(e4, { browserExtension: e, className: "size-8 object-contain" }),
                        }),
                        (0, t.jsxs)("div", {
                          className: "min-w-0 flex-1",
                          children: [
                            (0, t.jsx)("div", {
                              className: "truncate text-sm leading-6 font-medium text-default",
                              children: (0, t.jsx)(x.A, { ...(0, Y.b)(e.browserFamily) }),
                            }),
                            (0, t.jsx)("div", {
                              className: "truncate text-sm leading-5 text-tertiary",
                              children: (0, t.jsx)(x.A, { ...(0, Y.i)(e.browserFamily) }),
                            }),
                          ],
                        }),
                      ],
                    }),
                    n?.isInstalled === !0
                      ? (0, t.jsx)(H.y, { status: n })
                      : (0, t.jsx)(I.z, {
                          href: e.storeUrl ?? void 0,
                          color: "outline",
                          size: "toolbar",
                          className: "h-9 min-w-20 shrink-0 justify-center rounded-xl px-3 text-sm",
                          disabled: null == e.storeUrl,
                          onClick: (n) => {
                            if (null == e.storeUrl || !(0, W.rI)(n)) return
                            let l = F.appServices.chromiumBrowser?.openUrl({
                              browserFamily: e.browserFamily,
                              url: e.storeUrl,
                            })
                            if (null != l) {
                              ;(n.preventDefault(),
                                l.catch(() => {
                                  u.get(D.Id).danger(
                                    p.formatMessage({
                                      id: "settings.computerUse.browser.openExtensionStoreError",
                                      defaultMessage: "Unable to open browser extension page",
                                    }),
                                    {
                                      errorAnalytics: {
                                        toastId: "settings.computerUse.browser.openExtensionStoreError",
                                      },
                                    },
                                  )
                                }))
                              return
                            }
                            ;(0, S.PQ)({
                              event: n,
                              href: e.storeUrl,
                              initiator: "open_in_browser_bridge",
                              openTarget: "external-browser",
                            })
                          },
                          children: (0, t.jsx)(x.A, {
                            id: "plugins.installModal.openBrowserExtension",
                            defaultMessage: "Open",
                          }),
                        }),
                  ],
                },
                e.browserFamily,
              )
            }),
            (r[9] = g),
            (r[10] = p),
            (r[11] = u),
            (r[12] = e))
          : (e = r[12]),
          (s = o.map(e)),
          (r[4] = g),
          (r[5] = p),
          (r[6] = o),
          (r[7] = u),
          (r[8] = s))
      } else s = r[8]
      return (
        r[13] !== s
          ? ((a = (0, t.jsx)("div", { className: "flex flex-col", children: s })), (r[13] = s), (r[14] = a))
          : (a = r[14]),
        a
      )
    }
    function e7(e) {
      return { browserFamily: e.browserFamily }
    }
    function e4(e) {
      let n,
        l,
        s,
        r,
        o = (0, i.c)(11),
        { browserExtension: d, className: c } = e,
        u = (0, h.A)()
      return (
        o[0] !== d.browserFamily || o[1] !== u
          ? ((n = u.formatMessage((0, Y.b)(d.browserFamily))), (o[0] = d.browserFamily), (o[1] = u), (o[2] = n))
          : (n = o[2]),
        o[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = { asset: a, "aria-hidden": !1 }), (o[3] = l))
          : (l = o[3]),
        o[4] !== d.browserFamily || o[5] !== d.iconUrl
          ? ((s = d.iconUrl ?? (0, w.$)(d.browserFamily)), (o[4] = d.browserFamily), (o[5] = d.iconUrl), (o[6] = s))
          : (s = o[6]),
        o[7] !== c || o[8] !== n || o[9] !== s
          ? ((r = (0, t.jsx)(A.R, { alt: n, className: c, fallback: l, logoUrl: s })),
            (o[7] = c),
            (o[8] = n),
            (o[9] = s),
            (o[10] = r))
          : (r = o[10]),
        r
      )
    }
    function e6() {
      let e,
        n = (0, i.c)(1)
      return (
        n[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, t.jsx)("div", { children: Array.from({ length: 3 }).map(e8) })), (n[0] = e))
          : (e = n[0]),
        e
      )
    }
    function e8(e, n) {
      return (0, t.jsxs)(
        "div",
        {
          className: "flex flex-col gap-1 border-t border-default py-2.5 first:border-none first:pt-0 last:pb-0",
          children: [
            (0, t.jsx)("div", { className: "h-3 w-36 rounded bg-border" }),
            (0, t.jsx)("div", { className: "h-2.5 w-full rounded bg-border" }),
            (0, t.jsx)("div", { className: "h-2.5 w-4/5 rounded bg-border" }),
          ],
        },
        n,
      )
    }
    function e9(e) {
      return {
        appMetadata: null,
        branding: null,
        description: e.description,
        distributionChannel: null,
        id: e.appId,
        installUrl: e.installUrl,
        isAccessible: !1,
        isEnabled: !1,
        labels: null,
        logoUrl: e.logoUrl,
        logoUrlDark: e.logoUrlDark,
        iconAssets: null,
        iconDarkAssets: null,
        name: e.name,
        pluginDisplayNames: [],
      }
    }
    function ne(e) {
      let n,
        l,
        s,
        a,
        r,
        o,
        d = (0, i.c)(14),
        { plugin: c } = e
      return (
        d[0] !== c ? ((n = (0, g.V)(c)), (d[0] = c), (d[1] = n)) : (n = d[1]),
        d[2] !== n
          ? ((l = (0, t.jsx)("div", { className: "text-sm font-medium text-default", children: n })),
            (d[2] = n),
            (d[3] = l))
          : (l = d[3]),
        d[4] !== c.marketplaceName
          ? ((s =
              c.marketplaceName.length > 0
                ? (0, t.jsx)(N.E, { variant: "outline", children: c.marketplaceName })
                : null),
            (d[4] = c.marketplaceName),
            (d[5] = s))
          : (s = d[5]),
        d[6] !== l || d[7] !== s
          ? ((a = (0, t.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [l, s] })),
            (d[6] = l),
            (d[7] = s),
            (d[8] = a))
          : (a = d[8]),
        d[9] !== c ? ((r = (0, t.jsx)(nn, { plugin: c })), (d[9] = c), (d[10] = r)) : (r = d[10]),
        d[11] !== a || d[12] !== r
          ? ((o = (0, t.jsxs)(nl, { children: [a, r] })), (d[11] = a), (d[12] = r), (d[13] = o))
          : (o = d[13]),
        o
      )
    }
    function nn(e) {
      let n,
        l,
        s,
        a,
        r,
        o = (0, i.c)(11),
        { plugin: d } = e
      o[0] !== d.plugin.interface?.developerName
        ? ((n = d.plugin.interface?.developerName?.trim()), (o[0] = d.plugin.interface?.developerName), (o[1] = n))
        : (n = o[1])
      let c = n
      o[2] !== d.plugin.interface?.category
        ? ((l = d.plugin.interface?.category?.trim()), (o[2] = d.plugin.interface?.category), (o[3] = l))
        : (l = o[3])
      let u = l
      return null == c && null == u
        ? null
        : (o[4] !== c
            ? ((s = c
                ? (0, t.jsx)("div", {
                    children: (0, t.jsx)(x.A, {
                      id: "plugins.installModal.metadata.developer",
                      defaultMessage: "By {developerName}",
                      values: { developerName: c },
                    }),
                  })
                : null),
              (o[4] = c),
              (o[5] = s))
            : (s = o[5]),
          o[6] !== u
            ? ((a = u
                ? (0, t.jsx)("div", {
                    children: (0, t.jsx)(x.A, {
                      id: "plugins.installModal.metadata.category",
                      defaultMessage: "Category: {category}",
                      values: { category: u },
                    }),
                  })
                : null),
              (o[6] = u),
              (o[7] = a))
            : (a = o[7]),
          o[8] !== s || o[9] !== a
            ? ((r = (0, t.jsxs)("div", { className: "flex flex-col gap-1 text-sm text-secondary", children: [s, a] })),
              (o[8] = s),
              (o[9] = a),
              (o[10] = r))
            : (r = o[10]),
          r)
    }
    function nl(e) {
      let n,
        l = (0, i.c)(2),
        { children: s } = e
      return (
        l[0] !== s
          ? ((n = (0, t.jsx)("div", {
              className: "flex flex-col gap-2 border-b border-default py-3 last:border-none",
              children: s,
            })),
            (l[0] = s),
            (l[1] = n))
          : (n = l[1]),
        n
      )
    }
  },
  bPLJ(e, n, l) {
    l.d(n, { W: () => _ })
    var t = l("alUj"),
      i = l("niyd"),
      s = l("on57"),
      a = l("D0fc"),
      r = l("xs0G"),
      o = l("nucZ"),
      d = l("AApV"),
      c = l("Uokk"),
      u = l("VsZQ"),
      p = l("ZtSy"),
      g = l("bVeK"),
      m = l("T1PX"),
      f = l("NvEJ"),
      h = l("U6mT"),
      x = l("rCiO"),
      b = l("oeA4"),
      y = l("lsky"),
      v = l("B8LQ"),
      j = l("NCTS"),
      k = l("zWK0"),
      w = l("v2mk")
    let A = /^ {0,3}\[\^(?:\\[^\s]|[^\s[\]\\])+\]:/,
      C = { extensions: [(0, k.T)()], mdastExtensions: [(0, j.C)()] },
      N = new y.Dz({
        gfm: !0,
        breaks: !0,
        extensions: [
          {
            name: "plugin-description-footnote",
            level: "block",
            start: (e) => /\n {0,3}\[\^(?:\\[^\s]|[^\s[\]\\])+\]:/.exec(e)?.index,
            tokenizer(e) {
              let n = A.exec(e)?.[0]
              if (null == n || (0, v.Y)(n, C).children[0]?.type !== "footnoteDefinition") return
              let l = e.length
              for (let n of e.matchAll(/\n {0,3}\[\^(?:\\[^\s]|[^\s[\]\\])+\]:/g))
                if ((0, v.Y)(n[0], C).children[0]?.type === "footnoteDefinition") {
                  l = n.index
                  break
                }
              let t = (0, v.Y)(e.slice(0, l), C).children[0],
                i = t?.type === "footnoteDefinition" ? t.position?.end.offset : void 0
              if (null != i) return { type: "plugin-description-footnote", raw: e.slice(0, i) }
            },
          },
        ],
      }),
      I = {
        ...(0, f.K)({ allowWideBlocks: !1, mediaComponent: void 0 }),
        img: () => null,
        table: function (e) {
          let n,
            l,
            s,
            a = (0, i.c)(7),
            { children: r } = e,
            o = (0, u.A)()
          return (
            a[0] !== o
              ? ((n = o.formatMessage({ id: "plugins.description.table", defaultMessage: "Description table" })),
                (a[0] = o),
                (a[1] = n))
              : (n = a[1]),
            a[2] !== r ? ((l = (0, t.jsx)(x.jh, { children: r })), (a[2] = r), (a[3] = l)) : (l = a[3]),
            a[4] !== n || a[5] !== l
              ? ((s = (0, t.jsx)("div", {
                  className: "my-3 max-w-full overflow-x-auto",
                  role: "region",
                  "aria-label": n,
                  tabIndex: 0,
                  "data-plugin-description-table": !0,
                  dir: "auto",
                  children: l,
                })),
                (a[4] = n),
                (a[5] = l),
                (a[6] = s))
              : (s = a[6]),
            s
          )
        },
        p: ({ children: e }) => (0, t.jsx)("p", { className: "my-2 font-content", dir: "auto", children: e }),
        pre: ({ children: e }) =>
          (0, t.jsx)("pre", {
            className:
              "my-3 overflow-x-auto rounded-lg bg-token-text-code-block-background p-3 [&>code]:rounded-none [&>code]:bg-transparent [&>code]:p-0",
            children: e,
          }),
        code: ({ children: e, inline: n }) =>
          n
            ? (0, t.jsx)("span", {
                className: "inline-markdown",
                "data-markdown-copy": "inline-code",
                dir: "ltr",
                children: e,
              })
            : (0, t.jsx)("code", { className: "font-mono text-sm", children: e }),
      }
    function _(e) {
      let n,
        l,
        u,
        f,
        x,
        y,
        v,
        j,
        k,
        A,
        C,
        _,
        S,
        P,
        D,
        U,
        T,
        E,
        O,
        R,
        L,
        F,
        z = (0, i.c)(53),
        { children: B, openTarget: G } = e,
        q = (0, d.useId)(),
        W = (0, d.useRef)(null),
        V = (0, d.useRef)(null),
        H = (0, d.useRef)(!1)
      z[0] === Symbol.for("react.memo_cache_sentinel") ? ((n = new Set()), (z[0] = n)) : (n = z[0])
      let Q = (0, d.useRef)(n),
        Y = (0, d.useRef)(0),
        Z = (0, m.I)(),
        [K, $] = (0, d.useState)(!1),
        [J, X] = (0, d.useState)(!1),
        ee = K ? 0.18 : 0.16,
        en = K ? 0.09 : 0.16,
        [el, et] = (0, d.useState)(null),
        ei = null != el && el.full > el.collapsed
      z[1] !== K
        ? ((l = (e) => {
            for (let e of Q.current) e.removeAttribute("inert")
            Q.current.clear()
            let n = W.current
            if (null == n || K) return
            let l = n.getBoundingClientRect(),
              t = 0 === n.offsetHeight ? 1 : l.height / n.offsetHeight,
              i = l.top + e * t
            for (let e of n.querySelectorAll(
              "a[href], p, ul, ol, li, blockquote, pre, tr, th, td, [data-plugin-description-table]",
            )) {
              let n = e.getBoundingClientRect(),
                l = e.matches("a[href]") ? n.bottom > i : n.top >= i
              !e.hasAttribute("inert") && l && (e.setAttribute("inert", ""), Q.current.add(e))
            }
          }),
          (z[1] = K),
          (z[2] = l))
        : (l = z[2])
      let es = (0, d.useEffectEvent)(l)
      ;(z[3] !== es
        ? ((u = () => {
            let e = W.current
            if (null == e) return
            let n = () => {
              let n = e.classList.contains("line-clamp-[15]")
              e.classList.remove("line-clamp-[15]")
              let l = e.scrollHeight,
                t = Array.from(e.querySelectorAll("pre"), M)
              for (let { element: e } of t) e.style.overflow = "visible"
              e.classList.add("line-clamp-[15]")
              let i = e.clientHeight
              if (null != e.querySelector("table")) {
                let n = Number.parseFloat(
                  getComputedStyle(e.querySelector("[data-markdown-text-style]") ?? e).lineHeight,
                )
                Number.isFinite(n) && (i = Math.min(i, 15 * n))
              }
              for (let { element: l, style: i } of (n || e.classList.remove("line-clamp-[15]"), t))
                null == i ? l.removeAttribute("style") : l.setAttribute("style", i)
              ;(et((e) => (e?.full === l && e.collapsed === i ? e : { full: l, collapsed: i })), es(i))
            }
            n()
            let l = new ResizeObserver(n)
            return (l.observe(e), () => l.disconnect())
          }),
          (z[3] = es),
          (z[4] = u))
        : (u = z[4]),
        z[5] !== B ? ((f = [B]), (z[5] = B), (z[6] = f)) : (f = z[6]),
        (0, d.useLayoutEffect)(u, f),
        z[7] !== el || z[8] !== es
          ? ((x = () => {
              null != el && es(el.collapsed)
            }),
            (z[7] = el),
            (z[8] = es),
            (z[9] = x))
          : (x = z[9]),
        z[10] !== el || z[11] !== K ? ((y = [el, K]), (z[10] = el), (z[11] = K), (z[12] = y)) : (y = z[12]),
        (0, d.useLayoutEffect)(x, y),
        z[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = () => {
              let e = V.current
              H.current && null != e && e.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" })
            }),
            (z[13] = v))
          : (v = z[13]))
      let ea = v,
        er = J || void 0
      z[14] === Symbol.for("react.memo_cache_sentinel")
        ? ((j = (0, s.A)("overflow-clip", "viewport-fxNDLQ")), (z[14] = j))
        : (j = z[14])
      let eo = (K ? el?.full : el?.collapsed) ?? "auto",
        ed = K || !ei ? 1 : 0
      z[15] !== eo || z[16] !== ed
        ? ((k = { height: eo, "--description-fade": ed }), (z[15] = eo), (z[16] = ed), (z[17] = k))
        : (k = z[17])
      let ec = Z ? 0 : ee
      z[18] === Symbol.for("react.memo_cache_sentinel") ? ((A = [0.22, 1, 0.36, 1]), (z[18] = A)) : (A = z[18])
      let eu = Z ? 0 : en
      ;(z[19] !== eu ? ((C = { duration: eu }), (z[19] = eu), (z[20] = C)) : (C = z[20]),
        z[21] !== ec || z[22] !== C
          ? ((_ = { duration: ec, ease: A, "--description-fade": C }), (z[21] = ec), (z[22] = C), (z[23] = _))
          : (_ = z[23]),
        z[24] === Symbol.for("react.memo_cache_sentinel")
          ? ((S = () => {
              let e = Y.current
              r.Gt.postRender(() => {
                e === Y.current && (ea(), (H.current = !1), X(!1))
              })
            }),
            (z[24] = S))
          : (S = z[24]))
      let ep = null == el && "line-clamp-[15]"
      if (
        (z[25] !== ep ? ((P = (0, s.A)(ep)), (z[25] = ep), (z[26] = P)) : (P = z[26]),
        z[27] === Symbol.for("react.memo_cache_sentinel") ? ((D = { kind: "small" }), (z[27] = D)) : (D = z[27]),
        z[28] !== B)
      )
        ((U = (function e(n) {
          return n
            .filter((e) => !(0, w.E)(e.type, "html", "image"))
            .map((n) => {
              if ((0, w.E)(n.type, "heading", "hr", "plugin-description-footnote")) {
                let e = n.raw.trimEnd()
                return {
                  type: "paragraph",
                  raw: n.raw,
                  text: e,
                  tokens: e
                    .split("\n")
                    .flatMap((e, n) => [
                      ...(0 === n ? [] : [{ type: "br", raw: "\n" }]),
                      { type: "text", raw: e, text: (0, b.encodeXML)(e) },
                    ]),
                }
              }
              return "table" === n.type
                ? {
                    ...n,
                    header: n.header.map((n) => ({ ...n, tokens: e(n.tokens) })),
                    rows: n.rows.map((n) => n.map((n) => ({ ...n, tokens: e(n.tokens) }))),
                  }
                : "checkbox" === n.type
                  ? { type: "text", raw: n.raw, text: n.raw }
                  : "list" === n.type
                    ? {
                        ...n,
                        items: n.items.map((n) => {
                          let l = e(n.tokens),
                            t = l[0]
                          if ((0, w.E)(t?.type, "text", "paragraph")) {
                            let e = t.tokens,
                              n = e?.[0]
                            null != e &&
                              n?.type === "text" &&
                              /^\[[ xX]\]$/.test(n.raw) &&
                              (1 === e.length || (e[1]?.type === "br" && e[1].raw.startsWith(" "))) &&
                              e.splice(0, 2, { type: "text", raw: n.raw, text: n.raw + " " })
                          }
                          return { ...n, task: !1, checked: void 0, tokens: l }
                        }),
                      }
                    : "tokens" in n && n.tokens
                      ? { ...n, tokens: e(n.tokens) }
                      : n
            })
            .filter(
              (e) =>
                "link" !== e.type ||
                (function e(n) {
                  return "tokens" in n && n.tokens
                    ? n.tokens.some(e)
                    : "text" in n &&
                        "string" == typeof n.text &&
                        ("codespan" === n.type ? n.text : (0, a.hl)(n.text)).trim().length > 0
                })(e),
            )
        })(N.lexer(B))),
          (z[28] = B),
          (z[29] = U))
      else U = z[29]
      return (
        z[30] !== G
          ? ((T = () => ({
              ...I,
              a: (e) => {
                let { children: n, href: l, title: i } = e
                return l
                  ? (0, t.jsx)(p.G, {
                      className: "hover:opacity-70 focus-visible:opacity-70",
                      href: l,
                      title: i,
                      initiator: "markdown_link_click",
                      openTarget: G,
                      underline: "always",
                      children: n,
                    })
                  : (0, t.jsx)(t.Fragment, { children: n })
              },
            })),
            (z[30] = G),
            (z[31] = T))
          : (T = z[31]),
        z[32] !== U || z[33] !== T
          ? ((E = (0, t.jsx)(h.T, { textStyle: D, renderText: a.hl, tokens: U, getDefaultComponents: T })),
            (z[32] = U),
            (z[33] = T),
            (z[34] = E))
          : (E = z[34]),
        z[35] !== P || z[36] !== E
          ? ((O = (0, t.jsx)("div", { ref: W, className: P, children: E })), (z[35] = P), (z[36] = E), (z[37] = O))
          : (O = z[37]),
        z[38] !== q || z[39] !== k || z[40] !== _ || z[41] !== O
          ? ((R = (0, t.jsx)(o.P.div, {
              id: q,
              className: j,
              initial: !1,
              animate: k,
              transition: _,
              onUpdate: ea,
              onAnimationComplete: S,
              children: O,
            })),
            (z[38] = q),
            (z[39] = k),
            (z[40] = _),
            (z[41] = O),
            (z[42] = R))
          : (R = z[42]),
        z[43] !== q || z[44] !== ee || z[45] !== ei || z[46] !== K || z[47] !== Z
          ? ((L =
              ei || K
                ? (0, t.jsxs)("button", {
                    ref: V,
                    className:
                      "mt-4 flex cursor-interaction scroll-my-4 items-center gap-1 text-sm text-secondary select-none hover:underline",
                    type: "button",
                    "aria-controls": q,
                    "aria-expanded": K,
                    onClick: () => {
                      ;((Y.current = Y.current + 1), X(!0), (H.current = K), $(!K))
                    },
                    children: [
                      K
                        ? (0, t.jsx)(c.A, { id: "plugins.description.showLess", defaultMessage: "Show less" })
                        : (0, t.jsx)(c.A, { id: "plugins.description.showMore", defaultMessage: "Show more" }),
                      (0, t.jsx)(o.P.span, {
                        "aria-hidden": !0,
                        initial: !1,
                        animate: { rotate: 180 * !!K },
                        transition: { duration: Z ? 0 : ee, ease: [0.22, 1, 0.36, 1] },
                        children: (0, t.jsx)(g.Aq_, {}),
                      }),
                    ],
                  })
                : null),
            (z[43] = q),
            (z[44] = ee),
            (z[45] = ei),
            (z[46] = K),
            (z[47] = Z),
            (z[48] = L))
          : (L = z[48]),
        z[49] !== R || z[50] !== L || z[51] !== er
          ? ((F = (0, t.jsxs)("div", { "data-plugin-description-transitioning": er, children: [R, L] })),
            (z[49] = R),
            (z[50] = L),
            (z[51] = er),
            (z[52] = F))
          : (F = z[52]),
        F
      )
    }
    function M(e) {
      return { element: e, style: e.getAttribute("style") }
    }
  },
  UwQs(e, n, l) {
    var t = l("alUj"),
      i = l("niyd"),
      s = l("Uokk"),
      a = l("DG58")
    l.d(
      n,
      {},
      {
        z: function (e) {
          let n,
            l,
            r = (0, i.c)(5),
            { children: o, disabledReason: d } = e
          r[0] !== d ? ((n = (0, a.h)(d)), (r[0] = d), (r[1] = n)) : (n = r[1])
          let c = n
          return (
            r[2] !== o || r[3] !== c
              ? ((l = null == c ? o : (0, t.jsx)(s.A, { ...c })), (r[2] = o), (r[3] = c), (r[4] = l))
              : (l = r[4]),
            l
          )
        },
      },
    )
  },
  DG58(e, n, l) {
    let t = (0, l("H5Qk").YK)({
      planNotEligible: { id: "plugins.disabledReason.planNotEligible", defaultMessage: "Not available on your plan" },
      requiredAppUnavailable: {
        id: "plugins.disabledReason.requiredAppUnavailable",
        defaultMessage: "Required app unavailable",
      },
      unknown: { id: "plugins.disabledReason.unknown", defaultMessage: "Unavailable" },
    })
    function i(e) {
      switch (e) {
        case "plan_not_eligible":
          return t.planNotEligible
        case "required_app_unavailable":
          return t.requiredAppUnavailable
        case "unknown":
          return t.unknown
        case "disabled_by_admin":
        case null:
        case void 0:
          return null
      }
    }
    l.d(
      n,
      {},
      {
        h: i,
        t: function ({ disabledReason: e, fallback: n, intl: l }) {
          let t = i(e)
          return null == t ? n : l.formatMessage(t)
        },
      },
    )
  },
  WT8y(e, n, l) {
    var t = l("oo2L")
    l.d(
      n,
      {},
      {
        Q: function (e, n) {
          let l = new URL(`/plugins/${encodeURIComponent(e)}`, "https://chatgpt.com")
          return (
            l.searchParams.set("no_universal_links", "1"),
            1 === n && (l.hash = `settings/Plugins/${encodeURIComponent(e)}?product-sku=CODEX`),
            l.toString()
          )
        },
        x: function ({ appId: e, installUrl: n, remotePluginId: l }) {
          let i = new URL(
            null == l ? "/plugins" : `/plugins/${encodeURIComponent(l)}`,
            n?.trim() || "https://chatgpt.com",
          )
          return (
            i.searchParams.set("no_universal_links", "1"),
            (i.hash =
              null == l
                ? `settings/Connectors?${new URLSearchParams({ connector: e, "product-sku": (0, t.MR)(), referrer: "codex" })}`
                : `settings/Plugins/${encodeURIComponent(l)}?product-sku=CODEX`),
            i.toString()
          )
        },
      },
    )
  },
  mYWF(e, n, l) {
    var t = l("meUz"),
      i = l("oo2L"),
      s = l("hOO0"),
      a = l("ReGc"),
      r = l("WT8y")
    async function o(e, { appId: n, appName: l }) {
      let r = await e.query.getOrFetch(a.a)
      return new URL(
        (0, i.Cj)({ id: (0, s.$)(n), name: l, installUrl: new URL(r.chatGptDesktopAuthOrigin ?? t.WaA).origin }),
      )
    }
    l.d(n, { Hd: () => o, Y2: () => r.x, x1: () => r.Q })
  },
  uodG(e, n, l) {
    var t = l("niyd"),
      i = l("fo2r"),
      s = l("xS4d"),
      a = l("PIwo")
    function r({ remoteControlConnectionsState: e, slingshotEnabled: n }) {
      return n && (e?.available ?? !0) && e?.accessRequired !== !0
    }
    l.d(
      n,
      {},
      {
        Z: r,
        w: function () {
          let e,
            n = (0, t.c)(3),
            l = (0, i.Ul)(s.h9),
            o = (0, a.mC)()
          return (
            n[0] !== l || n[1] !== o
              ? ((e = r({ remoteControlConnectionsState: l, slingshotEnabled: o })), (n[0] = l), (n[1] = o), (n[2] = e))
              : (e = n[2]),
            e
          )
        },
      },
    )
  },
  FpCZ(e, n, l) {
    var t = l("alUj"),
      i = l("niyd"),
      s = l("FvYa"),
      a = l("bVeK"),
      r = l("AWNZ")
    l.d(
      n,
      {},
      {
        R: function (e) {
          let n,
            l,
            o,
            d,
            c,
            u,
            p,
            g,
            m,
            f,
            h,
            x,
            b,
            y,
            v = (0, i.c)(26)
          return (
            v[0] !== e
              ? (({
                  label: p,
                  description: o,
                  connectorId: l,
                  logoUrl: m,
                  logoDarkUrl: g,
                  knownAppId: u,
                  actions: n,
                  disabled: d,
                  highlightOnFocus: c,
                  ...f
                } = e),
                (v[0] = e),
                (v[1] = n),
                (v[2] = l),
                (v[3] = o),
                (v[4] = d),
                (v[5] = c),
                (v[6] = u),
                (v[7] = p),
                (v[8] = g),
                (v[9] = m),
                (v[10] = f))
              : ((n = v[1]),
                (l = v[2]),
                (o = v[3]),
                (d = v[4]),
                (c = v[5]),
                (u = v[6]),
                (p = v[7]),
                (g = v[8]),
                (m = v[9]),
                (f = v[10])),
            v[11] === Symbol.for("react.memo_cache_sentinel")
              ? ((h = (0, t.jsx)("span", {
                  className: "flex items-center justify-center",
                  children: (0, t.jsx)(a.HUG, {}),
                })),
                (v[11] = h))
              : (h = v[11]),
            v[12] !== l || v[13] !== u || v[14] !== g || v[15] !== m
              ? ((x = (0, t.jsx)("span", {
                  className:
                    "flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-default bg-surface",
                  children: (0, t.jsx)(s.R, {
                    alt: "",
                    className: "h-full w-full object-contain",
                    connectorId: l,
                    logoUrl: m,
                    logoDarkUrl: g,
                    knownAppId: u,
                    preferRemote: !0,
                    fallback: h,
                  }),
                })),
                (v[12] = l),
                (v[13] = u),
                (v[14] = g),
                (v[15] = m),
                (v[16] = x))
              : (x = v[16]),
            v[17] === Symbol.for("react.memo_cache_sentinel")
              ? ((b = (0, t.jsx)(a.uM3, { className: "text-tertiary" })), (v[17] = b))
              : (b = v[17]),
            v[18] !== n || v[19] !== o || v[20] !== d || v[21] !== c || v[22] !== p || v[23] !== f || v[24] !== x
              ? ((y = (0, t.jsx)(r.kG, {
                  ...f,
                  actions: n,
                  actionsPlacement: "before-trailing",
                  edgeRounding: "surface",
                  disabled: d,
                  highlightOnFocus: c,
                  icon: x,
                  label: p,
                  description: o,
                  trailing: b,
                })),
                (v[18] = n),
                (v[19] = o),
                (v[20] = d),
                (v[21] = c),
                (v[22] = p),
                (v[23] = f),
                (v[24] = x),
                (v[25] = y))
              : (y = v[25]),
            y
          )
        },
      },
    )
  },
  bb3f(e, n, l) {
    l.d(n, { S: () => Z })
    var t = l("alUj"),
      i = l("niyd"),
      s = l("bTvG"),
      a = l("JyQW"),
      r = l("on57"),
      o = l("fo2r"),
      d = l("AApV"),
      c = l("H5Qk"),
      u = l("VsZQ"),
      p = l("Uokk"),
      g = l("Xjxo"),
      m = l("FvYa"),
      f = l("ygO2"),
      h = l("aEel"),
      x = l("RNul"),
      b = l("F0xz"),
      y = l("QVSm"),
      v = l("A2O5"),
      j = (e) =>
        (0, t.jsx)("svg", {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, t.jsx)("path", {
            d: "M13.3333 4.16663L6.66663 15.8333",
            stroke: "currentColor",
            strokeWidth: 1.33,
            strokeLinecap: "round",
          }),
        }),
      k = l("yGJW"),
      w = l("OWtl"),
      A = l("FpCZ"),
      C = l("ABMA"),
      N = l("qqNZ"),
      I = l("PQcP"),
      _ = l("KoXI"),
      M = l("s3Uq"),
      S = l("Qj3r"),
      P = l("wBBm"),
      D = l("jwbD"),
      U = l("To5n"),
      T = l("oo2L"),
      E = l("hOO0"),
      O = l("uc7r"),
      R = l("h6fL"),
      L = l("YitN"),
      F = l("MrQ5"),
      z = l("UxN3"),
      B = l("PTWq"),
      G = l("MX3C"),
      q = l("tlx5"),
      W = l("mYWF"),
      V = l("rvFo"),
      H = l("soaw")
    function Q(e) {
      let n,
        l,
        a,
        r,
        d,
        c,
        u,
        g,
        m,
        h,
        b,
        y,
        v,
        j,
        A,
        C,
        N,
        Q,
        Y,
        Z = (0, i.c)(78),
        {
          app: K,
          children: $,
          canReconnect: J,
          disabled: X,
          hideAppConnectionDropdown: ee,
          requiresReauth: en,
          remotePluginId: el,
          onInstallApp: et,
          onDisconnectApp: ei,
          onOpenPluginSettingsUrl: es,
        } = e,
        ea = (0, o.gh)(w.u),
        er = (0, H.a)(),
        { accountId: eo, authMethod: ed, isLoading: ec, userId: eu } = (0, R.As)()
      Z[0] !== ed ? ((n = (0, D.TE)(ed)), (Z[0] = ed), (Z[1] = n)) : (n = Z[1])
      let ep = n
      Z[2] !== K.id ? ((l = (0, T.rJ)(K.id)), (Z[2] = K.id), (Z[3] = l)) : (l = Z[3])
      let eg = !!eo && !!eu && K.isAccessible && (ee || null != ei || null != es)
      Z[4] !== l || Z[5] !== eg
        ? ((a = { ...l, enabled: eg, retry: !1, staleTime: V.D.FIVE_MINUTES }), (Z[4] = l), (Z[5] = eg), (Z[6] = a))
        : (a = Z[6])
      let { data: em, isError: ef, isFetching: eh, refetch: ex } = (0, S.I)(a),
        eb = (ec || ep) && (null == em || ef)
      Z[7] !== K.id || Z[8] !== em || Z[9] !== eb
        ? ((r = !eb && (0, E.aW)(K.id, em)), (Z[7] = K.id), (Z[8] = em), (Z[9] = eb), (Z[10] = r))
        : (r = Z[10])
      let ey = r
      Z[11] !== eo || Z[12] !== eu
        ? ((d = (0, O.dZ)({ accountId: eo, userId: eu })), (Z[11] = eo), (Z[12] = eu), (Z[13] = d))
        : (d = Z[13])
      let ev = d,
        ej = null != ei && K.isAccessible && !ey && !!eo && !!eu
      Z[14] !== ev || Z[15] !== ej
        ? ((c = { ...ev, staleTime: ev.staleTime, enabled: ej }), (Z[14] = ev), (Z[15] = ej), (Z[16] = c))
        : (c = Z[16])
      let { data: ek, isError: ew, isFetching: eA, refetch: eC } = (0, S.I)(c)
      Z[17] !== K.id || Z[18] !== ek
        ? ((u = null != ek && (0, G.Tm)(ek, K.id).length > 1), (Z[17] = K.id), (Z[18] = ek), (Z[19] = u))
        : (u = Z[19])
      let eN = u,
        eI = ec || eb || eh || (!ey && (eN || (ep && (null == ek || ew || eA))))
      Z[20] === Symbol.for("react.memo_cache_sentinel") ? ((g = { enabled: !1 }), (Z[20] = g)) : (g = Z[20])
      let { isError: e_, isFetching: eM, refetch: eS } = (0, L.rT)(g),
        eP = (!eo || !eu) && e_
      Z[21] !== K.id || Z[22] !== K.installUrl || Z[23] !== el
        ? ((m = (0, W.Y2)({ appId: K.id, installUrl: K.installUrl, remotePluginId: el })),
          (Z[21] = K.id),
          (Z[22] = K.installUrl),
          (Z[23] = el),
          (Z[24] = m))
        : (m = Z[24])
      let eD = m
      Z[25] !== K || Z[26] !== eI || Z[27] !== er || Z[28] !== ev || Z[29] !== ei || Z[30] !== ea || Z[31] !== ep
        ? ((h = {
            mutationFn: async () => {
              if (!eI) {
                if (((0, k.yy)(ea, s.nt, { name: "CHATGPT_APP_CLICK_TARGET_DISCONNECT", connectorId: K.id }), ep))
                  try {
                    let e = await ea.queryClient.fetchQuery({ ...ev, staleTime: 0 })
                    if ((0, G.Tm)(e, K.id).length > 1) return
                  } catch {
                    return
                  }
                er() && (await ei?.(K))
              }
            },
          }),
          (Z[25] = K),
          (Z[26] = eI),
          (Z[27] = er),
          (Z[28] = ev),
          (Z[29] = ei),
          (Z[30] = ea),
          (Z[31] = ep),
          (Z[32] = h))
        : (h = Z[32])
      let { isPending: eU, mutate: eT } = (0, P.n)(h)
      if (ee && (eb || ey)) return null
      if (null != $) return $
      if (eU) {
        let e
        ;(Z[33] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, t.jsx)(p.A, { id: "skills.appsPage.apps.disconnecting", defaultMessage: "Disconnecting\u2026" })),
            (Z[33] = e))
          : (e = Z[33]),
          (b = e))
      } else if (en) {
        let e
        ;(Z[34] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, t.jsx)(p.A, { id: "plugins.detail.app.reauthRequired", defaultMessage: "Reconnect required" })),
            (Z[34] = e))
          : (e = Z[34]),
          (b = e))
      } else {
        let e
        ;(Z[35] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, t.jsxs)(t.Fragment, {
              children: [
                (0, t.jsx)("span", { className: "size-1.5 shrink-0 rounded-full bg-chart-green" }),
                (0, t.jsx)(p.A, { id: "skills.appsPage.apps.connected", defaultMessage: "Connected" }),
              ],
            })),
            (Z[35] = e))
          : (e = Z[35]),
          (b = e))
      }
      let eE = X || eU,
        eO = X && !eU,
        eR = eU || void 0
      return (
        Z[36] !== eU
          ? ((y = eU && (0, t.jsx)(x.y, { className: "icon-xxs" })), (Z[36] = eU), (Z[37] = y))
          : (y = Z[37]),
        Z[38] !== b
          ? ((v = (0, t.jsx)("span", { className: "flex items-center gap-1.5", children: b })),
            (Z[38] = b),
            (Z[39] = v))
          : (v = Z[39]),
        Z[40] === Symbol.for("react.memo_cache_sentinel")
          ? ((j = (0, t.jsx)(z.bF, {
              className: "shrink-0 text-codex-description",
              "aria-hidden": !1,
              asset16: _.K,
              legacyIcon: B.A,
              legacyClassName: "icon-2xs",
            })),
            (Z[40] = j))
          : (j = Z[40]),
        Z[41] !== eO || Z[42] !== eR || Z[43] !== y || Z[44] !== v
          ? ((A = (0, t.jsxs)(f.$, {
              className: "gap-1.5 text-sm",
              color: "outline",
              size: "toolbar",
              disabled: eO,
              "aria-busy": eR,
              children: [y, v, j],
            })),
            (Z[41] = eO),
            (Z[42] = eR),
            (Z[43] = y),
            (Z[44] = v),
            (Z[45] = A))
          : (A = Z[45]),
        Z[46] !== eo ||
        Z[47] !== eP ||
        Z[48] !== eM ||
        Z[49] !== ef ||
        Z[50] !== eh ||
        Z[51] !== ew ||
        Z[52] !== eA ||
        Z[53] !== ey ||
        Z[54] !== ei ||
        Z[55] !== eS ||
        Z[56] !== ex ||
        Z[57] !== eC ||
        Z[58] !== eu ||
        Z[59] !== ep
          ? ((C =
              ep && (eP || ef || (!ey && null != ei && ew))
                ? (0, t.jsx)(F.ms.Item, {
                    leftIconAsset: I.S,
                    disabled: eM || eh || eA,
                    onSelect: (e) => {
                      ;(e.preventDefault(), eo && eu ? Promise.all([ex(), ey || null == ei ? void 0 : eC()]) : eS())
                    },
                    children: (0, t.jsx)(p.A, {
                      id: "skills.appsPage.apps.retryConnectionOptions",
                      defaultMessage: "Retry loading connection options",
                    }),
                  })
                : null),
            (Z[46] = eo),
            (Z[47] = eP),
            (Z[48] = eM),
            (Z[49] = ef),
            (Z[50] = eh),
            (Z[51] = ew),
            (Z[52] = eA),
            (Z[53] = ey),
            (Z[54] = ei),
            (Z[55] = eS),
            (Z[56] = ex),
            (Z[57] = eC),
            (Z[58] = eu),
            (Z[59] = ep),
            (Z[60] = C))
          : (C = Z[60]),
        Z[61] !== K || Z[62] !== J || Z[63] !== et
          ? ((N = J
              ? (0, t.jsx)(F.ms.Item, {
                  leftIconAsset: I.S,
                  onSelect: () => {
                    et(K)
                  },
                  children: (0, t.jsx)(p.A, { id: "skills.appsPage.apps.reconnect", defaultMessage: "Reconnect" }),
                })
              : null),
            (Z[61] = K),
            (Z[62] = J),
            (Z[63] = et),
            (Z[64] = N))
          : (N = Z[64]),
        Z[65] !== eT || Z[66] !== eI || Z[67] !== ey || Z[68] !== ei || Z[69] !== es || Z[70] !== eD
          ? ((Q =
              null == ei
                ? null
                : (0, t.jsx)(F.ms.Item, {
                    leftIconAsset: M.Q,
                    disabled: eI,
                    tone: "danger",
                    asChild: ey,
                    href: ey ? eD : void 0,
                    onSelect: ey ? void 0 : () => eT(),
                    children: ey
                      ? (0, t.jsx)(U.N_, {
                          to: eD,
                          onClick: (e) => (0, q.y)(e, () => es?.(eD)),
                          children: (0, t.jsx)(p.A, {
                            id: "skills.appsPage.apps.disconnect",
                            defaultMessage: "Disconnect",
                          }),
                        })
                      : (0, t.jsx)(p.A, { id: "skills.appsPage.apps.disconnect", defaultMessage: "Disconnect" }),
                  })),
            (Z[65] = eT),
            (Z[66] = eI),
            (Z[67] = ey),
            (Z[68] = ei),
            (Z[69] = es),
            (Z[70] = eD),
            (Z[71] = Q))
          : (Q = Z[71]),
        Z[72] !== eE || Z[73] !== A || Z[74] !== C || Z[75] !== N || Z[76] !== Q
          ? ((Y = (0, t.jsxs)(F.Ab, {
              align: "end",
              contentWidth: "xs",
              disabled: eE,
              triggerButton: A,
              children: [C, N, Q],
            })),
            (Z[72] = eE),
            (Z[73] = A),
            (Z[74] = C),
            (Z[75] = N),
            (Z[76] = Q),
            (Z[77] = Y))
          : (Y = Z[77]),
        Y
      )
    }
    let Y = (0, c.YK)({
      noDescription: { id: "skills.appsPage.apps.noDescription", defaultMessage: "No description" },
      disableToggleTooltip: { id: "skills.appsPage.apps.disableToggle", defaultMessage: "Disable app" },
      enableToggleTooltip: { id: "skills.appsPage.apps.enableToggleTooltip", defaultMessage: "Enable app" },
      unattributedDisablement: {
        id: "skills.appsPage.apps.unattributedDisablement",
        defaultMessage: "This app is disabled",
      },
      loadingProjectSettings: {
        id: "skills.appsPage.apps.loadingProjectSettings",
        defaultMessage: "Loading project settings\u2026",
      },
      enableToggleAria: { id: "skills.appsPage.apps.enableToggle", defaultMessage: "Enable app" },
      connectingApp: { id: "skills.appsPage.apps.connecting", defaultMessage: "Continue connecting app" },
      connectApp: { id: "skills.appsPage.apps.connect", defaultMessage: "Connect" },
      enabledStatus: { id: "skills.appsPage.apps.enabledStatus", defaultMessage: "App enabled" },
      disabledStatus: { id: "skills.appsPage.apps.disabledStatus", defaultMessage: "App disabled" },
    })
    function Z(e) {
      let n,
        l,
        c,
        I,
        _,
        M,
        S,
        P,
        D,
        U = (0, i.c)(92),
        {
          app: T,
          appRestriction: E,
          cardIcon: O,
          cardIconContainer: R,
          cardIconContainerVariant: L,
          cardIconFillsContainer: F,
          cardIconPlacement: z,
          cardDescriptionPlacement: B,
          blockedStatusLabel: G,
          connectButtonImpressionSurface: q,
          connectionAction: W,
          disabledTooltip: V,
          className: H,
          canReconnect: Z,
          hideAppConnectionDropdown: X,
          installBlockedReason: ee,
          installedStateAction: en,
          installActionDisabled: el,
          installActionType: et,
          installActionLabel: ei,
          isConfigPending: es,
          isConnectionUnavailable: ea,
          requiresReauth: er,
          manageAction: eo,
          remotePluginId: ed,
          presentation: ec,
          isConnectingApp: eu,
          showInstallAction: ep,
          updatingAppId: eg,
          onInstallApp: em,
          onOpenAppTools: ef,
          onDisconnectApp: eh,
          onOpenPluginSettingsUrl: ex,
          onSetAppEnabled: eb,
        } = e,
        ey = void 0 === E ? null : E,
        ev = void 0 === R || R,
        ej = void 0 === Z || Z,
        ek = void 0 === en ? "check" : en,
        ew = void 0 === et ? "connect" : et,
        eA = void 0 !== es && es,
        eC = void 0 !== ea && ea,
        eN = void 0 !== er && er,
        eI = void 0 === ep || ep,
        e_ = (0, o.gh)(w.u),
        eM = (0, d.useRef)(null),
        eS = (0, u.A)()
      U[0] !== ei || U[1] !== eS
        ? ((n = ei ?? eS.formatMessage(Y.connectApp)), (U[0] = ei), (U[1] = eS), (U[2] = n))
        : (n = U[2])
      let eP = n,
        eD = T.isEnabled && null == ey,
        eU = T.appMetadata?.firstPartyRequiresInstall === !1,
        eT = ey?.isUserEditable === !1,
        eE = "disabled-by-admin" === (void 0 === ee ? null : ee) && !T.isAccessible
      U[3] !== T.id || U[4] !== T.isAccessible || U[5] !== ey || U[6] !== ek || U[7] !== eE || U[8] !== ec
        ? ((l = "toggle" === ek && (T.isAccessible || ("settings" === ec && !eE && (0, g.yB)(T.id, ey)))),
          (U[3] = T.id),
          (U[4] = T.isAccessible),
          (U[5] = ey),
          (U[6] = ek),
          (U[7] = eE),
          (U[8] = ec),
          (U[9] = l))
        : (l = U[9])
      let eO = l,
        eR = eg === T.id,
        eL = eR || eA,
        eF = eL || eT,
        ez = "menu" === (void 0 === eo ? "button" : eo) && !eU,
        eB = eE || eC || (void 0 !== el && el) || eF || (null != ey && null == eb),
        eG = eu || eL || eC,
        eq = ez && void 0 !== X && X && eD
      U[10] !== T ||
      U[11] !== ej ||
      U[12] !== eG ||
      U[13] !== eh ||
      U[14] !== em ||
      U[15] !== ex ||
      U[16] !== ed ||
      U[17] !== eN ||
      U[18] !== eq
        ? ((c = {
            app: T,
            canReconnect: ej,
            disabled: eG,
            hideAppConnectionDropdown: eq,
            requiresReauth: eN,
            remotePluginId: ed,
            onInstallApp: em,
            onDisconnectApp: eh,
            onOpenPluginSettingsUrl: ex,
          }),
          (U[10] = T),
          (U[11] = ej),
          (U[12] = eG),
          (U[13] = eh),
          (U[14] = em),
          (U[15] = ex),
          (U[16] = ed),
          (U[17] = eN),
          (U[18] = eq),
          (U[19] = c))
        : (c = U[19])
      let eW = c
      if (
        U[20] !== T ||
        U[21] !== ey ||
        U[22] !== G ||
        U[23] !== eP ||
        U[24] !== q ||
        U[25] !== W ||
        U[26] !== eW ||
        U[27] !== ew ||
        U[28] !== eS ||
        U[29] !== eA ||
        U[30] !== eT ||
        U[31] !== eu ||
        U[32] !== eC ||
        U[33] !== eD ||
        U[34] !== eU ||
        U[35] !== eB ||
        U[36] !== eE ||
        U[37] !== eF ||
        U[38] !== eR ||
        U[39] !== em ||
        U[40] !== eb ||
        U[41] !== ed ||
        U[42] !== e_ ||
        U[43] !== ez ||
        U[44] !== eO ||
        U[45] !== eI
      ) {
        let e = null
        ;(eC
          ? (e = (0, t.jsx)(p.A, { id: "plugins.detail.app.unavailable", defaultMessage: "This app is unavailable" }))
          : eA
            ? (e = (0, t.jsx)(p.A, { ...Y.loadingProjectSettings }))
            : eT
              ? (e = (0, t.jsx)(N.ns, { restriction: ey, surface: "card" }))
              : null == ey && T.isAccessible && !T.isEnabled && (e = (0, t.jsx)(p.A, { ...Y.unattributedDisablement })),
          (I =
            null != W && (!T.isAccessible || eD)
              ? W
              : eE && null != G
                ? (0, t.jsx)("span", {
                    className: "flex h-7 w-7 shrink-0 items-center justify-center text-secondary",
                    children: G,
                  })
                : eO
                  ? (0, t.jsx)("div", {
                      className: "flex items-center gap-2",
                      children: (0, t.jsx)("div", {
                        role: "presentation",
                        onClick: J,
                        onKeyDown: $,
                        children: ez
                          ? eD
                            ? (0, t.jsx)(Q, { ...eW })
                            : (0, t.jsx)(N._O, {
                                disabled: !eF,
                                isControlDisabled: eF,
                                isExplanationFocusable: null != e,
                                content: e,
                                children: (0, t.jsx)(f.$, {
                                  "aria-label": eP,
                                  className: "shrink-0",
                                  color: "outline",
                                  size: "toolbar",
                                  disabled: eT || eA,
                                  loading: eR,
                                  onClick: () => {
                                    eb?.({ appId: T.id, enabled: !0 })
                                  },
                                  children: eP,
                                }),
                              })
                          : (0, t.jsx)(N._O, {
                              "data-state": eD ? "checked" : "unchecked",
                              isControlDisabled: eF,
                              isExplanationFocusable: null != e,
                              content:
                                e ??
                                (eD
                                  ? (0, t.jsx)(p.A, { ...Y.disableToggleTooltip })
                                  : (0, t.jsx)(p.A, { ...Y.enableToggleTooltip })),
                              children: (0, t.jsx)(b.l, {
                                checked: eD,
                                disabled: eF,
                                onChange: (e) => {
                                  eb?.({ appId: T.id, enabled: e })
                                },
                                ariaLabel: eS.formatMessage(Y.enableToggleAria),
                              }),
                            }),
                      }),
                    })
                  : eI && (!eU || T.isAccessible)
                    ? (0, t.jsx)(Q, {
                        ...eW,
                        children: T.isAccessible
                          ? (0, t.jsx)(C.y, {
                              ariaLabel: eS.formatMessage(eD ? Y.enabledStatus : Y.disabledStatus),
                              icon: eD
                                ? (0, t.jsx)(y.A, { className: "icon-sm" })
                                : (0, t.jsx)(j, { className: "icon-sm" }),
                            })
                          : (0, t.jsx)(N._O, {
                              disabled: !eE && !eu && (null == e || !eB),
                              isControlDisabled: eB,
                              isExplanationFocusable: null != e,
                              content: eE
                                ? (0, t.jsx)(p.A, {
                                    id: "plugins.install.disabledByAdmin",
                                    defaultMessage: "Disabled by admin",
                                  })
                                : eu
                                  ? (0, t.jsx)(p.A, { ...Y.connectingApp })
                                  : (e ?? eP),
                              children: (0, t.jsx)(f.$, {
                                ref: (e) => {
                                  if (null == e || null == ed || null == q || eB || eu) return
                                  let n = `${ed}:${T.id}`
                                  eM.current !== n &&
                                    ((eM.current = n),
                                    (0, k.yy)(e_, s.Wn, { pluginId: ed, connectorId: T.id, surface: q }))
                                },
                                className: "shrink-0",
                                color: "outline",
                                size: "toolbar",
                                disabled: eB,
                                "aria-label": eu ? eS.formatMessage(Y.connectingApp) : eP,
                                onClick: (e) => {
                                  if ((e.stopPropagation(), !eB)) {
                                    if (
                                      ("connect" === ew &&
                                        (0, k.yy)(e_, s.nt, {
                                          name: "CHATGPT_APP_CLICK_TARGET_CONNECT",
                                          connectorId: T.id,
                                        }),
                                      null == ey)
                                    )
                                      return void em(T)
                                    eb?.({ appId: T.id, enabled: !0 }).then(() => em(T), K)
                                  }
                                },
                                children: eu ? (0, t.jsx)(x.y, { className: "icon-xxs" }) : eP,
                              }),
                            }),
                      })
                    : null),
          (U[20] = T),
          (U[21] = ey),
          (U[22] = G),
          (U[23] = eP),
          (U[24] = q),
          (U[25] = W),
          (U[26] = eW),
          (U[27] = ew),
          (U[28] = eS),
          (U[29] = eA),
          (U[30] = eT),
          (U[31] = eu),
          (U[32] = eC),
          (U[33] = eD),
          (U[34] = eU),
          (U[35] = eB),
          (U[36] = eE),
          (U[37] = eF),
          (U[38] = eR),
          (U[39] = em),
          (U[40] = eb),
          (U[41] = ed),
          (U[42] = e_),
          (U[43] = ez),
          (U[44] = eO),
          (U[45] = eI),
          (U[46] = I))
      } else I = U[46]
      let eV = I,
        eH = null != V
      U[47] !== T.description
        ? ((_ = T.description ?? (0, t.jsx)(p.A, { ...Y.noDescription })), (U[47] = T.description), (U[48] = _))
        : (_ = U[48])
      let eQ = _
      if ("settings" === ec) {
        let e, n, l, i
        U[49] !== eQ
          ? ((e = (0, t.jsx)("div", { className: "line-clamp-1", children: eQ })), (U[49] = eQ), (U[50] = e))
          : (e = U[50])
        let s = eH || null == ef
        return (
          U[51] !== T || U[52] !== ef ? ((n = () => ef?.(T)), (U[51] = T), (U[52] = ef), (U[53] = n)) : (n = U[53]),
          U[54] !== eV ||
          U[55] !== T.id ||
          U[56] !== T.logoUrl ||
          U[57] !== T.logoUrlDark ||
          U[58] !== T.name ||
          U[59] !== e ||
          U[60] !== s ||
          U[61] !== n
            ? ((l = (0, t.jsx)(A.R, {
                label: T.name,
                description: e,
                logoUrl: T.logoUrl,
                logoDarkUrl: T.logoUrlDark,
                knownAppId: T.id,
                actions: eV,
                disabled: s,
                onClick: n,
              })),
              (U[54] = eV),
              (U[55] = T.id),
              (U[56] = T.logoUrl),
              (U[57] = T.logoUrlDark),
              (U[58] = T.name),
              (U[59] = e),
              (U[60] = s),
              (U[61] = n),
              (U[62] = l))
            : (l = U[62]),
          U[63] !== V || U[64] !== l
            ? ((i = (0, t.jsx)(a.m, { content: V, children: l })), (U[63] = V), (U[64] = l), (U[65] = i))
            : (i = U[65]),
          i
        )
      }
      let eY = !eH && "group justify-center border-none"
      U[66] !== H || U[67] !== eY ? ((M = (0, r.A)(eY, H)), (U[66] = H), (U[67] = eY), (U[68] = M)) : (M = U[68])
      let eZ = eH ? "opacity-60" : void 0
      ;(U[69] !== T || U[70] !== O || U[71] !== F
        ? ((S =
            O ??
            (0, t.jsx)(m.R, {
              alt: T.name,
              appInfo: T,
              className: (0, r.A)("icon-md", F && "[&:is(img)]:size-full [&:is(img)]:rounded-[inherit]"),
              fallback: (0, t.jsx)(v.A, { className: "icon-sm text-secondary" }),
            })),
          (U[69] = T),
          (U[70] = O),
          (U[71] = F),
          (U[72] = S))
        : (S = U[72]),
        U[73] !== T || U[74] !== eH || U[75] !== ef
          ? ((P = eH || null == ef ? void 0 : () => ef(T)), (U[73] = T), (U[74] = eH), (U[75] = ef), (U[76] = P))
          : (P = U[76]))
      let eK = eH ? G : eV
      return (
        U[77] !== T.name ||
        U[78] !== B ||
        U[79] !== ev ||
        U[80] !== L ||
        U[81] !== z ||
        U[82] !== eQ ||
        U[83] !== eH ||
        U[84] !== V ||
        U[85] !== ec ||
        U[86] !== M ||
        U[87] !== eZ ||
        U[88] !== S ||
        U[89] !== P ||
        U[90] !== eK
          ? ((D = (0, t.jsx)(h.D, {
              className: M,
              contentClassName: eZ,
              disabled: eH,
              tooltip: V,
              actionsPlacement: "center",
              iconContainer: ev,
              iconContainerVariant: L,
              iconPlacement: z,
              icon: S,
              title: T.name,
              description: eQ,
              descriptionClassName: "line-clamp-1",
              descriptionPlacement: B,
              presentation: ec,
              onClick: P,
              actions: eK,
            })),
            (U[77] = T.name),
            (U[78] = B),
            (U[79] = ev),
            (U[80] = L),
            (U[81] = z),
            (U[82] = eQ),
            (U[83] = eH),
            (U[84] = V),
            (U[85] = ec),
            (U[86] = M),
            (U[87] = eZ),
            (U[88] = S),
            (U[89] = P),
            (U[90] = eK),
            (U[91] = D))
          : (D = U[91]),
        D
      )
    }
    function K() {}
    function $(e) {
      e.stopPropagation()
    }
    function J(e) {
      e.stopPropagation()
    }
  },
  qqNZ(e, n, l) {
    l.d(n, { ns: () => g, _O: () => p, QW: () => m })
    var t = l("alUj"),
      i = l("niyd"),
      s = l("JyQW")
    let a = (0, l("xvF4").a)({
      name: "person-badge-lock-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 2.037598, y: 1.346436, width: 12.633667, height: 13.767578 },
        visualBounds: { x: 2.037598, y: 1.346436, width: 12.633667, height: 13.767578 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.037598, y: 1.346436, width: 12.633667, height: 13.767578 },
        center: { x: 8.354432, y: 8.230225 },
        insets: { top: 1.346436, right: 1.328735, bottom: 0.885986, left: 2.037598 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8.354432, y: 8.230225 }, foreground: { x: 8.354432, y: 8.230225 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M11.6625 8.2125c1.1375 0 2.05 0.9125 2.05 2.05v0.225c0.5625 0.225 0.9625 0.775 0.9625 1.4125v1.6875c0 0.85-0.6875 1.525-1.525 1.525h-2.9625c-0.85 0-1.525-0.675-1.525-1.525v-1.6875c0-0.6375 0.4-1.1875 0.95-1.4125v-0.225c0-1.1375 0.925-2.05 2.05-2.05zM10.1875 11.2875c-0.3375 0-0.6125 0.275-0.6125 0.6125v1.6875c0 0.3375 0.275 0.6125 0.6125 0.6125h2.9625c0.3375 0 0.6125-0.275 0.6125-0.6125v-1.6875c0-0.3375-0.275-0.6125-0.6125-0.6125h-2.9625zM11.6625 9.125c-0.625 0-1.1375 0.5125-1.1375 1.1375v0.1125h2.275v-0.1125c0-0.625-0.5-1.1375-1.1375-1.1375z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M7.6625 8.8375c0.2625 0 0.4875 0.2125 0.4875 0.4875 0 0.2625-0.225 0.4875-0.4875 0.4875-2.4375 0-4.4375 1.875-4.65 4.25-0.025 0.275-0.2625 0.475-0.525 0.45-0.275-0.025-0.475-0.2625-0.45-0.5375 0.25-2.875 2.675-5.1375 5.625-5.1375z" fill="currentColor"/> <path d="M7.6625 1.35c1.7375 0 3.1375 1.4 3.1375 3.1375 0 1.7375-1.4 3.15-3.1375 3.15-1.7375 0-3.15-1.4125-3.15-3.15 0-1.7375 1.4125-3.1375 3.15-3.1375zM7.6625 2.325c-1.2 0-2.175 0.975-2.175 2.1625 0 1.2 0.975 2.175 2.175 2.175 1.1875 0 2.1625-0.975 2.1625-2.175 0-1.1875-0.975-2.1625-2.1625-2.1625z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var r = l("AApV"),
      o = l("Uokk"),
      d = l("VsZQ"),
      c = l("H5Qk"),
      u = l("HOLv")
    function p(e) {
      let n,
        l,
        a,
        o,
        d,
        c = (0, i.c)(16)
      c[0] !== e
        ? (({ children: n, isControlDisabled: l, isExplanationFocusable: a, ...o } = e),
          (c[0] = e),
          (c[1] = n),
          (c[2] = l),
          (c[3] = a),
          (c[4] = o))
        : ((n = c[1]), (l = c[2]), (a = c[3]), (o = c[4]))
      let u = n
      if (l && null != o.content && !0 !== o.disabled)
        if (a) {
          let e,
            l,
            i =
              n.props.ariaLabel ??
              n.props["aria-label"] ??
              ("string" == typeof n.props.children ? n.props.children : void 0)
          c[7] !== n ? ((e = (0, r.cloneElement)(n, { "aria-hidden": !0 })), (c[7] = n), (c[8] = e)) : (e = c[8])
          let s = e
          ;(c[9] !== n.props.checked || c[10] !== s || c[11] !== i
            ? ((l =
                "boolean" == typeof n.props.checked
                  ? (0, t.jsx)("div", {
                      "aria-checked": n.props.checked,
                      "aria-disabled": "true",
                      "aria-label": i,
                      role: "switch",
                      tabIndex: 0,
                      children: s,
                    })
                  : (0, t.jsx)("div", {
                      "aria-disabled": "true",
                      "aria-label": i,
                      role: "button",
                      tabIndex: 0,
                      children: s,
                    })),
              (c[9] = n.props.checked),
              (c[10] = s),
              (c[11] = i),
              (c[12] = l))
            : (l = c[12]),
            (u = l))
        } else {
          let e
          ;(c[5] !== n ? ((e = (0, t.jsx)("div", { children: n })), (c[5] = n), (c[6] = e)) : (e = c[6]), (u = e))
        }
      return (
        c[13] !== o || c[14] !== u
          ? ((d = (0, t.jsx)(s.m, { ...o, children: u })), (c[13] = o), (c[14] = u), (c[15] = d))
          : (d = c[15]),
        d
      )
    }
    function g(e) {
      let n,
        l = (0, i.c)(7),
        { restriction: s, surface: a } = e,
        r = s.origin?.name
      if (r?.type === "project") {
        let e
        if ("dialog" === a) {
          let e
          return (
            l[0] !== s.keyPath
              ? ((e = (0, t.jsx)(o.A, {
                  id: "skills.appsPage.appDisablement.projectSettingsDialog",
                  defaultMessage: "Set {keyPath} to true in this project\u2019s config.toml to enable this app",
                  values: { keyPath: s.keyPath },
                })),
                (l[0] = s.keyPath),
                (l[1] = e))
              : (e = l[1]),
            e
          )
        }
        return (
          l[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, t.jsx)(o.A, {
                id: "skills.appsPage.appDisablement.projectSettingsCard",
                defaultMessage:
                  "Disabled by project settings. Update this project\u2019s config.toml to enable this app",
              })),
              (l[2] = e))
            : (e = l[2]),
          e
        )
      }
      if (r?.type === "legacyManagedConfigTomlFromMdm") {
        let e
        return (
          l[3] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, t.jsx)(o.A, {
                id: "skills.appsPage.appDisablement.legacyDeviceManagement",
                defaultMessage: "Disabled by device management",
              })),
              (l[3] = e))
            : (e = l[3]),
          e
        )
      }
      if (r?.type === "legacyManagedConfigTomlFromFile") {
        let e
        return (
          l[4] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, t.jsx)(o.A, {
                id: "skills.appsPage.appDisablement.administratorPolicy",
                defaultMessage: "Disabled by your administrator",
              })),
              (l[4] = e))
            : (e = l[4]),
          e
        )
      }
      if (r?.type === "sessionFlags") {
        let e
        return (
          l[5] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, t.jsx)(o.A, {
                id: "skills.appsPage.appDisablement.sessionSettings",
                defaultMessage: "Disabled by session configuration",
              })),
              (l[5] = e))
            : (e = l[5]),
          e
        )
      }
      return (
        l[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, t.jsx)(o.A, {
              id: "skills.appsPage.appDisablement.otherConfiguration",
              defaultMessage: "Disabled by configuration",
            })),
            (l[6] = n))
          : (n = l[6]),
        n
      )
    }
    function m(e) {
      let n,
        l,
        r,
        c,
        p,
        g = (0, i.c)(22),
        { appId: m, isAppDisabledWithoutRestriction: h, tool: x } = e,
        b = (0, d.A)()
      if ("disabled_by_admin" === x.disabledReason) {
        let e
        return (
          g[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, t.jsxs)("div", {
                className: "mt-1 flex items-center gap-1 text-xs text-secondary",
                children: [
                  (0, t.jsx)(u.I, { className: "shrink-0", "aria-hidden": !1, asset: a }),
                  (0, t.jsx)(o.A, { ...f.disabledByAdminTool }),
                ],
              })),
              (g[0] = e))
            : (e = g[0]),
          e
        )
      }
      let y = x.configRestriction
      if (null == y || h) {
        let e
        return (
          g[1] !== h || g[2] !== x.isEnabled
            ? ((e =
                !1 === x.isEnabled || h
                  ? (0, t.jsx)("div", {
                      className: "mt-1 text-xs text-secondary",
                      children: (0, t.jsx)(o.A, { ...f.unavailableTool }),
                    })
                  : null),
              (g[1] = h),
              (g[2] = x.isEnabled),
              (g[3] = e))
            : (e = g[3]),
          e
        )
      }
      let v = y.origin?.name
      g[4] !== b || g[5] !== v?.type
        ? ((n = b.formatMessage(f.configuredDisablementToolSource, { source: v?.type ?? "unknown" })),
          (g[4] = b),
          (g[5] = v?.type),
          (g[6] = n))
        : (n = g[6])
      let j = n,
        k = y.keyPath
      ;(null != m && (k = "app" === y.kind ? `apps.${m}.enabled` : `apps.${m}.tools.${x.name}.enabled`),
        g[7] !== y.keyPath || g[8] !== y.kind
          ? ((l = { keyPath: y.keyPath, kind: y.kind }), (g[7] = y.keyPath), (g[8] = y.kind), (g[9] = l))
          : (l = g[9]))
      let w = l
      if (y.isUserEditable && null != v) {
        let e
        ;(g[10] !== k || g[11] !== w
          ? ((e = (0, t.jsx)(o.A, { ...f.configuredDisablementToolRecoveryUserConfig, values: { ...w, keyPath: k } })),
            (g[10] = k),
            (g[11] = w),
            (g[12] = e))
          : (e = g[12]),
          (r = e))
      } else if (v?.type === "project") {
        let e
        ;(g[13] !== w
          ? ((e = (0, t.jsx)(o.A, { ...f.configuredDisablementToolRecoveryProjectConfig, values: w })),
            (g[13] = w),
            (g[14] = e))
          : (e = g[14]),
          (r = e))
      } else {
        let e
        return (
          g[15] !== j
            ? ((e = (0, t.jsx)("div", { className: "mt-1 text-xs text-secondary", children: j })),
              (g[15] = j),
              (g[16] = e))
            : (e = g[16]),
          e
        )
      }
      return (
        g[17] !== j
          ? ((c = (0, t.jsx)(s.m.TriggerDecorator, {
              className: "mt-1 block w-fit text-start text-xs text-secondary",
              unstyled: !0,
              children: j,
            })),
            (g[17] = j),
            (g[18] = c))
          : (c = g[18]),
        g[19] !== r || g[20] !== c
          ? ((p = (0, t.jsx)(s.m, { openDelay: 0, content: r, children: c })), (g[19] = r), (g[20] = c), (g[21] = p))
          : (p = g[21]),
        p
      )
    }
    let f = (0, c.YK)({
      disabledByAdminTool: {
        id: "skills.appsPage.toolsDialog.disabledByAdminTool",
        defaultMessage: "Disabled by admin",
      },
      configuredDisablementToolSource: {
        id: "skills.appsPage.toolsDialog.configuredDisablementToolSource",
        defaultMessage: `{source, select,
      project {Disabled by project settings}
      user {Disabled by your settings}
      enterpriseManaged {Disabled by your organization}
      mdm {Disabled by device management}
      system {Disabled by system configuration}
      sessionFlags {Disabled by session configuration}
      legacyManagedConfigTomlFromFile {Disabled by your administrator}
      legacyManagedConfigTomlFromMdm {Disabled by device management}
      other {Disabled by configuration}
    }`,
      },
      configuredDisablementToolRecoveryUserConfig: {
        id: "skills.appsPage.toolsDialog.configuredDisablementToolRecoveryUserConfig",
        defaultMessage:
          "Set {keyPath} to true in your user config.toml to enable this {kind, select, app {app} other {tool}}",
      },
      configuredDisablementToolRecoveryProjectConfig: {
        id: "skills.appsPage.toolsDialog.configuredDisablementToolRecoveryProjectConfig",
        defaultMessage:
          "Set {keyPath} to true in this project\u2019s config.toml to enable this {kind, select, app {app} other {tool}}",
      },
      unavailableTool: { id: "skills.appsPage.toolsDialog.unavailableTool", defaultMessage: "Unavailable" },
    })
  },
  ABMA(e, n, l) {
    var t = l("alUj"),
      i = l("niyd")
    l.d(
      n,
      {},
      {
        y: function (e) {
          let n,
            l = (0, i.c)(3),
            { ariaLabel: s, icon: a } = e
          return (
            l[0] !== s || l[1] !== a
              ? ((n = (0, t.jsx)("span", {
                  role: "img",
                  "aria-label": s,
                  className: "flex h-7 w-7 items-center justify-center rounded-md text-codex-description",
                  children: a,
                })),
                (l[0] = s),
                (l[1] = a),
                (l[2] = n))
              : (n = l[2]),
            n
          )
        },
      },
    )
  },
  FAPe(e, n, l) {
    let t = (0, l("xvF4").a)({
      name: "plugin-light-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 2.574219, y: 2.304688, width: 19.347351, height: 19.389648 },
        visualBounds: { x: 2.574219, y: 2.304688, width: 19.347351, height: 19.389648 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.574219, y: 2.304688, width: 19.347351, height: 19.389648 },
        center: { x: 12.247895, y: 11.999512 },
        insets: { top: 2.304688, right: 2.07843, bottom: 2.305664, left: 2.574219 },
        anchors: {
          frame: { x: 12, y: 12 },
          ink: { x: 12.247895, y: 11.999512 },
          foreground: { x: 12.247895, y: 11.999512 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M12.61875 2.30625c6.225 0 9.3 4.575 9.3 8.71875 0 1.7625-0.73125 3.54375-2.025 4.575-0.69375 0.54375-1.51875 0.8625-2.4 0.8625-0.7875 0-1.6125-0.24375-2.4375-0.75-0.80625 0.6375-1.78125 1.0875-2.83125 1.0875-0.975 0-1.9125-0.39375-2.7-1.2l-0.01875-0.01875-0.525-0.5625c-0.31875-0.31875-0.69375-0.73125-1.0125-1.06875-0.1875-0.1875-0.28125-0.43125-0.28125-0.69375 0-0.2625 0.09375-0.525 0.3-0.7125l0.3-0.28125-1.18125-1.2c-0.13125-0.15-0.20625-0.3375-0.20625-0.525 0-0.4125 0.3375-0.75 0.75-0.75 0.1875 0 0.39375 0.075 0.54375 0.225l1.1625 1.2 2.23125-2.1375-1.18125-1.2c-0.13125-0.15-0.20625-0.3375-0.20625-0.525 0-0.4125 0.3375-0.75 0.75-0.75 0.1875 0 0.39375 0.075 0.54375 0.225l1.1625 1.21875c0.31875-0.3 0.525-0.5625 0.99375-0.5625 0.2625 0 0.525 0.09375 0.73125 0.3l1.55625 1.65c0.76875 0.76875 1.125 1.66875 1.125 2.60625 0 0.9375-0.375 1.81875-0.91875 2.55 0.50625 0.2625 0.95625 0.375 1.35 0.375 0.54375 0 1.05-0.20625 1.4625-0.54375 0.88125-0.69375 1.4625-2.00625 1.4625-3.39375 0-3.4125-2.5125-7.21875-7.8-7.21875-4.40625 0-8.23125 3.375-8.53125 7.63125 0 0.20625-0.01875 0.4125-0.01875 0.6375 0 4.4625 3.3 8.11875 8.175 8.11875 1.95 0 3.8625-0.4875 5.2125-1.51875 0.13125-0.1125 0.3-0.15 0.45-0.15 0.4125 0 0.75 0.31875 0.75 0.73125 0 0.225-0.09375 0.45-0.28125 0.6-1.6875 1.3125-3.975 1.8375-6.13125 1.8375-5.775 0-9.675-4.3875-9.675-9.61875 0-0.24375 0.01875-0.50625 0.0375-0.75 0.35625-5.1 4.875-9.01875 10.0125-9.01875zM9.39375 13.275l1.18125 1.2375 0.0375 0.05625c0.50625 0.525 1.05 0.73125 1.6125 0.73125 0.075 0 0.13125 0 0.1875 0 0.6375-0.05625 1.35-0.39375 2.00625-1.03125 0.6-0.58125 1.14375-1.36875 1.14375-2.23125 0-0.525-0.20625-1.05-0.69375-1.575l-0.01875 0-1.21875-1.275-4.2375 4.0875z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    l.d(n, {}, { k: t })
  },
}
//# sourceMappingURL=823004.3c0f3061b0.js.map
