export const __rspack_esm_ids = [223933]
export const __webpack_modules__ = {
  RRpo(e, t, s) {
    let n = (0, s("H5Qk").YK)({
      creatorMicro: { id: "codexMicro.deviceName.creatorMicro", defaultMessage: "Creator Micro" },
    })
    s.d(t, {}, { b: n })
  },
  EShr(e, t, s) {
    var n = s("alUj"),
      a = s("niyd"),
      i = s("JyQW"),
      r = s("on57"),
      o = s("AApV"),
      l = s("ygO2")
    let d = {
      default: { track: "gap-0.5" },
      mode: { track: "isolate h-9 auto-cols-fr grid-flow-col gap-0 rounded-full select-none" },
      inset: {
        track: "gap-0.5 rounded-[10px] bg-(--segmented-control-background) p-0.5",
        defaultSize: "compact",
        radius: "large",
        selected: "segmentedInsetSelected",
        ring: "default",
      },
      field: {
        track: "gap-0 h-8 rounded-lg bg-secondary-soft dark:bg-text/5",
        fixedSize: "fieldSegment",
        selected: "segmentedInsetSelected",
        ring: "default",
      },
      form: {
        track:
          "gap-0 isolate rounded-full bg-background-segmented-form-track dark:inset-shadow-sm dark:inset-ring-1 dark:inset-ring-border-subtle",
        button: "relative min-w-0 flex-1 basis-0 focus-visible:z-20",
        defaultSize: "recoveryAction",
        radius: "full",
        selected: "segmentedFormSelected",
        unselected: "segmentedFormUnselected",
      },
      pricing: { track: "gap-0.5 rounded-[20px] bg-surface-secondary p-1", fixedSize: "dialog", radius: "extraLarge" },
      tabs: {
        track: "gap-1",
        fixedSize: "inline",
        radius: "full",
        unselected: "ghostTertiary",
        button: "h-8 px-3 text-[14px] leading-5 font-normal tracking-[-0.15px]",
      },
      filter: {
        track: "gap-0.5",
        fixedSize: "compact",
        radius: "full",
        selected: "secondary",
        unselected: "ghostTertiary",
      },
      viewer: {
        track: "gap-0.5 h-full p-0.5",
        button: "h-full px-2.5",
        fixedSize: "inline",
        radius: "full",
        unselected: "ghostActive",
      },
    }
    function c(e) {
      let t = e.deltaX || e.deltaY
      0 !== t && (e.currentTarget.scrollLeft = e.currentTarget.scrollLeft + t)
    }
    s.d(
      t,
      {},
      {
        T: function (e) {
          let t,
            s,
            u,
            g,
            m,
            p,
            f,
            v,
            h,
            x,
            b,
            y,
            w,
            j,
            k,
            M = (0, a.c)(72),
            {
              options: A,
              selectedId: S,
              onHover: E,
              onSelect: _,
              size: C,
              className: N,
              buttonClassName: I,
              fullWidth: D,
              wrapLabels: z,
              uniform: P,
              selectedColor: F,
              unselectedColor: R,
              focusRing: T,
              variant: V,
              ariaLabel: G,
              ariaLabelledBy: U,
            } = e
          M[0] !== A ? ((t = void 0 === A ? [] : A), (M[0] = A), (M[1] = t)) : (t = M[1])
          let L = t,
            W = void 0 !== D && D,
            q = void 0 !== z && z,
            O = void 0 === V ? "default" : V,
            $ = (0, o.useRef)(null)
          M[2] !== S ? ((s = (e) => e.id === S), (M[2] = S), (M[3] = s)) : (s = M[3])
          let K = L.findIndex(s)
          M[4] !== L.length || M[5] !== K
            ? ((u =
                -1 === K
                  ? void 0
                  : {
                      "--segmented-form-indicator-width": `${100 / L.length}%`,
                      "--segmented-form-indicator-offset": `${100 * K}%`,
                    }),
              (M[4] = L.length),
              (M[5] = K),
              (M[6] = u))
            : (u = M[6])
          let B = u,
            {
              track: H,
              button: X,
              defaultSize: Z,
              fixedSize: Y,
              radius: Q,
              selected: J,
              unselected: ee,
              ring: et,
            } = d[O],
            es = void 0 === Q ? "default" : Q,
            en = void 0 === J ? (void 0 === F ? "segmentedSelected" : F) : J,
            ea = void 0 === ee ? (void 0 === R ? "ghost" : R) : ee,
            ei = void 0 === et ? "inset" : et,
            er = Y ?? C ?? (void 0 === Z ? "default" : Z),
            eo = P ?? ("icon" === er && L.length > 2)
          if (
            (M[7] === Symbol.for("react.memo_cache_sentinel")
              ? ((g = () => {
                  let e = $.current
                  if (null == e) return
                  let t = () => {
                    let t = e.querySelector('button[aria-pressed="true"], a[aria-current="page"]')
                    if (null == t) return
                    let s = t.offsetLeft,
                      n = s + t.offsetWidth,
                      a = e.scrollLeft,
                      i = a + e.clientWidth
                    s < a ? (e.scrollLeft = s) : n > i && (e.scrollLeft = n - e.clientWidth)
                  }
                  if ("u" < typeof ResizeObserver) return void t()
                  let s = new ResizeObserver(t)
                  for (let t of (s.observe(e), e.querySelectorAll("button, a"))) s.observe(t)
                  return () => {
                    s.disconnect()
                  }
                }),
                (M[7] = g))
              : (g = M[7]),
            M[8] !== L || M[9] !== S ? ((m = [L, S]), (M[8] = L), (M[9] = S), (M[10] = m)) : (m = M[10]),
            (0, o.useLayoutEffect)(g, m),
            M[11] !== G ||
              M[12] !== U ||
              M[13] !== er ||
              M[14] !== N ||
              M[15] !== W ||
              M[16] !== B ||
              M[17] !== K ||
              M[18] !== H ||
              M[19] !== O)
          ) {
            let e = "compact" === er ? { padding: "p-0.5", inset: "inset-0.5" } : { padding: "p-1", inset: "inset-1" }
            ;((p = $),
              (f = (0, r.A)(
                "relative min-w-0 max-w-full items-center",
                "mode" === O
                  ? [W ? "grid w-full" : "inline-grid", H]
                  : [W ? "flex w-full" : "inline-flex", "hide-scrollbar overflow-x-auto overflow-y-hidden", H],
                "form" === O && e.padding,
                N,
              )),
              (v = "group"),
              (h = G),
              (x = U),
              (b = c),
              (y =
                "form" === O && -1 !== K
                  ? (0, n.jsx)("span", {
                      "aria-hidden": !0,
                      className: (0, r.A)("pointer-events-none absolute z-10 flex forced-colors:hidden", e.inset),
                      style: B,
                      children: (0, n.jsx)("span", {
                        className:
                          "h-full w-(--segmented-form-indicator-width) rounded-full bg-background-segmented-form-selected shadow-md motion-safe:transition-transform motion-safe:duration-basic motion-safe:ease-in-out ltr:translate-x-(--segmented-form-indicator-offset) rtl:-translate-x-(--segmented-form-indicator-offset) dark:shadow-lg-stronger dark:inset-shadow-2xs dark:inset-shadow-border",
                      }),
                    })
                  : null),
              (M[11] = G),
              (M[12] = U),
              (M[13] = er),
              (M[14] = N),
              (M[15] = W),
              (M[16] = B),
              (M[17] = K),
              (M[18] = H),
              (M[19] = O),
              (M[20] = p),
              (M[21] = f),
              (M[22] = v),
              (M[23] = h),
              (M[24] = x),
              (M[25] = b),
              (M[26] = y))
          } else ((p = M[20]), (f = M[21]), (v = M[22]), (h = M[23]), (x = M[24]), (b = M[25]), (y = M[26]))
          if (
            (M[27] !== O
              ? ((w =
                  "mode" === O
                    ? (0, n.jsx)("span", {
                        "aria-hidden": !0,
                        className:
                          "pointer-events-none absolute inset-x-px top-1/2 z-0 h-8.5 -translate-y-1/2 rounded-full bg-background-mode-toggle-track",
                      })
                    : null),
                (M[27] = O),
                (M[28] = w))
              : (w = M[28]),
            M[29] !== I ||
              M[30] !== X ||
              M[31] !== er ||
              M[32] !== T ||
              M[33] !== W ||
              M[34] !== E ||
              M[35] !== _ ||
              M[36] !== L ||
              M[37] !== es ||
              M[38] !== ei ||
              M[39] !== en ||
              M[40] !== S ||
              M[41] !== eo ||
              M[42] !== ea ||
              M[43] !== O ||
              M[44] !== q)
          ) {
            let e
            ;(M[46] !== I ||
            M[47] !== X ||
            M[48] !== er ||
            M[49] !== T ||
            M[50] !== W ||
            M[51] !== E ||
            M[52] !== _ ||
            M[53] !== es ||
            M[54] !== ei ||
            M[55] !== en ||
            M[56] !== S ||
            M[57] !== eo ||
            M[58] !== ea ||
            M[59] !== O ||
            M[60] !== q
              ? ((e = (e) => {
                  let t = e.id === S,
                    s = e.disabled ?? !1,
                    { id: a, label: o, ariaLabel: d, tooltipContent: c, disabled: u, ...g } = e,
                    m = t
                      ? {
                          color: en,
                          className:
                            "border-mode-toggle-selected bg-background-mode-toggle-selected text-mode-toggle-primary shadow-mode-toggle-selected",
                          current: "page",
                        }
                      : {
                          color: ea,
                          className:
                            "border-transparent text-mode-toggle-inactive hover:text-mode-toggle-primary focus-visible:text-mode-toggle-primary",
                        },
                    p = {
                      unstyled: "mode" === O,
                      color: m.color,
                      focusRing: T ?? ei,
                      size: er,
                      radius: es,
                      onPointerEnter: null == E || s ? void 0 : () => E(a),
                      uniform: eo,
                      "aria-label": d,
                      disabled: s,
                      className: (0, r.A)(
                        W ? "flex-1 justify-center" : "shrink-0",
                        q && "self-stretch py-2",
                        X,
                        "mode" === O && [
                          "relative z-10 h-full min-w-0 justify-center rounded-full border px-10 text-sm font-medium @max-lg/header-center-actions:px-2.5",
                          m.className,
                        ],
                        I,
                      ),
                      children:
                        "form" === O || q
                          ? (0, n.jsx)("span", {
                              className: (0, r.A)({
                                "relative z-20": "form" === O,
                                "min-w-0 wrap-anywhere whitespace-normal": q,
                              }),
                              children: o,
                            })
                          : o,
                    },
                    f =
                      null != g.to
                        ? (0, n.jsx)(l.z, { ...g, ...p, "aria-current": m.current }, a)
                        : (0, n.jsx)(l.$, { ...p, onClick: () => _?.(a), "aria-pressed": t }, a)
                  return c ? (0, n.jsx)(i.m, { content: c, children: f }, a) : f
                }),
                (M[46] = I),
                (M[47] = X),
                (M[48] = er),
                (M[49] = T),
                (M[50] = W),
                (M[51] = E),
                (M[52] = _),
                (M[53] = es),
                (M[54] = ei),
                (M[55] = en),
                (M[56] = S),
                (M[57] = eo),
                (M[58] = ea),
                (M[59] = O),
                (M[60] = q),
                (M[61] = e))
              : (e = M[61]),
              (j = L.map(e)),
              (M[29] = I),
              (M[30] = X),
              (M[31] = er),
              (M[32] = T),
              (M[33] = W),
              (M[34] = E),
              (M[35] = _),
              (M[36] = L),
              (M[37] = es),
              (M[38] = ei),
              (M[39] = en),
              (M[40] = S),
              (M[41] = eo),
              (M[42] = ea),
              (M[43] = O),
              (M[44] = q),
              (M[45] = j))
          } else j = M[45]
          return (
            M[62] !== p ||
            M[63] !== f ||
            M[64] !== v ||
            M[65] !== h ||
            M[66] !== x ||
            M[67] !== b ||
            M[68] !== y ||
            M[69] !== w ||
            M[70] !== j
              ? ((k = (0, n.jsxs)("div", {
                  ref: p,
                  className: f,
                  role: v,
                  "aria-label": h,
                  "aria-labelledby": x,
                  onWheel: b,
                  children: [y, w, j],
                })),
                (M[62] = p),
                (M[63] = f),
                (M[64] = v),
                (M[65] = h),
                (M[66] = x),
                (M[67] = b),
                (M[68] = y),
                (M[69] = w),
                (M[70] = j),
                (M[71] = k))
              : (k = M[71]),
            k
          )
        },
      },
    )
  },
  bv9u(e, t, s) {
    s.d(t, { openDefenseFactoryEnvironmentDialog: () => e_ })
    var n = s("meUz"),
      a = s("X6Vn"),
      i = s("svjy"),
      r = s("oEfT"),
      o = s("alUj"),
      l = s("niyd"),
      d = s("SZCv"),
      c = s.n(d),
      u = s("fo2r"),
      g = s("AApV"),
      m = s("Uokk"),
      p = s("fUne"),
      f = s("mUDD"),
      v = s("OWtl"),
      h = s("bQt2"),
      x = s("azYB"),
      b = s("zKw6"),
      y = s.n(b),
      w = s("VsZQ"),
      j = s("H5Qk"),
      k = s("h6fL"),
      M = s("OAko"),
      A = s("ygO2"),
      S = s("MrQ5"),
      E = s("Bbed"),
      _ = s("zLIa"),
      C = s("SGsN"),
      N = s("BSnr"),
      I = s("AWNZ"),
      D = s("QyE3"),
      z = s("ZEx5"),
      P = s("qUPv"),
      F = s("SOLA"),
      R = s("hZax"),
      T = s("UR81"),
      V = s("vw1R"),
      G = s("eShZ"),
      U = s("uMwG"),
      L = s("VV8q")
    function W(e) {
      let t,
        s,
        n,
        a,
        i = (0, l.c)(9),
        { form: r, isPending: d } = e,
        c = (0, w.A)()
      i[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, o.jsx)(m.A, { id: "settings.cloudEnvironments.sharing.onlyMe", defaultMessage: "Only me" })),
          (i[0] = t))
        : (t = i[0])
      let u = t
      i[1] === Symbol.for("react.memo_cache_sentinel")
        ? ((s = (0, o.jsx)(m.A, {
            id: "settings.cloudEnvironments.editor.sharing.workspace",
            defaultMessage: "Shared with workspace",
          })),
          (i[1] = s))
        : (s = i[1])
      let g = s
      return (
        i[2] !== r || i[3] !== c || i[4] !== d
          ? ((n = (e) =>
              (0, o.jsxs)(N.X, {
                children: [
                  (0, o.jsx)(N.X.Header, {
                    title: (0, o.jsx)(m.A, {
                      id: "settings.cloudEnvironments.editor.sharing",
                      defaultMessage: "Sharing",
                    }),
                  }),
                  (0, o.jsx)(N.X.Content, {
                    children: (0, o.jsxs)(z.t, {
                      children: [
                        (0, o.jsx)(I.ic, {
                          label: (0, o.jsx)(m.A, {
                            id: "settings.cloudEnvironments.editor.sharing.visibility",
                            defaultMessage: "Visibility",
                          }),
                          description:
                            "workspace" === e.shareSettings
                              ? (0, o.jsx)(m.A, {
                                  id: "settings.cloudEnvironments.sharing.permissions",
                                  defaultMessage:
                                    "Workspace members can launch chats with this environment. Only you, ChatGPT Workspace Admins, and any additional editors can make changes.",
                                })
                              : void 0,
                          control: (0, o.jsx)(S.Ab, {
                            triggerButton: (0, o.jsx)(D.vg, {
                              "aria-label": c.formatMessage({
                                id: "settings.cloudEnvironments.editor.sharing.visibility.aria",
                                defaultMessage: "Environment visibility",
                              }),
                              disabled: d,
                              children: "private" === e.shareSettings ? u : g,
                            }),
                            children: (0, o.jsxs)(S.ms.RadioGroup, {
                              value: e.shareSettings,
                              children: [
                                (0, o.jsx)(S.ms.RadioItem, {
                                  disabled: d,
                                  value: "private",
                                  onSelect: () => r.setFieldValue("shareSettings", "private"),
                                  SubText: (0, o.jsx)(m.A, {
                                    id: "settings.cloudEnvironments.sharing.private.description",
                                    defaultMessage: "Visible only to you",
                                  }),
                                  children: u,
                                }),
                                (0, o.jsx)(S.ms.RadioItem, {
                                  disabled: d,
                                  value: "workspace",
                                  onSelect: () => r.setFieldValue("shareSettings", "workspace"),
                                  SubText: (0, o.jsx)(m.A, {
                                    id: "settings.cloudEnvironments.sharing.workspace.description",
                                    defaultMessage: "Visible to people in your workspace",
                                  }),
                                  children: g,
                                }),
                              ],
                            }),
                          }),
                        }),
                        (0, o.jsx)(I.ic, {
                          variant: "stacked",
                          label: (0, o.jsx)(m.A, {
                            id: "settings.cloudEnvironments.editor.sharing.editors",
                            defaultMessage: "Add additional editors",
                          }),
                          description:
                            "workspace" === e.shareSettings
                              ? (0, o.jsx)(m.A, {
                                  id: "settings.cloudEnvironments.sharing.editors.description",
                                  defaultMessage:
                                    "Add one email per line. Users will be able to edit or delete this environment, or add and remove editors. The environment creator, and ChatGPT Workspace Admins, always have edit access.",
                                })
                              : (0, o.jsx)(m.A, {
                                  id: "settings.cloudEnvironments.sharing.editors.private",
                                  defaultMessage: "Share this environment with your workspace to add editors",
                                }),
                          control: (0, o.jsx)(_.TM, {
                            "aria-invalid": !!(0, L.FJ)(e).shareTargets,
                            "aria-label": c.formatMessage({
                              id: "settings.cloudEnvironments.editor.sharing.editors.aria",
                              defaultMessage: "Additional editors",
                            }),
                            autoResize: !0,
                            disabled: d || "private" === e.shareSettings,
                            placeholder: c.formatMessage({
                              id: "settings.cloudEnvironments.editor.sharing.editors.placeholder",
                              defaultMessage: "user@example.com",
                            }),
                            rows: 3,
                            value: e.shareTargets.join("\n"),
                            variant: "compact",
                            onChange: (e) =>
                              r.setFieldValue("shareTargets", "" === e.target.value ? [] : e.target.value.split("\n")),
                          }),
                        }),
                      ],
                    }),
                  }),
                  (0, L.FJ)(e).shareTargets
                    ? (0, o.jsx)(N.X.Footer, {
                        children: (0, o.jsx)("span", {
                          role: "alert",
                          className: "text-danger",
                          children: (0, o.jsx)(m.A, {
                            id: "settings.cloudEnvironments.sharing.invalidEmail",
                            defaultMessage: "Enter a valid email address for each editor",
                          }),
                        }),
                      })
                    : null,
                ],
              })),
            (i[2] = r),
            (i[3] = c),
            (i[4] = d),
            (i[5] = n))
          : (n = i[5]),
        i[6] !== r.Subscribe || i[7] !== n
          ? ((a = (0, o.jsx)(r.Subscribe, { selector: q, children: n })), (i[6] = r.Subscribe), (i[7] = n), (i[8] = a))
          : (a = i[8]),
        a
      )
    }
    function q(e) {
      return e.values
    }
    var O = s("iNGw"),
      $ = s.n(O),
      K = s("F0xz")
    function B(e) {
      let t,
        s = (0, l.c)(2),
        { children: n } = e
      return (
        s[0] !== n
          ? ((t = (0, o.jsx)("div", { className: "w-72 max-w-full", children: n })), (s[0] = n), (s[1] = t))
          : (t = s[1]),
        t
      )
    }
    var H = s("XLSl")
    function X(e) {
      let t,
        s,
        n,
        a = (0, l.c)(8),
        { form: i, isPending: r, showDomainScopedSecrets: d } = e
      return (
        a[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, o.jsx)(N.X.Header, {
              title: (0, o.jsx)(m.A, {
                id: "settings.cloudEnvironments.editor.variables",
                defaultMessage: "Variables and secrets",
              }),
            })),
            (a[0] = t))
          : (t = a[0]),
        a[1] !== i || a[2] !== r || a[3] !== d
          ? ((s = (e) => {
              let t = (0, L.FJ)(e)
              return (0, o.jsxs)(o.Fragment, {
                children: [
                  (0, o.jsx)(Y, {
                    entries: e.environmentVariables,
                    hideLanguageVersions: e.machineId === L.a_,
                    error: t.environmentVariables
                      ? (0, o.jsx)(m.A, {
                          id: "settings.cloudEnvironments.editor.variables.invalid",
                          defaultMessage: "Variable names and values are required, and names must be unique",
                        })
                      : void 0,
                    isPending: r,
                    label: (0, o.jsx)(m.A, {
                      id: "settings.cloudEnvironments.editor.environmentVariables",
                      defaultMessage: "Environment variables",
                    }),
                    onChange: (e) => i.setFieldValue("environmentVariables", e),
                  }),
                  (0, o.jsx)(J, {
                    entries: e.secrets,
                    domainScoped: e.enableAuthtranslator,
                    showDomainScopedSecrets: d,
                    onDomainScopedChange: (e) => i.setFieldValue("enableAuthtranslator", e),
                    error: t.secrets
                      ? (0, o.jsx)(m.A, {
                          id: "settings.cloudEnvironments.editor.secrets.invalid",
                          defaultMessage:
                            "Secret keys and values are required, and key and domain combinations must be unique. Renaming a global secret requires a new value",
                        })
                      : void 0,
                    isPending: r,
                    onChange: (e) => i.setFieldValue("secrets", e),
                  }),
                ],
              })
            }),
            (a[1] = i),
            (a[2] = r),
            (a[3] = d),
            (a[4] = s))
          : (s = a[4]),
        a[5] !== i.Subscribe || a[6] !== s
          ? ((n = (0, o.jsxs)(N.X, {
              children: [
                t,
                (0, o.jsx)(N.X.Content, { children: (0, o.jsx)(i.Subscribe, { selector: Z, children: s }) }),
              ],
            })),
            (a[5] = i.Subscribe),
            (a[6] = s),
            (a[7] = n))
          : (n = a[7]),
        n
      )
    }
    function Z(e) {
      return e.values
    }
    function Y(e) {
      let t,
        s,
        n,
        a,
        i,
        r,
        d,
        c,
        u = (0, l.c)(25),
        { entries: g, hideLanguageVersions: p, error: f, isPending: v, label: h, onChange: x } = e,
        b = (0, w.A)()
      u[0] !== g || u[1] !== p ? ((t = p ? $()(g, Q) : null), (u[0] = g), (u[1] = p), (u[2] = t)) : (t = u[2])
      let y = t
      return (
        u[3] !== f
          ? ((s =
              f ??
              (0, o.jsx)(m.A, {
                id: "settings.cloudEnvironments.variables.paste",
                defaultMessage: "Paste .env content into a variable name to add multiple values",
              })),
            (u[3] = f),
            (u[4] = s))
          : (s = u[4]),
        u[5] !== g || u[6] !== x
          ? ((n = () => x([...g, { key: "", value: "" }])), (u[5] = g), (u[6] = x), (u[7] = n))
          : (n = u[7]),
        u[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, o.jsx)(m.A, {
              id: "settings.cloudEnvironments.editor.addVariable",
              defaultMessage: "Add variable",
            })),
            (u[8] = a))
          : (a = u[8]),
        u[9] !== v || u[10] !== n
          ? ((i = (0, o.jsx)(A.$, {
              color: "secondary",
              disabled: v,
              onClick: n,
              size: "toolbar",
              type: "button",
              children: a,
            })),
            (u[9] = v),
            (u[10] = n),
            (u[11] = i))
          : (i = u[11]),
        u[12] !== h || u[13] !== s || u[14] !== i
          ? ((r = (0, o.jsx)(I.ic, { description: s, label: h, control: i })),
            (u[12] = h),
            (u[13] = s),
            (u[14] = i),
            (u[15] = r))
          : (r = u[15]),
        u[16] !== g || u[17] !== b || u[18] !== v || u[19] !== y || u[20] !== x
          ? ((d = g.map((e, t) =>
              y?.[e.key.trim()] === 1 &&
              "" !== e.value.trim() &&
              H.S.some((t) => {
                let { variable: s } = t
                return s === e.key.trim()
              })
                ? null
                : (0, o.jsx)(
                    I.ic,
                    {
                      label: null,
                      variant: "nested",
                      control: (0, o.jsxs)("div", {
                        className: "grid w-full grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-center gap-2",
                        children: [
                          (0, o.jsx)(B, {
                            children: (0, o.jsx)(_.pd, {
                              "aria-label": b.formatMessage({
                                id: "settings.cloudEnvironments.editor.variable.name",
                                defaultMessage: "Variable name",
                              }),
                              disabled: v,
                              value: e.key,
                              onPaste: (e) => ee(e, t, g, x),
                              onChange: (s) => {
                                let { target: n } = s,
                                  { value: a } = n
                                return x(et(g, t, [{ ...e, key: a }]))
                              },
                            }),
                          }),
                          (0, o.jsx)(B, {
                            children: (0, o.jsx)(_.pd, {
                              "aria-label": b.formatMessage({
                                id: "settings.cloudEnvironments.editor.variable.value",
                                defaultMessage: "Variable value",
                              }),
                              disabled: v,
                              value: e.value,
                              onChange: (s) => {
                                let { target: n } = s,
                                  { value: a } = n
                                return x(et(g, t, [{ ...e, value: a }]))
                              },
                            }),
                          }),
                          (0, o.jsx)(A.$, {
                            color: "secondary",
                            disabled: v,
                            onClick: () => x(et(g, t, [])),
                            size: "toolbar",
                            type: "button",
                            children: (0, o.jsx)(m.A, {
                              id: "settings.cloudEnvironments.editor.removeVariable",
                              defaultMessage: "Remove",
                            }),
                          }),
                        ],
                      }),
                    },
                    t,
                  ),
            )),
            (u[16] = g),
            (u[17] = b),
            (u[18] = v),
            (u[19] = y),
            (u[20] = x),
            (u[21] = d))
          : (d = u[21]),
        u[22] !== r || u[23] !== d
          ? ((c = (0, o.jsxs)(z.t, { children: [r, d] })), (u[22] = r), (u[23] = d), (u[24] = c))
          : (c = u[24]),
        c
      )
    }
    function Q(e) {
      let { key: t } = e
      return t.trim()
    }
    function J(e) {
      let t,
        s,
        n,
        a,
        i,
        r,
        d,
        c,
        u,
        g = (0, l.c)(29),
        {
          entries: p,
          error: f,
          isPending: v,
          domainScoped: h,
          showDomainScopedSecrets: x,
          onDomainScopedChange: b,
          onChange: y,
        } = e,
        j = (0, w.A)()
      return (
        g[0] !== f
          ? ((t =
              f ??
              (0, o.jsx)(m.A, {
                id: "settings.cloudEnvironments.secrets.paste",
                defaultMessage: "Paste .env content into a secret key to add multiple secrets",
              })),
            (g[0] = f),
            (g[1] = t))
          : (t = g[1]),
        g[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, o.jsx)(m.A, { id: "settings.cloudEnvironments.editor.secrets", defaultMessage: "Secrets" })),
            (g[2] = s))
          : (s = g[2]),
        g[3] !== p || g[4] !== y
          ? ((n = () => y([...p, { key: "", value: "" }])), (g[3] = p), (g[4] = y), (g[5] = n))
          : (n = g[5]),
        g[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, o.jsx)(m.A, { id: "settings.cloudEnvironments.editor.addSecret", defaultMessage: "Add secret" })),
            (g[6] = a))
          : (a = g[6]),
        g[7] !== v || g[8] !== n
          ? ((i = (0, o.jsx)(A.$, {
              color: "secondary",
              disabled: v,
              onClick: n,
              size: "toolbar",
              type: "button",
              children: a,
            })),
            (g[7] = v),
            (g[8] = n),
            (g[9] = i))
          : (i = g[9]),
        g[10] !== t || g[11] !== i
          ? ((r = (0, o.jsx)(I.ic, { description: t, label: s, control: i })), (g[10] = t), (g[11] = i), (g[12] = r))
          : (r = g[12]),
        g[13] !== h || g[14] !== j || g[15] !== v || g[16] !== b || g[17] !== x
          ? ((d = x
              ? (0, o.jsx)(I.ic, {
                  label: (0, o.jsx)(m.A, {
                    id: "settings.cloudEnvironments.secrets.domainScoped",
                    defaultMessage: "Domain-scoped secrets",
                  }),
                  description: h
                    ? (0, o.jsx)(m.A, {
                        id: "settings.cloudEnvironments.secrets.domainScoped.enabled",
                        defaultMessage:
                          "During tasks, secrets are sent only to their configured domain. Secrets without a domain are available only to setup scripts.",
                      })
                    : (0, o.jsx)(m.A, {
                        id: "settings.cloudEnvironments.secrets.domainScoped.description",
                        defaultMessage: "Limit each secret to requests to a specific domain",
                      }),
                  control: (0, o.jsx)(K.l, {
                    ariaLabel: j.formatMessage({
                      id: "settings.cloudEnvironments.secrets.domainScoped.aria",
                      defaultMessage: "Domain-scoped secrets",
                    }),
                    checked: h,
                    disabled: v,
                    onChange: b,
                  }),
                })
              : null),
            (g[13] = h),
            (g[14] = j),
            (g[15] = v),
            (g[16] = b),
            (g[17] = x),
            (g[18] = d))
          : (d = g[18]),
        g[19] !== h || g[20] !== p || g[21] !== j || g[22] !== v || g[23] !== y
          ? ((c = p.map((e, t) =>
              (0, o.jsx)(
                I.ic,
                {
                  label: null,
                  variant: "nested",
                  control: (0, o.jsxs)("div", {
                    className: "grid w-full grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-center gap-2",
                    children: [
                      (0, o.jsx)(B, {
                        children: (0, o.jsx)(_.pd, {
                          "aria-label": j.formatMessage({
                            id: "settings.cloudEnvironments.editor.secret.name",
                            defaultMessage: "Secret key",
                          }),
                          disabled: v,
                          value: e.key,
                          onPaste: (e) => ee(e, t, p, y),
                          onChange: (s) => {
                            let { target: n } = s,
                              { value: a } = n
                            return y(et(p, t, [{ ...e, key: a }]))
                          },
                        }),
                      }),
                      (0, o.jsx)(B, {
                        children: (0, o.jsx)(_.pd, {
                          "aria-label": j.formatMessage({
                            id: "settings.cloudEnvironments.editor.secret.value",
                            defaultMessage: "Secret value",
                          }),
                          disabled: v,
                          placeholder: e.previousKey
                            ? j.formatMessage({
                                id: "settings.cloudEnvironments.editor.secret.keepPlaceholder",
                                defaultMessage: "Leave unchanged to keep",
                              })
                            : void 0,
                          type: "password",
                          value: e.value,
                          onChange: (s) => {
                            let { target: n } = s,
                              { value: a } = n
                            return y(et(p, t, [{ ...e, value: a }]))
                          },
                        }),
                      }),
                      (0, o.jsx)(A.$, {
                        color: "secondary",
                        disabled: v,
                        onClick: () => y(et(p, t, [])),
                        size: "toolbar",
                        type: "button",
                        children: (0, o.jsx)(m.A, {
                          id: "settings.cloudEnvironments.editor.removeSecret",
                          defaultMessage: "Remove",
                        }),
                      }),
                      h
                        ? (0, o.jsx)("div", {
                            className: "col-span-2",
                            children: (0, o.jsx)(B, {
                              children: (0, o.jsx)(_.pd, {
                                "aria-label": j.formatMessage({
                                  id: "settings.cloudEnvironments.editor.secret.domain",
                                  defaultMessage: "Secret domain",
                                }),
                                disabled: v,
                                placeholder: j.formatMessage({
                                  id: "settings.cloudEnvironments.editor.secret.domainPlaceholder",
                                  defaultMessage: "Optional domain",
                                }),
                                value: e.domain ?? "",
                                onChange: (s) => {
                                  let { target: n } = s,
                                    { value: a } = n
                                  return y(et(p, t, [{ ...e, domain: a }]))
                                },
                              }),
                            }),
                          })
                        : null,
                    ],
                  }),
                },
                `${e.previousKey ?? "new"}-${t}`,
              ),
            )),
            (g[19] = h),
            (g[20] = p),
            (g[21] = j),
            (g[22] = v),
            (g[23] = y),
            (g[24] = c))
          : (c = g[24]),
        g[25] !== r || g[26] !== d || g[27] !== c
          ? ((u = (0, o.jsxs)(z.t, { children: [r, d, c] })), (g[25] = r), (g[26] = d), (g[27] = c), (g[28] = u))
          : (u = g[28]),
        u
      )
    }
    function ee(e, t, s, n) {
      let a = (function (e) {
        let t = []
        for (let s of e.split(/\r?\n/)) {
          let e = s.trim()
          if (!e || e.startsWith("#") || e.startsWith(";")) continue
          let n = /^(?:export\s+)?([\w.-]+)\s*=\s*(.*)$/.exec(e)
          if (null == n) return []
          let a = n[2]
          if (a.startsWith('"') || a.startsWith("'")) {
            let e = /^(["'])(.*)\1\s*(?:#.*)?$/.exec(a)
            if (null == e) return []
            a = e[2]
          } else a = a.replace(/(^|[^\\])#.*$/, "$1").trim()
          t.push({ key: n[1], value: a })
        }
        return t
      })(e.clipboardData.getData("text/plain"))
      0 !== a.length && (e.preventDefault(), n(et(s, t, [{ ...s[t], ...a[0] }, ...a.slice(1)])))
    }
    function et(e, t, s) {
      return [...e.slice(0, t), ...s, ...e.slice(t + 1)]
    }
    var es = s("OFP1"),
      en = s("MM0V"),
      ea = s("ZtSy"),
      ei = s("EShr")
    let er = [
      {
        value: "none",
        label: (0, j.zR)({ id: "settings.cloudEnvironments.network.preset.none", defaultMessage: "Custom domains" }),
      },
      {
        value: "codex",
        label: (0, j.zR)({
          id: "settings.cloudEnvironments.network.preset.dependencies",
          defaultMessage: "Common dependencies",
        }),
      },
      {
        value: "all",
        label: (0, j.zR)({ id: "settings.cloudEnvironments.network.preset.all", defaultMessage: "All domains" }),
      },
    ]
    function eo(e) {
      let t,
        s,
        n,
        a,
        i = (0, l.c)(18),
        { form: r, isPending: d, inDialog: c } = e,
        p = void 0 !== c && c,
        f = (0, w.A)(),
        v = (0, g.useId)(),
        { accountId: h, planAtLogin: x } = (0, k.As)()
      i[0] !== x ? ((t = (0, T.Hw)(x) || (0, V.o)(x)), (i[0] = x), (i[1] = t)) : (t = i[1])
      let b = t,
        y = b && null != h
      i[2] !== y ? ((s = { enabled: y }), (i[2] = y), (i[3] = s)) : (s = i[3])
      let { data: j, isPending: M, isError: E, refetch: C } = (0, u._U)(es.Jk, h ?? "", s),
        P = b && (null == h || M),
        F = b && E,
        R = b && null != j && !j.beta_settings.codex_agent_network_access,
        G = d || P || F || R
      return (
        i[4] !== R ||
        i[5] !== G ||
        i[6] !== v ||
        i[7] !== F ||
        i[8] !== r ||
        i[9] !== p ||
        i[10] !== f ||
        i[11] !== d ||
        i[12] !== P ||
        i[13] !== C
          ? ((n = (e) => {
              let t,
                s = e ?? { mode: "off" },
                n = null != (0, L.FJ)(r.state.values).agentNetworkAccess,
                a = er.find((e) => e.value === (s.preset_allowlist ?? "none")) ?? er[0]
              return (
                (t = P
                  ? (0, o.jsx)(m.A, {
                      id: "settings.cloudEnvironments.network.policy.loading",
                      defaultMessage: "Checking workspace network policy\u2026",
                    })
                  : F
                    ? (0, o.jsx)(m.A, {
                        id: "settings.cloudEnvironments.network.policy.error",
                        defaultMessage: "Couldn\u2019t check your workspace network policy",
                      })
                    : R
                      ? (0, o.jsx)(m.A, {
                          id: "settings.cloudEnvironments.network.policy.blocked",
                          defaultMessage: "Your workspace doesn\u2019t allow internet access after setup",
                        })
                      : "off" === s.mode
                        ? (0, o.jsx)(m.A, {
                            id: "settings.cloudEnvironments.network.off.description",
                            defaultMessage:
                              "Internet access will be disabled after setup. Codex will only be able to use dependencies installed by the setup script.",
                          })
                        : (0, o.jsx)(m.A, {
                            id: "settings.cloudEnvironments.editor.network.mode.description",
                            defaultMessage: "Controls internet access after setup completes",
                          })),
                (0, o.jsxs)(N.X, {
                  children: [
                    (0, o.jsx)(N.X.Header, {
                      title: (0, o.jsx)(m.A, {
                        id: "settings.cloudEnvironments.editor.network",
                        defaultMessage: "Agent internet access",
                      }),
                    }),
                    (0, o.jsxs)(N.X.Content, {
                      children: [
                        (0, o.jsxs)(z.t, {
                          children: [
                            (0, o.jsx)(I.ic, {
                              label: (0, o.jsx)(m.A, {
                                id: "settings.cloudEnvironments.editor.network.mode",
                                defaultMessage: "Access",
                              }),
                              description: t,
                              control: (0, o.jsx)(ei.T, {
                                ariaLabel: f.formatMessage({
                                  id: "settings.cloudEnvironments.editor.network.aria",
                                  defaultMessage: "Agent internet access",
                                }),
                                options: [
                                  {
                                    id: "off",
                                    label: (0, o.jsx)(m.A, {
                                      id: "settings.cloudEnvironments.network.off",
                                      defaultMessage: "Off",
                                    }),
                                    disabled: d,
                                  },
                                  {
                                    id: "on",
                                    label: (0, o.jsx)(m.A, {
                                      id: "settings.cloudEnvironments.network.on",
                                      defaultMessage: "On",
                                    }),
                                    disabled: G,
                                  },
                                ],
                                selectedId: "off" === s.mode ? "off" : "on",
                                onSelect: (e) =>
                                  r.setFieldValue("agentNetworkAccess", {
                                    ...s,
                                    mode: e,
                                    preset_allowlist: s.preset_allowlist ?? "codex",
                                  }),
                              }),
                            }),
                            F
                              ? (0, o.jsx)(I.ic, {
                                  label: null,
                                  control: (0, o.jsx)(A.$, {
                                    color: "secondary",
                                    size: "toolbar",
                                    type: "button",
                                    onClick: () => void C(),
                                    children: (0, o.jsx)(m.A, {
                                      id: "settings.cloudEnvironments.network.policy.retry",
                                      defaultMessage: "Retry",
                                    }),
                                  }),
                                })
                              : null,
                            "off" !== s.mode
                              ? (0, o.jsxs)(o.Fragment, {
                                  children: [
                                    (0, o.jsx)(I.ic, {
                                      description: (0, o.jsx)(m.A, {
                                        id: "settings.cloud.domainAccess.help",
                                        defaultMessage: "Choose which domains the environment can reach",
                                      }),
                                      label: (0, o.jsx)(m.A, {
                                        id: "settings.cloudEnvironments.network.preset",
                                        defaultMessage: "Domain access",
                                      }),
                                      controlSizing: "grow",
                                      control: (0, o.jsxs)("span", {
                                        className: "flex flex-wrap items-center justify-end gap-2",
                                        children: [
                                          (0, o.jsx)(S.Ab, {
                                            triggerButton: (0, o.jsx)(D.vg, {
                                              disabled: G,
                                              "aria-label": f.formatMessage({
                                                id: "settings.cloudEnvironments.network.preset.aria",
                                                defaultMessage: "Domain access",
                                              }),
                                              children: (0, o.jsx)(m.A, { ...a.label }),
                                            }),
                                            children: (0, o.jsx)(S.ms.RadioGroup, {
                                              value: s.preset_allowlist ?? "none",
                                              children: er.map((e) =>
                                                (0, o.jsx)(
                                                  S.ms.RadioItem,
                                                  {
                                                    value: e.value,
                                                    onSelect: () =>
                                                      r.setFieldValue("agentNetworkAccess", {
                                                        ...s,
                                                        preset_allowlist: e.value,
                                                      }),
                                                    children: (0, o.jsx)(m.A, { ...e.label }),
                                                  },
                                                  e.value,
                                                ),
                                              ),
                                            }),
                                          }),
                                          (0, o.jsx)(ea.G, {
                                            appearance: "secondary",
                                            href: "https://developers.openai.com/codex/cloud/internet-access#preset-domain-lists",
                                            initiator: "external_link",
                                            openTarget: p ? "external-browser" : void 0,
                                            children: (0, o.jsx)(m.A, {
                                              id: "settings.cloudEnvironments.network.domainDetails",
                                              defaultMessage: "Domain details",
                                            }),
                                          }),
                                        ],
                                      }),
                                    }),
                                    "all" !== s.preset_allowlist
                                      ? (0, o.jsx)(I.ic, {
                                          label: (0, o.jsx)(m.A, {
                                            id: "settings.cloudEnvironments.editor.network.allowedDomains",
                                            defaultMessage: "Allowed domains",
                                          }),
                                          description: n
                                            ? (0, o.jsx)("span", {
                                                id: v,
                                                role: "alert",
                                                className: "text-danger",
                                                children: (0, o.jsx)(m.A, {
                                                  id: "settings.cloudEnvironments.network.domains.required",
                                                  defaultMessage:
                                                    "Enter at least one allowed domain, or choose a different domain preset",
                                                }),
                                              })
                                            : (0, o.jsx)(m.A, {
                                                id: "settings.cloudEnvironments.network.domains.help",
                                                defaultMessage: "Separate domains with commas",
                                              }),
                                          control: (0, o.jsx)(B, {
                                            children: (0, o.jsx)(_.pd, {
                                              "aria-label": f.formatMessage({
                                                id: "settings.cloudEnvironments.editor.network.allowedDomains.aria",
                                                defaultMessage: "Allowed domains",
                                              }),
                                              disabled: G,
                                              "aria-invalid": n,
                                              "aria-describedby": n ? v : void 0,
                                              value: s.allowlist_domains ?? "",
                                              onChange: (e) =>
                                                r.setFieldValue("agentNetworkAccess", {
                                                  ...s,
                                                  allowlist_domains: e.target.value,
                                                }),
                                            }),
                                          }),
                                        })
                                      : null,
                                    (0, o.jsx)(I.ic, {
                                      label: (0, o.jsx)(m.A, {
                                        id: "settings.cloudEnvironments.network.methods",
                                        defaultMessage: "Read-only HTTP methods",
                                      }),
                                      description: (0, o.jsx)(m.A, {
                                        id: "settings.cloudEnvironments.network.methods.description",
                                        defaultMessage: "Allow only GET, HEAD, and OPTIONS",
                                      }),
                                      control: (0, o.jsx)(K.l, {
                                        ariaLabel: f.formatMessage({
                                          id: "settings.cloudEnvironments.network.methods.aria",
                                          defaultMessage: "Read-only HTTP methods",
                                        }),
                                        checked: s.safe_methods_only ?? !1,
                                        disabled: G,
                                        onChange: (e) =>
                                          r.setFieldValue("agentNetworkAccess", { ...s, safe_methods_only: e }),
                                      }),
                                    }),
                                  ],
                                })
                              : null,
                          ],
                        }),
                        null,
                        "off" === s.mode || P || F || R
                          ? null
                          : (0, o.jsx)(en.l, {
                              variant: "settings",
                              layout: "vertical",
                              type: "caution",
                              ariaLive: "polite",
                              title: (0, o.jsx)(m.A, {
                                id: "settings.cloudEnvironments.network.risks.title",
                                defaultMessage: "Enabling internet access exposes your environment to security risks",
                              }),
                              content: (0, o.jsx)(m.A, {
                                id: "settings.cloudEnvironments.network.risks.description",
                                defaultMessage:
                                  "These include prompt injection, exfiltration of code or secrets, inclusion of malware or vulnerabilities, or use of content with license restrictions. <docs>See the docs</docs> for an example exfiltration attack.{br}{br}To mitigate risks, only allow necessary domains and methods, and always review Codex's outputs and work log.",
                                values: {
                                  br: (0, o.jsx)("br", {}),
                                  docs: (e) =>
                                    (0, o.jsx)(ea.G, {
                                      appearance: "inherit",
                                      underline: "always",
                                      href: "https://developers.openai.com/codex/cloud/internet-access#risks-of-agent-internet-access",
                                      initiator: "external_link",
                                      openTarget: p ? "external-browser" : void 0,
                                      children: e,
                                    }),
                                },
                              }),
                            }),
                      ],
                    }),
                  ],
                })
              )
            }),
            (i[4] = R),
            (i[5] = G),
            (i[6] = v),
            (i[7] = F),
            (i[8] = r),
            (i[9] = p),
            (i[10] = f),
            (i[11] = d),
            (i[12] = P),
            (i[13] = C),
            (i[14] = n))
          : (n = i[14]),
        i[15] !== r.Subscribe || i[16] !== n
          ? ((a = (0, o.jsx)(r.Subscribe, { selector: el, children: n })),
            (i[15] = r.Subscribe),
            (i[16] = n),
            (i[17] = a))
          : (a = i[17]),
        a
      )
    }
    function el(e) {
      return e.values.agentNetworkAccess
    }
    var ed = s("S5Ho"),
      ec = s("evwP")
    let eu = (0, E._)(async () => (await s.e(449295).then(() => s("BExl"))).CloudEnvironmentRepositoryPicker, {
      fallback: (0, o.jsx)(ec.W, {
        layout: "settings-row",
        children: (0, o.jsx)(p.L3, {
          children: (0, o.jsx)(m.A, {
            id: "settings.cloudEnvironments.editor.repository.loading",
            defaultMessage: "Loading repositories\u2026",
          }),
        }),
      }),
      errorFallback: (0, o.jsx)(ec.W, {
        layout: "settings-row",
        children: (0, o.jsx)(p.L3, {
          children: (0, o.jsx)(m.A, {
            id: "settings.cloudEnvironments.editor.repository.loadFailed",
            defaultMessage: "Couldn\u2019t open the repository picker. Reload the app and try again",
          }),
        }),
      }),
    })
    function eg(e) {
      let t,
        s,
        n = (0, l.c)(8),
        { form: a, isPending: i, preferredConnectorId: r } = e,
        [d, c] = (0, g.useState)(!1)
      return (
        n[0] !== a || n[1] !== i || n[2] !== d || n[3] !== r
          ? ((t = (e) => {
              let { githubConnectorId: t, repositoryName: s } = e
              return (0, o.jsxs)(o.Fragment, {
                children: [
                  (0, o.jsx)(D.vg, {
                    disabled: i,
                    onClick: () => c(!0),
                    children:
                      s ||
                      (0, o.jsx)(m.A, {
                        id: "settings.cloudEnvironments.editor.repository.select",
                        defaultMessage: "Select a repository",
                      }),
                  }),
                  d
                    ? (0, o.jsx)(ep, {
                        isPending: i,
                        preferredConnectorId: t ?? r,
                        onClose: () => c(!1),
                        onSelect: (e) => {
                          let { connectorId: t, repository: n } = e
                          ;(a.setFieldValue("label", (0, L.Hr)(n.repository_full_name, a.getFieldValue("label"), s)),
                            a.setFieldValue("githubConnectorId", t),
                            a.setFieldValue("repositoryId", n.id),
                            a.setFieldValue("repositoryName", n.repository_full_name),
                            c(!1))
                        },
                      })
                    : null,
                ],
              })
            }),
            (n[0] = a),
            (n[1] = i),
            (n[2] = d),
            (n[3] = r),
            (n[4] = t))
          : (t = n[4]),
        n[5] !== a.Subscribe || n[6] !== t
          ? ((s = (0, o.jsx)(a.Subscribe, { selector: em, children: t })), (n[5] = a.Subscribe), (n[6] = t), (n[7] = s))
          : (s = n[7]),
        s
      )
    }
    function em(e) {
      return { githubConnectorId: e.values.githubConnectorId, repositoryName: e.values.repositoryName }
    }
    function ep(e) {
      let t,
        s,
        n,
        a,
        i,
        r,
        d,
        c,
        u = (0, l.c)(17),
        { isPending: g, preferredConnectorId: v, onClose: h, onSelect: x } = e
      return (
        u[0] !== h
          ? ((t = (e) => {
              e || h()
            }),
            (u[0] = h),
            (u[1] = t))
          : (t = u[1]),
        u[2] === Symbol.for("react.memo_cache_sentinel") ? ((s = []), (u[2] = s)) : (s = u[2]),
        u[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, o.jsx)(p.L3, {
              className: "heading-lg font-semibold",
              children: (0, o.jsx)(m.A, {
                id: "settings.cloudEnvironments.editor.repository.dialogTitle",
                defaultMessage: "Choose a repository",
              }),
            })),
            (u[3] = n))
          : (n = u[3]),
        u[4] !== g || u[5] !== x || u[6] !== v
          ? ((a = (0, o.jsx)(eu, {
              disabled: g,
              preferredConnectorId: v,
              selectionMode: "single",
              selectedRepositoryIds: s,
              header: n,
              onChange: x,
            })),
            (u[4] = g),
            (u[5] = x),
            (u[6] = v),
            (u[7] = a))
          : (a = u[7]),
        u[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, o.jsx)(m.A, {
              id: "settings.cloudEnvironments.editor.repository.cancel",
              defaultMessage: "Cancel",
            })),
            (u[8] = i))
          : (i = u[8]),
        u[9] !== h
          ? ((r = (0, o.jsx)(f.Es, {
              expandSingleButton: !1,
              children: (0, o.jsx)(A.$, {
                color: "secondary",
                onClick: h,
                size: "dialog",
                type: "button",
                children: i,
              }),
            })),
            (u[9] = h),
            (u[10] = r))
          : (r = u[10]),
        u[11] !== a || u[12] !== r
          ? ((d = (0, o.jsxs)(f.R4, { size: "viewport", children: [a, r] })), (u[11] = a), (u[12] = r), (u[13] = d))
          : (d = u[13]),
        u[14] !== t || u[15] !== d
          ? ((c = (0, o.jsx)(p.lG, { open: !0, size: "beacon", onOpenChange: t, children: d })),
            (u[14] = t),
            (u[15] = d),
            (u[16] = c))
          : (c = u[16]),
        c
      )
    }
    function ef(e) {
      let t,
        s,
        n = (0, l.c)(7),
        { form: a, isPending: i } = e,
        r = (0, w.A)()
      return (
        n[0] !== a || n[1] !== r || n[2] !== i
          ? ((t = (e) => {
              let t = e.autoSetupSettings?.use_auto_setup ?? "" === e.setupCommands,
                s = e.cacheSettings?.post_setup_cache_enabled ?? !1
              return (0, o.jsxs)(N.X, {
                children: [
                  (0, o.jsx)(N.X.Header, {
                    title: (0, o.jsx)(m.A, {
                      id: "settings.cloudEnvironments.editor.setup.title",
                      defaultMessage: "Code execution",
                    }),
                  }),
                  (0, o.jsx)(N.X.Content, {
                    children: (0, o.jsxs)(z.t, {
                      children: [
                        (0, o.jsx)(I.ic, {
                          label: (0, o.jsx)(m.A, {
                            id: "settings.cloudEnvironments.editor.runtime.cache",
                            defaultMessage: "Container Caching",
                          }),
                          description: (0, o.jsx)(m.A, {
                            id: "settings.cloudEnvironments.editor.setup.cache.description",
                            defaultMessage:
                              "Speed up container start by caching state after running the setup script. Maintenance scripts are run before every task.",
                          }),
                          control: (0, o.jsx)(K.l, {
                            ariaLabel: r.formatMessage({
                              id: "settings.cloudEnvironments.editor.runtime.cache.aria",
                              defaultMessage: "Container Caching",
                            }),
                            checked: s,
                            disabled: i,
                            onChange: (e) => a.setFieldValue("cacheSettings", { post_setup_cache_enabled: e }),
                          }),
                        }),
                        (0, o.jsx)(I.ic, {
                          label: (0, o.jsx)(m.A, {
                            id: "settings.cloudEnvironments.editor.setup.mode",
                            defaultMessage: "Setup script",
                          }),
                          description: t
                            ? (0, o.jsx)(m.A, {
                                id: "settings.cloudEnvironments.editor.setup.automatic.description",
                                defaultMessage:
                                  "Runs the install commands like npm install for common package managers",
                              })
                            : (0, o.jsx)(m.A, {
                                id: "settings.cloudEnvironments.editor.setup.manual.description",
                                defaultMessage: "Run your own setup script after the repository is cloned",
                              }),
                          control: (0, o.jsx)(ei.T, {
                            ariaLabel: r.formatMessage({
                              id: "settings.cloudEnvironments.editor.setup.mode.aria",
                              defaultMessage: "Setup script mode",
                            }),
                            selectedId: t ? "automatic" : "manual",
                            options: [
                              {
                                id: "automatic",
                                disabled: i,
                                label: (0, o.jsx)(m.A, {
                                  id: "settings.cloudEnvironments.editor.setup.automatic",
                                  defaultMessage: "Automatic",
                                }),
                              },
                              {
                                id: "manual",
                                disabled: i,
                                label: (0, o.jsx)(m.A, {
                                  id: "settings.cloudEnvironments.editor.setup.manual",
                                  defaultMessage: "Manual",
                                }),
                              },
                            ],
                            onSelect: (e) =>
                              a.setFieldValue("autoSetupSettings", { use_auto_setup: "automatic" === e }),
                          }),
                        }),
                        t
                          ? null
                          : (0, o.jsx)(I.ic, {
                              variant: "stacked",
                              label: null,
                              description: (0, o.jsx)(m.A, {
                                id: "settings.cloudEnvironments.editor.setup.network",
                                defaultMessage:
                                  "Network access is available during setup, even when agent internet access is off",
                              }),
                              control: (0, o.jsx)(_.TM, {
                                "aria-label": r.formatMessage({
                                  id: "settings.cloudEnvironments.editor.setup.aria",
                                  defaultMessage: "Setup script",
                                }),
                                autoResize: !0,
                                disabled: i,
                                rows: 3,
                                value: e.setupCommands,
                                variant: "compact",
                                onChange: (e) => a.setFieldValue("setupCommands", e.target.value),
                              }),
                            }),
                        s && !t
                          ? (0, o.jsx)(I.ic, {
                              variant: "stacked",
                              label: (0, o.jsx)(m.A, {
                                id: "settings.cloudEnvironments.editor.maintenance",
                                defaultMessage: "Maintenance script",
                              }),
                              description: (0, o.jsx)(m.A, {
                                id: "settings.cloudEnvironments.editor.maintenance.description",
                                defaultMessage: "Runs before every task when using a cached container",
                              }),
                              control: (0, o.jsx)(_.TM, {
                                "aria-label": r.formatMessage({
                                  id: "settings.cloudEnvironments.editor.maintenance.aria",
                                  defaultMessage: "Maintenance script",
                                }),
                                autoResize: !0,
                                disabled: i,
                                rows: 3,
                                value: e.maintenanceSetupCommands,
                                variant: "compact",
                                onChange: (e) => a.setFieldValue("maintenanceSetupCommands", e.target.value),
                              }),
                            })
                          : null,
                      ],
                    }),
                  }),
                ],
              })
            }),
            (n[0] = a),
            (n[1] = r),
            (n[2] = i),
            (n[3] = t))
          : (t = n[3]),
        n[4] !== a.Subscribe || n[5] !== t
          ? ((s = (0, o.jsx)(a.Subscribe, { selector: ev, children: t })), (n[4] = a.Subscribe), (n[5] = t), (n[6] = s))
          : (s = n[6]),
        s
      )
    }
    function ev(e) {
      return e.values
    }
    let eh = (0, E._)(async () => (await s.e(279879).then(() => s("WM1a"))).CloudEnvironmentPackagesDialog)
    function ex(e) {
      let t,
        s = (0, l.c)(14),
        { ref: n, environment: a, initialRepository: i, inDialog: r, requestContext: d, onCancel: c, onSaved: u } = e,
        g = void 0 !== r && r
      if (null == a) {
        let e
        return (
          s[0] !== g || s[1] !== i || s[2] !== c || s[3] !== u || s[4] !== n || s[5] !== d
            ? ((e = (0, o.jsx)(eb, {
                ref: n,
                initialRepository: i,
                inDialog: g,
                requestContext: d,
                onCancel: c,
                onSaved: u,
              })),
              (s[0] = g),
              (s[1] = i),
              (s[2] = c),
              (s[3] = u),
              (s[4] = n),
              (s[5] = d),
              (s[6] = e))
            : (e = s[6]),
          e
        )
      }
      return (
        s[7] !== a || s[8] !== g || s[9] !== c || s[10] !== u || s[11] !== n || s[12] !== d
          ? ((t = (0, o.jsx)(ey, {
              ref: n,
              environment: a,
              inDialog: g,
              requestContext: d,
              onCancel: c,
              onSaved: u,
              preferredConnectorId: null,
            })),
            (s[7] = a),
            (s[8] = g),
            (s[9] = c),
            (s[10] = u),
            (s[11] = n),
            (s[12] = d),
            (s[13] = t))
          : (t = s[13]),
        t
      )
    }
    function eb(e) {
      let t,
        s = (0, l.c)(8),
        { ref: n, initialRepository: a, inDialog: i, requestContext: r, onCancel: d, onSaved: c } = e,
        u = void 0 !== i && i,
        g = (0, U.wJ)(),
        m = a?.githubConnectorId ?? g.data?.preferred_github_connector_id ?? null
      return (
        s[0] !== u || s[1] !== a || s[2] !== d || s[3] !== c || s[4] !== n || s[5] !== r || s[6] !== m
          ? ((t = (0, o.jsx)(ey, {
              ref: n,
              environment: null,
              initialRepository: a,
              inDialog: u,
              requestContext: r,
              onCancel: d,
              onSaved: c,
              preferredConnectorId: m,
            })),
            (s[0] = u),
            (s[1] = a),
            (s[2] = d),
            (s[3] = c),
            (s[4] = n),
            (s[5] = r),
            (s[6] = m),
            (s[7] = t))
          : (t = s[7]),
        t
      )
    }
    function ey(e) {
      let t,
        s,
        n,
        a,
        i,
        r,
        d,
        c,
        p,
        f,
        b,
        j,
        E,
        U = (0, l.c)(52),
        {
          ref: q,
          environment: O,
          initialRepository: $,
          inDialog: K,
          requestContext: H,
          onCancel: Z,
          onSaved: Y,
          preferredConnectorId: Q,
        } = e,
        J = void 0 !== K && K,
        ee = (0, u.gh)(v.u),
        et = (0, w.A)(),
        es = (0, g.useId)(),
        en = (0, g.useId)(),
        ea = (0, g.useId)(),
        ei = (0, g.useId)(),
        [er, el] = (0, g.useState)(!1),
        { data: ec, error: eu, isError: em, refetch: ep } = (0, M.sw)()
      U[0] !== ec || U[1] !== eu
        ? ((t = null != ec || G.FetchError.hasStatus(eu, 404)), (U[0] = ec), (U[1] = eu), (U[2] = t))
        : (t = U[2])
      let ev = t,
        [ex, eb] = (0, g.useState)(!1),
        [ey, eM] = (0, g.useState)(!1)
      U[3] === Symbol.for("react.memo_cache_sentinel")
        ? ((s = (0, o.jsx)(m.A, {
            id: "settings.cloudEnvironments.editor.machine.universal",
            defaultMessage: "Universal",
          })),
          (U[3] = s))
        : (s = U[3])
      let eA = s,
        { planAtLogin: eS } = (0, k.As)(),
        eE = (0, u.Ul)(ed.H$),
        e_ = (0, u.Ul)(ed.mK),
        eC = (0, u.Ul)(ed.N5),
        eN = (0, R.Zj)("479474474")
      U[4] !== eS ? ((n = (0, T.Hw)(eS) || (0, V.o)(eS)), (U[4] = eS), (U[5] = n)) : (n = U[5])
      let eI = n,
        eD = O ?? void 0,
        ez = eI ? "workspace" : "private"
      U[6] !== $ || U[7] !== Q || U[8] !== eD || U[9] !== ez
        ? ((a = (0, L.PE)(eD, Q, $, ez)), (U[6] = $), (U[7] = Q), (U[8] = eD), (U[9] = ez), (U[10] = a))
        : (a = U[10])
      let eP = (0, h.m)({
          defaultValues: a,
          onSubmit: (e) => {
            let { value: t } = e
            if (
              (0, L.hw)(t, eE.data?.some((e) => e.id === t.machineId) === !0, O?.machine_id, ec, O?.id) &&
              (ev || t.label.trim() === O?.label)
            ) {
              if (null == O)
                return void e_.mutate(
                  { requestBody: (0, L.o4)(t), requestContext: H },
                  {
                    onSuccess: (e) => {
                      H?.signal.aborted ||
                        (ee
                          .get(C.Id)
                          .success(
                            et.formatMessage({
                              id: "settings.cloudEnvironments.create.success",
                              defaultMessage: "Created cloud environment",
                            }),
                          ),
                        eP.reset(t),
                        Y(e.id, t, e))
                    },
                    onError: () => {
                      H?.signal.aborted ||
                        ee
                          .get(C.Id)
                          .danger(
                            et.formatMessage({
                              id: "settings.cloudEnvironments.create.error",
                              defaultMessage: "Unable to create cloud environment",
                            }),
                            { errorAnalytics: { toastId: "wham_mutations_failed_to_create_environment" } },
                          )
                    },
                  },
                )
              eC.mutate(
                { environmentId: O.id, requestBody: (0, L.Zc)(t, O), requestContext: H },
                {
                  onSuccess: (e) => {
                    H?.signal.aborted ||
                      (ee
                        .get(C.Id)
                        .success(
                          et.formatMessage({
                            id: "settings.cloudEnvironments.update.success",
                            defaultMessage: "Updated cloud environment",
                          }),
                        ),
                      eP.reset(t),
                      Y(O.id, t, e))
                  },
                  onError: () => {
                    H?.signal.aborted ||
                      ee
                        .get(C.Id)
                        .danger(
                          et.formatMessage({
                            id: "settings.cloudEnvironments.update.error",
                            defaultMessage: "Unable to update cloud environment. Reload and try again",
                          }),
                          { errorAnalytics: { toastId: "wham_edit_environment_failed_to_update_environment" } },
                        )
                  },
                },
              )
            }
          },
        }),
        eF = e_.isPending || eC.isPending,
        eR = (0, x.d)(eP.store, ej)
      ;((0, F.iv)(es, eR || eF),
        U[11] !== eR || U[12] !== eF || U[13] !== Z
          ? ((i = () => {
              eF || (eR ? el(!0) : Z())
            }),
            (U[11] = eR),
            (U[12] = eF),
            (U[13] = Z),
            (U[14] = i))
          : (i = U[14]))
      let eT = i
      ;(U[15] !== eT ? ((r = () => ({ requestClose: eT })), (U[15] = eT), (U[16] = r)) : (r = U[16]),
        (0, g.useImperativeHandle)(q, r),
        U[17] !== eP
          ? ((d = (e) => {
              ;(e.preventDefault(), eP.handleSubmit())
            }),
            (U[17] = eP),
            (U[18] = d))
          : (d = U[18]),
        U[19] !== ea ||
        U[20] !== ei ||
        U[21] !== O ||
        U[22] !== ec ||
        U[23] !== em ||
        U[24] !== eP ||
        U[25] !== J ||
        U[26] !== $ ||
        U[27] !== et ||
        U[28] !== eF ||
        U[29] !== eE ||
        U[30] !== en ||
        U[31] !== ev ||
        U[32] !== ex ||
        U[33] !== Q ||
        U[34] !== ep ||
        U[35] !== eT ||
        U[36] !== eN ||
        U[37] !== eI ||
        U[38] !== ey
          ? ((c = (e) => {
              let t = (0, L.FJ)(e, ec, O?.id),
                s = ey || null != t.workspaceDirectory,
                n = eE.data?.find((t) => t.id === e.machineId),
                a = O?.machine_id === e.machineId ? O.machine : void 0
              return (0, o.jsxs)(o.Fragment, {
                children: [
                  (0, o.jsx)(N.X, {
                    children: (0, o.jsx)(N.X.Content, {
                      children: (0, o.jsxs)(z.t, {
                        children: [
                          (0, o.jsx)(I.ic, {
                            description: (0, o.jsx)(m.A, {
                              id: "settings.cloud.repository.help",
                              defaultMessage: "Choose the repository to use in this environment",
                            }),
                            label: (0, o.jsx)(m.A, {
                              id: "settings.cloudEnvironments.editor.repository",
                              defaultMessage: "Repository",
                            }),
                            control:
                              null == O && null == $
                                ? (0, o.jsx)(eg, { form: eP, isPending: eF, preferredConnectorId: Q })
                                : (0, o.jsx)(B, {
                                    children: (0, o.jsx)(_.pd, {
                                      "aria-label": et.formatMessage({
                                        id: "settings.cloudEnvironments.editor.repository.aria",
                                        defaultMessage: "Repository",
                                      }),
                                      disabled: !0,
                                      value: e.repositoryName,
                                    }),
                                  }),
                          }),
                          (0, o.jsx)(eP.Field, {
                            name: "label",
                            children: (e) => {
                              let s,
                                n = null != t.label && (e.state.meta.isTouched || "duplicate" === t.label)
                              return (
                                n && null != t.label
                                  ? (s = (0, o.jsx)("span", {
                                      id: en,
                                      role: "alert",
                                      className: "text-danger",
                                      children: (0, o.jsx)(m.A, { ...ek[t.label] }),
                                    }))
                                  : !ev && em
                                    ? (s = (0, o.jsx)(A.$, {
                                        color: "ghostSecondary",
                                        size: "inline",
                                        type: "button",
                                        onClick: () => void ep(),
                                        children: (0, o.jsx)(m.A, {
                                          id: "settings.cloudEnvironments.name.retry",
                                          defaultMessage: "Couldn\u2019t check existing names. Retry",
                                        }),
                                      }))
                                    : ev ||
                                      (s = (0, o.jsx)(m.A, {
                                        id: "settings.cloudEnvironments.name.checking",
                                        defaultMessage: "Checking existing environment names\u2026",
                                      })),
                                (0, o.jsx)(I.ic, {
                                  label: (0, o.jsx)(m.A, {
                                    id: "settings.cloudEnvironments.editor.name",
                                    defaultMessage: "Name",
                                  }),
                                  description: s,
                                  control: (0, o.jsx)(B, {
                                    children: (0, o.jsx)(_.pd, {
                                      "aria-invalid": n,
                                      "aria-describedby": n ? en : void 0,
                                      onBlur: e.handleBlur,
                                      "aria-label": et.formatMessage({
                                        id: "settings.cloudEnvironments.editor.name.aria",
                                        defaultMessage: "Environment name",
                                      }),
                                      disabled: eF,
                                      maxLength: 64,
                                      value: e.state.value,
                                      onChange: (t) => e.handleChange(t.target.value),
                                    }),
                                  }),
                                })
                              )
                            },
                          }),
                          (0, o.jsx)(eP.Field, {
                            name: "description",
                            children: (e) =>
                              (0, o.jsx)(I.ic, {
                                label: (0, o.jsx)(m.A, {
                                  id: "settings.cloudEnvironments.editor.description",
                                  defaultMessage: "Description",
                                }),
                                description: (0, o.jsx)(m.A, {
                                  id: "settings.cloudEnvironments.editor.description.help",
                                  defaultMessage:
                                    "Explain to members of your organization what this environment is for",
                                }),
                                control: (0, o.jsx)(B, {
                                  children: (0, o.jsx)(_.TM, {
                                    "aria-label": et.formatMessage({
                                      id: "settings.cloudEnvironments.editor.description.aria",
                                      defaultMessage: "Environment description",
                                    }),
                                    disabled: eF,
                                    maxLength: 512,
                                    placeholder: et.formatMessage({
                                      id: "settings.cloudEnvironments.editor.description.placeholder",
                                      defaultMessage: "1-2 sentence description",
                                    }),
                                    rows: 2,
                                    value: e.state.value,
                                    variant: "compact",
                                    onChange: (t) => e.handleChange(t.target.value),
                                  }),
                                }),
                              }),
                          }),
                          (0, o.jsx)(eP.Field, {
                            name: "machineId",
                            children: (t) =>
                              (0, o.jsx)(I.ic, {
                                label: (0, o.jsx)(m.A, {
                                  id: "settings.cloudEnvironments.editor.machine",
                                  defaultMessage: "Container image",
                                }),
                                description: (0, o.jsxs)(o.Fragment, {
                                  children: [
                                    eE.isError
                                      ? (0, o.jsx)("div", {
                                          children: (0, o.jsx)(m.A, {
                                            id: "settings.cloudEnvironments.editor.machine.error",
                                            defaultMessage: "Unable to load container images",
                                          }),
                                        })
                                      : null,
                                    (0, o.jsx)(m.A, {
                                      id: "settings.cloudEnvironments.editor.workspaceDirectory.summary",
                                      defaultMessage:
                                        "The repository will be cloned to {directory}. <edit>Edit workspace directory</edit>.",
                                      values: {
                                        directory: y().posix.join(
                                          e.workspaceDirectory.trim(),
                                          y().posix.basename(e.repositoryName),
                                        ),
                                        edit: (e) =>
                                          (0, o.jsx)(A.$, {
                                            className: "inline-flex max-w-full underline underline-offset-2",
                                            "aria-controls": ei,
                                            "aria-expanded": s,
                                            color: "ghostMuted",
                                            disabled: eF,
                                            size: "inline",
                                            type: "button",
                                            onClick: () => eM(!s),
                                            children: (0, o.jsx)("span", {
                                              className: "min-w-0 text-start break-words whitespace-normal",
                                              children: e,
                                            }),
                                          }),
                                      },
                                    }),
                                  ],
                                }),
                                control: eE.isError
                                  ? (0, o.jsxs)("div", {
                                      className: "flex items-center gap-2",
                                      children: [
                                        null != a
                                          ? (0, o.jsx)(D.vg, { disabled: !0, children: a.id === L.a_ ? eA : a.label })
                                          : null,
                                        (0, o.jsx)(A.$, {
                                          color: "secondary",
                                          onClick: () => void eE.refetch(),
                                          size: "toolbar",
                                          type: "button",
                                          children: (0, o.jsx)(m.A, {
                                            id: "settings.cloudEnvironments.editor.machine.retry",
                                            defaultMessage: "Retry",
                                          }),
                                        }),
                                      ],
                                    })
                                  : (0, o.jsxs)(o.Fragment, {
                                      children: [
                                        (0, o.jsx)(S.Ab, {
                                          triggerButton: (0, o.jsx)(D.vg, {
                                            disabled: eE.isPending || eF,
                                            children:
                                              e.machineId === L.a_
                                                ? eA
                                                : (n?.label ??
                                                  a?.label ??
                                                  (0, o.jsx)(m.A, {
                                                    id: "settings.cloudEnvironments.editor.machine.select",
                                                    defaultMessage: "Select a container image",
                                                  })),
                                          }),
                                          children: (0, o.jsx)(S.ms.RadioGroup, {
                                            value: e.machineId,
                                            children: eE.data?.map((e) =>
                                              (0, o.jsx)(
                                                S.ms.RadioItem,
                                                {
                                                  value: e.id,
                                                  onSelect: () => t.handleChange(e.id),
                                                  children: e.id === L.a_ ? eA : e.label,
                                                },
                                                e.id,
                                              ),
                                            ),
                                          }),
                                        }),
                                        e.machineId === L.a_
                                          ? (0, o.jsx)(A.$, {
                                              color: "secondary",
                                              size: "toolbar",
                                              type: "button",
                                              disabled: eF,
                                              onClick: () => eb(!0),
                                              children: (0, o.jsx)(m.A, {
                                                id: "settings.cloudEnvironments.editor.packages",
                                                defaultMessage: "Preinstalled packages",
                                              }),
                                            })
                                          : null,
                                      ],
                                    }),
                              }),
                          }),
                          s
                            ? (0, o.jsx)(eP.Field, {
                                name: "workspaceDirectory",
                                children: (e) =>
                                  (0, o.jsx)(I.ic, {
                                    variant: "nested",
                                    label: (0, o.jsx)(m.A, {
                                      id: "settings.cloudEnvironments.editor.workspaceDirectory",
                                      defaultMessage: "Workspace directory",
                                    }),
                                    description: t.workspaceDirectory
                                      ? (0, o.jsx)("span", {
                                          id: ea,
                                          role: "alert",
                                          className: "text-danger",
                                          children: (0, o.jsx)(m.A, {
                                            id: "settings.cloudEnvironments.workspaceDirectory.invalid",
                                            defaultMessage:
                                              "Enter an absolute directory such as /workspace, not the root directory",
                                          }),
                                        })
                                      : (0, o.jsx)(m.A, {
                                          id: "settings.cloudEnvironments.editor.workspaceDirectory.description",
                                          defaultMessage:
                                            "Directory where the repository is cloned; change this only when setup requires an absolute path",
                                        }),
                                    control: (0, o.jsx)(B, {
                                      children: (0, o.jsx)(_.pd, {
                                        id: ei,
                                        autoFocus: !0,
                                        "aria-label": et.formatMessage({
                                          id: "settings.cloudEnvironments.editor.workspaceDirectory.aria",
                                          defaultMessage: "Workspace directory",
                                        }),
                                        disabled: eF,
                                        "aria-invalid": null != t.workspaceDirectory,
                                        "aria-describedby": t.workspaceDirectory ? ea : void 0,
                                        value: e.state.value,
                                        onChange: (t) => e.handleChange(t.target.value),
                                      }),
                                    }),
                                  }),
                              })
                            : null,
                        ],
                      }),
                    }),
                  }),
                  eI ? (0, o.jsx)(W, { form: eP, isPending: eF }) : null,
                  (0, o.jsx)(ef, { form: eP, isPending: eF }),
                  (0, o.jsx)(X, { form: eP, isPending: eF, showDomainScopedSecrets: eN }),
                  (0, o.jsx)(eo, { form: eP, isPending: eF, inDialog: J }),
                  ex ? (0, o.jsx)(eh, { form: eP, isPending: eF, onClose: () => eb(!1) }) : null,
                  (0, o.jsxs)("div", {
                    className: "flex items-center justify-end gap-2",
                    children: [
                      (0, o.jsx)(A.$, {
                        color: "secondary",
                        size: "dialogAction",
                        disabled: eF,
                        onClick: eT,
                        type: "button",
                        children: (0, o.jsx)(m.A, {
                          id: "settings.cloudEnvironments.editor.cancel",
                          defaultMessage: "Cancel",
                        }),
                      }),
                      (0, o.jsx)(A.$, {
                        color: "primary",
                        size: "dialogAction",
                        disabled:
                          !(0, L.hw)(e, null != n, O?.machine_id, ec, O?.id) || (!ev && e.label.trim() !== O?.label),
                        loading: eF,
                        type: "submit",
                        children:
                          null == O
                            ? (0, o.jsx)(m.A, {
                                id: "settings.cloudEnvironments.editor.create",
                                defaultMessage: "Create environment",
                              })
                            : (0, o.jsx)(m.A, {
                                id: "settings.cloudEnvironments.editor.save",
                                defaultMessage: "Save changes",
                              }),
                      }),
                    ],
                  }),
                ],
              })
            }),
            (U[19] = ea),
            (U[20] = ei),
            (U[21] = O),
            (U[22] = ec),
            (U[23] = em),
            (U[24] = eP),
            (U[25] = J),
            (U[26] = $),
            (U[27] = et),
            (U[28] = eF),
            (U[29] = eE),
            (U[30] = en),
            (U[31] = ev),
            (U[32] = ex),
            (U[33] = Q),
            (U[34] = ep),
            (U[35] = eT),
            (U[36] = eN),
            (U[37] = eI),
            (U[38] = ey),
            (U[39] = c))
          : (c = U[39]),
        U[40] !== eP.Subscribe || U[41] !== c
          ? ((p = (0, o.jsx)(eP.Subscribe, { selector: ew, children: c })),
            (U[40] = eP.Subscribe),
            (U[41] = c),
            (U[42] = p))
          : (p = U[42]),
        U[43] !== d || U[44] !== p
          ? ((f = (0, o.jsx)("form", {
              className: "flex flex-col gap-[var(--padding-panel)]",
              onSubmit: d,
              children: p,
            })),
            (U[43] = d),
            (U[44] = p),
            (U[45] = f))
          : (f = U[45]))
      let eV = er ? Z : null
      return (
        U[46] === Symbol.for("react.memo_cache_sentinel") ? ((b = () => el(!1)), (U[46] = b)) : (b = U[46]),
        U[47] !== eV
          ? ((j = (0, o.jsx)(P.W, { pendingNavigation: eV, onClearPendingNavigation: b })), (U[47] = eV), (U[48] = j))
          : (j = U[48]),
        U[49] !== f || U[50] !== j
          ? ((E = (0, o.jsxs)(o.Fragment, { children: [f, j] })), (U[49] = f), (U[50] = j), (U[51] = E))
          : (E = U[51]),
        E
      )
    }
    function ew(e) {
      return e.values
    }
    function ej(e) {
      return !e.isDefaultValue
    }
    let ek = (0, j.YK)({
      required: { id: "settings.cloudEnvironments.name.required", defaultMessage: "Enter an environment name" },
      "too-long": { id: "settings.cloudEnvironments.name.tooLong", defaultMessage: "Use 64 characters or fewer" },
      duplicate: {
        id: "settings.cloudEnvironments.name.duplicate",
        defaultMessage: "An environment with this name already exists",
      },
    })
    var eM = s("d5bU")
    let eA = [
      ["label", "label"],
      ["description", "description"],
      ["shareSettings", "share_settings"],
      ["shareTargets", "share_targets"],
      ["machineId", "machine_id"],
      ["repositoryId", "repos"],
      ["githubConnectorId", "github_connector_id"],
      ["workspaceDirectory", "workspace_dir"],
      ["agentNetworkAccess", "agent_network_access"],
      ["setupCommands", "setup"],
      ["maintenanceSetupCommands", "maintenance_setup"],
      ["secrets", "secrets"],
      ["environmentVariables", "env_vars"],
      ["autoSetupSettings", "auto_setup_settings"],
      ["cacheSettings", "cache_settings"],
      ["enableAuthtranslator", "enable_authtranslator"],
    ]
    function eS(e) {
      let t,
        s,
        n,
        a,
        i,
        r,
        d,
        h,
        x = (0, l.c)(22),
        { environment: b, initialRepository: y, requestContext: w, onClose: j, onSaved: k } = e,
        M = (0, u.gh)(v.u),
        A = (0, g.useRef)(null)
      x[0] !== b ? ((t = b ? (0, L.PE)(b) : null), (x[0] = b), (x[1] = t)) : (t = x[1])
      let S = t
      return (
        x[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (e) => !e && A.current?.requestClose()), (x[2] = s))
          : (s = x[2]),
        x[3] !== b
          ? ((n = (0, o.jsx)(p.L3, {
              children:
                null == b
                  ? (0, o.jsx)(m.A, {
                      id: "defenseFactory.environment.createTitle",
                      defaultMessage: "Create environment",
                    })
                  : (0, o.jsx)(m.A, { id: "defenseFactory.environment.editTitle", defaultMessage: "Edit environment" }),
            })),
            (x[3] = b),
            (x[4] = n))
          : (n = x[4]),
        x[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, o.jsx)(p.rr, {
              className: "contents",
              children: (0, o.jsx)(m.A, {
                id: "defenseFactory.environment.description",
                defaultMessage: "Customize the setup used to scan this repository",
              }),
            })),
            (x[5] = a))
          : (a = x[5]),
        x[6] !== n ? ((i = (0, o.jsx)(f.c7, { title: n, subtitle: a })), (x[6] = n), (x[7] = i)) : (i = x[7]),
        x[8] !== b || x[9] !== k || x[10] !== S || x[11] !== M
          ? ((r = (e, t, s) => {
              try {
                ;(0, eM.P)(M, {
                  name: "CodexSecurityEnvironmentSaved",
                  data: {
                    securityCloudSurface: "plugin",
                    action: null == b ? "manual_create" : "edit",
                    environmentId: e,
                    repoId: t.repositoryId,
                    repoConnectorId: t.githubConnectorId ?? void 0,
                    repoIds: b?.repos ?? (t.repositoryId ? [t.repositoryId] : []),
                    githubConnectorId: t.githubConnectorId ?? void 0,
                    machineId: t.machineId,
                    shareSettings: t.shareSettings,
                    additionalEditorCount: t.shareTargets.length,
                    agentNetworkAccessMode: t.agentNetworkAccess?.mode,
                    useAutoSetup: t.autoSetupSettings?.use_auto_setup,
                    postSetupCacheEnabled: t.cacheSettings?.post_setup_cache_enabled,
                    enableDockerInDocker: b?.enable_docker_in_docker ?? void 0,
                    changedFieldNames: S
                      ? eA
                          .filter((e) => {
                            let [s] = e
                            return !c()(S[s], t[s])
                          })
                          .map(eE)
                      : void 0,
                    numEnvironmentVariables: t.environmentVariables.length,
                    numSecrets: t.secrets.length,
                    hasSetupScript: t.setupCommands.trim().length > 0,
                    hasMaintenanceScript: t.maintenanceSetupCommands.trim().length > 0,
                  },
                })
              } catch {}
              k(e, {
                id: s.id,
                label: s.label,
                repos: s.repos,
                github_connector_id: s.github_connector_id ?? null,
                permissions: { can_write: s.permissions?.can_write === !0 },
              })
            }),
            (x[8] = b),
            (x[9] = k),
            (x[10] = S),
            (x[11] = M),
            (x[12] = r))
          : (r = x[12]),
        x[13] !== b || x[14] !== y || x[15] !== j || x[16] !== w || x[17] !== r
          ? ((d = (0, o.jsx)(f.OO, {
              spacing: "large",
              children: (0, o.jsx)(ex, {
                ref: A,
                environment: b,
                inDialog: !0,
                initialRepository: y,
                requestContext: w,
                onCancel: j,
                onSaved: r,
              }),
            })),
            (x[13] = b),
            (x[14] = y),
            (x[15] = j),
            (x[16] = w),
            (x[17] = r),
            (x[18] = d))
          : (d = x[18]),
        x[19] !== i || x[20] !== d
          ? ((h = (0, o.jsx)(p.lG, {
              open: !0,
              size: "xwide",
              onOpenChange: s,
              children: (0, o.jsxs)(f.R4, { size: "viewport", children: [i, d] }),
            })),
            (x[19] = i),
            (x[20] = d),
            (x[21] = h))
          : (h = x[21]),
        h
      )
    }
    function eE(e) {
      let [, t] = e
      return t
    }
    async function e_(e, { environmentId: t, repository: s }, o) {
      let { signal: l } = o,
        d = null == t ? null : await (0, r.dW)(t, o)
      if ((l.throwIfAborted(), null != d && d.permissions?.can_write !== !0))
        throw Error(
          e
            .get(i.g)
            .formatMessage({
              id: "defenseFactory.environmentReadOnly",
              defaultMessage: "This environment cannot be edited",
              description: "Error when the hosted app requests editing an environment without write permission",
            }),
        )
      if ((0, a.oY)(e, eS)) return { environmentId: null }
      let { promise: c, resolve: u } = (0, n.udX)(),
        g = () => u({ environmentId: null })
      ;((0, a.qf)(e, eS, {
        environment: d,
        initialRepository: null == d ? s : void 0,
        requestContext: o,
        onSaved: (e, t) => u({ environmentId: e, environment: t }),
        onClose: g,
      }),
        l.addEventListener("abort", g, { once: !0 }))
      let m = e.watch((e) => {
        ;(0, a.oY)(e, eS) || g()
      })
      try {
        return await c
      } finally {
        ;(m(), l.removeEventListener("abort", g), (0, a.Oo)(e, eS))
      }
    }
  },
  S5NB(e, t, s) {
    let n = (0, s("H5Qk").YK)({
      title: { id: "restricted.cloudComputer.title", defaultMessage: "Cloud computer" },
      cookies: { id: "restricted.cloudComputer.cookies", defaultMessage: "ChatGPT Work cookies" },
      cookiesDescription: {
        id: "restricted.cloudComputer.cookies.description",
        defaultMessage: "Remove cookies saved by ChatGPT Work",
      },
      approvalsDescription: {
        id: "restricted.cloudComputer.approvals.description",
        defaultMessage: "Choose whether ChatGPT Work asks before opening websites. Applies only to ChatGPT Work.",
      },
      approvals: { id: "restricted.cloudComputer.approvals", defaultMessage: "ChatGPT Work website approvals" },
    })
    s.d(t, {}, { P: n })
  },
  uxIz(e, t, s) {
    let n = (0, s("H5Qk").YK)({
      title: { id: "restricted.passwords.title", defaultMessage: "Passwords" },
      search: { id: "restricted.passwords.search", defaultMessage: "Search passwords" },
    })
    s.d(t, {}, { $: "1675852838", N: n })
  },
  uMwG(e, t, s) {
    var n = s("niyd"),
      a = s("V6y6"),
      i = s("wBBm"),
      r = s("fo2r"),
      o = s("jwbD"),
      l = s("SPnB"),
      d = s("CWeU"),
      c = s("OFP1"),
      u = s("h6fL"),
      g = s("GaA7"),
      m = s("OWtl"),
      p = s("OMIV"),
      f = s("rvFo"),
      v = s("kK7d")
    let h = (0, r.un)(m.u, ({ get: e }) => {
      let { authMethod: t, authLoading: s } = e(d.PO),
        n = (0, o.TE)(t),
        a = e(p.JW, "2826489636"),
        i = (s || n) && e(p.JW, "1168186395") && e(p.JW, "3816307151"),
        r = i ? e(c.L5) : null,
        l = i && (void 0 === r ? void 0 : (r?.cloudAccess ?? !0))
      return { cloudInstructionsEnabled: l, unifiedInstructions: a || l }
    })
    function x(e) {
      return ["cloud-user-preferences", e]
    }
    function b(e) {
      return (0, r.Ul)(l.o8)
    }
    let y = (0, r.vU)(m.u, (e) => ({
        queryKey: x(e),
        queryFn: ({ signal: e }) => v.CodexRequest.safeGet("/wham/settings/user", { signal: e }),
        enabled: null != e,
        retry: !1,
        staleTime: f.D.FIVE_MINUTES,
      })),
      w = (0, r.vU)(m.u, ({ accountId: e, userId: t }) => ({
        queryKey: ["cloud-preferences-config", e, t],
        queryFn: () => v.CodexRequest.safeGet("/wham/settings/configs/user-preferences"),
        enabled: null != e && null != t,
        retry: !1,
        staleTime: f.D.FIVE_MINUTES,
      }))
    s.d(
      t,
      {},
      {
        $g: w,
        Gn: h,
        If: b,
        Zl: function () {
          let e,
            t = (0, n.c)(3),
            { accountId: s, userId: a } = (0, u.As)()
          return (
            t[0] !== s || t[1] !== a
              ? ((e = { accountId: s, userId: a }), (t[0] = s), (t[1] = a), (t[2] = e))
              : (e = t[2]),
            (0, r._U)(w, e)
          )
        },
        ky: y,
        sN: function () {
          let e,
            t,
            s,
            r,
            o,
            l = (0, n.c)(13),
            { accountId: d, userId: c } = (0, u.As)(),
            m = b(c),
            p = (0, a.jE)()
          return (
            l[0] !== d || l[1] !== m
              ? ((e = ["update-cloud-user-preferences", d, m]),
                (t = (e) => {
                  if (null == d || null == m) throw Error("Sign in to update preferences")
                  return v.CodexRequest.safePatch("/wham/settings/user", {
                    expectedIdentity: { accountId: d, userId: m },
                    requestBody: e,
                  })
                }),
                (l[0] = d),
                (l[1] = m),
                (l[2] = e),
                (l[3] = t))
              : ((e = l[2]), (t = l[3])),
            l[4] !== m ? ((s = () => ({ queryKey: x(m) })), (l[4] = m), (l[5] = s)) : (s = l[5]),
            l[6] !== p
              ? ((r = async (e, t, s) => {
                  null != s &&
                    ((void 0 !== t.custom_instructions ||
                      void 0 !== t.communication_guide ||
                      void 0 !== t.communication_guide_enabled) &&
                      (await (g.appServices?.queryCache ?? g.appServices?.clientCoordination)?.invalidateQueryCache({
                        queryKey: [...s.queryKey],
                      })),
                    p.setQueryData(s.queryKey, e))
                }),
                (l[6] = p),
                (l[7] = r))
              : (r = l[7]),
            l[8] !== e || l[9] !== t || l[10] !== s || l[11] !== r
              ? ((o = { mutationKey: e, mutationFn: t, onMutate: s, onSuccess: r }),
                (l[8] = e),
                (l[9] = t),
                (l[10] = s),
                (l[11] = r),
                (l[12] = o))
              : (o = l[12]),
            (0, i.n)(o)
          )
        },
        wJ: function () {
          let { userId: e } = (0, u.As)(),
            t = b(e)
          return (0, r._U)(y, t)
        },
      },
    )
  },
  BSnr(e, t, s) {
    s.d(t, { X: () => r })
    var n = s("alUj"),
      a = s("niyd"),
      i = s("on57")
    let r = Object.assign(
      function (e) {
        let t,
          s,
          r = (0, a.c)(6),
          { children: o, id: l, className: d } = e
        return (
          r[0] !== d ? ((t = (0, i.A)("flex flex-col", d)), (r[0] = d), (r[1] = t)) : (t = r[1]),
          r[2] !== o || r[3] !== l || r[4] !== t
            ? ((s = (0, n.jsx)("section", { id: l, className: t, children: o })),
              (r[2] = o),
              (r[3] = l),
              (r[4] = t),
              (r[5] = s))
            : (s = r[5]),
          s
        )
      },
      {
        Header: function (e) {
          let t,
            s,
            r,
            o,
            l,
            d,
            c,
            u = (0, a.c)(36),
            {
              title: g,
              subtitle: m,
              actions: p,
              actionsAlignment: f,
              className: v,
              size: h,
              showDivider: x,
              titleGap: b,
              spacing: y,
              subtitlePlacement: w,
              subtitleWrap: j,
            } = e,
            k = void 0 === h ? "default" : h,
            M = void 0 === y ? "default" : y,
            A = void 0 === w ? "below-title" : w,
            S = void 0 === j ? "balance" : j,
            E = null != g,
            _ = null != m,
            C = null != p,
            N = "compact" === k
          u[0] !== N || u[1] !== k || u[2] !== m || u[3] !== A || u[4] !== S
            ? ((t = m
                ? (0, n.jsx)("div", {
                    className: (0, i.A)(
                      "font-normal text-secondary group-data-[density=compact]/settings:text-wrap",
                      "balance" === S ? "text-balance" : "text-wrap",
                      N && "text-xs leading-4",
                      "overview" === k && "text-settings-overview-subtitle",
                      !N && "overview" !== k && "text-sm leading-[18px]",
                      "below-header" === A && "w-full",
                    ),
                    children: m,
                  })
                : null),
              (u[0] = N),
              (u[1] = k),
              (u[2] = m),
              (u[3] = A),
              (u[4] = S),
              (u[5] = t))
            : (t = u[5])
          let I = t
          if (!E && !_ && !C) {
            let e
            return (
              u[6] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, n.jsx)(n.Fragment, {})), (u[6] = e))
                : (e = u[6]),
              e
            )
          }
          let D =
              E &&
              (void 0 === x || x) &&
              "overview" !== k &&
              "[[data-settings-panel]_&]:border-b [[data-settings-panel]_&]:border-default",
            z = "below-header" === A ? "flex-wrap gap-x-4 gap-y-0.5" : "gap-4",
            P = _ && "compact" === M && "pb-2",
            F = _ && "compact" !== M && "pb-3",
            R = !_ && "overview" === k && "items-center pb-3"
          u[7] !== v ||
          u[8] !== _ ||
          u[9] !== N ||
          u[10] !== k ||
          u[11] !== M ||
          u[12] !== P ||
          u[13] !== F ||
          u[14] !== R ||
          u[15] !== D ||
          u[16] !== z
            ? ((s = (0, i.A)(
                "flex justify-between group-data-[density=compact]/settings:min-h-0 group-data-[density=compact]/settings:pb-3",
                D,
                z,
                P,
                F,
                R,
                !_ &&
                  "overview" !== k &&
                  (0, i.A)("items-center pb-1.5", "compact" === M ? "min-h-8" : "min-h-toolbar"),
                _ && N && "items-center",
                _ && !N && "items-start",
                v,
              )),
              (u[7] = v),
              (u[8] = _),
              (u[9] = N),
              (u[10] = k),
              (u[11] = M),
              (u[12] = P),
              (u[13] = F),
              (u[14] = R),
              (u[15] = D),
              (u[16] = z),
              (u[17] = s))
            : (s = u[17])
          let T =
            "none" === (void 0 === b ? "default" : b)
              ? "gap-0"
              : "gap-0.5 group-data-[density=compact]/settings:gap-0.75"
          ;(u[18] !== T ? ((r = (0, i.A)("flex min-w-0 flex-1 flex-col", T)), (u[18] = T), (u[19] = r)) : (r = u[19]),
            u[20] !== _ || u[21] !== k || u[22] !== g
              ? ((o = g
                  ? (0, n.jsx)("div", {
                      className: (0, i.A)(
                        "text-default group-data-[density=compact]/settings:text-lg group-data-[density=compact]/settings:leading-5",
                        "overview" === k ? "text-settings-overview-title font-settings-overview" : "font-medium",
                        "compact" === k && "text-sm leading-[18px]",
                        ("large" === k || ("default" === k && _)) && "text-lg",
                        ("base" === k || ("default" === k && !_)) && "text-base",
                      ),
                      children: g,
                    })
                  : null),
                (u[20] = _),
                (u[21] = k),
                (u[22] = g),
                (u[23] = o))
              : (o = u[23]))
          let V = "below-title" === A ? I : null
          ;(u[24] !== r || u[25] !== o || u[26] !== V
            ? ((l = (0, n.jsxs)("div", { className: r, children: [o, V] })),
              (u[24] = r),
              (u[25] = o),
              (u[26] = V),
              (u[27] = l))
            : (l = u[27]),
            u[28] !== p || u[29] !== f
              ? ((d = p
                  ? (0, n.jsx)("div", {
                      className: (0, i.A)("flex items-center gap-2", "end" === f && "self-end"),
                      children: p,
                    })
                  : null),
                (u[28] = p),
                (u[29] = f),
                (u[30] = d))
              : (d = u[30]))
          let G = "below-header" === A ? I : null
          return (
            u[31] !== s || u[32] !== l || u[33] !== d || u[34] !== G
              ? ((c = (0, n.jsxs)("div", { className: s, children: [l, d, G] })),
                (u[31] = s),
                (u[32] = l),
                (u[33] = d),
                (u[34] = G),
                (u[35] = c))
              : (c = u[35]),
            c
          )
        },
        Content: function (e) {
          let t,
            s,
            r = (0, a.c)(5),
            { children: o, className: l } = e
          return (
            r[0] !== l ? ((t = (0, i.A)("flex flex-col gap-1.5", l)), (r[0] = l), (r[1] = t)) : (t = r[1]),
            r[2] !== o || r[3] !== t
              ? ((s = (0, n.jsx)("div", { className: t, children: o })), (r[2] = o), (r[3] = t), (r[4] = s))
              : (s = r[4]),
            s
          )
        },
        Footer: function (e) {
          let t,
            s,
            r = (0, a.c)(6),
            { children: o, className: l, variant: d } = e,
            c =
              "action" === (void 0 === d ? "description" : d)
                ? "pt-4 text-sm leading-5"
                : "px-4 pt-1.5 text-xs leading-4"
          return (
            r[0] !== l || r[1] !== c
              ? ((t = (0, i.A)("text-balance text-secondary", c, l)), (r[0] = l), (r[1] = c), (r[2] = t))
              : (t = r[2]),
            r[3] !== o || r[4] !== t
              ? ((s = (0, n.jsx)("div", { className: t, children: o })), (r[3] = o), (r[4] = t), (r[5] = s))
              : (s = r[5]),
            s
          )
        },
      },
    )
  },
  Y6nA(e, t, s) {
    s.d(t, { G: () => g })
    var n = s("Vw6J"),
      a = s("H5Qk"),
      i = s("EZRW")
    let r = (0, a.YK)({ title: { id: "settings.nav.rosalind", defaultMessage: "GPT-Rosalind" } })
    var o = s("S5NB"),
      l = s("uxIz"),
      d = s("qaaZ")
    let c = (0, a.zR)({ id: "settings.nav.general-settings", defaultMessage: "General" }),
      u = (0, a.YK)({
        accessibility: { id: "settings.nav.accessibility", defaultMessage: "Accessibility" },
        "native-companion": c,
        family: c,
        billing: { id: "settings.nav.billing", defaultMessage: "Billing" },
        agreements: { id: "workspaceAgreements.title", defaultMessage: "Agreements" },
        age: { id: "settings.chatGpt.age.title", defaultMessage: "Age" },
        account: { id: "settings.nav.account", defaultMessage: "Account" },
        "parental-controls": { id: "settings.nav.parental-controls", defaultMessage: "Parental controls" },
        "trusted-contact": { id: "settingsModal.trustedContacts.sectionTitle", defaultMessage: "Trusted contact" },
        safety: { id: "settings.nav.safetyAndWellbeing", defaultMessage: "Safety & wellbeing" },
        "time-management": { id: "settings.nav.time-management", defaultMessage: "Time management" },
        appearance: { id: "settings.nav.appearance", defaultMessage: "Appearance" },
        voice: { id: "settings.nav.voice", defaultMessage: "Voice" },
        storage: { id: "settings.nav.storage", defaultMessage: "ChatGPT storage" },
        deviceStorage: { id: "settings.nav.deviceStorage", defaultMessage: "Device storage" },
        pets: { id: "settings.nav.miniAndPets", defaultMessage: "Mini & Pets" },
        chatGptPets: { id: "settings.nav.pets.v2", defaultMessage: "Pets" },
        "general-settings": c,
        notifications: { id: "settings.nav.notifications", defaultMessage: "Notifications" },
        import: { id: "settings.nav.import.v2", defaultMessage: "Import" },
        profile: { id: "settings.nav.profile", defaultMessage: "Profile" },
        security: { id: "settings.nav.security", defaultMessage: "Security" },
        "keyboard-shortcuts": { id: "settings.nav.keyboard-shortcuts", defaultMessage: "Keyboard shortcuts" },
        "codex-micro": { id: "settings.nav.codex-micro", defaultMessage: "Codex Micro" },
        appshots: { id: "settings.nav.appshots", defaultMessage: "Appshots" },
        agent: { id: "settings.nav.agent", defaultMessage: "Configuration" },
        "work-settings": { id: "settings.nav.workPreferences", defaultMessage: "Work preferences" },
        "git-settings": { id: "settings.nav.git-settings", defaultMessage: "Git" },
        "ads-controls": { id: "settings.nav.ads-controls", defaultMessage: "Ads controls" },
        "archived-chats": { id: "settings.nav.archived-chats", defaultMessage: "Archived chats" },
        "data-controls": { id: "settings.nav.chatGptDataControls", defaultMessage: "Data controls" },
        chatGptSecurity: { id: "settings.nav.chatGptSecurity", defaultMessage: "Security and login" },
        chatGptKeyboard: { id: "settings.nav.chatGptKeyboard", defaultMessage: "Keyboard" },
        chatGptInternalSettings: { id: "settings.nav.chatGptInternalSettings", defaultMessage: "Employee Only" },
        "code-review": { id: "settings.nav.codeReview", defaultMessage: "Code Review" },
        "usage-code-review": { id: "settings.nav.codeReviewAnalytics", defaultMessage: "Code review analytics" },
        "codex-cloud": { id: "settings.nav.codexCloud", defaultMessage: "Codex Cloud" },
        personalization: { id: "settings.nav.personalization", defaultMessage: "Personalization" },
        chronicle: { id: "settings.nav.chronicle", defaultMessage: "Computer history" },
        usage: { id: "settings.nav.usage", defaultMessage: "Usage & billing" },
        enterpriseUsage: { id: "settings.nav.enterpriseUsage", defaultMessage: "Usage" },
        analytics: { id: "settings.nav.analytics", defaultMessage: "Analytics" },
        "consumer-view": { id: "settings.nav.consumerView", defaultMessage: "Consumer analytics (internal)" },
        debug: { id: "settings.nav.debug", defaultMessage: "Debug" },
        "computer-use": { id: "settings.nav.computer-use", defaultMessage: "Computer use" },
        "browser-use": { id: "settings.nav.browser-use", defaultMessage: "Browser" },
        extension: { id: "settings.nav.namedBrowserExtension", defaultMessage: "{browserName} extension" },
        browserExtension: { id: "settings.nav.browser-extension", defaultMessage: "Browser extension" },
        "local-environments": { id: "settings.nav.local-environments", defaultMessage: "Environments" },
        worktrees: { id: "settings.nav.worktrees.v2", defaultMessage: "Worktrees" },
        "mcp-settings": { id: "settings.nav.mcp-settings", defaultMessage: "MCP servers" },
        gateways: { id: "settings.nav.gateways", defaultMessage: "Model Providers" },
        "hooks-settings": { id: "settings.nav.hooks-settings", defaultMessage: "Hooks" },
        connections: { id: "settings.nav.connections", defaultMessage: "Connections" },
        "plugins-settings": { id: "settings.nav.plugins-settings", defaultMessage: "Plugins" },
        "file-type-handlers": { id: "settings.nav.viewers", defaultMessage: "Viewers" },
        "skills-settings": { id: "settings.nav.skills-settings", defaultMessage: "Skills" },
      })
    function g(e, t = !1, s = !1) {
      if ("storage" === e) return u.deviceStorage
      if ("rosalind" === e) return r.title
      if ("extension" === e) {
        let e = (0, i.e)()
        return null != e ? { ...u.extension, values: { browserName: n.Yp[e].shortDisplayName } } : u.browserExtension
      }
      if ("usage" === e && t) return u.enterpriseUsage
      if ("passwords" === e) return l.N.title
      if ("cloud-computer" === e) return o.P.title
      if ("teams" === e) return d.T.title
      if (s) {
        if ("usage" === e) return u.enterpriseUsage
        if ("debug" === e) return u.chatGptInternalSettings
        if ("keyboard-shortcuts" === e) return u.chatGptKeyboard
        if ("security" === e) return u.chatGptSecurity
      }
      return u[e]
    }
  },
  bZug(e, t, s) {
    s.d(
      t,
      {},
      {
        r: "flex flex-col [&>*:not(:last-child)]:relative [&>*:not(:last-child)]:after:pointer-events-none [&>*:not(:last-child)]:after:absolute [&>*:not(:last-child)]:after:inset-x-4 [&>*:not(:last-child)]:after:bottom-0 [&>*:not(:last-child)]:after:h-px [&>*:not(:last-child)]:after:bg-border [&>*:not(:last-child)]:after:content-['']",
        s: "flex flex-col [&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:border-border",
      },
    )
  },
  AWNZ(e, t, s) {
    var n = s("alUj"),
      a = s("niyd"),
      i = s("on57"),
      r = s("AApV"),
      o = s("To5n"),
      l = s("bVeK")
    let d = { start: "items-start", center: "items-center" },
      c = {
        default: "text-sm",
        nested: "text-sm",
        stacked: "text-sm",
        featured: "text-base [[data-settings-standard-rows]_&]:text-sm",
        recommendation: "text-[13px] leading-[18.571429px]",
      },
      u = {
        default: { padding: "py-3", gap: "gap-6" },
        large: { padding: "py-4", gap: "gap-6" },
        nested: { padding: "min-h-10 py-0.5", gap: "gap-3" },
      },
      g = {
        compact: {
          regular: "gap-4 py-2",
          featured:
            "gap-6 min-h-11 py-2 [[data-settings-standard-rows]_&]:min-h-0 [[data-settings-standard-rows]_&]:gap-4",
        },
        default: { regular: "gap-6 py-3", featured: "gap-6 py-4 [[data-settings-standard-rows]_&]:py-3" },
      }
    function m(e) {
      return e.preventDefault()
    }
    function p(e) {
      let t,
        s,
        r,
        o,
        l,
        u,
        g,
        m,
        p = (0, a.c)(27),
        {
          label: f,
          labelId: v,
          labelSizing: h,
          description: x,
          descriptionId: b,
          icon: y,
          labelWeight: w,
          variant: j,
          verticalAlignment: k,
        } = e,
        M = d[k],
        A = "grow" === (void 0 === h ? "grow" : h) && "flex-1"
      ;(p[0] !== M || p[1] !== A
        ? ((t = (0, i.A)("flex min-w-0 gap-3", M, A)), (p[0] = M), (p[1] = A), (p[2] = t))
        : (t = p[2]),
        p[3] !== y
          ? ((s = null != y ? (0, n.jsx)("span", { className: "flex shrink-0", children: y }) : null),
            (p[3] = y),
            (p[4] = s))
          : (s = p[4]))
      let S =
          x &&
          "recommendation" !== j &&
          "[[data-settings-panel]_&]:not-in-data-[typography=overview]:gap-1 [[data-settings-panel]_&]:not-in-data-[typography=overview]:py-0.5",
        E = c[j]
      p[5] !== S || p[6] !== E
        ? ((r = (0, i.A)(
            "flex min-w-0 flex-1 flex-col gap-0.5 group-data-[density=compact]/settings:leading-4.5",
            S,
            E,
          )),
          (p[5] = S),
          (p[6] = E),
          (p[7] = r))
        : (r = p[7])
      let _ = ("medium" === w || (null == w && "nested" !== j)) && "font-medium",
        C = null == w && "nested" === j && x && "[[data-settings-panel]_&]:font-medium"
      return (
        p[8] !== C || p[9] !== _
          ? ((o = (0, i.A)(
              "min-w-0 break-words text-default",
              _,
              C,
              "group-data-[typography=overview]/settings-surface:text-settings-overview-label group-data-[typography=overview]/settings-surface:font-settings-overview",
            )),
            (p[8] = C),
            (p[9] = _),
            (p[10] = o))
          : (o = p[10]),
        p[11] !== f || p[12] !== v || p[13] !== o
          ? ((l = (0, n.jsx)("div", { id: v, className: o, children: f })),
            (p[11] = f),
            (p[12] = v),
            (p[13] = o),
            (p[14] = l))
          : (l = p[14]),
        p[15] !== x || p[16] !== b || p[17] !== j
          ? ((u = x
              ? (0, n.jsx)("div", {
                  id: b,
                  className: (0, i.A)(
                    "min-w-0 text-xs leading-4 text-wrap break-words text-secondary group-data-[typography=overview]/settings-surface:font-normal",
                    "recommendation" !== j &&
                      "[[data-settings-panel]_&]:font-normal [[data-settings-panel]_&]:not-in-data-[typography=overview]:[font-size:inherit] [[data-settings-panel]_&]:not-in-data-[typography=overview]:[line-height:inherit]",
                  ),
                  children: x,
                })
              : null),
            (p[15] = x),
            (p[16] = b),
            (p[17] = j),
            (p[18] = u))
          : (u = p[18]),
        p[19] !== l || p[20] !== u || p[21] !== r
          ? ((g = (0, n.jsxs)("div", { className: r, children: [l, u] })),
            (p[19] = l),
            (p[20] = u),
            (p[21] = r),
            (p[22] = g))
          : (g = p[22]),
        p[23] !== g || p[24] !== t || p[25] !== s
          ? ((m = (0, n.jsxs)("div", { className: t, children: [s, g] })),
            (p[23] = g),
            (p[24] = t),
            (p[25] = s),
            (p[26] = m))
          : (m = p[26]),
        m
      )
    }
    s.d(
      t,
      {},
      {
        $5: function (e) {
          let t,
            s,
            r,
            o,
            l,
            d,
            c = (0, a.c)(18),
            { children: u, compactLabelInset: g, label: m, valueAlignment: p, variant: f } = e,
            v = void 0 === g || g,
            h = void 0 === p ? "start" : p,
            x = void 0 === f ? "default" : f,
            b =
              "compact" === x
                ? "h-[1.875rem] w-full grid-cols-[auto_minmax(0,1fr)] gap-x-6 overflow-x-hidden rounded-lg text-base leading-[18px] text-default electron:opacity-75"
                : "min-h-14 gap-1 py-2 ps-[var(--settings-line-item-inset,--spacing(4))] pe-4 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-[var(--settings-line-item-gap,--spacing(6))]"
          return (
            c[0] !== b ? ((t = (0, i.A)("grid items-center", b)), (c[0] = b), (c[1] = t)) : (t = c[1]),
            c[2] !== v || c[3] !== x
              ? ((s = (0, i.A)(
                  "min-w-0",
                  "compact" === x
                    ? (0, i.A)("flex items-center pe-2 text-start", v && "ps-1")
                    : "text-sm text-secondary",
                )),
                (c[2] = v),
                (c[3] = x),
                (c[4] = s))
              : (s = c[4]),
            c[5] !== m || c[6] !== s
              ? ((r = (0, n.jsx)("div", { className: s, children: m })), (c[5] = m), (c[6] = s), (c[7] = r))
              : (r = c[7]),
            c[8] !== h || c[9] !== x
              ? ((o = (0, i.A)(
                  "min-w-0",
                  "compact" === x
                    ? "flex items-center justify-end justify-self-stretch overflow-hidden"
                    : (0, i.A)("break-words whitespace-normal text-sm text-default", "end" === h && "text-end"),
                )),
                (c[8] = h),
                (c[9] = x),
                (c[10] = o))
              : (o = c[10]),
            c[11] !== u || c[12] !== o
              ? ((l = (0, n.jsx)("div", { className: o, children: u })), (c[11] = u), (c[12] = o), (c[13] = l))
              : (l = c[13]),
            c[14] !== t || c[15] !== r || c[16] !== l
              ? ((d = (0, n.jsxs)("div", { className: t, children: [r, l] })),
                (c[14] = t),
                (c[15] = r),
                (c[16] = l),
                (c[17] = d))
              : (d = c[17]),
            d
          )
        },
        ic: function (e) {
          let t,
            s,
            o,
            l,
            c = (0, a.c)(39),
            {
              label: u,
              labelSizing: m,
              labelWeight: f,
              layout: v,
              description: h,
              control: x,
              controlSizing: b,
              icon: y,
              className: w,
              id: j,
              inset: k,
              ref: M,
              size: A,
              searchAnchor: S,
              variant: E,
              verticalAlignment: _,
            } = e,
            C = void 0 === m ? "grow" : m,
            N = void 0 === v ? "default" : v,
            I = void 0 === b ? "minimum" : b,
            D = void 0 === k || k,
            z = void 0 === A ? "default" : A,
            P = void 0 === E ? "default" : E,
            F = void 0 === _ ? "center" : _,
            R = (0, r.useId)(),
            T = "split" === N && "default" === P,
            V = "default" === N && ("default" === P || "featured" === P || "recommendation" === P),
            G = null != u || null != h || null != y,
            U = "function" == typeof x,
            L = U && null != u ? `${R}-label` : void 0,
            W = U && h ? `${R}-description` : void 0,
            q = S ?? j,
            O = null == S ? void 0 : -1,
            $ = D && !T && "px-[var(--settings-row-padding-inline,--spacing(4))]",
            K =
              D &&
              "nested" === P &&
              "group-data-[density=form]/settings:px-[var(--settings-row-padding-inline,--spacing(5))]",
            B =
              "stacked" === P &&
              "flex flex-col items-stretch gap-1 py-3 group-data-[density=compact]/settings:gap-0.5 group-data-[density=compact]/settings:py-2.5 group-data-[density=compact]/settings:first:pt-3.5 group-data-[density=compact]/settings:last:pb-4",
            H =
              "nested" === P &&
              "flex min-h-10 justify-between gap-3 py-2 max-sm:min-h-0 max-sm:flex-col max-sm:items-stretch group-data-[density=form]/settings:min-h-12 sm:group-data-[density=form]/settings:py-0",
            X = "stacked" !== P && d[F],
            Z = T && "grid grid-cols-1 gap-2 px-0 py-4 sm:grid-cols-3"
          return (
            c[0] !== w ||
            c[1] !== V ||
            c[2] !== z ||
            c[3] !== $ ||
            c[4] !== K ||
            c[5] !== B ||
            c[6] !== H ||
            c[7] !== X ||
            c[8] !== Z ||
            c[9] !== P
              ? ((t = (0, i.A)(
                  "@container/settings-row",
                  $,
                  K,
                  B,
                  H,
                  X,
                  Z,
                  V && ["flex justify-between", "featured" === P ? g[z].featured : g[z].regular],
                  "recommendation" === P && "dark:bg-secondary-ghost-hover",
                  w,
                )),
                (c[0] = w),
                (c[1] = V),
                (c[2] = z),
                (c[3] = $),
                (c[4] = K),
                (c[5] = B),
                (c[6] = H),
                (c[7] = X),
                (c[8] = Z),
                (c[9] = P),
                (c[10] = t))
              : (t = c[10]),
            c[11] !== h ||
            c[12] !== W ||
            c[13] !== G ||
            c[14] !== y ||
            c[15] !== u ||
            c[16] !== L ||
            c[17] !== C ||
            c[18] !== f ||
            c[19] !== P ||
            c[20] !== F
              ? ((s = G
                  ? (0, n.jsx)(p, {
                      label: u,
                      labelId: L,
                      labelSizing: C,
                      labelWeight: f,
                      description: h,
                      descriptionId: W,
                      icon: y,
                      variant: P,
                      verticalAlignment: F,
                    })
                  : null),
                (c[11] = h),
                (c[12] = W),
                (c[13] = G),
                (c[14] = y),
                (c[15] = u),
                (c[16] = L),
                (c[17] = C),
                (c[18] = f),
                (c[19] = P),
                (c[20] = F),
                (c[21] = s))
              : (s = c[21]),
            c[22] !== x ||
            c[23] !== I ||
            c[24] !== W ||
            c[25] !== U ||
            c[26] !== V ||
            c[27] !== L ||
            c[28] !== T ||
            c[29] !== P
              ? ((o =
                  null != x && !1 !== x
                    ? (0, n.jsx)("div", {
                        className: (0, i.A)(
                          "stacked" === P && "w-full",
                          "nested" === P && "flex min-w-0 flex-1 items-center justify-end max-sm:justify-stretch",
                          T &&
                            (0, i.A)(
                              "flex min-w-0 max-w-full items-center justify-end gap-2",
                              "sm:col-span-2",
                              "grow" === I && "w-full",
                            ),
                          V &&
                            (0, i.A)(
                              "flex max-w-full items-center justify-end gap-2",
                              "grow" === I ? "min-w-0 flex-1" : "shrink-0",
                              "minimum" === I &&
                                "min-w-[min(--spacing(40),40cqw)] empty:min-w-0 group-data-[typography=overview]/settings-surface:min-w-0",
                            ),
                        ),
                        children: U ? x({ "aria-labelledby": L, "aria-describedby": W }) : x,
                      })
                    : null),
                (c[22] = x),
                (c[23] = I),
                (c[24] = W),
                (c[25] = U),
                (c[26] = V),
                (c[27] = L),
                (c[28] = T),
                (c[29] = P),
                (c[30] = o))
              : (o = c[30]),
            c[31] !== M || c[32] !== S || c[33] !== t || c[34] !== s || c[35] !== o || c[36] !== q || c[37] !== O
              ? ((l = (0, n.jsxs)("div", {
                  ref: M,
                  id: q,
                  "data-settings-search-entry": S,
                  tabIndex: O,
                  className: t,
                  children: [s, o],
                })),
                (c[31] = M),
                (c[32] = S),
                (c[33] = t),
                (c[34] = s),
                (c[35] = o),
                (c[36] = q),
                (c[37] = O),
                (c[38] = l))
              : (l = c[38]),
            l
          )
        },
        jj: function (e) {
          let t,
            s = (0, a.c)(2),
            { children: i } = e
          return (
            s[0] !== i
              ? ((t = (0, n.jsx)("span", { className: "text-xs text-secondary", children: i })), (s[0] = i), (s[1] = t))
              : (t = s[1]),
            t
          )
        },
        kG: function (e) {
          let t,
            s,
            r,
            l,
            d,
            c,
            g,
            f,
            v,
            h,
            x,
            b,
            y,
            w,
            j,
            k,
            M,
            A,
            S,
            E,
            _,
            C,
            N,
            I,
            D,
            z,
            P = (0, a.c)(64)
          P[0] !== e
            ? (({
                actions: t,
                actionsPlacement: b,
                ariaControls: s,
                ariaExpanded: r,
                ariaLabel: l,
                className: d,
                description: c,
                disabled: g,
                edgeRounding: y,
                highlightOnFocus: w,
                icon: f,
                label: h,
                searchAnchor: x,
                size: j,
                trailing: A,
                variant: k,
                wrapActions: M,
                ...v
              } = e),
              (P[0] = e),
              (P[1] = t),
              (P[2] = s),
              (P[3] = r),
              (P[4] = l),
              (P[5] = d),
              (P[6] = c),
              (P[7] = g),
              (P[8] = f),
              (P[9] = v),
              (P[10] = h),
              (P[11] = x),
              (P[12] = b),
              (P[13] = y),
              (P[14] = w),
              (P[15] = j),
              (P[16] = k),
              (P[17] = M),
              (P[18] = A))
            : ((t = P[1]),
              (s = P[2]),
              (r = P[3]),
              (l = P[4]),
              (d = P[5]),
              (c = P[6]),
              (g = P[7]),
              (f = P[8]),
              (v = P[9]),
              (h = P[10]),
              (x = P[11]),
              (b = P[12]),
              (y = P[13]),
              (w = P[14]),
              (j = P[15]),
              (k = P[16]),
              (M = P[17]),
              (A = P[18]))
          let F = void 0 === y ? "row" : y,
            R = void 0 === w || w,
            T = void 0 === j ? "default" : j,
            V = void 0 === k ? "default" : k,
            G = "recommendation" === V,
            U = !g && R,
            L = !g && null != t,
            W = "before-trailing" === (void 0 === b ? "end" : b) && L && null != A,
            q = void 0 !== M && M && L && !W,
            O = u["nested" === V ? "nested" : T],
            $ = q && "basis-64",
            K = W ? "col-span-full row-start-1 grid grid-cols-subgrid" : "flex"
          P[19] !== d || P[20] !== W || P[21] !== O || P[22] !== $ || P[23] !== K || P[24] !== V
            ? ((S = (0, i.A)(
                "min-w-0 flex-1 cursor-interaction items-center rounded-[inherit] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring disabled:cursor-default disabled:opacity-60",
                $,
                K,
                "empty" === V
                  ? "flex-col justify-center gap-4 px-6 py-10 text-center text-base text-tertiary select-none"
                  : (0, i.A)(
                      "px-[var(--settings-row-padding-inline,--spacing(4))] text-start",
                      O.padding,
                      W ? "gap-2" : O.gap,
                    ),
                d,
              )),
              (P[19] = d),
              (P[20] = W),
              (P[21] = O),
              (P[22] = $),
              (P[23] = K),
              (P[24] = V),
              (P[25] = S))
            : (S = P[25])
          let B = S
          ;(P[26] !== c || P[27] !== f || P[28] !== h || P[29] !== V
            ? ((E =
                "empty" === V
                  ? (0, n.jsxs)(n.Fragment, { children: [f, h] })
                  : (0, n.jsx)(p, { label: h, description: c, icon: f, variant: V, verticalAlignment: "center" })),
              (P[26] = c),
              (P[27] = f),
              (P[28] = h),
              (P[29] = V),
              (P[30] = E))
            : (E = P[30]),
            P[31] !== A
              ? ((_ =
                  null != A
                    ? (0, n.jsx)("div", { className: "col-start-3 flex shrink-0 items-center gap-2", children: A })
                    : null),
                (P[31] = A),
                (P[32] = _))
              : (_ = P[32]),
            P[33] !== E || P[34] !== _
              ? ((C = (0, n.jsxs)(n.Fragment, { children: [E, _] })), (P[33] = E), (P[34] = _), (P[35] = C))
              : (C = P[35]))
          let H = C,
            X = null == x ? void 0 : -1,
            Z = W ? "grid grid-cols-[minmax(0,1fr)_auto_auto] gap-x-2" : "flex",
            Y = "row" === F,
            Q = !g,
            J = !g && G,
            ee = U && G
          return (
            P[36] !== q ||
            P[37] !== U ||
            P[38] !== G ||
            P[39] !== Z ||
            P[40] !== Y ||
            P[41] !== Q ||
            P[42] !== J ||
            P[43] !== ee
              ? ((N = (0, i.A)("group w-full items-center", Z, {
                  "flex-wrap": q,
                  "first:rounded-t-2xl last:rounded-b-2xl": Y,
                  "dark:bg-secondary-ghost-hover": G,
                  "hover:bg-secondary-ghost-hover": Q,
                  "focus-within:bg-secondary-ghost-hover": U,
                  "dark:hover:bg-background-secondary-soft-alpha": J,
                  "dark:focus-within:bg-background-secondary-soft-alpha": ee,
                })),
                (P[36] = q),
                (P[37] = U),
                (P[38] = G),
                (P[39] = Z),
                (P[40] = Y),
                (P[41] = Q),
                (P[42] = J),
                (P[43] = ee),
                (P[44] = N))
              : (N = P[44]),
            P[45] !== s || P[46] !== r || P[47] !== l || P[48] !== H || P[49] !== g || P[50] !== v || P[51] !== B
              ? ((I =
                  null != v.to
                    ? (0, n.jsx)(o.N_, {
                        ...v,
                        className: B,
                        "aria-controls": s,
                        "aria-expanded": r,
                        "aria-label": l,
                        "aria-disabled": g || void 0,
                        tabIndex: g ? -1 : void 0,
                        onClick: g ? m : v.onClick,
                        children: H,
                      })
                    : (0, n.jsx)("button", {
                        ...v,
                        className: B,
                        "aria-controls": s,
                        "aria-expanded": r,
                        "aria-label": l,
                        disabled: g,
                        type: "button",
                        children: H,
                      })),
                (P[45] = s),
                (P[46] = r),
                (P[47] = l),
                (P[48] = H),
                (P[49] = g),
                (P[50] = v),
                (P[51] = B),
                (P[52] = I))
              : (I = P[52]),
            P[53] !== t || P[54] !== q || P[55] !== W || P[56] !== L
              ? ((D = L
                  ? (0, n.jsx)("div", {
                      className: (0, i.A)(
                        "flex shrink-0 items-center gap-1",
                        q && "ms-auto max-w-full py-2",
                        W ? "relative col-start-2 row-start-1" : "pe-[var(--settings-row-padding-inline,--spacing(4))]",
                      ),
                      children: t,
                    })
                  : null),
                (P[53] = t),
                (P[54] = q),
                (P[55] = W),
                (P[56] = L),
                (P[57] = D))
              : (D = P[57]),
            P[58] !== x || P[59] !== X || P[60] !== N || P[61] !== I || P[62] !== D
              ? ((z = (0, n.jsxs)("div", {
                  id: x,
                  "data-settings-search-entry": x,
                  tabIndex: X,
                  className: N,
                  children: [I, D],
                })),
                (P[58] = x),
                (P[59] = X),
                (P[60] = N),
                (P[61] = I),
                (P[62] = D),
                (P[63] = z))
              : (z = P[63]),
            z
          )
        },
        kf: function (e) {
          let t,
            s = (0, a.c)(2),
            { children: i } = e
          return (
            s[0] !== i
              ? ((t = (0, n.jsx)("span", { className: "text-tertiary", children: i })), (s[0] = i), (s[1] = t))
              : (t = s[1]),
            t
          )
        },
        lu: function (e) {
          let t,
            s,
            r,
            o,
            d,
            c,
            u,
            g,
            m,
            p,
            f = (0, a.c)(43),
            {
              id: v,
              ariaLabel: h,
              autoFocus: x,
              checked: b,
              description: y,
              highlightSelected: w,
              indicator: j,
              label: k,
              name: M,
              onChange: A,
              onClick: S,
              value: E,
              variant: _,
            } = e,
            C = void 0 === w || w,
            N = void 0 === j ? "radio" : j,
            I = void 0 === _ ? "default" : _
          ;(f[0] !== b || f[1] !== y || f[2] !== C || f[3] !== N || f[4] !== I
            ? ((t = (0, i.A)(
                "relative flex has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-[-2px] has-[:focus-visible]:outline-ring",
                "default" === I && [
                  "gap-3 px-[var(--settings-row-padding-inline,--spacing(4))] py-3 hover:bg-secondary-ghost-hover",
                  null != y ? "min-h-16 items-start" : "items-center",
                  { "bg-background-neutral-soft-alpha": b && C && "radio" === N },
                ],
                {
                  "items-center gap-4 px-4 py-4 hover:bg-secondary-ghost-hover": "form" === I,
                  "items-center gap-2": "inline" === I,
                  "after:ms-7": "checkmark" === N,
                },
              )),
              (f[0] = b),
              (f[1] = y),
              (f[2] = C),
              (f[3] = N),
              (f[4] = I),
              (f[5] = t))
            : (t = f[5]),
            f[6] !== h || f[7] !== v
              ? ((s = (0, n.jsx)("label", {
                  className: "absolute inset-0 cursor-interaction",
                  "aria-label": h,
                  htmlFor: v,
                })),
                (f[6] = h),
                (f[7] = v),
                (f[8] = s))
              : (s = f[8]),
            f[9] !== N || f[10] !== I
              ? ((r = (0, i.A)(
                  "z-10 cursor-interaction",
                  "checkmark" === N
                    ? "absolute inset-0 size-full opacity-0"
                    : (0, i.A)(
                        "relative shrink-0 appearance-auto accent-current",
                        "default" === I ? "mt-1 size-4" : "size-5",
                      ),
                )),
                (f[9] = N),
                (f[10] = I),
                (f[11] = r))
              : (r = f[11]))
          let D = null != y ? `${v}-description` : void 0
          ;(f[12] !== h ||
          f[13] !== x ||
          f[14] !== b ||
          f[15] !== v ||
          f[16] !== M ||
          f[17] !== A ||
          f[18] !== S ||
          f[19] !== r ||
          f[20] !== D ||
          f[21] !== E
            ? ((o = (0, n.jsx)("input", {
                id: v,
                className: r,
                "aria-label": h,
                "aria-describedby": D,
                autoFocus: x,
                type: "radio",
                name: M,
                value: E,
                checked: b,
                onChange: A,
                onClick: S,
              })),
              (f[12] = h),
              (f[13] = x),
              (f[14] = b),
              (f[15] = v),
              (f[16] = M),
              (f[17] = A),
              (f[18] = S),
              (f[19] = r),
              (f[20] = D),
              (f[21] = E),
              (f[22] = o))
            : (o = f[22]),
            f[23] !== b || f[24] !== N
              ? ((d = "checkmark" === N ? (0, n.jsx)(l.ALZ, { className: (0, i.A)(!b && "invisible") }) : null),
                (f[23] = b),
                (f[24] = N),
                (f[25] = d))
              : (d = f[25]))
          let z = "default" === I ? "text-sm font-medium" : "text-base"
          return (
            f[26] !== z ? ((c = (0, i.A)("text-default", z)), (f[26] = z), (f[27] = c)) : (c = f[27]),
            f[28] !== k || f[29] !== c
              ? ((u = (0, n.jsx)("span", { className: c, children: k })), (f[28] = k), (f[29] = c), (f[30] = u))
              : (u = f[30]),
            f[31] !== y || f[32] !== v
              ? ((g =
                  null != y
                    ? (0, n.jsx)("span", {
                        id: `${v}-description`,
                        className: "text-sm leading-5 text-secondary",
                        children: y,
                      })
                    : null),
                (f[31] = y),
                (f[32] = v),
                (f[33] = g))
              : (g = f[33]),
            f[34] !== u || f[35] !== g
              ? ((m = (0, n.jsxs)("span", {
                  className: "pointer-events-none relative flex min-w-0 flex-col gap-0.5",
                  children: [u, g],
                })),
                (f[34] = u),
                (f[35] = g),
                (f[36] = m))
              : (m = f[36]),
            f[37] !== m || f[38] !== t || f[39] !== s || f[40] !== o || f[41] !== d
              ? ((p = (0, n.jsxs)("div", { className: t, children: [s, o, d, m] })),
                (f[37] = m),
                (f[38] = t),
                (f[39] = s),
                (f[40] = o),
                (f[41] = d),
                (f[42] = p))
              : (p = f[42]),
            p
          )
        },
      },
    )
  },
  QyE3(e, t, s) {
    var n = s("alUj"),
      a = s("niyd"),
      i = s("on57"),
      r = s("H5Qk"),
      o = s("Uokk"),
      l = s("RRpo"),
      d = s("ygO2"),
      c = s("PTWq"),
      u = s("Y6nA")
    let g = (0, r.YK)({
      appshots: { id: "settings.section.appshots", defaultMessage: "Appshots" },
      import: { id: "settings.section.import.v2", defaultMessage: "Import" },
      security: { id: "settings.section.security", defaultMessage: "Security and login" },
      "keyboard-shortcuts": { id: "settings.section.keyboard-shortcuts", defaultMessage: "Keyboard shortcuts" },
      "codex-micro": { id: "settings.section.codex-micro", defaultMessage: "Codex Micro" },
      "usage-code-review": { id: "settings.section.codeReview", defaultMessage: "Code review" },
      chronicle: { id: "settings.section.chronicle", defaultMessage: "Computer history" },
      usage: { id: "settings.section.usage", defaultMessage: "Usage & billing" },
      analytics: { id: "settings.section.analytics", defaultMessage: "Analytics" },
      "consumer-view": { id: "settings.section.consumerView", defaultMessage: "Consumer analytics (internal)" },
      debug: { id: "settings.section.debug", defaultMessage: "Debug" },
      "computer-use": { id: "computerUse.label", defaultMessage: "Computer use" },
      worktrees: { id: "settings.section.worktrees.v2", defaultMessage: "Worktrees" },
      gateways: { id: "settings.gateways.title", defaultMessage: "Model Providers & Gateways" },
      "hooks-settings": { id: "settings.section.hooks-settings", defaultMessage: "Hooks" },
      connections: { id: "settings.section.connections", defaultMessage: "Connections" },
      "plugins-settings": { id: "settings.section.plugins-settings", defaultMessage: "Plugins" },
    })
    s.d(
      t,
      {},
      {
        gl: function (e) {
          let t,
            s,
            i = (0, a.c)(7),
            { codexMicroDeviceModel: r, showChatGptDataControlsLabel: d, showUsageOnlyLabel: c, slug: g } = e,
            m = void 0 !== d && d,
            p = void 0 !== c && c
          if ("codex-micro" === g && "creator-micro-v2" === (void 0 === r ? null : r)) {
            let e
            return (
              i[0] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, n.jsx)(o.A, { ...l.b.creatorMicro })), (i[0] = e))
                : (e = i[0]),
              e
            )
          }
          return (
            i[1] !== m || i[2] !== p || i[3] !== g
              ? ((t = (0, u.G)(g, p, m)), (i[1] = m), (i[2] = p), (i[3] = g), (i[4] = t))
              : (t = i[4]),
            i[5] !== t ? ((s = (0, n.jsx)(o.A, { ...t })), (i[5] = t), (i[6] = s)) : (s = i[6]),
            s
          )
        },
        s: function (e) {
          let t,
            s,
            i = (0, a.c)(8),
            { showChatGptDataControlsLabel: r, slug: l } = e
          if (
            void 0 !== r &&
            r &&
            ["browser-use", "data-controls", "debug", "keyboard-shortcuts", "security", "usage"].includes(l)
          ) {
            let e, t
            return (
              i[0] !== l ? ((e = (0, u.G)(l, !1, !0)), (i[0] = l), (i[1] = e)) : (e = i[1]),
              i[2] !== e ? ((t = (0, n.jsx)(o.A, { ...e })), (i[2] = e), (i[3] = t)) : (t = i[3]),
              t
            )
          }
          return (
            i[4] !== l ? ((t = g[l] ?? (0, u.G)(l)), (i[4] = l), (i[5] = t)) : (t = i[5]),
            i[6] !== t ? ((s = (0, n.jsx)(o.A, { ...t })), (i[6] = t), (i[7] = s)) : (s = i[7]),
            s
          )
        },
        vg: function (e) {
          let t,
            s,
            r,
            o,
            l,
            u,
            g,
            m,
            p,
            f,
            v,
            h,
            x,
            b,
            y = (0, a.c)(29)
          y[0] !== e
            ? (({
                children: s,
                className: r,
                contentClassName: o,
                chevronClassName: t,
                leadingVisual: l,
                color: g,
                size: m,
                ...u
              } = e),
              (y[0] = e),
              (y[1] = t),
              (y[2] = s),
              (y[3] = r),
              (y[4] = o),
              (y[5] = l),
              (y[6] = u),
              (y[7] = g),
              (y[8] = m))
            : ((t = y[1]), (s = y[2]), (r = y[3]), (o = y[4]), (l = y[5]), (u = y[6]), (g = y[7]), (m = y[8]))
          let w = void 0 === g ? "outline" : g,
            j = void 0 === m ? "toolbar" : m,
            k =
              "toolbar" === j &&
              (null != l ? "pe-3 ps-[calc((var(--spacing-token-button-composer)-var(--spacing)*5)/2-1px)]" : "px-3")
          return (
            y[9] !== r || y[10] !== k
              ? ((p = (0, i.A)("max-w-full justify-between", k, r)), (y[9] = r), (y[10] = k), (y[11] = p))
              : (p = y[11]),
            y[12] !== o
              ? ((f = (0, i.A)("flex min-w-0 flex-1 items-center gap-1.5", o)), (y[12] = o), (y[13] = f))
              : (f = y[13]),
            y[14] !== s || y[15] !== l || y[16] !== f
              ? ((v = (0, n.jsxs)("span", { className: f, children: [l, s] })),
                (y[14] = s),
                (y[15] = l),
                (y[16] = f),
                (y[17] = v))
              : (v = y[17]),
            y[18] !== t
              ? ((h = (0, i.A)("icon-2xs shrink-0 text-tertiary", t)), (y[18] = t), (y[19] = h))
              : (h = y[19]),
            y[20] !== h ? ((x = (0, n.jsx)(c.A, { className: h })), (y[20] = h), (y[21] = x)) : (x = y[21]),
            y[22] !== w || y[23] !== u || y[24] !== j || y[25] !== p || y[26] !== v || y[27] !== x
              ? ((b = (0, n.jsxs)(d.$, { color: w, size: j, className: p, ...u, children: [v, x] })),
                (y[22] = w),
                (y[23] = u),
                (y[24] = j),
                (y[25] = p),
                (y[26] = v),
                (y[27] = x),
                (y[28] = b))
              : (b = y[28]),
            b
          )
        },
      },
    )
  },
  ZEx5(e, t, s) {
    s.d(t, { t: () => o })
    var n = s("alUj"),
      a = s("niyd"),
      i = s("on57"),
      r = s("bZug")
    function o(e) {
      let t,
        s,
        o,
        l = (0, a.c)(18),
        {
          children: d,
          className: c,
          contentOverflow: u,
          extendPanelRows: g,
          dividers: m,
          variant: p,
          decoration: f,
        } = e,
        v = void 0 !== g && g,
        h = void 0 === m || m,
        x = void 0 === p ? "default" : p,
        b = "overview" === x || "overviewRecommendation" === x,
        y = "default" === x || "boxed" === x,
        w = "flat" === x || "rows" === x ? r.s : r.r,
        j = b ? "overview" : void 0
      return (
        l[0] !== c ||
        l[1] !== u ||
        l[2] !== f ||
        l[3] !== h ||
        l[4] !== v ||
        l[5] !== y ||
        l[6] !== b ||
        l[7] !== w ||
        l[8] !== x
          ? ((t = (0, i.A)(
              h ? w : "flex flex-col",
              "[--settings-row-padding-inline:initial]",
              (b || "recommendation" === x) && "rounded-[20px]",
              !b && "recommendation" !== x && "flat" !== x && "rows" !== x && "outlinedLarge" !== x && "rounded-2xl",
              "outlinedLarge" === x && "rounded-[30px] border border-default bg-transparent",
              "daybreak" === f && "daybreak-VsXdEH",
              "visible" === u ? "overflow-visible" : "overflow-hidden",
              y &&
                "border border-default [--settings-surface-background:initial] group-data-[density=compact]/settings:border-0 group-data-[density=compact]/settings:ring-1 group-data-[density=compact]/settings:ring-inset group-data-[density=compact]/settings:ring-border",
              "default" === x && [
                "[[data-settings-panel]_&]:rounded-none [[data-settings-panel]_&]:border-0 [[data-settings-panel]_&]:ring-0 [[data-settings-panel]_&]:[--settings-surface-background:transparent]",
                v
                  ? "[[data-settings-panel]_&]:-mx-4 [[data-settings-panel]_&>*]:rounded-xl"
                  : "[[data-settings-panel]_&]:[--settings-row-padding-inline:0px]",
                null == u && "[[data-settings-panel]_&]:overflow-visible",
                !v && h && "[[data-settings-panel]_&>*:not(:last-child)]:after:inset-x-0",
              ],
              b && [
                "group/settings-surface ring-1 ring-inset ring-border/80",
                h &&
                  "[&>*:not(:last-child)]:after:origin-bottom [&>*:not(:last-child)]:after:scale-y-50 [&>*:not(:last-child)]:after:opacity-80",
              ],
              "overview" === x && "bg-surface-card",
              "overviewRecommendation" === x &&
                "light:bg-[var(--color-background-security-recommendation,var(--color-surface-secondary))] dark:bg-transparent",
              "metered" === x && "ring-1 ring-inset ring-border-subtle",
              "secondary" === x && "bg-surface-secondary/92",
              "muted" === x && "bg-(--color-background-neutral-soft-alpha)/50 dark:bg-background-neutral-soft-alpha",
              "form" === x &&
                "border border-subtle bg-surface dark:bg-surface-secondary/92 group-data-[density=form]/settings:border-default group-data-[density=form]/settings:bg-transparent dark:group-data-[density=form]/settings:bg-transparent group-data-[density=form]/settings:[&>*:not(:last-child)]:after:inset-x-5 group-data-[density=form]/settings:[&>*:not(:last-child)]:after:h-px group-data-[density=form]/settings:[&>*:not(:last-child)]:after:bg-border-subtle",
              "outlined" === x && "border border-subtle bg-transparent",
              "flat" === x &&
                "relative bg-transparent before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-border before:content-[''] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-border after:content-['']",
              "input" === x && "border border-primary-outline bg-primary-soft",
              "recommendation" === x && "border border-default bg-secondary-soft dark:bg-transparent",
              c,
            )),
            (l[0] = c),
            (l[1] = u),
            (l[2] = f),
            (l[3] = h),
            (l[4] = v),
            (l[5] = y),
            (l[6] = b),
            (l[7] = w),
            (l[8] = x),
            (l[9] = t))
          : (t = l[9]),
        l[10] !== y || l[11] !== x
          ? ((s =
              y || "metered" === x
                ? {
                    backgroundColor: y
                      ? "var(--settings-surface-background, var(--color-background-panel, var(--color-background-neutral-soft-alpha)))"
                      : "var(--color-background-panel, var(--color-background-neutral-soft-alpha))",
                  }
                : void 0),
            (l[10] = y),
            (l[11] = x),
            (l[12] = s))
          : (s = l[12]),
        l[13] !== d || l[14] !== j || l[15] !== t || l[16] !== s
          ? ((o = (0, n.jsx)("div", { "data-typography": j, className: t, style: s, children: d })),
            (l[13] = d),
            (l[14] = j),
            (l[15] = t),
            (l[16] = s),
            (l[17] = o))
          : (o = l[17]),
        o
      )
    }
  },
  qUPv(e, t, s) {
    var n = s("alUj"),
      a = s("niyd"),
      i = s("Uokk"),
      r = s("ygO2"),
      o = s("fUne"),
      l = s("mUDD")
    function d(e) {
      let t,
        s,
        d,
        c,
        u,
        g,
        m,
        p,
        f,
        v,
        h,
        x = (0, a.c)(22),
        { open: b, onKeepEditing: y, onDiscard: w, onCloseAutoFocus: j } = e
      return (
        x[0] !== j ? ((t = { onCloseAutoFocus: j }), (x[0] = j), (x[1] = t)) : (t = x[1]),
        x[2] !== y
          ? ((s = (e) => {
              e || y()
            }),
            (x[2] = y),
            (x[3] = s))
          : (s = x[3]),
        x[4] !== w
          ? ((d = (e) => {
              ;(e.preventDefault(), w())
            }),
            (x[4] = w),
            (x[5] = d))
          : (d = x[5]),
        x[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, n.jsx)(o.L3, {
              children: (0, n.jsx)(i.A, {
                id: "settings.unsavedChanges.discardTitle",
                defaultMessage: "Discard changes?",
              }),
            })),
            (x[6] = c))
          : (c = x[6]),
        x[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, n.jsx)(l.OO, {
              children: (0, n.jsx)(l.c7, {
                title: c,
                subtitle: (0, n.jsx)(o.rr, {
                  children: (0, n.jsx)(i.A, {
                    id: "settings.unsavedChanges.discardDescription",
                    defaultMessage: "You have unsaved changes. If you leave now, your changes will be lost.",
                  }),
                }),
              }),
            })),
            (x[7] = u))
          : (u = x[7]),
        x[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, n.jsx)(i.A, { id: "settings.unsavedChanges.keepEditing", defaultMessage: "Keep editing" })),
            (x[8] = g))
          : (g = x[8]),
        x[9] !== y
          ? ((m = (0, n.jsx)(r.$, { color: "secondary", type: "button", onClick: y, children: g })),
            (x[9] = y),
            (x[10] = m))
          : (m = x[10]),
        x[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, n.jsx)(r.$, {
              color: "danger",
              type: "submit",
              children: (0, n.jsx)(i.A, { id: "settings.unsavedChanges.discard", defaultMessage: "Discard changes" }),
            })),
            (x[11] = p))
          : (p = x[11]),
        x[12] !== m
          ? ((f = (0, n.jsx)(l.OO, { children: (0, n.jsxs)(l.Es, { children: [m, p] }) })), (x[12] = m), (x[13] = f))
          : (f = x[13]),
        x[14] !== d || x[15] !== f
          ? ((v = (0, n.jsxs)(l.R4, { as: "form", onSubmit: d, children: [u, f] })),
            (x[14] = d),
            (x[15] = f),
            (x[16] = v))
          : (v = x[16]),
        x[17] !== b || x[18] !== t || x[19] !== v || x[20] !== s
          ? ((h = (0, n.jsx)(o.lG, {
              open: b,
              contentProps: t,
              showDialogClose: !1,
              size: "compact",
              onOpenChange: s,
              children: v,
            })),
            (x[17] = b),
            (x[18] = t),
            (x[19] = v),
            (x[20] = s),
            (x[21] = h))
          : (h = x[21]),
        h
      )
    }
    s.d(
      t,
      {},
      {
        W: function (e) {
          let t,
            s,
            i = (0, a.c)(7),
            { pendingNavigation: r, onClearPendingNavigation: o } = e,
            l = null != r
          return (
            i[0] !== o || i[1] !== r
              ? ((t = () => {
                  ;(o(), r?.())
                }),
                (i[0] = o),
                (i[1] = r),
                (i[2] = t))
              : (t = i[2]),
            i[3] !== o || i[4] !== l || i[5] !== t
              ? ((s = (0, n.jsx)(d, { open: l, onKeepEditing: o, onDiscard: t })),
                (i[3] = o),
                (i[4] = l),
                (i[5] = t),
                (i[6] = s))
              : (s = i[6]),
            s
          )
        },
        u: d,
      },
    )
  },
}
//# sourceMappingURL=223933.9bf050ed1d.js.map
