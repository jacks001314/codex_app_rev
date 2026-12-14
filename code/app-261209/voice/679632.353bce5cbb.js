export const __rspack_esm_ids = [679632]
export const __webpack_modules__ = {
  MYUN(e, t, a) {
    var r = a("alUj")
    ;(a("AApV"),
      (t.A = (e) =>
        (0, r.jsx)("svg", {
          width: 21,
          height: 20,
          viewBox: "0 0 21 20",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, r.jsx)("path", {
            d: "M11.2878 9.46029L11.4421 9.49545L17.8913 11.43L18.0642 11.4974C18.8215 11.8649 18.8705 12.9544 18.1491 13.388L17.9821 13.4701L15.1872 14.5872L14.07 17.3822C13.7134 18.2734 12.4912 18.2756 12.0974 17.4642L12.03 17.2913L10.0954 10.8421C9.8634 10.0687 10.5245 9.34418 11.2878 9.46029ZM13.0984 16.2288L13.9929 13.9954L14.0388 13.8949C14.1579 13.6675 14.3549 13.4891 14.5954 13.3929L16.8288 12.4984L11.5007 10.9007L13.0984 16.2288ZM6.50362 12.9749C6.76326 12.7153 7.18434 12.7154 7.44405 12.9749C7.70375 13.2346 7.70375 13.6557 7.44405 13.9154L5.67648 15.6829C5.41678 15.9426 4.99574 15.9426 4.73605 15.6829C4.47652 15.4232 4.4764 15.0022 4.73605 14.7425L6.50362 12.9749ZM3.43722 7.3265L5.85226 7.97299L5.97823 8.02084C6.25482 8.1591 6.40594 8.47712 6.32296 8.78744C6.23981 9.09774 5.94995 9.298 5.64132 9.27963L5.50851 9.25814L3.09347 8.61068L2.96749 8.56283C2.6908 8.42452 2.53958 8.10666 2.62276 7.79623C2.70597 7.4859 2.99571 7.28652 3.3044 7.30502L3.43722 7.3265ZM15.447 4.05111C15.7051 3.88059 16.0556 3.90894 16.2829 4.13607C16.5426 4.39577 16.5426 4.8168 16.2829 5.0765L14.5153 6.84408C14.2556 7.10378 13.8346 7.10378 13.5749 6.84408C13.3154 6.58437 13.3153 6.16329 13.5749 5.90365L15.3425 4.13607L15.447 4.05111ZM8.3962 2.02279C8.75096 1.92773 9.1156 2.13874 9.21065 2.49349L9.85812 4.90853L9.8796 5.04135C9.89797 5.34998 9.69771 5.63984 9.38741 5.72299C9.07711 5.80592 8.75905 5.65484 8.62081 5.37826L8.57296 5.25228L7.92648 2.83724L7.90499 2.70443C7.8865 2.39577 8.08593 2.10603 8.3962 2.02279Z",
            fill: "currentColor",
          }),
        })))
  },
  QLhf(e, t, a) {
    var r = a("f4th"),
      l = a("kfGJ"),
      n = a("NF58")
    a.d(
      t,
      {},
      {
        p: async function ({ hostId: e, projectId: t, prompt: a, workspaceRoots: i }) {
          if (e === l.fI && null != t) {
            let e = await (0, r.q)({ projectId: t, prompt: a })
            if (null == e) throw Error("Unknown local project")
            return e
          }
          let s = await (0, n.fO)(i, { hostId: e, prompt: a })
          return e === l.fI || null == t || null == s.cwd
            ? s
            : { ...s, projectAssignment: { projectKind: "remote", projectId: t, hostId: e } }
        },
      },
    )
  },
  BqvN(e, t, a) {
    a.d(t, { x: () => ee, c: () => et })
    var r = a("niyd"),
      l = a("RqCy"),
      n = a("PGrW"),
      i = a("meUz"),
      s = a("VsZQ"),
      o = a("To5n"),
      c = a("ChYf"),
      d = a("SGsN"),
      u = a("fj7z"),
      m = a("kXFg"),
      p = a("X6Vn"),
      f = a("alUj"),
      g = a("V6y6"),
      h = a("fo2r"),
      x = a("fA1m"),
      v = a("AApV"),
      b = a("Uokk"),
      y = a("sT8g"),
      w = a("nDjx"),
      A = a("uNjk"),
      j = a("g2p6"),
      E = a("ygO2"),
      _ = a("fUne"),
      S = a("mUDD"),
      R = a("RNul"),
      N = a("F0xz"),
      C = a("wwME"),
      V = a("an0a"),
      k = a("OWtl"),
      I = a("RxZZ"),
      T = a("AWNZ"),
      O = a("ZEx5"),
      M = a("OMIV"),
      L = a("Z908"),
      P = a("ku2f"),
      U = a("CZ9G"),
      D = a("i663"),
      $ = a("RJ8K")
    let F = (0, x.h)()
    function z(e) {
      let t,
        a,
        l,
        n,
        i,
        o,
        c,
        d,
        u,
        m,
        p,
        x,
        w = (0, r.c)(42),
        {
          sourceComposerScope: j,
          entryPoint: E,
          initialStep: R,
          onClose: N,
          originPath: T,
          request: O,
          workHomePolicyAcceptance: M,
        } = e,
        P = void 0 === R ? 0 : R,
        U = (0, h.gh)(k.u),
        { hostId: D } = (0, V.K5)(),
        { platform: $ } = (0, C.V)(),
        z = "macOS" === $,
        Z = (0, h._U)(y.lN, D),
        G = (0, g.jE)(),
        [K, X] = (0, v.useState)(P),
        [q, Y] = (0, v.useState)(null),
        [J, Q] = (0, v.useState)(!1),
        ee = (0, v.useRef)(P >= 1),
        et = (0, v.useRef)(!0),
        ea = (0, s.A)()
      w[0] !== D || w[1] !== G || w[2] !== U
        ? ((t = async (e, t) => {
            let a = void 0 !== t && t
            ;(Y(e),
              Q(!1),
              await (async () => {
                try {
                  if (a && !(await (0, y.MX)({ scope: U, hostId: D, queryClient: G }))) return
                  ;(U.set(A.L, !0), await (0, I.gc)(U, F.screenContextEnabled, e))
                } catch {
                  Q(!0)
                }
              })().finally(() => {
                Y(null)
              }))
          }),
          (w[0] = D),
          (w[1] = G),
          (w[2] = U),
          (w[3] = t))
        : (t = w[3])
      let er = t
      w[4] !== z || w[5] !== er
        ? ((a = () => {
            z ? (X(1), ee.current || ((ee.current = !0), er(!0, !0))) : X(2)
          }),
          (w[4] = z),
          (w[5] = er),
          (w[6] = a))
        : (a = w[6])
      let el = a
      w[7] !== N
        ? ((l = () => {
            ;((et.current = !1), N())
          }),
          (w[7] = N),
          (w[8] = l))
        : (l = w[8])
      let en = l
      return (
        w[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = { "aria-describedby": void 0 }), (w[9] = n))
          : (n = w[9]),
        w[10] !== ea
          ? ((i = ea.formatMessage({ id: "realtimeVoice.onboarding.close", defaultMessage: "Close voice chat setup" })),
            (w[10] = ea),
            (w[11] = i))
          : (i = w[11]),
        w[12] !== en
          ? ((o = (e) => {
              e || en()
            }),
            (w[12] = en),
            (w[13] = o))
          : (o = w[13]),
        w[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, f.jsx)(_.L3, {
              className: "sr-only",
              children: (0, f.jsx)(b.A, { id: "realtimeVoice.onboarding.title", defaultMessage: "Set up voice chat" }),
            })),
            (w[14] = c))
          : (c = w[14]),
        w[15] !== el || w[16] !== E || w[17] !== K
          ? ((d =
              0 === K
                ? (0, f.jsx)(B, {
                    primaryAction: (0, f.jsx)(b.A, { id: "realtimeVoice.onboarding.next", defaultMessage: "Next" }),
                    onSubmit: el,
                    children: (0, f.jsx)(L.b, { entryPoint: E }),
                  })
                : null),
            (w[15] = el),
            (w[16] = E),
            (w[17] = K),
            (w[18] = d))
          : (d = w[18]),
        w[19] !== J || w[20] !== Z || w[21] !== q || w[22] !== er || w[23] !== K
          ? ((u =
              1 === K
                ? (0, f.jsx)(H, {
                    isAppshotAvailable: !0 === q || Z,
                    pendingEnabled: q,
                    updateError: J,
                    onBack: () => X(0),
                    onEnabledChange: (e) => {
                      er(e)
                    },
                    onNext: () => X(2),
                  })
                : null),
            (w[19] = J),
            (w[20] = Z),
            (w[21] = q),
            (w[22] = er),
            (w[23] = K),
            (w[24] = u))
          : (u = w[24]),
        w[25] !== z ||
        w[26] !== en ||
        w[27] !== E ||
        w[28] !== T ||
        w[29] !== O ||
        w[30] !== j ||
        w[31] !== K ||
        w[32] !== M
          ? ((m =
              2 === K
                ? (0, f.jsx)(W, {
                    onboarding: {
                      sourceComposerScope: j,
                      entryPoint: E,
                      originPath: T,
                      request: O,
                      workHomePolicyAcceptance: M,
                    },
                    isOpenRef: et,
                    onBack: () => X(+!!z),
                    onClose: en,
                  })
                : null),
            (w[25] = z),
            (w[26] = en),
            (w[27] = E),
            (w[28] = T),
            (w[29] = O),
            (w[30] = j),
            (w[31] = K),
            (w[32] = M),
            (w[33] = m))
          : (m = w[33]),
        w[34] !== u || w[35] !== m || w[36] !== d
          ? ((p = (0, f.jsxs)(S.R4, { className: "min-h-0 gap-5", size: "tall", children: [d, u, m] })),
            (w[34] = u),
            (w[35] = m),
            (w[36] = d),
            (w[37] = p))
          : (p = w[37]),
        w[38] !== p || w[39] !== i || w[40] !== o
          ? ((x = (0, f.jsxs)(_.lG, {
              open: !0,
              contentProps: n,
              dialogCloseLabel: i,
              contentClassName: "w-[min(480px,92vw)]",
              size: "feature",
              onOpenChange: o,
              children: [c, p],
            })),
            (w[38] = p),
            (w[39] = i),
            (w[40] = o),
            (w[41] = x))
          : (x = w[41]),
        x
      )
    }
    function H(e) {
      let t,
        a,
        l,
        n,
        i,
        s,
        o = (0, r.c)(15),
        { isAppshotAvailable: c, pendingEnabled: d, updateError: u, onBack: m, onEnabledChange: p, onNext: g } = e,
        h = (0, I.iK)(F.screenContextEnabled),
        x = c && (d ?? h)
      o[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, f.jsx)(b.A, { id: "realtimeVoice.onboarding.next", defaultMessage: "Next" })), (o[0] = t))
        : (t = o[0])
      let v = null != d
      ;(o[1] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = (0, f.jsx)("img", { alt: "", "aria-hidden": !0, className: "h-20 w-24 object-contain", src: w })),
          (o[1] = a))
        : (a = o[1]),
        o[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, f.jsx)("h1", {
              className: "heading-2xl font-normal tracking-tight text-default",
              children: (0, f.jsx)(b.A, {
                id: "realtimeVoice.onboarding.appshots.title",
                defaultMessage: "Bring your screen into the conversation",
              }),
            })),
            (o[2] = l))
          : (l = o[2]),
        o[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, f.jsxs)("div", {
              className: "flex flex-col gap-3",
              children: [
                l,
                (0, f.jsx)("p", {
                  className: "text-base leading-6 text-secondary",
                  children: (0, f.jsx)(b.A, {
                    id: "realtimeVoice.onboarding.appshots.description",
                    defaultMessage:
                      "Appshots let ChatGPT use the active window\u2019s image and text when you ask about what\u2019s on screen",
                  }),
                }),
              ],
            })),
            (o[3] = n))
          : (n = o[3]))
      let y = null != d
      return (
        o[4] !== x || o[5] !== c || o[6] !== p || o[7] !== y || o[8] !== u
          ? ((i = (0, f.jsxs)("div", {
              className: "mx-auto flex w-full max-w-xl flex-col items-center gap-8 text-center",
              children: [
                a,
                n,
                (0, f.jsx)(Z, { enabled: x, isAppshotAvailable: c, isSaving: y, updateError: u, onEnabledChange: p }),
              ],
            })),
            (o[4] = x),
            (o[5] = c),
            (o[6] = p),
            (o[7] = y),
            (o[8] = u),
            (o[9] = i))
          : (i = o[9]),
        o[10] !== m || o[11] !== g || o[12] !== v || o[13] !== i
          ? ((s = (0, f.jsx)(B, { backAction: m, primaryAction: t, primaryDisabled: v, onSubmit: g, children: i })),
            (o[10] = m),
            (o[11] = g),
            (o[12] = v),
            (o[13] = i),
            (o[14] = s))
          : (s = o[14]),
        s
      )
    }
    function Z(e) {
      let t,
        a,
        l,
        n,
        i,
        o,
        c,
        d,
        u = (0, r.c)(20),
        { enabled: m, isAppshotAvailable: p, isSaving: g, updateError: h, onEnabledChange: x } = e,
        v = (0, s.A)()
      ;(u[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, f.jsx)(b.A, {
            id: "realtimeVoice.onboarding.appshots.toggleLabel",
            defaultMessage: "Use Appshots",
          })),
          (a = (0, f.jsx)(b.A, {
            id: "realtimeVoice.onboarding.appshots.toggleDescription",
            defaultMessage: "You can turn this off anytime in Settings",
          })),
          (u[0] = t),
          (u[1] = a))
        : ((t = u[0]), (a = u[1])),
        u[2] !== g
          ? ((l = g
              ? (0, f.jsxs)("span", {
                  className: "inline-flex",
                  role: "status",
                  children: [
                    (0, f.jsx)(R.y, { className: "icon-xs text-secondary" }),
                    (0, f.jsx)("span", {
                      className: "sr-only",
                      children: (0, f.jsx)(b.A, {
                        id: "realtimeVoice.onboarding.appshots.saving",
                        defaultMessage: "Saving Appshots preference",
                      }),
                    }),
                  ],
                })
              : null),
            (u[2] = g),
            (u[3] = l))
          : (l = u[3]),
        u[4] !== v
          ? ((n = v.formatMessage({
              id: "realtimeVoice.onboarding.appshots.toggleAriaLabel",
              defaultMessage: "Use Appshots",
            })),
            (u[4] = v),
            (u[5] = n))
          : (n = u[5]))
      let y = !p || g
      return (
        u[6] !== m || u[7] !== x || u[8] !== n || u[9] !== y
          ? ((i = (0, f.jsx)(N.l, { ariaLabel: n, checked: m, disabled: y, onChange: x })),
            (u[6] = m),
            (u[7] = x),
            (u[8] = n),
            (u[9] = y),
            (u[10] = i))
          : (i = u[10]),
        u[11] !== l || u[12] !== i
          ? ((o = (0, f.jsx)(T.ic, {
              label: t,
              description: a,
              control: (0, f.jsxs)("div", { className: "flex items-center gap-2", children: [l, i] }),
            })),
            (u[11] = l),
            (u[12] = i),
            (u[13] = o))
          : (o = u[13]),
        u[14] !== p || u[15] !== h
          ? ((c =
              h || !p
                ? (0, f.jsx)("div", {
                    className: "border-t border-default px-4 py-3",
                    children: h
                      ? (0, f.jsx)("p", {
                          role: "alert",
                          className: "text-sm text-danger",
                          children: (0, f.jsx)(b.A, {
                            id: "realtimeVoice.onboarding.appshots.error",
                            defaultMessage: "Appshots couldn\u2019t be updated",
                          }),
                        })
                      : (0, f.jsx)("p", {
                          className: "text-sm text-tertiary",
                          children: (0, f.jsx)(b.A, {
                            id: "realtimeVoice.onboarding.appshots.unavailable",
                            defaultMessage: "Appshots aren\u2019t available on this device",
                          }),
                        }),
                  })
                : null),
            (u[14] = p),
            (u[15] = h),
            (u[16] = c))
          : (c = u[16]),
        u[17] !== o || u[18] !== c
          ? ((d = (0, f.jsxs)(O.t, { className: "w-full max-w-md text-start", children: [o, c] })),
            (u[17] = o),
            (u[18] = c),
            (u[19] = d))
          : (d = u[19]),
        d
      )
    }
    function W(e) {
      let t,
        a,
        l = (0, r.c)(20),
        { onboarding: n, isOpenRef: i, onBack: s, onClose: o } = e,
        { data: c, error: d, refetch: u } = (0, h.Ul)(U.z),
        m = null != d || c?.voices.length === 0
      l[0] !== c ? ((t = c?.voices.find((e) => e.slug === c.effectiveVoiceSlug)), (l[0] = c), (l[1] = t)) : (t = l[1])
      let p = t
      if (null == c || null == p) {
        let e, t, a, r
        l[2] !== m
          ? ((e = m
              ? (0, f.jsx)(b.A, { id: "settings.general.realtimeVoice.retry", defaultMessage: "Retry" })
              : (0, f.jsx)(b.A, { id: "settings.general.realtimeVoice.loading", defaultMessage: "Loading\u2026" })),
            (l[2] = m),
            (l[3] = e))
          : (e = l[3])
        let n = !m
        return (
          l[4] !== m || l[5] !== u
            ? ((t = () => {
                m && u()
              }),
              (l[4] = m),
              (l[5] = u),
              (l[6] = t))
            : (t = l[6]),
          l[7] === Symbol.for("react.memo_cache_sentinel") ? ((a = (0, f.jsx)(X, {})), (l[7] = a)) : (a = l[7]),
          l[8] !== s || l[9] !== e || l[10] !== n || l[11] !== t
            ? ((r = (0, f.jsx)(B, { backAction: s, primaryAction: e, primaryDisabled: n, onSubmit: t, children: a })),
              (l[8] = s),
              (l[9] = e),
              (l[10] = n),
              (l[11] = t),
              (l[12] = r))
            : (r = l[12]),
          r
        )
      }
      return (
        l[13] !== p || l[14] !== i || l[15] !== s || l[16] !== o || l[17] !== n || l[18] !== c
          ? ((a = (0, f.jsx)(
              G,
              { initialVoice: p, onboarding: n, isOpenRef: i, voiceCatalog: c, onBack: s, onClose: o },
              p.slug,
            )),
            (l[13] = p),
            (l[14] = i),
            (l[15] = s),
            (l[16] = o),
            (l[17] = n),
            (l[18] = c),
            (l[19] = a))
          : (a = l[19]),
        a
      )
    }
    function G(e) {
      let t,
        a,
        l,
        n,
        i,
        s,
        o,
        c,
        d,
        u = (0, r.c)(30),
        { initialVoice: p, onboarding: g, isOpenRef: x, onBack: y, onClose: w, voiceCatalog: A } = e,
        E = (0, h.gh)(k.u)
      u[0] !== E ? ((t = () => E.get(j.Sk)), (u[0] = E), (u[1] = t)) : (t = u[1])
      let [_] = (0, v.useState)(t),
        S = (0, h._U)(M.JW, "2182392068"),
        [R, N] = (0, v.useState)(p.slug),
        [C, V] = (0, v.useState)(!1),
        [I, T] = (0, v.useState)(!1)
      u[2] !== _ || u[3] !== p.slug || u[4] !== x || u[5] !== w || u[6] !== g || u[7] !== E || u[8] !== R
        ? ((a = async () => {
            ;(V(!0), T(!1))
            try {
              R !== p.slug && (await (0, P.H$)(E, R, _))
            } catch {
              x.current && (T(!0), V(!1))
              return
            }
            x.current &&
              (w(),
              await (0, m.eE)(E, g.sourceComposerScope, g.request, g.originPath, g.workHomePolicyAcceptance).catch(K))
          }),
          (u[2] = _),
          (u[3] = p.slug),
          (u[4] = x),
          (u[5] = w),
          (u[6] = g),
          (u[7] = E),
          (u[8] = R),
          (u[9] = a))
        : (a = u[9])
      let O = a
      return (
        u[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, f.jsx)(b.A, { id: "realtimeVoice.onboarding.start", defaultMessage: "Start voice chat" })),
            (u[10] = l))
          : (l = u[10]),
        u[11] !== O ? ((n = () => void O()), (u[11] = O), (u[12] = n)) : (n = u[12]),
        u[13] === Symbol.for("react.memo_cache_sentinel") ? ((i = (0, f.jsx)(X, {})), (u[13] = i)) : (i = u[13]),
        u[14] !== p || u[15] !== S || u[16] !== C || u[17] !== A.voices || u[18] !== R
          ? ((s = S
              ? (0, f.jsx)(D.S, {
                  className: "mt-5 max-h-80 w-full text-start",
                  disabled: C,
                  previewEnabled: !C,
                  preserveSelectionOnRefresh: !0,
                  promoteSelectedGroup: !0,
                  value: R,
                  voices: A.voices,
                  onVoiceChange: (e) => N(e),
                })
              : (0, f.jsx)($.I, {
                  initialVoice: A.voices.find((e) => e.slug === R) ?? p,
                  voices: A.voices,
                  onVoiceChange: (e) => N(e),
                })),
            (u[14] = p),
            (u[15] = S),
            (u[16] = C),
            (u[17] = A.voices),
            (u[18] = R),
            (u[19] = s))
          : (s = u[19]),
        u[20] !== I
          ? ((o = I
              ? (0, f.jsx)("p", {
                  role: "alert",
                  className: "mt-2 text-sm text-danger",
                  children: (0, f.jsx)(b.A, {
                    id: "settings.general.realtimeVoice.saveError",
                    defaultMessage: "Unable to save voice",
                  }),
                })
              : null),
            (u[20] = I),
            (u[21] = o))
          : (o = u[21]),
        u[22] !== s || u[23] !== o
          ? ((c = (0, f.jsxs)("div", {
              className: "mx-auto flex w-full max-w-xl flex-col items-center text-center",
              children: [i, s, o],
            })),
            (u[22] = s),
            (u[23] = o),
            (u[24] = c))
          : (c = u[24]),
        u[25] !== C || u[26] !== y || u[27] !== n || u[28] !== c
          ? ((d = (0, f.jsx)(B, { backAction: y, primaryAction: l, primaryLoading: C, onSubmit: n, children: c })),
            (u[25] = C),
            (u[26] = y),
            (u[27] = n),
            (u[28] = c),
            (u[29] = d))
          : (d = u[29]),
        d
      )
    }
    function K() {}
    function X() {
      let e,
        t,
        a = (0, r.c)(2)
      return (
        a[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, f.jsx)("h1", {
              className: "heading-lg font-normal tracking-tight text-default",
              children: (0, f.jsx)(b.A, {
                id: "realtimeVoice.onboarding.voice.title",
                defaultMessage: "Choose your voice",
              }),
            })),
            (a[0] = e))
          : (e = a[0]),
        a[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, f.jsxs)("div", {
              className: "flex flex-col gap-2 text-center",
              children: [
                e,
                (0, f.jsx)("p", {
                  className: "text-base leading-6 text-secondary",
                  children: (0, f.jsx)(b.A, {
                    id: "realtimeVoice.onboarding.voice.description",
                    defaultMessage: "You can change this anytime in Settings",
                  }),
                }),
              ],
            })),
            (a[1] = t))
          : (t = a[1]),
        t
      )
    }
    function B(e) {
      let t,
        a,
        l,
        n,
        i,
        s,
        o = (0, r.c)(18),
        { backAction: c, children: d, onSubmit: u, primaryAction: m, primaryDisabled: p, primaryLoading: g } = e,
        h = void 0 !== p && p,
        x = void 0 !== g && g
      o[0] !== u
        ? ((t = (e) => {
            ;(e.preventDefault(), u())
          }),
          (o[0] = u),
          (o[1] = t))
        : (t = o[1])
      let v = t
      return (
        o[2] !== d
          ? ((a = (0, f.jsx)("div", {
              className: "flex min-h-0 flex-1 items-center justify-center overflow-y-auto",
              children: d,
            })),
            (o[2] = d),
            (o[3] = a))
          : (a = o[3]),
        o[4] !== c || o[5] !== x
          ? ((l =
              null == c
                ? (0, f.jsx)("span", {})
                : (0, f.jsx)(E.$, {
                    color: "secondary",
                    disabled: x,
                    onClick: c,
                    type: "button",
                    children: (0, f.jsx)(b.A, { id: "realtimeVoice.onboarding.back", defaultMessage: "Back" }),
                  })),
            (o[4] = c),
            (o[5] = x),
            (o[6] = l))
          : (l = o[6]),
        o[7] !== m || o[8] !== h || o[9] !== x
          ? ((n = (0, f.jsx)(E.$, { color: "primary", disabled: h, loading: x, type: "submit", children: m })),
            (o[7] = m),
            (o[8] = h),
            (o[9] = x),
            (o[10] = n))
          : (n = o[10]),
        o[11] !== l || o[12] !== n
          ? ((i = (0, f.jsxs)(S.Es, { className: "justify-between", expandSingleButton: !1, children: [l, n] })),
            (o[11] = l),
            (o[12] = n),
            (o[13] = i))
          : (i = o[13]),
        o[14] !== v || o[15] !== a || o[16] !== i
          ? ((s = (0, f.jsxs)("form", {
              className: "flex min-h-0 flex-1 flex-col gap-5",
              onSubmit: v,
              children: [a, i],
            })),
            (o[14] = v),
            (o[15] = a),
            (o[16] = i),
            (o[17] = s))
          : (s = o[17]),
        s
      )
    }
    var q = a("OTgW"),
      Y = a("Nc5R"),
      J = a("WFY2"),
      Q = a("HK0a")
    async function ee({
      scope: e,
      activeCollaborationMode: t,
      activateRealtimeConversation: a,
      agentMode: r,
      currentLocalExecutionCwd: l,
      intent: n,
      memoryPreferences: i,
      onStartError: s,
      permissionProfileId: o,
      pageCompanion: c,
      projectId: d,
      serviceTier: u,
      shouldSendPermissionOverrides: m,
      startupAnalytics: p,
      treatment: f,
      workspaceRootsForLocalExecution: g,
    }) {
      try {
        await (0, Y.Kq)(
          n,
          {
            scope: e,
            startupAnalytics: p,
            activeCollaborationMode: t,
            agentMode: r,
            currentLocalExecutionCwd: l,
            existingThreadVoiceEnabled: f.existingThreadVoiceEnabled,
            memoryPreferences: i,
            permissionProfileId: o,
            pageCompanion: c,
            projectId: d,
            newThreadBaseInstructions: f.newThread.baseInstructions,
            newThreadDeveloperInstructions: c?.developerInstructions ?? f.newThread.developerInstructions,
            realtimeVoiceDynamicTools: f.dynamicTools,
            realtimeVoiceToolsDeveloperInstructions: f.newThread.voiceToolsDeveloperInstructions,
            serviceTier: u,
            shouldSendPermissionOverrides: m,
            workspaceRootsForLocalExecution: g,
          },
          async ({ locator: e, memoryPreferencesToInitialize: t }) => a(e.conversationId, t),
        )
      } catch (e) {
        throw (
          J.v.error("Error starting realtime voice", {
            safe: { ...p?.getErrorDetails(e), realtimeSessionId: p?.sessionId },
            sensitive: { error: e },
          }),
          s(e),
          e
        )
      }
    }
    function et(e, t, a, f, g, h, x) {
      let v,
        b,
        y,
        w = (0, r.c)(15),
        A = void 0 === f ? null : f,
        j = (0, l.gh)(k.u),
        E = (0, s.A)(),
        _ = (0, o.zy)()
      w[0] === Symbol.for("react.memo_cache_sentinel") ? ((v = { name: "voice.realtime" }), (w[0] = v)) : (v = w[0])
      let { isCapable: S } = (0, n.L7)((0, l.WT)(c.G, v))
      if (!S) return
      w[1] !== E || w[2] !== j
        ? ((b = (e) => {
            j.get(d.Id).danger(
              (0, i.Rt_)(e) ||
                E.formatMessage({
                  id: "composer.realtime.createThreadError",
                  defaultMessage: "Unable to start voice chat",
                }),
              { errorAnalytics: { toastId: "composer.realtime.createThreadError" } },
            )
          }),
          (w[1] = E),
          (w[2] = j),
          (w[3] = b))
        : (b = w[3])
      let R = b
      return (
        w[4] !== a ||
        w[5] !== t ||
        w[6] !== g ||
        w[7] !== x ||
        w[8] !== _ ||
        w[9] !== h ||
        w[10] !== A?.projectId ||
        w[11] !== j ||
        w[12] !== R ||
        w[13] !== e
          ? ((y = async () => {
              var r
              let l
              if ((x ?? "work" === t) && null == h) {
                let e = (0, Q.e3)(j)
                if (null == e) return
                l = e
              }
              let n = j.get(u.bz),
                i = {
                  activeCollaborationMode: a,
                  pageCompanion: h,
                  hostId: g,
                  projectId: null == g ? A?.projectId : void 0,
                  memoryPreferences: n ?? void 0,
                  productExperience: "chatgpt" === t ? "chat" : t,
                  source: "composer_button_new_thread",
                },
                s = `${_.pathname}${_.search}`
              if (
                ((r = {
                  sourceComposerScope: e,
                  entryPoint: "work" === t ? "chatgpt" : t,
                  originPath: s,
                  request: i,
                  workHomePolicyAcceptance: l,
                }),
                j.get(q.Yl) || (j.set(q.Yl, !0), (0, p.qf)(j, z, r), 0))
              )
                try {
                  await (0, m.eE)(j, e, i, s, l)
                } catch (e) {
                  j.get(m.RJ)?.phase !== "failed" && R(e)
                }
            }),
            (w[4] = a),
            (w[5] = t),
            (w[6] = g),
            (w[7] = x),
            (w[8] = _),
            (w[9] = h),
            (w[10] = A?.projectId),
            (w[11] = j),
            (w[12] = R),
            (w[13] = e),
            (w[14] = y))
          : (y = w[14]),
        y
      )
    }
  },
  KUNU(e, t, a) {
    var r = a("alUj"),
      l = a("niyd"),
      n = a("on57"),
      i = a("AApV"),
      s = a("tsSe"),
      o = a("IlRO")
    a.d(
      t,
      {},
      {
        P: function (e) {
          let t,
            c,
            d,
            u,
            m,
            p,
            f,
            g,
            h,
            x,
            v,
            b,
            y,
            w,
            A,
            j,
            E,
            _,
            S,
            R,
            N = (0, l.c)(73),
            {
              className: C,
              glowEnabled: V,
              onDraw: k,
              onRenderError: I,
              onStateSample: T,
              paletteIndex: O,
              placement: M,
              presentation: L,
              presentationAnchorRef: P,
              phase: U,
              previewAudioLevel: D,
              previewTimeMs: $,
              subscribeToAudio: F,
              voiceActivity: z,
            } = e,
            H = void 0 === V || V,
            Z = void 0 === O ? 0 : O,
            W = void 0 === L ? "overlay" : L,
            G = void 0 === D ? 0 : D,
            K = void 0 === F ? s.NY : F,
            [X, B] = (0, i.useState)(!1),
            q = (0, i.useRef)(null),
            Y = (0, i.useRef)(null),
            J = (0, i.useRef)(null),
            Q = (0, i.useRef)(null)
          ;(N[0] !== $ ? ("live" !== $ && (t = $), (N[0] = $), (N[1] = t)) : (t = N[1]),
            N[2] !== Z || N[3] !== U || N[4] !== G || N[5] !== t || N[6] !== z
              ? ((c = { paletteIndex: Z, phase: U, previewAudioLevel: G, previewTimeMs: t, voiceActivity: z }),
                (N[2] = Z),
                (N[3] = U),
                (N[4] = G),
                (N[5] = t),
                (N[6] = z),
                (N[7] = c))
              : (c = N[7]))
          let ee = (0, i.useRef)(c)
          N[8] !== k || N[9] !== W || N[10] !== G || N[11] !== t
            ? ((d = (e) => {
                "preview" === W || null != t || G > 0 || k?.(e)
              }),
              (N[8] = k),
              (N[9] = W),
              (N[10] = G),
              (N[11] = t),
              (N[12] = d))
            : (d = N[12])
          let et = (0, i.useEffectEvent)(d)
          N[13] !== T || N[14] !== W || N[15] !== G || N[16] !== t
            ? ((u = (e) => {
                "preview" !== W && null == t && 0 === G && T?.(e)
              }),
              (N[13] = T),
              (N[14] = W),
              (N[15] = G),
              (N[16] = t),
              (N[17] = u))
            : (u = N[17])
          let ea = (0, i.useEffectEvent)(u)
          N[18] !== I
            ? ((m = () => {
                ;(B(!0), I?.())
              }),
              (N[18] = I),
              (N[19] = m))
            : (m = N[19])
          let er = (0, i.useEffectEvent)(m)
          N[20] !== M || N[21] !== P
            ? ((p = (e) => {
                ;((Y.current = e), (null == e || e.dataset.avatarOverlayPlacement === M) && P?.(e, e?.parentElement))
              }),
              (N[20] = M),
              (N[21] = P),
              (N[22] = p))
            : (p = N[22])
          let el = p
          ;(N[23] !== et || N[24] !== er || N[25] !== ea || N[26] !== X || !1 !== N[27] || N[28] !== W
            ? ((f = () => {
                if (X) return
                let e = Y.current,
                  t = J.current,
                  r = e?.parentElement
                if (null == e || null == t || null == r) return
                let l = !1,
                  n = null,
                  i = null,
                  s = () => {
                    let a = String(Math.max(1, Math.floor(Math.min(e.clientWidth, e.clientHeight)))) + "px"
                    ;(t.style.width !== a || t.style.height !== a) && ((t.style.width = a), (t.style.height = a))
                  }
                return (
                  s(),
                  "u" > typeof ResizeObserver && (i = new ResizeObserver(s)).observe(e),
                  (async () => (await a.e(317638).then(() => a("HNEj"))).HorizonVoiceOrbController)()
                    .then((e) => {
                      var a, n
                      let i, s
                      return l
                        ? null
                        : e.create(t, {
                            displayScale:
                              ((a = r),
                              (n = t),
                              (i = Math.max(1, Math.min(a.clientWidth, a.clientHeight))),
                              (s = Math.max(1, Math.min(n.clientWidth || i + 40, n.clientHeight || i + 40))),
                              Math.min(1, i / s)),
                            onDraw: (e) => {
                              l || et(e)
                            },
                            onRenderError: () => {
                              l || er()
                            },
                            onStateSample: void 0,
                            presentation: W,
                          })
                    })
                    .then((e) => {
                      l
                        ? e?.dispose()
                        : null != e && ((n = e), (q.current = e), e.setAudioLevels(Q.current), e.setInputs(ee.current))
                    })
                    .catch(() => {
                      l || er()
                    }),
                  () => {
                    ;((l = !0), i?.disconnect(), n?.dispose(), (q.current = null))
                  }
                )
              }),
              (N[23] = et),
              (N[24] = er),
              (N[25] = ea),
              (N[26] = X),
              (N[27] = !1),
              (N[28] = W),
              (N[29] = f))
            : (f = N[29]),
            N[30] !== X || !1 !== N[31] || N[32] !== W
              ? ((g = [X, !1, W]), (N[30] = X), (N[31] = !1), (N[32] = W), (N[33] = g))
              : (g = N[33]),
            (0, i.useLayoutEffect)(f, g),
            N[34] !== Z || N[35] !== U || N[36] !== G || N[37] !== t || N[38] !== z
              ? ((h = () => {
                  let e = { paletteIndex: Z, phase: U, previewAudioLevel: G, previewTimeMs: t, voiceActivity: z }
                  ;((ee.current = e), q.current?.setInputs(e))
                }),
                (N[34] = Z),
                (N[35] = U),
                (N[36] = G),
                (N[37] = t),
                (N[38] = z),
                (N[39] = h))
              : (h = N[39]),
            N[40] !== Z || N[41] !== U || N[42] !== G || N[43] !== t || N[44] !== z
              ? ((x = [Z, U, G, t, z]), (N[40] = Z), (N[41] = U), (N[42] = G), (N[43] = t), (N[44] = z), (N[45] = x))
              : (x = N[45]),
            (0, i.useEffect)(h, x))
          let en = !X && "inactive" !== U
          ;(N[46] !== en || N[47] !== K
            ? ((v = () => {
                if (!en) {
                  ;((Q.current = null), q.current?.setAudioLevels(null))
                  return
                }
                return K((e) => {
                  ;((Q.current = e), q.current?.setAudioLevels(e))
                })
              }),
              (b = [en, K]),
              (N[46] = en),
              (N[47] = K),
              (N[48] = v),
              (N[49] = b))
            : ((v = N[48]), (b = N[49])),
            (0, i.useEffect)(v, b),
            N[50] !== M
              ? ((y = (0, n.A)(
                  "pointer-events-none absolute block h-[calc(100%+40px)] w-[calc(100%+40px)] max-w-none",
                  "center" === M
                    ? "-top-5 -left-5"
                    : [M.endsWith("end") ? "right-0" : "left-0", M.startsWith("top") ? "bottom-0" : "top-0"],
                )),
                (N[50] = M),
                (N[51] = y))
              : (y = N[51]))
          let ei = y
          N[52] !== X || N[53] !== Z
            ? ((w = X ? (0, o.V)(Z) : null), (N[52] = X), (N[53] = Z), (N[54] = w))
            : (w = N[54])
          let es = w
          ;(N[55] !== H || N[56] !== Z
            ? ((A = H ? `drop-shadow(0 0 4px color-mix(in srgb, ${(0, o.P)(Z)} 55%, transparent))` : void 0),
              (N[55] = H),
              (N[56] = Z),
              (N[57] = A))
            : (A = N[57]),
            N[58] !== A ? ((j = { filter: A }), (N[58] = A), (N[59] = j)) : (j = N[59]))
          let eo = j
          return (
            N[60] !== C
              ? ((E = (0, n.A)("codex-avatar-root relative h-full w-full", C)), (N[60] = C), (N[61] = E))
              : (E = N[61]),
            N[62] !== eo || N[63] !== es
              ? ((_ =
                  null != es
                    ? (0, r.jsx)("div", {
                        className:
                          "absolute top-1/2 left-1/2 size-[50px] max-h-[calc(100%-40px)] max-w-[calc(100%-40px)] -translate-x-1/2 -translate-y-1/2 rounded-full",
                        "data-testid": "voice-static-orb",
                        style: {
                          background: `linear-gradient(155deg, ${es.fallbackColors[0]}, ${es.fallbackColors[1]} 46%, ${es.fallbackColors[2]})`,
                        },
                      })
                    : (0, r.jsx)("canvas", {
                        ref: J,
                        className:
                          "pointer-events-none absolute top-1/2 left-1/2 block max-w-none -translate-x-1/2 -translate-y-1/2",
                        style: eo,
                      })),
                (N[62] = eo),
                (N[63] = es),
                (N[64] = _))
              : (_ = N[64]),
            N[65] !== ei || N[66] !== M || N[67] !== el || N[68] !== _
              ? ((S = (0, r.jsx)("div", { ref: el, className: ei, "data-avatar-overlay-placement": M, children: _ })),
                (N[65] = ei),
                (N[66] = M),
                (N[67] = el),
                (N[68] = _),
                (N[69] = S))
              : (S = N[69]),
            N[70] !== E || N[71] !== S
              ? ((R = (0, r.jsx)("div", {
                  "aria-hidden": "true",
                  className: E,
                  "data-avatar-mascot": "true",
                  "data-chromatic": "ignore",
                  "data-realtime-voice-orb": !0,
                  "data-testid": "avatar-overlay-voice-orb",
                  children: S,
                })),
                (N[70] = E),
                (N[71] = S),
                (N[72] = R))
              : (R = N[72]),
            R
          )
        },
      },
    )
  },
  IlRO(e, t, a) {
    var r = a("jtJ9")
    let l = [r.l.blue, r.l.blue, r.l.green, r.l.yellow, r.l.pink, r.l.orange, r.l.purple, r.l.black],
      n = new Map()
    function i(e) {
      return l[e] ?? r.l.blue
    }
    a.d(
      t,
      {},
      {
        P: i,
        V: function (e) {
          let t,
            a,
            r,
            l,
            s,
            o,
            c,
            d = i(e),
            u = n.get(d)
          if (null != u) return u
          let m =
            ((t = getComputedStyle(document.documentElement)
              .getPropertyValue(d.slice(4, -1))
              .trim()
              .replace(/^#([\da-f])([\da-f])([\da-f])$/i, "#$1$1$2$2$3$3")),
            (r = (a = [1, 3, 5].map((e) => parseInt(t.slice(e, e + 2), 16))).map((e) => e / 255)),
            (s = (l = a.every((e) => 0 === e) ? [0.08, 0.08, 0.08] : r).map((e) => Math.max(0, e + 0.9465623 - 1))),
            (o = l.map((e) => {
              let t = e <= 0.25 ? ((16 * e - 12) * e + 4) * e : Math.sqrt(e)
              return e + 0.79764306 * (t - e)
            })),
            (c = l.map((e) => 1 - (1 - e) * (1 - 0.63704175))),
            {
              accentColor: [...r, 1],
              fallbackColors: [
                `rgb(${s.map((e) => 255 * e).join(" ")})`,
                `rgb(${o.map((e) => 255 * e).join(" ")} / 98%)`,
                `rgb(${c.map((e) => 255 * e).join(" ")} / 98%)`,
              ],
            })
          return (n.set(d, m), m)
        },
      },
    )
  },
  Z908(e, t, a) {
    var r = a("alUj"),
      l = a("niyd"),
      n = a("Uokk"),
      i = a("hrUf"),
      s = a("MYUN"),
      o = a("ydnc")
    a.d(
      t,
      {},
      {
        b: function (e) {
          let t,
            a,
            c,
            d,
            u,
            m,
            p,
            f,
            g = (0, l.c)(14),
            { entryPoint: h } = e
          return (
            g[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, r.jsx)("h1", {
                  className: "heading-2xl font-normal tracking-tight text-default",
                  children: (0, r.jsx)(n.A, { id: "realtimeVoice.nux.title", defaultMessage: "Meet ChatGPT Voice" }),
                })),
                (g[0] = t))
              : (t = g[0]),
            g[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((a = (0, r.jsxs)("div", {
                  className: "flex items-center gap-2 text-base font-medium text-default",
                  children: [
                    (0, r.jsx)(o.A, { "aria-hidden": !0, className: "icon-sm text-chart-purple" }),
                    (0, r.jsx)(n.A, { id: "realtimeVoice.nux.projects.title", defaultMessage: "Work across projects" }),
                  ],
                })),
                (g[1] = a))
              : (a = g[1]),
            g[2] !== h
              ? ((c = (0, r.jsxs)("div", {
                  className: "flex flex-col items-center gap-2 px-4",
                  children: [
                    a,
                    (0, r.jsx)("p", {
                      className: "max-w-md text-base leading-6 text-secondary",
                      children:
                        "chatgpt" === h
                          ? (0, r.jsx)(n.A, {
                              id: "realtimeVoice.nux.projects.description.chatgpt",
                              defaultMessage:
                                "Turn ideas into action, keep work moving, and pick up where you left off\u2014without micromanaging",
                            })
                          : (0, r.jsx)(n.A, {
                              id: "realtimeVoice.nux.projects.description",
                              defaultMessage:
                                "Start new tasks, coordinate work in progress, and pick up where you left off\u2014without micromanaging",
                            }),
                    }),
                  ],
                })),
                (g[2] = h),
                (g[3] = c))
              : (c = g[3]),
            g[4] === Symbol.for("react.memo_cache_sentinel")
              ? ((d = (0, r.jsxs)("div", {
                  className: "flex items-center gap-2 text-base font-medium text-default",
                  children: [
                    (0, r.jsx)(s.A, { "aria-hidden": !0, className: "icon-sm text-chart-purple" }),
                    (0, r.jsx)(n.A, {
                      id: "realtimeVoice.nux.desktop.title",
                      defaultMessage: "Work across your desktop",
                    }),
                  ],
                })),
                (g[4] = d))
              : (d = g[4]),
            g[5] !== h
              ? ((u = (0, r.jsxs)("div", {
                  className: "flex flex-col items-center gap-2 px-4",
                  children: [
                    d,
                    (0, r.jsx)("p", {
                      className: "max-w-md text-base leading-6 text-secondary",
                      children:
                        "chatgpt" === h
                          ? (0, r.jsx)(n.A, {
                              id: "realtimeVoice.nux.desktop.description.chatgpt",
                              defaultMessage:
                                "Bring together your files, apps, and connected tools\u2014from Slack and Notion to the documents you use every day",
                            })
                          : (0, r.jsx)(n.A, {
                              id: "realtimeVoice.nux.desktop.description",
                              defaultMessage:
                                "Use your files, apps, and connected tools\u2014from Slack and GitHub to Notion and beyond",
                            }),
                    }),
                  ],
                })),
                (g[5] = h),
                (g[6] = u))
              : (u = g[6]),
            g[7] === Symbol.for("react.memo_cache_sentinel")
              ? ((m = (0, r.jsxs)("div", {
                  className: "flex items-center gap-2 text-base font-medium text-default",
                  children: [
                    (0, r.jsx)(i.A, { "aria-hidden": !0, className: "icon-sm text-chart-purple" }),
                    (0, r.jsx)(n.A, {
                      id: "realtimeVoice.nux.learn.title",
                      defaultMessage: "Explore, plan, and learn",
                    }),
                  ],
                })),
                (g[7] = m))
              : (m = g[7]),
            g[8] !== h
              ? ((p = (0, r.jsxs)("div", {
                  className: "flex flex-col items-center gap-2 px-4",
                  children: [
                    m,
                    (0, r.jsx)("p", {
                      className: "max-w-md text-base leading-6 text-secondary",
                      children:
                        "chatgpt" === h
                          ? (0, r.jsx)(n.A, {
                              id: "realtimeVoice.nux.learn.description.chatgpt",
                              defaultMessage:
                                "Brainstorm ideas, prepare for a big meeting, or learn something new through natural back-and-forth",
                            })
                          : (0, r.jsx)(n.A, {
                              id: "realtimeVoice.nux.learn.description",
                              defaultMessage:
                                "Talk through a PR, ask questions about a codebase, or learn a new topic through natural back-and-forth",
                            }),
                    }),
                  ],
                })),
                (g[8] = h),
                (g[9] = p))
              : (p = g[9]),
            g[10] !== c || g[11] !== u || g[12] !== p
              ? ((f = (0, r.jsxs)("div", {
                  className: "mx-auto flex w-full max-w-xl flex-col items-center gap-8 pt-4 text-center",
                  children: [
                    t,
                    (0, r.jsxs)("div", { className: "flex w-full max-w-lg flex-col gap-8", children: [c, u, p] }),
                  ],
                })),
                (g[10] = c),
                (g[11] = u),
                (g[12] = p),
                (g[13] = f))
              : (f = g[13]),
            f
          )
        },
      },
    )
  },
  i663(e, t, a) {
    var r = a("alUj"),
      l = a("niyd"),
      n = a("on57"),
      i = a("AApV"),
      s = a("Uokk"),
      o = a("AWNZ"),
      c = a("ZEx5")
    function d(e) {
      return "" !== e
    }
    a.d(
      t,
      {},
      {
        S: function (e) {
          let t,
            a,
            u,
            m,
            p,
            f,
            g,
            h,
            x,
            v,
            b,
            y,
            w,
            A = (0, l.c)(39),
            {
              className: j,
              autoFocusSelectedVoice: E,
              disabled: _,
              onPreviewPlaybackChange: S,
              onVoiceChange: R,
              playPreviewOnInitialRender: N,
              previewEnabled: C,
              preserveSelectionOnRefresh: V,
              promoteSelectedGroup: k,
              value: I,
              voices: T,
            } = e,
            O = void 0 !== E && E,
            M = void 0 !== N && N,
            L = void 0 !== V && V,
            P = (0, i.useId)(),
            U = (0, i.useRef)(null),
            D = (0, i.useRef)(0),
            [$, F] = (0, i.useState)(!1),
            [z] = (0, i.useState)(I),
            [H, Z] = (0, i.useState)(T)
          A[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = []), (A[0] = t)) : (t = A[0])
          let [W, G] = (0, i.useState)(t)
          A[1] !== H || A[2] !== L || A[3] !== I || A[4] !== T
            ? ((a = L && !T.some((e) => e.slug === I) ? H : T),
              (A[1] = H),
              (A[2] = L),
              (A[3] = I),
              (A[4] = T),
              (A[5] = a))
            : (a = A[5])
          let K = a,
            X = new Map()
          for (let e of K) {
            let t = e.accent?.trim() ?? "",
              a = X.get(t) ?? []
            ;(a.push(e), X.set(t, a))
          }
          let B = Array.from(X.keys()),
            q = B.some(d),
            Y = B.filter((e) => !W.includes(e))
          if (q && Y.length > 0) {
            let e =
              0 === W.length && void 0 !== k && k
                ? Array.from(X).find((e) => {
                    let [, t] = e
                    return t.some((e) => e.slug === z)
                  })?.[0]
                : void 0
            G([...W, ...(null != e ? [e] : []), ...Y.filter((t) => t !== e)])
          }
          let J = [...W.filter((e) => X.has(e)), ...Y]
          A[6] !== C || A[7] !== T
            ? ((u = (e) => {
                let t = U.current
                if (!C || null == t) return
                let a = (D.current = D.current + 1)
                ;(t.pause(),
                  (t.src =
                    T.find((t) => {
                      let { slug: a } = t
                      return a === e.slug
                    })?.previewUrl ?? e.previewUrl),
                  F(!1),
                  t.play().catch(() => {
                    a === D.current && F(!0)
                  }))
              }),
              (A[6] = C),
              (A[7] = T),
              (A[8] = u))
            : (u = A[8])
          let Q = u
          A[9] !== K || A[10] !== Q || A[11] !== I
            ? ((m = () => {
                let e = K.find((e) => e.slug === I)
                null != e && Q(e)
              }),
              (A[9] = K),
              (A[10] = Q),
              (A[11] = I),
              (A[12] = m))
            : (m = A[12])
          let ee = (0, i.useEffectEvent)(m)
          ;(A[13] !== S || A[14] !== ee || A[15] !== M
            ? ((p = () => {
                let e = U.current
                return (
                  M && ee(),
                  () => {
                    ;((D.current = D.current + 1), e?.pause(), S?.(!1))
                  }
                )
              }),
              (A[13] = S),
              (A[14] = ee),
              (A[15] = M),
              (A[16] = p))
            : (p = A[16]),
            A[17] !== S || A[18] !== M || A[19] !== C
              ? ((f = [S, M, C]), (A[17] = S), (A[18] = M), (A[19] = C), (A[20] = f))
              : (f = A[20]),
            (0, i.useEffect)(p, f),
            A[21] !== j
              ? ((g = (0, n.A)("min-h-0 overflow-y-auto select-none", j)), (A[21] = j), (A[22] = g))
              : (g = A[22]),
            A[23] === Symbol.for("react.memo_cache_sentinel")
              ? ((h = (0, r.jsx)("legend", {
                  className: "sr-only",
                  children: (0, r.jsx)(s.A, {
                    id: "settings.general.realtimeVoice.choose",
                    defaultMessage: "Choose a voice",
                  }),
                })),
                (A[23] = h))
              : (h = A[23]))
          let et = J.map((e) =>
            (0, r.jsxs)(
              "section",
              {
                children: [
                  "" !== e
                    ? (0, r.jsx)("h3", { className: "mb-2 text-sm font-medium text-secondary", children: e })
                    : null,
                  (0, r.jsx)(c.t, {
                    children: (X.get(e) ?? []).map((e) =>
                      (0, r.jsx)(
                        o.lu,
                        {
                          id: `${P}-${e.slug}`,
                          ariaLabel: e.name,
                          autoFocus: O && e.slug === I,
                          checked: I === e.slug,
                          indicator: "checkmark",
                          label: e.name,
                          name: P,
                          value: e.slug,
                          onChange: () => {
                            ;(L && Z(K), R(e.slug), Q(e))
                          },
                          onClick: () => {
                            I === e.slug && Q(e)
                          },
                        },
                        e.slug,
                      ),
                    ),
                  }),
                ],
              },
              e,
            ),
          )
          return (
            A[24] !== et
              ? ((x = (0, r.jsx)("div", { className: "flex flex-col gap-6", children: et })), (A[24] = et), (A[25] = x))
              : (x = A[25]),
            A[26] !== S
              ? ((v = (0, r.jsx)("audio", {
                  ref: U,
                  className: "hidden",
                  preload: "none",
                  onEnded: () => S?.(!1),
                  onError: () => S?.(!1),
                  onPause: () => S?.(!1),
                  onPlay: () => S?.(!0),
                })),
                (A[26] = S),
                (A[27] = v))
              : (v = A[27]),
            A[28] !== $
              ? ((b = $
                  ? (0, r.jsx)("p", {
                      role: "alert",
                      className: "mt-2 text-sm text-danger",
                      children: (0, r.jsx)(s.A, {
                        id: "settings.general.realtimeVoice.previewUnavailable",
                        defaultMessage: "Preview unavailable",
                      }),
                    })
                  : null),
                (A[28] = $),
                (A[29] = b))
              : (b = A[29]),
            A[30] !== _ || A[31] !== h || A[32] !== x || A[33] !== v || A[34] !== b
              ? ((y = (0, r.jsxs)("fieldset", { disabled: _, children: [h, x, v, b] })),
                (A[30] = _),
                (A[31] = h),
                (A[32] = x),
                (A[33] = v),
                (A[34] = b),
                (A[35] = y))
              : (y = A[35]),
            A[36] !== g || A[37] !== y
              ? ((w = (0, r.jsx)("div", { className: g, children: y })), (A[36] = g), (A[37] = y), (A[38] = w))
              : (w = A[38]),
            w
          )
        },
      },
    )
  },
  RJ8K(e, t, a) {
    var r = a("alUj"),
      l = a("niyd"),
      n = a("on57"),
      i = a("AApV"),
      s = a("VsZQ"),
      o = a("Uokk"),
      c = a("bVeK"),
      d = a("rA0j"),
      u = a("KUNU")
    a.d(
      t,
      {},
      {
        I: function (e) {
          let t,
            a,
            m,
            p,
            f,
            g,
            h,
            x,
            v,
            b,
            y,
            w,
            A,
            j,
            E,
            _,
            S,
            R,
            N,
            C,
            V,
            k,
            I,
            T,
            O = (0, l.c)(147),
            {
              autoFocusSelectedVoice: M,
              compactLayout: L,
              initialVoice: P,
              onVoiceChange: U,
              paletteIndex: D,
              playPreviewOnInitialRender: $,
              previewEnabled: F,
              voices: z,
            } = e,
            H = void 0 !== M && M,
            Z = void 0 !== L && L,
            W = void 0 === D ? 0 : D,
            G = void 0 === F || F,
            K = (0, s.A)(),
            X = (0, i.useId)(),
            B = (0, i.useId)(),
            q = (0, i.useRef)(null),
            [Y] = (0, i.useState)(z),
            [J, Q] = (0, i.useState)(null),
            [ee, et] = (0, i.useState)(P.slug),
            [ea, er] = (0, i.useState)("idle"),
            [el, en] = (0, i.useState)(void 0 !== $ && $)
          O[0] !== Y || O[1] !== J || O[2] !== ee || O[3] !== z
            ? ((t = J ?? (z.some((e) => e.slug === ee) ? z : Y)),
              (O[0] = Y),
              (O[1] = J),
              (O[2] = ee),
              (O[3] = z),
              (O[4] = t))
            : (t = O[4])
          let ei = t
          O[5] !== ee ? ((a = (e) => e.slug === ee), (O[5] = ee), (O[6] = a)) : (a = O[6])
          let es = ei.findIndex(a)
          O[7] !== ei || O[8] !== es || O[9] !== ee || O[10] !== z
            ? ((m = z.find((e) => e.slug === ee) ?? ei[es]),
              (O[7] = ei),
              (O[8] = es),
              (O[9] = ee),
              (O[10] = z),
              (O[11] = m))
            : (m = O[11])
          let eo = m
          O[12] !== G || O[13] !== el
            ? ((p = () => {
                let e = q.current
                if (null == e) return
                let t = !1
                return (
                  G &&
                    el &&
                    ((e.currentTime = 0),
                    e.play().catch(() => {
                      t || er("error")
                    })),
                  () => {
                    ;((t = !0), e.pause())
                  }
                )
              }),
              (O[12] = G),
              (O[13] = el),
              (O[14] = p))
            : (p = O[14])
          let ec = eo?.previewUrl
          if (
            (O[15] !== G || O[16] !== el || O[17] !== ec
              ? ((f = [G, ec, el]), (O[15] = G), (O[16] = el), (O[17] = ec), (O[18] = f))
              : (f = O[18]),
            (0, i.useEffect)(p, f),
            null == eo)
          ) {
            let e
            return (
              O[19] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, r.jsx)("p", {
                    role: "status",
                    className: "text-sm text-secondary",
                    children: (0, r.jsx)(o.A, {
                      id: "settings.general.realtimeVoice.noVoices",
                      defaultMessage: "No compatible voices are available",
                    }),
                  })),
                  (O[19] = e))
                : (e = O[19]),
              e
            )
          }
          O[20] !== U || O[21] !== ei || O[22] !== B || O[23] !== ee
            ? ((g = (e, t) => {
                let a = ei[(e + ei.length) % ei.length]
                null != a &&
                  a.slug !== ee &&
                  (q.current?.pause(),
                  Q(ei),
                  er("idle"),
                  en(!0),
                  et(a.slug),
                  U(a.slug),
                  void 0 !== t && t && document.getElementById(`${B}-${a.slug}`)?.focus())
              }),
              (O[20] = U),
              (O[21] = ei),
              (O[22] = B),
              (O[23] = ee),
              (O[24] = g))
            : (g = O[24])
          let ed = g
          O[25] !== ea || O[26] !== el
            ? ((h = () => {
                let e = q.current
                if (null != e) {
                  if ("playing" === ea) return void e.pause()
                  if (!el) return void en(!0)
                  ;(("ended" === ea || "error" === ea) && ((e.currentTime = 0), er("idle")),
                    e.play().catch(() => er("error")))
                }
              }),
              (O[25] = ea),
              (O[26] = el),
              (O[27] = h))
            : (h = O[27])
          let eu = h
          switch (ea) {
            case "ended": {
              let e
              ;(O[28] !== K || O[29] !== eo.name
                ? ((e = K.formatMessage(
                    { id: "settings.general.realtimeVoice.previewReplay", defaultMessage: "Replay {name} preview" },
                    { name: eo.name },
                  )),
                  (O[28] = K),
                  (O[29] = eo.name),
                  (O[30] = e))
                : (e = O[30]),
                (x = e))
              break
            }
            case "error": {
              let e
              ;(O[31] !== K || O[32] !== eo.name
                ? ((e = K.formatMessage(
                    { id: "settings.general.realtimeVoice.previewRetry", defaultMessage: "Retry {name} preview" },
                    { name: eo.name },
                  )),
                  (O[31] = K),
                  (O[32] = eo.name),
                  (O[33] = e))
                : (e = O[33]),
                (x = e))
              break
            }
            case "idle": {
              let e
              ;(O[34] !== K || O[35] !== eo.name
                ? ((e = K.formatMessage(
                    { id: "settings.general.realtimeVoice.previewPlay", defaultMessage: "Play {name} preview" },
                    { name: eo.name },
                  )),
                  (O[34] = K),
                  (O[35] = eo.name),
                  (O[36] = e))
                : (e = O[36]),
                (x = e))
              break
            }
            case "playing": {
              let e
              ;(O[37] !== K || O[38] !== eo.name
                ? ((e = K.formatMessage(
                    { id: "settings.general.realtimeVoice.previewPause", defaultMessage: "Pause {name} preview" },
                    { name: eo.name },
                  )),
                  (O[37] = K),
                  (O[38] = eo.name),
                  (O[39] = e))
                : (e = O[39]),
                (x = e))
            }
          }
          O[40] !== ea
            ? ((v = "playing" === ea ? { level: 0.48, activity: "speaking" } : { level: 0.08, activity: "listening" }),
              (O[40] = ea),
              (O[41] = v))
            : (v = O[41])
          let em = v
          if (
            O[42] !== ed ||
            O[43] !== Z ||
            O[44] !== K ||
            O[45] !== X ||
            O[46] !== W ||
            O[47] !== ei.length ||
            O[48] !== em.activity ||
            O[49] !== em.level ||
            O[50] !== ea ||
            O[51] !== x ||
            O[52] !== G ||
            O[53] !== eo.description ||
            O[54] !== eo.name ||
            O[55] !== eo.orbTreatment ||
            O[56] !== eo.previewUrl ||
            O[57] !== es ||
            O[58] !== el ||
            O[59] !== eu
          ) {
            let e,
              t,
              a,
              l,
              i,
              s,
              m,
              p,
              f,
              g,
              h,
              v,
              R,
              N,
              C = Z
                ? { presentation: "preview", width: "mt-6 w-full max-w-72", button: "min-w-0 flex-1", height: "h-10" }
                : { presentation: "overlay", width: "mt-3 gap-6", button: "w-56 gap-1", height: "mt-4" },
              V = !Z && "pt-5 pb-1"
            ;(O[68] !== V
              ? ((A = (0, n.A)("flex w-full flex-col items-center", V)), (O[68] = V), (O[69] = A))
              : (A = O[69]),
              (j = (0, r.jsx)("button", {
                type: "button",
                "aria-label": x,
                className:
                  "relative size-36 cursor-interaction rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
                "data-orb-treatment": eo.orbTreatment,
                disabled: !G,
                onClick: eu,
                children: (0, r.jsx)(u.P, {
                  glowEnabled: !1,
                  paletteIndex: W,
                  phase: "active",
                  placement: "center",
                  presentation: C.presentation,
                  previewAudioLevel: em.level,
                  voiceActivity: em.activity,
                }),
              })))
            let k = G && el ? eo.previewUrl : void 0
            ;(O[70] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = () => er("ended")),
                (t = () => er("error")),
                (a = () => er("idle")),
                (l = () => er("playing")),
                (O[70] = e),
                (O[71] = t),
                (O[72] = a),
                (O[73] = l))
              : ((e = O[70]), (t = O[71]), (a = O[72]), (l = O[73])),
              O[74] !== k
                ? ((E = (0, r.jsx)("audio", {
                    ref: q,
                    className: "hidden",
                    preload: "none",
                    src: k,
                    onEnded: e,
                    onError: t,
                    onPause: a,
                    onPlay: l,
                  })),
                  (O[74] = k),
                  (O[75] = E))
                : (E = O[75]))
            let I = (0, n.A)("flex items-center text-center", C.width)
            O[76] !== K
              ? ((i = K.formatMessage({
                  id: "settings.general.realtimeVoice.previous",
                  defaultMessage: "Previous voice",
                })),
                (O[76] = K),
                (O[77] = i))
              : (i = O[77])
            let T = ei.length < 2
            ;(O[78] !== ed || O[79] !== es
              ? ((s = () => ed(es - 1)), (O[78] = ed), (O[79] = es), (O[80] = s))
              : (s = O[80]),
              O[81] !== Z
                ? ((m = Z
                    ? (0, r.jsx)(c.KBq, {})
                    : (0, r.jsx)(d.A, { "aria-hidden": !0, className: "icon-sm rotate-180" })),
                  (O[81] = Z),
                  (O[82] = m))
                : (m = O[82]),
              O[83] !== i || O[84] !== T || O[85] !== s || O[86] !== m
                ? ((p = (0, r.jsx)("button", {
                    type: "button",
                    "aria-label": i,
                    className:
                      "cursor-interaction rounded-full p-2 text-tertiary hover:text-secondary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                    disabled: T,
                    onClick: s,
                    children: m,
                  })),
                  (O[83] = i),
                  (O[84] = T),
                  (O[85] = s),
                  (O[86] = m),
                  (O[87] = p))
                : (p = O[87]),
              O[88] !== eo.name
                ? ((f = (0, r.jsx)("p", { className: "text-xl font-semibold", children: eo.name })),
                  (O[88] = eo.name),
                  (O[89] = f))
                : (f = O[89]),
              O[90] !== eo.description
                ? ((g = (0, r.jsx)("p", { className: "text-sm text-secondary", children: eo.description })),
                  (O[90] = eo.description),
                  (O[91] = g))
                : (g = O[91]),
              O[92] !== K
                ? ((h = K.formatMessage({ id: "settings.general.realtimeVoice.next", defaultMessage: "Next voice" })),
                  (O[92] = K),
                  (O[93] = h))
                : (h = O[93]))
            let M = ei.length < 2
            ;(O[94] !== ed || O[95] !== es
              ? ((v = () => ed(es + 1)), (O[94] = ed), (O[95] = es), (O[96] = v))
              : (v = O[96]),
              O[97] !== Z
                ? ((R = Z ? (0, r.jsx)(c.j1b, {}) : (0, r.jsx)(d.A, { "aria-hidden": !0, className: "icon-sm" })),
                  (O[97] = Z),
                  (O[98] = R))
                : (R = O[98]),
              O[99] !== h || O[100] !== M || O[101] !== v || O[102] !== R
                ? ((N = (0, r.jsx)("button", {
                    type: "button",
                    "aria-label": h,
                    className:
                      "cursor-interaction rounded-full p-2 text-tertiary hover:text-secondary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                    disabled: M,
                    onClick: v,
                    children: R,
                  })),
                  (O[99] = h),
                  (O[100] = M),
                  (O[101] = v),
                  (O[102] = R),
                  (O[103] = N))
                : (N = O[103]),
              (_ = (0, r.jsxs)("div", {
                className: I,
                children: [
                  p,
                  (0, r.jsxs)("div", { className: (0, n.A)("flex flex-col", C.button), children: [f, g] }),
                  N,
                ],
              })),
              O[104] !== ea
                ? ((S =
                    "error" === ea
                      ? (0, r.jsx)("p", {
                          role: "alert",
                          className: "mt-2 text-xs text-danger",
                          children: (0, r.jsx)(o.A, {
                            id: "settings.general.realtimeVoice.previewUnavailable",
                            defaultMessage: "Preview unavailable",
                          }),
                        })
                      : null),
                  (O[104] = ea),
                  (O[105] = S))
                : (S = O[105]),
              (b = "radiogroup"),
              (y = X),
              (w = (0, n.A)("flex items-center gap-3", C.height)),
              (O[42] = ed),
              (O[43] = Z),
              (O[44] = K),
              (O[45] = X),
              (O[46] = W),
              (O[47] = ei.length),
              (O[48] = em.activity),
              (O[49] = em.level),
              (O[50] = ea),
              (O[51] = x),
              (O[52] = G),
              (O[53] = eo.description),
              (O[54] = eo.name),
              (O[55] = eo.orbTreatment),
              (O[56] = eo.previewUrl),
              (O[57] = es),
              (O[58] = el),
              (O[59] = eu),
              (O[60] = b),
              (O[61] = y),
              (O[62] = w),
              (O[63] = A),
              (O[64] = j),
              (O[65] = E),
              (O[66] = _),
              (O[67] = S))
          } else
            ((b = O[60]), (y = O[61]), (w = O[62]), (A = O[63]), (j = O[64]), (E = O[65]), (_ = O[66]), (S = O[67]))
          if (
            (O[106] !== ed || O[107] !== ei.length || O[108] !== es
              ? ((R = (e) => {
                  let t = null
                  ;("ArrowLeft" === e.key || "ArrowUp" === e.key
                    ? (t = es - 1)
                    : "ArrowRight" === e.key || "ArrowDown" === e.key
                      ? (t = es + 1)
                      : "Home" === e.key
                        ? (t = 0)
                        : "End" === e.key && (t = ei.length - 1),
                    null != t && (e.preventDefault(), ed(t, !0)))
                }),
                (O[106] = ed),
                (O[107] = ei.length),
                (O[108] = es),
                (O[109] = R))
              : (R = O[109]),
            O[110] === Symbol.for("react.memo_cache_sentinel")
              ? ((N = (0, r.jsx)(o.A, {
                  id: "settings.general.realtimeVoice.choose",
                  defaultMessage: "Choose a voice",
                })),
                (O[110] = N))
              : (N = O[110]),
            O[111] !== X
              ? ((C = (0, r.jsx)("span", { id: X, className: "sr-only", children: N })), (O[111] = X), (O[112] = C))
              : (C = O[112]),
            O[113] !== H ||
              O[114] !== ed ||
              O[115] !== Z ||
              O[116] !== K ||
              O[117] !== ei ||
              O[118] !== B ||
              O[119] !== eo.slug)
          ) {
            let e
            ;(O[121] !== H ||
            O[122] !== ed ||
            O[123] !== Z ||
            O[124] !== K ||
            O[125] !== ei.length ||
            O[126] !== B ||
            O[127] !== eo.slug
              ? ((e = (e, t) => {
                  let a = e.slug === eo.slug
                  return (0, r.jsx)(
                    "button",
                    {
                      id: `${B}-${e.slug}`,
                      type: "button",
                      role: "radio",
                      autoFocus: H && a,
                      "aria-checked": a,
                      "aria-label": K.formatMessage(
                        { id: "settings.general.realtimeVoice.optionLabel", defaultMessage: "{name}: {description}" },
                        { description: e.description, name: e.name },
                      ),
                      "aria-posinset": t + 1,
                      "aria-setsize": ei.length,
                      className: (0, n.A)(
                        "cursor-interaction rounded-full focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0 focus-visible:outline-none",
                        Z ? "size-2" : "size-2.5",
                        a ? "bg-text-emphasis" : "bg-text-tertiary/30",
                      ),
                      tabIndex: a ? 0 : -1,
                      onClick: () => ed(t),
                    },
                    e.slug,
                  )
                }),
                (O[121] = H),
                (O[122] = ed),
                (O[123] = Z),
                (O[124] = K),
                (O[125] = ei.length),
                (O[126] = B),
                (O[127] = eo.slug),
                (O[128] = e))
              : (e = O[128]),
              (V = ei.map(e)),
              (O[113] = H),
              (O[114] = ed),
              (O[115] = Z),
              (O[116] = K),
              (O[117] = ei),
              (O[118] = B),
              (O[119] = eo.slug),
              (O[120] = V))
          } else V = O[120]
          return (
            O[129] !== b || O[130] !== y || O[131] !== w || O[132] !== R || O[133] !== C || O[134] !== V
              ? ((k = (0, r.jsxs)("div", {
                  role: b,
                  "aria-labelledby": y,
                  className: w,
                  tabIndex: -1,
                  onKeyDown: R,
                  children: [C, V],
                })),
                (O[129] = b),
                (O[130] = y),
                (O[131] = w),
                (O[132] = R),
                (O[133] = C),
                (O[134] = V),
                (O[135] = k))
              : (k = O[135]),
            O[136] !== eo.description || O[137] !== eo.name
              ? ((I = (0, r.jsx)("span", {
                  className: "sr-only",
                  "aria-live": "polite",
                  children: (0, r.jsx)(o.A, {
                    id: "settings.general.realtimeVoice.selectedAnnouncement",
                    defaultMessage: "Selected voice: {name}. {description}",
                    values: { description: eo.description, name: eo.name },
                  }),
                })),
                (O[136] = eo.description),
                (O[137] = eo.name),
                (O[138] = I))
              : (I = O[138]),
            O[139] !== A || O[140] !== j || O[141] !== E || O[142] !== _ || O[143] !== S || O[144] !== k || O[145] !== I
              ? ((T = (0, r.jsxs)("div", { className: A, children: [j, E, _, S, k, I] })),
                (O[139] = A),
                (O[140] = j),
                (O[141] = E),
                (O[142] = _),
                (O[143] = S),
                (O[144] = k),
                (O[145] = I),
                (O[146] = T))
              : (T = O[146]),
            T
          )
        },
      },
    )
  },
  Nc5R(e, t, a) {
    a.d(t, { m5: () => w, aC: () => y, Kq: () => A })
    var r = a("iRMi"),
      l = a("qixt")
    a("G5p6")
    var n = a("WFY2"),
      i = a("vCmo"),
      s = a("meUz"),
      o = a("vpsD"),
      c = a("N2rm"),
      d = a("Dgwo"),
      u = a("shRG"),
      m = a("lqHG"),
      p = a("wCOm"),
      f = a("QLhf"),
      g = a("NF58"),
      h = a("BVdX"),
      x = a("hlkZ"),
      v = a("ay73"),
      b = a("IJee")
    function y(e, t, a) {
      return null == a || ("chat" === a && "local" === t) ? e.get(l.e2) : "work" === a
    }
    function w(e) {
      switch (e.source) {
        case "composer_button_existing_thread":
          return { type: "exact", ephemeral: e.ephemeral, locator: e.locator }
        case "composer_button_new_thread":
          return { type: "new", hostId: e.hostId ?? "local" }
        case "avatar_overlay_button_new_thread":
        case "global_hotkey_new_thread":
          return { type: "new", hostId: "local" }
      }
    }
    async function A(e, t, a) {
      if ("exact" === e.type)
        return (
          t.startupAnalytics?.connectionSetup.setIsNewConversation(!1),
          a(
            !0 === e.ephemeral
              ? { locator: e.locator, memoryPreferencesToInitialize: null }
              : await i.F6.trackOperation(
                  t.startupAnalytics,
                  r.CodexRealtimeVoiceStartupOperation.CODEX_REALTIME_VOICE_STARTUP_OPERATION_THREAD_OPEN,
                  () =>
                    (async function (e, t) {
                      let { conversationId: a, hostId: l } = e
                      if (
                        !(
                          await i.F6.trackOperation(
                            t.startupAnalytics,
                            r.CodexRealtimeVoiceStartupOperation.CODEX_REALTIME_VOICE_STARTUP_OPERATION_THREAD_LOAD,
                            () => (0, d.V)(t.scope, l).loadRecentConversationIds([a]),
                          )
                        ).includes(a)
                      ) {
                        let e = Error("Voice chat is unavailable")
                        throw (
                          t.startupAnalytics?.recordErrorOperation(
                            e,
                            r.CodexRealtimeVoiceStartupOperation.CODEX_REALTIME_VOICE_STARTUP_OPERATION_THREAD_LOAD,
                          ),
                          e
                        )
                      }
                      let n = await i.F6.trackOperation(
                        t.startupAnalytics,
                        r.CodexRealtimeVoiceStartupOperation.CODEX_REALTIME_VOICE_STARTUP_OPERATION_THREAD_RESUME,
                        () =>
                          (0, d.V)(t.scope, l).resumeConversation(
                            {
                              conversationId: a,
                              model: null,
                              reasoningEffort: null,
                              workspaceRoots: t.existingThreadVoiceEnabled ? t.workspaceRootsForLocalExecution : ["/"],
                              useAppServerPermissionDefault: !1,
                              preserveServerConfiguration: l === c.iw,
                              showThreadGoalResumeConfirmation: !1,
                            },
                            { readResumeInputs: (0, u.jQ)(t.scope, l) },
                          ),
                      )
                      if ("not-ready" === n.status) {
                        let e = new o.uZ(n)
                        throw (
                          t.startupAnalytics?.recordErrorOperation(
                            e,
                            r.CodexRealtimeVoiceStartupOperation.CODEX_REALTIME_VOICE_STARTUP_OPERATION_THREAD_RESUME,
                          ),
                          e
                        )
                      }
                      let { threadSource: s } = n
                      if (!t.existingThreadVoiceEnabled && s !== b.S) throw Error("This thread is not a voice chat")
                      return { locator: e, memoryPreferencesToInitialize: null }
                    })(e.locator, t),
                ),
          )
        )
      let l = await i.F6.trackOperation(
        t.startupAnalytics,
        r.CodexRealtimeVoiceStartupOperation.CODEX_REALTIME_VOICE_STARTUP_OPERATION_THREAD_CREATE,
        () =>
          (async function (e, t) {
            let {
                activeCollaborationMode: a,
                agentMode: l,
                currentLocalExecutionCwd: n,
                existingThreadVoiceEnabled: o,
                memoryPreferences: c,
                permissionProfileId: u,
                projectId: v,
                pageCompanion: y,
                newThreadBaseInstructions: w,
                newThreadDeveloperInstructions: A,
                realtimeVoiceDynamicTools: j,
                realtimeVoiceToolsDeveloperInstructions: E,
                serviceTier: _,
                shouldSendPermissionOverrides: S,
                workspaceRootsForLocalExecution: R,
              } = t,
              N = null == v && (0, g.wW)(R),
              C = await i.F6.trackOperation(
                t.startupAnalytics,
                r.CodexRealtimeVoiceStartupOperation.CODEX_REALTIME_VOICE_STARTUP_OPERATION_WORKSPACE_SELECTION,
                () =>
                  null != v
                    ? (0, f.p)({ hostId: e, projectId: v, prompt: "", workspaceRoots: R })
                    : (0, g.fO)(R, { directoryName: "realtime-voice-chat" }),
              ),
              V = C.workspaceRoots,
              k = C.cwd ?? n,
              { config: I } = await i.F6.trackOperation(
                t.startupAnalytics,
                r.CodexRealtimeVoiceStartupOperation.CODEX_REALTIME_VOICE_STARTUP_OPERATION_CONFIG_READ,
                () =>
                  (0, d.V)(t.scope, e).sendRequest(
                    "config/read",
                    { includeLayers: !1, cwd: k },
                    { priority: "critical" },
                  ),
              ),
              T = c ?? (0, h.Y)(I),
              O = S ? (0, s.$5i)(l, V, (0, p.Y$)(I), u) : null,
              M = o ? A : [A, E].filter((e) => null != e).join("\n\n"),
              L = null != y ? "user" : "voice_chat"
            null != y && t.scope.get(x.DO) !== y.accountId && AbortSignal.abort().throwIfAborted()
            let P = await i.F6.trackOperation(
              t.startupAnalytics,
              r.CodexRealtimeVoiceStartupOperation.CODEX_REALTIME_VOICE_STARTUP_OPERATION_THREAD_START,
              () =>
                (0, m.g3)(t.scope, e, {
                  input: [],
                  cwd: k,
                  workspaceRoots: V,
                  projectAssignment: null == v ? void 0 : C.projectAssignment,
                  collaborationMode: a,
                  serviceTier: _,
                  ...(null == O
                    ? { useAppServerPermissionDefault: !0 }
                    : { permissionsConfig: O, approvalsReviewer: O.approvalsReviewer }),
                  threadSource: o ? L : b.S,
                  memoryPreferences: c,
                  workspaceKind: N ? "projectless" : "project",
                  skipFallbackConfigReadForProjectlessCwd: N,
                  threadStartKind: o ? "default" : "realtime_voice",
                  realtimeVoiceDynamicTools: j,
                  ...(o ? {} : { baseInstructions: w }),
                  ...(null == M ? {} : { additionalDeveloperInstructions: M }),
                  ...(N ? { projectlessOutputDirectory: C.projectlessOutputDirectory } : {}),
                }),
            )
            if ("created" !== P.status) {
              let e = (0, m.c2)(t.scope, P)
              throw (
                t.startupAnalytics?.recordErrorOperation(
                  e,
                  r.CodexRealtimeVoiceStartupOperation.CODEX_REALTIME_VOICE_STARTUP_OPERATION_THREAD_START,
                ),
                e
              )
            }
            return {
              locator: { hostId: e, conversationId: P.conversationId },
              initializationError: (0, m.c2)(t.scope, P)?.message,
              memoryPreferencesToInitialize: T,
            }
          })(e.hostId, t),
      )
      if ((t.startupAnalytics?.connectionSetup.setIsNewConversation(!0), null != l.initializationError)) {
        let e = Error(l.initializationError)
        throw (
          t.startupAnalytics?.recordErrorOperation(
            e,
            r.CodexRealtimeVoiceStartupOperation.CODEX_REALTIME_VOICE_STARTUP_OPERATION_THREAD_INITIALIZE,
          ),
          e
        )
      }
      try {
        let e = await a(l)
        if ("active" === e)
          (0, d.V)(t.scope, l.locator.hostId)
            .setThreadTitle(l.locator.conversationId, t.pageCompanion?.title ?? s.fH5)
            .catch((e) => {
              n.v.warning("Failed to set realtime conversation title", { safe: {}, sensitive: { error: e } })
            })
        else await j(l, t)
        return e
      } catch (e) {
        throw (j(l, t), e)
      }
    }
    async function j(e, t) {
      try {
        await (async function (e, t) {
          await (0, d.V)(t.scope, e.locator.hostId).archiveConversation(e.locator.conversationId, {
            useAppServerPins: t.scope.get(v.XF),
            source: "realtime_voice_provisional",
          })
        })(e, t)
      } catch (e) {
        n.v.warning("Failed to discard provisional realtime voice thread", { safe: {}, sensitive: { error: e } })
      }
    }
  },
}
//# sourceMappingURL=679632.353bce5cbb.js.map
