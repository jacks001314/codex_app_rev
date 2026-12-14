export const __rspack_esm_ids = [861793]
export const __webpack_modules__ = {
  l8Pf(e, t) {
    t.A = {
      PageTitlebarSingleRow: "PageTitlebarSingleRow-M8q4Ul",
      pageTitlebarSingleRow: "PageTitlebarSingleRow-M8q4Ul",
      PageContent: "PageContent-kBHDbu",
      pageContent: "PageContent-kBHDbu",
      PageDocument: "PageDocument-xcjcX8",
      pageDocument: "PageDocument-xcjcX8",
      PageSnapshotCover: "PageSnapshotCover-C_r466",
      pageSnapshotCover: "PageSnapshotCover-C_r466",
      PageReadingWidthMeasure: "PageReadingWidthMeasure-ssFuf9",
      pageReadingWidthMeasure: "PageReadingWidthMeasure-ssFuf9",
      PageDocumentCanvas: "PageDocumentCanvas-qNJLpk",
      pageDocumentCanvas: "PageDocumentCanvas-qNJLpk",
      PageDocumentGrid: "PageDocumentGrid-dPPMDP",
      pageDocumentGrid: "PageDocumentGrid-dPPMDP",
      PageDocumentEnd: "PageDocumentEnd-x1pPbt",
      pageDocumentEnd: "PageDocumentEnd-x1pPbt",
      PageDocumentTheme: "PageDocumentTheme-LGlBUd",
      pageDocumentTheme: "PageDocumentTheme-LGlBUd",
      PageImageLift: "PageImageLift-FIiTnL",
      pageImageLift: "PageImageLift-FIiTnL",
      PageImageLiftCrop: "PageImageLiftCrop-oM_1oS",
      pageImageLiftCrop: "PageImageLiftCrop-oM_1oS",
      PageCommentBody: "PageCommentBody-vWezwu",
      pageCommentBody: "PageCommentBody-vWezwu",
      PageCommentMentions: "PageCommentMentions-hNyDwq",
      pageCommentMentions: "PageCommentMentions-hNyDwq",
      PagePreview: "PagePreview-AZACCm",
      pagePreview: "PagePreview-AZACCm",
      PageThumbnail: "PageThumbnail-xJOX0t",
      pageThumbnail: "PageThumbnail-xJOX0t",
      PageTemplateThumbnail: "PageTemplateThumbnail-vNCuLD",
      pageTemplateThumbnail: "PageTemplateThumbnail-vNCuLD",
      PageTitle: "PageTitle-zNq5aq",
      pageTitle: "PageTitle-zNq5aq",
      PageTitleSelection: "PageTitleSelection-SwdJq8",
      pageTitleSelection: "PageTitleSelection-SwdJq8",
      "page-caret-blink": "page-caret-blink-q7Tadf",
      pageCaretBlink: "page-caret-blink-q7Tadf",
      PageTableFadeLeft: "PageTableFadeLeft-WeE9pg",
      pageTableFadeLeft: "PageTableFadeLeft-WeE9pg",
      PageTableFadeRight: "PageTableFadeRight-WbNNy_",
      pageTableFadeRight: "PageTableFadeRight-WbNNy_",
      PrintRoot: "PrintRoot-o2LDio",
      printRoot: "PrintRoot-o2LDio",
      PrintDocument: "PrintDocument-hzBPk2",
      printDocument: "PrintDocument-hzBPk2",
      PageFocusMode: "PageFocusMode-bpeef5",
      pageFocusMode: "PageFocusMode-bpeef5",
    }
  },
  dIDc(e, t) {
    t.A = { match: "match-z3yytq" }
  },
  fDIZ(e, t, n) {
    let a = (0, n("AApV").createContext)(null)
    n.d(t, {}, { H: a })
  },
  AKr5(e, t, n) {
    n.d(
      t,
      {},
      {
        _: function (e) {
          let t = e?.matches("[data-codex-composer-request]") ? e : e?.querySelector("[data-codex-composer-request]")
          if (null == t) return null
          for (let e of t.querySelectorAll("[tabindex], input:not([type=hidden]), textarea, select, button"))
            if (
              !e.matches(":disabled, [aria-disabled=true]") &&
              null == e.closest("[hidden], [inert], [aria-hidden=true]")
            )
              return e
          return null
        },
      },
    )
  },
  n06F(e, t, n) {
    var a = n("alUj"),
      o = n("niyd"),
      l = n("ygO2"),
      i = n("bVeK")
    n.d(
      t,
      {},
      {
        n: function (e) {
          let t,
            n,
            r,
            c,
            s = (0, o.c)(7)
          return (
            s[0] !== e ? (({ children: t, ...n } = e), (s[0] = e), (s[1] = t), (s[2] = n)) : ((t = s[1]), (n = s[2])),
            s[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((r = (0, a.jsx)(i.uM3, {
                  className:
                    "shrink-0 text-tertiary motion-safe:group-hover/category:ltr:translate-x-0.5 motion-safe:group-hover/category:rtl:-translate-x-0.5",
                  "data-rtl-flip": "",
                })),
                (s[3] = r))
              : (r = s[3]),
            s[4] !== t || s[5] !== n
              ? ((c = (0, a.jsxs)(l.z, {
                  ...n,
                  className: "group/category",
                  color: "ghostMuted",
                  size: "inline",
                  children: [t, r],
                })),
                (s[4] = t),
                (s[5] = n),
                (s[6] = c))
              : (c = s[6]),
            c
          )
        },
      },
    )
  },
  JZmT(e, t, n) {
    var a = n("on57"),
      o = n("l8Pf")
    n.d(
      t,
      {},
      {
        $: function ({
          compact: e = !1,
          externalEditingControls: t = !1,
          headingOutside: n = !1,
          contentAlignment: l,
          fullWidth: i,
          padded: r,
          className: c,
        }) {
          let s = r ? i || t || void 0 : i
          return {
            "data-compact": e || void 0,
            "data-page-content-alignment": l,
            "data-native-controls": t || void 0,
            "data-page-full-width": s,
            className: (0, a.A)(
              o.A.PageContent,
              "@container grid",
              !e && !t && !s && "start" !== l && "[container-name:page-dil-badge-gutter]",
              e || n ? "gap-y-0" : "gap-y-6",
              e ? "ps-4 pe-4" : "ps-(--page-control-gutter) pe-(--page-control-gutter)",
              !e &&
                "in-data-[page-comments-docked]:pe-[clamp(0px,calc(100%_-_--spacing(80)),var(--page-control-gutter))]",
              t
                ? "[--page-control-gutter:--spacing(10)] [--page-document-end-space:--spacing(16)] [--color-background-text-selection:--alpha(var(--color-text)/20%)]"
                : "[--page-control-gutter:--spacing(14)] [--page-document-end-space:50cqh] in-[[data-page-responsive-comments]]:[--page-control-gutter:--spacing(12)]",
              !e &&
                "in-[[data-mobile-page-platform]]:[--page-control-gutter:--spacing(7)]! in-[[data-mobile-page-platform]]:ps-(--page-control-gutter)!",
              "start" === l && "w-full max-w-[var(--page-content-max-width,none)]",
              r ? (e || t ? "py-4" : n ? "pt-4 pb-panel" : "pt-10 pb-panel") : c,
            ),
          }
        },
      },
    )
  },
  xg5g(e, t, n) {
    n.d(t, { Z: () => c, m: () => s })
    var a = n("alUj"),
      o = n("niyd"),
      l = n("on57"),
      i = n("l8Pf")
    function r() {
      let e,
        t,
        n = (0, o.c)(2)
      return (
        n[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)("span", {
              className: i.A.PageReadingWidthMeasure,
              "data-page-comment-content-width": !0,
            })),
            (n[0] = e))
          : (e = n[0]),
        n[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsxs)("span", {
              "aria-hidden": !0,
              className: "invisible absolute size-0 overflow-clip",
              children: [
                e,
                (0, a.jsx)("span", {
                  className: "@container relative block [inline-size:max(100cqi,var(--page-default-reading-width))]",
                  children: (0, a.jsx)("span", {
                    className: (0, l.A)(i.A.PageReadingWidthMeasure, "max-w-0"),
                    "data-page-comment-minimum-width": !0,
                  }),
                }),
              ],
            })),
            (n[1] = t))
          : (t = n[1]),
        t
      )
    }
    function c(e) {
      let t,
        n,
        i,
        c,
        s,
        d = (0, o.c)(13),
        { heading: u, headingRef: p, messages: g, compact: m, children: f } = e
      d[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, a.jsx)(r, {})), (d[0] = t)) : (t = d[0])
      let h = m && "mb-4"
      return (
        d[1] !== h ? ((n = (0, l.A)("flex flex-col gap-2 empty:hidden", h)), (d[1] = h), (d[2] = n)) : (n = d[2]),
        d[3] !== g || d[4] !== n
          ? ((i = (0, a.jsx)("div", { className: n, children: g })), (d[3] = g), (d[4] = n), (d[5] = i))
          : (i = d[5]),
        d[6] !== u || d[7] !== p || d[8] !== i
          ? ((c = (0, a.jsxs)("div", {
              ref: p,
              className: "col-[reading] flex w-full max-w-(--page-reading-width) min-w-0 flex-col gap-6",
              "data-page-reading-column": !0,
              children: [t, i, u],
            })),
            (d[6] = u),
            (d[7] = p),
            (d[8] = i),
            (d[9] = c))
          : (c = d[9]),
        d[10] !== f || d[11] !== c
          ? ((s = (0, a.jsxs)(a.Fragment, { children: [c, f] })), (d[10] = f), (d[11] = c), (d[12] = s))
          : (s = d[12]),
        s
      )
    }
    function s(e) {
      let t,
        n,
        r = (0, o.c)(6),
        { externalEditingControls: c, ref: s } = e,
        d = c ? "h-16" : "h-[50cqh]"
      r[0] !== d ? ((t = (0, l.A)(i.A.PageDocumentEnd, d)), (r[0] = d), (r[1] = t)) : (t = r[1])
      let u = c || void 0
      return (
        r[2] !== s || r[3] !== t || r[4] !== u
          ? ((n = (0, a.jsx)("div", {
              "aria-hidden": !0,
              className: t,
              "data-native-controls": u,
              "data-page-document-end": !0,
              "data-page-document-trailing-space": !0,
              ref: s,
            })),
            (r[2] = s),
            (r[3] = t),
            (r[4] = u),
            (r[5] = n))
          : (n = r[5]),
        n
      )
    }
  },
  aWEZ(e, t, n) {
    function a(e, t) {
      let n = e.querySelector(`[data-page-attribution-sizer="${t}"]`),
        a = n?.firstElementChild
      if (!(a instanceof HTMLElement) || null == n) return null
      let o = a.offsetWidth
      return o > 0 && o <= n.clientWidth ? o : null
    }
    n.d(
      t,
      {},
      {
        CB: function (e, t) {
          let n = e.closest("[data-page-attribution-position]")
          if (null == n) return !1
          let a = e.getBoundingClientRect(),
            o = n.getBoundingClientRect(),
            l = t.getBoundingClientRect()
          if (
            !a.width ||
            !a.height ||
            a.left < Math.max(o.left, l.left) ||
            a.right > Math.min(o.right, l.right) ||
            a.top < l.top ||
            a.bottom > l.bottom
          )
            return !1
          for (let e of ["previousElementSibling", "nextElementSibling"])
            for (let t = n[e]; null != t; t = t[e]) {
              if (t.hasAttribute("hidden")) continue
              let n = t.querySelector("[data-page-attribution-name]")?.getBoundingClientRect()
              if (n?.height) {
                if ("nextElementSibling" === e ? n.top >= a.bottom + 2 : n.bottom + 2 <= a.top) break
                if (a.left < n.right && a.right > n.left && a.top < n.bottom + 2 && a.bottom + 2 > n.top) return !1
              }
            }
          return !0
        },
        H2: function (e, t, n = (e) => e.getBoundingClientRect()) {
          let a = e.matches("table")
            ? e.querySelector("tr")
            : e.querySelector(
                ':scope > hr, :scope > [data-page-agent-instructions="toggle"], :scope > [data-composer-code-block-toolbar] > [data-page-code-block-controls]',
              )
          if (null != a) return n(a)
          let o = "p, h1, h2, h3, h4, h5, h6, pre",
            l = e.matches(o) ? e : (e.querySelector(o) ?? e),
            i = n(l),
            r = l.ownerDocument.defaultView?.getComputedStyle(l),
            c = Number.parseFloat(r?.lineHeight ?? "") * t
          return DOMRect.fromRect({
            x: i.left,
            y: i.top + Number.parseFloat(r?.paddingTop ?? "0") * t,
            width: i.width,
            height: Number.isFinite(c) ? Math.min(i.height, c) : i.height,
          })
        },
        Hy: function (e, t) {
          let n = e.defaultView
          if (null == n) return
          let a =
              "getBoundingClientRect" in t
                ? t.getBoundingClientRect()
                : { x: t.clientX, y: t.clientY, width: 1, height: 1 },
            o = n.visualViewport,
            l = o?.width ?? n.innerWidth,
            i = o?.height ?? n.innerHeight,
            { x: r, y: c } = a
          if (null != o && (0 !== o.offsetLeft || 0 !== o.offsetTop)) {
            let t = e.documentElement.getBoundingClientRect()
            ;((r -= t.left + o.pageLeft), (c -= t.top + o.pageTop))
          }
          let { width: s, height: d } = a
          if (!(s <= 0) && !(d <= 0) && !(r >= l) && !(c >= i) && !(r + s <= 0) && !(c + d <= 0))
            return { x: r, y: c, width: s, height: d, viewportWidth: l }
        },
        LP: function (e = (e) => e.getBoundingClientRect()) {
          let t = new Map()
          return (n, a = e(n)) => {
            let o = n.ownerDocument.defaultView
            if (null == o) return null
            let l = Math.max(0, a.left),
              i = Math.min(o.innerWidth, a.right),
              r = Math.max(0, a.top),
              c = Math.min(o.innerHeight, a.bottom)
            if (i <= l || c <= r) return null
            for (let a = n.parentElement; null != a; a = a.parentElement) {
              let n = t.get(a)
              if (null == n) {
                let l = o.getComputedStyle(a),
                  i = /auto|scroll|hidden|clip/u.test(l.overflowX),
                  r = /auto|scroll|hidden|clip/u.test(l.overflowY)
                if (!i && !r) {
                  t.set(a, !1)
                  continue
                }
                let c = e(a),
                  s = a.offsetWidth,
                  d = s > 0 ? c.width / s : 1
                ;((n = {
                  x: i,
                  y: r,
                  rect: DOMRect.fromRect({
                    x: c.left + a.clientLeft * d,
                    y: c.top + a.clientTop * d,
                    width: a.clientWidth * d,
                    height: a.clientHeight * d,
                  }),
                }),
                  t.set(a, n))
              }
              !1 !== n &&
                (n.x && ((l = Math.max(l, n.rect.left)), (i = Math.min(i, n.rect.right))),
                n.y && ((r = Math.max(r, n.rect.top)), (c = Math.min(c, n.rect.bottom))))
            }
            return i > l && c > r ? DOMRect.fromRect({ x: l, y: r, width: i - l, height: c - r }) : null
          }
        },
        ZJ: function (e, t) {
          let n = e.defaultView
          if (null == n) return
          let a = n.visualViewport,
            { x: o, y: l } = t
          if (null != a && (0 !== a.offsetLeft || 0 !== a.offsetTop)) {
            let t = e.documentElement.getBoundingClientRect()
            ;((o -= t.left + a.pageLeft), (l -= t.top + a.pageTop))
          }
          return { x: o, y: l, width: t.width, height: t.height, viewportWidth: a?.width ?? n.innerWidth }
        },
        wS: function (e, t, n, a) {
          ;((e.hidden = null == t),
            null != t &&
              Object.assign(e.style, {
                left: `${(t.left - n.left) / a}px`,
                top: `${(t.top - n.top) / a}px`,
                width: `${t.width / a}px`,
                height: `${t.height / a}px`,
              }))
        },
        yi: function (e, t, n, o, l, i = (e) => e.getBoundingClientRect(), r = () => []) {
          let c = t.parentElement?.querySelector(":scope > [data-page-reading-column]"),
            s = t.closest("[data-page-document-scroll]")
          if (null == c || null == s) {
            ;(e.removeAttribute("data-page-attribution-fits"), e.removeAttribute("data-page-attribution-compact"))
            return
          }
          let d = (e) => (o ? -e.right : e.left),
            u = d(i(c)),
            p = i(s).left + s.clientLeft * l,
            g = o ? -(p + s.clientWidth * l) : p
          e.style.setProperty("--page-attribution-room", `${(u - g) / l}px`)
          let m = a(e, "full"),
            f = a(e, "compact"),
            h = e.clientWidth,
            y = t.querySelectorAll(
              ':is([data-page-block-layout="full-width"], [data-page-block-layout="flexible"][data-page-block-type="table"]) > [data-page-block-viewport] > :first-child',
            ),
            v = r(i),
            b = [],
            x = u
          for (let e of y) {
            let t = i(e)
            if (t.width <= 0) continue
            let n = d(t),
              a = e.parentElement
            if (e.matches("table") && null != a) {
              let e = d(i(a))
              n = a.parentElement?.dataset.pageBlockLayout === "full-width" ? e : Math.max(n, e)
            }
            n < u && (b.push({ start: n, top: t.top, bottom: t.bottom }), (x = Math.min(x, n)))
          }
          ;(e.style.setProperty("--page-attribution-hover-inset", `${(u - x) / l}px`),
            (e.style.insetInlineEnd = `${((o ? -n.left : n.right) - u) / l}px`))
          let w = 0
          for (let [e, { element: t, label: a, line: o, bottom: i }] of v.entries()) {
            if (null == o || 0 === o.height || null == i) {
              t.hidden = !0
              continue
            }
            for (; b[w]?.bottom <= o.top;) w++
            let r = b[w],
              c = r?.top < o.bottom ? r.start : u,
              s = (u - c) / l,
              d = h - s,
              p = null == m || m > d
            ;(t.toggleAttribute("data-page-attribution-compact", p), (t.hidden = s > 0 && p && (null == f || f > d)))
            let g = Math.max(i, v[e + 1]?.line?.top ?? i)
            for (let e = w; b[e]?.top < g; e++) {
              let t = b[e]
              if (t.start < c && t.top >= o.bottom) {
                g = t.top
                break
              }
            }
            let y = Math.max(o.bottom, Math.min(i, g))
            ;((t.style.top = `${(o.top - n.top) / l}px`),
              (t.style.marginInlineEnd = `${s}px`),
              (t.style.height = `${(y - o.top) / l}px`),
              t.style.setProperty("--page-attribution-hover-tail", `${Math.max(0, g - y) / l}px`),
              null != a && (a.style.height = `${o.height / l}px`))
          }
          let k = String(null != m || null != f)
          ;(e.toggleAttribute("data-page-attribution-compact", null == m && null != f),
            e.dataset.pageAttributionFits !== k && (e.dataset.pageAttributionFits = k))
        },
      },
    )
  },
  b7SN(e, t, n) {
    n.d(
      t,
      {},
      {
        C: function ({ clientX: e, bounds: t, edge: n, rtl: a, zoom: o, viewport: l }) {
          let i = Math.max(t.left, l?.left ?? t.left),
            r = Math.min(t.right, l?.right ?? t.right)
          return Math.abs(e - (("start" === n) !== a ? i : r)) <= 150 * o
        },
      },
    )
  },
  aK2P(e, t, n) {
    var a = n("alUj"),
      o = n("niyd"),
      l = n("on57"),
      i = n("AApV"),
      r = n("wD9O"),
      c = n("aAWW"),
      s = n("b7SN")
    n.d(
      t,
      {},
      {
        H: function (e) {
          let t,
            n,
            d,
            u,
            p,
            g,
            m,
            f = (0, o.c)(21),
            { children: h, className: y, anchorSelector: v, edge: b, active: x, revealOnHover: w } = e,
            k = void 0 === b ? "start" : b,
            P = void 0 !== w && w,
            j = (0, i.useRef)(null),
            [C, M] = (0, i.useState)(!1),
            A = (0, r.dz)()
          f[0] !== k || f[1] !== A
            ? ((t = (e, t) => {
                if (e.buttons > 0 || "touch" === e.pointerType) return
                let n = t.getBoundingClientRect()
                M(
                  e.clientY >= n.top &&
                    e.clientY <= n.bottom &&
                    (0, s.C)({
                      clientX: e.clientX,
                      bounds: n,
                      edge: k,
                      rtl: "rtl" === getComputedStyle(t).direction,
                      zoom: A,
                      viewport: t.closest("[data-page-block-viewport]")?.getBoundingClientRect(),
                    }),
                )
              }),
              (f[0] = k),
              (f[1] = A),
              (f[2] = t))
            : (t = f[2])
          let I = (0, i.useEffectEvent)(t)
          ;(f[3] !== v || f[4] !== I || f[5] !== P
            ? ((n = () => {
                if (P) return
                let e = j.current?.closest(v),
                  t =
                    e?.closest("[data-page-block-row], [data-page-edge-region]") ??
                    e?.closest("[data-page-reading-column]")?.parentElement ??
                    e
                if (null == e || null == t) return
                let n = (t) => I(t, e),
                  a = () => M(!1)
                return (
                  t.addEventListener("pointermove", n),
                  t.addEventListener("pointerleave", a),
                  () => {
                    ;(t.removeEventListener("pointermove", n), t.removeEventListener("pointerleave", a), a())
                  }
                )
              }),
              (f[3] = v),
              (f[4] = I),
              (f[5] = P),
              (f[6] = n))
            : (n = f[6]),
            f[7] !== v || f[8] !== P ? ((d = [v, P]), (f[7] = v), (f[8] = P), (f[9] = d)) : (d = f[9]),
            (0, i.useEffect)(n, d),
            f[10] !== C || f[11] !== P
              ? ((u = () => {
                  if (!C || P) return
                  let e = j.current?.ownerDocument,
                    t = () => {
                      ;(M(!1), (0, c.e)())
                    }
                  return (
                    e?.addEventListener("scroll", t, !0),
                    e?.addEventListener("visibilitychange", t),
                    e?.defaultView?.addEventListener("blur", t),
                    () => {
                      ;(e?.removeEventListener("scroll", t, !0),
                        e?.removeEventListener("visibilitychange", t),
                        e?.defaultView?.removeEventListener("blur", t))
                    }
                  )
                }),
                (p = [C, P]),
                (f[10] = C),
                (f[11] = P),
                (f[12] = u),
                (f[13] = p))
              : ((u = f[12]), (p = f[13])),
            (0, i.useEffect)(u, p))
          let E = P && "[:hover>&]:pointer-events-auto [:hover>&]:opacity-100"
          f[14] !== y || f[15] !== E
            ? ((g = (0, l.A)(
                "pointer-events-auto [@media(hover:hover)_and_(pointer:fine)]:pointer-events-none [@media(hover:hover)_and_(pointer:fine)]:opacity-0 data-visible:pointer-events-auto data-visible:opacity-100 data-menu-open:pointer-events-auto data-menu-open:opacity-100 focus-within:pointer-events-auto focus-within:opacity-100 [[data-state=open]>&]:pointer-events-auto [[data-state=open]>&]:opacity-100 [:focus-visible>&]:pointer-events-auto [:focus-visible>&]:opacity-100",
                E,
                y,
              )),
              (f[14] = y),
              (f[15] = E),
              (f[16] = g))
            : (g = f[16])
          let S = (!P && (C || (void 0 !== x && x))) || void 0
          return (
            f[17] !== h || f[18] !== g || f[19] !== S
              ? ((m = (0, a.jsx)("span", {
                  ref: j,
                  className: g,
                  "data-page-edge-controls": !0,
                  "data-visible": S,
                  children: h,
                })),
                (f[17] = h),
                (f[18] = g),
                (f[19] = S),
                (f[20] = m))
              : (m = f[20]),
            m
          )
        },
      },
    )
  },
  fAHU(e, t, n) {
    n.d(t, { Z: () => l })
    var a = n("alUj"),
      o = n("niyd")
    function l(e) {
      let t,
        n,
        l = (0, o.c)(5),
        { children: i, rootSpaceId: r } = e
      return (
        l[0] !== r ? ((t = null), (l[0] = r), (l[1] = t)) : (t = l[1]),
        l[2] !== i || l[3] !== t
          ? ((n = (0, a.jsxs)("div", { className: "flex min-w-0 flex-col gap-2", children: [i, t] })),
            (l[2] = i),
            (l[3] = t),
            (l[4] = n))
          : (n = l[4]),
        n
      )
    }
    ;(n("fo2r"), n("hlkZ"), n("oyQi"), n("Ko17"), n("nvO1"), n("iycc"))
  },
  i9us(e, t, n) {
    var a = n("alUj"),
      o = n("niyd"),
      l = n("RqCy"),
      i = n("x0RC"),
      r = n("LPKZ"),
      c = n.n(r),
      s = n("fo2r"),
      d = n("PGrW"),
      u = n("VsZQ"),
      p = n("Nw2O"),
      g = n("osar"),
      m = n("jqSg"),
      f = n("Z4o7"),
      h = n("ygO2"),
      y = n("HOLv"),
      v = n("bVeK"),
      b = n("t2L9"),
      x = n("Z2JT"),
      w = n("NRR1"),
      k = n("gcWI"),
      P = n("GAcX"),
      j = n("hlkZ"),
      C = n("Rfqs"),
      M = n("JtEZ"),
      A = n("tSEg"),
      I = n("qixt"),
      E = n("El6m"),
      S = n("eviP")
    let T = (0, s.i1)(
      A.GD,
      (e, { get: t, scope: n }) =>
        t(S.q)?.getSession(n)?.conversationId != null || (null != e && t(M.Dh, { accountId: t(w.DO), pageId: e })),
    )
    function D() {
      return null
    }
    function L(e) {
      let t,
        n,
        l = (0, o.c)(6),
        { pageId: i } = e,
        r = (0, u.A)(),
        c = (0, s.Ul)(I.e2),
        d = (0, s._U)(c ? null : T, i),
        p = c ? "work" : "codex",
        g = d ?? !1
      return (
        l[0] !== r || l[1] !== p || l[2] !== g
          ? ((t = (0, m.wd)(r, p, { isFollowUp: g })), (l[0] = r), (l[1] = p), (l[2] = g), (l[3] = t))
          : (t = l[3]),
        l[4] !== t ? ((n = (0, a.jsx)(a.Fragment, { children: t })), (l[4] = t), (l[5] = n)) : (n = l[5]),
        n
      )
    }
    n.d(
      t,
      {},
      {
        O: function (e) {
          let t,
            n,
            r = (0, o.c)(5),
            { pageId: u } = e,
            m = (0, s.Ul)(w.DO)
          ;((0, s._U)(j.m4, u ?? null),
            r[0] !== m || r[1] !== u
              ? ((t = { accountId: m, pageId: u }), (r[0] = m), (r[1] = u), (r[2] = t))
              : (t = r[2]))
          let M = (0, s._U)(k._t, t),
            A = (0, s.Ul)(P.MS),
            I = (0, s.Ul)(x.EI),
            S = (0, s.Ul)(null)
          return (0, d.No)((0, l.WT)(null != u ? C.lc : null, u ?? "")) || null != S || I || M || null != A
            ? null
            : (r[3] !== u
                ? ((n = (0, a.jsx)("div", {
                    inert: !0,
                    "aria-hidden": !0,
                    children: (0, a.jsx)(E.CW, {
                      value: "expanded",
                      children: (0, a.jsx)(b.$, {
                        isMinimized: !1,
                        onMinimizedChange: c(),
                        presentation: "compact",
                        renderTranscript: D,
                        showHeader: !1,
                        title: "",
                        renderComposer: () =>
                          (0, a.jsx)(g.r, {
                            inert: !0,
                            layout: "single-line",
                            children: (0, a.jsx)(g.r.Body, {
                              layout: "single-line",
                              children: (0, a.jsx)(g.r.AdaptiveFooter, {
                                layout: "single-line",
                                leadingControls: (0, a.jsx)(h.$, {
                                  disabled: !0,
                                  color: "ghost",
                                  size: "composer",
                                  children: (0, a.jsx)(v.xFs, {}),
                                }),
                                input: (0, a.jsx)(g.r.Input, {
                                  layout: "single-line",
                                  children: (0, a.jsx)(p.U, {
                                    singleLine: !0,
                                    children: (0, a.jsxs)("div", {
                                      className: "truncate text-secondary select-none",
                                      children: [
                                        (0, a.jsx)(a.Fragment, { children: (0, a.jsx)(L, { pageId: u }) }),
                                        null,
                                      ],
                                    }),
                                  }),
                                }),
                                trailingControls: (0, a.jsxs)(g.r.FooterActions, {
                                  children: [
                                    (0, a.jsx)(h.$, {
                                      disabled: !0,
                                      color: "ghost",
                                      size: "composer",
                                      children: (0, a.jsx)(v.l0Y, {}),
                                    }),
                                    (0, a.jsx)(h.$, {
                                      disabled: !0,
                                      color: "ghost",
                                      size: "composer",
                                      children: (0, a.jsx)(y.I, { asset: i.y }),
                                    }),
                                    (0, a.jsx)(h.$, {
                                      disabled: !0,
                                      color: "ghost",
                                      size: "composer",
                                      children: (0, a.jsx)(f.C, {}),
                                    }),
                                  ],
                                }),
                              }),
                            }),
                          }),
                      }),
                    }),
                  })),
                  (r[3] = u),
                  (r[4] = n))
                : (n = r[4]),
              n)
        },
      },
    )
  },
  Tima(e, t, n) {
    n.d(t, { DV: () => y, VI: () => b, eo: () => x })
    var a = n("alUj"),
      o = n("niyd"),
      l = n("nucZ"),
      i = n("CJrD"),
      r = n("AApV"),
      c = n("VsZQ"),
      s = n("To5n"),
      d = n("X3K1"),
      u = n("zOE4"),
      p = n("PC7y"),
      g = n("RxZZ"),
      m = n("xg5g"),
      f = n("JZmT")
    function h(e, t, n) {
      if (
        !(t instanceof Element) ||
        t.closest("[data-page-document-viewport]") !== e.closest("[data-page-document-viewport]")
      )
        return !1
      if (null != t.closest("[data-page-document-trailing-space]")) return !0
      if (!t.contains(e)) return !1
      let a = e.getBoundingClientRect()
      return a.height > 0 && n >= a.bottom
    }
    function y(e) {
      let t,
        n,
        l,
        r,
        c,
        s,
        d,
        u,
        p = (0, o.c)(17)
      ;(p[0] !== e
        ? (({ heading: n, messages: r, headingRef: l, children: t, ...c } = e),
          (p[0] = e),
          (p[1] = t),
          (p[2] = n),
          (p[3] = l),
          (p[4] = r),
          (p[5] = c))
        : ((t = p[1]), (n = p[2]), (l = p[3]), (r = p[4]), (c = p[5])),
        p[6] === Symbol.for("react.memo_cache_sentinel") ? ((s = (0, i.q)()), (p[6] = s)) : (s = p[6]))
      let f = (0, g.iK)(s.fullWidth)
      return (
        p[7] !== t || p[8] !== n || p[9] !== l || p[10] !== r || p[11] !== c.compact
          ? ((d = (0, a.jsx)(m.Z, { compact: c.compact, messages: r, heading: n, headingRef: l, children: t })),
            (p[7] = t),
            (p[8] = n),
            (p[9] = l),
            (p[10] = r),
            (p[11] = c.compact),
            (p[12] = d))
          : (d = p[12]),
        p[13] !== f || p[14] !== c || p[15] !== d
          ? ((u = (0, a.jsx)(v, { ...c, padded: !0, "data-page-full-width": f, children: d })),
            (p[13] = f),
            (p[14] = c),
            (p[15] = d),
            (p[16] = u))
          : (u = p[16]),
        u
      )
    }
    function v(e) {
      let t,
        n,
        i,
        r,
        c = (0, o.c)(8)
      if (c[0] !== e) {
        let {
          as: a,
          padded: o,
          compact: r,
          contentAlignment: s,
          externalEditingControls: d,
          headingOutside: u,
          className: p,
          ...g
        } = e
        ;((t = "section" === (void 0 === a ? "div" : a) ? l.P.section : l.P.div),
          (n = g),
          (i = (0, f.$)({
            padded: o,
            compact: r,
            externalEditingControls: d,
            headingOutside: u,
            contentAlignment: s,
            fullWidth: g["data-page-full-width"],
            className: p,
          })),
          (c[0] = e),
          (c[1] = t),
          (c[2] = n),
          (c[3] = i))
      } else ((t = c[1]), (n = c[2]), (i = c[3]))
      return (
        c[4] !== t || c[5] !== n || c[6] !== i
          ? ((r = (0, a.jsx)(t, { ...n, ...i })), (c[4] = t), (c[5] = n), (c[6] = i), (c[7] = r))
          : (r = c[7]),
        r
      )
    }
    function b(e) {
      let t,
        n,
        l,
        i,
        g = (0, o.c)(10),
        { pageId: m } = e,
        f = (0, c.A)(),
        h = (0, r.useContext)(s.di)?.location
      g[0] !== h ? ((t = (0, p.QZ)(h)), (g[0] = h), (g[1] = t)) : (t = g[1])
      let y = t === m
      return (
        g[2] !== f
          ? ((n = f.formatMessage({ id: "codex.space.page.contentLoading", defaultMessage: "Loading page content" })),
            (g[2] = f),
            (g[3] = n))
          : (n = g[3]),
        g[4] !== y || g[5] !== m
          ? ((l = y
              ? (0, a.jsx)(u.LoadingPage, { fillParent: !0, routeFallback: !0 })
              : (0, a.jsx)(d.P, { seed: m, size: "md", variant: "chatgpt-project" })),
            (g[4] = y),
            (g[5] = m),
            (g[6] = l))
          : (l = g[6]),
        g[7] !== n || g[8] !== l
          ? ((i = (0, a.jsx)("div", {
              className: "col-[reading] w-full max-w-(--page-reading-width) min-w-0",
              "aria-label": n,
              role: "status",
              children: l,
            })),
            (g[7] = n),
            (g[8] = l),
            (g[9] = i))
          : (i = g[9]),
        i
      )
    }
    function x(e) {
      let t,
        n,
        l,
        i = (0, o.c)(7),
        { editor: c, externalEditingControls: s, onTouch: d } = e,
        u = void 0 !== s && s,
        p = (0, r.useRef)(null),
        g = (0, r.useEffectEvent)(d)
      return (
        i[0] !== c || i[1] !== g
          ? ((t = () => {
              let e = p.current?.closest("[data-page-document-viewport]")
              if (null != e && null != c)
                return (function (e, t, n) {
                  let a = new AbortController(),
                    { signal: o } = a,
                    l = null,
                    i = () => {
                      l = null
                    }
                  return (
                    e.addEventListener(
                      "pointerdown",
                      (e) => {
                        l = e.isPrimary && "touch" === e.pointerType && h(t, e.target, e.clientY) ? e : null
                      },
                      { signal: o },
                    ),
                    e.addEventListener(
                      "pointerup",
                      (e) => {
                        null != l &&
                          (e.pointerId !== l.pointerId ||
                            e.timeStamp - l.timeStamp >= 350 ||
                            Math.hypot(e.clientX - l.clientX, e.clientY - l.clientY) > 8) &&
                          i()
                      },
                      { signal: o },
                    ),
                    e.addEventListener("pointercancel", i, { signal: o }),
                    e.addEventListener("contextmenu", i, { signal: o }),
                    e.addEventListener(
                      "click",
                      (e) => {
                        let a = l?.clientY
                        ;(i(), null != a && !e.defaultPrevented && h(t, e.target, a) && n())
                      },
                      { signal: o },
                    ),
                    () => a.abort()
                  )
                })(e, c, g)
            }),
            (i[0] = c),
            (i[1] = g),
            (i[2] = t))
          : (t = i[2]),
        i[3] !== c ? ((n = [c]), (i[3] = c), (i[4] = n)) : (n = i[4]),
        (0, r.useEffect)(t, n),
        i[5] !== u
          ? ((l = (0, a.jsx)(m.m, { ref: p, externalEditingControls: u })), (i[5] = u), (i[6] = l))
          : (l = i[6]),
        l
      )
    }
  },
  O7mt(e, t, n) {
    let a = [
      ["<->", "\u2194"],
      ["<=>", "\u21D4"],
      ["<-", "\u2190"],
      ["->", "\u2192"],
      ["=>", "\u21D2"],
      ["<=", "\u2264"],
      [">=", "\u2265"],
      ["!=", "\u2260"],
      ["+/-", "\xb1"],
      ["--", "\u2014"],
      ["...", "\u2026"],
    ]
    function o(e, t) {
      let n = t
      for (; n > 0 && "\\" === e[n - 1];) n -= 1
      return (t - n) % 2 == 1
    }
    n.d(
      t,
      {},
      {
        $: function (e, t, n, a) {
          let l
          if (o(e, n) || (e.includes("](") && e.lastIndexOf("](") > e.lastIndexOf(")"))) return !0
          if ('"' !== t) {
            let n = e + t
            if (/https?:\/\/|www\./i.test(n)) {
              let e = /(?:^|[\s"\u201c\u201d])([^\s"\u201c\u201d]*)$/.exec(n)?.[1]
              if (null != e && /https?:\/\/|www\./i.test(e)) return !0
            }
          }
          if (!e.includes("`")) return !1
          let i = a?.parent.type.schema.marks.code,
            r = e
          if (null != a && null != i) {
            let t = [],
              n = 0
            ;(a.parent.nodesBetween(0, e.length, (a, o) => {
              if (null == i.isInSet(a.marks)) return
              let l = Math.min(e.length, o + a.nodeSize)
              return (t.push(e.slice(n, o), e.slice(o, l).replace(/`/g, " ")), (n = l), !1)
            }),
              n > 0 && (r = t.join("") + e.slice(n)))
          }
          for (let e of r.matchAll(/`+/g)) l === e[0] ? (l = void 0) : null != l || o(r, e.index) || (l = e[0])
          return null != l
        },
        l: function (e, t, n) {
          if ('"' === t || "'" === t)
            return {
              shortcut: t,
              glyph: ('"' === t ? "\u201C\u201D" : "\u2018\u2019")[
                +!(0 === e.length || /[\s{[(<'"\u2018\u201c]/.test(e.slice(-1)))
              ],
              from: e.length,
              continuation: !1,
            }
          if (1 !== t.length || !".=>-".includes(t)) return
          let o = ">" === t && (("<-" === n && e.endsWith("\u2190")) || ("<=" === n && e.endsWith("\u2264"))),
            l = (o ? n : e.slice(-2)) + t,
            i = a.find(([e]) => l.endsWith(e))
          return null == i
            ? void 0
            : { shortcut: i[0], glyph: i[1], from: e.length - (o ? 1 : i[0].length - 1), continuation: o }
        },
      },
    )
  },
  Jif0(e, t, n) {
    var a = n("alUj"),
      o = n("niyd"),
      l = n("on57"),
      i = n("CJrD"),
      r = n("AApV"),
      c = n("VsZQ"),
      s = n("NnV7"),
      d = n("RxZZ"),
      u = n("HgLj"),
      p = n("O7mt"),
      g = n("l8Pf")
    n.d(
      t,
      {},
      {
        G: function (e) {
          let t,
            n,
            m,
            f,
            h,
            y,
            v,
            b,
            x,
            w,
            k = (0, o.c)(30),
            { placeholder: P, onHistory: j, ...C } = e,
            M = (0, c.A)()
          k[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, i.q)()), (k[0] = t)) : (t = k[0])
          let A = (0, d.iK)(t.smartPunctuationEnabled),
            I = (0, r.useRef)(void 0),
            E = (0, r.useRef)(!1),
            S = (0, r.useRef)(!1),
            T = (0, u.P)(C.ref, (e) => {
              if (null == e || null == j) return
              let t = (e) => {
                !e.defaultPrevented &&
                  !e.isComposing &&
                  !S.current &&
                  ("historyUndo" === e.inputType || "historyRedo" === e.inputType) &&
                  j("historyUndo" === e.inputType ? "undo" : "redo") &&
                  e.preventDefault()
              }
              return (e.addEventListener("beforeinput", t), () => e.removeEventListener("beforeinput", t))
            }),
            D = null != P && "placeholder:text-current"
          return (
            k[1] !== D
              ? ((n = (0, l.A)(
                  g.A.PageTitle,
                  "relative block field-sizing-content w-full min-w-0 resize-none overflow-hidden border-none bg-transparent font-semibold break-words text-default outline-none",
                  D,
                )),
                (k[1] = D),
                (k[2] = n))
              : (n = k[2]),
            k[3] !== M || k[4] !== C
              ? ((m =
                  C["aria-label"] ??
                  M.formatMessage({ id: "codex.space.page.titleLabel", defaultMessage: "Page title" })),
                (k[3] = M),
                (k[4] = C),
                (k[5] = m))
              : (m = k[5]),
            k[6] !== M || k[7] !== P
              ? ((f = P ?? M.formatMessage(s.cl.untitled)), (k[6] = M), (k[7] = P), (k[8] = f))
              : (f = k[8]),
            k[9] !== C.onPaste
              ? ((h = (e) => {
                  ;((I.current = void 0),
                    (function (e, t, n) {
                      n.current = !0
                      try {
                        t?.(e)
                      } finally {
                        n.current = !1
                      }
                    })(e, C.onPaste, E))
                }),
                (k[9] = C.onPaste),
                (k[10] = h))
              : (h = k[10]),
            k[11] !== C
              ? ((y = (e) => {
                  C.onKeyDown?.(e)
                  let t = e.currentTarget,
                    n = I.current
                  "Backspace" === e.key &&
                    !e.defaultPrevented &&
                    !e.nativeEvent.isComposing &&
                    !e.altKey &&
                    !e.ctrlKey &&
                    !e.metaKey &&
                    !e.shiftKey &&
                    !t.disabled &&
                    !t.readOnly &&
                    null != n &&
                    t.value === n.value &&
                    t.selectionStart === n.caret &&
                    t.selectionEnd === n.caret &&
                    (function (e, t) {
                      t.current = !0
                      try {
                        return e.ownerDocument.execCommand("undo")
                      } finally {
                        t.current = !1
                      }
                    })(t, S) &&
                    e.preventDefault()
                }),
                (v = (e) => {
                  let t = e.currentTarget,
                    n = I.current
                  ;(null != n &&
                    (t.value !== n.value || t.selectionStart !== n.caret || t.selectionEnd !== n.caret) &&
                    (I.current = void 0),
                    C.onSelect?.(e))
                }),
                (k[11] = C),
                (k[12] = y),
                (k[13] = v))
              : ((y = k[12]), (v = k[13])),
            k[14] !== C || k[15] !== A
              ? ((b = (e) => {
                  C.onInput?.(e)
                  let t = e.currentTarget,
                    n = e.nativeEvent,
                    a = I.current
                  if (n instanceof InputEvent && null != a) {
                    if (
                      "historyUndo" === n.inputType &&
                      t.value === a.value.slice(0, a.caret - 1) + a.shortcut + a.value.slice(a.caret)
                    )
                      return void t.setSelectionRange(t.selectionEnd, t.selectionEnd)
                    if ("historyRedo" === n.inputType && t.value === a.value) return
                  }
                  if (
                    ((I.current = void 0),
                    E.current ||
                      !A ||
                      t.disabled ||
                      t.readOnly ||
                      !(n instanceof InputEvent) ||
                      n.isComposing ||
                      "insertText" !== n.inputType ||
                      n.data?.length !== 1 ||
                      !"\"'.=>-".includes(n.data) ||
                      t.selectionStart !== t.selectionEnd)
                  )
                    return
                  let o = n.data,
                    l = t.value,
                    i = t.selectionStart,
                    r = l.slice(0, i - o.length),
                    c = (0, p.l)(r, o, a?.caret === i - 1 && a.value === r + l.slice(i) ? a.shortcut : void 0)
                  null == c ||
                    (0, p.$)(r, o, c.from) ||
                    queueMicrotask(() => {
                      if (
                        t.ownerDocument.activeElement === t &&
                        !t.disabled &&
                        !t.readOnly &&
                        t.value === l &&
                        t.selectionStart === i &&
                        t.selectionEnd === i
                      ) {
                        if ((t.setSelectionRange(c.from, i), c.continuation)) {
                          if (
                            !t.ownerDocument.execCommand("insertText", !1, c.shortcut) ||
                            t.value !== l.slice(0, c.from) + c.shortcut + l.slice(i)
                          )
                            return
                          t.setSelectionRange(c.from, c.from + c.shortcut.length)
                        }
                        t.ownerDocument.execCommand("insertText", !1, c.glyph) &&
                          (I.current = { value: t.value, caret: t.selectionStart, shortcut: c.shortcut })
                      }
                    })
                }),
                (k[14] = C),
                (k[15] = A),
                (k[16] = b))
              : (b = k[16]),
            k[17] !== C
              ? ((x = (e) => {
                  ;((I.current = void 0), C.onBlur?.(e))
                }),
                (k[17] = C),
                (k[18] = x))
              : (x = k[18]),
            k[19] !== C ||
            k[20] !== b ||
            k[21] !== x ||
            k[22] !== T ||
            k[23] !== n ||
            k[24] !== m ||
            k[25] !== f ||
            k[26] !== h ||
            k[27] !== y ||
            k[28] !== v
              ? ((w = (0, a.jsx)("textarea", {
                  ...C,
                  ref: T,
                  className: n,
                  "aria-label": m,
                  "aria-multiline": !1,
                  placeholder: f,
                  rows: 1,
                  onPaste: h,
                  onKeyDown: y,
                  onSelect: v,
                  onInput: b,
                  onBlur: x,
                })),
                (k[19] = C),
                (k[20] = b),
                (k[21] = x),
                (k[22] = T),
                (k[23] = n),
                (k[24] = m),
                (k[25] = f),
                (k[26] = h),
                (k[27] = y),
                (k[28] = v),
                (k[29] = w))
              : (w = k[29]),
            w
          )
        },
      },
    )
  },
  fQMn(e, t, n) {
    n.d(t, { S: () => A })
    var a = n("alUj"),
      o = n("niyd"),
      l = n("JyQW"),
      i = n("on57"),
      r = n("fo2r"),
      c = n("AApV"),
      s = n("VsZQ"),
      d = n("ygO2"),
      u = n("fUne")
    n("HOLv")
    var p = n("bVeK"),
      g = n("nzx4"),
      m = n("ibLK"),
      f = n("vADh"),
      h = n("SVco"),
      y = n("FR8U"),
      v = n("VAbi"),
      b = n("TnSu"),
      x = n("qlvd"),
      w = n("aWEZ"),
      k = n("aK2P"),
      P = n("TwSq"),
      j = n("dIDc")
    function C(e) {
      let t,
        n,
        l = (0, o.c)(11),
        { children: i, emoji: c, findContextId: s } = e,
        d = (0, r.Ul)(P.IC),
        u = (0, r.Ul)(P.jO)
      if (l[0] !== u?.id || l[1] !== c || l[2] !== s || l[3] !== d) {
        let e =
          d?.contextId === s
            ? d?.matches.filter((e) => {
                let { location: t } = e
                return "page" === t.domain && "title" === t.target && t.from < c.length && t.to > 0
              })
            : void 0
        ;((t =
          e?.find((e) => {
            let { id: t } = e
            return t === u?.id
          }) ?? e?.[0]),
          (l[0] = u?.id),
          (l[1] = c),
          (l[2] = s),
          (l[3] = d),
          (l[4] = t))
      } else t = l[4]
      let p = t
      if (p?.location.domain !== "page") {
        let e
        return (l[5] !== i ? ((e = (0, a.jsx)(a.Fragment, { children: i })), (l[5] = i), (l[6] = e)) : (e = l[6]), e)
      }
      let g = u?.id === p.id ? "" : void 0
      return (
        l[7] !== i || l[8] !== p.location.from || l[9] !== g
          ? ((n = (0, a.jsx)("mark", {
              className: `${j.A.match} inline-flex rounded-2xs text-inherit`,
              "data-active": g,
              "data-page-find-match": !0,
              "data-page-find-title-match": p.location.from,
              children: i,
            })),
            (l[7] = i),
            (l[8] = p.location.from),
            (l[9] = g),
            (l[10] = n))
          : (n = l[10]),
        n
      )
    }
    var M = n("l8Pf")
    function A(e) {
      let t,
        n,
        P,
        j,
        A,
        D,
        L,
        R,
        N,
        _,
        O,
        W,
        q,
        z,
        B,
        U,
        F,
        K,
        $,
        Z = (0, o.c)(92),
        H = (0, s.A)(),
        [G, V] = (0, c.useState)(!1),
        Y = (0, c.useRef)(null),
        J = (0, c.useRef)(null),
        X = (0, m.U)("(max-width: 767px)")
      Z[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = () => V(!1)), (Z[0] = t)) : (t = Z[0])
      let Q = t,
        { symbol: ee, disabled: et, space: en, spaceTheme: ea } = e,
        eo = X && !en,
        el = (0, r._U)(f.B, {
          documentType: en ? void 0 : e.documentType,
          namespace: en ? null : e.namespace,
          surface: "editor",
        })?.[32],
        ei = en && null == ee && null != ea && "" !== ea,
        er = (null != ee && "none" !== ee.kind) || ei || null != el,
        ec = !er && !en,
        es = ec && (X || e.externalEditingControls || null != e.openNativePicker),
        ed = e.externalEditingControls && en && !er && !e.hasUnsupportedLegacyAppearance
      if (
        (Z[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = () => () => {
              ;(J.current?.abort(), (J.current = null))
            }),
            (Z[1] = n))
          : (n = Z[1]),
        Z[2] !== et || Z[3] !== ed ? ((P = [ed, et]), (Z[2] = et), (Z[3] = ed), (Z[4] = P)) : (P = Z[4]),
        (0, c.useLayoutEffect)(n, P),
        (et || ed) && G && Q(),
        ed)
      )
        return null
      Z[5] !== es || Z[6] !== H
        ? ((j = es
            ? H.formatMessage({ id: "codex.space.page.symbol.add", defaultMessage: "Add icon" })
            : H.formatMessage({ id: "codex.space.page.symbol.change", defaultMessage: "Change icon" })),
          (Z[5] = es),
          (Z[6] = H),
          (Z[7] = j))
        : (j = Z[7])
      let eu = j
      Z[8] !== el || Z[9] !== es || Z[10] !== ec
        ? ((A = null == el ? (0, a.jsx)(T, { desktopPage: ec && !es }) : (0, a.jsx)(el, {})),
          (Z[8] = el),
          (Z[9] = es),
          (Z[10] = ec),
          (Z[11] = A))
        : (A = Z[11])
      let ep = A,
        eg = ep
      if (ee?.kind === "emoji") {
        let e
        ;(Z[12] !== ee.value
          ? ((e = (0, a.jsx)("span", {
              className: "flex size-full items-center",
              children: (0, a.jsx)(b.f, { emoji: ee.value, size: "large" }),
            })),
            (Z[12] = ee.value),
            (Z[13] = e))
          : (e = Z[13]),
          (eg = e))
      } else if (ee?.kind === "icon" || ei) {
        let e,
          t,
          n = ee?.kind === "icon" ? ee.color : ea
        Z[14] !== ep || Z[15] !== en
          ? ((e = en ? (0, a.jsx)(p.HJl, { className: "size-12" }) : ep), (Z[14] = ep), (Z[15] = en), (Z[16] = e))
          : (e = Z[16])
        let o = ee?.kind === "icon" ? ee.value : null
        ;(Z[17] !== n || Z[18] !== e || Z[19] !== o
          ? ((t = (0, a.jsx)("span", {
              className: "flex size-full items-center",
              children: (0, a.jsx)(y.i, { className: "size-12", color: n, defaultIcon: e, icon: o }),
            })),
            (Z[17] = n),
            (Z[18] = e),
            (Z[19] = o),
            (Z[20] = t))
          : (t = Z[20]),
          (eg = t))
      }
      if (null != e.legacyEmoji) {
        let t
        ;(Z[21] !== eg || Z[22] !== e.findContextId || Z[23] !== e.legacyEmoji
          ? ((t = (0, a.jsx)(C, { emoji: e.legacyEmoji, findContextId: e.findContextId, children: eg })),
            (Z[21] = eg),
            (Z[22] = e.findContextId),
            (Z[23] = e.legacyEmoji),
            (Z[24] = t))
          : (t = Z[24]),
          (eg = t))
      }
      let em = es ? "iconTouch" : "compact",
        ef = er ? "self-start" : "absolute end-0 top-1/2 -translate-y-1/2",
        eh = es && "max-w-(--page-control-gutter)"
      Z[25] !== ef || Z[26] !== eh ? ((D = (0, i.A)(ef, eh)), (Z[25] = ef), (Z[26] = eh), (Z[27] = D)) : (D = Z[27])
      let ey = er ? "ghostMuted" : "ghost",
        ev = er ? void 0 : "small",
        eb = er ? "iconLarge" : em,
        ex = !er
      Z[28] !== et ||
      Z[29] !== eg ||
      Z[30] !== eu ||
      Z[31] !== eb ||
      Z[32] !== ex ||
      Z[33] !== D ||
      Z[34] !== ey ||
      Z[35] !== ev
        ? ((L = (0, a.jsx)(d.$, {
            ref: Y,
            className: D,
            "aria-label": eu,
            color: ey,
            disabled: et,
            disabledAppearance: "unchanged",
            onClick: S,
            radius: ev,
            size: eb,
            uniform: ex,
            type: "button",
            children: eg,
          })),
          (Z[28] = et),
          (Z[29] = eg),
          (Z[30] = eu),
          (Z[31] = eb),
          (Z[32] = ex),
          (Z[33] = D),
          (Z[34] = ey),
          (Z[35] = ev),
          (Z[36] = L))
        : (L = Z[36])
      let ew = L
      if (et) {
        let e
        return er
          ? (Z[37] !== eg
              ? ((e = (0, a.jsx)("span", {
                  className: "flex size-16 items-center justify-center border border-transparent",
                  children: eg,
                })),
                (Z[37] = eg),
                (Z[38] = e))
              : (e = Z[38]),
            e)
          : null
      }
      Z[39] !== et || Z[40] !== H || Z[41] !== e || Z[42] !== ee
        ? ((R = async function () {
            if (et) return
            ;(J.current?.abort(), (J.current = null))
            let t = Y.current
            if (null == e.openNativePicker || null == t) return void V(!0)
            let n = (function (e, t, n) {
              let a = (0, w.ZJ)(e.ownerDocument, e.getBoundingClientRect())
              if (null != a)
                return {
                  symbol: t,
                  canRemove: null != t && "none" !== t.kind,
                  icons: (0, x.t)("", n).map(({ id: e, label: t, keywords: a }) => ({
                    id: e,
                    label: n.formatMessage(t),
                    keywords: a,
                  })),
                  colors: h.K,
                  anchor: a,
                }
            })(t, ee, H)
            if (null == n) return void V(!0)
            let a = new AbortController()
            J.current = a
            let o = await e.openNativePicker(n, a.signal)
            if (!a.signal.aborted) {
              if (((J.current = null), "unsupported" === o.outcome || "error" === o.outcome)) return void V(!0)
              ;("handled" === o.outcome && e.onChange(o.symbol), e.onClose?.())
            }
          }),
          (Z[39] = et),
          (Z[40] = H),
          (Z[41] = e),
          (Z[42] = ee),
          (Z[43] = R))
        : (R = Z[43])
      let ek = R
      Z[44] !== e
        ? ((N =
            null == e.onClose
              ? void 0
              : (t) => {
                  ;(t.preventDefault(), e.onClose?.())
                }),
          (Z[44] = e),
          (Z[45] = N))
        : (N = Z[45])
      let eP = N,
        ej = en && ee?.kind !== "emoji" ? "icon" : "emoji",
        eC = !en && !eo,
        eM = eo ? "sheet" : "grid",
        eA = !eo,
        eI = eo ? "calc(70dvh - 4rem - env(safe-area-inset-bottom))" : void 0
      Z[46] !== et ||
      Z[47] !== e.hasUnsupportedLegacyAppearance ||
      Z[48] !== e.onChange ||
      Z[49] !== eo ||
      Z[50] !== ee ||
      Z[51] !== ej ||
      Z[52] !== eC ||
      Z[53] !== eM ||
      Z[54] !== eA ||
      Z[55] !== eI ||
      Z[56] !== ea
        ? ((_ = (0, a.jsx)(v.T, {
            disabled: et,
            value: ee,
            defaultColor: ea,
            commitColorOnSelect: eo,
            requireIconColor: e.hasUnsupportedLegacyAppearance,
            allowClearWithoutSymbol: e.hasUnsupportedLegacyAppearance,
            defaultKind: ej,
            deferEmojiCatalog: eC,
            layout: eM,
            embedded: eo,
            autoFocus: eA,
            availableHeight: eI,
            onChange: e.onChange,
            onSelect: Q,
            onClear: Q,
          })),
          (Z[46] = et),
          (Z[47] = e.hasUnsupportedLegacyAppearance),
          (Z[48] = e.onChange),
          (Z[49] = eo),
          (Z[50] = ee),
          (Z[51] = ej),
          (Z[52] = eC),
          (Z[53] = eM),
          (Z[54] = eA),
          (Z[55] = eI),
          (Z[56] = ea),
          (Z[57] = _))
        : (_ = Z[57])
      let eE = _,
        eS = G && !eo
      ;(Z[58] !== ek
        ? ((O = (e) => {
            e ? ek() : Q()
          }),
          (Z[58] = ek),
          (Z[59] = O))
        : (O = Z[59]),
        Z[60] !== es || Z[61] !== er
          ? ((W = er ? "self-start" : (0, i.A)(M.A.PageTitle, "absolute top-0 end-full font-semibold", !es && "pe-2")),
            (Z[60] = es),
            (Z[61] = er),
            (Z[62] = W))
          : (W = Z[62]))
      let eT = er || e.hasUnsupportedLegacyAppearance || es || G,
        eD = er ? "flex" : "relative inline-block h-[1cap] align-baseline"
      return (
        Z[63] !== ew ? ((q = (0, a.jsx)(g.Wv, { asChild: !0, children: ew })), (Z[63] = ew), (Z[64] = q)) : (q = Z[64]),
        Z[65] !== eu || Z[66] !== G || Z[67] !== q
          ? ((z = (0, a.jsx)(l.m, { content: eu, disabled: G, children: q })),
            (Z[65] = eu),
            (Z[66] = G),
            (Z[67] = q),
            (Z[68] = z))
          : (z = Z[68]),
        Z[69] !== eD || Z[70] !== z
          ? ((B = (0, a.jsx)("span", { className: eD, children: z })), (Z[69] = eD), (Z[70] = z), (Z[71] = B))
          : (B = Z[71]),
        Z[72] !== W || Z[73] !== eT || Z[74] !== B
          ? ((U = (0, a.jsx)(k.H, { className: W, anchorSelector: "[data-page-title]", active: eT, children: B })),
            (Z[72] = W),
            (Z[73] = eT),
            (Z[74] = B),
            (Z[75] = U))
          : (U = Z[75]),
        Z[76] !== eu || Z[77] !== eE || Z[78] !== eP
          ? ((F = (0, a.jsx)(g.hl, {
              className: "z-50 outline-hidden",
              "aria-label": eu,
              align: "center",
              onCloseAutoFocus: eP,
              onClick: E,
              unstyled: !0,
              children: eE,
            })),
            (Z[76] = eu),
            (Z[77] = eE),
            (Z[78] = eP),
            (Z[79] = F))
          : (F = Z[79]),
        Z[80] !== eu || Z[81] !== G || Z[82] !== eE || Z[83] !== eP || Z[84] !== eo
          ? ((K =
              G &&
              eo &&
              (0, a.jsxs)(u.lG, {
                open: !0,
                size: "sheet",
                variant: "opaque",
                onOpenChange: (e) => {
                  e || Q()
                },
                contentProps: { shouldStopPointerDownPropagation: !1, onCloseAutoFocus: eP, onOpenAutoFocus: I },
                children: [
                  (0, a.jsx)(u.L3, { className: "px-4 pt-4 pb-3 text-center text-base font-semibold", children: eu }),
                  eE,
                ],
              })),
            (Z[80] = eu),
            (Z[81] = G),
            (Z[82] = eE),
            (Z[83] = eP),
            (Z[84] = eo),
            (Z[85] = K))
          : (K = Z[85]),
        Z[86] !== eS || Z[87] !== O || Z[88] !== U || Z[89] !== F || Z[90] !== K
          ? (($ = (0, a.jsxs)(g.AM, { modal: !0, open: eS, onOpenChange: O, children: [U, F, K] })),
            (Z[86] = eS),
            (Z[87] = O),
            (Z[88] = U),
            (Z[89] = F),
            (Z[90] = K),
            (Z[91] = $))
          : ($ = Z[91]),
        $
      )
    }
    function I(e) {
      ;(e.preventDefault(), e.currentTarget instanceof HTMLElement && e.currentTarget.focus())
    }
    function E(e) {
      return e.stopPropagation()
    }
    function S(e) {
      return e.stopPropagation()
    }
    function T(e) {
      let t,
        n = (0, o.c)(2),
        { desktopPage: l } = e
      return (n[0] !== l ? ((t = (0, a.jsx)(p.OSQ, {})), (n[0] = l), (n[1] = t)) : (t = n[1]), t)
    }
  },
  SCmN(e, t, n) {
    var a = n("QBk8"),
      o = n("fo2r"),
      l = n("SPnB"),
      i = n("pio6"),
      r = n("g2p6"),
      c = n("e1xH"),
      s = n("yGJW"),
      d = n("OWtl"),
      u = n("WFY2"),
      p = n("kpIY"),
      g = n("Nwp9")
    n("OHD8")
    var m = n("hlkZ"),
      f = n("v5SL"),
      h = n("nndI")
    let y = "space-welcome-dismissal-v1",
      v = (0, g.m3)(y, {}),
      b = (0, o.bD)(d.u, (e) => !1),
      x = (0, o.vP)(d.u, () => null),
      w = (0, o.un)(d.u, ({ get: e }) => {
        let t = e(m.DO),
          n = e(l.chatGptAuthenticatedUserId$)
        return null != t && null != n && t === e(r.Sk) ? { accountId: t, userId: n, key: JSON.stringify([t, n]) } : null
      }),
      k = (0, o.i1)(d.u, (e, { get: t }) => {
        let n = t(w)
        return null != n && t(h.ax)[n.key] === e
      })
    ;((0, o.bD)(d.u, (e) => !1), (0, o.bD)(d.u, (e) => "unknown"))
    let P = (0, o.i1)(d.u, (e, { get: t }) => {
      let n = t(x)
      return (
        t(c.pagesEnabled$) &&
        n?.awaitingPaint === !0 &&
        !t(f.i2, n.identityKey) &&
        n.pageId === e &&
        n.identityKey === t(w)?.key
      )
    })
    async function j(e) {
      if (!e.get(c.pagesEnabled$)) return
      let t = e.get(w)
      if (null == t || e.get(f.i2, t.key) || "pending" !== e.get(v)[t.key] || e.get(b, t.key)) return
      let n = (0, m.hI)(e, t.accountId, t.userId)
      e.set(b, t.key, !0)
      try {
        if (
          (await (0, i.hs)(e, "oai/apps/hasOpenedSpaceWelcome", !1, n.signal),
          n.signal.throwIfAborted(),
          "pending" !== e.get(v)[t.key])
        )
          return
        ;((0, p.EG)(y, { entries: { [t.key]: { value: "saved" } } }), await e.query.snapshot(r.s6).invalidate())
      } catch {
        n.signal.aborted || u.v.warning("Failed to save Space welcome dismissal")
      } finally {
        ;(n.stop(), e.set(b, t.key, !1))
      }
    }
    n.d(
      t,
      {},
      {
        AR: k,
        As: P,
        Hh: j,
        MT: function (e, t) {
          let n = e.get(x)
          if (n?.pageId !== t || !e.get(c.pagesEnabled$)) return
          let o = e.get(w)
          null == o ||
            n.identityKey !== o.key ||
            e.get(f.i2, o.key) ||
            ((0, s.yy)(e, a.CodexSpacesOnboarding, {
              action: a.CodexSpacesOnboardingAction.CODEX_SPACES_ONBOARDING_ACTION_WELCOME_PAGE_OPENED,
              item: a.CodexSpacesOnboardingItem.CODEX_SPACES_ONBOARDING_ITEM_WELCOME,
              pageId: t,
            }),
            (0, p.EG)(y, { entries: { [o.key]: { value: "pending" } } }),
            e.set(x, null),
            j(e))
        },
        jm: w,
      },
    )
  },
  WP5H(e, t, n) {
    n.d(t, {}, { Q: { kind: "icon", value: "graduation-cap", color: "blue" } })
  },
  JtEZ(e, t, n) {
    var a = n("SZCv"),
      o = n.n(a),
      l = n("fo2r"),
      i = n("ASxG"),
      r = n("Kktf"),
      c = n("C9uP"),
      s = n("sjCL"),
      d = n("YF6h"),
      u = n("tSEg"),
      p = n("kpIY"),
      g = n("Nwp9"),
      m = n("Iq2T")
    let f = "spaces-workspace-chat-selections-v1",
      h = i
        .g1P(
          i.YjP(),
          i
            .Ikc({ ownerClientThreadId: i.YjP(), selection: c.D.nullable() })
            .or(
              i
                .Ikc({ ownerClientThreadId: i.YjP(), ownerSelected: i.zMY(), recentChats: i.YOg(c.D.nullable()) })
                .transform(({ ownerClientThreadId: e, ownerSelected: t, recentChats: n }) => ({
                  ownerClientThreadId: e,
                  selection: t ? null : (n[0] ?? null),
                })),
            )
            .nullable()
            .catch(null),
        )
        .catch({}),
      y = (0, g.m3)(f, {}, { coerceStoredValue: (e) => h.parse(e) }),
      v = (0, l.un)(
        u.GD,
        ({ get: e }) => {
          let t = e(m.qe)
          if (null != t.conversationId) return { kind: "local", conversationId: t.conversationId, hostId: t.hostId }
          let n = e(m.OM)
          if (null != n && e(s.Oh, n)) {
            let t = e(d.d5, n)
            return null == t.conversationId
              ? null
              : { kind: "chatgpt", conversationId: e(r.jS, t.conversationId) ?? t.conversationId }
          }
          return { kind: "local-draft", clientThreadId: t.clientThreadId, hostId: t.hostId }
        },
        { isEqual: o() },
      ),
      b = (0, l.un)(
        u.GD,
        ({ get: e }) => {
          let t = e(v)
          if (t?.kind === "local") return t
          let n = e(m.OM)
          if (t?.kind !== "chatgpt" || null == n) return null
          let a = e(r.jS, t.conversationId)
          return null == a ? null : { kind: "chatgpt", conversationId: a, title: e(d.d5, n).title ?? "" }
        },
        { isEqual: o() },
      ),
      x = (0, l.un)(
        u.GD,
        ({ get: e }) => {
          let t = e(m.qe),
            n = e(y)[t.accountKey],
            a = n?.selection ?? null
          return n?.ownerClientThreadId !== t.clientThreadId || (0, c.p)(e(b), a) ? null : a
        },
        { isEqual: o() },
      ),
      w = (0, l.i1)(
        u.GD,
        (e, { get: t, scope: n }) => (n.value.persistentWorkspace?.key !== "/space" || null == t(x)) && t(s.Oh, e),
      ),
      k = (0, l.un)(
        u.GD,
        ({ get: e }) => {
          let t = e(x)
          return t?.kind === "chatgpt" ? { kind: "chatgpt", conversationId: t.conversationId } : (t ?? e(v))
        },
        { isEqual: o() },
      )
    n.d(
      t,
      {},
      {
        $g: x,
        Dh: w,
        I4: v,
        KK: k,
        TC: function (e) {
          let t = (0, m.Lm)(e)
          null != t &&
            ((0, p.EG)(f, {
              entries: { [t.accountKey]: { value: { ownerClientThreadId: t.clientThreadId, selection: null } } },
              maxEntries: 500,
            }),
            e.set(y, (0, p.TB)(f, {})))
        },
        XL: b,
      },
    )
  },
  SVco(e, t, n) {
    let a = (0, n("H5Qk").YK)({
      black: { id: "codex.projectAppearance.color.option.black", defaultMessage: "Default" },
      blue: { id: "codex.projectAppearance.color.option.blue", defaultMessage: "Blue" },
      green: { id: "codex.projectAppearance.color.option.green", defaultMessage: "Green" },
      orange: { id: "codex.projectAppearance.color.option.orange", defaultMessage: "Orange" },
      pink: { id: "codex.projectAppearance.color.option.pink", defaultMessage: "Pink" },
      purple: { id: "codex.projectAppearance.color.option.purple", defaultMessage: "Purple" },
      red: { id: "codex.projectAppearance.color.option.red", defaultMessage: "Red" },
      yellow: { id: "codex.projectAppearance.color.option.yellow", defaultMessage: "Yellow" },
    })
    n.d(
      t,
      {},
      {
        E: function (e, t) {
          return e.formatMessage(a[t])
        },
        K: ["black", "red", "orange", "yellow", "green", "blue", "purple", "pink"],
      },
    )
  },
  qlvd(e, t, n) {
    n.d(t, { t: () => c })
    var a = n("meUz"),
      o = n("H5Qk")
    let l = (0, o.YK)({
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
    ;((0, o.zR)({ id: "symbolPicker.icons.category.work", defaultMessage: "Work" }),
      (0, o.zR)({ id: "symbolPicker.icons.category.learning", defaultMessage: "Learning" }),
      (0, o.zR)({ id: "symbolPicker.icons.category.creative", defaultMessage: "Creative" }),
      (0, o.zR)({ id: "symbolPicker.icons.category.wellbeing", defaultMessage: "Health and wellbeing" }),
      (0, o.zR)({ id: "symbolPicker.icons.category.travel", defaultMessage: "Travel and places" }),
      (0, o.zR)({ id: "symbolPicker.icons.category.nature", defaultMessage: "Nature" }))
    let i = {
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
      r = a.K4r.map(function (e) {
        return { id: e, label: l[e], ...i[e] }
      })
    function c(e, t) {
      let n = s(e, t.locale)
      if (0 === n.length) return r
      let a = n.split(" ")
      return r
        .flatMap((e) => {
          let o = s(t.formatMessage(e.label), t.locale),
            l = s(e.id, t.locale)
          return a.every((t) => o.includes(t) || l.includes(t) || e.keywords.some((e) => e.includes(t)))
            ? [{ icon: e, score: +(o !== n && l !== n) }]
            : []
        })
        .sort((e, t) => e.score - t.score)
        .map(({ icon: e }) => e)
    }
    function s(e, t) {
      return e
        .trim()
        .toLocaleLowerCase(t)
        .replace(/[\s_-]+/g, " ")
    }
  },
  iycc(e, t, n) {
    var a = n("fo2r"),
      o = n("heYt"),
      l = n("e1xH"),
      i = n("OWtl"),
      r = n("nvO1")
    let c = (0, a.i1)(i.u, (e, { get: t }) => t(r.rN, e) && t(l.pagesEnabled$)),
      s = (0, a.i1)(i.u, (e, { get: t }) => {
        if (!t(c, e)) return { drive: !1, loading: !1, error: !1 }
        let n = t(o.v0)
        return { drive: "available" === n, loading: "loading" === n, error: "error" === n }
      })
    n.d(
      t,
      {},
      {
        MZ: s,
        Xf: function (e, t) {
          return "drive" === e.backing_type && !e.deleted_at && !0 === e.can_edit && t.drive
        },
        cY: c,
      },
    )
  },
  Ko17(e, t, n) {
    var a = n("alUj"),
      o = n("niyd"),
      l = n("fo2r"),
      i = n("To5n"),
      r = n("n06F"),
      c = n("OWtl"),
      s = n("fnPc"),
      d = n("kfGJ"),
      u = n("YCVA")
    n.d(
      t,
      {},
      {
        r: function (e) {
          let t,
            n,
            p,
            g = (0, o.c)(11),
            { children: m, teamId: f, variant: h } = e,
            y = (0, l.gh)(c.u),
            v = `/settings/teams/${encodeURIComponent(f)}`
          ;(g[0] !== y
            ? ((t = (e) => {
                ;(0, u.WT)(e) && (0, s.aY)(y, d.fI)
              }),
              (g[0] = y),
              (g[1] = t))
            : (t = g[1]),
            g[2] !== v || g[3] !== t ? ((n = { to: v, onClick: t }), (g[2] = v), (g[3] = t), (g[4] = n)) : (n = g[4]))
          let b = n
          if ("directory" === (void 0 === h ? "default" : h)) {
            let e
            return (
              g[5] !== m || g[6] !== b
                ? ((e = (0, a.jsx)(r.n, { ...b, children: m })), (g[5] = m), (g[6] = b), (g[7] = e))
                : (e = g[7]),
              e
            )
          }
          return (
            g[8] !== m || g[9] !== b
              ? ((p = (0, a.jsx)(i.N_, {
                  ...b,
                  className:
                    "-mx-1 -my-0.5 inline-flex min-w-0 cursor-interaction items-center gap-1.5 rounded-sm px-1 py-0.5 text-inherit! no-underline select-none hover:bg-secondary-ghost-hover hover:text-default! focus:outline-none! focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
                  children: m,
                })),
                (g[8] = m),
                (g[9] = b),
                (g[10] = p))
              : (p = g[10]),
            p
          )
        },
      },
    )
  },
  ddyq(e, t, n) {
    var a = n("gUEK")
    n.d(
      t,
      {},
      {
        t: function (e) {
          return (t, n) =>
            n.replace(
              /translate([XY])\((-?[\d.]+(?:e[+-]?\d+)?)px\)/g,
              (t, n, o) => `translate${n}(${(0, a.K)(Number(o), e)}px)`,
            )
        },
      },
    )
  },
}
//# sourceMappingURL=861793.13effed8fe.js.map
