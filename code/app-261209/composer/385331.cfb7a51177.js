export const __rspack_esm_ids = [385331]
export const __webpack_modules__ = {
  qWhI(e, n, t) {
    var o = t("alUj"),
      s = t("niyd"),
      l = t("KUdL"),
      r = t.n(l),
      i = t("fo2r"),
      a = t("VsZQ"),
      c = t("H5Qk"),
      d = t("Uokk"),
      u = t("rmk3"),
      m = t("MrQ5"),
      h = t("bVeK"),
      f = t("WHIu"),
      g = t("G0is"),
      p = t("m8VT"),
      v = t("YYX4"),
      x = t("Uj87")
    function j(e) {
      return "connected" !== e.status
    }
    t.d(
      n,
      {},
      {
        e: function (e) {
          let n,
            t,
            l,
            k,
            S,
            y,
            I = (0, s.c)(26),
            {
              searchQuery: b,
              environments: M,
              explainCloudExecution: w,
              isLoading: C,
              isError: A,
              onRetry: T,
              onContextMenuOpenChange: U,
              selectedIds: L,
              onSelectionChange: N,
              singleSelection: _,
            } = e,
            P = void 0 !== w && w,
            E = void 0 !== _ && _,
            R = (0, a.A)(),
            F = (0, i.Ul)(f.aJ) && !E
          if (
            I[0] !== M ||
            I[1] !== P ||
            I[2] !== R ||
            I[3] !== F ||
            I[4] !== U ||
            I[5] !== N ||
            I[6] !== b ||
            I[7] !== L ||
            I[8] !== E
          ) {
            let e = b.trim(),
              s = (0, v.q)(e)
            n = M?.filter(
              (n) => ("" === e || s(n.displayName) > 0) && (E || "offline" !== n.status || L.includes(n.environmentId)),
            )
            let l = R.formatMessage({
              id: "composer.newTask.computers.notAuthorized",
              defaultMessage: "Not authorized",
            })
            ;((t = r()(n, j).map((e) =>
              E
                ? (0, o.jsx)(
                    x.MJ,
                    {
                      connectionType: "environmentService",
                      status: e.status,
                      leftIcon: (0, o.jsx)(g.K, { environmentId: e.environmentId }),
                      isTaskAccessBlocked: !1 === e.canUseForTasks,
                      RightIcon: L.includes(e.environmentId) ? h.ALZ : void 0,
                      disabled: "connected" !== e.status || !1 === e.canUseForTasks,
                      tooltipText:
                        !1 === e.canUseForTasks
                          ? l
                          : P && "connected" === e.status
                            ? R.formatMessage(
                                {
                                  id: "composer.newTask.remoteCloudTooltip",
                                  defaultMessage: "The agent runs in the cloud and uses {name} for commands",
                                },
                                { name: e.displayName },
                              )
                            : void 0,
                      onSelect: () => N([e.environmentId]),
                      children: e.displayName,
                    },
                    e.environmentId,
                  )
                : (0, o.jsx)(
                    u.t,
                    {
                      onOpenChange: U,
                      items: F
                        ? [
                            {
                              id: "make-primary",
                              message: (0, c.zR)({
                                id: "composer.newTask.computers.makePrimary",
                                defaultMessage: "Make primary",
                              }),
                              enabled: "connected" === e.status && !1 !== e.canUseForTasks && e.environmentId !== L[0],
                              onSelect: () => N([e.environmentId, ...L.filter((n) => n !== e.environmentId)]),
                            },
                          ]
                        : [],
                      children: (0, o.jsx)(m.ms.CheckboxItem, {
                        tooltipText: (0, o.jsx)(x.vb, {
                          status: e.status,
                          isTaskAccessBlocked: !1 === e.canUseForTasks,
                          children: !1 === e.canUseForTasks ? l : void 0,
                        }),
                        leftIcon: (0, o.jsx)(x.Gp, {
                          status: e.status,
                          isTaskAccessBlocked: !1 === e.canUseForTasks,
                          children: (0, o.jsx)(g.K, { environmentId: e.environmentId }),
                        }),
                        closeOnSelect: !F,
                        checked: L.includes(e.environmentId),
                        disabled: ("connected" !== e.status || !1 === e.canUseForTasks) && !L.includes(e.environmentId),
                        onCheckedChange: (n) => {
                          N(n ? [...(F ? L : []), e.environmentId] : L.filter((n) => n !== e.environmentId))
                        },
                        "aria-description":
                          !1 === e.canUseForTasks
                            ? l
                            : R.formatMessage(
                                {
                                  id: "composer.newTask.computers.connectionStatus",
                                  defaultMessage:
                                    "{status, select, connected {Connected} offline {Offline} other {Status unknown}}",
                                },
                                { status: e.status },
                              ),
                        children: e.displayName,
                      }),
                    },
                    e.environmentId,
                  ),
            )),
              (I[0] = M),
              (I[1] = P),
              (I[2] = R),
              (I[3] = F),
              (I[4] = U),
              (I[5] = N),
              (I[6] = b),
              (I[7] = L),
              (I[8] = E),
              (I[9] = n),
              (I[10] = t))
          } else ((n = I[9]), (t = I[10]))
          let B = t
          return (
            I[11] !== C ? ((l = C && (0, o.jsx)(p.h, {})), (I[11] = C), (I[12] = l)) : (l = I[12]),
            I[13] !== M?.length || I[14] !== A || I[15] !== T
              ? ((k =
                  A &&
                  (0, o.jsx)(m.ms.Item, {
                    onSelect: (e) => {
                      ;(e.preventDefault(), T())
                    },
                    children:
                      (M?.length ?? 0) > 0
                        ? (0, o.jsx)(d.A, {
                            id: "composer.newTask.computers.retryPartial",
                            defaultMessage: "Couldn\u2019t refresh all computers. Retry",
                          })
                        : (0, o.jsx)(d.A, {
                            id: "composer.newTask.computers.retry",
                            defaultMessage: "Couldn\u2019t load computers. Retry",
                          }),
                  })),
                (I[13] = M?.length),
                (I[14] = A),
                (I[15] = T),
                (I[16] = k))
              : (k = I[16]),
            I[17] !== A || I[18] !== C || I[19] !== n?.length
              ? ((S =
                  !C &&
                  !A &&
                  n?.length === 0 &&
                  (0, o.jsx)(m.ms.Message, {
                    compact: !0,
                    children: (0, o.jsx)(d.A, {
                      id: "composer.newTask.computers.empty",
                      defaultMessage: "No matching computers",
                    }),
                  })),
                (I[17] = A),
                (I[18] = C),
                (I[19] = n?.length),
                (I[20] = S))
              : (S = I[20]),
            I[21] !== B || I[22] !== l || I[23] !== k || I[24] !== S
              ? ((y = (0, o.jsxs)(o.Fragment, { children: [l, k, S, B] })),
                (I[21] = B),
                (I[22] = l),
                (I[23] = k),
                (I[24] = S),
                (I[25] = y))
              : (y = I[25]),
            y
          )
        },
      },
    )
  },
  Uj87(e, n, t) {
    var o = t("alUj"),
      s = t("niyd"),
      l = t("VsZQ"),
      r = t("Uokk"),
      i = t("fd5U"),
      a = t("MrQ5"),
      c = t("bVeK")
    let d = {
      connected: "bg-green",
      connecting: "bg-orange",
      restarting: "bg-orange",
      offline: "bg-orange",
      disconnected: "bg-codex-description",
      unknown: "bg-codex-description",
      error: "bg-red",
    }
    function u(e) {
      let n,
        t,
        l,
        r = (0, s.c)(8),
        { status: a, isTaskAccessBlocked: d, children: u } = e,
        m = void 0 !== d && d
      return (
        r[0] !== m || r[1] !== a ? ((n = h(a, m)), (r[0] = m), (r[1] = a), (r[2] = n)) : (n = r[2]),
        r[3] !== u ? ((t = u ?? (0, o.jsx)(c.zYJ, {})), (r[3] = u), (r[4] = t)) : (t = r[4]),
        r[5] !== n || r[6] !== t
          ? ((l = (0, o.jsx)(i.o, { color: n, children: t })), (r[5] = n), (r[6] = t), (r[7] = l))
          : (l = r[7]),
        l
      )
    }
    function m(e) {
      let n,
        t,
        l,
        i,
        a = (0, s.c)(11),
        { status: c, isTaskAccessBlocked: d, children: u } = e,
        m = void 0 !== d && d
      a[0] !== m || a[1] !== c ? ((n = h(c, m)), (a[0] = m), (a[1] = c), (a[2] = n)) : (n = a[2])
      let f = `size-2 shrink-0 rounded-full ${n}`
      return (
        a[3] !== f
          ? ((t = (0, o.jsx)("span", { "aria-hidden": !0, className: f })), (a[3] = f), (a[4] = t))
          : (t = a[4]),
        a[5] !== u || a[6] !== c
          ? ((l =
              u ??
              (0, o.jsx)(r.A, {
                id: "composer.newTask.computerStatusTooltip",
                defaultMessage:
                  "{status, select, connected {Ready to use} connecting {Connecting\u2026} restarting {Restarting\u2026} disconnected {Disconnected} offline {Offline} error {Connection failed} other {Couldn\u2019t check status}}",
                values: { status: c },
              })),
            (a[5] = u),
            (a[6] = c),
            (a[7] = l))
          : (l = a[7]),
        a[8] !== t || a[9] !== l
          ? ((i = (0, o.jsxs)("span", { className: "flex items-center gap-2", children: [t, l] })),
            (a[8] = t),
            (a[9] = l),
            (a[10] = i))
          : (i = a[10]),
        i
      )
    }
    function h(e, n) {
      return n ? d.error : d[e]
    }
    t.d(
      n,
      {},
      {
        Gp: u,
        MJ: function (e) {
          let n,
            t,
            r,
            i,
            c,
            d,
            h,
            f,
            g,
            p,
            v = (0, s.c)(24)
          v[0] !== e
            ? (({ connectionType: n, status: i, isTaskAccessBlocked: c, tooltipText: d, leftIcon: t, ...r } = e),
              (v[0] = e),
              (v[1] = n),
              (v[2] = t),
              (v[3] = r),
              (v[4] = i),
              (v[5] = c),
              (v[6] = d))
            : ((n = v[1]), (t = v[2]), (r = v[3]), (i = v[4]), (c = v[5]), (d = v[6]))
          let x = void 0 !== c && c,
            j = (0, l.A)()
          v[7] !== n || v[8] !== j || v[9] !== i
            ? ((h = j.formatMessage(
                {
                  id: "composer.newTask.computerConnectionRouteStatus",
                  defaultMessage:
                    "{connectionType, select, ssh {SSH} wsl {WSL} environmentService {Environment service} other {Remote control}}, {status, select, connected {Connected} connecting {Connecting} restarting {Restarting} disconnected {Disconnected} offline {Offline} error {Connection failed} other {Couldn\u2019t check status}}",
                },
                { connectionType: n, status: i },
              )),
              (v[7] = n),
              (v[8] = j),
              (v[9] = i),
              (v[10] = h))
            : (h = v[10])
          let k = h,
            S = "string" == typeof d ? d : k
          return (
            v[11] !== x || v[12] !== i || v[13] !== d
              ? ((f = x && null != d ? d : (0, o.jsx)(m, { status: i, isTaskAccessBlocked: x, children: d })),
                (v[11] = x),
                (v[12] = i),
                (v[13] = d),
                (v[14] = f))
              : (f = v[14]),
            v[15] !== x || v[16] !== t || v[17] !== i
              ? ((g = (0, o.jsx)(u, { status: i, isTaskAccessBlocked: x, children: t })),
                (v[15] = x),
                (v[16] = t),
                (v[17] = i),
                (v[18] = g))
              : (g = v[18]),
            v[19] !== r || v[20] !== S || v[21] !== f || v[22] !== g
              ? ((p = (0, o.jsx)(a.ms.Item, {
                  ...r,
                  variant: "detail",
                  tooltipColor: "default",
                  "aria-description": S,
                  tooltipText: f,
                  leftIcon: g,
                })),
                (v[19] = r),
                (v[20] = S),
                (v[21] = f),
                (v[22] = g),
                (v[23] = p))
              : (p = v[23]),
            p
          )
        },
        vb: m,
      },
    )
  },
  MDxK(e, n, t) {
    t.d(n, { r: () => eI })
    var o = t("alUj"),
      s = t("niyd"),
      l = t("RqCy"),
      r = t("JyQW"),
      i = t("Jdzb"),
      a = t("kCYE"),
      c = t("iy8u"),
      d = t("xaXz"),
      u = t("fo2r"),
      m = t("PGrW"),
      h = t("meUz"),
      f = t("AApV"),
      g = t("ho10"),
      p = t("VsZQ"),
      v = t("Uokk"),
      x = t("To5n"),
      j = t("fHsr"),
      k = t("Biv6"),
      S = t("n5iL"),
      y = t("fd5U"),
      I = t("MrQ5"),
      b = t("HOLv"),
      M = t("bVeK"),
      w = t("cLiZ"),
      C = t("trJr"),
      A = t("G7sd"),
      T = t("UlP1"),
      U = t("T9N0"),
      L = t("hlvl"),
      N = t("g94x"),
      _ = t("tz0P"),
      P = t("WHIu"),
      E = t("G0is"),
      R = t("KxVC"),
      F = t("kx7U"),
      B = t("o4oB"),
      D = t("tSEg"),
      W = t("ndjw"),
      O = t("fnPc"),
      z = t("kfGJ"),
      V = t("zx49"),
      G = t("ckTT"),
      Q = t("AGyq"),
      q = t("jEN2"),
      K = t("jVko"),
      Y = t("eOy7")
    function H(e) {
      let n,
        t,
        o,
        l,
        r,
        i,
        a = (0, s.c)(10),
        { onOpen: c } = e,
        d = (0, f.useContext)(K.U)
      a[0] !== d || a[1] !== c
        ? ((n = function () {
            ;((0, q.G8)(), d?.focus(), c())
          }),
          (a[0] = d),
          (a[1] = c),
          (a[2] = n))
        : (n = a[2])
      let u = n
      if (((0, Y.Kr)("composer.openEnvironmentPicker", u), a[3] !== u)) {
        let e = (0, Q.hF)("composer.openEnvironmentPicker")
        ;((o = Y.Kr),
          (l = "composer.openProjectPicker"),
          (r = u),
          (t = e?.kind === "webview" && (0, Q._Q)(e, "electron")),
          (a[3] = u),
          (a[4] = t),
          (a[5] = o),
          (a[6] = l),
          (a[7] = r))
      } else ((t = a[4]), (o = a[5]), (l = a[6]), (r = a[7]))
      return (
        a[8] !== t ? ((i = { enabled: t, priority: "fallback" }), (a[8] = t), (a[9] = i)) : (i = a[9]),
        o(l, r, i),
        null
      )
    }
    var Z = t("pkoC"),
      J = t.n(Z),
      $ = t("KUdL"),
      X = t.n($),
      ee = t("uq3k"),
      en = t("rljs"),
      et = t("ygO2"),
      eo = t("wC5i"),
      es = t("YYs9"),
      el = t("m8VT"),
      er = t("YYX4"),
      ei = t("wsIu"),
      ea = t("kdqP"),
      ec = t("qWhI"),
      ed = t("Uj87"),
      eu = t("aAWW")
    function em(e) {
      let n,
        t,
        l = (0, s.c)(5),
        { searchQuery: r, children: i, reserveSearchSpace: a } = e,
        c = (void 0 === a || a) && r.trim() ? "fixed" : "unbounded"
      return (
        l[0] !== i
          ? ((n = (0, o.jsx)("div", { "data-menu-preserve-search-focus": !0, children: i })), (l[0] = i), (l[1] = n))
          : (n = l[1]),
        l[2] !== c || l[3] !== n
          ? ((t = (0, o.jsx)(ei.Y, {
              className: "vertical-scroll-fade-mask [--edge-fade-distance:1.5rem]",
              height: c,
              onScrollCapture: eu.e,
              children: n,
            })),
            (l[2] = c),
            (l[3] = n),
            (l[4] = t))
          : (t = l[4]),
        t
      )
    }
    function eh(e) {
      let n,
        t = (0, s.c)(10),
        {
          label: l,
          icon: r,
          flat: i,
          showSearch: a,
          searchPlaceholder: c,
          searchQuery: d,
          onSearchQueryChange: u,
          onSelect: m,
          children: h,
        } = e,
        f = void 0 !== i && i,
        g = void 0 === a || a
      return (
        t[0] !== h ||
        t[1] !== f ||
        t[2] !== r ||
        t[3] !== l ||
        t[4] !== u ||
        t[5] !== m ||
        t[6] !== c ||
        t[7] !== d ||
        t[8] !== g
          ? ((n = f
              ? (0, o.jsx)(o.Fragment, { children: h })
              : (0, o.jsxs)(I.ms.FlyoutSubmenuItem, {
                  alignToParentBottom: !0,
                  label: l,
                  LeftIcon: r,
                  contentWidth: "panel",
                  onSelect: m,
                  onOpenChange: () => u(""),
                  children: [
                    g
                      ? (0, o.jsxs)(o.Fragment, {
                          children: [
                            (0, o.jsx)(I.ms.SearchInput, {
                              autoFocus: !1,
                              "aria-label": c,
                              placeholder: c,
                              value: d,
                              onChange: (e) => u(e.target.value),
                            }),
                            (0, o.jsx)(I.ms.Separator, {}),
                          ],
                        })
                      : null,
                    (0, o.jsx)(em, { searchQuery: d, children: h }),
                  ],
                })),
            (t[0] = h),
            (t[1] = f),
            (t[2] = r),
            (t[3] = l),
            (t[4] = u),
            (t[5] = m),
            (t[6] = c),
            (t[7] = d),
            (t[8] = g),
            (t[9] = n))
          : (n = t[9]),
        n
      )
    }
    var ef = t("Cybu")
    function eg(e) {
      let n,
        t,
        l,
        r,
        i = (0, s.c)(15),
        {
          selection: a,
          cloud: c,
          onRemoteSelected: d,
          onManageRemote: m,
          searchQuery: g,
          onContextMenuOpenChange: x,
          onRequestClose: j,
        } = e,
        k = (0, u.gh)(D.GD),
        S = (0, p.A)(),
        [y, b] = (0, f.useState)(""),
        C = (0, u.Ul)(null != d ? F.u8 : null),
        A = c?.onComputersSelected,
        T = (0, u.Ul)((0, u.Ul)(P.Sb) && null != A && c?.computerItems == null ? es.bh : null),
        U = (0, u._U)(w.FD, (0, u.Ul)(B.S)),
        L = (0, u._U)(ef.P5, "ssh"),
        N = (0, u.Ul)(ef.u$)
      i[0] !== L
        ? ((n = (e) => {
            let n = L.indexOf(e.hostId)
            return n < 0 ? 1 / 0 : n
          }),
          (i[0] = L),
          (i[1] = n))
        : (n = i[1])
      let [_, E] = J()(X()(C?.filter(ex), n), h.tPs),
        R = T?.data?.filter(eo.v),
        W = E.length + (R?.length ?? 0),
        O = (null != d && null == C) || T?.isLoading === !0,
        z = g.trim(),
        V = z || y.trim(),
        G = (0, er.q)(V),
        Q = E.filter((e) => "" === V || G(e.displayName) > 0),
        q = (R?.length ?? 0) > 0,
        K = R?.some((e) => "" === V || G(e.displayName) > 0),
        Y = N?.type === "ssh" ? E.find((e) => e.hostId === N.targetId) : void 0,
        H = N?.type === "computer" ? R?.find((e) => e.environmentId === N.targetId) : void 0,
        Z = (0, u._U)(null != Y ? ea.eE : null, Y?.hostId ?? ""),
        $ = "remote" === a.kind && E.some((e) => e.hostId === a.hostId),
        ee = $ || "computer" === a.kind ? a.name : (Y?.displayName ?? H?.displayName)
      if (null != Y && null == Z && null != d)
        t = () => {
          ;(d(Y.hostId), j())
        }
      else if (null != A && H?.status === "connected" && !1 !== H.canUseForTasks)
        t = () => {
          ;(A([H.environmentId]), j())
        }
      else if (
        c?.computerItems != null &&
        null == c.environmentSelection &&
        !0 !== c.allowEnvironments &&
        null != c.onDefaultSelected
      ) {
        let e
        ;(i[2] !== c || i[3] !== j
          ? ((e = () => {
              ;(c.onDefaultSelected?.(), j())
            }),
            (i[2] = c),
            (i[3] = j),
            (i[4] = e))
          : (e = i[4]),
          (t = e))
      }
      let en =
          null != d && Q.length > 0
            ? Q.map((e) =>
                (0, o.jsx)(
                  eS,
                  { connection: e, selected: "remote" === a.kind && a.hostId === e.hostId, onSelected: d, onManage: m },
                  e.hostId,
                ),
              )
            : null,
        et =
          W > 0 || O || T?.isError || c?.computerItems != null
            ? (0, o.jsxs)(eh, {
                onSelect: t,
                flat: "" !== z,
                showSearch: W > 5,
                searchQuery: y,
                onSearchQueryChange: b,
                searchPlaceholder:
                  c?.environmentSelection == null
                    ? S.formatMessage({
                        id: "composer.newTask.workOnRemoteComputer",
                        defaultMessage: "Work on a remote computer",
                      })
                    : S.formatMessage({
                        id: "composer.newTask.searchRemotes",
                        defaultMessage: "Search remote computers",
                      }),
                label: (0, o.jsxs)("div", {
                  className: "flex min-w-0 items-center gap-1",
                  children: [
                    null,
                    (0, o.jsx)(o.Fragment, {
                      children:
                        null == ee
                          ? (0, o.jsx)(v.A, { id: "composer.newTask.remoteGroup", defaultMessage: "Remote" })
                          : (0, o.jsx)(v.A, {
                              id: "composer.newTask.otherDevicesWithDevice",
                              defaultMessage: "<group>Remote</group> <device>{deviceName}</device>",
                              values: { deviceName: ee, group: ep, device: ev },
                            }),
                    }),
                  ],
                }),
                icon: M.zYJ,
                children: [
                  (0, o.jsxs)(ei.Y, {
                    className: "vertical-scroll-fade-mask [--edge-fade-distance:1.5rem]",
                    height: V ? "unbounded" : "max",
                    children: [
                      null != d && null == C ? (0, o.jsx)(el.h, {}) : null,
                      !q && en,
                      c?.computerItems?.(V, x),
                      null != A && null != T && (K || T.isLoading || T.isError)
                        ? (0, o.jsx)(ec.e, {
                            searchQuery: V,
                            environments: R,
                            explainCloudExecution: q,
                            isLoading: T.isLoading,
                            isError: T.isError,
                            onRetry: () => {
                              ;(0, es.MU)(k)
                            },
                            selectedIds: "computer" === a.kind ? U : [],
                            singleSelection: !0,
                            onSelectionChange: A,
                          })
                        : null,
                      q && en && (0, o.jsx)(ej, { hasSelection: $, searching: "" !== V, children: en }),
                      "" !== z || "" === V || O || T?.isError || 0 !== Q.length || K || c?.computerItems != null
                        ? null
                        : (0, o.jsx)(I.ms.Message, {
                            compact: !0,
                            children: (0, o.jsx)(v.A, {
                              id: "composer.newTask.noMatchingRemoteComputers",
                              defaultMessage: "No matching remote computers",
                            }),
                          }),
                    ],
                  }),
                  "" === V
                    ? (0, o.jsxs)(o.Fragment, {
                        children: [
                          (0, o.jsx)(I.ms.Separator, {}),
                          (0, o.jsx)(I.ms.Item, {
                            LeftIcon: M.dqq,
                            onSelect: () => m(),
                            children: (0, o.jsx)(v.A, {
                              id: "composer.newTask.manageRemote",
                              defaultMessage: "Manage",
                            }),
                          }),
                        ],
                      })
                    : null,
                ],
              })
            : null
      return (
        i[5] !== m || i[6] !== d || i[7] !== g || i[8] !== a.hostId || i[9] !== a.kind || i[10] !== _
          ? ((l =
              _.length > 0 && null != d
                ? (0, o.jsx)(ek, {
                    connections: _,
                    searchQuery: g,
                    selectedHostId: "remote" === a.kind ? a.hostId : void 0,
                    onSelected: d,
                    onManage: m,
                  })
                : null),
            (i[5] = m),
            (i[6] = d),
            (i[7] = g),
            (i[8] = a.hostId),
            (i[9] = a.kind),
            (i[10] = _),
            (i[11] = l))
          : (l = i[11]),
        i[12] !== et || i[13] !== l
          ? ((r = (0, o.jsxs)(o.Fragment, { children: [et, l] })), (i[12] = et), (i[13] = l), (i[14] = r))
          : (r = i[14]),
        r
      )
    }
    function ep(e) {
      return (0, o.jsx)("span", { children: e })
    }
    function ev(e) {
      return (0, o.jsx)("span", { className: "truncate text-sm text-codex-description", children: e })
    }
    function ex(e) {
      return e.autoConnect
    }
    function ej(e) {
      let n,
        t,
        l,
        r = (0, s.c)(8),
        { hasSelection: i, searching: a, children: c } = e,
        [d, u] = (0, f.useState)(),
        m = d ?? i,
        h = m ? M.Aq_ : M.uM3
      r[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = (0, o.jsx)(v.A, { id: "composer.newTask.runAgentOnDevice", defaultMessage: "Run agent on device" })),
          (r[0] = n))
        : (n = r[0])
      let g = n
      r[1] !== h || r[2] !== m || r[3] !== a
        ? ((t = a
            ? (0, o.jsx)(I.ms.SectionLabel, { children: g })
            : (0, o.jsx)(I.ms.Item, {
                "aria-expanded": m,
                onSelect: (e) => {
                  ;(e.preventDefault(), u(!m))
                },
                children: (0, o.jsxs)("span", {
                  className: "flex items-center gap-1 text-codex-description",
                  children: [g, (0, o.jsx)(h, { "aria-hidden": !0, "data-rtl-flip": "" })],
                }),
              })),
          (r[1] = h),
          (r[2] = m),
          (r[3] = a),
          (r[4] = t))
        : (t = r[4])
      let p = (m || a) && c
      return (
        r[5] !== t || r[6] !== p
          ? ((l = (0, o.jsxs)(o.Fragment, { children: [t, p] })), (r[5] = t), (r[6] = p), (r[7] = l))
          : (l = r[7]),
        l
      )
    }
    function ek(e) {
      let n,
        t,
        l,
        r,
        i,
        a,
        c,
        d,
        u,
        m,
        h,
        g,
        x,
        j,
        k,
        S,
        y,
        b,
        w,
        C = (0, s.c)(55),
        { connections: A, searchQuery: T, selectedHostId: U, onSelected: L, onManage: N } = e,
        _ = (0, p.A)(),
        [P, E] = (0, f.useState)("")
      C[0] !== T ? ((n = T.trim()), (C[0] = T), (C[1] = n)) : (n = C[1])
      let R = "" !== n,
        F = R ? T : P
      if (
        C[2] !== A ||
        C[3] !== R ||
        C[4] !== _ ||
        C[5] !== N ||
        C[6] !== L ||
        C[7] !== U ||
        C[8] !== P ||
        C[9] !== F
      ) {
        let e
        i = F.trim()
        let n = (0, er.q)(i)
        ;((r = A.filter((e) => "" === i || n(e.displayName) > 0)),
          (l = eh),
          C[24] === Symbol.for("react.memo_cache_sentinel")
            ? ((g = (0, o.jsx)("span", {
                className: "flex h-lh items-center",
                children: (0, o.jsx)("span", {
                  className: "text-cap-trim",
                  children: (0, o.jsx)(v.A, { id: "composer.newTask.sshGroup", defaultMessage: "SSH" }),
                }),
              })),
              (C[24] = g))
            : (g = C[24]),
          (x = M.ZEl),
          (j = R),
          (k = A.length > 5),
          (a = P),
          (c = E),
          C[25] !== _
            ? ((d = _.formatMessage({ id: "composer.newTask.workViaSsh", defaultMessage: "Work via SSH" })),
              (C[25] = _),
              (C[26] = d))
            : (d = C[26]),
          (t = ei.Y),
          (u = "vertical-scroll-fade-mask [--edge-fade-distance:1.5rem]"),
          (m = i ? "unbounded" : "max"),
          C[27] !== N || C[28] !== L || C[29] !== U
            ? ((e = (e) =>
                (0, o.jsx)(eS, { connection: e, selected: U === e.hostId, onSelected: L, onManage: N }, e.hostId)),
              (C[27] = N),
              (C[28] = L),
              (C[29] = U),
              (C[30] = e))
            : (e = C[30]),
          (h = r.map(e)),
          (C[2] = A),
          (C[3] = R),
          (C[4] = _),
          (C[5] = N),
          (C[6] = L),
          (C[7] = U),
          (C[8] = P),
          (C[9] = F),
          (C[10] = t),
          (C[11] = l),
          (C[12] = r),
          (C[13] = i),
          (C[14] = a),
          (C[15] = c),
          (C[16] = d),
          (C[17] = u),
          (C[18] = m),
          (C[19] = h),
          (C[20] = g),
          (C[21] = x),
          (C[22] = j),
          (C[23] = k))
      } else
        ((t = C[10]),
          (l = C[11]),
          (r = C[12]),
          (i = C[13]),
          (a = C[14]),
          (c = C[15]),
          (d = C[16]),
          (u = C[17]),
          (m = C[18]),
          (h = C[19]),
          (g = C[20]),
          (x = C[21]),
          (j = C[22]),
          (k = C[23]))
      return (
        C[31] !== R || C[32] !== r
          ? ((S =
              R || 0 !== r.length
                ? null
                : (0, o.jsx)(I.ms.Message, {
                    compact: !0,
                    children: (0, o.jsx)(v.A, {
                      id: "composer.newTask.noMatchingSshHosts",
                      defaultMessage: "No matching SSH hosts",
                    }),
                  })),
            (C[31] = R),
            (C[32] = r),
            (C[33] = S))
          : (S = C[33]),
        C[34] !== t || C[35] !== S || C[36] !== u || C[37] !== m || C[38] !== h
          ? ((y = (0, o.jsxs)(t, { className: u, height: m, children: [h, S] })),
            (C[34] = t),
            (C[35] = S),
            (C[36] = u),
            (C[37] = m),
            (C[38] = h),
            (C[39] = y))
          : (y = C[39]),
        C[40] !== A[0] || C[41] !== N || C[42] !== i
          ? ((b = i
              ? null
              : (0, o.jsxs)(o.Fragment, {
                  children: [
                    (0, o.jsx)(I.ms.Separator, {}),
                    (0, o.jsx)(I.ms.Item, {
                      LeftIcon: M.dqq,
                      onSelect: () => N(A[0]),
                      children: (0, o.jsx)(v.A, { id: "composer.newTask.manageSsh", defaultMessage: "Manage" }),
                    }),
                  ],
                })),
            (C[40] = A[0]),
            (C[41] = N),
            (C[42] = i),
            (C[43] = b))
          : (b = C[43]),
        C[44] !== l ||
        C[45] !== a ||
        C[46] !== c ||
        C[47] !== d ||
        C[48] !== y ||
        C[49] !== b ||
        C[50] !== g ||
        C[51] !== x ||
        C[52] !== j ||
        C[53] !== k
          ? ((w = (0, o.jsxs)(l, {
              label: g,
              icon: x,
              flat: j,
              showSearch: k,
              searchQuery: a,
              onSearchQueryChange: c,
              searchPlaceholder: d,
              children: [y, b],
            })),
            (C[44] = l),
            (C[45] = a),
            (C[46] = c),
            (C[47] = d),
            (C[48] = y),
            (C[49] = b),
            (C[50] = g),
            (C[51] = x),
            (C[52] = j),
            (C[53] = k),
            (C[54] = w))
          : (w = C[54]),
        w
      )
    }
    function eS(e) {
      let n,
        t,
        l,
        r,
        i = (0, s.c)(22),
        { connection: a, selected: c, onSelected: d, onManage: m } = e,
        f = (0, u._U)(k.y2, a.hostId),
        g = (0, u._U)(ea.eE, a.hostId),
        p = (0, h.tPs)(a) ? "ssh" : a.source,
        v = null != g,
        x = null != g,
        j = null == g && "error" === f,
        S = null != g ? "w-56 text-start" : void 0
      ;(i[0] !== a || i[1] !== g || i[2] !== m || i[3] !== f
        ? ((n =
            g ??
            ("error" === f || "connecting" === f
              ? (0, o.jsx)(ey, { hostId: a.hostId, state: f, onManage: () => m(a) })
              : void 0)),
          (i[0] = a),
          (i[1] = g),
          (i[2] = m),
          (i[3] = f),
          (i[4] = n))
        : (n = i[4]),
        i[5] !== a
          ? ((t = (0, h.tPs)(a) ? (0, o.jsx)(R.z, { hostId: a.hostId, size: 16 }) : void 0), (i[5] = a), (i[6] = t))
          : (t = i[6]))
      let y = c ? M.ALZ : void 0
      i[7] !== a.hostId || i[8] !== d
        ? ((l = () => d(a.hostId)), (i[7] = a.hostId), (i[8] = d), (i[9] = l))
        : (l = i[9])
      let I = a.displayName ?? a.hostId
      return (
        i[10] !== f ||
        i[11] !== p ||
        i[12] !== I ||
        i[13] !== v ||
        i[14] !== x ||
        i[15] !== j ||
        i[16] !== S ||
        i[17] !== n ||
        i[18] !== t ||
        i[19] !== y ||
        i[20] !== l
          ? ((r = (0, o.jsx)(ed.MJ, {
              connectionType: p,
              status: f,
              disabled: v,
              focusableWhenDisabled: !0,
              isTaskAccessBlocked: x,
              tooltipInteractive: j,
              tooltipTextClassName: S,
              tooltipText: n,
              leftIcon: t,
              RightIcon: y,
              onSelect: l,
              children: I,
            })),
            (i[10] = f),
            (i[11] = p),
            (i[12] = I),
            (i[13] = v),
            (i[14] = x),
            (i[15] = j),
            (i[16] = S),
            (i[17] = n),
            (i[18] = t),
            (i[19] = y),
            (i[20] = l),
            (i[21] = r))
          : (r = i[21]),
        r
      )
    }
    function ey(e) {
      let n,
        t,
        l,
        r,
        i = (0, s.c)(21),
        { hostId: a, state: c, onManage: d } = e,
        m = (0, p.A)(),
        h = (0, u._U)(en.LH, a),
        f = (0, z.Qz)(a)
      i[0] !== h || i[1] !== f.kind || i[2] !== m || i[3] !== c
        ? ((n = (0, ee.J)(m, {
            canLogin: !1,
            error: h,
            hostKind: f.kind,
            state: c,
            surface: "connection-status-badge",
          })),
          (i[0] = h),
          (i[1] = f.kind),
          (i[2] = m),
          (i[3] = c),
          (i[4] = n))
        : (n = i[4])
      let { action: g, label: x } = n
      if (g?.kind === "reconnect") {
        let e
        ;(i[5] !== g.label || i[6] !== f.kind || i[7] !== a
          ? ((e = (0, o.jsx)(j.Q9, { hostId: a, hostKind: f.kind, label: g.label })),
            (i[5] = g.label),
            (i[6] = f.kind),
            (i[7] = a),
            (i[8] = e))
          : (e = i[8]),
          (t = e))
      } else if (null != g && "error" === c) {
        let e, n, s
        ;(i[9] !== d
          ? ((e = (e) => {
              ;(e.preventDefault(), e.stopPropagation(), d())
            }),
            (i[9] = d),
            (i[10] = e))
          : (e = i[10]),
          i[11] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, o.jsx)(v.A, { id: "composer.newTask.manageRemote", defaultMessage: "Manage" })), (i[11] = n))
            : (n = i[11]),
          i[12] !== e
            ? ((s = (0, o.jsx)(et.$, { color: "ghost", onClick: e, children: n })), (i[12] = e), (i[13] = s))
            : (s = i[13]),
          (t = s))
      }
      return (
        i[14] !== h?.code || i[15] !== x || i[16] !== c
          ? ((l =
              h?.code === "connection-failed" && "error" === c
                ? (0, o.jsx)(v.A, {
                    id: "composer.newTask.remoteConnectionFailed",
                    defaultMessage: "Connection failed",
                  })
                : x),
            (i[14] = h?.code),
            (i[15] = x),
            (i[16] = c),
            (i[17] = l))
          : (l = i[17]),
        i[18] !== t || i[19] !== l
          ? ((r = (0, o.jsxs)(o.Fragment, { children: [l, t] })), (i[18] = t), (i[19] = l), (i[20] = r))
          : (r = i[20]),
        r
      )
    }
    function eI(e) {
      let n,
        t,
        l,
        r,
        m,
        S,
        w,
        C,
        L,
        B,
        V,
        Q,
        q,
        K,
        Y,
        Z,
        J,
        $,
        X,
        ee,
        en,
        et,
        eo,
        es,
        el,
        er,
        ei,
        ea,
        ec,
        ed,
        eu,
        eh,
        ef,
        ep,
        ev,
        ex,
        ej,
        ek = (0, s.c)(195),
        {
          selection: eS,
          registerOpenCommand: ey,
          presentation: eI,
          onLocalSelected: eU,
          localDisabledReason: eL,
          cloud: eN,
          onRemoteSelected: e_,
          open: eP,
          onOpenChange: eE,
          disabled: eR,
          modal: eF,
          onCloseAutoFocus: eB,
        } = e,
        eD = void 0 === eI ? "inline" : eI,
        eW = (0, u.gh)(D.GD),
        eO = (0, p.A)(),
        ez = void 0 !== ey && ey && !eR && null == eP,
        eV = (0, u.Ul)(eN?.onComputersSelected != null && null == eN.computerItems && !1 !== eN.allowComputers && G.k5),
        eG = (0, x.Zp)(),
        eQ = "remote" === eS.kind ? eS.hostId : void 0,
        eq = (0, u._U)(null == eQ ? null : W.fm, eQ ?? z.fI),
        eK = (0, u._U)(null == eQ ? null : k.y2, eQ ?? z.fI),
        eY = (0, u.Ul)(null == eQ ? null : F.u8)?.find((e) => e.hostId === eQ),
        eH = "computer" === eS.kind ? eS.connected : null != eQ && "connected" === eK && eY?.autoConnect === !0,
        eZ = null != e_ && eY?.autoConnect !== !1 && ("connecting" === eK || "restarting" === eK)
      ek[0] !== eQ || ek[1] !== e_
        ? ((n =
            null != eQ && null != e_
              ? (0, o.jsx)(j.r0, { hostId: eQ, interactive: !1, showConnectedState: !1, showDisabledState: !0 })
              : null),
          (ek[0] = eQ),
          (ek[1] = e_),
          (ek[2] = n))
        : (n = ek[2])
      let eJ = n,
        [e$, eX] = (0, f.useState)(""),
        [e0, e1] = (0, f.useState)("")
      ek[3] !== e$ ? ((t = e$.trim()), (ek[3] = e$), (ek[4] = t)) : (t = ek[4])
      let e2 = "" !== t,
        [e5, e3] = (0, f.useState)(!1),
        e7 = (0, u.Ul)(P.Sb),
        e4 =
          eN?.allowComputers !== !1 &&
          (null != e_ || eN?.computerItems != null || (e7 && eN?.onComputersSelected != null)),
        e6 = null != eN && !1 !== eN.allowEnvironments && (null == eN.computerItems || !0 === eN.allowEnvironments),
        e8 = e4 && eN?.computerItems != null && null == eN.environmentSelection && !e6
      ek[5] !== eO
        ? ((l = eO.formatMessage({ id: "composer.newTask.location", defaultMessage: "Location" })),
          (ek[5] = eO),
          (ek[6] = l))
        : (l = ek[6])
      let e9 = l
      ek[7] !== eO
        ? ((r = eO.formatMessage({ id: "composer.newTask.thisComputer", defaultMessage: "This computer" })),
          (ek[7] = eO),
          (ek[8] = r))
        : (r = ek[8])
      let ne = r
      if (
        ek[9] !== eN ||
        ek[10] !== eH ||
        ek[11] !== eJ ||
        ek[12] !== e5 ||
        ek[13] !== eR ||
        ek[14] !== e0 ||
        ek[15] !== eq?.kind ||
        ek[16] !== eQ ||
        ek[17] !== eO ||
        ek[18] !== e2 ||
        ek[19] !== eL ||
        ek[20] !== ne ||
        ek[21] !== e9 ||
        ek[22] !== eF ||
        ek[23] !== eB ||
        ek[24] !== eU ||
        ek[25] !== eE ||
        ek[26] !== eP ||
        ek[27] !== ez ||
        ek[28] !== eD ||
        ek[29] !== eW ||
        ek[30] !== e$ ||
        ek[31] !== eS.environmentId ||
        ek[32] !== eS.environmentKind ||
        ek[33] !== eS.kind ||
        ek[34] !== eS.name ||
        ek[35] !== eZ ||
        ek[36] !== e6 ||
        ek[37] !== e8
      ) {
        let e,
          n,
          t,
          s,
          l,
          r,
          u,
          h,
          f = eO.formatMessage({ id: "composer.newTask.defaultCloud", defaultMessage: "Cloud" })
        ;(ek[64] !== eN?.onBlankSelected || ek[65] !== e0 || ek[66] !== eO || ek[67] !== e2 || ek[68] !== e$
          ? ((L = eO.formatMessage({ id: "composer.newTask.blankEnvironment", defaultMessage: "Default environment" })),
            (C = e2 ? e$ : e0),
            (e = eN?.onBlankSelected != null && L.toLocaleLowerCase().includes(C.trim().toLocaleLowerCase())),
            (ek[64] = eN?.onBlankSelected),
            (ek[65] = e0),
            (ek[66] = eO),
            (ek[67] = e2),
            (ek[68] = e$),
            (ek[69] = C),
            (ek[70] = L),
            (ek[71] = e))
          : ((C = ek[69]), (L = ek[70]), (e = ek[71])),
          (V = e))
        let g = eS.name
        if (
          ((w = "cloud" === eS.kind && null == eS.name && eN?.onBlankSelected != null && !1 !== eN.isBlankSelected),
          "no-computer" === eS.kind || (eN?.environmentSelection != null && "cloud" === eS.kind && null == eS.name))
        ) {
          let e
          ;(ek[72] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, o.jsx)(v.A, {
                id: "composer.newTask.cloudWithoutEnvironmentLabel",
                defaultMessage: "Cloud <environment>No environment</environment>",
                values: { environment: ew },
              })),
              (ek[72] = e))
            : (e = ek[72]),
            (g = e))
        }
        ek[73] !== eO || ek[74] !== e8
          ? ((n = e8
              ? eO.formatMessage({ id: "composer.team.searchPlaceholder", defaultMessage: "Search" })
              : eO.formatMessage({ id: "composer.newTask.searchLocations", defaultMessage: "Search locations" })),
            (ek[73] = eO),
            (ek[74] = e8),
            (ek[75] = n))
          : (n = ek[75])
        let p = n
        if (
          (ek[76] !== eE || ek[77] !== eW || ek[78] !== e6
            ? ((t = function (e) {
                ;(null != e && e6 && (0, _.Nb)(eW).catch(eM), eX(""), eE(e))
              }),
              (ek[76] = eE),
              (ek[77] = eW),
              (ek[78] = e6),
              (ek[79] = t))
            : (t = ek[79]),
          (B = t),
          eZ)
        )
          s = eJ
        else if (eq?.kind === "ssh" && null != eQ) {
          let e
          ;(ek[80] !== eQ
            ? ((e = (0, o.jsx)(R.z, { hostId: eQ, size: 16 })), (ek[80] = eQ), (ek[81] = e))
            : (e = ek[81]),
            (s = e))
        } else if ("computer" === eS.kind && null != eS.environmentId) {
          let e
          ;(ek[82] !== eS.environmentId
            ? ((e = (0, o.jsx)(E.K, { environmentId: eS.environmentId })), (ek[82] = eS.environmentId), (ek[83] = e))
            : (e = ek[83]),
            (s = e))
        } else if ("cloud" === eS.kind && null != eS.environmentKind) {
          let e
          ;(ek[84] !== eS.environmentKind
            ? ((e = (0, o.jsx)(A.i, { kind: eS.environmentKind })), (ek[84] = eS.environmentKind), (ek[85] = e))
            : (e = ek[85]),
            (s = e))
        } else {
          let e, n
          ek[86] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = { local: d.g, cloud: i.f, remote: c.t, computer: c.t, "no-computer": i.f }), (ek[86] = e))
            : (e = ek[86])
          let t = e[eS.kind]
          ;(ek[87] !== t
            ? ((n = (0, o.jsx)(b.I, { asset: t, alignment: "primary" })), (ek[87] = t), (ek[88] = n))
            : (n = ek[88]),
            (s = n))
        }
        ;((S = I.Ab),
          (K = eR),
          (Y = eF),
          (Z = "location" === eP),
          ek[89] !== e5 || ek[90] !== B
            ? ((J = (e) => {
                ;(e || !e5) && B(e ? "location" : null)
              }),
              (ek[89] = e5),
              (ek[90] = B),
              (ek[91] = J))
            : (J = ek[91]),
          ($ = eb),
          ek[92] !== e5
            ? ((X = (e) => {
                e5 && e.preventDefault()
              }),
              (ek[92] = e5),
              (ek[93] = X))
            : (X = ek[93]),
          (ee = eB),
          (en = "start"),
          (et = "workspace"),
          (eo = e8 ? "compact" : "wide"),
          (es = e8 ? "single-line" : void 0),
          ek[94] !== eH || ek[95] !== s
            ? ((l = (0, o.jsx)(y.o, { badgeEnabled: eH, position: "bottom-right", color: "bg-green", children: s })),
              (ek[94] = eH),
              (ek[95] = s),
              (ek[96] = l))
            : (l = ek[96]))
        let x = e8 ? "none" : "chevron"
        ek[97] !== w || ek[98] !== L || ek[99] !== ne || ek[100] !== eS.kind || ek[101] !== g
          ? ((r = w
              ? L
              : (g ??
                ("local" === eS.kind
                  ? ne
                  : (0, o.jsx)(v.A, { id: "composer.newTask.chooseLocation", defaultMessage: "Choose location" })))),
            (ek[97] = w),
            (ek[98] = L),
            (ek[99] = ne),
            (ek[100] = eS.kind),
            (ek[101] = g),
            (ek[102] = r))
          : (r = ek[102])
        let j = eZ ? null : eJ
        ;(ek[103] !== eR ||
        ek[104] !== e9 ||
        ek[105] !== ez ||
        ek[106] !== eD ||
        ek[107] !== l ||
        ek[108] !== x ||
        ek[109] !== r ||
        ek[110] !== j
          ? ((el = (0, o.jsx)(eC, {
              openCommandEnabled: ez,
              "aria-label": e9,
              disabled: eR,
              categoryLabel: null,
              presentation: eD,
              menuCategoryLabel: e9,
              collapse: "none",
              icon: l,
              indicator: x,
              value: r,
              valueClassName: "max-w-60",
              status: j,
            })),
            (ek[103] = eR),
            (ek[104] = e9),
            (ek[105] = ez),
            (ek[106] = eD),
            (ek[107] = l),
            (ek[108] = x),
            (ek[109] = r),
            (ek[110] = j),
            (ek[111] = el))
          : (el = ek[111]),
          ek[112] !== eN?.environmentSelection || ek[113] !== eO || ek[114] !== p || ek[115] !== e8
            ? ((u =
                e8 || eN?.environmentSelection != null
                  ? p
                  : eO.formatMessage({ id: "composer.newTask.searchCloudPlaceholder", defaultMessage: "Work in" })),
              (ek[112] = eN?.environmentSelection),
              (ek[113] = eO),
              (ek[114] = p),
              (ek[115] = e8),
              (ek[116] = u))
            : (u = ek[116]),
          ek[117] === Symbol.for("react.memo_cache_sentinel")
            ? ((h = (e) => eX(e.target.value)), (ek[117] = h))
            : (h = ek[117]),
          ek[118] !== p || ek[119] !== e$ || ek[120] !== u
            ? ((er = (0, o.jsx)(I.ms.SearchInput, {
                autoFocus: !1,
                "aria-label": p,
                placeholder: u,
                value: e$,
                onChange: h,
              })),
              (ek[118] = p),
              (ek[119] = e$),
              (ek[120] = u),
              (ek[121] = er))
            : (er = ek[121]),
          ek[122] === Symbol.for("react.memo_cache_sentinel")
            ? ((ei = (0, o.jsx)(I.ms.Separator, {})), (ek[122] = ei))
            : (ei = ek[122]),
          (m = em),
          (ea = e$),
          (ec = !e8),
          ek[123] !== eN || ek[124] !== e$ || ek[125] !== e8
            ? ((ed =
                e8 && null != eN.computerItems
                  ? (0, o.jsxs)(o.Fragment, {
                      children: [
                        eN.computerItems(e$, e3),
                        null != eN.onManageComputers
                          ? (0, o.jsxs)(o.Fragment, {
                              children: [
                                (0, o.jsx)(I.ms.Separator, {}),
                                (0, o.jsx)(I.ms.Item, {
                                  leftIconAsset: a.T,
                                  onSelect: eN.onManageComputers,
                                  children: (0, o.jsx)(v.A, {
                                    id: "composer.newTask.manageComputers",
                                    defaultMessage: "Manage",
                                  }),
                                }),
                              ],
                            })
                          : null,
                      ],
                    })
                  : null),
              (ek[123] = eN),
              (ek[124] = e$),
              (ek[125] = e8),
              (ek[126] = ed))
            : (ed = ek[126]),
          ek[127] !== eL || ek[128] !== ne || ek[129] !== eU || ek[130] !== e$ || ek[131] !== eS.kind
            ? ((Q =
                null != eU && ne.toLocaleLowerCase().includes(e$.trim().toLocaleLowerCase())
                  ? (0, o.jsx)(I.ms.Item, {
                      leftIconAsset: d.g,
                      RightIcon: "local" === eS.kind ? M.ALZ : void 0,
                      disabled: null != eL,
                      tooltipText: eL,
                      onSelect: eU,
                      children: ne,
                    })
                  : null),
              (ek[127] = eL),
              (ek[128] = ne),
              (ek[129] = eU),
              (ek[130] = e$),
              (ek[131] = eS.kind),
              (ek[132] = Q))
            : (Q = ek[132]),
          (q =
            !e6 && eN?.onDefaultSelected != null && !e8 && f.toLocaleLowerCase().includes(e$.trim().toLocaleLowerCase())
              ? (0, o.jsx)(I.ms.Item, { LeftIcon: M.LL7, onSelect: eN.onDefaultSelected, children: f })
              : null),
          (ek[9] = eN),
          (ek[10] = eH),
          (ek[11] = eJ),
          (ek[12] = e5),
          (ek[13] = eR),
          (ek[14] = e0),
          (ek[15] = eq?.kind),
          (ek[16] = eQ),
          (ek[17] = eO),
          (ek[18] = e2),
          (ek[19] = eL),
          (ek[20] = ne),
          (ek[21] = e9),
          (ek[22] = eF),
          (ek[23] = eB),
          (ek[24] = eU),
          (ek[25] = eE),
          (ek[26] = eP),
          (ek[27] = ez),
          (ek[28] = eD),
          (ek[29] = eW),
          (ek[30] = e$),
          (ek[31] = eS.environmentId),
          (ek[32] = eS.environmentKind),
          (ek[33] = eS.kind),
          (ek[34] = eS.name),
          (ek[35] = eZ),
          (ek[36] = e6),
          (ek[37] = e8),
          (ek[38] = m),
          (ek[39] = S),
          (ek[40] = w),
          (ek[41] = C),
          (ek[42] = L),
          (ek[43] = B),
          (ek[44] = V),
          (ek[45] = Q),
          (ek[46] = q),
          (ek[47] = K),
          (ek[48] = Y),
          (ek[49] = Z),
          (ek[50] = J),
          (ek[51] = $),
          (ek[52] = X),
          (ek[53] = ee),
          (ek[54] = en),
          (ek[55] = et),
          (ek[56] = eo),
          (ek[57] = es),
          (ek[58] = el),
          (ek[59] = er),
          (ek[60] = ei),
          (ek[61] = ea),
          (ek[62] = ec),
          (ek[63] = ed))
      } else
        ((m = ek[38]),
          (S = ek[39]),
          (w = ek[40]),
          (C = ek[41]),
          (L = ek[42]),
          (B = ek[43]),
          (V = ek[44]),
          (Q = ek[45]),
          (q = ek[46]),
          (K = ek[47]),
          (Y = ek[48]),
          (Z = ek[49]),
          (J = ek[50]),
          ($ = ek[51]),
          (X = ek[52]),
          (ee = ek[53]),
          (en = ek[54]),
          (et = ek[55]),
          (eo = ek[56]),
          (es = ek[57]),
          (el = ek[58]),
          (er = ek[59]),
          (ei = ek[60]),
          (ea = ek[61]),
          (ec = ek[62]),
          (ed = ek[63]))
      ;(ek[133] !== eV ||
      ek[134] !== w ||
      ek[135] !== eN ||
      ek[136] !== C ||
      ek[137] !== L ||
      ek[138] !== e0 ||
      ek[139] !== eO ||
      ek[140] !== e2 ||
      ek[141] !== eG ||
      ek[142] !== eW ||
      ek[143] !== eS ||
      ek[144] !== B ||
      ek[145] !== V ||
      ek[146] !== e6
        ? ((eu = e6
            ? (0, o.jsxs)(eT, {
                selection: eS,
                cloud: eN,
                onRequestClose: () => B(null),
                flat: e2,
                searchQuery: e0,
                onSearchQueryChange: e1,
                searchPlaceholder:
                  null == eN.environmentSelection
                    ? eO.formatMessage({ id: "composer.newTask.workInCloud", defaultMessage: "Work in the cloud" })
                    : eO.formatMessage({
                        id: "composer.newTask.searchEnvironments",
                        defaultMessage: "Search environments",
                      }),
                label: (0, o.jsx)(v.A, { id: "composer.newTask.environmentGroup", defaultMessage: "Cloud" }),
                icon: M.LL7,
                children: [
                  null,
                  null,
                  (0, o.jsx)(T.g, {
                    height: e2 || "" !== e0.trim() ? "unbounded" : "max",
                    header: V
                      ? (0, o.jsx)(I.ms.Item, {
                          leftIcon: (0, o.jsx)(A.i, {
                            kind: "default",
                            className: "opacity-75 group-hover:opacity-100 group-focus:opacity-100",
                          }),
                          RightIcon: w || ("cloud" === eS.kind && "default" === eS.environmentKind) ? M.ALZ : void 0,
                          onSelect: eN.onBlankSelected,
                          children: L,
                        })
                      : null,
                    children: (0, o.jsx)(N.i, {
                      preserveLocalProject: !0,
                      excludeBaseConfig: V,
                      searchQuery: C,
                      collapsedLimit: null != eN.onBlankSelected ? 4 : 5,
                      showEmptyState: !e2 && !V,
                      isSelectionActive: "cloud" === eS.kind,
                      selection: eN.environmentSelection,
                      onBeforeSelected: eN.onBeforeSelected,
                      onSelected: eN.onSelected,
                    }),
                  }),
                  e2 || "" !== e0.trim()
                    ? null
                    : (0, o.jsxs)(o.Fragment, {
                        children: [
                          (0, o.jsx)(I.ms.Separator, {}),
                          (0, o.jsx)(I.ms.Item, {
                            LeftIcon: M.xFs,
                            onSelect: () =>
                              (0, U.h)(eW, {
                                onProviderEnvironmentCreated:
                                  null == eN.environmentSelection ? (e) => eA(eW, eN, e) : void 0,
                              }),
                            children: (0, o.jsx)(v.A, {
                              id: "composer.newTask.createEnvironment",
                              defaultMessage: "Create environment",
                            }),
                          }),
                          (0, o.jsx)(o.Fragment, {
                            children: (0, o.jsx)(I.ms.Item, {
                              leftIconAsset: a.T,
                              onSelect: () => {
                                ;((0, g.flushSync)(() => B(null)),
                                  (0, O.aY)(eW, z.fI),
                                  eG("/settings/local-environments"))
                              },
                              children: (0, o.jsx)(v.A, {
                                id: "composer.newTask.manageEnvironments",
                                defaultMessage: "Manage environments",
                              }),
                            }),
                          }),
                        ],
                      }),
                ],
              })
            : null),
          (ek[133] = eV),
          (ek[134] = w),
          (ek[135] = eN),
          (ek[136] = C),
          (ek[137] = L),
          (ek[138] = e0),
          (ek[139] = eO),
          (ek[140] = e2),
          (ek[141] = eG),
          (ek[142] = eW),
          (ek[143] = eS),
          (ek[144] = B),
          (ek[145] = V),
          (ek[146] = e6),
          (ek[147] = eu))
        : (eu = ek[147]),
        ek[148] !== eV || ek[149] !== eN || ek[150] !== e6
          ? ((eh = null), (ek[148] = eV), (ek[149] = eN), (ek[150] = e6), (ek[151] = eh))
          : (eh = ek[151]),
        ek[152] !== eN ||
        ek[153] !== eG ||
        ek[154] !== e_ ||
        ek[155] !== eW ||
        ek[156] !== e$ ||
        ek[157] !== eS ||
        ek[158] !== B ||
        ek[159] !== e8 ||
        ek[160] !== e4
          ? ((ef =
              !e8 && e4
                ? (0, o.jsx)(eg, {
                    selection: eS,
                    cloud: eN,
                    onRemoteSelected: e_,
                    onManageRemote: (e) => {
                      var n
                      ;(B(null),
                        (0, O.aY)(eW, z.fI),
                        eG(
                          null != (n = e) && (0, h.tPs)(n)
                            ? "/settings/connections/ssh"
                            : n?.source === "wsl"
                              ? "/settings/connections/wsl"
                              : "/settings/connections/devices",
                        ))
                    },
                    searchQuery: e$,
                    onContextMenuOpenChange: e3,
                    onRequestClose: () => B(null),
                  })
                : null),
            (ek[152] = eN),
            (ek[153] = eG),
            (ek[154] = e_),
            (ek[155] = eW),
            (ek[156] = e$),
            (ek[157] = eS),
            (ek[158] = B),
            (ek[159] = e8),
            (ek[160] = e4),
            (ek[161] = ef))
          : (ef = ek[161]),
        ek[162] !== m ||
        ek[163] !== Q ||
        ek[164] !== q ||
        ek[165] !== eu ||
        ek[166] !== eh ||
        ek[167] !== ef ||
        ek[168] !== ea ||
        ek[169] !== ec ||
        ek[170] !== ed
          ? ((ep = (0, o.jsxs)(m, { searchQuery: ea, reserveSearchSpace: ec, children: [ed, Q, q, eu, eh, ef] })),
            (ek[162] = m),
            (ek[163] = Q),
            (ek[164] = q),
            (ek[165] = eu),
            (ek[166] = eh),
            (ek[167] = ef),
            (ek[168] = ea),
            (ek[169] = ec),
            (ek[170] = ed),
            (ek[171] = ep))
          : (ep = ek[171]),
        ek[172] !== S ||
        ek[173] !== K ||
        ek[174] !== Y ||
        ek[175] !== Z ||
        ek[176] !== J ||
        ek[177] !== $ ||
        ek[178] !== X ||
        ek[179] !== ee ||
        ek[180] !== en ||
        ek[181] !== et ||
        ek[182] !== eo ||
        ek[183] !== es ||
        ek[184] !== el ||
        ek[185] !== er ||
        ek[186] !== ei ||
        ek[187] !== ep
          ? ((ev = (0, o.jsxs)(S, {
              disabled: K,
              modal: Y,
              open: Z,
              onOpenChange: J,
              onOpenAutoFocus: $,
              onInteractOutside: X,
              onCloseAutoFocus: ee,
              align: en,
              contentWidth: et,
              contentMaxWidth: eo,
              rowLayout: es,
              triggerButton: el,
              children: [er, ei, ep],
            })),
            (ek[172] = S),
            (ek[173] = K),
            (ek[174] = Y),
            (ek[175] = Z),
            (ek[176] = J),
            (ek[177] = $),
            (ek[178] = X),
            (ek[179] = ee),
            (ek[180] = en),
            (ek[181] = et),
            (ek[182] = eo),
            (ek[183] = es),
            (ek[184] = el),
            (ek[185] = er),
            (ek[186] = ei),
            (ek[187] = ep),
            (ek[188] = ev))
          : (ev = ek[188]))
      let nn = ev
      return (
        ek[189] !== ez || ek[190] !== B
          ? ((ex = ez ? (0, o.jsx)(H, { onOpen: () => B("location") }) : null),
            (ek[189] = ez),
            (ek[190] = B),
            (ek[191] = ex))
          : (ex = ek[191]),
        ek[192] !== nn || ek[193] !== ex
          ? ((ej = (0, o.jsxs)(o.Fragment, { children: [ex, nn] })), (ek[192] = nn), (ek[193] = ex), (ek[194] = ej))
          : (ej = ek[194]),
        ej
      )
    }
    function eb(e) {
      if (e.target instanceof HTMLElement) {
        let n = e.target.querySelector("input")
        null != n && (e.preventDefault(), n.focus())
      }
    }
    function eM() {}
    function ew(e) {
      return (0, o.jsx)("span", { className: "text-secondary", children: e })
    }
    function eC(e) {
      let n,
        t,
        i,
        a,
        c = (0, s.c)(10)
      c[0] !== e
        ? (({ openCommandEnabled: n, ...t } = e), (c[0] = e), (c[1] = n), (c[2] = t))
        : ((n = c[1]), (t = c[2]))
      let d = (0, m.No)((0, l.WT)(n ? S.X1 : null, "composer.openEnvironmentPicker")),
        u = t["aria-label"],
        h = null == d
      return (
        c[3] !== t ? ((i = (0, o.jsx)(V.P, { ...t })), (c[3] = t), (c[4] = i)) : (i = c[4]),
        c[5] !== d || c[6] !== u || c[7] !== h || c[8] !== i
          ? ((a = (0, o.jsx)(r.m, { content: u, shortcut: d, disabled: h, children: i })),
            (c[5] = d),
            (c[6] = u),
            (c[7] = h),
            (c[8] = i),
            (c[9] = a))
          : (a = c[9]),
        a
      )
    }
    function eA(e, n, t) {
      let o = e.get(B.S)
      ;(n.onBeforeSelected?.(), (0, L.aW)(e, t, o?.type === "local" ? o.projectId : void 0), n.onSelected())
    }
    function eT(e) {
      let n,
        t,
        l,
        r,
        i,
        a,
        c,
        d,
        m,
        h = (0, s.c)(28)
      h[0] !== e
        ? (({ selection: r, cloud: n, onRequestClose: t, ...l } = e),
          (h[0] = e),
          (h[1] = n),
          (h[2] = t),
          (h[3] = l),
          (h[4] = r))
        : ((n = h[1]), (t = h[2]), (l = h[3]), (r = h[4]))
      let f = (0, u.gh)(D.GD),
        { configs: g } = (0, u.Ul)(C.m),
        p = (0, u.Ul)(null == n.environmentSelection ? L.c4 : null),
        x = (0, u._U)(null == n.environmentSelection ? w.y_ : null, (0, u.Ul)(B.S))
      if (
        (h[5] !== n.environmentSelection || h[6] !== p || h[7] !== x || h[8] !== r.kind
          ? ((i = n.environmentSelection?.value),
            null == n.environmentSelection && (i = "cloud" === r.kind ? x : (x ?? p)),
            (h[5] = n.environmentSelection),
            (h[6] = p),
            (h[7] = x),
            (h[8] = r.kind),
            (h[9] = i))
          : (i = h[9]),
        "no-computer" === r.kind)
      )
        a = l.label
      else if (null != i) {
        let e
        ;(h[10] !== i.name
          ? ((e = (0, o.jsx)(v.A, {
              id: "composer.newTask.cloudWithEnvironment",
              defaultMessage: "<cloud>Cloud</cloud> <environment>{environmentName}</environment>",
              values: { environmentName: i.name, cloud: e_, environment: eN },
            })),
            (h[10] = i.name),
            (h[11] = e))
          : (e = h[11]),
          (a = e))
      } else if (null != n.onBlankSelected && ("cloud" !== r.kind || !1 !== n.isBlankSelected)) {
        let e
        ;(h[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, o.jsx)(v.A, {
              id: "composer.newTask.cloudWithDefaultEnvironment",
              defaultMessage: "<cloud>Cloud</cloud> <environment>Default environment</environment>",
              values: { cloud: eL, environment: eU },
            })),
            (h[12] = e))
          : (e = h[12]),
          (a = e))
      } else a = l.label
      if (null == n.environmentSelection && null != i) {
        let e
        ;(h[13] !== n || h[14] !== i || h[15] !== t || h[16] !== f
          ? ((e = () => {
              ;(eA(f, n, i), t())
            }),
            (h[13] = n),
            (h[14] = i),
            (h[15] = t),
            (h[16] = f),
            (h[17] = e))
          : (e = h[17]),
          (c = e))
      } else if (null == n.environmentSelection && null != n.onDefaultSelected) {
        let e
        ;(h[18] !== n || h[19] !== t
          ? ((e = () => {
              ;(n.onDefaultSelected?.(), t())
            }),
            (h[18] = n),
            (h[19] = t),
            (h[20] = e))
          : (e = h[20]),
          (c = e))
      }
      let j = (g?.length ?? 0) > 5
      h[21] !== a
        ? ((d = (0, o.jsx)("div", { className: "flex min-w-0 items-center gap-1", children: a })),
          (h[21] = a),
          (h[22] = d))
        : (d = h[22])
      let k = "no-computer" === r.kind ? void 0 : c
      return (
        h[23] !== l || h[24] !== j || h[25] !== d || h[26] !== k
          ? ((m = (0, o.jsx)(eh, { ...l, showSearch: j, label: d, onSelect: k })),
            (h[23] = l),
            (h[24] = j),
            (h[25] = d),
            (h[26] = k),
            (h[27] = m))
          : (m = h[27]),
        m
      )
    }
    function eU(e) {
      return (0, o.jsx)("span", { className: "truncate text-sm text-codex-description", children: e })
    }
    function eL(e) {
      return (0, o.jsx)("span", { children: e })
    }
    function eN(e) {
      return (0, o.jsx)("span", { className: "truncate text-sm text-codex-description", children: e })
    }
    function e_(e) {
      return (0, o.jsx)("span", { children: e })
    }
  },
  Laxs(e, n, t) {
    var o = t("alUj"),
      s = t("niyd"),
      l = t("fo2r"),
      r = t("AApV"),
      i = t("VsZQ"),
      a = t("Uokk"),
      c = t("ygO2"),
      d = t("SGsN"),
      u = t("Yewb"),
      m = t("OWtl"),
      h = t("rLsS"),
      f = t("xXs9"),
      g = t("fUey")
    function p() {
      return { status: "unavailable" }
    }
    t.d(
      n,
      {},
      {
        z: function (e) {
          let n,
            t,
            v,
            x,
            j,
            k = (0, s.c)(21),
            { connectorId: S, disabled: y, reconnect: I, compact: b } = e,
            M = void 0 !== b && b,
            w = (0, l.gh)(m.u)
          k[0] !== S ? ((n = (0, g.Pt)(S)), (k[0] = S), (k[1] = n)) : (n = k[1])
          let C = n,
            A = (0, i.A)(),
            { status: T } = (0, u.XY)(),
            [U, L] = (0, r.useState)(!1),
            N = U || null != T,
            _ = M ? "ghostActive" : "accent",
            P = y || N,
            E = M ? "menuRow" : "dialog"
          return (
            k[2] !== S || k[3] !== A || k[4] !== C || k[5] !== w
              ? ((t = () => {
                  ;(L(!0),
                    (0, h.X_)(w, S, { allowGitLab: !0 })
                      .catch(p)
                      .then((e) => {
                        if ("unavailable" === e.status)
                          return void w
                            .get(d.Id)
                            .danger(
                              A.formatMessage(
                                {
                                  id: "environmentSetup.repositoryPicker.connectProvider.unavailable",
                                  defaultMessage: "{provider} could not be loaded. Try again",
                                },
                                { provider: C },
                              ),
                              {
                                errorAnalytics: {
                                  toastId: "environmentSetup.repositoryPicker.connectGithub.unavailable",
                                },
                              },
                            )
                      })
                      .finally(() => {
                        L(!1)
                      }))
                }),
                (k[2] = S),
                (k[3] = A),
                (k[4] = C),
                (k[5] = w),
                (k[6] = t))
              : (t = k[6]),
            k[7] !== M || k[8] !== S
              ? ((v = M ? (0, o.jsx)(f.R, { connectorId: S, compact: !0 }) : null), (k[7] = M), (k[8] = S), (k[9] = v))
              : (v = k[9]),
            k[10] !== C || k[11] !== I
              ? ((x = I
                  ? (0, o.jsx)(a.A, {
                      id: "restricted.environmentSetup.repositoryPicker.reconnectAction.provider",
                      defaultMessage: "Reconnect {provider}",
                      values: { provider: C },
                    })
                  : (0, o.jsx)(a.A, {
                      id: "restricted.environmentSetup.repositoryPicker.connectAction.provider",
                      defaultMessage: "Connect {provider}",
                      values: { provider: C },
                    })),
                (k[10] = C),
                (k[11] = I),
                (k[12] = x))
              : (x = k[12]),
            k[13] !== N || k[14] !== _ || k[15] !== P || k[16] !== E || k[17] !== t || k[18] !== v || k[19] !== x
              ? ((j = (0, o.jsxs)(c.$, {
                  "aria-busy": N,
                  color: _,
                  disabled: P,
                  loading: N,
                  size: E,
                  onClick: t,
                  children: [v, x],
                })),
                (k[13] = N),
                (k[14] = _),
                (k[15] = P),
                (k[16] = E),
                (k[17] = t),
                (k[18] = v),
                (k[19] = x),
                (k[20] = j))
              : (j = k[20]),
            j
          )
        },
      },
    )
  },
  G7sd(e, n, t) {
    t.d(n, { i: () => c })
    var o = t("alUj"),
      s = t("niyd")
    let l = (0, t("xvF4").a)({
      name: "cloud-bottom-dash-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 0.808594, y: 2.474609, width: 14.383789, height: 10.486328 },
        visualBounds: { x: 0.808594, y: 2.474609, width: 14.383789, height: 10.486328 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 0.808594, y: 2.474609, width: 14.383789, height: 10.486328 },
        center: { x: 8.000488, y: 7.717773 },
        insets: { top: 2.474609, right: 0.807617, bottom: 3.039063, left: 0.808594 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8.000488, y: 7.717773 }, foreground: { x: 8.000488, y: 7.717773 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10.4375 12.4375c0 0.2875-0.225 0.525-0.525 0.525h-3.625c-0.3 0-0.525-0.2375-0.525-0.525 0-0.2875 0.225-0.525 0.525-0.525h3.625c0.3 0 0.525 0.2375 0.525 0.525z" fill="currentColor"/> <path d="M8 2.475c2.3375 0 4.25 1.7625 4.5 4.0375 1.525 0.2375 2.6875 1.5625 2.6875 3.15 0 1.1375-0.5875 2.1375-1.475 2.7-0.0875 0.05-0.1875 0.0875-0.2875 0.0875-0.2875 0-0.525-0.2375-0.525-0.525 0-0.175 0.0875-0.35 0.25-0.45 0.6-0.375 0.9875-1.05 0.9875-1.8125 0-1.1375-0.8875-2.0625-2-2.1375-0.3625-0.0125-0.65-0.3-0.6625-0.675-0.075-1.85-1.6-3.325-3.475-3.325-1.4875 0-2.7625 0.9375-3.25 2.2625-0.1 0.2375-0.3 0.4-0.55 0.4375-1.325 0.225-2.3375 1.3875-2.3375 2.775 0 1.0625 0.5875 1.975 1.45 2.4625 0.175 0.0875 0.275 0.275 0.275 0.4625 0 0.2875-0.2375 0.5125-0.5375 0.5125-0.075 0-0.1625-0.0125-0.25-0.0625-1.1875-0.65-1.9875-1.925-1.9875-3.375 0-1.85 1.2875-3.3875 3.025-3.7625 0.6875-1.625 2.2875-2.7625 4.1625-2.7625z" fill="currentColor"/>',
      ],
    })
    var r = t("Jdzb"),
      i = t("on57"),
      a = t("HOLv")
    function c(e) {
      let n,
        t,
        c = (0, s.c)(5),
        { kind: d, className: u } = e,
        m = "default" === d ? l : r.f
      return (
        c[0] !== u ? ((n = (0, i.A)("shrink-0", u)), (c[0] = u), (c[1] = n)) : (n = c[1]),
        c[2] !== m || c[3] !== n
          ? ((t = (0, o.jsx)(a.I, { asset: m, "aria-hidden": !0, focusable: "false", className: n })),
            (c[2] = m),
            (c[3] = n),
            (c[4] = t))
          : (t = c[4]),
        t
      )
    }
  },
  Jd1d(e, n, t) {
    var o = t("alUj"),
      s = t("niyd"),
      l = t("Uokk"),
      r = t("ygO2"),
      i = t("FrrB"),
      a = t("Laxs"),
      c = t("xXs9"),
      d = t("fUey")
    function u() {
      return (0, o.jsx)("br", {})
    }
    t.d(
      n,
      {},
      {
        P: function (e) {
          let n,
            t,
            m,
            h,
            f,
            g = (0, s.c)(23),
            {
              connectorId: p,
              connectionIcon: v,
              connectionMessage: x,
              connectionAction: j,
              disabled: k,
              reconnect: S,
              status: y,
              onRetry: I,
            } = e
          g[0] !== p ? ((n = (0, d.Pt)(p)), (g[0] = p), (g[1] = n)) : (n = g[1])
          let b = n
          if ("error" === y) {
            let e, n, s
            ;(g[2] !== b
              ? ((e = (0, o.jsx)(l.A, {
                  id: "restricted.environmentSetup.repositoryPicker.connectionError.provider",
                  defaultMessage: "{provider} connections couldn\u2019t load",
                  values: { provider: b },
                })),
                (g[2] = b),
                (g[3] = e))
              : (e = g[3]),
              (t = e),
              g[4] === Symbol.for("react.memo_cache_sentinel")
                ? ((n = (0, o.jsx)(l.A, {
                    id: "restricted.environmentSetup.repositoryPicker.retryConnection",
                    defaultMessage: "Try again",
                  })),
                  (g[4] = n))
                : (n = g[4]),
              g[5] !== k || g[6] !== I
                ? ((s = (0, o.jsx)(r.$, { color: "accent", disabled: k, onClick: I, size: "dialog", children: n })),
                  (g[5] = k),
                  (g[6] = I),
                  (g[7] = s))
                : (s = g[7]),
              (m = s))
          } else if ("disabled" === y) {
            let e
            ;(g[8] !== b
              ? ((e = (0, o.jsx)(l.A, {
                  id: "restricted.environmentSetup.repositoryPicker.blockedGuidance.provider",
                  defaultMessage:
                    "{provider} isn\u2019t enabled in this workspace<br></br>Ask a workspace admin to enable the {provider} plugin",
                  values: { provider: b, br: u },
                })),
                (g[8] = b),
                (g[9] = e))
              : (e = g[9]),
              (t = e))
          } else {
            let e
            ;((t = x),
              g[10] !== j || g[11] !== p || g[12] !== k || g[13] !== S
                ? ((e = j ?? (0, o.jsx)(a.z, { connectorId: p, disabled: k, reconnect: S })),
                  (g[10] = j),
                  (g[11] = p),
                  (g[12] = k),
                  (g[13] = S),
                  (g[14] = e))
                : (e = g[14]),
              (m = e))
          }
          return (
            g[15] !== v || g[16] !== p || g[17] !== y
              ? ((h = "connect" === y ? (v ?? (0, o.jsx)(c.R, { connectorId: p })) : void 0),
                (g[15] = v),
                (g[16] = p),
                (g[17] = y),
                (g[18] = h))
              : (h = g[18]),
            g[19] !== m || g[20] !== t || g[21] !== h
              ? ((f = (0, o.jsx)(i.A, {
                  className: "flex-1 select-none",
                  title: null,
                  description: t,
                  actions: m,
                  illustration: h,
                  illustrationSize: "icon",
                })),
                (g[19] = m),
                (g[20] = t),
                (g[21] = h),
                (g[22] = f))
              : (f = g[22]),
            f
          )
        },
      },
    )
  },
  UlP1(e, n, t) {
    var o = t("alUj"),
      s = t("niyd"),
      l = t("i5ac"),
      r = t.n(l),
      i = t("fo2r"),
      a = t("AApV"),
      c = t("Uokk"),
      d = t("Rvvc"),
      u = t("SPnB"),
      m = t("MrQ5"),
      h = t("wsIu"),
      f = t("OWtl"),
      g = t("OMIV"),
      p = t("WFY2"),
      v = t("m8VT"),
      x = t("ZuaP"),
      j = t("Laxs"),
      k = t("VPEh"),
      S = t("Jd1d"),
      y = t("rLsS"),
      I = t("fUey"),
      b = t("tz0P")
    let M = (0, i.un)(f.u, ({ get: e }) => {
      let { data: n } = e(k.G, { surface: "catalog" })
      return [
        ...new Set(e(b.lM)?.flatMap(({ repositories: e }) => e.map(({ repositoryId: e }) => (0, I.Ip)(e)))),
      ].flatMap((e) => {
        let t = n.filter((n) => n.id === e)
        if (t.some((e) => "connected" === (0, y.jh)(e).status)) return []
        let o = t.find((e) => "connect" === (0, y.jh)(e).status)
        return o ? [o] : []
      })
    })
    function w(e) {
      let n,
        t,
        l,
        g,
        j,
        w,
        L,
        N = (0, s.c)(41),
        { children: _, header: P, height: E } = e,
        R = (0, i.gh)(f.u),
        F = (0, i.Ul)(u.chatGptAuthenticatedAccountId$),
        B = (0, i.Ul)(u.chatGptAuthenticatedUserId$)
      N[0] === Symbol.for("react.memo_cache_sentinel") ? ((n = { surface: "catalog" }), (N[0] = n)) : (n = N[0])
      let { data: D, isPending: W, isError: O, refetch: z } = (0, i._U)(k.G, n),
        V = (0, i.Ul)(k.H),
        G = V?.id
      N[1] !== G ? ((t = (0, I.Pt)(G)), (N[1] = G), (N[2] = t)) : (t = N[2])
      let Q = t,
        q = null != (0, i.Ul)(b.lM),
        K = (0, i.Ul)(M)
      N[3] !== V ? ((l = (0, y.jh)(V)), (N[3] = V), (N[4] = l)) : (l = N[4])
      let Y = l,
        H = q && W && !O && "disabled" !== Y.status && !Y.reconnect,
        Z = O && "disabled" !== Y.status ? "error" : Y.status,
        J = null != F && null != B && !H && ((W && !O) || "connected" !== Z)
      if (
        (N[5] !== F || N[6] !== J || N[7] !== O || N[8] !== W || N[9] !== R || N[10] !== Z || N[11] !== B
          ? ((g = () => {
              p.v.info("cloud_picker_connection_gate", {
                safe: {
                  ...(0, x.I)(R.queryClient, ["cloud-v2-saved-configs", R.get(u.PO).authLoading ? null : F, B]),
                  blocksRows: J,
                  status: Z,
                  connectionsPending: W,
                  connectionsFailed: O,
                },
              })
            }),
            (j = [R, F, B, J, Z, W, O]),
            (N[5] = F),
            (N[6] = J),
            (N[7] = O),
            (N[8] = W),
            (N[9] = R),
            (N[10] = Z),
            (N[11] = B),
            (N[12] = g),
            (N[13] = j))
          : ((g = N[12]), (j = N[13])),
        (0, a.useEffect)(g, j),
        J && W && !O)
      ) {
        let e, n
        return (
          N[14] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, o.jsx)(v.h, {})), (N[14] = e)) : (e = N[14]),
          N[15] !== P || N[16] !== E
            ? ((n = (0, o.jsxs)(h.Y, { height: E, children: [P, e] })), (N[15] = P), (N[16] = E), (N[17] = n))
            : (n = N[17]),
          n
        )
      }
      if (J && "connected" !== Z) {
        let e
        if (
          N[18] !== V ||
          N[19] !== Y.reconnect ||
          N[20] !== D ||
          N[21] !== P ||
          N[22] !== E ||
          N[23] !== Q ||
          N[24] !== z ||
          N[25] !== Z
        ) {
          let n,
            t,
            s = r()(D.filter(U), T)
          N[27] !== Y.reconnect || N[28] !== Q
            ? ((n = Y.reconnect
                ? (0, o.jsx)(c.A, {
                    id: "cloudEnvironmentPicker.github.reconnect.provider",
                    defaultMessage: "Reconnect {provider} to see your environments",
                    values: { provider: Q },
                  })
                : (0, o.jsx)(c.A, {
                    id: "cloudEnvironmentPicker.github.connect.provider",
                    defaultMessage: "Connect {provider} to see your environments",
                    values: { provider: Q },
                  })),
              (N[27] = Y.reconnect),
              (N[28] = Q),
              (N[29] = n))
            : (n = N[29])
          let l = n
          ;(N[30] !== P || N[31] !== E
            ? ((t = null != P ? (0, o.jsx)(h.Y, { height: E, children: P }) : null),
              (N[30] = P),
              (N[31] = E),
              (N[32] = t))
            : (t = N[32]),
            (e = (0, o.jsxs)(o.Fragment, {
              children: [
                t,
                "connect" === Z
                  ? (0, o.jsxs)(m.ms.Section, {
                      children: [
                        (0, o.jsx)(m.ms.Message, {
                          compact: !0,
                          children:
                            s.length > 1
                              ? (0, o.jsx)(c.A, {
                                  id: "cloudEnvironmentPicker.repositories.connect",
                                  defaultMessage: "Connect your repository accounts to see your environments",
                                })
                              : l,
                        }),
                        (s.length > 0 ? s : [V]).map(A),
                      ],
                    })
                  : (0, o.jsx)(S.P, {
                      connectorId: V?.id ?? d.qD,
                      connectionMessage: l,
                      disabled: !1,
                      reconnect: Y.reconnect,
                      status: Z,
                      onRetry: () => void z(),
                    }),
              ],
            })),
            (N[18] = V),
            (N[19] = Y.reconnect),
            (N[20] = D),
            (N[21] = P),
            (N[22] = E),
            (N[23] = Q),
            (N[24] = z),
            (N[25] = Z),
            (N[26] = e))
        } else e = N[26]
        return e
      }
      return (
        N[33] !== K || N[34] !== Z
          ? ((w = "connected" === Z && K.map(C)), (N[33] = K), (N[34] = Z), (N[35] = w))
          : (w = N[35]),
        N[36] !== _ || N[37] !== P || N[38] !== E || N[39] !== w
          ? ((L = (0, o.jsxs)(h.Y, {
              className: "vertical-scroll-fade-mask [--edge-fade-distance:1.5rem]",
              height: E,
              children: [P, _, w],
            })),
            (N[36] = _),
            (N[37] = P),
            (N[38] = E),
            (N[39] = w),
            (N[40] = L))
          : (L = N[40]),
        L
      )
    }
    function C(e) {
      return (0, o.jsx)(j.z, { connectorId: e.id, disabled: !1, reconnect: (0, y.jh)(e).reconnect, compact: !0 }, e.id)
    }
    function A(e) {
      return (0, o.jsx)(
        j.z,
        { connectorId: e?.id ?? d.qD, reconnect: (0, y.jh)(e).reconnect, disabled: !1, compact: !0 },
        e?.id ?? d.qD,
      )
    }
    function T(e) {
      let { id: n } = e
      return (0, I.Pt)(n)
    }
    function U(e) {
      return "connect" === (0, y.jh)(e).status
    }
    t.d(
      n,
      {},
      {
        g: function (e) {
          let n,
            t = (0, s.c)(6)
          if (!(0, i._U)(g.JW, "3620782482")) {
            let n
            return (t[0] !== e ? ((n = (0, o.jsx)(w, { ...e })), (t[0] = e), (t[1] = n)) : (n = t[1]), n)
          }
          return (
            t[2] !== e.children || t[3] !== e.header || t[4] !== e.height
              ? ((n = (0, o.jsxs)(h.Y, {
                  className: "vertical-scroll-fade-mask [--edge-fade-distance:1.5rem]",
                  height: e.height,
                  children: [e.header, e.children],
                })),
                (t[2] = e.children),
                (t[3] = e.header),
                (t[4] = e.height),
                (t[5] = n))
              : (n = t[5]),
            n
          )
        },
      },
    )
  },
  xXs9(e, n, t) {
    t.d(n, { R: () => m })
    var o = t("alUj"),
      s = t("niyd")
    let l = (0, t("xvF4").a)({
      name: "github-logo-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.333252, y: 1.300293, width: 13.333252, height: 13.004395 },
        visualBounds: { x: 1.333252, y: 1.300293, width: 13.333252, height: 13.004395 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 1.333252, y: 1.300293, width: 13.333252, height: 13.004395 },
        center: { x: 7.999878, y: 7.802491 },
        insets: { top: 1.300293, right: 1.333496, bottom: 1.695312, left: 1.333252 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.999878, y: 7.802491 }, foreground: { x: 7.999878, y: 7.802491 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8 1.3c3.6875 0 6.6625 2.9875 6.6625 6.6625 0 1.4-0.4375 2.7625-1.25 3.9-0.8125 1.1375-1.9625 1.9875-3.2875 2.425-0.3375 0.075-0.4625-0.1375-0.4625-0.3125 0-0.225 0.0125-0.9375 0.0125-1.8375 0-0.625-0.2125-1.025-0.45-1.225 1.4875-0.175 3.0375-0.7375 3.0375-3.3 0-0.725-0.25-1.325-0.675-1.7875 0.0625-0.1625 0.3-0.85-0.075-1.7625 0 0-0.55-0.1875-1.825 0.675-0.5375-0.15-1.1-0.225-1.675-0.225-0.5625 0-1.125 0.075-1.6625 0.225-1.275-0.85-1.8375-0.675-1.8375-0.675-0.3625 0.9125-0.125 1.6-0.0625 1.7625-0.425 0.4625-0.6875 1.0625-0.6875 1.7875 0 2.55 1.55 3.125 3.0375 3.3-0.1875 0.1625-0.3625 0.45-0.425 0.8875-0.3875 0.175-1.3375 0.4625-1.9375-0.55-0.125-0.2-0.5-0.6875-1.025-0.6875-0.5625 0.0125-0.225 0.325 0 0.45 0.2875 0.15 0.6125 0.75 0.6875 0.9375 0.1375 0.375 0.5625 1.0875 2.2375 0.7875 0 0.55 0.0125 1.075 0.0125 1.2375 0 0.175-0.125 0.375-0.4625 0.3125-1.325-0.4375-2.475-1.2875-3.3-2.425-0.8125-1.1375-1.25-2.5-1.25-3.9 0-3.675 2.975-6.6625 6.6625-6.6625z" fill="currentColor"/>',
      ],
    })
    var r = t("on57"),
      i = t("HOLv"),
      a = t("qQgp"),
      c = t("KoNM"),
      d = t("fUey")
    let u = { [d.Lw.GitHub]: a.A, [d.Lw.GitLab]: c.A }
    function m(e) {
      let n,
        t,
        a = (0, s.c)(10),
        { connectorId: c, compact: m, className: h } = e,
        f = void 0 !== m && m,
        g = (0, d.Pt)(c)
      if (f && g === d.Lw.GitHub) {
        let e, n
        return (
          a[0] !== h ? ((e = (0, r.A)("shrink-0", h)), (a[0] = h), (a[1] = e)) : (e = a[1]),
          a[2] !== e
            ? ((n = (0, o.jsx)(i.I, { asset: l, alignment: "composite", className: e })), (a[2] = e), (a[3] = n))
            : (n = a[3]),
          n
        )
      }
      let p = u[g]
      return (
        a[4] !== h || a[5] !== f
          ? ((n = f ? (0, r.A)("icon-xs shrink-0", h) : h), (a[4] = h), (a[5] = f), (a[6] = n))
          : (n = a[6]),
        a[7] !== p || a[8] !== n
          ? ((t = (0, o.jsx)(p, { className: n })), (a[7] = p), (a[8] = n), (a[9] = t))
          : (t = a[9]),
        t
      )
    }
  },
  g94x(e, n, t) {
    t.d(n, { i: () => R })
    var o = t("alUj"),
      s = t("niyd"),
      l = t("KUdL"),
      r = t.n(l),
      i = t("i5ac"),
      a = t.n(i),
      c = t("fo2r"),
      d = t("VrVA"),
      u = t("AApV"),
      m = t("ho10"),
      h = t("VsZQ"),
      f = t("Uokk"),
      g = t("SPnB"),
      p = t("ckTT"),
      v = t("Cybu"),
      x = t("iiZm"),
      j = t("ygO2"),
      k = t("MrQ5"),
      S = t("bVeK"),
      y = t("aAWW"),
      I = t("o4oB"),
      b = t("tSEg"),
      M = t("WFY2"),
      w = t("cLiZ"),
      C = t("m8VT"),
      A = t("trJr"),
      T = t("ZuaP"),
      U = t("G7sd")
    function L(e, n) {
      let t = e.repositories.map(({ repositoryId: e }) => ({ repositoryId: e, fullName: n[e] }))
      for (let n of e.projectedRepositories ?? []) t.splice(n.index, 0, n)
      return t
    }
    var N = t("hlvl"),
      _ = t("dDVm"),
      P = t("tz0P")
    let E = (0, c.i1)(b.GD, (e, { get: n }) =>
      e?.repositories.every(({ repositoryId: e }) => {
        let { data: t, isPending: o } = n(_.D, e)
        return !o && "inaccessible" !== t
      }),
    )
    function R(e) {
      let n,
        t,
        l,
        i,
        y,
        U,
        R,
        z,
        V,
        G = (0, s.c)(28),
        {
          searchQuery: Q,
          onBeforeSelected: q,
          onSelected: K,
          isSelectionActive: Y,
          showEmptyState: H,
          preserveLocalProject: Z,
          excludeBaseConfig: J,
          collapsedLimit: $,
          selection: X,
        } = e,
        ee = void 0 === Y || Y,
        en = void 0 === H || H,
        et = void 0 !== Z && Z,
        eo = void 0 !== J && J,
        es = (0, c.gh)(b.GD),
        el = (0, u.useId)(),
        er = (0, h.A)()
      G[0] !== er
        ? ((n = er.formatMessage({ id: "restricted.cloudV2.savedConfigs.retry", defaultMessage: "Retry" })),
          (G[0] = er),
          (G[1] = n))
        : (n = G[1])
      let ei = n,
        ea = (0, c.Ul)(p.Sn),
        ec = (0, c.Ul)(g.chatGptAuthenticatedAccountId$),
        ed = (0, c.Ul)(g.chatGptAuthenticatedUserId$),
        eu = (0, c.Ul)(I.S),
        em = (0, c._U)(null == X ? w.y_ : null, eu),
        eh = null == X ? em : X.value,
        ef = ee ? eh?.id : void 0,
        eg = (0, c._U)(E, eh),
        { isFetching: ep } = (0, c.Ul)(P.uM),
        { isPending: ev, isError: ex } = (0, c.Ul)(P.qL)
      G[2] !== ec || G[3] !== ed ? ((t = JSON.stringify([ec, ed])), (G[2] = ec), (G[3] = ed), (G[4] = t)) : (t = G[4])
      let ej = t
      ;(G[5] === Symbol.for("react.memo_cache_sentinel") ? ((l = []), (G[5] = l)) : (l = G[5]),
        G[6] !== ej ? ((i = { identity: ej, ids: l }), (G[6] = ej), (G[7] = i)) : (i = G[7]))
      let [ek, eS] = (0, u.useState)(i),
        ey = (0, c.Ul)(P.lM),
        { configs: eI, isPending: eb } = (0, c.Ul)(A.m),
        eM = ex && !ep,
        ew = (0, c._U)(_.$, ey),
        eC = Q.trim().toLocaleLowerCase(),
        eA = (0, x.WE)(eC),
        eT = (0, c._U)(v.P5, "cloud")
      ;((0, c.Ul)(null),
        G[8] !== eI || G[9] !== ea || G[10] !== ee || G[11] !== eh || G[12] !== eg
          ? ((y = ea ? a()([...(eI ?? []), ...(ee && null != eh && eg ? [eh] : [])], "id") : eI),
            (G[8] = eI),
            (G[9] = ea),
            (G[10] = ee),
            (G[11] = eh),
            (G[12] = eg),
            (G[13] = y))
          : (y = G[13]))
      let eU = y,
        eL = eU
      if (null != eL && ea) {
        let e, n
        ;(G[14] !== eT
          ? ((e = (e) => {
              let n = eT.indexOf(e.id)
              return n >= 0 ? n : 1 / 0
            }),
            (G[14] = eT),
            (G[15] = e))
          : (e = G[15]),
          G[16] !== eL || G[17] !== e ? ((n = r()(eL, e)), (G[16] = eL), (G[17] = e), (G[18] = n)) : (n = G[18]),
          (eL = n))
      }
      G[19] !== ej || G[20] !== ek.identity || G[21] !== ek.ids
        ? ((U = ek.identity === ej ? ek.ids : []), (G[19] = ej), (G[20] = ek.identity), (G[21] = ek.ids), (G[22] = U))
        : (U = G[22])
      let eN = U,
        e_ = eL?.filter((e) => !eN.includes(e.id)).map(W) ?? []
      ;(ek.identity !== ej || e_.length > 0) && eS({ identity: ej, ids: [...eN, ...e_] })
      let eP =
          null == eU
            ? void 0
            : r()(eL, (e) => {
                let n = eN.indexOf(e.id)
                return n < 0 ? 1 / 0 : n
              }).filter(
                (e) =>
                  !(eo && (0, d.y3)(e.id)) &&
                  ("" === eC ||
                    eA(e.name) > 0 ||
                    L(e, ew).some((e) => {
                      let { repositoryId: n, fullName: t } = e
                      return eA(t ?? n) > 0
                    })),
              ),
        [eE, eR] = (0, u.useState)(!1),
        eF = (0, u.useRef)(null),
        eB = null != $ && "" === eC,
        eD = eB
          ? a()(
              [
                ...r()(
                  eP?.filter((e) => eT.includes(e.id)),
                  (e) => eT.indexOf(e.id),
                ),
                ...(eP?.filter(D) ?? []),
              ],
              "id",
            ).slice(0, $)
          : [],
        eW = eB ? eP?.filter((e) => !eD.includes(e)) : void 0,
        eO = eP
      eB && (eO = eE ? eD.concat(eW ?? []) : eD)
      let ez =
          !eE && eW?.length
            ? (0, o.jsx)(k.ms.Item, {
                LeftIcon: S.Aq_,
                "aria-expanded": !1,
                onSelect: (e) => {
                  ;(e.preventDefault(), (0, m.flushSync)(() => eR(!0)), eF.current?.focus())
                },
                children: (0, o.jsx)(f.A, { id: "composer.newTask.moreCloudEnvironments", defaultMessage: "More" }),
              })
            : null,
        eV = (0, u.useRef)(void 0)
      ;((0, u.useEffect)(() => {
        let e = eO?.map(B)
        ;(M.v.info("cloud_picker_rows", {
          safe: {
            pickerId: el,
            ...(0, T.I)(es.queryClient, ["cloud-v2-saved-configs", es.get(g.PO).authLoading ? null : ec, ed]),
            sourceRowCount: ey?.length ?? null,
            accessibleRowCount: eI?.length ?? null,
            displayedRowCount: null != ec && null != ed ? (eO?.length ?? null) : 0,
            rowsChanged:
              null != eV.current && (e?.length !== eV.current.length || e?.some((e, n) => e !== eV.current?.[n])),
            searchActive: "" !== eC,
            isFetching: ep,
            isPending: ev,
            repositoryMetadataPending: eb,
            isError: ex,
          },
        }),
          (eV.current = e))
      }, [es, el, ec, ed, ey, eI, eO, eC, ep, ev, eb, ex]),
        G[23] !== el
          ? ((R = () => () => {
              M.v.info("cloud_picker_rows_unmounted", { safe: { pickerId: el } })
            }),
            (z = [el]),
            (G[23] = el),
            (G[24] = R),
            (G[25] = z))
          : ((R = G[24]), (z = G[25])),
        (0, u.useEffect)(R, z))
      let eG = eO?.map((e, n) =>
          (0, o.jsx)(
            O,
            {
              ref: eB && n === eD.length ? eF : void 0,
              config: e,
              repositoryNames: ew,
              selected: ef === e.id,
              onSelect: () => {
                ;(q?.(e),
                  null == X ? (0, N.aW)(es, e, et && eu?.type === "local" ? eu.projectId : void 0) : X.onChange(e),
                  K?.(e))
              },
            },
            e.id,
          ),
        ),
        eQ =
          null == ec || null == ed
            ? (0, o.jsx)(k.ms.Message, {
                compact: !0,
                children: (0, o.jsx)(f.A, {
                  id: "restricted.cloudV2.savedConfigs.signIn",
                  defaultMessage: "Sign in to load saved environments",
                }),
              })
            : (0, o.jsxs)(o.Fragment, {
                children: [
                  eB ? eG?.slice(0, eD.length) : eG,
                  ez,
                  eB && eE ? eG?.slice(eD.length) : null,
                  ev && !eM ? (0, o.jsx)(C.h, {}) : null,
                  !en || ex || ev || ey?.length !== 0
                    ? null
                    : (0, o.jsx)(k.ms.Message, {
                        className: "select-none",
                        compact: !0,
                        children: (0, o.jsx)(f.A, {
                          id: "restricted.cloudV2.savedConfigs.picker.empty",
                          defaultMessage: "No published environments",
                        }),
                      }),
                  en && !ex && !ev && ("" !== eC || eU?.length === 0) && null != ey && ey.length > 0 && eO?.length === 0
                    ? (0, o.jsx)(k.ms.Message, {
                        className: "select-none",
                        compact: !0,
                        children: (0, o.jsx)(f.A, {
                          id: "restricted.cloudV2.savedConfigs.noMatches",
                          defaultMessage: "No published environments",
                        }),
                      })
                    : null,
                  eM
                    ? (0, o.jsxs)(k.ms.Message, {
                        className: "flex items-center gap-2 select-none",
                        compact: !0,
                        children: [
                          (0, o.jsx)("span", {
                            className: "min-w-0 flex-1 truncate",
                            children: (0, o.jsx)(f.A, {
                              id: "restricted.cloudV2.savedConfigs.picker.error",
                              defaultMessage: "Couldn\u2019t load environments",
                            }),
                          }),
                          (0, o.jsx)(k.ms.Item, {
                            asChild: !0,
                            disabled: ep,
                            tooltipText: ei,
                            variant: "unstyled",
                            onSelect: (e) => {
                              ;(e.preventDefault(), (0, P.Nb)(es, { force: !0 }).catch(F))
                            },
                            children: (0, o.jsx)(j.$, {
                              "aria-label": ei,
                              color: "ghost",
                              size: "iconCircleSm",
                              disabled: ep,
                              children: (0, o.jsx)(S._7Q, {}),
                            }),
                          }),
                        ],
                      })
                    : null,
                ],
              })
      return (
        G[26] !== eQ ? ((V = (0, o.jsx)(o.Fragment, { children: eQ })), (G[26] = eQ), (G[27] = V)) : (V = G[27]),
        V
      )
    }
    function F() {}
    function B(e) {
      let { id: n } = e
      return n
    }
    function D(e) {
      return e.isOwner
    }
    function W(e) {
      return e.id
    }
    function O(e) {
      let n,
        t,
        l,
        r,
        i,
        a,
        c,
        m,
        h,
        g,
        p = (0, s.c)(29),
        { ref: v, config: x, repositoryNames: j, selected: y, onSelect: I } = e,
        b = (0, u.useRef)(null)
      if (p[0] !== x || p[1] !== j) {
        let e = L(x, j)
        ;((t = e.map(V)),
          (l =
            null != (n = e[0]?.fullName?.split("/").at(-1)) &&
            (t.length > 1 || n.toLowerCase() !== x.name.toLowerCase())),
          (p[0] = x),
          (p[1] = j),
          (p[2] = n),
          (p[3] = t),
          (p[4] = l))
      } else ((n = p[2]), (t = p[3]), (l = p[4]))
      let M = l
      ;(p[5] !== t
        ? ((r = t.length > 0 ? (0, o.jsx)(G, { labelRef: b, repositories: t }) : void 0), (p[5] = t), (p[6] = r))
        : (r = p[6]),
        p[7] !== t.length
          ? ((i = () => t.length > 1 || Array.from(b.current?.children ?? []).some(z)), (p[7] = t.length), (p[8] = i))
          : (i = p[8]))
      let w = (0, d.y3)(x.id) ? "default" : "saved"
      p[9] !== w
        ? ((a = (0, o.jsx)(U.i, { kind: w, className: "opacity-75 group-hover:opacity-100 group-focus:opacity-100" })),
          (p[9] = w),
          (p[10] = a))
        : (a = p[10])
      let C = y ? S.ALZ : void 0
      return (
        p[11] !== x.name
          ? ((c = (0, o.jsx)("span", { className: "min-w-0 truncate", children: x.name })),
            (p[11] = x.name),
            (p[12] = c))
          : (c = p[12]),
        p[13] !== n || p[14] !== t.length || p[15] !== M
          ? ((m = M
              ? (0, o.jsx)("span", {
                  className: "min-w-4 flex-1 truncate text-sm text-codex-description before:content-['\\200b']",
                  children: (0, o.jsx)("span", {
                    className: "inline-block",
                    children:
                      t.length > 1
                        ? (0, o.jsx)(f.A, {
                            id: "cloudV2.savedConfigs.repositorySummary",
                            defaultMessage: "{repository} +{count}",
                            values: { repository: n, count: t.length - 1 },
                          })
                        : n,
                  }),
                })
              : null),
            (p[13] = n),
            (p[14] = t.length),
            (p[15] = M),
            (p[16] = m))
          : (m = p[16]),
        p[17] !== c || p[18] !== m
          ? ((h = (0, o.jsxs)("div", { ref: b, className: "flex min-w-0 items-center gap-1", children: [c, m] })),
            (p[17] = c),
            (p[18] = m),
            (p[19] = h))
          : (h = p[19]),
        p[20] !== x.name ||
        p[21] !== I ||
        p[22] !== v ||
        p[23] !== r ||
        p[24] !== i ||
        p[25] !== a ||
        p[26] !== C ||
        p[27] !== h
          ? ((g = (0, o.jsx)(k.ms.Item, {
              ref: v,
              "aria-label": x.name,
              tooltipTextClassName: "text-start",
              tooltipSide: "right",
              tooltipHoverDelayMs: 300,
              tooltipText: r,
              tooltipOnBeforeOpen: i,
              leftIcon: a,
              RightIcon: C,
              onSelect: I,
              children: h,
            })),
            (p[20] = x.name),
            (p[21] = I),
            (p[22] = v),
            (p[23] = r),
            (p[24] = i),
            (p[25] = a),
            (p[26] = C),
            (p[27] = h),
            (p[28] = g))
          : (g = p[28]),
        g
      )
    }
    function z(e) {
      return e.scrollWidth > e.clientWidth
    }
    function V(e) {
      let { repositoryId: n, fullName: t } = e
      return t ?? n
    }
    function G(e) {
      let n,
        t,
        l,
        r,
        i = (0, s.c)(7),
        { labelRef: a, repositories: c } = e
      return (
        i[0] !== a
          ? ((n = () => {
              let e = a.current
              if (null == e) return
              let n = e.ownerDocument,
                t = (n) => {
                  n.target instanceof Node && n.target.contains(e) && (0, y.e)()
                }
              return (n.addEventListener("scroll", t, !0), () => n.removeEventListener("scroll", t, !0))
            }),
            (t = [a]),
            (i[0] = a),
            (i[1] = n),
            (i[2] = t))
          : ((n = i[1]), (t = i[2])),
        (0, u.useEffect)(n, t),
        i[3] !== c
          ? ((l = c.length > 0 ? (0, o.jsx)("div", { children: c.map(Q) }) : null), (i[3] = c), (i[4] = l))
          : (l = i[4]),
        i[5] !== l ? ((r = (0, o.jsx)("div", { children: l })), (i[5] = l), (i[6] = r)) : (r = i[6]),
        r
      )
    }
    function Q(e) {
      return (0, o.jsx)("div", { className: "truncate", children: e }, e)
    }
  },
  m8VT(e, n, t) {
    var o = t("alUj"),
      s = t("niyd"),
      l = t("Uokk"),
      r = t("MrQ5"),
      i = t("RNul")
    t.d(
      n,
      {},
      {
        h: function () {
          let e,
            n,
            t = (0, s.c)(2)
          return (
            t[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, o.jsx)(i.y, { className: "icon-xxs" })), (t[0] = e))
              : (e = t[0]),
            t[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((n = (0, o.jsxs)(r.ms.Message, {
                  className: "relative",
                  compact: !0,
                  centered: !0,
                  role: "status",
                  children: [
                    e,
                    (0, o.jsx)("span", {
                      className: "sr-only",
                      children: (0, o.jsx)(l.A, {
                        id: "environmentPicker.loading",
                        defaultMessage: "Loading locations\u2026",
                      }),
                    }),
                  ],
                })),
                (t[1] = n))
              : (n = t[1]),
            n
          )
        },
      },
    )
  },
  YYX4(e, n, t) {
    var o = t("KUdL"),
      s = t.n(o),
      l = t("iiZm")
    function r(e, n) {
      let t = e.trim(),
        o = t.normalize("NFC"),
        s = (0, l.WE)(t, n),
        r = o === t ? s : (0, l.WE)(o, n)
      return function (e) {
        if (null == e) return 0
        let n = s(e)
        if (n > 0) return n
        let l = e.normalize("NFC")
        return l === e && o === t ? 0 : r(l)
      }
    }
    t.d(
      n,
      {},
      {
        V: function (e, n, t, o) {
          let l = n.trim()
          if (0 === l.length) return e
          let i = r(l, o)
          return s()(
            e.map((e) => ({ project: e, score: Math.max(...t(e).map(i)) })).filter(({ score: e }) => e > 0),
            ({ score: e }) => -e,
          ).map(({ project: e }) => e)
        },
        q: r,
      },
    )
  },
  wsIu(e, n, t) {
    var o = t("alUj"),
      s = t("niyd"),
      l = t("fo2r"),
      r = t("MrQ5"),
      i = t("a8ri")
    t.d(
      n,
      {},
      {
        Y: function (e) {
          let n,
            t,
            a = (0, s.c)(5),
            { children: c, className: d, height: u, onScrollCapture: m } = e,
            h = void 0 === u ? "max" : u,
            f = (0, l.Ul)("unbounded" !== h && i.l)
          return (
            "fixed" === h
              ? (n = f ? "seven-rows" : "five-rows")
              : "max" === h && (n = f ? "up-to-seven-rows" : "up-to-five-rows"),
            a[0] !== c || a[1] !== d || a[2] !== m || a[3] !== n
              ? ((t = (0, o.jsx)(r.ms.Section, { className: d, size: n, onScrollCapture: m, children: c })),
                (a[0] = c),
                (a[1] = d),
                (a[2] = m),
                (a[3] = n),
                (a[4] = t))
              : (t = a[4]),
            t
          )
        },
      },
    )
  },
}
//# sourceMappingURL=385331.cfb7a51177.js.map
