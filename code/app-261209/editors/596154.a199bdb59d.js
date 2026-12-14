export const __rspack_esm_ids = [596154]
export const __webpack_modules__ = {
  Q9a5(e, t, n) {
    var r = n("alUj"),
      l = n("niyd"),
      a = n("UdoL"),
      o = n("eLzw"),
      i = n("uNhY")
    n.d(
      t,
      {},
      {
        e: function (e) {
          let t,
            n,
            s,
            u,
            d,
            c = (0, l.c)(13),
            { path: m, contents: f, cacheKey: h, line: p, onPostRender: v } = e
          return (
            c[0] !== h || c[1] !== f || c[2] !== m
              ? ((t = { name: m, contents: f, cacheKey: h }), (c[0] = h), (c[1] = f), (c[2] = m), (c[3] = t))
              : (t = c[3]),
            c[4] !== p ? ((n = p ? { start: p, end: p } : null), (c[4] = p), (c[5] = n)) : (n = c[5]),
            c[6] === Symbol.for("react.memo_cache_sentinel") ? ((s = (0, i.S)()), (c[6] = s)) : (s = c[6]),
            c[7] !== v
              ? ((u = { preferredHighlighter: s, disableFileHeader: !0, onPostRender: v }), (c[7] = v), (c[8] = u))
              : (u = c[8]),
            c[9] !== t || c[10] !== n || c[11] !== u
              ? ((d = (0, r.jsx)("div", {
                  className: "h-full overflow-auto",
                  children: (0, r.jsx)(o.U, { children: (0, r.jsx)(a.Z, { file: t, selectedLines: n, options: u }) }),
                })),
                (c[9] = t),
                (c[10] = n),
                (c[11] = u),
                (c[12] = d))
              : (d = c[12]),
            d
          )
        },
      },
    )
  },
  jJxE(e, t, n) {
    n.d(t, { ZipFileViewer: () => q })
    var r = n("alUj"),
      l = n("niyd"),
      a = n("Qj3r"),
      o = n("kjzf"),
      i = n("fo2r"),
      s = n("Siqm"),
      u = n("fGzQ"),
      d = n("tSEg"),
      c = n("gTKF"),
      m = n("yI91"),
      f = n("v2mk"),
      h = n("rvFo"),
      p = n("MOsl"),
      v = n("OFFK"),
      x = n("zKw6"),
      g = n.n(x),
      w = n("meUz"),
      b = n("j6Ud")
    let y = w.PL_
    class S extends Error {
      reason
      constructor(e) {
        ;(super(`ZIP preview: ${e}`), (this.reason = e))
      }
    }
    async function j(e) {
      if (e.byteLength > y) throw new S("too-large")
      let {
          ZipReader: t,
          Uint8ArrayReader: r,
          Uint8ArrayWriter: l,
          ERR_ENCRYPTED_CENTRAL_DIRECTORY: a,
        } = await n.e(123986).then(() => n("Q651")),
        o = new t(new r(e), { checkCrc32: !0, useWebWorkers: !1, normalizeFilename: (e) => e.replaceAll("\\", "/") }),
        i = new Map(),
        s = 0
      try {
        for await (let e of o.getEntriesGenerator()) {
          if (++s > 1e4 || e.filename.length > 4096) throw new S("too-large")
          let t = e.filename.split("/")
          if (e.filename.startsWith("/") || e.filename.includes("\0") || t.includes("..")) throw new S("invalid")
          if (t.length > 64) throw new S("too-large")
          let n = g().posix.normalize(e.filename).replace(/\/$/u, "")
          if (/^[a-z]:/iu.test(n) || ("." === n && !e.directory)) throw new S("invalid")
          let r = e.directory ? null : e
          for (; "." !== n;) {
            let e = i.get(n)
            if (void 0 !== e) {
              if (null != e || null != r) throw new S("invalid")
              break
            }
            if ((i.set(n, r), i.size > 1e4)) throw new S("too-large")
            ;((n = g().posix.dirname(n)), (r = null))
          }
        }
      } catch (e) {
        if (e instanceof S) throw e
        throw new S(e instanceof Error && e.message === a ? "encrypted" : "invalid")
      }
      return {
        paths: Array.from(i, ([e, t]) => (null == t ? e + "/" : e)),
        async readFile(e, t) {
          t?.throwIfAborted()
          let n = i.get(e)
          if (!n) throw new S("invalid")
          if (n.encrypted) throw new S("encrypted")
          if (n.symlink || (0 !== n.compressionMethod && 8 !== n.compressionMethod)) throw new S("unsupported")
          if (n.uncompressedSize > b.R) throw new S("too-large")
          try {
            return await n.getData(new l(), { signal: t })
          } catch {
            throw (t?.throwIfAborted(), new S("invalid"))
          }
        },
      }
    }
    var k = n("AApV"),
      M = n("IDNd"),
      P = n("RU3e"),
      E = n("nAYi"),
      D = n("Bbed"),
      _ = n("Q9a5"),
      C = n("bWX0")
    n("aXWg")
    var T = n("mQe5"),
      I = n("Mqhc"),
      N = n("AG2W"),
      A = n("bnxy")
    let F = (0, D._)(async () => (await Promise.all([n.e(550774), n.e(31709)]).then(() => n("h0rf"))).PdfPreviewPanel, {
      fallback: (0, r.jsx)(p.Q, { kind: "document" }),
      errorFallback: ({ errorFallback: e }) => e,
    })
    function R(e) {
      let t,
        n,
        a,
        o = (0, l.c)(19),
        { bytes: i, contentKind: s, mimeType: u, path: d, errorFallback: c } = e
      if ((0, f.E)(s, "image", "audio", "video")) {
        let e
        return (
          o[0] !== i || o[1] !== s || o[2] !== c || o[3] !== u || o[4] !== d
            ? ((e = (0, r.jsx)(L, { bytes: i, contentKind: s, mimeType: u, path: d, errorFallback: c }, d)),
              (o[0] = i),
              (o[1] = s),
              (o[2] = c),
              (o[3] = u),
              (o[4] = d),
              (o[5] = e))
            : (e = o[5]),
          e
        )
      }
      if ("pdf" === s) {
        let e, t
        return (
          o[6] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, r.jsx)(p.Q, { kind: "document" })), (o[6] = e))
            : (e = o[6]),
          o[7] !== i || o[8] !== c || o[9] !== d
            ? ((t = (0, r.jsx)("div", {
                className: "h-full overflow-auto bg-surface",
                children: (0, r.jsx)(F, { errorFallback: c, loadingFallback: e, isLoading: !1, source: i }, d),
              })),
              (o[7] = i),
              (o[8] = c),
              (o[9] = d),
              (o[10] = t))
            : (t = o[10]),
          t
        )
      }
      if (0 !== i.length && "text" !== s) return c
      if (
        (o[11] !== i
          ? ((t = new TextDecoder().decode(i)),
            (n = i.length <= 131072 && (0, T.Xs)(t, 2001).length <= 2e3),
            (o[11] = i),
            (o[12] = t),
            (o[13] = n))
          : ((t = o[12]), (n = o[13])),
        n)
      ) {
        let e
        return (
          o[14] !== t || o[15] !== d
            ? ((e = (0, C.e$)(d)
                ? (0, r.jsx)("div", {
                    className: "h-full overflow-auto bg-surface",
                    children: (0, r.jsx)(N.S, { markdown: t }),
                  })
                : (0, r.jsx)(_.e, { path: d, contents: t })),
              (o[14] = t),
              (o[15] = d),
              (o[16] = e))
            : (e = o[16]),
          e
        )
      }
      return (
        o[17] !== t
          ? ((a = (0, r.jsx)("pre", {
              className:
                "h-full min-h-0 overflow-auto p-4 font-mono text-sm whitespace-pre-wrap text-default select-text",
              dir: "ltr",
              children: t,
            })),
            (o[17] = t),
            (o[18] = a))
          : (a = o[18]),
        a
      )
    }
    function L(e) {
      let t,
        n,
        a,
        o,
        s,
        u,
        d = (0, l.c)(20),
        { bytes: c, contentKind: f, mimeType: h, path: p, errorFallback: v } = e,
        x = (0, k.useContext)(M.Gc),
        g = (0, i.Ul)(P.PT),
        [w, b] = (0, k.useState)(!1)
      if (!x || !g) return null
      if (w || null == h) return v
      d[0] !== p ? ((t = (0, A.Q0)(p)), (d[0] = p), (d[1] = t)) : (t = d[1])
      let y = t
      d[2] !== c ? ((n = (0, m.i)(c)), (d[2] = c), (d[3] = n)) : (n = d[3])
      let S = `data:${h};base64,${n}`
      return (
        d[4] !== f || d[5] !== y || d[6] !== S
          ? ((a =
              "image" === f &&
              (0, r.jsx)("img", {
                alt: y,
                className: "max-h-full max-w-full object-contain",
                onError: () => b(!0),
                src: S,
              })),
            (d[4] = f),
            (d[5] = y),
            (d[6] = S),
            (d[7] = a))
          : (a = d[7]),
        d[8] !== f || d[9] !== y || d[10] !== S
          ? ((o =
              "audio" === f &&
              (0, r.jsx)(E.Y, { className: "max-w-lg", label: y, onError: () => b(!0), src: S, status: "ready" })),
            (d[8] = f),
            (d[9] = y),
            (d[10] = S),
            (d[11] = o))
          : (o = d[11]),
        d[12] !== f || d[13] !== y || d[14] !== S
          ? ((s =
              "video" === f &&
              (0, r.jsx)(I.MarkdownVideoPlayer, {
                allowWide: !0,
                label: y,
                onError: () => b(!0),
                sizing: "container",
                src: S,
              })),
            (d[12] = f),
            (d[13] = y),
            (d[14] = S),
            (d[15] = s))
          : (s = d[15]),
        d[16] !== a || d[17] !== o || d[18] !== s
          ? ((u = (0, r.jsxs)("div", {
              className: "flex h-full min-h-0 items-center justify-center overflow-auto p-4",
              children: [a, o, s],
            })),
            (d[16] = a),
            (d[17] = o),
            (d[18] = s),
            (d[19] = u))
          : (u = d[19]),
        u
      )
    }
    var z = n("Uokk"),
      V = n("HdSb"),
      K = n("exPx"),
      U = n("kHmz"),
      B = n("CTmO")
    function Q(e) {
      let t,
        n,
        a,
        o,
        i,
        s = (0, l.c)(18),
        { paths: u, selectedPath: d, onSelectMember: c } = e,
        [m, f] = (0, k.useState)("")
      s[0] !== m ? ((t = m.trim()), (s[0] = m), (s[1] = t)) : (t = s[1])
      let h = "" !== t
      s[2] !== h || s[3] !== u || s[4] !== m
        ? ((n = h ? (0, V.F)(u.map(W), m).map(O) : u), (s[2] = h), (s[3] = u), (s[4] = m), (s[5] = n))
        : (n = s[5])
      let p = n
      return (
        s[6] !== m ? ((a = { searchQuery: m, onQueryChange: f }), (s[6] = m), (s[7] = a)) : (a = s[7]),
        s[8] !== h || s[9] !== p || s[10] !== c || s[11] !== u || s[12] !== m || s[13] !== d
          ? ((o =
              0 === p.length
                ? (0, r.jsx)("div", {
                    className: "px-2 py-2 text-start text-base text-codex-description",
                    children: h
                      ? (0, r.jsx)(z.A, {
                          id: "thread.fileTreePanel.noMatchingFiles",
                          defaultMessage: "No matching files",
                        })
                      : (0, r.jsx)(z.A, {
                          id: "threadSidePanel.workspaceBrowser.empty",
                          defaultMessage: "No files in this folder",
                        }),
                  })
                : (0, r.jsx)(K.BaseFileTree, {
                    cwd: null,
                    contextMenuEnabled: !1,
                    highlightTestFiles: !0,
                    initialExpandedPaths: u.filter((e) => e.endsWith("/") && (h || d?.startsWith(e))).map(H),
                    onSelectionChange: (e) => {
                      let t = e.find((e) => !e.endsWith("/") && u.includes(e))
                      null != t && c(t)
                    },
                    onDoubleClick: (e) => {
                      let t = (0, B.t)(e.nativeEvent)
                      null != t && u.includes(t) && c(t, { isPreview: !1 })
                    },
                    selectedPath: d,
                    revealSelectedPath: !0,
                    paths: p,
                    resetKey: m,
                  })),
            (s[8] = h),
            (s[9] = p),
            (s[10] = c),
            (s[11] = u),
            (s[12] = m),
            (s[13] = d),
            (s[14] = o))
          : (o = s[14]),
        s[15] !== a || s[16] !== o
          ? ((i = (0, r.jsx)(U.b, { search: a, children: o })), (s[15] = a), (s[16] = o), (s[17] = i))
          : (i = s[17]),
        i
      )
    }
    function H(e) {
      return e.slice(0, -1)
    }
    function O(e) {
      let { displayPath: t } = e
      return t
    }
    function W(e) {
      return { displayPath: e }
    }
    function q(e) {
      let t,
        n,
        x,
        g,
        w,
        b,
        k,
        M,
        P,
        E,
        D,
        _ = (0, l.c)(61),
        {
          hostId: C,
          environmentId: T,
          path: I,
          isHosted: N,
          mtimeMs: A,
          sizeBytes: F,
          errorFallback: L,
          memberPath: z,
          onSelectMember: V,
          renderPreview: K,
        } = e,
        U = (0, i.gh)(d.GD)
      _[0] !== U.value ? ((t = (0, d.Qm)(U.value) ?? void 0), (_[0] = U.value), (_[1] = t)) : (t = _[1])
      let B = t
      _[2] !== T || _[3] !== B
        ? ((n = { conversationId: B, environmentId: T }), (_[2] = T), (_[3] = B), (_[4] = n))
        : (n = _[4])
      let H = (0, i._U)(c.threadFileRequestContext$, n)
      _[5] !== H || _[6] !== T || _[7] !== C || _[8] !== I
        ? ((x = { ...H, hostId: C, environmentId: T, path: I, maxBytes: y }),
          (_[5] = H),
          (_[6] = T),
          (_[7] = C),
          (_[8] = I),
          (_[9] = x))
        : (x = _[9])
      let O = x
      _[10] !== A || _[11] !== O || _[12] !== F || _[13] !== B
        ? ((g = ["zip-directory", O, B, A, F]), (_[10] = A), (_[11] = O), (_[12] = F), (_[13] = B), (_[14] = g))
        : (g = _[14])
      let W = g
      ;(_[15] !== T || _[16] !== N || _[17] !== I || _[18] !== O || _[19] !== U || _[20] !== F || _[21] !== B
        ? ((w = async (e) => {
            let { signal: t } = e
            if (null != F && F > y) throw new S("too-large")
            if (N) return j(await (0, v.DI)(U, { environmentId: T, path: I, threadId: B }, y, t))
            let n = await (0, u.H9)(O, t)
            if (n.tooLarge) throw new S("too-large")
            if (null == n.contentsBase64) throw Error("ZIP contents unavailable")
            return (t.throwIfAborted(), j((0, m.K)(n.contentsBase64)))
          }),
          (_[15] = T),
          (_[16] = N),
          (_[17] = I),
          (_[18] = O),
          (_[19] = U),
          (_[20] = F),
          (_[21] = B),
          (_[22] = w))
        : (w = _[22]),
        _[23] !== W || _[24] !== w
          ? ((b = { queryKey: W, queryFn: w, gcTime: 0, retry: !1, staleTime: h.D.INFINITE }),
            (_[23] = W),
            (_[24] = w),
            (_[25] = b))
          : (b = _[25]))
      let { data: q, error: $, dataUpdatedAt: G } = (0, a.I)(b)
      ;(_[26] !== G || _[27] !== z || _[28] !== W
        ? ((k = ["zip-member", W, G, z]), (_[26] = G), (_[27] = z), (_[28] = W), (_[29] = k))
        : (k = _[29]),
        _[30] !== q || _[31] !== z
          ? ((M =
              null == q || null == z
                ? o.hT
                : async (e) => {
                    let { signal: t } = e,
                      n = await q.readFile(z, t),
                      r = n.subarray(0, 4096),
                      l = await (0, s.P)(r),
                      a = (0, f.E)(l, "image", "audio", "video") ? await (0, s.V)(r) : null
                    return { bytes: n, contentKind: l, mimeType: a }
                  }),
            (_[30] = q),
            (_[31] = z),
            (_[32] = M))
          : (M = _[32]),
        _[33] !== k || _[34] !== M
          ? ((P = { queryKey: k, queryFn: M, gcTime: 0, retry: !1, staleTime: h.D.INFINITE }),
            (_[33] = k),
            (_[34] = M),
            (_[35] = P))
          : (P = _[35]))
      let { data: X, error: Y } = (0, a.I)(P),
        Z = z ?? ""
      if (
        (_[36] !== q?.paths ? ((E = q?.paths ?? []), (_[36] = q?.paths), (_[37] = E)) : (E = _[37]),
        _[38] !== q ||
          _[39] !== G ||
          _[40] !== $ ||
          _[41] !== L ||
          _[42] !== X ||
          _[43] !== Y ||
          _[44] !== z ||
          _[45] !== V ||
          _[46] !== K ||
          _[47] !== Z ||
          _[48] !== E)
      ) {
        let e,
          t = { path: Z, paths: E, onSelectFile: V }
        _[50] !== q || _[51] !== z || _[52] !== V
          ? ((e = null == q ? null : (0, r.jsx)(Q, { paths: q.paths, selectedPath: z, onSelectMember: V })),
            (_[50] = q),
            (_[51] = z),
            (_[52] = V),
            (_[53] = e))
          : (e = _[53])
        let n = e,
          l = null
        if (null != $ || null != Y) l = L
        else if (null == q || (null != z && null == X)) {
          let e,
            t = null == q ? "document" : "code"
          ;(_[54] !== t ? ((e = (0, r.jsx)(p.Q, { kind: t })), (_[54] = t), (_[55] = e)) : (e = _[55]), (l = e))
        } else if (null != z && null != X) {
          let e,
            t = `${z}:${G}`
          ;(_[56] !== L || _[57] !== X || _[58] !== z || _[59] !== t
            ? ((e = (0, r.jsx)(R, { path: z, ...X, errorFallback: L }, t)),
              (_[56] = L),
              (_[57] = X),
              (_[58] = z),
              (_[59] = t),
              (_[60] = e))
            : (e = _[60]),
            (l = e))
        }
        ;((D = K(l, t, n)),
          (_[38] = q),
          (_[39] = G),
          (_[40] = $),
          (_[41] = L),
          (_[42] = X),
          (_[43] = Y),
          (_[44] = z),
          (_[45] = V),
          (_[46] = K),
          (_[47] = Z),
          (_[48] = E),
          (_[49] = D))
      } else D = _[49]
      return D
    }
  },
  Mqhc(e, t, n) {
    n.d(t, { MarkdownVideoPlayer: () => k })
    var r = n("alUj"),
      l = n("niyd"),
      a = n("JyQW"),
      o = n("hXl1"),
      i = n("pfGX"),
      s = n("QvDN"),
      u = n("Snxv"),
      d = n("on57"),
      c = n("AApV"),
      m = n("VsZQ"),
      f = n("Uokk"),
      h = n("ygO2"),
      p = n("MrQ5"),
      v = n("HOLv"),
      x = n("bVeK"),
      g = n("nzx4"),
      w = n("YTSA"),
      b = n("sMz9"),
      y = n("S7UD"),
      S = n("HgLj"),
      j = n("dCE2")
    function k(e) {
      let t,
        n,
        a,
        u,
        h,
        k,
        _,
        C,
        T,
        I,
        N,
        A,
        F,
        R,
        L,
        z,
        V,
        K,
        U,
        B,
        Q,
        H,
        O,
        W,
        q,
        $,
        G,
        X,
        Y,
        Z,
        J,
        ee,
        et,
        en,
        er,
        el,
        ea,
        eo,
        ei,
        es,
        eu,
        ed,
        ec,
        em,
        ef,
        eh,
        ep,
        ev,
        ex,
        eg,
        ew,
        eb,
        ey,
        eS,
        ej,
        ek,
        eM,
        eP,
        eE,
        eD,
        e_,
        eC,
        eT,
        eI,
        eN,
        eA,
        eF,
        eR,
        eL,
        ez,
        eV,
        eK,
        eU,
        eB,
        eQ,
        eH,
        eO,
        eW,
        eq,
        e$ = (0, l.c)(227),
        {
          ref: eG,
          allowWide: eX,
          allowFullscreen: eY,
          autoPlay: eZ,
          className: eJ,
          defaultMuted: e1,
          durationHint: e0,
          height: e2,
          label: e5,
          onDurationChange: e3,
          onError: e4,
          onExpand: e6,
          onLoadedMetadata: e7,
          onLoadedData: e8,
          onPlaying: e9,
          onResize: te,
          onSaveCopy: tt,
          presentation: tn,
          poster: tr,
          preload: tl,
          previewPlaceholder: ta,
          previewLoading: to,
          sizing: ti,
          src: ts,
          sourceUrl: tu,
          title: td,
          transparentBackground: tc,
          videoStyle: tm,
          width: tf,
        } = e,
        th = void 0 === eY || eY,
        tp = void 0 === e0 ? 0 : e0,
        tv = void 0 === tl ? "metadata" : tl,
        tx = void 0 !== tc && tc,
        tg = "content" === ti ? (tu ?? ts) : void 0
      e$[0] !== tg || e$[1] !== e2 || e$[2] !== tf
        ? ((t = null == tf && null == e2 ? (0, j.I3)(tg) : void 0),
          (e$[0] = tg),
          (e$[1] = e2),
          (e$[2] = tf),
          (e$[3] = t))
        : (t = e$[3])
      let tw = t,
        tb = (0, m.A)(),
        ty = (0, c.useRef)(null),
        tS = (0, c.useRef)(null),
        [tj, tk] = (0, c.useState)(null),
        [tM, tP] = (0, c.useState)(!1),
        [tE, tD] = (0, c.useState)(0),
        [t_, tC] = (0, c.useState)(0),
        [tT, tI] = (0, c.useState)(!1),
        [tN, tA] = (0, c.useState)(1),
        [tF, tR] = (0, c.useState)(void 0 !== e1 && e1),
        [tL, tz] = (0, c.useState)(1),
        [tV, tK] = (0, c.useState)(null),
        [tU, tB] = (0, c.useState)(!1),
        tQ = "overlay" === (void 0 === tn ? "below" : tn),
        tH = tM ? tj : void 0,
        tO = tQ || tU,
        [tW, tq] = (0, c.useState)(!1),
        [t$, tG] = (0, c.useState)(!1),
        [tX, tY] = (0, c.useState)(!1),
        tZ = (0, y.ax)(ts) ? ts : void 0,
        tJ = (0, c.useEffectEvent)(e4)
      ;(e$[4] !== tZ || e$[5] !== tJ
        ? ((n = () => {
            let e = ty.current
            if (null != e && null != tZ) return (0, y.Kr)(e, tZ, () => tJ(e))
          }),
          (e$[4] = tZ),
          (e$[5] = tJ),
          (e$[6] = n))
        : (n = e$[6]),
        e$[7] !== tZ ? ((a = [tZ]), (e$[7] = tZ), (e$[8] = a)) : (a = e$[8]),
        (0, c.useEffect)(n, a),
        e$[9] !== tj
          ? ((u = () => {
              if (null == tj) return
              let e = tj.ownerDocument,
                t = () => {
                  ;(tP(e.fullscreenElement === tj), e.fullscreenElement === tj && ty.current?.focus())
                }
              return (e.addEventListener("fullscreenchange", t), () => e.removeEventListener("fullscreenchange", t))
            }),
            (h = [tj]),
            (e$[9] = tj),
            (e$[10] = u),
            (e$[11] = h))
          : ((u = e$[10]), (h = e$[11])),
        (0, c.useEffect)(u, h),
        e$[12] !== tX || e$[13] !== tQ || e$[14] !== tT || e$[15] !== tj
          ? ((k = () => {
              if (null == tj || !tQ || !tT || tX) return
              let e = window.setTimeout(() => tG(!0), 2500),
                t = () => {
                  ;(tG(!1), window.clearTimeout(e), (e = window.setTimeout(() => tG(!0), 2500)))
                }
              return (
                tj.addEventListener("pointermove", t),
                tj.addEventListener("pointerdown", t),
                tj.addEventListener("keydown", t),
                () => {
                  ;(window.clearTimeout(e),
                    tj.removeEventListener("pointermove", t),
                    tj.removeEventListener("pointerdown", t),
                    tj.removeEventListener("keydown", t))
                }
              )
            }),
            (_ = [tj, tQ, tT, tX]),
            (e$[12] = tX),
            (e$[13] = tQ),
            (e$[14] = tT),
            (e$[15] = tj),
            (e$[16] = k),
            (e$[17] = _))
          : ((k = e$[16]), (_ = e$[17])),
        (0, c.useEffect)(k, _),
        e$[18] !== tp ? ((C = Number.isFinite(tp) ? Math.max(0, tp) : 0), (e$[18] = tp), (e$[19] = C)) : (C = e$[19]))
      let t1 = C,
        t0 = Math.floor(tE),
        t2 = Math.floor(t_ || t1)
      e$[20] !== t0 || e$[21] !== t2 || e$[22] !== tb
        ? ((T = tb.formatMessage(
            { id: "markdown.video.progress", defaultMessage: "{currentTime} / {duration}" },
            { currentTime: D(t0), duration: D(t2) },
          )),
          (e$[20] = t0),
          (e$[21] = t2),
          (e$[22] = tb),
          (e$[23] = T))
        : (T = e$[23])
      let t5 = T
      e$[24] === Symbol.for("react.memo_cache_sentinel")
        ? ((I = (e) => {
            ;(tK(null), e.catch(() => tK("retry")))
          }),
          (e$[24] = I))
        : (I = e$[24])
      let t3 = I
      e$[25] === Symbol.for("react.memo_cache_sentinel")
        ? ((N = () => {
            let e = ty.current
            null != e && (e.paused ? t3(e.play()) : (tK(null), e.pause()))
          }),
          (e$[25] = N))
        : (N = e$[25])
      let t4 = N
      e$[26] === Symbol.for("react.memo_cache_sentinel")
        ? ((A = (e) => {
            let t = tS.current
            if (null == t || t.pointerId !== e.pointerId) return
            tS.current = null
            let n = ty.current
            t.wasPlaying && null != n && t3(n.play())
          }),
          (e$[26] = A))
        : (A = e$[26])
      let t6 = A
      e$[27] !== e6 || e$[28] !== tj
        ? ((F = () => {
            null != e6 && null != ty.current
              ? e6(ty.current)
              : null != tj &&
                t3(
                  tj.ownerDocument.fullscreenElement === tj
                    ? tj.ownerDocument.exitFullscreen()
                    : tj.requestFullscreen(),
                )
          }),
          (e$[27] = e6),
          (e$[28] = tj),
          (e$[29] = F))
        : (F = e$[29])
      let t7 = F
      e$[30] === Symbol.for("react.memo_cache_sentinel")
        ? ((R = () => {
            let e = ty.current
            if (null == e) return
            if (e.ownerDocument.pictureInPictureElement === e) return void t3(e.ownerDocument.exitPictureInPicture())
            tK(null)
            let t = e.currentSrc
            e.requestPictureInPicture().catch((n) => {
              e.currentSrc === t &&
                (n instanceof DOMException && "NotSupportedError" === n.name ? (tB(!0), tK("pip")) : tK("retry"))
            })
          }),
          (e$[30] = R))
        : (R = e$[30])
      let t8 = R,
        t9 = tF ? 0 : tN,
        ne = 0 === t9 ? x.sbY : x.BOJ
      e$[31] !== tb
        ? ((L = tb.formatMessage({ id: "markdown.video.volume", defaultMessage: "Video volume" })),
          (e$[31] = tb),
          (e$[32] = L))
        : (L = e$[32])
      let nt = L
      e$[33] !== tb || e$[34] !== tT
        ? ((z = tT
            ? tb.formatMessage({ id: "markdown.video.pause", defaultMessage: "Pause video" })
            : tb.formatMessage({ id: "markdown.video.play", defaultMessage: "Play video" })),
          (e$[33] = tb),
          (e$[34] = tT),
          (e$[35] = z))
        : (z = e$[35])
      let nn = z
      e$[36] !== tb || e$[37] !== tM
        ? ((V = tM
            ? tb.formatMessage({ id: "markdown.video.exitFullscreen", defaultMessage: "Exit fullscreen" })
            : tb.formatMessage({ id: "markdown.video.fullscreen", defaultMessage: "Fullscreen" })),
          (e$[36] = tb),
          (e$[37] = tM),
          (e$[38] = V))
        : (V = e$[38])
      let nr = V
      e$[39] !== tw || e$[40] !== tM
        ? ((K = tw && !tM ? { width: tw.width } : void 0), (e$[39] = tw), (e$[40] = tM), (e$[41] = K))
        : (K = e$[41])
      let nl = tQ && "overlay-k_Dc2T",
        na = tQ ? "relative aspect-video rounded-md" : "bg-surface",
        no = tQ && !tx && "bg-media-background",
        ni = "container" === ti ? "size-full" : "my-3 w-fit rounded-md shadow-md",
        ns =
          "content" === ti &&
          (eX
            ? "max-h-[var(--markdown-wide-block-max-height)] max-w-full"
            : "max-h-[min(48vh,32rem)] max-w-[min(100%,44rem)]")
      e$[42] !== eJ || e$[43] !== nl || e$[44] !== na || e$[45] !== no || e$[46] !== ni || e$[47] !== ns
        ? ((U = (0, d.A)("player-W1zENa", nl, "flex min-h-0 min-w-0 flex-col overflow-hidden", na, no, ni, ns, eJ)),
          (e$[42] = eJ),
          (e$[43] = nl),
          (e$[44] = na),
          (e$[45] = no),
          (e$[46] = ni),
          (e$[47] = ns),
          (e$[48] = U))
        : (U = e$[48])
      let nu = tQ && !tx ? "dark" : void 0,
        nd = to || void 0,
        nc = (tT && t$ && !tX && !tV) || void 0
      ;(e$[49] !== tX || e$[50] !== t7
        ? ((B = (e) => {
            "Escape" !== e.key ||
              tX ||
              e.currentTarget.ownerDocument.fullscreenElement !== e.currentTarget ||
              (e.preventDefault(), e.stopPropagation(), t7())
          }),
          (e$[49] = tX),
          (e$[50] = t7),
          (e$[51] = B))
        : (B = e$[51]),
        e$[52] !== eG
          ? ((Q = (0, S.P)((e) => {
              if (((ty.current = e), null != e)) {
                let t = e.duration
                tC(Number.isFinite(t) && t > 0 ? t : 0)
              }
            }, eG)),
            (e$[52] = eG),
            (e$[53] = Q))
          : (Q = e$[53]))
      let nm = null == tZ ? ts : void 0,
        nf = tf ?? tw?.width,
        nh = e2 ?? tw?.height
      ;(e$[54] === Symbol.for("react.memo_cache_sentinel")
        ? ((H = () => {
            ;(tB(!1), tK(null))
          }),
          (e$[54] = H))
        : (H = e$[54]),
        e$[55] === Symbol.for("react.memo_cache_sentinel")
          ? ((O = (e) => {
              ;(0, w.O)(e.key) && (e.preventDefault(), e.repeat || t4())
            }),
            (e$[55] = O))
          : (O = e$[55]),
        e$[56] !== e3
          ? ((W = (e) => {
              let t = e.currentTarget.duration
              ;(tC(Number.isFinite(t) && t > 0 ? t : 0), e3?.(e.currentTarget))
            }),
            (e$[56] = e3),
            (e$[57] = W))
          : (W = e$[57]),
        e$[58] === Symbol.for("react.memo_cache_sentinel")
          ? ((q = (e) => {
              tD(e.currentTarget.currentTime)
            }),
            ($ = () => {
              ;(tG(!1), tI(!0), tK(null))
            }),
            (e$[58] = q),
            (e$[59] = $))
          : ((q = e$[58]), ($ = e$[59])),
        e$[60] !== e9 ? ((G = (e) => e9?.(e.currentTarget)), (e$[60] = e9), (e$[61] = G)) : (G = e$[61]),
        e$[62] === Symbol.for("react.memo_cache_sentinel")
          ? ((X = () => tI(!1)),
            (Y = () => tI(!1)),
            (Z = (e) => {
              ;(tA(e.currentTarget.volume), tR(e.currentTarget.muted))
            }),
            (J = (e) => tz(e.currentTarget.playbackRate)),
            (e$[62] = X),
            (e$[63] = Y),
            (e$[64] = Z),
            (e$[65] = J))
          : ((X = e$[62]), (Y = e$[63]), (Z = e$[64]), (J = e$[65])),
        e$[66] !== e4 ? ((ee = (e) => e4(e.currentTarget)), (e$[66] = e4), (e$[67] = ee)) : (ee = e$[67]),
        e$[68] !== te ? ((et = (e) => te?.(e.currentTarget)), (e$[68] = te), (e$[69] = et)) : (et = e$[69]),
        e$[70] !== tg || e$[71] !== e7
          ? ((en = (e) => {
              let { currentTarget: t } = e
              ;((0, j.by)(tg, t.videoWidth, t.videoHeight), e7?.(t))
            }),
            (e$[70] = tg),
            (e$[71] = e7),
            (e$[72] = en))
          : (en = e$[72]),
        e$[73] !== e8 ? ((er = (e) => e8?.(e.currentTarget)), (e$[73] = e8), (e$[74] = er)) : (er = e$[74]),
        e$[75] !== eZ ||
        e$[76] !== tO ||
        e$[77] !== e5 ||
        e$[78] !== tF ||
        e$[79] !== tr ||
        e$[80] !== tv ||
        e$[81] !== Q ||
        e$[82] !== nm ||
        e$[83] !== nf ||
        e$[84] !== nh ||
        e$[85] !== W ||
        e$[86] !== G ||
        e$[87] !== ee ||
        e$[88] !== et ||
        e$[89] !== en ||
        e$[90] !== er ||
        e$[91] !== td ||
        e$[92] !== tm
          ? ((el = (0, r.jsx)("video", {
              ref: Q,
              className:
                "block min-h-0 w-full flex-1 cursor-interaction object-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
              src: nm,
              title: td,
              style: tm,
              width: nf,
              height: nh,
              "aria-label": e5,
              tabIndex: 0,
              disablePictureInPicture: tO,
              onLoadStart: H,
              autoPlay: eZ,
              muted: tF,
              playsInline: !0,
              poster: tr,
              preload: tv,
              onClick: t4,
              onKeyDown: O,
              onDurationChange: W,
              onTimeUpdate: q,
              onPlay: $,
              onPlaying: G,
              onPause: X,
              onEnded: Y,
              onVolumeChange: Z,
              onRateChange: J,
              onError: ee,
              onResize: et,
              onLoadedMetadata: en,
              onLoadedData: er,
            })),
            (e$[75] = eZ),
            (e$[76] = tO),
            (e$[77] = e5),
            (e$[78] = tF),
            (e$[79] = tr),
            (e$[80] = tv),
            (e$[81] = Q),
            (e$[82] = nm),
            (e$[83] = nf),
            (e$[84] = nh),
            (e$[85] = W),
            (e$[86] = G),
            (e$[87] = ee),
            (e$[88] = et),
            (e$[89] = en),
            (e$[90] = er),
            (e$[91] = td),
            (e$[92] = tm),
            (e$[93] = el))
          : (el = e$[93]),
        e$[94] !== tQ || e$[95] !== tT || e$[96] !== nn || e$[97] !== tH
          ? ((ea =
              tQ && !tT
                ? (0, r.jsx)(P, {
                    className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
                    color: "mediaOverlay",
                    portalContainer: tH,
                    label: nn,
                    onClick: t4,
                    children: (0, r.jsx)(v.I, { asset: s.k }),
                  })
                : null),
            (e$[94] = tQ),
            (e$[95] = tT),
            (e$[96] = nn),
            (e$[97] = tH),
            (e$[98] = ea))
          : (ea = e$[98]))
      let np = tQ && tx ? "dark" : void 0,
        nv = tQ ? "absolute inset-x-0 bottom-0 bg-media-background/80 text-media-foreground" : "border-t border-subtle"
      e$[99] !== nv
        ? ((eo = (0, d.A)("controls-aun7ma", "@container/video-controls shrink-0 select-none", nv)),
          (e$[99] = nv),
          (e$[100] = eo))
        : (eo = e$[100])
      let nx = tT ? i.F : s.k
      ;(e$[101] !== nx ? ((ei = (0, r.jsx)(v.I, { asset: nx })), (e$[101] = nx), (e$[102] = ei)) : (ei = e$[102]),
        e$[103] !== nn || e$[104] !== tH || e$[105] !== ei
          ? ((es = (0, r.jsx)(P, { portalContainer: tH, label: nn, onClick: t4, children: ei })),
            (e$[103] = nn),
            (e$[104] = tH),
            (e$[105] = ei),
            (e$[106] = es))
          : (es = e$[106]),
        e$[107] !== tb
          ? ((eu = tb.formatMessage({ id: "markdown.video.seek", defaultMessage: "Seek in video" })),
            (e$[107] = tb),
            (e$[108] = eu))
          : (eu = e$[108]))
      let ng = t_ <= 0,
        nw = t_ || 1,
        nb = Math.min(tE, t_)
      ;(e$[109] !== nb ? ((ed = [nb]), (e$[109] = nb), (e$[110] = ed)) : (ed = e$[110]),
        e$[111] !== t_ || e$[112] !== tQ
          ? ((ec = (e) => {
              let t = ty.current
              tQ &&
                t_ > 0 &&
                null != t &&
                ("ArrowRight" === e.key || "ArrowLeft" === e.key) &&
                (e.preventDefault(),
                (t.currentTime = Math.max(0, Math.min(t_, t.currentTime + ("ArrowRight" === e.key ? 5 : -5)))),
                tD(t.currentTime))
            }),
            (e$[111] = t_),
            (e$[112] = tQ),
            (e$[113] = ec))
          : (ec = e$[113]),
        e$[114] !== t_
          ? ((em = (e) => {
              let t = ty.current
              null == t ||
                t_ <= 0 ||
                0 !== e.button ||
                null != tS.current ||
                ((tS.current = { pointerId: e.pointerId, wasPlaying: !t.paused }), t.pause())
            }),
            (e$[114] = t_),
            (e$[115] = em))
          : (em = e$[115]),
        e$[116] === Symbol.for("react.memo_cache_sentinel")
          ? ((ef = (e) => {
              let [t] = e,
                n = ty.current
              null != n && null != t && ((n.currentTime = t), tD(n.currentTime))
            }),
            (e$[116] = ef))
          : (ef = e$[116]),
        e$[117] !== t5 ||
        e$[118] !== eu ||
        e$[119] !== ng ||
        e$[120] !== nw ||
        e$[121] !== ed ||
        e$[122] !== ec ||
        e$[123] !== em
          ? ((eh = (0, r.jsx)("span", {
              className: "flex min-w-0 flex-1 @max-xs/video-controls:order-first @max-xs/video-controls:basis-full",
              children: (0, r.jsx)(E, {
                label: eu,
                valueText: t5,
                disabled: ng,
                min: 0,
                max: nw,
                step: 0.1,
                value: ed,
                onKeyDown: ec,
                onPointerDownCapture: em,
                onPointerUp: t6,
                onPointerCancel: t6,
                onLostPointerCapture: t6,
                onValueChange: ef,
              }),
            })),
            (e$[117] = t5),
            (e$[118] = eu),
            (e$[119] = ng),
            (e$[120] = nw),
            (e$[121] = ed),
            (e$[122] = ec),
            (e$[123] = em),
            (e$[124] = eh))
          : (eh = e$[124]),
        e$[125] !== t5
          ? ((ep = (0, r.jsx)("span", {
              className: "shrink-0 text-xs whitespace-nowrap text-secondary tabular-nums",
              children: t5,
            })),
            (e$[125] = t5),
            (e$[126] = ep))
          : (ep = e$[126]),
        e$[127] === Symbol.for("react.memo_cache_sentinel")
          ? ((ev = (e) => {
              ;(tG(!1), tY(e))
            }),
            (e$[127] = ev))
          : (ev = e$[127]),
        e$[128] !== ne ? ((ex = (0, r.jsx)(ne, {})), (e$[128] = ne), (e$[129] = ex)) : (ex = e$[129]),
        e$[130] !== tH || e$[131] !== ex || e$[132] !== nt
          ? ((eg = (0, r.jsx)(g.Wv, {
              asChild: !0,
              children: (0, r.jsx)(P, { portalContainer: tH, label: nt, children: ex }),
            })),
            (e$[130] = tH),
            (e$[131] = ex),
            (e$[132] = nt),
            (e$[133] = eg))
          : (eg = e$[133]),
        e$[134] !== tb
          ? ((ew = tb.formatMessage({ id: "markdown.video.mute", defaultMessage: "Mute video" })),
            (e$[134] = tb),
            (e$[135] = ew))
          : (ew = e$[135]),
        e$[136] === Symbol.for("react.memo_cache_sentinel")
          ? ((eb = () => {
              let e = ty.current
              null != e && (e.muted = !e.muted)
            }),
            (e$[136] = eb))
          : (eb = e$[136]),
        e$[137] !== ne ? ((ey = (0, r.jsx)(ne, {})), (e$[137] = ne), (e$[138] = ey)) : (ey = e$[138]),
        e$[139] !== tF || e$[140] !== tH || e$[141] !== ew || e$[142] !== ey
          ? ((eS = (0, r.jsx)(P, { portalContainer: tH, label: ew, "aria-pressed": tF, onClick: eb, children: ey })),
            (e$[139] = tF),
            (e$[140] = tH),
            (e$[141] = ew),
            (e$[142] = ey),
            (e$[143] = eS))
          : (eS = e$[143]),
        e$[144] !== t9 || e$[145] !== tb
          ? ((ej = tb.formatNumber(t9, { style: "percent" })), (e$[144] = t9), (e$[145] = tb), (e$[146] = ej))
          : (ej = e$[146]),
        e$[147] !== t9 ? ((ek = [t9]), (e$[147] = t9), (e$[148] = ek)) : (ek = e$[148]),
        e$[149] === Symbol.for("react.memo_cache_sentinel")
          ? ((eM = (e) => {
              let [t] = e,
                n = ty.current
              null != n && null != t && ((n.volume = t), (n.muted = !1))
            }),
            (e$[149] = eM))
          : (eM = e$[149]),
        e$[150] !== ej || e$[151] !== ek || e$[152] !== nt
          ? ((eP = (0, r.jsx)(E, {
              label: nt,
              valueText: ej,
              min: 0,
              max: 1,
              step: 0.01,
              value: ek,
              onValueChange: eM,
            })),
            (e$[150] = ej),
            (e$[151] = ek),
            (e$[152] = nt),
            (e$[153] = eP))
          : (eP = e$[153]),
        e$[154] !== eS || e$[155] !== eP
          ? ((eE = (0, r.jsxs)("span", { className: "flex w-40 items-center gap-2", children: [eS, eP] })),
            (e$[154] = eS),
            (e$[155] = eP),
            (e$[156] = eE))
          : (eE = e$[156]),
        e$[157] !== tH || e$[158] !== eE || e$[159] !== nt
          ? ((eD = (0, r.jsx)(g.hl, {
              align: "end",
              side: "bottom",
              size: "content",
              variant: "menu",
              portalContainer: tH,
              "aria-label": nt,
              children: eE,
            })),
            (e$[157] = tH),
            (e$[158] = eE),
            (e$[159] = nt),
            (e$[160] = eD))
          : (eD = e$[160]),
        e$[161] !== eg || e$[162] !== eD
          ? ((e_ = (0, r.jsxs)(g.AM, { onOpenChange: ev, children: [eg, eD] })),
            (e$[161] = eg),
            (e$[162] = eD),
            (e$[163] = e_))
          : (e_ = e$[163]),
        e$[164] === Symbol.for("react.memo_cache_sentinel")
          ? ((eC = (e) => {
              ;(tG(!1), tY(e), e || tq(!1))
            }),
            (e$[164] = eC))
          : (eC = e$[164]),
        e$[165] !== tb
          ? ((eT = tb.formatMessage({ id: "markdown.video.options", defaultMessage: "Video options" })),
            (e$[165] = tb),
            (e$[166] = eT))
          : (eT = e$[166]),
        e$[167] === Symbol.for("react.memo_cache_sentinel")
          ? ((eI = (0, r.jsx)(x.l0Y, {})), (e$[167] = eI))
          : (eI = e$[167]),
        e$[168] !== tH || e$[169] !== eT
          ? ((eN = (0, r.jsx)(P, { portalContainer: tH, label: eT, children: eI })),
            (e$[168] = tH),
            (e$[169] = eT),
            (e$[170] = eN))
          : (eN = e$[170]),
        e$[171] !== tt
          ? ((eA =
              null != tt
                ? (0, r.jsxs)(r.Fragment, {
                    children: [
                      (0, r.jsx)(p.ms.Item, {
                        onSelect: () => t3(tt()),
                        children: (0, r.jsx)(f.A, {
                          id: "markdown.video.saveCopy",
                          defaultMessage: "Save video as\u2026",
                        }),
                      }),
                      (0, r.jsx)(p.ms.Separator, {}),
                    ],
                  })
                : null),
            (e$[171] = tt),
            (e$[172] = eA))
          : (eA = e$[172]),
        e$[173] !== tW || e$[174] !== tu
          ? ((eF =
              null != tu
                ? (0, r.jsxs)(r.Fragment, {
                    children: [
                      (0, r.jsx)(p.ms.Item, {
                        onSelect: (e) => {
                          ;(e.preventDefault(), (0, b.lW)(tu).then(tq))
                        },
                        children: tW
                          ? (0, r.jsx)(f.A, { id: "markdown.video.linkCopied", defaultMessage: "Link copied" })
                          : (0, r.jsx)(f.A, { id: "markdown.video.copyLink", defaultMessage: "Copy link" }),
                      }),
                      (0, r.jsx)(p.ms.Separator, {}),
                    ],
                  })
                : null),
            (e$[173] = tW),
            (e$[174] = tu),
            (e$[175] = eF))
          : (eF = e$[175]),
        e$[176] === Symbol.for("react.memo_cache_sentinel")
          ? ((eR = (0, r.jsx)(p.ms.SectionLabel, {
              children: (0, r.jsx)(f.A, { id: "markdown.video.speed", defaultMessage: "Playback speed" }),
            })),
            (e$[176] = eR))
          : (eR = e$[176]))
      let ny = String(tL)
      return (
        e$[177] === Symbol.for("react.memo_cache_sentinel")
          ? ((eL = (e) => {
              let t = ty.current
              null != t && (t.playbackRate = Number(e))
            }),
            (ez = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2].map(M)),
            (e$[177] = eL),
            (e$[178] = ez))
          : ((eL = e$[177]), (ez = e$[178])),
        e$[179] !== ny
          ? ((eV = (0, r.jsx)(p.ms.RadioGroup, { value: ny, onValueChange: eL, children: ez })),
            (e$[179] = ny),
            (e$[180] = eV))
          : (eV = e$[180]),
        e$[181] !== tO || e$[182] !== tj
          ? ((eK =
              !tO && tj?.ownerDocument.pictureInPictureEnabled
                ? (0, r.jsx)(p.ms.Item, {
                    onSelect: t8,
                    children: (0, r.jsx)(f.A, {
                      id: "markdown.video.pictureInPicture",
                      defaultMessage: "Picture in picture",
                    }),
                  })
                : null),
            (e$[181] = tO),
            (e$[182] = tj),
            (e$[183] = eK))
          : (eK = e$[183]),
        e$[184] !== tH || e$[185] !== eN || e$[186] !== eA || e$[187] !== eF || e$[188] !== eV || e$[189] !== eK
          ? ((eU = (0, r.jsxs)(p.Ab, {
              align: "end",
              portalContainer: tH,
              onOpenChange: eC,
              triggerButton: eN,
              children: [eA, eF, eR, eV, eK],
            })),
            (e$[184] = tH),
            (e$[185] = eN),
            (e$[186] = eA),
            (e$[187] = eF),
            (e$[188] = eV),
            (e$[189] = eK),
            (e$[190] = eU))
          : (eU = e$[190]),
        e$[191] !== th ||
        e$[192] !== nr ||
        e$[193] !== tb ||
        e$[194] !== tM ||
        e$[195] !== e6 ||
        e$[196] !== tj ||
        e$[197] !== tH ||
        e$[198] !== t7
          ? ((eB =
              null != e6 || (th && tj?.ownerDocument.fullscreenEnabled)
                ? (0, r.jsx)(P, {
                    portalContainer: tH,
                    label:
                      null != e6
                        ? tb.formatMessage({ id: "markdown.video.expand", defaultMessage: "Expand video" })
                        : nr,
                    onClick: t7,
                    children: tM ? (0, r.jsx)(v.I, { asset: o.i }) : (0, r.jsx)(x.Zdv, {}),
                  })
                : null),
            (e$[191] = th),
            (e$[192] = nr),
            (e$[193] = tb),
            (e$[194] = tM),
            (e$[195] = e6),
            (e$[196] = tj),
            (e$[197] = tH),
            (e$[198] = t7),
            (e$[199] = eB))
          : (eB = e$[199]),
        e$[200] !== e_ || e$[201] !== eU || e$[202] !== eB
          ? ((eQ = (0, r.jsxs)("span", {
              className: "ms-auto flex shrink-0 items-center gap-1.5",
              children: [e_, eU, eB],
            })),
            (e$[200] = e_),
            (e$[201] = eU),
            (e$[202] = eB),
            (e$[203] = eQ))
          : (eQ = e$[203]),
        e$[204] !== es || e$[205] !== eh || e$[206] !== ep || e$[207] !== eQ
          ? ((eH = (0, r.jsxs)("span", {
              className:
                "flex h-toolbar-pane flex-wrap items-center gap-x-2 px-2 @max-xs/video-controls:h-auto @max-xs/video-controls:py-1",
              children: [es, eh, ep, eQ],
            })),
            (e$[204] = es),
            (e$[205] = eh),
            (e$[206] = ep),
            (e$[207] = eQ),
            (e$[208] = eH))
          : (eH = e$[208]),
        e$[209] !== tV
          ? ((eO = tV
              ? (0, r.jsx)("span", {
                  role: "status",
                  className: "block px-2 pb-2 text-xs text-secondary",
                  children:
                    "pip" === tV
                      ? (0, r.jsx)(f.A, {
                          id: "markdown.video.pipUnavailable",
                          defaultMessage: "Picture in picture is unavailable for this video",
                        })
                      : (0, r.jsx)(f.A, {
                          id: "markdown.video.actionFailed",
                          defaultMessage: "Could not complete this video action. Try again",
                        }),
                })
              : null),
            (e$[209] = tV),
            (e$[210] = eO))
          : (eO = e$[210]),
        e$[211] !== eH || e$[212] !== eO || e$[213] !== np || e$[214] !== eo
          ? ((eW = (0, r.jsxs)("span", { "data-theme": np, className: eo, children: [eH, eO] })),
            (e$[211] = eH),
            (e$[212] = eO),
            (e$[213] = np),
            (e$[214] = eo),
            (e$[215] = eW))
          : (eW = e$[215]),
        e$[216] !== ta ||
        e$[217] !== eW ||
        e$[218] !== K ||
        e$[219] !== U ||
        e$[220] !== nu ||
        e$[221] !== nd ||
        e$[222] !== nc ||
        e$[223] !== B ||
        e$[224] !== el ||
        e$[225] !== ea
          ? ((eq = (0, r.jsxs)("span", {
              ref: tk,
              style: K,
              className: U,
              "data-markdown-copy": "exclude",
              "data-theme": nu,
              "aria-busy": nd,
              "data-controls-hidden": nc,
              onKeyDownCapture: B,
              children: [el, ta, ea, eW],
            })),
            (e$[216] = ta),
            (e$[217] = eW),
            (e$[218] = K),
            (e$[219] = U),
            (e$[220] = nu),
            (e$[221] = nd),
            (e$[222] = nc),
            (e$[223] = B),
            (e$[224] = el),
            (e$[225] = ea),
            (e$[226] = eq))
          : (eq = e$[226]),
        eq
      )
    }
    function M(e) {
      return (0, r.jsx)(
        p.ms.RadioItem,
        {
          value: String(e),
          children: (0, r.jsx)(f.A, {
            id: "markdown.video.speedValue",
            defaultMessage: "{rate, number}\xd7",
            values: { rate: e },
          }),
        },
        e,
      )
    }
    function P(e) {
      let t,
        n,
        o,
        i,
        s,
        u = (0, l.c)(11)
      return (
        u[0] !== e
          ? (({ label: t, portalContainer: n, ...o } = e), (u[0] = e), (u[1] = t), (u[2] = n), (u[3] = o))
          : ((t = u[1]), (n = u[2]), (o = u[3])),
        u[4] !== t || u[5] !== o
          ? ((i = (0, r.jsx)(h.$, { color: "ghostSecondary", size: "toolbar", uniform: !0, "aria-label": t, ...o })),
            (u[4] = t),
            (u[5] = o),
            (u[6] = i))
          : (i = u[6]),
        u[7] !== t || u[8] !== n || u[9] !== i
          ? ((s = (0, r.jsx)(a.m, { content: t, portalContainer: n, children: i })),
            (u[7] = t),
            (u[8] = n),
            (u[9] = i),
            (u[10] = s))
          : (s = u[10]),
        s
      )
    }
    function E(e) {
      let t,
        n,
        a,
        o,
        i,
        s,
        m,
        f,
        h,
        p,
        v,
        x,
        g,
        w,
        b = (0, l.c)(34)
      b[0] !== e
        ? (({ label: t, min: a, max: o, valueText: i, ...n } = e),
          (b[0] = e),
          (b[1] = t),
          (b[2] = n),
          (b[3] = a),
          (b[4] = o),
          (b[5] = i))
        : ((t = b[1]), (n = b[2]), (a = b[3]), (o = b[4]), (i = b[5]))
      let y = void 0 === a ? 0 : a,
        S = void 0 === o ? 100 : o,
        [j, k] = (0, c.useState)(!1),
        M = (0, c.useRef)(null)
      b[6] !== S || b[7] !== y || b[8] !== n
        ? ((s = (e) => {
            let t = M.current
            if (n.disabled || null == t) return
            let r = e.currentTarget.getBoundingClientRect(),
              l = t.getBoundingClientRect().width
            if (r.width <= l) return
            let a = Math.min(1, Math.max(0, (e.clientX - r.left - l / 2) / (r.width - l)))
            n.onValueChange?.([y + (S - y) * ("rtl" === e.currentTarget.dir ? 1 - a : a)])
          }),
          (b[6] = S),
          (b[7] = y),
          (b[8] = n),
          (b[9] = s))
        : (s = b[9])
      let P = s
      ;(b[10] === Symbol.for("react.memo_cache_sentinel") ? ((m = () => k(!1)), (b[10] = m)) : (m = b[10]),
        b[11] !== n
          ? ((f = (e) => {
              ;(k(!1), n.onKeyDown?.(e))
            }),
            (b[11] = n),
            (b[12] = f))
          : (f = b[12]),
        b[13] !== n.disabled || b[14] !== P
          ? ((h = (e) => {
              ;(e.preventDefault(),
                n.disabled ||
                  0 !== e.button ||
                  (k(!0), M.current?.setPointerCapture(e.pointerId), M.current?.focus({ preventScroll: !0 }), P(e)))
            }),
            (b[13] = n.disabled),
            (b[14] = P),
            (b[15] = h))
          : (h = b[15]),
        b[16] !== P
          ? ((p = (e) => {
              ;(e.preventDefault(), M.current?.hasPointerCapture(e.pointerId) && P(e))
            }),
            (b[16] = P),
            (b[17] = p))
          : (p = b[17]),
        b[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, r.jsx)(u.CC, {
              className: "relative h-0.5 grow rounded-full bg-border",
              children: (0, r.jsx)(u.Q6, { className: "absolute h-full rounded-full bg-text" }),
            })),
            (b[18] = v))
          : (v = b[18]))
      let E = !j && "focus-visible:ring-2 focus-visible:ring-ring"
      return (
        b[19] !== E
          ? ((x = (0, d.A)(
              "block h-4 w-4 cursor-interaction rounded-full border border-default bg-surface-tertiary shadow-md focus:outline-none data-[disabled]:cursor-default",
              E,
            )),
            (b[19] = E),
            (b[20] = x))
          : (x = b[20]),
        b[21] !== t || b[22] !== n.disabled || b[23] !== x || b[24] !== i
          ? ((g = (0, r.jsx)(u.zi, {
              ref: M,
              className: x,
              "aria-label": t,
              "aria-disabled": n.disabled,
              "aria-valuetext": i,
            })),
            (b[21] = t),
            (b[22] = n.disabled),
            (b[23] = x),
            (b[24] = i),
            (b[25] = g))
          : (g = b[25]),
        b[26] !== S || b[27] !== y || b[28] !== n || b[29] !== g || b[30] !== f || b[31] !== h || b[32] !== p
          ? ((w = (0, r.jsxs)(u.bL, {
              className: "relative flex h-6 min-w-0 flex-1 touch-none items-center data-[disabled]:opacity-40",
              min: y,
              max: S,
              onBlur: m,
              ...n,
              onKeyDown: f,
              onPointerDown: h,
              onPointerMove: p,
              children: [v, g],
            })),
            (b[26] = S),
            (b[27] = y),
            (b[28] = n),
            (b[29] = g),
            (b[30] = f),
            (b[31] = h),
            (b[32] = p),
            (b[33] = w))
          : (w = b[33]),
        w
      )
    }
    function D(e) {
      let t = Math.max(0, e)
      return `${Math.floor(t / 60)}:${(t % 60).toString().padStart(2, "0")}`
    }
  },
  AG2W(e, t, n) {
    var r = n("alUj"),
      l = n("niyd"),
      a = n("fDDa"),
      o = n("ZtSy"),
      i = n("LnL9"),
      s = n("NvEJ"),
      u = n("zSQm"),
      d = n("tKUf"),
      c = n("U6mT"),
      m = n("NsWj"),
      f = n("HWQc")
    function h() {
      return {
        ...(0, s.K)({ allowWideBlocks: !1, mediaComponent: p }),
        a: ({ children: e, href: t, title: n }) =>
          null != t && (0, a.q$)(t)
            ? (0, r.jsx)(o.G, { href: t, title: n, initiator: "markdown_link_click", underline: "always", children: e })
            : (0, r.jsx)("span", { title: t, children: e }),
        img: p,
        pre: ({ children: e }) => (0, r.jsx)("pre", { className: "overflow-x-auto", children: e }),
      }
    }
    function p(e) {
      let t,
        n = (0, l.c)(4),
        { alt: a, src: o, title: s } = e
      return (
        n[0] !== a || n[1] !== o || n[2] !== s
          ? ((t =
              null != o && (0, u.N5)(o)
                ? (0, r.jsx)(i.i3, { alt: a, src: o, title: s })
                : (0, r.jsx)("span", { title: o, children: a || o })),
            (n[0] = a),
            (n[1] = o),
            (n[2] = s),
            (n[3] = t))
          : (t = n[3]),
        t
      )
    }
    n.d(
      t,
      {},
      {
        S: function (e) {
          let t,
            n,
            a,
            o,
            i,
            s = (0, l.c)(11),
            { markdown: u } = e
          s[0] !== u ? ((t = (0, d.x)(u)), (s[0] = u), (s[1] = t)) : (t = s[1])
          let p = t
          s[2] !== p
            ? ((n = null != p && p.entries.length > 0 ? (0, r.jsx)(f.EQ, { entries: p.entries }) : null),
              (s[2] = p),
              (s[3] = n))
            : (n = s[3])
          let v = p?.body ?? u
          return (
            s[4] !== v ? ((a = (0, m.oY)(v, void 0)), (s[4] = v), (s[5] = a)) : (a = s[5]),
            s[6] !== a
              ? ((o = (0, r.jsx)(c.T, {
                  className: "text-size-chat",
                  externalResourcePolicy: "restricted",
                  getDefaultComponents: h,
                  tokens: a,
                })),
                (s[6] = a),
                (s[7] = o))
              : (o = s[7]),
            s[8] !== n || s[9] !== o
              ? ((i = (0, r.jsxs)("div", { className: "px-4 py-3", children: [n, o] })),
                (s[8] = n),
                (s[9] = o),
                (s[10] = i))
              : (i = s[10]),
            i
          )
        },
      },
    )
  },
  QvDN(e, t, n) {
    let r = (0, n("xvF4").a)({
      name: "play-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 3.474609, y: 2.165039, width: 10.258789, height: 11.725586 },
        visualBounds: { x: 3.474609, y: 2.165039, width: 10.258789, height: 11.725586 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 3.474609, y: 2.165039, width: 10.258789, height: 11.725586 },
        center: { x: 8.604004, y: 8.027832 },
        insets: { top: 2.165039, right: 2.266602, bottom: 2.109375, left: 3.474609 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8.604004, y: 8.027832 }, foreground: { x: 8.604004, y: 8.027832 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M4.3375 2.3375c0.4625-0.225 1.0625-0.25 1.5625 0.0625l7.0375 4.275 0.1 0.0625c0.9625 0.6875 0.925 2.175-0.1 2.8l0 0.0125-7.0375 4.1125 0 0c-0.5125 0.3-1.1 0.2875-1.5625 0.0625-0.475-0.225-0.8625-0.7-0.8625-1.325v-8.7375c0-0.6375 0.3875-1.1 0.8625-1.325zM4.525 12.4c0 0.15 0.0875 0.2875 0.2625 0.375 0.1875 0.0875 0.4 0.0875 0.575-0.0125l0 0 7.0375-4.1125c0.375-0.2375 0.375-0.8375-0.0125-1.075l-7.025-4.275 0-0.0125c-0.175-0.1-0.3875-0.1-0.575-0.0125-0.175 0.0875-0.2625 0.2375-0.2625 0.3875v8.7375z" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { k: r })
  },
  duD4(e, t, n) {
    function r(e, [t, n]) {
      return Math.min(n, Math.max(t, e))
    }
    ;((0, Object.defineProperty)(r, "name", { value: "clamp", configurable: !0 }), n.d(t, {}, { q: r }))
  },
  Snxv(e, t, n) {
    n.d(t, { Q6: () => R, bL: () => D, zi: () => B, CC: () => A })
    var r = n("AApV"),
      l = n("duD4"),
      a = n("kUVq"),
      o = n("JIN0"),
      i = n("MX4S"),
      s = n("qAKv"),
      u = n("oo8q")
    function d(e) {
      let t = r.useRef({ value: e, previous: e })
      return r.useMemo(
        () => (
          t.current.value !== e && ((t.current.previous = t.current.value), (t.current.value = e)),
          t.current.previous
        ),
        [e],
      )
    }
    ;(0, Object.defineProperty)(d, "name", { value: "usePrevious", configurable: !0 })
    var c = n("CrIL"),
      m = n("JEaY"),
      f = n("amC3"),
      h = n("alUj"),
      p = Object.defineProperty,
      v = (e, t) => p(e, "name", { value: t, configurable: !0 }),
      x = ["PageUp", "PageDown"],
      g = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"],
      w = {
        "from-left": ["Home", "PageDown", "ArrowDown", "ArrowLeft"],
        "from-right": ["Home", "PageDown", "ArrowDown", "ArrowRight"],
        "from-bottom": ["Home", "PageDown", "ArrowDown", "ArrowLeft"],
        "from-top": ["Home", "PageDown", "ArrowUp", "ArrowLeft"],
      },
      b = "Slider",
      [y, S, j] = (0, f.N)(b),
      [k, M] = (0, i.A)(b, [j]),
      [P, E] = k(b),
      D = r.forwardRef(
        v(function (e, t) {
          let {
              name: n,
              min: i = 0,
              max: u = 100,
              step: d = 1,
              orientation: c = "horizontal",
              disabled: m = !1,
              minStepsBetweenThumbs: f = 0,
              defaultValue: p = [i],
              value: w,
              onValueChange: b = v(() => {}, "onValueChange"),
              onValueCommit: S = v(() => {}, "onValueCommit"),
              inverted: j = !1,
              form: k,
              ...M
            } = e,
            E = r.useRef(new Set()),
            D = r.useRef(0),
            _ = r.useRef(!1),
            C = "horizontal" === c,
            [N, A] = r.useState(null),
            F = (0, o.s)(t, A),
            [R = [], L] = (0, s.i)({
              prop: w,
              defaultProp: p,
              onChange: v((e) => {
                let t = [...E.current]
                ;(t[D.current]?.focus({ preventScroll: !0, focusVisible: _.current }), (_.current = !1), b(e))
              }, "onChange"),
            }),
            z = r.useRef(R),
            V = r.useRef(R)
          function K(e) {
            let t = q(R, e)
            Q(e, t)
          }
          function U(e) {
            Q(e, D.current)
          }
          function B() {
            String(R) !== String(z.current) && S(R)
          }
          function Q(e, t, { commit: n } = { commit: !1 }) {
            let r = Z(d),
              a = J(Math.round((e - i) / d) * d + i, r),
              o = (0, l.q)(a, [i, u])
            L((e = []) => {
              let r = H(e, o, t)
              if (!X(r, f * d)) return e
              {
                D.current = r.indexOf(o)
                let t = String(r) !== String(e)
                return (t && n && S(r), t ? r : e)
              }
            })
          }
          return (
            r.useEffect(() => {
              let e = k ? N?.ownerDocument.getElementById(k) : N?.closest("form")
              if (e instanceof HTMLFormElement) {
                let t = v(() => L(V.current), "reset")
                return (e.addEventListener("reset", t), () => e.removeEventListener("reset", t))
              }
            }, [N, k, L]),
            v(K, "handleSlideStart"),
            v(U, "handleSlideMove"),
            v(B, "handleSlideEnd"),
            v(Q, "updateValues"),
            (0, h.jsx)(P, {
              scope: e.__scopeSlider,
              name: n,
              disabled: m,
              min: i,
              max: u,
              valueIndexToChangeRef: D,
              thumbs: E.current,
              values: R,
              orientation: c,
              form: k,
              children: (0, h.jsx)(y.Provider, {
                scope: e.__scopeSlider,
                children: (0, h.jsx)(y.Slot, {
                  scope: e.__scopeSlider,
                  children: (0, h.jsx)(C ? T : I, {
                    "aria-disabled": m,
                    "data-disabled": m ? "" : void 0,
                    ...M,
                    ref: F,
                    onPointerDown: (0, a.mK)(M.onPointerDown, () => {
                      m || ((z.current = R), (_.current = !1))
                    }),
                    min: i,
                    max: u,
                    inverted: j,
                    onSlideStart: m ? void 0 : K,
                    onSlideMove: m ? void 0 : U,
                    onSlideEnd: m ? void 0 : B,
                    onHomeKeyDown: () => {
                      m || ((_.current = !0), Q(i, 0, { commit: !0 }))
                    },
                    onEndKeyDown: () => {
                      m || ((_.current = !0), Q(u, R.length - 1, { commit: !0 }))
                    },
                    onStepKeyDown: ({ event: e, direction: t }) => {
                      if (!m) {
                        _.current = !0
                        let n = x.includes(e.key) || (e.shiftKey && g.includes(e.key)),
                          r = D.current
                        Q(ee(R[r], { min: i, step: d, direction: t, multiplier: n ? 10 : 1 }), r, { commit: !0 })
                      }
                    },
                  }),
                }),
              }),
            })
          )
        }, "Slider"),
      ),
      [_, C] = k(b, { startEdge: "left", endEdge: "right", size: "width", direction: 1 }),
      T = r.forwardRef(
        v(function (e, t) {
          let {
              min: n,
              max: l,
              dir: a,
              inverted: i,
              onSlideStart: s,
              onSlideMove: d,
              onSlideEnd: c,
              onStepKeyDown: m,
              ...f
            } = e,
            [p, x] = r.useState(null),
            g = (0, o.s)(t, x),
            b = r.useRef(void 0),
            y = (0, u.useDirection)(a),
            S = "ltr" === y,
            j = (S && !i) || (!S && i)
          function k(e) {
            let t = b.current || p.getBoundingClientRect(),
              r = Y([0, t.width], j ? [n, l] : [l, n])
            return ((b.current = t), r(e - t.left))
          }
          return (
            v(k, "getValueFromPointer"),
            (0, h.jsx)(_, {
              scope: e.__scopeSlider,
              startEdge: j ? "left" : "right",
              endEdge: j ? "right" : "left",
              direction: j ? 1 : -1,
              size: "width",
              children: (0, h.jsx)(N, {
                dir: y,
                "data-orientation": "horizontal",
                ...f,
                ref: g,
                style: { ...f.style, "--radix-slider-thumb-transform": "translateX(-50%)" },
                onSlideStart: (e) => {
                  let t = k(e.clientX)
                  s?.(t)
                },
                onSlideMove: (e) => {
                  let t = k(e.clientX)
                  d?.(t)
                },
                onSlideEnd: () => {
                  ;((b.current = void 0), c?.())
                },
                onStepKeyDown: (e) => {
                  let t = w[j ? "from-left" : "from-right"].includes(e.key)
                  m?.({ event: e, direction: t ? -1 : 1 })
                },
              }),
            })
          )
        }, "SliderHorizontal"),
      ),
      I = r.forwardRef(
        v(function (e, t) {
          let {
              min: n,
              max: l,
              inverted: a,
              onSlideStart: i,
              onSlideMove: s,
              onSlideEnd: u,
              onStepKeyDown: d,
              ...c
            } = e,
            m = r.useRef(null),
            f = (0, o.s)(t, m),
            p = r.useRef(void 0),
            x = !a
          function g(e) {
            let t = p.current || m.current.getBoundingClientRect(),
              r = Y([0, t.height], x ? [l, n] : [n, l])
            return ((p.current = t), r(e - t.top))
          }
          return (
            v(g, "getValueFromPointer"),
            (0, h.jsx)(_, {
              scope: e.__scopeSlider,
              startEdge: x ? "bottom" : "top",
              endEdge: x ? "top" : "bottom",
              size: "height",
              direction: x ? 1 : -1,
              children: (0, h.jsx)(N, {
                "data-orientation": "vertical",
                ...c,
                ref: f,
                style: { ...c.style, "--radix-slider-thumb-transform": "translateY(50%)" },
                onSlideStart: (e) => {
                  let t = g(e.clientY)
                  i?.(t)
                },
                onSlideMove: (e) => {
                  let t = g(e.clientY)
                  s?.(t)
                },
                onSlideEnd: () => {
                  ;((p.current = void 0), u?.())
                },
                onStepKeyDown: (e) => {
                  let t = w[x ? "from-bottom" : "from-top"].includes(e.key)
                  d?.({ event: e, direction: t ? -1 : 1 })
                },
              }),
            })
          )
        }, "SliderVertical"),
      ),
      N = r.forwardRef(
        v(function (e, t) {
          let {
              __scopeSlider: n,
              onSlideStart: r,
              onSlideMove: l,
              onSlideEnd: o,
              onHomeKeyDown: i,
              onEndKeyDown: s,
              onStepKeyDown: u,
              ...d
            } = e,
            c = E(b, n)
          return (0, h.jsx)(m.sG.span, {
            ...d,
            ref: t,
            onKeyDown: (0, a.mK)(e.onKeyDown, (e) => {
              "Home" === e.key
                ? (i(e), e.preventDefault())
                : "End" === e.key
                  ? (s(e), e.preventDefault())
                  : x.concat(g).includes(e.key) && (u(e), e.preventDefault())
            }),
            onPointerDown: (0, a.mK)(e.onPointerDown, (e) => {
              let t = e.target
              ;(t.setPointerCapture(e.pointerId),
                e.preventDefault(),
                c.thumbs.has(t) ? t.focus({ preventScroll: !0, focusVisible: !1 }) : r(e))
            }),
            onPointerMove: (0, a.mK)(e.onPointerMove, (e) => {
              e.target.hasPointerCapture(e.pointerId) && l(e)
            }),
            onPointerUp: (0, a.mK)(e.onPointerUp, (e) => {
              let t = e.target
              t.hasPointerCapture(e.pointerId) && (t.releasePointerCapture(e.pointerId), o(e))
            }),
          })
        }, "SliderImpl"),
      ),
      A = r.forwardRef(
        v(function (e, t) {
          let { __scopeSlider: n, ...r } = e,
            l = E("SliderTrack", n)
          return (0, h.jsx)(m.sG.span, {
            "data-disabled": l.disabled ? "" : void 0,
            "data-orientation": l.orientation,
            ...r,
            ref: t,
          })
        }, "SliderTrack"),
      ),
      F = "SliderRange",
      R = r.forwardRef(
        v(function (e, t) {
          let { __scopeSlider: n, ...l } = e,
            a = E(F, n),
            i = C(F, n),
            s = r.useRef(null),
            u = (0, o.s)(t, s),
            d = a.values.length,
            c = a.values.map((e) => O(e, a.min, a.max)),
            f = d > 1 ? Math.min(...c) : 0,
            p = 100 - Math.max(...c)
          return (0, h.jsx)(m.sG.span, {
            "data-orientation": a.orientation,
            "data-disabled": a.disabled ? "" : void 0,
            ...l,
            ref: u,
            style: { ...e.style, [i.startEdge]: f + "%", [i.endEdge]: p + "%" },
          })
        }, "SliderRange"),
      ),
      [L, z] = k("SliderThumb")
    function V(e) {
      let { __scopeSlider: t, name: n, children: l, internal_do_not_use_render: a } = e,
        o = E("SliderThumbProvider", t),
        i = S(t),
        [s, u] = r.useState(null),
        d = r.useMemo(() => (s ? i().findIndex((e) => e.ref.current === s) : -1), [i, s]),
        m = (0, c.X)(s),
        f = !s || !!o.form || !!s.closest("form"),
        p = o.values[d],
        v = n ?? (o.name ? o.name + (o.values.length > 1 ? "[]" : "") : void 0),
        x = void 0 === p ? 0 : O(p, o.min, o.max)
      r.useEffect(() => {
        if (s)
          return (
            o.thumbs.add(s),
            () => {
              o.thumbs.delete(s)
            }
          )
      }, [s, o.thumbs])
      let g = {
        value: p,
        name: v,
        form: o.form,
        isFormControl: f,
        index: d,
        thumb: s,
        onThumbChange: u,
        percent: x,
        size: m,
      }
      return (0, h.jsx)(L, { scope: t, ...g, children: et(a) ? a(g) : l })
    }
    v(V, "SliderThumbProvider")
    var K = "SliderThumbTrigger",
      U = r.forwardRef(
        v(function (e, t) {
          let { __scopeSlider: n, ...r } = e,
            l = E(K, n),
            i = C(K, n),
            { index: s, value: u, percent: d, size: c, onThumbChange: f } = z(K, n),
            p = (0, o.s)(t, f),
            v = W(s, l.values.length),
            x = c?.[i.size],
            g = x ? $(x, d, i.direction) : 0
          return (0, h.jsx)("span", {
            style: {
              transform: "var(--radix-slider-thumb-transform)",
              position: "absolute",
              [i.startEdge]: `calc(${d}% + ${g}px)`,
            },
            children: (0, h.jsx)(y.ItemSlot, {
              scope: n,
              children: (0, h.jsx)(m.sG.span, {
                role: "slider",
                "aria-label": e["aria-label"] || v,
                "aria-valuemin": l.min,
                "aria-valuenow": u,
                "aria-valuemax": l.max,
                "aria-orientation": l.orientation,
                "data-orientation": l.orientation,
                "data-disabled": l.disabled ? "" : void 0,
                tabIndex: l.disabled ? void 0 : 0,
                ...r,
                ref: p,
                style: void 0 === u ? { display: "none" } : e.style,
                onFocus: (0, a.mK)(e.onFocus, () => {
                  l.valueIndexToChangeRef.current = s
                }),
              }),
            }),
          })
        }, "SliderThumbTrigger"),
      ),
      B = r.forwardRef(
        v(function (e, t) {
          let { __scopeSlider: n, name: r, ...l } = e
          return (0, h.jsx)(V, {
            __scopeSlider: n,
            name: r,
            internal_do_not_use_render: ({ index: e, isFormControl: r }) =>
              (0, h.jsxs)(h.Fragment, {
                children: [
                  (0, h.jsx)(U, { ...l, ref: t, __scopeSlider: n }),
                  r ? (0, h.jsx)(Q, { __scopeSlider: n }, e) : null,
                ],
              }),
          })
        }, "SliderThumb"),
      ),
      Q = r.forwardRef(
        v(function ({ __scopeSlider: e, ...t }, n) {
          let { value: l, name: a, form: i } = z("SliderBubbleInput", e),
            s = r.useRef(null),
            u = (0, o.s)(s, n),
            c = d(l)
          return (
            r.useEffect(() => {
              let e = s.current
              if (!e) return
              let t = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set
              if (c !== l && t) {
                let n = new Event("input", { bubbles: !0 })
                ;(t.call(e, l), e.dispatchEvent(n))
              }
            }, [c, l]),
            (0, h.jsx)(m.sG.input, { style: { display: "none" }, name: a, form: i, ...t, ref: u, defaultValue: l })
          )
        }, "SliderBubbleInput"),
      )
    function H(e = [], t, n) {
      let r = [...e]
      return ((r[n] = t), r.sort((e, t) => e - t))
    }
    function O(e, t, n) {
      return (0, l.q)((100 / (n - t)) * (e - t), [0, 100])
    }
    function W(e, t) {
      return t > 2 ? `Value ${e + 1} of ${t}` : 2 === t ? ["Minimum", "Maximum"][e] : void 0
    }
    function q(e, t) {
      if (1 === e.length) return 0
      let n = e.map((e) => Math.abs(e - t)),
        r = Math.min(...n)
      return n.indexOf(r)
    }
    function $(e, t, n) {
      let r = e / 2,
        l = Y([0, 50], [0, r])
      return (r - l(t) * n) * n
    }
    function G(e) {
      return e.slice(0, -1).map((t, n) => e[n + 1] - t)
    }
    function X(e, t) {
      return !(t > 0) || Math.min(...G(e)) >= t
    }
    function Y(e, t) {
      return (n) => {
        if (e[0] === e[1] || t[0] === t[1]) return t[0]
        let r = (t[1] - t[0]) / (e[1] - e[0])
        return t[0] + r * (n - e[0])
      }
    }
    function Z(e) {
      if (!Number.isFinite(e)) return 0
      let t = e.toString()
      if (t.includes("e")) {
        let [e, n] = t.split("e"),
          r = e.split(".")[1] || "",
          l = Number(n)
        return Math.max(0, r.length - l)
      }
      let n = t.split(".")[1]
      return n ? n.length : 0
    }
    function J(e, t) {
      let n = Math.pow(10, t)
      return Math.round(e * n) / n
    }
    function ee(e, { min: t, step: n, direction: r, multiplier: l }) {
      let a,
        o = Z(n),
        i = (e - t) / n,
        s = Math.round(i)
      return ((a = J(s * n + t, o) === J(e, o) ? s + l * r : r > 0 ? Math.ceil(i) : Math.floor(i)), J(a * n + t, o))
    }
    function et(e) {
      return "function" == typeof e
    }
    ;(v(H, "getNextSortedValues"),
      v(O, "convertValueToPercentage"),
      v(W, "getLabel"),
      v(q, "getClosestValueIndex"),
      v($, "getThumbInBoundsOffset"),
      v(G, "getStepsBetweenValues"),
      v(X, "hasMinStepsBetweenValues"),
      v(Y, "linearScale"),
      v(Z, "getDecimalCount"),
      v(J, "roundValue"),
      v(ee, "getNextStepValue"),
      v(et, "isFunction"))
  },
}
//# sourceMappingURL=596154.a199bdb59d.js.map
