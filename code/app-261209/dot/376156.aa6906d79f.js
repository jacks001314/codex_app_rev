export const __rspack_esm_ids = [376156]
export const __webpack_modules__ = {
  keDc(e, t, n) {
    e.exports = n.p + "assets/65e1f7f9bbc7.svg"
  },
  fP3y(e, t, n) {
    e.exports = n.p + "assets/eed095b8404d.svg"
  },
  qrln(e, t, n) {
    e.exports = n.p + "assets/0a1329508cdf.svg"
  },
  RXuq(e, t, n) {
    e.exports = n.p + "assets/da832e892441.svg"
  },
  iFq6(e, t, n) {
    var l = n("fo2r"),
      i = n("OWtl"),
      a = n("nvO1")
    let s = (0, l.i1)(i.u, (e, { get: t }) => t(a.rN, e)),
      o = (0, l.i1)(i.u, (e, { get: t }) => {
        if (t(s, e)) {
          let { data: n, isError: l, isLoading: i } = t(a.IB, e)
          return { data: n?.filter((t) => t.workspace_id === e), isError: l, isLoading: i }
        }
        return null
      })
    n.d(t, {}, { l: o, w: s })
  },
  SgPg(e, t, n) {
    var l = n("alUj"),
      i = n("niyd"),
      a = n("JIuM"),
      s = n("LhhH"),
      o = n("ISnp")
    n.d(
      t,
      {},
      {
        T: function (e) {
          let t,
            n = (0, i.c)(10),
            {
              avatarUrl: r,
              colorKey: c,
              fadeIn: d,
              initialsAppearance: u,
              loading: p,
              loadingFallback: m,
              muted: f,
              name: g,
              size: h,
            } = e,
            x = void 0 === h ? "md" : h,
            { isProfileVisible: j } = (0, o.D)(),
            { src: v, isError: y } = (0, a._w)(j ? r : null),
            k = j && (p || (null != r && null == v && !y)) ? m : void 0
          return (
            n[0] !== c ||
            n[1] !== d ||
            n[2] !== u ||
            n[3] !== m ||
            n[4] !== f ||
            n[5] !== g ||
            n[6] !== x ||
            n[7] !== v ||
            n[8] !== k
              ? ((t = (0, l.jsx)(s.e, {
                  alt: "",
                  colorKey: c,
                  fadeIn: d,
                  initialsAppearance: u,
                  fallback: k,
                  loadingFallback: m,
                  muted: f,
                  name: g,
                  size: x,
                  src: v,
                })),
                (n[0] = c),
                (n[1] = d),
                (n[2] = u),
                (n[3] = m),
                (n[4] = f),
                (n[5] = g),
                (n[6] = x),
                (n[7] = v),
                (n[8] = k),
                (n[9] = t))
              : (t = n[9]),
            t
          )
        },
      },
    )
  },
  Ciev(e, t, n) {
    n.d(t, { g: () => g })
    var l = n("alUj"),
      i = n("niyd"),
      a = n("JyQW"),
      s = n("on57"),
      o = n("nucZ"),
      r = n("AApV"),
      c = n("ho10"),
      d = n("VsZQ"),
      u = n("Uokk"),
      p = n("T1PX"),
      m = n("V8uZ"),
      f = { cutStart: "cutStart-lekgbQ", xs: "xs-WSZoFg", sm: "sm-IrZY0n", md: "md-dATMy6", inline: "inline-ZFCOHN" }
    function g(e) {
      let t,
        n,
        g,
        j,
        v,
        y,
        k,
        b,
        I,
        A,
        S,
        N,
        M,
        C,
        w,
        _,
        D,
        P = (0, i.c)(66),
        {
          deferInitialFit: U,
          interactive: F,
          layout: z,
          maskOverlap: T,
          overflowSideOffset: L,
          people: R,
          totalCount: E,
          placeholder: O,
          size: H,
        } = e,
        V = void 0 !== U && U,
        W = void 0 === F || F,
        B = void 0 === z ? "fit" : z,
        G = void 0 !== T && T,
        Q = void 0 === H ? "md" : H,
        $ = (0, d.A)(),
        Y = (0, p.I)(),
        q = void 0 === E ? R.length : E,
        K = "fit" === B
      P[0] !== K || P[1] !== R ? ((t = K ? R.slice(0, 4) : R), (P[0] = K), (P[1] = R), (P[2] = t)) : (t = P[2])
      let Z = t,
        [J, X] = (0, r.useState)(Z.length),
        ee = K ? J : Z.length,
        [et, en] = (0, r.useState)(null),
        el = W ? "button" : "span",
        ei = null == q ? null : q - Math.min(ee, Z.length)
      P[3] !== Z.length || P[4] !== V || P[5] !== q
        ? ((n = (e) => {
            let t = e?.firstElementChild,
              n = e?.lastElementChild
            if (null == e || !(t instanceof HTMLElement) || !(n instanceof HTMLElement)) return
            n.style.minWidth = ""
            let l = 0,
              i = null == q || q > Z.length,
              a = () => {
                ;((l = Math.max(l, n.offsetWidth)), (n.style.minWidth = `${l}px`))
                let a = Number.parseFloat(getComputedStyle(n).paddingInlineStart),
                  s = l - a
                t.style.paddingInlineEnd = i ? `${s}px` : ""
                let o = !i && t.clientWidth <= e.clientWidth,
                  r = o ? e.clientWidth : e.clientWidth - s,
                  c = "rtl" === getComputedStyle(e).direction,
                  d = 0,
                  u = 0
                for (let e of t.querySelectorAll("[data-facepile-avatar]")) {
                  if (!(e instanceof HTMLElement)) continue
                  let n = c ? t.clientWidth - e.offsetLeft : e.offsetLeft + e.offsetWidth
                  ;(o || n <= r) && ((d += 1), (u = n))
                }
                ;((n.style.insetInlineStart = `${Math.max(0, u - a)}px`), X(d))
              },
              s = V,
              o = new ResizeObserver(() => {
                s ? ((s = !1), (0, c.flushSync)(a)) : a()
              })
            return (o.observe(e), o.observe(t), o.observe(n), V || a(), () => o.disconnect())
          }),
          (P[3] = Z.length),
          (P[4] = V),
          (P[5] = q),
          (P[6] = n))
        : (n = P[6])
      let ea = n,
        es = K ? ea : void 0,
        eo = f[Q]
      P[7] !== K || P[8] !== Q || P[9] !== eo
        ? ((g = (0, s.A)(
            "relative inline-flex min-w-0 items-center select-none",
            eo,
            K ? ["overflow-hidden", "md" === Q ? "max-w-32" : "max-w-28"] : f.inline,
          )),
          (P[7] = K),
          (P[8] = Q),
          (P[9] = eo),
          (P[10] = g))
        : (g = P[10])
      let er = G || void 0
      ;(P[11] !== Z || P[12] !== G || P[13] !== O || P[14] !== Y || P[15] !== ee
        ? ((j =
            0 === Z.length && null != O
              ? (0, l.jsx)("span", {
                  className: "pointer-events-auto relative inline-flex shrink-0",
                  "data-facepile-avatar": !0,
                  children: O,
                })
              : Z.map((e, t) =>
                  (0, l.jsx)(
                    o.P.span,
                    {
                      className: (0, s.A)(
                        "pointer-events-auto relative inline-flex shrink-0",
                        G && t > 0 && f.cutStart,
                      ),
                      "data-facepile-avatar": !0,
                      initial: null == O && { opacity: Y ? 1 : 0.9 },
                      animate: 0 === t ? "first" : "rest",
                      variants: { first: { opacity: Y ? 1 : [0.9, 1] }, rest: { opacity: 1 } },
                      transition: { type: "tween", duration: 0.15 * !Y, ease: m.Wu },
                      style: { visibility: t < ee ? void 0 : "hidden", zIndex: Z.length - t },
                      "aria-hidden": t >= ee || void 0,
                      inert: t >= ee,
                      children: e.avatar,
                    },
                    e.id,
                  ),
                )),
          (P[11] = Z),
          (P[12] = G),
          (P[13] = O),
          (P[14] = Y),
          (P[15] = ee),
          (P[16] = j))
        : (j = P[16]),
        P[17] !== j
          ? ((v = (0, l.jsx)("span", {
              className:
                "pointer-events-none relative isolate z-10 flex shrink-0 items-center -space-x-(--facepile-overlap)",
              children: j,
            })),
            (P[17] = j),
            (P[18] = v))
          : (v = P[18]))
      let ec = 0 !== ei && null != et
      ;(P[19] === Symbol.for("react.memo_cache_sentinel")
        ? ((y = (e) => en(e ? "hover" : null)), (P[19] = y))
        : (y = P[19]),
        P[20] !== W
          ? ((k = W
              ? (e) => {
                  ;(e.preventDefault(), e.stopPropagation(), en(x))
                }
              : void 0),
            (P[20] = W),
            (P[21] = k))
          : (k = P[21]))
      let ed = W ? 0 : void 0
      ;(P[22] !== R || P[23] !== ee ? ((b = R.slice(ee).map(h)), (P[22] = R), (P[23] = ee), (P[24] = b)) : (b = P[24]),
        P[25] !== ed || P[26] !== b
          ? ((I = (0, l.jsx)("div", {
              className: "flex max-h-64 flex-col gap-2 overflow-y-auto p-2",
              tabIndex: ed,
              children: b,
            })),
            (P[25] = ed),
            (P[26] = b),
            (P[27] = I))
          : (I = P[27]))
      let eu = W ? "button" : void 0
      ;(P[28] !== K || P[29] !== ei || P[30] !== Q
        ? ((A = (0, s.A)(
            "pointer-events-auto z-0 cursor-interaction items-center justify-center rounded-full border border-default bg-surface text-secondary",
            K || 0 !== ei ? "inline-flex" : "hidden",
            K
              ? ["absolute", "md" === Q ? "ps-1.5 pe-1" : "ps-1 pe-0.5"]
              : "-my-px ms-px shrink-0 self-stretch px-1 leading-none",
            "xs" === Q && ["min-w-5 text-2xs", K && "h-5"],
            "sm" === Q && ["min-w-6 text-xs", K && "h-6"],
            "md" === Q && ["min-w-7 text-xs", K && "h-7"],
          )),
          (P[28] = K),
          (P[29] = ei),
          (P[30] = Q),
          (P[31] = A))
        : (A = P[31]),
        P[32] !== W
          ? ((S = (e) => {
              W && ("Enter" === e.key || " " === e.key) && e.stopPropagation()
            }),
            (P[32] = W),
            (P[33] = S))
          : (S = P[33]),
        P[34] !== ei || P[35] !== $
          ? ((N =
              null == ei
                ? $.formatMessage({
                    id: "collaboratorFacepile.moreCollaborators",
                    defaultMessage: "More collaborators",
                  })
                : $.formatMessage(
                    {
                      id: "collaboratorFacepile.morePeople",
                      defaultMessage: "{count, plural, one {# more person} other {# more people}}",
                    },
                    { count: ei },
                  )),
            (P[34] = ei),
            (P[35] = $),
            (P[36] = N))
          : (N = P[36]))
      let ep = 0 !== ei ? void 0 : "hidden"
      P[37] !== ep ? ((M = { visibility: ep }), (P[37] = ep), (P[38] = M)) : (M = P[38])
      let em = 0 === ei || void 0,
        ef = W && 0 !== ei ? 0 : void 0
      return (
        P[39] !== ei || P[40] !== q
          ? ((C =
              null == ei
                ? (0, l.jsx)(u.A, { id: "collaboratorFacepile.unknownOverflow", defaultMessage: "\u2026" })
                : (0, l.jsx)(u.A, {
                    id: "collaboratorFacepile.overflow",
                    defaultMessage: "+{count}",
                    values: { count: ei || q },
                  })),
            (P[39] = ei),
            (P[40] = q),
            (P[41] = C))
          : (C = P[41]),
        P[42] !== el ||
        P[43] !== eu ||
        P[44] !== A ||
        P[45] !== S ||
        P[46] !== N ||
        P[47] !== M ||
        P[48] !== em ||
        P[49] !== ef ||
        P[50] !== C
          ? ((w = (0, l.jsx)(el, {
              type: eu,
              className: A,
              onKeyDown: S,
              "aria-label": N,
              style: M,
              "aria-hidden": em,
              tabIndex: ef,
              children: C,
            })),
            (P[42] = el),
            (P[43] = eu),
            (P[44] = A),
            (P[45] = S),
            (P[46] = N),
            (P[47] = M),
            (P[48] = em),
            (P[49] = ef),
            (P[50] = C),
            (P[51] = w))
          : (w = P[51]),
        P[52] !== W || P[53] !== L || P[54] !== ec || P[55] !== k || P[56] !== I || P[57] !== w
          ? ((_ = (0, l.jsx)(a.m, {
              open: ec,
              onOpenChange: y,
              interactive: W,
              onClick: k,
              side: "bottom",
              sideOffset: L,
              align: "end",
              content: I,
              children: w,
            })),
            (P[52] = W),
            (P[53] = L),
            (P[54] = ec),
            (P[55] = k),
            (P[56] = I),
            (P[57] = w),
            (P[58] = _))
          : (_ = P[58]),
        P[59] !== B || P[60] !== g || P[61] !== er || P[62] !== v || P[63] !== _ || P[64] !== es
          ? ((D = (0, l.jsxs)(
              "span",
              { ref: es, className: g, "data-facepile": !0, "data-mask-avatar-overlap": er, children: [v, _] },
              B,
            )),
            (P[59] = B),
            (P[60] = g),
            (P[61] = er),
            (P[62] = v),
            (P[63] = _),
            (P[64] = es),
            (P[65] = D))
          : (D = P[65]),
        D
      )
    }
    function h(e) {
      return (0, l.jsxs)(
        "div",
        {
          className: "flex items-center gap-2",
          children: [e.avatar, (0, l.jsx)("span", { className: "text-sm text-default", children: e.label })],
        },
        e.id,
      )
    }
    function x(e) {
      return "click" === e ? null : "click"
    }
  },
  dWID(e, t, n) {
    n.d(t, { DotCustomizePage: () => ej })
    var l = n("alUj"),
      i = n("niyd"),
      a = n("on57"),
      s = n("fo2r"),
      o = n("meUz"),
      r = n("AApV"),
      c = n("H5Qk"),
      d = n("VsZQ"),
      u = n("Uokk"),
      p = n("To5n"),
      m = n("SPnB"),
      f = n("fd5U"),
      g = n("ygO2"),
      h = n("fUne"),
      x = n("bVeK"),
      j = n("Bbed"),
      v = n("qlCY"),
      y = n("keDc"),
      k = n("fP3y")
    n("qrln")
    var b = n("RXuq"),
      I = n("rrDt"),
      A = n("KL6D"),
      S = n("euGC"),
      N = n("TjnS"),
      M = n("TYK1"),
      C = n("nhJp"),
      w = n("D7SR"),
      _ = n.p + "assets/4031c469dcc6.svg",
      D = n("HFiL"),
      P = n("wufW"),
      U = n("uBZQ"),
      F = n("Sl7N"),
      z = n("a61m"),
      T = n("UtQY"),
      L = n("kOXT"),
      R = n("SFmV"),
      E = n("tPFR"),
      O = n("SeWp"),
      H = n("liTb"),
      V = n("uQ1J"),
      W = n("Ky7P"),
      B = n("kvzF"),
      G = n("OWtl"),
      Q = n("jxU8"),
      $ = n("BSnr"),
      Y = n("AWNZ"),
      q = n("ZEx5"),
      K = n("GkiV"),
      Z = n("QssI"),
      J = n("aqjX"),
      X = n("Urk8"),
      ee = n("A9LA"),
      et = n("MXad"),
      en = n("Dgsu"),
      el = n("QK8d"),
      ei = n("HJwm")
    let ea = (e, t) =>
        (0, l.jsx)("span", {
          className: "grid size-9 place-items-center rounded-lg bg-secondary-soft",
          children: (0, l.jsxs)("span", {
            className: "relative size-5",
            children: [
              t && (0, l.jsx)("img", { src: t, alt: "", className: "absolute inset-0 size-full" }),
              (0, l.jsx)("img", { src: e, alt: "", className: "relative size-full" }),
            ],
          }),
        }),
      es = ea(k, y),
      eo = (0, et.Y)("text", es),
      er = (0, et.Y)("email", ea(_)),
      ec = (0, et.Y)("slack", ea(b)),
      ed = (0, et.Y)("teams", ea(v)),
      eu = (0, et.Y)("text", void 0, !0),
      ep = (0, et.Y)("email", void 0, !0),
      em = (0, et.Y)("slack", void 0, !0),
      ef = (0, et.Y)("teams", void 0, !0),
      eg = (0, c.YK)({
        text: { id: "dotConfig.contact.textNote", defaultMessage: "Give your dot a number you can text." },
        chat: { id: "dotConfig.contact.chatNote", defaultMessage: "Message or @-mention your dot in your team chat." },
      }),
      eh = (0, j._)(
        async () => (await Promise.all([n.e(814243), n.e(61858)]).then(() => n("b9aP"))).OrbitContactSetupDialog,
      ),
      ex = {
        ...F.Nx,
        advanced: Z.V.advanced,
        ...(0, c.YK)({
          appearance: { id: "dotConfig.appearance", defaultMessage: "Appearance" },
          contact: { id: "dotConfig.contact", defaultMessage: "Contact info" },
          plugins: { id: "dotConfig.plugins", defaultMessage: "Plugins" },
          devices: { id: "dotConfig.devices", defaultMessage: "Devices" },
          behavior: { id: "dotIsland.instructions", defaultMessage: "Instructions" },
          email: { id: "dotConfig.email", defaultMessage: "Email" },
          calendar: { id: "dotConfig.calendar", defaultMessage: "Calendar" },
          wallet: { id: "dotConfig.wallet", defaultMessage: "Wallet" },
          contacts: { id: "dotConfig.contacts", defaultMessage: "Contacts" },
        }),
      }
    function ej(e) {
      let t,
        n = (0, i.c)(8),
        { profile: a, initialSection: s, fromChat: o, returnFocus: r, onClose: c } = e
      if (null == s) {
        let e
        return (n[0] !== a ? ((e = (0, l.jsx)(ev, { profile: a })), (n[0] = a), (n[1] = e)) : (e = n[1]), e)
      }
      return (
        n[2] !== o || n[3] !== s || n[4] !== c || n[5] !== a || n[6] !== r
          ? ((t = (0, l.jsx)(ek, { profile: a, initialSection: s, fromChat: o, returnFocus: r, onClose: c })),
            (n[2] = o),
            (n[3] = s),
            (n[4] = c),
            (n[5] = a),
            (n[6] = r),
            (n[7] = t))
          : (t = n[7]),
        t
      )
    }
    function ev(e) {
      let t,
        n,
        a,
        c,
        f,
        h,
        j,
        v,
        y,
        k,
        b,
        A,
        S,
        _,
        D,
        P,
        F,
        z,
        L = (0, i.c)(65),
        { profile: R } = e,
        E = (0, d.A)(),
        O = (0, p.zy)()
      L[0] !== E || L[1] !== R ? ((t = (0, V.k)(R, E, "size-5")), (L[0] = E), (L[1] = R), (L[2] = t)) : (t = L[2])
      let { title: H, icon: W } = t,
        [B, G] = (0, r.useState)(null),
        $ = (0, s.Ul)(C.tQ),
        J = (0, s.Ul)(m.chatGptAuthenticatedAccountId$),
        X = (0, s.Ul)(m.chatGptAuthenticatedUserId$),
        et = "shared" === R.scope,
        el = et || null != R.service_account_account_user_id
      L[3] !== J || L[4] !== $ || L[5] !== el || L[6] !== R || L[7] !== X
        ? ((n =
            null != (a = null == R.active_root_thread_id ? null : (0, o.JXB)(R.active_root_thread_id)) &&
            !(0, N.QU)(R)),
          (c = $ && null != J && null != X && null != a && (0, M.h2)(R, a) && (!el || (0, N.bH)(R))),
          (L[3] = J),
          (L[4] = $),
          (L[5] = el),
          (L[6] = R),
          (L[7] = X),
          (L[8] = n),
          (L[9] = a),
          (L[10] = c))
        : ((n = L[8]), (a = L[9]), (c = L[10]))
      let ei = c
      ;(L[11] !== H ? ((f = (0, l.jsx)("span", { children: H })), (L[11] = H), (L[12] = f)) : (f = L[12]),
        L[13] !== W || L[14] !== f
          ? ((h = (0, l.jsxs)(l.Fragment, { children: [W, f] })), (L[13] = W), (L[14] = f), (L[15] = h))
          : (h = L[15]))
      let ea = h
      return (
        L[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((j = (0, l.jsx)(u.A, { ...Z.V.customize })), (L[16] = j))
          : (j = L[16]),
        L[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, l.jsx)(u.A, { ...Z.V.identity })), (L[17] = v))
          : (v = L[17]),
        L[18] !== n || L[19] !== ea || L[20] !== a
          ? ((y = (0, l.jsx)(Y.ic, {
              label: v,
              control:
                null != a && n
                  ? (0, l.jsx)(I.AeonAppearancePicker, {
                      refreshEnabled: !0,
                      conversationId: a,
                      hostId: o.iwv,
                      variant: "compact",
                      triggerContent: (0, l.jsxs)(g.$, {
                        color: "ghost",
                        size: "actionSm",
                        children: [ea, (0, l.jsx)(x.Npl, {})],
                      }),
                    })
                  : (0, l.jsx)("span", {
                      className:
                        "flex min-h-7 items-center gap-2 text-xs font-medium text-secondary pointer-coarse:min-h-10",
                      children: ea,
                    }),
            })),
            (L[18] = n),
            (L[19] = ea),
            (L[20] = a),
            (L[21] = y))
          : (y = L[21]),
        L[22] !== R.id || L[23] !== a
          ? ((k = (0, l.jsx)(K.l, { dotId: R.id, conversationId: a })), (L[22] = R.id), (L[23] = a), (L[24] = k))
          : (k = L[24]),
        L[25] !== y || L[26] !== k
          ? ((b = (0, l.jsxs)(eS, { title: Z.V.general, children: [y, k] })), (L[25] = y), (L[26] = k), (L[27] = b))
          : (b = L[27]),
        L[28] !== J || L[29] !== O || L[30] !== el || L[31] !== R || L[32] !== a || L[33] !== H || L[34] !== X
          ? ((A = el
              ? (0, l.jsx)(eS, {
                  title: Z.V.contacts,
                  subtitle: (0, l.jsx)(u.A, { ...Z.V.contactHint }),
                  children: (0, l.jsx)(ee.F, {
                    SettingsPage: ej,
                    renderShortcut: em,
                    inFullPage: !0,
                    profile: R,
                    displayName: H,
                    slackReturn: (0, en.H_)(O, R.id, J, X),
                    isVisible: !0,
                  }),
                })
              : (0, l.jsx)(eM, { accountId: J, userId: X, profile: R, conversationId: a, legacy: !0 })),
            (L[28] = J),
            (L[29] = O),
            (L[30] = el),
            (L[31] = R),
            (L[32] = a),
            (L[33] = H),
            (L[34] = X),
            (L[35] = A))
          : (A = L[35]),
        L[36] !== el || L[37] !== a
          ? ((S =
              null != a &&
              (0, l.jsx)(eS, {
                title: Z.V.devices,
                children: (0, l.jsx)(U.n, { conversationId: a, mode: el ? "cloud-only" : "all", settingsRow: eA }),
              })),
            (L[36] = el),
            (L[37] = a),
            (L[38] = S))
          : (S = L[38]),
        L[39] !== el || L[40] !== R
          ? ((_ = el && (0, l.jsx)(T.j, { profile: R, renderSettings: ey })), (L[39] = el), (L[40] = R), (L[41] = _))
          : (_ = L[41]),
        L[42] !== J || L[43] !== B || L[44] !== R.id || L[45] !== ei || L[46] !== H || L[47] !== X
          ? ((D =
              ei &&
              (0, l.jsxs)(q.t, {
                children: [
                  (0, l.jsx)(Y.kG, {
                    label: (0, l.jsx)(u.A, { ...Z.V.instructions }),
                    description: (0, l.jsx)(u.A, { ...Z.V.instructionsHint, values: { dotName: H } }),
                    onClick: (e) => G(e.currentTarget),
                    "aria-haspopup": "dialog",
                    trailing: (0, l.jsx)(x.uM3, { className: "text-tertiary" }),
                    edgeRounding: "surface",
                  }),
                  null != B &&
                    (0, l.jsx)(
                      w.DotCustomInstructions,
                      {
                        accountId: J,
                        userId: X,
                        dotId: R.id,
                        onClose: () => G(null),
                        onCloseAutoFocus: (e) => {
                          ;(e.preventDefault(), B.focus({ preventScroll: !0 }))
                        },
                      },
                      JSON.stringify([J, X, R.id]),
                    ),
                ],
              })),
            (L[42] = J),
            (L[43] = B),
            (L[44] = R.id),
            (L[45] = ei),
            (L[46] = H),
            (L[47] = X),
            (L[48] = D))
          : (D = L[48]),
        L[49] !== R || L[50] !== et
          ? ((P = et && (0, N.bH)(R) && (0, l.jsx)(ew, { profile: R })), (L[49] = R), (L[50] = et), (L[51] = P))
          : (P = L[51]),
        L[52] !== R || L[53] !== a || L[54] !== et
          ? ((F =
              null != a && (!et || (0, N.bH)(R)) && (0, l.jsx)(e_, { conversationId: a, dotId: R.id, readOnly: !1 })),
            (L[52] = R),
            (L[53] = a),
            (L[54] = et),
            (L[55] = F))
          : (F = L[55]),
        L[56] !== R.id ||
        L[57] !== A ||
        L[58] !== S ||
        L[59] !== _ ||
        L[60] !== D ||
        L[61] !== P ||
        L[62] !== F ||
        L[63] !== b
          ? ((z = (0, l.jsxs)(Q.P, { title: j, scrollResetKey: R.id, children: [b, A, S, _, D, P, F] })),
            (L[56] = R.id),
            (L[57] = A),
            (L[58] = S),
            (L[59] = _),
            (L[60] = D),
            (L[61] = P),
            (L[62] = F),
            (L[63] = b),
            (L[64] = z))
          : (z = L[64]),
        z
      )
    }
    function ey(e, t) {
      return (0, l.jsx)(eS, {
        title: Z.V.plugins,
        subtitle: (0, l.jsx)(u.A, {
          id: "multiDotSidebar.customize.pluginsHint",
          defaultMessage: "Manage the plugins and accounts connected to this dot.",
        }),
        actions: t,
        children: e,
      })
    }
    function ek(e) {
      let t,
        n,
        f,
        g,
        x,
        j,
        v,
        y,
        k,
        b,
        S,
        _,
        D,
        P,
        L,
        R,
        E,
        O,
        W,
        B,
        G,
        Q,
        $ = (0, i.c)(132),
        { profile: Y, initialSection: K, fromChat: Z, returnFocus: J, onClose: et } = e,
        en = (0, d.A)(),
        ea = (0, p.Zp)(),
        es = (0, r.useRef)(!1)
      $[0] !== en || $[1] !== Y ? ((t = (0, V.k)(Y, en, "size-18")), ($[0] = en), ($[1] = Y), ($[2] = t)) : (t = $[2])
      let { title: eo, icon: er } = t,
        ed = void 0 === K ? "appearance" : K,
        eu = (0, r.useId)(),
        ep = (0, s.Ul)(m.chatGptAuthenticatedAccountId$),
        em = (0, s.Ul)(m.chatGptAuthenticatedUserId$),
        ef = (0, s.Ul)(C.tQ),
        eh = (0, s.Ul)(N.Te),
        ev = "shared" === Y.scope,
        ey = ev || null != Y.service_account_account_user_id
      if ($[3] !== ep || $[4] !== ef || $[5] !== ey || $[6] !== Y || $[7] !== ev || $[8] !== em) {
        let e
        ;((f = null == Y.active_root_thread_id ? null : (0, o.JXB)(Y.active_root_thread_id)),
          $[12] !== Y ? ((e = (0, N.QU)(Y)), ($[12] = Y), ($[13] = e)) : (e = $[13]),
          (n = e),
          (g = ef && null != ep && null != em && null != f && (0, M.h2)(Y, f) && (ev || !ey || (0, N.bH)(Y))),
          ($[3] = ep),
          ($[4] = ef),
          ($[5] = ey),
          ($[6] = Y),
          ($[7] = ev),
          ($[8] = em),
          ($[9] = n),
          ($[10] = f),
          ($[11] = g))
      } else ((n = $[9]), (f = $[10]), (g = $[11]))
      let ek = g
      $[14] !== ea || $[15] !== et || $[16] !== Y.id
        ? ((x = function (e) {
            et ? et(e) : e ? e() : ea((0, H.xP)(Y.id), { replace: !0 })
          }),
          ($[14] = ea),
          ($[15] = et),
          ($[16] = Y.id),
          ($[17] = x))
        : (x = $[17])
      let eC = x
      if ("behavior" === ed && ek) {
        let e, t, i
        return (
          $[18] !== eC ? ((e = () => eC()), ($[18] = eC), ($[19] = e)) : (e = $[19]),
          $[20] !== J
            ? ((t = (e) => {
                J && (e.preventDefault(), J())
              }),
              ($[20] = J),
              ($[21] = t))
            : (t = $[21]),
          $[22] !== ep || $[23] !== Y.id || $[24] !== n || $[25] !== e || $[26] !== t || $[27] !== em
            ? ((i = (0, l.jsx)(w.DotCustomInstructions, {
                accountId: ep,
                userId: em,
                dotId: Y.id,
                readOnly: n,
                onClose: e,
                onCloseAutoFocus: t,
              })),
              ($[22] = ep),
              ($[23] = Y.id),
              ($[24] = n),
              ($[25] = e),
              ($[26] = t),
              ($[27] = em),
              ($[28] = i))
            : (i = $[28]),
          i
        )
      }
      let eD = (0, F.QP)(ed) ? ed : void 0,
        eP = null != f && !Y.is_paused && !Y.is_admin_paused,
        eU = "plugins" === ed || null != eD
      if ("plugins" === ed && ey && (0, N.bH)(Y) && null != ep && null != em) {
        let e, t
        return (
          $[29] !== ep || $[30] !== Y.id || $[31] !== em
            ? ((e = JSON.stringify([ep, em, Y.id])), ($[29] = ep), ($[30] = Y.id), ($[31] = em), ($[32] = e))
            : (e = $[32]),
          $[33] !== ep || $[34] !== eC || $[35] !== Y || $[36] !== J || $[37] !== e
            ? ((t = (0, l.jsx)(X.F, { profile: Y, accountId: ep, onClose: eC, returnFocus: J }, e)),
              ($[33] = ep),
              ($[34] = eC),
              ($[35] = Y),
              ($[36] = J),
              ($[37] = e),
              ($[38] = t))
            : (t = $[38]),
          t
        )
      }
      if ("appearance" === ed && f && !n) {
        let e,
          t,
          n = !Z || void 0,
          i = Z ? void 0 : o.iwv
        return (
          $[39] !== J
            ? ((e = (e) => {
                J && (e.preventDefault(), J())
              }),
              ($[39] = J),
              ($[40] = e))
            : (e = $[40]),
          $[41] !== eC || $[42] !== Y.id || $[43] !== f || $[44] !== n || $[45] !== i || $[46] !== e
            ? ((t = (0, l.jsx)(
                I.AeonAppearancePicker,
                { conversationId: f, refreshEnabled: n, hostId: i, onClose: eC, onCloseAutoFocus: e },
                Y.id,
              )),
              ($[41] = eC),
              ($[42] = Y.id),
              ($[43] = f),
              ($[44] = n),
              ($[45] = i),
              ($[46] = e),
              ($[47] = t))
            : (t = $[47]),
          t
        )
      }
      let eF = "appearance" === ed && el.A.appearanceDialog
      ;($[48] !== eF ? ((j = (0, a.A)(el.A.dialog, eF, ei.A.modal)), ($[48] = eF), ($[49] = j)) : (j = $[49]),
        $[50] !== J
          ? ((v = J
              ? (e) => {
                  ;(e.preventDefault(), es.current || J())
                }
              : void 0),
            ($[50] = J),
            ($[51] = v))
          : (v = $[51]),
        $[52] !== v
          ? ((y = { "aria-describedby": void 0, onOpenAutoFocus: eb, onCloseAutoFocus: v }), ($[52] = v), ($[53] = y))
          : (y = $[53]),
        $[54] !== eC
          ? ((k = (e) => {
              e || eC()
            }),
            ($[54] = eC),
            ($[55] = k))
          : (k = $[55]))
      let ez = ex[ed]
      $[56] !== ez
        ? ((b = (0, l.jsx)(h.L3, { className: "sr-only", children: (0, l.jsx)(u.A, { ...ez }) })),
          ($[56] = ez),
          ($[57] = b))
        : (b = $[57])
      let eT = "appearance" === ed && el.A.appearance
      return (
        $[58] !== eT ? ((S = (0, a.A)(el.A.content, eT)), ($[58] = eT), ($[59] = S)) : (S = $[59]),
        $[60] !== en || $[61] !== ed
          ? ((_ = en.formatMessage(ex[ed])), ($[60] = en), ($[61] = ed), ($[62] = _))
          : (_ = $[62]),
        $[63] !== n
          ? ((D =
              n &&
              (0, l.jsx)("p", {
                className: "mb-2 text-xs text-secondary",
                children: (0, l.jsx)(u.A, { id: "dotConfig.viewOnly", defaultMessage: "View only" }),
              })),
            ($[63] = n),
            ($[64] = D))
          : (D = $[64]),
        $[65] !== ey || $[66] !== eU || $[67] !== eu || $[68] !== ed
          ? ((P =
              !(eU && ey) &&
              (0, l.jsx)("h2", {
                id: eu,
                className: "appearance" === ed ? "sr-only" : el.A.heading,
                children: (0, l.jsx)(u.A, { ...ex[ed] }),
              })),
            ($[65] = ey),
            ($[66] = eU),
            ($[67] = eu),
            ($[68] = ed),
            ($[69] = P))
          : (P = $[69]),
        $[70] !== er || $[71] !== ed || $[72] !== eo
          ? ((L =
              "appearance" === ed &&
              (0, l.jsxs)("div", {
                className: "flex flex-col items-center gap-4 py-3",
                children: [
                  (0, l.jsx)("span", { children: er }),
                  (0, l.jsx)("strong", {
                    className: "max-w-full text-center text-heading-md leading-7 font-medium break-words",
                    children: eo,
                  }),
                ],
              })),
            ($[70] = er),
            ($[71] = ed),
            ($[72] = eo),
            ($[73] = L))
          : (L = $[73]),
        $[74] !== ep ||
        $[75] !== eP ||
        $[76] !== ey ||
        $[77] !== et ||
        $[78] !== Y ||
        $[79] !== n ||
        $[80] !== f ||
        $[81] !== ed ||
        $[82] !== eo ||
        $[83] !== em
          ? ((R =
              "contact" === ed &&
              (0, l.jsxs)("fieldset", {
                disabled: n,
                className: "min-w-0",
                children: [
                  ey &&
                    (0, l.jsx)(eN, {
                      note: eg.chat,
                      children: (0, l.jsx)(ee.F, {
                        SettingsPage: ej,
                        renderShortcut: ec,
                        profile: Y,
                        displayName: eo,
                        inFullPage: null == et,
                        onLeaveToCustomize: () => {
                          ;((es.current = !0), et?.())
                        },
                        isVisible: !0,
                      }),
                    }),
                  !ey && (0, l.jsx)(eM, { accountId: ep, userId: em, profile: Y, conversationId: f }),
                  !ey &&
                    !eP &&
                    (0, l.jsx)(u.A, {
                      id: "dotConfig.contactPaused",
                      defaultMessage: "Contact setup is unavailable while this Dot is paused.",
                    }),
                ],
              })),
            ($[74] = ep),
            ($[75] = eP),
            ($[76] = ey),
            ($[77] = et),
            ($[78] = Y),
            ($[79] = n),
            ($[80] = f),
            ($[81] = ed),
            ($[82] = eo),
            ($[83] = em),
            ($[84] = R))
          : (R = $[84]),
        $[85] !== ey || $[86] !== Y || $[87] !== n || $[88] !== f || $[89] !== ed
          ? ((E =
              "devices" === ed &&
              null != f &&
              (0, l.jsxs)("fieldset", {
                disabled: n,
                className: "flex min-w-0 flex-col gap-5",
                children: [
                  (0, l.jsx)(q.t, {
                    variant: "outlined",
                    className: "empty:hidden",
                    children: (0, l.jsx)(U.n, { conversationId: f, mode: "cloud-only", settingsRow: eA }),
                  }),
                  ey
                    ? (0, l.jsx)(z.M, { profile: Y, conversationId: f, settingsRow: eA })
                    : (0, l.jsx)(eS, {
                        title: (0, c.zR)({ id: "dotConfig.myDevices", defaultMessage: "My devices" }),
                        subtitle: (0, l.jsx)(u.A, {
                          id: "dotConfig.devices.accessNote",
                          defaultMessage:
                            "Allow your dot to access files and work on your connected devices. This access applies anywhere you can message your dot.",
                        }),
                        headerProps: { size: "base", subtitleWrap: "wrap" },
                        children: (0, l.jsx)(U.n, { conversationId: f, mode: "desktop-only", settingsRow: eA }),
                      }),
                ],
              })),
            ($[85] = ey),
            ($[86] = Y),
            ($[87] = n),
            ($[88] = f),
            ($[89] = ed),
            ($[90] = E))
          : (E = $[90]),
        $[91] !== eD || $[92] !== ey || $[93] !== eU || $[94] !== Y || $[95] !== eu || $[96] !== ed
          ? ((O =
              eU &&
              ey &&
              (0, l.jsx)(
                T.j,
                {
                  profile: Y,
                  category: eD,
                  renderSettings: (e, t) =>
                    (0, l.jsxs)("div", {
                      className: el.A.pluginPanel,
                      children: [
                        (0, l.jsxs)("div", {
                          className: el.A.pluginHeading,
                          children: [
                            (0, l.jsx)("h2", {
                              id: eu,
                              className: el.A.heading,
                              children: (0, l.jsx)(u.A, { ...ex[ed] }),
                            }),
                            t,
                          ],
                        }),
                        e,
                      ],
                    }),
                },
                ed,
              )),
            ($[91] = eD),
            ($[92] = ey),
            ($[93] = eU),
            ($[94] = Y),
            ($[95] = eu),
            ($[96] = ed),
            ($[97] = O))
          : (O = $[97]),
        $[98] !== ep ||
        $[99] !== eD ||
        $[100] !== en ||
        $[101] !== ey ||
        $[102] !== eU ||
        $[103] !== Y ||
        $[104] !== ed ||
        $[105] !== em
          ? ((W =
              eU &&
              !ey &&
              ep &&
              em &&
              (0, l.jsx)(
                eI,
                { profile: Y, sectionName: en.formatMessage(ex[ed]), accountId: ep, userId: em, category: eD },
                JSON.stringify([ep, em]),
              )),
            ($[98] = ep),
            ($[99] = eD),
            ($[100] = en),
            ($[101] = ey),
            ($[102] = eU),
            ($[103] = Y),
            ($[104] = ed),
            ($[105] = em),
            ($[106] = W))
          : (W = $[106]),
        $[107] !== Y || $[108] !== n || $[109] !== f || $[110] !== ed || $[111] !== ev || $[112] !== eh
          ? ((B =
              "advanced" === ed &&
              (0, l.jsxs)("div", {
                className: "flex flex-col gap-4",
                children: [
                  ev && ((0, N.bH)(Y) || eh) && (0, l.jsx)(ew, { profile: Y }),
                  null != f &&
                    !n &&
                    (0, l.jsx)(A.J, { conversationId: f, executionHostId: o.iwv, variant: "settings" }),
                  null != f && (0, l.jsx)(e_, { conversationId: f, dotId: Y.id, readOnly: n }),
                ],
              })),
            ($[107] = Y),
            ($[108] = n),
            ($[109] = f),
            ($[110] = ed),
            ($[111] = ev),
            ($[112] = eh),
            ($[113] = B))
          : (B = $[113]),
        $[114] !== ed ||
        $[115] !== S ||
        $[116] !== _ ||
        $[117] !== D ||
        $[118] !== P ||
        $[119] !== L ||
        $[120] !== R ||
        $[121] !== E ||
        $[122] !== O ||
        $[123] !== W ||
        $[124] !== B
          ? ((G = (0, l.jsx)("div", {
              className: el.A.focusedLayout,
              children: (0, l.jsxs)(
                "section",
                { className: S, "aria-label": _, children: [D, P, L, R, E, O, W, B] },
                ed,
              ),
            })),
            ($[114] = ed),
            ($[115] = S),
            ($[116] = _),
            ($[117] = D),
            ($[118] = P),
            ($[119] = L),
            ($[120] = R),
            ($[121] = E),
            ($[122] = O),
            ($[123] = W),
            ($[124] = B),
            ($[125] = G))
          : (G = $[125]),
        $[126] !== b || $[127] !== G || $[128] !== j || $[129] !== y || $[130] !== k
          ? ((Q = (0, l.jsxs)(h.lG, {
              open: !0,
              animateHeight: !1,
              size: "default",
              variant: "opaque",
              showDialogClose: !0,
              contentClassName: j,
              overlayClassName: ei.A.backdrop,
              contentProps: y,
              onOpenChange: k,
              children: [b, G],
            })),
            ($[126] = b),
            ($[127] = G),
            ($[128] = j),
            ($[129] = y),
            ($[130] = k),
            ($[131] = Q))
          : (Q = $[131]),
        Q
      )
    }
    function eb(e) {
      ;(e.preventDefault(), e.currentTarget instanceof HTMLElement && e.currentTarget.focus({ preventScroll: !0 }))
    }
    function eI(e) {
      let t,
        n,
        a,
        s = (0, i.c)(21)
      ;(s[0] !== e ? (({ profile: t, ...n } = e), (s[0] = e), (s[1] = t), (s[2] = n)) : ((t = s[1]), (n = s[2])),
        s[3] !== n ? ((a = (0, l.jsx)(J.f, { ...n })), (s[3] = n), (s[4] = a)) : (a = s[4]))
      let o = a
      return (t.active_root_thread_id, o)
    }
    function eA(e) {
      let t,
        n,
        a,
        s,
        o,
        r = (0, i.c)(19),
        {
          leading: c,
          leadingThumbnail: d,
          badge: u,
          label: p,
          labelId: m,
          status: g,
          statusId: h,
          statusRole: j,
          actions: v,
          onClick: y,
        } = e,
        k = void 0 === j ? "status" : j
      r[0] !== u || r[1] !== c || r[2] !== d
        ? ((t = d
            ? (0, l.jsx)(R.M, { children: c })
            : (0, l.jsx)(f.o, {
                badgeEnabled: null != u,
                color: "offline" === u ? "bg-text-tertiary" : "bg-green",
                borderColor: "border-surface",
                position: "bottom-right",
                children: c,
              })),
          (r[0] = u),
          (r[1] = c),
          (r[2] = d),
          (r[3] = t))
        : (t = r[3])
      let b = t
      ;(r[4] !== p || r[5] !== m
        ? ((n = (0, l.jsx)("span", { id: m, children: p })), (r[4] = p), (r[5] = m), (r[6] = n))
        : (n = r[6]),
        r[7] !== g || r[8] !== h || r[9] !== k
          ? ((a = (0, l.jsx)("span", { id: h, role: k, children: g })), (r[7] = g), (r[8] = h), (r[9] = k), (r[10] = a))
          : (a = r[10]),
        r[11] !== b || r[12] !== n || r[13] !== a
          ? ((s = { icon: b, label: n, description: a }), (r[11] = b), (r[12] = n), (r[13] = a), (r[14] = s))
          : (s = r[14]))
      let I = s
      return (
        r[15] !== v || r[16] !== y || r[17] !== I
          ? ((o =
              null == y
                ? (0, l.jsx)(Y.ic, { ...I, control: v })
                : (0, l.jsx)(Y.kG, {
                    ...I,
                    onClick: y,
                    actions: v,
                    trailing: (0, l.jsx)(x.uM3, { className: "text-tertiary" }),
                    edgeRounding: "surface",
                  })),
            (r[15] = v),
            (r[16] = y),
            (r[17] = I),
            (r[18] = o))
          : (o = r[18]),
        o
      )
    }
    function eS(e) {
      let t,
        n,
        a,
        s,
        o = (0, i.c)(13),
        { title: r, subtitle: c, headerProps: d, actions: p, children: m } = e,
        f = null == p ? "has-[>:nth-child(2):empty]:hidden" : void 0
      return (
        o[0] !== r ? ((t = (0, l.jsx)(u.A, { ...r })), (o[0] = r), (o[1] = t)) : (t = o[1]),
        o[2] !== p || o[3] !== d || o[4] !== c || o[5] !== t
          ? ((n = (0, l.jsx)($.X.Header, { title: t, subtitle: c, actions: p, ...d })),
            (o[2] = p),
            (o[3] = d),
            (o[4] = c),
            (o[5] = t),
            (o[6] = n))
          : (n = o[6]),
        o[7] !== m
          ? ((a = (0, l.jsx)(q.t, { className: "empty:hidden", children: m })), (o[7] = m), (o[8] = a))
          : (a = o[8]),
        o[9] !== f || o[10] !== n || o[11] !== a
          ? ((s = (0, l.jsxs)($.X, { className: f, children: [n, a] })),
            (o[9] = f),
            (o[10] = n),
            (o[11] = a),
            (o[12] = s))
          : (s = o[12]),
        s
      )
    }
    function eN(e) {
      let t,
        n,
        a,
        s = (0, i.c)(7),
        { note: o, children: r } = e
      return (
        s[0] !== r ? ((t = (0, l.jsx)(q.t, { variant: "outlined", children: r })), (s[0] = r), (s[1] = t)) : (t = s[1]),
        s[2] !== o
          ? ((n = o && (0, l.jsx)($.X.Footer, { children: (0, l.jsx)(u.A, { ...o }) })), (s[2] = o), (s[3] = n))
          : (n = s[3]),
        s[4] !== t || s[5] !== n
          ? ((a = (0, l.jsxs)($.X, { className: "has-[>:first-child:empty]:hidden", children: [t, n] })),
            (s[4] = t),
            (s[5] = n),
            (s[6] = a))
          : (a = s[6]),
        a
      )
    }
    function eM(e) {
      let t,
        n,
        a,
        s,
        o = (0, i.c)(21),
        { accountId: r, userId: c, profile: d, conversationId: p, legacy: m } = e,
        f = void 0 !== m && m
      o[0] !== r || o[1] !== p || o[2] !== d.id || o[3] !== c
        ? ((t = JSON.stringify([r, c, d.id, p])), (o[0] = r), (o[1] = p), (o[2] = d.id), (o[3] = c), (o[4] = t))
        : (t = o[4])
      let g = t
      o[5] !== r || o[6] !== p || o[7] !== f || o[8] !== d || o[9] !== c
        ? ((n = null), (o[5] = r), (o[6] = p), (o[7] = f), (o[8] = d), (o[9] = c), (o[10] = n))
        : (n = o[10])
      let h = n
      if (null != p && !d.is_paused && !d.is_admin_paused) {
        let e
        return (
          o[11] !== p || o[12] !== g || o[13] !== f || o[14] !== h
            ? ((e = (0, l.jsx)(eC, { conversationId: p, legacy: f, whatsappContact: h }, g)),
              (o[11] = p),
              (o[12] = g),
              (o[13] = f),
              (o[14] = h),
              (o[15] = e))
            : (e = o[15]),
          e
        )
      }
      o[16] !== h ? ((a = !1), (o[16] = h), (o[17] = a)) : (a = o[17])
      let x = a
      return (
        o[18] !== f || o[19] !== x
          ? ((s = f
              ? (0, l.jsx)(eS, { title: Z.V.contacts, subtitle: (0, l.jsx)(u.A, { ...Z.V.contactHint }), children: x })
              : (0, l.jsx)(eN, { children: x })),
            (o[18] = f),
            (o[19] = x),
            (o[20] = s))
          : (s = o[20]),
        s
      )
    }
    function eC(e) {
      let t,
        n,
        a,
        o,
        c = (0, i.c)(14),
        { conversationId: d, legacy: p, whatsappContact: m } = e,
        f = void 0 !== p && p,
        g = (0, s.Ul)(D.U),
        h = "unavailable" === (0, s._U)(P.q1, d),
        [x, j] = (0, r.useState)(null),
        v = (0, r.useRef)(null),
        y = (e) => (t) => {
          ;((v.current = t), j(e))
        }
      c[0] !== m ? ((t = !1), (c[0] = m), (c[1] = t)) : (t = c[1])
      let k = t
      c[2] !== f || c[3] !== h
        ? ((n =
            !f &&
            h &&
            (0, l.jsx)(Y.ic, {
              className: "min-h-[60px]",
              icon: es,
              label: (0, l.jsx)(u.A, { ...et.D.text }),
              control: (0, l.jsx)("span", {
                className: "text-sm text-secondary",
                children: (0, l.jsx)(u.A, { id: "dotConfig.contact.textUnavailable", defaultMessage: "Unavailable" }),
              }),
            })),
          (c[2] = f),
          (c[3] = h),
          (c[4] = n))
        : (n = c[4])
      let b = (0, l.jsx)(E.n, {
          renderShortcut: f ? eu : eo,
          conversationId: d,
          mode: "shortcut",
          isVisible: !0,
          onSetup: y("text"),
          children: n,
        }),
        I =
          g &&
          (0, l.jsx)(S.Lb, { renderShortcut: f ? ep : er, conversationId: d, mode: "shortcut", onSetup: y("email") }),
        A = B.r,
        N = f ? ef : ed,
        M = y("teams")
      c[5] !== A || c[6] !== d || c[7] !== N || c[8] !== M
        ? ((a = (0, l.jsx)(A, { renderShortcut: N, threadId: d, mode: "shortcut", onSetup: M })),
          (c[5] = A),
          (c[6] = d),
          (c[7] = N),
          (c[8] = M),
          (c[9] = a))
        : (a = c[9])
      let C = (0, l.jsxs)(l.Fragment, {
        children: [
          (0, l.jsx)(W.jF, { renderShortcut: f ? em : ec, threadId: d, mode: "shortcut", onSetup: y("slack") }),
          a,
        ],
      })
      c[10] !== d || c[11] !== x || c[12] !== v
        ? ((o =
            null != x &&
            (0, l.jsx)(eh, {
              initialMethod: x,
              textingEntryPoint: "profile",
              conversationId: d,
              onClose: () => j(null),
              onCloseAutoFocus: () => v.current?.focus(),
            })),
          (c[10] = d),
          (c[11] = x),
          (c[12] = v),
          (c[13] = o))
        : (o = c[13])
      let w = o
      return f
        ? (0, l.jsxs)(eS, {
            title: Z.V.contacts,
            subtitle: (0, l.jsx)(u.A, { ...Z.V.contactHint }),
            children: [b, I, C, k, w],
          })
        : (0, l.jsxs)("div", {
            className: "flex flex-col gap-5",
            children: [
              (0, l.jsx)(eN, { note: h ? void 0 : eg.text, children: b }),
              (0, l.jsx)(eN, { children: I }),
              (0, l.jsx)(eN, { note: eg.chat, children: C }),
              k && (0, l.jsx)(eN, { children: k }),
              w,
            ],
          })
    }
    function ew(e) {
      let t,
        n,
        a = (0, i.c)(5),
        { profile: o } = e,
        r = (0, s.Ul)(m.chatGptAuthenticatedAccountId$),
        c = (0, s.Ul)(m.chatGptAuthenticatedUserId$)
      return null == r || null == c
        ? null
        : (a[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, l.jsx)(u.A, {
                id: "multiDotSidebar.customize.peopleWithAccess",
                defaultMessage: "People with access",
              })),
              (a[0] = t))
            : (t = a[0]),
          a[1] !== r || a[2] !== o || a[3] !== c
            ? ((n = (0, l.jsx)(eS, {
                title: Z.V.sharing,
                children: (0, l.jsx)(Y.ic, {
                  label: t,
                  control: (0, N.bH)(o)
                    ? (0, l.jsx)(
                        L.SharedDotShareButton,
                        { profile: o, identity: { accountId: r, userId: c } },
                        JSON.stringify([r, c, o.id]),
                      )
                    : (0, l.jsx)(g.$, {
                        size: "actionSm",
                        color: "secondary",
                        disabled: !0,
                        children: (0, l.jsx)(u.A, {
                          id: "multiDotSidebar.customize.manageAccess",
                          defaultMessage: "Manage access",
                        }),
                      }),
                }),
              })),
              (a[1] = r),
              (a[2] = o),
              (a[3] = c),
              (a[4] = n))
            : (n = a[4]),
          n)
    }
    function e_(e) {
      let t,
        n,
        a,
        o,
        r = (0, i.c)(8),
        { conversationId: c, dotId: d, readOnly: p } = e,
        m = (0, s.gh)(G.u),
        f = (0, s._U)(M.tK, c)
      if (!p && f?.id !== d) return null
      r[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, l.jsx)(u.A, { id: "multiDotSidebar.customize.deleteDot", defaultMessage: "Delete dot" })),
          (r[0] = t))
        : (t = r[0])
      let h = t
      return (
        r[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, l.jsx)(u.A, {
              id: "multiDotSidebar.customize.deleteDescription",
              defaultMessage: "Archive your conversations with this dot and delete its memories and scheduled tasks.",
            })),
            (r[1] = n))
          : (n = r[1]),
        r[2] !== c || r[3] !== m ? ((a = () => void (0, O.S)(m, c)), (r[2] = c), (r[3] = m), (r[4] = a)) : (a = r[4]),
        r[5] !== p || r[6] !== a
          ? ((o = (0, l.jsx)(q.t, {
              children: (0, l.jsx)(Y.ic, {
                label: h,
                description: n,
                control: (0, l.jsx)(g.$, { size: "actionSm", color: "danger", disabled: p, onClick: a, children: h }),
              }),
            })),
            (r[5] = p),
            (r[6] = a),
            (r[7] = o))
          : (o = r[7]),
        o
      )
    }
  },
  ml8p(e, t, n) {
    var l = n("SPnB"),
      i = n("SGsN"),
      a = n("svjy"),
      s = n("TjnS"),
      o = n("TYK1"),
      r = n("cuPz")
    function c(e, t) {
      let n = e.query.getData(o.jC, t.dotId)
      return null != n && n.service_account_account_user_id === t.serviceAccountId && (0, s.bH)(n)
    }
    n.d(
      t,
      {},
      {
        eT: async function (e, t, n, s, o) {
          let c = () =>
            e.get(l.chatGptAuthenticatedUserId$) === s && e.get(l.chatGptAuthenticatedAccountId$) === t.accountId
          if (null != n.id && null != s && c())
            try {
              ;(o?.(), await (0, r.At)(e, { ...t, pluginId: n.id }))
            } catch {
              c() &&
                e
                  .get(i.Id)
                  .danger(
                    e
                      .get(a.g)
                      .formatMessage(
                        {
                          id: "sharedDot.profile.removePluginError",
                          defaultMessage: "Couldn\u2019t remove {pluginName}",
                          description: "Error shown when removing a named plugin from a shared dot fails",
                        },
                        { pluginName: n.displayName },
                      ),
                    { errorAnalytics: { toastId: "sharedDot.profile.removePluginError" } },
                  )
            }
        },
        oo: c,
        ye: function (e, t) {
          if (!c(e, t)) throw new DOMException("Dot access changed", "AbortError")
        },
      },
    )
  },
  UtQY(e, t, n) {
    n.d(t, { j: () => X })
    var l = n("alUj"),
      i = n("niyd"),
      a = n("fo2r"),
      s = n("AApV"),
      o = n("H5Qk"),
      r = n("Uokk"),
      c = n("To5n"),
      d = n("SPnB"),
      u = n("gBBO"),
      p = n("ygO2"),
      m = n("Bbed"),
      f = n("RNul"),
      g = n("kzhd"),
      h = n("TjnS"),
      x = n("Io1r"),
      j = n("df05"),
      v = n("cuPz"),
      y = n("QE3O"),
      k = n("AWNZ"),
      b = n("DV3c"),
      I = n("awvH"),
      A = n("Sl7N"),
      S = n("JyQW"),
      N = n("HFi9"),
      M = n.n(N),
      C = n("meUz"),
      w = n("VsZQ"),
      _ = n("hOO0"),
      D = n("BQbE"),
      P = n("FvYa"),
      U = n("MrQ5"),
      F = n("bVeK"),
      z = n("IZV1"),
      T = n("i6ck"),
      L = n("NnK8"),
      R = n("Pqsd"),
      E = n("liQw"),
      O = n("OWtl"),
      H = n("ml8p")
    let V = (0, m._)(async () => (await n.e(363868).then(() => n("dta5"))).SharedDotManageLinkShare),
      W = (0, m._)(
        async () =>
          (await Promise.all([n.e(188406), n.e(219082), n.e(735794)]).then(() => n("RQls")))
            .SharedDotPluginConnectionPicker,
      )
    function B(e) {
      let t,
        n,
        o,
        c,
        u,
        p,
        m,
        g,
        h,
        x,
        y = (0, i.c)(33),
        { target: k, inventory: I, connectionsLoaded: A, canManage: S, unavailableShareIds: N, settingsRows: z } = e,
        B = void 0 !== z && z,
        Z = (0, a.gh)(O.u),
        J = (0, a.Ul)(d.chatGptAuthenticatedUserId$),
        X = (0, w.A)(),
        ee = (0, a.Ul)(L.X)
      y[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { kind: "idle" }), (y[0] = t)) : (t = y[0])
      let [et, en] = (0, s.useState)(t),
        el = X.formatMessage({ id: "sharedDot.profile.unavailablePlugin", defaultMessage: "Unavailable plugin" })
      y[1] !== I.connections.connectorIds
        ? ((n = new Set(Array.from(I.connections.connectorIds, _.$))), (y[1] = I.connections.connectorIds), (y[2] = n))
        : (n = y[2])
      let ei = n
      y[3] !== ei ? ((o = (e) => ei.has((0, _.$)(e))), (y[3] = ei), (y[4] = o)) : (o = y[4])
      let ea = o,
        es = I.connections.items.map((e) =>
          "shared" === e.source && N?.has(e.linkId)
            ? {
                ...e,
                displayName: el,
                accountLabel: e.accountLabel === e.displayName ? el : e.accountLabel,
                canUpdate: !1,
              }
            : e,
        )
      y[5] !== I.listings
        ? ((c = (e) => !I.listings.some((t) => (0, v.Yz)(t, e))), (y[5] = I.listings), (y[6] = c))
        : (c = y[6])
      let eo = M()(es.filter(c), Y),
        { data: er } = (0, D.KA)({
          appIds: Object.keys(eo).filter((e) => eo[e].some((e) => !N?.has(e.linkId))),
          hostId: C.iwv,
        }),
        ec = new Map(er?.map($))
      y[7] !== Z || y[8] !== k || y[9] !== J
        ? ((u = async (e) => {
            if (null != J) {
              if ("plugin" === e.kind) return (en({ kind: "idle" }), (0, H.eT)(Z, k, e, J))
              en({ kind: "removing", id: e.linkId })
              try {
                ;("workspace" === e.source
                  ? await (0, v._f)(Z, k, e.linkId, !1, () => (0, H.ye)(Z, k))
                  : "shared" === e.source
                    ? await (0, j.s9)(Z, k, e, J)
                    : await (0, v.ye)(Z, k, e, J),
                  en({ kind: "idle" }))
              } catch {
                en({ kind: "error", pluginName: e.displayName })
              }
            }
          }),
          (y[7] = Z),
          (y[8] = k),
          (y[9] = J),
          (y[10] = u))
        : (u = y[10])
      let ed = u,
        eu = "managing" === et.kind ? es.find((e) => e.linkId === et.linkId) : void 0,
        ep = "choosing" === et.kind && S ? et.plugin : void 0
      y[11] !== I.listings || y[12] !== ep
        ? ((p =
            "string" == typeof ep
              ? I.listings.find((e) => {
                  let { id: t } = e
                  return t === ep
                })
              : ep),
          (y[11] = I.listings),
          (y[12] = ep),
          (y[13] = p))
        : (p = y[13])
      let em = p,
        ef = (e, t, n) => {
          let i = "plugin" === e.kind ? e.plugin.connectorId : e.connectorId,
            a = "plugin" === e.kind ? e.id : (0, _.$)(e.connectorId),
            s = "plugin" === e.kind && "INSTALLED_BY_DEFAULT" === e.plugin.installationPolicy,
            o = "plugin" === e.kind && !s && I.uninstallableIds?.has(e.id) === !0,
            c = S ? n : n.filter(Q),
            d = c.filter(G),
            u = 1 === d.length ? d[0] : void 0,
            p =
              "removing" === et.kind &&
              (et.id === a ||
                n.some((e) => {
                  let { linkId: t } = e
                  return t === et.id
                })),
            m =
              "plugin" === e.kind &&
              (0, E.BO)(I.workspaceConnections ?? [], e.plugin.id, e.plugin.connectorId).length > 0
                ? () => en({ kind: "choosing", plugin: e.id })
                : void 0,
            g = null
          s ||
            o ||
            (g =
              null != i
                ? (0, l.jsx)(r.A, {
                    id: "sharedDot.profile.removeConnectorPluginDisabled",
                    defaultMessage: "This plugin is managed through its connection",
                  })
                : (0, l.jsx)(r.A, {
                    id: "sharedDot.profile.removeRequiredPluginDisabled",
                    defaultMessage: "Your workspace requires this plugin",
                  }))
          let h = null
          ;(null != i || ("plugin" === e.kind && (0, v.LD)(e.plugin, ea, ee).length > 0)) &&
          null != k.serviceAccountId &&
          !("connection" === e.kind && N?.has(e.linkId))
            ? (h = (0, l.jsx)(U.ms.Item, {
                onSelect: () =>
                  en({
                    kind: "choosing",
                    plugin:
                      "plugin" === e.kind
                        ? e.id
                        : {
                            id: "shared" === e.source ? null : (e.canonicalPluginId ?? null),
                            displayName: e.displayName,
                            logoPath: ec.get((0, _.$)(e.connectorId))?.iconUrl,
                            connectorId: e.connectorId,
                          },
                  }),
                children:
                  n.length > 0
                    ? (0, l.jsx)(r.A, {
                        id: "sharedDot.profile.configureConnections",
                        defaultMessage: "Manage connections",
                      })
                    : (0, l.jsx)(r.A, { id: "sharedDot.profile.connectAccount", defaultMessage: "Connect account" }),
              }))
            : 0 === n.length && null != m && (h = (0, l.jsx)(K, { onSelect: m }))
          let x = A && ("plugin" === e.kind ? (0, v.Lb)(e.plugin, n, ea, ee) : !ea(e.connectorId))
          return (0, l.jsx)(
            q,
            {
              settings: B,
              logo: t,
              label: e.displayName,
              workspaceBadge:
                "plugin" === e.kind && "workspace" === e.plugin.origin
                  ? (0, l.jsx)(R.T, { hostId: C.iwv, plugin: e.plugin })
                  : null,
              needsConnection: x,
              description: "plugin" === e.kind ? e.plugin.description : null,
              children:
                S || c.length > 0
                  ? (0, l.jsx)(b.x.ItemActions, {
                      visibility: B || p ? "always" : "interaction",
                      children: (0, l.jsxs)(U.Ab, {
                        align: "end",
                        openOnHover: c.length > 0,
                        disabled: "removing" === et.kind,
                        onCloseAutoFocus: (e) => {
                          ;("managing" === et.kind || "choosing" === et.kind) && e.preventDefault()
                        },
                        triggerButton: (0, l.jsx)(b.x.IconButton, {
                          label: X.formatMessage(
                            { id: "sharedDot.profile.pluginOptions", defaultMessage: "{pluginName} options" },
                            { pluginName: e.displayName },
                          ),
                          disableTooltip: !0,
                          children: p ? (0, l.jsx)(f.y, { as: "span" }) : (0, l.jsx)(F.l0Y, {}),
                        }),
                        children: [
                          c.length > 0
                            ? (0, l.jsxs)(U.ms.Group, {
                                children: [
                                  (0, l.jsx)(U.ms.SectionLabel, {
                                    children: (0, l.jsx)(r.A, {
                                      id: "sharedDot.profile.connectedAccounts",
                                      defaultMessage: "Connected accounts",
                                    }),
                                  }),
                                  c.map((e) =>
                                    (0, l.jsx)(
                                      U.ms.FlyoutSubmenuItem,
                                      {
                                        disabled: "shared" !== e.source && !e.removable,
                                        label: e.accountLabel,
                                        tooltipText:
                                          "shared" === e.source || e.removable
                                            ? null
                                            : (0, l.jsx)(r.A, {
                                                id: "sharedDot.profile.removeWorkspaceConnectionDisabled",
                                                defaultMessage: "Your workspace manages this connection",
                                              }),
                                        triggerContent: (0, l.jsxs)("div", {
                                          className: "flex w-full min-w-0 items-center gap-1.5",
                                          children: [
                                            (0, l.jsxs)("div", {
                                              className: "flex min-w-0 flex-1 flex-col",
                                              children: [
                                                (0, l.jsx)("span", { className: "truncate", children: e.accountLabel }),
                                                "shared" === e.source || e.accountLabel !== e.displayName
                                                  ? (0, l.jsx)("span", {
                                                      className: "truncate text-xs text-secondary",
                                                      children:
                                                        "shared" === e.source
                                                          ? (0, l.jsx)(r.A, {
                                                              id: "sharedDot.profile.accountSharedWithDot",
                                                              defaultMessage: "Shared connection",
                                                            })
                                                          : e.displayName,
                                                    })
                                                  : null,
                                              ],
                                            }),
                                            (0, l.jsx)(F.l0Y, { className: "icon-xs shrink-0 text-tertiary" }),
                                          ],
                                        }),
                                        children:
                                          "shared" === e.source
                                            ? (0, l.jsx)(U.ms.Item, {
                                                onSelect: () => en({ kind: "managing", linkId: e.linkId }),
                                                children: (0, l.jsx)(r.A, {
                                                  id: "sharedDot.profile.manageSharedConnection",
                                                  defaultMessage: "Manage",
                                                }),
                                              })
                                            : (0, l.jsx)(U.ms.Item, {
                                                tone: "destructive",
                                                onSelect: () => void ed({ kind: "connection", ...e }),
                                                children: (0, l.jsx)(r.A, {
                                                  id: "sharedDot.profile.removeConnection",
                                                  defaultMessage: "Remove connection",
                                                }),
                                              }),
                                      },
                                      e.linkId,
                                    ),
                                  ),
                                ],
                              })
                            : null,
                          S || null != u
                            ? (0, l.jsxs)(U.ms.Group, {
                                children: [
                                  S ? h : null,
                                  null != u
                                    ? (0, l.jsx)(U.ms.Item, {
                                        tone: "destructive",
                                        onSelect: () => void ed({ kind: "connection", ...u }),
                                        children: (0, l.jsx)(r.A, {
                                          id: "sharedDot.profile.removeConnectionFromDot",
                                          defaultMessage: "Remove connection from this Dot",
                                        }),
                                      })
                                    : null,
                                  S && "plugin" === e.kind && (null == u || o || s)
                                    ? (0, l.jsx)(U.ms.Item, {
                                        disabled: !o,
                                        focusableWhenDisabled: !o,
                                        tone: s ? void 0 : "destructive",
                                        tooltipText: g,
                                        onSelect: () => void ed(e),
                                        children: s
                                          ? (0, l.jsx)(T.k, { source: "WORKSPACE_SETTING" })
                                          : (0, l.jsx)(r.A, {
                                              id: "sharedDot.profile.uninstallPlugin",
                                              defaultMessage: "Remove plugin",
                                            }),
                                      })
                                    : null,
                                ],
                              })
                            : null,
                        ],
                      }),
                    })
                  : null,
            },
            `${e.kind}:${a}`,
          )
        },
        eg = B ? s.Fragment : b.x.ItemGroup,
        eh = I.listings.map((e) =>
          ef(
            { kind: "plugin", id: e.id, displayName: e.displayName, plugin: e },
            (0, l.jsx)(P.R, {
              className: "size-4",
              alt: "",
              connectorId: e.connectorId,
              knownAppId: e.displayName,
              logoUrl: e.logoPath,
              preferRemote: !0,
              fallback: (0, l.jsx)(F.Dli, {}),
            }),
            es.filter((t) => (0, v.Yz)(e, t)),
          ),
        ),
        ex = Object.entries(eo).map((e) => {
          let [t, n] = e,
            [i] = n
          if (null == i) return null
          let a = N?.has(i.linkId),
            s = a ? void 0 : ec.get(t),
            o = s?.name || ("shared" === i.source && !i.canUpdate && i.canDisconnect ? el : i.displayName)
          return ef(
            { ...i, kind: "connection", displayName: o },
            a
              ? (0, l.jsx)(F.Dli, {})
              : (0, l.jsx)(P.R, {
                  className: "size-4",
                  alt: "",
                  connectorId: t,
                  knownAppId: o,
                  logoUrl: s?.iconUrl,
                  logoDarkUrl: s?.iconUrlDark,
                  preferRemote: !0,
                  fallback: (0, l.jsx)(F.Dli, {}),
                }),
            n,
          )
        })
      return (
        y[14] !== et.kind || y[15] !== et.pluginName
          ? ((m =
              "error" === et.kind
                ? (0, l.jsx)(b.x.Item, {
                    role: "alert",
                    tone: "critical",
                    children: (0, l.jsx)(b.x.ItemLabel, {
                      children: (0, l.jsx)(r.A, {
                        id: "sharedDot.profile.removePluginError",
                        defaultMessage: "Couldn\u2019t remove {pluginName}",
                        values: { pluginName: et.pluginName },
                      }),
                    }),
                  })
                : null),
            (y[14] = et.kind),
            (y[15] = et.pluginName),
            (y[16] = m))
          : (m = y[16]),
        y[17] !== eu || y[18] !== Z || y[19] !== k || y[20] !== J
          ? ((g =
              eu?.source === "shared" && null != J
                ? (0, l.jsx)(V, {
                    connection: eu,
                    onChangeCapability: (e) => (0, j.JO)(Z, k, eu, e, J),
                    onDisconnect: () => (0, j.s9)(Z, k, eu, J),
                    onClose: () => en({ kind: "idle" }),
                  })
                : null),
            (y[17] = eu),
            (y[18] = Z),
            (y[19] = k),
            (y[20] = J),
            (y[21] = g))
          : (g = y[21]),
        y[22] !== I.connections.items || y[23] !== em || y[24] !== k
          ? ((h =
              null != em
                ? (0, l.jsx)(W, {
                    target: k,
                    plugin: em,
                    hasConnections: I.connections.items.some(
                      (e) => ("shared" !== e.source || !e.linkSharingBlocked) && (0, v.Yz)(em, e),
                    ),
                    installed: !0,
                    onClose: () => en({ kind: "idle" }),
                  })
                : null),
            (y[22] = I.connections.items),
            (y[23] = em),
            (y[24] = k),
            (y[25] = h))
          : (h = y[25]),
        y[26] !== eg || y[27] !== ex || y[28] !== m || y[29] !== g || y[30] !== h || y[31] !== eh
          ? ((x = (0, l.jsxs)(eg, { children: [eh, ex, m, g, h] })),
            (y[26] = eg),
            (y[27] = ex),
            (y[28] = m),
            (y[29] = g),
            (y[30] = h),
            (y[31] = eh),
            (y[32] = x))
          : (x = y[32]),
        x
      )
    }
    function G(e) {
      return "shared" === e.source ? e.canDisconnect : e.removable
    }
    function Q(e) {
      let { source: t } = e
      return "shared" === t
    }
    function $(e) {
      return [e.id, e]
    }
    function Y(e) {
      return (0, _.$)(e.connectorId)
    }
    function q(e) {
      let t,
        n,
        a,
        s,
        o,
        r,
        c,
        d = (0, i.c)(25),
        { settings: u, logo: p, label: m, workspaceBadge: f, needsConnection: g, description: h, children: x } = e,
        j = (0, w.A)()
      d[0] !== j || d[1] !== g
        ? ((t = g
            ? j.formatMessage({
                id: "sharedDot.profile.pluginNeedsConnection",
                defaultMessage: "This plugin needs a connection",
              })
            : null),
          (d[0] = j),
          (d[1] = g),
          (d[2] = t))
        : (t = d[2])
      let v = t
      ;(d[3] !== m || d[4] !== u
        ? ((n = u
            ? (0, l.jsx)("span", { className: "min-w-0", children: m })
            : (0, l.jsx)("span", {
                className: "min-w-0",
                children: (0, l.jsx)(z.E, { animateOnGroupHover: !0, children: m }),
              })),
          (d[3] = m),
          (d[4] = u),
          (d[5] = n))
        : (n = d[5]),
        d[6] !== v
          ? ((a =
              null != v
                ? (0, l.jsx)(S.m, {
                    content: v,
                    children: (0, l.jsx)("button", {
                      type: "button",
                      "aria-label": v,
                      className: "inline-flex shrink-0",
                      children: (0, l.jsx)(F.Ko7, { className: "text-warning" }),
                    }),
                  })
                : null),
            (d[6] = v),
            (d[7] = a))
          : (a = d[7]),
        d[8] !== n || d[9] !== a || d[10] !== f
          ? ((s = (0, l.jsxs)("span", { className: "flex min-w-0 items-center gap-1", children: [n, f, a] })),
            (d[8] = n),
            (d[9] = a),
            (d[10] = f),
            (d[11] = s))
          : (s = d[11]))
      let y = s
      if (u) {
        let e
        return (
          d[12] !== x || d[13] !== h || d[14] !== p || d[15] !== y
            ? ((e = (0, l.jsx)(k.ic, { icon: p, label: y, description: h, control: x })),
              (d[12] = x),
              (d[13] = h),
              (d[14] = p),
              (d[15] = y),
              (d[16] = e))
            : (e = d[16]),
          e
        )
      }
      return (
        d[17] !== p
          ? ((o = (0, l.jsx)(b.x.ItemLeading, { variant: "preview", children: p })), (d[17] = p), (d[18] = o))
          : (o = d[18]),
        d[19] !== y
          ? ((r = (0, l.jsx)(b.x.ItemLabel, { truncate: !1, children: y })), (d[19] = y), (d[20] = r))
          : (r = d[20]),
        d[21] !== x || d[22] !== o || d[23] !== r
          ? ((c = (0, l.jsxs)(b.x.Item, { children: [o, r, x] })), (d[21] = x), (d[22] = o), (d[23] = r), (d[24] = c))
          : (c = d[24]),
        c
      )
    }
    function K(e) {
      let t,
        n,
        a = (0, i.c)(3),
        { onSelect: s } = e
      return (
        a[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, l.jsx)(r.A, {
              id: "sharedDot.profile.chooseWorkspaceConnection",
              defaultMessage: "Choose workspace connection",
            })),
            (a[0] = t))
          : (t = a[0]),
        a[1] !== s ? ((n = (0, l.jsx)(U.ms.Item, { onSelect: s, children: t })), (a[1] = s), (a[2] = n)) : (n = a[2]),
        n
      )
    }
    let Z = (0, m._)(
        async () =>
          (await Promise.all([n.e(584510), n.e(105176), n.e(661082)]).then(() => n("tqyy"))).SharedDotPluginPicker,
      ),
      J = (0, o.zR)({ id: "sharedDot.profile.pluginsLoadError", defaultMessage: "Couldn\u2019t load plugins. Retry" })
    function X(e) {
      let t,
        n,
        s,
        o = (0, i.c)(10),
        { profile: c, category: u, renderSettings: p } = e,
        m = (0, a.Ul)(d.chatGptAuthenticatedAccountId$)
      if (null == m) return null
      let f = `${m}:${c.id}`
      o[0] !== m || o[1] !== u || o[2] !== c || o[3] !== p || o[4] !== f
        ? ((t = (0, l.jsx)(ee, { renderSettings: p, category: u, accountId: m, profile: c }, f)),
          (o[0] = m),
          (o[1] = u),
          (o[2] = c),
          (o[3] = p),
          (o[4] = f),
          (o[5] = t))
        : (t = o[5])
      let g = t
      if (null != p) return g
      let h = `${m}:${c.id}`
      return (
        o[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, l.jsx)(r.A, { id: "sharedDot.profile.plugins", defaultMessage: "Plugins" })), (o[6] = n))
          : (n = o[6]),
        o[7] !== g || o[8] !== h
          ? ((s = (0, l.jsx)(
              b.x.Section,
              {
                sectionKey: "shared-dot-plugins",
                mode: "accordion",
                defaultCollapsed: !0,
                divider: !1,
                persistExpansion: !1,
                title: n,
                children: g,
              },
              h,
            )),
            (o[7] = g),
            (o[8] = h),
            (o[9] = s))
          : (s = o[9]),
        s
      )
    }
    function ee(e) {
      let t,
        n,
        o,
        p,
        m,
        k,
        S,
        N,
        M,
        C,
        w,
        _,
        D,
        P,
        U,
        F,
        z,
        T,
        L = (0, i.c)(98),
        { renderSettings: R, category: E, accountId: O, profile: H } = e,
        V = null != R,
        W = (0, b.E)(),
        G = (0, a.Ul)(x.Ju),
        Q = W || (G && V),
        $ = (0, a.Ul)(d.chatGptAuthenticatedUserId$),
        Y = (0, c.zy)()
      L[0] !== H ? ((t = (0, h.bH)(H)), (L[0] = H), (L[1] = t)) : (t = L[1])
      let q = t,
        K = q ? (H.service_account_account_user_id ?? null) : null
      L[2] !== O || L[3] !== H.id || L[4] !== K
        ? ((n = { accountId: O, dotId: H.id, serviceAccountId: K }), (L[2] = O), (L[3] = H.id), (L[4] = K), (L[5] = n))
        : (n = L[5])
      let X = n
      L[6] !== Q ? ((o = { enabled: Q }), (L[6] = Q), (L[7] = o)) : (o = L[7])
      let { error: ee, refetch: en } = (0, a._U)(v.N6, X, o)
      L[8] !== Q ? ((p = { enabled: Q }), (L[8] = Q), (L[9] = p)) : (p = L[9])
      let el = (0, a._U)(j.Jb, X, p),
        ei = (0, a._U)(!!Q && y.k, X)
      if (L[10] !== O || L[11] !== Y.state || L[12] !== H.id || L[13] !== $) {
        let e = (0, I.i7)(Y.state)
        ;((m = null != e && (0, u.s)(e, { accountId: O, userId: $ }) && e.dotId === H.id),
          (L[10] = O),
          (L[11] = Y.state),
          (L[12] = H.id),
          (L[13] = $),
          (L[14] = m))
      } else m = L[14]
      let ea = m
      if (
        (L[15] !== Q || L[16] !== en || L[17] !== ea
          ? ((k = () => {
              Q && ea && en()
            }),
            (L[15] = Q),
            (L[16] = en),
            (L[17] = ea),
            (L[18] = k))
          : (k = L[18]),
        L[19] !== Q || L[20] !== Y.key || L[21] !== en || L[22] !== ea
          ? ((S = [Q, Y.key, en, ea]), (L[19] = Q), (L[20] = Y.key), (L[21] = en), (L[22] = ea), (L[23] = S))
          : (S = L[23]),
        (0, s.useEffect)(k, S),
        !ei || (null != X.serviceAccountId && ei.connectionsPending))
      ) {
        let e, t, n, i
        ;(L[24] !== ee || L[25] !== en
          ? ((e = null == ee ? void 0 : () => void en()), (L[24] = ee), (L[25] = en), (L[26] = e))
          : (e = L[26]),
          L[27] !== ee
            ? ((t = null != ee ? (0, l.jsx)(r.A, { ...J }) : (0, l.jsx)(f.y, { as: "span" })),
              (L[27] = ee),
              (L[28] = t))
            : (t = L[28]),
          L[29] !== V || L[30] !== t || L[31] !== e
            ? ((n = (0, l.jsx)(et, { settings: V, onRetry: e, children: t })),
              (L[29] = V),
              (L[30] = t),
              (L[31] = e),
              (L[32] = n))
            : (n = L[32]))
        let a = n
        return (
          L[33] !== R || L[34] !== a ? ((i = R?.(a) ?? a), (L[33] = R), (L[34] = a), (L[35] = i)) : (i = L[35]),
          i
        )
      }
      let { inventory: es } = ei
      L[36] !== E ? ((N = (e) => (0, A.hC)(E, e)), (L[36] = E), (L[37] = N)) : (N = L[37])
      let eo = N
      L[38] !== es || L[39] !== E || L[40] !== eo
        ? ((M =
            null == E
              ? es
              : {
                  ...es,
                  listings: es.listings.filter((e) => eo(e.connectorId) || e.requiredAppIds?.some(eo)),
                  connections: { ...es.connections, items: es.connections.items.filter((e) => eo(e.connectorId)) },
                  workspaceConnections: es.workspaceConnections?.filter((e) => eo(e.connectorId)),
                }),
          (L[38] = es),
          (L[39] = E),
          (L[40] = eo),
          (L[41] = M))
        : (M = L[41])
      let er = M,
        ec = er.listings.length > 0 || er.connections.items.length > 0,
        ed = null != X.serviceAccountId && !er.directConnectionsAvailable
      L[42] !== el.error || L[43] !== X.serviceAccountId
        ? ((C = null != el.error && (null != X.serviceAccountId || !(0, g.BB)(el.error))),
          (L[42] = el.error),
          (L[43] = X.serviceAccountId),
          (L[44] = C))
        : (C = L[44])
      let eu = C
      L[45] !== q ||
      L[46] !== E ||
      L[47] !== er ||
      L[48] !== H ||
      L[49] !== V ||
      L[50] !== X ||
      L[51] !== $ ||
      L[52] !== ei.connectionsLoaded ||
      L[53] !== ei.unconnectedDefaults
        ? ((w = q
            ? (0, l.jsx)(
                Z,
                {
                  headerButton: V,
                  category: E,
                  target: X,
                  profile: H,
                  inventory: er,
                  connectionsLoaded: ei.connectionsLoaded,
                  unconnectedDefaults: ei.unconnectedDefaults,
                },
                $,
              )
            : null),
          (L[45] = q),
          (L[46] = E),
          (L[47] = er),
          (L[48] = H),
          (L[49] = V),
          (L[50] = X),
          (L[51] = $),
          (L[52] = ei.connectionsLoaded),
          (L[53] = ei.unconnectedDefaults),
          (L[54] = w))
        : (w = L[54])
      let ep = w,
        em = `list:${$}`
      ;(L[55] !== q ||
      L[56] !== er ||
      L[57] !== V ||
      L[58] !== em ||
      L[59] !== X ||
      L[60] !== ei.connectionsLoaded ||
      L[61] !== ei.unavailableShareIds
        ? ((_ = (0, l.jsx)(
            B,
            {
              target: X,
              inventory: er,
              canManage: q,
              settingsRows: V,
              connectionsLoaded: ei.connectionsLoaded,
              unavailableShareIds: ei.unavailableShareIds,
            },
            em,
          )),
          (L[55] = q),
          (L[56] = er),
          (L[57] = V),
          (L[58] = em),
          (L[59] = X),
          (L[60] = ei.connectionsLoaded),
          (L[61] = ei.unavailableShareIds),
          (L[62] = _))
        : (_ = L[62]),
        L[63] !== ed ||
        L[64] !== ee ||
        L[65] !== ec ||
        L[66] !== er.workspaceConnections ||
        L[67] !== V ||
        L[68] !== eu ||
        L[69] !== ei.connectionsPending ||
        L[70] !== ei.hasUnresolvedInstalls ||
        L[71] !== ei.retries
          ? ((D =
              ec ||
              ei.hasUnresolvedInstalls ||
              null != ee ||
              ed ||
              eu ||
              ei.connectionsPending ||
              0 !== ei.retries.size ||
              null == er.workspaceConnections
                ? null
                : (0, l.jsx)(et, {
                    settings: V,
                    children: (0, l.jsx)(r.A, {
                      id: "sharedDot.profile.noPluginsAdded",
                      defaultMessage: "No plugins added",
                    }),
                  })),
            (L[63] = ed),
            (L[64] = ee),
            (L[65] = ec),
            (L[66] = er.workspaceConnections),
            (L[67] = V),
            (L[68] = eu),
            (L[69] = ei.connectionsPending),
            (L[70] = ei.hasUnresolvedInstalls),
            (L[71] = ei.retries),
            (L[72] = D))
          : (D = L[72]),
        L[73] !== ee || L[74] !== en || L[75] !== V
          ? ((P =
              null != ee &&
              (0, l.jsx)(et, { settings: V, onRetry: () => void en(), children: (0, l.jsx)(r.A, { ...J }) })),
            (L[73] = ee),
            (L[74] = en),
            (L[75] = V),
            (L[76] = P))
          : (P = L[76]),
        L[77] !== ed || L[78] !== en || L[79] !== V || L[80] !== el || L[81] !== eu || L[82] !== ei.retries
          ? ((U =
              ed || eu || ei.retries.size > 0
                ? (0, l.jsx)(et, {
                    settings: V,
                    onRetry: () => {
                      for (let e of ei.retries) e()
                      ;(ed && en(), eu && el.refetch())
                    },
                    children: (0, l.jsx)(r.A, {
                      id: "sharedDot.profile.connectionsLoadError",
                      defaultMessage: "Couldn\u2019t load connected accounts. Retry",
                    }),
                  })
                : null),
            (L[77] = ed),
            (L[78] = en),
            (L[79] = V),
            (L[80] = el),
            (L[81] = eu),
            (L[82] = ei.retries),
            (L[83] = U))
          : (U = L[83]),
        L[84] !== er.workspaceConnections || L[85] !== en || L[86] !== V
          ? ((F =
              null == er.workspaceConnections
                ? (0, l.jsx)(et, {
                    settings: V,
                    onRetry: () => void en(),
                    children: (0, l.jsx)(r.A, {
                      id: "sharedDot.profile.workspaceConnectionsInventoryError",
                      defaultMessage: "Couldn\u2019t load workspace connections. Retry",
                    }),
                  })
                : null),
            (L[84] = er.workspaceConnections),
            (L[85] = en),
            (L[86] = V),
            (L[87] = F))
          : (F = L[87]),
        L[88] !== _ || L[89] !== D || L[90] !== P || L[91] !== U || L[92] !== F
          ? ((z = (0, l.jsxs)(l.Fragment, { children: [_, D, P, U, F] })),
            (L[88] = _),
            (L[89] = D),
            (L[90] = P),
            (L[91] = U),
            (L[92] = F),
            (L[93] = z))
          : (z = L[93]))
      let ef = z
      return (
        L[94] !== ep || L[95] !== R || L[96] !== ef
          ? ((T = R?.(ef, ep) ?? (0, l.jsxs)(l.Fragment, { children: [ep, ef] })),
            (L[94] = ep),
            (L[95] = R),
            (L[96] = ef),
            (L[97] = T))
          : (T = L[97]),
        T
      )
    }
    function et(e) {
      let t,
        n = (0, i.c)(6),
        { settings: a, children: s, onRetry: o } = e
      if (a) {
        let e
        return (
          n[0] !== s || n[1] !== o
            ? ((e =
                null == o
                  ? (0, l.jsx)(k.ic, { label: (0, l.jsx)(k.kf, { children: s }), control: null })
                  : (0, l.jsx)(k.kG, { label: s, onClick: o, edgeRounding: "surface" })),
              (n[0] = s),
              (n[1] = o),
              (n[2] = e))
            : (e = n[2]),
          e
        )
      }
      return (
        n[3] !== s || n[4] !== o
          ? ((t = (0, l.jsx)(b.x.Item, {
              tone: "muted",
              children:
                null == o
                  ? (0, l.jsx)(b.x.ItemLabel, { children: s })
                  : (0, l.jsx)(p.$, { color: "ghost", size: "toolbar", onClick: o, children: s }),
            })),
            (n[3] = s),
            (n[4] = o),
            (n[5] = t))
          : (t = n[5]),
        t
      )
    }
  },
  kOXT(e, t, n) {
    var l = n("alUj"),
      i = n("niyd"),
      a = n("fo2r"),
      s = n("AApV"),
      o = n("VsZQ"),
      r = n("SgPg"),
      c = n("Ciev"),
      d = n("kzhd"),
      u = n("qCmE"),
      p = n("RiLw"),
      m = n("TQyJ"),
      f = n("anyD")
    n.d(
      t,
      {},
      {
        SharedDotShareButton: function (e) {
          let t,
            n,
            g,
            h,
            x,
            j,
            v,
            y,
            k,
            b,
            I = (0, i.c)(31),
            { profile: A, identity: S, iconOnly: N, onOpen: M } = e,
            C = void 0 !== N && N,
            w = (0, o.A)(),
            [_, D] = (0, s.useState)(!1)
          I[0] !== S || I[1] !== A.id
            ? ((t = { dotId: A.id, identity: S }), (I[0] = S), (I[1] = A.id), (I[2] = t))
            : (t = I[2])
          let P = (0, a._U)(f.dotSharingRoster$, t)
          if (I[3] !== C || I[4] !== P.data?.pages || I[5] !== P.error || I[6] !== P.hasNextPage) {
            let e = (0, d.BB)(P.error) ? [] : (0, f.l)(P.data?.pages ?? [])
            g = P.hasNextPage
            let t = C ? 2 : 4
            for (let i of ((h = []), (n = 0), e)) {
              let e = i.recipient
              if ("active" !== i.status || "principal" !== e.recipient_type || (n += 1) > t) continue
              let a = i.recipient_display_name ?? i.recipient_email ?? null
              h.push({
                id: i.share_id,
                label: a ?? e.principal_id,
                avatar: (0, l.jsx)("span", {
                  className: "inline-flex rounded-full bg-surface p-px",
                  children:
                    "group" === e.principal_type
                      ? (0, l.jsx)(u.K, { groupId: e.principal_id, size: "sm" })
                      : (0, l.jsx)(r.T, {
                          avatarUrl: i.recipient_avatar_url,
                          colorKey: e.principal_id,
                          name: a,
                          size: "sm",
                        }),
                }),
              })
            }
            ;((I[3] = C),
              (I[4] = P.data?.pages),
              (I[5] = P.error),
              (I[6] = P.hasNextPage),
              (I[7] = n),
              (I[8] = g),
              (I[9] = h))
          } else ((n = I[7]), (g = I[8]), (h = I[9]))
          if (n > 0) {
            let e
            ;(I[10] !== n || I[11] !== g || I[12] !== w
              ? ((e = g
                  ? w.formatMessage({ id: "sharedDot.shareButton.partialRoster", defaultMessage: "Shared with others" })
                  : w.formatMessage(
                      {
                        id: "sharedDot.shareButton.collaboratorCount",
                        defaultMessage: "Shared with {count, plural, one {# collaborator} other {# collaborators}}",
                      },
                      { count: n },
                    )),
                (I[10] = n),
                (I[11] = g),
                (I[12] = w),
                (I[13] = e))
              : (e = I[13]),
              (x = e))
          }
          I[14] !== n || I[15] !== g || I[16] !== h
            ? ((j =
                h.length > 0
                  ? (0, l.jsx)("span", {
                      "aria-hidden": !0,
                      inert: !0,
                      className: "inline-flex min-w-0",
                      children: (0, l.jsx)(c.g, { interactive: !1, people: h, totalCount: g ? null : n, size: "sm" }),
                    })
                  : void 0),
              (I[14] = n),
              (I[15] = g),
              (I[16] = h),
              (I[17] = j))
            : (j = I[17])
          let U = j
          return (
            I[18] !== M
              ? ((v = () => {
                  ;(M?.(), D(!0))
                }),
                (I[18] = M),
                (I[19] = v))
              : (v = I[19]),
            I[20] !== x || I[21] !== U || I[22] !== C || I[23] !== v
              ? ((y = (0, l.jsx)(p.c, {
                  iconOnly: C,
                  facepile: U,
                  "aria-haspopup": "dialog",
                  "aria-description": x,
                  onClick: v,
                })),
                (I[20] = x),
                (I[21] = U),
                (I[22] = C),
                (I[23] = v),
                (I[24] = y))
              : (y = I[24]),
            I[25] !== _ || I[26] !== A
              ? ((k = _ && (0, l.jsx)(m.A, { profile: A, onClose: () => D(!1) })),
                (I[25] = _),
                (I[26] = A),
                (I[27] = k))
              : (k = I[27]),
            I[28] !== y || I[29] !== k
              ? ((b = (0, l.jsxs)(l.Fragment, { children: [y, k] })), (I[28] = y), (I[29] = k), (I[30] = b))
              : (b = I[30]),
            b
          )
        },
      },
    )
  },
  i6ck(e, t, n) {
    var l = n("alUj"),
      i = n("niyd"),
      a = n("Uokk")
    n.d(
      t,
      {},
      {
        k: function (e) {
          let t,
            n,
            s = (0, i.c)(5),
            { source: o, adminLabel: r } = e
          if ("IMPLICIT_CANONICAL_APP" === o) {
            let e
            return (
              s[0] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, l.jsx)(a.A, {
                    id: "plugins.requiredByChatGPT.actionLabel",
                    defaultMessage: "Required by ChatGPT",
                  })),
                  (s[0] = e))
                : (e = s[0]),
              e
            )
          }
          return (
            s[1] !== r
              ? ((t =
                  r ??
                  (0, l.jsx)(a.A, {
                    id: "plugins.installedByDefault.actionLabel",
                    defaultMessage: "Installed by admin",
                  })),
                (s[1] = r),
                (s[2] = t))
              : (t = s[2]),
            s[3] !== t ? ((n = (0, l.jsx)(l.Fragment, { children: t })), (s[3] = t), (s[4] = n)) : (n = s[4]),
            n
          )
        },
      },
    )
  },
  Pqsd(e, t, n) {
    var l = n("alUj"),
      i = n("niyd"),
      a = n("JyQW"),
      s = n("fo2r"),
      o = n("VsZQ"),
      r = n("Uokk"),
      c = n("OAko"),
      d = n("bVeK"),
      u = n("oszP"),
      p = n("SlNh"),
      m = n("ueue"),
      f = n("B81s"),
      g = n("OWtl"),
      h = n("ndjw"),
      x = n("G5p6"),
      j = n("f22a"),
      v = n("bnxy"),
      y = n("Buqh")
    let k = (0, s.i1)(g.u, ({ hostId: e, marketplaceName: t, marketplacePath: n, sourceType: l }, { get: i }) => {
        if (null == t || null == n || null == l || "remote" === l || (0, m._s)(t) || (0, x.I)(e)) return
        let a = i(f.I2, e).data
        if (null == a || !a.configReadSucceeded) return
        let s = i(h.d7, { hostId: e }).data
        if (null != s) {
          if ((0, j.Qv)(a.config).has(t)) {
            let t = i(h.lE, { hostId: e }).data,
              l = i(h.FM, { hostId: e }).data
            if (null == t || null == l || (null == t.codexHome && null == s.homeDirectory)) return
            if (0 === (0, v.c1)([t.codexHome ?? (0, v.xE)(s.homeDirectory, ".codex"), ...l.roots], n))
              return "git-marketplace"
          }
          return (0, u.W9)(s.homeDirectory, n) ? "local" : "folder-marketplace"
        }
      }),
      b = (0, s.i1)(g.u, ({ hostId: e, marketplacePath: t }, { get: n }) => {
        if (null == t) return null
        let l = n(y.M, e).data?.plugins
        if (null == l) return null
        let i = (0, p.jq)(l).find(({ value: e }) => e === t)
        return null == i ? null : null == i.subLabel ? i.label : `${i.label} \xb7 ${i.subLabel}`
      })
    function I(e) {
      return e.stopPropagation()
    }
    function A(e) {
      let t,
        n,
        a = (0, i.c)(5),
        { hostId: o, marketplacePath: r } = e,
        c = (0, s._U)(h.d7, { hostId: o }).data?.homeDirectory
      return (
        a[0] !== c || a[1] !== r
          ? ((t = null != c && 0 === (0, v.c1)([c], r) ? (0, v.xE)("~", (0, v.Fd)(r).slice((0, v.Fd)(c).length)) : r),
            (a[0] = c),
            (a[1] = r),
            (a[2] = t))
          : (t = a[2]),
        a[3] !== t
          ? ((n = (0, l.jsx)("span", { className: "opacity-70", children: t })), (a[3] = t), (a[4] = n))
          : (n = a[4]),
        n
      )
    }
    function S(e) {
      let t,
        n,
        a,
        o = (0, i.c)(11),
        { hostId: c, origin: d, plugin: u } = e
      o[0] !== c || o[1] !== u.marketplacePath
        ? ((t = { hostId: c, marketplacePath: u.marketplacePath }), (o[0] = c), (o[1] = u.marketplacePath), (o[2] = t))
        : (t = o[2])
      let p = (0, s._U)(b, t)
      o[3] !== p || o[4] !== u.marketplaceDisplayName || o[5] !== u.marketplaceName
        ? ((n = p || u.marketplaceDisplayName?.trim() || u.marketplaceName),
          (o[3] = p),
          (o[4] = u.marketplaceDisplayName),
          (o[5] = u.marketplaceName),
          (o[6] = n))
        : (n = o[6])
      let m = n
      if ("git-marketplace" === d) {
        let e
        return (
          o[7] !== m
            ? ((e =
                null == m
                  ? (0, l.jsx)(r.A, {
                      id: "plugins.card.gitMarketplacePluginTooltip",
                      defaultMessage: "From a Git marketplace",
                    })
                  : (0, l.jsx)(r.A, {
                      id: "plugins.card.namedGitMarketplacePluginTooltip",
                      defaultMessage: "From the {marketplaceName} Git marketplace",
                      values: { marketplaceName: m },
                    })),
              (o[7] = m),
              (o[8] = e))
            : (e = o[8]),
          e
        )
      }
      return (
        o[9] !== m
          ? ((a =
              null == m
                ? (0, l.jsx)(r.A, {
                    id: "plugins.card.folderMarketplacePluginTooltip",
                    defaultMessage: "From a folder marketplace",
                  })
                : (0, l.jsx)(r.A, {
                    id: "plugins.card.namedFolderMarketplacePluginTooltip",
                    defaultMessage: "From {marketplaceName}",
                    values: { marketplaceName: m },
                  })),
            (o[9] = m),
            (o[10] = a))
          : (a = o[10]),
        a
      )
    }
    function N() {
      let e,
        t,
        n = (0, i.c)(4),
        { data: a } = (0, c.YL)()
      n[0] !== a?.name ? ((e = a?.name?.trim() || null), (n[0] = a?.name), (n[1] = e)) : (e = n[1])
      let s = e
      return (
        n[2] !== s
          ? ((t =
              null == s
                ? (0, l.jsx)(r.A, { id: "plugins.card.workspacePluginTooltip", defaultMessage: "From your workspace" })
                : (0, l.jsx)(r.A, {
                    id: "plugins.card.namedWorkspacePluginTooltip",
                    defaultMessage: "From your {workspaceName} workspace",
                    values: { workspaceName: s },
                  })),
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
        T: function (e) {
          let t,
            n,
            c,
            u,
            p,
            m,
            f,
            g,
            h = (0, i.c)(42),
            { hostId: x, plugin: j, size: v } = e,
            y = void 0 === v ? "default" : v,
            b = (0, o.A)(),
            M = null == j.origin ? j.marketplaceName : null
          h[0] !== x || h[1] !== j.marketplacePath || h[2] !== j.pluginSourceType || h[3] !== M
            ? ((t = {
                hostId: x,
                marketplaceName: M,
                marketplacePath: j.marketplacePath,
                sourceType: j.pluginSourceType,
              }),
              (h[0] = x),
              (h[1] = j.marketplacePath),
              (h[2] = j.pluginSourceType),
              (h[3] = M),
              (h[4] = t))
            : (t = h[4])
          let C = (0, s._U)(k, t),
            w = j.origin
          if (
            (null == w &&
              (w =
                "WORKSPACE" === j.scope || j.marketplaceName?.startsWith("workspace-")
                  ? "workspace"
                  : "USER" === j.scope || "created-by-me-remote" === j.marketplaceName
                    ? "user-cloud"
                    : C),
            null == w)
          )
            return null
          switch (w) {
            case "workspace": {
              let e, t
              ;(h[5] !== b
                ? ((e = b.formatMessage({ id: "plugins.card.workspacePlugin", defaultMessage: "Workspace plugin" })),
                  (h[5] = b),
                  (h[6] = e))
                : (e = h[6]),
                (n = e),
                (c = "large" === y ? d.TGw : d.MEe),
                h[7] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, l.jsx)(N, {})), (h[7] = t)) : (t = h[7]),
                (u = t))
              break
            }
            case "git-marketplace": {
              let e, t
              ;(h[8] !== b
                ? ((e = b.formatMessage({
                    id: "plugins.card.gitMarketplacePlugin",
                    defaultMessage: "Git marketplace plugin",
                  })),
                  (h[8] = b),
                  (h[9] = e))
                : (e = h[9]),
                (n = e),
                (c = "large" === y ? d.Rlf : d.uH1),
                h[10] !== x || h[11] !== w || h[12] !== j
                  ? ((t = (0, l.jsx)(S, { hostId: x, origin: w, plugin: j })),
                    (h[10] = x),
                    (h[11] = w),
                    (h[12] = j),
                    (h[13] = t))
                  : (t = h[13]),
                (u = t))
              break
            }
            case "folder-marketplace": {
              let e, t
              ;(h[14] !== b
                ? ((e = b.formatMessage({
                    id: "plugins.card.folderMarketplacePlugin",
                    defaultMessage: "Folder marketplace plugin",
                  })),
                  (h[14] = b),
                  (h[15] = e))
                : (e = h[15]),
                (n = e),
                (c = "large" === y ? d.nex : d.efV),
                h[16] !== x || h[17] !== w || h[18] !== j
                  ? ((t = (0, l.jsx)(S, { hostId: x, origin: w, plugin: j })),
                    (h[16] = x),
                    (h[17] = w),
                    (h[18] = j),
                    (h[19] = t))
                  : (t = h[19]),
                (u = t))
              break
            }
            case "local":
              if ("local" === x) {
                let e, t
                ;(h[20] !== b
                  ? ((e = b.formatMessage({ id: "plugins.card.localPlugin", defaultMessage: "Local plugin" })),
                    (h[20] = b),
                    (h[21] = e))
                  : (e = h[21]),
                  (n = e),
                  (c = "large" === y ? d.$G3 : d.gkn),
                  h[22] === Symbol.for("react.memo_cache_sentinel")
                    ? ((t = (0, l.jsx)(r.A, {
                        id: "plugins.card.localPluginTooltip",
                        defaultMessage: "From your personal marketplace on this machine",
                      })),
                      (h[22] = t))
                    : (t = h[22]),
                  (u = t))
              } else {
                let e, t
                ;(h[23] !== b
                  ? ((e = b.formatMessage({
                      id: "plugins.card.remoteHostPlugin",
                      defaultMessage: "Remote host plugin",
                    })),
                    (h[23] = b),
                    (h[24] = e))
                  : (e = h[24]),
                  (n = e),
                  (c = "large" === y ? d.cfl : d.ZEl),
                  h[25] === Symbol.for("react.memo_cache_sentinel")
                    ? ((t = (0, l.jsx)(r.A, {
                        id: "plugins.card.remoteHostPluginTooltip",
                        defaultMessage: "From your remote host",
                      })),
                      (h[25] = t))
                    : (t = h[25]),
                  (u = t))
              }
              break
            case "user-cloud": {
              let e, t
              ;(h[26] !== b
                ? ((e = b.formatMessage({ id: "plugins.card.userCloudPlugin", defaultMessage: "Your cloud plugin" })),
                  (h[26] = b),
                  (h[27] = e))
                : (e = h[27]),
                (n = e),
                (c = "large" === y ? d.CHX : d.ZDC),
                h[28] === Symbol.for("react.memo_cache_sentinel")
                  ? ((t = (0, l.jsx)(r.A, {
                      id: "plugins.card.userCloudPluginTooltip",
                      defaultMessage: "Created by you in the cloud",
                    })),
                    (h[28] = t))
                  : (t = h[28]),
                (u = t))
            }
          }
          return (
            h[29] !== x || h[30] !== w || h[31] !== j.marketplacePath || h[32] !== u
              ? ((p =
                  ("folder-marketplace" === w || ("local" === w && "local" === x)) && null != j.marketplacePath
                    ? (0, l.jsxs)("div", {
                        className: "flex flex-col gap-1",
                        children: [u, (0, l.jsx)(A, { hostId: x, marketplacePath: j.marketplacePath })],
                      })
                    : u),
                (h[29] = x),
                (h[30] = w),
                (h[31] = j.marketplacePath),
                (h[32] = u),
                (h[33] = p))
              : (p = h[33]),
            h[34] !== c
              ? ((m = (0, l.jsx)(c, { className: "text-secondary" })), (h[34] = c), (h[35] = m))
              : (m = h[35]),
            h[36] !== n || h[37] !== m
              ? ((f = (0, l.jsx)("button", {
                  type: "button",
                  onClick: I,
                  children: (0, l.jsx)("span", { "aria-label": n, role: "img", children: m }),
                })),
                (h[36] = n),
                (h[37] = m),
                (h[38] = f))
              : (f = h[38]),
            h[39] !== p || h[40] !== f
              ? ((g = (0, l.jsx)(a.m, { content: p, children: f })), (h[39] = p), (h[40] = f), (h[41] = g))
              : (g = h[41]),
            g
          )
        },
      },
    )
  },
  qCmE(e, t, n) {
    var l = n("alUj"),
      i = n("niyd"),
      a = n("fo2r"),
      s = n("iFq6"),
      o = n("h6fL"),
      r = n("MFZ6")
    n.d(
      t,
      {},
      {
        K: function (e) {
          let t,
            n,
            c = (0, i.c)(6),
            { groupId: d, size: u } = e,
            { accountId: p } = (0, o.As)(),
            { data: m } = (0, a._U)(s.l, p ?? "", { enabled: null != p }) ?? {}
          c[0] !== d || c[1] !== m ? ((t = m?.find((e) => e.id === d)), (c[0] = d), (c[1] = m), (c[2] = t)) : (t = c[2])
          let f = t,
            g = f?.avatar
          return (
            c[3] !== u || c[4] !== g
              ? ((n = (0, l.jsx)(r.y, { avatar: g, size: u })), (c[3] = u), (c[4] = g), (c[5] = n))
              : (n = c[5]),
            n
          )
        },
      },
    )
  },
  MFZ6(e, t, n) {
    var l = n("alUj"),
      i = n("niyd"),
      a = n("on57"),
      s = n("oyQi")
    n.d(
      t,
      {},
      {
        y: function (e) {
          let t,
            n,
            o,
            r = (0, i.c)(7),
            { avatar: c, size: d } = e,
            u = void 0 === d ? "md" : d
          return (
            r[0] !== u
              ? ((t = (0, a.A)(
                  "flex shrink-0 items-center justify-center rounded-full bg-secondary-soft",
                  { xs: "icon-sm", sm: "size-6", md: "size-7" }[u],
                )),
                (r[0] = u),
                (r[1] = t))
              : (t = r[1]),
            r[2] !== c ? ((n = (0, l.jsx)(s.n, { avatar: c, size: "small" })), (r[2] = c), (r[3] = n)) : (n = r[3]),
            r[4] !== t || r[5] !== n
              ? ((o = (0, l.jsx)("span", { className: t, children: n })), (r[4] = t), (r[5] = n), (r[6] = o))
              : (o = r[6]),
            o
          )
        },
      },
    )
  },
  f22a(e, t, n) {
    n.d(t, {
      OP: () => j,
      Qv: () => U,
      K1: () => F,
      gQ: () => y,
      Zr: () => P,
      rX: () => z,
      ov: () => T,
      b9: () => v,
      Lq: () => m,
      TI: () => C,
      LJ: () => D,
      sq: () => M,
      HZ: () => L,
      Pg: () => w,
      Qd: () => b,
      NZ: () => _,
      Pe: () => N,
      EH: () => k,
      cy: () => A,
    })
    var l = n("meUz"),
      i = n("HJEB"),
      a = n("pNUK"),
      s = n("SaEY"),
      o = n("SlNh"),
      r = n("MQKw"),
      c = n("oom3")
    let d = new Map(["Imagegen", "Sora", "PDF", "Doc", "Spreadsheet", "Playwright"].map((e, t) => [e.toLowerCase(), t]))
    var u = n("hbRe")
    let p = ["plugins", "apps", "mcps", "skills", "marketplace"]
    function m({ currentTab: e, isCurrentTabLoading: t, isPluginsEnabled: n, tabCounts: l }) {
      return n ? ("mcps" === e || t || l[e] > 0 ? e : (p.find((e) => l[e] > 0) ?? "mcps")) : "mcps"
    }
    function f(e) {
      return e.trim().toLowerCase()
    }
    function g(e) {
      let t = new Set()
      for (let n of e)
        if (null != n)
          for (let e of (function (e) {
            let t = f(e)
            if (0 === t.length) return []
            let n = t.replace(/[^a-z0-9]+/g, "")
            return n === t ? [t] : [t, n]
          })(n))
            t.add(e)
      return t
    }
    function h(e) {
      return g([(0, c.YU)(e.path), e.name, (0, i.l)(e.name), (0, u.nf)(e)])
    }
    function x(e) {
      return g([e.id, e.name, (0, i.l)(e.name)])
    }
    function j(e) {
      let t = new Set()
      for (let { skill: n } of e) for (let e of h(n)) t.add(e)
      return t
    }
    function v({ installedSkillMatchKeys: e, skill: t }) {
      for (let n of x(t)) if (e.has(n)) return !0
      return !1
    }
    function y({ installedSkills: e, skill: t }) {
      let n = x(t)
      for (let { skill: t } of e) for (let e of h(t)) if (n.has(e)) return t
      return null
    }
    function k({ installedRecommendedSkillIds: e, installedSkillMatchKeys: t, skills: n }) {
      return n.filter((n) => e.has(n.id) || !v({ installedSkillMatchKeys: t, skill: n }))
    }
    function b({ installedSkills: e, recommendedSkills: t }) {
      if (0 === t.length) return e
      let n = new Set()
      for (let e of t) for (let t of x(e)) n.add(t)
      return e.filter(({ skill: e }) => {
        for (let t of h(e)) if (n.has(t)) return !1
        return !0
      })
    }
    function I(e, t) {
      return 0 === e.length || t.join(" ").toLowerCase().includes(e)
    }
    function A(e, t) {
      let n = S(e)
      if (t?.summary.id === l.lKc && t.summary.installed && !(0, s.Ei)(t.summary) && !n.some(u.HS)) {
        let e = t.skills.find((e) => "plan:plan" === e.name)
        e?.path != null &&
          n.push({
            ...e,
            path: e.path,
            interface: e.interface ?? void 0,
            shortDescription: e.shortDescription ?? void 0,
            pluginId: t.summary.id,
            scope: "system",
            enabled: !1,
          })
      }
      return (0, c.i6)(n)
    }
    function S(e) {
      return e.flatMap((e) =>
        (0, u.HS)(e) ? [{ ...e, scope: "system" }] : (0, a.F)(e.path)?.pluginId == null ? [e] : [],
      )
    }
    function N({ recommendedSkills: e, skills: t }) {
      return null == e
        ? []
        : b({ installedSkills: (0, c.i6)(S(t).filter((e) => "user" === e.scope)), recommendedSkills: e })
    }
    function M({ skills: e, query: t }) {
      return 0 === t.length ? e : e.filter(({ skill: e }) => I(t, [e.name, (0, u.nf)(e), (0, r.a)(e)]))
    }
    function C({ query: e, suggestions: t }) {
      return (t ?? []).filter((t) => "skill" === t.type && I(e, [t.name, t.description]))
    }
    function w({ skills: e, query: t }) {
      return e.filter((e) => I(t, [e.name, e.description, e.shortDescription ?? ""]) || I(t, [(0, i.l)(e.name)]))
    }
    function _(e) {
      let t = []
      for (let n of e) {
        let e = d.get(f((0, i.l)(n.name)))
        ;(null != e || d.has(f(n.name))) && t.push({ skill: n, index: e ?? Number.MAX_SAFE_INTEGER })
      }
      return t.sort((e, t) => e.index - t.index).map(({ skill: e }) => e)
    }
    function D({ apps: e, locale: t, query: n }) {
      let l = new Intl.Collator(t, { sensitivity: "base" })
      return e.filter((e) => I(n, [e.name, e.description ?? ""])).sort((e, t) => l.compare(e.name, t.name))
    }
    function P(e) {
      let t = e.displayName?.trim()
      return null != t && t.length > 0 ? (0, o.qh)(t) : (0, o.qh)(e.name)
    }
    function U(e) {
      let t = e?.marketplaces
      if (!R(t)) return new Set()
      let n = new Set()
      for (let [e, l] of Object.entries(t))
        R(l) && "git" === l.source_type && "string" == typeof l.source && l.source.length > 0 && n.add(e)
      return n
    }
    function F(e) {
      let t = e?.marketplaces
      return R(t) ? new Set(Object.keys(t)) : new Set()
    }
    function z(e, t) {
      return !e.isBuiltIn && t.has(e.name)
    }
    function T(e, t) {
      return !e.isBuiltIn && t.has(e.name)
    }
    function L({ configuredMarketplaceNames: e, marketplaces: t, query: n }) {
      return t.filter((t) => !!z(t, e) && I(n, [P(t), t.name, t.path ?? ""]))
    }
    function R(e) {
      return null != e && "object" == typeof e && !Array.isArray(e)
    }
  },
}
//# sourceMappingURL=376156.aa6906d79f.js.map
