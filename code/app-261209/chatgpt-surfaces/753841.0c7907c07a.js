export const __rspack_esm_ids = [753841]
export const __webpack_modules__ = {
  dD8l(e, t, a) {
    var l = a("alUj"),
      i = a("AApV")
    let r = i.createContext(null),
      s = i.createContext(null),
      n = () => {},
      o = i.createContext(n),
      d = i.createContext(null)
    a.d(
      t,
      {},
      {
        Dp: function ({ ui: e, formatMessage: t, logEvent: a, experiments: c, children: u }) {
          let m = i.useMemo(
              () =>
                void 0 === a
                  ? n
                  : (e, t) => {
                      try {
                        a(e, t)
                      } catch {}
                    },
              [a],
            ),
            p = i.useMemo(
              () =>
                void 0 === c
                  ? null
                  : {
                      get(e, t) {
                        let a = c.getLayer(e.layer, t)
                        return void 0 === a ? e.fallback : e.parseOrFallback(a.get(e.name, e.fallback))
                      },
                    },
              [c],
            )
          return (0, l.jsx)(r, {
            value: e,
            children: (0, l.jsx)(s, {
              value: t ?? null,
              children: (0, l.jsx)(o, { value: m, children: (0, l.jsx)(d, { value: p, children: u }) }),
            }),
          })
        },
        O8: function () {
          let e = i.useContext(r)
          if (null === e) throw Error("useHostUI must be used within a TortillaProvider.")
          return e
        },
        oo: function () {
          let e = i.useContext(s)
          if (null === e) throw Error("useFormatMessage requires a TortillaProvider with formatMessage.")
          return e
        },
      },
    )
  },
  I9jM(e, t, a) {
    a.d(t, { xW: () => y, g7: () => f })
    var l = a("alUj"),
      i = a("on57"),
      r = a("AApV"),
      s = a("OuPJ"),
      n = a("dD8l")
    let o = (0, a("H5Qk").YK)({
        resultOpen: {
          id: "artifactTemplate.resultCard.open",
          defaultMessage: "Open {title} template",
          description: "Accessible label for opening a newly created artifact template",
        },
        save: {
          id: "artifactTemplate.result.save",
          defaultMessage: "Save template",
          description: "Button that saves a generated template to the personal skill library",
        },
        saveChanges: {
          id: "artifactTemplate.result.saveChanges",
          defaultMessage: "Save changes",
          description: "Button that saves a generated revision of an existing personal template",
        },
        saving: {
          id: "artifactTemplate.result.saving",
          defaultMessage: "Saving\u2026",
          description: "Progress label while saving a generated template to the personal skill library",
        },
        resultUse: {
          id: "artifactTemplate.resultCard.use",
          defaultMessage: "Use template",
          description: "Button that adds a prompt using a newly created template",
        },
        templateActions: {
          id: "tortilla.gallery.card.menu.aria_label",
          defaultMessage: "More actions for {title}",
          description:
            "Accessible label for a template card's overflow menu button in the shared template gallery dialog. Placeholder {title} is the template's display name.",
        },
        templateType: {
          id: "tortilla.gallery.card.preview.type.label",
          defaultMessage:
            "{type, select, document {Word} presentation {PowerPoint} spreadsheet {Excel} google_docs {Google Docs} google_slides {Google Slides} google_sheets {Google Sheets} site {Sites} imagegen {Image} product_design {Design} email {Email} slack {Slack} other {Template}}",
          description:
            "Short provider or file-type label at the bottom-left of a template preview, shown on touch screens and revealed on hover or focus elsewhere. Also describes the card to screen readers. The type selector is an internal template kind, not a display name. Preserve the official product names Word, PowerPoint, Excel, Google Docs, Google Slides, Google Sheets, and Slack. Image and Design refer to image-generation and product-design templates; Sites refers to website templates.",
        },
        applyTemplate: {
          id: "tortilla.gallery.card.menu.use.label",
          defaultMessage: "Use template",
          description:
            "Overflow-menu action for a template card in the shared template gallery dialog. Uses the selected template through the host application, unlike Edit, which changes the template. Short action label.",
        },
        editTemplate: {
          id: "tortilla.gallery.card.menu.edit.label",
          defaultMessage: "Edit",
          description:
            "Overflow-menu action for a template card in the shared template gallery dialog. Starts the host application's editing flow for the selected existing template, rather than creating a new template. Short action label.",
        },
        shareTemplate: {
          id: "tortilla.gallery.card.menu.share.label",
          defaultMessage: "Share",
          description:
            "Overflow-menu action for a template card in the shared template gallery dialog. Opens the host application's sharing flow for the selected template. Short action label.",
        },
        uninstallTemplate: {
          id: "tortilla.gallery.card.menu.uninstall.label",
          defaultMessage: "Uninstall",
          description:
            "Overflow-menu action for an installed template in the shared template gallery dialog. Removes the installed template from the user's available templates through the host application. Unlike Delete, this does not permanently delete the source template. Short action label.",
        },
        deleteTemplate: {
          id: "tortilla.gallery.menu.delete.label",
          defaultMessage: "Delete",
          description:
            "Destructive action in the shared template gallery overflow menu. The host confirms and permanently deletes the selected template; unlike Uninstall, deletion removes the source template. Short label.",
        },
        activateLabel: {
          id: "tortilla.card.use.aria_label",
          defaultMessage: "Use {title}",
          description:
            "Accessible button label for a shared template card in use mode. Activates the named template in the host app. The title placeholder is the template display name. This label is read by screen readers, not shown as the visual caption.",
        },
        selectLabel: {
          id: "tortilla.card.select.aria_label",
          defaultMessage: "Select {title}",
          description:
            "Accessible button label for a shared template card in a selection picker. Chooses a template without necessarily applying it. The title placeholder is the template display name. The button separately exposes its selected state to screen readers.",
        },
        viewTemplate: {
          id: "tortilla.card.menu.view.label",
          defaultMessage: "View",
          description:
            "Short overflow-menu action on a shared template card in use mode. Opens the host application's preview or details for this template without using or editing it.",
        },
        actionError: {
          id: "tortilla.card.action.error",
          defaultMessage: "That action couldn't be completed. Please try again.",
          description:
            "Safe inline feedback on a shared template card after a host-supplied action rejects. No technical error details are included; the card remains available and never retries automatically.",
        },
      }),
      d = ["use", "edit", "share", "view", "disable", "delete"]
    function c({ template: e, interaction: t, disabled: a, menuOrder: l = d }) {
      let [i, s] = (0, r.useState)("idle"),
        n = (0, r.useRef)(!1),
        o = "use" === t.kind ? t.menu : void 0,
        u = {
          use: "use" === t.kind ? t.onUse : void 0,
          edit: o?.onEdit,
          share: o?.onShare,
          view: o?.onView,
          disable: o?.onDisable,
          delete: o?.onDelete,
        }
      async function m(t) {
        if (!a && !n.current) {
          ;((n.current = !0), s("pending"))
          try {
            ;(await t(e), s("idle"))
          } catch {
            s("error")
          } finally {
            n.current = !1
          }
        }
      }
      let p = { click: () => m("use" === t.kind ? t.onUse : t.onSelect) }
      if (o)
        for (let e of l) {
          let t = u[e]
          t && (p[e] = () => m(t))
        }
      return { model: { isActionPending: "pending" === i, hasActionError: "error" === i }, actions: p }
    }
    let u = {
      use: o.applyTemplate,
      edit: o.editTemplate,
      share: o.shareTemplate,
      view: o.viewTemplate,
      disable: o.uninstallTemplate,
      delete: o.deleteTemplate,
    }
    function m({
      template: e,
      variant: t = "default",
      menuOrder: a,
      modal: i,
      actions: r,
      isActionPending: s,
      onOpenChange: c,
    }) {
      let { Button: p, Dropdown: h, icons: f } = (0, n.O8)(),
        g = (0, n.oo)(),
        b = f.more,
        y = (a ?? d).flatMap((e) => {
          let t = r[e]
          return t ? [{ name: e, action: t }] : []
        })
      return 0 === y.length
        ? null
        : (0, l.jsx)(h.Root, {
            modal: i,
            onOpenChange: c,
            contentClassName: "tortilla-gallery-menu",
            align: "create" === t ? "start" : "end",
            triggerButton: (0, l.jsx)(p, {
              className: "tortilla-gallery-menu-trigger enabled:cursor-pointer",
              type: "button",
              color: "create" === t ? "ghost" : "cardAction",
              size: "create" === t ? "iconCircle" : "cardAction",
              radius: "create" === t ? "full" : "large",
              uniform: !0,
              disabled: s,
              "aria-label": g(o.templateActions, { title: e.name }),
              children: (0, l.jsx)(b, { "aria-hidden": !0, className: "text-tertiary" }),
            }),
            children: y.map(({ name: e, action: t }) =>
              (0, l.jsx)(
                h.Item,
                {
                  disabled: s,
                  textValue: g(u[e]),
                  className: "tortilla-gallery-menu-item",
                  onSelect: () => {
                    t()
                  },
                  children: g(u[e]),
                },
                e,
              ),
            ),
          })
    }
    var p = a("bcIf")
    let h = ["edit", "share", "disable", "delete"]
    function f({ template: e, onOpen: t, primaryAction: a, menu: i, menuModal: r, disabled: s }) {
      let { Button: d, icons: u } = (0, n.O8)(),
        g = (0, n.oo)(),
        { model: b, actions: y } = c({
          template: e,
          interaction: { kind: "use", onUse: a.onSelect, menu: i },
          disabled: s || a.loading,
          menuOrder: h,
        }),
        x = u[e.type],
        v = u.templateCreator,
        w = "use" === a.kind ? o.resultUse : o[a.kind]
      return (0, l.jsxs)("article", {
        className: "tortilla-result my-3 flex w-full flex-col gap-2",
        "aria-label": e.name,
        children: [
          (0, l.jsxs)("div", {
            className:
              "tortilla-result-chip flex w-full items-center gap-3 rounded-xl border border-primary-outline bg-surface p-3",
            children: [
              (0, l.jsxs)(d, {
                unstyled: !0,
                type: "button",
                className: "tortilla-result-open flex min-w-0 flex-1 items-center gap-3 rounded-lg text-start",
                "aria-label": g(o.resultOpen, { title: e.name }),
                onClick: t,
                children: [
                  (0, l.jsxs)("span", {
                    className:
                      "relative flex size-9 shrink-0 items-center justify-center rounded-lg bg-surface-secondary",
                    children: [
                      (0, l.jsx)(x, { className: "size-6", "aria-hidden": !0 }),
                      (0, l.jsx)("span", {
                        className:
                          "absolute -right-0.5 -bottom-0.5 flex size-4 items-center justify-center rounded-sm border border-default bg-surface",
                        children: (0, l.jsx)(v, { "aria-hidden": !0 }),
                      }),
                    ],
                  }),
                  (0, l.jsxs)("span", {
                    className: "min-w-0 flex-1",
                    children: [
                      (0, l.jsx)("span", {
                        className: "block truncate text-base font-medium text-default",
                        children: e.name,
                      }),
                      (0, l.jsx)("span", {
                        className: "block text-sm text-secondary",
                        children: g(p.X.kind, { kind: e.type.replaceAll("-", "_") }),
                      }),
                    ],
                  }),
                ],
              }),
              (0, l.jsx)(m, {
                template: e,
                modal: r,
                menuOrder: h,
                actions: y,
                isActionPending: !!s || !!a.loading || b.isActionPending,
              }),
              (0, l.jsx)(d, {
                type: "button",
                color: "outline",
                size: "dialog",
                disabled: s || a.disabled || a.loading || b.isActionPending,
                loading: a.loading,
                onClick: () => {
                  y.click()
                },
                children: g(a.loading ? o.saving : w),
              }),
            ],
          }),
          b.hasActionError &&
            (0, l.jsx)("span", {
              role: "alert",
              className: "tortilla-result-error text-sm text-(--color-text-danger)",
              children: g(o.actionError),
            }),
        ],
      })
    }
    let g =
        "duration-basic ease-basic group-hover/tile:-translate-y-1 group-data-[menu-open=true]/tile:-translate-y-1 motion-reduce:transition-none",
      b =
        "opacity-0 group-hover/tile:opacity-100 group-focus-within/tile:opacity-100 group-data-[menu-open=true]/tile:opacity-100"
    function y({
      template: e,
      interaction: t,
      variant: a = "default",
      preview: d,
      disabled: u,
      menuOrder: p,
      menuModal: h,
    }) {
      let { model: f, actions: x } = c({ template: e, interaction: t, disabled: u, menuOrder: p }),
        v = "select" === t.kind ? t.selected : void 0,
        w = "default" === a ? `transition-transform ${g}` : "",
        k =
          "default" === a ? `transition-[opacity,transform] ${g}` : "transition-opacity motion-reduce:transition-none",
        j = "default" === a || "create" === a,
        N = "create" === a ? "aspect-7/5" : "aspect-video data-[portrait=true]:aspect-179/204",
        S = "create" === a ? "rounded-3xl" : "rounded-xl",
        T = "default" === a ? "line-clamp-2 break-words whitespace-normal" : "truncate",
        { isActionPending: M } = f,
        { Button: A, Skeleton: C, icons: _ } = (0, n.O8)(),
        E = (0, n.oo)(),
        P = (0, r.useId)(),
        [U, I] = (0, r.useState)(null),
        [D, z] = (0, r.useState)(null),
        [F, O] = (0, r.useState)(!1),
        { thumbnail: $, type: L } = e,
        R = null == d && !!$?.uri && U !== $.uri && D !== $.uri,
        B = (0, s.Zk)(L),
        X = null === B || "site" === B,
        K = X ? _[L] : _[`category-${B}`],
        G = X && "use" === t.kind ? _.plus : void 0,
        V = (0, s.K$)(L),
        q = E(o.templateType, { type: L.replaceAll("-", "_") })
      return (0, l.jsxs)("div", {
        className: (0, i.A)(
          "tortilla-gallery-tile group/tile relative",
          "create" === a && !u && !f.isActionPending && "group/template-artwork",
        ),
        "data-menu-open": F,
        children: [
          (0, l.jsxs)(A, {
            unstyled: !0,
            type: "button",
            className:
              "tortilla-gallery-tile-button group/card peer/card flex w-full min-w-0 flex-col gap-3 rounded-xl border-0 bg-transparent p-0 pb-2 text-start enabled:cursor-pointer data-[variant=carousel]:gap-2 data-[variant=compact]:gap-2",
            "data-variant": a,
            "aria-label": E("use" === t.kind ? o.activateLabel : o.selectLabel, { title: e.name }),
            "aria-pressed": v,
            "aria-describedby": P,
            disabled: u || M,
            onClick: () => {
              x.click()
            },
            children: [
              (0, l.jsxs)("span", {
                className: (0, i.A)(
                  `tortilla-gallery-preview relative box-border block w-full overflow-hidden data-[selected=true]:ring-4 data-[selected=true]:ring-(--color-border) ${S} ${N} ${w} group-data-[variant=carousel]/card:h-34`,
                  "spreadsheet" === B &&
                    "[&_:is(img,canvas)]:origin-top-left [&_:is(img,canvas)]:scale-200 [&_img]:object-left-top",
                  "create" === a
                    ? "space-preview-stage group-hover/tile:[--space-preview-stage-light:#f0f0f0] group-focus-within/tile:[--space-preview-stage-light:#f0f0f0] group-data-[menu-open=true]/tile:[--space-preview-stage-light:#f0f0f0]"
                    : "border border-solid border-default group-focus-within/tile:border-strong group-hover/tile:border-strong group-data-[menu-open=true]/tile:border-strong group-focus-within/tile:shadow-card group-hover/tile:shadow-card group-data-[menu-open=true]/tile:shadow-card",
                ),
                "data-portrait": V,
                "data-selected": v,
                "aria-busy": R,
                children: [
                  d ??
                    ($?.uri && U !== $.uri
                      ? (0, l.jsx)("img", {
                          ref: (e) => {
                            e?.complete && e.naturalWidth > 0 && z($.uri)
                          },
                          src: $.uri,
                          alt: $.alt,
                          loading: "lazy",
                          className: (0, i.A)(
                            "block size-full object-cover object-top",
                            "create" === a && "space-template-artwork",
                          ),
                          onError: () => I($.uri),
                          onLoad: () => z($.uri),
                        })
                      : (0, l.jsx)("span", {
                          className: (0, i.A)(
                            "tortilla-gallery-fallback flex size-full items-center justify-center",
                            "create" !== a && "bg-(--color-surface-secondary)",
                          ),
                          "aria-hidden": !0,
                          children: (0, l.jsx)("span", {
                            className: G
                              ? "group-focus-within/tile:invisible group-hover/tile:invisible group-data-[menu-open=true]/tile:invisible"
                              : void 0,
                            children: (0, l.jsx)(K, {
                              "aria-hidden": !0,
                              className: (0, i.A)(
                                "tortilla-gallery-icon block size-5 shrink-0",
                                "create" === a && "space-template-artwork",
                              ),
                            }),
                          }),
                        })),
                  R &&
                    (0, l.jsx)(C, {
                      className: "tortilla-gallery-preview-loading pointer-events-none absolute inset-0",
                    }),
                  X &&
                    (0, l.jsxs)("span", {
                      "aria-hidden": !0,
                      className:
                        "tortilla-gallery-provider-touch pointer-events-none absolute inset-x-2 bottom-2 hidden h-6 min-w-0 items-center gap-1.5 rounded-md bg-black/80 px-2 text-white max-md:flex [@media(any-pointer:coarse)]:flex",
                      children: [
                        (0, l.jsx)(K, { className: "block size-5 shrink-0" }),
                        (0, l.jsx)("span", { className: "truncate text-xs leading-5 tracking-[-0.15px]", children: q }),
                      ],
                    }),
                ],
              }),
              (0, l.jsxs)("span", {
                className: `tortilla-gallery-name box-border flex items-center gap-1.5 px-2 text-[0.875rem] group-data-[variant=carousel]/card:px-0 group-data-[variant=compact]/card:text-[0.75rem] ${j ? "w-full min-w-0 justify-center text-center" : "max-w-full"}`,
                title: e.name,
                children: [
                  (0, l.jsx)("span", { className: `tortilla-gallery-name-text min-w-0 ${T}`, children: e.name }),
                  v &&
                    (0, l.jsx)("svg", {
                      "aria-hidden": !0,
                      className: "tortilla-gallery-selection-check size-4 shrink-0",
                      viewBox: "0 0 16 16",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: "1.5",
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      children: (0, l.jsx)("path", { d: "m3 8 3.5 3.5L13 5" }),
                    }),
                ],
              }),
            ],
          }),
          f.hasActionError &&
            (0, l.jsx)("span", {
              role: "alert",
              className: "block px-2 text-sm text-(--color-text-danger)",
              children: E(o.actionError),
            }),
          (0, l.jsx)("span", { id: P, className: "sr-only", children: q }),
          X &&
            (0, l.jsxs)("div", {
              className: `tortilla-gallery-preview-overlay pointer-events-none absolute inset-x-0 top-0 overflow-hidden bg-linear-to-t from-black/80 via-black/50 via-25% to-transparent to-85% text-white ${S} ${N} ${k} peer-data-[variant=carousel]/card:h-34 ${b}`,
              "data-portrait": V,
              children: [
                G &&
                  (0, l.jsx)(G, {
                    "aria-hidden": !0,
                    className:
                      "tortilla-gallery-preview-plus absolute top-1/2 left-1/2 block -translate-x-1/2 -translate-y-1/2 max-md:hidden",
                  }),
                (0, l.jsxs)("span", {
                  "aria-hidden": !0,
                  className:
                    "tortilla-gallery-provider absolute inset-x-2 bottom-2 flex h-6 min-w-0 items-center gap-1.5 data-[has-menu=true]:pe-8 max-md:hidden [@media(any-pointer:coarse)]:hidden",
                  "data-has-menu": Object.keys(x).some((e) => "click" !== e),
                  children: [
                    (0, l.jsx)(K, {
                      "aria-hidden": !0,
                      className: "tortilla-gallery-provider-icon block size-5 shrink-0",
                    }),
                    (0, l.jsx)("span", { className: "truncate text-xs leading-5 tracking-[-0.15px]", children: q }),
                  ],
                }),
              ],
            }),
          (0, l.jsx)("div", {
            className: `tortilla-gallery-actions absolute end-2 top-2 ${k} ${b} max-md:opacity-100 [@media(any-pointer:coarse)]:opacity-100`,
            children: (0, l.jsx)(m, {
              template: e,
              variant: a,
              modal: h,
              menuOrder: p,
              actions: x,
              isActionPending: u || M,
              onOpenChange: O,
            }),
          }),
        ],
      })
    }
  },
  bcIf(e, t, a) {
    let l = (0, a("H5Qk").YK)({
      actions: {
        id: "tortilla.details.actions.actions",
        defaultMessage: "Template actions",
        description: "Accessible label for the template detail action menu.",
      },
      use: {
        id: "tortilla.details.actions.use",
        defaultMessage: "Use template",
        description: "Use the selected template from its detail header or mobile menu.",
      },
      view: {
        id: "tortilla.details.actions.view",
        defaultMessage: "View",
        description: "View the selected template through the consumer application.",
      },
      share: {
        id: "tortilla.details.actions.share",
        defaultMessage: "Share",
        description: "Share the selected template through the consumer application.",
      },
      edit: {
        id: "tortilla.details.actions.edit",
        defaultMessage: "Edit",
        description: "Edit the selected template through the consumer application.",
      },
      disable: {
        id: "tortilla.details.actions.uninstall",
        defaultMessage: "Uninstall",
        description: "Remove the installed template without permanently deleting its source.",
      },
      delete: {
        id: "tortilla.details.actions.delete",
        defaultMessage: "Delete",
        description: "Permanently delete the template after confirmation by the host.",
      },
      actionError: {
        id: "tortilla.details.actions.actionError",
        defaultMessage: "This action couldn't complete. Try again.",
        description: "Safe error feedback when a consumer template detail action fails.",
      },
      retryError: {
        id: "tortilla.details.retry.error",
        defaultMessage: "This template couldn't reload. Try again.",
        description:
          "Safe error feedback in template details when retrying an instruction or preview load fails. The user can try the existing retry button again.",
      },
      kind: {
        id: "tortilla.details.summary.kind.label",
        defaultMessage:
          "{kind, select, document {Document template} presentation {Presentation template} spreadsheet {Spreadsheet template} site {Site template} google_docs {Google Doc template} google_slides {Google Slides template} google_sheets {Google Sheet template} imagegen {Image generation template} product_design {Product design template} image {Image template} email {Email template} slack {Slack template} other {Template}}",
        description:
          "Short category subtitle below the name in shared template details, for someone evaluating a template. The kind selector identifies the host-supplied template type; Google Workspace options name the specific product. Singular labels.",
      },
      creator: {
        id: "tortilla.details.summary.creator.label",
        defaultMessage: "{kindLabel} \xb7 By {creator}",
        description:
          "Subtitle under a template's name in shared details when its creator is known. kindLabel is the localized category, such as Document template; creator is the person or organization that made it. Keep concise.",
      },
      creatorCompact: {
        id: "tortilla.details.summary.creator.compact.label",
        defaultMessage: "By {creator}",
        description:
          "Compact subtitle under a template's name on narrow screens. creator is the person or organization that made the template. Unlike the full subtitle, this omits the template category to save space.",
      },
      instructions: {
        id: "tortilla.details.instructions.heading",
        defaultMessage: "Instructions",
        description:
          "Section heading above the host-supplied instructions in shared template details. The end user reads them to evaluate a template before using it. Short noun label.",
      },
      description: {
        id: "tortilla.details.description.heading",
        defaultMessage: "Description",
        description:
          "Heading for the template's short, already-available summary description. This card is separate from the lazily loaded instructions below it.",
      },
      instructionsLoading: {
        id: "tortilla.details.instructions.loading.status",
        defaultMessage: "Loading template instructions\u2026",
        description:
          "Status in shared template details while the host loads instructions for the selected template. Its name and summary remain visible. Short status sentence.",
      },
      instructionsEmpty: {
        id: "tortilla.details.instructions.empty.description",
        defaultMessage: "No instructions are available for this template.",
        description:
          "Neutral empty state in shared template details after a successful load with missing or blank instructions. This is not the loading-failure message.",
      },
      instructionsError: {
        id: "tortilla.details.instructions.error.description",
        defaultMessage: "Template instructions couldn't load.",
        description:
          "Safe inline error in shared template details when the host fails to load instructions. The summary and independent preview stay visible. No technical error text is exposed.",
      },
      instructionsPlainText: {
        id: "tortilla.details.instructions.plain_text.status",
        defaultMessage: "Showing instructions as plain text.",
        description:
          "Status in shared template details after the host's formatted-instructions renderer fails. The original instructions remain visible as escaped plain text; loading succeeded.",
      },
      retry: {
        id: "tortilla.details.instructions.retry.label",
        defaultMessage: "Try again",
        description:
          "Button next to a failed instruction load in shared template details. Requests another host load of this template's instructions. Only shown when the host supports retry.",
      },
      preview: {
        id: "tortilla.details.preview.region.label",
        defaultMessage: "Preview of {title}",
        description:
          "Accessible region label for the preview in shared template details. title is the selected template's human-readable name. The region may contain a host-approved viewer, a thumbnail, or a fallback.",
      },
      previewLoading: {
        id: "tortilla.details.preview.loading.status",
        defaultMessage: "Loading preview\u2026",
        description:
          "Accessible status for the independently loading optional preview in shared template details. Instructions can already be available while a skeleton fills the preview area.",
      },
      previewError: {
        id: "tortilla.details.preview.error.description",
        defaultMessage: "Preview couldn't load.",
        description:
          "Centered error in shared template details when the host preview load or renderer fails. The instructions and template actions remain available. A retry button may appear below.",
      },
      previewRetry: {
        id: "tortilla.details.preview.retry.label",
        defaultMessage: "Try preview again",
        description:
          "Button in the shared template details preview fallback. Retries a failed preview renderer, or asks the host to reload a failed preview when supported. Does not reload instructions or change the selected template. Short action label.",
      },
      previewUnavailable: {
        id: "tortilla.details.preview.unavailable.description",
        defaultMessage: "No preview available",
        description:
          "Fallback in shared template details when no usable host preview or thumbnail is available. Does not imply that instructions failed or that the template cannot be used. Short neutral label.",
      },
    })
    a.d(t, {}, { X: l })
  },
  BI6E(e, t, a) {
    var l = a("H5Qk")
    let i = (0, l.YK)({
        all: {
          id: "space.templates.create.prompt",
          defaultMessage:
            "Create a new template using {templateCreator}. First, explain how templates work and how to use them. Then ask me to upload a reference file and if needed interview me on how and when to use the template.",
        },
        site: {
          id: "home.artifactTemplates.createSite.prompt",
          defaultMessage:
            "Create a new site template using {templateCreator}. First, explain how templates work and how to use them. Then ask me to upload a reference file and if needed interview me on how and when to use the template.",
        },
        document: {
          id: "home.artifactTemplates.createDocument.prompt",
          defaultMessage:
            "Create a new document template using {templateCreator}. First, explain how templates work and how to use them. Then ask me to upload a reference file and if needed interview me on how and when to use the template.",
        },
        presentation: {
          id: "home.artifactTemplates.createPresentation.prompt",
          defaultMessage:
            "Create a new presentation template using {templateCreator}. First, explain how templates work and how to use them. Then ask me to upload a reference file and if needed interview me on how and when to use the template.",
        },
        spreadsheet: {
          id: "home.artifactTemplates.createSpreadsheet.prompt",
          defaultMessage:
            "Create a new spreadsheet template using {templateCreator}. First, explain how templates work and how to use them. Then ask me to upload a reference file and if needed interview me on how and when to use the template.",
        },
      }),
      r = (0, l.YK)({
        page: { id: "space.pageTemplates.category", defaultMessage: "Pages" },
        site: { id: "home.artifactTemplates.sites", defaultMessage: "Sites" },
        document: { id: "home.artifactTemplates.documents", defaultMessage: "Documents" },
        presentation: { id: "home.artifactTemplates.presentations", defaultMessage: "Presentations" },
        spreadsheet: { id: "home.artifactTemplates.spreadsheets", defaultMessage: "Spreadsheets" },
      }),
      s = (0, l.YK)({
        customizeTemplatePrompt: {
          id: "artifactTemplate.customizePrompt",
          defaultMessage: "Help me customize a personal copy of {template} using {templateCreator}",
        },
        editTemplatePrompt: {
          id: "artifactTemplate.resultCard.editPrompt",
          defaultMessage: "Help me make updates to {template} using {templateCreator}",
        },
      })
    a.d(t, {}, { T5: i, ho: s, xs: r })
  },
  ViUV(e, t, a) {
    var l = a("alUj"),
      i = a("niyd"),
      r = a("Uokk"),
      s = a("ygO2"),
      n = a("fUne"),
      o = a("mUDD")
    a.d(
      t,
      {},
      {
        b: function (e) {
          let t,
            a,
            d,
            c,
            u,
            m,
            p,
            h,
            f,
            g,
            b,
            y,
            x = (0, i.c)(27),
            { deleteDisabled: v, open: w, onConfirm: k, onOpenChange: j, title: N } = e
          return (
            x[0] !== k
              ? ((t = (e) => {
                  ;(e.preventDefault(), k())
                }),
                (x[0] = k),
                (x[1] = t))
              : (t = x[1]),
            x[2] !== N
              ? ((a = (0, l.jsx)(n.L3, {
                  children: (0, l.jsx)(r.A, {
                    id: "home.artifactTemplates.deleteConfirm.title",
                    defaultMessage: "Delete {title}?",
                    values: { title: N },
                  }),
                })),
                (x[2] = N),
                (x[3] = a))
              : (a = x[3]),
            x[4] === Symbol.for("react.memo_cache_sentinel")
              ? ((d = (0, l.jsx)(n.rr, {
                  className: "contents",
                  children: (0, l.jsx)(r.A, {
                    id: "home.artifactTemplates.deleteConfirm.description",
                    defaultMessage: "This template will be permanently deleted. This cannot be undone.",
                  }),
                })),
                (x[4] = d))
              : (d = x[4]),
            x[5] !== a ? ((c = (0, l.jsx)(o.c7, { title: a, subtitle: d })), (x[5] = a), (x[6] = c)) : (c = x[6]),
            x[7] !== j ? ((u = () => j(!1)), (x[7] = j), (x[8] = u)) : (u = x[8]),
            x[9] === Symbol.for("react.memo_cache_sentinel")
              ? ((m = (0, l.jsx)(r.A, { id: "home.artifactTemplates.deleteConfirm.cancel", defaultMessage: "Cancel" })),
                (x[9] = m))
              : (m = x[9]),
            x[10] !== v || x[11] !== u
              ? ((p = (0, l.jsx)(s.$, { color: "ghost", disabled: v, type: "button", onClick: u, children: m })),
                (x[10] = v),
                (x[11] = u),
                (x[12] = p))
              : (p = x[12]),
            x[13] === Symbol.for("react.memo_cache_sentinel")
              ? ((h = (0, l.jsx)(r.A, {
                  id: "home.artifactTemplates.deleteConfirm.confirm",
                  defaultMessage: "Delete",
                })),
                (x[13] = h))
              : (h = x[13]),
            x[14] !== v
              ? ((f = (0, l.jsx)(s.$, { color: "danger", loading: v, type: "submit", children: h })),
                (x[14] = v),
                (x[15] = f))
              : (f = x[15]),
            x[16] !== p || x[17] !== f
              ? ((g = (0, l.jsxs)(o.Es, { children: [p, f] })), (x[16] = p), (x[17] = f), (x[18] = g))
              : (g = x[18]),
            x[19] !== t || x[20] !== g || x[21] !== c
              ? ((b = (0, l.jsxs)(o.R4, { as: "form", onSubmit: t, children: [c, g] })),
                (x[19] = t),
                (x[20] = g),
                (x[21] = c),
                (x[22] = b))
              : (b = x[22]),
            x[23] !== j || x[24] !== w || x[25] !== b
              ? ((y = (0, l.jsx)(n.lG, { open: w, onOpenChange: j, size: "compact", children: b })),
                (x[23] = j),
                (x[24] = w),
                (x[25] = b),
                (x[26] = y))
              : (y = x[26]),
            y
          )
        },
      },
    )
  },
  cy3U(e, t, a) {
    a.d(t, { QY: () => _, FQ: () => C, Wn: () => A, L_: () => E })
    var l = a("alUj"),
      i = a("niyd"),
      r = a("OuPJ"),
      s = a("AApV")
    function n({ render: e, resetKey: t, loadingFallback: a, errorFallback: i }) {
      return (0, l.jsx)(d, {
        resetKey: t,
        fallback: i,
        children: (0, l.jsx)(s.Suspense, { fallback: a, children: (0, l.jsx)(o, { render: e }) }),
      })
    }
    function o({ render: e }) {
      return e()
    }
    class d extends s.Component {
      state = { failed: !1, resetKey: this.props.resetKey }
      static getDerivedStateFromError() {
        return { failed: !0 }
      }
      static getDerivedStateFromProps(e, t) {
        return e.resetKey !== t.resetKey ? { failed: !1, resetKey: e.resetKey } : null
      }
      render() {
        return this.state.failed
          ? "function" == typeof this.props.fallback
            ? this.props.fallback(() => this.setState({ failed: !1 }))
            : this.props.fallback
          : this.props.children
      }
    }
    var c = a("dD8l"),
      u = a("bcIf")
    function m({ model: e, actions: t, className: a, menuModal: i }) {
      let { Button: r, Dropdown: s, icons: n } = (0, c.O8)(),
        o = (0, c.oo)(),
        d = n.more,
        { isActionPending: p } = e,
        h = e.actionNames.filter((e) => "use" !== e && "view" !== e)
      if (0 === e.actionNames.length) return null
      function f(e) {
        return 0 === e.length
          ? null
          : (0, l.jsx)(s.Root, {
              modal: i,
              contentClassName: "tortilla-detail-actions-menu",
              align: "end",
              triggerButton: (0, l.jsx)(r, {
                className: "tortilla-detail-actions-trigger",
                type: "button",
                color: "ghostActive",
                size: "medium",
                uniform: !0,
                "aria-label": o(u.X.actions),
                disabled: p,
                children: (0, l.jsx)(d, { "aria-hidden": !0 }),
              }),
              children: e.map((e) =>
                (0, l.jsx)(
                  s.Item,
                  {
                    disabled: p,
                    textValue: o(u.X[e]),
                    className: "tortilla-detail-action-menu-item",
                    onSelect: () => {
                      t[e]()
                    },
                    children: o(u.X[e]),
                  },
                  e,
                ),
              ),
            })
      }
      return (0, l.jsxs)("div", {
        className: [
          "tortilla-detail-header-actions flex min-w-0 flex-nowrap items-center justify-end gap-1.5 whitespace-nowrap @min-[36rem]/tortilla-detail:gap-2",
          a,
        ]
          .filter(Boolean)
          .join(" "),
        children: [
          (0, l.jsx)("div", {
            className: "tortilla-detail-actions-compact @min-[36rem]/tortilla-detail:hidden",
            children: f(e.actionNames),
          }),
          (0, l.jsxs)("div", {
            className: "tortilla-detail-actions-expanded hidden items-center gap-2 @min-[36rem]/tortilla-detail:flex",
            children: [
              f(h),
              e.actionNames.includes("view") &&
                (0, l.jsx)(r, {
                  size: "medium",
                  type: "button",
                  className: "tortilla-detail-action-view",
                  color: "secondary",
                  disabled: p,
                  onClick: () => {
                    t.view()
                  },
                  children: o(u.X.view),
                }),
              e.actionNames.includes("use") &&
                (0, l.jsx)(r, {
                  size: "medium",
                  type: "button",
                  className: "tortilla-detail-action-use",
                  color: "primary",
                  disabled: p,
                  onClick: () => {
                    t.use()
                  },
                  children: o(u.X.use),
                }),
            ],
          }),
        ],
      })
    }
    function p(e) {
      return {
        use: e.callbacks?.onUse,
        view: e.callbacks?.onView,
        share: e.callbacks?.onShare,
        edit: e.callbacks?.onEdit,
        disable: e.callbacks?.onDisable,
        delete: e.callbacks?.onDelete,
        retry: "error" === e.template.instructions.status ? e.onRetry : void 0,
        retryPreview: e.onRetryPreview,
      }
    }
    let h = ["use", "view", "share", "edit", "disable", "delete"]
    function f({
      model: e,
      actions: t,
      renderInstructions: a,
      renderPreview: i,
      showHeader: r = !0,
      menuModal: o,
      className: d,
    }) {
      let { Button: p, Skeleton: h, icons: y } = (0, c.O8)(),
        x = (0, c.oo)(),
        v = (0, s.useId)(),
        { template: w, isActionPending: k } = e,
        j = w.instructions,
        N = "ready" === j.status ? j.data.instructions : void 0,
        S = x(u.X.kind, { kind: w.type.replaceAll("-", "_") }),
        T = y[w.type],
        M = y.templateCreator,
        A = (0, l.jsx)("div", { className: "tortilla-details-text whitespace-pre-wrap", children: N }),
        C = (0, l.jsx)("p", { children: x(u.X.instructionsEmpty) })
      "loading" === j.status
        ? (C = (0, l.jsxs)("div", {
            className: "tortilla-details-instructions-loading space-y-2.5 py-1",
            children: [
              (0, l.jsx)("output", { className: "sr-only", children: x(u.X.instructionsLoading) }),
              (0, l.jsxs)("div", {
                "aria-hidden": !0,
                className: "space-y-2.5",
                children: [
                  (0, l.jsx)(h, { className: "tortilla-details-instructions-skeleton h-4 w-full rounded-md" }),
                  (0, l.jsx)(h, { className: "tortilla-details-instructions-skeleton h-4 w-11/12 rounded-md" }),
                  (0, l.jsx)(h, { className: "tortilla-details-instructions-skeleton h-4 w-4/5 rounded-md" }),
                ],
              }),
            ],
          }))
        : "error" === j.status
          ? (C = (0, l.jsxs)("div", {
              className:
                "tortilla-details-load-error flex min-h-32 flex-col items-center justify-center gap-3 px-4 py-6 text-center",
              children: [
                (0, l.jsx)("p", { role: "alert", className: "m-0", children: x(u.X.instructionsError) }),
                e.canRetry &&
                  (0, l.jsx)(p, {
                    size: "medium",
                    type: "button",
                    color: "secondary",
                    className:
                      "tortilla-details-instructions-retry min-h-11 max-w-full whitespace-normal @min-[36rem]/tortilla-detail:min-h-9",
                    disabled: k,
                    onClick: (e) => {
                      ;(e.currentTarget.closest("section")?.focus(), t.retry())
                    },
                    children: x(u.X.retry),
                  }),
              ],
            }))
          : N?.trim() &&
            ((C = A),
            a &&
              (C = (0, l.jsx)(
                n,
                {
                  resetKey: N,
                  errorFallback: (0, l.jsxs)(l.Fragment, {
                    children: [
                      (0, l.jsx)("output", { className: "sr-only", children: x(u.X.instructionsPlainText) }),
                      A,
                    ],
                  }),
                  loadingFallback: A,
                  render: () => a(N, w),
                },
                w.id,
              )))
      let _ = null
      return (
        i &&
          (_ = (0, l.jsx)(
            n,
            {
              resetKey: w.id,
              errorFallback: (a) =>
                (0, l.jsx)(b, {
                  onRetry: () => {
                    ;(async () => {
                      ;(e.canRetryPreview && (await t.retryPreview()), a())
                    })()
                  },
                  disabled: k,
                }),
              loadingFallback: (0, l.jsx)(g, {}),
              render: () => i(w),
            },
            w.id,
          )),
        (0, l.jsxs)("div", {
          className: [
            "tortilla-details-content @container/tortilla-detail box-border flex min-w-0 flex-col gap-6 text-(--color-text) wrap-anywhere",
            d,
          ]
            .filter(Boolean)
            .join(" "),
          children: [
            e.hasActionError &&
              (0, l.jsx)("p", {
                className: "tortilla-detail-action-error text-sm",
                role: "alert",
                children: x(u.X.actionError),
              }),
            e.hasRetryError &&
              (0, l.jsx)("p", {
                className: "tortilla-detail-retry-error sr-only",
                role: "alert",
                children: x(u.X.retryError),
              }),
            r &&
              (0, l.jsxs)("section", {
                className: "tortilla-detail-header flex min-w-0 flex-wrap items-start gap-3.5",
                "aria-labelledby": `${v}-title`,
                children: [
                  (0, l.jsxs)("div", {
                    className:
                      "tortilla-details-summary flex min-w-0 flex-[1_1_10rem] items-center gap-3 @min-[36rem]/tortilla-detail:flex-[1_1_14rem]",
                    children: [
                      (0, l.jsxs)("span", {
                        className:
                          "tortilla-detail-type-icon relative flex size-9 shrink-0 items-center justify-center rounded-xl bg-(--color-surface-secondary)",
                        children: [
                          (0, l.jsx)(T, { "aria-hidden": !0, className: "block size-6" }),
                          (0, l.jsx)("span", {
                            className:
                              "tortilla-detail-creator-badge absolute -right-0.5 -bottom-0.5 flex size-4 items-center justify-center rounded-sm bg-(--color-surface) ring-1 ring-(--color-surface)",
                            children: (0, l.jsx)(M, { "aria-hidden": !0 }),
                          }),
                        ],
                      }),
                      (0, l.jsxs)("div", {
                        className: "min-w-0",
                        children: [
                          (0, l.jsx)("h2", {
                            id: `${v}-title`,
                            className:
                              "tortilla-detail-title m-0 text-xl leading-7 font-normal tracking-[0.15px] @min-[36rem]/tortilla-detail:text-[1.5625rem] @min-[36rem]/tortilla-detail:leading-8",
                            children: w.name,
                          }),
                          (0, l.jsxs)("p", {
                            className: "tortilla-detail-subtitle m-0 text-sm leading-5 text-(--color-text-tertiary)",
                            children: [
                              (0, l.jsx)("span", {
                                className: "tortilla-detail-subtitle-full hidden @min-[36rem]/tortilla-detail:inline",
                                children: w.creatorName ? x(u.X.creator, { kindLabel: S, creator: w.creatorName }) : S,
                              }),
                              w.creatorName &&
                                (0, l.jsx)("span", {
                                  className: "tortilla-detail-subtitle-compact @min-[36rem]/tortilla-detail:hidden",
                                  children: x(u.X.creatorCompact, { creator: w.creatorName }),
                                }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, l.jsx)(m, { model: e, actions: t, menuModal: o }),
                ],
              }),
            i &&
              (0, l.jsx)("section", {
                className:
                  "tortilla-details-preview relative min-w-0 overflow-hidden rounded-[1.25rem] bg-(--color-surface-secondary)",
                tabIndex: -1,
                "aria-label": x(u.X.preview, { title: w.name }),
                children: _,
              }),
            w.description?.trim() &&
              (0, l.jsxs)("section", {
                className:
                  "tortilla-detail-description rounded-xl border border-(--color-border) bg-(--color-surface-secondary) p-4",
                "aria-labelledby": `${v}-description`,
                children: [
                  (0, l.jsx)("h3", {
                    id: `${v}-description`,
                    className: "m-0 mb-2 text-sm leading-4.5 font-semibold",
                    children: x(u.X.description),
                  }),
                  (0, l.jsx)("p", {
                    className:
                      "tortilla-detail-description-text m-0 whitespace-pre-line text-xs leading-4.5 text-(--color-text-secondary) @min-[36rem]/tortilla-detail:text-sm @min-[36rem]/tortilla-detail:leading-5",
                    children: w.description,
                  }),
                ],
              }),
            a &&
              (0, l.jsxs)("section", {
                className: "tortilla-details-instructions min-w-0 text-base leading-7",
                "aria-labelledby": `${v}-instructions`,
                tabIndex: -1,
                "aria-busy": "loading" === j.status || void 0,
                children: [
                  (0, l.jsx)("h3", { id: `${v}-instructions`, className: "sr-only", children: x(u.X.instructions) }),
                  (0, l.jsx)("div", { className: "tortilla-details-instructions-body", children: C }),
                ],
              }),
          ],
        })
      )
    }
    function g() {
      let { Skeleton: e } = (0, c.O8)(),
        t = (0, c.oo)()
      return (0, l.jsxs)("div", {
        className: "tortilla-details-preview-loading",
        "aria-busy": "true",
        children: [
          (0, l.jsx)(e, {
            className:
              "tortilla-details-preview-skeleton aspect-video min-h-36 w-full rounded-[1.25rem] @min-[36rem]/tortilla-detail:min-h-48",
          }),
          (0, l.jsx)("output", { className: "sr-only", children: t(u.X.previewLoading) }),
        ],
      })
    }
    function b({ onRetry: e, disabled: t = !1 }) {
      let a = (0, c.oo)(),
        { Button: i } = (0, c.O8)()
      return (0, l.jsxs)("div", {
        className:
          "tortilla-details-preview-fallback box-border flex aspect-video min-h-36 w-full min-w-0 flex-col items-center justify-center gap-3 p-4 text-center text-sm text-(--color-text-secondary) @min-[36rem]/tortilla-detail:min-h-48 @min-[36rem]/tortilla-detail:p-6",
        children: [
          (0, l.jsx)("p", {
            className: "m-0 w-full min-w-0 whitespace-normal",
            role: "alert",
            children: a(u.X.previewError),
          }),
          e &&
            (0, l.jsx)(i, {
              size: "medium",
              type: "button",
              color: "secondary",
              className:
                "tortilla-details-preview-retry min-h-11 max-w-full whitespace-normal @min-[36rem]/tortilla-detail:min-h-9",
              disabled: t,
              onClick: (t) => {
                ;(t.currentTarget.closest("section")?.focus(), e())
              },
              children: a(u.X.previewRetry),
            }),
        ],
      })
    }
    var y = a("on57"),
      x = a("fo2r"),
      v = a("fUne"),
      w = a("mUDD"),
      k = a("EXS8"),
      j = a("HRVs"),
      N = a("NsWj"),
      S = a("W2xS"),
      T = a("Umiv")
    let M = (0, j.j$)({
      conversationId: null,
      isBrowserEnabled: !1,
      openFileLinksInSidePanel: !1,
      openTarget: "external-browser",
    })
    function A(e) {
      let t,
        a,
        r,
        s = (0, i.c)(9),
        { open: n, onOpenChange: o, title: d, children: c } = e
      return (
        s[0] !== d
          ? ((t = (0, l.jsx)(v.L3, { className: "sr-only", children: d })), (s[0] = d), (s[1] = t))
          : (t = s[1]),
        s[2] !== c
          ? ((a = (0, l.jsx)(w.R4, {
              size: "full",
              className: "overflow-y-auto",
              children: (0, l.jsx)("div", { className: "pe-8", children: c }),
            })),
            (s[2] = c),
            (s[3] = a))
          : (a = s[3]),
        s[4] !== o || s[5] !== n || s[6] !== t || s[7] !== a
          ? ((r = (0, l.jsxs)(v.lG, { open: n, onOpenChange: o, size: "xwideTall", children: [t, a] })),
            (s[4] = o),
            (s[5] = n),
            (s[6] = t),
            (s[7] = a),
            (s[8] = r))
          : (r = s[8]),
        r
      )
    }
    function C(e) {
      let t,
        a,
        r,
        s,
        n = (0, i.c)(20),
        { template: o, path: d, remotePluginSkill: c, hostId: u, onUse: m, callbacks: p, disabled: h } = e,
        f = null != d || null != c
      n[0] !== u || n[1] !== d || n[2] !== c || n[3] !== f || n[4] !== o.name
        ? ((t = { hostId: u, path: d, remotePluginSkill: c, enabled: f, expectedTitle: o.name }),
          (n[0] = u),
          (n[1] = d),
          (n[2] = c),
          (n[3] = f),
          (n[4] = o.name),
          (n[5] = t))
        : (t = n[5])
      let { markdown: g, isFetching: b, error: y, refetch: x } = (0, T.q)(t)
      if (y) {
        let e
        ;(n[6] !== y ? ((e = { status: "error", message: y }), (n[6] = y), (n[7] = e)) : (e = n[7]), (a = e))
      } else if (b) {
        let e
        ;(n[8] === Symbol.for("react.memo_cache_sentinel") ? ((e = { status: "loading" }), (n[8] = e)) : (e = n[8]),
          (a = e))
      } else {
        let e,
          t = null != d || null != c ? g : void 0
        ;(n[9] !== t ? ((e = { status: "ready", data: { instructions: t } }), (n[9] = t), (n[10] = e)) : (e = n[10]),
          (a = e))
      }
      return (
        n[11] !== x
          ? ((r = async () => {
              await x()
            }),
            (n[11] = x),
            (n[12] = r))
          : (r = n[12]),
        n[13] !== p || n[14] !== a || n[15] !== h || n[16] !== m || n[17] !== r || n[18] !== o
          ? ((s = (0, l.jsx)(E, { template: o, details: a, onUse: m, callbacks: p, disabled: h, onRetry: r })),
            (n[13] = p),
            (n[14] = a),
            (n[15] = h),
            (n[16] = m),
            (n[17] = r),
            (n[18] = o),
            (n[19] = s))
          : (s = n[19]),
        s
      )
    }
    function _(e) {
      let t,
        a,
        r,
        s,
        n = (0, i.c)(17),
        { template: o, skill: d, skillData: c, onUse: u, callbacks: m, disabled: p } = e
      n[0] !== d ? ((t = { skill: d, path: "SKILL.md" }), (n[0] = d), (n[1] = t)) : (t = n[1])
      let { data: h, isLoading: f, isError: g, refetch: b } = (0, x._U)(c.skillFile$, t)
      if (g) {
        let e
        ;(n[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = { status: "error", message: "" }), (n[2] = e))
          : (e = n[2]),
          (a = e))
      } else if (f) {
        let e
        ;(n[3] === Symbol.for("react.memo_cache_sentinel") ? ((e = { status: "loading" }), (n[3] = e)) : (e = n[3]),
          (a = e))
      } else {
        let e, t
        ;(n[4] !== h ? ((e = h ? (0, S.B)(h) : void 0), (n[4] = h), (n[5] = e)) : (e = n[5]),
          n[6] !== e ? ((t = { status: "ready", data: { instructions: e } }), (n[6] = e), (n[7] = t)) : (t = n[7]),
          (a = t))
      }
      return (
        n[8] !== b
          ? ((r = async () => {
              await b()
            }),
            (n[8] = b),
            (n[9] = r))
          : (r = n[9]),
        n[10] !== m || n[11] !== a || n[12] !== p || n[13] !== u || n[14] !== r || n[15] !== o
          ? ((s = (0, l.jsx)(E, { template: o, onUse: u, callbacks: m, disabled: p, onRetry: r, details: a })),
            (n[10] = m),
            (n[11] = a),
            (n[12] = p),
            (n[13] = u),
            (n[14] = r),
            (n[15] = o),
            (n[16] = s))
          : (s = n[16]),
        s
      )
    }
    function E(e) {
      let t,
        a,
        r,
        n,
        o,
        d = (0, i.c)(16),
        { template: c, details: u, onUse: m, callbacks: g, disabled: b, onRetry: y } = e
      ;(d[0] !== u || d[1] !== c ? ((t = { ...c, instructions: u }), (d[0] = u), (d[1] = c), (d[2] = t)) : (t = d[2]),
        d[3] !== g || d[4] !== m ? ((a = { ...g, onUse: m }), (d[3] = g), (d[4] = m), (d[5] = a)) : (a = d[5]),
        d[6] !== b || d[7] !== y || d[8] !== t || d[9] !== a
          ? ((r = { template: t, callbacks: a, disabled: b, onRetry: y }),
            (d[6] = b),
            (d[7] = y),
            (d[8] = t),
            (d[9] = a),
            (d[10] = r))
          : (r = d[10]))
      let x = (function (e) {
        let { template: t } = e,
          a = p(e),
          [l, i] = (0, s.useState)({ id: t.id })
        l.id !== t.id && i({ id: t.id })
        let r = (0, s.useRef)(null),
          n = (0, s.useRef)(!1),
          [o, d] = (0, s.useState)(!1),
          [c, u] = (0, s.useState)(null),
          m = void 0 !== a.retry,
          f = void 0 !== a.retryPreview
        async function g(e) {
          let t = r.current
          if (!t || t.identity !== l || t.options.disabled || n.current) return
          let a = p(t.options)[e]
          if (a) {
            ;((n.current = !0), d(!0), u(null))
            try {
              await a(t.options.template)
            } catch {
              r.current?.identity === l && u({ identity: l, kind: e })
            } finally {
              ;((n.current = !1), d(!1))
            }
          }
        }
        return (
          (0, s.useLayoutEffect)(
            () => (
              (r.current = { options: e, identity: l }),
              () => {
                r.current = null
              }
            ),
          ),
          {
            model: {
              template: t,
              actionNames: h.filter((e) => void 0 !== a[e]),
              hasActionError:
                c?.identity === l && "retry" !== c.kind && "retryPreview" !== c.kind && void 0 !== a[c.kind],
              canRetry: m,
              canRetryPreview: f,
              isActionPending: o || !0 === e.disabled,
              hasRetryError: c?.identity === l && (("retry" === c.kind && m) || ("retryPreview" === c.kind && f)),
            },
            actions: {
              use: () => g("use"),
              view: () => g("view"),
              share: () => g("share"),
              edit: () => g("edit"),
              disable: () => g("disable"),
              delete: () => g("delete"),
              retry: () => g("retry"),
              retryPreview: () => g("retryPreview"),
            },
          }
        )
      })(r)
      return (
        d[11] !== c
          ? ((n = c.thumbnail ? () => (0, l.jsx)(U, { template: c }, c.thumbnail?.uri) : void 0),
            (d[11] = c),
            (d[12] = n))
          : (n = d[12]),
        d[13] !== x || d[14] !== n
          ? ((o = (0, l.jsx)(f, { ...x, menuModal: !0, renderInstructions: P, renderPreview: n })),
            (d[13] = x),
            (d[14] = n),
            (d[15] = o))
          : (o = d[15]),
        o
      )
    }
    function P(e) {
      return (0, l.jsx)(k.T, {
        components: { a: M },
        cwd: null,
        textStyle: { kind: "small" },
        tokens: (0, N.oY)(e, void 0),
      })
    }
    function U(e) {
      let t,
        a,
        n,
        o,
        d = (0, i.c)(9),
        { template: c } = e,
        [u, m] = (0, s.useState)(!1)
      if (u) throw Error("Template thumbnail could not load")
      ;(d[0] !== c.type
        ? ((t = "spreadsheet" === (0, r.Zk)(c.type) ? "origin-top-left scale-200 object-left-top" : "object-top"),
          (d[0] = c.type),
          (d[1] = t))
        : (t = d[1]),
        d[2] !== t ? ((a = (0, y.A)("block max-h-112 w-full object-contain", t)), (d[2] = t), (d[3] = a)) : (a = d[3]))
      let p = c.thumbnail?.uri,
        h = c.thumbnail?.alt
      return (
        d[4] === Symbol.for("react.memo_cache_sentinel") ? ((n = () => m(!0)), (d[4] = n)) : (n = d[4]),
        d[5] !== a || d[6] !== p || d[7] !== h
          ? ((o = (0, l.jsx)("img", { className: a, src: p, alt: h, onError: n })),
            (d[5] = a),
            (d[6] = p),
            (d[7] = h),
            (d[8] = o))
          : (o = d[8]),
        o
      )
    }
  },
  J9K1(e, t, a) {
    a.d(t, { u: () => j })
    var l = a("alUj"),
      i = a("niyd")
    let r = (0, a("xvF4").a)({
      name: "shapes-light-12",
      canvas: {
        width: 12,
        height: 12,
        viewBox: "0 0 12 12",
        frame: { x: 0, y: 0, width: 12, height: 12 },
        inkBounds: { x: 0.935059, y: 1.118164, width: 10.214355, height: 9.833862 },
        visualBounds: { x: 0.935059, y: 1.118164, width: 10.214355, height: 9.833862 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 0.935059, y: 1.118164, width: 10.214355, height: 9.833862 },
        center: { x: 6.042237, y: 6.035095 },
        insets: { top: 1.118164, right: 0.850586, bottom: 1.047974, left: 0.935059 },
        anchors: { frame: { x: 6, y: 6 }, ink: { x: 6.042237, y: 6.035095 }, foreground: { x: 6.042237, y: 6.035095 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M2.503125 6.525c0.45-0.45 1.18125-0.45 1.63125 0l1.228125 1.228125c0.45 0.45 0.45 1.18125 0 1.63125l-1.228125 1.228125c-0.45 0.45-1.18125 0.45-1.63125 0l-1.228125-1.228125c-0.45-0.45-0.45-1.18125 0-1.63125l1.228125-1.228125zM3.5625 7.0875c-0.13125-0.13125-0.35625-0.13125-0.4875 0l-1.2375 1.2375c-0.140625 0.13125-0.140625 0.35625 0 0.496875l1.2375 1.228125c0.13125 0.140625 0.35625 0.140625 0.4875 0l1.2375-1.228125c0.13125-0.140625 0.13125-0.365625 0-0.496875l-1.2375-1.2375z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M9.91875 6.684375c0.6375 0 1.153125 0.515625 1.153125 1.153125v1.846875c0 0.6375-0.515625 1.153125-1.153125 1.153125h-1.846875c-0.6375 0-1.153125-0.515625-1.153125-1.153125v-1.846875c0-0.6375 0.515625-1.153125 1.153125-1.153125h1.846875zM8.071875 7.48125c-0.196875 0-0.35625 0.159375-0.35625 0.35625v1.846875c0 0.196875 0.159375 0.346875 0.35625 0.346875h1.846875c0.196875 0 0.346875-0.15 0.346875-0.346875v-1.846875c0-0.196875-0.15-0.35625-0.346875-0.35625h-1.846875z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M8.990625 1.153125c1.190625 0 2.15625 0.965625 2.15625 2.15625 0 1.190625-0.965625 2.15625-2.15625 2.15625-1.190625 0-2.15625-0.965625-2.15625-2.15625 0-1.190625 0.965625-2.15625 2.15625-2.15625zM8.990625 1.95c-0.75 0-1.35 0.609375-1.35 1.359375 0 0.75 0.6 1.359375 1.35 1.359375 0.75 0 1.359375-0.609375 1.359375-1.359375 0-0.75-0.609375-1.359375-1.359375-1.359375z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M2.540625 1.575c0.346875-0.609375 1.209375-0.609375 1.55625 0l1.359375 2.371875c0.346875 0.6-0.084375 1.340625-0.778125 1.340625h-2.71875c-0.69375 0-1.125-0.740625-0.7875-1.340625l1.36875-2.371875zM3.403125 1.96875c-0.0375-0.065625-0.13125-0.065625-0.16875 0l-1.36875 2.371875c-0.0375 0.065625 0.01875 0.15 0.09375 0.15h2.71875c0.075 0 0.121875-0.084375 0.084375-0.15l-1.359375-2.371875z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var s = a("dD8l"),
      n = a("on57"),
      o = a("VsZQ"),
      d = a("ygO2"),
      c = a("fUne"),
      u = a("mUDD"),
      m = a("MrQ5"),
      p = a("HOLv"),
      h = a("bVeK"),
      f = a("X3K1"),
      g = a("BrP7"),
      b = a("zLIa"),
      y = a("SGwI"),
      x = a("T8bh"),
      v = a("pbOe"),
      w = a("lM0i")
    let k = {
      Button: d.$,
      Input: ({ name: e, ...t }) => (0, l.jsx)(b.pd, { ...t, id: e, name: e }),
      Label: ({ htmlFor: e, ...t }) => (0, l.jsx)("label", { ...t, htmlFor: e }),
      Skeleton: ({ className: e }) => (0, l.jsx)(f.X, { as: "span", className: (0, n.A)("block", e), size: "custom" }),
      Dialog: function (e) {
        let t,
          a,
          r,
          s,
          n,
          o,
          d,
          m,
          p = (0, i.c)(16)
        ;(p[0] !== e
          ? (({ title: s, description: a, children: t, ...r } = e),
            (p[0] = e),
            (p[1] = t),
            (p[2] = a),
            (p[3] = r),
            (p[4] = s))
          : ((t = p[1]), (a = p[2]), (r = p[3]), (s = p[4])),
          p[5] !== s
            ? ((n = (0, l.jsx)(c.L3, { className: "sr-only", children: s })), (p[5] = s), (p[6] = n))
            : (n = p[6]))
        let h = a ?? s
        return (
          p[7] !== h
            ? ((o = (0, l.jsx)(c.rr, { className: "sr-only", children: h })), (p[7] = h), (p[8] = o))
            : (o = p[8]),
          p[9] !== t
            ? ((d = (0, l.jsx)(u.R4, { variant: "chatgpt", size: "full", children: t })), (p[9] = t), (p[10] = d))
            : (d = p[10]),
          p[11] !== r || p[12] !== n || p[13] !== o || p[14] !== d
            ? ((m = (0, l.jsxs)(c.lG, { ...r, children: [n, o, d] })),
              (p[11] = r),
              (p[12] = n),
              (p[13] = o),
              (p[14] = d),
              (p[15] = m))
            : (m = p[15]),
          m
        )
      },
      Tabs: g.t,
      Dropdown: { Root: m.Ab, Item: m.ms.Item },
      icons: {
        templateCreator: (e) => (0, l.jsx)(p.I, { asset: r, ...e }),
        close: h.P9U,
        "chevron-left": h.KBq,
        "chevron-right": h.j1b,
        more: h.e4G,
        plus: h.ONy,
        shapes: h.jrs,
        "category-document": h.o_G,
        "category-presentation": h.jXf,
        "category-spreadsheet": h.NSE,
        "category-site": h.cfl,
        site: h.cfl,
        document: y.Ug.artifactDocument,
        presentation: y.Ug.presentation,
        spreadsheet: y.Ug.spreadsheet,
        "google-docs": x.A,
        "google-slides": w.A,
        "google-sheets": v.A,
      },
    }
    function j(e) {
      let t,
        a = (0, i.c)(3),
        { children: r } = e,
        n = (0, o.A)()
      return (
        a[0] !== r || a[1] !== n.formatMessage
          ? ((t = (0, l.jsx)(s.Dp, { ui: k, formatMessage: n.formatMessage, children: r })),
            (a[0] = r),
            (a[1] = n.formatMessage),
            (a[2] = t))
          : (t = a[2]),
        t
      )
    }
  },
  Jn3n(e, t, a) {
    var l = a("niyd"),
      i = a("wBBm"),
      r = a("fo2r"),
      s = a("VsZQ"),
      n = a("SGsN"),
      o = a("OWtl"),
      d = a("njDi"),
      c = a("t4SC")
    a.d(
      t,
      {},
      {
        V: function (e) {
          let t,
            a,
            u,
            m = (0, l.c)(11),
            p = (0, r.gh)(o.u),
            h = (0, s.A)()
          m[0] !== h || m[1] !== p
            ? ((t = () => {
                p.get(n.Id).danger(
                  h.formatMessage({
                    id: "home.artifactTemplates.deleteFailed",
                    defaultMessage: "Unable to delete template",
                  }),
                  { errorAnalytics: { toastId: "home.artifactTemplates.deleteFailed" } },
                )
              }),
              (m[0] = h),
              (m[1] = p),
              (m[2] = t))
            : (t = m[2])
          let f = t
          return (
            m[3] !== h || m[4] !== e || m[5] !== p || m[6] !== f
              ? ((a = async (t) => {
                  let { success: a } = t
                  if (!a) return void f()
                  try {
                    ;(await e(),
                      await (0, d.j)(p.queryClient),
                      p
                        .get(n.Id)
                        .success(
                          h.formatMessage({
                            id: "home.artifactTemplates.deleteSuccess",
                            defaultMessage: "Template deleted",
                          }),
                        ))
                  } catch {
                    p.get(n.Id).danger(
                      h.formatMessage({
                        id: "home.artifactTemplates.refreshAfterDeleteFailed",
                        defaultMessage: "Template deleted, but the gallery could not refresh",
                      }),
                      { errorAnalytics: { toastId: "home.artifactTemplates.refreshAfterDeleteFailed" } },
                    )
                  }
                }),
                (m[3] = h),
                (m[4] = e),
                (m[5] = p),
                (m[6] = f),
                (m[7] = a))
              : (a = m[7]),
            m[8] !== f || m[9] !== a
              ? ((u = { mutationFn: c._R, networkMode: "always", onSuccess: a, onError: f }),
                (m[8] = f),
                (m[9] = a),
                (m[10] = u))
              : (u = m[10]),
            (0, i.n)(u)
          )
        },
      },
    )
  },
  njDi(e, t, a) {
    var l = a("sLlu"),
      i = a("t4SC")
    a.d(
      t,
      {},
      {
        j: async function (e) {
          await Promise.all(
            [["skills"], i.w5, ["artifact-template-skill-manifests"], ["artifact-template-skill-creation-times"]].map(
              (t) => (0, l.y)(e, t),
            ),
          )
        },
      },
    )
  },
  t4SC(e, t, a) {
    var l = a("fo2r"),
      i = a("GaA7"),
      r = a("q77y"),
      s = a("OWtl"),
      n = a("rvFo")
    let o = ["recommendedSkills", "list"],
      d = (0, l.vU)(s.u, (e) => ({
        queryKey: [...o, e],
        enabled: i.appServices?.recommendedSkills != null,
        staleTime: n.D.FIVE_MINUTES,
        refetchOnMount: !0,
        queryFn: ({ signal: t }) => (0, r.P)(c().list({ hostId: e, refresh: !1 }), t),
      }))
    function c() {
      let e = i.appServices?.recommendedSkills
      if (null == e) throw Error("Recommended skills are not supported by this host")
      return e
    }
    a.d(
      t,
      {},
      {
        _R: function (e) {
          return (0, r.P)(c().remove(e))
        },
        ev: d,
        kL: function (e) {
          return (0, r.P)(c().install(e))
        },
        q_: function (e) {
          return (0, r.P)(c().list(e))
        },
        w5: o,
      },
    )
  },
  Umiv(e, t, a) {
    var l = a("niyd"),
      i = a("Qj3r"),
      r = a("fo2r"),
      s = a("HJEB"),
      n = a("Dgwo"),
      o = a("OiCI"),
      d = a("SPnB"),
      c = a("uNQ5"),
      u = a("WzdM"),
      m = a("Epxj"),
      p = a("OWtl"),
      h = a("W2xS"),
      f = a("bnxy"),
      g = a("rvFo"),
      b = a("kK7d"),
      y = a("eShZ")
    let x = (0, r.vU)(p.u, (e, { get: t, scope: a }) => {
      let l = t(o.tT),
        i = t(d.chatGptAuthenticatedUserId$)
      return {
        queryKey: ["hosted-plugin-skill-preview", l, i, e],
        enabled: (0, m.hE)(e.hostId) && null != e.skill && null != l && null != i,
        queryFn: async ({ client: t, queryKey: r, signal: s }) => {
          let n
          if (
            null == e.skill ||
            null == l ||
            null == i ||
            a.get(o.tT) !== l ||
            a.get(d.chatGptAuthenticatedUserId$) !== i
          )
            throw Error("Plugin identity changed before loading skill contents")
          try {
            n = await b.CodexRequest.safeGet("/ps/plugins/{plugin_id}/skills/{skill_name}", {
              surface: "skill_details",
              parameters: {
                path: { plugin_id: e.skill.remotePluginId, skill_name: e.skill.skillName },
                query: { includeDownloadUrls: !1 },
              },
              additionalHeaders: (0, u.Ac)(),
              expectedErrorStatuses: [401, 403, 404],
              signal: s,
            })
          } catch (e) {
            throw (y.FetchError.hasStatus(e, 401, 403, 404) && t.setQueryData(r, null), e)
          }
          if ((s.throwIfAborted(), a.get(o.tT) !== l || a.get(d.chatGptAuthenticatedUserId$) !== i))
            throw Error("Plugin identity changed while loading skill contents")
          return { contents: n.skill_md_contents ?? "", includedFiles: n.included_files }
        },
        retry: !1,
        staleTime: g.D.FIVE_MINUTES,
      }
    })
    function v(e) {
      return e
        .replace(/^#+\s*/, "")
        .replace(/\s*#+\s*$/, "")
        .replace(/[\\`*_~]/g, "")
        .replace(/^\$/, "")
        .replace(/\s+/g, " ")
        .trim()
        .toLowerCase()
    }
    a.d(
      t,
      {},
      {
        q: function (e) {
          let t,
            a,
            o,
            d,
            u,
            b,
            y,
            w,
            k,
            j,
            N = (0, l.c)(38),
            { hostId: S, path: T, remotePluginSkill: M, remotePluginVersion: A, expectedTitle: C, enabled: _ } = e,
            E = void 0 === _ || _,
            P = (0, r.gh)(p.u),
            U = E && null != T,
            I = E && null == T && null != M
          N[0] !== S ? ((t = (0, m.hE)(S)), (N[0] = S), (N[1] = t)) : (t = N[1])
          let D = t,
            z = T ?? ""
          ;(N[2] !== S || N[3] !== z
            ? ((a = (0, c.Pk)({ path: z, hostId: S })), (N[2] = S), (N[3] = z), (N[4] = a))
            : (a = N[4]),
            N[5] !== U || N[6] !== a
              ? ((o = { ...a, enabled: U, networkMode: "always", staleTime: g.D.FIVE_MINUTES }),
                (N[5] = U),
                (N[6] = a),
                (N[7] = o))
              : (o = N[7]))
          let F = (0, i.I)(o),
            O = M?.remoteMarketplaceName,
            $ = M?.remotePluginId,
            L = M?.skillName
          ;(N[8] !== S || N[9] !== O || N[10] !== $ || N[11] !== L
            ? ((d = ["plugin-skill-markdown", S, O, $, L]),
              (N[8] = S),
              (N[9] = O),
              (N[10] = $),
              (N[11] = L),
              (N[12] = d))
            : (d = N[12]),
            N[13] !== S || N[14] !== M || N[15] !== P
              ? ((u = async () => {
                  if (null == M) throw Error("remote plugin skill markdown query requires a skill")
                  return (0, n.V)(P, S).sendRequest("plugin/skill/read", M)
                }),
                (N[13] = S),
                (N[14] = M),
                (N[15] = P),
                (N[16] = u))
              : (u = N[16]))
          let R = I && !D
          N[17] !== u || N[18] !== R || N[19] !== d
            ? ((b = { queryKey: d, queryFn: u, enabled: R, networkMode: "always", staleTime: g.D.FIVE_MINUTES }),
              (N[17] = u),
              (N[18] = R),
              (N[19] = d),
              (N[20] = b))
            : (b = N[20])
          let B = (0, i.I)(b),
            X = M ?? null,
            K = A ?? null
          N[21] !== S || N[22] !== X || N[23] !== K
            ? ((y = { hostId: S, skill: X, version: K }), (N[21] = S), (N[22] = X), (N[23] = K), (N[24] = y))
            : (y = N[24])
          let G = I && D
          N[25] !== G ? ((w = { enabled: G }), (N[25] = G), (N[26] = w)) : (w = N[26])
          let { data: V, error: q, isPending: W, refetch: H } = (0, r._U)(x, y, w),
            { data: Q, error: Y, isFetching: J } = B,
            Z = B.refetch
          ;(D && ((Q = V ?? void 0), (Y = q), (Z = H), (J = I && W)),
            null != T && (({ data: Q, error: Y, isFetching: J } = F), (Z = F.refetch)))
          let ee = Q?.contents ?? void 0,
            et = ee ?? ""
          if (N[27] !== C || N[28] !== T || N[29] !== et) {
            let e = et.replace(/\r\n/g, "\n")
            ;((k = (function (e, { path: t, expectedTitle: a }) {
              let l = (function ({ path: e, expectedTitle: t }) {
                let a = new Set()
                t && a.add(v(t))
                let l = (function (e) {
                  if (!e) return null
                  let t = (0, f.Fd)(e).replace(/\/+$/, "").split("/").filter(Boolean),
                    a = t[t.length - 1]
                  if (!a) return null
                  if ("skill.md" === a.toLowerCase() && t.length > 1) return (0, s.l)(t[t.length - 2])
                  let l = a.replace(/\.[^/.]+$/, "")
                  return l ? (0, s.l)(l) : null
                })(e)
                return (l && a.add(v(l)), Array.from(a))
              })({ path: t, expectedTitle: a })
              if (0 === l.length) return e
              let i = e.split("\n"),
                r = 0
              for (; r < i.length && "" === i[r].trim();) r += 1
              if (r >= i.length) return e
              let n = i[r].trim()
              if (!/^#\s+/.test(n) || !l.includes(v(n))) return e
              for (r += 1; r < i.length && "" === i[r].trim();) r += 1
              return i.slice(r).join("\n")
            })((0, h.B)(e), { path: T, expectedTitle: C })),
              (N[27] = C),
              (N[28] = T),
              (N[29] = et),
              (N[30] = k))
          } else k = N[30]
          let ea = k,
            el = Y ? (Y.message ?? Y) : null,
            ei = D && null == T ? V?.includedFiles : void 0,
            er = J && null == Q
          return (
            N[31] !== el || N[32] !== ee || N[33] !== ea || N[34] !== Z || N[35] !== ei || N[36] !== er
              ? ((j = { contents: ee, includedFiles: ei, markdown: ea, isFetching: er, error: el, refetch: Z }),
                (N[31] = el),
                (N[32] = ee),
                (N[33] = ea),
                (N[34] = Z),
                (N[35] = ei),
                (N[36] = er),
                (N[37] = j))
              : (j = N[37]),
            j
          )
        },
      },
    )
  },
}
//# sourceMappingURL=753841.0c7907c07a.js.map
