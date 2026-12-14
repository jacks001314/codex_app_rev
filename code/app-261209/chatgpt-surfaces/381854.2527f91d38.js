export const __rspack_esm_ids = [381854]
export const __webpack_modules__ = {
  Niy1(e, t, l) {
    var a = l("EA6X"),
      s = l("Kktf"),
      i = l("yGJW"),
      o = l("Gxik"),
      n = l("hsIu")
    function r(e, t, l = "CHATGPT_ENGAGEMENT_ACTION_TYPE_CLICKED") {
      try {
        ;(0, i.yy)(e, a.HR, {
          actionType: l,
          entityId: t.id,
          entityCategory: `college_plan_${t.kind}`,
          surfaceLocation:
            "chat_school_receipt" === t.surface || "chat_school_link" === t.surface
              ? a.Rc.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_RESPONSE
              : void 0,
          conversationId: t.conversationId,
          messageId: t.messageId,
          parentContext: {
            entityId: e.query.getData(n.pH)?.project_id ?? void 0,
            entityCategory: "college_plan",
            widgetType: "college_plan",
            widgetName: t.surface,
          },
        })
      } catch {}
    }
    l.d(
      t,
      {},
      {
        j2: r,
        oQ: function (e, t, l, s) {
          try {
            ;(0, i.yy)(e, a.wk, {
              actionType: "CHATGPT_ENGAGEMENT_ACTION_TYPE_CLICKED",
              surfaceLocation: a.Rc.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_RESPONSE,
              widgetType: "college_plan_school",
              widgetActionTarget: "open_school",
              conversationId: s,
              messageId: l,
              parentContext: { entityId: t, entityCategory: "college_plan_school" },
            })
          } catch {}
        },
        sc: function (e, t, l) {
          let a = /^\/college-plan\/schools\/([0-9a-f]{32})$/.exec(t)?.[1]
          null == a ||
            l?.isReadOnly ||
            l?.shouldBlockExternalEgress ||
            r(e, {
              id: a,
              kind: "school",
              surface: "chat_school_link",
              conversationId: e.get(s.jS, l?.conversationId ?? null) ?? void 0,
              messageId: l?.messageId,
            })
        },
        zk: function (e, t, l) {
          return (0, o.rr)(
            e,
            t,
            () => {
              let t = "chat_school_receipt" === l.surface ? l.conversationId : (0, o.Wh)(e)?.id
              return "chat_school_receipt" !== l.surface && null == t
                ? null
                : JSON.stringify(["entity", t, l.messageId, l.surface, l.kind, l.id])
            },
            () => r(e, l, "CHATGPT_ENGAGEMENT_ACTION_TYPE_VIEWPORT_IMPRESSION"),
          )
        },
      },
    )
  },
  WbSP(e, t, l) {
    var a = l("alUj"),
      s = l("niyd"),
      i = l("on57"),
      o = l("fo2r"),
      n = l("KDax"),
      r = l("rxj0"),
      d = l("tt6P"),
      c = l("zeuB")
    function u(e) {
      let t = null == e ? null : URL.parse(e)
      return null == t ? [] : [t]
    }
    l.d(
      t,
      {},
      {
        Z: function (e) {
          let t,
            l,
            h,
            p = (0, s.c)(13),
            { citations: g, faviconOrigin: m, schoolIds: f, modal: x, variant: y } = e,
            v = void 0 !== x && x,
            b = void 0 === y ? "chips" : y,
            j = (0, o.Ul)(r.chatGptConsumerLockdownAccountState$),
            w = (0, o._U)(c.E, g?.length ? f : void 0)
          if (p[0] !== g || p[1] !== m || p[2] !== w || p[3] !== j || p[4] !== v || p[5] !== b) {
            let e = [m, ...w].flatMap(u),
              s = "list" === b ? "flex-col" : "flex-wrap text-sm"
            ;(p[8] !== s ? ((t = (0, i.A)("flex gap-1", s)), (p[8] = s), (p[9] = t)) : (t = p[9]),
              (l = g?.map((t, l) => {
                let s = URL.parse(t.url),
                  o = e.find((e) => s?.hostname === e.hostname || s?.hostname.endsWith(`.${e.hostname}`)),
                  r =
                    "list" === b
                      ? {
                          container: "flex items-start gap-3 py-1",
                          appearance: "inherit",
                          underline: "none",
                          logo: "size-6 border border-default",
                          icon: "icon-sm",
                          label:
                            "leading-5.75 break-words underline decoration-text-tertiary decoration-dotted underline-offset-4",
                        }
                      : { appearance: "source", logo: "size-4", icon: "icon-xs", label: "truncate" }
                return (0, a.jsx)(
                  "li",
                  {
                    className: "max-w-full min-w-0",
                    children:
                      s?.protocol === "https:" || s?.protocol === "http:"
                        ? (0, a.jsxs)(n.t, {
                            className: r.container,
                            appearance: r.appearance,
                            underline: r.underline,
                            href: s.href,
                            initiator: "external_link",
                            openTarget: v ? "external-browser" : void 0,
                            requiresConfirmation: !0,
                            tooltipContent: t.title,
                            children: [
                              (0, a.jsx)("span", {
                                className: (0, i.A)(
                                  "flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface",
                                  r.logo,
                                ),
                                "aria-hidden": !0,
                                children: (0, a.jsx)(d.a, {
                                  className: r.icon,
                                  globeSize: 12,
                                  href: o?.origin ?? s.origin,
                                  loadRemote: "disabled" === j && null != o,
                                }),
                              }),
                              (0, a.jsx)("span", { className: (0, i.A)("min-w-0", r.label), children: t.title }),
                            ],
                          })
                        : t.title,
                  },
                  l,
                )
              })),
              (p[0] = g),
              (p[1] = m),
              (p[2] = w),
              (p[3] = j),
              (p[4] = v),
              (p[5] = b),
              (p[6] = t),
              (p[7] = l))
          } else ((t = p[6]), (l = p[7]))
          return (
            p[10] !== t || p[11] !== l
              ? ((h = (0, a.jsx)("ul", { className: t, children: l })), (p[10] = t), (p[11] = l), (p[12] = h))
              : (h = p[12]),
            h
          )
        },
      },
    )
  },
  RdSt(e, t, l) {
    var a = l("alUj"),
      s = l("niyd"),
      i = l("fo2r"),
      o = l("Uokk"),
      n = l("H5Qk"),
      r = l("Niy1"),
      d = l("OWtl")
    l.d(
      t,
      {},
      {
        $: function (e) {
          let t,
            l,
            n,
            c,
            u = (0, s.c)(12),
            { fact: h, schoolId: p } = e,
            g = (0, i.gh)(d.u)
          return (
            u[0] !== p || u[1] !== g
              ? ((t = (e) =>
                  null == p ? void 0 : (0, r.zk)(g, e, { id: p, kind: "school", surface: "application_deadline" })),
                (u[0] = p),
                (u[1] = g),
                (u[2] = t))
              : (t = u[2]),
            u[3] !== h.label || u[4] !== h.text
              ? ((l = (0, a.jsx)("span", {
                  children: (0, a.jsx)(o.A, {
                    id: "collegePlan.school.deadline",
                    defaultMessage: "{label} \u2014 {date}",
                    values: { label: h.label, date: h.text },
                  }),
                })),
                (u[3] = h.label),
                (u[4] = h.text),
                (u[5] = l))
              : (l = u[5]),
            u[6] !== h.reporting_period
              ? ((n = null != h.reporting_period && (0, a.jsx)("span", { children: h.reporting_period })),
                (u[6] = h.reporting_period),
                (u[7] = n))
              : (n = u[7]),
            u[8] !== t || u[9] !== l || u[10] !== n
              ? ((c = (0, a.jsxs)("span", {
                  ref: t,
                  className: "flex flex-col gap-1 text-sm break-words whitespace-normal text-secondary",
                  children: [l, n],
                })),
                (u[8] = t),
                (u[9] = l),
                (u[10] = n),
                (u[11] = c))
              : (c = u[11]),
            c
          )
        },
        a: function (e) {
          let t,
            l = (0, s.c)(4),
            { fact: i, showYear: r } = e,
            d = void 0 !== r && r
          return (
            l[0] !== i.due_date || l[1] !== i.label || l[2] !== d
              ? ((t = (0, a.jsx)("span", {
                  className: "text-sm break-words text-secondary",
                  children:
                    null == i.due_date
                      ? (0, a.jsx)(o.A, {
                          id: "collegePlan.schools.deadlineDetails",
                          defaultMessage: "See deadline details",
                        })
                      : (0, a.jsx)(o.A, {
                          id: "collegePlan.schools.compactDeadline",
                          defaultMessage: "{label} \u2014 {date}",
                          values: {
                            label: i.label,
                            date: (0, a.jsx)(
                              n.XU,
                              {
                                value: `${i.due_date}T12:00:00Z`,
                                timeZone: "UTC",
                                month: "short",
                                day: "numeric",
                                year: d ? "numeric" : void 0,
                              },
                              "date",
                            ),
                          },
                        }),
                })),
                (l[0] = i.due_date),
                (l[1] = i.label),
                (l[2] = d),
                (l[3] = t))
              : (t = l[3]),
            t
          )
        },
      },
    )
  },
  zlXx(e, t, l) {
    var a = l("alUj"),
      s = l("niyd"),
      i = l("fo2r"),
      o = l("rxj0"),
      n = l("tt6P"),
      r = l("bVeK")
    l.d(
      t,
      {},
      {
        h: function (e) {
          let t,
            l = (0, s.c)(3),
            { faviconOrigin: d } = e,
            c = (0, i.Ul)(o.chatGptConsumerLockdownAccountState$)
          return (
            l[0] !== d || l[1] !== c
              ? ((t = (0, a.jsx)("span", {
                  className:
                    "flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-default",
                  "aria-hidden": !0,
                  children:
                    null != d && "disabled" === c
                      ? (0, a.jsx)(n.a, { className: "icon-md", href: d })
                      : (0, a.jsx)(r.L$D, {}),
                })),
                (l[0] = d),
                (l[1] = c),
                (l[2] = t))
              : (t = l[2]),
            t
          )
        },
      },
    )
  },
  iL3R(e, t, l) {
    l.d(t, { S3: () => q, GT: () => W, Ch: () => Q })
    var a = l("alUj"),
      s = l("niyd"),
      i = l("AoaR"),
      o = l("nYML"),
      n = l("qShj"),
      r = l("Ev29"),
      d = l("xvF4")
    let c = (0, d.a)({
        name: "multicolor-financial-services-dark-32",
        canvas: {
          width: 32,
          height: 32,
          viewBox: "0 0 32 32",
          frame: { x: 0, y: 0, width: 32, height: 32 },
          inkBounds: { x: 2.333496, y: 2.333252, width: 27.333496, height: 27.333252 },
          visualBounds: { x: 2.333496, y: 2.333252, width: 27.333496, height: 27.333252 },
        },
        paint: {
          kind: "multicolor",
          layers: [
            {
              role: "fixed",
              color: "#91B91C",
              bounds: { x: 2.333496, y: 2.333252, width: 27.333496, height: 27.333252 },
              wideGamut: "color(display-p3 0.5686 0.7255 0.1098)",
            },
            {
              role: "fixed",
              color: "#C5E158",
              bounds: { x: 8.024902, y: 7.082764, width: 15.949707, height: 15.591797 },
              wideGamut: "color(display-p3 0.7725 0.8824 0.3451)",
            },
          ],
        },
        optical: {
          shape: "non-circular",
          bounds: { x: 2.333496, y: 2.333252, width: 27.333496, height: 27.333252 },
          center: { x: 16.000244, y: 15.999878 },
          insets: { top: 2.333252, right: 2.333008, bottom: 2.333496, left: 2.333496 },
          anchors: { frame: { x: 16, y: 16 }, ink: { x: 16.000244, y: 15.999878 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M12.4 2.56667c2.5-0.66667 5.03333 0.15 6.68333 1.9 2.31667-0.7 4.93334-0.13334 6.75 1.7 1.83334 1.81666 2.4 4.43333 1.7 6.75 1.75 1.65 2.56667 4.18333 1.9 6.68333-0.66666 2.5-2.65 4.28333-4.98333 4.85-0.56667 2.35-2.35 4.31667-4.85 4.98333-2.5 0.66667-5.03333-0.15-6.68333-1.9-2.31667 0.7-4.93334 0.13334-6.75-1.7-1.83334-1.81666-2.4-4.43333-1.7-6.75-1.75-1.65-2.56667-4.18333-1.9-6.68333 0.66666-2.5 2.63333-4.28333 4.98333-4.85 0.56667-2.35 2.35-4.31667 4.85-4.98333z" fill="#91B91C"/> <path d="M15.26667 7.28333c0.45-0.26666 1.01666-0.26666 1.46666 0l6.58334 4.05c1.18333 0.73334 0.66666 2.58334-0.73334 2.58334h-0.81666v5.15h0.15c0.98333 0 1.8 0.8 1.8 1.8 0 1-0.81667 1.8-1.8 1.8h-11.83334c-0.98333 0-1.8-0.8-1.8-1.8 0-1 0.81667-1.8 1.8-1.8h0.15v-5.15h-0.81666c-1.4 0-1.91667-1.85-0.73334-2.58334l6.58334-4.05zM12.73333 13.91667v5.15h2.01667v-5.15h-2.01667zM17.25 13.91667v5.15h2.01667v-5.15h-2.01667z" fill-rule="evenodd" clip-rule="evenodd" fill="#C5E158"/>',
        ],
      }),
      u = (0, d.a)({
        name: "multicolor-financial-services-light-32",
        canvas: {
          width: 32,
          height: 32,
          viewBox: "0 0 32 32",
          frame: { x: 0, y: 0, width: 32, height: 32 },
          inkBounds: { x: 2.333496, y: 2.333252, width: 27.333496, height: 27.333252 },
          visualBounds: { x: 2.333496, y: 2.333252, width: 27.333496, height: 27.333252 },
        },
        paint: {
          kind: "multicolor",
          layers: [
            {
              role: "fixed",
              color: "#7EA91F",
              bounds: { x: 2.333496, y: 2.333252, width: 27.333496, height: 27.333252 },
              wideGamut: "color(display-p3 0.4941 0.6627 0.1216)",
            },
            {
              role: "fixed",
              color: "#C5DB6E",
              bounds: { x: 8.024902, y: 7.082764, width: 15.949707, height: 15.591797 },
              wideGamut: "color(display-p3 0.7725 0.8588 0.4314)",
            },
          ],
        },
        optical: {
          shape: "non-circular",
          bounds: { x: 2.333496, y: 2.333252, width: 27.333496, height: 27.333252 },
          center: { x: 16.000244, y: 15.999878 },
          insets: { top: 2.333252, right: 2.333008, bottom: 2.333496, left: 2.333496 },
          anchors: { frame: { x: 16, y: 16 }, ink: { x: 16.000244, y: 15.999878 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M12.4 2.56667c2.5-0.66667 5.03333 0.15 6.68333 1.9 2.31667-0.7 4.93334-0.13334 6.75 1.7 1.83334 1.81666 2.4 4.43333 1.7 6.75 1.75 1.65 2.56667 4.18333 1.9 6.68333-0.66666 2.5-2.65 4.28333-4.98333 4.85-0.56667 2.35-2.35 4.31667-4.85 4.98333-2.5 0.66667-5.03333-0.15-6.68333-1.9-2.31667 0.7-4.93334 0.13334-6.75-1.7-1.83334-1.81666-2.4-4.43333-1.7-6.75-1.75-1.65-2.56667-4.18333-1.9-6.68333 0.66666-2.5 2.63333-4.28333 4.98333-4.85 0.56667-2.35 2.35-4.31667 4.85-4.98333z" fill="#7EA91F"/> <path d="M15.26667 7.28333c0.45-0.26666 1.01666-0.26666 1.46666 0l6.58334 4.05c1.18333 0.73334 0.66666 2.58334-0.73334 2.58334h-0.81666v5.15h0.15c0.98333 0 1.8 0.8 1.8 1.8 0 1-0.81667 1.8-1.8 1.8h-11.83334c-0.98333 0-1.8-0.8-1.8-1.8 0-1 0.81667-1.8 1.8-1.8h0.15v-5.15h-0.81666c-1.4 0-1.91667-1.85-0.73334-2.58334l6.58334-4.05zM12.73333 13.91667v5.15h2.01667v-5.15h-2.01667zM17.25 13.91667v5.15h2.01667v-5.15h-2.01667z" fill-rule="evenodd" clip-rule="evenodd" fill="#C5DB6E"/>',
        ],
      }),
      h = (0, d.a)({
        name: "multicolor-paint-palette-dark-32",
        canvas: {
          width: 32,
          height: 32,
          viewBox: "0 0 32 32",
          frame: { x: 0, y: 0, width: 32, height: 32 },
          inkBounds: { x: 2.666748, y: 2.666626, width: 26.666748, height: 26.666626 },
          visualBounds: { x: 2.666748, y: 2.666626, width: 26.666748, height: 26.666626 },
        },
        paint: {
          kind: "multicolor",
          layers: [
            {
              role: "fixed",
              color: "#FFC78F",
              bounds: { x: 2.666748, y: 2.666626, width: 26.666748, height: 26.666626 },
              wideGamut: "color(display-p3 1.0000 0.7804 0.5608)",
            },
            {
              role: "fixed",
              color: "#04BB9F",
              bounds: { x: 20.966797, y: 12.333374, width: 3.666748, height: 3.666626 },
              wideGamut: "color(display-p3 0.0157 0.7333 0.6235)",
            },
            {
              role: "fixed",
              color: "#FF933B",
              bounds: { x: 17.716797, y: 7.416626, width: 3.666748, height: 3.666626 },
              wideGamut: "color(display-p3 1.0000 0.5765 0.2314)",
            },
            {
              role: "fixed",
              color: "#FF3D5F",
              bounds: { x: 11.656006, y: 8.196167, width: 3.666504, height: 3.666626 },
              wideGamut: "color(display-p3 1.0000 0.2392 0.3725)",
            },
            {
              role: "fixed",
              color: "#A25BFF",
              bounds: { x: 7.989258, y: 13.560913, width: 3.666748, height: 3.666626 },
              wideGamut: "color(display-p3 0.6353 0.3569 1.0000)",
            },
          ],
        },
        optical: {
          shape: "non-circular",
          bounds: { x: 2.666748, y: 2.666626, width: 26.666748, height: 26.666626 },
          center: { x: 16.000122, y: 15.999939 },
          insets: { top: 2.666626, right: 2.666504, bottom: 2.666748, left: 2.666748 },
          anchors: { frame: { x: 16, y: 16 }, ink: { x: 16.000122, y: 15.999939 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M18.7 2.66667c6.23333 0 10.63333 4.53333 10.63333 10.96666 0 8.03334-8.68333 15.7-14.8 15.7-2.85 0-4.43333-1.33333-4.43333-3.7 0-1.03333 0.35-2.15 0.35-2.85 0-0.28333-0.18333-0.51666-0.41667-0.51666-0.88333 0-1.46666 2.35-3.88333 2.35-2.05 0-3.48333-2.3-3.48333-5.75 0-9.06667 7.05-16.2 16.03333-16.2zM16.71667 18.66667c-1.5 0-2.71667 1.21666-2.71667 2.71666 0 1.5 1.21667 2.7 2.71667 2.7 1.5 0 2.71666-1.2 2.71666-2.7 0-1.5-1.21666-2.71666-2.71666-2.71666z" fill-rule="evenodd" clip-rule="evenodd" fill="#FFC78F"/> <path d="M22.8 12.33333c-1.01667 0-1.83333 0.81667-1.83333 1.83334 0 1.01666 0.81666 1.83333 1.83333 1.83333 1.01667 0 1.83333-0.81667 1.83333-1.83333 0-1.01667-0.81666-1.83334-1.83333-1.83334z" fill="#04BB9F"/> <path d="M19.55 7.41667c-1.01667 0-1.83333 0.81666-1.83333 1.83333 0 1.01667 0.81666 1.83333 1.83333 1.83333 1.01667 0 1.83333-0.81666 1.83333-1.83333 0-1.01667-0.81666-1.83333-1.83333-1.83333z" fill="#FF933B"/> <path d="M13.48333 8.2c-1.01666 0-1.83333 0.81667-1.83333 1.83333 0 1.01667 0.81667 1.83334 1.83333 1.83334 1.01667 0 1.83334-0.81667 1.83334-1.83334 0-1.01666-0.81667-1.83333-1.83334-1.83333z" fill="#FF3D5F"/> <path d="M9.81667 13.56667c-1.01667 0-1.83334 0.81666-1.83334 1.83333 0 1.01667 0.81667 1.83333 1.83334 1.83333 1.01666 0 1.83333-0.81666 1.83333-1.83333 0-1.01667-0.81667-1.83333-1.83333-1.83333z" fill="#A25BFF"/>',
        ],
      }),
      p = (0, d.a)({
        name: "multicolor-paint-palette-light-32",
        canvas: {
          width: 32,
          height: 32,
          viewBox: "0 0 32 32",
          frame: { x: 0, y: 0, width: 32, height: 32 },
          inkBounds: { x: 2.666748, y: 2.666626, width: 26.666748, height: 26.666626 },
          visualBounds: { x: 2.666748, y: 2.666626, width: 26.666748, height: 26.666626 },
        },
        paint: {
          kind: "multicolor",
          layers: [
            {
              role: "fixed",
              color: "#FFD4A3",
              bounds: { x: 2.666748, y: 2.666626, width: 26.666748, height: 26.666626 },
              wideGamut: "color(display-p3 1.0000 0.8314 0.6392)",
            },
            {
              role: "fixed",
              color: "#04BB9F",
              bounds: { x: 20.966797, y: 12.333374, width: 3.666748, height: 3.666626 },
              wideGamut: "color(display-p3 0.0157 0.7333 0.6235)",
            },
            {
              role: "fixed",
              color: "#FF933B",
              bounds: { x: 17.716797, y: 7.416626, width: 3.666748, height: 3.666626 },
              wideGamut: "color(display-p3 1.0000 0.5765 0.2314)",
            },
            {
              role: "fixed",
              color: "#FF3D5F",
              bounds: { x: 11.656006, y: 8.196167, width: 3.666504, height: 3.666626 },
              wideGamut: "color(display-p3 1.0000 0.2392 0.3725)",
            },
            {
              role: "fixed",
              color: "#A25BFF",
              bounds: { x: 7.989258, y: 13.560913, width: 3.666748, height: 3.666626 },
              wideGamut: "color(display-p3 0.6353 0.3569 1.0000)",
            },
          ],
        },
        optical: {
          shape: "non-circular",
          bounds: { x: 2.666748, y: 2.666626, width: 26.666748, height: 26.666626 },
          center: { x: 16.000122, y: 15.999939 },
          insets: { top: 2.666626, right: 2.666504, bottom: 2.666748, left: 2.666748 },
          anchors: { frame: { x: 16, y: 16 }, ink: { x: 16.000122, y: 15.999939 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M18.7 2.66667c6.23333 0 10.63333 4.53333 10.63333 10.96666 0 8.03334-8.68333 15.7-14.8 15.7-2.85 0-4.43333-1.33333-4.43333-3.7 0-1.03333 0.35-2.15 0.35-2.85 0-0.28333-0.18333-0.51666-0.41667-0.51666-0.88333 0-1.46666 2.35-3.88333 2.35-2.05 0-3.48333-2.3-3.48333-5.75 0-9.06667 7.05-16.2 16.03333-16.2zM16.71667 18.66667c-1.5 0-2.71667 1.21666-2.71667 2.71666 0 1.5 1.21667 2.7 2.71667 2.7 1.5 0 2.71666-1.2 2.71666-2.7 0-1.5-1.21666-2.71666-2.71666-2.71666z" fill-rule="evenodd" clip-rule="evenodd" fill="#FFD4A3"/> <path d="M22.8 12.33333c-1.01667 0-1.83333 0.81667-1.83333 1.83334 0 1.01666 0.81666 1.83333 1.83333 1.83333 1.01667 0 1.83333-0.81667 1.83333-1.83333 0-1.01667-0.81666-1.83334-1.83333-1.83334z" fill="#04BB9F"/> <path d="M19.55 7.41667c-1.01667 0-1.83333 0.81666-1.83333 1.83333 0 1.01667 0.81666 1.83333 1.83333 1.83333 1.01667 0 1.83333-0.81666 1.83333-1.83333 0-1.01667-0.81666-1.83333-1.83333-1.83333z" fill="#FF933B"/> <path d="M13.48333 8.2c-1.01666 0-1.83333 0.81667-1.83333 1.83333 0 1.01667 0.81667 1.83334 1.83333 1.83334 1.01667 0 1.83334-0.81667 1.83334-1.83334 0-1.01666-0.81667-1.83333-1.83334-1.83333z" fill="#FF3D5F"/> <path d="M9.81667 13.56667c-1.01667 0-1.83334 0.81666-1.83334 1.83333 0 1.01667 0.81667 1.83333 1.83334 1.83333 1.01666 0 1.83333-0.81666 1.83333-1.83333 0-1.01667-0.81667-1.83333-1.83333-1.83333z" fill="#A25BFF"/>',
        ],
      })
    var g = l("on57"),
      m = l("fo2r"),
      f = l("AApV"),
      x = l("VsZQ"),
      y = l("Uokk"),
      v = l("To5n"),
      b = l("SPnB"),
      j = l("yuuK"),
      w = l("OOaz"),
      k = l("Xslx"),
      _ = l("Gxik"),
      A = l("Niy1"),
      I = l("VBQS"),
      M = l("jd9V"),
      C = l("hsIu"),
      P = l("ygO2"),
      N = l("HOLv"),
      F = l("bVeK"),
      S = l("FrrB"),
      T = l("MyoZ"),
      E = l("RNul"),
      G = l("nlNF"),
      $ = l("EEop"),
      z = l("iL7Y"),
      B = l("OWtl"),
      O = l("a6Zv"),
      D = l("RdSt"),
      U = l("zlXx"),
      R = l("XZh4")
    function q(e) {
      let t,
        l,
        i,
        o,
        n,
        r,
        d,
        c,
        u = (0, s.c)(30),
        { setupAction: h } = e,
        p = (0, m.gh)(B.u),
        g = (0, m.Ul)(R.WS),
        { data: A } = (0, m.Ul)(g ? C.pH : null) ?? {},
        N = A?.has_profile === !0,
        E = (0, x.A)(),
        O = (0, v.Zp)(),
        D = (0, f.useRef)(!1),
        [U, q] = (0, f.useState)(!1),
        [L, Z] = (0, f.useState)(!1)
      u[0] !== E || u[1] !== O || u[2] !== p
        ? ((t = () => {
            if (D.current) return
            ;((D.current = !0), q(!0), Z(!1))
            let e = p.get(b.chatGptAuthenticatedAccountId$),
              t = p.get(b.chatGptAuthenticatedUserId$),
              l = p.get(C.pH).data?.plan_id,
              a = p.get(G.x2),
              s = () => p.get(b.chatGptAuthenticatedAccountId$) === e && p.get(b.chatGptAuthenticatedUserId$) === t,
              i = () => s() && p.get(C.pH).data?.plan_id === l && p.get(G.x2) === a
            ;(async () => {
              let l = await (0, M.u)(p, "chat")
              if (null == l || !i()) return
              let a = (0, I.xR)(p.query.getData($.Pc, (0, I.br)()))
              if (null == a) return void Z(!0)
              let o = (0, w.createChatGptThreadId)(l),
                n = (0, k.h)(p, o, [a]),
                r = (0, z.S)(p.get(b.PO).authMethod),
                d = await (0, j.submitChatGptFollowUp)(p, {
                  userInitiated: !0,
                  conversationId: o,
                  prompt: E.formatMessage({
                    id: "collegePlan.schools.researchPrompt",
                    defaultMessage: "Help me add a school to my college plan.",
                  }),
                  systemHints: [a],
                  requireDispatchAcceptance: !0,
                  isSubmissionCurrent: i,
                  onConversationStarted: r
                    ? (l) => {
                        null != e &&
                          null != t &&
                          s() &&
                          (0, _.b2)(p, {
                            actionType: "CHATGPT_COLLEGE_PLAN_UI_ACTION_TYPE_ADD_SCHOOL_CHAT_STARTED",
                            conversationId: l,
                          })
                      }
                    : void 0,
                }).finally(n)
              i() && (d ? await O(`/college-plan/c/${encodeURIComponent(l)}`) : Z(!0))
            })()
              .catch(() => {
                i() && Z(!0)
              })
              .finally(() => {
                ;((D.current = !1), q(!1))
              })
          }),
          (u[0] = E),
          (u[1] = O),
          (u[2] = p),
          (u[3] = t))
        : (t = u[3])
      let W = t
      u[4] !== g
        ? ((l = g ? { color: "primary", size: "dialog" } : { color: "outlineSurface", size: "detailAction" }),
          (u[4] = g),
          (u[5] = l))
        : (l = u[5])
      let Q = l
      ;(u[6] !== g || u[7] !== E
        ? ((i = g ? void 0 : E.formatMessage({ id: "collegePlan.schools.add", defaultMessage: "Add schools" })),
          (u[6] = g),
          (u[7] = E),
          (u[8] = i))
        : (i = u[8]),
        u[9] !== g
          ? ((o = g
              ? (0, a.jsx)(y.A, { id: "collegePlan.schools.empty.add", defaultMessage: "Add a school" })
              : (0, a.jsxs)(a.Fragment, {
                  children: [
                    (0, a.jsx)(F.ONy, {}),
                    (0, a.jsx)(y.A, { id: "collegePlan.schools.addButton", defaultMessage: "Add" }),
                  ],
                })),
            (u[9] = g),
            (u[10] = o))
          : (o = u[10]),
        u[11] !== Q.color || u[12] !== Q.size || u[13] !== U || u[14] !== W || u[15] !== i || u[16] !== o
          ? ((n = (0, a.jsx)(P.$, {
              color: Q.color,
              size: Q.size,
              radius: "full",
              disabled: U,
              "aria-label": i,
              onClick: W,
              children: o,
            })),
            (u[11] = Q.color),
            (u[12] = Q.size),
            (u[13] = U),
            (u[14] = W),
            (u[15] = i),
            (u[16] = o),
            (u[17] = n))
          : (n = u[17]),
        u[18] !== L
          ? ((r =
              L &&
              (0, a.jsx)("p", {
                role: "alert",
                className: "text-sm text-danger",
                children: (0, a.jsx)(y.A, {
                  id: "collegePlan.schools.researchError",
                  defaultMessage: "College Plan couldn\u2019t start research. Try again.",
                }),
              })),
            (u[18] = L),
            (u[19] = r))
          : (r = u[19]),
        u[20] !== n || u[21] !== r
          ? ((d = (0, a.jsxs)("div", { className: "flex flex-col items-center gap-2", children: [n, r] })),
            (u[20] = n),
            (u[21] = r),
            (u[22] = d))
          : (d = u[22]))
      let V = d
      return (
        u[23] !== V || u[24] !== g || u[25] !== L || u[26] !== N || u[27] !== U || u[28] !== h
          ? ((c = (0, a.jsx)("section", {
              id: "college-schools",
              "aria-labelledby": "college-schools-heading",
              tabIndex: -1,
              children: g
                ? (0, a.jsx)(S.A, {
                    layout: "outlined",
                    className: "select-none",
                    illustration: (0, a.jsx)(H, {}),
                    title: (0, a.jsx)("h2", {
                      id: "college-schools-heading",
                      children: N
                        ? (0, a.jsx)(y.A, {
                            id: "collegePlan.schools.empty.title.savedProfile",
                            defaultMessage: "Your profile is saved. Ready to add schools?",
                          })
                        : (0, a.jsx)(y.A, {
                            id: "collegePlan.schools.empty.title",
                            defaultMessage: "Keep your applications on track",
                          }),
                    }),
                    description: N
                      ? (0, a.jsx)(y.A, {
                          id: "collegePlan.schools.empty.description.savedProfile",
                          defaultMessage: "By adding schools, ChatGPT can help track deadlines, tasks, and next steps",
                        })
                      : (0, a.jsx)(y.A, {
                          id: "collegePlan.schools.empty.description",
                          defaultMessage:
                            "Add schools you\u2019re considering to see requirements, deadlines, and next steps in one place.",
                        }),
                    actions: N || U || L ? V : h,
                  })
                : (0, a.jsx)(T.zU, {
                    variant: "artifact-list",
                    children: (0, a.jsxs)("section", {
                      className: "flex flex-col gap-4 p-5",
                      children: [
                        (0, a.jsxs)("div", {
                          className: "flex flex-wrap items-center justify-between gap-3",
                          children: [
                            (0, a.jsx)("h2", {
                              id: "college-schools-heading",
                              className: "text-lg font-semibold",
                              children: (0, a.jsx)(y.A, {
                                id: "collegePlan.schools.title",
                                defaultMessage: "My schools",
                              }),
                            }),
                            V,
                          ],
                        }),
                        (0, a.jsx)(K, {}),
                      ],
                    }),
                  }),
            })),
            (u[23] = V),
            (u[24] = g),
            (u[25] = L),
            (u[26] = N),
            (u[27] = U),
            (u[28] = h),
            (u[29] = c))
          : (c = u[29]),
        c
      )
    }
    function H() {
      let e,
        t,
        l,
        i,
        o,
        d = (0, s.c)(12),
        g = (0, O.Y)()
      d[0] !== g
        ? ((e = g ? { book: n.H, school: c, palette: h } : { book: r.B, school: u, palette: p }),
          (d[0] = g),
          (d[1] = e))
        : (e = d[1])
      let m = e
      return (
        d[2] !== m.book
          ? ((t = (0, a.jsx)("span", {
              className:
                "flex size-12 -rotate-6 items-center justify-center rounded-xl border border-subtle bg-surface shadow-sm",
              children: (0, a.jsx)(N.I, { asset: m.book }),
            })),
            (d[2] = m.book),
            (d[3] = t))
          : (t = d[3]),
        d[4] !== m.school
          ? ((l = (0, a.jsx)("span", {
              className:
                "relative flex size-12 items-center justify-center rounded-xl border border-subtle bg-surface shadow-sm",
              children: (0, a.jsx)(N.I, { asset: m.school }),
            })),
            (d[4] = m.school),
            (d[5] = l))
          : (l = d[5]),
        d[6] !== m.palette
          ? ((i = (0, a.jsx)("span", {
              className:
                "flex size-12 rotate-6 items-center justify-center rounded-xl border border-subtle bg-surface shadow-sm",
              children: (0, a.jsx)(N.I, { asset: m.palette }),
            })),
            (d[6] = m.palette),
            (d[7] = i))
          : (i = d[7]),
        d[8] !== t || d[9] !== l || d[10] !== i
          ? ((o = (0, a.jsxs)("div", {
              "aria-hidden": !0,
              className: "flex items-center -space-x-2",
              children: [t, l, i],
            })),
            (d[8] = t),
            (d[9] = l),
            (d[10] = i),
            (d[11] = o))
          : (o = d[11]),
        o
      )
    }
    function K(e) {
      let t,
        l,
        i,
        o,
        n,
        r = (0, s.c)(18),
        { source: d } = e,
        c = void 0 !== d && d,
        {
          data: u,
          isPending: h,
          isError: p,
          isFetching: f,
          hasNextPage: x,
          refetch: v,
          fetchNextPage: b,
        } = (0, m.Ul)(R.f1)
      return (
        r[0] !== h ? ((t = h && (0, a.jsx)(E.y, {})), (r[0] = h), (r[1] = t)) : (t = r[1]),
        r[2] !== p || r[3] !== f || r[4] !== v
          ? ((l =
              p &&
              (0, a.jsxs)("div", {
                role: "alert",
                className: "flex flex-col items-start gap-2",
                children: [
                  (0, a.jsx)("p", {
                    children: (0, a.jsx)(y.A, {
                      id: "collegePlan.schools.readError",
                      defaultMessage: "Your schools couldn\u2019t be refreshed",
                    }),
                  }),
                  (0, a.jsx)(P.$, {
                    color: "secondary",
                    disabled: f,
                    onClick: () => void v(),
                    children: (0, a.jsx)(y.A, { id: "collegePlan.schools.retry", defaultMessage: "Try again" }),
                  }),
                ],
              })),
            (r[2] = p),
            (r[3] = f),
            (r[4] = v),
            (r[5] = l))
          : (l = r[5]),
        r[6] !== u || r[7] !== c
          ? ((i =
              u?.pages.some(Z) &&
              (0, a.jsx)("ul", {
                className: (0, g.A)("divide-y divide-border-subtle", c && "border-b border-border-subtle"),
                children: u.pages
                  .flatMap(L)
                  .map((e) => (0, a.jsx)("li", { children: (0, a.jsx)(W, { school: e, source: c }) }, e.id)),
              })),
            (r[6] = u),
            (r[7] = c),
            (r[8] = i))
          : (i = r[8]),
        r[9] !== b || r[10] !== x || r[11] !== f
          ? ((o =
              x &&
              (0, a.jsx)(P.$, {
                color: "secondary",
                disabled: f,
                onClick: () => void b(),
                children: (0, a.jsx)(y.A, { id: "collegePlan.schools.more", defaultMessage: "Show more schools" }),
              })),
            (r[9] = b),
            (r[10] = x),
            (r[11] = f),
            (r[12] = o))
          : (o = r[12]),
        r[13] !== t || r[14] !== l || r[15] !== i || r[16] !== o
          ? ((n = (0, a.jsxs)(a.Fragment, { children: [t, l, i, o] })),
            (r[13] = t),
            (r[14] = l),
            (r[15] = i),
            (r[16] = o),
            (r[17] = n))
          : (n = r[17]),
        n
      )
    }
    function L(e) {
      return e.schools
    }
    function Z(e) {
      return e.schools.length > 0
    }
    function W(e) {
      let t,
        l,
        n,
        r,
        d,
        c,
        u,
        h = (0, s.c)(33),
        { school: p, source: f, readOnly: x } = e,
        y = void 0 !== f && f,
        b = void 0 !== x && x,
        j = (0, m.gh)(B.u),
        w = (0, v.zy)(),
        k = (0, v.RQ)(i.O3),
        _ = y ? "sources" : "school_list"
      h[0] !== p.id || h[1] !== _
        ? ((t = { id: p.id, kind: "school", surface: _ }), (h[0] = p.id), (h[1] = _), (h[2] = t))
        : (t = h[2])
      let I = t
      h[3] !== b ||
      h[4] !== p.application_deadline ||
      h[5] !== p.completed_tasks ||
      h[6] !== p.favicon_origin ||
      h[7] !== p.name ||
      h[8] !== p.total_tasks ||
      h[9] !== y
        ? ((l = y
            ? (0, a.jsxs)("span", {
                className: "flex min-h-16 items-center gap-2.5 py-3 text-sm",
                children: [
                  (0, a.jsx)("span", {
                    className:
                      "flex size-10 shrink-0 items-center justify-center rounded-lg border border-default bg-surface text-secondary",
                    "aria-hidden": !0,
                    children: (0, a.jsx)(N.I, { asset: o.H }),
                  }),
                  (0, a.jsx)("span", {
                    className: "min-w-0 truncate font-medium text-default",
                    title: p.name,
                    children: p.name,
                  }),
                ],
              })
            : (0, a.jsxs)("span", {
                className: "flex items-start gap-4 py-4",
                children: [
                  (0, a.jsx)(U.h, { faviconOrigin: p.favicon_origin }),
                  (0, a.jsxs)("span", {
                    className: "flex min-w-0 flex-1 flex-col gap-2",
                    children: [
                      (0, a.jsxs)("span", {
                        className: "flex items-center gap-1 text-base",
                        children: [
                          (0, a.jsx)("span", { className: "break-words", children: p.name }),
                          !b && (0, a.jsx)(F.J6i, {}),
                        ],
                      }),
                      (0, a.jsx)(Q, { completed: p.completed_tasks, total: p.total_tasks }),
                      null != p.application_deadline && (0, a.jsx)(D.a, { fact: p.application_deadline }),
                    ],
                  }),
                ],
              })),
          (h[3] = b),
          (h[4] = p.application_deadline),
          (h[5] = p.completed_tasks),
          (h[6] = p.favicon_origin),
          (h[7] = p.name),
          (h[8] = p.total_tasks),
          (h[9] = y),
          (h[10] = l))
        : (l = h[10])
      let M = l
      if (b) {
        let e
        return (h[11] !== M ? ((e = (0, a.jsx)("div", { children: M })), (h[11] = M), (h[12] = e)) : (e = h[12]), e)
      }
      let C = `college-school-${p.id}`
      h[13] !== I || h[14] !== j
        ? ((n = (e) => (0, A.zk)(j, e, I)), (h[13] = I), (h[14] = j), (h[15] = n))
        : (n = h[15])
      let P = `/college-plan/schools/${encodeURIComponent(p.id)}`,
        S = null == k
      h[16] !== I || h[17] !== j ? ((r = () => (0, A.j2)(j, I)), (h[16] = I), (h[17] = j), (h[18] = r)) : (r = h[18])
      let T = null != k ? w : w.state?.collegePlanHome,
        E = null != k ? `college-school-${p.id}` : w.state?.collegePlanTrigger
      h[19] !== T || h[20] !== E
        ? ((d = { collegePlanHome: T, collegePlanTrigger: E }), (h[19] = T), (h[20] = E), (h[21] = d))
        : (d = h[21])
      let G =
        y &&
        "cursor-interaction rounded-lg hover:bg-secondary-ghost-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      return (
        h[22] !== G ? ((c = (0, g.A)("block select-none", G)), (h[22] = G), (h[23] = c)) : (c = h[23]),
        h[24] !== M ||
        h[25] !== r ||
        h[26] !== d ||
        h[27] !== c ||
        h[28] !== C ||
        h[29] !== n ||
        h[30] !== P ||
        h[31] !== S
          ? ((u = (0, a.jsx)(v.N_, {
              id: C,
              ref: n,
              to: P,
              replace: S,
              onClick: r,
              state: d,
              className: c,
              children: M,
            })),
            (h[24] = M),
            (h[25] = r),
            (h[26] = d),
            (h[27] = c),
            (h[28] = C),
            (h[29] = n),
            (h[30] = P),
            (h[31] = S),
            (h[32] = u))
          : (u = h[32]),
        u
      )
    }
    function Q(e) {
      let t,
        l,
        i,
        o = (0, s.c)(13),
        { completed: n, total: r, prominent: d } = e,
        c = void 0 !== d && d,
        u = (0, x.A)()
      o[0] !== n || o[1] !== c || o[2] !== r
        ? ((t =
            0 === r
              ? (0, a.jsx)(y.A, { id: "collegePlan.schools.noTasks", defaultMessage: "No tasks yet" })
              : (0, a.jsx)(y.A, {
                  id: "collegePlan.schools.taskFraction",
                  defaultMessage: "<count>{completed, number}</count> / {total, plural, one {# task} other {# tasks}}",
                  values: {
                    completed: n,
                    total: r,
                    count: (e) =>
                      (0, a.jsx)(
                        "span",
                        { className: c ? "text-2xl font-semibold text-default" : void 0, children: e },
                        "count",
                      ),
                  },
                })),
          (o[0] = n),
          (o[1] = c),
          (o[2] = r),
          (o[3] = t))
        : (t = o[3])
      let h = t
      o[4] !== n || o[5] !== u || o[6] !== c || o[7] !== r
        ? ((l =
            r > 0 &&
            (0, a.jsx)("div", {
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": r,
              "aria-valuenow": n,
              "aria-label": u.formatMessage(
                {
                  id: "collegePlan.schools.taskProgress",
                  defaultMessage: "{completed} of {total, plural, one {# task} other {# tasks}} complete",
                },
                { completed: n, total: r },
              ),
              className: (0, g.A)("h-1.5 overflow-hidden rounded-full bg-text/10", c ? "shrink-0" : "flex-1"),
              children: (0, a.jsx)("div", {
                className: "h-full rounded-full bg-neutral-solid",
                style: { width: `${0 === r ? 0 : (100 * n) / r}%` },
              }),
            })),
          (o[4] = n),
          (o[5] = u),
          (o[6] = c),
          (o[7] = r),
          (o[8] = l))
        : (l = o[8])
      let p = l
      return (
        o[9] !== p || o[10] !== h || o[11] !== c
          ? ((i = c
              ? (0, a.jsxs)("div", {
                  className: "flex flex-col gap-2",
                  children: [(0, a.jsx)("span", { className: "text-sm text-secondary", children: h }), p],
                })
              : (0, a.jsxs)("span", {
                  className: "flex items-center gap-4",
                  children: [p, (0, a.jsx)("span", { className: "shrink-0 text-sm text-secondary", children: h })],
                })),
            (o[9] = p),
            (o[10] = h),
            (o[11] = c),
            (o[12] = i))
          : (i = o[12]),
        i
      )
    }
  },
  XZh4(e, t, l) {
    var a = l("auml"),
      s = l("fo2r"),
      i = l("SPnB"),
      o = l("Kwur"),
      n = l("bxvp"),
      r = l("hsIu"),
      d = l("vLsY"),
      c = l("OWtl"),
      u = l("VDGE"),
      h = l("Wl5X")
    let p = (0, s.$A)(c.u, ({ get: e }) => {
        let t = e(i.chatGptAuthenticatedAccountId$),
          l = e(i.chatGptAuthenticatedUserId$),
          a = e(r.pH).data?.plan_id
        return {
          queryKey: ["college-plan-schools", t, l, a],
          enabled: null != t && null != l && null != a && e(n.E$),
          initialPageParam: "",
          getNextPageParam: (e) => e.next_cursor,
          queryFn: ({ pageParam: e, signal: s }) => {
            if (null == t || null == l || null == a) throw Error("College Plan is unavailable")
            return o.Request.safeGet("/college-plan/schools", {
              parameters: { query: { cursor: e || void 0, limit: 20 } },
              additionalHeaders: { "ChatGPT-Account-ID": t },
              expectedIdentity: { accountId: t, userId: l },
              signal: s,
            })
          },
          staleTime: 0,
          retry: !1,
          refetchOnMount: "always",
          refetchOnWindowFocus: "always",
        }
      }),
      g = (0, s.un)(c.u, ({ get: e }) => {
        let { data: t, isSuccess: l, hasNextPage: a } = e(p)
        return l && !a && t.pages.every((e) => 0 === e.schools.length)
      }),
      m = (0, s.vU)(c.u, (e, { get: t }) => {
        let l = t(i.chatGptAuthenticatedAccountId$),
          a = t(i.chatGptAuthenticatedUserId$),
          s = t(r.pH).data?.plan_id
        return {
          queryKey: ["college-plan-school", l, a, s, e],
          enabled: null != l && null != a && null != s && t(n.E$),
          queryFn: ({ signal: t }) => {
            if (null == l || null == a || null == s) throw Error("College Plan is unavailable")
            return o.Request.safeGet("/college-plan/schools/{school_id}", {
              parameters: { path: { school_id: e } },
              additionalHeaders: { "ChatGPT-Account-ID": l },
              expectedIdentity: { accountId: l, userId: a },
              expectedErrorStatuses: [404],
              signal: t,
            })
          },
          staleTime: 0,
          retry: !1,
          networkMode: "always",
          refetchOnMount: "always",
          refetchOnWindowFocus: "always",
        }
      }),
      f = (0, s.c4)(c.u, (e, { get: t, scope: l }) => {
        let a = t(i.chatGptAuthenticatedAccountId$),
          s = t(i.chatGptAuthenticatedUserId$),
          d = t(r.pH).data?.plan_id
        return {
          mutationKey: ["college-plan-completion", a, s, d, e],
          retry: !1,
          networkMode: "always",
          mutationFn: async ({ item: t, completed: c }) => {
            if (
              null == a ||
              null == s ||
              null == d ||
              l.get(i.chatGptAuthenticatedAccountId$) !== a ||
              l.get(i.chatGptAuthenticatedUserId$) !== s ||
              l.get(r.pH).data?.plan_id !== d ||
              !l.get(n.E$)
            )
              throw Error("College Plan changed before the task could be saved")
            let u = "string" == typeof e ? l.query.getOptions(m, e) : l.query.getOptions(h.r, e),
              p = l.queryClient.getQueryState(u.queryKey)
            if (p?.status !== "success" || p.isInvalidated || "idle" !== p.fetchStatus)
              throw Error("Refresh the task list before changing a task")
            let g =
              "string" == typeof e
                ? l.query.getData(m, e)?.items?.find(({ id: e }) => e === t.id)
                : l.query
                    .getData(h.r, e)
                    ?.pages.flatMap((e) => e.items)
                    .find(({ id: e }) => e === t.id)
            if (null == g || g.completed !== t.completed) throw Error("The task changed; review its saved state")
            try {
              await o.Request.safePatch("/college-plan/items/{item_id}", {
                parameters: { path: { item_id: t.id } },
                additionalHeaders: { "ChatGPT-Account-ID": a },
                expectedIdentity: { accountId: a, userId: s },
                retry: !1,
                requestBody: { completed: c },
              })
            } finally {
              await y(l, { accountId: a, userId: s, planId: d }, e)
            }
          },
        }
      }),
      x = (0, s.c4)(
        c.u,
        (e, { scope: t }) => {
          let l = () =>
            null != e.accountId &&
            null != e.userId &&
            null != e.planId &&
            t.get(i.chatGptAuthenticatedAccountId$) === e.accountId &&
            t.get(i.chatGptAuthenticatedUserId$) === e.userId &&
            t.query.getData(r.pH)?.plan_id === e.planId &&
            t.get(n.E$)
          return {
            mutationKey: ["college-plan-remove-school", e],
            retry: !1,
            networkMode: "always",
            mutationFn: async (s) => {
              if (!l() || null == e.accountId || null == e.userId) return
              let i = !1
              if ("remove" === s)
                try {
                  ;(await o.Request.safeDelete("/college-plan/schools/{school_id}", {
                    parameters: { path: { school_id: e.schoolId } },
                    additionalHeaders: { "ChatGPT-Account-ID": e.accountId },
                    expectedIdentity: { accountId: e.accountId, userId: e.userId },
                    retry: !1,
                    expectedErrorStatuses: [401, 403, 404, 409, 503],
                  }),
                    (i = !0))
                } catch (e) {
                  if (!l()) return
                  if (u.fk.hasStatus(e, 401, 403)) throw e
                }
              if (!i) {
                if ((await t.query.cancel(m, e.schoolId, { exact: !0 }), !l())) return
                try {
                  return (await t.query.fetch(m, e.schoolId), { status: "present" })
                } catch (e) {
                  if (!u.fk.hasStatus(e, 404)) throw e
                }
              }
              let n = ["college-plan-school", e.accountId, e.userId, e.planId],
                r = ["college-plan-schools", "college-plan-timeline"].map((t) => [t, e.accountId, e.userId, e.planId]),
                c = [...r, n]
              for (let e of (await Promise.all(c.map((e) => t.queryClient.cancelQueries({ queryKey: e }))), r))
                for (let l of t.queryClient.getQueryCache().findAll({ queryKey: e })) l.reset()
              t.queryClient
                .getQueryCache()
                .find({ queryKey: [...n, e.schoolId], exact: !0 })
                ?.setState({
                  data: void 0,
                  dataUpdatedAt: 0,
                  error: new u.fk("School removed", 404),
                  status: "error",
                  fetchStatus: "idle",
                })
              let h = a.t.isOnline(),
                p = await Promise.allSettled(
                  c.map(
                    (a) => (
                      (0, d.G)(a),
                      t.queryClient.invalidateQueries(
                        {
                          queryKey: a,
                          predicate: (t) => "college-plan-school" !== t.queryKey[0] || t.queryKey[4] !== e.schoolId,
                          refetchType: l() && h ? "active" : "none",
                        },
                        { throwOnError: !0 },
                      )
                    ),
                  ),
                )
              return { status: "removed", refreshFailed: !h || p.some((e) => "rejected" === e.status) }
            },
          }
        },
        { autoDispose: !1 },
      )
    async function y(e, { accountId: t, userId: l, planId: a }, s) {
      ;(await Promise.all([
        e.queryClient.resetQueries({ queryKey: ["college-plan-timeline", t, l, a] }, { throwOnError: !0 }),
        e.queryClient.invalidateQueries({ queryKey: ["college-plan-schools", t, l, a] }, { throwOnError: !0 }),
        e.queryClient.invalidateQueries({ queryKey: ["college-plan-school", t, l, a] }, { throwOnError: !0 }),
        e.queryClient.invalidateQueries({ queryKey: ["college-plan-task", t, l, a] }, { throwOnError: !0 }),
      ]),
        e.get(i.chatGptAuthenticatedAccountId$) === t &&
          e.get(i.chatGptAuthenticatedUserId$) === l &&
          e.get(r.pH).data?.plan_id === a &&
          ("string" == typeof s
            ? await e.queryClient.fetchQuery({ ...e.query.getOptions(m, s), staleTime: 0 })
            : await e.queryClient.fetchInfiniteQuery({ ...e.query.getOptions(h.r, s), staleTime: 0 })))
    }
    l.d(t, {}, { WS: g, c: m, dF: f, f1: p, ls: y, ur: x })
  },
  x97V(e, t, l) {
    l.d(t, { _e: () => q, Tp: () => Q })
    var a = l("alUj"),
      s = l("niyd"),
      i = l("xvF4")
    let o = (0, i.a)({
        name: "circle-light-24",
        canvas: {
          width: 24,
          height: 24,
          viewBox: "0 0 24 24",
          frame: { x: 0, y: 0, width: 24, height: 24 },
          inkBounds: { x: 2.25, y: 2.25, width: 19.5, height: 19.5 },
          visualBounds: { x: 2.25, y: 2.25, width: 19.5, height: 19.5 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "circular",
          bounds: { x: 2.25, y: 2.25, width: 19.5, height: 19.5 },
          center: { x: 12, y: 12 },
          insets: { top: 2.25, right: 2.25, bottom: 2.25, left: 2.25 },
          anchors: { frame: { x: 12, y: 12 }, ink: { x: 12, y: 12 }, foreground: { x: 12, y: 12 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M20.25 12c0-4.55625-3.69375-8.25-8.25-8.25-4.55625 0-8.25 3.69375-8.25 8.25 0 4.55625 3.69375 8.25 8.25 8.25 4.55625 0 8.25-3.69375 8.25-8.25zM21.75 12c0 5.38125-4.36875 9.75-9.75 9.75-5.38125 0-9.75-4.36875-9.75-9.75 0-5.38125 4.36875-9.75 9.75-9.75 5.38125 0 9.75 4.36875 9.75 9.75z" fill="currentColor"/>',
        ],
      }),
      n = (0, i.a)({
        name: "notebook-badge-checkmark-light-24",
        canvas: {
          width: 24,
          height: 24,
          viewBox: "0 0 24 24",
          frame: { x: 0, y: 0, width: 24, height: 24 },
          inkBounds: { x: 2.75, y: 2.793213, width: 19.448242, height: 18.496094 },
          visualBounds: { x: 2.75, y: 2.793213, width: 19.448242, height: 18.496094 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 2.75, y: 2.793213, width: 19.448242, height: 18.496094 },
          center: { x: 12.474121, y: 12.04126 },
          insets: { top: 2.793213, right: 1.801758, bottom: 2.710693, left: 2.75 },
          anchors: {
            frame: { x: 12, y: 12 },
            ink: { x: 12.474121, y: 12.04126 },
            foreground: { x: 12.474121, y: 12.04126 },
          },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M20.8125 14.30625c0.225-0.35625 0.69375-0.45 1.03125-0.24375 0.35625 0.225 0.46875 0.69375 0.24375 1.05-1.1625 1.81875-2.30625 3.95625-3.65625 5.775-0.375 0.50625-1.10625 0.54375-1.51875 0.09375l-2.04375-2.19375c-0.28125-0.3-0.28125-0.76875 0.0375-1.05 0.3-0.28125 0.76875-0.2625 1.05 0.0375l1.6125 1.725c1.1625-1.65 2.11875-3.4125 3.24375-5.19375z" fill="currentColor"/> <path d="M16.5 2.79375c2.0625 0 3.75 1.6875 3.75 3.75v4.4625c0 0.4125-0.3375 0.75-0.75 0.75-0.43125 0-0.75-0.3375-0.75-0.75v-4.4625c0-1.2375-1.0125-2.25-2.25-2.25h-8.9625c-1.25625 0-2.25 1.0125-2.25 2.25v0.7125h0.20625c0.4125 0 0.75 0.3375 0.75 0.75 0 0.4125-0.3375 0.75-0.75 0.75h-0.20625v2.49375h0.20625c0.4125 0 0.75 0.3375 0.75 0.75 0 0.4125-0.3375 0.75-0.75 0.75h-0.20625v2.49375h0.20625c0.4125 0 0.75 0.3375 0.75 0.75 0 0.4125-0.3375 0.75-0.75 0.75h-0.20625v0.73125c0 1.2375 0.99375 2.25 2.25 2.25h4.48125c0.4125 0 0.75 0.3375 0.75 0.75 0 0.4125-0.3375 0.75-0.75 0.75h-4.48125c-2.08125 0-3.75-1.6875-3.75-3.75v-0.73125h-0.28125c-0.4125 0-0.75-0.3375-0.75-0.75 0-0.4125 0.3375-0.75 0.75-0.75h0.28125v-2.49375h-0.28125c-0.4125 0-0.75-0.3375-0.75-0.75 0-0.4125 0.3375-0.75 0.75-0.75h0.28125v-2.49375h-0.28125c-0.4125 0-0.75-0.3375-0.75-0.75 0-0.4125 0.3375-0.75 0.75-0.75h0.28125v-0.7125c0-2.0625 1.66875-3.75 3.75-3.75h8.9625z" fill="currentColor"/> <path d="M12.99375 12.24375c0.4125 0 0.75 0.3375 0.75 0.75 0 0.4125-0.3375 0.75-0.75 0.75h-3.99375c-0.4125 0-0.75-0.3375-0.75-0.75 0-0.4125 0.3375-0.75 0.75-0.75h3.99375z" fill="currentColor"/> <path d="M15 8.25c0.4125 0 0.75 0.3375 0.75 0.75 0 0.4125-0.3375 0.75-0.75 0.75h-6c-0.4125 0-0.75-0.3375-0.75-0.75 0-0.4125 0.3375-0.75 0.75-0.75h6z" fill="currentColor"/>',
        ],
      })
    var r = l("on57"),
      d = l("fo2r"),
      c = l("AApV"),
      u = l("VsZQ"),
      h = l("Uokk"),
      p = l("H5Qk"),
      g = l("qRqa"),
      m = l("SPnB"),
      f = l("Niy1"),
      x = l("hsIu"),
      y = l("ygO2"),
      v = l("NXhR"),
      b = l("fUne"),
      j = l("MrQ5"),
      w = l("HOLv"),
      k = l("bVeK"),
      _ = l("MyoZ"),
      A = l("RNul"),
      I = l("OWtl"),
      M = l("VDGE"),
      C = l("WbSP"),
      P = l("RdSt"),
      N = l("zlXx"),
      F = l("iL3R"),
      S = l("XZh4"),
      T = l("bxvp"),
      E = l("mUDD"),
      G = l("SGsN"),
      $ = l("soaw")
    function z(e) {
      let t,
        l,
        i,
        o,
        n,
        r,
        u = (0, s.c)(29),
        { school: p, onClose: g, onRemoved: f } = e,
        y = (0, d.gh)(I.u),
        v = (0, $.a)()
      u[0] !== p.id || u[1] !== y
        ? ((t = () => ({
            accountId: y.get(m.chatGptAuthenticatedAccountId$),
            userId: y.get(m.chatGptAuthenticatedUserId$),
            planId: y.query.getData(x.pH)?.plan_id,
            schoolId: p.id,
          })),
          (u[0] = p.id),
          (u[1] = y),
          (u[2] = t))
        : (t = u[2])
      let [b] = (0, c.useState)(t),
        j = (0, c.useRef)(!1)
      u[3] !== b.accountId || u[4] !== b.planId || u[5] !== b.userId || u[6] !== y
        ? ((l = () =>
            null != b.accountId &&
            null != b.userId &&
            null != b.planId &&
            y.get(m.chatGptAuthenticatedAccountId$) === b.accountId &&
            y.get(m.chatGptAuthenticatedUserId$) === b.userId &&
            y.query.getData(x.pH)?.plan_id === b.planId &&
            y.get(T.E$)),
          (u[3] = b.accountId),
          (u[4] = b.planId),
          (u[5] = b.userId),
          (u[6] = y),
          (u[7] = l))
        : (l = u[7])
      let w = l,
        { isError: k, isPending: _, mutate: A, variables: M } = (0, d._U)(S.ur, b),
        C = k || (_ && "check" === M)
      u[8] !== w || u[9] !== v || u[10] !== _ || u[11] !== A || u[12] !== g || u[13] !== f || u[14] !== y
        ? ((i = (e) => {
            !j.current &&
              !_ &&
              v() &&
              w() &&
              ((j.current = !0),
              A(e, {
                onSuccess: (e) => {
                  if (null != e && v() && w()) {
                    if ("present" === e.status) {
                      ;(g(),
                        y
                          .get(G.Id)
                          .warning(
                            (0, a.jsx)(h.A, {
                              id: "collegePlan.school.removal.review",
                              defaultMessage: "This school is still in your plan. Review it before trying again.",
                            }),
                            { hasCloseButton: !0 },
                          ))
                      return
                    }
                    ;(e.refreshFailed &&
                      y
                        .get(G.Id)
                        .warning(
                          (0, a.jsx)(h.A, {
                            id: "collegePlan.school.removal.refreshFailed",
                            defaultMessage: "School removed. Your remaining schools couldn\u2019t be refreshed.",
                          }),
                          { hasCloseButton: !0 },
                        ),
                      f())
                  }
                },
                onSettled: () => {
                  j.current = !1
                },
              }))
          }),
          (u[8] = w),
          (u[9] = v),
          (u[10] = _),
          (u[11] = A),
          (u[12] = g),
          (u[13] = f),
          (u[14] = y),
          (u[15] = i))
        : (i = u[15])
      let P = i
      return (
        u[16] !== C || u[17] !== g || u[18] !== P
          ? ((o = () => {
              j.current || (C && P("check"), g())
            }),
            (u[16] = C),
            (u[17] = g),
            (u[18] = P),
            (u[19] = o))
          : (o = u[19]),
        u[20] !== C || u[21] !== P
          ? ((n = () => P(C ? "check" : "remove")), (u[20] = C), (u[21] = P), (u[22] = n))
          : (n = u[22]),
        u[23] !== _ || u[24] !== C || u[25] !== p || u[26] !== o || u[27] !== n
          ? ((r = (0, a.jsx)(B, { school: p, pending: _, unconfirmed: C, onClose: o, onConfirm: n })),
            (u[23] = _),
            (u[24] = C),
            (u[25] = p),
            (u[26] = o),
            (u[27] = n),
            (u[28] = r))
          : (r = u[28]),
        r
      )
    }
    function B(e) {
      let t,
        l,
        i,
        o,
        n,
        r,
        d,
        c,
        u,
        p,
        g,
        m,
        f,
        x,
        v = (0, s.c)(38),
        { school: j, pending: w, unconfirmed: k, onClose: _, onConfirm: A } = e
      ;(v[0] !== j.id || v[1] !== k
        ? ((t = {
            onCloseAutoFocus: (e) => {
              e.preventDefault()
              let t = document.getElementById(`college-school-actions-${j.id}`)
              !k && t instanceof HTMLButtonElement && !t.disabled
                ? t.focus()
                : document.getElementById(`college-school-panel-${j.id}`)?.focus()
            },
          }),
          (v[0] = j.id),
          (v[1] = k),
          (v[2] = t))
        : (t = v[2]),
        v[3] !== _ || v[4] !== w
          ? ((l = (e) => {
              e || w || _()
            }),
            (v[3] = _),
            (v[4] = w),
            (v[5] = l))
          : (l = v[5]),
        v[6] !== A || v[7] !== w
          ? ((i = (e) => {
              ;(e.preventDefault(), w || A())
            }),
            (v[6] = A),
            (v[7] = w),
            (v[8] = i))
          : (i = v[8]),
        v[9] !== j.name
          ? ((o = (0, a.jsx)(E.OO, {
              children: (0, a.jsx)(E.c7, {
                title: (0, a.jsx)(b.L3, {
                  className: "select-none",
                  children: (0, a.jsx)(h.A, {
                    id: "collegePlan.school.removal.title",
                    defaultMessage: "Remove {school} from your College Plan?",
                    values: { school: j.name },
                  }),
                }),
              }),
            })),
            (v[9] = j.name),
            (v[10] = o))
          : (o = v[10]),
        v[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, a.jsx)(b.rr, {
              className: "select-none",
              children: (0, a.jsx)(h.A, {
                id: "collegePlan.school.removal.description.tasksAndDeadlines",
                defaultMessage: "This will also remove tasks and deadlines for this school from your plan.",
              }),
            })),
            (v[11] = n))
          : (n = v[11]),
        v[12] !== k
          ? ((r =
              k &&
              (0, a.jsx)("p", {
                role: "alert",
                className: "text-danger",
                children: (0, a.jsx)(h.A, {
                  id: "collegePlan.school.removal.unconfirmed",
                  defaultMessage:
                    "The removal couldn\u2019t be confirmed. Check the saved school before trying to remove it again.",
                }),
              })),
            (v[12] = k),
            (v[13] = r))
          : (r = v[13]),
        v[14] !== r ? ((d = (0, a.jsxs)(E.OO, { children: [n, r] })), (v[14] = r), (v[15] = d)) : (d = v[15]),
        v[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, a.jsx)(h.A, { id: "collegePlan.school.removal.cancel", defaultMessage: "Cancel" })), (v[16] = c))
          : (c = v[16]),
        v[17] !== _ || v[18] !== w
          ? ((u = (0, a.jsx)(y.$, {
              type: "button",
              color: "outlineGhost",
              size: "formAction",
              radius: "full",
              disabled: w,
              onClick: _,
              children: c,
            })),
            (v[17] = _),
            (v[18] = w),
            (v[19] = u))
          : (u = v[19]))
      let I = k ? "primary" : "dangerSolid"
      return (
        v[20] !== k
          ? ((p = k
              ? (0, a.jsx)(h.A, { id: "collegePlan.school.removal.check", defaultMessage: "Check again" })
              : (0, a.jsx)(h.A, { id: "collegePlan.school.removal.confirm", defaultMessage: "Remove school" })),
            (v[20] = k),
            (v[21] = p))
          : (p = v[21]),
        v[22] !== w || v[23] !== I || v[24] !== p
          ? ((g = (0, a.jsx)(y.$, {
              type: "submit",
              color: I,
              size: "formAction",
              radius: "full",
              loading: w,
              disabled: w,
              children: p,
            })),
            (v[22] = w),
            (v[23] = I),
            (v[24] = p),
            (v[25] = g))
          : (g = v[25]),
        v[26] !== g || v[27] !== u
          ? ((m = (0, a.jsx)(E.OO, { children: (0, a.jsxs)(E.Es, { children: [u, g] }) })),
            (v[26] = g),
            (v[27] = u),
            (v[28] = m))
          : (m = v[28]),
        v[29] !== m || v[30] !== i || v[31] !== o || v[32] !== d
          ? ((f = (0, a.jsxs)(E.R4, { as: "form", size: "viewport", onSubmit: i, children: [o, d, m] })),
            (v[29] = m),
            (v[30] = i),
            (v[31] = o),
            (v[32] = d),
            (v[33] = f))
          : (f = v[33]),
        v[34] !== t || v[35] !== f || v[36] !== l
          ? ((x = (0, a.jsx)(b.lG, {
              open: !0,
              size: "compact",
              showDialogClose: !1,
              contentProps: t,
              onOpenChange: l,
              children: f,
            })),
            (v[34] = t),
            (v[35] = f),
            (v[36] = l),
            (v[37] = x))
          : (x = v[37]),
        x
      )
    }
    function O(e) {
      let t,
        l,
        i,
        o,
        n = (0, s.c)(13),
        { school: r } = e,
        { overview: d, admit_rate: c, estimated_annual_cost: u } = r
      return null == d && null == c && null == u
        ? null
        : (n[0] !== r.name
            ? ((t = (0, a.jsx)("h3", {
                className: "text-lg font-medium break-words",
                children: (0, a.jsx)(h.A, {
                  id: "collegePlan.school.about",
                  defaultMessage: "About {school}",
                  values: { school: r.name },
                }),
              })),
              (n[0] = r.name),
              (n[1] = t))
            : (t = n[1]),
          n[2] !== d || n[3] !== r.favicon_origin
            ? ((l =
                null != d &&
                (0, a.jsxs)("div", {
                  className: "flex flex-col gap-2",
                  children: [
                    (0, a.jsx)("p", {
                      className: "text-base leading-normal break-words whitespace-pre-wrap text-default",
                      children: d.text,
                    }),
                    (0, a.jsx)(C.Z, { citations: d.citations, faviconOrigin: r.favicon_origin }),
                  ],
                })),
              (n[2] = d),
              (n[3] = r.favicon_origin),
              (n[4] = l))
            : (l = n[4]),
          n[5] !== c || n[6] !== u || n[7] !== r.favicon_origin
            ? ((i =
                (null != c || null != u) &&
                (0, a.jsxs)("dl", {
                  className:
                    "grid grid-cols-1 gap-4 divide-y divide-border-subtle py-2 @xs:grid-cols-2 @xs:gap-6 @xs:divide-x @xs:divide-y-0",
                  children: [
                    null != c &&
                      (0, a.jsx)(D, {
                        fact: c,
                        faviconOrigin: r.favicon_origin,
                        label: (0, a.jsx)(h.A, {
                          id: "collegePlan.school.admissionRate.label",
                          defaultMessage: "Admission rate",
                        }),
                        value: (0, a.jsx)(p.Gr, {
                          value: c.percentage / 100,
                          style: "percent",
                          maximumSignificantDigits: 15,
                        }),
                      }),
                    null != u &&
                      (0, a.jsx)(D, {
                        fact: u,
                        faviconOrigin: r.favicon_origin,
                        label: (0, a.jsx)(h.A, {
                          id: "collegePlan.school.annualCost.label",
                          defaultMessage: "Estimated annual cost",
                        }),
                        value: (0, a.jsx)(h.A, {
                          id: "collegePlan.school.annualCost.value",
                          defaultMessage: "{amount}/yr",
                          values: {
                            amount: (0, a.jsx)(p.Gr, {
                              value: u.amount,
                              style: "currency",
                              currency: u.currency,
                              minimumFractionDigits: 0,
                            }),
                          },
                        }),
                      }),
                  ],
                })),
              (n[5] = c),
              (n[6] = u),
              (n[7] = r.favicon_origin),
              (n[8] = i))
            : (i = n[8]),
          n[9] !== t || n[10] !== l || n[11] !== i
            ? ((o = (0, a.jsxs)("section", {
                className: "@container flex flex-col gap-4 border-t border-subtle pt-5",
                children: [t, l, i],
              })),
              (n[9] = t),
              (n[10] = l),
              (n[11] = i),
              (n[12] = o))
            : (o = n[12]),
          o)
    }
    function D(e) {
      let t,
        l,
        i,
        o,
        n,
        r,
        d = (0, s.c)(17),
        { fact: c, faviconOrigin: u, label: h, value: p } = e
      return (
        d[0] !== h
          ? ((t = (0, a.jsx)("dt", { className: "text-sm break-words text-secondary", children: h })),
            (d[0] = h),
            (d[1] = t))
          : (t = d[1]),
        d[2] !== p
          ? ((l = (0, a.jsx)("dd", { className: "order-first text-lg font-semibold break-words", children: p })),
            (d[2] = p),
            (d[3] = l))
          : (l = d[3]),
        d[4] !== c.text
          ? ((i = (0, a.jsx)("dd", {
              className: "text-sm break-words whitespace-pre-wrap text-secondary",
              children: c.text,
            })),
            (d[4] = c.text),
            (d[5] = i))
          : (i = d[5]),
        d[6] !== c.reporting_period
          ? ((o =
              null != c.reporting_period &&
              (0, a.jsx)("dd", { className: "text-sm break-words text-secondary", children: c.reporting_period })),
            (d[6] = c.reporting_period),
            (d[7] = o))
          : (o = d[7]),
        d[8] !== c.citations || d[9] !== u
          ? ((n = (0, a.jsx)("dd", { children: (0, a.jsx)(C.Z, { citations: c.citations, faviconOrigin: u }) })),
            (d[8] = c.citations),
            (d[9] = u),
            (d[10] = n))
          : (n = d[10]),
        d[11] !== t || d[12] !== l || d[13] !== i || d[14] !== o || d[15] !== n
          ? ((r = (0, a.jsxs)("div", {
              className: "flex min-w-0 flex-col gap-2 not-first:pt-4 @xs:not-first:ps-6 @xs:not-first:pt-0",
              children: [t, l, i, o, n],
            })),
            (d[11] = t),
            (d[12] = l),
            (d[13] = i),
            (d[14] = o),
            (d[15] = n),
            (d[16] = r))
          : (r = d[16]),
        r
      )
    }
    var U = l("Z41o"),
      R = l("pXr8")
    function q(e) {
      let t,
        l,
        i,
        o,
        n,
        r,
        u,
        h = (0, s.c)(38),
        { schoolId: p, onClose: g, onRemoved: f } = e,
        y = (0, d.Ul)(m.chatGptAuthenticatedAccountId$),
        v = (0, d.Ul)(m.chatGptAuthenticatedUserId$),
        b = (0, d.Ul)(x.pH).data?.plan_id
      h[0] !== y || h[1] !== b || h[2] !== p || h[3] !== v
        ? ((t = { accountId: y, userId: v, planId: b, schoolId: p }),
          (h[0] = y),
          (h[1] = b),
          (h[2] = p),
          (h[3] = v),
          (h[4] = t))
        : (t = h[4])
      let { isPending: j, isError: w, mutate: k, variables: _ } = (0, d._U)(S.ur, t),
        A = !w && !(j && "check" === _)
      h[5] !== A ? ((l = { enabled: A }), (h[5] = A), (h[6] = l)) : (l = h[6])
      let {
          data: I,
          dataUpdatedAt: C,
          isPending: P,
          isFetching: N,
          isError: F,
          error: T,
          refetch: E,
        } = (0, d._U)(S.c, p, l),
        { mutateAsync: G, isPending: $, isError: B } = (0, d._U)(S.dF, p),
        O = (0, c.useRef)(!1),
        [D, R] = (0, c.useState)(null)
      h[7] !== k || h[8] !== E || h[9] !== w
        ? ((i = () => {
            w ? k("check") : E()
          }),
          (h[7] = k),
          (h[8] = E),
          (h[9] = w),
          (h[10] = i))
        : (i = h[10])
      let q = i,
        L = F ? void 0 : I?.items,
        Z = F || w ? q : void 0,
        W = N || j,
        Q = P || F || N || $ || j || w
      return (
        h[11] !== I ||
        h[12] !== T ||
        h[13] !== F ||
        h[14] !== N ||
        h[15] !== P ||
        h[16] !== j ||
        h[17] !== $ ||
        h[18] !== G ||
        h[19] !== g ||
        h[20] !== q ||
        h[21] !== w ||
        h[22] !== B
          ? ((o = (e) =>
              (0, a.jsx)(K, {
                ...e,
                school: I,
                loading: P,
                failed: F || w,
                missing: M.fk.hasStatus(T, 404),
                saving: $ || j,
                saveFailed: B,
                refreshing: N || j,
                onRetry: q,
                onClose: g,
                onRemove: () => {
                  null == I || F || N || $ || j || w || R(I)
                },
                onToggle: (e, t) => {
                  O.current ||
                    j ||
                    w ||
                    ((O.current = !0),
                    G({ item: e, completed: t })
                      .catch(H)
                      .finally(() => {
                        O.current = !1
                      }))
                },
              })),
            (h[11] = I),
            (h[12] = T),
            (h[13] = F),
            (h[14] = N),
            (h[15] = P),
            (h[16] = j),
            (h[17] = $),
            (h[18] = G),
            (h[19] = g),
            (h[20] = q),
            (h[21] = w),
            (h[22] = B),
            (h[23] = o))
          : (o = h[23]),
        h[24] !== C || h[25] !== p || h[26] !== L || h[27] !== Z || h[28] !== W || h[29] !== Q || h[30] !== o
          ? ((n = (0, a.jsx)(U.u, {
              source: p,
              items: L,
              dataUpdatedAt: C,
              onRefresh: Z,
              refreshing: W,
              disabled: Q,
              children: o,
            })),
            (h[24] = C),
            (h[25] = p),
            (h[26] = L),
            (h[27] = Z),
            (h[28] = W),
            (h[29] = Q),
            (h[30] = o),
            (h[31] = n))
          : (n = h[31]),
        h[32] !== f || h[33] !== D
          ? ((r = null != D && (0, a.jsx)(z, { school: D, onClose: () => R(null), onRemoved: f })),
            (h[32] = f),
            (h[33] = D),
            (h[34] = r))
          : (r = h[34]),
        h[35] !== n || h[36] !== r
          ? ((u = (0, a.jsxs)(a.Fragment, { children: [n, r] })), (h[35] = n), (h[36] = r), (h[37] = u))
          : (u = h[37]),
        u
      )
    }
    function H() {}
    function K(e) {
      let t,
        l,
        i,
        o,
        n,
        r,
        d,
        p,
        m,
        f,
        x,
        v = (0, s.c)(44),
        {
          school: w,
          loading: _,
          failed: I,
          missing: M,
          saving: C,
          saveFailed: P,
          refreshing: N,
          onRetry: F,
          onClose: S,
          onRemove: T,
          onToggle: E,
          addTask: G,
          onCreateTask: $,
          onOpenTask: z,
          actionsOpen: B,
        } = e,
        O = (0, u.A)(),
        D = (0, c.useRef)(null),
        U = (0, c.useRef)(!1)
      ;(v[0] !== S
        ? ((t = (e) => {
            e || S()
          }),
          (v[0] = S),
          (v[1] = t))
        : (t = v[1]),
        v[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = { asChild: !0, "aria-describedby": void 0, onInteractOutside: L }), (v[2] = l))
          : (l = v[2]))
      let R = null == w ? void 0 : `college-school-panel-${w.id}`
      return (
        v[3] !== B ||
        v[4] !== I ||
        v[5] !== O ||
        v[6] !== _ ||
        v[7] !== M ||
        v[8] !== $ ||
        v[9] !== T ||
        v[10] !== N ||
        v[11] !== C ||
        v[12] !== w
          ? ((i =
              null == w || M
                ? void 0
                : (0, a.jsxs)(j.Ab, {
                    align: "end",
                    open: B,
                    onCloseAutoFocus: (e) => {
                      U.current && (e.preventDefault(), (U.current = !1), $?.(D.current))
                    },
                    triggerButton: (0, a.jsx)(y.$, {
                      id: `college-school-actions-${w.id}`,
                      ref: D,
                      type: "button",
                      color: "ghost",
                      size: "icon",
                      disabled: _ || I || N || C,
                      "aria-label": O.formatMessage({
                        id: "collegePlan.school.actions",
                        defaultMessage: "School actions",
                      }),
                      children: (0, a.jsx)(k.e4G, {}),
                    }),
                    children: [
                      (0, a.jsx)(j.ms.Item, {
                        leftIcon: (0, a.jsx)(k.aRI, {}),
                        disabled: null == $ || _ || I || N || C,
                        onSelect: () => {
                          U.current = !0
                        },
                        children: (0, a.jsx)(h.A, { id: "collegePlan.school.addTask", defaultMessage: "Add new task" }),
                      }),
                      (0, a.jsx)(j.ms.Item, {
                        leftIcon: (0, a.jsx)(k.zwW, {}),
                        tone: "destructive",
                        onSelect: T,
                        children: (0, a.jsx)(h.A, { id: "collegePlan.school.remove", defaultMessage: "Remove school" }),
                      }),
                    ],
                  })),
            (v[3] = B),
            (v[4] = I),
            (v[5] = O),
            (v[6] = _),
            (v[7] = M),
            (v[8] = $),
            (v[9] = T),
            (v[10] = N),
            (v[11] = C),
            (v[12] = w),
            (v[13] = i))
          : (i = v[13]),
        v[14] !== O
          ? ((o = O.formatMessage({ id: "collegePlan.school.close", defaultMessage: "Close school" })),
            (v[14] = O),
            (v[15] = o))
          : (o = v[15]),
        v[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, a.jsx)(b.L3, {
              className: "sr-only",
              children: (0, a.jsx)(h.A, { id: "collegePlan.school.details", defaultMessage: "School details" }),
            })),
            (v[16] = n))
          : (n = v[16]),
        v[17] !== _ ? ((r = _ && (0, a.jsx)(A.y, {})), (v[17] = _), (v[18] = r)) : (r = v[18]),
        v[19] !== G ||
        v[20] !== I ||
        v[21] !== M ||
        v[22] !== z ||
        v[23] !== F ||
        v[24] !== E ||
        v[25] !== N ||
        v[26] !== P ||
        v[27] !== C ||
        v[28] !== w
          ? ((d = M
              ? (0, a.jsx)("p", {
                  role: "alert",
                  children: (0, a.jsx)(h.A, {
                    id: "collegePlan.school.missing",
                    defaultMessage: "This school is no longer in your College Plan",
                  }),
                })
              : (0, a.jsxs)(a.Fragment, {
                  children: [
                    I &&
                      (0, a.jsxs)("div", {
                        role: "alert",
                        className: "flex flex-col items-start gap-2",
                        children: [
                          (0, a.jsx)("p", {
                            children: (0, a.jsx)(h.A, {
                              id: "collegePlan.school.readError",
                              defaultMessage: "This school couldn\u2019t be refreshed. Refresh before changing tasks.",
                            }),
                          }),
                          (0, a.jsx)(y.$, {
                            color: "secondary",
                            disabled: N,
                            onClick: F,
                            children: (0, a.jsx)(h.A, {
                              id: "collegePlan.school.retry",
                              defaultMessage: "Refresh school",
                            }),
                          }),
                        ],
                      }),
                    P &&
                      (0, a.jsx)("p", {
                        role: "alert",
                        className: "text-danger",
                        children: (0, a.jsx)(h.A, {
                          id: "collegePlan.school.writeError",
                          defaultMessage:
                            "The task update couldn\u2019t be confirmed. Review the refreshed task state before trying again.",
                        }),
                      }),
                    null != w &&
                      (0, a.jsx)(Z, { school: w, disabled: I || N || C, onToggle: E, addTask: G, onOpenTask: z }, w.id),
                  ],
                })),
            (v[19] = G),
            (v[20] = I),
            (v[21] = M),
            (v[22] = z),
            (v[23] = F),
            (v[24] = E),
            (v[25] = N),
            (v[26] = P),
            (v[27] = C),
            (v[28] = w),
            (v[29] = d))
          : (d = v[29]),
        v[30] !== r || v[31] !== d
          ? ((p = (0, a.jsxs)("div", {
              className: "flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto p-panel",
              children: [n, r, d],
            })),
            (v[30] = r),
            (v[31] = d),
            (v[32] = p))
          : (p = v[32]),
        v[33] !== S || v[34] !== i || v[35] !== o || v[36] !== p
          ? ((m = (0, a.jsx)(g.JR, { actions: i, closeLabel: o, onClose: S, children: p })),
            (v[33] = S),
            (v[34] = i),
            (v[35] = o),
            (v[36] = p),
            (v[37] = m))
          : (m = v[37]),
        v[38] !== m || v[39] !== R
          ? ((f = (0, a.jsx)("div", { id: R, className: "h-full", tabIndex: -1, children: m })),
            (v[38] = m),
            (v[39] = R),
            (v[40] = f))
          : (f = v[40]),
        v[41] !== t || v[42] !== f
          ? ((x = (0, a.jsx)(b.lG, {
              open: !0,
              modal: !1,
              contentPosition: "inline",
              showDialogClose: !1,
              unstyledContent: !0,
              onOpenChange: t,
              contentProps: l,
              children: f,
            })),
            (v[41] = t),
            (v[42] = f),
            (v[43] = x))
          : (x = v[43]),
        x
      )
    }
    function L(e) {
      return e.preventDefault()
    }
    function Z(e) {
      let t,
        l,
        i,
        o,
        n,
        r,
        p,
        g,
        m,
        x,
        v,
        b,
        w,
        _,
        A = (0, s.c)(81),
        { school: M, disabled: S, onToggle: T, addTask: E, onOpenTask: G } = e,
        $ = (0, d.gh)(I.u),
        z = (0, u.A)(),
        [B, D] = (0, c.useState)("all")
      if (
        A[0] !== S ||
        A[1] !== B ||
        A[2] !== z ||
        A[3] !== G ||
        A[4] !== T ||
        A[5] !== M.application_deadline ||
        A[6] !== M.completed_tasks ||
        A[7] !== M.favicon_origin ||
        A[8] !== M.id ||
        A[9] !== M.items ||
        A[10] !== M.name ||
        A[11] !== M.total_tasks ||
        A[12] !== $
      ) {
        let e,
          s,
          d,
          c,
          u,
          x,
          v,
          b,
          w,
          _,
          I,
          E,
          O = M.items?.filter((e) => "all" === B || e.completed === ("completed" === B)).sort(W)
        ;(A[22] !== M.id || A[23] !== $
          ? ((e = (e) => (0, f.zk)($, e, { id: M.id, kind: "school", surface: "school_detail" })),
            (A[22] = M.id),
            (A[23] = $),
            (A[24] = e))
          : (e = A[24]),
          A[25] !== M.name
            ? ((s = (0, a.jsx)("h2", { className: "text-xl font-semibold break-words", children: M.name })),
              (A[25] = M.name),
              (A[26] = s))
            : (s = A[26]),
          A[27] !== M.application_deadline || A[28] !== M.favicon_origin || A[29] !== M.id || A[30] !== $
            ? ((d =
                null != M.application_deadline &&
                (0, a.jsxs)("details", {
                  className: "text-sm text-secondary",
                  children: [
                    (0, a.jsx)("summary", {
                      className: "focus-visible:outline-auto cursor-interaction rounded-sm",
                      onClick: (e) => {
                        e.currentTarget.parentElement?.hasAttribute("open") ||
                          (0, f.j2)($, { id: M.id, kind: "school", surface: "application_deadline" })
                      },
                      children: (0, a.jsx)(P.a, { fact: M.application_deadline, showYear: !0 }),
                    }),
                    (0, a.jsxs)("div", {
                      className: "flex flex-col gap-2 pt-2",
                      children: [
                        (0, a.jsx)(P.$, { fact: M.application_deadline, schoolId: M.id }),
                        (0, a.jsx)(C.Z, {
                          citations: M.application_deadline.citations,
                          faviconOrigin: M.favicon_origin,
                        }),
                      ],
                    }),
                  ],
                })),
              (A[27] = M.application_deadline),
              (A[28] = M.favicon_origin),
              (A[29] = M.id),
              (A[30] = $),
              (A[31] = d))
            : (d = A[31]),
          A[32] !== s || A[33] !== d
            ? ((c = (0, a.jsxs)("div", { className: "flex min-w-0 flex-col gap-2", children: [s, d] })),
              (A[32] = s),
              (A[33] = d),
              (A[34] = c))
            : (c = A[34]),
          A[35] !== M.favicon_origin
            ? ((u = (0, a.jsx)(N.h, { faviconOrigin: M.favicon_origin })), (A[35] = M.favicon_origin), (A[36] = u))
            : (u = A[36]),
          A[37] !== e || A[38] !== c || A[39] !== u
            ? ((m = (0, a.jsxs)("header", {
                ref: e,
                className: "flex items-start justify-between gap-4",
                children: [c, u],
              })),
              (A[37] = e),
              (A[38] = c),
              (A[39] = u),
              (A[40] = m))
            : (m = A[40]),
          (i = "flex flex-col gap-4"),
          A[41] === Symbol.for("react.memo_cache_sentinel")
            ? ((o = (0, a.jsx)("h3", {
                className: "text-lg font-semibold",
                children: (0, a.jsx)(h.A, {
                  id: "collegePlan.school.progressTitle",
                  defaultMessage: "Application progress",
                }),
              })),
              (A[41] = o))
            : (o = A[41]),
          A[42] !== M.completed_tasks || A[43] !== M.total_tasks
            ? ((n = (0, a.jsx)(F.Ch, { completed: M.completed_tasks, total: M.total_tasks, prominent: !0 })),
              (A[42] = M.completed_tasks),
              (A[43] = M.total_tasks),
              (A[44] = n))
            : (n = A[44]),
          A[45] === Symbol.for("react.memo_cache_sentinel")
            ? ((r = (0, a.jsx)("p", {
                className: "text-sm text-secondary",
                children: (0, a.jsx)(h.A, {
                  id: "collegePlan.school.suggestedTasks",
                  defaultMessage: "Suggested starting tasks. Review, edit, or add tasks for your program.",
                }),
              })),
              (A[45] = r))
            : (r = A[45]),
          A[46] !== z
            ? ((x = z.formatMessage({ id: "collegePlan.school.taskFilter", defaultMessage: "Filter tasks" })),
              (A[46] = z),
              (A[47] = x))
            : (x = A[47]))
        let U = V[B]
        ;(A[48] !== U ? ((v = (0, a.jsx)(h.A, { ...U })), (A[48] = U), (A[49] = v)) : (v = A[49]),
          A[50] === Symbol.for("react.memo_cache_sentinel") ? ((b = (0, a.jsx)(k.HIf, {})), (A[50] = b)) : (b = A[50]),
          A[51] !== x || A[52] !== v
            ? ((w = (0, a.jsxs)(y.$, {
                color: "secondary",
                size: "detailAction",
                radius: "full",
                "aria-label": x,
                children: [v, b],
              })),
              (A[51] = x),
              (A[52] = v),
              (A[53] = w))
            : (w = A[53]),
          A[54] === Symbol.for("react.memo_cache_sentinel")
            ? ((_ = ["all", "in-progress", "completed"]), (A[54] = _))
            : (_ = A[54]),
          A[55] === Symbol.for("react.memo_cache_sentinel")
            ? ((I = _.map((e) =>
                (0, a.jsx)(
                  j.ms.RadioItem,
                  { value: e, onSelect: () => D(e), children: (0, a.jsx)(h.A, { ...V[e] }) },
                  e,
                ),
              )),
              (A[55] = I))
            : (I = A[55]),
          A[56] !== B
            ? ((E = (0, a.jsx)(j.ms.RadioGroup, { value: B, children: I })), (A[56] = B), (A[57] = E))
            : (E = A[57]),
          A[58] !== w || A[59] !== E
            ? ((p = (0, a.jsx)("div", {
                className: "self-start",
                children: (0, a.jsx)(j.Ab, { triggerButton: w, children: E }),
              })),
              (A[58] = w),
              (A[59] = E),
              (A[60] = p))
            : (p = A[60]),
          (g =
            O?.length === 0 &&
            (M.items?.length ?? 0) > 0 &&
            (0, a.jsx)("p", {
              className: "text-secondary",
              children: (0, a.jsx)(h.A, {
                id: "collegePlan.school.filter.empty",
                defaultMessage: "No tasks match this filter",
              }),
            })),
          (t = "flex flex-col gap-3"),
          (l = O?.map((e) =>
            (0, a.jsx)(
              "li",
              {
                children: (0, a.jsx)(Q, {
                  item: e,
                  onOpen: null == G ? void 0 : (t) => G(e, t),
                  disabled: S,
                  onToggle: (t) => T(e, t),
                }),
              },
              e.id,
            ),
          )),
          (A[0] = S),
          (A[1] = B),
          (A[2] = z),
          (A[3] = G),
          (A[4] = T),
          (A[5] = M.application_deadline),
          (A[6] = M.completed_tasks),
          (A[7] = M.favicon_origin),
          (A[8] = M.id),
          (A[9] = M.items),
          (A[10] = M.name),
          (A[11] = M.total_tasks),
          (A[12] = $),
          (A[13] = t),
          (A[14] = l),
          (A[15] = i),
          (A[16] = o),
          (A[17] = n),
          (A[18] = r),
          (A[19] = p),
          (A[20] = g),
          (A[21] = m))
      } else
        ((t = A[13]),
          (l = A[14]),
          (i = A[15]),
          (o = A[16]),
          (n = A[17]),
          (r = A[18]),
          (p = A[19]),
          (g = A[20]),
          (m = A[21]))
      return (
        A[61] !== t || A[62] !== l
          ? ((x = (0, a.jsx)("ul", { className: t, children: l })), (A[61] = t), (A[62] = l), (A[63] = x))
          : (x = A[63]),
        A[64] !== E
          ? ((v = (0, a.jsx)("div", { className: "self-start", children: E })), (A[64] = E), (A[65] = v))
          : (v = A[65]),
        A[66] !== x ||
        A[67] !== v ||
        A[68] !== i ||
        A[69] !== o ||
        A[70] !== n ||
        A[71] !== r ||
        A[72] !== p ||
        A[73] !== g
          ? ((b = (0, a.jsxs)("section", { className: i, children: [o, n, r, p, g, x, v] })),
            (A[66] = x),
            (A[67] = v),
            (A[68] = i),
            (A[69] = o),
            (A[70] = n),
            (A[71] = r),
            (A[72] = p),
            (A[73] = g),
            (A[74] = b))
          : (b = A[74]),
        A[75] !== M ? ((w = (0, a.jsx)(O, { school: M })), (A[75] = M), (A[76] = w)) : (w = A[76]),
        A[77] !== b || A[78] !== w || A[79] !== m
          ? ((_ = (0, a.jsxs)(a.Fragment, { children: [m, b, w] })), (A[77] = b), (A[78] = w), (A[79] = m), (A[80] = _))
          : (_ = A[80]),
        _
      )
    }
    function W(e, t) {
      return null == e.target_date
        ? +(null != t.target_date)
        : null == t.target_date
          ? -1
          : e.target_date.localeCompare(t.target_date)
    }
    function Q(e) {
      let t,
        l,
        i,
        h,
        g,
        m,
        x,
        y,
        b,
        j = (0, s.c)(39),
        { item: A, disabled: M, onToggle: C, onOpen: P, onAction: N, compact: F, analyticsSurface: S } = e,
        T = void 0 !== F && F,
        E = void 0 === S ? "school_tasks" : S,
        G = (0, d.gh)(I.u),
        $ = (0, c.useId)(),
        z = (0, u.A)()
      ;(j[0] !== E || j[1] !== A.id || j[2] !== A.target_date || j[3] !== G
        ? ((t = (e) => (null == A.target_date ? void 0 : (0, f.zk)(G, e, { id: A.id, kind: "task", surface: E }))),
          (j[0] = E),
          (j[1] = A.id),
          (j[2] = A.target_date),
          (j[3] = G),
          (j[4] = t))
        : (t = j[4]),
        j[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, a.jsx)(w.I, { asset: n, className: "shrink-0 text-tertiary" })), (j[5] = l))
          : (l = j[5]),
        j[6] !== E ||
        j[7] !== $ ||
        j[8] !== A.completed ||
        j[9] !== A.id ||
        j[10] !== A.target_date ||
        j[11] !== A.title ||
        j[12] !== P ||
        j[13] !== G
          ? ((i =
              null == P
                ? (0, a.jsx)("span", {
                    id: $,
                    className: (0, r.A)("text-base break-words", A.completed && "text-tertiary line-through"),
                    children: A.title,
                  })
                : (0, a.jsx)("button", {
                    id: $,
                    type: "button",
                    onClick: (e) => {
                      ;(null != A.target_date && (0, f.j2)(G, { id: A.id, kind: "task", surface: E }),
                        P(e.currentTarget))
                    },
                    className: (0, r.A)(
                      "cursor-interaction text-start text-base break-words select-none focus-visible:outline-auto",
                      A.completed && "text-tertiary line-through",
                    ),
                    children: A.title,
                  })),
            (j[6] = E),
            (j[7] = $),
            (j[8] = A.completed),
            (j[9] = A.id),
            (j[10] = A.target_date),
            (j[11] = A.title),
            (j[12] = P),
            (j[13] = G),
            (j[14] = i))
          : (i = j[14]),
        j[15] !== A.target_date
          ? ((h =
              null != A.target_date &&
              (0, a.jsx)("p", {
                className: "text-sm text-secondary",
                children: (0, a.jsx)(p.XU, {
                  value: new Date(`${A.target_date}T12:00:00Z`),
                  timeZone: "UTC",
                  month: "short",
                  day: "numeric",
                }),
              })),
            (j[15] = A.target_date),
            (j[16] = h))
          : (h = j[16]),
        j[17] !== i || j[18] !== h
          ? ((g = (0, a.jsxs)("div", { className: "flex min-w-0 flex-1 flex-col gap-1", children: [i, h] })),
            (j[17] = i),
            (j[18] = h),
            (j[19] = g))
          : (g = j[19]),
        j[20] !== M || j[21] !== A || j[22] !== N || j[23] !== C
          ? ((m = null != N && null != C && (0, a.jsx)(R.a, { item: A, disabled: M, onAction: N, onToggle: C })),
            (j[20] = M),
            (j[21] = A),
            (j[22] = N),
            (j[23] = C),
            (j[24] = m))
          : (m = j[24]),
        j[25] !== M || j[26] !== $ || j[27] !== z || j[28] !== A.completed || j[29] !== C
          ? ((x =
              null == C
                ? (0, a.jsx)("span", {
                    role: "img",
                    "aria-label": A.completed
                      ? z.formatMessage({
                          id: "chatgpt.college_plan.sharing.task.status.complete",
                          defaultMessage: "Completed",
                        })
                      : z.formatMessage({
                          id: "chatgpt.college_plan.sharing.task.status.incomplete",
                          defaultMessage: "Not completed",
                        }),
                    children: A.completed
                      ? (0, a.jsx)(k.jFD, {})
                      : (0, a.jsx)(w.I, { asset: o, className: "text-tertiary" }),
                  })
                : (0, a.jsx)(v.S, {
                    "aria-labelledby": $,
                    variant: "task",
                    checked: A.completed,
                    disabled: M,
                    onCheckedChange: C,
                  })),
            (j[25] = M),
            (j[26] = $),
            (j[27] = z),
            (j[28] = A.completed),
            (j[29] = C),
            (j[30] = x))
          : (x = j[30]),
        j[31] !== t || j[32] !== g || j[33] !== m || j[34] !== x
          ? ((y = (0, a.jsxs)("div", {
              ref: t,
              className: "group relative flex items-center gap-4 p-4",
              children: [l, g, m, x],
            })),
            (j[31] = t),
            (j[32] = g),
            (j[33] = m),
            (j[34] = x),
            (j[35] = y))
          : (y = j[35]))
      let B = y
      return (
        j[36] !== T || j[37] !== B
          ? ((b = T ? B : (0, a.jsx)(_.zU, { variant: "artifact-list", children: B })),
            (j[36] = T),
            (j[37] = B),
            (j[38] = b))
          : (b = j[38]),
        b
      )
    }
    let V = (0, p.YK)({
      all: { id: "collegePlan.school.filter.all", defaultMessage: "All" },
      "in-progress": { id: "collegePlan.school.filter.inProgress", defaultMessage: "In progress" },
      completed: { id: "collegePlan.school.filter.completed", defaultMessage: "Completed" },
    })
  },
  Z41o(e, t, l) {
    l.d(t, { u: () => T })
    var a = l("alUj"),
      s = l("niyd"),
      i = l("fo2r"),
      o = l("AApV"),
      n = l("Uokk"),
      r = l("SPnB"),
      d = l("bxvp"),
      c = l("hsIu"),
      u = l("ygO2"),
      h = l("bVeK"),
      p = l("OWtl"),
      g = l("Kh43"),
      m = l("ULZ9"),
      f = l("on57"),
      x = l("VsZQ"),
      y = l("H5Qk"),
      v = l("Niy1"),
      b = l("fUne"),
      j = l("mUDD"),
      w = l("zLIa"),
      k = l("v2mk"),
      _ = l("a6Zv"),
      A = l("WbSP")
    function I(e) {
      let t,
        l,
        r,
        d,
        c,
        I,
        M,
        C,
        P,
        N,
        F,
        S,
        T,
        E,
        G,
        $,
        z,
        B,
        O,
        D,
        U,
        R,
        q,
        H,
        K,
        L,
        Z,
        W,
        Q,
        V,
        X = (0, s.c)(124),
        {
          intent: Y,
          schoolId: J,
          disabled: ee,
          pending: et,
          unconfirmed: el,
          onRefresh: ea,
          refreshing: es,
          onClose: ei,
          onReturnFocus: eo,
          onSubmit: en,
        } = e,
        er = void 0 !== ee && ee,
        ed = void 0 !== es && es,
        ec = (0, i.gh)(p.u),
        [eu] = (0, o.useState)(Y),
        [eh, ep] = (0, o.useState)("view" !== Y.type || er ? Y.type : "edit")
      "view" !== eh || er || ep("edit")
      let eg = "create" === eu.type ? null : eu.item,
        [em, ef] = (0, o.useState)(eg?.title ?? ""),
        [ex, ey] = (0, o.useState)(eg?.details ?? ""),
        [ev, eb] = (0, o.useState)(eg?.target_date ?? null),
        [ej, ew] = (0, o.useState)(null),
        ek = (0, _.Y)(),
        e_ = (0, x.A)(),
        eA = (0, o.useId)(),
        eI = er || et || el
      X[0] !== em ? ((t = Array.from(em.trim())), (X[0] = em), (X[1] = t)) : (t = X[1])
      let eM = t.length > 300
      X[2] !== ex ? ((l = Array.from(ex)), (X[2] = ex), (X[3] = l)) : (l = X[3])
      let eC = l.length > 4e3
      X[4] !== eC || X[5] !== em || X[6] !== eM
        ? ((r = !!em.trim() && !eM && !eC), (X[4] = eC), (X[5] = em), (X[6] = eM), (X[7] = r))
        : (r = X[7])
      let eP = r
      X[8] !== ex ? ((d = ex.trim() ? ex : null), (X[8] = ex), (X[9] = d)) : (d = X[9])
      let eN = d
      X[10] !== ev || X[11] !== eg || X[12] !== eN || X[13] !== em
        ? ((c = null == eg || em.trim() !== eg.title || eN !== (eg.details ?? null) || ev !== (eg.target_date ?? null)),
          (X[10] = ev),
          (X[11] = eg),
          (X[12] = eN),
          (X[13] = em),
          (X[14] = c))
        : (c = X[14])
      let eF = c,
        eS = "create" !== Y.type && !!Y.item.completed,
        eT = !eP || !eF,
        eE = ek ? "dark" : "light",
        eG = "edit" === eh && null != eg && !el,
        e$ = ej ?? void 0,
        ez = (0, k.E)(eh, "create", "edit") ? "xwide" : "medium",
        eB = !et
      X[15] !== ei || X[16] !== et
        ? ((I = (e) => {
            e || et || ei()
          }),
          (X[15] = ei),
          (X[16] = et),
          (X[17] = I))
        : (I = X[17])
      let eO = "delete" === eh ? `${eA}-description` : void 0
      ;(X[18] !== eo
        ? ((M = (e) => {
            eo && (e.preventDefault(), eo())
          }),
          (X[18] = eo),
          (X[19] = M))
        : (M = X[19]),
        X[20] !== eO || X[21] !== M
          ? ((C = { "aria-describedby": eO, onCloseAutoFocus: M }), (X[20] = eO), (X[21] = M), (X[22] = C))
          : (C = X[22]),
        X[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((P = (0, f.A)("isolate", "body-mzA870")), (X[23] = P))
          : (P = X[23]),
        X[24] !== ev ||
        X[25] !== eg ||
        X[26] !== eI ||
        X[27] !== eh ||
        X[28] !== eN ||
        X[29] !== en ||
        X[30] !== eT ||
        X[31] !== J ||
        X[32] !== em
          ? ((N = (e) => {
              if ((e.preventDefault(), eI || "view" === eh)) return
              if ("delete" === eh && null != eg) return void en({ type: "delete", id: eg.id })
              if (eT) return
              if ("create" === eh)
                return void en({
                  type: "create",
                  body: { title: em.trim(), details: eN, target_date: ev, school_ids: null == J ? [] : [J] },
                })
              if (null == eg) return
              let t = {}
              ;(em.trim() !== eg.title && (t.title = em.trim()),
                eN !== (eg.details ?? null) && (t.details = eN),
                ev !== (eg.target_date ?? null) && (t.target_date = ev),
                en({ type: "edit", id: eg.id, body: t }))
            }),
            (X[24] = ev),
            (X[25] = eg),
            (X[26] = eI),
            (X[27] = eh),
            (X[28] = eN),
            (X[29] = en),
            (X[30] = eT),
            (X[31] = J),
            (X[32] = em),
            (X[33] = N))
          : (N = X[33]))
      let eD = "view" === eh && eg?.title
      return (
        X[34] !== eh
          ? ((F = "create" === eh && (0, a.jsx)(n.A, { id: "collegePlan.task.add", defaultMessage: "Add task" })),
            (X[34] = eh),
            (X[35] = F))
          : (F = X[35]),
        X[36] !== eh
          ? ((S =
              "edit" === eh &&
              (0, a.jsx)(n.A, { id: "collegePlan.task.detailsTitle", defaultMessage: "Task details" })),
            (X[36] = eh),
            (X[37] = S))
          : (S = X[37]),
        X[38] !== eh
          ? ((T =
              "delete" === eh &&
              (0, a.jsx)(n.A, { id: "collegePlan.task.deleteTitle", defaultMessage: "Delete task?" })),
            (X[38] = eh),
            (X[39] = T))
          : (T = X[39]),
        X[40] !== eD || X[41] !== F || X[42] !== S || X[43] !== T
          ? ((E = (0, a.jsx)(j.c7, {
              titleClassName: "heading-qB88tZ",
              title: (0, a.jsxs)(b.L3, { className: "select-none", children: [eD, F, S, T] }),
            })),
            (X[40] = eD),
            (X[41] = F),
            (X[42] = S),
            (X[43] = T),
            (X[44] = E))
          : (E = X[44]),
        X[45] !== eg || X[46] !== eh || X[47] !== ec
          ? ((G = (e) =>
              eg?.target_date == null || "delete" === eh
                ? void 0
                : (0, v.zk)(ec, e, { id: eg.id, kind: "task", surface: "task_detail" })),
            (X[45] = eg),
            (X[46] = eh),
            (X[47] = ec),
            (X[48] = G))
          : (G = X[48]),
        X[49] !== eg || X[50] !== eh
          ? (($ =
              "view" === eh &&
              null != eg &&
              (0, a.jsxs)(a.Fragment, {
                children: [
                  null != eg.details &&
                    (0, a.jsx)("p", { className: "break-words whitespace-pre-wrap", children: eg.details }),
                  (0, a.jsx)("p", {
                    className: "text-sm text-secondary",
                    children:
                      null == eg.target_date
                        ? (0, a.jsx)(n.A, { id: "collegePlan.task.unknownDate", defaultMessage: "No date saved" })
                        : (0, a.jsx)(n.A, {
                            id: "collegePlan.task.targetDate",
                            defaultMessage: "Target date: {date}",
                            values: {
                              date: (0, a.jsx)(y.XU, {
                                value: new Date(`${eg.target_date}T12:00:00Z`),
                                timeZone: "UTC",
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              }),
                            },
                          }),
                  }),
                  (0, a.jsx)(A.Z, { citations: eg.citations, schoolIds: eg.school_ids, modal: !0 }),
                ],
              })),
            (X[49] = eg),
            (X[50] = eh),
            (X[51] = $))
          : ($ = X[51]),
        X[52] !== eA || X[53] !== eg?.title || X[54] !== eh
          ? ((z =
              "delete" === eh &&
              (0, a.jsx)(b.rr, {
                id: `${eA}-description`,
                children: (0, a.jsx)(n.A, {
                  id: "collegePlan.task.deleteDescription",
                  defaultMessage:
                    "Delete \u201C{title}\u201D from your plan and every school linked to it? This can\u2019t be undone.",
                  values: { title: eg?.title },
                }),
              })),
            (X[52] = eA),
            (X[53] = eg?.title),
            (X[54] = eh),
            (X[55] = z))
          : (z = X[55]),
        X[56] !== ev ||
        X[57] !== ex ||
        X[58] !== eC ||
        X[59] !== eA ||
        X[60] !== e_ ||
        X[61] !== eg ||
        X[62] !== eI ||
        X[63] !== eh ||
        X[64] !== em ||
        X[65] !== eM
          ? ((B =
              (0, k.E)(eh, "create", "edit") &&
              (0, a.jsxs)(a.Fragment, {
                children: [
                  (0, a.jsxs)("div", {
                    className: "flex flex-col gap-3 rounded-2xl border border-default p-4",
                    children: [
                      (0, a.jsxs)("div", {
                        className: (0, f.A)("flex flex-col gap-2", "title-fWCEVA"),
                        children: [
                          (0, a.jsx)("label", {
                            className: "select-none",
                            htmlFor: `${eA}-title`,
                            children: (0, a.jsx)(n.A, { id: "collegePlan.task.name", defaultMessage: "Title" }),
                          }),
                          (0, a.jsx)(w.pd, {
                            id: `${eA}-title`,
                            variant: "plain",
                            autoFocus: !0,
                            name: "title",
                            required: !0,
                            disabled: eI,
                            value: em,
                            "aria-invalid": eM,
                            "aria-describedby": eM ? `${eA}-title-error` : void 0,
                            onChange: (e) => ef(e.target.value),
                          }),
                          eM &&
                            (0, a.jsx)("span", {
                              id: `${eA}-title-error`,
                              className: "text-sm text-danger",
                              role: "alert",
                              children: (0, a.jsx)(n.A, {
                                id: "collegePlan.task.titleTooLong",
                                defaultMessage: "Use a title with {limit, number} characters or fewer",
                                values: { limit: 300 },
                              }),
                            }),
                        ],
                      }),
                      (0, a.jsx)("div", {
                        className: "flex h-4 items-center",
                        "aria-hidden": !0,
                        children: (0, a.jsx)("div", { className: "w-80 max-w-full border-t border-default" }),
                      }),
                      (0, a.jsxs)("div", {
                        className: (0, f.A)("flex flex-col gap-2", "description-Hx5_p6"),
                        children: [
                          (0, a.jsx)("label", {
                            className: "select-none",
                            htmlFor: `${eA}-details`,
                            children: (0, a.jsx)(n.A, {
                              id: "collegePlan.task.description",
                              defaultMessage: "Description",
                            }),
                          }),
                          (0, a.jsx)(w.TM, {
                            id: `${eA}-details`,
                            variant: "plain",
                            rows: 1,
                            name: "details",
                            disabled: eI,
                            value: ex,
                            "aria-invalid": eC,
                            "aria-describedby": eC ? `${eA}-details-error` : void 0,
                            onChange: (e) => ey(e.target.value),
                          }),
                          eC &&
                            (0, a.jsx)("span", {
                              id: `${eA}-details-error`,
                              className: "text-sm text-danger",
                              role: "alert",
                              children: (0, a.jsx)(n.A, {
                                id: "collegePlan.task.detailsTooLong",
                                defaultMessage: "Use a description with {limit, number} characters or fewer",
                                values: { limit: 4e3 },
                              }),
                            }),
                        ],
                      }),
                      (0, a.jsx)("div", {
                        className: "flex h-4 items-center",
                        "aria-hidden": !0,
                        children: (0, a.jsx)("div", { className: "w-80 max-w-full border-t border-default" }),
                      }),
                      (0, a.jsxs)("div", {
                        className: "flex flex-col gap-2",
                        children: [
                          (0, a.jsx)("label", {
                            className: "select-none",
                            htmlFor: `${eA}-date`,
                            children: (0, a.jsx)(n.A, { id: "collegePlan.task.date", defaultMessage: "Due date" }),
                          }),
                          (0, a.jsxs)("div", {
                            className: "flex items-center gap-3",
                            children: [
                              (0, a.jsx)(g.l, {
                                id: `${eA}-date`,
                                variant: "ghost",
                                size: "2xl",
                                dropdownIconType: "none",
                                triggerClassName: "date-PjJarq",
                                locale: e_.locale,
                                valueType: "date",
                                value: null == ev ? null : new Date(`${ev}T12:00:00`),
                                onChange: (e) =>
                                  eb(
                                    null == e
                                      ? null
                                      : new Intl.DateTimeFormat("en-CA", {
                                          year: "numeric",
                                          month: "2-digit",
                                          day: "2-digit",
                                        }).format(e),
                                  ),
                                disabled: eI,
                                placeholder: e_.formatMessage({
                                  id: "collegePlan.task.selectDate",
                                  defaultMessage: "Select date",
                                }),
                                triggerDateFormat: "MMM d, yyyy",
                              }),
                              null != ev &&
                                (0, a.jsx)(u.$, {
                                  type: "button",
                                  size: "iconSm",
                                  color: "ghost",
                                  disabled: eI,
                                  onClick: () => eb(null),
                                  "aria-label": e_.formatMessage({
                                    id: "collegePlan.task.clearDate",
                                    defaultMessage: "Clear date",
                                  }),
                                  children: (0, a.jsx)(h.Gmf, {}),
                                }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  eg?.citations != null &&
                    eg.citations.length > 0 &&
                    (0, a.jsxs)("section", {
                      className: (0, f.A)(
                        "flex flex-col gap-3 rounded-2xl border border-default p-4",
                        "sources-Irx4b2",
                      ),
                      "aria-labelledby": `${eA}-sources`,
                      children: [
                        (0, a.jsx)("h3", {
                          id: `${eA}-sources`,
                          className: "text-base leading-5.25 font-medium select-none",
                          children: (0, a.jsx)(n.A, { id: "collegePlan.task.sources", defaultMessage: "Sources" }),
                        }),
                        (0, a.jsx)(A.Z, {
                          citations: eg.citations,
                          schoolIds: eg.school_ids,
                          modal: !0,
                          variant: "list",
                        }),
                      ],
                    }),
                ],
              })),
            (X[56] = ev),
            (X[57] = ex),
            (X[58] = eC),
            (X[59] = eA),
            (X[60] = e_),
            (X[61] = eg),
            (X[62] = eI),
            (X[63] = eh),
            (X[64] = em),
            (X[65] = eM),
            (X[66] = B))
          : (B = X[66]),
        X[67] !== el
          ? ((O =
              el &&
              (0, a.jsx)("p", {
                role: "alert",
                className: "text-secondary",
                children: (0, a.jsx)(n.A, {
                  id: "collegePlan.task.unconfirmed",
                  defaultMessage:
                    "This request may have been saved. Close and review your refreshed tasks before making another change.",
                }),
              })),
            (X[67] = el),
            (X[68] = O))
          : (O = X[68]),
        X[69] !== G || X[70] !== $ || X[71] !== z || X[72] !== B || X[73] !== O
          ? ((D = (0, a.jsxs)("div", { ref: G, className: "flex flex-col gap-4 py-4", children: [$, z, B, O] })),
            (X[69] = G),
            (X[70] = $),
            (X[71] = z),
            (X[72] = B),
            (X[73] = O),
            (X[74] = D))
          : (D = X[74]),
        X[75] !== ea || X[76] !== et || X[77] !== ed
          ? ((U =
              null != ea &&
              (0, a.jsx)(u.$, {
                type: "button",
                color: "secondary",
                loading: ed,
                disabled: et || ed,
                onClick: ea,
                children: (0, a.jsx)(n.A, { id: "collegePlan.task.refresh", defaultMessage: "Refresh tasks" }),
              })),
            (X[75] = ea),
            (X[76] = et),
            (X[77] = ed),
            (X[78] = U))
          : (U = X[78]),
        X[79] !== eu.type || X[80] !== eh || X[81] !== ei || X[82] !== et || X[83] !== el
          ? ((R =
              ((0, k.E)(eh, "view", "delete") || el) &&
              (0, a.jsxs)(u.$, {
                radius: "full",
                type: "button",
                color: "secondary",
                disabled: et,
                autoFocus: "delete" === eh,
                onClick: () => {
                  "delete" !== eh || "delete" === eu.type || el ? ei() : ep("edit")
                },
                children: [
                  el && (0, a.jsx)(n.A, { id: "collegePlan.task.review", defaultMessage: "Close and review tasks" }),
                  !el &&
                    "view" === eh &&
                    (0, a.jsx)(n.A, { id: "collegePlan.task.closeDetails", defaultMessage: "Close" }),
                  !el &&
                    "delete" === eh &&
                    (0, a.jsx)(n.A, { id: "collegePlan.task.cancel", defaultMessage: "Cancel" }),
                ],
              })),
            (X[79] = eu.type),
            (X[80] = eh),
            (X[81] = ei),
            (X[82] = et),
            (X[83] = el),
            (X[84] = R))
          : (R = X[84]),
        X[85] !== eG || X[86] !== eI
          ? ((q =
              eG &&
              (0, a.jsx)(u.$, {
                className: "me-auto",
                radius: "full",
                type: "button",
                color: "dangerOutline",
                disabled: eI,
                onClick: () => ep("delete"),
                children: (0, a.jsx)(n.A, { id: "collegePlan.task.delete", defaultMessage: "Delete task" }),
              })),
            (X[85] = eG),
            (X[86] = eI),
            (X[87] = q))
          : (q = X[87]),
        X[88] !== eG || X[89] !== eS || X[90] !== eg || X[91] !== eI || X[92] !== en
          ? ((H =
              eG &&
              (0, a.jsx)(u.$, {
                radius: "full",
                type: "button",
                color: "outlineGhost",
                disabled: eI,
                onClick: () => en({ type: "edit", id: eg.id, body: { completed: !eS } }),
                children: eS
                  ? (0, a.jsx)(n.A, { id: "collegePlan.task.markIncomplete", defaultMessage: "Mark as incomplete" })
                  : (0, a.jsx)(n.A, { id: "collegePlan.task.markComplete", defaultMessage: "Mark as complete" }),
              })),
            (X[88] = eG),
            (X[89] = eS),
            (X[90] = eg),
            (X[91] = eI),
            (X[92] = en),
            (X[93] = H))
          : (H = X[93]),
        X[94] !== eI || X[95] !== eh || X[96] !== et || X[97] !== eT || X[98] !== el
          ? ((K =
              !el &&
              "view" !== eh &&
              (0, a.jsx)(u.$, {
                radius: "full",
                type: "submit",
                color: "delete" === eh ? "danger" : "primary",
                loading: et,
                disabled: eI || ("delete" !== eh && eT),
                children:
                  "delete" === eh
                    ? (0, a.jsx)(n.A, { id: "collegePlan.task.delete", defaultMessage: "Delete task" })
                    : (0, a.jsx)(n.A, { id: "collegePlan.task.save", defaultMessage: "Save" }),
              })),
            (X[94] = eI),
            (X[95] = eh),
            (X[96] = et),
            (X[97] = eT),
            (X[98] = el),
            (X[99] = K))
          : (K = X[99]),
        X[100] !== R || X[101] !== q || X[102] !== H || X[103] !== K
          ? ((L = (0, a.jsxs)(j.Es, { className: "footer-Fli1Fb", expandSingleButton: !1, children: [R, q, H, K] })),
            (X[100] = R),
            (X[101] = q),
            (X[102] = H),
            (X[103] = K),
            (X[104] = L))
          : (L = X[104]),
        X[105] !== N || X[106] !== E || X[107] !== D || X[108] !== U || X[109] !== L || X[110] !== eE
          ? ((Z = (0, a.jsxs)(j.R4, {
              as: "form",
              size: "viewport",
              className: P,
              "data-theme": eE,
              onSubmit: N,
              children: [E, D, U, L],
            })),
            (X[105] = N),
            (X[106] = E),
            (X[107] = D),
            (X[108] = U),
            (X[109] = L),
            (X[110] = eE),
            (X[111] = Z))
          : (Z = X[111]),
        X[112] !== eE
          ? ((W = (0, a.jsx)("div", { ref: ew, "data-theme": eE })), (X[112] = eE), (X[113] = W))
          : (W = X[113]),
        X[114] !== eB || X[115] !== I || X[116] !== C || X[117] !== Z || X[118] !== W || X[119] !== ez
          ? ((Q = (0, a.jsxs)(b.lG, {
              open: !0,
              variant: "opaque",
              size: ez,
              radius: "compact",
              dialogCloseClassName: "close-KpNty0",
              contentOverflow: "visible",
              showDialogClose: eB,
              onOpenChange: I,
              contentProps: C,
              children: [Z, W],
            })),
            (X[114] = eB),
            (X[115] = I),
            (X[116] = C),
            (X[117] = Z),
            (X[118] = W),
            (X[119] = ez),
            (X[120] = Q))
          : (Q = X[120]),
        X[121] !== Q || X[122] !== e$
          ? ((V = (0, a.jsx)(m.z, { radixPortalContainer: e$, children: Q })),
            (X[121] = Q),
            (X[122] = e$),
            (X[123] = V))
          : (V = X[123]),
        V
      )
    }
    var M = l("pXr8"),
      C = l("Kwur"),
      P = l("XZh4"),
      N = l("zeuB")
    let F = (0, i.c4)(p.u, ({ accountId: e, userId: t, planId: l, source: a }, { scope: s }) => {
      let i = () =>
        s.get(r.chatGptAuthenticatedAccountId$) === e &&
        s.get(r.chatGptAuthenticatedUserId$) === t &&
        s.query.getData(c.pH)?.plan_id === l &&
        s.get(d.E$)
      return {
        mutationKey: ["college-plan-task-edit", e, t, l, a],
        retry: !1,
        networkMode: "always",
        mutationFn: async (o) => {
          if (null == e || null == t || null == l || !i()) return "stale"
          let n = { additionalHeaders: { "ChatGPT-Account-ID": e }, expectedIdentity: { accountId: e, userId: t } }
          try {
            return (
              "create" === o.type
                ? await C.Request.safePost("/college-plan/items", { ...n, retry: !1, requestBody: o.body })
                : "edit" === o.type
                  ? await C.Request.safePatch("/college-plan/items/{item_id}", {
                      ...n,
                      retry: !1,
                      parameters: { path: { item_id: o.id } },
                      requestBody: o.body,
                    })
                  : await C.Request.safeDelete("/college-plan/items/{item_id}", {
                      ...n,
                      retry: !1,
                      parameters: { path: { item_id: o.id } },
                    }),
              "saved"
            )
          } catch {
            if (!i()) return "stale"
            if ("create" === o.type) return "unconfirmed"
            try {
              if ((await s.query.cancel(N.H, o.id, { exact: !0 }), !i())) return "stale"
              let e = await s.queryClient.fetchQuery({ ...s.query.getOptions(N.H, o.id), staleTime: 0 })
              if (!i()) return "stale"
              if (null != e)
                return "edit" === o.type &&
                  (void 0 === o.body.title || e.title === o.body.title) &&
                  (void 0 === o.body.details || (e.details ?? null) === o.body.details) &&
                  (void 0 === o.body.target_date || (e.target_date ?? null) === o.body.target_date) &&
                  (void 0 === o.body.completed || e.completed === o.body.completed)
                  ? "saved"
                  : "unconfirmed"
              return "delete" === o.type ? "saved" : "unconfirmed"
            } catch {
              return i() ? "unconfirmed" : "stale"
            }
          } finally {
            await (0, P.ls)(s, { accountId: e, userId: t, planId: l }, a).catch(() => {})
          }
        },
      }
    })
    var S = l("Wl5X")
    function T(e) {
      let t,
        l,
        o = (0, s.c)(17),
        { source: n, items: u, dataUpdatedAt: h, disabled: p, onRefresh: g, refreshing: m, children: f } = e,
        x = (0, i.Ul)(r.chatGptAuthenticatedAccountId$),
        y = (0, i.Ul)(r.chatGptAuthenticatedUserId$),
        { data: v } = (0, i.Ul)(c.pH),
        b = (0, i.Ul)(d.E$)
      o[0] !== x || o[1] !== b || o[2] !== v?.plan_id || o[3] !== y
        ? ((t = JSON.stringify([x, y, v?.plan_id, b])),
          (o[0] = x),
          (o[1] = b),
          (o[2] = v?.plan_id),
          (o[3] = y),
          (o[4] = t))
        : (t = o[4])
      let j = v?.plan_id,
        w = p || !b || null == x || null == y || null == v
      return (
        o[5] !== x ||
        o[6] !== f ||
        o[7] !== h ||
        o[8] !== u ||
        o[9] !== g ||
        o[10] !== m ||
        o[11] !== n ||
        o[12] !== t ||
        o[13] !== j ||
        o[14] !== w ||
        o[15] !== y
          ? ((l = (0, a.jsx)(
              E,
              {
                source: n,
                items: u,
                dataUpdatedAt: h,
                onRefresh: g,
                refreshing: m,
                accountId: x,
                userId: y,
                planId: j,
                disabled: w,
                children: f,
              },
              t,
            )),
            (o[5] = x),
            (o[6] = f),
            (o[7] = h),
            (o[8] = u),
            (o[9] = g),
            (o[10] = m),
            (o[11] = n),
            (o[12] = t),
            (o[13] = j),
            (o[14] = w),
            (o[15] = y),
            (o[16] = l))
          : (l = o[16]),
        l
      )
    }
    function E(e) {
      let t,
        l,
        r,
        d,
        c,
        g,
        m,
        f,
        x,
        y = (0, s.c)(48),
        {
          accountId: v,
          userId: b,
          planId: j,
          source: w,
          items: k,
          dataUpdatedAt: _,
          disabled: A,
          onRefresh: C,
          refreshing: P,
          children: T,
        } = e,
        E = (0, i.gh)(p.u),
        [$, z] = (0, o.useState)(null)
      y[0] !== v || y[1] !== j || y[2] !== w || y[3] !== b
        ? ((t = { accountId: v, userId: b, planId: j, source: w }),
          (y[0] = v),
          (y[1] = j),
          (y[2] = w),
          (y[3] = b),
          (y[4] = t))
        : (t = y[4])
      let { mutateAsync: B, isPending: O } = (0, i._U)(F, t),
        [D, U] = (0, o.useState)(!1),
        R = null != $ && "create" !== $.type ? $.item.id : void 0
      y[5] !== R || y[6] !== k
        ? ((l = k?.find((e) => {
            let { id: t } = e
            return t === R
          })),
          (y[5] = R),
          (y[6] = k),
          (y[7] = l))
        : (l = y[7])
      let q = l,
        H = null != R && null != k && null == q,
        K = H && !A && !O && !D
      y[8] !== K ? ((r = { enabled: K }), (y[8] = K), (y[9] = r)) : (r = y[9])
      let { data: L, dataUpdatedAt: Z, isPending: W, isFetching: Q, isError: V, refetch: X } = (0, i._U)(N.H, R, r),
        Y = H && (W || Q || V || null == L),
        J = q ?? (H && !V ? L : void 0),
        ee = null != q ? _ : Z
      A ||
        Y ||
        O ||
        null == $ ||
        "create" === $.type ||
        null == J ||
        ee === $.readAt ||
        z({ ...$, item: J, readAt: ee })
      let et = (0, o.useRef)(!1),
        [el, ea] = (0, o.useState)(null),
        es = (0, o.useRef)(null)
      y[10] !== A || y[11] !== O
        ? ((d = (e) => {
            A || O || (ea(e), U(!1), z({ type: "create" }))
          }),
          (y[10] = A),
          (y[11] = O),
          (y[12] = d))
        : (d = y[12])
      let ei = d
      return (
        y[13] !== A || y[14] !== O || y[15] !== ei || y[16] !== w
          ? ((c =
              "string" == typeof w
                ? (0, a.jsxs)(u.$, {
                    ref: es,
                    type: "button",
                    color: "outlineSurface",
                    size: "detailAction",
                    radius: "full",
                    disabled: A || O,
                    onClick: () => ei(es.current),
                    children: [
                      (0, a.jsx)(h.ONy, {}),
                      (0, a.jsx)(n.A, { id: "collegePlan.task.add", defaultMessage: "Add task" }),
                    ],
                  })
                : (0, a.jsx)(M.Y, { triggerRef: es, disabled: A || O, onCreate: () => ei(es.current) })),
            (y[13] = A),
            (y[14] = O),
            (y[15] = ei),
            (y[16] = w),
            (y[17] = c))
          : (c = y[17]),
        y[18] !== _ || y[19] !== A || y[20] !== O
          ? ((g = (e, t, l) => {
              let a = void 0 === l ? "view" : l
              ;("view" !== a && (A || O)) || (ea(t), U(!1), z({ type: a, item: e, readAt: _ }))
            }),
            (y[18] = _),
            (y[19] = A),
            (y[20] = O),
            (y[21] = g))
          : (g = y[21]),
        y[22] !== T || y[23] !== ei || y[24] !== c || y[25] !== g
          ? ((m = T({ addTask: c, onCreateTask: ei, onOpenTask: g })),
            (y[22] = T),
            (y[23] = ei),
            (y[24] = c),
            (y[25] = g),
            (y[26] = m))
          : (m = y[26]),
        y[27] !== $ ||
        y[28] !== A ||
        y[29] !== Q ||
        y[30] !== O ||
        y[31] !== B ||
        y[32] !== H ||
        y[33] !== C ||
        y[34] !== Y ||
        y[35] !== V ||
        y[36] !== W ||
        y[37] !== X ||
        y[38] !== P ||
        y[39] !== L ||
        y[40] !== E ||
        y[41] !== w ||
        y[42] !== el ||
        y[43] !== D
          ? ((f =
              null != $ &&
              (0, a.jsx)(I, {
                intent: $,
                schoolId: "string" == typeof w ? w : void 0,
                disabled: A || Y,
                onRefresh: C ?? (H && (V || (!W && null == L)) ? () => void X() : void 0),
                refreshing: P || Q,
                pending: O,
                unconfirmed: D,
                onClose: () => z(null),
                onReturnFocus: () => {
                  el?.isConnected
                    ? el.focus()
                    : (
                        es.current ??
                        document.getElementById(
                          "string" != typeof w && w.preview && E.get(S.r, w).data?.pages.every(G)
                            ? "college-schools"
                            : "college-view-timeline",
                        ) ??
                        document.getElementById("college-schools")
                      )?.focus()
                },
                onSubmit: (e) => {
                  A ||
                    Y ||
                    et.current ||
                    D ||
                    ((et.current = !0),
                    B(e)
                      .then((t) => {
                        "unconfirmed" === t
                          ? U(!0)
                          : "saved" === t && "edit" === e.type && void 0 !== e.body.completed
                            ? z((t) =>
                                null != t && "create" !== t.type && t.item.id === e.id
                                  ? { ...t, item: { ...t.item, completed: e.body.completed } }
                                  : t,
                              )
                            : z(null)
                      })
                      .finally(() => {
                        et.current = !1
                      }))
                },
              })),
            (y[27] = $),
            (y[28] = A),
            (y[29] = Q),
            (y[30] = O),
            (y[31] = B),
            (y[32] = H),
            (y[33] = C),
            (y[34] = Y),
            (y[35] = V),
            (y[36] = W),
            (y[37] = X),
            (y[38] = P),
            (y[39] = L),
            (y[40] = E),
            (y[41] = w),
            (y[42] = el),
            (y[43] = D),
            (y[44] = f))
          : (f = y[44]),
        y[45] !== m || y[46] !== f
          ? ((x = (0, a.jsxs)(a.Fragment, { children: [m, f] })), (y[45] = m), (y[46] = f), (y[47] = x))
          : (x = y[47]),
        x
      )
    }
    function G(e) {
      return 0 === e.items.length
    }
  },
  pXr8(e, t, l) {
    var a = l("alUj"),
      s = l("niyd"),
      i = l("AApV"),
      o = l("VsZQ"),
      n = l("Uokk"),
      r = l("ygO2"),
      d = l("MrQ5"),
      c = l("bVeK")
    l.d(
      t,
      {},
      {
        Y: function (e) {
          let t,
            l,
            u,
            h,
            p,
            g,
            m,
            f,
            x,
            y = (0, s.c)(19),
            { triggerRef: v, disabled: b, onCreate: j, open: w } = e,
            k = (0, o.A)(),
            _ = (0, i.useRef)(!1)
          return (
            y[0] !== j
              ? ((t = (e) => {
                  _.current && (e.preventDefault(), (_.current = !1), j())
                }),
                (y[0] = j),
                (y[1] = t))
              : (t = y[1]),
            y[2] !== k
              ? ((l = k.formatMessage({ id: "collegePlan.timeline.actions", defaultMessage: "Timeline actions" })),
                (y[2] = k),
                (y[3] = l))
              : (l = y[3]),
            y[4] === Symbol.for("react.memo_cache_sentinel") ? ((u = (0, a.jsx)(c.e4G, {})), (y[4] = u)) : (u = y[4]),
            y[5] !== b || y[6] !== l || y[7] !== v
              ? ((h = (0, a.jsx)(r.$, {
                  ref: v,
                  type: "button",
                  color: "ghost",
                  size: "toolbar",
                  uniform: !0,
                  disabled: b,
                  "aria-label": l,
                  children: u,
                })),
                (y[5] = b),
                (y[6] = l),
                (y[7] = v),
                (y[8] = h))
              : (h = y[8]),
            y[9] === Symbol.for("react.memo_cache_sentinel") ? ((p = (0, a.jsx)(c.aRI, {})), (y[9] = p)) : (p = y[9]),
            y[10] === Symbol.for("react.memo_cache_sentinel")
              ? ((g = () => {
                  _.current = !0
                }),
                (m = (0, a.jsx)(n.A, { id: "collegePlan.timeline.addTask", defaultMessage: "Add new task" })),
                (y[10] = g),
                (y[11] = m))
              : ((g = y[10]), (m = y[11])),
            y[12] !== b
              ? ((f = (0, a.jsx)(d.ms.Item, { leftIcon: p, disabled: b, onSelect: g, children: m })),
                (y[12] = b),
                (y[13] = f))
              : (f = y[13]),
            y[14] !== w || y[15] !== t || y[16] !== h || y[17] !== f
              ? ((x = (0, a.jsx)(d.Ab, { align: "end", open: w, onCloseAutoFocus: t, triggerButton: h, children: f })),
                (y[14] = w),
                (y[15] = t),
                (y[16] = h),
                (y[17] = f),
                (y[18] = x))
              : (x = y[18]),
            x
          )
        },
        a: function (e) {
          let t,
            l,
            u,
            h,
            p,
            g,
            m,
            f,
            x,
            y,
            v,
            b,
            j,
            w,
            k,
            _,
            A,
            I = (0, s.c)(35),
            { item: M, disabled: C, onAction: P, onToggle: N, open: F } = e,
            S = (0, o.A)(),
            T = (0, i.useRef)(null),
            E = (0, i.useRef)(null)
          return (
            I[0] !== P
              ? ((t = (e) => {
                  if (null != E.current && null != T.current) {
                    e.preventDefault()
                    let t = E.current
                    ;((E.current = null), P(t, T.current))
                  }
                }),
                (I[0] = P),
                (I[1] = t))
              : (t = I[1]),
            I[2] !== S || I[3] !== M.title
              ? ((l = S.formatMessage(
                  { id: "collegePlan.task.actions", defaultMessage: "Actions for {title}" },
                  { title: M.title },
                )),
                (I[2] = S),
                (I[3] = M.title),
                (I[4] = l))
              : (l = I[4]),
            I[5] === Symbol.for("react.memo_cache_sentinel") ? ((u = (0, a.jsx)(c.e4G, {})), (I[5] = u)) : (u = I[5]),
            I[6] !== l
              ? ((h = (0, a.jsx)(r.$, {
                  ref: T,
                  className:
                    "pointer-events-none opacity-0 group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100 data-[state=open]:pointer-events-auto data-[state=open]:opacity-100 any-pointer-coarse:pointer-events-auto any-pointer-coarse:opacity-100",
                  type: "button",
                  color: "ghost",
                  size: "iconTouch",
                  "aria-label": l,
                  children: u,
                })),
                (I[6] = l),
                (I[7] = h))
              : (h = I[7]),
            I[8] === Symbol.for("react.memo_cache_sentinel") ? ((p = (0, a.jsx)(c.aRI, {})), (I[8] = p)) : (p = I[8]),
            I[9] === Symbol.for("react.memo_cache_sentinel")
              ? ((g = () => {
                  E.current = "edit"
                }),
                (m = (0, a.jsx)(n.A, { id: "collegePlan.task.menu.edit", defaultMessage: "Edit" })),
                (I[9] = g),
                (I[10] = m))
              : ((g = I[9]), (m = I[10])),
            I[11] !== C
              ? ((f = (0, a.jsx)(d.ms.Item, { leftIcon: p, disabled: C, onSelect: g, children: m })),
                (I[11] = C),
                (I[12] = f))
              : (f = I[12]),
            I[13] === Symbol.for("react.memo_cache_sentinel")
              ? ((x = (0, a.jsx)(c.gL9, {})), (I[13] = x))
              : (x = I[13]),
            I[14] !== M.completed || I[15] !== N
              ? ((y = () => N(!M.completed)), (I[14] = M.completed), (I[15] = N), (I[16] = y))
              : (y = I[16]),
            I[17] !== M.completed
              ? ((v = M.completed
                  ? (0, a.jsx)(n.A, { id: "collegePlan.task.menu.incomplete", defaultMessage: "Mark as incomplete" })
                  : (0, a.jsx)(n.A, { id: "collegePlan.task.menu.complete", defaultMessage: "Mark as complete" })),
                (I[17] = M.completed),
                (I[18] = v))
              : (v = I[18]),
            I[19] !== C || I[20] !== y || I[21] !== v
              ? ((b = (0, a.jsx)(d.ms.Item, { leftIcon: x, disabled: C, onSelect: y, children: v })),
                (I[19] = C),
                (I[20] = y),
                (I[21] = v),
                (I[22] = b))
              : (b = I[22]),
            I[23] === Symbol.for("react.memo_cache_sentinel")
              ? ((j = (0, a.jsx)(c.zwW, {})), (I[23] = j))
              : (j = I[23]),
            I[24] === Symbol.for("react.memo_cache_sentinel")
              ? ((w = () => {
                  E.current = "delete"
                }),
                (k = (0, a.jsx)(n.A, { id: "collegePlan.task.menu.delete", defaultMessage: "Delete" })),
                (I[24] = w),
                (I[25] = k))
              : ((w = I[24]), (k = I[25])),
            I[26] !== C
              ? ((_ = (0, a.jsx)(d.ms.Item, {
                  leftIcon: j,
                  tone: "destructive",
                  disabled: C,
                  onSelect: w,
                  children: k,
                })),
                (I[26] = C),
                (I[27] = _))
              : (_ = I[27]),
            I[28] !== F || I[29] !== t || I[30] !== b || I[31] !== _ || I[32] !== h || I[33] !== f
              ? ((A = (0, a.jsxs)(d.Ab, {
                  align: "end",
                  open: F,
                  onCloseAutoFocus: t,
                  triggerButton: h,
                  children: [f, b, _],
                })),
                (I[28] = F),
                (I[29] = t),
                (I[30] = b),
                (I[31] = _),
                (I[32] = h),
                (I[33] = f),
                (I[34] = A))
              : (A = I[34]),
            A
          )
        },
      },
    )
  },
  zeuB(e, t, l) {
    var a = l("SZCv"),
      s = l.n(a),
      i = l("fo2r"),
      o = l("SPnB"),
      n = l("Kwur"),
      r = l("bxvp"),
      d = l("hsIu"),
      c = l("OWtl"),
      u = l("XZh4")
    let h = (0, i.i1)(
        c.u,
        (e, { get: t }) =>
          e?.flatMap((e) => {
            let l = t(u.c, e).data?.favicon_origin
            return null == l ? [] : [l]
          }) ?? [],
        { isEqual: s() },
      ),
      p = (0, i.vU)(c.u, (e, { get: t, scope: l }) => {
        let a = t(o.chatGptAuthenticatedAccountId$),
          s = t(o.chatGptAuthenticatedUserId$),
          i = t(d.pH).data?.plan_id
        return {
          queryKey: ["college-plan-task", a, s, i, e],
          enabled: null != e && null != a && null != s && null != i && t(r.E$),
          queryFn: async ({ signal: t }) => {
            let c
            do {
              if (
                null == e ||
                null == a ||
                null == s ||
                null == i ||
                l.get(o.chatGptAuthenticatedAccountId$) !== a ||
                l.get(o.chatGptAuthenticatedUserId$) !== s ||
                l.get(d.pH).data?.plan_id !== i ||
                !l.get(r.E$)
              )
                throw Error("College Plan is unavailable")
              let u = await n.Request.safeGet("/college-plan/items", {
                  additionalHeaders: { "ChatGPT-Account-ID": a },
                  expectedIdentity: { accountId: a, userId: s },
                  parameters: { query: { limit: 20, cursor: c } },
                  signal: t,
                  retry: !1,
                }),
                h = u.items.find(({ id: t }) => t === e)
              if (null != h) return h
              c = u.next_cursor ?? void 0
            } while (null != c)
            return null
          },
          staleTime: 0,
          retry: !1,
          networkMode: "always",
          refetchOnMount: "always",
          refetchOnWindowFocus: "always",
        }
      })
    l.d(t, {}, { E: h, H: p })
  },
  Wl5X(e, t, l) {
    var a = l("fo2r"),
      s = l("SPnB"),
      i = l("Kwur"),
      o = l("bxvp"),
      n = l("hsIu"),
      r = l("OWtl")
    let d = (0, a.N3)(r.u, ({ timezone: e, preview: t, presenceOnly: l }, { get: a }) => {
      let r = a(s.chatGptAuthenticatedAccountId$),
        c = a(s.chatGptAuthenticatedUserId$),
        u = a(n.pH).data?.plan_id
      return {
        queryKey: ["college-plan-timeline", r, c, u, e, t],
        enabled:
          null != r &&
          null != c &&
          null != u &&
          a(o.E$) &&
          (!l ||
            (function (e, t) {
              let { data: l, isSuccess: a, hasNextPage: s } = t(d, { timezone: e, preview: !0 })
              return a && !s && l.pages.every((e) => 0 === e.items.length)
            })(e, a)),
        initialPageParam: "",
        getNextPageParam: (e) => e.next_cursor,
        queryFn: ({ pageParam: l, signal: a }) => {
          if (null == r || null == c || null == u) throw Error("College Plan is unavailable")
          return i.Request.safeGet("/college-plan/timeline", {
            parameters: {
              query: {
                timezone: e,
                include_completed: !t,
                include_undated: !t,
                limit: t ? 3 : 20,
                cursor: l || void 0,
              },
            },
            additionalHeaders: { "ChatGPT-Account-ID": r },
            expectedIdentity: { accountId: r, userId: c },
            signal: a,
          })
        },
        staleTime: 0,
        retry: !1,
        refetchOnMount: "always",
        refetchOnWindowFocus: "always",
      }
    })
    l.d(t, {}, { r: d })
  },
  nYML(e, t, l) {
    let a = (0, l("xvF4").a)({
      name: "bank-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.833984, y: 1.273438, width: 16.332031, height: 16.894531 },
        visualBounds: { x: 1.833984, y: 1.273438, width: 16.332031, height: 16.894531 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.833984, y: 1.273438, width: 16.332031, height: 16.894531 },
        center: { x: 10, y: 9.720704 },
        insets: { top: 1.273438, right: 1.833985, bottom: 1.832031, left: 1.833984 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 10, y: 9.720704 }, foreground: { x: 10, y: 9.720704 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10 1.28125c0.35938 0 0.71875 0.07813 1.04688 0.25l6.53125 3.35938c0.15625 0.07812 0.29687 0.21875 0.40625 0.35937l0.07812 0.15625 0.0625 0.17188c0.04688 0.17187 0.04688 0.35937 0.01563 0.54687-0.04688 0.23438-0.1875 0.4375-0.375 0.60938-0.1875 0.15625-0.4375 0.23437-0.6875 0.23437l-0.625 0v6.64063c0.98437 0.28125 1.71875 1.17187 1.71875 2.23437 0 1.28125-1.04688 2.32813-2.32813 2.32813h-11.6875c-1.28125 0-2.32812-1.04688-2.32812-2.32813 0-1.0625 0.73437-1.95312 1.71875-2.23437v-6.64063h-0.625c-0.26563 0-0.5-0.07812-0.6875-0.23437-0.1875-0.17188-0.32813-0.375-0.375-0.625-0.04688-0.23438-0.03125-0.46875 0.07812-0.70313 0.09375-0.21875 0.26563-0.40625 0.48438-0.51562l6.54687-3.35938c0.3125-0.17187 0.67188-0.25 1.03125-0.25zM4.15625 14.85938c-0.54687 0-0.98437 0.4375-1 0.98437 0 0.54688 0.45313 1 1 1h11.6875c0.54688 0 0.98438-0.45312 0.98438-1 0-0.54687-0.4375-0.98437-0.98438-0.98437h-11.6875zM12.59375 13.53125h2.53125v-6.5625h-2.53125v6.5625zM8.73438 13.53125h2.53125v-6.5625h-2.53125v6.5625zM4.875 13.53125h2.53125v-6.5625h-2.53125v6.5625zM10 2.60938c-0.14062 0-0.29687 0.03125-0.4375 0.09375l-5.6875 2.9375h0.23438c0.03125 0 0.0625 0 0.09375 0 0.03125 0 0.0625 0 0.09375 0h11.84375l-5.70313-2.9375c-0.14062-0.0625-0.29687-0.09375-0.4375-0.09375z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    l.d(t, {}, { H: a })
  },
  qShj(e, t, l) {
    let a = (0, l("xvF4").a)({
      name: "multicolor-book-open-dark-32",
      canvas: {
        width: 32,
        height: 32,
        viewBox: "0 0 32 32",
        frame: { x: 0, y: 0, width: 32, height: 32 },
        inkBounds: { x: 1.333374, y: 4.015625, width: 29.333374, height: 23.934204 },
        visualBounds: { x: 1.333374, y: 4.015625, width: 29.333374, height: 23.934204 },
      },
      paint: {
        kind: "multicolor",
        layers: [
          {
            role: "fixed",
            color: "#F07C2B",
            bounds: { x: 1.333374, y: 5.085815, width: 29.333374, height: 22.864014 },
            wideGamut: "color(display-p3 0.9412 0.4863 0.1686)",
          },
          {
            role: "fixed",
            color: "#F1E4CC",
            bounds: { x: 4.09375, y: 4.015625, width: 11.911377, height: 20.994751 },
            wideGamut: "color(display-p3 0.9451 0.8941 0.8000)",
          },
          {
            role: "fixed",
            color: "#FFF4E1",
            bounds: { x: 16.005127, y: 4.015625, width: 11.911377, height: 20.994751 },
            wideGamut: "color(display-p3 1.0000 0.9569 0.8824)",
          },
        ],
      },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.333374, y: 4.015625, width: 29.333374, height: 23.934204 },
        center: { x: 16.000061, y: 15.982727 },
        insets: { top: 4.015625, right: 1.333252, bottom: 4.050171, left: 1.333374 },
        anchors: { frame: { x: 16, y: 16 }, ink: { x: 16.000061, y: 15.982727 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M16 27.95c-0.41667 0-0.86667-0.11667-1.33333-0.38333-3.25-1.81667-7.15-2.21667-10.4-1.5-1.86667 0.41666-2.93334-0.21667-2.93334-2.13334v-15.38333c0-1.21667 0.58334-2.26667 2-2.76667 4.16667-1.45 9.61667-0.58333 12.66667 2.06667 3.05-2.65 8.5-3.51667 12.66667-2.06667 1.41666 0.5 2 1.55 2 2.76667v15.38333c0 1.91667-1.06667 2.55-2.93334 2.13334-3.25-0.71667-7.15-0.31667-10.4 1.5-0.46666 0.26666-0.91666 0.38333-1.33333 0.38333z" fill="#F07C2B"/> <path d="M4.51667 4.53333c3.93333-1.38333 9.41666 0.1 11.48333 3.31667v17.16667c-3.21667-2.06667-7.48333-2.5-11.9-1.76667v-18.11667c0-0.26666 0.15-0.5 0.41667-0.6z" fill="#F1E4CC"/> <path d="M27.5 4.53333c-3.95-1.38333-9.41667 0.1-11.5 3.31667v17.16667c3.23333-2.06667 7.5-2.5 11.91667-1.76667v-18.11667c0-0.26666-0.16667-0.5-0.41667-0.6z" fill="#FFF4E1"/>',
      ],
    })
    l.d(t, {}, { H: a })
  },
  Ev29(e, t, l) {
    let a = (0, l("xvF4").a)({
      name: "multicolor-book-open-light-32",
      canvas: {
        width: 32,
        height: 32,
        viewBox: "0 0 32 32",
        frame: { x: 0, y: 0, width: 32, height: 32 },
        inkBounds: { x: 1.333374, y: 4.015625, width: 29.333374, height: 23.934204 },
        visualBounds: { x: 1.333374, y: 4.015625, width: 29.333374, height: 23.934204 },
      },
      paint: {
        kind: "multicolor",
        layers: [
          {
            role: "fixed",
            color: "#D9691E",
            bounds: { x: 1.333374, y: 5.085815, width: 29.333374, height: 22.864014 },
            wideGamut: "color(display-p3 0.8510 0.4118 0.1176)",
          },
          {
            role: "fixed",
            color: "#F1E4CC",
            bounds: { x: 4.09375, y: 4.015625, width: 11.911377, height: 20.994751 },
            wideGamut: "color(display-p3 0.9461 0.8931 0.8015)",
          },
          {
            role: "fixed",
            color: "#FFF4E1",
            bounds: { x: 16.005127, y: 4.015625, width: 11.911377, height: 20.994751 },
            wideGamut: "color(display-p3 1.0000 0.9569 0.8824)",
          },
        ],
      },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.333374, y: 4.015625, width: 29.333374, height: 23.934204 },
        center: { x: 16.000061, y: 15.982727 },
        insets: { top: 4.015625, right: 1.333252, bottom: 4.050171, left: 1.333374 },
        anchors: { frame: { x: 16, y: 16 }, ink: { x: 16.000061, y: 15.982727 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M16 27.95c-0.41667 0-0.86667-0.11667-1.33333-0.38333-3.25-1.81667-7.15-2.21667-10.4-1.5-1.86667 0.41666-2.93334-0.21667-2.93334-2.13334v-15.38333c0-1.21667 0.58334-2.26667 2-2.76667 4.16667-1.45 9.61667-0.58333 12.66667 2.06667 3.05-2.65 8.5-3.51667 12.66667-2.06667 1.41666 0.5 2 1.55 2 2.76667v15.38333c0 1.91667-1.06667 2.55-2.93334 2.13334-3.25-0.71667-7.15-0.31667-10.4 1.5-0.46666 0.26666-0.91666 0.38333-1.33333 0.38333z" fill="#D9691E"/> <path d="M4.51667 4.53333c3.93333-1.38333 9.41666 0.1 11.48333 3.31667v17.16667c-3.21667-2.06667-7.48333-2.5-11.9-1.76667v-18.11667c0-0.26666 0.15-0.5 0.41667-0.6z" fill="#F1E4CC"/> <path d="M27.5 4.53333c-3.95-1.38333-9.41667 0.1-11.5 3.31667v17.16667c3.23333-2.06667 7.5-2.5 11.91667-1.76667v-18.11667c0-0.26666-0.16667-0.5-0.41667-0.6z" fill="#FFF4E1"/>',
      ],
    })
    l.d(t, {}, { B: a })
  },
}
//# sourceMappingURL=381854.2527f91d38.js.map
