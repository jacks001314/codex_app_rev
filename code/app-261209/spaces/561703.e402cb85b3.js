export const __rspack_esm_ids = [561703]
export const __webpack_modules__ = {
  S5bf(e, t, n) {
    var o = n("alUj"),
      a = n("niyd"),
      l = n("fo2r"),
      i = n("meUz"),
      r = n("AApV"),
      s = n("VsZQ"),
      d = n("Uokk"),
      c = n("H5Qk"),
      u = n("Sbyb"),
      p = n("MM0V"),
      g = n("ygO2"),
      m = n("fUne"),
      f = n("mUDD"),
      h = n("MrQ5"),
      x = n("ZtSy"),
      b = n("bVeK"),
      j = n("zLIa")
    ;(n("rO8L"), n("Epxj"))
    var y = n("OWtl")
    function v(e) {
      let t,
        n,
        c,
        h,
        x,
        v,
        I,
        L,
        O,
        R,
        P,
        U,
        T,
        D,
        F,
        $,
        q,
        z,
        G,
        W,
        E,
        V,
        H,
        Q,
        B,
        K,
        Y,
        Z,
        X,
        J,
        ee,
        et,
        en,
        eo,
        ea,
        el = (0, a.c)(135),
        { onImport: ei, onClose: er, notionPluginState: es, initialRequest: ed, onNewImport: ec, onOpenPage: eu } = e,
        ep = (0, l.gh)(y.u),
        eg = (0, s.A)(),
        em = (0, r.useId)(),
        ef = (0, r.useId)(),
        [eh, ex] = (0, r.useState)("notion")
      el[0] !== ed?.urls ? ((t = () => (ed?.urls ?? [""]).map(C)), (el[0] = ed?.urls), (el[1] = t)) : (t = el[1])
      let [eb, ej] = (0, r.useState)(t),
        ey = (0, r.useRef)(eb.length),
        [ev, e_] = (0, r.useState)(ed ?? null),
        [eM, eA] = (0, r.useState)(null),
        [ek, eN] = (0, r.useState)(null),
        [eC, eS] = (0, r.useState)(null),
        [ew, eI] = (0, r.useState)(ed?.link_id ?? void 0),
        [eL, eO] = (0, r.useState)(!1),
        [eR, eP] = (0, r.useState)(!1),
        eU = (0, r.useRef)(null),
        eT = "imported" === ek,
        eD = null != ev && !eR && null == eM,
        eF = eR || eT || eL || null != ev
      el[2] !== eb ? ((n = eb.some(N)), (el[2] = eb), (el[3] = n)) : (n = el[3])
      let e$ = n
      el[4] !== eM?.page_ids ? ((c = eM?.page_ids ?? []), (el[4] = eM?.page_ids), (el[5] = c)) : (c = el[5])
      let eq = c
      if (0 === eq.length && eM?.page_id != null) {
        let e
        ;(el[6] !== eM.page_id ? ((e = [eM.page_id]), (el[6] = eM.page_id), (el[7] = e)) : (e = el[7]), (eq = e))
      }
      let ez = null != es && "installed" !== es
      el[8] !== ef || el[9] !== ez || el[10] !== ek || el[11] !== em
        ? (ez ? (h = ef) : null != ek && (h = em),
          (el[8] = ef),
          (el[9] = ez),
          (el[10] = ek),
          (el[11] = em),
          (el[12] = h))
        : (h = el[12])
      let eG = null != eC && eC.connections.length > 1 && null == ew
      el[13] !== eC || el[14] !== ew
        ? ((x =
            eC?.connections.find((e) => e.link_id === ew) ??
            (eC?.connections.length === 1 ? eC.connections[0] : void 0)),
          (el[13] = eC),
          (el[14] = ew),
          (el[15] = x))
        : (x = el[15])
      let eW = x,
        eE = eC?.code === "notion_reauth_required" || eW?.reauth_required === !0
      if (
        (el[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = () => () => eU.current?.abort()), (I = []), (el[16] = v), (el[17] = I))
          : ((v = el[16]), (I = el[17])),
        (0, r.useEffect)(v, I),
        el[18] !== er || el[19] !== eR
          ? ((L = (e) => {
              e || eR || er()
            }),
            (el[18] = er),
            (el[19] = eR),
            (el[20] = L))
          : (L = el[20]),
        el[21] !== eL ||
        el[22] !== e$ ||
        el[23] !== eT ||
        el[24] !== eM ||
        el[25] !== ew ||
        el[26] !== eG ||
        el[27] !== ei ||
        el[28] !== eR ||
        el[29] !== ez ||
        el[30] !== eh ||
        el[31] !== ev ||
        el[32] !== eb
          ? ((O = (e) => {
              if ((e.preventDefault(), eT || null != eM || ez || eR || eL || eG || null != eU.current || e$)) return
              if (eb.length > 500 || eb.some(k)) return void eN("too_large")
              let t = new AbortController()
              ;((eU.current = t), eP(!0), eN(null))
              let n = ev ?? {
                provider: eh,
                format: "url",
                urls: eb.map(A),
                idempotency_key: crypto.randomUUID(),
                link_id: ew,
              }
              ;(e_(n),
                ei(n, AbortSignal.any([t.signal, AbortSignal.timeout(96e4)]))
                  .then(
                    (e) => {
                      t.signal.aborted ||
                        ("object" == typeof e && "job" === e.kind
                          ? eA(e.job)
                          : "object" == typeof e
                            ? (e_(null),
                              eS(e.connection),
                              eI((t) => (e.connection.connections.some((e) => e.link_id === t) ? t : void 0)))
                            : ("failed" !== e && e_(null), eN(e)))
                    },
                    () => {
                      t.signal.aborted || eN("failed")
                    },
                  )
                  .finally(() => {
                    eU.current === t && ((eU.current = null), t.signal.aborted || eP(!1))
                  }))
            }),
            (el[21] = eL),
            (el[22] = e$),
            (el[23] = eT),
            (el[24] = eM),
            (el[25] = ew),
            (el[26] = eG),
            (el[27] = ei),
            (el[28] = eR),
            (el[29] = ez),
            (el[30] = eh),
            (el[31] = ev),
            (el[32] = eb),
            (el[33] = O))
          : (O = el[33]),
        el[34] !== es ? ((R = null == es ? void 0 : (0, o.jsx)(b.iF1, {})), (el[34] = es), (el[35] = R)) : (R = el[35]),
        el[36] !== es
          ? ((P = (0, o.jsx)(m.L3, {
              children:
                null == es
                  ? (0, o.jsx)(d.A, { id: "codex.pages.import.title", defaultMessage: "Import page" })
                  : (0, o.jsx)(d.A, {
                      id: "codex.pages.import.notionTitle",
                      defaultMessage: "Import Page from Notion",
                    }),
            })),
            (el[36] = es),
            (el[37] = P))
          : (P = el[37]),
        el[38] !== P || el[39] !== R
          ? ((U = (0, o.jsx)(f.c7, { icon: R, title: P })), (el[38] = P), (el[39] = R), (el[40] = U))
          : (U = el[40]),
        el[41] === Symbol.for("react.memo_cache_sentinel")
          ? ((T = (0, o.jsx)(m.rr, {
              children: (0, o.jsx)(d.A, {
                id: "codex.pages.import.batch.description",
                defaultMessage: "Add Notion page links to import them and their subpages into the selected destination",
              }),
            })),
            (el[41] = T))
          : (T = el[41]),
        el[42] !== U
          ? ((D = (0, o.jsxs)(f.OO, { className: "gap-2", children: [U, T] })), (el[42] = U), (el[43] = D))
          : (D = el[43]),
        el[44] !== eF || el[45] !== eg || el[46] !== es || el[47] !== eh
          ? ((F =
              null == es
                ? (0, o.jsxs)("div", {
                    className: "flex flex-col gap-2",
                    children: [
                      (0, o.jsx)(d.A, { id: "codex.pages.import.provider", defaultMessage: "Provider" }),
                      (0, o.jsx)(S, {
                        label: eg.formatMessage(w.providerLabel),
                        disabled: eF,
                        options: [{ value: "notion", label: "Notion" }],
                        value: eh,
                        onChange: (e) => {
                          ;(ex(e), eN(null))
                        },
                      }),
                    ],
                  })
                : null),
            (el[44] = eF),
            (el[45] = eg),
            (el[46] = es),
            (el[47] = eh),
            (el[48] = F))
          : (F = el[48]),
        el[49] !== h || el[50] !== eF || el[51] !== eg || el[52] !== es || el[53] !== ez || el[54] !== eb)
      ) {
        let e
        ;(el[56] !== h || el[57] !== eF || el[58] !== eg || el[59] !== es || el[60] !== ez || el[61] !== eb.length
          ? ((e = (e, t) => {
              let { id: n, url: a } = e
              return (0, o.jsxs)(
                "div",
                {
                  className: "flex items-center gap-2",
                  children: [
                    (0, o.jsx)(j.pd, {
                      autoFocus: 0 === t,
                      name: `notion-url-${n}`,
                      required: !0,
                      type: "url",
                      "aria-label": eg.formatMessage({
                        id: "codex.pages.import.urlLabel",
                        defaultMessage: "Notion page URL",
                      }),
                      "aria-describedby": h,
                      disabled: ez,
                      readOnly: eF,
                      placeholder: null == es ? void 0 : "https://www.notion.so/\u2026",
                      maxLength: 2048,
                      value: a,
                      onChange: (e) => {
                        ;(ej((t) => t.map((t) => (t.id === n ? { ...t, url: e.target.value } : t))), eN(null))
                      },
                    }),
                    eb.length > 1
                      ? (0, o.jsx)(g.$, {
                          color: "ghost",
                          size: "icon",
                          type: "button",
                          disabled: eF || ez,
                          "aria-label": eg.formatMessage(
                            { id: "codex.pages.import.batch.removeUrl", defaultMessage: "Remove URL {number}" },
                            { number: t + 1 },
                          ),
                          onClick: () => ej((e) => e.filter((e) => e.id !== n)),
                          children: (0, o.jsx)(b.Gmf, {}),
                        })
                      : null,
                  ],
                },
                n,
              )
            }),
            (el[56] = h),
            (el[57] = eF),
            (el[58] = eg),
            (el[59] = es),
            (el[60] = ez),
            (el[61] = eb.length),
            (el[62] = e))
          : (e = el[62]),
          ($ = eb.map(e)),
          (el[49] = h),
          (el[50] = eF),
          (el[51] = eg),
          (el[52] = es),
          (el[53] = ez),
          (el[54] = eb),
          (el[55] = $))
      } else $ = el[55]
      let eV = eF || ez || eb.length >= 500
      ;(el[63] === Symbol.for("react.memo_cache_sentinel")
        ? ((q = () => {
            ey.current = ey.current + 1
            let e = ey.current
            ej((t) => [...t, { id: e, url: "" }])
          }),
          (z = (0, o.jsx)(b.D_h, {})),
          (G = (0, o.jsx)(d.A, { id: "codex.pages.import.batch.addUrl", defaultMessage: "Add URL" })),
          (el[63] = q),
          (el[64] = z),
          (el[65] = G))
        : ((q = el[63]), (z = el[64]), (G = el[65])),
        el[66] !== eV
          ? ((W = (0, o.jsxs)(g.$, { color: "secondary", type: "button", disabled: eV, onClick: q, children: [z, G] })),
            (el[66] = eV),
            (el[67] = W))
          : (W = el[67]),
        el[68] !== es
          ? ((E =
              null == es
                ? (0, o.jsx)("p", {
                    className: "text-secondary select-none",
                    children: (0, o.jsx)(d.A, {
                      id: "codex.pages.import.urlLimitations",
                      defaultMessage:
                        "Imports text using your Notion connection. Toggles and columns become linear content, and colors are omitted. Comments, history, and permissions are not imported. Pages with images or files cannot be imported.",
                    }),
                  })
                : (0, o.jsx)(p.l, {
                    variant: "callout",
                    type: "warning",
                    content: (0, o.jsx)(d.A, {
                      id: "codex.pages.import.internalWarning",
                      defaultMessage:
                        "OpenAI internal tool for importing Notion pages. Some content may not transfer fully. Databases aren\u2019t supported. Share feedback in <feedback>#space-feedback</feedback>.",
                      values: { feedback: M },
                    }),
                  })),
            (el[68] = es),
            (el[69] = E))
          : (E = el[69]),
        el[70] !== es || el[71] !== ef || el[72] !== ez
          ? ((V = ez
              ? (0, o.jsx)("p", {
                  id: ef,
                  className: "text-secondary select-none",
                  role: "status",
                  children: (0, o.jsx)(d.A, { ...w[es] }),
                })
              : null),
            (el[70] = es),
            (el[71] = ef),
            (el[72] = ez),
            (el[73] = V))
          : (V = el[73]),
        el[74] !== eC ||
        el[75] !== eF ||
        el[76] !== eg ||
        el[77] !== ew ||
        el[78] !== eE ||
        el[79] !== eW?.link_id ||
        el[80] !== ep
          ? ((H =
              null == eC
                ? null
                : (0, o.jsxs)("div", {
                    className: "flex flex-col gap-2",
                    children: [
                      eC.connections.length > 1
                        ? (0, o.jsx)(S, {
                            label: eg.formatMessage({
                              id: "codex.pages.import.connectionLabel",
                              defaultMessage: "Notion connection",
                            }),
                            disabled: eF,
                            options: [
                              {
                                value: "",
                                label: eg.formatMessage({
                                  id: "codex.pages.import.chooseConnection",
                                  defaultMessage: "Choose a Notion connection",
                                }),
                              },
                              ...eC.connections.map(_),
                            ],
                            value: ew ?? "",
                            onChange: (e) => {
                              ;(eI(e || void 0), eN(null))
                            },
                          })
                        : null,
                      "notion_connection_required" === eC.code || eE
                        ? (0, o.jsx)(g.$, {
                            color: "secondary",
                            disabled: eF,
                            type: "button",
                            onClick: () => {
                              let e = new AbortController()
                              ;((eU.current = e),
                                eO(!0),
                                (0, u.requestMcpConnectSheet)(ep, {
                                  connectorId: eC.app_id,
                                  hostId: i.iwv,
                                  oauthPresentation: "popup",
                                  productSku: "CODEX",
                                  payload: { requireAuth: !0, reauthLinkId: eE ? eW?.link_id : void 0 },
                                  signal: e.signal,
                                })
                                  .then(
                                    (t) => {
                                      !e.signal.aborted && t.didConnect && (eI(t.linkId), eS(null), eN(null))
                                    },
                                    () => {
                                      e.signal.aborted || eN("failed")
                                    },
                                  )
                                  .finally(() => {
                                    eU.current === e && ((eU.current = null), e.signal.aborted || eO(!1))
                                  }))
                            },
                            children: eE
                              ? (0, o.jsx)(d.A, {
                                  id: "codex.pages.import.reconnect",
                                  defaultMessage: "Reconnect Notion",
                                })
                              : (0, o.jsx)(d.A, { id: "codex.pages.import.connect", defaultMessage: "Connect Notion" }),
                          })
                        : null,
                    ],
                  })),
            (el[74] = eC),
            (el[75] = eF),
            (el[76] = eg),
            (el[77] = ew),
            (el[78] = eE),
            (el[79] = eW?.link_id),
            (el[80] = ep),
            (el[81] = H))
          : (H = el[81]),
        el[82] !== eT || el[83] !== ek || el[84] !== em
          ? ((Q =
              null == ek
                ? null
                : (0, o.jsx)("p", {
                    id: em,
                    className: "select-none",
                    role: eT ? "status" : "alert",
                    children: (0, o.jsx)(d.A, { ...w[ek] }),
                  })),
            (el[82] = eT),
            (el[83] = ek),
            (el[84] = em),
            (el[85] = Q))
          : (Q = el[85]),
        el[86] !== eM || el[87] !== eu || el[88] !== eq || el[89] !== eR
          ? ((B =
              null == eM
                ? null
                : (0, o.jsxs)("div", {
                    className: "flex flex-col gap-2",
                    children: [
                      (0, o.jsx)("p", {
                        role: "failed" === eM.status ? "alert" : "status",
                        children:
                          "failed" === eM.status
                            ? (0, o.jsx)(d.A, {
                                id: "codex.pages.import.batch.failed",
                                defaultMessage:
                                  "The import could not finish. {count, plural, =0 {No imported starting pages were confirmed.} one {One starting page was imported.} other {# starting pages were imported.}}",
                                values: { count: eq.length },
                              })
                            : (0, o.jsx)(d.A, {
                                id: "codex.pages.import.batch.completed",
                                defaultMessage:
                                  "{count, plural, one {One starting page imported} other {# starting pages imported}}",
                                values: { count: eq.length },
                              }),
                      }),
                      eM.error?.code === "notion_source_forbidden"
                        ? (0, o.jsx)(d.A, {
                            id: "codex.pages.import.batch.sourceRejected",
                            defaultMessage:
                              "Some Notion pages could not be read. Check the links and your Notion access.",
                          })
                        : null,
                      eM.error?.code === "notion_source_unverifiable"
                        ? (0, o.jsx)(d.A, {
                            id: "codex.pages.import.batch.unverifiable",
                            defaultMessage: "Notion did not confirm complete, current content for every page",
                          })
                        : null,
                      eM.warnings?.length
                        ? (0, o.jsx)(d.A, {
                            id: "codex.pages.import.batch.warnings",
                            defaultMessage: "Some content may be missing. Check the notices in the imported pages.",
                          })
                        : null,
                      eq.map((e, t) =>
                        (0, o.jsx)(
                          g.$,
                          {
                            color: "secondary",
                            type: "button",
                            disabled: eR,
                            onClick: () => {
                              if (null != eU.current || null == eu) return
                              let t = new AbortController()
                              ;((eU.current = t),
                                eP(!0),
                                eN(null),
                                eu(e, AbortSignal.any([t.signal, AbortSignal.timeout(1e4)]))
                                  .catch(() => {
                                    t.signal.aborted || eN("open_failed")
                                  })
                                  .finally(() => {
                                    eU.current === t && ((eU.current = null), t.signal.aborted || eP(!1))
                                  }))
                            },
                            children: (0, o.jsx)(d.A, {
                              id: "codex.pages.import.batch.openPage",
                              defaultMessage: "Open imported page {number}",
                              values: { number: t + 1 },
                            }),
                          },
                          e,
                        ),
                      ),
                    ],
                  })),
            (el[86] = eM),
            (el[87] = eu),
            (el[88] = eq),
            (el[89] = eR),
            (el[90] = B))
          : (B = el[90]),
        el[91] !== eL || el[92] !== eM || el[93] !== ec || el[94] !== eR || el[95] !== ev
          ? ((K =
              null == ev || eR
                ? null
                : (0, o.jsxs)(o.Fragment, {
                    children: [
                      (0, o.jsx)("p", {
                        className: "text-secondary select-none",
                        children:
                          null == eM
                            ? (0, o.jsx)(d.A, {
                                id: "codex.pages.import.batch.newImportWarning",
                                defaultMessage:
                                  "A new import can create copies of pages already imported. Retry checks the original import.",
                              })
                            : (0, o.jsx)(d.A, {
                                id: "codex.pages.import.batch.terminalNewImportWarning",
                                defaultMessage: "A new import can create copies of pages already imported",
                              }),
                      }),
                      (0, o.jsx)(g.$, {
                        color: "secondary",
                        type: "button",
                        disabled: eL,
                        onClick: () => {
                          ;(e_(null), eA(null), eN(null), ec?.())
                        },
                        children: (0, o.jsx)(d.A, {
                          id: "codex.pages.import.batch.newImport",
                          defaultMessage: "New import",
                        }),
                      }),
                    ],
                  })),
            (el[91] = eL),
            (el[92] = eM),
            (el[93] = ec),
            (el[94] = eR),
            (el[95] = ev),
            (el[96] = K))
          : (K = el[96]),
        el[97] !== F ||
        el[98] !== $ ||
        el[99] !== W ||
        el[100] !== E ||
        el[101] !== V ||
        el[102] !== H ||
        el[103] !== Q ||
        el[104] !== B ||
        el[105] !== K
          ? ((Y = (0, o.jsxs)(f.OO, { className: "gap-4", spacing: "large", children: [F, $, W, E, V, H, Q, B, K] })),
            (el[97] = F),
            (el[98] = $),
            (el[99] = W),
            (el[100] = E),
            (el[101] = V),
            (el[102] = H),
            (el[103] = Q),
            (el[104] = B),
            (el[105] = K),
            (el[106] = Y))
          : (Y = el[106]))
      let eH = eR || eL,
        eQ = eT || null != eM ? w.done : w.cancel
      ;(el[107] !== eQ ? ((Z = (0, o.jsx)(d.A, { ...eQ })), (el[107] = eQ), (el[108] = Z)) : (Z = el[108]),
        el[109] !== er || el[110] !== eH || el[111] !== Z
          ? ((X = (0, o.jsx)(g.$, { color: "secondary", disabled: eH, onClick: er, type: "button", children: Z })),
            (el[109] = er),
            (el[110] = eH),
            (el[111] = Z),
            (el[112] = X))
          : (X = el[112]))
      let eB = eT || null != eM || ez || eR || eL || e$ || eG
      return (
        el[113] !== eD
          ? ((J = eD && (0, o.jsx)(d.A, { id: "codex.pages.import.batch.retry", defaultMessage: "Retry" })),
            (el[113] = eD),
            (el[114] = J))
          : (J = el[114]),
        el[115] !== eM || el[116] !== eR || el[117] !== eD
          ? ((ee =
              !eD && (eR && null == eM ? (0, o.jsx)(d.A, { ...w.importing }) : (0, o.jsx)(d.A, { ...w.importAction }))),
            (el[115] = eM),
            (el[116] = eR),
            (el[117] = eD),
            (el[118] = ee))
          : (ee = el[118]),
        el[119] !== eB || el[120] !== J || el[121] !== ee
          ? ((et = (0, o.jsxs)(g.$, { color: "primary", disabled: eB, type: "submit", children: [J, ee] })),
            (el[119] = eB),
            (el[120] = J),
            (el[121] = ee),
            (el[122] = et))
          : (et = el[122]),
        el[123] !== X || el[124] !== et
          ? ((en = (0, o.jsx)(f.OO, { spacing: "large", children: (0, o.jsxs)(f.Es, { children: [X, et] }) })),
            (el[123] = X),
            (el[124] = et),
            (el[125] = en))
          : (en = el[125]),
        el[126] !== eR || el[127] !== D || el[128] !== Y || el[129] !== en || el[130] !== O
          ? ((eo = (0, o.jsxs)(f.R4, { as: "form", "aria-busy": eR, onSubmit: O, children: [D, Y, en] })),
            (el[126] = eR),
            (el[127] = D),
            (el[128] = Y),
            (el[129] = en),
            (el[130] = O),
            (el[131] = eo))
          : (eo = el[131]),
        el[132] !== eo || el[133] !== L
          ? ((ea = (0, o.jsx)(m.lG, {
              open: !0,
              size: "compact",
              contentPosition: "scrollable",
              onOpenChange: L,
              children: eo,
            })),
            (el[132] = eo),
            (el[133] = L),
            (el[134] = ea))
          : (ea = el[134]),
        ea
      )
    }
    function _(e) {
      return { value: e.link_id, label: e.label }
    }
    function M(e) {
      return (0, o.jsx)(x.G, {
        href: "https://openai.slack.com/archives/C0BLYNN1GT0",
        initiator: "external_link",
        openTarget: "external-browser",
        appearance: "inherit",
        underline: "always",
        children: e,
      })
    }
    function A(e) {
      let { url: t } = e
      return t.trim()
    }
    function k(e) {
      let { url: t } = e
      return t.trim().length > 2048
    }
    function N(e) {
      let { url: t } = e
      return "" === t.trim()
    }
    function C(e, t) {
      return { id: t, url: e }
    }
    function S(e) {
      let t,
        n,
        l,
        i,
        r,
        s,
        d = (0, a.c)(20),
        { label: c, disabled: u, options: p, value: m, onChange: f } = e
      if (
        (d[0] !== p || d[1] !== m
          ? ((t = p.find((e) => e.value === m)?.label), (d[0] = p), (d[1] = m), (d[2] = t))
          : (t = d[2]),
        d[3] === Symbol.for("react.memo_cache_sentinel") ? ((n = (0, o.jsx)(b.HIf, {})), (d[3] = n)) : (n = d[3]),
        d[4] !== u || d[5] !== c || d[6] !== t
          ? ((l = (0, o.jsxs)(g.$, {
              className: "w-full justify-between",
              color: "field",
              contentLayout: "dropdown",
              size: "field",
              "aria-label": c,
              disabled: u,
              type: "button",
              children: [t, n],
            })),
            (d[4] = u),
            (d[5] = c),
            (d[6] = t),
            (d[7] = l))
          : (l = d[7]),
        d[8] !== f || d[9] !== p)
      ) {
        let e
        ;(d[11] !== f
          ? ((e = (e) =>
              (0, o.jsx)(h.ms.RadioItem, { value: e.value, onSelect: () => f(e.value), children: e.label }, e.value)),
            (d[11] = f),
            (d[12] = e))
          : (e = d[12]),
          (i = p.map(e)),
          (d[8] = f),
          (d[9] = p),
          (d[10] = i))
      } else i = d[10]
      return (
        d[13] !== i || d[14] !== m
          ? ((r = (0, o.jsx)(h.ms.RadioGroup, { value: m, children: i })), (d[13] = i), (d[14] = m), (d[15] = r))
          : (r = d[15]),
        d[16] !== u || d[17] !== l || d[18] !== r
          ? ((s = (0, o.jsx)(h.Ab, { disabled: u, matchTriggerWidth: !0, triggerButton: l, children: r })),
            (d[16] = u),
            (d[17] = l),
            (d[18] = r),
            (d[19] = s))
          : (s = d[19]),
        s
      )
    }
    let w = (0, c.YK)({
      loading: { id: "codex.pages.import.notionPluginLoading", defaultMessage: "Checking Notion plugin\u2026" },
      unavailable: {
        id: "codex.pages.import.notionPluginRequired",
        defaultMessage: "Install and enable the Notion plugin in Apps to import a page",
      },
      pluginFailed: {
        id: "codex.pages.import.notionPluginFailed",
        defaultMessage: "Couldn\u2019t check the Notion plugin. Close this dialog and try again.",
      },
      source_rejected: {
        id: "codex.pages.import.sourceRejected",
        defaultMessage: "Couldn\u2019t read this Notion page. Check the link and your Notion access.",
      },
      unverifiable: {
        id: "codex.pages.import.unverifiable",
        defaultMessage: "Notion did not return a verifiable complete, current page. Try again.",
      },
      providerLabel: { id: "codex.pages.import.providerLabel", defaultMessage: "Provider" },
      imported: { id: "codex.pages.import.imported", defaultMessage: "Page imported" },
      too_large: { id: "codex.pages.import.tooLarge", defaultMessage: "This content is too large to import" },
      unsupported: {
        id: "codex.pages.import.unsupported",
        defaultMessage: "This content cannot be imported with the selected provider and format",
      },
      rejected: {
        id: "codex.pages.import.rejected",
        defaultMessage: "Couldn\u2019t create a page here. Check your access and try again.",
      },
      failed: { id: "codex.pages.import.failed", defaultMessage: "Couldn\u2019t confirm the import. Try again" },
      open_failed: {
        id: "codex.pages.import.batch.openFailed",
        defaultMessage: "Couldn\u2019t load the imported page. Try opening it again",
      },
      done: { id: "codex.pages.import.done", defaultMessage: "Done" },
      cancel: { id: "codex.pages.import.cancel", defaultMessage: "Cancel" },
      importAction: { id: "codex.pages.import.submit", defaultMessage: "Import" },
      importing: { id: "codex.pages.import.pending", defaultMessage: "Importing\u2026" },
    })
    n.d(
      t,
      {},
      {
        PageImportDialogForHost: function (e) {
          let t,
            n = (0, a.c)(2)
          return (
            n[0] !== e
              ? ((t = (0, o.jsxs)(o.Fragment, {
                  children: [null, (0, o.jsx)(o.Fragment, { children: (0, o.jsx)(v, { ...e }) })],
                })),
                (n[0] = e),
                (n[1] = t))
              : (t = n[1]),
            t
          )
        },
      },
    )
  },
}
//# sourceMappingURL=561703.e402cb85b3.js.map
