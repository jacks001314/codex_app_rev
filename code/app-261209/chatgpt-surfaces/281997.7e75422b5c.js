export const __rspack_esm_ids = [281997]
export const __webpack_modules__ = {
  vykC(e, t) {
    t.A = {
      pages: "pages-GrA_pK",
      page: "page-qqulzu",
      content: "content-kRd6J4",
      menu: "menu-GlAcVJ",
      settingsGroup: "settingsGroup-Xg8Nga",
      row: "row-OJxw1z",
      status: "status-Uu0rvo",
    }
  },
  ZLOL(e, t) {
    t.A = {
      viewport: "viewport-fclDAw",
      scroller: "scroller-rZDevL",
      sectionHeading: "sectionHeading-xw2pgE",
      reveal: "reveal-pb_PDE",
    }
  },
  twTe(e, t, n) {
    n.d(
      t,
      {},
      {
        X: [
          ["google", "connector_947e0d954944416db111db556030eea6", "Google Calendar"],
          ["outlook", "connector_e6a7394682e24467ac68c60696f275a4", "Outlook Calendar"],
        ],
      },
    )
  },
  DnWD(e, t, n) {
    n.d(t, { E: () => v })
    var a = n("alUj"),
      i = n("niyd"),
      s = n("d7Mj")
    let l = (0, n("xvF4").a)({
      name: "triangle-exclamation-mark-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.469971, y: 2.531738, width: 17.060303, height: 14.800293 },
        visualBounds: { x: 1.469971, y: 2.531738, width: 17.060303, height: 14.800293 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.469971, y: 2.531738, width: 17.060303, height: 14.800293 },
        center: { x: 10.000123, y: 9.931884 },
        insets: { top: 2.531738, right: 1.469726, bottom: 2.667969, left: 1.469971 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 10.000123, y: 9.931884 },
          foreground: { x: 10.000123, y: 9.931884 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10.10938 12.5625c0.51562 0.04688 0.92187 0.48438 0.92187 1.01563 0 0.57812-0.46875 1.03125-1.03125 1.03125-0.53125 0-0.96875-0.40625-1.03125-0.92188l0-0.10937 0-0.09375c0.0625-0.53125 0.5-0.92188 1.03125-0.92188l0.10938 0z" fill="currentColor"/> <path d="M10 7.25c0.375 0 0.67188 0.29688 0.67188 0.67188v2.70312c0 0.375-0.29688 0.67188-0.67188 0.67188-0.35937 0-0.67187-0.29688-0.67187-0.67188v-2.70312c0-0.375 0.3125-0.67188 0.67187-0.67188z" fill="currentColor"/> <path fill-rule="evenodd" clip-rule="evenodd" d="M8.01563 3.64063c0.90625-1.48438 3.0625-1.48438 3.96875 0l6.20312 10.14062c0.95313 1.5625-0.17187 3.54688-2 3.54688h-12.375c-1.82812 0-2.95312-1.98438-2-3.54688l6.20313-10.14062zM10.85938 4.34375c-0.39063-0.64062-1.32813-0.64062-1.71875 0l-6.1875 10.14063c-0.40625 0.65625 0.0625 1.51562 0.85937 1.51562h12.375c0.79688 0 1.26563-0.85937 0.85938-1.51562l-6.1875-10.14063z" fill="currentColor"/>',
      ],
    })
    var r = n("fo2r"),
      o = n("H5Qk"),
      d = n("VsZQ"),
      c = n("Uokk"),
      u = n("ygO2"),
      g = n("HOLv"),
      m = n("nzx4"),
      f = n("RNul"),
      h = n("X0HX")
    let p = (0, o.YK)({
      saving: { id: "meetings.dotBackup.saving", defaultMessage: "Saving meeting backup" },
      uploading: { id: "meetings.dotBackup.uploading", defaultMessage: "Uploading" },
      ready: { id: "meetings.dotBackup.ready", defaultMessage: "Waiting to upload" },
      paused: { id: "meetings.dotBackup.paused", defaultMessage: "Upload paused while recording is disabled" },
      blocked: { id: "meetings.dotBackup.blocked", defaultMessage: "Couldn\u2019t upload" },
      interrupted: { id: "meetings.dotBackup.interrupted", defaultMessage: "Recording interrupted" },
    })
    function v() {
      let e,
        t,
        n,
        o,
        v,
        y,
        j,
        w,
        M,
        S,
        A,
        I,
        _ = (0, i.c)(36),
        k = (0, d.A)(),
        { data: D } = (0, r.Ul)(h.I)
      if (!D?.length) return null
      _[0] !== D ? ((e = D.some(x)), (_[0] = D), (_[1] = e)) : (e = _[1])
      let C = e
      _[2] !== D.length || _[3] !== k || _[4] !== C
        ? ((t = C
            ? k.formatMessage(
                {
                  id: "meetings.dotBackup.attention",
                  defaultMessage: "Recording uploads, {count, number} pending. Needs attention",
                },
                { count: D.length },
              )
            : k.formatMessage(
                { id: "meetings.dotBackup.queue", defaultMessage: "Recording uploads, {count, number} pending" },
                { count: D.length },
              )),
          (_[2] = D.length),
          (_[3] = k),
          (_[4] = C),
          (_[5] = t))
        : (t = _[5])
      let N = t
      _[6] !== k
        ? ((n = k.formatMessage({ id: "meetings.dotBackup.title", defaultMessage: "Recording uploads" })),
          (_[6] = k),
          (_[7] = n))
        : (n = _[7])
      let U = n,
        R = C ? l : s.a,
        E = C ? "size-5 text-danger" : "size-5"
      if (
        (_[8] !== R || _[9] !== E
          ? ((o = (0, a.jsx)(g.I, { asset: R, className: E })), (_[8] = R), (_[9] = E), (_[10] = o))
          : (o = _[10]),
        _[11] !== D.length || _[12] !== k
          ? ((v = k.formatNumber(D.length)), (_[11] = D.length), (_[12] = k), (_[13] = v))
          : (v = _[13]),
        _[14] !== v
          ? ((y = (0, a.jsx)("span", {
              "aria-hidden": !0,
              className:
                "absolute -end-1 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-text px-1 text-[10px] font-medium text-surface tabular-nums",
              children: v,
            })),
            (_[14] = v),
            (_[15] = y))
          : (y = _[15]),
        _[16] !== N || _[17] !== o || _[18] !== y
          ? ((j = (0, a.jsx)(m.Wv, {
              asChild: !0,
              children: (0, a.jsxs)(u.$, {
                "aria-label": N,
                color: "ghost",
                size: "iconCircle",
                uniform: !0,
                className: "relative ms-auto shrink-0",
                children: [o, y],
              }),
            })),
            (_[16] = N),
            (_[17] = o),
            (_[18] = y),
            (_[19] = j))
          : (j = _[19]),
        _[20] !== U
          ? ((w = (0, a.jsx)("h3", { className: "font-semibold", children: U })), (_[20] = U), (_[21] = w))
          : (w = _[21]),
        _[22] !== D || _[23] !== k)
      ) {
        let e
        ;(_[25] !== k
          ? ((e = (e) =>
              (0, a.jsxs)(
                "li",
                {
                  children: [
                    (0, a.jsx)("time", {
                      dateTime: e.startedAt,
                      children: k.formatDate(e.startedAt, {
                        month: "short",
                        day: "numeric",
                        hour: "numeric",
                        minute: "2-digit",
                      }),
                    }),
                    (0, a.jsxs)("div", {
                      className: b(e) ? "text-xs text-danger" : "flex items-center gap-1 text-xs text-secondary",
                      children: [
                        "uploading" === e.state && (0, a.jsx)(f.y, { as: "span", className: "icon-xs" }),
                        k.formatMessage(
                          "saving" !== e.state && "recording-disabled" === e.pauseReason ? p.paused : p[e.state],
                        ),
                      ],
                    }),
                    e.expiresOnQuit &&
                      (0, a.jsx)("div", {
                        className: "text-xs text-danger",
                        children: (0, a.jsx)(c.A, { ...h.o.expiresOnQuit }),
                      }),
                  ],
                },
                e.sessionId,
              )),
            (_[25] = k),
            (_[26] = e))
          : (e = _[26]),
          (M = D.map(e)),
          (_[22] = D),
          (_[23] = k),
          (_[24] = M))
      } else M = _[24]
      return (
        _[27] !== M
          ? ((S = (0, a.jsx)("ul", {
              "aria-live": "polite",
              className: "max-h-72 space-y-3 overflow-y-auto",
              children: M,
            })),
            (_[27] = M),
            (_[28] = S))
          : (S = _[28]),
        _[29] !== S || _[30] !== w || _[31] !== U
          ? ((A = (0, a.jsxs)(m.hl, {
              "aria-label": U,
              align: "end",
              size: "menuWide",
              disablePadding: !0,
              className: "gap-3 p-3 text-sm",
              children: [w, S],
            })),
            (_[29] = S),
            (_[30] = w),
            (_[31] = U),
            (_[32] = A))
          : (A = _[32]),
        _[33] !== A || _[34] !== j
          ? ((I = (0, a.jsxs)(m.AM, { children: [j, A] })), (_[33] = A), (_[34] = j), (_[35] = I))
          : (I = _[35]),
        I
      )
    }
    function x(e) {
      return e.expiresOnQuit || b(e)
    }
    function b({ state: e, pauseReason: t }) {
      return "blocked" === e || "interrupted" === e || "recording-disabled" === t
    }
  },
  X0HX(e, t, n) {
    var a = n("kjzf"),
      i = n("fo2r"),
      s = n("H5Qk"),
      l = n("GaA7"),
      r = n("OWtl"),
      o = n("K3Fz")
    let d = (0, i.RD)(r.u, ({ get: e }) => {
        let t = e(o.I),
          n = l.appServices?.recordMeetingAudio
        return {
          queryKey: ["codex-saved-meetings", t?.accountId, t?.userId],
          queryFn: t && n ? () => n.listSavedBackups(t) : a.hT,
          networkMode: "always",
          staleTime: 1 / 0,
          refetchOnWindowFocus: "always",
          refetchInterval: ({ state: e }) => {
            if ("error" === e.status) return 3e4
            let t = e.data?.reduce((e, t) => Math.min(e, t.expiresAt ?? 1 / 0), 1 / 0)
            return null != t && !!Number.isFinite(t) && Math.max(1e3, t - Date.now())
          },
          gcTime: 0,
          retry: !1,
        }
      }),
      c = (0, s.YK)({
        expiresOnQuit: {
          id: "meetings.dotBackup.expiresOnQuit",
          defaultMessage:
            "Keep the app open until the upload finishes. If the app quits or crashes, you\u2019ll lose this meeting backup.",
        },
      })
    n.d(t, {}, { I: d, o: c })
  },
  QssI(e, t, n) {
    let a = (0, n("H5Qk").YK)({
      models: { id: "dotHub.actions.models", defaultMessage: "Models" },
      advanced: { id: "dotConfig.advanced", defaultMessage: "Advanced" },
      instructions: { id: "multiDotSidebar.customize.instructions", defaultMessage: "Instructions" },
      instructionsHint: {
        id: "multiDotSidebar.customize.namedInstructionsDescription",
        defaultMessage: "Tell {dotName} how to work and when to ask permission",
      },
      rename: { id: "multiDotSidebar.hub.actions.rename", defaultMessage: "Rename" },
      customize: { id: "multiDotSidebar.hub.actions.customize", defaultMessage: "Customize" },
      general: { id: "multiDotSidebar.hub.actions.general", defaultMessage: "General" },
      contactHint: {
        id: "multiDotSidebar.customize.contactsHint",
        defaultMessage: "Ways to reach this dot outside the app.",
      },
      sharing: { id: "multiDotSidebar.customize.sharing", defaultMessage: "Sharing" },
      plugins: { id: "sharedDot.profile.plugins", defaultMessage: "Plugins" },
      identity: { id: "multiDotSidebar.hub.actions.identity", defaultMessage: "Name and avatar" },
      contacts: { id: "multiDotSidebar.hub.actions.contacts", defaultMessage: "Contact info" },
      devices: { id: "multiDotSidebar.hub.actions.devices", defaultMessage: "Devices" },
    })
    n.d(t, {}, { V: a })
  },
  A9LA(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      s = n("fo2r"),
      l = n("AApV"),
      r = n("VsZQ"),
      o = n("To5n"),
      d = n("SPnB"),
      c = n("rsCP"),
      u = n("Bbed"),
      g = n("nzx4"),
      m = n("TjnS"),
      f = n("Dp2V"),
      h = n("liTb"),
      p = n("Ky7P"),
      v = n("Io1r"),
      x = n("PlnU"),
      b = n("tSEg"),
      y = n("OMIV"),
      j = n("QssI"),
      w = n("Dgsu"),
      M = n("vykC")
    let S = (0, u._)(
      async () =>
        (
          await Promise.all([n.e(584510), n.e(105176), n.e(862673), n.e(188406), n.e(313967), n.e(631581)]).then(() =>
            n("cXHv"),
          )
        ).CustomizeMenu,
    )
    function A(e) {
      let t,
        n,
        d,
        u,
        m,
        v,
        A,
        I,
        _,
        k,
        D = (0, i.c)(37),
        {
          SettingsPage: C,
          profile: N,
          row: U,
          accountId: R,
          userId: E,
          onLeaveToCustomize: q,
          inFullPage: O,
          slackReturn: z,
        } = e,
        F = (0, s.gh)(b.GD),
        T = (0, r.A)(),
        P = (0, o.zy)(),
        B = (0, o.Zp)(),
        H = (0, s._U)(f.Y, N.id),
        L = (0, s._U)(y.JW, "2075425405"),
        G = !O && H && L && null != N.active_root_thread_id,
        K = (0, l.useRef)(null),
        [W, Q] = (0, l.useState)(!1),
        [J, $] = (0, l.useState)(null),
        V = (0, l.useRef)(!0)
      D[0] !== R || D[1] !== G || D[2] !== P || D[3] !== N.id || D[4] !== E
        ? ((t = G ? null : (0, x.Dr)(P.state, N.id, R, E)),
          (D[0] = R),
          (D[1] = G),
          (D[2] = P),
          (D[3] = N.id),
          (D[4] = E),
          (D[5] = t))
        : (t = D[5])
      let X = t
      ;((null != z || null != X) && J !== P.key && ($(P.key), Q(!0)),
        D[6] !== R ||
        D[7] !== G ||
        D[8] !== P ||
        D[9] !== B ||
        D[10] !== q ||
        D[11] !== N.active_root_thread_id ||
        D[12] !== N.id ||
        D[13] !== F ||
        D[14] !== E
          ? ((n = function () {
              if (!G) {
                ;((V.current = !0), Q(!0))
                return
              }
              let e = (0, h.ao)(P.pathname) === N.id || (0, b.Qm)(F.value) === N.active_root_thread_id
              ;(q?.(),
                B(e ? P.pathname + P.search + P.hash : (0, h.xP)(N.id), {
                  replace: e,
                  state: {
                    ...(e ? (0, w.bS)(P.state) : void 0),
                    sharedDotSlackSetup: { dotId: N.id, accountId: R, userId: E },
                  },
                }))
            }),
            (D[6] = R),
            (D[7] = G),
            (D[8] = P),
            (D[9] = B),
            (D[10] = q),
            (D[11] = N.active_root_thread_id),
            (D[12] = N.id),
            (D[13] = F),
            (D[14] = E),
            (D[15] = n))
          : (n = D[15]))
      let Y = n
      D[16] !== Y || D[17] !== U
        ? ((d = (0, a.jsx)(p.SharedDotSlackRow, { ...U, onSetup: Y })), (D[16] = Y), (D[17] = U), (D[18] = d))
        : (d = D[18])
      let Z = d
      return G && !W && null == z
        ? Z
        : (D[19] !== Z
            ? ((u = (0, a.jsx)(g.dT, {
                asChild: !0,
                children: (0, a.jsx)("div", { ref: K, className: "min-w-0 empty:hidden", children: Z }),
              })),
              (D[19] = Z),
              (D[20] = u))
            : (u = D[20]),
          D[21] !== T ? ((m = T.formatMessage(j.V.customize)), (D[21] = T), (D[22] = m)) : (m = D[22]),
          D[23] === Symbol.for("react.memo_cache_sentinel")
            ? ((v = () => {
                V.current = !1
              }),
              (A = (e) => {
                ;(e.preventDefault(), V.current && K.current?.querySelector("button")?.focus({ preventScroll: !0 }))
              }),
              (D[23] = v),
              (D[24] = A))
            : ((v = D[23]), (A = D[24])),
          D[25] !== C || D[26] !== N || D[27] !== z || D[28] !== X
            ? ((I = (0, a.jsx)(c.kW, {
                variant: "island",
                className: M.A.page,
                children: (0, a.jsx)(S, {
                  SettingsPage: C,
                  profile: N,
                  initialSlackOpen: !0,
                  slackReturn: z,
                  teamsReturn: X,
                }),
              })),
              (D[25] = C),
              (D[26] = N),
              (D[27] = z),
              (D[28] = X),
              (D[29] = I))
            : (I = D[29]),
          D[30] !== m || D[31] !== I
            ? ((_ = (0, a.jsx)(g.hl, {
                unstyled: !0,
                align: "end",
                sideOffset: 8,
                className: "z-50 flex w-75 flex-col text-default outline-hidden",
                "aria-label": m,
                onPointerDownOutside: v,
                onCloseAutoFocus: A,
                children: I,
              })),
              (D[30] = m),
              (D[31] = I),
              (D[32] = _))
            : (_ = D[32]),
          D[33] !== W || D[34] !== u || D[35] !== _
            ? ((k = (0, a.jsxs)(g.AM, { open: W, onOpenChange: Q, children: [u, _] })),
              (D[33] = W),
              (D[34] = u),
              (D[35] = _),
              (D[36] = k))
            : (k = D[36]),
          k)
    }
    n.d(
      t,
      {},
      {
        F: function (e) {
          let t,
            n,
            l,
            r,
            o = (0, i.c)(25),
            {
              SettingsPage: c,
              profile: u,
              isVisible: g,
              renderShortcut: f,
              displayName: h,
              onLeaveToCustomize: x,
              inFullPage: b,
              slackReturn: y,
            } = e,
            j = void 0 !== b && b,
            w = (0, s.Ul)(v.Ju),
            M = (0, s.Ul)(d.chatGptAuthenticatedAccountId$),
            S = (0, s.Ul)(d.chatGptAuthenticatedUserId$),
            I = u.id,
            _ = h ?? u.display_name,
            k = null != u.service_account_account_user_id
          ;(o[0] !== u ? ((t = (0, m.bH)(u)), (o[0] = u), (o[1] = t)) : (t = o[1]),
            o[2] !== g || o[3] !== u.id || o[4] !== f || o[5] !== _ || o[6] !== k || o[7] !== t
              ? ((n = { dotId: I, displayName: _, isProvisioned: k, canManage: t, isVisible: g, renderShortcut: f }),
                (o[2] = g),
                (o[3] = u.id),
                (o[4] = f),
                (o[5] = _),
                (o[6] = k),
                (o[7] = t),
                (o[8] = n))
              : (n = o[8]))
          let D = n
          if (!w || !g || !M || !S || "shared" !== u.scope || (0, m.QU)(u) || !D.canManage) {
            let e
            return (
              o[9] !== D ? ((e = (0, a.jsx)(p.SharedDotSlackRow, { ...D })), (o[9] = D), (o[10] = e)) : (e = o[10]),
              e
            )
          }
          return (
            o[11] !== M || o[12] !== u.id || o[13] !== S
              ? ((l = JSON.stringify([M, S, u.id])), (o[11] = M), (o[12] = u.id), (o[13] = S), (o[14] = l))
              : (l = o[14]),
            o[15] !== c ||
            o[16] !== M ||
            o[17] !== j ||
            o[18] !== x ||
            o[19] !== u ||
            o[20] !== D ||
            o[21] !== y ||
            o[22] !== l ||
            o[23] !== S
              ? ((r = (0, a.jsx)(
                  A,
                  {
                    SettingsPage: c,
                    accountId: M,
                    userId: S,
                    profile: u,
                    row: D,
                    onLeaveToCustomize: x,
                    inFullPage: j,
                    slackReturn: y,
                  },
                  l,
                )),
                (o[15] = c),
                (o[16] = M),
                (o[17] = j),
                (o[18] = x),
                (o[19] = u),
                (o[20] = D),
                (o[21] = y),
                (o[22] = l),
                (o[23] = S),
                (o[24] = r))
              : (r = o[24]),
            r
          )
        },
      },
    )
  },
  Dgsu(e, t, n) {
    var a = n("liTb"),
      i = n("sFgr")
    function s(e) {
      return null != e && "object" == typeof e && !Array.isArray(e)
    }
    function l(e, t, n, a) {
      return null != n && null != a && s(e) && e.dotId === t && e.accountId === n && e.userId === a
    }
    function r(e, t) {
      let n = new URLSearchParams(e.search)
      return null != t && e.pathname === (0, a.xP)(t) && "customize" === n.get("view") && "slack" === n.get("section")
    }
    n.d(
      t,
      {},
      {
        H_: function (e, t, n, a) {
          let o = e.state
          if (!s(o)) return null
          let d = (0, i.f)(o),
            c = d?.orbitSlackSetup
          if (d?.orbitContactSetup !== !0 || null == c || c.accountId !== n || c.userId !== a) return null
          if (!("sharedDot" in c)) return c.dotId === t && r(e, t) ? d : null
          if (c.sharedDot.dotId !== t) return null
          if (null != o.sharedDotSlackSetup) return l(o.sharedDotSlackSetup, t, n, a) ? d : null
          let u = o.orbitSlackSetup
          return s(u) && s(u.sharedDot) && "customize" === u.sharedDot.source && r(e, t) ? d : null
        },
        S1: function (e, t, n, a) {
          return s(e) && null == e.orbitSlackSetup && l(e.sharedDotSlackSetup, t, n, a)
        },
        bS: function (e) {
          if (!s(e)) return {}
          let t = { ...e }
          if ((delete t.sharedDotSlackSetup, null != t.orbitSlackSetup)) {
            for (let e of Object.keys((0, i.f)(t) ?? {})) delete t[e]
            ;(delete t.orbitSlackSetup, delete t.slackSetupConnected)
          }
          return t
        },
        mc: function (e) {
          let t = (0, i.f)(e.state)?.orbitSlackSetup
          return null != t && "threadId" in t && r(e, t.dotId)
        },
      },
    )
  },
  HT46(e, t, n) {
    n.d(t, { DotIsland: () => tw })
    var a = n("alUj"),
      i = n("niyd"),
      s = n("RqCy"),
      l = n("AWFT"),
      r = n("RmvK"),
      o = n("gLTP"),
      d = n("fo2r"),
      c = n("AApV"),
      u = n("ho10"),
      g = n("VsZQ"),
      m = n("To5n"),
      f = n("gbrq"),
      h = n("SPnB"),
      p = n("CWeU"),
      v = n("Ro2M"),
      x = n("jEN2"),
      b = n("HOLv"),
      y = n("bVeK"),
      j = n("EShr"),
      w = n("LI4T"),
      M = n("jYwU"),
      S = n("StQ8"),
      A = n("fgWu"),
      I = n("aNYY"),
      _ = n("KFso"),
      k = n("TjnS"),
      D = n("POPM"),
      C = n("aEr1"),
      N = n("cXHv"),
      U = n("dWID"),
      R = n("pjkD"),
      E = n("Dgsu"),
      q = n("TEee"),
      O = n("l57T"),
      z = n("xs0G"),
      F = n("Uokk"),
      T = n("RU3e"),
      P = n("Sbyb"),
      B = n("Bbed"),
      H = n("SGsN"),
      L = n("eA5w")
    ;(n("DnWD"), n("X0HX"))
    var G = n("QDCl"),
      K = n("q3j5"),
      W = n("TYK1"),
      Q = n("JyQW"),
      J = n("MZ1a")
    function $(e) {
      let t,
        n,
        s = (0, i.c)(6),
        l = e["aria-expanded"],
        r = e["aria-label"],
        o = !0 === l || "true" === l
      return (
        s[0] !== e ? ((t = (0, a.jsx)(J.DW, { uniform: !0, ...e })), (s[0] = e), (s[1] = t)) : (t = s[1]),
        s[2] !== r || s[3] !== o || s[4] !== t
          ? ((n = (0, a.jsx)(Q.m, { content: r, disabled: o, children: t })),
            (s[2] = r),
            (s[3] = o),
            (s[4] = t),
            (s[5] = n))
          : (n = s[5]),
        n
      )
    }
    var V = n("sDEq"),
      X = n("Epxj"),
      Y = n("GaA7"),
      Z = n("OWtl"),
      ee = n("amW0"),
      et = n("OMIV"),
      en = n("DV3c"),
      ea = n("pDUk"),
      ei = n("csXo"),
      es = n("bIvi"),
      el = n("eShZ"),
      er = n("VqK4"),
      eo = n("EuKM"),
      ed = n("ygO2"),
      ec = n("fUne"),
      eu = n("mUDD"),
      eg = n("RNul"),
      em = n("FnNI"),
      ef = n("etV4"),
      eh = n("vQh4"),
      ep = n("O1eA"),
      ev = n("WLWK")
    function ex(e, t, n, a) {
      return void 0 === e || e
        ? e?.scope === "shared"
          ? e.id === a &&
            "active" === e.status &&
            e.active_root_thread_id === n &&
            e.permissions?.includes("chatgpt.orbit.use") &&
            !e.isSafetyFlagged &&
            null == e.safety_flag
            ? e
            : null
          : e?.service_account_account_user_id == null &&
              (0, W.h2)(t, n) &&
              t.id === a &&
              "shared" !== t.scope &&
              null == t.service_account_account_user_id
            ? t
            : null
        : null
    }
    function eb(e, t, n) {
      return (0, eo.jX)(e.get, t)
        ? ex(e.query.getData(W.jC, t.dotId), e.query.getData(W.cloudAeonByThreadId$, n), n, t.dotId)
        : null
    }
    function ey(e) {
      let t,
        n,
        s,
        l,
        r,
        o,
        d,
        u,
        m,
        f = (0, i.c)(27),
        { phase: h, dotName: p, meeting: v, onRequest: x } = e,
        b = (0, g.A)(),
        y = (0, c.useId)()
      f[0] !== p || f[1] !== b || f[2] !== h
        ? ((t = b.formatMessage(
            {
              id: "orbit.meetings.agenda.hostedState",
              defaultMessage:
                "{state, select, joining {{dotName} joining\u2026} active {{dotName} in meeting} other {{dotName} leaving\u2026}}",
            },
            { dotName: p, state: h },
          )),
          (f[0] = p),
          (f[1] = b),
          (f[2] = h),
          (f[3] = t))
        : (t = f[3])
      let j = t,
        w = "leaving" === h
      ;(f[4] !== x ? ((n = (e) => x(e.currentTarget)), (f[4] = x), (f[5] = n)) : (n = f[5]),
        f[6] !== b || f[7] !== v
          ? ((s = b.formatMessage(
              { id: "orbit.meetings.leave.actionLabel", defaultMessage: "Leave {meeting}" },
              { meeting: v },
            )),
            (f[6] = b),
            (f[7] = v),
            (f[8] = s))
          : (s = f[8]),
        f[9] !== h
          ? ((l = "active" !== h && (0, a.jsx)(eg.y, { as: "span", className: "icon-xxs" })), (f[9] = h), (f[10] = l))
          : (l = f[10]),
        f[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, a.jsx)(F.A, { id: "orbit.meetings.leave.action", defaultMessage: "Leave" })), (f[11] = r))
          : (r = f[11]),
        f[12] !== y || f[13] !== w || f[14] !== n || f[15] !== s || f[16] !== l
          ? ((o = (0, a.jsxs)(ed.$, {
              color: "ghost",
              size: "actionSm",
              disabled: w,
              "aria-haspopup": "dialog",
              onClick: n,
              "aria-describedby": y,
              "aria-label": s,
              children: [l, r],
            })),
            (f[12] = y),
            (f[13] = w),
            (f[14] = n),
            (f[15] = s),
            (f[16] = l),
            (f[17] = o))
          : (o = f[17]))
      let M = o
      return (
        f[18] !== y || f[19] !== j
          ? ((d = (0, a.jsx)("span", { hidden: !0, id: y, children: j })), (f[18] = y), (f[19] = j), (f[20] = d))
          : (d = f[20]),
        f[21] !== M || f[22] !== d
          ? ((u = (0, a.jsxs)("span", { className: "inline-flex", children: [d, M] })),
            (f[21] = M),
            (f[22] = d),
            (f[23] = u))
          : (u = f[23]),
        f[24] !== j || f[25] !== u
          ? ((m = (0, a.jsx)(Q.m, { content: j, children: u })), (f[24] = j), (f[25] = u), (f[26] = m))
          : (m = f[26]),
        m
      )
    }
    function ej(e) {
      let t,
        n,
        s,
        l,
        r,
        o,
        u,
        g,
        m,
        f,
        h,
        p,
        v,
        x,
        b,
        y,
        j,
        w,
        M,
        S,
        A,
        I = (0, i.c)(50),
        { owner: _, conversationId: k, sessionId: D, dotName: C, meeting: N, phase: U, onClose: R, returnFocus: E } = e,
        q = (0, d.gh)(Z.u),
        [O, z] = (0, c.useState)(!1),
        [T, P] = (0, c.useState)(!1),
        [B, H] = (0, c.useState)(),
        L = (0, c.useRef)(null),
        G = (0, c.useRef)(null)
      ;(I[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = () => () => L.current?.abort()), (n = []), (I[0] = t), (I[1] = n))
        : ((t = I[0]), (n = I[1])),
        (0, c.useEffect)(t, n),
        I[2] !== B
          ? ((s = () => {
              if (null == B) return
              let e = setTimeout(() => H(void 0), Math.max(0, B - Date.now()))
              return () => clearTimeout(e)
            }),
            (l = [B]),
            (I[2] = B),
            (I[3] = s),
            (I[4] = l))
          : ((s = I[3]), (l = I[4])),
        (0, c.useEffect)(s, l),
        I[5] !== k || I[6] !== R || I[7] !== _ || I[8] !== B || I[9] !== q || I[10] !== D
          ? ((r = async function () {
              if (L.current || (null != B && Date.now() < B)) return
              let e = new AbortController()
              ;((L.current = e), z(!0), P(!1))
              try {
                ;((function (e, t, n, a) {
                  if (!eb(e, t, n)) throw new DOMException("Meetings owner changed", "AbortError")
                  let i = e.get(eo.QC, t),
                    s = i.data?.items.find((e) => e.session_id === a),
                    l = s ? (0, em.xS)(s) : null
                  if (i.error || ("active" !== l && "joining" !== l))
                    throw Error("Hosted meeting is no longer available to leave")
                })(q, _, k, D),
                  await (0, eo.m4)(q, _, D, e.signal),
                  R())
              } catch (t) {
                e.signal.aborted || (P(!0), t instanceof el.FetchError && H(t.retryAtMs), q.query.invalidate(eo.QC, _))
              }
              ;((L.current = null), z(!1))
            }),
            (I[5] = k),
            (I[6] = R),
            (I[7] = _),
            (I[8] = B),
            (I[9] = q),
            (I[10] = D),
            (I[11] = r))
          : (r = I[11]))
      let K = r
      ;(I[12] !== R
        ? ((o = (e) => {
            e || R()
          }),
          (I[12] = R),
          (I[13] = o))
        : (o = I[13]),
        I[14] !== E
          ? ((u = (e) => {
              ;(e.preventDefault(), E())
            }),
            (I[14] = E),
            (I[15] = u))
          : (u = I[15]),
        I[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (e) => {
              ;(e.preventDefault(), G.current?.focus())
            }),
            (I[16] = g))
          : (g = I[16]),
        I[17] !== u ? ((m = { onCloseAutoFocus: u, onOpenAutoFocus: g }), (I[17] = u), (I[18] = m)) : (m = I[18]),
        I[19] !== N
          ? ((f = (0, a.jsx)(ec.L3, {
              children: (0, a.jsx)(F.A, {
                id: "orbit.meetings.leave.title",
                defaultMessage: "Leave {meeting}?",
                values: { meeting: N },
              }),
            })),
            (I[19] = N),
            (I[20] = f))
          : (f = I[20]),
        I[21] !== C || I[22] !== U
          ? ((h = (0, a.jsx)(ec.rr, {
              children:
                "joining" === U
                  ? (0, a.jsx)(F.A, {
                      id: "orbit.meetings.leave.joiningDescription",
                      defaultMessage: "{dotName} will stop trying to join this meeting.",
                      values: { dotName: C },
                    })
                  : (0, a.jsx)(F.A, {
                      id: "orbit.meetings.leave.description",
                      defaultMessage: "{dotName} will leave this meeting and stop taking notes.",
                      values: { dotName: C },
                    }),
            })),
            (I[21] = C),
            (I[22] = U),
            (I[23] = h))
          : (h = I[23]),
        I[24] !== f || I[25] !== h
          ? ((p = (0, a.jsx)(eu.c7, { title: f, subtitle: h })), (I[24] = f), (I[25] = h), (I[26] = p))
          : (p = I[26]),
        I[27] !== C || I[28] !== T
          ? ((v =
              T &&
              (0, a.jsx)("div", {
                role: "alert",
                className: "text-sm text-danger",
                children: (0, a.jsx)(F.A, {
                  id: "orbit.meetings.leave.error",
                  defaultMessage: "Couldn\u2019t confirm that {dotName} left. Check the meeting status or try again.",
                  values: { dotName: C },
                }),
              })),
            (I[27] = C),
            (I[28] = T),
            (I[29] = v))
          : (v = I[29]),
        I[30] === Symbol.for("react.memo_cache_sentinel")
          ? ((x = (0, a.jsx)(F.A, { id: "orbit.meetings.leave.cancel", defaultMessage: "Cancel" })), (I[30] = x))
          : (x = I[30]),
        I[31] !== R
          ? ((b = (0, a.jsx)(ed.$, { ref: G, color: "secondary", onClick: R, children: x })), (I[31] = R), (I[32] = b))
          : (b = I[32]))
      let W = O || null != B
      return (
        I[33] !== K ? ((y = () => void K()), (I[33] = K), (I[34] = y)) : (y = I[34]),
        I[35] === Symbol.for("react.memo_cache_sentinel")
          ? ((j = (0, a.jsx)(F.A, { id: "orbit.meetings.leave.confirm", defaultMessage: "Leave meeting" })),
            (I[35] = j))
          : (j = I[35]),
        I[36] !== W || I[37] !== y
          ? ((w = (0, a.jsx)(ed.$, { color: "primary", disabled: W, onClick: y, children: j })),
            (I[36] = W),
            (I[37] = y),
            (I[38] = w))
          : (w = I[38]),
        I[39] !== b || I[40] !== w
          ? ((M = (0, a.jsxs)(eu.Es, { children: [b, w] })), (I[39] = b), (I[40] = w), (I[41] = M))
          : (M = I[41]),
        I[42] !== p || I[43] !== v || I[44] !== M
          ? ((S = (0, a.jsxs)(eu.R4, { children: [p, v, M] })), (I[42] = p), (I[43] = v), (I[44] = M), (I[45] = S))
          : (S = I[45]),
        I[46] !== S || I[47] !== o || I[48] !== m
          ? ((A = (0, a.jsx)(ec.lG, { open: !0, size: "compact", onOpenChange: o, contentProps: m, children: S })),
            (I[46] = S),
            (I[47] = o),
            (I[48] = m),
            (I[49] = A))
          : (A = I[49]),
        A
      )
    }
    var ew = n("on57"),
      eM = n("H5Qk"),
      eS = n("MrQ5"),
      eA = n("IZV1"),
      eI = (e) =>
        (0, a.jsxs)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: 192,
          height: 192,
          viewBox: "0 0 192 192",
          fill: "none",
          ...e,
          children: [
            (0, a.jsx)("path", {
              fill: "#bbe2ff",
              d: "M32 36.8C32 20.894 44.894 8 60.8 8h70.4C147.106 8 160 20.894 160 36.8v30.4c0 15.906-12.894 28.8-28.8 28.8H60.8C44.894 96 32 83.106 32 67.2z",
            }),
            (0, a.jsx)("path", {
              fill: "#3c90ff",
              d: "M19.867 49.392C17.818 33.82 29.94 20 45.645 20h100.71c15.706 0 27.827 13.82 25.778 29.392L166 96l6.133 46.608C174.182 158.18 162.061 172 146.355 172H45.645c-15.706 0-27.827-13.82-25.778-29.392L26 96z",
            }),
            (0, a.jsx)("mask", {
              id: "google-calendar-2026-a",
              width: 154,
              height: 152,
              x: 19,
              y: 20,
              maskUnits: "userSpaceOnUse",
              style: { maskType: "alpha" },
              children: (0, a.jsx)("path", {
                fill: "#3c90ff",
                d: "M19.867 49.392C17.818 33.82 29.94 20 45.645 20h100.71c15.706 0 27.827 13.82 25.778 29.392L166 96l6.133 46.608C174.182 158.18 162.061 172 146.355 172H45.645c-15.706 0-27.827-13.82-25.778-29.392L26 96z",
              }),
            }),
            (0, a.jsx)("g", {
              mask: "url(#google-calendar-2026-a)",
              children: (0, a.jsx)("path", {
                fill: "url(#google-calendar-2026-b)",
                d: "M0 0h166v76H0z",
                transform: "matrix(1 0 0 -1 13 172)",
              }),
            }),
            (0, a.jsx)("mask", {
              id: "google-calendar-2026-c",
              width: 154,
              height: 152,
              x: 19,
              y: 20,
              maskUnits: "userSpaceOnUse",
              style: { maskType: "alpha" },
              children: (0, a.jsx)("path", {
                fill: "#3186ff",
                d: "M19.867 49.392C17.818 33.82 29.94 20 45.645 20h100.71c15.706 0 27.827 13.82 25.778 29.392L166 96l6.133 46.608C174.182 158.18 162.061 172 146.355 172H45.645c-15.706 0-27.827-13.82-25.778-29.392L26 96z",
              }),
            }),
            (0, a.jsx)("g", {
              mask: "url(#google-calendar-2026-c)",
              children: (0, a.jsx)("path", {
                fill: "url(#google-calendar-2026-d)",
                d: "M32 27.2C32 16.596 40.596 8 51.2 8h89.6c10.604 0 19.2 8.596 19.2 19.2V96H32z",
                filter: "url(#google-calendar-2026-e)",
              }),
            }),
            (0, a.jsx)("path", {
              fill: "#fff",
              d: "M75.353 133.336q-6.282 0-10.777-2.043t-7.61-5.465q-3.065-3.474-4.342-6.793T51.603 115a2.07 2.07 0 0 1 1.021-1.124l5.67-2.247q.714-.357 1.43-.102.714.204 1.685 2.349 1.022 2.145 2.86 4.546a14.3 14.3 0 0 0 4.495 3.728q2.606 1.328 6.435 1.328 6.18 0 9.807-3.575 3.677-3.575 3.677-9.091 0-5.976-3.882-9.194-3.881-3.269-10.266-3.269h-5.362a1.9 1.9 0 0 1-1.328-.51q-.51-.562-.511-1.277v-5.465q0-.767.51-1.277a1.82 1.82 0 0 1 1.329-.562h4.647q5.721 0 9.194-3.116t3.473-8.07q0-4.902-3.116-7.916t-8.58-3.014q-3.065 0-5.312 1.022a11.5 11.5 0 0 0-3.882 2.86 22.7 22.7 0 0 0-2.809 3.78q-1.174 1.941-1.89 2.145-.714.153-1.379-.255l-5.363-2.605q-.664-.358-.868-1.124t1.226-3.575q1.481-2.86 4.494-5.823a21 21 0 0 1 7.049-4.597q4.035-1.635 9.398-1.634 9.96 0 15.782 5.26 5.823 5.21 5.823 13.791 0 5.925-2.86 10.266-2.81 4.34-7.968 6.13v.204q6.231 1.838 9.806 6.741 3.627 4.853 3.626 11.594 0 9.654-6.742 15.834-6.74 6.18-17.57 6.18zm51.25-1.175q-.868 0-1.533-.664a2.25 2.25 0 0 1-.612-1.583V73.118l-11.492 8.274q-.614.46-1.431.307a1.96 1.96 0 0 1-1.225-.766l-3.32-4.7a1.98 1.98 0 0 1-.358-1.43q.153-.816.817-1.276l20.379-14.557q.256-.204.562-.306.307-.153.715-.153h4.291q.868 0 1.379.613.562.56.562 1.43v69.36q0 .92-.664 1.583a2 2 0 0 1-1.533.664z",
            }),
            (0, a.jsxs)("defs", {
              children: [
                (0, a.jsxs)("linearGradient", {
                  id: "google-calendar-2026-b",
                  x1: 83,
                  x2: 83,
                  y1: 76,
                  gradientUnits: "userSpaceOnUse",
                  children: [
                    (0, a.jsx)("stop", { stopColor: "#4fa0ff" }),
                    (0, a.jsx)("stop", { offset: 1, stopColor: "#3186ff" }),
                  ],
                }),
                (0, a.jsxs)("linearGradient", {
                  id: "google-calendar-2026-d",
                  x1: 89.06,
                  x2: 89.06,
                  y1: 21.75,
                  y2: 96.39,
                  gradientUnits: "userSpaceOnUse",
                  children: [
                    (0, a.jsx)("stop", { stopColor: "#a9a8ff" }),
                    (0, a.jsx)("stop", { offset: 0.8, stopColor: "#3c90ff" }),
                  ],
                }),
                (0, a.jsxs)("filter", {
                  id: "google-calendar-2026-e",
                  width: 152,
                  height: 112,
                  x: 20,
                  y: -4,
                  colorInterpolationFilters: "sRGB",
                  filterUnits: "userSpaceOnUse",
                  children: [
                    (0, a.jsx)("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                    (0, a.jsx)("feBlend", { in: "SourceGraphic", in2: "BackgroundImageFix", result: "shape" }),
                    (0, a.jsx)("feGaussianBlur", { result: "effect1_foregroundBlur_37330_7673", stdDeviation: 6 }),
                  ],
                }),
              ],
            }),
          ],
        }),
      e_ = n("RD5R"),
      ek = n("twTe"),
      eD = n("Bh5j"),
      eC = n("vtGo"),
      eN = n("ZLOL")
    let eU = { accepted: "bg-ring", tentative: "bg-ring", unknown: "bg-ring/40", declined: "bg-border" },
      eR = (0, eM.YK)({
        accepted: { id: "orbit.meetings.agenda.response.accepted", defaultMessage: "Invitation accepted" },
        tentative: {
          id: "orbit.meetings.agenda.response.tentative",
          defaultMessage: "Tentative response to invitation",
        },
        unknown: { id: "orbit.meetings.agenda.response.unknown", defaultMessage: "No response to invitation" },
        declined: { id: "orbit.meetings.agenda.response.declined", defaultMessage: "Invitation declined" },
      }),
      eE = (0, eM.YK)({
        disabled: { id: "orbit.meetings.agenda.disabled", defaultMessage: "Meetings is unavailable." },
        incomplete: {
          id: "orbit.meetings.agenda.incomplete",
          defaultMessage: "Calendar events may be incomplete or out of date.",
        },
        unavailable: { id: "orbit.meetings.agenda.unavailable", defaultMessage: "Calendar is unavailable." },
      })
    function eq(e) {
      let t,
        n,
        s,
        l = (0, i.c)(10),
        { headerActions: r, showHeading: o } = e,
        d = void 0 === o || o,
        c = (0, g.A)()
      if (!d && null == r) return null
      let u = null != r ? "group" : void 0
      return (
        l[0] !== r || l[1] !== c
          ? ((t =
              null != r
                ? c.formatMessage({ id: "orbit.meetings.agenda.footer", defaultMessage: "Meeting actions" })
                : void 0),
            (l[0] = r),
            (l[1] = c),
            (l[2] = t))
          : (t = l[2]),
        l[3] !== d
          ? ((n =
              d &&
              (0, a.jsx)("h2", {
                className:
                  "me-auto flex min-h-7 items-center text-lg leading-7 font-semibold select-none pointer-coarse:min-h-10",
                children: (0, a.jsx)(F.A, { id: "orbit.meetings.agenda.heading", defaultMessage: "Meetings" }),
              })),
            (l[3] = d),
            (l[4] = n))
          : (n = l[4]),
        l[5] !== r || l[6] !== u || l[7] !== t || l[8] !== n
          ? ((s = (0, a.jsx)("header", {
              className: "shrink-0 ps-5 pe-3 pt-5 pb-2",
              children: (0, a.jsxs)("div", {
                role: u,
                "aria-label": t,
                className: "flex flex-wrap items-center justify-end *:min-w-0",
                children: [n, r],
              }),
            })),
            (l[5] = r),
            (l[6] = u),
            (l[7] = t),
            (l[8] = n),
            (l[9] = s))
          : (s = l[9]),
        s
      )
    }
    function eO(e) {
      let t,
        n,
        s,
        l,
        r,
        o,
        u,
        m,
        f,
        h,
        p,
        v,
        x,
        b,
        j,
        w = (0, i.c)(53),
        {
          model: M,
          dotName: S,
          showHeading: A,
          calendarState: I,
          calendarRetryAt: _,
          hostedLoading: k,
          hostedUnavailable: D,
          failureTitle: C,
          failureRef: N,
          renderActions: U,
          headerActions: R,
          notes: E,
          onConnectCalendar: O,
          savedScrollTopRef: z,
          onRefresh: T,
        } = e,
        P = void 0 === A || A,
        B = (0, g.A)(),
        H = M.active.length > 0 || M.upcoming.length > 0,
        L = (0, d.Ul)(null == E ? null : eC.f),
        G = "pending" === I || (void 0 !== k && k && !H) || L,
        K = (0, c.useRef)(null)
      ;(w[0] !== G || w[1] !== z
        ? ((t = () => {
            let e = K.current
            if (G || !e || !z) return
            let t = requestAnimationFrame(() => {
              e.scrollTop = z.current
            })
            return () => cancelAnimationFrame(t)
          }),
          (n = [z, G]),
          (w[0] = G),
          (w[1] = z),
          (w[2] = t),
          (w[3] = n))
        : ((t = w[2]), (n = w[3])),
        (0, c.useLayoutEffect)(t, n),
        w[4] !== I || w[5] !== B || w[6] !== M.active || w[7] !== M.upcoming || w[8] !== U
          ? ((s = function (e) {
              let t = "upcoming" === e ? M.upcoming.slice(0, 3) : M.active,
                n = "upcoming" === e && "ready" === I
              if (!t.length && !n) return null
              let i = (0, a.jsx)("ul", {
                children: t.map((t) => {
                  let n = t.selection,
                    i =
                      t.title ??
                      B.formatMessage({
                        id: "orbit.meetings.agenda.temporaryMeeting",
                        defaultMessage: "Temporary meeting",
                      })
                  return (0, a.jsxs)(
                    "li",
                    {
                      className: "flex items-center gap-1.5 px-2 py-2",
                      children: [
                        "upcoming" === e && null != t.responseStatus && (0, a.jsx)(ez, { status: t.responseStatus }),
                        (0, a.jsxs)("div", {
                          className: "min-w-0 flex-1",
                          children: [
                            (0, a.jsx)("div", {
                              className: "group text-base leading-5 text-default",
                              title: i,
                              children: (0, a.jsx)(eA.E, { animateOnGroupHover: !0, dir: "auto", children: i }),
                            }),
                            null == t.title &&
                              t.meetingUrl &&
                              (0, a.jsx)("div", {
                                className: "mt-0.5 text-xs leading-4.5 break-all text-tertiary",
                                children: t.meetingUrl,
                              }),
                            n &&
                              (0, a.jsx)("div", {
                                className: "mt-0.5 text-xs leading-4.5 text-tertiary",
                                children: t.allDay
                                  ? (0, a.jsx)(F.A, { id: "orbit.meetings.agenda.allDay", defaultMessage: "All day" })
                                  : (0, a.jsx)(F.A, {
                                      id: "orbit.meetings.agenda.timeRange",
                                      defaultMessage: "{start}\u2013{end}",
                                      values: {
                                        start: B.formatTime(n.occurrence.occurrence_start),
                                        end: B.formatTime(n.end),
                                      },
                                    }),
                              }),
                          ],
                        }),
                        "active" === e && U(t),
                      ],
                    },
                    t.key,
                  )
                }),
              })
              return "active" === e
                ? (0, a.jsxs)("section", {
                    className: "shrink-0 px-2 pt-1.5",
                    children: [
                      (0, a.jsx)("h3", {
                        className: eN.A.sectionHeading,
                        children: (0, a.jsx)(F.A, { id: "orbit.meetings.agenda.activeNow", defaultMessage: "Now" }),
                      }),
                      i,
                    ],
                  })
                : (0, a.jsx)(eD.U, {
                    section: "upcoming",
                    title: (0, a.jsx)(F.A, { id: "orbit.meetings.agenda.today", defaultMessage: "Upcoming" }),
                    children:
                      t.length > 0
                        ? i
                        : (0, a.jsx)("div", {
                            className: "px-2 py-1 text-xs text-secondary",
                            "aria-live": "polite",
                            children: (0, a.jsx)(F.A, {
                              id: "orbit.meetings.agenda.emptyToday",
                              defaultMessage: "No more meetings today",
                            }),
                          }),
                  })
            }),
            (w[4] = I),
            (w[5] = B),
            (w[6] = M.active),
            (w[7] = M.upcoming),
            (w[8] = U),
            (w[9] = s))
          : (s = w[9]))
      let W = s
      w[10] !== R || w[11] !== P
        ? ((l = P && (0, a.jsx)(eq, { headerActions: R })), (w[10] = R), (w[11] = P), (w[12] = l))
        : (l = w[12])
      let Q = l
      if (G) {
        let e, t
        return (
          w[13] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, a.jsx)(q.k, {})), (w[13] = e)) : (e = w[13]),
          w[14] !== Q ? ((t = (0, a.jsxs)(a.Fragment, { children: [Q, e] })), (w[14] = Q), (w[15] = t)) : (t = w[15]),
          t
        )
      }
      return (
        w[16] !== z
          ? ((r = (e) => {
              z && (z.current = e.currentTarget.scrollTop)
            }),
            (w[16] = z),
            (w[17] = r))
          : (r = w[17]),
        w[18] !== W ? ((o = W("active")), (w[18] = W), (w[19] = o)) : (o = w[19]),
        w[20] !== I || w[21] !== W || w[22] !== O
          ? ((u =
              "disconnected" === I
                ? O &&
                  (0, a.jsx)("div", {
                    className: "px-4 pt-1.5 pb-1",
                    children: (0, a.jsx)(eS.Ab, {
                      align: "start",
                      triggerButton: (0, a.jsxs)(ed.$, {
                        size: "actionSm",
                        color: "primary",
                        children: [
                          (0, a.jsx)(y.KCO, {}),
                          (0, a.jsx)(F.A, { id: "orbit.meetings.agenda.connect", defaultMessage: "Connect calendar" }),
                        ],
                      }),
                      children: ek.X.map((e) => {
                        let [t, n, i] = e
                        return (0, a.jsx)(
                          eS.ms.Item,
                          {
                            leftIcon:
                              "google" === t
                                ? (0, a.jsx)(eI, { className: "size-4", "aria-hidden": !0 })
                                : (0, a.jsx)(e_.A, { className: "size-4", "aria-hidden": !0 }),
                            onSelect: () => O(n),
                            children: i,
                          },
                          n,
                        )
                      }),
                    }),
                  })
                : W("upcoming")),
            (w[20] = I),
            (w[21] = W),
            (w[22] = O),
            (w[23] = u))
          : (u = w[23]),
        w[24] !== _
          ? ((m =
              null != _ &&
              (0, a.jsx)("div", {
                children: (0, a.jsx)(F.A, {
                  id: "orbit.meetings.agenda.rateLimited",
                  defaultMessage: "Calendar refresh is paused until {time, time, short}.",
                  values: { time: _ },
                }),
              })),
            (w[24] = _),
            (w[25] = m))
          : (m = w[25]),
        w[26] !== _ || w[27] !== I || w[28] !== B
          ? ((f =
              I &&
              (null == _ || "unavailable" !== I) &&
              "ready" !== I &&
              "disconnected" !== I &&
              B.formatMessage(eE[I])),
            (w[26] = _),
            (w[27] = I),
            (w[28] = B),
            (w[29] = f))
          : (f = w[29]),
        w[30] !== D
          ? ((h =
              D &&
              (0, a.jsx)("div", {
                children: (0, a.jsx)(F.A, {
                  id: "orbit.meetings.agenda.hostedUnavailable",
                  defaultMessage: "Meeting invitation status is unavailable.",
                }),
              })),
            (w[30] = D),
            (w[31] = h))
          : (h = w[31]),
        w[32] !== S || w[33] !== N || w[34] !== C
          ? ((p =
              null != C &&
              (0, a.jsx)("div", {
                ref: N,
                children: (0, a.jsx)(F.A, {
                  id: "orbit.meetings.agenda.hostedFailed",
                  defaultMessage: "{dotName} couldn\u2019t join {meeting}.",
                  values: { dotName: S, meeting: C },
                }),
              })),
            (w[32] = S),
            (w[33] = N),
            (w[34] = C),
            (w[35] = p))
          : (p = w[35]),
        w[36] !== T
          ? ((v =
              T &&
              (0, a.jsx)(ed.$, {
                size: "actionSm",
                color: "ghost",
                onClick: T,
                children: (0, a.jsx)(F.A, { id: "orbit.meetings.agenda.retry", defaultMessage: "Retry" }),
              })),
            (w[36] = T),
            (w[37] = v))
          : (v = w[37]),
        w[38] !== m || w[39] !== f || w[40] !== h || w[41] !== p || w[42] !== v
          ? ((x = (0, a.jsxs)("div", {
              className: "space-y-1 px-4 py-1 text-xs text-secondary empty:hidden",
              "aria-live": "polite",
              children: [m, f, h, p, v],
            })),
            (w[38] = m),
            (w[39] = f),
            (w[40] = h),
            (w[41] = p),
            (w[42] = v),
            (w[43] = x))
          : (x = w[43]),
        w[44] !== E || w[45] !== x || w[46] !== r || w[47] !== o || w[48] !== u
          ? ((b = (0, a.jsx)("div", {
              className: eN.A.viewport,
              children: (0, a.jsxs)("div", { ref: K, className: eN.A.scroller, onScroll: r, children: [o, u, x, E] }),
            })),
            (w[44] = E),
            (w[45] = x),
            (w[46] = r),
            (w[47] = o),
            (w[48] = u),
            (w[49] = b))
          : (b = w[49]),
        w[50] !== Q || w[51] !== b
          ? ((j = (0, a.jsxs)(a.Fragment, { children: [Q, b] })), (w[50] = Q), (w[51] = b), (w[52] = j))
          : (j = w[52]),
        j
      )
    }
    function ez(e) {
      let t,
        n,
        s,
        l,
        r = (0, i.c)(13),
        { status: o } = e,
        d = (0, g.A)()
      r[0] !== d || r[1] !== o ? ((t = d.formatMessage(eR[o])), (r[0] = d), (r[1] = o), (r[2] = t)) : (t = r[2])
      let c = t,
        u = eU[o]
      r[3] !== u ? ((n = (0, ew.A)("flex-1 rounded-full", u)), (r[3] = u), (r[4] = n)) : (n = r[4])
      let m = n
      if (r[5] !== m || r[6] !== o) {
        let e
        ;(r[8] !== m ? ((e = (e, t) => (0, a.jsx)("span", { className: m }, t)), (r[8] = m), (r[9] = e)) : (e = r[9]),
          (s = Array.from({ length: "tentative" === o ? 5 : 1 }, e)),
          (r[5] = m),
          (r[6] = o),
          (r[7] = s))
      } else s = r[7]
      return (
        r[10] !== c || r[11] !== s
          ? ((l = (0, a.jsx)("span", {
              "aria-label": c,
              role: "img",
              title: c,
              className: "me-1 flex w-1 shrink-0 flex-col gap-1 self-stretch",
              children: s,
            })),
            (r[10] = c),
            (r[11] = s),
            (r[12] = l))
          : (l = r[12]),
        l
      )
    }
    var eF = n("GG8m"),
      eT = n("FrJ8"),
      eP = n("k8e7"),
      eB = n("Qj3r"),
      eH = n("wBBm"),
      eL = n("meUz"),
      eG = n("Kwur"),
      eK = n("otBo"),
      eW = n("vUWk"),
      eQ = n("lQAr")
    let eJ = (0, B._)(
      () =>
        n
          .e(288704)
          .then(() => n("SGVr"))
          .then((e) => e.MeetingsOnboardingPanel),
      { fallback: (0, a.jsx)(q.k, {}) },
    )
    function e$(e) {
      let t,
        n,
        s,
        l,
        r,
        o,
        c,
        u,
        g = (0, i.c)(50),
        { accountId: m, userId: f, allowSetup: h, hostedDotName: p, localRecordingAvailable: v, children: x } = e,
        b = (0, d.gh)(Z.u)
      g[0] !== b.query ? ((t = b.query.snapshot(eQ.jK)), (g[0] = b.query), (g[1] = t)) : (t = g[1])
      let y = t
      g[2] !== m || g[3] !== f
        ? ((n = ["dot-meetings-popover-onboarding", m, f]), (g[2] = m), (g[3] = f), (g[4] = n))
        : (n = g[4])
      let j = n
      ;(g[5] !== m || g[6] !== y || g[7] !== b.queryClient || g[8] !== f
        ? ((s = async (e) => {
            let { signal: t } = e,
              n = await b.queryClient.fetchQuery({ ...y.getOptions(), staleTime: 0 })
            return (t.throwIfAborted(),
            !1 === n.configuredFeatureEnabled &&
              !1 === n.localRecordingDisabled &&
              (n.dotLocalEnabled || n.dotHostedEnabled))
              ? (await eG.Request.safeGet("/record/activity", (0, eQ.Nu)({ accountId: m, userId: f }, t)),
                { calendarJoiningAvailable: !0 === n.botSettingsAvailable })
              : null
          }),
          (g[5] = m),
          (g[6] = y),
          (g[7] = b.queryClient),
          (g[8] = f),
          (g[9] = s))
        : (s = g[9]),
        g[10] !== j || g[11] !== s
          ? ((l = {
              queryKey: j,
              staleTime: 0,
              refetchOnMount: "always",
              refetchOnWindowFocus: !1,
              retry: !1,
              queryFn: s,
            }),
            (g[10] = j),
            (g[11] = s),
            (g[12] = l))
          : (l = g[12]))
      let { data: w, isFetchedAfterMount: M, isError: S, refetch: A } = (0, eB.I)(l),
        I = h && M && null != w && !S,
        _ = (0, d._U)(I ? et.JW : null, "meetings_internal_account_access"),
        k = (0, d.Ul)(!!I && !!v && eK.v)
      g[13] !== m || g[14] !== y || g[15] !== b.query || g[16] !== b.queryClient || g[17] !== j || g[18] !== f
        ? ((r = {
            mutationFn: async () => {
              let e = b.query.snapshot(eW.B),
                t = await eG.Request.safePatch("/record/settings/preferences", {
                  ...(0, eQ.Nu)({ accountId: m, userId: f }),
                  requestBody: { featureEnabled: !0 },
                })
              if ((await y.cancel(), y.setData(t), !t.configuredFeatureEnabled)) throw Error(eL.yMr)
              ;(await b.queryClient.cancelQueries({ queryKey: j, exact: !0 }),
                b.queryClient.setQueryData(j, null),
                await e.invalidate())
            },
            retry: !1,
          }),
          (g[13] = m),
          (g[14] = y),
          (g[15] = b.query),
          (g[16] = b.queryClient),
          (g[17] = j),
          (g[18] = f),
          (g[19] = r))
        : (r = g[19])
      let { mutate: D, isPending: C, isError: N } = (0, eH.n)(r)
      if (!h) {
        let e
        return (g[20] !== x ? ((e = x(null)), (g[20] = x), (g[21] = e)) : (e = g[21]), e)
      }
      if (!M) {
        let e, t
        return (
          g[22] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, a.jsx)(q.k, {})), (g[22] = e)) : (e = g[22]),
          g[23] !== x ? ((t = x(e)), (g[23] = x), (g[24] = t)) : (t = g[24]),
          t
        )
      }
      if (S) {
        let e, t, n, i, s
        return (
          g[25] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)("p", {
                role: "alert",
                className: "text-sm text-secondary",
                children: (0, a.jsx)(F.A, {
                  id: "orbit.meetings.onboarding.checkFailed",
                  defaultMessage: "Couldn\u2019t check your Meetings setup.",
                }),
              })),
              (g[25] = e))
            : (e = g[25]),
          g[26] !== A ? ((t = () => void A()), (g[26] = A), (g[27] = t)) : (t = g[27]),
          g[28] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, a.jsx)(F.A, { id: "orbit.meetings.agenda.retry", defaultMessage: "Retry" })), (g[28] = n))
            : (n = g[28]),
          g[29] !== t
            ? ((i = (0, a.jsxs)("div", {
                className: "flex flex-col items-start gap-2 p-4",
                children: [e, (0, a.jsx)(ed.$, { size: "actionSm", onClick: t, children: n })],
              })),
              (g[29] = t),
              (g[30] = i))
            : (i = g[30]),
          g[31] !== x || g[32] !== i ? ((s = x(i, !0)), (g[31] = x), (g[32] = i), (g[33] = s)) : (s = g[33]),
          s
        )
      }
      if (!w) {
        let e
        return (g[34] !== x ? ((e = x(null)), (g[34] = x), (g[35] = e)) : (e = g[35]), e)
      }
      let U = _ ? "recording-policy" : "terms-of-use"
      return (
        g[36] !== D ? ((o = () => D()), (g[36] = D), (g[37] = o)) : (o = g[37]),
        g[38] !== w.calendarJoiningAvailable ||
        g[39] !== k ||
        g[40] !== p ||
        g[41] !== v ||
        g[42] !== N ||
        g[43] !== C ||
        g[44] !== U ||
        g[45] !== o
          ? ((c = (0, a.jsx)(eJ, {
              policy: U,
              calendarJoiningAvailable: w.calendarJoiningAvailable,
              hostedDotName: p,
              localRecordingAvailable: v,
              audioBackupAvailable: k,
              saving: C,
              saveFailed: N,
              onAgree: o,
            })),
            (g[38] = w.calendarJoiningAvailable),
            (g[39] = k),
            (g[40] = p),
            (g[41] = v),
            (g[42] = N),
            (g[43] = C),
            (g[44] = U),
            (g[45] = o),
            (g[46] = c))
          : (c = g[46]),
        g[47] !== x || g[48] !== c ? ((u = x(c)), (g[47] = x), (g[48] = c), (g[49] = u)) : (u = g[49]),
        u
      )
    }
    let eV = (0, B._)(() =>
        n
          .e(19155)
          .then(() => n("axoL"))
          .then((e) => e.MeetingInvite),
      ),
      eX = (0, B._)(() =>
        n
          .e(440866)
          .then(() => n("bH0U"))
          .then((e) => e.MeetingNotesSection),
      ),
      eY = (0, d.bD)(Z.u, (e) => new Set())
    function eZ(e) {
      return null != e.closest('[data-app-shell-focus-area="right-panel"], [data-meetings-listening-notice]')
    }
    function e0(e) {
      let t,
        n,
        s,
        l,
        r,
        o = (0, i.c)(24),
        u = (0, d.Ul)(h.chatGptAuthenticatedAccountId$),
        g = (0, d.Ul)(h.o8),
        m = (0, d._U)(et.JW, "2072018207"),
        { open: f, onOpenChange: p } = e,
        { data: v } = (0, d._U)(m ? W.jC : null, e.dotId, { enabled: !0 === e.isSharedDot }) ?? {},
        { data: x } =
          (0, d._U)(
            m ? W.cloudAeonByThreadId$ : null,
            !e.isSharedDot && (void 0 === v || (v && "shared" !== v.scope)) ? e.conversationId : null,
          ) ?? {}
      o[0] !== v || o[1] !== x || o[2] !== e.conversationId || o[3] !== e.dotId
        ? ((t = ex(v, x, e.conversationId, e.dotId)),
          (o[0] = v),
          (o[1] = x),
          (o[2] = e.conversationId),
          (o[3] = e.dotId),
          (o[4] = t))
        : (t = o[4])
      let b = t
      if (
        (o[5] !== u || o[6] !== p || o[7] !== f || o[8] !== g
          ? ((n = () => {
              !f || (u && g) || p(!1)
            }),
            (s = [f, u, g, p]),
            (o[5] = u),
            (o[6] = p),
            (o[7] = f),
            (o[8] = g),
            (o[9] = n),
            (o[10] = s))
          : ((n = o[9]), (s = o[10])),
        (0, c.useEffect)(n, s),
        !u || !g)
      ) {
        let t
        return (
          o[11] !== e.renderIsland
            ? ((t = e.renderIsland?.(null) ?? null), (o[11] = e.renderIsland), (o[12] = t))
            : (t = o[12]),
          t
        )
      }
      return (
        o[13] !== u || o[14] !== e.conversationId || o[15] !== e.dotId || o[16] !== g
          ? ((l = JSON.stringify([u, g, e.dotId, e.conversationId])),
            (o[13] = u),
            (o[14] = e.conversationId),
            (o[15] = e.dotId),
            (o[16] = g),
            (o[17] = l))
          : (l = o[17]),
        o[18] !== u || o[19] !== b || o[20] !== e || o[21] !== l || o[22] !== g
          ? ((r = (0, a.jsx)(e2, { ...e, accountId: u, userId: g, dot: b }, l)),
            (o[18] = u),
            (o[19] = b),
            (o[20] = e),
            (o[21] = l),
            (o[22] = g),
            (o[23] = r))
          : (r = o[23]),
        r
      )
    }
    function e1(e) {
      return e.hosted && !e.local ? null : e.selection
    }
    function e2({
      dotId: e,
      isSharedDot: t,
      dot: n,
      conversationId: i,
      accountId: s,
      userId: l,
      open: r,
      onOpenChange: o,
      panelId: u,
      panelButton: m,
      renderIsland: f,
      inviteState: p,
    }) {
      var v, x, b
      let j = (0, d.gh)(Z.u),
        w = (0, g.A)(),
        M = (0, c.useRef)(null),
        S = m ?? M,
        A = (0, c.useRef)(!1),
        I = (0, c.useRef)(0),
        { targetWidth: _ } = (0, ei.n)(),
        D = (0, c.useRef)(!1),
        C = (0, es.K)(() => {
          D.current && 528 > _.get() && tm(!1)
        })
      ;(0, c.useLayoutEffect)(() => {
        if (!r) {
          ;((D.current = !1), (I.current = 0))
          return
        }
        let e = _.on("change", () => {
          D.current && z.Gt.update(C)
        })
        return () => {
          ;(e(), (0, z.WG)(C))
        }
      }, [r, _, C])
      let [N, U] = (0, c.useState)(!1),
        [R, E] = (0, c.useState)(null),
        q = (0, d.Ul)(T.PT),
        B = t || n?.scope === "shared",
        Q = (0, d._U)(G.ju, { conversationId: B ? null : i, executionHostId: (0, L.Y)() }),
        J = null != n,
        et = n?.display_name?.trim() ?? "",
        ed = (0, K.x)(et) ? w.formatMessage(ee.z) : et,
        ec = !!(n?.is_paused || n?.is_admin_paused),
        { data: eu } = (0, d.Ul)(J ? eQ.jK : null) ?? {},
        eg = eu?.dotHostedEnabled === !0,
        ex = J && !B && (0, eT.Z)() ? Y.appServices?.recordMeetingAudio : void 0,
        ew = eu?.dotLocalEnabled === !0 && null != ex,
        eM =
          Q || ec || eu?.localRecordingDisabled === !0 || (eu?.configuredFeatureEnabled === !0 && !eu.featureEnabled),
        eS = !eM && (ew || eg),
        eA = !B && eS && (0, eo.Qo)(eu)
      ;(0, c.useEffect)(() => {
        if (!r) return
        let t = { accountId: s, userId: l, dotId: e }
        return (
          j.set(eo.Ul, t, (e) => e + 1),
          () => {
            j.set(eo.Ul, t, (e) => e - 1)
          }
        )
      }, [j, r, s, l, e])
      let eI = { accountId: s, userId: l, dotId: e },
        e_ = { ...eI, dotName: ed, rootThreadId: i },
        { data: ek, error: eD, isPending: eC, refetch: eN } = (0, d._U)(J ? eo.QC : null, eI) ?? {},
        eU = (0, d._U)(J && !B ? ef.l5 : null, { ...eI, locator: { conversationId: i } }),
        [eR] = (0, c.useState)(() => p ?? new O.sB())
      ;(0, c.useEffect)(() => eR.abort, [eR])
      let eE = (0, d.Ul)(eR.editing$),
        ez = (0, d.Ul)(eR.pendingRooms$),
        [eB, eH] = (0, c.useState)(Date.now),
        eL = { accountId: s, userId: l, ...(0, em.N)(eB) },
        { data: eG, error: eK, refetch: eW } = (0, d._U)(J ? eo.Q_ : null, eL, { enabled: r && q && eA }) ?? {},
        eJ = (0, eo.FH)(eD) ? void 0 : ek,
        e0 = eM || (B && !eJ),
        e3 = eA && !(0, eo.FH)(eK) ? eG : void 0,
        { items: e5, latestFailure: e6, nextExpiry: e4 } = (0, eo.K0)(eJ, eB),
        e8 = R && e5.find((e) => e.session_id === R.sessionId),
        e7 = e8 && (0, em.xS)(e8)
      R && (!r || eD || !e7 || "leaving" === e7) && E(null)
      let e9 = ew || eg || null != eU,
        { data: te } = (0, d.Ul)(null) ?? {},
        tt = e9 || e5.length > 0 || !!te?.length,
        tn = (0, es.K)(() => o(!0))
      ;(0, c.useLayoutEffect)(() => {
        if (!q || !ew || eM) return
        let e = { open: tn }
        return (
          j.set(ef.M0, i, e),
          () => {
            j.set(ef.M0, i, (t) => (t === e ? null : t))
          }
        )
      }, [j, i, q, ew, eM, tn])
      let ta = (0, d._U)(eY, eI),
        [ti, ts] = (0, c.useState)(null)
      r || null == ti || ts(null)
      let tl = e6 && (ti === e6.session_id || !ta.has(e6.session_id)) ? e6 : null,
        tr = (0, em.Xw)(e3?.events ?? [], e5, eU?.calendarSelection ?? null, eB, eJ?.items),
        to = !!eK || !!e3?.stale || !!e3?.incomplete,
        td =
          eK instanceof el.FetchError && 429 === eK.status && null != eK.retryAtMs && eK.retryAtMs > eB
            ? eK.retryAtMs
            : null,
        tc = r ? Math.min(tr.nextBoundary, e4, td ?? 1 / 0) : e4
      if (
        ((0, c.useEffect)(() => {
          if (q && Number.isFinite(tc)) {
            var e, t, n
            let a, i, s, l
            return (
              (e = eB),
              (t = tc),
              (n = eH),
              (a = Date.now()),
              (i = (0, em.vs)(new Date(a)) === (0, em.vs)(new Date(e)) ? Math.min(Math.max(0, t - a), 0x7fffffff) : 0),
              (l = setTimeout((s = () => n(Date.now())), i)),
              window.addEventListener("focus", s),
              () => {
                ;(clearTimeout(l), window.removeEventListener("focus", s))
              }
            )
          }
        }, [q, eB, tc]),
        (0, c.useEffect)(() => {
          ;((eM || !eg) && eR.abort(), r && !tt && (eR.discardIdleDraft(j), o(!1)))
        }, [eM, eg, tt, r, o, eR, j]),
        !tt)
      )
        return f?.(null) ?? null
      let tu = eU?.phase === "recording" && eU.paused ? "paused" : (eU?.phase ?? "idle"),
        tg = w.formatMessage(
          {
            id: "orbit.meetings.agenda.toolbarRecordingState",
            defaultMessage:
              "Meetings{recording, select, listening { \xb7 Listening to {meeting}} paused { \xb7 Listening paused} stopping { \xb7 Stopping {meeting}} other {}}{count, plural, =0 {} one { \xb7 # active invitation} other { \xb7 # active invitations}}",
          },
          {
            recording: (0, ef.R1)(eU) ? "listening" : tu,
            meeting:
              eU?.calendarSelection?.title ??
              w.formatMessage({ id: "orbit.meetings.agenda.unnamedMeeting", defaultMessage: "this meeting" }),
            count: e5.length,
          },
        )
      function tm(e, t) {
        ;(eH(Date.now()),
          e ? U(!1) : null == f && eR.discardIdleDraft(j),
          e && q && !(0, eo.FH)(eD) && eN?.({ cancelRefetch: !1 }),
          o(e, t))
      }
      let tf = () => {
          ;(null == f && U(!0), tm(!1))
        },
        th = (function (e, t, n, a, i, s) {
          function l() {
            let a = eb(e, t, n)
            return !a || a.is_paused || a.is_admin_paused ? null : a
          }
          return {
            isCurrentDot: () => null != l(),
            validateRoom: function (r, o = null) {
              let d = l()
              if (!d)
                throw new ev.GF(
                  s.formatMessage({
                    id: "orbit.meetings.agenda.changed",
                    defaultMessage: "The selected Dot or workspace has changed.",
                  }),
                )
              let c = (0, eo.yD)(e, t)
              if ("shared" === d.scope && !c)
                throw new ev.GF(
                  s.formatMessage({
                    id: "orbit.meetings.agenda.hostedUnavailable",
                    defaultMessage: "Meeting invitation status is unavailable.",
                  }),
                )
              let u = (0, ep.P)(r),
                g = c?.items.find((e) => e.meeting_resource === u),
                m = g ? (0, em.xS)(g) : null
              if (null != m)
                throw new ev.GF(
                  s.formatMessage(
                    {
                      id: "orbit.meetings.agenda.occupied",
                      defaultMessage:
                        "{dotName} {state, select, joining {is already joining} active {is already in} other {is leaving}} this meeting.",
                    },
                    { dotName: i, state: m },
                  ),
                )
              if ("shared" === d.scope && null == o) return
              let { data: f, error: h } = e.get(eo.Q_, a)
              if (o && (h || f?.stale || f?.incomplete))
                throw new ev.GF(
                  s.formatMessage({
                    id: "orbit.meetings.agenda.checkFailed",
                    defaultMessage: "Refresh your calendar to invite this Dot.",
                  }),
                )
              let p = (f?.events ?? []).filter(
                (e) =>
                  null != u &&
                  (0, em.M9)(e) === u &&
                  (null == o ||
                    (null != e.meetingUrl && (0, ep.P)(e.meetingUrl) === u && (0, em.Qc)(o, (0, em.X9)(e)))),
              )
              if (o && !p.length)
                throw new ev.GF(
                  s.formatMessage({
                    id: "orbit.meetings.agenda.locationChanged",
                    defaultMessage: "This meeting changed. Check your calendar before inviting the Dot.",
                  }),
                )
              let v = Date.now()
              if (o && !p.some((e) => (0, em.Ip)(e, v)))
                throw new ev.GF(
                  s.formatMessage({
                    id: "orbit.meetings.agenda.outside",
                    defaultMessage: "This meeting is outside its Join and Listen window",
                  }),
                )
              let x = e.get(ef.l5, { ...t, locator: { conversationId: n } })?.calendarSelection
              if (x && p.some((e) => (0, em.Qc)(x.occurrence, (0, em.X9)(e))))
                throw new ev.GF(
                  s.formatMessage({
                    id: "orbit.meetings.agenda.stopFirst",
                    defaultMessage: "Stop listening to this meeting before joining it.",
                  }),
                )
            },
            canStartLocal: function (i, s) {
              var r
              let o
              if (
                !l() &&
                !(function (e, t, n, a) {
                  if (!a || !(0, eo.jX)(e.get, t)) return null
                  let i = e.get(eh.mK)?.[t.dotId]
                  if (
                    i?.status !== "denied" ||
                    "lookup-unavailable" !== i.reason ||
                    null != e.query.getData(W.cloudAeonByThreadId$, n)
                  )
                    return null
                  let s = e.query.getData(W.jC, t.dotId) ?? a
                  return !(0, k.nI)(s, t.dotId, n) || "active" !== s.status || s.is_paused || s.is_admin_paused
                    ? null
                    : s
                })(e, t, n, s)
              )
                return !1
              let { data: d, error: c } = e.get(eo.Q_, a)
              if (!s && (c || d?.stale || d?.incomplete)) return !1
              let u = d?.events ?? [],
                g = u.find((e) => (0, em.Qc)(i.occurrence, (0, em.X9)(e)))
              if (!g) return !1
              let m = (0, eo.yD)(e, t)?.items ?? []
              return (
                (r = null != s),
                (o = Date.now()),
                ((r && o >= Date.parse(g.end)) || (0, em.Ip)(g, o)) && !(0, em.tb)(g, u, m, o)
              )
            },
          }
        })(j, eI, i, eL, ed, w)
      function tp(e) {
        let { hosted: t, meetingUrl: n, selection: i } = e
        if (t) {
          let i = (0, em.xS)(t)
          if (eD || null == i) return null
          let s = e.title || n || t.meeting_resource
          return (0, a.jsx)(
            ey,
            {
              phase: i,
              meeting: s,
              dotName: ed,
              onRequest: (e) => E({ sessionId: t.session_id, meeting: s, trigger: e }),
            },
            t.session_id,
          )
        }
        return eg && !e.local && n && i
          ? (0, a.jsx)(er.q, {
              help: e.roomOccupied ? void 0 : w.formatMessage(eP.V.joinHelp, { dotName: ed }),
              size: "actionSm",
              disabled: e0 || to || e.roomOccupied || ez.includes(n),
              title: e.roomOccupied
                ? w.formatMessage({
                    id: "orbit.meetings.agenda.roomBusy",
                    defaultMessage: "This Dot is already using this room.",
                  })
                : void 0,
              onClick: () =>
                void (async function (e, t) {
                  try {
                    let n = await (0, O.q9)(j, eR, e_, e, t, {
                      returnFocusTo: S,
                      onPresent: tf,
                      refreshSelection: async () => {
                        await j.get(eo.Q_, eL).refetch({ cancelRefetch: !1, throwOnError: !0 })
                      },
                      validate: () => th.validateRoom(e, t),
                    })
                    "submitted-without-status" === n &&
                      th.isCurrentDot() &&
                      j.get(H.Id).success(w.formatMessage(eP.V.inviteSent))
                  } catch (e) {
                    th.isCurrentDot() &&
                      j
                        .get(H.Id)
                        .danger((0, ev.d6)(w, ed, e), {
                          errorAnalytics: { toastId: "orbit.meetings.agenda.joinFailed" },
                        })
                  }
                })(n, i.occurrence),
              children: (0, a.jsx)(F.A, { id: "orbit.meetings.agenda.invite", defaultMessage: "Join" }),
            })
          : null
      }
      let tv =
          !B && (eA || 0 === e5.length)
            ? ((v = !eA),
              (x = eK),
              (b = e3),
              v
                ? "disabled"
                : x instanceof el.FetchError &&
                    404 === x.status &&
                    ("calendar_not_connected" === x.errorCode || x.message.includes("calendar_not_connected"))
                  ? "disconnected"
                  : x
                    ? b
                      ? "incomplete"
                      : "unavailable"
                    : b
                      ? b.incomplete || b.stale
                        ? "incomplete"
                        : "ready"
                      : "pending")
            : void 0,
        tx = (t, s = !1) => {
          let l = t ? (e1(t) ?? void 0) : void 0
          return (ew || eU) && (!t || l)
            ? (0, a.jsx)(eF.E, {
                presentation: t ? "row" : "island",
                finishOnly: s,
                offerInterruptedRecording: t
                  ? void 0
                  : (e) =>
                      "pending" !== tv &&
                      (s ||
                        !tr.active.some((t) => {
                          let n = e1(t)
                          return null != n && (0, em.Qc)(n.occurrence, e)
                        })),
                returnFocusTo: S,
                onPresentAgreement: tf,
                service: ex,
                dotId: e,
                dotName: ed,
                conversationId: i,
                overviewVisible: r && q,
                calendarSelection: l,
                disabled: s || eM || t?.localBlockedByRoom === !0 || (!!l && !t?.local && to),
                disabledReason: t?.localBlockedByRoom
                  ? w.formatMessage(
                      {
                        id: "orbit.meetings.agenda.localBlockedByRoom",
                        defaultMessage: "{dotName} is already joining or attending this meeting.",
                      },
                      { dotName: ed },
                    )
                  : void 0,
                isSelectionCurrent: l ? (e) => th.canStartLocal(l, "cached" === e ? n : null) : void 0,
              })
            : null
        },
        tb =
          eg &&
          (0, a.jsx)(eV, {
            state: eR,
            presentation: B ? "link" : "island",
            ...e_,
            returnFocusTo: S,
            disabled: eM,
            submitDisabled: B && !eJ,
            openEditorButtonRef: (e) => {
              e && A.current && ((A.current = !1), e.focus({ preventScroll: !0 }))
            },
            onCloseEditor: ty,
            validateUrl: th.validateRoom,
            onPresentAgreement: tf,
          })
      function ty() {
        ;((A.current = !B), j.set(eR.editor$, null))
      }
      let tj = eA && null != eK && null == td && "disconnected" !== tv,
        tw = null != eD && (eg || !!ek?.items.length),
        tM = {
          className: "relative",
          children: (0, a.jsxs)(a.Fragment, {
            children: [
              (0, a.jsx)(y.KCO, {}),
              e5.length > 0 &&
                (0, a.jsx)("span", {
                  "aria-hidden": "true",
                  className:
                    "absolute -top-1 -right-1 min-w-3.5 rounded-full bg-text px-0.5 text-center text-[10px] leading-3.5 text-surface",
                  children: e5.length,
                }),
            ],
          }),
        },
        tS = (0, a.jsx)($, {
          ...tM,
          ref: S,
          "aria-label": tg,
          "aria-pressed": r,
          ...(f && { "aria-controls": u, "aria-expanded": r }),
          onClick: f ? (e) => tm(!r, e) : void 0,
        })
      function tA(e, t = !1) {
        let n,
          o = e && tr.active.filter((e) => e.hosted).map(tp),
          d = (0, a.jsxs)(a.Fragment, {
            children: [null, (null != e || (!eE && e9)) && tx(null, null != e), e ? o : e9 && tb],
          }),
          c = e || e9 ? d : null
        return (0, a.jsxs)(a.Fragment, {
          children: [
            B && null == m
              ? (0, a.jsx)(V.l, {
                  title: (0, a.jsx)(F.A, { id: "orbit.meetings.agenda.heading", defaultMessage: "Meetings" }),
                  action:
                    e && (0, a.jsx)("div", { className: "flex flex-wrap items-center empty:hidden", children: o }),
                })
              : (0, a.jsx)(eq, { showHeading: null == m, headerActions: B ? o : c }),
            e,
            (!e || t) &&
              ((n = (0, a.jsx)(eO, {
                model: tr,
                savedScrollTopRef: I,
                notes:
                  r && q && J && !B
                    ? (0, a.jsx)(eX, {
                        now: eB,
                        onOpened: () => {
                          ;((D.current = !0), z.Gt.update(C))
                        },
                      })
                    : null,
                dotName: ed,
                showHeading: !1,
                calendarState: tv,
                calendarRetryAt: eA ? td : null,
                onConnectCalendar: t
                  ? void 0
                  : (e) =>
                      void (async function (e) {
                        tm(!1)
                        let t = () => j.get(h.chatGptAuthenticatedAccountId$) === s && j.get(h.o8) === l,
                          { didConnect: n } = await (0, P.requestMcpConnectSheet)(j, {
                            connectorId: e,
                            hostId: X.h4,
                            productSku: "CODEX",
                            oauthPresentation: "popup",
                            oauthReferrer: "dot_connector_auth",
                            payload: { requireAuth: !0 },
                            signal: new AbortController().signal,
                            beforeConnect: () => Promise.resolve(t()),
                          })
                        t() && (S.current?.focus({ preventScroll: !0 }), n && eW?.())
                      })(e),
                hostedLoading: eg && eC,
                hostedUnavailable: tw,
                failureTitle: tl?.calendar_title ?? tl?.meeting_resource ?? null,
                failureRef: (e) => {
                  e &&
                    r &&
                    q &&
                    tl &&
                    ti !== tl.session_id &&
                    (ts(tl.session_id), j.set(eY, eI, (e) => new Set(e).add(tl.session_id)))
                },
                onRefresh:
                  tj || tw
                    ? () => {
                        ;(tj && eW?.(), tw && eN?.())
                      }
                    : void 0,
                renderActions: (e) => (t ? null : (0, a.jsxs)(a.Fragment, { children: [tx(e), tp(e)] })),
              })),
              B
                ? (0, a.jsxs)(a.Fragment, {
                    children: [
                      !t && r && eg && (0, a.jsx)("div", { className: "flex px-4 py-3", children: tb }),
                      (e5.length > 0 || tw || null != tl) && n,
                    ],
                  })
                : n),
            R &&
              e7 &&
              (0, a.jsx)(ej, {
                owner: eI,
                conversationId: i,
                sessionId: R.sessionId,
                phase: e7,
                meeting: R.meeting,
                dotName: ed,
                onClose: () => E(null),
                returnFocus: () => (R.trigger.isConnected ? R.trigger : S.current)?.focus(),
              }),
          ],
        })
      }
      let tI =
          r && J
            ? (0, a.jsx)(e$, {
                accountId: s,
                userId: l,
                hostedDotName: eg ? ed : void 0,
                localRecordingAvailable: ew,
                allowSetup: eS,
                children: tA,
              })
            : tA(null),
        t_ = (e) => {
          !B && eE && (e.preventDefault(), ty())
        }
      return f
        ? f({
            isExternalControl: eZ,
            trigger: tS,
            select: () => tm(!0),
            status:
              eU?.phase === "recording" || e5.length > 0 || eU?.phase === "stopping" ? { label: tg, ...tM } : void 0,
            content: tI,
            onEscapeKeyDown: t_,
          })
        : (0, a.jsx)(ea.y, {
            isExternalControl: eZ,
            animateOnExit: !N,
            isOpen: r,
            onOpenChange: tm,
            trigger: tS,
            label: w.formatMessage({ id: "orbit.meetings.agenda.heading", defaultMessage: "Meetings" }),
            onEscapeKeyDown: t_,
            children: (0, a.jsx)(en.x.PopoverContent, {
              isPIPObstacle: !0,
              width: 340,
              children: (0, a.jsx)(en.x.Content, { scrollable: !1, children: tI }),
            }),
          })
    }
    var e3 = n("Uz94"),
      e5 = n("c4s1"),
      e6 = n("liTb"),
      e4 = n("Io1r"),
      e8 = n("PlnU"),
      e7 = n("ltyr"),
      e9 = n("tSEg"),
      te = n("vXFM"),
      tt = n("fRoJ")
    function tn() {
      let e,
        t = (0, i.c)(2),
        n = (0, d.gh)(e9.GD)
      return (
        t[0] !== n
          ? ((e = (0, a.jsx)("div", { className: "contents", ref: (e) => n.set(tt.de, e) })), (t[0] = n), (t[1] = e))
          : (e = t[1]),
        e
      )
    }
    ;(n("Biv6"), n("reLr"))
    var ta = n("rmk3")
    n("kB0c")
    var ti = n("cZ0W"),
      ts = n("xFOT"),
      tl = n("U0e9"),
      tr = n("hL0E"),
      to = n("wLjW"),
      td = n("ZNB4"),
      tc = n("SeWp"),
      tu = n("OG5x"),
      tg = n("j4fy")
    function tm(e) {
      let t,
        n,
        s,
        l,
        r,
        o,
        u = (0, i.c)(28),
        { profile: m, conversationId: f, onOpen: h } = e,
        p = (0, d.gh)(e9.GD),
        v = (0, g.A)(),
        x = (0, c.useRef)(null),
        [b, j] = (0, c.useState)(null),
        [w, M] = (0, c.useState)(!1)
      u[0] !== m ? ((t = (0, k.QU)(m)), (u[0] = m), (u[1] = t)) : (t = u[1])
      let S = t,
        A = null != (0, d.Ul)(void 0),
        I = !S && "active" === m.status && m.active_root_thread_id === f
      u[2] !== I || u[3] !== f || u[4] !== m || u[5] !== S || u[6] !== p
        ? ((n = async (e) => {
            let t = (0, L.Y)(),
              n = p.get(ts.J),
              a = (0, tu.b4)(p, m.id),
              i = [],
              s = !S && p.get(tr.vL)
            if (
              (n
                ? i.push({
                    id: (0, ts.y)(n, m) ? "dot-browser-windows" : "dot-browser",
                    message: p.get(tr.jh)
                      ? (0, eM.zR)({ id: "dotHub.closeBrowser", defaultMessage: "Close {name}\u2019s browser" })
                      : (0, eM.zR)({ id: "dotHub.openBrowser", defaultMessage: "Open {name}\u2019s browser" }),
                    messageValues: { name: m.display_name },
                    icon: y.b1_,
                    enabled: s,
                    selectAfterClose: !0,
                    onSelect: () => (0, tr.xh)(p),
                  })
                : a.push({
                    id: "dot-computer",
                    message: (0, eM.zR)({ id: "restricted.aeon.computer.toggle", defaultMessage: "Computer" }),
                    icon: y.Som,
                    enabled: s,
                    selectAfterClose: !0,
                    onSelect: () => (0, tr.tJ)(p),
                  }),
              !S)
            ) {
              "shared" === m.scope &&
                i.push({
                  id: "dot-appearance",
                  message: (0, eM.zR)({ id: "dotHub.actions.editAppearance", defaultMessage: "Edit appearance" }),
                  icon: y.Npl,
                  selectAfterClose: !0,
                  onSelect: () => j("appearance"),
                })
              let e = await (0, ti.$J)(p, f, t)
              null != e && i.push(e)
              let n = [
                null,
                "shared" !== m.scope ? (0, tg.L)(p, f) : null,
                "shared" !== m.scope || (0, k.bH)(m) ? (0, tc.b)(p, f, t, x.current) : null,
              ].filter(tf)
              n.length > 0 &&
                i.push({
                  id: "dot-advanced",
                  message: (0, eM.zR)({ id: "multiDotSidebar.hub.actions.advanced", defaultMessage: "Advanced" }),
                  icon: y.dqq,
                  submenu: n,
                })
            }
            if (
              (a.length > 0 && i.length > 0 && a.push({ id: "dot-management-separator", type: "separator" }),
              a.push(...i),
              null != e && a.push(e),
              "shared" === m.scope && p.get(k.Te))
            ) {
              let e = await (0, td.xx)(p, m)
              null != e && (a.length > 0 && a.push({ id: "dot-leave-separator", type: "separator" }), a.push(e))
            }
            return a
          }),
          (u[2] = I),
          (u[3] = f),
          (u[4] = m),
          (u[5] = S),
          (u[6] = p),
          (u[7] = n))
        : (n = u[7])
      let _ = n
      return (
        u[8] !== f || u[9] !== _ || u[10] !== v || u[11] !== w || u[12] !== h || u[13] !== m
          ? ((s = (0, a.jsx)(to.t, {
              children: (e) =>
                (0, a.jsx)(ta.t, {
                  trigger: "click",
                  align: "end",
                  contentWidth: "menu",
                  getItems: () => _(e),
                  open: w,
                  renderItem: (e) =>
                    "dot-browser-windows" === e.id && e.enabled && e.message
                      ? (0, a.jsx)(tl.w, {
                          conversationId: f,
                          dot: m,
                          submenu: {
                            label: (0, a.jsx)(F.A, { ...e.message, values: e.messageValues }),
                            close: () => M(!1),
                          },
                        })
                      : void 0,
                  onOpenChange: (e) => {
                    ;(M(e), e && h?.())
                  },
                  children: (0, a.jsx)($, {
                    ref: x,
                    "aria-label": v.formatMessage({ id: "dotHub.actions.more", defaultMessage: "More" }),
                    children: (0, a.jsx)(y.l0Y, {}),
                  }),
                }),
            })),
            (u[8] = f),
            (u[9] = _),
            (u[10] = v),
            (u[11] = w),
            (u[12] = h),
            (u[13] = m),
            (u[14] = s))
          : (s = u[14]),
        u[15] !== I || u[16] !== f || u[17] !== A || u[18] !== b || u[19] !== m.id
          ? ((l = !1), (u[15] = I), (u[16] = f), (u[17] = A), (u[18] = b), (u[19] = m.id), (u[20] = l))
          : (l = u[20]),
        u[21] !== b || u[22] !== m
          ? ((r =
              "shared" === m.scope &&
              "appearance" === b &&
              (0, a.jsx)(U.DotCustomizePage, {
                profile: m,
                initialSection: "appearance",
                onClose: (e) => {
                  ;(j(null), e?.())
                },
                returnFocus: () => x.current?.focus({ preventScroll: !0 }),
              })),
            (u[21] = b),
            (u[22] = m),
            (u[23] = r))
          : (r = u[23]),
        u[24] !== s || u[25] !== l || u[26] !== r
          ? ((o = (0, a.jsxs)(a.Fragment, { children: [s, l, r] })), (u[24] = s), (u[25] = l), (u[26] = r), (u[27] = o))
          : (o = u[27]),
        o
      )
    }
    function tf(e) {
      return null != e
    }
    n("QEW4")
    var th = n("vykC")
    let tp = ["activity", "meetings", "customize"],
      tv = ["meetings", "activity", "customize"],
      tx = { meetings: 340, activity: 340, customize: void 0 },
      tb = (0, d.T1)(e9.GD, (e) => ({ current: 0 }))
    function ty(e) {
      let t,
        n = (0, i.c)(2),
        { active: s, preload: l, children: r } = e,
        [o, d] = (0, c.useState)(s)
      s && !o && d(!0)
      let u = (s || o || l) && r
      return (
        n[0] !== u
          ? ((t = (0, a.jsx)("div", { className: th.A.content, children: u })), (n[0] = u), (n[1] = t))
          : (t = n[1]),
        t
      )
    }
    function tj(e) {
      let t,
        n,
        s,
        l,
        o,
        d,
        u,
        g,
        m = (0, i.c)(23),
        { active: f, availableTabs: h, focusActivePageRef: p, children: v } = e,
        x = (0, c.useRef)(null),
        b = (0, r.tF)()
      ;(m[0] !== b
        ? ((t = () => {
            let e = x.current
            b && e && !e.contains(e.ownerDocument.activeElement) && e.focus({ preventScroll: !0 })
          }),
          (n = [b]),
          (m[0] = b),
          (m[1] = t),
          (m[2] = n))
        : ((t = m[1]), (n = m[2])),
        (0, c.useLayoutEffect)(t, n),
        m[3] !== f || m[4] !== h || m[5] !== b
          ? ((s = b && "activity" === f && !h.includes("customize")), (m[3] = f), (m[4] = h), (m[5] = b), (m[6] = s))
          : (s = m[6]))
      let y = s
      return (
        m[7] !== p || m[8] !== y
          ? ((l = () => {
              let e = x.current?.ownerDocument
              ;(p.current || (y && e?.activeElement === e?.body)) &&
                ((p.current = !1), x.current?.focus({ preventScroll: !0 }))
            }),
            (m[7] = p),
            (m[8] = y),
            (m[9] = l))
          : (l = m[9]),
        m[10] !== f || m[11] !== p || m[12] !== y
          ? ((o = [f, p, y]), (m[10] = f), (m[11] = p), (m[12] = y), (m[13] = o))
          : (o = m[13]),
        (0, c.useLayoutEffect)(l, o),
        m[14] !== f ? ((d = null == f && (0, a.jsx)(q.k, {})), (m[14] = f), (m[15] = d)) : (d = m[15]),
        m[16] !== f || m[17] !== h || m[18] !== v
          ? ((u = h.map((e) =>
              (0, a.jsx)(
                "div",
                {
                  "data-tab": e,
                  "aria-hidden": f !== e,
                  inert: f !== e,
                  "data-position": null == f ? void 0 : Math.sign(h.indexOf(e) - h.indexOf(f)),
                  className: th.A.page,
                  children: (0, a.jsx)(ty, { active: e === f, preload: "customize" === e, children: v[e] }),
                },
                e,
              ),
            )),
            (m[16] = f),
            (m[17] = h),
            (m[18] = v),
            (m[19] = u))
          : (u = m[19]),
        m[20] !== d || m[21] !== u
          ? ((g = (0, a.jsxs)("div", { ref: x, tabIndex: -1, className: th.A.pages, children: [d, u] })),
            (m[20] = d),
            (m[21] = u),
            (m[22] = g))
          : (g = m[22]),
        g
      )
    }
    function tw(e) {
      let t,
        n,
        r,
        q,
        O,
        z,
        F,
        T,
        P,
        B,
        H,
        L,
        G,
        K,
        W,
        Q,
        V,
        X,
        Y,
        Z,
        ee,
        ei,
        es,
        el,
        er,
        eo,
        ed,
        ec,
        eu,
        eg,
        em,
        ef,
        eh,
        ep,
        ev,
        ex,
        eb,
        ey,
        ej = (0, i.c)(249),
        {
          profile: ew,
          conversationId: eM,
          open: eS,
          onOpenChange: eA,
          panelId: eI,
          opener: e_,
          onOpenerChange: ek,
          inlineContainer: eD,
          unified: eC,
          dockedIdentity: eN,
          shareAction: eU,
          leadingActions: eR,
          sendChatText: eE,
          measureOpenToCall: eq,
        } = e,
        eO = void 0 !== eC && eC,
        ez = (0, d.gh)(e9.GD),
        eF = (0, g.A)(),
        eT = (0, m.zy)(),
        eP = (0, c.useRef)(null),
        eB = (0, c.useRef)(null),
        eH = (0, c.useRef)(null),
        eL = (0, c.useRef)(null),
        [eG, eK] = (0, c.useState)(null),
        [eW, eQ] = (0, c.useState)(null),
        eJ = (0, c.useRef)(!1),
        [e$, eV] = (0, c.useState)(null),
        eX = (0, d.Ul)(h.chatGptAuthenticatedAccountId$),
        eY = (0, d.Ul)(h.chatGptAuthenticatedUserId$),
        eZ = (0, d._U)(et.JW, "2075425405"),
        e1 = (0, d.Ul)(I.Xr) && null != eX && null != eY
      ej[0] !== ew ? ((t = (0, k.QU)(ew)), (ej[0] = ew), (ej[1] = t)) : (t = ej[1])
      let e2 = t
      ej[2] !== eX || ej[3] !== ew || ej[4] !== eZ || ej[5] !== eY
        ? ((n = eZ && "shared" === ew.scope && (0, k.bH)(ew) && null != eX && null != eY),
          (ej[2] = eX),
          (ej[3] = ew),
          (ej[4] = eZ),
          (ej[5] = eY),
          (ej[6] = n))
        : (n = ej[6])
      let tt = n,
        ta = (0, d._U)(tt ? et.JW : null, "3667147743"),
        ti = tt && !0 === ta,
        ts = (0, d.Ul)(ti ? p.EE : null)
      if (ej[7] !== eX || ej[8] !== eM || ej[9] !== ts || ej[10] !== ew.id || ej[11] !== eY) {
        let e = [ew.id, eX, eY]
        ;((r = JSON.stringify([...e, ts])),
          (q = JSON.stringify([...e, eM])),
          (ej[7] = eX),
          (ej[8] = eM),
          (ej[9] = ts),
          (ej[10] = ew.id),
          (ej[11] = eY),
          (ej[12] = r),
          (ej[13] = q))
      } else ((r = ej[12]), (q = ej[13]))
      let tl = q,
        tr = eW?.owner === r ? eW.page : null,
        to = (0, d._U)(ti && "slack" === tr ? et.JW : null, "3442268269"),
        td = e1 && e2,
        tc = (0, d.Ul)(!!eO && f.SZ),
        tu = eO && null != eD,
        tg = eS && tu,
        [tf, th] = (0, c.useState)(null),
        [ty, tw] = (0, c.useState)(null),
        tS = td ? "activity" : "customize",
        tA = "meetings" === ty || (e1 && !td) ? ty : tS,
        tI = eS && "activity" === tA,
        t_ = eO ? 340 : tx[tA ?? "customize"],
        tk = "shared" === ew.scope && !e2,
        tD = eS && e1 && !td && null == ty
      ej[14] !== ew.id ? ((O = { tboId: ew.id }), (ej[14] = ew.id), (ej[15] = O)) : (O = ej[15])
      let tC = (0, d._U)(tD || (e1 && tk) ? I.xF : null, O),
        tN = (tC?.data?.length ?? 0) > 0 || tC?.hasNextPage === !0,
        tU = e1 && (!tk || tN || tC?.isError),
        tR = (0, d._U)(tD && !tk && tC?.data?.length === 0 ? _.L : null, eM)
      tD &&
        (tC?.isError || tN
          ? tw("activity")
          : tk && tC?.data != null
            ? tw("customize")
            : tR && !tR.isLoading && tw(tR.items?.length || tR.error ? "activity" : "customize"))
      let [tE] = (0, c.useState)(tM)
      ej[16] !== tE || ej[17] !== eA || ej[18] !== ez || ej[19] !== ty
        ? ((z = (e) => {
            ;(e || "meetings" !== ty || tE.discardIdleDraft(ez), eA(e))
          }),
          (ej[16] = tE),
          (ej[17] = eA),
          (ej[18] = ez),
          (ej[19] = ty),
          (ej[20] = z))
        : (z = ej[20])
      let tq = z,
        [tO, tz] = (0, c.useState)(null),
        tF = (0, d.uO)(tb, tl),
        [tT, tP] = (0, c.useState)(eS)
      tT !== eS && (tP(eS), eS || (tw(null), tz(null), eK(null)))
      let tB = (0, d.Ul)(!!(eZ && "shared" === ew.scope && !e2 && (0, k.bH)(ew)) && e4.Ju)
      ej[21] !== eX || ej[22] !== tB || ej[23] !== eT.state || ej[24] !== ew.id || ej[25] !== eY
        ? ((F = tB && (0, E.S1)(eT.state, ew.id, eX, eY)),
          (ej[21] = eX),
          (ej[22] = tB),
          (ej[23] = eT.state),
          (ej[24] = ew.id),
          (ej[25] = eY),
          (ej[26] = F))
        : (F = ej[26])
      let tH = F
      ej[27] !== eX || ej[28] !== tB || ej[29] !== eT || ej[30] !== ew || ej[31] !== eZ || ej[32] !== eY
        ? ((T = tB || (eZ && (0, k.tw)(ew)) ? (0, E.H_)(eT, ew.id, eX, eY) : null),
          (ej[27] = eX),
          (ej[28] = tB),
          (ej[29] = eT),
          (ej[30] = ew),
          (ej[31] = eZ),
          (ej[32] = eY),
          (ej[33] = T))
        : (T = ej[33])
      let tL = T
      ej[34] !== eX || ej[35] !== tB || ej[36] !== eT.state || ej[37] !== ew.id || ej[38] !== eY
        ? ((P = tB ? (0, e8.Dr)(eT.state, ew.id, eX, eY) : null),
          (ej[34] = eX),
          (ej[35] = tB),
          (ej[36] = eT.state),
          (ej[37] = ew.id),
          (ej[38] = eY),
          (ej[39] = P))
        : (P = ej[39])
      let tG = P,
        tK = new URLSearchParams(eT.search),
        tW = "customize" === tK.get("view"),
        tQ = (0, d.Ul)(!!tW && eT.state?.dotSettingsOffer == null && R.x8) ? (0, R.IY)(tK) : null,
        tJ = null != tQ && "shared" === ew.scope,
        t$ = (0, d._U)(!!tJ && te.Jm, ew.id),
        tV = null == tQ || (null == tQ.section && !ew.isSafetyFlagged && (!tJ || t$)),
        tX = !td && (tH || null != tL || null != tG || (tV && tW)),
        tY = tX ? eT.key : null,
        [tZ, t0] = (0, c.useState)(null)
      ;(tY !== tZ && (t0(tY), tX && (tw("customize"), eQ(null))),
        ej[40] !== tX || ej[41] !== eA
          ? ((B = () => {
              tX && eA(!0)
            }),
            (ej[40] = tX),
            (ej[41] = eA),
            (ej[42] = B))
          : (B = ej[42]),
        ej[43] !== tX || ej[44] !== eT.key || ej[45] !== eA
          ? ((H = [tX, eT.key, eA]), (ej[43] = tX), (ej[44] = eT.key), (ej[45] = eA), (ej[46] = H))
          : (H = ej[46]),
        (0, c.useLayoutEffect)(B, H),
        ej[47] !== eX ||
        ej[48] !== e1 ||
        ej[49] !== td ||
        ej[50] !== r ||
        ej[51] !== ti ||
        ej[52] !== tq ||
        ej[53] !== eM ||
        ej[54] !== tI ||
        ej[55] !== tE ||
        ej[56] !== eA ||
        ej[57] !== ek ||
        ej[58] !== eS ||
        ej[59] !== e_.current ||
        ej[60] !== eI ||
        ej[61] !== t_ ||
        ej[62] !== ew.id ||
        ej[63] !== ez ||
        ej[64] !== ty ||
        ej[65] !== eZ ||
        ej[66] !== eY
          ? ((L = () => {
              if (!e1 || !eX || !eY) return
              let e = {
                tboId: ew.id,
                panelId: eS ? eI : void 0,
                activityOpen: tI,
                floatingPanelWidth: eS ? t_ : void 0,
                close: (e) => {
                  ;((void 0 === e || e) && e_.current?.isConnected && e_.current.focus({ preventScroll: !0 }),
                    ek(null),
                    tq(!1))
                },
                accountId: eX,
                userId: eY,
                customize:
                  eZ && !td
                    ? {
                        conversationId: eM,
                        canManageAutomations: ti,
                        open: (e, t) => {
                          ;("meetings" === ty && tE.discardIdleDraft(ez),
                            ek(e),
                            (eJ.current = eS && "customize" !== ty),
                            eQ(t ? { owner: r, page: { automationId: t } } : null),
                            tw("customize"),
                            eA(!0))
                        },
                      }
                    : void 0,
                openTopic: (e, t) => {
                  ;("meetings" === ty && tE.discardIdleDraft(ez),
                    ek(t ?? null),
                    (eJ.current = eS && !tI),
                    tz(e),
                    tw("activity"),
                    eA(!0),
                    null != e && (0, w.nk)(ez, "topicSelected"))
                },
              }
              return (
                ez.set(M.jv, e),
                () => {
                  ez.get(M.jv) === e && ez.set(M.jv, null)
                }
              )
            }),
            (ej[47] = eX),
            (ej[48] = e1),
            (ej[49] = td),
            (ej[50] = r),
            (ej[51] = ti),
            (ej[52] = tq),
            (ej[53] = eM),
            (ej[54] = tI),
            (ej[55] = tE),
            (ej[56] = eA),
            (ej[57] = ek),
            (ej[58] = eS),
            (ej[59] = e_.current),
            (ej[60] = eI),
            (ej[61] = t_),
            (ej[62] = ew.id),
            (ej[63] = ez),
            (ej[64] = ty),
            (ej[65] = eZ),
            (ej[66] = eY),
            (ej[67] = L))
          : (L = ej[67]),
        ej[68] !== eX ||
        ej[69] !== e1 ||
        ej[70] !== td ||
        ej[71] !== r ||
        ej[72] !== ti ||
        ej[73] !== tq ||
        ej[74] !== eM ||
        ej[75] !== tI ||
        ej[76] !== tE ||
        ej[77] !== eA ||
        ej[78] !== ek ||
        ej[79] !== eS ||
        ej[80] !== e_ ||
        ej[81] !== eI ||
        ej[82] !== t_ ||
        ej[83] !== ew.id ||
        ej[84] !== ez ||
        ej[85] !== ty ||
        ej[86] !== eZ ||
        ej[87] !== eY
          ? ((G = [ez, eX, eY, ew.id, eM, e1, td, r, ti, eZ, tI, t_, eS, eI, tq, tE, ek, eA, e_, ty]),
            (ej[68] = eX),
            (ej[69] = e1),
            (ej[70] = td),
            (ej[71] = r),
            (ej[72] = ti),
            (ej[73] = tq),
            (ej[74] = eM),
            (ej[75] = tI),
            (ej[76] = tE),
            (ej[77] = eA),
            (ej[78] = ek),
            (ej[79] = eS),
            (ej[80] = e_),
            (ej[81] = eI),
            (ej[82] = t_),
            (ej[83] = ew.id),
            (ej[84] = ez),
            (ej[85] = ty),
            (ej[86] = eZ),
            (ej[87] = eY),
            (ej[88] = G))
          : (G = ej[88]),
        (0, c.useLayoutEffect)(L, G))
      let t1 = (0, e6.ao)(eT.pathname) === ew.id ? ew.id : null,
        t2 = tK.get(A.u)
      ej[89] !== t1 || ej[90] !== t2
        ? ((K = { tboId: t1, automationId: t2 }), (ej[89] = t1), (ej[90] = t2), (ej[91] = K))
        : (K = ej[91])
      let { data: t3 } = (0, s.S2)(A.b, K),
        t5 = eT.state?.teamActivityTopic,
        t6 = t5?.dotId === ew.id && "shared" === ew.scope ? t5.id : t3?.id,
        t4 = (0, c.useRef)(null)
      ;(ej[92] !== t6 || ej[93] !== eT.key || ej[94] !== eS || ej[95] !== ew.id || ej[96] !== ez
        ? ((W = () => {
            t4.current !== eT.key &&
              (eS || t6) &&
              ((t4.current = eT.key), t6 && (0, M.GR)(ez, { tboId: ew.id, topicId: t6 }))
          }),
          (Q = [eT.key, eS, ew.id, t6, ez]),
          (ej[92] = t6),
          (ej[93] = eT.key),
          (ej[94] = eS),
          (ej[95] = ew.id),
          (ej[96] = ez),
          (ej[97] = W),
          (ej[98] = Q))
        : ((W = ej[97]), (Q = ej[98])),
        (0, c.useLayoutEffect)(W, Q))
      let t8 = "object" == typeof tr ? tr?.automationId : void 0,
        t7 = (0, d._U)(t8 && eS && ti ? _.J : null, ew.id, { enabled: !1 })?.data?.find((e) => {
          let { automation: t } = e
          return t.id === t8
        })
      ;(!eW || (null != tr && eS && "customize" === tA && ti && (null == t8 || t7)) || eQ(null),
        ej[99] !== t8
          ? ((V = function () {
              ;(eQ(null),
                requestAnimationFrame(() => {
                  let e = eL.current,
                    t =
                      t8 &&
                      Array.from(e?.closest("section")?.querySelectorAll("button[data-automation-id]") ?? []).find(
                        (e) => e.dataset.automationId === t8,
                      )
                  ;(t || e)?.focus({ preventScroll: !0 })
                }))
            }),
            (ej[99] = t8),
            (ej[100] = V))
          : (V = ej[100]))
      let t9 = V
      ej[101] !== eF
        ? ((X = function (e) {
            switch (e) {
              case "activity":
                return eF.formatMessage({ id: "dotHub.activity", defaultMessage: "Activity" })
              case "customize":
                return eF.formatMessage({ id: "multiDotSidebar.hub.actions.customize", defaultMessage: "Customize" })
              case "meetings":
                return eF.formatMessage({ id: "orbit.meetings.agenda.heading", defaultMessage: "Meetings" })
            }
          }),
          (ej[101] = eF),
          (ej[102] = X))
        : (X = ej[102])
      let ne = X
      ej[103] !== tq || ej[104] !== ek
        ? ((Y = function () {
            ;(ek(null), tq(!1))
          }),
          (ej[103] = tq),
          (ej[104] = ek),
          (ej[105] = Y))
        : (Y = ej[105])
      let nt = Y
      ej[106] !== tq || ej[107] !== tE || ej[108] !== ez || ej[109] !== ty
        ? ((Z = function (e) {
            ;("meetings" === ty && "meetings" !== e && tE.discardIdleDraft(ez), tw(e), tq(!0))
          }),
          (ej[106] = tq),
          (ej[107] = tE),
          (ej[108] = ez),
          (ej[109] = ty),
          (ej[110] = Z))
        : (Z = ej[110])
      let nn = Z
      ej[111] !== tA || ej[112] !== tq || ej[113] !== ek || ej[114] !== eS || ej[115] !== nn || ej[116] !== ez
        ? ((ee = function (e, t) {
            let n = !(eS && tA === e)
            ;(ek(t.currentTarget),
              (eJ.current = eS && n && 0 === t.detail),
              n ? (nn(e), "activity" === e && (0, w.wV)(ez, "toolbar")) : tq(!1))
          }),
          (ej[111] = tA),
          (ej[112] = tq),
          (ej[113] = ek),
          (ej[114] = eS),
          (ej[115] = nn),
          (ej[116] = ez),
          (ej[117] = ee))
        : (ee = ej[117])
      let na = ee
      ej[118] !== tA ||
      ej[119] !== e1 ||
      ej[120] !== eD ||
      ej[121] !== eF ||
      ej[122] !== eS ||
      ej[123] !== eI ||
      ej[124] !== tS ||
      ej[125] !== ne ||
      ej[126] !== na
        ? ((ei = function (e) {
            let t = eS && tA === e,
              n = e === tS,
              i = t ? "open" : "closed"
            return (0, a.jsx)($, {
              ref: "activity" === e ? eP : eB,
              onClick: (t) => na(e, t),
              "data-thread-summary-panel-toggle": n || void 0,
              "data-state": n ? i : void 0,
              "aria-controls": eS ? eI : void 0,
              "aria-haspopup": null == eD ? "dialog" : void 0,
              "aria-pressed": t,
              "aria-expanded": t,
              "aria-label": e1
                ? ne(e)
                : eF.formatMessage(
                    { id: "dotHub.toggle", defaultMessage: "{open, select, true {Close} other {Open}} dot panel" },
                    { open: t },
                  ),
              children: "activity" === e ? (0, a.jsx)(b.I, { asset: l.Y }) : (0, a.jsx)(y.YWV, {}),
            })
          }),
          (ej[118] = tA),
          (ej[119] = e1),
          (ej[120] = eD),
          (ej[121] = eF),
          (ej[122] = eS),
          (ej[123] = eI),
          (ej[124] = tS),
          (ej[125] = ne),
          (ej[126] = na),
          (ej[127] = ei))
        : (ei = ej[127])
      let ni = ei
      ej[128] !== eX || ej[129] !== ts || ej[130] !== ez || ej[131] !== eY
        ? ((es = function () {
            return (
              ez.get(h.chatGptAuthenticatedAccountId$) === eX &&
              ez.get(h.chatGptAuthenticatedUserId$) === eY &&
              ez.get(p.EE) === ts
            )
          }),
          (ej[128] = eX),
          (ej[129] = ts),
          (ej[130] = ez),
          (ej[131] = eY),
          (ej[132] = es))
        : (es = ej[132])
      let ns = es
      ej[133] !== nt || ej[134] !== ns || ej[135] !== eF || ej[136] !== eE
        ? ((el = function (e, t) {
            return (
              !!ns() &&
              null != eE &&
              !!eE(
                eF.formatMessage(
                  {
                    id: "dotIsland.automationEditor.slackSetupRequest",
                    defaultMessage: "Set up a Slack monitor for channel {channelId}.\n{instructions}",
                  },
                  { channelId: e, instructions: t },
                ),
              ) &&
              (nt(), (0, x.RL)(), !0)
            )
          }),
          (ej[133] = nt),
          (ej[134] = ns),
          (ej[135] = eF),
          (ej[136] = eE),
          (ej[137] = el))
        : (el = ej[137])
      let nl = el
      ej[138] !== eX ||
      ej[139] !== tA ||
      ej[140] !== r ||
      ej[141] !== t9 ||
      ej[142] !== ti ||
      ej[143] !== tq ||
      ej[144] !== eM ||
      ej[145] !== ns ||
      ej[146] !== eS ||
      ej[147] !== e_.current ||
      ej[148] !== tr ||
      ej[149] !== ew ||
      ej[150] !== nl ||
      ej[151] !== ez ||
      ej[152] !== t7 ||
      ej[153] !== eG ||
      ej[154] !== to ||
      ej[155] !== tH ||
      ej[156] !== tL ||
      ej[157] !== tG ||
      ej[158] !== eZ ||
      ej[159] !== eY
        ? ((er = function (e) {
            return eZ
              ? ti && "string" == typeof tr
                ? (0, a.jsx)(D.o, {
                    kind: tr,
                    queueSlackSetup: !0 === to ? nl : void 0,
                    onSave: async (e) => {
                      ;(await (0, C.Yr)(ew.id, e, { accountId: eX, userId: eY }),
                        ns() && ez.query.invalidate(_.J, ew.id))
                    },
                    onBack: t9,
                  })
                : ti && t7
                  ? (0, a.jsx)(
                      D.H,
                      {
                        item: t7,
                        onBack: t9,
                        onDelete: async () => {
                          if (!ns()) throw new DOMException("Account changed", "AbortError")
                          let e = t7.automation.id,
                            t = ez.query.snapshot(_.J, ew.id)
                          ;(await (0, C.aF)(ew.id, e, { accountId: eX, userId: eY }),
                            await t.cancel(),
                            ns() && t9(),
                            t.setData((t) =>
                              t?.filter((t) => {
                                let { automation: n } = t
                                return n.id !== e
                              }),
                            ),
                            t.invalidate(),
                            (0, v.Rp)(ez, eX))
                        },
                        onSave: async (e, t) => {
                          let n = await (0, C.OA)(ew.id, t, e, { accountId: eX, userId: eY })
                          ns() &&
                            (ez.query.setData(_.J, ew.id, (e) =>
                              e?.map((e) => (e.automation.id === n.id ? { ...e, automation: n } : e)),
                            ),
                            ez.query.invalidate(_.J, ew.id))
                        },
                      },
                      JSON.stringify([eX, eY, t7.automation.id]),
                    )
                  : (0, a.jsx)(N.CustomizeMenu, {
                      SettingsPage: U.DotCustomizePage,
                      showHeading: e,
                      profile: ew,
                      isVisible: eS && "customize" === tA,
                      slackRequested: tH,
                      slackReturn: tL,
                      teamsReturn: tG,
                      automations:
                        "customize" === tA && ti
                          ? {
                              addButtonRef: eL,
                              showPaused: eG === r,
                              onShowPausedChange: (e) => eK(e ? r : null),
                              onAdd: (e) => eQ({ owner: r, page: e }),
                              onSelect: (e) => {
                                eQ({ owner: r, page: { automationId: e.automation.id } })
                              },
                            }
                          : void 0,
                    })
              : (0, a.jsx)(e3.o, {
                  embedded: !0,
                  conversationId: eM,
                  isHidden: !eS || "customize" !== tA,
                  onClose: (e) => {
                    ;(tq(!1), e && e_.current?.focus({ preventScroll: !0 }))
                  },
                })
          }),
          (ej[138] = eX),
          (ej[139] = tA),
          (ej[140] = r),
          (ej[141] = t9),
          (ej[142] = ti),
          (ej[143] = tq),
          (ej[144] = eM),
          (ej[145] = ns),
          (ej[146] = eS),
          (ej[147] = e_.current),
          (ej[148] = tr),
          (ej[149] = ew),
          (ej[150] = nl),
          (ej[151] = ez),
          (ej[152] = t7),
          (ej[153] = eG),
          (ej[154] = to),
          (ej[155] = tH),
          (ej[156] = tL),
          (ej[157] = tG),
          (ej[158] = eZ),
          (ej[159] = eY),
          (ej[160] = er))
        : (er = ej[160])
      let nr = er
      ej[161] !== tA || ej[162] !== nn || ej[163] !== ne || ej[164] !== eO
        ? ((eo = function (e, t, n) {
            return !eO || t.length < 2
              ? null
              : (0, a.jsx)("div", {
                  className: "flex shrink-0 justify-center px-2 pt-5",
                  children: (0, a.jsx)(j.T, {
                    ariaLabel: n,
                    variant: "tabs",
                    selectedId: tA,
                    options: t.map((t) => ({
                      id: t,
                      label: ne(t),
                      ariaLabel: "meetings" === t ? e?.status?.label : void 0,
                    })),
                    onSelect: (t) => {
                      t !== tA && ("meetings" === t ? e?.select() : nn(t))
                    },
                  }),
                })
          }),
          (ej[161] = tA),
          (ej[162] = nn),
          (ej[163] = ne),
          (ej[164] = eO),
          (ej[165] = eo))
        : (eo = ej[165])
      let no = eo
      ej[166] !== tA ||
      ej[167] !== tF ||
      ej[168] !== eW ||
      ej[169] !== t9 ||
      ej[170] !== tq ||
      ej[171] !== e$ ||
      ej[172] !== eM ||
      ej[173] !== tu ||
      ej[174] !== eN ||
      ej[175] !== tf ||
      ej[176] !== eD ||
      ej[177] !== ek ||
      ej[178] !== eS ||
      ej[179] !== e_.current ||
      ej[180] !== eI ||
      ej[181] !== t_ ||
      ej[182] !== ew.id ||
      ej[183] !== nr ||
      ej[184] !== no ||
      ej[185] !== t3 ||
      ej[186] !== ez ||
      ej[187] !== tO
        ? ((ed = function (e, t, n) {
            let i = null != eD,
              s = () => {
                let e = e_.current ?? eH.current
                return e && (!e.isConnected || e.matches(":disabled")) ? (eH.current ?? eP.current ?? eB.current) : e
              },
              l = (t) => {
                t.defaultPrevented ||
                  t.isComposing ||
                  (eW
                    ? (t.preventDefault(), t9())
                    : "meetings" === tA
                      ? e?.onEscapeKeyDown(t)
                      : "activity" === tA && null != tO && (t.preventDefault(), tz(null)),
                  t.defaultPrevented || (t.preventDefault(), tq(!1), s()?.focus({ preventScroll: !0 })))
              },
              r = no(e, t, n),
              d = (0, a.jsxs)(en.x.Content, {
                scrollable: !1,
                className: tu ? "h-full" : void 0,
                id: i ? eI : void 0,
                role: i ? "region" : void 0,
                "aria-label": i ? n : void 0,
                onKeyDown: i
                  ? (e) => {
                      "Escape" === e.key &&
                        !e.defaultPrevented &&
                        !e.nativeEvent.isComposing &&
                        e.target instanceof Node &&
                        (e.currentTarget.contains(e.target) || tf?.contains(e.target)) &&
                        l(e.nativeEvent)
                    }
                  : void 0,
                children: [
                  tu && (0, a.jsx)("div", { className: "shrink-0", children: eN }),
                  r,
                  (0, a.jsx)(tj, {
                    active: tA,
                    availableTabs: t,
                    focusActivePageRef: eJ,
                    children: {
                      activity: (0, a.jsx)(S.ActivityPanelContent, {
                        isActiveSidebar: eS && "activity" === tA,
                        filterSlot: tu || null != r ? tf : void 0,
                        inlineContainer: eD,
                        tboId: ew.id,
                        conversationId: eM,
                        selectedTopicId: tO,
                        initialTopic: t3 ?? void 0,
                        onSelectTopic: tz,
                        onEngagement: (e) => (0, w.nk)(ez, e),
                        savedScrollTopRef: tF,
                        onClose: () => {
                          ;(ek(null), tq(!1))
                        },
                      }),
                      customize: nr(null == r),
                      meetings: e?.content ?? null,
                    },
                  }),
                ],
              })
            if (null != eD) {
              let e =
                eS &&
                (0, a.jsx)(en.x.Root, {
                  animateOnMount: !0,
                  placement: tu ? "docked" : "floating",
                  fillHeight: tu,
                  extendIntoHeader: tu,
                  shouldShow: !0,
                  shouldHideInlineImmediately: !1,
                  width: t_,
                  children: d,
                })
              return (0, u.createPortal)(tu ? e : (0, a.jsx)(o.N, { children: e }), eD)
            }
            return (0, a.jsx)(ea.y, {
              isExternalControl: (t) =>
                "meetings" === tA
                  ? (e?.isExternalControl(t) ?? !1)
                  : "activity" === tA && null != tO && (0, e5.g)(t, tO),
              externalControls: { anchor: e$, getReturnFocus: s },
              id: eI,
              label: n,
              isOpen: eS,
              onEscapeKeyDown: l,
              onOpenChange: tq,
              children: (0, a.jsx)(en.x.PopoverContent, { isPIPObstacle: !0, width: t_, children: d }),
            })
          }),
          (ej[166] = tA),
          (ej[167] = tF),
          (ej[168] = eW),
          (ej[169] = t9),
          (ej[170] = tq),
          (ej[171] = e$),
          (ej[172] = eM),
          (ej[173] = tu),
          (ej[174] = eN),
          (ej[175] = tf),
          (ej[176] = eD),
          (ej[177] = ek),
          (ej[178] = eS),
          (ej[179] = e_.current),
          (ej[180] = eI),
          (ej[181] = t_),
          (ej[182] = ew.id),
          (ej[183] = nr),
          (ej[184] = no),
          (ej[185] = t3),
          (ej[186] = ez),
          (ej[187] = tO),
          (ej[188] = ed))
        : (ed = ej[188])
      let nd = ed
      ej[189] !== td ||
      ej[190] !== tq ||
      ej[191] !== eD ||
      ej[192] !== eF ||
      ej[193] !== tI ||
      ej[194] !== eS ||
      ej[195] !== eI ||
      ej[196] !== nd ||
      ej[197] !== ni ||
      ej[198] !== tU ||
      ej[199] !== na ||
      ej[200] !== eO
        ? ((ec = function (e) {
            let t = eF.formatMessage({ id: "dotHub.panel", defaultMessage: "Dot panel" }),
              n = { activity: td || tU || tI, meetings: null != e, customize: !td },
              i = nd(
                e,
                (eO ? tp : tv).filter((e) => n[e]),
                t,
              )
            return eO
              ? (0, a.jsxs)(a.Fragment, {
                  children: [
                    (0, a.jsx)(en.x.HeaderButton, {
                      ...e?.status,
                      ref: eH,
                      label: e?.status ? eF.formatList([t, e.status.label], { type: "unit" }) : t,
                      pressed: eS,
                      "aria-expanded": eS,
                      "aria-controls": eS ? eI : void 0,
                      "aria-haspopup": null == eD ? "dialog" : void 0,
                      onClick: (t) => {
                        eS ? tq(!1) : e?.status ? e.select() : na(tU ? "activity" : "customize", t)
                      },
                    }),
                    tU && !e?.status && (0, a.jsx)(w.Fx, { buttonRef: eH, entryPoint: "toolbar" }),
                    i,
                  ],
                })
              : (0, a.jsxs)(a.Fragment, {
                  children: [
                    e?.trigger,
                    tU && ni("activity"),
                    tU && (0, a.jsx)(w.Fx, { buttonRef: eP, entryPoint: "toolbar" }),
                    !td && ni("customize"),
                    i,
                  ],
                })
          }),
          (ej[189] = td),
          (ej[190] = tq),
          (ej[191] = eD),
          (ej[192] = eF),
          (ej[193] = tI),
          (ej[194] = eS),
          (ej[195] = eI),
          (ej[196] = nd),
          (ej[197] = ni),
          (ej[198] = tU),
          (ej[199] = na),
          (ej[200] = eO),
          (ej[201] = ec))
        : (ec = ej[201])
      let nc = ec,
        nu = tg ? void 0 : nt
      ej[202] !== eM || ej[203] !== ew || ej[204] !== nu
        ? ((eu = (0, a.jsx)(tm, { profile: ew, conversationId: eM, onOpen: nu })),
          (ej[202] = eM),
          (ej[203] = ew),
          (ej[204] = nu),
          (ej[205] = eu))
        : (eu = ej[205])
      let ng = eu
      ej[206] !== eF
        ? ((eg = eF.formatMessage({ id: "orbit.messaging.controls", defaultMessage: "Dot controls" })),
          (ej[206] = eF),
          (ej[207] = eg))
        : (eg = ej[207])
      let nm = eO && ng
      ej[208] !== nt || ej[209] !== eM || ej[210] !== eq
        ? ((em = (0, a.jsx)(e7.X, {
            conversationId: eM,
            mode: "floating",
            measureOpenToCall: eq,
            alwaysVisible: !0,
            onStart: nt,
          })),
          (ej[208] = nt),
          (ej[209] = eM),
          (ej[210] = eq),
          (ej[211] = em))
        : (em = ej[211])
      let nf = tg ? "-me-1 flex h-full items-center gap-0.5 pe-1 desktop:-me-4 desktop:pe-4" : "contents"
      ;(ej[212] !== tg || ej[213] !== t_
        ? ((ef = tg ? { width: t_ } : void 0), (ej[212] = tg), (ej[213] = t_), (ej[214] = ef))
        : (ef = ej[214]),
        ej[215] !== tg
          ? ((eh =
              tg &&
              (0, a.jsxs)(a.Fragment, {
                children: [
                  (0, a.jsx)("div", { ref: th, className: "ms-4 empty:hidden" }),
                  (0, a.jsx)("div", { className: "h-full flex-1 draggable" }),
                ],
              })),
            (ej[215] = tg),
            (ej[216] = eh))
          : (eh = ej[216]))
      let nh = eO ? eH : void 0,
        np = "shared" === ew.scope,
        nv = eS && "meetings" === tA,
        nx = eS ? eI : void 0
      ;(ej[217] !== tq || ej[218] !== nt || ej[219] !== ek || ej[220] !== eS || ej[221] !== na
        ? ((ep = (e, t) => {
            null != t ? na("meetings", t) : e ? (eS || ek(eH.current), tw("meetings"), tq(!0)) : nt()
          }),
          (ej[217] = tq),
          (ej[218] = nt),
          (ej[219] = ek),
          (ej[220] = eS),
          (ej[221] = na),
          (ej[222] = ep))
        : (ep = ej[222]),
        ej[223] !== eM ||
        ej[224] !== tE ||
        ej[225] !== ew.id ||
        ej[226] !== nc ||
        ej[227] !== nh ||
        ej[228] !== np ||
        ej[229] !== nv ||
        ej[230] !== nx ||
        ej[231] !== ep
          ? ((ev = (0, a.jsx)(e0, {
              panelButton: nh,
              conversationId: eM,
              dotId: ew.id,
              isSharedDot: np,
              inviteState: tE,
              open: nv,
              panelId: nx,
              onOpenChange: ep,
              renderIsland: nc,
            })),
            (ej[223] = eM),
            (ej[224] = tE),
            (ej[225] = ew.id),
            (ej[226] = nc),
            (ej[227] = nh),
            (ej[228] = np),
            (ej[229] = nv),
            (ej[230] = nx),
            (ej[231] = ep),
            (ej[232] = ev))
          : (ev = ej[232]))
      let nb = !eO && ng
      return (
        ej[233] !== tc ? ((ex = !tc && (0, a.jsx)(tn, {})), (ej[233] = tc), (ej[234] = ex)) : (ex = ej[234]),
        ej[235] !== nf || ej[236] !== ef || ej[237] !== eh || ej[238] !== ev || ej[239] !== nb || ej[240] !== ex
          ? ((eb = (0, a.jsxs)("div", { className: nf, style: ef, children: [eh, ev, nb, ex] })),
            (ej[235] = nf),
            (ej[236] = ef),
            (ej[237] = eh),
            (ej[238] = ev),
            (ej[239] = nb),
            (ej[240] = ex),
            (ej[241] = eb))
          : (eb = ej[241]),
        ej[242] !== eR || ej[243] !== eU || ej[244] !== eg || ej[245] !== nm || ej[246] !== em || ej[247] !== eb
          ? ((ey = (0, a.jsxs)(J.J5, {
              ref: eV,
              appearance: "ghost",
              className: "pointer-events-auto",
              label: eg,
              children: [eU, nm, em, eR, eb],
            })),
            (ej[242] = eR),
            (ej[243] = eU),
            (ej[244] = eg),
            (ej[245] = nm),
            (ej[246] = em),
            (ej[247] = eb),
            (ej[248] = ey))
          : (ey = ej[248]),
        ey
      )
    }
    function tM() {
      return new O.sB()
    }
  },
  Bh5j(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      s = n("fo2r"),
      l = n("OWtl"),
      r = n("Q9sx"),
      o = n("rKTC"),
      d = n("vtGo"),
      c = n("ZLOL")
    function u(e) {
      return !e
    }
    n.d(
      t,
      {},
      {
        U: function (e) {
          let t,
            n,
            g,
            m = (0, i.c)(12),
            { section: f, title: h, children: p } = e,
            v = (0, s.gh)(l.u),
            x = (0, s._U)(d.P, f),
            b = !x
          return (
            m[0] !== v || m[1] !== f ? ((t = () => v.set(d.P, f, u)), (m[0] = v), (m[1] = f), (m[2] = t)) : (t = m[2]),
            m[3] !== x || m[4] !== t || m[5] !== h
              ? ((n = (0, a.jsx)("h3", {
                  className: c.A.sectionHeading,
                  children: (0, a.jsx)(o.v, { collapsed: x, showCollapsedChevron: !0, onToggle: t, children: h }),
                })),
                (m[3] = x),
                (m[4] = t),
                (m[5] = h),
                (m[6] = n))
              : (n = m[6]),
            m[7] !== p || m[8] !== f || m[9] !== b || m[10] !== n
              ? ((g = (0, a.jsx)("section", {
                  className: "shrink-0 px-2 pt-1.5 hover:[--nav-section-chevron-opacity:1]",
                  children: (0, a.jsx)(r._, {
                    contentKey: f,
                    contentSpacing: "none",
                    animateContentResize: !1,
                    expanded: b,
                    header: n,
                    children: p,
                  }),
                })),
                (m[7] = p),
                (m[8] = f),
                (m[9] = b),
                (m[10] = n),
                (m[11] = g))
              : (g = m[11]),
            g
          )
        },
      },
    )
  },
  ZUbT(e, t, n) {
    var a = n("uyaO"),
      i = n("fo2r"),
      s = n("SPnB"),
      l = n("gBBO"),
      r = n("Kwur"),
      o = n("LCGF"),
      d = n("FIOs"),
      c = n("F2MO"),
      u = n("fc74"),
      g = n("e1xH"),
      m = n("OWtl"),
      f = n("lQAr")
    let h = (0, i.un)(m.u, ({ get: e }) => {
      let t = e(s.chatGptAuthenticatedAccountId$),
        n = e(s.o8)
      return e(g.pagesEnabled$) && t && n ? { accountId: t, userId: n } : null
    })
    function p(e, t) {
      let n = e.get(h)
      return null != t && (0, l.s)(t, n)
    }
    function v(e, t) {
      if (!p(e, t)) throw Error("Meetings account changed")
    }
    let x = (0, i.$A)(m.u, ({ get: e, scope: t }) => {
      let n = e(h),
        i = e(d.U6)
      return (0, a.L)({
        queryKey: ["dot-meeting-notes", n],
        enabled: null != n,
        staleTime: 3e4,
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchIntervalInBackground: !0,
        refetchInterval: ({ state: e }) =>
          e.error
            ? Math.max(6e4, (e.data?.pages.length ?? 1) * 5e3, (0, o.RH)(0, e.error))
            : (0, u.DS)(e.data?.pages, i),
        initialPageParam: null,
        getNextPageParam: (e) => e.nextCursor || void 0,
        queryFn: async ({ pageParam: e, signal: a }) => {
          v(t, n)
          let i = Date.now(),
            s = await r.Request.safeGet("/record/notes", {
              ...(0, f.Nu)(n, a),
              parameters: { query: { limit: 40, include_unsuccessful: !0, cursor: e ?? void 0 } },
            })
          ;(a.throwIfAborted(), v(t, n))
          let l = s.notes.flatMap((e) =>
            (function (e, t) {
              let n = c.km.safeParse(e.meetingStartTime)
              if (!n.success || ("draft" === e.status && "dot-local" !== e.recordSource)) return []
              let a = "idle"
              return (
                "draft" === e.status
                  ? (a = "preparing")
                  : "recording" === e.status || "processing" === e.status || "failed" === e.status
                    ? (a = e.status)
                    : "ready" === e.status && !e.isEmpty && e.ccaWaitUntil && (a = "personalizing"),
                [
                  {
                    id: e.id,
                    title: e.title,
                    startTime: n.data,
                    endTime: e.meetingEndTime,
                    recordSource: e.recordSource ?? void 0,
                    sourceMeetingId: e.sourceMeetingId,
                    summaryPageId: e.summaryPageId,
                    summaryPageStatus: e.summaryPageStatus,
                    ccaWaitUntil: e.ccaWaitUntil,
                    phase: a,
                    disabled: "preparing" === a,
                    observedAt: t,
                  },
                ]
              )
            })(e, i),
          )
          return ((0, d.ri)(t, l, i), { notes: l, observedAt: i, nextCursor: s.nextCursor })
        },
      })
    })
    n.d(
      t,
      {},
      {
        S6: h,
        gC: p,
        gM: x,
        we: async function (e, t, n) {
          ;(v(e, t),
            await r.Request.safeDelete("/record/notes/{note_id}", {
              ...(0, f.Nu)(t),
              parameters: { path: { note_id: n } },
            }),
            v(e, t),
            await e.query.cancel(x),
            v(e, t),
            e.query.invalidate(u.s6),
            await e.query.invalidate(x))
        },
      },
    )
  },
  vtGo(e, t, n) {
    var a = n("fo2r"),
      i = n("OWtl"),
      s = n("ZUbT")
    let l = (0, a.bD)(i.u, (e) => !1),
      r = (0, a.un)(i.u, ({ get: e }) => null != e(s.S6) && !e(l, "notes") && e(s.gM).isPending)
    n.d(t, {}, { P: l, f: r })
  },
  l57T(e, t, n) {
    var a = n("fo2r"),
      i = n("meUz"),
      s = n("Kwur"),
      l = n("OWtl"),
      r = n("OMIV"),
      o = n("eShZ"),
      d = n("EuKM"),
      c = n("fn8e"),
      u = n("O1eA"),
      g = n("WLWK"),
      m = n("lQAr")
    function f(e, t) {
      return (
        t.throwIfAborted(),
        new Promise((n, a) => {
          let i = setTimeout(() => {
            ;(t.removeEventListener("abort", s), n())
          }, e)
          function s() {
            ;(clearTimeout(i), a(new DOMException("Meeting invite cancelled", "AbortError")))
          }
          t.addEventListener("abort", s, { once: !0 })
        })
      )
    }
    n.d(
      t,
      {},
      {
        q9: async function (e, t, n, a, l, h) {
          let p = l && { ...l }
          if (e.get(t.pendingRooms$).includes(a)) return "declined"
          let v = (0, u.P)(a)
          if (!v) throw Error("Invalid Google Meet URL")
          h.validate?.()
          let x = JSON.stringify([a, p?.source ?? "google_calendar", p?.event_id, p && Date.parse(p.occurrence_start)]),
            b = t.retries.get(x) ?? { key: h.idempotencyKey ?? crypto.randomUUID(), occurrence: p },
            { signal: y } = t,
            { accountId: j, userId: w, dotId: M, rootThreadId: S } = n,
            A = { accountId: j, userId: w, dotId: M },
            I = () => !(0, d.FH)(e.get(d.QC, A).error)
          e.set(t.pendingRooms$, (e) => [...e, a])
          try {
            let l
            if (
              !(await (async function (e, t, n, a) {
                let l = (0, m.Nu)(t, a),
                  o = e.query.snapshot(m.jK),
                  d = await s.Request.safeGet("/record/settings/preferences", l)
                if (
                  (a.throwIfAborted(),
                  o.setData(d),
                  !n.requirePriorConsent &&
                    !1 === d.configuredFeatureEnabled &&
                    !0 === d.dotHostedEnabled &&
                    !1 === d.localRecordingDisabled)
                ) {
                  if (
                    (await s.Request.safeGet("/record/activity", l),
                    a.throwIfAborted(),
                    !(await (0, c.n)(
                      e,
                      {
                        policy: e.get(r.JW, "meetings_internal_account_access") ? "recording-policy" : "terms-of-use",
                        calendarJoiningAvailable: !0 === d.botSettingsAvailable,
                      },
                      { ...n, hostedDotName: t.dotName, signal: a },
                    )) || a.aborted)
                  )
                    return !1
                  ;((d = await s.Request.safePatch("/record/settings/preferences", {
                    ...l,
                    requestBody: { featureEnabled: !0 },
                  })),
                    a.throwIfAborted(),
                    o.setData(d))
                }
                if (!(0, m.l3)(d)) throw Error(i.yMr)
                return !0
              })(e, n, h, y))
            )
              return "declined"
            t.retries.set(x, b)
            let u = (0, m.Nu)(A, y),
              p = {
                ...u,
                additionalHeaders: { ...u.additionalHeaders, "Idempotency-Key": b.key },
                requestBody: {
                  dot_id: M,
                  root_thread_id: S,
                  meeting_url: a,
                  consent: !0,
                  ...(b.occurrence ? { calendar_occurrence: b.occurrence } : {}),
                },
              }
            try {
              ;(b.retryAt && b.retryAt > Date.now() && (await f(b.retryAt - Date.now(), y)),
                (l = await (async function (e, t) {
                  try {
                    return await e()
                  } catch (n) {
                    if (!(n instanceof o.FetchError) || (503 !== n.status && "network" !== n.errorKind)) throw n
                    return (await f(Math.max(0, (n.retryAtMs ?? Date.now() + 1e3) - Date.now()), t), e())
                  }
                })(
                  async () => (
                    h.refreshSelection && (await h.refreshSelection()),
                    y.throwIfAborted(),
                    h.validate?.(),
                    s.Request.safePost("/record/hosted-meetings", p)
                  ),
                  y,
                )))
            } catch (a) {
              a instanceof o.FetchError &&
                ((b.retryAt = a.retryAtMs),
                a.status >= 400 && a.status < 500 && ![408, 429].includes(a.status) && t.retries.delete(x))
              let n = (0, g.K2)(a)
              throw (n && I() && (await (0, d.JX)(e, A, n.session_id, y)), a)
            }
            if ((t.retries.delete(x), y.aborted || h.onAccepted?.(l.session_id), I())) {
              await (0, d.zK)(e, A, {
                session_id: l.session_id,
                state: l.state ?? "queued",
                meeting_resource: v,
                calendar_occurrence: b.occurrence,
                cancel_requested_at: null,
                joined_at: null,
                ended_at: null,
                error_code: null,
                error_detail: null,
              })
              let { data: t, error: n } = e.get(d.QC, A),
                a = (0, d.K0)(t, Date.now())
              if (
                !n &&
                (a.items.some((e) => e.session_id === l.session_id) || a.latestFailure?.session_id === l.session_id)
              )
                return "submitted"
            }
            return "submitted-without-status"
          } catch (e) {
            if (y.aborted) return "declined"
            throw e
          } finally {
            e.set(t.pendingRooms$, (e) => e.filter((e) => e !== a))
          }
        },
        sB: class {
          editor$ = (0, a.vP)(l.u, null)
          editing$ = (0, a.un)(l.u, ({ get: e }) => null != e(this.editor$))
          pendingRooms$ = (0, a.vP)(l.u, [])
          retries = new Map()
          owner = new AbortController()
          get signal() {
            return this.owner.signal
          }
          discardIdleDraft(e) {
            let t = e.get(this.editor$)
            !t || t.error || e.get(this.pendingRooms$).includes((0, u.g)(t.url) ?? "") || e.set(this.editor$, null)
          }
          abort = () => {
            ;(this.owner.abort(), (this.owner = new AbortController()))
          }
        },
      },
    )
  },
  vUWk(e, t, n) {
    var a = n("fo2r"),
      i = n("SPnB"),
      s = n("GaA7"),
      l = n("OWtl")
    let r = (0, a.RD)(l.u, ({ get: e }) => {
      let t = e(i.chatGptAuthenticatedAccountId$),
        n = e(i.o8),
        a = s.appServices?.recordMeetingAudio
      return {
        queryKey: ["dot-local-record-consent", t, n],
        enabled: null != a && null != t && null != n,
        staleTime: 6e4,
        retry: !1,
        queryFn: async () => (a && t && n ? a.needsConsent({ accountId: t, userId: n }) : null),
      }
    })
    n.d(t, {}, { B: r })
  },
  WLWK(e, t, n) {
    var a = n("meUz"),
      i = n("ASxG"),
      s = n("eShZ")
    class l extends Error {}
    let r = i.Ikc({ detail: i.Ikc({ code: i.euz("room_occupied"), session_id: i.YjP().nullish() }) })
    function o(e) {
      if (e instanceof s.FetchError && 409 === e.status) {
        try {
          let t = r.safeParse(JSON.parse(e.message))
          if (t.success) return t.data.detail
        } catch {}
        return "room_occupied" === e.errorCode ? {} : void 0
      }
    }
    n.d(
      t,
      {},
      {
        GF: l,
        K2: o,
        d6: function (e, t, n) {
          return o(n)
            ? e.formatMessage(
                {
                  id: "orbit.meetings.roomAlreadyOccupied",
                  defaultMessage: "{dotName} already has an invitation to this room",
                },
                { dotName: t },
              )
            : (n instanceof Error && n.message === a.yMr) ||
                (n instanceof s.FetchError && [403, 404].includes(n.status))
              ? e.formatMessage(
                  {
                    id: "orbit.meetings.namedInviteUnavailable",
                    defaultMessage: "Meeting invitations are unavailable for {dotName} or this workspace",
                  },
                  { dotName: t },
                )
              : n instanceof l
                ? n.message
                : e.formatMessage({
                    id: "orbit.meetings.inviteError",
                    defaultMessage: "Could not confirm the invitation. Try again",
                  })
        },
      },
    )
  },
  k8e7(e, t, n) {
    let a = (0, n("H5Qk").YK)({
      invite: { id: "orbit.meetings.namedInvite", defaultMessage: "Invite {dotName} to Google Meet" },
      joinHelp: { id: "orbit.meetings.joinHelp", defaultMessage: "{dotName} joins your Google Meet meetings" },
      inviteSent: { id: "orbit.meetings.island.inviteSent", defaultMessage: "Invite sent" },
      invited: { id: "orbit.meetings.invited", defaultMessage: "Invited" },
    })
    n.d(t, {}, { V: a })
  },
  oyQi(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      s = n("JyQW"),
      l = n("on57"),
      r = n("AApV"),
      o = n("bVeK")
    n.d(
      t,
      {},
      {
        n: function (e) {
          let t,
            n,
            d,
            c,
            u = (0, i.c)(16),
            { avatar: g, name: m, size: f } = e,
            [h, p] = (0, r.useState)(null),
            v = g?.url,
            x = "large" === f ? o.ixU : o.oJq,
            b = "icon-sm"
          ;("large" === f ? (b = "size-12") : "sidebar" === f && (b = "icon-leading"),
            u[0] !== b
              ? ((t = (0, l.A)("flex shrink-0 items-center justify-center", b)), (u[0] = b), (u[1] = t))
              : (t = u[1]))
          let y = null == m ? void 0 : "img"
          ;(u[2] !== x || u[3] !== h || u[4] !== f || u[5] !== b || u[6] !== v
            ? ((n =
                null == v || v === h
                  ? (0, a.jsx)(x, { className: (0, l.A)("text-secondary", "sidebar" === f && "icon-leading") })
                  : (0, a.jsx)("img", {
                      className: (0, l.A)("object-contain", b),
                      alt: "",
                      draggable: !1,
                      onError: () => p(v),
                      src: v,
                    })),
              (u[2] = x),
              (u[3] = h),
              (u[4] = f),
              (u[5] = b),
              (u[6] = v),
              (u[7] = n))
            : (n = u[7]),
            u[8] !== m || u[9] !== t || u[10] !== y || u[11] !== n
              ? ((d = (0, a.jsx)("span", { className: t, role: y, "aria-label": m, children: n })),
                (u[8] = m),
                (u[9] = t),
                (u[10] = y),
                (u[11] = n),
                (u[12] = d))
              : (d = u[12]))
          let j = d
          return (
            u[13] !== j || u[14] !== m
              ? ((c = null == m ? j : (0, a.jsx)(s.m, { content: m, children: j })),
                (u[13] = j),
                (u[14] = m),
                (u[15] = c))
              : (c = u[15]),
            c
          )
        },
      },
    )
  },
  d7Mj(e, t, n) {
    let a = (0, n("xvF4").a)({
      name: "cloud-arrow-up-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.314209, y: 3.012695, width: 17.37207, height: 14.487305 },
        visualBounds: { x: 1.314209, y: 3.012695, width: 17.37207, height: 14.487305 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.314209, y: 3.012695, width: 17.37207, height: 14.487305 },
        center: { x: 10.000244, y: 10.256348 },
        insets: { top: 3.012695, right: 1.313721, bottom: 2.5, left: 1.314209 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 10.000244, y: 10.256348 },
          foreground: { x: 10.000244, y: 10.256348 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M9.64063 9.54688c0.25-0.17188 0.60937-0.14063 0.82812 0.07812l2.40625 2.40625c0.26563 0.26563 0.26563 0.6875 0 0.9375-0.26562 0.26563-0.67187 0.26563-0.9375 0l-1.26562-1.26562v5.125c0 0.375-0.29688 0.67187-0.67188 0.67187-0.35937 0-0.67187-0.29687-0.67187-0.67187v-5.125l-1.26563 1.26562c-0.25 0.26563-0.67187 0.26563-0.9375 0-0.26562-0.25-0.26562-0.67187 0-0.9375l2.40625-2.40625 0.10938-0.07812z" fill="currentColor"/> <path d="M10 3.01563c2.8125 0 5.14063 2.125 5.4375 4.85937 1.84375 0.29688 3.25 1.90625 3.25 3.82813 0 2.14062-1.73437 3.875-3.875 3.875-0.375 0-0.67187-0.29688-0.67187-0.67188 0-0.35937 0.29687-0.65625 0.67187-0.65625 1.40625 0 2.54688-1.14062 2.54688-2.54687 0-1.40625-1.14063-2.54688-2.54688-2.54688-0.375 0-0.67187-0.29687-0.67187-0.67187 0-2.28125-1.84375-4.14063-4.14063-4.14063-1.8125 0-3.35937 1.17188-3.92187 2.79688-0.07813 0.23437-0.29688 0.40625-0.54688 0.4375-1.625 0.21875-2.89062 1.625-2.89062 3.3125 0 1.625 1.15625 2.96875 2.67187 3.28125 0.375 0.07812 0.59375 0.42187 0.53125 0.78125-0.07812 0.35937-0.42187 0.59375-0.78125 0.53125-2.14062-0.4375-3.75-2.32813-3.75-4.59375 0-2.21875 1.5625-4.09375 3.65625-4.5625 0.82813-1.95313 2.76563-3.3125 5.03125-3.3125z" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { a: a })
  },
}
//# sourceMappingURL=281997.7e75422b5c.js.map
