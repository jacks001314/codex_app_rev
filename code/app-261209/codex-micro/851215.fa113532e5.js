export const __rspack_esm_ids = [851215]
export const __webpack_modules__ = {
  aWet(e, t, n) {
    var r = n("YOOG"),
      l = n("yGJW")
    function i(e, t, n) {
      ;(0, l.yy)(e, r.CodexMicroDeviceLifecycleStep, {
        connectionTransport: (function (e) {
          switch (e) {
            case "bluetooth":
              return r.CodexMicroConnectionTransport.CODEX_MICRO_CONNECTION_TRANSPORT_BLUETOOTH
            case "usb":
              return r.CodexMicroConnectionTransport.CODEX_MICRO_CONNECTION_TRANSPORT_USB
            case "unknown":
            case null:
              return r.CodexMicroConnectionTransport.CODEX_MICRO_CONNECTION_TRANSPORT_UNSPECIFIED
          }
        })(n),
        stepType: t,
      })
    }
    n.d(
      t,
      {},
      {
        L: function (e, { flowId: t, inputMonitoringPermissionState: n, screen: i, step: o }) {
          ;(0, l.yy)(e, r.CodexMicroOnboardingLifecycleStep, {
            flowId: t,
            inputMonitoringPermissionState: (function (e) {
              switch (e) {
                case "granted":
                  return r.CodexMicroInputMonitoringPermissionState
                    .CODEX_MICRO_INPUT_MONITORING_PERMISSION_STATE_GRANTED
                case "denied":
                  return r.CodexMicroInputMonitoringPermissionState.CODEX_MICRO_INPUT_MONITORING_PERMISSION_STATE_DENIED
                case "unavailable":
                  return r.CodexMicroInputMonitoringPermissionState
                    .CODEX_MICRO_INPUT_MONITORING_PERMISSION_STATE_UNAVAILABLE
                case "not-applicable":
                  return r.CodexMicroInputMonitoringPermissionState
                    .CODEX_MICRO_INPUT_MONITORING_PERMISSION_STATE_NOT_APPLICABLE
              }
            })(n),
            screen: (function (e) {
              switch (e) {
                case "welcome":
                  return r.CodexMicroOnboardingScreen.CODEX_MICRO_ONBOARDING_SCREEN_WELCOME
                case "agent-keys":
                  return r.CodexMicroOnboardingScreen.CODEX_MICRO_ONBOARDING_SCREEN_AGENT_KEYS
                case "command-keys":
                  return r.CodexMicroOnboardingScreen.CODEX_MICRO_ONBOARDING_SCREEN_COMMAND_KEYS
              }
            })(i),
            stepType: (function (e) {
              switch (e) {
                case "flow-completed":
                  return r.CodexMicroOnboardingLifecycleStepType
                    .CODEX_MICRO_ONBOARDING_LIFECYCLE_STEP_TYPE_FLOW_COMPLETED
                case "flow-dismissed":
                  return r.CodexMicroOnboardingLifecycleStepType
                    .CODEX_MICRO_ONBOARDING_LIFECYCLE_STEP_TYPE_FLOW_DISMISSED
                case "input-monitoring-permission-granted":
                  return r.CodexMicroOnboardingLifecycleStepType
                    .CODEX_MICRO_ONBOARDING_LIFECYCLE_STEP_TYPE_INPUT_MONITORING_PERMISSION_GRANTED
                case "input-monitoring-settings-opened":
                  return r.CodexMicroOnboardingLifecycleStepType
                    .CODEX_MICRO_ONBOARDING_LIFECYCLE_STEP_TYPE_INPUT_MONITORING_SETTINGS_OPENED
                case "screen-continued":
                  return r.CodexMicroOnboardingLifecycleStepType
                    .CODEX_MICRO_ONBOARDING_LIFECYCLE_STEP_TYPE_SCREEN_CONTINUED
                case "screen-shown":
                  return r.CodexMicroOnboardingLifecycleStepType.CODEX_MICRO_ONBOARDING_LIFECYCLE_STEP_TYPE_SCREEN_SHOWN
                case "settings-opened":
                  return r.CodexMicroOnboardingLifecycleStepType
                    .CODEX_MICRO_ONBOARDING_LIFECYCLE_STEP_TYPE_SETTINGS_OPENED
              }
            })(o),
          })
        },
        Y: function (e, t, n, l, o) {
          ;(!1 === o &&
            ("detected" === t.status || "connected" === t.status) &&
            i(e, r.CodexMicroDeviceLifecycleStepType.CODEX_MICRO_DEVICE_LIFECYCLE_STEP_TYPE_FIRST_DETECTED, l),
            null != n &&
              i(
                e,
                (function (e) {
                  switch (e) {
                    case "connected":
                      return r.CodexMicroDeviceLifecycleStepType.CODEX_MICRO_DEVICE_LIFECYCLE_STEP_TYPE_CONNECTED
                    case "connection-failed":
                      return r.CodexMicroDeviceLifecycleStepType
                        .CODEX_MICRO_DEVICE_LIFECYCLE_STEP_TYPE_CONNECTION_FAILED
                    case "connection-lost":
                      return r.CodexMicroDeviceLifecycleStepType.CODEX_MICRO_DEVICE_LIFECYCLE_STEP_TYPE_CONNECTION_LOST
                    case "reconnected":
                      return r.CodexMicroDeviceLifecycleStepType.CODEX_MICRO_DEVICE_LIFECYCLE_STEP_TYPE_RECONNECTED
                  }
                })(n),
                l,
              ))
        },
      },
    )
  },
  e7so(e, t, n) {
    n.d(t, { CodexMicroBridge: () => eh })
    var r = n("alUj"),
      l = n("niyd"),
      i = n("ZG9f"),
      o = n("fo2r"),
      a = n("meUz"),
      s = n("AApV"),
      u = n("To5n"),
      c = n("ekLq"),
      d = n("sv7c"),
      g = n("ChYf"),
      p = n("OFP1"),
      h = n("sSHx"),
      m = n("q3HK"),
      f = n("hFXd"),
      T = n("jEN2"),
      y = n("YWcr"),
      v = n("bjS4"),
      S = n("Ot7V"),
      b = n("SGsN"),
      E = n("yWTM"),
      O = n("Q8aV"),
      C = n("XLpU"),
      I = n("Uokk")
    function _() {
      let e,
        t = (0, l.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, r.jsx)(I.A, {
              id: "codexMicro.command.unavailable",
              defaultMessage: "This action isn't available here",
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    var A = n("OWtl"),
      M = n("bIvi"),
      N = n("l0pH"),
      k = n("GaA7"),
      P = n("V3rO"),
      w = n("RxZZ"),
      R = n("d6Ff"),
      x = n("YHhr"),
      D = n("bPa2"),
      L = n("Bc5r"),
      K = n("owF8"),
      F = n("PNcY"),
      G = n("L0nj")
    let X = { type: "idle" }
    function Y(e, t, n) {
      switch (e.type) {
        case "idle":
          return "press" === t
            ? { state: { type: "pressed", pressedAt: n }, action: "start", timeoutAt: null }
            : { state: e, action: null, timeoutAt: null }
        case "pressed": {
          if ("release" !== t) return { state: e, action: null, timeoutAt: null }
          let r = e.pressedAt + 350
          return n >= r
            ? { state: X, action: "stop", timeoutAt: null }
            : { state: { type: "waiting-for-second-press", deadline: r }, action: null, timeoutAt: r }
        }
        case "waiting-for-second-press":
          if (n >= e.deadline) return { state: X, action: "stop", timeoutAt: null }
          if ("press" === t) return { state: { type: "latched" }, action: null, timeoutAt: null }
          return { state: e, action: null, timeoutAt: e.deadline }
        case "latched": {
          if ("press" !== t) return { state: e, action: null, timeoutAt: null }
          let r = n + 350
          return { state: { type: "suppressing-presses", deadline: r }, action: "stop", timeoutAt: r }
        }
        case "suppressing-presses":
          if (n < e.deadline) return { state: e, action: null, timeoutAt: e.deadline }
          return "press" === t
            ? { state: { type: "pressed", pressedAt: n }, action: "start", timeoutAt: null }
            : { state: X, action: null, timeoutAt: null }
      }
    }
    function U(e) {
      if (null == e || "skill" === e.type) return e
      let t = (0, K.$S)(e.commandId)
      return null == t ? null : { type: "command", command: t.id }
    }
    var W = n("aWet"),
      B = n("IqFu"),
      j = n("Exdi")
    let V = "reasoning",
      q = "[data-codex-composer-root]",
      $ = "data-composer-navigation-highlight",
      H = "data-composer-navigation-selected",
      z = "data-composer-navigation-open",
      Z = "button, a[href], input, select, textarea, [tabindex]:not([tabindex='-1'])",
      J = (0, o.vP)(A.u, null)
    class Q {
      onInteractionStateChange
      hasOpenNavigationSurface
      activeComposerKey = null
      selectedTargetId = V
      selectedTarget = null
      highlightedTarget = null
      interactionState = null
      selectedTargetOpen = !1
      selectedTargetObserver = null
      openSurfaceObserver = null
      highlightTimeout = null
      constructor(e = () => {}, t = () => !1) {
        ;((this.onInteractionStateChange = e), (this.hasOpenNavigationSurface = t))
      }
      move(e, t, n = null) {
        let r = this.getTargets(e, n),
          l = this.getSelectedTarget(r)
        if (null == l) return (this.clearHighlight(), null)
        let i = r.indexOf(l),
          o = r[(i + ("next" === t ? 1 : -1) + r.length) % r.length] ?? null
        return null == o
          ? null
          : ((this.selectedTargetId = o.id),
            this.setSelectedTarget(o.control),
            this.showHighlight(o.control),
            o.control)
      }
      getActivationTarget(e, t = null, n) {
        let r = this.getTargets(e, t)
        if (null != n) return (this.dispose(), r.find(({ id: e }) => e === n)?.control ?? null)
        let l = this.getSelectedTarget(r)
        return null == l
          ? (this.clearHighlight(), null)
          : ((this.selectedTargetId = l.id),
            this.setSelectedTarget(l.control),
            this.showHighlight(l.control),
            l.control)
      }
      clearHighlight() {
        ;(this.removeHighlight(),
          this.selectedTargetOpen || (this.stopOpenSurfaceTracking(), this.setInteractionState(null)))
      }
      dispose() {
        ;(this.clearHighlight(), this.setSelectedTarget(null))
      }
      getTargets(e, t) {
        return (
          this.setActiveComposer(t ?? e),
          Array.from(e.querySelectorAll("[data-composer-navigation-target]")).flatMap((t) => {
            var n, r
            if (t.closest(q) !== e) return []
            let l = t.dataset.composerNavigationTarget,
              i = (n = t).matches(Z) ? n : n.querySelector(Z)
            return null != l &&
              null != i &&
              (r = i).getClientRects().length > 0 &&
              !r.matches(":disabled") &&
              null == r.closest("[aria-disabled='true'], [data-disabled], [hidden], [aria-hidden='true'], [inert]")
              ? [{ control: i, id: l }]
              : []
          })
        )
      }
      setActiveComposer(e) {
        e !== this.activeComposerKey && ((this.activeComposerKey = e), (this.selectedTargetId = V), this.dispose())
      }
      getSelectedTarget(e) {
        let t = e.find(({ id: e }) => e === this.selectedTargetId) ?? e.find(({ id: e }) => e === V) ?? e[0] ?? null
        return (null != t && (this.selectedTargetId = t.id), this.setSelectedTarget(t?.control ?? null), t)
      }
      setSelectedTarget(e) {
        e === this.selectedTarget ||
          (this.selectedTargetObserver?.disconnect(),
          (this.selectedTargetObserver = null),
          this.stopOpenSurfaceTracking(),
          this.selectedTargetOpen && ((this.selectedTargetOpen = !1), this.setInteractionState(null)),
          this.selectedTarget?.removeAttribute(z),
          this.selectedTarget?.removeAttribute(H),
          (this.selectedTarget = e),
          e?.setAttribute(H, ""),
          null != e &&
            (this.syncSelectedTargetOpen(),
            (this.selectedTargetObserver = new MutationObserver(() => {
              if (this.selectedTarget === e) {
                if (!e.isConnected) {
                  ;(this.selectedTargetObserver?.disconnect(),
                    (this.selectedTargetObserver = null),
                    this.stopOpenSurfaceTracking(),
                    (this.selectedTargetOpen = !1),
                    this.removeHighlight(),
                    e.removeAttribute(z),
                    e.removeAttribute(H),
                    (this.selectedTarget = null),
                    this.setInteractionState(null))
                  return
                }
                this.syncSelectedTargetOpen()
              }
            })),
            this.selectedTargetObserver.observe(e, {
              attributeFilter: ["aria-expanded", "data-state"],
              attributes: !0,
            }),
            this.selectedTargetObserver.observe(e.closest(q) ?? document.body, { childList: !0, subtree: !0 })))
      }
      showHighlight(e) {
        ;(this.removeHighlight(),
          (this.highlightedTarget = e),
          e.dataset.composerNavigationTarget !== V && e.scrollIntoView({ block: "nearest", inline: "nearest" }),
          e.setAttribute($, ""),
          this.startOpenSurfaceTracking(),
          this.selectedTargetOpen || this.setInteractionState("selected"),
          (this.highlightTimeout = globalThis.setTimeout(() => {
            ;(e.removeAttribute($),
              this.highlightedTarget === e &&
                ((this.highlightedTarget = null),
                (this.highlightTimeout = null),
                this.selectedTargetOpen || (this.stopOpenSurfaceTracking(), this.setInteractionState(null))))
          }, 2e3)))
      }
      removeHighlight() {
        ;(null != this.highlightTimeout &&
          (globalThis.clearTimeout(this.highlightTimeout), (this.highlightTimeout = null)),
          this.highlightedTarget?.removeAttribute($),
          (this.highlightedTarget = null))
      }
      startOpenSurfaceTracking() {
        null == this.openSurfaceObserver &&
          null != this.selectedTarget &&
          ((this.openSurfaceObserver = new MutationObserver(() => {
            this.syncSelectedTargetOpen()
          })),
          this.openSurfaceObserver.observe(document.body, {
            attributeFilter: ["aria-expanded", "data-state"],
            attributes: !0,
            childList: !0,
            subtree: !0,
          }),
          this.syncSelectedTargetOpen())
      }
      stopOpenSurfaceTracking() {
        ;(this.openSurfaceObserver?.disconnect(), (this.openSurfaceObserver = null))
      }
      syncSelectedTargetOpen() {
        let e = this.selectedTarget
        if (null == e) return
        let t = e.matches('[aria-expanded="true"], [data-state="open"]') || this.hasOpenNavigationSurface()
        ;(e.toggleAttribute(z, t),
          t !== this.selectedTargetOpen &&
            ((this.selectedTargetOpen = t),
            this.setInteractionState(t ? "open" : this.highlightedTarget === e ? "selected" : null),
            t || null != this.highlightedTarget || this.stopOpenSurfaceTracking()))
      }
      setInteractionState(e) {
        e !== this.interactionState && ((this.interactionState = e), this.onInteractionStateChange(e))
      }
    }
    var ee = n("Zzqb"),
      et = n("Om6N"),
      en = n("yBYg"),
      er = n("z3Uu"),
      el = n("muZm"),
      ei = n("oLQu"),
      eo = n("CyfE"),
      ea = n("Dn1B")
    let es = (0, E.w9)({ entrypoint: "home" }),
      eu = /^AG0[0-5]$/,
      ec = '[data-composer-navigation-target="add-context"][aria-expanded="true"]',
      ed = '[data-app-shell-active-page="false"]',
      eg = ['[role="menu"][data-state="open"]', '[role="listbox"][data-state="open"]', ec].join(", "),
      ep = '[role="dialog"][data-state="open"]'
    function eh() {
      let e,
        t = (0, l.c)(1),
        n = k.appServices.codexMicro
      return null == n
        ? null
        : (t[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, r.jsx)(em, { codexMicro: n })), (t[0] = e))
            : (e = t[0]),
          e)
    }
    function em(e) {
      let t,
        n,
        u,
        c = (0, l.c)(7),
        { codexMicro: d } = e,
        g = (0, o.gh)(A.u),
        { status: p } = (0, o.Ul)(eo.rx),
        h = (0, s.useRef)(!1)
      return (
        c[0] !== d || c[1] !== g
          ? ((t = () => {
              var e, t
              let n,
                r,
                l,
                o,
                s = !0,
                u =
                  ((e = g),
                  (n = !0),
                  (r = !1),
                  (l = !1),
                  (o = (t = d).subscribeDevice(
                    new (class extends i.TF {
                      stateChanged(t, l) {
                        if (!n) return
                        r = !0
                        let i = null == l ? void 0 : e.get(j.w)
                        ;(eT(e, t), null != l && (0, W.Y)(e, t, l.transition, l.transport, i))
                      }
                      ownershipChanged(t) {
                        n && ((l = !0), e.set(eo.VZ, t))
                      }
                    })(),
                  )),
                  t.getState().then((t) => {
                    n && !r && eT(e, t)
                  }),
                  t.ownsPrimaryWindow().then((t) => {
                    n && !l && e.set(eo.VZ, t)
                  }),
                  () => {
                    ;((n = !1), o[Symbol.dispose]())
                  }),
                c = null,
                p = null,
                h = null,
                m = !1,
                f = () => {
                  if (!s) {
                    ;((h = null), (m = !1))
                    return
                  }
                  let e = h
                  if (((h = null), null == e)) {
                    m = !1
                    return
                  }
                  d.updateLighting(e).then(f, f)
                },
                T = g.watch((e) => {
                  let { get: t } = e
                  if (!t(eo.VZ)) {
                    ;((c = null), (p = null), (h = null))
                    return
                  }
                  let n = t(ea.t),
                    r = n.slots.map(ef),
                    l = "custom" === (0, w.CN)(t, a.$VP.agentSource) ? (t(B.WN) ?? B.wc) : null,
                    i = n.slots.map((e) => {
                      let { id: t } = e,
                        n = (0, B.XA)(t),
                        r = null == n ? null : l?.[n]
                      if (null == r || !("type" in r)) return "thread"
                      if ("command" !== r.type) return "action"
                      let { commandId: i } = r
                      return "openOrbit" === i ? "chat-action" : null != (0, K.ed)(i) ? "recent-thread" : "action"
                    }),
                    o = (0, w.CN)(t, a.$VP.singleTapAgentKeys),
                    s = JSON.stringify({ agentThreadKeys: r, agentKeyKinds: i, singleTapAgentKeys: o })
                  s !== c && ((c = s), d.updateAgentThreadKeys(r, i, o))
                  let u = t(el.CX),
                    g = (0, en.Uv)(t(en.FM)),
                    T = t(J),
                    y = n
                  null != u
                    ? (y = { ...n, slots: u })
                    : null != g
                      ? (y = {
                          ...n,
                          preserveSelectionLighting: !0,
                          slots: g,
                          snakingAmbientStatus: "error",
                          suspendDeviceStatusRefresh: !0,
                          voiceState: "idle",
                        })
                      : null != T &&
                        (y = {
                          ...n,
                          preserveSelectionLighting: !0,
                          slots:
                            "open" === T
                              ? n.slots.map(({ id: e }) => ({
                                  id: e,
                                  threadKey: null,
                                  title: null,
                                  selected: !1,
                                  status: 0 === e ? "error" : "off",
                                }))
                              : n.slots,
                          snakingAmbientStatus: "open" === T ? "unread" : "working",
                        })
                  let v = (0, er.o)(y)
                  v !== p && ((p = v), (h = y), m || ((m = !0), f()))
                }),
                y = (0, P.nu)((e, t) => {
                  let { clientThreadId: n, conversationId: r } = t
                  ;(0, B.iC)(g, n, r)
                })
              return () => {
                ;((s = !1), u(), (h = null), T(), y())
              }
            }),
            (n = [d, g]),
            (c[0] = d),
            (c[1] = g),
            (c[2] = t),
            (c[3] = n))
          : ((t = c[2]), (n = c[3])),
        (0, s.useEffect)(t, n),
        c[4] !== d || c[5] !== p
          ? ((u = "connected" === p ? (0, r.jsx)(ev, { codexMicro: d, miniGameRearmRequiredRef: h }) : null),
            (c[4] = d),
            (c[5] = p),
            (c[6] = u))
          : (u = c[6]),
        u
      )
    }
    function ef(e) {
      return e.threadKey
    }
    function eT(e, t) {
      ;((0, eo.Fc)(e, t), ("detected" === t.status || "connected" === t.status) && (0, ei.Wu)(e, t.model))
    }
    function ey(e, t, n) {
      return (
        ("manageTasks" !== t || !!e.get(h.U).isCapable || !!e.get(g.G, { name: "automations.cloud" }).isCapable) &&
        ((0, K.$S)(t)?.requiredAccess == null || !!e.get(p.Xr)) &&
        (0, m.d1)(t, n)
      )
    }
    function ev(e) {
      let t,
        n,
        c,
        d,
        g,
        p,
        h,
        f,
        E,
        I,
        k,
        W,
        j,
        V,
        q,
        $,
        H,
        z,
        Z,
        er,
        el,
        ei,
        ea,
        ed,
        eg = (0, l.c)(67),
        { codexMicro: eh, miniGameRearmRequiredRef: em } = e,
        ef = (0, o.gh)(A.u),
        eT = (0, u.zy)()
      eg[0] !== eT.pathname
        ? ((t = eT.pathname.startsWith("/settings/codex-micro")), (eg[0] = eT.pathname), (eg[1] = t))
        : (t = eg[1])
      let ev = t,
        eL = (0, u.Zp)(),
        eK = (0, L.M0)(),
        eF = (0, O.p8)(),
        eG = (0, w.iK)(a.$VP.agentSource),
        eX = (0, w.iK)(a.$VP.layout),
        eY = (0, o.Ul)(eo.VZ),
        eU = (0, o.Ul)(B.WN)
      eg[2] !== eX ? ((n = (0, F.Sc)(eX)), (eg[2] = eX), (eg[3] = n)) : (n = eg[3])
      let eW = n,
        eB = (0, N.g)(),
        ej = (0, o.Ul)(C.Jb),
        eV = (eB || ej) && "realtime" === eW.voiceButtonMode ? "realtime" : "push-to-talk",
        eq = eY && "realtime" === eV
      eg[4] !== ev || eg[5] !== eq
        ? ((c = { enabled: eq, isCodexMicroSettings: ev }), (eg[4] = ev), (eg[5] = eq), (eg[6] = c))
        : (c = eg[6])
      let { handleGesture: e$ } = (function (e) {
        let t,
          n,
          i,
          a,
          u,
          c,
          d = (0, l.c)(13),
          { enabled: g, isCodexMicroSettings: p } = e,
          h = (0, o.gh)(A.u),
          f = (0, s.useRef)(null),
          T = (0, s.useRef)(!1)
        d[0] !== p || d[1] !== h
          ? ((t = (e) => {
              let t = (0, m.d1)(
                "short-press" === e ? "realtimeVoice.toggleMicrophoneMute" : "realtimeVoice.endCall",
                "codex_micro_hid",
              )
              ;(t || "short-press" !== e || (t = (0, m.d1)("composer.startVoiceMode", "codex_micro_hid")),
                t ||
                  "long-press" === e ||
                  p ||
                  h
                    .get(b.Id)
                    .warning((0, r.jsx)(_, {}), {
                      duration: 3,
                      hasCloseButton: !1,
                      id: "codex-micro-command-unavailable",
                    }))
            }),
            (d[0] = p),
            (d[1] = h),
            (d[2] = t))
          : (t = d[2])
        let y = (0, M.K)(t)
        d[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = () => {
              ;(null != f.current && (globalThis.clearTimeout(f.current), (f.current = null)), (T.current = !1))
            }),
            (d[3] = n))
          : (n = d[3])
        let v = (0, M.K)(n)
        d[4] !== y || d[5] !== g
          ? ((i = (e) => {
              if (g) {
                if ("release" === e) {
                  if (T.current) {
                    T.current = !1
                    return
                  }
                  if (null == f.current) return
                  ;(globalThis.clearTimeout(f.current), (f.current = null), y("short-press"))
                  return
                }
                null != f.current ||
                  T.current ||
                  (f.current = globalThis.setTimeout(() => {
                    ;((f.current = null), (T.current = !0), y("long-press"))
                  }, 500))
              }
            }),
            (d[4] = y),
            (d[5] = g),
            (d[6] = i))
          : (i = d[6])
        let S = (0, M.K)(i)
        return (
          d[7] !== v || d[8] !== g
            ? ((a = () => (g || v(), v)), (u = [v, g]), (d[7] = v), (d[8] = g), (d[9] = a), (d[10] = u))
            : ((a = d[9]), (u = d[10])),
          (0, s.useEffect)(a, u),
          d[11] !== S ? ((c = { handleGesture: S }), (d[11] = S), (d[12] = c)) : (c = d[12]),
          c
        )
      })(c)
      eg[7] !== eG ||
      eg[8] !== eU ||
      eg[9] !== eW.analogStick ||
      eg[10] !== eW.encoder ||
      eg[11] !== eW.encoderMode ||
      eg[12] !== eW.slots
        ? ((d =
            Object.values(eW.slots).some(eI) ||
            Object.values(eW.analogStick).some(eC) ||
            ("custom" === eW.encoderMode && Object.values(eW.encoder).some(eO)) ||
            ("custom" === eG && Object.values(eU ?? B.wc).some(eE))),
          (eg[7] = eG),
          (eg[8] = eU),
          (eg[9] = eW.analogStick),
          (eg[10] = eW.encoder),
          (eg[11] = eW.encoderMode),
          (eg[12] = eW.slots),
          (eg[13] = d))
        : (d = eg[13])
      let eH = d
      eg[14] !== eH ? ((g = { enabled: eH }), (eg[14] = eH), (eg[15] = g)) : (g = eg[15])
      let { skills: ez } = (0, D.a$)(void 0, void 0, g),
        eZ = (0, s.useRef)(null),
        eJ = (0, s.useRef)(en.n6)
      eg[16] === Symbol.for("react.memo_cache_sentinel") ? ((p = new Set()), (eg[16] = p)) : (p = eg[16])
      let eQ = (0, s.useRef)(p),
        e0 = (0, s.useRef)(X),
        e1 = (0, s.useRef)(null),
        e2 = (0, s.useRef)(eV),
        e3 = (0, s.useRef)(null),
        e5 = (0, s.useRef)(null),
        e6 = (0, s.useRef)(null),
        e4 = (0, s.useRef)(!1),
        e8 = (0, s.useRef)(null),
        e7 = (0, s.useRef)(null)
      eg[17] !== ef
        ? ((h = function () {
            return (null == e7.current && (e7.current = new Q((e) => ef.set(J, e), eb)), e7.current)
          }),
          (eg[17] = ef),
          (eg[18] = h))
        : (h = eg[18])
      let e9 = h
      eg[19] === Symbol.for("react.memo_cache_sentinel")
        ? ((f = function () {
            null != e8.current && (globalThis.clearTimeout(e8.current), (e8.current = null))
          }),
          (eg[19] = f))
        : (f = eg[19])
      let te = f
      eg[20] === Symbol.for("react.memo_cache_sentinel")
        ? ((E = function () {
            ;(te(),
              (e8.current = globalThis.setTimeout(() => {
                e8.current = null
                let e = eP()
                null != e && ew(e) && eA("Escape", e)
              }, 1500)))
          }),
          (eg[20] = E))
        : (E = eg[20])
      let tt = E
      eg[21] === Symbol.for("react.memo_cache_sentinel")
        ? ((I = function (e) {
            let t = globalThis.performance.now(),
              n = Y(e0.current, e, t)
            ;((e0.current = n.state),
              null != e1.current && (globalThis.clearTimeout(e1.current), (e1.current = null)),
              e_(n.action))
            let r = n.timeoutAt
            null != r &&
              (e1.current = globalThis.setTimeout(
                () => {
                  e1.current = null
                  let e = Y(e0.current, "timeout", r)
                  ;((e0.current = e.state), e_(e.action))
                },
                Math.max(0, r - t),
              ))
          }),
          (eg[21] = I))
        : (I = eg[21])
      let tn = I
      eg[22] === Symbol.for("react.memo_cache_sentinel")
        ? ((k = function () {
            for (let e of eQ.current) globalThis.clearTimeout(e)
            eQ.current.clear()
          }),
          (eg[22] = k))
        : (k = eg[22])
      let tr = k
      eg[23] === Symbol.for("react.memo_cache_sentinel")
        ? ((W = function (e, t, n) {
            if (!t) return e() ? "triggered" : "unavailable"
            let r = globalThis.setTimeout(() => {
              ;(eQ.current.delete(r), n(e() ? "triggered" : "unavailable"))
            }, 220)
            return (eQ.current.add(r), null)
          }),
          (eg[23] = W))
        : (W = eg[23])
      let tl = W
      eg[24] !== ez
        ? ((j = function (e) {
            let t = ez.find((t) => t.enabled && t.name === e.skillName && t.path === e.skillPath)
            return null != t && ((0, v.o)((0, y.qP)(t)), !0)
          }),
          (eg[24] = ez),
          (eg[25] = j))
        : (j = eg[25])
      let ti = j
      eg[26] !== ti || eg[27] !== ev || eg[28] !== ef
        ? ((V = function (e) {
            var t
            let n =
              ((t = (0, F.Sc)((0, w.CN)(ef.get, a.$VP.layout))), "custom" === t.encoderMode ? U(t.encoder[e]) : null)
            null !=
              eD(
                n?.type === "command" && ("previousThread" === n.command || "nextThread" === n.command)
                  ? `${ep}:not([aria-modal="false"])`
                  : ep,
              ) ||
              (n?.type === "skill"
                ? ti(n)
                : n?.type !== "command" ||
                  ey(ef, n.command, "codex_micro_encoder") ||
                  ev ||
                  ef
                    .get(b.Id)
                    .warning((0, r.jsx)(_, {}), {
                      duration: 3,
                      hasCloseButton: !1,
                      id: "codex-micro-command-unavailable",
                    }))
          }),
          (eg[26] = ti),
          (eg[27] = ev),
          (eg[28] = ef),
          (eg[29] = V))
        : (V = eg[29])
      let to = V
      eg[30] !== ef
        ? ((q = function (e, t) {
            ;(null != e5.current && globalThis.clearTimeout(e5.current),
              (0, et.qJ)(ef, e, t),
              (e5.current = globalThis.setTimeout(() => {
                ;((e5.current = null), (0, et.hT)(ef))
              }, 600)))
          }),
          (eg[30] = ef),
          (eg[31] = q))
        : (q = eg[31])
      let ta = q
      eg[32] === Symbol.for("react.memo_cache_sentinel")
        ? (($ = () => {
            ;(null != e1.current && (globalThis.clearTimeout(e1.current), (e1.current = null)),
              "idle" !== e0.current.type && "suppressing-presses" !== e0.current.type && e_("stop"),
              (e0.current = X))
          }),
          (eg[32] = $))
        : ($ = eg[32])
      let ts = (0, s.useEffectEvent)($)
      ;(eg[33] !== ts || eg[34] !== eV
        ? ((H = () => {
            e2.current !== eV && ((e2.current = eV), ts())
          }),
          (eg[33] = ts),
          (eg[34] = eV),
          (eg[35] = H))
        : (H = eg[35]),
        eg[36] !== eV ? ((z = [eV]), (eg[36] = eV), (eg[37] = z)) : (z = eg[37]),
        (0, s.useEffect)(H, z),
        eg[38] !== ts || eg[39] !== ef
          ? ((Z = () => {
              let e = () => {
                  ;(null != e3.current && (globalThis.clearTimeout(e3.current), (e3.current = null)),
                    null != e5.current && (globalThis.clearTimeout(e5.current), (e5.current = null)),
                    null != e6.current && (globalThis.clearTimeout(e6.current), (e6.current = null)),
                    (e4.current = !1),
                    te(),
                    e7.current?.dispose(),
                    (e7.current = null),
                    ef.set(J, null),
                    tr(),
                    ts(),
                    (eZ.current = null),
                    (eJ.current = en.n6),
                    ef.set(eo.HI, eS),
                    (0, et.ub)(ef))
                },
                t = ef.watch((t) => {
                  let { get: n } = t
                  n(eo.VZ) || e()
                })
              return () => {
                ;(t(), e())
              }
            }),
            (eg[38] = ts),
            (eg[39] = ef),
            (eg[40] = Z))
          : (Z = eg[40]),
        eg[41] !== ef ? ((er = [ef]), (eg[41] = ef), (eg[42] = er)) : (er = eg[42]),
        (0, s.useEffect)(Z, er),
        eg[43] !== e9 ||
        eg[44] !== e$ ||
        eg[45] !== ti ||
        eg[46] !== ev ||
        eg[47] !== eW ||
        eg[48] !== eL ||
        eg[49] !== eK ||
        eg[50] !== to ||
        eg[51] !== ef ||
        eg[52] !== eF ||
        eg[53] !== eV
          ? ((el = (e) => {
              ;(0, eo.NS)(ef, e)
              let t = null == e.slot ? null : (0, B.XA)(e.slot),
                n = null != t && "custom" === (0, w.CN)(ef.get, a.$VP.agentSource) ? (ef.get(B.WN) ?? B.wc)[t] : null,
                l = null != n && !("threadKey" in n),
                i = ef.get(en.FM)
              if ((0, en.PK)(i, e)) return
              if (1 === e.act && eu.test(e.key) && !l) {
                let t = ek()
                if (null != t) {
                  "AG00" === e.key &&
                    eA(
                      "Escape",
                      (t.matches(ec)
                        ? t.closest("[data-codex-composer-root]")?.querySelector("[data-codex-composer]")
                        : null) ?? t,
                    )
                  return
                }
              }
              2 === e.act &&
                ("ENC_CW" === e.key || "ENC_CC" === e.key) &&
                (null != e3.current && globalThis.clearTimeout(e3.current),
                (e3.current = globalThis.setTimeout(() => {
                  ;((0, eo.QY)(ef), (e3.current = null))
                }, 180)))
              let o = 2 !== e.act ? null : "ENC_CW" === e.key ? "ArrowUp" : "ENC_CC" === e.key ? "ArrowDown" : null
              if (null != o) {
                if ("custom" === eW.encoderMode) return void to("ENC_CW" === e.key ? "right" : "left")
                if ("reasoning" === eW.encoderMode) {
                  if (null != eD(ep)) return
                  let e = (0, T.j_)()
                  if (null == e || null == e9().getActivationTarget(e.root, e.composerId, "reasoning")) return
                  ;((0, m.d1)(
                    "ArrowUp" === o ? "composer.decreaseReasoningEffort" : "composer.increaseReasoningEffort",
                    "codex_micro_encoder",
                  ),
                    null != eP() && tt())
                  return
                }
                if ("conversation-scroll" === eW.encoderMode) return void eN(o)
                let t = ek()
                if (null != t) return void eA(o, t)
                if (null != eD(ep)) return
                let n = ex()
                if (null != n) return void eM(o, n)
                let r = (0, T.j_)()
                return void (null != r && e9().move(r.root, "ArrowDown" === o ? "next" : "previous", r.composerId))
              }
              let s = (function (e, t, n) {
                let r
                if ("ENC_CW" === e.key || "ENC_CC" === e.key) return null
                if (e.key.startsWith("ENC"))
                  return 1 === e.act ? { type: "encoder-press" } : 0 === e.act ? { type: "encoder-release" } : null
                if (null == n || "threadKey" in n) {
                  let n =
                    t.separateMicrophoneKeys || ("ACT10" !== e.key && "ACT11" !== e.key)
                      ? (0, F.XA)(e.key)
                      : "ACT10_ACT11"
                  if (null == n || (!t.separateMicrophoneKeys && "ACT11" === e.key)) return null
                  r = (0, F.pr)(t.slots[n])
                } else
                  switch (n.type) {
                    case "command": {
                      let t = (0, K.$S)(n.commandId)
                      return 1 === e.act && null != t ? { type: "command", command: t.id } : null
                    }
                    case "skill":
                      return 1 === e.act ? n : null
                    case "keycap":
                      r = (0, F.pr)({ keycapId: n.keycapId })
                  }
                return null == r
                  ? null
                  : "push-to-talk" === r.type
                    ? 1 === e.act
                      ? { type: "push-to-talk-press" }
                      : 0 === e.act
                        ? { type: "push-to-talk-release" }
                        : null
                    : 1 === e.act
                      ? r
                      : null
              })(e, eW, n)
              if (s?.type === "encoder-press") {
                if (null != e6.current || e4.current) return
                e6.current = globalThis.setTimeout(() => {
                  ;((e6.current = null),
                  (e4.current = !0),
                  e7.current?.clearHighlight(),
                  "custom" === (0, F.Sc)((0, w.CN)(ef.get, a.$VP.layout)).encoderMode)
                    ? to("longPress")
                    : eL("/settings/codex-micro")
                }, 500)
                return
              }
              if (s?.type === "encoder-release") {
                if (e4.current) {
                  e4.current = !1
                  return
                }
                if (null == e6.current) return
                if ((globalThis.clearTimeout(e6.current), (e6.current = null), "custom" === eW.encoderMode))
                  return void to("click")
                if ("conversation-scroll" === eW.encoderMode) return void eN("bottom")
                let e = ek()
                if (null != e) {
                  let t = eP()
                  if ("reasoning" === eW.encoderMode && null != t && ew(t)) {
                    let e,
                      n =
                        null == (e = t.querySelector("[data-model-picker-view-toggle]")) ||
                        "false" === e.dataset.interactive ||
                        null !=
                          e.closest(
                            ":disabled, [aria-disabled='true'], [data-disabled], [hidden], [aria-hidden='true'], [inert]",
                          )
                          ? null
                          : e
                    if (null != n) {
                      ;(te(), n.focus(), eA("Enter", n))
                      return
                    }
                  }
                  let n =
                    "reasoning" === eW.encoderMode &&
                    null != t &&
                    eR(t) &&
                    e !== t &&
                    e.matches('[role="menu"][data-state="open"]')
                  ;(eA("Enter", e),
                    n &&
                      globalThis.queueMicrotask(() => {
                        e.isConnected && eA("ArrowLeft", e)
                      }),
                    "reasoning" === eW.encoderMode && null != t && eR(t) && tt())
                  return
                }
                let t = eD(ep)
                if (null != t) return void eA("Enter", t)
                let n = ex()
                if (null != n) return void eM("Enter", n)
                let r = (0, T.j_)(),
                  l =
                    null == r
                      ? null
                      : (e9().getActivationTarget(
                          r.root,
                          r.composerId,
                          "reasoning" === eW.encoderMode ? "reasoning" : void 0,
                        ) ?? null)
                if (null != l) {
                  ;("reasoning" !== eW.encoderMode && l.focus(),
                    "add-context" === l.dataset.composerNavigationTarget ? l.click() : eA("Enter", l),
                    "reasoning" === eW.encoderMode && tt())
                  return
                }
                return void eA("Enter")
              }
              if (s?.type === "command" && !(null != n && "commandId" in n && null != (0, K.ed)(n.commandId))) {
                ey(ef, s.command, "codex_micro_hid") ||
                  ev ||
                  ef
                    .get(b.Id)
                    .warning((0, r.jsx)(_, {}), {
                      duration: 3,
                      hasCloseButton: !1,
                      id: "codex-micro-command-unavailable",
                    })
                return
              }
              if (s?.type === "external-url")
                return void (0, S.E0)({ href: s.url, initiator: "open_in_browser_bridge" })
              if (s?.type === "composer-text") return void (0, v.o)(s.text)
              if (s?.type === "skill") return void ti(s)
              if (s?.type === "push-to-talk-press" || s?.type === "push-to-talk-release") {
                let e = "push-to-talk-press" === s.type ? "press" : "release"
                "realtime" === eV ? e$(e) : tn(e)
                return
              }
              if (1 !== e.act || null == e.slot) return
              let u = (0, R.Pc)(e.threadKey)
              if (null == u) {
                null == e.threadKey &&
                  "custom" === (0, w.CN)(ef.get, a.$VP.agentSource) &&
                  null != t &&
                  null == n &&
                  (0, B.ZK)(ef, t, ef.get(P.RH, es)) &&
                  eF()
                return
              }
              ;(null != e.slot && (0, B.Bj)(ef, e.slot, u.key), (0, x.Dz)(ef, u.key, eK, eL))
            }),
            (eg[43] = e9),
            (eg[44] = e$),
            (eg[45] = ti),
            (eg[46] = ev),
            (eg[47] = eW),
            (eg[48] = eL),
            (eg[49] = eK),
            (eg[50] = to),
            (eg[51] = ef),
            (eg[52] = eF),
            (eg[53] = eV),
            (eg[54] = el))
          : (el = eg[54]))
      let tu = (0, s.useEffectEvent)(el)
      eg[55] !== ti || eg[56] !== eW.analogStick || eg[57] !== em || eg[58] !== ef || eg[59] !== ta
        ? ((ei = (e) => {
            var t
            let n
            ;(0, eo.Yf)(ef, e)
            let r = eZ.current,
              l = ef.get(eo.d5),
              i = (0, en.aj)()
            if (null != ef.get(en.FM)) {
              ;((em.current = !0), (eJ.current = en.n6), (eZ.current = null))
              return
            }
            if (em.current) {
              ;((eZ.current = null), e.distance <= 0.1 && (em.current = !1))
              return
            }
            if (null == i || l) eJ.current = en.n6
            else {
              let t = (0, en.pZ)(eJ.current, e, globalThis.performance.now())
              if (((eJ.current = t.state), t.activated)) {
                ;(tr(),
                  (em.current = !0),
                  (eZ.current = null),
                  (0, en.DG)(ef),
                  ef.set(en.FM, { composerId: i, game: (0, en.kf)() }),
                  ta(e, 1))
                return
              }
              if (t.captured) {
                ;(tr(), (eZ.current = null), ta(e, t.progress))
                return
              }
            }
            let o =
              ((t = eW.analogStick),
              (n = (0, G.pU)(e)),
              { action: l || null == n || n === r ? null : U(t[n]), activeDirection: n })
            eZ.current = o.activeDirection
            let a = function (t) {
                ;(null != e5.current && (globalThis.clearTimeout(e5.current), (e5.current = null)),
                  (0, et.yn)(ef, {
                    activeDirection: o.activeDirection,
                    enabled: !l,
                    event: e,
                    executionStatus: t,
                    mapping: eW.analogStick,
                    previousActiveDirection: r,
                  }).visible &&
                    (e5.current = globalThis.setTimeout(() => {
                      ;((e5.current = null), (eZ.current = null), (0, et.hT)(ef))
                    }, 600)))
              },
              s = !1,
              u = null
            if (o.action?.type === "command") {
              let e = o.action.command
              s = null == (u = tl(() => ey(ef, e, "codex_micro_joystick"), null != i, a))
            } else if (o.action?.type === "skill") {
              let e = o.action
              s = null == (u = tl(() => ti(e), null != i, a))
            }
            s || a(u)
          }),
          (eg[55] = ti),
          (eg[56] = eW.analogStick),
          (eg[57] = em),
          (eg[58] = ef),
          (eg[59] = ta),
          (eg[60] = ei))
        : (ei = eg[60])
      let tc = (0, s.useEffectEvent)(ei)
      return (
        eg[61] !== eh || eg[62] !== tu || eg[63] !== tc
          ? ((ea = () => {
              var e
              let t, n
              return (
                (e = { hid: (e) => tu(e), joystick: (e) => tc(e) }),
                (t = !0),
                (n = eh.subscribeInput(
                  new (class extends i.TF {
                    hid(n) {
                      t && (e.hid(n), ee.b.emit(n))
                    }
                    joystick(n) {
                      t && (e.joystick(n), ee.Se.emit(n))
                    }
                  })(),
                )),
                () => {
                  ;((t = !1), n[Symbol.dispose]())
                }
              )
            }),
            (eg[61] = eh),
            (eg[62] = tu),
            (eg[63] = tc),
            (eg[64] = ea))
          : (ea = eg[64]),
        eg[65] !== eh ? ((ed = [eh]), (eg[65] = eh), (eg[66] = ed)) : (ed = eg[66]),
        (0, s.useEffect)(ea, ed),
        null
      )
    }
    function eS(e) {
      return { ...e, joystick: { angle: 0, distance: 0 }, knobPulse: null, pressedKeys: [] }
    }
    function eb() {
      return null != ek()
    }
    function eE(e) {
      return null != e && "type" in e && "skill" === e.type
    }
    function eO(e) {
      return e?.type === "skill"
    }
    function eC(e) {
      return e?.type === "skill"
    }
    function eI(e) {
      return e.action?.type === "skill"
    }
    function e_(e) {
      null != e && ("start" === e ? ee.ts.emit() : ee.Xw.emit())
    }
    function eA(e, t = window) {
      let n = document.activeElement
      ;(null != n && (!(t instanceof Element) || t.contains(n)) ? n : t).dispatchEvent(
        new KeyboardEvent("keydown", { bubbles: !0, cancelable: !0, code: f.F, key: e }),
      )
    }
    function eM(e, t) {
      t.hasAttribute("data-codex-composer-request-navigation")
        ? eA(e, t)
        : t.hasAttribute("data-codex-approval-surface") &&
          (function (e, t) {
            let n = Array.from(t.querySelectorAll("button:not(:disabled):not([aria-haspopup='menu'])")).filter(
              (e) => null == e.closest(`[hidden],[aria-hidden='true'],[inert],${ed}`),
            )
            if (0 === n.length) return
            let r = document.activeElement,
              l = r instanceof HTMLButtonElement && t.contains(r) ? n.indexOf(r) : n.length - 1,
              i = l >= 0 ? l : n.length - 1
            "Enter" === e ? n[i]?.click() : n[(i + ("ArrowDown" === e ? 1 : -1) + n.length) % n.length]?.focus()
          })(e, t)
    }
    function eN(e) {
      if (null != eD(ep)) return
      let { reviewScroll: t, timelineScroll: n } = c.IX,
        r = eD('[data-app-shell-right-panel-full-width="true"]'),
        l = `[inert], nav, [role="navigation"], ${ed}`,
        i = r
          ? Array.from(
              document.querySelectorAll(
                `aside[data-app-shell-focus-area="right-panel"] :is(${t}, .cm-scroller, .overflow-auto, .overflow-y-auto, .overflow-scroll, .overflow-y-scroll):not(${l}, :is(${l}) *)`,
              ),
            ).find((e) => e.scrollHeight > e.clientHeight)
          : ((0, T.j_)()?.root.closest(n) ?? eD(n))
      if (null == i) return
      if ("bottom" === e)
        return void (r ? (i.scrollTop = i.scrollHeight) : (0, d.dG)(i, { type: "edge", edge: "bottom" }))
      let o = "ArrowUp" === e ? -160 : 160
      ;(i.dispatchEvent(new WheelEvent("wheel", { bubbles: !0, deltaY: o })),
        r ? (i.scrollTop += o) : (0, d.dG)(i, { type: "pixels", y: o }))
    }
    function ek() {
      let e = document.activeElement?.closest(eg)
      return null != e && null == e.closest(ed) ? e : eD(eg)
    }
    function eP() {
      return (
        Array.from(document.querySelectorAll('[role="menu"][data-state="open"]')).find(
          (e) => null == e.closest(ed) && null != e.querySelector("[data-model-picker-view]"),
        ) ?? null
      )
    }
    function ew(e) {
      return null != e.querySelector('[data-model-picker-view="simple"]')
    }
    function eR(e) {
      return null != e.querySelector('[data-model-picker-view="advanced"]')
    }
    function ex() {
      return eD("[data-codex-composer-request-navigation], [data-codex-approval-surface]")
    }
    function eD(e) {
      return document.querySelector(`:is(${e}):not(${ed} *)`)
    }
  },
  owF8(e, t, n) {
    var r = n("AGyq"),
      l = n("q3HK")
    let i = r.zQ.filter(
      (e) => ("webview" === e.kind && (0, r._Q)(e, "electron")) || ("electron-only" === e.kind && (0, l.Zu)(e.id)),
    )
    n.d(
      t,
      {},
      {
        $S: function (e) {
          let t = "newThread" === e ? "newTask" : e
          return i.find((e) => e.id === t) ?? null
        },
        Fh: i,
        ed: function (e) {
          let t = /^recentThread([1-6])$/.exec(e)
          return null == t ? null : Number(t[1]) - 1
        },
      },
    )
  },
  IqFu(e, t, n) {
    var r = n("fo2r"),
      l = n("meUz"),
      i = n("Biv6"),
      o = n("m22M"),
      a = n("OWtl"),
      s = n("RxZZ"),
      u = n("kfGJ"),
      c = n("d6Ff"),
      d = n("Nwp9")
    let g = { AG00: null, AG01: null, AG02: null, AG03: null, AG04: null, AG05: null },
      p = (0, d.m3)("codex-micro-custom-agent-assignments", g),
      h = (0, r.vP)(a.u, null)
    function m(e, t, n) {
      let r = { ...e }
      if (null != n && "threadKey" in n)
        for (let e of l.oXS) {
          let t = r[e]
          null != t && "threadKey" in t && t.threadKey === n.threadKey && t.hostId === n.hostId && (r[e] = null)
        }
      return ((r[t] = n), r)
    }
    function f(e) {
      return l.oXS[e] ?? null
    }
    n.d(
      t,
      {},
      {
        Bj: function (e, t, n) {
          if ("custom" !== (0, s.CN)(e.get, l.$VP.agentSource)) return
          let r = f(t),
            o = null == r ? null : (e.get(p) ?? g)[r]
          if (null == o || !("threadKey" in o) || o.threadKey !== n || null == o.hostId) return
          let a = (0, c.OC)(o.threadKey)
          null != a && (0, i.Nu)(e, (0, l.JXB)(a), o.hostId)
        },
        WN: p,
        Wd: function (e, t, n) {
          e.set(p, m(e.get(p) ?? g, t, n))
          let r = e.get(h)
          r?.agentKeyId === t && e.set(h, null)
        },
        XA: f,
        ZK: function (e, t, n) {
          return !!(0, l.L$F)(n) && (e.set(h, { agentKeyId: t, clientThreadId: n }), !0)
        },
        iC: function (e, t, n) {
          if (!(0, l.L$F)(t) || "custom" !== (0, s.CN)(e.get, l.$VP.agentSource)) return !1
          let r = e.get(h),
            a = (function ({ assignments: e, clientThreadId: t, conversationId: n, hostId: r, pending: l, title: i }) {
              return l?.clientThreadId !== t
                ? null
                : m(e, l.agentKeyId, { hostId: r, threadKey: (0, c.z3)(n), title: i })
            })({
              assignments: e.get(p) ?? g,
              clientThreadId: t,
              conversationId: n,
              hostId: e.get(i.Qk, n) ?? u.fI,
              pending: r,
              title: e.get(o.NE, n),
            })
          return null != a && (e.set(p, a), e.get(h) === r && e.set(h, null), !0)
        },
        wc: g,
      },
    )
  },
  Zzqb(e, t, n) {
    let r = a(),
      l = a(),
      i = a(),
      o = a()
    function a() {
      let e = new Set()
      return {
        subscribe: (t) => (
          e.add(t),
          () => {
            e.delete(t)
          }
        ),
        emit(...t) {
          for (let n of e) n(...t)
        },
      }
    }
    n.d(t, {}, { Se: l, Xw: o, b: r, ts: i })
  },
  Om6N(e, t, n) {
    var r = n("fo2r"),
      l = n("L0nj"),
      i = n("OWtl")
    let o = { action: null, direction: "right", event: { angle: 0, distance: 0 }, status: "tracking", visible: !1 },
      a = (0, r.vP)(i.u, o)
    function s(e) {
      return e.visible ? { ...e, visible: !1 } : e
    }
    n.d(
      t,
      {},
      {
        FV: a,
        hT: function (e) {
          e.set(a, s)
        },
        qJ: function (e, t, n) {
          var r
          e.set(
            a,
            ((r = e.get(a)),
            {
              action: null,
              direction: (0, l.pU)(t, 0.1) ?? r.direction,
              event: t,
              gameActivationProgress: Math.min(Math.max(n, 0), 1),
              status: "game-gesture",
              visible: !0,
            }),
          )
        },
        ub: function (e) {
          e.set(a, o)
        },
        yn: function (e, t) {
          let n = (function (
            e,
            { activeDirection: t, enabled: n, event: r, executionStatus: i, mapping: o, previousActiveDirection: a },
          ) {
            if (!n) return s(e)
            if (r.distance < 0.1) return e.visible ? { ...e, event: r } : e
            let u = (0, l.pU)(r, 0.1)
            if (null == u) return e
            let c = o[u]
            if (t === u && a !== u)
              return {
                action: c,
                direction: u,
                event: r,
                status: null == c ? "unassigned" : (i ?? "unavailable"),
                visible: !0,
              }
            let d = e.visible && e.direction === u && t === u && a === u && "tracking" !== e.status
            return { action: c, direction: u, event: r, status: d ? e.status : "tracking", visible: !0 }
          })(e.get(a), t)
          return (e.set(a, n), n)
        },
      },
    )
  },
  eOuj(e, t, n) {
    let r = [
      l("FAST", "lightning-outline", "composer.toggleFastMode"),
      l("APPR", "check-circle", "approval.approve"),
      l("REJ", "x-circle", "approval.decline"),
      l("SPLIT", "worktree", "forkThread"),
      { id: "MIC", icon: "mic", size: "double", action: { type: "named", label: "Push to talk" } },
      { id: "MIC1", icon: "mic", size: "single", action: { type: "named", label: "Push to talk" } },
      l("CODEX", "codex", "composer.submit"),
      l("BUG", "bug", "feedback"),
      {
        id: "OAI",
        icon: "openai",
        size: "single",
        action: { type: "external-url", label: "Open OpenAI docs", url: "https://developers.openai.com" },
      },
      l("TERM", "terminal", "toggleTerminal"),
      l("DWN", "download", "copyConversationMarkdown"),
      l("DEL", "trash", "archiveThread"),
      l("NEW", "compose", "newTask"),
      l("NAV", "pointer-outline", "newTab"),
      l("MAGIC", "star", "toggleThreadPin"),
      l("DIFF", "diff", "toggleReviewTab"),
      l("PLAY", "play-outline", "environmentAction1"),
      l("GIT", "diff", "git.commit"),
      l("BRCH", "pull-request-draft", "git.createDraftPullRequest"),
      l("BRANCH", "branch", "git.createBranch"),
      l("MRG", "pull-request-merged", "git.mergePullRequest"),
      l("PR", "pull-request", "git.createPullRequest"),
      l("PAINT", "paint", "composer.addPhotos"),
      l("LAB", "flask", "settings"),
      l("PARTY", "confetti", "openSideChat"),
      l("TIME", "clock", "manageTasks"),
      l("MIND+", "brain-medium", "composer.increaseReasoningEffort"),
      l("MIND-", "brain-outline", "composer.decreaseReasoningEffort"),
      { id: "EMPT1", icon: "empty", size: "single", action: { type: "custom-shortcut" } },
      { id: "EMPT2", icon: "empty", size: "single", action: { type: "custom-shortcut" } },
      { id: "EMPT3", icon: "empty", size: "single", action: { type: "custom-shortcut" } },
      { id: "EMPT4", icon: "empty", size: "single", action: { type: "custom-shortcut" } },
      l("SETUP", "settings", "settings"),
      l("FOLD", "folder-plus", "openFolder"),
      l("UPL", "cloud-upload", "composer.addFiles"),
      l("APPS", "all-products", "openSkills"),
      {
        id: "YOLO",
        icon: "empty",
        size: "single",
        action: { type: "composer-text", label: "Write :yolo: in the composer", text: ":yolo:" },
      },
      {
        id: "YEET",
        icon: "empty",
        size: "single",
        action: { type: "composer-text", label: "Write :yeet: in the composer", text: ":yeet:" },
      },
      { id: "EMPT5", icon: "empty", size: "double", action: { type: "custom-shortcut" } },
    ]
    function l(e, t, n) {
      return { id: e, icon: t, size: "single", action: { type: "command", command: n } }
    }
    n.d(
      t,
      {},
      {
        L: function (e) {
          switch (e.action.type) {
            case "command":
              return [e.action.command]
            case "composer-text":
              return [e.action.label, e.action.text]
            case "custom-shortcut":
              return ["blank", "custom", "empty", "shortcut"]
            case "external-url":
              return [e.action.label, e.action.url]
            case "named":
              return [e.action.label]
          }
        },
        O: r,
      },
    )
  },
  PNcY(e, t, n) {
    var r = n("meUz"),
      l = n("owF8"),
      i = n("eOuj")
    let o = r.f5N.shape.slots.keyof().options,
      a = o.filter((e) => "ACT10_ACT11" !== e),
      s = o.filter((e) => "ACT10" !== e && "ACT11" !== e)
    function u(e) {
      return r.f5N.safeParse(e).data ?? r.iQE
    }
    function c(e) {
      return i.O.find((t) => t.id === e) ?? i.O["0"]
    }
    function d(e) {
      let t = "ACT10_ACT11" === e ? "double" : "single"
      return i.O.filter((e) => e.size === t)
    }
    function g(e, t, n) {
      let r = { ...e.slots },
        l = r[t],
        i = (e.separateMicrophoneKeys ? a : s).find((e) => e !== t && r[e].keycapId === n.keycapId)
      return ((r[t] = n), null != i && (r[i] = l), { ...e, slots: r })
    }
    function p(e, t, n) {
      return { ...e, encoder: { ...e.encoder, [t]: n } }
    }
    function h(e) {
      return a.find((t) => t === e) ?? null
    }
    n.d(
      t,
      { Sc: () => u, XA: () => h, Yv: () => g, aD: () => d, g5: () => p, iQ: () => r.iQE },
      {
        jK: c,
        pr: function (e) {
          let t = c(e.keycapId)
          if (null != e.action && "command" !== e.action.type) return e.action
          let n = e.action?.commandId ?? e.commandId
          if (null != n) {
            let e = (0, l.$S)(n)
            if (null != e) return { type: "command", command: e.id }
          }
          return "MIC" === t.id || "MIC1" === t.id
            ? { type: "push-to-talk" }
            : "custom-shortcut" === t.action.type || "named" === t.action.type
              ? null
              : t.action
        },
        s3: function (e, t, n) {
          return { ...e, analogStick: { ...e.analogStick, [t]: n } }
        },
      },
    )
  },
  yBYg(e, t, n) {
    var r = n("fo2r"),
      l = n("jEN2"),
      i = n("OWtl")
    let o = ["brick-breaker", "asteroids", "snake"],
      a = new Map(),
      s = (0, r.vP)(i.u, null),
      u = { accumulatedTurns: 0, direction: 0, lastAngle: null, lastAt: null, startedAt: null }
    function c(e) {
      return "AG00" === e.key && 1 === e.act
    }
    function d(e, t) {
      return { accumulatedTurns: 0, direction: 0, lastAngle: e, lastAt: t, startedAt: t }
    }
    function g(e) {
      return Math.min(Math.abs(e) / 1.9, 1)
    }
    n.d(
      t,
      {},
      {
        DG: function (e) {
          e.set(s, null)
        },
        FM: s,
        PK: function (e, t) {
          return e?.game === "asteroids" && c(t)
        },
        Uv: function (e) {
          return null == e
            ? null
            : Array.from({ length: 6 }, (t, n) => ({
                id: n,
                threadKey: null,
                title: null,
                status: "asteroids" === e.game && 0 === n ? "working" : "off",
                selected: !1,
              }))
        },
        aj: function () {
          for (let [e, t] of a) if (e.isConnected && (0, l.BZ)(e)) return t
          return null
        },
        kf: function (e = Math.random) {
          return o[Math.floor(e() * o.length)] ?? "brick-breaker"
        },
        n6: u,
        pZ: function (e, t, n) {
          var r
          let l
          if (t.distance < 0.2) return { activated: !1, captured: !1, progress: 0, state: u }
          if (
            null == e.lastAngle ||
            null == e.lastAt ||
            null == e.startedAt ||
            n - e.lastAt > 1e3 ||
            n - e.startedAt > 6e3
          )
            return { activated: !1, captured: !1, progress: 0, state: d(t.angle, n) }
          let i = ((r = e.lastAngle), (l = t.angle - r) > 0.5 ? l - 1 : l < -0.5 ? l + 1 : l)
          if (0.002 > Math.abs(i))
            return {
              activated: !1,
              captured: Math.abs(e.accumulatedTurns) >= 0.04,
              progress: g(e.accumulatedTurns),
              state: { ...e, lastAngle: t.angle, lastAt: n },
            }
          let o = i > 0 ? 1 : -1
          if (0 !== e.direction && o !== e.direction && Math.abs(i) >= 0.02)
            return { activated: !1, captured: !1, progress: 0, state: d(t.angle, n) }
          let a = e.accumulatedTurns + i
          return Math.abs(a) >= 1.9
            ? { activated: !0, captured: !0, progress: 1, state: u }
            : {
                activated: !1,
                captured: Math.abs(a) >= 0.04,
                progress: g(a),
                state: {
                  accumulatedTurns: a,
                  direction: 0 === e.direction ? o : e.direction,
                  lastAngle: t.angle,
                  lastAt: n,
                  startedAt: e.startedAt,
                },
              }
        },
        u$: function (e, t, n) {
          return (
            a.set(t, e),
            () => {
              ;(a.delete(t),
                queueMicrotask(() => {
                  for (let t of a.values()) if (t === e) return
                  n?.()
                }))
            }
          )
        },
        y7: c,
      },
    )
  },
  z3Uu(e, t, n) {
    var r = n("zz1h")
    n.d(
      t,
      {},
      {
        o: function (e) {
          return JSON.stringify({
            brightness: e.brightness,
            lightsOffWhenLocked: !!e.lightsOffWhenLocked,
            inactivityTimeoutMs: e.inactivityTimeoutMs,
            preserveSelectionLighting: !!e.preserveSelectionLighting,
            snakingAmbientStatus: e.snakingAmbientStatus,
            suspendDeviceStatusRefresh: !!e.suspendDeviceStatusRefresh,
            slots: e.slots.map(({ id: e, pulsing: t, selected: n, status: r, threadKey: l }) => ({
              id: e,
              pulsing: !!t,
              selected: n,
              status: r,
              threadKey: l,
            })),
            voiceState: e.voiceState,
          })
        },
        r: function ({ isAppWindowFocused: e, threadKeys: t, threads: n, selectedThreadKey: l }) {
          return Array.from({ length: 6 }, (i, o) => {
            let a = t[o]
            if (null == a) return { id: o, threadKey: null, title: null, status: "off", selected: !1 }
            let s = n.find((e) => e.threadKey === a && (null == e.slotId || e.slotId === o)) ?? {
                threadKey: a,
                title: null,
              },
              u = a === l,
              c = (function (e) {
                if (null != e.localStatus) {
                  let { aeonStatus: t, attention: n, unread: l, unreadMessages: i } = e.localStatus,
                    o = (0, r.O)(t ?? "off") ?? e.localStatus.status
                  return "error" === o
                    ? "error"
                    : n?.kind === "approval"
                      ? "awaiting-approval"
                      : n?.kind === "input"
                        ? "awaiting-response"
                        : i
                          ? "unread"
                          : "loading" === o
                            ? "working"
                            : (i ?? l)
                              ? "unread"
                              : "idle"
                }
                return "idle"
              })(s)
            return {
              id: o,
              threadKey: a,
              title: s.title,
              status: u && e && "unread" === c && s.localStatus?.unreadMessages !== !0 ? "idle" : c,
              selected: u,
            }
          })
        },
      },
    )
  },
  muZm(e, t, n) {
    var r = n("fo2r"),
      l = n("OWtl")
    let i = [
        [0.25, 0.33],
        [0.58, 0.66],
        [0.92, 1],
      ].map(([e, t]) => Math.round(((e + t) / 2) * 12e3)),
      o = [
        ["working", "awaiting-approval", "error"],
        ["unread", "working", "idle"],
        ["awaiting-approval", "idle", "working"],
        ["idle", "error", "unread"],
        ["working", "unread", "awaiting-response"],
        ["awaiting-response", "working", "idle"],
      ],
      a = [
        ["FAST", "PLAY", "BUG"],
        ["APPR", "SPLIT", "SETUP"],
        ["REJ", "NEW", "CODEX"],
        ["SPLIT", "BUG", "FAST"],
        ["MIC", "NEW", "PLAY"],
        ["CODEX", "APPR", "SETUP"],
      ],
      s = (0, r.vP)(l.u, null),
      u = (0, r.un)(l.u, ({ get: e }) => {
        let t = e(s)
        return null == t ? null : d(t)
      }),
      c = (0, r.un)(l.u, ({ get: e }) => e(u)?.agentSlots ?? null)
    function d(e) {
      let t = -1 === e,
        n = t ? 0 : e
      return {
        actionKeycapIds: a.map((e, r) => g(e, n, t ? 0 : (r + 1) * 700)),
        agentSlots: o.map((e, r) => ({
          id: r,
          threadKey: null,
          title: null,
          status: g(e, n, t ? 0 : 800 * r),
          selected: !1,
        })),
      }
    }
    function g(e, t, n) {
      var r
      return e[(r = (t + n) % 12e3) < i[0] ? 0 : r < i[1] ? 1 : 2 * (r < i[2])]
    }
    n.d(
      t,
      {},
      {
        CX: c,
        GO: d,
        hV: function (e, t) {
          let n = globalThis.performance.now()
          e.set(s, t ? -1 : 0)
          let r = t
            ? null
            : globalThis.setInterval(() => {
                e.set(s, globalThis.performance.now() - n)
              }, 100)
          return () => {
            ;(null != r && globalThis.clearInterval(r), e.set(s, null))
          }
        },
        s6: u,
      },
    )
  },
  oLQu(e, t, n) {
    var r = n("Nwp9"),
      l = n("Exdi")
    let i = (0, r.m3)("codex-micro-onboarding-state", "idle")
    n.d(
      t,
      {},
      {
        E: i,
        Wu: function (e, t) {
          ;(null != t && e.set(l.H, t), !1 === e.get(l.w) && "idle" === e.get(i) && e.set(i, "pending"), e.set(l.w, !0))
        },
        cL: function (e) {
          ;(e.set(i, "idle"), e.set(l.H, void 0), e.set(l.w, !1))
        },
        tX: function ({ deviceStatus: e, hasEverBeenDetected: t, onboardingState: n }) {
          return "pending" === n || ("idle" === n && !1 === t && ("detected" === e || "connected" === e))
        },
      },
    )
  },
  Dn1B(e, t, n) {
    var r = n("fo2r"),
      l = n("meUz"),
      i = n("Biv6"),
      o = n("RU3e"),
      a = n("z3Uu"),
      s = n("CyfE"),
      u = n("eA5w"),
      c = n("EU9a"),
      d = n("sxJ7"),
      g = n("s6JJ"),
      p = n("mCgi"),
      h = n("JQtI"),
      m = n("TYK1"),
      f = n("jMgD"),
      T = n("OWtl"),
      y = n("RxZZ"),
      v = n("FHI1"),
      S = n("DZgh"),
      b = n("Ez5p"),
      E = n("WRqP"),
      O = n("cpC0"),
      C = n("B1od"),
      I = n("EDyN"),
      _ = n("XyS0"),
      A = n("u7Oa"),
      M = n("RFDv"),
      N = n("r6TF"),
      k = n("Ypxi"),
      P = n("N42N"),
      w = n("VNGl"),
      R = n("Rrp3"),
      x = n("Og9d"),
      D = n("owF8"),
      L = n("IqFu")
    let K = (0, r.un)(T.u, ({ get: e }) => {
        let t,
          n = (0, y.CN)(e, l.$VP.agentSource),
          r = "custom" === n ? e(L.WN) : null
        switch (n) {
          case "recent":
            t = e(A.c)
            break
          case "pinned":
            t = (function (e) {
              let { pinnedThreadKeys: t, pinnedProjectGroups: n } = e(
                  e(b.Xz, { localProjectActionsEnabled: e(O.Lk), sidebarMode: "codex" }),
                ),
                r = (0, _.jN)(n, e(S.sS, "codex").pinnedProjectThreadKeys),
                l = new Map()
              for (let e of t) l.set((0, v.h8)(e), [e])
              for (let e of r) l.set((0, v.eZ)(e.projectId), e.threadKeys)
              let i = e(I.we)
              if ("updated_at" === i) return [...l.values()].flat()
              let o = e((0, C.Bf)(t))
              return (0, R.pb)({
                entries: Array.from(l.keys(), (e) => ({ key: e })),
                pinnedOrder: e(x.lI),
                pinnedSortMode: i,
                pinnedKeyAliases: o?.visibleKeyByStoredKey,
                serverOrderedPinnedThreadHostIds: o?.hostIdByKey,
                serverOrderedPinnedThreadKeys: o?.keys,
              }).flatMap((e) => l.get(e) ?? [])
            })(e)
            break
          case "priority":
            var s
            let T, K, F
            ;((T = (s = e)(S.sS, "codex")),
              (K = s(g.ec)?.pinnedThreadKeys ?? s(P.bd).pinnedThreadKeys),
              (F = [...new Set([...T.threadKeys, ...K.filter((e) => null != s(N.oI, e))])]),
              (t = (0, k.OJ)(
                F.map((e) => ({ threadKey: e, attentionState: (0, w.H)(s, e), recencyAt: (0, N.Kr)(s, e) })),
              ).map(({ threadKey: e }) => e)))
            break
          case "custom":
            t = l.oXS.map((t) => {
              let n = r?.[t]
              if (null == n) return null
              if ("threadKey" in n) return n.threadKey.startsWith("local:") ? n.threadKey : null
              let l = "command" === n.type ? (0, D.ed)(n.commandId) : null
              return null == l ? null : (e(A.c)[l] ?? null)
            })
        }
        let G = t.slice(0, l.oXS.length),
          X = G.flatMap((t, n) => {
            if (null == t) return []
            let o = e(N.oI, t)
            if (null == o) return []
            if ("local" === o.kind) {
              if (null == o.summary)
                return [
                  { slotId: n, threadKey: t, title: o.pendingThreadStart?.title ?? o.pendingWorktree?.label ?? "" },
                ]
              let a = l.oXS[n],
                s = null == a ? null : r?.[a],
                g =
                  (null != s && "threadKey" in s ? s.hostId : null) ??
                  o.summary.hostId ??
                  e(i.qX, o.summary.conversationId),
                T = { hostId: g, threadId: o.summary.conversationId },
                y = e(i.ok, T)?.summary ?? e(i.pC, { hostId: g, conversationId: o.summary.conversationId }),
                v = y ?? o.summary,
                S =
                  g === (0, u.Y)()
                    ? e(m.cloudAeonByThreadId$, o.summary.conversationId, {
                        enabled: (0, h.N)(v.threadStartKind, v.threadSource),
                      }).data
                    : null,
                b = (0, m.h2)(S, o.summary.conversationId) ? e(f.ZK, S.id).data?.hasUnread : void 0
              return [
                {
                  slotId: n,
                  threadKey: t,
                  title: e(E.e, T),
                  localStatus: {
                    aeonStatus: g === (0, u.Y)() ? e(p.dH, o.summary.conversationId) : void 0,
                    attention: e(d.Z, { conversationId: o.summary.conversationId, hostId: g }),
                    status: e(c.tP, { hostId: g, conversationId: o.summary.conversationId }),
                    unread: y?.hasUnreadTurn === !0,
                    unreadMessages: b,
                  },
                },
              ]
            }
          })
        if (null != r) {
          let e = new Set(X.map((e) => e.threadKey))
          for (let t of Object.values(r))
            null != t &&
              "threadKey" in t &&
              t.threadKey.startsWith("local:") &&
              !e.has(t.threadKey) &&
              X.push({ threadKey: t.threadKey, title: t.title })
        }
        let Y = (0, a.r)({ isAppWindowFocused: !0 === e(o.$O), threadKeys: G, threads: X, selectedThreadKey: e(M.oN) })
        return null == r
          ? Y
          : Y.map((t) => {
              let n = l.oXS[t.id],
                i = null == n ? null : r[n]
              if (null == i || "threadKey" in i || ("command" === i.type && null != (0, D.ed)(i.commandId))) return t
              let o = "command" === i.type && "openOrbit" === i.commandId && e(f.Js).data?.hasUnread === !0
              return {
                ...t,
                title: "command" === i.type ? i.commandId : "skill" === i.type ? `$${i.skillName}` : i.keycapId,
                status: o ? "unread" : "idle",
              }
            })
      }),
      F = (0, r.un)(T.u, ({ get: e }) => ({
        brightness: (0, y.CN)(e, l.$VP.lightingBrightness) / 100,
        lightsOffWhenLocked: (0, y.CN)(e, l.$VP.lightsOffWhenLocked),
        inactivityTimeoutMs: (0, l.P1u)((0, y.CN)(e, l.$VP.lightingAutoOff)),
        slots: e(K),
        voiceState: e(s.xw),
      }))
    n.d(t, {}, { f: K, t: F })
  },
  hFXd(e, t, n) {
    n.d(t, {}, { F: "ComposerNavigation" })
  },
  bjS4(e, t, n) {
    var r = n("niyd"),
      l = n("AApV"),
      i = n("jEN2")
    let o = new Map()
    n.d(
      t,
      {},
      {
        a: function (e) {
          let t,
            n,
            i = (0, r.c)(3)
          ;(i[0] !== e
            ? ((t = () => {
                let t = e.view.dom
                return (
                  o.set(t, e),
                  () => {
                    o.delete(t)
                  }
                )
              }),
              (n = [e]),
              (i[0] = e),
              (i[1] = t),
              (i[2] = n))
            : ((t = i[1]), (n = i[2])),
            (0, l.useEffect)(t, n))
        },
        o: function (e) {
          let t = (0, i.up)(o)
          null != t &&
            ("string" == typeof e ? t.insertTextAtSelection(e) : t.insertMentionAtSelection({ kind: "skill", ...e }),
            t.focus())
        },
      },
    )
  },
  zz1h(e, t, n) {
    n.d(
      t,
      {},
      {
        O: function (e) {
          switch (e) {
            case "off":
              return null
            case "working":
              return "loading"
            case "sleeping":
            case "stopped":
              return "idle"
            case "failed":
              return "error"
          }
        },
      },
    )
  },
}
//# sourceMappingURL=851215.fa113532e5.js.map
