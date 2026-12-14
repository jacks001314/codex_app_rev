export const __rspack_esm_ids = [923712]
export const __webpack_modules__ = {
  hrUf(e, t, n) {
    var l = n("alUj")
    ;(n("AApV"),
      (t.A = (e) =>
        (0, l.jsx)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: 14,
          height: 12,
          fill: "none",
          viewBox: "0 0 14 12",
          ...e,
          children: (0, l.jsx)("path", {
            fill: "currentColor",
            d: "M8 7.534C8 5.846 6.492 4.4 4.532 4.4S1.064 5.846 1.064 7.534c0 .615.195 1.19.538 1.678a.532.532 0 0 1 .093.365 6.178 6.178 0 0 1-.204 1.001c.37-.062.726-.151 1.075-.27l.1-.023c.1-.013.202.002.294.045a3.75 3.75 0 0 0 1.572.34C6.492 10.67 8 9.223 8 7.533Zm4.8-3.336c0-1.688-1.508-3.134-3.468-3.134-1.152 0-2.162.507-2.788 1.272a.533.533 0 0 1-.824-.675C6.553.645 7.867 0 9.332 0c2.458 0 4.532 1.837 4.532 4.198 0 .77-.226 1.49-.613 2.107.07.455.21.904.389 1.368a.532.532 0 0 1-.528.723 8.246 8.246 0 0 1-1.961-.354 4.73 4.73 0 0 1-.412.15.532.532 0 0 1-.308-1.02c.164-.049.322-.109.473-.178l.095-.034a.533.533 0 0 1 .299.013c.349.118.704.207 1.074.27a6.172 6.172 0 0 1-.203-1.002.532.532 0 0 1 .093-.365 2.903 2.903 0 0 0 .538-1.678ZM9.064 7.534c0 2.362-2.074 4.2-4.532 4.2a4.826 4.826 0 0 1-1.822-.355 8.139 8.139 0 0 1-1.676.332l-.282.021a.532.532 0 0 1-.528-.723l.142-.391a5.85 5.85 0 0 0 .247-.977A3.95 3.95 0 0 1 0 7.534c0-2.361 2.074-4.198 4.532-4.198s4.532 1.837 4.532 4.198Z",
          }),
        })))
  },
  HjsO(e, t, n) {
    function l() {
      return { sources: [], selection: { status: "idle" } }
    }
    n.d(
      t,
      {},
      {
        Z: function (e, t) {
          switch (t.type) {
            case "reset":
              return l()
            case "dismiss":
              return "open" === e.selection.status ? { ...e, selection: { ...e.selection, status: "dismissed" } } : e
            case "open":
              return { ...e, selection: { status: "open", category: t.category } }
            case "reconcile": {
              let n = t.sources,
                l = n.at(-1)
              if (void 0 === l)
                return 0 === e.sources.length && "idle" === e.selection.status
                  ? e
                  : { sources: n, selection: { status: "idle" } }
              if (
                n.length === e.sources.length &&
                n.every((t, n) => t.mentionId === e.sources[n]?.mentionId && t.category === e.sources[n]?.category)
              )
                return e
              let i = e.selection,
                a = n.findLast((t) => !e.sources.some((e) => e.mentionId === t.mentionId && e.category === t.category))
              if (
                "idle" !== i.status &&
                n.some((e) => e.category === i.category) &&
                (void 0 === a || a.category === i.category)
              )
                return { sources: n, selection: i }
              return { sources: n, selection: { status: "open", category: (a ?? l).category } }
            }
          }
        },
        y: l,
      },
    )
  },
  Aetk(e, t, n) {
    var l = n("iRMi"),
      i = n("fo2r"),
      a = n("yGJW"),
      s = n("Sd8U")
    let r = (0, i.vP)(s.PR, null),
      o = (0, i.vP)(s.PR, null)
    function u(e, t) {
      e.set(r, t)
    }
    function c(e, t) {
      ;((0, a.yy)(e, l.CodexNewChatSuggestionEvent, {
        action: l.CodexNewChatSuggestionAction.CODEX_NEW_CHAT_SUGGESTION_ACTION_MESSAGE_SENT,
        categoryId: t.categoryId,
        suggestionId: t.suggestionId,
        suggestionLevel: t.suggestionLevel,
        surface: t.surface,
      }),
        e.get(r) === t && d(e))
    }
    function d(e) {
      ;(e.set(r, null), p(e))
    }
    function p(e) {
      e.set(o, null)
    }
    n.d(
      t,
      {},
      {
        G0: function (e, t) {
          ;(u(e, t), e.set(o, t))
        },
        J6: function (e) {
          return e.get(r)
        },
        OK: function (e) {
          e.get(r)?.preserveAttributionOnArtifactTemplateOpen ? p(e) : d(e)
        },
        R: d,
        dN: u,
        iH: p,
        rV: o,
        vn: function (e) {
          let t = e.get(r)
          null != t && c(e, t)
        },
        zn: c,
      },
    )
  },
  RAeG(e, t, n) {
    var l = n("OuPJ"),
      i = n("f6KK"),
      a = n("rS3J"),
      s = n("v2mk")
    let r = "plugin://"
    function o(e) {
      let t = e.toLowerCase().replaceAll("\\", "/")
      if (t.startsWith(r)) return (0, l.AH)(t.slice(r.length).split("@")[0])
      if (t.startsWith("app://")) return (0, l.AH)(t.slice(6))
      let n = t.match(/(?:^|\/)skills\/(?:\.system\/)?([^/]+)\/skill\.md$/)?.[1]
      return null == n ? null : (0, l.AH)(n)
    }
    n.d(
      t,
      {},
      {
        XZ: function (e, t) {
          let n = []
          return (
            e.descendants((e) => {
              if (!(0, s.E)(e.type.name, "skillMention", "pluginMention", "appMention")) return !0
              let l = "string" == typeof e.attrs.path ? e.attrs.path : "",
                i = o(l)
              return (null != i && ("site" !== i || t) && n.push({ mentionId: l, category: i }), !0)
            }),
            n
          )
        },
        k8: function (e, t, n) {
          let { state: l, dispatch: a } = e.view,
            s = i.U3.atEnd(l.doc),
            r = s.$from.nodeBefore
          ;(a(l.tr.setSelection(s)),
            null == r || (r.isText && /\s$/.test(r.text ?? "")) || e.insertTextAtSelection(" "))
          let o = "__CODEX_TEMPLATE_NAME_PLACEHOLDER__",
            u = n.formatMessage(
              { id: "home.artifactTemplates.useTemplate.prompt", defaultMessage: "Use the {templateName} template." },
              { templateName: o },
            ),
            c = u.indexOf(o)
          if (-1 === c) {
            ;(e.insertMentionAtSelection(t), e.insertTextAtSelection(u))
            return
          }
          let d = u.slice(0, c),
            p = u.slice(c + o.length).replaceAll(o, () => t.displayName)
          ;(e.insertTextAtSelection(d), e.insertMentionAtSelection(t))
          let { state: m, dispatch: g } = e.view,
            f = m.selection.from - 1,
            h = m.tr.insertText(p, f, m.selection.from)
          ;(h.setSelection(i.U3.create(h.doc, f + p.length)), g(h))
        },
        lI: o,
        ss: function (e) {
          let t = null,
            n = 0
          for (let l = (0, a.ex)(e, n); null != l; l = (0, a.ex)(e, n)) ((t = o((0, a.gh)(l.path)) ?? t), (n = l.end))
          return t
        },
      },
    )
  },
  P50e(e, t, n) {
    var l = n("Kt3w"),
      i = n("fo2r"),
      a = n("DD2M"),
      s = n("Isak"),
      r = n("rS3J"),
      o = n("yGJW"),
      u = n("Sd8U")
    let c = (0, i.vP)(u.PR, null),
      d = (0, i.vP)(u.PR, null)
    function p(e, t, n) {
      let i = void 0 === n ? e.get(c) : n
      null != i &&
        (e.set(d, {
          ...i,
          type: "template",
          templateId: t.templateId,
          templateOrigin: t.templateOrigin,
          inclusion: t.inclusion,
        }),
        (0, o.yy)(e, l.CodexArtifactTemplateSelected, {
          ...i,
          ...(null == t.templateId ? {} : { templateId: t.templateId }),
          templateOrigin: t.templateOrigin,
        }))
    }
    function m(e, t) {
      let n = 0
      for (let l = (0, r.ex)(e, n); null != l; l = (0, r.ex)(e, n)) {
        if ((0, r.gh)(l.path) === t) return !0
        n = l.end
      }
      return !1
    }
    n.d(
      t,
      {},
      {
        c$: p,
        iy: function (e, t) {
          let n = (function (e) {
            switch (e) {
              case "document":
                return l.CodexArtifactTemplateCarouselKind.CODEX_ARTIFACT_TEMPLATE_CAROUSEL_KIND_DOCUMENT
              case "presentation":
                return l.CodexArtifactTemplateCarouselKind.CODEX_ARTIFACT_TEMPLATE_CAROUSEL_KIND_PRESENTATION
              case "spreadsheet":
                return l.CodexArtifactTemplateCarouselKind.CODEX_ARTIFACT_TEMPLATE_CAROUSEL_KIND_SPREADSHEET
              case "site":
                return null
            }
          })(t)
          if (null == n) return (e.set(c, null), null)
          let i = { journeyId: (0, a.A)(), carouselKind: n }
          return (e.set(c, i), (0, o.yy)(e, l.CodexArtifactTemplateCarouselShown, i), i)
        },
        qv: function (e, { attachmentPath: t, journey: n, templateId: i }) {
          p(
            e,
            {
              templateId: i,
              templateOrigin: l.CodexArtifactTemplateOrigin.CODEX_ARTIFACT_TEMPLATE_ORIGIN_BUILT_IN_ASSET,
              inclusion: { type: "attachment", path: t },
            },
            n,
          )
        },
        rY: function (e, { fileAttachments: t, persistedPrompt: n }) {
          let i = e.get(d)
          if ((e.set(d, null), null != i)) {
            var a, s, r
            if (
              "create" === i.type
                ? m(n, i.mentionPath)
                : ((a = i.inclusion),
                  (s = n),
                  (r = t),
                  "mention" === a.type ? m(s, a.path) : r.some((e) => e.path === a.path))
            ) {
              if ("create" === i.type)
                return void (0, o.yy)(e, l.CodexArtifactTemplateCreateNewTemplatePromptSubmitted, {
                  journeyId: i.journeyId,
                  carouselKind: i.carouselKind,
                })
              ;(0, o.yy)(e, l.CodexArtifactTemplatePromptSubmitted, {
                journeyId: i.journeyId,
                carouselKind: i.carouselKind,
                ...(null == i.templateId ? {} : { templateId: i.templateId }),
                templateOrigin: i.templateOrigin,
              })
            }
          }
        },
        sv: function (e, t) {
          let n = e.get(c)
          null != n &&
            ((0, o.yy)(e, l.CodexArtifactTemplateCarouselDismissed, { ...n, dismissReason: t }), e.set(c, null))
        },
        tN: function (e, t) {
          p(e, {
            templateId:
              "system" === t.scope ? (0, s.A)(`${t.scope}:${t.name}`, "6b4ea11a-b46f-4e9d-957d-35b6f934874c") : void 0,
            templateOrigin: (function (e) {
              switch (e) {
                case "system":
                  return l.CodexArtifactTemplateOrigin.CODEX_ARTIFACT_TEMPLATE_ORIGIN_SYSTEM_SKILL
                case "user":
                  return l.CodexArtifactTemplateOrigin.CODEX_ARTIFACT_TEMPLATE_ORIGIN_USER_SKILL
                case "repo":
                  return l.CodexArtifactTemplateOrigin.CODEX_ARTIFACT_TEMPLATE_ORIGIN_REPO_SKILL
                case "admin":
                  return l.CodexArtifactTemplateOrigin.CODEX_ARTIFACT_TEMPLATE_ORIGIN_ADMIN_SKILL
              }
            })(t.scope),
            inclusion: { type: "mention", path: t.path },
          })
        },
        u4: function (e, t) {
          let n = e.get(c)
          null != n &&
            (e.set(d, { ...n, type: "create", mentionPath: t }),
            (0, o.yy)(e, l.CodexArtifactTemplateCreateNewTemplateSelected, { ...n }))
        },
        zD: c,
      },
    )
  },
  BI7S(e, t, n) {
    var l = n("HjsO"),
      i = n("fo2r"),
      a = n("Aetk"),
      s = n("I1cu"),
      r = n("Sd8U"),
      o = n("RAeG"),
      u = n("P50e")
    let c = (0, i.vP)(r.PR, l.y),
      d = (0, i.vP)(r.PR, !1),
      p = (0, i.un)(r.PR, ({ get: e }) => e(d) || "open" === e(c).selection.status),
      m = (0, i.un)(r.PR, ({ get: e }) => e(d) || ("open" === e(c).selection.status && null != (0, o.ss)(e(s.$e))))
    n.d(
      t,
      {},
      {
        LM: m,
        b1: d,
        d_: p,
        ek: c,
        ir: function ({ scope: e, path: t }) {
          let n = (0, o.lI)(t)
          null != n && ((0, a.OK)(e), e.set(c, (e) => (0, l.Z)(e, { type: "open", category: n })))
        },
        td: function (e) {
          ;(e.set(d, !1), (0, a.R)(e), e.set(u.zD, null), e.set(c, (e) => (0, l.Z)(e, { type: "dismiss" })))
        },
      },
    )
  },
  R2HH(e, t, n) {
    n.d(t, { Ox: () => W, Jc: () => G, yl: () => k })
    var l = n("alUj"),
      i = n("niyd"),
      a = n("i5ac"),
      s = n.n(a),
      r = n("fo2r"),
      o = n("AApV"),
      u = n("Uokk"),
      c = n("tl2n"),
      d = n("u0X2"),
      p = n("Qm75"),
      m = n("qfej"),
      g = n("Wv1R"),
      f = n("VaJ5"),
      h = n("on57"),
      y = n("E6P3"),
      v = n("tnQ4"),
      b = n("UxN3"),
      I = n("bIvi"),
      S = n("OOvA")
    function k(e) {
      let t,
        n,
        a,
        s,
        r,
        o,
        c,
        d = (0, i.c)(50),
        {
          preserveHighlightOnItemsChange: p,
          className: m,
          closeOnNoResults: g,
          containerRef: f,
          density: h,
          footer: y,
          footerSectionId: v,
          header: b,
          iconSize: k,
          isActive: x,
          loadingIcons: w,
          noResults: A,
          sections: L,
          onUpdateSelectedMention: T,
          onAddContext: C,
          onRequestClose: E,
          placement: P,
          query: R,
          chromeVariant: N,
          fixedSectionHeaders: O,
          isHomeMenu: U,
          keyboardEventTarget: q,
          keyboardVariant: j,
        } = e,
        H = void 0 === x || x,
        z = void 0 === P ? "bottom" : P,
        $ = void 0 === R ? "" : R,
        D = void 0 === N ? "default" : N,
        K = void 0 !== O && O,
        F = void 0 !== U && U
      d[0] !== L ? ((t = new Map(L.flatMap(M))), (d[0] = L), (d[1] = t)) : (t = d[1])
      let W = t
      d[2] !== W ? ((n = (e) => W.get(e) ?? null), (d[2] = W), (d[3] = n)) : (n = d[3])
      let V = (0, I.K)(n),
        G = null != b,
        Q = null == v ? y : void 0
      if (
        (d[4] !== A
          ? ((a = A ?? (0, l.jsx)(u.A, { id: "composer.atMentionList.noResults", defaultMessage: "No results" })),
            (d[4] = A),
            (d[5] = a))
          : (a = d[5]),
        d[6] !== V || d[7] !== T
          ? ((s = (e) => {
              T(null == e ? null : () => V(e.key))
            }),
            (d[6] = V),
            (d[7] = T),
            (d[8] = s))
          : (s = d[8]),
        d[9] !== V || d[10] !== W || d[11] !== C || d[12] !== T
          ? ((r = (e) => {
              let t = W.get(e.key)
              null != t && (T(() => V(e.key)), C(t))
            }),
            (d[9] = V),
            (d[10] = W),
            (d[11] = C),
            (d[12] = T),
            (d[13] = r))
          : (r = d[13]),
        d[14] !== y || d[15] !== v || d[16] !== b || d[17] !== k || d[18] !== w || d[19] !== L)
      ) {
        let e
        ;(d[21] !== y || d[22] !== v || d[23] !== b || d[24] !== k || d[25] !== w
          ? ((e = (e) => ({
              ref: e.ref,
              footer: e.id === v ? y : void 0,
              emptyState:
                null == e.emptyState || ((null != b || null != w) && e.isLoading)
                  ? null
                  : (0, l.jsx)(u.A, { ...e.emptyState }),
              id: e.id,
              isError: e.isError,
              isLoading: e.isLoading,
              items: e.items.map((e) => ({
                ariaLabel: e.ariaLabel,
                content: (0, l.jsx)(_, { entry: e, iconSize: k }),
                placeholder: (0, l.jsxs)(l.Fragment, {
                  children: [
                    e.labelElement ?? e.label,
                    " ",
                    e.detailElement ?? e.detail,
                    " ",
                    e.allowLabelAndDetailToShrink && null != e.detail ? e.detailSuffix : null,
                    " ",
                    e.trailingContent,
                  ],
                }),
                disabled: e.disabled,
                key: e.key,
                pluginImpressionId: e.pluginImpression?.pluginId,
                selectionAliases: [e.label, ...(e.searchTerms ?? [])],
                tooltipText: e.tooltipText,
                renderWithPreview: e.renderWithPreview,
              })),
              showTitle: e.showTitle,
              title: "string" == typeof e.title ? e.title : (0, l.jsx)(u.A, { ...e.title, values: e.titleValues }),
            })),
            (d[21] = y),
            (d[22] = v),
            (d[23] = b),
            (d[24] = k),
            (d[25] = w),
            (d[26] = e))
          : (e = d[26]),
          (o = L.map(e)),
          (d[14] = y),
          (d[15] = v),
          (d[16] = b),
          (d[17] = k),
          (d[18] = w),
          (d[19] = L),
          (d[20] = o))
      } else o = d[20]
      return (
        d[27] !== D ||
        d[28] !== m ||
        d[29] !== g ||
        d[30] !== f ||
        d[31] !== h ||
        d[32] !== K ||
        d[33] !== b ||
        d[34] !== H ||
        d[35] !== F ||
        d[36] !== q ||
        d[37] !== j ||
        d[38] !== w ||
        d[39] !== E ||
        d[40] !== z ||
        d[41] !== p ||
        d[42] !== $ ||
        d[43] !== Q ||
        d[44] !== a ||
        d[45] !== s ||
        d[46] !== r ||
        d[47] !== o ||
        d[48] !== G
          ? ((c = (0, l.jsx)(S.d, {
              className: m,
              preserveHighlightOnItemsChange: p,
              closeOnNoResults: g,
              containerRef: f,
              chromeVariant: D,
              density: h,
              fixedSectionHeaders: K,
              header: b,
              loadingIcons: w,
              showHeaderDividerOnScroll: G,
              footer: Q,
              isActive: H,
              isHomeMenu: F,
              keyboardEventTarget: q,
              keyboardVariant: j,
              noResults: a,
              onHighlight: s,
              onRequestClose: E,
              placement: z,
              onSelect: r,
              query: $,
              sections: o,
            })),
            (d[27] = D),
            (d[28] = m),
            (d[29] = g),
            (d[30] = f),
            (d[31] = h),
            (d[32] = K),
            (d[33] = b),
            (d[34] = H),
            (d[35] = F),
            (d[36] = q),
            (d[37] = j),
            (d[38] = w),
            (d[39] = E),
            (d[40] = z),
            (d[41] = p),
            (d[42] = $),
            (d[43] = Q),
            (d[44] = a),
            (d[45] = s),
            (d[46] = r),
            (d[47] = o),
            (d[48] = G),
            (d[49] = c))
          : (c = d[49]),
        c
      )
    }
    function M(e) {
      return e.items.map(x)
    }
    function x(e) {
      return [e.key, e]
    }
    function _(e) {
      let t,
        n,
        a,
        s,
        r,
        o = (0, i.c)(22),
        { entry: u, iconSize: c } = e,
        d = 20 === c ? "size-5 shrink-0" : "icon-xs shrink-0"
      o[0] !== u.icon || o[1] !== u.iconElement || o[2] !== d
        ? ((t = u.iconElement ?? (u.icon ? (0, l.jsx)(b.b5, { icon: u.icon, legacyClassName: d }) : null)),
          (o[0] = u.icon),
          (o[1] = u.iconElement),
          (o[2] = d),
          (o[3] = t))
        : (t = o[3])
      let p = t
      return (
        o[4] !== u.iconImage || o[5] !== p || o[6] !== d
          ? ((n = u.iconImage?.src
              ? (0, l.jsx)(
                  y.R,
                  {
                    className: (0, h.A)("rounded-2xs", d),
                    alt: "",
                    src: u.iconImage.src,
                    monochrome: u.iconImage.monochrome,
                    fallback: (0, l.jsx)(l.Fragment, { children: p }),
                  },
                  u.iconImage.src,
                )
              : p),
            (o[4] = u.iconImage),
            (o[5] = p),
            (o[6] = d),
            (o[7] = n))
          : (n = o[7]),
        o[8] !== u.trailingContent || o[9] !== u.trailingDetail
          ? ((a =
              u.trailingContent ??
              (null != u.trailingDetail
                ? (0, l.jsx)("span", {
                    className:
                      "max-w-1/2 min-w-0 shrink-0 truncate text-end text-sm text-codex-description select-none",
                    children: u.trailingDetail,
                  })
                : null)),
            (o[8] = u.trailingContent),
            (o[9] = u.trailingDetail),
            (o[10] = a))
          : (a = o[10]),
        o[11] !== u.allowLabelAndDetailToShrink ||
        o[12] !== u.detail ||
        o[13] !== u.detailElement ||
        o[14] !== u.detailSuffix ||
        o[15] !== u.label ||
        o[16] !== u.labelElement
          ? ((s =
              u.allowLabelAndDetailToShrink && null != u.detail
                ? (0, l.jsxs)("span", {
                    className: "flex min-w-0 shrink items-center gap-1",
                    children: [
                      (0, l.jsxs)("span", {
                        className: "flex min-w-0 shrink items-center gap-menu-row-content",
                        children: [
                          (0, l.jsx)("span", {
                            className: "min-w-0 shrink truncate",
                            children: u.labelElement ?? u.label,
                          }),
                          (0, l.jsx)("span", {
                            className: "min-w-0 shrink truncate text-sm text-codex-description",
                            children: u.detailElement ?? u.detail,
                          }),
                        ],
                      }),
                      null == u.detailSuffix
                        ? null
                        : (0, l.jsx)("span", {
                            className: "shrink-0 text-sm text-codex-description",
                            children: u.detailSuffix,
                          }),
                    ],
                  })
                : (0, l.jsxs)("span", {
                    className: "flex min-w-0 items-center gap-menu-row-content",
                    children: [
                      (0, l.jsx)("span", {
                        className: (0, h.A)("min-w-0 truncate", null != u.detail && "shrink-0"),
                        children: u.labelElement ?? u.label,
                      }),
                      null == u.detail
                        ? null
                        : (0, l.jsx)("span", {
                            className: "min-w-0 flex-1 truncate text-sm text-codex-description",
                            children: u.detailElement ?? u.detail,
                          }),
                    ],
                  })),
            (o[11] = u.allowLabelAndDetailToShrink),
            (o[12] = u.detail),
            (o[13] = u.detailElement),
            (o[14] = u.detailSuffix),
            (o[15] = u.label),
            (o[16] = u.labelElement),
            (o[17] = s))
          : (s = o[17]),
        o[18] !== n || o[19] !== a || o[20] !== s
          ? ((r = (0, l.jsx)(v.sW, { leftIcon: n, trailingContent: a, children: s })),
            (o[18] = n),
            (o[19] = a),
            (o[20] = s),
            (o[21] = r))
          : (r = o[21]),
        r
      )
    }
    var w = n("bVeK"),
      A = n("VsZQ"),
      L = n("EShr")
    function T(e) {
      let t,
        n,
        a,
        s,
        r,
        c,
        d,
        p,
        m,
        g,
        f,
        h = (0, i.c)(25),
        { keyboardEventTarget: y, onSelect: v, peopleEnabled: b, selectedKey: I } = e,
        S = (0, A.A)(),
        k = (0, o.useRef)(null)
      ;(h[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = { key: "all", name: (0, l.jsx)(u.A, { id: "composer.atMentionTabs.all", defaultMessage: "All" }) }),
          (h[0] = t))
        : (t = h[0]),
        h[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = {
              key: "people",
              name: (0, l.jsx)(u.A, { id: "composer.atMentionTabs.people", defaultMessage: "People" }),
            }),
            (h[1] = n))
          : (n = h[1]),
        h[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = {
              key: "files",
              name: (0, l.jsx)(u.A, { id: "composer.atMentionTabs.files", defaultMessage: "Files" }),
            }),
            (h[2] = a))
          : (a = h[2]),
        h[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = [
              t,
              n,
              a,
              { key: "chats", name: (0, l.jsx)(u.A, { id: "composer.atMentionTabs.chats", defaultMessage: "Chats" }) },
            ]),
            (h[3] = s))
          : (s = h[3]),
        h[4] !== b
          ? ((r = s.filter((e) => {
              let { key: t } = e
              return "people" !== t || b
            })),
            (h[4] = b),
            (h[5] = r))
          : (r = h[5]))
      let M = r
      h[6] !== y || h[7] !== v || h[8] !== I || h[9] !== M
        ? ((c = (e) => {
            if (
              e.defaultPrevented ||
              e.isComposing ||
              229 === e.keyCode ||
              e.altKey ||
              e.ctrlKey ||
              e.metaKey ||
              e.shiftKey ||
              ("ArrowLeft" !== e.key && "ArrowRight" !== e.key)
            )
              return
            ;(e.preventDefault(), e.stopPropagation())
            let t = y ?? window,
              n = null != k.current && "rtl" === t.getComputedStyle(k.current).direction,
              l = e.key === (n ? "ArrowLeft" : "ArrowRight"),
              i = M.findIndex((e) => {
                let { key: t } = e
                return t === I
              })
            v(M[(i + (l ? 1 : -1) + M.length) % M.length].key)
          }),
          (h[6] = y),
          (h[7] = v),
          (h[8] = I),
          (h[9] = M),
          (h[10] = c))
        : (c = h[10])
      let x = (0, o.useEffectEvent)(c)
      return (
        h[11] !== x || h[12] !== y
          ? ((d = () => {
              let e = y ?? window
              return (e.addEventListener("keydown", x, !0), () => e.removeEventListener("keydown", x, !0))
            }),
            (h[11] = x),
            (h[12] = y),
            (h[13] = d))
          : (d = h[13]),
        h[14] !== y ? ((p = [y]), (h[14] = y), (h[15] = p)) : (p = h[15]),
        (0, o.useEffect)(d, p),
        h[16] !== S
          ? ((m = S.formatMessage({ id: "composer.atMentionTabs.label", defaultMessage: "Mention categories" })),
            (h[16] = S),
            (h[17] = m))
          : (m = h[17]),
        h[18] !== M ? ((g = M.map(C)), (h[18] = M), (h[19] = g)) : (g = h[19]),
        h[20] !== v || h[21] !== I || h[22] !== g || h[23] !== m
          ? ((f = (0, l.jsx)("div", {
              ref: k,
              className: "p-1 select-none",
              role: "presentation",
              onMouseDown: E,
              children: (0, l.jsx)(L.T, { ariaLabel: m, onSelect: v, options: g, selectedId: I, variant: "filter" }),
            })),
            (h[20] = v),
            (h[21] = I),
            (h[22] = g),
            (h[23] = m),
            (h[24] = f))
          : (f = h[24]),
        f
      )
    }
    function C(e) {
      let { key: t, name: n } = e
      return { id: t, label: n }
    }
    function E(e) {
      return e.preventDefault()
    }
    var P = n("H5Qk")
    function R(e) {
      let t,
        n,
        a,
        s,
        r,
        o,
        u,
        c,
        d,
        p,
        m,
        g,
        h,
        y,
        v,
        b,
        I,
        S,
        M,
        x,
        _,
        w = (0, i.c)(57)
      ;(w[0] !== e
        ? (({
            leadingItems: t,
            prioritizeLeadingItems: s,
            query: r,
            sections: o,
            source: c,
            selectedCategory: u,
            onSelectCategory: a,
            ...n
          } = e),
          (w[0] = e),
          (w[1] = t),
          (w[2] = n),
          (w[3] = a),
          (w[4] = s),
          (w[5] = r),
          (w[6] = o),
          (w[7] = u),
          (w[8] = c))
        : ((t = w[1]), (n = w[2]), (a = w[3]), (s = w[4]), (r = w[5]), (o = w[6]), (u = w[7]), (c = w[8])),
        w[9] !== o ? ((d = o.some(H)), (w[9] = o), (w[10] = d)) : (d = w[10]))
      let A = d,
        L = null == c,
        C = L && ("people" !== u || A) ? u : "all"
      if (
        w[11] !== C ||
        w[12] !== t ||
        w[13] !== n ||
        w[14] !== a ||
        w[15] !== A ||
        w[16] !== s ||
        w[17] !== r ||
        w[18] !== o ||
        w[19] !== L ||
        w[20] !== c
      ) {
        let e
        w[32] !== C || w[33] !== o
          ? ((e =
              "all" === C
                ? o
                : o.filter((e) => {
                    switch (C) {
                      case "chats":
                        return ["threads", "chatgpt-conversations"].includes(e.id)
                      case "files":
                        return ["pages", "files"].includes(e.id)
                      default:
                        return e.id === C
                    }
                  })),
            (w[32] = C),
            (w[33] = o),
            (w[34] = e))
          : (e = w[34])
        let i = (0, f._d)(e, c),
          u = i.filter(j).map(q),
          d =
            "all" === C && null == c
              ? [
                  ...(0, f.Zg)([], r, t, s, "page").filter(U),
                  ...(function (e, t) {
                    let n = /\S\s+\S/u.test(t),
                      l = new Map()
                    for (let t of e) {
                      let e = t.id
                      ;(("pages" === e || t.titleValues?.scope === "Library") && (e = "files"),
                        ("threads" === e || "chatgpt-conversations" === e) && (e = "chats"))
                      let n = l.get(e)
                      null == n ? l.set(e, [t]) : n.push(t)
                    }
                    return Array.from(l, ([e, l]) => {
                      let i = (0, f.Zg)(
                          n && "people" !== e ? l.map((e) => ({ ...e, queryMatchMode: void 0 })) : l,
                          t,
                          [],
                          !1,
                          "page",
                          8,
                        ),
                        a = {
                          ...l[0],
                          id: e,
                          title: l[0].title,
                          showTitle: !0,
                          items: i.flatMap((e) => e.items),
                          isLoading: i.some((e) => e.isLoading),
                          isError: i.some((e) => e.isError),
                          emptyState: i.find((e) => null != e.emptyState)?.emptyState ?? null,
                        }
                      return (
                        "files" === e
                          ? (a.title = (0, P.zR)({ id: "pages.mentions.filesSection", defaultMessage: "Files" }))
                          : "chats" === e &&
                            (a.title = (0, P.zR)({ id: "pages.mentions.chatsSection", defaultMessage: "Chats" })),
                        a
                      )
                    })
                  })(i, r),
                ]
              : (0, f.Zg)(
                  i,
                  r,
                  "all" !== C || (c?.kind === "at-mention-category" && "spaces" === c.category) ? [] : t,
                  s,
                  "page",
                  "all" !== C || c?.kind === "at-mention-category" ? 20 : void 0,
                )
        ;((p = k),
          w[35] !== C || w[36] !== r || w[37] !== c
            ? ((h = JSON.stringify([r, C, c])), (w[35] = C), (w[36] = r), (w[37] = c), (w[38] = h))
            : (h = w[38]),
          (y = n),
          (v = "user"),
          (b = i.some(O) ? n.footer : void 0),
          (I = "all" === C && null == c ? n.footerSectionId : void 0),
          (S = 0 === u.length ? void 0 : Array.from({ length: 3 }, (e, t) => u[t % u.length])),
          w[39] !== C || w[40] !== n || w[41] !== a || w[42] !== A || w[43] !== L
            ? ((M = L
                ? (0, l.jsx)(T, {
                    keyboardEventTarget: n.keyboardEventTarget,
                    onSelect: a,
                    peopleEnabled: A,
                    selectedKey: C,
                  })
                : null),
              (w[39] = C),
              (w[40] = n),
              (w[41] = a),
              (w[42] = A),
              (w[43] = L),
              (w[44] = M))
            : (M = w[44]),
          (x = "all" === C ? n.onRequestClose : void 0),
          (m = r),
          (g = "all" === C ? d : d.map(N)),
          (w[11] = C),
          (w[12] = t),
          (w[13] = n),
          (w[14] = a),
          (w[15] = A),
          (w[16] = s),
          (w[17] = r),
          (w[18] = o),
          (w[19] = L),
          (w[20] = c),
          (w[21] = p),
          (w[22] = m),
          (w[23] = g),
          (w[24] = h),
          (w[25] = y),
          (w[26] = v),
          (w[27] = b),
          (w[28] = I),
          (w[29] = S),
          (w[30] = M),
          (w[31] = x))
      } else
        ((p = w[21]),
          (m = w[22]),
          (g = w[23]),
          (h = w[24]),
          (y = w[25]),
          (v = w[26]),
          (b = w[27]),
          (I = w[28]),
          (S = w[29]),
          (M = w[30]),
          (x = w[31]))
      return (
        w[45] !== p ||
        w[46] !== m ||
        w[47] !== g ||
        w[48] !== h ||
        w[49] !== y ||
        w[50] !== v ||
        w[51] !== b ||
        w[52] !== I ||
        w[53] !== S ||
        w[54] !== M ||
        w[55] !== x
          ? ((_ = (0, l.jsx)(
              p,
              {
                ...y,
                preserveHighlightOnItemsChange: v,
                footer: b,
                footerSectionId: I,
                loadingIcons: S,
                header: M,
                onRequestClose: x,
                query: m,
                sections: g,
              },
              h,
            )),
            (w[45] = p),
            (w[46] = m),
            (w[47] = g),
            (w[48] = h),
            (w[49] = y),
            (w[50] = v),
            (w[51] = b),
            (w[52] = I),
            (w[53] = S),
            (w[54] = M),
            (w[55] = x),
            (w[56] = _))
          : (_ = w[56]),
        _
      )
    }
    function N(e) {
      return { ...e, showTitle: !1 }
    }
    function O(e) {
      return "people" === e.id
    }
    function U(e) {
      return e.items.length > 0
    }
    function q(e) {
      switch (e.id) {
        case "people":
          return (0, l.jsx)(w.ZDC, {}, e.id)
        case "spaces":
          return (0, l.jsx)(w.i2, {}, e.id)
        case "pages":
          return (0, l.jsx)(w.oQS, {}, e.id)
        case "files":
          return (0, l.jsx)(w.Z1A, {}, e.id)
        case "threads":
        case "chatgpt-conversations":
          return (0, l.jsx)(w.OHc, {}, e.id)
        default:
          return (0, l.jsx)(w.uxM, {}, e.id)
      }
    }
    function j(e) {
      return e.isLoading
    }
    function H(e) {
      return "people" === e.id
    }
    var z = n("OWtl"),
      $ = n("WFY2"),
      D = n("GEsy"),
      K = n("xAmH"),
      F = n("KMx9")
    function W(e) {
      let t,
        n = (0, i.c)(17)
      if ((0, m.Lo)(e.source)) {
        let t
        return (
          n[0] !== e.chromeVariant ||
          n[1] !== e.className ||
          n[2] !== e.closeOnNoResults ||
          n[3] !== e.fixedSectionHeaders ||
          n[4] !== e.hostId ||
          n[5] !== e.isHomeMenu ||
          n[6] !== e.keyboardEventTarget ||
          n[7] !== e.keyboardVariant ||
          n[8] !== e.onAddContext ||
          n[9] !== e.onRequestClose ||
          n[10] !== e.onUpdateSelectedMention ||
          n[11] !== e.placement ||
          n[12] !== e.query ||
          n[13] !== e.source
            ? ((t = (0, l.jsx)(G, {
                className: e.className,
                chromeVariant: e.chromeVariant,
                closeOnNoResults: e.closeOnNoResults,
                fixedSectionHeaders: e.fixedSectionHeaders,
                hostId: e.hostId,
                isHomeMenu: e.isHomeMenu,
                keyboardEventTarget: e.keyboardEventTarget,
                keyboardVariant: e.keyboardVariant,
                onAddContext: e.onAddContext,
                onRequestClose: e.onRequestClose,
                onUpdateSelectedMention: e.onUpdateSelectedMention,
                placement: e.placement,
                query: e.query,
                source: e.source,
              })),
              (n[0] = e.chromeVariant),
              (n[1] = e.className),
              (n[2] = e.closeOnNoResults),
              (n[3] = e.fixedSectionHeaders),
              (n[4] = e.hostId),
              (n[5] = e.isHomeMenu),
              (n[6] = e.keyboardEventTarget),
              (n[7] = e.keyboardVariant),
              (n[8] = e.onAddContext),
              (n[9] = e.onRequestClose),
              (n[10] = e.onUpdateSelectedMention),
              (n[11] = e.placement),
              (n[12] = e.query),
              (n[13] = e.source),
              (n[14] = t))
            : (t = n[14]),
          t
        )
      }
      return (n[15] !== e ? ((t = (0, l.jsx)(V, { ...e })), (n[15] = e), (n[16] = t)) : (t = n[16]), t)
    }
    function V(e) {
      let t,
        n,
        a,
        s,
        r,
        u,
        c,
        d,
        p,
        m,
        g,
        h,
        y,
        v,
        b,
        I,
        S,
        M,
        x,
        _,
        w,
        A,
        L,
        T,
        C,
        E,
        P,
        N,
        O,
        U,
        q,
        j,
        H,
        z = (0, i.c)(73)
      ;(z[0] !== e
        ? (({
            additionalSections: y,
            backgroundAgents: v,
            excludedAgentConversationIds: b,
            excludedThreadReferences: I,
            isPersonalDot: r,
            getLocalConversationId: a,
            hostId: s,
            onMentionInserted: u,
            leadingItems: S,
            pageCategory: c,
            prioritizeLeadingItems: M,
            pluginHostId: d,
            query: p,
            rankingContext: m,
            fileSearchRootPaths: n,
            skillRoots: g,
            source: h,
            threadSearchRoots: x,
            ...t
          } = e),
          (z[0] = e),
          (z[1] = t),
          (z[2] = n),
          (z[3] = a),
          (z[4] = s),
          (z[5] = r),
          (z[6] = u),
          (z[7] = c),
          (z[8] = d),
          (z[9] = p),
          (z[10] = m),
          (z[11] = g),
          (z[12] = h),
          (z[13] = y),
          (z[14] = v),
          (z[15] = b),
          (z[16] = I),
          (z[17] = S),
          (z[18] = M),
          (z[19] = x))
        : ((t = z[1]),
          (n = z[2]),
          (a = z[3]),
          (s = z[4]),
          (r = z[5]),
          (u = z[6]),
          (c = z[7]),
          (d = z[8]),
          (p = z[9]),
          (m = z[10]),
          (g = z[11]),
          (h = z[12]),
          (y = z[13]),
          (v = z[14]),
          (b = z[15]),
          (I = z[16]),
          (S = z[17]),
          (M = z[18]),
          (x = z[19])),
        z[20] !== y ? ((_ = void 0 === y ? [] : y), (z[20] = y), (z[21] = _)) : (_ = z[21]))
      let $ = _
      z[22] !== v ? ((w = void 0 === v ? [] : v), (z[22] = v), (z[23] = w)) : (w = z[23])
      let D = w
      z[24] !== b ? ((A = void 0 === b ? [] : b), (z[24] = b), (z[25] = A)) : (A = z[25])
      let W = A
      z[26] !== I ? ((L = void 0 === I ? [] : I), (z[26] = I), (z[27] = L)) : (L = z[27])
      let V = L
      z[28] !== S ? ((T = void 0 === S ? [] : S), (z[28] = S), (z[29] = T)) : (T = z[29])
      let G = T,
        Q = void 0 !== M && M,
        [J, B] = (0, o.useState)("all"),
        Z = c?.selected ?? J
      h?.kind === "at-mention-category"
        ? (C = h.category)
        : "page" === m && null == h && (C = "files" === Z ? "pages" : Z)
      let Y = "page" === m
      z[30] !== V || z[31] !== s || z[32] !== p || z[33] !== Y || z[34] !== x
        ? ((E = { excludedThreadReferences: V, hostId: s, query: p, roots: x, searchTitlesOnly: Y }),
          (z[30] = V),
          (z[31] = s),
          (z[32] = p),
          (z[33] = Y),
          (z[34] = x),
          (z[35] = E))
        : (E = z[35])
      let X = (0, F.q)(E)
      z[36] !== D ||
      z[37] !== W ||
      z[38] !== C ||
      z[39] !== n ||
      z[40] !== a ||
      z[41] !== s ||
      z[42] !== r ||
      z[43] !== u ||
      z[44] !== d ||
      z[45] !== p ||
      z[46] !== m ||
      z[47] !== g ||
      z[48] !== X
        ? ((P = {
            expandedCategory: C,
            backgroundAgents: D,
            excludedAgentConversationIds: W,
            isPersonalDot: r,
            getLocalConversationId: a,
            hostId: s,
            onMentionInserted: u,
            pluginHostId: d,
            query: p,
            rankingContext: m,
            roots: n,
            skillRoots: g,
            threadSource: X,
          }),
          (z[36] = D),
          (z[37] = W),
          (z[38] = C),
          (z[39] = n),
          (z[40] = a),
          (z[41] = s),
          (z[42] = r),
          (z[43] = u),
          (z[44] = d),
          (z[45] = p),
          (z[46] = m),
          (z[47] = g),
          (z[48] = X),
          (z[49] = P))
        : (P = z[49])
      let { sections: ee } = (0, K.jh)(P)
      if (
        z[50] !== $ ||
        z[51] !== t ||
        z[52] !== G ||
        z[53] !== c?.onSelect ||
        z[54] !== Q ||
        z[55] !== p ||
        z[56] !== m ||
        z[57] !== ee ||
        z[58] !== Z ||
        z[59] !== h
      ) {
        j = Symbol.for("react.early_return_sentinel")
        e: {
          let e,
            n = [...$, ...ee]
          if ("page" === m) {
            j = (0, l.jsx)(R, {
              ...t,
              selectedCategory: Z,
              onSelectCategory: c?.onSelect ?? B,
              leadingItems: G,
              prioritizeLeadingItems: Q,
              query: p,
              sections: n,
              source: h,
            })
            break e
          }
          ;((N = k),
            (O = t),
            (U = p),
            z[65] !== G || z[66] !== h
              ? ((e = h?.kind === "at-mention-category" && "spaces" === h.category ? [] : G),
                (z[65] = G),
                (z[66] = h),
                (z[67] = e))
              : (e = z[67]),
            (q = (0, f.Zg)((0, f._d)(n, h), p, e, Q, m, h?.kind === "at-mention-category" ? 20 : void 0)))
        }
        ;((z[50] = $),
          (z[51] = t),
          (z[52] = G),
          (z[53] = c?.onSelect),
          (z[54] = Q),
          (z[55] = p),
          (z[56] = m),
          (z[57] = ee),
          (z[58] = Z),
          (z[59] = h),
          (z[60] = N),
          (z[61] = O),
          (z[62] = U),
          (z[63] = q),
          (z[64] = j))
      } else ((N = z[60]), (O = z[61]), (U = z[62]), (q = z[63]), (j = z[64]))
      return j !== Symbol.for("react.early_return_sentinel")
        ? j
        : (z[68] !== N || z[69] !== O || z[70] !== U || z[71] !== q
            ? ((H = (0, l.jsx)(N, { ...O, query: U, sections: q })),
              (z[68] = N),
              (z[69] = O),
              (z[70] = U),
              (z[71] = q),
              (z[72] = H))
            : (H = z[72]),
          H)
    }
    function G(e) {
      let t,
        n,
        a,
        o,
        f,
        h,
        y,
        v,
        b,
        I,
        S,
        M,
        x = (0, i.c)(29)
      x[0] !== e
        ? (({ hostId: n, query: a, source: f, servers: o, ...t } = e),
          (x[0] = e),
          (x[1] = t),
          (x[2] = n),
          (x[3] = a),
          (x[4] = o),
          (x[5] = f))
        : ((t = x[1]), (n = x[2]), (a = x[3]), (o = x[4]), (f = x[5]))
      let _ = (0, r.gh)(z.u),
        w = null == o
      x[6] !== w ? ((h = { enabled: w }), (x[6] = w), (x[7] = h)) : (h = x[7])
      let A = (0, r._U)(g.iS, n, h)
      ;(x[8] !== f.mentionProviders || x[9] !== f.mentionSearchTool || x[10] !== f.server
        ? ((y = (e) => {
            let { mentionSearchTool: t, server: n } = e
            return null == f.mentionProviders
              ? t === f.mentionSearchTool && n === f.server
              : f.mentionProviders.some((e) => e.mentionSearchTool === t && e.server === n)
          }),
          (x[8] = f.mentionProviders),
          (x[9] = f.mentionSearchTool),
          (x[10] = f.server),
          (x[11] = y))
        : (y = x[11]),
        x[12] !== n || x[13] !== _
          ? ((v = (e) => ({ ...e, identity: (0, d.Aj)(_, { ...e, hostId: n }) })),
            (x[12] = n),
            (x[13] = _),
            (x[14] = v))
          : (v = x[14]))
      let L = s()((o ?? A).filter(y), J).map(v),
        T = (0, r.Ul)(c.$7) && "codex_apps" === f.server && "Library" === f.title,
        C = (0, D.o)(T ? a : "", 300),
        E = T ? C : a,
        P = L.length > 0 && (!T || (a.trim().length > 0 && E.trim().length > 0))
      x[15] !== P ? ((b = { enabled: P }), (x[15] = P), (x[16] = b)) : (b = x[16])
      let R = (0, r._U)(p.Yb, { hostId: n, query: E, servers: L }, b),
        N = (0, m.e6)({
          isLoading: E !== a || R.isLoading,
          mentionSource: f,
          query: a,
          results: E === a ? R.data : void 0,
          servers: L,
        }),
        O = a.trim().length > 0 || N.some(Q)
      return (
        x[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((I = (0, l.jsx)(u.A, {
              id: "composer.atMentionList.noResourceResults",
              defaultMessage: "No results found",
            })),
            (x[17] = I))
          : (I = x[17]),
        x[18] !== t || x[19] !== n || x[20] !== f.server
          ? ((S = (e) => {
              ;($.v.info("Selected app mention", { safe: {}, sensitive: { hostId: n, server: f.server } }),
                t.onAddContext(e))
            }),
            (x[18] = t),
            (x[19] = n),
            (x[20] = f.server),
            (x[21] = S))
          : (S = x[21]),
        x[22] !== k || x[23] !== t || x[24] !== a || x[25] !== N || x[26] !== S || x[27] !== O
          ? ((M = (0, l.jsx)(k, {
              ...t,
              density: "compact",
              isActive: O,
              noResults: I,
              onAddContext: S,
              query: a,
              sections: N,
            })),
            (x[22] = k),
            (x[23] = t),
            (x[24] = a),
            (x[25] = N),
            (x[26] = S),
            (x[27] = O),
            (x[28] = M))
          : (M = x[28]),
        M
      )
    }
    function Q(e) {
      return e.items.length > 0
    }
    function J(e) {
      let { server: t, mentionSearchTool: n } = e
      return JSON.stringify([t, n])
    }
  },
  VaJ5(e, t, n) {
    var l = n("H5Qk"),
      i = n("iiZm")
    function a(e, t, n, r = 8) {
      let o = t.trim(),
        u = o.toLowerCase(),
        c = (0, i.WE)(o),
        d = [],
        p = 0
      for (let t of e)
        for (let e of t.items) {
          let l = p++,
            i = (function (e, t, n, l) {
              if ("page" === l && "people" === e) return -2
              if ("slack-people" === e && !t.label.toLowerCase().includes(n) && !t.detail?.toLowerCase().includes(n))
                return 4
              if ("page" === l && ("pages" === e || "spaces" === e)) return -1
              if (
                ("plugins" === e || "native-apps" === e) &&
                [t.label, ...(t.searchTerms ?? [])].some((e) => e.toLowerCase().startsWith(n))
              ) {
                if ("plugins" === e) return 0
                if ("native-apps" === e) return 1
              }
              return ["chatgpt-conversations", "files", "sites", "threads"].includes(e) ? 3 : 2
            })(t.id, e, u, n)
          if (d.length === r && i > d[r - 1].priority) continue
          let a = "source-ranked" === t.queryMatchMode,
            m = c(e.label),
            g = ("threads" === t.id ? m : 0) || (a ? 1 : s(e, c, m)),
            f = a ? 0 : Math.max(0, ...(e.searchKeywords ?? []).map(c))
          if (!a && o.length > 0 && 0 === g && 0 === f) continue
          let h = { index: l, item: e, priority: i, score: g, keywordScore: f },
            y = d.findIndex((e) => {
              var t, n
              return (
                0 >
                ((t = h),
                (n = e),
                t.priority - n.priority || n.score - t.score || n.keywordScore - t.keywordScore || t.index - n.index)
              )
            })
          ;-1 === y ? d.length < r && d.push(h) : (d.splice(y, 0, h), d.length > r && d.pop())
        }
      let m = d.map(({ item: e }) => e),
        g = e.some((e) => e.isLoading),
        f = e.find((e) => null != e.emptyState)?.emptyState ?? null
      return (
        m.length > 0
          ? (f = null)
          : g && (f = (0, l.zR)({ id: "composer.atMentionList.searching", defaultMessage: "Searching\u2026" })),
        {
          id: "search-results",
          title: (0, l.zR)({ id: "composer.atMentionList.searchResults", defaultMessage: "Results" }),
          items: m,
          emptyState: f,
          isError: e.some((e) => e.isError),
          isLoading: g,
          showTitle: !1,
        }
      )
    }
    function s(e, t, n) {
      let l = n
      for (let n of e.searchTerms ?? []) l = Math.max(l, t(n))
      return l
    }
    n.d(
      t,
      {},
      {
        Zg: function (e, t, n = [], r = !1, o, u = 8) {
          let c = (0, i.WE)(t),
            d =
              0 === t.trim().length
                ? n
                : n.filter((e) => s(e, c, c(e.label)) > 0 || (e.searchKeywords?.some((e) => c(e) > 0) ?? !1)),
            p = d[0]?.group,
            m =
              0 === d.length
                ? e
                : [
                    {
                      id: "context-actions",
                      title:
                        null != p && d.every((e) => e.group === p)
                          ? p
                          : (0, l.zR)({ id: "composer.atMentionList.contextActions", defaultMessage: "Add" }),
                      items: d,
                      emptyState: null,
                      isLoading: !1,
                    },
                    ...e,
                  ]
          if (0 === t.trim().length) {
            if ("page" === o) {
              let e = m.filter((e) => "files" === e.id),
                t = m.filter((e) => "files" !== e.id),
                n = t.findIndex((e) => "plugins" === e.id)
              if (-1 !== n) return (t.splice(n + 1, 0, ...e), t)
            }
            return m
          }
          if (r && d.length > 0) {
            let n = a(e, t, o, u)
            return [{ ...n, emptyState: null, items: [...d, ...n.items].slice(0, u) }]
          }
          return [a(m, t, o, u)]
        },
        _d: function (e, t) {
          return t?.kind !== "at-mention-category"
            ? e
            : e.flatMap((e) => {
                switch (t.category) {
                  case "pages":
                  case "spaces":
                    return e.id === t.category ? [e] : []
                  case "chats":
                    return ["threads", "chatgpt-conversations"].includes(e.id) ? [e] : []
                  case "files": {
                    if ("files" === e.id || e.titleValues?.scope === "Library") return [e]
                    let t = e.items.filter(
                      (e) =>
                        ("mention" === e.type || "submenu" === e.type) &&
                        e.submenu?.kind === "mcp-extension" &&
                        "Library" === e.submenu.title,
                    )
                    return 0 === t.length ? [] : [{ ...e, items: t }]
                  }
                }
              })
        },
      },
    )
  },
  cRTP(e, t, n) {
    n.d(
      t,
      {},
      {
        V: function (e, { onAtMention: t, onSkillMention: n }) {
          switch (e.kind) {
            case "at-mention":
              return void t("submit" === e.type ? e.action : "close")
            case "skill-mention":
              return void n(e.type)
            case "browser-autocomplete":
            case "emoji":
            case "slash-command":
              return
          }
        },
      },
    )
  },
  FGAu(e, t, n) {
    var l = n("o6hs"),
      i = n("oXug")
    n.d(
      t,
      {},
      {
        E: function ({ server: e, connectorId: t }) {
          return "codex_apps" === e && ((0, i._t)(t) || t === l.hk)
        },
      },
    )
  },
  xAmH(e, t, n) {
    n.d(t, { jh: () => eo, aw: () => eu, Cu: () => ec })
    var l = n("niyd"),
      i = n("fo2r"),
      a = n("meUz"),
      s = n("H5Qk"),
      r = n("dbK8"),
      o = n("HxmM"),
      u = n("BI7S"),
      c = n("Qj3r"),
      d = n("VsZQ"),
      p = n("ChYf"),
      m = n("Kwur"),
      g = n("fHS7"),
      f = n("YWcr"),
      h = n("LenG"),
      y = n("OWtl"),
      v = n("rvFo"),
      b = n("GEsy"),
      I = n("OtLV"),
      S = n("oU3c"),
      k = n("attx"),
      M = n("LCGF")
    let x = { sections: [] }
    function _(e) {
      return { conversationId: e.conversation_id, title: e.title }
    }
    function w(e) {
      return { conversationId: e.id, mapping: e.mapping, title: e.title }
    }
    function A(e) {
      return { conversationId: e.id, mapping: e.mapping, title: e.title }
    }
    function L(e) {
      return e.items
    }
    var T = n("tl2n"),
      C = n("u0X2"),
      E = n("Qm75"),
      P = n("qfej"),
      R = n("Wv1R"),
      N = n("Rw2H"),
      O = n("ueue"),
      U = n("B81s"),
      q = n("Sd8U")
    n("G5p6")
    var j = n("JQFy"),
      H = n("YK67"),
      z = n("AApV"),
      $ = n("iiZm"),
      D = n("yP7T"),
      K = n("bSja")
    function F(e) {
      switch (e.status) {
        case "active":
          if (null != e.statusSummary) return e.statusSummary
          return "Thinking"
        case "waiting":
          return "Waiting"
        case "done":
          return "Done"
      }
    }
    var W = n("Wyro"),
      V = n.n(W),
      G = n("FGAu"),
      Q = n("Lmwk"),
      J = n("FdGo"),
      B = n("GVrb"),
      Z = n("URdP"),
      Y = n("i5fo"),
      X = n("KUdL"),
      ee = n.n(X),
      et = n("Sdx1"),
      en = n("pNUK"),
      el = n("MQKw"),
      ei = n("hbRe"),
      ea = n("bPa2"),
      es = n("lp74"),
      er = n("utmR")
    function eo(e) {
      let t,
        n,
        i = (0, l.c)(12)
      i[0] !== e.query ? ((t = { query: e.query }), (i[0] = e.query), (i[1] = t)) : (t = i[1])
      let a = (0, o.Yh)(t),
        s = e.skillRoots ?? e.roots
      return (
        i[2] !== e.excludedPluginId ||
        i[3] !== e.getLocalConversationId ||
        i[4] !== e.hostId ||
        i[5] !== e.isPersonalDot ||
        i[6] !== e.onMentionInserted ||
        i[7] !== e.pluginHostId ||
        i[8] !== e.query ||
        i[9] !== a ||
        i[10] !== s
          ? ((n = {
              isPersonalDot: e.isPersonalDot,
              getLocalConversationId: e.getLocalConversationId,
              excludedPluginId: e.excludedPluginId,
              hostId: e.hostId,
              onMentionInserted: e.onMentionInserted,
              pluginHostId: e.pluginHostId,
              query: e.query,
              roots: s,
              sitesSource: a,
            }),
            (i[2] = e.excludedPluginId),
            (i[3] = e.getLocalConversationId),
            (i[4] = e.hostId),
            (i[5] = e.isPersonalDot),
            (i[6] = e.onMentionInserted),
            (i[7] = e.pluginHostId),
            (i[8] = e.query),
            (i[9] = a),
            (i[10] = s),
            (i[11] = n))
          : (n = i[11]),
        ed(e, (0, Z.L)(n), null)
      )
    }
    function eu(e) {
      let t,
        n,
        a,
        s,
        r,
        o,
        c = (0, l.c)(22),
        d = (0, i.gh)(q.PR),
        p = e.skillRoots ?? e.roots,
        m = "work" !== e.rankingContext || (e.isTypedAtMention && null == e.expandedCategory) ? e.query : ""
      c[0] !== e.excludedPluginId ||
      c[1] !== e.hostId ||
      c[2] !== e.pluginHostId ||
      c[3] !== e.query ||
      c[4] !== e.rankingContext ||
      c[5] !== p ||
      c[6] !== m
        ? ((t = {
            hostId: e.hostId,
            excludedPluginId: e.excludedPluginId,
            pluginHostId: e.pluginHostId,
            roots: p,
            sitesQuery: e.query,
            pluginQuery: m,
            rankingContext: e.rankingContext,
          }),
          (c[0] = e.excludedPluginId),
          (c[1] = e.hostId),
          (c[2] = e.pluginHostId),
          (c[3] = e.query),
          (c[4] = e.rankingContext),
          (c[5] = p),
          (c[6] = m),
          (c[7] = t))
        : (t = c[7])
      let g = ec(t)
      c[8] !== e.query ? ((n = { query: e.query }), (c[8] = e.query), (c[9] = n)) : (n = c[9])
      let f = (0, Q.p)(n)
      ;(c[10] !== e.getLocalConversationId || c[11] !== d
        ? ((a = e.getLocalConversationId ?? (() => (0, q.ah)(d))),
          (c[10] = e.getLocalConversationId),
          (c[11] = d),
          (c[12] = a))
        : (a = c[12]),
        c[13] !== d ? ((s = (e) => (0, u.ir)({ scope: d, path: e })), (c[13] = d), (c[14] = s)) : (s = c[14]),
        c[15] !== e || c[16] !== a || c[17] !== s
          ? ((r = { ...e, includeWorkThreadSkills: !0, getLocalConversationId: a, onMentionInserted: s }),
            (c[15] = e),
            (c[16] = a),
            (c[17] = s),
            (c[18] = r))
          : (r = c[18]))
      let h = ed(r, g, f)
      return (
        c[19] !== g.mentionablePlugins || c[20] !== h
          ? ((o = { ...h, mentionablePlugins: g.mentionablePlugins }),
            (c[19] = g.mentionablePlugins),
            (c[20] = h),
            (c[21] = o))
          : (o = c[21]),
        o
      )
    }
    function ec(e) {
      let t,
        n,
        a,
        s,
        r,
        c = (0, l.c)(18),
        {
          excludedPluginId: d,
          hostId: p,
          pluginHostId: m,
          roots: g,
          sitesQuery: f,
          pluginQuery: h,
          rankingContext: y,
        } = e,
        v = (0, i.gh)(q.PR)
      c[0] !== f ? ((t = { query: f }), (c[0] = f), (c[1] = t)) : (t = c[1])
      let b = (0, o.Yh)(t)
      return (
        c[2] !== v
          ? ((n = () => ("chatgpt" === v.value.kind ? v.value.conversationId : null)),
            (a = () => (0, q.ah)(v)),
            (c[2] = v),
            (c[3] = n),
            (c[4] = a))
          : ((n = c[3]), (a = c[4])),
        c[5] !== v ? ((s = (e) => (0, u.ir)({ scope: v, path: e })), (c[5] = v), (c[6] = s)) : (s = c[6]),
        c[7] !== d ||
        c[8] !== p ||
        c[9] !== m ||
        c[10] !== h ||
        c[11] !== y ||
        c[12] !== g ||
        c[13] !== b ||
        c[14] !== n ||
        c[15] !== a ||
        c[16] !== s
          ? ((r = {
              getChatGptConversationId: n,
              getLocalConversationId: a,
              excludedPluginId: d,
              hostId: p,
              onMentionInserted: s,
              pluginHostId: m,
              query: h,
              rankingContext: y,
              roots: g,
              sitesSource: b,
            }),
            (c[7] = d),
            (c[8] = p),
            (c[9] = m),
            (c[10] = h),
            (c[11] = y),
            (c[12] = g),
            (c[13] = b),
            (c[14] = n),
            (c[15] = a),
            (c[16] = s),
            (c[17] = r))
          : (r = c[17]),
        (0, Z.L)(r)
      )
    }
    function ed(e, t, n) {
      let o,
        u,
        q,
        W,
        Q,
        Z,
        X,
        eo,
        eu,
        ec,
        ed,
        eh,
        ey,
        ev,
        eb,
        eI,
        eS,
        ek,
        eM = (0, l.c)(61),
        {
          expandedCategory: ex,
          includeWorkThreadSkills: e_,
          backgroundAgents: ew,
          excludedAgentConversationIds: eA,
          excludedPluginId: eL,
          getLocalConversationId: eT,
          hostId: eC,
          isPersonalDot: eE,
          onMentionInserted: eP,
          roots: eR,
          skillRoots: eN,
          threadSource: eO,
          pluginHostId: eU,
          query: eq,
          rankingContext: ej,
        } = e
      eM[0] !== ew ? ((o = void 0 === ew ? [] : ew), (eM[0] = ew), (eM[1] = o)) : (o = eM[1])
      let eH = o
      eM[2] !== eA ? ((u = void 0 === eA ? [] : eA), (eM[2] = eA), (eM[3] = u)) : (u = eM[3])
      let ez = u,
        e$ = void 0 === eO ? null : eO,
        eD = void 0 === eU ? eC : eU,
        eK = (0, i.gh)(y.u)
      eM[4] !== eq ? ((q = eq.trim()), (eM[4] = eq), (eM[5] = q)) : (q = eM[5])
      let eF = q.length > 0,
        eW = (0, b.o)(eq, 100)
      eM[6] !== eT ? ((W = eT?.() ?? null), (eM[6] = eT), (eM[7] = W)) : (W = eM[7])
      let eV = eW !== eq
      eM[8] !== eW || eM[9] !== eC || eM[10] !== eR || eM[11] !== W || eM[12] !== eV
        ? ((Q = { conversationId: W, hostId: eC, query: eW, roots: eR, isQueryPending: eV }),
          (eM[8] = eW),
          (eM[9] = eC),
          (eM[10] = eR),
          (eM[11] = W),
          (eM[12] = eV),
          (eM[13] = Q))
        : (Q = eM[13])
      let eG = (0, B.C)(Q)
      ;(eM[14] !== ej ? ((Z = (e) => "page" !== ej || !(0, G.E)(e)), (eM[14] = ej), (eM[15] = Z)) : (Z = eM[15]),
        eM[16] !== eC || eM[17] !== eK
          ? ((X = (e) => ({ ...e, identity: (0, C.Aj)(eK, { ...e, hostId: eC }) })),
            (eM[16] = eC),
            (eM[17] = eK),
            (eM[18] = X))
          : (X = eM[18]))
      let eQ = (0, i._U)(R.iS, eC).filter(Z).map(X),
        eJ = (0, i._U)(
          E.iv,
          eD !== a.iwv &&
            eQ.some((e) => {
              let { connectorId: n, pluginId: l } = e
              return (
                null == l &&
                null != n &&
                !t.mentionablePlugins.some((e) => {
                  let { canonicalAppId: t, appIds: l } = e
                  return t === n || l?.includes(n)
                })
              )
            })
            ? t.mentionablePlugins
                .filter(ef)
                .map((e) => ({
                  pluginId: e.plugin.id,
                  query: {
                    hostId: eD,
                    marketplacePath: e.marketplacePath,
                    pluginName: (0, O.R9)(e).pluginName,
                    remoteMarketplaceName: e.remoteMarketplaceName ?? null,
                  },
                }))
            : [],
        ),
        eB = (0, i.Ul)(T.$7),
        eZ = eQ.filter(G.E),
        eY = eZ[0],
        eX = eB ? eQ.find(eg) : void 0,
        e0 = (0, b.o)(null == eX ? "" : eq, 300),
        e1 = null == eX ? [] : [eX],
        e2 = e1.length > 0 && eq.trim().length >= 2 && e0.trim().length >= 2
      eM[19] !== e2 ? ((eo = { enabled: e2 }), (eM[19] = e2), (eM[20] = eo)) : (eo = eM[20])
      let e3 = (0, i._U)(E.QJ, { hostId: eC, query: e0, servers: e1 }, eo),
        e4 = eZ.length > 0 && eF && eW.trim().length > 0
      eM[21] !== e4 ? ((eu = { enabled: e4 }), (eM[21] = e4), (eM[22] = eu)) : (eu = eM[22])
      let e5 = (0, i._U)(E.QJ, { hostId: eC, query: eW, servers: eZ }, eu),
        e6 = (0, P.Zb)({
          pluginAppIds: eJ,
          plugins: t.mentionablePlugins,
          sections: t.sections,
          query: eq,
          servers: eQ.filter((e) => !eZ.includes(e)),
        }),
        e7 =
          eF && null != eY
            ? (0, P.e6)({
                isLoading: eW !== eq || e5.isLoading,
                mentionSource: {
                  kind: "mcp-extension",
                  mentionSearchTool: eY.mentionSearchTool,
                  server: eY.server,
                  title: eY.title,
                },
                results: eW === eq ? e5.data : void 0,
                servers: eZ,
              }).map(em)
            : [],
        e8 =
          eq.trim().length >= 2 && null != eX
            ? (0, P.e6)({
                isLoading: e0 !== eq || e3.isLoading,
                mentionSource: {
                  kind: "mcp-extension",
                  mentionSearchTool: eX.mentionSearchTool,
                  server: eX.server,
                  title: eX.title,
                },
                results: e0 === eq ? e3.data : void 0,
                servers: e1,
              }).map((e) => ({
                ...e,
                items: e.items.slice(0, 5).map((e) => ({ ...e, detail: eX.title })),
                queryMatchMode: "source-ranked",
              }))
            : [],
        e9 = eC === a.iwv ? "local" : eC
      eM[23] !== eP ||
      eM[24] !== t.arePluginsLoading ||
      eM[25] !== t.mentionablePlugins ||
      eM[26] !== t.systemHintsByMentionPath ||
      eM[27] !== eq ||
      eM[28] !== e9
        ? ((ec = {
            arePluginsLoading: t.arePluginsLoading,
            onMentionInserted: eP,
            hostId: e9,
            plugins: t.mentionablePlugins,
            query: eq,
            systemHintsByMentionPath: t.systemHintsByMentionPath,
          }),
          (eM[23] = eP),
          (eM[24] = t.arePluginsLoading),
          (eM[25] = t.mentionablePlugins),
          (eM[26] = t.systemHintsByMentionPath),
          (eM[27] = eq),
          (eM[28] = e9),
          (eM[29] = ec))
        : (ec = eM[29])
      let te = (0, J.o)(ec)
      eM[30] !== eT ? ((ed = eT?.() ?? null), (eM[30] = eT), (eM[31] = ed)) : (ed = eM[31])
      let tt = ed,
        tn = (0, i._U)(H.K, e_ && eF ? tt : null),
        tl = null == eE ? null : eD,
        ti = (0, i.Ul)(tl && eF && (0, r.C)(tl) ? j.B : null)
      eM[32] !== ti || eM[33] !== tn
        ? ((eh = ti ? { skills: ti.data ?? [], isLoading: ti.isLoading, isError: ti.isError } : tn),
          (eM[32] = ti),
          (eM[33] = tn),
          (eM[34] = eh))
        : (eh = eM[34])
      let ta = tl ? null : tt,
        ts = tl ?? eC
      ;(eM[35] !== t.mentionablePlugins
        ? ((ey = new Set(t.mentionablePlugins.map(ep))), (eM[35] = t.mentionablePlugins), (eM[36] = ey))
        : (ey = eM[36]),
        eM[37] !== eL ||
        eM[38] !== t.arePluginsLoading ||
        eM[39] !== eq ||
        eM[40] !== eN ||
        eM[41] !== eh ||
        eM[42] !== ta ||
        eM[43] !== ts ||
        eM[44] !== ey
          ? ((ev = {
              workSkills: eh,
              excludedPluginId: eL,
              conversationId: ta,
              arePluginsLoading: t.arePluginsLoading,
              hostId: ts,
              mentionablePluginNames: ey,
              query: eq,
              roots: eN,
            }),
            (eM[37] = eL),
            (eM[38] = t.arePluginsLoading),
            (eM[39] = eq),
            (eM[40] = eN),
            (eM[41] = eh),
            (eM[42] = ta),
            (eM[43] = ts),
            (eM[44] = ey),
            (eM[45] = ev))
          : (ev = eM[45]))
      let tr = (function (e) {
          var t, n, i
          let a,
            r,
            o,
            u,
            c,
            d,
            p,
            m = (0, l.c)(24),
            {
              arePluginsLoading: g,
              conversationId: h,
              excludedPluginId: y,
              hostId: v,
              mentionablePluginNames: b,
              query: I,
              roots: S,
              workSkills: k,
            } = e,
            M = I.trim(),
            x = (0, $.WE)(M),
            _ = M.length > 0,
            w = _ && null == k
          m[0] !== h || m[1] !== w
            ? ((a = { enabled: w, conversationId: h }), (m[0] = h), (m[1] = w), (m[2] = a))
            : (a = m[2])
          let { skills: A, hostId: L, isLoading: T } = (0, ea.a$)(S, v, a),
            C = k?.skills ?? A
          m[3] !== A || m[4] !== _ || m[5] !== k
            ? ((r = _ && null == k ? A : []), (m[3] = A), (m[4] = _), (m[5] = k), (m[6] = r))
            : (r = m[6])
          let { data: E } = (0, et.H)(r, L)
          m[7] !== E
            ? ((o = (e) => {
                let t = E?.get(e.path)?.galleryKind,
                  n = t ? (0, Y.c)(t) : null
                return [e.path, n ? (0, Y.uk)(n) : []]
              }),
              (m[7] = E),
              (m[8] = o))
            : (o = m[8])
          let P = new Map(C.map(o))
          if (!_) {
            let e
            return (
              m[9] === Symbol.for("react.memo_cache_sentinel") ? ((e = { sections: [] }), (m[9] = e)) : (e = m[9]),
              e
            )
          }
          m[10] !== g || m[11] !== y || m[12] !== b
            ? ((u = (e) =>
                (null == y || e.pluginId !== y) &&
                (function (e, t, n) {
                  if (!e.enabled) return !1
                  let l = (0, en.F)(e.path)?.pluginId
                  return null == l || (!n && !t.has(l))
                })(e, b, g)),
              (m[10] = g),
              (m[11] = y),
              (m[12] = b),
              (m[13] = u))
            : (u = m[13])
          let R =
              ((t = C.filter(u).filter((e) =>
                (function (e, t, n) {
                  let l = t.trim().toLowerCase()
                  if (0 === l.length) return !0
                  let i = (0, ei.nf)(e)
                  return [...(n.get(e.path) ?? []), e.name, i, `@${i}`].some((e) => e.toLowerCase().includes(l))
                })(e, M, P),
              )),
              (n = x),
              (i = P),
              ee()(
                t.map((e, t) => {
                  var l, a, s
                  let r
                  return {
                    skill: e,
                    score:
                      ((l = e),
                      (a = n),
                      (s = i),
                      (r = (0, ei.nf)(l)),
                      Math.max(...(s.get(l.path) ?? []).map(a), a(l.name), a(r), a(`@${r}`))),
                    index: t,
                  }
                }),
                [(e) => -e.score, (e) => (0, ei.nf)(e.skill), (e) => e.index],
              ).map((e) => e.skill)),
            N = k?.isLoading ?? T,
            O = k?.isError === !0,
            U = N && 0 === R.length
          if (0 === R.length && !U && !O) {
            let e
            return (
              m[14] === Symbol.for("react.memo_cache_sentinel") ? ((e = { sections: [] }), (m[14] = e)) : (e = m[14]),
              e
            )
          }
          m[15] !== U
            ? ((c = U
                ? (0, s.zR)({ id: "composer.atMentionList.skillsLoading", defaultMessage: "Loading skills\u2026" })
                : null),
              (m[15] = U),
              (m[16] = c))
            : (c = m[16])
          let q = c
          m[17] === Symbol.for("react.memo_cache_sentinel")
            ? ((d = (0, s.zR)({ id: "composer.atMentionList.skills", defaultMessage: "Skills" })), (m[17] = d))
            : (d = m[17])
          let j = R.map((e) => {
              let t = E?.get(e.path)?.galleryKind,
                n = t ? (0, Y.c)(t) : null,
                l = n ? (0, Y.eA)(n) : void 0,
                i = (0, f.GZ)(e, l)
              return {
                key: `skill:${(0, f.xG)(i)}`,
                label: i.displayName,
                detail: (0, el.a)(e),
                trailingDetail: i.workSkillSource?.environmentName,
                searchTerms: [e.name, `@${i.displayName}`, ...(P.get(e.path) ?? [])],
                icon: (0, es.h)(l),
                type: "mention",
                insertMention: (e) => {
                  let { composerController: t, mentionState: n } = e
                  t.insertMention(i, n)
                },
              }
            }),
            H = O ? er.w : q
          return (
            m[18] !== N || m[19] !== j || m[20] !== H || m[21] !== d || m[22] !== O
              ? ((p = { sections: [{ id: "skills", title: d, items: j, emptyState: H, isLoading: N, isError: O }] }),
                (m[18] = N),
                (m[19] = j),
                (m[20] = H),
                (m[21] = d),
                (m[22] = O),
                (m[23] = p))
              : (p = m[23]),
            p
          )
        })(ev),
        to = "pages" === ex || "spaces" === ex ? ex : void 0,
        tu = "pages" === ex || "spaces" === ex
      eM[46] !== eW || eM[47] !== eq || eM[48] !== to || eM[49] !== tu
        ? ((eb = { category: to, expanded: tu, query: eq, searchQuery: eW }),
          (eM[46] = eW),
          (eM[47] = eq),
          (eM[48] = to),
          (eM[49] = tu),
          (eM[50] = eb))
        : (eb = eM[50])
      let tc = (0, N.w)(eb),
        td = "chats" === ex
      eM[51] !== eq || eM[52] !== td
        ? ((eI = { expanded: td, query: eq }), (eM[51] = eq), (eM[52] = td), (eM[53] = eI))
        : (eI = eM[53])
      let tp = (function (e) {
          let t,
            n,
            a,
            r,
            o,
            u,
            T,
            C,
            E,
            P,
            R = (0, l.c)(31),
            { query: N, expanded: O } = e,
            U = (0, d.A)(),
            q = (0, i.gh)(y.u),
            j = void 0 !== O && O ? 20 : 5
          R[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { name: "chatgpt" }), (R[0] = t)) : (t = R[0])
          let H = (0, i._U)(p.G, t).isCapable
          R[1] !== N ? ((n = N.trim()), (R[1] = N), (R[2] = n)) : (n = R[2])
          let z = n,
            $ = (0, b.o)(z, 100),
            D = 0 === z.length ? "" : $,
            K = D !== z
          ;(R[3] !== j || R[4] !== D.length
            ? ((a = (e) => (0 === D.length ? (e?.slice(0, j) ?? (0, k.nm)()?.pages.flatMap(L).slice(0, j).map(A)) : e)),
              (R[3] = j),
              (R[4] = D.length),
              (R[5] = a))
            : (a = R[5]),
            R[6] !== j || R[7] !== q || R[8] !== D
              ? ((r = async (e) => {
                  let { signal: t } = e
                  return 0 === D.length
                    ? (await (0, g.Mj)(q, { is_archived: !1, limit: j, order: "updated" }, t)).items.map(w)
                    : (
                        await m.Request.safeGet("/conversations/search", {
                          parameters: { query: { cursor: void 0, query: D } },
                          signal: t,
                        })
                      ).items.map(_)
                }),
                (R[6] = j),
                (R[7] = q),
                (R[8] = D),
                (R[9] = r))
              : (r = R[9]))
          let F = 0 === D.length ? j : null
          ;(R[10] !== D || R[11] !== F
            ? ((o = ["chatgpt-conversation-at-mention", D, F]), (R[10] = D), (R[11] = F), (R[12] = o))
            : (o = R[12]),
            R[13] !== H || R[14] !== a || R[15] !== r || R[16] !== o
              ? ((u = {
                  enabled: H,
                  placeholderData: a,
                  queryFn: r,
                  queryKey: o,
                  retryDelay: M.RH,
                  staleTime: v.D.ONE_MINUTE,
                }),
                (R[13] = H),
                (R[14] = a),
                (R[15] = r),
                (R[16] = o),
                (R[17] = u))
              : (u = R[17]))
          let { data: W, isFetching: V } = (0, c.I)(u)
          if (!H) return x
          R[18] !== W || R[19] !== U
            ? ((T =
                W?.map((e) => {
                  let t = (0, S.bF)(e.title, e.mapping) ?? U.formatMessage(I.D.newChat),
                    n = (0, f.u1)(e.conversationId)
                  return {
                    key: `chatgpt-conversation:${e.conversationId}`,
                    label: t,
                    detail: null,
                    trailingDetail: U.formatMessage({
                      id: "composer.atMentionList.chatGptConversationDetail",
                      defaultMessage: "ChatGPT conversation",
                    }),
                    icon: h.A,
                    type: "mention",
                    insertMention: (l) => {
                      let { composerController: i, mentionState: a } = l
                      i.insertChatGptConversationMention({ conversationId: e.conversationId, path: n, title: t }, a)
                    },
                  }
                }) ?? []),
              (R[18] = W),
              (R[19] = U),
              (R[20] = T))
            : (T = R[20])
          let G = T
          ;(R[21] === Symbol.for("react.memo_cache_sentinel")
            ? ((C = (0, s.zR)({
                id: "composer.atMentionList.chatGptConversations",
                defaultMessage: "ChatGPT conversations",
              })),
              (R[21] = C))
            : (C = R[21]),
            R[22] !== V || R[23] !== K || R[24] !== G
              ? ((E =
                  (V || K) && 0 === G.length
                    ? (0, s.zR)({
                        id: "composer.atMentionList.chatGptConversationsLoading",
                        defaultMessage: "Loading ChatGPT conversations\u2026",
                      })
                    : null),
                (R[22] = V),
                (R[23] = K),
                (R[24] = G),
                (R[25] = E))
              : (E = R[25]))
          let Q = V || K
          return (
            R[26] !== G || R[27] !== C || R[28] !== E || R[29] !== Q
              ? ((P = { sections: [{ id: "chatgpt-conversations", title: C, items: G, emptyState: E, isLoading: Q }] }),
                (R[26] = G),
                (R[27] = C),
                (R[28] = E),
                (R[29] = Q),
                (R[30] = P))
              : (P = R[30]),
            P
          )
        })(eI),
        { data: tm, isLoading: tg } = (0, U.OB)(eR)
      if (eM[54] !== eH || eM[55] !== ez) {
        let e
        ;(eM[57] !== ez
          ? ((e = (e) => (null == e.agentRole || ez.includes(e.conversationId) ? [] : [e.agentRole])),
            (eM[57] = ez),
            (eM[58] = e))
          : (e = eM[58]),
          (eS = new Set(eH.flatMap(e))),
          (eM[54] = eH),
          (eM[55] = ez),
          (eM[56] = eS))
      } else eS = eM[56]
      let tf = eS,
        th = tm?.roles.filter((e) => !tf.has(e.roleName)) ?? [],
        ty = (function ({ backgroundAgents: e, excludedConversationIds: t = [], query: n }) {
          if (0 === e.length) return null
          let l = e.filter((e) => !t.includes(e.conversationId)),
            i = n.trim(),
            a = (0, $.WE)(i),
            r =
              0 === i.length
                ? l
                : (0, K.m)(
                    l,
                    (e) => {
                      var t, n
                      return (
                        (t = e),
                        Math.max((n = a)(t.displayName), n(`@${t.displayName}`), n(t.agentRole ?? ""), n(F(t)))
                      )
                    },
                    (e) => e.displayName,
                  )
          return {
            sections: [
              {
                id: "agents",
                title: (0, s.zR)({ id: "composer.atMentionList.liveAgents", defaultMessage: "Live agents" }),
                items: r.map((e) => ({
                  key: `agent:${e.conversationId}`,
                  label: e.displayName,
                  detail: e.agentRole,
                  searchTerms: [`@${e.displayName}`, e.agentRole ?? "", F(e)],
                  iconElement: (0, z.createElement)(D.B, {
                    className: "icon-xs shrink-0",
                    seed: e.conversationId,
                    "aria-hidden": !0,
                  }),
                  type: "mention",
                  insertMention: ({ composerController: t, mentionState: n }) => {
                    t.insertAgentMention(e, n)
                  },
                })),
                emptyState: null,
                isLoading: !1,
              },
            ],
          }
        })({ backgroundAgents: eH, excludedConversationIds: ez, query: eq }),
        tv = (function ({ agents: e, query: t }) {
          if (0 === e.length) return null
          let n = t.trim(),
            l = (0, $.WE)(n),
            i =
              0 === n.length
                ? e
                : (0, K.m)(
                    e,
                    (e) => {
                      var t, n
                      return (
                        (t = e),
                        Math.max(
                          (n = l)(t.roleName),
                          n(`@${t.roleName}`),
                          n(t.description ?? ""),
                          ...t.nicknameCandidates.map(n),
                        )
                      )
                    },
                    (e) => e.roleName,
                  )
          return {
            sections: [
              {
                id: "custom-agents",
                title: (0, s.zR)({ id: "composer.atMentionList.customAgents", defaultMessage: "Custom agents" }),
                items: i.map((e) => ({
                  key: `subagent:${e.roleName}`,
                  label: V()(e.roleName),
                  detail: e.description,
                  searchTerms: [e.roleName, `@${e.roleName}`, e.description ?? "", ...e.nicknameCandidates],
                  type: "mention",
                  insertMention: ({ composerController: t, mentionState: n }) => {
                    t.insertConfiguredAgentMention(e, n)
                  },
                })),
                emptyState: null,
                isLoading: !1,
              },
            ],
          }
        })({ agents: th, query: eq }),
        tb = ty?.sections[0] ?? null,
        tI = tv?.sections[0] ?? null,
        tS = [...(tb?.items ?? []), ...(tI?.items ?? [])],
        tk =
          0 !== tS.length || tg
            ? {
                id: "agents",
                title: (0, s.zR)({ id: "composer.atMentionList.agents", defaultMessage: "Agents" }),
                items: tS,
                emptyState:
                  0 === tS.length
                    ? (0, s.zR)({ id: "composer.atMentionList.agentsLoading", defaultMessage: "Loading agents\u2026" })
                    : null,
                isLoading: tg,
              }
            : null,
        tM = [
          { sections: e6 },
          { sections: e8 },
          { sections: e7 },
          te,
          null == tk ? null : { sections: [tk] },
          t.sitesSource ?? null,
          tp,
          n,
          tr,
          e$,
          null == e$ || eF ? eG : null,
          tc,
        ].flatMap((e) => e?.sections ?? []),
        tx = eF
          ? tM
          : tM.map((e) => {
              let t = (function (e) {
                switch (e) {
                  case "agents":
                    return 5
                  case "apps":
                    return 3
                  case "skills":
                  case "sites":
                    return 2
                  default:
                    return null
                }
              })(e.id)
              return null == t || e.items.length <= t ? e : { ...e, items: e.items.slice(0, t) }
            })
      return (eM[59] !== tx ? ((ek = { sections: tx }), (eM[59] = tx), (eM[60] = ek)) : (ek = eM[60]), ek)
    }
    function ep(e) {
      return e.plugin.name
    }
    function em(e) {
      return { ...e, id: "slack-people", queryMatchMode: "source-ranked" }
    }
    function eg(e) {
      let { server: t, title: n } = e
      return "codex_apps" === t && "Library" === n
    }
    function ef(e) {
      let { canonicalAppId: t, plugin: n } = e
      return null == t && n.installed
    }
  },
  L03S(e, t, n) {
    var l = n("niyd"),
      i = n("iRMi"),
      a = n("fo2r"),
      s = n("VsZQ"),
      r = n("yGJW"),
      o = n("OWtl"),
      u = n("yJ3w"),
      c = n("TYyY"),
      d = n("r5dO"),
      p = n("g3G6")
    n.d(
      t,
      {},
      {
        w: function (e) {
          let t,
            n,
            m,
            g,
            f,
            h = (0, l.c)(20),
            y = (0, a.gh)(o.u),
            v = (0, s.A)()
          h[0] !== v
            ? ((t = v.formatMessage({ id: "composer.mentionSearch.placeholder", defaultMessage: "type to search" })),
              (h[0] = v),
              (h[1] = t))
            : (t = h[1])
          let b = t,
            {
              ui: I,
              selected: S,
              currentSuggestion: k,
              canSelect: M,
              setSelectedMention: x,
              closeAutocomplete: _,
            } = (0, p.w)(e, "at-mention")
          return (
            h[2] !== M || h[3] !== e || h[4] !== k || h[5] !== v || h[6] !== y || h[7] !== b || h[8] !== S || h[9] !== I
              ? ((n = (t) => {
                  let n = k()
                  if (n) {
                    if ("complete-query" === t && null != n.mentionSearch && !n.active)
                      return void (0, r.yy)(y, i.CodexMcpExtensionAction, {
                        ...n.mentionSearch.source.analyticsIdentity,
                        feature: "mentions",
                        action: "opened",
                      })
                    switch (t) {
                      case "complete-query":
                      case "insert-mention": {
                        if (!M()) return
                        let n = S.current?.()
                        n ? m(n, t) : "insert-mention" === t && (0, c.kQ)(e.view)
                      }
                    }
                    S.current = null
                  }
                }),
                (m = (t, n) => {
                  if (I?.range == null || t.disabled || !M()) return
                  let l = "typed" === I.activation ? I.range.from + 1 : I.range.from,
                    a = (function (e, t, n) {
                      switch (e.type) {
                        case "action":
                          return { run: e.action, type: "action" }
                        case "submenu":
                          return { submenu: e.submenu, type: "submenu" }
                        case "mention":
                          if ("complete-query" === t && null == e.submenu && null != e.completionQuery)
                            return { query: e.completionQuery, type: "query-completion" }
                          return { mention: e, type: "mention" }
                        case "text-completion":
                          return {
                            run: () => {
                              ;(n.insertCompletionTextAtSelection(e.insertText), (0, d.M)(n.view))
                            },
                            type: "action",
                          }
                      }
                    })(t, n, e)
                  ;(0, u.d)(
                    a,
                    { queryRange: { from: l, to: I.range.to }, replacementRange: I.range },
                    {
                      clearReplacementRange: () => e.clearSuggestion(I),
                      insertMention: (t) => {
                        ;(t.insertMention({ composerController: e, mentionState: I }),
                          null != t.submenu &&
                            (0, c.xf)(
                              e.view,
                              { ...t.submenu, placeholder: b },
                              t.mentionPath,
                              t.submenu.searchHint
                                ? v.formatMessage(
                                    {
                                      id: "composer.mentionSearch.tabHintWithSearchHint",
                                      defaultMessage: "Press Tab to search {searchHint}",
                                    },
                                    { searchHint: t.submenu.searchHint },
                                  )
                                : v.formatMessage({
                                    id: "composer.mentionSearch.tabHint",
                                    defaultMessage: "Press Tab to search",
                                  }),
                            ))
                      },
                      openSubmenu: (n) => {
                        ;(e.setSuggestionSource("mcp-extension" === n.kind ? { ...n, placeholder: b } : n, I),
                          "mcp-extension" === n.kind &&
                            (0, r.yy)(y, i.CodexMcpExtensionAction, {
                              ...n.analyticsIdentity,
                              feature: "mentions",
                              action: "opened",
                            }),
                          "submenu" === t.type && t.onOpen?.(I))
                      },
                      replaceQuery: (t) => {
                        e.completeSuggestionQuery(t, I)
                      },
                    },
                  ).then(() => {
                    null != t.mcpExtensionResultIdentity &&
                      ("mention" === a.type || "action" === a.type) &&
                      (0, r.yy)(y, i.CodexMcpExtensionAction, {
                        ...t.mcpExtensionResultIdentity,
                        feature: "mentions",
                        action: "selected",
                      })
                  })
                }),
                (h[2] = M),
                (h[3] = e),
                (h[4] = k),
                (h[5] = v),
                (h[6] = y),
                (h[7] = b),
                (h[8] = S),
                (h[9] = I),
                (h[10] = n),
                (h[11] = m))
              : ((n = h[10]), (m = h[11])),
            h[12] !== m ? ((g = (e) => m(e, "insert-mention")), (h[12] = m), (h[13] = g)) : (g = h[13]),
            h[14] !== _ || h[15] !== n || h[16] !== x || h[17] !== g || h[18] !== I
              ? ((f = { ui: I, addMention: g, closeAutocomplete: _, setSelectedMention: x, handleMentionEvent: n }),
                (h[14] = _),
                (h[15] = n),
                (h[16] = x),
                (h[17] = g),
                (h[18] = I),
                (h[19] = f))
              : (f = h[19]),
            f
          )
        },
      },
    )
  },
  FdGo(e, t, n) {
    var l = n("alUj"),
      i = n("niyd"),
      a = n("kKJi"),
      s = n("fo2r"),
      r = n("VsZQ"),
      o = n("H5Qk"),
      u = n("ASxG"),
      c = n("gwd9"),
      d = n("tKuF"),
      p = n("hOO0"),
      m = n("HUHI"),
      g = n("RWGq"),
      f = n("FvYa"),
      h = n("HOLv"),
      y = n("C3Kr"),
      v = n("OWtl"),
      b = n("YWcr"),
      I = n("rS3J"),
      S = n("bSja"),
      k = n("iiZm")
    let M = u.YOg(u.YjP().catch("")).catch([])
    function x(e) {
      return "sites" === e.trim().toLowerCase()
    }
    function _(e) {
      return e.name
    }
    function w(e) {
      return "connector_openai_codex_dream_memory" === (0, p.$)(e)
    }
    function A(e) {
      return M.parse(e.pluginDisplayNames).filter((e) => e.trim().length > 0)
    }
    n.d(
      t,
      {},
      {
        o: function (e) {
          let t,
            n,
            u,
            M,
            L,
            T,
            C = (0, i.c)(35),
            {
              arePluginsLoading: E,
              enabled: P,
              hostId: R,
              isSystemHintAllowed: N,
              onMentionInserted: O,
              onSystemHintSelect: U,
              plugins: q,
              preferSystemHintApps: j,
              query: H,
              systemHintsByMentionPath: z,
              systemHintSurface: $,
            } = e,
            D = void 0 === P || P,
            K = void 0 !== j && j,
            F = void 0 === $ ? "tpp" : $,
            W = (0, s.gh)(v.u),
            V = (0, r.A)(),
            G = D && !K
          C[0] !== R || C[1] !== G ? ((t = { enabled: G, hostId: R }), (C[0] = R), (C[1] = G), (C[2] = t)) : (t = C[2])
          let Q = (0, m.Km)(t)
          if (!D) {
            let e
            return (
              C[3] === Symbol.for("react.memo_cache_sentinel") ? ((e = { sections: [] }), (C[3] = e)) : (e = C[3]),
              e
            )
          }
          if (
            C[4] !== E ||
            C[5] !== Q ||
            C[6] !== V ||
            C[7] !== N ||
            C[8] !== O ||
            C[9] !== U ||
            C[10] !== q ||
            C[11] !== K ||
            C[12] !== H ||
            C[13] !== W ||
            C[14] !== F ||
            C[15] !== z
          ) {
            L = Symbol.for("react.early_return_sentinel")
            e: {
              let e, t
              C[20] !== E || C[21] !== q || C[22] !== K || C[23] !== z
                ? ((e = (e) =>
                    !K &&
                    !E &&
                    !w(e.id) &&
                    (z?.[(0, b.nw)(e.id)]?.surfaces?.includes("tpp") ?? !0) &&
                    !q.some((t) => t.servicePlugin?.is_template !== !0 && (0, y.Y)(e, t.plugin))),
                  (C[20] = E),
                  (C[21] = q),
                  (C[22] = K),
                  (C[23] = z),
                  (C[24] = e))
                : (e = C[24])
              let i = Q.filter(e),
                s = H.trim(),
                r = (0, k.WE)(s),
                m =
                  0 === s.length
                    ? i
                    : (0, S.m)(
                        i,
                        (e) => {
                          var t, n
                          let l
                          return ((t = e), (n = r), (l = A(t)), Math.max(n(t.name), n(`@${t.name}`), ...l.map(n)))
                        },
                        _,
                      ),
                v = Object.entries((K && (K || !E) ? (0, g.QI)(z, F, N) : void 0) ?? {}).filter((e) => {
                  let [t, n] = e
                  return (
                    (0, b.XX)(t) &&
                    !w(t.slice(6)) &&
                    (s.length > 0 || !0 !== n.hide_from_initial_selection) &&
                    !i.some((e) => (0, p.$)(e.id) === (0, p.$)(t.slice(6))) &&
                    (K ||
                      !q.some((e) => {
                        let n = e.canonicalAppId?.trim() || e.plugin.remotePluginId
                        return null != n && (0, p.$)(n) === (0, p.$)(t.slice(6))
                      })) &&
                    (0 === s.length ||
                      Math.max(
                        r(n.name),
                        r((0, d.AC)(t.slice(6))?.name ?? n.name),
                        r(n.action_label ?? n.name),
                        r(`@${n.name}`),
                        ...n.aliases.map(r),
                        ...(n.keyword_invocations ?? []).map(r),
                      ) > 0)
                  )
                })
              if (0 === m.length && 0 === v.length) {
                let e
                ;(C[25] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = { sections: [] }), (C[25] = e))
                  : (e = C[25]),
                  (L = e))
                break e
              }
              ;((n = "apps"),
                C[26] === Symbol.for("react.memo_cache_sentinel")
                  ? ((u = (0, o.zR)({ id: "composer.atMentionList.apps", defaultMessage: "Apps" })), (C[26] = u))
                  : (u = C[26]),
                C[27] !== V || C[28] !== O || C[29] !== W
                  ? ((t = (e) => {
                      let t = (0, b.UH)(e),
                        n = A(e),
                        i = [e.name, ...n].some(x)
                      return {
                        key: `app:${t.path}`,
                        mentionPath: t.path,
                        label: t.displayName,
                        detail: e.description,
                        searchTerms: [e.name, `@${e.name}`, ...n],
                        iconElement: (0, l.jsx)(f.R, {
                          alt: V.formatMessage(
                            { id: "composer.atMentionList.appLogoAlt", defaultMessage: "{name} logo" },
                            { name: t.displayName },
                          ),
                          appInfo: e,
                          className: "icon-xs shrink-0 object-contain",
                          fallback: (0, l.jsx)(h.I, { className: "shrink-0", "aria-hidden": !1, asset: a.t }),
                        }),
                        type: "mention",
                        insertMention: (e) => {
                          let { composerController: n, mentionState: l } = e
                          ;(n.insertMention(t, l), O?.(t.path), i && (0, c.fv)(W))
                        },
                      }
                    }),
                    (C[27] = V),
                    (C[28] = O),
                    (C[29] = W),
                    (C[30] = t))
                  : (t = C[30]),
                (M = m.map(t).concat(
                  v.map((e) => {
                    let [t, n] = e,
                      { label: i, mention: s } = (0, g.ts)(t, n),
                      { displayName: r, iconSmall: o } = s,
                      u = [r, `@${r}`, ...n.aliases]
                    return (
                      n.name !== r && u.push(n.name, `@${n.name}`),
                      null != n.action_label && u.push(n.action_label),
                      {
                        key: `app:${t}`,
                        pluginImpression: n.system_hint.startsWith("plugin:")
                          ? { pluginId: n.system_hint.slice(7), eligible: !1 }
                          : void 0,
                        label: i,
                        detail: n.description,
                        searchTerms: u,
                        searchKeywords: n.keyword_invocations,
                        iconElement: (0, l.jsx)(f.R, {
                          className: "icon-xs shrink-0 object-contain",
                          alt: "",
                          logoUrl: o,
                          fallback: (0, l.jsx)(h.I, { asset: a.t, "aria-hidden": !0 }),
                        }),
                        type: "mention",
                        mentionPath: s.path,
                        insertMention: (e) => {
                          let { composerController: l, mentionState: i } = e
                          if (
                            (0, I.C4)(l.getPersistedText()).some(
                              (e) => e.path === t || z?.[e.path]?.system_hint === n.system_hint,
                            )
                          ) {
                            ;(l.clearSuggestion(i), U?.(n))
                            return
                          }
                          ;(l.insertMention({ kind: "app", ...s }, i),
                            l.convertMentionsToText("apps", (e) => {
                              let l = z?.[e]
                              return e !== t && (!0 === n.mutually_exclusive || l?.mutually_exclusive === !0)
                            }),
                            U?.(n),
                            O?.(s.path),
                            "sites" === n.name.trim().toLowerCase() && (0, c.fv)(W))
                        },
                      }
                    )
                  }),
                )))
            }
            ;((C[4] = E),
              (C[5] = Q),
              (C[6] = V),
              (C[7] = N),
              (C[8] = O),
              (C[9] = U),
              (C[10] = q),
              (C[11] = K),
              (C[12] = H),
              (C[13] = W),
              (C[14] = F),
              (C[15] = z),
              (C[16] = n),
              (C[17] = u),
              (C[18] = M),
              (C[19] = L))
          } else ((n = C[16]), (u = C[17]), (M = C[18]), (L = C[19]))
          return L !== Symbol.for("react.early_return_sentinel")
            ? L
            : (C[31] !== n || C[32] !== u || C[33] !== M
                ? ((T = { sections: [{ id: n, title: u, items: M, emptyState: null, isLoading: !1 }] }),
                  (C[31] = n),
                  (C[32] = u),
                  (C[33] = M),
                  (C[34] = T))
                : (T = C[34]),
              T)
        },
      },
    )
  },
  GVrb(e, t, n) {
    var l = n("niyd"),
      i = n("H5Qk"),
      a = n("tUV2"),
      s = n("lp74")
    let r = [],
      o = { sections: [] }
    function u(e) {
      let t
      return (
        "directory" === e.matchType && (t = /[\\/]$/.test(e.path) ? e.path : `${e.path}/`),
        {
          completionQuery: t,
          detail: e.relativePathWithoutFileName,
          icon: (0, s.u)(e),
          insertMention: (t) => {
            let { composerController: n, mentionState: l } = t
            n.insertAtMention(e, l)
          },
          key: `file:${e.fsPath ?? e.path}`,
          label: e.label,
          searchTerms: [e.path],
          type: "mention",
        }
      )
    }
    n.d(
      t,
      {},
      {
        C: function (e) {
          let t,
            n,
            s,
            c,
            d = (0, l.c)(18),
            { conversationId: p, hostId: m, isQueryPending: g, query: f, retainMatches: h, roots: y } = e,
            v = void 0 === p ? null : p,
            b = void 0 !== g && g
          d[0] !== v || d[1] !== m || d[2] !== f || d[3] !== h || d[4] !== y
            ? ((t = { conversationId: v, hostId: m, includeDirectories: !0, query: f, retainMatches: h, roots: y }),
              (d[0] = v),
              (d[1] = m),
              (d[2] = f),
              (d[3] = h),
              (d[4] = y),
              (d[5] = t))
            : (t = d[5])
          let { availability: I, files: S, isLoading: k, error: M } = (0, a.x)(t),
            x = f.trim()
          if ("hidden" === I) return o
          let _ = null
          if ("disconnected" === I) {
            let e
            ;(d[6] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.zR)({
                  id: "composer.atMentionList.cloudFilesUnavailable",
                  defaultMessage: "Files are available when a Cloud workspace is connected",
                })),
                (d[6] = e))
              : (e = d[6]),
              (_ = e))
          } else if (null != M) {
            let e
            ;(d[7] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.zR)({
                  id: "composer.atMentionList.fileSearchError",
                  defaultMessage: "Unable to search files",
                })),
                (d[7] = e))
              : (e = d[7]),
              (_ = e))
          } else if (0 === x.length) {
            let e
            ;(d[8] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.zR)({
                  id: "composer.atMentionList.emptyQuery",
                  defaultMessage: "Type to search for files",
                })),
                (d[8] = e))
              : (e = d[8]),
              (_ = e))
          } else if (b || (k && !S?.length)) {
            let e
            ;(d[9] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.zR)({ id: "composer.atMentionList.loading", defaultMessage: "Searching files\u2026" })),
                (d[9] = e))
              : (e = d[9]),
              (_ = e))
          }
          ;(d[10] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, i.zR)({ id: "composer.atMentionList.files", defaultMessage: "Files" })), (d[10] = n))
            : (n = d[10]),
            d[11] !== S ? ((s = null == S ? r : S.map(u)), (d[11] = S), (d[12] = s)) : (s = d[12]))
          let w = k || b
          return (
            d[13] !== _ || d[14] !== n || d[15] !== s || d[16] !== w
              ? ((c = { sections: [{ id: "files", title: n, items: s, emptyState: _, isLoading: w }] }),
                (d[13] = _),
                (d[14] = n),
                (d[15] = s),
                (d[16] = w),
                (d[17] = c))
              : (c = d[17]),
            c
          )
        },
      },
    )
  },
  URdP(e, t, n) {
    n.d(t, { L: () => ew })
    var l = n("niyd"),
      i = n("aIId"),
      a = n("Qj3r"),
      s = n("LZjH"),
      r = n("HFi9"),
      o = n.n(r),
      u = n("KUdL"),
      c = n.n(u),
      d = n("fo2r"),
      p = n("meUz"),
      m = n("D4ZO"),
      g = n("VsZQ"),
      f = n("H5Qk"),
      h = n("gwd9"),
      y = n("b3Qd"),
      v = n("SPnB"),
      b = n("usf5"),
      I = n("pio6"),
      S = n("ZfbS"),
      k = n("MI1z"),
      M = n("IIEq"),
      x = n("jWaO"),
      _ = n("yrds"),
      w = n("rO8L"),
      A = n("Vyeu"),
      L = n("wwME"),
      T = n("gR6t"),
      C = n("pvRJ"),
      E = n("Biv6"),
      P = n("qMca"),
      R = n("TjnS"),
      N = n("NenV"),
      O = n("TYK1"),
      U = n("OWtl")
    let q = (0, d.i1)(U.u, (e, { get: t }) => {
      if (null == e) return !1
      let { hostId: n, threadId: l } = e,
        i = { hostId: n, threadId: l }
      if (t(E.M5, i)?.threadAccess === "shared") return !1
      if (!e.knownDot) {
        let e = t(N.C1, i)
        if (e !== C.BB && "aeon_child" !== e && !t(P.D0, l)) return !1
      }
      let { data: a, isError: s } = t(O.cloudAeonByThreadId$, l)
      return !s && (0, R.tw)(a)
    })
    var j = n("WXrt"),
      H = n("w8IV"),
      z = n("BA9i"),
      $ = n("R4kT"),
      D = n("IVVU"),
      K = n("ABl9"),
      F = n("EEop"),
      W = n("Epxj"),
      V = n("ueue"),
      G = n("GaA7"),
      Q = n("kfGJ"),
      J = n("axh8"),
      B = n("hZax"),
      Z = n("RHhA"),
      Y = n("rvFo"),
      X = n("fwjD")
    let ee = ["chrome-dev", "chrome-internal", "chrome"]
    var et = n("sWWp"),
      en = n("WrbO"),
      el = n("YWcr"),
      ei = n("XNvh"),
      ea = n("lDn6"),
      es = n("czj2"),
      er = n("iiZm"),
      eo = n("i5ac"),
      eu = n.n(eo),
      ec = n("w31X"),
      ed = n("utkD")
    let ep = (0, f.YK)({
      macTitle: { id: "computerUse.nativeApps.mac.title", defaultMessage: "Mac apps" },
      macLoading: { id: "computerUse.nativeApps.mac.loading", defaultMessage: "Loading Mac apps\u2026" },
      desktopTitle: { id: "computerUse.nativeApps.desktop.title", defaultMessage: "Desktop apps" },
      desktopLoading: { id: "computerUse.nativeApps.desktop.loading", defaultMessage: "Loading desktop apps\u2026" },
    })
    function em(e) {
      return e.isLoading
    }
    function eg(e) {
      return "native-app" === e.kind ? [e.app] : "browser-plugin" === e.kind || null == e.nativeApp ? [] : [e.nativeApp]
    }
    function ef(e) {
      return e.bundleId
    }
    function eh(e) {
      return (0, et.mz)(e)
    }
    function ey(e, t) {
      return Math.max(
        t(e.plugin.plugin.name),
        t(e.plugin.displayName ?? ""),
        t(e.mention.displayName),
        t(`@${e.mention.displayName}`),
      )
    }
    var ev = n("wRU4"),
      eb = n("m3vH")
    let eI = [en.W, ...ee, p.ovW],
      eS = [...eI, z.Bz, z.HZ, z.kV],
      ek = new Map([
        [z.Bz, ea.ER],
        [z.HZ, ea.wq],
        [z.kV, ea.dl],
      ]),
      eM = "DISABLED_BY_ADMIN",
      ex = `openai-templates@${p.xiH}`,
      e_ = `${p._NM}@${p.xiH}`
    function ew(e) {
      var t, n
      let r,
        u,
        C,
        E,
        P,
        R,
        N,
        O,
        eo,
        e_,
        ew,
        ej,
        eH,
        ez,
        e$,
        eD,
        eK,
        eF,
        eW,
        eV,
        eG,
        eQ,
        eJ,
        eB,
        eZ = (0, l.c)(64),
        {
          isPersonalDot: eY,
          getChatGptConversationId: eX,
          getLocalConversationId: e0,
          excludedPluginId: e1,
          hostId: e2,
          gizmoId: e3,
          isPluginAllowed: e4,
          isSystemHintAllowed: e5,
          onMentionInserted: e6,
          preferSystemHintApps: e7,
          pluginHostId: e8,
          query: e9,
          rankingContext: te,
          roots: tt,
          sitesSource: tn,
          systemHintSurface: tl,
        } = e,
        ti = void 0 !== e7 && e7,
        ta = void 0 === e8 ? e2 : e8,
        ts = void 0 === tl ? "tpp" : tl,
        tr = (0, d.gh)(U.u)
      eZ[0] !== e0 || eZ[1] !== eY
        ? ((E = null == eY ? e0?.() : null), (eZ[0] = e0), (eZ[1] = eY), (eZ[2] = E))
        : (E = eZ[2])
      let to = E
      eZ[3] !== e2 || eZ[4] !== to
        ? ((P = null == to ? null : { hostId: e2, threadId: to }), (eZ[3] = e2), (eZ[4] = to), (eZ[5] = P))
        : (P = eZ[5])
      let tu = (0, d._U)(q, P),
        tc = (eY ?? tu) ? "personal_dot" : "standard",
        td = (0, d.Ul)(D.yu),
        tp = (0, B.Zj)(!!tn?.projects && "521049492"),
        tm = (0, g.A)(),
        { platform: tg } = (0, L.V)(),
        tf = (0, B.Zj)("4218407052"),
        th = (0, B.Zj)(z.J4),
        ty = (0, B.Zj)(z.tN),
        tv = (0, b.l)(),
        tb = (0, d.Ul)(j.aD),
        tI = ta === p.iwv,
        tS = tI ? Q.fI : e2
      eZ[6] !== tS ? ((R = { hostId: tS }), (eZ[6] = tS), (eZ[7] = R)) : (R = eZ[7])
      let tk = (0, w.J)(R)
      eZ[8] !== tk || eZ[9] !== ta || eZ[10] !== ti || eZ[11] !== ts
        ? ((N = tk && ti && "chat" === ts), (eZ[8] = tk), (eZ[9] = ta), (eZ[10] = ti), (eZ[11] = ts), (eZ[12] = N))
        : (N = eZ[12])
      let tM = N
      eZ[13] !== tM ? ((O = { enabled: tM }), (eZ[13] = tM), (eZ[14] = O)) : (O = eZ[14])
      let { data: tx, isLoading: t_ } = (0, d._U)(I.Ax, void 0 === e3 ? null : e3, O),
        tw = tk && !tI
      eZ[15] !== e2 || eZ[16] !== tw
        ? ((eo = { enabled: tw, hostId: e2 }), (eZ[15] = e2), (eZ[16] = tw), (eZ[17] = eo))
        : (eo = eZ[17])
      let tA = (0, M.H)(eo)
      eZ[18] !== tA || eZ[19] !== e2
        ? ((e_ = { computerUseAvailability: tA, hostId: e2 }), (eZ[18] = tA), (eZ[19] = e2), (eZ[20] = e_))
        : (e_ = eZ[20])
      let tL = (0, A.l)(e_)
      eZ[21] !== e2 || eZ[22] !== tw
        ? ((ew = { enabled: tw, hostId: e2 }), (eZ[21] = e2), (eZ[22] = tw), (eZ[23] = ew))
        : (ew = eZ[23])
      let tT = (0, x.J)(ew)
      eZ[24] !== e2 || eZ[25] !== tw
        ? ((ej = { enabled: tw, hostId: e2 }), (eZ[24] = e2), (eZ[25] = tw), (eZ[26] = ej))
        : (ej = eZ[26])
      let tC = (0, _.I)(ej)
      eZ[27] !== tw ? ((eH = { enabled: tw }), (eZ[27] = tw), (eZ[28] = eH)) : (eH = eZ[28])
      let tE = (0, k.y)(e2, eH),
        tP = th ? eS : eI,
        tR = tv ? [...tP, p.kJv] : tP,
        tN = "work" === te,
        tO = e9.trim(),
        tU = !tN && tO.length > 0,
        tq = (0, er.WE)(tO)
      eZ[29] !== tk || eZ[30] !== ta || eZ[31] !== tt
        ? ((ez = { enabled: tk, hostId: ta, roots: tt, resolveActiveRoots: !0 }),
          (eZ[29] = tk),
          (eZ[30] = ta),
          (eZ[31] = tt),
          (eZ[32] = ez))
        : (ez = eZ[32])
      let { data: tj, isLoading: tH } = (0, W.Kj)(ez),
        tz = (0, S.u0)(tx, tj)
      eZ[33] !== tj
        ? ((e$ = (e) =>
            tj?.some((t) => {
              let { marketplaceName: n, plugin: l } = t
              return (
                (ek.has(e) ? n === p.hEe : (0, p.foP)(n)) && (l.name === e || ("chrome" === e && ee.includes(l.name)))
              )
            }) === !0),
          (eZ[33] = tj),
          (eZ[34] = e$))
        : (e$ = eZ[34])
      let t$ = e$,
        tD = null == tE ? null : (0, F.i9)(tE),
        tK = tj?.find(eU)?.marketplacePath ?? null,
        tF = { [en.W]: tA.available, chrome: tT.available, [p.kJv]: tC.available, [p.ovW]: tL.available },
        tW = (0, i.E)({
          queries: tR.filter(eO).map((e) => {
            let t = ek.get(e),
              n = null == t ? tD : tK
            return {
              ...tr.query.getOptions(F.Pc, {
                hostId: e2,
                marketplacePath: n,
                pluginName: e,
                remoteMarketplaceName: null,
              }),
              enabled:
                tk &&
                (null != t || e2 === Q.fI) &&
                null != n &&
                null != tj &&
                !t$(e) &&
                (null == t || !tU || tq(e) > 0 || (0, ea.iZ)(t, tq)) &&
                (tF[e] ?? !0),
              retry: !1,
            }
          }),
        })
      eZ[35] !== t$ || eZ[36] !== e2 || eZ[37] !== tj
        ? ((eD = (e) => {
            let { data: t } = e
            return null == tj || null == t || t$(t.summary.name) || (e2 !== Q.fI && t.marketplaceName !== p.hEe)
              ? []
              : [(0, V.qA)(t)]
          }),
          (eZ[35] = t$),
          (eZ[36] = e2),
          (eZ[37] = tj),
          (eZ[38] = eD))
        : (eD = eZ[38])
      let tV = tW.flatMap(eD)
      ;(eZ[39] !== tj ? ((eK = tj ?? []), (eZ[39] = tj), (eZ[40] = eK)) : (eK = eZ[40]),
        eZ[41] !== tf
          ? ((eF = (e) => {
              let { marketplaceName: t, plugin: n } = e
              return tf || t !== p.xiH || n.id === K.$n
            }),
            (eZ[41] = tf),
            (eZ[42] = eF))
          : (eF = eZ[42]))
      let tG = (0, V.PM)({
        plugins: [...eK.filter(eF), ...tV],
        isComputerUseAvailable: tA.available,
        isExternalBrowserUseAvailable: tT.available,
        isInAppBrowserUseAvailable: tC.available,
        isMessagesAvailable: tL.available,
      })
      eZ[43] !== tH ||
      eZ[44] !== t_ ||
      eZ[45] !== tA.isLoading ||
      eZ[46] !== tT.isLoading ||
      eZ[47] !== tC.isLoading ||
      eZ[48] !== tL.isLoading ||
      eZ[49] !== tW ||
      eZ[50] !== tM
        ? ((eW = tH || (tM && t_) || tW.some(eN) || tA.isLoading || tT.isLoading || tC.isLoading || tL.isLoading),
          (eZ[43] = tH),
          (eZ[44] = t_),
          (eZ[45] = tA.isLoading),
          (eZ[46] = tT.isLoading),
          (eZ[47] = tC.isLoading),
          (eZ[48] = tL.isLoading),
          (eZ[49] = tW),
          (eZ[50] = tM),
          (eZ[51] = eW))
        : (eW = eZ[51])
      let tQ = eW,
        tJ = (0, el.t2)(tm),
        tB = tG.filter(
          (e) =>
            !(0, $.b)(ta, e.requiresLocalExecutor) &&
            (function (e, t, n, l, i, a) {
              if (e.plugin.availability === eM) return !1
              if (null != n) {
                let t = l?.[(0, ei.vt)(e.plugin.id)]
                if (
                  ((e.canonicalAppId || e.plugin.remotePluginId) && (null == l || (a && t?.is_connected !== !0))) ||
                  (null != t && ((null != t.surfaces && !t.surfaces.includes(n)) || i?.(t) === !1))
                )
                  return !1
              }
              return !!e.plugin.enabled || (!e.plugin.installed && t.includes(e.plugin.name))
            })(e, tR, tM ? ts : null, tz, e5, ti) &&
            (e4?.(e) ?? !0),
        ),
        tZ = (0, et.zJ)(tB),
        tY = null != tZ
      eZ[52] !== tY ? ((eV = { enabled: tY }), (eZ[52] = tY), (eZ[53] = eV)) : (eV = eZ[53])
      let { nativeApps: tX, isLoading: t0 } = (0, ev.t)(eV),
        t1 = tj?.find(eR) ?? null,
        t2 = tv && t1?.plugin.enabled !== !1 && (null == t1 || e4?.(t1) !== !1) ? (t1 ?? tB.find(eP) ?? null) : null,
        t3 = G.appServices?.chromiumBrowser,
        t4 = null != t2 && null != t3
      ;(eZ[54] === Symbol.for("react.memo_cache_sentinel")
        ? ((eG = async () => (await t3?.getInstalledBrowserFamilies()) ?? []),
          (eQ = ["chromium-browser", "installed-browser-families"]),
          (eZ[54] = eG),
          (eZ[55] = eQ))
        : ((eG = eZ[54]), (eQ = eZ[55])),
        eZ[56] !== t4
          ? ((eJ = { enabled: t4, queryFn: eG, queryKey: eQ, retry: !1, staleTime: Y.D.FIVE_SECONDS }),
            (eZ[56] = t4),
            (eZ[57] = eJ))
          : (eJ = eZ[57]))
      let { data: t5, isLoading: t6 } = (0, a.I)(eJ),
        t7 = (0, j.D6)(null == t2 ? [] : Object.keys(s.Ypn).filter(s.rUV).map(eE))
      eZ[58] !== eX || eZ[59] !== e0 || eZ[60] !== e2 || eZ[61] !== e6
        ? ((eB = { getChatGptConversationId: eX, getLocalConversationId: e0, hostId: e2, onMentionInserted: e6 }),
          (eZ[58] = eX),
          (eZ[59] = e0),
          (eZ[60] = e2),
          (eZ[61] = e6),
          (eZ[62] = eB))
        : (eB = eZ[62])
      let t8 = (0, eb.f)(eB),
        t9 = (0, d.Ul)(tN ? v.chatGptAuthenticatedAccountId$ : null),
        ne = (0, X.ns)({ settings: tb, isWork: tN, query: tO }),
        nt =
          null != t9 &&
          e2 === Q.fI &&
          ta === Q.fI &&
          null != t3 &&
          t2?.plugin.installed === !0 &&
          t2.plugin.id !== e1 &&
          tB.includes(t2) &&
          ne.length > 0,
        nn = nt && tT.available,
        nl = ne.filter((e) => (!tN || nn) && (t7.get(e)?.isInstalled === !0 || t5?.includes(e) === !0)),
        ni = 0 === nl.length && ((nt && tT.isLoading) || (nn && (t6 || ne.some((e) => t7.get(e)?.isLoading)))),
        na = tN && (nl.includes("chrome") || (ni && ne.includes("chrome"))),
        ns = "macOS" === tg || "windows" === tg,
        nr = ns
          ? ((t = tB),
            (r = (0, Z.t)()),
            (u = (0, p.v3D)(r)),
            (C = (function (e) {
              switch (e) {
                case p.x1u.Dev:
                  return "chrome-dev"
                case p.x1u.Agent:
                case p.x1u.Prod:
                case p.x1u.PublicBeta:
                  return "chrome"
                case p.x1u.InternalAlpha:
                case p.x1u.Nightly:
                  return "chrome-internal"
              }
            })(r)),
            c()(
              t.filter((e) => eq(e) && e.marketplaceName === u),
              [(e) => +(e.plugin.name !== C), (e) => ee.indexOf(e.plugin.name)],
            ))
          : [],
        no = tB.find(eC) ?? null,
        nu = ns && th ? tB.filter(z.V0) : [],
        nc = ns && th && ty ? tB.filter(z.ho) : [],
        nd = ns && th ? tB.filter(z._c) : [],
        np = new Set(nr),
        nm = tG.find(eT),
        ng = null != nm && (!tM || !nm.plugin.enabled || nm.plugin.availability === eM || tB.includes(nm)),
        nf = tB.filter(
          (e) =>
            e.plugin.id !== e1 &&
            !(na && (e === t2 || (eq(e) && (0, p.foP)(e.marketplaceName)))) &&
            e.servicePlugin?.is_template !== !0 &&
            !(ti && tM && tz?.[(0, ei.vt)(e.plugin.id)]?.is_connected === !0) &&
            (0, D.E_)(e, tc, td) &&
            !(ng && e.plugin.name === p._NM && (0, p.foP)(e.marketplaceName)) &&
            (!ns || (!np.has(e) && (e.plugin.installed || !eq(e)))) &&
            e !== no &&
            e.plugin.id !== ex,
        ),
        nh = o()(tp ? tn?.projects : void 0, eL),
        ny = new Map(),
        nv = new Set()
      for (let e of nf) {
        let t = (0, y.VB)(e.plugin.interface?.websiteUrl)
        if (null == t) continue
        let n = nh[t],
          l = n?.length === 1 ? n[0] : void 0
        null != l && (ny.set((0, m.hy)(e.plugin), l.id), nv.add(`site:${l.id}`))
      }
      let nb = (function (e, t, n) {
          let l = []
          for (let i of e) {
            let e = (0, es.ec)(i, t),
              a = [i.plugin.name, i.displayName ?? "", `@${e.displayName}`, `@${i.displayName ?? i.plugin.name}`],
              s = null == n ? 0 : Math.max(n(e.displayName), ...a.map(n)),
              r = null == n ? 0 : Math.max(0, ...(i.keywords ?? []).map(n))
            ;(null == n || s > 0 || r > 0) &&
              l.push({ plugin: i, pluginMention: e, searchTerms: a, nameScore: s, keywordScore: r })
          }
          return null == n
            ? l
            : c()(l, [(e) => -e.nameScore, (e) => -e.keywordScore, (e) => e.pluginMention.displayName])
        })(nf, tJ, tU ? tq : null),
        nI = new Map()
      for (let e of tX) {
        let t = (0, et.Mg)(e).trim().toLowerCase(),
          n = nI.get(t)
        null == n ? nI.set(t, [e]) : n.push(e)
      }
      let nS = new Map(),
        nk = new Set()
      for (let { plugin: e } of nb) {
        let t = nI.get(((n = e), (n.displayName?.trim() || n.plugin.name).toLowerCase()))
        if (null != t && e !== tZ) {
          let n = c()(t, eA)[0]
          if (null != n) for (let l of (nS.set(e.plugin.id, n), t)) nk.add(l.bundleId)
        }
      }
      let nM = (function (e) {
          var t, n
          let a,
            s,
            r,
            o,
            u = (0, l.c)(13),
            {
              browserPlugin: d,
              chromeAppPlugins: p,
              computerUsePlugin: m,
              excludedNativeAppBundleIds: f,
              installedBrowserFamilies: h,
              isInstalledBrowserFamiliesLoading: y,
              isNativeAppsLoading: v,
              mentionableBrowserFamilies: b,
              messagesAppPlugin: I,
              microsoftExcelAppPlugins: S,
              microsoftPowerPointAppPlugins: k,
              microsoftWordAppPlugins: M,
              nativeApps: x,
              onPluginMentionInserted: _,
              pluginMentionLabels: w,
              query: A,
              searchOtherApps: T,
            } = e,
            C = (0, g.A)(),
            { platform: E } = (0, L.V)(),
            P = A.trim().toLowerCase(),
            R = (0, er.WE)(P)
          u[0] !== E
            ? ((a =
                "macOS" === E
                  ? { title: ep.macTitle, loading: ep.macLoading }
                  : { title: ep.desktopTitle, loading: ep.desktopLoading }),
              (u[0] = E),
              (u[1] = a))
            : (a = u[1])
          let N = a,
            O = C.formatMessage({ id: "computerUse.label", defaultMessage: "Computer use" }),
            U = p[0] ?? null,
            q = [
              {
                alias: ea.ER,
                description: C.formatMessage({
                  id: "computerUse.nativeApps.microsoftExcel.detail",
                  defaultMessage: "Live workbook control",
                }),
                kind: "microsoft-excel-plugin",
                plugin: S[0] ?? null,
              },
              {
                alias: ea.wq,
                description: C.formatMessage({
                  id: "computerUse.nativeApps.microsoftPowerPoint.detail",
                  defaultMessage: "Live presentation control",
                }),
                kind: "microsoft-powerpoint-plugin",
                plugin: k[0] ?? null,
              },
              {
                alias: ea.dl,
                description: C.formatMessage({
                  id: "computerUse.nativeApps.microsoftWord.detail",
                  defaultMessage: "Live document control",
                }),
                kind: "microsoft-word-plugin",
                plugin: M[0] ?? null,
              },
            ],
            j = x.find(eh) ?? null,
            z =
              null == d || 0 === P.length
                ? []
                : b.flatMap((e) => {
                    var t, n
                    if (0 >= ((t = (0, X.Or)(e)), Math.max((n = R)(t), n(`@${t}`)))) return []
                    let l = (0, X._K)(e)
                    return [
                      {
                        browserFamily: e,
                        kind: "browser-plugin",
                        plugin: d,
                        mention: { ...(0, es.ec)(d, w), ...l, description: O, path: (0, X.ri)(d.plugin.id, e) },
                        nativeApp: null,
                      },
                    ]
                  }),
            $ =
              T &&
              null == d &&
              null != U &&
              ((t = U), Math.max((n = R)(t.plugin.name), n(t.displayName ?? ""), n(et.Sb), n(`@${et.Sb}`)) > 0)
                ? {
                    kind: "app-plugin",
                    plugin: U,
                    mention: { ...(0, es.ec)(U, w), name: et.Sb, displayName: et.Sb, description: O },
                    nativeApp: null == j ? null : { ...j, displayName: (0, et.Mg)(j) },
                  }
                : null,
            D =
              null != I
                ? {
                    kind: "app-plugin",
                    plugin: I,
                    mention: { ...(0, es.ec)(I, w), description: (0, es.zc)(I) ?? "" },
                    nativeApp: null,
                  }
                : null,
            K = [...(null == $ ? [] : [$]), ...(T && null != D && ey(D, R) > 0 ? [D] : [])],
            F = q.flatMap((e) => {
              let { alias: t, description: n, kind: l, plugin: i } = e
              if (!T || null == i || !(0, ea.iZ)(t, R)) return []
              let a = x.find((e) => (0, ea.Th)(t, e)) ?? null
              return [
                {
                  kind: l,
                  plugin: i,
                  mention: (0, ea.xX)({ alias: t, plugin: i, description: n }),
                  nativeApp: null == a ? null : { ...a, displayName: t.label },
                },
              ]
            }),
            W =
              T && null != m
                ? eu()(x, ef)
                    .filter(
                      (e) =>
                        !(
                          f.has(e.bundleId) ||
                          (null != d && h?.some((t) => (0, X.d)(t, e)) === !0) ||
                          (null == d && null != U && (0, et.mz)(e)) ||
                          (null != I && e.bundleId === H.n) ||
                          q.some((t) => {
                            let { alias: n, plugin: l } = t
                            return null != l && (0, ea.Th)(n, e)
                          })
                        ),
                    )
                    .map((e) => {
                      let t = (0, et.Mg)(e)
                      return { kind: "native-app", app: t === e.displayName ? e : { ...e, displayName: t }, plugin: m }
                    })
                    .filter((e) => {
                      var t, n
                      return (
                        (t = e.app.displayName),
                        (n = P),
                        t
                          .toLocaleLowerCase()
                          .split(/\s+/)
                          .some((e) => e.startsWith(n))
                      )
                    })
                : [],
            V = c()([...z, ...K, ...F, ...W], (e) =>
              "native-app" === e.kind ? -R(e.app.displayName) : -ey(e, R),
            ).slice(0, 8),
            G = V.flatMap(eg)
          u[2] !== m
            ? ((s = (e) => ({ ...(0, ed.fY)({ appPath: e.appPath }), enabled: null != m })), (u[2] = m), (u[3] = s))
            : (s = u[3])
          let Q = (0, i.E)({ queries: G.map(s) }),
            B = T && (v || y) && 0 === z.length && 0 === K.length && 0 === F.length && 0 === W.length ? N.loading : null
          if ((null == m && 0 === z.length && 0 === K.length && 0 === F.length) || (0 === V.length && null == B))
            return null
          let Z = N.title,
            Y = V.map((e) => {
              if ("native-app" !== e.kind) {
                let t = null == e.nativeApp ? "" : (Q[G.indexOf(e.nativeApp)]?.data?.iconSmall ?? "")
                return {
                  key:
                    "browser-plugin" === e.kind
                      ? `browser-plugin-alias:${e.browserFamily}:${e.mention.path}`
                      : "app-plugin" === e.kind
                        ? `plugin:${e.mention.path}`
                        : `office-plugin-alias:${e.kind}:${e.mention.path}`,
                  label: e.mention.displayName,
                  detail: e.mention.description,
                  searchTerms: [
                    e.plugin.plugin.name,
                    e.plugin.displayName ?? "",
                    e.mention.displayName,
                    `@${e.mention.displayName}`,
                  ],
                  icon:
                    "browser-plugin" === e.kind
                      ? (0, J.HP)(null, {
                          iconSmall: e.mention.iconSmall,
                          basePath: null,
                          alt: e.mention.displayName,
                          fallbackName: e.mention.displayName,
                          fallbackIcon: ec.A,
                        })
                      : null == e.nativeApp
                        ? (0, es.PG)(e.plugin, w)
                        : (0, J.HP)(null, {
                            iconSmall: t,
                            basePath: e.nativeApp.appPath,
                            alt: e.mention.displayName,
                            fallbackName: e.nativeApp.bundleId,
                            fallbackIcon: ec.A,
                          }),
                  type: "mention",
                  insertMention: (t) => {
                    let { composerController: n, mentionState: l } = t
                    ;(n.insertMention(e.mention, l),
                      _?.(e.plugin, "browser-plugin" === e.kind ? e.browserFamily : void 0))
                  },
                }
              }
              let t = Q[G.indexOf(e.app)]?.data?.iconSmall ?? "",
                n = (0, et.UA)({ app: e.app, description: O, computerPlugin: e.plugin, iconSmall: t })
              return {
                key: `plugin:${n.path}:${e.app.bundleId}`,
                label: n.displayName,
                detail: O,
                icon: (0, J.HP)(null, {
                  iconSmall: t,
                  basePath: e.app.appPath,
                  alt: n.displayName,
                  fallbackName: e.app.bundleId,
                  fallbackIcon: ec.A,
                }),
                type: "mention",
                insertMention: (t) => {
                  let { composerController: l, mentionState: i } = t
                  ;(l.insertMention(n, i), _?.(e.plugin))
                },
              }
            })
          return (
            u[4] !== y || u[5] !== v || u[6] !== Q
              ? ((r = v || y || Q.some(em)), (u[4] = y), (u[5] = v), (u[6] = Q), (u[7] = r))
              : (r = u[7]),
            u[8] !== B || u[9] !== r || u[10] !== Y || u[11] !== N.title
              ? ((o = { id: "native-apps", title: Z, items: Y, emptyState: B, isLoading: r }),
                (u[8] = B),
                (u[9] = r),
                (u[10] = Y),
                (u[11] = N.title),
                (u[12] = o))
              : (o = u[12]),
            o
          )
        })({
          browserPlugin: t2,
          chromeAppPlugins: nr,
          computerUsePlugin: tZ,
          excludedNativeAppBundleIds: nk,
          installedBrowserFamilies: t5,
          isInstalledBrowserFamiliesLoading: t6,
          isNativeAppsLoading: t0,
          mentionableBrowserFamilies: nl,
          messagesAppPlugin: no,
          microsoftExcelAppPlugins: nu,
          microsoftPowerPointAppPlugins: nc,
          microsoftWordAppPlugins: nd,
          nativeApps: tX,
          onPluginMentionInserted: t8,
          pluginMentionLabels: tJ,
          query: e9,
          searchOtherApps: tU,
        }),
        nx = tQ || ni,
        n_ = nx && 0 === nb.length,
        nw = []
      if (nb.length > 0 || n_) {
        let e
        ;(eZ[63] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, f.zR)({ id: "composer.atMentionList.plugins", defaultMessage: "Plugins" })), (eZ[63] = e))
          : (e = eZ[63]),
          nw.push({
            id: "plugins",
            title: e,
            items: nb.map((e) => {
              let { plugin: t, pluginMention: n, searchTerms: l } = e,
                i = nS.get(t.plugin.id),
                a = ny.get((0, m.hy)(t.plugin)),
                s = {
                  ...n,
                  path: null == a ? n.path : `${n.path}${n.path.includes("?") ? "&" : "?"}site=${(0, el.rY)(a)}`,
                  computerUseAppMentionPath: null != i && null != tZ ? (0, et.I8)(i, tZ) : void 0,
                },
                { url: r, useCurrentColorMask: o } = (0, J.Oe)({
                  iconSmall: s.iconSmall,
                  basePath: s.path,
                  smallOnly: !0,
                })
              return {
                key: `plugin:${n.path}`,
                mentionPath: s.path,
                label: s.displayName,
                detail: (0, es.zc)(t),
                searchTerms: l,
                searchKeywords: t.keywords,
                icon: T.A,
                iconImage: { src: r, monochrome: o },
                type: "mention",
                insertMention: (e) => {
                  let { composerController: n, mentionState: l } = e
                  ;(n.insertMention(s, l), t8(t), null != a && (0, h.fv)(tr), null != i && null != tZ && t8(tZ))
                },
              }
            }),
            emptyState: n_
              ? (0, f.zR)({ id: "composer.atMentionList.pluginsLoading", defaultMessage: "Loading plugins\u2026" })
              : null,
            isLoading: nx,
          }))
      }
      return (
        null != nM && nw.push(nM),
        {
          arePluginsLoading: tQ,
          mentionablePlugins: tB,
          sitesSource:
            null == tn
              ? void 0
              : { sections: tn.sections.map((e) => ({ ...e, items: e.items.filter((e) => !nv.has(e.key)) })) },
          sections: nw,
          systemHintsByMentionPath: tM ? tz : void 0,
        }
      )
    }
    function eA(e) {
      return e.bundleId
    }
    function eL(e) {
      return (0, y.VB)(e.current_live_url)
    }
    function eT(e) {
      let { plugin: t } = e
      return t.installed && t.id === e_
    }
    function eC(e) {
      let { plugin: t } = e
      return t.id === H.G
    }
    function eE(e) {
      return { browserFamily: e }
    }
    function eP(e) {
      let { marketplaceName: t, plugin: n } = e
      return n.name === p.kJv && (0, p.foP)(t)
    }
    function eR(e) {
      let { marketplaceName: t, plugin: n } = e
      return n.name === p.kJv && (0, p.foP)(t)
    }
    function eN(e) {
      let { isLoading: t } = e
      return t
    }
    function eO(e) {
      return "chrome" === e || !ee.includes(e)
    }
    function eU(e) {
      let { marketplaceName: t, marketplacePath: n } = e
      return t === p.hEe && null != n
    }
    function eq(e) {
      return ee.includes(e.plugin.name)
    }
  },
  m3vH(e, t, n) {
    var l = n("niyd"),
      i = n("fo2r"),
      a = n("gwd9"),
      s = n("Kktf"),
      r = n("Yewb"),
      o = n("w8IV"),
      u = n("ABl9"),
      c = n("OWtl"),
      d = n("YWcr")
    n.d(
      t,
      {},
      {
        f: function (e) {
          let t,
            n = (0, l.c)(8),
            {
              getChatGptConversationId: p,
              getLocalConversationId: m,
              hostId: g,
              marketplaceAnalytics: f,
              onMentionInserted: h,
            } = e,
            y = (0, i.gh)(c.u),
            { installPlugin: v } = (0, r.XY)()
          return (
            n[0] !== p || n[1] !== m || n[2] !== g || n[3] !== v || n[4] !== f || n[5] !== h || n[6] !== y
              ? ((t = (e, t) => {
                  if (!e.plugin.installed && null == t) {
                    let t,
                      n = m?.(),
                      l = p?.()
                    if (null != n) t = { type: "app-server", conversationId: n }
                    else if (null != l) {
                      let e = y.get(s.jS, l)
                      null != e && (t = { type: "chatgpt", conversationId: e })
                    }
                    v(e, {
                      conversation: t,
                      hostId: g,
                      marketplaceAnalytics: f,
                      reloadUserConfigAfterInstall: e.plugin.id === o.G,
                    })
                  }
                  ;(h?.((0, d.vt)(e.plugin.id)), e.plugin.id === u.$n && (0, a.fv)(y))
                }),
                (n[0] = p),
                (n[1] = m),
                (n[2] = g),
                (n[3] = v),
                (n[4] = f),
                (n[5] = h),
                (n[6] = y),
                (n[7] = t))
              : (t = n[7]),
            t
          )
        },
      },
    )
  },
  KMx9(e, t, n) {
    n.d(t, { q: () => q })
    var l = n("niyd"),
      i = n("Qj3r"),
      a = n("fo2r"),
      s = n("meUz"),
      r = n("UlKW"),
      o = n("H5Qk"),
      u = n("Dgwo"),
      c = n("oYYx"),
      d = n("vnLQ"),
      p = n("SV1R"),
      m = n("hrUf"),
      g = n("PIwo"),
      f = n("OWtl"),
      h = n("kfGJ"),
      y = n("B5Qz"),
      v = n("bnxy"),
      b = n("rvFo"),
      I = n("fEwQ"),
      S = n("GEsy"),
      k = n("aPIw"),
      M = n("WSqI"),
      x = n("eKpk"),
      _ = n("L2Eu"),
      w = n("nIa3"),
      A = n("JQtI"),
      L = n("btvb"),
      T = n("r6TF"),
      C = n("d6Ff"),
      E = n("CoqP")
    function P(e) {
      return (0, r.Pd)(e) || e === s.l02
    }
    var R = n("YWcr")
    let N = (0, a.T1)(f.u, (e) => (0, I.o)(1)),
      O = {
        sections: [
          {
            id: "files-and-chats",
            title: (0, o.zR)({ id: "composer.atMentionList.filesAndChats", defaultMessage: "Files and chats" }),
            items: [],
            emptyState: (0, o.zR)({
              id: "composer.atMentionList.filesAndChats.emptyQuery",
              defaultMessage: "Type to search files or chats",
            }),
            isLoading: !1,
          },
        ],
      },
      U = { sections: [] }
    function q(e) {
      let t,
        n,
        I,
        q = (0, l.c)(8),
        { excludedThreadReferences: V, hostId: G, query: Q, roots: J, searchTitlesOnly: B } = e,
        Z = void 0 !== B && B,
        Y = (0, a.gh)(f.u),
        X = (0, a.Ul)(d.rb),
        ee = (0, S.o)(Q, 100),
        et = Q.trim(),
        en = ee.trim(),
        el = en !== et,
        ei = !Z && (null == J || el) ? null : en,
        { remoteConnections: ea, enabledRemoteHostIdSet: es } = (0, g.mw)(),
        er = (0, c.g)(ea),
        eo = [...new Set([G, h.fI, ...(er?.map(W) ?? [])])],
        eu = new Set([G, h.fI, ...es]),
        { data: ec } = (0, p.Q)(s.Q2Y.PROJECTLESS_THREAD_IDS),
        { data: ed } = (0, p.Q)(s.Q2Y.THREAD_WORKSPACE_ROOT_HINTS),
        { data: ep, isFetching: em } = (0, i.I)({
          queryKey: [Z ? "page-thread-title-search" : "composer-thread-search", eo, X, ei],
          queryFn: async (e) => {
            let t = await Promise.allSettled(
              eo.flatMap((t) => {
                let n = X.includes(t)
                return (n && !Z ? [!1, !0] : [Z]).map((l) => {
                  let i = {
                    excludedSources: r.d$,
                    query: en,
                    includeAttachedThreads: n,
                    searchTitlesOnly: l,
                    cursor: null,
                    limit: 50,
                  }
                  return l
                    ? (0, u.V)(Y, t).searchThreads(i)
                    : Y.get(N, t)(() => (0, u.V)(Y, t).searchThreads(i), e.signal)
                })
              }),
            )
            return { results: t.flatMap(F), hasFailures: t.some(K) }
          },
          enabled: null != J && !!ei,
          refetchInterval: D,
          staleTime: b.D.THIRTY_SECONDS,
        }),
        { data: eg, isFetching: ef } = (0, i.I)({
          queryKey: ["composer-known-threads", [...eu], eo, et],
          queryFn: (e) => {
            let { signal: t } = e
            return (0, s._qC)(
              (async function (e, t, n) {
                let l = [],
                  i = new Set(),
                  a = [...t],
                  r = await Promise.all(
                    a.map(async (t) => {
                      let l = { stack: [], error: void 0, hasError: !1 }
                      try {
                        if (!n.has(t)) return null
                        let i = (0, k._)(l, (0, u.V)(e, t).getCachedThreadSearchSnapshot(), !1)
                        return await i
                      } catch (e) {
                        ;((l.error = e), (l.hasError = !0))
                      } finally {
                        ;(0, M._)(l)
                      }
                    }),
                  ),
                  o = e.get(y.kv) ? e.get(y.zS) : null,
                  c =
                    null == o
                      ? []
                      : Array.from((0, y.uX)(o)).filter((e) => "chatgpt" !== e.sourceKind && t.has(e.hostId)),
                  { automationDisplayNames: d } = e.get(L.P),
                  p = e.get(T.Oo)
                for (let [e, t] of a.entries()) {
                  let n = r[e],
                    a = new Map(n?.conversations.map((e) => [e.summary.conversationId, e]))
                  for (let e of [...(n?.suppressedIds ?? []), ...(t === h.fI ? p : [])]) i.add((0, y.tJ)(t, e))
                  let u = new Map(n?.summaries.map((e) => [e.conversationId, e]))
                  for (let e of new Set([
                    ...c.filter((e) => e.hostId === t).map((e) => (0, s.JXB)(e.threadId)),
                    ...(n?.recentIds ?? []),
                    ...u.keys(),
                  ])) {
                    let n = a.get(e),
                      s = n?.summary,
                      r = u.get(e),
                      c = s ?? r,
                      p = c?.source,
                      m = (0, y.tJ)(t, e),
                      g = o?.members.has(m) ? o.read(m) : void 0,
                      f = g?.sourceKind === "chatgpt" ? null : g
                    if (
                      i.has(m) ||
                      n?.ephemeral === !0 ||
                      (null != c && (0, x.I3)(c)) ||
                      (null != p && "object" == typeof p && "subAgent" in p) ||
                      P(s?.threadSource) ||
                      P(r?.threadSource) ||
                      P(f?.threadSource)
                    ) {
                      i.add(m)
                      continue
                    }
                    if (n?.sideConversation) continue
                    let v =
                        null != f && (0, E.bT)({ catalogEntry: f, summary: r, liveTitle: s?.title ?? null })
                          ? { title: f.displayTitle, cwd: f.cwd, recencyAt: 1e3 * f.sourceRecencyAt }
                          : r,
                      b = v?.title,
                      I = (function (e, t) {
                        if (null == t) return null
                        if (void 0 !== t.fallbackSearchTitle) return t.fallbackSearchTitle
                        let { summary: n } = t
                        return "durable" === (0, w.d)(e, n.mode) && (0, A.N)(n.threadStartKind, n.threadSource)
                          ? null
                          : (0, _.x1)(t.titleInput ?? void 0)
                      })(t, n),
                      S =
                        null == s || (0, E.JL)(s.title, b)
                          ? null
                          : (0, _.Lm)({ id: e, title: s.title, fallbackSearchTitle: I, turns: null }),
                      k = S ?? b ?? ((t === h.fI && d.get(e)?.trim()) || null),
                      M = null == S || s?.title?.trim() ? k : (I ?? k),
                      L = v?.cwd ?? s?.cwd ?? ""
                    l.push({
                      kind: "local",
                      conversationId: e,
                      threadId: e,
                      hostId: t,
                      threadKey: (0, C.z3)(e),
                      title: k,
                      searchTitle: M ?? (L || e),
                      cwd: L,
                      branch: s?.branch ?? r?.branch ?? f?.gitBranch ?? "",
                      updatedAt: v?.recencyAt ?? r?.updatedAt ?? s?.recencyAt ?? s?.updatedAt ?? 0,
                      searchPreview: null,
                    })
                  }
                }
                return { results: l, excludedKeys: i }
              })(Y, eu, new Set(eo)),
              t,
            )
          },
          enabled: null != J && et.length > 0,
          staleTime: 0,
          gcTime: 0,
        })
      if (null == J) return null
      if (0 === et.length) return O
      let eh = eg?.results ?? [],
        ey = eg?.excludedKeys,
        ev = el || null == eg ? [] : (ep?.results ?? []).filter($),
        eb = new Set(ev.map(z)),
        eI = eh.filter(
          (e) =>
            !eb.has((0, y.tJ)(e.hostId, e.threadId)) ||
            (0, d.N6)({ asyncResults: [], loadedChatSearchResults: [e], limit: 1, query: et }).length > 0,
        ),
        eS = J.map(H).filter(j),
        ek = new Set(ec),
        eM = (0, d.N6)({
          asyncResults: ev,
          loadedChatSearchResults: eI,
          limit: eI.length + ev.length,
          query: et,
        }).filter(
          (e) =>
            "local" === e.kind &&
            eu.has(e.hostId) &&
            !ey?.has((0, y.tJ)(e.hostId, e.threadId)) &&
            !V.some((t) => (t.hostId ?? G) === e.hostId && t.threadId === e.threadId),
        ),
        ex = [],
        e_ = [],
        ew = []
      for (let e of eM) {
        let t = ed?.[e.threadId] ?? e.cwd,
          n = null == t ? "" : (0, v.JH)(t).replace(/\/+$/, "")
        e.hostId === G && eS.some((e) => n === e || n.startsWith(`${e}/`))
          ? ex.push(e)
          : ek.has(e.threadId)
            ? e_.push(e)
            : ew.push(e)
      }
      let eA = [...ex, ...e_, ...ew].map((e) => {
          let t = e.title?.trim() || e.threadId,
            n = ea.find((t) => t.hostId === e.hostId)?.displayName ?? null
          return {
            ariaLabel: null == n ? void 0 : `${t} ${n}`,
            key: `thread:${e.hostId}:${e.threadId}`,
            label: t,
            detail: n,
            searchTerms: (function (e) {
              let t = [e.searchTitle, e.branch, e.cwd]
              if (null == e.searchPreview) return t
              switch (e.searchPreview.kind) {
                case "branchMatch":
                  return [...t, e.searchPreview.branch]
                case "contentMatch":
                  return [...t, e.searchPreview.snippet]
              }
            })(e),
            icon: m.A,
            type: "mention",
            insertMention: (n) => {
              let { composerController: l, mentionState: i } = n
              l.insertAgentMention({ kind: "agent", name: t, displayName: t, path: (0, R.yO)(e.threadId, e.hostId) }, i)
            },
          }
        }),
        eL = el || ef || (em && (!Z || null == ep))
      return 0 !== eA.length || eL
        ? (q[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, o.zR)({ id: "composer.atMentionList.chats", defaultMessage: "Chats" })), (q[0] = t))
            : (t = q[0]),
          q[1] !== eA.length
            ? ((n =
                0 === eA.length
                  ? (0, o.zR)({ id: "composer.atMentionList.chats.loading", defaultMessage: "Searching chats\u2026" })
                  : null),
              (q[1] = eA.length),
              (q[2] = n))
            : (n = q[2]),
          q[3] !== eL || q[4] !== eA || q[5] !== t || q[6] !== n
            ? ((I = { sections: [{ id: "threads", title: t, items: eA, emptyState: n, isLoading: eL }] }),
              (q[3] = eL),
              (q[4] = eA),
              (q[5] = t),
              (q[6] = n),
              (q[7] = I))
            : (I = q[7]),
          I)
        : U
    }
    function j(e) {
      return e.length > 0
    }
    function H(e) {
      return (0, v.JH)(e).replace(/\/+$/, "")
    }
    function z(e) {
      return (0, y.tJ)(e.hostId, e.threadId)
    }
    function $(e) {
      return e.threadSource !== s.l02
    }
    function D(e) {
      return e.state.data?.hasFailures === !0 && 1e3
    }
    function K(e) {
      return "rejected" === e.status
    }
    function F(e) {
      return "fulfilled" === e.status ? e.value.data : []
    }
    function W(e) {
      return e.hostId
    }
  },
  tUV2(e, t, n) {
    n.d(t, { G: () => P, x: () => C })
    var l = n("niyd"),
      i = n("kjzf"),
      a = n("KUdL"),
      s = n.n(a),
      r = n("fo2r"),
      o = n("AApV"),
      u = n("iiZm"),
      c = n("y0HZ"),
      d = n("XnTj"),
      p = n("DD2M"),
      m = n("Dgwo"),
      g = n("l00C"),
      f = n("bBSc"),
      h = n("OWtl"),
      y = n("WFY2")
    class v {
      sendRequest
      sessionSupport = "unknown"
      updatedCallbacks = []
      completedCallbacks = []
      constructor(e) {
        this.sendRequest = e
      }
      async createSession(e) {
        let t = (0, p.A)()
        if ("unsupported" !== this.sessionSupport)
          try {
            ;(await this.sendRequest("fuzzyFileSearch/sessionStart", { sessionId: t, roots: e.roots }),
              (this.sessionSupport = "supported"))
          } catch (e) {
            if ((0, d.Rg)(e, "fuzzyFileSearch/sessionStart")) this.sessionSupport = "unsupported"
            else throw e
          }
        let n = !1,
          l = 0,
          i =
            null == e.onUpdated
              ? () => {}
              : this.addUpdatedCallback((n) => {
                  n.sessionId === t && e.onUpdated?.(n)
                }),
          a =
            null == e.onCompleted
              ? () => {}
              : this.addCompletedCallback((n) => {
                  n.sessionId === t && e.onCompleted?.(n)
                })
        return {
          update: async (i) => {
            if (n) return
            let a = ++l
            await this.updateQuery({ sessionId: t, query: i, roots: e.roots, isCurrent: () => !n && a === l })
          },
          stop: async () => {
            n || ((n = !0), i(), a(), await this.stopSession({ sessionId: t }))
          },
        }
      }
      onSessionUpdated(e) {
        for (let t of Array.from(this.updatedCallbacks)) t(e)
      }
      onSessionCompleted(e) {
        for (let t of Array.from(this.completedCallbacks)) t(e)
      }
      async updateQuery(e) {
        if ("supported" === this.sessionSupport)
          try {
            await this.sendRequest("fuzzyFileSearch/sessionUpdate", { sessionId: e.sessionId, query: e.query })
            return
          } catch (n) {
            var t
            if (!(
              "object" == typeof (t = n) &&
              null != t &&
              "message" in t &&
              "string" == typeof t.message &&
              t.message.toLowerCase().includes("fuzzy file search session not found")
            ))
              throw n
            ;(await this.sendRequest("fuzzyFileSearch/sessionStart", { sessionId: e.sessionId, roots: e.roots }),
              await this.sendRequest("fuzzyFileSearch/sessionUpdate", { sessionId: e.sessionId, query: e.query }))
            return
          }
        let n = await this.sendRequest("fuzzyFileSearch", {
          query: e.query,
          roots: e.roots,
          cancellationToken: "vscode-fuzzy-file-search",
        })
        e.isCurrent() &&
          (this.onSessionUpdated({ sessionId: e.sessionId, query: e.query, files: n.files }),
          this.onSessionCompleted({ sessionId: e.sessionId }))
      }
      addUpdatedCallback(e) {
        return (
          this.updatedCallbacks.push(e),
          () => {
            this.updatedCallbacks = this.updatedCallbacks.filter((t) => t !== e)
          }
        )
      }
      addCompletedCallback(e) {
        return (
          this.completedCallbacks.push(e),
          () => {
            this.completedCallbacks = this.completedCallbacks.filter((t) => t !== e)
          }
        )
      }
      async stopSession(e) {
        if ("unsupported" !== this.sessionSupport)
          try {
            await this.sendRequest("fuzzyFileSearch/sessionStop", { sessionId: e.sessionId })
          } catch (e) {
            ;(0, d.Rg)(e, "fuzzyFileSearch/sessionStop")
              ? (this.sessionSupport = "unsupported")
              : y.v.warning("Failed to close fuzzy file search session", { safe: {}, sensitive: { error: e } })
          }
      }
    }
    let b = (0, r.T1)(h.u, (e, { externalSignal: t, get: n, scope: l }) => {
      let i = () => new v((t, n) => (0, m.V)(l, e).sendRequest(t, n)),
        a = n(g.u$, e),
        s = i()
      return {
        controller$: t(
          () => s,
          ({ get: t, set: n }) => {
            let r = t(g.u$, e)
            ;(r !== a && ((a = r), (s = i())), n(s))
            let o = s
            return (0, f.j)(
              l,
              e,
              (e, t, n) =>
                e.rpc.subscribe({
                  type: "notification",
                  key: { hostId: t },
                  methods: ["fuzzyFileSearch/sessionUpdated", "fuzzyFileSearch/sessionCompleted"],
                  listener: n,
                }),
              (e) => {
                "fuzzyFileSearch/sessionUpdated" === e.method
                  ? o.onSessionUpdated(e.params)
                  : o.onSessionCompleted(e.params)
              },
              () => {},
            )
          },
        ),
      }
    })
    var I = n("wwME"),
      S = n("bnxy"),
      k = n("dbK8"),
      M = n("rtYD"),
      x = n("GaA7")
    n("G5p6")
    var _ = n("gTKF")
    let w = { availability: "hidden" },
      A = { availability: "disconnected" },
      L = (0, r.i1)(h.u, ({ conversationId: e, hostId: t, roots: n }, { get: l }) => {
        let i = (0, k.C)(t)
        if (!i || null == x.appServices.hostedThreadFiles)
          return (i && "local" === t) || !n?.length ? w : { availability: "available", roots: n }
        let a = l(_.threadExecutorTargetByThread$, null == e ? null : { kind: "app-server", conversationId: e })
        if (null == a || !(0, k.C)(a.hostId)) return "local" === t ? w : A
        let { environmentId: s, cwd: r } = a,
          o = l(M.E, { environmentId: s, cwd: r, threadId: e ?? void 0 })
        return o.isSuccess && null == o.data
          ? A
          : {
              availability: "available",
              environmentId: s,
              executorAccess: a.executorAccess,
              roots: null == o.data ? void 0 : [o.data],
              isLoading: o.isFetching,
              error: o.error,
            }
      }),
      T = new Set([
        ".git",
        ".hg",
        ".next",
        ".pnpm-store",
        ".svn",
        ".turbo",
        ".yarn",
        "build",
        "coverage",
        "dist",
        "node_modules",
      ])
    function C(e) {
      let t,
        n,
        i,
        a,
        s = (0, l.c)(20),
        { conversationId: o, hostId: u, includeDirectories: d, query: p, retainMatches: m, roots: g } = e,
        f = void 0 === o ? null : o,
        h = void 0 !== d && d
      s[0] !== f || s[1] !== u || s[2] !== g
        ? ((t = { conversationId: f, hostId: u, roots: g }), (s[0] = f), (s[1] = u), (s[2] = g), (s[3] = t))
        : (t = s[3])
      let y = (0, r._U)(L, t),
        { environmentId: v, roots: b } = y,
        { platform: S } = (0, I.V)(),
        k = null == v && "windows" === S,
        M = p.trim(),
        x = E(u, null == v && M.length > 0 ? b : void 0, p)
      s[4] !== v || s[5] !== p || s[6] !== b || s[7] !== y.executorAccess
        ? ((n =
            null != v && null != b ? { environmentId: v, roots: b, query: p, executorAccess: y.executorAccess } : null),
          (s[4] = v),
          (s[5] = p),
          (s[6] = b),
          (s[7] = y.executorAccess),
          (s[8] = n))
        : (n = s[8])
      let { data: _, isFetching: w, error: A } = (0, r._U)(c.Ut, n),
        T = null == v ? x.response : _,
        C = M ? T?.files : null,
        R = null != v || (void 0 !== m && m) ? p : (x.response?.query ?? p)
      e: {
        let e
        if (null == C || null == b) {
          i = null
          break e
        }
        ;(s[9] !== R || s[10] !== h || s[11] !== k || s[12] !== b || s[13] !== C
          ? ((e = P({ files: C, includeDirectories: h, isWindowsHost: k, query: R, roots: b })),
            (s[9] = R),
            (s[10] = h),
            (s[11] = k),
            (s[12] = b),
            (s[13] = C),
            (s[14] = e))
          : (e = s[14]),
          (i = e))
      }
      let N = i,
        O = null == v ? x.isLoading : y.isLoading || w,
        U = null == v ? x.error : (y.error ?? A)
      return (
        s[15] !== N || s[16] !== O || s[17] !== U || s[18] !== y.availability
          ? ((a = { availability: y.availability, files: N, isLoading: O, error: U }),
            (s[15] = N),
            (s[16] = O),
            (s[17] = U),
            (s[18] = y.availability),
            (s[19] = a))
          : (a = s[19]),
        a
      )
    }
    let E = (e, t, n) => {
      let a,
        s,
        u,
        c,
        d,
        p,
        m,
        g,
        f,
        h = (0, l.c)(28),
        { controller$: v } = (0, r.uO)(b, e),
        I = (0, r.Ul)(v),
        [k, M] = (0, o.useState)(null),
        [x, _] = (0, o.useState)(!1),
        [w, A] = (0, o.useState)(null),
        L = (0, o.useRef)(null)
      h[0] !== n || h[1] !== t
        ? ((a = t?.length ? (0, S.yy)(n, t[0]) : ""), (h[0] = n), (h[1] = t), (h[2] = a))
        : (a = h[2])
      let T = a
      h[3] !== e || h[4] !== t ? ((s = JSON.stringify([e, t])), (h[3] = e), (h[4] = t), (h[5] = s)) : (s = h[5])
      let C = s
      h[6] !== T ? ((u = () => T), (h[6] = T), (h[7] = u)) : (u = h[7])
      let E = (0, o.useEffectEvent)(u)
      h[8] !== I || h[9] !== E || h[10] !== t || h[11] !== C
        ? ((c = () => {
            if (!t?.length || null != L.current) return L.current
            let e = I.createSession({
              roots: t,
              onUpdated: (t) => {
                let { query: n, files: l } = t
                L.current === e && E() === n && M((e) => (0, i.BH)(e, { query: n, files: l, rootsKey: C }))
              },
              onCompleted: () => {
                L.current === e && _(!1)
              },
            }).catch((t) => {
              throw (L.current === e && (L.current = null), t)
            })
            return ((L.current = e), e)
          }),
          (h[8] = I),
          (h[9] = E),
          (h[10] = t),
          (h[11] = C),
          (h[12] = c))
        : (c = h[12])
      let P = (0, o.useEffectEvent)(c)
      ;(h[13] === Symbol.for("react.memo_cache_sentinel")
        ? ((d = () => (
            M(null),
            _(!1),
            () => {
              let e = L.current
              ;((L.current = null), e?.then(R).catch(N))
            }
          )),
          (h[13] = d))
        : (d = h[13]),
        h[14] !== I || h[15] !== C ? ((p = [I, C]), (h[14] = I), (h[15] = C), (h[16] = p)) : (p = h[16]),
        (0, o.useEffect)(d, p),
        h[17] !== P || h[18] !== T
          ? ((m = () => {
              let e = !1
              return (
                (async () => {
                  if ((A(null), 0 === T.length)) {
                    ;(M(null), _(!1))
                    return
                  }
                  try {
                    if ((_(!0), null == L.current && (await Promise.resolve(), e))) return
                    let t = await P()
                    if (e || null == t) return
                    await t.update(T)
                  } catch (t) {
                    e ||
                      (y.v.error("Error fetching fuzzy file search", { safe: {}, sensitive: { error: t } }),
                      M(null),
                      A(t instanceof Error ? t : Error("File search failed")),
                      _(!1))
                  }
                })(),
                () => {
                  e = !0
                }
              )
            }),
            (h[17] = P),
            (h[18] = T),
            (h[19] = m))
          : (m = h[19]),
        h[20] !== I || h[21] !== T || h[22] !== C
          ? ((g = [I, T, C]), (h[20] = I), (h[21] = T), (h[22] = C), (h[23] = g))
          : (g = h[23]),
        (0, o.useEffect)(m, g))
      let O = k?.rootsKey === C ? k : null
      return (
        h[24] !== w || h[25] !== x || h[26] !== O
          ? ((f = { response: O, isLoading: x, error: w }), (h[24] = w), (h[25] = x), (h[26] = O), (h[27] = f))
          : (f = h[27]),
        f
      )
    }
    function P({ files: e, includeDirectories: t, isWindowsHost: n, query: l, rankByRelevance: i = !0, roots: a }) {
      return (function (e, t, n) {
        let l = t.trim()
        if (0 === l.length) return e
        let i = (0, u.WE)(l),
          a = e.map((e) => ({ file: e, score: i(e.label) })).filter((e) => e.score > 0 || i(e.file.path) > 0)
        return (
          n &&
            (a = s()(a, [(e) => "file" !== e.file.matchType || 0 === e.score, (e) => -e.score, (e) => e.file.label])),
          a.map((e) => e.file)
        )
      })(
        e
          .filter(
            (e) =>
              ("file" === e.match_type || (t && "directory" === e.match_type)) &&
              !e.path.split((0, S.ZQ)(e.root) ? "/" : /[\\/]+/).some((e) => T.has(e)),
          )
          .map((e) =>
            (function ({ file_name: e, match_type: t, path: n, root: l }, i, a) {
              let { displayPath: s, fsPath: r } = (0, S._v)({
                  root: l,
                  relativePath: n,
                  includeWorkspaceRootLabel: i,
                  isWindowsHost: a,
                }),
                o = s.lastIndexOf("/")
              return {
                label: e,
                matchType: t,
                path: i ? r : s,
                relativePathWithoutFileName: s.substring(0, o),
                fsPath: r,
              }
            })(e, a.length > 1, n),
          ),
        l,
        i,
      )
    }
    function R(e) {
      return e.stop()
    }
    function N(e) {
      y.v.warning("Failed to close fuzzy file search session", { safe: {}, sensitive: { error: e } })
    }
  },
  qfej(e, t, n) {
    n.d(t, { e6: () => v, Zb: () => y, Lo: () => b })
    var l = n("CjTC"),
      i = n("AApV"),
      a = n("H5Qk"),
      s = n("KJ1J"),
      r = n("nRNm"),
      o = n("YWcr"),
      u = n("iiZm"),
      c = n("FvYa"),
      d = n("UxN3"),
      p = n("SGwI"),
      m = n("gR6t"),
      g = n("axh8"),
      f = n("zUz7"),
      h = n("N0Xk")
    function y({ hiddenTopLevelServers: e = [], pluginAppIds: t, plugins: n = [], sections: i, query: s, servers: r }) {
      let c = new Set(i.filter((e) => "plugins" === e.id).flatMap((e) => e.items.map((e) => e.key))),
        d = new Map(),
        p = r.filter((l) => {
          let i = I(l, n, t),
            a =
              null == i
                ? void 0
                : [
                    `plugin:${(0, o.GL)(i).path}`,
                    null == l.connectorId ? null : `app:${(0, o.nw)(l.connectorId)}`,
                  ].find((e) => null != e && c.has(e))
          if (null == i || null == a) return !e.includes(l)
          let s = d.get(a)
          return (null == s ? d.set(a, { plugin: i, servers: [l] }) : ((s.plugin = i), s.servers.push(l)), !1)
        }),
        m = i.map((e) =>
          "plugins" !== e.id
            ? e
            : {
                ...e,
                items: e.items.map((e) => {
                  if ("mention" !== e.type) return e
                  let t = d.get(e.key),
                    n = t?.servers[0]
                  if (null == t || null == n) return e
                  let { plugin: i, servers: a } = t
                  return {
                    ...e,
                    submenu: {
                      analyticsIdentity: { pluginId: (0, l.p)(i.plugin) },
                      iconSmall: (0, o.kI)(i),
                      kind: "mcp-extension",
                      mentionProviders: a.map(({ mentionSearchTool: e, server: t }) => ({
                        mentionSearchTool: e,
                        server: t,
                      })),
                      mentionSearchTool: n.mentionSearchTool,
                      searchHint: n.searchHint,
                      server: n.server,
                      title: e.label,
                    },
                  }
                }),
              },
        ),
        g = (function ({ plugins: e, pluginAppIds: t, query: n, servers: l }) {
          let i = n.trim().length > 0
          return l
            .flatMap((l) => {
              let a = Math.max((0, u.gr)(l.title, n), (0, u.gr)(l.detail, n))
              if (i && 0 === a) return []
              let s = I(l, e, t),
                r = {
                  analyticsIdentity: { ...l.identity, connectorId: l.connectorId ?? void 0 },
                  iconSmall: null == s ? void 0 : (0, o.kI)(s),
                  kind: "mcp-extension",
                  mentionSearchTool: l.mentionSearchTool,
                  server: l.server,
                  title: l.title,
                }
              return [
                {
                  item: {
                    detail: l.detail,
                    iconElement: S(r.iconSmall, l),
                    key: M(l),
                    label: l.title,
                    searchTerms: [l.detail],
                    submenu: r,
                    type: "submenu",
                  },
                  score: a,
                },
              ]
            })
            .sort(k)
        })({ plugins: n, pluginAppIds: t, query: s, servers: p })
      return 0 === g.length
        ? m
        : [
            {
              id: "mcp-servers",
              title: (0, a.zR)({ id: "composer.atMentionList.mcpServers", defaultMessage: "MCP servers" }),
              items: g.map(({ item: e }) => e),
              emptyState: null,
              isLoading: !1,
            },
            ...m,
          ]
    }
    function v({ isLoading: e, mentionSource: t, query: n = "", results: l, servers: s }) {
      let o = new Map(l?.map((e) => [M(e), e.items])),
        c = s.some(({ preload: e }) => e) ? 6 : 1 / 0,
        m = []
      for (let e of s) {
        let l = c - m.length
        if (0 === l) break
        let a = o.get(M(e))
        if (null == a) continue
        let { mentionSearchTool: s, server: g } = e
        for (let o of (function ({
          resourceTarget: e,
          iconSmall: t,
          items: n,
          mentionSearchTool: l,
          preloaded: a,
          providerIcon: s,
          query: o,
          server: c,
        }) {
          let m = a && o.trim() ? (0, u.WE)(o) : void 0
          return n.map((n, u) => {
            let g = "resource_link" === n.type ? (n.title ?? n.name) : n.title,
              y = m?.(g) === 0 ? n.searchTerms?.find((e) => m(e) > 0) : void 0,
              v = a ? (0, i.createElement)(r._, { text: g, query: o }) : void 0,
              b = null == y ? void 0 : (0, i.createElement)(r._, { text: y, query: o })
            switch (n.type) {
              case "resource":
              case "resource_link": {
                let r = "resource_link" === n.type ? n.uri : n.resourceUri,
                  o = (0, f.p)(n),
                  m = (function (e) {
                    let t = (function (e) {
                        try {
                          return new URL(e).searchParams
                        } catch {
                          return
                        }
                      })("resource_link" === e.type ? e.uri : e.resourceUri),
                      n =
                        ("resource_link" === e.type ? e.name : void 0) ??
                        t?.get("file_name") ??
                        t?.get("filename") ??
                        void 0,
                      l =
                        ("resource_link" === e.type ? e.mimeType : void 0) ??
                        t?.get("mime_type") ??
                        t?.get("mimeType") ??
                        void 0,
                      i = (0, p.re)(n ?? e.title, l)
                    if ("file" !== i || null != n || null != l) return p.Ug[i]
                  })(n)
                return {
                  detail: y ?? ("resource_link" === n.type ? n.description : n.subtitle) ?? null,
                  labelElement: v,
                  detailElement: b,
                  searchTerms: a ? n.searchTerms : void 0,
                  iconElement:
                    null == o
                      ? s
                      : (0, i.createElement)(h.X, {
                          className: "icon-leading shrink-0",
                          icon: o,
                          fallback: (0, i.createElement)(d.b5, { icon: m ?? p.Ug.file }),
                        }),
                  type: "mention",
                  insertMention: ({ composerController: n, mentionState: l }) => {
                    n.insertResourceMentionFromAtMention(
                      { iconSmall: t, resourceUri: r, server: c, connectorId: e?.connectorId, linkId: e?.linkId },
                      g,
                      l,
                    )
                  },
                  key: a
                    ? JSON.stringify(["mcp-extension-resource", c, l, r])
                    : `mcp-extension-resource:${c}:${l}:${r}:${u}`,
                  label: g,
                }
              }
              case "completion":
                return {
                  detail: y ?? n.detail ?? null,
                  labelElement: v,
                  detailElement: b,
                  searchTerms: a ? n.searchTerms : void 0,
                  insertText: n.insertText,
                  key: a
                    ? JSON.stringify(["mcp-extension-completion", c, l, n.title, n.insertText])
                    : `mcp-extension-completion:${c}:${l}:${u}`,
                  label: n.title,
                  type: "text-completion",
                }
            }
          })
        })({
          iconSmall: t.iconSmall || e.icon?.logoUrl || e.icon?.logoDarkUrl || "",
          items: e.preload
            ? (function (e, t, n) {
                let l = t.trim().toLowerCase()
                if (0 === l.length) return e.slice(0, n)
                let i = (0, u.WE)(t),
                  a = [],
                  s = [],
                  r = []
                for (let t of e) {
                  let e = ["resource_link" === t.type ? (t.title ?? t.name) : t.title, ...(t.searchTerms ?? [])]
                  if (e.some((e) => e.toLowerCase() === l)) {
                    if ((a.push(t), a.length === n)) break
                  } else
                    a.length + s.length < n && e.some((e) => e.toLowerCase().startsWith(l))
                      ? s.push(t)
                      : a.length + s.length + r.length < n && e.some((e) => i(e) > 0) && r.push(t)
                }
                return [...a, ...s, ...r].slice(0, n)
              })(a, n, l)
            : a.slice(0, l),
          preloaded: e.preload,
          providerIcon: S(t.iconSmall, e),
          query: n,
          resourceTarget: e.resourceTarget,
          mentionSearchTool: s,
          server: g,
        }))
          m.push({ ...o, mcpExtensionResultIdentity: { ...e.identity, connectorId: e.connectorId ?? void 0 } })
      }
      return 0 !== m.length || e
        ? [
            {
              id: M(t),
              title: t.title,
              titleValues: { scope: t.title },
              items: m,
              emptyState:
                e && 0 === m.length
                  ? (0, a.zR)({ id: "composer.atMentionList.mcpServersLoading", defaultMessage: "Loading\u2026" })
                  : null,
              isLoading: e,
              showTitle: !1,
            },
          ]
        : []
    }
    function b(e) {
      return e?.kind === "mcp-extension"
    }
    function I(e, t, n) {
      return t.find(({ canonicalAppId: t, appIds: i, plugin: a }) => {
        let r = (0, l.p)(a)
        return null != e.hosted && e.identity?.pluginId != null && null != r
          ? r === e.identity.pluginId
          : null != e.pluginId
            ? a.id === e.pluginId
            : (0, s.fI)(e.server)
              ? null != e.connectorId &&
                (t === e.connectorId ||
                  i?.includes(e.connectorId) === !0 ||
                  n?.get(a.id)?.includes(e.connectorId) === !0)
              : void 0 === e.pluginId && e.server === a.name
      })
    }
    function S(e, t) {
      if (e) {
        let { url: t, useCurrentColorMask: n } = (0, g.Oe)({ iconSmall: e })
        return (0, i.createElement)(c.R, {
          className: "icon-xs",
          alt: "",
          logoUrl: t,
          monochrome: n,
          fallback: (0, i.createElement)(m.A, { className: "icon-xs" }),
        })
      }
      return (0, i.createElement)(h.X, { icon: t.icon, fallback: (0, i.createElement)(m.A, { className: "icon-xs" }) })
    }
    function k(e, t) {
      return t.score - e.score || e.item.label.localeCompare(t.item.label)
    }
    function M({ mentionSearchTool: e, server: t }) {
      return `mcp-extension:${t}:${e}`
    }
  },
  muCt(e, t, n) {
    var l = n("kkOV")
    n.d(
      t,
      {},
      {
        N: function (e) {
          return l.h.some((t) => t === e)
        },
        w: function (e, t, n) {
          return e?.[t]?.includes(n) === !0
        },
      },
    )
  },
  Rw2H(e, t, n) {
    var l = n("alUj"),
      i = n("niyd"),
      a = n("i5ac"),
      s = n.n(a),
      r = n("fo2r"),
      o = n("G4E3"),
      u = n("VsZQ"),
      c = n("H5Qk"),
      d = n("SPnB"),
      p = n("iiZm"),
      m = n("bVeK"),
      g = n("OWtl"),
      f = n("muCt"),
      h = n("rpnz"),
      y = n("e1xH"),
      v = n("Msxw"),
      b = n("ELpK"),
      I = n("di3x"),
      S = n("hlkZ"),
      k = n("r3cu"),
      M = n("kTTh")
    function x(e) {
      return { pageId: e.root_page_id, space: e, title: e.name.trim() || e.id, detail: null }
    }
    function _(e) {
      return null == e.deleted_at
    }
    function w() {}
    function A(e) {
      return e.root_page_id
    }
    function L({
      defaultIconName: e,
      detail: t,
      documentType: n,
      namespace: i,
      symbol: a,
      pageId: s,
      space: r,
      title: u,
    }) {
      let c = (0, o.$j)({ kind: "page", id: s }),
        d = null == r ? void 0 : (0, l.jsx)(I.O, { spaceId: r.id, size: "leading" })
      return {
        key: c,
        pageReferenceKind: null == r ? "page" : "space",
        ariaLabel: [u, t].filter((e) => null != e).join(" "),
        label: null == r ? (0, M.w)(u, void 0, void 0, a).title : u,
        labelElement:
          null != r
            ? void 0
            : (0, l.jsx)(k.s, {
                pageId: s,
                defaultIconName: e,
                documentType: n,
                namespace: i,
                symbol: a,
                title: u,
                children: ({ title: e }) => e,
              }),
        detail: t,
        searchTerms: null == t ? [u] : [u, t],
        iconElement:
          d ??
          (0, l.jsx)(k.s, {
            pageId: s,
            defaultIconName: e,
            documentType: n,
            namespace: i,
            symbol: a,
            title: u,
            children: ({ icon: e }) => e,
          }),
        type: "mention",
        insertMention: ({ composerController: e, mentionState: t }) => {
          e.insertPageReferenceMention({ path: c, spaceId: r?.id, title: u }, t)
        },
      }
    }
    function T(e, t, n) {
      let l = t.trim()
      if (0 === l.length) return e.slice(0, n).map(L)
      let i = (0, p.WE)(l)
      return e
        .map((e, t) => ({
          item: e,
          index: t,
          score: Math.max(i((0, M.O)(e.title).title), i(e.title), null == e.detail ? 0 : i(e.detail)),
        }))
        .filter((e) => e.score > 0)
        .sort((e, t) => t.score - e.score || e.index - t.index)
        .slice(0, 20)
        .map(({ item: e }) => L(e))
    }
    n.d(
      t,
      {},
      {
        w: function (e) {
          let t,
            n,
            l,
            a,
            o,
            p,
            I,
            k,
            M,
            C,
            E,
            P = (0, i.c)(91),
            {
              enabled: R,
              query: N,
              expanded: O,
              category: U,
              includePageReferences: q,
              searchQuery: j,
              artifactCapabilities: H,
            } = e,
            z = void 0 !== O && O,
            $ = void 0 === j ? N : j,
            D = (0, r.gh)(g.u),
            K = (0, u.A)(),
            F = (0, r.Ul)(y.pagesEnabled$),
            W = (0, r.Ul)(d.chatGptAuthenticatedAccountId$),
            V = !0 === (0, r.Ul)(!!(void 0 === R || R) && !!F && null != W && v.Sc),
            G = V && (void 0 === q || q) && "spaces" !== U
          P[0] !== G ? ((t = { enabled: G }), (P[0] = G), (P[1] = t)) : (t = P[1])
          let { data: Q, isFetching: J, isError: B, refetch: Z } = (0, r.Ul)(S.B9, t),
            Y = (0, r.Ul)(G ? S.o9 : null)
          P[2] !== V ? ((n = { enabled: V }), (P[2] = V), (P[3] = n)) : (n = P[3])
          let { data: X, isLoading: ee, isError: et } = (0, r.Ul)(S.sK, n),
            en = (0, r.Ul)(G ? S.nt : null) ?? Q
          P[4] !== $ ? ((l = $.trim()), (P[4] = $), (P[5] = l)) : (l = P[5])
          let el = l
          P[6] !== G || P[7] !== N ? ((a = G && N.trim().length >= 2), (P[6] = G), (P[7] = N), (P[8] = a)) : (a = P[8])
          let ei = a,
            ea = ei && el.length >= 2
          P[9] !== ea ? ((o = { enabled: ea }), (P[9] = ea), (P[10] = o)) : (o = P[10])
          let { data: es, isFetching: er, isError: eo } = (0, r._U)(b.Q_, el, o)
          if (!V) return null
          P[11] !== N ? ((p = N.trim()), (P[11] = N), (P[12] = p)) : (p = P[12])
          let eu = el === p,
            ec = ee || (ei ? !eu || er : J)
          P[13] !== X?.items || P[14] !== X?.items.map
            ? ((I = new Set(X?.items.map(A))), (P[13] = X?.items), (P[14] = X?.items.map), (P[15] = I))
            : (I = P[15])
          let ed = I
          P[16] !== N ? ((k = N.trim()), (P[16] = N), (P[17] = k)) : (k = P[17])
          let ep = k.length > 0,
            em = z ? 20 : 5
          P[18] !== H
            ? ((M = (e) => null == H || !(0, f.N)(e) || (0, f.w)(H, e, "inspect")), (P[18] = H), (P[19] = M))
            : (M = P[19])
          let eg = M
          if (
            P[20] !== J ||
            P[21] !== eg ||
            P[22] !== ei ||
            P[23] !== B ||
            P[24] !== Y ||
            P[25] !== z ||
            P[26] !== ep ||
            P[27] !== G ||
            P[28] !== em ||
            P[29] !== K ||
            P[30] !== eu ||
            P[31] !== en?.items ||
            P[32] !== N ||
            P[33] !== Z ||
            P[34] !== D ||
            P[35] !== es ||
            P[36] !== ed ||
            P[37] !== X
          ) {
            let e,
              t,
              n = new Map()
            for (let t of (P[39] !== G || P[40] !== en?.items || P[41] !== X
              ? ((e = G && null != X ? (en?.items ?? []) : []),
                (P[39] = G),
                (P[40] = en?.items),
                (P[41] = X),
                (P[42] = e))
              : (e = P[42]),
            e))
              if (
                !(ed.has(t.page_id) || (0, h.sD)(t.page_id)) &&
                !1 !== t.access.can_read &&
                null == t.deleted_at &&
                eg(t.document_type) &&
                (n.set(t.page_id, t), !ep && n.size === em)
              )
                break
            P[43] !== X?.items
              ? ((t = (e) => {
                  var t, n
                  let l
                  return (
                    (t = e),
                    (n = X?.items),
                    (l = n?.find((e) => e.id === t.drive_space_id)),
                    {
                      documentType: t.document_type,
                      namespace: t.namespace,
                      symbol: t.symbol,
                      pageId: t.page_id,
                      title: t.title?.trim() || t.page_id,
                      detail: l?.name ?? (null != t.parent && "title" in t.parent ? t.parent.title : null),
                    }
                  )
                }),
                (P[43] = X?.items),
                (P[44] = t))
              : (t = P[44])
            let l = T(Array.from(n.values(), t), N, em),
              i =
                ei && eu && null != X
                  ? es?.items.flatMap((e) => {
                      let { source_type: t, payload: l, title: i } = e
                      if ("space" !== t || "space_page" !== l.kind || ed.has(l.page_id)) return []
                      let { page_id: a, space_id: s } = l,
                        r = X?.items.find((e) => e.id === s),
                        o = n.get(a),
                        u = l.document_type ?? o?.document_type ?? D.get(S.m4, a)?.document_type
                      return eg(u)
                        ? [
                            L({
                              defaultIconName: l.default_symbol?.value,
                              documentType: u,
                              namespace: o?.namespace,
                              symbol: l.symbol ?? o?.symbol,
                              pageId: a,
                              title: i.trim() || a,
                              detail: r?.name ?? null,
                            }),
                          ]
                        : []
                    })
                  : void 0
            if (
              ((C = s()([...(i ?? []), ...l], "key").slice(0, 20)),
              G && !ep && C.length < 20 && (z || C.length < em) && (Y || B))
            ) {
              let e
              ;(P[45] !== Y || P[46] !== Z || P[47] !== D
                ? ((e = () => {
                    ;(Y ? (0, S.QO)(D) : Z()).catch(w)
                  }),
                  (P[45] = Y),
                  (P[46] = Z),
                  (P[47] = D),
                  (P[48] = e))
                : (e = P[48]),
                C.push({
                  key: "pages-load-more",
                  label: B
                    ? K.formatMessage({ id: "space.list.retryPersonalPages", defaultMessage: "Retry pages" })
                    : K.formatMessage({ id: "space.list.loadMore", defaultMessage: "Load more" }),
                  detail: null,
                  disabled: J,
                  type: "submenu",
                  submenu: { kind: "at-mention-category", category: "pages" },
                  onOpen: e,
                }))
            }
            ;((P[20] = J),
              (P[21] = eg),
              (P[22] = ei),
              (P[23] = B),
              (P[24] = Y),
              (P[25] = z),
              (P[26] = ep),
              (P[27] = G),
              (P[28] = em),
              (P[29] = K),
              (P[30] = eu),
              (P[31] = en?.items),
              (P[32] = N),
              (P[33] = Z),
              (P[34] = D),
              (P[35] = es),
              (P[36] = ed),
              (P[37] = X),
              (P[38] = C))
          } else C = P[38]
          let ef = et || (ei && eu && eo)
          if (
            P[49] !== ee ||
            P[50] !== ei ||
            P[51] !== U ||
            P[52] !== z ||
            P[53] !== ef ||
            P[54] !== ep ||
            P[55] !== G ||
            P[56] !== em ||
            P[57] !== K ||
            P[58] !== ec ||
            P[59] !== C ||
            P[60] !== N ||
            P[61] !== X ||
            P[62] !== et
          ) {
            let e = []
            if (G && (C.length > 0 || ec || ef)) {
              let t,
                n,
                l = null
              if (0 === C.length && !ec && ef) {
                let e
                ;(P[64] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, c.zR)({
                      id: "composer.atMentionList.pagesSearchFailed",
                      defaultMessage: "Couldn\u2019t search Pages",
                    })),
                    (P[64] = e))
                  : (e = P[64]),
                  (l = e))
              }
              P[65] === Symbol.for("react.memo_cache_sentinel")
                ? ((t = (0, c.zR)({ id: "composer.atMentionList.pages", defaultMessage: "Pages" })), (P[65] = t))
                : (t = P[65])
              let i = ei ? "source-ranked" : void 0
              ;(P[66] !== l || P[67] !== ef || P[68] !== ec || P[69] !== C || P[70] !== t || P[71] !== i
                ? ((n = {
                    id: "pages",
                    showTitle: !0,
                    title: t,
                    items: C,
                    queryMatchMode: i,
                    emptyState: l,
                    isError: ef,
                    isLoading: ec,
                  }),
                  (P[66] = l),
                  (P[67] = ef),
                  (P[68] = ec),
                  (P[69] = C),
                  (P[70] = t),
                  (P[71] = i),
                  (P[72] = n))
                : (n = P[72]),
                e.push(n))
            }
            if ("pages" !== U) {
              let t, n
              if (P[73] !== z || P[74] !== ep || P[75] !== em || P[76] !== K || P[77] !== N || P[78] !== X) {
                let e
                ;((n = K.formatMessage({ id: "composer.atMentionList.spaces", defaultMessage: "Spaces" })),
                  P[81] !== X?.items ? ((e = X?.items ?? []), (P[81] = X?.items), (P[82] = e)) : (e = P[82]),
                  (t = T(e.filter(_).map(x), N, em)))
                let l = ep && n.toLocaleLowerCase().startsWith(N.trim().toLocaleLowerCase())
                ;(!z &&
                  (l || (!ep && (X?.items.length ?? 0) > em)) &&
                  t.push({
                    key: "spaces-browse",
                    label: n,
                    detail: null,
                    icon: { 16: m.i2, 20: m.hmv },
                    type: "submenu",
                    submenu: { kind: "at-mention-category", category: "spaces" },
                  }),
                  (P[73] = z),
                  (P[74] = ep),
                  (P[75] = em),
                  (P[76] = K),
                  (P[77] = N),
                  (P[78] = X),
                  (P[79] = t),
                  (P[80] = n))
              } else ((t = P[79]), (n = P[80]))
              if (t.length > 0 || ee || et) {
                let l, i
                ;(P[83] !== et
                  ? ((l = et
                      ? (0, c.zR)({
                          id: "composer.atMentionList.spacesLoadFailed",
                          defaultMessage: "Couldn\u2019t load Spaces",
                        })
                      : null),
                    (P[83] = et),
                    (P[84] = l))
                  : (l = P[84]),
                  P[85] !== ee || P[86] !== t || P[87] !== et || P[88] !== n || P[89] !== l
                    ? ((i = {
                        id: "spaces",
                        title: n,
                        showTitle: !0,
                        items: t,
                        isLoading: ee,
                        isError: et,
                        emptyState: l,
                      }),
                      (P[85] = ee),
                      (P[86] = t),
                      (P[87] = et),
                      (P[88] = n),
                      (P[89] = l),
                      (P[90] = i))
                    : (i = P[90]),
                  e.push(i))
              }
            }
            ;((E = { sections: e }),
              (P[49] = ee),
              (P[50] = ei),
              (P[51] = U),
              (P[52] = z),
              (P[53] = ef),
              (P[54] = ep),
              (P[55] = G),
              (P[56] = em),
              (P[57] = K),
              (P[58] = ec),
              (P[59] = C),
              (P[60] = N),
              (P[61] = X),
              (P[62] = et),
              (P[63] = E))
          } else E = P[63]
          return E
        },
      },
    )
  },
  R4kT(e, t, n) {
    var l = n("G5p6")
    n.d(
      t,
      {},
      {
        b: function (e, t) {
          return (0, l.I)(e) && !0 === t
        },
      },
    )
  },
  NnK8(e, t, n) {
    var l = n("fo2r"),
      i = n("hOO0"),
      a = n("IVVU"),
      s = n("OWtl")
    let r = (0, l.un)(s.u, ({ get: e }) => new Set(e(a.Lq).hiddenPluginIds)),
      o = (0, l.un)(s.u, ({ get: e }) => new Set(Array.from(e(r), i.$)))
    n.d(t, {}, { I: r, X: o })
  },
  oXug(e, t, n) {
    var l = n("o6hs"),
      i = n("hOO0"),
      a = n("NnK8")
    let s = ["asdk_app_", "connector_", "plugin_asdk_app_", "plugin_connector_"]
    function r(e) {
      return null != e && (0, i.$)(e.replace(/^plugin_/, "")) === (0, i.$)(l.M1)
    }
    function o(e) {
      return "DISABLED_BY_ADMIN" === e.status || "NOT_AVAILABLE" === e.installation_policy
    }
    n.d(
      t,
      { JN: () => o, RW: () => "connector_bd313622bce5485cb3d0b338715f7108", _t: () => r, dO: () => a.I },
      {
        r: function (e, t, n = !1) {
          return (
            !(
              !t &&
              (n && null != e.canonical_app_id
                ? [e.canonical_app_id, e.connector_id]
                : [e.id, e.connector_id, e.canonical_app_id]
              ).some(r)
            ) &&
            (null != e.connector_id || !s.some((t) => e.id.startsWith(t)))
          )
        },
      },
    )
  },
}
//# sourceMappingURL=923712.0572ee652e.js.map
