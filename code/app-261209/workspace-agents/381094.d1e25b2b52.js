export const __rspack_esm_ids = [381094]
export const __webpack_modules__ = {
  pqnj(e, t, n) {
    var r = n("ASxG"),
      a = n("Qg7S"),
      s = n("OMIV"),
      o = n("idvG")
    let i = "oai/apps/businessOwnerJourney",
      l = r.Ikc({
        checkoutSessionId: r.YjP(),
        userId: r.YjP(),
        startedAt: r.aig(),
        earlySetup: r.zMY(),
        directEntry: r.zMY(),
        edited: r.zMY().optional(),
        needsWorkspaceForm: r.zMY().optional(),
        workspaceId: r.YjP().optional(),
      })
    function c() {
      try {
        let e = sessionStorage.getItem(i)
        if (null == e) return null
        let t = l.parse(JSON.parse(e))
        return t.startedAt <= Date.now() ? t : null
      } catch {
        return null
      }
    }
    function u(e) {
      try {
        return (sessionStorage.setItem(i, JSON.stringify(e)), !0)
      } catch {
        return !1
      }
    }
    n.d(
      t,
      {},
      {
        $3: function (e, t) {
          let n = c()
          return n?.userId === e && n.checkoutSessionId === t && n.directEntry
        },
        Gn: function (e, t) {
          let n = c()
          n?.checkoutSessionId === t &&
            !n.edited &&
            u({ ...n, edited: !0 }) &&
            (0, o.R)(e, {
              checkoutSessionId: t,
              checkpoint: "owner_first_editable",
              durationMs: Date.now() - n.startedAt,
            })
        },
        cR: function (e, t) {
          let n = c()
          return (
            n?.checkoutSessionId === e && n.earlySetup && null != n.needsWorkspaceForm && (null == t || n.userId === t)
          )
        },
        h$: function (e, t) {
          let n = c()
          if (n?.checkoutSessionId !== e || n.userId !== t || !n.earlySetup || !u({ ...n, needsWorkspaceForm: !0 }))
            throw Error("Could not preserve workspace setup for this checkout")
        },
        tK: function (e, t) {
          let n = c()
          return n?.checkoutSessionId === e && n.userId === t && !0 === n.needsWorkspaceForm
        },
        td: function (e, t, n, r) {
          try {
            let l,
              u,
              d,
              p = c()
            if (null == n || t.getContext().user.userID !== n) {
              p?.checkoutSessionId === r && sessionStorage.removeItem(i)
              return
            }
            let m = p?.checkoutSessionId === r && p.userId === n,
              g = m
                ? p
                : ((l = "3985314811"),
                  (u = "2630986370"),
                  (d = { disableExposureLog: !0 }),
                  "Ready" === t.loadingStatus &&
                  (0, a.z)(t) &&
                  (0, s.H7)(t.getFeatureGate(l, d)) &&
                  (0, s.H7)(t.getFeatureGate(u, d))
                    ? { earlySetup: t.checkGate(l), directEntry: t.checkGate(u) }
                    : null)
            if (!g) return
            let { earlySetup: f, directEntry: h } = g
            ;(sessionStorage.setItem(
              i,
              JSON.stringify({
                checkoutSessionId: r,
                userId: n,
                startedAt: Date.now(),
                needsWorkspaceForm: m && !0 === p.needsWorkspaceForm,
                earlySetup: f,
                directEntry: h,
              }),
            ),
              (0, o.R)(e, {
                checkoutSessionId: r,
                checkpoint: "owner_purchase_submitted",
                flow: `${f ? "early" : "standard"}_setup_${h ? "direct" : "standard"}_entry`,
              }))
          } catch {}
        },
        v3: function (e, t, n) {
          let r = c()
          r?.checkoutSessionId === e && r.userId === t && u({ ...r, workspaceId: n })
        },
      },
    )
  },
  idvG(e, t, n) {
    var r = n("MVHH"),
      a = n("yGJW")
    function s(e, t) {
      o(() => (0, a.yy)(e, r.Rh, t))
    }
    function o(e) {
      try {
        e()
      } catch {}
    }
    n.d(
      t,
      {},
      {
        R: s,
        r: function (e, t, n, i, l) {
          let c = `oai/apps/businessPostCheckoutTiming/v1/${t}`
          try {
            let o,
              u = window.sessionStorage.getItem(c)
            if (null != u) o = JSON.parse(u)
            else {
              if ("workspace-name-editable" === i) throw Error("Missing checkout return clock")
              let e = performance.getEntriesByType("navigation")[0],
                r = e ? new URL(e.name) : null,
                a =
                  r?.pathname.endsWith("/payments/success-team") === !0 && r.searchParams.get("stripe_session_id") === t
              o = {
                startedAtMs: performance.timeOrigin + (a && e ? e.startTime : performance.now()),
                flow: n,
                fromReturnNavigation: a,
              }
            }
            if (
              !Number.isFinite(o?.startedAtMs) ||
              ("durable_business" !== o.flow && "standard_business" !== o.flow) ||
              "boolean" != typeof o.fromReturnNavigation ||
              (null != o.nameEditableAtMs &&
                (!Number.isFinite(o.nameEditableAtMs) || o.nameEditableAtMs < o.startedAtMs)) ||
              (null != o.finishedAtMs && (!Number.isFinite(o.finishedAtMs) || o.finishedAtMs < o.startedAtMs))
            )
              throw Error("Invalid stored post-checkout timing")
            let d = "finish" === i && null == o.finishedAtMs,
              p = performance.timeOrigin + performance.now()
            if (p < o.startedAtMs) throw Error("Post-checkout timing clock moved backwards")
            let m = "workspace-name-editable" === i && null == o.nameEditableAtMs
            ;(m && (o.nameEditableAtMs = p),
              d && (o.finishedAtMs = p),
              window.sessionStorage.setItem(c, JSON.stringify(o)))
            let g = { checkoutSessionId: t, targetWorkspaceId: l, flow: o.flow }
            ;(null == u &&
              (0, a.yy)(e, r.Rh, {
                ...g,
                checkpoint: o.fromReturnNavigation ? "post_checkout_started" : "post_checkout_route_mounted",
                durationMs: Math.round(p - o.startedAtMs),
              }),
              m &&
                s(e, {
                  ...g,
                  checkpoint: o.fromReturnNavigation
                    ? "post_checkout_v2_workspace_name_editable"
                    : "post_checkout_route_mount_v2_workspace_name_editable",
                  durationMs: Math.round(p - o.startedAtMs),
                }),
              d &&
                null != o.finishedAtMs &&
                (0, a.yy)(e, r.Rh, {
                  ...g,
                  checkpoint: o.fromReturnNavigation
                    ? "post_checkout_continue_enabled"
                    : "post_checkout_route_mount_continue_enabled",
                  durationMs: Math.round(o.finishedAtMs - o.startedAtMs),
                }))
          } catch (c) {
            let s = () =>
              (0, a.yy)(e, r.B, {
                checkoutSessionId: t,
                targetWorkspaceId: l,
                flow: n,
                checkpoint: "post_checkout_timing_unavailable",
                severity: "warning",
                errorType: c instanceof Error ? c.name : "unknown",
              })
            "workspace-name-editable" === i ? o(s) : s()
          }
        },
      },
    )
  },
  zdnx(e, t, n) {
    var r = n("QdUF")
    function a(e) {
      let t = (0, r.getBrowserChatGptAuthSnapshot)()
      return !(0, r.isBrowserWorkspaceSwitchPending)() && t?.userId === e.userId && t.accountId === e.workspaceId
    }
    n.d(
      t,
      {},
      {
        L: a,
        M: function (e) {
          if (!a(e)) throw Error("The active owner onboarding identity changed")
        },
      },
    )
  },
  w6IS(e, t, n) {
    var r = n("alUj"),
      a = n("niyd"),
      s = n("AApV"),
      o = n("VsZQ"),
      i = n("Uokk"),
      l = n("LhhH"),
      c = n("ygO2"),
      u = n("fUne"),
      d = n("mUDD"),
      p = n("bVeK"),
      m = n("XEds"),
      g = n("YNa3")
    n.d(
      t,
      {},
      {
        H: function (e) {
          let t,
            n,
            f,
            h,
            y,
            w,
            k,
            _,
            b,
            v,
            x,
            I,
            O = (0, a.c)(48),
            j = (0, o.A)(),
            [S, M] = (0, s.useState)(!1),
            [C, A] = (0, s.useState)(null),
            [N, P] = (0, s.useState)(!1),
            [R, E] = (0, s.useState)(!1),
            T = (0, s.useRef)(null),
            W = (0, s.useRef)(0),
            q = void 0 === e.value ? (e.initialUrl ?? null) : (e.value?.previewUrl ?? null)
          O[0] !== e
            ? ((t = function () {
                ;((W.current = W.current + 1), M(!1), A(null), E(!1), P(!1), e.onEditingChange(!1))
              }),
              (O[0] = e),
              (O[1] = t))
            : (t = O[1])
          let F = t,
            z = e.disabled || N
          ;(O[2] !== j || O[3] !== e.kind
            ? ((n =
                "profile" === e.kind
                  ? j.formatMessage({
                      id: "workspaceOwnerOnboarding.profile.editPhoto",
                      defaultMessage: "Edit your photo",
                    })
                  : j.formatMessage({
                      id: "workspaceOwnerOnboarding.workspace.editLogo",
                      defaultMessage: "Edit workspace logo",
                    })),
              (O[2] = j),
              (O[3] = e.kind),
              (O[4] = n))
            : (n = O[4]),
            O[5] !== e
              ? ((f = () => {
                  let t = e.value
                  e.compact && null != t
                    ? (e.onEditingChange(!0),
                      A(t.original ?? { contentType: t.photo.type, dataUrl: t.previewUrl, filename: t.photo.name }))
                    : T.current?.click()
                }),
                (O[5] = e),
                (O[6] = f))
              : (f = O[6]))
          let L = e.compact ? "md" : "lg"
          ;(O[7] !== q || O[8] !== e.colorKey || O[9] !== e.name || O[10] !== L
            ? ((h = (0, r.jsx)(l.e, { size: L, name: e.name, colorKey: e.colorKey, src: q, alt: "" })),
              (O[7] = q),
              (O[8] = e.colorKey),
              (O[9] = e.name),
              (O[10] = L),
              (O[11] = h))
            : (h = O[11]),
            O[12] !== q || O[13] !== e.compact || O[14] !== e.kind
              ? ((y = e.compact
                  ? (0, r.jsx)("span", {
                      className:
                        "pointer-events-none absolute -right-1 -bottom-1 flex size-4 items-center justify-center rounded-full bg-media-control-background text-media-foreground opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 pointer-coarse:opacity-100",
                      children: (0, r.jsx)(p.aRI, { className: "size-3" }),
                    })
                  : (0, r.jsx)("span", {
                      className:
                        "pointer-events-none absolute top-14 left-14 flex size-9 items-center justify-center rounded-full border border-default bg-surface text-default shadow-sm",
                      children: "profile" === e.kind || null == q ? (0, r.jsx)(p.ONy, {}) : (0, r.jsx)(p.aRI, {}),
                    })),
                (O[12] = q),
                (O[13] = e.compact),
                (O[14] = e.kind),
                (O[15] = y))
              : (y = O[15]),
            O[16] !== z || O[17] !== n || O[18] !== f || O[19] !== h || O[20] !== y
              ? ((w = (0, r.jsx)("div", {
                  className: "flex flex-col items-center gap-3",
                  children: (0, r.jsxs)(c.$, {
                    className: "group relative self-center rounded-full",
                    type: "button",
                    unstyled: !0,
                    "aria-haspopup": "dialog",
                    disabled: z,
                    "aria-label": n,
                    onClick: f,
                    children: [h, y],
                  }),
                })),
                (O[16] = z),
                (O[17] = n),
                (O[18] = f),
                (O[19] = h),
                (O[20] = y),
                (O[21] = w))
              : (w = O[21]))
          let Y = e.disabled || N
          return (
            O[22] !== j
              ? ((k = j.formatMessage({
                  id: "workspaceOwnerOnboarding.image.file",
                  defaultMessage: "Choose an image file",
                })),
                (O[22] = j),
                (O[23] = k))
              : (k = O[23]),
            O[24] !== e || O[25] !== C
              ? ((_ = (t) => {
                  let n = t.currentTarget.files?.[0]
                  if (((t.currentTarget.value = ""), null == n)) return
                  if ((e.onEditingChange(!0), !n.type.startsWith("image/") || 0 === n.size || n.size > 0x2000000)) {
                    ;(E(!0), M(null == C))
                    return
                  }
                  let r = (W.current = W.current + 1)
                  ;(E(!1),
                    P(!0),
                    (C
                      ? (async function (e) {
                          let t = await (0, m.X)(e),
                            n = new Image()
                          return (
                            (n.src = t.dataUrl),
                            await n.decode(),
                            { ...t, dimensions: { width: n.naturalWidth, height: n.naturalHeight } }
                          )
                        })(n)
                      : (0, m.X)(n)
                    ).then(
                      (e) => {
                        W.current === r && (P(!1), M(!1), A(e))
                      },
                      () => {
                        W.current === r && (P(!1), E(!0), M(null == C))
                      },
                    ))
                }),
                (O[24] = e),
                (O[25] = C),
                (O[26] = _))
              : (_ = O[26]),
            O[27] !== _ || O[28] !== Y || O[29] !== k
              ? ((b = (0, r.jsx)("input", {
                  ref: T,
                  className: "sr-only",
                  type: "file",
                  accept: "image/*",
                  tabIndex: -1,
                  disabled: Y,
                  "aria-label": k,
                  onChange: _,
                })),
                (O[27] = _),
                (O[28] = Y),
                (O[29] = k),
                (O[30] = b))
              : (b = O[30]),
            O[31] !== F || O[32] !== R || O[33] !== S || O[34] !== e.kind || O[35] !== N
              ? ((v = S
                  ? (0, r.jsx)(u.lG, {
                      open: !0,
                      variant: "chatgpt",
                      contentClassName: "rounded-3xl",
                      widthHint: 360,
                      showDialogClose: !1,
                      onOpenChange: (e) => {
                        e || F()
                      },
                      children: (0, r.jsxs)(d.R4, {
                        variant: "chatgpt",
                        className: "p-6",
                        children: [
                          (0, r.jsx)(d.c7, {
                            title: (0, r.jsx)(u.L3, {
                              children:
                                "profile" === e.kind
                                  ? (0, r.jsx)(i.A, {
                                      id: "workspaceOwnerOnboarding.profile.photoTitle",
                                      defaultMessage: "Your photo",
                                    })
                                  : (0, r.jsx)(i.A, {
                                      id: "workspaceOwnerOnboarding.workspace.logoTitle",
                                      defaultMessage: "Workspace logo",
                                    }),
                            }),
                          }),
                          (0, r.jsx)(u.rr, {
                            className: "text-sm text-secondary",
                            children:
                              "profile" === e.kind
                                ? (0, r.jsx)(i.A, {
                                    id: "workspaceOwnerOnboarding.profile.photoDescription",
                                    defaultMessage: "Help your teammates recognize you.",
                                  })
                                : (0, r.jsx)(i.A, {
                                    id: "workspaceOwnerOnboarding.workspace.logoDescription",
                                    defaultMessage: "Add a logo or image that represents your team or company.",
                                  }),
                          }),
                          (0, r.jsxs)("div", {
                            className: "mt-6 flex flex-col items-center gap-3",
                            children: [
                              R
                                ? (0, r.jsx)("div", {
                                    role: "alert",
                                    className: "text-sm text-danger",
                                    children: (0, r.jsx)(i.A, {
                                      id: "workspaceOwnerOnboarding.image.invalid",
                                      defaultMessage: "Choose an image up to 32 MB that your browser can open",
                                    }),
                                  })
                                : null,
                              (0, r.jsx)(c.$, {
                                className: "w-full justify-center",
                                color: "outlineGhost",
                                size: "dialogAction",
                                radius: "full",
                                disabled: N,
                                onClick: () => T.current?.click(),
                                children:
                                  "profile" === e.kind
                                    ? (0, r.jsx)(i.A, {
                                        id: "workspaceOwnerOnboarding.profile.uploadPhoto",
                                        defaultMessage: "Upload a photo",
                                      })
                                    : (0, r.jsx)(i.A, {
                                        id: "workspaceOwnerOnboarding.workspace.uploadLogo",
                                        defaultMessage: "Upload an image",
                                      }),
                              }),
                              (0, r.jsx)(c.$, {
                                color: "ghostSecondary",
                                size: "dialogAction",
                                radius: "full",
                                onClick: F,
                                children: (0, r.jsx)(i.A, {
                                  id: "workspaceOwnerOnboarding.image.cancel",
                                  defaultMessage: "Cancel",
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                    })
                  : null),
                (O[31] = F),
                (O[32] = R),
                (O[33] = S),
                (O[34] = e.kind),
                (O[35] = N),
                (O[36] = v))
              : (v = O[36]),
            O[37] !== F || O[38] !== R || O[39] !== e || O[40] !== N || O[41] !== C
              ? ((x =
                  null != C
                    ? (0, r.jsx)(g.G, {
                        purpose: e.kind,
                        source: C,
                        initialCrop: e.value?.original === C ? e.value.crop : void 0,
                        photoActions: e.compact
                          ? {
                              reading: N,
                              failed: R,
                              onReplace: () => T.current?.click(),
                              onSkip: () => {
                                ;(e.onChange(null), F())
                              },
                            }
                          : void 0,
                        onCancel: F,
                        onSave: (t) => {
                          ;(e.onChange(e.compact ? { ...t, original: C } : t), F())
                        },
                      })
                    : null),
                (O[37] = F),
                (O[38] = R),
                (O[39] = e),
                (O[40] = N),
                (O[41] = C),
                (O[42] = x))
              : (x = O[42]),
            O[43] !== b || O[44] !== v || O[45] !== x || O[46] !== w
              ? ((I = (0, r.jsxs)(r.Fragment, { children: [w, b, v, x] })),
                (O[43] = b),
                (O[44] = v),
                (O[45] = x),
                (O[46] = w),
                (O[47] = I))
              : (I = O[47]),
            I
          )
        },
      },
    )
  },
  bJoC(e, t, n) {
    var r = n("fo2r"),
      a = n("OiCI"),
      s = n("SPnB"),
      o = n("Kwur"),
      i = n("OWtl"),
      l = n("zdnx")
    let c = (0, r.vU)(i.u, (e, { get: t }) => ({
      queryKey: ["owner-onboarding", "member-answers", e.userId, e.workspaceId],
      enabled: t(s.o8) === e.userId && t(a.Sk) === e.workspaceId,
      staleTime: 0,
      refetchOnMount: !0,
      refetchOnWindowFocus: !1,
      refetchOnReconnect: !1,
      queryFn: async ({ signal: t }) => {
        ;(0, l.M)(e)
        let n = await o.Request.safeGet("/accounts/{account_id}/users/{user_id}/onboarding_answers", {
          parameters: { path: { account_id: e.workspaceId, user_id: e.userId } },
          additionalHeaders: { "ChatGPT-Account-ID": e.workspaceId },
          signal: t,
        })
        return ((0, l.M)(e), n)
      },
    }))
    n.d(
      t,
      {},
      {
        X: c,
        d: async function (e, t, n, r) {
          ;(0, l.M)(t)
          let a = await o.Request.safePatch("/accounts/{account_id}/users/{user_id}/onboarding_answers", {
            parameters: { path: { account_id: t.workspaceId, user_id: t.userId } },
            additionalHeaders: { "ChatGPT-Account-ID": t.workspaceId },
            requestBody: { kind: "role", role: n, custom_role: "something_else" === n ? r : "" },
          })
          ;((0, l.M)(t), e.query.setData(c, t, a))
        },
      },
    )
  },
  LWJZ(e, t, n) {
    let r = n("pdFc").RH.filter((e) => "student" !== e)
    n.d(t, {}, { O: r })
  },
  qQBZ(e, t, n) {
    n.d(t, { JoinerShortcut: () => to })
    var r = n("alUj"),
      a = n("niyd"),
      s = n("UQf2"),
      o = n("ve1q"),
      i = n("t1cg"),
      l = n("Ufzf"),
      c = n("zhYZ"),
      u = n("wfP1"),
      d = n("SHU1"),
      p = n("wBBm"),
      m = n("fo2r"),
      g = n("AApV"),
      f = n("ho10"),
      h = n("Uokk"),
      y = n("To5n"),
      w = n("ASxG"),
      k = n("ny3N"),
      _ = n("hGHw"),
      b = n("ygO2"),
      v = n("aqd9"),
      x = n("HOLv"),
      I = n("okMW"),
      O = n("GFXK"),
      j = n("kVM9"),
      S = n("oNhc"),
      M = n("T1PX"),
      C = n("jcwd"),
      A = n("NmWk"),
      N = n("jLrM"),
      P = n("Wp6t"),
      R = n("OWtl"),
      E = n("hZax"),
      T = n("soaw"),
      W = n("zdnx"),
      q = n("RiXX"),
      F = n("LOmt"),
      z = n("VZ3Q"),
      L = n("JLfR"),
      Y = n("G3c8"),
      G = n("XZsa"),
      U = n("H5Qk"),
      K = n("aXWg")
    let D = Math.PI / 180
    function H(e) {
      let t = Math.max(0, Math.min(1, e))
      return t * t * (3 - 2 * t)
    }
    function Q(e, t, n, r) {
      let a = t * Math.cos(e),
        s = n * Math.sin(e)
      return { x: a * Math.cos(r) - s * Math.sin(r), y: a * Math.sin(r) + s * Math.cos(r) }
    }
    var V = "screen-V92Ih8",
      $ = "choice-ykut6F",
      J = "mark-s2ZQdF",
      B = "cardBody-5h2Ziz",
      Z = "head-NtmTSv",
      X = "label-GjcawF",
      ee = "time-rL1Hcp"
    let et = {
        google: { mailbox: "Gmail", icons: [q.y, z.X, F.b], colors: ["#ec685d", "#31b782", "#518efa"] },
        microsoft: { mailbox: "Outlook", icons: [L.$, Y.L, G.C], colors: ["#1288ee", "#17b4aa", "#7967e7"] },
      },
      en = (0, U.YK)({
        team: {
          id: "workspaceOwnerOnboarding.orbit.team",
          defaultMessage:
            "<heading>Learning about your team</heading><detail>Reading recent emails in {mailbox}</detail>",
        },
        details: {
          id: "workspaceOwnerOnboarding.orbit.details",
          defaultMessage:
            "<heading>Finding your details</heading><detail>Looking for your name and role in {mailbox}</detail>",
        },
        review: {
          id: "workspaceOwnerOnboarding.orbit.review",
          defaultMessage:
            "<heading>Preparing your profile</heading><detail>You can edit your details before confirming</detail>",
        },
        waiting: {
          id: "workspaceOwnerOnboarding.orbit.waiting",
          defaultMessage:
            "<heading>Still working on your details</heading><detail>This is taking a little longer than usual</detail>",
        },
      })
    function er(e) {
      let t,
        n,
        s,
        o,
        i,
        l,
        c,
        u,
        p,
        f,
        y,
        w,
        k = (0, a.c)(30),
        { provider: _, startedAt: b } = e,
        { mailbox: I, icons: O, colors: j } = et[_]
      k[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = [en.team, en.details, en.review, en.waiting]), (k[0] = t))
        : (t = k[0])
      let S = t,
        C = (0, m.Ul)(K.s),
        A = (0, M.I)(),
        N = (0, g.useRef)(null),
        [P, R] = (0, g.useState)(0)
      if (
        (k[1] !== j || k[2] !== A || k[3] !== b || k[4] !== C
          ? ((n = () => {
              let e = N.current
              if (!C || !e || "u" < typeof CanvasRenderingContext2D) return
              let t = e.querySelector("canvas")?.getContext("2d"),
                n = e.querySelector("[data-center]"),
                r = e.querySelector("[data-caption]"),
                a = Array.from(e.querySelectorAll("[data-satellite]"))
              if (!t || !n || !r) return
              let s = b ?? Date.now(),
                o = 0,
                i = -1,
                l = { context: t, center: n, satellites: a, text: r, colors: j },
                c = () => {
                  let e = (function ({ context: e, center: t, satellites: n, text: r, colors: a }, s, o) {
                    let i,
                      l = s % 15e3,
                      c = Math.floor(l / 3750),
                      u = l % 3750,
                      d = s >= 11250,
                      p = o || s >= 15e3 ? 1 : 1 - (1 - Math.min(u / 280, 1)) ** 3,
                      m = o || d ? 0 : H((u - 3750 + 160) / 160)
                    ;((r.style.opacity = String(p - m)), (r.style.transform = `translateY(${5 * (1 - p - m)}px)`))
                    let g = o ? 1 : H(u / 600) * H((3750 - u) / 600),
                      f = 3 === c ? g : 0,
                      h = 139 - 56 * f,
                      y = 82 + f,
                      w = -11 * D,
                      k =
                        (153 +
                          (o
                            ? 0
                            : ((i = (e) => H((l - 3750 * e + 680) / 1360)),
                              32 * (l / 3750 - 0.5) + 88 * (i(1) + i(2)) + 28 * (i(3) + i(4) + i(0) - 1)))) *
                        D
                    ;(e.setTransform(3, 0, 0, 3, 540, 375),
                      e.clearRect(-180, -125, 360, 250),
                      (e.lineWidth = 1.2),
                      (e.strokeStyle = "rgba(136,139,150,0.34)"),
                      e.beginPath(),
                      e.ellipse(0, 0, h, y, w, 0, 2 * Math.PI),
                      e.stroke())
                    let _ = 1 + 0.15 * f,
                      b = u - (u < 1920 ? 480 : 1920)
                    t.style.scale = String(_)
                    let v = (b - (3 === c ? 595 : 750)) / 580
                    if (!o && v > 0 && v < 1) {
                      let t = 1 - (1 - v) ** 2
                      ;((e.globalAlpha = 0.48 * (1 - t)),
                        (e.strokeStyle = a[c] ?? "#92909a"),
                        e.beginPath(),
                        e.arc(0, 0, 35 * _ - 1 + 17 * t, 0, 2 * Math.PI),
                        e.stroke(),
                        (e.globalAlpha = 1))
                    }
                    return (
                      n.forEach((t, n) => {
                        let r = n === c ? g : 0,
                          s = a[n],
                          i = k - 120 * n * D,
                          { x: l, y: u } = Q(i, h, y, w),
                          d = Q(i - 1.08, h, y, w),
                          p = e.createLinearGradient(d.x, d.y, l, u)
                        ;(p.addColorStop(0, s + "00"),
                          p.addColorStop(1, s),
                          (e.strokeStyle = p),
                          (e.globalAlpha = 0.38 + 0.62 * Math.max(f, r)),
                          (e.lineWidth = 1.5 + r),
                          e.beginPath(),
                          e.ellipse(0, 0, h, y, w, i - 1.08, i),
                          e.stroke(),
                          (e.globalAlpha = 1))
                        let m = 1 + 0.32 * r - 0.16 * f
                        ;((t.style.transform = `translate(${(100 * l) / 44}%, ${(100 * u) / 44}%) scale(${m})`),
                          t.style.setProperty("--icon-opacity", String(0.62 + 0.38 * Math.max(f, r))),
                          o ||
                            (n !== c && 3 !== c) ||
                            (function (e, t, n, r, a) {
                              if (a < 0 || a > 1180) return
                              let s = H(a / 1180),
                                o = 1 - s,
                                i = o * (1 - o) * 0.48,
                                l = t * o - n * i,
                                c = n * o + t * i,
                                u = e.createLinearGradient(t, n, l, c)
                              ;(u.addColorStop(0, r + "00"),
                                u.addColorStop(1, r),
                                (e.globalAlpha = 1 - H((s - 0.52) / 0.48)),
                                (e.strokeStyle = u),
                                (e.lineWidth = 2),
                                e.beginPath(),
                                e.moveTo(t, n),
                                e.quadraticCurveTo(t - (0.5 * t + 0.24 * n) * s, n - (0.5 * n - 0.24 * t) * s, l, c),
                                e.stroke(),
                                (e.fillStyle = r),
                                e.beginPath(),
                                e.arc(l, c, 3.6, 0, 2 * Math.PI),
                                e.fill(),
                                (e.globalAlpha = 1))
                            })(e, l, u, s, b))
                      }),
                      d ? 3 : c
                    )
                  })(l, 420 + (A ? 0 : Math.max(0, Date.now() - s)), A)
                  e !== i && (R(e), (i = e))
                }
              if ((c(), A)) return
              let u = () => {
                  ;(c(), (o = requestAnimationFrame(u)))
                },
                d = (0, v.d)(e, (e) => {
                  ;(cancelAnimationFrame(o), e && u())
                })
              return () => {
                ;(d?.(), cancelAnimationFrame(o))
              }
            }),
            (s = [j, A, b, C]),
            (k[1] = j),
            (k[2] = A),
            (k[3] = b),
            (k[4] = C),
            (k[5] = n),
            (k[6] = s))
          : ((n = k[5]), (s = k[6])),
        (0, g.useLayoutEffect)(n, s),
        k[7] !== I
          ? ((o = (0, r.jsx)("span", {
              role: "status",
              className: "sr-only",
              children: (0, r.jsx)(h.A, {
                id: "workspaceOwnerOnboarding.shortcut.waitingForMailbox",
                defaultMessage: "Looking for details in {mailbox}\u2026",
                values: { mailbox: I },
              }),
            })),
            (k[7] = I),
            (k[8] = o))
          : (o = k[8]),
        k[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, r.jsx)("canvas", { width: 1080, height: 750, className: "size-full" })), (k[9] = i))
          : (i = k[9]),
        k[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, r.jsx)("div", {
              "data-center": !0,
              className: "center-Sp2RYJ",
              children: (0, r.jsx)(x.I, { asset: d.q, className: J }),
            })),
            (k[10] = l))
          : (l = k[10]),
        k[11] !== j || k[12] !== O)
      ) {
        let e
        ;(k[14] !== j
          ? ((e = (e, t) =>
              (0, r.jsx)(
                "div",
                {
                  "data-satellite": !0,
                  className: "source-pig0Ll",
                  children: (0, r.jsx)(x.I, { asset: e, className: "size-[51%]!" }),
                },
                j[t],
              )),
            (k[14] = j),
            (k[15] = e))
          : (e = k[15]),
          (c = O.map(e)),
          (k[11] = j),
          (k[12] = O),
          (k[13] = c))
      } else c = k[13]
      k[16] !== c
        ? ((u = (0, r.jsxs)("div", { className: "art-XzSrVo", "aria-hidden": !0, children: [i, l, c] })),
          (k[16] = c),
          (k[17] = u))
        : (u = k[17])
      let E = S[P]
      return (
        k[18] !== A
          ? ((p = (e) =>
              (0, r.jsx)("span", {
                className: A
                  ? void 0
                  : "loading-shimmer-pure-text loading-shimmer-working forced-colors:bg-none forced-colors:[-webkit-text-fill-color:CanvasText]",
                children: e,
              })),
            (k[18] = A),
            (k[19] = p))
          : (p = k[19]),
        k[20] !== I || k[21] !== p
          ? ((f = { mailbox: I, heading: ea, detail: p }), (k[20] = I), (k[21] = p), (k[22] = f))
          : (f = k[22]),
        k[23] !== f || k[24] !== E
          ? ((y = (0, r.jsx)("div", {
              "data-caption": !0,
              "aria-hidden": !0,
              className: "caption-qdcc7d",
              children: (0, r.jsx)(h.A, { ...E, values: f }),
            })),
            (k[23] = f),
            (k[24] = E),
            (k[25] = y))
          : (y = k[25]),
        k[26] !== y || k[27] !== o || k[28] !== u
          ? ((w = (0, r.jsx)("main", {
              className: V,
              children: (0, r.jsxs)("div", { ref: N, className: "w-full text-center", children: [o, u, y] }),
            })),
            (k[26] = y),
            (k[27] = o),
            (k[28] = u),
            (k[29] = w))
          : (w = k[29]),
        w
      )
    }
    function ea(e) {
      return (0, r.jsx)("div", { className: "heading-DSUVOi", children: e })
    }
    function es(e) {
      let t,
        n = (0, a.c)(2),
        { children: s } = e
      return (
        n[0] !== s
          ? ((t = (0, r.jsx)("main", {
              className: V,
              children: (0, r.jsx)("div", {
                className: "flex w-full max-w-133.5 flex-col gap-8 text-2xl leading-7 tracking-[0.07px] text-secondary",
                children: s,
              }),
            })),
            (n[0] = s),
            (n[1] = t))
          : (t = n[1]),
        t
      )
    }
    function eo() {
      let e,
        t,
        n = (0, a.c)(2)
      return (
        n[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, r.jsx)(x.I, { asset: d.q })), (n[0] = e))
          : (e = n[0]),
        n[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, r.jsxs)("div", {
              className: "flex flex-col gap-4 text-default",
              children: [
                e,
                (0, r.jsx)("h1", {
                  className: "font-semibold",
                  children: (0, r.jsx)(h.A, {
                    id: "workspaceOwnerOnboarding.shortcut.businessHeading",
                    defaultMessage: "Welcome to ChatGPT for Business",
                  }),
                }),
              ],
            })),
            (n[1] = t))
          : (t = n[1]),
        t
      )
    }
    function ei(e) {
      let t,
        n,
        s,
        o = (0, a.c)(8),
        { provider: i, startedAt: l, reconnecting: c } = e
      if (void 0 !== c && c) {
        let e
        ;(o[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, r.jsx)(h.A, {
              id: "workspaceOwnerOnboarding.shortcut.reconnecting",
              defaultMessage: "We lost the connection. We\u2019ll keep checking for your details.",
            })),
            (o[0] = e))
          : (e = o[0]),
          (t = e))
      } else if (i) {
        let e
        return (
          o[1] !== i || o[2] !== l
            ? ((e = (0, r.jsx)(er, { provider: i, startedAt: l })), (o[1] = i), (o[2] = l), (o[3] = e))
            : (e = o[3]),
          e
        )
      } else {
        let e
        ;(o[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, r.jsx)(h.A, {
              id: "workspaceOwnerOnboarding.shortcut.loadingWorkspace",
              defaultMessage: "Getting your workspace ready\u2026",
            })),
            (o[4] = e))
          : (e = o[4]),
          (t = e))
      }
      return (
        o[5] === Symbol.for("react.memo_cache_sentinel") ? ((n = (0, r.jsx)(eo, {})), (o[5] = n)) : (n = o[5]),
        o[6] !== t
          ? ((s = (0, r.jsxs)(es, {
              children: [
                n,
                (0, r.jsx)("p", {
                  role: "status",
                  className: "leading-9",
                  children: (0, r.jsx)("span", {
                    className:
                      "loading-shimmer-pure-text loading-shimmer-working forced-colors:bg-none forced-colors:[-webkit-text-fill-color:CanvasText]",
                    children: t,
                  }),
                }),
              ],
            })),
            (o[6] = t),
            (o[7] = s))
          : (s = o[7]),
        s
      )
    }
    function el(e) {
      let t,
        n,
        s,
        o = (0, a.c)(5),
        { onManual: i, manualPending: l } = e
      return (
        o[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, r.jsx)("p", {
              role: "alert",
              children: (0, r.jsx)(h.A, {
                id: "workspaceOwnerOnboarding.shortcut.readError",
                defaultMessage: "We couldn\u2019t load your workspace details. You can switch to regular setup.",
              }),
            })),
            (o[0] = t))
          : (t = o[0]),
        o[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, r.jsx)(h.A, {
              id: "workspaceOwnerOnboarding.shortcut.regular",
              defaultMessage: "Use regular setup",
            })),
            (o[1] = n))
          : (n = o[1]),
        o[2] !== l || o[3] !== i
          ? ((s = (0, r.jsxs)(es, {
              children: [t, (0, r.jsx)("div", { children: (0, r.jsx)(b.$, { onClick: i, disabled: l, children: n }) })],
            })),
            (o[2] = l),
            (o[3] = i),
            (o[4] = s))
          : (s = o[4]),
        s
      )
    }
    let ec = (0, m.z8)("OwnerFlowScope", {
      parent: R.u,
      key: ({ identity: e, checkoutSessionId: t, navigationKey: n }) => JSON.stringify([e.userId, e.workspaceId, t, n]),
    })
    ;((0, m.T1)(ec, () => ({ acknowledged: !1, reported: !1 })),
      n("MnTr"),
      n("NXhR"),
      n("bVeK"),
      n("rrA6"),
      n("sMz9"),
      n("kK7d"),
      n("yGJW"))
    var eu = n("YgBJ")
    ;(n("h6fL"), n("tvcH"), n("OAko"), n("J3fE"), n("zYeY"), n("OMIV"), n("VSSi"), new eu.E())
    var ed = n.p + "assets/launch-blossom-frames.235b89c136.png",
      ep = n("Qj3r"),
      em = n("VsZQ"),
      eg = n("SGsN"),
      ef = n("IPsH"),
      eh = n("KoM4"),
      ey = n("pqnj"),
      ew = n("idvG"),
      ek = n("ZmVj")
    ;(0, m.T1)(ec, (e, { scope: t }) => {
      let n,
        r = t.getOwnValue(ec),
        a = r.durable ? "durable_business" : "standard_business",
        s = {
          checkoutSessionId: r.checkoutSessionId,
          targetWorkspaceId: r.identity.workspaceId,
          flow: a,
          source: r.source,
        },
        o = () => !0 === r.paidCheckout && !(0, ek.Ns)(r.checkoutSessionId) && (0, W.L)(r.identity),
        i = 0,
        l = !1
      return {
        textInputReady: () => {
          o() && (0, ey.Gn)(t, r.checkoutSessionId)
        },
        startSave() {
          o() &&
            ((n = { startedAt: performance.now() }),
            (i += 1),
            (0, ew.R)(t, {
              ...s,
              checkpoint: "owner_v2_workspace_save_accepted",
              currentStep: "workspace",
              attempt: i,
            }))
        },
        cancelSave() {
          n = void 0
        },
        advanced(e) {
          null != n && (n.destination = e)
        },
        ready(e) {
          if (
            o() &&
            (("workspace" === e || "profile" === e) && (0, ey.Gn)(t, r.checkoutSessionId),
            "workspace" !== e ||
              l ||
              ((l = !0), (0, ew.r)(t, r.checkoutSessionId, a, "workspace-name-editable", r.identity.workspaceId)),
            n?.destination === e)
          ) {
            let r = Math.round(performance.now() - n.startedAt)
            ;((n = void 0),
              (0, ew.R)(t, {
                ...s,
                checkpoint: "owner_v2_workspace_next_interactive",
                currentStep: "workspace",
                nextStep: e,
                attempt: i,
                durationMs: r,
              }))
          }
        },
      }
    })
    var e_ = n("bJoC"),
      eb = n("KpEg"),
      ev = n("zoXj"),
      ex = n("Kwur"),
      eI = n("yI91")
    let eO = w.Ikc({ content_base64: w.YjP().min(1), mime_type: w.k5n(["image/jpeg", "image/png"]) })
    function ej(e, t) {
      return "role" === t && "something_else" === e.role
        ? "" !== e.customRole.trim()
        : "industry" === t && "industry_other" === e.industry
          ? "" !== e.customIndustry.trim()
          : !!e[t]?.trim()
    }
    var eS = n("on57"),
      eM = n("w6IS"),
      eC = n("ArVo"),
      eA = n("elzr"),
      eN = n("Io6d"),
      eP = n("GFe9"),
      eR = n("Xy9z"),
      eE = n("LWJZ"),
      eT = n("YQNH")
    let eW = [...eE.O.filter((e) => "something_else" !== e), "customer_support", "it_security", "something_else"],
      eq = { ...eP.V, ...eR.j },
      eF = (0, U.YK)({
        role: { id: "workspaceOwnerOnboarding.shortcut.inlineRole", defaultMessage: "Your role" },
        industry: { id: "workspaceOwnerOnboarding.shortcut.inlineIndustry", defaultMessage: "Your industry" },
      })
    function ez(e, t) {
      return "role" === e
        ? eW.map((e) => ({ value: e, label: t.formatMessage(eq[e]), answer: { role: e } }))
        : eT.v.map((e) => ({ value: e, label: t.formatMessage(eT.j[e]), answer: { industry: e } }))
    }
    function eL(e) {
      let t = eW.find((t) => t === e.role) ?? null,
        n = eT.v.find((t) => t === e.industry) ?? null,
        r = "something_else" === t ? (e.customRole?.trim() ?? "") : "",
        a = "industry_other" === n ? (e.customIndustry?.trim() ?? "") : ""
      return {
        name: e.name?.trim() ?? "",
        company: e.company?.trim() ?? "",
        role: "something_else" !== t || r ? t : null,
        industry: "industry_other" !== n || a ? n : null,
        customRole: r,
        customIndustry: a,
      }
    }
    function eY(e) {
      let t,
        n,
        s,
        o,
        i,
        l,
        c,
        u,
        d,
        p,
        m,
        g = (0, a.c)(68),
        {
          onTextInputReady: f,
          field: h,
          nameReview: y,
          labelledBy: w,
          emphasizePlaceholder: k,
          disabled: _,
          answers: b,
          onChange: v,
        } = e,
        I = (0, em.A)()
      g[0] !== _ || g[1] !== f
        ? ((t = function (e) {
            null == e || _ || f?.()
          }),
          (g[0] = _),
          (g[1] = f),
          (g[2] = t))
        : (t = g[2])
      let O = t
      g[3] !== _ || g[4] !== w
        ? ((n = { "aria-labelledby": w, required: !0, disabled: _ }), (g[3] = _), (g[4] = w), (g[5] = n))
        : (n = g[5])
      let j = n
      if ("name" === h || "company" === h) {
        let e,
          t,
          n,
          a,
          s,
          o,
          i,
          l,
          c,
          u,
          d,
          p = y ? eG.fullName : eG.namePlaceholder
        if (g[6] !== h || g[7] !== I || g[8] !== O || g[9] !== j || g[10] !== p) {
          let r = { name: p, company: eG.companyPlaceholder }
          ;((e = eC.p),
            (a = O),
            (s = j),
            (o = "3xl"),
            (i = "md"),
            (l = "rounded-lg! tracking-[-0.15px] sm:text-sm!"),
            (c = "name" === h ? "name" : "organization"),
            (t = 64),
            (n = I.formatMessage(r[h])),
            (g[6] = h),
            (g[7] = I),
            (g[8] = O),
            (g[9] = j),
            (g[10] = p),
            (g[11] = e),
            (g[12] = t),
            (g[13] = n),
            (g[14] = a),
            (g[15] = s),
            (g[16] = o),
            (g[17] = i),
            (g[18] = l),
            (g[19] = c))
        } else
          ((e = g[11]),
            (t = g[12]),
            (n = g[13]),
            (a = g[14]),
            (s = g[15]),
            (o = g[16]),
            (i = g[17]),
            (l = g[18]),
            (c = g[19]))
        let m = b[h]
        return (
          g[20] !== h || g[21] !== v
            ? ((u = (e) => v({ [h]: e.currentTarget.value })), (g[20] = h), (g[21] = v), (g[22] = u))
            : (u = g[22]),
          g[23] !== e ||
          g[24] !== t ||
          g[25] !== n ||
          g[26] !== m ||
          g[27] !== u ||
          g[28] !== a ||
          g[29] !== s ||
          g[30] !== o ||
          g[31] !== i ||
          g[32] !== l ||
          g[33] !== c
            ? ((d = (0, r.jsx)(e, {
                ref: a,
                ...s,
                size: o,
                gutterSize: i,
                className: l,
                autoComplete: c,
                maxLength: t,
                placeholder: n,
                value: m,
                onChange: u,
              })),
              (g[23] = e),
              (g[24] = t),
              (g[25] = n),
              (g[26] = m),
              (g[27] = u),
              (g[28] = a),
              (g[29] = s),
              (g[30] = o),
              (g[31] = i),
              (g[32] = l),
              (g[33] = c),
              (g[34] = d))
            : (d = g[34]),
          d
        )
      }
      let { customField: S, custom: M, placeholder: C, entry: A } = eU[h]
      g[35] !== h || g[36] !== I ? ((s = ez(h, I)), (g[35] = h), (g[36] = I), (g[37] = s)) : (s = g[37])
      let N = s,
        P = k && "text-default!"
      g[38] !== P
        ? ((o = (0, eS.A)("rounded-lg! ps-3! pe-9! text-sm! font-normal tracking-[-0.15px]", P)),
          (g[38] = P),
          (g[39] = o))
        : (o = g[39])
      let R = b[h] ?? ""
      return (
        g[40] !== I || g[41] !== C ? ((i = I.formatMessage(C)), (g[40] = I), (g[41] = C), (g[42] = i)) : (i = g[42]),
        g[43] !== v ? ((l = (e) => v(e.answer)), (g[43] = v), (g[44] = l)) : (l = g[44]),
        g[45] !== N || g[46] !== j || g[47] !== o || g[48] !== R || g[49] !== i || g[50] !== l
          ? ((c = (0, r.jsx)(eA.Select, {
              ...j,
              size: "3xl",
              triggerClassName: o,
              dropdownIconType: "none",
              searchable: !1,
              optionIndicatorPosition: "end",
              pill: !1,
              block: !0,
              value: R,
              placeholder: i,
              options: N,
              onChange: l,
            })),
            (g[45] = N),
            (g[46] = j),
            (g[47] = o),
            (g[48] = R),
            (g[49] = i),
            (g[50] = l),
            (g[51] = c))
          : (c = g[51]),
        g[52] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, r.jsx)(x.I, {
              asset: eN.K,
              className: "pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-tertiary",
            })),
            (g[52] = u))
          : (u = g[52]),
        g[53] !== c
          ? ((d = (0, r.jsxs)("div", { className: "relative", children: [c, u] })), (g[53] = c), (g[54] = d))
          : (d = g[54]),
        g[55] !== b ||
        g[56] !== M ||
        g[57] !== S ||
        g[58] !== _ ||
        g[59] !== A ||
        g[60] !== h ||
        g[61] !== I ||
        g[62] !== v ||
        g[63] !== O
          ? ((p =
              b[h] === M &&
              (0, r.jsx)(eC.p, {
                ref: O,
                size: "3xl",
                gutterSize: "md",
                className: "rounded-lg! tracking-[-0.15px] sm:text-sm!",
                required: !0,
                disabled: _,
                maxLength: 200,
                placeholder: I.formatMessage(A),
                "aria-label": I.formatMessage(eF[h]),
                value: b[S],
                onChange: (e) => v({ [S]: e.currentTarget.value }),
              })),
            (g[55] = b),
            (g[56] = M),
            (g[57] = S),
            (g[58] = _),
            (g[59] = A),
            (g[60] = h),
            (g[61] = I),
            (g[62] = v),
            (g[63] = O),
            (g[64] = p))
          : (p = g[64]),
        g[65] !== d || g[66] !== p
          ? ((m = (0, r.jsxs)(r.Fragment, { children: [d, p] })), (g[65] = d), (g[66] = p), (g[67] = m))
          : (m = g[67]),
        m
      )
    }
    let eG = (0, U.YK)({
        fullName: { id: "workspaceOwnerOnboarding.shortcut.fullName", defaultMessage: "Full name" },
        namePlaceholder: { id: "workspaceOwnerOnboarding.shortcut.namePlaceholder", defaultMessage: "Your full name" },
        companyPlaceholder: {
          id: "workspaceOwnerOnboarding.shortcut.companyPlaceholder",
          defaultMessage: "Company name",
        },
        rolePlaceholder: {
          id: "workspaceOwnerOnboarding.shortcut.rolePlaceholder",
          defaultMessage: "Select your role",
        },
        industryPlaceholder: {
          id: "workspaceOwnerOnboarding.shortcut.industryPlaceholder",
          defaultMessage: "Select your industry",
        },
        enterRole: { id: "workspaceOwnerOnboarding.shortcut.enterRole", defaultMessage: "Enter your role" },
        enterIndustry: { id: "workspaceOwnerOnboarding.shortcut.enterIndustry", defaultMessage: "Enter your industry" },
      }),
      eU = {
        role: {
          customField: "customRole",
          custom: "something_else",
          placeholder: eG.rolePlaceholder,
          entry: eG.enterRole,
        },
        industry: {
          customField: "customIndustry",
          custom: "industry_other",
          placeholder: eG.industryPlaceholder,
          entry: eG.enterIndustry,
        },
      }
    var eK = n("EVx1"),
      eD = n("MrQ5"),
      eH = n("nzx4"),
      eQ = n("i7fz"),
      eV = n("wVUE"),
      e$ = n("v2mk")
    function eJ(e) {
      let t,
        n,
        s,
        o,
        i,
        l,
        c,
        u,
        d,
        p,
        m,
        f,
        y,
        w,
        k,
        _,
        b,
        v,
        x = (0, a.c)(84),
        { field: I, answers: O, label: j, disabled: S, onChange: M } = e,
        C = (0, em.A)(),
        [A, N] = (0, g.useState)(null),
        P = (0, g.useRef)(!1),
        R = (0, g.useRef)(null)
      x[0] !== I ? ((t = (0, e$.E)(I, "name", "company")), (x[0] = I), (x[1] = t)) : (t = x[1])
      let E = t
      if (!E && null != A) {
        let e, t, n, a
        return (
          x[2] !== I || x[3] !== A || x[4] !== M
            ? ((e = (0, eV.M)({
                onCancel() {
                  N(null)
                },
                onCommit(e) {
                  let t = e.value.trim()
                  ;(t &&
                    t !== A.trim() &&
                    ("role" === I
                      ? M({ role: "something_else", customRole: t })
                      : M({ industry: "industry_other", customIndustry: t })),
                    N(null))
                },
              })),
              (x[2] = I),
              (x[3] = A),
              (x[4] = M),
              (x[5] = e))
            : (e = x[5]),
          x[6] !== I || x[7] !== C ? ((t = C.formatMessage(eZ[I])), (x[6] = I), (x[7] = C), (x[8] = t)) : (t = x[8]),
          x[9] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (e) => {
                P.current = (0, e$.E)(e.key, "Enter", "Escape") && !(0, eQ.X)(e.nativeEvent)
              }),
              (x[9] = n))
            : (n = x[9]),
          x[10] !== S || x[11] !== A || x[12] !== e || x[13] !== t
            ? ((a = (0, r.jsx)("input", {
                ...e,
                ref: R,
                "aria-label": t,
                defaultValue: A,
                disabled: S,
                maxLength: 200,
                onKeyDownCapture: n,
                onKeyPress: eQ.u,
                className:
                  "field-sizing-content max-w-full min-w-16 rounded-sm bg-secondary-ghost-hover align-baseline font-semibold text-default ring-1 ring-border outline-none select-text focus-visible:ring-2 focus-visible:ring-ring",
              })),
              (x[10] = S),
              (x[11] = A),
              (x[12] = e),
              (x[13] = t),
              (x[14] = a))
            : (a = x[14]),
          a
        )
      }
      let T = S ? -1 : 0,
        W = S || void 0
      ;(x[15] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = (e) => {
            e && P.current && ((P.current = !1), e.focus())
          }),
          (x[15] = n))
        : (n = x[15]),
        x[16] !== E
          ? ((s = (e) => {
              E && (0, e$.E)(e.key, "Enter", " ") && (e.preventDefault(), e.currentTarget.click())
            }),
            (x[16] = E),
            (x[17] = s))
          : (s = x[17]),
        x[18] !== j || x[19] !== T || x[20] !== W || x[21] !== s
          ? ((o = (0, r.jsx)("span", {
              role: "button",
              tabIndex: T,
              "aria-disabled": W,
              ref: n,
              className:
                "cursor-interaction rounded-sm box-decoration-clone font-semibold text-default underline decoration-dotted decoration-from-font underline-offset-4 select-none [text-decoration-skip-ink:none] hover:bg-secondary-ghost-hover focus-visible:ring-2 focus-visible:ring-ring",
              onKeyDown: s,
              children: j,
            })),
            (x[18] = j),
            (x[19] = T),
            (x[20] = W),
            (x[21] = s),
            (x[22] = o))
          : (o = x[22]))
      let q = o
      if (E) {
        let e,
          t,
          n = O[I]
        return (
          x[23] !== I || x[24] !== M
            ? ((e = (e) => M({ [I]: e })), (x[23] = I), (x[24] = M), (x[25] = e))
            : (e = x[25]),
          x[26] !== S || x[27] !== I || x[28] !== n || x[29] !== e || x[30] !== q
            ? ((t = (0, r.jsx)(eB, { trigger: q, field: I, value: n, disabled: S, onChange: e })),
              (x[26] = S),
              (x[27] = I),
              (x[28] = n),
              (x[29] = e),
              (x[30] = q),
              (x[31] = t))
            : (t = x[31]),
          t
        )
      }
      let F = "role" === I ? "something_else" : "industry_other"
      if (
        x[32] !== O ||
        x[33] !== F ||
        x[34] !== S ||
        x[35] !== I ||
        x[36] !== C ||
        x[37] !== j ||
        x[38] !== M ||
        x[39] !== q
      ) {
        let e,
          t,
          n,
          a = ez(I, C),
          s = O[I] === F
        x[52] !== O.customIndustry || x[53] !== O.customRole || x[54] !== s || x[55] !== I
          ? ((e = function () {
              let e = "role" === I ? O.customRole : O.customIndustry
              N(s ? e : "")
            }),
            (x[52] = O.customIndustry),
            (x[53] = O.customRole),
            (x[54] = s),
            (x[55] = I),
            (x[56] = e))
          : (e = x[56])
        let o = e
        ;((l = eD.Ab),
          (_ = q),
          (c = S),
          (u = "start"),
          (d = "menuFixed"),
          x[57] === Symbol.for("react.memo_cache_sentinel")
            ? ((p = (e) => {
                R.current && e.preventDefault()
              }),
              (x[57] = p))
            : (p = x[57]))
        let g = eZ[I]
        ;(x[58] !== g
          ? ((m = (0, r.jsx)(eD.ms.SectionLabel, { children: (0, r.jsx)(h.A, { ...g }) })), (x[58] = g), (x[59] = m))
          : (m = x[59]),
          x[60] !== F || x[61] !== s || x[62] !== o || x[63] !== j
            ? ((t = s && (0, r.jsx)(eD.ms.RadioItem, { value: F, onSelect: o, children: j })),
              (x[60] = F),
              (x[61] = s),
              (x[62] = o),
              (x[63] = j),
              (x[64] = t))
            : (t = x[64]),
          x[65] !== F || x[66] !== M
            ? ((n = (e) => {
                let { value: t, label: n, answer: a } = e
                return t === F ? null : (0, r.jsx)(eD.ms.RadioItem, { value: t, onSelect: () => M(a), children: n }, t)
              }),
              (x[65] = F),
              (x[66] = M),
              (x[67] = n))
            : (n = x[67]),
          (f = (0, r.jsxs)(eD.ms.RadioGroup, {
            value: O[I] ?? "",
            className: "max-h-52 overflow-y-auto",
            children: [t, a.map(n)],
          })),
          x[68] === Symbol.for("react.memo_cache_sentinel")
            ? ((y = (0, r.jsx)(eD.ms.Separator, {})), (x[68] = y))
            : (y = x[68]),
          (i = eD.ms.Item),
          (w = o),
          (k = a.find((e) => e.value === F)?.label),
          (x[32] = O),
          (x[33] = F),
          (x[34] = S),
          (x[35] = I),
          (x[36] = C),
          (x[37] = j),
          (x[38] = M),
          (x[39] = q),
          (x[40] = i),
          (x[41] = l),
          (x[42] = c),
          (x[43] = u),
          (x[44] = d),
          (x[45] = p),
          (x[46] = m),
          (x[47] = f),
          (x[48] = y),
          (x[49] = w),
          (x[50] = k),
          (x[51] = _))
      } else
        ((i = x[40]),
          (l = x[41]),
          (c = x[42]),
          (u = x[43]),
          (d = x[44]),
          (p = x[45]),
          (m = x[46]),
          (f = x[47]),
          (y = x[48]),
          (w = x[49]),
          (k = x[50]),
          (_ = x[51]))
      return (
        x[69] !== i || x[70] !== w || x[71] !== k
          ? ((b = (0, r.jsx)(i, { onSelect: w, children: k })), (x[69] = i), (x[70] = w), (x[71] = k), (x[72] = b))
          : (b = x[72]),
        x[73] !== l ||
        x[74] !== c ||
        x[75] !== u ||
        x[76] !== d ||
        x[77] !== p ||
        x[78] !== m ||
        x[79] !== f ||
        x[80] !== y ||
        x[81] !== b ||
        x[82] !== _
          ? ((v = (0, r.jsxs)(l, {
              triggerButton: _,
              disabled: c,
              align: u,
              contentWidth: d,
              onCloseAutoFocus: p,
              children: [m, f, y, b],
            })),
            (x[73] = l),
            (x[74] = c),
            (x[75] = u),
            (x[76] = d),
            (x[77] = p),
            (x[78] = m),
            (x[79] = f),
            (x[80] = y),
            (x[81] = b),
            (x[82] = _),
            (x[83] = v))
          : (v = x[83]),
        v
      )
    }
    function eB(e) {
      let t,
        n,
        s,
        o,
        i,
        l,
        c,
        u,
        d,
        p,
        m,
        f,
        y,
        w,
        k,
        _,
        v = (0, a.c)(48),
        { trigger: I, field: O, value: j, disabled: S, onChange: M } = e,
        C = (0, em.A)(),
        A = (0, g.useId)(),
        N = (0, g.useRef)(null),
        [P, R] = (0, g.useState)(null)
      v[0] !== P ? ((t = P?.trim() ?? ""), (v[0] = P), (v[1] = t)) : (t = v[1])
      let E = t
      v[2] !== S || v[3] !== M || v[4] !== E || v[5] !== j
        ? ((n = function () {
            ;(!S && E && E !== j.trim() && M(E), R(null))
          }),
          (v[2] = S),
          (v[3] = M),
          (v[4] = E),
          (v[5] = j),
          (v[6] = n))
        : (n = v[6])
      let T = n,
        W = null != P
      ;(v[7] !== T || v[8] !== S || v[9] !== j
        ? ((s = (e) => {
            e ? S || R(j) : T()
          }),
          (v[7] = T),
          (v[8] = S),
          (v[9] = j),
          (v[10] = s))
        : (s = v[10]),
        v[11] !== I ? ((o = (0, r.jsx)(eH.Wv, { asChild: !0, children: I })), (v[11] = I), (v[12] = o)) : (o = v[12]))
      let q = A + "-label"
      v[13] === Symbol.for("react.memo_cache_sentinel")
        ? ((i = (e) => {
            ;(e.preventDefault(), N.current?.focus(), N.current?.select())
          }),
          (l = (e) => {
            ;(e.preventDefault(), (0, eQ.X)(e) || R(null))
          }),
          (v[13] = i),
          (v[14] = l))
        : ((i = v[13]), (l = v[14]))
      let F = A + "-label",
        z = eZ[O]
      ;(v[15] !== z ? ((c = (0, r.jsx)(h.A, { ...z })), (v[15] = z), (v[16] = c)) : (c = v[16]),
        v[17] !== A || v[18] !== c || v[19] !== F
          ? ((u = (0, r.jsx)("label", { id: F, htmlFor: A, className: "text-sm leading-5 font-medium", children: c })),
            (v[17] = A),
            (v[18] = c),
            (v[19] = F),
            (v[20] = u))
          : (u = v[20]))
      let L = P ?? ""
      ;(v[21] === Symbol.for("react.memo_cache_sentinel")
        ? ((d = (e) => R(e.currentTarget.value)), (v[21] = d))
        : (d = v[21]),
        v[22] !== T || v[23] !== E
          ? ((p = (e) => {
              "Enter" === e.key && !(0, eQ.X)(e.nativeEvent) && (e.preventDefault(), E && T())
            }),
            (v[22] = T),
            (v[23] = E),
            (v[24] = p))
          : (p = v[24]),
        v[25] !== O || v[26] !== C
          ? ((m = C.formatMessage("name" === O ? eZ.applyName : eZ.applyCompany)),
            (v[25] = O),
            (v[26] = C),
            (v[27] = m))
          : (m = v[27]))
      let Y = S || !E
      return (
        v[28] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, r.jsx)(x.I, { asset: eK.J })), (v[28] = f))
          : (f = v[28]),
        v[29] !== T || v[30] !== m || v[31] !== Y
          ? ((y = (0, r.jsx)(b.$, {
              type: "button",
              color: "chatgptPrimary",
              size: "iconCircle",
              className: "shrink-0",
              radius: "full",
              "aria-label": m,
              disabled: Y,
              onClick: T,
              children: f,
            })),
            (v[29] = T),
            (v[30] = m),
            (v[31] = Y),
            (v[32] = y))
          : (y = v[32]),
        v[33] !== S || v[34] !== A || v[35] !== L || v[36] !== p || v[37] !== y
          ? ((w = (0, r.jsx)(eC.p, {
              ref: N,
              id: A,
              size: "3xl",
              gutterSize: "md",
              className: "rounded-xl! pe-2!",
              inputClassName: "text-base!",
              maxLength: 64,
              disabled: S,
              autoComplete: "off",
              allowAutofillExtensions: !1,
              "data-codex-escape-boundary": !0,
              value: L,
              onChange: d,
              onKeyDown: p,
              endAdornment: y,
            })),
            (v[33] = S),
            (v[34] = A),
            (v[35] = L),
            (v[36] = p),
            (v[37] = y),
            (v[38] = w))
          : (w = v[38]),
        v[39] !== u || v[40] !== w || v[41] !== q
          ? ((k = (0, r.jsxs)(eH.hl, {
              side: "top",
              align: "center",
              sideOffset: 16,
              collisionPadding: 12,
              variant: "comment",
              disablePadding: !0,
              className: "w-78! gap-2.5 p-4 pb-5 shadow-2xl!",
              "aria-labelledby": q,
              onOpenAutoFocus: i,
              onEscapeKeyDown: l,
              children: [u, w],
            })),
            (v[39] = u),
            (v[40] = w),
            (v[41] = q),
            (v[42] = k))
          : (k = v[42]),
        v[43] !== k || v[44] !== W || v[45] !== s || v[46] !== o
          ? ((_ = (0, r.jsxs)(eH.AM, { open: W, onOpenChange: s, children: [o, k] })),
            (v[43] = k),
            (v[44] = W),
            (v[45] = s),
            (v[46] = o),
            (v[47] = _))
          : (_ = v[47]),
        _
      )
    }
    let eZ = (0, U.YK)({
        name: { id: "workspaceOwnerOnboarding.shortcut.editNameLabel", defaultMessage: "Name" },
        company: { id: "workspaceOwnerOnboarding.shortcut.editCompanyLabel", defaultMessage: "Company" },
        applyName: { id: "workspaceOwnerOnboarding.shortcut.applyName", defaultMessage: "Apply name" },
        applyCompany: { id: "workspaceOwnerOnboarding.shortcut.applyCompany", defaultMessage: "Apply company" },
        ...eF,
      }),
      eX = (0, U.YK)({
        hi: { id: "workspaceOwnerOnboarding.shortcut.hi", defaultMessage: "Hi, {name}!" },
        niceToMeet: { id: "workspaceOwnerOnboarding.shortcut.niceToMeet", defaultMessage: "Nice to meet you, {name}!" },
        review: { id: "workspaceOwnerOnboarding.shortcut.greatWithName", defaultMessage: "Great, {name}!" },
      })
    function e0(e) {
      var t, n
      let s,
        o,
        i,
        l,
        c,
        u,
        d,
        p,
        m,
        f,
        y,
        w,
        k,
        _,
        v,
        x,
        I,
        O,
        j,
        S,
        M,
        C = (0, a.c)(95),
        { onTextInputReady: A, joiner: N, defaults: P, photo: R, suggestedPhoto: E, lookupFailed: T, onConfirm: W } = e,
        q = void 0 !== N && N,
        F = void 0 !== T && T,
        z = (0, em.A)(),
        L = (0, g.useId)(),
        [Y, G] = (0, g.useState)(P)
      C[0] !== P ? ((s = { context: P }), (C[0] = P), (C[1] = s)) : (s = C[1])
      let [U, K] = (0, g.useState)(s),
        { context: D, previousField: H } = U,
        [Q, V] = (0, g.useState)("idle"),
        $ = "saving" === Q,
        [J, B] = (0, g.useState)(),
        [Z, X] = (0, g.useState)(!1),
        ee = void 0 !== J || R ? J : E,
        et = $ || Z,
        en = (0, g.useRef)(!1)
      if (
        C[2] !== Y ||
        C[3] !== et ||
        C[4] !== D ||
        C[5] !== L ||
        C[6] !== z ||
        C[7] !== q ||
        C[8] !== W ||
        C[9] !== A ||
        C[10] !== ee ||
        C[11] !== R ||
        C[12] !== H ||
        C[13] !== $ ||
        C[14] !== Q
      ) {
        let e,
          t,
          n,
          a,
          s,
          g,
          w,
          k,
          _,
          b,
          v,
          x,
          I,
          O = (function (e, t, n, r) {
            if (!e) return
            let a = !n || "name" === n,
              s = "role" === e && !n && ej(t, "industry"),
              o = (function (e, t, n, r, a) {
                switch (e) {
                  case "nameReview":
                    return e2.missingName
                  case "name":
                    return e2.nameQuestion
                  case "industry":
                    return e2.industryQuestion
                  case "company":
                    if (!n || !ej(t, "role")) return e2.companyQuestion
                    return a ? e2.companyForTitle : e2.companyForDepartment
                  case "role":
                    if (!ej(t, "company")) return r ? e2.missingRoleAndCompany : e2.workInIndustry
                    if (r) return e2.missingRole
                    return n ? e2.kindOfWork : e2.roleQuestion
                }
              })(e, t, a, s, r),
              i = a && "name" !== e && "nameReview" !== e && o !== e2.companyQuestion
            return {
              field: "nameReview" === e ? "name" : e,
              message: o,
              width: s ? "max-w-100" : "max-w-99",
              className: (0, eS.A)({ "leading-9": i, "[&_[role=button]]:text-secondary": i && !s }),
            }
          })(
            (p = q
              ? ["name", "role"].find((e) => !ej(D, e))
              : ((b = ej(D, "name")),
                (v = ej(D, "company")),
                (x = ej(D, "role")),
                (I = ej(D, "industry")),
                b
                  ? v || (!x && I)
                    ? x
                      ? I
                        ? void 0
                        : "industry"
                      : "role"
                    : "company"
                  : v && x && I
                    ? "nameReview"
                    : "name")),
            D,
            H,
            (i = "something_else" === Y.role),
          )
        ;((c = O?.field), (o = !O || "nameReview" === p))
        let { role: j, industry: S } = {
          role: "something_else" === Y.role ? Y.customRole : Y.role && z.formatMessage(eq[Y.role]),
          industry:
            "industry_other" === Y.industry ? Y.customIndustry : Y.industry && z.formatMessage(eT.j[Y.industry]),
        }
        C[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = function (e) {
              ;(V("idle"), G((t) => ({ ...t, ...e })))
            }),
            (C[25] = e))
          : (e = C[25])
        let M = e
        ;(C[26] !== Y || C[27] !== $
          ? ((t = function (e, t) {
              return (0, r.jsx)(eJ, { field: e, answers: Y, label: t, disabled: $, onChange: M }, e)
            }),
            (C[26] = Y),
            (C[27] = $),
            (C[28] = t))
          : (t = C[28]),
          (l = t),
          (f = async function () {
            if (!et) {
              if (c && !ej(Y, c)) return void V("missing")
              if (c && !o) {
                ;((en.current = !0), K({ context: Y, previousField: c }), V("idle"))
                return
              }
              ;(B(ee ?? null), V("saving"))
              try {
                ;(await W({ ...Y, ...(ee && { photo: ee.photo }), name: Y.name.trim(), company: Y.company.trim() }),
                  V("idle"))
              } catch {
                V("failed")
              }
            }
          }))
        let N = "industry_other" !== Y.industry && z.locale.startsWith("en") ? S?.replace(/^[A-Z](?=[a-z])/, e1) : S,
          P = i ? "title" : "department",
          E = String(!!Y.company)
        C[29] !== Y ? ((n = ej(Y, "industry")), (C[29] = Y), (C[30] = n)) : (n = C[30])
        let T = String(n),
          F = /^[aeiou]/i.test(N ?? "") ? "an" : "a"
        ;(C[31] === Symbol.for("react.memo_cache_sentinel") ? ((a = /^[aeiou]/iu), (C[31] = a)) : (a = C[31]),
          C[32] !== Y.customRole
            ? ((s = a.test(Y.customRole.trim())), (C[32] = Y.customRole), (C[33] = s))
            : (s = C[33]))
        let U = String(s),
          J = l("role", j)
        C[34] !== Y.company || C[35] !== l || C[36] !== q
          ? ((g = q ? (0, r.jsx)("strong", { children: Y.company }) : l("company", Y.company)),
            (C[34] = Y.company),
            (C[35] = l),
            (C[36] = q),
            (C[37] = g))
          : (g = C[37])
        let Z = q ? (0, r.jsx)("strong", { children: N }) : l("industry", S)
        ;(C[38] !== T ||
        C[39] !== F ||
        C[40] !== U ||
        C[41] !== J ||
        C[42] !== g ||
        C[43] !== Z ||
        C[44] !== P ||
        C[45] !== E
          ? ((w = {
              roleType: P,
              hasCompany: E,
              hasIndustry: T,
              industryArticle: F,
              startsWithVowel: U,
              role: J,
              company: g,
              industry: Z,
            }),
            (C[38] = T),
            (C[39] = F),
            (C[40] = U),
            (C[41] = J),
            (C[42] = g),
            (C[43] = Z),
            (C[44] = P),
            (C[45] = E),
            (C[46] = w))
          : (w = C[46]),
          (m = w),
          C[47] !== Y.name ? ((k = Y.name.trim()), (C[47] = Y.name), (C[48] = k)) : (k = C[48]),
          (u = k))
        let er = ee ?? void 0
        ;(C[49] !== u || C[50] !== R || C[51] !== $ || C[52] !== er
          ? ((_ = (0, r.jsx)(eM.H, {
              compact: !0,
              kind: "profile",
              name: u,
              colorKey: u,
              initialUrl: R,
              value: er,
              disabled: $,
              onChange: B,
              onEditingChange: X,
            })),
            (C[49] = u),
            (C[50] = R),
            (C[51] = $),
            (C[52] = er),
            (C[53] = _))
          : (_ = C[53]),
          (d = _),
          (y =
            O &&
            (0, r.jsxs)(r.Fragment, {
              children: [
                (0, r.jsx)("p", {
                  id: L,
                  className: O.className,
                  children: (0, r.jsx)(h.A, { ...(q && "role" === p ? e2.joinerRole : O.message), values: m }),
                }),
                (0, r.jsxs)("div", {
                  className: (0, eS.A)(
                    "flex w-full flex-col gap-3 text-sm text-default [--input-outline-border-color:var(--color-border)]",
                    O.width,
                  ),
                  children: [
                    (0, r.jsx)(eY, {
                      onTextInputReady: A,
                      field: O.field,
                      nameReview: "nameReview" === p,
                      emphasizePlaceholder: O.message === e2.missingRole,
                      disabled: $,
                      labelledBy: L,
                      answers: Y,
                      onChange: M,
                    }),
                    "missing" === Q &&
                      (0, r.jsx)("p", {
                        role: "alert",
                        className: "text-danger",
                        children: (0, r.jsx)(h.A, {
                          id: "workspaceOwnerOnboarding.shortcut.required",
                          defaultMessage: "Please answer this question to continue.",
                        }),
                      }),
                  ],
                }),
              ],
            })),
          (C[2] = Y),
          (C[3] = et),
          (C[4] = D),
          (C[5] = L),
          (C[6] = z),
          (C[7] = q),
          (C[8] = W),
          (C[9] = A),
          (C[10] = ee),
          (C[11] = R),
          (C[12] = H),
          (C[13] = $),
          (C[14] = Q),
          (C[15] = o),
          (C[16] = i),
          (C[17] = l),
          (C[18] = c),
          (C[19] = u),
          (C[20] = d),
          (C[21] = p),
          (C[22] = m),
          (C[23] = f),
          (C[24] = y))
      } else
        ((o = C[15]),
          (i = C[16]),
          (l = C[17]),
          (c = C[18]),
          (u = C[19]),
          (d = C[20]),
          (p = C[21]),
          (m = C[22]),
          (f = C[23]),
          (y = C[24]))
      let er = y,
        ea = p ?? "review"
      return (
        C[54] === Symbol.for("react.memo_cache_sentinel")
          ? ((w = (e) => {
              e && en.current && ((en.current = !1), e.focus())
            }),
            (C[54] = w))
          : (w = C[54]),
        C[55] !== A
          ? ((k = (e) => {
              let { target: t } = e
              t instanceof HTMLInputElement && "text" === t.type && A?.()
            }),
            (C[55] = A),
            (C[56] = k))
          : (k = C[56]),
        C[57] !== f
          ? ((_ = (e) => {
              ;(e.preventDefault(), f())
            }),
            (C[57] = f),
            (C[58] = _))
          : (_ = C[58]),
        C[59] !== l || C[60] !== u ? ((v = l("name", u)), (C[59] = l), (C[60] = u), (C[61] = v)) : (v = C[61]),
        C[62] !== D || C[63] !== F || C[64] !== d || C[65] !== H || C[66] !== p || C[67] !== v
          ? ((x = (0, r.jsx)(e3, { question: p, previousField: H, context: D, lookupFailed: F, name: v, photo: d })),
            (C[62] = D),
            (C[63] = F),
            (C[64] = d),
            (C[65] = H),
            (C[66] = p),
            (C[67] = v),
            (C[68] = x))
          : (x = C[68]),
        C[69] !== o || C[70] !== i || C[71] !== c || C[72] !== L || C[73] !== q || C[74] !== H || C[75] !== m
          ? ((I =
              o &&
              (0, r.jsx)("p", {
                id: c ? void 0 : L,
                className: "leading-9",
                children: (0, r.jsx)(h.A, {
                  ...(q
                    ? e2.joinerSummary
                    : ((t = i), (n = !!H), t ? (n ? e2.reviewTitle : e2.foundTitle) : n ? e2.review : e2.found)),
                  values: m,
                }),
              })),
            (C[69] = o),
            (C[70] = i),
            (C[71] = c),
            (C[72] = L),
            (C[73] = q),
            (C[74] = H),
            (C[75] = m),
            (C[76] = I))
          : (I = C[76]),
        C[77] !== Q
          ? ((O =
              "failed" === Q &&
              (0, r.jsx)("p", {
                role: "alert",
                className: "text-sm text-danger",
                children: (0, r.jsx)(h.A, {
                  id: "workspaceOwnerOnboarding.shortcut.saveError",
                  defaultMessage: "Couldn\u2019t save your details. Please try again.",
                }),
              })),
            (C[77] = Q),
            (C[78] = O))
          : (O = C[78]),
        C[79] !== o
          ? ((j = o
              ? (0, r.jsx)(h.A, { id: "workspaceOwnerOnboarding.shortcut.confirm", defaultMessage: "Confirm" })
              : (0, r.jsx)(h.A, { id: "workspaceOwnerOnboarding.continue", defaultMessage: "Continue" })),
            (C[79] = o),
            (C[80] = j))
          : (j = C[80]),
        C[81] !== et || C[82] !== $ || C[83] !== j
          ? ((S = (0, r.jsx)(b.$, {
              type: "submit",
              disabled: et,
              color: "chatgptPrimary",
              size: "setupAction",
              className: "px-4! tracking-[-0.15px]",
              radius: "full",
              loading: $,
              children: j,
            })),
            (C[81] = et),
            (C[82] = $),
            (C[83] = j),
            (C[84] = S))
          : (S = C[84]),
        C[85] !== er ||
        C[86] !== L ||
        C[87] !== x ||
        C[88] !== I ||
        C[89] !== O ||
        C[90] !== S ||
        C[91] !== ea ||
        C[92] !== k ||
        C[93] !== _
          ? ((M = (0, r.jsx)(es, {
              children: (0, r.jsxs)(
                "form",
                {
                  className: "flex flex-col items-start gap-8 wrap-anywhere",
                  "aria-labelledby": L,
                  tabIndex: -1,
                  ref: w,
                  onFocusCapture: k,
                  onSubmit: _,
                  children: [x, I, er, O, S],
                },
                ea,
              ),
            })),
            (C[85] = er),
            (C[86] = L),
            (C[87] = x),
            (C[88] = I),
            (C[89] = O),
            (C[90] = S),
            (C[91] = ea),
            (C[92] = k),
            (C[93] = _),
            (C[94] = M))
          : (M = C[94]),
        M
      )
    }
    function e1(e) {
      return e.toLowerCase()
    }
    let e2 = (0, U.YK)({
      missingName: {
        id: "workspaceOwnerOnboarding.shortcut.missingName",
        defaultMessage: "We didn\u2019t catch your name.",
      },
      nameQuestion: { id: "workspaceOwnerOnboarding.shortcut.nameQuestion", defaultMessage: "What\u2019s your name?" },
      companyQuestion: {
        id: "workspaceOwnerOnboarding.shortcut.companyQuestion",
        defaultMessage: "What\u2019s your company called?",
      },
      companyForTitle: {
        id: "workspaceOwnerOnboarding.shortcut.companyForTitle",
        defaultMessage: "Where do you work as {startsWithVowel, select, true {an} other {a}} {role}?",
      },
      companyForDepartment: {
        id: "workspaceOwnerOnboarding.shortcut.companyForDepartment",
        defaultMessage: "Where do you work in {role}?",
      },
      missingRole: {
        id: "workspaceOwnerOnboarding.shortcut.missingRole",
        defaultMessage: "We couldn\u2019t find your role. What do you do at {company}?",
      },
      missingRoleAndCompany: {
        id: "workspaceOwnerOnboarding.shortcut.missingRoleAndCompany",
        defaultMessage: "We couldn\u2019t find your role. What do you do at your company?",
      },
      workInIndustry: {
        id: "workspaceOwnerOnboarding.shortcut.workInIndustry",
        defaultMessage: "What kind of work do you do in {industry}?",
      },
      kindOfWork: {
        id: "workspaceOwnerOnboarding.shortcut.kindOfWork",
        defaultMessage: "What kind of work do you do at {company}?",
      },
      joinerRole: { id: "workspaceJoinerOnboarding.shortcut.role", defaultMessage: "What type of work do you do?" },
      joinerSummary: {
        id: "workspaceJoinerOnboarding.shortcut.workSummary",
        defaultMessage:
          "{roleType, select, title {You\u2019re {startsWithVowel, select, true {an} other {a}} {role}} other {You work in {role}}}{hasCompany, select, true { at {company}} other {}}{hasIndustry, select, true {{hasCompany, select, true {, } other { at }}{industryArticle, select, an {an} other {a}} {industry} company} other {}}.",
      },
      roleQuestion: {
        id: "workspaceOwnerOnboarding.shortcut.roleQuestion",
        defaultMessage: "What type of work do you do at {company}?",
      },
      industryQuestion: {
        id: "workspaceOwnerOnboarding.shortcut.industryQuestion",
        defaultMessage: "What industry is {company} in?",
      },
      reviewTitle: {
        id: "workspaceOwnerOnboarding.shortcut.reviewTitle",
        defaultMessage:
          "So you\u2019re {startsWithVowel, select, true {an} other {a}} {role} at {company} working in the {industry} industry?",
      },
      foundTitle: {
        id: "workspaceOwnerOnboarding.shortcut.foundTitle",
        defaultMessage:
          "It looks like you\u2019re {startsWithVowel, select, true {an} other {a}} {role} at {company} working in the {industry} industry.",
      },
      review: {
        id: "workspaceOwnerOnboarding.shortcut.review",
        defaultMessage: "So you work in {role} at {company} in the {industry} industry?",
      },
      found: {
        id: "workspaceOwnerOnboarding.shortcut.found",
        defaultMessage: "It looks like you work in {role} at {company} in the {industry} industry.",
      },
    })
    function e3(e) {
      let t,
        n,
        s,
        o,
        i,
        l = (0, a.c)(21),
        { question: c, previousField: u, context: d, lookupFailed: p, name: m, photo: g } = e
      if (l[0] !== d || l[1] !== p || l[2] !== g || l[3] !== u || l[4] !== c) {
        n = Symbol.for("react.early_return_sentinel")
        e: {
          var f, y, w
          let e = ej(d, "role"),
            a = e || ej(d, "company") || ej(d, "industry")
          if ("name" === c && (p || a)) {
            let e
            ;(l[7] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, r.jsx)(eo, {})), (l[7] = e)) : (e = l[7]),
              (n = e))
            break e
          }
          if ("name" === c) {
            let e
            ;(l[8] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, r.jsx)("p", {
                  children: (0, r.jsx)(h.A, {
                    id: "workspaceOwnerOnboarding.shortcut.nothingFound",
                    defaultMessage: "Hi! We couldn\u2019t find much info about you.",
                  }),
                })),
                (l[8] = e))
              : (e = l[8]),
              (n = e))
            break e
          }
          if ("nameReview" === c) {
            let e, t
            ;(l[9] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, r.jsx)(h.A, { id: "workspaceOwnerOnboarding.shortcut.hello", defaultMessage: "Hi!" })),
                (l[9] = e))
              : (e = l[9]),
              l[10] !== g
                ? ((t = (0, r.jsxs)("div", { className: "flex items-center gap-3", children: [e, g] })),
                  (l[10] = g),
                  (l[11] = t))
                : (t = l[11]),
              (n = t))
            break e
          }
          if ("company" === c && "role" === u) {
            let e
            ;(l[12] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, r.jsx)("p", {
                  children: (0, r.jsx)(h.A, {
                    id: "workspaceOwnerOnboarding.shortcut.gotIt",
                    defaultMessage: "Got it!",
                  }),
                })),
                (l[12] = e))
              : (e = l[12]),
              (n = e))
            break e
          }
          if (c && u && "name" !== u) {
            n = null
            break e
          }
          ;((f = c),
            (y = u),
            (w = e),
            (t = !f && y ? eX.review : "name" !== y && ("company" !== f || w) ? eX.hi : eX.niceToMeet))
        }
        ;((l[0] = d), (l[1] = p), (l[2] = g), (l[3] = u), (l[4] = c), (l[5] = t), (l[6] = n))
      } else ((t = l[5]), (n = l[6]))
      if (n !== Symbol.for("react.early_return_sentinel")) return n
      let k = t
      return (
        l[13] !== m ? ((s = { name: m }), (l[13] = m), (l[14] = s)) : (s = l[14]),
        l[15] !== k || l[16] !== s
          ? ((o = (0, r.jsx)("p", { className: "min-w-0", children: (0, r.jsx)(h.A, { ...k, values: s }) })),
            (l[15] = k),
            (l[16] = s),
            (l[17] = o))
          : (o = l[17]),
        l[18] !== g || l[19] !== o
          ? ((i = (0, r.jsxs)("div", { className: "flex max-w-full items-center gap-3", children: [o, g] })),
            (l[18] = g),
            (l[19] = o),
            (l[20] = i))
          : (i = l[20]),
        i
      )
    }
    var e4 = n("d7QT"),
      e6 = n("w5lF")
    let e5 = { google: "/business-onboarding/suggestions", microsoft: "/business-onboarding/suggestions/microsoft" },
      e8 = w.gMt("status", [
        w.Ikc({ status: w.euz("queued"), request_id: w.uRe() }),
        w.Ikc({ status: w.euz("throttled") }),
        w.Ikc({ status: w.euz("unavailable") }),
      ]),
      e7 = w.Ikc({ value: w.YjP() }).nullish(),
      e9 = w.gMt("status", [
        w.Ikc({ status: w.euz("not_ready") }),
        w.Ikc({
          status: w.euz("ready"),
          result: w.Ikc({
            request_id: w.uRe(),
            profile: w.Ikc({ name: e7, role: e7, company: e7, industry: e7 }).nullish(),
          }),
        }),
      ]),
      te = w.Ikc({ provider: w.k5n(["google", "microsoft"]), requestId: w.uRe() })
    function tt(e) {
      return { accountId: e.workspaceId, userId: e.userId }
    }
    function tn(e, t) {
      return (
        null != e &&
        null == t.data &&
        ("error" !== t.status ||
          (function (e) {
            if (e instanceof e4.G) return !1
            if (e && "object" == typeof e && "status" in e && "number" == typeof e.status) {
              let t = e.status
              return (0, e$.E)(t, 0, 408, 429) || (t >= 500 && t < 600)
            }
            return (
              (0, e6.cb)(e) || (e instanceof Error && ["TimeoutError", "NetworkError", "AbortError"].includes(e.name))
            )
          })(t.error))
      )
    }
    async function tr(e, t, n, r) {
      ;(0, W.M)(e)
      let a = AbortSignal.timeout(1e4),
        s = e9.parse(
          await ex.Request.safeGet(e5[t], {
            parameters: { query: n ? { request_id: n } : {} },
            expectedIdentity: tt(e),
            cache: "no-store",
            retry: "never",
            signal: r ? AbortSignal.any([r, a]) : a,
          }),
        )
      return ((0, W.M)(e), "ready" !== s.status || (n && s.result.request_id !== n) ? null : s.result)
    }
    function ta(e) {
      let t,
        n,
        s,
        o,
        i,
        l,
        c,
        u,
        d,
        p,
        f,
        h,
        y,
        w,
        k,
        _,
        b,
        v,
        x,
        I,
        O,
        j,
        S,
        M,
        C = (0, a.c)(91),
        {
          onTextInputReady: A,
          onNotice: N,
          joinerCompany: P,
          identity: E,
          run: T,
          generationStartedAt: q,
          photoLinkId: F,
          unavailableMailbox: z,
          onConfirm: L,
          onManual: Y,
          manualPending: G,
        } = e,
        U = (0, m.gh)(R.u),
        D = (0, g.useRef)(!1),
        H = void 0 !== P,
        Q = (0, em.A)()
      ;(C[0] !== E ? ((t = () => (0, W.M)(E)), (C[0] = E), (C[1] = t)) : (t = C[1]),
        C[2] !== E.userId || C[3] !== E.workspaceId || C[4] !== t
          ? ((n = { accountId: E.workspaceId, userId: E.userId, assertCurrentIdentity: t }),
            (s = ep.I),
            (o = (0, ef.m)({ ...n, enabled: !0 })),
            (C[2] = E.userId),
            (C[3] = E.workspaceId),
            (C[4] = t),
            (C[5] = n),
            (C[6] = s),
            (C[7] = o))
          : ((n = C[5]), (s = C[6]), (o = C[7])))
      let { data: V, isError: $ } = s(o),
        J = !H
      C[8] !== J ? ((i = { enabled: J }), (C[8] = J), (C[9] = i)) : (i = C[9])
      let { data: B, isError: Z } = (0, m._U)(eb.yh, E, i)
      ;(C[10] !== E.userId || C[11] !== E.workspaceId
        ? ((l = ["joiner-onboarding-metadata", E.workspaceId, E.userId]),
          (C[10] = E.userId),
          (C[11] = E.workspaceId),
          (C[12] = l))
        : (l = C[12]),
        C[13] !== E
          ? ((c = (e) => {
              let { signal: t } = e
              return (0, eb.DA)(E, t)
            }),
            (C[13] = E),
            (C[14] = c))
          : (c = C[14]),
        C[15] !== H || C[16] !== l || C[17] !== c
          ? ((u = { queryKey: l, queryFn: c, enabled: H, staleTime: 1 / 0, retry: !1, gcTime: 0 }),
            (C[15] = H),
            (C[16] = l),
            (C[17] = c),
            (C[18] = u))
          : (u = C[18]))
      let X = (0, ep.I)(u),
        { data: ee, isError: et } = (0, m._U)(e_.X, E),
        en = (0, m.Ul)(K.s),
        [er, ea] = (0, g.useState)(),
        es = T?.requestId === er ? null : T
      C[19] !== es || C[20] !== E || C[21] !== en
        ? ((d = (0, ev.j)({
            queryKey: ["owner-shortcut", E.userId, E.workspaceId, es],
            retry: !1,
            gcTime: 0,
            staleTime: 1 / 0,
            refetchOnWindowFocus: !1,
            refetchOnReconnect: !1,
            queryFn: async ({ signal: e }) => (null == es ? null : tr(E, es.provider, es.requestId, e)),
            enabled: ({ state: e }) => en && tn(es, e),
            refetchInterval: ({ state: e }) => ("error" === e.status ? 5e3 : 2e3),
          })),
          (C[19] = es),
          (C[20] = E),
          (C[21] = en),
          (C[22] = d))
        : (d = C[22])
      let eo = (0, ep.I)(d)
      C[23] !== E || C[24] !== F
        ? ((p = (0, ev.j)({
            queryKey: ["owner-shortcut-photo", E.userId, E.workspaceId, F],
            enabled: !!F,
            retry: !1,
            gcTime: 0,
            staleTime: 1 / 0,
            queryFn: async ({ signal: e }) => {
              if (!F) return null
              ;(0, W.M)(E)
              let { content_base64: t, mime_type: n } = eO.parse(
                  await ex.Request.safeGet("/accounts/{account_id}/onboarding_photo/{link_id}", {
                    parameters: { path: { account_id: E.workspaceId, link_id: F } },
                    expectedIdentity: { accountId: E.workspaceId, userId: E.userId },
                    signal: AbortSignal.any([e, AbortSignal.timeout(1e4)]),
                    cache: "no-store",
                    retry: "never",
                  }),
                ),
                r = `data:${n};base64,${t}`,
                a = new Image()
              return (
                (a.src = r),
                await a.decode(),
                (0, W.M)(E),
                {
                  previewUrl: r,
                  photo: new File([(0, eI.K)(t)], "image/jpeg" === n ? "photo.jpg" : "photo.png", { type: n }),
                }
              )
            },
          })),
          (C[23] = E),
          (C[24] = F),
          (C[25] = p))
        : (p = C[25])
      let { data: ec, isLoading: eu } = (0, ep.I)(p),
        ed = (0, g.useRef)(void 0),
        ey = (0, eh.d2)(n),
        ew = T?.provider ?? z
      C[26] !== es || C[27] !== eo ? ((f = tn(es, eo)), (C[26] = es), (C[27] = eo), (C[28] = f)) : (f = C[28])
      let ek = f,
        ej = T?.requestId
      ;(C[29] !== q || C[30] !== ej || C[31] !== ek
        ? ((h = () => {
            if (!ek || !ej) return
            let e = setTimeout(() => ea(ej), Math.max(0, 45e3 - (null == q ? 0 : Math.max(0, Date.now() - q))))
            return () => clearTimeout(e)
          }),
          (y = [ek, ej, q]),
          (C[29] = q),
          (C[30] = ej),
          (C[31] = ek),
          (C[32] = h),
          (C[33] = y))
        : ((h = C[32]), (y = C[33])),
        (0, g.useEffect)(h, y))
      let eS = null != ew && !ek && eo.data?.profile == null,
        eM = eS && V?.viewer_access.can_edit && (H || !!B) && !!ee
      if (
        (C[34] !== Q || C[35] !== ew || C[36] !== N || C[37] !== U || C[38] !== eM
          ? ((w = () => {
              !eM ||
                D.current ||
                ((D.current = !0),
                (N ?? ((e) => U.get(eg.Id).info(e)))(
                  Q.formatMessage(
                    {
                      id: "workspaceOwnerOnboarding.shortcut.mailboxLookupToast",
                      defaultMessage: "We couldn\u2019t suggest details from {mailbox}. You can enter them manually.",
                    },
                    { mailbox: "microsoft" === ew ? "Outlook" : "Gmail" },
                  ),
                ))
            }),
            (k = [N, eM, ew, U, Q]),
            (C[34] = Q),
            (C[35] = ew),
            (C[36] = N),
            (C[37] = U),
            (C[38] = eM),
            (C[39] = w),
            (C[40] = k))
          : ((w = C[39]), (k = C[40])),
        (0, g.useEffect)(w, k),
        ($ && !V) || (!H && Z && !B) || (et && !ee) || (V && !V.viewer_access.can_edit))
      ) {
        let e
        return (
          C[41] !== G || C[42] !== Y
            ? ((e = (0, r.jsx)(el, { onManual: Y, manualPending: G })), (C[41] = G), (C[42] = Y), (C[43] = e))
            : (e = C[43]),
          e
        )
      }
      if (ek) {
        let e
        return (
          C[44] !== q || C[45] !== ew || C[46] !== eo.isError
            ? ((e = (0, r.jsx)(ei, { provider: ew, startedAt: q, reconnecting: eo.isError })),
              (C[44] = q),
              (C[45] = ew),
              (C[46] = eo.isError),
              (C[47] = e))
            : (e = C[47]),
          e
        )
      }
      if (!V || (!H && !B) || !ee || (H && (X.isPending || eu))) {
        let e
        return (
          C[48] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, r.jsx)(ei, {})), (C[48] = e)) : (e = C[48]),
          e
        )
      }
      let eC = eo.data?.profile
      C[49] !== B?.metadata
        ? ((_ = B?.metadata ?? { business_name: null, industry: null, custom_industry: null }),
          (C[49] = B?.metadata),
          (C[50] = _))
        : (_ = C[50])
      let eA = _
      if (
        C[51] !== E ||
        C[52] !== H ||
        C[53] !== P ||
        C[54] !== ee ||
        C[55] !== X ||
        C[56] !== eA ||
        C[57] !== A ||
        C[58] !== V.profile_details.display_name ||
        C[59] !== U ||
        C[60] !== eC ||
        C[61] !== ey ||
        C[62] !== B
      ) {
        let e,
          t = eL(
            null == eC
              ? {
                  name: V.profile_details.display_name,
                  company: eA.business_name,
                  role: ee.role,
                  industry: eA.industry,
                  customRole: ee.custom_role,
                  customIndustry: eA.custom_industry,
                }
              : {
                  name: eC?.name?.value,
                  company: eC?.company?.value,
                  role: eC?.role?.value,
                  industry: eC?.industry?.value,
                },
          )
        ;(C[68] !== E ||
        C[69] !== H ||
        C[70] !== ee ||
        C[71] !== eA ||
        C[72] !== V.profile_details.display_name ||
        C[73] !== U ||
        C[74] !== ey ||
        C[75] !== B
          ? ((e = async (e) => {
              ;(0, W.M)(E)
              let { role: t, metadata: n } = (function (e, t, n) {
                  let { role: r, industry: a, company: s } = e,
                    o = "something_else" === r ? e.customRole.trim() : "",
                    i = "industry_other" === a ? e.customIndustry.trim() : "",
                    l = r !== t.role || ("something_else" === r && o !== t.custom_role),
                    c = null != a && (a !== n.industry || ("industry_other" === a && i !== n.custom_industry))
                  return {
                    role: r && l ? { role: r, customRole: o } : null,
                    metadata:
                      s && (s !== n.business_name || c)
                        ? { business_name: s, ...(c ? { industry: a, custom_industry: i } : {}) }
                        : null,
                  }
                })(e, ee, eA),
                r = [],
                a = e.photo !== ed.current ? e.photo : void 0
              ;((a || e.name !== V.profile_details.display_name?.trim()) &&
                r.push(
                  ey.mutateAsync({ displayName: e.name, photo: a }).then(() => {
                    a && (ed.current = a)
                  }),
                ),
                t && r.push((0, e_.d)(U, E, t.role, t.customRole)),
                !H &&
                  B &&
                  n &&
                  r.push(
                    (0, eb.if)(E, n).then((e) => {
                      U.query.setData(eb.yh, E, { ...B, metadata: e })
                    }),
                  ))
              let s = (await Promise.allSettled(r)).find(ts)
              if (s) throw s.reason
              ;(0, W.M)(E)
            }),
            (C[68] = E),
            (C[69] = H),
            (C[70] = ee),
            (C[71] = eA),
            (C[72] = V.profile_details.display_name),
            (C[73] = U),
            (C[74] = ey),
            (C[75] = B),
            (C[76] = e))
          : (e = C[76]),
          (v = e),
          (b = e0),
          (x = A),
          (I = H),
          (O = H
            ? (function (e) {
                let t = e.industry?.trim()
                if ("other" === t) return eL({ ...e, industry: "industry_other" })
                let n = eL(e)
                return n.industry || !t || "industry_other" === t
                  ? n
                  : {
                      ...n,
                      industry: "industry_other",
                      customIndustry: t.replace(/^industry_/, "").replaceAll("_", " "),
                    }
              })({
                ...t,
                company: X.data?.business_name?.trim() || P,
                industry: X.data?.industry,
                customIndustry: X.data?.custom_industry,
              })
            : t),
          (C[51] = E),
          (C[52] = H),
          (C[53] = P),
          (C[54] = ee),
          (C[55] = X),
          (C[56] = eA),
          (C[57] = A),
          (C[58] = V.profile_details.display_name),
          (C[59] = U),
          (C[60] = eC),
          (C[61] = ey),
          (C[62] = B),
          (C[63] = b),
          (C[64] = v),
          (C[65] = x),
          (C[66] = I),
          (C[67] = O))
      } else ((b = C[63]), (v = C[64]), (x = C[65]), (I = C[66]), (O = C[67]))
      return (
        C[77] !== V.profile_details.profile_picture_url
          ? ((j = (function (e) {
              if (
                !(!e || e.startsWith("https://cdn.auth0.com/avatars/")) &&
                "https://cdn.openai.com/sora/images/profile_placeholder_v4.png" !== e
              )
                return e
            })(V.profile_details.profile_picture_url)),
            (C[77] = V.profile_details.profile_picture_url),
            (C[78] = j))
          : (j = C[78]),
        C[79] !== L || C[80] !== v ? ((S = (e) => L(() => v(e))), (C[79] = L), (C[80] = v), (C[81] = S)) : (S = C[81]),
        C[82] !== b ||
        C[83] !== eS ||
        C[84] !== ec ||
        C[85] !== x ||
        C[86] !== I ||
        C[87] !== O ||
        C[88] !== j ||
        C[89] !== S
          ? ((M = (0, r.jsx)(b, {
              onTextInputReady: x,
              joiner: I,
              defaults: O,
              photo: j,
              suggestedPhoto: ec,
              lookupFailed: eS,
              onConfirm: S,
            })),
            (C[82] = b),
            (C[83] = eS),
            (C[84] = ec),
            (C[85] = x),
            (C[86] = I),
            (C[87] = O),
            (C[88] = j),
            (C[89] = S),
            (C[90] = M))
          : (M = C[90]),
        M
      )
    }
    function ts(e) {
      return "rejected" === e.status
    }
    function to(e) {
      let t,
        n,
        s,
        o = (0, a.c)(15),
        [i, l] = (0, g.useState)(),
        [c, u] = (0, g.useState)(!1),
        d = (0, T.a)()
      if (c) return e.fallback
      if (!i) {
        let t, n
        return (
          o[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = () => l({ shortcutRun: null })), (o[0] = t))
            : (t = o[0]),
          o[1] !== e
            ? ((n = (0, r.jsx)(ti, { ...e, manualPending: !1, onManual: t, onJoinerReview: l })),
              (o[1] = e),
              (o[2] = n))
            : (n = o[2]),
          n
        )
      }
      return (
        o[3] === Symbol.for("react.memo_cache_sentinel") ? ((t = () => u(!0)), (o[3] = t)) : (t = o[3]),
        o[4] !== d || o[5] !== e
          ? ((n = async (t) => {
              ;(await t(), d() && (0, W.L)(e.identity) && (await e.onConfirmed()))
            }),
            (o[4] = d),
            (o[5] = e),
            (o[6] = n))
          : (n = o[6]),
        o[7] !== e.company ||
        o[8] !== e.identity ||
        o[9] !== i.generationStartedAt ||
        o[10] !== i.photoLinkId ||
        o[11] !== i.shortcutRun ||
        o[12] !== i.unavailableMailbox ||
        o[13] !== n
          ? ((s = (0, r.jsx)(ta, {
              identity: e.identity,
              joinerCompany: e.company,
              photoLinkId: i.photoLinkId,
              run: i.shortcutRun,
              generationStartedAt: i.generationStartedAt,
              unavailableMailbox: i.unavailableMailbox,
              manualPending: !1,
              onManual: t,
              onConfirm: n,
            })),
            (o[7] = e.company),
            (o[8] = e.identity),
            (o[9] = i.generationStartedAt),
            (o[10] = i.photoLinkId),
            (o[11] = i.shortcutRun),
            (o[12] = i.unavailableMailbox),
            (o[13] = n),
            (o[14] = s))
          : (s = o[14]),
        s
      )
    }
    function ti(e) {
      let t,
        n,
        s,
        o,
        i,
        l,
        c,
        u,
        d,
        h,
        w,
        b,
        v,
        x,
        I,
        j,
        P,
        E,
        q,
        F,
        z,
        L = (0, a.c)(72),
        {
          onJoinerReview: Y,
          onWelcomeShown: G,
          replay: U,
          identity: K,
          accountOwnerId: D,
          onManual: H,
          manualPending: Q,
        } = e,
        V = (0, m.gh)(R.u),
        $ = (0, y.Zp)(),
        J = (0, y.zy)(),
        B = (0, g.useId)()
      L[0] !== K.userId || L[1] !== K.workspaceId
        ? ((t = { userId: K.userId, accountId: K.workspaceId }), (L[0] = K.userId), (L[1] = K.workspaceId), (L[2] = t))
        : (t = L[2])
      let Z = t,
        X = null != Y
      L[3] !== K || L[4] !== U || L[5] !== X
        ? ((n = { ...K, personalConnectionsOnly: !0, reuseConnectedApps: !0, joiner: X, shortcutReplay: U }),
          (L[3] = K),
          (L[4] = U),
          (L[5] = X),
          (L[6] = n))
        : (n = L[6])
      let ee = n
      L[7] !== Z ? ((s = { ...Z, includeWorkspaceStats: !1 }), (L[7] = Z), (L[8] = s)) : (s = L[8])
      let et = (0, m._U)(_.Q, s),
        en = U ? new URLSearchParams(J.search).get("shortcutMx") : null,
        [er, ea] = (0, g.useState)()
      ;(void 0 === er &&
        ("google" === en || "microsoft" === en
          ? ea(en)
          : "unknown" === en
            ? ea(null)
            : et.isPending || ea(et.isError ? null : (et.data ?? null))),
        L[9] !== er
          ? ((o = () => {
              if (void 0 !== er) return
              let e = setTimeout(() => ea(null), 1500)
              return () => clearTimeout(e)
            }),
            (i = [er]),
            (L[9] = er),
            (L[10] = o),
            (L[11] = i))
          : ((o = L[10]), (i = L[11])),
        (0, g.useEffect)(o, i),
        L[12] !== D || L[13] !== Z || L[14] !== V
          ? ((l = async function () {
              return (
                await (0, C.YF)(V.queryClient, Z),
                V.queryClient.fetchQuery((0, C.ub)({ ...Z, accountOwnerId: D }))
              )
            }),
            (L[12] = D),
            (L[13] = Z),
            (L[14] = V),
            (L[15] = l))
          : (l = L[15]))
      let es = l
      L[16] !== Z || L[17] !== es || L[18] !== ee || L[19] !== V
        ? ((c = async function (e) {
            await Promise.all([es(), V.query.fetch(S.te, Z)])
            let { isCurrent: t, apps: n } = V.get(N.K, ee),
              r = e ? (0, O.jY)(n, e) : n
            if (!t || 0 === r.length) throw Error("No available work apps")
            return { provider: e }
          }),
          (L[16] = Z),
          (L[17] = es),
          (L[18] = ee),
          (L[19] = V),
          (L[20] = c))
        : (c = L[20])
      let eo = c,
        el = (0, g.useRef)(void 0),
        [ec, eu] = (0, g.useState)(!1)
      L[21] === Symbol.for("react.memo_cache_sentinel")
        ? ((u = function () {
            let e = el.current
            return ((el.current = void 0), e)
          }),
          (L[21] = u))
        : (u = L[21])
      let ed = u
      ;(L[22] === Symbol.for("react.memo_cache_sentinel")
        ? ((d = () => () => {
            el.current?.close()
          }),
          (h = []),
          (L[22] = d),
          (L[23] = h))
        : ((d = L[22]), (h = L[23])),
        (0, g.useEffect)(d, h),
        L[24] === Symbol.for("react.memo_cache_sentinel") ? ((w = () => ed()?.close()), (L[24] = w)) : (w = L[24]),
        L[25] !== eo
          ? ((b = { onError: w, mutationFn: (e) => tu(eo(e)), retry: !1 }), (L[25] = eo), (L[26] = b))
          : (b = L[26]))
      let ep = (0, p.n)(b),
        em = (0, M.I)(),
        eg = (0, g.useRef)(null),
        [ef, eh] = (0, g.useState)(null),
        ey = (0, T.a)()
      L[27] !== K || L[28] !== ey
        ? ((v = function () {
            return ey() && (0, W.L)(K)
          }),
          (L[27] = K),
          (L[28] = ey),
          (L[29] = v))
        : (v = L[29])
      let ew = v
      ;(L[30] !== ew || L[31] !== K || L[32] !== es || L[33] !== ee || L[34] !== V
        ? ((x = async (e) => {
            let { mailbox: t, fallbackAppId: n } = e
            if (!t && !n) return null
            let { apps: r, ready: a } = await tu(
              (async function e(t, n, r, a = [400, 1e3, 2e3, 3e3]) {
                let s = await t(),
                  o = s.some((e) => e.ready && td(e.id) === n),
                  [i, ...l] = a
                return n && !o && null != i && r()
                  ? (await new Promise((e) => setTimeout(e, i)), r() ? e(t, n, r, l) : { apps: s, ready: o })
                  : { apps: s, ready: o }
              })(es, t, ew),
            )
            return ew() && V.get(N.K, ee).isCurrent
              ? {
                  existingLink: r.find((e) => e.id === n)?.readyLinkId,
                  run:
                    t && a
                      ? await (async function (e, t) {
                          ;(0, W.M)(e)
                          let n = e8.parse(
                            await ex.Request.safePost(e5[t], {
                              expectedIdentity: tt(e),
                              retry: "never",
                              signal: AbortSignal.timeout(1e4),
                            }),
                          )
                          if (((0, W.M)(e), "throttled" === n.status)) {
                            let n = await tr(e, t)
                            return n ? { provider: t, requestId: n.request_id } : null
                          }
                          return "queued" === n.status ? { provider: t, requestId: n.request_id } : null
                        })(K, t).catch(tc)
                      : null,
                }
              : null
          }),
          (L[30] = ew),
          (L[31] = K),
          (L[32] = es),
          (L[33] = ee),
          (L[34] = V),
          (L[35] = x))
        : (x = L[35]),
        L[36] === Symbol.for("react.memo_cache_sentinel") ? ((I = () => eg.current), (L[36] = I)) : (I = L[36]),
        L[37] !== x ? ((j = { mutationFn: x, onSettled: I, retry: !1 }), (L[37] = x), (L[38] = j)) : (j = L[38]))
      let ek = (0, p.n)(j)
      L[39] !== K || L[40] !== J || L[41] !== $ || L[42] !== Y || L[43] !== em || L[44] !== ek
        ? ((P = function (e, t) {
            if (eg.current) return
            let n = e.map(td).find(tl) ?? null,
              r = Date.now()
            eg.current = (async function (e, t) {
              if (
                !e ||
                !document.startViewTransition ||
                !CSS.supports("selector(:active-view-transition-type(owner-orbit))")
              )
                return void t()
              try {
                let e = document.startViewTransition({ types: ["owner-orbit"], update: () => (0, f.flushSync)(t) })
                ;(e.ready.catch(() => {}), await e.finished)
              } catch {
                t()
              }
            })(null != n && !em, () => eh({ provider: n, startedAt: r }))
            let a = { mailbox: n, fallbackAppId: t ? void 0 : e[0] }
            ek.mutate(a, {
              onSettled: (e) => {
                if (!(0, W.L)(K)) return
                let a = e?.run,
                  s = {
                    shortcutRun: a ?? null,
                    generationStartedAt: r,
                    photoLinkId: t ?? e?.existingLink,
                    unavailableMailbox: null == a ? (n ?? void 0) : void 0,
                  }
                Y
                  ? Y(s)
                  : $(
                      { pathname: J.pathname, search: J.search, hash: J.hash },
                      { state: { ownerCheckout: J.state?.ownerCheckout, ...s } },
                    )
              },
            })
          }),
          (L[39] = K),
          (L[40] = J),
          (L[41] = $),
          (L[42] = Y),
          (L[43] = em),
          (L[44] = ek),
          (L[45] = P))
        : (P = L[45])
      let e_ = P
      if (ef) {
        let e
        return (L[46] !== ef ? ((e = (0, r.jsx)(ei, { ...ef })), (L[46] = ef), (L[47] = e)) : (e = L[47]), e)
      }
      let eb = ep.data,
        ev = !!Y,
        eI = er ?? null,
        eO = void 0 === er,
        ej = ep.isPending || ek.isPending,
        eS = null != eb && !ec
      return (
        L[48] !== ep || L[49] !== ec || L[50] !== er
          ? ((E = () => {
              if ((ec && ((0, f.flushSync)(() => ep.reset()), eu(!1)), er))
                try {
                  el.current = (0, k.pU)("popup")
                } catch {
                  el.current = null
                }
              ep.mutate(er ?? null)
            }),
            (L[48] = ep),
            (L[49] = ec),
            (L[50] = er),
            (L[51] = E))
          : (E = L[51]),
        L[52] !== ep.isError ||
        L[53] !== B ||
        L[54] !== Q ||
        L[55] !== H ||
        L[56] !== G ||
        L[57] !== ev ||
        L[58] !== eI ||
        L[59] !== eO ||
        L[60] !== ej ||
        L[61] !== eS ||
        L[62] !== E
          ? ((q = (0, r.jsx)(tm, {
              joiner: ev,
              onWelcomeShown: G,
              id: B,
              provider: eI,
              waiting: eO,
              checking: ej,
              unavailable: ep.isError,
              manualPending: Q,
              pickerOpen: eS,
              onManual: H,
              onConnect: E,
            })),
            (L[52] = ep.isError),
            (L[53] = B),
            (L[54] = Q),
            (L[55] = H),
            (L[56] = G),
            (L[57] = ev),
            (L[58] = eI),
            (L[59] = eO),
            (L[60] = ej),
            (L[61] = eS),
            (L[62] = E),
            (L[63] = q))
          : (q = L[63]),
        L[64] !== e_ || L[65] !== ep || L[66] !== eb || L[67] !== ee
          ? ((F =
              eb &&
              (0, r.jsx)(A.WorkspaceOwnerConnectPicker, {
                identity: ee,
                initialProvider: eb.provider,
                directBundle: { takePopup: ed, onHandoff: () => eu(!0) },
                oauthPresentation: "popup",
                onConnected: e_,
                onClose: () => {
                  ;(ed()?.close(), ep.reset())
                },
              })),
            (L[64] = e_),
            (L[65] = ep),
            (L[66] = eb),
            (L[67] = ee),
            (L[68] = F))
          : (F = L[68]),
        L[69] !== q || L[70] !== F
          ? ((z = (0, r.jsxs)(r.Fragment, { children: [q, F] })), (L[69] = q), (L[70] = F), (L[71] = z))
          : (z = L[71]),
        z
      )
    }
    function tl(e) {
      return null != e
    }
    function tc() {
      return null
    }
    async function tu(e) {
      let t
      try {
        return await Promise.race([
          e,
          new Promise((e, n) => {
            t = setTimeout(() => n(Error("App lookup timed out")), 1e4)
          }),
        ])
      } finally {
        clearTimeout(t)
      }
    }
    function td(e) {
      let t = (0, I.u)(e)
      return "gmail" === t ? "google" : "outlook-email" === t ? "microsoft" : null
    }
    function tp() {
      let e,
        t = (0, a.c)(2),
        [n, s] = (0, g.useState)("loading")
      return (
        t[0] !== n
          ? ((e = (0, r.jsx)("div", {
              ref: v.d,
              "aria-hidden": !0,
              className: `${J} overflow-hidden pause-decoration-when-hidden`,
              children:
                "failed" === n
                  ? (0, r.jsx)(x.I, { asset: d.q, className: "size-full" })
                  : (0, r.jsx)("img", {
                      alt: "",
                      src: ed,
                      className: "blossom-hvhOLZ dark:invert",
                      "data-ready": "ready" === n,
                      onLoad: () => s("ready"),
                      onError: () => s("failed"),
                    }),
            })),
            (t[0] = n),
            (t[1] = e))
          : (e = t[1]),
        e
      )
    }
    function tm(e) {
      let t,
        n,
        d,
        p,
        m,
        g,
        f,
        y,
        w,
        k,
        _,
        v,
        I,
        O,
        S,
        M,
        C,
        A = (0, a.c)(49),
        {
          joiner: N,
          onWelcomeShown: R,
          id: T,
          provider: W,
          waiting: q,
          checking: F,
          unavailable: z,
          manualPending: L,
          pickerOpen: Y,
          onManual: G,
          onConnect: U,
        } = e,
        K = void 0 !== N && N,
        D = void 0 !== q && q,
        H = void 0 !== F && F,
        Q = void 0 !== z && z,
        J = void 0 !== L && L,
        et = void 0 !== Y && Y,
        en = (0, E.AS)()
      if (W) {
        let e,
          n = "google" === W ? "Google Workspace" : "Microsoft 365"
        ;(A[0] !== n
          ? ((e = (0, r.jsx)(h.A, {
              id: "workspaceOwnerOnboarding.shortcut.connectSuite",
              defaultMessage: "Connect to {provider} and skip onboarding",
              values: { provider: n },
            })),
            (A[0] = n),
            (A[1] = e))
          : (e = A[1]),
          (t = e))
      } else {
        let e
        ;(A[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, r.jsx)(h.A, {
              id: "workspaceOwnerOnboarding.shortcut.skipWithApps",
              defaultMessage: "Skip onboarding by connecting your apps",
            })),
            (A[2] = e))
          : (e = A[2]),
          (t = e))
      }
      ;(A[3] === Symbol.for("react.memo_cache_sentinel") ? ((n = (0, r.jsx)(tp, {})), (A[3] = n)) : (n = A[3]),
        A[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, r.jsx)(h.A, {
              id: "workspaceOwnerOnboarding.shortcut.welcome",
              defaultMessage: "Welcome to ChatGPT Business",
            })),
            (A[4] = d))
          : (d = A[4]),
        A[5] !== R
          ? ((p = (0, r.jsx)("h1", {
              className: "title-PLgS5u",
              children: (0, r.jsx)(P.U, { entry: "welcome", onVisible: R, children: d }),
            })),
            (A[5] = R),
            (A[6] = p))
          : (p = A[6]))
      let er = J || H || et,
        ea = `${T}-manual`,
        es = `${T}-manual-time`
      A[7] === Symbol.for("react.memo_cache_sentinel")
        ? ((m = (0, r.jsx)(x.I, { asset: u.I, className: "manualIcon-juwSAo" })), (A[7] = m))
        : (m = A[7])
      let eo = `${T}-manual-time`
      ;(A[8] === Symbol.for("react.memo_cache_sentinel")
        ? ((g = (0, r.jsx)(h.A, { id: "workspaceOwnerOnboarding.shortcut.manualTime", defaultMessage: "~5 min" })),
          (A[8] = g))
        : (g = A[8]),
        A[9] !== eo
          ? ((f = (0, r.jsxs)("span", {
              className: Z,
              children: [m, (0, r.jsx)("span", { id: eo, className: ee, children: g })],
            })),
            (A[9] = eo),
            (A[10] = f))
          : (f = A[10]))
      let ei = `${T}-manual`
      return (
        A[11] !== K
          ? ((y = K
              ? (0, r.jsx)(h.A, {
                  id: "workspaceJoinerOnboarding.shortcut.manual",
                  defaultMessage: "Enter your info manually",
                })
              : (0, r.jsx)(h.A, {
                  id: "workspaceOwnerOnboarding.shortcut.manual",
                  defaultMessage: "Fill out your company information manually",
                })),
            (A[11] = K),
            (A[12] = y))
          : (y = A[12]),
        A[13] !== ei || A[14] !== y
          ? ((w = (0, r.jsx)("span", { id: ei, className: X, children: y })), (A[13] = ei), (A[14] = y), (A[15] = w))
          : (w = A[15]),
        A[16] !== f || A[17] !== w
          ? ((k = (0, r.jsxs)("span", { className: B, children: [f, w] })), (A[16] = f), (A[17] = w), (A[18] = k))
          : (k = A[18]),
        A[19] !== G || A[20] !== er || A[21] !== ea || A[22] !== es || A[23] !== k
          ? ((_ = (0, r.jsx)(b.$, {
              unstyled: !0,
              className: $,
              disabled: er,
              onClick: G,
              "aria-labelledby": ea,
              "aria-describedby": es,
              children: k,
            })),
            (A[19] = G),
            (A[20] = er),
            (A[21] = ea),
            (A[22] = es),
            (A[23] = k),
            (A[24] = _))
          : (_ = A[24]),
        A[25] !== H ||
        A[26] !== T ||
        A[27] !== t ||
        A[28] !== J ||
        A[29] !== U ||
        A[30] !== et ||
        A[31] !== W ||
        A[32] !== D
          ? ((v = D
              ? (0, r.jsxs)("div", {
                  className: $,
                  role: "status",
                  children: [
                    (0, r.jsx)("span", {
                      className: "sr-only",
                      children: (0, r.jsx)(h.A, {
                        id: "workspaceOwnerOnboarding.shortcut.loadingProvider",
                        defaultMessage: "Loading setup options\u2026",
                      }),
                    }),
                    (0, r.jsxs)("div", {
                      className: B,
                      "aria-hidden": "true",
                      children: [
                        (0, r.jsxs)("span", {
                          className: Z,
                          children: [
                            (0, r.jsx)("span", {
                              className: "size-7 rounded-full bg-current/15 motion-safe:animate-pulse",
                            }),
                            (0, r.jsx)("span", {
                              className: "h-6 w-14 rounded-md bg-current/15 motion-safe:animate-pulse",
                            }),
                          ],
                        }),
                        (0, r.jsx)("span", {
                          className: "mt-1 h-4 w-3/4 max-w-40 rounded bg-current/15 motion-safe:animate-pulse",
                        }),
                      ],
                    }),
                  ],
                })
              : (0, r.jsx)(b.$, {
                  unstyled: !0,
                  className: $,
                  "aria-labelledby": `${T}-connect`,
                  "aria-describedby": `${T}-connect-time`,
                  "aria-busy": H,
                  disabled: H || et || J,
                  onClick: U,
                  children: (0, r.jsxs)("span", {
                    className: B,
                    children: [
                      (0, r.jsxs)("span", {
                        className: Z,
                        children: [
                          "google" === W &&
                            (0, r.jsxs)("span", {
                              className: "flex gap-2",
                              children: [
                                (0, r.jsx)(x.I, { asset: i.g }),
                                (0, r.jsx)(x.I, { asset: o.l }),
                                (0, r.jsx)(x.I, { asset: s.P }),
                              ],
                            }),
                          "microsoft" === W && (0, r.jsx)(x.I, { asset: l.V }),
                          null == W && (0, r.jsx)(x.I, { asset: c.F }),
                          (0, r.jsx)("span", {
                            id: `${T}-connect-time`,
                            className: ee,
                            children: (0, r.jsx)(h.A, {
                              id: "workspaceOwnerOnboarding.shortcut.googleTime",
                              defaultMessage: "~1 min",
                            }),
                          }),
                        ],
                      }),
                      (0, r.jsx)("span", {
                        id: `${T}-connect`,
                        className: W ? void 0 : X,
                        children: H
                          ? (0, r.jsx)("span", {
                              className: "loading-shimmer-pure-text loading-shimmer-working",
                              children: t,
                            })
                          : t,
                      }),
                    ],
                  }),
                })),
            (A[25] = H),
            (A[26] = T),
            (A[27] = t),
            (A[28] = J),
            (A[29] = U),
            (A[30] = et),
            (A[31] = W),
            (A[32] = D),
            (A[33] = v))
          : (v = A[33]),
        A[34] !== _ || A[35] !== v
          ? ((I = (0, r.jsxs)("div", { className: "choices-bCMCZW", children: [_, v] })),
            (A[34] = _),
            (A[35] = v),
            (A[36] = I))
          : (I = A[36]),
        A[37] !== en ? ((O = en.getContext().user?.country), (A[37] = en), (A[38] = O)) : (O = A[38]),
        A[39] !== W || A[40] !== O
          ? ((S = (0, r.jsx)(j.Z, { provider: W, viewerCountry: O })), (A[39] = W), (A[40] = O), (A[41] = S))
          : (S = A[41]),
        A[42] !== Q
          ? ((M =
              Q &&
              (0, r.jsx)("p", {
                role: "status",
                className: "mt-4 text-sm text-secondary",
                children: (0, r.jsx)(h.A, {
                  id: "workspaceOwnerOnboarding.shortcut.connectionUnavailable",
                  defaultMessage: "We couldn\u2019t open your work apps. Try again or set up manually.",
                }),
              })),
            (A[42] = Q),
            (A[43] = M))
          : (M = A[43]),
        A[44] !== I || A[45] !== S || A[46] !== M || A[47] !== p
          ? ((C = (0, r.jsx)("main", {
              className: V,
              children: (0, r.jsxs)("div", { className: "welcome-UnTA_q", children: [n, p, I, S, M] }),
            })),
            (A[44] = I),
            (A[45] = S),
            (A[46] = M),
            (A[47] = p),
            (A[48] = C))
          : (C = A[48]),
        C
      )
    }
    ;((0, m.vP)(ec, !1),
      w.Ikc({
        shortcutRun: te.nullable(),
        generationStartedAt: w.aig().optional(),
        photoLinkId: w.YjP().optional(),
        unavailableMailbox: w.k5n(["google", "microsoft"]).optional(),
        shortcutConfirmed: w.euz(!0).optional(),
      }))
  },
  KpEg(e, t, n) {
    var r = n("fo2r"),
      a = n("CLax"),
      s = n("OiCI"),
      o = n("SPnB"),
      i = n("Kwur"),
      l = n("OWtl"),
      c = n("zdnx")
    let u = (0, r.vU)(l.u, (e, { get: t }) => ({
        queryKey: ["owner-onboarding", "workspace-settings", e.userId, e.workspaceId],
        enabled: t(o.o8) === e.userId && t(s.Sk) === e.workspaceId,
        staleTime: 0,
        refetchOnMount: !0,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
        queryFn: async ({ signal: t }) => {
          ;(0, c.M)(e)
          let n = await i.Request.safeGet("/accounts/{account_id}/settings", {
            parameters: { path: { account_id: e.workspaceId }, query: { include_workspace_discovery: !0 } },
            expectedIdentity: { accountId: e.workspaceId, userId: e.userId },
            signal: t,
          })
          return ((0, c.M)(e), n)
        },
      })),
      d = (0, r.vU)(l.u, (e, { get: t, scope: n }) => ({
        queryKey: ["owner-onboarding", "workspace", e.userId, e.workspaceId],
        enabled: t(o.o8) === e.userId && t(s.Sk) === e.workspaceId,
        staleTime: 0,
        refetchOnMount: !0,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
        queryFn: async ({ signal: t }) => {
          ;(0, c.M)(e)
          let [r, s, o] = await Promise.all([
            n.queryClient.fetchQuery({ ...n.query.getOptions(a.sE, e.workspaceId), staleTime: 0 }),
            p(e, t),
            n.queryClient.fetchQuery(n.query.getOptions(u, e)),
          ])
          ;(0, c.M)(e)
          let i = r.accounts[e.workspaceId],
            l = i?.account
          if (null == l || l.account_id !== e.workspaceId || "account-owner" !== l.account_user_role)
            throw Error("Owner workspace access unavailable")
          return { account: l, entitlement: i.entitlement, metadata: s, settings: o }
        },
      }))
    async function p(e, t) {
      ;(0, c.M)(e)
      let n = await i.Request.safeGet("/accounts/{account_id}/onboarding_metadata", {
        parameters: { path: { account_id: e.workspaceId } },
        additionalHeaders: { "ChatGPT-Account-ID": e.workspaceId },
        signal: t,
      })
      return ((0, c.M)(e), n)
    }
    n.d(
      t,
      {},
      {
        DA: p,
        If: async function (e, t, n, r, a) {
          ;(0, c.M)(t)
          let s = await i.Request.safePost("/accounts/{account_id}/settings/auto_accept_requests", {
            parameters: { path: { account_id: t.workspaceId } },
            expectedIdentity: { accountId: t.workspaceId, userId: t.userId },
            requestBody: null == a ? { value: n } : { value: n, source: a, process_pending_requests: !1 },
            signal: r,
          })
          if (
            ((0, c.M)(t),
            null != a &&
              (s?.auto_accept_requests !== n ||
                ("owner_setup" === a &&
                  (!("owner_setup_join_preference_confirmed" in s) || !0 !== s.owner_setup_join_preference_confirmed))))
          )
            throw Error("Workspace settings did not confirm the saved join preference")
          let o = e.query.getData(u, t)
          ;(null != o && e.query.setData(u, t, { ...o, auto_accept_requests: s.auto_accept_requests }),
            e.queryClient.invalidateQueries({ queryKey: ["workspace-settings", t.workspaceId] }))
        },
        if: async function (e, t) {
          ;(0, c.M)(e)
          let n = await i.Request.safePatch("/accounts/{account_id}/onboarding_metadata", {
            parameters: { path: { account_id: e.workspaceId } },
            additionalHeaders: { "ChatGPT-Account-ID": e.workspaceId },
            expectedIdentity: { userId: e.userId, accountId: e.workspaceId },
            requestBody: t,
          })
          return ((0, c.M)(e), n)
        },
        jz: u,
        yh: d,
      },
    )
  },
  YQNH(e, t, n) {
    let r = (0, n("H5Qk").YK)({
      industry_technology: {
        id: "workspaceOwnerOnboarding.industry.industry_technology",
        defaultMessage: "Software & technology",
      },
      industry_retail_and_commerce: {
        id: "workspaceOwnerOnboarding.industry.industry_retail_and_commerce",
        defaultMessage: "Retail & Consumer Products",
      },
      industry_food_beverage_and_agriculture: {
        id: "workspaceOwnerOnboarding.industry.industry_food_beverage_and_agriculture",
        defaultMessage: "Food, Beverage & Agriculture",
      },
      industry_travel_and_mobility: {
        id: "workspaceOwnerOnboarding.industry.industry_travel_and_mobility",
        defaultMessage: "Travel & Mobility",
      },
      industry_financial_services: {
        id: "workspaceOwnerOnboarding.industry.industry_financial_services",
        defaultMessage: "Financial Services",
      },
      industry_healthcare: {
        id: "workspaceOwnerOnboarding.industry.industry_healthcare",
        defaultMessage: "Healthcare",
      },
      industry_life_sciences: {
        id: "workspaceOwnerOnboarding.industry.industry_life_sciences",
        defaultMessage: "Life Sciences",
      },
      industry_education: { id: "workspaceOwnerOnboarding.industry.industry_education", defaultMessage: "Education" },
      industry_media_and_entertainment: {
        id: "workspaceOwnerOnboarding.industry.industry_media_and_entertainment",
        defaultMessage: "Media & Entertainment",
      },
      industry_legal_and_professional_services: {
        id: "workspaceOwnerOnboarding.industry.industry_legal_and_professional_services",
        defaultMessage: "Professional Services",
      },
      industry_industrial_and_manufacturing: {
        id: "workspaceOwnerOnboarding.industry.industry_industrial_and_manufacturing",
        defaultMessage: "Industrial & Manufacturing",
      },
      industry_energy_and_utilities: {
        id: "workspaceOwnerOnboarding.industry.industry_energy_and_utilities",
        defaultMessage: "Energy & Utilities",
      },
      industry_logistics_and_supply_chain: {
        id: "workspaceOwnerOnboarding.industry.industry_logistics_and_supply_chain",
        defaultMessage: "Logistics & Supply Chain",
      },
      industry_real_estate: {
        id: "workspaceOwnerOnboarding.industry.industry_real_estate",
        defaultMessage: "Real Estate & Construction",
      },
      industry_telecommunications: {
        id: "workspaceOwnerOnboarding.industry.industry_telecommunications",
        defaultMessage: "Telecommunications",
      },
      industry_public_sector_and_nonprofit: {
        id: "workspaceOwnerOnboarding.industry.industry_public_sector_and_nonprofit",
        defaultMessage: "Public Sector & Nonprofit",
      },
      industry_government: {
        id: "workspaceOwnerOnboarding.industry.industry_government",
        defaultMessage: "Government",
      },
      industry_research_and_science: {
        id: "workspaceOwnerOnboarding.industry.industry_research_and_science",
        defaultMessage: "Research & Science",
      },
      industry_other: { id: "workspaceOwnerOnboarding.industry.industry_other", defaultMessage: "Other" },
      noIndustry: { id: "workspaceOwnerOnboarding.industry.none", defaultMessage: "Choose your industry" },
      savedIndustry: { id: "workspaceOwnerOnboarding.industry.keep", defaultMessage: "Keep my existing industry" },
    })
    n.d(
      t,
      {},
      {
        j: r,
        v: [
          "industry_technology",
          "industry_retail_and_commerce",
          "industry_food_beverage_and_agriculture",
          "industry_travel_and_mobility",
          "industry_financial_services",
          "industry_healthcare",
          "industry_life_sciences",
          "industry_education",
          "industry_media_and_entertainment",
          "industry_legal_and_professional_services",
          "industry_industrial_and_manufacturing",
          "industry_energy_and_utilities",
          "industry_logistics_and_supply_chain",
          "industry_real_estate",
          "industry_telecommunications",
          "industry_public_sector_and_nonprofit",
          "industry_government",
          "industry_research_and_science",
          "industry_other",
        ],
      },
    )
  },
  jcwd(e, t, n) {
    var r = n("zoXj"),
      a = n("HFi9"),
      s = n.n(a),
      o = n("fo2r"),
      i = n("hOO0"),
      l = n("pDRe"),
      c = n("uc7r"),
      u = n("GFXK"),
      d = n("OWtl"),
      p = n("rvFo"),
      m = n("PLHV")
    let g = (0, o.vU)(d.u, (e) => f(e))
    function f({ accountOwnerId: e, ...t }) {
      let n = { ...t, productSku: "CONNECTOR_SETTING" }
      return (0, r.j)({
        queryKey: [...h(t), e, (0, m.O9)()],
        queryFn: async ({ client: t }) => {
          let r = (await t.fetchQuery((0, c.dZ)(n))).filter(
              (t) =>
                "OAUTH" === t.auth_type &&
                "HIDDEN" !== t.visibility &&
                !t.id.startsWith("implicit_link::") &&
                t.owners.some((t) => "USER" === t.type && t.id === e),
            ),
            a = s()(r, (e) => (0, i.$)(e.connector_id)),
            o = u.bk.filter((e) => !a[e]),
            d = new Map(
              (0 === o.length ? [] : await t.fetchQuery((0, l.zh)({ ...n, connectorIds: o }))).map((e) => [
                (0, i.$)(e.id),
                e,
              ]),
            )
          return u.bk.map((e) => {
            let t = a[e] ?? [],
              n = t.find((e) => "DISABLED_BY_ADMIN" !== e.connector_status && null == e.unavailable_reason) ?? t[0],
              r = d.get(e),
              s = n?.connector_status ?? r?.status ?? null,
              o = null != n,
              l = n ? null == n.unavailable_reason : null != r,
              c = "DISABLED_BY_ADMIN" === s,
              u = t.filter(
                (t) => null == t.unavailable_reason && "DISABLED_BY_ADMIN" !== t.connector_status && (0, i.r)(t, e),
              )
            return {
              id: e,
              installed: o,
              available: l,
              ready: u.length > 0,
              readyLinkId: 1 === u.length ? u[0].id : void 0,
              can_install: !o && l && !c,
              status: s,
              disabled_reason: c ? "disabled_by_admin" : null,
            }
          })
        },
        retry: !1,
        staleTime: p.D.FIVE_MINUTES,
        refetchOnWindowFocus: "always",
      })
    }
    function h({ accountId: e, userId: t }) {
      return ["plugins", "app-availability", "business-owner", e, t]
    }
    n.d(
      t,
      {},
      {
        YF: async function (e, t) {
          let n = { queryKey: (0, c.Ob)({ ...t, productSku: "CONNECTOR_SETTING" }) },
            r = { queryKey: h(t) }
          ;(await Promise.all([e.cancelQueries(r), e.cancelQueries(n)]),
            await e.invalidateQueries(n),
            await e.invalidateQueries(r))
        },
        Yd: g,
        ub: f,
      },
    )
  },
  caP9(e, t, n) {
    var r = n("H5Qk")
    let a = (0, r.YK)({
        google: {
          id: "workspaceOwnerOnboarding.homeCards.connectGoogleWorkspace",
          defaultMessage: "Connect to Google Workspace",
        },
        microsoft: {
          id: "workspaceOwnerOnboarding.homeCards.connectMicrosoft365",
          defaultMessage: "Connect to Microsoft 365",
        },
      }),
      s = (0, r.YK)({
        unknown: { id: "workspaceOwner.homeTiles.connectTools", defaultMessage: "Connect your tools" },
        google: { id: "workspaceOwner.homeTiles.connectGoogle", defaultMessage: "Connect Google Workspace" },
        microsoft: { id: "workspaceOwner.homeTiles.connectMicrosoft", defaultMessage: "Connect Microsoft 365" },
      })
    n.d(t, {}, { G: s, K: a })
  },
  NmWk(e, t, n) {
    var r = n("alUj"),
      a = n("niyd"),
      s = n("fo2r"),
      o = n("meUz"),
      i = n("AApV"),
      l = n("VsZQ"),
      c = n("oo2L"),
      u = n("JAom"),
      d = n("ny3N"),
      p = n("yxN2"),
      m = n("SPnB"),
      g = n("QdUF"),
      f = n("SGsN"),
      h = n("qPWs"),
      y = n("GFXK"),
      w = n("JOjL"),
      k = n("UVOO"),
      _ = n("OWtl"),
      b = n("ecE5"),
      v = n("hZax"),
      x = n("jcwd"),
      I = n("jLrM")
    function O(e) {
      let t,
        n,
        O,
        S,
        M,
        C,
        A,
        N,
        P,
        R,
        E,
        T,
        W,
        q = (0, a.c)(68),
        {
          identity: F,
          initialProvider: z,
          directBundle: L,
          description: Y,
          oauthPresentation: G,
          onConnected: U,
          onCta: K,
          onClose: D,
        } = e,
        H = (0, s.gh)(_.u),
        Q = (0, l.A)(),
        V = (0, s._U)(I.K, F),
        $ = (0, s.Ul)(m.m0),
        J = "plan" in $ ? $.plan : null,
        B = (0, v.AS)(),
        Z = (0, i.useRef)(null),
        X = function (e, t) {
          if (((Z.current = null), ek(e[0]), U)) U(ep?.ids ?? e, t)
          else if (F.personalConnectionsOnly) {
            let { workspaceId: e, userId: t } = F
            ;(0, x.YF)(H.queryClient, { accountId: e, userId: t })
          }
        },
        [ee, et] = (0, i.useState)(z),
        en = "google" === ee || "popup" === G,
        [er, ea] = (0, i.useState)(null),
        [es, eo] = (0, i.useState)(),
        [ei, el] = (0, i.useState)(!1),
        ec = (0, i.useRef)(null),
        [eu, ed] = (0, i.useState)(),
        ep = eu,
        em = ei && U && F.personalConnectionsOnly ? ep?.apps : void 0,
        eg = (0, y.jY)(em ?? V.apps, ee),
        { openPendingAppConnectPopup: ef, clearPendingAppConnect: eh } = (0, u.ZN)()
      q[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = { hostId: o.iwv, oauthReferrer: "home_suggestion" }), (q[0] = t))
        : (t = q[0])
      let { handleAppConnectOAuthStarted: ey, handleAppConnected: ew } = (0, p.t)(t),
        ek = ew
      ;(q[1] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = () => () => {
            ;(ec.current?.(), (Z.current = null))
          }),
          (O = []),
          (q[1] = n),
          (q[2] = O))
        : ((n = q[1]), (O = q[2])),
        (0, i.useEffect)(n, O))
      let e_ = er?.some(
        (e) =>
          !V.apps.some((t) => {
            let { app: n } = t
            return n.id === e
          }),
      )
      ;((0, i.useEffect)(() => {
        ;(V.isCurrent &&
          (em || "loading" === V.status || (0 !== V.apps.length && !e_ && (null == ee || 0 !== eg.length)))) ||
          D()
      }, [V, em, e_, ee, eg.length, D]),
        q[3] !== F || q[4] !== H
          ? ((S = function (e) {
              let t = H.get(I.K, F)
              return (
                !(0, g.isBrowserWorkspaceSwitchPending)() &&
                t.isCurrent &&
                e.every((e) =>
                  t.apps.some((t) => {
                    let { app: n } = t
                    return n.id === e
                  }),
                )
              )
            }),
            (q[3] = F),
            (q[4] = H),
            (q[5] = S))
          : (S = q[5]))
      let eb = S
      q[6] !== L || q[7] !== D
        ? ((M = function () {
            ;((Z.current = null), ec.current?.(), (ec.current = null), el(!1), eo(void 0), ea(null), L && D())
          }),
          (q[6] = L),
          (q[7] = D),
          (q[8] = M))
        : (M = q[8])
      let ev = M
      q[9] !== ev || q[10] !== Q || q[11] !== H
        ? ((C = function () {
            ;(ev(),
              H.get(f.Id).danger((0, c.S4)(Q), {
                errorAnalytics: { toastId: "workspaceOwnerConnect.preflightFailed" },
              }))
          }),
          (q[9] = ev),
          (q[10] = Q),
          (q[11] = H),
          (q[12] = C))
        : (C = q[12])
      let ex = C
      q[13] !== eb ||
      q[14] !== ev ||
      q[15] !== L ||
      q[16] !== ex ||
      q[17] !== F ||
      q[18] !== z ||
      q[19] !== D ||
      q[20] !== U ||
      q[21] !== ei ||
      q[22] !== H ||
      q[23] !== en
        ? ((A = function (e) {
            let t
            if (null != Z.current) {
              if (!ei) return
              ev()
            }
            let { apps: n } = H.get(I.K, F),
              r = e.filter((e) => !n.some((t) => t.app.id === e && t.isConnected))
            if (0 === r.length) {
              ;(U?.(e), D())
              return
            }
            if (en) {
              let e
              try {
                e = L && z ? L.takePopup() : (0, d.pU)("popup")
              } catch {
                e = null
              }
              if (null == e) return void ex()
              let n = new AbortController(),
                a = {
                  popup: e,
                  signal: n.signal,
                  status: "ready",
                  begin: () => "ready" === a.status && Z.current === r && !!eb(r) && ((a.status = "started"), !0),
                  showSheet: () => {
                    "started" === a.status ? (a.status = "manual") : Z.current === r && ex()
                  },
                }
              ;((ec.current = () => {
                ;(n.abort(), e.close())
              }),
                (t = a))
            }
            ;((Z.current = r), eo(t), ea(r))
          }),
          (q[13] = eb),
          (q[14] = ev),
          (q[15] = L),
          (q[16] = ex),
          (q[17] = F),
          (q[18] = z),
          (q[19] = D),
          (q[20] = U),
          (q[21] = ei),
          (q[22] = H),
          (q[23] = en),
          (q[24] = A))
        : (A = q[24])
      let eI = A
      q[25] !== eb || q[26] !== ex || q[27] !== V.apps || q[28] !== J || q[29] !== eI || q[30] !== B
        ? ((N = function (e) {
            let t = (0, y.jY)(V.apps, e),
              n = (0, h.a)(t, e, B, J),
              r = n.length ? n : t.slice(0, 1).map(j)
            r.length && eb(r) ? (et(e), ed({ ids: r, apps: V.apps }), eI(r)) : ex()
          }),
          (q[25] = eb),
          (q[26] = ex),
          (q[27] = V.apps),
          (q[28] = J),
          (q[29] = eI),
          (q[30] = B),
          (q[31] = N))
        : (N = q[31])
      let eO = N,
        ej = (0, i.useEffectEvent)(eO),
        eS = L && z
      if (
        (q[32] !== eS || q[33] !== ej
          ? ((P = () => {
              if (!eS) return
              let e = setTimeout(() => ej(eS), 0)
              return () => clearTimeout(e)
            }),
            (q[32] = eS),
            (q[33] = ej),
            (q[34] = P))
          : (P = q[34]),
        q[35] !== eS ? ((R = [eS]), (q[35] = eS), (q[36] = R)) : (R = q[36]),
        (0, i.useEffect)(P, R),
        !V.isCurrent)
      )
        return null
      if (null != er) {
        let e,
          t,
          n,
          a,
          s,
          i = er[0],
          l = {
            connectorId: i,
            oauthReferrer: "home_suggestion",
            productSku: "CONNECTOR_SETTING",
            oauthPresentation: en ? "popup" : void 0,
            redirectAfter: "/",
            redirectAfterNavigation: { type: "client", accountId: F.workspaceId, userId: F.userId },
          },
          c = () => Z.current === er && eb(er),
          u = () => !(0, g.isBrowserWorkspaceSwitchPending)() && Z.current === er && H.get(I.K, F).isCurrent
        if (
          (q[37] !== ev || q[38] !== er || q[39] !== en
            ? ((e = () => {
                en && Z.current === er && ev()
              }),
              (q[37] = ev),
              (q[38] = er),
              (q[39] = en),
              (q[40] = e))
            : (e = q[40]),
          q[41] !== F.userId || q[42] !== F.workspaceId
            ? ((t = { accountId: F.workspaceId, userId: F.userId }),
              (q[41] = F.userId),
              (q[42] = F.workspaceId),
              (q[43] = t))
            : (t = q[43]),
          q[44] !== er ? ((n = er.slice(1)), (q[44] = er), (q[45] = n)) : (n = q[45]),
          q[46] !== V.apps || q[47] !== i
            ? ((a = V.apps.find((e) => {
                let { app: t } = e
                return t.id === i
              })?.isReconnecting),
              (q[46] = V.apps),
              (q[47] = i),
              (q[48] = a))
            : (a = q[48]),
          q[49] !== ev || q[50] !== er
            ? ((s = (e) => {
                e || Z.current !== er || ev()
              }),
              (q[49] = ev),
              (q[50] = er),
              (q[51] = s))
            : (s = q[51]),
          (E = (0, r.jsx)(b.Z, {
            isAppInstall: !0,
            app: null,
            connectorId: i,
            hostId: o.iwv,
            appConnectOptions: l,
            startImmediately: es,
            showLoadingDialog: !en,
            closeOnOAuthStarted: !en,
            onPreloadFailed: () => {
              en && !ei && u() && ex()
            },
            onConnectFailed: e,
            expectedIdentity: t,
            requestedCompanionConnectorIds: n,
            isReconnecting: a,
            authTypeOverride: "OAUTH",
            postConnectSource: null,
            beforeConnect: () => Promise.resolve(c()),
            onOAuthStarted: (e) => {
              let t = c() ? ey({ ...e, appConnectOptions: l }) : null
              if (((null == t || en) && e.preventNavigation?.(), null == t)) {
                ;(e.preopenedPopup?.close(), en && u() && ex())
                return
              }
              if (!en) return
              let n = ef(
                e.redirectUrl,
                (e, n) => {
                  ;("success" !== e.kind && eh({ oauthState: n ?? t }),
                    u() && ("success" === e.kind ? (X(er, e.linkId), D()) : "failed" === e.kind ? ex() : ev()))
                },
                e.preopenedPopup,
                u,
              )
              null == n
                ? (eh({ oauthState: t }), ex())
                : u() &&
                  ((ec.current = () => {
                    ;(n(), eh({ oauthState: t }))
                  }),
                  el(!0),
                  L?.onHandoff())
            },
            onConnected: (e) => {
              u() && (X(er, e), D())
            },
            onOpenChange: s,
          })),
          !en)
        )
          return E
      }
      q[52] !== ev || q[53] !== D || q[54] !== K
        ? ((T = () => {
            ;(K?.("dismiss_picker"), ev(), D())
          }),
          (q[52] = ev),
          (q[53] = D),
          (q[54] = K),
          (q[55] = T))
        : (T = q[55])
      let eM = T
      if (L) {
        let e, t
        return (
          q[56] !== eO || q[57] !== V.apps || q[58] !== D || q[59] !== ee || q[60] !== B
            ? ((e =
                null == ee &&
                (0, r.jsx)(w.M, {
                  apps: V.apps,
                  viewerCountry: B.getContext().user?.country,
                  onChoose: eO,
                  onClose: D,
                })),
              (q[56] = eO),
              (q[57] = V.apps),
              (q[58] = D),
              (q[59] = ee),
              (q[60] = B),
              (q[61] = e))
            : (e = q[61]),
          q[62] !== E || q[63] !== e
            ? ((t = (0, r.jsxs)(r.Fragment, { children: [e, E] })), (q[62] = E), (q[63] = e), (q[64] = t))
            : (t = q[64]),
          t
        )
      }
      let eC =
        null != ee
          ? (0, r.jsx)(
              k._,
              {
                apps: eg,
                provider: ee,
                viewerCountry: B.getContext().user?.country ?? null,
                bundleAppIds: (0, h.a)(eg, ee, B, J),
                description: Y,
                compactOwnerPicker: !0,
                initialSelection: ep?.ids,
                isConnecting: !0 === e_ || (null != er && !ei) || "loading" === V.status,
                onClose: eM,
                onConnect: (e) => {
                  e.length > 0 && eb(e) && (K?.("connect"), ed({ ids: e, apps: V.apps }), eI(e))
                },
              },
              ee,
            )
          : (0, r.jsx)(w.M, {
              apps: V.apps,
              onChoose: (e) => {
                ;(K?.("google" === e ? "choose_google" : "choose_microsoft"), et(e))
              },
              onClose: eM,
            })
      return (
        q[65] !== E || q[66] !== eC
          ? ((W = (0, r.jsxs)(r.Fragment, { children: [eC, E] })), (q[65] = E), (q[66] = eC), (q[67] = W))
          : (W = q[67]),
        W
      )
    }
    function j(e) {
      let { app: t } = e
      return t.id
    }
    n.d(
      t,
      {},
      {
        WorkspaceOwnerConnectPicker: function (e) {
          let t,
            n,
            s = (0, a.c)(6)
          return (
            s[0] !== e.identity.userId || s[1] !== e.identity.workspaceId
              ? ((t = JSON.stringify([e.identity.workspaceId, e.identity.userId])),
                (s[0] = e.identity.userId),
                (s[1] = e.identity.workspaceId),
                (s[2] = t))
              : (t = s[2]),
            s[3] !== e || s[4] !== t
              ? ((n = (0, r.jsx)(O, { ...e }, t)), (s[3] = e), (s[4] = t), (s[5] = n))
              : (n = s[5]),
            n
          )
        },
      },
    )
  },
  jLrM(e, t, n) {
    var r = n("fo2r"),
      a = n("hGHw"),
      s = n("i7xo"),
      o = n("SPnB"),
      i = n("GFXK"),
      l = n("oNhc"),
      c = n("OWtl"),
      u = n("jcwd"),
      d = n("w7KI")
    let p = (0, r.i1)(c.u, (e, { get: t }) => {
        let n =
          t(o.o8) === e.userId && t(o.chatGptAuthenticatedAccountId$) === e.workspaceId
            ? t(d.lJ, {
                workspaceId: e.workspaceId,
                joiner: !!(e.joiner && e.personalConnectionsOnly),
                shortcutReplay: !!(e.shortcutReplay && e.personalConnectionsOnly),
              })
            : null
        if (null == n || "loading" === n) return { status: "unavailable", apps: [], provider: null, isCurrent: !1 }
        let r = e.personalConnectionsOnly ? t(o.Kw) : null
        if (e.personalConnectionsOnly && null == r)
          return { status: "loading", apps: [], provider: null, isCurrent: !0 }
        let c = { accountId: e.workspaceId, userId: e.userId },
          p = t(l.te, c),
          m = null == r ? t(l.He, c) : t(u.Yd, { ...c, accountOwnerId: r }),
          g = t(a.Q, { ...c, includeWorkspaceStats: !1 }),
          f = e.personalConnectionsOnly && g.isError ? ((0, s.M)(c)?.provider ?? null) : (g.data ?? null)
        if (p.isError || m.isError) return { status: "unavailable", apps: [], provider: f, isCurrent: !0 }
        if ((!e.personalConnectionsOnly && g.isPending) || null == p.data || null == m.data) {
          let t = p.isFetching || m.isFetching || g.isFetching,
            n = e.personalConnectionsOnly && (p.isPending || m.isPending)
          return { status: t || n ? "loading" : "unavailable", apps: [], provider: f, isCurrent: !0 }
        }
        let h = (0, i.ou)(p.data, m.data),
          y = e.reuseConnectedApps ? h : h.filter((e) => !e.isConnected),
          w = null == f ? y : (0, i.jY)(y, f),
          k = h.filter((e) => e.isConnected),
          _ = !!(e.personalConnectionsOnly && null == f && (g.isPending || g.isError)),
          b =
            !_ &&
            (e.personalConnectionsOnly || (null != f && 0 === w.length)) &&
            (null == f ? k : (0, i.jY)(k, f)).length > 0,
          v = "unavailable"
        return (
          w.length > 0 ? (v = "available") : _ && g.isPending && (v = "loading"),
          { status: b ? "completed" : v, apps: y, provider: f, isCurrent: !0 }
        )
      }),
      m = (0, r.i1)(
        c.u,
        ({ allowProviderFallback: e, ...t }, { get: n }) => {
          let { status: r, provider: a, apps: s } = n(p, t)
          return e && !t.personalConnectionsOnly && "completed" !== r && s.length > 0
            ? {
                status: "available",
                provider:
                  null == a && (0, i.jY)(s, "google").length > 0 && (0, i.jY)(s, "microsoft").length > 0
                    ? null
                    : (0, i.Gb)(s, a),
              }
            : { status: r, provider: a }
        },
        { isEqual: (e, t) => e.status === t.status && e.provider === t.provider },
      )
    n.d(t, {}, { C: m, K: p })
  },
  jPiE(e, t, n) {
    var r = n("fo2r"),
      a = n("OWtl"),
      s = n("Nwp9")
    let o = (0, r.T1)(a.u, (e) =>
        (0, s.m3)(`workspace-owner-home-cards:${JSON.stringify([e.workspaceId, e.userId])}`, null),
      ),
      i = (0, r.T1)(a.u, (e) =>
        (0, s.m3)(`workspace-owner-form-factor-enrollment:${JSON.stringify([e.workspaceId, e.userId])}`, null),
      ),
      l = (0, r.T1)(a.u, (e) =>
        (0, s.m3)(`workspace-owner-checklist-collapsed:${JSON.stringify([e.workspaceId, e.userId])}`, !1),
      )
    n.d(t, {}, { A: o, TM: i, Vd: l })
  },
  w7KI(e, t, n) {
    var r = n("RqCy"),
      a = n("fo2r"),
      s = n("SAA4"),
      o = n("SPnB"),
      i = n("QdUF"),
      l = n("OFP1"),
      c = n("YJm0"),
      u = n("OWtl"),
      d = n("UgZO"),
      p = n("Nwp9"),
      m = n("UR81"),
      g = n("ZmVj"),
      f = n("jPiE")
    n("zmGJ")
    let h = (0, a.T1)(u.u, (e) =>
        (0, p.m3)(`workspace-owner-home-cards-tried:${JSON.stringify([e.workspaceId, e.userId])}`, []),
      ),
      y = (0, a.i1)(u.u, ({ workspaceId: e, joiner: t, shortcutReplay: n = !1 }, { get: r }) => {
        let a = r(l.lN)
        if ("allowed" !== a.status) return "loading" === a.status ? "loading" : null
        let s = r(o.m0)
        if (
          "loading" === s.status ||
          ("allowed" === s.status &&
            !("debugOverride" in s) &&
            s.accountId === e &&
            null == s.accountStructure &&
            r(o.PO).accountLoading)
        )
          return "loading"
        if ("allowed" !== s.status || "debugOverride" in s || s.accountId !== e || "workspace" !== s.accountStructure)
          return null
        let u = r(c.f, e)
        if (u.isPending) return "loading"
        let d = u.data?.accounts?.[e],
          p = d?.account,
          f = p?.account_user_role,
          h = r(o.o8),
          y =
            n && null != h
              ? (0, g.jw)(d, { accountId: e, userId: h }, (0, i.getBrowserChatGptAuthSnapshot)(), void 0, !0)
              : null
        return !u.isSuccess ||
          null == d ||
          p?.account_id !== e ||
          "workspace" !== p.structure ||
          !(t ? "standard-user" === f || "account-admin" === f : "account-owner" === f) ||
          p.plan_type !== s.plan ||
          (!(0, m.Hw)(p.plan_type) && y !== (t ? "joiner" : "owner")) ||
          p.is_deactivated ||
          !1 === d.can_access_with_session ||
          d.features?.includes("codex_only")
          ? null
          : a
      }),
      w = (0, r.Q8)(u.u, (e, t, { get: n }) => e.derived$(null, () => n(y, { workspaceId: t, joiner: !1 }))),
      k = (0, a.un)(
        u.u,
        ({ get: e }) => {
          if (!(0, d.I)()) return { status: "ineligible" }
          let t = e(o.chatGptAuthenticatedAccountId$),
            n = e(o.o8)
          if (null == t || null == n) return { status: e(o.PO).authLoading ? "pending" : "ineligible" }
          let r = e(w, t)
          return "loading" === r
            ? { status: "pending" }
            : null == r || "debugOverride" in r || r.accountId !== t
              ? { status: "ineligible" }
              : { status: "eligible", identity: { workspaceId: t, userId: n } }
        },
        {
          isEqual: (e, t) =>
            e.status === t.status &&
            ("eligible" !== e.status ||
              ("eligible" === t.status &&
                e.identity.workspaceId === t.identity.workspaceId &&
                e.identity.userId === t.identity.userId)),
        },
      ),
      _ = (0, a.un)(u.u, ({ get: e }) => (e(o.chatGptAuthenticatedAccountId$), e(o.o8), null), {
        isEqual: (e, t) =>
          e?.ready === t?.ready &&
          e?.candidate.workspaceId === t?.candidate.workspaceId &&
          e?.candidate.userId === t?.candidate.userId &&
          e?.candidate.checkoutSessionId === t?.candidate.checkoutSessionId,
      }),
      b = (0, a.un)(
        u.u,
        ({ get: e }) => {
          let t = e(k)
          if ("ineligible" === t.status) return null
          let n = e(o.chatGptAuthenticatedAccountId$),
            r = e(o.o8)
          if (null == n || null == r) return null
          let a = e(s.cs)
          return {
            candidate: { workspaceId: n, userId: r },
            ready: "eligible" === t.status && a?.accountId === n && a.userId === r,
          }
        },
        {
          isEqual: (e, t) =>
            e?.ready === t?.ready &&
            e?.candidate.workspaceId === t?.candidate.workspaceId &&
            e?.candidate.userId === t?.candidate.userId,
        },
      ),
      v = (0, a.un)(u.u, ({ get: e }) => {
        let t = e(b)
        return t?.ready ? t.candidate : null
      }),
      x = (0, a.un)(u.u, ({ get: e }) => {
        let t = e(_)
        return t?.ready ? t.candidate : null
      })
    function I(e, t, n = !1) {
      let r = e.get(x) ?? (n ? e.get(v) : null)
      return r?.workspaceId === t.workspaceId && r.userId === t.userId
    }
    n.d(
      t,
      {},
      {
        $b: h,
        BR: v,
        H2: function (e, t, n) {
          I(e, t, !0) && e.set(e.get(h, t), (e) => (e.includes(n) ? e : [...e, n]))
        },
        fA: function (e, t, r = "browser") {
          if ("workspace" === r)
            return n
              .e(16323)
              .then(() => n("VMKy"))
              .then(({ ownerHomeTilesDismissal: n }) => n.save(e, t))
          I(e, t, !0) && e.set(e.get(f.A, t), "dismissed")
        },
        lJ: y,
        mQ: I,
        sj: b,
      },
    )
  },
  rrA6(e, t, n) {
    var r = n("ASxG")
    let a = r.g1P(r.YjP(), r.euz(!0))
    n.d(
      t,
      {},
      {
        p: async function (e, t, r, s, o) {
          let i
          if (s()) {
            try {
              let { accessBrowserHostRecordDurably: o } = await Promise.resolve().then(() => n("YAwS")),
                l = `workspace-owner-measurements:${JSON.stringify([e.workspaceId, e.userId, t])}`
              i = await o(l, (e) => {
                let t = a.parse(e ?? {})
                return t[r] || !s() ? { result: !1 } : { value: { ...t, [r]: !0 }, result: !0 }
              })
            } catch {
              return
            }
            i && s() && o()
          }
        },
      },
    )
  },
  zmGJ(e, t, n) {
    var r = n("fo2r"),
      a = n("ASxG"),
      s = n("OWtl"),
      o = n("kpIY"),
      i = n("Nwp9"),
      l = n("ZmVj"),
      c = n("Atzd")
    let u = a.Ikc({
        treatment: a.zMY(),
        showShortcut: a.zMY().optional(),
        pageOrder: c.QI.optional(),
        exposureKey: a.YjP().nullable(),
      }),
      d = a.Ikc({
        userId: a.YjP(),
        workspaceId: a.YjP(),
        checkoutSessionId: a.YjP(),
        durable: a.zMY(),
        startedAt: a.aig(),
        adsCreditSignup: a.zMY().optional(),
        ownerDraftRevision: a.aig().int().positive().optional(),
        decision: u,
      }),
      p = a.k5n([
        "payment_success",
        "shortcut",
        "profile",
        "workspace",
        "transfer",
        "use_cases",
        "tools",
        "desktop",
        "invitations",
      ]),
      m = a.Ikc({
        checkoutSessionId: a.YjP(),
        v2: u.optional(),
        step: p,
        reached: a.YOg(p).max(p.options.length),
        outcomes: a.YOg(p).max(p.options.length),
        advances: a.YOg(p).max(p.options.length),
        paymentShown: a.zMY(),
        startedAt: a.aig().optional(),
        complete: a.zMY(),
        eligibleForHomeTiles: a.euz(!0).optional(),
      }),
      g = "workspace-onboarding-replay-progress",
      f = (0, r.bD)(
        s.u,
        (e) => {
          try {
            let t = m.safeParse(JSON.parse(sessionStorage.getItem(g) ?? "null")).data
            return t?.checkoutSessionId === e ? t : null
          } catch {
            return null
          }
        },
        { getServerSnapshot: () => null },
      ),
      h = (0, r.T1)(s.u, (e) =>
        (0, i.m3)(`workspace-owner-navigation:${JSON.stringify([e.workspaceId, e.userId])}`, null, {
          coerceStoredValue: (e) => m.safeParse(e).data ?? null,
        }),
      ),
      y = a.g1P(a.YjP(), m),
      w = (0, r.T1)(s.u, (e) => (0, i.m3)(v(e), {}, { coerceStoredValue: (e) => y.safeParse(e).data ?? {} }))
    ;(0, r.i1)(
      s.u,
      (e, { get: t }) =>
        Object.values(t(t(w, e))).find((e) => e.complete && e.eligibleForHomeTiles)?.checkoutSessionId ?? null,
    )
    let k = (0, r.i1)(
      s.u,
      ({ identity: e, checkoutSessionId: t }, { get: n }) =>
        ((0, l.Ns)(t) ? n(f, t) : n(n(w, e))[t]) ?? {
          checkoutSessionId: t,
          step: "payment_success",
          reached: ["payment_success"],
          outcomes: [],
          advances: [],
          paymentShown: !1,
          complete: !1,
        },
    )
    function _(e, t, n) {
      return e.get(k, { identity: t, checkoutSessionId: n })
    }
    let b = (0, r.i1)(s.u, ({ identity: e, checkoutSessionId: t }, { get: n }) => {
      let r = n(n(w, e))[t]
      if (null != r) return r
      let a = n(n(h, e))
      return a?.checkoutSessionId === t ? a : null
    })
    function v(e) {
      return `workspace-owner-navigation-v2:${JSON.stringify([e.workspaceId, e.userId])}`
    }
    n.d(
      t,
      {},
      {
        J6: function (e, t, n, r) {
          let a = { ..._(e, t, n), ...r }
          if ((0, l.Ns)(n)) {
            e.set(f, n, a)
            try {
              sessionStorage.setItem(g, JSON.stringify(a))
            } catch {}
            return
          }
          let s = e.get(w, t),
            i = v(t)
          ;((0, o.EG)(i, { entries: { [n]: { value: a } } }), e.set(s, (0, o.TB)(i, {})))
        },
        Kc: function (e, t) {
          return (
            "true" === e.get("refresh_account") &&
            "true" !== e.get("direct_owner_entry") &&
            t?.guard != null &&
            (null != t.draft || null != t.profile)
          )
        },
        PN: b,
        bi: d,
        wZ: _,
      },
    )
  },
  Atzd(e, t, n) {
    var r = n("ASxG")
    let a = r.k5n(["workspace", "invitations", "profile", "use_cases", "tools", "desktop"]),
      s = ["workspace", "invitations", "profile"],
      o = r
        .YOg(a)
        .max(a.options.length)
        .refine((e) => new Set(e).size === e.length)
    n.d(
      t,
      {},
      {
        DA: function (e = s, t = !1) {
          return t ? ["shortcut", ...e] : e
        },
        Hc: s,
        LA: function (e) {
          return o.safeParse(e).data ?? s
        },
        QI: o,
      },
    )
  },
  Wp6t(e, t, n) {
    var r = n("alUj"),
      a = n("niyd"),
      s = n("AApV")
    function o(e) {
      return e.intersectionRatio > 0
    }
    n.d(
      t,
      {},
      {
        U: function (e) {
          let t,
            n,
            i,
            l,
            c = (0, a.c)(9),
            u = null != e.onVisible && !1 !== e.ready,
            d = (0, s.useRef)(null)
          c[0] !== e ? ((t = (t) => e.onVisible?.(t, e.entry)), (c[0] = e), (c[1] = t)) : (t = c[1])
          let p = (0, s.useEffectEvent)(t)
          return (
            c[2] !== u || c[3] !== p
              ? ((n = () => {
                  let e = d.current
                  if (!u || null == e) return
                  let t = e.ownerDocument,
                    n = !1,
                    r = !0,
                    a = () => r && e.isConnected && n && "visible" === t.visibilityState,
                    s = () => {
                      a() && p(a)
                    },
                    i = new IntersectionObserver(
                      (e) => {
                        ;((n = e.some(o)), s())
                      },
                      { threshold: Number.EPSILON },
                    )
                  return (
                    i.observe(e),
                    t.addEventListener("visibilitychange", s),
                    () => {
                      ;((r = !1), i.disconnect(), t.removeEventListener("visibilitychange", s))
                    }
                  )
                }),
                (c[2] = u),
                (c[3] = p),
                (c[4] = n))
              : (n = c[4]),
            c[5] !== u ? ((i = [u]), (c[5] = u), (c[6] = i)) : (i = c[6]),
            (0, s.useEffect)(n, i),
            c[7] !== e.children
              ? ((l = (0, r.jsx)("span", { ref: d, children: e.children })), (c[7] = e.children), (c[8] = l))
              : (l = c[8]),
            l
          )
        },
      },
    )
  },
  Xy9z(e, t, n) {
    let r = (0, n("H5Qk").YK)({
      customer_support: {
        id: "workspaceOwnerOnboarding.role.customerSupport",
        defaultMessage: "Customer support & success",
      },
      it_security: { id: "workspaceOwnerOnboarding.role.itSecurity", defaultMessage: "IT & security" },
    })
    n.d(t, {}, { j: r })
  },
  mPrU(e, t, n) {
    var r = n("PFjh")
    n.d(
      t,
      {},
      {
        Uy: function (e, t) {
          ;(0, r.dj)(e).count("default", "profiles_v2.photo_processing_result", { result: t })
        },
        WU: function (e, t) {
          ;(0, r.dj)(e).count("default", "profiles_v2.photo_save_result", { result: t })
        },
        cx: function (e, t, n) {
          ;(0, r.dj)(e).count("default", "profiles_v2.profile_load_result", { result: t, view: n })
        },
        ft: function (e, t) {
          ;(0, r.dj)(e).count("default", "profiles_v2.showcase_save_result", { result: t })
        },
        hO: function (e, t) {
          ;(0, r.dj)(e).count("default", "profiles_v2.skill_install_result", { result: t })
        },
        y6: function (e, t) {
          ;(0, r.dj)(e).count("default", "profiles_v2.plugin_resolution_result", { result: t })
        },
      },
    )
  },
  YNa3(e, t, n) {
    n.d(t, { G: () => k })
    var r = n("alUj"),
      a = n("niyd"),
      s = n("Ab4H"),
      o = n("fo2r"),
      i = n("AApV"),
      l = n("VsZQ"),
      c = n("Uokk"),
      u = n("H5Qk"),
      d = n("ygO2"),
      p = n("fUne"),
      m = n("mUDD"),
      g = (e) =>
        (0, r.jsx)("svg", {
          width: 16,
          height: 16,
          viewBox: "0 0 16 16",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, r.jsx)("path", {
            d: "M11.6002 7.46777L11.7072 7.47871C11.9497 7.52826 12.1322 7.74266 12.1322 7.9998C12.1322 8.25695 11.9497 8.47135 11.7072 8.5209L11.6002 8.53184H4.4002C4.10638 8.53184 3.86816 8.29362 3.86816 7.9998C3.86816 7.70599 4.10638 7.46777 4.4002 7.46777H11.6002Z",
            fill: "currentColor",
          }),
        }),
      f = (e) =>
        (0, r.jsx)("svg", {
          width: 16,
          height: 16,
          viewBox: "0 0 16 16",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, r.jsx)("path", {
            d: "M7.46816 11.6002V8.53223H4.4002C4.10638 8.53223 3.86816 8.29401 3.86816 8.0002C3.86816 7.70638 4.10638 7.46816 4.4002 7.46816H7.46816V4.4002C7.46816 4.10638 7.70638 3.86816 8.0002 3.86816C8.29401 3.86816 8.53223 4.10638 8.53223 4.4002V7.46816H11.6002L11.7072 7.4791C11.9497 7.52865 12.1322 7.74305 12.1322 8.0002C12.1322 8.25734 11.9497 8.47174 11.7072 8.52129L11.6002 8.53223H8.53223V11.6002C8.53223 11.894 8.29401 12.1322 8.0002 12.1322C7.70638 12.1322 7.46816 11.894 7.46816 11.6002Z",
            fill: "currentColor",
          }),
        }),
      h = n("mPrU"),
      y = n("OWtl"),
      w = n("rBG6")
    function k(e) {
      let t,
        n,
        u,
        g,
        f = (0, a.c)(20),
        { source: k, initialCrop: v, photoActions: x, onCancel: I, onSave: O, purpose: j } = e,
        S = void 0 === j ? "profile" : j,
        M = (0, o.gh)(y.u),
        C = (0, l.A)(),
        [A, N] = (0, i.useState)(!1)
      return (
        f[0] !== S || f[1] !== M
          ? ((t = () => {
              ;("profile" === S && (0, h.Uy)(M, "failure"),
                (0, w.dk)(
                  Error("profile" === S ? "Profile photo processing failed" : "Workspace logo processing failed"),
                ))
            }),
            (f[0] = S),
            (f[1] = M),
            (f[2] = t))
          : (t = f[2]),
        f[3] !== O || f[4] !== S || f[5] !== M
          ? ((n = (e) => {
              ;(O(e), "profile" === S && (0, h.Uy)(M, "success"))
            }),
            (f[3] = O),
            (f[4] = S),
            (f[5] = M),
            (f[6] = n))
          : (n = f[6]),
        f[7] !== A || f[8] !== I || f[9] !== x || f[10] !== S
          ? ((u = (e) => {
              let { preview: t, zoomControls: n, hasCropError: a, canSave: s, saveCrop: o } = e
              return (0, r.jsx)(p.lG, {
                open: !0,
                onOpenChange: (e) => {
                  e || A || I()
                },
                showDialogClose: !A,
                size: "default",
                children: (0, r.jsxs)(m.R4, {
                  as: "form",
                  className: "gap-5",
                  onSubmit: (e) => {
                    ;(e.preventDefault(), e.stopPropagation(), x?.reading || o())
                  },
                  children: [
                    (0, r.jsx)(p.L3, { className: "sr-only", children: (0, r.jsx)(c.A, { ...b.title }) }),
                    (0, r.jsx)(p.rr, {
                      className: "sr-only",
                      children: (0, r.jsx)(c.A, {
                        id: "profile.photoCrop.description",
                        defaultMessage: "Drag the image to reposition it, and adjust zoom with the slider",
                      }),
                    }),
                    (0, r.jsx)(m.c7, { title: (0, r.jsx)(c.A, { ...b.title }) }),
                    (0, r.jsx)(m.OO, { className: "items-center", children: t }),
                    (0, r.jsx)(m.OO, { className: "relative z-10 items-center", children: n }),
                    a || x?.failed
                      ? (0, r.jsx)(m.OO, {
                          className: "items-center",
                          children: (0, r.jsx)("div", {
                            className: "text-center text-sm leading-5 text-danger",
                            role: "alert",
                            children:
                              "profile" === S
                                ? (0, r.jsx)(c.A, {
                                    id: "profile.photoCrop.error",
                                    defaultMessage: "Unable to process the profile picture",
                                  })
                                : (0, r.jsx)(c.A, {
                                    id: "workspaceOwnerOnboarding.logo.cropError",
                                    defaultMessage: "Unable to process the workspace logo",
                                  }),
                          }),
                        })
                      : null,
                    x &&
                      (0, r.jsxs)("div", {
                        className: "flex flex-wrap justify-center gap-2",
                        children: [
                          (0, r.jsx)(d.$, {
                            type: "button",
                            color: "ghost",
                            disabled: A || x.reading,
                            "aria-busy": x.reading,
                            onClick: x.onReplace,
                            children: (0, r.jsx)(c.A, {
                              id: "profile.photoCrop.chooseAnother",
                              defaultMessage: "Choose another photo",
                            }),
                          }),
                          (0, r.jsx)(d.$, {
                            type: "button",
                            color: "ghost",
                            disabled: A,
                            onClick: x.onSkip,
                            children: (0, r.jsx)(c.A, {
                              id: "profile.photoCrop.remove",
                              defaultMessage: "Remove photo",
                            }),
                          }),
                        ],
                      }),
                    (0, r.jsxs)(m.Es, {
                      children: [
                        (0, r.jsx)(d.$, {
                          color: "ghost",
                          disabled: A,
                          onClick: I,
                          children: (0, r.jsx)(c.A, { id: "profile.photoCrop.cancel", defaultMessage: "Cancel" }),
                        }),
                        (0, r.jsx)(d.$, {
                          type: "submit",
                          color: "primary",
                          disabled: !s || x?.reading,
                          loading: A,
                          children: (0, r.jsx)(c.A, { id: "profile.photoCrop.save", defaultMessage: "Save" }),
                        }),
                      ],
                    }),
                  ],
                }),
              })
            }),
            (f[7] = A),
            (f[8] = I),
            (f[9] = x),
            (f[10] = S),
            (f[11] = u))
          : (u = f[11]),
        f[12] !== v || f[13] !== C || f[14] !== A || f[15] !== k || f[16] !== t || f[17] !== n || f[18] !== u
          ? ((g = (0, r.jsx)(s.di, {
              source: k,
              initialCrop: v,
              intl: C,
              isSavingCrop: A,
              setIsSavingCrop: N,
              onSaveError: t,
              onSave: n,
              renderZoomButton: _,
              children: u,
            })),
            (f[12] = v),
            (f[13] = C),
            (f[14] = A),
            (f[15] = k),
            (f[16] = t),
            (f[17] = n),
            (f[18] = u),
            (f[19] = g))
          : (g = f[19]),
        g
      )
    }
    function _(e) {
      let { direction: t, label: n, disabled: a, onClick: s } = e
      return (0, r.jsx)(d.$, {
        "aria-label": n,
        color: "ghost",
        disabled: a,
        size: "iconMd",
        onClick: s,
        children: "out" === t ? (0, r.jsx)(g, { className: "icon-2xs" }) : (0, r.jsx)(f, { className: "icon-2xs" }),
      })
    }
    let b = (0, u.YK)({ title: { id: "profile.photoCrop.title", defaultMessage: "Adjust your image" } })
  },
  XEds(e, t, n) {
    var r = n("Ab4H")
    n.d(t, { X: () => r.XQ })
  },
}
//# sourceMappingURL=381094.d1e25b2b52.js.map
