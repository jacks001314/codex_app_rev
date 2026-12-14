export const __rspack_esm_ids = [759492]
export const __webpack_modules__ = {
  Mqhc(e, t, n) {
    n.d(t, { MarkdownVideoPlayer: () => M })
    var r = n("alUj"),
      o = n("niyd"),
      l = n("JyQW"),
      a = n("hXl1"),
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
      g = n("bVeK"),
      x = n("nzx4"),
      b = n("YTSA"),
      w = n("sMz9"),
      y = n("S7UD"),
      S = n("HgLj"),
      j = n("dCE2")
    function M(e) {
      let t,
        n,
        l,
        u,
        h,
        M,
        D,
        E,
        T,
        R,
        I,
        A,
        V,
        L,
        N,
        K,
        F,
        z,
        B,
        O,
        H,
        U,
        q,
        X,
        G,
        Q,
        Y,
        $,
        W,
        J,
        Z,
        ee,
        et,
        en,
        er,
        eo,
        el,
        ea,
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
        eg,
        ex,
        eb,
        ew,
        ey,
        eS,
        ej,
        eM,
        ek,
        eP,
        e_,
        eC,
        eD,
        eE,
        eT,
        eR,
        eI,
        eA,
        eV,
        eL,
        eN,
        eK,
        eF,
        ez,
        eB,
        eO,
        eH,
        eU,
        eq,
        eX,
        eG,
        eQ = (0, o.c)(227),
        {
          ref: eY,
          allowWide: e$,
          allowFullscreen: eW,
          autoPlay: eJ,
          className: eZ,
          defaultMuted: e1,
          durationHint: e0,
          height: e2,
          label: e5,
          onDurationChange: e7,
          onError: e6,
          onExpand: e3,
          onLoadedMetadata: e4,
          onLoadedData: e8,
          onPlaying: e9,
          onResize: te,
          onSaveCopy: tt,
          presentation: tn,
          poster: tr,
          preload: to,
          previewPlaceholder: tl,
          previewLoading: ta,
          sizing: ti,
          src: ts,
          sourceUrl: tu,
          title: td,
          transparentBackground: tc,
          videoStyle: tm,
          width: tf,
        } = e,
        th = void 0 === eW || eW,
        tp = void 0 === e0 ? 0 : e0,
        tv = void 0 === to ? "metadata" : to,
        tg = void 0 !== tc && tc,
        tx = "content" === ti ? (tu ?? ts) : void 0
      eQ[0] !== tx || eQ[1] !== e2 || eQ[2] !== tf
        ? ((t = null == tf && null == e2 ? (0, j.I3)(tx) : void 0),
          (eQ[0] = tx),
          (eQ[1] = e2),
          (eQ[2] = tf),
          (eQ[3] = t))
        : (t = eQ[3])
      let tb = t,
        tw = (0, m.A)(),
        ty = (0, c.useRef)(null),
        tS = (0, c.useRef)(null),
        [tj, tM] = (0, c.useState)(null),
        [tk, tP] = (0, c.useState)(!1),
        [t_, tC] = (0, c.useState)(0),
        [tD, tE] = (0, c.useState)(0),
        [tT, tR] = (0, c.useState)(!1),
        [tI, tA] = (0, c.useState)(1),
        [tV, tL] = (0, c.useState)(void 0 !== e1 && e1),
        [tN, tK] = (0, c.useState)(1),
        [tF, tz] = (0, c.useState)(null),
        [tB, tO] = (0, c.useState)(!1),
        tH = "overlay" === (void 0 === tn ? "below" : tn),
        tU = tk ? tj : void 0,
        tq = tH || tB,
        [tX, tG] = (0, c.useState)(!1),
        [tQ, tY] = (0, c.useState)(!1),
        [t$, tW] = (0, c.useState)(!1),
        tJ = (0, y.ax)(ts) ? ts : void 0,
        tZ = (0, c.useEffectEvent)(e6)
      ;(eQ[4] !== tJ || eQ[5] !== tZ
        ? ((n = () => {
            let e = ty.current
            if (null != e && null != tJ) return (0, y.Kr)(e, tJ, () => tZ(e))
          }),
          (eQ[4] = tJ),
          (eQ[5] = tZ),
          (eQ[6] = n))
        : (n = eQ[6]),
        eQ[7] !== tJ ? ((l = [tJ]), (eQ[7] = tJ), (eQ[8] = l)) : (l = eQ[8]),
        (0, c.useEffect)(n, l),
        eQ[9] !== tj
          ? ((u = () => {
              if (null == tj) return
              let e = tj.ownerDocument,
                t = () => {
                  ;(tP(e.fullscreenElement === tj), e.fullscreenElement === tj && ty.current?.focus())
                }
              return (e.addEventListener("fullscreenchange", t), () => e.removeEventListener("fullscreenchange", t))
            }),
            (h = [tj]),
            (eQ[9] = tj),
            (eQ[10] = u),
            (eQ[11] = h))
          : ((u = eQ[10]), (h = eQ[11])),
        (0, c.useEffect)(u, h),
        eQ[12] !== t$ || eQ[13] !== tH || eQ[14] !== tT || eQ[15] !== tj
          ? ((M = () => {
              if (null == tj || !tH || !tT || t$) return
              let e = window.setTimeout(() => tY(!0), 2500),
                t = () => {
                  ;(tY(!1), window.clearTimeout(e), (e = window.setTimeout(() => tY(!0), 2500)))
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
            (D = [tj, tH, tT, t$]),
            (eQ[12] = t$),
            (eQ[13] = tH),
            (eQ[14] = tT),
            (eQ[15] = tj),
            (eQ[16] = M),
            (eQ[17] = D))
          : ((M = eQ[16]), (D = eQ[17])),
        (0, c.useEffect)(M, D),
        eQ[18] !== tp ? ((E = Number.isFinite(tp) ? Math.max(0, tp) : 0), (eQ[18] = tp), (eQ[19] = E)) : (E = eQ[19]))
      let t1 = E,
        t0 = Math.floor(t_),
        t2 = Math.floor(tD || t1)
      eQ[20] !== t0 || eQ[21] !== t2 || eQ[22] !== tw
        ? ((T = tw.formatMessage(
            { id: "markdown.video.progress", defaultMessage: "{currentTime} / {duration}" },
            { currentTime: C(t0), duration: C(t2) },
          )),
          (eQ[20] = t0),
          (eQ[21] = t2),
          (eQ[22] = tw),
          (eQ[23] = T))
        : (T = eQ[23])
      let t5 = T
      eQ[24] === Symbol.for("react.memo_cache_sentinel")
        ? ((R = (e) => {
            ;(tz(null), e.catch(() => tz("retry")))
          }),
          (eQ[24] = R))
        : (R = eQ[24])
      let t7 = R
      eQ[25] === Symbol.for("react.memo_cache_sentinel")
        ? ((I = () => {
            let e = ty.current
            null != e && (e.paused ? t7(e.play()) : (tz(null), e.pause()))
          }),
          (eQ[25] = I))
        : (I = eQ[25])
      let t6 = I
      eQ[26] === Symbol.for("react.memo_cache_sentinel")
        ? ((A = (e) => {
            let t = tS.current
            if (null == t || t.pointerId !== e.pointerId) return
            tS.current = null
            let n = ty.current
            t.wasPlaying && null != n && t7(n.play())
          }),
          (eQ[26] = A))
        : (A = eQ[26])
      let t3 = A
      eQ[27] !== e3 || eQ[28] !== tj
        ? ((V = () => {
            null != e3 && null != ty.current
              ? e3(ty.current)
              : null != tj &&
                t7(
                  tj.ownerDocument.fullscreenElement === tj
                    ? tj.ownerDocument.exitFullscreen()
                    : tj.requestFullscreen(),
                )
          }),
          (eQ[27] = e3),
          (eQ[28] = tj),
          (eQ[29] = V))
        : (V = eQ[29])
      let t4 = V
      eQ[30] === Symbol.for("react.memo_cache_sentinel")
        ? ((L = () => {
            let e = ty.current
            if (null == e) return
            if (e.ownerDocument.pictureInPictureElement === e) return void t7(e.ownerDocument.exitPictureInPicture())
            tz(null)
            let t = e.currentSrc
            e.requestPictureInPicture().catch((n) => {
              e.currentSrc === t &&
                (n instanceof DOMException && "NotSupportedError" === n.name ? (tO(!0), tz("pip")) : tz("retry"))
            })
          }),
          (eQ[30] = L))
        : (L = eQ[30])
      let t8 = L,
        t9 = tV ? 0 : tI,
        ne = 0 === t9 ? g.sbY : g.BOJ
      eQ[31] !== tw
        ? ((N = tw.formatMessage({ id: "markdown.video.volume", defaultMessage: "Video volume" })),
          (eQ[31] = tw),
          (eQ[32] = N))
        : (N = eQ[32])
      let nt = N
      eQ[33] !== tw || eQ[34] !== tT
        ? ((K = tT
            ? tw.formatMessage({ id: "markdown.video.pause", defaultMessage: "Pause video" })
            : tw.formatMessage({ id: "markdown.video.play", defaultMessage: "Play video" })),
          (eQ[33] = tw),
          (eQ[34] = tT),
          (eQ[35] = K))
        : (K = eQ[35])
      let nn = K
      eQ[36] !== tw || eQ[37] !== tk
        ? ((F = tk
            ? tw.formatMessage({ id: "markdown.video.exitFullscreen", defaultMessage: "Exit fullscreen" })
            : tw.formatMessage({ id: "markdown.video.fullscreen", defaultMessage: "Fullscreen" })),
          (eQ[36] = tw),
          (eQ[37] = tk),
          (eQ[38] = F))
        : (F = eQ[38])
      let nr = F
      eQ[39] !== tb || eQ[40] !== tk
        ? ((z = tb && !tk ? { width: tb.width } : void 0), (eQ[39] = tb), (eQ[40] = tk), (eQ[41] = z))
        : (z = eQ[41])
      let no = tH && "overlay-k_Dc2T",
        nl = tH ? "relative aspect-video rounded-md" : "bg-surface",
        na = tH && !tg && "bg-media-background",
        ni = "container" === ti ? "size-full" : "my-3 w-fit rounded-md shadow-md",
        ns =
          "content" === ti &&
          (e$
            ? "max-h-[var(--markdown-wide-block-max-height)] max-w-full"
            : "max-h-[min(48vh,32rem)] max-w-[min(100%,44rem)]")
      eQ[42] !== eZ || eQ[43] !== no || eQ[44] !== nl || eQ[45] !== na || eQ[46] !== ni || eQ[47] !== ns
        ? ((B = (0, d.A)("player-W1zENa", no, "flex min-h-0 min-w-0 flex-col overflow-hidden", nl, na, ni, ns, eZ)),
          (eQ[42] = eZ),
          (eQ[43] = no),
          (eQ[44] = nl),
          (eQ[45] = na),
          (eQ[46] = ni),
          (eQ[47] = ns),
          (eQ[48] = B))
        : (B = eQ[48])
      let nu = tH && !tg ? "dark" : void 0,
        nd = ta || void 0,
        nc = (tT && tQ && !t$ && !tF) || void 0
      ;(eQ[49] !== t$ || eQ[50] !== t4
        ? ((O = (e) => {
            "Escape" !== e.key ||
              t$ ||
              e.currentTarget.ownerDocument.fullscreenElement !== e.currentTarget ||
              (e.preventDefault(), e.stopPropagation(), t4())
          }),
          (eQ[49] = t$),
          (eQ[50] = t4),
          (eQ[51] = O))
        : (O = eQ[51]),
        eQ[52] !== eY
          ? ((H = (0, S.P)((e) => {
              if (((ty.current = e), null != e)) {
                let t = e.duration
                tE(Number.isFinite(t) && t > 0 ? t : 0)
              }
            }, eY)),
            (eQ[52] = eY),
            (eQ[53] = H))
          : (H = eQ[53]))
      let nm = null == tJ ? ts : void 0,
        nf = tf ?? tb?.width,
        nh = e2 ?? tb?.height
      ;(eQ[54] === Symbol.for("react.memo_cache_sentinel")
        ? ((U = () => {
            ;(tO(!1), tz(null))
          }),
          (eQ[54] = U))
        : (U = eQ[54]),
        eQ[55] === Symbol.for("react.memo_cache_sentinel")
          ? ((q = (e) => {
              ;(0, b.O)(e.key) && (e.preventDefault(), e.repeat || t6())
            }),
            (eQ[55] = q))
          : (q = eQ[55]),
        eQ[56] !== e7
          ? ((X = (e) => {
              let t = e.currentTarget.duration
              ;(tE(Number.isFinite(t) && t > 0 ? t : 0), e7?.(e.currentTarget))
            }),
            (eQ[56] = e7),
            (eQ[57] = X))
          : (X = eQ[57]),
        eQ[58] === Symbol.for("react.memo_cache_sentinel")
          ? ((G = (e) => {
              tC(e.currentTarget.currentTime)
            }),
            (Q = () => {
              ;(tY(!1), tR(!0), tz(null))
            }),
            (eQ[58] = G),
            (eQ[59] = Q))
          : ((G = eQ[58]), (Q = eQ[59])),
        eQ[60] !== e9 ? ((Y = (e) => e9?.(e.currentTarget)), (eQ[60] = e9), (eQ[61] = Y)) : (Y = eQ[61]),
        eQ[62] === Symbol.for("react.memo_cache_sentinel")
          ? (($ = () => tR(!1)),
            (W = () => tR(!1)),
            (J = (e) => {
              ;(tA(e.currentTarget.volume), tL(e.currentTarget.muted))
            }),
            (Z = (e) => tK(e.currentTarget.playbackRate)),
            (eQ[62] = $),
            (eQ[63] = W),
            (eQ[64] = J),
            (eQ[65] = Z))
          : (($ = eQ[62]), (W = eQ[63]), (J = eQ[64]), (Z = eQ[65])),
        eQ[66] !== e6 ? ((ee = (e) => e6(e.currentTarget)), (eQ[66] = e6), (eQ[67] = ee)) : (ee = eQ[67]),
        eQ[68] !== te ? ((et = (e) => te?.(e.currentTarget)), (eQ[68] = te), (eQ[69] = et)) : (et = eQ[69]),
        eQ[70] !== tx || eQ[71] !== e4
          ? ((en = (e) => {
              let { currentTarget: t } = e
              ;((0, j.by)(tx, t.videoWidth, t.videoHeight), e4?.(t))
            }),
            (eQ[70] = tx),
            (eQ[71] = e4),
            (eQ[72] = en))
          : (en = eQ[72]),
        eQ[73] !== e8 ? ((er = (e) => e8?.(e.currentTarget)), (eQ[73] = e8), (eQ[74] = er)) : (er = eQ[74]),
        eQ[75] !== eJ ||
        eQ[76] !== tq ||
        eQ[77] !== e5 ||
        eQ[78] !== tV ||
        eQ[79] !== tr ||
        eQ[80] !== tv ||
        eQ[81] !== H ||
        eQ[82] !== nm ||
        eQ[83] !== nf ||
        eQ[84] !== nh ||
        eQ[85] !== X ||
        eQ[86] !== Y ||
        eQ[87] !== ee ||
        eQ[88] !== et ||
        eQ[89] !== en ||
        eQ[90] !== er ||
        eQ[91] !== td ||
        eQ[92] !== tm
          ? ((eo = (0, r.jsx)("video", {
              ref: H,
              className:
                "block min-h-0 w-full flex-1 cursor-interaction object-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
              src: nm,
              title: td,
              style: tm,
              width: nf,
              height: nh,
              "aria-label": e5,
              tabIndex: 0,
              disablePictureInPicture: tq,
              onLoadStart: U,
              autoPlay: eJ,
              muted: tV,
              playsInline: !0,
              poster: tr,
              preload: tv,
              onClick: t6,
              onKeyDown: q,
              onDurationChange: X,
              onTimeUpdate: G,
              onPlay: Q,
              onPlaying: Y,
              onPause: $,
              onEnded: W,
              onVolumeChange: J,
              onRateChange: Z,
              onError: ee,
              onResize: et,
              onLoadedMetadata: en,
              onLoadedData: er,
            })),
            (eQ[75] = eJ),
            (eQ[76] = tq),
            (eQ[77] = e5),
            (eQ[78] = tV),
            (eQ[79] = tr),
            (eQ[80] = tv),
            (eQ[81] = H),
            (eQ[82] = nm),
            (eQ[83] = nf),
            (eQ[84] = nh),
            (eQ[85] = X),
            (eQ[86] = Y),
            (eQ[87] = ee),
            (eQ[88] = et),
            (eQ[89] = en),
            (eQ[90] = er),
            (eQ[91] = td),
            (eQ[92] = tm),
            (eQ[93] = eo))
          : (eo = eQ[93]),
        eQ[94] !== tH || eQ[95] !== tT || eQ[96] !== nn || eQ[97] !== tU
          ? ((el =
              tH && !tT
                ? (0, r.jsx)(P, {
                    className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
                    color: "mediaOverlay",
                    portalContainer: tU,
                    label: nn,
                    onClick: t6,
                    children: (0, r.jsx)(v.I, { asset: s.k }),
                  })
                : null),
            (eQ[94] = tH),
            (eQ[95] = tT),
            (eQ[96] = nn),
            (eQ[97] = tU),
            (eQ[98] = el))
          : (el = eQ[98]))
      let np = tH && tg ? "dark" : void 0,
        nv = tH ? "absolute inset-x-0 bottom-0 bg-media-background/80 text-media-foreground" : "border-t border-subtle"
      eQ[99] !== nv
        ? ((ea = (0, d.A)("controls-aun7ma", "@container/video-controls shrink-0 select-none", nv)),
          (eQ[99] = nv),
          (eQ[100] = ea))
        : (ea = eQ[100])
      let ng = tT ? i.F : s.k
      ;(eQ[101] !== ng ? ((ei = (0, r.jsx)(v.I, { asset: ng })), (eQ[101] = ng), (eQ[102] = ei)) : (ei = eQ[102]),
        eQ[103] !== nn || eQ[104] !== tU || eQ[105] !== ei
          ? ((es = (0, r.jsx)(P, { portalContainer: tU, label: nn, onClick: t6, children: ei })),
            (eQ[103] = nn),
            (eQ[104] = tU),
            (eQ[105] = ei),
            (eQ[106] = es))
          : (es = eQ[106]),
        eQ[107] !== tw
          ? ((eu = tw.formatMessage({ id: "markdown.video.seek", defaultMessage: "Seek in video" })),
            (eQ[107] = tw),
            (eQ[108] = eu))
          : (eu = eQ[108]))
      let nx = tD <= 0,
        nb = tD || 1,
        nw = Math.min(t_, tD)
      ;(eQ[109] !== nw ? ((ed = [nw]), (eQ[109] = nw), (eQ[110] = ed)) : (ed = eQ[110]),
        eQ[111] !== tD || eQ[112] !== tH
          ? ((ec = (e) => {
              let t = ty.current
              tH &&
                tD > 0 &&
                null != t &&
                ("ArrowRight" === e.key || "ArrowLeft" === e.key) &&
                (e.preventDefault(),
                (t.currentTime = Math.max(0, Math.min(tD, t.currentTime + ("ArrowRight" === e.key ? 5 : -5)))),
                tC(t.currentTime))
            }),
            (eQ[111] = tD),
            (eQ[112] = tH),
            (eQ[113] = ec))
          : (ec = eQ[113]),
        eQ[114] !== tD
          ? ((em = (e) => {
              let t = ty.current
              null == t ||
                tD <= 0 ||
                0 !== e.button ||
                null != tS.current ||
                ((tS.current = { pointerId: e.pointerId, wasPlaying: !t.paused }), t.pause())
            }),
            (eQ[114] = tD),
            (eQ[115] = em))
          : (em = eQ[115]),
        eQ[116] === Symbol.for("react.memo_cache_sentinel")
          ? ((ef = (e) => {
              let [t] = e,
                n = ty.current
              null != n && null != t && ((n.currentTime = t), tC(n.currentTime))
            }),
            (eQ[116] = ef))
          : (ef = eQ[116]),
        eQ[117] !== t5 ||
        eQ[118] !== eu ||
        eQ[119] !== nx ||
        eQ[120] !== nb ||
        eQ[121] !== ed ||
        eQ[122] !== ec ||
        eQ[123] !== em
          ? ((eh = (0, r.jsx)("span", {
              className: "flex min-w-0 flex-1 @max-xs/video-controls:order-first @max-xs/video-controls:basis-full",
              children: (0, r.jsx)(_, {
                label: eu,
                valueText: t5,
                disabled: nx,
                min: 0,
                max: nb,
                step: 0.1,
                value: ed,
                onKeyDown: ec,
                onPointerDownCapture: em,
                onPointerUp: t3,
                onPointerCancel: t3,
                onLostPointerCapture: t3,
                onValueChange: ef,
              }),
            })),
            (eQ[117] = t5),
            (eQ[118] = eu),
            (eQ[119] = nx),
            (eQ[120] = nb),
            (eQ[121] = ed),
            (eQ[122] = ec),
            (eQ[123] = em),
            (eQ[124] = eh))
          : (eh = eQ[124]),
        eQ[125] !== t5
          ? ((ep = (0, r.jsx)("span", {
              className: "shrink-0 text-xs whitespace-nowrap text-secondary tabular-nums",
              children: t5,
            })),
            (eQ[125] = t5),
            (eQ[126] = ep))
          : (ep = eQ[126]),
        eQ[127] === Symbol.for("react.memo_cache_sentinel")
          ? ((ev = (e) => {
              ;(tY(!1), tW(e))
            }),
            (eQ[127] = ev))
          : (ev = eQ[127]),
        eQ[128] !== ne ? ((eg = (0, r.jsx)(ne, {})), (eQ[128] = ne), (eQ[129] = eg)) : (eg = eQ[129]),
        eQ[130] !== tU || eQ[131] !== eg || eQ[132] !== nt
          ? ((ex = (0, r.jsx)(x.Wv, {
              asChild: !0,
              children: (0, r.jsx)(P, { portalContainer: tU, label: nt, children: eg }),
            })),
            (eQ[130] = tU),
            (eQ[131] = eg),
            (eQ[132] = nt),
            (eQ[133] = ex))
          : (ex = eQ[133]),
        eQ[134] !== tw
          ? ((eb = tw.formatMessage({ id: "markdown.video.mute", defaultMessage: "Mute video" })),
            (eQ[134] = tw),
            (eQ[135] = eb))
          : (eb = eQ[135]),
        eQ[136] === Symbol.for("react.memo_cache_sentinel")
          ? ((ew = () => {
              let e = ty.current
              null != e && (e.muted = !e.muted)
            }),
            (eQ[136] = ew))
          : (ew = eQ[136]),
        eQ[137] !== ne ? ((ey = (0, r.jsx)(ne, {})), (eQ[137] = ne), (eQ[138] = ey)) : (ey = eQ[138]),
        eQ[139] !== tV || eQ[140] !== tU || eQ[141] !== eb || eQ[142] !== ey
          ? ((eS = (0, r.jsx)(P, { portalContainer: tU, label: eb, "aria-pressed": tV, onClick: ew, children: ey })),
            (eQ[139] = tV),
            (eQ[140] = tU),
            (eQ[141] = eb),
            (eQ[142] = ey),
            (eQ[143] = eS))
          : (eS = eQ[143]),
        eQ[144] !== t9 || eQ[145] !== tw
          ? ((ej = tw.formatNumber(t9, { style: "percent" })), (eQ[144] = t9), (eQ[145] = tw), (eQ[146] = ej))
          : (ej = eQ[146]),
        eQ[147] !== t9 ? ((eM = [t9]), (eQ[147] = t9), (eQ[148] = eM)) : (eM = eQ[148]),
        eQ[149] === Symbol.for("react.memo_cache_sentinel")
          ? ((ek = (e) => {
              let [t] = e,
                n = ty.current
              null != n && null != t && ((n.volume = t), (n.muted = !1))
            }),
            (eQ[149] = ek))
          : (ek = eQ[149]),
        eQ[150] !== ej || eQ[151] !== eM || eQ[152] !== nt
          ? ((eP = (0, r.jsx)(_, {
              label: nt,
              valueText: ej,
              min: 0,
              max: 1,
              step: 0.01,
              value: eM,
              onValueChange: ek,
            })),
            (eQ[150] = ej),
            (eQ[151] = eM),
            (eQ[152] = nt),
            (eQ[153] = eP))
          : (eP = eQ[153]),
        eQ[154] !== eS || eQ[155] !== eP
          ? ((e_ = (0, r.jsxs)("span", { className: "flex w-40 items-center gap-2", children: [eS, eP] })),
            (eQ[154] = eS),
            (eQ[155] = eP),
            (eQ[156] = e_))
          : (e_ = eQ[156]),
        eQ[157] !== tU || eQ[158] !== e_ || eQ[159] !== nt
          ? ((eC = (0, r.jsx)(x.hl, {
              align: "end",
              side: "bottom",
              size: "content",
              variant: "menu",
              portalContainer: tU,
              "aria-label": nt,
              children: e_,
            })),
            (eQ[157] = tU),
            (eQ[158] = e_),
            (eQ[159] = nt),
            (eQ[160] = eC))
          : (eC = eQ[160]),
        eQ[161] !== ex || eQ[162] !== eC
          ? ((eD = (0, r.jsxs)(x.AM, { onOpenChange: ev, children: [ex, eC] })),
            (eQ[161] = ex),
            (eQ[162] = eC),
            (eQ[163] = eD))
          : (eD = eQ[163]),
        eQ[164] === Symbol.for("react.memo_cache_sentinel")
          ? ((eE = (e) => {
              ;(tY(!1), tW(e), e || tG(!1))
            }),
            (eQ[164] = eE))
          : (eE = eQ[164]),
        eQ[165] !== tw
          ? ((eT = tw.formatMessage({ id: "markdown.video.options", defaultMessage: "Video options" })),
            (eQ[165] = tw),
            (eQ[166] = eT))
          : (eT = eQ[166]),
        eQ[167] === Symbol.for("react.memo_cache_sentinel")
          ? ((eR = (0, r.jsx)(g.l0Y, {})), (eQ[167] = eR))
          : (eR = eQ[167]),
        eQ[168] !== tU || eQ[169] !== eT
          ? ((eI = (0, r.jsx)(P, { portalContainer: tU, label: eT, children: eR })),
            (eQ[168] = tU),
            (eQ[169] = eT),
            (eQ[170] = eI))
          : (eI = eQ[170]),
        eQ[171] !== tt
          ? ((eA =
              null != tt
                ? (0, r.jsxs)(r.Fragment, {
                    children: [
                      (0, r.jsx)(p.ms.Item, {
                        onSelect: () => t7(tt()),
                        children: (0, r.jsx)(f.A, {
                          id: "markdown.video.saveCopy",
                          defaultMessage: "Save video as\u2026",
                        }),
                      }),
                      (0, r.jsx)(p.ms.Separator, {}),
                    ],
                  })
                : null),
            (eQ[171] = tt),
            (eQ[172] = eA))
          : (eA = eQ[172]),
        eQ[173] !== tX || eQ[174] !== tu
          ? ((eV =
              null != tu
                ? (0, r.jsxs)(r.Fragment, {
                    children: [
                      (0, r.jsx)(p.ms.Item, {
                        onSelect: (e) => {
                          ;(e.preventDefault(), (0, w.lW)(tu).then(tG))
                        },
                        children: tX
                          ? (0, r.jsx)(f.A, { id: "markdown.video.linkCopied", defaultMessage: "Link copied" })
                          : (0, r.jsx)(f.A, { id: "markdown.video.copyLink", defaultMessage: "Copy link" }),
                      }),
                      (0, r.jsx)(p.ms.Separator, {}),
                    ],
                  })
                : null),
            (eQ[173] = tX),
            (eQ[174] = tu),
            (eQ[175] = eV))
          : (eV = eQ[175]),
        eQ[176] === Symbol.for("react.memo_cache_sentinel")
          ? ((eL = (0, r.jsx)(p.ms.SectionLabel, {
              children: (0, r.jsx)(f.A, { id: "markdown.video.speed", defaultMessage: "Playback speed" }),
            })),
            (eQ[176] = eL))
          : (eL = eQ[176]))
      let ny = String(tN)
      return (
        eQ[177] === Symbol.for("react.memo_cache_sentinel")
          ? ((eN = (e) => {
              let t = ty.current
              null != t && (t.playbackRate = Number(e))
            }),
            (eK = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2].map(k)),
            (eQ[177] = eN),
            (eQ[178] = eK))
          : ((eN = eQ[177]), (eK = eQ[178])),
        eQ[179] !== ny
          ? ((eF = (0, r.jsx)(p.ms.RadioGroup, { value: ny, onValueChange: eN, children: eK })),
            (eQ[179] = ny),
            (eQ[180] = eF))
          : (eF = eQ[180]),
        eQ[181] !== tq || eQ[182] !== tj
          ? ((ez =
              !tq && tj?.ownerDocument.pictureInPictureEnabled
                ? (0, r.jsx)(p.ms.Item, {
                    onSelect: t8,
                    children: (0, r.jsx)(f.A, {
                      id: "markdown.video.pictureInPicture",
                      defaultMessage: "Picture in picture",
                    }),
                  })
                : null),
            (eQ[181] = tq),
            (eQ[182] = tj),
            (eQ[183] = ez))
          : (ez = eQ[183]),
        eQ[184] !== tU || eQ[185] !== eI || eQ[186] !== eA || eQ[187] !== eV || eQ[188] !== eF || eQ[189] !== ez
          ? ((eB = (0, r.jsxs)(p.Ab, {
              align: "end",
              portalContainer: tU,
              onOpenChange: eE,
              triggerButton: eI,
              children: [eA, eV, eL, eF, ez],
            })),
            (eQ[184] = tU),
            (eQ[185] = eI),
            (eQ[186] = eA),
            (eQ[187] = eV),
            (eQ[188] = eF),
            (eQ[189] = ez),
            (eQ[190] = eB))
          : (eB = eQ[190]),
        eQ[191] !== th ||
        eQ[192] !== nr ||
        eQ[193] !== tw ||
        eQ[194] !== tk ||
        eQ[195] !== e3 ||
        eQ[196] !== tj ||
        eQ[197] !== tU ||
        eQ[198] !== t4
          ? ((eO =
              null != e3 || (th && tj?.ownerDocument.fullscreenEnabled)
                ? (0, r.jsx)(P, {
                    portalContainer: tU,
                    label:
                      null != e3
                        ? tw.formatMessage({ id: "markdown.video.expand", defaultMessage: "Expand video" })
                        : nr,
                    onClick: t4,
                    children: tk ? (0, r.jsx)(v.I, { asset: a.i }) : (0, r.jsx)(g.Zdv, {}),
                  })
                : null),
            (eQ[191] = th),
            (eQ[192] = nr),
            (eQ[193] = tw),
            (eQ[194] = tk),
            (eQ[195] = e3),
            (eQ[196] = tj),
            (eQ[197] = tU),
            (eQ[198] = t4),
            (eQ[199] = eO))
          : (eO = eQ[199]),
        eQ[200] !== eD || eQ[201] !== eB || eQ[202] !== eO
          ? ((eH = (0, r.jsxs)("span", {
              className: "ms-auto flex shrink-0 items-center gap-1.5",
              children: [eD, eB, eO],
            })),
            (eQ[200] = eD),
            (eQ[201] = eB),
            (eQ[202] = eO),
            (eQ[203] = eH))
          : (eH = eQ[203]),
        eQ[204] !== es || eQ[205] !== eh || eQ[206] !== ep || eQ[207] !== eH
          ? ((eU = (0, r.jsxs)("span", {
              className:
                "flex h-toolbar-pane flex-wrap items-center gap-x-2 px-2 @max-xs/video-controls:h-auto @max-xs/video-controls:py-1",
              children: [es, eh, ep, eH],
            })),
            (eQ[204] = es),
            (eQ[205] = eh),
            (eQ[206] = ep),
            (eQ[207] = eH),
            (eQ[208] = eU))
          : (eU = eQ[208]),
        eQ[209] !== tF
          ? ((eq = tF
              ? (0, r.jsx)("span", {
                  role: "status",
                  className: "block px-2 pb-2 text-xs text-secondary",
                  children:
                    "pip" === tF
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
            (eQ[209] = tF),
            (eQ[210] = eq))
          : (eq = eQ[210]),
        eQ[211] !== eU || eQ[212] !== eq || eQ[213] !== np || eQ[214] !== ea
          ? ((eX = (0, r.jsxs)("span", { "data-theme": np, className: ea, children: [eU, eq] })),
            (eQ[211] = eU),
            (eQ[212] = eq),
            (eQ[213] = np),
            (eQ[214] = ea),
            (eQ[215] = eX))
          : (eX = eQ[215]),
        eQ[216] !== tl ||
        eQ[217] !== eX ||
        eQ[218] !== z ||
        eQ[219] !== B ||
        eQ[220] !== nu ||
        eQ[221] !== nd ||
        eQ[222] !== nc ||
        eQ[223] !== O ||
        eQ[224] !== eo ||
        eQ[225] !== el
          ? ((eG = (0, r.jsxs)("span", {
              ref: tM,
              style: z,
              className: B,
              "data-markdown-copy": "exclude",
              "data-theme": nu,
              "aria-busy": nd,
              "data-controls-hidden": nc,
              onKeyDownCapture: O,
              children: [eo, tl, el, eX],
            })),
            (eQ[216] = tl),
            (eQ[217] = eX),
            (eQ[218] = z),
            (eQ[219] = B),
            (eQ[220] = nu),
            (eQ[221] = nd),
            (eQ[222] = nc),
            (eQ[223] = O),
            (eQ[224] = eo),
            (eQ[225] = el),
            (eQ[226] = eG))
          : (eG = eQ[226]),
        eG
      )
    }
    function k(e) {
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
        a,
        i,
        s,
        u = (0, o.c)(11)
      return (
        u[0] !== e
          ? (({ label: t, portalContainer: n, ...a } = e), (u[0] = e), (u[1] = t), (u[2] = n), (u[3] = a))
          : ((t = u[1]), (n = u[2]), (a = u[3])),
        u[4] !== t || u[5] !== a
          ? ((i = (0, r.jsx)(h.$, { color: "ghostSecondary", size: "toolbar", uniform: !0, "aria-label": t, ...a })),
            (u[4] = t),
            (u[5] = a),
            (u[6] = i))
          : (i = u[6]),
        u[7] !== t || u[8] !== n || u[9] !== i
          ? ((s = (0, r.jsx)(l.m, { content: t, portalContainer: n, children: i })),
            (u[7] = t),
            (u[8] = n),
            (u[9] = i),
            (u[10] = s))
          : (s = u[10]),
        s
      )
    }
    function _(e) {
      let t,
        n,
        l,
        a,
        i,
        s,
        m,
        f,
        h,
        p,
        v,
        g,
        x,
        b,
        w = (0, o.c)(34)
      w[0] !== e
        ? (({ label: t, min: l, max: a, valueText: i, ...n } = e),
          (w[0] = e),
          (w[1] = t),
          (w[2] = n),
          (w[3] = l),
          (w[4] = a),
          (w[5] = i))
        : ((t = w[1]), (n = w[2]), (l = w[3]), (a = w[4]), (i = w[5]))
      let y = void 0 === l ? 0 : l,
        S = void 0 === a ? 100 : a,
        [j, M] = (0, c.useState)(!1),
        k = (0, c.useRef)(null)
      w[6] !== S || w[7] !== y || w[8] !== n
        ? ((s = (e) => {
            let t = k.current
            if (n.disabled || null == t) return
            let r = e.currentTarget.getBoundingClientRect(),
              o = t.getBoundingClientRect().width
            if (r.width <= o) return
            let l = Math.min(1, Math.max(0, (e.clientX - r.left - o / 2) / (r.width - o)))
            n.onValueChange?.([y + (S - y) * ("rtl" === e.currentTarget.dir ? 1 - l : l)])
          }),
          (w[6] = S),
          (w[7] = y),
          (w[8] = n),
          (w[9] = s))
        : (s = w[9])
      let P = s
      ;(w[10] === Symbol.for("react.memo_cache_sentinel") ? ((m = () => M(!1)), (w[10] = m)) : (m = w[10]),
        w[11] !== n
          ? ((f = (e) => {
              ;(M(!1), n.onKeyDown?.(e))
            }),
            (w[11] = n),
            (w[12] = f))
          : (f = w[12]),
        w[13] !== n.disabled || w[14] !== P
          ? ((h = (e) => {
              ;(e.preventDefault(),
                n.disabled ||
                  0 !== e.button ||
                  (M(!0), k.current?.setPointerCapture(e.pointerId), k.current?.focus({ preventScroll: !0 }), P(e)))
            }),
            (w[13] = n.disabled),
            (w[14] = P),
            (w[15] = h))
          : (h = w[15]),
        w[16] !== P
          ? ((p = (e) => {
              ;(e.preventDefault(), k.current?.hasPointerCapture(e.pointerId) && P(e))
            }),
            (w[16] = P),
            (w[17] = p))
          : (p = w[17]),
        w[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, r.jsx)(u.CC, {
              className: "relative h-0.5 grow rounded-full bg-border",
              children: (0, r.jsx)(u.Q6, { className: "absolute h-full rounded-full bg-text" }),
            })),
            (w[18] = v))
          : (v = w[18]))
      let _ = !j && "focus-visible:ring-2 focus-visible:ring-ring"
      return (
        w[19] !== _
          ? ((g = (0, d.A)(
              "block h-4 w-4 cursor-interaction rounded-full border border-default bg-surface-tertiary shadow-md focus:outline-none data-[disabled]:cursor-default",
              _,
            )),
            (w[19] = _),
            (w[20] = g))
          : (g = w[20]),
        w[21] !== t || w[22] !== n.disabled || w[23] !== g || w[24] !== i
          ? ((x = (0, r.jsx)(u.zi, {
              ref: k,
              className: g,
              "aria-label": t,
              "aria-disabled": n.disabled,
              "aria-valuetext": i,
            })),
            (w[21] = t),
            (w[22] = n.disabled),
            (w[23] = g),
            (w[24] = i),
            (w[25] = x))
          : (x = w[25]),
        w[26] !== S || w[27] !== y || w[28] !== n || w[29] !== x || w[30] !== f || w[31] !== h || w[32] !== p
          ? ((b = (0, r.jsxs)(u.bL, {
              className: "relative flex h-6 min-w-0 flex-1 touch-none items-center data-[disabled]:opacity-40",
              min: y,
              max: S,
              onBlur: m,
              ...n,
              onKeyDown: f,
              onPointerDown: h,
              onPointerMove: p,
              children: [v, x],
            })),
            (w[26] = S),
            (w[27] = y),
            (w[28] = n),
            (w[29] = x),
            (w[30] = f),
            (w[31] = h),
            (w[32] = p),
            (w[33] = b))
          : (b = w[33]),
        b
      )
    }
    function C(e) {
      let t = Math.max(0, e)
      return `${Math.floor(t / 60)}:${(t % 60).toString().padStart(2, "0")}`
    }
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
    n.d(t, { Q6: () => L, bL: () => C, zi: () => O, CC: () => A })
    var r = n("AApV"),
      o = n("duD4"),
      l = n("kUVq"),
      a = n("JIN0"),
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
      g = ["PageUp", "PageDown"],
      x = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"],
      b = {
        "from-left": ["Home", "PageDown", "ArrowDown", "ArrowLeft"],
        "from-right": ["Home", "PageDown", "ArrowDown", "ArrowRight"],
        "from-bottom": ["Home", "PageDown", "ArrowDown", "ArrowLeft"],
        "from-top": ["Home", "PageDown", "ArrowUp", "ArrowLeft"],
      },
      w = "Slider",
      [y, S, j] = (0, f.N)(w),
      [M, k] = (0, i.A)(w, [j]),
      [P, _] = M(w),
      C = r.forwardRef(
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
              value: b,
              onValueChange: w = v(() => {}, "onValueChange"),
              onValueCommit: S = v(() => {}, "onValueCommit"),
              inverted: j = !1,
              form: M,
              ...k
            } = e,
            _ = r.useRef(new Set()),
            C = r.useRef(0),
            D = r.useRef(!1),
            E = "horizontal" === c,
            [I, A] = r.useState(null),
            V = (0, a.s)(t, A),
            [L = [], N] = (0, s.i)({
              prop: b,
              defaultProp: p,
              onChange: v((e) => {
                let t = [..._.current]
                ;(t[C.current]?.focus({ preventScroll: !0, focusVisible: D.current }), (D.current = !1), w(e))
              }, "onChange"),
            }),
            K = r.useRef(L),
            F = r.useRef(L)
          function z(e) {
            let t = G(L, e)
            H(e, t)
          }
          function B(e) {
            H(e, C.current)
          }
          function O() {
            String(L) !== String(K.current) && S(L)
          }
          function H(e, t, { commit: n } = { commit: !1 }) {
            let r = J(d),
              l = Z(Math.round((e - i) / d) * d + i, r),
              a = (0, o.q)(l, [i, u])
            N((e = []) => {
              let r = U(e, a, t)
              if (!$(r, f * d)) return e
              {
                C.current = r.indexOf(a)
                let t = String(r) !== String(e)
                return (t && n && S(r), t ? r : e)
              }
            })
          }
          return (
            r.useEffect(() => {
              let e = M ? I?.ownerDocument.getElementById(M) : I?.closest("form")
              if (e instanceof HTMLFormElement) {
                let t = v(() => N(F.current), "reset")
                return (e.addEventListener("reset", t), () => e.removeEventListener("reset", t))
              }
            }, [I, M, N]),
            v(z, "handleSlideStart"),
            v(B, "handleSlideMove"),
            v(O, "handleSlideEnd"),
            v(H, "updateValues"),
            (0, h.jsx)(P, {
              scope: e.__scopeSlider,
              name: n,
              disabled: m,
              min: i,
              max: u,
              valueIndexToChangeRef: C,
              thumbs: _.current,
              values: L,
              orientation: c,
              form: M,
              children: (0, h.jsx)(y.Provider, {
                scope: e.__scopeSlider,
                children: (0, h.jsx)(y.Slot, {
                  scope: e.__scopeSlider,
                  children: (0, h.jsx)(E ? T : R, {
                    "aria-disabled": m,
                    "data-disabled": m ? "" : void 0,
                    ...k,
                    ref: V,
                    onPointerDown: (0, l.mK)(k.onPointerDown, () => {
                      m || ((K.current = L), (D.current = !1))
                    }),
                    min: i,
                    max: u,
                    inverted: j,
                    onSlideStart: m ? void 0 : z,
                    onSlideMove: m ? void 0 : B,
                    onSlideEnd: m ? void 0 : O,
                    onHomeKeyDown: () => {
                      m || ((D.current = !0), H(i, 0, { commit: !0 }))
                    },
                    onEndKeyDown: () => {
                      m || ((D.current = !0), H(u, L.length - 1, { commit: !0 }))
                    },
                    onStepKeyDown: ({ event: e, direction: t }) => {
                      if (!m) {
                        D.current = !0
                        let n = g.includes(e.key) || (e.shiftKey && x.includes(e.key)),
                          r = C.current
                        H(ee(L[r], { min: i, step: d, direction: t, multiplier: n ? 10 : 1 }), r, { commit: !0 })
                      }
                    },
                  }),
                }),
              }),
            })
          )
        }, "Slider"),
      ),
      [D, E] = M(w, { startEdge: "left", endEdge: "right", size: "width", direction: 1 }),
      T = r.forwardRef(
        v(function (e, t) {
          let {
              min: n,
              max: o,
              dir: l,
              inverted: i,
              onSlideStart: s,
              onSlideMove: d,
              onSlideEnd: c,
              onStepKeyDown: m,
              ...f
            } = e,
            [p, g] = r.useState(null),
            x = (0, a.s)(t, g),
            w = r.useRef(void 0),
            y = (0, u.useDirection)(l),
            S = "ltr" === y,
            j = (S && !i) || (!S && i)
          function M(e) {
            let t = w.current || p.getBoundingClientRect(),
              r = W([0, t.width], j ? [n, o] : [o, n])
            return ((w.current = t), r(e - t.left))
          }
          return (
            v(M, "getValueFromPointer"),
            (0, h.jsx)(D, {
              scope: e.__scopeSlider,
              startEdge: j ? "left" : "right",
              endEdge: j ? "right" : "left",
              direction: j ? 1 : -1,
              size: "width",
              children: (0, h.jsx)(I, {
                dir: y,
                "data-orientation": "horizontal",
                ...f,
                ref: x,
                style: { ...f.style, "--radix-slider-thumb-transform": "translateX(-50%)" },
                onSlideStart: (e) => {
                  let t = M(e.clientX)
                  s?.(t)
                },
                onSlideMove: (e) => {
                  let t = M(e.clientX)
                  d?.(t)
                },
                onSlideEnd: () => {
                  ;((w.current = void 0), c?.())
                },
                onStepKeyDown: (e) => {
                  let t = b[j ? "from-left" : "from-right"].includes(e.key)
                  m?.({ event: e, direction: t ? -1 : 1 })
                },
              }),
            })
          )
        }, "SliderHorizontal"),
      ),
      R = r.forwardRef(
        v(function (e, t) {
          let {
              min: n,
              max: o,
              inverted: l,
              onSlideStart: i,
              onSlideMove: s,
              onSlideEnd: u,
              onStepKeyDown: d,
              ...c
            } = e,
            m = r.useRef(null),
            f = (0, a.s)(t, m),
            p = r.useRef(void 0),
            g = !l
          function x(e) {
            let t = p.current || m.current.getBoundingClientRect(),
              r = W([0, t.height], g ? [o, n] : [n, o])
            return ((p.current = t), r(e - t.top))
          }
          return (
            v(x, "getValueFromPointer"),
            (0, h.jsx)(D, {
              scope: e.__scopeSlider,
              startEdge: g ? "bottom" : "top",
              endEdge: g ? "top" : "bottom",
              size: "height",
              direction: g ? 1 : -1,
              children: (0, h.jsx)(I, {
                "data-orientation": "vertical",
                ...c,
                ref: f,
                style: { ...c.style, "--radix-slider-thumb-transform": "translateY(50%)" },
                onSlideStart: (e) => {
                  let t = x(e.clientY)
                  i?.(t)
                },
                onSlideMove: (e) => {
                  let t = x(e.clientY)
                  s?.(t)
                },
                onSlideEnd: () => {
                  ;((p.current = void 0), u?.())
                },
                onStepKeyDown: (e) => {
                  let t = b[g ? "from-bottom" : "from-top"].includes(e.key)
                  d?.({ event: e, direction: t ? -1 : 1 })
                },
              }),
            })
          )
        }, "SliderVertical"),
      ),
      I = r.forwardRef(
        v(function (e, t) {
          let {
              __scopeSlider: n,
              onSlideStart: r,
              onSlideMove: o,
              onSlideEnd: a,
              onHomeKeyDown: i,
              onEndKeyDown: s,
              onStepKeyDown: u,
              ...d
            } = e,
            c = _(w, n)
          return (0, h.jsx)(m.sG.span, {
            ...d,
            ref: t,
            onKeyDown: (0, l.mK)(e.onKeyDown, (e) => {
              "Home" === e.key
                ? (i(e), e.preventDefault())
                : "End" === e.key
                  ? (s(e), e.preventDefault())
                  : g.concat(x).includes(e.key) && (u(e), e.preventDefault())
            }),
            onPointerDown: (0, l.mK)(e.onPointerDown, (e) => {
              let t = e.target
              ;(t.setPointerCapture(e.pointerId),
                e.preventDefault(),
                c.thumbs.has(t) ? t.focus({ preventScroll: !0, focusVisible: !1 }) : r(e))
            }),
            onPointerMove: (0, l.mK)(e.onPointerMove, (e) => {
              e.target.hasPointerCapture(e.pointerId) && o(e)
            }),
            onPointerUp: (0, l.mK)(e.onPointerUp, (e) => {
              let t = e.target
              t.hasPointerCapture(e.pointerId) && (t.releasePointerCapture(e.pointerId), a(e))
            }),
          })
        }, "SliderImpl"),
      ),
      A = r.forwardRef(
        v(function (e, t) {
          let { __scopeSlider: n, ...r } = e,
            o = _("SliderTrack", n)
          return (0, h.jsx)(m.sG.span, {
            "data-disabled": o.disabled ? "" : void 0,
            "data-orientation": o.orientation,
            ...r,
            ref: t,
          })
        }, "SliderTrack"),
      ),
      V = "SliderRange",
      L = r.forwardRef(
        v(function (e, t) {
          let { __scopeSlider: n, ...o } = e,
            l = _(V, n),
            i = E(V, n),
            s = r.useRef(null),
            u = (0, a.s)(t, s),
            d = l.values.length,
            c = l.values.map((e) => q(e, l.min, l.max)),
            f = d > 1 ? Math.min(...c) : 0,
            p = 100 - Math.max(...c)
          return (0, h.jsx)(m.sG.span, {
            "data-orientation": l.orientation,
            "data-disabled": l.disabled ? "" : void 0,
            ...o,
            ref: u,
            style: { ...e.style, [i.startEdge]: f + "%", [i.endEdge]: p + "%" },
          })
        }, "SliderRange"),
      ),
      [N, K] = M("SliderThumb")
    function F(e) {
      let { __scopeSlider: t, name: n, children: o, internal_do_not_use_render: l } = e,
        a = _("SliderThumbProvider", t),
        i = S(t),
        [s, u] = r.useState(null),
        d = r.useMemo(() => (s ? i().findIndex((e) => e.ref.current === s) : -1), [i, s]),
        m = (0, c.X)(s),
        f = !s || !!a.form || !!s.closest("form"),
        p = a.values[d],
        v = n ?? (a.name ? a.name + (a.values.length > 1 ? "[]" : "") : void 0),
        g = void 0 === p ? 0 : q(p, a.min, a.max)
      r.useEffect(() => {
        if (s)
          return (
            a.thumbs.add(s),
            () => {
              a.thumbs.delete(s)
            }
          )
      }, [s, a.thumbs])
      let x = {
        value: p,
        name: v,
        form: a.form,
        isFormControl: f,
        index: d,
        thumb: s,
        onThumbChange: u,
        percent: g,
        size: m,
      }
      return (0, h.jsx)(N, { scope: t, ...x, children: et(l) ? l(x) : o })
    }
    v(F, "SliderThumbProvider")
    var z = "SliderThumbTrigger",
      B = r.forwardRef(
        v(function (e, t) {
          let { __scopeSlider: n, ...r } = e,
            o = _(z, n),
            i = E(z, n),
            { index: s, value: u, percent: d, size: c, onThumbChange: f } = K(z, n),
            p = (0, a.s)(t, f),
            v = X(s, o.values.length),
            g = c?.[i.size],
            x = g ? Q(g, d, i.direction) : 0
          return (0, h.jsx)("span", {
            style: {
              transform: "var(--radix-slider-thumb-transform)",
              position: "absolute",
              [i.startEdge]: `calc(${d}% + ${x}px)`,
            },
            children: (0, h.jsx)(y.ItemSlot, {
              scope: n,
              children: (0, h.jsx)(m.sG.span, {
                role: "slider",
                "aria-label": e["aria-label"] || v,
                "aria-valuemin": o.min,
                "aria-valuenow": u,
                "aria-valuemax": o.max,
                "aria-orientation": o.orientation,
                "data-orientation": o.orientation,
                "data-disabled": o.disabled ? "" : void 0,
                tabIndex: o.disabled ? void 0 : 0,
                ...r,
                ref: p,
                style: void 0 === u ? { display: "none" } : e.style,
                onFocus: (0, l.mK)(e.onFocus, () => {
                  o.valueIndexToChangeRef.current = s
                }),
              }),
            }),
          })
        }, "SliderThumbTrigger"),
      ),
      O = r.forwardRef(
        v(function (e, t) {
          let { __scopeSlider: n, name: r, ...o } = e
          return (0, h.jsx)(F, {
            __scopeSlider: n,
            name: r,
            internal_do_not_use_render: ({ index: e, isFormControl: r }) =>
              (0, h.jsxs)(h.Fragment, {
                children: [
                  (0, h.jsx)(B, { ...o, ref: t, __scopeSlider: n }),
                  r ? (0, h.jsx)(H, { __scopeSlider: n }, e) : null,
                ],
              }),
          })
        }, "SliderThumb"),
      ),
      H = r.forwardRef(
        v(function ({ __scopeSlider: e, ...t }, n) {
          let { value: o, name: l, form: i } = K("SliderBubbleInput", e),
            s = r.useRef(null),
            u = (0, a.s)(s, n),
            c = d(o)
          return (
            r.useEffect(() => {
              let e = s.current
              if (!e) return
              let t = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set
              if (c !== o && t) {
                let n = new Event("input", { bubbles: !0 })
                ;(t.call(e, o), e.dispatchEvent(n))
              }
            }, [c, o]),
            (0, h.jsx)(m.sG.input, { style: { display: "none" }, name: l, form: i, ...t, ref: u, defaultValue: o })
          )
        }, "SliderBubbleInput"),
      )
    function U(e = [], t, n) {
      let r = [...e]
      return ((r[n] = t), r.sort((e, t) => e - t))
    }
    function q(e, t, n) {
      return (0, o.q)((100 / (n - t)) * (e - t), [0, 100])
    }
    function X(e, t) {
      return t > 2 ? `Value ${e + 1} of ${t}` : 2 === t ? ["Minimum", "Maximum"][e] : void 0
    }
    function G(e, t) {
      if (1 === e.length) return 0
      let n = e.map((e) => Math.abs(e - t)),
        r = Math.min(...n)
      return n.indexOf(r)
    }
    function Q(e, t, n) {
      let r = e / 2,
        o = W([0, 50], [0, r])
      return (r - o(t) * n) * n
    }
    function Y(e) {
      return e.slice(0, -1).map((t, n) => e[n + 1] - t)
    }
    function $(e, t) {
      return !(t > 0) || Math.min(...Y(e)) >= t
    }
    function W(e, t) {
      return (n) => {
        if (e[0] === e[1] || t[0] === t[1]) return t[0]
        let r = (t[1] - t[0]) / (e[1] - e[0])
        return t[0] + r * (n - e[0])
      }
    }
    function J(e) {
      if (!Number.isFinite(e)) return 0
      let t = e.toString()
      if (t.includes("e")) {
        let [e, n] = t.split("e"),
          r = e.split(".")[1] || "",
          o = Number(n)
        return Math.max(0, r.length - o)
      }
      let n = t.split(".")[1]
      return n ? n.length : 0
    }
    function Z(e, t) {
      let n = Math.pow(10, t)
      return Math.round(e * n) / n
    }
    function ee(e, { min: t, step: n, direction: r, multiplier: o }) {
      let l,
        a = J(n),
        i = (e - t) / n,
        s = Math.round(i)
      return ((l = Z(s * n + t, a) === Z(e, a) ? s + o * r : r > 0 ? Math.ceil(i) : Math.floor(i)), Z(l * n + t, a))
    }
    function et(e) {
      return "function" == typeof e
    }
    ;(v(U, "getNextSortedValues"),
      v(q, "convertValueToPercentage"),
      v(X, "getLabel"),
      v(G, "getClosestValueIndex"),
      v(Q, "getThumbInBoundsOffset"),
      v(Y, "getStepsBetweenValues"),
      v($, "hasMinStepsBetweenValues"),
      v(W, "linearScale"),
      v(J, "getDecimalCount"),
      v(Z, "roundValue"),
      v(ee, "getNextStepValue"),
      v(et, "isFunction"))
  },
}
//# sourceMappingURL=759492.673a1d8c14.js.map
