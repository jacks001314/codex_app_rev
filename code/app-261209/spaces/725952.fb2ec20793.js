export const __rspack_esm_ids = [725952]
export const __webpack_modules__ = {
  d3AA(e, t, n) {
    var l = n("chrt"),
      o = n("bQNR"),
      r = n("YG86"),
      a = n("MnjQ"),
      s = n("TwV4"),
      i = n("fXhT"),
      d = n("tINb"),
      c = n("tc1t"),
      u = n("sQAU"),
      f = n("ebwD"),
      m = n("uhrq"),
      g = n("l8Pf")
    let p = [
      "pageLayout",
      "pageTableAutoExpand",
      "pageCodeWrap",
      "pageListIndent",
      "pageColumnWidth",
      "pageRowHeight",
      "pageHeaderRow",
      "pageHeaderColumn",
      "pagePinHeaderRow",
      "pagePinHeaderColumn",
      "sourceMarkdown",
      "sourceCanonicalMarkdown",
    ]
    function h(e) {
      for (let t = 1; t < e.length - 1; t++) {
        let n = e[t]
        if (n.added || n.removed) continue
        let l = t - 1,
          o = t + 1
        for (; l > 0 && (e[l - 1].added || e[l - 1].removed);) l--
        for (; o + 1 < e.length && (e[o + 1].added || e[o + 1].removed);) o++
        let r = [e.slice(l, t), e.slice(t + 1, o + 1)].every((e) => {
          let t = e.reduce((e, t) => e + (t.removed ? t.value.length : 0), 0),
            l = e.reduce((e, t) => e + (t.added ? t.value.length : 0), 0)
          return n.value.length <= Math.max(t, l)
        })
        if ("" !== n.value.trim() && !r) continue
        let a = e.slice(l, o + 1),
          s = a.filter((e) => !e.added),
          i = a.filter((e) => !e.removed)
        ;(e.splice(
          l,
          o - l + 1,
          { value: s.map((e) => e.value).join(""), count: s.reduce((e, t) => e + t.count, 0), removed: !0, added: !1 },
          { value: i.map((e) => e.value).join(""), count: i.reduce((e, t) => e + t.count, 0), removed: !1, added: !0 },
        ),
          (t = 0))
      }
    }
    function b(e) {
      return (
        e.type.spec.leafText?.(e) ??
        (0, a.jw)(r.FK.from(e.type.schema.nodes.paragraph.create(null, e)), { preserveUnresolvedSkillMentions: !0 })
          .content
      )
    }
    function x(e) {
      return "ordered_list" === e.type.name ? "list" : e.type.name
    }
    function v(e) {
      return e.content.content.flatMap((t) => [
        t,
        ...("list" === x(e) ? t.content.content.filter((e) => "list" === x(e)).flatMap(v) : []),
      ])
    }
    function y(e, t) {
      let n = { ...t.attrs }
      if ("table_cell" === e.type.name) {
        if ((0 === e.attrs.rowIndex) != (0 === t.attrs.rowIndex)) return !1
        n.rowIndex = e.attrs.rowIndex
      }
      for (let t of p) t in e.attrs && (n[t] = e.attrs[t])
      return e.hasMarkup(t.type, n, t.marks)
    }
    function k(e, t, n, l) {
      if ("table" === n)
        return (
          e.childCount === t.childCount &&
          e.content.content.every((e, n) => {
            let o = t.child(n)
            return y(e, o) && (!l || e.content.eq(o.content))
          })
        )
      if (!l) return !0
      if ("list" === n) {
        let n = (e) => r.FK.fromArray(e.content.content.filter((e) => "list" !== x(e)))
        return y(e, t) && n(e).eq(n(t))
      }
      return e.eq(t)
    }
    function w(e) {
      let t = e[0].firstChild?.childCount
      return e.every((e) =>
        e.content.content.every(
          (e) =>
            e.childCount === t &&
            e.content.content.every((e) => (e.attrs.colspan ?? 1) === 1 && (e.attrs.rowspan ?? 1) === 1),
        ),
      )
    }
    function C(e, t, n) {
      let l =
        e.length + t.length > 256
          ? void 0
          : (0, o.E)([...e], [...t], { comparator: (e, t) => k(e, t, n, !0), maxEditLength: 128 })
      if (null == l)
        return [
          (null == n ? M([...e.map((e) => ({ before: e })), ...t.map((e) => ({ after: e }))]) : void 0) ?? [
            ...t.map((t, n) => ({ before: e[n], after: t })),
            ...e.slice(t.length).map((e) => ({ before: e })),
          ],
        ]
      let r = [],
        a = [],
        s = 0
      for (let t of l)
        t.added || t.removed
          ? (a.push(...t.value.map((e) => (t.removed ? { before: e } : { after: e }))),
            t.removed && (s += t.value.length))
          : (r.push(
              a,
              t.value.map((t) => ({ before: e[s++], after: t })),
            ),
            (a = []))
      r.push(a)
      let i = r.flat(),
        d = i.filter((e) => null == e.after)
      for (let e of i) {
        let t = e.after
        if (null == e.before && null != t) {
          let l = d.find(({ before: e }) => null != e && k(e, t, n, !0))
          null != l && ((e.before = l.before), (l.before = void 0))
        }
      }
      return r.map((e) => {
        if (null == n) {
          let t = M(e)
          if (null != t) return t
        }
        let t = e.filter((e) => null == e.after && null != e.before),
          l = e.filter((e) => null != e.after)
        for (let e of l) {
          let l = e.after
          if (null == e.before && null != l) {
            let o = t.findIndex(({ before: e }) => null != e && k(e, l, n, !1))
            o >= 0 && (e.before = t.splice(o, 1)[0].before)
          }
        }
        return [...l, ...t]
      })
    }
    function M(e) {
      if (e.some(({ before: e, after: t }) => (null != e && null != t) || (e ?? t)?.type.name !== "paragraph")) return
      let t = e.flatMap((e) => e.before ?? []),
        n = e.flatMap((e) => e.after ?? [])
      if (t.length <= 1 && n.length <= 1) return
      let o = [],
        r = t.length * n.length
      if (r > 0 && r <= 256) {
        let e = Array(t.length).fill(0),
          r = Array(n.length).fill(0),
          a = new Map()
        ;(t.forEach((t, s) => {
          let i
          n.forEach((n, d) => {
            if ((e[s] > 1 && r[d] > 1) || !y(t, n)) return
            let c = t.textContent,
              u = n.textContent
            null == i && (i = new Set(l.dZ.tokenize(c)))
            let f = a.get(n)
            if (
              (null == f && ((f = l.dZ.tokenize(u)), a.set(n, f)),
              !(function (e, t, n) {
                let l = 0
                for (let o of t) if (e.has(o) && 2 * (l += o.length) > n) return !0
                return !1
              })(i, f, Math.min(c.length, u.length)))
            )
              return
            let m = (0, l.pR)(c, u, { maxEditLength: 128 })
            if (null == m) return
            h(m)
            let g = 0,
              p = 0,
              b = 0
            for (let e of m)
              e.added
                ? (p += e.value.length)
                : e.removed
                  ? (b += e.value.length)
                  : /[^\s\p{P}]/u.test(e.value) && (g = Math.max(g, e.value.trim().length))
            g > Math.min(b, p) && (e[s]++, r[d]++, g > Math.max(b, p) && o.push({ oldIndex: s, newIndex: d }))
          })
        }),
          (o = o.filter(({ oldIndex: t, newIndex: n }) => 1 === e[t] && 1 === r[n])))
      }
      o.some((e, t) => t > 0 && e.newIndex < o[t - 1].newIndex) && (o.length = 0)
      let a = [],
        s = 0,
        i = 0
      for (let { oldIndex: e, newIndex: l } of [...o, { oldIndex: t.length, newIndex: n.length }])
        (a.push(...t.slice(s, e).map((e) => ({ before: e })), ...n.slice(i, l).map((e) => ({ after: e }))),
          e < t.length && a.push({ before: t[e], after: n[l] }),
          (s = e + 1),
          (i = l + 1))
      return a
    }
    n.d(
      t,
      {},
      {
        V: function (e, t, n) {
          let o = e.type.schema,
            a = r.ZF.nodesFromSchema(o)
          for (let [e, t] of Object.entries(o.nodes))
            (null != t.spec.leafText || t.spec.inlineMention) && (a[e] = (e) => ["span", b(e)])
          let p = new r.ZF(a, { ...r.ZF.marksFromSchema(o), link: () => ["a", 0] }),
            k = new Map(),
            M = n.createElement("div")
          ;((M.className = `font-content ${g.A.PageDocument}`), (M.dataset.pageBlockDiff = ""))
          let j = (e, t, l) => {
              let o = null == l ? void 0 : n.createElement(l)
              ;(null != o &&
                ((o.className = "ins" === l ? "bg-text-info/10 text-info no-underline" : "text-tertiary line-through"),
                t.appendChild(o)),
                (o ?? t).appendChild(p.serializeFragment(e, { document: n })))
            },
            S = (e, t, o) => {
              let a,
                { after: s } = e,
                d = null != e.before && o.has(x(e.before)) ? void 0 : e.before,
                c = null == s ? void 0 : o.get(x(s))
              if (null != d && null != s && (!y(d, s) || ("table" === x(d) && !d.eq(s) && !w([d, s])))) {
                ;(S({ before: d }, t, o), S({ after: s }, t, o))
                return
              }
              let u = d ?? s
              if (null == u) return
              let g = t
              if (t === M) {
                let e = n.createElement("div")
                ;((e.dataset.pageBlockRow = ""),
                  (e.dataset.pageBlockType = u.type.name),
                  (e.dataset.pageBlockLayout = (0, i.PU)(u)))
                let t = n.createElement("div")
                ;((t.dataset.pageBlockViewport = ""),
                  "table" === u.type.name && (t.className = "horizontal-scroll-fade-mask"))
                let l = n.createElement("div")
                ;((l.dataset.pageBlockDiff = ""), t.append(l), e.append(t), M.append(e), (g = l))
              }
              if ((null == d ? (a = "ins") : null == s && (a = "del"), u.isLeaf)) return void j(r.FK.from(u), g, a)
              let { dom: v, contentDOM: C } = r.ZF.renderSpec(n, p.nodes[u.type.name](u))
              ;("table" === u.type.name && v instanceof HTMLTableElement && k.set(v, u),
                v instanceof HTMLTableCellElement &&
                  v.toggleAttribute("data-page-numeric-cell", (0, m.t)(u) && (null == s || (0, m.t)(s))))
              let E = "table" === u.type.name ? (0, f.Y)(e.before ?? u) : void 0
              if (null != E) {
                for (let [e, t] of Object.entries(E.attributes)) v.setAttribute(e, t)
                let e = n.createElement("colgroup")
                ;(E.widths.forEach((t) => {
                  let l = n.createElement("col")
                  ;((l.style.width = `${t}px`), e.append(l))
                }),
                  v.prepend(e))
              }
              if (
                ("task_list_item" === u.type.name &&
                  v.querySelector("input")?.setAttribute(
                    "aria-label",
                    (s ?? u).content.content
                      .filter((e) => e.isTextblock)
                      .map((e) => e.textBetween(0, e.content.size, " ", b))
                      .join(" "),
                  ),
                g.appendChild(v),
                null == C)
              )
                return
              if (u.isTextblock) {
                if (null == d || null == s || d.content.eq(s.content)) j(u.content, C, a)
                else {
                  let e = d.textBetween(0, d.content.size, "\n", "\n"),
                    t = s.textBetween(0, s.content.size, "\n", "\n"),
                    o = (0, l.pR)(e, t, { maxEditLength: 128 })
                  if (
                    (null != o && h(o),
                    null == o || !o.some((e) => !e.added && !e.removed && /[^\s\p{P}]/u.test(e.value)))
                  ) {
                    if (
                      (j(d.content, C, "del"),
                      d.content.size > 0 && s.content.size > 0 && (e.length + t.length > 80 || /\n/.test(e + t)))
                    ) {
                      let e = n.createElement("br")
                      ;(e.setAttribute("data-markdown-copy", "exclude"), C.appendChild(e))
                    }
                    j(s.content, C, "ins")
                    return
                  }
                  let r = 0,
                    a = 0
                  for (let e of o) {
                    let t = r + (e.added ? 0 : e.value.length),
                      n = a + (e.removed ? 0 : e.value.length),
                      l = d.content.cut(r, t),
                      o = s.content.cut(a, n)
                    ;(!e.added && !e.removed && l.eq(o)
                      ? j(o, C)
                      : (e.added || j(l, C, "del"), e.removed || j(o, C, "ins")),
                      (r = t),
                      (a = n))
                  }
                }
                return
              }
              if (null != c) {
                if (
                  (u.forEach(() => {
                    for (; c.index < c.changes.length && null == c.changes[c.index].after;)
                      S(c.changes[c.index++], C, o)
                    S(c.changes[c.index++], C, o)
                  }),
                  u === c.last)
                )
                  for (; c.index < c.changes.length;) S(c.changes[c.index++], C, o)
                return
              }
              let N = new Map(),
                T = o.get("list")
              ;(u.type.isInGroup("list_item") && null != T && N.set("list", T),
                null == d || null == s || "table_row" === u.type.name
                  ? u.forEach((e, t, n) => S({ before: d?.child(n), after: s?.child(n) }, C, N))
                  : A(d.content.content, s.content.content, C, N))
            },
            A = (e, t, n, l) => {
              for (let o of C(e, t)) {
                let e = new Map(l)
                for (let t of ["list", "table"]) {
                  if (e.has(t)) continue
                  let n = o.flatMap(({ before: e }) => (null != e && x(e) === t ? [e] : [])),
                    l = o.flatMap(({ after: e }) => (null != e && x(e) === t ? [e] : []))
                  n.length > 0 &&
                    l.length > 0 &&
                    ("list" === t || w([...n, ...l])) &&
                    e.set(t, { changes: C(n.flatMap(v), l.flatMap(v), t).flat(), index: 0, last: l[l.length - 1] })
                }
                o.forEach((t) => S(t, n, e))
              }
            }
          for (let [n, l] of (A((0, d.FJ)(e).content.content, (0, d.FJ)(t).content.content, M, new Map()), k)) {
            let e = (0, c.Rp)(
              Array.from(n.rows, (e) => e.cells),
              (e) => e,
            )
            for (let t of n.rows)
              for (let n of t.cells) n.setAttribute("role", (0, u.y2)(l, t.rowIndex, e[t.rowIndex][n.cellIndex]))
          }
          return (
            M.querySelectorAll("pre").forEach((e) => {
              e.classList.add("horizontal-scroll-fade-mask")
            }),
            M.querySelectorAll("input").forEach((e) => {
              e.disabled = !0
            }),
            M.querySelectorAll('[data-page-block-kind="agent_instructions"]').forEach((e) => {
              ;(0, s.qI)(e, !0)
              let t = e.querySelector('[data-page-agent-instructions="toggle"]')
              if (null != t) {
                t.querySelector('[data-page-agent-instructions="icon"]')?.remove()
                let e = n.createElement("div")
                ;((e.className = "text-sm text-secondary"), e.append(...t.childNodes), t.replaceWith(e))
              }
            }),
            M
          )
        },
        p: function (e, t) {
          if (!w([e]) || !w([t])) return []
          let n = e.firstChild,
            l = t.firstChild
          if (null == n || null == l) return []
          let a = new Map()
          if (n.childCount === l.childCount) n.forEach((e, t, n) => a.set(n, n))
          else {
            if (!1 === e.attrs.pageHeaderRow || !1 === t.attrs.pageHeaderRow) return []
            if (n.childCount + l.childCount > 256) return null
            let r = (e, t) => y(e, t) && e.content.eq(t.content)
            if (n.content.content.some((e) => 1 !== l.content.content.filter((t) => r(e, t)).length)) return []
            let s = (0, o.E)([...n.content.content], [...l.content.content], { comparator: r, maxEditLength: 128 })
            if (null == s) return null
            if (s.some((e) => e.removed)) return []
            let i = 0,
              d = 0
            for (let e of s) for (let t of e.value) (e.added || a.set(d, i++), d++)
          }
          let s = new Map(),
            i = t.content.content.map((e) => {
              let t = a.size === e.childCount ? e : e.copy(r.FK.fromArray([...a.keys()].map((t) => e.child(t))))
              return (s.set(t, e), t)
            }),
            d = (function (e, t) {
              let n = 0,
                l = e.length,
                o = t.length
              for (; n < l && n < o && k(e[n], t[n], "table", !0);) n++
              for (; l > n && o > n && k(e[l - 1], t[o - 1], "table", !0);) (l--, o--)
              return l + o - 2 * n > 128
                ? null
                : C(e.slice(n, l), t.slice(n, o), "table").flatMap((e) =>
                    e.some(({ before: e, after: t }) => null == e || null == t) &&
                    e.some(({ before: e, after: t }) => null != e && null != t && !k(e, t, "table", !0))
                      ? []
                      : e,
                  )
            })(e.content.content, i)
          if (null == d) return null
          let c = new Map()
          for (let e of d) {
            let t = null == e.after ? void 0 : s.get(e.after)
            null != t && c.set(t, e.before)
          }
          return t.content.content.flatMap((e) =>
            e.content.content.flatMap((t, n) => {
              let l = a.get(n)
              return null == l ? [{ after: t }] : c.has(e) ? [{ before: c.get(e)?.child(l), after: t }] : []
            }),
          )
        },
      },
    )
  },
  rFJP(e, t, n) {
    var l = n("f6KK"),
      o = n("fXhT"),
      r = n("fAlF"),
      a = n("VM3q"),
      s = n("VZGO")
    function i(e, t, n) {
      let l = e.createElement("span")
      l.className = "inline-block max-w-full align-bottom"
      let { standalone: i, inTableCell: d, inListItem: c } = (0, a.K)(n)
      return (
        l.classList.toggle("w-full", i || d),
        l.classList.toggle("my-0.75", i),
        {
          container: l,
          attrs: s.GR.parse(t.attrs),
          geometry: (0, r.uv)(t.attrs.geometry),
          layout: d ? "normal" : (0, o.zo)(n?.parent.attrs.pageLayout),
          standalone: i,
          inTableCell: d,
          inListItem: c,
        }
      )
    }
    n.d(
      t,
      {},
      {
        k: class {
          entries = []
          snapshot = []
          listeners = new Set()
          getSnapshot = () => this.snapshot
          subscribe = (e) => (this.listeners.add(e), () => this.listeners.delete(e))
          plugin = new l.k_({
            props: {
              nodeViews: {
                [s.H5]: (e, t, n) => {
                  let l = n(),
                    o = i(t.dom.ownerDocument, e, null == l ? null : t.state.doc.resolve(l))
                  return (
                    this.entries.push(o),
                    {
                      dom: o.container,
                      ignoreMutation: () => !0,
                      destroy: () => {
                        this.entries = this.entries.filter((e) => e.container !== o.container)
                      },
                    }
                  )
                },
              },
            },
            view: () => (
              this.publish(),
              {
                update: (e, t) => {
                  e.state.doc !== t.doc && this.publish()
                },
                destroy: () => {
                  ;((this.entries = []), this.publish())
                },
              }
            ),
          })
          publish() {
            for (let [e, t] of this.entries.entries()) {
              let n = null != t.container.closest("[data-gallery-member]")
              n !== !!t.inGallery &&
                (t.container.classList.toggle("my-0.75", t.standalone && !n),
                (this.entries[e] = { ...t, inGallery: n }))
            }
            ;(this.entries.length === this.snapshot.length && this.entries.every((e, t) => e === this.snapshot[t])) ||
              ((this.snapshot = [...this.entries]), this.listeners.forEach((e) => e()))
          }
        },
        n: i,
      },
    )
  },
  Gxx1(e, t, n) {
    n.d(t, { l: () => _, C: () => I })
    var l = n("alUj"),
      o = n("niyd"),
      r = n("kjzf"),
      a = n("Qj3r"),
      s = n("fo2r"),
      i = n("AApV"),
      d = n("ho10"),
      c = n("SPnB"),
      u = n("e1xH"),
      f = n("Jnts"),
      m = n("L7FD"),
      g = n("p69S"),
      p = n("VS5n"),
      h = n("kv6U"),
      b = n("hlkZ"),
      x = n("OWtl"),
      v = n("rvFo"),
      y = n("on57"),
      k = n("VsZQ"),
      w = n("Uokk"),
      C = n("ygO2"),
      M = n("bVeK"),
      j = n("X3K1"),
      S = n("fmO5"),
      A = n("xTm9"),
      E = n("RqU1"),
      N = n("QsSX"),
      T = n("bIvi")
    function R(e) {
      let t,
        n,
        r,
        a,
        d,
        c,
        f,
        m = (0, o.c)(82),
        { entry: g, data: h, isError: b, isFetching: x, isVisible: v, unavailable: R, onRetry: I, onImageError: _ } = e,
        L = (0, k.A)(),
        z = (0, s.Ul)(u.wJ),
        { attrs: F, geometry: q, layout: O, standalone: P } = g,
        D = h?.blob,
        B = (0, T.K)(_),
        [V, U] = (0, i.useState)(null)
      m[0] !== D || m[1] !== B
        ? ((t = (e) => {
            if (null == e || null == D) return
            let t = new AbortController(),
              n = null
            return (
              (0, S.H)(D, t.signal).then(
                (l) => {
                  t.signal.aborted ? URL.revokeObjectURL(l) : ((n = l), (e.src = l))
                },
                () => {
                  t.signal.aborted || (U({ blob: D, size: null }), B())
                },
              ),
              () => {
                ;(t.abort(), e.removeAttribute("src"), null != n && URL.revokeObjectURL(n))
              }
            )
          }),
          (m[0] = D),
          (m[1] = B),
          (m[2] = t))
        : (t = m[2])
      let $ = t,
        K = null != h && V?.blob === h.blob && null != V.size,
        Z = b || (null != h && V?.blob === h.blob && null == V.size),
        G = null == F.src,
        H = !G && !R && !K && (!Z || x)
      if ("video" === g.mediaType) {
        let e, t, n
        return (
          m[3] !== F.alt ||
          m[4] !== F.title ||
          m[5] !== h ||
          m[6] !== Z ||
          m[7] !== $ ||
          m[8] !== v ||
          m[9] !== _ ||
          m[10] !== R
            ? ((e =
                !v || R || null == h || Z
                  ? null
                  : (0, l.jsx)("img", {
                      ref: $,
                      alt: F.title || F.alt,
                      onError: () => {
                        ;(U({ blob: h.blob, size: null }), _())
                      },
                      className: "size-full object-contain",
                    })),
              (m[3] = F.alt),
              (m[4] = F.title),
              (m[5] = h),
              (m[6] = Z),
              (m[7] = $),
              (m[8] = v),
              (m[9] = _),
              (m[10] = R),
              (m[11] = e))
            : (e = m[11]),
          m[12] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, l.jsx)("span", {
                className: "pointer-events-none absolute inset-0 flex items-center justify-center",
                children: (0, l.jsx)(M.Tv9, {}),
              })),
              (m[12] = t))
            : (t = m[12]),
          m[13] !== e
            ? ((n = (0, l.jsxs)("span", {
                className:
                  "relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl bg-surface-secondary text-secondary",
                children: [e, t],
              })),
              (m[13] = e),
              (m[14] = n))
            : (n = m[14]),
          n
        )
      }
      let Q = null
      if (H) {
        let e,
          t,
          n,
          o,
          r = v ? "status" : void 0
        ;(m[15] !== z || m[16] !== v
          ? ((e = !z && v ? (0, l.jsx)(j.X, { as: "span", size: "fill" }) : null),
            (m[15] = z),
            (m[16] = v),
            (m[17] = e))
          : (e = m[17]),
          m[18] !== z || m[19] !== v
            ? ((t =
                z || v
                  ? null
                  : (0, l.jsx)("span", { className: "block size-full bg-secondary-soft-alpha", "aria-hidden": !0 })),
              (m[18] = z),
              (m[19] = v),
              (m[20] = t))
            : (t = m[20]),
          m[21] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, l.jsx)("span", {
                className: "sr-only",
                children: (0, l.jsx)(w.A, {
                  id: "codex.page.preview.imageLoading",
                  defaultMessage: "Loading image\u2026",
                }),
              })),
              (m[21] = n))
            : (n = m[21]),
          m[22] !== r || m[23] !== e || m[24] !== t
            ? ((o = (0, l.jsxs)("span", { className: "absolute inset-0", role: r, children: [e, t, n] })),
              (m[22] = r),
              (m[23] = e),
              (m[24] = t),
              (m[25] = o))
            : (o = m[25]),
          (Q = o))
      } else if (!K) {
        let e, t, n, o, r
        m[26] !== G || m[27] !== I
          ? ((e = G || null == I ? (0, l.jsx)(M.pYT, {}) : null), (m[26] = G), (m[27] = I), (m[28] = e))
          : (e = m[28])
        let a = P ? void 0 : "sr-only"
        ;(m[29] !== G
          ? ((t = G
              ? (0, l.jsx)(w.A, { id: "codex.page.preview.imageEmpty", defaultMessage: "No image added" })
              : (0, l.jsx)(w.A, { id: "codex.page.preview.imageUnavailable", defaultMessage: "Image unavailable" })),
            (m[29] = G),
            (m[30] = t))
          : (t = m[30]),
          m[31] !== a || m[32] !== t
            ? ((n = (0, l.jsx)("span", { role: "status", className: a, children: t })),
              (m[31] = a),
              (m[32] = t),
              (m[33] = n))
            : (n = m[33]),
          m[34] !== G || m[35] !== L || m[36] !== I || m[37] !== P
            ? ((o =
                G || null == I
                  ? null
                  : (0, l.jsx)(C.$, {
                      "aria-label": L.formatMessage({
                        id: "codex.page.preview.retryImage",
                        defaultMessage: "Retry loading image",
                      }),
                      color: "ghostSecondary",
                      size: "compact",
                      uniform: !P,
                      onClick: I,
                      children: P
                        ? (0, l.jsx)(w.A, { id: "codex.page.preview.imageRetry", defaultMessage: "Try again" })
                        : (0, l.jsx)(M._7Q, {}),
                    })),
              (m[34] = G),
              (m[35] = L),
              (m[36] = I),
              (m[37] = P),
              (m[38] = o))
            : (o = m[38]),
          m[39] !== e || m[40] !== n || m[41] !== o
            ? ((r = (0, l.jsxs)("span", {
                className:
                  "absolute inset-0 flex flex-col items-center justify-center gap-2 overflow-hidden bg-secondary-soft-alpha p-2 text-center text-sm text-secondary select-none",
                children: [e, n, o],
              })),
              (m[39] = e),
              (m[40] = n),
              (m[41] = o),
              (m[42] = r))
            : (r = m[42]),
          (Q = r))
      }
      let J = (H && v) || void 0,
        W = q?.alignment
      m[43] !== F.src
        ? ((n = null == F.src ? "full" : ((0, p.hh)(F.src) ?? "full")), (m[43] = F.src), (m[44] = n))
        : (n = m[44])
      let X = q ?? (K ? V.size : null),
        Y = q?.crop ?? null
      return (
        m[45] !== g.container
          ? ((r = () => g.container.focus({ preventScroll: !0 })), (m[45] = g.container), (m[46] = r))
          : (r = m[46]),
        m[47] !== z || m[48] !== q?.blurhash || m[49] !== q?.blurhashAlpha || m[50] !== v || m[51] !== H
          ? ((a = z
              ? (0, l.jsx)(N.h, {
                  visible: H,
                  blurhash: v ? q?.blurhash : null,
                  blurhashAlpha: v ? q?.blurhashAlpha : void 0,
                })
              : null),
            (m[47] = z),
            (m[48] = q?.blurhash),
            (m[49] = q?.blurhashAlpha),
            (m[50] = v),
            (m[51] = H),
            (m[52] = a))
          : (a = m[52]),
        m[53] !== F.alt ||
        m[54] !== F.title ||
        m[55] !== z ||
        m[56] !== h ||
        m[57] !== g.inGallery ||
        m[58] !== $ ||
        m[59] !== v ||
        m[60] !== K ||
        m[61] !== H ||
        m[62] !== _ ||
        m[63] !== R
          ? ((d =
              v && !R && null != h
                ? (0, l.jsx)(E.w, {
                    revealing: z && H,
                    ref: $,
                    alt: F.alt,
                    className: (0, y.A)(
                      "col-start-1 row-start-1 block size-full",
                      g.inGallery ? "object-cover" : "object-fill",
                      !K && "opacity-0",
                    ),
                    draggable: !1,
                    title: F.title ?? void 0,
                    onLoad: (e) =>
                      U({
                        blob: h.blob,
                        size: { width: e.currentTarget.naturalWidth, height: e.currentTarget.naturalHeight },
                      }),
                    onError: () => {
                      ;(U({ blob: h.blob, size: null }), _())
                    },
                  })
                : null),
            (m[53] = F.alt),
            (m[54] = F.title),
            (m[55] = z),
            (m[56] = h),
            (m[57] = g.inGallery),
            (m[58] = $),
            (m[59] = v),
            (m[60] = K),
            (m[61] = H),
            (m[62] = _),
            (m[63] = R),
            (m[64] = d))
          : (d = m[64]),
        m[65] !== F.src ||
        m[66] !== g.inGallery ||
        m[67] !== g.inListItem ||
        m[68] !== g.inTableCell ||
        m[69] !== O ||
        m[70] !== Q ||
        m[71] !== W ||
        m[72] !== n ||
        m[73] !== X ||
        m[74] !== Y ||
        m[75] !== r ||
        m[76] !== a ||
        m[77] !== d
          ? ((c = (0, l.jsxs)(A.q, {
              alignment: W,
              source: F.src,
              inGallery: g.inGallery,
              inTableCell: g.inTableCell,
              inListItem: g.inListItem,
              layout: O,
              overlay: Q,
              display: n,
              placeholder: !1,
              size: X,
              crop: Y,
              onResize: null,
              onCrop: null,
              onRestoreFocus: r,
              children: [a, d],
            })),
            (m[65] = F.src),
            (m[66] = g.inGallery),
            (m[67] = g.inListItem),
            (m[68] = g.inTableCell),
            (m[69] = O),
            (m[70] = Q),
            (m[71] = W),
            (m[72] = n),
            (m[73] = X),
            (m[74] = Y),
            (m[75] = r),
            (m[76] = a),
            (m[77] = d),
            (m[78] = c))
          : (c = m[78]),
        m[79] !== c || m[80] !== J
          ? ((f = (0, l.jsx)("span", { className: "block", "aria-busy": J, children: c })),
            (m[79] = c),
            (m[80] = J),
            (m[81] = f))
          : (f = m[81]),
        f
      )
    }
    function I(e) {
      let t,
        n,
        r = (0, o.c)(9),
        { pageId: a, registry: s, active: c } = e,
        u = void 0 === c || c,
        f = (0, i.useSyncExternalStore)(s.subscribe, s.getSnapshot)
      if (r[0] !== u || r[1] !== f || r[2] !== a) {
        let e
        ;(r[4] !== u || r[5] !== a
          ? ((e = (e, t) =>
              (0, d.createPortal)((0, l.jsx)(_, { entry: e, pageId: a, active: u }), e.container, String(t))),
            (r[4] = u),
            (r[5] = a),
            (r[6] = e))
          : (e = r[6]),
          (t = f.map(e)),
          (r[0] = u),
          (r[1] = f),
          (r[2] = a),
          (r[3] = t))
      } else t = r[3]
      return (r[7] !== t ? ((n = (0, l.jsx)(l.Fragment, { children: t })), (r[7] = t), (r[8] = n)) : (n = r[8]), n)
    }
    function _(e) {
      let t,
        n,
        a,
        d,
        f,
        m,
        g,
        h,
        v,
        y,
        k = (0, o.c)(40),
        { entry: w, pageId: C, active: M } = e,
        j = (0, s.gh)(x.u),
        S = (0, s.Ul)(b.DO),
        A = (0, s.Ul)(c.chatGptAuthenticatedUserId$),
        E = (0, s.Ul)(u.pagesEnabled$),
        [N, T] = (0, i.useState)(z),
        [R, I] = (0, i.useState)(!0)
      ;(k[0] !== w.container || k[1] !== N
        ? ((t = () => {
            if (N || "u" < typeof IntersectionObserver) return
            let e = new IntersectionObserver((t) => {
              t.some(L) && (T(!0), e.disconnect())
            })
            return (e.observe(w.container), () => e.disconnect())
          }),
          (n = [w.container, N]),
          (k[0] = w.container),
          (k[1] = N),
          (k[2] = t),
          (k[3] = n))
        : ((t = k[2]), (n = k[3])),
        (0, i.useEffect)(t, n))
      let { attrs: _ } = w,
        O = E && null != S
      k[4] !== _.src ? ((a = null == _.src ? null : (0, p.Fp)(_.src)), (k[4] = _.src), (k[5] = a)) : (a = k[5])
      let P = a
      k[6] !== S || k[7] !== w.mediaType || k[8] !== P || k[9] !== C || k[10] !== R || k[11] !== A
        ? ((d = [...(0, b.Vd)(S, C), "preview", A, w.mediaType ?? "image", P, R]),
          (k[6] = S),
          (k[7] = w.mediaType),
          (k[8] = P),
          (k[9] = C),
          (k[10] = R),
          (k[11] = A),
          (k[12] = d))
        : (d = k[12])
      let D = d
      k[13] !== D || k[14] !== j.queryClient
        ? ((f = (e) =>
            j.queryClient.getQueryCache().subscribe((t) => {
              ;("added" === t.type || "updated" === t.type || "removed" === t.type) &&
                (0, r.MK)({ queryKey: D, exact: !0 }, t.query) &&
                e()
            })),
          (k[13] = D),
          (k[14] = j.queryClient),
          (k[15] = f))
        : (f = k[15])
      let B = f
      k[16] !== D || k[17] !== j.queryClient
        ? ((m = () => null != j.queryClient.getQueryData(D)), (k[16] = D), (k[17] = j.queryClient), (k[18] = m))
        : (m = k[18])
      let V = m,
        U = (0, i.useSyncExternalStore)(B, V)
      k[19] !== M ||
      k[20] !== O ||
      k[21] !== w.mediaType ||
      k[22] !== P ||
      k[23] !== N ||
      k[24] !== C ||
      k[25] !== D ||
      k[26] !== R
        ? ((g =
            M &&
            N &&
            O &&
            null != P &&
            (0, l.jsx)(q, { pageId: C, fileId: P, thumbnail: R, thumbnailOnly: "video" === w.mediaType, queryKey: D })),
          (k[19] = M),
          (k[20] = O),
          (k[21] = w.mediaType),
          (k[22] = P),
          (k[23] = N),
          (k[24] = C),
          (k[25] = D),
          (k[26] = R),
          (k[27] = g))
        : (g = k[27])
      let $ = U ? "image" : "empty",
        K = M && O && null != P
      return (
        k[28] === Symbol.for("react.memo_cache_sentinel") ? ((h = () => I(!1)), (k[28] = h)) : (h = k[28]),
        k[29] !== O || k[30] !== w || k[31] !== N || k[32] !== D || k[33] !== B || k[34] !== $ || k[35] !== K
          ? ((v = (0, l.jsx)(
              F,
              { entry: w, queryKey: D, subscribe: B, canRead: O, canRetry: K, isVisible: N, onThumbnailError: h },
              $,
            )),
            (k[29] = O),
            (k[30] = w),
            (k[31] = N),
            (k[32] = D),
            (k[33] = B),
            (k[34] = $),
            (k[35] = K),
            (k[36] = v))
          : (v = k[36]),
        k[37] !== v || k[38] !== g
          ? ((y = (0, l.jsxs)(l.Fragment, { children: [g, v] })), (k[37] = v), (k[38] = g), (k[39] = y))
          : (y = k[39]),
        y
      )
    }
    function L(e) {
      return e.isIntersecting
    }
    function z() {
      return "u" < typeof IntersectionObserver
    }
    function F(e) {
      let t,
        n,
        r,
        a,
        d = (0, o.c)(22),
        { entry: c, queryKey: u, subscribe: f, canRead: m, canRetry: g, isVisible: p, onThumbnailError: h } = e,
        b = (0, s.gh)(x.u)
      d[0] !== u || d[1] !== b.queryClient
        ? ((t = () => b.queryClient.getQueryState(u)), (d[0] = u), (d[1] = b.queryClient), (d[2] = t))
        : (t = d[2])
      let v = t,
        y = (0, i.useSyncExternalStore)(f, v),
        k = y?.data,
        w = m ? (k ?? void 0) : void 0,
        C = y?.status === "error",
        M = y?.fetchStatus === "fetching",
        j = !m
      return (
        d[3] !== g || d[4] !== u || d[5] !== b.queryClient
          ? ((n = g ? () => void b.queryClient.refetchQueries({ queryKey: u, exact: !0 }) : void 0),
            (d[3] = g),
            (d[4] = u),
            (d[5] = b.queryClient),
            (d[6] = n))
          : (n = d[6]),
        d[7] !== k?.isThumbnail || d[8] !== c || d[9] !== h || d[10] !== u || d[11] !== b.queryClient
          ? ((r = () => {
              ;(b.queryClient.invalidateQueries({ exact: !0, queryKey: u, refetchType: "none" }),
                k?.isThumbnail && "video" !== c.mediaType && h())
            }),
            (d[7] = k?.isThumbnail),
            (d[8] = c),
            (d[9] = h),
            (d[10] = u),
            (d[11] = b.queryClient),
            (d[12] = r))
          : (r = d[12]),
        d[13] !== c ||
        d[14] !== p ||
        d[15] !== w ||
        d[16] !== C ||
        d[17] !== M ||
        d[18] !== j ||
        d[19] !== n ||
        d[20] !== r
          ? ((a = (0, l.jsx)(R, {
              entry: c,
              data: w,
              isError: C,
              isFetching: M,
              isVisible: p,
              unavailable: j,
              onRetry: n,
              onImageError: r,
            })),
            (d[13] = c),
            (d[14] = p),
            (d[15] = w),
            (d[16] = C),
            (d[17] = M),
            (d[18] = j),
            (d[19] = n),
            (d[20] = r),
            (d[21] = a))
          : (a = d[21]),
        a
      )
    }
    function q(e) {
      let t,
        n,
        l,
        r = (0, o.c)(12),
        { pageId: i, fileId: d, thumbnail: y, thumbnailOnly: k, queryKey: w } = e,
        C = (0, s.gh)(x.u),
        M = (0, s.Ul)(b.DO),
        j = (0, s.Ul)(c.chatGptAuthenticatedUserId$)
      return (
        r[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = { pageHoverPreviewImage: !0 }), (r[0] = t))
          : (t = r[0]),
        r[1] !== M || r[2] !== d || r[3] !== i || r[4] !== C || r[5] !== y || r[6] !== k || r[7] !== j
          ? ((n = async (e) => {
              let { signal: t } = e,
                n = () => {
                  if (
                    (t.throwIfAborted(),
                    !C.get(u.pagesEnabled$) || C.get(b.DO) !== M || C.get(c.chatGptAuthenticatedUserId$) !== j)
                  )
                    throw Error("The Page preview is no longer active")
                }
              if ((n(), d === p.SA)) {
                let e = await fetch(h.sm, { signal: t })
                if (!e.ok) throw Error("Could not load the built-in Page banner")
                let l = await e.blob()
                return (n(), { blob: l, isThumbnail: !1 })
              }
              if (k) {
                let e = await (0, f.kd)({
                  beforeRequest: n,
                  fileId: d,
                  maxBytes: 2097152,
                  pageId: i,
                  signal: t,
                  thumbnail: !0,
                })
                return (
                  n(),
                  "ready" === e.status && e.isComplete && e.blob.type.startsWith("image/")
                    ? { blob: e.blob, isThumbnail: !0 }
                    : null
                )
              }
              let l = await (0, m.z)({
                assertReadable: n,
                fileId: d,
                getPageMetadata: () => (0, g.r)(C, i),
                pageId: i,
                signal: t,
                thumbnail: y,
              })
              return (n(), l)
            }),
            (r[1] = M),
            (r[2] = d),
            (r[3] = i),
            (r[4] = C),
            (r[5] = y),
            (r[6] = k),
            (r[7] = j),
            (r[8] = n))
          : (n = r[8]),
        r[9] !== w || r[10] !== n
          ? ((l = {
              queryKey: w,
              gcTime: v.D.FIVE_MINUTES,
              meta: t,
              retry: !1,
              staleTime: v.D.FIVE_MINUTES,
              queryFn: n,
            }),
            (r[9] = w),
            (r[10] = n),
            (r[11] = l))
          : (l = r[11]),
        (0, a.I)(l),
        null
      )
    }
  },
  m9m6(e, t, n) {
    var l = n("YG86"),
      o = n("tINb")
    let r = new WeakMap()
    function a(e, t) {
      return 0 === e.length
        ? null
        : 1 === e.length
          ? e[0].node
          : t.copy(l.FK.fromArray(e.flatMap(({ node: e }) => (e.type === t.type ? [...e.content.content] : [e]))))
    }
    n.d(
      t,
      {},
      {
        N: function (e, t) {
          let n = r.get(e)
          if (n?.markdown === t) return n.projection
          let l = (0, o.f3)(
              t.parse(""),
              e.blocks.map(({ unit: e }) => e),
              t,
            ),
            a = (0, o.T4)(l, t, e.blocks.length),
            s = (0, o.FJ)(l),
            i = []
          s.forEach((e, t) => i.push({ from: t, to: t + e.nodeSize, node: e }))
          let d = new Map(),
            c = new Map()
          ;(a.length !== e.blocks.length || a.some((e) => null == e) || (0 === i.length && e.blocks.length > 0)) &&
            i.splice(0, i.length, { from: 0, to: s.content.size, node: s })
          let u = 0
          for (let t = 0; t < e.blocks.length; t++) {
            let n = a[t]
            for (; u + 1 < i.length && i[u + 1].from <= (n?.from ?? 0);) u++
            let l = i[u]
            ;(null != l && d.set(e.blocks[t].id, l),
              null != n &&
                a.length === e.blocks.length &&
                c.set(e.blocks[t].id, { from: n.from, to: n.from + n.node.nodeSize, node: n.node }))
          }
          let f = { document: s, blocks: d, blockRanges: c, roots: i }
          return (r.set(e, { markdown: t, projection: f }), f)
        },
        a: function (e, t) {
          let n = new Map(),
            l = 0,
            o = (e) => {
              let t = e,
                l = n.get(t)
              for (; null != l;) {
                let e = n.get(l)
                ;(null != e && n.set(t, e), (t = l), (l = e))
              }
              return (t !== e && n.set(e, t), t)
            },
            r = (e, t) => {
              let r = o(e),
                a = o(t)
              r !== a && (n.set(r, a), l++)
            }
          for (let [n, l] of e.blocks) {
            let e = t.blocks.get(n)
            null != e && r(l, e)
          }
          let s = (e) => {
            let t = new Map()
            e.roots.forEach((e, n) => {
              let l = o(e),
                r = t.get(l)
              null == r ? t.set(l, { root: e, start: n, end: n }) : (r.end = n)
            })
            let n = [...t.values()].sort((e, t) => e.start - t.start),
              l = n[0]
            for (let t = 1; t <= n.length; t++) {
              let o = n[t]
              if (null != o && o.start <= l.end) {
                l.end = Math.max(l.end, o.end)
                continue
              }
              if (null != l) for (let t = l.start; t <= l.end; t++) r(l.root, e.roots[t])
              l = o
            }
          }
          for (let n = 0; n < 4; n++) {
            let o = l
            if ((s(e), s(t), l === o)) break
            if (3 === n) {
              let n = [...e.roots, ...t.roots]
              for (let e of n) r(n[0], e)
            }
          }
          let i = (e, t) => {
            let n = new Set(t.roots.map(o)),
              l = null
            for (let t of e.roots) n.has(o(t)) ? (l = null) : (null != l && r(t, l), (l = t))
          }
          ;(i(e, t), i(t, e))
          let d = new Map()
          for (let [n, l] of [
            ["before", e],
            ["after", t],
          ])
            for (let e of l.roots) {
              let t = o(e),
                l = d.get(t)
              ;(null == l && ((l = { before: [], after: [] }), d.set(t, l)), l[n].push(e))
            }
          let c = new Map()
          for (let [n, l] of d) {
            let o = l.after[0]?.from ?? t.document.content.size
            c.set(n, {
              before: a(l.before, e.document),
              after: a(l.after, t.document),
              from: o,
              to: l.after.at(-1)?.to ?? o,
            })
          }
          let u = new Map()
          for (let n of [e, t])
            for (let [e, t] of n.blocks) {
              let n = c.get(o(t))
              null != n && u.set(e, n)
            }
          return u
        },
      },
    )
  },
  NDpU(e, t, n) {
    n.d(t, { M: () => eo })
    var l = n("alUj"),
      o = n("niyd"),
      r = n("sSh9"),
      a = n("LpCf"),
      s = n("fo2r"),
      i = n("dBFN"),
      d = n("AApV"),
      c = n("ho10"),
      u = n("VsZQ"),
      f = n("Uokk"),
      m = n("Ot7V"),
      g = n("b8aL"),
      p = n("GjFs"),
      h = n("aQLA"),
      b = n("L0Gp"),
      x = n("Tima"),
      v = n("MrSV"),
      y = n("rFJP"),
      k = n("Gxx1"),
      w = n("NnV7"),
      C = n("OWtl")
    function M(e) {
      let t,
        n,
        r,
        a,
        s,
        i = (0, o.c)(9),
        { change: c, target: u, view: f } = e,
        m = (0, d.useRef)(null)
      ;(i[0] !== c || i[1] !== u || i[2] !== f
        ? ((t = () => {
            let e = m.current,
              t = e?.parentElement,
              n = c?.id === "title" ? t?.querySelector("h1") : u,
              l = t?.querySelector("[data-page-reading-column]")
            if (null == c || null == n || null == e || null == t || null == l) return
            let o = [n],
              r = f.current
            "title" !== c.id &&
              "diff" !== c.mode &&
              "removed" !== c.kind &&
              null != c.after &&
              null != r &&
              r.state.doc.nodesBetween(c.from, c.to, (e, t) => {
                let n = r.nodeDOM(t)
                return (n instanceof HTMLElement && o.push(n), !1)
              })
            let a = () => {
              let r = t.getBoundingClientRect(),
                a = n.getBoundingClientRect(),
                s = l.getBoundingClientRect(),
                i = t.currentCSSZoom || 1,
                d = s.left,
                c = s.right,
                u = a.bottom
              for (let e of o)
                for (let t of ((u = Math.max(u, e.getBoundingClientRect().bottom)),
                e.querySelectorAll("[data-page-block-viewport]"))) {
                  let e = t.getBoundingClientRect()
                  ;((d = Math.min(d, e.left)), (c = Math.max(c, e.right)))
                }
              ;((e.style.top = `${(a.top - r.top) / i + t.scrollTop}px`),
                (e.style.left = `${(d - r.left) / i + t.scrollLeft}px`),
                (e.style.width = `${(c - d) / i}px`),
                (e.style.height = `${(u - a.top) / i}px`))
            }
            a()
            let s = new ResizeObserver(a)
            return (
              o.forEach((e) => s.observe(e)),
              s.observe(t),
              null != l.parentElement && s.observe(l.parentElement),
              () => s.disconnect()
            )
          }),
          (n = [c, u, f]),
          (i[0] = c),
          (i[1] = u),
          (i[2] = f),
          (i[3] = t),
          (i[4] = n))
        : ((t = i[3]), (n = i[4])),
        (0, d.useLayoutEffect)(t, n))
      let g = null == c
      return (
        i[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, l.jsx)("span", { className: "absolute -inset-x-2 -inset-y-1 rounded-md bg-text/5" })),
            (a = (0, l.jsx)("span", { className: "absolute inset-y-0 end-full me-4 w-0.5 rounded-full bg-text-info" })),
            (i[5] = r),
            (i[6] = a))
          : ((r = i[5]), (a = i[6])),
        i[7] !== g
          ? ((s = (0, l.jsxs)("span", {
              ref: m,
              className: "pointer-events-none absolute select-none",
              hidden: g,
              "aria-hidden": !0,
              "data-markdown-copy": "exclude",
              children: [r, a],
            })),
            (i[7] = g),
            (i[8] = s))
          : (s = i[8]),
        s
      )
    }
    var j = n("YG86"),
      S = n("H5Qk"),
      A = n("d3AA")
    function E(e) {
      let t,
        n,
        r = (0, o.c)(16),
        { change: a } = e,
        s = a.after ?? a.before
      r[0] !== s ? ((t = N(s)), (r[0] = s), (r[1] = t)) : (t = r[1])
      let i = t
      if ("added" === a.kind) {
        let e
        return (
          r[2] !== i
            ? ((e = (0, l.jsx)(f.A, {
                id: "codex.page.versions.comparison.contentAdded",
                defaultMessage:
                  "{content, select, paragraph {Paragraph added} heading {Heading added} table {Table added} checklist {Checklist added} list {List added} code {Code added} sections {Sections added} other {Content added}}",
                values: { content: i },
              })),
              (r[2] = i),
              (r[3] = e))
            : (e = r[3]),
          e
        )
      }
      if ("removed" === a.kind) {
        let e, t
        return (
          r[4] !== a.before ? ((e = N(a.before)), (r[4] = a.before), (r[5] = e)) : (e = r[5]),
          r[6] !== e
            ? ((t = (0, l.jsx)(f.A, {
                id: "codex.page.versions.comparison.contentRemoved",
                defaultMessage:
                  "{content, select, paragraph {Paragraph removed} heading {Heading removed} table {Table removed} checklist {Checklist removed} list {List removed} code {Code removed} sections {Sections removed} other {Content removed}}",
                values: { content: e },
              })),
              (r[6] = e),
              (r[7] = t))
            : (t = r[7]),
          t
        )
      }
      if (
        a.blockIds.length > 1 &&
        "before" === a.mode &&
        (a.before?.type.name === "doc" || a.after?.type.name === "doc")
      ) {
        let e
        return (
          r[8] !== i
            ? ((e = (0, l.jsx)(f.A, {
                id: "codex.page.versions.comparison.groupedContentChanged",
                defaultMessage:
                  "{content, select, sections {Content changed across sections} other {Several passages changed}}",
                values: { content: i },
              })),
              (r[8] = i),
              (r[9] = e))
            : (e = r[9]),
          e
        )
      }
      if (a.formattingRanges.length > 0 && "marker" === a.mode) {
        let e
        return (
          r[10] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, l.jsx)(f.A, {
                id: "codex.page.versions.comparison.inlineFormattingChanged",
                defaultMessage: "Formatting changed",
              })),
              (r[10] = e))
            : (e = r[10]),
          e
        )
      }
      if (a.blockPresentationChanged) {
        let e
        if (a.contentChanged) {
          let e
          return (
            r[11] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, l.jsx)(f.A, {
                  id: "codex.page.versions.comparison.contentAndLayoutChanged",
                  defaultMessage: "Content and layout changed",
                })),
                (r[11] = e))
              : (e = r[11]),
            e
          )
        }
        return (
          r[12] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, l.jsx)(f.A, {
                id: "codex.page.versions.comparison.layoutChanged",
                defaultMessage: "Layout changed",
              })),
              (r[12] = e))
            : (e = r[12]),
          e
        )
      }
      if (a.tableStructureChanged && a.before?.type.name === "table" && a.after?.type.name === "table") {
        let e
        return (
          r[13] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, l.jsx)(f.A, {
                id: "codex.page.versions.comparison.tableStructure",
                defaultMessage: "Table structure changed",
              })),
              (r[13] = e))
            : (e = r[13]),
          e
        )
      }
      let d = null != a.before && null != a.after && a.before.type !== a.after.type ? "content" : i
      return (
        r[14] !== d
          ? ((n = (0, l.jsx)(f.A, {
              id: "codex.page.versions.comparison.contentEdited",
              defaultMessage:
                "{content, select, paragraph {Paragraph edited} heading {Heading changed} table {Table changed} checklist {Checklist changed} list {List changed} code {Code changed} sections {Sections changed} other {Content changed}}",
              values: { content: d },
            })),
            (r[14] = d),
            (r[15] = n))
          : (n = r[15]),
        n
      )
    }
    function N(e) {
      if (null == e) return "content"
      if ("doc" === e.type.name)
        return e.content.content.some((e) => "heading" === e.type.name) ? "sections" : "content"
      if ("paragraph" === e.type.name && e.content.content.some((e) => !e.isText && "hard_break" !== e.type.name))
        return "content"
      if (["list", "ordered_list"].includes(e.type.name)) {
        let t = !1
        return (e.descendants((e) => !(t = t || "task_list_item" === e.type.name)), t ? "checklist" : "list")
      }
      return "code_block" === e.type.name ? "code" : e.type.name
    }
    var T = n("ygO2"),
      R = n("nzx4"),
      I = n("VS5n")
    function _(e) {
      let t,
        n,
        r,
        a,
        s,
        i,
        c = (0, o.c)(28),
        { links: u } = e,
        [m, g] = (0, d.useState)(!1),
        p = (0, d.useId)()
      c[0] !== u.after || c[1] !== u.before
        ? ((t = [...u.before, ...u.after].every(z)), (c[0] = u.after), (c[1] = u.before), (c[2] = t))
        : (t = c[2])
      let h = t
      c[3] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = (0, l.jsx)(f.A, {
            id: "codex.page.versions.comparison.linkTargetsChanged",
            defaultMessage: "Link updated",
          })),
          (c[3] = n))
        : (n = c[3])
      let b = n
      if (h && 1 === u.before.length && 1 === u.after.length) {
        let e
        ;(c[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)(f.A, {
              id: "codex.page.versions.comparison.fileReferencesChanged",
              defaultMessage: "File replaced",
            })),
            (c[4] = e))
          : (e = c[4]),
          (b = e))
      } else if (h && 0 === u.before.length) {
        let e
        ;(c[5] !== u.after.length
          ? ((e = (0, l.jsx)(f.A, {
              id: "codex.page.versions.comparison.filesAdded",
              defaultMessage: "{count, plural, one {File added} other {Files added}}",
              values: { count: u.after.length },
            })),
            (c[5] = u.after.length),
            (c[6] = e))
          : (e = c[6]),
          (b = e))
      } else if (h && 0 === u.after.length) {
        let e
        ;(c[7] !== u.before.length
          ? ((e = (0, l.jsx)(f.A, {
              id: "codex.page.versions.comparison.filesRemoved",
              defaultMessage: "{count, plural, one {File removed} other {Files removed}}",
              values: { count: u.before.length },
            })),
            (c[7] = u.before.length),
            (c[8] = e))
          : (e = c[8]),
          (b = e))
      } else if (0 === u.before.length) {
        let e
        ;(c[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)(f.A, { id: "codex.page.versions.comparison.linkAdded", defaultMessage: "Link added" })),
            (c[9] = e))
          : (e = c[9]),
          (b = e))
      } else if (0 === u.after.length) {
        let e
        ;(c[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)(f.A, {
              id: "codex.page.versions.comparison.linkRemoved",
              defaultMessage: "Link removed",
            })),
            (c[10] = e))
          : (e = c[10]),
          (b = e))
      } else if (h) {
        let e
        ;(c[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)(f.A, {
              id: "codex.page.versions.comparison.filesChanged",
              defaultMessage: "Files changed",
            })),
            (c[11] = e))
          : (e = c[11]),
          (b = e))
      }
      return (
        c[12] !== b
          ? ((r = (0, l.jsx)(R.Wv, {
              asChild: !0,
              children: (0, l.jsx)(T.$, { color: "ghostSecondary", size: "inline", children: b }),
            })),
            (c[12] = b),
            (c[13] = r))
          : (r = c[13]),
        c[14] !== h || c[15] !== b || c[16] !== u.after || c[17] !== u.before || c[18] !== m || c[19] !== p
          ? ((a = m
              ? (0, l.jsxs)("div", {
                  className: "flex min-w-0 flex-col gap-3 p-2 text-sm",
                  children: [
                    (0, l.jsx)(R.eO, { id: p, className: "sr-only", children: b }),
                    h && 1 === u.before.length && 1 === u.after.length && u.before[0].text === u.after[0].text
                      ? (0, l.jsx)("p", {
                          className: "text-secondary",
                          children: (0, l.jsx)(f.A, {
                            id: "codex.page.versions.comparison.sameNameReplacement",
                            defaultMessage: "The linked file was replaced with a different file of the same name",
                          }),
                        })
                      : null,
                    u.before.length > 0
                      ? (0, l.jsx)(F, { links: u.before, before: !0, changed: u.after.length > 0, filesOnly: h })
                      : null,
                    u.after.length > 0
                      ? (0, l.jsx)(F, { links: u.after, before: !1, changed: u.before.length > 0, filesOnly: h })
                      : null,
                  ],
                })
              : null),
            (c[14] = h),
            (c[15] = b),
            (c[16] = u.after),
            (c[17] = u.before),
            (c[18] = m),
            (c[19] = p),
            (c[20] = a))
          : (a = c[20]),
        c[21] !== a || c[22] !== p
          ? ((s = (0, l.jsx)(R.hl, { "aria-labelledby": p, opaque: !0, onEscapeKeyDown: L, children: a })),
            (c[21] = a),
            (c[22] = p),
            (c[23] = s))
          : (s = c[23]),
        c[24] !== m || c[25] !== r || c[26] !== s
          ? ((i = (0, l.jsxs)(R.AM, { open: m, onOpenChange: g, children: [r, s] })),
            (c[24] = m),
            (c[25] = r),
            (c[26] = s),
            (c[27] = i))
          : (i = c[27]),
        i
      )
    }
    function L(e) {
      return e.stopPropagation()
    }
    function z(e) {
      let { href: t } = e
      return null != (0, I.wv)(t)
    }
    function F(e) {
      let t,
        n,
        r,
        a,
        s = (0, o.c)(23),
        { links: i, before: d, changed: c, filesOnly: u } = e
      if (u && c && d) {
        let e
        ;(s[0] !== i.length
          ? ((e = (0, l.jsx)(f.A, {
              id: "codex.page.versions.comparison.previousFiles",
              defaultMessage: "{count, plural, one {Previous file} other {Previous files}}",
              values: { count: i.length },
            })),
            (s[0] = i.length),
            (s[1] = e))
          : (e = s[1]),
          (t = e))
      } else if (u && c) {
        let e
        ;(s[2] !== i.length
          ? ((e = (0, l.jsx)(f.A, {
              id: "codex.page.versions.comparison.newFiles",
              defaultMessage: "{count, plural, one {New file} other {New files}}",
              values: { count: i.length },
            })),
            (s[2] = i.length),
            (s[3] = e))
          : (e = s[3]),
          (t = e))
      } else if (u && d) {
        let e
        ;(s[4] !== i.length
          ? ((e = (0, l.jsx)(f.A, {
              id: "codex.page.versions.comparison.removedFiles",
              defaultMessage: "{count, plural, one {Removed file} other {Removed files}}",
              values: { count: i.length },
            })),
            (s[4] = i.length),
            (s[5] = e))
          : (e = s[5]),
          (t = e))
      } else if (u) {
        let e
        ;(s[6] !== i.length
          ? ((e = (0, l.jsx)(f.A, {
              id: "codex.page.versions.comparison.addedFiles",
              defaultMessage: "{count, plural, one {Added file} other {Added files}}",
              values: { count: i.length },
            })),
            (s[6] = i.length),
            (s[7] = e))
          : (e = s[7]),
          (t = e))
      } else if (c && d) {
        let e
        ;(s[8] !== i.length
          ? ((e = (0, l.jsx)(f.A, {
              id: "codex.page.versions.comparison.previousDestinations",
              defaultMessage: "{count, plural, one {Previous destination} other {Previous destinations}}",
              values: { count: i.length },
            })),
            (s[8] = i.length),
            (s[9] = e))
          : (e = s[9]),
          (t = e))
      } else if (c) {
        let e
        ;(s[10] !== i.length
          ? ((e = (0, l.jsx)(f.A, {
              id: "codex.page.versions.comparison.newDestinations",
              defaultMessage: "{count, plural, one {New destination} other {New destinations}}",
              values: { count: i.length },
            })),
            (s[10] = i.length),
            (s[11] = e))
          : (e = s[11]),
          (t = e))
      } else if (d) {
        let e
        ;(s[12] !== i.length
          ? ((e = (0, l.jsx)(f.A, {
              id: "codex.page.versions.comparison.removedDestinations",
              defaultMessage: "{count, plural, one {Removed destination} other {Removed destinations}}",
              values: { count: i.length },
            })),
            (s[12] = i.length),
            (s[13] = e))
          : (e = s[13]),
          (t = e))
      } else {
        let e
        ;(s[14] !== i.length
          ? ((e = (0, l.jsx)(f.A, {
              id: "codex.page.versions.comparison.addedDestinations",
              defaultMessage: "{count, plural, one {Added destination} other {Added destinations}}",
              values: { count: i.length },
            })),
            (s[14] = i.length),
            (s[15] = e))
          : (e = s[15]),
          (t = e))
      }
      return (
        s[16] !== t
          ? ((n = (0, l.jsx)("div", { className: "text-xs text-secondary select-none", children: t })),
            (s[16] = t),
            (s[17] = n))
          : (n = s[17]),
        s[18] !== i ? ((r = i.map(q)), (s[18] = i), (s[19] = r)) : (r = s[19]),
        s[20] !== n || s[21] !== r
          ? ((a = (0, l.jsxs)("div", { className: "flex min-w-0 flex-col gap-1", children: [n, r] })),
            (s[20] = n),
            (s[21] = r),
            (s[22] = a))
          : (a = s[22]),
        a
      )
    }
    function q(e, t) {
      let { href: n, text: o } = e,
        r = o
      return (
        (o && o !== n) ||
          (r =
            null != (0, I.wv)(n)
              ? (0, l.jsx)(f.A, { id: "codex.page.versions.comparison.unnamedFile", defaultMessage: "File" })
              : (0, l.jsx)(f.A, {
                  id: "codex.page.versions.comparison.unnamedLink",
                  defaultMessage: "Linked content",
                })),
        (0, l.jsxs)(
          "div",
          {
            className: "flex min-w-0 flex-col gap-1",
            children: [
              /^https?:\/\//iu.test(n)
                ? (0, l.jsx)("a", {
                    className: "break-words underline",
                    href: n,
                    onClick: (e) => (0, m.PQ)({ event: e, href: n, initiator: "markdown_link_click" }),
                    children: o || n,
                  })
                : (0, l.jsx)("span", { className: "break-words", children: r }),
              /^(?:project-file|library-file|visualize|page|space|chatgpt-conversation):/u.test(n) || n === o
                ? null
                : (0, l.jsx)("span", { className: "text-xs break-all text-secondary", children: n }),
            ],
          },
          t,
        )
      )
    }
    var O = n("EfgF"),
      P = n("f6KK"),
      D = n("WF9u"),
      B = n("dQ4w")
    function V(e) {
      return new P.k_({
        props: {
          nodeViews: {
            [B.oD]: (t, n) => {
              let { fileId: l, title: o } = B.TZ.parse(t.attrs),
                r = n.dom.ownerDocument.createElement("div")
              ;((r.className = "flex flex-col gap-1 py-2 text-sm"),
                r.setAttribute("data-markdown-copy", "code-block"),
                r.setAttribute("data-markdown-copy-text", (0, D._i)(l, o)))
              let a = n.dom.ownerDocument.createElement("div")
              a.textContent = o
              let s = n.dom.ownerDocument.createElement("div")
              return (
                (s.className = "text-secondary"),
                (s.textContent = e.formatMessage({
                  id: "codex.page.versions.comparison.visualizationUnavailable",
                  defaultMessage: "Interactive content can\u2019t be previewed in version history",
                })),
                r.append(a, s),
                { dom: r }
              )
            },
          },
        },
      })
    }
    function U(e) {
      let t,
        n,
        c,
        f,
        m,
        p,
        x,
        y = (0, o.c)(27),
        { pageId: w, content: M, movedRanges: j, moves: S, active: A } = e,
        E = void 0 === A || A,
        N = (0, s.gh)(C.u),
        T = (0, u.A)(),
        R = (0, d.useId)()
      y[0] !== R ? ((t = () => new b.N(R)), (y[0] = R), (y[1] = t)) : (t = y[1])
      let [I] = (0, d.useState)(t),
        [_] = (0, d.useState)(Z),
        [L] = (0, d.useState)(K)
      y[2] !== I ||
      y[3] !== M ||
      y[4] !== _ ||
      y[5] !== T ||
      y[6] !== L ||
      y[7] !== j ||
      y[8] !== S ||
      y[9] !== w ||
      y[10] !== N
        ? ((n = (e) => {
            if (null == e) return
            let t = []
            for (let n of S ?? []) {
              let l = e.ownerDocument.createElement("div")
              ;((l.className =
                "col-[reading] w-full min-w-0 max-w-(--page-reading-width) mx-auto text-xs text-secondary select-none"),
                l.setAttribute("data-markdown-copy", "exclude"),
                (l.textContent =
                  null == n.section
                    ? T.formatMessage(
                        {
                          id: "codex.page.versions.comparison.movedElsewhere",
                          defaultMessage: "{edited, select, true {Moved elsewhere and edited} other {Moved elsewhere}}",
                        },
                        { edited: n.edited },
                      )
                    : T.formatMessage(
                        {
                          id: "codex.page.versions.comparison.movedToSection",
                          defaultMessage:
                            "{edited, select, true {Moved to {section} and edited} other {Moved to {section}}}",
                        },
                        { edited: n.edited, section: n.section },
                      )),
                t.push(i.NZ.widget(n.from, l, { side: -1, ignoreSelection: !0 })))
            }
            for (let e of j ?? [])
              M.nodesBetween(
                e.from,
                e.to,
                (n, l) =>
                  !(l >= e.from) ||
                  !(l + n.nodeSize <= e.to) ||
                  (t.push(i.NZ.node(l, l + n.nodeSize, { class: "bg-text-info/10" })), !1),
              )
            let n = i.zF.create(M, t),
              l = (0, v.V)(e, M, {
                pageLinks: { scope: N, pageId: w, intl: T, icons: L },
                checkboxes: I,
                onOpenLink: $,
                plugins: [L.createPlugin(M.type.schema), _.plugin, V(T), new P.k_({ props: { decorations: () => n } })],
              })
            return () => l.destroy()
          }),
          (y[2] = I),
          (y[3] = M),
          (y[4] = _),
          (y[5] = T),
          (y[6] = L),
          (y[7] = j),
          (y[8] = S),
          (y[9] = w),
          (y[10] = N),
          (y[11] = n))
        : (n = y[11])
      let z = n
      return (
        y[12] !== z
          ? ((c = (0, l.jsx)("div", { ref: z, className: `${r.p.root} p-0`, style: a.w })), (y[12] = z), (y[13] = c))
          : (c = y[13]),
        y[14] !== I ? ((f = (0, l.jsx)(h.J, { editable: !1, registry: I })), (y[14] = I), (y[15] = f)) : (f = y[15]),
        y[16] !== L ? ((m = (0, l.jsx)(g.a, { registry: L })), (y[16] = L), (y[17] = m)) : (m = y[17]),
        y[18] !== E || y[19] !== _ || y[20] !== w
          ? ((p = (0, l.jsx)(k.C, { pageId: w, registry: _, active: E })),
            (y[18] = E),
            (y[19] = _),
            (y[20] = w),
            (y[21] = p))
          : (p = y[21]),
        y[22] !== c || y[23] !== f || y[24] !== m || y[25] !== p
          ? ((x = (0, l.jsxs)(l.Fragment, { children: [c, f, m, p] })),
            (y[22] = c),
            (y[23] = f),
            (y[24] = m),
            (y[25] = p),
            (y[26] = x))
          : (x = y[26]),
        x
      )
    }
    function $(e, t) {
      return (0, m.PQ)({ event: e, href: t, initiator: "markdown_link_click" })
    }
    function K() {
      return new p.k()
    }
    function Z() {
      return new y.k()
    }
    var G = n("l8Pf")
    function H(e) {
      let t,
        n,
        r,
        a,
        s,
        i = (0, o.c)(25),
        { pageId: c, origin: u, document: m, edited: g } = e,
        [p, h] = (0, d.useState)(!1),
        b = (0, d.useId)()
      if (null == u.section && g) {
        let e
        ;(i[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)(f.A, {
              id: "codex.page.versions.comparison.viewEditedMoveOrigin",
              defaultMessage: "Moved and edited \xb7 View original location",
            })),
            (i[0] = e))
          : (e = i[0]),
          (t = e))
      } else if (null == u.section) {
        let e
        ;(i[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)(f.A, {
              id: "codex.page.versions.comparison.viewMoveOrigin",
              defaultMessage: "Moved \xb7 View original location",
            })),
            (i[1] = e))
          : (e = i[1]),
          (t = e))
      } else if (g) {
        let e
        ;(i[2] !== u.section
          ? ((e = (0, l.jsx)(f.A, {
              id: "codex.page.versions.comparison.viewNamedEditedMoveOrigin",
              defaultMessage: "Moved from {section} \xb7 Edited",
              values: { section: u.section },
            })),
            (i[2] = u.section),
            (i[3] = e))
          : (e = i[3]),
          (t = e))
      } else {
        let e
        ;(i[4] !== u.section
          ? ((e = (0, l.jsx)(f.A, {
              id: "codex.page.versions.comparison.viewNamedMoveOrigin",
              defaultMessage: "Moved from {section}",
              values: { section: u.section },
            })),
            (i[4] = u.section),
            (i[5] = e))
          : (e = i[5]),
          (t = e))
      }
      return (
        i[6] !== t
          ? ((n = (0, l.jsx)(R.Wv, {
              asChild: !0,
              children: (0, l.jsx)(T.$, { color: "ghostSecondary", size: "inline", children: t }),
            })),
            (i[6] = t),
            (i[7] = n))
          : (n = i[7]),
        i[8] !== m ||
        i[9] !== p ||
        i[10] !== u.after ||
        i[11] !== u.before ||
        i[12] !== u.content ||
        i[13] !== u.movedRanges ||
        i[14] !== u.section ||
        i[15] !== c ||
        i[16] !== b
          ? ((r = p
              ? (0, l.jsxs)("div", {
                  className: `${G.A.PageDocumentTheme} flex min-h-0 flex-col gap-3 p-2 text-sm`,
                  children: [
                    (0, l.jsx)(R.eO, {
                      id: b,
                      className: "select-none",
                      children: (0, l.jsx)(f.A, {
                        id: "codex.page.versions.comparison.originalLocation",
                        defaultMessage: "Original location",
                      }),
                    }),
                    (0, l.jsxs)("section", {
                      className: "flex min-w-0 flex-col gap-3",
                      children: [
                        null != u.section ? (0, l.jsx)("p", { className: "font-medium", children: u.section }) : null,
                        null != u.before && u.before.textContent !== u.section
                          ? (0, l.jsx)("p", {
                              className: "line-clamp-3 text-secondary",
                              children: u.before.textBetween(0, u.before.content.size, " \xb7 "),
                            })
                          : null,
                        (0, l.jsx)(U, { pageId: c, content: (0, O.x)(u.content, m), movedRanges: u.movedRanges }),
                        null != u.after
                          ? (0, l.jsx)("p", {
                              className: "line-clamp-3 text-secondary",
                              children: u.after.textBetween(0, u.after.content.size, " \xb7 "),
                            })
                          : null,
                      ],
                    }),
                  ],
                })
              : null),
            (i[8] = m),
            (i[9] = p),
            (i[10] = u.after),
            (i[11] = u.before),
            (i[12] = u.content),
            (i[13] = u.movedRanges),
            (i[14] = u.section),
            (i[15] = c),
            (i[16] = b),
            (i[17] = r))
          : (r = i[17]),
        i[18] !== r || i[19] !== b
          ? ((a = (0, l.jsx)(R.hl, {
              "aria-labelledby": b,
              opaque: !0,
              size: "extraLarge",
              onEscapeKeyDown: Q,
              children: r,
            })),
            (i[18] = r),
            (i[19] = b),
            (i[20] = a))
          : (a = i[20]),
        i[21] !== p || i[22] !== n || i[23] !== a
          ? ((s = (0, l.jsxs)(R.AM, { open: p, onOpenChange: h, children: [n, a] })),
            (i[21] = p),
            (i[22] = n),
            (i[23] = a),
            (i[24] = s))
          : (s = i[24]),
        s
      )
    }
    function Q(e) {
      return e.stopPropagation()
    }
    function J(e) {
      let t,
        n,
        r,
        a,
        s,
        i,
        d,
        c,
        u = (0, o.c)(40),
        { pageId: f, change: m, document: g, active: p, visible: h, baselineDate: b, selectedDate: x } = e,
        v = null != m.links && "modified" === m.kind && "before" !== m.mode
      u[0] !== m.after || u[1] !== m.before || u[2] !== g
        ? ((t = (e) => {
            if (null == e) return
            let t = g.copy(j.FK.empty),
              n = (0, A.V)(
                null == m.before ? t : (0, O.x)(m.before, g),
                null == m.after ? t : (0, O.x)(m.after, g),
                e.ownerDocument,
              )
            return (n.querySelectorAll("del.line-through").forEach(W), e.append(n), () => n.remove())
          }),
          (u[0] = m.after),
          (u[1] = m.before),
          (u[2] = g),
          (u[3] = t))
        : (t = u[3])
      let y = t,
        k = p ? "step" : void 0,
        w =
          ("diff" !== m.mode && "before" !== m.mode) || m.moved || v
            ? "col-[reading] flex w-full max-w-(--page-reading-width) min-w-0 flex-wrap items-center gap-2 self-center text-xs text-secondary select-none"
            : "sr-only"
      return (
        u[4] !== m || u[5] !== v
          ? ((n =
              "moved" === m.kind || "before" === m.mode || v
                ? null
                : (0, l.jsx)("span", {
                    className: "marker" === m.mode && m.presentationChanged ? void 0 : "sr-only",
                    children: (0, l.jsx)(E, { change: m }),
                  })),
            (u[4] = m),
            (u[5] = v),
            (u[6] = n))
          : (n = u[6]),
        u[7] !== m.links || u[8] !== v || u[9] !== h
          ? ((r = h && v && null != m.links ? (0, l.jsx)(_, { links: m.links }) : null),
            (u[7] = m.links),
            (u[8] = v),
            (u[9] = h),
            (u[10] = r))
          : (r = u[10]),
        u[11] !== m.blockIds ||
        u[12] !== m.blockPresentationChanged ||
        u[13] !== m.contentChanged ||
        u[14] !== m.moveOrigins ||
        u[15] !== m.moved ||
        u[16] !== g ||
        u[17] !== f ||
        u[18] !== h
          ? ((a =
              h && m.moved && 1 === m.blockIds.length && null != m.moveOrigins[0]
                ? (0, l.jsx)(H, {
                    pageId: f,
                    origin: m.moveOrigins[0],
                    document: g,
                    edited: m.contentChanged || m.blockPresentationChanged,
                  })
                : null),
            (u[11] = m.blockIds),
            (u[12] = m.blockPresentationChanged),
            (u[13] = m.contentChanged),
            (u[14] = m.moveOrigins),
            (u[15] = m.moved),
            (u[16] = g),
            (u[17] = f),
            (u[18] = h),
            (u[19] = a))
          : (a = u[19]),
        u[20] !== w || u[21] !== n || u[22] !== r || u[23] !== a
          ? ((s = (0, l.jsxs)("div", { className: w, "data-markdown-copy": "exclude", children: [n, r, a] })),
            (u[20] = w),
            (u[21] = n),
            (u[22] = r),
            (u[23] = a),
            (u[24] = s))
          : (s = u[24]),
        u[25] !== m.mode || u[26] !== y
          ? ((i = "diff" === m.mode ? (0, l.jsx)("div", { ref: y }) : null), (u[25] = m.mode), (u[26] = y), (u[27] = i))
          : (i = u[27]),
        u[28] !== b || u[29] !== m || u[30] !== g || u[31] !== f || u[32] !== x || u[33] !== h
          ? ((d =
              "before" !== m.mode || null == m.before || (m.moved && 1 === m.blockIds.length)
                ? null
                : (0, l.jsx)(X, {
                    pageId: f,
                    content: (0, O.x)(m.before, g),
                    change: m,
                    visible: h,
                    baselineDate: b,
                    selectedDate: x,
                  })),
            (u[28] = b),
            (u[29] = m),
            (u[30] = g),
            (u[31] = f),
            (u[32] = x),
            (u[33] = h),
            (u[34] = d))
          : (d = u[34]),
        u[35] !== k || u[36] !== s || u[37] !== i || u[38] !== d
          ? ((c = (0, l.jsxs)("div", {
              className: "relative flex min-w-0 flex-col gap-1",
              "aria-current": k,
              children: [s, i, d],
            })),
            (u[35] = k),
            (u[36] = s),
            (u[37] = i),
            (u[38] = d),
            (u[39] = c))
          : (c = u[39]),
        c
      )
    }
    function W(e) {
      return e.setAttribute("data-page-version-deleted", "")
    }
    function X(e) {
      let t,
        n,
        r,
        a = (0, o.c)(26),
        { pageId: s, content: i, change: c, visible: u, baselineDate: f, selectedDate: m } = e,
        [g, p] = (0, d.useState)(!1)
      if ("removed" !== c.kind || c.detailLimited) {
        let e, t, n, o
        return (
          a[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (e) => p(e.currentTarget.open)), (a[0] = e))
            : (e = a[0]),
          a[1] !== c
            ? ((t = (0, l.jsx)("summary", {
                className:
                  "col-[reading] mx-auto w-full max-w-(--page-reading-width) min-w-0 cursor-interaction text-xs text-secondary select-none",
                "data-markdown-copy": "exclude",
                children: (0, l.jsx)(E, { change: c }),
              })),
              (a[1] = c),
              (a[2] = t))
            : (t = a[2]),
          a[3] !== f ||
          a[4] !== c.beforeMoves ||
          a[5] !== c.kind ||
          a[6] !== c.links ||
          a[7] !== i ||
          a[8] !== g ||
          a[9] !== s ||
          a[10] !== m ||
          a[11] !== u
            ? ((n = g
                ? (0, l.jsxs)("div", {
                    className: "flex min-w-0 flex-col gap-2",
                    "data-page-version-before": !0,
                    children: [
                      (0, l.jsx)("div", {
                        className:
                          "col-[reading] flex w-full max-w-(--page-reading-width) min-w-0 flex-col gap-1 self-center text-xs text-secondary select-none",
                        "data-markdown-copy": "exclude",
                        children: (0, l.jsx)("span", { children: (0, l.jsx)(Y, { date: f, before: !0 }) }),
                      }),
                      u && null != c.links
                        ? (0, l.jsx)("div", {
                            className:
                              "col-[reading] w-full max-w-(--page-reading-width) min-w-0 self-center text-xs text-secondary select-none",
                            "data-markdown-copy": "exclude",
                            children: (0, l.jsx)(_, { links: c.links }),
                          })
                        : null,
                      (0, l.jsx)(U, { pageId: s, content: i, moves: c.beforeMoves, active: u }),
                      "removed" !== c.kind
                        ? (0, l.jsx)("div", {
                            className:
                              "col-[reading] w-full max-w-(--page-reading-width) min-w-0 self-center text-xs text-secondary select-none",
                            "data-markdown-copy": "exclude",
                            children: (0, l.jsx)(Y, { date: m, before: !1 }),
                          })
                        : null,
                    ],
                  })
                : null),
              (a[3] = f),
              (a[4] = c.beforeMoves),
              (a[5] = c.kind),
              (a[6] = c.links),
              (a[7] = i),
              (a[8] = g),
              (a[9] = s),
              (a[10] = m),
              (a[11] = u),
              (a[12] = n))
            : (n = a[12]),
          a[13] !== g || a[14] !== t || a[15] !== n
            ? ((o = (0, l.jsxs)("details", { open: g, onToggle: e, children: [t, n] })),
              (a[13] = g),
              (a[14] = t),
              (a[15] = n),
              (a[16] = o))
            : (o = a[16]),
          o
        )
      }
      return (
        a[17] !== c
          ? ((t = (0, l.jsx)("div", {
              className:
                "col-[reading] w-full max-w-(--page-reading-width) min-w-0 self-center text-xs text-secondary select-none",
              "data-markdown-copy": "exclude",
              children: (0, l.jsx)(E, { change: c }),
            })),
            (a[17] = c),
            (a[18] = t))
          : (t = a[18]),
        a[19] !== i || a[20] !== s || a[21] !== u
          ? ((n = (0, l.jsx)("div", {
              className: "text-secondary line-through",
              "data-page-version-before": !0,
              children: (0, l.jsx)(U, { pageId: s, content: i, active: u }),
            })),
            (a[19] = i),
            (a[20] = s),
            (a[21] = u),
            (a[22] = n))
          : (n = a[22]),
        a[23] !== t || a[24] !== n
          ? ((r = (0, l.jsxs)(l.Fragment, { children: [t, n] })), (a[23] = t), (a[24] = n), (a[25] = r))
          : (r = a[25]),
        r
      )
    }
    function Y(e) {
      let t,
        n,
        r = (0, o.c)(8),
        { date: a, before: s } = e
      if (void 0 === a) {
        let e
        return (
          r[0] !== s
            ? ((e = (0, l.jsx)(f.A, {
                id: "codex.page.versions.comparison.changeSide",
                defaultMessage: "{before, select, true {Before these changes} other {After these changes}}",
                values: { before: s },
              })),
              (r[0] = s),
              (r[1] = e))
            : (e = r[1]),
          e
        )
      }
      let i = null == a
      return (
        r[2] !== a
          ? ((t =
              null == a
                ? null
                : (0, l.jsx)(S.XU, {
                    value: a,
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                    hour: "numeric",
                    minute: "2-digit",
                    second: "2-digit",
                  })),
            (r[2] = a),
            (r[3] = t))
          : (t = r[3]),
        r[4] !== s || r[5] !== i || r[6] !== t
          ? ((n = (0, l.jsx)(f.A, {
              id: "codex.page.versions.comparison.datedChangeSide",
              defaultMessage:
                "{before, select, true {Before} other {After}} \xb7 {current, select, true {Current version} other {{date}}}",
              values: { before: s, current: i, date: t },
            })),
            (r[4] = s),
            (r[5] = i),
            (r[6] = t),
            (r[7] = n))
          : (n = r[7]),
        n
      )
    }
    var ee = n("xprp")
    let et = "[data-page-version-before], [data-page-version-deleted]",
      en = new P.hs("pageVersionComparison")
    function el(e, t) {
      let n = [],
        l = []
      for (let o of e.changes) {
        if ("title" === o.id) continue
        let r = t.createElement("div")
        for (let { from: e, to: t } of ((r.dataset.pageVersionChange = o.id),
        r.setAttribute("data-markdown-copy", "contents"),
        (r.className = "min-w-0"),
        n.push({ change: o, container: r }),
        l.push(i.NZ.widget(o.from, r, { side: -1, ignoreSelection: !0 })),
        o.addedRanges))
          l.push(i.NZ.inline(e, t, { nodeName: "ins", class: "bg-text-info/10 text-info no-underline" }))
        for (let { from: e, to: t } of o.formattingRanges)
          l.push(i.NZ.inline(e, t, { "data-page-version-formatting": "", class: "bg-text-info/10" }))
        null != o.after &&
          ("diff" === o.mode || "removed" === o.kind || "added" === o.kind) &&
          e.document.nodesBetween(o.from, o.to, (e, t) =>
            "added" === o.kind && "diff" !== o.mode
              ? (e.isTextblock &&
                  e.content.size > 0 &&
                  l.push(i.NZ.inline(t + 1, t + e.nodeSize - 1, { class: "bg-text-info/10" })),
                !e.isTextblock)
              : (t >= o.from &&
                  t + e.nodeSize <= o.to &&
                  l.push(i.NZ.node(t, t + e.nodeSize, { "data-page-section-hidden": "true" })),
                !1),
          )
      }
      return { slots: n, decorations: i.zF.create(e.document, l) }
    }
    function eo(e) {
      let t,
        n,
        m,
        p,
        y,
        j,
        S,
        A,
        E,
        N,
        T,
        R,
        I,
        _,
        L,
        z,
        F,
        q,
        O,
        D,
        B,
        U,
        $,
        K,
        Z,
        H,
        Q,
        W,
        X,
        Y = (0, o.c)(103),
        {
          pageId: eo,
          comparison: ei,
          showChanges: ed,
          activeChangeId: ec,
          active: eu,
          baselineDate: ef,
          selectedDate: em,
        } = e,
        eg = void 0 === eu || eu,
        ep = (0, s.gh)(C.u),
        eh = (0, u.A)(),
        eb = (0, d.useId)()
      Y[0] !== eb ? ((t = () => new b.N(eb)), (Y[0] = eb), (Y[1] = t)) : (t = Y[1])
      let [ex] = (0, d.useState)(t),
        [ev] = (0, d.useState)(es),
        [ey] = (0, d.useState)(ea)
      ;(Y[2] === Symbol.for("react.memo_cache_sentinel") ? ((n = []), (Y[2] = n)) : (n = Y[2]),
        Y[3] !== ed ? ((m = { slots: n, visible: ed }), (Y[3] = ed), (Y[4] = m)) : (m = Y[4]))
      let [ek, ew] = (0, d.useState)(m),
        { slots: eC, visible: eM } = ek,
        ej = (0, d.useRef)(null),
        eS = (0, d.useRef)(null),
        eA = (0, d.useRef)(null),
        eE = (0, d.useRef)(null),
        eN = (0, d.useRef)(null),
        eT = (0, d.useRef)(null),
        eR = (0, d.useRef)(0),
        eI = ei.document
      if (Y[5] !== ec || Y[6] !== ei.changes) {
        let e
        ;(Y[8] !== ec ? ((e = (e) => e.id === ec), (Y[8] = ec), (Y[9] = e)) : (e = Y[9]),
          (p = ei.changes.find(e)),
          (Y[5] = ec),
          (Y[6] = ei.changes),
          (Y[7] = p))
      } else p = Y[7]
      let e_ = p
      Y[10] !== ex ||
      Y[11] !== ei ||
      Y[12] !== eI ||
      Y[13] !== ev.plugin ||
      Y[14] !== eh ||
      Y[15] !== ey ||
      Y[16] !== eo ||
      Y[17] !== ep ||
      Y[18] !== ed
        ? ((y = (e) => {
            var t
            let n = ed ? el(ei, e.ownerDocument) : null,
              l = (0, v.V)(e, eI, {
                pageLinks: { scope: ep, pageId: eo, intl: eh, icons: ey },
                checkboxes: ex,
                onOpenLink: er,
                plugins: [
                  ey.createPlugin(eI.type.schema),
                  ev.plugin,
                  ((t = n?.decorations ?? i.zF.empty),
                  new P.k_({
                    key: en,
                    state: {
                      init: () => t,
                      apply(e, t) {
                        let n = e.getMeta(en)
                        return n instanceof i.zF ? n : t
                      },
                    },
                    props: { decorations: (e) => en.getState(e) },
                  })),
                  V(eh),
                ],
              })
            return (
              (eT.current = { comparison: ei, showChanges: ed, review: n }),
              ew({ slots: n?.slots ?? [], visible: ed }),
              l
            )
          }),
          (Y[10] = ex),
          (Y[11] = ei),
          (Y[12] = eI),
          (Y[13] = ev.plugin),
          (Y[14] = eh),
          (Y[15] = ey),
          (Y[16] = eo),
          (Y[17] = ep),
          (Y[18] = ed),
          (Y[19] = y))
        : (y = Y[19])
      let eL = (0, d.useEffectEvent)(y)
      ;(Y[20] !== eL
        ? ((j = () => {
            if (null == eS.current) return
            let e = eL(eS.current)
            return (
              (ej.current = e),
              () => {
                ;(e.destroy(), (ej.current = null), (eT.current = null))
              }
            )
          }),
          (Y[20] = eL),
          (Y[21] = j))
        : (j = Y[21]),
        Y[22] !== eI || Y[23] !== eh || Y[24] !== eo || Y[25] !== ep
          ? ((S = [eI, eh, eo, ep]), (Y[22] = eI), (Y[23] = eh), (Y[24] = eo), (Y[25] = ep), (Y[26] = S))
          : (S = Y[26]),
        (0, d.useLayoutEffect)(j, S),
        Y[27] === Symbol.for("react.memo_cache_sentinel")
          ? ((A = () => {
              let e = ej.current,
                t = eA.current
              if (null == e || null == t || 0 === eR.current) return
              let n = t.getBoundingClientRect().top
              for (let t of e.dom.children) {
                let l = t.getBoundingClientRect()
                if (l.height > 0 && l.bottom > n) {
                  let n = e.state.doc.resolve(e.posAtDOM(t, 0))
                  eE.current = { position: n.depth > 0 ? n.before(1) : n.pos, top: l.top }
                  break
                }
              }
            }),
            (Y[27] = A))
          : (A = Y[27]))
      let ez = (0, d.useEffectEvent)(A)
      Y[28] !== ez || Y[29] !== ei || Y[30] !== ed
        ? ((E = () => {
            var e, t
            if (null == ej.current || (eT.current?.comparison === ei && eT.current.showChanges === ed)) return
            null != eT.current && ez()
            let n =
              (eT.current?.comparison === ei ? eT.current.review : null) ??
              (ed ? el(ei, ej.current.dom.ownerDocument) : null)
            ;((eT.current = { comparison: ei, showChanges: ed, review: n }),
              (e = ej.current),
              (t = ed ? (n?.decorations ?? i.zF.empty) : i.zF.empty),
              e.dispatch(e.state.tr.setMeta(en, t).setMeta("addToHistory", !1)),
              ew({ slots: n?.slots ?? [], visible: ed }))
          }),
          (Y[28] = ez),
          (Y[29] = ei),
          (Y[30] = ed),
          (Y[31] = E))
        : (E = Y[31])
      let eF = (0, d.useEffectEvent)(E)
      ;(Y[32] !== eF
        ? ((N = () => {
            eF()
          }),
          (Y[32] = eF),
          (Y[33] = N))
        : (N = Y[33]),
        Y[34] !== ei || Y[35] !== ed ? ((T = [ei, ed]), (Y[34] = ei), (Y[35] = ed), (Y[36] = T)) : (T = Y[36]),
        (0, d.useLayoutEffect)(N, T),
        Y[37] !== eC || Y[38] !== eM
          ? ((R = () => {
              let e = eE.current
              if (((eE.current = null), null != e && null != ej.current && null != eA.current)) {
                let t =
                  (eM
                    ? eC.find((t) => {
                        let { change: n } = t
                        return n.from === e.position
                      })?.container
                    : void 0) ?? ej.current.nodeDOM(e.position)
                if (t instanceof HTMLElement) {
                  let n = eA.current,
                    l = n.currentCSSZoom || 1
                  ;((n.scrollTop = n.scrollTop + (t.getBoundingClientRect().top - e.top) / l),
                    (eR.current = n.scrollTop))
                }
              }
            }),
            (I = [eC, eM]),
            (Y[37] = eC),
            (Y[38] = eM),
            (Y[39] = R),
            (Y[40] = I))
          : ((R = Y[39]), (I = Y[40])),
        (0, d.useLayoutEffect)(R, I),
        Y[41] !== ec || Y[42] !== ed || Y[43] !== eC
          ? ((_ = () => {
              if (null == ec) {
                eN.current = null
                return
              }
              if (!ed || null == eA.current || eN.current === ec) return
              let e = eC.find((e) => {
                  let { change: t } = e
                  return t.id === ec
                }),
                t = e?.container
              if (
                ("title" === ec
                  ? (t = eA.current.querySelector("h1"))
                  : null != e &&
                    "diff" !== e.change.mode &&
                    "removed" !== e.change.kind &&
                    null != e.change.after &&
                    null != ej.current &&
                    (t = ej.current.nodeDOM(e.change.from)),
                t instanceof HTMLElement)
              ) {
                let e = eA.current,
                  n = e.getBoundingClientRect(),
                  l = e.currentCSSZoom || 1
                ;(e.scrollTo({
                  top: Math.max(
                    0,
                    e.scrollTop +
                      (t.getBoundingClientRect().top - n.top) / l -
                      Math.max(e.clientHeight / 4, Number.parseFloat(getComputedStyle(e).scrollPaddingTop) || 0),
                  ),
                  behavior: "instant",
                }),
                  (eR.current = e.scrollTop),
                  (eN.current = ec))
              }
            }),
            (L = [ec, ed, eC]),
            (Y[41] = ec),
            (Y[42] = ed),
            (Y[43] = eC),
            (Y[44] = _),
            (Y[45] = L))
          : ((_ = Y[44]), (L = Y[45])),
        (0, d.useLayoutEffect)(_, L),
        Y[46] === Symbol.for("react.memo_cache_sentinel")
          ? ((z = (e) => {
              eR.current = e.currentTarget.scrollTop
            }),
            (Y[46] = z))
          : (z = Y[46]),
        Y[47] !== ed
          ? ((F = (e) => {
              ed &&
                (function (e, t) {
                  let n = e.ownerDocument.getSelection()
                  if (null == n || n.isCollapsed || 0 === n.rangeCount) return !1
                  let l = n.getRangeAt(0),
                    o = l.startContainer instanceof Element ? l.startContainer : l.startContainer.parentElement,
                    r = o?.closest(et),
                    a = (0, ee.Xn)(e, l, {
                      prepareFragment(e) {
                        for (let t of (e.querySelectorAll("[data-page-section-hidden]").forEach((e) => e.remove()),
                        e.querySelectorAll("ins")))
                          t.replaceWith(...t.childNodes)
                        for (let t of e.querySelectorAll(et))
                          r?.contains(l.endContainer) ? t.replaceWith(...t.childNodes) : t.remove()
                      },
                    })
                  return (0, ee.jy)(t, e, a)
                })(e.currentTarget, e.clipboardData) &&
                (e.preventDefault(), e.stopPropagation())
            }),
            (Y[47] = ed),
            (Y[48] = F))
          : (F = Y[48]))
      let eq = ed && "title" === ec ? "step" : void 0
      ;(Y[49] !== ei.baseline || Y[50] !== ei.snapshot.title || Y[51] !== ei.titleChanged || Y[52] !== ed
        ? ((q =
            ed && ei.titleChanged
              ? (0, l.jsxs)(l.Fragment, {
                  children: [
                    (0, l.jsx)("del", {
                      className: "text-secondary",
                      "data-page-version-deleted": !0,
                      children: ei.baseline.title,
                    }),
                    " ",
                    (0, l.jsx)("ins", {
                      className: "bg-text-info/10 text-info no-underline",
                      children: ei.snapshot.title,
                    }),
                  ],
                })
              : ei.snapshot.title || (0, l.jsx)(f.A, { ...w.cl.untitled })),
          (Y[49] = ei.baseline),
          (Y[50] = ei.snapshot.title),
          (Y[51] = ei.titleChanged),
          (Y[52] = ed),
          (Y[53] = q))
        : (q = Y[53]),
        Y[54] !== eq || Y[55] !== q
          ? ((O = (0, l.jsx)("h1", {
              className: `${G.A.PageTitle} relative font-semibold break-words text-default`,
              "aria-current": eq,
              children: q,
            })),
            (Y[54] = eq),
            (Y[55] = q),
            (Y[56] = O))
          : (O = Y[56]),
        Y[57] !== ei.detailed || Y[58] !== ed
          ? ((D =
              ed && !ei.detailed
                ? (0, l.jsx)("p", {
                    className: "col-[reading] w-full max-w-(--page-reading-width) min-w-0 text-sm text-secondary",
                    role: "status",
                    children: (0, l.jsx)(f.A, {
                      id: "codex.page.versions.comparison.detailLimitSelected",
                      defaultMessage:
                        "Some large changes aren\u2019t highlighted word by word. Expand a change to compare the full content before and after.",
                    }),
                  })
                : null),
            (Y[57] = ei.detailed),
            (Y[58] = ed),
            (Y[59] = D))
          : (D = Y[59]),
        Y[60] === Symbol.for("react.memo_cache_sentinel")
          ? ((B = (0, l.jsx)("div", {
              ref: eS,
              className: `${r.p.root} isolate col-[wide] min-w-0 px-0`,
              "data-page-document-selection": !0,
              style: a.w,
            })),
            (Y[60] = B))
          : (B = Y[60]),
        Y[61] !== O || Y[62] !== D
          ? ((U = (0, l.jsxs)(x.DV, { heading: O, children: [D, B] })), (Y[61] = O), (Y[62] = D), (Y[63] = U))
          : (U = Y[63]))
      let eO = eg && eM ? e_ : void 0
      if (
        (Y[64] !== ec || Y[65] !== eC
          ? (($ = eC.find((e) => {
              let { change: t } = e
              return t.id === ec
            })?.container),
            (Y[64] = ec),
            (Y[65] = eC),
            (Y[66] = $))
          : ($ = Y[66]),
        Y[67] !== eO || Y[68] !== $
          ? ((K = (0, l.jsx)(M, { change: eO, target: $, view: ej })), (Y[67] = eO), (Y[68] = $), (Y[69] = K))
          : (K = Y[69]),
        Y[70] !== ex ? ((Z = (0, l.jsx)(h.J, { editable: !1, registry: ex })), (Y[70] = ex), (Y[71] = Z)) : (Z = Y[71]),
        Y[72] !== ey ? ((H = (0, l.jsx)(g.a, { registry: ey })), (Y[72] = ey), (Y[73] = H)) : (H = Y[73]),
        Y[74] !== eg || Y[75] !== ev || Y[76] !== eo
          ? ((Q = (0, l.jsx)(k.C, { pageId: eo, registry: ev, active: eg })),
            (Y[74] = eg),
            (Y[75] = ev),
            (Y[76] = eo),
            (Y[77] = Q))
          : (Q = Y[77]),
        Y[78] !== eg ||
          Y[79] !== ec ||
          Y[80] !== ef ||
          Y[81] !== eI ||
          Y[82] !== eo ||
          Y[83] !== em ||
          Y[84] !== eC ||
          Y[85] !== eM)
      ) {
        let e
        ;(Y[87] !== eg || Y[88] !== ec || Y[89] !== ef || Y[90] !== eI || Y[91] !== eo || Y[92] !== em || Y[93] !== eM
          ? ((e = (e) => {
              let { change: t, container: n } = e
              return (0, c.createPortal)(
                (0, l.jsx)(J, {
                  pageId: eo,
                  change: t,
                  document: eI,
                  active: eg && eM && t.id === ec,
                  visible: eg && eM,
                  baselineDate: ef,
                  selectedDate: em,
                }),
                n,
                t.id,
              )
            }),
            (Y[87] = eg),
            (Y[88] = ec),
            (Y[89] = ef),
            (Y[90] = eI),
            (Y[91] = eo),
            (Y[92] = em),
            (Y[93] = eM),
            (Y[94] = e))
          : (e = Y[94]),
          (W = eC.map(e)),
          (Y[78] = eg),
          (Y[79] = ec),
          (Y[80] = ef),
          (Y[81] = eI),
          (Y[82] = eo),
          (Y[83] = em),
          (Y[84] = eC),
          (Y[85] = eM),
          (Y[86] = W))
      } else W = Y[86]
      return (
        Y[95] !== F || Y[96] !== U || Y[97] !== K || Y[98] !== Z || Y[99] !== H || Y[100] !== Q || Y[101] !== W
          ? ((X = (0, l.jsxs)("div", {
              ref: eA,
              className: `${G.A.PageDocumentTheme} relative min-h-0 flex-1 scroll-pt-[var(--page-header-clearance,0px)] overflow-y-auto pt-[var(--page-header-clearance,0px)]`,
              onScroll: z,
              onCopyCapture: F,
              children: [U, K, Z, H, Q, W],
            })),
            (Y[95] = F),
            (Y[96] = U),
            (Y[97] = K),
            (Y[98] = Z),
            (Y[99] = H),
            (Y[100] = Q),
            (Y[101] = W),
            (Y[102] = X))
          : (X = Y[102]),
        X
      )
    }
    function er(e, t) {
      return (0, m.PQ)({ event: e, href: t, initiator: "markdown_link_click" })
    }
    function ea() {
      return new p.k()
    }
    function es() {
      return new y.k()
    }
  },
  EfgF(e, t, n) {
    n.d(t, { x: () => y, a: () => v })
    var l = n("YG86"),
      o = n("MnjQ"),
      r = n("VS5n"),
      a = n("chrt"),
      s = n("d3AA"),
      i = n("tINb")
    function d(e, t, n) {
      let l = { text: "", spans: [] },
        o = (e, o) =>
          !(o > t && n.has(o)) &&
          (!e.isTextblock ||
            (l.spans.length > 0 && (l.text += "\n"),
            e.forEach((e, t) => {
              let n = l.text.length
              ;((l.text += e.isText ? (e.text ?? "") : "\uFFFC"),
                l.spans.push({
                  start: n,
                  end: l.text.length,
                  from: o + 1 + t,
                  to: o + 1 + t + e.nodeSize,
                  marks: e.marks,
                }))
            }),
            !1))
      return (o(e, t) && e.descendants((e, n) => o(e, t + 1 + n)), l)
    }
    function c(e, t) {
      let n =
        0 === e.length ? [{ value: t.text, added: !0, removed: !1 }] : (0, a.pR)(e, t.text, { maxEditLength: 128 })
      if (null == n) return null
      let l = [],
        o = 0,
        r = 0,
        s = 0
      for (let e of n) {
        if (e.removed) continue
        let n = o + e.value.length
        if (e.added)
          for (; r < t.spans.length;) {
            let e = t.spans[r]
            if (e.start >= n) break
            if (e.end > o) {
              let r = e.from + Math.max(0, o - e.start),
                a = e.to - Math.max(0, e.end - n),
                i = l.at(-1),
                d = Math.max(o, e.start)
              ;(null != i && r - i.to == d - s && "" === t.text.slice(s, d).trim()
                ? (i.to = a)
                : l.push({ from: r, to: a }),
                (s = Math.min(n, e.end)))
            }
            if (e.end > n) break
            r++
          }
        o = n
      }
      return l
    }
    function u(e) {
      return "startend" !== e.type.name && "link" !== e.type.name
    }
    var f = n("Amdx"),
      m = n("m9m6"),
      g = n("SZCv"),
      p = n.n(g)
    function h(e) {
      return e.textBetween(0, e.content.size, " ", " ")
    }
    function b(e, t) {
      let n = new Map()
      return (
        e.blocks.forEach(({ unit: e }, l) => {
          if (t.has(l)) return
          let o = `${e.kind}\0${(function (e) {
              let t = e.trim().split("\n")
              if (
                t.length < 2 ||
                t.some((e) => {
                  let t = e.trim()
                  return !t.startsWith("|") || !t.endsWith("|")
                })
              )
                return e
              let n = t.map((e, t) => {
                let n = e.trim(),
                  l = [],
                  o = 0
                for (let e = 0; e < n.length; e++)
                  "|" === n[e] && "\\" !== n[e - 1] && (l.push(n.slice(o, e)), (o = e + 1))
                return (
                  l.push(n.slice(o)),
                  l
                    .map((e) => {
                      let n = e.trim()
                      return 1 === t ? n.replace(/^(:?)-+(:?)$/u, "$1---$2") : n
                    })
                    .join("|")
                )
              })
              return /^\|(?::?-+:?\|)+$/u.test(n[1]) ? n.join("\n") : e
            })(e.markdown)}`,
            r = n.get(o)
          null == r ? n.set(o, [l]) : r.push(l)
        }),
        n
      )
    }
    let x = new WeakMap()
    async function v({ snapshot: e, baseline: t, markdown: n, signal: l }) {
      l.throwIfAborted()
      let o = (0, m.N)(e, n),
        g = {
          snapshot: e,
          baseline: t,
          document: o.document,
          changes: [],
          titleChanged: t.title !== e.title,
          detailed: !0,
        }
      if (e === t) return g
      await A(l)
      let { baseline: x, projection: y } = (function (e, t, n, l) {
          let o = new Map(t.blocks.map((e, t) => [e.id, t])),
            r = new Map(),
            s = new Set(),
            i = (e, t) => {
              ;(r.set(e, t), s.add(t))
            }
          e.blocks.forEach((e, n) => {
            let l = o.get(e.id)
            null != l && p()(e.unit, t.blocks[l].unit) && i(n, l)
          })
          let d = b(e, new Set(r.keys())),
            c = b(t, s)
          for (let [e, t] of d) {
            let n = c.get(e)
            1 === t.length && n?.length === 1 && i(t[0], n[0])
          }
          e.blocks.forEach((e, t) => {
            let a = o.get(e.id)
            if (r.has(t) || null == a || s.has(a)) return
            let d = n.blockRanges.get(e.id)?.node,
              c = l.blockRanges.get(e.id)?.node
            ;(null == d ||
              null == c ||
              d.type === c.type ||
              (d.textContent.length > 0 && d.textContent === c.textContent)) &&
              i(t, a)
          })
          let u = 8e4,
            f = 256,
            m = [],
            g = t.blocks.length
          for (let t = e.blocks.length - 1; t >= 0; t--) ((m[t] = g), (g = r.get(t) ?? g))
          let x = -1
          e.blocks.forEach((d, c) => {
            let g = r.get(c)
            if (null != g) {
              x = g
              return
            }
            let p = o.get(d.id),
              b = n.blockRanges.get(d.id)?.node,
              v = l.blockRanges.get(d.id)?.node
            if (
              null != p &&
              !s.has(p) &&
              null != b &&
              null != v &&
              x < p &&
              p < m[c] &&
              (x >= 0 || m[c] < t.blocks.length || (1 === e.blocks.length && 1 === t.blocks.length))
            ) {
              let e = b.nodeSize + v.nodeSize
              if (e > u || 0 === f) return
              ;((u -= e),
                f--,
                (function (e, t) {
                  if (![e, t].every((e) => e.isTextblock || (e.type.spec.group ?? "").includes("list_item"))) return !1
                  let n = h(e),
                    l = h(t)
                  if (n.length + l.length > 4e3) return !1
                  let o = (0, a.pR)(n, l, { maxEditLength: 32 }),
                    r = o?.reduce((e, t) => e + (t.added || t.removed ? 0 : t.value.length), 0) ?? 0
                  return r >= 8 && r / Math.min(n.length, l.length) >= 0.8
                })(b, v) && (i(c, p), (x = p)))
            }
          })
          let v = new Map(),
            y = new Map(),
            k = new Map()
          t.blocks.forEach((e, t) => {
            let n = l.blockRanges.get(e.id)?.node
            if (s.has(t) || null == n) return
            let o = k.get(n.type)
            null == o ? k.set(n.type, [{ after: t, node: n }]) : o.push({ after: t, node: n })
          })
          let w = [],
            C = 0,
            M = !0
          e: for (let t = 0; t < e.blocks.length; t++) {
            if (r.has(t)) continue
            let l = n.blockRanges.get(e.blocks[t].id)?.node
            if (null == l) continue
            let o = h(l)
            for (let { after: e, node: n } of k.get(l.type) ?? []) {
              if (((C += o.length + h(n).length), w.length === f || C > u)) {
                M = !1
                break e
              }
              w.push({ before: t, after: e, beforeNode: l, afterNode: n, beforeText: o })
            }
          }
          for (let e of M ? w : []) {
            if (
              !(function (e, t, n) {
                let l = h(t),
                  o = (0, a.pR)(n, l, { maxEditLength: 128 })
                if (null == o) return !1
                let r = o.filter((e) => !e.added && !e.removed),
                  s = r.reduce((e, t) => e + t.value.length, 0),
                  i = Math.min(n.length, l.length)
                return "table" === e.type.name
                  ? null != e.firstChild &&
                      null != t.firstChild &&
                      h(e.firstChild) === h(t.firstChild) &&
                      s >= 40 &&
                      s / i >= 0.5
                  : s >= 80 && s / i >= 0.8 && r.some((e) => e.value.trim().length >= 40)
              })(e.beforeNode, e.afterNode, e.beforeText)
            )
              continue
            let t = v.get(e.before)
            ;(null == t ? v.set(e.before, [e.after]) : t.push(e.after), y.set(e.after, (y.get(e.after) ?? 0) + 1))
          }
          for (let [e, t] of v) 1 === t.length && 1 === y.get(t[0]) && i(e, t[0])
          let j = new Set([...e.blocks.map(({ id: e }) => e), ...t.blocks.map(({ id: e }) => e)]),
            S = e.blocks.map((e, n) => {
              let l = r.get(n)
              if (null != l) {
                let n = t.blocks[l].id
                return n === e.id ? e : { ...e, id: n }
              }
              if (!o.has(e.id)) return e
              let a = `before:${e.id}`
              for (; j.has(a);) a = `before:${a}`
              return (j.add(a), { ...e, id: a })
            })
          if (S.every((t, n) => t === e.blocks[n])) return { baseline: e, projection: n }
          let A = (t) =>
            new Map(
              e.blocks.flatMap((e, n) => {
                let l = t.get(e.id)
                return null == l ? [] : [[S[n].id, l]]
              }),
            )
          return {
            baseline: { ...e, blocks: S },
            projection: { ...n, blocks: A(n.blocks), blockRanges: A(n.blockRanges) },
          }
        })(t, e, (0, m.N)(t, n), o),
        E = (function (e, t) {
          let n = new Map(e.blocks.map((e, t) => [e.id, t])),
            l = new Map(t.blocks.map((e, t) => [e.id, t])),
            o = (function (e) {
              let t = [],
                n = []
              for (let l = 0; l < e.length; l++) {
                let o = 0,
                  r = t.length
                for (; o < r;) {
                  let n = Math.floor((o + r) / 2)
                  e[t[n]].index < e[l].index ? (o = n + 1) : (r = n)
                }
                ;(n.push(0 === o ? -1 : t[o - 1]), (t[o] = l))
              }
              let l = new Set(),
                o = t.at(-1) ?? -1
              for (; o >= 0;) (l.add(e[o].id), (o = n[o]))
              return l
            })(
              t.blocks.flatMap(({ id: e }) => {
                let t = n.get(e)
                return null == t ? [] : [{ id: e, index: t }]
              }),
            ),
            r = []
          for (let l = 0; l < t.blocks.length; l++) {
            let { id: a, unit: s } = t.blocks[l],
              i = n.get(a) ?? null,
              d = null == i ? null : e.blocks[i].unit,
              c = null == d || d.kind !== s.kind || d.markdown !== s.markdown,
              u = null != d && !(0, f.P4)({ ...d, markdown: "", kind: s.kind }, { ...s, markdown: "" }),
              m = null != i && !o.has(a)
            ;(c || u || m) &&
              r.push({ blockId: a, beforeIndex: i, afterIndex: l, contentChanged: c, presentationChanged: u, moved: m })
          }
          let a = []
          for (let t = 0; t < e.blocks.length; t++) {
            let n = e.blocks[t].id
            l.has(n) ||
              a.push({
                blockId: n,
                beforeIndex: t,
                afterIndex: null,
                contentChanged: !0,
                presentationChanged: !1,
                moved: !1,
              })
          }
          return [...r, ...a]
        })(x, e),
        N = (0, m.a)(y, o),
        T = new Map(),
        R = new Map(),
        I = new Map(),
        _ = new Map()
      for (let e of E) {
        let t = e.moved ? y.blocks.get(e.blockId) : null
        if (null != t) {
          _.set(e.blockId, e.contentChanged || e.presentationChanged)
          let n = I.get(t.from)
          null == n ? I.set(t.from, [e.blockId]) : n.push(e.blockId)
        }
      }
      let L = new Map(),
        z = new Map()
      if (I.size > 0) {
        let e = new Map(),
          t = null
        for (let n of o.roots) (e.set(n.from, t), "heading" === n.node.type.name && (t = n.node.textContent))
        let n = new Map(),
          l = null
        y.roots.forEach((t, r) => {
          let a = I.get(t.from),
            s = null == a ? null : N.get(a[0])
          if (null != a && null != s) {
            let i = {
                id: a[0],
                section: l,
                before: y.roots[r - 1]?.node ?? null,
                content: t.node,
                after: y.roots[r + 1]?.node ?? null,
                movedRanges: a
                  .flatMap((e) => {
                    let n = y.blockRanges.get(e)
                    return null == n ? [] : [{ from: n.from - t.from, to: n.to - t.from }]
                  })
                  .sort((e, t) => e.from - t.from),
              },
              d = L.get(s)
            null == d ? L.set(s, [i]) : d.push(i)
            let c = i.movedRanges[0],
              u = o.blocks.get(i.id),
              f = o.blockRanges.get(i.id)
            if (
              t.node.type !== y.document.type &&
              "heading" !== t.node.type.name &&
              1 === i.movedRanges.length &&
              0 === c.from &&
              c.to === t.node.nodeSize &&
              null != u &&
              u.node.type === t.node.type &&
              f?.from === u.from &&
              f.to === u.to
            ) {
              let l = n.get(s)
              if (null == l) {
                let e = new Map()
                ;(s.before?.type === y.document.type
                  ? s.before.forEach((t, n) => e.set(t, n))
                  : null != s.before && e.set(s.before, 0),
                  n.set(s, e),
                  (l = e))
              }
              let o = l.get(t.node)
              if (null != o) {
                let t = { from: o, section: e.get(u.from) ?? null, edited: _.get(i.id) ?? !1 },
                  n = z.get(s)
                null == n ? z.set(s, [t]) : n.push(t)
              }
            }
          }
          "heading" === t.node.type.name && (l = t.node.textContent)
        })
      }
      let F = new Set(E.filter(({ moved: e }) => e).map(({ blockId: e }) => e)),
        q = o.document.content.size
      for (let e = x.blocks.length - 1; e >= 0; e--) {
        let { id: t } = x.blocks[e]
        ;(F.has(t) || (q = o.blocks.get(t)?.from ?? q), R.set(t, q))
      }
      let O = 8e4,
        P = performance.now() + 8
      for (let e = 0; e < E.length; e++) {
        e % 32 == 0 && performance.now() >= P && (await A(l), (P = performance.now() + 8))
        let t = E[e],
          n = N.get(t.blockId)
        if (null == n) throw Error("Page comparison could not place a saved block")
        let o = T.get(n)
        if (null != o) {
          ;(o.blockIds.push(t.blockId),
            (o.moved = o.moved || t.moved),
            (o.contentChanged = o.contentChanged || t.contentChanged),
            (o.presentationChanged = o.presentationChanged || t.presentationChanged),
            (o.blockPresentationChanged = o.blockPresentationChanged || t.presentationChanged),
            "moved" === o.kind && o.presentationChanged && (o.kind = "modified"))
          continue
        }
        let { before: a, after: s } = n,
          i = null != a && null != s && a.eq(s)
        if (i && !t.moved && !t.presentationChanged) continue
        let d = null == s ? (R.get(t.blockId) ?? n.from) : n.from,
          c = j(a),
          u = j(s),
          f =
            c.length !== u.length ||
            c.some(({ href: e }, t) => ((0, r.wv)(e) ?? e) !== ((0, r.wv)(u[t].href) ?? u[t].href)),
          m =
            t.presentationChanged ||
            (null != a && null != s && !i && !f && a.textContent === s.textContent && !w(a) && !w(s)),
          g = "modified"
        null == a
          ? (g = "added")
          : null == s
            ? (g = "removed")
            : C(a) && (s.isLeaf || s.childCount > 0)
              ? (g = "added")
              : C(s) && (a.isLeaf || a.childCount > 0)
                ? (g = "removed")
                : i && t.moved && !m && (g = "moved")
        let p = k(a) || k(s)
        T.set(n, {
          id: `block:${t.blockId}`,
          blockIds: [t.blockId],
          kind: g,
          moved: t.moved,
          contentChanged: t.contentChanged,
          moveOrigins: L.get(n) ?? [],
          beforeMoves: z.get(n) ?? [],
          blockPresentationChanged: t.presentationChanged,
          presentationChanged: m,
          tableChanged: p,
          tableStructureChanged:
            !i &&
            (function (e, t) {
              if (null == e || null == t) return !1
              let n = (e) => {
                let t = [],
                  n = (e) =>
                    "table" !== e.type.name ||
                    (t.push(
                      JSON.stringify(
                        e.content.content.map((e) =>
                          e.content.content.map((e) => [
                            "number" == typeof e.attrs.colspan ? e.attrs.colspan : 1,
                            "number" == typeof e.attrs.rowspan ? e.attrs.rowspan : 1,
                          ]),
                        ),
                      ),
                    ),
                    !1)
                return (n(e) && e.descendants(n), t)
              }
              return JSON.stringify(n(e)) !== JSON.stringify(n(t))
            })(a, s),
          links: f ? { before: c, after: u } : null,
          linkOnly: !1,
          from: d,
          to: null == s ? d : n.to,
          before: a,
          after: s,
          mode: "marker",
          detailLimited: !1,
          addedRanges: [],
          formattingRanges: [],
        })
      }
      for (let e of T.values()) {
        let t =
          e.moved && 1 === e.blockIds.length && null != e.before && null != e.after && e.before.type !== e.after.type
        t && ((e.moved = !1), (e.moveOrigins = []), (e.beforeMoves = []))
        let n = (e.before?.nodeSize ?? 0) + (e.after?.nodeSize ?? 0),
          l = n <= 16e3 && n <= O,
          o = !1
        l &&
          null != e.links &&
          !e.presentationChanged &&
          null != e.before &&
          null != e.after &&
          e.before.textContent === e.after.textContent &&
          ((o = !0), (e.linkOnly = S(e.before).eq(S(e.after))))
        let r = "moved" !== e.kind && !e.presentationChanged && !e.linkOnly,
          a =
            r &&
            !e.moved &&
            !t &&
            l &&
            !w(e.before) &&
            !w(e.after) &&
            !e.tableStructureChanged &&
            (!e.tableChanged || (e.before?.type.name === "table" && e.after?.type.name === "table"))
        ;(a
          ? (e.mode = "diff")
          : null == e.before || "added" === e.kind || "moved" === e.kind || e.linkOnly || (e.mode = "before"),
          a || o ? (O -= n) : r && (n > 16e3 || n > O) && ((g.detailed = !1), (e.detailLimited = !0)))
      }
      let D = E.filter(({ contentChanged: e, afterIndex: t }) => e && null != t)
      if (D.length > 0) {
        let e = new Map(),
          t = new Map(),
          n = new Set(),
          r = new Set(),
          a = new Set(),
          f = new Set()
        for (let e of o.blockRanges.values()) (n.has(e.from) && r.add(e.from), n.add(e.from))
        for (let e of y.blockRanges.values()) (a.has(e.from) && f.add(e.from), a.add(e.from))
        for (let [m, { blockId: p, beforeIndex: h }] of D.entries()) {
          m % 32 == 0 && performance.now() >= P && (await A(l), (P = performance.now() + 8))
          let b = N.get(p),
            x = null == b ? null : T.get(b),
            v = o.blockRanges.get(p),
            k = y.blockRanges.get(p)
          if (
            (null != x && e.set(x, (e.get(x) ?? 0) + 1),
            null != x &&
              null != v &&
              null != k &&
              !x.blockPresentationChanged &&
              null == x.links &&
              !w(k.node) &&
              !w(v.node) &&
              !r.has(v.from) &&
              !f.has(k.from))
          ) {
            let e = (function (e, t) {
              if (e.text !== t.text) return []
              let n = [],
                l = 0,
                o = 0
              for (; l < e.spans.length && o < t.spans.length;) {
                let r = e.spans[l],
                  a = t.spans[o],
                  s = Math.max(r.start, a.start),
                  i = Math.min(r.end, a.end)
                if (
                  s < i &&
                  !(function (e, t) {
                    let n = e.filter(u),
                      l = t.filter(u)
                    return n.length === l.length && n.every((e, t) => e.eq(l[t]))
                  })(r.marks, a.marks)
                ) {
                  let e = a.from + s - a.start,
                    t = a.to - (a.end - i),
                    l = n.at(-1)
                  l?.to === e ? (l.to = t) : n.push({ from: e, to: t })
                }
                ;(r.end <= a.end && l++, a.end <= r.end && o++)
              }
              return n
            })(d(k.node, k.from, a), d(v.node, v.from, n))
            e.length > 0 && (x.formattingRanges.push(...e), t.set(x, (t.get(x) ?? 0) + 1))
          }
          if (
            x?.mode !== "before" ||
            null == v ||
            r.has(v.from) ||
            (null != h && (null == k || f.has(k.from))) ||
            (x.tableChanged &&
              (k?.node.type.name === "table" || "table" === v.node.type.name) &&
              (x.before?.type.name !== "table" ||
                x.after?.type.name !== "table" ||
                k?.node.type.name !== "table" ||
                "table" !== v.node.type.name))
          )
            continue
          let C = (k?.node.nodeSize ?? 0) + v.node.nodeSize
          if (null != k && (C > 16e3 || C > O)) {
            ;((g.detailed = !1), (x.detailLimited = !0))
            continue
          }
          let M =
            k?.node.type.name === "table" && "table" === v.node.type.name
              ? (function (e, t, n) {
                  let l = (0, i.FJ)(t),
                    o = (0, s.p)((0, i.FJ)(e), l)
                  if (null == o) return null
                  let r = new Map()
                  l.forEach((e, t) => e.forEach((e, l) => r.set(e, n + 2 + t + l)))
                  let a = []
                  for (let { before: e, after: t } of o) {
                    if (null == t || e?.content.eq(t.content)) continue
                    let n = r.get(t)
                    if (null == n) continue
                    let l = d(t, n, new Set()),
                      o = c(null == e ? "" : d(e, 0, new Set()).text, l)
                    if (null == o) return null
                    a.push(...o)
                  }
                  return a
                })(k.node, v.node, v.from)
              : c(null == k ? "" : d(k.node, k.from, a).text, d(v.node, v.from, n))
          ;(null != k && (O -= C), null == M ? ((g.detailed = !1), (x.detailLimited = !0)) : x.addedRanges.push(...M))
        }
        for (let [n, l] of e)
          t.get(n) === l && null != n.before && null != n.after && M(n.before).eq(M(n.after))
            ? (n.mode = "marker")
            : (n.formattingRanges = [])
      }
      return (
        (g.changes = [...T.values()].sort((e, t) => e.from - t.from || (null != e.after) - (null != t.after))),
        g.titleChanged &&
          g.changes.unshift({
            id: "title",
            blockIds: [],
            kind: "modified",
            moved: !1,
            contentChanged: !0,
            moveOrigins: [],
            beforeMoves: [],
            blockPresentationChanged: !1,
            presentationChanged: !1,
            tableChanged: !1,
            tableStructureChanged: !1,
            links: null,
            linkOnly: !1,
            from: 0,
            to: 0,
            before: null,
            after: null,
            mode: "marker",
            detailLimited: !1,
            addedRanges: [],
            formattingRanges: [],
          }),
        l.throwIfAborted(),
        g
      )
    }
    function y(e, t) {
      if (e.type === t.type) return e
      let n = x.get(e)
      if (null != n) return n
      let o = t.copy(l.FK.from(e))
      return (x.set(e, o), o)
    }
    function k(e) {
      if (e?.type.name === "table") return !0
      let t = !1
      return (e?.descendants((e) => ("table" === e.type.name && (t = !0), !t)), t)
    }
    function w(e) {
      if (e?.type.spec.leafText != null || e?.type.spec.inlineMention) return !0
      let t = !1
      return (e?.descendants((e) => ((null != e.type.spec.leafText || e.type.spec.inlineMention) && (t = !0), !t)), t)
    }
    function C(e) {
      return "paragraph" === e.type.name && 0 === e.childCount
    }
    function M(e) {
      return e.isText ? e.mark([]) : e.copy(l.FK.fromArray(e.content.content.map(M)))
    }
    function j(e) {
      let t = [],
        n = -1
      return (
        e?.descendants((e, l) => {
          let r = (0, o.wF)(e)
          null != r && (t.push(r), (n = -1))
          let a = e.marks.find((e) => "link" === e.type.name)?.attrs.href
          if ("string" != typeof a || a === r?.href) return
          let s = r?.text ?? e.textContent,
            i = t.at(-1)
          ;(i?.href === a && n === l ? (i.text += s) : t.push({ href: a, text: s }),
            (n = null == r ? l + e.nodeSize : -1))
        }),
        t
      )
    }
    function S(e) {
      let t = e.marks.map((e) => {
        if ("link" !== e.type.name) return e
        let t = e.attrs.href
        return e.type.create({
          ...e.attrs,
          href: "string" == typeof t && null != (0, r.wv)(t) ? ((0, r.hh)(t) ?? "") : "",
        })
      })
      return e.isText ? e.mark(t) : e.type.create(e.attrs, l.FK.fromArray(e.content.content.map(S)), t)
    }
    async function A(e) {
      ;(e.throwIfAborted(), await new Promise((e) => setTimeout(e, 0)), e.throwIfAborted())
    }
  },
  TBQJ(e, t, n) {
    var l = n("yi0u"),
      o = n("oNJZ"),
      r = n("EU2T"),
      a = n("KzGX"),
      s = n("KMZc")
    n.d(
      t,
      {},
      {
        g: function (e) {
          let t = new o.Doc()
          try {
            if (((0, l.DXs)(t), o.applyUpdate(t, e), (0, a.JB)(t))) return null
            ;(0, s.t)(t)
            let n = (0, l.e6j)(t)
            return { title: n.title.toJSON(), blocks: (0, l.ArT)(n).map((e) => ({ id: e.id, unit: (0, r.xc)(e) })) }
          } catch {
            return null
          } finally {
            t.destroy()
          }
        },
      },
    )
  },
}
//# sourceMappingURL=725952.fb2ec20793.js.map
