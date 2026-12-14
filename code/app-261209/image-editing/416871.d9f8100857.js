export const __rspack_esm_ids = [416871]
export const __webpack_modules__ = {
  PbqN(e, t, n) {
    n.d(t, { B: () => ie, TextEditingGallerySurface: () => n9, E: () => it })
    var i = n("alUj"),
      r = n("niyd"),
      l = n("xvF4")
    let a = (0, l.a)({
      name: "circle-exclamationmark-light-32",
      canvas: {
        width: 32,
        height: 32,
        viewBox: "0 0 32 32",
        frame: { x: 0, y: 0, width: 32, height: 32 },
        inkBounds: { x: 3.099609, y: 3.099609, width: 25.800781, height: 25.800781 },
        visualBounds: { x: 3.099609, y: 3.099609, width: 25.800781, height: 25.800781 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 3.099609, y: 3.099609, width: 25.800781, height: 25.800781 },
        center: { x: 16, y: 16 },
        insets: { top: 3.099609, right: 3.09961, bottom: 3.09961, left: 3.099609 },
        anchors: { frame: { x: 16, y: 16 }, ink: { x: 16, y: 16 }, foreground: { x: 16, y: 16 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M17.45 20.575c0 0.825-0.675 1.475-1.5 1.475-0.825 0-1.475-0.65-1.475-1.475 0-0.825 0.65-1.475 1.475-1.475 0.825 0 1.5 0.65 1.5 1.475z" fill="currentColor"/> <path d="M27.1 16c0-6.125-4.975-11.1-11.1-11.1-6.125 0-11.1 4.975-11.1 11.1 0 6.125 4.975 11.1 11.1 11.1 6.125 0 11.1-4.975 11.1-11.1zM28.9 16c0 7.125-5.775 12.9-12.9 12.9-7.125 0-12.9-5.775-12.9-12.9 0-7.125 5.775-12.9 12.9-12.9 7.125 0 12.9 5.775 12.9 12.9z" fill="currentColor"/> <path d="M15.05 15.85v-5.675c0-0.5 0.4-0.9 0.9-0.9 0.5 0 0.9 0.4 0.9 0.9v5.675c0 0.475-0.4 0.9-0.9 0.9-0.5 0-0.9-0.425-0.9-0.9z" fill="currentColor"/>',
      ],
    })
    var o = n("on57"),
      s = n("fo2r"),
      d = n("meUz"),
      u = n("AApV"),
      c = n("Uokk"),
      g = n("To5n"),
      m = n("ZU27"),
      h = n("ygO2"),
      f = n("FkTw"),
      x = n("HOLv"),
      p = n("bVeK"),
      v = n("urzV"),
      y = n("jqMG"),
      b = n("jDEJ"),
      w = n("OWtl"),
      j = n("tSEg"),
      M = n("XXJV"),
      E = n("kpIY"),
      T = n("bIvi"),
      S = n("Vc4w"),
      k = n("ghCJ"),
      _ = n("SZCv"),
      C = n.n(_),
      I = n("ePe7")
    function A(e) {
      if (null == e || e.items === e.snapshot.content.items) return []
      let t = new Map(e.snapshot.content.items.filter(I.gW).map((e) => [e.id, e])),
        n = [],
        i = e.items.filter(I.gW)
      for (let e of i) {
        let i = t.get(e.id)
        ;(C()(i, e) || n.push({ kind: "text", id: e.id, before: i ?? null, after: e }), t.delete(e.id))
      }
      for (let e of t.values()) n.push({ kind: "text", id: e.id, before: e, after: null })
      let r = N(e),
        l = i.find((e, t) => e !== r[t])
      if (null != l) {
        let e = new Map(r.map((e, t) => [e.id, t + 1]))
        n.push({
          kind: "order",
          id: l.id,
          positions: i.flatMap((t, n) => {
            let i = e.get(t.id)
            return null == i || i === n + 1 ? [] : [{ id: t.id, name: t.text, from: i, to: n + 1 }]
          }),
        })
      }
      return n
    }
    function z(e) {
      let t = e.before ?? (e.after && (0, I.yV)(e.after))
      return null != t && (0, I.gW)(t) ? t : null
    }
    function R(e, t) {
      let n = e.items.filter(I.gW),
        i = n.findIndex((e) => e.id === t),
        r = N(e).findIndex((e) => e.id === t)
      return i < 0 || i === r ? e.items : (0, I.sh)(e.items, n.toSpliced(i, 1).toSpliced(r, 0, n[i]))
    }
    function P(e, t) {
      if (null == t) return (0, I.sh)(e.items, N(e))
      let n = e.snapshot.content.items,
        i = n.findIndex((e) => e.id === t),
        r = n[i]
      if (null == r) return e.items.filter((e) => e.id !== t)
      if (e.items.some((e) => e.id === t)) return e.items.map((e) => (e.id === t ? r : e))
      let l = new Map(e.items.map((e, t) => [e.id, t])),
        a = n.map((e) => l.get(e.id)),
        o = a.slice(i + 1).find((e) => null != e),
        s = a.slice(0, i).findLast((e) => null != e)
      return e.items.toSpliced(o ?? (s ?? -1) + 1, 0, r)
    }
    function N(e) {
      let t = new Map(e.items.filter(I.gW).map((e) => [e.id, e])),
        n = []
      for (let { id: i } of e.snapshot.content.items) {
        let e = t.get(i)
        null != e && (n.push(e), t.delete(i))
      }
      return [...n, ...t.values()]
    }
    var D = n("O5ge"),
      L = n("tILS"),
      $ = n("DxyX"),
      B = n("zF2F"),
      F = n("nucZ"),
      U = n("gLTP"),
      O = n("ho10"),
      K = n("VsZQ"),
      Y = n("H5Qk"),
      W = n("wD9O"),
      H = n("vGEi"),
      q = n("jqmc"),
      X = n("T1PX"),
      G = n("GQB6"),
      Z = n("tO3J"),
      V = n("nsuH"),
      Q = n("V8uZ"),
      J = n("I0AH"),
      ee = n("bJkS")
    let et = "application/x-codex-image-layer"
    function en(e, t) {
      let { selectionStart: n, selectionEnd: i, value: r, maxLength: l } = e,
        a = l - (r.length - (i - n)),
        o = l < 0 ? t : t.slice(0, Math.max(0, a))
      ;(e.setRangeText(o, n, i, "end"),
        e.dispatchEvent(
          new InputEvent("input", { bubbles: !0, inputType: "" === t ? "deleteByCut" : "insertFromPaste", data: o }),
        ))
    }
    var ei = n("MMsV"),
      er = n("BgSw")
    function el(e) {
      return [e.baseline, e.upper_contour, ...(e.line_layout ?? []).flatMap((e) => [e?.baseline, e?.upper_contour])]
    }
    function ea(e, t, n) {
      let i = e[t.commandIndex]
      if (null == t.offset) {
        let n = e[t.commandIndex - 1].values
        ;(i.values.unshift((n[n.length - 2] + i.values[0]) / 2, (n[n.length - 1] + i.values[1]) / 2), (i.command = "Q"))
      }
      if (null != n) {
        let e = t.offset ?? 0
        ;((i.values[e] += n.x), (i.values[e + 1] += n.y))
      }
    }
    function eo(e, t) {
      let n = e.items.find((e) => e.id === t)
      if (null == n || !(0, I.gW)(n)) return []
      let i = n.rendering,
        r = [],
        l = !1
      if (
        (n.text.split("\n").forEach((e, t) => {
          if (!e.trim()) return
          let n = i.line_layout?.[t]
          null != n
            ? r.push({ baseline: n.baseline, upper_contour: n.upper_contour, lineIndex: t, fontSize: n.font_size })
            : (l = !0)
        }),
        l)
      ) {
        let n = null == i.baseline ? (0, er.rv)(e, t) : null,
          l = i.baseline ?? n?.baseline
        null != l &&
          r.unshift({
            lineIndex: null,
            baseline: l,
            upper_contour: i.upper_contour,
            fontSize: i.font_size,
            implicit: n,
          })
      }
      return r
    }
    function es(e, t, n) {
      return e.flatMap(({ command: i, values: r }, l) => {
        let a = []
        if ("L" === i) {
          let i = e[l - 1].values
          a.push({
            x: ((i[i.length - 2] + r[0]) * t) / 2,
            y: ((i[i.length - 1] + r[1]) * n) / 2,
            control: !0,
            commandIndex: l,
            offset: null,
          })
        }
        for (let e = 0; e < r.length; e += 2)
          a.push({ x: r[e] * t, y: r[e + 1] * n, control: e < r.length - 2, commandIndex: l, offset: e })
        return a
      })
    }
    function ed(e, t = 1, n = 1) {
      return e
        .map(({ command: e, values: i }) => `${e} ${i.map((e, i) => e * (i % 2 == 0 ? t : n)).join(" ")}`)
        .join(" ")
    }
    let eu = [
        ["letterSpacing", "letter_spacing", 0],
        ["wordSpacing", "word_spacing", 0],
        ["characterWidth", "horizontal_scale", 1],
      ],
      ec = (0, Y.YK)({
        deleted: { id: "imageTextEditing.directTextDeleted", defaultMessage: "Deleted text" },
        wording: { id: "imageTextEditing.directTextChanged", defaultMessage: "Changed to \u201C{text}\u201D" },
        moved: { id: "imageTextEditing.editMovedTo", defaultMessage: "Moved text to ({x, number}, {y, number}) px" },
        position: {
          id: "imageTextEditing.editAddedPosition",
          defaultMessage: "Position ({x, number}, {y, number}) px",
        },
        size: {
          id: "imageTextEditing.editBoxSize",
          defaultMessage: "Box size {width, number} \xd7 {height, number} px",
        },
        font: { id: "imageTextEditing.editFontFamily", defaultMessage: "Font {name}" },
        fontSize: { id: "imageTextEditing.editFontSize", defaultMessage: "Font size {value, number} px" },
        color: { id: "imageTextEditing.editTextColor", defaultMessage: "Text color {color}" },
        gradient: { id: "imageTextEditing.editTextGradient", defaultMessage: "Gradient fill ({colors})" },
        rotation: { id: "imageTextEditing.editRotation", defaultMessage: "Rotation {value, number}\xb0" },
        alignment: {
          id: "imageTextEditing.editAlignment",
          defaultMessage: "{alignment, select, left {Aligned left} center {Aligned center} other {Aligned right}}",
        },
        lineHeight: { id: "imageTextEditing.editLineHeight", defaultMessage: "Line height {value, number}\xd7" },
        letterSpacing: {
          id: "imageTextEditing.editLetterSpacing",
          defaultMessage: "Letter spacing {value, number} px",
        },
        wordSpacing: { id: "imageTextEditing.editWordSpacing", defaultMessage: "Word spacing {value, number} px" },
        characterWidth: {
          id: "imageTextEditing.editCharacterWidth",
          defaultMessage: "Character width {value, number, percent}",
        },
        guides: { id: "imageTextEditing.adjustedTextGuides", defaultMessage: "Adjusted text guides" },
        layout: { id: "imageTextEditing.editTextLayout", defaultMessage: "Updated text layout" },
        order: {
          id: "imageTextEditing.editStackPosition",
          defaultMessage: "\u201C{name}\u201D moved from layer {from, number} to {to, number}",
        },
      })
    function eg(e) {
      return e?.line_height == null ? 1.2 : e.line_height / e.font_size
    }
    function em(e, t) {
      return Math.abs(e - t) > 1e-9
    }
    function eh(e, t) {
      if (e === t) return !0
      if (null == e) return null == t
      if (null == t) return !1
      let n = (0, er.rc)(e),
        i = (0, er.rc)(t)
      return (
        n.length === i.length &&
        n.every((e, t) => e.command === i[t].command && e.values.every((e, n) => !em(e, i[t].values[n])))
      )
    }
    let ef = ["fontId", "fontSize", "alignment", "width"],
      ex = ["text", "height", ...ef, "lineHeight", "letterSpacing", "wordSpacing", "horizontalScale"]
    function ep(e) {
      let { width: t, height: n } = e.snapshot.content
      return e.items.flatMap((i) => {
        if (!(0, I.gW)(i)) return []
        let r = i.rendering,
          l = e.assets.fonts.find((e) => e.id === r.font_id)
        return null == l
          ? []
          : [
              {
                id: i.id,
                text: i.text,
                x: i.bbox.x * t,
                y: i.bbox.y * n,
                width: i.bbox.width * t,
                height: i.bbox.height * n,
                fontFamily: l.family,
                fontId: l.id,
                fontSize: r.font_size,
                lineHeight: r.line_height ?? 1.2 * r.font_size,
                color: r.color,
                alignment: (0, er.IR)(i, t, n),
                rotation: r.rotation,
                letterSpacing: r.letter_spacing ?? 0,
                wordSpacing: r.word_spacing ?? 0,
                horizontalScale: r.horizontal_scale ?? 1,
                wrapText: (0, er.ET)(r),
              },
            ]
      })
    }
    function ev(e, t, n, i, r, l) {
      let a,
        o = l?.text === n ? l : void 0
      try {
        if (
          ((a = r(i)),
          !(0, er.mZ)(e, a) &&
            !(
              o?.rendering.font_size === i &&
              o.bbox.width === a.bbox.width &&
              o.bbox.height === a.bbox.height &&
              !(0, er.mZ)(e, o)
            ))
        ) {
          let t,
            n = 0,
            l = i
          for (let i = 0; i < 18 && l - n > 0.01; i++) {
            let i = (n + l) / 2,
              a = r(i)
            ;(0, er.mZ)(e, a) ? ((n = i), (t = a)) : (l = i)
          }
          a = t ?? r(Math.min(i, 0.01))
        }
      } catch (e) {
        if (!(e instanceof er.Zo)) throw e
        a = { ...t, text: n }
      }
      let s = (0, ei.$C)(t).origin ?? t
      return (
        (0, er.ET)(a.rendering) && !(0, er.ET)(t.rendering) && (s = t),
        (0, ei.pb)(a, i, o && a.rendering.font_size === i ? void 0 : s),
        e.items.map((e) => (e === t ? a : e))
      )
    }
    function ey(e, t) {
      return ex.every((n) => e[n] === t[n])
    }
    function eb(e, t, n, i, r, l = i.fontSize) {
      let a = t.rendering,
        o = a.line_height
      i.lineHeight !== n.lineHeight
        ? (o = i.lineHeight * (l / i.fontSize))
        : null != o && l !== n.fontSize && (o = (o / n.fontSize) * l)
      let s = {
        ...a,
        font_id: i.fontId,
        font_size: l,
        color: i.color,
        align: r || i.alignment !== n.alignment ? i.alignment : a.align,
        rotation: i.rotation,
        ...(o !== a.line_height ? { line_height: o } : {}),
        ...(i.horizontalScale !== n.horizontalScale ? { horizontal_scale: i.horizontalScale } : {}),
        ...(i.letterSpacing !== n.letterSpacing ? { letter_spacing: i.letterSpacing } : {}),
        ...(i.wordSpacing !== n.wordSpacing ? { word_spacing: i.wordSpacing } : {}),
        ...(i.color !== n.color ? { fill_gradient: null } : {}),
      }
      return (
        r && !n.wrapText
          ? (s = { ...s, ...er.N$ })
          : n.wrapText ||
            ey(i, n) ||
            (s = (0, er.qD)(e, i.id, s, i.text, { previous: n.alignment, next: i.alignment })),
        { ...t, text: i.text, rendering: s }
      )
    }
    function ew(e, t, n, i, r = t.rendering.font_size) {
      let { bbox: l } = t,
        a = n.rendering,
        o = { ...t.rendering },
        s = "wording" === i ? n.text : t.text,
        { width: d, height: u } = e.snapshot.content,
        c = (0, er.IR)(t, d, u),
        g = { previous: c, next: c }
      switch (i) {
        case "position":
        case "size": {
          let { x: e, y: r, width: a, height: o } = n.bbox
          return (0, er.fA)(t, { ...l, ...("position" === i ? { x: e, y: r } : { width: a, height: o }) })
        }
        case "guides":
          break
        case "color":
          return ((o.color = a.color), (o.fill_gradient = a.fill_gradient), { ...t, rendering: o })
        case "rotation":
          return ((o.rotation = a.rotation), { ...t, rendering: o })
        case "font":
          o.font_id = a.font_id
          break
        case "wording":
        case "fontSize":
          var m = o,
            h = a,
            f = r
          if (null != m.line_height) {
            let e = m.line_height * (f / m.font_size)
            m.line_height = eE(e, h.line_height) ? h.line_height : e
          }
          m.font_size = f
          break
        case "alignment":
          ;((g.next = (0, er.IR)(n, d, u)), (o.align = g.next))
          break
        case "lineHeight":
          ;(eM(o, a, "line_height"), null != o.line_height && (o.line_height *= o.font_size / a.font_size))
          break
        case "letterSpacing":
          o.letter_spacing = a.letter_spacing
          break
        case "wordSpacing":
          o.word_spacing = a.word_spacing
          break
        case "characterWidth":
          o.horizontal_scale = a.horizontal_scale
          break
        case "layer":
        case "stack":
          return t
      }
      let x = { ...t, text: s, rendering: o }
      return (function (e, t, { origin: n, refit: i, seed: r }, l) {
        let { id: a, text: o, rendering: s } = t,
          { width: d, height: u } = e.snapshot.content,
          c = n.rendering,
          g = e
        if (null != r) {
          for (let t of ((g = { ...e, items: [r] }),
          ["baseline", "upper_contour", "line_layout", "render_width", "start_offset"]))
            eM(s, r.rendering, t)
          l.previous = (0, er.IR)(r, d, u)
        }
        if ((0, er.ET)(s)) return t
        let m = (function (e, t, n, i) {
          function r(e, n) {
            if (!n) return e
            let r = { ...e }
            for (let t of ["baseline", "upper_contour"]) (!i || eh(e[t], n[t])) && eM(r, n, t)
            for (let l of ["font_size", "render_width", "start_offset"]) {
              let a = "start_offset" === l
              i && eE(e[l], n[l] ?? (a ? (t.start_offset ?? 0) : null), a ? (n.render_width ?? 0) : 0) && eM(r, n, l)
            }
            return r
          }
          let l = r(e, t)
          return (
            null != e.line_layout &&
              (l.line_layout = n.split("\n").map((n, i) => {
                let l = e.line_layout?.[i]
                return l ? r(l, t.line_layout?.[i]) : null
              })),
            l
          )
        })((0, er.qD)(g, a, s, o, l), c, o, i)
        return (
          i &&
            !c.baseline &&
            m.baseline &&
            eh(m.baseline, (0, er.rv)({ ...e, items: [n] }, a)?.baseline) &&
            eM(m, c, "baseline"),
          (i || null != r) &&
            o === n.text &&
            m.render_width === c.render_width &&
            m.baseline === c.baseline &&
            l.next === (0, er.IR)(n, d, u) &&
            ((m.align = c.align), eM(m, c, "start_offset")),
          { ...t, rendering: m }
        )
      })(
        e,
        x,
        (function (e, t, n, i) {
          let r,
            { text: l, rendering: a } = n,
            o = a.font_size,
            s = (0, ei.$C)(e).origin,
            d = ej(i),
            u = "guides" === i ? t : void 0
          if (("wording" === i && (0, er.ET)(a) && (u = s), !d && null == u))
            return { origin: e, refit: d, seed: void 0 }
          let c = (u && (0, ei.$C)(u).origin) ?? s,
            g = d && c?.text === l && c.rendering.font_size === o ? c : t,
            m = (0, er.fA)(g, e.bbox)
          return (null != u && (r = u === g ? m : (0, er.fA)(u, e.bbox)), { origin: m, refit: d, seed: r })
        })(t, n, x, i),
        g,
      )
    }
    function ej(e) {
      return "wording" === e || "fontSize" === e
    }
    function eM(e, t, n) {
      Object.hasOwn(t, n) ? (e[n] = t[n]) : delete e[n]
    }
    function eE(e, t, n = 0) {
      return null != e && null != t && Math.abs(e - t) <= 4 * Number.EPSILON * Math.max(Math.abs(t), n)
    }
    var eT = n("OIp5"),
      eS = n("ERNO"),
      ek = n("RaOQ"),
      e_ = n("oo8q"),
      eC = n("LMaG"),
      eI = n("I1iB"),
      eA = n("eT96"),
      ez = n("MrQ5"),
      eR = n("EGCJ"),
      eP = n("nzx4"),
      eN = n("v2mk")
    let eD = ["ArrowUp", "ArrowDown"]
    function eL(e) {
      let t,
        n,
        l,
        a,
        o,
        s,
        d,
        c,
        g = (0, r.c)(34),
        { label: m, value: h, onChange: f, step: x, min: p, max: v, suffix: y } = e,
        b = void 0 === x ? 1 : x,
        w = void 0 === p ? 0 : p,
        j = String(Math.round(100 * h) / 100),
        [M, E] = (0, u.useState)(null)
      null != M && M.base !== h && E(null)
      let T = M?.text ?? j
      g[0] !== j || g[1] !== v || g[2] !== w || g[3] !== f || g[4] !== h
        ? ((t = (e) => {
            let t = e.valueAsNumber
            ;(E(null), e.value !== j && Number.isFinite(t) && t >= w && (null == v || t <= v) && t !== h && f(t))
          }),
          (g[0] = j),
          (g[1] = v),
          (g[2] = w),
          (g[3] = f),
          (g[4] = h),
          (g[5] = t))
        : (t = g[5])
      let S = t
      return (
        g[6] !== h ? ((n = (e) => E({ base: h, text: e.currentTarget.value })), (g[6] = h), (g[7] = n)) : (n = g[7]),
        g[8] !== S ? ((l = (e) => S(e.currentTarget)), (g[8] = S), (g[9] = l)) : (l = g[9]),
        g[10] !== S || g[11] !== j || g[12] !== f || g[13] !== b || g[14] !== T || g[15] !== h
          ? ((a = (e) => {
              e.nativeEvent.isComposing ||
                ((0, eN.E)(e.key, ...eD)
                  ? (eB(e, h, b, f), E(null))
                  : ("Enter" === e.key || ("Escape" === e.key && T !== j)) &&
                    (e.preventDefault(), e.stopPropagation(), "Enter" === e.key ? S(e.currentTarget) : E(null)))
            }),
            (g[10] = S),
            (g[11] = j),
            (g[12] = f),
            (g[13] = b),
            (g[14] = T),
            (g[15] = h),
            (g[16] = a))
          : (a = g[16]),
        g[17] !== m || g[18] !== v || g[19] !== w || g[20] !== n || g[21] !== l || g[22] !== a || g[23] !== T
          ? ((o = (0, i.jsx)("input", {
              type: "number",
              "aria-label": m,
              className:
                "h-full min-w-0 flex-1 appearance-none bg-transparent text-end outline-none disabled:cursor-not-allowed disabled:text-secondary [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
              min: w,
              max: v,
              step: "any",
              value: T,
              onChange: n,
              onBlur: l,
              onKeyDown: a,
            })),
            (g[17] = m),
            (g[18] = v),
            (g[19] = w),
            (g[20] = n),
            (g[21] = l),
            (g[22] = a),
            (g[23] = T),
            (g[24] = o))
          : (o = g[24]),
        g[25] !== y || g[26] !== T
          ? ((s =
              "" !== T &&
              (0, i.jsx)("span", { "aria-hidden": !0, className: "shrink-0 text-secondary select-none", children: y })),
            (g[25] = y),
            (g[26] = T),
            (g[27] = s))
          : (s = g[27]),
        g[28] !== o || g[29] !== s
          ? ((d = (0, i.jsxs)("span", {
              className:
                "flex h-6.5 min-w-0 cursor-text items-center justify-end gap-0.5 rounded-md border border-transparent px-1.5 tabular-nums focus-within:border-ring focus-within:bg-secondary-ghost-hover hover:bg-secondary-ghost-hover forced-colors:focus-within:outline",
              children: [o, s],
            })),
            (g[28] = o),
            (g[29] = s),
            (g[30] = d))
          : (d = g[30]),
        g[31] !== m || g[32] !== d
          ? ((c = (0, i.jsxs)("label", {
              className: "grid min-w-0 grid-cols-[minmax(0,1fr)_6rem] items-center gap-2 text-xs text-default",
              children: [m, d],
            })),
            (g[31] = m),
            (g[32] = d),
            (g[33] = c))
          : (c = g[33]),
        c
      )
    }
    function e$(e) {
      let t,
        n,
        l = (0, r.c)(7),
        { children: a, value: o, step: s, onChange: d } = e,
        u = void 0 === s ? 1 : s
      return (
        l[0] !== d || l[1] !== u || l[2] !== o
          ? ((t = (e) => eB(e, o, u, d)), (l[0] = d), (l[1] = u), (l[2] = o), (l[3] = t))
          : (t = l[3]),
        l[4] !== a || l[5] !== t
          ? ((n = (0, i.jsx)("div", { className: "contents", onKeyDownCapture: t, children: a })),
            (l[4] = a),
            (l[5] = t),
            (l[6] = n))
          : (n = l[6]),
        n
      )
    }
    function eB(e, t, n, i) {
      let r = e.target
      if (!(r instanceof HTMLInputElement) || e.nativeEvent.isComposing || !(0, eN.E)(e.key, ...eD)) return
      ;(e.preventDefault(), e.stopPropagation())
      let l = r.valueAsNumber,
        a = Number.isFinite(l) && (null == t || l !== Math.round(100 * t) / 100) ? l : (t ?? 0),
        o = "ArrowUp" === e.key ? n : -n,
        s = Math.min(r.max ? Number(r.max) : 1 / 0, Math.max(r.min ? Number(r.min) : -1 / 0, a + o))
      ;((r.value = String(s)), s !== t && i(s))
    }
    var eF = n("Lhpx")
    function eU(e) {
      let t,
        n,
        l,
        a = (0, r.c)(4),
        { children: o } = e,
        s = (0, u.useRef)(void 0)
      return (
        a[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (e) => {
              e.target instanceof Element &&
                e.currentTarget.contains(e.target) &&
                e.target.closest('[aria-haspopup]:not([aria-expanded="true"])') &&
                (s.current = e.currentTarget.ownerDocument.activeElement)
            }),
            (n = (e) => {
              e.target instanceof Node && e.currentTarget.contains(e.target) && (s.current = void 0)
            }),
            (a[0] = t),
            (a[1] = n))
          : ((t = a[0]), (n = a[1])),
        a[2] !== o
          ? ((l = (0, i.jsx)("div", {
              className: "relative",
              "data-menu-overlay-surface": !0,
              onPointerDownCapture: t,
              onKeyDownCapture: n,
              children: (0, i.jsx)(eR.a, { value: s, children: o }),
            })),
            (a[2] = o),
            (a[3] = l))
          : (l = a[3]),
        l
      )
    }
    function eO(e) {
      let t,
        n,
        l,
        a,
        o,
        s,
        d,
        u,
        c,
        g,
        m,
        h = (0, r.c)(33),
        f = (0, K.A)(),
        { selected: p, menuPlacement: v, disabled: y } = e
      ;(h[0] !== e ? ((t = (0, i.jsx)(eK, { ...e })), (h[0] = e), (h[1] = t)) : (t = h[1]),
        h[2] !== y || h[3] !== v || h[4] !== e.onChange || h[5] !== p
          ? ((n = (0, i.jsx)(eq, { selected: p, menuPlacement: v, disabled: y, onChange: e.onChange })),
            (h[2] = y),
            (h[3] = v),
            (h[4] = e.onChange),
            (h[5] = p),
            (h[6] = n))
          : (n = h[6]),
        h[7] !== f
          ? ((l = f.formatMessage({ id: "presentationEditor.textAlignment", defaultMessage: "Text alignment" })),
            (h[7] = f),
            (h[8] = l))
          : (l = h[8]),
        h[9] !== f || h[10] !== p.alignment
          ? ((a = f.formatMessage(
              {
                id: "imageTextEditing.currentAlignment",
                defaultMessage: "{alignment, select, left {Align left} center {Align center} other {Align right}}",
              },
              { alignment: p.alignment },
            )),
            (h[9] = f),
            (h[10] = p.alignment),
            (h[11] = a))
          : (a = h[11]),
        h[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = { left: eS.z, center: eT.v, right: ek.E }), (h[12] = o))
          : (o = h[12]))
      let b = o[p.alignment]
      return (
        h[13] !== b ? ((s = (0, i.jsx)(x.I, { asset: b })), (h[13] = b), (h[14] = s)) : (s = h[14]),
        h[15] !== l || h[16] !== a || h[17] !== s
          ? ((d = (0, i.jsx)(eP.Wv, {
              asChild: !0,
              children: (0, i.jsx)(H.P, {
                color: "ghostActive",
                size: "formatToolbarIcon",
                "aria-label": l,
                "aria-description": a,
                children: s,
              }),
            })),
            (h[15] = l),
            (h[16] = a),
            (h[17] = s),
            (h[18] = d))
          : (d = h[18]),
        h[19] !== e.onChange || h[20] !== p
          ? ((u = (0, i.jsx)(eG, { selected: p, onChange: e.onChange })),
            (h[19] = e.onChange),
            (h[20] = p),
            (h[21] = u))
          : (u = h[21]),
        h[22] !== v || h[23] !== u
          ? ((c = (0, i.jsx)(eP.hl, { ...v, disablePadding: !0, size: "content", variant: "menu", children: u })),
            (h[22] = v),
            (h[23] = u),
            (h[24] = c))
          : (c = h[24]),
        h[25] !== d || h[26] !== c
          ? ((g = (0, i.jsxs)(eP.AM, { children: [d, c] })), (h[25] = d), (h[26] = c), (h[27] = g))
          : (g = h[27]),
        h[28] !== y || h[29] !== t || h[30] !== n || h[31] !== g
          ? ((m = (0, i.jsxs)("fieldset", { className: "contents", disabled: y, children: [t, n, g] })),
            (h[28] = y),
            (h[29] = t),
            (h[30] = n),
            (h[31] = g),
            (h[32] = m))
          : (m = h[32]),
        m
      )
    }
    function eK(e) {
      let t,
        n,
        l,
        a,
        o,
        s,
        d,
        g,
        m,
        h,
        f,
        x,
        v,
        y,
        b,
        w,
        j,
        M,
        E,
        T,
        S,
        k = (0, r.c)(70),
        { source: _, selected: C, menuPlacement: I, disabled: A, inPanel: z, onChange: R } = e,
        P = void 0 !== A && A,
        N = void 0 !== z && z,
        D = (0, K.A)(),
        L = (0, u.useId)()
      if (
        k[0] !== P ||
        k[1] !== L ||
        k[2] !== N ||
        k[3] !== D ||
        k[4] !== I ||
        k[5] !== R ||
        k[6] !== C ||
        k[7] !== _.assets ||
        k[8] !== _.snapshot.content.fonts
      ) {
        let e, r, u, y, b
        k[22] !== _.assets
          ? ((e = (e) => {
              let t = _.assets.fonts.find((t) => t.id === e.id),
                n =
                  null != t &&
                  Array.from(e.name).every(
                    (n) => t.codePoints.has(n.codePointAt(0) ?? 0) && !e.missing_characters?.includes(n),
                  )
              return { id: e.id, name: e.name, family: n ? t.family : void 0 }
            }),
            (k[22] = _.assets),
            (k[23] = e))
          : (e = k[23])
        let w = _.snapshot.content.fonts.map(e)
        k[24] !== C.fontId ? ((r = (e) => e.id === C.fontId), (k[24] = C.fontId), (k[25] = r)) : (r = k[25])
        let j = w.find(r)
        ;((n = ez.Ab),
          (f = I),
          (x = "opaque"),
          (v = P),
          (l = "menuBounded"),
          (a = "pointer-events-auto min-w-50"),
          k[26] !== D
            ? ((u = D.formatMessage({ id: "presentationEditor.font", defaultMessage: "Font family" })),
              (k[26] = D),
              (k[27] = u))
            : (u = k[27]),
          k[28] === Symbol.for("react.memo_cache_sentinel") ? ((y = (0, i.jsx)(p.HIf, {})), (k[28] = y)) : (y = k[28]),
          (o = (0, i.jsxs)(H.P, {
            color: N ? "field" : "ghostActive",
            size: N ? "field" : "formatToolbar",
            contentLayout: "dropdown",
            className: N ? "w-full justify-between" : void 0,
            allowShrink: !0,
            "aria-label": u,
            children: [
              (0, i.jsx)("span", {
                className: N ? "min-w-0 truncate" : "max-w-32 truncate @max-[480px]:max-w-12",
                style: { fontFamily: j?.family },
                children: j?.name ?? (0, i.jsx)(c.A, { id: "presentationEditor.mixed", defaultMessage: "Mixed" }),
              }),
              y,
            ],
          })),
          k[29] === Symbol.for("react.memo_cache_sentinel")
            ? ((b = (0, i.jsx)(c.A, { id: "imageTextEditing.imageFonts", defaultMessage: "From this image" })),
              (k[29] = b))
            : (b = k[29]),
          k[30] !== L
            ? ((s = (0, i.jsx)(ez.ms.SectionLabel, { children: (0, i.jsx)("span", { id: L, children: b }) })),
              (k[30] = L),
              (k[31] = s))
            : (s = k[31]),
          (t = ez.ms.RadioGroup),
          (d = L),
          (g = C.fontId),
          k[32] !== R || k[33] !== C
            ? ((m = (e) => R({ ...C, fontId: e })), (k[32] = R), (k[33] = C), (k[34] = m))
            : (m = k[34]),
          (h = w.map(eH)),
          (k[0] = P),
          (k[1] = L),
          (k[2] = N),
          (k[3] = D),
          (k[4] = I),
          (k[5] = R),
          (k[6] = C),
          (k[7] = _.assets),
          (k[8] = _.snapshot.content.fonts),
          (k[9] = t),
          (k[10] = n),
          (k[11] = l),
          (k[12] = a),
          (k[13] = o),
          (k[14] = s),
          (k[15] = d),
          (k[16] = g),
          (k[17] = m),
          (k[18] = h),
          (k[19] = f),
          (k[20] = x),
          (k[21] = v))
      } else
        ((t = k[9]),
          (n = k[10]),
          (l = k[11]),
          (a = k[12]),
          (o = k[13]),
          (s = k[14]),
          (d = k[15]),
          (g = k[16]),
          (m = k[17]),
          (h = k[18]),
          (f = k[19]),
          (x = k[20]),
          (v = k[21]))
      ;(k[35] !== t || k[36] !== d || k[37] !== g || k[38] !== m || k[39] !== h
        ? ((y = (0, i.jsx)(t, { "aria-labelledby": d, value: g, onValueChange: m, children: h })),
          (k[35] = t),
          (k[36] = d),
          (k[37] = g),
          (k[38] = m),
          (k[39] = h),
          (k[40] = y))
        : (y = k[40]),
        k[41] !== n ||
        k[42] !== l ||
        k[43] !== a ||
        k[44] !== o ||
        k[45] !== s ||
        k[46] !== y ||
        k[47] !== f ||
        k[48] !== x ||
        k[49] !== v
          ? ((b = (0, i.jsxs)(n, {
              ...f,
              surface: x,
              disabled: v,
              contentWidth: l,
              contentClassName: a,
              triggerButton: o,
              children: [s, y],
            })),
            (k[41] = n),
            (k[42] = l),
            (k[43] = a),
            (k[44] = o),
            (k[45] = s),
            (k[46] = y),
            (k[47] = f),
            (k[48] = x),
            (k[49] = v),
            (k[50] = b))
          : (b = k[50]),
        k[51] !== _.items ? ((w = new Set(_.items.flatMap(eY))), (k[51] = _.items), (k[52] = w)) : (w = k[52]),
        k[53] !== w ? ((j = [...w]), (k[53] = w), (k[54] = j)) : (j = k[54]))
      let $ = C.color
      return (
        k[55] !== D
          ? ((M = D.formatMessage({ id: "imageTextEditing.textColor", defaultMessage: "Text color" })),
            (k[55] = D),
            (k[56] = M))
          : (M = k[56]),
        k[57] !== R || k[58] !== C
          ? ((E = (e) => {
              ;/^#[0-9a-f]{6}$/i.test(e) && R({ ...C, color: e })
            }),
            (k[57] = R),
            (k[58] = C),
            (k[59] = E))
          : (E = k[59]),
        k[60] !== P || k[61] !== I || k[62] !== C.color || k[63] !== j || k[64] !== M || k[65] !== E
          ? ((T = (0, i.jsx)(eC.v, {
              ...I,
              palette: j,
              variant: "toolbar",
              color: $,
              disabled: P,
              label: M,
              onChange: E,
            })),
            (k[60] = P),
            (k[61] = I),
            (k[62] = C.color),
            (k[63] = j),
            (k[64] = M),
            (k[65] = E),
            (k[66] = T))
          : (T = k[66]),
        k[67] !== b || k[68] !== T
          ? ((S = (0, i.jsxs)(i.Fragment, { children: [b, T] })), (k[67] = b), (k[68] = T), (k[69] = S))
          : (S = k[69]),
        S
      )
    }
    function eY(e) {
      return "text" === e.kind && "editable" === e.rendering.mode
        ? [e.rendering.color, ...(e.rendering.fill_gradient?.stops.map(eW) ?? [])]
        : []
    }
    function eW(e) {
      return e.color
    }
    function eH(e) {
      return (0, i.jsx)(
        ez.ms.RadioItem,
        {
          value: e.id,
          textValue: e.name,
          children: (0, i.jsx)("span", { style: { fontFamily: e.family }, children: e.name }),
        },
        e.id,
      )
    }
    function eq(e) {
      let t,
        n,
        l,
        a,
        o,
        s,
        d,
        g,
        m,
        h = (0, r.c)(26),
        { selected: f, menuPlacement: x, disabled: p, onChange: v, inPanel: y } = e,
        b = void 0 !== p && p,
        w = (0, K.A)(),
        j = (0, e_.useDirection)(),
        M = (0, u.useRef)(null)
      h[0] !== v || h[1] !== f
        ? ((t = (e) => v({ ...f, fontSize: e })), (h[0] = v), (h[1] = f), (h[2] = t))
        : (t = h[2])
      let E = t,
        T = f.fontSize,
        S = void 0 !== y && y ? "w-full min-w-0" : "w-fit max-w-29 shrink-0"
      ;(h[3] !== j || h[4] !== x
        ? ((n = (e, t) =>
            (function (e, t, n, { align: i, side: r, direction: l }) {
              if (null == e) return {}
              let a = e.getBoundingClientRect(),
                o = t.getBoundingClientRect(),
                s = t.closest("[data-menu-overlay-surface]")?.getBoundingClientRect() ?? a
              return {
                alignOffset: (i === ("ltr" === l ? "start" : "end") ? a.left - o.left : o.right - a.right) - n,
                sideOffset: (0, eF.ot)(n) + ("top" === r ? o.top - s.top : s.bottom - o.bottom),
                minWidth: a.width / n,
              }
            })(M.current, e, t, { ...x, direction: j })),
          (h[3] = j),
          (h[4] = x),
          (h[5] = n))
        : (n = h[5]),
        h[6] !== x || h[7] !== n
          ? ((l = { ...x, surface: "opaque", getPlacement: n }), (h[6] = x), (h[7] = n), (h[8] = l))
          : (l = h[8]),
        h[9] !== w
          ? ((a = w.formatMessage({ id: "artifactEditor.fontSize", defaultMessage: "Font size" })),
            (h[9] = w),
            (h[10] = a))
          : (a = h[10]))
      let k = f.fontSize
      return (
        h[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, i.jsx)(c.A, { id: "imageTextEditing.pixelUnit", defaultMessage: "px" })),
            (s = [72, 48, 36, 28, 20].map(eX)),
            (h[11] = o),
            (h[12] = s))
          : ((o = h[11]), (s = h[12])),
        h[13] !== E || h[14] !== b || h[15] !== f.fontSize || h[16] !== l || h[17] !== a
          ? ((d = (0, i.jsx)(eI.D, {
              menuPlacement: l,
              label: a,
              value: k,
              disabled: b,
              onChange: E,
              min: 1,
              max: 8192,
              suffix: o,
              presets: s,
            })),
            (h[13] = E),
            (h[14] = b),
            (h[15] = f.fontSize),
            (h[16] = l),
            (h[17] = a),
            (h[18] = d))
          : (d = h[18]),
        h[19] !== d || h[20] !== S
          ? ((g = (0, i.jsx)("div", { ref: M, className: S, children: d })), (h[19] = d), (h[20] = S), (h[21] = g))
          : (g = h[21]),
        h[22] !== E || h[23] !== f.fontSize || h[24] !== g
          ? ((m = (0, i.jsx)(e$, { value: T, onChange: E, children: g })),
            (h[22] = E),
            (h[23] = f.fontSize),
            (h[24] = g),
            (h[25] = m))
          : (m = h[25]),
        m
      )
    }
    function eX(e, t) {
      return {
        value: e,
        label: (0, i.jsxs)("span", {
          className: "flex w-full items-center justify-between gap-6",
          children: [
            (0, i.jsx)(c.A, {
              id: "artifactEditor.sizePresetLabel",
              defaultMessage: "{index, select, 0 {Display} 1 {Header} 2 {Subheading} 3 {Body} other {Small}}",
              values: { index: t },
            }),
            (0, i.jsx)("span", { className: "text-secondary", children: e }),
          ],
        }),
      }
    }
    function eG(e) {
      let t,
        n,
        l = (0, r.c)(6),
        { selected: a, onChange: o } = e
      return (
        l[0] !== o || l[1] !== a
          ? ((t = (e) => {
              e !== a.alignment && (0, eN.E)(e, "left", "center", "right") && o({ ...a, alignment: e })
            }),
            (l[0] = o),
            (l[1] = a),
            (l[2] = t))
          : (t = l[2]),
        l[3] !== a.alignment || l[4] !== t
          ? ((n = (0, i.jsx)(eA.DJ, { value: a.alignment, onChange: t })), (l[3] = a.alignment), (l[4] = t), (l[5] = n))
          : (n = l[5]),
        n
      )
    }
    var eZ = n("MJeU")
    let eV = (0, l.a)({
      name: "node-to-node-path-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 2.668945, y: 2.667969, width: 14.662109, height: 14.662109 },
        visualBounds: { x: 2.668945, y: 2.667969, width: 14.662109, height: 14.662109 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.668945, y: 2.667969, width: 14.662109, height: 14.662109 },
        center: { x: 10, y: 9.999024 },
        insets: { top: 2.667969, right: 2.668946, bottom: 2.669922, left: 2.668945 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 10, y: 9.999024 }, foreground: { x: 10, y: 9.999024 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M14.57813 2.67188c1.51562 0 2.75 1.23437 2.75 2.75 0 1.51562-1.23438 2.73437-2.75 2.73437-1.28125 0-2.35938-0.875-2.65625-2.07812h-3.375c-0.8125 0-1.20313 0.39062-1.29688 0.71875-0.10937 0.3125-0.01562 0.78125 0.59375 1.17187l4.98438 2.92188c0.01562 0 0.01562 0 0.03125 0 1.04687 0.65625 1.46875 1.73437 1.15625 2.71875-0.3125 0.98437-1.28125 1.64062-2.5625 1.64062h-3.375c-0.29688 1.1875-1.375 2.07813-2.65625 2.07813-1.51563 0-2.75-1.23438-2.75-2.75 0-1.51563 1.23437-2.75 2.75-2.75 1.28125 0 2.35937 0.89062 2.65625 2.09375h3.375c0.8125 0 1.20312-0.39063 1.29687-0.71875 0.10938-0.3125 0.01563-0.79688-0.59375-1.17188l-4.98437-2.92187-0.01563 0c-1.04687-0.65625-1.48437-1.73438-1.17187-2.71875 0.3125-0.98438 1.28125-1.64063 2.5625-1.64063h3.375c0.29687-1.1875 1.375-2.07812 2.65625-2.07812zM5.42188 13.17188c-0.78125 0-1.42188 0.625-1.42188 1.40625 0 0.78125 0.64063 1.42187 1.42188 1.42187 0.78125 0 1.40625-0.64062 1.40625-1.42187 0-0.78125-0.625-1.40625-1.40625-1.40625zM14.57813 4c-0.78125 0-1.40625 0.64063-1.40625 1.42188 0 0.78125 0.625 1.40625 1.40625 1.40625 0.78125 0 1.42187-0.625 1.42187-1.40625 0-0.78125-0.64062-1.42188-1.42187-1.42188z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var eQ = n("EShr"),
      eJ = n("LQxe")
    function e0(e) {
      let t,
        n = (0, r.c)(6),
        { rows: l, emptyIcon: a, emptyLabel: o, emptyAction: s } = e
      if (0 === l.length) {
        let e
        return (
          n[0] !== s || n[1] !== a || n[2] !== o
            ? ((e = (0, i.jsx)(e1, { icon: a, label: o, action: s })), (n[0] = s), (n[1] = a), (n[2] = o), (n[3] = e))
            : (e = n[3]),
          e
        )
      }
      return (n[4] !== l ? ((t = (0, i.jsx)(eJ.b, { rows: l })), (n[4] = l), (n[5] = t)) : (t = n[5]), t)
    }
    function e1(e) {
      let t,
        n,
        l,
        a = (0, r.c)(9),
        { icon: s, label: d, action: u, centered: c } = e,
        g = void 0 !== c && c ? "justify-center-safe py-4" : "pt-40"
      return (
        a[0] !== g
          ? ((t = (0, o.A)(
              "flex min-h-0 flex-1 flex-col items-center gap-4 overflow-y-auto px-8 text-center text-secondary select-none",
              g,
            )),
            (a[0] = g),
            (a[1] = t))
          : (t = a[1]),
        a[2] !== d
          ? ((n = (0, i.jsx)("p", { className: "text-base leading-5", children: d })), (a[2] = d), (a[3] = n))
          : (n = a[3]),
        a[4] !== u || a[5] !== s || a[6] !== t || a[7] !== n
          ? ((l = (0, i.jsxs)("div", { className: t, children: [s, n, u] })),
            (a[4] = u),
            (a[5] = s),
            (a[6] = t),
            (a[7] = n),
            (a[8] = l))
          : (l = a[8]),
        l
      )
    }
    let e2 = (0, Y.YK)({
      baseline: {
        id: "imageTextEditing.shapeTextOnImage",
        defaultMessage: "Drag a guide point on the image to bend the text.",
      },
      upper_contour: {
        id: "imageTextEditing.shapeLetterHeightOnImage",
        defaultMessage: "Drag a point on the upper guide to change the letter height.",
      },
      unavailable: { id: "imageTextEditing.noGuides", defaultMessage: "This text layer has no editable guides." },
    })
    function e5(e) {
      let t,
        n,
        l,
        a,
        o,
        s,
        d,
        u,
        g,
        m,
        f,
        p = (0, r.c)(43),
        { guides: v, active: y, editing: b, text: w, onSelect: j, onStart: M, onDone: E, startButtonRef: T } = e,
        S = (0, K.A)()
      if (!b) {
        let e,
          t,
          n,
          r = 0 === v.length
        return (
          p[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(x.I, { asset: eZ.i })),
              (t = (0, i.jsx)(c.A, { id: "imageTextEditing.editGuides", defaultMessage: "Edit text guides" })),
              (p[0] = e),
              (p[1] = t))
            : ((e = p[0]), (t = p[1])),
          p[2] !== M || p[3] !== T || p[4] !== r
            ? ((n = (0, i.jsxs)(h.$, {
                ref: T,
                color: "ghostSecondary",
                size: "menuRow",
                disabled: r,
                onClick: M,
                onMouseDown: e7,
                children: [e, t],
              })),
              (p[2] = M),
              (p[3] = T),
              (p[4] = r),
              (p[5] = n))
            : (n = p[5]),
          n
        )
      }
      if (p[6] !== y?.lineIndex || p[7] !== v) {
        let e
        ;((t = v.filter(e3)),
          p[10] !== y?.lineIndex
            ? ((e = (e) => e.lineIndex === y?.lineIndex), (p[10] = y?.lineIndex), (p[11] = e))
            : (e = p[11]),
          (n = t.find(e)),
          (p[6] = y?.lineIndex),
          (p[7] = v),
          (p[8] = t),
          (p[9] = n))
      } else ((t = p[8]), (n = p[9]))
      let k = n
      if (p[12] !== y?.lineIndex || p[13] !== v) {
        let e
        ;(p[15] !== y?.lineIndex
          ? ((e = (e) => "upper_contour" === e.kind && e.lineIndex === y?.lineIndex),
            (p[15] = y?.lineIndex),
            (p[16] = e))
          : (e = p[16]),
          (l = v.find(e)),
          (p[12] = y?.lineIndex),
          (p[13] = v),
          (p[14] = l))
      } else l = p[14]
      let _ = l
      p[17] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = (0, i.jsx)(x.I, { asset: eV })), (p[17] = a))
        : (a = p[17])
      let C = e2[y?.kind ?? "unavailable"]
      return (
        p[18] !== C
          ? ((o = (0, i.jsx)("span", { role: "status", children: (0, i.jsx)(c.A, { ...C }) })),
            (p[18] = C),
            (p[19] = o))
          : (o = p[19]),
        p[20] !== y?.kind || p[21] !== k || p[22] !== t || p[23] !== v || p[24] !== j || p[25] !== w
          ? ((s =
              null != k &&
              t.length > 1 &&
              (0, i.jsx)(e4, {
                baselines: t,
                selected: k,
                text: w,
                onSelect: (e) => {
                  let t = v.find((t) => t.lineIndex === e.lineIndex && t.kind === y?.kind)
                  j(t?.id ?? e.id)
                },
              })),
            (p[20] = y?.kind),
            (p[21] = k),
            (p[22] = t),
            (p[23] = v),
            (p[24] = j),
            (p[25] = w),
            (p[26] = s))
          : (s = p[26]),
        p[27] !== y || p[28] !== k || p[29] !== S || p[30] !== j || p[31] !== _
          ? ((d =
              null != k &&
              null != _ &&
              null != y &&
              (0, i.jsx)(eQ.T, {
                fullWidth: !0,
                variant: "field",
                focusRing: "surface",
                unselectedColor: "ghostActive",
                className: "max-w-60",
                ariaLabel: S.formatMessage({ id: "imageTextEditing.guideMode", defaultMessage: "Text guide" }),
                selectedId: y.id,
                onSelect: j,
                options: [
                  { id: k.id, label: (0, i.jsx)(c.A, { id: "imageTextEditing.bendGuide", defaultMessage: "Bend" }) },
                  {
                    id: _.id,
                    label: (0, i.jsx)(c.A, { id: "imageTextEditing.heightGuide", defaultMessage: "Letter height" }),
                  },
                ],
              })),
            (p[27] = y),
            (p[28] = k),
            (p[29] = S),
            (p[30] = j),
            (p[31] = _),
            (p[32] = d))
          : (d = p[32]),
        p[33] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, i.jsx)(c.A, { id: "imageTextEditing.finishGuides", defaultMessage: "Done" })), (p[33] = u))
          : (u = p[33]),
        p[34] !== E
          ? ((g = (0, i.jsx)(h.$, { color: "outline", size: "dialog", onClick: E, children: u })),
            (p[34] = E),
            (p[35] = g))
          : (g = p[35]),
        p[36] !== s || p[37] !== d || p[38] !== g
          ? ((m = (0, i.jsxs)(i.Fragment, { children: [s, d, g] })), (p[36] = s), (p[37] = d), (p[38] = g), (p[39] = m))
          : (m = p[39]),
        p[40] !== m || p[41] !== o
          ? ((f = (0, i.jsx)(e1, { centered: !0, icon: a, label: o, action: m })),
            (p[40] = m),
            (p[41] = o),
            (p[42] = f))
          : (f = p[42]),
        f
      )
    }
    function e3(e) {
      return "baseline" === e.kind
    }
    function e7(e) {
      e.currentTarget.ownerDocument.activeElement instanceof HTMLTextAreaElement && e.preventDefault()
    }
    function e4(e) {
      let t,
        n,
        l,
        a,
        o,
        s,
        d,
        u,
        c,
        g,
        m,
        f,
        x,
        v,
        y,
        b,
        w,
        j,
        M,
        E = (0, r.c)(48),
        { baselines: T, selected: S, text: k, onSelect: _ } = e,
        C = (0, K.A)()
      if (E[0] !== T || E[1] !== C || E[2] !== _ || E[3] !== S || E[4] !== k) {
        let e,
          r,
          b = k.split("\n"),
          w = (e) =>
            null == e.lineIndex
              ? C.formatMessage({ id: "imageTextEditing.sharedGuide", defaultMessage: "Shared guide" })
              : C.formatMessage(
                  { id: "imageTextEditing.guideLineWording", defaultMessage: "Line {number} \xb7 {text}" },
                  { number: e.lineIndex + 1, text: b[e.lineIndex] },
                )
        E[20] !== C
          ? ((e = C.formatMessage({ id: "imageTextEditing.guideTextLine", defaultMessage: "Text line" })),
            (E[20] = C),
            (E[21] = e))
          : (e = E[21])
        let j = e
        ;((d = "w-full max-w-60 text-start"),
          (l = eU),
          (n = ez.Ab),
          (m = "start"),
          (f = "bottom"),
          (x = !0),
          (v = "opaque"),
          (y = "compact"),
          (o = "pointer-events-auto"),
          E[22] === Symbol.for("react.memo_cache_sentinel") ? ((r = (0, i.jsx)(p.HIf, {})), (E[22] = r)) : (r = E[22]),
          (s = (0, i.jsxs)(h.$, {
            size: "field",
            color: "field",
            contentLayout: "dropdown",
            className: "w-full justify-between",
            "aria-label": C.formatMessage(
              { id: "imageTextEditing.currentGuideLine", defaultMessage: "Text line, {line}" },
              { line: w(S) },
            ),
            children: [(0, i.jsx)("span", { dir: "auto", className: "truncate", children: w(S) }), r],
          })),
          (t = ez.ms.RadioGroup),
          (a = j),
          (u = S.id),
          E[23] !== T || E[24] !== _
            ? ((c = (e) => {
                let t = T.find((t) => t.id === e)
                null != t && _(t)
              }),
              (E[23] = T),
              (E[24] = _),
              (E[25] = c))
            : (c = E[25]),
          (g = T.map((e) =>
            (0, i.jsx)(
              ez.ms.RadioItem,
              {
                value: e.id,
                textValue: w(e),
                children: (0, i.jsx)("span", { dir: "auto", className: "truncate", children: w(e) }),
              },
              e.id,
            ),
          )),
          (E[0] = T),
          (E[1] = C),
          (E[2] = _),
          (E[3] = S),
          (E[4] = k),
          (E[5] = t),
          (E[6] = n),
          (E[7] = l),
          (E[8] = a),
          (E[9] = o),
          (E[10] = s),
          (E[11] = d),
          (E[12] = u),
          (E[13] = c),
          (E[14] = g),
          (E[15] = m),
          (E[16] = f),
          (E[17] = x),
          (E[18] = v),
          (E[19] = y))
      } else
        ((t = E[5]),
          (n = E[6]),
          (l = E[7]),
          (a = E[8]),
          (o = E[9]),
          (s = E[10]),
          (d = E[11]),
          (u = E[12]),
          (c = E[13]),
          (g = E[14]),
          (m = E[15]),
          (f = E[16]),
          (x = E[17]),
          (v = E[18]),
          (y = E[19]))
      return (
        E[26] !== t || E[27] !== a || E[28] !== u || E[29] !== c || E[30] !== g
          ? ((b = (0, i.jsx)(t, { "aria-label": a, value: u, onValueChange: c, children: g })),
            (E[26] = t),
            (E[27] = a),
            (E[28] = u),
            (E[29] = c),
            (E[30] = g),
            (E[31] = b))
          : (b = E[31]),
        E[32] !== n ||
        E[33] !== o ||
        E[34] !== s ||
        E[35] !== b ||
        E[36] !== m ||
        E[37] !== f ||
        E[38] !== x ||
        E[39] !== v ||
        E[40] !== y
          ? ((w = (0, i.jsx)(n, {
              align: m,
              side: f,
              matchTriggerWidth: x,
              surface: v,
              contentMaxHeight: y,
              contentClassName: o,
              triggerButton: s,
              children: b,
            })),
            (E[32] = n),
            (E[33] = o),
            (E[34] = s),
            (E[35] = b),
            (E[36] = m),
            (E[37] = f),
            (E[38] = x),
            (E[39] = v),
            (E[40] = y),
            (E[41] = w))
          : (w = E[41]),
        E[42] !== l || E[43] !== w
          ? ((j = (0, i.jsx)(l, { children: w })), (E[42] = l), (E[43] = w), (E[44] = j))
          : (j = E[44]),
        E[45] !== d || E[46] !== j
          ? ((M = (0, i.jsx)("div", { className: d, children: j })), (E[45] = d), (E[46] = j), (E[47] = M))
          : (M = E[47]),
        M
      )
    }
    var e6 = n("ub9g"),
      e8 = n("MXv4")
    function e9(e) {
      let t,
        n,
        l,
        a,
        o,
        s,
        d,
        c = (0, r.c)(33),
        { guides: g, activeGuideId: m, region: h, imageSize: f, displayWidth: x, onStart: p, onMove: v, onEnd: y } = e,
        b = (0, K.A)(),
        w = (0, u.useRef)(null)
      ;(c[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = () => {
            w.current?.querySelector('[role="button"]')?.focus({ preventScroll: !0 })
          }),
          (n = []),
          (c[0] = t),
          (c[1] = n))
        : ((t = c[0]), (n = c[1])),
        (0, u.useLayoutEffect)(t, n))
      let j = (0, u.useId)()
      c[2] !== b
        ? ((l = b.formatMessage({
            id: "imageTextEditing.guidePointHelp",
            defaultMessage:
              "Drag or use the arrow keys to move this point. Hold Shift with an arrow key to move ten pixels.",
          })),
          (c[2] = b),
          (c[3] = l))
        : (l = c[3])
      let M = l,
        E = (0, u.useRef)(null)
      ;(c[4] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = () => () => E.current?.stop(!0)), (c[4] = a))
        : (a = c[4]),
        c[5] !== m || c[6] !== h.id ? ((o = [h.id, m]), (c[5] = m), (c[6] = h.id), (c[7] = o)) : (o = c[7]),
        (0, u.useEffect)(a, o))
      let T = x / f.width
      c[8] !== T ? ((s = (0, e6.h6)(T)), (c[8] = T), (c[9] = s)) : (s = c[9])
      let S = s,
        k = S.halfVisibleSize
      if (
        c[10] !== m ||
        c[11] !== g ||
        c[12] !== b ||
        c[13] !== S.hitRadius ||
        c[14] !== y ||
        c[15] !== v ||
        c[16] !== p ||
        c[17] !== M ||
        c[18] !== j ||
        c[19] !== k ||
        c[20] !== h.height ||
        c[21] !== h.rotation ||
        c[22] !== h.width ||
        c[23] !== h.x ||
        c[24] !== h.y
      ) {
        let e,
          t,
          n,
          r,
          l,
          a = function (e, t, n) {
            if (0 !== e.button || !1 === e.isPrimary || null != E.current) return
            let i = e.currentTarget,
              r = i.getScreenCTM()
            if (null == r) return
            ;(e.stopPropagation(), e.preventDefault(), i.focus({ preventScroll: !0 }))
            let l = e.pointerId,
              a = new DOMPoint(e.clientX, e.clientY).matrixTransform(r.inverse()),
              o = e.clientX,
              s = e.clientY,
              d = t.points[n],
              u = i.ownerDocument.defaultView,
              c = !1,
              g = d.x,
              m = d.y,
              h = () => f(!0)
            function f(e) {
              ;((E.current = null),
                u?.removeEventListener("blur", h),
                i.hasPointerCapture(l) && i.releasePointerCapture(l),
                c && y(e))
            }
            ;((E.current = {
              pointerId: l,
              stop: f,
              move(e) {
                if (!c && 2 >= Math.hypot(e.clientX - o, e.clientY - s)) return
                let r = i.getScreenCTM()
                if (null == r) return void f(!0)
                let l = new DOMPoint(e.clientX, e.clientY).matrixTransform(r.inverse()),
                  u = d.x + (l.x - a.x),
                  h = d.y + (l.y - a.y)
                ;(u !== g || h !== m) && (c || (p(), (c = !0)), (g = u), (m = h), v(t, n, u, h))
              },
            }),
              u?.addEventListener("blur", h),
              i.setPointerCapture(l))
          }
        ;(c[26] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (e) => {
              E.current?.pointerId === e.pointerId && E.current.move(e)
            }),
            (e = (e) => {
              E.current?.pointerId === e.pointerId && (E.current.move(e), E.current?.stop(!1))
            }),
            (t = (e) => {
              E.current?.pointerId === e.pointerId && E.current.stop(!0)
            }),
            (n = (e) => {
              E.current?.pointerId === e.pointerId && E.current.stop(!0)
            }),
            (c[26] = e),
            (c[27] = t),
            (c[28] = n),
            (c[29] = r))
          : ((e = c[26]), (t = c[27]), (n = c[28]), (r = c[29])),
          c[30] !== M || c[31] !== j
            ? ((l = (0, i.jsx)("desc", { id: j, children: M })), (c[30] = M), (c[31] = j), (c[32] = l))
            : (l = c[32]),
          (d = (0, i.jsxs)("g", {
            ref: w,
            transform: `rotate(${h.rotation} ${h.x + h.width / 2} ${h.y + h.height / 2})`,
            onPointerMove: r,
            onPointerUp: e,
            onLostPointerCapture: t,
            onPointerCancel: n,
            children: [
              l,
              g.map((e) =>
                (0, i.jsxs)(
                  "g",
                  {
                    opacity: e.id === m ? 1 : 0.3,
                    className: "baseline" === e.kind ? "text-blue" : "text-orange",
                    children: [
                      e.id === m &&
                        "" !== e.controlPath &&
                        (0, i.jsx)("path", {
                          d: e.controlPath,
                          className: "pointer-events-none",
                          fill: "none",
                          stroke: "currentColor",
                          strokeWidth: 1,
                          strokeOpacity: 0.45,
                          vectorEffect: "non-scaling-stroke",
                        }),
                      (0, i.jsx)("path", {
                        d: e.path,
                        fill: "none",
                        stroke: "white",
                        strokeDasharray: "baseline" === e.kind ? void 0 : "4 3",
                        strokeWidth: 3,
                        strokeOpacity: 0.8,
                        vectorEffect: "non-scaling-stroke",
                      }),
                      (0, i.jsx)("path", {
                        d: e.path,
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: 1.5,
                        strokeDasharray: "baseline" === e.kind ? void 0 : "4 3",
                        vectorEffect: "non-scaling-stroke",
                      }),
                      e.id === m &&
                        e.points.map((t, n) =>
                          (0, i.jsxs)(
                            "g",
                            {
                              role: "button",
                              tabIndex: 0,
                              "aria-describedby": j,
                              "aria-label": b.formatMessage(
                                {
                                  id: "imageTextEditing.guidePoint",
                                  defaultMessage:
                                    "{kind, select, baseline {Baseline} other {Upper contour}}, {line, select, block {text block} other {line {line}}}, {control, select, yes {control point} other {anchor}} {index}",
                                },
                                {
                                  kind: e.kind,
                                  line: null == e.lineIndex ? "block" : e.lineIndex + 1,
                                  control: t.control ? "yes" : "no",
                                  index: n + 1,
                                },
                              ),
                              className:
                                "group pointer-events-auto cursor-grab touch-none outline-hidden active:cursor-grabbing",
                              onPointerDown: (t) => a(t, e, n),
                              onKeyDown: (i) => {
                                if ("Escape" === i.key && null != E.current) {
                                  ;(i.preventDefault(), i.stopPropagation(), E.current.stop(!0))
                                  return
                                }
                                let r = (0, e8.pv)(i.key, i.shiftKey)
                                if (null == r || i.altKey || i.ctrlKey || i.metaKey || null != E.current) return
                                ;(i.preventDefault(), i.stopPropagation(), p())
                                let l = (h.rotation * Math.PI) / 180
                                ;(v(
                                  e,
                                  n,
                                  t.x + r.dx * Math.cos(l) + r.dy * Math.sin(l),
                                  t.y + r.dy * Math.cos(l) - r.dx * Math.sin(l),
                                ),
                                  y(!1))
                              },
                              children: [
                                (0, i.jsx)("circle", { cx: t.x, cy: t.y, r: S.hitRadius, fill: "transparent" }),
                                (0, i.jsx)("circle", {
                                  className: "hidden group-focus-visible:block",
                                  cx: t.x,
                                  cy: t.y,
                                  r: 1.8 * k,
                                  fill: "none",
                                  stroke: "currentColor",
                                  strokeWidth: 2,
                                  vectorEffect: "non-scaling-stroke",
                                }),
                                t.control
                                  ? (0, i.jsx)("circle", {
                                      cx: t.x,
                                      cy: t.y,
                                      r: k,
                                      fill: "white",
                                      stroke: "currentColor",
                                      strokeWidth: 1.5,
                                      vectorEffect: "non-scaling-stroke",
                                    })
                                  : (0, i.jsx)("rect", {
                                      x: t.x - k,
                                      y: t.y - k,
                                      width: 2 * k,
                                      height: 2 * k,
                                      fill: "currentColor",
                                      stroke: "white",
                                      strokeWidth: 1,
                                      vectorEffect: "non-scaling-stroke",
                                    }),
                              ],
                            },
                            n,
                          ),
                        ),
                    ],
                  },
                  e.id,
                ),
              ),
            ],
          })),
          (c[10] = m),
          (c[11] = g),
          (c[12] = b),
          (c[13] = S.hitRadius),
          (c[14] = y),
          (c[15] = v),
          (c[16] = p),
          (c[17] = M),
          (c[18] = j),
          (c[19] = k),
          (c[20] = h.height),
          (c[21] = h.rotation),
          (c[22] = h.width),
          (c[23] = h.x),
          (c[24] = h.y),
          (c[25] = d))
      } else d = c[25]
      return d
    }
    var te = n("IZV1")
    function tt(e) {
      let t,
        n,
        l,
        a,
        o,
        s,
        d = (0, r.c)(13),
        { stage: c } = e,
        g = (0, K.A)(),
        m = (0, u.useRef)(null),
        h = (0, u.useRef)(null),
        [f, x] = (0, u.useState)(null)
      d[0] !== g
        ? ((t = g.formatMessage({ id: "imageTextEditing.emptyBoxLabel", defaultMessage: "Text" })),
          (d[0] = g),
          (d[1] = t))
        : (t = d[1])
      let p = t
      return (
        d[2] !== c
          ? ((n = () => {
              null != m.current && null != h.current && tn(c, m.current, h.current)
            }),
            (d[2] = c),
            (d[3] = n))
          : (n = d[3]),
        d[4] !== c || d[5] !== f ? ((l = [c, f]), (d[4] = c), (d[5] = f), (d[6] = l)) : (l = d[6]),
        (0, u.useLayoutEffect)(n, l),
        d[7] !== p || d[8] !== c
          ? ((a = () => {
              let e = null,
                t = () => {
                  null != e && ((e = null), (h.current = null), x(null))
                },
                n = (n) => {
                  let i = n.target instanceof Element ? n.target.closest("[data-image-text-hover-label]") : null
                  null == i || 0 !== n.buttons || "touch" === n.pointerType
                    ? t()
                    : ((h.current = n),
                      i !== e && ((e = i), x(i.getAttribute("data-image-text-hover-label")?.trim() || p)),
                      null != m.current && tn(c, m.current, n))
                }
              return (
                c.addEventListener("pointermove", n),
                c.addEventListener("pointerdown", t, !0),
                c.addEventListener("pointerleave", t),
                () => {
                  ;(c.removeEventListener("pointermove", n),
                    c.removeEventListener("pointerdown", t, !0),
                    c.removeEventListener("pointerleave", t))
                }
              )
            }),
            (o = [c, p]),
            (d[7] = p),
            (d[8] = c),
            (d[9] = a),
            (d[10] = o))
          : ((a = d[9]), (o = d[10])),
        (0, u.useEffect)(a, o),
        d[11] !== f
          ? ((s =
              null == f
                ? null
                : (0, i.jsx)("span", {
                    ref: m,
                    "aria-hidden": !0,
                    className:
                      "pointer-events-none absolute top-0 left-0 z-10 w-max max-w-44 rounded-full bg-surface-elevated-secondary px-2 py-0.5 text-xs font-medium text-default shadow",
                    children: (0, i.jsx)(te.E, { dir: "auto", animate: !0, children: f }, f),
                  })),
            (d[11] = f),
            (d[12] = s))
          : (s = d[12]),
        s
      )
    }
    function tn(e, t, n) {
      let i = e.getBoundingClientRect()
      if (((t.hidden = 0 === i.width || 0 === i.height), t.hidden)) return
      let r = ((n.clientX - i.left) * e.clientWidth) / i.width,
        l = ((n.clientY - i.top) * e.clientHeight) / i.height,
        a = r + 12 + t.offsetWidth > e.clientWidth ? r - 12 - t.offsetWidth : r + 12,
        o = l + 16 + t.offsetHeight > e.clientHeight ? l - 12 - t.offsetHeight : l + 16
      t.style.transform = `translate(${Math.max(0, a)}px, ${Math.max(0, o)}px)`
    }
    var ti = n("hsmb"),
      tr = n("COGY"),
      tl = n("Fx3v"),
      ta = n("Fa2R"),
      to = n("QBh1")
    function ts(e, t, n, i) {
      let r = [],
        l = null
      for (let [a, o] of e.entries())
        for (let e = 0; e < o.stops.length; e++) {
          let s = o.stops[e]
          s.offset <= n && (null == i || i === a) && (l = s)
          let d = o.stops[e + 1]
          null != d && s.offset >= t && d.offset <= n && r.push([s.top, d.top, d.bottom, s.bottom])
        }
      return { caret: t === n ? l : null, polygons: r }
    }
    function td(e, t, n) {
      let i = n.x - t.x,
        r = n.y - t.y,
        l = i * i + r * r,
        a = 0 === l ? 0 : Math.max(0, Math.min(1, ((e.x - t.x) * i + (e.y - t.y) * r) / l))
      return (e.x - t.x - a * i) ** 2 + (e.y - t.y - a * r) ** 2
    }
    var tu = n("oD0s")
    let tc = ["left", "top", "width", "height"],
      tg = ["x", "y", "width", "height", "wrapText", "rotation"]
    function tm(e) {
      let t,
        n,
        l,
        a,
        s,
        d,
        c,
        g,
        m,
        h,
        f,
        x,
        p,
        v,
        y,
        b,
        w,
        j,
        M,
        E,
        T,
        S,
        k,
        _,
        C,
        I,
        A,
        z,
        R,
        P,
        N,
        D,
        L,
        $,
        B,
        F,
        U,
        Y,
        W,
        H,
        q,
        X,
        G,
        Z,
        V,
        Q,
        J,
        ee,
        et,
        en,
        ei,
        ea,
        eo,
        es,
        ed,
        eu,
        ec,
        eg,
        em,
        eh,
        ef,
        ex,
        ep = (0, r.c)(242),
        {
          region: ev,
          source: ey,
          fonts: eb,
          imageSize: ew,
          displayWidth: ej,
          showHover: eM,
          active: eE,
          handleHost: eT,
          canInteract: eS,
          disabled: ek,
          onSelect: e_,
          onKeyboardFocus: eC,
          onDeselect: eI,
          onDelete: eA,
          onChange: ez,
          onTranslatePreview: eR,
          onMoveStart: eP,
          onMoveEnd: eN,
          onUndo: eD,
          onRedo: eL,
          onEditEnd: e$,
        } = e,
        eB = (0, K.A)(),
        eF = eS && !ek,
        eU = eE && eF,
        eO = (0, u.useRef)(null),
        eK = (0, u.useRef)(null),
        eY = (0, u.useRef)(null),
        eW = (0, u.useRef)(null),
        eH = (0, u.useRef)(null),
        eq = (0, u.useRef)(null),
        [eX, eG] = (0, u.useState)(!1),
        eZ = (0, u.useRef)(null),
        eV = (0, u.useRef)(null),
        eQ = (0, u.useRef)(null),
        [eJ, e0] = (0, u.useState)(!1)
      ep[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { start: 0, end: 0 }), (ep[0] = t)) : (t = ep[0])
      let [e1, e2] = (0, u.useState)(t)
      ep[1] === Symbol.for("react.memo_cache_sentinel") ? ((n = []), (ep[1] = n)) : (n = ep[1])
      let e5 = (0, u.useRef)(n)
      if (
        (ep[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = () => () => eW.current?.stop(!0)), (a = []), (ep[2] = l), (ep[3] = a))
          : ((l = ep[2]), (a = ep[3])),
        (0, u.useEffect)(l, a),
        ep[4] !== eJ
          ? ((s = () => {
              let e = eO.current,
                t = eK.current
              if (!eJ || null == e || null == t) return
              let n = (e) => {
                  !e.ctrlKey && (e.stopPropagation(), t.dispatchEvent(new WheelEvent("wheel", e)) || e.preventDefault())
                },
                i = (e) => {
                  1 === e.button &&
                    (e.stopPropagation(), t.dispatchEvent(new PointerEvent("pointerdown", e)) || e.preventDefault())
                }
              return (
                e.addEventListener("wheel", n, { passive: !1 }),
                e.addEventListener("pointerdown", i),
                () => {
                  ;(e.removeEventListener("wheel", n), e.removeEventListener("pointerdown", i))
                }
              )
            }),
            (d = [eJ]),
            (ep[4] = eJ),
            (ep[5] = s),
            (ep[6] = d))
          : ((s = ep[5]), (d = ep[6])),
        (0, u.useEffect)(s, d),
        ep[7] !== eE || ep[8] !== eS || ep[9] !== ek || ep[10] !== ey.items
          ? ((c = () => {
              let e = eW.current?.translationItems
              ;(eE && eS && !ek && (null == e || e === ey.items)) ||
                (eW.current?.stop(!0),
                (eV.current = null),
                eS || !eE || ek || eZ.current?.(),
                (eZ.current = null),
                (eq.current = null))
            }),
            (g = [eE, eS, ek, ey.items]),
            (ep[7] = eE),
            (ep[8] = eS),
            (ep[9] = ek),
            (ep[10] = ey.items),
            (ep[11] = c),
            (ep[12] = g))
          : ((c = ep[11]), (g = ep[12])),
        (0, u.useLayoutEffect)(c, g),
        ep[13] !== ev.id || ep[14] !== ev.wrapText || ep[15] !== ey.items)
      ) {
        let e
        ;(ep[19] !== ev.id ? ((e = (e) => e.id === ev.id), (ep[19] = ev.id), (ep[20] = e)) : (e = ep[20]),
          (h = ey.items.find(e)),
          (f =
            null == (m = ev.wrapText || h?.kind !== "text" || "editable" !== h.rendering.mode ? null : h.rendering)
              ? ""
              : el(m).filter(Boolean).join(" ")),
          (ep[13] = ev.id),
          (ep[14] = ev.wrapText),
          (ep[15] = ey.items),
          (ep[16] = m),
          (ep[17] = h),
          (ep[18] = f))
      } else ((m = ep[16]), (h = ep[17]), (f = ep[18]))
      let e3 = f
      ep[21] !== eb || ep[22] !== ev || ep[23] !== ey
        ? ((x = () => {
            try {
              e5.current = (0, er.l5)(ey, eb, ev.id)
            } catch {
              e5.current = []
            }
            let e = eY.current
            if (null != e) {
              let t = tp(ev),
                n = ts(e5.current, 0, ev.text.length)
                  .polygons.filter((e) =>
                    e.some((e) => {
                      let { x: n, y: i } = t(e)
                      return n < 0 || n > ev.width || i < 0 || i > ev.height
                    }),
                  )
                  .map(tf)
                  .join(" ")
              e.setAttribute("d", n)
            }
          }),
          (ep[21] = eb),
          (ep[22] = ev),
          (ep[23] = ey),
          (ep[24] = x))
        : (x = ep[24])
      let e7 = (0, u.useEffectEvent)(x)
      ;(ep[25] !== eE || ep[26] !== m || ep[27] !== e7
        ? ((p = () => {
            if (eE) return void e7()
            ;((e5.current = []), eY.current?.removeAttribute("d"))
            let e = eK.current?.parentElement
            if (null == m || null == e || "u" < typeof IntersectionObserver) return
            let t = new IntersectionObserver((e) => {
              let [n] = e
              n?.isIntersecting && (e7(), t.disconnect())
            })
            return (t.observe(e), () => t.disconnect())
          }),
          (ep[25] = eE),
          (ep[26] = m),
          (ep[27] = e7),
          (ep[28] = p))
        : (p = ep[28]),
        ep[29] !== eE || ep[30] !== m || ep[31] !== eb || ep[32] !== h || ep[33] !== ey.assets || ep[34] !== ey.snapshot
          ? ((v = [eE, h, m, eb, ey.snapshot, ey.assets]),
            (ep[29] = eE),
            (ep[30] = m),
            (ep[31] = eb),
            (ep[32] = h),
            (ep[33] = ey.assets),
            (ep[34] = ey.snapshot),
            (ep[35] = v))
          : (v = ep[35]),
        (0, u.useLayoutEffect)(p, v),
        ep[36] !== eE || ep[37] !== eJ || ep[38] !== e1 || ep[39] !== ev
          ? ((y = () => {
              let e = eH.current,
                t = eO.current
              if (null == e || null == t || (e.replaceChildren(), !eE)) return
              let n = tp(ev)
              if (!eJ) return
              let i = ts(e5.current, t.selectionStart, t.selectionEnd, e1.caretLineIndex)
              for (let t of i.polygons) {
                let i = document.createElementNS("http://www.w3.org/2000/svg", "polygon")
                ;(i.setAttribute("class", "fill-current opacity-20"),
                  i.setAttribute(
                    "points",
                    t
                      .map((e) => {
                        let t = n(e)
                        return `${t.x},${t.y}`
                      })
                      .join(" "),
                  ),
                  e.append(i))
              }
              if (null == i.caret) return
              let r = n(i.caret.top),
                l = n(i.caret.bottom),
                a = e.ownerDocument,
                o = a.createElementNS("http://www.w3.org/2000/svg", "path")
              if (
                (o.setAttribute("d", `M ${r.x} ${r.y} L ${l.x} ${l.y}`),
                o.setAttribute("stroke", ev.color),
                o.setAttribute("stroke-width", "1.5"),
                o.setAttribute("vector-effect", "non-scaling-stroke"),
                e.append(o),
                "u" < typeof IntersectionObserver)
              )
                return
              let s = !1,
                d = () => {
                  o.classList.toggle("blink-Zouw9D", s && !a.hidden)
                },
                u = new IntersectionObserver((e) => {
                  let [t] = e
                  ;((s = t.isIntersecting), d())
                })
              return (
                u.observe(o),
                a.addEventListener("visibilitychange", d),
                () => {
                  ;(u.disconnect(), a.removeEventListener("visibilitychange", d))
                }
              )
            }),
            (b = [ev, e1, eE, eJ]),
            (ep[36] = eE),
            (ep[37] = eJ),
            (ep[38] = e1),
            (ep[39] = ev),
            (ep[40] = y),
            (ep[41] = b))
          : ((y = ep[40]), (b = ep[41])),
        (0, u.useLayoutEffect)(y, b),
        ep[42] === Symbol.for("react.memo_cache_sentinel")
          ? ((w = () => {
              let e = eO.current
              if (null != e) {
                let t = "backward" === e.selectionDirection ? e.selectionStart : e.selectionEnd
                eQ.current?.offset !== t && (eQ.current = null)
                let n = e.selectionStart,
                  i = e.selectionEnd,
                  r = eQ.current?.lineIndex
                e2((e) =>
                  e.start === n && e.end === i && e.caretLineIndex === r ? e : { start: n, end: i, caretLineIndex: r },
                )
              }
            }),
            (ep[42] = w))
          : (w = ep[42]))
      let e4 = w
      ep[43] !== ew.height || ep[44] !== ew.width
        ? ((j = (e, t, n) => ({ x: ((t - e.left) * ew.width) / e.width, y: ((n - e.top) * ew.height) / e.height })),
          (ep[43] = ew.height),
          (ep[44] = ew.width),
          (ep[45] = j))
        : (j = ep[45])
      let e9 = j
      ep[46] !== e9
        ? ((M = (e, t) => {
            let n = eO.current?.closest("[data-image-text-surface]")
            return null == n ? null : e9(n.getBoundingClientRect(), e, t)
          }),
          (ep[46] = e9),
          (ep[47] = M))
        : (M = ep[47])
      let te = M
      ep[48] !== te || ep[49] !== ev.text
        ? ((E = (e, t) => {
            let n = te(e, t)
            return null == n
              ? { offset: ev.text.length, lineIndex: 0 }
              : (function (e, t) {
                  let n = { offset: 0, lineIndex: 0 },
                    i = 1 / 0
                  for (let [r, l] of e.entries())
                    for (let e of l.stops) {
                      let l = td(t, e.top, e.bottom)
                      l < i && ((n = { offset: e.offset, lineIndex: r }), (i = l))
                    }
                  return n
                })(e5.current, n)
          }),
          (ep[48] = te),
          (ep[49] = ev.text),
          (ep[50] = E))
        : (E = ep[50])
      let tt = E
      ep[51] !== ej || ep[52] !== te || ep[53] !== ew.width
        ? ((T = (e, t) => {
            let n = te(e, t)
            return (
              null == n ||
              null !=
                (function (e, t, n = 0) {
                  for (let i of e)
                    for (let e = 0; e < i.stops.length - 1; e++) {
                      let r = i.stops[e],
                        l = i.stops[e + 1],
                        a = [r.top, l.top, l.bottom, r.bottom],
                        o = !1
                      for (let e = 0; e < a.length; e++) {
                        let i = a[e],
                          l = a[(e + 1) % a.length]
                        if (td(t, i, l) <= n ** 2) return r.offset
                        i.y > t.y != l.y > t.y && t.x < ((l.x - i.x) * (t.y - i.y)) / (l.y - i.y) + i.x && (o = !o)
                      }
                      if (o) return r.offset
                    }
                  return null
                })(e5.current, n, (2 * ew.width) / ej)
            )
          }),
          (ep[51] = ej),
          (ep[52] = te),
          (ep[53] = ew.width),
          (ep[54] = T))
        : (T = ep[54])
      let tn = T
      ep[55] === Symbol.for("react.memo_cache_sentinel")
        ? ((S = (e, t, n, i) => {
            ;((void 0 !== n && n) || (eQ.current = null == i ? null : { lineIndex: i, offset: t }),
              eO.current?.setSelectionRange(Math.min(e, t), Math.max(e, t), e > t ? "backward" : "forward"),
              e4())
          }),
          (ep[55] = S))
        : (S = ep[55])
      let tm = S
      ep[56] !== ev.rotation
        ? ((k = (e) => {
            let t = e.currentTarget,
              n = "backward" === t.selectionDirection,
              i = n ? t.selectionStart : t.selectionEnd,
              r = -1
            if (eQ.current?.offset === i) {
              let e = e5.current[eQ.current.lineIndex]
              null != e && e.start <= i && e.end >= i && (r = eQ.current.lineIndex)
            }
            if (-1 === r) for (let [e, t] of e5.current.entries()) t.start <= i && t.end >= i && (r = e)
            let l = e5.current[r]
            if (null == l) return
            let a = ((ev.rotation ?? 0) * Math.PI) / 180,
              o = (e) => e.top.x * Math.cos(a) + e.top.y * Math.sin(a),
              s = l.stops.findLast((e) => e.offset <= i)
            if (null == s) return
            let d = eQ.current?.x ?? o(s),
              u = "ArrowUp" === e.key ? -1 : 1,
              c = Math.max(0, Math.min(e5.current.length - 1, r + u)),
              g = e5.current[c],
              m = g.stops[0]
            if (c === r) m = u < 0 ? g.stops[0] : g.stops.at(-1)
            else {
              let e = 1 / 0
              for (let t of g.stops) {
                let n = Math.abs(o(t) - d)
                n < e && ((m = t), (e = n))
              }
            }
            if (null == m) return
            ;(e.preventDefault(), e.stopPropagation(), (eQ.current = { lineIndex: c, offset: m.offset, x: d }))
            let h = m.offset
            ;(e.shiftKey && (h = n ? t.selectionEnd : t.selectionStart), tm(h, m.offset, !0))
          }),
          (ep[56] = ev.rotation),
          (ep[57] = k))
        : (k = ep[57])
      let tx = k
      ep[58] !== tt || ep[59] !== ev.text
        ? ((_ = (e, t, n, i) => {
            let { offset: r, lineIndex: l } = tt(e, t),
              a = eO.current
            if (null == a) return r
            if ((a.focus({ preventScroll: !0 }), 2 === n)) return (tm(0, ev.text.length), 0)
            for (let e of eH.current?.getAnimations?.({ subtree: !0 }) ?? []) e.currentTime = 0
            let o = r
            return (
              void 0 !== i && i && (o = "backward" === a.selectionDirection ? a.selectionEnd : a.selectionStart),
              tm(o, r, !1, l),
              o
            )
          }),
          (ep[58] = tt),
          (ep[59] = ev.text),
          (ep[60] = _))
        : (_ = ep[60])
      let tb = _
      ep[61] !== ev
        ? ((C = (e, t, n, i) => {
            let r = (0, to.Y)(e, t, n, i)
            return tc.every((t) => r[t] === e[t])
              ? ev
              : {
                  ...ev,
                  x: r.left,
                  y: r.top,
                  width: r.width,
                  height: r.height,
                  ...("rewrap" === tv(n) ? { wrapText: !0 } : { fontSize: (ev.fontSize * r.width) / e.width }),
                }
          }),
          (ep[61] = ev),
          (ep[62] = C))
        : (C = ep[62])
      let tw = C
      ep[63] !== eE ||
      ep[64] !== eF ||
      ep[65] !== ez ||
      ep[66] !== eA ||
      ep[67] !== eI ||
      ep[68] !== eN ||
      ep[69] !== eP ||
      ep[70] !== ev ||
      ep[71] !== tw ||
      ep[72] !== ey
        ? ((I = (e, t) => {
            if (e.nativeEvent.isComposing || !eF) return
            if ("Escape" === e.key && null != eW.current) {
              ;(e.preventDefault(), e.stopPropagation(), eW.current.stop(!0))
              return
            }
            if (
              eE &&
              null == eW.current &&
              !(e.target instanceof HTMLTextAreaElement) &&
              ["Delete", "Backspace", "Escape"].includes(e.key)
            ) {
              ;(e.preventDefault(), e.stopPropagation(), "Escape" === e.key ? eI() : eA())
              return
            }
            if ("Enter" === e.key && !(0, tl.r)(e) && null == eW.current) {
              ;(e.preventDefault(), eO.current?.focus({ preventScroll: !0 }), tm(0, ev.text.length))
              return
            }
            if (null != eW.current || e.metaKey || e.ctrlKey || (e.altKey && null == t)) return
            let n = (0, e8.pv)(e.key, e.shiftKey)
            if (null == n) return
            let { dx: i, dy: r } = n
            ;(e.preventDefault(), e.stopPropagation())
            let l = ev
            if (null != t) {
              let n = (0, er.yw)(ey, ev.id)
              null != n && (l = tw({ left: n.x, top: n.y, ...n }, { x: i, y: r }, t, e.altKey))
            } else l = { ...ev, x: ev.x + i, y: ev.y + r }
            l !== ev && (eP?.(), ez(l, tv(t)), eN?.(!1))
          }),
          (ep[63] = eE),
          (ep[64] = eF),
          (ep[65] = ez),
          (ep[66] = eA),
          (ep[67] = eI),
          (ep[68] = eN),
          (ep[69] = eP),
          (ep[70] = ev),
          (ep[71] = tw),
          (ep[72] = ey),
          (ep[73] = I))
        : (I = ep[73])
      let tj = I
      ep[74] !== eF
        ? ((A = (e) => eF && 0 === e.button && !1 !== e.isPrimary), (ep[74] = eF), (ep[75] = A))
        : (A = ep[75])
      let tM = A
      ep[76] !== tM ||
      ep[77] !== ez ||
      ep[78] !== eN ||
      ep[79] !== eP ||
      ep[80] !== e_ ||
      ep[81] !== eR ||
      ep[82] !== ev ||
      ep[83] !== tw ||
      ep[84] !== ey ||
      ep[85] !== e9
        ? ((z = (e, t, n) => {
            if (!tM(e) || null != eW.current) return
            let i = e.currentTarget,
              r = i.closest("[data-image-text-surface]")
            if (null == r) return
            let l = (0, er.yw)(ey, ev.id)
            if (null == l) return
            let a = { left: l.x, top: l.y, ...l }
            ;(e.preventDefault(), e.stopPropagation(), e_())
            let o = e.pointerId,
              s = r.getBoundingClientRect()
            if (s.width <= 0 || s.height <= 0) return
            let d = e9(s, e.clientX, e.clientY),
              u = "rotate" === t ? void 0 : tv(t),
              c = { x: e.clientX, y: e.clientY },
              g = "rotate" === t ? (0, ti.QX)(a, d) : 0,
              m = null == t ? eR : void 0,
              h = !1,
              f = !1,
              x = ev,
              p = (e, t) => {
                eW.current?.stop !== p ||
                  ((eW.current = null),
                  eG(!1),
                  i.removeEventListener("pointermove", y),
                  i.removeEventListener("pointerup", b),
                  i.removeEventListener("pointercancel", w),
                  i.removeEventListener("lostpointercapture", w),
                  j(),
                  e || (eZ.current = null),
                  f && (null != t ? ez(t) : e && null == eN && null == m && ez(ev), eN?.(e)))
              },
              v = (e) => e instanceof PointerEvent && e.pointerId === o,
              y = (e) => {
                if (!v(e) || (!h && 2 >= Math.hypot(e.clientX - c.x, e.clientY - c.y))) return
                ;((h = !0), (eq.current = null))
                let n = ((e) => {
                  let n = e9(r.getBoundingClientRect(), e.clientX, e.clientY),
                    o = { x: n.x - d.x, y: n.y - d.y }
                  if ("rotate" === t) {
                    let t = (0, ti.QX)(a, { x: d.x + o.x, y: d.y + o.y }),
                      n = (0, ti.EZ)(ev.rotation + t - g),
                      r = { ...ev, rotation: e.shiftKey ? (0, ti.Yv)(n, 15) : n }
                    return ((i.style.cursor = (0, e6.SQ)((0, ti.Aj)(a, d), r.rotation)), r)
                  }
                  if (null != t) {
                    let n = tw(a, o, t, e.altKey)
                    return ((i.style.cursor = (0, e6.WB)(t, l.rotation) ?? ""), n)
                  }
                  return (
                    (i.style.cursor = "move"),
                    e.shiftKey && (o = (0, ti._7)(o)),
                    { ...ev, x: ev.x + o.x, y: ev.y + o.y }
                  )
                })(e)
                tg.every((e) => n[e] === x[e]) ||
                  (f || ((f = !0), eG("scale" === u), null != m ? eP?.(ev) : eP?.()),
                  (x = n),
                  null != m ? m(n) : ez(n, u))
              },
              b = (e) => {
                !v(e) || (y(e), p(!1, null != m && (x.x !== ev.x || x.y !== ev.y) ? x : void 0), h || n?.(e))
              },
              w = () => p(!0)
            ;((eW.current = { stop: p, translationItems: null == m ? void 0 : ey.items }),
              i.addEventListener("pointermove", y),
              i.addEventListener("pointerup", b),
              i.addEventListener("pointercancel", w),
              i.addEventListener("lostpointercapture", w))
            let j = (0, tu.O)(i, e.nativeEvent, w)
            null != n || "rotate" === t ? eK.current?.focus({ preventScroll: !0 }) : i.focus({ preventScroll: !0 })
          }),
          (ep[76] = tM),
          (ep[77] = ez),
          (ep[78] = eN),
          (ep[79] = eP),
          (ep[80] = e_),
          (ep[81] = eR),
          (ep[82] = ev),
          (ep[83] = tw),
          (ep[84] = ey),
          (ep[85] = e9),
          (ep[86] = z))
        : (z = ep[86])
      let tE = z
      ep[87] !== tM ||
      ep[88] !== eE ||
      ep[89] !== eJ ||
      ep[90] !== tn ||
      ep[91] !== tE ||
      ep[92] !== ev.id ||
      ep[93] !== tb
        ? ((R = (e) => {
            if (!tM(e)) return
            let t = eO.current
            if ("touch" === e.pointerType && t?.matches(":focus") === !0) {
              let { selectionStart: e, selectionEnd: n, selectionDirection: i } = t,
                r = eQ.current
              eZ.current = () => {
                ;(t.focus({ preventScroll: !0 }), t.setSelectionRange(e, n, i), (eQ.current = r), e4())
              }
            }
            let n = e.shiftKey ? null : (0, tr.cX)(eq.current, e, ev.id)
            eq.current = n
            let i = n?.count ?? 1
            if (!eE || !eJ || (1 === i && !tn(e.clientX, e.clientY)))
              return void tE(e, void 0, (e) => {
                2 === i && tb(e.clientX, e.clientY, i)
              })
            ;(e.preventDefault(), e.stopPropagation())
            let r = tb(e.clientX, e.clientY, i, e.shiftKey)
            ;(2 !== i && (eV.current = { pointerId: e.pointerId, anchor: r }),
              eO.current?.setPointerCapture(e.pointerId))
          }),
          (ep[87] = tM),
          (ep[88] = eE),
          (ep[89] = eJ),
          (ep[90] = tn),
          (ep[91] = tE),
          (ep[92] = ev.id),
          (ep[93] = tb),
          (ep[94] = R))
        : (R = ep[94])
      let tT = R,
        tS = Math.max(ej / ew.width, 1e-4)
      ep[95] !== ev.height || ep[96] !== ev.width || ep[97] !== ev.wrapText
        ? ((P = ev.wrapText ? (0, er.Yo)(ev.width, ev.height) : null),
          (ep[95] = ev.height),
          (ep[96] = ev.width),
          (ep[97] = ev.wrapText),
          (ep[98] = P))
        : (P = ep[98])
      let tk = P
      ep[99] !== eJ ||
      ep[100] !== eB ||
      ep[101] !== ez ||
      ep[102] !== tj ||
      ep[103] !== tE ||
      ep[104] !== eN ||
      ep[105] !== eP ||
      ep[106] !== ev ||
      ep[107] !== eU ||
      ep[108] !== tS
        ? ((N = eU
            ? (0, i.jsx)(ta.G, {
                frame: ev,
                zoom: tS,
                editingText: eJ,
                resizeLabel: (e) => eB.formatMessage(ty[e]),
                onRotate: (e) => {
                  null == eW.current && (eP?.(), ez({ ...ev, rotation: e }), eN?.(!1))
                },
                onPointerDown: tE,
                onKeyDown: tj,
              })
            : null),
          (ep[99] = eJ),
          (ep[100] = eB),
          (ep[101] = ez),
          (ep[102] = tj),
          (ep[103] = tE),
          (ep[104] = eN),
          (ep[105] = eP),
          (ep[106] = ev),
          (ep[107] = eU),
          (ep[108] = tS),
          (ep[109] = N))
        : (N = ep[109])
      let t_ = N
      ;(ep[110] !== eE ||
      ep[111] !== e3 ||
      ep[112] !== ew.height ||
      ep[113] !== ew.width ||
      ep[114] !== ev.height ||
      ep[115] !== ev.rotation ||
      ep[116] !== ev.width ||
      ep[117] !== ev.x ||
      ep[118] !== ev.y
        ? ((D =
            !eE &&
            "" !== e3 &&
            (0, i.jsx)("path", {
              "aria-hidden": !0,
              visibility: "hidden",
              pointerEvents: "none",
              d: e3,
              transform: `rotate(${ev.rotation} ${ev.x + ev.width / 2} ${ev.y + ev.height / 2}) scale(${ew.width} ${ew.height})`,
            })),
          (ep[110] = eE),
          (ep[111] = e3),
          (ep[112] = ew.height),
          (ep[113] = ew.width),
          (ep[114] = ev.height),
          (ep[115] = ev.rotation),
          (ep[116] = ev.width),
          (ep[117] = ev.x),
          (ep[118] = ev.y),
          (ep[119] = D))
        : (D = ep[119]),
        ep[120] !== eE || ep[121] !== m || ep[122] !== eF || ep[123] !== tT || ep[124] !== eM
          ? ((L =
              null != m &&
              (0, i.jsx)("path", {
                ref: eY,
                "aria-hidden": !0,
                className: (0, o.A)("touch-none", { "cursor-move": eE, "cursor-interaction": !eE && eM }),
                fill: "transparent",
                pointerEvents: eF ? "fill" : "none",
                onPointerDown: tT,
              })),
            (ep[120] = eE),
            (ep[121] = m),
            (ep[122] = eF),
            (ep[123] = tT),
            (ep[124] = eM),
            (ep[125] = L))
          : (L = ep[125]))
      let tC = eS && "pointer-events-auto"
      ep[126] !== tC
        ? (($ = (0, o.A)("overflow-visible outline-none", tC)), (ep[126] = tC), (ep[127] = $))
        : ($ = ep[127])
      let tI = ev.x,
        tA = ev.y,
        tz = ev.width,
        tR = ev.height,
        tP = `rotate(${ev.rotation} ${ev.x + ev.width / 2} ${ev.y + ev.height / 2})`,
        tN = ev.id,
        tD = eE ? "" : void 0,
        tL = eF ? 0 : -1
      ;(ep[128] !== eB || ep[129] !== ev.text
        ? ((B = ev.text || eB.formatMessage(ty.emptyText)), (ep[128] = eB), (ep[129] = ev.text), (ep[130] = B))
        : (B = ep[130]),
        ep[131] !== eE || ep[132] !== eC || ep[133] !== e_
          ? ((F = (e) => {
              e.target === e.currentTarget &&
                (eE || e_(), null == eW.current && e.currentTarget.matches(":focus-visible") && eC())
            }),
            (ep[131] = eE),
            (ep[132] = eC),
            (ep[133] = e_),
            (ep[134] = F))
          : (F = ep[134]),
        ep[135] !== tj
          ? ((U = (e) => {
              e.target === e.currentTarget && tj(e)
            }),
            (ep[135] = tj),
            (ep[136] = U))
          : (U = ep[136]))
      let t$ = !eE && eM
      ;(ep[137] !== eE || ep[138] !== t$
        ? ((Y = (0, o.A)("relative h-full w-full touch-none", { "cursor-move": eE, "cursor-interaction": t$ })),
          (ep[137] = eE),
          (ep[138] = t$),
          (ep[139] = Y))
        : (Y = ep[139]),
        ep[140] !== tT
          ? ((W = (e) => {
              e.target === e.currentTarget && tT(e)
            }),
            (ep[140] = tT),
            (ep[141] = W))
          : (W = ep[141]),
        ep[142] !== eJ || ep[143] !== tn
          ? ((H = (e) => {
              e.target === e.currentTarget &&
                null == eW.current &&
                (e.currentTarget.style.cursor = eJ && tn(e.clientX, e.clientY) ? "text" : "")
            }),
            (ep[142] = eJ),
            (ep[143] = tn),
            (ep[144] = H))
          : (H = ep[144]))
      let tB = ev.id,
        tF = !eJ && "pointer-events-none"
      ep[145] !== tF
        ? ((q = (0, o.A)(
            "absolute inset-0 block h-full w-full resize-none overflow-hidden border-0 bg-transparent p-0 opacity-0 outline-none select-text",
            tF,
          )),
          (ep[145] = tF),
          (ep[146] = q))
        : (q = ep[146])
      let tU = `${ev.lineHeight}px`
      ;(ep[147] !== ev.fontFamily ||
      ep[148] !== ev.fontSize ||
      ep[149] !== ev.letterSpacing ||
      ep[150] !== ev.wordSpacing ||
      ep[151] !== tU
        ? ((X = {
            fontFamily: ev.fontFamily,
            fontSize: ev.fontSize,
            lineHeight: tU,
            letterSpacing: ev.letterSpacing,
            wordSpacing: ev.wordSpacing,
          }),
          (ep[147] = ev.fontFamily),
          (ep[148] = ev.fontSize),
          (ep[149] = ev.letterSpacing),
          (ep[150] = ev.wordSpacing),
          (ep[151] = tU),
          (ep[152] = X))
        : (X = ep[152]),
        ep[153] !== eB
          ? ((G = eB.formatMessage({ id: "imageTextEditing.textContent", defaultMessage: "Text content" })),
            (ep[153] = eB),
            (ep[154] = G))
          : (G = ep[154]))
      let tO = ev.wrapText ? "soft" : "off"
      ;(ep[155] !== e_
        ? ((Z = () => {
            ;(e0(!0), e_(), e4())
          }),
          (ep[155] = e_),
          (ep[156] = Z))
        : (Z = ep[156]),
        ep[157] !== e$
          ? ((V = () => {
              ;(e0(!1), e$())
            }),
            (ep[157] = e$),
            (ep[158] = V))
          : (V = ep[158]),
        ep[159] !== ez || ep[160] !== ev
          ? ((Q = (e) => {
              ;(eW.current?.stop(!1), (eQ.current = null), ez({ ...ev, text: e.currentTarget.value }), e4())
            }),
            (ep[159] = ez),
            (ep[160] = ev),
            (ep[161] = Q))
          : (Q = ep[161]),
        ep[162] !== tx || ep[163] !== tj || ep[164] !== ev.wrapText
          ? ((J = (e) => {
              if (!e.nativeEvent.isComposing) {
                if (null != eW.current) return void tj(e)
                if (ev.wrapText && ["ArrowUp", "ArrowDown"].includes(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey)
                  return void tx(e)
                ;(["Shift", "Control", "Alt", "Meta"].includes(e.key) || (eQ.current = null),
                  "Escape" === e.key &&
                    (e.preventDefault(),
                    e.stopPropagation(),
                    (eq.current = null),
                    eK.current?.focus({ preventScroll: !0 })))
              }
            }),
            (ep[162] = tx),
            (ep[163] = tj),
            (ep[164] = ev.wrapText),
            (ep[165] = J))
          : (J = ep[165]),
        ep[166] !== eL || ep[167] !== eD
          ? ((ee = (e) => {
              e.nativeEvent instanceof InputEvent &&
                ["historyUndo", "historyRedo"].includes(e.nativeEvent.inputType) &&
                (e.preventDefault(),
                null != eW.current ? eW.current.stop(!0) : "historyUndo" === e.nativeEvent.inputType ? eD() : eL())
            }),
            (ep[166] = eL),
            (ep[167] = eD),
            (ep[168] = ee))
          : (ee = ep[168]),
        ep[169] !== eE || ep[170] !== tt || ep[171] !== tn
          ? ((et = (e) => {
              if (eV.current?.pointerId === e.pointerId) {
                let { offset: t, lineIndex: n } = tt(e.clientX, e.clientY)
                tm(eV.current.anchor, t, !1, n)
              } else
                null == eW.current && (e.currentTarget.style.cursor = !eE || tn(e.clientX, e.clientY) ? "text" : "move")
            }),
            (ep[169] = eE),
            (ep[170] = tt),
            (ep[171] = tn),
            (ep[172] = et))
          : (et = ep[172]),
        ep[173] === Symbol.for("react.memo_cache_sentinel")
          ? ((en = (e) => {
              !1 !== e.isPrimary && ((eV.current = null), (eZ.current = null))
            }),
            (ei = (e) => {
              !1 !== e.isPrimary && ((eV.current = null), eZ.current?.(), (eZ.current = null))
            }),
            (ea = () => {
              eV.current = null
            }),
            (ep[173] = en),
            (ep[174] = ei),
            (ep[175] = ea))
          : ((en = ep[173]), (ei = ep[174]), (ea = ep[175])),
        ep[176] !== ek ||
        ep[177] !== tT ||
        ep[178] !== ev.id ||
        ep[179] !== ev.text ||
        ep[180] !== q ||
        ep[181] !== X ||
        ep[182] !== G ||
        ep[183] !== tO ||
        ep[184] !== Z ||
        ep[185] !== V ||
        ep[186] !== Q ||
        ep[187] !== J ||
        ep[188] !== ee ||
        ep[189] !== et
          ? ((eo = (0, i.jsx)("textarea", {
              ref: eO,
              "data-image-text-input-for": tB,
              className: q,
              style: X,
              "aria-label": G,
              disabled: ek,
              maxLength: 4e3,
              tabIndex: -1,
              spellCheck: !1,
              wrap: tO,
              value: ev.text,
              onFocus: Z,
              onBlur: V,
              onSelect: e4,
              onChange: Q,
              onKeyDown: J,
              onBeforeInput: ee,
              onPointerDown: tT,
              onPointerMove: et,
              onPointerUp: en,
              onPointerCancel: ei,
              onLostPointerCapture: ea,
            })),
            (ep[176] = ek),
            (ep[177] = tT),
            (ep[178] = ev.id),
            (ep[179] = ev.text),
            (ep[180] = q),
            (ep[181] = X),
            (ep[182] = G),
            (ep[183] = tO),
            (ep[184] = Z),
            (ep[185] = V),
            (ep[186] = Q),
            (ep[187] = J),
            (ep[188] = ee),
            (ep[189] = et),
            (ep[190] = eo))
          : (eo = ep[190]))
      let tK = ev.wrapText ? "overflow-hidden" : "overflow-visible"
      ep[191] !== tK
        ? ((es = (0, o.A)("pointer-events-none absolute inset-0 h-full w-full text-info", tK)),
          (ep[191] = tK),
          (ep[192] = es))
        : (es = ep[192])
      let tY = `0 0 ${ev.width} ${ev.height}`
      return (
        ep[193] !== tk
          ? ((ed = null == tk ? void 0 : { clipPath: `inset(${tk.top}px ${tk.right}px ${tk.bottom}px ${tk.left}px)` }),
            (ep[193] = tk),
            (ep[194] = ed))
          : (ed = ep[194]),
        ep[195] !== es || ep[196] !== tY || ep[197] !== ed
          ? ((eu = (0, i.jsx)("svg", { ref: eH, className: es, viewBox: tY, style: ed, "aria-hidden": !0 })),
            (ep[195] = es),
            (ep[196] = tY),
            (ep[197] = ed),
            (ep[198] = eu))
          : (eu = ep[198]),
        ep[199] !== eB || ep[200] !== ev.fontSize || ep[201] !== eX || ep[202] !== tS
          ? ((ec =
              eX &&
              (0, i.jsx)("span", {
                "aria-hidden": !0,
                className:
                  "pointer-events-none absolute bottom-full left-0 z-10 origin-bottom-left rounded-full bg-surface-elevated-secondary px-2 py-0.5 text-xs whitespace-nowrap text-default shadow",
                style: { transform: `scale(${1 / tS})` },
                children: eB.formatMessage(ty.sizeDuringDrag, {
                  size: eB.formatNumber(ev.fontSize, { maximumFractionDigits: 1 }),
                }),
              })),
            (ep[199] = eB),
            (ep[200] = ev.fontSize),
            (ep[201] = eX),
            (ep[202] = tS),
            (ep[203] = ec))
          : (ec = ep[203]),
        ep[204] !== eJ ||
        ep[205] !== eB ||
        ep[206] !== tj ||
        ep[207] !== tT ||
        ep[208] !== ev.height ||
        ep[209] !== ev.width ||
        ep[210] !== eU
          ? ((eg =
              eU &&
              (0, i.jsx)("svg", {
                className: "pointer-events-none absolute inset-0 h-full w-full overflow-visible",
                viewBox: `0 0 ${ev.width} ${ev.height}`,
                children: (0, i.jsx)("rect", {
                  width: ev.width,
                  height: ev.height,
                  className: "cursor-move touch-none outline-none",
                  fill: "transparent",
                  pointerEvents: eJ ? "none" : "fill",
                  role: "button",
                  tabIndex: 0,
                  "aria-label": eB.formatMessage({ id: "imageTextEditing.moveText", defaultMessage: "Move text" }),
                  onKeyDown: (e) => tj(e),
                  onPointerDown: tT,
                }),
              })),
            (ep[204] = eJ),
            (ep[205] = eB),
            (ep[206] = tj),
            (ep[207] = tT),
            (ep[208] = ev.height),
            (ep[209] = ev.width),
            (ep[210] = eU),
            (ep[211] = eg))
          : (eg = ep[211]),
        ep[212] !== Y ||
        ep[213] !== W ||
        ep[214] !== H ||
        ep[215] !== eo ||
        ep[216] !== eu ||
        ep[217] !== ec ||
        ep[218] !== eg
          ? ((em = (0, i.jsxs)("div", {
              className: Y,
              onPointerDown: W,
              onPointerMove: H,
              children: [eo, eu, ec, eg],
            })),
            (ep[212] = Y),
            (ep[213] = W),
            (ep[214] = H),
            (ep[215] = eo),
            (ep[216] = eu),
            (ep[217] = ec),
            (ep[218] = eg),
            (ep[219] = em))
          : (em = ep[219]),
        ep[220] !== ev.height ||
        ep[221] !== ev.id ||
        ep[222] !== ev.width ||
        ep[223] !== ev.x ||
        ep[224] !== ev.y ||
        ep[225] !== $ ||
        ep[226] !== tP ||
        ep[227] !== tD ||
        ep[228] !== tL ||
        ep[229] !== B ||
        ep[230] !== F ||
        ep[231] !== U ||
        ep[232] !== em
          ? ((eh = (0, i.jsx)("foreignObject", {
              ref: eK,
              className: $,
              x: tI,
              y: tA,
              width: tz,
              height: tR,
              transform: tP,
              "data-image-text-region": tN,
              "data-image-text-selected": tD,
              tabIndex: tL,
              role: "group",
              "aria-label": B,
              onFocus: F,
              onKeyDown: U,
              onPointerDown: th,
              children: em,
            })),
            (ep[220] = ev.height),
            (ep[221] = ev.id),
            (ep[222] = ev.width),
            (ep[223] = ev.x),
            (ep[224] = ev.y),
            (ep[225] = $),
            (ep[226] = tP),
            (ep[227] = tD),
            (ep[228] = tL),
            (ep[229] = B),
            (ep[230] = F),
            (ep[231] = U),
            (ep[232] = em),
            (ep[233] = eh))
          : (eh = ep[233]),
        ep[234] !== eT || ep[235] !== t_
          ? ((ef = null != t_ && null != eT ? (0, O.createPortal)(t_, eT) : t_),
            (ep[234] = eT),
            (ep[235] = t_),
            (ep[236] = ef))
          : (ef = ep[236]),
        ep[237] !== D || ep[238] !== L || ep[239] !== eh || ep[240] !== ef
          ? ((ex = (0, i.jsxs)(i.Fragment, { children: [D, L, eh, ef] })),
            (ep[237] = D),
            (ep[238] = L),
            (ep[239] = eh),
            (ep[240] = ef),
            (ep[241] = ex))
          : (ex = ep[241]),
        ex
      )
    }
    function th(e) {
      return e.stopPropagation()
    }
    function tf(e) {
      return `M ${e.map(tx).join(" L ")} Z`
    }
    function tx(e) {
      let { x: t, y: n } = e
      return `${t},${n}`
    }
    function tp(e) {
      let t = -(e.rotation * Math.PI) / 180,
        n = Math.cos(t),
        i = Math.sin(t)
      return (t) => {
        let r = t.x - e.x - e.width / 2,
          l = t.y - e.y - e.height / 2
        return { x: r * n - l * i + e.width / 2, y: r * i + l * n + e.height / 2 }
      }
    }
    function tv(e) {
      if (null != e) return "e" === e || "w" === e ? "rewrap" : "scale"
    }
    let ty = (0, Y.YK)({
      emptyText: { id: "imageTextEditing.emptyBoxLabel", defaultMessage: "Text" },
      sizeDuringDrag: { id: "imageTextEditing.scaledFontSize", defaultMessage: "{size} px" },
      nw: { id: "imageTextEditing.scaleFromTopLeft", defaultMessage: "Scale text from top left" },
      ne: { id: "imageTextEditing.scaleFromTopRight", defaultMessage: "Scale text from top right" },
      sw: { id: "imageTextEditing.scaleFromBottomLeft", defaultMessage: "Scale text from bottom left" },
      se: { id: "imageTextEditing.scaleFromBottomRight", defaultMessage: "Scale text from bottom right" },
      n: { id: "imageTextEditing.scaleFromTop", defaultMessage: "Scale text from top" },
      s: { id: "imageTextEditing.scaleFromBottom", defaultMessage: "Scale text from bottom" },
      e: { id: "imageTextEditing.resizeRight", defaultMessage: "Resize text from right" },
      w: { id: "imageTextEditing.resizeLeft", defaultMessage: "Resize text from left" },
    })
    var tb = n("r72s"),
      tw = n("MZ1a"),
      tj = n("H0ju")
    let tM = (0, l.a)({
      name: "arrow-uturn-left-light-12",
      canvas: {
        width: 12,
        height: 12,
        viewBox: "0 0 12 12",
        frame: { x: 0, y: 0, width: 12, height: 12 },
        inkBounds: { x: 1.70752, y: 1.599609, width: 8.692383, height: 8.805664 },
        visualBounds: { x: 1.70752, y: 1.599609, width: 8.692383, height: 8.805664 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.70752, y: 1.599609, width: 8.692383, height: 8.805664 },
        center: { x: 6.053711, y: 6.002441 },
        insets: { top: 1.599609, right: 1.600097, bottom: 1.594727, left: 1.70752 },
        anchors: { frame: { x: 6, y: 6 }, ink: { x: 6.053711, y: 6.002441 }, foreground: { x: 6.053711, y: 6.002441 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M3.721875 1.715625c0.159375-0.159375 0.4125-0.159375 0.5625 0 0.159375 0.159375 0.159375 0.4125 0 0.571875l-1.35 1.35h4.06875c1.865625 0 3.39375 1.509375 3.39375 3.375 0 1.875-1.51875 3.39375-3.39375 3.39375h-2.025c-0.215625 0-0.403125-0.178125-0.403125-0.403125 0-0.215625 0.1875-0.39375 0.403125-0.39375h2.025c1.434375 0 2.596875-1.1625 2.596875-2.596875 0-1.425-1.171875-2.578125-2.596875-2.578125h-3.99375l1.275 1.284375c0.159375 0.15 0.159375 0.4125 0 0.5625-0.15 0.159375-0.403125 0.159375-0.5625 0l-1.828125-1.81875c-0.253125-0.253125-0.253125-0.665625 0-0.91875l1.828125-1.828125z" fill="currentColor"/>',
      ],
    })
    var tE = n("OZpX"),
      tT = n("zlCh")
    function tS(e, { region: t, change: n }) {
      if (n.remove)
        return [
          {
            field: "remove",
            text:
              "preserved" === t.kind
                ? e.formatMessage(t_.erase)
                : e.formatMessage({
                    id: "imageTextEditing.removeImageObject",
                    defaultMessage: "Remove the object and restore the background.",
                  }),
          },
        ]
      let i = []
      null != n.replacementText &&
        i.push({
          field: "wording",
          text: n.replacementText.trim().length
            ? e.formatMessage(t_.replace, { words: n.replacementText })
            : e.formatMessage(t_.erase),
        })
      let r = n.destination
      if (
        (null != r &&
          (t.x !== r.x || t.y !== r.y) &&
          i.push({
            field: "position",
            text: e.formatMessage(
              {
                id: "imageTextEditing.requestLayerPosition",
                defaultMessage: "Move it to ({x}, {y}) pixels and restore the exposed background.",
              },
              tk(r),
            ),
          }),
        null != r &&
          (t.width !== r.width || t.height !== r.height) &&
          i.push({
            field: "size",
            text: e.formatMessage(
              {
                id: "imageTextEditing.requestLayerSize",
                defaultMessage: "Resize it to {width} \xd7 {height} pixels and restore the exposed background.",
              },
              tk(r),
            ),
          }),
        null != r && (r.rotation ?? 0) !== t.rotation)
      ) {
        let t = r.rotation ?? 0
        i.push({
          field: "rotation",
          text: e.formatMessage(
            {
              id: "imageTextEditing.rotateImageRegion",
              defaultMessage:
                "Rotate it {angle, number}\xb0 {direction, select, clockwise {clockwise} other {counterclockwise}} around its center.",
            },
            { angle: Math.abs(t), direction: t > 0 ? "clockwise" : "counterclockwise" },
          ),
        })
      }
      return i
    }
    function tk(e) {
      return {
        x: Math.round(e.x),
        y: Math.round(e.y),
        width: Math.max(1, Math.round(e.width)),
        height: Math.max(1, Math.round(e.height)),
      }
    }
    let t_ = (0, Y.YK)({
      source: {
        id: "imageTextEditing.layerEditSource",
        defaultMessage:
          "{kind, select, object {Object} other {Text}} \u201C{name}\u201D at ({x}, {y}), {width} \xd7 {height} pixels.",
      },
      replace: {
        id: "imageTextEditing.replaceImageWording",
        defaultMessage: "Change the lettering to \u201C{words}\u201D, matching its existing style.",
      },
      erase: {
        id: "imageTextEditing.eraseImageWording",
        defaultMessage: "Remove the lettering and restore the background.",
      },
    })
    function tC(e, t) {
      return null == t
        ? e.formatMessage({ id: "imageTextEditing.revertLayerOrder", defaultMessage: "Revert layer order" })
        : t
          ? e.formatMessage(
              { id: "imageTextEditing.revertLayerEditGroup", defaultMessage: "Revert all changes to {name}" },
              { name: t },
            )
          : e.formatMessage({ id: "imageTextEditing.revertUnnamedLayerEdit", defaultMessage: "Revert text edit" })
    }
    function tI(e) {
      let t,
        n,
        l,
        a,
        s = (0, r.c)(18),
        { changes: d, disabled: c, layout: g } = e,
        m = void 0 === g ? "nested" : g,
        f = (0, K.A)(),
        v = (0, u.useId)()
      s[0] !== f
        ? ((t = f.formatMessage({
            id: "imageTextEditing.revertIndividualChange",
            defaultMessage: "Revert this change",
          })),
          (s[0] = f),
          (s[1] = t))
        : (t = s[1])
      let y = t,
        b = "nested" === m && "-me-2 mt-1.5 space-y-0.5 border-s border-subtle ps-2"
      if (
        (s[2] !== b ? ((n = (0, o.A)("text-xs text-secondary", b)), (s[2] = b), (s[3] = n)) : (n = s[3]),
        s[4] !== d || s[5] !== c || s[6] !== m || s[7] !== v || s[8] !== y)
      ) {
        let e
        ;(s[10] !== c || s[11] !== m || s[12] !== v || s[13] !== y
          ? ((e = (e) => {
              let t = `${v}-${encodeURIComponent(e.key)}`
              return (0, i.jsxs)(
                "li",
                {
                  className: (0, o.A)(
                    "group/line-item flex min-w-0 gap-2",
                    "nested" === m ? "items-start" : "items-center py-1",
                  ),
                  children: [
                    (0, i.jsx)("span", {
                      id: t,
                      dir: "auto",
                      className: "min-w-0 flex-1 py-1 break-words whitespace-pre-wrap",
                      children: e.text,
                    }),
                    null != e.onRevert &&
                      (0, i.jsx)(h.$, {
                        type: "button",
                        "data-image-text-list-action": !0,
                        color: "nested" === m ? "ghostSecondary" : "blockAction",
                        size: "compact",
                        uniform: !0,
                        className:
                          "nested" === m
                            ? "opacity-0 group-hover/line-item:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
                            : void 0,
                        disabled: c,
                        title: y,
                        "aria-label": y,
                        "aria-describedby": t,
                        onClick: (t) => {
                          ;(0 === t.detail &&
                            t.currentTarget
                              .closest("article,section")
                              ?.querySelector("button")
                              ?.focus({ preventScroll: !0 }),
                            e.onRevert?.())
                        },
                        children: "nested" === m ? (0, i.jsx)(x.I, { asset: tM }) : (0, i.jsx)(p.O8y, {}),
                      }),
                  ],
                },
                e.key,
              )
            }),
            (s[10] = c),
            (s[11] = m),
            (s[12] = v),
            (s[13] = y),
            (s[14] = e))
          : (e = s[14]),
          (l = d.map(e)),
          (s[4] = d),
          (s[5] = c),
          (s[6] = m),
          (s[7] = v),
          (s[8] = y),
          (s[9] = l))
      } else l = s[9]
      return (
        s[15] !== n || s[16] !== l
          ? ((a = (0, i.jsx)("ul", { className: n, children: l })), (s[15] = n), (s[16] = l), (s[17] = a))
          : (a = s[17]),
        a
      )
    }
    function tA(e) {
      let t,
        n,
        l = (0, r.c)(5),
        { label: a, disabled: o, onRevert: s } = e
      return (
        l[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, i.jsx)(p.O8y, {})), (l[0] = t)) : (t = l[0]),
        l[1] !== o || l[2] !== a || l[3] !== s
          ? ((n = (0, i.jsx)(h.$, {
              type: "button",
              color: "ghostSecondary",
              size: "compact",
              uniform: !0,
              disabled: o,
              "aria-label": a,
              title: a,
              onClick: s,
              children: t,
            })),
            (l[1] = o),
            (l[2] = a),
            (l[3] = s),
            (l[4] = n))
          : (n = l[4]),
        n
      )
    }
    function tz(e) {
      let t,
        n,
        l,
        a,
        o,
        s,
        d,
        u,
        g = (0, r.c)(21),
        { groups: m, name: h, disabled: f, invalidDraft: x, onRevert: p } = e,
        v = (0, K.A)()
      g[0] !== m ? ((t = m.flatMap(tP)), (g[0] = m), (g[1] = t)) : (t = g[1])
      let y = t
      if (0 === y.length) return null
      ;(g[2] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = (0, i.jsx)(c.A, { id: "imageTextEditing.layerChanges", defaultMessage: "Changes" })), (g[2] = n))
        : (n = g[2]),
        g[3] !== v || g[4] !== h ? ((l = tC(v, h)), (g[3] = v), (g[4] = h), (g[5] = l)) : (l = g[5]),
        g[6] !== f || g[7] !== p || g[8] !== l
          ? ((a = (0, i.jsx)(tA, { label: l, disabled: f, onRevert: p })),
            (g[6] = f),
            (g[7] = p),
            (g[8] = l),
            (g[9] = a))
          : (a = g[9]),
        g[10] !== m ? ((o = m.map(tR)), (g[10] = m), (g[11] = o)) : (o = g[11]))
      let b = f || x
      return (
        g[12] !== y || g[13] !== b
          ? ((s = (0, i.jsx)(tI, { changes: y, disabled: b, layout: "properties" })),
            (g[12] = y),
            (g[13] = b),
            (g[14] = s))
          : (s = g[14]),
        g[15] !== o || g[16] !== s
          ? ((d = (0, i.jsxs)("div", { className: "-mt-1.5 border-s border-subtle ps-2", children: [o, s] })),
            (g[15] = o),
            (g[16] = s),
            (g[17] = d))
          : (d = g[17]),
        g[18] !== a || g[19] !== d
          ? ((u = (0, i.jsx)(tE.l, { title: n, action: a, children: d })), (g[18] = a), (g[19] = d), (g[20] = u))
          : (u = g[20]),
        u
      )
    }
    function tR(e) {
      return null == e.summary
        ? null
        : (0, i.jsx)("p", { className: "text-xs text-secondary", children: e.summary }, e.key)
    }
    function tP(e) {
      return e.changes
    }
    function tN(e) {
      let t,
        n,
        l,
        a,
        o,
        s,
        d,
        g,
        m,
        h,
        f = (0, r.c)(35),
        { edits: x, disabled: v, invalidDraft: y, selectedLayerId: b, onOpen: w, onClose: j } = e,
        M = (0, K.A)(),
        [E, T] = (0, u.useState)(null)
      f[0] !== M
        ? ((t = M.formatMessage({ id: "imageTextEditing.editsSidebarTitle", defaultMessage: "Image edits" })),
          (f[0] = M),
          (f[1] = t))
        : (t = f[1])
      let S = t
      f[2] !== x || f[3] !== E || f[4] !== b
        ? ((n = x.find((e) => e.layerId === b && e.key === E) ?? x.find((e) => e.layerId === b)),
          (f[2] = x),
          (f[3] = E),
          (f[4] = b),
          (f[5] = n))
        : (n = f[5])
      let k = n
      if (
        (f[6] !== M
          ? ((l = M.formatMessage({ id: "imageTextEditing.closeEditsSidebar", defaultMessage: "Close image edits" })),
            (f[6] = M),
            (f[7] = l))
          : (l = f[7]),
        f[8] !== j || f[9] !== l || f[10] !== S
          ? ((a = (0, i.jsx)(tw.xx, { title: S, closeLabel: l, onClose: j })),
            (f[8] = j),
            (f[9] = l),
            (f[10] = S),
            (f[11] = a))
          : (a = f[11]),
        f[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, i.jsx)(p.aRI, {})),
            (s = (0, i.jsx)(c.A, { id: "imageTextEditing.emptyEditsSidebar", defaultMessage: "No image edits" })),
            (f[12] = o),
            (f[13] = s))
          : ((o = f[12]), (s = f[13])),
        f[14] !== v || f[15] !== x || f[16] !== y || f[17] !== w || f[18] !== k)
      ) {
        let e
        ;(f[20] !== v || f[21] !== y || f[22] !== w || f[23] !== k
          ? ((e = (e) => {
              let t = e.changes.length > 1 || null != e.summary
              return {
                key: e.key,
                selected: e === k,
                content: (0, i.jsxs)("div", {
                  className: t ? "px-4 pt-3" : "px-4 py-3",
                  children: [
                    (0, i.jsx)("div", {
                      dir: "auto",
                      className: "line-clamp-2 pe-7 text-base leading-5 break-words",
                      children:
                        e.target ||
                        (0, i.jsx)(c.A, { id: "imageTextEditing.unreadableRequestText", defaultMessage: "Text" }),
                    }),
                    !t &&
                      1 === e.changes.length &&
                      (0, i.jsx)("div", {
                        dir: "auto",
                        className: "mt-0.5 text-xs break-words whitespace-pre-wrap text-secondary",
                        children: e.changes[0].text,
                      }),
                  ],
                }),
                details:
                  t &&
                  (0, i.jsxs)("details", {
                    className: "group/section px-4 pt-0.5 pb-3",
                    children: [
                      (0, i.jsxs)("summary", {
                        className:
                          "flex w-fit cursor-interaction list-none items-center gap-0.5 rounded-sm text-xs text-secondary hover:text-primary focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden",
                        children: [
                          e.summary ??
                            (0, i.jsx)(c.A, {
                              id: "imageTextEditing.expandLayerChanges",
                              defaultMessage: "{count, plural, one {# change} other {# changes}}",
                              values: { count: e.changes.length },
                            }),
                          (0, i.jsx)(p.HIf, {
                            className:
                              "-rotate-90 group-open/section:rotate-0 rtl:rotate-90 rtl:group-open/section:rotate-0",
                          }),
                        ],
                      }),
                      (0, i.jsx)(tI, { changes: e.changes, disabled: v || y }),
                    ],
                  }),
                onOpen: () => {
                  ;(T(e.key), w(e.layerId))
                },
                actions: (0, i.jsx)(tA, { label: e.revertLabel, disabled: v, onRevert: e.onRevert }),
              }
            }),
            (f[20] = v),
            (f[21] = y),
            (f[22] = w),
            (f[23] = k),
            (f[24] = e))
          : (e = f[24]),
          (d = x.map(e)),
          (f[14] = v),
          (f[15] = x),
          (f[16] = y),
          (f[17] = w),
          (f[18] = k),
          (f[19] = d))
      } else d = f[19]
      return (
        f[25] !== d
          ? ((g = (0, i.jsx)(e0, { emptyIcon: o, emptyLabel: s, rows: d })), (f[25] = d), (f[26] = g))
          : (g = f[26]),
        f[27] !== j || f[28] !== a || f[29] !== g || f[30] !== S
          ? ((m = (0, i.jsxs)(tj.D, { list: "edits", label: S, onClose: j, children: [a, g] })),
            (f[27] = j),
            (f[28] = a),
            (f[29] = g),
            (f[30] = S),
            (f[31] = m))
          : (m = f[31]),
        f[32] !== m || f[33] !== S
          ? ((h = (0, i.jsx)(tw.Io, {
              open: !0,
              size: "compact",
              className: "pointer-events-auto",
              label: S,
              children: m,
            })),
            (f[32] = m),
            (f[33] = S),
            (f[34] = h))
          : (h = f[34]),
        h
      )
    }
    var tD = n("oLM1"),
      tL = n("XChj"),
      t$ = n("xXPA"),
      tB = n("psL3")
    function tF(e) {
      let t,
        n,
        l,
        a,
        o,
        s,
        d,
        u,
        g,
        m,
        h,
        f,
        p,
        v,
        y,
        b,
        w,
        j,
        M,
        E,
        T,
        S,
        k,
        _,
        C,
        A = (0, r.c)(67),
        { items: z, id: R, neighbors: P, onChange: N } = e,
        D = (0, K.A)()
      if (A[0] !== R || A[1] !== z || A[2] !== P) {
        let e, i, r
        ;((l = z.filter(I.gW)),
          A[7] !== R ? ((e = (e) => e.id === R), (A[7] = R), (A[8] = e)) : (e = A[8]),
          (n = l.findIndex(e)))
        let o = P?.id === R && P.items === z ? P : void 0
        ;(A[9] !== o?.backward ? ((i = (e) => e.id === o?.backward), (A[9] = o?.backward), (A[10] = i)) : (i = A[10]),
          (t = l.findIndex(i)),
          A[11] !== o?.forward ? ((r = (e) => e.id === o?.forward), (A[11] = o?.forward), (A[12] = r)) : (r = A[12]),
          (a = l.findIndex(r)),
          (A[0] = R),
          (A[1] = z),
          (A[2] = P),
          (A[3] = t),
          (A[4] = n),
          (A[5] = l),
          (A[6] = a))
      } else ((t = A[3]), (n = A[4]), (l = A[5]), (a = A[6]))
      let L = a
      A[13] !== n || A[14] !== z || A[15] !== N || A[16] !== l
        ? ((o = (e) => {
            let t = l.toSpliced(n, 1).toSpliced(e, 0, l[n])
            N((0, I.sh)(z, t))
          }),
          (A[13] = n),
          (A[14] = z),
          (A[15] = N),
          (A[16] = l),
          (A[17] = o))
        : (o = A[17])
      let $ = o
      ;(A[18] === Symbol.for("react.memo_cache_sentinel")
        ? ((s = (0, i.jsx)(c.A, { id: "imageTextEditing.stackingOrder", defaultMessage: "Text Stacking Order" })),
          (A[18] = s))
        : (s = A[18]),
        A[19] !== D
          ? ((d = D.formatMessage({ id: "imageTextEditing.sendToBack", defaultMessage: "Send to back" })),
            (A[19] = D),
            (A[20] = d))
          : (d = A[20]))
      let B = t < 0
      ;(A[21] !== $ ? ((u = () => $(0)), (A[21] = $), (A[22] = u)) : (u = A[22]),
        A[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, i.jsx)(x.I, { asset: tL.R })), (A[23] = g))
          : (g = A[23]),
        A[24] !== d || A[25] !== B || A[26] !== u
          ? ((m = (0, i.jsx)(H.P, {
              color: "outlineGhost",
              size: "menuRow",
              "aria-label": d,
              disabled: B,
              onClick: u,
              children: g,
            })),
            (A[24] = d),
            (A[25] = B),
            (A[26] = u),
            (A[27] = m))
          : (m = A[27]),
        A[28] !== D
          ? ((h = D.formatMessage({ id: "imageTextEditing.sendBackward", defaultMessage: "Send backward" })),
            (A[28] = D),
            (A[29] = h))
          : (h = A[29]))
      let F = t < 0
      ;(A[30] !== t || A[31] !== $ ? ((f = () => $(t)), (A[30] = t), (A[31] = $), (A[32] = f)) : (f = A[32]),
        A[33] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, i.jsx)("span", {
              className: "truncate",
              children: (0, i.jsx)(c.A, { id: "imageTextEditing.backwardLabel", defaultMessage: "Backward" }),
            })),
            (A[33] = p))
          : (p = A[33]),
        A[34] !== F || A[35] !== f || A[36] !== h
          ? ((v = (0, i.jsx)(H.P, {
              color: "outlineGhost",
              size: "menuRow",
              className: "min-w-0 flex-1 justify-center",
              "aria-label": h,
              disabled: F,
              onClick: f,
              children: p,
            })),
            (A[34] = F),
            (A[35] = f),
            (A[36] = h),
            (A[37] = v))
          : (v = A[37]),
        A[38] !== v || A[39] !== m
          ? ((y = (0, i.jsxs)(tB.e, { children: [m, v] })), (A[38] = v), (A[39] = m), (A[40] = y))
          : (y = A[40]),
        A[41] !== D
          ? ((b = D.formatMessage({ id: "imageTextEditing.bringForward", defaultMessage: "Bring forward" })),
            (A[41] = D),
            (A[42] = b))
          : (b = A[42]))
      let U = L < 0
      ;(A[43] !== L || A[44] !== $ ? ((w = () => $(L)), (A[43] = L), (A[44] = $), (A[45] = w)) : (w = A[45]),
        A[46] === Symbol.for("react.memo_cache_sentinel")
          ? ((j = (0, i.jsx)("span", {
              className: "truncate",
              children: (0, i.jsx)(c.A, { id: "imageTextEditing.forwardLabel", defaultMessage: "Forward" }),
            })),
            (A[46] = j))
          : (j = A[46]),
        A[47] !== b || A[48] !== U || A[49] !== w
          ? ((M = (0, i.jsx)(H.P, {
              color: "outlineGhost",
              size: "menuRow",
              className: "min-w-0 flex-1 justify-center",
              "aria-label": b,
              disabled: U,
              onClick: w,
              children: j,
            })),
            (A[47] = b),
            (A[48] = U),
            (A[49] = w),
            (A[50] = M))
          : (M = A[50]),
        A[51] !== D
          ? ((E = D.formatMessage({ id: "imageTextEditing.bringToFront", defaultMessage: "Bring to front" })),
            (A[51] = D),
            (A[52] = E))
          : (E = A[52]))
      let O = L < 0
      return (
        A[53] !== $ || A[54] !== l.length
          ? ((T = () => $(l.length - 1)), (A[53] = $), (A[54] = l.length), (A[55] = T))
          : (T = A[55]),
        A[56] === Symbol.for("react.memo_cache_sentinel")
          ? ((S = (0, i.jsx)(x.I, { asset: t$.U })), (A[56] = S))
          : (S = A[56]),
        A[57] !== E || A[58] !== O || A[59] !== T
          ? ((k = (0, i.jsx)(H.P, {
              color: "outlineGhost",
              size: "menuRow",
              "aria-label": E,
              disabled: O,
              onClick: T,
              children: S,
            })),
            (A[57] = E),
            (A[58] = O),
            (A[59] = T),
            (A[60] = k))
          : (k = A[60]),
        A[61] !== M || A[62] !== k
          ? ((_ = (0, i.jsxs)(tB.e, { children: [M, k] })), (A[61] = M), (A[62] = k), (A[63] = _))
          : (_ = A[63]),
        A[64] !== y || A[65] !== _
          ? ((C = (0, i.jsx)(tE.l, {
              title: s,
              children: (0, i.jsxs)("div", { className: "grid grid-cols-2 gap-2", children: [y, _] }),
            })),
            (A[64] = y),
            (A[65] = _),
            (A[66] = C))
          : (C = A[66]),
        C
      )
    }
    var tU = n("y8tV")
    function tO(e) {
      let t,
        n,
        l = (0, r.c)(6),
        { preparing: a, previewSrc: o } = e,
        s = (0, K.A)()
      return (
        l[0] !== s || l[1] !== a
          ? ((t = a
              ? s.formatMessage({
                  id: "imageTextEditing.preparingAccessible",
                  defaultMessage: "Preparing image layers",
                })
              : s.formatMessage({ id: "imageTextEditing.loadingAccessible", defaultMessage: "Loading image layers" })),
            (l[0] = s),
            (l[1] = a),
            (l[2] = t))
          : (t = l[2]),
        l[3] !== o || l[4] !== t
          ? ((n = (0, i.jsx)(k.o, { presentation: "image-preview", previewSrc: o, ariaLabel: t })),
            (l[3] = o),
            (l[4] = t),
            (l[5] = n))
          : (n = l[5]),
        n
      )
    }
    let tK = (0, l.a)({
      name: "paintbrush-light-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 3, y: 3.09668, width: 17.903687, height: 17.903564 },
        visualBounds: { x: 3, y: 3.09668, width: 17.903687, height: 17.903564 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 3, y: 3.09668, width: 17.903687, height: 17.903564 },
        center: { x: 11.951844, y: 12.048462 },
        insets: { top: 3.09668, right: 3.096313, bottom: 2.999756, left: 3 },
        anchors: {
          frame: { x: 12, y: 12 },
          ink: { x: 11.951844, y: 12.048462 },
          foreground: { x: 11.951844, y: 12.048462 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M16.35 3.6c1.1625-0.80625 2.71875-0.6 3.675 0.375 0.975 0.975 1.18125 2.5125 0.375 3.69375-2.4 3.46875-5.49375 6.525-8.90625 8.9625 0 0.05625 0 0.1125 0 0.15 0 1.9875-1.36875 3.80625-3.43125 4.0875-0.24375 0.0375-0.50625 0.05625-0.73125 0.075-0.7125 0.05625-1.6125 0.05625-2.325 0.05625-0.35625-0.01875-0.65625-0.01875-0.88125-0.0375-0.1125 0-0.20625 0-0.2625 0-0.0375-0.01875-0.05625-0.01875-0.075-0.01875 0 0-0.01875 0-0.01875 0 0 0 0 0 0 0h0c-0.39375-0.01875-0.69375-0.31875-0.7125-0.7125v0c0 0 0 0 0 0 0 0 0 0 0-0.01875 0-0.01875 0-0.0375-0.01875-0.075 0-0.05625 0-0.15 0-0.2625-0.01875-0.225-0.01875-0.525-0.0375-0.88125 0-0.7125 0-1.6125 0.05625-2.325 0.01875-0.225 0.0375-0.4875 0.075-0.73125 0.28125-2.04375 2.1-3.43125 4.0875-3.43125 0.0375 0 0.09375 0 0.15 0 2.4375-3.4125 5.49375-6.50625 8.98125-8.90625zM7.21875 14.00625c-1.33125 0-2.4375 0.9-2.60625 2.1375-0.01875 0.225-0.05625 0.45-0.05625 0.6375-0.05625 0.6375-0.05625 1.48125-0.05625 2.175 0.01875 0.1875 0.01875 0.35625 0.01875 0.525 0.16875 0 0.3375 0 0.525 0.01875 0.69375 0 1.5375 0 2.175-0.0375 0.1875-0.01875 0.4125-0.05625 0.6375-0.075 1.2375-0.16875 2.1375-1.275 2.1375-2.60625 0-1.5375-1.2375-2.775-2.775-2.775zM18.975 5.025c-0.50625-0.4875-1.25625-0.5625-1.78125-0.1875-3.15 2.15625-5.9625 4.95-8.25 8.025 0.975 0.43125 1.7625 1.21875 2.19375 2.19375 3.075-2.2875 5.86875-5.1 8.025-8.25 0.375-0.525 0.3-1.275-0.1875-1.78125z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var tY = n("YTSA")
    let tW = (0, n("ISAq").YT)(
        (0, l.c)(tK, {
          attributes: {
            color: "#202124",
            stroke: "white",
            "stroke-width": 1.5,
            "stroke-linejoin": "round",
            "paint-order": "stroke fill",
          },
        }),
      ),
      tH = `url("${tW}") 3 21, crosshair`
    function tq(e) {
      let t,
        n,
        l,
        a,
        o,
        s,
        d,
        c,
        g,
        m,
        h = (0, r.c)(23),
        { region: f, onApply: x } = e,
        p = (0, K.A)(),
        v = (0, u.useRef)(null)
      ;(h[0] !== p || h[1] !== f.text
        ? ((t = f.text
            ? p.formatMessage(
                { id: "imageTextEditing.paintTarget", defaultMessage: "Apply formatting to {text}" },
                { text: f.text },
              )
            : p.formatMessage({
                id: "imageTextEditing.emptyPaintTarget",
                defaultMessage: "Apply formatting to empty text box",
              })),
          (h[0] = p),
          (h[1] = f.text),
          (h[2] = t))
        : (t = h[2]),
        h[3] === Symbol.for("react.memo_cache_sentinel") ? ((n = { cursor: tH }), (h[3] = n)) : (n = h[3]))
      let y = `rotate(${f.rotation} ${f.x + f.width / 2} ${f.y + f.height / 2})`
      return (
        h[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (e) => {
              0 === e.button &&
                !1 !== e.isPrimary &&
                (e.stopPropagation(),
                (v.current = { id: e.pointerId, x: e.clientX, y: e.clientY }),
                e.currentTarget.focus({ preventScroll: !0 }))
            }),
            (a = (e) => {
              let t = v.current
              null != t && Math.hypot(e.clientX - t.x, e.clientY - t.y) > 4 && (v.current = null)
            }),
            (o = () => {
              v.current = null
            }),
            (s = () => {
              v.current = null
            }),
            (h[4] = l),
            (h[5] = a),
            (h[6] = o),
            (h[7] = s))
          : ((l = h[4]), (a = h[5]), (o = h[6]), (s = h[7])),
        h[8] !== x
          ? ((c = (e) => {
              v.current?.id === e.pointerId && ((v.current = null), e.stopPropagation(), x())
            }),
            (g = (e) => {
              0 === e.detail && x()
            }),
            (d = (e) => {
              ;(0, tY.O)(e.key) &&
                !(0, tl.r)(e) &&
                !e.nativeEvent.isComposing &&
                (e.preventDefault(), e.stopPropagation(), e.repeat || x())
            }),
            (h[8] = x),
            (h[9] = d),
            (h[10] = c),
            (h[11] = g))
          : ((d = h[9]), (c = h[10]), (g = h[11])),
        h[12] !== f.height ||
        h[13] !== f.id ||
        h[14] !== f.width ||
        h[15] !== f.x ||
        h[16] !== f.y ||
        h[17] !== t ||
        h[18] !== d ||
        h[19] !== y ||
        h[20] !== c ||
        h[21] !== g
          ? ((m = (0, i.jsx)("rect", {
              role: "button",
              tabIndex: 0,
              "aria-label": t,
              "data-image-text-region": f.id,
              className:
                "pointer-events-auto stroke-transparent text-blue outline-none hover:stroke-current focus-visible:stroke-current",
              style: n,
              x: f.x,
              y: f.y,
              width: f.width,
              height: f.height,
              transform: y,
              fill: "transparent",
              vectorEffect: "non-scaling-stroke",
              strokeWidth: 2,
              onPointerDown: l,
              onPointerMove: a,
              onPointerLeave: o,
              onPointerCancel: s,
              onPointerUp: c,
              onClick: g,
              onKeyDown: d,
            })),
            (h[12] = f.height),
            (h[13] = f.id),
            (h[14] = f.width),
            (h[15] = f.x),
            (h[16] = f.y),
            (h[17] = t),
            (h[18] = d),
            (h[19] = y),
            (h[20] = c),
            (h[21] = g),
            (h[22] = m))
          : (m = h[22]),
        m
      )
    }
    function tX(e) {
      let t,
        n,
        l,
        a,
        o = (0, r.c)(5),
        { onCancel: s } = e
      return (
        o[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, i.jsx)(p.Xio, {})), (o[0] = t)) : (t = o[0]),
        o[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, i.jsx)("span", {
              role: "status",
              children: (0, i.jsx)(c.A, {
                id: "imageTextEditing.selectFormatTarget",
                defaultMessage: "Select another text layer to apply this formatting.",
              }),
            })),
            (o[1] = n))
          : (n = o[1]),
        o[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, i.jsx)(c.A, { id: "imageTextEditing.cancelPainter", defaultMessage: "Cancel" })), (o[2] = l))
          : (l = o[2]),
        o[3] !== s
          ? ((a = (0, i.jsx)(e1, {
              centered: !0,
              icon: t,
              label: n,
              action: (0, i.jsx)(h.$, { color: "outline", size: "dialog", onClick: s, children: l }),
            })),
            (o[3] = s),
            (o[4] = a))
          : (a = o[4]),
        a
      )
    }
    var tG = n("zLIa"),
      tZ = n("TPBT")
    function tV(e) {
      let t,
        n,
        l,
        a,
        o,
        s,
        d,
        u,
        c,
        g,
        m,
        h,
        f,
        x,
        p,
        v,
        y = (0, r.c)(49),
        { frame: b, maxScaleHeight: w, disabled: j, onChange: M } = e,
        E = (0, K.A)()
      ;(y[0] !== E
        ? ((t = E.formatMessage({ id: "imageTextEditing.frameX", defaultMessage: "X position" })),
          (y[0] = E),
          (y[1] = t))
        : (t = y[1]),
        y[2] !== M ? ((n = (e) => M("x", e)), (y[2] = M), (y[3] = n)) : (n = y[3]),
        y[4] !== b.x || y[5] !== t || y[6] !== n
          ? ((l = (0, i.jsx)(eL, { label: t, value: b.x, suffix: "px", min: -Number.MAX_SAFE_INTEGER, onChange: n })),
            (y[4] = b.x),
            (y[5] = t),
            (y[6] = n),
            (y[7] = l))
          : (l = y[7]),
        y[8] !== E
          ? ((a = E.formatMessage({ id: "imageTextEditing.frameY", defaultMessage: "Y position" })),
            (y[8] = E),
            (y[9] = a))
          : (a = y[9]),
        y[10] !== M ? ((o = (e) => M("y", e)), (y[10] = M), (y[11] = o)) : (o = y[11]),
        y[12] !== b.y || y[13] !== a || y[14] !== o
          ? ((s = (0, i.jsx)(eL, { label: a, value: b.y, suffix: "px", min: -Number.MAX_SAFE_INTEGER, onChange: o })),
            (y[12] = b.y),
            (y[13] = a),
            (y[14] = o),
            (y[15] = s))
          : (s = y[15]),
        y[16] !== E
          ? ((d = E.formatMessage({ id: "imageTextEditing.frameWidth", defaultMessage: "Width" })),
            (y[16] = E),
            (y[17] = d))
          : (d = y[17]),
        y[18] !== M ? ((u = (e) => M("width", e)), (y[18] = M), (y[19] = u)) : (u = y[19]),
        y[20] !== b.width || y[21] !== d || y[22] !== u
          ? ((c = (0, i.jsx)(eL, { label: d, value: b.width, suffix: "px", min: 1, onChange: u })),
            (y[20] = b.width),
            (y[21] = d),
            (y[22] = u),
            (y[23] = c))
          : (c = y[23]),
        y[24] !== E || y[25] !== w
          ? ((g =
              null == w
                ? E.formatMessage({ id: "imageTextEditing.requestHeight", defaultMessage: "Height" })
                : E.formatMessage({ id: "imageTextEditing.frameHeight", defaultMessage: "Scale to height" })),
            (y[24] = E),
            (y[25] = w),
            (y[26] = g))
          : (g = y[26]),
        y[27] !== M ? ((m = (e) => M("height", e)), (y[27] = M), (y[28] = m)) : (m = y[28]),
        y[29] !== b.height || y[30] !== w || y[31] !== g || y[32] !== m
          ? ((h = (0, i.jsx)(eL, { label: g, value: b.height, suffix: "px", min: 1, max: w, onChange: m })),
            (y[29] = b.height),
            (y[30] = w),
            (y[31] = g),
            (y[32] = m),
            (y[33] = h))
          : (h = y[33]),
        y[34] !== E
          ? ((f = E.formatMessage({ id: "imageTextEditing.rotation", defaultMessage: "Rotation" })),
            (y[34] = E),
            (y[35] = f))
          : (f = y[35]))
      let T = b.rotation ?? 0
      return (
        y[36] !== M ? ((x = (e) => M("rotation", e)), (y[36] = M), (y[37] = x)) : (x = y[37]),
        y[38] !== f || y[39] !== T || y[40] !== x
          ? ((p = (0, i.jsx)(eL, { label: f, suffix: "\xb0", value: T, min: -180, max: 180, onChange: x })),
            (y[38] = f),
            (y[39] = T),
            (y[40] = x),
            (y[41] = p))
          : (p = y[41]),
        y[42] !== j || y[43] !== h || y[44] !== p || y[45] !== l || y[46] !== s || y[47] !== c
          ? ((v = (0, i.jsxs)("fieldset", { disabled: j, className: "grid min-w-0", children: [l, s, c, h, p] })),
            (y[42] = j),
            (y[43] = h),
            (y[44] = p),
            (y[45] = l),
            (y[46] = s),
            (y[47] = c),
            (y[48] = v))
          : (v = y[48]),
        v
      )
    }
    var tQ = n("Y79t")
    let tJ = { align: "start", side: "bottom", collisionBoundary: void 0 }
    function t0(e) {
      let t,
        n,
        l,
        a,
        o,
        s,
        d,
        u,
        g,
        m,
        f = (0, r.c)(25),
        { source: p, selected: v, onChange: y, guideControls: b, onStartPainter: w } = e
      ;(f[0] !== y || f[1] !== v || f[2] !== p
        ? ((t = (0, i.jsx)(eU, {
            children: (0, i.jsx)("div", {
              className: "grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-3",
              children: (0, i.jsx)(eK, { inPanel: !0, source: p, selected: v, onChange: y, menuPlacement: tJ }),
            }),
          })),
          (f[0] = y),
          (f[1] = v),
          (f[2] = p),
          (f[3] = t))
        : (t = f[3]),
        f[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, i.jsx)("span", {
              className: "text-xs text-secondary",
              children: (0, i.jsx)(c.A, { id: "imageTextEditing.fontSize", defaultMessage: "Font size" }),
            })),
            (f[4] = n))
          : (n = f[4]),
        f[5] !== y || f[6] !== v
          ? ((l = (0, i.jsxs)("div", {
              className: "grid min-w-0 gap-1",
              children: [
                n,
                (0, i.jsx)(eU, {
                  children: (0, i.jsx)(eq, { inPanel: !0, selected: v, menuPlacement: tJ, onChange: y }),
                }),
              ],
            })),
            (f[5] = y),
            (f[6] = v),
            (f[7] = l))
          : (l = f[7]),
        f[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, i.jsx)("span", {
              className: "text-xs text-secondary",
              children: (0, i.jsx)(c.A, { id: "presentationEditor.alignment", defaultMessage: "Alignment" }),
            })),
            (f[8] = a))
          : (a = f[8]),
        f[9] !== y || f[10] !== v
          ? ((o = (0, i.jsxs)("div", {
              className: "grid min-w-0 gap-1",
              children: [a, (0, i.jsx)(eG, { selected: v, onChange: y })],
            })),
            (f[9] = y),
            (f[10] = v),
            (f[11] = o))
          : (o = f[11]))
      let j = null == w
      return (
        f[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, i.jsx)(x.I, { asset: tQ._ })),
            (d = (0, i.jsx)(c.A, { id: "imageTextEditing.formatPainter", defaultMessage: "Format Painter" })),
            (f[12] = s),
            (f[13] = d))
          : ((s = f[12]), (d = f[13])),
        f[14] !== w || f[15] !== j
          ? ((u = (0, i.jsxs)(h.$, {
              className: "col-start-2 w-full",
              size: "menuRow",
              color: "ghostSecondary",
              disabled: j,
              onClick: w,
              children: [s, d],
            })),
            (f[14] = w),
            (f[15] = j),
            (f[16] = u))
          : (u = f[16]),
        f[17] !== b || f[18] !== l || f[19] !== o || f[20] !== u
          ? ((g = (0, i.jsxs)("div", { className: "grid grid-cols-2 items-end gap-2", children: [l, o, b, u] })),
            (f[17] = b),
            (f[18] = l),
            (f[19] = o),
            (f[20] = u),
            (f[21] = g))
          : (g = f[21]),
        f[22] !== t || f[23] !== g
          ? ((m = (0, i.jsxs)("div", { className: "grid min-w-0 gap-2", children: [t, g] })),
            (f[22] = t),
            (f[23] = g),
            (f[24] = m))
          : (m = f[24]),
        m
      )
    }
    function t1(e) {
      let t,
        n,
        l,
        a,
        o,
        s,
        d,
        g,
        m,
        f,
        v,
        y,
        b,
        w,
        j,
        M,
        E = (0, r.c)(81),
        {
          source: T,
          selected: S,
          open: k,
          onChange: _,
          onEditEnd: C,
          guideControls: I,
          onComment: A,
          editingGuides: z,
          onExitGuides: R,
          onCancelPainter: P,
          onStartPainter: N,
          layerOrderControls: D,
          target: L,
          request: B,
          onChangeRequest: F,
          editBlock: U,
          onAddText: O,
          sendingRequest: Y,
          takeNewTextFocus: W,
          onDeleteSelected: H,
          onClose: q,
        } = e,
        X = (0, K.A)(),
        G = (0, u.useId)(),
        Z = (0, u.useId)(),
        V = (0, u.useId)(),
        Q = S ?? B?.destination ?? L,
        J = null != P
      E[0] !== Q || E[1] !== _ || E[2] !== F || E[3] !== B || E[4] !== S || E[5] !== L
        ? ((t = (e, t) => {
            if (null != S)
              if ("width" === e) _({ ...S, width: t, wrapText: !0 }, void 0, "rewrap")
              else if ("height" === e) {
                let e = t / S.height
                _({ ...S, width: S.width * e, height: t, fontSize: S.fontSize * e }, void 0, "scale")
              } else _({ ...S, [e]: t })
            else if (null != L && null != Q) {
              let { x: n, y: i, width: r, height: l, rotation: a } = Q,
                o = { x: n, y: i, width: r, height: l, rotation: a, [e]: t }
              F(L.id, { ...B, destination: (0, tT.FE)(L, o) ? void 0 : o })
            }
          }),
          (E[0] = Q),
          (E[1] = _),
          (E[2] = F),
          (E[3] = B),
          (E[4] = S),
          (E[5] = L),
          (E[6] = t))
        : (t = E[6])
      let ee = t,
        [et, en] = (0, u.useState)(null)
      ;(E[7] !== k || E[8] !== et
        ? ((n = () => {
            if (!k || null == et) return
            let e = et.ownerDocument.activeElement
            et.contains(e) ||
              (e instanceof HTMLTextAreaElement && e.closest("[data-image-text-region]")) ||
              et.focus({ preventScroll: !0 })
          }),
          (E[7] = k),
          (E[8] = et),
          (E[9] = n))
        : (n = E[9]),
        E[10] !== k || E[11] !== J || E[12] !== et
          ? ((l = [k, et, J]), (E[10] = k), (E[11] = J), (E[12] = et), (E[13] = l))
          : (l = E[13]),
        (0, u.useLayoutEffect)(n, l))
      let ei = (0, u.useRef)(null)
      E[14] !== k || E[15] !== S || E[16] !== W
        ? ((a = () => {
            k && S?.id != null && W(S.id) && (ei.current?.focus(), ei.current?.select())
          }),
          (E[14] = k),
          (E[15] = S),
          (E[16] = W),
          (E[17] = a))
        : (a = E[17])
      let er = S?.id
      ;(E[18] !== k || E[19] !== er || E[20] !== W
        ? ((o = [k, er, W]), (E[18] = k), (E[19] = er), (E[20] = W), (E[21] = o))
        : (o = E[21]),
        (0, u.useLayoutEffect)(a, o),
        E[22] !== X ? ((s = X.formatMessage(t2.title)), (E[22] = X), (E[23] = s)) : (s = E[23]))
      let el = T.snapshot.reference.document_id
      ;(E[24] !== z || E[25] !== P || E[26] !== q || E[27] !== R
        ? ((d = (e) => {
            "Escape" !== e.key ||
              e.defaultPrevented ||
              e.nativeEvent.isComposing ||
              (e.preventDefault(), e.stopPropagation(), z ? R() : null != P ? P() : q())
          }),
          (E[24] = z),
          (E[25] = P),
          (E[26] = q),
          (E[27] = R),
          (E[28] = d))
        : (d = E[28]),
        E[29] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, i.jsx)(c.A, { ...t2.title })), (E[29] = g))
          : (g = E[29]),
        E[30] !== X
          ? ((m = X.formatMessage({
              id: "imageTextEditing.closeLayerProperties",
              defaultMessage: "Close Layer Properties",
            })),
            (E[30] = X),
            (E[31] = m))
          : (m = E[31]),
        E[32] !== q || E[33] !== m || E[34] !== G
          ? ((f = (0, i.jsx)(tZ.xx, { titleId: G, title: g, closeLabel: m, onClose: q })),
            (E[32] = q),
            (E[33] = m),
            (E[34] = G),
            (E[35] = f))
          : (f = E[35]))
      let ea =
        null == Q || J || z
          ? "flex min-h-0 flex-1 flex-col"
          : "grid min-h-0 flex-1 auto-rows-max grid-cols-1 content-start divide-y divide-border-subtle overflow-y-auto px-4 [&>section]:pb-3 [&>section+section]:pt-2"
      E[36] !== P ? ((v = null != P && (0, i.jsx)(tX, { onCancel: P })), (E[36] = P), (E[37] = v)) : (v = E[37])
      let eo = z && I
      return (
        E[38] !== ee ||
        E[39] !== U ||
        E[40] !== z ||
        E[41] !== Q ||
        E[42] !== I ||
        E[43] !== X ||
        E[44] !== D ||
        E[45] !== O ||
        E[46] !== _ ||
        E[47] !== F ||
        E[48] !== C ||
        E[49] !== N ||
        E[50] !== J ||
        E[51] !== B ||
        E[52] !== V ||
        E[53] !== S ||
        E[54] !== Y ||
        E[55] !== T ||
        E[56] !== L ||
        E[57] !== Z
          ? ((y =
              !z &&
              !J &&
              (0, i.jsxs)(i.Fragment, {
                children: [
                  null != S &&
                    (0, i.jsxs)(
                      u.Fragment,
                      {
                        children: [
                          (0, i.jsxs)(tE.l, {
                            children: [
                              (0, i.jsx)(tG.TM, {
                                ref: ei,
                                "data-image-text-input-for": S.id,
                                value: S.text,
                                variant: "compact",
                                rows: 2,
                                maxLength: 4e3,
                                "aria-label": X.formatMessage({
                                  id: "imageTextEditing.textContent",
                                  defaultMessage: "Text content",
                                }),
                                onChange: (e) => _({ ...S, text: e.currentTarget.value }, `text-${S.id}`),
                                onBlur: C,
                              }),
                              (0, i.jsx)(t0, {
                                source: T,
                                selected: S,
                                onChange: _,
                                guideControls: I,
                                onStartPainter: N,
                              }),
                            ],
                          }),
                          (0, i.jsx)(tE.l, {
                            title: (0, i.jsx)(c.A, {
                              id: "imageTextEditing.spacingSection",
                              defaultMessage: "Spacing",
                            }),
                            children: (0, i.jsxs)("div", {
                              className: "grid min-w-0",
                              children: [
                                (0, i.jsx)(eL, {
                                  label: X.formatMessage({
                                    id: "imageTextEditing.lineHeight",
                                    defaultMessage: "Line height",
                                  }),
                                  suffix: "\xd7",
                                  value: S.lineHeight / S.fontSize,
                                  step: 0.1,
                                  min: 0.1,
                                  max: 10,
                                  onChange: (e) => _({ ...S, lineHeight: e * S.fontSize }),
                                }),
                                (0, i.jsx)(eL, {
                                  label: X.formatMessage({
                                    id: "imageTextEditing.letterSpacing",
                                    defaultMessage: "Letter spacing",
                                  }),
                                  suffix: "px",
                                  value: S.letterSpacing,
                                  min: -1e3,
                                  max: 1e3,
                                  onChange: (e) => _({ ...S, letterSpacing: e }),
                                }),
                                (0, i.jsx)(eL, {
                                  label: X.formatMessage({
                                    id: "imageTextEditing.wordSpacing",
                                    defaultMessage: "Word spacing",
                                  }),
                                  suffix: "px",
                                  value: S.wordSpacing,
                                  min: -1e3,
                                  max: 1e3,
                                  onChange: (e) => _({ ...S, wordSpacing: e }),
                                }),
                                (0, i.jsx)(eL, {
                                  label: X.formatMessage({
                                    id: "imageTextEditing.horizontalScale",
                                    defaultMessage: "Character width",
                                  }),
                                  suffix: "%",
                                  value: 100 * S.horizontalScale,
                                  min: 1,
                                  max: 1e3,
                                  onChange: (e) => _({ ...S, horizontalScale: e / 100 }),
                                }),
                              ],
                            }),
                          }),
                        ],
                      },
                      S.id,
                    ),
                  null != L &&
                    (0, i.jsxs)(tE.l, {
                      children: [
                        "preserved" === L.kind
                          ? (0, i.jsxs)(i.Fragment, {
                              children: [
                                (0, i.jsx)("label", {
                                  htmlFor: Z,
                                  className: "text-xs text-secondary",
                                  children: (0, i.jsx)(c.A, {
                                    id: "imageTextEditing.layer.wording",
                                    defaultMessage: "Replacement text",
                                  }),
                                }),
                                (0, i.jsx)(
                                  tG.TM,
                                  {
                                    id: Z,
                                    "data-image-text-input-for": L.id,
                                    "aria-describedby": V,
                                    variant: "compact",
                                    rows: 2,
                                    maxLength: 4e3,
                                    disabled: Y,
                                    value: B?.replacementText ?? L.text,
                                    onChange: (e) =>
                                      F(L.id, {
                                        ...B,
                                        replacementText:
                                          e.currentTarget.value === L.text ? void 0 : e.currentTarget.value,
                                      }),
                                  },
                                  L.id,
                                ),
                              ],
                            })
                          : (0, i.jsx)("span", {
                              dir: "auto",
                              className: "text-sm font-medium break-words",
                              children: L.text,
                            }),
                        (0, i.jsx)("p", {
                          id: V,
                          className: "text-xs text-secondary",
                          children:
                            "object" === L.kind
                              ? (0, i.jsx)(c.A, {
                                  id: "imageTextEditing.requestedObjectHint",
                                  defaultMessage:
                                    "Adjust position and size, or add a comment for other changes. Choose Send to apply your edits.",
                                })
                              : (0, i.jsx)(c.A, {
                                  id: "imageTextEditing.requestedLayerHint",
                                  defaultMessage: "Changes to this layer are applied when you send the image edit.",
                                }),
                        }),
                      ],
                    }),
                  null != Q &&
                    (0, i.jsx)(tE.l, {
                      title: (0, i.jsx)(c.A, {
                        id: "imageTextEditing.transformSection",
                        defaultMessage: "Position & size",
                      }),
                      children: (0, i.jsx)(
                        tV,
                        {
                          frame: Q,
                          maxScaleHeight: null == S ? void 0 : (8192 / S.fontSize) * S.height,
                          onChange: ee,
                          disabled: null != L && Y,
                        },
                        S?.id ?? L?.id,
                      ),
                    }),
                  D,
                  U,
                  null == Q &&
                    (0, i.jsx)(e1, {
                      centered: !0,
                      icon: (0, i.jsx)(p.vxf, {}),
                      label: (0, i.jsx)(c.A, {
                        id: "imageTextEditing.selectLayerProperties",
                        defaultMessage: "Select a layer to view its properties",
                      }),
                      action:
                        null != O &&
                        (0, i.jsxs)(h.$, {
                          size: "dialog",
                          color: "outline",
                          onClick: O,
                          children: [
                            (0, i.jsx)(p.D_h, {}),
                            (0, i.jsx)(c.A, { id: "imageTextEditing.add", defaultMessage: "Add text" }),
                          ],
                        }),
                    }),
                ],
              })),
            (E[38] = ee),
            (E[39] = U),
            (E[40] = z),
            (E[41] = Q),
            (E[42] = I),
            (E[43] = X),
            (E[44] = D),
            (E[45] = O),
            (E[46] = _),
            (E[47] = F),
            (E[48] = C),
            (E[49] = N),
            (E[50] = J),
            (E[51] = B),
            (E[52] = V),
            (E[53] = S),
            (E[54] = Y),
            (E[55] = T),
            (E[56] = L),
            (E[57] = Z),
            (E[58] = y))
          : (y = E[58]),
        E[59] !== ea || E[60] !== v || E[61] !== eo || E[62] !== y
          ? ((b = (0, i.jsxs)("div", { className: ea, children: [v, eo, y] })),
            (E[59] = ea),
            (E[60] = v),
            (E[61] = eo),
            (E[62] = y),
            (E[63] = b))
          : (b = E[63]),
        E[64] !== z || E[65] !== Q || E[66] !== A || E[67] !== H || E[68] !== J
          ? ((w =
              !J &&
              !z &&
              null != Q &&
              (0, i.jsxs)("footer", {
                className: "grid shrink-0 grid-cols-2 gap-x-2 gap-y-0.5 border-t border-border-subtle px-3 py-2",
                children: [
                  (0, i.jsxs)(h.$, {
                    size: "menuRow",
                    color: "ghostActive",
                    className: "justify-start",
                    onClick: A,
                    children: [
                      (0, i.jsx)(x.I, { asset: $.g }),
                      (0, i.jsx)(c.A, { id: "imageTextEditing.addComment", defaultMessage: "Add comment" }),
                    ],
                  }),
                  (0, i.jsxs)(h.$, {
                    size: "menuRow",
                    color: "ghostDanger",
                    className: "justify-start",
                    disabled: null == H,
                    onClick: H,
                    children: [
                      (0, i.jsx)(p.cSG, {}),
                      (0, i.jsx)(c.A, { id: "imageTextEditing.deleteBlock", defaultMessage: "Delete" }),
                    ],
                  }),
                ],
              })),
            (E[64] = z),
            (E[65] = Q),
            (E[66] = A),
            (E[67] = H),
            (E[68] = J),
            (E[69] = w))
          : (w = E[69]),
        E[70] !== T.snapshot.reference.document_id ||
        E[71] !== f ||
        E[72] !== b ||
        E[73] !== w ||
        E[74] !== d ||
        E[75] !== G
          ? ((j = (0, i.jsxs)("div", {
              ref: en,
              className: "flex min-h-0 flex-1 flex-col outline-none select-none",
              role: "group",
              tabIndex: -1,
              "aria-labelledby": G,
              "data-image-text-controls": el,
              onKeyDown: d,
              children: [f, b, w],
            })),
            (E[70] = T.snapshot.reference.document_id),
            (E[71] = f),
            (E[72] = b),
            (E[73] = w),
            (E[74] = d),
            (E[75] = G),
            (E[76] = j))
          : (j = E[76]),
        E[77] !== k || E[78] !== j || E[79] !== s
          ? ((M = (0, i.jsx)(tZ.Io, {
              open: k,
              size: "compact",
              className: "pointer-events-auto",
              label: s,
              children: j,
            })),
            (E[77] = k),
            (E[78] = j),
            (E[79] = s),
            (E[80] = M))
          : (M = E[80]),
        M
      )
    }
    let t2 = (0, Y.YK)({ title: { id: "imageTextEditing.layerProperties", defaultMessage: "Layer Properties" } })
    function t5(e, t, n, i) {
      let r = e.closest("[data-image-text-stage]")
      if (null == r || null == t.adjustViewport) return
      let l = r.getBoundingClientRect(),
        a = e.getBoundingClientRect()
      if (l.width <= 0 || l.height <= 0) return
      let { width: o, height: s } = i.snapshot.content,
        { imageRect: d } = t,
        u = n.x + n.width / 2,
        c = n.y + n.height / 2,
        g = (n.rotation * Math.PI) / 180,
        m = (Math.abs(Math.cos(g)) * n.width + Math.abs(Math.sin(g)) * n.height) / 2,
        h = (Math.abs(Math.sin(g)) * n.width + Math.abs(Math.cos(g)) * n.height) / 2,
        f = u - m,
        x = u + m,
        p = c - h,
        v = c + h
      if ("wrapText" in n && !n.wrapText)
        try {
          for (let e of (0, er.l5)(i, i.assets.fonts, n.id))
            for (let t of e.stops)
              ((f = Math.min(f, t.top.x, t.bottom.x)),
                (x = Math.max(x, t.top.x, t.bottom.x)),
                (p = Math.min(p, t.top.y, t.bottom.y)),
                (v = Math.max(v, t.top.y, t.bottom.y)))
        } catch (e) {
          if (!(e instanceof er.Zo)) throw e
        }
      let y = {
          left: d.left + (f / o) * d.width,
          top: d.top + (p / s) * d.height,
          width: ((x - f) / o) * d.width,
          height: ((v - p) / s) * d.height,
        },
        b = Math.min(12, l.width / 8, l.height / 8),
        w = (function (e, t, n) {
          let i = Math.min(1, n.width / Math.max(1, t.width), n.height / Math.max(1, t.height))
          function r(e, t, n, r, l, a) {
            let o = e + t / 2,
              s = o + (n - o) * i
            return s < l ? l - s : -Math.max(0, s + r * i - l - a)
          }
          return {
            factor: i,
            x: r(e.left, e.width, t.left, t.width, n.left, n.width),
            y: r(e.top, e.height, t.top, t.height, n.top, n.height),
          }
        })(d, y, {
          left: l.left - a.left + b,
          top: l.top - a.top + b,
          width: l.width - 2 * b,
          height: l.height - 2 * b,
        })
      ;(1 !== w.factor || 0 !== w.x || 0 !== w.y) && t.adjustViewport(w.factor, { x: w.x, y: w.y })
    }
    n("hxAw")
    var t3 = n("yC2B"),
      t7 = n("wts5")
    function t4(e) {
      let t,
        n,
        l = (0, r.c)(5),
        { number: a, className: s } = e,
        d = void 0 === s ? "size-full" : s
      return (
        l[0] !== d
          ? ((t = (0, o.A)(
              "font-sans text-[10px] leading-none font-semibold tabular-nums scheme-light [--alpha-10:var(--gray-150)] [--color-border:var(--gray-150)] [--color-surface:white] [--color-text:var(--gray-700)]",
              d,
            )),
            (l[0] = d),
            (l[1] = t))
          : (t = l[1]),
        l[2] !== a || l[3] !== t
          ? ((n = (0, i.jsx)(t7.Sj, { appearance: "avatar", className: t, children: a })),
            (l[2] = a),
            (l[3] = t),
            (l[4] = n))
          : (n = l[4]),
        n
      )
    }
    var t6 = n("vywK"),
      t8 = n("wxik"),
      t9 = n("LlLD"),
      ne = n("cfKE"),
      nt = n("MpOq"),
      nn = n("arfR"),
      ni = n("akMd"),
      nr = n("PpSX"),
      nl = n("tgP9"),
      na = n("MDyB"),
      no = n("JjB1"),
      ns = n("YwjY"),
      nd = n("ze5Q"),
      nu = n("qE8B")
    function nc(e) {
      let t,
        n,
        l,
        a,
        s,
        u,
        g,
        m,
        f,
        x,
        p,
        v,
        y,
        b,
        w,
        j,
        M,
        E,
        T,
        S,
        k = (0, r.c)(42),
        { value: _, onChange: C, onCancel: I, onDelete: A, onSave: z } = e,
        R = (0, K.A)()
      k[0] !== _ ? ((t = _.trim()), (k[0] = _), (k[1] = t)) : (t = k[1])
      let P = t
      k[2] !== P || k[3] !== z
        ? ((n = () => {
            P && z(P)
          }),
          (k[2] = P),
          (k[3] = z),
          (k[4] = n))
        : (n = k[4])
      let N = n
      ;(k[5] === Symbol.for("react.memo_cache_sentinel")
        ? ((l = { height: d.bUX }), (a = (0, o.A)(no.Fn, "top-2 right-4 bottom-[52px]")), (k[5] = l), (k[6] = a))
        : ((l = k[5]), (a = k[6])),
        k[7] !== R
          ? ((s = R.formatMessage({ id: "imageSidePanel.editCommentInput", defaultMessage: "Edit comment" })),
            (k[7] = R),
            (k[8] = s))
          : (s = k[8]),
        k[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, o.A)(no.Eb, "h-full resize-none border-0 bg-transparent !outline-none")), (k[9] = u))
          : (u = k[9]),
        k[10] !== C ? ((g = (e) => C(e.currentTarget.value)), (k[10] = C), (k[11] = g)) : (g = k[11]),
        k[12] !== N
          ? ((m = (e) => {
              ;(0, nu.I)(e) && (e.preventDefault(), e.stopPropagation(), N())
            }),
            (k[12] = N),
            (k[13] = m))
          : (m = k[13]),
        k[14] !== s || k[15] !== g || k[16] !== m || k[17] !== _
          ? ((f = (0, i.jsx)("div", {
              className: a,
              children: (0, i.jsx)("div", {
                className: "h-full min-h-0 translate-y-0.5",
                children: (0, i.jsx)("textarea", {
                  autoFocus: !0,
                  "aria-label": s,
                  className: u,
                  value: _,
                  onChange: g,
                  onKeyDown: m,
                }),
              }),
            })),
            (k[14] = s),
            (k[15] = g),
            (k[16] = m),
            (k[17] = _),
            (k[18] = f))
          : (f = k[18]),
        k[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((x = (0, o.A)(no.xB, "justify-between")), (k[19] = x))
          : (x = k[19]),
        k[20] !== R
          ? ((p = R.formatMessage({ id: "imageSidePanel.deleteComment", defaultMessage: "Delete comment" })),
            (k[20] = R),
            (k[21] = p))
          : (p = k[21]),
        k[22] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, i.jsx)(nd.A, { className: "icon-sm" })), (k[22] = v))
          : (v = k[22]),
        k[23] !== A || k[24] !== p
          ? ((y = (0, i.jsx)(h.$, {
              "aria-label": p,
              color: "ghostMuted",
              size: "composer",
              uniform: !0,
              onClick: A,
              children: v,
            })),
            (k[23] = A),
            (k[24] = p),
            (k[25] = y))
          : (y = k[25]),
        k[26] === Symbol.for("react.memo_cache_sentinel")
          ? ((b = (0, i.jsx)(c.A, { id: "imageSidePanel.cancelCommentEdit", defaultMessage: "Cancel" })), (k[26] = b))
          : (b = k[26]),
        k[27] !== I
          ? ((w = (0, i.jsx)(h.$, { color: "outline", size: "composer", onClick: I, children: b })),
            (k[27] = I),
            (k[28] = w))
          : (w = k[28]))
      let D = !P
      return (
        k[29] === Symbol.for("react.memo_cache_sentinel")
          ? ((j = (0, i.jsx)(c.A, { id: "imageSidePanel.saveCommentEdit", defaultMessage: "Save" })), (k[29] = j))
          : (j = k[29]),
        k[30] !== N || k[31] !== D
          ? ((M = (0, i.jsx)(h.$, { color: "primary", disabled: D, size: "composer", onClick: N, children: j })),
            (k[30] = N),
            (k[31] = D),
            (k[32] = M))
          : (M = k[32]),
        k[33] !== w || k[34] !== M
          ? ((E = (0, i.jsxs)("div", { className: "flex items-center gap-1.5", children: [w, M] })),
            (k[33] = w),
            (k[34] = M),
            (k[35] = E))
          : (E = k[35]),
        k[36] !== y || k[37] !== E
          ? ((T = (0, i.jsxs)("div", { className: x, children: [y, E] })), (k[36] = y), (k[37] = E), (k[38] = T))
          : (T = k[38]),
        k[39] !== T || k[40] !== f
          ? ((S = (0, i.jsxs)(ns.o, { className: "relative", style: l, children: [f, T] })),
            (k[39] = T),
            (k[40] = f),
            (k[41] = S))
          : (S = k[41]),
        S
      )
    }
    var ng = n("e4Ws")
    let nm = "[data-image-text-list-panel]",
      nh = `[data-viewer-zoom-control], [data-image-text-request], [data-image-text-discard], ${nm}`
    function nf(e) {
      let t,
        n,
        l,
        a,
        o,
        s,
        d,
        c,
        g,
        m = (0, r.c)(35),
        {
          style: h,
          containerElement: f,
          isPanReady: x,
          review: p,
          selectedExcerpt: v,
          onSave: y,
          onDelete: b,
          onClose: w,
          surface: j,
          onSurfaceChange: M,
        } = e,
        E = (0, K.A)(),
        T = (0, u.useRef)(!1),
        [S] = (0, u.useState)(p),
        k = S?.body ?? "",
        [_, C] = (0, u.useState)(k),
        I = S?.excerpt ?? v
      m[0] !== _ || m[1] !== k || m[2] !== x || m[3] !== w || m[4] !== j
        ? ((t = (e) => {
            let t = e.target
            return (
              !(x || 0 !== e.button || (!nb(t) && (0, na._V)(t, nh))) &&
              (!j || e.composedPath().includes(j)
                ? ((T.current = !1), !1)
                : _.trim() === k.trim() || T.current
                  ? (w(), !1)
                  : ((T.current = !0), (0, ni.AE)(j), e.preventDefault(), e.stopPropagation(), !0))
            )
          }),
          (m[0] = _),
          (m[1] = k),
          (m[2] = x),
          (m[3] = w),
          (m[4] = j),
          (m[5] = t))
        : (t = m[5])
      let A = (0, u.useEffectEvent)(t)
      ;(m[6] !== f.ownerDocument || m[7] !== A
        ? ((n = () => {
            let e = f.ownerDocument,
              t = !1,
              n = (e) => {
                t = A(e)
              },
              i = (e) => {
                ;(t && e.detail > 0
                  ? (e.preventDefault(), e.stopPropagation())
                  : 0 === e.detail && nb(e.target) && A(e),
                  (t = !1))
              }
            return (
              e.addEventListener("pointerdown", n, !0),
              e.addEventListener("click", i, !0),
              () => {
                ;(e.removeEventListener("pointerdown", n, !0), e.removeEventListener("click", i, !0))
              }
            )
          }),
          (m[6] = f.ownerDocument),
          (m[7] = A),
          (m[8] = n))
        : (n = m[8]),
        m[9] !== f ? ((l = [f]), (m[9] = f), (m[10] = l)) : (l = m[10]),
        (0, u.useEffect)(n, l),
        m[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (e) => {
              ;((T.current = !1), C(e))
            }),
            (m[11] = a))
          : (a = m[11]))
      let z = a
      m[12] !== I || m[13] !== S?.body || m[14] !== w || m[15] !== y
        ? ((o = (e) => {
            S?.body === e ? w() : y(e, I)
          }),
          (m[12] = I),
          (m[13] = S?.body),
          (m[14] = w),
          (m[15] = y),
          (m[16] = o))
        : (o = m[16])
      let R = o
      m[17] !== E
        ? ((s = E.formatMessage({ id: "imageSidePanel.addComment", defaultMessage: "Add comment" })),
          (m[17] = E),
          (m[18] = s))
        : (s = m[18])
      let P = s
      return (
        m[19] !== w
          ? ((d = (e) => {
              if ("Escape" === e.key || "Enter" === e.key) {
                if (e.nativeEvent.isComposing || 229 === e.nativeEvent.keyCode) return void e.stopPropagation()
                "Escape" === e.key && (e.preventDefault(), e.stopPropagation(), w())
              }
            }),
            (m[19] = w),
            (m[20] = d))
          : (d = m[20]),
        m[21] !== P ||
        m[22] !== _ ||
        m[23] !== I ||
        m[24] !== S ||
        m[25] !== E ||
        m[26] !== w ||
        m[27] !== b ||
        m[28] !== R
          ? ((c = S
              ? (0, i.jsx)(nc, { value: _, onChange: z, onCancel: w, onDelete: b, onSave: R })
              : (0, i.jsx)(nn.h, {
                  mode: "create",
                  canAssignToChatGpt: !1,
                  labels: {
                    input: P,
                    submit: P,
                    placeholder: I
                      ? E.formatMessage(
                          {
                            id: "imageTextEditing.addExcerptCommentPlaceholder",
                            defaultMessage: 'Comment on "{excerpt}"\u2026',
                          },
                          { excerpt: I },
                        )
                      : E.formatMessage({
                          id: "artifactComments.newCommentPlaceholder",
                          defaultMessage: "Add a comment",
                        }),
                  },
                  renderInput: nx,
                  value: _,
                  onChange: z,
                  onCancel: w,
                  onSubmit: (e) => {
                    let { body: t } = e
                    return (R(t), !0)
                  },
                })),
            (m[21] = P),
            (m[22] = _),
            (m[23] = I),
            (m[24] = S),
            (m[25] = E),
            (m[26] = w),
            (m[27] = b),
            (m[28] = R),
            (m[29] = c))
          : (c = m[29]),
        m[30] !== M || m[31] !== h || m[32] !== d || m[33] !== c
          ? ((g = (0, i.jsx)("div", {
              className: "pointer-events-auto absolute z-10",
              ref: M,
              "data-annotation-control": !0,
              style: h,
              onPointerDown: np,
              onKeyDownCapture: d,
              children: c,
            })),
            (m[30] = M),
            (m[31] = h),
            (m[32] = d),
            (m[33] = c),
            (m[34] = g))
          : (g = m[34]),
        g
      )
    }
    function nx(e) {
      return (0, i.jsx)(nr.q, { ...e })
    }
    function np(e) {
      return e.stopPropagation()
    }
    function nv(e) {
      let t,
        n,
        l,
        a,
        o,
        s,
        d,
        c,
        g,
        m,
        h,
        f,
        x = (0, r.c)(38),
        {
          noteId: p,
          targetBounds: v,
          boundary: y,
          collisionPadding: b,
          side: w,
          windowZoom: j,
          target: M,
          body: E,
          number: T,
          onEscape: S,
          onEdit: k,
          onDelete: _,
          onDismiss: C,
        } = e,
        I = (0, K.A)(),
        A = (0, u.useRef)(null)
      ;(x[0] !== C
        ? ((t = (e) => {
            e || C()
          }),
          (x[0] = C),
          (x[1] = t))
        : (t = x[1]),
        x[2] !== v
          ? ((n = (0, i.jsx)(eP.dT, {
              asChild: !0,
              children: (0, i.jsx)("span", { "aria-hidden": !0, className: "pointer-events-none absolute", style: v }),
            })),
            (x[2] = v),
            (x[3] = n))
          : (n = x[3]),
        x[4] !== I || x[5] !== T
          ? ((l = I.formatMessage(
              { id: "imageTextEditing.numberedComment", defaultMessage: "Comment {number}" },
              { number: T },
            )),
            (x[4] = I),
            (x[5] = T),
            (x[6] = l))
          : (l = x[6]))
      let z = "right" === w ? "start" : "end",
        R = "right" === w ? -8 * j : 0,
        P = 12 * j
      return (
        x[7] === Symbol.for("react.memo_cache_sentinel") ? ((a = { width: 320 }), (x[7] = a)) : (a = x[7]),
        x[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (e) => {
              var t
              ;(e.preventDefault(),
                (t = A.current) && !(0, na._V)(t.ownerDocument.activeElement, nm) && t.focus({ preventScroll: !0 }))
            }),
            (x[8] = o))
          : (o = x[8]),
        x[9] !== p
          ? ((s = (e) => {
              let t = e.target
              ;((0, na._V)(t, nh) ||
                (t instanceof Element &&
                  t.closest("[data-paged-annotation-id]")?.getAttribute("data-paged-annotation-id") === p)) &&
                e.preventDefault()
            }),
            (x[9] = p),
            (x[10] = s))
          : (s = x[10]),
        x[11] !== S
          ? ((d = (e) => {
              ;(e.preventDefault(), e.isComposing || (0, na._V)(e.target, `${nm}, [data-image-text-request]`) || S())
            }),
            (x[11] = S),
            (x[12] = d))
          : (d = x[12]),
        x[13] !== E || x[14] !== M
          ? ((c = (0, i.jsx)(ng.T, { body: E, target: M })), (x[13] = E), (x[14] = M), (x[15] = c))
          : (c = x[15]),
        x[16] !== T || x[17] !== _ || x[18] !== k
          ? ((g = (0, i.jsx)(nl.B, { annotationNumber: T, onEdit: k, onRemove: _ })),
            (x[16] = T),
            (x[17] = _),
            (x[18] = k),
            (x[19] = g))
          : (g = x[19]),
        x[20] !== c || x[21] !== g
          ? ((m = (0, i.jsxs)("div", {
              className: "flex items-start gap-2 p-3 text-sm leading-5 select-text [&_button]:text-secondary",
              children: [c, g],
            })),
            (x[20] = c),
            (x[21] = g),
            (x[22] = m))
          : (m = x[22]),
        x[23] !== y ||
        x[24] !== b ||
        x[25] !== w ||
        x[26] !== d ||
        x[27] !== m ||
        x[28] !== l ||
        x[29] !== z ||
        x[30] !== R ||
        x[31] !== P ||
        x[32] !== s
          ? ((h = (0, i.jsx)(eP.hl, {
              ref: A,
              role: "dialog",
              "aria-label": l,
              tabIndex: -1,
              className: "pointer-events-auto",
              "data-annotation-control": !0,
              "data-image-text-review": !0,
              variant: "comment",
              size: "content",
              disablePadding: !0,
              side: w,
              align: z,
              alignOffset: R,
              sideOffset: P,
              sticky: "always",
              style: a,
              collisionBoundary: y,
              collisionPadding: b,
              onOpenAutoFocus: o,
              onCloseAutoFocus: ny,
              onInteractOutside: s,
              onEscapeKeyDown: d,
              children: m,
            })),
            (x[23] = y),
            (x[24] = b),
            (x[25] = w),
            (x[26] = d),
            (x[27] = m),
            (x[28] = l),
            (x[29] = z),
            (x[30] = R),
            (x[31] = P),
            (x[32] = s),
            (x[33] = h))
          : (h = x[33]),
        x[34] !== t || x[35] !== h || x[36] !== n
          ? ((f = (0, i.jsxs)(eP.AM, { open: !0, onOpenChange: t, children: [n, h] })),
            (x[34] = t),
            (x[35] = h),
            (x[36] = n),
            (x[37] = f))
          : (f = x[37]),
        f
      )
    }
    function ny(e) {
      return e.preventDefault()
    }
    function nb(e) {
      return e instanceof Element && null != e.closest("[data-image-text-list-action]")
    }
    function nw(e) {
      let t,
        n,
        l,
        a,
        o,
        d,
        c,
        g,
        m = (0, r.c)(23),
        {
          reviewKey: h,
          selection: f,
          regions: x,
          viewport: p,
          imageSize: v,
          containerElement: y,
          toolbarRef: b,
          onOpen: j,
          onEdit: M,
          onClose: E,
        } = e,
        T = (0, s.gh)(w.u),
        S = (0, K.A)(),
        k = (0, W.dz)(),
        _ = (0, u.useId)(),
        C = (0, s._U)(ne.YY, h),
        I = (0, ne.VU)(C, x),
        A = (0, s._U)((null != f || I.length > 0) && t6.Or, y.ownerDocument),
        [z, R] = (0, V.Xl)(),
        [P, N] = (0, u.useState)(null)
      m[0] !== f ? ((t = f ?? {}), (m[0] = f), (m[1] = t)) : (t = m[1])
      let { blockId: D, noteId: L } = t
      m[2] !== D ? ((n = (e) => e.id === D), (m[2] = D), (m[3] = n)) : (n = m[3])
      let $ = x.find(n),
        { imageRect: B, fitImageRect: F } = p,
        U = {
          width: Math.max(1, R.width ?? (F.width + 2 * F.left) / k),
          height: Math.max(1, R.height ?? (F.height + 2 * F.top) / k),
        },
        O = null == $ ? null : nT($, B, v, k),
        Y = [],
        H = I.flatMap((e, t) => {
          let { id: n, region: i, review: r } = e,
            l = nT(i, B, v, k)
          if (null == l) return []
          let a = nE(l, Y, U)
          return null == a ? [] : (Y.push(a), [{ id: n, region: i, review: r, bounds: l, position: a, number: t + 1 }])
        })
      m[4] !== L ? ((l = (e) => e.id === L), (m[4] = L), (m[5] = l)) : (l = m[5])
      let q = H.find(l),
        X = q?.position ?? (O ? nE(O, Y, U) : null)
      m[6] !== f ? ((a = (0, nt.y)(f)), (m[6] = f), (m[7] = a)) : (a = m[7])
      let G = a,
        Z = G && null != O,
        Q = G ? null : q,
        J = G && null == L ? P : null
      m[8] !== y || m[9] !== J || m[10] !== b || m[11] !== k
        ? ((o = { stage: y, toolbarRef: b, surface: J, windowZoom: k }),
          (m[8] = y),
          (m[9] = J),
          (m[10] = b),
          (m[11] = k),
          (m[12] = o))
        : (o = m[12])
      let ee = (0, s._U)(A && (Z || null != Q) ? t6.v6 : t6.ui, o),
        et = ee.toolbar,
        en = et
          ? {
              left: (et.left / et.stageWidth) * U.width,
              right: (et.right / et.stageWidth) * U.width,
              top: (et.top / et.stageHeight) * U.height,
              bottom: (et.bottom / et.stageHeight) * U.height,
            }
          : void 0
      m[13] !== S.locale ? ((d = (0, t3.b)(S.locale)), (m[13] = S.locale), (m[14] = d)) : (d = m[14])
      let ei = "rtl" === d,
        er = A ? z : void 0
      m[15] !== k ? ((c = { zoom: k }), (m[15] = k), (m[16] = c)) : (c = m[16])
      let el = H.map((e) => {
          let { id: t, region: n, review: r, position: l, number: a } = e
          if (G && t === L) return null
          let o = `${_}-${a}`
          return (0, i.jsxs)(
            "button",
            {
              type: "button",
              className:
                "popcorn-paged-annotation-marker popcorn-paged-annotation-marker-interactive group/image-text-marker rounded-[50%_50%_50%_3px] [--popcorn-paged-annotation-focus-ring:var(--gray-650)] [--popcorn-paged-annotation-interaction-cursor:var(--cursor-interaction)]",
              "data-paged-annotation-id": t,
              "data-testid": "image-text-comment-marker",
              "aria-label": S.formatMessage(
                { id: "imageTextEditing.viewNumberedComment", defaultMessage: "View comment {number}" },
                { number: a },
              ),
              "aria-describedby": o,
              "aria-expanded": t === L,
              style: nM(l, U),
              onPointerDown: nj,
              onClick: (e) => {
                ;(e.preventDefault(), e.stopPropagation(), j(n.id, t))
              },
              children: [
                (0, i.jsx)("span", {
                  className:
                    "popcorn-paged-annotation-marker-content group-hover/image-text-marker:scale-105 group-aria-expanded/image-text-marker:scale-105",
                  children: (0, i.jsx)(t4, { number: a }),
                }),
                (0, i.jsx)("span", { id: o, hidden: !0, children: r.body }),
              ],
            },
            t,
          )
        }),
        ea = (function () {
          if (null == Q) return null
          let e = (function (e, t, n, i, r) {
              let l = 8 / i,
                a = t.left + 15 + 12,
                o = Math.min(320, Math.max(1, n - 2 * l))
              if (a >= e.left + e.width && a + 320 <= n - l)
                return {
                  anchor: { left: t.left - 15, top: t.top - 15, width: 30, height: 30 },
                  side: "right",
                  left: a,
                  width: o,
                }
              let s = Math.max(e.top + e.height, t.top + 15),
                d = r ? e.left : e.left + e.width - o
              return {
                anchor: { ...e, height: s - e.top },
                side: "bottom",
                left: Math.max(l, Math.min(d, n - o - l)),
                width: o,
              }
            })(Q.bounds, Q.position, U.width, k, ei),
            { top: t, bottom: n } = (en && (0, t9.W)(e.left, e.width, en) ? et : null) ?? {}
          return (0, i.jsx)(
            nv,
            {
              noteId: Q.id,
              targetBounds: e.anchor,
              side: e.side,
              windowZoom: k,
              boundary: y,
              collisionPadding: {
                left: 8,
                right: 8,
                top: 8 + (void 0 === t ? 0 : t),
                bottom: 8 + (void 0 === n ? 0 : n),
              },
              target: Q.review.excerpt ?? Q.region.text,
              body: Q.review.body,
              number: Q.number,
              onEscape: () => E(),
              onEdit: () => M(Q.region.id, Q.id),
              onDelete: () => {
                ;((0, ne.v$)(T, h, Q.id), E(Q.id))
              },
              onDismiss: () => E(Q.id),
            },
            Q.id,
          )
        })(),
        eo =
          Z &&
          null != f &&
          (0, i.jsxs)(i.Fragment, {
            children: [
              null != X &&
                (0, i.jsx)("span", {
                  className: "popcorn-paged-annotation-marker",
                  "data-testid": "image-text-comment-draft-marker",
                  style: nM(X, U),
                  children: (0, i.jsx)(t4, { number: q?.number ?? I.length + 1 }),
                }),
              (0, i.jsx)(
                nf,
                {
                  containerElement: y,
                  isPanReady: p.isPanReady,
                  surface: P,
                  onSurfaceChange: N,
                  style: (0, t9.G)({
                    bounds: { editorMinX: 8, editorMinY: 8, editorMaxX: U.width - 8, editorMaxY: U.height - 8 },
                    target: O,
                    rtl: ei,
                    toolbar: en,
                    createHeight: ee.contentHeight,
                    isEditing: null != L,
                  }),
                  selectedExcerpt: f.excerpt,
                  review: null == L ? void 0 : C.get(L),
                  onSave: (e, t) => {
                    let n = (0, ne.Qu)(T, h, L, { blockId: f.blockId, body: e, excerpt: t })
                    j(f.blockId, n)
                  },
                  onDelete: () => {
                    ;(null != L && (0, ne.v$)(T, h, L), E())
                  },
                  onClose: () => {
                    q ? j(q.region.id, q.id) : E()
                  },
                },
                JSON.stringify([f.blockId, L]),
              ),
            ],
          })
      return (
        m[17] !== er || m[18] !== c || m[19] !== el || m[20] !== ea || m[21] !== eo
          ? ((g = (0, i.jsxs)("div", {
              ref: er,
              className: "pointer-events-none absolute inset-0 z-20 overflow-clip",
              "data-image-text-review": !0,
              style: c,
              children: [el, ea, eo],
            })),
            (m[17] = er),
            (m[18] = c),
            (m[19] = el),
            (m[20] = ea),
            (m[21] = eo),
            (m[22] = g))
          : (g = m[22]),
        g
      )
    }
    function nj(e) {
      return e.stopPropagation()
    }
    function nM(e, t) {
      return { left: `${(e.left / t.width) * 100}%`, top: `${(e.top / t.height) * 100}%`, width: 30, height: 30 }
    }
    function nE(e, t, n) {
      let i = e.left + e.width
      return i <= 0 || e.left >= n.width || e.top + e.height <= 0 || e.top >= n.height
        ? null
        : (0, t8.U)({ left: i, top: e.top }, t, n)
    }
    function nT(e, t, n, i) {
      let r = (0, ti.Ap)([{ ...e, left: e.x, top: e.y }])
      if (null == r) return null
      let l = t.width / n.width,
        a = t.height / n.height
      return {
        left: (t.left + r.left * l) / i,
        top: (t.top + r.top * a) / i,
        width: (r.width * l) / i,
        height: (r.height * a) / i,
      }
    }
    var nS = n("zJRt"),
      nk = n("SAnh")
    function n_(e) {
      let t,
        n,
        l,
        a,
        o,
        d,
        u,
        g,
        m,
        f,
        v,
        y,
        b,
        j,
        M = (0, r.c)(49),
        {
          reviewKey: E,
          comments: T,
          selectedNoteId: S,
          onOpen: k,
          onEdit: _,
          onDeselectThread: C,
          onCloseList: I,
          onAddComment: A,
        } = e,
        z = (0, s.gh)(w.u),
        R = (0, K.A)()
      M[0] !== A
        ? ((t = null == A ? void 0 : { "data-popcorn-comment-create": !0, onClick: A }), (M[0] = A), (M[1] = t))
        : (t = M[1])
      let P = t
      M[2] !== C || M[3] !== E || M[4] !== z || M[5] !== S
        ? ((n = (e) => {
            ;((0, ne.v$)(z, E, e), S === e && C())
          }),
          (M[2] = C),
          (M[3] = E),
          (M[4] = z),
          (M[5] = S),
          (M[6] = n))
        : (n = M[6])
      let N = n
      if (
        (M[7] !== R ? ((l = R.formatMessage(nI.list)), (M[7] = R), (M[8] = l)) : (l = M[8]),
        M[9] !== R ? ((a = R.formatMessage(nI.list)), (M[9] = R), (M[10] = a)) : (a = M[10]),
        M[11] !== R ? ((o = R.formatMessage(nI.heading)), (M[11] = R), (M[12] = o)) : (o = M[12]),
        M[13] !== R ? ((d = R.formatMessage(nI.close)), (M[13] = R), (M[14] = d)) : (d = M[14]),
        M[15] !== P || M[16] !== I || M[17] !== o || M[18] !== d
          ? ((u = (0, i.jsx)(nk.w, { title: o, closeLabel: d, onClose: I, addCommentButtonProps: P })),
            (M[15] = P),
            (M[16] = I),
            (M[17] = o),
            (M[18] = d),
            (M[19] = u))
          : (u = M[19]),
        M[20] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, i.jsx)(p.VhP, {})), (m = (0, i.jsx)(c.A, { ...nI.empty })), (M[20] = g), (M[21] = m))
          : ((g = M[20]), (m = M[21])),
        M[22] !== P
          ? ((f =
              P &&
              (0, i.jsxs)(h.$, {
                ...P,
                color: "outline",
                size: "dialog",
                onMouseDown: nC,
                children: [
                  (0, i.jsx)(x.I, { asset: $.g }),
                  (0, i.jsx)(c.A, { id: "artifactComments.addCommentAction", defaultMessage: "Add comment" }),
                ],
              })),
            (M[22] = P),
            (M[23] = f))
          : (f = M[23]),
        M[24] !== T || M[25] !== R || M[26] !== _ || M[27] !== k || M[28] !== N || M[29] !== S)
      ) {
        let e
        ;(M[31] !== T.length || M[32] !== R || M[33] !== _ || M[34] !== k || M[35] !== N || M[36] !== S
          ? ((e = (e, t) => {
              let { id: n, review: r, region: l } = e,
                a = T.length - t,
                o = r.excerpt ?? l.text
              return {
                key: n,
                selected: n === S,
                content: (0, i.jsx)(nS.y, {
                  avatar: (0, i.jsx)("span", {
                    className: "block size-6",
                    "aria-hidden": !0,
                    children: (0, i.jsx)(t4, { number: a }),
                  }),
                  hasConnector: !1,
                  header: (0, i.jsx)("div", {
                    className: "flow-root text-base leading-5 before:float-end before:h-5 before:w-13",
                    children: (0, i.jsx)("span", {
                      dir: "auto",
                      className: "break-words whitespace-pre-wrap",
                      children: r.body,
                    }),
                  }),
                  children: (0, i.jsx)("div", {
                    className: "mt-0.5 flex min-w-0 items-baseline gap-1.5 text-xs text-tertiary",
                    children: (0, i.jsx)(te.E, {
                      dir: "auto",
                      animateOnGroupHover: !0,
                      className: "w-auto flex-initial",
                      children: o,
                    }),
                  }),
                }),
                label: R.formatMessage(nI.open, { target: o }),
                onOpen: () => k(l.id, n),
                actions: (0, i.jsx)(nl.B, { annotationNumber: a, onEdit: () => _(l.id, n), onRemove: () => N(n) }),
              }
            }),
            (M[31] = T.length),
            (M[32] = R),
            (M[33] = _),
            (M[34] = k),
            (M[35] = N),
            (M[36] = S),
            (M[37] = e))
          : (e = M[37]),
          (v = T.toReversed().map(e)),
          (M[24] = T),
          (M[25] = R),
          (M[26] = _),
          (M[27] = k),
          (M[28] = N),
          (M[29] = S),
          (M[30] = v))
      } else v = M[30]
      return (
        M[38] !== f || M[39] !== v
          ? ((y = (0, i.jsx)(e0, { emptyIcon: g, emptyLabel: m, emptyAction: f, rows: v })),
            (M[38] = f),
            (M[39] = v),
            (M[40] = y))
          : (y = M[40]),
        M[41] !== I || M[42] !== y || M[43] !== a || M[44] !== u
          ? ((b = (0, i.jsxs)(tj.D, { list: "comments", label: a, onClose: I, children: [u, y] })),
            (M[41] = I),
            (M[42] = y),
            (M[43] = a),
            (M[44] = u),
            (M[45] = b))
          : (b = M[45]),
        M[46] !== b || M[47] !== l
          ? ((j = (0, i.jsx)(tw.Io, {
              open: !0,
              size: "compact",
              className: "pointer-events-auto",
              label: l,
              children: b,
            })),
            (M[46] = b),
            (M[47] = l),
            (M[48] = j))
          : (j = M[48]),
        j
      )
    }
    function nC(e) {
      return e.preventDefault()
    }
    let nI = (0, Y.YK)({
      heading: { id: "artifactComments.heading", defaultMessage: "Comments" },
      close: { id: "artifactComments.close", defaultMessage: "Close comments" },
      empty: { id: "artifactComments.empty", defaultMessage: "No comments yet" },
      list: { id: "imageTextEditing.commentList", defaultMessage: "Text comments" },
      open: { id: "imageTextEditing.openComment", defaultMessage: "Open comment on {target}" },
    })
    var nA = n("C2lM")
    function nz(e) {
      var t, n, l, a, o, d, g, m, f, v
      let y,
        j,
        M,
        E,
        S,
        k,
        _,
        N,
        L,
        Y,
        V,
        ex,
        eM,
        eE,
        eT,
        eS,
        ek,
        e_,
        eC,
        eI,
        eA,
        ez,
        eR,
        eP,
        eN,
        eD,
        eL,
        e$,
        eB,
        eF,
        eK,
        eY,
        eW,
        eH,
        eq,
        eX,
        eG,
        eZ,
        eV,
        eQ,
        eJ,
        e0,
        e1,
        e2,
        e3,
        e7,
        e4,
        e6,
        e8,
        te,
        tn = (0, r.c)(163),
        ti = (0, s.gh)(w.u),
        {
          ref: tr,
          reviewKey: tl,
          propertiesPanelContainer: ta,
          source: to,
          rendering: ts,
          renderError: td,
          renderedPreview: tu,
          viewport: tc,
          sourcePreview: tg,
          preparing: th,
          reconnecting: tf,
          saving: tx,
          dirty: tp,
          onCancel: tv,
          onSave: ty,
          review: tw,
          error: tj,
          selectedId: tM,
          onSelect: tE,
          onChange: tk,
          onEndHistoryGroup: t_,
          canUndo: tI,
          canRedo: tA,
          onUndo: tR,
          onRedo: tP,
          onRetry: tL,
          renderToolbar: t$,
        } = e,
        tB = (0, K.A)(),
        tK = (0, W.dz)(),
        tY = (0, X.I)(),
        [tW, tH] = (0, u.useState)(null),
        tX = (0, u.useId)(),
        tG = tl ?? tX,
        tZ = "sending" === (0, s._U)(ne.J$, tG),
        tV = (0, u.useRef)(null),
        tQ = (0, u.useRef)(null),
        tJ = (0, u.useRef)(void 0)
      tn[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((y = (e) => tJ.current === e && ((tJ.current = void 0), !0)), (tn[0] = y))
        : (y = tn[0])
      let t0 = y,
        t2 = (0, u.useRef)(null)
      ;(tn[1] !== tM || tn[2] !== tW
        ? ((j = () => {
            null != tM && tV.current === tM && ((tV.current = null), nV(tW))
          }),
          (M = [tM, tW]),
          (tn[1] = tM),
          (tn[2] = tW),
          (tn[3] = j),
          (tn[4] = M))
        : ((j = tn[3]), (M = tn[4])),
        (0, u.useLayoutEffect)(j, M))
      let [t3, t7] = (0, u.useState)(null)
      tn[5] !== tX || tn[6] !== tG
        ? ((E = { reviewKey: tG, editorId: tX }), (tn[5] = tX), (tn[6] = tG), (tn[7] = E))
        : (E = tn[7])
      let t4 = (0, s._U)(ne.RH, E)
      tn[8] !== tX || tn[9] !== tG || tn[10] !== ti
        ? ((S = (e) => (0, ne.hd)(ti, tG, tX, e)), (tn[8] = tX), (tn[9] = tG), (tn[10] = ti), (tn[11] = S))
        : (S = tn[11])
      let t6 = S,
        t8 = (0, u.useRef)(null),
        t9 = (0, u.useRef)(null)
      tn[12] !== ta || tn[13] !== tW
        ? ((k = ta ?? tW?.closest("[data-image-text-stage]")?.parentElement),
          (tn[12] = ta),
          (tn[13] = tW),
          (tn[14] = k))
        : (k = tn[14])
      let nn = k,
        ni = (0, u.useRef)(null),
        nr = (0, u.useRef)(!1),
        nl = (0, u.useRef)(null),
        na = (0, u.useRef)(!1),
        no = (0, s._U)(ne.l7, tG),
        ns = "comments" === no || "edits" === no,
        {
          regions: nd,
          targets: nu,
          reference: nc,
          imageSize: ng,
          hasFonts: nm,
          noEditableText: nh,
        } = (function (e) {
          if (null == e)
            return { regions: [], targets: [], reference: void 0, imageSize: void 0, hasFonts: !1, noEditableText: !1 }
          let t = ep(e),
            n = (0, tT.XP)(e),
            i = e.assets.fonts.length > 0
          return {
            regions: t,
            targets: n,
            reference: e.snapshot.reference,
            imageSize: e.snapshot.content,
            hasFonts: i,
            noEditableText: !i && 0 === n.length,
          }
        })(to)
      tn[15] !== tM ? ((_ = (e) => e.id === tM), (tn[15] = tM), (tn[16] = _)) : (_ = tn[16])
      let nf = nd.find(_),
        nx = "properties" === no
      ;(tn[17] !== nx || tn[18] !== tW || tn[19] !== tc
        ? ((N = () => {
            if (!nx || !na.current) return
            let e = requestAnimationFrame(() => {
              ;((na.current = !1),
                null != tW &&
                  (function (e, t) {
                    let n = e.closest("[data-image-text-stage]")?.getBoundingClientRect(),
                      i = e.querySelector("[data-image-text-region][data-image-text-selected]")?.getBoundingClientRect()
                    if (null == n || null == i || n.width <= 0 || n.height <= 0 || null == t.adjustViewport) return
                    let r = e.querySelector("[data-image-text-formatting-strip]")?.getBoundingClientRect(),
                      l = (e, t, n, i) =>
                        e < n && t > i
                          ? 0
                          : t - e > i - n
                            ? e >= n
                              ? n - e
                              : i - t
                            : e < n
                              ? n - e
                              : Math.min(0, i - t),
                      a = l(
                        Math.min(i.left, r?.left ?? i.left),
                        Math.max(i.right, r?.right ?? i.right),
                        n.left + 8,
                        n.right - 8,
                      ),
                      o = l(
                        Math.min(i.top, r?.top ?? i.top),
                        Math.max(i.bottom, r?.bottom ?? i.bottom),
                        n.top + 8,
                        n.bottom - 8,
                      )
                    ;(0 !== a || 0 !== o) && t.adjustViewport(1, { x: a, y: o })
                  })(tW, tc))
            })
            return () => cancelAnimationFrame(e)
          }),
          (L = [nx, tc, tW]),
          (tn[17] = nx),
          (tn[18] = tW),
          (tn[19] = tc),
          (tn[20] = N),
          (tn[21] = L))
        : ((N = tn[20]), (L = tn[21])),
        (0, u.useLayoutEffect)(N, L),
        tn[22] !== t4 ? ((Y = t4 ?? {}), (tn[22] = t4), (tn[23] = Y)) : (Y = tn[23]))
      let { blockId: np, noteId: nv } = Y
      tn[24] !== t4 ? ((V = (0, nt.y)(t4)), (tn[24] = t4), (tn[25] = V)) : (V = tn[25])
      let ny = V,
        nb = (0, s._U)(ne.YY, tG)
      tn[26] !== ny || tn[27] !== np || tn[28] !== nb || tn[29] !== tM || tn[30] !== nv
        ? ((ex = np === tM && (ny || (null != nv && null != nb.get(nv)))),
          (tn[26] = ny),
          (tn[27] = np),
          (tn[28] = nb),
          (tn[29] = tM),
          (tn[30] = nv),
          (tn[31] = ex))
        : (ex = tn[31])
      let nj = ex,
        [nM, nE] = (0, u.useState)(!1),
        nT = (0, s._U)(ne.Zf, tG),
        [nS, nk] = (0, u.useState)(null),
        [nC, nI] = (0, u.useState)(null),
        [nz, nJ] = (0, u.useState)(null),
        n0 = (0, u.useRef)(null),
        n1 = (0, u.useRef)(0),
        n2 = (0, u.useRef)(null),
        n5 = (0, u.useRef)(null),
        n3 = (0, u.useRef)(null),
        n7 = (0, u.useRef)(null),
        [n4, n6] = (0, u.useState)(null)
      tn[32] === Symbol.for("react.memo_cache_sentinel")
        ? ((eM = () => {
            ;(n2.current?.removeAttribute("transform"), n5.current?.removeAttribute("transform"))
          }),
          (tn[32] = eM))
        : (eM = tn[32])
      let n8 = eM
      tn[33] === Symbol.for("react.memo_cache_sentinel")
        ? ((eE = () => {
            ;((n7.current = null), n8(), n6(null))
          }),
          (tn[33] = eE))
        : (eE = tn[33])
      let n9 = (0, T.K)(eE)
      ;(tn[34] !== n9 || tn[35] !== td || tn[36] !== tu || tn[37] !== ts || tn[38] !== tM || tn[39] !== to?.items
        ? ((eT = () => {
            let e = n7.current
            if (null == e) return
            let { drop: t } = e
            ;(tM === e.origin.id && null == td && (null == t || (to?.items === t.items && (ts || tu === t.preview)))) ||
              n9()
          }),
          (tn[34] = n9),
          (tn[35] = td),
          (tn[36] = tu),
          (tn[37] = ts),
          (tn[38] = tM),
          (tn[39] = to?.items),
          (tn[40] = eT))
        : (eT = tn[40]),
        tn[41] !== n9 || tn[42] !== td || tn[43] !== tu || tn[44] !== ts || tn[45] !== tM || tn[46] !== to
          ? ((eS = [to, tM, tu, ts, td, n9]),
            (tn[41] = n9),
            (tn[42] = td),
            (tn[43] = tu),
            (tn[44] = ts),
            (tn[45] = tM),
            (tn[46] = to),
            (tn[47] = eS))
          : (eS = tn[47]),
        (0, u.useLayoutEffect)(eT, eS),
        tn[48] === Symbol.for("react.memo_cache_sentinel")
          ? ((ek = () => () => {
              n7.current = null
            }),
            (e_ = []),
            (tn[48] = ek),
            (tn[49] = e_))
          : ((ek = tn[48]), (e_ = tn[49])),
        (0, u.useLayoutEffect)(ek, e_))
      let ie = (0, s._U)(ne.WM, tG),
        it = tp ? A(to) : [],
        ii = (0, tT._Y)(ie, nu),
        ir = ii.filter(nF).map(nB),
        il = (function (e, t) {
          let n = []
          for (let i of e) {
            let e = t.get(i.id)
            e?.remove || n.push({ target: i, change: e, frame: { ...i, ...e?.destination } })
          }
          return n
        })(nu, ie),
        ia = [...nd, ...il.map(n$)],
        io = (0, ne.VU)(nb, [...ia, ...ir]),
        { target: is, change: id } =
          il.find((e) => {
            let { target: t } = e
            return t.id === tM
          }) ?? {},
        [iu, ic] = (0, u.useState)(null),
        ig = ia.find((e) => e.id === tM),
        im = nx && null != nf,
        ih = "guides" === nT && null != nS && im,
        ix = nd.length < 64,
        ip = nm && ix
      tn[50] !== td ? ((eC = (0, er.di)(td)), (tn[50] = td), (tn[51] = eC)) : (eC = tn[51])
      let iv = eC,
        iy = nc?.document_id,
        [ib, iw] = (0, u.useState)(),
        ij = "painter" === nT && null != nC && nC.reference === nc && nx,
        {
          painted: iM,
          loadingDocument: iE,
          loading: iT,
          showLoadingAnimation: iS,
          showHistoryActions: ik,
        } = (function ({ renderedPreview: e, preparing: t, saving: n, error: i, renderError: r }, l) {
          let a = null != e,
            o = !n && null == i,
            s = !t && o && !a && null == r,
            d = t || s
          return {
            painted: a,
            loadingDocument: s,
            loading: d,
            showLoadingAnimation: d && o,
            showHistoryActions: !n && !d && !l,
          }
        })(e, nh),
        i_ = null != to && ik && null == tj,
        iC = i_ && !iv,
        iI = iC && !ih && !ij,
        iA = !tc.isInteracting && !tc.isPanReady,
        iz = null == ig,
        iR = iI && null != tW,
        iP = nx && null != ig,
        iN = iI && null != ig,
        iD = iN ? ig.id : void 0,
        iL = iC && iM && !ts && null == td && !tp && null == no && null == tM && ia.length > 0 && iy !== ib,
        i$ = () => iw(iy)
      ;(0, u.useLayoutEffect)(() => {
        if (null != iD)
          return () => {
            let e = ti.get(ne.sY, tG).get(tX)
            e?.blockId === iD && (0, ne.hd)(ti, tG, tX, null)
          }
      }, [ti, tG, tX, iD])
      let iB = iN && !nj && !nM,
        [iF, iU] = (0, u.useState)(null)
      tn[52] !== to ? ((eI = to ?? {}), (tn[52] = to), (tn[53] = eI)) : (eI = tn[53])
      let { snapshot: iO, items: iK, assets: iY } = eI,
        [iW, iH] = (0, u.useState)()
      ;((0, u.useEffect)(() => {
        if (!im || !iC || ih || nM || ts || null != td || null == tu || null == tM) return
        let e = requestAnimationFrame(() => {
          iH((0, er.KQ)(tu, tM))
        })
        return () => cancelAnimationFrame(e)
      }, [im, iC, ih, nM, ts, td, tu, tM]),
        (0, u.useLayoutEffect)(() => {
          if (!im || !iC || !iO || !iK || !iY || !tM) return
          let e = requestAnimationFrame(() =>
            iU({
              documentId: iO.reference.document_id,
              blockId: tM,
              guides: (function (e, t) {
                let { width: n, height: i } = e.snapshot.content
                try {
                  return eo(e, t).flatMap((e) =>
                    ["baseline", "upper_contour"].flatMap((t) => {
                      let r = e[t]
                      if (null == r) return []
                      let l = (0, er.rc)(r),
                        a = l.flatMap(({ command: e, values: t }, n) =>
                          "Q" === e || "C" === e
                            ? [
                                { command: "M", values: l[n - 1].values.slice(-2) },
                                { command: "L", values: t },
                              ]
                            : [],
                        )
                      return [
                        {
                          id: `${e.lineIndex ?? "block"}-${t}`,
                          kind: t,
                          lineIndex: e.lineIndex,
                          path: ed(l, n, i),
                          controlPath: ed(a, n, i),
                          points: es(l, n, i),
                        },
                      ]
                    }),
                  )
                } catch (e) {
                  if (!(e instanceof er.Zo)) throw e
                  return []
                }
              })({ snapshot: iO, items: iK, assets: iY }, tM),
            }),
          )
          return () => cancelAnimationFrame(e)
        }, [im, iC, iO, iK, iY, tM]))
      let iq =
          im && iC
            ? ((a = iF), (o = iy), (d = tM), null == a || a.documentId !== o || a.blockId !== d ? [] : a.guides)
            : [],
        iX = ih ? (iq.find((e) => e.id === nS) ?? iq[0]) : void 0,
        [iG] = (0, u.useState)(nL),
        iZ = 10 * tK,
        iV = tW ?? void 0,
        {
          refs: iQ,
          floatingStyles: iJ,
          isPositioned: i0,
          middlewareData: i1,
          placement: i2,
          update: i5,
        } = (0, D.we)({
          open: iB,
          placement: "top",
          middleware: [(0, D.cY)(iZ), (0, nA.p)(tW, iG, iZ), (0, D.BN)({ boundary: iV, padding: 8 }), (0, D.jD)()],
          whileElementsMounted: nD,
        }),
        { setReference: i3, setFloating: i7 } = iQ,
        i4 = i2.startsWith("bottom") ? "bottom" : "top",
        i6 = null != no ? iV : void 0
      tn[54] !== i4 || tn[55] !== i6
        ? ((eA = { align: "start", side: i4, collisionBoundary: i6 }), (tn[54] = i4), (tn[55] = i6), (tn[56] = eA))
        : (eA = tn[56])
      let i8 = eA,
        { x: i9, y: re, width: rt, height: rn, rotation: ri } = ig ?? {}
      ;((0, u.useLayoutEffect)(() => {
        iB && i5()
      }, [iB, i5, tc, i9, re, rt, rn, ri]),
        tn[57] !== td || tn[58] !== to
          ? ((ez = td ?? (null == to ? null : (0, er.e8)(to))), (tn[57] = td), (tn[58] = to), (tn[59] = ez))
          : (ez = tn[59]))
      let rr = ez,
        rl = ij ? nz : null,
        ra = rl?.error ?? rr,
        ro = iC ? nd.find((e) => e.id === (rl?.id ?? rr?.blockId)) : void 0
      tn[60] !== e
        ? ((eR = (function ({ review: e, dirty: t, onSave: n }) {
            return e?.hasRequests
              ? { sendsReview: !0, enabled: e.canSend, label: t ? nZ.saveAndSend : nZ.send, run: () => void e.onSend() }
              : { sendsReview: !1, enabled: t, label: nZ.save, run: n }
          })(e)),
          (tn[60] = e),
          (tn[61] = eR))
        : (eR = tn[61])
      let rs = eR,
        rd = (0, s._U)(!!i_ && (!!tp || !!rs.sendsReview) && ne._Y, tG),
        ru = ts || tZ,
        rc = i_ && rs.enabled && (!tp || iM) && !nM && !ru && !rd && null == rr,
        rg = (e, t, n) => {
          if (null == to || tx) return
          let i = (function (e, t, n) {
              let i = ep(e).find((e) => e.id === t.id),
                r = e.items.find((e) => e.id === t.id)
              if (null == i || null == r || !(0, I.gW)(r)) return e.items
              let { width: l, height: a } = e.snapshot.content,
                o = (e) => ({ x: e.x / l, y: e.y / a, width: e.width / l, height: e.height / a }),
                s = (0, ei.$C)(r),
                d = t.fontSize === i.fontSize ? s.size : t.fontSize
              if ("scale" === n) {
                let n = (0, er.fA)(r, o(t), t.width / i.width)
                return ((0, ei.pb)(n, t.fontSize), e.items.map((e) => (e === r ? n : e)))
              }
              if (t.text !== i.text) {
                let n = i.wrapText || t.text.split("\n").length !== i.text.split("\n").length
                return ev(e, r, t.text, d, (l) => eb(e, r, i, t, n, l))
              }
              let u = t.x !== i.x || t.y !== i.y,
                c = "rewrap" === n || t.width !== i.width || t.height !== i.height,
                g = !ey(t, i),
                m =
                  !u || c || g || t.color !== i.color || t.rotation !== i.rotation
                    ? eb(e, r, i, t, c || t.wrapText)
                    : (0, er.Cb)(e, t.id, { x: t.x - i.x, y: t.y - i.y })
              ;(u || c) && (m = { ...m, bbox: o(t) })
              let h = e.items.map((e) => (e === r ? m : e))
              if (c || (t.wrapText && g))
                try {
                  let n = (ef.some((e) => t[e] !== i[e]) ? er.hF : er.XP)(
                    { ...e, items: h },
                    e.assets.fonts,
                    t.id,
                    t.text,
                  )
                  null != n && ((m = { ...m, bbox: o(n) }), (h = e.items.map((e) => (e === r ? m : e))))
                } catch (e) {
                  if (!(e instanceof er.Zo)) throw e
                }
              return ((0, ei.pb)(m, d, c ? void 0 : s.origin), h)
            })(to, e, n),
            r = n7.current
          ;(null != r && n0.current?.previewsTranslation && (r.drop = { items: i, preview: tu }),
            tk(i, n0.current?.id ?? t))
        }
      tn[62] === Symbol.for("react.memo_cache_sentinel")
        ? ((eP = (e) => {
            let t = n7.current
            null != t &&
              ((t.transform = `translate(${e.x - t.origin.x} ${e.y - t.origin.y})`),
              n2.current?.setAttribute("transform", t.transform),
              n5.current?.setAttribute("transform", t.transform),
              n3.current?.setAttribute("transform", t.transform))
          }),
          (tn[62] = eP))
        : (eP = tn[62])
      let rm = eP,
        rh = (e) => {
          if (
            null != to &&
            null == n0.current &&
            (t_(),
            nE(!0),
            (n0.current = {
              items: to.items,
              id: `gesture-${(n1.current = n1.current + 1)}`,
              previewsTranslation: null != e,
            }),
            n9(),
            null != e)
          ) {
            let t = { origin: e, transform: "translate(0 0)" }
            ;((n7.current = t),
              (0, er.ti)(to, e.id).then((e) => {
                n7.current === t && n6(e)
              }, nN))
          }
        },
        rf = (e) => {
          let t = n7.current
          ;(n8(),
            e && null != n0.current && !n0.current.previewsTranslation && tk(n0.current.items, n0.current.id),
            (e || t?.drop == null) && n9(),
            (n0.current = null),
            nE(!1),
            t_())
        }
      tn[63] === Symbol.for("react.memo_cache_sentinel")
        ? ((eN = (e) => {
            ;((n3.current = e), null != e && null != n7.current && e.setAttribute("transform", n7.current.transform))
          }),
          (tn[63] = eN))
        : (eN = tn[63])
      let rx = eN,
        rp = (0, T.K)((e, t, n, i) => {
          if (null == to || null == nf || null == n0.current) return
          let r = e.points[t],
            l =
              1e-6 > Math.hypot(n - r.x, i - r.y)
                ? n0.current.items
                : (function (e, t, n, i, r, l) {
                    let { width: a, height: o } = e.snapshot.content
                    if (!Number.isFinite(r) || !Number.isFinite(l)) return e.items
                    try {
                      let s = eo(e, t).find((e) => e.lineIndex === n.lineIndex)
                      if (null == s) return e.items
                      let d = (0, er.rc)(s.baseline),
                        u = null == s.upper_contour ? null : (0, er.rc)(s.upper_contour),
                        c = "baseline" === n.kind ? d : u
                      if (null == c) return e.items
                      let g = es(c, a, o)[i]
                      if (
                        null == g ||
                        (null != u && (u.length !== d.length || d.some((e, t) => e.command !== u[t].command)))
                      )
                        return e.items
                      let m = r - g.x,
                        h = l - g.y
                      if ("upper_contour" === n.kind) {
                        let e = es(d, a, o)[i],
                          t = g.x - e.x,
                          n = g.y - e.y,
                          r = (m * t + h * n) / (t * t + n * n)
                        ;((m = r * t), (h = r * n))
                      }
                      if (!Number.isFinite(m + h) || 1e-6 > Math.hypot(m, h)) return e.items
                      let f = { x: m / a, y: h / o }
                      if (
                        (ea(d, g, "baseline" === n.kind ? f : null),
                        null != u && ea(u, g, f),
                        !(function (e, t) {
                          let n = e[0].values,
                            i = e[e.length - 1].values,
                            r = i[i.length - 2] - n[0],
                            l = i[i.length - 1] - n[1]
                          if (1e-8 >= Math.hypot(r, l)) return !1
                          if (null == t) return !0
                          let a = n[0] - t[0].values[0],
                            o = n[1] - t[0].values[1],
                            s = r * o - l * a
                          if (e.length > 65 || s <= Math.max(1e-12, Math.hypot(r, l) * Math.hypot(a, o) * 1e-5))
                            return !1
                          let d = 0
                          return e.slice(1).every(({ values: e }) => {
                            let t = ((e[e.length - 2] - n[0]) * o - (e[e.length - 1] - n[1]) * a) / s,
                              i = t > d + 1e-8 && t <= 1 + 1e-6
                            return ((d = t), i)
                          })
                        })(d, u))
                      )
                        return e.items
                      let x = ed(d),
                        p = null == u ? null : ed(u)
                      ;(0, er.vw)(x, p, a, o, s.fontSize)
                      let v = { ...s.implicit, baseline: x, upper_contour: p }
                      return e.items.map((e) => {
                        if (e.id !== t || !(0, I.gW)(e)) return e
                        let n = e.rendering
                        return {
                          ...e,
                          rendering:
                            null == s.lineIndex
                              ? { ...n, ...v }
                              : {
                                  ...n,
                                  line_layout: n.line_layout?.map((e, t) =>
                                    t === s.lineIndex && null != e ? { ...e, ...v } : e,
                                  ),
                                },
                        }
                      })
                    } catch (t) {
                      if (!(t instanceof er.Zo)) throw t
                      return e.items
                    }
                  })(to, nf.id, e, t, n, i)
          l !== to.items && tk(l, n0.current.id)
        })
      tn[64] !== i$ ||
      tn[65] !== ih ||
      tn[66] !== tG ||
      tn[67] !== tE ||
      tn[68] !== ti ||
      tn[69] !== tM ||
      tn[70] !== t6
        ? ((eD = (e) => {
            ;(i$(), e !== tM && (ic(null), ih && ti.set(ne.Zf, tG, null), nk(null), nJ(null)), t6(null), tE(e))
          }),
          (tn[64] = i$),
          (tn[65] = ih),
          (tn[66] = tG),
          (tn[67] = tE),
          (tn[68] = ti),
          (tn[69] = tM),
          (tn[70] = t6),
          (tn[71] = eD))
        : (eD = tn[71])
      let rv = eD,
        ry = (e) => {
          let t = ia.find((t) => t.id === e)
          if ((rv(t?.id ?? null), null == to || null == tW)) return
          let n = t ?? ir.find((t) => t.id === e)
          if (null != n) return void t5(tW, tc, n, to)
          let i = { ...to, items: to.snapshot.content.items },
            r = ep(i).find((t) => t.id === e)
          null != r && t5(tW, tc, r, i)
        }
      tn[72] !== tG || tn[73] !== ti
        ? ((eL = () => {
            ;(ti.set(ne.Zf, tG, null), nI(null), nJ(null))
          }),
          (tn[72] = tG),
          (tn[73] = ti),
          (tn[74] = eL))
        : (eL = tn[74])
      let rb = eL
      tn[75] !== ih || tn[76] !== tG || tn[77] !== ij || tn[78] !== ti || tn[79] !== rb
        ? ((e$ = (e) => {
            ;("properties" !== e && (ij ? rb() : ih && (ti.set(ne.Zf, tG, null), nk(null))), ti.set(ne.l7, tG, e))
          }),
          (tn[75] = ih),
          (tn[76] = tG),
          (tn[77] = ij),
          (tn[78] = ti),
          (tn[79] = rb),
          (tn[80] = e$))
        : (e$ = tn[80])
      let rw = e$
      ;(tn[81] !== t_ || tn[82] !== ij || tn[83] !== rv || tn[84] !== tM || tn[85] !== rb
        ? ((eB = () => ({ onClearSelection: () => null != tM && (ij && rb(), t_(), rv(null), !0) })),
          (tn[81] = t_),
          (tn[82] = ij),
          (tn[83] = rv),
          (tn[84] = tM),
          (tn[85] = rb),
          (tn[86] = eB))
        : (eB = tn[86]),
        (0, u.useImperativeHandle)(tr, eB),
        tn[87] !== tG || tn[88] !== t_ || tn[89] !== ti || tn[90] !== rv || tn[91] !== to
          ? ((eF = (e) => {
              let t
              if (null == to) return
              let n =
                null != (t = to.items.find((t) => t.id === e.id)) && (0, I.gW)(t)
                  ? {
                      reference: to.snapshot.reference,
                      sourceId: e.id,
                      rendering: { ...t.rendering, ...er.N$, align: e.alignment },
                    }
                  : null
              null != n && (t_(), rv(e.id), nk(null), nI(n), ti.set(ne.Zf, tG, "painter"), nJ(null))
            }),
            (tn[87] = tG),
            (tn[88] = t_),
            (tn[89] = ti),
            (tn[90] = rv),
            (tn[91] = to),
            (tn[92] = eF))
          : (eF = tn[92]))
      let rj = eF
      tn[93] !== tG || tn[94] !== ti
        ? ((eK = () => {
            ;((nr.current = !0), ti.set(ne.Zf, tG, null), nk(null))
          }),
          (tn[93] = tG),
          (tn[94] = ti),
          (tn[95] = eK))
        : (eK = tn[95])
      let rM = eK,
        rE = (e, t, n) => {
          var i, r
          let l
          if (ie.get(e)?.remove) return void ry(e)
          if (null == t && ny && np === e)
            return void tW
              ?.querySelector('[data-image-text-review] :is(textarea, [contenteditable="true"])')
              ?.focus({ preventScroll: !0 })
          let a = null == t ? (0, ne.Ig)(ti.get(ne.YY, tG), e) : void 0,
            o = t ?? a,
            s =
              null == o
                ? (function (e, t) {
                    let n = nU(e)
                    if (null != n)
                      return (
                        ((n.dataset.imageTextInputFor ?? nO(n)) === t &&
                          n.value.slice(n.selectionStart, n.selectionEnd).trim()) ||
                        void 0
                      )
                  })(tW, e)
                : void 0
          ;((np !== e || null == t) &&
            ((i = tW), (r = e), (t2.current = null != (l = nU(i)) && nO(l) === r ? l : null)),
            t_(),
            nk(null),
            rb(),
            tE(e),
            t6({ blockId: e, noteId: o, excerpt: s, mode: null == a ? n : "edit" }))
        },
        rT = () => {
          null != ig && rE(ig.id)
        },
        rS = (e, t) => {
          rE(e, t, "edit")
        }
      tn[96] !== nx || tn[97] !== rv || tn[98] !== rw
        ? ((eY = (e, t) => {
            ;((na.current = !nx), (nl.current = void 0 !== t && t ? "opened" : null), rv(e), rw("properties"))
          }),
          (tn[96] = nx),
          (tn[97] = rv),
          (tn[98] = rw),
          (tn[99] = eY))
        : (eY = tn[99])
      let rk = eY
      tn[100] !== tk || tn[101] !== t_ || tn[102] !== rv || tn[103] !== to
        ? ((eW = (e) => {
            null != to && (t_(), tk(to.items.filter((t) => t.id !== e)), rv(null))
          }),
          (tn[100] = tk),
          (tn[101] = t_),
          (tn[102] = rv),
          (tn[103] = to),
          (tn[104] = eW))
        : (eW = tn[104])
      let r_ = eW,
        rC = (e) => {
          if (null == to || !ix) return
          let t = (0, er.Cb)({ ...to, items: [e] }, e.id, { x: 12, y: 12 }),
            n = crypto.randomUUID()
          ;((tV.current = n), t_(), tk([...to.items, { ...t, id: n }]), rv(n))
        },
        rI = (e) => {
          iC &&
            (function (e, t, n, i, r, l) {
              let a,
                o = e.currentTarget.ownerDocument.activeElement === e.currentTarget ? e.currentTarget : e.target
              if (!(o instanceof Element)) return
              let s = o instanceof HTMLTextAreaElement && o.hasAttribute("data-image-text-input-for") ? o : null,
                d =
                  o === e.currentTarget ||
                  (null != o.closest("[data-image-text-surface]") &&
                    null == o.closest("input, textarea, button, [contenteditable=true]"))
              if (null == s && !d) return
              if ("paste" === e.type) {
                let i = e.clipboardData.getData(et)
                if (!i) return
                ;(e.preventDefault(), e.stopPropagation())
                let l = t.current
                if (l?.token !== i || l.reference !== n.snapshot.reference) return
                null != s && "text" === l.content.kind
                  ? en(s, l.content.text)
                  : d && "layer" === l.content.kind && r(l.content.layer)
                return
              }
              if (null != s) {
                if (s.selectionStart === s.selectionEnd) return
                a = { kind: "text", text: s.value.slice(s.selectionStart, s.selectionEnd) }
              } else {
                let e = n.items.find((e) => e.id === i)
                if (null == e || !(0, I.gW)(e)) return
                a = { kind: "layer", layer: e }
              }
              let u = crypto.randomUUID()
              ;(e.clipboardData.setData(et, u),
                e.preventDefault(),
                e.stopPropagation(),
                (t.current = { token: u, reference: n.snapshot.reference, content: a }),
                "cut" === e.type && (null != s ? en(s, "") : "layer" === a.kind && l(a.layer.id)))
            })(e, tQ, to, tM, rC, (e) => {
              ;(tW?.focus({ preventScroll: !0 }), r_(e))
            })
        }
      tn[105] !== t_ || tn[106] !== tR
        ? ((eH = () => {
            ;(t_(), tR())
          }),
          (tn[105] = t_),
          (tn[106] = tR),
          (tn[107] = eH))
        : (eH = tn[107])
      let rA = eH
      tn[108] !== t_ || tn[109] !== tP
        ? ((eq = () => {
            ;(t_(), tP())
          }),
          (tn[108] = t_),
          (tn[109] = tP),
          (tn[110] = eq))
        : (eq = tn[110])
      let rz = eq,
        rR = (0, T.K)((e) => {
          var t, n, i, r, l, a, o
          let s,
            d,
            u = iC
              ? ((t = e),
                (n = iy),
                (s = t.target),
                (t.ctrlKey || t.metaKey) &&
                !t.defaultPrevented &&
                !t.isComposing &&
                !t.repeat &&
                s instanceof Element &&
                null != n &&
                s.closest("[data-image-text-controls]")?.getAttribute("data-image-text-controls") === n
                  ? s
                  : null)
              : null
          if (null == u) return null
          let c = (t) => (0, Z.eg)(e, t)
          return rc && !rs.sendsReview && c("CmdOrCtrl+Enter")
            ? ty
            : null != t4
              ? null
              : tI && c("CmdOrCtrl+Z")
                ? rA
                : tA && ((i = e), (0, Z.eg)(i, "CmdOrCtrl+Shift+Z") || (!(0, b.Z)() && (0, Z.eg)(i, "Ctrl+Y")))
                  ? rz
                  : tW?.contains(u)
                    ? null != nf &&
                      iI &&
                      ix &&
                      ((r = e),
                      !u.closest("input, textarea, [contenteditable=true], [role=menu]") && (0, Z.eg)(r, "CmdOrCtrl+D"))
                      ? ((l = to),
                        (a = nf),
                        (o = rC),
                        null != (d = l.items.find((e) => e.id === a.id)) && (0, I.gW)(d) ? () => o(d) : null)
                      : null != ig && c("CmdOrCtrl+Alt+M")
                        ? rT
                        : null
                    : null
        })
      ;(tn[111] !== rR || tn[112] !== nn || tn[113] !== tW
        ? ((eX = () => {
            let e = [tW, t8.current, nn].filter(nP).map((e) => (0, G.Y)(e, (e) => null != rR(e)))
            return () => e.forEach(nR)
          }),
          (tn[111] = rR),
          (tn[112] = nn),
          (tn[113] = tW),
          (tn[114] = eX))
        : (eX = tn[114]),
        tn[115] !== rR || tn[116] !== nn || tn[117] !== t$ || tn[118] !== tW
          ? ((eG = [tW, nn, t$, rR]), (tn[115] = rR), (tn[116] = nn), (tn[117] = t$), (tn[118] = tW), (tn[119] = eG))
          : (eG = tn[119]),
        (0, u.useLayoutEffect)(eX, eG),
        tn[120] !== rv
          ? ((eZ = (e) => {
              ;(rv(e), ic(e))
            }),
            (tn[120] = rv),
            (tn[121] = eZ))
          : (eZ = tn[121]))
      let rP = eZ
      tn[122] !== ih || tn[123] !== i1 || tn[124] !== rw || tn[125] !== tW
        ? ((eV = () => {
            ;(rw(null),
              "opened" === nl.current && ni.current && !i1.hide?.referenceHidden
                ? ni.current.focus({ preventScroll: !0 })
                : "opened" === nl.current && ih
                  ? (nl.current = "restore")
                  : nV(tW))
          }),
          (tn[122] = ih),
          (tn[123] = i1),
          (tn[124] = rw),
          (tn[125] = tW),
          (tn[126] = eV))
        : (eV = tn[126])
      let rN = eV,
        rD = () => {
          let e = nf?.fontId ?? to?.assets.fonts[0]?.id
          if (null == to || null == e || !ix) return
          let t = (function (e, t, n, i) {
            let r = crypto.randomUUID(),
              { width: l, height: a } = e.snapshot.content,
              o = {
                id: r,
                kind: "text",
                text: i.formatMessage({ id: "imageTextEditing.newText", defaultMessage: "New text" }),
                bbox: { x: 0.2, y: 0.425, width: 0.6, height: 0.15 },
                rendering: {
                  mode: "editable",
                  font_id: n,
                  font_size: Math.max(1, Math.min(8192, Math.round(0.06 * Math.min(l, a)))),
                  color: t?.color ?? "#000000",
                  align: "left",
                  rotation: 0,
                },
              }
            return ((0, er.e8)({ ...e, items: [o] })?.code === "glyphs" && (o.text = ""), o)
          })(to, nf, e, tB)
          ;((tJ.current = t.id), tk([...to.items, t]), rk(t.id))
        }
      tn[127] !== rw || tn[128] !== tW
        ? ((eQ = () => {
            let e = t9.current ?? nQ(tW) ?? t8.current?.querySelector("[data-image-text-discard]")
            ;(rw(null), e?.focus({ preventScroll: !0 }))
          }),
          (tn[127] = rw),
          (tn[128] = tW),
          (tn[129] = eQ))
        : (eQ = tn[129])
      let rL = eQ
      tn[130] !== rL || tn[131] !== ih || tn[132] !== rM || tn[133] !== ns || tn[134] !== ij || tn[135] !== rb
        ? ((eJ = (e) =>
            "Escape" !== e.key || e.defaultPrevented || e.nativeEvent.isComposing
              ? null
              : ns && e.target instanceof Node && t8.current?.contains(e.target)
                ? rL
                : ih
                  ? rM
                  : ij
                    ? rb
                    : null),
          (tn[130] = rL),
          (tn[131] = ih),
          (tn[132] = rM),
          (tn[133] = ns),
          (tn[134] = ij),
          (tn[135] = rb),
          (tn[136] = eJ))
        : (eJ = tn[136])
      let r$ = eJ,
        rB = (e, t) => {
          if (!iC || 0 === t) return null
          let n = no === e
          return (0, i.jsx)(h.$, {
            ref: n ? t9 : void 0,
            color: "ghostSecondary",
            size: "toolbar",
            radius: "large",
            "aria-expanded": n,
            "data-state": n ? "open" : void 0,
            onClick: () => rw(n ? null : e),
            children:
              "edits" === e
                ? (0, i.jsx)(c.A, {
                    id: "imageTextEditing.toolbarEditCount",
                    defaultMessage: "{count, plural, one {# edit} other {# edits}}",
                    values: { count: t },
                  })
                : (0, i.jsx)(c.A, {
                    id: "imageSidePanel.commentCount",
                    defaultMessage: "{count, plural, one {# comment} other {# comments}}",
                    values: { count: t },
                  }),
          })
        }
      tn[137] !== tG || tn[138] !== ti
        ? ((e0 = (e, t) => (0, ne.F4)(ti, tG, e, t)), (tn[137] = tG), (tn[138] = ti), (tn[139] = e0))
        : (e0 = tn[139])
      let rF = e0,
        rU =
          null != to && ("edits" === no || iP)
            ? ((t = to.snapshot.content),
              (n = (e, t) =>
                tk(
                  null == t
                    ? P(to, "order" === e.kind ? null : e.id)
                    : (function (e, t, n) {
                        if ("order" === t.kind) return R(e, n.id)
                        let i = t.after,
                          r = z(t)
                        if (null == i || null == r || !n.canRevert) return e.items
                        if ("layer" === n.field) return P(e, t.id)
                        let l = "wording" === n.field
                        if (ej(n.field))
                          return ev(
                            e,
                            i,
                            l ? r.text : i.text,
                            (0, ei.$C)(l ? i : r).size,
                            (t) => ew(e, i, r, n.field, t),
                            r,
                          )
                        let a = ew(e, i, r, n.field)
                        return e.items.map((e) => (e.id === t.id ? a : e))
                      })(to, e, t),
                )),
              (l = iP ? ig.id : void 0),
              [
                ...ii
                  .filter((e) => null == l || e.region.id === l)
                  .map((e) => ({
                    key: `request:${e.region.id}`,
                    layerId: e.region.id,
                    target: e.region.text,
                    changes: tS(tB, e).map(({ field: t, text: n }) => ({
                      key: t,
                      text: n,
                      onRevert: () =>
                        rF(
                          e.region.id,
                          (function ({ region: e, change: t }, n) {
                            if ("remove" === n) return { ...t, remove: void 0 }
                            if ("wording" === n) return { ...t, replacementText: void 0 }
                            let { destination: i } = t
                            if (null == i) return t
                            let r = { ...i }
                            return (
                              "position" === n
                                ? ((r.x = e.x), (r.y = e.y))
                                : "size" === n
                                  ? ((r.width = e.width), (r.height = e.height))
                                  : (r.rotation = e.rotation),
                              { ...t, destination: (0, tT.FE)(e, r) ? void 0 : r }
                            )
                          })(e, t),
                        ),
                    })),
                    summary:
                      e.change.remove && (null != e.change.destination || null != e.change.replacementText)
                        ? tB.formatMessage({
                            id: "imageTextEditing.removalRequested",
                            defaultMessage: "Removal requested",
                          })
                        : void 0,
                    revertLabel: tC(tB, e.region.text),
                    onRevert: () => rF(e.region.id, {}),
                  })),
                ...it
                  .filter((e) => null == l || ("order" === e.kind ? e.positions.some((e) => e.id === l) : e.id === l))
                  .map((e) => {
                    let i = "order" === e.kind,
                      r = i
                        ? tB.formatMessage({ id: "imageTextEditing.editsLayerOrder", defaultMessage: "Layer order" })
                        : (e.before?.text ?? e.after?.text ?? "")
                    return {
                      key: i ? "order" : `text:${e.id}`,
                      layerId: e.id,
                      target: r,
                      changes: (function (e, t, n) {
                        var i, r, l, a
                        let o, s
                        if ("order" === t.kind)
                          return t.positions.map((t) => ({
                            id: t.id,
                            field: "stack",
                            text: e.formatMessage(ec.order, t),
                            canRevert: !0,
                          }))
                        let { after: d, id: u } = t
                        if (null == d)
                          return [{ id: u, field: "layer", text: e.formatMessage(ec.deleted), canRevert: !0 }]
                        let c = z(t),
                          g = null == t.before,
                          m = []
                        function h(e, t, n) {
                          m.push({ id: u, field: e, text: t, canRevert: null != c && n })
                        }
                        null != c &&
                          c.text !== d.text &&
                          h("wording", e.formatMessage(ec.wording, { text: d.text }), !0)
                        let f = d.bbox,
                          x = null != c && (em(c.bbox.x, f.x) || em(c.bbox.y, f.y))
                        ;(g || x) &&
                          h(
                            "position",
                            e.formatMessage(x ? ec.moved : ec.position, { x: f.x * n.width, y: f.y * n.height }),
                            x,
                          )
                        let p = null != c && (em(c.bbox.width, f.width) || em(c.bbox.height, f.height))
                        ;(g || p) &&
                          h(
                            "size",
                            e.formatMessage(ec.size, { width: f.width * n.width, height: f.height * n.height }),
                            p,
                          )
                        let { font_id: v, color: y, fill_gradient: b } = c?.rendering ?? {},
                          w = d.rendering,
                          j = v !== w.font_id
                        if (g || j) {
                          let t = n.fonts.find((e) => e.id === w.font_id)
                          h("font", e.formatMessage(ec.font, { name: t?.name ?? w.font_id }), j)
                        }
                        let M = y !== w.color || !C()(b ?? null, w.fill_gradient ?? null)
                        ;(g || M) &&
                          h(
                            "color",
                            ((i = e),
                            null == (r = w).fill_gradient
                              ? i.formatMessage(ec.color, { color: r.color })
                              : i.formatMessage(ec.gradient, {
                                  colors: i.formatList(r.fill_gradient.stops.map((e) => e.color)),
                                })),
                            M,
                          )
                        let E = (0, er.IR)(d, n.width, n.height),
                          T = null == c ? "left" : (0, er.IR)(c, n.width, n.height)
                        for (let [t, n, i, r] of ((E !== T || (g && "left" !== E)) &&
                          h("alignment", e.formatMessage(ec.alignment, { alignment: E }), E !== T),
                        (l = c),
                        (a = d),
                        (o = l?.rendering),
                        (s = a.rendering),
                        [
                          ["fontSize", null == l ? 0 : (0, ei.$C)(l).size, (0, ei.$C)(a).size, 0],
                          ["rotation", o?.rotation ?? 0, s.rotation, 0],
                          ["lineHeight", eg(o), eg(s), 1.2],
                          ...eu.map(([e, t, n]) => [e, o?.[t] ?? n, s[t] ?? n, n]),
                        ])) {
                          let l = em(n, i)
                          ;(l || (g && em(r, i))) && h(t, e.formatMessage(ec[t], { value: i }), l)
                        }
                        return (
                          null != c &&
                            (function (e, t) {
                              try {
                                let n = el((0, er.fA)(e, t.bbox).rendering).slice(0, 2 + 2 * t.text.split("\n").length),
                                  i = el(t.rendering)
                                return (n.length > i.length ? n : i).some((e, t) => !eh(n[t], i[t]))
                              } catch (e) {
                                if (!(e instanceof er.Zo)) throw e
                                return !0
                              }
                            })(c, d) &&
                            h("guides", e.formatMessage(ec.guides), !0),
                          0 === m.length && h("layer", e.formatMessage(ec.layout), !0),
                          m
                        )
                      })(tB, e, t)
                        .filter((e) => null == l || e.id === l)
                        .map((t) => ({
                          key: `${t.id}:${t.field}`,
                          text: t.text,
                          onRevert: t.canRevert ? () => n(e, t) : void 0,
                        })),
                      summary:
                        i || null != e.before
                          ? void 0
                          : tB.formatMessage({ id: "imageTextEditing.directTextAdded", defaultMessage: "Added text" }),
                      revertLabel: tC(tB, i ? null : r),
                      onRevert: () => n(e),
                    }
                  }),
              ])
            : [],
        rO = () => {
          null == is || tZ || (rF(is.id, { ...id, remove: !0 }), rv(null))
        },
        rK = iC ? no : null,
        rY =
          null == to
            ? null
            : (0, i.jsxs)(ee.V, {
                open: null != rK,
                stageElement: tW,
                toolbarRef: t8,
                children: [
                  "edits" === rK &&
                    (0, i.jsx)(tN, {
                      edits: rU,
                      disabled: ru,
                      invalidDraft: null != td,
                      selectedLayerId: tM,
                      onOpen: ry,
                      onClose: rL,
                    }),
                  "comments" === rK &&
                    (0, i.jsx)(n_, {
                      reviewKey: tG,
                      comments: io,
                      selectedNoteId: nv ?? null,
                      onOpen: rE,
                      onEdit: rS,
                      onDeselectThread: () => t6(null),
                      onCloseList: rL,
                      onAddComment: null == ig ? void 0 : rT,
                    }),
                  (null == rK || "properties" === rK) &&
                    (0, i.jsx)(t1, {
                      source: to,
                      selected: nf,
                      open: "properties" === rK,
                      onChange: rg,
                      editingGuides: ih,
                      onExitGuides: rM,
                      onCancelPainter: ij ? rb : void 0,
                      onStartPainter: null != nf && nd.length > 1 ? () => rj(nf) : void 0,
                      guideControls: (0, i.jsx)(e5, {
                        guides: iq,
                        active: iX,
                        editing: ih,
                        text: nf?.text ?? "",
                        onSelect: nk,
                        onStart: () => {
                          var e, t
                          let n,
                            i,
                            r =
                              ((e = tW),
                              (t = iq),
                              (i =
                                null != (n = nU(e)) ? n.value.slice(0, n.selectionStart).split("\n").length - 1 : null),
                              t.find((e) => "baseline" === e.kind && e.lineIndex === i) ?? t[0])
                          null != r && (rb(), t6(null), nk(r.id), ti.set(ne.Zf, tG, "guides"))
                        },
                        onDone: rM,
                        startButtonRef: (e) => {
                          null != e && nr.current && ((nr.current = !1), e.focus({ preventScroll: !0 }))
                        },
                      }),
                      onEditEnd: t_,
                      onComment: rT,
                      onAddText: ip ? rD : void 0,
                      target: is,
                      request: id,
                      sendingRequest: tZ,
                      onChangeRequest: rF,
                      editBlock:
                        iP &&
                        (0, i.jsx)(tz, {
                          groups: rU,
                          name: ig.text,
                          disabled: ru,
                          invalidDraft: null != td,
                          onRevert: () => {
                            if (null != is) rF(is.id, {})
                            else {
                              let e = ig.id,
                                t = P(to, e)
                              ;(tk(R({ ...to, items: t }, e)), t.some((t) => t.id === e) || rv(null))
                            }
                          },
                        }),
                      layerOrderControls:
                        im && (0, i.jsx)(tF, { items: to.items, id: nf.id, neighbors: iW, onChange: tk }),
                      takeNewTextFocus: t0,
                      onDeleteSelected: tZ
                        ? void 0
                        : () => {
                            null != nf ? r_(nf.id) : rO()
                          },
                      onClose: rN,
                    }),
                ],
              }),
        rW = iL ? i$ : void 0,
        rH = null == ng ? "" : `0 0 ${ng.width} ${ng.height}`,
        rq = null == n4 ? tu : null,
        rX = 0.3 * !tY
      tn[140] !== rX ? ((e1 = { duration: rX, ease: Q.Wu }), (tn[140] = rX), (tn[141] = e1)) : (e1 = tn[141])
      let rG = e1
      tn[142] !== r$ || tn[143] !== rR
        ? ((e2 = (e) => {
            let t = rR(e.nativeEvent) ?? r$(e)
            null != t && (e.preventDefault(), e.stopPropagation(), t())
          }),
          (tn[142] = r$),
          (tn[143] = rR),
          (tn[144] = e2))
        : (e2 = tn[144])
      let rZ = ik
          ? (0, i.jsxs)("div", {
              className: "flex min-w-0 flex-wrap items-center justify-center",
              children: [
                (0, i.jsx)(h.$, {
                  color: "ghost",
                  size: "imageToolbar",
                  disabled: !tI || !iC,
                  onClick: rA,
                  "aria-label": tB.formatMessage(nZ.undo),
                  children: (0, i.jsx)(p.O8y, {}),
                }),
                (0, i.jsx)(h.$, {
                  color: "ghost",
                  size: "imageToolbar",
                  disabled: !tA || !iC,
                  onClick: rz,
                  "aria-label": tB.formatMessage(nZ.redo),
                  children: (0, i.jsx)(p.trM, {}),
                }),
              ],
            })
          : (0, i.jsx)(F.P.span, {
              layout: !tY && "size",
              transition: rG,
              role: "status",
              className: "flex h-9 items-center px-2.5 text-sm text-secondary select-none",
              children: (0, i.jsx)(nW, {
                saving: tx,
                reconnecting: void 0 !== tf && tf,
                loadingDocument: iE,
                noEditableText: nh,
              }),
            }),
        rV =
          i_ &&
          (0, i.jsxs)("div", {
            className: "flex shrink-0 items-center gap-1 pe-1",
            "data-image-text-request": tG,
            children: [
              rB("edits", it.length + ii.length),
              rB("comments", io.length),
              (0, i.jsx)(h.$, {
                color: "ghost",
                size: "toolbar",
                radius: "large",
                "data-image-text-discard": !0,
                onClick: (e) => tv(e.currentTarget),
                children: (0, i.jsx)(c.A, { id: "imageTextEditing.cancel", defaultMessage: "Cancel" }),
              }),
              (0, i.jsx)(h.$, {
                size: "toolbar",
                radius: "large",
                disabled: !rc,
                onClick: rs.run,
                children: (0, i.jsx)(c.A, { ...rs.label }),
              }),
            ],
          })
      ;(tn[145] !== rZ || tn[146] !== rV
        ? ((e3 = (0, i.jsxs)(J.b, { variant: "embedded", children: [rZ, rV] })),
          (tn[145] = rZ),
          (tn[146] = rV),
          (tn[147] = e3))
        : (e3 = tn[147]),
        tn[148] !== tw
          ? ((e7 =
              tw?.errorMessage != null &&
              (0, i.jsx)("div", {
                role: "alert",
                className: "text-center text-sm text-danger",
                children: tw.errorMessage,
              })),
            (tn[148] = tw),
            (tn[149] = e7))
          : (e7 = tn[149]),
        tn[150] !== iy || tn[151] !== e3 || tn[152] !== e7
          ? ((e4 = (0, i.jsxs)("div", {
              ref: t8,
              className: "pointer-events-auto min-w-0",
              "data-image-text-controls": iy,
              children: [e3, e7],
            })),
            (tn[150] = iy),
            (tn[151] = e3),
            (tn[152] = e7),
            (tn[153] = e4))
          : (e4 = tn[153]),
        tn[154] !== t$ || tn[155] !== e4
          ? ((e6 = t$(e4)), (tn[154] = t$), (tn[155] = e4), (tn[156] = e6))
          : (e6 = tn[156]),
        tn[157] !== n4 || tn[158] !== tc.imageRect
          ? ((e8 = n4 && (0, i.jsx)(nq, { layers: n4, imageRect: tc.imageRect, inkRef: rx })),
            (tn[157] = n4),
            (tn[158] = tc.imageRect),
            (tn[159] = e8))
          : (e8 = tn[159]))
      let rQ =
          iS &&
          (0, i.jsx)(
            F.P.div,
            {
              className: "pointer-events-none absolute top-0 left-0 origin-top-left",
              style: {
                width: tc.fitImageRect.width,
                height: tc.fitImageRect.height,
                transform: `scale(${tc.fitImageRect.width > 0 ? tc.imageRect.width / tc.fitImageRect.width : 1})`,
              },
              exit: { opacity: 0 },
              transition: rG,
              children: (0, i.jsx)(tO, { preparing: th, previewSrc: tg }),
            },
            "text-loading",
          ),
        rJ =
          iL &&
          (0, i.jsx)(
            tU.A,
            {
              regions: ia,
              imageSize: to.snapshot.content,
              reducedMotion: tY,
              onFinish: (e) => {
                ;(i$(), tE(e))
              },
            },
            iy,
          )
      return (
        tn[160] !== rQ || tn[161] !== rJ
          ? ((te = (0, i.jsxs)(U.N, { initial: !1, mode: "wait", children: [rQ, rJ] })),
            (tn[160] = rQ),
            (tn[161] = rJ),
            (tn[162] = te))
          : (te = tn[162]),
        (0, i.jsxs)("div", {
          ref: tH,
          tabIndex: -1,
          role: "group",
          className: "@container pointer-events-none absolute inset-0 outline-none",
          onCopy: rI,
          onCut: rI,
          onPaste: rI,
          "data-image-text-controls": iy,
          "aria-busy": ts || iT,
          onPointerDownCapture: rW,
          onKeyDownCapture: rW,
          onKeyDown: e2,
          onWheel: nY,
          onTouchMove: nY,
          children: [
            e6,
            e8,
            iC && rq && (0, er.xV)(rq) && (0, i.jsx)(nX, { preview: rq, imageRect: tc.imageRect }),
            (0, i.jsxs)("div", {
              className: "pointer-events-auto absolute",
              style: tc.imageRect,
              "data-image-text-surface": !0,
              onPointerDown: (e) => {
                e.target === e.currentTarget && iI && (tW?.focus({ preventScroll: !0 }), rv(null))
              },
              children: [
                !iM &&
                  !iS &&
                  null != tg &&
                  (0, i.jsx)("img", {
                    alt: "",
                    className: "pointer-events-none absolute inset-0 h-full w-full",
                    src: tg,
                  }),
                to
                  ? (0, i.jsxs)(i.Fragment, {
                      children: [
                        rq && (0, i.jsx)(nH, { image: rq }),
                        ir.length > 0 &&
                          (0, i.jsx)("svg", {
                            "aria-hidden": !0,
                            "data-image-layer-removal-preview": !0,
                            className: "pointer-events-none absolute inset-0 h-full w-full",
                            viewBox: rH,
                            children: ir.map((e) =>
                              (0, i.jsx)(
                                tD.x,
                                { target: e, zoom: tc.imageRect.width / to.snapshot.content.width },
                                e.id,
                              ),
                            ),
                          }),
                        iC &&
                          (0, i.jsxs)("div", {
                            className: "pointer-events-none absolute inset-0 isolate",
                            children: [
                              iI &&
                                il.map((e) => {
                                  let { target: t, change: n } = e,
                                    r = t.id === tM,
                                    l = "preserved" === t.kind ? () => rP(t.id) : void 0
                                  return (0, i.jsx)(
                                    nK,
                                    {
                                      viewBox: rH,
                                      handles: r ? (0, i.jsx)("g", { ref: t7, tabIndex: -1 }) : void 0,
                                      onPointerDown: (e) => {
                                        e.target === e.currentTarget && rv(null)
                                      },
                                      children: (0, i.jsx)(tD.D, {
                                        target: t,
                                        selectionHost: t3,
                                        destination: n?.destination,
                                        imageSize: to.snapshot.content,
                                        displayWidth: tc.imageRect.width,
                                        backgroundUrl: to.assets.backgroundUrl,
                                        active: r,
                                        showHover: iz,
                                        canInteract: iA && !tZ,
                                        reference: r ? i3 : void 0,
                                        onSelect: () => rv(t.id),
                                        onKeyboardFocus: (e) => {
                                          null != tW &&
                                            t5(tW, tc, { ...t, ...e, rotation: e.rotation ?? t.rotation }, to)
                                        },
                                        onDeselect: () => rv(null),
                                        onEditText: l,
                                        onTransforming: nE,
                                        onDestination: (e) => rF(t.id, { ...n, destination: e }),
                                      }),
                                    },
                                    t.id,
                                  )
                                }),
                              !ih &&
                                (ij
                                  ? iA &&
                                    ((g = nd),
                                    (m = nC.sourceId),
                                    (f = rH),
                                    (v = (e) => {
                                      let t = nd.find((t) => t.id === e)
                                      if (null == to || null == t || !ij || e === nC.sourceId) return
                                      let n = (function (e, t, n) {
                                        let i = e.items.find((e) => e.id === t.id)
                                        if (
                                          n.reference !== e.snapshot.reference ||
                                          t.id === n.sourceId ||
                                          null == i ||
                                          !(0, I.gW)(i)
                                        )
                                          return { items: e.items }
                                        let r = { ...i, rendering: { ...n.rendering, rotation: i.rendering.rotation } },
                                          l = { ...e, items: [r] }
                                        try {
                                          let t = (0, er.hF)(l, e.assets.fonts, i.id, i.text, "both")
                                          if (null == t)
                                            return { items: e.items, error: new er.Zo("font", void 0, i.id) }
                                          let { width: n, height: a } = e.snapshot.content
                                          ;((r.bbox = {
                                            x: t.x / n,
                                            y: t.y / a,
                                            width: t.width / n,
                                            height: t.height / a,
                                          }),
                                            (r.rendering = (0, er.kN)(e, i, r)))
                                          let o = (0, er.e8)(l)
                                          if (null != o) return { items: e.items, error: o }
                                          if (C()(r, i)) return { items: e.items }
                                          return (
                                            (0, ei.pb)(r, r.rendering.font_size),
                                            { items: e.items.map((e) => (e === i ? r : e)) }
                                          )
                                        } catch (t) {
                                          if (t instanceof er.Zo) return { items: e.items, error: t }
                                          throw t
                                        }
                                      })(to, t, nC)
                                      ;(rv(e), null != n.error)
                                        ? nJ({ id: e, error: n.error })
                                        : (n.items !== to.items && (t_(), tk(n.items)), rb())
                                    }),
                                    g
                                      .filter((e) => e.id !== m)
                                      .map((e) =>
                                        (0, i.jsx)(
                                          nK,
                                          {
                                            viewBox: f,
                                            children: (0, i.jsx)(tq, { region: e, onApply: () => v(e.id) }),
                                          },
                                          e.id,
                                        ),
                                      ))
                                  : nd.map((e) => {
                                      let t = e.id === tM
                                      return (0, i.jsx)(
                                        nK,
                                        {
                                          viewBox: rH,
                                          handles: t
                                            ? (0, i.jsx)("g", { ref: n5, children: (0, i.jsx)("g", { ref: t7 }) })
                                            : void 0,
                                          children: (0, i.jsxs)("g", {
                                            ref: t ? n2 : void 0,
                                            "data-image-text-hover-label": iz ? e.text : void 0,
                                            children: [
                                              (0, i.jsx)("rect", {
                                                ref: t ? i3 : void 0,
                                                className: "pointer-events-none",
                                                x: e.x,
                                                y: e.y,
                                                width: e.width,
                                                height: e.height,
                                                transform: `rotate(${e.rotation} ${e.x + e.width / 2} ${e.y + e.height / 2})`,
                                                fill: "none",
                                                stroke: t ? B.l : "none",
                                                strokeWidth: 1.25,
                                                vectorEffect: "non-scaling-stroke",
                                              }),
                                              (0, i.jsx)(tm, {
                                                region: e,
                                                source: to,
                                                fonts: to.assets.fonts,
                                                imageSize: to.snapshot.content,
                                                displayWidth: tc.imageRect.width,
                                                active: t,
                                                handleHost: t3,
                                                showHover: iz,
                                                canInteract: iA,
                                                disabled: tx,
                                                onSelect: () => rv(e.id),
                                                onKeyboardFocus: () => {
                                                  null != tW && t5(tW, tc, e, to)
                                                },
                                                onDeselect: () => rv(null),
                                                onDelete: () => r_(e.id),
                                                onChange: (t, n) => rg(t, `text-${e.id}`, n),
                                                onTranslatePreview: null == rr ? rm : void 0,
                                                onMoveStart: rh,
                                                onMoveEnd: rf,
                                                onUndo: tR,
                                                onRedo: tP,
                                                onEditEnd: t_,
                                              }),
                                            ],
                                          }),
                                        },
                                        e.id,
                                      )
                                    })),
                              (0, i.jsx)("svg", {
                                className: "pointer-events-none absolute inset-0 h-full w-full overflow-visible",
                                viewBox: rH,
                                children:
                                  ih &&
                                  null != iX &&
                                  iA &&
                                  (0, i.jsx)(
                                    e9,
                                    {
                                      guides: iq,
                                      activeGuideId: iX.id,
                                      region: nf,
                                      imageSize: to.snapshot.content,
                                      displayWidth: tc.imageRect.width,
                                      onStart: rh,
                                      onEnd: rf,
                                      onMove: rp,
                                    },
                                    nf.id,
                                  ),
                              }),
                            ],
                          }),
                      ],
                    })
                  : null,
                te,
                (null != tj || (null != rr && null == ro)) &&
                  (0, i.jsxs)("div", {
                    role: "alert",
                    className:
                      "absolute inset-x-0 bottom-0 flex flex-col items-center gap-2 bg-surface/95 p-4 text-sm text-default",
                    children: [
                      tj ?? (0, i.jsx)(nG, { error: rr }),
                      iv &&
                        tL &&
                        (0, i.jsx)(h.$, {
                          color: "secondary",
                          onClick: tL,
                          children: (0, i.jsx)(c.A, {
                            id: "imageTextEditing.retryLoading",
                            defaultMessage: "Retry loading",
                          }),
                        }),
                    ],
                  }),
              ],
            }),
            iR && iz && iA && (0, i.jsx)(tt, { stage: tW }),
            iR &&
              (0, i.jsx)(
                nw,
                {
                  reviewKey: tG,
                  selection: np === iD ? t4 : null,
                  regions: ia,
                  viewport: tc,
                  imageSize: to.snapshot.content,
                  containerElement: tW,
                  toolbarRef: t8,
                  onOpen: rE,
                  onEdit: rS,
                  onClose: (e) => {
                    if (null != e) {
                      let t = ti.get(ne.sY, tG).get(tX)
                      t?.noteId === e && "edit" !== t.mode && t6(null)
                      return
                    }
                    t6(null)
                    let t = t2.current
                    ;((t2.current = null), t?.isConnected) ? t.focus({ preventScroll: !0 }) : nV(tW)
                  },
                },
                tG,
              ),
            iC &&
              !nx &&
              0 === nd.length &&
              nm &&
              (0, i.jsx)("div", {
                className:
                  0 === nu.length
                    ? "pointer-events-none absolute inset-0 grid place-items-center"
                    : "pointer-events-none absolute inset-x-0 top-2 flex justify-center",
                children: (0, i.jsx)(h.$, {
                  className: "pointer-events-auto",
                  size: "medium",
                  radius: "full",
                  color: "secondary",
                  onClick: rD,
                  children: (0, i.jsx)(c.A, { id: "imageTextEditing.add", defaultMessage: "Add text" }),
                }),
              }),
            null != ra &&
              null != ro &&
              null != to &&
              (0, i.jsx)("div", {
                className:
                  "pointer-events-none absolute z-20 max-w-60 rounded-lg bg-surface-elevated px-2 py-1 text-sm text-danger shadow-md",
                role: "alert",
                style: {
                  left: `clamp(8px, ${tc.imageRect.left + (ro.x * tc.imageRect.width) / to.snapshot.content.width}px, calc(100% - 15rem))`,
                  top: `clamp(8px, ${tc.imageRect.top + ((ro.y + ro.height) * tc.imageRect.height) / to.snapshot.content.height + 6}px, calc(100% - 3rem))`,
                },
                children: (0, i.jsx)(nG, { error: ra }),
              }),
            iB &&
              (0, i.jsx)("div", {
                ref: i7,
                "data-image-text-formatting-strip": !0,
                className: "z-10 w-max max-w-[calc(100%-1rem)] text-default",
                "data-annotation-control": !0,
                role: "group",
                "aria-label": tB.formatMessage(null == is ? nZ.textProperties : nZ.layerActions),
                style: { ...iJ, visibility: i0 && !i1.hide?.referenceHidden ? void 0 : "hidden" },
                children: (0, i.jsx)("div", {
                  style: { zoom: tK },
                  children: (0, i.jsx)(eU, {
                    children: (0, i.jsx)(q.iU, {
                      variant: "formatting",
                      children: (0, i.jsxs)("div", {
                        className: "flex max-w-full min-w-0 items-center gap-0.5",
                        children: [
                          null != is
                            ? (0, i.jsx)(
                                tb.gK,
                                {
                                  menuPlacement: i8,
                                  target: is,
                                  change: id,
                                  editing: iu === is.id,
                                  onEdit: (e) => ic(e ? is.id : null),
                                  onChange: (e) => rF(is.id, e),
                                },
                                is.id,
                              )
                            : nf &&
                              (0, i.jsx)("div", {
                                className: "flex min-w-0 items-center gap-0.5 overflow-x-auto",
                                children: (0, i.jsx)(eO, { menuPlacement: i8, source: to, selected: nf, onChange: rg }),
                              }),
                          (0, i.jsx)(H.P, {
                            color: "ghostActive",
                            size: "formatToolbarIcon",
                            "aria-label": tB.formatMessage(nZ.comment),
                            onClick: rT,
                            children: (0, i.jsx)(x.I, { asset: $.g }),
                          }),
                          null != is &&
                            (0, i.jsx)(H.P, {
                              color: "ghostActive",
                              size: "formatToolbarIcon",
                              "aria-label": tB.formatMessage({
                                id: "imageTextEditing.deleteLayerRequest",
                                defaultMessage: "Request deletion",
                              }),
                              disabled: tZ,
                              onClick: rO,
                              children: (0, i.jsx)(p.cSG, {}),
                            }),
                          (0, i.jsx)("div", {
                            "aria-hidden": !0,
                            className: "mx-0.5 h-5 w-px shrink-0 bg-border-subtle",
                          }),
                          (0, i.jsx)(H.P, {
                            ref: (e) => {
                              ;((ni.current = e),
                                null != e &&
                                  i0 &&
                                  "restore" === nl.current &&
                                  ((nl.current = null),
                                  i1.hide?.referenceHidden ? nV(tW) : e.focus({ preventScroll: !0 })))
                            },
                            "aria-expanded": nx,
                            color: "ghostActive",
                            size: "formatToolbarIcon",
                            "aria-label": tB.formatMessage(nZ.moreFormatting),
                            onClick: () => (nx ? rN() : rk(ig.id, !0)),
                            children: (0, i.jsx)(p.l0Y, {}),
                          }),
                        ],
                      }),
                    }),
                  }),
                }),
              }),
            null != nn
              ? (0, O.createPortal)(rY, nn)
              : (0, i.jsx)("div", {
                  className: "pointer-events-none absolute inset-0 grid min-h-0 justify-items-end overflow-clip",
                  children: rY,
                }),
          ],
        })
      )
    }
    function nR(e) {
      return e()
    }
    function nP(e) {
      return null != e
    }
    function nN() {}
    function nD(e, t, n) {
      return (0, L.ll)(e, t, n, { layoutShift: !1 })
    }
    function nL() {
      return new WeakMap()
    }
    function n$(e) {
      let { frame: t } = e
      return t
    }
    function nB(e) {
      return e.region
    }
    function nF(e) {
      return e.change.remove
    }
    function nU(e) {
      let t = e?.ownerDocument.activeElement
      return t instanceof HTMLTextAreaElement ? t : null
    }
    function nO(e) {
      return e.closest("[data-image-text-region]")?.getAttribute("data-image-text-region")
    }
    function nK(e) {
      let t,
        n,
        l,
        a = (0, r.c)(10),
        { viewBox: o, children: s, handles: d, onPointerDown: u } = e
      return (
        a[0] !== s || a[1] !== u || a[2] !== o
          ? ((t = (0, i.jsx)("svg", {
              className: "pointer-events-none absolute inset-0 h-full w-full overflow-visible",
              viewBox: o,
              onPointerDown: u,
              children: s,
            })),
            (a[0] = s),
            (a[1] = u),
            (a[2] = o),
            (a[3] = t))
          : (t = a[3]),
        a[4] !== d || a[5] !== o
          ? ((n =
              d &&
              (0, i.jsx)("svg", {
                className: "pointer-events-none absolute inset-0 z-1 h-full w-full overflow-visible",
                viewBox: o,
                children: d,
              })),
            (a[4] = d),
            (a[5] = o),
            (a[6] = n))
          : (n = a[6]),
        a[7] !== t || a[8] !== n
          ? ((l = (0, i.jsxs)(i.Fragment, { children: [t, n] })), (a[7] = t), (a[8] = n), (a[9] = l))
          : (l = a[9]),
        l
      )
    }
    function nY(e) {
      e.target instanceof Element &&
        null != e.target.closest('[role="menu"], [data-slot="popover-content"]') &&
        e.stopPropagation()
    }
    function nW(e) {
      let t,
        n = (0, r.c)(5),
        { saving: l, reconnecting: a, loadingDocument: o, noEditableText: s } = e
      if (a) {
        let e
        return (
          n[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(c.A, { id: "imageTextEditing.reconnecting", defaultMessage: "Reconnecting\u2026" })),
              (n[0] = e))
            : (e = n[0]),
          e
        )
      }
      if (l) {
        let e
        return (
          n[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(c.A, { id: "imageTextEditing.saving", defaultMessage: "Saving image" })), (n[1] = e))
            : (e = n[1]),
          e
        )
      }
      if (s) {
        let e
        return (
          n[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(c.A, {
                id: "imageTextEditing.noEditableText",
                defaultMessage: "No editable text found",
              })),
              (n[2] = e))
            : (e = n[2]),
          e
        )
      }
      return (
        n[3] !== o
          ? ((t = (0, i.jsx)("span", {
              className: "loading-shimmer-pure-text loading-shimmer-working motion-reduce:animate-none",
              children: o
                ? (0, i.jsx)(c.A, { id: "imageTextEditing.loadingDocument", defaultMessage: "Loading layers\u2026" })
                : (0, i.jsx)(c.A, { id: "imageTextEditing.preparing", defaultMessage: "Preparing layers\u2026" }),
            })),
            (n[3] = o),
            (n[4] = t))
          : (t = n[4]),
        t
      )
    }
    function nH(e) {
      let t,
        n,
        l,
        a = (0, r.c)(7),
        { image: o, thumbnail: s } = e,
        d = void 0 !== s && s,
        c = (0, u.useRef)(null)
      ;(a[0] !== o || a[1] !== d
        ? ((t = () => {
            let e = c.current?.getContext("2d")
            if (null != e)
              if (((e.globalCompositeOperation = "copy"), d)) {
                let t = Math.min(o.width, o.height)
                e.drawImage(o, (o.width - t) / 2, (o.height - t) / 2, t, t, 0, 0, e.canvas.width, e.canvas.height)
              } else e.drawImage(o, 0, 0)
          }),
          (n = [o, d]),
          (a[0] = o),
          (a[1] = d),
          (a[2] = t),
          (a[3] = n))
        : ((t = a[2]), (n = a[3])),
        (0, u.useLayoutEffect)(t, n))
      let g = d ? 144 : o.width,
        m = d ? 144 : o.height
      return (
        a[4] !== g || a[5] !== m
          ? ((l = (0, i.jsx)("canvas", {
              ref: c,
              "aria-hidden": !0,
              width: g,
              height: m,
              className: "pointer-events-none absolute inset-0 h-full w-full",
            })),
            (a[4] = g),
            (a[5] = m),
            (a[6] = l))
          : (l = a[6]),
        l
      )
    }
    function nq(e) {
      let t,
        n,
        l,
        a,
        o,
        s,
        d,
        u = (0, r.c)(23),
        { layers: c, imageRect: g, inkRef: m } = e,
        { base: h, ink: f, foreground: x } = c
      return (
        u[0] !== h || u[1] !== g
          ? ((t = (0, er.xV)(h) && (0, i.jsx)(nX, { preview: h, imageRect: g })), (u[0] = h), (u[1] = g), (u[2] = t))
          : (t = u[2]),
        u[3] !== h ? ((n = (0, i.jsx)(nH, { image: h })), (u[3] = h), (u[4] = n)) : (n = u[4]),
        u[5] !== h || u[6] !== f || u[7] !== m
          ? ((l =
              f &&
              (0, i.jsx)("svg", {
                className: "absolute inset-0 h-full w-full overflow-visible",
                viewBox: `0 0 ${h.width} ${h.height}`,
                children: (0, i.jsx)("g", {
                  ref: m,
                  children: (0, i.jsx)("foreignObject", {
                    x: f.left,
                    y: f.top,
                    width: f.width,
                    height: f.height,
                    children: (0, i.jsx)(nH, { image: f.canvas }),
                  }),
                }),
              })),
            (u[5] = h),
            (u[6] = f),
            (u[7] = m),
            (u[8] = l))
          : (l = u[8]),
        u[9] !== x ? ((a = x && (0, i.jsx)(nH, { image: x })), (u[9] = x), (u[10] = a)) : (a = u[10]),
        u[11] !== g || u[12] !== n || u[13] !== l || u[14] !== a
          ? ((o = (0, i.jsxs)("div", { className: "pointer-events-none absolute", style: g, children: [n, l, a] })),
            (u[11] = g),
            (u[12] = n),
            (u[13] = l),
            (u[14] = a),
            (u[15] = o))
          : (o = u[15]),
        u[16] !== x || u[17] !== g
          ? ((s = x && (0, er.xV)(x) && (0, i.jsx)(nX, { preview: x, imageRect: g })),
            (u[16] = x),
            (u[17] = g),
            (u[18] = s))
          : (s = u[18]),
        u[19] !== t || u[20] !== o || u[21] !== s
          ? ((d = (0, i.jsxs)(i.Fragment, { children: [t, o, s] })), (u[19] = t), (u[20] = o), (u[21] = s), (u[22] = d))
          : (d = u[22]),
        d
      )
    }
    function nX(e) {
      let t,
        n,
        l,
        a,
        o = (0, r.c)(12),
        { preview: s, imageRect: d } = e,
        c = (0, u.useRef)(null),
        [g, m] = (0, V.Xl)(),
        { width: h, height: f } = m,
        { left: x, top: p, width: v, height: y } = d
      return (
        o[0] !== f || o[1] !== y || o[2] !== v || o[3] !== x || o[4] !== s || o[5] !== p || o[6] !== h
          ? ((t = () => {
              null != c.current &&
                null != h &&
                null != f &&
                (0, er.eB)(
                  s,
                  c.current,
                  { left: x, top: p, width: v, height: y },
                  { width: h, height: f },
                  c.current.ownerDocument.defaultView?.devicePixelRatio ?? 1,
                )
            }),
            (n = [s, x, p, v, y, h, f]),
            (o[0] = f),
            (o[1] = y),
            (o[2] = v),
            (o[3] = x),
            (o[4] = s),
            (o[5] = p),
            (o[6] = h),
            (o[7] = t),
            (o[8] = n))
          : ((t = o[7]), (n = o[8])),
        (0, u.useLayoutEffect)(t, n),
        o[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, i.jsx)("canvas", { ref: c, "aria-hidden": !0, className: "block h-full w-full" })), (o[9] = l))
          : (l = o[9]),
        o[10] !== g
          ? ((a = (0, i.jsx)("div", { ref: g, className: "pointer-events-none absolute inset-0", children: l })),
            (o[10] = g),
            (o[11] = a))
          : (a = o[11]),
        a
      )
    }
    function nG(e) {
      let t,
        n = (0, r.c)(4),
        { error: l } = e
      if (null == l) return null
      if ("glyphs" === l.code) {
        let e
        return (
          n[0] !== l.detail
            ? ((e = (0, i.jsx)(c.A, {
                id: "imageTextEditing.unsupportedCharacters",
                defaultMessage: "This font cannot render {characters}. Change the text or choose another font",
                values: { characters: l.detail },
              })),
              (n[0] = l.detail),
              (n[1] = e))
            : (e = n[1]),
          e
        )
      }
      if ("geometry" === l.code || "size" === l.code) {
        let e
        return (
          n[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(c.A, {
                id: "imageTextEditing.invalidGeometry",
                defaultMessage: "This text does not fit inside the image. Move it, widen its box, or reduce its size",
              })),
              (n[2] = e))
            : (e = n[2]),
          e
        )
      }
      return (
        n[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, i.jsx)(c.A, {
              id: "imageTextEditing.renderFailed",
              defaultMessage: "This image could not be rendered. Retry loading before editing",
            })),
            (n[3] = t))
          : (t = n[3]),
        t
      )
    }
    let nZ = (0, Y.YK)({
      save: { id: "imageTextEditing.save", defaultMessage: "Save" },
      send: { id: "composer.submitButtonTooltip.send", defaultMessage: "Send" },
      saveAndSend: { id: "imageTextEditing.saveAndSend", defaultMessage: "Save and Send" },
      layerActions: { id: "imageTextEditing.layer.actions", defaultMessage: "Layer actions" },
      comment: { id: "imageTextEditing.addComment", defaultMessage: "Add comment" },
      moreFormatting: { id: "imageTextEditing.openLayerProperties", defaultMessage: "Layer Properties" },
      textProperties: { id: "imageTextEditing.toggleProperties", defaultMessage: "Text properties" },
      undo: { id: "imageTextEditing.undo", defaultMessage: "Undo" },
      redo: { id: "imageTextEditing.redo", defaultMessage: "Redo" },
    })
    function nV(e) {
      nQ(e)?.focus({ preventScroll: !0 })
    }
    function nQ(e) {
      return e?.querySelector("[data-image-text-region][data-image-text-selected]")
    }
    var nJ = n("aa4G"),
      n0 = n("d5r0"),
      n1 = n("f5OC")
    function n2(e) {
      let t,
        n,
        l,
        a = (0, r.c)(8),
        { ownerId: o } = e,
        d = (0, s.gh)(w.u),
        c = (0, u.useRef)("")
      ;(a[0] !== o || a[1] !== d
        ? ((t = (e) => {
            let { currentLocation: t, nextLocation: n } = e
            if (t.pathname === n.pathname) return !1
            let i = d.get(n0.S_).find((e) => {
              let { owners: t } = e
              return n5(t, n.pathname)
            })
            return ((c.current = n.pathname), i?.owners[0]?.id === o)
          }),
          (a[0] = o),
          (a[1] = d),
          (a[2] = t))
        : (t = a[2]),
        a[3] !== d
          ? ((n = () => {
              for (let { operationId: e, owners: t } of d.get(n0.S_)) n5(t, c.current) && (0, n1.oK)(d, e)
            }),
            (a[3] = d),
            (a[4] = n))
          : (n = a[4]))
      let g = (0, nJ.e)(t, 0, n)
      return "blocked" !== g.state
        ? null
        : (a[5] !== g.proceed || a[6] !== g.reset
            ? ((l = (0, i.jsx)(S.Z, { kind: "discardTextEdits", onCancel: g.reset, onConfirm: g.proceed })),
              (a[5] = g.proceed),
              (a[6] = g.reset),
              (a[7] = l))
            : (l = a[7]),
          l)
    }
    function n5(e, t) {
      return e.every((e) => e.pathname !== t)
    }
    var n3 = n("XuaP")
    function n7(e, t, n) {
      e.save()
      try {
        if (
          (e.translate(n.x + n.width / 2, n.y + n.height / 2),
          e.rotate(((n.rotation ?? 0) * Math.PI) / 180),
          e.scale(n.width / t.width, n.height / t.height),
          e.translate(-t.x - t.width / 2, -t.y - t.height / 2),
          null != t.rasterMask)
        ) {
          let { canvas: n, left: i, top: r } = t.rasterMask
          e.drawImage(n, i, r)
          return
        }
        if (null != t.contour && "u" > typeof Path2D)
          try {
            e.fill(new Path2D(t.contour), "evenodd")
            return
          } catch {}
        e.fillRect(t.x, t.y, t.width, t.height)
      } finally {
        e.restore()
      }
    }
    function n4(e) {
      let t,
        n,
        i = (0, r.c)(10),
        { reviewKey: l, presentation$: a, children: o, prepareInput: d, onSubmitImageEdit: u } = e,
        c = (0, s.gh)(w.u),
        g = (0, K.A)(),
        m = (0, T.K)(d)
      i[0] !== g || i[1] !== u || i[2] !== m || i[3] !== a || i[4] !== l || i[5] !== c
        ? ((t = (0, s.un)(w.u, (e) => {
            let { get: t } = e
            return (function (
              e,
              t,
              n,
              i,
              { hasDirectEdits: r = !1, disabled: l = !1, regions: a, imageSize: o },
              { prepareInput: s, onSubmitImageEdit: d },
            ) {
              let u = t(ne.YY, i),
                c = t(ne.WM, i),
                g = t(ne.J$, i),
                m = t(ne._Y, i),
                h = (0, ne.VU)(u, a),
                f = (0, tT._Y)(c, a)
              return {
                hasRequests: t(ne.oC, i) || h.length > 0 || f.length > 0,
                canSend: !l && !m && null != d && "sending" !== g,
                errorMessage: "failed" === g ? n.formatMessage(n6.failed) : null,
                onSend: async () => {
                  if (e.get(ne._Y, i) || l || null == d || "sending" === e.get(ne.J$, i)) return !1
                  let t = (0, ne.VU)(e.get(ne.YY, i), a),
                    u = (0, tT._Y)(e.get(ne.WM, i), a),
                    c = e.get(ne.oC, i)
                  if (!c && !t.length && !u.length) return !1
                  let g = (0, n3.Ki)({
                      imageCommentGroups:
                        0 === t.length
                          ? []
                          : [
                              {
                                imageNumber: 1,
                                comments: t.map(({ id: e, review: t, region: i }) => {
                                  let r = null == t.excerpt ? n6.target : n6.excerptTarget
                                  return {
                                    id: e,
                                    x: (i.x + i.width / 2) / o.width,
                                    y: (i.y + i.height / 2) / o.height,
                                    text: n.formatMessage("object" === i.kind ? n6.objectTarget : r, {
                                      excerpt: t.excerpt,
                                      text: i.text,
                                      x: Math.round(i.x),
                                      y: Math.round(i.y),
                                      width: Math.round(i.width),
                                      height: Math.round(i.height),
                                      rotation: i.rotation,
                                      body: t.body,
                                    }),
                                  }
                                }),
                              },
                            ],
                      intl: n,
                      prompt: [
                        t.length ? n.formatMessage(n6.instruction, o) : "",
                        u.length ? n.formatMessage(n6.layerInstructions, o) : "",
                        ...u.map((e) =>
                          (function (e, t) {
                            let { region: n } = t
                            return [
                              e.formatMessage(t_.source, { kind: n.kind, name: n.text, ...tk(n) }),
                              ...tS(e, t).map((e) => e.text),
                            ].join(" ")
                          })(n, e),
                        ),
                      ]
                        .filter(Boolean)
                        .join("\n"),
                    }),
                    m = (0, ne.M6)(e, i, r || c),
                    h = {
                      isCurrent: m.isCurrent,
                      prepare: async () => {
                        let e = await s()
                        if (e?.reviewKey !== m.key) return null
                        let i =
                          u.length && !t.length
                            ? (function (e, t) {
                                let n = document.createElement("canvas")
                                ;((n.width = t.width), (n.height = t.height))
                                let i = n.getContext("2d")
                                if (i) {
                                  for (let { region: n, change: r } of ((i.fillStyle = "black"),
                                  i.fillRect(0, 0, t.width, t.height),
                                  (i.fillStyle = "white"),
                                  e))
                                    (n7(i, n, n), !r.remove && r.destination && n7(i, n, r.destination))
                                  try {
                                    let e = n.toDataURL("image/png")
                                    return e.startsWith("data:image/png;") ? e : void 0
                                  } catch {
                                    return
                                  }
                                }
                              })(u, o)
                            : void 0
                        return {
                          prompt:
                            i && e.source.pixels
                              ? [g, n.formatMessage(n6.nativeMask)].join("\n")
                              : g || n.formatMessage(n6.editedImage),
                          ...(i ? { maskSrc: i } : {}),
                          annotationCount: t.length || void 0,
                          textEditSource: e.source,
                        }
                      },
                      onAccepted: () => {
                        let n = m.key,
                          i = new Map(e.get(ne.YY, n))
                        for (let { id: r, review: l } of ((0, ne.YF)(e, n, u), t)) i.get(r) === l && i.delete(r)
                        ;(e.set(ne.YY, n, i), m.finish("idle"))
                      },
                    },
                    f = !1
                  try {
                    let e = await (0, y.rt)(h)
                    null != e && (f = await d(e, m.signal))
                  } catch {}
                  if (f) return (0, y.cm)(h)
                  if (m.isCurrent()) {
                    let n = m.key,
                      l = e.get(ne.YY, n),
                      a =
                        c ||
                        (r && n !== i) ||
                        t.some(({ id: e, review: t }) => l.get(e) === t) ||
                        u.some(({ region: t, change: i }) => e.get(ne.WM, n).get(t.id) === i)
                    m.finish(a ? "failed" : "idle")
                  }
                  return !1
                },
              }
            })(c, t, g, l, t(a), { prepareInput: m, onSubmitImageEdit: u })
          })),
          (i[0] = g),
          (i[1] = u),
          (i[2] = m),
          (i[3] = a),
          (i[4] = l),
          (i[5] = c),
          (i[6] = t))
        : (t = i[6])
      let h = t,
        f = (0, s.Ul)(h)
      return (i[7] !== o || i[8] !== f ? ((n = o(f)), (i[7] = o), (i[8] = f), (i[9] = n)) : (n = i[9]), n)
    }
    let n6 = (0, Y.YK)({
        editedImage: { id: "imageTextEditing.sendEditedImage", defaultMessage: "Here\u2019s my edited image." },
        target: {
          id: "imageTextEditing.noteTarget",
          defaultMessage:
            "Text \u201C{text}\u201D at ({x}, {y}), {width} \xd7 {height} pixels, rotated {rotation}\xb0. {body}",
        },
        objectTarget: {
          id: "imageTextEditing.objectNoteTarget",
          defaultMessage: "Object \u201C{text}\u201D at ({x}, {y}), {width} \xd7 {height} pixels. {body}",
        },
        layerInstructions: {
          id: "imageTextEditing.layerRequestInstructions",
          defaultMessage:
            "Apply these edits to the attached {width} \xd7 {height} image. Coordinates use the top-left corner of the image as the origin. Keep surrounding content intact.",
        },
        nativeMask: {
          id: "imageTextEditing.nativeLayerEditMask",
          defaultMessage:
            "The white areas in the selection image mark the source and destination regions for these edits.",
        },
        excerptTarget: {
          id: "imageTextEditing.noteExcerptTarget",
          defaultMessage:
            "Originally highlighted text \u201C{excerpt}\u201D. Current block \u201C{text}\u201D at ({x}, {y}), {width} \xd7 {height} pixels, rotated {rotation}\xb0. {body}",
        },
        instruction: {
          id: "imageTextEditing.batchInstruction",
          defaultMessage:
            "Apply these comments together to the attached {width} \xd7 {height} image. Harmonize the edited lettering with the surrounding image and preserve content outside the requested changes.",
        },
        failed: { id: "imageTextEditing.requestFailed", defaultMessage: "Couldn\u2019t send your edit. Try again." },
      }),
      n8 = (0, s.i1)(w.u, function ({ operationId: e, operationEntry: t }, { get: n }) {
        let i = null == e ? null : n(n1.TR, e),
          r = null == e ? null : n(n1._Z, e),
          { failed: l, preparing: a, savingSnapshot: o } = (0, I.SO)(i),
          s =
            r?.snapshot == null || null == r.assets ? null : { snapshot: r.snapshot, items: r.items, assets: r.assets },
          d = s?.snapshot.content.items.length === 0 && (0 === s.assets.fonts.length || i?.kind === "preparation")
        return {
          operation: i,
          session: r,
          source: s,
          failed: l,
          preparing: a,
          saving: o,
          noEditableText: d,
          active: (t && (a || o || l)) || r?.editing === !0,
        }
      })
    function n9(e) {
      let t,
        n,
        l,
        a,
        o,
        d,
        m,
        h,
        f,
        x,
        p,
        M,
        k,
        _,
        C,
        I,
        z,
        R,
        P,
        N,
        D,
        L,
        $,
        B,
        F,
        U,
        O,
        K,
        Y,
        W,
        H,
        q,
        X,
        G,
        Z = (0, r.c)(174),
        {
          operationId: V,
          operationEntry: Q,
          galleryId: J,
          tabId: ee,
          sourceImageId: et,
          sourcePreview: en,
          onSelectImage: ei,
          onSavePublished: el,
          children: ea,
        } = e,
        eo = (0, s.gh)(w.u),
        es = (0, s.gh)(j.GD),
        ed = (0, s.Ul)(null != V && n1.DI) ? V : void 0,
        eu = (0, u.useId)(),
        ec = (0, u.useContext)(g.hf),
        [eg, em] = (0, u.useState)(null),
        eh = (0, u.useRef)(null)
      Z[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = () => eh.current?.onClearSelection() === !0), (Z[0] = t))
        : (t = Z[0])
      let ef = (0, T.K)(t),
        [ex, ev] = (0, u.useState)(null)
      Z[1] !== Q || Z[2] !== ed
        ? ((n = { operationId: ed, operationEntry: Q }), (Z[1] = Q), (Z[2] = ed), (Z[3] = n))
        : (n = Z[3])
      let ey = (0, s._U)(n8, n),
        { operation: eb, session: ew, source: ej, failed: eM, preparing: eE, saving: eT, active: eS } = ey
      ;(Z[4] !== eS
        ? ((l = () => {
            eS &&
              (async function () {
                await (0, E.Uz)()
                let e = "image-text-editing-requests"
                ;(window.localStorage?.removeItem(E.p2 + e), void 0 !== (0, E.TB)(e) && (0, E.jx)(e, void 0))
              })()
          }),
          (a = [eS]),
          (Z[4] = eS),
          (Z[5] = l),
          (Z[6] = a))
        : ((l = Z[5]), (a = Z[6])),
        (0, u.useEffect)(l, a),
        Z[7] !== eb ? ((o = eb ?? {}), (Z[7] = eb), (Z[8] = o)) : (o = Z[8]))
      let { status: ek, kind: e_, parentOperationId: eC } = o,
        eI = "uncertain" === ek,
        eA = "snapshot" === e_
      Z[9] !== ew ? ((d = ew ?? {}), (Z[9] = ew), (Z[10] = d)) : (d = Z[10])
      let {
          assets: ez,
          submittedPreviewUrl: eR,
          renderedPreview: eP,
          renderError: eN,
          selectedTextId: eD,
          rendering: eL,
          dirty: e$,
          canUndo: eB,
          canRedo: eF,
        } = d,
        eU = void 0 === eP ? null : eP,
        eO = void 0 === eN ? null : eN,
        eK = void 0 === eD ? null : eD,
        eY = void 0 !== eL && eL,
        eW = void 0 !== e$ && e$,
        eH = void 0 !== eB && eB,
        eq = void 0 !== eF && eF,
        eX = eC ?? "",
        eG = (0, s._U)(null == eC ? null : n1.TR, eX),
        eZ = (0, s._U)(null == eC ? null : n1._Z, eX)
      Z[11] !== eb ? ((m = ii(eb)), (Z[11] = eb), (Z[12] = m)) : (m = Z[12])
      let eV = m,
        eQ = eV ? eG : eb
      Z[13] !== J || Z[14] !== ed || Z[15] !== eQ
        ? ((h = null == eQ ? (ed ?? "") : (0, ne.u3)(eQ, J)), (Z[13] = J), (Z[14] = ed), (Z[15] = eQ), (Z[16] = h))
        : (h = Z[16])
      let eJ = h,
        e0 = (0, s._U)(null != ed && ne.mW, eJ)
      Z[17] !== ed || Z[18] !== ek
        ? ((f = { operationId: ed, status: ek }), (Z[17] = ed), (Z[18] = ek), (Z[19] = f))
        : (f = Z[19])
      let e1 = (0, u.useRef)(f),
        [e2, e5] = (0, u.useState)(null)
      ;(Z[20] !== ed || Z[21] !== ek
        ? ((x = () => {
            let e = e1.current,
              t = e.operationId === ed && ("saving" === e.status || "loading" === e.status)
            if (
              ((e1.current = { operationId: ed, status: ek }),
              e.operationId !== ed && em((e) => (e?.operationId === ed ? e : null)),
              null == ed || !t || "saved" !== ek)
            )
              return
            e5(ed)
            let n = setTimeout(() => e5(null), 1800)
            return () => {
              ;(clearTimeout(n), e5(null))
            }
          }),
          (p = [ed, ek]),
          (Z[20] = ed),
          (Z[21] = ek),
          (Z[22] = x),
          (Z[23] = p))
        : ((x = Z[22]), (p = Z[23])),
        (0, u.useEffect)(x, p),
        Z[24] !== Q || Z[25] !== ed
          ? ((M = (0, s.un)(w.u, (e) => {
              let { get: t } = e
              return (function (e) {
                let { operation: t, session: n, source: i } = e,
                  { dirty: r, rendering: l, renderError: a, editing: o, renderedPreview: s } = n ?? {}
                return {
                  hasDirectEdits: (!0 === r || ii(t)) && A(i).length > 0,
                  regions: null == i ? [] : [...ep(i), ...(0, tT.XP)(i)],
                  imageSize: i?.snapshot.content ?? { width: 0, height: 0 },
                  disabled:
                    (function ({ preparing: e, saving: t, failed: n, noEditableText: i }) {
                      return e || t || n || i
                    })(e) ||
                    null == i ||
                    l ||
                    null != a ||
                    (!0 === o && null == s),
                }
              })(t(n8, { operationId: ed, operationEntry: Q }))
            })),
            (Z[24] = Q),
            (Z[25] = ed),
            (Z[26] = M))
          : (M = Z[26]))
      let e3 = M,
        e7 = eM && eA && null != eC && eZ?.dirty === !0,
        e4 = e7 ? eC : ed,
        e6 = (0, u.useRef)(null)
      if (
        (Z[27] !== Q || Z[28] !== ed || Z[29] !== e4 || Z[30] !== eu || Z[31] !== eJ || Z[32] !== es || Z[33] !== eo
          ? ((k = () => {
              let e,
                t = e6.current
              if (null == t || null == ed || null == e4) return
              let n = (0, n1.c4)(eo, e4, eu, eJ),
                i = new IntersectionObserver((t) => {
                  let [n] = t
                  if ((e?.(), (e = void 0), n?.isIntersecting)) {
                    let t = (0, n1.aj)(eo, ed, { reviewKey: eJ, operationEntry: Q }),
                      n = (0, n1.mO)(eo, e4, eu, es.value.pathname)
                    e = () => {
                      ;(t(), n())
                    }
                  }
                })
              return (
                i.observe(t),
                () => {
                  ;(i.disconnect(), e?.(), n())
                }
              )
            }),
            (_ = [eo, ed, Q, e4, eu, es, eJ]),
            (Z[27] = Q),
            (Z[28] = ed),
            (Z[29] = e4),
            (Z[30] = eu),
            (Z[31] = eJ),
            (Z[32] = es),
            (Z[33] = eo),
            (Z[34] = k),
            (Z[35] = _))
          : ((k = Z[34]), (_ = Z[35])),
        (0, u.useLayoutEffect)(k, _),
        null == ed || null == e4)
      ) {
        let e, t
        return (
          Z[36] !== ea ? ((e = ea(void 0)), (Z[36] = ea), (Z[37] = e)) : (e = Z[37]),
          Z[38] !== e
            ? ((t = (0, i.jsx)("div", { className: "relative h-full min-h-0 w-full", children: e })),
              (Z[38] = e),
              (Z[39] = t))
            : (t = Z[39]),
          t
        )
      }
      let e8 = eg?.operationId === ed ? eg : null
      Z[40] !== ed || Z[41] !== e4 || Z[42] !== eu || Z[43] !== eJ || Z[44] !== eo
        ? ((C = (e, t) => {
            let n = (0, n1.MO)(eo, e4, eu),
              i = () => {
                ;((0, n1.oK)(eo, e4, eJ), e())
              }
            "confirm" === n
              ? em({ kind: "discard", operationId: ed, complete: i, cancel: t })
              : "discard" === n
                ? i()
                : e()
          }),
          (Z[40] = ed),
          (Z[41] = e4),
          (Z[42] = eu),
          (Z[43] = eJ),
          (Z[44] = eo),
          (Z[45] = C))
        : (C = Z[45])
      let e9 = C,
        te = eE && (eb?.status !== "loading" || null != eb.extractionId)
      Z[46] !== el || Z[47] !== ei || Z[48] !== eo
        ? ((I = async (e) => {
            if (null == e) return null
            ;((0, n1.W9)(eo, e), ei(e))
            let t = await (0, n1.pY)(eo, e)
            return (null != t && el?.(t.reference.document_id), t)
          }),
          (Z[46] = el),
          (Z[47] = ei),
          (Z[48] = eo),
          (Z[49] = I))
        : (I = Z[49])
      let tt = I
      Z[50] !== J || Z[51] !== ed || Z[52] !== eo || Z[53] !== tt
        ? ((z = () => {
            eo.get(n1.uW).some((e) => e.parentOperationId === ed && "uncertain" === e.status)
              ? em({ kind: "copy", operationId: ed, sourceId: ed })
              : tt((0, n1.lU)(eo, ed, er.Tc, !1, J))
          }),
          (Z[50] = J),
          (Z[51] = ed),
          (Z[52] = eo),
          (Z[53] = tt),
          (Z[54] = z))
        : (z = Z[54])
      let tn = z
      Z[55] !== ei ||
      Z[56] !== eb ||
      Z[57] !== ed ||
      Z[58] !== e4 ||
      Z[59] !== e9 ||
      Z[60] !== eJ ||
      Z[61] !== eo ||
      Z[62] !== ew?.editing ||
      Z[63] !== et
        ? ((R = () => {
            if (null == eb) return
            let e = () => ei(et ?? eb.sourceImageId)
            eo.get(n1._Z, e4)?.dirty ? e9(e) : (ew?.editing && (0, n1.oK)(eo, ed, eJ), e())
          }),
          (Z[55] = ei),
          (Z[56] = eb),
          (Z[57] = ed),
          (Z[58] = e4),
          (Z[59] = e9),
          (Z[60] = eJ),
          (Z[61] = eo),
          (Z[62] = ew?.editing),
          (Z[63] = et),
          (Z[64] = R))
        : (R = Z[64])
      let ti = R
      Z[65] !== ey
        ? ((P = (function ({ preparing: e, saving: t, failed: n, noEditableText: i }) {
            return e || t || n || i
          })(ey)),
          (Z[65] = ey),
          (Z[66] = P))
        : (P = Z[66])
      let tr = P
      Z[67] !== ei ||
      Z[68] !== eb ||
      Z[69] !== ed ||
      Z[70] !== e4 ||
      Z[71] !== tr ||
      Z[72] !== eJ ||
      Z[73] !== eo ||
      Z[74] !== et
        ? ((N = (e) => {
            let t = void 0 === e ? document.activeElement : e
            ;(0, y.J7)(
              eo.get(n1._Z, e4)?.dirty === !0 || eo.get(ne.mW, eJ),
              (e, t) => {
                let n = eo.get(n1._Z, e)
                ;(n?.editing || n?.dirty ? (0, n1.oK)(eo, e, t) : (0, ne.iT)(eo, t),
                  tr && null != eb && ei(et ?? eb.sourceImageId))
              },
              (e) => em({ kind: "discard", operationId: ed, complete: e, returnFocusTo: t }),
              e4,
              eJ,
            )
          }),
          (Z[67] = ei),
          (Z[68] = eb),
          (Z[69] = ed),
          (Z[70] = e4),
          (Z[71] = tr),
          (Z[72] = eJ),
          (Z[73] = eo),
          (Z[74] = et),
          (Z[75] = N))
        : (N = Z[75])
      let tl = N
      Z[76] !== ey
        ? ((D = (function ({ noEditableText: e, failed: t, operation: n, session: r }) {
            let { renderError: l = null } = r ?? {}
            return e
              ? (0, i.jsx)(c.A, { id: "imageTextEditing.noEditableText", defaultMessage: "No editable text found" })
              : t && null != n
                ? (0, i.jsx)(ia, { operation: n })
                : (0, er.di)(l)
                  ? (0, i.jsx)(c.A, {
                      id: "imageTextEditing.previewUnavailable",
                      defaultMessage: "Couldn\u2019t load the editable preview",
                    })
                  : void 0
          })(ey)),
          (Z[76] = ey),
          (Z[77] = D))
        : (D = Z[77])
      let ta = D,
        to = !eT && null == ta && null == eO,
        ts = eR ?? (en || ez?.previewUrl),
        td = te || eA || (to && null == eU) ? ts : void 0
      Z[78] !== ed || Z[79] !== eo
        ? ((L = () => (0, n1.gK)(eo, ed)), (Z[78] = ed), (Z[79] = eo), (Z[80] = L))
        : (L = Z[80])
      let tu = L
      Z[81] !== ti ||
      Z[82] !== ta ||
      Z[83] !== ei ||
      Z[84] !== ed ||
      Z[85] !== e4 ||
      Z[86] !== e7 ||
      Z[87] !== tu ||
      Z[88] !== eo ||
      Z[89] !== tt ||
      Z[90] !== ey ||
      Z[91] !== eV
        ? (($ =
            null == ta
              ? null
              : (0, i.jsx)(ir, {
                  state: ey,
                  error: ta,
                  draft:
                    e7 && eV
                      ? {
                          open: () => {
                            ;((0, n1.W9)(eo, e4), ei(e4))
                          },
                          saveCopy: () => em({ kind: "copy", operationId: ed, sourceId: e4 }),
                          retrySave: () => void tt((0, n1.dR)(eo, ed, er.Tc)),
                        }
                      : void 0,
                  backToImage: ti,
                  retry: tu,
                })),
          (Z[81] = ti),
          (Z[82] = ta),
          (Z[83] = ei),
          (Z[84] = ed),
          (Z[85] = e4),
          (Z[86] = e7),
          (Z[87] = tu),
          (Z[88] = eo),
          (Z[89] = tt),
          (Z[90] = ey),
          (Z[91] = eV),
          (Z[92] = $))
        : ($ = Z[92])
      let tc = $
      if (
        Z[93] !== eS ||
        Z[94] !== ez?.previewUrl ||
        Z[95] !== ti ||
        Z[96] !== eq ||
        Z[97] !== eH ||
        Z[98] !== tl ||
        Z[99] !== ea ||
        Z[100] !== ec ||
        Z[101] !== eW ||
        Z[102] !== to ||
        Z[103] !== ta ||
        Z[104] !== te ||
        Z[105] !== J ||
        Z[106] !== e0 ||
        Z[107] !== eI ||
        Z[108] !== ef ||
        Z[109] !== tn ||
        Z[110] !== eb ||
        Z[111] !== ed ||
        Z[112] !== eu ||
        Z[113] !== e3 ||
        Z[114] !== ts ||
        Z[115] !== td ||
        Z[116] !== ex ||
        Z[117] !== tc ||
        Z[118] !== eO ||
        Z[119] !== eU ||
        Z[120] !== eY ||
        Z[121] !== e9 ||
        Z[122] !== tu ||
        Z[123] !== tr ||
        Z[124] !== eJ ||
        Z[125] !== e2 ||
        Z[126] !== eT ||
        Z[127] !== eo ||
        Z[128] !== tt ||
        Z[129] !== eK ||
        Z[130] !== ew?.dirty ||
        Z[131] !== ej ||
        Z[132] !== eR
      ) {
        let e
        ;((B = eS
          ? {
              recovery: tc,
              loadingPreview: to ? (0, i.jsx)(tO, { preparing: te, previewSrc: ts }) : void 0,
              propertiesPanel: (0, i.jsx)("div", { className: "contents", ref: ev }),
              requestClose: e9,
              onClearSelection: ef,
              onCancel: tr ? ti : tl,
              renderOverlay: (e, t, n, r) =>
                null != tc
                  ? (0, i.jsxs)(i.Fragment, {
                      children: [
                        (0, i.jsx)("div", {
                          className: "pointer-events-none absolute bg-surface/80",
                          style: e.imageRect,
                        }),
                        tc,
                      ],
                    })
                  : (0, i.jsx)(
                      n4,
                      {
                        reviewKey: eJ,
                        presentation$: e3,
                        onSubmitImageEdit: n,
                        prepareInput: async () => {
                          let e
                          if (null == eb || null == ej) return null
                          let t = eb,
                            n = ej.snapshot.reference.image_asset_pointer
                          if (ew?.dirty) {
                            let i = (0, n1.lU)(
                                eo,
                                ed,
                                async (t) => {
                                  let n = await (0, er.Tc)(t)
                                  return (r && (e = n), n)
                                },
                                !1,
                                J,
                              ),
                              l = await tt(i)
                            if (null == l) return null
                            ;((t = l.operation), (n = l.reference.image_asset_pointer))
                          } else if (r) {
                            let t = await (0, v.M2)(ej.assets.previewUrl)
                            if (null == t) return null
                            e = t.blob
                          }
                          return null == t.imageFileId || null == eo.get(n1.TR, t.id)
                            ? null
                            : {
                                reviewKey: (0, ne.u3)(t, J),
                                source: {
                                  operationId: t.id,
                                  pixels: e,
                                  attachment: {
                                    id: t.imageFileId,
                                    name: "edited-image.png",
                                    mimeType: "image/png",
                                    imageReference: !0,
                                    size: n.size_bytes,
                                    width: n.width,
                                    height: n.height,
                                  },
                                },
                              }
                        },
                        children: (n) =>
                          (0, i.jsx)(
                            nz,
                            {
                              ref: eh,
                              reviewKey: eJ,
                              review: n,
                              propertiesPanelContainer: ex,
                              source: ej,
                              rendering: eY,
                              renderError: eO,
                              renderedPreview: eU,
                              viewport: e,
                              sourcePreview: td,
                              preparing: te,
                              reconnecting: eb?.reconnecting,
                              saving: eT,
                              dirty: eW,
                              onSave: tn,
                              onCancel: tl,
                              error: ta,
                              selectedId: eK,
                              onSelect: (e) => (0, n1.zr)(eo, ed, e),
                              onChange: (e, t) => (0, n1.OI)(eo, ed, e, t),
                              onEndHistoryGroup: () => (0, n1.q_)(eo, ed),
                              canUndo: eH,
                              canRedo: eq,
                              onUndo: () => (0, n1.QF)(eo, ed),
                              onRedo: () => (0, n1.DM)(eo, ed),
                              onRetry: eI ? void 0 : tu,
                              renderToolbar: t,
                            },
                            ed,
                          ),
                      },
                      eJ,
                    ),
            }
          : void 0),
          (F = e6),
          (U = "relative h-full min-h-0 w-full"),
          Z[140] !== eS
            ? ((O = (e) => {
                eS &&
                  (2 === e.button || (0 === e.button && e.ctrlKey && (0, b.Z)())) &&
                  (e.preventDefault(), e.stopPropagation())
              }),
              (K = (e) => {
                eS && (e.preventDefault(), e.stopPropagation())
              }),
              (Z[140] = eS),
              (Z[141] = O),
              (Z[142] = K))
            : ((O = Z[141]), (K = Z[142])),
          Z[143] !== ec || Z[144] !== eu
            ? ((Y = null != ec && (0, i.jsx)(n2, { ownerId: eu })), (Z[143] = ec), (Z[144] = eu), (Z[145] = Y))
            : (Y = Z[145]),
          Z[146] !== eS || Z[147] !== e0 || Z[148] !== ed || Z[149] !== e2
            ? ((e =
                e2 !== ed || eS || e0
                  ? void 0
                  : (0, i.jsx)("span", {
                      role: "status",
                      className: "px-2 text-sm text-secondary",
                      children: (0, i.jsx)(c.A, { id: "imageTextEditing.saved", defaultMessage: "Saved" }),
                    })),
              (Z[146] = eS),
              (Z[147] = e0),
              (Z[148] = ed),
              (Z[149] = e2),
              (Z[150] = e))
            : (e = Z[150]),
          (W = ea(B, eR ?? ez?.previewUrl, e)),
          (Z[93] = eS),
          (Z[94] = ez?.previewUrl),
          (Z[95] = ti),
          (Z[96] = eq),
          (Z[97] = eH),
          (Z[98] = tl),
          (Z[99] = ea),
          (Z[100] = ec),
          (Z[101] = eW),
          (Z[102] = to),
          (Z[103] = ta),
          (Z[104] = te),
          (Z[105] = J),
          (Z[106] = e0),
          (Z[107] = eI),
          (Z[108] = ef),
          (Z[109] = tn),
          (Z[110] = eb),
          (Z[111] = ed),
          (Z[112] = eu),
          (Z[113] = e3),
          (Z[114] = ts),
          (Z[115] = td),
          (Z[116] = ex),
          (Z[117] = tc),
          (Z[118] = eO),
          (Z[119] = eU),
          (Z[120] = eY),
          (Z[121] = e9),
          (Z[122] = tu),
          (Z[123] = tr),
          (Z[124] = eJ),
          (Z[125] = e2),
          (Z[126] = eT),
          (Z[127] = eo),
          (Z[128] = tt),
          (Z[129] = eK),
          (Z[130] = ew?.dirty),
          (Z[131] = ej),
          (Z[132] = eR),
          (Z[133] = B),
          (Z[134] = F),
          (Z[135] = U),
          (Z[136] = O),
          (Z[137] = K),
          (Z[138] = Y),
          (Z[139] = W))
      } else ((B = Z[133]), (F = Z[134]), (U = Z[135]), (O = Z[136]), (K = Z[137]), (Y = Z[138]), (W = Z[139]))
      return (
        Z[151] !== ed || Z[152] !== B || Z[153] !== ee
          ? ((H = null != B && null != ee ? (0, i.jsx)(il, { tabId: ee, requestClose: B.requestClose }, ed) : null),
            (Z[151] = ed),
            (Z[152] = B),
            (Z[153] = ee),
            (Z[154] = H))
          : (H = Z[154]),
        Z[155] !== e8 || Z[156] !== J || Z[157] !== eo || Z[158] !== tt
          ? ((q =
              e8?.kind === "copy"
                ? (0, i.jsx)(S.Z, {
                    kind: "saveCopy",
                    onCancel: () => em(null),
                    onConfirm: () => {
                      let e = (0, n1.lU)(eo, e8.sourceId, er.Tc, !0, J)
                      ;(em(null), tt(e))
                    },
                  })
                : null),
            (Z[155] = e8),
            (Z[156] = J),
            (Z[157] = eo),
            (Z[158] = tt),
            (Z[159] = q))
          : (q = Z[159]),
        Z[160] !== e8 || Z[161] !== e4 || Z[162] !== eJ
          ? ((X =
              e8?.kind === "discard"
                ? (0, i.jsx)(S.Z, {
                    kind: "discardTextEdits",
                    returnFocusTo: e8.returnFocusTo,
                    onCancel: () => {
                      ;(e8.cancel?.(), em(null))
                    },
                    onConfirm: () => {
                      let e = e8.complete
                      ;(em(null), e(e4, eJ))
                    },
                  })
                : null),
            (Z[160] = e8),
            (Z[161] = e4),
            (Z[162] = eJ),
            (Z[163] = X))
          : (X = Z[163]),
        Z[164] !== F ||
        Z[165] !== U ||
        Z[166] !== O ||
        Z[167] !== K ||
        Z[168] !== Y ||
        Z[169] !== W ||
        Z[170] !== H ||
        Z[171] !== q ||
        Z[172] !== X
          ? ((G = (0, i.jsxs)("div", {
              ref: F,
              className: U,
              onPointerDownCapture: O,
              onContextMenuCapture: K,
              children: [Y, W, H, q, X],
            })),
            (Z[164] = F),
            (Z[165] = U),
            (Z[166] = O),
            (Z[167] = K),
            (Z[168] = Y),
            (Z[169] = W),
            (Z[170] = H),
            (Z[171] = q),
            (Z[172] = X),
            (Z[173] = G))
          : (G = Z[173]),
        G
      )
    }
    function ie(e) {
      let t,
        n,
        l = (0, r.c)(5),
        { operationId: a } = e,
        o = (0, s.gh)(w.u)
      l[0] !== a || l[1] !== o
        ? ((t = (e) => {
            let t
            if (null == e) return
            let n = new IntersectionObserver((e) => {
              let [n] = e
              ;(t?.(), (t = n?.isIntersecting ? (0, n1.aj)(o, a) : void 0))
            })
            return (
              n.observe(e),
              () => {
                ;(n.disconnect(), t?.())
              }
            )
          }),
          (l[0] = a),
          (l[1] = o),
          (l[2] = t))
        : (t = l[2])
      let d = (0, T.K)(t)
      return (
        l[3] !== d
          ? ((n = (0, i.jsx)("span", { ref: d, className: "pointer-events-none absolute inset-0", "aria-hidden": !0 })),
            (l[3] = d),
            (l[4] = n))
          : (n = l[4]),
        n
      )
    }
    function it(e) {
      let t,
        n,
        l,
        a,
        d,
        u,
        g,
        m,
        h = (0, r.c)(34),
        { operationId: f, version: x, artworkOpacity: v, children: y } = e,
        b = f ?? "",
        w = (0, s._U)(null == f ? null : n1.TR, b),
        j = (0, s._U)(null == f ? null : n1._Z, b)
      h[0] !== w ? ((t = (0, I.SO)(w)), (h[0] = w), (h[1] = t)) : (t = h[1])
      let { preparing: M, savingSnapshot: E, failed: T } = t,
        S = w?.status === "saving" || E
      if (T && null != w) {
        let e,
          t,
          r,
          l,
          a = null != x && "pb-3"
        h[2] !== a
          ? ((e = (0, o.A)("pointer-events-none absolute inset-0 grid place-items-center bg-surface/80", a)),
            (h[2] = a),
            (h[3] = e))
          : (e = h[3])
        let s = "uncertain" === w.status ? "text-secondary" : "text-danger"
        ;(h[4] !== s ? ((t = (0, i.jsx)(p.dGN, { className: s })), (h[4] = s), (h[5] = t)) : (t = h[5]),
          h[6] !== w
            ? ((r = (0, i.jsx)("span", {
                role: "status",
                className: "sr-only",
                children: (0, i.jsx)(ia, { operation: w }),
              })),
              (h[6] = w),
              (h[7] = r))
            : (r = h[7]),
          h[8] !== e || h[9] !== t || h[10] !== r
            ? ((l = (0, i.jsxs)("span", { className: e, children: [t, r] })),
              (h[8] = e),
              (h[9] = t),
              (h[10] = r),
              (h[11] = l))
            : (l = h[11]),
          (n = l))
      } else if (S && w?.documentId == null) {
        let e, t
        ;(h[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(p.QC9, { "aria-hidden": !0 })), (h[12] = e))
          : (e = h[12]),
          h[13] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, i.jsxs)("span", {
                className: "absolute end-1 bottom-1 rounded-full bg-surface p-0.5 text-secondary shadow-sm",
                children: [
                  e,
                  (0, i.jsx)("span", {
                    role: "status",
                    className: "sr-only",
                    children: (0, i.jsx)(c.A, {
                      id: "imageTextEditing.savingThumbnail",
                      defaultMessage: "Saving image",
                    }),
                  }),
                ],
              })),
              (h[13] = t))
            : (t = h[13]),
          (n = t))
      }
      h[14] !== y || h[15] !== T || h[16] !== w?.kind || h[17] !== M || h[18] !== S || h[19] !== j
        ? ((l = () =>
            M
              ? (0, i.jsx)(k.o, { presentation: "thumbnail" })
              : w?.kind === "snapshot" && (S || T)
                ? j?.submittedPreviewUrl != null
                  ? (0, i.jsx)("img", { src: j.submittedPreviewUrl, alt: "", className: "size-full object-cover" })
                  : j?.renderedPreview != null
                    ? (0, i.jsx)(nH, { image: j.renderedPreview, thumbnail: !0 })
                    : y
                : y),
          (h[14] = y),
          (h[15] = T),
          (h[16] = w?.kind),
          (h[17] = M),
          (h[18] = S),
          (h[19] = j),
          (h[20] = l))
        : (l = h[20])
      let _ = l
      return (
        h[21] !== v ? ((a = { opacity: v }), (h[21] = v), (h[22] = a)) : (a = h[22]),
        h[23] !== _ ? ((d = _()), (h[23] = _), (h[24] = d)) : (d = h[24]),
        h[25] !== a || h[26] !== d
          ? ((u = (0, i.jsx)("span", {
              className: "relative flex size-full items-center justify-center transition-opacity duration-120",
              style: a,
              children: d,
            })),
            (h[25] = a),
            (h[26] = d),
            (h[27] = u))
          : (u = h[27]),
        h[28] !== x
          ? ((g =
              null != x &&
              (0, i.jsx)("span", {
                className:
                  "pointer-events-none absolute end-0.75 bottom-0.75 inline-flex h-4.5 items-center justify-center rounded-full bg-media-scrim/80 px-1.5 text-unread-badge text-media-foreground tabular-nums select-none",
                children: (0, i.jsx)(c.A, {
                  id: "imageTextEditing.versionBadge",
                  defaultMessage: "v{version, number}",
                  values: { version: x },
                }),
              })),
            (h[28] = x),
            (h[29] = g))
          : (g = h[29]),
        h[30] !== n || h[31] !== u || h[32] !== g
          ? ((m = (0, i.jsxs)("span", {
              className: "relative flex size-full items-center justify-center overflow-hidden",
              children: [u, n, g],
            })),
            (h[30] = n),
            (h[31] = u),
            (h[32] = g),
            (h[33] = m))
          : (m = h[33]),
        m
      )
    }
    function ii(e) {
      return e?.kind === "snapshot" && null == e.documentId
    }
    function ir(e) {
      let t,
        n,
        l,
        o,
        s,
        d,
        u,
        g,
        m,
        p,
        v = (0, r.c)(32),
        { state: y, error: b, draft: w, backToImage: j, retry: M } = e,
        { noEditableText: E } = y
      v[0] !== y
        ? ((t = (function (e) {
            let { failed: t, noEditableText: n, operation: i, session: r } = e,
              { status: l, kind: a, failure: o, documentId: s, rejectionStatus: d } = i ?? {},
              u = "snapshot" === a,
              c = "uncertain" === l,
              g = "unavailable" === l,
              m = "assets" === o && null != s
            return {
              isUncertain: c,
              canRetrySave: !c && ("rejected" !== o || 429 === d),
              canRetryPreview: !n && (t ? m || (null != s && u) : r?.renderError != null),
              canRetryPreparation: t && !c && "preparation" === a && !m && !g,
              showImageLabel: n || g || u,
            }
          })(y)),
          (v[0] = y),
          (v[1] = t))
        : (t = v[1])
      let { isUncertain: T, canRetrySave: S, canRetryPreview: k, canRetryPreparation: _, showImageLabel: C } = t,
        I = T ? "wide" : "compact",
        A = E || T ? "text-secondary" : "text-danger"
      ;(v[2] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = (0, i.jsx)(x.I, { asset: a })), (v[2] = n))
        : (n = v[2]),
        v[3] !== A ? ((l = (0, i.jsx)("span", { className: A, children: n })), (v[3] = A), (v[4] = l)) : (l = v[4]))
      let z = E ? "status" : "alert"
      return (
        v[5] !== b || v[6] !== z
          ? ((o = (0, i.jsx)("span", { role: z, children: b })), (v[5] = b), (v[6] = z), (v[7] = o))
          : (o = v[7]),
        v[8] !== T
          ? ((s = T
              ? (0, i.jsx)(h.z, {
                  size: "medium",
                  radius: "full",
                  color: "primary",
                  to: "/library",
                  children: (0, i.jsx)(c.A, { id: "imageTextEditing.checkLibrary", defaultMessage: "Check Library" }),
                })
              : null),
            (v[8] = T),
            (v[9] = s))
          : (s = v[9]),
        v[10] !== j || v[11] !== S || v[12] !== w || v[13] !== T || v[14] !== C
          ? ((d =
              null != w
                ? (0, i.jsxs)(i.Fragment, {
                    children: [
                      (0, i.jsx)(h.$, {
                        color: "secondary",
                        size: "medium",
                        radius: "full",
                        onClick: w.open,
                        children: (0, i.jsx)(c.A, {
                          id: "imageTextEditing.returnToEditing",
                          defaultMessage: "Return to editing",
                        }),
                      }),
                      T
                        ? (0, i.jsx)(h.$, {
                            size: "medium",
                            radius: "full",
                            color: "secondary",
                            onClick: w.saveCopy,
                            children: (0, i.jsx)(c.A, {
                              id: "imageTextEditing.saveAnotherCopy",
                              defaultMessage: "Save another copy",
                            }),
                          })
                        : null,
                      S
                        ? (0, i.jsx)(h.$, {
                            size: "medium",
                            radius: "full",
                            color: "primary",
                            onClick: w.retrySave,
                            children: (0, i.jsx)(c.A, {
                              id: "imageTextEditing.retrySave",
                              defaultMessage: "Retry save",
                            }),
                          })
                        : null,
                    ],
                  })
                : (0, i.jsx)(h.$, {
                    color: "secondary",
                    size: "medium",
                    radius: "full",
                    onClick: j,
                    children: C
                      ? (0, i.jsx)(c.A, { id: "imageTextEditing.backToImage", defaultMessage: "Back to image" })
                      : (0, i.jsx)(c.A, { id: "imageTextEditing.backToOriginal", defaultMessage: "Back to original" }),
                  })),
            (v[10] = j),
            (v[11] = S),
            (v[12] = w),
            (v[13] = T),
            (v[14] = C),
            (v[15] = d))
          : (d = v[15]),
        v[16] !== k || v[17] !== M
          ? ((u = k
              ? (0, i.jsx)(h.$, {
                  size: "medium",
                  radius: "full",
                  color: "primary",
                  onClick: M,
                  children: (0, i.jsx)(c.A, {
                    id: "imageTextEditing.retrySavedPreview",
                    defaultMessage: "Retry loading",
                  }),
                })
              : null),
            (v[16] = k),
            (v[17] = M),
            (v[18] = u))
          : (u = v[18]),
        v[19] !== _ || v[20] !== M
          ? ((g = _
              ? (0, i.jsx)(h.$, {
                  color: "primary",
                  size: "medium",
                  radius: "full",
                  onClick: M,
                  children: (0, i.jsx)(c.A, { id: "imageTextEditing.retryPreparation", defaultMessage: "Try again" }),
                })
              : null),
            (v[19] = _),
            (v[20] = M),
            (v[21] = g))
          : (g = v[21]),
        v[22] !== u || v[23] !== g || v[24] !== s || v[25] !== d
          ? ((m = (0, i.jsx)("div", {
              className: "pointer-events-auto",
              children: (0, i.jsxs)("div", {
                className: "flex flex-wrap items-center justify-center gap-2",
                children: [s, d, u, g],
              }),
            })),
            (v[22] = u),
            (v[23] = g),
            (v[24] = s),
            (v[25] = d),
            (v[26] = m))
          : (m = v[26]),
        v[27] !== m || v[28] !== I || v[29] !== l || v[30] !== o
          ? ((p = (0, i.jsx)("div", {
              className: "pointer-events-none absolute inset-0 flex overflow-auto",
              children: (0, i.jsx)(f.i, {
                width: I,
                className: "pointer-events-auto m-auto",
                icon: l,
                title: o,
                actions: m,
              }),
            })),
            (v[27] = m),
            (v[28] = I),
            (v[29] = l),
            (v[30] = o),
            (v[31] = p))
          : (p = v[31]),
        p
      )
    }
    function il(e) {
      let t,
        n,
        i = (0, r.c)(9),
        { tabId: l, requestClose: a } = e,
        o = (0, s.gh)(j.GD),
        c = (0, s._U)(M.Kx, l),
        g = (0, u.useEffectEvent)(a)
      return (
        i[0] !== c || i[1] !== g || i[2] !== o || i[3] !== l
          ? ((t = () => {
              let e
              if (!c) return
              let t = o.get(m.It.tabById$, l)?.onBeforeClose,
                n = (n) => {
                  if (null != e) return e.promise
                  let i = (0, d.udX)()
                  e = i
                  let r = (t) => {
                    e === i && ((e = void 0), i.resolve(t))
                  }
                  return (
                    !(async function () {
                      try {
                        ;(await (t?.(n) ?? !0))
                          ? e === i &&
                            g(
                              () => r(!0),
                              () => r(!1),
                            )
                          : r(!1)
                      } catch {
                        r(!1)
                      }
                    })(),
                    i.promise
                  )
                }
              return (
                m.It.updateTab(o, l, { onBeforeClose: n }),
                () => {
                  ;(e?.resolve(!1),
                    (e = void 0),
                    o.get(m.It.tabById$, l)?.onBeforeClose === n && m.It.updateTab(o, l, { onBeforeClose: t }))
                }
              )
            }),
            (i[0] = c),
            (i[1] = g),
            (i[2] = o),
            (i[3] = l),
            (i[4] = t))
          : (t = i[4]),
        i[5] !== c || i[6] !== o || i[7] !== l
          ? ((n = [o, l, c]), (i[5] = c), (i[6] = o), (i[7] = l), (i[8] = n))
          : (n = i[8]),
        (0, u.useEffect)(t, n),
        null
      )
    }
    function ia(e) {
      let t,
        n = (0, r.c)(10),
        { operation: l } = e
      if ("uncertain" === l.status) {
        let e
        return (
          n[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(c.A, {
                id: "imageTextEditing.saveUncertain",
                defaultMessage: "Save may have completed",
              })),
              (n[0] = e))
            : (e = n[0]),
          e
        )
      }
      if ("unavailable" === l.status) {
        let e
        return (
          n[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(c.A, {
                id: "imageTextEditing.unavailableDocument",
                defaultMessage: "Can\u2019t open Layers for this image",
              })),
              (n[1] = e))
            : (e = n[1]),
          e
        )
      }
      if ("preparation" === l.kind && "assets" === l.failure) {
        let e
        return (
          n[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(c.A, {
                id: "imageTextEditing.previewUnavailable",
                defaultMessage: "Couldn\u2019t load the editable preview",
              })),
              (n[2] = e))
            : (e = n[2]),
          e
        )
      }
      if ("rejected" === l.failure)
        switch (l.rejectionStatus) {
          case 401:
          case 403: {
            let e
            return (
              n[3] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, i.jsx)(c.A, {
                    id: "imageTextEditing.savePermission",
                    defaultMessage: "You no longer have permission to save this image",
                  })),
                  (n[3] = e))
                : (e = n[3]),
              e
            )
          }
          case 404:
          case 410: {
            let e
            return (
              n[4] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, i.jsx)(c.A, {
                    id: "imageTextEditing.saveSourceUnavailable",
                    defaultMessage: "The source for this edit is unavailable",
                  })),
                  (n[4] = e))
                : (e = n[4]),
              e
            )
          }
          case 429: {
            let e
            return (
              n[5] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, i.jsx)(c.A, {
                    id: "imageTextEditing.saveRateLimited",
                    defaultMessage: "Too many save requests. Try again in a moment",
                  })),
                  (n[5] = e))
                : (e = n[5]),
              e
            )
          }
          default: {
            let e
            return (
              n[6] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, i.jsx)(c.A, {
                    id: "imageTextEditing.saveRejected",
                    defaultMessage: "Couldn\u2019t save these changes. Return to editing to revise them",
                  })),
                  (n[6] = e))
                : (e = n[6]),
              e
            )
          }
        }
      if ("snapshot" === l.kind) {
        let e
        return (
          n[7] !== l.documentId
            ? ((e =
                null != l.documentId
                  ? (0, i.jsx)(c.A, {
                      id: "imageTextEditing.savedPreviewUnavailable",
                      defaultMessage: "Saved; preview unavailable",
                    })
                  : (0, i.jsx)(c.A, {
                      id: "imageTextEditing.saveFailed",
                      defaultMessage: "Couldn\u2019t save this image",
                    })),
              (n[7] = l.documentId),
              (n[8] = e))
            : (e = n[8]),
          e
        )
      }
      return (
        n[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, i.jsx)(c.A, { id: "imageTextEditing.extractionFailed", defaultMessage: "Something went wrong" })),
            (n[9] = t))
          : (t = n[9]),
        t
      )
    }
  },
  aa4G(e, t, n) {
    var i = n("niyd"),
      r = n("AApV"),
      l = n("To5n"),
      a = n("bIvi"),
      o = n("zt8h")
    let s = { state: "unblocked", location: void 0, proceed: void 0, reset: void 0 },
      d = new WeakMap()
    class u {
      shouldBlock
      priority
      beforeNavigation
      snapshot = s
      listeners = new Set()
      getSnapshot = () => this.snapshot
      constructor(e, t, n) {
        ;((this.shouldBlock = e), (this.priority = t), (this.beforeNavigation = n))
      }
    }
    class c {
      #e
      #t = "codex-navigation"
      #n = new Set()
      #i = new Set()
      #r
      #l
      #a
      #o
      constructor(e) {
        this.#e = e
      }
      register(e) {
        return (
          this.#n.add(e),
          null == this.#o &&
            (this.#e.getBlocker(
              this.#t,
              (e) => ((this.#l = e), (this.#a = void 0), this.#i.clear(), (this.#r = this.#s()), null != this.#r),
            ),
            (this.#o = this.#e.subscribe(() => this.#d()))),
          () => {
            ;(this.#n.delete(e),
              this.#i.delete(e),
              this.#r === e && (this.#e.state.blockers.get(this.#t)?.reset?.(), (this.#r = void 0)),
              (e.snapshot = s),
              0 === this.#n.size &&
                (this.#o?.(), (this.#o = void 0), this.#e.deleteBlocker(this.#t), (this.#l = void 0)))
          }
        )
      }
      #s() {
        let e = this.#l
        if (null != e)
          return [...this.#n].sort((e, t) => t.priority - e.priority).find((t) => !this.#i.has(t) && t.shouldBlock(e))
      }
      #u = () => {
        let e = this.#e.state.blockers.get(this.#t),
          t = this.#l
        if (e?.state !== "blocked" || null == this.#r || null == t || this.#a === t) return
        this.#i.add(this.#r)
        let n = this.#s()
        null != n ? ((this.#r = n), this.#d()) : ((this.#a = t), this.#d(), this.#c(t, e))
      }
      async #c(e, t) {
        try {
          ;(await Promise.all([...this.#i].map((e) => Promise.resolve(e.beforeNavigation()))),
            this.#l === e && this.#e.state.blockers.get(this.#t)?.state === "blocked" && t.proceed())
        } catch {
          this.#l === e && this.#e.state.blockers.get(this.#t)?.state === "blocked" && t.reset()
        }
      }
      #d() {
        let e = this.#e.state.blockers.get(this.#t) ?? s
        "unblocked" === e.state && ((this.#r = void 0), (this.#l = void 0), (this.#a = void 0), this.#i.clear())
        let t = this.#l
        for (let n of this.#n) {
          let i = n === this.#r ? e : s
          if (i !== s || n.snapshot !== s)
            for (let e of ((n.snapshot =
              "blocked" === i.state
                ? {
                    ...i,
                    isCommitting: this.#a === t,
                    proceed: () => {
                      this.#l === t && this.#r === n && this.#u()
                    },
                    reset: () => {
                      this.#l === t && this.#r === n && this.#a !== t && i.reset()
                    },
                  }
                : i),
            n.listeners))
              e()
        }
      }
    }
    function g() {
      return s
    }
    n.d(
      t,
      {},
      {
        e: function (e, t, n) {
          let s,
            m,
            h,
            f,
            x = (0, i.c)(12),
            p = void 0 === t ? 0 : t,
            v = (0, r.useContext)(l.hf)
          if (null == v) throw Error("Navigation blockers require a data router")
          let { router: y, basename: b } = v
          x[0] !== b || x[1] !== e
            ? ((s = (t) =>
                e({
                  ...t,
                  currentLocation: { ...t.currentLocation, pathname: (0, o.d)(t.currentLocation.pathname, b) },
                  nextLocation: { ...t.nextLocation, pathname: (0, o.d)(t.nextLocation.pathname, b) },
                })),
              (x[0] = b),
              (x[1] = e),
              (x[2] = s))
            : (s = x[2])
          let w = (0, a.K)(s)
          x[3] !== n ? ((m = () => n?.()), (x[3] = n), (x[4] = m)) : (m = x[4])
          let j = (0, a.K)(m)
          x[5] !== j || x[6] !== w || x[7] !== p
            ? ((h = new u(w, p, j)), (x[5] = j), (x[6] = w), (x[7] = p), (x[8] = h))
            : (h = x[8])
          let M = h
          x[9] !== M || x[10] !== y
            ? ((f = (e) => {
                let t = d.get(y)
                ;(null == t && ((t = new c(y)), d.set(y, t)), M.listeners.add(e))
                let n = t.register(M)
                return () => {
                  ;(M.listeners.delete(e), n())
                }
              }),
              (x[9] = M),
              (x[10] = y),
              (x[11] = f))
            : (f = x[11])
          let E = f
          return (0, r.useSyncExternalStore)(E, M.getSnapshot, g)
        },
      },
    )
  },
  MJeU(e, t, n) {
    let i = (0, n("xvF4").a)({
      name: "node-to-node-path-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 2.14209, y: 2.142578, width: 11.714844, height: 11.714844 },
        visualBounds: { x: 2.14209, y: 2.142578, width: 11.714844, height: 11.714844 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.14209, y: 2.142578, width: 11.714844, height: 11.714844 },
        center: { x: 7.999512, y: 8 },
        insets: { top: 2.142578, right: 2.143066, bottom: 2.142578, left: 2.14209 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.999512, y: 8 }, foreground: { x: 7.999512, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M11.6625 2.1375c1.2125 0 2.2 0.9875 2.2 2.2 0 1.2-0.9875 2.1875-2.2 2.1875-1.025 0-1.8875-0.7125-2.125-1.6625h-2.7c-0.6625 0-0.9625 0.3125-1.05 0.575-0.075 0.25-0.0125 0.6375 0.4875 0.95l3.9875 2.325c0.0125 0 0.0125 0.0125 0.0125 0.0125 0.8375 0.525 1.1875 1.375 0.9375 2.1625-0.25 0.7875-1.0375 1.3-2.05 1.3h-2.7c-0.2375 0.9625-1.1 1.675-2.125 1.675-1.2125 0-2.2-0.9875-2.2-2.2 0-1.2125 0.9875-2.1875 2.2-2.1875 1.025 0 1.8875 0.7125 2.125 1.6625h2.7c0.6625 0 0.9625-0.3125 1.05-0.5625 0.075-0.2625 0.0125-0.65-0.4875-0.9625l-3.9875-2.325-0.0125-0.0125c-0.8375-0.5125-1.1875-1.375-0.9375-2.1625 0.25-0.7875 1.0375-1.3 2.05-1.3h2.7c0.2375-0.9625 1.1-1.675 2.125-1.675zM4.3375 10.525c-0.6375 0-1.15 0.5125-1.15 1.1375 0 0.6375 0.5125 1.15 1.15 1.15 0.625 0 1.1375-0.5125 1.1375-1.15 0-0.625-0.5125-1.1375-1.1375-1.1375zM11.6625 3.1875c-0.625 0-1.1375 0.5125-1.1375 1.15 0 0.625 0.5125 1.1375 1.1375 1.1375 0.6375 0 1.15-0.5125 1.15-1.1375 0-0.6375-0.5125-1.15-1.15-1.15z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { i: i })
  },
  Y79t(e, t, n) {
    let i = (0, n("xvF4").a)({
      name: "paintbrush-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.974609, y: 2.038086, width: 11.985718, height: 11.986572 },
        visualBounds: { x: 1.974609, y: 2.038086, width: 11.985718, height: 11.986572 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.974609, y: 2.038086, width: 11.985718, height: 11.986572 },
        center: { x: 7.967468, y: 8.031372 },
        insets: { top: 2.038086, right: 2.039673, bottom: 1.975342, left: 1.974609 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.967468, y: 8.031372 }, foreground: { x: 7.967468, y: 8.031372 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10.875 2.375c0.8-0.55 1.8375-0.4 2.5 0.25 0.65 0.6625 0.8 1.7 0.25 2.5-1.6 2.3125-3.6625 4.35-5.9375 5.975 0 0.0375 0 0.0625 0 0.0875 0 1.3375-0.925 2.5625-2.3125 2.75-0.1625 0.025-0.325 0.0375-0.4875 0.05-0.475 0.0375-1.075 0.0375-1.55 0.0375-0.2375-0.0125-0.4375-0.0125-0.5875-0.025-0.075 0-0.1375 0-0.175 0-0.025-0.0125-0.0375-0.0125-0.05-0.0125-0.0125 0-0.0125 0-0.0125 0h-0.0125l-0.4625-0.025-0.025-0.4625v-0.0125c0 0 0 0 0-0.0125 0-0.0125 0-0.025-0.0125-0.05 0-0.0375 0-0.1 0-0.175-0.0125-0.15-0.0125-0.35-0.025-0.5875 0-0.475 0-1.075 0.0375-1.55 0.0125-0.1625 0.025-0.325 0.05-0.4875 0.1875-1.3875 1.4125-2.3125 2.75-2.3125 0.025 0 0.05 0 0.0875 0 1.625-2.275 3.6625-4.3375 5.975-5.9375zM4.8125 9.3625c-0.875 0-1.6 0.6-1.7125 1.4-0.0125 0.15-0.0375 0.3-0.05 0.425-0.025 0.425-0.025 0.9875-0.025 1.45 0.0125 0.1125 0.0125 0.225 0.0125 0.325 0.1 0 0.2125 0 0.325 0.0125 0.4625 0 1.025 0 1.4375-0.0375 0.1375 0 0.2875-0.025 0.4375-0.0375 0.8-0.1125 1.4-0.8375 1.4-1.7125 0-1.0125-0.8125-1.825-1.825-1.825zM12.625 3.375c-0.325-0.325-0.8-0.375-1.15-0.1375-2.0875 1.4375-3.95 3.2875-5.475 5.3375 0.6375 0.2875 1.1375 0.7875 1.425 1.4125 2.05-1.5125 3.9-3.375 5.3375-5.4625 0.2375-0.35 0.1875-0.8375-0.1375-1.15z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { _: i })
  },
}
//# sourceMappingURL=416871.d9f8100857.js.map
